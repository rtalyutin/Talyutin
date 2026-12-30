import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { distance } from '../yaroslavl-walk/src/strelka/field.ts';
import { placeUprava } from '../yaroslavl-city/uprava.js';
import {
  registerQuarter,
  quarterForms,
  quarterRows,
  quarterPhase,
} from '../yaroslavl-city/uprava-quarter.js';
import { approach, gardenLayout, gardenMesh } from '../yaroslavl-city/uprava-garden.js';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url));
const unpack = (name) => gunzipSync(read('public/yaroslavl/' + name + '.bin'));

test('Uprava block keeps one dated street front, an open approach and the correct two sides of 1911', () => {
  const { calendar, city } = JSON.parse(read('yaroslavl-city/edition.json'));
  const profiles = JSON.parse(unpack('profiles'));
  const layout = unpack('city3d-layout');
  const raw = new Float32Array(layout.buffer, layout.byteOffset + 4 + layout.readUInt32LE(0));
  const poses = new Float32Array((city.count + 1) * 16);
  for (const id of quarterRows) {
    const column = (n) => raw[n * city.count + id - 1];
    poses.set([column(0), column(1), 17, column(2)], id * 16);
  }
  const { objects, redirects } = profiles;
  const old = objects[16351][1];
  assert.equal(old, 1793);
  assert.throws(
    () => registerQuarter({ ...profiles, objects: { ...objects, 16351: null } }),
    /привязка квартала/
  );
  assert.equal(objects[16351][1], old);
  registerQuarter(profiles);
  const present = (id, y) => !redirects[id] && objects[id][1] <= y && y < objects[id][2];
  const variants = new Set();
  for (const year of calendar) {
    const plot = placeUprava(year, poses);
    const block = quarterForms(year, poses, plot);
    for (const id of quarterRows) assert.equal(block.has(id), present(id, year), year + ' #' + id);
    assert.equal(block.has(16351), year >= 1911);
    assert.equal(block.has(16350), year >= 1785);
    assert.equal(block.has(15892), year >= 1802);
    assert.equal(block.has(16816), year >= 1823);
    for (const id of [18935, 18959, 3237]) assert.ok(!present(id, year));
    for (const [id, { phase, radius, top }] of block) {
      if (!phase.variant || variants.has(phase.variant)) continue;
      variants.add(phase.variant);
      const { data } = phase.model();
      const coarse = phase.model(true);
      assert.deepEqual(coarse.walls, phase.model().walls);
      assert.equal(coarse.top, top);
      assert.ok(coarse.data.length < data.length);
      assert.equal(data.length % 15, 0);
      assert.ok(data.length > 0 && data.length < 150000);
      for (let i = 0; i < data.length; i += 5) {
        assert.equal(data[i + 4], id);
        assert.ok(
          Math.hypot(data[i], data[i + 1], data[i + 2]) <= radius + 0.01 && data[i + 2] <= top + 0.01
        );
      }
      assert.equal(phase.portrait().count, data.length / 5);
    }
    const garden = gardenLayout(year);
    if (!garden) continue;
    assert.equal(garden.crops.length > 0, year < 1911);
    const walls = Array.from(block.values()).flatMap((form) => form.walls);
    for (const [x, y] of garden.trees) {
      assert.ok(
        walls.every((w) => distance(w, x, y, true) < -1),
        year + ' tree in building'
      );
      assert.ok(
        garden.ways.every(([, width, path]) => distance(path, x, y) > width / 2),
        year + ' tree in path'
      );
    }
    if (!garden.visits.length) continue;
    // Sample both turns and the narrow pedestrian gate in half-metre steps.
    for (let i = 1; i < approach.length; i++) {
      const [x, y] = approach[i - 1],
        [u, v] = approach[i];
      const count = Math.ceil(Math.hypot(x - u, y - v) * 2);
      for (let j = 0; j <= count; j++) {
        const a = x + ((u - x) * j) / count,
          b = y + ((v - y) * j) / count;
        assert.ok(
          walls.every((w) => distance(w, a, b, true) < -0.34),
          year + ' blocked by building'
        );
        assert.ok(
          garden.barriers.every(
            ([l, m, n, o, r]) =>
              distance(
                [
                  [l, m],
                  [n, o],
                ],
                a,
                b
              ) >
              0.34 + r
          ),
          year + ' blocked by fence'
        );
      }
    }
  }
  assert.equal(variants.size, 7);
  assert.equal(quarterPhase(16350, 1835).variant, 'manor3');
  assert.equal(quarterPhase(16816, 1937).variant, 'kazanskaya');
  assert.equal(quarterPhase(16816, 1939).variant, 'apartments');
  assert.equal(quarterPhase(15892, 1911).variant, 'pair');
  assert.equal(quarterPhase(15892, 1915).variant, 'annex');
  assert.equal(redirects[18959], 16350);
  assert.equal(redirects[18935], 16816);
  assert.equal(redirects[3237], 42563);
  const summer = gardenLayout(1907),
    later = gardenLayout(1911);
  assert.notEqual(summer.key, later.key);
  for (const yard of [summer, later, gardenLayout(2026)]) {
    for (const near of [true, false]) {
      const data = gardenMesh(yard, () => 17, near);
      assert.ok(data.length > 0 && data.length % 15 === 0 && data.every(Number.isFinite));
    }
  }
});
