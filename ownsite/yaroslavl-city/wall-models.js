// Nominal dimensions of the reconstruction modules, in metres. The caller fits
// each bay to the dated plan. X follows the wall, -Y faces out and Z is up.
const footing = -1.6;
const sides = [-1, 1];

// sRGB and the material numbers consumed by the city shader.
function paint(rgb, material) {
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
const recess = paint(0x30271f, 0);

class Mesh {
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

function logWall(m, coarse) {
  if (coarse) m.box(pine, -4, 4, -1.33, 1.33, footing, 3.38);
  else {
    m.box(beam, -4, 4, -1.26, 1.26, footing, -0.1);
    courses(m, -4, 4, 1.26, -0.1, 3.38, 13);
    for (const x of [-3.8, 0, 3.8]) m.box(beam, x - 0.13, x + 0.13, -1.48, 1.48, -0.12, 3.42);
  }
  m.box(oak, -4, 4, -1.56, 1.56, 3.35, 3.61);
  m.box(pine, -4, 4, -1.48, -1.17, 3.6, 5.34);
  m.box(beam, -4, 4, 1.19, 1.47, 3.6, 4.42);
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

function stoneWall(m, coarse, low) {
  const half = low ? 0.68 : 1.38;
  m.box(lime, -4, 4, -half, half, footing, low ? 2.62 : 3.74);
  if (!coarse) {
    m.box(plinth, -3.99, 3.99, -half - 0.07, half + 0.07, -0.5, 0.32);
    for (const x of [-2.7, 0, 2.7]) {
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

export function wallModel(kind, coarse = false) {
  const m = new Mesh();
  switch (kind) {
    case 'early':
      earlyWall(m, coarse);
      break;
    case 'logs':
      logWall(m, coarse);
      break;
    case 'timber':
      timberWall(m, coarse);
      break;
    case 'remnant':
      remnant(m, coarse);
      break;
    case 'masonry':
    case 'low-masonry':
      stoneWall(m, coarse, kind === 'low-masonry');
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
