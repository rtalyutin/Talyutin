import assert from 'node:assert/strict';
import test from 'node:test';
import { wallModel } from '../yaroslavl-city/wall-models.js';

const dimensions = {
  early: [8, 3.2, 4],
  logs: [8, 3.6, 6.4],
  'frol-arch': [8, 3.6, 6.4],
  timber: [8, 2.4, 4.2],
  remnant: [8, 2.4, 1.1],
  masonry: [8, 3.8, 7.2],
  'low-masonry': [8, 2, 3],
  estate: [8, 2, 5.2],
  enclosure: [8, 1.2, 2.6],
  parish: [8, 0.88, 2.6],
  'parish-gate': [8, 1.8, 7.6],
  'kazan-wall': [8, 1.8, 5.7],
  'kazan-gate': [8, 1.8, 5.7],
  'kazan-arch': [8, 1.8, 5.7],
  'kazan-tower': [5.8, 5.8, 10.7],
  ravine: [8, 2.4, 4.6],
  'round-turret': [2.8, 2.8, 5.5],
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

// A ray across the entire thickness detects any triangle sealing a light,
// including a backing plane hidden by dark paint in a frontal view.
function opaque(data, x, z) {
  for (let i = 0; i < data.length; i += 12) {
    const edge = (a, b) =>
      (data[i + a] - x) * (data[i + b + 2] - z) - (data[i + b] - x) * (data[i + a + 2] - z);
    const a = edge(0, 4),
      b = edge(4, 8),
      c = edge(8, 0);
    if (Math.abs(a + b + c) < 1e-8) continue;
    if (Math.min(a, b, c) >= -1e-8 || Math.max(a, b, c) <= 1e-8) return true;
  }
  return false;
}

test('estate lights pierce the upper tier and leave the wall below intact at either distance', () => {
  for (const coarse of [false, true]) {
    const { data } = wallModel('estate', coarse);
    for (const centre of [-8 / 3, 0, 8 / 3]) {
      for (const x of [centre - 0.21, centre, centre + 0.21]) {
        assert.ok(opaque(data, x, 2.92));
        assert.ok(!opaque(data, x, 3.22));
        assert.ok(!opaque(data, x, 3.77));
        assert.ok(opaque(data, x, 4.22));
      }
    }
    for (const x of [-3.99, -4 / 3, 4 / 3, 3.99]) assert.ok(opaque(data, x, 3.5));
  }
});

test('parish railings leave open panels between posts on a continuous stone base', () => {
  for (const coarse of [false, true]) {
    const { data } = wallModel('parish', coarse);
    for (const x of [-3.5, 0, 3.5]) {
      assert.ok(opaque(data, x, 0.6));
      assert.ok(!opaque(data, x, 1.66));
    }
    for (const x of [-2, 2]) assert.ok(opaque(data, x, 2.29));
    assert.ok(opaque(data, -0.625, 1.66));
    const gate = wallModel('parish-gate', coarse);
    assert.ok(!opaque(gate.data, 0, 6.35));
    assert.ok(opaque(gate.data, 0, 6.81));
    for (const x of [-3, 3]) assert.ok(opaque(gate.data, x, 1.6));
  }
});

test('Kazan niches are blind and the rectangular entry clears the second axis at both distances', () => {
  for (const coarse of [false, true]) {
    const wall = wallModel('kazan-wall', coarse);
    const gate = wallModel('kazan-gate', coarse);
    const arches = wallModel('kazan-arch', coarse);
    assert.ok(!opaque(arches.data, -1.35, 4.1));
    assert.ok(!opaque(arches.data, 2.65, 2.08));
    assert.ok(opaque(arches.data, 1.2, 1.6));
    assert.ok(opaque(arches.data, 2.65, 3.2));
    for (const x of [-2.64, -2, 0, 2, 2.64]) {
      for (const z of [0.35, 2.22, 4.59]) {
        assert.ok(opaque(wall.data, x, z));
        assert.ok(!opaque(gate.data, x, z));
      }
      assert.ok(opaque(gate.data, x, 4.64));
    }
    for (const x of [-2.66, 2.66]) assert.ok(opaque(gate.data, x, 2.22));
  }
});

test('ravine wall leaves the unknown fabric untextured beneath the timber roof', () => {
  for (const coarse of [false, true]) {
    const { data } = wallModel('ravine', coarse);
    const colors = new Uint32Array(data.buffer);
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 2] < 3.4) assert.equal(colors[i + 3] >>> 24, 0);
    }
    for (const x of [-3.99, 0, 3.99]) assert.ok(opaque(data, x, 3.3));
  }
});

test('unknown wall type cannot silently become a palisade', () => {
  assert.throws(() => wallModel('unknown'), RangeError);
});
