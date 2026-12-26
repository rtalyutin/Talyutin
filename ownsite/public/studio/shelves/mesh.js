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
  screw: 13,
  socket: 14,
  joinery: 15,
  stoneware: 16,
  citrus: 17,
};
export const stride = 10;

const axes = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
const zero = [0, 0, 0];
const rgb = (n) => [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];

function reserve(buffer, needed) {
  if (needed <= buffer.length) return buffer;
  const grown = new buffer.constructor(Math.max(needed, buffer.length * 2));
  grown.set(buffer);
  return grown;
}

function distinct(v, a, b) {
  const i = a * stride,
    j = b * stride;
  return v[i] !== v[j] || v[i + 1] !== v[j + 1] || v[i + 2] !== v[j + 2];
}

function samples(segments, requested) {
  if (Array.isArray(requested)) return requested;
  const count = Math.min(segments, requested);
  return Array.from({ length: count + 1 }, (_, i) => Math.round((i * segments) / count));
}

function rotate(point, [yaw = 0, pitch = 0, roll = 0]) {
  const [x, y, z] = point;
  const u = x * Math.cos(roll) - y * Math.sin(roll),
    v = x * Math.sin(roll) + y * Math.cos(roll);
  const a = v * Math.cos(pitch) - z * Math.sin(pitch),
    b = v * Math.sin(pitch) + z * Math.cos(pitch);
  return [u * Math.cos(yaw) + b * Math.sin(yaw), a, b * Math.cos(yaw) - u * Math.sin(yaw)];
}

export class Mesh {
  vertices = new Float32Array(2048 * stride);
  indices = new Uint32Array(8192);
  cursor = 0;
  count = 0;
  motion = [];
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

