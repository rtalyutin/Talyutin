import type { Vec2 } from '../contract.ts';
import { marketPlot, street as streetPoint } from './site.ts';
import { Mesh, shade, surface, stride, type Vec, type Finish } from '../strelka/geometry.ts';

// Local x goes down Kazanskaya, y towards the shops opposite. The adapters
// add the Y3D1 anchor, so only the barriers need absolute east/north here.
const stone: Vec = [0.646, 0.586, 0.501];
const ochre: Vec = [0.879, 0.716, 0.482];
const plaster: Vec = [0.934, 0.893, 0.796];
const shaded = shade(plaster, 0.8);
const shadow = shade(ochre, 0.76);
const glass: Vec = [0.182, 0.249, 0.271];
const walnut: Vec = [0.334, 0.216, 0.133];
const roof: Vec = [0.209, 0.368, 0.326];
const seam = shade(roof, 1.19);
const iron: Vec = [0.213, 0.235, 0.241];
const pi = Math.PI;
const step = 0.43;

function footprint(x: number, y: number, w: number, d: number): Vec2[] {
  return [
    [x - w / 2, y - d / 2],
    [x - w / 2, y + d / 2],
    [x + w / 2, y + d / 2],
    [x + w / 2, y - d / 2],
  ];
}

function column(m: Mesh, walls: Vec2[][], x: number, y: number, far: boolean) {
  walls.push(footprint(x, y, 0.88, 0.88));
  m.box([x, y, 0.723], [0.89, 0.89, 0.61], stone);
  if (far) {
    m.tube([x, y, 0.98], [x, y, 5.23], 0.345, 0.266, plaster, surface.matte, 6);
    m.box([x, y, 5.26], [0.84, 0.84, 0.27], plaster);
    return;
  }
  m.box([x, y, 1.052], [0.94, 0.94, 0.101], shaded);
  m.turn(
    x,
    y,
    [
      [1.1, 0.425, shaded],
      [1.214, 0.343, shaded],
      [4.89, 0.266, plaster],
      [5.123, 0.421, shaded],
    ],
    8
  );
  // Two volutes in low relief below the abacus.
  for (const a of [-0.333, 0.333])
    m.tube([x + a, y + 0.351, 5.135], [x + a, y + 0.439, 5.135], 0.14, 0, plaster, surface.matte, 6);
  m.box([x, y, 5.212], [0.936, 0.83, 0.249], plaster);
}

// A shopfront behind the gallery. The second light is independent of
// the rectangular timber doors. No lettering or named tenancies assumed.
function shop(m: Mesh, x: number, y: number, far: boolean) {
  const half = 1.06;
  const panel = (
    a: number,
    b: number,
    z: number,
    h: number,
    offset: number,
    c: Vec,
    f: Finish = surface.wood
  ) => {
    m.quad(
      [x + b, y + offset, z],
      [x + a, y + offset, z],
      [x + a, y + offset, h],
      [x + b, y + offset, h],
      c,
      f
    );
  };
  panel(-half, half, step, 3.38, 0.025, walnut);
  if (far) return;
  for (const side of [-1, 1]) {
    const u = side * half * 0.48;
    panel(u - 0.396 * half, u + 0.396 * half, 1.03, 3.245, 0.04, glass, surface.glass);
    panel(u - 0.35 * half, u + 0.35 * half, 0.56, 0.915, 0.044, shade(walnut, 1.31));
    panel(u - 0.406 * half, u + 0.406 * half, 2.5, 2.553, 0.06, walnut);
    panel(u - 0.025, u + 0.025, 1.015, 3.273, 0.055, walnut);
  }
  const pt = (a: number, r: number, d: number): Vec => [x + Math.cos(a) * r, y + d, 3.776 + Math.sin(a) * r];
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = (pi * i) / n,
      b = (pi * (i + 1)) / n;
    m.triangle(pt(0, 0, 0.03), pt(b, half, 0.03), pt(a, half, 0.03), glass, surface.glass);
    m.quad(
      pt(a, half, 0.06),
      pt(b, half, 0.06),
      pt(b, half + 0.095, 0.06),
      pt(a, half + 0.095, 0.06),
      shaded
    );
    if (i > 0 && i % 2 === 0)
      m.triangle(pt(a, 0.03, 0.067), pt(a + 0.034, half, 0.067), pt(a - 0.034, half, 0.067), walnut);
  }
  m.box([x, y + 0.063, 3.63], [2 * half + 0.37, 0.185, 0.16], shaded);
  for (const s of [-1, 1])
    panel(s * half + 0.066 * s - 0.065, s * half + 0.066 * s + 0.065, step, 3.5, 0.025, shade(walnut, 1.26));
}

