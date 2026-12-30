import type { Point } from './plan.ts';
import { type Support, support } from './alignment.ts';
import { Mesh, stride, shade, surface, type Vec } from './geometry.ts';
import { paint, rectangle, type Structure } from './structures.ts';
import { Groundwork, length, strip, along } from './outdoors.ts';
import {
  pillar,
  entranceArc,
  outerArc,
  gardenAngle,
  gardenAt,
  radius,
  crossingStation,
  crossWidth,
  fountain,
} from './parade.ts';
import size from './dimensions.json' with { type: 'json' };

const bronze: Vec = [0.204, 0.246, 0.226],
  copper: Vec = [0.645, 0.513, 0.256],
  gilding: Vec = [0.925, 0.729, 0.293];
const granite: Vec = [0.537, 0.367, 0.281];
export const shaft = [4.237, 4.237 + size['T28.04']] as const;

function globe(m: Mesh, z: number, r: number, colour: Vec) {
  const sections = 14;
  for (let i = 0; i < sections; i++) {
    const a = (i / sections - 0.5) * Math.PI,
      b = ((i + 1) / sections - 0.5) * Math.PI;
    m.tube(
      [0, 0, z + r * Math.sin(a)],
      [0, 0, z + r * Math.sin(b)],
      i ? r * Math.cos(a) : 0,
      i === sections - 1 ? 0 : r * Math.cos(b),
      colour,
      surface.iron,
      24
    );
  }
}

// A stepped silhouette, two rows of flight feathers and a body on a pair
// of legs. The bird above the cup and the double eagle are separate casts.
function bird(m: Mesh, at: Vec, width: number, imperial: boolean) {
  const scale = width / 2;
  const tone = imperial ? gilding : shade(bronze, 1.56);
  const point = (x: number, y: number, z: number): Vec => [
    at[0] + x * scale,
    at[1] + y * scale,
    at[2] + z * scale,
  ];
  const limb = (a: Vec, b: Vec, u: number, v: number, t = 1) =>
    m.tube(a, b, u * scale, v * scale, shade(tone, t), surface.iron, 7);
  for (const s of [-1, 1]) {
    limb(point(s * 0.09, 0, 0), point(s * 0.07, 0, 0.257), 0.019, 0.046, 0.83);
    limb(point(s * 0.08, 0, 0.3), point(s * 0.46, -0.012, 0.539), 0.115, 0.163, 0.95);
    for (let i = 0; i < 9; i++) {
      const u = i / 8;
      const tip = 1 - 0.48 * u * u;
      const z = imperial ? 0.96 - 0.86 * u : 0.7 - 0.441 * u;
      limb(point(s * 0.37, 0, 0.56 - 0.22 * u), point(s * tip, 0, z), 0.075, 0.012, 0.88 + 0.19 * (i % 2));
    }
    if (imperial) {
      limb(point(s * 0.042, 0, 0.27), point(s * 0.136, -0.06, 0.665), 0.107, 0.046);
      limb(point(s * 0.136, -0.06, 0.657), point(s * 0.221, -0.066, 0.686), 0.088, 0.068);
      limb(point(s * 0.189, -0.062, 0.671), point(s * 0.315, -0.088, 0.62), 0.063, 0.004, 0.73);
      limb(point(s * 0.176, -0.068, 0.736), point(s * 0.176, -0.068, 0.802), 0.032, 0.065, 1.11);
      limb(point(0, 0, 0.23), point(s * 0.27, 0.018, 0.032), 0.084, 0.008, 0.94);
    }
  }
  limb(point(0, 0, 0.139), point(0, 0, 0.37), 0.055, 0.159, 0.88);
  limb(point(0, 0, 0.37), point(0, 0, 0.543), 0.159, 0.062);
  if (imperial) {
    limb(point(0, 0, 0.759), point(0, 0, 0.857), 0.047, 0.098);
    limb(point(0, 0, 0.819), point(0, 0, 0.989), 0.014, 0.014);
    limb(point(-0.041, 0, 0.94), point(0.041, 0, 0.94), 0.014, 0.014);
  } else {
    limb(point(0, -0.018, 0.397), point(0, -0.133, 0.65), 0.095, 0.055);
    limb(point(0, -0.131, 0.656), point(0, -0.239, 0.668), 0.094, 0.068);
    limb(point(0, -0.205, 0.654), point(0, -0.444, 0.586), 0.062, 0, 1.12);
  }
}

