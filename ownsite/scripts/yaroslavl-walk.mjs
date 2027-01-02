import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { describeVolga } from '../yaroslavl-city/volga-history.js';
import { describeFrol } from '../yaroslavl-city/frol-history.js';
import { registerCity } from '../yaroslavl-city/city-quarters.js';
import { build } from 'esbuild';
import { calendarHash } from '../yaroslavl-city/wall-history.js';
import { renderUpdates } from './studio-updates.mjs';
import { renderOrders } from './studio-orders.mjs';
import { streetDistrict } from './studio-andropova.mjs';
import { marketAsset } from '../yaroslavl-walk/src/market-visits.ts';
import { streetAsset } from '../yaroslavl-walk/src/bukharin/parcel.ts';
import { additionalSources, reviewSources } from '../yaroslavl-walk/src/strelka/plan.ts';
import { register } from './studio-strelka-research.mjs';
import { ledger } from './studio-strelka-ledger.mjs';
import { districtRelief } from './studio-strelka-heights.mjs';
import { districtAsset, summerMaps } from '../yaroslavl-walk/src/strelka/district.ts';
import { squareRegister } from './studio-strelka.mjs';
import {
  byYear,
  textureName,
  initialYear,
  publicFiles,
  layerName,
  resources,
  readManifest,
  readScene,
  readMesh,
  years,
} from '../yaroslavl-walk/src/contract.ts';
import { layout, tile } from '../yaroslavl-walk/src/layers.ts';
import { ultraFiles, readGarden } from '../yaroslavl-walk/src/ultra.ts';
import { Ground } from '../yaroslavl-walk/src/ground.ts';
import { attachHouse } from '../yaroslavl-walk/src/house156/walk.ts';
import { standing } from '../yaroslavl-walk/src/house156/site.ts';
import { houseStop, stopsFor } from '../yaroslavl-walk/src/plan.ts';
import { yearOption } from '../yaroslavl-walk/src/history.ts';

import { walkTextureLimit, failureCodes } from '../yaroslavl-walk/src/launch.ts';
const site = resolve(import.meta.dirname, '..');
const source = resolve(site, 'yaroslavl-walk');
const output = resolve(site, 'public/yaroslavl-walk');
const atlas = resolve(site, 'public/yaroslavl');
const brand = (await readFile(resolve(source, 'brand.html'), 'utf8')).trimEnd();
const checks = resolve(site, 'yaroslavl-check');
const startScript = await readFile(resolve(checks, 'start.js'));
const sectionStyles =
  (await readFile(resolve(source, 'atlas-sections.css'), 'utf8')) +
  '\n' +
  (await readFile(resolve(checks, 'start.css'), 'utf8'));
function launchPage(html, code) {
  return replaceOnce(replaceOnce(html, '{{START}}', version(startScript)), '{{CLIENT}}', version(code));
}
const contact = 'https://t.me/evieer';
const sections = (attrs = '') =>
  `<a${attrs} href="/yaroslavl/updates">Что нового</a><a${attrs} href="/yaroslavl/orders">Стол заказов</a>`;
const navigation = `<nav class="atlas-navigation" aria-label="Разделы атласа">
  <div class="atlas-wide">${sections(' class="plain updates-link"')}</div>
  <button type="button" class="plain" popovertarget="atlas-sections">Разделы</button>
  <div id="atlas-sections" popover="auto">${sections()}</div>
</nav>`;
const [action, input] = process.argv.slice(2);
const paired = action === '--edition';
const staging = action === '--stage';
const update = action === '--write' || action === '--import' || paired;
if (paired) assert.ok(input, 'Pass the web directory produced by Yaroslavl/verify.sh');
if (staging) assert.ok(input, 'Pass a new directory for the verified pair');
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const serialize = (data) => JSON.stringify(data, null, 2) + '\n';
const readText = (root, name) => readFile(resolve(root, name), 'utf8');
const readData = (root, name) => readFile(resolve(root, name));
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const generated = new Map();

function put(root, name, content) {
  generated.set(resolve(root, name), Buffer.from(content));
}

function replaceOnce(text, token, value) {
  assert.equal(text.split(token).length, 2, `Missing or ambiguous template token ${token}`);
  return text.replace(token, () => value);
}

function version(bytes) {
  return sha(bytes).slice(0, 16);
}

