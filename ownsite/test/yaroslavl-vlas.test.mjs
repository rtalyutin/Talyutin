import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { plazaKey, plazaRow, plazaMatch, plazaMesh, plazaPortrait } from '../yaroslavl-city/volkov-plaza.js';
import { sobinovaMesh, sobinovaRow } from '../yaroslavl-city/sobinova.js';
import { garden, vlasLayout } from '../yaroslavl-city/vlas-garden.js';

const asset = (name) =>
  gunzipSync(readFileSync(new URL('../public/yaroslavl/' + name + '.bin', import.meta.url)));
const layout = asset('city3d-layout');
const plan = JSON.parse(layout.subarray(4, 4 + layout.readUInt32LE(0)));
const { objects } = JSON.parse(asset('profiles'));
const place = (id) => objects[id];
const count = objects.length - 1;
const groups = ['garden-lime', 'garden-spruce', 'park-seat', 'park-light'].map((key) => ({
  key,
  rows: objects.flatMap((o, i) => (o?.[0] === key ? [i] : [])),
}));
const world = { groups, meta: { count }, plan };

test('Volkov Plaza has its own survey id, entrance and glazed north elevation', () => {
  assert.equal(objects[plazaRow][0], plazaKey);
  assert.equal(objects[plazaRow][8], 'w336837167');
  assert.equal(objects[15130][8], 'w101513784');
  assert.notEqual(plazaRow, 15130);
  for (const name of ['волков плаза', 'volkov plaza', 'площадь волкова 3']) assert.ok(plazaMatch(name));
  for (const name of ['волков', 'волкова 33', 'свободы 2 40']) assert.equal(plazaMatch(name), false);
  const mesh = plazaMesh(plazaRow);
  const words = new Uint32Array(mesh.buffer);
  let glass = 0,
    portal = 0;
  assert.ok(mesh.length % 15 === 0 && mesh.length / 15 < 4000);
  for (let i = 0; i < mesh.length; i += 5) {
    const [x, y, z, , id] = mesh.subarray(i, i + 5);
    assert.equal(id, plazaRow);
    assert.ok(x >= -33.5 && x < 37.5 && y >= -11.41 && y < 10.9 && z >= -0.88 && z < 13);
    const tag = words[i + 3] >>> 24;
    assert.ok(tag & 64);
    if ((tag & 15) === 15 && y > 10) glass++;
    if ((tag & 15) === 11 && x > 33) portal++;
  }
  assert.ok(glass && portal);
  assert.ok(plazaPortrait().vertices.every(Number.isFinite));
});

test('winter additions stay on the street side, clear of the entrance', () => {
  const plain = sobinovaMesh(sobinovaRow),
    winter = sobinovaMesh(sobinovaRow, true);
  assert.deepEqual(winter.subarray(0, plain.length), plain);
  assert.ok(winter.length > plain.length && winter.length / 15 < 8000);
  for (let i = plain.length; i < winter.length; i += 5) {
    const x = winter[i] + 4.42771,
      y = winter[i + 1] - 10.39903;
    const u = -0.145 * x - 0.98943 * y,
      v = 0.98943 * x - 0.145 * y;
    assert.ok(u > 0 && u < 16.2 && v > -1.36 && v < -0.3);
    assert.equal(winter[i + 4], sobinovaRow);
  }
});

test('dated park copies preserve public ids, original paths and adjacent buildings', () => {
  const key = 'green-vlas-new';
  const base = structuredClone(plan.gardens[key]);
  assert.equal(vlasLayout(2011, [key], world, place), undefined);
  assert.equal(vlasLayout(2026, [], world, place), undefined);
  for (const year of [2012, 2017, 2020, 2025, 2026]) {
    const park = vlasLayout(year, [key], world, place);
    const positions = new Float32Array((park.count + 1) * 16);
    for (let i = 1; i <= count; i++) positions[16 * i + 11] = objects[i][1];
    park.apply(positions, { level: (x, y) => x + y });
    assert.equal(park.plan.gardens[key], garden);
    assert.deepEqual(plan.gardens[key], base);
    assert.ok(park.count > count && park.count <= count + 60);
    assert.ok(park.groups.flatMap((g) => g.rows).filter((i) => i > count).length === park.count - count);
    for (let id = 1; id <= park.count; id++) {
      const target = park.publicId(id);
      if (id > count) assert.equal(place(target)[6], key);
      if (place(target)[6] !== key && ![29838, 32975, 35146].includes(id)) {
        if (positions[id * 16] !== 0) assert.fail('unexpected displacement ' + id);
        continue;
      }
      const [x, y, z] = positions.subarray(id * 16, id * 16 + 3);
      assert.equal(positions[id * 16 + 11], place(target)[1]);
      assert.ok(Math.abs(z - x - y) < 0.001 && x > -486 && x < -379 && y > 125 && y < 209);
      for (const [, width, line] of garden.ways)
        for (let i = 1; i < line.length; i++) {
          const [a, b] = line[i - 1],
            dx = line[i][0] - a,
            dy = line[i][1] - b;
          const t = Math.min(1, Math.max(0, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy)));
          assert.ok(Math.hypot(x - a - dx * t, y - b - dy * t) >= width / 2 + 0.24, 'path occupied by ' + id);
        }
    }
  }
});
