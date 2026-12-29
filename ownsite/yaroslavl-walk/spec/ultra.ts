import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { readScene } from '../src/contract.ts';
import { eyeHeight } from '../src/ground.ts';
import { gardenLayout } from '../src/garden.ts';
import { bankGrid } from '../src/riverbanks.ts';
import { district } from './kit/district.ts';
import { Tour, tourLength, tourPose, tourSeconds, alongTrail, onTrail } from '../src/tour.ts';
import { World, pace, start } from '../src/world.ts';
import { readGarden, ultraFiles } from '../src/ultra.ts';
import { visitorPose, visitorCount } from '../src/visitors.ts';

const dir = new URL('../../public/yaroslavl-walk/', import.meta.url);
const read = (name: string) => readFileSync(new URL(name, dir));
const scene = readScene(JSON.parse(read('scene.json').toString()));
const garden = gunzipSync(read('ultra-garden.bin.gz'));
const data = garden.buffer.slice(garden.byteOffset, garden.byteOffset + garden.length) as ArrayBuffer;

test('all additional downloads are versioned separately from the historical datasets', () => {
  const deployed = JSON.parse(read('manifest.json').toString()).files;
  const calendar = JSON.parse(read('walk.json').toString());
  let bytes = 0;
  for (const name of ultraFiles) {
    const resource = read(name);
    assert.ok(!calendar.files[name], name);
    assert.equal(createHash('sha256').update(resource).digest('hex'), deployed[name], name);
    bytes += resource.length;
  }
  assert.ok(bytes < 11 * 1024 * 1024, bytes + ' optional bytes');
  assert.equal(ultraFiles.length, new Set(ultraFiles).size);
});

test('garden groups match the 1911 site and replace only specified plantings', () => {
  const layer = readGarden(data);
  assert.equal(layer.selection, scene.selection);
  assert.ok(layer.skip.size > 0);
  for (const id of layer.skip) assert.ok(scene.draws.some((d) => d.pass === 'grove' && d.offset === id));
  const people = layer.draws.flatMap((d) => (d.actor === undefined ? [] : [d.actor])).sort();
  assert.deepEqual(
    people,
    Array.from({ length: visitorCount }, (_, i) => i)
  );
  assert.ok(layer.draws.some((d) => d.pass === 'meadow' && d.fade));
  assert.throws(() => readGarden(data.slice(0, 20)));
  assert.throws(() => readGarden(data.slice(0, -2)));
  const corrupt = data.slice(0);
  new DataView(corrupt).setUint32(0, 0x7fffffff, true);
  assert.throws(() => readGarden(corrupt));
});

test('the 1911 relief preserves the portico, lamp, visitors and flying gulls in Ultra', () => {
  const layer = readGarden(data);
  const original = layer.mesh.instances.slice();
  const { indices, normals } = layer.mesh;
  // Ultra material codes for the portico, lamp and gull body in garden-light.ts.
  const fixed = [7, 8, 16].map((kind) => {
    const group = layer.draws.find((d) => normals[indices[d.start] * 4 + 3] === kind);
    assert.ok(group, `missing garden material ${kind}`);
    return group;
  });
  assert.deepEqual(
    fixed.map((d) => d.count),
    [6, 1, 6]
  );
  const { draws, instances } = gardenLayout(layer, bankGrid(district.values));
  for (const draw of [...fixed, ...layer.draws.filter((d) => d.actor !== undefined)]) {
    const start = draw.offset * 8,
      end = start + draw.count * 8;
    assert.deepEqual(instances.subarray(start, end), original.subarray(start, end));
    assert.deepEqual(
      draws.find((d) => d.offset === draw.offset),
      draw
    );
  }
  assert.deepEqual(layer.mesh.instances, original);
});

