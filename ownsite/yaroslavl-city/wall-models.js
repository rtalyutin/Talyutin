import { leontyChurch } from './wall-chapel.js';

// Nominal dimensions of the reconstruction modules, in metres. The caller fits
// each bay to the dated plan. X follows the wall, -Y faces out and Z is up.
const footing = -1.6;
const sides = [-1, 1];

// sRGB and the material numbers consumed by the city shader.
export function paint(rgb, material) {
  return (rgb >>> 16) | (rgb & 0xff00) | ((rgb & 255) << 16) | (material << 24);
}

const oak = paint(0x584334, 6);
const beam = paint(0x735138, 6);
const pine = paint(0x936e4e, 6);
const boards = paint(0xa08561, 6);
const grain = [0x896848, 0x997756, 0x926b4b, 0x805f45, 0x946f4e].map((c) => paint(c, 6));
const earth = paint(0x948456, 0);
const shake = paint(0x675547, 2);
const shingle = paint(0x796959, 2);
const lime = paint(0xebe6d6, 3);
const trim = paint(0xf6efda, 3);
const render = paint(0xc9beaa, 3);
const plinth = paint(0xb7ae9c, 3);
const copper = paint(0x415e54, 2);
const tin = paint(0x656e6e, 9);
const iron = paint(0x434644, 9);
const recess = paint(0x30271f, 0);
const roofBoards = [0x877460, 0x806d59, 0x7d6956, 0x897561, 0x806d59, 0x82705e, 0x7c6958].map((c) =>
  paint(c, 2)
);

export class Mesh {
  vertices = [];

  // The points of each convex face run counterclockwise as seen from outside.
  face(color, points) {
    for (let i = 2; i < points.length; i++) {
      this.vertices.push(...points[0], color, ...points[i - 1], color, ...points[i], color);
    }
  }

  // Parallel sections form a prism or a taper. A single apex closes a spire.
  sides(color, base, crown) {
    for (let i = 0; i < base.length; i++) {
      const j = (i + 1) % base.length;
      if (crown.length === 1) this.face(color, [base[i], base[j], crown[0]]);
      else this.face(color, [base[i], base[j], crown[j], crown[i]]);
    }
  }

  solid(color, base, crown, cap = color) {
    this.face(color, base.slice().reverse());
    this.sides(color, base, crown);
    this.face(cap, crown);
  }

  box(color, x, X, y, Y, z, Z, cap = color) {
    const ring = (h) => [
      [x, y, h],
      [X, y, h],
      [X, Y, h],
      [x, Y, h],
    ];
    this.solid(color, ring(z), ring(Z), cap);
  }

  hip(color, half, z, topHalf, top) {
    const ring = (r, h) =>
      r
        ? [
            [-r, -r, h],
            [r, -r, h],
            [r, r, h],
            [-r, r, h],
          ]
        : [[0, 0, h]];
    this.solid(color, ring(half, z), ring(topHalf, top));
  }

  gable(color, y, half, eave, ridge) {
    const section = (x) => [
      [x, y - half, eave],
      [x, y + half, eave],
      [x, y, ridge],
    ];
    this.solid(color, section(-4), section(4));
  }

  finish() {
    const data = new Float32Array(this.vertices);
    const colors = new Uint32Array(data.buffer);
    let top = -Infinity,
      bottom = Infinity,
      radius = 0;
    for (let i = 0; i < data.length; i += 4) {
      colors[i + 3] = this.vertices[i + 3];
      top = Math.max(top, data[i + 2]);
      bottom = Math.min(bottom, data[i + 2]);
      radius = Math.max(radius, Math.hypot(data[i], data[i + 1], data[i + 2]));
    }
    return { data, top, bottom, radius };
  }
}

// Half-round faces share their joints with the solid core. The two bevels
// catch grazing light without modelling the buried half of each log.
function courses(m, start, end, half, z, top, rows) {
  const pitch = (top - z) / rows;
  for (let i = 0; i < rows; i++) {
    const low = z + pitch * i,
      high = low + pitch;
    const ring = (x) => [
      [x, -half, low],
      [x, half, low],
      [x, half + 0.07, low + pitch / 2],
      [x, half, high],
      [x, -half, high],
      [x, -half - 0.07, low + pitch / 2],
    ];
    const a = ring(start),
      b = ring(end),
      color = grain[i % grain.length];
    m.face(color, a.slice().reverse());
    m.face(color, b);
    // Stacked courses have no exposed horizontal faces at their joints.
    for (let j = 0; j < 6; j++) {
      if ((j === 0 && i > 0) || (j === 3 && i < rows - 1)) continue;
      const next = (j + 1) % 6;
      m.face(color, [a[j], a[next], b[next], b[j]]);
    }
  }
}

function palisade(m, coarse, y, bottom, top) {
  if (coarse) {
    m.box(pine, -4, 4, y - 0.18, y + 0.18, bottom, top - 0.4);
    m.gable(boards, y, 0.18, top - 0.4, top);
    return;
  }
  const count = 24;
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) * 8) / count - 4;
    const tip = top - [0.07, 0.13, 0, 0.03, 0.09, 0.02, 0.12][i % 7];
    const ring = (h) => [
      [x - 4 / count, y - 0.09, h],
      [x, y - 0.18, h],
      [x + 4 / count, y - 0.09, h],
      [x + 4 / count, y + 0.09, h],
      [x, y + 0.18, h],
      [x - 4 / count, y + 0.09, h],
    ];
    const neck = ring(tip - 0.43);
    const base = ring(bottom);
    const color = grain[i % grain.length];
    m.face(color, base.slice().reverse());
    m.sides(color, base, neck);
    m.sides(boards, neck, [[x, y, tip]]);
  }
  m.box(beam, -4, 4, y + 0.13, y + 0.33, top - 0.96, top - 0.76);
}

