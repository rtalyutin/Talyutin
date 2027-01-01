import { launch, LaunchError, asFailure } from './launch.ts';
import { streetPage, streetVisit, streetBookmark } from './bukharin/visits.ts';
import { Journal } from './checkpoint.ts';
import { initialYear, type Manifest, type Year } from './contract.ts';
import { bindInput } from './input.ts';
import { openRelease } from './load.ts';
import { nextFrame, Passage } from './passage.ts';
import { dismissOutside, find, picker } from './picker.ts';
import {
  peaceApproach,
  drawPlan,
  gardenVisit,
  houseVisit,
  mapStops,
  showStops,
  strelkaVisit,
} from './plan.ts';
import { squareVisit } from './square.ts';
import { activeIn } from './strelka/plan.ts';
import { atPosition, release, type Session, sessions } from './session.ts';
import { MotionResolution } from './pacing.ts';
import { qualityControl } from './quality.ts';
import { soundControl } from './sound.ts';
import { Tour, tourPose } from './tour.ts';
import { openDevice } from './webgl.ts';
import { initialView } from './world.ts';

type Mode = 'loading' | 'ready' | 'walking' | 'paused' | 'error';
const timeout = 45_000;
const lyceumHash = '#lyceum-1911';
const storageWarning = 'Сохранение недоступно. Прогулка продолжится до закрытия страницы.';

