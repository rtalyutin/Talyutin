import type { Point } from './plan.ts';
import { type Support, support } from './alignment.ts';
import { rectangle, project, paint, hip } from './structures.ts';
import { type Vec, Mesh, shade, surface } from './geometry.ts';
import { Face, bays, zinc, biscuit } from './frontage.ts';
import { length, strip } from './outdoors.ts';
import size from './dimensions.json' with { type: 'json' };

// Local frame of the surviving longitudinal church. Z04-21 is an
// inspection line on its west wall, not the footprint of a second house.
export const nicholas: Point = [497.3, -277];
export const bearing = (19 * Math.PI) / 180;
export const atNicholas = project(nicholas, bearing);
const c = Math.cos(bearing),
  s = Math.sin(bearing);
export function byNicholas(x: number, y: number): Point {
  const a = x - nicholas[0],
    b = y - nicholas[1];
  return [a * c + b * s, b * c - a * s];
}
export const lodging = {
  x: -17.352 - size['T10.04'] * 0.5,
  y: 2.714,
  width: size['T10.04'],
  depth: 13.21,
  grade: 18.513,
};
const { plaster, chalk, stone, iron, wood } = paint;
export const posts: Point[] = [[-34.34, 2.095]];
// The survey gives one interval, not a regular grid around the parcel.
for (const [angle, pitch] of [
  [-1.533, 3.8],
  [-1.496, 3.975],
  [-0.53, 2.77],
  [-0.421, 2.622],
  [-0.35, 2.887],
  [-0.226, size['T11.02']],
  [-0.144, 2.726],
  [-0.054, 2.665],
]) {
  const [x, y] = posts[posts.length - 1];
  posts.push([x + pitch * Math.cos(angle), y + pitch * Math.sin(angle)]);
}

function dwelling(m: Mesh, z: number) {
  const { x, y, width: w, depth: d } = lodging;
  const eave = size['T10.05'],
    top = size['T10.06'];
  m.box([x, y, z - 1.221], [w + 0.139, d + 0.151, 3.333], stone);
  m.box([x, y, z + eave * 0.5 + 0.132], [w, d, eave - 0.425], biscuit);
  m.box([x, y, z + eave - 0.103], [w + 0.492, d + 0.499, 0.314], plaster);
  const south = new Face(m, [x, y - d / 2]),
    west = new Face(m, [x - w / 2, y], -Math.PI / 2);
  for (const [facade, width] of [
    [south, w],
    [west, d],
  ] as const) {
    facade.trim(0, z + 2.606, width + 0.12, 0.206, 0.143, chalk);
    for (const a of bays(4, width / 4.437)) {
      facade.window(a, z + 1.463, 1.128, 1.069, 'plain');
      facade.window(a, z + 4.998, 1.257, 2.244);
    }
    for (const t of [-1, 1]) facade.trim(t * (width * 0.5 - 0.33), z + 3.68, 0.413, 6.372, 0.159, plaster);
  }
  const north = new Face(m, [x, y + d / 2], Math.PI);
  north.door(0, z + 0.19, 1.554, 2.28);
  for (const a of bays(4, w / 4.606)) north.window(a, z + 4.844, 1.231, 2.051, 'plain');
  hip(m, [x, y, z + eave + 0.032], w + 0.691, d + 0.726, top - eave - 0.032, zinc);
  for (const t of [-1, 1]) {
    const a = x + t * w * 0.218;
    m.box([a, y + 0.474, z + top - 0.883], [0.831, 0.733, 4.125], stone);
    m.box([a, y + 0.474, z + top + 1.088], [0.972, 0.862, 0.217], chalk);
    m.box([a, y + 0.474, z + top + 1.247], [1.06, 0.955, 0.13], iron, surface.iron);
  }
  const roof = new Face(m, [x, y - 3.85]);
  m.box([x, y - 3.202, z + 8.94], [1.47, 1.441, 1.217], plaster);
  roof.panel(0, 0.086, z + 9.059, 0.899, 0.719, iron);
  roof.pediment(0, z + 9.569, 1.628, 0.591, zinc);
  const a = x - w / 2 + 0.189,
    b = y - d / 2 - 0.223;
  m.tube([a, b, z + 0.371], [a, b, z + eave], 0.091, 0.089, shade(zinc, 0.711), surface.iron);
  m.tube([a, b, z + 0.371], [a, b - 0.302, z + 0.171], 0.091, 0.091, zinc, surface.iron);
}

export function parish(level: Support, floor: number) {
  const m = new Mesh();
  const { x, y, width, depth, grade } = lodging;
  dwelling(m, grade - floor);
  const walls = [rectangle(atNicholas(x, y), bearing, width + 0.31, depth + 0.293)];
  const at = ([u, v]: Point, z: number): Vec => [u, v, support(level, atNicholas(u, v)) + z - floor];
  // The original southern porch starts above the falling terrace. Carry
  // its octagonal supports down to the landing, then step to the road.
  const foot = -8.149;
  const base = support(level, atNicholas(-14, foot - 1.785)) - floor;
  m.box([-14.039, -6.123, -0.584], [5.977, 4.211, 1.281], stone);
  const n = Math.max(2, Math.ceil(-base / 0.178));
  for (let k = 1; k <= n; k++) {
    const h = -0.033 + (base * (k - 1)) / n;
    const d = (1.881 * k) / n;
    m.box([-14.039, foot - d * 0.5, h - 1.041], [4.277, d, 2.082], shade(stone, 1 - 0.031 * (k % 2)));
  }
  walls.push(rectangle(atNicholas(-14.039, -9.084), bearing, 4.339, 2.091));
  // P31 ends before the full boundary can be traced. Only the two western
  // intervals carry diagonals. Stop short of the southern steps.
  for (const [j, p] of posts.entries()) {
    const [u, v, h] = at(p, 0);
    m.box([u, v, h + 0.384], [0.159, 0.162, 1.056], plaster);
    m.box([u, v, h + 0.891], [0.208, 0.21, 0.122], chalk);
    if (!j) continue;
    const q = posts[j - 1];
    m.tube(at(q, 0.783), at(p, 0.783), 0.08, 0.08, shade(wood, 1.29), surface.wood, 4);
    if (j === 3 || j === 4)
      m.tube(
        at(q, j === 3 ? 0.051 : 0.702),
        at(p, j === 3 ? 0.702 : 0.064),
        0.052,
        0.052,
        plaster,
        surface.wood,
        4
      );
    const a = atNicholas(...p),
      b = atNicholas(...q);
    if (length(a, b) < 0.25) throw new Error('Сбились интервалы ограды у Николы.');
    walls.push(strip(a, b, 0.203));
  }
  return { data: m.data, walls };
}
