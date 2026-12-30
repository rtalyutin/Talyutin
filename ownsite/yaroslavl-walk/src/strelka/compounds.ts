import type { Support } from './alignment.ts';
import { type Vec, shade, surface } from './geometry.ts';
import { type Registration, type Structure, paint, hip } from './structures.ts';
import { House, Face, bays, ochre, biscuit, coral, zinc, verdigris } from './frontage.ts';
import { gardenAt, gardenAngle } from './parade.ts';
import { atBridge, bearing } from './crossing.ts';

const { chalk, plaster, iron, stone, wood } = paint;
const postalStreet = gardenAngle - 0.078;

const owners = {
  upperBank: { key: 'house-w141481192', source: [602.698, 6.933], triangles: 1088 },
  court: { key: 'house-w141481140', source: [605.839, 13.571], triangles: 230 },
  shiryaeva: { key: 'house-w75391480', source: [541.783, -285.631], triangles: 232 },
  tolgaWing: { key: 'house-w150378450', source: [540.195, -220.126], triangles: 164 },
  butikov: { key: 'house-w140954796', source: [378.118, -174.067], triangles: 190 },
  fishRow: { key: 'house-w140954774', source: [348.132, -204.042], triangles: 172 },
  rykunova: { key: 'house-w140954769', source: [330.896, -215.429], triangles: 204 },
} satisfies Record<string, Registration>;

function storeyBand(f: Face, width: number, height: number, centre = 0) {
  f.trim(centre, height, width + 0.14, 0.206, 0.172, chalk);
  f.trim(centre, height - 0.189, width + 0.103, 0.073, 0.12, plaster);
}

// In the 1883 inventory the stone core measures six sazhen on each side.
// The smaller rear range and the door towards the yard follow the floor
// plans from the early 1920s, not the envelope of today's rebuilt house.
function shiryaeva(level: Support) {
  const house = new House(owners.shiryaeva, level, gardenAngle + 0.606, gardenAt(-95.011, -157.01));
  const w = 12.802,
    h = 9.164;
  const f = house.body(0, 0, w, w, h, plaster);
  for (const x of bays(5, 2.38)) {
    f.window(x, 1.043, 0.898, 0.601, 'plain');
    f.window(x, 3.319, 1.064, 1.874, 'plain');
    f.window(x, 7.013, 1.227, 2.127);
    f.trim(x, 8.416, 1.672, 0.144, 0.186, chalk);
  }
  for (const z of [1.667, 5.175]) storeyBand(f, w, z);
  for (const sign of [-1, 1]) {
    const x = sign * (w / 2 - 0.304);
    f.trim(x, 5.23, 0.422, 7.159, 0.131, biscuit);
    const side = new Face(house.m, [(sign * w) / 2, 0], (sign * Math.PI) / 2);
    for (const u of bays(sign < 0 ? 4 : 2, 2.512, sign < 0 ? 0 : -3.05)) {
      side.window(u, 3.304, 1.01, 1.872, 'plain');
      side.window(u, 7.037, 1.127, 2.061);
    }
    storeyBand(side, w, 5.175);
  }
  const rear = new Face(house.m, [0, w / 2], Math.PI);
  for (const x of bays(4, 2.864)) {
    rear.window(x, 3.34, 1.126, 1.751, 'plain');
    rear.window(x, 7.05, 1.221, 1.949, 'plain');
  }
  house.ridge(0, 0, w, w, h, 2.597, zinc, 2);
  const x = w / 2 + 6.32;
  const g = house.body(x, 3.71, 12.64, 5.374, 7.432, shade(plaster, 0.948));
  g.door(-4.431, 0.1, 1.435, 2.35);
  house.yard(x, 6.397, 12.64, [2.013, 5.586], 4, 0);
  for (const u of bays(5, 2.308)) {
    if (u > -4) g.window(u, 2.013, 1.104, 1.626, 'plain');
    g.window(u, 5.586, 1.133, 1.641, 'plain');
  }
  house.returns(x, 3.71, 12.64, 5.374, [2.013, 5.586], 2);
  house.ridge(x, 3.71, 12.64, 5.374, 7.432, 1.581, shade(zinc, 0.886), 1);
  house.gate(8.457, -5.956, 3.89, 2.384);
  return house.finish();
}

