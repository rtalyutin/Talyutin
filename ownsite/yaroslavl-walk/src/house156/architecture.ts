import type { Vec2 } from '../contract.ts';
import { Mesh, shade, surface, type Vec } from '../strelka/geometry.ts';

// Local metres, +z up. The dimensions are across the outside faces, excluding
// the projecting ends of the logs. The position of the entrance is conjectural.
const width = 10,
  depth = 12,
  cellar = 6;
const door = 2.1,
  landing = 1.8,
  approach = 1.6;
const radius = 0.14,
  rise = 0.23,
  sill = 0.25,
  courses = 15;
const wood = surface.wood;
const timber: Vec = [0.566, 0.42, 0.284];
const foot: Vec = [0.408, 0.298, 0.205];
const earth: Vec = [0.393, 0.317, 0.234];
const plank: Vec = [0.633, 0.475, 0.304];
const weathered: Vec = [0.462, 0.384, 0.303];
const shadow: Vec = [0.123, 0.093, 0.071];
const iron: Vec = [0.202, 0.183, 0.157];
const sides = [-1, 1];

export function outline(): Vec2[][] {
  const rectangle = (x: number, y: number, w: number, d: number): Vec2[] => [
    [x, y],
    [x + w, y],
    [x + w, y + d],
    [x, y + d],
  ];
  return [
    rectangle(-width / 2, -depth / 2, width, depth),
    rectangle(door - landing / 2, -depth / 2 - approach, landing, approach),
  ];
}

// From each elevation, u runs right, v inwards. Front, right, back, left.
function at(side: number, u: number, v: number, z: number): Vec {
  return side === 0 ? [u, v, z] : side === 1 ? [-v, u, z] : side === 2 ? [-u, -v, z] : [v, -u, z];
}

function log(m: Mesh, side: number, a: number, b: number, v: number, z: number, colour: Vec, r = radius) {
  const ring = (u: number, i: number) =>
    at(side, u, v + r * Math.cos((i * Math.PI) / 4), z + r * Math.sin((i * Math.PI) / 4));
  const cut = shade(colour, 1.18);
  // Split a sector of the end grain rather than overlaying a coplanar decal.
  const check = Math.floor(7.5 + 7.5 * Math.sin(z * 84 + side));
  function end(p: Vec, q: Vec, centre: Vec, split: boolean) {
    if (split) {
      const edge: Vec = [
        p[0] * 0.938 + q[0] * 0.062,
        p[1] * 0.938 + q[1] * 0.062,
        p[2] * 0.938 + q[2] * 0.062,
      ];
      m.triangle(p, edge, centre, shade(foot, 0.65), wood);
      p = edge;
    }
    m.triangle(p, q, centre, cut, wood, colour);
  }
  for (let i = 0; i < 8; i++) {
    const p = ring(a, i),
      q = ring(a, i + 1),
      s = ring(b, i + 1),
      t = ring(b, i);
    m.quad(p, q, s, t, i >= 4 ? shade(colour, 0.86) : colour, wood);
    // The sapwood on an exposed cut is lighter near the edge.
    end(q, p, at(side, a, v, z), check === i);
    end(t, s, at(side, b, v, z), check === i + 6);
  }
}

function bearings(m: Mesh, section: boolean) {
  // Boulder crowns carry the first pair of logs. Embed the irregular bases
  // in the ground, leaving just the broad shoulders visible from the yard.
  for (const x of sides)
    for (const y of sides) {
      const stone: Vec = [0.555, 0.513, 0.445];
      function point(i: number, r: number, z: number): Vec {
        const a = (i * 2 * Math.PI) / 7 + x - y * 0.68;
        const span = r * (1 + 0.12 * Math.cos(3 * a));
        return [
          x * (width / 2 - radius) + span * Math.cos(a),
          y * (depth / 2 - radius) + span * 0.85 * Math.sin(a),
          z,
        ];
      }
      for (let i = 0; i < 7; i++) {
        const p = point(i, 0.44, 0.006),
          q = point(i + 1, 0.44, 0.006);
        const l = point(i, 0.276, 0.129),
          r = point(i + 1, 0.276, 0.129);
        m.quad(point(i, 0.36, -0.3), point(i + 1, 0.36, -0.3), q, p, shade(stone, 0.78));
        m.quad(p, q, r, l, shade(stone, 0.93 + 0.074 * Math.sin(i * 12.23)));
        m.triangle(l, r, point(i, 0, 0.137), stone);
      }
    }

  // Packing only at selected hollows, never a continuous plank foundation.
  for (let side = 0; side < 4; side++) {
    if (section && side === 0) continue;
    const across = side % 2,
      v = radius - (across ? width : depth) / 2;
    for (const u of [-2.84 + side * 0.32, 0.27 + side * 0.61]) {
      for (let j = 0; j <= across; j++) {
        const w = 1.37 + 0.22 * Math.cos(u * 7 + j);
        // Extend the bed down to meet the sloping terrain.
        if (!j && !section)
          m.box(at(side, u, v, -0.116), across ? [0.434, w - 0.04, 0.232] : [w - 0.04, 0.434, 0.232], earth);
        m.box(
          at(side, u, v, ((j + 0.5) * rise) / 2),
          across ? [0.47, w, rise / 2] : [w, 0.47, rise / 2],
          shade(plank, 0.81 + j * 0.12),
          wood
        );
      }
    }
    // A deeply recessed dark return closes the gap below the sill.
    if (!section) {
      const span = (across ? depth : width) - 0.58;
      m.box(at(side, 0, v + 0.19, -0.005), across ? [0.11, span, 0.59] : [span, 0.11, 0.59], shadow);
    }
  }
}

