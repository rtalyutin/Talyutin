import assert from 'node:assert/strict';
import test from 'node:test';
import { readMesh, readScene } from '../src/contract.ts';
import { Ground, groundLevel } from '../src/ground.ts';
import { eternal } from '../src/strelka/eternal.ts';
import { at, lane, peacePlan, peaceEdge } from '../src/strelka/peace.ts';
import { peaceFurniture } from '../src/strelka/peace-furniture.ts';
import { fitPeace } from '../src/peace-walk.ts';
import { raw } from './kit/district.ts';
import data from '../../public/yaroslavl-walk/2026-scene.json' with { type: 'json' };

test('dedication stone, two separate pylons and the two later entrance stelae', () => {
  const level = () => 19;
  assert.equal(eternal(1964, level), undefined);
  assert.equal(eternal(1965, level)?.walls.length, 1);
  assert.equal(peacePlan(1967), undefined);
  assert.equal(eternal(1968, level)?.walls.length, 3);
  const stelae = (year: number) =>
    peaceFurniture(year, level).filter((item) =>
      [at(7.06, 41.73), at(-9.46, 40.06)].some(
        ([x, y]) => Math.hypot(item.centre[0] - x, item.centre[1] - y) < 0.01
      )
    );
  assert.equal(stelae(2020).length, 0);
  assert.equal(stelae(2023).length, 0);
  assert.equal(stelae(2024).length, 2);
  assert.equal(stelae(2026).length, 2);
});

test('the walk gains only the boulevard, retaining the original ground beyond it', () => {
  const scene = readScene(structuredClone(data), 2026);
  const mesh = readMesh(raw('2026-mesh.bin.gz'), scene);
  const original = scene.heights;
  const outside = scene.barriers.filter((b) =>
    'circle' in b ? b.circle[0] > 720 : b.points.every((p) => p[0] > 720)
  );
  fitPeace(scene, mesh);
  assert.ok(outside.length > 0 && outside.every((b) => scene.barriers.includes(b)));
  for (let j = 0; j < original.depth; j++) {
    const a = j * original.width,
      k = (j + 1) * scene.heights.width - original.width;
    assert.deepEqual(
      Array.from(scene.heights.samples.slice(k, k + original.width)),
      Array.from(original.samples.slice(a, a + original.width))
    );
  }
  const ground = new Ground(scene.heights, scene.bounds, scene.barriers);
  const free = (u: number, v: number) => {
    const [x, y] = at(u, v);
    return ground.safe(x, -y);
  };
  for (const [u, v] of [
    [4.9, 0],
    [-4.95, 0],
    [-0.49, 3.75],
    [7.06, 41.73],
    [-9.46, 40.06],
    [40, 9],
  ])
    assert.equal(free(u, v), null);
  assert.ok(ground.safe(542, 123));
  const [x, y] = at(0, 0);
  const foot = ground.safe(x, -y);
  assert.ok(foot);
  assert.ok(Math.abs(foot.level - groundLevel(scene.heights, x, -y)! - 0.18) < 1e-5);
  assert.ok(peaceEdge(540, 57) < 0);
  for (const side of [-1, 1])
    for (let v = -2; v >= -165; v -= 0.5) assert.ok(free(lane(side, v), v), 'alley ' + side + ' at ' + v);
  assert.equal(groundLevel(scene.heights, 775, 371), groundLevel(original, 775, 371));
});