function tolgaWing(level: Support) {
  const house = new House(
    owners.tolgaWing,
    level,
    gardenAngle + Math.PI * 0.5 + 0.132,
    gardenAt(-52.7, -102.159)
  );
  const w = 15.82,
    d = 7.65;
  const f = house.body(0, 0, w, d, 7.48, shade(biscuit, 1.041));
  storeyBand(f, w, 3.933);
  f.door(-5.864, 0.111, 1.364, 2.47);
  for (const x of bays(5, 2.485, 1.322)) {
    f.window(x, 2.22, 1.101, 1.616, 'plain');
    f.window(x, 5.776, 1.174, 1.821);
  }
  f.window(-5.864, 5.776, 1.174, 1.821);
  house.returns(0, 0, w, d, [2.2, 5.75], 2);
  house.ridge(0, 0, w, d, 7.48, 1.893, shade(zinc, 0.88), 2);
  house.body(3.21, 6.164, 9.4, 4.677, 6.986, shade(biscuit, 0.989));
  house.ridge(3.21, 6.164, 9.4, 4.677, 6.986, 1.242, paint.tin, 0);
  const back = new Face(house.m, [3.21, 8.502], Math.PI);
  for (const x of bays(3, 2.673)) for (const z of [2.03, 5.174]) back.window(x, z, 1.05, 1.551, 'plain');
  return house.finish();
}

// The dated survey supplies only a courtyard range at no. 8 in 1911.
// Restore the continuous street front once, within that same parcel. The
// yellow pilasters, pediment and open passage are visible in PastVu 985414.
function butikov(level: Support) {
  const house = new House(owners.butikov, level, postalStreet, gardenAt(-163.157, 26.438));
  const width = 45.94,
    depth = 11.799,
    height = 8.719;
  const arch = 2.058,
    front = -depth / 2;
  for (const sign of [-1, 1]) {
    const w = width / 2 - arch,
      x = sign * (w / 2 + arch);
    house.body(x, 0, w, depth, height, ochre);
    const f = new Face(house.m, [x, front]);
    const back = new Face(house.m, [x, -front], Math.PI);
    const side = new Face(house.m, [(sign * width) / 2, 0], (sign * Math.PI) / 2);
    for (const a of bays(7, 2.949)) {
      f.window(a, 2.02, 1.131, 1.585, 'plain');
      f.trim(a, 1.923, 1.532, 0.096, 0.082, plaster);
      f.window(a, 6.223, 1.387, 2.325);
      f.trim(a, 7.803, 1.898, 0.14, 0.208, chalk);
      back.window(a, 2.171, 1.085, 1.604, 'plain');
      back.window(a, 6.281, 1.238, 2.12, 'plain');
    }
    for (const a of bays(4, 2.736)) for (const z of [2.172, 6.128]) side.window(a, z, 1.122, 1.721, 'plain');
    for (const a of [1.311, 7.248, 13.139, 19.031]) {
      const u = sign * (a - w / 2);
      f.trim(u, 6.263, 0.396, 4.157, 0.143, plaster);
      f.trim(u, 8.147, 0.644, 0.246, 0.22, chalk);
      f.trim(u, 4.436, 0.572, 0.275, 0.228, chalk);
    }
    storeyBand(f, w, 4.049);
    // Return the arch into the passage. The through opening has no
    // low collision polygon in either client.
    const m = house.m;
    for (let i = 0; i < 8; i++) {
      const point = (k: number, y: number): Vec => [
        sign * arch * Math.cos((Math.PI * k) / 16),
        y,
        2.487 + 1.467 * Math.sin((Math.PI * k) / 16),
      ];
      for (const y of [front, -front]) {
        const a = point(i, y),
          b = point(i + 1, y);
        m.quad(a, b, [b[0], y, 4.1], [a[0], y, 4.1], shade(ochre, 0.961));
        m.tube(a, b, 0.111, 0.111, plaster, surface.matte, 5);
      }
      m.quad(
        point(i, front),
        point(i + 1, front),
        point(i + 1, -front),
        point(i, -front),
        shade(stone, 0.783)
      );
    }
  }
  house.m.box([0, 0, 6.359], [2 * arch, depth, 4.843], ochre);
  const f = new Face(house.m, [0, front]);
  f.window(0, 6.231, 1.429, 2.327);
  storeyBand(f, 2 * arch, 4.049);
  f.pediment(-6.43, 8.604, 8.73, 1.932, ochre);
  f.panel(-6.43, 0.166, 9.384, 0.526, 0.521, iron);
  house.ridge(0, 0, width, depth, height, 2.803, shade(zinc, 0.962), 5);
  for (const x of [-14.14, -4.75, 4.71, 14.23]) {
    for (const y of [front, -front])
      house.m.tube([x, y, 8.71], [x, 0, 11.632], 0.128, 0.128, paint.tin, surface.iron, 5);
  }
  // Existing one-storey rear range, set back from the two ends of the passage.
  house.body(12.54, 8.255, 19.42, 4.712, 3.616, shade(biscuit, 0.902));
  house.ridge(12.54, 8.255, 19.42, 4.712, 3.616, 1.24, paint.tin, 1);
  const yard = new Face(house.m, [12.54, 10.611], Math.PI);
  for (const x of bays(6, 3.032)) yard.door(x, 0.087, 2.371, 2.646);
  return house.finish();
}

