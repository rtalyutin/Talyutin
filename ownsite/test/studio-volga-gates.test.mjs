import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { registerCity } from '../yaroslavl-city/city-quarters.js';
import { precinctStops } from '../yaroslavl-city/precinct-places.js';
import { descentAt } from '../yaroslavl-city/volga-descent.js';
import { gradeFor, reliefKey, landUse } from '../yaroslavl-city/neighbourhood.js';
import { arsenal, atBridge } from '../yaroslavl-walk/src/strelka/crossing.ts';
import { distance } from '../yaroslavl-walk/src/strelka/field.ts';

const edition = JSON.parse(readFileSync(new URL('../yaroslavl-city/edition.json', import.meta.url)));
const profiles = JSON.parse(
  gunzipSync(readFileSync(new URL('../public/yaroslavl/profiles.bin', import.meta.url)))
);
const { objects } = registerCity(profiles, edition).index;
const point = (x, y) => atBridge(arsenal.u + x, arsenal.v + y);
const fromRoad = (year, x, y = 0) => distance(descentAt(year).points, ...point(x, y));

test('the river road traverses both portals of the early tower and turns within the foregate', () => {
  for (const year of [1669, 1680, 1705, 1710, 1711, 1750, 1790, 1810]) {
    for (const x of [-9, 0, 9]) assert.ok(fromRoad(year, x) < 0.1, [year, x, fromRoad(year, x)].join(' '));
    if (year < 1708) {
      assert.ok(fromRoad(year, 12.5, 6.45) < 0.2);
      assert.ok(fromRoad(year, 16.15) > 2);
    } else assert.ok(fromRoad(year, 16) < 0.2);
  }
  for (const year of [1815, 1819, 1820, 1831, 1848, 1857, 1860, 1941, 2025])
    assert.ok(fromRoad(year, 0) > 10, String(year));
});

test('the old side path, dogleg, axial road and bypass get separate terrain and garden keys', () => {
  const keys = [1668, 1669, 1710, 1815].map((year) => {
    const { plots } = landUse(year, { gardens: {}, surfaces: {} }, []);
    return [reliefKey(year, gradeFor(year)), plots.find((name) => name.startsWith('descent-'))];
  });
  for (const i of [0, 1]) assert.equal(new Set(keys.map((k) => k[i])).size, 4);
});

test('the public id, date interval and object picker all switch at the same fire and arsenal dates', () => {
  const rows = [41782, 42565, 41781];
  assert.deepEqual(profiles.groups.arsenal, rows);
  for (const year of edition.calendar) {
    const stops = precinctStops(year).filter(({ key }) => key === 'volga-tower');
    assert.equal(stops.length, Number(year >= 1669), String(year));
    const active = rows.filter((id) => objects[id][1] <= year && year < objects[id][2]);
    assert.deepEqual(
      active,
      year < 1669 ? [] : [year < 1832 ? 41782 : year < 1848 ? 42565 : 41781],
      String(year)
    );
  }
  for (const id of rows) {
    const [, from, to, start, end, focus] = objects[id];
    assert.equal(
      start,
      edition.calendar.findIndex((y) => y >= from)
    );
    assert.equal(
      end,
      edition.calendar.findLastIndex((y) => y < to)
    );
    assert.ok(start <= focus && focus <= end);
  }
});