async function sceneData() {
  const importing = action === '--import';
  if (importing) assert.ok(input, 'Pass a verified YaroslavlWalk/dist directory');
  const root = paired ? resolve(input, 'yaroslavl-walk') : importing ? resolve(input) : output;
  const raw = JSON.parse(await readText(root, importing ? 'manifest.json' : 'walk.json'));
  // Only runtime files are exported. No calibration data, placement tables, launchers or reports.
  if (importing) {
    readManifest(raw, 'local');
    const files = [...publicFiles, ...Object.keys(raw.files).filter(layerName)];
    raw.files = Object.fromEntries(files.map((key) => [key, raw.files[key]]));
  }
  const manifest = readManifest(raw, 'web');
  const bytes = new Map();
  for (const name of Object.keys(manifest.files)) {
    const value = await readData(root, name);
    assert.equal(value.length, manifest.files[name].bytes, name);
    assert.equal(sha(value), manifest.files[name].sha256, name);
    bytes.set(name, value);
    if (paired || importing) put(output, name, value);
  }
  const baked = new Map();
  let summerMesh;
  for (const year of years) {
    const scene = readScene(JSON.parse(bytes.get(byYear(year, 'scene.json'))), year);
    assert.deepEqual(scene.bounds, manifest.zone.bounds);
    if (manifest.sites)
      assert.equal(scene.selection, manifest.calendar[year].selection, `Baked list ${year}`);
    baked.set(year, scene);
    const mesh = gunzipSync(bytes.get(byYear(year, 'mesh.bin.gz')), { maxOutputLength: scene.byteLength });
    const geometry = readMesh(mesh.buffer.slice(mesh.byteOffset, mesh.byteOffset + mesh.byteLength), scene);
    if (year === 1911) summerMesh = geometry;
  }
  // Validate all dates on import and in CI. No public request reaches a
  // survey file, a launch script, or a filename supplied by a query.
  const entry1911 = manifest.calendar[1911];
  const required = new Set(resources(entry1911));
  const tiles = new Map();
  const plans = new Map(),
    templates = new Map();
  for (const [name, value] of bytes) {
    if (!layerName(name) || !name.endsWith('.gz')) continue;
    const plan = name.endsWith('.json.gz');
    const decoded = gunzipSync(value, { maxOutputLength: (plan ? 4 : 8) * 1024 * 1024 });
    if (plan) plans.set(name, JSON.parse(decoded));
    else {
      const data = tile(decoded.buffer.slice(decoded.byteOffset, decoded.byteOffset + decoded.length));
      templates.set(name, [...data.prototypes.keys()]);
      if (required.has(name)) tiles.set(name, data);
    }
  }
  let summer;
  for (const year of manifest.years) {
    const entry = manifest.calendar[year];
    const scene = await layout(plans.get(entry.plan), year, entry, manifest.zone.bounds);
    if (year === 1911) summer = scene;
    if (standing(year)) {
      const plan = { ...scene, barriers: [...scene.barriers] };
      attachHouse(year, plan, []);
      const ground = new Ground(plan.heights, plan.bounds, plan.barriers);
      for (const { view } of [houseStop(), houseStop(390 / 844)])
        assert(ground.safe(view.x, view.z), `Unsafe viewpoint for house 156 in ${year}`);
    }
    if (manifest.gardens) {
      const ground = new Ground(scene.heights, scene.bounds, scene.barriers);
      const stops = stopsFor(manifest, year);
      assert(
        stops.some(({ key }) => Object.hasOwn(manifest.gardens, key)),
        `Missing garden stop in ${year}`
      );
      for (const { key, view } of stops) {
        assert(ground.safe(view.x, view.z), `Unsafe viewpoint for ${key} in ${year}`);
      }
    }
    if (manifest.sites) {
      const active = scene.active.filter((p) => Object.hasOwn(manifest.sites, p.key));
      assert.deepEqual(
        active.map((p) => p.key),
        entry.strelka,
        `Stops for ${year}`
      );
      for (const p of active) assert.equal(p.id, manifest.sites[p.key].id);
      if (baked.has(year)) {
        const view = baked.get(year);
        assert.deepEqual(view.heights, scene.heights, `Height grid for ${year}`);
        assert.deepEqual(view.barriers, scene.barriers, `Collisions for ${year}`);
        assert.deepEqual(view.sun, scene.sun, `Light for ${year}`);
      }
    }
    const models = new Set(resources(entry).flatMap((name) => templates.get(name) ?? []));
    assert(
      scene.active.every((p) => models.has(p.key)),
      `Incomplete geometry for ${year}`
    );
  }
  // Take only the image bytes from the offline build. All markup and labels are generated locally.
  const cards = [];
  const snapshots = importing
    ? [
        ...(await readText(root, 'index.html')).matchAll(
          /<img alt="" width="104" height="65" src="data:image\/webp;base64,([A-Za-z0-9+/=]+)">/g
        ),
      ]
    : [];
  if (importing) assert.equal(snapshots.length, years.length, 'Expected one view per year');
  for (const [index, year] of years.entries()) {
    const name = `strelka-${year}.webp`;
    const image = importing ? Buffer.from(snapshots[index][1], 'base64') : await readData(source, name);
    assert.ok(image.length < 32768 && image.subarray(8, 12).toString() === 'WEBP', name);
    if (importing) put(source, name, image);
    cards.push(yearOption(year, index + 1, image.toString('base64')));
  }
  const walk = JSON.stringify(manifest) + '\n';
  put(output, 'walk.json', walk);
  bytes.set('walk.json', Buffer.from(walk));
  assert.ok(summer && summerMesh);
  return {
    bytes,
    manifest,
    cards,
    binding: { summer, mesh: summerMesh, draws: baked.get(1911).draws, entry: entry1911, tiles },
  };
}

