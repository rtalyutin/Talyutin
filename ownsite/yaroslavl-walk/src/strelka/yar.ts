// YAR1 is shared by the atlas, walk skyline and the paired release check.
export function binary(base64: string) {
  const str = atob(base64);
  const buf = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) buf[i] = str.charCodeAt(i);
  return buf.buffer;
}

export function geometry(data: ArrayBuffer) {
  const view = new DataView(data);
  if (view.byteLength < 32 || view.getUint32(0, true) !== 827474265) throw new Error('Model header');
  const groups = view.getUint32(4, true);
  const origin = [8, 12, 16].map((n) => view.getFloat32(n, true));
  const size = [20, 24, 28].map((n) => view.getFloat32(n, true));
  if (![...origin, ...size].every(Number.isFinite) || Math.min(...size) <= 0)
    throw new Error('Model dimensions');
  const count = (data.byteLength - 32 - 8 * groups) / 6;
  if (count <= 0 || count > 12e5 || count % 3 !== 0 || groups < 1 || groups > 256)
    throw new Error('Model size');
  const parts = [];
  let offset = 32;
  for (let i = 0; i < groups; i++) {
    const n = view.getUint32(offset, true);
    if (n === 0 || n % 3 !== 0 || offset + 8 + n * 6 > data.byteLength) throw new Error('Material size');
    const rgbm = view.getUint32(offset + 4, true);
    parts.push({ rgbm, points: new Uint16Array(data, offset + 8, n * 3) });
    offset += 8 + n * 6;
  }
  if (offset !== data.byteLength) throw new Error('Model length');
  return { count, origin, size, parts };
}