// Open soffit, with a masonry face on both sides, a white reveal and
// an archivolt. Side walls and the two abutments are separate elements.
function arch(m: Mesh, x: number, y: number, r: number, d: number, far: boolean) {
  const p = (a: number, offset: number, rad = r): Vec => [
    x + Math.cos(a) * rad,
    y + offset,
    3.28 + Math.sin(a) * rad,
  ];
  const n = far ? 5 : 10;
  for (let i = 0; i < n; i++) {
    const a = (pi * i) / n,
      b = (pi * (i + 1)) / n;
    const u = p(a, 0),
      v = p(b, 0),
      s = p(a, -d),
      t = p(b, -d);
    m.quad(u, v, [v[0], y, 5.36], [u[0], y, 5.36], ochre);
    m.quad(t, s, [s[0], y - d, 5.36], [t[0], y - d, 5.36], shadow);
    m.quad(v, u, s, t, shaded);
    if (!far) m.quad(p(a, 0.012), p(b, 0.012), p(b, 0.012, r + 0.105), p(a, 0.012, r + 0.105), plaster);
  }
  if (!far) m.box([x, y + 0.034, 3.28 + r + 0.139], [0.264, 0.122, 0.29], plaster);
}

function portico(m: Mesh, w: number, front: number, x = 0) {
  const face = (y: number): Vec[] => [
    [x - w, y, 6.1],
    [x + w, y, 6.1],
    [x, y, 6.1 + Math.max(1.21, w * 0.245)],
  ];
  const [a, b, c] = face(front),
    [d, e, f] = face(front - 1.44);
  m.triangle(b, a, c, ochre);
  m.triangle(d, e, f, shadow);
  m.quad(a, d, f, c, roof, surface.sheet);
  m.quad(b, c, f, e, roof, surface.sheet);
  for (const p of [a, b]) m.tube(p, c, 0.13, 0.13, plaster, surface.matte, 5);
}

