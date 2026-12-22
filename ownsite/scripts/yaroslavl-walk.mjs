import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { build } from 'esbuild';
import {
  byYear,
  publicFiles,
  layerName,
  resources,
  readManifest,
  readScene,
  readMesh,
  years,
} from '../yaroslavl-walk/src/contract.ts';
import { layout, tile } from '../yaroslavl-walk/src/layers.ts';
import { yearOption } from '../yaroslavl-walk/src/history.ts';

const site = resolve(import.meta.dirname, '..');
const source = resolve(site, 'yaroslavl-walk');
const output = resolve(site, 'public/yaroslavl-walk');
const atlas = resolve(site, 'public/yaroslavl');
const [action, input] = process.argv.slice(2);
const update = action === '--write' || action === '--import';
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
  const root = importing ? resolve(input) : output;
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
    if (importing) put(output, name, value);
  }
  for (const year of years) {
    const scene = readScene(JSON.parse(bytes.get(byYear(year, 'scene.json'))), year);
    assert.deepEqual(scene.bounds, manifest.zone.bounds);
    const mesh = gunzipSync(bytes.get(byYear(year, 'mesh.bin.gz')), { maxOutputLength: scene.byteLength });
    readMesh(mesh.buffer.slice(mesh.byteOffset, mesh.byteOffset + mesh.byteLength), scene);
  }
  // Validate all dates on import and in CI. No public request reaches a
  // survey file, a launch script, or a filename supplied by a query.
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
    }
  }
  for (const year of manifest.years) {
    const entry = manifest.calendar[year];
    const scene = await layout(plans.get(entry.plan), year, entry, manifest.zone.bounds);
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
  return { bytes, manifest, cards };
}

async function prepareWalk() {
  const { bytes, manifest, cards } = await sceneData();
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
      httpHash: 'undefined',
    },
  });
  assert.ok(Object.keys(bundle.metafile.inputs).every((path) => path.startsWith('yaroslavl-walk/src/')));
  const code = bundle.outputFiles[0].contents;
  let css = await readText(source, 'style.css');
  for (const font of ['Prata-Regular.ttf', 'GolosText.ttf']) {
    css = replaceOnce(css, font, `${font}?v=${version(bytes.get(font))}`);
  }
  const licenses = ['OFL-prata.txt', 'OFL-golostext.txt']
    .map((key) => bytes.get(key).toString())
    .join('\n\n')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+$/gm, '');
  let page = await readText(source, 'index.html');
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
  return files;
}

// The atlas importer produces a complete independent edition. Attach one isolated
// link to its gallery and refresh only the two affected resource digests.
async function linkAtlas(files) {
  const manifest = JSON.parse(await readText(atlas, 'manifest.json'));
  const style = await readText(atlas, 'style.css');
  const original = await readText(atlas, 'index.html');
  for (const [name, value] of [
    ['style.css', style],
    ['index.html', original],
  ]) {
    assert.equal(sha(value), manifest.files[name], `Atlas file inconsistent before integration: ${name}`);
  }
  const cssMark = '/* 1911-walk:start */';
  const cssEnd = '/* 1911-walk:end */';
  const htmlMark = '<!-- 1911-walk:start -->';
  const htmlEnd = '<!-- 1911-walk:end -->';
  function strip(text, start, end) {
    if (!text.includes(start) && !text.includes(end)) return text;
    assert.equal(text.split(start).length, 2);
    assert.equal(text.split(end).length, 2);
    assert.ok(text.indexOf(start) < text.indexOf(end));
    return text.slice(0, text.indexOf(start)) + text.slice(text.indexOf(end) + end.length);
  }
  const css =
    strip(style, cssMark, cssEnd).trimEnd() +
    '\n' +
    cssMark +
    '\n' +
    (await readText(source, 'atlas-link.css')).trimEnd() +
    '\n' +
    cssEnd +
    '\n';
  const gallery = '<section class="selection" aria-labelledby="gallery-title">';
  const link = replaceOnce(
    await readText(source, 'atlas-link.html'),
    '{{PREVIEW}}',
    files['preview.webp'].slice(0, 16)
  );
  const page = replaceOnce(
    strip(original, htmlMark, htmlEnd),
    gallery,
    gallery + htmlMark + '\n' + link + htmlEnd
  );
  const html = replaceOnce(
    page,
    `/yaroslavl/style.css?v=${version(style)}`,
    `/yaroslavl/style.css?v=${version(css)}`
  );
  manifest.files['index.html'] = sha(html);
  manifest.files['style.css'] = sha(css);
  put(atlas, 'style.css', css);
  put(atlas, 'index.html', html);
  put(atlas, 'manifest.json', serialize(manifest));
}

if (action && !update) throw new Error('Use --write, --import DIR or no arguments to check');
const files = await prepareWalk();
await linkAtlas(files);
if (update) await mkdir(output, { recursive: true });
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
console.log(
  'Yaroslavl walk:',
  Object.keys(files).length,
  'published files and atlas link',
  update ? 'prepared' : 'verified'
);
