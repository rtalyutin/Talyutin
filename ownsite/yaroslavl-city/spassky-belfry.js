import { Mesh, paint } from './wall-models.js';

// Pechersk belfry after the 1823–24 alterations (register 762110003750036).
// The museum gives the deck height as 32 m. Proportions above and below it
// follow the photographs. +X runs north along the long wall, +Y faces west.
const lime = paint(0xede9dc, 3),
  ivory = paint(0xfff9e9, 3),
  recess = paint(0x35373a, 14),
  roof = paint(0x367162, 2),
  tin = paint(0x75837d, 2),
  iron = paint(0x333735, 9),
  bronze = paint(0x624936, 9),
  gilt = paint(0xdcb04e, 9),
  glass = paint(0x38414a, 5);

function frame(angle) {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  return (u, d, z) => [c * u + s * d, s * u - c * d, z];
}

function ring(x, y, r, z, n = 16) {
  return Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n;
    return [x + r * Math.cos(a), y + r * Math.sin(a), z];
  });
}

function panel(m, p, color, x, X, d, z, Z) {
  m.face(color, [p(x, d, z), p(X, d, z), p(X, d, Z), p(x, d, Z)]);
}

// Vertical arch spandrels leave the opening empty through the full depth
// of the masonry. Half-arches meet at the pointed crown.
function arch(m, p, x, r, back, front, spring, rise, top) {
  const z = (t) => spring + rise * Math.sqrt(t);
  for (const sign of [-1, 1]) {
    const at = (i, d) => {
      const t = i / 6;
      return [p(x + sign * r * (1 - t), d, z(t)), p(x + sign * r * (1 - t), d, top)];
    };
    for (let i = 0; i < 6; i++) {
      const strip = (d) => {
        const a = at(i, d),
          b = at(i + 1, d);
        const points = [a[0], b[0], b[1], a[1]];
        return sign > 0 ? points.reverse() : points;
      };
      const a = strip(back),
        b = strip(front);
      m.face(ivory, a.slice().reverse());
      m.face(ivory, b);
      m.face(lime, [a[0], a[1], b[1], b[0]]);
    }
  }
}

function bell(m, x, y, z, size) {
  const profile = [
    [0.06, 0.12],
    [0.06, -0.4],
    [0.36, -0.5],
    [0.52, -0.74],
    [0.69, -1.47],
    [0.88, -1.66],
    [0.88, -1.8],
    [0.08, -1.82],
    [0.08, -2.08],
    [0.15, -2.17],
    [0.08, -2.26],
  ];
  let section;
  for (const [r, h] of profile.slice().reverse()) {
    const next = ring(x, y, r * size, z + h * size, 12);
    if (section) m.sides(bronze, section, next);
    else m.face(bronze, next.slice().reverse());
    section = next;
  }
  m.face(bronze, section);
}

function rail(m, p, x, X, d, z) {
  const n = Math.ceil((X - x) / 0.52);
  for (let i = 0; i <= n; i++) {
    const [u, v] = p(x + ((X - x) * i) / n, d, z);
    m.box(iron, u - 0.037, u + 0.037, v - 0.037, v + 0.037, z, z + 1.17);
  }
  for (const h of [0.26, 1.12]) {
    const edge = (t) => [p(x, t, z + h), p(X, t, z + h), p(X, t, z + h + 0.08), p(x, t, z + h + 0.08)];
    m.solid(iron, edge(d - 0.05), edge(d + 0.05));
  }
}

