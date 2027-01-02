import { arsenal } from '../yaroslavl-walk/src/strelka/crossing.ts';
import { foreRadius, gateHalf, gateRadius, turnX, volgaPhase } from './volga-calendar.js';
import { Mesh, paint } from './wall-models.js';

// Local metres above the road. The inventory gives the height and counts,
// not the disposition of the firing positions. See docs/volga-gates.md.
const lime = paint(0xece3cd, 3),
  light = paint(0xfff3d9, 3),
  stone = paint(0xc9bca1, 3);
const plinth = paint(0xb3a38b, 3),
  brick = paint(0xad654a, 3),
  weathered = paint(0xdac6a7, 3);
const soot = paint(0x675449, 3),
  shade = paint(0x3c3028, 0),
  glass = paint(0x42545a, 0);
const oak = paint(0x61422d, 6),
  iron = paint(0x393e3d, 9),
  green = paint(0x41695b, 2);
const shake = [0x8c7155, 0x826550, 0x917456, 0x785f4c, 0x896e58].map((c) => paint(c, 2));
const signs = [-1, 1];
const base = -6;
const cornice = 18.38;
const next = arsenal.width / 2,
  side = arsenal.depth / 2;
export const volgaAnnex = { x: -7.4, X: 6.8, y: 7.39, Y: 10.45 };

// On each elevation u increases to the observer's right, d towards the observer.
function plane(x, y, nx, ny) {
  return (u, z, d = 0) => [x - ny * u + nx * d, y + nx * u + ny * d, z];
}
function panel(p, a, b, z, Z, d) {
  return [p(a, z, d), p(b, z, d), p(b, Z, d), p(a, Z, d)];
}
function ledge(m, p, c, a, b, z, Z, d) {
  m.solid(c, panel(p, a, b, z, Z, -0.04), panel(p, a, b, z, Z, d));
}
function opening(m, p, u, z, width, height, finish = shade) {
  const r = width / 2,
    h = z + height;
  const rim = panel(p, u - r, u + r, z, h, 0.115);
  const inset = panel(p, u - r + 0.085, u + r - 0.085, z + 0.08, h - 0.08, 0.018);
  m.sides(stone, panel(p, u - r, u + r, z, h, 0), rim);
  m.sides(plinth, rim, inset);
  m.face(finish, inset);
  if (finish === glass) {
    m.face(stone, panel(p, u - 0.035, u + 0.035, z, h, 0.054));
    m.face(stone, panel(p, u - r + 0.06, u + r - 0.06, z + height * 0.61, z + height * 0.61 + 0.07, 0.056));
    ledge(m, p, light, u - r - 0.12, u + r + 0.12, z - 0.11, z + 0.03, 0.22);
  }
}

// A round head shared by the through vault, the transverse vault in the
// curved forework and the smaller doors to its fighting platform.
const slices = 17;
function arc(p, u, z, r, i, d = 0) {
  const a = (i * Math.PI) / slices;
  return p(u - r * Math.cos(a), z + r * Math.sin(a), d);
}
function archivolt(m, p, u, z, r, low, band) {
  for (const s of signs) {
    const c = u + s * (r + band / 2);
    ledge(m, p, stone, c - band / 2, c + band / 2, low, z, band * 0.42);
    ledge(m, p, light, c - band / 2, c + band * 0.5, z - 0.15, z, band * 0.64);
  }
  for (let i = 0; i < slices; i++) {
    const key = i === (slices - 1) / 2;
    const ring = (d) => [
      arc(p, u, z, r, i, d),
      arc(p, u, z, r, i + 1, d),
      arc(p, u, z, r + band * (key ? 1.32 : 1), i + 1, d),
      arc(p, u, z, r + band * (key ? 1.32 : 1), i, d),
    ];
    m.solid(key || i % 2 ? light : stone, ring(-0.008), ring(band * (key ? 0.68 : 0.43)));
  }
}

