import type { Point } from './plan.ts';
import { type Support } from './alignment.ts';
import { shade, surface, type Vec } from './geometry.ts';
import { paint, type Registration, type Structure } from './structures.ts';
import { House, Face, bays, ochre, biscuit, coral, zinc, verdigris } from './frontage.ts';
import { gardenAt, gardenAngle } from './parade.ts';
import size from './dimensions.json' with { type: 'json' };

const { chalk, iron, plaster, wood, stone } = paint;
export const landlords = {
  karpychev: { key: 'house-w75391476', source: [615.0575, -307.3261], triangles: 202 },
  razumov: { key: 'house-w150378420', source: [607.425, -256.055], triangles: 300 },
  tolga: { key: 'house-w44900367', source: [556.84387, -208.57095], triangles: 219 },
  opposite: { key: 'house-w141481175', source: [553.01355, -35.00261], triangles: 254 },
  post: { key: 'house-w140954792', source: [403.592, -157.337], triangles: 344 },
  andropova: { key: 'house-w150378418', source: [311.96594, -155.28989], triangles: 302 },
  gymnasium: { key: 'house-w140954750', source: [335.98712, -101.49194], triangles: 268 },
  smoliny: { key: 'house-w140954751', source: [296.78543, -124.60674], triangles: 204 },
} satisfies Record<string, Registration>;

function karpychev(level: Support) {
  const w = size['T31.01'],
    d = 10.67,
    h = 8.118;
  const house = new House(landlords.karpychev, level, gardenAngle + 0.474, gardenAt(-47.74, -217.11));
  const f = house.body(0, 0, w, d, h, biscuit);
  const extension = w * 0.2; // The right-hand three bays are within the enlarged frontage.
  f.trim(0, 4.059, w + 0.073, 0.18, 0.18, chalk);
  for (const x of [extension, -w * 0.5 + 0.327, w * 0.5 - 0.327])
    f.trim(x, 4.15, 0.488, 6.928, 0.143, plaster);
  for (const [i, x] of bays(10, w * 0.0978).entries()) {
    f.window(x, 2.284, 1.116, 1.678, 'plain');
    f.window(x, 5.896, 1.198, 2.084);
    if (i < 7) f.trim(x, 7.201, 1.468, 0.095, 0.135, chalk);
  }
  house.returns(0, 0, w, d, [2.284, 5.896], 4);
  house.ridge(0, 0, w, d, h, 2.678, verdigris, 3);
  house.gate(w / 2 + 1.916, -d / 2 + 0.24, 3.54, 2.315);
  return house.finish();
}

export const razBays = [
  -7.218 - size['T31.05'],
  -7.218,
  -4.731,
  -2.36,
  0,
  2.36,
  4.731,
  7.218,
  7.218 + size['T31.05'],
];
export const bracketXs = bays(4, size['T31.06'] * 0.295);
function balcony(house: House, x0: number, front: number, z: number) {
  const m = house.m,
    w = size['T31.06'],
    depth = size['T31.07'];
  const edge = front - depth;
  m.box([x0, front - depth / 2, z - 0.104], [w, depth, 0.209], shade(stone, 1.07));
  for (const dx of bracketXs) {
    const x = x0 + dx;
    m.box([x, front - 0.115, z - 0.648], [0.273, 0.234, 0.935], iron, surface.iron);
    m.tube([x, front - 0.187, z - 1.026], [x, edge + 0.181, z - 0.178], 0.093, 0.082, iron, surface.iron, 6);
    m.tube([x, front - 0.183, z - 0.523], [x, edge + 0.561, z - 0.167], 0.046, 0.043, iron, surface.iron, 6);
  }
  for (const dz of [0.106, 0.858, 1.016]) {
    m.box([x0, edge + 0.05, z + dz], [w, 0.08, 0.063], iron, surface.iron);
    for (const s of [-1, 1])
      m.box([x0 + s * (w / 2 - 0.046), front - depth / 2, z + dz], [0.084, depth, 0.063], iron, surface.iron);
  }
  for (let i = 0; i <= 36; i++) {
    const x = x0 + (i / 36 - 0.5) * (w - 0.084);
    const a = i % 6 === 0 ? 0.067 : 0.026;
    m.box([x, edge + 0.05, z + 0.5], [a, 0.047, 1.015], iron, surface.iron);
    if (i % 2 === 1) {
      for (const s of [-1, 1]) {
        m.tube(
          [x, edge + 0.05, z + 0.218],
          [x + s * 0.186, edge + 0.05, z + 0.485],
          0.022,
          0.021,
          iron,
          surface.iron,
          4
        );
        m.tube(
          [x + s * 0.186, edge + 0.05, z + 0.485],
          [x, edge + 0.05, z + 0.736],
          0.021,
          0.022,
          iron,
          surface.iron,
          4
        );
      }
    }
  }
  for (const s of [-1, 1])
    for (let i = 1; i <= 6; i++)
      m.box(
        [x0 + s * (w / 2 - 0.046), edge + (depth * i) / 7, z + 0.5],
        [0.047, 0.041, 1.014],
        iron,
        surface.iron
      );
}

