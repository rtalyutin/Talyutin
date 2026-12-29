import { Mesh, shade, surface, type Vec } from './geometry.ts';

const heel: Vec = [0.157, 0.19, 0.075];
const leaf: Vec = [0.343, 0.415, 0.176];
const straw: Vec = [0.644, 0.561, 0.307];
const bark: Vec = [0.245, 0.175, 0.113];

export function bunch(detail: boolean, seedHead = false) {
  const m = new Mesh();
  // Splayed blades with straight narrow tips and arched, wider outer
  // leaves. Root and tip pigments are interpolated along each blade.
  for (let i = 0; i < (detail ? 11 : 5); i++) {
    const phi = i * 2.39996,
      u = Math.cos(phi),
      v = Math.sin(phi);
    const reach = 0.17 + 0.072 * (i % 6),
      high = 1.04 - 0.105 * (i % 5);
    const width = (i % 3 === 0 ? 0.034 : 0.02) * (detail ? 1 : 1.66);
    const p = (r: number, z: number, w: number): Vec => [u * r - v * w, v * r + u * w, z];
    const a = p(0.025, -0.056, -width),
      b = p(0.025, -0.056, width);
    const top = p(reach, high, 0);
    const tip = shade(i % 7 === 5 ? straw : leaf, 1 + (i % 4) * 0.105);
    if (!detail) {
      m.triangle(a, b, top, heel, surface.blade, tip);
      continue;
    }
    const bend = high * (i % 3 === 0 ? 0.74 : 0.55),
      w = 0.77 * width;
    const c = p(reach * 0.35, bend, w),
      d = p(reach * 0.35, bend, -w);
    const mid = shade(tip, 0.8);
    m.triangle(a, b, c, heel, surface.blade, mid);
    m.triangle(c, d, a, mid, surface.blade, heel);
    m.triangle(d, c, top, mid, surface.blade, tip);
    // Two smaller tillers share this root zone. Stagger the shoots and
    // heights to keep individual tufts from reading as repeated starbursts.
    for (const sign of [-1, 1]) {
      const side = sign * 0.238 + 0.056 * Math.sin(i * 12);
      const start: Vec = [side, -0.26, 0.0];
      const end: Vec = [side, 0.27, 0];
      const base = sign < 0 ? start : end;
      m.triangle(
        [base[0] + u * width, base[1] + v * width, -0.04],
        [base[0] - u * width, base[1] - v * width, -0.04],
        [base[0] - v * 0.31, base[1] + u * 0.24, high * (0.39 + 0.22 * (i % 3))],
        heel,
        surface.blade,
        shade(tip, 0.93)
      );
    }
  }
  if (seedHead) {
    for (const s of [-1, 1]) {
      const a: Vec = [s * 0.17, 0.07, 1.12],
        b: Vec = [s * 0.22, 0.086, 1.34];
      m.triangle([-0.014, 0, 0], [0.014, 0, 0], a, heel, surface.blade, straw);
      m.triangle([a[0] - 0.025, 0.07, 1.07], [a[0] + 0.025, 0.07, 1.07], b, straw, surface.blade);
      m.triangle([a[0], 0.05, 1.08], [a[0], 0.1, 1.08], b, straw, surface.blade);
    }
  }
  return m;
}

