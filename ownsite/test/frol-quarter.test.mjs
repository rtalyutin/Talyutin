import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { distance } from '../yaroslavl-walk/src/strelka/field.ts';
import {
  atFrol,
  frolChurch,
  frolCoordinates,
  frolYards,
  secondOffset,
} from '../yaroslavl-city/frol-calendar.js';
import { frolPlot, frolQuarter, quarterGround } from '../yaroslavl-city/frol-quarter.js';
import { sceneryFor } from '../yaroslavl-city/neighbourhood.js';
import { descentAt } from '../yaroslavl-city/volga-descent.js';

const { calendar } = JSON.parse(readFileSync(new URL('../yaroslavl-city/edition.json', import.meta.url)));
const level = () => 19.5;
const temple = atFrol(...frolChurch);

test('both wooden churches, the single stone building and its removal reach the city scene', () => {
  for (const [year, expected] of [
    [1645, 0],
    [1646, 2],
    [1655, 2],
    [1658, 0],
    [1694, 2],
    [1695, 0],
    [1711, 0],
    [1715, 1],
    [1819, 1],
    [1820, 0],
    [1819, 1],
    [1832, 0],
  ]) {
    const scene = sceneryFor(year, level);
    const near = ({ x, y }) => Math.hypot(x - temple[0], y - temple[1]) < 7;
    assert.equal(scene?.parts.filter(near).length ?? 0, expected, String(year));
    assert.equal(frolPlot(year, ...temple), expected > 0, String(year));
    const within = scene?.enclosures.filter((ring) => ring.some(([x, y]) => near({ x, y }))) ?? [];
    assert.equal(within.length > 0, expected > 0, String(year));
    if (expected === 1) assert.ok(within.some((ring) => distance(ring, ...temple, true) > 0));
  }
});

test('yards and stalls leave both routes and the descent clear throughout the calendar', () => {
  for (const year of calendar) {
    const yards = year >= 1600 && year < 1709 && year !== 1658;
    const market = year >= 1536 && year < 1778 && year !== 1658 && year !== 1711;
    const parts = frolQuarter(year, level);
    const { plots, ways } = quarterGround(year);
    for (const point of frolYards) assert.equal(frolPlot(year, ...atFrol(...point)), yards, String(year));
    assert.equal(frolPlot(year, ...atFrol(-67, -14)), market, String(year));
    assert.equal(plots.length > 0, yards || market, String(year));
    assert.equal(!!(plots.length || ways.length), parts.length > 0, String(year));
    const road = descentAt(year);
    for (const { data, walls } of parts) {
      assert.equal(data.length % 30, 0);
      for (let k = 0; k < data.length; k += 30)
        assert.ok(Math.hypot(data[k + 3], data[k + 4], data[k + 5]) > 0.99, 'invalid triangle in ' + year);
      for (const ring of walls)
        for (const p of ring) {
          const [, r] = frolCoordinates(...p);
          assert.ok(frolPlot(year, ...p), 'outside the plot in ' + year);
          assert.ok(Math.min(Math.abs(r), Math.abs(r - secondOffset)) > 5, 'bridge approach in ' + year);
          assert.ok(distance(road.points, ...p) - road.width / 2 > 1, 'Volga descent in ' + year);
        }
    }
  }
});
