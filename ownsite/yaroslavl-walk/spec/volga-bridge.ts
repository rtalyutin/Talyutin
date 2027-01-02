import assert from 'node:assert/strict';
import test from 'node:test';
import { stoneBridge } from '../src/strelka/arsenal.ts';
import { bearing, crossing, invert, serviceLanding, span } from '../src/strelka/crossing.ts';
import { stride, surface } from '../src/strelka/geometry.ts';
import { volgaBridge, volgaBridgePhase } from '../src/strelka/volga-bridge.ts';

function hasFinish(year: number, finish: number, low: number, high: number) {
  return volgaBridge(year)!.data.some(
    (value, i, data) => i % stride === 9 && value === finish && data[i - 7] >= low && data[i - 7] <= high
  );
}

test('the embankment crossing predates the stone barrel and the later buttresses', () => {
  assert.equal(volgaBridge(1819), undefined);
  assert.notDeepEqual(volgaBridge(1820)!.data, volgaBridge(1823)!.data);
  assert.notDeepEqual(volgaBridge(1823)!.data, volgaBridge(1829)!.data);
  assert(hasFinish(1830, surface.wood, -12, -6));
  assert(!hasFinish(1831, surface.wood, -12, -6));
  assert(!hasFinish(1831, surface.iron, 0, 2));
  assert(hasFinish(1832, surface.iron, 0, 2));
  assert(hasFinish(1851, surface.wood, -0.5, 0));
  assert(!hasFinish(1852, surface.wood, -0.5, 0));
  assert.deepEqual(volgaBridge(1832), volgaBridge(1851));
  const stone = stoneBridge();
  assert.deepEqual(volgaBridge(1852), stone);
  assert.deepEqual(volgaBridge(1856), stone);
  const braced = volgaBridge(1857)!;
  assert(braced.data.length > stone.data.length);
  const withLanding = stoneBridge(true);
  assert.deepEqual(braced.data.subarray(0, withLanding.data.length), withLanding.data);
  assert.deepEqual(braced, volgaBridge(1943));
  const paved = volgaBridge(1944)!;
  assert.deepEqual(paved, volgaBridge(1960));
  assert.equal(paved.data.length, braced.data.length);
  assert.notDeepEqual(paved.data, braced.data);
  // Only horizontal faces on the upper carriageway change in 1944.
  for (let i = 0; i < braced.data.length; i += stride) {
    if (paved.data[i + 6] !== braced.data[i + 6]) {
      assert(Math.abs(paved.data[i + 2]) < 0.01 && paved.data[i + 5] > 0.99);
    }
  }
  const forks = volgaBridge(1961)!;
  assert(!hasFinish(1960, surface.glass, 4, 6));
  assert(hasFinish(1961, surface.glass, 4, 6));
  assert(hasFinish(2010, surface.glass, 4, 6));
  assert.deepEqual(forks, volgaBridge(2009));
  assert.notDeepEqual(forks, volgaBridge(2010));
  assert.deepEqual(volgaBridge(2010), volgaBridge(2026));
  assert.equal(volgaBridgePhase(1819), undefined);
  for (const phase of [1820, 1823, 1829, 1831, 1832, 1852, 1857, 1944, 1961, 2010]) {
    assert.equal(volgaBridgePhase(phase), phase);
    assert.notEqual(volgaBridgePhase(phase - 1), phase);
  }
});

test('both decks keep the registered footprint, road clearance and upper lane', () => {
  for (const year of [1820, 1823, 1829, 1831, 1832, 1852, 1857, 1944, 1961, 2010]) {
    const bridge = volgaBridge(year)!;
    assert.equal(bridge.key, 'volga-stone');
    assert.deepEqual(bridge.centre, crossing);
    assert.equal(bridge.angle, bearing);
    assert.equal(bridge.floor, span.top);
    const { data } = bridge;
    assert(data.length % (3 * stride) === 0 && data.every(Number.isFinite));
    let first = Infinity,
      last = -Infinity;
    for (let i = 0; i < data.length; i += stride) {
      const u = data[i],
        v = data[i + 1],
        z = data[i + 2];
      if (Math.abs(u) < span.clear - 0.001) assert(z < 0.01, 'obstacle on deck in ' + year);
      if (Math.abs(v) < 3.5) assert(span.top + z - invert(u) > 3, 'obstacle in passage in ' + year);
      if (Math.abs(z) < 0.01) {
        first = Math.min(first, v);
        last = Math.max(last, v);
      }
    }
    assert(Math.abs(first - span.start) < 0.001);
    assert(Math.abs(last - span.end) < 0.001);
  }
});

test('only the tower side opens onto the upper landing from 1857', () => {
  for (const year of [1855, 1857, 1911, 1944, 1961, 2025]) {
    const { data } = volgaBridge(year)!;
    function railAt(side: number, cut: number) {
      for (let i = 0; i < data.length; i += 3 * stride) {
        const vertices = [i, i + stride, i + 2 * stride];
        if (!vertices.every((j) => side * data[j] >= span.clear - 0.01 && data[j + 2] > 0.05)) continue;
        const along = vertices.map((j) => data[j + 1]);
        if (Math.min(...along) < cut && Math.max(...along) > cut) return true;
      }
      return false;
    }
    const { v, half } = serviceLanding;
    for (const cut of [v - half / 2, v, v + half / 2]) {
      assert.equal(railAt(1, cut), year < 1857, String(year));
      assert.ok(railAt(-1, cut));
    }
    assert.ok(railAt(1, v - half - 0.25));
    assert.ok(railAt(1, v + half + 0.25));
  }
});
