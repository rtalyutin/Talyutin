// The map opens several compressed files at once. On slower connections a
// transfer of 4.8 MB can make steady progress for well over thirty seconds.
export function watchTransfer(name, abort, progress) {
  const large = /^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(name);
  const ceiling = setTimeout(abort, large ? 240_000 : 30_000);
  let idle;
  if (large) idle = setTimeout(abort, 60_000);
  return {
    received(bytes) {
      if (!large || bytes <= 0) return;
      clearTimeout(idle);
      idle = setTimeout(abort, 30_000);
      progress?.(bytes);
    },
    close() {
      clearTimeout(idle);
      clearTimeout(ceiling);
    },
  };
}
