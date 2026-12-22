import type { Renderer } from './camera.ts';
import type { WorldData } from './contract.ts';
import { bindInput } from './input.ts';
import { keepPlan, load } from './load.ts';
import { drawPlan } from './plan.ts';
import { openContext, software, webgl } from './webgl.ts';
import { initialView, World } from './world.ts';

type Mode = 'loading' | 'ready' | 'walking' | 'paused' | 'error';
interface Session {
  world: World;
  draw: Renderer;
  scene: WorldData['scene'];
  cover: ImageBitmap;
  slow: boolean;
}

function toggleMessage(target: HTMLElement, message: string) {
  if (target.textContent !== message) target.textContent = message;
  target.hidden = message.length === 0;
}
function find<T extends Element = HTMLElement>(selector: string): T {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Отсутствует элемент интерфейса ${selector}`);
  return node;
}

function viewport(canvas: HTMLCanvasElement, moving: boolean, slow: boolean) {
  // Supersample the stationary scene. On systems without a GPU, constrain
  // only the moving picture, then return to full detail after the last input.
  const width = canvas.clientWidth || 1,
    height = canvas.clientHeight || 1;
  const target = moving ? (slow ? 512 * 288 : 1920 * 1080) : slow ? 1920 * 1080 : 2880 * 1620;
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
function release(session: Session | null) {
  if (!session) return;
  session.draw.dispose();
  session.cover.close();
}

export function startApp() {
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
  let session: Session | null = null;
  let mode: Mode = 'loading';
  let frame = 0,
    previous = 0,
    sceneTime = 0,
    lastInput = -10000,
    hintExpiry = 0;
  let moving = false,
    dirty = false;
  let request: AbortController | null = null;
  let lost = false;

  function active() {
    return mode === 'walking' && !modal.open && session ? session.world : null;
  }
  function showHint(text: string) {
    toggleMessage(hint, text);
    hintExpiry = performance.now() + 4900;
  }
  const input = bindInput(view, { active, pause, map: () => details(true), hint: showHint });

  function transition(next: Mode) {
    const walking = next === 'walking';
    mode = next;
    document.body.dataset.mode = next;
    entry.hidden = header.hidden = commands.hidden = walking;
    walk.hidden = !walking;
    find('#actions').hidden = next !== 'ready' && next !== 'paused';
    find('#failure').hidden = next !== 'error';
    find('#loading').hidden = next !== 'loading';
    find('#begin span').textContent = next === 'paused' ? 'Продолжить' : 'Начать прогулку';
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
    release(session);
    session = null;
    if (modal.open) modal.close();
    transition('error');
    const cause = error instanceof Error ? error.message : '';
    find('#reason').textContent = /[А-Яа-яЁё]/.test(cause)
      ? cause
      : 'Не удалось открыть квартал. Обновите страницу и попробуйте ещё раз.';
    retry.focus({ preventScroll: true });
  }
  function tick(now: number) {
    frame = 0;
    if (!session || !active()) return;
    try {
      const dt = Math.max(0, (now - previous) / 1000);
      previous = now;
      const changed = input.advance(session.world, dt);
      if (changed) lastInput = now;
      const low = now - lastInput < (session.slow ? 620 : 190);
      const animateWater = !session.slow && session.world.pose.x > 780;
      if (hintExpiry < now && !hint.hidden) toggleMessage(hint, '');
      dirty ||= changed || low !== moving || animateWater;
      if (dirty && session.draw.available()) {
        sceneTime += Math.min(0.1, dt);
        paint(session, low || animateWater);
        moving = low;
        dirty = false;
      }
      frame = requestAnimationFrame(tick);
    } catch (error) {
      fail(error);
    }
  }
  function walkIn() {
    if (!session || (mode !== 'ready' && mode !== 'paused') || modal.open) return;
    const first = mode === 'ready';
    input.clear();
    transition('walking');
    view.focus({ preventScroll: true });
    if (first)
      showHint(
        matchMedia('(pointer: coarse)').matches
          ? 'Проведите пальцем, чтобы осмотреться'
          : 'Щёлкните по сцене для обзора мышью'
      );
    toggleMessage(notice, session.world.notice);
    previous = performance.now();
    lastInput = -10000;
    moving = false;
    dirty = false;
    frame = requestAnimationFrame(tick);
  }
  function pause() {
    if (mode !== 'walking' || !session) return;
    transition('paused');
    begin.focus({ preventScroll: true });
    try {
      paint(session, false);
    } catch (error) {
      fail(error);
    }
  }
  function details(map: boolean) {
    if (!session || modal.open) return;
    pause();
    if (!session) return;
    find('#history').hidden = map;
    find('#district').hidden = !map;
    find('#dialogTitle').textContent = map ? 'Карта квартала' : 'О реконструкции';
    if (map) drawPlan(find<HTMLCanvasElement>('#plan'), session.scene, session.cover, session.world.pose);
    modal.showModal();
    modal.scrollTop = 0;
  }
  async function prepare() {
    if (request || session) return;
    if (lost) {
      find('#reason').textContent =
        'Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.';
      return;
    }
    const task = new AbortController();
    request = task;
    transition('loading');
    progress.value = 0;
    const timeout = window.setTimeout(() => task.abort(), 45_000);
    let next: Session | null = null;
    let data: WorldData | undefined;
    try {
      const gl = openContext(view);
      const slow = software(gl);
      data = await load(task.signal, (n) => {
        if (request === task) progress.value = n;
      });
      const world = new World(data.scene, initialView(view.clientWidth / view.clientHeight));
      progress.value = 87;
      next = { world, draw: webgl(view, data), scene: data.scene, cover: keepPlan(data.images), slow };
      paint(next, false);
      next.draw.finish();
      progress.value = 96;
      await document.fonts.ready;
      do {
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        task.signal.throwIfAborted();
      } while (!next.draw.available());
      task.signal.throwIfAborted();
      if (gl.isContextLost()) throw new Error('Сбой графики. Повторите запуск квартала.');
      session = next;
      next = null;
      find('.year').textContent = String(world.year);
      progress.value = 100;
      transition('ready');
    } catch (error) {
      if (next) release(next);
      else if (data) for (const image of Object.values(data.images)) image.close();
      if (request === task)
        fail(
          task.signal.aborted
            ? new Error('Время загрузки вышло. Проверьте подключение и попробуйте ещё раз.')
            : error
        );
    } finally {
      clearTimeout(timeout);
      if (request === task) request = null;
    }
  }

  begin.addEventListener('click', walkIn);
  retry.addEventListener('click', prepare);
  find('#pause').addEventListener('click', pause);
  find('#map').addEventListener('click', () => details(true));
  find('#quickMap').addEventListener('click', () => details(true));
  find('#about').addEventListener('click', () => details(false));
  find('#close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target !== modal) return;
    const b = modal.getBoundingClientRect();
    if (
      event.clientX < b.left ||
      event.clientX > b.right ||
      event.clientY < b.top ||
      event.clientY > b.bottom
    )
      modal.close();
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
    fail(new Error('Браузер потерял графический контекст. Дождитесь восстановления и повторите запуск.'));
  });
  view.addEventListener('webglcontextrestored', () => {
    lost = false;
    find('#reason').textContent = 'Графика восстановлена. Можно заново открыть квартал.';
  });
  let resize = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resize);
    resize = requestAnimationFrame(() => {
      if (session)
        try {
          if (mode === 'ready') {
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
  return () => session?.world;
}
