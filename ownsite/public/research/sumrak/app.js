import { PRESETS, solve, tour, compare } from './model.js';
import { initial, applyParams, makeLink, parseLink, readNumber, changesTour } from './session.js';
import { decimal, mountDial, symbol, time } from './dial.js';
import { readings, showClocks, pairs } from './clocks.js';
import { describe, explain, rateHint, renderStops } from './journey.js';
import { mountLab } from './lab.js';
import { createCatalog } from './content.js';
import { renderCatalog } from './catalog-view.js';

const $ = (id) => document.getElementById(id);
const on = (id, fn) => $(id).addEventListener('click', fn);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const dial = mountDial($('dial'), selectNode);
const drawer = $('drawer'),
  sheet = $('sheet');
let state = initial(),
  model,
  catalog,
  previous,
  draft,
  previewTrigger,
  afterAccept;
let target = 'a',
  run,
  announced,
  lab;
let stack = [],
  afterClose,
  noticeTimer;
const end = () => 60 * (state.params.N - 1);
const say = (text) => ($('announce').textContent = text);

function fail() {
  stop();
  $('warning').textContent = 'Расчёт недоступен. Сбросьте условия или обновите страницу.';
  $('warning').hidden = false;
  $('experiment').hidden = $('lab').hidden = $('pending').hidden = $('conclusion').hidden = true;
  $('guide').hidden = $('hypothesis').hidden = true;
  $('play').disabled = true;
  document.querySelector('.masthead').inert = true;
}

function compute(params) {
  try {
    return solve(params);
  } catch {
    fail();
    return null;
  }
}

function renderTour() {
  const N = model.N;
  $('path').max = end();
  $('legend').textContent =
    (N === 7
      ? 'VII вверху — мир людей. I, II и дальше до VI — шесть скрытых слоёв. '
      : 'Вверху Земля. Цифрами отмечены остановки вашего пути. ') +
    'Идите по часовой стрелке. ' +
    rateHint(model, 1) +
    ' Время на переходы мы не добавляем.';
  $('explanation').textContent = explain(model);
  renderStops($('stops').tBodies[0], model, selectNode);
  tick();
}

// The animation controls only the local cursor. Clocks are rebuilt even after a skipped frame.
function tick() {
  const position = tour(model, state.u);
  const done = state.u === end();
  const here = run && !state.u ? 1 : position.node;
  $('local').textContent = time(position.local);
  $('earth').textContent = time(position.earth);
  $('path').value = Math.floor(state.u);
  $('path').setAttribute('aria-valuetext', time(state.u) + ' у вас');
  dial(state, model, position, !!run, target);
  const boundary = state.u % 60 === 0;
  const key = [here, !!run, done, !!state.u, !run && boundary, model.N, reduced.matches].join('/');
  if (announced === key) return;
  announced = key;
  const story = describe(model, position, !!run);
  $('chapter').textContent = story.chapter;
  $('question').classList.toggle('result', !run && boundary && !!state.u);
  $('question').replaceChildren(
    ...story.title.map((line) => {
      const span = document.createElement('span');
      span.textContent = line;
      return span;
    })
  );
  $('subtitle').textContent = story.subtitle;
  const action = done
    ? 'Сравнить ' + symbol(3, model.N) + ' и ' + symbol(4, model.N)
    : run
      ? 'Пауза'
      : reduced.matches
        ? 'Показать итог'
        : state.u
          ? 'Продолжить'
          : 'Пройти круг';
  $('play').querySelector('span').textContent = action;
  $('play')
    .querySelector('svg')
    .toggleAttribute('hidden', done || reduced.matches);
  $('play')
    .querySelector('path')
    .setAttribute('d', run ? 'M4 3H8V17H4ZM12 3H16V17H12Z' : 'M5 2 18 10 5 18Z');
  $('stage').textContent = story.hint;
  $('step').textContent =
    !state.u && !run ? 'Войти на минуту' : boundary && !run ? 'Ещё минуту' : 'До конца минуты';
  $('step').classList.toggle('primary', !done && !run);
  $('play').classList.toggle('primary', done || !!run);
  $('duration').textContent = done
    ? 'Ниже — весь путь по минутам ↓'
    : model.N -
      1 +
      (model.N === 7 ? ' слоёв' : ' остановок') +
      ' по минуте · ' +
      (reduced.matches ? 'Без анимации' : 'Показ за ' + (model.N - 1) * 2 + ' секунд');
  const moveFocus = done && [$('step'), $('finish')].includes(document.activeElement);
  $('step').hidden = $('finish').hidden = done;
  $('again').hidden = !done;
  $('conclusion').hidden = !done;
  if (moveFocus) $('play').focus({ preventScroll: true });
  say([story.chapter, ...story.title, story.subtitle].join(' '));
}