// The measured length to the corner already belongs to the whole. Read
// the small remainder as a recessed return with an entrance of its own.
function razumov(level: Support) {
  const whole = size['T31.02'],
    w = size['T31.03'],
    d = 14.885,
    h = size['T31.04'],
    side = whole - w;
  const house = new House(
    landlords.razumov,
    level,
    gardenAngle + Math.PI * 0.5 + 0.147,
    gardenAt(-24.251, -171.62)
  );
  const centre = -side * 0.5,
    front = -d / 2;
  const f = house.body(centre, 0, w, d, h, ochre);
  house.body(w / 2, 1.324, side, d - 2.648, h - 1.132, shade(ochre, 0.917)).door(0, 0.095, 1.347, 2.616);
  house.ridge(w / 2, 1.324, side, d - 2.648, h - 1.132, 0.961, zinc, 0);
  f.trim(0, 4.737, w + 0.082, 0.246, 0.235, chalk);
  f.trim(0, 8.981, w + 0.208, 0.162, 0.213, chalk);
  for (const dx of [-w * 0.5 + 0.26, -6.018, 6.018, w * 0.5 - 0.26]) {
    f.trim(dx, 4.837, 0.411, 7.915, 0.172, plaster);
    for (const z of [1.029, 4.55, 5.033, 8.764]) f.trim(dx, z, 0.548, 0.224, 0.183, chalk);
  }
  for (const [i, x] of razBays.entries()) {
    f.window(x, 2.719, 1.164, 1.964, 'plain');
    f.window(x, 6.957, 1.324, i === 4 ? 3.415 : 2.516, i >= 2 && i <= 6 ? 'arched' : 'square');
    if (i !== 4) f.trim(x, 5.293, 1.289, 0.264, 0.058, shade(ochre, 0.949));
  }
  house.returns(centre, 0, w, d, [2.697, 6.962], 5);
  house.ridge(centre, 0, w, d, h, 3.179, zinc, 3);
  house.yard(centre, d / 2, w, [2.697, 6.962], 8, 1);
  f.pediment(0, h - 0.118, 8.62, 1.676, shade(ochre, 0.959));
  balcony(house, centre, front, 4.91);
  house.gate(whole / 2 + 1.862, front + 3.173, 3.529, 2.27);
  return house.finish();
}