function lowerChurch(m) {
  m.box(lime, -10.12, 10.12, -5.13, 5.13, -1.6, 19.87);
  for (const z of [0.52, 18.86, 19.83]) m.box(ivory, -10.24, 10.24, -5.24, 5.24, z - 0.21, z);
  for (const side of [-1, 1]) {
    const end = frame((side * Math.PI) / 2);
    panel(m, end, recess, -1.88, 1.88, 10.15, 14.95, 17.1);
    const arc = Array.from({ length: 11 }, (_, i) =>
      end(1.88 * Math.cos((Math.PI * i) / 10), 10.15, 17.1 + 1.48 * Math.sin((Math.PI * i) / 10))
    );
    m.face(recess, arc);
    rail(m, end, -1.84, 1.84, 10.31, 14.95);
    panel(m, end, glass, -0.37, 0.37, 10.15, 5, 7.3);
    const front = frame(side > 0 ? 0 : Math.PI);
    for (const x of [-4.7, 4.7]) {
      const oculus = Array.from({ length: 12 }, (_, i) =>
        front(x + 0.5 * Math.cos((Math.PI * i) / 6), 5.17, 16.3 + 0.5 * Math.sin((Math.PI * i) / 6))
      );
      m.face(recess, oculus);
    }
    for (const x of [-9.7, 0, 9.7]) {
      const edge = (d) => [
        front(x - 0.25, d, 0),
        front(x + 0.25, d, 0),
        front(x + 0.25, d, 19.8),
        front(x - 0.25, d, 19.8),
      ];
      m.solid(ivory, edge(5.1), edge(5.33));
    }
  }
  const west = frame(Math.PI);
  for (const x of [-6.4, 6.4]) {
    for (const z of [4.1, 10.3]) panel(m, west, glass, x - 0.46, x + 0.46, 5.18, z, z + 2);
  }
  panel(m, west, recess, -1.24, 1.24, 5.4, 0.2, 3.54);
  m.face(recess, [west(-1.24, 5.4, 3.54), west(1.24, 5.4, 3.54), west(0, 5.4, 4.65)]);

  // The apse is offset to the north, facing the seminary across the lane.
  const apse = (z, lip) =>
    Array.from({ length: 13 }, (_, i) => {
      const t = (i * Math.PI) / 12;
      return [3.53 - 5.4 * Math.cos(t), -5.13 - (6.05 + lip) * Math.sin(t), z];
    });
  const base = apse(-1.6, 0);
  m.solid(lime, base, apse(5.68, 0));
  m.solid(ivory, apse(5.55, 0.18), apse(5.86, 0.22));
  m.solid(tin, apse(5.84, 0.53), [[3.53, -5.13, 8.48]]);
  for (const index of [2, 5, 8]) {
    const [x, y] = base[index],
      [X, Y] = base[index + 1];
    const p = (u, z) => [x + (X - x) * u + 0.04 * (Y - y), y + (Y - y) * u - 0.04 * (X - x), z];
    m.face(glass, [p(0.13, 1.36), p(0.87, 1.36), p(0.87, 4), p(0.69, 4.32), p(0.31, 4.32), p(0.13, 4)]);
  }
  // A low, tapering buttress reinforces the north end.
  const spur = (x, z) => [
    [10, -4.76, z],
    [x, -4.76, z],
    [x, -3.18, z],
    [10, -3.18, z],
  ];
  m.solid(lime, spur(11.42, -1.6), spur(10.27, 8.35));
  return [
    [-10.12, -5.13],
    ...base,
    [10.12, -5.13],
    [10.12, -4.76],
    [11.42, -4.76],
    [11.42, -3.18],
    [10.12, -3.18],
    [10.12, 5.13],
    [-10.12, 5.13],
  ];
}

function gallery(m) {
  for (const s of [-1, 1]) {
    for (const [x, X] of [
      [-10.12, -8.24],
      [-4.76, -2.1],
      [2.1, 4.76],
      [8.24, 10.12],
    ]) {
      const corner = Math.abs(x) > 8;
      const y = s * 5.13,
        Y = s * (corner ? 2.1 : 3.64);
      const a = Math.min(y, Y),
        b = Math.max(y, Y);
      m.box(lime, x, X, a, b, 19.78, 28.96);
      for (const z of [24.32, 28.83]) m.box(ivory, x - 0.08, X + 0.08, a - 0.1, b + 0.1, z - 0.22, z);
    }
    const p = frame(s === 1 ? Math.PI : 0);
    for (const x of [-6.5, 0, 6.5]) {
      const r = x === 0 ? 2.1 : 1.74;
      arch(m, p, x, r, 3.63, 5.13, x === 0 ? 25 : 24.08, x === 0 ? 2.98 : 2.39, 28.96);
      rail(m, p, x - r, x + r, 4.93, 19.84);
    }
    const pediment = (d) => [p(-4.27, d, 28.88), p(4.27, d, 28.88), p(0, d, 31.47)];
    m.solid(ivory, pediment(3.46), pediment(5.4));
    for (const sign of [-1, 1]) {
      const x = sign * 4.43;
      const e = (d) => [p(0, d, 31.41), p(x, d, 28.78), p(x, d, 29.03), p(0, d, 31.66)];
      m.solid(roof, e(sign > 0 ? 3.4 : 5.54), e(sign > 0 ? 5.54 : 3.4));
    }
    const end = frame((s * Math.PI) / 2);
    arch(m, end, 0, 2.1, 8.24, 10.12, 24.3, 2.34, 28.96);
    rail(m, end, -2.1, 2.1, 9.89, 19.84);
    for (const x of [-9.13, 9.13]) {
      const y = s * 4.12;
      m.box(ivory, x - 1.11, x + 1.11, y - 1.12, y + 1.12, 28.76, 29.55);
      m.solid(roof, ring(x, y, 1.15, 29.54, 8), [[x, y, 31.24]]);
      m.solid(gilt, ring(x, y, 0.24, 31.05, 8), ring(x, y, 0.24, 31.53, 8));
    }
  }
  for (const x of [-6.5, 0, 6.5]) {
    const z = x === 0 ? 25 : 24.1;
    for (const y of [-3.84, 3.84]) {
      m.box(iron, x - 2.35, x + 2.35, y - 0.18, y + 0.18, z - 0.13, z + 0.13);
      bell(m, x, y, z, x === 0 ? 1.46 : 1.05);
    }
  }
  const rectangle = (a, b, z) => [
    [-a, -b, z],
    [a, -b, z],
    [a, b, z],
    [-a, b, z],
  ];
  m.solid(roof, rectangle(10.27, 5.23, 28.93), rectangle(4.28, 4.06, 31.34));
  m.box(ivory, -4.3, 4.3, -4.16, 4.16, 31.32, 32, iron);
  for (let i = 0; i < 4; i++) rail(m, frame((i * Math.PI) / 2), -4.12, 4.12, 4.11, 32);
}