function earlyWall(m, coarse) {
  // Earth fill sits between two log faces and transverse ties.
  if (coarse) m.box(pine, -4, 4, -1.6, 1.6, footing, 1.63, earth);
  else {
    m.box(beam, -4, 4, -1.53, 1.53, footing, -0.2);
    courses(m, -4, 4, 1.53, -0.2, 1.6, 7);
    m.box(earth, -4, 4, -1.32, 1.32, 1.57, 1.63);
    for (const x of [-3.8, 0, 3.8]) m.box(beam, x - 0.11, x + 0.11, -1.58, 1.58, 1.5, 1.71);
  }
  palisade(m, coarse, -1.22, 1.47, 4);
}

function timberWall(m, coarse) {
  palisade(m, coarse, -1.02, footing, 4.2);
  m.box(boards, -4, 4, -0.94, 1.2, 1.42, 1.68);
  for (const x of coarse ? [-2, 2] : [-3, -1, 1, 3]) {
    m.box(beam, x - 0.14, x + 0.14, 0.78, 1.06, footing, 1.45);
    if (!coarse) m.box(oak, x - 0.11, x + 0.11, -0.98, 1.17, 1.19, 1.44);
  }
  if (!coarse) {
    m.box(beam, -4, 4, -0.9, -0.7, 0.49, 0.68);
    for (const y of [-0.48, -0.02, 0.44, 0.9]) m.box(beam, -4, 4, y, y + 0.03, 1.67, 1.69);
  }
}

function remnant(m, coarse) {
  m.box(beam, -4, 4, -1.2, -0.87, footing, 0.32);
  for (const [x, top] of [
    [-3.1, 0.86],
    [-1.8, 0.52],
    [0.6, 1.1],
    [3, 0.65],
  ]) {
    m.box(oak, x - 0.16, x + 0.16, 0.88, 1.2, footing, top, boards);
    if (!coarse) {
      m.box(pine, x - 0.26, x + 0.1, -1.17, -0.83, 0.23, top * 0.83, boards);
      m.box(beam, x - 0.06, x + 0.22, -1.18, -0.9, 0.27, top, boards);
    }
  }
}

// The bridge axis is 0.962 m off the centre of bay 14574. After fitting
// this 8 m module to 9.014 m, the two log cheeks meet the adjoining bays
// without shifting the wall. The covered walk continues over the opening.
function frolJambs(m, coarse) {
  const centre = 0.854;
  for (const sign of sides) {
    const jamb = centre + sign * 2.32;
    const left = sign < 0 ? -4 : jamb;
    const right = sign < 0 ? jamb : 4;
    if (coarse) {
      m.box(pine, left, right, -1.33, 1.33, footing, 3.38);
      continue;
    }
    m.box(beam, left, right, -1.26, 1.26, footing, -0.1);
    courses(m, left, right, 1.26, -0.1, 3.38, 13);

    // Uprights, two knee braces and the open leaf against the reveal.
    const post = jamb + sign * 0.15;
    for (const side of sides) {
      const y = side * 1.33;
      m.box(oak, post - 0.15, post + 0.15, y - 0.22, y + 0.22, -0.24, 3.38);
      const brace = (v) => {
        const points = [
          [jamb, v, 2.52],
          [jamb - sign * 0.76, v, 3.35],
          [jamb - sign * 0.45, v, 3.35],
          [jamb, v, 2.86],
        ];
        return sign > 0 ? points : points.reverse();
      };
      m.solid(beam, brace(y - 0.11), brace(y + 0.11));
    }
    const leaf = jamb - sign * 0.02;
    for (let i = 0; i < 10; i++) {
      const y = -1.11 + 0.23 * i;
      m.box(grain[i % grain.length], leaf - 0.035, leaf + 0.035, y, y + 0.225, 0.12, 3.23);
    }
    for (const z of [0.57, 2.68]) m.box(iron, leaf - 0.06, leaf + 0.06, -1.14, 0.94, z, z + 0.09);
  }
  if (!coarse) {
    for (const y of [-1.42, 1.42]) m.box(beam, centre - 2.85, centre + 2.85, y - 0.18, y + 0.18, 3.16, 3.47);
  }
}

function logWall(m, coarse, passage) {
  if (passage) frolJambs(m, coarse);
  else if (coarse) m.box(pine, -4, 4, -1.33, 1.33, footing, 3.38);
  else {
    m.box(beam, -4, 4, -1.26, 1.26, footing, -0.1);
    courses(m, -4, 4, 1.26, -0.1, 3.38, 13);
    for (const x of [-3.8, 0, 3.8]) m.box(beam, x - 0.13, x + 0.13, -1.48, 1.48, -0.12, 3.42);
  }
  m.box(oak, -4, 4, -1.56, 1.56, 3.35, 3.61);
  m.box(pine, -4, 4, -1.48, -1.17, 3.6, 5.34);
  m.box(beam, -4, 4, 1.19, 1.47, 3.6, 4.42);
  if (coarse && passage) {
    m.gable(shingle, 0, 1.8, 5.28, 6.4);
    return;
  }
  m.box(shake, -4, 4, -1.8, 1.8, 5.28, 5.48);
  m.gable(shingle, 0, 1.8, 5.48, 6.4);
  if (coarse) return;
  for (const x of [-3, -1, 1, 3]) {
    m.box(beam, x - 0.11, x + 0.11, 1.15, 1.52, 4.39, 5.31);
    m.box(oak, x - 0.14, x + 0.14, -1.68, 1.68, 5.1, 5.3);
    m.box(recess, x - 0.18, x + 0.18, -1.52, -1.44, 4.46, 4.98);
    m.box(boards, x - 0.26, x + 0.26, -1.58, -1.43, 4.38, 4.47);
  }
  m.box(boards, -4, 4, 1.14, 1.55, 4.35, 4.48);
}