// One curved quadrant connects two straight street faces. The chamfer in
// Smoliny uses the same cut, with one segment and the opposite corner.
export function corner(
  house: House,
  x: number,
  y: number,
  w: number,
  d: number,
  h: number,
  r: number,
  n: number,
  c: Vec
) {
  const m = house.m,
    a = x - w / 2,
    b = y - d / 2;
  const ring: Point[] = [[a, b]];
  for (let i = 0; i <= n; i++) {
    const t = (i / n - 1) * Math.PI * 0.5;
    ring.push([a + w - r + r * Math.cos(t), b + r + r * Math.sin(t)]);
  }
  ring.push([a + w, b + d], [a, b + d]);
  house.walls.push(ring.map(([u, v]) => house.world(u, v)));
  for (let j = 0; j < ring.length; j++) {
    const p = ring[j],
      q = ring[(j + 1) % ring.length];
    const row = (t: Point, z: number): Vec => [...t, z];
    for (const [lo, hi, tone] of [
      [-0.759, 0.537, stone],
      [0.537, 0.692, plaster],
      [0.692, h - 0.365, c],
      [h - 0.365, h - 0.209, plaster],
      [h - 0.209, h, chalk],
    ] as const)
      m.quad(row(p, lo), row(q, lo), row(q, hi), row(p, hi), tone);
    m.triangle(row(p, h), row(q, h), [x, y, h], paint.slate, surface.iron);
  }
  const rise = Math.min(2.846, d * 0.237);
  const run = Math.max(0, w * 0.5 - d * 0.468);
  const start: Vec = [x - run, y, h + rise],
    end: Vec = [x + run, y, h + rise];
  for (let j = 0; j < ring.length; j++) {
    const left: Vec = [...ring[j], h],
      right: Vec = [...ring[(j + 1) % ring.length], h];
    if (j === 0) m.quad(left, right, end, start, zinc, surface.iron);
    else if (j === n + 2) m.quad(left, right, start, end, zinc, surface.iron);
    else m.triangle(left, right, j === ring.length - 1 ? start : end, zinc, surface.iron);
  }
  return new Face(m, [x, b]);
}

function tolga(level: Support) {
  const w = size['T31.08'],
    d = size['T31.09'],
    r = 2.27;
  const house = new House(
    landlords.tolga,
    level,
    gardenAngle + Math.PI * 0.5 + 0.187,
    gardenAt(-34.05, -103.58)
  );
  const f = corner(house, 0, 0, w + r, d, 7.56, r, 7, shade(plaster, 1.016));
  f.trim(-r / 2, 3.888, w, 0.176, 0.162, plaster);
  for (const x of bays(8, w / 8.13, -r / 2)) {
    f.window(x, 2.299, 1.091, 1.633, 'plain');
    f.window(x, 5.683, 1.167, 1.905);
  }
  const short = new Face(house.m, [(w + r) * 0.5, r * 0.5], Math.PI * 0.5);
  // ГАЯО АВД П1-1190. Three axes on the straight part of the end
  // wall and one on the rounded return facing the garden gate.
  for (const x of bays(3, 2.027)) for (const z of [2.28, 5.68]) short.window(x, z, 1.01, 1.769, 'plain');
  const cornerBay = new Face(
    house.m,
    [(w - r) / 2 + r * Math.SQRT1_2, r - d / 2 - r * Math.SQRT1_2],
    Math.PI / 4
  );
  for (const z of [2.28, 5.68]) cornerBay.window(0, z, 0.923, 1.751, 'plain');
  f.pediment(-r / 2, 7.413, 8.314, 1.593, plaster);
  f.panel(-r / 2, 0.132, 8.024, 0.512, 0.416, paint.panes);
  const end = new Face(house.m, [-(w + r) / 2, 0], -Math.PI / 2);
  for (const x of bays(4, 2.025)) for (const z of [2.28, 5.68]) end.window(x, z, 1.032, 1.769, 'plain');
  const wing = w * 0.5 - 2.27;
  house.body(wing, d * 0.5 + 2.768, 6.574, 5.536, 6.715, biscuit);
  house.ridge(wing, d * 0.5 + 2.768, 6.574, 5.536, 6.715, 1.584, zinc, 0);
  house.yard(wing, d / 2 + 5.536, 6.574, [2.09, 5.115], 2, 0);
  house.yard(-3.514, d / 2, w - 5.095, [2.28, 5.68], 6, 1);
  house.chimney(-4.68, 0.7, 9.471);
  house.gate(-(w + r) * 0.5 - 2.127, -d * 0.5 + 0.118, 3.88, 2.145);
  return house.finish();
}

