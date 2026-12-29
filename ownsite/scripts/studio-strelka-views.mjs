// Run against two trusted local checkouts. Screenshots come from the site's
// own canvases after the final streaming draw. No camera is set through JS.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { chromium } from 'playwright';
import { sights, walkLink } from '../yaroslavl-walk/src/strelka/visits.ts';
import { layout } from '../yaroslavl-walk/src/layers.ts';
import { Ground } from '../yaroslavl-walk/src/ground.ts';

const [old, folder, ...subset] = process.argv.slice(2);
assert(old && folder, 'npm run strelka:views -- /old/ownsite /new/path [Z01 Z02 ... 1910 ... plan]');
const base = resolve(import.meta.dirname, '..');
assert.notEqual(base, resolve(old));
const save = resolve(folder);
await mkdir(save);
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const requested = (key) => !subset.length || subset.includes(key);
const years = [1910, 1915, 1918, 1925, 2026];
const interests = sights.map((s, i) => ({ ...s, zone: 'Z' + String(i + 1).padStart(2, '0') }));
const centre = interests.find((s) => s.key === 'usp-19');
const controls = [
  ['plan', '702,-286,217,0,80,0', 'year=1911'],
  ['night', '679,-286,60,105,6,1', 'year=1911&night=1'],
  ['curtain', '721.78,-345.88,60,0.08,-0.75,1', 'compare=1911,2026&view=curtain&split=50'],
];
const valid = [...years.map(String), ...interests.map((s) => s.zone), ...controls.map(([k]) => k), 'ultra'];
assert(subset.every((k) => valid.includes(k)));
const pagePath = (camera, params) => '/yaroslavl#' + params + '&labels=0&camera=' + camera;
const camera = ([x, y, h, t]) => [x, y, 60, h, t, 1].join(',');
const route = (sight) => walkLink(sight).replace('#', '?quality=standard#');
const files = [];
const read = (dir, key) => readFile(resolve(dir, key));
const object = async (dir, key) => JSON.parse(await read(dir, key));

// Older dates have no bookmark for this exact position. Use a valid
// checkpoint, independently validated by the page on entry.
async function saved(root, year, [x, n, h, t]) {
  const dir = resolve(root, 'public/yaroslavl-walk');
  const { world, catalogue, calendar, zone } = await object(dir, 'walk.json');
  const entry = calendar[year];
  const raw = JSON.parse(gunzipSync(await read(dir, entry.plan), { maxOutputLength: 4 * 1024 * 1024 }));
  const plan = await layout(raw, year, entry, zone.bounds);
  const foot = new Ground(plan.heights, plan.bounds, plan.barriers).safe(x, -n);
  if (!foot) return;
  return {
    version: 1,
    world,
    catalogue,
    year,
    zone: zone.name,
    coordinates: 1,
    axes: zone.axes,
    x,
    z: -n,
    yaw: (h * Math.PI) / 180,
    pitch: (-t * Math.PI) / 180,
    level: foot.level,
    support: 'terrain/' + entry.terrain,
  };
}

function monitor(entry) {
  if (entry) localStorage.setItem('yaroslavl-walk:strelka', JSON.stringify(entry));
  const gl = globalThis.WebGL2RenderingContext.prototype,
    locate = gl.getUniformLocation,
    scalar = gl.uniform1f,
    vector = gl.uniform3fv;
  const times = new WeakSet(),
    eyes = new WeakSet();
  gl.getUniformLocation = function (program, key) {
    const loc = locate.call(this, program, key);
    if (loc && (key === 'time' || key === 'clockTime')) times.add(loc);
    if (key === 'eye' && loc && (this.canvas.id === 'city-map' || locate.call(this, program, 'clip')))
      eyes.add(loc);
    return loc;
  };
  // Only freeze the shader's wind and water phase. Leave resource and
  // requestAnimationFrame clocks intact to allow the real LOD to settle.
  gl.uniform1f = function (loc, t) {
    return scalar.call(this, loc, times.has(loc) ? 0 : t);
  };
  gl.uniform3fv = function (loc, value, ...args) {
    if (eyes.has(loc)) globalThis.seenEye = Array.from(value);
    return vector.call(this, loc, value, ...args);
  };
}

