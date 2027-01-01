import assert from 'node:assert/strict';
import test from 'node:test';
import { dwelling, outline } from '../src/house156/architecture.ts';
import { stride, surface } from '../src/strelka/geometry.ts';

const near = dwelling();
const far = dwelling(true);
const cut = dwelling(false, true);

function range(data: Float32Array, axis: number) {
  let low = Infinity,
    high = -Infinity;
  for (let i = axis; i < data.length; i += stride) {
    low = Math.min(low, data[i]);
    high = Math.max(high, data[i]);
  }
  return [low, high];
}

test('the 10 by 12 m log house and its steps are separate obstacles at both scales', () => {
  const [house, steps] = outline();
  assert.deepEqual(house, [
    [-5, -6],
    [5, -6],
    [5, 6],
    [-5, 6],
  ]);
  assert.equal(steps[2][1], house[1][1]);
  assert(steps[0][1] < -6 && steps[1][0] < 5);
  for (const mesh of [near, far]) {
    assert(Math.abs(range(mesh, 1)[0] - steps[0][1]) < 0.01);
    assert(range(mesh, 2)[0] >= -0.31);
  }
  assert.equal(range(near, 2)[1], range(far, 2)[1]);
  const stones = new Set<string>();
  for (let i = 0; i < near.length; i += stride) {
    const x = near[i],
      y = near[i + 1];
    if (near[i + 9] === surface.matte && near[i + 2] > 0 && Math.abs(x) > 4.5 && Math.abs(y) > 5.5)
      stones.add([Math.sign(x), Math.sign(y)].join());
  }
  assert.equal(stones.size, 4);
});

test('only the cutaway exposes the 6 by 6 m lining and its surrounding clay', () => {
  assert(range(cut, 2)[0] < -1 && range(cut, 2)[1] < 1);
  const lining: [number, number][] = [];
  let floor = false;
  for (let i = 0; i < cut.length; i += stride) {
    const x = cut[i],
      y = cut[i + 1],
      z = cut[i + 2];
    if (z >= -0.4) continue;
    if (cut[i + 9] === surface.wood) {
      lining.push([x, y]);
      assert(Math.abs(x) > 2.7 || y > 2.7, 'open front of cutaway');
    }
    if (
      cut[i + 9] === surface.matte &&
      cut[i + 5] === 1 &&
      Math.abs(x) > 3 &&
      Math.abs(x) < 4 &&
      Math.abs(y) < 4 &&
      z < -1.2
    )
      floor = true;
  }
  assert(floor);
  for (const axis of [0, 1]) {
    const coordinate = lining.map((p) => p[axis]);
    assert.equal(Math.max(...coordinate), 3);
    assert.equal(Math.min(...coordinate), -3);
  }
});

test('both renderers receive finite triangles with unit normals within the detail budgets', () => {
  for (const [mesh, limit] of [
    [near, 9000],
    [far, 400],
    [cut, 2000],
  ] as const) {
    assert(mesh.length > 0 && mesh.length <= limit * stride * 3);
    assert.equal(mesh.length % (stride * 3), 0);
    assert(mesh.every(Number.isFinite));
    const seen = new Set<string>();
    for (let i = 0; i < mesh.length; i += stride * 3) {
      assert(Math.abs(Math.hypot(mesh[i + 3], mesh[i + 4], mesh[i + 5]) - 1) < 1e-5);
      const triangle = [i, i + stride, i + stride * 2]
        .map((j) => mesh.subarray(j, j + 3).join())
        .sort()
        .join('/');
      assert(!seen.has(triangle), 'coincident triangle');
      seen.add(triangle);
    }
  }
});
