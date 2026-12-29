import { requireData } from '../contract.ts';
import { attachments } from './anchors.ts';
import { boundary, pillar } from './parade.ts';
import { distance } from './field.ts';

type Section = readonly [
  count: number,
  distant: number,
  west: number,
  south: number,
  east: number,
  north: number,
];
export type Sections = readonly Section[];
export interface Profile {
  sections?: Sections;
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
    requireData(
      Array.isArray(item) && item.length === (item[0] === 'volga-rail' ? 4 : 3),
      'индексы детализации'
    );
    const [key, count, n, sections] = item;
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
    if (key === 'volga-rail') checkSections(sections, indices, count);
    levels.set(key, { count, indices, sections });
  }
  return { levels, offset };
}

function checkSections(entries: unknown, indices: Uint16Array, count: number) {
  requireData(Array.isArray(entries) && entries.length > 1 && entries.length <= 16, 'участки ограды');
  let full = 0,
    far = 0;
  for (const entry of entries) {
    requireData(
      Array.isArray(entry) && entry.length === 6 && entry.every(Number.isSafeInteger),
      'интервал ограды'
    );
    const [n, k, w, s, e, t] = entry;
    requireData(
      n >= k &&
        k > 0 &&
        n % 3 === 0 &&
        k % 3 === 0 &&
        full + n <= count &&
        far + k <= indices.length &&
        w < e &&
        s < t &&
        w >= 0 &&
        e <= 1500 &&
        s >= -1500 &&
        t <= 0,
      'граница участка ограды'
    );
    for (let i = far; i < far + k; i++)
      requireData(indices[i] >= full && indices[i] < full + n, 'стык ограды');
    full += n;
    far += k;
  }
  requireData(full === count && far === indices.length, 'длина ограды');
}

// The four hundred metre facade has one placement, selection and collision
// model. Choose detail between whole bays and merge adjacent GPU ranges.
export function sectionRuns(sections: Sections, x: number, north: number) {
  const runs: { start: number; length: number; far: boolean }[] = [];
  let start = 0,
    alternative = 0;
  for (const [count, reduced, w, s, e, t] of sections) {
    const dx = Math.max(0, w - x, x - e),
      dy = Math.max(0, s - north, north - t);
    const far = dx * dx + dy * dy > 34 ** 2;
    const length = far ? reduced : count;
    const previous = runs.at(-1);
    if (previous?.far === far) previous.length += length;
    else runs.push({ start: far ? alternative : start, length, far });
    start += count;
    alternative += reduced;
  }
  return runs;
}

// The column and the garden fence share a model. Test both separately.
export function closeToFence(key: string, x: number, north: number, limit: number) {
  if (key === 'pillar-1829')
    return Math.hypot(x - pillar[0], north - pillar[1]) < limit || distance(boundary, x, north) < limit;
  return;
}
