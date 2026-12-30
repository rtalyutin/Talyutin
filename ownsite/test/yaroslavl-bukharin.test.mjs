import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { placeParcel, registerParcel, parcelRows } from '../yaroslavl-city/bukharin.js';
import {
  localPhase,
  localSearch,
  localRows,
  neighbours,
  replacedHouses,
} from '../yaroslavl-city/city-quarters.js';
import { bakery, corner, house, along, bodyAt, centre } from '../yaroslavl-walk/src/bukharin/parcel.ts';
import { architecture, perimeter } from '../yaroslavl-walk/src/bukharin/architecture.ts';
import { parcelDates } from '../yaroslavl-walk/src/bukharin/history.ts';
import { distance } from '../yaroslavl-walk/src/strelka/field.ts';
import { stride, surface } from '../yaroslavl-walk/src/strelka/geometry.ts';
import { atlasGlaze } from '../yaroslavl-walk/src/bukharin/glaze.ts';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url));
const raw = gunzipSync(read('public/yaroslavl/profiles.bin'));
const edition = JSON.parse(read('yaroslavl-city/edition.json'));
const { calendar, city } = edition;
const layout = gunzipSync(read('public/yaroslavl/city3d-layout.bin'));
const fields = new Float32Array(layout.buffer, layout.byteOffset + 4 + layout.readUInt32LE(0));
const centreMap = JSON.parse(gunzipSync(read('public/yaroslavl/centre.json.gz')));
const field = (row, column) => fields[column * city.count + row - 1];

test('the verified predecessors split at Andropova without changing other Y3D1 records', () => {
  const original = JSON.parse(raw);
  assert.deepEqual(original.objects[bakery].slice(0, 3), [house, 1907, 2027]);
  assert.deepEqual(original.objects[corner].slice(0, 3), ['merchant', 1807, 1907]);
  assert.deepEqual(original.houses[house].slice(0, 4), ['Городское здание', 12.3, 3, 'hipped']);
  const data = JSON.parse(raw);
  registerParcel(data, edition);
  registerParcel(data, edition);
  assert.deepEqual(data.objects[bakery].slice(0, 6), [
    house,
    1905,
    2027,
    calendar.indexOf(1905),
    calendar.length - 1,
    calendar.indexOf(1905),
  ]);
  assert.deepEqual(data.objects[corner].slice(0, 6), [
    'merchant',
    1807,
    1955,
    calendar.indexOf(1810),
    calendar.indexOf(1950),
    calendar.indexOf(1810),
  ]);
  assert.deepEqual(parcelRows, [16407, 18958]);
  assert.ok(parcelDates.every((year) => calendar.includes(year)));
  for (const id of parcelRows) {
    assert.equal(localRows.filter((row) => row === id).length, 1);
    assert.ok(!replacedHouses.has(id));
    assert.deepEqual(neighbours(id), parcelRows);
    assert.match(localSearch(id), /Андропова 25\/9/);
    assert.ok(Math.hypot(field(id, 0) - centre[0], field(id, 1) - centre[1]) < 0.001);
    data.objects[id] = original.objects[id];
  }
  assert.deepEqual(data, original);
});

test('a different parcel, gap or stale second row aborts the pair before any write', () => {
  for (const edit of [
    (p) => p.objects[corner][9]++,
    (p) => (p.objects[bakery][8] = 'w45016404'),
    (p) => (p.objects[corner][2] = 1906),
    (p) => (p.redirects[corner] = bakery),
    (p) => (p.gaps[bakery] = [1910, 1911]),
  ]) {
    const p = JSON.parse(raw);
    edit(p);
    const before = JSON.stringify(p.objects);
    assert.throws(() => registerParcel(p, edition), /Андропова/);
    assert.equal(JSON.stringify(p.objects), before);
  }
});