function stop() {
  if (!run) return;
  cancelAnimationFrame(run.frame);
  run = undefined;
}
function seek(cursor) {
  stop();
  state.u = cursor;
  state.focus = tour(model, cursor).node;
  tick();
}
function pause() {
  if (run) {
    stop();
    tick();
  }
}
function advance(now) {
  if (!run) return;
  const next = run.from + Math.max(0, now - run.start) * 0.03;
  if (next >= end()) {
    seek(end());
    return;
  }
  state.u = next;
  state.focus = Math.floor(next / 60) + 1;
  tick();
  run.frame = requestAnimationFrame(advance);
}
function play() {
  if (run) {
    pause();
    return;
  }
  if (state.u === end()) {
    Object.assign(state, { a: 3, z: 4, earthSec: 1 });
    previous = null;
    go('clocks');
    return;
  }
  if (reduced.matches) {
    seek(end());
    return;
  }
  run = { from: state.u, start: performance.now() };
  advance(run.start);
}

function render() {
  $('experiment').inert = false;
  const tourMode = state.mode === 'tour',
    clocks = state.mode === 'clocks';
  $('tour').hidden = !tourMode;
  $('clocks').hidden = !clocks;
  $('experiment').hidden = state.mode === 'lab';
  $('lab').hidden = state.mode !== 'lab';
  $('conclusion').hidden = true;
  $('guide').hidden = !tourMode;
  $('hypothesis').hidden = !clocks;
  $('hypothesis').inert = false;
  for (const item of document.querySelectorAll('[data-mode]')) {
    if (state.mode === item.dataset.mode) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  if (tourMode) {
    announced = null;
    renderTour();
  } else if (clocks) {
    dial(state, model, tour(model, state.u), false, target);
    showClocks(state, model, previous, target);
  } else if (!lab) {
    lab = mountLab($('lab'), {
      params: state.params,
      change: (params) => propose(params),
      go,
      source: (source) => openPanel({ type: 'source', source }),
    });
  } else lab(state.params);
}

function go(mode) {
  if (stack.length) {
    closePanels(() => go(mode));
    return;
  }
  if (mode === 'base') {
    propose({ ...(draft ?? state).params, N: 7 }, 'tour');
    return;
  }
  pause();
  if (draft) {
    afterAccept = mode;
    $('accept').focus();
    return;
  }
  if (state.mode !== mode) {
    state.mode = mode;
    render();
    window.scrollTo(0, 0);
    const title = document.querySelector('#' + mode + ' h1');
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }
}

function apply(next, mode) {
  const result = compute(next.params);
  if (!result) return;
  previous = changesTour(state.params, next.params) ? state : previous;
  model = result;
  state = next;
  draft = previewTrigger = afterAccept = undefined;
  $('pending').hidden = true;
  if (mode && state.mode !== mode) go(mode);
  else render();
}

function propose(params, mode, overrides = {}) {
  const next = { ...applyParams(state, params), ...overrides };
  if (state.u > 0 && changesTour(state.params, params)) {
    if (!draft) previewTrigger = document.activeElement;
    draft = next;
    $('experiment').inert = $('hypothesis').inert = true;
    afterAccept = mode;
    $('pending').hidden = false;
    const preview = compute(params);
    if (!preview) return;
    const { A, B } = compare(preview, next.a, next.z, next.earthSec);
    $('pending').querySelector('p').textContent =
      (state.mode === 'lab'
        ? 'Пока это пример. '
        : 'Часы покажут ' + decimal(A) + ' и ' + decimal(B) + ' с. ') +
      'При смене правил время вашей прогулки обнулится.';
    if (state.mode === 'lab') lab(params);
    else $('accept').focus();
  } else apply(next, mode);
}

function selectNode(n) {
  if (state.mode === 'clocks') {
    const other = target === 'a' ? 'z' : 'a';
    if (state[other] === n) {
      notify('Здесь уже стоят другие часы. Выберите другое место.');
      return;
    }
    state[target] = n;
    target = other;
    previous = undefined;
    render();
  } else {
    pause();
    state.focus = n;
    tick();
    openPanel({ type: 'layer', node: n });
  }
}

function interval(raw) {
  const input = $('interval'),
    error = $('interval-error');
  try {
    const seconds = readNumber(raw);
    compare(model, state.a, state.z, seconds);
    state.earthSec = seconds;
    previous = undefined;
    input.removeAttribute('aria-invalid');
    error.hidden = true;
    showClocks(state, model, previous, target);
  } catch (reason) {
    input.setAttribute('aria-invalid', 'true');
    error.textContent = reason.message;
    error.hidden = false;
  }
}

function renderPanel(panel) {
  const snapshot = draft ?? state;
  const activeModel = draft ? solve(draft.params) : model;
  sheet.replaceChildren();
  if (catalog === undefined) {
    sheet.textContent = 'Загружаем справочник…';
  } else if (panel.type === 'comparison') {
    const header = document.createElement('h2');
    header.textContent = 'Пока в мире людей прошло ' + decimal(snapshot.earthSec) + ' с';
    const result = document.createElement('div');
    readings(result, { ...snapshot, a: snapshot.params.N, z: panel.node }, activeModel);
    const note = document.createElement('p');
    note.textContent =
      panel.creature === 'cats'
        ? 'Расчёт для приборов. Пульс кота неизвестен.'
        : 'Это расчёт для приборов. О свойствах существа он ничего не говорит.';
    sheet.append(header, result, note);
  } else {
    renderCatalog(sheet, {
      panel,
      model: activeModel,
      params: snapshot.params,
      catalog,
      go,
      open: openPanel,
      close: () => closePanels(),
      compare: (node) => openPanel({ type: 'comparison', node, creature: panel.creature }),
    });
  }
  sheet.scrollTop = 0;
  sheet.focus({ preventScroll: true });
}

// Each panel owns a history entry. Retain the original controls, selection and scroll on Back.
function openPanel(panel, push = true) {
  pause();
  if (push && panel.type === 'creatures' && !panel.layers) {
    const first = stack.findLastIndex((item) => item.panel.type === 'creatures' && !item.panel.layers);
    if (first >= 0) {
      if (first + 1 < stack.length) history.go(first + 1 - stack.length);
      return;
    }
  }
  if (push && !stack.length)
    history.replaceState({ panels: [] }, '', location.pathname + location.search + makeLink(state));
  const entry = {
    panel,
    trigger: document.activeElement,
    top: sheet.scrollTop,
    children: [...sheet.childNodes],
  };
  stack.push(entry);
  if (push)
    history.pushState(
      { panels: stack.map((item) => item.panel) },
      '',
      location.pathname + location.search + makeLink(draft ?? state, panel)
    );
  if (!drawer.open) drawer.showModal();
  renderPanel(panel);
}
function closePanels(callback) {
  if (!stack.length) return;
  afterClose = callback;
  history.go(-stack.length);
}
function unwind(depth) {
  let last;
  while (stack.length > depth) last = stack.pop();
  if (!last) return;
  if (stack.length) {
    sheet.replaceChildren(...last.children);
    sheet.scrollTop = last.top;
  } else {
    drawer.close();
    sheet.replaceChildren();
  }
  last.trigger?.focus({ preventScroll: true });
  if (!stack.length && afterClose) {
    const task = afterClose;
    afterClose = null;
    task();
  }
}
window.addEventListener('popstate', (event) => {
  const panels = event.state?.panels;
  if (!panels) {
    unwind(0);
    restore();
    return;
  }
  unwind(panels.length);
  // Forward may point to a seven-layer card after switching to a smaller chain.
  if (!stack.length && panels.length) {
    const saved = parseLink(location.hash, catalog).state;
    if (saved.params.N !== (draft ?? state).params.N) restore(false);
  }
  for (const panel of panels.slice(stack.length)) openPanel(panel, false);
});
drawer.addEventListener('cancel', (e) => {
  e.preventDefault();
  history.back();
});
drawer.addEventListener('click', (e) => {
  if (
    e.target === drawer &&
    (e.clientX < drawer.getBoundingClientRect().left || e.clientY < drawer.getBoundingClientRect().top)
  )
    closePanels();
});

function notify(text, url) {
  const notice = $('notice');
  clearTimeout(noticeTimer);
  (drawer.open ? drawer : document.body).append(notice);
  notice.textContent = text;
  notice.hidden = false;
  if (url) {
    const input = document.createElement('input');
    input.type = 'text';
    input.readOnly = true;
    input.setAttribute('aria-label', 'Ссылка на опыт');
    input.value = url;
    notice.append(input);
    input.select();
    input.onblur = () => (notice.hidden = true);
  } else noticeTimer = setTimeout(() => (notice.hidden = true), 2600);
}

async function share() {
  pause();
  const panel = stack.at(-1)?.panel;
  const snapshot = draft ?? state;
  const experience =
    panel?.type === 'comparison'
      ? { ...snapshot, mode: 'clocks', a: snapshot.params.N, z: panel.node }
      : snapshot;
  const url = location.origin + location.pathname + makeLink(experience, panel);
  try {
    await navigator.clipboard.writeText(url);
    notify('Ссылка скопирована');
  } catch {
    notify('Скопируйте ссылку', url);
  }
}

function restore(openSaved = true) {
  stop();
  const saved = parseLink(location.hash, catalog);
  state = saved.state;
  model = compute(state.params);
  if (!model) return;
  $('warning').hidden = !saved.warning;
  $('warning').textContent = saved.warning ?? '';
  previous = draft = previewTrigger = afterAccept = undefined;
  target = 'a';
  $('play').disabled = false;
  document.querySelector('.masthead').inert = false;
  $('pending').hidden = $('interval-error').hidden = true;
  $('interval').removeAttribute('aria-invalid');
  render();
  if (openSaved && saved.panel && catalog !== undefined) {
    openPanel({ type: 'creatures', layers: saved.panel.layers });
    if (saved.panel.creature) openPanel(saved.panel);
  }
}

for (const item of document.querySelectorAll('[data-mode]')) item.onclick = () => go(item.dataset.mode);
for (const button of document.querySelectorAll('[data-panel]'))
  button.onclick = () => openPanel({ type: button.dataset.panel });
for (const button of document.querySelectorAll('[data-copy]')) button.onclick = share;
for (const button of document.querySelectorAll('[data-target]'))
  button.onclick = () => {
    target = button.dataset.target;
    render();
  };
for (const key of ['a', 'z'])
  $(key).onchange = (e) => {
    target = key;
    selectNode(Number(e.target.value));
  };
on('play', play);
on('finish', () => seek(end()));
on('again', () => {
  seek(0);
  $('play').focus({ preventScroll: true });
  if (!reduced.matches) play();
});
on('restart', () => seek(0));
on('step', () => seek(Math.min(end(), (Math.floor(state.u / 60) + 1) * 60)));
$('path').oninput = (e) => seek(Number(e.target.value));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});
reduced.addEventListener('change', () => {
  pause();
  if (state.mode === 'tour') renderTour();
});
$('interval').oninput = (e) => interval(e.target.value);
$('signal').oninput = (e) => interval(e.target.value);
for (const choice of document.querySelectorAll('[data-pair]'))
  choice.onclick = () => {
    const [a, z] = pairs(model.N)[choice.dataset.pair];
    Object.assign(state, { a, z, earthSec: 1 });
    target = 'a';
    previous = undefined;
    render();
  };