// A shallow, round-headed niche on the courtyard side. The dark reveal reads
// against the lime render even under the eaves of the protected walk.
function niche(m, x) {
  const arc = [
    [-1.05, 0.31],
    [-1.05, 2],
    [-0.8, 2.56],
    [-0.42, 2.84],
    [0, 2.93],
    [0.42, 2.84],
    [0.8, 2.56],
    [1.05, 2],
    [1.05, 0.31],
  ];
  const ring = (y) => arc.map(([u, z]) => [x + u, y, z]);
  m.solid(render, ring(1.34), ring(1.41));
}

function stoneWall(m, coarse, low, passage = false) {
  const half = low ? 0.68 : 1.38;
  const piers = passage
    ? [
        [-4, -1.05],
        [1.05, 4],
      ]
    : [[-4, 4]];
  for (const [a, b] of piers) {
    m.box(lime, a, b, -half, half, footing, low ? 2.62 : 3.74);
    if (!coarse) m.box(plinth, Math.max(-3.99, a), Math.min(3.99, b), -half - 0.07, half + 0.07, -0.5, 0.32);
  }
  if (passage) masonryArch(m, coarse, 0, 1.05, 2.31, half, 3.74, false);
  if (!coarse) {
    for (const x of passage ? [-2.7, 2.7] : [-2.7, 0, 2.7]) {
      if (!low) niche(m, x);
      m.box(trim, x - 0.18, x + 0.18, -half - 0.16, -half + 0.03, 0.25, low ? 2.52 : 3.78);
    }
  }
  if (low) {
    m.box(trim, -4, 4, -0.86, 0.86, 2.49, 2.72);
    m.gable(tin, 0, 1, 2.72, 3);
    return;
  }
  m.box(trim, -4, 4, -1.55, 1.55, 3.68, 3.94);
  m.box(lime, -4, 4, -1.43, -0.86, 3.92, 6.31);
  m.box(lime, -4, 4, 1, 1.43, 3.92, 4.86);
  m.gable(copper, 0, 1.9, 6.29, 7.2);
  if (coarse) return;
  m.box(copper, -4, 4, -1.9, 1.9, 6.13, 6.29);
  m.box(trim, -4, 4, 0.92, 1.52, 4.8, 4.96);
  for (const x of [-3, -1, 1, 3]) {
    m.box(beam, x - 0.11, x + 0.11, 1.09, 1.32, 4.93, 6.16);
    m.box(oak, x - 0.12, x + 0.12, -1.75, 1.75, 5.99, 6.15);
    m.box(render, x - 0.28, x + 0.28, -1.47, -1.37, 4.59, 5.75);
    m.box(recess, x - 0.09, x + 0.09, -1.51, -1.43, 4.74, 5.61);
  }
}

// One closed roof with long boards running down both slopes. Keep the fascia,
// ridge and supports inside the bay, even when it is stretched along a curve.
function boardRoof(m, coarse, half, eave, ridge) {
  if (coarse) {
    m.gable(shingle, 0, half, eave, ridge);
    return;
  }
  const section = (x) => [
    [x, -half, eave],
    [x, half, eave],
    [x, half, eave + 0.1],
    [x, 0, ridge - 0.06],
    [x, -half, eave + 0.1],
  ];
  const a = section(-4),
    b = section(4);
  m.face(shake, a.slice().reverse());
  m.face(shake, b);
  m.face(oak, [a[0], a[1], b[1], b[0]]);
  m.face(beam, [a[1], a[2], b[2], b[1]]);
  m.face(beam, [a[4], a[0], b[0], b[4]]);
  let left = a;
  for (let i = 0; i < 24; i++) {
    const right = section((i + 1) / 3 - 4);
    for (const j of [2, 3]) {
      m.face(roofBoards[(i + 2 * j) % roofBoards.length], [left[j], left[j + 1], right[j + 1], right[j]]);
    }
    left = right;
  }
  m.gable(shake, 0, 0.16, ridge - 0.18, ridge);
}

function estateWall(m, coarse) {
  const half = 0.58,
    sill = 3.06,
    head = 3.99,
    eave = 4.46;
  m.box(lime, -4, 4, -half, half, coarse ? footing : 0.45, coarse ? sill : 2.92);
  m.box(lime, -4, 4, -half, half, head, coarse ? eave : 4.12);
  // Both levels retain actual openings. Only the vertical faces of the piers
  // are visible between the continuous sill and the underside of the lintel.
  const pier = (x, X) => {
    const ring = (z) => [
      [x, -half, z],
      [X, -half, z],
      [X, half, z],
      [x, half, z],
    ];
    m.sides(lime, ring(sill), ring(head));
  };
  let left = -4;
  for (const x of [-8 / 3, 0, 8 / 3]) {
    pier(left, x - 0.36);
    left = x + 0.36;
    if (coarse) continue;
    for (const sign of sides) {
      const shoulder = (y) => {
        const corner = x + sign * 0.36;
        const points = [
          [corner, y, head - 0.22],
          [corner, y, head],
          [x + sign * 0.14, y, head],
        ];
        return sign < 0 ? points : points.reverse();
      };
      m.solid(lime, shoulder(-half), shoulder(half));
      const u = x + sign * 0.46;
      m.box(trim, u - 0.08, u + 0.08, -0.64, 0.64, sill, head + 0.06);
    }
  }
  pier(left, 4);
  if (!coarse) {
    m.box(plinth, -4, 4, -0.65, 0.65, footing, 0.34);
    m.box(render, -4, 4, -0.69, 0.69, 0.34, 0.45);
    m.box(trim, -4, 4, -0.69, 0.69, 2.92, sill);
    m.box(render, -4, 4, -0.63, 0.63, 4.12, 4.23);
    m.box(trim, -4, 4, -0.73, 0.73, 4.23, eave);
    for (let x = -3; x <= 3; x += 2) m.box(oak, x - 0.08, x + 0.08, -0.93, 0.93, 4.29, eave);
  }
  boardRoof(m, coarse, 1, eave, 5.2);
}

