import assert from 'node:assert/strict';
import test from 'node:test';
import { fieldAt, stadiumAt, valleyHeight } from '../src/strelka/medveditsa.ts';
import { stadium } from '../src/strelka/stadium.ts';
import { gardenAtYear, boulevard, gardenTree } from '../src/strelka/garden-history.ts';
import { limes } from '../src/strelka/planting.ts';
import { gardenAt } from '../src/strelka/parade.ts';
import { atBridge } from '../src/strelka/crossing.ts';
import { districtIndex } from '../src/strelka/paving.ts';
import { replacements } from '../src/strelka/models.ts';
import { district, level } from './kit/district.ts';

test('the 1911 Medveditsa hollow is lower than both occupied banks, without flooding the bottom', () => {
  for (const u of [-154, -120, -85]) {
    const bottom = level(...gardenAt(u, -45));
    assert(bottom > 3);
    for (const v of [3, -96]) assert(level(...gardenAt(u, v)) - bottom > 5, 'bank at ' + [u, v]);
  }
});

test('the Volga cut has two banks well before the stone arch', () => {
  for (const u of [-83, -61, -43]) {
    const bottom = level(...atBridge(u, -4));
    // The north section reaches the occupied bank past the cut for R06.
    // The south rim and the hollow bottom retain their survey stations.
    for (const v of [-33, 44]) assert(level(...atBridge(u, v)) - bottom > 5.2, 'rim at ' + [u, v]);
  }
});

test('the grass between the drives in P15 survives on both sides of the Cathedral Square path', () => {
  for (const u of [-9, 17]) {
    const k = districtIndex(...gardenAt(u, -70)) * 4;
    assert(district.paving[k] > 145 && district.paving[k + 3] > 95);
  }
  const path = districtIndex(...gardenAt(5, -70)) * 4;
  assert(district.paving[path] < 60 && district.paving[path + 3] > 95);
});

test('both survey views replace the parish house, Shiryaev house and the Tolga wing exactly once', () => {
  for (const key of ['house-w140954792', 'house-w75391480', 'house-w150378450']) {
    const build = replacements.get(key);
    assert(build, key);
    const [, from, to] = district.members.get(key)!;
    const item = build(level);
    assert.equal(item.triangles * 3, to - from);
    assert.equal(item.key, key);
    assert(item.walls.length > 0);
    assert(item.data.length > 30 * item.triangles);
  }
});

test('the 1911 scene does not gate the adjacent years of the garden', () => {
  assert.equal(gardenAtYear(1828).pillar, 'absent');
  assert.equal(gardenAtYear(1829).pillar, 'original');
  assert.deepEqual(boulevard(1884), { ways: [], plots: [] });
  assert(boulevard(1885).ways.length);
  assert.equal(limes.length, 92);
  for (const year of [1910, 1911, 1912, 1915]) {
    assert.deepEqual(boulevard(year), boulevard(1911));
    assert.deepEqual(
      limes.map((_, i) => gardenTree(i, year)),
      limes
    );
    assert.equal(gardenAtYear(year).fountain, 'bird');
  }
  assert.equal(gardenAtYear(1918).pillar, 'shaft');
  assert.equal(gardenAtYear(1931).pillar, 'absent');
  assert.equal(gardenAtYear(1958).fountain, 'jets');
  assert.equal(gardenAtYear(1978).fountain, 'absent');
  assert.equal(gardenAtYear(2005).pillar, 'replica');
});

test('the hollow, courts, old track, building site and sports park share one calendar', () => {
  const versions = [1777, 1911, 1962, 1993, 2024, 2025, 2026];
  assert.deepEqual(versions.map(fieldAt), [
    'natural',
    'hollow',
    'cinder',
    'tennis',
    'stadium',
    'works',
    'park',
  ]);
  const meshes = new Set<number>();
  for (const year of versions) {
    const sample = (x: number, y: number) => valleyHeight(fieldAt(year), x, y, 19);
    assert.equal(sample(...stadiumAt(0, 68)), 19);
    assert.equal(sample(775, -304), 19);
    const parts = stadium(year, sample);
    assert.equal(parts.length, year < 1950 ? 0 : 1);
    if (parts.length) {
      const [{ data, walls, floor }] = parts;
      assert(data.every(Number.isFinite));
      assert(walls.length > 0);
      assert.equal(sample(...stadiumAt(0, 0)), floor);
      meshes.add(data.length);
    }
  }
  assert.equal(meshes.size, 5);
});
