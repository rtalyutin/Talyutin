import { touchControls } from './touch.ts';
import type { Gait, World } from './world.ts';
import { keyboard, sensitivity } from './world.ts';

const motion = new Set([
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'ArrowUp',
  'ArrowLeft',
  'ArrowDown',
  'ArrowRight',
  'KeyI',
  'KeyJ',
  'KeyK',
  'KeyL',
]);

/** Only the walk owns motion. Pointer lock is optional and is never reacquired by a timer. */
export function bindInput(
  canvas: HTMLCanvasElement,
  pad: HTMLElement,
  run: HTMLButtonElement,
  actions: {
    active: () => World | null;
    pause: () => void;
    map: () => void;
    hint: (text: string) => void;
  }
) {
  const keys = new Set<string>();
  // A modifier alone must not interrupt the guided tour or mark the camera as moving.
  const shifts = new Set<string>();
  let runSelected = false;
  const running = () => runSelected || shifts.size > 0;
  function showPace() {
    run.setAttribute('aria-pressed', String(running()));
  }
  run.addEventListener('click', () => {
    if (!actions.active()) return;
    runSelected = !runSelected;
    showPace();
  });
  let dragging: { id: number; x: number; y: number; moved: boolean } | null = null;
  let changed = false;
  let locked = false;
  let lockOrigin: { x: number; y: number } | null = null;
  const touch = touchControls(canvas, pad, (yaw, pitch) => {
    const world = actions.active();
    if (!world) return;
    world.look(yaw, pitch);
    changed = true;
    actions.hint('');
  });
  const clear = () => {
    keys.clear();
    shifts.clear();
    showPace();
    touch.clear();
    if (dragging && canvas.hasPointerCapture(dragging.id)) canvas.releasePointerCapture(dragging.id);
    dragging = null;
    lockOrigin = null;
    changed = false;
    locked = false;
    if (document.pointerLockElement === canvas) document.exitPointerLock();
  };
  document.addEventListener('keydown', (event) => {
    if (!actions.active() || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.code === 'Escape' || event.code === 'KeyP') {
      event.preventDefault();
      actions.pause();
      return;
    }
    if (event.code === 'KeyM' && !event.repeat) {
      event.preventDefault();
      actions.map();
      return;
    }
    if (event.code === 'ShiftLeft' || event.code === 'ShiftRight') {
      if (event.repeat) return;
      shifts.add(event.code);
      showPace();
    } else if (motion.has(event.code)) {
      event.preventDefault();
      if (!event.repeat) keys.add(event.code);
    }
  });
  document.addEventListener('keyup', (event) => {
    keys.delete(event.code);
    if (shifts.delete(event.code)) showPace();
  });
  window.addEventListener('blur', actions.pause);
  // Mobile browser chrome can change height on its own. Only an orientation
  // change resets both hands. The rendering surface also tracks resize events.
  screen.orientation?.addEventListener('change', clear);
  matchMedia('(orientation: portrait)').addEventListener('change', clear);
  window.addEventListener('pagehide', actions.pause);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) actions.pause();
  });
  // A fast camera turn can start a native fling even with touch-action: none.
  // Keep the next tap for map/pause/year. Only the scene owns this gesture.
  canvas.addEventListener(
    'touchstart',
    (event) => {
      if (event.cancelable && actions.active()) event.preventDefault();
    },
    { passive: false }
  );
  canvas.addEventListener('pointerdown', (event) => {
    if (!actions.active() || event.button !== 0 || document.pointerLockElement === canvas) return;
    canvas.focus({ preventScroll: true });
    if (event.pointerType === 'touch') {
      touch.begin(event);
      actions.hint('');
      return;
    }
    canvas.setPointerCapture(event.pointerId);
    dragging = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  });
  const dragHint = () => {
    if (actions.active()) actions.hint('Для обзора ведите мышь с нажатой кнопкой или используйте I J K L');
  };
  canvas.addEventListener('pointerup', (event) => {
    if (event.pointerType === 'touch') {
      touch.end(event);
      return;
    }
    if (!dragging || dragging.id !== event.pointerId) return;
    const click = !dragging.moved;
    dragging = null;
    if (!actions.active() || !click || event.pointerType !== 'mouse') return;
    if (!canvas.requestPointerLock) {
      dragHint();
      return;
    }
    const request = { x: event.clientX, y: event.clientY };
    lockOrigin = request;
    const failed = () => {
      if (lockOrigin === request) {
        lockOrigin = null;
        dragHint();
      }
    };
    try {
      canvas.requestPointerLock()?.catch(failed);
    } catch {
      failed();
    }
  });
  function cancelContact(event: PointerEvent) {
    if (event.pointerType === 'touch') touch.end(event);
    else if (dragging?.id === event.pointerId) dragging = null;
  }
  canvas.addEventListener('pointercancel', cancelContact);
  canvas.addEventListener('lostpointercapture', cancelContact);
  document.addEventListener('pointerlockerror', () => {
    if (lockOrigin) {
      lockOrigin = null;
      dragHint();
    }
  });
  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === canvas) {
      if (!actions.active() || !lockOrigin) {
        document.exitPointerLock();
        return;
      }
      locked = true;
      dragging = null;
      actions.hint('');
    } else if (locked) {
      locked = false;
      actions.pause();
    }
  });
  document.addEventListener('mousemove', (event) => {
    const world = actions.active();
    if (world && document.pointerLockElement === canvas && locked) {
      if (!event.movementX && !event.movementY) return;
      // Chromium can report one cursor warp from the click point to the origin at lock time.
      // Ignore only this exact delta, preserving even the first intentional movement.
      if (lockOrigin) {
        const { x, y } = lockOrigin;
        lockOrigin = null;
        if (event.movementX === -x && event.movementY === -y) return;
      }
      world.look(event.movementX * sensitivity, -event.movementY * sensitivity);
      changed = true;
    }
  });
  canvas.addEventListener('pointermove', (event) => {
    const world = actions.active();
    if (event.pointerType === 'touch') {
      if (world) touch.move(event);
      return;
    }
    if (!world || !dragging || dragging.id !== event.pointerId || document.pointerLockElement === canvas)
      return;
    const dx = event.clientX - dragging.x,
      dy = event.clientY - dragging.y;
    if (!dragging.moved && Math.hypot(dx, dy) < 3) return;
    world.look(dx * sensitivity, -dy * sensitivity);
    dragging = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: true };
    changed = true;
    actions.hint('');
  });
  function advance(world: World, seconds: number) {
    const axis = keyboard(keys);
    const { side, straight } = touch.axes();
    axis.side += side;
    axis.straight += straight;
    const gait: Gait = (axis.side || axis.straight) && running() ? 'run' : 'walk';
    world.step(axis, seconds, gait);
    const moving = changed || keys.size > 0 || side !== 0 || straight !== 0;
    changed = false;
    return { moving, gait };
  }
  return { advance, clear };
}
