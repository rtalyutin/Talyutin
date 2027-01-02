import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import {
  wallHistory,
  phaseAt,
  wallSources,
  calendarHash,
  profileHash,
  wallsReading,
} from '../yaroslavl-city/wall-history.js';
import { atFrol, frolAt, frolCoordinates } from '../yaroslavl-city/frol-calendar.js';
import { bay, placeWalls, wallLibrary } from '../yaroslavl-city/wall-layout.js';
import { bridgeFloor } from '../yaroslavl-city/wall-passages.js';
import { shelteredGate } from '../yaroslavl-city/wall-models.js';
import { binary, geometry } from '../yaroslavl-walk/src/strelka/yar.ts';

const load = (name) => readFileSync(new URL('../' + name, import.meta.url));
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const edition = JSON.parse(load('yaroslavl-city/edition.json'));
const bytes = load('public/yaroslavl/profiles.bin');
const profiles = JSON.parse(gunzipSync(bytes));
const history = wallHistory(profiles, edition);
const library = wallLibrary();
const kind = (id, year) => phaseAt(history.records.get(id), year)?.kind;
const slots = () => new Float32Array(history.index.objects.length * 16);
const visible = (p, id, y) => p[16 * id + 11] <= y && y < p[16 * id + 15];
const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);

test('the 312-date profile binding fails closed on drift, including a moved slot', () => {
  assert.equal(sha(bytes), profileHash);
  assert.equal(sha(JSON.stringify(edition.calendar)), calendarHash);
  assert.equal([...history.records.keys()].filter((id) => id <= edition.count).length, 1355);
  assert.equal(history.records.size, 1355 + history.index.objects.length - profiles.objects.length);
  assert.equal(history.index.redirects, profiles.redirects);
  assert.equal(history.index.groups, profiles.groups);
  for (const [id, dates] of Object.entries(profiles.gaps)) assert.deepEqual(history.index.gaps[id], dates);
  assert.equal(profiles.gaps[40305], undefined);
  assert.deepEqual(history.index.gaps[40305], [1690, 1809]);
  const objects = profiles.objects.slice();
  objects[14351] = objects[14350];
  assert.throws(() => wallHistory({ ...profiles, objects }, edition), /14351/);
  assert.throws(
    () => wallHistory(profiles, { ...edition, calendar: edition.calendar.filter((y) => y !== 1919) }),
    /Y3D1/
  );
  for (const r of history.records.values()) {
    for (const key of r.refs) assert.ok(edition.sources[key] ?? wallSources[key], key);
    assert.equal(history.byRow.get(history.index.objects[r.id]), r);
    for (const p of r.phases) {
      assert.equal(
        p.first,
        edition.calendar.find((y) => y >= p.start)
      );
      assert.equal(
        p.last,
        edition.calendar.findLast((y) => y < p.end)
      );
    }
  }
});

test('each date has the same objects in the profile, draw lists, picking and collision meshes', () => {
  const positions = slots();
  const level = (x, y) => 20 + 0.013 * x - 0.004 * y;
  for (const year of edition.calendar) {
    const frame = placeWalls(history, library, positions, year, { level });
    const drawn = Array.from(frame.rows.values()).flat();
    const ids = new Set(drawn);
    const centres = new Set();
    assert.equal(ids.size, drawn.length);
    assert.equal(frame.models.size, drawn.length);
    assert.ok(wallsReading(year).length);
    assert.equal(frame.gates.has(14574), frolAt(year).gate);
    assert.equal(frame.gates.has(14546), year >= 1218 && year < 1536);
    assert.equal(frame.gates.has(3244), year >= 1663 && year < 1803);
    for (const id of [41762, 41763]) assert.ok(!ids.has(id) && !frame.gates.has(id));
    for (const id of range(14553, 14596)) assert.equal(ids.has(id), year >= 1218 && year < 1658);
    for (const id of range(14960, 15005)) assert.ok(!ids.has(id));
    for (const [id, r] of history.records) {
      const [, start, end] = history.index.objects[id];
      const expected = start <= year && year < end;
      assert.equal(ids.has(id), expected);
      assert.equal(visible(positions, id, year), expected);
      if (!expected) continue;
      assert.ok(!profiles.redirects[id]);
      const p = phaseAt(r, year);
      assert.equal(frame.models.get(id), library.get(p.kind).form);
      const off = id * 16;
      const [x, y, z, angle, sx, sy, sz, k] = positions.subarray(off, off + 8);
      assert.ok(sx > 0 && sy > 0 && sz > 0);
      const centre = x + ',' + y;
      assert.ok(!centres.has(centre), year + ' ' + id);
      centres.add(centre);
      for (const dx of [-4 * sx, 4 * sx]) {
        const h = level(x + dx * Math.cos(angle), y + dx * Math.sin(angle));
        if (r.span) assert.ok(Math.abs(z + dx * k + 0.06 - h) < 0.00001);
      }
    }
    assert.equal(ids.has(31756), year < 1218);
    assert.equal(ids.has(14553), year >= 1218 && year < 1658);
    assert.equal(ids.has(14687), year >= 1536 && year < 1658);
    assert.equal(ids.has(14351), year >= 1580);
    assert.equal(ids.has(32418), year >= 1230 && year < 1580);
    if (year >= 1823)
      for (const id of ids)
        assert.equal(history.index.objects[id][6], id > edition.count ? 'precinct' : 'cloister');
  }
});