function enclosure(m, coarse) {
  m.box(lime, -4, 4, -0.28, 0.28, coarse ? 0.31 : 0.39, coarse ? 2.24 : 2.11);
  m.box(plinth, -4, 4, -0.36, 0.36, footing, 0.31);
  for (const x of [-2, 2]) {
    m.box(trim, x - 0.22, x + 0.22, -0.41, 0.41, -0.4, 2.24);
    if (!coarse) {
      m.box(render, x - 0.28, x + 0.28, -0.47, 0.47, -0.44, 0.39);
      m.box(trim, x - 0.3, x + 0.3, -0.48, 0.48, 2.02, 2.24);
    }
  }
  if (!coarse) {
    m.box(render, -4, 4, -0.34, 0.34, 2.11, 2.24);
    m.box(trim, -4, 4, -0.39, 0.39, 0.31, 0.39);
  }
  m.box(trim, -4, 4, -0.5, 0.5, 2.24, 2.39);
  m.gable(tin, 0, 0.6, 2.39, 2.6);
}

// Square piers at a four metre pitch, a high rendered base and open ironwork.
// The centre-to-centre spacing continues across the joints between bays.
function parishFence(m, coarse) {
  m.box(render, -4, 4, -0.23, 0.23, footing, coarse ? 0.97 : 0.83);
  for (const x of [-2, 2]) {
    if (coarse) {
      m.box(lime, x - 0.36, x + 0.36, -0.44, 0.44, 0.97, 2.6, tin);
      continue;
    }
    m.box(trim, x - 0.36, x + 0.36, -0.36, 0.36, 0.94, 1.12);
    m.box(lime, x - 0.28, x + 0.28, -0.28, 0.28, 1.12, 2.27);
    m.box(render, x - 0.33, x + 0.33, -0.33, 0.33, 2.27, 2.36);
    m.box(trim, x - 0.4, x + 0.4, -0.4, 0.4, 2.36, 2.49);
    const r = 0.44;
    m.solid(
      tin,
      [
        [x - r, -r, 2.49],
        [x + r, -r, 2.49],
        [x + r, r, 2.49],
        [x - r, r, 2.49],
      ],
      [[x, 0, 2.6]]
    );
  }
  m.box(iron, -4, 4, -0.045, 0.045, 2.12, 2.19);
  if (coarse) {
    // At distance a two-sided upright represents a group of narrow bars.
    for (const x of [-3.375, -0.625, 0.625, 3.375]) {
      const slat = [
        [x - 0.045, 0, 0.97],
        [x + 0.045, 0, 0.97],
        [x + 0.045, 0, 2.29],
        [x - 0.045, 0, 2.29],
      ];
      m.face(iron, slat);
      m.face(iron, slat.reverse());
    }
    return;
  }
  m.box(plinth, -4, 4, -0.29, 0.29, 0.83, 0.97);
  m.box(iron, -4, 4, -0.04, 0.04, 1.13, 1.19);
  m.box(iron, -4, 4, -0.04, 0.04, 1.76, 1.8);
  for (let i = 0; i < 32; i++) {
    const x = (i + 0.5) / 4 - 4;
    if (Math.abs(Math.abs(x) - 2) < 0.3) continue;
    const shaft = (z) => [
      [x - 0.025, 0, z],
      [x, -0.025, z],
      [x + 0.025, 0, z],
      [x, 0.025, z],
    ];
    const top = shaft(2.28);
    m.sides(iron, shaft(0.97), top);
    m.sides(iron, top, [[x, 0, 2.39]]);
  }
  // Diamonds in the top rail are open in the centre.
  const bar = (x, z) => [
    [x, -0.017, z - 0.018],
    [x, 0.017, z - 0.018],
    [x, 0.017, z + 0.018],
    [x, -0.017, z + 0.018],
  ];
  for (const x of [-3.5, -0.5, 0.5, 3.5]) {
    for (const z of [1.78, 2.15]) {
      m.sides(iron, bar(x - 0.375, 1.96), bar(x, z));
      m.sides(iron, bar(x, z), bar(x + 0.375, 1.96));
    }
  }
}