const spring = 2.35;
const vaultTop = 5.34;
function vault(m, p, depth, back) {
  const point = (i, d) => arc(p, 0, spring, gateRadius, i, d);
  for (let i = 0; i < slices; i++) {
    const a = point(i, 0),
      b = point(i + 1, 0),
      c = point(i, -depth),
      d = point(i + 1, -depth);
    const high = ([x, y]) => [x, y, vaultTop];
    m.face(lime, [a, b, high(b), high(a)]);
    m.face(stone, [d, c, high(c), high(d)]);
    m.face(i % 2 ? plinth : stone, [c, d, b, a]);
  }
  archivolt(m, p, 0, spring, gateRadius, -0.4, 0.42);
  if (back) archivolt(m, back, 0, spring, gateRadius, -0.4, 0.42);
}

function gates(m) {
  for (const s of signs) {
    const u = (s * (gateHalf + gateRadius)) / 2,
      w = (gateHalf - gateRadius) / 2;
    m.box(lime, -gateHalf, gateHalf, u - w, u + w, 0.87, vaultTop);
    if (s > 0) m.box(plinth, -gateHalf - 0.18, gateHalf + 0.18, gateRadius, gateHalf + 0.18, base, 0.87);
    else m.box(plinth, -gateHalf - 0.18, gateHalf + 0.18, -gateHalf - 0.18, -gateRadius, base, 0.87);
    // Mount the timber and ironwork on the two portal faces, keeping
    // the full 4.30 m clear between the jambs inside the barrel.
    const a = s * (gateRadius + 0.21);
    for (const x of signs) {
      const jamb = plane(x * gateHalf, 0, x, 0);
      m.face(oak, panel(jamb, a - 0.13, a + 0.13, -0.1, 2.18, 0.2));
      for (const z of [0.6, 1.98]) m.face(iron, panel(jamb, a - 0.18, a + 0.18, z, z + 0.13, 0.22));
    }
  }
  vault(m, plane(gateHalf, 0, 1, 0), 2 * gateHalf, plane(-gateHalf, 0, -1, 0));
}

// The opening is cut out of the curved wall at constant x limits: a radial
// gap would pinch the exit at its inner face. The arch follows the same arc
// in plan as its neighbouring blocks and the floor above it.
const thickness = 0.83;
const lower = Math.acos((turnX + gateRadius - gateHalf) / foreRadius);
const upper = Math.acos((turnX - gateRadius - gateHalf) / foreRadius);
const angles = [-Math.PI / 2];
for (const [a, b, n] of [
  [-Math.PI / 2, lower, 18],
  [lower, upper, 6],
  [upper, Math.PI / 2, 3],
]) {
  for (let i = 1; i <= n; i++) angles.push(a + ((b - a) * i) / n);
}
function at(a, z, d = 0) {
  return [gateHalf + (foreRadius + d) * Math.cos(a), (foreRadius + d) * Math.sin(a), z];
}
function lowerBay(a, b, z) {
  // At both jambs the reveal runs parallel to the path.
  function inside(t) {
    const weight = Math.max(0, 1 - Math.min(Math.abs(t - lower), Math.abs(t - upper)) / 0.53);
    const [x, y] = at(t, z, -thickness * (1 - weight));
    return [x, y - thickness * weight, z];
  }
  return [inside(a), at(a, z), at(b, z), inside(b)];
}
const isJambGap = (a, b) => a >= lower - 1e-6 && b <= upper + 1e-6;

export function foreWalls() {
  const rings = [];
  for (let i = 1; i < angles.length; i++) {
    const a = angles[i - 1],
      b = angles[i];
    if (!isJambGap(a, b)) rings.push(lowerBay(a, b, 0).map(([x, y]) => [x, y]));
  }
  return rings;
}

