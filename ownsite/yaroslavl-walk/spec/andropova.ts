import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { type Manifest } from '../src/contract.ts';
import { Ground } from '../src/ground.ts';
import { arrive } from '../src/world.ts';
import { mapStops } from '../src/plan.ts';
import { streetChapter, streetVisit, streetNames } from '../src/bukharin/visits.ts';
import { walkGlaze } from '../src/bukharin/glaze.ts';
import { readStreet, streetScene } from '../src/bukharin/scene.ts';
import { streetAsset, bakery, corner, along, frontage } from '../src/bukharin/parcel.ts';
import { perimeter } from '../src/bukharin/architecture.ts';

const read = (file: string) => readFileSync(new URL('../../public/yaroslavl-walk/' + file, import.meta.url));
const manifest: Manifest = JSON.parse(read('walk.json').toString());
const archive = read(streetAsset);
const district = readStreet(JSON.parse(gunzipSync(archive).toString()));
const years = [
  1905, 1911, 1915, 1918, 1929, 1930, 1935, 1939, 1945, 1950, 1954, 1955, 1956, 1957, 1962, 2009, 2026,
];

test('the walking sector shares the calendar, retains the direction of view and isolates each site', () => {
  assert(archive.length < 320 * 1024);
  const from = streetVisit(manifest, '#year=1911&object=16407');
  assert.equal(from.year, 1911);
  assert.equal(streetVisit(manifest, '#year=1954').year, 1950);
  assert.deepEqual(streetVisit(manifest, '#year=1911&look=775,-379,-60,10').view, from.view);
  assert.notDeepEqual(streetVisit(manifest, '#object=18958').view, from.view);
  assert.equal(streetChapter(1850).detail?.row, corner);
  assert.equal(streetChapter(1911, corner).detail?.row, corner);
  assert.equal(streetChapter(1956, corner).detail?.row, corner);
  assert.equal(streetChapter(1957, corner).detail?.row, bakery);
  assert.equal(streetNames(1850), undefined);
  assert.deepEqual(streetNames(1911), ['Екатерининская', 'Всехсвятская']);
  assert.deepEqual(streetNames(1918), ['Крестьянская', 'Комитетская']);
  assert.deepEqual(streetNames(1984), ['Андропова', 'Максимова']);
  const before = JSON.stringify(district.objects);
  for (const year of years) {
    const { scene, mesh } = streetScene(district, year);
    const ids = scene.barriers.map((s) => s.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(ids.includes(corner), year < 1957);
    assert(ids.includes(bakery) && ids.includes(15846) && ids.includes(16408));
    assert.equal(scene.draws.filter((draw) => draw.pass === 'masonry').length, ids.length);
    assert.ok(scene.byteLength < 3 * 1024 * 1024);
    assert(mesh.xyz.every(Number.isFinite));
    const glaze = mesh.normals.filter((material, i) => i % 4 === 3 && material === walkGlaze);
    assert.equal(glaze.length, year >= 1911 && year < 1918 ? 6 : 0);
    const visit = arrive(scene, from.view);
    assert.equal(visit.kind, 'kept');
    if (visit.kind === 'kept') {
      const { x, z, yaw, pitch } = visit.world.pose;
      assert.deepEqual({ x, z, yaw, pitch }, from.view);
    }
    const stops = mapStops(manifest, scene);
    assert.equal(stops.length, 3);
    for (const { view, key } of stops) {
      assert(ids.includes(Number(key)));
      assert.equal(arrive(scene, view).kind, 'kept', year + ' · ' + key);
    }
    const shop = scene.barriers.find((s) => s.id === bakery);
    assert(shop && 'points' in shop);
    if (year < 1957) {
      assert.deepEqual(
        shop.points,
        perimeter('shop')
          .reverse()
          .map(([x, y]) => [x, -y])
      );
    } else {
      assert.equal(shop.points.length, 6);
      assert.equal(streetChapter(year).detail?.start, 1957);
    }
  }
  assert.equal(JSON.stringify(district.objects), before);
});

test('one continuous walk along the frontage and around Maksimova, without entering either wall', () => {
  for (const year of years) {
    const { scene } = streetScene(district, year);
    const ground = new Ground(scene.heights, scene.bounds, scene.barriers);
    // Approach from the hotel end, follow both doors to the crossing.
    const [x, y] = along(-0.5, -1.45);
    let at = ground.safe(x, -y);
    assert(at);
    for (let i = 0; i < frontage + 1; i += 0.5) {
      const [u, v] = along(i, -1.45);
      const next = ground.move(at, u - at.x, -v - at.z);
      assert.equal(next.limit, null, year + ' at ' + i);
      assert.ok(Math.hypot(next.x - u, next.z + v) < 1e-6);
      at = next;
    }
    for (const u of [4.64, 13.36, 18, 27.42, 29, 46.72]) {
      const [x, y] = along(u, -1);
      const [a, b] = along(u, 0.65);
      const start = ground.safe(x, -y);
      assert(start);
      const end = ground.move(start, a - x, y - b);
      assert.equal(end.limit, 'wall');
      assert.equal(ground.safe(a, -b), null);
    }
    for (let t = 0; t <= 1; t += 0.05) assert(ground.safe(-72.72 - 12 * t, -201.55 + 5.1 * t));
  }
});

test('all walking dates expose at most one barrier per row and every offered stop is reachable', () => {
  for (const year of manifest.years) {
    const { scene } = streetScene(district, year);
    const ids = scene.barriers.map((shape) => shape.id);
    assert.deepEqual(ids, [...new Set(ids)]);
    assert.ok(scene.byteLength < 4 * 1024 * 1024);
    assert.equal(ids.includes(corner), year >= 1807 && year < 1957);
    assert.equal(ids.includes(bakery), year >= 1905);
    const stops = mapStops(manifest, scene);
    assert.equal(stops.length, year < 1850 ? 0 : year < 1905 ? 1 : 3);
    for (const { view, key } of stops) {
      assert(ids.includes(Number(key)));
      assert.equal(arrive(scene, view).kind, 'kept', year + ' · ' + key);
    }
    const start = arrive(scene, streetVisit(manifest, '#year=' + year).view);
    // In the early wooded landscape a tree can require a safe initial offset.
    assert.notEqual(start.kind, 'blocked', String(year));
    if (year >= 1850) assert.equal(start.kind, 'kept', String(year));
  }
});

test('the combined courtyard projection moves only an occupied position and keeps the viewing direction', () => {
  const prior = streetScene(district, 1956).scene;
  const merged = streetScene(district, 1957).scene;
  const position = { x: -82, z: -184, yaw: 1.04, pitch: 0.21 };
  const old = arrive(prior, position);
  assert.equal(old.kind, 'kept');
  const moved = arrive(merged, old.world.pose);
  assert.equal(moved.kind, 'moved');
  assert.equal(moved.reason, 'wall');
  const { pose } = moved.world;
  assert.equal(pose.yaw, position.yaw);
  assert.equal(pose.pitch, position.pitch);
  assert.ok(Math.hypot(pose.x - position.x, pose.z - position.z) < 6);
  assert.equal(arrive(merged, pose).kind, 'kept');
  assert.equal(arrive(prior, pose).kind, 'kept');
});
