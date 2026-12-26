// Centimetres, right-handed: +Y up, the wall faces +Z. One indexed draw per mesh.
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const unit = (a) => scale(a, 1 / (Math.hypot(...a) || 1));
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const tau = 2 * Math.PI;
export const material = {
  matte: 0,
  wood: 1,
  metal: 2,
  plaster: 3,
  fabric: 4,
  ceramic: 5,
  leaf: 6,
  tile: 7,
  darkWood: 8,
  paper: 9,
  light: 10,
  floor: 11,
  mirror: 12,
};
export const stride = 10;

const axes = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
const zero = [0, 0, 0];
const rgb = (n) => [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];

function rotate(point, [yaw = 0, pitch = 0, roll = 0]) {
  const [x, y, z] = point;
  const u = x * Math.cos(roll) - y * Math.sin(roll),
    v = x * Math.sin(roll) + y * Math.cos(roll);
  const a = v * Math.cos(pitch) - z * Math.sin(pitch),
    b = v * Math.sin(pitch) + z * Math.cos(pitch);
  return [u * Math.cos(yaw) + b * Math.sin(yaw), a, b * Math.cos(yaw) - u * Math.sin(yaw)];
}

export class Mesh {
  vertices = [];
  indices = [];
  footprints = [];
  origin = zero;
  axes = axes;

  vector([x, y, z]) {
    const [a, b, c] = this.axes;
    return [a[0] * x + b[0] * y + c[0] * z, a[1] * x + b[1] * y + c[1] * z, a[2] * x + b[2] * y + c[2] * z];
  }

  group(origin, angles, draw) {
    const base = this.origin,
      basis = this.axes;
    this.origin = add(base, this.vector(origin));
    this.axes = axes.map((axis) => this.vector(rotate(axis, angles)));
    draw();
    this.origin = base;
    this.axes = basis;
  }

  surface(columns, rows, color, type, sample) {
    const start = this.vertices.length / stride;
    const tint = rgb(color);
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= columns; i++) {
        const [p, n] = sample(i / columns, j / rows, i, j);
        const point = add(this.origin, this.vector(p));
        this.vertices.push(...point, ...this.vector(n), ...tint, type);
        if (!i || !j) continue;
        const d = start + j * (columns + 1) + i,
          c = d - 1,
          b = d - columns - 1,
          a = b - 1;
        this.indices.push(a, b, d, a, d, c);
      }
    }
  }

  // Rounded edges are actual faces so a thin front bevel catches light even at a grazing angle.
  box(center, size, color, radius = 0, type = 0) {
    const half = scale(size, 0.5);
    const r = Math.min(radius, ...half.map((x) => x * 0.999));
    const steps = r ? (r > 0.6 ? 7 : 3) : 1;
    const axisSamples = half.map((h) => {
      if (!r) return [-h, h];
      const edge = steps === 7 ? [h, h - r * 0.42, h - r * 0.75, h - r] : [h, h - r];
      return [...edge.map((x) => -x), ...edge.reverse()];
    });
    for (let axis = 0; axis < 3; axis++) {
      for (const sign of [-1, 1]) {
        const u = (axis + 1) % 3,
          v = (axis + 2) % 3;
        this.surface(steps, steps, color, type, (_, __, i, j) => {
          const p = [0, 0, 0];
          p[axis] = sign * half[axis];
          p[u] = axisSamples[u][i] * sign;
          p[v] = axisSamples[v][j];
          if (!r) return [add(center, p), scale(axes[axis], sign)];
          const core = p.map((x, k) => clamp(x, -half[k] + r, half[k] - r));
          const normal = unit(sub(p, core));
          return [add(center, add(core, scale(normal, r))), normal];
        });
      }
    }
  }

  ball(center, radii, color, type = 0, segments = 16) {
    this.surface(segments, segments / 2, color, type, (u, v) => {
      const a = u * tau,
        b = (v - 0.5) * Math.PI;
      const n = [Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)];
      return [
        add(
          center,
          n.map((x, i) => x * radii[i])
        ),
        unit(n.map((x, i) => x / radii[i])),
      ];
    });
  }

  // A revolved profile is a list of [height, radius] points, bottom to top.
  lathe(center, profile, color, type = 0, segments = 32) {
    this.surface(segments, profile.length - 1, color, type, (u, _, i, j) => {
      const [y, r] = profile[j];
      const [dy, dr] = sub2(profile[Math.min(profile.length - 1, j + 1)], profile[Math.max(0, j - 1)]);
      const s = Math.sin(tau * u),
        c = Math.cos(tau * u);
      return [add(center, [r * s, y, r * c]), unit([dy * s, -dr, dy * c])];
    });
  }

  rod(start, end, radius, color, type = 0, segments = 10) {
    const axis = unit(sub(end, start));
    const right = unit(cross(Math.abs(axis[1]) < 0.9 ? axes[1] : axes[0], axis));
    const front = cross(right, axis);
    // Keep distinct cap and side normals even at the same vertex position.
    for (let face = -1; face <= 1; face++)
      this.surface(segments, 1, color, type, (u, v) => {
        const n = add(scale(right, Math.sin(tau * u)), scale(front, Math.cos(tau * u)));
        const base = face === 0 ? (v ? end : start) : face === 1 ? end : start;
        const r = face === 0 ? radius : face === 1 ? (1 - v) * radius : v * radius;
        return [add(base, scale(n, r)), face ? scale(axis, face) : n];
      });
  }

  // Soft contact between a prop and its supporting surface. All values in centimetres.
  footprint(base, rx, rz = rx, round = true) {
    const position = add(this.origin, this.vector(base));
    this.footprints.push(...position, rx, rz, round ? 1 : 0);
  }

  finish() {
    return {
      vertices: new Float32Array(this.vertices),
      indices: new Uint32Array(this.indices),
      footprints: new Float32Array(this.footprints),
    };
  }
}

function sub2(a, b) {
  return [a[0] - b[0], a[1] - b[1]];
}
