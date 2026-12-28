import { launch, LaunchError, asFailure } from './launch.ts';
import { Journal } from './checkpoint.ts';
import { initialYear, type Manifest, type Year } from './contract.ts';
import { bindInput } from './input.ts';
import { openRelease } from './load.ts';
import { nextFrame, Passage } from './passage.ts';
import { dismissOutside, find, picker } from './picker.ts';
import { drawPlan, gardenVisit, stopsFor, showStops } from './plan.ts';
import { atPosition, release, type Session, sessions } from './session.ts';
import { openContext } from './webgl.ts';
import { initialView } from './world.ts';

type Mode = 'loading' | 'ready' | 'walking' | 'paused' | 'error';
const timeout = 45_000;
const storageWarning = 'Сохранение недоступно. Прогулка продолжится до закрытия страницы.';

function toggleMessage(target: HTMLElement, message: string) {
  if (target.textContent !== message) target.textContent = message;
  target.hidden = message.length === 0;
}
function viewport(canvas: HTMLCanvasElement, moving: boolean, slow: boolean) {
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
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
}
export function startApp() {
  const startup = launch('yaroslavl-walk');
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

  function active() {
    return mode === 'walking' && !modal.open && !dates.dialog.open && passage ? passage.current.world : null;
  }
  function save() {
    if (!passage || !journal) return;
    if (!journal.save(passage.current.world)) toggleMessage(find('#storage'), storageWarning);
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
    view.focus({ preventScroll: true });
    previous = performance.now();
    lastInput = -10000;
    dirty = moving;
    unpaintedMotion = false;
    moving = false;
    toggleMessage(notice, passage.current.world.notice);
    frame = requestAnimationFrame(tick);
  }
  const dates = picker({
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
  });
  function showHint(text: string) {
    toggleMessage(hint, text);
    hintExpiry = performance.now() + 4900;
  }
  const input = bindInput(view, find('#joystick'), {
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
      input.clear();
      toggleMessage(notice, '');
      toggleMessage(hint, '');
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function paint(current: Session, low: boolean) {
    viewport(view, low, current.slow);
    const pose = current.world.pose;
    current.draw.render(pose, sceneTime);
    needle.style.transform = `rotate(${-pose.yaw}rad)`;
    if (mode === 'walking') toggleMessage(notice, current.world.notice);
  }
  function fail(error: unknown) {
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
      const changed = input.advance(session.world, dt);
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
      const animateWater = !session.slow && session.world.pose.x > 780;
      if (hintExpiry < now && !hint.hidden) toggleMessage(hint, '');
      dirty ||= changed || low !== moving || animateWater;
      if (dirty && session.draw.available()) {
        sceneTime += Math.min(0.1, dt);
        paint(session, low || animateWater);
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
    if (first)
      showHint(
        matchMedia('(pointer:coarse)').matches
          ? 'Слева ходьба, справа обзор'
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
      const stops = stopsFor(edition, session.world.year);
      const warning = find('#mapStatus');
      toggleMessage(warning, '');
      drawPlan(find<HTMLCanvasElement>('#plan'), session.scene, session.cover, session.world.pose, stops);
      showStops(find('#stops'), stops, session.world.year, (target) => {
        if (!modal.open || !passage || passage.current !== session) return;
        try {
          const visit = atPosition(session.scene, target);
          if (!passage.reposition(visit.world)) {
            toggleMessage(warning, 'Не удалось показать это место. Вы остались в прежней точке.');
            return;
          }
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
      const gl = openContext(view);
      phase = 'manifest';
      startup.stage(phase);
      const manifest = await openRelease(task.signal);
      task.signal.throwIfAborted();
      edition = manifest;
      dates.configure(manifest);
      journal = new Journal(manifest);
      const state = journal.read();
      toggleMessage(find('#storage'), state.kind === 'unavailable' ? storageWarning : '');
      const saved = state.kind === 'candidate' ? state.data : undefined;
      const group = sessions(view, manifest);
      progress.value = 7;
      const visit = gardenVisit(manifest, location.hash);
      destination = visit ? location.hash : '';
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
      restored = !visit && !!saved && (!result.message || saved.world !== manifest.world);
      composeStart = !visit && !restored;
      phase = 'firstFrame';
      startup.stage(phase);
      paint(next, false);
      next.draw.finish();
      progress.value = 96;
      await document.fonts.ready;
      do {
        await nextFrame(task.signal);
        task.signal.throwIfAborted();
      } while (!next.draw.available());
      if (gl.isContextLost()) throw new Error('Сбой графики. Повторите запуск квартала.');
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
      else if (state.kind === 'invalid') tell('Сохранение повреждено или устарело. Вы у начала маршрута.');
      else tell(result.message);
      progress.value = 100;
      transition('ready');
    } catch (error) {
      if (next) release(next);
      if (request === task) fail(task.signal.aborted ? asFailure(error, 'TIMEOUT', phase) : error);
    } finally {
      clearTimeout(timer);
      if (request === task) request = null;
    }
  }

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
  void prepare();
  return () => passage?.current.world;
}
