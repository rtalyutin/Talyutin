import { belfry, belfryHeight, belfrySource, support, type Support } from './alignment.ts';

// The imported interval ends in 1922. The 1925–26 plan still shows the
// tower and the restoration workshop reported dismantling in July 1929
// (ГАЯО Р-1401/1/16, л. 69, 87). The end-of-year cut is an approximation.
const catalogueEnd = 1922;
const dismantling = 1929;
export const belfryKey = 'bell-19';
// The baked 1911 edition already has this alignment.
export const datedBelfry = (year: number) => year > 1911 && year < dismantling;

export function belfryFloor(level: Support) {
  // Sample the extent of the rotated plinth. The south edge is lower
  // than the centre, so a centre-only contact would leave a visible gap.
  const [x, y] = belfry;
  const offsets = [-9.33, 0, 9.33];
  return Math.min(...offsets.flatMap((u) => offsets.map((v) => support(level, [x + u, y + v]))));
}

export function registerBelfry(row: unknown[], years: number[]) {
  if (row[0] !== belfryKey || row[2] !== catalogueEnd) throw new Error('Изменился период показа колокольни.');
  row[2] = dismantling;
  row[4] = years.findLastIndex((year) => year < dismantling);
}

export function placeBelfry(
  year: number,
  positions: Float32Array,
  id: number,
  level: Support,
  model: { top: number; bottom: number }
) {
  const i = id * 16;
  if (!datedBelfry(year)) {
    // Keep even the hidden instance bytes of other cuts unchanged.
    if (positions[i + 11] === positions[i + 15]) positions[i + 11] = catalogueEnd;
    positions[i + 15] = catalogueEnd;
    return;
  }
  if (Math.hypot(positions[i] - belfrySource[0], positions[i + 1] - belfrySource[1]) > 0.01)
    throw new Error('Изменилась привязка колокольни.');
  const scale = belfryHeight / (model.top - model.bottom);
  positions.set([...belfry, belfryFloor(level) - model.bottom * scale], i);
  positions[i + 6] = scale;
}
