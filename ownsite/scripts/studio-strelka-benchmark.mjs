// Pass only a trusted checkout: each sample starts the regular local site
// entry point of that revision, with its own in-memory store and browser.
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { cpus } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { checkpoint, instrument, percentile, summary, sweep } from './studio-walk-probe.mjs';
import { stop } from '../yaroslavl-walk/src/strelka/plan.ts';

const [previous, output, mode, ...extra] = process.argv.slice(2);
const startupOnly = mode === '--startup';
assert.ok(
  previous && output && !extra.length && (mode === undefined || startupOnly),
  'npm run strelka:bench -- /path/to/old/ownsite /path/to/new-results.json [--startup]'
);
const roots = { before: resolve(previous), after: resolve(import.meta.dirname, '..') };
assert.notEqual(roots.before, roots.after);
const [, , east, north, heading, tilt] = stop;
function position(x, y, azimuth, slope) {
  return { year: 1911, x, z: -y, yaw: (azimuth * Math.PI) / 180, pitch: (-slope * Math.PI) / 180 };
}
const pose = position(east, north, heading, tilt);
const views = [
  { name: 'walk', pose },
  // The earlier walk stops at z=52 and z=492. Keep both camera centres
  // inside that overlap, with the bridge and sandbank in the field of view.
  { name: 'walk-bridge', pose: position(705, -57, -24, 5) },
  { name: 'walk-spit', pose: position(922, -440, 170, 2) },
];
const routes = [
  { name: 'edge', camera: '650,-250.5,60,115,3,1', count: 110 },
  { name: 'south', camera: [east, north, 60, heading, tilt, 1].join(','), count: 90 },
  { name: 'bridge', camera: '667,-27,60,64,-5,1', count: 90 },
  { name: 'spit', camera: '908,-630,60,176,3,1', count: 90 },
];
const scenarios = [
  ...routes.flatMap((route) => ['fine', 'coarse'].map((profile) => ({ ...route, profile }))),
  ...views.flatMap((view) => ['standard', 'ultra'].map((profile) => ({ ...view, profile, count: 100 }))),
];
const pairs = ['before', 'after', 'after', 'before', 'before', 'after', 'after', 'before', 'before', 'after'];
// A motion run yields hundreds of intervals but only five cold starts per build.
// Repeat just the launch, balancing which build goes first in every pair.
const order = startupOnly ? [...pairs, ...pairs.toReversed()] : pairs;
const motion = { width: 1280, height: 720 };

// Four short steps per sample. Releasing input before the next animation
// prevents slow frames advancing further than fast frames.
async function traverse(count) {
  const frames = window.frameSample.frames,
    rows = [];
  for (let i = 0; i < count; i++) {
    const start = performance.now(),
      n = frames.length;
    for (let k = 0; k < 4; k++) {
      const input = { key: 'w', code: 'KeyW', bubbles: true, cancelable: true };
      const ignored = window.dispatchEvent(new KeyboardEvent('keydown', input));
      if (ignored) throw Error('Atlas rejected input at step ' + i);
      window.dispatchEvent(new KeyboardEvent('keyup', input));
      window.dispatchEvent(new Event('blur'));
    }
    const before = frames[n - 1].view;
    if (!before) throw Error('Missing initial camera');
    let cursor = n;
    for (;;) {
      // Queue the next input as soon as the engine submits a new view.
      // Waiting for the GPU before sending input would alternate walking
      // and the atlas's 145 ms idle timer on slower machines.
      while (frames[cursor]?.view === before) cursor++;
      const row = frames[cursor];
      if (row?.view) {
        if (row.year !== '1911') throw Error('Unexpected epoch');
        rows.push(row);
        break;
      }
      if (performance.now() - start > 15000) {
        const status = document.querySelector('#city-status').textContent;
        throw Error('Camera stalled ' + JSON.stringify({ i, before, status, frames: frames.slice(-3) }));
      }
      await new Promise((resolve) => setTimeout(resolve, 4));
    }
  }
  const end = performance.now() + 15000;
  while (rows.some((row) => !row.end)) {
    if (performance.now() > end) throw Error('Unfinished WebGL frame');
    await new Promise((resolve) => setTimeout(resolve, 4));
  }
  return rows.map((row) => ({ ...row, submitted: row.t, t: row.end }));
}

