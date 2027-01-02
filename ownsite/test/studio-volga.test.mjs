import assert from 'node:assert/strict';
import { test } from 'node:test';
import { streetPlan, surfaces } from '../yaroslavl-city/streets.js';
import { trafficLane } from '../yaroslavl-city/volga-descent.js';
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
