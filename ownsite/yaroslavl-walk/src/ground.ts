import { peaceEdge, stepHeight } from './strelka/peace.ts';
import { bearingSurface, span, type Arrival } from './strelka/crossing.ts';
import type { Barrier, Heights, Rect, Tread, Vec2 } from './contract.ts';

export const radius = 0.32;
export const eyeHeight = 1.7;
export const stature = 1.86;
export const stride = 0.0625;
const cell = 8;
export const shoreGuard = 0.045;
const footRing = Array.from({ length: 12 }, (_, k) => {
  // Circumscribed polygon covers the full support circle, including the toe.
  const length = radius / Math.cos(Math.PI / 12);
  return [length * Math.cos((k * Math.PI) / 6), length * Math.sin((k * Math.PI) / 6)];
});
type TerrainLimit = 'edge' | 'water' | 'slope' | 'unknown';
export type Limit = TerrainLimit | 'wall' | null;
export interface Foot {
  x: number;
  z: number;
  level: number;
  deck?: true;
}
export type Step = Foot & { limit: Limit; object?: number };
export type Landing =
  | { kind: 'kept'; foot: Foot }
  | { kind: 'moved'; foot: Foot; reason: NonNullable<Limit> }
  | { kind: 'blocked' };
// At the smallest examined rectangle, even its full diagonal is < 8 mm.
const searchPrecision = 0.0075;

export function groundLevel(grid: Heights, x: number, z: number) {
  const u = (x - grid.x) / grid.pitch;
  const v = (z - grid.z) / grid.pitch;
  const i = Math.floor(u),
    j = Math.floor(v);
  if (
    !Number.isFinite(u) ||
    !Number.isFinite(v) ||
    i < 0 ||
    j < 0 ||
    i + 1 >= grid.width ||
    j + 1 >= grid.depth
  )
    return null;
  const a = u - i,
    b = v - j;
  const k = j * grid.width + i;
  const h = grid.samples;
  if (grid.district) {
    const t = 1 - b;
    const y =
      h[k + grid.width] * (1 - Math.max(a, t)) +
      h[k + 1] * Math.min(a, t) +
      Math.abs(a - t) * h[k + (a > t ? grid.width + 1 : 0)];
    return Number.isFinite(y) ? y : null;
  }
  // Same diagonal as the indexed terrain. Bilinear interpolation would make a second surface.
  const level =
    (1 - Math.max(a, b)) * h[k] +
    Math.min(a, b) * h[k + grid.width + 1] +
    Math.abs(a - b) * h[k + (a > b ? 1 : grid.width)];
  return Number.isFinite(level) ? level : null;
}

function closest(points: Vec2[], x: number, z: number) {
  let inside = false;
  let best = Number.POSITIVE_INFINITY,
    dx = 0,
    dz = 0;
  let a = points.at(-1) as Vec2;
  for (const b of points) {
    const u = b[0] - a[0],
      v = b[1] - a[1];
    if (a[1] > z !== b[1] > z && x < a[0] + (u * (z - a[1])) / v) inside = !inside;
    const t = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v)));
    const px = x - (a[0] + t * u),
      pz = z - (a[1] + t * v);
    const d = px * px + pz * pz;
    if (d < best) {
      best = d;
      dx = px;
      dz = pz;
    }
    a = b;
  }
  return { inside, distance: Math.sqrt(best), dx, dz, needed: radius };
}

function contact(barrier: Barrier, x: number, z: number) {
  if ('points' in barrier) return closest(barrier.points, x, z);
  const [a, b, r] = barrier.circle,
    dx = x - a,
    dz = z - b;
  const distance = Math.hypot(dx, dz);
  return { inside: distance < r, distance, dx, dz, needed: radius + r };
}
function limits(shape: Barrier | Tread): Rect {
  if ('circle' in shape) {
    const [x, z, r] = shape.circle;
    return [x - r, z - r, x + r, z + r];
  }
  const xs = shape.points.map((p) => p[0]),
    zs = shape.points.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
}

function key(i: number, j: number) {
  return `${i},${j}`;
}
function clamp(t: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(t, hi));
}

/** A static barrier is the conservative footprint swept through the player's height at export. */
export class Ground {
  readonly grid: Heights;
  readonly area: Rect;
  readonly #cells = new Map<string, Barrier[]>();
  readonly #steps = new Map<string, Tread[]>();