function mezzanine(m: Mesh, far: boolean) {
  m.box([0, -6.32, 8.314], [18.46, 13.55, 4.598], ochre);
  m.box([0, -6.32, 10.448], [19.02, 14.01, 0.316], plaster);
  m.box([0, 0.447, 11.31], [12.69, 0.448, 1.44], ochre);
  m.box([0, 0.447, 12.11], [12.92, 0.58, 0.18], plaster);
  const a: Vec = [-9.51, 0.685, 10.61],
    b: Vec = [9.51, 0.685, 10.61],
    c: Vec = [9.51, -13.325, 10.61],
    d: Vec = [-9.51, -13.325, 10.61];
  const l: Vec = [-4.39, -6.32, 14.1],
    r: Vec = [4.39, -6.32, 14.1];
  m.quad(b, a, l, r, roof, surface.sheet);
  m.triangle(c, b, r, roof, surface.sheet);
  m.quad(d, c, r, l, roof, surface.sheet);
  m.triangle(a, d, l, roof, surface.sheet);
  for (const x of [-7.36, 0, 7.36]) {
    const w = x === 0 ? 5.74 : 1.55;
    m.box([x, 0.497, 7.856], [w, 0.12, x === 0 ? 1.625 : 2.36], glass, surface.glass);
    if (far) continue;
    m.box([x, 0.581, 6.665], [w + 0.43, 0.277, 0.15], plaster);
    if (x === 0) {
      const p = (i: number, r: number): Vec => [
        Math.cos((i * pi) / 16) * r,
        0.562,
        8.666 + Math.sin((i * pi) / 16) * r * 0.48,
      ];
      for (let i = 0; i < 16; i++) {
        m.triangle([0, 0.562, 8.666], p(i + 1, 2.875), p(i, 2.875), glass, surface.glass);
        m.quad(p(i, 2.875), p(i + 1, 2.875), p(i + 1, 3.139), p(i, 3.139), plaster);
      }
      for (const v of [-1, 1]) m.box([v * 1.03, 0.6, 8.386], [0.255, 0.167, 3.426], plaster);
    } else {
      m.box([x, 0.582, 9.24], [w + 0.51, 0.3, 0.191], plaster);
    }
    for (const s of [-1, 1])
      m.box([x + s * (w / 2 + 0.088), 0.571, 7.85], [0.208, 0.26, x === 0 ? 1.833 : 2.49], plaster);
  }
  if (!far) {
    // The survey describes two semicircular dormers on the side slopes.
    for (const s of [-1, 1]) {
      const arc = (i: number, offset: number, r: number): Vec => [
        s * (8.306 - offset),
        -6.32 + s * r * Math.cos((i * pi) / 10),
        11.47 + r * Math.sin((i * pi) / 10),
      ];
      for (let i = 0; i < 10; i++) {
        m.triangle(arc(0, 0, 0), arc(i, 0, 0.91), arc(i + 1, 0, 0.91), glass, surface.glass);
        m.quad(arc(i, 0, 0.91), arc(i, 0, 1.065), arc(i + 1, 0, 1.065), arc(i + 1, 0, 0.91), shaded);
        m.quad(
          arc(i, 0, 1.065),
          arc(i, 1.836, 1.065),
          arc(i + 1, 1.836, 1.065),
          arc(i + 1, 0, 1.065),
          roof,
          surface.sheet
        );
      }
    }
    m.box([0, 0.539, 6.955], [18.46, 0.197, 0.191], plaster);
    for (const s of [-1, 1]) {
      for (const x of [5.66, 9.05]) m.box([s * x, 0.499, 8.195], [0.35, 0.203, 4.18], shaded);
    }
  }
}

type Wing = 'street' | 'lane' | 'bow' | 'end' | 'rear';
type Piece = { data: Float32Array; walls: Vec2[][] };