async function prepareWalk() {
  const { bytes, manifest, cards, binding } = await sceneData();
  const root = paired ? resolve(input, 'yaroslavl') : atlas;
  const edition = JSON.parse(
    await readData(paired ? input : resolve(site, 'yaroslavl-city'), 'edition.json')
  );
  const research = await register();
  for (const [file, body] of Object.entries(await ledger(research))) put(resolve(site, 'docs'), file, body);
  const readAtlas = async (file) => {
    const data = await readData(root, file);
    assert.equal(sha(data), edition.assets[file], file);
    return data;
  };
  const relief = await districtRelief(edition, readAtlas, research, binding);
  const street = await streetDistrict(edition, readAtlas);
  bytes.set(streetAsset, street);
  put(output, streetAsset, street);
  const market = await streetDistrict(edition, readAtlas, 'kazanskaya');
  bytes.set(marketAsset, market);
  put(output, marketAsset, market);
  const descriptor = sha(relief) + '.' + relief.length;
  bytes.set(districtAsset, relief);
  put(output, districtAsset, relief);
  const ultra = {};
  for (const name of ultraFiles) {
    const data = await readData(resolve(source, 'ultra'), name);
    if (name.endsWith('.gz')) {
      const unpacked = gunzipSync(data, { maxOutputLength: 12 * 1024 * 1024 });
      const garden = readGarden(
        unpacked.buffer.slice(unpacked.byteOffset, unpacked.byteOffset + unpacked.byteLength)
      );
      assert.equal(
        garden.selection,
        manifest.calendar[1911].selection,
        'Rebuild the garden for this edition.'
      );
    } else if (name.endsWith('.mp3')) {
      assert.equal(data.subarray(0, 3).toString(), 'ID3', name);
    } else assert.equal(data.subarray(8, 12).toString(), 'WEBP', name);
    put(output, name, data);
    bytes.set(name, data);
    ultra[name] = { bytes: data.length, sha256: sha(data) };
  }
  const bundle = await build({
    absWorkingDir: site,
    entryPoints: ['yaroslavl-walk/src/main.ts'],
    bundle: true,
    format: 'esm',
    target: 'es2022',
    write: false,
    metafile: true,
    charset: 'utf8',
    minify: true,
    legalComments: 'none',
    define: {
      __MANIFEST_SHA__: JSON.stringify(sha(bytes.get('walk.json'))),
      __WEB_RELEASE__: 'true',
      __KAZANSKAYA__: JSON.stringify(sha(market) + '.' + market.length),
      __ANDROPOVA__: JSON.stringify(sha(street) + '.' + street.length),
      __ULTRA_FILES__: JSON.stringify(ultra),
      httpHash: 'undefined',
    },
  });
  assert.ok(
    Object.keys(bundle.metafile.inputs).every(
      (path) => path === '<define:__ULTRA_FILES__>' || path.startsWith('yaroslavl-walk/src/')
    )
  );
  const code = bundle.outputFiles[0].contents;
  let css = (await readText(source, 'style.css')) + sectionStyles;
  for (const font of ['Prata-Regular.ttf', 'GolosText.ttf']) {
    css = replaceOnce(css, font, `${font}?v=${version(bytes.get(font))}`);
  }
  const licenses = ['OFL-prata.txt', 'OFL-golostext.txt']
    .map((key) => bytes.get(key).toString())
    .join('\n\n')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+$/gm, '');
  let page = await readText(source, 'index.html');
  page = launchPage(page, code);
  page = replaceOnce(page, '{{DISTRICT}}', descriptor);
  page = replaceOnce(page, '{{BRAND}}', brand);
  page = replaceOnce(page, '{{SECTIONS}}', navigation);
  page = replaceOnce(page, '{{STYLE}}', `/yaroslavl-walk/style.css?v=${version(css)}`);
  page = replaceOnce(page, '{{BUNDLE}}', `/yaroslavl-walk/walk.js?v=${version(code)}`);
  page = replaceOnce(page, '<!--OFL-->', escape(licenses));
  page = replaceOnce(page, '<!--DATES-->', cards.join('\n'));
  for (const [name, data] of [
    ['index.html', page],
    ['style.css', css],
    ['walk.js', code],
  ]) {
    put(output, name, data);
    bytes.set(name, data);
  }
  for (const name of ['preview.webp', 'share.jpg']) bytes.set(name, await readData(output, name));
  if (!update && manifest.sites) {
    const views = JSON.parse(await readText(source, 'views.json'));
    const images = {};
    for (const year of years) {
      const name = `strelka-${year}.webp`;
      images[name] = sha(await readData(source, name));
    }
    for (const name of ['preview.webp', 'share.jpg']) images[name] = sha(bytes.get(name));
    assert.deepEqual(
      views,
      { release: manifest.release, client: sha(code), images },
      'Stale camera views. Run npm run walk:cards.'
    );
  }
  const files = Object.fromEntries([...bytes.keys()].sort().map((key) => [key, sha(bytes.get(key))]));
  put(output, 'manifest.json', serialize({ source: manifest.release, files }));
  if (!update) {
    const actual = await readdir(output, { withFileTypes: true });
    assert.ok(actual.every((entry) => entry.isFile()));
    assert.deepEqual(
      actual.map((entry) => entry.name).sort(),
      [...Object.keys(files), 'manifest.json'].sort()
    );
  }
  return { files, walk: manifest, descriptor };
}

