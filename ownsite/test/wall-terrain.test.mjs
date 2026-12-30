import assert from 'node:assert/strict';
import { test } from 'node:test';
import { wallTerrain } from '../yaroslavl-city/wall-terrain.js';
import { meta, base, natural, earthworks, quays, height } from '../scripts/yaroslavl-walls-relief.mjs';

test('the early landward wall has an exterior dry ditch and a crossing at its gate', () => {
  const values = wallTerrain(meta, natural, 1010);
  assert.ok(height(values, 649, -253) > height(natural.values, 649, -253) + 1);
  const ditch = height(values, 639, -248);
  assert.ok(ditch > 0 && ditch < height(natural.values, 639, -248) - 1);
  assert.equal(height(values, 608, -306), height(natural.values, 608, -306));
  assert.equal(height(values, 773, -282), height(natural.values, 773, -282));
  assert.ok(wallTerrain(meta, natural, 1218) === undefined);
  assert.ok(wallTerrain(meta, earthworks, 1536) === undefined);
});

test('the 1658 realignment removes the old ridge without altering unrelated land or the source grids', () => {
  const original = earthworks.values.slice();
  const before = natural.values.slice();
  const values = wallTerrain(meta, earthworks, 1658, natural);
  assert.ok(values instanceof Float32Array);
  assert.ok(height(original, -282, 351) > height(before, -282, 351) + 3);
  assert.ok(height(values, -282, 351) <= height(before, -282, 351));
  assert.ok(height(values, -250, 357) > height(before, -250, 357) + 3.8);
  assert.ok(height(values, -272, 365) < height(before, -272, 365) - 2.7);
  assert.equal(height(values, 410, -300), height(original, 410, -300));
  assert.deepEqual(earthworks.values, original);
  assert.deepEqual(natural.values, before);
  assert.throws(() => wallTerrain(meta, earthworks, 1735), /1010/);
});

test('the bank and moat diminish across the 1785 terrain change and vanish by 1823', () => {
  let bank = Infinity,
    depth = Infinity;
  for (const year of [1735, 1778, 1785, 1795, 1820]) {
    const source = year < 1785 ? earthworks : quays;
    const values = wallTerrain(meta, source, year, natural);
    const crest = height(values, -250, 357) - height(natural.values, -250, 357);
    const ditch = height(natural.values, -272, 365) - height(values, -272, 365);
    assert.ok(crest > 0 && crest < bank, `bank in ${year}`);
    assert.ok(ditch > 0 && ditch < depth, `ditch in ${year}`);
    bank = crest;
    depth = ditch;
  }
  assert.ok(wallTerrain(meta, quays, 1823) === undefined);
  assert.ok(wallTerrain(meta, base, 2026) === undefined);
});

test('the deck stays above the ditch and meets both abutments throughout each bridge phase', () => {
  for (const [year, x, y, angle, half, deck, halfWidth] of [
    [1635, -61.1, -272.5, 14, 15.05, 19.8, 2.87],
    [1659, -106.4, 734.5, -48, 21, 18, 3.2],
    [1710, -325.4, 16.8, 23.3, 16.6, 19, 3.04],
    [1780, -61.1, -272.5, 14, 15.05, 19.8, 2.87],
    [1785, -325.4, 16.8, 23.3, 16.6, 19, 3.04],
    [1790, -336.2, 27.3, 18.5, 16.28, 19, 3.97],
  ]) {
    const values = wallTerrain(meta, year < 1785 ? earthworks : quays, year, natural);
    const c = Math.cos((angle * Math.PI) / 180),
      s = Math.sin((angle * Math.PI) / 180);
    for (const across of [-halfWidth, 0, halfWidth]) {
      for (let step = -20; step <= 20; step++) {
        const along = (step * half) / 20;
        const z = height(values, x + along * c - across * s, y + along * s + across * c);
        assert.ok(z < deck, `${year} terrain intersects the bridge at ${x}`);
        if (Math.abs(step) === 20) assert.ok(z > deck - 0.15, `${year} bridge end at ${x} is ${z}`);
      }
    }
    const under = height(values, x, y);
    assert.ok(under <= deck - 2.5 && under > deck - 4.3);
  }
  const after = wallTerrain(meta, earthworks, 1711, natural);
  assert.ok(height(after, -106.4, 734.5) > 16.3);
  assert.ok(Math.abs(height(after, -87, 713) - 17) < 0.1);
  assert.ok(height(wallTerrain(meta, quays, 1795), -336.2, 27.3) > 17.5);
});

test('levelling reaches the market, Vlas, the Kazan boulevard and the Volga in distinct phases', () => {
  for (const [x, y, year] of [
    [-113, -185, 1785],
    [-248, -32, 1795],
    [-316, 153, 1810],
    [-250, 357, 1821],
    [106, 824, 1823],
  ]) {
    const source = year === 1785 ? earthworks : quays;
    const before = wallTerrain(meta, source, year - 1, natural);
    const after = wallTerrain(meta, quays, year) ?? quays.values;
    assert.ok(height(before, x, y) - height(quays.values, x, y) > 0.1, 'ridge before ' + year);
    assert.equal(height(after, x, y), height(quays.values, x, y), 'ridge after ' + year);
  }
});

test('the gate foundations meet the terrain on the bridge approach', () => {
  const values = wallTerrain(meta, earthworks, 1705, natural);
  for (const [x, y, z] of [
    [-300.3, 40, 19],
    [-39.4, -264.9, 19.8],
    [-87, 713, 17],
  ]) {
    assert.ok(Math.abs(height(values, x, y) - z) < 0.1, 'gate at ' + x);
  }
});