// Each wing is made in its own frame, with the column centres at y = 0.
// The eastern elevation of the surviving northern wing follows Order 406
// (25 March 2020). Its proportions, but not its survey dimensions, are used
// as analogues for the lost southern wing seen from the bell tower in 1918.
function wing(bays: number, length: number, kind: Wing, far: boolean): Piece {
  const m = new Mesh(),
    walls: Vec2[][] = [];
  const h = length / 2,
    pitch = length / bays;
  const street = kind === 'street',
    rear = kind === 'rear';
  const lane = kind === 'lane',
    bow = kind === 'bow';
  const left = lane ? -h : -h + 3.45,
    right = bow ? h : h - 3.45;
  const trunk = street || rear;
  const gate = trunk ? 1.39 : 0;
  // Split long edges where the wing follows the curve beside the rotunda.
  const breaks = (l: number, r: number) => {
    const pieces = [l];
    if (bow) for (let x = 0; x < r - 0.1; x += 3.5) if (x > l + 0.1) pieces.push(x);
    pieces.push(r);
    return pieces;
  };
  const block = (l: number, r: number, y: number, d: number, z: number, top: number, c: Vec) => {
    const xs = breaks(l, r);
    for (let i = 1; i < xs.length; i++)
      m.box([(xs[i - 1] + xs[i]) / 2, y, (z + top) / 2], [xs[i] - xs[i - 1], d, top - z], c);
  };
  function body(a: number, b: number) {
    const xs = breaks(a, b);
    walls.push([...xs.map((x): Vec2 => [x, -3.45]), ...xs.reverse().map((x): Vec2 => [x, -13])]);
    block(a, b, -8.225, 9.55, -1.23, 6.05, shadow);
    block(a, b, -13.036, 0.1, 0.22, 0.71, stone);
  }
  if (trunk) {
    body(left, -gate);
    body(gate, right);
    arch(m, 0, -3.45, gate, 9.55, far);
    block(-gate, gate, -8.225, 9.55, 5.36, 6.08, ochre);
    block(-gate, gate, -8.225, 9.55, -1.2, step, stone);
  } else body(lane ? -h : -h + 13, bow ? h : h - 13);
  // A stone gallery with two low risers and a darker soffit, above grade.
  const lo = lane ? -h - 0.52 : -h + (trunk ? -0.56 : 3.45);
  const hi = bow ? h + 0.52 : h - (trunk ? -0.56 : 3.45);
  block(lo, hi, -1.445, 4.01, -1.32, step, stone);
  block(lo, hi, 0.72, 0.345, -1.19, 0.233, shade(stone, 0.91));
  block(lo, hi, -1.413, 4.007, 5.29, 5.96, shaded);
  block(-h - 0.55, h + 0.55, 0, 1.08, 5.35, 6.04, plaster);
  block(-h - 0.83, h + 0.83, 0, 1.664, 5.89, 6.11, plaster);
  if (!far) {
    block(-h - 0.65, h + 0.65, 0, 1.31, 5.73, 5.84, shaded);
    block(-h - 0.63, h + 0.63, 0, 1.249, 5.32, 5.43, shaded);
    block(-h - 0.85, h + 0.85, 0, 1.705, 6.095, 6.16, seam);
    block(lo, hi, 0.521, 0.164, 0.354, 0.459, shaded);
    block(lo, hi, -1.299, 3.54, 0.409, 0.444, shade(stone, 1.11));
  }
  const corner = (i: number) => (i === 0 && !lane) || (i === bays - 1 && !bow);
  const vault = (i: number) =>
    i >= 0 && i < bays && (corner(i) || (street && Math.abs(i + 0.5 - bays / 2) < 2.5) || (lane && i < 3));
  for (let i = 0; i <= bays; i++) {
    const x = -h + i * pitch;
    if (vault(i - 1) || vault(i)) {
      if (trunk || (i !== 0 && i !== bays) || (lane && i === 0)) {
        walls.push(footprint(x, 0, 1.04, 1.04));
        m.box([x, 0, 2.875], [0.91, 1, 4.97], ochre);
        m.box([x, 0, 0.721], [1.031, 1.03, 0.59], stone);
        if (!far) {
          m.box([x, 0, 1.049], [1.133, 1.117, 0.144], plaster);
          m.box([x, 0, 3.244], [1.172, 1.158, 0.155], plaster);
          for (let j = 0; j < 5; j++) {
            const z = 1.427 + j * 0.366;
            m.quad(
              [x + 0.451, 0.519, z],
              [x - 0.451, 0.519, z],
              [x - 0.451, 0.519, z + 0.024],
              [x + 0.451, 0.519, z + 0.024],
              shadow
            );
          }
        }
      }
    } else column(m, walls, x, 0, far);
    if (i === bays) break;
    const mid = x + pitch * 0.5;
    if (vault(i)) {
      arch(m, mid, 0.5, pitch / 2 - 0.455, 1, far);
      if (corner(i)) portico(m, 2.49, 0.871, mid);
    }
    if (!corner(i) && !(trunk && Math.abs(mid) < 0.1)) {
      shop(m, mid, -3.45, far);
      if (!far && i > 1) {
        m.box([x, -3.392, 2.868], [0.421, 0.164, 4.95], shaded);
        m.box([x, -3.342, 4.979], [0.626, 0.232, 0.207], plaster);
      }
    }
    if (!far && x > -h + 13 && x < h - 13 && (!trunk || Math.abs(x) > gate + 0.56))
      m.box([x, -13.042, 3.21], [1.12, 0.132, 1.824], glass, surface.glass);
  }

  // Mitred hipped roof, with raised seams carried to the ridge. Free
  // ends on Torgovy Lane and by the rotunda close against a gable.
  const l = lane ? -h - 0.83 : -h + 6.11,
    r = bow ? h + 0.83 : h - 6.11;
  const xs = breaks(l, r);
  const ridge = (x: number): Vec => [x, -6.11, 9.7];
  const front = (x: number): Vec => [x, 0.83, 6.12];
  const back = (x: number): Vec => [x, -13, 6.05];
  for (let i = 1; i < xs.length; i++) {
    const a = xs[i - 1],
      b = xs[i];
    m.quad(front(b), front(a), ridge(a), ridge(b), roof, surface.sheet);
    m.quad(
      back(!lane && i === 1 ? -h + 13 : a),
      back(!bow && i === xs.length - 1 ? h - 13 : b),
      ridge(b),
      ridge(a),
      shade(roof, 0.92),
      surface.sheet
    );
    if (!far) m.tube(ridge(a), ridge(b), 0.069, 0.069, seam, surface.sheet, 5);
  }
  const west = front(-h - 0.83),
    east = front(h + 0.83);
  if (!lane) {
    m.triangle(front(l), west, ridge(l), roof, surface.sheet);
  } else m.triangle(west, back(l), ridge(l), shadow);
  if (!bow) {
    m.triangle(east, front(r), ridge(r), roof, surface.sheet);
  } else m.triangle(east, ridge(r), back(r), shadow);
  if (!far) {
    for (let x = l + 0.4; x < r; x += 0.82) {
      if (street && Math.abs(x) < 9.53) continue;
      m.quad(front(x + 0.034), front(x), [x, -6.11, 9.741], [x + 0.034, -6.11, 9.741], seam, surface.sheet);
    }
  }
  if (street) mezzanine(m, far);
  const data = m.data;
  if (bow) {
    const sweep = (x: number) => 0.014 * Math.max(0, x) ** 2;
    for (let i = 0; i < data.length; i += stride) {
      // Transform normals by the inverse transpose of the local shear.
      data[i + 1] += sweep(data[i]);
      const nx = data[i + 3] - 0.028 * Math.max(0, data[i]) * data[i + 4];
      const length = Math.hypot(nx, data[i + 4], data[i + 5]);
      data[i + 3] = nx / length;
      data[i + 4] /= length;
      data[i + 5] /= length;
    }
    for (const ring of walls) for (const p of ring) p[1] += sweep(p[0]);
  }
  return { data, walls };
}

