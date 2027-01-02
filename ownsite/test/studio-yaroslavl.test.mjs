import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import { gunzipSync } from 'node:zlib';
import { Grass } from '../yaroslavl-city/grass.js';

const dir = new URL('../public/yaroslavl/', import.meta.url);
const read = (file) => readFile(new URL(file, dir));

test('the west approach culls distant grass roots without clipping the first visible card', () => {
  // Only the north edge of this eight-metre cell is grass. Its centre
  // enters the broad pass while all of the roots are still beyond 42 m.
  const cards = [];
  const gl = {
    createVertexArray: () => ({}),
    createBuffer: () => ({}),
    deleteBuffer() {},
    deleteVertexArray() {},
    bindVertexArray() {},
    bindBuffer() {},
    bufferData() {},
    enableVertexAttribArray() {},
    vertexAttribPointer() {},
    vertexAttribDivisor() {},
    uniform1f() {},
    uniform2fv() {},
    uniform1i() {},
    drawArraysInstanced(mode, start, vertices, count) {
      cards.push([vertices, count]);
    },
  };
  const grass = Object.assign(Object.create(Grass.prototype), {
    gl,
    program: { use() {}, sampler() {}, at() {} },
    habitat(x, y) {
      if (x >= 696 && x < 704 && y >= -229.7 && y < -224)
        return { type: 'meadow', density: 1, low: 0.2, high: 0.7, patch: 1, wet: 0, disturbed: 0 };
    },
    meta: { grid: [2, 2], origin: [696, -232], cell: 8 },
    surface: { values: [21, 21, 21, 21] },
    tiles: new Map(),
    ranges: [12, 42],
  });
  const layer = { street: { bind() {} }, shadows: {} };
  function draw(x, y) {
    const frame = {
      eye: [x, y, 23.13],
      right: [-0.423, -0.906, 0],
      forward: [0.905, -0.422, -0.052],
      horizontal: 1.014,
    };
    grass.draw(frame, layer);
  }
  draw(660.93, -255.6);
  draw(662.2, -256.19);
  assert.deepEqual(cards, []);
  draw(660, -235);
  assert.equal(cards.length, 1);
  assert.equal(cards[0][0], 6);
  assert.ok(cards[0][1] > 0);
});

// Decode the city directory separately from atlas.js. A valid hash on a stale
// tile alone cannot guarantee that the houses belong to this edition.
async function cityAssets(data, profiles) {
  const { city } = data;
  assert.equal(city?.format, 'Y3D1');
  assert.equal(city.count, 45358);
  assert.equal(city.blocks, 3294);
  assert.equal(city.quarters.length, 173);
  assert.equal(city.quarterSize, 336);
  assert.deepEqual(city.grid, [1541, 1781]);
  assert.deepEqual(city.origin, [-3640, -1680]);
  assert.equal(city.cell, 3.5);
  assert.equal(city.eras.length, 12);
  assert.equal(city.seasons.length, 28);
  for (const list of [city.eras, city.seasons, city.quarters]) {
    assert.deepEqual(
      list,
      [...new Set(list)].sort((a, b) => a - b)
    );
    assert.ok(list.every((n) => Number.isSafeInteger(n) && n >= 0));
  }
  const unpack = async (name) => gunzipSync(await read(name), { maxOutputLength: 20 * 1024 * 1024 });
  const names = new Set(['city3d-forms.bin', 'city3d-layout.bin', 'city3d-december.bin']);
  const bytes = await unpack('city3d-layout.bin');
  const size = bytes.readUInt32LE(0);
  assert.equal(size % 4, 0);
  assert.equal(bytes.length, 4 + size + 4 * city.count * (city.eras.length + 13));
  const directory = JSON.parse(bytes.toString('utf8', 4, 4 + size));
  assert.equal(directory.format, city.format);
  assert.deepEqual(directory.binding, [data.world, data.catalogue, data.assets['profiles.bin']]);
  assert.equal(directory.dates.length, data.calendar.length);
  assert.deepEqual(Object.keys(directory.gardens).sort(), Object.keys(data.landscape).sort());
  assert.equal(directory.growth.length, 459);
  for (const [id, growth] of directory.growth) {
    assert.equal(growth.length, data.calendar.length);
    const [, from, to] = profiles.objects[id];
    for (const [i, y] of data.calendar.entries()) {
      assert.equal(growth[i] > 0, y >= from && y < to);
      assert.ok(growth[i] <= 1);
    }
  }
  for (const [i, [era, a, b, t, boats]] of directory.dates.entries()) {
    assert.equal(era, city.eras.filter((date) => date <= data.calendar[i]).at(-1));
    assert.ok(city.seasons.includes(a) && city.seasons.includes(b) && t >= 0 && t <= 1);
    for (const [id, x, y] of boats) {
      assert.equal(profiles.objects[id][6], 'navigation');
      assert.ok(Number.isFinite(x) && Number.isFinite(y));
    }
  }
  const rows = profiles.objects.concat(directory.extra);
  assert.equal(rows.length - 1, city.count);
  const models = JSON.parse(await unpack('city3d-forms.bin'));
  assert.deepEqual(new Set(Object.keys(models.base)), new Set(rows.slice(1).map((row) => row[0])));
  for (const [key, shape] of Object.entries(models.overview)) {
    assert.ok(shape.length < models.base[key].length);
    assert.equal(Buffer.from(shape, 'base64').toString('ascii', 0, 4), 'YAR1');
  }
  const houses = new Set([...Object.keys(profiles.houses), ...Object.keys(directory.houses)]);
  assert.equal(houses.size, city.blocks);
  assert.deepEqual(Object.keys(directory.quarters).map(Number), city.quarters);
  for (const id of city.quarters) {
    const name = 'city3d-tile-' + id + '.bin';
    names.add(name);
    const pack = JSON.parse(await unpack(name));
    const ids = directory.quarters[id];
    assert.equal(Object.keys(pack).length, ids.length);
    for (const row of ids) {
      const key = rows[row][0];
      assert.ok(houses.delete(key), key);
      assert.equal(Buffer.from(pack[key], 'base64').toString('ascii', 0, 4), 'YAR1');
      if (row > data.count) assert.equal(directory.houses[key][9], name);
    }
  }
  assert.equal(houses.size, 0);
  for (const era of city.eras) {
    const name = 'city3d-land-' + era + '.bin';
    names.add(name);
    assert.equal((await unpack(name)).length, city.grid[0] * city.grid[1] * 2);
  }
  for (const year of city.seasons) {
    const name = 'city3d-cover-' + year + '.webp';
    names.add(name);
    const payload = await read(name);
    assert.equal(payload.toString('ascii', 8, 16), 'WEBPVP8 ');
    assert.deepEqual([payload.readUInt16LE(26), payload.readUInt16LE(28)], city.paint);
  }
  return names;
}