// Read the displayed colour values of three transects, rather than a palette
// or source texture. The slope along the sampling strip follows K1–K2.
async function monochrome(data) {
  const bitmap = await globalThis.createImageBitmap(
    new Blob([Uint8Array.fromBase64(data)], { type: 'image/png' })
  );
  const ctx = new globalThis.OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d');
  ctx.drawImage(bitmap, 0, 0);
  const { width, height } = bitmap;
  bitmap.close();
  const { data: rgb } = ctx.getImageData(0, 0, width, height);
  function mean(start, end) {
    let n = 0,
      s = 0;
    for (let i = 260; i < 875; i++)
      for (let d = start; d <= end; d++) {
        const y = Math.round(320 + (i - 260) * 0.025 + d);
        const k = 4 * (Math.floor((i * width) / 1280) + width * Math.floor((y * height) / 720));
        s += 0.2126 * rgb[k] + 0.7152 * rgb[k + 1] + 0.0722 * rgb[k + 2];
        n++;
      }
    return Math.round((s / n) * 10) / 10;
  }
  return { water: mean(-36, -20), wet: mean(-1, 1), sand: mean(32, 61) };
}

async function shot(
  browser,
  origin,
  { tag, key, path, year = 1911, entry, view, dates = String(year), reference }
) {
  const walk = path.startsWith('/yaroslavl-walk'),
    kind = walk ? 'walk' : 'atlas';
  const page = await browser.newPage({
    viewport: { width: 1280, height: walk ? 720 : 784 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    locale: 'ru-RU',
  });
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('response', (resp) => {
    if (resp.status() >= 400) errors.push([resp.url(), resp.status()]);
  });
  page.setDefaultTimeout(90000);
  const label = key + '-' + kind + '-' + tag;
  const file = label + '.png';
  try {
    await page.addInitScript(monitor, entry ?? null);
    await page.goto(origin + path, { waitUntil: 'domcontentloaded' });
    if (walk) {
      await page.waitForSelector('body[data-mode="ready"]');
      await page.waitForSelector('#quality[aria-busy=false][aria-pressed=' + String(key === 'ultra') + ']', {
        state: 'attached',
      });
      assert.equal(await page.textContent('.year'), String(year));
    } else {
      await page.waitForSelector('#city[aria-busy=false] #city-map[data-dates="' + dates + '"]');
    }
    await page.waitForLoadState('networkidle');
    if (!walk)
      await page.waitForFunction(
        () =>
          performance.now() -
            Math.max(...performance.getEntriesByType('resource').map((e) => e.responseEnd)) >
          1800
      );
    const canvas = page.locator(walk ? '#view' : '#city-map');
    const actual = walk ? null : await canvas.getAttribute('data-view');
    if (!walk && actual !== reference && tag === 'before' && view) return { relocated: actual };
    if (!walk) assert.equal(actual, reference, label);
    const eye = await page.evaluate(() => globalThis.seenEye);
    if (view) {
      assert(Math.abs(eye[0] - view[0]) < 0.003, label);
      assert(Math.abs((walk ? -eye[2] : eye[1]) - view[1]) < 0.003, label);
      if (entry) assert(Math.abs(eye[1] - entry.level - 1.7) < 0.003, label);
    }
    const clip = await canvas.boundingBox();
    assert(clip && clip.width === 1280 && clip.height === 720, JSON.stringify(clip));
    // Suppress menus in the capture only. Do not resize the canvas or
    // change the field of view or the attributes of any controls.
    await canvas.evaluate((el) => {
      // Page CSP rejects inline style tags. Set a single property on
      // sibling layers, retaining the cartographic attribution.
      for (let target = el; target && target !== el.ownerDocument.body; target = target.parentElement)
        for (const layer of target.parentElement.children)
          if (layer !== target && !layer.matches('#city-legend') && !layer.querySelector('#city-legend'))
            layer.style.setProperty('visibility', 'hidden', 'important');
    });
    assert.deepEqual(await canvas.boundingBox(), clip);
    const options = { clip };
    let image = await page.screenshot(options);
    let unchanged = 0;
    for (let i = 0; i < 12 && unchanged < 2; i++) {
      await page.evaluate(async () => {
        for (let j = 0; j < 6; j++) await new Promise(globalThis.requestAnimationFrame);
      });
      const next = await page.screenshot(options);
      unchanged = next.equals(image) ? unchanged + 1 : 0;
      image = next;
    }
    assert.equal(unchanged, 2, label + ' did not settle');
    assert(image.length > 20000, label + ' empty frame');
    assert.deepEqual(errors, []);
    const greys =
      key === 'Z01' && tag === 'after'
        ? await page.evaluate(monochrome, image.toString('base64'))
        : undefined;
    await writeFile(resolve(save, file), image, { flag: 'wx' });
    const record = { key, kind, tag, path, entry, eye, view: actual, greys, file, sha256: sha(image) };
    console.log(file, view ?? actual, greys ?? '');
    files.push(record);
    return record;
  } finally {
    await page.close();
  }
}

const fallback = [],
  exceptions = [];
const builds = {};
async function capture(browser, tag, root) {
  const before = tag === 'before';
  const w = await object(root, 'public/yaroslavl-walk/manifest.json'),
    c = await object(root, 'public/yaroslavl/manifest.json');
  builds[tag] = {
    walk: w.files['walk.js'],
    atlas: c.files['atlas.js'],
    district: w.files['district.bin.gz'],
  };
  const { startLocalStudio } = await import(pathToFileURL(resolve(root, 'scripts/studio-fixture.mjs')));
  const server = await startLocalStudio();
  const take = (args) => shot(browser, server.origin, { tag, ...args });
  try {
    for (const sight of interests) {
      const { zone: key, view } = sight;
      if (!requested(key)) continue;
      if (before) {
        const entry = await saved(root, 1911, view);
        if (entry) await take({ key, entry, view, path: '/yaroslavl-walk?quality=standard' });
        else
          exceptions.push({
            key,
            kind: 'walk',
            reason: 'В исходной прогулке точка за границей участка или у неё нет свободной опоры.',
          });
      } else await take({ key, view, path: route(sight) });
      const reference = camera(view);
      const record = await take({ key, view, path: pagePath(reference, 'year=1911'), reference });
      if (record.relocated) {
        assert(before);
        exceptions.push({
          key,
          kind: 'atlas',
          reason: 'Исходный атлас перенёс камеру. Для сравнения снят общий вид.',
          actual: record.relocated,
        });
        fallback.push(key);
      }
      if (fallback.includes(key)) {
        const overhead = [view[0], view[1], 167, view[2], 72, 0].join(',');
        await take({ key: key + '-map', path: pagePath(overhead, 'year=1911'), reference: overhead });
      }
    }
    for (const year of years) {
      const key = String(year),
        view = centre.view;
      if (!requested(key)) continue;
      const entry = await saved(root, year, view);
      assert(entry, key);
      const reference = camera(view);
      await take({ key, year, entry, path: '/yaroslavl-walk?quality=standard', view });
      await take({ key, year, path: pagePath(reference, 'year=' + key), view, reference });
    }
    for (const [key, reference, params] of controls)
      if (requested(key))
        await take({
          key,
          reference,
          path: pagePath(reference, params),
          dates: key === 'curtain' ? '1911,2026' : '1911',
        });
    if (requested('ultra'))
      await take({ key: 'ultra', view: centre.view, path: '/yaroslavl-walk?quality=ultra#sobornaya-1911' });
  } finally {
    await server.close();
  }
}

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
const report = { browser: browser.version(), builds, exceptions, files, complete: false };
try {
  await capture(browser, 'before', resolve(old));
  await capture(browser, 'after', base);
  for (const entry of files.filter((r) => r.tag === 'after')) {
    if (entry.greys) {
      const { wet, water, sand } = entry.greys;
      assert(wet + 3 < water && water + 30 < sand, entry.file + ' ' + JSON.stringify(entry.greys));
    }
    if (years.includes(Number(entry.key))) {
      const original = files.find((r) => r.key === entry.key && r.kind === entry.kind && r.tag === 'before');
      assert.deepEqual(entry.eye, original.eye, entry.file);
      assert.equal(entry.sha256, original.sha256, entry.file);
    }
  }
  for (const { zone } of interests.filter((i) => requested(i.zone))) {
    const pair = files.filter((r) => r.key === zone && r.tag === 'after');
    assert.equal(pair.length, 2);
    assert(Math.abs(pair[0].eye[1] + 0.02 - pair[1].eye[2]) < 0.003, zone + ' level');
  }
  report.complete = true;
} finally {
  await browser.close();
  await writeFile(resolve(save, 'views.json'), JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
}
