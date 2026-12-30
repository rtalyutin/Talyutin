import type { Point } from './plan.ts';
import { type Support, support } from './alignment.ts';
import { type Vec, Mesh, shade, surface } from './geometry.ts';
import { House, Face, bays } from './frontage.ts';
import { type Registration, paint } from './structures.ts';
import { along, side, length } from './outdoors.ts';
import { grille } from './grille.ts';
import { atTikhon, byTikhon, bearing, portico } from './tikhon.ts';
import size from './dimensions.json' with { type: 'json' };

export const parishHouse: Registration = { key: 'tikhon-house', source: [703.77, -105.63], triangles: 7188 };
const w = size['T22.01'],
  d = size['T22.02'];
const h = size['T22.05'],
  crest = size['T22.04'];
const plinth = size['T22.06'];
const a = size['T22.08'],
  b = a + size['T22.07'];
export const axes = [-b, -a, 0, a, b];
// The rear stair block is square by coincidence. Its width is a drawing
// measurement, its depth is a difference of two independent dimensions.
const blockWidth = size['T22.09'];
export const rearDepth = size['T22.03'] - d;
const u = 7.35,
  north = portico.south - size['T24.01'],
  v = north - w / 2;
export const parcel = { u, v, w, d, north, grade: 19.748 };
const { plaster, stone, iron, slate, chalk, wood } = paint;
const brick: Vec = [0.743, 0.405, 0.304];

function balcony(m: Mesh, east: number) {
  const x = east + 0.716,
    z = 4.513;
  m.box([x, 0, z], [1.618, 6.259, 0.244], shade(stone, 1.121));
  m.box([x, 0, z + 0.126], [1.68, 6.308, 0.061], iron, surface.iron);
  for (const y of bays(4, 1.82)) {
    m.tube([east + 0.035, y, z - 1.071], [x + 0.61, y, z - 0.084], 0.103, 0.091, iron, surface.iron, 5);
    m.tube([east + 0.055, y, z - 0.155], [x + 0.711, y, z - 0.155], 0.079, 0.077, iron, surface.iron, 4);
  }
  const front = x + 0.762;
  grille(m, [front, -3.047], [front, 3.047], z, z, 1.143);
  for (const side of [-1, 1]) {
    const y = side * 3.047;
    grille(m, [east, y], [front, y], z, z, 1.143);
    m.box([front, y, z + 0.638], [0.11, 0.107, 1.118], iron, surface.iron);
  }
}
function facing(m: Mesh) {
  const east = d / 2;
  const front = new Face(m, [east, 0], Math.PI / 2);
  // Hairline joints sit below the architraves, including on the pilasters.
  for (const [x, width] of [
    [0, w],
    [0, 6.721],
    [-b, 2.664],
    [b, 2.664],
  ]) {
    const relief = width === w ? 0.023 : 0.044;
    for (let i = 0; i < 9; i++) {
      front.trim(x, plinth + 0.206 + i * 0.378, width, 0.342, relief, shade(brick, 1.11));
    }
  }
  front.trim(0, 4.35, w + 0.245, 0.239, 0.174, plaster);
  front.trim(0, 4.173, w + 0.109, 0.099, 0.098, stone);
  for (const x of axes) {
    front.window(x, 2.552, 1.176, 2.032, 'arched');
    if (x === 0) front.door(x, 4.672, 1.359, 2.775);
    else front.window(x, 6.439, 1.223, 2.102);
  }
  for (const sign of [-1, 1]) {
    for (const y of [3.39, w / 2 - 0.38]) {
      front.trim(sign * y, 6.394, 0.472, 3.776, 0.182, plaster);
      front.trim(sign * y, 8.061, 0.638, 0.236, 0.245, chalk);
      front.trim(sign * y, 4.819, 0.603, 0.217, 0.218, stone);
    }
    m.box([east, sign * (w / 2 - 0.375), h + 0.341], [0.575, 0.627, 1.103], brick);
    m.box([east, sign * (w / 2 - 0.375), h + 0.928], [0.707, 0.714, 0.147], stone);
  }
  grille(m, [east + 0.176, -w / 2 + 0.451], [east + 0.176, w / 2 - 0.451], h, h, 0.794);
  balcony(m, east);
}
function service(house: House) {
  const m = house.m;
  const west = -d / 2;
  for (const sign of [-1, 1]) {
    const flank = new Face(m, [0, (sign * w) / 2], sign > 0 ? Math.PI : 0);
    for (const x of bays(6, 2.765, 0.21)) {
      flank.window(x, 2.447, 1.118, 1.739, 'plain');
      flank.window(x, 6.448, 1.164, 1.974);
    }
    flank.trim(0, 4.337, d + 0.122, 0.212, 0.118, plaster);
    flank.trim(west + 0.282, 4.358, 0.462, 7.953, 0.111, shade(brick, 1.107));
    flank.trim(-west - 0.282, 4.358, 0.462, 7.953, 0.111, shade(brick, 1.107));
  }
  const back = new Face(m, [west, 0], -Math.PI / 2);
  for (const x of [-5.87, -3.28, 3.36, 5.62]) {
    for (const z of [2.474, 6.395]) back.window(x, z, 1.062, 1.775, 'plain');
  }
  const x = west - rearDepth * 0.5;
  house.body(x, 0, rearDepth, blockWidth, h - 0.52, shade(brick, 0.948));
  const porch = new Face(m, [west - rearDepth, 0], -Math.PI / 2);
  porch.door(0, 0.239, 1.252, 2.225);
  porch.window(0, 5.371, 1.035, 1.772);
  house.ridge(x, 0, rearDepth, blockWidth, h - 0.52, 0.964, slate, 0);
}

