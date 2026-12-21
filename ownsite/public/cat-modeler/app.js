import { parameters, presets, readSettings } from './behavior.js';
import { fps, maxFrames, scenarios } from './scenes.js';
import { Session, readExperiment, maxFileSize, recordedId } from './session.js';
import { mountPortrait, pointerAt, trace } from './portrait.js';

/** @template {HTMLElement} T
 * @param {string} id
 * @param {new () => T} type */
function element(id, type) {
  const node = document.getElementById(id);
  if (!(node instanceof type)) throw new Error('Проверьте элемент #' + id);
  return node;
}
const byId = (id) => element(id, HTMLElement);
const arena = byId('arena');
const controls = byId('controls');
const scene = element('scene', HTMLSelectElement);
const speed = element('speed', HTMLSelectElement);
const seek = element('seek', HTMLInputElement);
const preset = element('preset', HTMLSelectElement);
const guide = element('guide', HTMLDialogElement);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const storageKey = 'iikot-lab.v1.settings';

function savedSettings() {
  try {
    return readSettings(JSON.parse(localStorage.getItem(storageKey)));
  } catch {
    return null;
  }
}
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(session.settings));
  } catch {
    hint('Браузер заблокировал хранилище. Сохраните опыт в файл, чтобы не потерять настройки.');
  }
}

const session = new Session(savedSettings() || presets[0]);
session.loop = session.playing = !reduced.matches;
const portraits = Array.from(arena.querySelectorAll('.stage'), mountPortrait);
let pointer = null,
  blind = false,
  reversed = false,
  vote = null;
let visible = true,
  lastTime = null,
  pending = 0,
  raf = 0;

function hint(text) {
  byId('hint').textContent = text;
}
function icon(id, symbol, label) {
  const button = byId(id);
  button.title = label;
  button.setAttribute('aria-label', label);
  button.querySelector('use').setAttribute('href', '#i-' + symbol);
}
function rangeProgress(input) {
  const percent =
    (100 * (Number(input.value) - Number(input.min))) / (Number(input.max) - Number(input.min) || 1);
  input.style.setProperty('--progress', percent + '%');
}

const sliders = parameters.map((param) => {
  const label = document.createElement('label');
  label.className = 'parameter';
  const input = document.createElement('input');
  Object.assign(input, { type: 'range', id: param.key, min: param.min, max: param.max, step: param.step });
  input.setAttribute('aria-label', param.name);
  const output = document.createElement('output');
  output.htmlFor.add(param.key);
  label.append(param.name, output, input);
  byId('sliders').append(label);
  input.oninput = () => {
    session.configure({ ...session.settings, [param.key]: input.valueAsNumber });
    reflectSettings();
    if (session.mode === 'live') reflectControls();
    paint();
  };
  input.onchange = persist;
  return { input, output, param };
});

for (const item of scenarios) scene.add(new Option(item.name, item.id));
presets.forEach(({ name }, i) => preset.add(new Option(name, String(i))));
const custom = new Option('Свой характер', 'custom');
custom.disabled = true;
preset.add(custom);

function reflectSettings() {
  const value = session.settings;
  const index = presets.findIndex((p) => parameters.every(({ key }) => p[key] === value[key]));
  preset.value = index < 0 ? 'custom' : String(index);
  for (const { input, output, param } of sliders) {
    input.value = value[param.key];
    output.value = String(input.value).replace('.', ',') + ' ' + param.unit;
    input.setAttribute('aria-valuetext', output.value);
    rangeProgress(input);
  }
}
function configure(settings) {
  session.configure(settings);
  reflectSettings();
  reflectControls();
  paint();
  persist();
}
preset.onchange = () => configure(presets[Number(preset.value)]);
byId('reset').onclick = () => configure(presets[0]);

function time(frame) {
  return (frame / fps).toFixed(2).replace('.', ',') + ' с';
}
function paint() {
  const frame = session.frame;
  const roles = reversed ? ['b', 'a'] : ['a', 'b'];
  const trail = trace(session.trail);
  portraits.forEach((render, i) => render(frame[roles[i]], roles[i], frame, blind && !vote, trail));
  const live = session.mode === 'live';
  const value = session.capturing ? session.captured : session.cursor;
  const length = session.capturing ? maxFrames : session.length;
  seek.max = String(session.capturing ? maxFrames : length - 1);
  seek.value = String(value);
  seek.setAttribute('aria-valuetext', time(value));
  rangeProgress(seek);
  byId('current').textContent = live ? 'Вручную' : time(value);
  byId('duration').textContent = live ? '∞' : time(length);
}