function basement(m: Mesh) {
  // No medieval depth is established by the excavation levels relative to
  // the modern ground. The tray and lining below use an illustrative section.
  const clay: Vec = [0.731, 0.433, 0.261];
  const half = cellar / 2,
    wall = half + 0.27;
  m.box([0, 0, -1.51], [wall * 2, wall * 2, 0.18], clay);
  for (let side = 1; side < 4; side++) {
    const across = side % 2,
      span = across ? wall * 2 : cellar;
    m.box(at(side, 0, -half - 0.135, -0.72), across ? [0.27, span, 1.42] : [span, 0.27, 1.42], clay);
    // Bed the second pair of logs half a course higher at the corner joint.
    if (across) m.box(at(side, 0, radius - half, -1.37), [2 * radius, cellar, 0.1], clay);
    for (let i = 0; i < 6; i++) {
      const z = -1.31 + rise * (i + across / 2);
      const end = half - 0.014 * (i % 2);
      log(m, side, -end, end, radius - half, z, shade(foot, 0.86 + i * 0.054));
    }
  }
  // Ground retained solely in the cutaway so the clay envelope and the
  // stones outside it can be read in relation to one another.
  for (const sign of sides) {
    const span = width / 2 - wall;
    m.box([sign * (wall + span / 2), 0, -0.8], [span, depth, 1.6], earth);
  }
  const strip = depth / 2 - wall;
  m.box([0, wall + strip / 2, -0.8], [wall * 2, strip, 1.6], earth);
}

// Hypothetical plank door and stepped approach. No carved ornament or
// modern glass. The door occupies a break above two uninterrupted courses.
function entrance(m: Mesh, far: boolean) {
  const y = -depth / 2;
  const board = (u: number, v: number, z: number, w: number, d: number, h: number, c: Vec) =>
    m.box([door + u, y - v, z], [w, d, h], c, wood);
  board(0, far ? 0.04 : -0.146, 1.55, 1.17, 0.088, 1.92, far ? foot : shadow);
  if (far) {
    board(0, approach / 2, 0.17, landing, approach, 0.56, foot);
    return;
  }
  for (const sign of sides) {
    board(sign * 0.57, -0.111, 1.55, 0.142, 0.367, 1.86, foot);
    board(0, -0.071, 1.55 + sign * 0.91, 1.39, 0.336, 0.138, plank);
  }
  for (let i = 0; i < 5; i++)
    board((i - 2) * 0.202, -0.074, 1.55, 0.195, 0.072, 1.71, shade(timber, 0.85 + 0.09 * Math.sin(i * 2.7)));
  for (const z of [0.98, 2.1]) {
    board(0, -0.023, z, 1.067, 0.049, 0.114, foot);
    for (const u of [-0.42, 0.42])
      m.tube([door + u, y, z], [door + u, y - 0.023, z], 0.024, 0, iron, surface.iron, 6);
  }
  m.box([door + 0.351, y + 0.027, 1.58], [0.085, 0.044, 0.117], iron, surface.iron);
  m.tube([door + 0.351, y + 0.02, 1.605], [door + 0.351, y - 0.045, 1.605], 0.022, 0.016, iron, surface.iron);
  const ring = (i: number): Vec => [
    door + 0.351 + 0.068 * Math.cos((i * Math.PI) / 5),
    y - 0.013,
    1.537 + 0.068 * Math.sin((i * Math.PI) / 5),
  ];
  for (let i = 0; i < 10; i++) m.tube(ring(i), ring(i + 1), 0.012, 0.012, iron, surface.iron, 5);
  for (const sign of sides) {
    for (let i = 0; i < 3; i++) {
      const d = approach - 0.36 * i;
      board(sign * 0.657, d / 2, 0.0265 + 0.21 * i, 0.213, d - 0.088, 0.21, foot);
    }
  }
  for (let i = 0; i < 5; i++) {
    const tread = i < 2 ? 0.36 : 0.88 / 3;
    const v = i < 2 ? approach - tread * (i + 0.5) : tread * (i - 1.5);
    board(0, v, 0.172 + 0.21 * Math.min(i, 2), landing, tread - 0.009, 0.081, shade(plank, 0.82 + i * 0.038));
  }
}