function shops(level: Support, corner: boolean) {
  const w = corner ? 23.384 : 16.87,
    d = corner ? 12.872 : 11.966,
    h = corner ? 8.115 : 8.512;
  const house = new House(
    corner ? owners.rykunova : owners.fishRow,
    level,
    postalStreet,
    corner ? gardenAt(-216.041, 30.957) : gardenAt(-195.539, 29.071)
  );
  const f = house.body(0, 0, w, d, h, corner ? plaster : biscuit);
  const xs = bays(corner ? 9 : 7, corner ? 2.505 : 2.331);
  for (const [i, x] of xs.entries()) {
    if ((corner && i === 1) || (!corner && (i === 0 || i === 6))) {
      f.door(x, 0.101, 1.298, 2.576);
      for (const sign of [-1, 1])
        house.m.tube(
          f.at(x + sign * 0.691, 0.021, 2.2),
          f.at(x + sign * 0.691, 1.08, 2.813),
          0.058,
          0.056,
          iron,
          surface.iron,
          5
        );
      house.m.box(f.at(x, 0.567, 2.907), [2.048, 1.291, 0.159], paint.tin, surface.iron);
    } else f.window(x, 2.041, 1.173, 1.619, 'plain');
    f.window(x, h - 2.206, 1.254, 2.159, corner ? 'plain' : 'square');
    f.trim(x, h - 0.989, 1.692, 0.121, 0.232, chalk);
  }
  if (!corner) storeyBand(f, w, 4.11);
  house.yard(0, d / 2, w, [2.12, h - 2.211], corner ? 8 : 6, 1);
  house.returns(0, 0, w, d, [2.12, h - 2.211], 4);
  house.ridge(0, 0, w, d, h, 2.319, corner ? zinc : verdigris, 3);
  return house.finish();
}

interface Range extends Registration {
  site: [number, number, number];
  size: [number, number, number];
  tone: Vec;
  roof: Vec;
  storeys: 1 | 2;
  timber?: boolean;
}

