import type { Point } from './plan.ts';
import { Mesh, shade, surface, type Vec } from './geometry.ts';
import { support, type Support } from './alignment.ts';
import { paint, rectangle } from './structures.ts';

export const length = ([a, b]: Point, [c, d]: Point) => Math.hypot(c - a, d - b);
export function along([a, b]: Point, [c, d]: Point, t: number): Point {
  return [a + (c - a) * t, b + (d - b) * t];
}
export function side([a, b]: Point, [c, d]: Point, metres: number): Point {
  const k = metres / Math.hypot(c - a, d - b);
  return [(b - d) * k, (c - a) * k];
}
export const add = ([x, y]: Point, [u, v]: Point): Point => [x + u, y + v];

export function strip(a: Point, b: Point, width: number) {
  return rectangle(along(a, b, 0.5), Math.atan2(b[1] - a[1], b[0] - a[0]), length(a, b), width);
}

// Geometry for a group tied to one existing public place. Keep physical
// outlines in EN, and convert only vertices to the local GPU coordinates.
export class Groundwork {
  readonly mesh = new Mesh();
  readonly walls: Point[][] = [];
  readonly centre: Point;
  readonly level: Support;
  readonly floor: number;
  constructor(centre: Point, level: Support, floor = 0) {
    this.level = level;
    this.centre = centre;
    this.floor = floor;
  }
  point(p: Point, h: number): Vec {
    return [p[0] - this.centre[0], p[1] - this.centre[1], h - this.floor];
  }
  at(p: Point, h = 0): Vec {
    return this.point(p, support(this.level, p) + h);
  }
  // Flat cap with vertical returns. Each corner takes its own terrain
  // level, so neither the uphill nor downhill corner hangs in the air.
  cap(corners: Vec[], depth: number, colour: Vec) {
    const lower = corners.map(([x, y, z]): Vec => [x, y, z - depth]);
    const [a, b, c, d] = corners;
    this.mesh.quad(a, b, c, d, colour);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      this.mesh.quad(lower[i], lower[j], corners[j], corners[i], shade(colour, 0.82));
    }
  }
  // Slim freestanding rods. A square section remains legible from either
  // side with fewer triangles than a round section at this distance.
  rod(a: Vec, b: Vec, r: number, colour: Vec = paint.iron, finish: 1 | 4 = surface.iron) {
    this.mesh.tube(a, b, r, r, colour, finish, 4);
  }
  post(at: Point, h: number, width: number, colour: Vec = paint.iron) {
    const [x, y, z] = this.at(at);
    this.mesh.box([x, y, z + h * 0.5 - 0.045], [width, width, h + 0.09], colour, surface.iron);
  }
}

export function divided(trace: readonly Point[], pitch: number): Point[] {
  const out = [trace[0]];
  for (let i = 1; i < trace.length; i++) {
    const a = trace[i - 1],
      b = trace[i];
    const count = Math.max(1, Math.round(length(a, b) / pitch));
    for (let j = 1; j <= count; j++) out.push(along(a, b, j / count));
  }
  return out;
}

// One post at each join. Short masonry piers replace the post where the
// photo records a termination. There is no post at an opening centre.
export function railing(
  work: Groundwork,
  trace: Point[],
  height: number,
  pitch: number,
  colour: Vec = paint.iron,
  bars = 0,
  post = 0.11,
  sections?: number[]
) {
  const stations = divided(trace, pitch);
  const metal = shade(colour, 0.9);
  for (const [i, p] of stations.entries()) {
    // Cut only between spans, never through an individual cast panel.
    if (sections && i && i % 36 === 0 && i < stations.length - 4) sections.push(work.mesh.count);
    if (i === 0 || i === stations.length - 1) {
      const other = stations[i === 0 ? 1 : i - 1];
      const base = rectangle(p, Math.atan2(other[1] - p[1], other[0] - p[0]), post, post);
      work.cap(
        base.map((t) => work.at(t, height + 0.037)),
        height + 0.16,
        colour
      );
      work.walls.push(base);
    } else work.post(p, height + 0.037, post, colour);
    if (!i) continue;
    const a = stations[i - 1];
    for (const z of [0.154, height - 0.031]) {
      work.rod(work.at(a, z), work.at(p, z), 0.044, metal);
    }
    for (let j = 1; j <= bars; j++) {
      const pt = along(a, p, j / (bars + 1));
      const [x, y, z] = work.at(pt);
      const w = 0.018;
      // Crossed flats are double sided in both clients.
      for (const [u, v] of [
        [w, 0],
        [0, w],
      ]) {
        work.mesh.quad(
          [x - u, y - v, z + 0.15],
          [x + u, y + v, z + 0.15],
          [x + u, y + v, z + height - 0.02],
          [x - u, y - v, z + height - 0.02],
          colour,
          surface.iron
        );
      }
    }
  }
  for (const [i, p] of trace.entries()) if (i) work.walls.push(strip(trace[i - 1], p, post));
}