function toggleMessage(target: HTMLElement, message: string) {
  if (target.textContent !== message) target.textContent = message;
  target.hidden = message.length === 0;
}
function viewport(canvas: HTMLCanvasElement, moving: boolean, slow: boolean, factor: number) {
  // Supersample the stationary scene. On systems without a GPU, constrain
  // only the moving picture, then return to full detail after the last input.
  const width = canvas.clientWidth || 1,
    height = canvas.clientHeight || 1;
  const coarse = matchMedia('(pointer:coarse)').matches;
  const target = moving
    ? slow
      ? 512 * 288
      : coarse
        ? 1280 * 720
        : 1920 * 1080
    : slow || coarse
      ? 1920 * 1080
      : 2880 * 1620;
  const scale = Math.min(
    4096 / Math.max(width, height),
    Math.sqrt(target / (width * height)),
    Math.max(1, devicePixelRatio) * (moving ? 1 : 1.55)
  );
  const w = Math.max(1, Math.round(width * scale * factor));
  const h = Math.max(1, Math.round(height * scale * factor));
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
}
export function startApp() {
  const startup = launch('yaroslavl-walk');
  const district = new URLSearchParams(location.search).get('district');
  const street = district === 'andropova' || district === 'kazanskaya' ? district : undefined;
  if (street) streetPage(street);
  let reload = false;
  let phase: Parameters<typeof startup.stage>[0] = 'capabilities';
  const view = find<HTMLCanvasElement>('#view');
  const modal = find<HTMLDialogElement>('#details');
  const progress = find<HTMLProgressElement>('#progress');
  const begin = find<HTMLButtonElement>('#begin');
  const screen = find<HTMLButtonElement>('#screen');
  const hint = find('#hint'),
    notice = find('#notice');
  const needle = find<SVGGElement>('#needle');
  const entry = find('#menu'),
    header = find('#top'),
    commands = find('#commands');
  const walk = find('#walk'),
    retry = find<HTMLButtonElement>('#retry');
  const feedback = find('#feedback');
  const again = find<HTMLButtonElement>('#again');
  let passage: Passage<Session> | null = null;
  let edition: Manifest;
  let journal: Journal | undefined;
  let repeatYear: Year | undefined;
  let restored = false,
    composeStart = true,
    unsaved = false;
  let previousSave = 0,
    feedbackTimer = 0;
  let mode: Mode = 'loading';
  let frame = 0,
    previous = 0,
    sceneTime = 0,
    lastInput = -10000,
    hintExpiry = 0;
  let moving = false,
    unpaintedMotion = false,
    dirty = false;
  let request: AbortController | null = null;
  let destination = '';
  let lost = false;
  const resolution = new MotionResolution();
  const touch = matchMedia('(pointer:coarse)');
  let lastFrame = 0;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const automatic = find<HTMLButtonElement>('#tour');
  let tour: Tour | undefined;
  const sound = soundControl(find<HTMLButtonElement>('#sound'), tell);
  const quality = qualityControl(find<HTMLButtonElement>('#quality'), {
    current: () => passage?.current,
    paint: (session) => paint(session, moving && mode === 'walking'),
    failed: fail,
    report: tell,
  });
  function enterYear(year: Year) {
    automatic.hidden = !!street || year !== 1911;
    tour = undefined;
    quality.enter();
  }

  function active() {
    return mode === 'walking' && !modal.open && !dates.dialog.open && passage ? passage.current.world : null;
  }
  function save() {
    if (!passage) return;
    const { world } = passage.current;
    if (street) streetBookmark(world.year, world.pose, street);
    else if (journal && !journal.save(world)) toggleMessage(find('#storage'), storageWarning);
    unsaved = false;
    previousSave = performance.now();
  }
  function tell(message: string, year?: Year) {
    clearTimeout(feedbackTimer);
    repeatYear = year;
    again.hidden = !year;
    find('#feedback-check').hidden = !year;
    feedback.hidden = !message;
    find('#message').textContent = message;
    if (message && !year) feedbackTimer = window.setTimeout(() => tell(''), 7600);
  }
  function freeze() {
    sound.play(false);
    input.clear();
    cancelAnimationFrame(frame);
    frame = 0;
    toggleMessage(hint, '');
    toggleMessage(notice, '');
    if (mode === 'walking') save();
    tell('');
  }
  function resume() {
    if (!passage) return;
    if (mode !== 'walking') {
      dates.menu.focus({ preventScroll: true });
      return;
    }
    sound.play(true);
    view.focus({ preventScroll: true });
    previous = performance.now();
    resolution.reset();
    lastFrame = 0;
    lastInput = -10000;
    dirty = moving;
    unpaintedMotion = false;
    moving = false;
    toggleMessage(notice, passage.current.world.notice);
    frame = requestAnimationFrame(tick);
  }
  const dates = picker(
    {
      available: () => !!passage && !modal.open,
      freeze,
      select(year) {
        if (passage && passage.pending !== year) {
          dates.progress(year);
          void passage.select(year);
        }
      },
      cancel: () => passage?.cancel(),
      resume,
    },
    street
  );
  function showHint(text: string) {
    toggleMessage(hint, text);
    hintExpiry = performance.now() + 4900;
  }
  const input = bindInput(view, find('#joystick'), find<HTMLButtonElement>('#run'), {
    active,
    pause,
    map: () => details(true),
    hint: showHint,
  });

  function transition(next: Mode) {
    const walking = next === 'walking';
    mode = next;
    document.body.dataset.mode = next;
    entry.hidden = header.hidden = commands.hidden = walking;
    walk.hidden = !walking;
    find('#actions').hidden = next !== 'ready' && next !== 'paused';
    find('#failure').hidden = next !== 'error';
    find('#loading').hidden = next !== 'loading';
    find('#begin span').textContent = next === 'paused' || restored ? 'Продолжить' : 'Начать прогулку';
    dates.menu.disabled = next === 'loading' || next === 'error';
    find('#about').hidden = next === 'loading' || next === 'error';
    view.tabIndex = walking ? 0 : -1;
    if (!walking) {
      sound.play(false);
      input.clear();
      toggleMessage(notice, '');
      toggleMessage(hint, '');
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function paint(current: Session, low: boolean) {
    viewport(view, low, current.slow, low && quality.active() && !current.slow ? resolution.factor : 1);
    const pose = current.world.pose;
    try {
      current.draw.render(pose, sceneTime, low);
    } catch (error) {
      if (lost || !quality.recover(current)) throw error;
      current.draw.render(pose, sceneTime, low);
      current.draw.finish();
    }
    needle.style.transform = `rotate(${-pose.yaw}rad)`;
    if (mode === 'walking') toggleMessage(notice, current.world.notice);
  }
  function fail(error: unknown) {
    quality.reset(lost);
    tour = undefined;
    request?.abort();
    request = null;
    passage?.dispose();
    passage = null;
    dates.close();
    tell('');
    if (modal.open) modal.close();
    transition('error');
    const failure = asFailure(error, phase === 'fetch' || phase === 'manifest' ? 'DATA' : 'RENDER', phase);
    reload = failure.code === 'HTTP_410';
    retry.textContent = reload ? 'Обновить страницу' : 'Повторить';
    find('#reason').textContent = startup.fail(failure);
    retry.focus({ preventScroll: true });
  }
  function tick(now: number) {
    frame = 0;
    const session = passage?.current;
    if (!session || !active()) return;
    try {
      const dt = Math.max(0, (now - previous) / 1000);
      previous = now;
      const before = session.world.pose;
      const motion = input.advance(session.world, dt);
      let changed = motion.moving;
      if (tour) {
        if (changed) {
          tour = undefined;
          toggleMessage(hint, '');
        } else {
          if (!tour.advance(session.world, dt)) {
            tour = undefined;
            showHint('Теперь можно идти в любую сторону');
          }
          changed = true;
        }
      }
      const after = session.world.pose;
      sound.walk(session, Math.hypot(after.x - before.x, after.z - before.z), motion.gait, quality.active());
      if (changed) {
        if (!feedback.hidden && !repeatYear) tell('');
        lastInput = now;
        unpaintedMotion = true;
        unsaved = true;
      }
      if (unsaved && (now - lastInput > 400 || now - previousSave >= 2000)) save();
      // A GPU fence can outlast the idle threshold. Show the pending turn at
      // motion quality first, then restore detail once that frame is visible.
      const low = unpaintedMotion || now - lastInput < (session.slow ? 620 : 190);
      const animate =
        !session.slow && !reducedMotion.matches && (session.world.pose.x > 780 || quality.active());
      if (!reducedMotion.matches && (!session.slow || low)) sceneTime += Math.min(0.24, dt);
      if (hintExpiry < now && !hint.hidden) toggleMessage(hint, '');
      dirty ||= changed || low !== moving || animate;
      const adaptive = quality.active() && !session.slow;
      const hz = touch.matches || !low ? 30 : 60;
      const due = !adaptive || !animate || (low && !moving) || now - lastFrame >= 1000 / hz - 1.6;
      // Only the optional pass may consume its own fence failure and
      // return to standard. Movement and input still advance above.
      if (dirty && due && !quality.confirming() && session.draw.available()) {
        if (adaptive && (low || animate)) resolution.frame(now, hz);
        lastFrame = now;
        paint(session, low || animate);
        unpaintedMotion = false;
        moving = low;
        dirty = false;
      }
      frame = requestAnimationFrame(tick);
    } catch (error) {
      fail(error);
    }
  }
  function walkIn() {
    if (!passage || (mode !== 'ready' && mode !== 'paused') || modal.open || dates.dialog.open) return;
    const first = mode === 'ready';
    input.clear();
    composeStart = false;
    save();
    if (first && destination && destination === location.hash) {
      history.replaceState(null, '', location.pathname + location.search);
      destination = '';
    }
    transition('walking');
    resume();
    if (first && !tour)
      showHint(
        matchMedia('(pointer:coarse)').matches
          ? 'Слева — движение, справа — обзор'
          : 'Щёлкните по сцене для обзора мышью'
      );
  }
  function pause() {
    dates.cancel();
    const session = passage?.current;
    if (mode !== 'walking' || !session) return;
    save();
    transition('paused');
    begin.focus({ preventScroll: true });
    try {
      paint(session, false);
    } catch (error) {
      fail(error);
    }
  }
  function details(map: boolean) {
    if (!passage || modal.open || dates.dialog.open) return;
    pause();
    const session = passage?.current;
    if (!session) return;
    find('#history').hidden = map;
    find('#district').hidden = !map;
    find('#dialogTitle').textContent = map ? 'Карта квартала' : 'О реконструкции';
    if (map) {
      const stops = mapStops(edition, session.scene, view.clientWidth / view.clientHeight);
      const [west, north, east, south] = session.scene.bounds;
      find('#mapSize').textContent = east - west + ' × ' + (south - north) + ' м';
      const warning = find('#mapStatus');
      toggleMessage(warning, '');
      drawPlan(find<HTMLCanvasElement>('#plan'), session.scene, session.cover, session.world.pose, stops);
      showStops(find('#stops'), stops, session.world.year, session.world.pose, (target) => {
        if (!modal.open || !passage || passage.current !== session) return;
        try {
          const visit = atPosition(session.scene, target);
          if (!passage.reposition(visit.world)) {
            toggleMessage(warning, 'Не удалось показать это место. Вы остались в прежней точке.');
            return;
          }
          tour = undefined;
          modal.close();
          walkIn();
          tell(visit.message);
        } catch (error) {
          fail(error);
        }
      });
    }
    modal.showModal();
    modal.scrollTop = 0;
  }
  async function prepare() {
    if (request || passage) return;
    if (lost) {
      find('#reason').textContent =
        'Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.';
      return;
    }
    startup.begin();
    phase = 'capabilities';
    const task = new AbortController();
    request = task;
    transition('loading');
    progress.value = 0;
    const timer = window.setTimeout(() => task.abort(new DOMException('timeout', 'TimeoutError')), timeout);
    let next: Session | null = null;
    try {
      const device = openDevice(view);
      phase = 'manifest';
      startup.stage(phase);
      const manifest = await openRelease(task.signal);
      task.signal.throwIfAborted();
      edition = manifest;
      dates.configure(manifest);
      journal = street ? undefined : new Journal(manifest);
      const state = journal?.read();
      toggleMessage(find('#storage'), state?.kind === 'unavailable' ? storageWarning : '');
      // A shared view ignores the saved position until the visitor starts walking.
      const lyceum = location.hash === lyceumHash;
      const saved = !lyceum && state?.kind === 'candidate' ? state.data : undefined;
      const group = sessions(device, manifest, street);
      progress.value = 7;
      const garden = gardenVisit(manifest, location.hash);
      const visit = street
        ? streetVisit(manifest, location.hash, street)
        : (squareVisit(location.hash) ??
          strelkaVisit(location.hash) ??
          houseVisit(manifest, location.hash, view.clientWidth / view.clientHeight) ??
          (garden && peaceApproach(garden)));
      destination = !street && (visit || lyceum) ? location.hash : '';
      const report = (n: number) => {
        if (request === task) progress.value = n;
      };
      phase = 'fetch';
      startup.scene(visit?.year ?? saved?.year ?? initialYear, !visit && !!saved);
      const result = visit
        ? await group.change(visit.year, visit.view, task.signal, report)
        : await group.initial(saved, task.signal, report);
      next = result.visit;
      task.signal.throwIfAborted();
      restored = !!result.restored;
      composeStart = !visit && !restored;
      phase = 'firstFrame';
      startup.stage(phase);
      paint(next, false);
      // With the square, a blocking error read here would stall input and
      // optional downloads. Validate both modes before publishing the frame.
      const waitForSquare = !street && activeIn(next.world.year);
      if (waitForSquare) quality.prepare(next);
      else next.draw.finish();
      progress.value = 96;
      await document.fonts.ready;
      do {
        await nextFrame(task.signal);
        task.signal.throwIfAborted();
      } while (!next.draw.available());
      if (waitForSquare) next.draw.finish();
      if (device.gl.isContextLost()) throw new Error('Сбой графики. Повторите запуск квартала.');
      startup.scene(next.world.year, restored);
      startup.ready(next.world.year);
      phase = 'ready';
      passage = new Passage(next, {
        prepare(year, from, signal) {
          if (!AbortSignal.timeout) throw new LaunchError('ABORT_TIMEOUT', 'capabilities');
          const bounded = AbortSignal.any([signal, AbortSignal.timeout(timeout)]);
          return group.change(year, from, bounded, (n) => {
            if (!bounded.aborted) dates.progress(year, n);
          });
        },
        nextFrame,
        paint(visit) {
          paint(visit, false);
          visit.draw.finish();
        },
        release,
        commit(visit, message) {
          composeStart = false;
          moving = false;
          startup.ready(visit.world.year);
          dates.update(visit.world.year);
          enterYear(visit.world.year);
          save();
          dates.close();
          tell(message);
        },
        failed(year, reason) {
          dates.close();
          const failure = asFailure(reason, 'DATA', 'fetch');
          reload = failure.code === 'HTTP_410';
          again.textContent = reload ? 'Обновить страницу' : 'Повторить';
          tell(`Не удалось открыть ${year} год. ${startup.fail(failure, year)}`, year);
        },
      });
      dates.update(next.world.year);
      next = null;
      if (visit) tell(result.message || visit.name);
      else if (state?.kind === 'invalid') tell('Сохранение повреждено или устарело. Вы у начала маршрута.');
      else tell(result.message);
      progress.value = 100;
      transition('ready');
      enterYear(passage.current.world.year);
    } catch (error) {
      if (next) release(next);
      if (request === task) fail(task.signal.aborted ? asFailure(error, 'TIMEOUT', phase) : error);
    } finally {
      clearTimeout(timer);
      if (request === task) request = null;
    }
  }

  automatic.addEventListener('click', () => {
    if (street || !passage || passage.current.world.year !== 1911 || dates.dialog.open || modal.open) return;
    try {
      const { world } = atPosition(passage.current.scene, tourPose(0));
      const previousTime = sceneTime;
      sceneTime = 0;
      if (!passage.reposition(world)) {
        sceneTime = previousTime;
        tell('Не удалось начать маршрут. Вы остались в прежней точке.');
        return;
      }
      tour = new Tour();
      tell('');
      walkIn();
      showHint('Начните идти или осмотритесь, чтобы взять управление');
    } catch (error) {
      fail(error);
    }
  });
  document.addEventListener('keydown', (event) => {
    if (
      !passage ||
      modal.open ||
      dates.dialog.open ||
      event.repeat ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;
    if (event.code === 'KeyU') {
      event.preventDefault();
      quality.toggle();
    }
    if (event.code === 'KeyV') {
      event.preventDefault();
      void sound.toggle();
    }
  });
  begin.addEventListener('click', walkIn);
  retry.addEventListener('click', () => (reload ? location.reload() : void prepare()));
  find('#pause').addEventListener('click', pause);
  find('#map').addEventListener('click', () => details(true));
  find('#quickMap').addEventListener('click', () => details(true));
  find('#about').addEventListener('click', () => details(false));
  find('#close').addEventListener('click', () => modal.close());
  dismissOutside(modal, () => modal.close());
  find('#dismiss').addEventListener('click', () => tell(''));
  again.addEventListener('click', () => {
    if (reload) location.reload();
    else if (repeatYear) dates.select(repeatYear);
  });
  screen.hidden = !document.fullscreenEnabled;
  screen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      screen.hidden = true;
    }
  });
  document.addEventListener('fullscreenchange', () => {
    const full = Boolean(document.fullscreenElement);
    const title = full ? 'Выйти из полноэкранного режима' : 'На весь экран';
    screen.title = title;
    screen.setAttribute('aria-label', title);
    find('#screen use').setAttribute('href', full ? '#shrink' : '#expand');
  });
  view.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    lost = true;
    fail(new LaunchError('CONTEXT_LOST', 'gpu'));
  });
  view.addEventListener('webglcontextrestored', () => {
    lost = false;
    find('#reason').textContent = 'Графика восстановлена. Можно заново открыть квартал.';
  });
  let resize = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resize);
    resize = requestAnimationFrame(() => {
      const session = passage?.current;
      if (session)
        try {
          if (mode === 'ready' && composeStart && !dates.dialog.open) {
            const target = initialView(view.clientWidth / view.clientHeight);
            const pose = session.world.pose;
            session.world.look(target.yaw - pose.yaw, target.pitch - pose.pitch);
          }
          paint(session, moving && mode === 'walking');
        } catch (error) {
          fail(error);
        }
    });
  });
  // Following the link again after walking can change only the fragment.
  // Re-enter through the same validated startup path as a fresh tab.
  window.addEventListener('hashchange', () => {
    if (
      !street &&
      location.hash !== lyceumHash &&
      !squareVisit(location.hash) &&
      !strelkaVisit(location.hash) &&
      !(edition && (houseVisit(edition, location.hash) || gardenVisit(edition, location.hash)))
    )
      return;
    if (!street && mode === 'walking') save();
    location.reload();
  });
  void prepare();
  return () => passage?.current.world;
}
