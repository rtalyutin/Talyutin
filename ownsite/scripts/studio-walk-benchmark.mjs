// Run each version from its own checkout and SQLite in memory. An untrusted
// checkout must never be passed here: its normal site entry point is executed.
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { cpus } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { checkpoint, instrument, sweep, summary } from './studio-walk-probe.mjs';

const [previous, output] = process.argv.slice(2);
assert.ok(previous && output, 'npm run walk:bench -- /path/to/old/ownsite /path/to/new-results.json');
const current = resolve(import.meta.dirname, '..');
const roots = { before: resolve(previous), after: current };
assert.notEqual(roots.before, roots.after);
const viewport = { width: 1280, height: 720 };
const pose = { year: 1911, x: 775, z: 371, yaw: (-32 * Math.PI) / 180, pitch: (7 * Math.PI) / 180 };
const warmup = 20;
const frames = 200;
const schedule = ['before', 'after', 'after', 'before', 'before', 'after'];

async function run(label) {
  const root = roots[label];
  const { saved, release, meshBytes } = await checkpoint(root, pose);
  const { startLocalStudio } = await import(pathToFileURL(resolve(root, 'scripts/studio-fixture.mjs')));
  const server = await startLocalStudio({});
  let browser;
  try {
    browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
    const page = await browser.newPage({
      viewport,
      deviceScaleFactor: 1,
      locale: 'ru-RU',
      reducedMotion: 'reduce',
    });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    await page.addInitScript(instrument, { saved });
    await page.goto(server.origin + '/yaroslavl-walk');
    await page.waitForSelector('body[data-mode=ready],body[data-mode=error]', { timeout: 65000 });
    assert.equal(await page.getAttribute('body', 'data-mode'), 'ready', await page.textContent('#reason'));
    const cold = await page.evaluate(() => {
      const gl = document.getElementById('view').getContext('webgl2');
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      return {
        readyMS: performance.now(),
        transfer: [
          ...performance.getEntriesByType('resource'),
          ...performance.getEntriesByType('navigation'),
        ].reduce((n, r) => n + r.transferSize, 0),
        eye: window.frameSample.eye,
        renderer: ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
      };
    });
    assert.match(cold.renderer, /SwiftShader/i);
    assert.ok(Math.hypot(cold.eye[0] - pose.x, cold.eye[2] - pose.z) < 0.001);
    assert.ok(Math.abs(cold.eye[1] - saved.level - 1.7) < 0.001);
    const cdp = await page.context().newCDPSession(page);
    const system = await browser.newBrowserCDPSession();
    await cdp.send('Performance.enable');
    const usage = async () => {
      const { metrics } = await cdp.send('Performance.getMetrics');
      const { processInfo } = await system.send('SystemInfo.getProcessInfo');
      return {
        ...Object.fromEntries(metrics.map((m) => [m.name, m.value])),
        browserCPU: processInfo.reduce((sum, p) => sum + p.cpuTime, 0),
      };
    };
    await page.click('#begin');
    await page.waitForSelector('body[data-mode=walking]');
    await page.mouse.move(640, 360);
    await page.mouse.down();
    const start = await usage();
    const rows = await page.evaluate(sweep, warmup + frames + 1);
    const end = await usage();
    await page.mouse.up();
    assert.deepEqual(errors, []);
    const motion = rows.slice(warmup);
    assert.ok(motion.every((f) => f.width === 512 && f.height === 288 && f.draws > 0));
    assert.ok(new Set(motion.map((f) => f.heading)).size > 40);
    // Sample retained JS only after timing the sweep. The ArrayBuffer uploaded
    // to WebGL is measured separately and is not part of this heap metric.
    await cdp.send('HeapProfiler.collectGarbage');
    const retained = await usage();
    const statistics = {
      ...summary(motion, frames),
      meshBytes,
      heapBytes: end.JSHeapUsedSize,
      retainedBytes: retained.JSHeapUsedSize,
      taskSeconds: end.TaskDuration - start.TaskDuration,
      cpuSeconds: end.browserCPU - start.browserCPU,
    };
    console.log(label, JSON.stringify({ ...cold, ...statistics }));
    return { label, release, browser: browser.version(), cold, statistics, rows };
  } finally {
    await browser?.close();
    await server.close();
  }
}
const results = [];
for (const label of schedule) {
  const result = await run(label);
  if (results.length) {
    assert.equal(result.browser, results[0].browser);
    assert.equal(result.cold.renderer, results[0].cold.renderer);
    const angles = (run) => run.rows.map((frame) => frame.heading);
    assert.deepEqual(angles(result), angles(results[0]));
  }
  results.push(result);
}
const machine = { cpu: cpus()[0]?.model, os: process.platform, arch: process.arch, node: process.version };
await writeFile(
  output,
  JSON.stringify({ machine, viewport, pose, warmup, frames, results }, null, 2) + '\n',
  { flag: 'wx' }
);
