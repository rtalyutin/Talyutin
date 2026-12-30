import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import {
  archRow,
  registerWartime,
  wartimeFacts,
  wartimeIds,
  wartimeModel,
  wartimePeriod,
  wartimePlots,
} from '../yaroslavl-city/wartime.js';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url));
const edition = JSON.parse(read('yaroslavl-city/edition.json'));
const profiles = () => JSON.parse(gunzipSync(read('public/yaroslavl/profiles.bin')));
const years = [1941, 1944, 1945, 1947, 1948, 1950];
const quarter = [43568, 43567, 43565, 43460, 43564, 43566, 43569, 43579, 43426];

test('the six views share two raid dates and distinct rebuilding milestones', () => {
  assert.equal(edition.calendar.length, 312);
  assert.deepEqual(
    edition.calendar.filter((year) => year >= 1941 && year <= 1950),
    years
  );
  assert.equal(edition.timeline.length, 122);
  const chapters = years.map((year) => edition.timeline.findLast((entry) => entry[0] <= year));
  assert.deepEqual(
    chapters.map((entry) => entry[0]),
    [1941, 1944, 1944, 1947, 1948, 1950]
  );
  assert.match(chapters[1][2], /с 9 на 10 июня 1943.*с 20 на 21 июня/);
  const p = profiles();
  const neighbours = [15163, 15173, 43274, 43376];
  const before = neighbours.map((id) => p.objects[id].slice());
  registerWartime(p, edition);
  registerWartime(p, edition);
  assert.equal(p.objects.length, 45359);
  assert.deepEqual(
    neighbours.map((id) => p.objects[id]),
    before
  );
  const present = (id, year) => p.objects[id][1] <= year && year < p.objects[id][2];
  assert.deepEqual(
    years.map((year) => quarter.filter((id) => present(id, year)).length),
    [0, 0, 0, 0, 1, 9]
  );
  assert.deepEqual(
    quarter.filter((id) => present(id, 1948)),
    [43565]
  );
  assert.deepEqual(
    quarter.filter((id) => present(id, 1949)),
    [43565, 43460, 43566]
  );
  assert.equal(quarter.filter((id) => wartimePeriod(id)?.includes('условно')).length, 6);
  assert.equal(p.objects[15071][1], 1937);
  assert.equal(archRow, 15071);
  for (const id of [30207, 30711, 40703]) assert.equal(present(id, 1937), false);
  for (const id of wartimeIds) {
    for (const year of years) {
      assert.equal(Boolean(wartimeModel(id, year)), present(id, year));
      for (const key of wartimeFacts(id, year)[2]) assert.ok(edition.sources[key]?.[1]);
    }
  }
  assert.match(wartimeFacts(15071, 1944)[0], /42%/);
  assert.match(wartimeFacts(15071, 1950)[1], /неизвестно/);
  assert.match(wartimeFacts(15071, 2026)[1], /восстановленный/);
});

test('one public row per footprint, including both wings, for map and card', () => {
  const layout = gunzipSync(read('public/yaroslavl/city3d-layout.bin'));
  const fields = new Float32Array(layout.buffer, layout.byteOffset + 4 + layout.readUInt32LE(0));
  const poses = new Float32Array((edition.count + 1) * 16);
  for (const id of wartimeIds) {
    const field = (column) => fields[column * edition.count + id - 1];
    assert.deepEqual([field(2), field(3), field(4), field(5)], [0, 1, 1, 1]);
    poses.set([field(0), field(1)], id * 16);
  }
  assert.equal(wartimePlots(1935, poses).size, 0);
  assert.equal(wartimePlots(1948, poses).size, 2);
  assert.equal(wartimePlots(1950, poses).size, 10);
  assert.equal(wartimePlots(2026, poses).size, 1);
  const whole = wartimeModel(archRow, 1941),
    damaged = wartimeModel(archRow, 1944);
  assert.notEqual(whole, damaged);
  assert.equal(whole, wartimeModel(archRow, 2026));
  assert.equal(damaged, wartimeModel(archRow, 1950));
  assert.equal(damaged.rings.length, 2);
  const along = ([x, y]) => (x + 28.71) * 0.79011 + (y + 7.87) * 0.61296;
  assert.ok(damaged.rings[0].every((p) => along(p) < 37.01));
  assert.ok(damaged.rings[1].every((p) => along(p) > 59.99));
  for (const year of [1941, 1950]) {
    for (const [id, plot] of wartimePlots(year, poses)) {
      const mesh = plot.phase.build();
      assert.equal(plot.phase, wartimeModel(id, year));
      assert.equal(mesh.length % 15, 0);
      assert.equal(plot.phase.portrait().count, mesh.length / 5);
      assert.ok(
        plot.walls
          .flat()
          .every(([x, y]) => Math.hypot(x - poses[16 * id], y - poses[16 * id + 1]) < plot.radius)
      );
      let abovePassage = false;
      for (let i = 0; i < mesh.length; i += 5) {
        assert.equal(mesh[i + 4], id);
        assert.ok(Math.hypot(mesh[i], mesh[i + 1]) < plot.radius);
        if (id === archRow && Math.abs(along([mesh[i], mesh[i + 1]]) - 49.1) < 2) abovePassage = true;
      }
      if (id === archRow) assert.equal(abovePassage, year === 1941);
    }
  }
});

test('stale survey, duplicate key or gap leaves even the first house untouched', () => {
  for (const change of [
    (p) => {
      p.objects[43579][8] = 'w150170729';
    },
    (p) => {
      p.objects[43274] = p.objects[43565];
    },
    (p) => {
      p.gaps[43426] = [1943, 1969];
    },
    (p) => {
      p.redirects[43566] = 43426;
    },
    (p) => {
      p.objects[40703][10]++;
    },
  ]) {
    const p = profiles();
    change(p);
    const before = JSON.stringify(p);
    assert.throws(() => registerWartime(p, edition));
    assert.ok(before === JSON.stringify(p));
  }
});
