import assert from 'node:assert/strict';
import test from 'node:test';
import { tile } from '../src/layers.ts';
import { byLyceum } from '../src/strelka/alignment.ts';
import { porticoLight, westPortal } from '../src/strelka/fixtures.ts';
import { furniture } from '../src/strelka/furniture.ts';
import { stride, type Vec } from '../src/strelka/geometry.ts';
import { entrance, lyceumDoor } from '../src/strelka/lyceum.ts';
import { doorstep, rows } from '../src/strelka/plan.ts';
import { lodge } from '../src/strelka/structures.ts';
import review from '../research/register.json' with { type: 'json' };
import { activeInPlan, level, raw } from './kit/district.ts';

const placements = await activeInPlan(1911);
const { parameters } = review;
function check(id: keyof typeof parameters, value: number, expected?: number) {
  const { minimum, maximum } = parameters[id];
  assert(value >= minimum - 0.0001 && value <= maximum + 0.0001, id + ' outside plan bounds: ' + value);
  if (expected !== undefined)
    assert(Math.abs(value - expected) < 0.001, id + ' measured ' + value + ' instead of ' + expected);
}

// Read the original shell in its local ENU frame, without applying the
// corrections intended for the bell tower to the other two buildings.
function model(key: string) {
  const entry = placements.find((p) => p.key === key);
  assert(entry);
  const [x, z, south] = entry.transform;
  const { xyz } = tile(raw('cal-model-' + key + '.bin.gz')).mesh;
  const vertices: Vec[] = [];
  for (let i = 0; i < xyz.length; i += 3) vertices.push([xyz[i], -xyz[i + 2], xyz[i + 1]]);
  return { vertices, offset: z - level(x, -south), base: z };
}

function range(vertices: Vec[], axis: 0 | 1 | 2) {
  assert(vertices.length > 0);
  let min = Infinity,
    max = -Infinity;
  for (const p of vertices) {
    min = Math.min(min, p[axis]);
    max = Math.max(max, p[axis]);
  }
  return { min, max, width: max - min, centre: (min + max) / 2 };
}

test('T13–14 · measure the cornice, shafts and opening from the detailed front facing the square', () => {
  const { vertices, offset } = model('demidov-law');
  const cornice = vertices.filter(([u, v, z]) => Math.abs(u) > 19 && Math.abs(u) < 30 && v > 8 && z > 12);
  check('T13.05', range(cornice, 2).max + offset);
  check('T13.06', range(vertices, 2).max + offset);
  const shafts = vertices.filter(([, v, z]) => v > 11.2 && z > 4 && z < 11.75);
  const xs = [...new Set(shafts.map(([x]) => x))].sort((a, b) => a - b);
  const groups: number[][] = [];
  // Half a metre separates samples on one shaft from the next bay.
  for (const [i, x] of xs.entries()) {
    if (!i || x - xs[i - 1] > 0.5) groups.push([]);
    groups.at(-1)!.push(x);
  }
  const axes = groups.map((g) => (g[0] + g.at(-1)!) / 2);
  check('T14.01', axes.length);
  check('T14.02', range(shafts, 0).width, 23.3);
  for (let i = 1; i < axes.length; i++) check('T14.03', axes[i] - axes[i - 1], 2.02);
  for (const point of [rows[1].b, rows[2].a])
    check('T14.08', byLyceum(point)[1] - range(shafts, 1).centre, 4.55);
});

function points(data: Float32Array) {
  const out: Vec[] = [];
  for (let i = 0; i < data.length; i += stride) out.push([data[i], data[i + 1], data[i + 2]]);
  return out;
}

// At each setback, use the outer edge of the stone nose. Exclude the
// underside of slabs and off-axis bases such as the two canopy posts.
function steps(data: Float32Array, axis: 0 | 1, sign: number, origin: number) {
  const risers = new Map<number, number>();
  for (let i = 0; i < data.length; i += 3 * stride) {
    if (data[i + 5] < 0.99 || data[i + 2] > 1) continue;
    const triangle = [i, i + stride, i + 2 * stride];
    const across = triangle.map((k) => data[k + 1 - axis]);
    if (Math.min(...across) > 0 || Math.max(...across) < 0) continue;
    const depth = Math.max(...triangle.map((k) => sign * (data[k + axis] - origin)));
    if (depth < 0.5) continue;
    const edge = Math.round(depth * 1000);
    risers.set(edge, Math.max(data[i + 2], risers.get(edge) ?? -Infinity));
  }
  const series = [...risers.entries()].sort(([a], [b]) => b - a);
  return series.filter(([, height], i) => i === 0 || series.slice(0, i).every(([, h]) => h < height - 0.001));
}

test('T14 · canopy, both lamps and the four courses of the closed entrance', () => {
  const { lamp, opposite } = furniture(level, true);
  assert(lamp && opposite);
  const highest = range(points(porticoLight().data), 2).max;
  for (const light of [lamp, opposite]) check('T14.09', highest * light.size[2], 4);
  for (const detail of [false, true]) {
    const { data } = lyceumDoor(detail);
    const canopy = points(data).filter(([, v, z]) => z > 3.1 && z < 3.2 && v > entrance.back);
    check('T14.04', range(canopy, 1).max - entrance.back);
    const tread = steps(data, 1, 1, entrance.back);
    check('T14.05', tread.length, 4);
    for (const [i, [, height]] of tread.entries()) check('T14.06', height - (i ? tread[i - 1][1] : 0), 0.15);
  }
});

test('T16 · separate summer church, southern winter aisle, bell tower footing and western landing', () => {
  const { vertices, base } = model('usp-19');
  const low = vertices.filter(([, , z]) => z < 0.001);
  check('T16.01', range(low, 1).width, 33.174);
  check('T16.07', range(vertices, 2).width, 40.2);
  const shelf = vertices.filter(([, , z]) => Math.abs(z - 0.6) < 0.0001);
  assert(shelf.length > 1000);
  check('T16.10', range(shelf, 2).centre + base - level(...doorstep.at));
  const foot = model('bell-19').vertices.filter(([, , z]) => z < 0.001);
  check('T16.03', range(foot, 0).width, 13.82);
  check('T16.04', range(foot, 1).width, 13.82);
  assert.equal(parameters['T16.05'].nominal, 23 * 2.1336);
  assert.equal(parameters['T16.06'].nominal, 26 * 2.1336);
  for (const detail of [false, true]) {
    const tread = steps(westPortal(detail).data, 0, -1, 0);
    assert.equal(tread.length, 5);
    check('T16.08', tread.at(-1)![1], 0.75);
    check('T16.09', tread[0][0] / 1000, 2.2);
  }
  const house = points(lodge(level).data).filter(([, , z]) => z < -0.5);
  check('T16.11', range(house, 0).width, 11.712);
  check('T16.12', range(house, 1).width, 10.703);
});
