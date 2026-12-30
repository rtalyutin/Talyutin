import { Mesh, paint } from './wall-models.js';

const lime = paint(0xebe7da, 3),
  ivory = paint(0xfff8e9, 3),
  stone = paint(0xbdb7a6, 14),
  ochre = paint(0xe6bb83, 3),
  tin = paint(0x607a79, 2),
  slate = paint(0x475e62, 2),
  sash = paint(0x958a77, 14),
  glass = paint(0x2d3d47, 5),
  oak = paint(0x543d2e, 14),
  iron = paint(0x424743, 9);

// The plans are in metres from the south-west corner, with X along the long
// facade. Rotate the render mesh and walk boundary together, just once.
function place(m, centre, width, depth, angle, outline) {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const rotate = (x, y) => [
    c * (x - width / 2) - s * (y - depth / 2),
    s * (x - width / 2) + c * (y - depth / 2),
  ];
  const v = m.vertices;
  for (let i = 0; i < v.length; i += 4) [v[i], v[i + 1]] = rotate(v[i], v[i + 1]);
  const ring = outline.map(([x, y]) => {
    const [u, w] = rotate(x, y);
    return [centre[0] + u, centre[1] + w];
  });
  return { ...m.finish(), centre, walls: [ring] };
}

// Each facade takes horizontal offset, elevation and projection out of the wall.
const south = (x, y) => (u, z, d) => [x + u, y - d, z];
const north = (x, y) => (u, z, d) => [x - u, y + d, z];
const east = (x, y) => (u, z, d) => [x + d, y + u, z];
const west = (x, y) => (u, z, d) => [x - d, y - u, z];

function windowBay(m, p, width, base, top, shape = 'arch', infill = glass) {
  const radius = width / 2;
  const round = shape === 'round';
  const arc = round ? 12 : 6;
  function outline(r, d) {
    const z = top - radius;
    const points = [p(-r, base - r + radius, d), p(r, base - r + radius, d)];
    if (shape === 'square') return [...points, p(r, z + r, d), p(-r, z + r, d)];
    const curve = Array.from({ length: round ? arc : arc + 1 }, (_, i) => {
      const t = (i / arc) * (round ? 2 : 1) * Math.PI;
      return p(r * Math.cos(t), z + r * Math.sin(t), d);
    });
    return round ? curve : points.concat(curve);
  }
  const rim = outline(radius + 0.14, 0.12);
  m.sides(ivory, outline(radius + 0.14, -0.07), rim);
  m.sides(stone, rim, outline(radius, 0.04));
  m.face(infill, outline(radius, 0.04));
  if (infill !== glass) return;
  const bar = (a, b, low, high, d) =>
    m.face(sash, [p(a, low, d), p(b, low, d), p(b, high, d), p(a, high, d)]);
  bar(-0.035, 0.035, base, top, 0.08);
  const cross = round ? top - radius : base + 0.6 * (top - base);
  bar(-radius, radius, cross - 0.04, cross + 0.04, 0.09);
}

// Ridge endpoints coincide only on the square upper chamber.
function hipRoof(m, x, X, y, Y, eave, peak, inset, color) {
  const a = [x, y, eave],
    b = [X, y, eave],
    c = [X, Y, eave],
    d = [x, Y, eave];
  const left = [x + inset, (y + Y) / 2, peak],
    right = [X - inset, (y + Y) / 2, peak];
  m.box(slate, x, X, y, Y, eave - 0.12, eave);
  if (left[0] >= right[0]) {
    m.sides(color, [a, b, c, d], [[(x + X) / 2, left[1], peak]]);
    return;
  }
  m.face(color, [a, b, right, left]);
  m.face(color, [b, c, right]);
  m.face(color, [c, d, left, right]);
  m.face(color, [d, a, left]);
}

