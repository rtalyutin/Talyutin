import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import {
  localPhase,
  localRows,
  localSearch,
  localSteps,
  neighbours,
  replacedHouses,
} from '../yaroslavl-city/city-quarters.js';
import { registerQuarter } from '../yaroslavl-city/uprava-quarter.js';
import { vlasLayout, alleys, basin, forecourt, garden } from '../yaroslavl-city/vlas-garden.js';
import {
  fountainRow,
  gardenHistory,
  hotelRow,
  kokuevRow,
  monumentRow,
  placeVolkov,
  registerVolkov,
  volkovPhase,
  volkovRows,
  volkovSteps,
} from '../yaroslavl-city/volkov-history.js';
import { plazaRow } from '../yaroslavl-city/volkov-plaza.js';
import { squareMesh, squarePlan } from '../yaroslavl-city/volkov-square.js';
import { wallHistory } from '../yaroslavl-city/wall-history.js';
import { registerWartime } from '../yaroslavl-city/wartime.js';
import { distance } from '../yaroslavl-walk/src/strelka/field.ts';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url));
const edition = JSON.parse(read('yaroslavl-city/edition.json'));
const { calendar, city, landscape } = edition;
const layout = gunzipSync(read('public/yaroslavl/city3d-layout.bin'));
const offset = 4 + layout.readUInt32LE(0);
const plan = JSON.parse(layout.subarray(4, offset));
const fields = new Float32Array(layout.buffer, layout.byteOffset + offset);
const profiles = gunzipSync(read('public/yaroslavl/profiles.bin'));

// Use the same registration order as the production client, including the
// existing public rows added after the original Y3D1 pose columns.
gardenHistory(edition);
function beforeSquare() {
  const data = JSON.parse(profiles);
  registerQuarter(data);
  registerWartime(data, edition);
  return wallHistory(data, edition);
}
const history = beforeSquare();
const { objects } = registerVolkov(history.index, edition);
const place = (id) => objects[id];
const level = (x, y) => 12 + x / 256 + y / 128;
const parish = 42584;
const active = (id, year) => objects[id][1] <= year && year < objects[id][2];

test('the square follows the wall register and replaces exactly one survey footprint', () => {
  assert.deepEqual(volkovRows, [15130, 45509, 45510, 45511]);
  assert.equal(fountainRow, city.count + history.derivedCount + 1);
  assert.equal(objects.length, kokuevRow + 1);
  assert.equal(new Set(localRows).size, localRows.length);
  assert.deepEqual(
    volkovRows.filter((id) => replacedHouses.has(id)),
    [hotelRow]
  );
  assert.deepEqual(objects[plazaRow].slice(1, 3), [2020, 2027]);
  for (const id of volkovRows) {
    assert.ok(!history.records.has(id) && localRows.includes(id));
    assert.equal(objects.filter((o) => o?.[0] === objects[id][0]).length, 1);
    assert.equal(localSteps(id), volkovSteps(id));
    assert.ok(localSearch(id));
    assert.ok(neighbours(id).includes(parish));
  }
  for (const id of [hotelRow, plazaRow, fountainRow, monumentRow, kokuevRow]) {
    const row = objects[id];
    assert.equal(
      row[3],
      calendar.findIndex((date) => date >= row[1])
    );
    assert.ok(row[3] <= row[5] && row[5] <= row[4]);
    for (const phase of localSteps(id) ?? []) assert.ok(localSearch(id).includes(phase.title));
  }
  assert.equal(calendar[objects[monumentRow][3]], 1975);
  assert.equal(calendar[objects[fountainRow][4]], 1970);
  assert.equal(calendar[objects[kokuevRow][4]], 1979);
});

test('a stale parcel or garden cannot leave behind a partially registered square', () => {
  for (const alter of [
    (p) => p.objects.push(p.objects[parish]),
    (p) => {
      p.objects[parish][2] = 1934;
    },
    (p) => {
      p.objects[hotelRow][8] = p.objects[plazaRow][8];
    },
    (p) => {
      p.gaps[plazaRow] = [1960, 1970];
    },
    (p) => {
      p.objects.find((row) => row?.[6] === 'green-vlas')[1] = 1860;
    },
  ]) {
    const { index } = beforeSquare();
    alter(index);
    const original = JSON.stringify(index);
    assert.throws(() => registerVolkov(index, edition), /площади Волкова|Власьевского сада/);
    assert.ok(original === JSON.stringify(index));
  }
});

