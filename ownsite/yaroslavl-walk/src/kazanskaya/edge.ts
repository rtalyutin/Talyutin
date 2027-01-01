import type { Vec2 } from '../contract.ts';
import { Mesh, shade, surface, type Vec } from '../strelka/geometry.ts';
import { Front, ivory, stone, iron, wood } from './front.ts';
import { street } from './site.ts';

// The corner of the monastery is a sightline control. The postcard of the
// Uglich tower shows a shallow crenellated parapet without the modern cap.
export function tower(centre: Vec2, shops: boolean, far: boolean) {
  const m = new Mesh();
  const ring: Vec2[] = [
    [-38.32, -271.64],
    [-32.58, -264.6],
    [-40.48, -258.14],
    [-46.26, -265.18],
  ];
  const walls = [ring];
  const white: Vec = [0.843, 0.814, 0.755];
  const face = (a: Vec2, b: Vec2) => new Front(m, far, centre, a, b, (x, y) => [x, y]);
  const z = 11.76;
  for (let i = 0; i < 4; i++) {
    const f = face(ring[i], ring[(i + 1) % 4]);
    const w = f.width,
      p = f.point;
    f.panel(0, w, -1, z, 0, white);
    f.panel(0, w, -0.78, 1.04, -0.085, stone, surface.matte, 0.09);
    f.panel(0, w, 9.45, 9.71, -0.19, ivory, surface.matte, 0.21);
    for (const x of [0.63, w * 0.29, w * 0.71, w - 0.63]) {
      f.panel(x - 0.154, x + 0.154, 0.81, 9.45, -0.17, ivory, surface.matte, 0.18);
      if (!far) f.panel(x - 0.217, x + 0.217, 8.08, 9.42, -0.24, white, surface.matte, 0.11);
    }
    const n = 7;
    for (let j = 0; j < n; j++) {
      const a = (j * w) / n,
        b = ((j + 1) * w) / n;
      f.panel(a + 0.026, b - 0.026, 9.68, z, -0.08, ivory, surface.matte, 0.33);
      m.triangle(p(a, -0.08, z), p(b, -0.08, z), p((a + b) * 0.5, -0.08, z + 0.29), white);
      f.panel(a, a + 0.055, 10.45, z, -0.095, stone);
    }
    m.triangle(p(0, 0, z), p(w, 0, z), [0, 0, z], stone);
  }
  // The repeated arches read as blind recesses. Keep the existing abbey
  // wall behind them. Only the return on the square carries a shop roof.
  const niches = face([-6.72, -284.84], [-33.41, -266.3]);
  const step = niches.width / 8;
  for (let i = 0; i < 8; i++) {
    const x = (i + 0.5) * step,
      r = 1.42;
    niches.arch(x, r, 2.38, 1.46, 4.52, 0.38, white);
    niches.panel(x - r, x + r, -1, 3.98, 0.39, shade(white, 0.65));
    niches.panel(x - step * 0.5, x - r, -1, 4.52, 0, white);
    niches.panel(x + r, x + step * 0.5, -1, 4.52, 0, white);
  }
  niches.panel(0, niches.width, 4.52, 6.32, 0, white);
  niches.panel(0, niches.width, 4.45, 4.57, -0.109, ivory, surface.matte, 0.12);
  walls.push([
    niches.plan(0, 0),
    niches.plan(niches.width, 0),
    niches.plan(niches.width, 0.43),
    niches.plan(0, 0.43),
  ]);
  if (shops) {
    const row = face([-46.68, -264.69], [-62.71, -282.67]);
    const p = row.point,
      w = row.width;
    // Outward offset toward the square. Do not cover the bend at the gate.
    row.panel(0, w, -0.98, 3.22, -3.95, white, surface.matte, 3.98);
    m.quad(p(0, -4.24, 3.21), p(w, -4.24, 3.21), p(w, 0, 4.72), p(0, 0, 4.72), iron, surface.sheet);
    for (let j = 0; j < 6; j++) {
      const x = (w * (j + 0.5)) / 6;
      row.panel(x - 0.97, x + 0.97, 0.1, 2.94, -4, wood, surface.wood);
      row.panel(x - 0.83, x + 0.83, 0.57, 2.71, -4.08, shade(iron, 0.72), surface.glass);
      row.panel(x - 0.037, x + 0.037, 0.1, 2.94, -4.12, wood, surface.wood);
    }
    walls.push([row.plan(0, -3.95), row.plan(w, -3.95), row.plan(w, 0), row.plan(0, 0)]);
  }
  return { data: m.data, walls };
}

// The State Bank dates construction to 1929–36. A single exposed
// masonry stage avoids inventing annual progress or a date of completion.
export function works(centre: Vec2, far: boolean) {
  const m = new Mesh(),
    walls: Vec2[][] = [];
  const brick: Vec = [0.633, 0.388, 0.284];
  for (const [a, b] of [
    [-58, -42],
    [-8, 1],
  ]) {
    const f = new Front(m, far, centre, [a, -26], [b, -26]);
    const w = f.width;
    walls.push([street(a, -26), street(b, -26), street(b, -50), street(a, -50)]);
    f.panel(0, w, -1, 1.41, 0, brick, surface.matte, 24);
    f.panel(0, w, -1, 1.41, 24, brick);
    for (let k = 0; k <= w - 1; k += 3) {
      const h = k < 4 ? 3.15 : 4;
      f.panel(k, k + 1, 1.41, h, 0, brick, surface.matte, 0.73);
      f.panel(k, k + 1, 1.41, h, 0.73, brick);
    }
    for (let k = 0; k <= w; k += 2) {
      m.tube(f.point(k, -0.76, -0.55), f.point(k, -0.76, 4.47), 0.081, 0.059, wood, surface.wood, 5);
      if (k + 2 <= w)
        m.tube(f.point(k, -0.76, 0.35), f.point(k + 2, -0.76, 3.24), 0.063, 0.063, wood, surface.wood, 4);
    }
    f.panel(0, w, 2.25, 2.43, -0.86, wood, surface.wood, 0.84);
  }
  return { data: m.data, walls };
}