function forework(m) {
  const arcWall = (a, b, z, Z, inner, outer, c, cap = c) => {
    const course = (h) => [at(a, h, inner), at(a, h, outer), at(b, h, outer), at(b, h, inner)];
    m.solid(c, course(z), course(Z), cap);
  };
  // Timber deck and a low stone breastwork.
  const floor = (z) => angles.map((a) => at(a, z));
  m.solid(stone, floor(vaultTop), floor(5.68), oak);
  for (let i = 0; i < angles.length - 1; i++) {
    const a = angles[i],
      b = angles[i + 1];
    const gate = isJambGap(a, b);
    if (!gate) m.solid(lime, lowerBay(a, b, base), lowerBay(a, b, vaultTop));
    arcWall(a, b, 5.64, 5.91, -thickness, 0.17, light);
    arcWall(a, b, 5.91, 7.26, -thickness, 0, lime, stone);
    if (i % 3 !== 1) {
      arcWall(a, b, 7.26, 9, -thickness, 0, lime);
      arcWall(a, b, 9, 9.19, -thickness - 0.08, 0.095, stone, light);
    }
    const mid = (a + b) / 2;
    if (!gate && i % 3 === 1) {
      const [x, y] = at(mid, 0);
      opening(m, plane(x, y, Math.cos(mid), Math.sin(mid)), 0, 2.2, 0.53, 1.32);
    }
  }
  const exit = (u, z, d = 0) => [turnX - u, Math.sqrt(foreRadius ** 2 - (turnX - u - gateHalf) ** 2) + d, z];
  vault(m, exit, thickness);
}

function roundDoor(m, p, u, z, r, h) {
  m.face(shade, panel(p, u - r, u + r, z, z + h, 0.02));
  m.face(
    shade,
    Array.from({ length: slices + 1 }, (_, i) => arc(p, u, z + h, r, slices - i, 0.02))
  );
  archivolt(m, p, u, z + h, r, z, 0.19);
}

// The subject of the painted city-side icon is known (Epiphany), the lost
// painting is not. Indicate the gold ground, figures and water at map scale.
function icon(m, p) {
  ledge(m, p, stone, -1.27, 1.27, 5.51, 8.35, 0.2);
  ledge(m, p, light, -1.43, 1.43, 8.27, 8.52, 0.38);
  ledge(m, p, light, -1.4, 1.4, 5.42, 5.62, 0.35);
  const gold = paint(0xce9b43, 0);
  m.face(oak, panel(p, -1.08, 1.08, 5.67, 8.23, 0.22));
  m.face(gold, panel(p, -0.98, 0.98, 5.79, 8.13, 0.23));
  m.face(paint(0x456473, 0), [p(-0.68, 5.79, 0.24), p(0.68, 5.79, 0.24), p(0, 7.56, 0.24)]);
  for (const s of [-1, 0, 1]) {
    const x = s * 0.59,
      z = 7.32 + Math.abs(s) * 0.18;
    m.face(s < 0 ? brick : s > 0 ? green : weathered, [
      p(x - 0.24, 6.1, 0.25),
      p(x + 0.24, 6.1, 0.25),
      p(x * 0.82 + 0.13, z, 0.25),
      p(x * 0.82 - 0.13, z, 0.25),
    ]);
    for (const [r, d, c] of [
      [0.23, 0.26, light],
      [0.145, 0.27, oak],
    ]) {
      m.face(
        c,
        Array.from({ length: 10 }, (_, i) =>
          p(x * 0.82 + r * Math.cos((i * Math.PI) / 5), z + r * Math.sin((i * Math.PI) / 5), d)
        )
      );
    }
  }
}

function band(m, x, y, h, b, w, c) {
  m.box(c, -x - w, x + w, -y - w, y + w, h, h + b);
}

// Projecting gallery. Each bay has a splayed corbel and a recessed opening
// between the brackets. The 47 positions are distributed by symmetry.
function gallery(m, x, y, z, fortified) {
  const rim = (r, h) => [
    [-x - r, -y - r, h],
    [x + r, -y - r, h],
    [x + r, y + r, h],
    [-x - r, y + r, h],
  ];
  m.sides(stone, rim(0, z), rim(0.61, z + 0.78));
  for (const s of signs)
    for (const lateral of [false, true]) {
      const p = lateral ? plane(0, s * y, 0, s) : plane(s * x, 0, s, 0);
      const count = fortified ? (!lateral && s < 0 ? 11 : 12) : 8;
      const half = lateral ? x : y;
      const pitch = (half * 2 - 0.38) / count;
      for (let i = 0; i < count; i++) {
        const a = -half + 0.19 + i * pitch;
        const shelf = (u, d) => [p(u, z, d), p(u, z + 0.78, d + 0.61)];
        const [a0, a1] = shelf(a, 0.082),
          [b0, b1] = shelf(a + 0.21, 0.082);
        m.face(light, [a0, b0, b1, a1]);
        m.face(light, [...shelf(a, 0), a1, a0]);
        m.face(light, [b0, b1, ...shelf(a + 0.21, 0).reverse()]);
        if (fortified) {
          const left = a + pitch * 0.31,
            right = a + pitch * 0.84;
          m.face(shade, [
            p(left, z + 0.17, 0.15),
            p(right, z + 0.17, 0.15),
            p(right, z + 0.59, 0.48),
            p(left, z + 0.59, 0.48),
          ]);
        }
      }
    }
}