// Keep the full four metre passage through plinths, pilasters and imposts.
// The vault, moulded archivolt and flashing follow the same spring line.
function parishGate(m, coarse) {
  for (const sign of sides) {
    const pier = (color, start, end, half, z, top) =>
      m.box(color, sign < 0 ? -end : start, sign < 0 ? -start : end, -half, half, z, top);
    if (coarse) {
      pier(lime, 2, 4, 0.9, footing, 4.6);
      continue;
    }
    pier(plinth, 2, 4, 0.81, footing, 0.69);
    pier(lime, 2, 4, 0.57, 0.69, 4.12);
    for (const x of [2.4, 3.6]) {
      pier(trim, x - 0.24, x + 0.24, 0.78, 0.69, 0.94);
      pier(trim, x - 0.18, x + 0.18, 0.71, 0.94, 3.9);
      pier(render, x - 0.25, x + 0.25, 0.78, 3.9, 4.12);
    }
    pier(trim, 2, 4, 0.82, 4.12, 4.36);
    pier(render, 2, 4, 0.85, 4.36, 4.43);
    pier(trim, 2, 4, 0.9, 4.43, 4.6);
    pier(lime, 2.94, 3.89, 0.56, 4.6, 4.88);
    pier(tin, 2.96, 3.94, 0.65, 4.88, 4.98);
  }
  const arch = (color, inner, outer, half) => {
    const steps = coarse ? 4 : 16;
    const section = (i) => {
      const angle = (i * Math.PI) / steps;
      const point = (r, y) => [-r * Math.cos(angle), y, 4.6 + r * Math.sin(angle)];
      return [point(inner, -half), point(inner, half), point(outer, half), point(outer, -half)];
    };
    for (let i = 0; i < steps; i++) m.sides(color, section(i), section(i + 1));
  };
  if (coarse) arch(lime, 2, 3, 0.73);
  else {
    arch(trim, 2, 2.21, 0.72);
    arch(lime, 2.21, 2.74, 0.58);
    arch(trim, 2.74, 2.91, 0.71);
    arch(tin, 2.91, 3, 0.8);
  }
}

// The street face of the Kazan enclosure retains the brick relief beneath a
// light wash. The two blind axes differ from both types of working entrance.
const washed = paint(0xede4d1, 8);
const inset = paint(0xd0c3ac, 8);
const socle = paint(0xb39988, 8);

function masonryArch(m, coarse, x, r, spring, half, top, blind, back = half, rise = 0) {
  if (blind) back = -0.48;
  const steps = coarse ? 3 : 12;
  const arc = (i, radius, y) => {
    const a = (i * Math.PI) / steps;
    return [x - radius * Math.cos(a), y, spring + radius * Math.sin(a) + (rise * (y + half)) / (half + back)];
  };
  for (let i = 0; i < steps; i++) {
    const left = arc(i, r, -half),
      right = arc(i + 1, r, -half);
    const face = (a, b) => [a, b, [b[0], b[1], top], [a[0], a[1], top]];
    const c = arc(i, r, back),
      d = arc(i + 1, r, back);
    m.face(washed, face(left, right));
    if (!blind) m.face(washed, face(c, d).reverse());
    // The walking index checks the lowest point of each triangle. A
    // single long vault face would block the uphill end of the Water Gate.
    const count = rise ? 4 : 1;
    const edge = (k) => -half + ((half + back) * k) / count;
    for (let k = 0; k < count; k++) {
      const a = edge(k),
        b = edge(k + 1);
      m.face(inset, [arc(i, r, a), arc(i, r, b), arc(i + 1, r, b), arc(i + 1, r, a)]);
    }
    if (!coarse) {
      const rim = (y) => [arc(i, r, y), arc(i, r + 0.31, y), arc(i + 1, r + 0.31, y), arc(i + 1, r, y)];
      m.solid(i % 2 ? lime : trim, rim(-half - 0.09), rim(-half));
    }
  }
}

// The Y3D1 bank gains four metres between the two mouths. The barrel
// follows that rise, while the cornice closes the full depth at one level.
// The nominal 8 m bay stretches to 12.13 m along this part of the wall.
function waterGate(m, coarse) {
  const x = 3.12,
    y = -1.6,
    back = 10.6,
    top = 9.34,
    r = 1.24;
  for (const side of sides) {
    const pier = (color, l, h, near, far, base, cap, cover = color) =>
      m.box(color, side > 0 ? l : -h, side > 0 ? h : -l, near, far, base, cap, cover);
    pier(lime, r, x, y, back, footing, top);
    pier(lime, x, 4, -0.83, 0.83, footing, 3, tin);
    if (coarse) continue;
    pier(plinth, r, x, y - 0.06, y, -1, 0.49);
    pier(trim, r, r + 0.25, y - 0.13, y, 0.45, 3.35);
    pier(trim, x - 0.28, x, y - 0.13, y, 0, top);
    for (const u of [0.55, 3.9, 7.25]) {
      const base = 1.28 + u * 0.36;
      pier(render, x, x + 0.02, u - 1.14, u + 1.14, base, base + 2.35);
      for (const d of [-0.57, 0.57])
        pier(inset, x + 0.02, x + 0.05, u + d - 0.18, u + d + 0.18, base, base + 1.15);
    }
    for (const u of [0.8, 2.35]) {
      pier(render, u - 0.26, u + 0.26, y - 0.04, y, 6.19, 7.7);
      pier(recess, u - 0.09, u + 0.09, y - 0.09, y, 6.39, 7.35);
    }
  }
  masonryArch(m, coarse, 0, r, 3.35, -y, top, false, back, 4.42);
  if (!coarse) m.box(trim, -3.22, 3.22, y - 0.16, back + 0.16, 9.1, top);
  m.solid(
    copper,
    [
      [-3.29, y - 0.3, top],
      [3.29, y - 0.3, top],
      [3.29, back + 0.3, top],
      [-3.29, back + 0.3, top],
    ],
    [
      [-0.08, 2, 10.43],
      [0.08, 2, 10.43],
      [0.08, 7, 10.43],
      [-0.08, 7, 10.43],
    ]
  );
}

