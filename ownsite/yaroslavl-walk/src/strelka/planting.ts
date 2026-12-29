import type { Point } from './plan.ts';
import { gardenAt, gardenLength, gardenFrame, crossingStation } from './parade.ts';
import size from './dimensions.json' with { type: 'json' };

export interface Tree {
  root: Point;
  width: number;
  height: number;
  angle: number;
  group: number;
}

// Re-use the 92 historical lime records. Two irregular bands per quarter,
// set back from the swept walkways and the two forks around the monuments.
function garden() {
  const result: Tree[] = [];
  for (const sign of [-1, 1]) {
    for (const half of [0, 1]) {
      const group = 1 + half + Number(sign > 0) * 2;
      for (let j = 0; j < 23; j++) {
        const outer = j % 2 === 0;
        const i = Math.floor(j / 2);
        const t = i / (outer ? 11 : 10);
        const start = half ? crossingStation + 8.5 : outer ? 18 : 10;
        const end = half ? gardenLength - (outer ? 18 : 12) : crossingStation - 8.5;
        const k = group * 23 + j;
        const along = start + t * (end - start) + Math.cos(k * 11.147) * 1.75;
        const side = (outer ? 18.9 : 9.84) + Math.sin(k * 7.1) * 1.27;
        const width = 9.45 + 1.15 * Math.sin(k * 4.29);
        result.push({
          root: gardenAt(side * sign, along),
          width,
          height: 13.6 + 1.85 * Math.cos(k * 5.52),
          angle: (k * 2.39) % (2 * Math.PI),
          group,
        });
      }
    }
  }
  return result;
}

export const limes = garden();
const crown = size['T09.03'],
  spacing = size['T09.02'];
const source: Point[] = [
  [812, -315],
  [815, -333],
  [820, -349],
  [823, -365],
  [816, -378],
];
export const grove: Tree[] = source.map((_, i) => ({
  root:
    i === 0
      ? [811.87, -313.17]
      : i === 4
        ? [821.1, -361.7]
        : [814.31 + 1.42 * (i - 1), -334.54 - spacing * (i - 1) + 0.234 * Math.sin(i * 7)],
  width: crown * (1 + 0.04 * Math.sin(i * 8)),
  height: size['T09.01'] * (1 - 0.073 * Math.sin(i * 9) ** 2),
  angle: i * 1.21,
  group: 0,
}));
export function bankTree(x: number, y: number) {
  if (x < 810 || x > 825 || y < -380 || y > -310) return;
  return grove[source.findIndex(([a, b]) => Math.abs(x - a) < 0.02 && Math.abs(y - b) < 0.02)];
}
export function rebuildStand(x: number, y: number) {
  if (x < 295 || x > 569 || y < -141 || y > 176) return false;
  const [u, v] = gardenFrame(x, y);
  return Math.abs(u) < 35 && v >= -8 && v <= gardenLength + 8;
}
