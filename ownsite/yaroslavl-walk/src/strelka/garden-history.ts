import type { Support } from './alignment.ts';
import type { Point } from './plan.ts';
import { type Vec, surface } from './geometry.ts';
import {
  gardenAt,
  gardenFrame,
  gardenAngle,
  gardenLength,
  crossingStation,
  radius,
  avenues,
  boundary,
  gardenWidth,
  crossWidth,
} from './parade.ts';
import { paint } from './structures.ts';
import { Site, plankSeat, type Scenery } from './scenery.ts';

import { memorialAt, gardenMemorial } from './garden-memorial.ts';
import { limes, type Tree } from './planting.ts';
export const laterFountain = 90;

// Display phases follow the existing catalogue. A later garden is not a
// replay of the 1911 scene: separate the two fountains and both monuments.
export function gardenAtYear(year: number) {
  const planted = year >= 1885;
  const pillar =
    year < 1829
      ? 'absent'
      : year < 1918
        ? 'original'
        : year < 1931
          ? 'shaft'
          : year < 2005
            ? 'absent'
            : 'replica';
  const fountain = year >= 1900 && year < 1918 ? 'bird' : year >= 1955 && year < 1978 ? 'jets' : 'absent';
  const memorial = memorialAt(year);
  const material = year < 1958 ? 'sand' : year < 2005 ? 'gravel' : 'paving';
  return {
    planted,
    pillar,
    fountain,
    memorial,
    material,
    rails: year >= 1890 && year < 1918,
    flame: year >= 1968,
  };
}

function walkOffset(year: number, v: number) {
  return year >= 2005 && v > 146 ? 4 + (v - 146) * 0.034 : 0;
}

// Keep the same 92 catalogue entries. Shift just the roots that would
// stand on the new memorial, the outer ring or the shifted north alley.
export function gardenTree(index: number, year: number): Tree {
  const tree = limes[index];
  if (!tree || year < 1919) return tree;
  let [u, v] = gardenFrame(...tree.root);
  if (u < 0 && v > 242) {
    u = u < -15 ? -27.1 : -4.8;
    if (v > 256 && v < 263) v = 254;
  } else if (year >= 2005 && v > 146 && u > 0) {
    u = u < 15 ? u + walkOffset(year, v) * 0.88 : u + 3;
  }
  if (year >= 2005 && Math.abs(v - crossingStation) < 16 && Math.abs(u) < 16)
    v = crossingStation + Math.sign(v - crossingStation) * 16.27;
  return { ...tree, root: gardenAt(u, v) };
}

type Path = [material: string, width: number, points: Point[]];
type Plot = [material: string, points: Point[]];

export function boulevard(year: number) {
  const phase = gardenAtYear(year);
  const ways: Path[] = [],
    plots: Plot[] = [];
  const p = gardenAt;
  if (!phase.planted) return { ways, plots };
  const { material } = phase;
  const width = year < 1958 ? gardenWidth : year < 2005 ? 6.85 : 6.4;
  plots.push([year < 1958 ? 'turf' : 'lawn', boundary]);
  if (phase.fountain === 'bird') {
    const { paths, crossing } = avenues();
    for (const line of paths) ways.push([material, width, line]);
    for (const line of crossing) ways.push([material, crossWidth, line]);
    return { ways, plots };
  }
  let start = phase.flame ? 11 : -4;
  function around(at: number, offset: number, reach: number) {
    ways.push([material, width, [p(0, start), p(0, at - reach)]]);
    for (const s of [-1, 1]) {
      const a = s * offset;
      ways.push([
        material,
        Math.min(width, 4.2),
        [p(0, at - reach), p(a, at - reach * 0.45), p(a, at + reach * 0.45), p(0, at + reach)],
      ]);
    }
    start = at + reach;
  }
  if (phase.fountain === 'jets') around(laterFountain, 5.23, 9.746);
  if (phase.pillar === 'replica') ways.push([material, width, [p(0, start), p(0, 125)]]);
  else if (phase.pillar !== 'absent') around(crossingStation, 5.48, 11.147);
  for (const sign of [-1, 1]) {
    const x = sign * (phase.pillar === 'absent' ? 0 : phase.pillar === 'replica' ? 11 : 5.48);
    ways.push([
      material,
      year < 1958 ? crossWidth : 3.85,
      [p(x, crossingStation), p(sign * (radius + 5.1), crossingStation)],
    ]);
  }
  if (phase.memorial !== 'none') {
    // The branch to the memorial opens from the west side of the
    // allée. w244428539 and w1491092451 give the modern path bends.
    const loop = [
      p(-31, 289),
      p(-24, 273),
      p(-25, 249),
      p(-11, 248),
      p(-11, 261),
      p(phase.pillar === 'replica' ? 8 : 0, 259),
    ];
    ways.push([material, 3.54, loop], [material, 3.18, [p(-11, 261), p(-11, 267), p(-24, 273)]]);
    if (phase.memorial === 'granite')
      plots.push(['beds', [p(-19, 250), p(-13, 250), p(-13, 259), p(-19, 259)]]);
  }
  if (phase.pillar === 'replica') {
    const ring = Array.from({ length: 33 }, (_, i) =>
      p(11 * Math.cos((i * Math.PI) / 16), crossingStation + 11 * Math.sin((i * Math.PI) / 16))
    );
    ways.push([material, 5.46, ring], [material, width, [p(4, 146), p(5, 200), p(8, 259), p(10, 298)]]);
  } else ways.push([material, width, [p(0, start), p(0, gardenLength + 2)]]);
  if (phase.flame) {
    plots.push(['square', [p(-17, -9), p(17, -9), p(17, 9), p(7, 17), p(-7, 17), p(-17, 9)]]);
    for (const sign of [-1, 1]) ways.push(['paving', 3.76, [p(sign * 14, -6), p(sign * 9, 8), p(0, 14)]]);
  }
  return { ways, plots };
}

