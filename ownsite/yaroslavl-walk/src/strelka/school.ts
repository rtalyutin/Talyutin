import type { Support } from './alignment.ts';
import { type Registration } from './structures.ts';
import { paint } from './structures.ts';
import { shade, surface, type Vec } from './geometry.ts';
import { House, Face, bays, verdigris, biscuit } from './frontage.ts';
import { gardenAt, gardenAngle } from './parade.ts';
import size from './dimensions.json' with { type: 'json' };

export const school: Registration = {
  key: 'house-r13085409',
  source: [432.45053, -108.48147],
  triangles: 1220,
};
export const schoolWidth = size['T32.01'];
export const schoolDepth = size['T32.02'];
export const schoolCentre = gardenAt(-57.205, 64.018);
export const wingAxes = bays(16, (schoolWidth - 21.658) / 32, (schoolWidth + 20.824) / 4);
export const props = bays(6, 3.454);
export type SchoolPhase = 'work' | 'after';
const steps = [2.725, 6.707, 10.664];
const cornice = 12.776;
const facade: Vec = [0.87, 0.797, 0.676];
const { chalk, iron, stone, wood, plaster } = paint;
const projection = 20.872;
const front = -schoolDepth * 0.5 - 2.014;

// Temporary works in P15. Shoring obscures the state of the earlier
// colonnade. Do not infer a column count, a fenced bypass or a work date.
function shores(house: House) {
  const m = house.m;
  const timber = shade(wood, 0.79);
  const p = (u: number, d: number, z: number): Vec => [u, front - d, z];
  for (const x of props) {
    const tone = shade(timber, 0.919 + 0.105 * Math.sin(x * 2.41));
    m.box(p(x, 2.795, 0.162), [0.362, 5.114, 0.487], timber, surface.wood);
    m.tube(p(x, 4.987, 0.234), p(x, 0.62, 12.113), 0.197, 0.168, tone, surface.wood, 4);
    m.tube(p(x, 4.718, 0.198), p(x, 0.634, 7.234), 0.164, 0.132, tone, surface.wood, 4);
    m.box(p(x, 0.633, 6.249), [0.223, 0.247, 12.052], tone, surface.wood);
    for (const z of [1.052, 7.328, 11.948]) m.box(p(x, 0.771, z), [0.244, 0.284, 0.184], iron, surface.iron);
  }
  for (const z of [4.751, 8.678, 12.103]) {
    m.box(p(0, 0.655, z), [projection - 0.737, 0.376, 0.213], shade(wood, 0.7), surface.wood);
    m.box(p(0, 0.282, z + 0.118), [projection - 0.737, 0.794, 0.119], shade(wood, 0.917), surface.wood);
  }
  house.wall(0, front - 2.416, projection - 0.72, 5.577);
}

export function realSchool(level: Support, phase: SchoolPhase = 'work') {
  const house = new House(school, level, gardenAngle + Math.PI * 0.5 + 0.002, schoolCentre);
  const w = schoolWidth,
    d = schoolDepth,
    h = cornice;
  const f = house.body(0, 0, w, d, h, facade);
  const door = wingAxes[10];
  for (const sign of [-1, 1]) {
    for (const [j, u] of wingAxes.entries()) {
      const x = sign * u;
      for (const z of steps) {
        if (z === steps[0] && sign > 0 && x === door) continue;
        f.window(x, z, 1.241, z === steps[1] ? 2.219 : 1.877, 'plain');
      }
      if (j % 4 === 0) {
        const x = sign * (u - 1.278);
        f.trim(x, 6.536, 0.284, 11.633, 0.107, plaster);
        f.trim(x, 12.017, 0.497, 0.298, 0.137, chalk);
      }
    }
    f.trim(sign * (w / 2 - 0.315), 6.473, 0.457, 11.841, 0.18, chalk);
  }
  for (const z of [4.606, 8.836]) {
    f.trim(0, z, w + 0.151, 0.183, 0.171, chalk);
    f.trim(0, z - 0.243, w + 0.044, 0.071, 0.104, stone);
  }
  f.door(door, 0.536, 1.841, 3.243);
  f.pediment(door, 3.99, 3.597, 0.758, biscuit);
  for (let i = 0; i < 4; i++)
    house.m.box(
      [door, -d * 0.5 - 0.872 + 0.168 * i, 0.116 * i - 0.215],
      [3.143 - 0.191 * i, 1.705 - 0.336 * i, 0.684],
      stone
    );
  house.wall(door, -d / 2 - 0.767, 3.186, 1.964);
  house.returns(0, 0, w, d, steps, 5);
  house.ridge(0, 0, w, d, h, 3.171, verdigris, 6);
  const centre = phase === 'work' ? shade(biscuit, 0.603) : biscuit;
  const face = house.body(0, -d * 0.5 - 1.004, projection, 2.02, h + 0.06, centre);
  for (const x of bays(7, 2.768))
    for (const z of steps) {
      face.window(x, z, 1.291, 2.093, phase === 'work' ? 'plain' : 'square');
    }
  for (const z of [4.586, 8.836])
    face.trim(0, z, projection, 0.193, 0.18, shade(plaster, phase === 'work' ? 0.74 : 1));
  const m = house.m;
  face.pediment(0, h, projection + 0.418, 3.239, shade(facade, 0.932));
  for (const s of [-1, 1]) {
    const edge = s * (projection / 2 + 0.24);
    const a: Vec = [edge, front - 0.211, h + 0.053],
      b: Vec = [edge, 0.036, h + 0.053],
      c: Vec = [0, 0.036, h + 3.316],
      e: Vec = [0, front - 0.211, h + 3.316];
    if (s > 0) m.quad(a, b, c, e, verdigris, surface.iron);
    else m.quad(e, c, b, a, verdigris, surface.iron);
  }
  if (phase === 'work') shores(house);
  // L04B belongs to 1910. End before the independent rear service range.
  // The observatory and great hall are later phases.
  const width = 14.175,
    depth = 20.478;
  const x = -w * 0.5 + width * 0.5 + 1.236,
    y = d * 0.5 + depth * 0.5;
  house.body(x, y, width, depth, 8.147, shade(biscuit, 0.967));
  const side = new Face(m, [x - width * 0.5, y], -Math.PI / 2);
  for (const u of bays(7, 2.773)) for (const z of [2.242, 5.98]) side.window(u, z, 1.193, 1.919, 'plain');
  const inner = new Face(m, [x + width * 0.5, y], Math.PI / 2);
  for (const [i, u] of bays(6, 3.124).entries()) {
    if (i === 1) inner.door(u, 0.103, 1.522, 2.528);
    else inner.window(u, 2.242, 1.121, 1.811, 'plain');
    inner.window(u, 5.98, 1.164, 1.882, 'plain');
  }
  house.yard(x, y + depth / 2, width, [2.242, 5.98], 5, 2);
  const clear = w - width - 1.236;
  house.yard((width + 1.236) / 2, d / 2, clear, steps, 28, 12);
  house.ridge(x, y, width, depth, 8.147, 2.613, verdigris, 1);
  return house.finish();
}