function stronghold(m, tent) {
  gates(m);
  if (tent) forework(m);
  const r = gateHalf;
  m.box(lime, -r, r, -r, r, vaultTop, 15.2);
  for (const z of [5.36, 8.86, 12.05, 15.12]) band(m, r, r, z, 0.15, 0.13, stone);
  for (const s of signs)
    for (const t of signs) {
      const x = s * (r - 0.45),
        y = t * (r - 0.45);
      m.box(weathered, x - 0.55, x + 0.55, y - 0.55, y + 0.55, 0.85, 15.22);
      for (const z of [0.86, 5.35, 8.82, 12.03, 15.05])
        m.box(light, x - 0.64, x + 0.64, y - 0.64, y + 0.64, z, z + 0.24);
    }
  for (const s of signs) {
    const p = plane(s * r, 0, s, 0),
      q = plane(0, s * r, 0, s);
    if (s < 0) icon(m, p);
    for (const k of signs) {
      if (s > 0) roundDoor(m, p, k * 5.7, 5.69, 0.55, 1.84);
      // The four sides together carry 64 cannon and musket positions.
      opening(m, p, k * 5.43, 2.4, 0.74, 1.32);
      opening(m, q, k * 4.55, 2.4, 0.74, 1.32);
      for (const wall of [p, q]) opening(m, wall, k * 2.85, 6.46, 0.86, 1.28);
    }
    for (const wall of [p, q]) {
      for (let i = -1; i <= 1; i++) opening(m, wall, i * 4.82, 9.78, 0.91, 1.29);
      for (let i = -1.5; i <= 1.5; i++) opening(m, wall, i * 3.8, 12.81, 0.59, 1.58);
    }
  }
  gallery(m, r, r, 15.2, true);
  band(m, r, r, 15.98, 2.25, 0.61, lime);
  for (const z of [15.98, 17.92, 18.16]) band(m, r, r, z, 0.22, 0.78, z === 17.92 ? stone : light);
  for (const s of signs)
    for (const p of [plane((r + 0.61) * s, 0, s, 0), plane(0, (r + 0.61) * s, 0, s)]) {
      for (let i = -2; i <= 2; i++) opening(m, p, 3.54 * i, 16.57, 0.55, 1.03);
    }
  if (!tent) {
    m.hip(shake[3], r + 0.9, cornice, 0.01, cornice + 1.18);
    return;
  }
  // The tent has a distinct shallower skirt over the eaves. Long runs of
  // boards converge at each hip, in contrast with the masonry below.
  band(m, r, r, cornice, 0.23, 1.32, oak);
  const peak = cornice + 17.3;
  for (const s of signs)
    for (const p of [plane(0, 0, s, 0), plane(0, 0, 0, s)]) {
      const eave = (u, a, h) => p(u * a, h, a);
      for (let i = 0; i < 32; i++) {
        const a = i / 16 - 1,
          b = a + 1 / 16;
        const slope = (r, z, R, Z, c) =>
          m.face(c, [eave(a, r, z), eave(b, r, z), eave(b, R, Z), eave(a, R, Z)]);
        slope(9.97, cornice + 0.23, 8.16, cornice + 0.94, shake[(i * 2) % 5]);
        slope(8.16, cornice + 0.94, 0.28, peak - 0.92, shake[i % 5]);
      }
    }
  m.hip(iron, 0.36, peak - 0.92, 0, peak);
}

