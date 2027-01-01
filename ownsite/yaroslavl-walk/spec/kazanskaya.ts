import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import type { Manifest } from '../src/contract.ts';
import { Ground, groundLevel } from '../src/ground.ts';
import { arrive } from '../src/world.ts';
import { mapStops } from '../src/plan.ts';
import { readStreet, streetScene } from '../src/bukharin/scene.ts';
import { streetVisit } from '../src/bukharin/visits.ts';
import { street } from '../src/kazanskaya/site.ts';
import { marketAsset, marketChapter, streetName, towardsSquare } from '../src/market-visits.ts';
import { paved } from '../src/market-material.ts';

const read = (file: string) => readFileSync(new URL('../../public/yaroslavl-walk/' + file, import.meta.url));
const manifest: Manifest = JSON.parse(read('walk.json').toString());
const archive = read(marketAsset);
const district = readStreet(JSON.parse(gunzipSync(archive).toString()), 'kazanskaya');
const build = (year: number) => streetScene(district, year, 'kazanskaya');

test('Kazanskaya is a separate, bounded view with the atlas dates and the same camera across years', () => {
  assert(archive.length < 768 * 1024);
  const visit = (hash: string) => streetVisit(manifest, hash, 'kazanskaya');
  assert.deepEqual(visit('#year=1911').view, towardsSquare);
  assert.deepEqual(visit('#year=1911&look=775,-379,-60,10').view, towardsSquare);
  assert.equal(visit('#year=1912').year, 1911);
  assert.equal(visit('#year=1911&look=-127,-137,139,3').view.x, -127);
  assert.equal(streetName(1922), 'Казанская');
  assert.match(marketChapter(1935).title, /Стройка/);
  assert.equal(streetName(1924), 'Первомайская');
  assert.deepEqual([1892, 1895, 1911, 1929, 1930, 2026].map(paved), [false, true, true, true, false, false]);
  assert.throws(() => readStreet({ ...district, rampart: [] }, 'kazanskaya'));
  const early = build(1536).scene;
  assert.notDeepEqual(early.heights.samples, district.heights.samples);
  assert.deepEqual(build(1785).scene.heights.samples, district.heights.samples);
  for (const year of [
    1836, 1892, 1895, 1905, 1911, 1918, 1924, 1929, 1935, 1937, 1955, 1956, 1957, 1962, 2026,
  ]) {
    const { scene, mesh } = build(year);
    const ids = new Set(scene.barriers.map((b) => b.id));
    assert(scene.byteLength < 16 * 1024 * 1024);
    assert(mesh.xyz.every(Number.isFinite));
    assert.equal(scene.street, 'kazanskaya');
    assert.equal(arrive(scene, towardsSquare).kind, 'kept');
    for (const id of [19077, 41773, 15845, 16396]) assert(ids.has(id));
    assert.equal(ids.has(42586), year < 1929);
    assert.equal(ids.has(16672), year >= 1929);
    assert.equal(ids.has(16673), year >= 1937);
    assert.equal(ids.has(14481), year < 1905);
    assert.equal(ids.has(16395), year >= 1905);
    assert.equal(ids.has(14515), year < 1955);
    assert.equal(ids.has(15627), year >= 1955);
    // Keep the avenue clear of both wings without removing the later trees.
    assert.equal(ids.has(32628), year >= 1929);
    assert.equal(ids.has(32629), year >= 1918);
    assert.equal(ids.has(32630), year >= 1957);
    assert.equal(ids.has(32631), (year >= 1845 && year < 1895) || year >= 1918);
    const stops = mapStops(manifest, scene);
    if (year >= 1895) assert.equal(stops.length, 4);
    for (const { key, view } of stops) {
      assert(ids.has(Number(key)));
      assert.equal(arrive(scene, view).kind, 'kept', year + ' · ' + key);
    }
    if (year === 2026) assert.equal(scene.heights.steps, undefined);
  }
});

test('the 1911 sidewalk, passage and portico are usable above ground level', () => {
  const { scene } = build(1911);
  const ground = new Ground(scene.heights, scene.bounds, scene.barriers);
  const point = (u: number, v: number) => {
    const [x, y] = street(u, v);
    return ground.safe(x, -y);
  };
  function follow(start: number, end: number, at: (t: number) => [number, number]) {
    const origin = point(...at(start));
    assert(origin);
    let foot = origin;
    for (let i = start + 0.5; i <= end; i += 0.5) {
      const [x, y] = street(...at(i));
      const next = ground.move(foot, x - foot.x, -y - foot.z);
      assert.equal(next.limit, null, JSON.stringify(at(i)));
      assert(Math.hypot(next.x - x, next.z + y) < 1e-5);
      foot = next;
    }
  }
  for (const v of [-1.4, -8]) follow(-222, 100, (u) => [u, v]);
  follow(-5, 9, (v) => [-2.65, v]);
  for (const [u, v] of [
    [-192, -1.4],
    [-187, -28],
    [-55, 1.3],
  ]) {
    const foot = point(u, v);
    assert(foot);
    assert(foot.level - groundLevel(scene.heights, foot.x, foot.z)! > 0.06);
  }
  assert.equal(point(-55, 2.4), null);
  assert.equal(point(-192, 1), null);
});
