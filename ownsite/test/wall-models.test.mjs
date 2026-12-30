import assert from 'node:assert/strict';
import test from 'node:test';
import { wallModel } from '../yaroslavl-city/wall-models.js';

const dimensions = {
  early: [8, 3.2, 4],
  logs: [8, 3.6, 6.4],
  timber: [8, 2.4, 4.2],
  remnant: [8, 2.4, 1.1],
  masonry: [8, 3.8, 7.2],
  'low-masonry': [8, 2, 3],
  watch: [9, 9, 15],
  gate: [9, 9, 16],
  'stone-watch': [9, 9, 19],
  'stone-cap': [9, 9, 11],
  'stone-gate': [9, 9, 11],
  'stone-watch-gate': [9, 9, 19],
};

for (const [kind, [width, depth, height]] of Object.entries(dimensions)) {
  test(`wall mesh ${kind} retains bounds, winding and materials at both distances`, () => {
    const near = wallModel(kind);
    const far = wallModel(kind, true);
    assert.ok(near.data.length > far.data.length);
    if (width === 8) assert.ok(far.data.length / 12 < 70);
    for (const { data, top, bottom, radius } of [near, far]) {
      assert.ok(data instanceof Float32Array);
      assert.equal(data.length % 12, 0);
      assert.ok(data.every(Number.isFinite));
      const paint = new Uint32Array(data.buffer);
      const axis = [0, 1, 2].map((n) => data.filter((_, i) => i % 4 === n));
      const round = (x) => Math.round(x * 1000) / 1000;
      assert.deepEqual(
        axis.map((a) => round(Math.min(...a))),
        [-width / 2, -depth / 2, -1.6]
      );
      assert.deepEqual(
        axis.map((a) => round(Math.max(...a))),
        [width / 2, depth / 2, height]
      );
      assert.equal(round(top), height);
      assert.equal(round(bottom), -1.6);
      let volume = 0;
      for (let i = 0; i < data.length; i += 12) {
        assert.equal(paint[i + 3], paint[i + 7]);
        assert.equal(paint[i + 3], paint[i + 11]);
        assert.ok([0, 2, 3, 6, 8, 9].includes(paint[i + 3] >>> 24));
        const [x, y, z] = data.subarray(i, i + 3);
        assert.ok(Math.hypot(x, y, z) <= radius + 1e-6);
        const [a, b, c] = [data[i + 4] - x, data[i + 5] - y, data[i + 6] - z];
        const [d, e, f] = [data[i + 8] - x, data[i + 9] - y, data[i + 10] - z];
        const [nx, ny, nz] = [b * f - c * e, c * d - a * f, a * e - b * d];
        assert.ok(Math.hypot(nx, ny, nz) > 1e-6);
        volume += (nx * x + ny * y + nz * z) / 6;
        // A face spanning the centre can obstruct the road even when its vertices do not.
        if (kind.endsWith('gate') && Math.min(z, data[i + 6], data[i + 10]) < 4.6 - 1e-6) {
          const xs = [x, data[i + 4], data[i + 8]];
          assert.ok(Math.max(...xs) <= -2 || Math.min(...xs) >= 2);
        }
      }
      assert.ok(volume > 0);
    }
  });
}

test('unknown wall type cannot silently become a palisade', () => {
  assert.throws(() => wallModel('unknown'), RangeError);
});
