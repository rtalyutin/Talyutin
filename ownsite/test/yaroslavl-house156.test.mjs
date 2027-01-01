import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { localPhase, localRows, localSearch, registerCity } from '../yaroslavl-city/city-quarters.js';
import { houseGround, placeHouse, registerHouse, sectionView } from '../yaroslavl-city/house156.js';
import { vlasLayout } from '../yaroslavl-city/vlas-garden.js';
import { houseRow, houseKey, overviewFor, centre, angle } from '../yaroslavl-walk/src/house156/site.ts';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url));
const edition = JSON.parse(read('yaroslavl-city/edition.json'));
const profiles = JSON.parse(gunzipSync(read('public/yaroslavl/profiles.bin')));
const huts = structuredClone(profiles.objects.slice(18034, 18036));
const history = registerCity(profiles, edition);
const place = (id) => history.index.objects[id];

test('the public id and the conditional display interval are independent of survey and excavation ids', () => {
  assert.equal(houseRow, 45514);
  assert.equal(history.index.objects.length - history.derivedCount, edition.city.count + 1);
  assert.deepEqual(history.index.objects.slice(18034, 18036), huts);
  assert.equal(localRows.filter((id) => id === houseRow).length, 1);
  assert.match(localSearch(houseRow), /156.*амфора/);
  const [key, first, end, a, b] = place(houseRow);
  assert.equal(key, houseKey);
  assert.deepEqual([first, end], [1225, 1238]);
  assert.deepEqual(edition.calendar.slice(a, b + 1), [1225, 1230, 1235]);
  assert.throws(() => registerHouse(history, edition), /привязка/);
  assert.deepEqual(overviewFor(390 / 1688).slice(0, 2), centre);
  assert.ok(overviewFor(390 / 1688).every(Number.isInteger));
});

test('one house and one yard appear together, with the cellar only in the cutaway', () => {
  const district = { plan: { gardens: {} }, plots: [] };
  const poses = new Float32Array((houseRow + 1) * 16);
  const last = poses.subarray(houseRow * 16);
  for (const year of edition.calendar) {
    const expected = [1225, 1230, 1235].includes(year);
    const quarter = new Map();
    last.fill(0);
    placeHouse(quarter, year, poses, () => 21);
    const land = houseGround(year, district);
    const phase = localPhase(houseRow, year);
    if (!expected) {
      assert.equal(land, district);
      assert.equal(phase, undefined);
      assert.equal(quarter.size, 0);
      assert(last.every((v) => v === 0));
      continue;
    }
    assert.deepEqual(land.plots, [houseKey]);
    assert.deepEqual(district, { plan: { gardens: {} }, plots: [] });
    assert.equal(quarter.get(houseRow).phase, phase);
    assert.deepEqual([...last.slice(0, 7)], [...centre, 21, Math.fround(angle), 1, 1, 1]);
    for (const far of [false, true]) {
      const { data } = phase.model(far);
      for (let i = 0; i < data.length; i += 5) {
        assert(data[i + 2] >= -0.301);
        assert.equal(data[i + 4], houseRow);
      }
    }
    assert.notEqual(sectionView(), phase.portrait());
    assert(sectionView().count < phase.portrait().count);
  }
  assert.throws(() => placeHouse(new Map(), 1235, poses, (x) => x), /поверхность/);
});

test('appending a public row preserves garden copy rotations, variation seeds and picking', () => {
  const key = 'green-vlas-new';
  const groups = ['garden-lime', 'garden-spruce', 'park-seat', 'park-light'].map((key) => ({
    key,
    rows: profiles.objects.flatMap((p, i) => (p?.[0] === key ? [i] : [])),
  }));
  function copies(count) {
    const park = vlasLayout(2026, [key], { groups, meta: edition.city, plan: {}, count }, place);
    const poses = new Float32Array((park.count + 1) * 16);
    park.apply(poses, { level: () => 0 });
    const data = [];
    assert.equal(park.publicId(count), count);
    for (let id = count + 1; id <= park.count; id++) {
      const seed = park.seedOf(id);
      assert.equal(seed, 45513 + id - count);
      data.push([park.publicId(id), seed, ...poses.slice(16 * id, 16 * id + 4)]);
    }
    assert(data.length > 0);
    return data;
  }
  assert.deepEqual(copies(houseRow), copies(houseRow - 1));
});
