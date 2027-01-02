import assert from 'node:assert/strict';
import { test } from 'node:test';
import { distance } from '../yaroslavl-walk/src/strelka/field.ts';
import { streetPlan } from '../yaroslavl-city/streets.js';
import { bridgeFloor, decks, frolTier, frolWays } from '../yaroslavl-city/wall-passages.js';
import { meta, surveyAt, natural } from '../scripts/yaroslavl-walls-relief.mjs';
import { rootHeight } from '../yaroslavl-city/grass.js';
import { gradeFor, valleySurface, valleyLevel } from '../yaroslavl-city/neighbourhood.js';
import { wallTerrain } from '../yaroslavl-city/wall-terrain.js';
import { frolBridge, frolWorks } from '../yaroslavl-city/frol-bridge.js';
import { descentAt } from '../yaroslavl-city/volga-descent.js';

const angle = (-42.6 * Math.PI) / 180;
const point = (t, r = 0) => [
  518 + t * Math.cos(angle) - r * Math.sin(angle),
  -142 + t * Math.sin(angle) + r * Math.cos(angle),
];

function floor(year, key, level) {
  const sites = Object.fromEntries([...decks.keys()].map((name, row) => [name, { row }]));
  const positions = new Float32Array(16 * decks.size);
  const i = sites[key].row * 16;
  positions.set([518, -142, 19.5, angle], i);
  positions[i + 11] = year;
  positions[i + 15] = year + 1;
  return bridgeFloor(sites, positions, year, level);
}

test('the dry strip under the vault must not lift a pedestrian to the deck', () => {
  const walk = floor(1817, 'frol-stone', () => 12.1);
  assert.equal(walk(...point(5.5), 'ground'), 12.1);
  assert.equal(walk(...point(5.5), 'frol'), 19.5);
});

test('both 1790 decks serve different destinations and retire together with their paths', () => {
  const walk = floor(1790, 'frol-later', () => 12.1);
  assert.equal(walk(...point(0, 55)), 19.5);
  for (const year of [1785, 1788, 1790, 1795]) {
    const paths = streetPlan(year, [], {}).routes.filter((r) => r.key === 'frol-second');
    assert.equal(paths.length, [1788, 1790].includes(year) ? 2 : 0);
  }
});

test('the new roadway crosses the 1832 fill, never the open excavation', () => {
  for (const year of [1711, 1830, 1831, 1832, 1833]) {
    const route = streetPlan(year, [], {}).routes.find((r) => r.key === 'frol-square');
    assert.equal(Boolean(route), year >= 1832, String(year));
  }
});

function ground(year) {
  const grid = surveyAt(year);
  const grade = gradeFor(year);
  const terrain = valleySurface(
    meta,
    { ...grid, level: (x, y) => rootHeight(meta, grid.values, x, y) },
    grade,
    year
  );
  const values = wallTerrain(meta, terrain, year, natural) ?? terrain.values;
  return valleyLevel(meta, values, terrain.level, grade);
}

// Cast vertical rays into the assembled triangles. The model's analytic
// collision function must not be used as its own geometric reference.
function underside({ data, floor }, t, r) {
  let roof = Infinity;
  for (let i = 0; i < data.length; i += 30) {
    const x = data[i],
      y = data[i + 1],
      z = data[i + 2];
    const a = data[i + 10] - x,
      b = data[i + 11] - y,
      c = data[i + 20] - x,
      d = data[i + 21] - y;
    const det = a * d - b * c;
    if (Math.abs(det) < 1e-8) continue;
    const u = ((t - x) * d - (r - y) * c) / det,
      v = (a * (r - y) - b * (t - x)) / det;
    if (u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6) continue;
    roof = Math.min(roof, floor + z + u * (data[i + 12] - z) + v * (data[i + 22] - z));
  }
  assert.ok(Number.isFinite(roof), String(t));
  return roof;
}

test('the 1817 bed clears all three barrels at the centreline and both facades', () => {
  const level = ground(1817),
    bridge = frolBridge('frol-stone', 1817);
  for (const r of [-4.8, 0, 4.8]) {
    for (const [centre, half] of [
      [-16.5, 5.1],
      [0, 7.35],
      [16.5, 5.1],
    ]) {
      const samples = Math.ceil((half - 0.14) / 0.25);
      for (let j = -samples; j <= samples; j++) {
        const t = centre + ((half - 0.14) * j) / samples;
        const clearance = underside(bridge, t, r) - level(...point(t, r));
        assert.ok(clearance > (j === 0 ? 4 : 0.25), JSON.stringify({ t, r, clearance }));
      }
    }
    for (const t of [-25, -9, 9, 25]) assert.ok(underside(bridge, t, r) < level(...point(t, r)));
  }
});

