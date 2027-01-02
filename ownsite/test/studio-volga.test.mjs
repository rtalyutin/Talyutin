import assert from 'node:assert/strict';
import { test } from 'node:test';
import { streetPlan, surfaces } from '../yaroslavl-city/streets.js';
import { descentPlan, onDescent, trafficLane } from '../yaroslavl-city/volga-descent.js';
import { arsenal, atBridge, bridgeCoordinates } from '../yaroslavl-walk/src/strelka/crossing.ts';
import { gradeFor, valleyLevel, valleySurface } from '../yaroslavl-city/neighbourhood.js';
import { wallTerrain } from '../yaroslavl-city/wall-terrain.js';
import { rootHeight } from '../yaroslavl-city/grass.js';
import { meta, surveyAt, natural } from '../scripts/yaroslavl-walls-relief.mjs';
import { distance } from '../yaroslavl-walk/src/strelka/field.ts';
import { precinctStops } from '../yaroslavl-city/precinct-places.js';

const route = (year) => streetPlan(year, [], {}).routes.find(({ key }) => key === 'volga-descent');

test('the descent is a separate road in the two dates of the reported comparison', () => {
  for (const year of [1941, 1968]) {
    const road = route(year);
    assert.ok(road, String(year));
    assert.ok(road.width > 5 && road.width < 8.77);
    const east = Math.max(...road.points.map(([x]) => x));
    assert.ok(road.points[0][0] < 550 && east > 688);
    assert.ok(road.points.at(-1)[0] < east && road.points.at(-1)[1] > 50);
  }
});

test('early views explain uncertainty and keep later paving and lamps out of the ravine', () => {
  assert.equal(route(1010), undefined);
  for (const year of [1150, 1235, 1350, 1450, 1550, 1650, 1750]) {
    const road = route(year);
    assert.ok(road, String(year));
    assert.ok([surfaces.trail, surfaces.earth].includes(road.material));
    assert.equal(streetPlan(year, [], {}).posts.length, 0);
    assert.match(precinctStops(year).find(({ key }) => key === 'volga').text, /предполож|неизвест/);
  }
  assert.equal(streetPlan(1823, [], {}).posts.length, 8);
  assert.equal(route(1828).material, surfaces.earth);
  assert.equal(route(1829).material, surfaces.square);
  assert.equal(route(1975).material, surfaces.asphalt);
  assert.equal(route(1911), undefined);
});

test('the 2025 lanes meet the square and carry the imported cars to the bend', () => {
  const lanes = streetPlan(2025, [], {}).routes;
  assert.equal(lanes[0].material, surfaces.marked);
  assert.equal(route(2020).material, surfaces.asphalt);
  const road = lanes[0].points,
    entry = lanes.at(-1).points;
  assert.ok(Math.hypot(entry[0][0] - 490, entry[0][1] + 131) < 3);
  assert.deepEqual(entry.at(-1), road[0]);
  for (const [x, y, a, lane] of [
    [558.1, -49.8, 3.6, road],
    [620.7, -17.5, 3.6, road],
    [684.4, 13.5, 0.7, road],
    [505, -107.7, 0.9, entry],
  ]) {
    const [east, north, yaw] = trafficLane(x, y, a);
    assert.ok(Math.abs(distance(lane, east, north) - 1.65) < 0.12);
    assert.ok(Math.cos(yaw - a) > 0.9);
  }
  assert.equal(trafficLane(536, -41.8, 2.2), undefined);
});

test('the path meets the Frol landing only when the approach exists', () => {
  for (const year of [1536, 1680, 1710, 1711, 1715, 1760, 1819]) {
    const frol = streetPlan(year, [], {}).routes.find(({ key }) => key === 'frol-entry');
    assert.equal(Boolean(frol), year !== 1711);
    const start = route(year).points[0];
    if (frol) assert.deepEqual(start, frol.points[0]);
    else assert.deepEqual(start, route(1500).points[0]);
  }
});

const local = (x, y) => atBridge(arsenal.u + x, arsenal.v + y);

test('the painted earth lane and tree exclusion follow the gate track to the dry bank', () => {
  for (const year of [1668, 1669, 1705, 1710, 1711, 1785, 1810, 1815, 1819, 1820]) {
    const road = route(year);
    const [u, v] = bridgeCoordinates(...road.points.at(-1));
    if (year === 1669 || year === 1705) assert.ok(v - arsenal.v > 16);
    if (year >= 1710 && year <= 1810) {
      assert.ok(Math.abs(v - arsenal.v) < 0.01);
      assert.ok(u - arsenal.u > 17);
    }
    if (year === 1815 || year === 1819) assert.ok(distance(road.points, ...local(0, 0)) > 14);
    for (const p of road.points) assert.ok(onDescent(...p, year));
    assert.deepEqual(descentPlan(year).ways[0][2], road.points);
  }
});

test('the gate sill and inn bear on the final terrain and both exits descend to the water', () => {
  for (const year of [1669, 1705, 1710, 1785, 1810, 1815, 1819]) {
    const grid = surveyAt(year),
      grade = gradeFor(year);
    const ground = valleySurface(
      meta,
      { ...grid, level: (x, y) => rootHeight(meta, grid.values, x, y) },
      grade,
      year
    );
    const values = wallTerrain(meta, ground, year, natural) ?? ground.values;
    const level = valleyLevel(meta, values, ground.level, grade);
    const expected = year < 1815 ? 4.6 : 7.6;
    for (const x of [-8.65, 0, 8.65])
      for (const y of [-8.65, 0, 8.65]) {
        const h = level(...local(x, y));
        assert.ok(Math.abs(h - expected) < 0.1, JSON.stringify({ year, x, y, h }));
        assert.ok(onDescent(...local(x, y), year));
      }
    if (year <= 1705)
      for (const [x, y] of [
        [12.5, 0],
        [12.5, 6.45],
        [12.5, 8],
        [16.15, 0],
      ]) {
        assert.ok(Math.abs(level(...local(x, y)) - expected) < 0.1, JSON.stringify({ year, x, y }));
        assert.ok(onDescent(...local(x, y), year));
      }
    const { points, width } = route(year);
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [u, v] = points[i];
      const length = Math.hypot(u - x, v - y),
        steps = Math.ceil(length / 0.25);
      const shoulders = bridgeCoordinates(x, y)[0] < -46 ? [0] : [-width / 2, 0, width / 2];
      for (const offset of shoulders) {
        const a = x + (offset * (v - y)) / length,
          b = y - (offset * (u - x)) / length;
        let z = level(a, b);
        for (let j = 1; j <= steps; j++) {
          const east = a + ((u - x) * j) / steps,
            north = b + ((v - y) * j) / steps;
          const h = level(east, north);
          assert.ok((Math.abs(h - z) * steps) / length < 0.24, 'grade at ' + [year, east, north]);
          z = h;
        }
      }
    }
    const end = points.at(-1),
      [u, v] = bridgeCoordinates(...end);
    assert.ok(level(...end) > 0.5 && level(...end) < 2);
    assert.ok(level(...atBridge(u + 9, v)) < 0.2);
  }
});
