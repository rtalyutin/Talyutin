import type { Vec2 } from '../contract.ts';
import { Mesh, shade, surface, type Finish, type Vec } from '../strelka/geometry.ts';
import { street } from './site.ts';

export const ivory: Vec = [0.92, 0.867, 0.745],
  stone: Vec = [0.53, 0.474, 0.416],
  iron: Vec = [0.23, 0.267, 0.265],
  wood: Vec = [0.258, 0.164, 0.115],
  glass: Vec = [0.145, 0.215, 0.245];
const ash: Vec = [0.63, 0.559, 0.469],
  linen: Vec = [0.92, 0.824, 0.642];

// Work along each wall in metres, with positive d *into* the shop.
// The same local frame is used for the jambs and the collision rings.
export class Front {
  mesh: Mesh;
  far: boolean;
  point: (x: number, d: number, z: number) => Vec;
  plan: (x: number, d: number) => Vec2;
  width: number;
  constructor(mesh: Mesh, far: boolean, xy: Vec2, a: Vec2, b: Vec2, project = street) {
    this.mesh = mesh;
    this.far = far;
    this.width = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const c = (b[0] - a[0]) / this.width,
      s = (b[1] - a[1]) / this.width;
    this.plan = (x, d) => project(a[0] + c * x - s * d, a[1] + s * x + c * d);
    this.point = (x, d, z) => {
      const [u, v] = this.plan(x, d);
      return [u - xy[0], v - xy[1], z];
    };
  }
  panel(
    l: number,
    r: number,
    b: number,
    t: number,
    d: number,
    tone: Vec,
    finish: Finish = surface.matte,
    depth = 0
  ) {
    const p = this.point,
      m = this.mesh;
    const a = p(l, d, b),
      q = p(r, d, b),
      e = p(r, d, t),
      f = p(l, d, t);
    m.quad(a, q, e, f, tone, finish);
    if (!depth || this.far) return;
    const i = p(l, d + depth, b),
      j = p(r, d + depth, b),
      k = p(r, d + depth, t),
      h = p(l, d + depth, t);
    m.quad(i, a, f, h, tone, finish);
    m.quad(q, j, k, e, tone, finish);
    m.quad(f, e, k, h, tone, finish);
    m.quad(a, i, j, q, shade(tone, 0.68), finish);
  }
  // The archivolt is a strip between concentric curves. For a passage
  // only the spandrel and intrados are filled. No plane across the mouth.
  arch(x: number, r: number, spring: number, rise: number, top: number, depth: number, wall: Vec) {
    const p = this.point,
      n = this.far ? 6 : 14,
      m = this.mesh;
    const at = (i: number, lift: number, d: number) => {
      const a = (i * Math.PI) / n;
      return p(x - (r + lift) * Math.cos(a), d, spring + (rise + lift) * Math.sin(a));
    };
    for (let i = 0; i < n; i++) {
      const l = at(i, 0, 0),
        h = at(i + 1, 0, 0);
      m.quad(l, h, [h[0], h[1], top], [l[0], l[1], top], wall);
      m.quad(l, at(i, 0, depth), at(i + 1, 0, depth), h, shade(wall, 0.65));
      if (depth > 3)
        m.quad(
          at(i + 1, 0, depth),
          at(i, 0, depth),
          p(x - r * Math.cos((i * Math.PI) / n), depth, top),
          p(x - r * Math.cos(((i + 1) * Math.PI) / n), depth, top),
          wall
        );
      if (this.far) continue;
      m.quad(
        at(i, 0, -0.076),
        at(i + 1, 0, -0.076),
        at(i + 1, 0.16, -0.076),
        at(i, 0.16, -0.076),
        shade(ivory, i % 2 ? 0.94 : 1)
      );
      m.quad(at(i, 0, -0.076), l, h, at(i + 1, 0, -0.076), ash);
    }
    for (const s of [-1, 1]) {
      const u = x + s * r;
      const a = p(u, 0, -0.55),
        b = p(u, depth, -0.55),
        c = p(u, depth, spring),
        e = p(u, 0, spring);
      m.quad(...((s > 0 ? [a, e, c, b] : [a, b, c, e]) as [Vec, Vec, Vec, Vec]), shade(wall, 0.79));
      if (!this.far)
        this.panel(u - 0.19, u + 0.19, spring - 0.13, spring + 0.04, -0.11, ivory, surface.matte, 0.13);
    }
    if (!this.far)
      this.panel(
        x - 0.124,
        x + 0.124,
        spring + rise - 0.09,
        spring + rise + 0.27,
        -0.128,
        ivory,
        surface.matte,
        0.14
      );
  }
  sash(x: number, b: number, t: number, w: number, arched = false) {
    const l = x - w / 2,
      r = x + w / 2;
    const p = this.point,
      m = this.mesh;
    const h = t - (arched ? w * 0.32 : 0);
    this.panel(l - 0.11, r + 0.11, b - 0.08, h + 0.07, -0.055, ivory);
    this.panel(l - 0.035, r + 0.035, b, h, -0.073, shade(wood, 0.63), surface.wood);
    this.panel(l + 0.025, r - 0.025, b + 0.05, h - 0.035, -0.09, glass, surface.glass);
    if (this.far) return;
    if (arched) {
      for (let i = 0; i < 8; i++) {
        const point = (k: number, r: number, d: number) =>
          p(x - r * Math.cos((k * Math.PI) / 8), d, h + r * 0.64 * Math.sin((k * Math.PI) / 8));
        m.triangle(
          point(i, w * 0.5, -0.09),
          point(i + 1, w * 0.5, -0.09),
          p(x, -0.09, h - 0.02),
          glass,
          surface.glass
        );
        m.quad(
          point(i, w * 0.5, -0.095),
          point(i + 1, w * 0.5, -0.095),
          point(i + 1, w * 0.5 + 0.14, -0.095),
          point(i, w * 0.5 + 0.14, -0.095),
          ivory
        );
      }
    } else this.panel(l - 0.185, r + 0.185, h + 0.06, h + 0.165, -0.155, ivory, surface.matte, 0.165);
    this.panel(l - 0.175, r + 0.175, b - 0.12, b, -0.19, ivory, surface.matte, 0.2);
    this.panel(x - 0.025, x + 0.025, b, h, -0.113, ash, surface.wood);
    const y = h - (arched ? 0.045 : (h - b) * 0.33);
    this.panel(l, r, y - 0.034, y + 0.034, -0.112, ash, surface.wood);
    for (const u of [l - 0.11, r + 0.035])
      this.panel(u, u + 0.077, b, h, -0.121, ivory, surface.matte, 0.075);
  }
  // Deep wood shopframes and paired panelled doors in the shade.
  stall(x: number, w: number, d: number, entry: boolean) {
    const l = x - w / 2,
      r = x + w / 2;
    const timber = shade(wood, d > 0 ? 0.69 : 1.04);
    this.panel(l, r, 0.21, 3.55, d - 0.029, timber, surface.wood);
    const light = d > 0 ? 0.55 : 1 + 0.105 * Math.sin(x * 5);
    this.panel(l + 0.095, r - 0.095, entry ? 0.97 : 0.76, 2.83, d - 0.07, shade(glass, light), surface.glass);
    this.panel(l + 0.095, r - 0.095, 2.83, 3.4, d - 0.07, shade(glass, light * 1.28), surface.glass);
    if (this.far) return;
    this.panel(l, r, 2.77, 2.86, d - 0.105, wood, surface.wood, 0.055);
    this.panel(l - 0.07, r + 0.07, 3.53, 3.68, d - 0.17, wood, surface.wood, 0.17);
    for (const v of [l + 0.06, x, r - 0.06])
      this.panel(v - 0.043, v + 0.043, 0.25, 3.46, d - 0.119, wood, surface.wood, 0.1);
    for (const u of [l, x]) {
      this.panel(u + w * 0.25 - 0.017, u + w * 0.25 + 0.017, 2.83, 3.4, d - 0.102, wood, surface.wood);
      if (!entry)
        this.panel(u + 0.11, u + w * 0.5 - 0.11, 1.03, 1.064, d - 0.097, shade(wood, 1.4), surface.wood);
      this.panel(
        u + 0.13,
        u + w / 2 - 0.13,
        0.33,
        entry ? 0.86 : 0.66,
        d - 0.065,
        shade(wood, 1.37),
        surface.wood,
        0.04
      );
      this.panel(u + 0.185, u + w / 2 - 0.185, 0.392, entry ? 0.8 : 0.6, d - 0.086, timber, surface.wood);
    }
    if (entry) {
      this.panel(x + 0.08, x + 0.125, 1.18, 1.42, d - 0.161, ash, surface.iron, 0.05);
      this.panel(l - 0.12, r + 0.12, -0.15, 0.28, d - 0.34, stone, surface.matte, 0.38);
    }
  }
  awning(x: number, b: number, w: number, upper: boolean) {
    const p = this.point,
      m = this.mesh;
    const depth = upper ? 1.12 : 1.58;
    const count = this.far ? 1 : 7;
    for (let i = 0; i < count; i++) {
      const l = x + w * (i / count - 0.5),
        r = l + w / count;
      const tone = shade(linen, i % 2 ? 0.91 : 1);
      const a = p(l, -depth, b),
        q = p(r, -depth, b);
      m.quad(a, q, p(r, -0.12, b + 1.01), p(l, -0.12, b + 1.01), tone);
      m.quad(p(l, -depth, b - 0.135), p(r, -depth, b - 0.135), q, a, tone);
      if (!this.far)
        m.triangle(
          p(l, -depth, b - 0.135),
          p((l + r) * 0.5, -depth, b - 0.214),
          p(r, -depth, b - 0.135),
          tone
        );
    }
    for (const u of [x - w * 0.5, x + w * 0.5])
      m.tube(p(u, -0.12, b - 0.24), p(u, -depth, b), 0.023, 0.023, iron, surface.iron, 5);
  }
  canopy(x: number) {
    const p = this.point,
      m = this.mesh;
    const l = x - 1.26,
      r = x + 1.26;
    m.quad(p(l, -2.16, 3.03), p(r, -2.16, 3.03), p(r, -0.06, 3.46), p(l, -0.06, 3.46), iron, surface.sheet);
    this.panel(l, r, 2.86, 3.04, -2.16, iron, surface.iron, 0.09);
    for (const u of [l + 0.085, r - 0.085]) {
      m.tube(p(u, -2.03, -0.33), p(u, -2.03, 3.02), 0.043, 0.032, iron, surface.iron, 6);
      if (this.far) continue;
      m.tube(p(u, -2.03, 2.38), p(u, -1.37, 3.11), 0.027, 0.027, iron, surface.iron, 5);
      m.tube(p(u, -2.03, 0.22), p(u, -2.03, 0.71), 0.097, 0.065, iron, surface.iron, 6);
      m.tube(p(u, -2.03, 3.01), p(u, -0.07, 3.43), 0.066, 0.066, iron, surface.iron, 5);
    }
  }
  balcony(l: number, r: number, z: number) {
    const m = this.mesh,
      p = this.point;
    this.panel(l, r, z - 0.17, z, -0.91, stone, surface.matte, 0.94);
    this.panel(l, r, z + 0.78, z + 0.837, -0.91, iron, surface.iron, 0.06);
    const n = Math.ceil((r - l) / 0.18);
    for (let i = 0; i <= n; i++) {
      const u = l + ((r - l) * i) / n;
      this.panel(u - 0.02, u + 0.02, z, z + 0.78, -0.89, iron, surface.iron);
      if (!this.far && i % 5 === 0)
        m.tube(p(u, -0.85, z - 0.15), p(u, -0.07, z - 0.68), 0.044, 0.044, iron, surface.iron, 4);
    }
  }
}