// Subsidiary ranges retain the orientation of the dated survey. Opening
// rhythms are interpretive. No owner's name is inferred from proximity.
const ranges: Range[] = [
  {
    key: 'house-w140833946',
    source: [291.233, -151.31],
    triangles: 30,
    site: [-207.62, 105.43, -0.081],
    size: [8.28, 7.011, 3.54],
    tone: wood,
    roof: paint.tin,
    storeys: 1,
    timber: true,
  },
  {
    key: 'house-w140954765',
    source: [318.817, -108.77],
    triangles: 84,
    site: [-159.74, 122.1, 1.485],
    size: [7.26, 4.14, 3.56],
    tone: wood,
    roof: zinc,
    storeys: 1,
    timber: true,
  },
  {
    key: 'house-w140954770',
    source: [355.738, -95.062],
    triangles: 84,
    site: [-122.17, 110.26, -0.091],
    size: [7.379, 3.83, 3.48],
    tone: wood,
    roof: paint.tin,
    storeys: 1,
    timber: true,
  },
  {
    key: 'house-w140954775',
    source: [352.507, -89.681],
    triangles: 92,
    site: [-121.42, 116.49, -0.091],
    size: [7.108, 7.48, 4.14],
    tone: biscuit,
    roof: paint.tin,
    storeys: 1,
  },
  {
    key: 'house-w140954779',
    source: [360.51, -102.832],
    triangles: 180,
    site: [-123.17, 101.2, -0.091],
    size: [7.21, 12.407, 7.36],
    tone: plaster,
    roof: zinc,
    storeys: 2,
  },
  {
    key: 'house-w44900575',
    source: [296.294, -164.332],
    triangles: 240,
    site: [-211.88, 91.87, -1.69],
    size: [16.394, 13.43, 8.084],
    tone: coral,
    roof: zinc,
    storeys: 2,
  },
  {
    key: 'house-w44900576',
    source: [280.892, -135.234],
    triangles: 195,
    site: [-206.086, 124.15, -1.691],
    size: [17.06, 17.549, 7.725],
    tone: plaster,
    roof: verdigris,
    storeys: 2,
  },
  {
    key: 'house-w150378434',
    source: [588.046, -245.691],
    triangles: 204,
    site: [-31.29, -151.88, 0.159],
    size: [25.82, 7.05, 7.479],
    tone: ochre,
    roof: verdigris,
    storeys: 2,
  },
  {
    key: 'house-w150378436',
    source: [574.575, -231.33],
    triangles: 220,
    site: [-33, -131.977, 1.748],
    size: [14.85, 21.57, 7.635],
    tone: biscuit,
    roof: zinc,
    storeys: 2,
  },
  {
    key: 'house-w150378471',
    source: [601.99, -283.575],
    triangles: 108,
    site: [-44.281, -188.608, 0.175],
    size: [19.111, 5.887, 3.841],
    tone: wood,
    roof: paint.tin,
    storeys: 1,
    timber: true,
  },
  {
    key: 'house-w44900370',
    source: [606.664, -289.448],
    triangles: 198,
    site: [-43.563, -198.323, 0.36],
    size: [19.871, 9.682, 7.103],
    tone: biscuit,
    roof: zinc,
    storeys: 2,
  },
  {
    key: 'house-w140954755',
    source: [391.649, -105.099],
    triangles: 196,
    site: [-94.097, 80.03, -0.034],
    size: [25.346, 13.287, 7.48],
    tone: plaster,
    roof: zinc,
    storeys: 2,
  },
  {
    key: 'house-w140954793',
    source: [436.043, -129.572],
    triangles: 178,
    site: [-78.092, 32.517, -0.077],
    size: [20.217, 8.281, 4.21],
    tone: biscuit,
    roof: paint.tin,
    storeys: 1,
  },
  {
    key: 'house-w140954778',
    source: [351.591, -147.248],
    triangles: 116,
    site: [-157.529, 71.94, -0.08],
    size: [16.63, 11.718, 7.292],
    tone: coral,
    roof: verdigris,
    storeys: 2,
  },
  {
    key: 'house-w140954787',
    source: [362.319, -181.484],
    triangles: 96,
    site: [-170.738, 39.217, -0.078],
    size: [8.932, 5.186, 3.54],
    tone: wood,
    roof: zinc,
    storeys: 1,
    timber: true,
  },
  {
    key: 'house-w140954791',
    source: [357.595, -187.622],
    triangles: 142,
    site: [-181.225, 37.828, -0.078],
    size: [10.743, 6.028, 3.89],
    tone: wood,
    roof: paint.tin,
    storeys: 1,
    timber: true,
  },
  {
    key: 'house-w44900574',
    source: [309.8, -191.56],
    triangles: 348,
    site: [-218.238, 61.78, -1.694],
    size: [36.86, 10.272, 8.127],
    tone: plaster,
    roof: verdigris,
    storeys: 2,
  },
  {
    key: 'house-w140954764',
    source: [333.49, -120.465],
    triangles: 132,
    site: [-155.331, 103.721, -1.678],
    size: [13.161, 8.124, 3.87],
    tone: wood,
    roof: zinc,
    storeys: 1,
    timber: true,
  },
  {
    key: 'house-w140954772',
    source: [318.339, -131.914],
    triangles: 166,
    site: [-174.616, 104.18, -1.682],
    size: [41.073, 7.382, 6.968],
    tone: biscuit,
    roof: paint.tin,
    storeys: 2,
  },
];

