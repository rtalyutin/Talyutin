import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import { gunzipSync } from 'node:zlib';

const dir = new URL('../public/yaroslavl/', import.meta.url);
const read = (file) => readFile(new URL(file, dir));

// Decode the public header independently of the Python writer and TS viewer.
// Every region must be seekable over the whole calendar, including its last date.
function detailPackets(data) {
  const { detail, calendar, assets } = data;
  assert.equal(detail?.format, 'YHD2');
  assert.equal(detail.samples, 12);
  const keys = ['profiles.bin', ...calendar.map((y) => y + '.webp')];
  const signature = JSON.stringify([calendar, keys.map((key) => assets[key])]);
  assert.equal(detail.registration, createHash('sha256').update(signature).digest('hex'));
  assert.deepEqual(Object.keys(detail.levels), ['3', '6']);
  const packets = new Map();
  for (const scale of [3, 6]) {
    const tiles = detail.levels[scale];
    assert.equal(tiles.length, ((data.width * scale) / 648) * ((data.height * scale) / 720));
    for (const [region, starts] of tiles.entries()) {
      assert.equal(starts[0], 0);
      for (const [i, start] of starts.entries()) {
        const end = starts[i + 1] ?? calendar.length;
        assert.ok(Number.isInteger(start) && start < end && end <= calendar.length);
        packets.set(`detail-${scale}-${region}-${start}.bin`, [scale, region, start, end]);
      }
    }
  }
  return packets;
}

function checkPacket(bytes, expected) {
  const payload = gunzipSync(bytes, { maxOutputLength: 8 * 1024 * 1024 });
  assert.equal(payload.toString('ascii', 0, 4), 'YHD2');
  assert.deepEqual(
    [4, 6, 8, 10].map((i) => payload.readUInt16LE(i)),
    expected
  );
  const count = payload.readUInt16LE(12);
  assert.ok(count <= 720);
  let frame = expected[2],
    position = 360;
  for (let i = 14; i < 14 + count * 4; i += 4) {
    const next = payload.readUInt16LE(i),
      cell = payload.readUInt16LE(i + 2);
    assert.ok(next > frame || (frame === next && cell > position));
    assert.ok(next < expected[3] && cell < 360);
    frame = next;
    position = cell;
  }
  const webp = payload.subarray(14 + count * 4);
  assert.equal(webp.toString('ascii', 0, 4), 'RIFF');
  assert.equal(webp.readUInt32LE(4) + 8, webp.length);
  assert.equal(webp.toString('ascii', 8, 16), 'WEBPVP8 ');
  assert.equal(webp.readUInt16LE(26), 672);
  assert.equal(webp.readUInt16LE(28), 736 + 48 * Math.ceil(count / 14));
}