test('Yaroslavl serves exactly one complete, self-consistent atlas edition', async () => {
  const { source, files } = JSON.parse(await read('manifest.json'));
  assert.match(source, /^[a-f0-9]{64}$/);
  const actual = await readdir(dir, { withFileTypes: true });
  assert.ok(actual.every((file) => file.isFile()));
  assert.deepEqual(actual.map((file) => file.name).sort(), [...Object.keys(files), 'manifest.json'].sort());
  const html = (await read('index.html')).toString();
  const data = JSON.parse(html.match(/<script id="edition" type="application\/json">(.*?)<\/script>/s)[1]);
  assert.equal(data.offline, false);
  assert.equal(data.path, '/yaroslavl/');
  assert.equal(data.reference, '972611750e12a4f1dd8b60458555140058d83849b52c219ae0d531f2fa1c18db');
  assert.equal(data.calendar.length, 312);
  assert.equal(data.count, 45358);
  assert.equal(data.entry, 'city');
  assert.match(html, /data-entry="city"/);
  assert.doesNotMatch(html, /id="(timelapse|picture-a|picture-b|city-exit)"/);
  assert.deepEqual(data.survey, { after: 42591, count: 1247 });
  assert.equal(data.sites['demidov-law'].row, 43840);
  assert.equal(data.timeline.length, 127);
  assert.match(data.timeline.find(([year]) => year === 1710)[2], /1708.*шатра/);
  assert.match(data.timeline.find(([year]) => year === 1815)[2], /1814.*условно/);
  assert.doesNotMatch(data.timeline.find(([year]) => year === 1831)[2], /пострадавшей/);
  assert.match(data.stories['volga-1831'][0], /1831 или 1832/);
  assert.equal(Object.keys(data.sources).length, 235);
  assert.match(data.stories['frol-stone'][0], /1802.*1803.*1806/);
  assert.match(data.timeline.find(([year]) => year === 1832)[2], /засыпали/);
  assert.equal(new Set(data.timeline.map(([year]) => year)).size, data.timeline.length);
  assert.equal(data.sources.peaceArchive[1], 'https://www.yararchive.ru/publications/details/476/');
  assert.ok(data.timeline.find(([year]) => year === 1968)[3].includes('peaceArchive'));
  assert.equal(data.sources.capeCourt[1], 'https://m.yararchive.ru/publications/details/432/');
  assert.ok(data.timeline.find(([year]) => year === 1944)[3].includes('capePark'));
  assert.match(data.sources.sobor67[1], /^https:\/\/yarkremlin\.ru\/upload\/landing\/.+\/67_1x_1x\.jpg$/);
  assert.match(data.sources.sobor68[1], /^https:\/\/yarkremlin\.ru\/upload\/landing\/.+\/68_1x_1x\.jpg$/);
  assert.equal(
    data.sources.archivePlan1913[1],
    'https://imap.corp.yararchive.ru/elib/книги/1914-1918.pdf#page=2'
  );
  assert.equal(Object.keys(data.pastvu).length, 31);
  assert.deepEqual(data.pastvu.pv936065.years, [1948, 1948]);
  for (const [key, photo] of Object.entries(data.pastvu)) {
    assert.equal(key, 'pv' + photo.id);
    assert.equal(photo.url, 'https://pastvu.com/p/' + photo.id);
    assert.ok(data.sources[key]);
    for (const field of ['title', 'years', 'author', 'view', 'geo', 'direction', 'limits', 'confidence']) {
      assert.ok(photo[field], `${key} ${field}`);
    }
  }
  assert.match(html, /id="roadmap"/);
  assert.match(html, /План развития/);
  assert.deepEqual(
    data.calendar,
    [...new Set(data.calendar)].sort((a, b) => a - b)
  );
  for (let date = 1010; date <= 2025; date += 5) assert.ok(data.calendar.includes(date));
  for (const date of [
    1071, 1224, 1516, 1646, 1658, 1663, 1711, 1796, 1817, 1819, 1821, 1828, 1832, 1841, 1853, 1873, 1882,
    1255, 1897, 1902, 1907, 1909, 1911, 1918, 1919, 1924, 1961, 1962, 1964, 1967, 1976, 1991, 1999, 2009,
    2014,
  ])
    assert.ok(data.calendar.includes(date));
  assert.equal(data.calendar.at(-1), 2026);
  assert.deepEqual(
    data.rivers.map((row) => row[0]),
    [1770, 1911, 1956, 1957, 1960, 1981, 2026]
  );
  assert.deepEqual(Object.keys(data.cascade).sort(), [
    'gorky',
    'ivankovo',
    'kostroma',
    'plan',
    'rybinsk',
    'uglich',
  ]);
  assert.equal(Object.keys(data.sites).length, 138);
  assert.equal(Object.keys(data.models).length, 202);
  assert.deepEqual(Object.keys(data.stories).sort(), Object.keys(data.sites).sort());
  assert.deepEqual(Object.keys(data.districts).sort(), Object.keys(data.sites).sort());
  const profiles = JSON.parse(gunzipSync(await read('profiles.bin')));
  assert.equal(profiles.objects.length, data.count + 1);
  assert.equal(profiles.objects[42592][0], 'house-w1030775432');
  assert.equal(profiles.objects[43838][8], 'n6822165162');
  assert.equal(Object.keys(profiles.houses).length, data.blocks);
  // Model, origin, OSM reference and coordinates from the last public edition.
  const prior = profiles.objects.slice(1, 42592).map((p) => [p[0], p[6], p[8], p[9], p[10]]);
  assert.equal(
    createHash('sha256')
      .update(JSON.stringify(prior.slice(0, 42536)))
      .digest('hex'),
    'd57540a61521bb27ea6f62fee1f09aa7cc468712117ecb748c1f411ca2acd664'
  );
  assert.equal(
    createHash('sha256')
      .update(JSON.stringify(prior.slice(0, 42588)))
      .digest('hex'),
    'be06552e050df489ef9a74b87721cc864195e5a13dc237c772ed44206fdb4b98'
  );
  assert.equal(
    createHash('sha256').update(JSON.stringify(prior)).digest('hex'),
    '76a73f45d4372925651717fbc1adfbbaa126864b90646fdb2dc124ea48d079b0'
  );
  assert.equal(profiles.redirects[32288], 14977);
  for (const [old, target] of Object.entries(profiles.redirects)) {
    assert.equal(profiles.objects[old][5], -1);
    assert.ok(profiles.objects[target]);
    assert.ok(profiles.objects[target][5] >= 0, `Hidden destination of old link #${old}`);
    assert.ok(!Object.hasOwn(profiles.redirects, target));
  }
  assert.equal(profiles.redirects[18911], data.sites['old-shops'].row);
  assert.equal(profiles.redirects[15063], data.sites['demidov-law'].row);
  const clearings = { 40442: [1536, 1785], 37061: [1230, 1580], 39218: [1230, 1580], 38059: [1230, 1580] };
  assert.equal(Object.keys(profiles.gaps).length, 34 + Object.keys(clearings).length);
  for (const id of Object.keys(clearings)) assert.ok(Object.hasOwn(profiles.gaps, id));
  for (const [id, interval] of Object.entries(profiles.gaps)) {
    assert.deepEqual(interval, clearings[id] ?? [1835, 1956]);
  }
  assert.deepEqual(profiles.objects[data.sites['firewood-1910'].row].slice(1, 3), [1910, 1911]);
  assert.deepEqual(Object.keys(data.essays).sort(), ['floodway', 'kyiv', 'veles']);
  for (const [key, story] of Object.entries(data.essays)) {
    assert.ok(data.models[key].triangles > 0);
    assert.ok(!Object.hasOwn(data.sites, key));
    assert.ok(!profiles.objects.some((row) => row?.[0] === key));
    assert.ok(!('coordinates' in story || 'year' in story));
    for (const [, , links] of story.sections) {
      assert.ok(links.length);
      for (const id of links) assert.ok(data.sources[id]);
    }
    for (const dest of story.related) assert.ok(data.essays[dest] || data.sites[dest]);
  }
  assert.deepEqual(data.places.entries, ['veles', 'kyiv']);
  assert.match(data.places.caption, /капищ.*неизвестны/);
  assert.equal(data.visits[1010], 'veles');
  assert.equal(data.visits[1853], 'wood-bridge');
  assert.equal(data.visits[1911], 'volkov');
  for (const [family, variants] of Object.entries({
    lyceum: [
      ['demidov-school', 1804],
      ['demidov-law', 1826],
      ['demidov-fire', 1918],
      ['demidov-works', 1919],
      ['demidov-remains', 1925, 1929],
    ],
    clergy: [
      ['tikhon-house', 1902],
      ['tikhon-shell', 2014],
    ],
    'volga-rail': [['volga-rail', 1900, 1956]],
    crossing: [
      ['moscow-road', 1650],
      ['barges', 1796],
      ['bogoyavlensky', 1821],
      ['floating', 1828],
      ['wood-bridge', 1853],
      ['truss', 1873],
      ['tram-bridge', 1900],
      ['american-with-tram', 1962],
      ['american-two-tracks', 1964],
      ['american-concrete', 1976],
      ['american', 2010],
    ],
    theatre: [
      ['volkov-1819', 1819],
      ['volkov-1832', 1832],
      ['volkov-1841', 1841],
      ['volkov-1882', 1882, 1907],
      ['volkov-works', 1909],
      ['volkov', 1911],
      ['volkov-1965', 1965],
      ['volkov-modern', 1967],
    ],
    'vlas-moat': [
      ['vlas-turn', 1659],
      ['vlas-bridge', 1790, 1795],
    ],
    'vlas-gate': [
      ['vlas-timber', 1536, 1658],
      ['vlas-1659', 1659, 1711],
      ['vlas-1711', 1711],
      ['vlas-1790', 1790],
      ['vlas-1823', 1823],
      ['vlas', 1884],
    ],
    frol: [
      ['frol-wood', 1536, 1711],
      ['frol-later', 1715],
      ['frol-stone', 1817, 1830],
    ],
    transfiguration: [
      ['spas-13', 1224, 1501],
      ['spas-16', 1516],
      ['spas-17', 1650],
      ['spas-19', 1817],
      ['transfiguration', 1961],
    ],
    assumption: [
      ['usp-13', 1219, 1501],
      ['usp-16', 1504],
      ['usp-1646', 1646, 1658],
      ['usp-17', 1663],
      ['usp-19', 1833, 1937],
      ['foundation', 2006],
      ['uspensky', 2010],
    ],
    sign: [
      ['sign-wood', 1705],
      ['sign-chapel', 1790],
      ['sign-1861', 1861],
      ['sign-1897', 1897],
      ['sign-20', 1932],
      ['sign', 1991],
    ],
    tikhon: [
      ['tikhon-wood', 1669],
      ['tikhon-1682', 1682],
      ['tikhon-1694', 1694, 1824],
      ['tikhon-19', 1831],
      ['tikhon-20', 1924],
      ['tikhon', 2010],
    ],
    christmas: [
      ['nativity-17', 1644],
      ['nativity-19', 1810],
      ['nativity', 1965],
    ],
    kazan: [
      ['kazan-17', 1649],
      ['kazan-1684', 1684, 1835],
      ['kazan-19', 1838],
      ['kazan-20', 1930],
      ['kazan', 1995],
    ],
    island: [
      ['island-bridge', 1960],
      ['damansky', 1999],
    ],
  })) {
    assert.deepEqual(
      profiles.groups[family].map((row) => profiles.objects[row].slice(0, 3)),
      variants.map(([id, start, end], index) => [id, start, end ?? variants[index + 1]?.[1] ?? 2027]),
      family
    );
  }
  for (const [key, { row, area }] of Object.entries(data.sites)) {
    const [id, start, end] = profiles.objects[row];
    assert.equal(id, key);
    assert.ok(area > 0 && start <= data.districts[key] && data.districts[key] < end);
    assert.ok(data.models[key].triangles > 0);
  }
  assert.ok(!Object.hasOwn(data, 'detail'));
  assert.ok(!Object.keys(data.assets).some((name) => /^(?:detail-|pick-|\d{4}\.webp)/.test(name)));
  const required = new Set([
    ...(await cityAssets(data, profiles)),
    'profiles.bin',
    'centre.json.gz',
    'plan-18.jpg',
    'plan-1911.jpg',
    'landmarks.webp',
  ]);
  for (const plan of Object.values(data.plans)) {
    assert.ok(required.has(plan.asset));
    assert.equal(plan.transform.length, 6);
    assert.ok(plan.maxError < 26);
    assert.match(plan.src, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  }
  for (const [year] of data.rivers) required.add('water-' + year + '.webp');
  for (const key of Object.keys(data.models)) {
    required.add('model-' + key + '.webp');
    required.add('mesh-' + key + '.bin');
  }
  for (const key of Object.keys(data.sites)) required.add('city-' + key + '.webp');
  for (const house of Object.values(profiles.houses))
    required.add(typeof house[9] === 'number' ? 'houses-' + house[9] + '.bin' : house[9]);
  assert.deepEqual(Object.keys(data.assets).sort(), [...required].sort());
  assert.deepEqual(
    Object.keys(files).sort(),
    [
      ...required,
      'index.html',
      'atlas.js',
      'style.css',
      'updates.html',
      'updates.css',
      'orders.html',
      'orders.css',
    ].sort()
  );
  for (const key of ['style.css', 'atlas.js'])
    assert.ok(html.includes('/yaroslavl/' + key + '?v=' + files[key].slice(0, 16)));
  for (const [name, sha] of Object.entries(files)) {
    assert.match(name, /^[a-z0-9][a-z0-9_-]*\.(?:html|css|js|webp|jpg|bin|json\.gz)$/);
    const bytes = await read(name);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), sha, name);
    if (required.has(name)) assert.equal(data.assets[name], sha, name);
    if (name.endsWith('.webp')) assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', name);
    if (name.startsWith('mesh-')) assert.equal(gunzipSync(bytes).toString('ascii', 0, 4), 'YAR1', name);
  }
});

