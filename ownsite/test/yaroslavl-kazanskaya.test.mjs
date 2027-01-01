import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { marketPhase, placeMarket, registerMarket, archiveView } from '../yaroslavl-city/kazanskaya.js';
import { market } from '../yaroslavl-walk/src/kazanskaya/market.ts';
import { marketRows, marketPlot } from '../yaroslavl-walk/src/kazanskaya/site.ts';
import { stride } from '../yaroslavl-walk/src/strelka/geometry.ts';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url));
const edition = JSON.parse(read('yaroslavl-city/edition.json'));

test('the 1918 fire, building site and completed bank occupy successive calendar spans', () => {
  const data = JSON.parse(gunzipSync(read('public/yaroslavl/profiles.bin')));
  const { objects } = data;
  const previous = objects.map((row) => row?.slice(0, 6));
  const key = objects[16673][0];
  objects[16673][0] = 'unrelated';
  assert.throws(() => registerMarket(data, edition), /16673/);
  objects[16673][0] = key;
  assert.deepEqual(objects[42586].slice(0, 6), previous[42586]);
  registerMarket(data, edition);
  registerMarket(data, edition);
  for (const [id, row] of objects.entries()) {
    if (![42586, 16672, 16673].includes(id)) assert.deepEqual(row?.slice(0, 6), previous[id]);
  }
  assert.equal(edition.calendar[objects[42586][4]], 1925);
  assert.equal(objects[42586][4] + 1, objects[16672][3]);
  for (const [id, date] of [
    [16672, 1929],
    [16673, 1937],
  ]) {
    assert.equal(objects[id][1], date);
    for (const slot of [3, 5]) assert.equal(edition.calendar[objects[id][slot]], date);
  }
  for (const year of edition.calendar) {
    for (const id of marketRows) {
      if (!marketPlot(id, year)) continue;
      assert(year >= objects[id][1] && year < objects[id][2], id + ' · ' + year);
      assert(marketPhase(id, year));
    }
  }
});

test('same street geometry, material positions, collisions and atlas picking at both detail levels', () => {
  for (const far of [false, true]) {
    let triangles = 0;
    for (const id of marketRows) {
      const shape = market(id, 1911, far);
      if (!shape) continue;
      const packed = marketPhase(id, 1911).model(far);
      assert.deepEqual(packed.walls, shape.walls);
      assert(shape.walls.length > 0 && shape.data.every(Number.isFinite));
      assert.equal(shape.data.length % (stride * 3), 0);
      assert.equal(shape.data.length / stride, packed.data.length / 5);
      triangles += shape.data.length / (stride * 3);
      for (let i = 0, k = 0; i < shape.data.length; i += stride, k += 5) {
        assert.equal(packed.data[k + 4], id);
        for (let j = 0; j < 3; j++) assert.equal(packed.data[k + j], shape.data[i + j]);
      }
    }
    assert(triangles > 10000 && triangles < (far ? 55000 : 150000), String(triangles));
  }
  assert.equal(archiveView.mode, 'fly');
  assert.equal(archiveView.heading, 132.54);
});

test('the import boundary at 1905 is separate from removable shades and later demolition', () => {
  const mesh = (id, year) => marketPhase(id, year)?.model(true);
  assert.deepEqual(mesh(14481, 1902).walls, mesh(16395, 1905).walls);
  assert.equal(mesh(14481, 1905), undefined);
  assert.equal(mesh(16395, 1902), undefined);
  assert(mesh(18933, 1900).data.length > mesh(18933, 1911).data.length);
  assert(mesh(18933, 1918).data.length < mesh(18933, 1920).data.length);
  assert(mesh(41773, 1919).walls.length > mesh(41773, 1920).walls.length);
  assert.equal(mesh(41773, 1925), undefined);
  assert.equal(mesh(42586, 1911), mesh(42586, 1915));
  assert(mesh(42586, 1918).data.length < mesh(42586, 1911).data.length);
  assert.equal(mesh(42586, 1929), undefined);
  assert(mesh(16672, 1929));
  assert.equal(mesh(16672, 1937), undefined);
  assert.match(marketPhase(16381, 1924).duration, /Первомайская/);
  for (const year of [1235, 1818, 1961, 2026]) {
    const forms = new Map(),
      positions = new Float32Array(16 * edition.city.count).fill(1);
    placeMarket(forms, year, positions);
    assert.equal(forms.size, 0);
    assert(positions.every((x) => x === 1));
    for (const id of marketRows) assert.equal(marketPhase(id, year), undefined);
  }
});
