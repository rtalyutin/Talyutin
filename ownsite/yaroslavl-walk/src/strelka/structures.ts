import type { Point } from './plan.ts';
import { Mesh, shade, surface, type Vec } from './geometry.ts';
import { support, type Support } from './alignment.ts';
import size from './dimensions.json' with { type: 'json' };

// Every replacement has a single local Y3D1 frame. The old shell must be
// excluded in the walk and in both versions of a streamed atlas tile.
export interface Registration {
  key: string;
  source: Point;
  triangles: number;
}
export interface Structure extends Registration {
  /** Optional prefix for the object viewer, without adjoining street works. */
  portraitVertices?: number;
  /** End vertex (exclusive) of each independently reducible section. */
  sections?: number[];
  centre: Point;
  angle: number;
  floor: number;
  walls: Point[][];
  data: Float32Array;
}

export function project([x, y]: Point, angle: number) {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  return (a: number, b: number): Point => [x + a * c - b * s, y + a * s + b * c];
}
export function rectangle(centre: Point, angle: number, width: number, depth: number) {
  const at = project(centre, angle);
  const x = width / 2,
    y = depth / 2;
  return [at(-x, -y), at(x, -y), at(x, y), at(-x, y)];
}

export const paint = {
  stone: [0.71, 0.66, 0.55],
  plaster: [0.915, 0.867, 0.753],
  chalk: [0.97, 0.944, 0.865],
  slate: [0.256, 0.308, 0.32],
  tin: [0.319, 0.389, 0.373],
  panes: [0.216, 0.268, 0.286],
  wood: [0.529, 0.373, 0.24],
  iron: [0.139, 0.165, 0.172],
} as const;

// A hipped roof has no visible horizontal cap along its ridge. Build the
// slopes separately to keep the highlights and the silhouette at distance.
export function hip(mesh: Mesh, [u, v, z]: Vec, width: number, depth: number, rise: number, colour: Vec) {
  const x = width / 2,
    y = depth / 2,
    h = z + rise;
  const a: Vec = [u - x, v - y, z],
    b: Vec = [u + x, v - y, z],
    c: Vec = [u + x, v + y, z],
    d: Vec = [u - x, v + y, z];
  // Turn the ridge with a narrow wing. Collapsing its endpoints into
  // a single peak used to produce two zero-area roof faces.
  const along = x >= y;
  const r = Math.max(x, y) - Math.min(x, y) * 0.81;
  const p: Vec = [u - (along ? r : 0), v - (along ? 0 : r), h],
    q: Vec = [u + (along ? r : 0), v + (along ? 0 : r), h];
  const [start, end, far, back] = along ? [a, b, c, d] : [b, c, d, a];
  mesh.quad(start, end, q, p, colour, surface.iron);
  mesh.triangle(end, far, q, shade(colour, 0.92), surface.iron);
  mesh.quad(far, back, p, q, colour, surface.iron);
  mesh.triangle(back, start, p, shade(colour, 0.92), surface.iron);
  mesh.box([u, v, z - 0.07], [width, depth, 0.14], colour, surface.iron);
  mesh.box(
    [u, v, h],
    along ? [r * 2 + 0.09, 0.096, 0.073] : [0.096, r * 2 + 0.09, 0.073],
    shade(colour, 1.08),
    surface.iron
  );
}

// Survey footprint retained as the local tie point. M011 constrains the
// outside dimensions and one storey, not a particular window pattern.
export const ringers: Registration = {
  key: 'house-w1185575013',
  source: [683.515, -327.275],
  triangles: 84,
};

export const lodgeAngle = -0.59967;

export function lodge(level: Support): Structure {
  const w = size['T16.11'],
    d = size['T16.12'];
  const centre = ringers.source,
    angle = lodgeAngle;
  const m = new Mesh();
  const { stone, chalk, plaster, tin, panes, wood } = paint;
  m.box([0, 0, -0.116], [w, d, 1.145], stone);
  m.box([0, 0, 1.977], [w - 0.13, d - 0.13, 3.05], shade(plaster, 0.93));
  m.box([0, 0, 3.47], [w + 0.08, d + 0.08, 0.22], chalk);
  for (const sign of [-1, 1]) {
    for (let i = -2; i <= 2; i++) {
      const x = i * 2.15;
      const front = (sign * d) / 2;
      if (sign === 1 && i === 0) {
        m.box([x, front, 1.29], [1.56, 0.19, 2.38], chalk);
        m.box([x, front + 0.075, 1.25], [1.34, 0.12, 2.22], shade(wood, 0.69), surface.wood);
        m.box([x, front + 0.162, 0.066], [1.63, 0.406, 0.229], stone);
        continue;
      }
      m.box([x, front, 1.904], [1.17, 0.169, 1.846], chalk);
      m.box([x, front + sign * 0.087, 1.898], [0.961, 0.033, 1.626], panes);
      m.box([x, front + sign * 0.106, 1.898], [0.044, 0.051, 1.663], plaster);
      m.box([x, front + sign * 0.105, 2.149], [1.065, 0.044, 0.061], plaster);
      m.box([x, front + sign * 0.105, 1.022], [1.363, 0.171, 0.102], chalk);
    }
    for (const i of [-1, 0, 1]) {
      const x = (sign * w) / 2;
      m.box([x, i * 2.395, 1.9], [0.16, 1.16, 1.82], chalk);
      m.box([x + sign * 0.08, i * 2.395, 1.9], [0.029, 0.934, 1.592], panes);
      m.box([x + sign * 0.107, i * 2.395, 1.9], [0.035, 0.059, 1.62], plaster);
    }
  }
  hip(m, [0, 0, 3.693], w + 0.69, d + 0.69, 1.757, tin);
  m.box([1.98, 0.94, 5.235], [0.664, 0.68, 1.923], stone);
  m.box([1.98, 0.94, 6.143], [0.808, 0.82, 0.16], plaster);
  return {
    ...ringers,
    centre,
    angle,
    floor: support(level, centre),
    walls: [rectangle(centre, angle, w + 0.28, d + 0.28)],
    data: m.data,
  };
}