// Circular curb, square pedestal, dark bronze centre and perimeter jets
// identifiable in 1950s–60s photographs. No conjectural statue portrait.
function jets(level: Support) {
  const site = new Site(gardenAt(0, laterFountain), gardenAngle, level);
  const m = site.mesh;
  const stone: Vec = [0.439, 0.394, 0.326],
    water: Vec = [0.323, 0.558, 0.61],
    bronze: Vec = [0.196, 0.244, 0.191];
  m.turn(
    0,
    0,
    [
      [-0.21, 3.108, stone],
      [0.328, 3.106, stone],
      [0.384, 3.24, paint.stone],
      [0.492, 3.24, stone],
      [0.503, 2.941, paint.plaster],
      [0.346, 2.921, stone],
      [0.343, 0, water],
    ],
    40
  );
  m.box([0, 0, 0.829], [1.366, 1.355, 1.079], paint.stone);
  m.box([0, 0, 1.416], [1.48, 1.49, 0.136], stone);
  m.turn(
    0,
    0,
    [
      [1.491, 0.407, bronze],
      [1.679, 0.232, bronze],
      [2.136, 0.129, bronze],
      [2.471, 0.225, bronze],
      [2.644, 0.164, bronze],
      [2.814, 0.238, bronze],
      [3.067, 0.041, bronze],
    ],
    10
  );
  for (let k = 0; k < 8; k++) {
    const x = Math.cos((k * Math.PI) / 4),
      y = Math.sin((k * Math.PI) / 4);
    const at = (t: number): Vec => [
      x * (2.793 - 1.984 * t),
      y * (2.793 - 1.984 * t),
      0.439 + 4.99 * t * (1 - t),
    ];
    m.tube([x * 2.868, y * 2.868, 0.396], at(0.025), 0.127, 0.074, bronze, surface.iron, 6);
    for (let j = 0; j < 12; j++)
      m.tube(at(j / 12), at((j + 1) / 12), 0.026, 0.028, [0.814, 0.892, 0.894], surface.matte, 4);
  }
  site.walls.push(
    Array.from({ length: 24 }, (_, i) =>
      site.world(3.233 * Math.cos((i * Math.PI) / 12), 3.233 * Math.sin((i * Math.PI) / 12))
    )
  );
  return site.finish();
}

export function gardenFurniture(year: number, level: Support) {
  const phase = gardenAtYear(year);
  const items: Scenery[] = [];
  const memorial = gardenMemorial(level, year);
  if (memorial) items.push(memorial);
  if (phase.fountain === 'jets') items.push(jets(level));
  if (year >= 1890) {
    const site = new Site(gardenAt(0, crossingStation), gardenAngle + Math.PI / 2, level);
    for (const v of [36, 57, 105, 159, 186, 211, 237]) {
      for (const sign of [-1, 1])
        plankSeat(site, v - crossingStation, sign * 5.917 - walkOffset(year, v), sign === 1 ? 1 : -1, 2.68);
    }
    items.push(site.finish());
  }
  return items;
}
