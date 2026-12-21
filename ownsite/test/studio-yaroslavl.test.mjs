import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import { gunzipSync } from 'node:zlib';

const dir = new URL('../public/yaroslavl/', import.meta.url);
const read = (file) => readFile(new URL(file, dir));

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
  assert.equal(data.calendar.length, 275);
  assert.deepEqual(
    data.calendar,
    [...new Set(data.calendar)].sort((a, b) => a - b)
  );
  for (let date = 1010; date <= 2025; date += 5) assert.ok(data.calendar.includes(date));
  for (const date of [1897, 1924, 1991, 1999]) assert.ok(data.calendar.includes(date));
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
  assert.equal(Object.keys(data.sites).length, 70);
  assert.deepEqual(Object.keys(data.stories).sort(), Object.keys(data.sites).sort());
  assert.deepEqual(Object.keys(data.districts).sort(), Object.keys(data.sites).sort());
  const profiles = JSON.parse(gunzipSync(await read('profiles.bin')));
  assert.equal(profiles.objects.length, data.count + 1);
  assert.equal(profiles.objects.filter((p) => p && p[5] >= 0).length, data.seen);
  assert.equal(Object.keys(profiles.houses).length, data.blocks);
  for (const [family, variants] of Object.entries({
    sign: [
      ['sign-1861', 1861],
      ['sign-1897', 1897],
      ['sign-20', 1932],
      ['sign', 1991],
    ],
    tikhon: [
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
      variants.map(([id, start], index) => [id, start, variants[index + 1]?.[1] ?? 2027]),
      family
    );
  }
  for (const [key, { row, area }] of Object.entries(data.sites)) {
    const [id, start, end] = profiles.objects[row];
    assert.equal(id, key);
    assert.ok(area > 0 && start <= data.districts[key] && data.districts[key] < end);
    assert.ok(data.models[key].triangles > 0);
  }
  const required = new Set(['profiles.bin', 'centre.json.gz', 'plan-18.jpg', 'plan-1911.jpg']);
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
    if (required.has(name)) assert.equal(data.assets[name], sha, name);
    if (name.endsWith('.webp')) assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', name);
    if (name.startsWith('mesh-')) assert.equal(gunzipSync(bytes).toString('ascii', 0, 4), 'YAR1', name);
  }
});
