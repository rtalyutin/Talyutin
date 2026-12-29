// Compare trusted local checkouts. An edition file on its own cannot show
// whether a later build has changed a runtime placement or a collision path.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { build } from 'esbuild';
import { chromium } from 'playwright';
import { activeIn } from '../yaroslavl-walk/src/strelka/plan.ts';

const [previous, output, ...extra] = process.argv.slice(2);
assert(previous && output && !extra.length, 'npm run strelka:history -- /old/ownsite /new/report.json');
const root = resolve(import.meta.dirname, '..');
assert.notEqual(root, resolve(previous));
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const digest = (object) => sha(JSON.stringify(object));
const load = async (path) => JSON.parse(await readFile(path));

// Run CityWorld.prepare in ordinary calendar order, also exercising the
// transition from 1911 back to another year using the same terrain era.
async function inspect() {
  const { world, years } = globalThis.historyTest();
  const controller = new AbortController();
  const encode = new TextEncoder();
  const checksum = async (value) => {
    const bytes = ArrayBuffer.isView(value) ? value : encode.encode(JSON.stringify(value));
    return new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)).toHex();
  };
  const observations = {};
  let previous = [];
  for (const [index, year] of years.entries()) {
    previous = await world.prepare([index], previous, controller.signal);
    if (year === 1911) continue;
    const { surface, positions, covers, blend, forest, gardenKey, summer } = previous[0];
    if (summer || surface.source) throw Error('Summer geometry outside its interval at ' + year);
    let count = 0;
    for (let i = 16; i < positions.length; i += 16)
      if (positions[i + 11] <= year && year < positions[i + 15]) count++;
    const rows = forest?.blocks.map((b) => b.rows.map((r) => [r.batch, r.scale, ...r.data])) ?? [];
    observations[year] = {
      count,
      era: surface.era,
      positions: await checksum(positions),
      terrain: await checksum(surface.values),
      plots: await checksum([covers, blend, gardenKey]),
      trees: await checksum([rows, Array.from(forest?.omitted ?? [])]),
    };
  }
  return observations;
}
async function city(base) {
  const dir = resolve(base, 'yaroslavl-city');
  const code = await readFile(resolve(dir, 'client.js'), 'utf8');
  const at = 'function land(mode, arriving = false) {';
  assert.equal(code.split(at).length, 2);
  const compiled = await build({
    stdin: {
      contents: code.replace(at, 'globalThis.historyTest=()=>({world,years}); ' + at),
      resolveDir: dir,
    },
    bundle: true,
    write: false,
    target: 'es2022',
    minify: true,
    charset: 'utf8',
    legalComments: 'none',
  });
  const errors = [];
  const { startLocalStudio } = await import(pathToFileURL(resolve(base, 'scripts/studio-fixture.mjs')));
  const server = await startLocalStudio();
  let browser;
  try {
    browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
    const page = await browser.newPage({ viewport: { width: 720, height: 480 }, reducedMotion: 'reduce' });
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push([r.status(), r.url()]);
    });
    await page.route(/\/yaroslavl\/atlas\.js\?v=/, (r) =>
      r.fulfill({
        status: 200,
        contentType: 'text/javascript; charset=utf-8',
        body: compiled.outputFiles[0].text,
      })
    );
    await page.goto(server.origin + '/yaroslavl#year=1910&labels=0&camera=702,-286,217,0,80,0');
    await page.waitForSelector('#city-map[data-dates="1910"]', { timeout: 85000 });
    const observed = await page.evaluate(inspect);
    assert.deepEqual(errors, []);
    return observed;
  } finally {
    await browser?.close();
    await server.close();
  }
}

async function observe(base) {
  const area = resolve(base, 'public/yaroslavl-walk');
  const walk = await load(resolve(area, 'walk.json'));
  const edition = await load(resolve(base, 'yaroslavl-city/edition.json'));
  assert.deepEqual(edition.calendar, walk.years);
  for (const [dir, files] of [
    [area, walk.files],
    [resolve(base, 'public/yaroslavl'), edition.assets],
  ]) {
    for (const [key, record] of Object.entries(files)) {
      assert(!key.includes('/') && !key.includes('..'));
      assert.equal(sha(await readFile(resolve(dir, key))), record.sha256 ?? record, key);
    }
  }
  const { layout } = await import(pathToFileURL(resolve(base, 'yaroslavl-walk/src/layers.ts')));
  const plans = new Map();
  const history = {};
  console.log(base, '·', walk.years.length, 'дат. Сверяю обе сцены.');
  const atlas = await city(base);
  for (const year of walk.years) {
    if (activeIn(year)) continue;
    const entry = walk.calendar[year];
    const file = entry.plan;
    if (!plans.has(file))
      plans.set(
        file,
        JSON.parse(gunzipSync(await readFile(resolve(area, file)), { maxOutputLength: 4 * 1024 * 1024 }))
      );
    const scene = await layout(plans.get(file), year, entry, walk.zone.bounds);
    assert(atlas[year]?.count > 0);
    history[year] = {
      walk: {
        count: scene.active.length,
        placements: digest(scene.active),
        terrain: digest(scene.heights),
        barriers: digest(scene.barriers),
        light: digest([scene.cover, scene.sun, entry.maps, entry.blend]),
      },
      atlas: atlas[year],
    };
  }
  assert.equal(Object.keys(history).length, 311);
  assert.equal(Object.keys(atlas).length, 311);
  return {
    release: walk.release,
    world: walk.world,
    catalogue: walk.catalogue,
    walk: digest(walk),
    edition: digest(edition),
    files: { walk: Object.keys(walk.files).length, atlas: Object.keys(edition.assets).length },
    history,
  };
}

const before = await observe(resolve(previous)),
  after = await observe(root);
const changes = Object.keys(after.history).filter(
  (year) => digest(before.history[year]) !== digest(after.history[year])
);
await writeFile(output, JSON.stringify({ before, after, changes }, null, 2) + '\n', { flag: 'wx' });
assert.deepEqual(changes, []);
assert.deepEqual(after, before);
console.log('Совпали все 311 остальных дат и оба исходных комплекта.');
