import test from 'node:test';
import assert from 'node:assert/strict';
import { level, assembled, district } from './kit/district.ts';
import { replacements } from '../src/strelka/models.ts';
import { project } from '../src/strelka/structures.ts';
import { length, side, add, along, divided } from '../src/strelka/outdoors.ts';
import { yardLanterns } from '../src/strelka/kotorosl-yard.ts';
import { atNicholas, posts, lodging } from '../src/strelka/kotorosl.ts';
import { roads, bankDrive, districtIndex } from '../src/strelka/paving.ts';
import { stride, surface } from '../src/strelka/geometry.ts';
import {
  landlords,
  bracketXs,
  razBays,
  gymnasiumPlot,
  schoolFront,
  separation,
} from '../src/strelka/estates.ts';
import { realSchool, school, wingAxes, schoolDepth, schoolWidth } from '../src/strelka/school.ts';
import { gardenAt } from '../src/strelka/parade.ts';
import size from '../src/strelka/dimensions.json' with { type: 'json' };
import survey from '../research/register.json' with { type: 'json' };
import type { Point } from '../src/strelka/plan.ts';

const { ground, scene } = assembled();
const model = (key: string) => replacements.get(key)!(level);
function same(actual: number, expected: number) {
  assert(Math.abs(actual - expected) < 0.0001, actual + ' vs ' + expected);
}
function passage([x, y]: Point) {
  return !!ground.safe(x, -y);
}
function timber(data: Float32Array) {
  let n = 0;
  for (let i = 9; i < data.length; i += stride) if (data[i] === surface.wood) n++;
  return n;
}
test('T31 · independent estates, gate clearance and balcony brackets', () => {
  for (const item of Object.values(landlords)) {
    const { key } = item;
    const o = model(key),
      [id, from, to] = district.members.get(key)!;
    assert.equal(o.key, key);
    assert.equal(to - from, 3 * item.triangles);
    assert(!scene.draws.some((d) => d.start >= from && d.start < to));
    assert(scene.barriers.some((b) => b.id === id));
    assert(!passage(o.centre));
  }
  const widths = [
    ['karpychev', 'T31.01'],
    ['razumov', 'T31.03'],
    ['opposite', 'T31.20'],
    ['post', 'T31.10'],
    ['gymnasium', 'T31.15'],
  ] as const;
  for (const [name, id] of widths) {
    const [a, b] = model(landlords[name].key).walls[0];
    same(length(a, b) - 0.222, size[id]);
  }
  const raz = model(landlords.razumov.key);
  same(
    length(raz.walls[0][0], raz.walls[0][1]) + length(raz.walls[1][0], raz.walls[1][1]) - 0.444,
    size['T31.02']
  );
  assert.equal(razBays.length, 9);
  assert.equal(razBays.filter((x) => Math.abs(x) < size['T31.06'] / 2).length, 3);
  same(razBays[1] - razBays[0], size['T31.05']);
  assert.notEqual(razBays[3] - razBays[2], size['T31.05']);
  assert.equal(bracketXs.length, 4);
  const tolga = model(landlords.tolga.key).walls[0];
  same(length(tolga[0], tolga[1]), size['T31.08']);
  same(length(tolga[0], tolga.at(-1)!), size['T31.09']);
  const opp = model(landlords.opposite.key).walls;
  same(length(opp[0][1], opp[0][2]) - 0.222, size['T31.21']);
  same(length(opp[1][1], opp[1][2]), size['T31.26']);
  same(length(opp[2][0], opp[2][1]), size['T31.23']);
  same(length(opp[2][1], opp[2][2]), size['T31.24']);
  assert(!passage(gardenAt(72, 44.21)));
  assert(passage(gardenAt(72, 49.12)));
  assert(gymnasiumPlot > schoolFront + 30);
  const [corner, other] = model(landlords.smoliny.key).walls;
  same(length(corner[0], corner[1]), size['T31.16'] - length(corner[1], corner[2]) / Math.SQRT2);
  same(length(corner[2], corner[3]), size['T31.17']);
  same(length(other[0], other[1]) - 0.222, size['T31.18']);
  same(length(other[1], other[2]) - 0.222, size['T31.19']);
  assert(separation > 0.222);
});

