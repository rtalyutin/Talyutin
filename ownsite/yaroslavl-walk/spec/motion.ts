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
  assert.equal(seen.size, 55);
  for (const key of ['house-w140954792', 'house-w75391480', 'house-w150378450', 'house-w140954796']) {
    assert(seen.has(key), key);
  }
});

test('Detail indices reject a missing tail, a repeated owner and a vertex outside the full mesh', () => {
  const item = ['tikhon-house', 6, 3];
  const bin = new ArrayBuffer(12);
  assert.throws(() => readProfiles([item], bin.slice(0, 5), 0));
  assert.throws(() => readProfiles([item, item], bin, 0));
  new DataView(bin).setUint16(2, 6, true);
  assert.throws(() => readProfiles([item], bin, 0));
});

test('T08 · approaching the bridge draws local ironwork without the whole 400 m bank', () => {
  const x = 705,
    z = 57;
  const foot = ground.safe(x, z);
  assert(foot);
  const view = camera({ x, z, y: foot.level + 1.7, yaw: -24 * radians, pitch: -5 * radians }, 16 / 9);
  const lengths = (moving: boolean) =>
    frame(scene.draws, view, [], moving)
      .masonry.filter((draw) => draw.distant?.key === 'volga-rail')
      .map((d) => d.length);
  const full = lengths(false);
  assert.equal(full.length, 1);
  const moving = lengths(true);
  assert(moving.length >= 2 && moving.length <= 4, 'expected a local and a distant run, got ' + moving);
  const total = moving.reduce((a, b) => a + b, 0);
  assert(total < 0.62 * full[0] && total > district.levels.get('volga-rail')!.indices.length);
  assert.deepEqual(lengths(false), full);
});

test('T08 · the thin horizontal rails survive simplification including the span ends', () => {
  const draw = scene.draws.find((d) => d.distant?.key === 'volga-rail')!;
  const coverage = (start: number, length: number) => {
    const bins = new Set<number>();
    for (let i = start; i < start + length; i += 3) {
      const z = [0, 1, 2].map((j) => mesh.xyz[3 * mesh.indices[i + j] + 2]);
      const low = Math.min(...z),
        high = Math.max(...z);
      if (high - low < 1) continue;
      for (let j = Math.ceil(low * 4); j <= Math.floor(high * 4); j++) if (j < 320 * 4) bins.add(j);
    }
    return bins;
  };
  const full = coverage(draw.start, draw.length),
    moving = coverage(draw.distant!.start, draw.distant!.length);
  assert(full.size > 1050);
  assert.deepEqual(moving, full, 'a missing quarter metre in the moving view');
});

test('T05 · keep both short flights visible when crossing the river', () => {
  const draw = scene.draws.find((d) => d.distant?.key === 'volga-rail')!;
  const footprint = ({ start, length }: { start: number; length: number }) => {
    const station = new Set<number>();
    for (let i = start; i < start + length; i += 3) {
      const ids = [i, i + 1, i + 2].map((j) => mesh.indices[j]);
      if (!ids.every((v) => mesh.normals[4 * v + 3] === 7)) continue;
      const east = ids.map((v) => mesh.xyz[3 * v]);
      if (Math.max(...east) - Math.min(...east) > 0.8)
        station.add(Math.round(ids.reduce((s, v) => s + mesh.xyz[3 * v + 2], 0) / 3));
    }
    return station;
  };
  const full = footprint(draw);
  assert(full.size > 20 && Math.min(...full) < 325 && Math.max(...full) > 400);
  assert.deepEqual(footprint(draw.distant!), full);
});

test('Section metadata cannot move an index or an entire range to the next bay', () => {
  const bounds = [705, -60, 715, -40];
  const a = [3, 3, ...bounds],
    b = [3, 3, ...bounds];
  const read = (cuts: number[][], bytes: number[]) =>
    readProfiles([['volga-rail', 6, 6, cuts]], new Uint16Array(bytes).buffer, 0);
  const values = [0, 1, 1, 1, 1, 1];
  assert.equal(read([a, b], values).levels.get('volga-rail')?.sections?.length, 2);
  assert.throws(() => read([a, [3, 3, 715, -60, 705, -40]], values));
  assert.throws(() => read([a, b], [0, 1, 1, 0, 2, 1]));
  assert.throws(() => read([a, b, b], values));
  assert.throws(() => read([a], values));
});