test('evidence years are inclusive even between the available views', () => {
  const phases = [
    [hotelRow, [1937, 1941, 1944, 1945, 1995, 2002], 2027],
    [kokuevRow, [1834, 1866, 1935, 1976], 1980],
    [fountainRow, [1890, 1918, 1951], 1973],
    [monumentRow, [1973], 2027],
  ];
  for (const [id, starts, end] of phases) {
    const steps = volkovSteps(id);
    assert.deepEqual(
      steps.map((step) => step.start),
      starts
    );
    assert.deepEqual(objects[id].slice(1, 3), [starts[0], end]);
    for (const year of [...calendar, ...starts.flatMap((start) => [start - 1, start]), end - 1, end]) {
      const expected = year < end ? steps.findLast((step) => step.start <= year) : undefined;
      assert.equal(volkovPhase(id, year), expected);
      assert.equal(localPhase(id, year), expected);
      assert.equal(active(id, year), !!expected);
    }
  }
  assert.deepEqual(
    [1932, 1933, 1935, 1936, 1937].map((year) => [parish, hotelRow].filter((id) => active(id, year))),
    [[parish], [], [], [], [hotelRow]]
  );
  assert.match(volkovPhase(hotelRow, 1937).title, /Строительств/);
  assert.match(volkovPhase(hotelRow, 1941).title, /3016/);
  assert.match(volkovPhase(hotelRow, 1944).fact, /фронтовое управление/);
  assert.match(volkovPhase(hotelRow, 1945).title, /Гостиница «Ярославль»/);
  assert.match(volkovPhase(monumentRow, 1973).duration, /в мае 1973.*10 августа 1973/);
  assert.match(volkovPhase(kokuevRow, 1979).duration, /1980/);
});

function frame(year, count = objects.length - 1) {
  const poses = new Float32Array((count + 1) * 16);
  const field = (column) => fields[column * city.count + hotelRow - 1];
  poses.set(
    [field(0), field(1), level(field(0), field(1)), field(2), field(3), field(4), field(5)],
    hotelRow * 16
  );
  const forms = new Map();
  placeVolkov(forms, year, poses, level);
  return { poses, forms };
}

test('the map and portrait use valid geometry of the same phase with a single picking id', () => {
  for (const id of volkovRows)
    for (const phase of volkovSteps(id)) {
      const { poses, forms } = frame(phase.start);
      const plot = forms.get(id);
      assert.equal(plot.phase, phase);
      assert.ok(phase.fact && phase.note && phase.duration && phase.sources.length);
      const [x, y, z, , sx, sy, sz] = poses.subarray(id * 16, id * 16 + 7);
      assert.deepEqual([sx, sy, sz], [1, 1, 1]);
      assert.ok(Math.abs(z - level(x, y)) < 0.00001);
      assert.ok(plot.walls[0].length >= 3);
      assert.ok(plot.walls.flat().every(([u, v]) => Math.hypot(u - x, v - y) < plot.radius));
      const mesh = phase.build(),
        portrait = phase.portrait();
      assert.ok(mesh.length > 0 && mesh.length % 15 === 0);
      assert.ok(mesh.every(Number.isFinite));
      assert.equal(portrait.count, mesh.length / 5);
      assert.ok(portrait.vertices.every(Number.isFinite));
      let top = -Infinity;
      for (let i = 0; i < mesh.length; i += 5) {
        assert.equal(mesh[i + 4], id);
        assert.ok(Math.hypot(mesh[i], mesh[i + 1]) < plot.radius);
        top = Math.max(top, mesh[i + 2]);
      }
      assert.ok(top > 0 && top <= plot.top + 0.001);
      for (let i = 0; i < mesh.length; i += 15) {
        const [x0, y0, z0, , , x1, y1, z1, , , x2, y2, z2] = mesh.subarray(i, i + 15);
        const doubleArea = Math.hypot(
          (y1 - y0) * (z2 - z0) - (z1 - z0) * (y2 - y0),
          (z1 - z0) * (x2 - x0) - (x1 - x0) * (z2 - z0),
          (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0)
        );
        assert.ok(doubleArea > 0, 'degenerate face in ' + phase.title);
      }
    }
});