async function sample(root, scenario, browser, origin) {
  const { pose, profile, camera, count } = scenario;
  const atlas = !!camera,
    coarse = profile === 'coarse';
  const page = await browser.newPage({
    viewport: coarse ? { width: 390, height: 844 } : atlas ? { width: 1280, height: 784 } : motion,
    deviceScaleFactor: coarse ? 0.65 : atlas ? 0.4 : 1,
    isMobile: coarse,
    hasTouch: coarse,
    reducedMotion: 'reduce',
    locale: 'ru-RU',
  });
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  page.setDefaultTimeout(90000);
  const saved = atlas ? undefined : (await checkpoint(root, pose)).saved;
  await page.addInitScript(instrument, {
    saved,
    profile: atlas ? 'atlas' : 'walk',
    ultra: profile === 'ultra',
  });
  const url = atlas ? '/yaroslavl#year=1911&labels=0&camera=' + camera : '/yaroslavl-walk?quality=' + profile;
  await page.goto(origin + url, { waitUntil: 'domcontentloaded' });
  if (atlas) {
    await page.waitForFunction(
      () =>
        window.frameSample.frames[0]?.end &&
        document.querySelector('#city').getAttribute('aria-busy') === 'false'
    );
    await page.waitForLoadState('networkidle');
    await page.waitForFunction(() => performance.now() - window.frameSample.frames.at(-1)?.end > 900);
  } else {
    await page.waitForSelector('body[data-mode=ready]');
    await page.waitForSelector('#quality[aria-pressed=' + String(profile === 'ultra') + ']', {
      state: 'attached',
    });
  }
  if (!atlas) await page.waitForFunction(() => window.frameSample.firstFrame > 0);
  const cold = await page.evaluate((atlas) => {
    const state = window.frameSample;
    const gl = document.getElementById(atlas ? 'city-map' : 'view').getContext('webgl2');
    const renderer = gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL);
    const entries = [
      ...performance.getEntriesByType('resource'),
      ...performance.getEntriesByType('navigation'),
    ];
    return {
      renderer,
      size: [gl.drawingBufferWidth, gl.drawingBufferHeight],
      readyMS: atlas ? state.frames[0].end : state.readyMS,
      firstFrameMS: atlas ? state.frames[0].end : state.firstFrame,
      pose: atlas ? state.frames[0].view : state.eye,
      requests: entries.length,
      transfer: entries.reduce((n, r) => n + r.transferSize, 0),
    };
  }, atlas);
  assert.ok(cold.readyMS > 0 && cold.firstFrameMS > 0);
  assert.ok(cold.size.every((value) => value > 0));
  if (atlas) assert.equal(cold.pose, camera);
  else {
    assert.ok(Math.hypot(cold.pose[0] - pose.x, cold.pose[2] - pose.z) < 0.001);
    assert.ok(Math.abs(cold.pose[1] - saved.level - 1.7) < 0.001);
    cold.level = saved.level;
  }
  if (startupOnly) {
    assert.deepEqual(errors, []);
    const [width, height] = cold.size;
    return { cold, stats: { width, height }, browser: browser.version() };
  }
  let rows;
  if (atlas) {
    rows = (await page.evaluate(traverse, count)).slice(4);
  } else {
    await page.click('#begin');
    await page.waitForSelector('body[data-mode=walking]');
    await page.mouse.move(640, 360);
    await page.mouse.down();
    rows = (await page.evaluate(sweep, count + 11)).slice(10);
    await page.mouse.up();
  }
  assert.deepEqual(errors, []);
  const { width, height } = rows[0];
  assert.ok(rows.every((f) => f.width === width && f.height === height && f.draws > 0));
  const trace = rows.map((f) => (atlas ? f.view : f.heading));
  assert.ok(new Set(trace).size > 40);
  const samples = rows.slice(1);
  assert.ok(
    samples.every((row, i) => row.t > rows[i].t),
    'Non-monotone frame completion times'
  );
  // Outside the timed run, separate retained JS and backing stores from
  // transient allocations. Neither figure measures GPU texture memory.
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('HeapProfiler.collectGarbage');
  const heap = await cdp.send('Runtime.getHeapUsage');
  await cdp.detach();
  const stats = {
    ...summary(rows, atlas ? count - 5 : count),
    width,
    height,
    calls: percentile(
      samples.map((f) => f.draws),
      0.5
    ),
    instances: percentile(
      samples.map((f) => f.instances),
      0.5
    ),
    bufferBytes: Math.max(...samples.map((f) => f.peak)),
    heapBytes: Math.max(...samples.map((f) => f.heap)),
    retainedJS: heap.usedSize,
    retainedBacking: heap.backingStorageSize,
  };
  return { cold, stats, trace, rows, browser: browser.version() };
}