  constructor(grid: Heights, area: Rect, barriers: Barrier[]) {
    this.grid = grid;
    this.area = area;
    const index = <T extends Barrier | Tread>(shape: T, cells: Map<string, T[]>, margin: number) => {
      const [x0, z0, x1, z1] = limits(shape);
      for (let i = Math.floor((x0 - margin) / cell); i <= Math.floor((x1 + margin) / cell); i++) {
        for (let j = Math.floor((z0 - margin) / cell); j <= Math.floor((z1 + margin) / cell); j++) {
          const id = key(i, j);
          const range = cells.get(id) ?? [];
          range.push(shape);
          cells.set(id, range);
        }
      }
    };
    for (const shape of barriers) index(shape, this.#cells, radius);
    for (const step of grid.steps ?? []) index(step, this.#steps, 1.5);
  }

  #near(x: number, z: number) {
    return this.#cells.get(key(Math.floor(x / cell), Math.floor(z / cell))) ?? [];
  }

  distanceToEdge(x: number, z: number) {
    const [a, b, c, d] = this.area;
    return Math.min(x - a, z - b, c - x, d - z, this.grid.peace ? peaceEdge(x, z) : Infinity) - radius;
  }

  support(x: number, z: number, from: Arrival = 'highest'): Foot | TerrainLimit | 'wall' {
    if (this.distanceToEdge(x, z) < -1e-8) return 'edge';
    const level = groundLevel(this.grid, x, z);
    if (level === null) return 'unknown';
    if (this.grid.district && !this.grid.withoutDeck) {
      const on = bearingSurface(x, -z, level, radius, stature, from);
      if (on === 'wall') return 'wall';
      if (on === 'deck') return { x, z, level: span.top, deck: true };
    }
    if (level <= shoreGuard) return 'water';
    for (const [u, v] of footRing) {
      const foot = groundLevel(this.grid, x + u, z + v);
      if (foot === null) return 'unknown';
      if (foot <= shoreGuard) return 'water';
      if (Math.abs(foot - level) > 0.347) return 'slope';
    }
    // Climb low stone risers progressively, without weakening the slope
    // guard or changing the support beneath a visit in a different year.
    let top = this.grid.peace === 'terrace' ? level + stepHeight(x, -z) : level;
    if (this.grid.steps) {
      for (const step of this.#steps.get(key(Math.floor(x / cell), Math.floor(z / cell))) ?? []) {
        if (step.level <= top) continue;
        const { inside, distance } = closest(step.points, x, z);
        top = Math.max(top, step.level - (inside ? 0 : 0.8 * distance));
      }
    }
    return { x, z, level: top };
  }

  #placement(x: number, z: number, from: Arrival = 'highest'): Foot | NonNullable<Limit> {
    const foot = this.support(x, z, from);
    if (typeof foot === 'string') return foot;
    for (const wall of this.#near(x, z)) {
      const hit = contact(wall, x, z);
      if (hit.inside || hit.distance < hit.needed - 1e-7) return 'wall';
    }
    return foot;
  }

  safe(x: number, z: number, from: Arrival = 'highest'): Foot | null {
    const result = this.#placement(x, z, from);
    return typeof result === 'string' ? null : result;
  }