// Narrow lean-to on the north side, distinct from the round building on
// the opposite side of the road. Its lower storey faces the descent.
function annex(m) {
  const { x, X, y, Y } = volgaAnnex;
  m.box(plinth, x, X, y, Y, base, -0.19);
  m.box(weathered, x, X, y, Y, -0.19, 3.54);
  m.box(light, x - 0.09, X + 0.09, y, Y + 0.1, -0.19, 0.04);
  const front = plane(0, Y, 0, 1);
  for (let i = -2; i <= 2; i++) {
    const u = 0.3 + i * 2.65;
    opening(m, front, u, 1.05, 1, 1.46, glass);
    if (i === 0) {
      opening(m, front, u, -3.15, 1.46, 2.4, oak);
      for (const z of [-2.82, -1.18]) m.face(iron, panel(front, u - 0.62, u + 0.62, z, z + 0.09, 0.07));
    } else opening(m, front, u, -2, 1.03, 1.12, glass);
  }
  opening(m, plane(X, 0, 1, 0), (y + Y) / 2, 0.97, 0.89, 1.42, glass);
  function rafter(u) {
    return [
      [u, y, 3.5],
      [u, Y, 3.5],
      [u, y, 5.08],
    ];
  }
  m.solid(weathered, rafter(x), rafter(X));
  function sheet(u) {
    return [
      [u, y, 5.04],
      [u, Y + 0.28, 3.32],
      [u, Y + 0.28, 3.52],
      [u, y, 5.24],
    ];
  }
  m.solid(shake[3], sheet(x - 0.21), sheet(X + 0.21));
  const pitch = (X - x) / 14;
  for (let i = 0; i < 14; i++) {
    const u = x + i * pitch;
    m.face(shake[i % shake.length], [
      [u, y, 5.26],
      [u + pitch - 0.05, y, 5.26],
      [u + pitch - 0.05, Y + 0.28, 3.54],
      [u, Y + 0.28, 3.54],
    ]);
  }
}

// The low door between two square windows and paired arched openings
// above it are visible in Pankov's 1842 elevation and Belonogov's 1846 view.
function infill(m, burnt) {
  const river = plane(next, 0, 1, 0);
  const city = plane(-next, 0, -1, 0);
  for (const p of [river, city]) {
    archivolt(m, p, 0, 0.68, 2.14, -0.34, 0.34);
    opening(m, p, 0, -0.12, 1.17, 1.95, oak);
    for (const s of signs) opening(m, p, s * 1.29, 0.49, 0.79, 0.92, shade);
  }
  icon(m, city);
  for (const s of signs) {
    roundDoor(m, river, s * 5.31, 4.24, 0.54, 1.82);
    const u = s * 6.49;
    const ring = (r, h, d) => panel(river, u - r, u + r, -0.53, h, d);
    m.solid(burnt ? brick : stone, ring(1.09, 6.11, -0.04), ring(0.63, 0.86, 0.75));
    for (let i = 0; i < 8; i++) {
      const h = 5.86 - i * 0.59,
        d = 0.015 + i * 0.088;
      m.face(i % 3 ? plinth : weathered, panel(river, u - 0.58, u + 0.58, h, h + 0.079, d));
    }
    for (const x of [1.32, 2.76, 4.14]) {
      m.face(iron, panel(river, s * x - 0.028, s * x + 0.028, 4.67, 7.23, 0.04));
      for (const h of [4.78, 7.06])
        m.face(iron, panel(river, s * x - 0.14, s * x + 0.14, h, h + 0.061, 0.043));
    }
  }
  opening(m, river, 0, 4.21, 1.17, 1.81);
  for (const s of signs) {
    const p = plane(0, s * side, 0, s);
    for (const u of [-4, 0, 4]) opening(m, p, u, 5.45, 0.81, 1.28);
  }
}