test('all atlas slices, comparison in either order and individual public ids', () => {
  const poses = new Float32Array(16 * (corner + 1));
  for (const id of parcelRows) poses.set([field(id, 0), field(id, 1), field(id, 13), field(id, 2)], 16 * id);
  for (const year of [...calendar, 1911, 1955, 1918, 2026, 1935, 1954, 1956, 1904, 1850]) {
    const copy = poses.slice(),
      quarter = new Map();
    placeParcel(quarter, year, copy);
    assert.equal(quarter.has(bakery), year >= 1905 && year < 1955);
    assert.equal(quarter.has(corner), year >= 1850 && year < 1955);
    for (const id of parcelRows) {
      const entry = quarter.get(id);
      assert.equal(copy[16 * id + 3], entry ? 0 : field(id, 2));
      if (!entry) continue;
      assert.equal(entry.phase, localPhase(id, year));
      assert.equal(entry.phase.row, id);
      assert.deepEqual(entry.walls, [perimeter(bodyAt(id, year))]);
      assert.equal(entry.phase.model(true), entry.phase.model(true));
      assert.ok(entry.top > 5 && entry.top < (id === bakery ? 7 : 11));
    }
    if (year >= 1955) {
      assert.equal(localPhase(corner, year), undefined);
      assert.equal(localPhase(bakery, year).model, undefined);
      assert.equal(localPhase(bakery, year).portrait, undefined);
      assert.deepEqual(poses, copy);
    }
  }
  assert.match(localPhase(bakery, 1911).note, /год установки.*неизвестен/i);
  assert.match(localPhase(bakery, 1918).fact, /январе 1917/);
  assert.match(localPhase(bakery, 1935).note, /1920–1930/);
  assert.match(localPhase(bakery, 1955).note, /Левин/);
  assert.match(localPhase(corner, 1911).fact, /втором этаже/);
});

test('two contiguous street volumes stay inside the surveyed street front and clear of all adjacent houses', () => {
  const ring = centreMap.areas.w45016403[1].slice(0, -1);
  const a = perimeter('confectionery'),
    b = perimeter('manor');
  assert.deepEqual([a[0], b[1]], [ring[1], ring[0]]);
  assert.deepEqual([a[1], a[2]], [b[0], b[3]]);
  const neighbours = ['w150355209', 'w45016405', 'w150355216', 'w150355241', 'w140643746'].map((key) =>
    centreMap.areas[key][1].slice(0, -1)
  );
  for (const [shape, other] of [
    [a, b],
    [b, a],
  ]) {
    for (const [i, [x, y]] of shape.entries()) {
      const [u, v] = shape[(i + 1) % shape.length];
      for (let j = 0; j <= 50; j++) {
        const s = x + ((u - x) * j) / 50,
          t = y + ((v - y) * j) / 50;
        assert.ok(distance(ring, s, t, true) > -0.001);
        assert.ok([other, ...neighbours].every((r) => distance(r, s, t, true) < 0.001));
      }
    }
  }
  for (const [u, body] of [
    [12, a],
    [38, b],
  ]) {
    assert.ok(distance(body, ...along(u, 5), true) > 3);
    assert.ok(distance(body, ...along(u, -1), true) < -0.99);
  }
});

test('both detail levels carry the right picking id, with glaze reserved for the documented shopfront', () => {
  for (const year of [1850, 1905, 1911, 1915, 1918, 1935, 1950]) {
    for (const row of parcelRows) {
      const body = bodyAt(row, year);
      if (!body) continue;
      const phase = localPhase(row, year);
      assert.ok(phase.portrait());
      for (const far of [false, true]) {
        const { data, radius } = phase.model(far);
        const mesh = architecture(body, far);
        assert.equal(data.length % 15, 0);
        assert.equal(data.length / 5, mesh.length / stride);
        assert.ok(mesh.every(Number.isFinite));
        const limit = far ? 128 : row === corner ? 4000 : 2000;
        assert.ok(data.length / 15 < limit, row + ' · ' + year);
        const count = body === 'confectionery' && !far ? 6 : 0;
        const paint = new Uint8Array(data.buffer);
        assert.equal(mesh.filter((code, i) => i % stride === 9 && code === surface.glaze).length, count);
        assert.equal(paint.filter((code, i) => i % 20 === 15 && code === atlasGlaze).length, count);
        for (let i = 0, k = 0; i < data.length; i += 5, k += stride) {
          assert.equal(data[i + 4], row);
          assert.ok(Math.hypot(data[i], data[i + 1], data[i + 2]) <= radius);
          for (let j = 0; j < 3; j++) assert.equal(data[i + j], mesh[k + j]);
        }
      }
    }
  }
  assert.deepEqual(architecture('shop'), architecture('former'));
  assert.equal(architecture('confectionery').length, architecture('former').length + 6 * stride);
});