function kazanWall(m, coarse, kind) {
  const arch = kind === 'kazan-arch',
    solid = kind === 'kazan-wall';
  const eave = 5.39,
    top = arch && coarse ? eave : 4.96;
  const piers = arch
    ? [
        [-4, -3.15],
        [0.45, 2],
        [3.3, 4],
      ]
    : solid
      ? [[-4, 4]]
      : [
          [-4, -2.65],
          [2.65, 4],
        ];
  for (const [a, b] of piers) {
    if (arch && coarse) {
      // The gable closes the upper face and the lower face is buried.
      const ring = (z) => [
        [a, -0.55, z],
        [b, -0.55, z],
        [b, 0.55, z],
        [a, 0.55, z],
      ];
      m.sides(washed, ring(footing), ring(top));
      continue;
    }
    if (!coarse || solid) m.box(socle, a, b, -0.68, 0.68, footing, 0.95);
    const half = solid ? 0.48 : 0.55;
    m.box(
      solid && !coarse ? inset : washed,
      a,
      b,
      -half,
      half,
      coarse && !solid ? footing : 0.95,
      solid || arch ? top : 4.6
    );
  }
  if (arch) {
    masonryArch(m, coarse, -1.35, 1.8, 2.77, 0.55, top, false);
    masonryArch(m, coarse, 2.65, 0.65, 1.99, 0.55, top, false);
  } else if (solid) {
    for (const x of [-2, 2]) {
      if (coarse) {
        const panel = [
          [x - 1.42, -0.49, 0.95],
          [x + 1.42, -0.49, 0.95],
          [x + 1.42, -0.49, 2.72],
          [x + 1, -0.49, 3.71],
          [x, -0.49, 4.14],
          [x - 1, -0.49, 3.71],
          [x - 1.42, -0.49, 2.72],
        ];
        m.face(render, panel);
        continue;
      }
      masonryArch(m, false, x, 1.42, 2.72, 0.61, top, true);
      const roundel = Array.from({ length: 12 }, (_, i) => [
        x + 0.24 * Math.cos((i * Math.PI) / 6),
        -0.49,
        3.52 + 0.24 * Math.sin((i * Math.PI) / 6),
      ]);
      m.face(socle, roundel);
    }
    if (!coarse)
      for (const [a, b] of [
        [-4, -3.42],
        [-0.58, 0.58],
        [3.42, 4],
      ]) {
        m.box(washed, a, b, -0.61, -0.48, 0.95, top);
        for (let k = 0; k < 8; k++) m.box(lime, a, b, -0.69, -0.61, 0.97 + k * 0.49, 1.4 + k * 0.49);
      }
  } else m.box(washed, -4, 4, -0.55, 0.55, 4.6, top);
  if (top < eave) m.box(lime, -4, 4, -0.71, 0.71, top, eave);
  if (!coarse) m.box(trim, -4, 4, -0.78, 0.78, 5.25, 5.36);
  m.gable(tin, 0, 0.9, eave, 5.7);
}

function kazanTower(m, coarse) {
  const rim = (r, z) => {
    const d = r - 0.42;
    return [
      [-d, -r, z],
      [d, -r, z],
      [r, -d, z],
      [r, d, z],
      [d, r, z],
      [-d, r, z],
      [-r, d, z],
      [-r, -d, z],
    ];
  };
  m.solid(plinth, rim(2.6, footing), rim(2.6, 0.93));
  m.solid(washed, rim(2.5, 0.93), rim(2.5, 9.21));
  m.solid(trim, rim(2.67, 9.21), rim(2.67, 9.67));
  m.solid(tin, rim(2.9, 9.67), rim(0.7, 10.7));
  if (!coarse) {
    m.solid(render, rim(2.57, 4.84), rim(2.57, 5.03));
    m.solid(lime, rim(2.62, 8.97), rim(2.62, 9.2));
  }
  for (const x of [-1.22, 0, 1.22]) {
    facades(m, inset, x, 0.44, 2.49, 0.04, 1.65, 4.22);
    facades(m, inset, x, 0.46, 2.49, 0.04, 5.92, 7.88);
    if (!coarse) {
      facades(m, render, x, 0.4, 2.49, 0.05, 7.86, 8.15);
      facades(m, render, x, 0.27, 2.49, 0.05, 8.15, 8.29);
      facades(m, trim, x, 0.48, 2.5, 0.11, 5.82, 5.96);
    }
  }
}

// The fabric along the ravine is unresolved. Use unpatterned surfaces and
// a supported weather cover without firing apertures or a particular bond.
function ravineWall(m, coarse) {
  const base = paint(0x877963, 0),
    body = paint(0xb4a58c, 0);
  m.box(body, -4, 4, -0.72, 0.72, 0.43, 3.76);
  m.box(base, -4, 4, -0.81, 0.81, footing, 0.43);
  m.box(oak, -4, 4, -0.85, 0.85, 3.76, coarse ? 3.96 : 3.83);
  if (!coarse) {
    for (const x of [-3, -1, 1, 3]) m.box(beam, x - 0.1, x + 0.1, -1.11, 1.11, 3.67, 3.96);
    m.box(beam, -4, 4, -0.9, 0.9, 3.83, 3.96);
  }
  boardRoof(m, coarse, 1.2, 3.96, 4.6);
}

// A slender ornamental corner turret. Revolve a continuous profile so the
// mouldings, flared skirt and ball finial share rims without internal caps.
function roundTurret(m, coarse) {
  const count = coarse ? 8 : 16;
  const ring = (r, z) =>
    Array.from({ length: count }, (_, i) => {
      const angle = (2 * Math.PI * i) / count;
      return [r * Math.cos(angle), r * Math.sin(angle), z];
    });
  let previous = ring(1.15, footing);
  m.face(plinth, previous.slice().reverse());
  const band = (color, radius, z) => {
    const next = radius ? ring(radius, z) : [[0, 0, z]];
    m.sides(color, previous, next);
    previous = next;
  };
  band(plinth, 1.15, 0.38);
  band(trim, 1.05, 0.51);
  if (!coarse) {
    band(lime, 1.05, 2.48);
    band(trim, 1.12, 2.52);
    band(trim, 1.12, 2.63);
    band(render, 1.05, 2.68);
  }
  band(lime, 1.05, 3.27);
  if (!coarse) {
    band(trim, 1.13, 3.34);
    band(render, 1.13, 3.45);
  }
  band(trim, 1.24, 3.55);
  band(trim, 1.24, 3.69);
  band(tin, 1.4, 3.72);
  if (!coarse) band(copper, 1.4, 3.8);
  band(copper, 0.91, 4.01);
  band(copper, 0.16, 5.03);
  if (!coarse) {
    band(tin, 0.1, 5.17);
    band(tin, 0.18, 5.31);
    band(tin, 0.12, 5.44);
  }
  band(tin, 0, 5.5);
}

