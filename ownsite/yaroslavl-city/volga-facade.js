import { arsenal, span } from '../yaroslavl-walk/src/strelka/crossing.ts';
import size from '../yaroslavl-walk/src/strelka/dimensions.json' with { type: 'json' };
import { Mesh, paint } from './wall-models.js';

const x = arsenal.width / 2,
  y = arsenal.depth / 2;
const peak = size['T25.04'];
const eaves = peak - (y + 0.42) * Math.tan((size['T25.03'] * Math.PI) / 180);
const lime = paint(0xeee9da, 3),
  trim = paint(0xfff9ea, 3),
  stone = paint(0xc9beac, 3);
const iron = paint(0x323535, 9),
  oak = paint(0x553b2d, 6),
  glass = paint(0x384950, 0);
const signs = [-1, 1];

// The upper part of each elevation leans out over the third-storey windows.
// Work in horizontal distance on the elevation, height and outward relief.
const wall =
  (a, b) =>
  (u, z, d = 0) => [a * (x + d) - b * u, b * (y + d) + a * u, z];
const panel = (p, l, r, z, Z, d) => [p(l, z, d), p(r, z, d), p(r, Z, d), p(l, Z, d)];

function windowFrame(m, p, u, z, width, h, d, frame, bars) {
  const l = u - width / 2,
    r = u + width / 2;
  const front = panel(p, l, r, z, z + h, d);
  const pane = panel(p, l + 0.08, r - 0.08, z + 0.07, z + h - 0.07, d - 0.22);
  m.sides(stone, front, pane);
  m.face(glass, pane);
  m.face(frame, panel(p, u - 0.034, u + 0.034, z, z + h, d - 0.195));
  for (const k of [0.31, 0.67]) m.face(frame, panel(p, l, r, z + h * k, z + h * k + 0.052, d - 0.18));
  if (bars)
    for (let i = -2; i <= 2; i++) {
      const t = u + i * 0.18;
      m.face(iron, panel(p, t - 0.013, t + 0.013, z, z + h, d - 0.12));
    }
}

function crown(m, p, half, frame) {
  const strip = (a, b) =>
    m.solid(lime, panel(p, a, b, 10.36, 12.41, -0.32), panel(p, a, b, 10.36, 12.41, 0.11));
  let left = -half;
  for (const u of [-4.56, 0, 4.56]) {
    strip(left, u - 0.57);
    windowFrame(m, p, u, 10.36, 1.14, 2.05, 0.11, frame, false);
    left = u + 0.57;
  }
  strip(left, half);
  // The seven surviving blind arches and the tapered masonry below them
  // are particularly visible in the 1972 and 2007 views from the bank.
  for (let i = -3; i <= 3; i++) {
    const u = 1.86 * i;
    // The middle arch sits over the window rather than a corbel.
    if (i !== 0)
      m.solid(trim, panel(p, u - 0.11, u + 0.11, 10.42, 12.46, 0.1), [
        p(u - 0.11, 10.42, 0.12),
        p(u + 0.11, 10.42, 0.12),
        p(u + 0.11, 12.46, 0.32),
        p(u - 0.11, 12.46, 0.32),
      ]);
    const arc = (j, r, d) =>
      p(u - r * Math.cos((j * Math.PI) / 8), 12.46 + r * Math.sin((j * Math.PI) / 8), d);
    for (let j = 0; j < 8; j++) {
      m.face(trim, [arc(j, 0.19, 0.31), arc(j + 1, 0.19, 0.31), arc(j + 1, 0.32, 0.31), arc(j, 0.32, 0.31)]);
      m.face(stone, [arc(j, 0.19, 0.15), arc(j + 1, 0.19, 0.15), arc(j + 1, 0.19, 0.31), arc(j, 0.19, 0.31)]);
      m.face(lime, [arc(j, 0.32, 0.31), arc(j + 1, 0.32, 0.31), arc(j + 1, 0.32, 0.15), arc(j, 0.32, 0.15)]);
    }
  }
}