function apses(m) {
  const boundary = [];
  for (const y of [9.44, 14.12, 18.8]) {
    const radius = y === 14.12 ? 2.64 : 2.31;
    const arc = (z, lip) =>
      Array.from({ length: 10 }, (_, i) => {
        const t = Math.PI * (i / 9 - 0.5);
        return [56.58 + (radius + lip) * Math.cos(t), y + 2.34 * Math.sin(t), z];
      });
    const base = arc(-1.6, 0);
    boundary.push(...base.slice(1));
    m.solid(lime, base, arc(10.3, 0));
    for (const z of [0.34, 5.41, 10.36]) m.solid(ivory, arc(z - 0.25, 0.11), arc(z, 0.11));
    m.solid(tin, arc(10.34, 0.3), [[56.58, y, 11.85]]);
    const p = east(56.58 + radius * Math.cos(Math.PI / 18), y);
    windowBay(m, p, 0.64, 0.86, 2.12);
    windowBay(m, p, 1.16, 6.42, 9.18);
  }
  return boundary;
}

// Three bays of the former Cross Church. The drum-like upper register has
// round windows below blind arches. No dome survives above the hipped roof.
function crossChurch(m) {
  m.box(lime, 43.38, 56.58, 7.1, 21.14, -1.6, 15.75);
  for (const z of [5.41, 10.36, 15.67]) m.box(ivory, 43.2, 56.7, 6.89, 21.35, z - 0.26, z);
  for (const face of [north, south, east]) {
    const point = (t) =>
      face === east ? east(56.58, 7.1 + 14.04 * t) : face(43.38 + 13.2 * t, face === north ? 21.14 : 7.1);
    for (let i = 0; i < 4; i++) {
      const p = point((0.3 + i) / 3.6);
      const pier = (r, low, high, depth) => {
        const panel = (d) => [p(-r, low, d), p(r, low, d), p(r, high, d), p(-r, high, d)];
        m.solid(ivory, panel(-0.04), panel(depth));
      };
      pier(0.35, face === east ? 10.34 : 0, 13.46, 0.16);
      pier(0.46, 12.64, 13.4, 0.24);
    }
    for (let i = 0; i < 3; i++) {
      const p = point((0.8 + i) / 3.6);
      const arch = (r) =>
        Array.from({ length: 9 }, (_, j) =>
          p(r * Math.cos((j * Math.PI) / 8), 13.3 + r * Math.sin((j * Math.PI) / 8), 0.1)
        );
      const outer = arch(1.94),
        inner = arch(1.72);
      for (let j = 0; j < 8; j++) m.face(ivory, [outer[j], outer[j + 1], inner[j + 1], inner[j]]);
      if (face !== east || i === 1) {
        if (face === south && i === 1) windowBay(m, p, 0.75, 13.21, 14.37);
        else windowBay(m, p, 1.44, 12.56, 14, 'round');
      }
      if (face === east) continue;
      if (face === north && i === 1) windowBay(m, p, 1.22, 0.03, 2.19, 'arch', oak);
      else if (face === north) windowBay(m, p, 0.66, 0.65, 1.86);
      const door = face === south && i === 0;
      windowBay(m, p, 1.22, door ? 5.47 : 6.4, 9.05, 'arch', door ? oak : glass);
    }
  }
  hipRoof(m, 42.96, 57, 6.67, 21.57, 15.76, 19.04, 7.1, tin);
  return apses(m);
}

// A covered dog-leg stair turns in the south-east corner of the refectory.
function churchStair(m) {
  function flight(x, y, dx, dy, low, high) {
    const length = Math.hypot(dx, dy);
    const point = (t, u, z) => [
      x + t * dx - (u * dy) / length,
      y + t * dy + (u * dx) / length,
      low + (high - low) * t + z,
    ];
    function strip(z, h, color) {
      const edge = (t) => [
        point(t, -0.68, z),
        point(t, 0.68, z),
        point(t, 0.68, z + h),
        point(t, -0.68, z + h),
      ];
      m.solid(color, edge(0), edge(1));
    }
    strip(-0.26, 0.3, iron);
    strip(2.15, 0.16, tin);
    for (const v of [-0.62, 0.62]) {
      for (let i = 0; i <= 3; i++) {
        const [u, w, z] = point(i / 3, v, 0);
        m.box(iron, u - 0.06, u + 0.06, w - 0.06, w + 0.06, z, z + 2.16);
      }
    }
  }
  flight(50.51, 1.26, -2.72, 0, 0.08, 2.09);
  m.box(tin, 46.32, 47.89, 0.48, 2.04, 4.24, 4.42);
  m.box(iron, 46.43, 46.55, 0.58, 0.7, 2.09, 4.25);
  flight(47.11, 1.94, 0, 4.69, 2.09, 5.45);
  m.box(iron, 46.41, 47.81, 5.89, 7.12, 5.19, 5.46);
  m.box(tin, 46.33, 47.89, 6.41, 7.12, 7.6, 7.82);
  m.box(iron, 46.43, 47.79, 0.58, 1.94, -1.6, 2.13);
}