export const boundaryU = -16.328;
export const panelTop = -16.947;
const end = -36.739;
function fences(house: House, level: Support) {
  const m = house.m;
  const x = boundaryU - u;
  const terrain = (t: number) => support(level, atTikhon(boundaryU, t)) - house.floor;
  const local = (t: number): Point => [x, t - v];
  const stations = [-7.704, -10.761, -13.804, panelTop];
  for (const [i, t] of stations.entries()) {
    const z = terrain(t);
    m.box([x, t - v, z + 0.952], [0.439, 0.439, 2.351], plaster);
    m.box([x, t - v, z + 2.158], [0.527, 0.527, 0.203], stone);
    if (i) {
      const last = stations[i - 1];
      grille(m, local(last), local(t), terrain(last), z, 1.906);
    }
  }
  house.wall(x, (stations[0] + panelTop) / 2 - v, 0.444, stations[0] - panelTop + 0.31);
  // Close the lot towards the west, terminating on the surviving board
  // fence. A possible wicket has neither a leaf in the scene nor a gap.
  const length = panelTop - end;
  const count = Math.ceil(length / 0.213);
  const height = size['T24.02'];
  m.box(
    [x, panelTop - v - length / 2, terrain(panelTop) + height / 2 - 0.138],
    [0.057, length, height + 0.171],
    shade(wood, 0.51),
    surface.wood
  );
  for (let i = 0; i < count; i++) {
    const t = end + (length * (i + 0.5)) / count;
    const z = terrain(t);
    m.box(
      [x, t - v, z + height / 2 - 0.117],
      [0.113, length / count - 0.004, height + 0.234],
      shade(wood, 0.852 + 0.045 * Math.sin(i * 1.72)),
      surface.wood
    );
    if (i % 13 === 0)
      m.box([x, t - v, z + height / 2], [0.211, 0.222, height + 0.064], shade(wood, 0.72), surface.wood);
  }
  for (const z of [0.298, 2.672, height]) {
    const p = (t: number): Vec => [x + (z === height ? 0 : 0.078), t - v, terrain(t) + z];
    m.tube(
      p(end),
      p(panelTop),
      0.093,
      0.093,
      z === height ? slate : wood,
      z === height ? surface.iron : surface.wood,
      4
    );
  }
  house.wall(x, panelTop - v - length / 2, 0.247, length);
  const span = u - d / 2 - boundaryU;
  house.gate(x + span / 2, w / 2 - 0.252, span, 2.294);
}

