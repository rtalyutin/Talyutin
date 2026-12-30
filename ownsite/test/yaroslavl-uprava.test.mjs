import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import {
  houseRow,
  wingRow,
  yard,
  registerUprava,
  placeUprava,
  upravaPhases,
  upravaAt,
  upravaTitle,
} from '../yaroslavl-city/uprava.js';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url));
const { calendar, city } = JSON.parse(read('yaroslavl-city/edition.json'));
const profiles = () => JSON.parse(gunzipSync(read('public/yaroslavl/profiles.bin')));

test('one courtyard across all atlas dates, preserving the two public links and unrelated gables', () => {
  const data = profiles();
  const neighbour = data.objects.find((row) => row?.[0] === 'gable' && row !== data.objects[wingRow]);
  const saved = neighbour.slice();
  registerUprava(data);
  assert.deepEqual(neighbour, saved);
  assert.deepEqual(data.groups[yard], [14482, 15891]);
  assert.match(upravaTitle(data.objects[houseRow]), /управы/);
  assert.deepEqual(
    upravaPhases.map((phase) => calendar.find((year) => year >= phase.start)),
    [1770, 1890, 1909, 2014]
  );
  for (const year of [...calendar, 1886, 1908, 2013]) {
    const active = data.groups[yard].filter((id) => {
      const [, first, end] = data.objects[id];
      return first <= year && year < end;
    });
    const expected = year < 1770 ? [] : year < 1908 ? [wingRow] : [houseRow];
    assert.deepEqual(active, expected, String(year));
    assert.equal(upravaAt(year)?.row, expected[0]);
  }
  assert.match(upravaAt(1819).note, /Неизвестно/);
  assert.match(upravaAt(1907).title, /мезонином/);
  assert.match(upravaAt(1909).note, /1908/);
  assert.match(upravaAt(2026).note, /2013/);
});

test('a replaced public row is rejected before either house is changed', () => {
  const data = profiles();
  data.objects[wingRow][9] += 5;
  assert.throws(() => registerUprava(data), /привязка участка/);
  assert.equal(data.objects[houseRow][1], 1819);
  assert.equal(data.groups[yard], undefined);
});

test('the card and selectable 3D meshes share the same dated geometry on the actual Y3D1 plot', () => {
  const layout = gunzipSync(read('public/yaroslavl/city3d-layout.bin'));
  const fields = new Float32Array(layout.buffer, layout.byteOffset + 4 + layout.readUInt32LE(0));
  const poses = new Float32Array((city.count + 1) * 16);
  for (const id of [wingRow, houseRow]) {
    const field = (column) => fields[column * city.count + id - 1];
    poses.set([field(0), field(1), 0, field(2)], id * 16);
    assert.deepEqual([field(3), field(4), field(5)], [1, 1, 1]);
  }
  const center = (id) => poses.slice(16 * id, 16 * id + 2);
  assert.deepEqual(center(wingRow), center(houseRow));
  assert.equal(placeUprava(1768, poses), undefined);
  const sizes = new Set();
  for (const phase of upravaPhases) {
    const epoch = poses.slice();
    const plot = placeUprava(phase.start, epoch);
    assert.equal(plot.phase, phase);
    assert.equal(epoch[phase.row * 16 + 3], poses[wingRow * 16 + 3]);
    const mesh = phase.build();
    assert.equal(mesh.length % 15, 0);
    assert.ok(mesh.length > 0 && mesh.length < 150000);
    sizes.add(mesh.length);
    let peak = -Infinity;
    for (let i = 0; i < mesh.length; i += 5) {
      assert.equal(mesh[i + 4], phase.row);
      assert.ok(Math.hypot(mesh[i], mesh[i + 1]) < plot.radius);
      peak = Math.max(peak, mesh[i + 2]);
    }
    assert.ok(Math.abs(peak - plot.top) < 0.01);
    const portrait = phase.portrait();
    assert.equal(portrait.count, mesh.length / 5);
    assert.ok(portrait.vertices.every(Number.isFinite));
    const [x, y] = center(phase.row);
    assert.ok(plot.walls[0].every(([u, v]) => Math.hypot(u - x, v - y) < plot.radius));
  }
  assert.equal(sizes.size, 4);
  assert.equal(poses[houseRow * 16 + 3], 0);
});