function column(m: Mesh, eagle: boolean) {
  for (let i = 0; i < 4; i++) {
    const side = 4.78 - i * 0.54;
    m.box(
      [0, 0, i * 0.177 - 0.183],
      [side, side, 0.724],
      i === 0 ? paint.stone : shade(granite, 1.27 - i * 0.042)
    );
  }
  for (const [z, w, h, c] of [
    [0.897, 2.77, 0.385, 1.02],
    [1.146, 2.54, 0.133, 0.92],
    [2.28, 2.163, 2.261, 0.94],
    [3.491, 2.348, 0.22, 0.85],
    [3.694, 2.681, 0.214, 1.1],
    [3.837, 2.445, 0.121, 1.02],
  ]) {
    m.box([0, 0, z], [w, w, h], shade(granite, c));
  }
  for (const s of [-1, 1]) {
    m.box([0, s * 1.092, 2.378], [1.427, 0.053, 1.257], bronze, surface.iron);
    m.box([0, s * 1.12, 2.378], [1.312, 0.044, 1.141], shade(bronze, 1.24), surface.iron);
  }
  const [a, b] = shaft;
  m.turn(
    0,
    0,
    [
      [3.89, 0.948, bronze],
      [3.97, 0.948, bronze],
      [4.024, 0.822, copper],
      [4.109, 0.827, bronze],
      [a, 0.683, bronze],
    ],
    28
  );
  for (const t of [0, 0.5]) {
    m.tube(
      [0, 0, a + (b - a) * t],
      [0, 0, a + (b - a) * (t + 0.5)],
      0.675 - t * 0.178,
      0.675 - (t + 0.5) * 0.178,
      shade(bronze, 1.08 - t * 0.085),
      surface.iron,
      32
    );
  }
  const seam = (a + b) * 0.5;
  m.tube([0, 0, seam - 0.018], [0, 0, seam + 0.018], 0.599, 0.599, shade(bronze, 0.7), surface.iron, 32);
  m.turn(
    0,
    0,
    [
      [b, 0.494, bronze],
      [b + 0.103, 0.58, bronze],
      [b + 0.152, 0.576, copper],
      [b + 0.338, 0.777, bronze],
      [b + 0.429, 0.79, bronze],
      [b + 0.51, 0.674, bronze],
      [b + 0.54, 0.135, copper],
    ],
    28
  );
  if (eagle) {
    globe(m, b + 1.092, 0.58, shade(bronze, 1.35));
    bird(m, [0, 0, b + 1.663], 2.239, true);
  }
}

function perimeter(sign: number) {
  const gap = crossWidth * 0.5 + 0.09;
  return [
    [...entranceArc(sign), gardenAt(sign * radius, crossingStation - gap)],
    [gardenAt(sign * radius, crossingStation + gap), ...outerArc(sign)],
  ];
}

function fence(work: Groundwork) {
  const h = size['T29.06'],
    pitch = size['T29.07'];
  for (const s of [-1, 1]) {
    for (const [j, trace] of perimeter(s).entries()) {
      // Equal chainage along the curved line. Never restart the cadence
      // at a survey vertex or put a second post at the far crown.
      let lengthSoFar = 0;
      const ends = trace.map((p, i) => {
        if (i) lengthSoFar += length(trace[i - 1], p);
        return lengthSoFar;
      });
      const n = Math.round(lengthSoFar / pitch);
      let k = 1,
        previous = trace[0];
      for (let i = 0; i <= n; i++) {
        const d = (lengthSoFar * i) / n;
        while (k < ends.length - 1 && ends[k] < d) k++;
        const p = along(trace[k - 1], trace[k], (d - ends[k - 1]) / (ends[k] - ends[k - 1]));
        if (!(j === 1 && i === n && s === -1)) {
          const pier = i === 0 || i === n;
          const width = pier ? 0.174 : 0.128;
          work.post(p, h, width, paint.plaster);
          const [x, y, z] = work.at(p, h);
          work.mesh.box([x, y, z], [width + 0.038, width + 0.038, 0.066], paint.stone);
          if (pier) work.walls.push(rectangle(p, gardenAngle, width, width));
        }
        if (i > 0) {
          for (const z of [0.165, h - 0.174]) work.rod(work.at(previous, z), work.at(p, z), 0.038);
          for (let bar = 1; bar <= 5; bar++) {
            const mid = along(previous, p, bar / 6);
            const [x, y, z] = work.at(mid);
            const v: Vec = [x, y, z + 0.158];
            work.mesh.tube(v, [x, y, z + h - 0.165], 0.026, 0.022, paint.iron, surface.iron, 3);
          }
          work.walls.push(strip(previous, p, 0.123));
        }
        previous = p;
      }
    }
  }
}