// Each slot interrupts two courses. The dark recess has a sliding board
// on the inside. Window glass from the vicinity cannot place a glazed frame.
const slots = [
  [-2.85, -0.97],
  [-3.04, -0.95, 2.7],
  [-2.35, 1.66],
  [-2.82, -0.44, 2.96],
];
function walls(m: Mesh, far: boolean, section: boolean) {
  for (let side = 0; side < 4; side++) {
    const across = side % 2,
      span = across ? depth : width,
      v = radius - (across ? width : depth) / 2;
    const base = sill + (across * rise) / 2;
    function piece(u: number, offset: number, z: number, w: number, d: number, h: number, colour: Vec) {
      m.box(at(side, u, v + offset, z), across ? [d, w, h] : [w, d, h], colour, wood);
    }
    if (far) {
      const end = span / 2;
      const panel = (u: number, z: number) => at(side, u, v - radius, z);
      const eave = height(width / 2);
      m.quad(panel(-end, -0.3), panel(end, -0.3), panel(end, 0.76), panel(-end, 0.76), foot, wood);
      m.quad(
        panel(-end, 0.76),
        panel(end, 0.76),
        panel(end, eave),
        panel(-end, eave),
        shade(timber, 0.895),
        wood
      );
    } else {
      for (let i = 0; i < (section ? 3 : courses); i++) {
        const z = base + rise * i;
        const tail = span / 2 + 0.276 + 0.055 * Math.cos(i * 54.1 + side);
        const spanEnd = across ? tail : Math.min(tail, (ridge - z - radius) / slope);
        const tone = shade(i < 2 ? foot : timber, 0.959 + 0.074 * Math.sin(2.4 * i + side));
        let start = -spanEnd;
        const opening = (centre: number, half: number) => {
          log(m, side, start, centre - half, v, z, tone);
          start = centre + half;
        };
        if (section && side === 0) opening(0, cellar / 2 + 0.27);
        else {
          if (i === 7 || i === 8) for (const u of slots[side]) opening(u, 0.476);
          if (side === 0 && i >= 2 && i < 10) opening(door, 0.604);
        }
        log(m, side, start, spanEnd, v, z, tone);
      }
    }
    if (section) continue;
    const z = base + rise * 7.5;
    for (const [j, u] of slots[side].entries()) {
      piece(u, far ? -0.15 : 0.115, z, 0.921, 0.037, 0.394, shadow);
      if (far) continue;
      for (const sign of sides) {
        piece(u + sign * 0.452, 0, z, 0.07, 0.273, 0.39, foot);
        piece(u, -0.013, z + sign * 0.192, 1.018, 0.305, 0.099, shade(timber, 0.905));
      }
      const closed = (side + j) % 3 === 1;
      piece(u + (closed ? 0 : -0.333), 0.065, z, closed ? 0.842 : 0.177, 0.039, 0.31, shade(foot, 0.81));
    }
  }
}

// One possible gable roof, by analogy with Novgorod. The purlins sit in
// the log gables every third course. Their heights determine both slopes.
const halfWidth = width / 2 - radius;
const slope = (rise * 15) / halfWidth;
const ridge = sill + (courses - 0.5) * rise + slope * halfWidth + 0.16;
const height = (x: number) => ridge - Math.abs(x) * slope;

function gables(m: Mesh, far: boolean) {
  const top = far ? height(width / 2) : sill + (courses - 1) * rise;
  for (const side of [0, 2]) {
    const v = -depth / 2 + (far ? 0 : radius);
    m.triangle(
      at(side, -width / 2, v, top),
      at(side, width / 2, v, top),
      at(side, 0, v, ridge),
      far ? timber : foot,
      wood
    );
    if (far) continue;
    for (let i = 1; i <= 15; i++) {
      const z = top + i * rise;
      const half = (ridge - z - radius) / slope;
      log(m, side, -half, half, v, z, shade(timber, 0.91 + 0.06 * Math.sin(i * 8 + side)));
    }
  }
  if (!far)
    for (let i = -4; i <= 4; i++) {
      const x = (halfWidth * i) / 5;
      log(m, 1, -6.57, 6.57, -x, height(x) - 0.16, foot, 0.16);
    }
  log(m, 1, -6.95, 6.95, 0, ridge + 0.105, shade(weathered, 0.865), 0.19);
}

