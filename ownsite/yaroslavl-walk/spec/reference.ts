import assert from 'node:assert/strict';
import test from 'node:test';
import { distance } from '../src/strelka/field.ts';
import { length } from '../src/strelka/outdoors.ts';
import type { Point } from '../src/strelka/plan.ts';
import { shoreSections, slopeSections, station } from '../src/strelka/relief.ts';
import review from '../research/register.json' with { type: 'json' };
import input from '../research/readings.json' with { type: 'json' };
import size from '../src/strelka/dimensions.json' with { type: 'json' };

const { parameters } = review;
function close(n: number, expected: number, precision = 0.0006) {
  assert(Math.abs(n - expected) < precision, n + ' vs ' + expected + ' ± ' + precision);
}
function points(list: number[][]) {
  return list.map(([x, y]): Point => [x, y]);
}

// Signed station of the intersection of an unbounded line a→b with
// each finite shoreline segment. Do not mix endpoints across sheets.
function hits(a: Point, b: Point, path: Point[]) {
  const [u, v] = a;
  const dx = b[0] - u,
    dy = b[1] - v;
  const found: number[] = [];
  for (let i = 1; i < path.length; i++) {
    const [x, y] = path[i - 1],
      s = path[i][0] - x,
      t = path[i][1] - y;
    const det = dx * t - dy * s;
    if (Math.abs(det) < 1e-8) continue;
    const along = ((x - u) * dy - (y - v) * dx) / det;
    if (along >= 0 && along < 1) found.push((((x - u) * t - (y - v) * s) / det) * length(a, b));
  }
  return found;
}
test('T02, T04, T12 · measure K2, R1 and the wood search area on each plan', () => {
  const { banks, gaps } = input;
  const search = points(banks['Z02-W1']);
  const k = shoreSections[1],
    r = { origin: [488, -315] as Point, azimuth: 160 };
  const all = ([1, 2, 3, 4] as const).map((i) => {
    const v = points(banks[`Z01-V${i}`]),
      bank = points(banks[`Z01-K${i}`]),
      meadow = points(banks[`Z04-K${i}`]);
    const gap = Math.min(
      ...search.map(([x, y]) => distance(v, x, y)),
      ...v.map(([x, y]) => Math.abs(distance(search, x, y, true)))
    );
    close(gap, gaps[`Z01-V${i}`], 0.006);
    const near = (cut: typeof k | typeof r, trace: Point[]) =>
      Math.min(...hits(cut.origin, station(cut, 1), trace).filter((t) => t > 0));
    const east = near(k, v),
      west = -near({ ...k, azimuth: k.azimuth + 180 }, bank);
    return { gap, east, west, river: near(r, meadow) - near(r, bank) };
  });
  const targets = [
    ['T02.02', 'east', 3],
    ['T02.03', 'west', 3],
    ['T04.06', 'gap', 4],
    ['T12.01', 'river', 4],
  ] as const;
  for (const [id, key, count] of targets) {
    const row = parameters[id];
    const series = all.slice(0, count).map((n) => n[key]);
    close(series[0], row.nominal, 0.007);
    close(Math.min(...series), row.minimum, 0.007);
    close(Math.max(...series), row.maximum, 0.007);
  }
  close(all[0].east - all[0].west, size['T03.02'], 0.007);
  assert(all.every(({ river }) => river > 59 && river < 70));
});

test('T05 and T22 · transform the measured vectors with both axes of D03', () => {
  const [a, b, d, e] = input.project;
  for (const [id, measure] of [
    ['T05.02', 'M037'],
    ['T22.10', 'M019'],
    ['T22.11', 'M020'],
    ['T22.12', 'M021'],
  ] as const) {
    const [p, q] = input.vectors[measure],
      x = q[0] - p[0],
      y = q[1] - p[1];
    close(Math.hypot(a * x + b * y, d * x + e * y), parameters[id].nominal);
    assert(parameters[id].basis.includes(measure));
  }
});

test('T05, T25 and T31 · recover the comparative dimensions from the two pixel segments', () => {
  for (const [id, reading] of [
    ['T05.07', 'F05a'],
    ['T05.08', 'F05b'],
    ['T25.07', 'F25c'],
    ['T25.08', 'F25e'],
    ['T25.09', 'F25d'],
    ['T31.11', 'M069'],
    ['T31.12', 'M070'],
    ['T31.13', 'M071'],
  ] as const) {
    const [target, bar, metres] = input.ruler[reading];
    assert(Array.isArray(target) && Array.isArray(bar) && typeof metres === 'number');
    const [a, b] = points(target),
      [c, d] = points(bar);
    close((length(a, b) * metres) / length(c, d), parameters[id].nominal);
    assert(parameters[id].basis.includes(reading));
  }
});

test('T07, T08 and T26 · rise, parapet and the R06 intersection with the surveyed bridge', () => {
  for (const [i, id] of (['T07.10', 'T07.11', 'T07.12'] as const).entries()) {
    const slope = (100 * (size['T07.07'] - size['T07.08'])) / slopeSections[i].slope;
    close(slope, parameters[id].nominal, 0.00001);
  }
  const [a, b] = points(review.contours['Z03-O1']);
  close(length(a, b), parameters['T08.05'].nominal, 0.001);
  const border = points(review.contours['Z09-02']);
  border.push(border[0]);
  const axis = points(review.routes.R06.points),
    through: number[] = [];
  let total = 0;
  for (let i = 1; i < axis.length; i++) {
    const a = axis[i - 1],
      b = axis[i],
      d = length(a, b);
    for (const t of hits(a, b, border)) if (t >= 0 && t < d) through.push(total + t);
    total += d;
  }
  assert.equal(through.length, 2);
  close(Math.abs(through[1] - through[0]), parameters['T26.11'].nominal, 0.006);
});

test('T34 and T35 · F1 and F2 predate this waterline and F07 is a single 1912 ferry', () => {
  for (const [reading, id] of [
    ['O304', 'T34.03'],
    ['O305', 'T34.04'],
  ] as const) {
    const [u, v] = input.marks[reading];
    close(((v - u) * 0.0254 * 20000) / 300, parameters[id].nominal, 0.005);
  }
  assert.deepEqual(input.ferry, [parameters['T35.03'].nominal, parameters['T35.04'].nominal]);
  assert.equal(size['T35.01'], 0);
});