test('T31.11–13 · the proposed laundry identification fails a second independent dimension', () => {
  const [a, b, c] = survey.contours['Z11-L07C'].map(([x, y]): Point => [x, y]);
  const sizes = [length(a, b), length(b, c)].sort((a, b) => a - b);
  const parameters = survey.parameters;
  assert(sizes[0] < Math.min(parameters['T31.11'].minimum, parameters['T31.12'].minimum));
  assert(sizes[1] > parameters['T31.12'].minimum && sizes[1] < parameters['T31.12'].maximum);
  assert.equal(parameters['T31.13'].role, 'Контроль');
  assert(!Object.hasOwn(size, 'T31.13'));
});
test('T32 · exclusive construction phase and clear front of the school', () => {
  const during = model(school.key),
    after = realSchool(level, 'after');
  assert.equal(wingAxes.length, 16);
  const [a, b, c] = during.walls[0];
  same(length(a, b) - 0.222, schoolWidth);
  same(length(b, c) - 0.222, schoolDepth);
  assert.equal(during.walls.length, after.walls.length + 1);
  assert(timber(during.data) > timber(after.data));
  assert(!Object.hasOwn(size, 'T32.03'));
  const point = project(during.centre, during.angle);
  assert(!passage(point(0, -12.1)));
  for (let i = -54; i < 55; i += 0.25) assert(passage(point(i, -16.3)));
  for (const { data } of [during, after]) {
    const top = Math.max(...data.filter((_, i) => i % stride === 2));
    assert(top > 15 && top < 18);
  }
});

test('T10–11 · western house, low rail and crossfall to the Kotorosl gutter', () => {
  const { x, y, width, grade } = lodging;
  assert(!passage(atNicholas(x, y)));
  same(width, size['T10.04']);
  assert(Math.abs(level(...atNicholas(x, y)) - grade) < 0.2);
  assert(posts.length >= survey.parameters['T11.03'].minimum);
  same(length(posts[5], posts[6]), size['T11.02']);
  for (const p of posts) assert(!passage(atNicholas(...p)));
  assert(passage(atNicholas(-14, -11.2)));
  const road = roads(level).find(({ name }) => name === 'terrace')!;
  same(road.drain!, size['T11.04']);
  same(road.width, size['T11.01']);
  for (let i = 1; i <= 6; i++) {
    const a = bankDrive[i - 1],
      b = bankDrive[i],
      centre = along(a, b, 0.5);
    assert(passage(centre));
    const at = (d: number) => level(...add(centre, side(a, b, d * road.width * 0.5)));
    const grade = (100 * (at(1) - at(-1))) / road.width;
    assert(Math.abs(grade - size['T11.05']) < 0.1, 'crossfall ' + grade);
    assert(Math.abs(at(0) - size['T10.08']) < 0.01);
  }
});

test('1911 · turf reaches both river slopes and stops before the wet shore', () => {
  for (const [x, y] of [
    [580, -360],
    [675, -410],
    [853, -265],
    [880, -339],
  ]) {
    const k = districtIndex(x, y) * 4;
    assert(level(x, y) > 2.4);
    assert(district.paving[k] >= 165 && district.paving[k + 3] >= 125, `bare bank at ${x}, ${y}`);
    assert.equal(district.paving[k + 2], 255);
  }
  for (const [x, y] of [
    [561, -428],
    [888, -221],
  ]) {
    assert(level(x, y) < 0);
    assert.equal(district.paving[districtIndex(x, y) * 4 + 3], 0);
  }
});

test('1911 · the Kotorosl plots have separate entrances, boundaries and garden turf', () => {
  for (const { name, points } of roads(level)) {
    if (name !== 'gate-track' && name !== 'garden-walk' && name !== 'cape-link') continue;
    for (const p of divided(points, 0.25)) assert(passage(p), `${name} blocked at ${p}`);
  }
  for (const p of yardLanterns) assert(!passage(p), `missing lantern at ${p}`);
  for (const p of [
    [551.92, -325.64],
    [590, -316],
    [670, -328],
  ] as const) {
    assert(!passage(p), `missing fence at ${p}`);
  }
  for (const p of [
    [550.3, -283.42],
    [627.04, -297.17],
    [565, -323],
    [664, -345],
  ] as const) {
    assert(passage(p), `blocked entrance at ${p}`);
  }
  const garden = 4 * districtIndex(595, -320);
  assert(district.paving[garden] > 170 && district.paving[garden + 3] >= 125);
  for (const [x, y] of [
    [550.3, -283.42],
    [627.04, -297.17],
  ]) {
    const k = 4 * districtIndex(x, y);
    assert(district.paving[k + 1] > 135 && district.paving[k + 3] >= 125, `unmarked gate at ${x}, ${y}`);
  }
});
