import type { Point } from './plan.ts';
import { type Support } from './alignment.ts';
import { surface, shade, type Vec } from './geometry.ts';
import { paint, rectangle, hip } from './structures.ts';
import { atBridge } from './crossing.ts';
import { gardenAt, gardenGate, gardenAngle } from './parade.ts';
import { stadiumAt, stadiumAngle } from './medveditsa.ts';
import { Groundwork, divided } from './outdoors.ts';
import { Site, outdoors, palings, type Scenery, white } from './scenery.ts';
import { Face, bays, zinc } from './frontage.ts';
import { bankEnclosures } from './kotorosl-yard.ts';

export function sheds(
  level: Support,
  centre: Point,
  angle: number,
  w: number,
  d: number,
  n: number,
  tone: Vec
) {
  const site = new Site(centre, angle, level);
  const m = site.mesh,
    h = 2.936,
    rise = d * 0.336;
  const plank = shade(paint.wood, 1.067);
  site.block(0, 0, w, d);
  m.box([0, 0, h / 2 - 0.851], [w, d, h + 1.702], shade(plank, 0.753), surface.wood);
  const f = new Face(m, [0, -d / 2]);
  for (const x of bays(n, w / n)) {
    const width = w / n - 0.371;
    f.panel(x, 0.02, 1.21, width + 0.111, 2.77, paint.iron);
    const count = Math.ceil(width / 0.233);
    for (const u of bays(count, width / count, x)) {
      f.panel(
        u,
        0.053,
        1.183,
        width / count - 0.016,
        2.689,
        shade(plank, 0.77 + 0.079 * Math.cos(u * 7.863))
      );
    }
    for (const sign of [-1, 1]) {
      const a = x + sign * width * 0.239;
      for (const z of [0.414, 2.137])
        m.box([a, -d / 2 - 0.078, z], [width * 0.472, 0.058, 0.127], shade(plank, 0.585), surface.wood);
      m.tube(
        [x + sign * 0.076, -d / 2 - 0.084, 0.38],
        [x + sign * width * 0.478, -d / 2 - 0.084, 2.12],
        0.073,
        0.073,
        shade(plank, 0.63),
        surface.wood,
        4
      );
    }
    m.box([x, -d / 2 - 0.102, 1.335], [0.063, 0.078, 2.545], shade(wood, 0.612), surface.wood);
  }
  for (const sign of [-1, 1]) {
    const x = (sign * w) / 2;
    m.triangle(
      [x, (-sign * d) / 2, h],
      [x, (sign * d) / 2, h],
      [x, 0, h + rise],
      shade(plank, 0.826),
      surface.wood
    );
    for (const u of bays(17, d / 17)) {
      const top = h + rise * (1 - (2 * Math.abs(u)) / d);
      m.box(
        [x + sign * 0.021, u, top * 0.5 - 0.158],
        [0.056, d / 17 - 0.021, top + 0.41],
        shade(plank, 0.735 + 0.052 * Math.sin(5.2 * u)),
        surface.wood
      );
    }
    const a = sign * (w / 2 + 0.24),
      y = sign * (d / 2 + 0.313);
    m.quad(
      [a, y, h],
      [-a, y, h],
      [-a, 0, h + rise],
      [a, 0, h + rise],
      shade(tone, 0.935 + 0.064 * sign),
      surface.iron
    );
    m.box([0, y, h - 0.051], [w + 0.515, 0.097, 0.192], shade(wood, 0.621), surface.wood);
    for (const col of bays(Math.round(w / 1.211), 1.211)) {
      m.tube(
        [col, y, h + 0.01],
        [col, 0, h + rise + 0.01],
        0.026,
        0.026,
        shade(tone, 0.744),
        surface.iron,
        4
      );
    }
    m.tube([x, y, h], [x, 0, h + rise], 0.119, 0.119, wood, surface.wood, 4);
  }
  m.box([0, 0, h + rise], [w + 0.512, 0.172, 0.074], shade(tone, 0.885), surface.iron);
  return site.finish();
}