async function checkDestination(dir) {
  await mkdir(dir, { recursive: true });
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    assert(
      entry.isFile() && generated.has(resolve(dir, entry.name)),
      `Unexpected ${dir}/${entry.name}. Import into a new checkout without obsolete files.`
    );
  }
}

// The standalone history and the in-map plan share the same validated content.
async function linkAtlas({ files, walk, descriptor }) {
  const city = resolve(site, 'yaroslavl-city');
  const root = paired ? resolve(input, 'yaroslavl') : atlas;
  const raw = await readData(paired ? input : city, 'edition.json');
  const edition = JSON.parse(raw);
  assert.equal(edition.entry, 'city');
  // Keep the paired Y3D1 input byte-identical. These references belong to
  // the local surface reconstruction and are shipped with its renderer.
  for (const [id, entry] of Object.entries(additionalSources)) {
    assert.ok(!Object.hasOwn(edition.sources, id), 'Duplicate source ' + id);
    edition.sources[id] = entry;
  }
  for (const id of reviewSources) assert.ok(edition.sources[id], 'Missing source ' + id);
  put(resolve(site, 'docs'), 'strelka-1911-plan.md', squareRegister(edition.sources));
  assert.equal(edition.city.format, 'Y3D1');
  if (paired) put(city, 'edition.json', raw);
  assert.equal(edition.offline, false);
  assert.equal(edition.world, walk.world, 'Different city layouts');
  assert.equal(edition.catalogue, walk.catalogue, 'Different model libraries');
  assert.deepEqual(edition.calendar, walk.years, 'Different calendars');
  assert.equal(sha(JSON.stringify(edition.calendar)), calendarHash, 'Unreviewed fortification calendar');
  const profiles = JSON.parse(gunzipSync(await readData(root, 'profiles.bin')));
  const walls = registerCity(profiles, edition);
  describeFrol(edition);
  describeVolga(edition);
  const stops = Object.keys(walk.gardens ?? {}).sort();
  assert.deepEqual(
    stops,
    Object.keys(edition.gardenFocus ?? {})
      .filter((key) => edition.gardenFocus[key].walk)
      .sort(),
    'Different garden stops'
  );
  for (const key of stops) {
    const stop = walk.gardens[key];
    assert.deepEqual(edition.landscape[key]?.slice(0, 3), [stop.start, stop.end, stop.name], key);
  }
  for (const [key, stop] of Object.entries(walk.sites ?? {})) {
    const { after, count } = edition.survey;
    assert.equal(edition.sites[key]?.row, stop.id > after ? stop.id + count : stop.id, key);
    assert.equal(edition.models[key].name, stop.name, key);
  }
  for (const [name, digest] of Object.entries(edition.assets)) {
    assert.match(
      name,
      /^(?:city3d-(?:land|tile|cover)-[0-9]+|city3d-(?:layout|forms|december)|profiles|centre|(?:mesh|model|city|houses|water|plan)-[a-z0-9_-]+|landmarks)\.(bin|json\.gz|webp|jpg)$/
    );
    const bytes = await readData(root, name);
    assert.equal(sha(bytes), digest, name);
    if (paired) put(atlas, name, bytes);
  }
  const css =
    (await readText(city, 'style.css')).trimEnd() +
    '\n' +
    (await readText(source, 'atlas-link.css')) +
    sectionStyles;
  const bundle = await build({
    entryPoints: [resolve(city, 'client.js')],
    bundle: true,
    write: false,
    target: 'es2022',
    minify: true,
    legalComments: 'none',
    charset: 'utf8',
  });
  const code = bundle.outputFiles[0].contents;
  const link = replaceOnce(
    await readText(source, 'atlas-link.html'),
    '{{PREVIEW}}',
    files['preview.webp'].slice(0, 16)
  );
  const scene = { edition, walk, profiles: walls.index };
  const changes = JSON.parse(await readText(city, 'updates.json'));
  const { history, roadmap } = renderUpdates(changes, scene);
  const { queue, published } = renderOrders(
    JSON.parse(await readText(city, 'orders.json')),
    changes.releases,
    scene
  );
  let updatesCss = await readText(city, 'updates.css');
  for (const font of ['Prata-Regular.ttf', 'GolosText.ttf']) {
    updatesCss = replaceOnce(updatesCss, font, font + '?v=' + files[font].slice(0, 16));
  }
  let updates = await readText(city, 'updates.html');
  updates = replaceOnce(updates, '{{BRAND}}', brand);
  updates = replaceOnce(updates, '{{CSS}}', version(updatesCss));
  updates = replaceOnce(updates, '{{HISTORY}}', history);
  updates = replaceOnce(updates, '{{ROADMAP}}', roadmap);
  const ordersCss = await readText(city, 'orders.css');
  let orders = await readText(city, 'orders.html');
  orders = replaceOnce(orders, '{{BRAND}}', brand);
  orders = replaceOnce(orders, '{{CSS}}', version(updatesCss));
  orders = replaceOnce(orders, '{{ORDERS_CSS}}', version(ordersCss));
  orders = replaceOnce(orders, '{{CONTACT}}', contact);
  orders = replaceOnce(orders, '{{QUEUE}}', queue);
  orders = replaceOnce(orders, '{{PUBLISHED}}', published);
  let html = await readText(city, 'index.html');
  html = launchPage(html, code);
  html = replaceOnce(html, '{{DISTRICT}}', descriptor);
  html = replaceOnce(html, '{{SECTIONS}}', navigation);
  html = replaceOnce(html, '{{CONTACT}}', contact);
  html = replaceOnce(html, '{{ROADMAP}}', roadmap);
  html = replaceOnce(html, '{{WALK}}', link);
  html = replaceOnce(html, '{{CSS}}', version(css));
  html = replaceOnce(html, '{{JS}}', version(code));
  html = replaceOnce(html, '{{EDITION}}', JSON.stringify(edition).replaceAll('<', '\\u003c'));
  const manifest = { source: sha(raw), files: { ...edition.assets } };
  for (const [name, bytes] of [
    ['index.html', html],
    ['atlas.js', code],
    ['style.css', css],
    ['updates.html', updates],
    ['updates.css', updatesCss],
    ['orders.html', orders],
    ['orders.css', ordersCss],
  ]) {
    put(atlas, name, bytes);
    manifest.files[name] = sha(bytes);
  }
  put(atlas, 'manifest.json', serialize(manifest));
  return { files: manifest.files, city: edition.city, assets: edition.assets, raw };
}

