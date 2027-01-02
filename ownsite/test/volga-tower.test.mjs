import assert from 'node:assert/strict';
import { test } from 'node:test';
import { foreWalls, volgaTower } from '../yaroslavl-city/volga-tower.js';

// Orthographic rays through the packed city mesh. Test the actual triangles,
// independently of the analytic floor and wall tests used during a walk.
function hits({ data }, axis, a, b) {
  const values = [];
  for (let i = 0; i < data.length; i += 12) {
    const u = i + ((axis + 1) % 3),
      v = i + ((axis + 2) % 3),
      w = i + axis;
    const x = data[u + 4] - data[u],
      y = data[v + 4] - data[v];
    const X = data[u + 8] - data[u],
      Y = data[v + 8] - data[v];
    const det = x * Y - y * X;
    if (Math.abs(det) < 1e-8) continue;
    const s = ((a - data[u]) * Y - (b - data[v]) * X) / det;
    const t = ((b - data[v]) * x - (a - data[u]) * y) / det;
    if (s >= -1e-6 && t >= -1e-6 && s + t <= 1 + 1e-6)
      values.push(data[w] + s * (data[w + 4] - data[w]) + t * (data[w + 8] - data[w]));
  }
  return values.sort((x, y) => x - y);
}

test('the first gate turns left inside the curved forework, the later gate goes straight through', () => {
  const early = volgaTower(1669),
    later = volgaTower(1710);
  assert.ok(Math.abs(early.top - 35.68) < 0.02);
  assert.ok(later.top >= 18 && later.top < 21);
  for (const z of [0.2, 0.67, 1.8, 2.1])
    for (const u of [-2.149, 0, 2.149]) {
      const river = hits(early, 0, u, z);
      assert.ok(river[0] > 14.4 && river.at(-1) < 16.4);
      assert.ok(hits(early, 1, z, 12.5 + u).at(-1) < 0);
      assert.deepEqual(hits(later, 0, u, z), []);
    }
  for (const m of [early, later]) {
    const centre = hits(m, 2, 0, 0)[0],
      edge = hits(m, 2, 0, 1.99)[0];
    assert.ok(centre > 4 && edge > 2.5 && edge < centre - 1);
    assert.ok(hits(m, 0, 2.35, 1.7)[0] < -8.6);
    assert.ok(hits(m, 1, 0.65, 8.05).every((y) => Math.abs(y) > 2.149));
  }
  assert.ok(hits(early, 2, 12.5, 6.45)[0] > 4);
});

test('the gate is sealed before the first crossing and the 1832 shell is open to the sky', () => {
  for (const year of [1815, 1820, 1821, 1832, 1847]) {
    const m = volgaTower(year);
    assert.ok(hits(m, 0, 0, 1.2).length >= 2);
    const roof = hits(m, 2, 0, 0).at(-1);
    assert.ok(year < 1832 ? roof > 17 : roof < 10, String(year));
  }
});

test('the arsenal has its own model, with just the attached eating house here until 1882', () => {
  assert.equal(volgaTower(1660), undefined);
  assert.equal(volgaTower(1882), undefined);
  for (const year of [1815, 1848, 1857, 1881]) {
    const m = volgaTower(year);
    assert.ok(hits(m, 2, 0, 9).at(-1) > 3);
    if (year >= 1848) assert.deepEqual(hits(m, 2, 0, 0), []);
    assert.deepEqual(hits(m, 2, 0, 11), []);
  }
});

test('the forework collision polygons are convex and follow the actual outer wall', () => {
  const m = volgaTower(1680);
  const rings = foreWalls();
  assert.ok(rings.length > 0);
  for (const ring of rings)
    for (let i = 0; i < ring.length; i++) {
      const [x, y] = ring[i],
        [u, v] = ring[(i + 1) % ring.length],
        [a, b] = ring[(i + 2) % ring.length];
      assert.ok((u - x) * (b - v) - (v - y) * (a - u) > 0);
      assert.ok(hits(m, 2, Math.fround(x), Math.fround(y))[0] < 0);
    }
});

test('each phase exports finite, nondegenerate triangles in the four-word city format', () => {
  for (const year of [1669, 1710, 1815, 1820, 1821, 1846, 1848, 1857]) {
    const { data } = volgaTower(year);
    assert.equal(data.length % 12, 0);
    for (let i = 0; i < data.length; i += 12) {
      const x = data[i + 4] - data[i],
        y = data[i + 5] - data[i + 1],
        z = data[i + 6] - data[i + 2];
      const u = data[i + 8] - data[i],
        v = data[i + 9] - data[i + 1],
        w = data[i + 10] - data[i + 2];
      assert.ok(Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u) > 1e-8, year + ' / ' + i);
    }
  }
});
