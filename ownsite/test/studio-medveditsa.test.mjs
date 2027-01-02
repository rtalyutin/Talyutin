import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { meta, surveyAt, natural } from '../scripts/yaroslavl-walls-relief.mjs';
import { rootHeight } from '../yaroslavl-city/grass.js';
import { gradeFor, reliefKey, valleySurface, valleyLevel } from '../yaroslavl-city/neighbourhood.js';
import { wallTerrain } from '../yaroslavl-city/wall-terrain.js';
import { registerCity } from '../yaroslavl-city/city-quarters.js';
import { frolAt } from '../yaroslavl-city/frol-calendar.js';

const edition = JSON.parse(readFileSync(new URL('../yaroslavl-city/edition.json', import.meta.url)));
const path = new URL('../public/yaroslavl/', import.meta.url);
const years = edition.calendar;

// Take the reference frame from the Y3D1 pose lanes rather than from the overlay.
const layout = gunzipSync(readFileSync(new URL('city3d-layout.bin', path)));
const fields = new Float32Array(layout.buffer, layout.byteOffset + 4 + layout.readUInt32LE(0));
const [x0, y0, yaw] = [0, 1, 2].map((col) => fields[col * edition.city.count + 42547 - 1]);
const point = (t, r) => [
  x0 + t * Math.cos(yaw) - r * Math.sin(yaw),
  y0 + t * Math.sin(yaw) + r * Math.cos(yaw),
];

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
  const level = valleyLevel(meta, values, terrain.level, grade);
  return (t, r = 0) => level(...point(t, r));
}

test('the saddle predates the connected ditch and both sides stay low', () => {
  const early = ground(1152),
    linked = ground(1218);
  assert.ok(early(0) > linked(0) + 4);
  for (const r of [-100, 100]) assert.ok(early(0, r) < early(0) - 3);
  assert.notEqual(reliefKey(1216, gradeFor(1216)), reliefKey(1218, gradeFor(1218)));
});

test('the change of survey does not bury the Frolov arches', () => {
  const earlier = ground(1780),
    later = ground(1785),
    stone = ground(1817);
  for (const r of [-10, 0, 10]) assert.ok(Math.abs(earlier(0, r) - later(0, r)) < 0.25, String(r));
  for (const r of [-5, 0, 5]) {
    for (const t of [-30, 30]) assert.ok(Math.abs(stone(t, r) - 19.5) < 0.1, 'landing');
    for (const t of [-16.5, 0, 16.5]) assert.ok(stone(t, r) < 15, 'open arch');
  }
});

test('after drainage only the central section becomes a square, independent of load order', () => {
  const source = surveyAt(1831).values.slice();
  const first = ground(1831),
    filled = ground(1832),
    next = ground(1831);
  assert.notEqual(reliefKey(1831, gradeFor(1831)), reliefKey(1832, gradeFor(1832)));
  assert.ok(first(0) < 14);
  for (let t = -30; t <= 30; t += 0.5) {
    assert.ok(Math.abs(filled(t) - 19.5) < 0.1);
    assert.equal(first(t), next(t));
  }
  for (const r of [-100, 100]) assert.ok(filled(0, r) < 16);
  assert.deepEqual(surveyAt(1831).values, source);
});

test('registered public profiles and the local calendar agree on all dates', () => {
  const profiles = JSON.parse(gunzipSync(readFileSync(new URL('profiles.bin', path))));
  const { index } = registerCity(profiles, edition);
  assert.equal(years.length, 312);
  for (const y of years) {
    const active = [42547, 42588, 42548]
      .map((id) => index.objects[id])
      .filter(([, start, end]) => y >= start && y < end);
    const expected =
      y < 1536 || y === 1711 || y >= 1830
        ? null
        : y < 1711
          ? 'frol-wood'
          : y < 1803
            ? 'frol-later'
            : 'frol-stone';
    assert.deepEqual(
      active.map(([name]) => name),
      expected ? [expected] : [],
      String(y)
    );
    const state = frolAt(y);
    assert.equal(state.bridge, expected);
    assert.equal(state.second, y === 1788 || y === 1790);
    assert.equal(state.works, y === 1830 || y === 1831);
    assert.equal(state.church, y >= 1715 && y < 1820);
    assert.equal(state.wet, y >= 1788 && y <= 1830);
  }
});