const { iron, wood, plaster } = paint;
// Rows of low timber roofs are legible in the east-facing view from
// 1924. Their precise number, trade and lot boundaries are unknown.
export function hollowBuildings(level: Support) {
  return [
    sheds(level, stadiumAt(-49.82, -2.62), stadiumAngle + 0.082, 20.78, 5.144, 6, zinc),
    sheds(level, stadiumAt(-29.1, -0.28), stadiumAngle + 0.048, 15.92, 5.87, 4, shade(zinc, 0.829)),
    sheds(level, stadiumAt(-10.58, 0.218), stadiumAngle - 0.069, 13.43, 5.062, 4, [0.422, 0.324, 0.261]),
    sheds(level, stadiumAt(21.723, 4.287), stadiumAngle + 0.159, 19.37, 5.277, 5, [0.443, 0.409, 0.353]),
    sheds(level, stadiumAt(40.411, 7.83), stadiumAngle + 0.262, 11.337, 4.177, 3, zinc),
  ];
}

function yardLimits(level: Support) {
  const work = new Groundwork(gardenAt(-112, -12), level);
  const fence = (...path: Point[]) =>
    palings(
      work,
      path.map(([u, v]) => gardenAt(u, v)),
      1.856
    );
  // Postal street, from the water side towards the Real school.
  fence([-140, 19], [-136, 18.65]);
  fence([-139, 20], [-135.87, 64.111], [-132.541, 64.711], [-132.185, 76], [-119, 75]);
  fence([-115.77, 17.14], [-110.86, 16.817]);
  fence([-106.417, 16.17], [-85.63, 14.934]);
  fence([-110.451, 16.961], [-108.84, 55.78]);
  fence([-108.53, 61.114], [-107.17, 73]);
  fence([-190, 37], [-189, 57], [-183.7, 70]);
  fence([-162.776, 40], [-161.76, 55.37], [-141.335, 53.01]);
  fence([-138, 95], [-110.036, 93.268], [-96.5, 93.542], [-77.344, 93.324], [-64.341, 93.15]);
  // Opposite side of the ravine. Leave both the square and the access
  // to the Kotorosl terrace clear of the service enclosures.
  fence([-92.35, -113.187], [-80.42, -113.512], [-78.064, -122.96]);
  fence([-65, -101], [-61.8, -114.737], [-50.63, -115.72]);
  fence([-70.23, -122.83], [-67.1, -142.17]);
  fence([-68.68, -163.721], [-58.16, -160.92], [-48.25, -158.426]);
  fence([-49.511, -146.318], [-65.417, -147.811]);
  fence([-48.43, -146.231], [-45.37, -118.32], [-28.054, -116.548]);
  fence([-38.934, -92.44], [-52.161, -91.415], [-61.545, -91.437]);
  fence([-91.63, -163.31], [-87.214, -169.357]);
  return outdoors(work);
}

function courtFurnishings(level: Support) {
  const items: Scenery[] = [
    yardLimits(level),
    sheds(level, gardenAt(-127, 60.87), gardenAngle - 0.059, 15.52, 4.53, 4, paint.tin),
    sheds(
      level,
      gardenAt(-204.08, 70.45),
      gardenAngle - Math.PI / 2 - 0.082,
      14.12,
      4.724,
      4,
      shade(zinc, 0.914)
    ),
    sheds(level, gardenAt(-87.04, 90.88), gardenAngle - 0.046, 18.666, 4.221, 5, paint.tin),
    sheds(
      level,
      gardenAt(-54.813, -137.566),
      gardenAngle + Math.PI / 2 + 0.121,
      14.125,
      4.562,
      4,
      shade(zinc, 0.833)
    ),
    sheds(level, gardenAt(-76.743, -126.327), gardenAngle + 0.063, 10.638, 4.318, 3, paint.tin),
  ];
  return items;
}