// The raised north porch lies outside the simplified OSM wall. Its depth
// is approximate, leaving the footpath between the porch and the orchard.
function northPorch(m) {
  m.box(lime, 15.1, 24.9, 21.14, 22.84, -1.6, 3.19);
  for (let i = 0; i < 13; i++)
    m.box(stone, 17.7, 22.3, 22.84 + i * 0.24, 23.08 + i * 0.24, -1.1, 3.19 - i * 0.245);
  for (const x of [15.5, 17.4, 22.6, 24.5]) {
    m.box(stone, x - 0.16, x + 0.16, 22.33, 22.65, 3.19, 8.11);
  }
  for (const x of [15.1, 22.3]) m.box(lime, x, x + 2.6, 22.48, 22.84, 3.19, 4.33);
  hipRoof(m, 14.81, 25.19, 20.86, 23.21, 8.11, 8.81, 1.22, tin);
  windowBay(m, north(20, 21.14), 2.21, 3.19, 7.52, 'arch', oak);
  return [
    [24.9, 21.14],
    [24.9, 22.84],
    [22.3, 22.84],
    [22.3, 25.96],
    [17.7, 25.96],
    [17.7, 22.84],
    [15.1, 22.84],
    [15.1, 21.14],
  ];
}

// OpenStreetMap way 45013530. Three volumes, west to east: abbot's quarters,
// refectory and the church. Heights and ornament are estimates from photographs.
export function refectory(withChambers = true) {
  const m = new Mesh();
  // The west end of the original hall is inferred from its square plan.
  const start = withChambers ? 0 : 24.88;
  m.box(lime, start, 43.38, 0, 21.14, -1.6, 11.38);
  m.box(lime, 43.38, 46.02, 0, 7.1, -1.6, 11.38);
  for (const z of [0.62, 4.9, 11.22]) {
    m.box(ivory, start - 0.13, 43.38, -0.19, 21.33, z - 0.17, z);
    m.box(ivory, 43.38, 46.14, -0.19, 7.1, z - 0.17, z);
  }
  if (withChambers) {
    m.box(lime, 0, 24.88, 0, 21.14, 11.38, 12.62);
    m.box(ivory, -0.21, 25.08, -0.24, 21.38, 12.25, 12.55);
    hipRoof(m, -0.58, 25.33, -0.58, 21.72, 12.63, 17.83, 9.43, slate);
  }
  for (const x of [1.12, 8.53, 14, 25.09, 34.58, 42.53]) {
    if (x < start) continue;
    for (const y of [-0.16, 20.97]) m.box(ivory, x - 0.29, x + 0.29, y, y + 0.32, 0.44, 11.22);
  }
  for (const x of [3.1, 6.65, 10.93, 16.08, 19.99, 23.8, 28.38, 32.27, 37.25, 41.02, 44.61]) {
    if (x < start) continue;
    for (const face of [south, north]) {
      if (face === north && (x > 43 || (x > 14 && x < 26))) continue;
      const p = face(x, face === south ? 0 : 21.14);
      windowBay(m, p, 0.91, 1.17, 2.83);
      windowBay(m, p, 1.29, 6.36, 8.74);
    }
  }
  for (const y of [2.4, 6.55, 10.57, 14.59, 18.74]) {
    windowBay(m, west(start, y), 1.2, 1.31, 3.32);
    windowBay(m, west(start, y), 1.25, 6.41, 9);
  }
  windowBay(m, east(46.02, 3.55), 0.91, 6.5, 8.33);
  hipRoof(m, withChambers ? 16 : start - 0.46, 46.44, -0.46, 21.6, 11.39, 16.03, 8.3, tin);
  const porch = withChambers ? northPorch(m) : [];
  const curve = crossChurch(m);
  churchStair(m);
  return place(m, [-82.89, -428.59], 59.22, 21.14, -0.056805, [
    [start, 0],
    [46.02, 0],
    [46.02, 0.58],
    [50.51, 0.58],
    [50.51, 1.94],
    [47.81, 1.94],
    [47.81, 7.1],
    [56.58, 7.1],
    ...curve,
    ...porch,
    [start, 21.14],
  ]);
}