function elevation(m, nx, ny, year) {
  const p = wall(nx, ny),
    half = ny ? x : y;
  const old = year < 1972;
  const field = old
    ? paint(0xcfc2ad, 3)
    : year < 1982
      ? paint(0xdcdad0, 3)
      : year < 2007
        ? paint(0xd48f6d, 3)
        : lime;
  const frame = year < 1982 ? oak : year < 2007 ? stone : oak;
  const strip = (c, a, b, z, Z, d = 0) => m.solid(c, panel(p, a, b, z, Z, -0.32), panel(p, a, b, z, Z, d));
  let left = -half;
  for (const u of [-4.56, 0, 4.56]) {
    const l = u - 1.77,
      r = u + 1.77;
    strip(lime, left, l, -6, 10.36, 0.1);
    left = r;
    strip(old ? paint(0x938577, 3) : field, l, r, -6, 2.26);
    const upperDoor = nx === -1 && u === 0;
    if (nx === 1 && year >= 2012) {
      const w = u === 0 ? 0.68 : 0.53;
      strip(field, l, r, 2.26, 4.13);
      strip(field, l, u - w, 4.13, 5.55);
      strip(field, u + w, r, 4.13, 5.55);
      windowFrame(m, p, u, 4.13, w * 2, 1.42, 0, frame, false);
    } else strip(field, l, r, 2.26, 5.55);
    if (upperDoor) strip(field, l, r, 5.55, 10.36);
    else {
      strip(field, l, r, 5.55, 6.83);
      strip(field, l, u - 0.57, 6.83, 8.85);
      strip(field, u + 0.57, r, 6.83, 8.85);
      strip(field, l, r, 8.85, 10.36);
      windowFrame(m, p, u, 6.83, 1.14, 2.02, 0, frame, year < 2007);
    }
    for (const z of [9.97, 10.12]) strip(trim, l, r, z, z + 0.08, 0.066);
  }
  strip(lime, left, half, -6, 10.36, 0.1);
  crown(m, p, half, frame);
  strip(lime, -half - 0.11, half + 0.11, 12.41, eaves, 0.15);
}

function roof(m, year) {
  const c = year < 1982 ? paint(0x707760, 2) : year < 2007 ? paint(0x556251, 2) : paint(0x4c5556, 2);
  for (const [z, h, d, t] of [
    [5.55, 0.14, 0.15, trim],
    [10.23, 0.13, 0.16, trim],
    [12.41, 0.075, 0.22, trim],
    [eaves - 0.63, 0.14, 0.21, trim],
    [eaves - 0.49, 0.25, 0.3, lime],
    [eaves - 0.24, 0.16, 0.37, trim],
    [eaves - 0.08, 0.08, 0.42, iron],
  ]) {
    m.box(t, -x - d, x + d, -y - d, y + d, z, z + h);
  }
  const corners = (z) => [
    [-x - 0.42, -y - 0.42, z],
    [x + 0.42, -y - 0.42, z],
    [x + 0.42, y + 0.42, z],
    [-x - 0.42, y + 0.42, z],
  ];
  m.sides(c, corners(eaves), [[0, 0, peak]]);
  for (const s of signs)
    for (const t of signs) {
      const u = s * (x + 0.043),
        v = t * (y + 0.043);
      m.box(iron, u - 0.057, u + 0.057, v - 0.057, v + 0.057, -0.2, eaves - 0.08);
    }
  m.box(stone, -4.76, -4.34, -3.53, -3.08, 15.87, 17.29);
  m.box(iron, -4.81, -4.29, -3.56, -3.05, 17.29, 17.4);
  if (year >= 1982) return;
  m.box(iron, -1.11, 1.11, -1.11, 1.11, 17.42, 17.82);
  for (const s of signs) {
    m.box(iron, -1.13, 1.13, s * 1.08 - 0.04, s * 1.08 + 0.04, 18.48, 18.55);
    m.box(iron, s * 1.08 - 0.04, s * 1.08 + 0.04, -1.13, 1.13, 18.48, 18.55);
    for (let i = -4; i <= 4; i++) {
      const d = i * 0.27;
      m.box(iron, d - 0.021, d + 0.021, s * 1.08 - 0.021, s * 1.08 + 0.021, 17.8, 18.5);
      if (Math.abs(i) < 4) m.box(iron, s * 1.08 - 0.021, s * 1.08 + 0.021, d - 0.021, d + 0.021, 17.8, 18.5);
    }
  }
  m.hip(iron, 0.064, 17.81, 0.031, 21.04);
}