// ГАЯО АВД П1-1190. Eight diagonally painted uprights with a central
// opening, distinct from the much shorter white posts down either edge.
function stripedPost(site: Site, x: number, y: number) {
  const m = site.mesh,
    base = site.height(x, y);
  m.box([x, y, base + 0.048], [0.414, 0.414, 0.209], paint.stone);
  m.box([x, y, base + 0.807], [0.226, 0.226, 1.47], white);
  for (const s of [-1, 1]) {
    for (let k = 0; k < 4; k++) {
      const lo = base + 0.169 + k * 0.327;
      const a = x - s * 0.113,
        b = x + s * 0.113,
        c = y - s * 0.114;
      m.quad([a, c, lo], [b, c, lo + 0.191], [b, c, lo + 0.352], [a, c, lo + 0.161], iron);
      m.quad(
        [b, y - s * 0.114, lo + 0.191],
        [b + s * 0.001, y + s * 0.114, lo],
        [b + s * 0.001, y + s * 0.114, lo + 0.161],
        [b, c, lo + 0.352],
        iron
      );
    }
  }
  m.box([x, y, base + 1.592], [0.267, 0.267, 0.116], shade(iron, 1.293), surface.iron);
  site.block(x, y, 0.38, 0.38);
}

function squareEdges(level: Support) {
  const site = new Site(gardenGate, gardenAngle, level);
  const m = site.mesh;
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++) stripedPost(site, 4.31 + s * (2.883 + 3.015 * i), -15.939);
  const lines = [
    [
      [-21, -18],
      [-18, -71],
      [-16.1, -97],
    ],
    [
      [-14.788, -112],
      [-9.719, -151],
      [-4.832, -171],
    ],
    [
      [26.841, -17],
      [29.786, -41],
      [32.865, -83],
    ],
    [
      [33.221, -93],
      [32.118, -116],
      [29.66, -144],
      [21.876, -165],
    ],
  ] as Point[][];
  for (const row of lines) {
    for (const [x, y] of divided(row, 5.67)) {
      const z = site.height(x, y);
      m.box([x, y, z + 0.322], [0.194, 0.194, 0.852], plaster);
      m.box([x, y, z + 0.758], [0.22, 0.22, 0.11], white);
      site.walls.push(rectangle(site.world(x, y), gardenAngle, 0.203, 0.203));
    }
  }
  // Two tall posts flank the entrance in P15. The photograph does not
  // establish the routing of any overhead wires.
  for (const x of [-6.31, 6.53]) {
    const y = -1.08,
      z = site.height(x, y);
    m.tube([x, y, z - 0.28], [x, y, z + 6.84], 0.142, 0.092, shade(wood, 0.79), surface.wood);
    m.box([x, y, z + 6.48], [0.85, 0.147, 0.122], wood, surface.wood);
    for (const s of [-1, 1]) m.box([x + s * 0.337, y, z + 6.589], [0.103, 0.114, 0.132], white);
    site.block(x, y, 0.26, 0.26);
  }
  // The small dark booth is off the centre line of the swept entrance.
  const x = 5.163,
    y = -1.506,
    z = site.height(x, y);
  m.box([x, y, z + 1.137], [1.401, 1.187, 2.416], shade(wood, 0.596), surface.wood);
  const face = new Face(m, [x, y - 0.604]);
  face.panel(0, 0.026, z + 1.129, 0.774, 2.098, iron);
  face.panel(0, 0.039, z + 1.614, 0.61, 0.787, paint.panes);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) face.panel(s * 0.525, 0.046, z + 0.223 + 0.373 * i, 0.256, 0.196, white);
  }
  hip(m, [x, y, z + 2.277], 1.81, 1.691, 0.713, paint.tin);
  site.block(x, y, 1.416, 1.204);
  return site.finish();
}

function banks(level: Support) {
  const works = new Groundwork(atBridge(-65, -3), level);
  palings(
    works,
    [-99, -74, -48, -28].map((u) => atBridge(u, 26.8)),
    0.904,
    true
  );
  palings(
    works,
    [-96, -75, -51, -32].map((u) => atBridge(u, -32.62)),
    0.904,
    true
  );
  palings(
    works,
    [
      [-58, 32],
      [-22, 32],
      [17, 30],
      [48, 25],
    ].map(([u, v]) => stadiumAt(u, v)),
    0.942,
    true
  );
  return outdoors(works);
}

export function streetScenery(year: number, level: Support) {
  const pieces: Scenery[] = [];
  if (year >= 1890 && year < 1931) pieces.push(...hollowBuildings(level));
  if (year >= 1890 && year < 1918) pieces.push(squareEdges(level), banks(level));
  if (year === 1911) pieces.push(...courtFurnishings(level), ...bankEnclosures(level));
  return pieces;
}
