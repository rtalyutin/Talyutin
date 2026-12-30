import assert from 'node:assert/strict';
import test from 'node:test';
import { wallModel } from '../yaroslavl-city/wall-models.js';
import { precincts } from '../yaroslavl-city/wall-precincts.js';

// Intersect a horizontal line with the masonry itself. The roof overhang
// must not disguise an open joint between the enclosure and either end.
function section(data, y, z) {
  const crossings = [];
  for (let i = 0; i < data.length; i += 12) {
    const weight = (a, b) =>
      (data[i + a + 1] - y) * (data[i + b + 2] - z) - (data[i + a + 2] - z) * (data[i + b + 1] - y);
    const a = weight(4, 8),
      b = weight(8, 0),
      c = weight(0, 4);
    if (Math.abs(a + b + c) < 1e-8 || (Math.min(a, b, c) < 0 && Math.max(a, b, c) > 0)) continue;
    crossings.push((a * data[i] + b * data[i + 4] + c * data[i + 8]) / (a + b + c));
  }
  return [Math.min(...crossings), Math.max(...crossings)];
}

test('the single-domed house church keeps its outline and both wall joints at either distance', () => {
  const near = wallModel('leonty');
  const far = wallModel('leonty', true);
  assert.ok(far.data.length < near.data.length / 2);
  for (const { data, top, bottom, radius } of [near, far]) {
    assert.equal(top, 18);
    assert.ok(Math.abs(bottom + 1.6) < 1e-6);
    assert.equal(data.length % 12, 0);
    assert.ok(data.every(Number.isFinite));
    const paint = new Uint32Array(data.buffer);
    let halfWidth = 0;
    for (let i = 0; i < data.length; i += 4) {
      const [x, y, z] = data.subarray(i, i + 3);
      assert.ok(Math.hypot(x, y, z) <= radius + 1e-6);
      assert.ok(Math.abs(x) <= 8 && Math.abs(y) <= 4);
      assert.ok([0, 2, 3, 6, 9].includes(paint[i + 3] >>> 24));
      halfWidth = Math.max(halfWidth, Math.abs(y));
      if (z > 11) assert.ok(Math.hypot(x - 1, y) < 2, 'one central drum and head');
    }
    assert.equal(halfWidth, 4);
    const ends = section(data, 0, 5.2);
    assert.ok(ends[0] < -7.7 && ends[1] > 7.7);
    const [west, east] = section(data, 2.2, 2);
    assert.ok(west < -7.7 && east < 7.4, 'the curved eastern apse recedes from the wall axis');
  }
});

test('the two dated enclosure runs terminate in the masonry at both detail levels', () => {
  const { parts } = precincts.find((site) => site.site === 'metropolitan');
  const church = parts.find((part) => part.kind === 'leonty');
  const enclosure = parts.find((part) => part.kind === 'estate');
  assert.ok(church.start <= enclosure.start && church.end >= enclosure.end);
  const [[east, north]] = church.points;
  const c = Math.cos(church.yaw),
    s = Math.sin(church.yaw);
  const joints = enclosure.runs
    .flatMap(([a, b]) => [a, b])
    .map(([u, v]) => {
      const dx = u - east,
        dy = v - north;
      return [dx * c + dy * s, dy * c - dx * s];
    })
    .filter(([x, y]) => Math.abs(x) <= 8 && Math.abs(y) <= 4);
  assert.equal(joints.length, 2);
  assert.ok(joints[0][0] * joints[1][0] < 0);
  for (const coarse of [false, true]) {
    const { data } = wallModel('leonty', coarse);
    const { top } = wallModel('estate', coarse);
    for (const [x, y] of joints) {
      for (const z of [0.1, 1.8, 3.5, 4.6, top]) {
        const [west, east] = section(data, y, z);
        assert.ok(x > west && x < east, `wall joint at ${x}, ${y}, ${z}`);
      }
    }
  }
});
