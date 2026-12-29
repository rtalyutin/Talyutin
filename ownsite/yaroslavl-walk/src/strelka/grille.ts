import type { Point } from './plan.ts';
import { Mesh, shade, surface, type Vec } from './geometry.ts';
import { paint } from './structures.ts';
import { along, length } from './outdoors.ts';

// Points are in the parent's local frame. Both elevations are sampled
// independently to follow the fall along a street, not the roof datum.
export function grille(m: Mesh, a: Point, b: Point, ha: number, hb: number, top: number) {
  const at = (t: number, d: number): Vec => [...along(a, b, t), ha + (hb - ha) * t + d];
  const count = Math.ceil(length(a, b) / 0.171);
  for (const z of [0.258, top - 0.428, top - 0.234]) {
    m.tube(at(0, z), at(1, z), 0.045, 0.045, paint.iron, surface.iron, 4);
  }
  for (let i = 1; i < count; i++) {
    const t = i / count;
    m.tube(at(t, 0.185), at(t, top - 0.073), 0.026, 0.026, paint.iron, surface.iron, 4);
    m.tube(at(t, top - 0.088), at(t, top + 0.035), 0.056, 0, shade(paint.iron, 1.161), surface.iron, 4);
  }
  const r = 0.183;
  m.tube(at(0, 0.067), at(1, 0.067), r, r, paint.stone, surface.matte, 4);
}
