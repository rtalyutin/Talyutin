import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { streetField, streetPlan, surfaces } from '../yaroslavl-city/streets.js';
import { cobbles } from '../yaroslavl-city/street-materials.js';

const load = (path) => readFileSync(new URL('../' + path, import.meta.url));
const edition = JSON.parse(load('yaroslavl-city/edition.json'));
const buf = gunzipSync(load('public/yaroslavl/city3d-layout.bin'));
const plan = JSON.parse(buf.subarray(4, 4 + buf.readUInt32LE(0)));
const gardens = (y) =>
  Object.keys(edition.landscape).filter((k) => {
    const [a, b] = edition.landscape[k];
    return a <= y && y < b;
  });
const scene = (y) => streetPlan(y, gardens(y), plan);
const empty = { meta: { count: 0 }, plan, forms: new Map() };
const surface = { level: () => 18 };
const field = (y) => streetField(empty, { surface, gardens: gardens(y) }, y);

test('street coverage uses the actual dated garden lines and the July 1918 break', () => {
  for (const y of [1420, 1750, 1911, 1918, 1925]) {
    assert.ok(edition.calendar.includes(y));
    const { routes, posts } = scene(y);
    for (const { key, width, points, material } of routes) {
      assert.ok(material > 0, key);
      assert.ok(width >= 1 && width <= 13);
      if (key.startsWith('green-')) {
        assert.ok(gardens(y).includes(key));
        assert.ok(plan.gardens[key].ways.some(([, w, p]) => w === width && p === points));
      }
    }
    if (y !== 1911) assert.equal(posts.length, 0);
  }
  for (const y of [1420, 1750]) {
    assert.ok(scene(y).routes.every((r) => [surfaces.trail, surfaces.earth].includes(r.material)));
  }
  assert.ok(scene(1911).routes.some((r) => r.key === 'portico'));
  assert.ok(!scene(1911).routes.some((r) => r.material === surfaces.works));
  for (const y of [1918, 1925]) {
    assert.ok(!scene(y).routes.some((r) => r.key === 'portico' || r.key === 'volga'));
    assert.ok(scene(y).routes.some((r) => r.material === surfaces.works));
  }
  assert.deepEqual(scene(2026), { routes: [], posts: [] });
});

test('street pages are bounded, continuous at negative grid boundaries and stable across neighbouring slices', () => {
  const a = field(1911),
    b = field(1915);
  // Only 1911 has the rebuilt paths, opposite portico light and five gate lights.
  // Compare binary arrays directly. Formatting a diff of millions of
  // individual channels can exhaust the CI runner on a single failure.
  assert.equal(Buffer.compare(field(1910).data, b.data), 0);
  assert.notEqual(Buffer.compare(a.data, b.data), 0);
  assert.equal(Buffer.compare(a.data, field(1911).data), 0);
  assert.equal(a.lights.length, b.lights.length + 6);
  const atGates = ({ lights }) => lights.filter(({ x, y }) => x > 500 && x < 675 && y < -300);
  assert.deepEqual(atGates(b), []);
  assert.equal(atGates(a).length, 5);
  for (const { type, z, row } of atGates(a)) {
    assert.equal(type, 'lantern');
    assert.equal(z, 21.45);
    assert(row >= 32 && row < a.side);
  }
  assert(!scene(1911).routes.some((r) => ['green-garden', 'green-fountain', 'green-lyceum'].includes(r.key)));
  assert(scene(1915).routes.some((r) => r.key === 'green-lyceum'));
  assert.ok(a.data.length < 4 * 1024 * 1024);
  assert.equal(a.habitat(-481, 42), 'sealed');
  assert.equal(a.habitat(738.12, -317.25), 'sealed');
  assert.equal(a.habitat(739.18, -315.55), 'yard');
  assert.equal(a.habitat(744.1, -309), 'sealed');
  assert.ok(!a.habitat(-481, 54));
  assert.ok(!a.habitat(0, 0));
  assert.ok(!a.habitat(390, 520));
  assert.equal(a.data[a.locate(-481, 42) + 3], surfaces.street);
  assert.equal(a.data[a.locate(374, 488) + 3], surfaces.promenade);
  assert.equal(a.data[a.locate(222, 111) + 3], surfaces.square);
  const left = a.locate(-448.25, 41),
    right = a.locate(-447.75, 41);
  assert.notEqual(left + 4, right);
  assert.deepEqual(a.data.slice(left, left + 8), a.data.slice(right - 4, right + 4));
});