test('one continuous Kremlin curtain, two entrances and no isolated posad towers', () => {
  for (const id of [41762, 41763]) {
    const record = history.records.get(id);
    assert.deepEqual(record.phases, []);
    assert.match(record.note, /не подтвержден/);
    assert.deepEqual(history.index.objects[id].slice(3, 6), [-1, -1, -1]);
    assert.deepEqual(record.point, profiles.objects[id].slice(9));
  }
  for (const id of [34628, 41350, 9556]) assert.deepEqual(history.index.gaps[id], [1663, 1803]);
  // Both bays penetrate the 3.64 m core of the closed tower. Together
  // with the mesh checks this rules out a walkable slit around either side.
  const tower = history.records.get(14546);
  for (const [id, sign] of [
    [14564, -1],
    [14565, 1],
  ]) {
    const { point, length, yaw } = bay(history.records.get(id));
    const dx = point[0] + sign * 0.5 * length * Math.cos(yaw) - tower.point[0];
    const dy = point[1] + sign * 0.5 * length * Math.sin(yaw) - tower.point[1];
    assert.ok(Math.hypot(dx, dy) < 3.64);
  }
  const [, offset] = frolCoordinates(...tower.point);
  assert.ok(Math.abs(offset + 85) < 1);
  assert.equal(kind(14574, 1238), 'remnant');
  assert.equal(kind(14574, 1240), 'logs');
  assert.equal(kind(14574, 1535), 'logs');
  for (const year of [1536, 1609, 1655]) {
    assert.equal(kind(14574, year), 'frol-arch');
    assert.equal(kind(14546, year), 'watch');
    const entrances = [...history.records.values()]
      .filter((r) => r.line === 'Рубленый город' && ['gate', 'frol-arch'].includes(kind(r.id, year)))
      .map((r) => r.id);
    assert.deepEqual(entrances.sort(), [14547, 14574]);
  }
});

test('both Frol gate meshes follow the deck, with solid cheeks at pedestrian height', () => {
  const aperture = bay(history.records.get(14574));
  const [t] = frolCoordinates(...aperture.point);
  const localX = (r) => {
    const [x, y] = atFrol(t, r);
    const dx = x - aperture.point[0],
      dy = y - aperture.point[1];
    return (8 * (dx * Math.cos(aperture.yaw) + dy * Math.sin(aperture.yaw))) / aperture.length;
  };
  const gate = library.get(kind(14574, 1655));
  for (const { data } of [gate.form, gate.coarse]) {
    const solid = [];
    for (let i = 0; i < data.length; i += 12) {
      const z = [data[i + 2], data[i + 6], data[i + 10]];
      if (Math.min(...z) > 2.4 || Math.max(...z) < 0.2) continue;
      const x = [data[i], data[i + 4], data[i + 8]];
      solid.push([Math.min(...x), Math.max(...x)]);
    }
    const blocked = (r) => solid.some(([lo, hi]) => lo <= localX(r) && localX(r) <= hi);
    for (const sign of [-1, 1]) {
      assert.ok(!blocked(sign * 2.5));
      assert.ok(blocked(sign * 2.8));
    }
    for (let r = -2.5; r <= 2.5; r += 0.1) assert.ok(!blocked(r));
  }
});

test('control view and old links have no blanket stockade, monastery corner copies or double curtains', () => {
  const original = profiles.objects.flatMap((p, i) =>
    p && !profiles.redirects[i] && p[6] === 'defence' && p[0] === 'stockade' && p[1] <= 1735 && 1735 < p[2]
      ? [i]
      : []
  );
  assert.equal(original.length, 455);
  assert.equal(original.filter((id) => id >= 32363).length, 20);
  for (const id of original) assert.equal(kind(id, 1735), undefined);
  for (const id of [...range(31825, 31873), ...range(32270, 32319)]) {
    assert.ok(profiles.redirects[id]);
    assert.ok(history.index.objects[profiles.redirects[id]][2] <= 1658);
    assert.equal(kind(id, 1659), undefined);
  }
  for (const year of [1730, 1735, 1740]) {
    assert.equal(kind(3239, year), 'stone-cap');
    assert.equal(kind(32150, year), undefined);
    assert.equal(kind(32151, year), undefined);
    assert.ok(range(14351, 14363).every((id) => kind(id, year) === 'masonry'));
    assert.ok(range(32363, 32382).every((id) => !kind(id, year)));
    assert.equal(
      Array.from(history.records.values()).filter(
        (r) => r.line === 'Земляной город' && kind(r.id, year) === 'stone-cap'
      ).length,
      12
    );
  }
  assert.deepEqual(profiles.objects[3239].slice(9), [169, 830]);
  assert.deepEqual(history.index.objects[3239].slice(9), [106, 824]);
});

