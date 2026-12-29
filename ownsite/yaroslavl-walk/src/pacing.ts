import { nextFrame } from './passage.ts';

/** Prevent a burst of queued frames from making input lag behind a slow device. */
export function frameGate(gl: WebGL2RenderingContext) {
  let pending: WebGLSync | null = null;
  let queuedAt = 0;
  function clear() {
    if (pending) gl.deleteSync(pending);
    pending = null;
  }
  function mark() {
    clear();
    pending = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (!pending) throw new Error('Сбой синхронизации WebGL 2.');
    queuedAt = performance.now();
    gl.flush();
  }
  function available() {
    if (!pending) return true;
    const status = gl.clientWaitSync(pending, 0, 0);
    if (status === gl.TIMEOUT_EXPIRED && performance.now() - queuedAt < 15000) return false;
    clear();
    if (status !== gl.ALREADY_SIGNALED && status !== gl.CONDITION_SATISFIED)
      throw new Error('Видеоустройство не завершило отрисовку кадра. Повторите запуск.');
    return true;
  }
  // A walk can begin while the optional frame is in flight. A later
  // submission replaces its marker, so never follow a moving target.
  async function waitForFrame(signal: AbortSignal) {
    const target = pending;
    while (pending === target && !available()) {
      await nextFrame(signal);
      signal.throwIfAborted();
    }
  }
  return { mark, clear, available, waitForFrame };
}

/** Change the drawing buffer in discrete steps only after sustained pressure.
 * Samples are completed submissions, never raw requestAnimationFrame callbacks.
 */
export class MotionResolution {
  #scale = 0;
  #samples = 0;
  #elapsed = 0;
  #last = 0;
  #target = 0;
  #headroom = 0;
  get factor() {
    return [1, 0.875, 0.75, 0.65625, 0.5625][this.#scale];
  }
  reset() {
    this.#last = this.#samples = this.#elapsed = this.#headroom = 0;
  }
  frame(now: number, hz: 30 | 60) {
    const target = 1000 / hz;
    const gap = now - this.#last;
    if (target !== this.#target || gap <= 0 || gap > 500) this.reset();
    this.#target = target;
    if (this.#last) {
      // A single orientation change or a shader compilation should not
      // lower the long-term resolution.
      this.#elapsed += Math.min(gap, 4 * target);
      if (++this.#samples >= Math.ceil(hz * 0.65)) {
        const ratio = this.#elapsed / this.#samples / target;
        if (ratio > 1.31) this.#scale = Math.min(4, this.#scale + 1);
        this.#headroom = ratio < 1.09 ? this.#headroom + 1 : 0;
        if (this.#headroom >= 6) {
          this.#scale = Math.max(0, this.#scale - 1);
          this.#headroom = 0;
        }
        this.#samples = this.#elapsed = 0;
      }
    }
    this.#last = now;
  }
}