// No second storey under the six-column portico. The sections and the
// D-shaped plan in Order 1095 (29 June 2022) show an octagonal core, two
// curved wings, a low roof over the gallery and a separate ribbed dome.
function rotunda(far: boolean): Piece {
  const m = new Mesh(),
    walls: Vec2[][] = [];
  const base = (r: number, front: number, z: number, low: number) => {
    const ring: Vec2[] = [
      [r, front],
      [r, -2],
    ];
    for (let i = 1; i <= 16; i++) ring.push([r * Math.cos((i * pi) / 16), -2 - r * Math.sin((i * pi) / 16)]);
    ring.push([-r, front]);
    for (let i = 0; i < ring.length; i++) {
      const [x, y] = ring[i],
        [u, v] = ring[(i + 1) % ring.length];
      m.triangle([0, 0, z], [u, v, z], [x, y, z], stone);
      m.quad([u, v, low], [x, y, low], [x, y, z], [u, v, z], stone);
    }
  };
  base(11.73, 8.48, 0.224, -1.15);
  base(11.365, 8.162, step, 0.224);
  m.box([0, 10.06, -0.435], [17.384, 4.35, 1.318], stone);
  m.box([0, 10.01, 0.327], [16.826, 3.713, 0.206], shade(stone, 1.088));
  for (let i = 0; i < 6; i++) column(m, walls, (i - 2.5) * 2.948, 10.92, far);
  for (const s of [-1, 1]) {
    column(m, walls, s * 4.429, 7.88, far);
    column(m, walls, s * 10.21, 1.13, far);
    for (const x of [s * 10.21, s * 7.37]) {
      const ax = x === s * 7.37 ? [7.88] : [7.88, 4.464];
      for (const y of ax) {
        walls.push(footprint(x, y, 0.986, 0.986));
        m.box([x, y, 2.911], [0.916, 0.926, 4.965], ochre);
        m.box([x, y, 0.697], [1.086, 1.044, 0.542], stone);
        m.box([x, y, 5.206], [1.073, 1.045, 0.24], plaster);
      }
    }
  }
  for (const s of [-1, 1]) {
    arch(m, s * 8.796, 8.343, 0.963, 0.926, far);
  }
  for (let i = 0; i < 8; i++) {
    const a = (pi * i) / 7;
    column(m, walls, 10.21 * Math.cos(a), -2 - 10.21 * Math.sin(a), far);
  }
  // Only the envelope enclosing the core and its curved wings is solid.
  // Leave the covered walk and the area under the portico accessible.
  const body: Vec2[] = [
    [7.402, 4.46],
    [7.402, -2],
  ];
  const n = 8;
  for (let i = 1; i <= n; i++)
    body.push([7.402 * Math.cos((i * pi) / n), -2 - 7.402 * Math.sin((i * pi) / n)]);
  body.push([-7.402, 4.46]);
  walls.push(body);
  for (let i = 0; i < body.length; i++) {
    const [x, y] = body[i],
      [u, v] = body[(i + 1) % body.length];
    const a: Vec = [x, y, step],
      b: Vec = [u, v, step],
      c: Vec = [u, v, 6.12],
      d: Vec = [x, y, 6.12];
    m.quad(b, a, d, c, shadow);
    m.triangle([0, 0, 6.12], c, d, roof, surface.sheet);
    if (i === body.length - 1) {
      for (const offset of [-6.01, -3.01, 0, 3.01, 6.01]) shop(m, offset, 4.46, far);
      continue;
    }
    const l = Math.hypot(u - x, v - y);
    const at = (t: number, z: number, out: number): Vec => [
      x + ((u - x) * t - (v - y) * out) / l,
      y + ((v - y) * t + (u - x) * out) / l,
      z,
    ];
    const windows = l > 5 ? 2 : 1;
    for (let j = 0; j < windows; j++) {
      const mid = (l * (j + 0.5)) / windows;
      const panel = (w: number, start: number, top: number, out: number, c: Vec) =>
        m.quad(
          at(mid + w, start, out),
          at(mid - w, start, out),
          at(mid - w, top, out),
          at(mid + w, top, out),
          c,
          surface.glass
        );
      panel(0.721, 1.081, 3.888, 0.045, glass);
      if (!far) {
        panel(0.824, 0.997, 1.127, 0.106, plaster);
        panel(0.045, 1.098, 3.888, 0.083, walnut);
        panel(0.765, 2.94, 3.04, 0.081, walnut);
        for (let k = 0; k < 8; k++) {
          const p = (a: number, r: number): Vec =>
            at(mid + r * Math.cos((a * pi) / 8), 3.888 + r * Math.sin((a * pi) / 8), 0.044);
          m.triangle(at(mid, 3.888, 0.044), p(k + 1, 0.721), p(k, 0.721), glass, surface.glass);
          m.quad(p(k, 0.721), p(k + 1, 0.721), p(k + 1, 0.84), p(k, 0.84), plaster);
        }
      }
    }
  }
  const edge = (i: number, r: number, z: number): Vec => [
    r * Math.cos((i * pi) / 16),
    -2 - r * Math.sin((i * pi) / 16),
    z,
  ];
  for (let i = 0; i < 16; i++) {
    const p = (x: number, r: number, z: number) => edge(i + x, r, z);
    m.quad(p(1, 11, 5.32), p(0, 11, 5.32), p(0, 11, 6.1), p(1, 11, 6.1), plaster);
    m.quad(p(1, 11.141, 5.926), p(0, 11.141, 5.926), p(0, 11.141, 6.143), p(1, 11.141, 6.143), shaded);
    m.quad(p(0, 11, 5.32), p(1, 11, 5.32), p(1, 7.2, 5.32), p(0, 7.2, 5.32), shaded);
    m.quad(p(0, 11.141, 5.926), p(1, 11.141, 5.926), p(1, 11, 5.926), p(0, 11, 5.926), shaded);
    m.quad(p(1, 11.141, 6.143), p(0, 11.141, 6.143), p(0, 7.12, 6.93), p(1, 7.12, 6.93), roof, surface.sheet);
    if (!far) m.tube(p(0, 11.141, 6.143), p(0, 7.12, 6.93), 0.034, 0.034, seam, surface.sheet, 4);
  }
  m.box([0, 3.33, 5.708], [22, 10.66, 0.794], plaster);
  m.box([0, 3.41, 6.037], [22.28, 10.823, 0.197], shaded);
  for (const s of [-1, 1]) {
    const a: Vec = [s * 11.141, -2, 6.143],
      b: Vec = [s * 7.12, -2, 6.93];
    const c: Vec = [s * 7.12, 8.805, 6.93],
      d: Vec = [s * 11.141, 8.805, 6.143];
    const f: Vec = [s * 7.12, 8.805, 6.114];
    const g: Vec = [s * 7.12, -2, 6.114];
    if (s === 1) {
      m.quad(a, d, c, b, roof, surface.sheet);
      m.triangle(c, d, f, roof, surface.sheet);
      m.quad(c, f, g, b, roof, surface.sheet);
    } else {
      m.quad(a, b, c, d, roof, surface.sheet);
      m.triangle(d, c, f, roof, surface.sheet);
      m.quad(c, b, g, f, roof, surface.sheet);
    }
    if (!far)
      for (let y = -1.52; y < 8.7; y += 0.941)
        m.tube([s * 11.141, y, 6.148], [s * 7.12, y, 6.94], 0.028, 0.028, seam, surface.sheet, 4);
  }
  m.box([0, 3.352, 6.323], [14.25, 10.7, 0.445], roof, surface.sheet);
  m.box([0, 9.842, 5.733], [15.944, 3.61, 0.841], plaster);
  m.box([0, 9.938, 5.974], [16.146, 3.82, 0.262], shaded);
  portico(m, 8.271, 11.995);
  for (const s of [-1, 1]) {
    const x = 8.271 * s;
    const a: Vec = [x, 10.555, 6.109],
      b: Vec = [x, 1.149, 6.109],
      c: Vec = [0, 1.149, 8.127],
      d: Vec = [0, 10.555, 8.127];
    if (s === 1) m.quad(a, d, c, b, roof, surface.sheet);
    else m.quad(a, b, c, d, roof, surface.sheet);
  }
  const profile: [number, number, Vec, typeof surface.sheet][] = [
    [6.004, 7.68, roof, surface.sheet],
    [6.862, 7.68, roof, surface.sheet],
    [7.771, 6.622, roof, surface.sheet],
    [8.704, 5.038, roof, surface.sheet],
    [9.476, 3.028, roof, surface.sheet],
    [9.872, 1.093, roof, surface.sheet],
    [10.26, 0.674, roof, surface.sheet],
    [10.541, 0.457, seam, surface.sheet],
    [10.74, 0, roof, surface.sheet],
  ];
  m.turn(0, -2, profile, far ? 12 : 28);
  if (!far) {
    for (let i = 0; i < 14; i++) {
      const a = ((i + 0.25) * pi) / 7;
      const p = ([z, r]: (typeof profile)[number]): Vec => [r * Math.cos(a), -2 + r * Math.sin(a), z + 0.023];
      for (let j = 2; j < profile.length - 2; j++)
        m.tube(p(profile[j - 1]), p(profile[j]), 0.028, 0.028, seam, surface.sheet, 4);
    }
  }
  m.turn(
    0,
    -2,
    [
      [10.63, 0.127, iron],
      [11.28, 0.071, iron],
      [11.541, 0.216, stone],
      [11.872, 0.068, stone],
      [14.025, 0.018, iron],
    ],
    6
  );
  m.triangle([0, -2, 13.34], [1.238, -2, 13.684], [0, -2, 13.798], iron, surface.iron);
  m.triangle([0, -2, 13.798], [1.238, -2, 13.684], [0, -2, 13.34], iron, surface.iron);
  return { data: m.data, walls };
}

