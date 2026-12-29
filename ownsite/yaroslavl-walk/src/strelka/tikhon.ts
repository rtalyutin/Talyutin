import type { Point } from './plan.ts';
import { project, paint, rectangle } from './structures.ts';
import { Mesh, shade, surface } from './geometry.ts';
import { Face } from './frontage.ts';
import { type Support, support } from './alignment.ts';
import size from './dimensions.json' with { type: 'json' };

// Local ENU frame of D23. Positive u runs towards the apse. The house
// looks onto the Volga, the church's six-column portico faces the city.
export const church: Point = [687.5, -85.5];
export const bearing = 0.5026548504829407;
export const atTikhon = project(church, bearing);
const c = Math.cos(bearing),
  s = Math.sin(bearing);
export function byTikhon(x: number, y: number): Point {
  const a = x - church[0],
    b = y - church[1];
  return [a * c + b * s, b * c - a * s];
}
export const portico = { south: -11.1, landing: 3.06, x: -16.37, y: -0.25, run: 4.07, stairs: 17 };
const { stone, plaster, chalk, iron } = paint;

export function westPortal(level: Support, floor: number) {
  const m = new Mesh();
  const { x, y, landing, run, stairs } = portico;
  const start = x - run;
  const half = size['T23.06'] / 2;
  const base = support(level, atTikhon(start, y)) - floor;
  const rise = landing - base;
  const width = half * 2;
  const lip = size['T23.07'];
  for (let i = 0; i < stairs; i++) {
    const u = start + ((i + 0.5) * run) / stairs;
    const h = base + (rise * (i + 1)) / stairs;
    m.box([u, y, h / 2], [run / stairs + 0.014, width + 0.73, h], shade(stone, 1.21 - 0.024 * (i % 2)));
    for (const dir of [-1, 1]) {
      const v = y + dir * (half + 0.235);
      m.box([u, v, (h + lip) / 2], [run / stairs + 0.012, 0.47, h + lip], plaster);
    }
  }
  for (const dir of [-1, 1])
    for (const f of [0.068, 0.936]) {
      // The treads and newel caps share the same clear width.
      const u = start + run * f,
        v = y + dir * (half + 0.455),
        h = base + rise * f + 1.23;
      m.box([u, v, h / 2], [0.75, 0.75, h], plaster);
      m.box([u, v, h + 0.081], [0.91, 0.91, 0.174], chalk);
    }
  const face = new Face(m, [-13.286, y], -Math.PI / 2);
  m.box([-13.179, y, 4.994], [0.218, 3.126, 4.023], plaster);
  face.door(0, landing, 2.483, 3.408);
  for (const sign of [-1, 1]) {
    const t = sign * 4.76;
    m.box([-13.177, y - t, 5.723], [0.217, 1.856, 2.989], plaster);
    face.window(t, 5.72, 1.332, 2.533, 'arched');
    for (let k = -2; k <= 2; k++)
      m.tube(
        face.at(t + k * 0.218, 0.201, 4.508),
        face.at(t + k * 0.218, 0.201, 6.486),
        0.024,
        0.024,
        iron,
        surface.iron,
        4
      );
  }
  const box = (u: number, v: number, w: number, d: number) => rectangle(atTikhon(u, v), bearing, w, d);
  // Replace the former convex hull as well. A hull drawn between the
  // stair foot and the transepts sealed both corners beside the flight.
  const walls = [
    box(1.46, -0.26, 29.45, 15.04),
    box(1.72, -0.26, 16.56, portico.south * -2 - 0.52),
    box(-14.864, y, 3.328, 14.427),
    box((x + start) / 2, y, run + 0.27, width + 1.82),
  ];
  return { data: m.data, walls, includesBase: true as const };
}