on('balance', () => propose({ ...state.params, q: 0.5 }));
on('shift', () => propose({ ...state.params, q: 0.51 }));
on('linear', () => propose(PRESETS.linear, 'clocks', { a: 3, z: 4, earthSec: 1 }));
on('pair-list', () =>
  openPanel({ type: 'creatures', layers: model.N === 7 ? [state.a, state.z] : undefined })
);
on('to-lab', () => go('lab'));
on('explain', () => go('lab'));
on('lift', () => openPanel({ type: 'source', source: 's03', highlight: 'lift-twin' }));
on('rules', () => {
  go('lab');
  const controls = $('model-controls');
  controls.open = true;
  controls.querySelector('summary').focus();
});
on('back', () => history.back());
on('close', () => closePanels());
on('accept', () => {
  if (!draft) return;
  const trigger = previewTrigger;
  const mode = state.mode;
  apply(draft, afterAccept);
  if (mode === state.mode) {
    if (mode === 'clocks') {
      $('readings').focus({ preventScroll: true });
      $('readings').scrollIntoView({ block: 'center' });
    } else trigger?.focus();
  }
});
on('cancel', () => {
  const trigger = previewTrigger;
  draft = previewTrigger = afterAccept = undefined;
  $('pending').hidden = true;
  render();
  trigger?.focus();
});
on('reset', () => {
  for (const section of document.querySelectorAll('main details')) section.open = false;
  history.replaceState(null, '', location.pathname + location.search);
  restore();
  window.scrollTo(0, 0);
});

async function start() {
  // Start the clocks independently. A late catalogue must never rewind a running tour.
  const requested = location.hash;
  restore(false);
  try {
    const response = await fetch('./catalog.json', { signal: AbortSignal.timeout(3500) });
    catalog = response.ok ? createCatalog(await response.json()) : null;
  } catch {
    catalog = null;
  }
  if (stack.length) renderPanel(stack.at(-1).panel);
  else if (requested && requested === location.hash && !run) {
    if (history.state?.panels?.length) {
      for (const saved of history.state.panels) openPanel(saved, false);
      return;
    }
    const panel = parseLink(requested, catalog).panel;
    if (!panel) return;
    openPanel({ type: 'creatures', layers: panel.layers });
    if (panel.creature) openPanel(panel);
  }
}
start().catch(fail);