function opposite(level: Support) {
  const w = size['T31.20'],
    d = size['T31.21'],
    h = size['T31.22'];
  const house = new House(landlords.opposite, level, gardenAngle - Math.PI / 2, gardenAt(66.08, 36.742));
  const f = house.body(0, 0, w, d, h, plaster);
  for (const x of bays(5, 2.822)) {
    f.window(x, 1.391, 1.081, 0.935, 'plain');
    f.window(x, 4.291, 1.152, 1.893);
    f.window(x, 7.953, 1.142, 1.762);
  }
  for (const z of [2.632, 6.148]) f.trim(0, z, w + 0.142, 0.218, 0.14, chalk);
  for (const sign of [-1, 1]) {
    const side = new Face(house.m, [sign * w * 0.5, 0], sign * Math.PI * 0.5);
    for (const x of bays(3, 2.762)) {
      side.window(x, 1.378, 1.067, 0.925, 'plain');
      side.window(x, 4.294, 1.132, 1.852, 'plain');
      side.window(x, 7.965, 1.132, 1.803, 'plain');
    }
  }
  house.ridge(0, 0, w, d, h, 2.737, zinc, 2);
  const gate = size['T31.26'];
  house.gate(-w * 0.5 + 0.164, d / 2 + gate * 0.5, gate, 2.373, true);
  const length = size['T31.23'],
    depth = size['T31.24'],
    high = size['T31.25'];
  const front = d * 0.5 + gate,
    x0 = (length - w) * 0.5,
    y0 = front + depth * 0.5;
  const left = -w * 0.5,
    right = left + length;
  const m = house.m;
  const eave = high * 0.666;
  house.wall(x0, y0, length, depth);
  m.box([x0, y0, eave / 2 - 0.117], [length, depth, eave + 0.234], shade(wood, 0.63), surface.wood);
  for (const x of bays(7, length / 7, x0)) {
    m.box([x, front - 0.04, 1.12], [2.471, 0.104, 2.537], shade(wood, 0.426), surface.wood);
    for (const u of bays(12, 0.192, x))
      m.box(
        [u, front - 0.132, 1.098],
        [0.184, 0.084, 2.43],
        shade(wood, 0.795 + 0.126 * Math.sin(u * 2.9)),
        surface.wood
      );
    for (const z of [0.378, 1.862])
      m.box([x, front - 0.213, z], [2.395, 0.073, 0.135], shade(wood, 0.71), surface.wood);
    m.box([x, front - 0.218, 1.114], [0.049, 0.077, 2.326], iron, surface.iron);
  }
  for (const [x, s] of [
    [left, -1],
    [right, 1],
  ]) {
    m.triangle(
      [x, y0 - (s * depth) / 2, eave],
      [x, y0 + (s * depth) / 2, eave],
      [x, y0, high],
      wood,
      surface.wood
    );
    for (const dy of bays(23, depth / 23)) {
      const height = high - (Math.abs(dy) * 2 * (high - eave)) / depth;
      m.box(
        [x + s * 0.021, y0 + dy, height / 2 - 0.044],
        [0.062, depth / 23 - 0.01, height + 0.115],
        shade(wood, 0.749 + 0.066 * Math.sin(13 * dy)),
        surface.wood
      );
    }
  }
  for (const s of [-1, 1]) {
    const at = y0 + s * (depth / 2 + 0.299);
    const a = left - 0.245,
      b = right + 0.245;
    const start = s < 0 ? a : b,
      end = s < 0 ? b : a;
    m.quad(
      [start, at, eave - 0.075],
      [end, at, eave - 0.075],
      [end, y0, high],
      [start, y0, high],
      shade(zinc, 0.81),
      surface.iron
    );
    m.box([x0, at, eave - 0.102], [length + 0.49, 0.122, 0.151], shade(wood, 0.575), surface.wood);
  }
  return house.finish();
}