test('city diagnostics follow the current atlas build, paint dimensions and download size', async () => {
  const { files } = JSON.parse(await read('manifest.json'));
  const html = await read('index.html');
  const { city } = JSON.parse(
    html.toString().match(/<script id="edition" type="application\/json">(.*?)<\/script>/s)[1]
  );
  const script = (await read('../yaroslavl-check/check.js')).toString();
  const release = JSON.parse(script.match(/^const release = (.*);\n/)[1]);
  assert.deepEqual(release.paint, city.paint);
  assert.ok(html.includes('data-build="' + files['atlas.js'].slice(0, 16) + '"'));
  assert.deepEqual(release.assets.yaroslavl.sort(), Object.keys(files).sort());
  const pins = release.pins.yaroslavl;
  assert.equal(pins['atlas.js'], files['atlas.js']);
  assert.equal(pins['city3d-layout.bin'], files['city3d-layout.bin']);
  let total = html.length;
  for (const [file, hash] of Object.entries(pins)) {
    assert.equal(hash, files[file], file);
    total += (await read(file)).length;
  }
  assert.equal(release.volumes.yaroslavl, total);
});

test('garden sources, placements and walk stops belong to the same calendar', async () => {
  const html = (await read('index.html')).toString();
  const data = JSON.parse(html.match(/<script id="edition" type="application\/json">(.*?)<\/script>/s)[1]);
  const { objects } = JSON.parse(gunzipSync(await read('profiles.bin')));
  const walk = JSON.parse(await readFile(new URL('../public/yaroslavl-walk/walk.json', import.meta.url)));
  assert.equal(walk.world, data.world);
  assert.equal(walk.catalogue, data.catalogue);
  assert.deepEqual(walk.years, data.calendar);
  assert.match(html, /id="city-places"/);
  assert.match(html, /id="garden-stops"/);
  const places = Object.keys(data.landscape);
  assert.equal(places.length, 53);
  assert.deepEqual(places.sort(), Object.keys(data.gardenFocus).sort());
  for (const key of places) {
    const [start, end, title, note, links] = data.landscape[key];
    assert.ok(start < end && title && note && links.length, key);
    for (const link of links) assert.ok(Object.hasOwn(data.sources, link), link);
    const focus = data.gardenFocus[key];
    assert.equal(focus.camera.length, 6);
    assert.ok(focus.camera.every(Number.isFinite) && focus.camera[2] >= 18, key);
    assert.equal(focus.walk, Object.hasOwn(walk.gardens, key));
    if (focus.walk) {
      const marker = walk.gardens[key];
      assert.deepEqual([marker.start, marker.end, marker.name], [start, end, title]);
    }
  }
  const added = objects.slice(42623 + data.survey.count);
  assert.equal(added.length, 1489);
  assert.equal(new Set(added.map((p) => p[0])).size, 16);
  assert.equal(added.filter((p) => p[5] >= 0).length, 1022);
  // The same stop now covers the dedication stone and the restored boulevard.
  // The 31 original seats and trees retain their own, narrower import dates.
  assert.deepEqual(data.landscape['green-memorial'].slice(0, 2), [1964, 2027]);
  assert.equal(added.filter((row) => row[6] === 'green-memorial').length, 31);
  for (const [model, from, to, , , , origin] of added) {
    assert.ok(data.models[model]);
    assert.deepEqual(
      [from, to],
      origin === 'green-memorial' ? [1968, 2010] : data.landscape[origin].slice(0, 2)
    );
  }
  for (const year of data.calendar) {
    const active = added.filter((p) => p[1] <= year && year < p[2]);
    assert.ok(active.length, year);
    if (year === 1911) assert.equal(active.length, 647);
    if (year === 1962) assert.equal(active.length, 465);
    if (year === 2026) assert.equal(active.length, 411);
    assert.equal(
      active.some(([m]) => m === 'garden-basin'),
      1900 <= year && year < 1918
    );
    assert.equal(
      active.some(([m]) => m === 'church-rail'),
      year >= 1896
    );
  }
});

