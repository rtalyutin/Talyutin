import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { island, spasskyPlan, gatePath, waterPath } from '../yaroslavl-city/spassky-plan.js';
import { spasskyDetails } from '../yaroslavl-city/spassky-details.js';
import { cityHistory, siteAt, squareTitle, placeSpassky } from '../yaroslavl-city/spassky.js';
import { registerQuarter } from '../yaroslavl-city/uprava-quarter.js';
import { registerWartime } from '../yaroslavl-city/wartime.js';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url));
const edition = JSON.parse(read('yaroslavl-city/edition.json'));
function survey() {
  const profiles = JSON.parse(gunzipSync(read('public/yaroslavl/profiles.bin')));
  registerQuarter(profiles);
  registerWartime(profiles, edition);
  return profiles;
}

const { index, sites } = cityHistory(survey(), edition);

test('the 1911 church, empty Soviet site and 1995 statue occupy the same square in separate epochs', () => {
  const centre = (year) =>
    index.objects
      .filter((r) => r && r[1] <= year && r[2] > year && Math.hypot(r[9] + 177.7, r[10] + 285.9) < 10)
      .map((r) => r[0]);
  assert.deepEqual(centre(1715), ['tilia']);
  assert.deepEqual(centre(1720), ['nativity-virgin']);
  assert.deepEqual(centre(1911), ['nativity-virgin']);
  assert.deepEqual(centre(1929), ['nativity-virgin']);
  assert.deepEqual(centre(1930), []);
  assert.deepEqual(centre(1991), []);
  assert.deepEqual(centre(1995), ['yaroslav-wise']);
  assert.deepEqual(centre(2026), ['yaroslav-wise']);
  assert.equal(index.objects[14391][0], 'epiphany');
});

test('old links survive, with stable ids after the Volkov Square records and no second Water Gate', () => {
  assert.equal(index.objects.length, 45514);
  assert.equal(index.objects[45509][0], 'vlas-basin');
  assert.equal(index.objects[45510][0], 'volkov-statue');
  assert.equal(index.objects[45512][0], 'nativity-virgin');
  assert.equal(index.objects[45513][8], 'n552713443');
  assert.equal(edition.calendar[index.objects[45513][3]], 1995);
  assert.equal(index.redirects[16567], 14371);
  assert.equal(index.objects[16387][1], 1516);
  assert.equal(index.objects[16389][1], 1817);
  assert.equal(index.objects[7956][7], 'bells');
  for (const id of [4164, 4433, 4623, 4840, 6527, 6721]) assert.equal(index.objects[id][2], 1516);
  assert.deepEqual([1850, 1911, 1930, 1991, 1995].map(squareTitle), [
    'Рождественская площадь',
    'Богоявленская площадь',
    'Площадь Подбельского',
    'Площадь Подбельского',
    'Богоявленская площадь',
  ]);
});

test('reject a stale tree binding before modifying the survey', () => {
  const input = survey();
  input.objects[33136][0] = 'pine';
  assert.throws(() => cityHistory(input, edition), /33136/);
  assert.equal(input.objects[16387][1], 1530);
  assert.equal(input.redirects[16567], undefined);
});

test('the scene and the inspector use the same refectory in both comparison panels', () => {
  const ref = sites.get(16387);
  for (const year of [1516, 1649, 1650, 1911, 2026]) {
    const p = new Float32Array(index.objects.length * 16),
      models = new Map();
    placeSpassky(sites, year, p, () => 9, models);
    assert.equal(p[16 * ref.id + 11], 1516);
    assert.equal(p[16 * ref.id + 15], 2027);
    assert.equal(models.get(ref.key) ?? ref.form, siteAt(ref, year).form);
    assert.equal(models.has(ref.key), year < 1650);
  }
  assert.ok(ref.early.form.data.length < ref.form.data.length);
});

test('new landmarks have finite, non-degenerate triangles and share their map anchor', () => {
  for (const site of [...sites.values(), sites.get(16387).early]) {
    const { data, top, radius } = site.form;
    assert.deepEqual(index.objects[site.id].slice(9), site.centre);
    assert.ok(top > 0 && radius >= top);
    assert.ok(data.length > 0 && data.length % 12 === 0);
    for (let i = 0; i < data.length; i += 12) {
      const [x, y, z, , a, b, c, , d, e, f] = data.subarray(i, i + 12);
      const area = Math.hypot(
        (b - y) * (f - z) - (c - z) * (e - y),
        (c - z) * (d - x) - (a - x) * (f - z),
        (a - x) * (e - y) - (b - y) * (d - x)
      );
      assert.ok(Number.isFinite(area) && area > 0, site.key + ' triangle ' + i / 12);
    }
  }
});

test('courtyard routes follow the open gates and no road cuts across the green island', () => {
  const base = { plan: { surfaces: {}, gardens: {} }, plots: [] };
  const district = (year) => {
    const { plan, plots } = spasskyPlan(year, base);
    return plan.gardens[plots.at(-1)];
  };
  assert.equal(spasskyPlan(1500, base), base);
  const uses = (year, points) => district(year).ways.some(([, , route]) => route === points);
  assert.ok(!uses(1622, waterPath) && uses(1623, waterPath));
  assert.ok(!uses(1958, gatePath) && uses(1959, gatePath));
  assert.notDeepEqual(spasskyPlan(1911, base).plots, spasskyPlan(2026, base).plots);
  assert.ok(!district(1991).plots.some(([surface]) => surface === 'epiphanyAsphalt'));
  const roads = district(2026).ways.filter(([material]) => material === 'epiphanyAsphalt');
  assert.ok(roads.length > 0);
  for (const [, width, path] of roads) {
    for (let i = 1; i < path.length; i++) {
      const [x, y] = path[i - 1],
        dx = path[i][0] - x,
        dy = path[i][1] - y;
      const t = Math.max(0, Math.min(1, ((island[0] - x) * dx + (island[1] - y) * dy) / (dx * dx + dy * dy)));
      assert.ok(Math.hypot(x + t * dx - island[0], y + t * dy - island[1]) - width / 2 >= 13.6);
    }
  }
  assert.deepEqual(base, { plan: { surfaces: {}, gardens: {} }, plots: [] });
});

test('fence, overhead line, bus shelters and summer planting do not leak across dates', () => {
  function at(year) {
    const parts = [],
      barriers = [];
    spasskyDetails(year, () => 1, parts, barriers);
    assert.ok(barriers.every((row) => row.every(Number.isFinite)));
    return { solids: barriers.length, vertices: parts[0]?.data.length ?? 0 };
  }
  assert.equal(at(1819).vertices, 0);
  assert.equal(at(1820).solids, 4);
  assert.equal(at(1929).solids - at(1930).solids, 4);
  assert.ok(at(1975).solids > at(1976).solids);
  assert.equal(at(2025).solids - at(1991).solids, 6);
  assert.equal(at(2025).solids, at(2026).solids);
  assert.ok(at(2025).vertices > at(2026).vertices);
});