// The site plan of 1906 shows a long parish house on the building line
// and a separate, smaller service wing against the back of the parcel.
// The laundry presents its long side to the yard (ГАЯО 509/1/3533/33).
function post(level: Support) {
  const w = size['T31.10'];
  const house = new House(landlords.post, level, gardenAngle - 0.063, gardenAt(-123.14, 32.36));
  const brick: Vec = [0.705, 0.358, 0.261];
  const trim = shade(brick, 1.24);
  const front = house.body(0, -3.96, w, 21.5, 8.52, brick);
  for (const z of [0.88, 4.35, 4.56, 7.99]) front.trim(0, z, w + 0.21, 0.134, 0.18, trim);
  for (const x of bays(5, 2.742)) {
    front.window(x, 2.654, 1.23, 1.99, 'arched');
    front.window(x, 6.39, 1.31, 2.11, 'arched');
    front.trim(x, 4.023, 1.82, 0.095, 0.173, trim);
    for (const dx of [-0.833, 0.833]) front.trim(x + dx, 6.35, 0.122, 2.37, 0.134, trim);
  }
  for (const sign of [-1, 1]) {
    const x = sign * (w / 2 - 0.224);
    for (let i = 0; i < 16; i++) front.trim(x, 1.042 + i * 0.434, 0.48, 0.358, 0.16, trim);
  }
  for (const x of bays(29, 0.496)) front.trim(x, 7.806, 0.216, 0.224, 0.18, trim);
  house.returns(0, -3.96, w, 21.5, [2.66, 6.386], 7);
  house.ridge(0, -3.96, w, 21.5, 8.52, 2.49, paint.tin, 3);
  house.body(-1.16, 10.68, w - 2.32, 7.88, 8.08, shade(brick, 0.96));
  house.returns(-1.16, 10.68, w - 2.32, 7.88, [2.59, 6.217], 2);
  house.ridge(-1.16, 10.68, w - 2.32, 7.88, 8.08, 2.05, paint.tin, 1);
  new Face(house.m, [-w / 2, 10.34], -Math.PI / 2).door(0, 0.1, 1.403, 2.53);
  house.gate(-w / 2 - 2.136, -14.42, 3.98, 2.27);

  // The footprint comes from the inset at its own scale. The rejected
  // survey match Z11-L07C is on the other side of the block.
  const x = 4.77,
    y = 40.41;
  house.body(x, y, 6.33, 9.17, 6.93, shade(biscuit, 1.03));
  const face = new Face(house.m, [x - 3.165, y], -Math.PI / 2);
  for (const u of [-2.633, 0.04, 2.713]) {
    face.window(u, 1.921, 1.002, 1.499, 'plain');
    face.window(u, 5.133, 1.014, 1.542, 'plain');
  }
  new Face(house.m, [x, y - 4.585]).door(-1.206, 0.08, 1.163, 2.29);
  house.ridge(x, y, 6.33, 9.17, 6.93, 1.545, zinc, 1);
  return house.finish();
}

function andropova(level: Support) {
  const w = 14.6,
    d = 22.538,
    h = 7.943;
  const house = new House(
    landlords.andropova,
    level,
    gardenAngle - Math.PI / 2 - 0.116,
    gardenAt(-192.58, 89.48)
  );
  const f = house.body(0, 0, w, d, h, biscuit);
  for (const x of bays(5, w / 5.45)) {
    f.window(x, 2.348, 1.134, 1.817, 'plain');
    f.window(x, 5.876, 1.193, 1.962);
  }
  f.trim(0, 4.058, w, 0.147, 0.175, plaster);
  house.returns(0, 0, w, d, [2.307, 5.874], 6);
  house.ridge(0, 0, w, d, h, 2.171, zinc, 2);
  return house.finish();
}