test('The American bridge keeps its links and changes with the transport network', async () => {
  const html = (await read('index.html')).toString();
  const data = JSON.parse(html.match(/<script id="edition" type="application\/json">(.*?)<\/script>/s)[1]);
  const { objects, groups } = JSON.parse(gunzipSync(await read('profiles.bin')));
  assert.equal(data.sites['tram-bridge'].row, 42546);
  assert.equal(data.sites.american.row, 3232);
  for (const [year, key] of [
    [1961, 'tram-bridge'],
    [1962, 'american-with-tram'],
    [1964, 'american-two-tracks'],
    [1975, 'american-two-tracks'],
    [1976, 'american-concrete'],
    [2009, 'american-concrete'],
    [2010, 'american'],
  ]) {
    const hits = groups.crossing.filter((id) => objects[id][1] <= year && year < objects[id][2]);
    assert.deepEqual(
      hits.map((id) => objects[id][0]),
      [key],
      String(year)
    );
    const index = data.calendar.indexOf(year);
    assert.ok(index >= 0);
    const record = objects[hits[0]];
    assert.ok(record[3] <= index && index <= record[4]);
    assert.ok(data.stories[key][2].length);
    for (const source of data.stories[key][2]) assert.ok(data.sources[source], source);
    if (year < 2010) assert.doesNotMatch(data.stories[key].slice(0, 2).join(' '), /136,4|25,36/);
  }
  const events = new Map(data.timeline.map(([year, ...entry]) => [year, entry]));
  assert.equal(events.size, data.timeline.length);
  assert.match(events.get(1961)[0], /собора/i);
  assert.match(events.get(1961)[1], /Чисто/);
  assert.match(events.get(1975)[1], /3 ноября/);
  assert.match(data.stories['american-concrete'][1], /неизвест/);
  assert.match(data.stories.american[0], /2010.*136,4.*25,36/);
});