// A square tower has identical defensive galleries on all four elevations.
// The lower gate piers, by contrast, must never bridge the road along Y.
function facades(m, color, x, halfWidth, depth, projection, z, top) {
  for (const sign of sides) {
    const inner = sign * depth;
    const outer = sign * (depth + projection);
    const a = Math.min(inner, outer),
      b = Math.max(inner, outer);
    m.box(color, sign * x - halfWidth, sign * x + halfWidth, a, b, z, top);
    m.box(color, a, b, -sign * x - halfWidth, -sign * x + halfWidth, z, top);
  }
}

function woodTower(m, coarse, gate) {
  const offset = gate ? 1 : 0;
  const deck = 6.15 + offset;
  if (gate) {
    for (const sign of sides) {
      const l = sign < 0 ? -3.64 : 2;
      const r = sign < 0 ? -2 : 3.64;
      m.box(beam, l, r, -3.64, 3.64, footing, coarse ? 4.6 : -0.2);
      if (!coarse) {
        courses(m, l, r, 3.64, -0.2, 4.6, 18);
        for (const y of [-3.76, 3.76]) m.box(oak, l, r, y - 0.18, y + 0.18, -0.41, 4.78);
      }
    }
    for (const y of [-3.76, 3.76]) m.box(oak, -3.82, 3.82, y - 0.24, y + 0.24, 4.6, 5.09);
  } else {
    m.box(beam, -3.64, 3.64, -3.64, 3.64, footing, -0.2);
  }
  const sill = gate ? 4.6 : -0.2;
  if (coarse) m.box(pine, -3.64, 3.64, -3.64, 3.64, sill, deck);
  else {
    courses(m, -3.64, 3.64, 3.64, sill, deck, gate ? 10 : 24);
    for (const sign of sides) {
      const x = sign * 3.51;
      for (const y of [-3.54, 3.54]) m.box(beam, x - 0.23, x + 0.23, y - 0.37, y + 0.37, -0.22, deck);
    }
    for (const x of [-3.21, -1.07, 1.07, 3.21]) {
      facades(m, oak, x, 0.16, 3.5, 0.61, deck - 0.52, deck);
      facades(m, beam, x, 0.13, 3.9, 0.26, deck + 1.39, deck + 2.45);
    }
  }
  m.box(oak, -4.23, 4.23, -4.23, 4.23, deck - 0.16, deck + 0.21);
  m.box(pine, -4.09, 4.09, -4.09, 4.09, deck + 0.19, deck + 1.44);
  m.box(recess, -3.89, 3.89, -3.89, 3.89, deck + 1.42, deck + 2.53);
  m.box(beam, -4.5, 4.5, -4.5, 4.5, deck + 2.39, deck + 2.67);
  m.hip(shingle, 4.5, deck + 2.67, 1.12, deck + 6.18);
  m.box(beam, -1.14, 1.14, -1.14, 1.14, deck + 6.16, deck + 7.42);
  if (!coarse) {
    facades(m, recess, 0, 0.7, 1.11, 0.08, deck + 6.61, deck + 7.27);
    m.box(boards, -1.24, 1.24, -1.24, 1.24, deck + 6.33, deck + 6.52);
  }
  m.hip(shake, 1.61, deck + 7.4, 0, 15 + offset);
}

// Through-vault with a 4 m road and a clear height of 4.6 m at both jambs.
// Each slice spans the entire depth, so neither the base nor the decorative
// belts can reintroduce a solid hit surface in the passage.
function stonePortal(m, coarse) {
  for (const sign of sides) {
    const x = sign === -1 ? -3.88 : 2;
    const X = sign === -1 ? -2 : 3.88;
    m.box(lime, x, X, -3.88, 3.88, footing, 6.95);
    m.box(plinth, sign === -1 ? -4 : 2.03, sign === -1 ? -2.03 : 4, -4, 4, -0.41, 0.67);
    if (!coarse) {
      for (const y of [-4, 4])
        m.box(trim, sign * 2.15 - 0.15, sign * 2.15 + 0.15, y - 0.12, y + 0.12, 0.67, 4.6);
    }
  }
  const count = coarse ? 6 : 12;
  const arch = (i, radius, y) => {
    const a = (i * Math.PI) / count;
    return [-radius * Math.cos(a), y, 4.6 + radius * Math.sin(a)];
  };
  for (let i = 0; i < count; i++) {
    const section = (y) => {
      const left = arch(i, 2, y),
        right = arch(i + 1, 2, y);
      return [left, [left[0], y, 6.95], [right[0], y, 6.95], right];
    };
    m.solid(lime, section(-3.88), section(3.88));
    if (!coarse) {
      const rim = (y) => [arch(i, 2, y), arch(i, 2.3, y), arch(i + 1, 2.3, y), arch(i + 1, 2, y)];
      for (const y of [-4, 4]) m.solid(trim, rim(y - 0.12), rim(y + 0.12));
    }
  }
}