export function yard(id: number, year: number, far: boolean): Piece | undefined {
  if (id !== 15845 && id !== 16396 && id !== 42586) return;
  if (id === 42586 && year >= 1918) return;
  const plot = marketPlot(id, year);
  if (!plot) return;
  const anchor: Vec2 = [plot[3], plot[4]];
  const pieces: Float32Array[] = [],
    walls: Vec2[][] = [];
  const [u0, v0] = streetPoint(0, 0),
    [u1, v1] = streetPoint(1, 0);
  const base = Math.atan2(v1 - v0, u1 - u0);
  const add = ({ data, walls: rings }: Piece, x = 0, y = 0, turn = 0) => {
    const a = Math.cos(base + turn),
      b = Math.sin(base + turn);
    const dx = Math.cos(base) * x - Math.sin(base) * y,
      dy = Math.sin(base) * x + Math.cos(base) * y;
    for (let i = 0; i < data.length; i += stride) {
      const u = data[i],
        v = data[i + 1],
        nx = data[i + 3],
        ny = data[i + 4];
      data[i] = dx + a * u - b * v;
      data[i + 1] = dy + b * u + a * v;
      data[i + 3] = a * nx - b * ny;
      data[i + 4] = b * nx + a * ny;
    }
    for (const ring of rings)
      walls.push(
        ring.map(([u, v]): Vec2 => [anchor[0] + dx + a * u - b * v, anchor[1] + dy + b * u + a * v])
      );
    pieces.push(data);
  };
  if (id === 16396) add(rotunda(far));
  else if (id === 15845) {
    // Dimensions to the outside of the cornice: 100.3 x 27.2 / 33.1 m.
    add(wing(27, 98.64, 'street', far), -2.59, 12.67);
    add(wing(7, 25.54, 'lane', far), -51.91, -0.1, pi / 2);
    add(wing(10, 31.44, 'bow', far), 46.73, -3.05, -pi / 2);
  } else {
    // Conjectural return walls, on the southern site only. Leave the
    // middle of the block open and the two opposing passages traversable.
    const x = -4,
      y = 2.79,
      w = 80.5,
      d = 49;
    add(wing(23, w, 'street', far), x, y + d / 2);
    add(wing(23, w, 'rear', far), x, y - d / 2, pi);
    add(wing(13, d, 'end', far), x - w / 2, y, pi / 2);
    add(wing(13, d, 'end', far), x + w / 2, y, -pi / 2);
  }
  if (pieces.length === 1) return { data: pieces[0], walls };
  const data = new Float32Array(pieces.reduce((n, a) => n + a.length, 0));
  let i = 0;
  for (const a of pieces) {
    data.set(a, i);
    i += a.length;
  }
  return { data, walls };
}