export function monument(level: Support, { eagle = true, rails = true } = {}): Structure {
  const centre = pillar;
  const floor = support(level, centre);
  const work = new Groundwork(centre, level, floor);
  const m = new Mesh();
  column(m, eagle);
  const c = Math.cos(gardenAngle),
    s = Math.sin(gardenAngle);
  const vertex = (x: number, y: number, z: number): Vec => [x * c - y * s, y * c + x * s, z];
  const body = m.data;
  for (let i = 0; i < body.length; i += stride) {
    body.set(vertex(body[i], body[i + 1], body[i + 2]), i);
    body.set(vertex(body[i + 3], body[i + 4], body[i + 5]), i + 3);
  }
  if (rails) fence(work);
  const fenceData = work.mesh.data;
  const data = new Float32Array(body.length + fenceData.length);
  data.set(body);
  data.set(fenceData, body.length);
  return {
    key: 'pillar-1829',
    source: centre,
    triangles: 142,
    centre,
    angle: 0,
    floor,
    walls: [rectangle(centre, gardenAngle, 4.78, 4.78), ...work.walls],
    data,
  };
}

const seatX = -6.827;
export const bench = (): Point => [
  fountain[0] + Math.cos(gardenAngle) * seatX,
  fountain[1] + Math.sin(gardenAngle) * seatX,
];
export function basin(level: Support): Structure {
  const m = new Mesh(),
    centre = fountain;
  const floor = support(level, centre);
  const { stone, plaster, iron, wood } = paint;
  const r = size['T29.05'] * 0.5;
  m.turn(
    0,
    0,
    [
      [-0.27, r, stone],
      [0.197, r, stone],
      [0.257, r + 0.009, plaster],
      [0.278, r - 0.157, stone],
      [0.081, r - 0.186, stone],
      [0.079, 0.001, stone],
    ],
    28
  );
  m.turn(
    0,
    0,
    [
      [0.067, 0.431, bronze],
      [0.228, 0.438, bronze],
      [0.269, 0.278, copper],
      [0.81, 0.151, bronze],
      [0.962, 0.481, bronze],
      [1.064, 0.545, bronze],
      [1.113, 0.404, bronze],
      [1.193, 0.216, copper],
      [1.216, 0, bronze],
    ],
    20
  );
  bird(m, [0, 0, 1.203], size['T29.04'], false);
  // One bench on the left when approaching from the parade ground.
  const length = size['T29.02'],
    z = support(level, bench()) - floor,
    h = z + size['T29.03'],
    back = z + size['T29.01'];
  for (const side of [-0.375, 0.375]) {
    const y = length * side;
    for (const x of [-0.205, 0.203])
      m.tube([seatX + x * 1.2, y, z - 0.112], [seatX + x, y, h], 0.043, 0.038, iron, surface.iron);
    m.box([seatX, y, h - 0.074], [0.592, 0.06, 0.073], iron);
    m.tube([seatX - 0.213, y, h - 0.104], [seatX - 0.315, y, back], 0.032, 0.029, iron, surface.iron);
  }
  for (let i = 0; i < 5; i++)
    m.box(
      [seatX - 0.228 + i * 0.114, 0, h - 0.024],
      [0.104, length, 0.048],
      shade(wood, 1 - 0.062 * (i % 2)),
      surface.wood
    );
  for (let i = 0; i < 2; i++)
    m.box(
      [seatX - 0.244 - i * 0.042, 0, back - 0.168 + i * 0.115],
      [0.042, length, 0.106],
      wood,
      surface.wood
    );
  const bowl = Array.from({ length: 24 }, (_, i): Point => [
    centre[0] + r * Math.cos((i * Math.PI) / 12),
    centre[1] + r * Math.sin((i * Math.PI) / 12),
  ]);
  return {
    key: 'garden-basin',
    source: [463, -37],
    triangles: 904,
    centre,
    floor,
    angle: gardenAngle,
    walls: [bowl, rectangle(bench(), gardenAngle, 0.647, length)],
    data: m.data,
  };
}
