import { requireData } from '../contract.ts';
import { attachments } from './anchors.ts';
import { boundary, pillar } from './parade.ts';
import { distance } from './field.ts';
import { descent, line } from './trails.ts';

export interface Profile {
  count: number;
  indices: Uint16Array;
}
export type Profiles = Map<string, Profile>;

export function readProfiles(input: unknown, raw: ArrayBuffer, offset: number) {
  requireData(
    Array.isArray(input) && input.length > 0 && input.length <= attachments.length * 2,
    'детализация объектов'
  );
  const levels: Profiles = new Map();
  const bytes = new DataView(raw);
  for (const item of input) {
    requireData(Array.isArray(item) && item.length === 3, 'индексы детализации');
    const [key, count, n] = item;
    requireData(
      typeof key === 'string' &&
        !levels.has(key) &&
        attachments.some((k) => key === k || key === k + '/grounds') &&
        Number.isSafeInteger(count) &&
        count > 0 &&
        count <= 65535 &&
        count % 3 === 0 &&
        Number.isSafeInteger(n) &&
        n > 0 &&
        n <= count &&
        n % 3 === 0 &&
        offset + n * 2 <= raw.byteLength,
      'заголовок детализации'
    );
    const indices = new Uint16Array(n);
    let v = 0;
    for (let i = 0; i < n; i++) {
      v = (v + bytes.getUint16(offset, true)) & 0xffff;
      requireData(v < count, 'индекс вне модели');
      indices[i] = v;
      offset += 2;
    }
    levels.set(key, { count, indices });
  }
  return { levels, offset };
}

// Distance to the centre is misleading for the two fences that extend
// hundreds of metres. Retain the full relief as one approaches either end.
const crest = line('Z03-B1');
export function closeToFence(key: string, x: number, north: number, limit: number) {
  if (key === 'pillar-1829')
    return Math.hypot(x - pillar[0], north - pillar[1]) < limit || distance(boundary, x, north) < limit;
  if (key === 'volga-rail')
    return distance(crest, x, north) < limit || descent.some((p) => distance(p, x, north) < limit);
  return;
}