function roof(m: Mesh, far: boolean) {
  const edge = 5.81,
    gable = 6.625;
  // Form the two pitches in identical right-handed frames.
  for (const side of [0, 2]) {
    const pt = (x: number, y: number, d: number) => at(side, x, y, height(x) + d);
    function board(a: number, b: number, u: number, v: number, z: number, thickness: number, tone: Vec) {
      const p = pt(a, u, z),
        q = pt(b, u, z),
        s = pt(b, v, z),
        t = pt(a, v, z);
      const l = pt(a, u, z - thickness),
        r = pt(b, u, z - thickness),
        f = pt(b, v, z - thickness),
        g = pt(a, v, z - thickness);
      m.quad(p, q, s, t, tone, wood);
      m.quad(l, r, q, p, tone, wood);
      m.quad(t, s, f, g, tone, wood);
      m.quad(q, r, f, s, tone, wood);
      m.quad(l, g, f, r, shade(tone, 0.71), wood);
      m.quad(l, p, t, g, tone, wood);
    }
    const backing = far ? 0.097 : 0.053;
    board(0, edge, -gable, gable, backing, backing, far ? weathered : foot);
    for (const sign of sides) {
      const v = sign * (gable + 0.032);
      board(0, edge + 0.084, v - 0.033, v + 0.033, 0.123, 0.248, shade(plank, 0.825));
    }
    if (far) continue;
    const count = 51;
    const seam = (i: number) =>
      gable * ((2 * i) / count - 1) + 0.026 * Math.sin((i * 2 * Math.PI * 19) / count);
    for (let i = 0; i < count; i++) {
      const tone = shade(weathered, 1.04 + 0.09 * Math.sin(i * 1.72 + side) + 0.05 * Math.cos(i * 4.18));
      board(
        0.026,
        edge + 0.018 * Math.cos(i * 41),
        seam(i) + 0.006,
        seam(i + 1) - 0.006,
        0.098 + 0.01 * Math.sin(i * 1.2),
        0.055,
        tone
      );
    }
    // Hollow gutter resting in the upturned ends of the roof hooks.
    const z = height(edge);
    const channel: Vec2[] = [
      [-0.14, 0.022],
      [-0.1, -0.119],
      [0, -0.17],
      [0.116, -0.119],
      [0.151, 0.087],
      [0.103, 0.087],
      [0.062, -0.065],
      [-0.045, -0.068],
      [-0.086, 0.022],
    ];
    const section = (i: number, y: number) => at(side, edge + channel[i][0], y, z + channel[i][1]);
    // Close the end grain but leave the channel open for run-off.
    for (const [a, b, c] of [
      [0, 1, 7],
      [0, 7, 8],
      [1, 2, 7],
      [2, 6, 7],
      [2, 3, 6],
      [3, 4, 6],
      [4, 5, 6],
    ]) {
      m.triangle(section(a, -6.775), section(b, -6.775), section(c, -6.775), plank, wood);
      m.triangle(section(c, 6.775), section(b, 6.775), section(a, 6.775), plank, wood);
    }
    for (let i = 0; i < channel.length; i++) {
      const j = (i + 1) % channel.length;
      m.quad(
        section(i, -6.775),
        section(i, 6.775),
        section(j, 6.775),
        section(j, -6.775),
        i > 4 ? foot : timber,
        wood
      );
    }
    for (let i = -3; i <= 3; i++) {
      const support = (dx: number, dz: number) => at(side, edge + dx, i * 1.89, z + dz);
      const a = support(-1.03, 0.59),
        b = support(0.03, -0.23),
        c = support(0.171, -0.12),
        d = support(0.175, 0.144);
      m.tube(a, b, 0.089, 0.079, foot, wood);
      m.tube(b, c, 0.079, 0.073, foot, wood);
      m.tube(c, d, 0.073, 0.042, timber, wood);
      m.tube(d, support(0.175, 0.155), 0.042, 0, plank, wood);
    }
  }
}

export function dwelling(far = false, section = false): Float32Array {
  const m = new Mesh();
  // The buried frame is visible in the cutaway only. Never upload it in
  // the outdoor scenes or let it project below the rotating exterior.
  if (section) basement(m);
  if (!far || section) bearings(m, section);
  walls(m, far && !section, section);
  if (!section) {
    entrance(m, far);
    gables(m, far);
    roof(m, far);
  }
  return m.data;
}