// Empty carts by the kerb, after the museum photograph. Their positions,
// joinery and dimensions are illustrative. Keep the centre line free.
export function handcart(f: Front, height: number) {
  const m = f.mesh;
  const p = (u: number, v: number, z: number) => f.point(u + 1.26, v, height + z);
  const beam = (a: Vec, b: Vec, r: number, tone = wood) => m.tube(a, b, r, r, tone, surface.wood, 5);
  for (const u of [-0.875, 0.875]) {
    beam(p(u, -0.76, 0.457), p(u, 0.76, 0.457), 0.068);
    for (const sign of [-1, 1]) {
      const v = 0.706 * sign;
      const hub = p(u, v, 0.457);
      const wheel = (i: number) =>
        p(u + Math.cos((i * Math.PI) / 10) * 0.416, v, 0.457 + Math.sin((i * Math.PI) / 10) * 0.416);
      for (let j = 0; j < 20; j++) {
        m.tube(wheel(j), wheel(j + 1), 0.043, 0.043, iron, surface.iron, 5);
        if (!f.far && j % 2 === 0) beam(hub, wheel(j), 0.018);
      }
    }
  }
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const l = 0.57 + i * 0.164;
      f.panel(
        0,
        2.52,
        l + height,
        l + 0.147 + height,
        sign * 0.55,
        shade(wood, 1.3 + 0.1 * i),
        surface.wood,
        0.046
      );
    }
    beam(p(-1.3, sign * 0.39, 0.555), p(3.47, sign * 0.39, 0.082), 0.048);
    for (const u of [-1.17, 0, 1.17]) beam(p(u, sign * 0.57, 0.53), p(u, sign * 0.57, 1.11), 0.038, iron);
  }
  m.quad(
    p(-1.26, -0.57, 0.57),
    p(1.26, -0.57, 0.57),
    p(1.26, 0.57, 0.57),
    p(-1.26, 0.57, 0.57),
    wood,
    surface.wood
  );
}