test('December 2026 keeps eight destinations and twenty-one close-ups in one registered scene', async () => {
  const { readDecember, clearEventSpace, branches } = await import('../yaroslavl-city/december.js');
  const data = JSON.parse(await readFile(new URL('../yaroslavl-city/edition.json', import.meta.url)));
  const last = data.timeline.at(-1);
  assert.equal(last[0], 2026);
  assert.ok(last[3].includes('davidik2026'));
  assert.equal(data.sources.davidik2026[1], 'https://vk.ru/wall-44527927_12724');
  assert.match(last[2], /2027/);
  assert.match(last[2], /Максимова/);
  assert.match(last[2], /Депутатском переулке/);
  assert.match(last[2], /часовни Александра Невского/);
  for (const source of [
    'kurennoi2026',
    'cinema2026',
    'moviecam2026',
    'traders2026',
    'kuchumov2026',
    'purse2026',
    'firebird2026',
    'maxstreet2026',
    'maxensemble2026',
    'maxphoto2026',
    'maxfolk2026',
    'maxpiano2026',
    'maxhall2026',
    'maxsobinov2026',
    'lace2026',
    'nevsky2026',
    'basin2026',
    'overhaul2026',
  ]) {
    assert.ok(last[3].includes(source));
    assert.ok(data.sources[source][1].startsWith('https://'));
  }
  const places = Object.entries(data.december);
  const primary = places.filter(([, p]) => !p.parent).map(([key]) => key);
  assert.deepEqual(primary, [
    'square',
    'kirova',
    'deputatskaya',
    'nakhimsona',
    'andropova',
    'maksimova',
    'pereulok',
    'chapel',
  ]);
  const details = places.filter(([, p]) => p.parent);
  assert.deepEqual(details.map(([key]) => key).sort(), [
    'arcade',
    'ballerinas',
    'basin',
    'benches',
    'bender',
    'cat',
    'cinema',
    'conductor',
    'director',
    'drums',
    'firebird',
    'kuchumov',
    'lace',
    'moviecamera',
    'philharmonic',
    'piano',
    'romance',
    'sobinov',
    'strings',
    'trader',
    'wallet',
  ]);
  assert.equal(new Set(details.map(([, p]) => p.model)).size, details.length);
  assert.equal(new Set(places.map(([, p]) => p.camera.join(','))).size, places.length);
  for (const [key, { title, note, camera, parent }] of places) {
    assert.ok(title && note && camera.length === 6 && camera.every(Number.isFinite));
    if (parent) {
      assert.ok(primary.includes(parent));
      assert.equal(camera[5], 1);
    } else if (['maksimova', 'pereulok', 'chapel'].includes(key)) assert.equal(camera[5], 1);
    else assert.ok([0, 3].includes(camera[5]));
  }
  const bytes = gunzipSync(await read('city3d-december.bin'));
  const pack = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const scene = readDecember(pack);
  assert.throws(() => readDecember(pack.slice(0, -1)));
  assert.equal(scene.year, 2026);
  assert.equal(scene.walks.length, 4);
  const [cinema, merchants, music, lane] = scene.walks;
  const end = ([x, y, c, s, length]) => [x + c * length, y + s * length];
  const [junctionX, junctionY] = end(merchants);
  const [east, north] = end(music);
  assert.ok(Math.hypot(junctionX - east, junctionY - north) < 3);
  assert.ok(music[4] > 193 && music[4] < 194 && music[5] < 5.5 && music[5] > 5);
  assert.deepEqual(cinema.slice(0, 2), merchants.slice(0, 2));
  assert.ok(cinema[2] < 0 && cinema[3] < 0 && cinema[4] > 250 && cinema[4] < 260);
  assert.ok(merchants[2] < 0 && merchants[3] > 0 && merchants[4] > 300 && merchants[4] < 310);
  const broken = pack.slice(0);
  const length = new DataView(broken).getUint32(0, true);
  const header = new Uint8Array(broken, 4, length);
  const fields = JSON.parse(new TextDecoder().decode(header));
  fields.walks[0][2] = 0;
  header.fill(32);
  header.set(new TextEncoder().encode(JSON.stringify(fields)));
  assert.throws(() => readDecember(broken));
  const models = new Map(scene.models.map((m) => [m.name, m]));
  for (const name of [
    'ice',
    'track',
    'digits',
    'spruce',
    'canopy',
    'orb',
    'fir',
    'wreath',
    'curtain',
    'portico',
    'flags',
    'swag',
    'spiral',
    'firebird',
    'blueFir',
    'chamber',
    'rhythm',
    'folk',
    'grand',
    'hall',
    'notesHall',
    'notesBay',
    'notesShop',
    'ballerinas',
    'arcade',
    'fiveLamp',
    'laceBird',
    'rosette',
    'snowBranch',
    'forecourt',
    'chapelLight',
  ]) {
    const model = models.get(name);
    assert.ok(model?.count && model.lights.length > 0, name);
  }
  const pose = (name) => {
    const { poses } = models.get(name);
    return new Float32Array(poses.buffer, poses.byteOffset, 6);
  };
  assert.equal(models.get('flags').count, 12);
  assert.equal(models.get('swag').count, 11);
  assert.equal(models.get('playbills').count, 1);
  assert.equal(models.get('snowBranch').count, 2);
  assert.equal(models.get('rosette').count, 2);
  assert.equal(models.get('laceBird').count, 1);
  assert.ok(lane[2] > 0 && lane[3] < 0 && lane[4] > 145 && lane[4] < 146);
  const [lx, ly] = end(lane);
  const [bx, by] = pose('ballerinas');
  assert.ok(Math.hypot(lx - bx, ly - by) < 0.1);
  const [cx, cy] = pose('chapelLight');
  const [fx, fy] = pose('stoneBasin');
  assert.ok(Math.hypot(cx - 63.6, cy - 51.6) < 0.01);
  assert.ok(Math.hypot(cx - fx, cy - fy) > 29 && Math.hypot(cx - fx, cy - fy) < 31);
  assert.equal(data.december.basin.parent, 'chapel');
  assert.equal(data.december.ballerinas.parent, 'pereulok');
  for (const [key, count] of [
    ['notesHall', 10],
    ['notesBay', 8],
    ['notesShop', 7],
  ]) {
    const { poses } = models.get(key);
    assert.equal(models.get(key).count, count);
    const rows = new Float32Array(poses.buffer, poses.byteOffset, count * 6);
    for (let i = 0; i < rows.length; i += 6) {
      assert.ok(Math.abs(rows[i + 3] * music[2] + rows[i + 4] * music[3]) < 0.0001, key);
    }
  }
  for (const [key, { model, camera }] of details) {
    assert.equal(models.get(model)?.count, 1, key);
    const [x, y] = pose(model);
    const distance = Math.hypot(x - camera[0], y - camera[1]);
    const radians = (camera[3] * Math.PI) / 180;
    const toward = ((x - camera[0]) * Math.sin(radians) + (y - camera[1]) * Math.cos(radians)) / distance;
    assert.ok(distance > 3 && distance < 16 && toward > 0.97, key);
  }
  assert.ok(Math.hypot(pose('firebird')[0] + 2.95, pose('firebird')[1] - 122.9) < 1);
  assert.ok(Math.hypot(pose('wallet')[0] - cinema[0], pose('wallet')[1] - cinema[1]) < 6);
  const tree = pose('spruce'),
    ice = pose('ice');
  assert.deepEqual(pose('canopy'), tree);
  const right = (p) => (p[0] - ice[0]) * ice[4] - (p[1] - ice[1]) * ice[3];
  assert.ok(right(tree) > 45 && right(tree) < 60);
  assert.ok(right(pose('digits')) > 45);
  assert.ok(branches(scene, 10, false).length > branches(scene, 10, true).length);
  // A removed survey tree must not block the rink. Buildings at the same
  // location and the original pose for another pane must remain untouched.
  const positions = new Float32Array(64);
  for (const id of [1, 2, 3]) {
    positions.set(ice.slice(0, 3), id * 16);
    positions[id * 16 + 11] = 2010;
    positions[id * 16 + 15] = 2027;
  }
  positions[48] = 780;
  const december = positions.slice();
  clearEventSpace(december, (id) => [id === 2 ? 'elijah' : 'tilia'], scene.clearings);
  assert.equal(december[27], 2027);
  assert.equal(december[43], 2010);
  assert.equal(december[59], 2010);
  assert.equal(positions[27], 2010);
});