test('damage, repairs, lost roofs, named gates, bridges and late enclosure have independent clocks', () => {
  for (const [id, y, before, after] of [
    [14553, 1221, 'logs', 'remnant'],
    [14553, 1224, 'remnant', 'logs'],
    [14565, 1238, 'logs', 'remnant'],
    [14649, 1501, 'logs', 'remnant'],
    [14364, 1550, undefined, 'masonry'],
    [14351, 1580, undefined, 'masonry'],
    [3246, 1623, 'stone-cap', undefined],
    [3247, 1635, 'stone-cap', undefined],
    [41730, 1658, 'watch', undefined],
    [3239, 1665, undefined, 'stone-watch'],
    [14549, 1711, 'stone-watch-gate', 'stone-gate'],
    [3239, 1711, 'stone-watch', 'stone-cap'],
    [3235, 1758, 'stone-cap', undefined],
    [3248, 1803, 'stone-gate', undefined],
    [3249, 1804, 'stone-cap', undefined],
    [14386, 1810, 'masonry', 'low-masonry'],
    [3244, 1803, 'stone-gate', undefined],
  ]) {
    assert.equal(kind(id, y - 1), before);
    assert.equal(kind(id, y), after);
  }
  for (const year of [1918, 1919, 1957, 1960, 2010, 2014, 2026]) {
    assert.equal(kind(14386, year), 'low-masonry');
    assert.equal(kind(14351, year), 'masonry');
  }
  for (const [key, from, to] of [
    ['vlas-1711', 1711, 1790],
    ['vlas-turn', 1659, 1790],
    ['vlas-1790', 1790, 1823],
    ['vlas-1823', 1823, 1884],
    ['vlas', 1884, 2027],
    ['frol-later', 1715, 1817],
    ['semyon-1711', 1711, 1821],
    ['volga-gate', 1669, 1831],
    ['volga-1831', 1831, 1848],
    ['volga', 1848, 2027],
  ]) {
    const id = edition.sites[key].row;
    assert.equal(history.index.objects[id], profiles.objects[id]);
    assert.deepEqual(profiles.objects[id].slice(1, 3), [from, to]);
  }
});

test('adjacent bays meet on the same axis with no overlapping lengths', () => {
  for (const span of history.spans.values()) {
    let last;
    for (const id of span.ids) {
      const r = history.records.get(id);
      const b = bay(r);
      const x = 0.5 * b.length * Math.cos(b.yaw),
        y = 0.5 * b.length * Math.sin(b.yaw);
      if (last) assert.ok(Math.hypot(last[0] - b.point[0] - x, last[1] - b.point[1] - y) < 1e-8);
      last = [b.point[0] - x, b.point[1] - y];
    }
  }
});

test('the walk uses the bridge deck over the ditch only during the dated crossing', () => {
  const p = slots(),
    off = edition.sites['vlas-turn'].row * 16;
  p[off + 2] = 19;
  p[off + 11] = 1659;
  p[off + 15] = 1790;
  const ground = () => 15;
  const walk = bridgeFloor(edition.sites, p, 1735, ground);
  assert.equal(walk(0, 0), 19);
  assert.equal(walk(0, 3.8), 15);
  assert.equal(bridgeFloor(edition.sites, p, 1790, ground), ground);
});

test('the named gate capsules preserve all original masonry below the eaves', () => {
  const { base } = JSON.parse(gunzipSync(load('public/yaroslavl/city3d-forms.bin')));
  for (const key of ['uglich-gate', 'volga-gate']) {
    const { count, origin, size, parts } = geometry(binary(base[key]));
    const data = new Float32Array(count * 4);
    let cursor = 0;
    for (const { points } of parts)
      for (let i = 0; i < points.length; i += 3) {
        for (let j = 0; j < 3; j++) data[cursor++] = origin[j] + (size[j] * points[i + j]) / 65535;
        cursor++;
      }
    const cap = shelteredGate({ data }, key);
    assert.ok(cap.top < size[2] - 2);
    const basePoints = (a) => Array.from(a.filter((_, i) => i % 4 !== 3 && a[i - (i % 4) + 2] < 12));
    assert.deepEqual(basePoints(cap.data), basePoints(data));
  }
});