test('both directions use the landings, while the path below stays on the ravine floor', () => {
  for (const [year, key, r] of [
    [1655, 'frol-wood', 0],
    [1790, 'frol-later', 0],
    [1790, 'frol-later', 55],
    [1817, 'frol-stone', 0],
  ]) {
    const level = ground(year),
      walk = floor(year, key, level);
    const tier = (p, from) => frolTier(year, ...p, level(...p), 0.34, 1.86, from);
    for (const sign of [-1, 1]) {
      let state = 'ground',
        previous = level(...point(-40 * sign, r));
      for (let i = -200; i <= 200; i++) {
        const t = i * 0.2 * sign,
          p = point(t, r);
        state = tier(p, state);
        if (Math.abs(i) === 150) assert.notEqual(state, 'wall');
        else assert.equal(state, Math.abs(i) < 150 ? 'frol' : 'ground');
        const z = walk(...p, state);
        assert.ok(Math.abs(z - previous) < 0.1, JSON.stringify({ year, t, r, state, z, previous }));
        previous = z;
      }
    }
    for (let i = -40; i <= 40; i++) {
      const p = point(5.5, r + i * 0.2);
      assert.equal(tier(p, 'ground'), 'ground');
      assert.equal(walk(...p, 'ground'), level(...p));
    }
    assert.equal(tier(point(8.4, r), 'ground'), 'wall');
    assert.equal(tier(point(5.5, r + (r === 0 ? 4.5 : 3.1)), 'frol'), 'wall');
  }
});

test('the earthworks have rails only until the square becomes walkable', () => {
  for (const year of [1829, 1830, 1831, 1832]) {
    const level = ground(year);
    const rails = frolWorks(year, level);
    assert.equal(rails.length, year === 1830 || year === 1831 ? 1 : 0);
    if (rails.length) assert.ok(rails[0].walls.length >= 4);
    if (year === 1832)
      for (let i = -160; i <= 160; i++) {
        const p = point(i * 0.2);
        assert.equal(frolTier(year, ...p, level(...p), 0.34, 1.86, 'ground'), 'ground');
        assert.ok(Math.abs(level(...p) - 19.5) < 0.1);
      }
  }
});

test('the approach grades remain traversable across the change in survey and the works', () => {
  for (const year of [1655, 1711, 1790, 1817, 1823, 1830, 1832]) {
    const level = ground(year);
    for (const path of [descentAt(year).points, ...frolWays(year).map((way) => way[2])]) {
      let previous = level(...path[0]);
      for (let i = 1; i < path.length; i++) {
        const [x, y] = path[i - 1],
          [u, v] = path[i],
          length = Math.hypot(u - x, v - y);
        const n = Math.ceil(length / 0.25);
        for (let j = 1; j <= n; j++) {
          const z = level(x + ((u - x) * j) / n, y + ((v - y) * j) / n);
          assert.ok((Math.abs(z - previous) * n) / length < 0.24, JSON.stringify({ year, x, y, u, v, j }));
          previous = z;
        }
      }
    }
  }
});

test('the two road branches meet beyond the church and avoid the later Lyceum', () => {
  const paths = streetPlan(1790, [], {}).routes;
  const [west, east] = paths.filter(({ key }) => key === 'frol-second');
  const fork = paths.find(({ key }) => key === 'frol-posad');
  const common = paths.find(({ key }) => key === 'frol-cathedral');
  assert.equal(distance(fork.points, ...west.points[0]), 0);
  assert.equal(distance(common.points, ...east.points.at(-1)), 0);
  assert.deepEqual(fork.points.at(-1), [458, -28]);
  assert.ok(!streetPlan(1785, [], {}).routes.some(({ key }) => key === 'frol-posad'));
  // Corner of the Y3D1 hall model, row 15063, in its rotated footprint.
  const corner = point(86.983, 4.3);
  const road = streetPlan(1817, [], {}).routes.find(({ key }) => key === 'frol-cathedral');
  assert.ok(distance(road.points, ...corner) > road.width / 2 + 1);
});
