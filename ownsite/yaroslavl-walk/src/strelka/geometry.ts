// Interleaved position, unit normal, pigment and shading class. Geometry
// lives in local metres. The two walking cameras only differ at projection.
export type Vec = readonly [number, number, number];
export const surface = {
  matte: 0,
  iron: 1,
  glass: 2,
  blade: 3,
  wood: 4,
  glaze: 5,
  sheet: 6,
  flame: 7,
} as const;
export type Finish = (typeof surface)[keyof typeof surface];
export const stride = 10;
const minus = ([x, y, z]: Vec, [u, v, w]: Vec): Vec => [x - u, y - v, z - w];
const cross = ([x, y, z]: Vec, [u, v, w]: Vec): Vec => [y * w - z * v, z * u - x * w, x * v - y * u];
const unit = (v: Vec): Vec => {
  const r = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / r, v[1] / r, v[2] / r];
};
export function shade(c: Vec, t: number): Vec {
  return [c[0] * t, c[1] * t, c[2] * t];
}

export class Mesh {
  // A single fence can exceed 60,000 vertices. Grow in the final format
  // so completing a mesh does not keep a second array of boxed numbers.
  private vertices = new Float32Array(stride * 96);
  private cursor = 0;
  get count() {
    return this.cursor / stride;
  }
  get data() {
    return this.vertices.slice(0, this.cursor);
  }

  private vertex(point: Vec, n: Vec, tone: Vec, finish: Finish) {
    const v = this.vertices,
      i = this.cursor;
    v[i] = point[0];
    v[i + 1] = point[1];
    v[i + 2] = point[2];
    v[i + 3] = n[0];
    v[i + 4] = n[1];
    v[i + 5] = n[2];
    v[i + 6] = tone[0];
    v[i + 7] = tone[1];
    v[i + 8] = tone[2];
    v[i + 9] = finish;
    this.cursor += stride;
  }

  triangle(a: Vec, b: Vec, c: Vec, tone: Vec, finish: Finish = surface.matte, tip = tone) {
    if (this.cursor === this.vertices.length) {
      const buffer = new Float32Array(2 * this.cursor);
      buffer.set(this.vertices);
      this.vertices = buffer;
    }
    const n = unit(cross(minus(b, a), minus(c, a)));
    this.vertex(a, n, tone, finish);
    this.vertex(b, n, tone, finish);
    this.vertex(c, n, tip, finish);
  }
  quad(a: Vec, b: Vec, c: Vec, d: Vec, tone: Vec, finish?: Finish) {
    this.triangle(a, b, c, tone, finish);
    this.triangle(a, c, d, tone, finish);
  }
  box(center: Vec, size: Vec, colour: Vec, finish?: Finish) {
    const corner = (i: number): Vec => [
      center[0] + ((i & 1) - 0.5) * size[0],
      center[1] + (((i >> 1) & 1) - 0.5) * size[1],
      center[2] + (((i >> 2) & 1) - 0.5) * size[2],
    ];
    const corners = Array.from({ length: 8 }, (_, i) => corner(i));
    for (const [a, b, c, d] of [
      [0, 2, 3, 1],
      [4, 5, 7, 6],
      [0, 1, 5, 4],
      [1, 3, 7, 5],
      [3, 2, 6, 7],
      [2, 0, 4, 6],
    ]) {
      this.quad(corners[a], corners[b], corners[c], corners[d], colour, finish);
    }
  }
  // Frustum between two centres. Use a constant radial basis along a shaft,
  // even for the short horizontal lips or the underside of a cap.
  tube(a: Vec, b: Vec, r: number, s: number, colour: Vec, finish: Finish = surface.matte, sides = 8) {
    const axis = unit(minus(b, a));
    const across = unit(cross(Math.abs(axis[2]) > 0.94 ? [0, 1, 0] : [0, 0, 1], axis));
    const up = cross(axis, across);
    const at = (p: Vec, t: number, i: number): Vec => {
      const angle = ((i + 0.5) * 2 * Math.PI) / sides;
      const u = t * Math.cos(angle),
        v = t * Math.sin(angle);
      return [
        p[0] + u * across[0] + v * up[0],
        p[1] + u * across[1] + v * up[1],
        p[2] + u * across[2] + v * up[2],
      ];
    };
    for (let i = 0; i < sides; i++) {
      const l = at(a, r, i),
        m = at(a, r, i + 1),
        n = at(b, s, i + 1),
        o = at(b, s, i);
      if (r > 0) this.triangle(l, m, n, colour, finish);
      if (s > 0) this.triangle(l, n, o, colour, finish);
    }
  }
  // Each row describes height, radius and the finish from the previous row.
  turn(x: number, y: number, profile: readonly (readonly [number, number, Vec, Finish?])[], sides = 10) {
    for (let k = 1; k < profile.length; k++) {
      const [z, r] = profile[k - 1],
        [top, s, tone, finish] = profile[k];
      this.tube([x, y, z], [x, y, top], r, s, tone, finish, sides);
    }
  }
}