async function prepareChecks(map, release) {
  const outputChecks = resolve(site, 'public/yaroslavl-check');
  if (update) await mkdir(outputChecks, { recursive: true });
  const city = map.city;
  const pins = {},
    volumes = {};
  const edition = release.walk.editions[initialYear];
  async function select(key, dir, files, names) {
    const list = {};
    let size = 0;
    for (const name of ['index.html', ...names]) {
      const data = generated.get(resolve(dir, name)) ?? (await readData(dir, name));
      assert.equal(sha(data), files[name], name);
      size += data.length;
      if (name !== 'index.html') list[name] = files[name];
    }
    pins[key] = list;
    volumes[key] = size;
  }
  await select('yaroslavl', atlas, map.files, [
    'atlas.js',
    'style.css',
    'profiles.bin',
    'city3d-forms.bin',
    'city3d-layout.bin',
    `city3d-land-${city.eras.at(-1)}.bin`,
    'city3d-december.bin',
    `city3d-cover-${city.seasons.at(-1)}.webp`,
  ]);
  await select('yaroslavl-walk', output, release.files, [
    'walk.js',
    'style.css',
    'walk.json',
    'GolosText.ttf',
    'Prata-Regular.ttf',
    edition.scene,
    edition.geometry,
    districtAsset,
    ...summerMaps.map((key) => textureName(initialYear, key)),
  ]);
  const config = {
    pins,
    volumes,
    district: { name: districtAsset, bytes: generated.get(resolve(output, districtAsset)).length },
    paint: city.paint,
    texture: walkTextureLimit,
    assets: { yaroslavl: Object.keys(map.files), 'yaroslavl-walk': Object.keys(release.files) },
    versions: [...failureCodes, 'SCRIPT_ERROR', 'SCRIPT_WAIT'],
  };
  const css = await readText(checks, 'style.css');
  const js = 'const release = ' + JSON.stringify(config) + ';\n' + (await readText(checks, 'check.js'));
  const template = await readText(checks, 'index.html');
  const html = replaceOnce(replaceOnce(template, '{{JS}}', version(js)), '{{CSS}}', version(css));
  const files = {};
  for (const [name, data] of Object.entries({
    'start.js': startScript,
    'index.html': html,
    'style.css': css,
    'check.js': js,
  })) {
    put(outputChecks, name, data);
    files[name] = sha(data);
  }
  put(outputChecks, 'manifest.json', serialize({ source: sha(JSON.stringify(config)), files }));
}