test('foundations remain embedded across dated bank, ravine and moat grids', async () => {
  const { meta, natural, surveyAt, height } = await import('../scripts/yaroslavl-walls-relief.mjs');
  const { wallTerrain } = await import('../yaroslavl-city/wall-terrain.js');
  const { gradeFor, valleySurface, valleyLevel } = await import('../yaroslavl-city/neighbourhood.js');
  const grades = [
    1010,
    1230,
    1516,
    1536,
    1550,
    1570,
    1635,
    1655,
    1658,
    1668,
    1700,
    1735,
    1768,
    1778,
    1785,
    1790,
    1795,
    1803,
    1804,
    1810,
    1817,
    1818,
    1821,
    1823,
    1835,
    1911,
    1932,
    1933,
    2026,
    ...edition.city.eras,
  ];
  for (const year of new Set(grades)) {
    const source = surveyAt(year);
    const grade = gradeFor(year);
    const terrain = valleySurface(
      meta,
      { ...source, level: (x, y) => height(source.values, x, y) },
      grade,
      year
    );
    const values = wallTerrain(meta, terrain, year, natural) ?? terrain.values;
    const level = valleyLevel(meta, values, (x, y) => height(values, x, y), grade);
    const positions = slots();
    const { models } = placeWalls(history, library, positions, year, { level });
    for (const [id, form] of models) {
      const [x, y, z, phi, sx, sy, sz, k] = positions.subarray(id * 16, id * 16 + 8);
      const c = Math.cos(phi),
        s = Math.sin(phi);
      const r = history.records.get(id);
      // Sample across and along the full model including the corner bays.
      const halfWidth = r.span ? 1.9 : 4.5;
      const halfLength = r.span ? 4 : 4.5;
      for (const u of [-halfLength, -2, 0, 2, halfLength])
        for (const v of [-halfWidth, 0, halfWidth]) {
          const ground = level(x + u * sx * c - v * sy * s, y + u * sx * s + v * sy * c);
          assert.ok(z + u * sx * k + form.bottom * sz <= ground, year + ' above ground at ' + id);
        }
    }
  }
});
function atSite(site, year, kind) {
  return [...history.records.values()].filter((r) => {
    const p = phaseAt(r, year);
    return r.site === site && p && (!kind || p.kind === kind);
  });
}

test('the inventory links the two gate piers with twenty sazhen at the mouth of the ravine', () => {
  const segments = atSite('ravine', 1735);
  assert.ok(segments.length > 1);
  const gates = [3244, 14549].map((id) => history.records.get(id));
  assert.deepEqual(segments[0].span.a, gates[0].point);
  assert.deepEqual(segments.at(-1).span.b, gates[1].point);
  const length = segments.reduce((sum, r) => sum + bay(r).length, 0);
  assert.ok(Math.abs(length - 20 * 2.1336) < 0.01);
  for (const r of segments) {
    assert.equal(kind(r.id, 1735), 'ravine');
    assert.match(r.note, /материал/i);
    assert.ok(r.refs.includes('inventory'));
  }
  for (const year of edition.calendar) {
    if (!atSite('ravine', year).length) continue;
    for (const gate of gates) {
      assert.ok(kind(gate.id, year).endsWith('gate'));
      assert.ok(Math.abs(Math.sin(gate.yaw - segments[0].span.yaw)) < 1e-8);
    }
  }
});

test('enclosures follow their own attestations and stop independently of the city rampart', () => {
  const count = (site, year, kind) => atSite(site, year, kind).length;
  assert.equal(count('metropolitan', 1689), 0);
  assert.ok(count('metropolitan', 1735, 'estate') > 0);
  assert.ok(count('metropolitan', 1790, 'estate') > 0);
  assert.equal(count('metropolitan', 1795, 'estate'), 0);
  assert.equal(count('metropolitan', 1805, 'leonty'), 1);
  assert.equal(count('metropolitan', 1810), 0);
  assert.equal(count('kazan', 1765), 0);
  assert.ok(count('kazan', 1768, 'enclosure') > 0);
  assert.equal(count('kazan', 1817, 'kazan-tower'), 0);
  assert.equal(count('kazan', 1818, 'kazan-tower'), 4);
  assert.equal(count('kazan', 1911, 'kazan-tower'), 4);
  assert.equal(count('kazan', 2026, 'kazan-tower'), 2);
  assert.equal(count('kazan', 2026, 'kazan-gate'), 1);
  assert.equal(count('kazan', 2026, 'kazan-arch'), 1);
  assert.equal(count('vlasParish', 1833), 0);
  assert.equal(count('vlasParish', 1835, 'round-turret'), 4);
  assert.equal(count('vlasParish', 1932, 'round-turret'), 4);
  assert.equal(count('vlasParish', 1933), 0);
});