  /** Bounds on the horizontal gradient of either triangle in any cell, in metres per metre. */
  #gradient() {
    const { samples, width, pitch } = this.grid;
    let dx = 0,
      dz = 0,
      max = -Infinity;
    for (let i = 0; i < samples.length; i++) {
      const y = samples[i];
      if (!Number.isFinite(y)) return null;
      max = Math.max(max, y);
      if (i % width > 0) dx = Math.max(dx, Math.abs(y - samples[i - 1]));
      if (i >= width) dz = Math.max(dz, Math.abs(y - samples[i - width]));
    }
    return max > shoreGuard ? Math.hypot(dx, dz) / pitch : null;
  }

  // A centre test can discard a whole rectangle only when a wall or the
  // terrain rules exclude its circumscribed disc, including the player's feet.
  #excluded(x: number, z: number, reach: number, gradient: number) {
    if (this.grid.peace && this.distanceToEdge(x, z) < -reach) return true;
    for (const shape of this.#near(x, z)) {
      const hit = contact(shape, x, z);
      const clearance = hit.inside && 'points' in shape ? -hit.distance : hit.distance;
      if (clearance + reach < hit.needed - 1e-7) return true;
    }
    const rise = reach * gradient;
    const y = groundLevel(this.grid, x, z);
    if (y === null) return false;
    if (y + rise <= shoreGuard) return true;
    for (const [u, v] of footRing) {
      const foot = groundLevel(this.grid, x + u, z + v);
      if (foot !== null && (foot + rise <= shoreGuard || Math.abs(foot - y) > 0.347 + 2 * rise)) return true;
    }
    return false;
  }

  /** Nearest horizontal support. Never snap to a spawn point on failure. */
  landing(x: number, z: number, from: Arrival = 'highest'): Landing {
    if (!Number.isFinite(x) || !Number.isFinite(z)) return { kind: 'blocked' };
    const at = this.#placement(x, z, from);
    if (typeof at !== 'string') return { kind: 'kept', foot: at };
    const gradient = this.#gradient();
    const [west, north, east, south] = this.area;
    if (gradient === null || east - west < 2 * radius || south - north < 2 * radius)
      return { kind: 'blocked' };
    let best: Foot | null = null;
    let distance = Infinity;
    // The total ordering resolves exact ties independently of asset / grid order.
    const visit = (u: number, v: number) => {
      const d = (u - x) ** 2 + (v - z) ** 2;
      if (d > distance + 1e-10) return false;
      const foot = this.safe(u, v, from);
      if (!foot) return false;
      if (
        !best ||
        d < distance - 1e-10 ||
        (Math.abs(d - distance) <= 1e-10 && (u < best.x || (u === best.x && v < best.z)))
      ) {
        best = foot;
        distance = d;
      }
      return true;
    };
    const search = (a: number, b: number, c: number, d: number) => {
      const u = clamp(x, a, c),
        v = clamp(z, b, d);
      if ((u - x) ** 2 + (v - z) ** 2 > distance + 1e-10 || visit(u, v)) return;
      const mx = (a + c) * 0.5,
        mz = (b + d) * 0.5;
      const diameter = Math.hypot(c - a, d - b);
      if (this.#excluded(mx, mz, diameter * 0.5, gradient)) return;
      visit(mx, mz);
      if (diameter <= searchPrecision) {
        visit(a, b);
        visit(c, b);
        visit(a, d);
        visit(c, d);
        visit(mx, v);
        visit(u, mz);
        return;
      }
      // Enter the half containing the old point first, tightening the distance bound.
      if (c - a >= d - b) {
        if (x <= mx) search(a, b, mx, d);
        search(mx, b, c, d);
        if (x > mx) search(a, b, mx, d);
      } else {
        if (z <= mz) search(a, b, c, mz);
        search(a, mz, c, d);
        if (z > mz) search(a, b, c, mz);
      }
    };
    search(west + radius, north + radius, east - radius, south - radius);
    return best ? { kind: 'moved', foot: best, reason: at } : { kind: 'blocked' };
  }

  // Substeps are shorter than the radius. Starting outside, a disc cannot jump a thin wall.
  #advance(last: Foot, dx: number, dz: number): Step {
    const [a, b, c, d] = this.area;
    let x = clamp(last.x + dx, a + radius, c - radius);
    let z = clamp(last.z + dz, b + radius, d - radius);
    let limit: Limit = x !== last.x + dx || z !== last.z + dz ? 'edge' : null;
    let object: number | undefined;
    for (let i = 0; i < 4; i++) {
      let obstructed = false;
      for (const wall of this.#near(x, z)) {
        const hit = contact(wall, x, z);
        if (hit.distance >= hit.needed && !hit.inside) continue;
        object = wall.id;
        limit = 'wall';
        if (hit.inside || hit.distance < 1e-9) return { ...last, limit, object };
        const diff = (hit.needed - hit.distance + 1e-6) / hit.distance;
        x += hit.dx * diff;
        z += hit.dz * diff;
        obstructed = true;
        break;
      }
      if (!obstructed) break;
    }
    const foot = this.#placement(x, z, last.deck ? 'deck' : 'ground');
    if (typeof foot === 'string') {
      return { ...last, limit: limit ?? foot, object };
    }
    if (
      Math.abs(foot.level - last.level) > stride * 1.04 ||
      Math.hypot(x - last.x, z - last.z) > Math.hypot(dx, dz) + 0.0001
    )
      return { ...last, limit: 'slope' };
    return { ...foot, limit, object };
  }
  move(start: Foot, dx: number, dz: number): Step {
    const length = Math.hypot(dx, dz);
    if (!Number.isFinite(length) || length > 2) throw new RangeError('Недопустимый шаг');
    const count = Math.max(1, Math.ceil(length / stride));
    let point: Step = { ...start, limit: null };
    for (let i = 0; i < count; i++) point = this.#advance(point, dx / count, dz / count);
    return point;
  }
}