function clock(m, p) {
  const disk = (r, d, z) =>
    Array.from({ length: 24 }, (_, i) =>
      p(r * Math.cos((Math.PI * i) / 12), d, z + r * Math.sin((Math.PI * i) / 12))
    );
  m.solid(ivory, disk(1.04, 1.73, 38.69), disk(1.04, 2.96, 38.69));
  m.face(recess, disk(0.77, 3, 38.69));
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const at = (r, t) =>
      p(r * Math.sin(a) + t * Math.cos(a), 3.03, 38.69 + r * Math.cos(a) - t * Math.sin(a));
    m.face(gilt, [at(0.56, -0.038), at(0.56, 0.038), at(0.71, 0.038), at(0.71, -0.038)]);
  }
  for (const x of [-0.46, 0.31])
    m.face(gilt, [p(-0.07, 3.07, 38.67), p(0.07, 3.07, 38.67), p(x, 3.07, 39.1)]);
}

function lantern(m) {
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4;
    const x = 2.57 * Math.cos(a),
      y = 2.57 * Math.sin(a);
    m.solid(ivory, ring(x, y, 0.33, 32, 8), ring(x, y, 0.29, 37.22, 8));
    m.solid(ivory, ring(x, y, 0.29, 36.98, 8), ring(x, y, 0.45, 37.36, 8));
    arch(m, frame((i * Math.PI) / 4), 0, 0.81, 2.17, 2.62, 36.05, 0.92, 37.62);
  }
  const beam = frame(Math.PI / 8);
  const end = (d) => [beam(-2.57, d, 35.87), beam(2.57, d, 35.87), beam(2.57, d, 36.1), beam(-2.57, d, 36.1)];
  m.solid(iron, end(-0.09), end(0.09));
  bell(m, 0, 0, 36, 0.88);
  m.solid(ivory, ring(0, 0, 2.92, 37.31), ring(0, 0, 3.18, 37.84));
  let prev = ring(0, 0, 3.03, 37.82);
  for (const [r, z] of [
    [2.72, 38.53],
    [1.92, 39.62],
    [1, 40.31],
    [1.14, 40.53],
    [0.91, 41.01],
    [0.27, 41.46],
    [0.08, 43.32],
    [0.32, 43.61],
    [0.08, 43.92],
  ]) {
    const next = ring(0, 0, r, z);
    m.sides(z > 41.4 ? gilt : roof, prev, next);
    prev = next;
  }
  for (let i = 0; i < 4; i++) clock(m, frame((i * Math.PI) / 2));
  m.box(gilt, -0.07, 0.07, -0.07, 0.07, 43.84, 45.21);
  m.box(gilt, -0.54, 0.54, -0.06, 0.06, 44.58, 44.72);
}

export function belfry() {
  const m = new Mesh();
  const outline = lowerChurch(m);
  gallery(m);
  lantern(m);
  // OSM 45013547. Keep the original public anchor at the centre of the
  // whole footprint, including the apse. The gallery is over the nave.
  const centre = [-6.4, -427.2];
  const map = (x, y) => [-9.16 - 0.328 * x - 0.945 * y, -427.93 + 0.945 * x - 0.328 * y];
  for (let i = 0; i < m.vertices.length; i += 4) {
    const [u, v] = map(m.vertices[i], m.vertices[i + 1]);
    m.vertices[i] = u - centre[0];
    m.vertices[i + 1] = v - centre[1];
  }
  return { ...m.finish(), centre, walls: [outline.map(([x, y]) => map(x, y))] };
}