export const porticoDrive: Point[] = [
  atTikhon(-24.084, 15.21),
  atTikhon(-26.369, 5.331),
  atTikhon(-26.421, -5.063),
  atTikhon(-22.957, -13.328),
  atTikhon(-22.706, -32.761),
];
// The two façades face opposite ways. Keep a continuous walk on each
// side. Direction sets the low, street-facing edge of the gutter.
export const cityPavement: Point[] = [
  atTikhon(-19.33, 13.787),
  atTikhon(-19.89, 6.067),
  atTikhon(-22.416, 3.519),
  atTikhon(-22.337, -4.158),
  atTikhon(-18.531, -9.173),
  atTikhon(-18.695, -22.455),
  atTikhon(-18.521, -35.057),
];
export const riverPavement: Point[] = [
  atTikhon(20.185, -42.756),
  atTikhon(19.442, -34.117),
  atTikhon(19.273, -25.027),
  atTikhon(19.25, -14.079),
  atTikhon(18.868, -4.712),
  atTikhon(18.735, 8.805),
  atTikhon(19.764, 15.731),
];

// The 30 cm edge is narrower than a terrain texel. Follow it with
// a shallow open channel. Miter its turns so adjoining lips share vertices.
function gutter(house: House, level: Support, path: Point[]) {
  const offset = (i: number, distance: number): Point => {
    const a = path[i];
    const left = i ? side(path[i - 1], a, -1) : side(a, path[1], -1);
    const right = i < path.length - 1 ? side(a, path[i + 1], -1) : left;
    const k = distance / (1 + left[0] * right[0] + left[1] * right[1]);
    return [a[0] + k * (left[0] + right[0]), a[1] + k * (left[1] + right[1])];
  };
  const lip = size['T24.03'] / 2;
  const profiles = path.map((_, i) => [0, 0.5, 1].map((t) => offset(i, lip + size['T24.05'] * t)));
  for (let i = 1; i < profiles.length; i++) {
    const n = Math.ceil(length(path[i - 1], path[i]) / 0.53);
    const section = (t: number) =>
      profiles[i].map((p, j): Vec => {
        const q = along(profiles[i - 1][j], p, t);
        const [x, y] = byTikhon(...q);
        return [x - u, y - v, support(level, q) - house.floor + (j === 1 ? 0.018 : 0.059)];
      });
    let row = section(0);
    for (let k = 1; k <= n; k++) {
      const next = section(k / n);
      const tone = shade(stone, 0.51 + 0.032 * Math.sin(k * 2.35));
      for (const j of [0, 1]) house.m.quad(row[j], row[j + 1], next[j + 1], next[j], tone);
      const bottom = ([x, y, z]: Vec): Vec => [x, y, z - 0.162];
      house.m.quad(row[0], next[0], bottom(next[0]), bottom(row[0]), stone);
      house.m.quad(next[2], row[2], bottom(row[2]), bottom(next[2]), stone);
      row = next;
    }
  }
}

export function rectory(level: Support) {
  const house = new House(parishHouse, level, bearing, atTikhon(u, v));
  house.body(0, 0, d, w, h, brick);
  house.m.box([0, 0, (plinth + 0.633) / 2], [d + 0.184, w + 0.184, plinth - 0.633], stone);
  house.ridge(0, 0, d, w, h, crest - h - 0.0365, slate, 0);
  for (const x of [-4.117, 3.796]) house.chimney(x, 0.746, crest + 0.297);
  facing(house.m);
  service(house);
  const portraitVertices = house.m.count;
  fences(house, level);
  for (const path of [cityPavement, riverPavement]) gutter(house, level, path);
  return { ...house.finish(), portraitVertices };
}