function stoneTower(m, coarse, tall, gate) {
  // The change of roof leaves the same quadrangular masonry body in place.
  if (gate) stonePortal(m, coarse);
  else m.box(plinth, -4, 4, -4, 4, -0.41, 0.67);
  m.box(lime, -3.88, 3.88, -3.88, 3.88, gate ? 6.95 : footing, 9.84);
  m.box(trim, -4.19, 4.19, -4.19, 4.19, 7.03, 7.36);
  m.box(trim, -4.12, 4.12, -4.12, 4.12, 9.44, 9.95);
  if (!coarse) {
    if (!gate) m.box(render, -4, 4, -4, 4, 4.91, 5.14);
    for (const x of [-3.1, -1.55, 0, 1.55, 3.1]) {
      facades(m, trim, x, 0.19, 3.82, 0.29, 6.53, 7.06);
      facades(m, render, x, 0.32, 3.85, 0.1, 7.66, 9.09);
      facades(m, recess, x, 0.13, 3.93, 0.07, 7.89, 8.95);
    }
    for (const x of gate ? [-2.84, 2.84] : [-1.76, 1.76]) {
      facades(m, render, x, 0.48, 3.83, 0.12, 5.38, 6.52);
      facades(m, recess, x, 0.22, 3.93, 0.07, 5.59, 6.31);
    }
  }
  if (tall) {
    m.hip(shingle, 4.5, 9.91, 3.78, 10.51);
    m.hip(shake, 3.78, 10.51, 0, 19);
  } else m.hip(tin, 4.5, 9.91, 0, 11);
}

// A shallow vaulted portal in the bishop's enclosure. The arch leaves
// room for the incoming garden path even after fitting the opening to the plot.
function estateGate(m, coarse) {
  for (const [a, b] of [
    [-4, -2.36],
    [2.36, 4],
  ]) {
    m.box(lime, a, b, -1.03, 1.03, footing, 3.15);
    if (!coarse) {
      m.box(plinth, a, b, -1.12, 1.12, -0.2, 0.53);
      m.box(trim, a, b, -1.17, 1.17, 2.95, 3.17);
    }
  }
  const n = coarse ? 6 : 14;
  for (let i = 0; i < n; i++) {
    const section = (y) => {
      const arch = (k) => [-2.36 * Math.cos((Math.PI * k) / n), y, 3.15 + 1.55 * Math.sin((Math.PI * k) / n)];
      const a = arch(i),
        b = arch(i + 1);
      return [a, [a[0], y, 5.1], [b[0], y, 5.1], b];
    };
    m.solid(lime, section(-1.03), section(1.03));
  }
  m.box(trim, -4, 4, -1.2, 1.2, 5.07, 5.29);
  m.gable(shake, 0, 1.39, 5.29, 6.12);
}

export function wallModel(kind, coarse = false) {
  const m = new Mesh();
  switch (kind) {
    case 'early':
      earlyWall(m, coarse);
      break;
    case 'logs':
    case 'frol-arch':
      logWall(m, coarse, kind === 'frol-arch');
      break;
    case 'timber':
      timberWall(m, coarse);
      break;
    case 'remnant':
      remnant(m, coarse);
      break;
    case 'water-arch':
      waterGate(m, coarse);
      break;
    case 'museum-arch':
    case 'masonry':
    case 'low-masonry':
      stoneWall(m, coarse, kind === 'low-masonry', kind === 'museum-arch');
      break;
    case 'leonty':
      leontyChurch(m, coarse, { lime, trim, render, plinth, oak, recess, copper, tin });
      break;
    case 'estate-gate':
      estateGate(m, coarse);
      break;
    case 'estate':
      estateWall(m, coarse);
      break;
    case 'enclosure':
      enclosure(m, coarse);
      break;
    case 'parish':
      parishFence(m, coarse);
      break;
    case 'parish-gate':
      parishGate(m, coarse);
      break;
    case 'kazan-wall':
    case 'kazan-gate':
    case 'kazan-arch':
      kazanWall(m, coarse, kind);
      break;
    case 'kazan-tower':
      kazanTower(m, coarse);
      break;
    case 'ravine':
      ravineWall(m, coarse);
      break;
    case 'round-turret':
      roundTurret(m, coarse);
      break;
    case 'watch':
    case 'gate':
      woodTower(m, coarse, kind === 'gate');
      break;
    case 'stone-watch':
    case 'stone-cap':
      stoneTower(m, coarse, kind === 'stone-watch', false);
      break;
    case 'stone-watch-gate':
    case 'stone-gate':
      stoneTower(m, coarse, kind === 'stone-watch-gate', true);
      break;
    default:
      throw new RangeError(`Unknown wall model: ${kind}`);
  }
  return m.finish();
}

// Retain the individual stone body and arch of the paired YAR1 gate.
// The roofs are separate material groups, with no shared masonry triangles.
export function shelteredGate(original, key) {
  const [eave, x, y] = key === 'uglich-gate' ? [13, 5.69, 5.14] : [14.88, 10.97, 9.92];
  const m = new Mesh();
  const data = original.data,
    colors = new Uint32Array(data.buffer, data.byteOffset, data.length);
  for (let i = 0; i < data.length; i += 12) {
    if (Math.max(data[i + 2], data[i + 6], data[i + 10]) > eave + 0.04) continue;
    for (let j = i; j < i + 12; j += 4) m.vertices.push(data[j], data[j + 1], data[j + 2], colors[j + 3]);
  }
  m.solid(
    tin,
    [
      [-x, -y, eave],
      [x, -y, eave],
      [x, y, eave],
      [-x, y, eave],
    ],
    [[0, 0, eave + x * 0.27]]
  );
  return { ...m.finish(), complete: true };
}