function reflectControls() {
  const busy = session.capturing;
  const live = session.mode === 'live';
  const pause = session.playing && !live;
  if (session.recording.length && !scene.querySelector('option[value="recorded"]')) {
    scene.add(new Option('Моя запись', recordedId));
  }
  scene.value = session.scene;
  icon('play', pause ? 'pause' : 'play', pause ? 'Пауза' : 'Воспроизвести');
  byId('loop').setAttribute('aria-pressed', String(session.loop));
  byId('live').setAttribute('aria-pressed', String(live));
  byId('record').dataset.active = String(busy);
  byId('record').querySelector('span').textContent = busy
    ? session.mode === 'armed'
      ? 'Отмена'
      : 'Стоп'
    : 'Запись';
  for (const input of controls.querySelectorAll('input,button,select'))
    input.toggleAttribute('disabled', busy);
  for (const name of ['blind', 'play', 'previous', 'next', 'scene', 'live'])
    byId(name).toggleAttribute('disabled', busy);
  byId('record').toggleAttribute('disabled', blind);
  seek.disabled = busy || live;
  speed.disabled = busy || live;
  byId('loop').toggleAttribute('disabled', busy || live);
  controls.hidden = blind;
  byId('choice').hidden = !blind;
  byId('blind').setAttribute('aria-pressed', String(blind));
  if (busy)
    hint(
      session.mode === 'armed'
        ? 'Ведите цель по полю. Запись начнётся с первого движения.'
        : 'Идёт запись. Нажмите «Стоп», когда закончите. Максимум 30 секунд.'
    );
  else if (blind)
    hint(
      vote
        ? 'Теперь подписи открыты. Можно повторить опыт или вернуться к настройкам.'
        : 'Версии скрыты. Смотрите на глаза и наклон головы, затем выберите кота.'
    );
  else if (live)
    hint(
      'Замрите у края на ' +
        String(session.settings.patience).replace('.', ',') +
        ' с. Посмотрите, кто первым потеряет интерес.'
    );
  else if (session.scene === recordedId)
    hint('Ваша запись готова. Меняйте характер и сравнивайте реакции на одни и те же движения.');
  else if (reduced.matches && !session.playing)
    hint('Анимация на паузе. Нажмите ▶ для просмотра или перейдите к нужному кадру.');
  else hint('Нажмите на поле и ведите цель мышью или пальцем. Попробуйте резко сменить направление.');
}

// Only the accumulated simulation time determines which pose is displayed.
// Hidden tabs, offscreen portraits and the help dialog consume no ticks.
function runnable() {
  return session.playing && !document.hidden && visible && !guide.open;
}
function schedule() {
  const active = runnable();
  arena.classList.toggle('running', active);
  if (!raf && active) raf = requestAnimationFrame(advance);
}
function advance(now) {
  raf = 0;
  if (!runnable()) return;
  const speed = session.mode === 'replay' ? session.speed : 1;
  pending += (Math.min(250, now - (lastTime ?? now)) * fps * speed) / 1000;
  lastTime = now;
  const mode = session.mode;
  if (pending >= 1) {
    while (pending >= 1 && session.playing) {
      session.tick(pointer);
      pending--;
    }
    if (!session.playing || mode !== session.mode) reflectControls();
    paint();
  }
  schedule();
}

function refresh() {
  cancelAnimationFrame(raf);
  raf = 0;
  lastTime = null;
  // Round to the nearest tick. Tiny timestamp jitter around 16.67 ms should
  // not alternate between painting the same pose twice and skipping a pose.
  pending = 0.5;
  reflectControls();
  paint();
  schedule();
}
function visibility() {
  if (!runnable()) {
    cancelAnimationFrame(raf);
    raf = 0;
    lastTime = null;
  }
  schedule();
}
document.addEventListener('visibilitychange', visibility);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  visibility();
}).observe(arena);
reduced.addEventListener('change', () => {
  if (reduced.matches) {
    if (session.capturing) session.finish();
    session.seek(session.cursor);
    session.loop = false;
    refresh();
  }
});

function toggle() {
  session.toggle();
  refresh();
}
function jump(index) {
  session.seek(index);
  refresh();
}
scene.onchange = () => {
  session.select(scene.value);
  session.playing = !reduced.matches;
  refresh();
};
byId('play').onclick = toggle;
byId('previous').onclick = () => jump(session.cursor - 1);
byId('next').onclick = () => jump(session.cursor + 1);
byId('loop').onclick = () => {
  session.loop = !session.loop;
  reflectControls();
};
speed.onchange = () => {
  session.speed = Number(speed.value);
};
seek.oninput = () => jump(seek.valueAsNumber);
byId('live').onclick = () => {
  if (session.mode === 'live') session.seek(session.cursor);
  else {
    pointer = null;
    session.live();
  }
  refresh();
};
byId('record').onclick = () => {
  pointer = null;
  if (session.capturing) session.finish(!reduced.matches);
  else session.arm();
  refresh();
};