export function rosette() {
  const m = new Mesh();
  for (let i = 0; i < 6; i++) {
    const s = Math.sin(2.4 * i),
      c = Math.cos(2.4 * i),
      r = 0.56 + 0.12 * (i % 4);
    const a: Vec = [0, 0, -0.08],
      b: Vec = [0.6 * r * c, 0.6 * r * s, 0.49],
      tip: Vec = [r * c, r * s, 0.38 + i * 0.095];
    for (const sign of [-1, 1]) {
      const edge: Vec = [b[0] + 0.138 * s * sign, b[1] - 0.138 * c * sign, 0.56];
      m.triangle(a, edge, b, heel, surface.blade, leaf);
      m.triangle(edge, tip, b, [0.323, 0.43, 0.183], surface.blade, leaf);
    }
  }
  return m;
}
export function fallenLeaf() {
  const m = new Mesh(),
    tone: Vec = [0.53, 0.357, 0.159];
  const a: Vec = [-0.55, 0, 0.085],
    b: Vec = [-0.14, 0, 0.056],
    tip: Vec = [0.47, 0.05, 0.164];
  for (const sign of [-1, 1]) {
    const edge: Vec = [-0.093, sign * 0.236, 0.118 + sign * 0.044];
    m.triangle(a, b, edge, bark, surface.matte, tone);
    m.triangle(b, edge, tip, tone, surface.matte, shade(tone, 0.76));
  }
  m.triangle([-0.734, 0, 0], [-0.43, -0.03, 0.099], [-0.43, 0.03, 0.099], bark);
  return m;
}
export function twig() {
  const m = new Mesh();
  m.tube([-0.56, 0, 0.015], [0.09, 0, 0.027], 0.037, 0.021, bark, surface.wood, 4);
  m.tube([0.09, 0, 0.027], [0.48, 0.088, 0.015], 0.021, 0.009, bark, surface.wood, 4);
  m.tube([0.07, 0, 0.024], [0.27, -0.11, 0.018], 0.02, 0.007, bark, surface.wood, 4);
  return m;
}
export function root() {
  const m = new Mesh();
  // A fluted flare narrows into a partly buried spur. Give neighbouring
  // cross-sections common vertices so soil never shows between tube ends.
  const ridge: Vec = [0.354, 0.274, 0.197];
  const rings = [
    [0, 0, 0.117, 0.164, 0.174],
    [0.157, 0.017, 0.024, 0.121, 0.136],
    [0.32, 0.046, -0.016, 0.087, 0.09],
    [0.43, 0.017, -0.014, 0.078, 0.073],
    [0.586, -0.056, -0.027, 0.058, 0.044],
    [0.745, -0.047, -0.019, 0.044, 0.048],
    [0.858, 0.008, -0.022, 0.032, 0.029],
    [1, 0.025, -0.046, 0.018, 0.019],
  ].map(([x, y, z, wide, high]) =>
    Array.from({ length: 7 }, (_, i): Vec => {
      const angle = (Math.PI * i) / 6;
      return [x, y - wide * Math.cos(angle), z + high * Math.sin(angle)];
    })
  );
  for (let i = 1; i < rings.length; i++)
    for (let j = 1; j < rings[i].length; j++) {
      const a = rings[i - 1],
        b = rings[i];
      m.quad(
        a[j - 1],
        b[j - 1],
        b[j],
        a[j],
        shade(ridge, 0.83 + 0.17 * Math.sin(j * 1.95 + i * 0.48)),
        surface.wood
      );
    }
  m.tube([0.36, 0.017, -0.012], [0.564, 0.138, -0.02], 0.053, 0.032, ridge, surface.wood, 6);
  m.tube([0.55, 0.13, -0.02], [0.7, 0.215, -0.04], 0.035, 0.013, ridge, surface.wood, 6);
  return m;
}
export function gravel() {
  const m = new Mesh();
  const colour: Vec = [0.487, 0.436, 0.371];
  const at = (i: number, top: boolean): Vec => {
    const j = i % 6,
      angle = (Math.PI * j) / 3,
      r = top ? 0.331 : 0.524;
    return [
      Math.cos(angle) * r + (top ? 0.06 : 0),
      Math.sin(angle) * r,
      top ? 0.159 + 0.063 * (j % 3) : -0.16,
    ];
  };
  for (let i = 0; i < 6; i++) {
    const a = at(i, false),
      b = at(i + 1, false),
      c = at(i + 1, true),
      d = at(i, true);
    const upper = shade(colour, 0.92 + 0.09 * (i % 3));
    m.triangle(a, b, c, shade(colour, 0.48), surface.matte, upper);
    m.triangle(c, d, a, upper, surface.matte, shade(colour, 0.48));
    m.triangle(d, c, [0.06, 0, 0.294], upper);
  }
  return m;
}