// Voskresenskaya Street. The parcel line is longer than the gymnasium.
// The laundry control in Z11-L07C fails the depth check and does not
// authorize turning a nearby outbuilding into a second public place.
export const gymnasiumPlot = size['T31.14'];
export const schoolFront = size['T31.15'];
const street = gardenAngle + Math.PI - 0.091;
function gymnasium(level: Support) {
  const w = schoolFront,
    d = 12.035,
    h = 9.237;
  const house = new House(landlords.gymnasium, level, street, gardenAt(-131.314, 131.895));
  const f = house.body(0, 0, w, d, h, biscuit);
  for (const x of bays(13, w / 13.149)) {
    if (Math.abs(x) > w * 0.5 - 7.531) continue;
    f.window(x, 1.017, 1.165, 0.651, 'plain');
    f.window(x, 3.546, 1.413, 2.073);
    f.window(x, 7.118, 1.427, 2.209);
  }
  f.trim(0, 5.294, w, 0.174, 0.167, chalk);
  for (const s of [-1, 1]) {
    const width = s < 0 ? 7.77 : 8.03;
    const x = s * (w - width) * 0.5;
    const outer = house.body(x, -d / 2 - 1.144, width, 2.304, h + 0.496, shade(ochre, 0.983));
    for (const u of bays(3, width / 3.15)) {
      outer.window(u, 3.513, 1.387, 2.121);
      outer.window(u, 7.307, 1.373, 2.594, 'arched');
    }
    house.ridge(x, -d / 2 - 1.144, width, 2.304, h + 0.496, 0.792, zinc, 0);
  }
  house.returns(0, 0, w, d, [3.546, 7.119], 4);
  house.yard(0, d / 2, w, [3.546, 7.119], 12, 5);
  house.ridge(0, 0, w, d, h, 2.873, zinc, 3);
  house.gate(-w / 2 - 1.933, -d / 2 - 0.101, 3.662, 2.187);
  return house.finish();
}

export const separation = 0.974;
function smoliny(level: Support): Structure {
  const w = size['T31.16'],
    d = size['T31.17'],
    cut = 2.405;
  const house = new House(landlords.smoliny, level, street, gardenAt(-191.04, 142.54));
  const f = corner(house, 0, 0, w, d + cut, 9.592, cut, 1, coral);
  for (const x of bays(6, (w - cut) / 6.223, -cut / 2)) {
    f.window(x, 2.219, 1.139, 1.841, 'plain');
    f.window(x, 5.799, 1.149, 1.977);
    f.window(x, 8.231, 1.124, 0.879, 'plain');
  }
  const side = new Face(house.m, [w * 0.5, cut * 0.5], Math.PI * 0.5);
  for (const x of bays(5, d / 5.258))
    for (const z of [2.219, 5.799]) side.window(x, z, 1.201, 1.883, 'plain');
  const entry = new Face(house.m, [w / 2 - cut / 2, -d / 2], Math.PI * 0.25);
  entry.door(0, 0.15, 1.749, 2.788);
  entry.window(0, 5.798, 1.256, 2.118);
  const width = size['T31.18'],
    depth = size['T31.19'];
  const x = -(w + width) * 0.5 - separation,
    y = -(d + cut - depth) * 0.5;
  const other = house.body(x, y, width, depth, 7.718, plaster);
  for (const u of bays(7, width / 7.42)) {
    other.window(u, 2.276, 1.189, 1.794, 'plain');
    other.window(u, 5.737, 1.232, 1.947);
  }
  house.yard(0, (d + cut) / 2, w, [2.219, 5.799], 6, 1);
  house.yard(x, y + depth / 2, width, [2.276, 5.737], 7, 5);
  house.returns(x, y, width, depth, [2.276, 5.737], 3);
  house.ridge(x, y, width, depth, 7.718, 2.149, verdigris, 2);
  return house.finish();
}

export const estates = new Map<string, (level: Support) => Structure>([
  [landlords.karpychev.key, karpychev],
  [landlords.razumov.key, razumov],
  [landlords.tolga.key, tolga],
  [landlords.opposite.key, opposite],
  [landlords.post.key, post],
  [landlords.andropova.key, andropova],
  [landlords.gymnasium.key, gymnasium],
  [landlords.smoliny.key, smoliny],
]);