// Compare the same camera back to back. A slow machine can take several
// minutes to reach the next cold run if the other routes intervene.
const results = [];
for (const scenario of scenarios) {
  for (const label of order) {
    const root = roots[label];
    const { startLocalStudio } = await import(pathToFileURL(resolve(root, 'scripts/studio-fixture.mjs')));
    const server = await startLocalStudio();
    try {
      const key = scenario.name + '-' + scenario.profile;
      const browser = await chromium.launch({
        executablePath: process.env.STRELKA_CHROMIUM || undefined,
        args: [
          '--ignore-gpu-blocklist',
          '--enable-unsafe-swiftshader',
          '--use-gl=angle',
          '--use-angle=gl-egl',
          '--enable-webgl',
          '--enable-precise-memory-info',
        ],
        env: { ...process.env, EGL_PLATFORM: 'surfaceless', LIBGL_ALWAYS_SOFTWARE: '1' },
      });
      try {
        const result = await sample(root, scenario, browser, server.origin);
        const first = results.find((r) => r.key === key);
        if (first) {
          assert.deepEqual(result.trace, first.trace);
          if (scenario.pose) {
            // The elevation changes with the two versions of the terrain.
            // Compare each eye against its independently sampled ground level
            // above, and require identical world coordinates within a version.
            const eye = ({ pose: [x, h, z], level }) => [x, Math.round((h - level) * 1000), z];
            assert.deepEqual(eye(result.cold), eye(first.cold));
            const same = results.find((r) => r.key === key && r.label === label);
            if (same) assert.deepEqual(result.cold.pose, same.cold.pose);
          } else assert.deepEqual(result.cold.pose, first.cold.pose);
          assert.deepEqual(result.cold.size, first.cold.size);
          assert.equal(result.cold.renderer, first.cold.renderer);
          for (const k of ['width', 'height']) assert.equal(result.stats[k], first.stats[k]);
          assert.equal(result.browser, first.browser);
        }
        console.log(label, key, JSON.stringify({ ...result.cold, ...result.stats }));
        results.push({ label, key, ...result });
      } finally {
        await browser.close();
      }
    } finally {
      await server.close();
    }
  }
}

const machine = {
  cpu: cpus()[0]?.model,
  os: process.platform,
  arch: process.arch,
  node: process.version,
  llvmpipeThreads: process.env.LP_NUM_THREADS ?? 'default',
};
const medians = {};
for (const key of new Set(results.map((r) => r.key))) {
  medians[key] = {};
  for (const label of ['before', 'after']) {
    const series = results
      .filter((r) => r.key === key && r.label === label)
      .map(({ cold, stats }) => ({
        ...stats,
        readyMS: cold.readyMS,
        firstFrameMS: cold.firstFrameMS,
        transfer: cold.transfer,
      }));
    medians[key][label] = Object.fromEntries(
      Object.keys(series[0]).map((k) => [
        k,
        percentile(
          series.map((r) => r[k]),
          0.5
        ),
      ])
    );
  }
}
await writeFile(
  output,
  JSON.stringify({ machine, scenarios, order, startupOnly, pose, medians, results }, null, 2) + '\n',
  { flag: 'wx' }
);
console.log(JSON.stringify(medians, null, 2));