// Decode the city directory separately from atlas.js. A valid hash on a stale
// tile alone cannot guarantee that the houses belong to this edition.
async function cityAssets(data, profiles) {
  const { city } = data;
  assert.equal(city?.format, 'Y3D1');
  assert.equal(city.count, 43838);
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
  const names = new Set(['city3d-forms.bin', 'city3d-layout.bin']);
  const bytes = await unpack('city3d-layout.bin');
  const size = bytes.readUInt32LE(0);
  assert.equal(size % 4, 0);
  assert.equal(bytes.length, 4 + size + 4 * city.count * (city.eras.length + 13));
  const directory = JSON.parse(bytes.toString('utf8', 4, 4 + size));
  assert.equal(directory.format, city.format);
  assert.deepEqual(directory.binding, [data.world, data.catalogue, data.assets['profiles.bin']]);
  assert.equal(directory.dates.length, data.calendar.length);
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
  assert.equal(data.calendar.length, 309);
  assert.equal(data.timeline.length, 115);
  assert.equal(Object.keys(data.sources).length, 131);
  assert.deepEqual(
    data.calendar,
    [...new Set(data.calendar)].sort((a, b) => a - b)
  );
  for (let date = 1010; date <= 2025; date += 5) assert.ok(data.calendar.includes(date));
  for (const date of [
    1071, 1224, 1516, 1646, 1658, 1663, 1711, 1796, 1817, 1819, 1821, 1828, 1832, 1841, 1853, 1873, 1882,
    1897, 1907, 1909, 1911, 1924, 1961, 1962, 1964, 1967, 1976, 1991, 1999, 2009,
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
  assert.equal(Object.keys(data.sites).length, 129);
  assert.deepEqual(Object.keys(data.stories).sort(), Object.keys(data.sites).sort());
  assert.deepEqual(Object.keys(data.districts).sort(), Object.keys(data.sites).sort());
  const profiles = JSON.parse(gunzipSync(await read('profiles.bin')));
  assert.equal(profiles.objects.length, data.count + 1);
  assert.equal(profiles.objects.filter((p) => p && p[5] >= 0).length, data.seen);
  assert.equal(Object.keys(profiles.houses).length, data.blocks);
  // Model, origin, OSM reference and coordinates from the last public edition.
  const prior = profiles.objects.slice(1, 42589).map((p) => [p[0], p[6], p[8], p[9], p[10]]);
  assert.equal(
    createHash('sha256')
      .update(JSON.stringify(prior.slice(0, 42536)))
      .digest('hex'),
    'd57540a61521bb27ea6f62fee1f09aa7cc468712117ecb748c1f411ca2acd664'
  );
  assert.equal(
    createHash('sha256').update(JSON.stringify(prior)).digest('hex'),
    'be06552e050df489ef9a74b87721cc864195e5a13dc237c772ed44206fdb4b98'
  );
  assert.equal(profiles.redirects[32288], 14977);
  for (const [old, target] of Object.entries(profiles.redirects)) {
    assert.equal(profiles.objects[old][5], -1);
    assert.ok(profiles.objects[target]);
    assert.ok(profiles.objects[target][5] >= 0, `Hidden destination of old link #${old}`);
    assert.ok(!Object.hasOwn(profiles.redirects, target));
  }
  assert.equal(profiles.redirects[18911], data.sites['old-shops'].row);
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
  const packets = detailPackets(data);
  const required = new Set([
    ...(await cityAssets(data, profiles)),
    ...packets.keys(),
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
  for (const [i, year] of data.calendar.entries()) {
    required.add(year + '.webp');
    required.add('pick-' + Math.floor(i / data.chunk) + '.bin');
  }
  for (const [year] of data.rivers) required.add('water-' + year + '.webp');
  for (const key of Object.keys(data.models)) {
    required.add('model-' + key + '.webp');
    required.add('mesh-' + key + '.bin');
  }
  for (const key of Object.keys(data.sites)) required.add('city-' + key + '.webp');
  for (const house of Object.values(profiles.houses)) required.add('houses-' + house[9] + '.bin');
  assert.deepEqual(Object.keys(data.assets).sort(), [...required].sort());
  assert.deepEqual(Object.keys(files).sort(), [...required, 'index.html', 'atlas.js', 'style.css'].sort());
  for (const key of ['style.css', 'atlas.js'])
    assert.ok(html.includes('/yaroslavl/' + key + '?v=' + files[key].slice(0, 16)));
  for (const [name, sha] of Object.entries(files)) {
    assert.match(name, /^[a-z0-9][a-z0-9_-]*\.(?:html|css|js|webp|jpg|bin|json\.gz)$/);
    const bytes = await read(name);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), sha, name);
    if (packets.has(name)) checkPacket(bytes, packets.get(name));
    if (required.has(name)) assert.equal(data.assets[name], sha, name);
    if (name.endsWith('.webp')) assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', name);
    if (name.startsWith('mesh-')) assert.equal(gunzipSync(bytes).toString('ascii', 0, 4), 'YAR1', name);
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