test('Ultra trunks and crowns still move and clear the riverbank together', () => {
  const layer = readGarden(data);
  const { draws, instances } = gardenLayout(layer, bankGrid(district.values));
  const { indices, normals } = layer.mesh;
  const trunks = draws.filter((d) => d.pass === 'masonry' && normals[indices[d.start] * 4 + 3] === 0);
  const crowns = draws.filter((d) => d.pass === 'grove');
  assert.ok(crowns.length > 0 && crowns.length < layer.draws.filter((d) => d.pass === 'grove').length);
  assert.ok(crowns.some((d) => instances[d.offset * 8 + 1] !== layer.mesh.instances[d.offset * 8 + 1]));
  const transforms = (d: { offset: number; count: number }) =>
    instances.slice(d.offset * 8, (d.offset + d.count) * 8);
  assert.deepEqual(trunks.map(transforms), crowns.map(transforms));
});

test('manual and guided cameras share the same origin, collision tests and ground', () => {
  assert.ok(tourLength >= 30 && tourLength < 31);
  assert.deepEqual(tourPose(0), start);
  for (const hz of [6, 24, 30, 60]) {
    const world = new World(scene);
    const tour = new Tour();
    let walked = 0;
    for (let i = 1; i <= hz * tourSeconds + 1; i++) {
      const before = world.pose;
      const more = tour.advance(world, 1 / hz);
      const current = world.pose;
      const segment = Math.hypot(current.x - before.x, current.z - before.z);
      assert.ok(segment <= pace / hz + 0.00001);
      walked += segment;
      assert.ok(onTrail(current.x, current.z));
      assert.equal(world.limit, null);
      const foot = world.ground.safe(current.x, current.z);
      assert.ok(foot);
      assert.ok(Math.abs(current.y - eyeHeight - foot.level) < 0.001);
      assert.ok(Math.abs(walked - alongTrail(i / hz)) < 0.003);
      if (!more) {
        assert.ok(i >= hz * tourSeconds);
        break;
      }
    }
    const last = tourPose(tourSeconds);
    assert.ok(Math.abs(tourLength - walked) < 0.003);
    for (const key of ['x', 'z', 'yaw', 'pitch'] as const)
      assert.ok(Math.abs(world.pose[key] - last[key]) < 0.00001);
    world.step({ side: 0, straight: 1, turn: 0, tilt: 0 }, 0.2);
    assert.ok(Math.hypot(world.pose.x - last.x, world.pose.z - last.z) > 0.4);
  }
});

test('pedestrians finish a circuit on continuous navigable ground', () => {
  const world = new World(scene);
  for (let i = 0; i < visitorCount; i++) {
    let p = visitorPose(i, 0, scene.heights).origin;
    for (let j = 1; j <= 1200; j++) {
      const pose = visitorPose(i, j / 10, scene.heights);
      assert.ok(Object.values(pose).flat().every(Number.isFinite));
      const [x, y, z, heading] = pose.origin;
      assert.equal(world.ground.safe(x, z)?.level, y);
      const distance = Math.hypot(x - p[0], z - p[2]);
      assert.ok(distance < 0.16 && Math.cos(heading - p[3]) > 0.99);
      if (distance > 0.01)
        assert.ok(((x - p[0]) * Math.sin(heading) + (z - p[2]) * Math.cos(heading)) / distance > 0.99);
      p = pose.origin;
    }
  }
});

test('resolution changes gradually and remains bounded at both presentation rates', async () => {
  const { MotionResolution } = await import('../src/pacing.ts');
  for (const hz of [30, 60] as const) {
    const quality = new MotionResolution();
    let time = 10;
    for (let i = 0; i < 120; i++) quality.frame((time += 1000 / hz), hz);
    quality.frame((time += 375), hz);
    assert.equal(quality.factor, 1);
    for (let i = 0; i < 360; i++) quality.frame((time += 2000 / hz), hz);
    assert.equal(quality.factor, 0.5625);
    quality.reset();
    for (let i = 0; i < 1200; i++) quality.frame((time += 1000 / hz), hz);
    assert.equal(quality.factor, 1);
  }
});
