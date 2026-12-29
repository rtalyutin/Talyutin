import { rows, lantern, doorstep, postRadius, type Point } from './plan.ts';
import { atLyceum, lyceum, northLamp } from './alignment.ts';
import { entrance } from './lyceum.ts';
import { attachment, bracket, cap } from './fixtures.ts';
import size from './dimensions.json' with { type: 'json' };
import type { Site, Stem } from './field.ts';
import type { Vec } from './geometry.ts';
import portico from './portico.json' with { type: 'json' };

export type Edge = readonly [x: number, y: number, u: number, v: number, radius: number];
export interface Placement {
  point: Vec;
  yaw: number;
  size: Vec;
  pitch: number;
  tint: number;
}
export interface Span {
  centre: Vec;
  links: Placement[];
  line: Placement[];
}

export function instance(point: Vec, yaw: number, size: Vec = [1, 1, 1], tint = 1, pitch = 0): Placement {
  return { point, yaw, size, tint, pitch };
}

const postHeight = size['T17.03'] / cap;
function span(a: Vec, b: Vec, yaw: number, index: number): Span {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    length = Math.hypot(dx, dy);
  const sag = size['T17.04'] + 0.012 * Math.sin(index * 2.4);
  const at = (t: number): Vec => [
    a[0] + t * dx,
    a[1] + t * dy,
    a[2] + attachment * postHeight + (b[2] - a[2]) * t - 4 * sag * t * (1 - t),
  ];
  function run(n: number, hollow: boolean) {
    const links: Placement[] = [];
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n;
      const rise = (b[2] - a[2] + 4 * sag * (2 * t - 1)) / n;
      const pitch = Math.atan2(rise, length / n);
      const step = Math.hypot(length / n, rise);
      const width = hollow ? step / 0.102 : step;
      // Negative tint selects the alternate plane, not a reflected mesh.
      links.push(instance(at(t), yaw, [width, 1, 1], hollow && j % 2 ? -1 : 1, pitch));
    }
    return links;
  }
  return { centre: at(0.5), links: run(Math.round(length / 0.102), true), line: run(10, false) };
}

function base(level: Site['level'], [x, y]: Point): Vec {
  const z = level(x, y);
  if (z === null || !Number.isFinite(z) || z < 0.35) throw new Error('Unsupported square fixture');
  return [x, y, z];
}

// One survey drives the visible geometry, ground collars, light emitter and
// collision segments. No collider is inferred from a decorative LOD.
export function furniture(level: Site['level'], includePortico = false) {
  const barriers: { host: 'school' | 'cathedral' | 'tower'; edge: Edge }[] = [],
    feet: Stem[] = [],
    posts: Placement[] = [],
    spans: Span[] = [];
  for (const { a, b, spans: n, linked } of rows) {
    const yaw = Math.atan2(b[1] - a[1], b[0] - a[0]);
    let previous: Vec | undefined;
    for (let j = 0; j <= n; j++) {
      const x = a[0] + ((b[0] - a[0]) * j) / n,
        y = a[1] + ((b[1] - a[1]) * j) / n;
      const point = base(level, [x, y]);
      const scale = linked ? 1 : 0.73;
      posts.push(
        instance(point, yaw, [scale, scale, linked ? postHeight : scale], 0.91 + (0.12 * ((j * 7) % 11)) / 10)
      );
      if (linked && previous) spans.push(span(previous, point, yaw, j - 1));
      previous = point;
      feet.push([x, y, 0.17 * scale]);
      if (!linked) barriers.push({ host: 'school', edge: [x, y, x, y, postRadius] });
    }
    if (linked) barriers.push({ host: 'cathedral', edge: [...a, ...b, 0.16] });
  }
  const pole = instance(base(level, lantern.at), bracket.angle);
  const [x, y, z] = pole.point;
  barriers.push({ host: 'tower', edge: [x, y, x, y, 0.16] });
  feet.push([x, y, 0.18]);
  const emitter = {
    type: 'pendant',
    x: x + bracket.reach * Math.cos(pole.yaw),
    y: y + bracket.reach * Math.sin(pole.yaw),
    z: z + bracket.level,
  };
  const portal = instance(base(level, doorstep.at), doorstep.angle);
  const c = Math.cos(portal.yaw),
    s = Math.sin(portal.yaw);
  const at = (width: number, depth: number): Point => [
    portal.point[0] - depth * c - width * s,
    portal.point[1] - depth * s + width * c,
  ];
  // Five shallow steps on the model of a closed building. Reserve their
  // complete footprint so the existing street solver cannot clip the risers.
  const depth = size['T16.09'];
  const steps = [at(-1.72, 0), at(-1.72, depth), at(1.72, depth), at(1.72, 0)];
  // A single thick segment fills the landing too. Edge-only barriers would
  // allow a saved camera or a year change to land inside the middle tread.
  const half = depth / 2;
  barriers.push({ host: 'cathedral', edge: [...at(-1.72 + half, half), ...at(1.72 - half, half), half] });
  // The atlas already has the lyceum light in the historic street layer.
  const [u, v] = portico.lamp;
  function localLight([a, b]: Point) {
    if (!includePortico) return;
    feet.push([a, b, 0.18]);
    barriers.push({ host: 'school', edge: [a, b, a, b, 0.15] });
    return instance(base(level, [a, b]), 0.33, [1, 1, size['T14.09'] / 4.032]);
  }
  const lamp = localLight([u, v]),
    opposite = localLight(northLamp);
  const landing = base(level, atLyceum(0, entrance.back));
  const door = instance([lyceum.east, lyceum.north, landing[2]], lyceum.angle);
  const r = entrance.depth / 2,
    halfSpan = entrance.halfWidth - r;
  const lip = entrance.back + r;
  barriers.push({ host: 'school', edge: [...atLyceum(-halfSpan, lip), ...atLyceum(halfSpan, lip), r] });
  const treads = [
    atLyceum(-entrance.halfWidth, entrance.back),
    atLyceum(entrance.halfWidth, entrance.back),
    atLyceum(entrance.halfWidth, lip + r),
    atLyceum(-entrance.halfWidth, lip + r),
  ];
  return { posts, spans, pole, portal, steps, emitter, feet, barriers, lamp, opposite, door, treads };
}
export type Furniture = ReturnType<typeof furniture>;