test('large scene downloads can run past 30 seconds, but stalls and endless transfers still expire', async (t) => {
  const { watchTransfer } = await import('../yaroslavl-city/download.js');
  const clock = t.mock.timers;
  clock.enable({ apis: ['setTimeout'] });
  for (const name of ['city3d-forms.bin', 'city3d-layout.bin', 'city3d-december.bin', 'profiles.bin']) {
    let calls = 0;
    let total = 0;
    const watch = watchTransfer(
      name,
      () => calls++,
      (n) => (total += n)
    );
    for (let i = 0; i < 5; i++) {
      clock.tick(20_000);
      watch.received(960_000);
    }
    assert.equal(calls, 0, name);
    assert.equal(total, 4_800_000);
    watch.close();
    clock.tick(250_000);
    assert.equal(calls, 0, name);
  }
  let aborted = 0;
  let watch = watchTransfer('city3d-december.bin', () => aborted++);
  clock.tick(60_000);
  assert.equal(aborted, 1, 'no first byte');
  watch.close();
  watch = watchTransfer('city3d-layout.bin', () => aborted++);
  watch.received(100);
  clock.tick(25_000);
  watch.received(0);
  clock.tick(5_000);
  assert.equal(aborted, 2, 'empty chunks are not progress');
  watch.close();
  watch = watchTransfer('city3d-forms.bin', () => aborted++);
  for (let i = 0; i < 12; i++) {
    watch.received(1);
    clock.tick(20_000);
  }
  assert.equal(aborted, 3, 'hard limit');
  watch.close();
  watch = watchTransfer('mesh-elijah.bin', () => aborted++);
  clock.tick(30_000);
  assert.equal(aborted, 4, 'unchanged timeout for individual detail requests');
  watch.close();
});