function range(parcel: Range, level: Support) {
  const {
    site: [u, v, angle],
    size: [w, d, h],
    tone,
    roof,
    storeys,
    timber,
  } = parcel;
  const house = new House(parcel, level, gardenAngle + angle, gardenAt(u, v));
  if (timber) {
    house.wall(0, 0, w, d);
    house.m.box([0, 0, h / 2 - 0.41], [w, d, h + 0.82], shade(tone, 0.762), surface.wood);
    for (const sign of [-1, 1]) {
      const wall = new Face(house.m, [0, (sign * d) / 2], sign === 1 ? Math.PI : 0);
      for (const x of bays(Math.floor(w / 3.2), w / Math.floor(w / 3.2))) {
        wall.door(x, 0.056, 2.763, 2.727);
        wall.trim(x, 2.97, 3.01, 0.176, 0.232, shade(tone, 0.719));
      }
      for (const x of bays(5, d / 5)) {
        const end = new Face(house.m, [(sign * w) / 2, 0], (sign * Math.PI) / 2);
        end.panel(
          x,
          0.024,
          h * 0.438,
          d / 5 - 0.059,
          h * 0.982,
          shade(tone, 0.82 + 0.067 * Math.sin(x * 11))
        );
      }
    }
    hip(house.m, [0, 0, h], w + 0.62, d + 0.62, 1.325, roof);
    return house.finish();
  }
  const f = house.body(0, 0, w, d, h, tone);
  const n = Math.round(w / 2.97);
  const rows = storeys === 1 ? [2.27] : [2.033, h - 1.865];
  for (const [i, x] of bays(n, w / (n + 0.19)).entries()) {
    if (i === 1) f.door(x, 0.11, 1.31, 2.223);
    else f.window(x, rows[0], 1.091, 1.549, 'plain');
    if (storeys === 2) f.window(x, rows[1], 1.166, 1.893);
  }
  if (storeys === 2) storeyBand(f, w, h * 0.526);
  house.returns(0, 0, w, d, rows, Math.max(2, Math.floor(d / 3.29)));
  house.yard(0, d / 2, w, rows, n, n - 2);
  house.ridge(0, 0, w, d, h, Math.min(2.921, 0.219 * Math.min(w, d)), roof, Math.ceil(w / 12));
  return house.finish();
}

// The two cadastral outlines on the upper Volga bank share a local
// frame. Keep the angular sequence of the wings and the open light court.
// The window rhythm and colours are inferred, no owner is assigned.
function upperBank(level: Support, service: boolean) {
  const centre = atBridge(-106.2, 35.9);
  const house = new House(service ? owners.court : owners.upperBank, level, bearing + 0.1, centre);
  function wing(x0: number, y0: number, x1: number, y1: number, h: number, tone: Vec, roof: Vec) {
    const x = (x0 + x1) / 2,
      y = (y0 + y1) / 2,
      w = x1 - x0,
      d = y1 - y0;
    const f = house.body(x, y, w, d, h, tone);
    const rows = h > 6 ? [2.27, h - 1.984] : [2.111];
    const n = Math.max(2, Math.round(w / 3.084));
    for (const [i, u] of bays(n, w / (n + 0.25)).entries()) {
      if (i === 1) f.door(u, 0.094, 1.336, 2.38);
      else f.window(u, rows[0], 1.09, 1.661, 'plain');
      if (rows.length === 2) f.window(u, rows[1], 1.194, 1.964, w > 24 ? 'square' : 'plain');
    }
    if (rows.length === 2) storeyBand(f, w, h * 0.51);
    house.returns(x, y, w, d, rows, Math.max(2, Math.round(d / 3.018)));
    house.yard(x, y1, w, rows, n, 0);
    house.ridge(x, y, w, d, h, Math.min(3.21, Math.min(w, d) * 0.224), roof, Math.ceil(Math.max(w, d) / 14));
  }
  if (service) {
    wing(37.8, 16.06, 50.51, 23.99, 4.14, biscuit, zinc);
    wing(50.83, 21.94, 56.15, 31.28, 4.36, plaster, paint.tin);
  } else {
    wing(0, 0, 39.86, 12.2, 8.682, ochre, verdigris);
    wing(40.13, 3, 50.79, 15.711, 8.051, biscuit, verdigris);
    wing(51.061, 12.6, 60.74, 21.63, 7.36, biscuit, zinc);
    wing(56.48, 21.954, 71.62, 31.194, 7.563, biscuit, zinc);
    wing(63.54, 31.482, 75.2, 52.21, 8.493, plaster, verdigris);
  }
  return house.finish();
}

export const compounds = new Map<string, (level: Support) => Structure>([
  [owners.upperBank.key, (level) => upperBank(level, false)],
  [owners.court.key, (level) => upperBank(level, true)],
  [owners.shiryaeva.key, shiryaeva],
  [owners.tolgaWing.key, tolgaWing],
  [owners.butikov.key, butikov],
  [owners.fishRow.key, (level) => shops(level, false)],
  [owners.rykunova.key, (level) => shops(level, true)],
]);
for (const parcel of ranges) compounds.set(parcel.key, (level) => range(parcel, level));