test('garden layouts preserve public links and leave paths and building plots clear', () => {
  const old = 'green-vlas',
    modern = 'green-vlas-new';
  assert.deepEqual(landscape[old].slice(0, 2), [1879, 2012]);
  assert.deepEqual(landscape[modern].slice(0, 2), [2012, 2027]);
  assert.ok(landscape[old][4].every((ref) => edition.sources[ref]));
  for (const row of objects)
    if (row?.[6] === old || row?.[6] === modern)
      assert.deepEqual(row.slice(1, 3), landscape[row[6]].slice(0, 2));
  const groups = ['garden-lime', 'garden-spruce'].map((key) => ({
    key,
    rows: objects.flatMap((row, id) => (row?.[0] === key ? [id] : [])),
  }));
  const world = { meta: city, plan, groups, count: objects.length - 1 };
  const source = structuredClone(plan.gardens);
  assert.equal(vlasLayout(1878, [old], world, place), undefined);
  assert.deepEqual(objects[fountainRow].slice(9), basin);
  let original, saved;
  for (const [year, expected] of [
    [1879, alleys],
    [1911, alleys],
    [1972, alleys],
    [1973, forecourt],
    [2011, forecourt],
    [2012, garden],
    [1911, alleys],
  ]) {
    const key = year < 2012 ? old : modern;
    const park = vlasLayout(year, [key], world, place);
    const { poses, forms } = frame(year, park.count);
    assert.equal(park.plan.gardens[key], expected);
    assert.deepEqual(
      [...forms.keys()],
      volkovRows.filter((id) => active(id, year))
    );
    for (const id of volkovRows) assert.equal(park.publicId(id), id);
    park.apply(poses, { level });
    if (year === 1911) {
      if (saved) assert.deepEqual(poses, saved);
      else {
        original = poses;
        saved = poses.slice();
      }
    }
    const trunks = new Set();
    for (const id of park.groups.flatMap((group) => group.rows)) {
      const row = objects[park.publicId(id)];
      if (id > world.count) assert.equal(row[6], key);
      if (row[6] !== key) continue;
      const [x, y, z] = poses.subarray(16 * id, 16 * id + 3);
      assert.ok(Math.abs(z - level(x, y)) < 0.00001);
      assert.ok(!trunks.has(x + ',' + y));
      trunks.add(x + ',' + y);
      for (const [, width, line] of expected.ways) assert.ok(distance(line, x, y) > width / 2 + 0.24);
      for (const plot of forms.values()) assert.ok(distance(plot.walls[0], x, y, true) < 0);
    }
    assert.ok(trunks.size > 0);
  }
  assert.deepEqual(original, saved);
  assert.deepEqual(plan.gardens, source);
  assert.equal(frame(1972).forms.get(fountainRow).phase.stage, 'fish');
  const monument = frame(1973).poses;
  const [x, y, , yaw] = monument.subarray(monumentRow * 16, monumentRow * 16 + 4);
  const [east, north] = objects[edition.sites['volkov-modern'].row].slice(9);
  assert.ok(Math.abs(Math.atan2(north - y, east - x) - yaw) < 0.2);
  assert.ok(x > objects[fountainRow][9] + 20);
});

test('street furniture, tram tracks and visits change with the occupied plots', () => {
  const view = (year) => squarePlan(year, frame(year).poses);
  assert.equal(view(1819), undefined);
  for (const year of [
    1833, 1834, 1878, 1879, 1911, 1932, 1933, 1936, 1937, 1948, 1949, 1968, 1969, 1972, 1973, 1979, 1980,
    2012, 2026,
  ]) {
    const square = view(year);
    for (const edge of square.barriers) {
      assert.equal(edge.length, 5, 'invalid collision edge in ' + year);
      assert.ok(edge.every(Number.isFinite) && edge[4] > 0);
    }
    const visits = new Map(square.visits.map(([id, label]) => [id, label]));
    assert.equal(visits.size, square.visits.length);
    assert.equal(visits.has('kokuev'), active(kokuevRow, year));
    assert.equal(visits.has('yaroslavl-hotel'), active(hotelRow, year));
    assert.equal(visits.has('vlas-garden'), year >= 1879);
    assert.equal(
      square.plots.some(([surface]) => surface === 'yard'),
      year >= 1933 && year < 1937
    );
    assert.equal(
      square.seats.some((seat) => seat[3]),
      active(monumentRow, year)
    );
    assert.equal(square.tracks.length, year < 1900 || year >= 1969 ? 0 : year < 1949 ? 2 : 1);
    if ([1911, 1973, 2026].includes(year)) {
      const mesh = squareMesh(square, level);
      assert.ok(mesh.length > 0 && mesh.length % 15 === 0 && mesh.every(Number.isFinite));
      for (let i = 4; i < mesh.length; i += 5) assert.equal(mesh[i], 0);
    }
  }
  assert.notEqual(view(1972).key, view(1973).key);
  assert.notEqual(view(1979).key, view(1980).key);
});

test('street clearances apply only to background houses or trees in the surveyed neighbourhood', () => {
  const hidden = new Set();
  for (const year of [1821, 1840, 1911, 1935, 1945, 1975, 1980, 2026]) {
    const { poses } = frame(year);
    for (let id = 1; id < objects.length; id++) poses[16 * id + 15] = 2027;
    squarePlan(year, poses);
    for (let id = 1; id < objects.length; id++) {
      if (poses[id * 16 + 11] !== 2027) continue;
      hidden.add(id);
      const [key, , , , , , , , , x, y] = objects[id];
      assert.ok(['posad', 'birch', 'tilia', 'apple', 'shrub'].includes(key));
      assert.ok(x > -475 && x < -295 && y > 30 && y < 210);
    }
  }
  assert.equal(hidden.size, 37);
});