function canopy(m) {
  const p = wall(-1, 0);
  const z = span.top - arsenal.base + 2.49;
  const roof = (d) => [p(-1.48, z, d), p(1.48, z, d), p(0, z + 0.31, d)];
  m.solid(iron, roof(-0.1), roof(1.64));
  for (const s of signs) {
    const u = 1.27 * s;
    const bracket = (d) => [
      p(u - 0.026, z - 0.09, d),
      p(u + 0.026, z - 0.09, d),
      p(u + 0.026, z - 0.025, d),
      p(u - 0.026, z - 0.025, d),
    ];
    m.solid(iron, bracket(0), bracket(1.52));
    // Spiral forged brackets, seen in profile from the promenade.
    const curl = (i, r) => {
      const a = (i * Math.PI) / 12;
      const radius = 0.49 - 0.008 * i + r;
      return p(u, z - 0.53 + radius * Math.cos(a), 0.58 + radius * Math.sin(a));
    };
    for (let i = 0; i < 42; i++) m.face(iron, [curl(i, 0), curl(i + 1, 0), curl(i + 1, 0.04), curl(i, 0.04)]);
    m.face(iron, [p(u, z - 1.08, 0), p(u, z - 1.02, 0), p(u, z - 0.07, 1.52), p(u, z - 0.09, 1.44)]);
  }
}

// The earlier arsenal uses the same canopy, retaining its own upper door.
export function upperCanopy() {
  const m = new Mesh();
  canopy(m);
  return m.finish();
}

function bridgeDoor(m) {
  const p = wall(-1, 0),
    z = span.top - arsenal.base;
  m.solid(stone, panel(p, -0.98, 0.98, z, z + 2.48, 0), panel(p, -0.98, 0.98, z, z + 2.48, 0.14));
  m.face(oak, panel(p, -0.85, 0.85, z, z + 2.37, 0.15));
  m.face(iron, panel(p, -0.024, 0.024, z, z + 2.37, 0.173));
  for (const s of signs) {
    const u = 0.42 * s;
    for (const h of [0.21, 1.33])
      m.face(paint(0x483026, 6), panel(p, u - 0.32, u + 0.32, z + h, z + h + 0.86, 0.17));
    m.face(iron, panel(p, s * 0.095 - 0.026, s * 0.095 + 0.026, z + 0.98, z + 1.23, 0.2));
  }
  canopy(m);
}

function riverDoor(m) {
  // The river photographs show a narrow terrace across the facade with
  // turf below it. The length of the canopy sets a lower bound on its depth.
  const edge = x + 3.08;
  m.box(stone, x, edge, -y, y, -0.84, -0.06);
  for (let i = -7; i < 7; i++)
    m.box(trim, x, edge, (i * y) / 7 + 0.012, ((i + 1) * y) / 7 - 0.012, -0.06, 0.018);
  m.box(stone, edge, edge + 0.25, -y, y, -0.83, -0.156);

  const p = wall(1, 0);
  const frame = (u, z, Z, r, d, c) =>
    m.solid(c, panel(p, u - r, u + r, z, Z, 0.023), panel(p, u - r, u + r, z, Z, d));
  // The semicircular fanlight and the shallower metal canopy are separate.
  const arch = (i, d, k = 0) => {
    const a = (i / 18 - 0.5) * Math.PI * 0.67;
    return p((2.61 + k) * Math.sin(a), 1.25 + (2.61 + k) * Math.cos(a), d);
  };
  for (let i = 0; i < 18; i++) {
    const a = arch(i, 0.14),
      b = arch(i + 1, 0.14);
    m.face(glass, [[a[0], a[1], -0.1], [b[0], b[1], -0.1], b, a]);
    const section = (j) => [arch(j, 0, 0.03), arch(j, 2.32, 0.03), arch(j, 2.32, 0.13), arch(j, 0, 0.13)];
    m.solid(i % 2 ? iron : paint(0x535754, 9), section(i), section(i + 1));
  }
  for (const s of signs) {
    frame(s * 0.72, -0.1, 3.79, 0.084, 0.19, trim);
    frame(s * 2.23, -0.1, 2.64, 0.07, 0.19, oak);
    m.box(iron, x + 2.16, x + 2.29, s * 2.29 - 0.058, s * 2.29 + 0.058, -0.1, 2.64);
  }
  m.face(oak, panel(p, -2.16, 2.16, 2.15, 2.28, 0.17));
  m.face(oak, panel(p, -0.045, 0.045, -0.1, 2.15, 0.18));
}

// The dates refer to surviving photographs rather than contracts for paint.
export function riverFacade(year) {
  const m = new Mesh();
  m.box(lime, -x + 0.32, x - 0.32, -y + 0.32, y - 0.32, -6, eaves);
  for (const s of signs) {
    elevation(m, s, 0, year);
    elevation(m, 0, s, year);
  }
  roof(m, year);
  bridgeDoor(m);
  if (year >= 2012) riverDoor(m);
  return m.finish();
}