// This exports the immutable inputs of the web edition. Do not mix in
// generated pages, local overlays or the film's differently indexed poses.
async function stageEdition({ walk }, { assets, raw }) {
  const dir = resolve(input);
  await mkdir(dir);
  async function copyFiles(root, name, hashes) {
    const target = resolve(dir, name);
    await mkdir(target);
    for (const [file, digest] of Object.entries(hashes)) {
      const bytes = await readData(root, file);
      assert.equal(sha(bytes), digest, file);
      await writeFile(resolve(target, file), bytes, { flag: 'wx' });
    }
  }
  await copyFiles(atlas, 'yaroslavl', assets);
  await copyFiles(
    output,
    'yaroslavl-walk',
    Object.fromEntries(Object.entries(walk.files).map(([name, entry]) => [name, entry.sha256]))
  );
  await writeFile(resolve(dir, 'yaroslavl-walk/walk.json'), generated.get(resolve(output, 'walk.json')), {
    flag: 'wx',
  });
  // The importer requires this file. Leave an interrupted export unusable.
  await writeFile(resolve(dir, 'edition.json'), raw, { flag: 'wx' });
  console.log('Verified edition:', walk.years.length, 'dates in', dir);
}

if (action && !update && !staging)
  throw new Error('Use --write, --import DIR, --edition DIR, --stage DIR or no arguments to check');
const release = await prepareWalk();
const map = await linkAtlas(release);
await prepareChecks(map, release);
if (update) await mkdir(output, { recursive: true });
if (paired) {
  for (const name of ['preview.webp', 'share.jpg']) put(output, name, await readData(output, name));
  await checkDestination(output);
  await checkDestination(atlas);
}
for (const [path, bytes] of generated) {
  if (update) {
    await writeFile(path, bytes);
  } else
    assert.equal(
      sha(await readFile(path)),
      sha(bytes),
      `Stale generated file: ${path}. Run npm run walk:build.`
    );
}
if (staging) await stageEdition(release, map);
console.log(
  'Yaroslavl walk:',
  Object.keys(release.files).length,
  'published files and atlas link',
  update ? 'prepared' : 'verified'
);