const fields = Array.from(arena.querySelectorAll('.field'));
function aim(point) {
  pointer = point;
  if (session.mode === 'armed') {
    session.begin(point);
    refresh();
  } else if (session.mode === 'replay') {
    session.live();
    refresh();
  }
}
function move(event) {
  if (!event.isPrimary) return;
  const { clientX: x, clientY: y } = event;
  const rect = arena.getBoundingClientRect();
  if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
    pointer = null;
    return;
  }
  const field = fields[x < rect.left + rect.width / 2 ? 0 : 1];
  aim(pointerAt(field.getBoundingClientRect(), x, y));
}
arena.onpointerdown = (event) => {
  if (event.button !== 0) return;
  arena.focus({ preventScroll: true });
  move(event);
};
arena.onpointermove = (event) => {
  if (session.mode !== 'replay') move(event);
};
arena.onpointerleave = (event) => {
  // A tap pins the target for the boredom experiment, even after lifting a finger.
  if (event.pointerType !== 'touch' || session.capturing) pointer = null;
};
arena.onpointercancel = window.onblur = () => {
  pointer = null;
};
arena.onkeydown = (event) => {
  const keys = { ArrowUp: [0, -0.08], ArrowDown: [0, 0.08], ArrowLeft: [-0.08, 0], ArrowRight: [0.08, 0] };
  if (!Object.hasOwn(keys, event.key)) return;
  event.preventDefault();
  const [dx, dy] = keys[event.key];
  const clamp = (n) => Math.max(-1, Math.min(1, n));
  aim({ x: clamp((pointer?.x ?? 0) + dx), y: clamp((pointer?.y ?? 0) + dy) });
};
document.addEventListener('keydown', (event) => {
  if (guide.open || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'Escape') {
    if (session.capturing) session.finish();
    else if (session.mode === 'live') session.seek(session.cursor);
    else if (blind) setBlind(false);
    refresh();
  } else if (
    event.code === 'Space' &&
    event.target instanceof Element &&
    !event.target.closest('button,input,select')
  ) {
    event.preventDefault();
    if (!event.repeat) toggle();
  }
});

function setBlind(enabled) {
  blind = enabled;
  vote = null;
  // Shuffle the sides only. Each repeated trajectory and blink schedule stays intact.
  reversed = blind && Math.random() < 0.5;
  byId('votes').hidden = false;
  byId('again').hidden = true;
  byId('question').textContent = 'Кто кажется живее?';
  byId('explain').textContent =
    'Порядок версий выбран случайно. Посмотрите на движения обоих котов и выберите одного.';
  if (blind && session.mode === 'replay') {
    session.seek(0);
    session.playing = !reduced.matches;
  }
  refresh();
}
function choose(side) {
  if (!blind || vote) return;
  vote = side;
  const name = (side === 'A') === reversed ? 'эксперимент' : 'оригинал';
  byId('question').textContent = 'Кот ' + side + ' — ' + name;
  byId('explain').textContent =
    name === 'оригинал'
      ? 'Вы выбрали оригинал. Он следует за целью глазами и чуть позже поворачивает голову.'
      : 'Вы выбрали кота с характером. Он реагирует на резкие движения и теряет интерес, когда цель замирает.';
  byId('votes').hidden = true;
  byId('again').hidden = false;
  refresh();
  byId('again').focus({ preventScroll: true });
}
byId('blind').onclick = () => setBlind(!blind);
byId('back').onclick = () => setBlind(false);
byId('again').onclick = () => setBlind(true);
byId('vote-a').onclick = () => choose('A');
byId('vote-b').onclick = () => choose('B');

byId('save').onclick = () => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([session.save()], { type: 'application/json' }));
  link.download = 'iikot-' + session.scene + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  if (session.mode === 'live')
    hint('Сохранены настройки и выбранный сценарий. Для сохранения движений используйте «Запись».');
};
const file = element('file', HTMLInputElement);
// A slow file read must not replace a more recent take, selection or edit.
let revision = 0;
for (const name of ['pointerdown', 'keydown', 'input', 'change']) {
  document.addEventListener(
    name,
    () => {
      revision++;
    },
    true
  );
}
byId('load').onclick = () => file.click();
file.onchange = async () => {
  const input = file.files?.[0];
  if (!input) return;
  file.value = '';
  const started = revision;
  let experiment;
  try {
    if (input.size <= maxFileSize) experiment = readExperiment(await input.text());
  } catch {
    if (started === revision) hint('Не удалось прочитать файл. Текущий опыт сохранён.');
    return;
  }
  if (started !== revision || session.capturing) return;
  if (!experiment) {
    hint('Файл не подходит. Откройте JSON, сохранённый в этой лаборатории.');
    return;
  }
  session.load(experiment);
  reflectSettings();
  refresh();
  hint('Опыт открыт. Нажмите ▶ для воспроизведения.');
  persist();
};
byId('help').onclick = () => {
  guide.showModal();
  visibility();
};
byId('close').onclick = () => guide.close();
guide.onclose = visibility;
guide.onclick = (e) => {
  if (e.target === guide && !guide.matches(':hover')) guide.close();
};
byId('fullscreen').hidden = !document.fullscreenEnabled;
byId('fullscreen').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    hint('Браузер не разрешил полноэкранный режим.');
  }
};
document.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement) icon('fullscreen', 'exit', 'Выйти из полноэкранного режима');
  else icon('fullscreen', 'open', 'На весь экран');
});

reflectSettings();
refresh();
byId('fallback').hidden = true;