// The restaurant occupied the upper floor. Show the narrow river balcony
// from the 1823 drawings, without treating the whole project as executed.
function balcony(m) {
  const x = next;
  m.box(oak, x - 0.02, x + 1.24, -6, 6, 11.86, 12.05);
  for (const h of [12.13, 12.91]) m.box(iron, x + 1.16, x + 1.24, -6, 6, h, h + 0.077);
  for (let i = -12; i <= 12; i++) {
    const y = i * 0.49;
    m.box(iron, x + 1.16, x + 1.23, y - 0.032, y + 0.032, 12.04, 12.92);
    if (i % 6 === 0) {
      const strut = (u) => [
        [x, u, 11.04],
        [x + 1.1, u, 11.86],
        [x, u, 11.86],
      ];
      m.solid(oak, strut(y + 0.08), strut(y - 0.08));
    }
  }
  for (const s of signs) m.box(iron, x, x + 1.22, s * 5.9 - 0.04, s * 5.9 + 0.04, 12.91, 12.99);
}

function shell(m, phase) {
  const burnt = phase === 'fire',
    glazed = phase === 'tavern';
  const x = next,
    y = side;
  const wall = burnt ? weathered : lime;
  m.box(wall, -x, x, -y, y, base, 8.05, soot);
  infill(m, burnt);
  for (const h of [3.83, 4.02, 7.75]) band(m, x, y, h, 0.17, 0.18, h === 4.02 ? light : stone);
  if (glazed) balcony(m);
  // Four independent walls leave the core open after the fire. The voids
  // are through openings, including on the elevations facing the bridge.
  for (const s of signs)
    for (const lateral of [false, true]) {
      const p = lateral ? plane(0, s * y, 0, s) : plane(s * x, 0, s, 0);
      const half = lateral ? x - 1.09 : y;
      function strip(c, a, b, z, Z, d = 0) {
        m.solid(c, panel(p, a, b, z, Z, -1.09), panel(p, a, b, z, Z, d));
      }
      for (const [z, Z, lo, hi] of [
        [8.05, 11.91, 8.43, 10.92],
        [11.91, 15.07, 12.15, 14.18],
      ]) {
        const w = glazed || burnt ? 0.52 : 0.34;
        strip(wall, -half, half, z, lo);
        strip(wall, -half, half, hi, Z);
        let left = -half;
        for (let i = -2; i <= 2; i++) {
          const u = i * 2.61;
          strip(wall, left, u - w, lo, hi);
          if (!burnt) opening(m, p, u, lo - 0.015, w * 2, hi - lo + 0.03, glazed ? glass : shade);
          left = u + w;
        }
        strip(wall, left, half, lo, hi);
        ledge(m, p, stone, -half, half, Z - 0.14, Z + 0.04, 0.19);
      }
      for (const t of signs) {
        const u = t * (half - 0.24);
        ledge(m, p, stone, u - 0.18, u + 0.18, 8.07, 14.88, 0.085);
      }
      strip(burnt ? soot : wall, -half, half, 15.07, 15.93, 0.025);
      strip(wall, -half - 0.61, half + 0.61, 15.85, 17.13, 0.61);
      for (const h of [15.83, 16.91])
        ledge(m, p, burnt ? brick : light, -half - 0.74, half + 0.74, h, h + 0.18, 0.74);
      for (let i = -3; i <= 3; i++) {
        const u = i * 1.97;
        m.face(shade, panel(p, u - 0.11, u + 0.11, 16.37, 17.1, 0.755));
      }
    }
  gallery(m, x, y, 15.07, false);
  if (!burnt) {
    const roof = glazed ? green : shake[3];
    m.hip(roof, x + 0.95, 17.13, 0, 19.86);
  }
}

// From 1848 the separately surveyed powderTower owns the building itself.
// Its northern neighbour survives both the conversion and the 1857 link.
export function volgaTower(year) {
  const phase = volgaPhase(year);
  if (phase === 'bank' || phase === 'late') return undefined;
  const m = new Mesh();
  if (phase === 'tent' || phase === 'gate') stronghold(m, phase === 'tent');
  else {
    annex(m);
    if (phase !== 'arsenal' && phase !== 'link') shell(m, phase);
  }
  return m.finish();
}
