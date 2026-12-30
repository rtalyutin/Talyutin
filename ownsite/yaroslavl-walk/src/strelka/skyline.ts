import type { Point } from './plan.ts';
import { requireData } from '../contract.ts';
import size from './dimensions.json' with { type: 'json' };

// Heights from each building's own base. Keep the existing YAR1 height
// when the survey measures only the width or the adjacent bell tower.
export const skyline = {
  resurrection: size['T33.01'],
  'proboi-19': size['T33.02'],
  elijah: size['T33.03'],
  rubleny: size['T10.03'],
  spas: null,
  chrysostom: null,
  'tikhon-19': size['T23.03'],
};
export type Church = keyof typeof skyline;
export interface Landmark {
  key: Church;
  id: number;
  centre: Point;
  angle: number;
  floor: number;
  data: ArrayBuffer;
}
// Only the internal district payload is indexed. Reconstruct the exact
// YAR1 byte order before the shared mesh parser or a LOD index sees it.
export function unpackLandmark(raw: ArrayBuffer, offset: number, length: number) {
  requireData(
    Number.isSafeInteger(length) &&
      length > 40 &&
      length <= 600000 &&
      Number.isSafeInteger(offset) &&
      offset >= 0 &&
      offset + 32 <= raw.byteLength,
    'размер силуэта'
  );
  const src = new DataView(raw);
  const groups = src.getUint32(offset + 4, true);
  requireData(src.getUint32(offset, true) === 827474265 && groups > 0 && groups <= 256, 'заголовок силуэта');
  const data = new ArrayBuffer(length);
  const dst = new DataView(data);
  new Uint8Array(data, 0, 32).set(new Uint8Array(raw, offset, 32));
  offset += 32;
  let out = 32;
  for (let k = 0; k < groups; k++) {
    requireData(offset + 12 <= raw.byteLength, 'заголовок материала');
    const count = src.getUint32(offset, true);
    const entries = src.getUint32(offset + 8, true);
    const first = offset + 12,
      indices = first + 6 * entries;
    requireData(
      count > 0 &&
        count % 3 === 0 &&
        entries > 0 &&
        entries <= Math.min(count, 65536) &&
        indices + count * 2 <= raw.byteLength &&
        out + 8 + count * 6 <= length,
      'таблица вершин'
    );
    dst.setUint32(out, count, true);
    dst.setUint32(out + 4, src.getUint32(offset + 4, true), true);
    out += 8;
    let index = 0;
    for (let i = 0; i < count; i++) {
      index = (index + src.getUint16(indices + 2 * i, true)) & 0xffff;
      requireData(index < entries, 'вершина силуэта');
      const p = first + 6 * index;
      dst.setUint32(out, src.getUint32(p, true), true);
      dst.setUint16(out + 4, src.getUint16(p + 4, true), true);
      out += 6;
    }
    offset = indices + count * 2;
  }
  requireData(out === length, 'длина силуэта');
  return { data, next: offset };
}

export function readSkyline(input: unknown, raw: ArrayBuffer, offset: number, version: 11 | 12): Landmark[] {
  const keys = Object.keys(skyline) as Church[];
  requireData(Array.isArray(input) && input.length === keys.length, 'силуэты храмов');
  const records: Landmark[] = [];
  const used = new Set<number>();
  for (const [j, key] of keys.entries()) {
    const object: unknown = input[j];
    requireData(
      object &&
        typeof object === 'object' &&
        'key' in object &&
        object.key === key &&
        'id' in object &&
        'angle' in object &&
        'centre' in object &&
        'length' in object &&
        'floor' in object,
      'ориентир'
    );
    const { id, centre, angle, floor, length } = object;
    requireData(
      typeof id === 'number' &&
        Number.isSafeInteger(id) &&
        id > 0 &&
        id < 100000 &&
        !used.has(id) &&
        Array.isArray(centre) &&
        centre.length === 2 &&
        centre.every(Number.isFinite) &&
        centre[0] > 180 &&
        centre[0] < 850 &&
        Math.abs(centre[1]) < 400 &&
        typeof angle === 'number' &&
        Number.isFinite(angle) &&
        Math.abs(angle) < 7 &&
        typeof floor === 'number' &&
        floor > 1 &&
        floor < 36 &&
        typeof length === 'number' &&
        Number.isSafeInteger(length) &&
        length > 40 &&
        length <= 600000 &&
        (version === 12 || offset + length <= raw.byteLength),
      'привязка ориентира'
    );
    used.add(id);
    const { data, next } =
      version === 12
        ? unpackLandmark(raw, offset, length)
        : { data: raw.slice(offset, offset + length), next: offset + length };
    records.push({
      key,
      id,
      centre: [centre[0], centre[1]],
      angle,
      floor,
      data,
    });
    offset = next;
  }
  requireData(offset === raw.byteLength, 'окончание данных храмов');
  return records;
}