test('active footprints veto road surfacing and cast shadows, retired objects do neither', () => {
  const positions = new Float32Array(32);
  const world = {
    ...empty,
    meta: { count: 1 },
    forms: new Map([
      [
        'test-wall',
        {
          data: new Float32Array([-1, -1, 0, 0, 1, -1, 0, 0, 1, 1, 0, 0]),
          bottom: 0,
          top: 6,
          radius: 7,
        },
      ],
    ]),
  };
  const mask = (end) => {
    positions.set([-470, 43, 18, 0, 1, 1, 1, 0, 0, 0, 0, 1800, 0, 0, 0, end], 16);
    return streetField(world, { surface, gardens: [], positions }, 1911, () => ['test-wall']);
  };
  const a = mask(1918),
    b = mask(1911);
  assert.equal(a.habitat(-470, 43), undefined);
  assert.equal(b.habitat(-470, 43), 'sealed');
  const depth = (m) => {
    const source = m.lights.find((l) => l.x === -470);
    return (m.data[4 * (source.row * m.side + 97)] * 16) / 255;
  };
  assert.ok(depth(a) > 2.8 && depth(a) < 4);
  assert.equal(depth(b), 16);
});

test('the Kazan boulevard lights come from live Y3D1 poses and keep the original elevation', () => {
  const positions = new Float32Array(32);
  positions.set([-261, 372, 17.88, 0, 1, 1, 1, 0, 0, 0, 0, 1908, 0, 0, 0, 1983], 16);
  const world = { ...empty, meta: { count: 1 }, forms: new Map([['park-light', {}]]) };
  const model = (y) =>
    streetField(world, { surface, gardens: gardens(y), positions }, y, () => ['park-light']).lights.filter(
      (l) => l.type === 'existing'
    );
  assert.deepEqual(model(1907), []);
  assert.equal(model(1911).length, 1);
  assert.equal(model(1911)[0].id, 1);
  assert.ok(Math.abs(model(1911)[0].z - 21.73) < 0.001);
  assert.deepEqual(model(1918), []);
  assert.equal(model(1925).length, 1);
});

test('fieldstone albedo, normals and roughness share a deterministic, wrapping height field', () => {
  for (const size of [128, 256]) {
    const map = cobbles(size);
    assert.equal(map.length, size * size * 4);
    assert.deepEqual(map, cobbles(size));
    for (let c = 0; c < 4; c++) {
      let min = 255,
        max = 0,
        sum = 0;
      for (let i = c; i < map.length; i += 4) {
        min = Math.min(min, map[i]);
        max = Math.max(max, map[i]);
        sum += map[i];
      }
      assert.ok(max - min > 42);
      if (c === 1 || c === 2) assert.ok(Math.abs(sum / (size * size) - 128) < 0.15);
    }
  }
});

test('a relocated 1911 wall masks only the new ground projection, including the gaps in a fence', () => {
  const positions = new Float32Array(32);
  positions.set([-470, 43, 18, 0, 1, 1, 1, 0, 0, 0, 0, 1800, 0, 0, 0, 1918], 16);
  const old = {
    data: new Float32Array([-1, -1, 0, 0, 1, -1, 0, 0, 1, 1, 0, 0]),
    bottom: 0,
    top: 5,
    radius: 8,
  };
  const world = { ...empty, meta: { count: 1 }, forms: new Map([['wall', old]]) };
  const relocated = {
    ...old,
    walls: [
      [
        [-474, 41],
        [-473, 41],
        [-473, 46],
        [-474, 46],
      ],
      [
        [-467, 41],
        [-466, 41],
        [-466, 46],
        [-467, 46],
      ],
    ],
  };
  const epoch = { surface, gardens: [], positions, summer: new Map([['wall', relocated]]) };
  const result = streetField(world, epoch, 1911, () => ['wall']);
  assert.equal(result.habitat(-470, 43), 'sealed');
  for (const x of [-473.5, -466.5]) assert.equal(result.habitat(x, 43), undefined);
  assert.equal(world.forms.get('wall'), old);
});