  surface(columns, rows, color, type, sample, coarseX = 8, coarseY = 5) {
    const start = this.cursor / stride;
    const [red, green, blue] = rgb(color);
    // Reserve by patch. Avoid a growable JS array and temporary spread arguments
    // for every vertex when changing interiors or rebuilding a set of two.
    const v = (this.vertices = reserve(this.vertices, this.cursor + (columns + 1) * (rows + 1) * stride));
    const t = (this.indices = reserve(this.indices, this.count + columns * rows * 6));
    const local = this.axes === axes;
    let k = this.cursor,
      p = this.count;
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= columns; i++) {
        const [pos, n] = sample(i / columns, j / rows, i, j);
        const point = local ? pos : this.vector(pos),
          normal = local ? n : this.vector(n);
        v[k++] = point[0] + this.origin[0];
        v[k++] = point[1] + this.origin[1];
        v[k++] = point[2] + this.origin[2];
        v[k++] = normal[0];
        v[k++] = normal[1];
        v[k++] = normal[2];
        v[k++] = red;
        v[k++] = green;
        v[k++] = blue;
        v[k++] = type;
        if (!i || !j) continue;
        const d = start + j * (columns + 1) + i,
          c = d - 1,
          b = d - columns - 1,
          a = b - 1;
        // A cap or pole converges on a point and needs only one triangle.
        if (j !== 1 || distinct(v, a, b)) {
          t[p++] = a;
          t[p++] = b;
          t[p++] = d;
        }
        if (j !== rows || distinct(v, c, d)) {
          t[p++] = a;
          t[p++] = d;
          t[p++] = c;
        }
      }
    }
    this.cursor = k;
    this.count = p;

    // During a gesture reuse the same vertex buffer and boundary vertices,
    // spanning several interior samples per triangle. No second mesh build.
    if (!coarseX) return;
    const xs = samples(columns, coarseX),
      ys = samples(rows, coarseY);
    for (let j = 1; j < ys.length; j++) {
      const top = start + ys[j - 1] * (columns + 1),
        bottom = start + ys[j] * (columns + 1);
      for (let i = 1; i < xs.length; i++) {
        const a = top + xs[i - 1],
          b = top + xs[i],
          c = bottom + xs[i - 1],
          d = bottom + xs[i];
        if (j !== 1 || distinct(v, a, b)) this.motion.push(a, b, d);
        if (j !== ys.length - 1 || distinct(v, c, d)) this.motion.push(a, d, c);
      }
    }
  }

  // Rounded edges are actual faces so a thin front bevel catches light even at a grazing angle.
  box(center, size, color, radius = 0, type = 0, bevel = radius > 0.6 ? 4 : 2) {
    const half = scale(size, 0.5);
    const r = Math.min(radius, ...half.map((x) => x * 0.999));
    const steps = r ? bevel * 2 + 1 : 1;
    const edges = r ? [0, bevel, bevel + 1, steps] : [0, 1];
    const axisSamples = half.map((h) => {
      if (!r) return [-h, h];
      // Uniform angles around the fillet, with a single quad across each flat span.
      const edge = Array.from(
        { length: bevel + 1 },
        (_, i) => h - r + r * Math.tan(((1 - i / bevel) * Math.PI) / 4)
      );
      return [...edge.map((x) => -x), ...edge.reverse()];
    });
    for (let axis = 0; axis < 3; axis++) {
      for (const sign of [-1, 1]) {
        const u = (axis + 1) % 3,
          v = (axis + 2) % 3;
        this.surface(
          steps,
          steps,
          color,
          type,
          (_, __, i, j) => {
            const p = [0, 0, 0];
            p[axis] = sign * half[axis];
            p[u] = axisSamples[u][i] * sign;
            p[v] = axisSamples[v][j];
            if (!r) return [add(center, p), scale(axes[axis], sign)];
            const core = p.map((x, k) => clamp(x, -half[k] + r, half[k] - r));
            const normal = unit(sub(p, core));
            return [add(center, add(core, scale(normal, r))), normal];
          },
          edges,
          edges
        );
      }
    }
  }

  ball(center, radii, color, type = 0, segments = 32) {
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

  // The optional third ordinate controls the relief of ribs on thrown pottery.
  lathe(center, profile, color, type = 0, segments = 48, ribs = 0) {
    this.surface(
      segments,
      profile.length - 1,
      color,
      type,
      (u, _, i, j) => {
        const [y, radius, relief = 0] = profile[j];
        const a = profile[Math.max(0, j - 1)],
          b = profile[Math.min(profile.length - 1, j + 1)];
        const t = tau * u;
        const wave = Math.cos(ribs * t);
        const r = radius + relief * wave;
        const slope = r ? (-relief * ribs * Math.sin(t * ribs)) / r : 0;
        const dy = b[0] - a[0],
          dr = b[1] - a[1] + ((b[2] || 0) - (a[2] || 0)) * wave;
        const s = Math.sin(t),
          c = Math.cos(t);
        return [add(center, [r * s, y, r * c]), unit([dy * (s - slope * c), -dr, dy * (c + slope * s)])];
      },
      ribs || 16,
      Math.min(profile.length - 1, 15)
    );
  }

  rod(start, end, radius, color, type = 0, segments = 20) {
    const axis = unit(sub(end, start));
    const right = unit(cross(Math.abs(axis[1]) < 0.9 ? axes[1] : axes[0], axis));
    const front = cross(right, axis);
    // Keep distinct cap and side normals even at the same vertex position.
    for (let face = -1; face <= 1; face++)
      this.surface(
        segments,
        1,
        color,
        type,
        (u, v) => {
          const n = add(scale(right, Math.sin(tau * u)), scale(front, Math.cos(tau * u)));
          const base = face === 0 ? (v ? end : start) : face === 1 ? end : start;
          const r = face === 0 ? radius : face === 1 ? (1 - v) * radius : v * radius;
          return [add(base, scale(n, r)), face ? scale(axis, face) : n];
        },
        radius < 0.26 ? 4 : radius > 8 ? 36 : 12
      );
  }

  // Soft contact between a prop and its supporting surface. All values in centimetres.
  footprint(base, rx, rz = rx, round = true) {
    const position = add(this.origin, this.vector(base));
    this.footprints.push(...position, rx, rz, round ? 1 : 0);
  }

  finish() {
    return {
      vertices: this.vertices.slice(0, this.cursor),
      indices: this.indices.slice(0, this.count),
      motion: new Uint32Array(this.motion),
      footprints: new Float32Array(this.footprints),
    };
  }
}