// OpenStreetMap way 45013532, heritage register 762110003750106. Six engaged
// columns frame the double-height storey on the courtyard side.
// The rear retains its blind openings and the ends have two oculi each.
export function sacristy() {
  const m = new Mesh();
  const width = 19.14,
    depth = 10.73;
  m.box(ochre, 0, width, 0, depth, -1.6, 11.21);
  for (const z of [0.28, 3.31, 10.79, 11.21])
    m.box(ivory, -0.18, width + 0.18, -0.25, depth + 0.19, z - 0.18, z);
  for (const x of [0, 3.39, 15.07, 18.46]) {
    for (let i = 0; i < 21; i++) m.box(ivory, x - 0.03, x + 0.71, -0.24, 0.14, i * 0.51, i * 0.51 + 0.475);
  }
  for (const y of [2.94, 7.79]) {
    for (const p of [east(width, y), west(0, y)]) {
      windowBay(m, p, 0.92, 0.7, 2.08, 'square');
      windowBay(m, p, 1.03, 3.78, 6.92, 'square');
      windowBay(m, p, 1.08, 8.04, 9.12, 'round');
    }
  }
  for (const x of [2.26, 5.57, 7.57, 9.57, 11.57, 13.57, 16.88]) {
    const p = south(x, 0);
    windowBay(m, p, 1.04, 3.96, 7.02, 'square');
    windowBay(m, p, 1.1, 8.11, 9.21, 'round');
    const door = x === 9.57;
    windowBay(m, p, door ? 1.42 : 0.92, door ? 0.02 : 0.7, 2.26, 'square', door ? oak : glass);
    for (const [b, t] of [
      [0.66, 2.17],
      [3.86, 6.99],
      [8.07, 9.43],
    ]) {
      m.box(ivory, x - 0.52, x + 0.52, depth, depth + 0.07, b, t);
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = 4.57 + i * 2;
    const shaft = (r, z) =>
      Array.from({ length: 9 }, (_, j) => {
        const angle = (j * Math.PI) / 8;
        return [x - r * Math.cos(angle), -r * Math.sin(angle), z];
      });
    m.box(lime, x - 0.43, x + 0.43, -0.51, 0.06, -1.6, 3.13);
    m.box(ivory, x - 0.47, x + 0.47, -0.55, 0.09, 3.13, 3.41);
    m.solid(ivory, shaft(0.43, 3.41), shaft(0.38, 9.91));
    m.sides(ivory, shaft(0.38, 9.91), shaft(0.51, 10.19));
    m.box(ivory, x - 0.52, x + 0.52, -0.54, 0.04, 10.18, 10.33);
  }
  m.box(lime, 3.84, 15.3, -0.57, 0.02, 10.31, 11.22);
  for (let i = 0; i < 29; i++) m.box(ivory, 3.87 + i * 0.4, 4.07 + i * 0.4, -0.66, -0.56, 10.76, 10.99);
  m.box(ivory, 3.69, 15.45, -0.76, 0.02, 10.98, 11.31);
  hipRoof(m, -0.52, width + 0.52, -0.88, depth + 0.52, 11.34, 14.13, 6.05, tin);
  return place(m, [-75.22, -328.42], width, depth, -0.048888, [
    [0, 0],
    [3.84, 0],
    [3.84, -0.53],
    [15.3, -0.53],
    [15.3, 0],
    [width, 0],
    [width, depth],
    [0, depth],
  ]);
}
