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
  return { mark, clear, available };
}
