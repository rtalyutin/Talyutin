import assert from 'node:assert/strict';
import test from 'node:test';
import { readProfiles } from '../src/strelka/motion.ts';
import { assembled, district } from './kit/district.ts';
import { camera, frame, radians } from '../src/camera.ts';
import { facingWalls, squareWalls } from '../src/square-walls.ts';

const { scene, mesh, ground } = assembled();
const panels = scene.barriers.flatMap((s) => ('points' in s && s.opaque ? s.opaque : [])),
  walls = squareWalls(scene, mesh);
for (const [x, z, h, t, limit] of [
  [721.78, 345.88, 0.08, -0.75, 0.84],
  [705, 57, -24, 5, 0.65],
  [922, 440, 170, 2, 0.56],
]) {
  test(
    'Moving view limits distant geometry and comes back to the original surfaces from ' + x + ', ' + z,
    () => {
      let full = 0,
        light = 0;
      const safe = ground.safe(x, z);
      assert(safe);
      for (let i = 0; i < 32; i++) {
        const yaw = h * radians + Math.round(Math.sin(((i + 1) * Math.PI) / 16) * 425) * 0.0021;
        const view = camera({ x, y: 1.7 + safe.level, z, yaw, pitch: -t * radians }, 16 / 9);
        const occlusion = facingWalls(view.eye, panels, walls);
        const still = frame(scene.draws, view, occlusion);
        const moving = frame(scene.draws, view, occlusion, true);
        assert.deepEqual(frame(scene.draws, view, occlusion), still);
        for (const draws of Object.values(still)) for (const d of draws) full += d.count * d.length;
        for (const draws of Object.values(moving))
          for (const d of draws) {
            assert(d.start >= 0 && d.length > 0 && d.start + d.length <= mesh.indices.length);
            light += d.count * d.length;
          }
      }
      assert(light > 0 && light < full * limit, 'moving ' + light / 32 + ', stationary ' + full / 32);
      assert.deepEqual(ground.safe(x, z), safe);
    }
  );
}

test('The moving surface retains every wet triangle and all four boundary chains per tile', () => {
  const { xyz, indices } = mesh;
  function coastline(d: { start: number; length: number }, edge: Set<number>) {
    const wet = [];
    for (let i = d.start; i < d.start + d.length; i += 3) {
      const a = indices[i],
        b = indices[i + 1],
        c = indices[i + 2];
      const dx = xyz[3 * b] - xyz[3 * a],
        dz = xyz[3 * b + 2] - xyz[3 * a + 2];
      assert(
        dz * (xyz[3 * c] - xyz[3 * a]) > dx * (xyz[3 * c + 2] - xyz[3 * a + 2]),
        'inverted or flat land triangle'
      );
      if (Math.min(xyz[3 * a + 1], xyz[3 * b + 1], xyz[3 * c + 1]) <= 0) wet.push([a, b, c].join('/'));
      for (const [u, v] of [
        [a, b],
        [b, c],
        [c, a],
      ]) {
        const key = Math.min(u, v) * mesh.indices.length + Math.max(u, v);
        if (!edge.delete(key)) edge.add(key);
      }
    }
    return wet.sort();
  }
  let tiles = 0,
    wetCount = 0;
  for (const d of scene.draws) {
    if (d.pass !== 'land' || !d.distant) continue;
    const near = new Set<number>(),
      far = new Set<number>();
    const shore = coastline(d, near);
    assert.deepEqual(coastline(d.distant, far), shore);
    assert.deepEqual(near, far, 'open edge between neighbouring tiles');
    tiles++;
    wetCount += shore.length;
  }
  assert(tiles > 300 && wetCount > 500);
});

test('Near and distant masonry share support, material range and finials', () => {
  const { xyz, indices } = mesh;
  const seen = new Set<string>();
  for (const d of scene.draws) {
    const level = d.distant;
    if (!level?.key) continue;
    assert(!seen.has(level.key));
    seen.add(level.key);
    const item = district.levels.get(level.key);
    assert(item && item.count === d.length && level.length === item.indices.length);
    const first = indices[d.start];
    let summit = -Infinity;
    for (let i = 0; i < level.length; i++) {
      const v = indices[level.start + i];
      assert(v === first + item.indices[i]);
      summit = Math.max(summit, xyz[v * 3 + 1]);
    }
    assert.equal(summit, d.box[4], level.key);
  }
  assert.deepEqual(seen, new Set(district.levels.keys()));
  assert.equal(seen.size, 28);
});

test('Detail indices reject a missing tail, a repeated owner and a vertex outside the full mesh', () => {
  const item = ['tikhon-house', 6, 3];
  const bin = new ArrayBuffer(12);
  assert.throws(() => readProfiles([item], bin.slice(0, 5), 0));
  assert.throws(() => readProfiles([item, item], bin, 0));
  new DataView(bin).setUint16(2, 6, true);
  assert.throws(() => readProfiles([item], bin, 0));
});
