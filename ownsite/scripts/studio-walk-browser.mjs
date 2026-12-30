import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { build } from 'esbuild';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';

const live = process.argv.includes('--public');
const shots = process.env.WALK_SCREENSHOTS === '1';
const link = 'a[href="/yaroslavl-walk"]';
const folder = live ? 'work/online' : 'work/local';

async function capture(page, name) {
  if (shots) await page.screenshot({ path: folder + '/' + name + '.png' });
}

async function ready(page, year = 1911) {
  await page.waitForSelector('body[data-mode="ready"],body[data-mode="error"]', { timeout: 65_000 });
  assert.equal(
    await page.locator('body').getAttribute('data-mode'),
    'ready',
    await page.locator('#reason').textContent()
  );
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('#begin').isEnabled(), true);
  assert.equal(await page.locator('h1').innerText(), 'Ярославль');
  assert.equal(
    await page
      .locator('.date span')
      .textContent()
      .then((s) => s.trim()),
    `${year} год`
  );
  assert.ok(
    await page.evaluate(() => document.fonts.check('16px Prata') && document.fonts.check('16px Golos'))
  );
  assert.ok(await page.locator('#view').evaluate((canvas) => !!canvas.getContext('webgl2')));
}

// Observe the real camera upload without replacing the input or the controller.
function watchCamera() {
  const state = { first: null, distance: 0, violations: [] };
  window.walkTest = state;
  document.addEventListener('securitypolicyviolation', (e) => state.violations.push(e.violatedDirective));
  const proto = WebGL2RenderingContext.prototype;
  const get = proto.getUniformLocation,
    write = proto.uniform3fv;
  const eyes = new WeakSet();
  proto.getUniformLocation = function (program, name) {
    const value = get.call(this, program, name);
    // The daylight cubemap has an offscreen probe with its own eye.
    // Only the visitor's perspective shader has a clip matrix as well.
    if (value && name === 'eye' && get.call(this, program, 'clip')) eyes.add(value);
    return value;
  };
  proto.uniform3fv = function (loc, value, ...args) {
    if (eyes.has(loc)) {
      state.first ??= [value[0], value[2]];
      state.distance = Math.hypot(value[0] - state.first[0], value[2] - state.first[1]);
    }
    return write.call(this, loc, value, ...args);
  };
}

async function setup(t) {
  const server = live ? undefined : await startLocalStudio({});
  if (server) t.after(() => server.close());
  if (shots) await mkdir(folder, { recursive: true });
  const browser = await chromium.launch({
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  });
  t.after(() => browser.close());
  return { origin: server?.origin ?? 'https://talyutin.ru', browser };
}

test(
  'historic wall light packing and the relit 1911 occlusion preserve every pixel on both sides',
  { skip: live, timeout: 100_000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage();
    const manifest = await readFile('public/yaroslavl-walk/walk.json');
    // Expose the regular renderer only in this test document. The application
    // bundle and the public site have no camera or visibility test hooks.
    const { outputFiles } = await build({
      stdin: {
        contents: `export {load,loadEpoch,openRelease} from './load.ts';
          export {webgl,openDevice} from './webgl.ts';
          export {Ground,eyeHeight} from './ground.ts';`,
        resolveDir: process.cwd() + '/yaroslavl-walk/src',
      },
      globalName: 'comparison',
      bundle: true,
      target: 'es2022',
      write: false,
      define: {
        __MANIFEST_SHA__: JSON.stringify(createHash('sha256').update(manifest).digest('hex')),
        __WEB_RELEASE__: 'true',
        httpHash: 'undefined',
      },
    });
    const html = await readFile('public/yaroslavl-walk/index.html', 'utf8');
    const district = await readFile('public/yaroslavl-walk/district.bin.gz');
    const digest = createHash('sha256').update(district).digest('hex');
    const descriptor = `<meta name="strelka-1911" content="${digest}.${district.byteLength}">`;
    assert.ok(html.includes(descriptor), 'Missing or stale 1911 district descriptor');
    await page.route('**/compare.html', (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: '<!doctype html><title>Visibility</title>' + descriptor,
      })
    );
    await page.goto(origin + '/compare.html');
    await page.addScriptTag({ content: outputFiles[0].text });
    const results = await page.evaluate(async () => {
      const { load, loadEpoch, openRelease, webgl, openDevice, Ground, eyeHeight } = window.comparison;
      const signal = new AbortController().signal;
      const data = await load(signal, () => {});
      if (!data.scene.probe || data.images.walls || data.images.reflection)
        throw new Error('Stale lighting in 1911');
      // Keep the two-channel substrate test on a still baked edition.
      const legacy = await loadEpoch(await openRelease(signal), 1962, signal, () => {});
      if (!legacy.images.walls || !legacy.images.reflection) throw new Error('Missing 1962 lighting');
      const { scene } = data;
      const ground = new Ground(scene.heights, scene.bounds, scene.barriers);
      const poses = [
        // The lyceum cannot hide anything in the first two views. Only
        // verified masonry at the square can reduce the submission count.
        [721.78, 345.88, -20, 0.75],
        [721.78, 345.88, -47, 0],
        [650, 250.5, 115, -3],
        [695, 287, 180, 4],
        [728, 251, -160, 4],
        [749, 275, -105, 4],
        [775, 371, -32, 7],
        [735, 309, 94, 15],
        [716, 361, 45, 2],
        [787, 308, -67, 7],
        [809, 309, 14, 0],
      ].map(([x, z, yaw, pitch]) => {
        const { level } = ground.safe(x, z);
        return { x, y: level + eyeHeight, z, yaw: (yaw * Math.PI) / 180, pitch: (pitch * Math.PI) / 180 };
      });
      const canvas = document.createElement('canvas');
      canvas.width = 768;
      canvas.height = 432;
      const device = openDevice(canvas);
      const { gl } = device;
      const upload = gl.texImage2D;
      const formats = [];
      gl.texImage2D = function (...args) {
        if (args.at(-1) === legacy.images.walls) {
          formats.push(args[2]);
          // The control keeps all four channels and submits hidden draws.
          if (formats.length === 1) args[2] = args[3] = this.RGBA;
        }
        return upload.apply(this, args);
      };
      function frames(view, source = data) {
        const gpu = webgl(device, { ...source, scene: view });
        try {
          return poses.map((pose) => {
            const calls = gpu.render(pose, 0);
            gpu.finish();
            const bytes = new Uint8Array(canvas.width * canvas.height * 4);
            gl.readPixels(0, 0, canvas.width, canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
            if (gl.getError() || !bytes.some((v, i) => i % 4 === 0 && v !== bytes[0]))
              throw new Error('Empty frame');
            return { calls, bytes };
          });
        } finally {
          gpu.dispose();
        }
      }
      const full = frames({ ...scene, barriers: [] });
      const clipped = frames(scene);
      if (formats.length) throw new Error('Unexpected façade upload');
      const reference = frames(legacy.scene, legacy);
      const packed = frames(legacy.scene, legacy);
      if (formats.length !== 2 || formats[1] !== gl.RG8) throw new Error('Expected two lighting channels');
      for (const [i, row] of packed.entries()) {
        if (!row.bytes.every((v, k) => reference[i].bytes[k] === v))
          throw new Error('Lossy wall packing ' + i);
      }
      return full.map(({ calls, bytes }, i) => ({
        same: bytes.every((v, k) => clipped[i].bytes[k] === v),
        saved: calls - clipped[i].calls,
      }));
    });
    assert.ok(
      results.every((r) => r.same),
      JSON.stringify(results)
    );
    assert.ok(
      results.slice(0, 2).every((r) => r.saved > 0),
      JSON.stringify(results)
    );
    assert.ok(results.slice(-5).some((r) => r.saved > 0));
    assert.equal(results.at(-1).saved, 0);
  }
);

test(
  'a late GPU fence still delivers the requested motion before the stationary frame',
  { timeout: 95_000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.addInitScript(() => {
      const state = (window.frameTest = { block: false, waiting: 0, pixels: [] });
      const gl = WebGL2RenderingContext.prototype;
      const wait = gl.clientWaitSync,
        mark = gl.fenceSync;
      gl.clientWaitSync = function (...args) {
        if (state.block) {
          state.waiting++;
          return this.TIMEOUT_EXPIRED;
        }
        return wait.apply(this, args);
      };
      gl.fenceSync = function (...args) {
        state.pixels.push(this.drawingBufferWidth * this.drawingBufferHeight);
        return mark.apply(this, args);
      };
    });
    await page.goto(origin + '/yaroslavl-walk');
    await ready(page);
    await page.locator('#begin').click();
    const still = await page.evaluate(() => {
      const state = window.frameTest;
      state.block = true;
      return state.pixels.splice(0).at(-1);
    });
    await page.keyboard.down('l');
    await page.waitForFunction(() => window.frameTest.waiting > 1, undefined, { timeout: 10000 });
    await page.keyboard.up('l');
    // Exceed the idle threshold while the previously submitted frame is still outstanding.
    await page.waitForTimeout(770);
    await page.evaluate(() => {
      window.frameTest.block = false;
    });
    await page.waitForFunction(() => window.frameTest.pixels.length >= 2, undefined, { timeout: 15000 });
    const [first, second] = await page.evaluate(() => window.frameTest.pixels);
    assert.ok(first < still);
    assert.equal(second, first);
    await page.waitForFunction(() => window.frameTest.pixels.length >= 3, undefined, { timeout: 15000 });
    assert.equal(await page.evaluate(() => window.frameTest.pixels.at(-1)), still);
  }
);

test(
  'running by tap or Shift preserves the view and clears held keys on pause',
  { timeout: 100_000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage({
      viewport: { width: 320, height: 640 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    await page.goto(origin + '/yaroslavl-walk');
    await ready(page);
    // Advance one fixed frame per sample. Pause commits the actual camera even on slow GPUs.
    const time = new Date('2026-03-22T00:00:00Z');
    await page.clock.install({ time });
    await page.clock.pauseAt(new Date(time.getTime() + 1000));
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('yaroslavl-walk:strelka')));
    const begin = page.locator('#begin');
    await begin.tap();
    const run = page.getByRole('button', { name: 'Бег', exact: true });
    assert.ok(await run.isVisible());
    for (const id of ['#badge', '#run', '#quickMap', '#pause']) {
      const box = await page.locator(id).boundingBox();
      assert.ok(box && box.x >= 0 && box.x + box.width <= 320 && box.width >= 44 && box.height >= 44, id);
    }
    const step = async (speed) => {
      const before = await saved();
      await page.clock.fastForward(200);
      await page.keyboard.press('p');
      const after = await saved();
      assert.ok(Math.abs(Math.hypot(after.x - before.x, after.z - before.z) - speed * 0.2) < 1e-6);
      assert.deepEqual([after.yaw, after.pitch], [before.yaw, before.pitch]);
      await begin.tap();
    };
    await page.keyboard.down('ShiftLeft');
    await page.keyboard.down('ShiftRight');
    await page.keyboard.up('ShiftLeft');
    assert.equal(await run.getAttribute('aria-pressed'), 'true');
    await page.keyboard.down('w');
    await step(5);
    assert.equal(await run.getAttribute('aria-pressed'), 'false');
    await step(0);
    await page.keyboard.up('ShiftRight');
    await page.keyboard.up('w');
    await run.tap();
    const pad = await page.locator('#joystick').boundingBox();
    assert.ok(pad);
    const session = await page.context().newCDPSession(page);
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: pad.x + pad.width / 2, y: pad.y + 10 }],
    });
    await step(5);
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    assert.equal(await run.getAttribute('aria-pressed'), 'true');
    await run.tap();
    await page.keyboard.down('w');
    await page.keyboard.down('ShiftLeft');
    await page.keyboard.up('ShiftLeft');
    assert.equal(await run.getAttribute('aria-pressed'), 'false');
    await step(2.16);
    await page.keyboard.up('w');
  }
);

test('one tap opens the map after a fast touch pan', { timeout: 100_000 }, async (t) => {
  const { browser, origin } = await setup(t);
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    locale: 'ru-RU',
    reducedMotion: 'reduce',
  });
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto(origin + '/yaroslavl-walk');
  await ready(page);
  assert.ok(await page.locator('.touch-help').isVisible());

  await page.locator('#begin').tap();
  await page.waitForSelector('body[data-mode="walking"]');
  const initial = await page.locator('#needle').evaluate((node) => node.style.transform);
  // Browser-level events exercise native gesture handling and click synthesis.
  const session = await page.context().newCDPSession(page);
  for (const x of [320, 246, 140, 70]) {
    await session.send('Input.dispatchTouchEvent', {
      type: x === 320 ? 'touchStart' : 'touchMove',
      touchPoints: [{ x, y: 413 }],
    });
  }
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForFunction(
    (before) => document.querySelector('#needle').style.transform !== before,
    initial,
    { timeout: 6000 }
  );
  await page.locator('#quickMap').tap();
  await page.waitForSelector('#details[open] #district', { timeout: 6000 });

  const district = page.locator('#details');
  assert.ok(await district.evaluate((el) => el.scrollWidth <= el.clientWidth));
  await capture(page, 'mobile-map');
  await page.locator('[data-place="tikhon-house"]').tap();
  await page.waitForSelector('body[data-mode="walking"]');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('yaroslavl-walk:strelka')));
  assert.deepEqual([saved.year, saved.x, saved.z], [1911, 733, 100]);
  await capture(page, 'mobile-house');
  const finger = (type, y) =>
    session.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: type === 'touchEnd' ? [] : [{ x: 91, y }],
    });
  await finger('touchStart', 612);
  await finger('touchMove', 570);
  try {
    await page.waitForFunction(
      () => {
        const { x, z } = JSON.parse(localStorage.getItem('yaroslavl-walk:strelka'));
        return Math.hypot(x - 733, z - 100) > 0.1;
      },
      undefined,
      { timeout: 15000 }
    );
  } finally {
    await finger('touchEnd', 570);
  }
  await page.locator('#quickMap').tap();
  await page.locator('#close').tap();
  await page.waitForSelector('body[data-mode="paused"]');
  assert.ok(await page.locator('#begin').isVisible());
  const rotated = await page.locator('#needle').evaluate((node) => node.style.transform);
  await page.locator('#yearMenu').tap();
  await page.locator('[data-year="1962"]').tap();
  await page.locator('#eras').waitFor({ state: 'hidden', timeout: 45000 });
  assert.equal(await page.locator('.year').textContent(), '1962');
  assert.equal(await page.locator('#needle').evaluate((node) => node.style.transform), rotated);
  await page.locator('#begin').tap();
  await page.locator('#badge').tap();

  await page.locator('[data-year="2026"]').tap();
  await page.locator('#eras').waitFor({ state: 'hidden', timeout: 45000 });
  assert.equal(await page.locator('.year').textContent(), '2026');
  assert.equal(await page.locator('#needle').evaluate((node) => node.style.transform), rotated);
  assert.deepEqual(errors, []);
});

test(
  'the map follows the actual building phase and opens its sources in the atlas',
  { timeout: 185_000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage({ viewport: { width: 1360, height: 860 }, locale: 'ru-RU' });
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(origin + '/yaroslavl-walk');
    await ready(page);
    await page.click('#map');
    const stops = () =>
      page
        .locator('#stops button:not([data-place^="green-"])')
        .evaluateAll((nodes) => nodes.map((n) => n.dataset.place));
    assert.deepEqual(await stops(), [
      'sandbank',
      'riverside-stair',
      'volga-rail',
      'rubleny',
      'demidov-law',
      'usp-19',
      'chambers',
      'tikhon-house',
      'volga-stone',
      'pillar-1829',
      'real-school',
      'opposite-bank',
    ]);
    assert.ok(await page.locator('[data-place="green-lyceum"]').isVisible());
    assert.ok(await page.locator('[data-place="green-lookout"]').isHidden());
    const rail = page.locator('#stops a[href="/yaroslavl#object=volga-rail&year=1911"]');
    const opened = page.waitForEvent('popup');
    await rail.click();
    const atlas = await opened;
    await atlas.waitForSelector('#model[data-key="volga-rail"]');
    assert.equal(await atlas.getAttribute('#city-map', 'data-dates'), '1911');
    assert.ok(await atlas.locator('#references a[href^="https://pastvu.com/"]').count());
    await atlas.close();
    await page.bringToFront();
    await page.locator('[data-place="demidov-law"]').click();
    await page.waitForSelector('body[data-mode="walking"]');
    for (const [year, key] of [
      [1918, 'demidov-fire'],
      [1919, 'demidov-works'],
      [1925, 'demidov-remains'],
      [1929, null],
    ]) {
      await page.click('#badge');
      if (await page.isVisible('#calendar')) await page.click('#calendar');
      await page.selectOption('#century', '20');
      await page.click('[data-date="' + year + '"]');
      await page.locator('#eras').waitFor({ state: 'hidden', timeout: 45000 });
      const point = await page.evaluate(() => JSON.parse(localStorage.getItem('yaroslavl-walk:strelka')));
      assert.deepEqual([point.year, point.x, point.z], [year, 775, 371]);
      await capture(page, 'lyceum-' + year);
      await page.keyboard.press('m');
      await page.waitForSelector('#details[open] #district');
      assert.deepEqual(await stops(), [...(key ? [key] : []), 'tikhon-house', 'volga-rail']);
      assert.equal(await page.locator('[data-place="green-ruins"]').count(), year < 1929 ? 1 : 0);
      assert.ok(await page.locator('[data-place="green-lyceum"]').isHidden());
      if (key) await page.locator('[data-place="' + key + '"]').click();
    }
    assert.deepEqual(errors, []);
  }
);

test(
  'a dated garden and the square link both viewers and wait for entry before saving the eye position',
  { timeout: 125_000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      locale: 'ru-RU',
    });
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.addInitScript(watchCamera);
    await page.goto(origin + '/yaroslavl#garden=green-lookout&year=1962');
    await page.waitForSelector('#city-map[data-dates="1962"]');
    assert.match(await page.getAttribute('#city-map', 'data-gardens'), /green-lookout/);
    await page.tap('#city-places');
    const area = page.locator('[data-area="green-lookout"]');
    await area.locator('summary').tap();
    assert.equal(
      await page.locator('#city-spots').evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      true
    );
    await capture(page, 'garden-atlas-mobile');
    const go = area.locator('a[href^="/yaroslavl-walk#"]');
    assert.equal(await go.getAttribute('href'), '/yaroslavl-walk#garden=green-lookout&year=1962');
    await go.tap();
    await ready(page, 1962);
    assert.deepEqual(await page.evaluate(() => window.walkTest.first), [792, 377]);
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('yaroslavl-walk:strelka')));
    assert.equal(await saved(), null);
    await page.locator('#begin').tap();
    await page.waitForSelector('body[data-mode="walking"]');
    const { year, x, z } = await saved();
    assert.deepEqual([year, x, z], [1962, 792, 377]);
    assert.equal(new URL(page.url()).hash, '');
    await capture(page, 'garden-walk-mobile');
    await page.locator('#quickMap').tap();
    await page.waitForSelector('[data-place="green-lookout"]');
    assert.equal(await page.locator('#details').evaluate((el) => el.scrollWidth <= el.clientWidth + 1), true);
    const sources = page.locator('#stops a[href="/yaroslavl#garden=green-park&year=1962"]');
    const opened = page.waitForEvent('popup');
    await sources.tap();
    const atlas = await opened;
    await atlas.waitForSelector('#city-map[data-dates="1962"]');
    await atlas.click('#city-places');
    const parkDetails = atlas.locator('[data-area="green-park"]');
    await parkDetails.locator('summary').click();
    assert.ok(await parkDetails.locator('a[href^="https://pastvu.com/"]').count());
    await atlas.close();
    await page.bringToFront();
    await page.locator('[data-place="green-park"]').tap();
    await page.waitForSelector('body[data-mode="walking"]');
    const park = await saved();
    assert.deepEqual([park.year, park.x, park.z], [1962, 745, 317]);
    assert.deepEqual(await page.evaluate(() => window.walkTest.violations), []);
    // Keep an explicit reference through the first frame so a GC cannot
    // hide a late release. Then check for references from renderer callbacks.
    await page.addInitScript(() => {
      const gl = WebGL2RenderingContext.prototype,
        upload = gl.bufferData,
        parameter = gl.getParameter,
        extension = gl.getExtension;
      window.capabilityReads = { limit: 0, driver: 0 };
      gl.getParameter = function (key) {
        if (key === this.MAX_TEXTURE_SIZE) window.capabilityReads.limit++;
        return parameter.call(this, key);
      };
      gl.getExtension = function (key) {
        if (key === 'WEBGL_debug_renderer_info') window.capabilityReads.driver++;
        return extension.call(this, key);
      };
      gl.bufferData = function (target, bytes, ...rest) {
        // The aligned district privately replaces the six YW01 arrays. Track
        // all uploads, including indices and instances, not just the first one.
        if (
          !window.staging &&
          bytes instanceof Uint32Array &&
          target === this.ELEMENT_ARRAY_BUFFER &&
          bytes.byteLength > 8 * 1024 * 1024
        ) {
          window.staging = [];
          window.uploadedMesh = [];
        }
        if (window.staging?.length < 6 && ArrayBuffer.isView(bytes)) {
          window.staging.push(bytes.buffer);
          window.uploadedMesh.push(new WeakRef(bytes.buffer));
        }
        return upload.call(this, target, bytes, ...rest);
      };
    });
    const squareLink = origin + '/yaroslavl-walk?quality=standard#sobornaya-1911';
    await page.goto(squareLink);
    await ready(page);
    const remaining = await page.evaluate(() => {
      const size = window.staging.map((buffer) => buffer.byteLength);
      window.staging = undefined;
      return size;
    });
    assert.deepEqual(remaining, Array(6).fill(0), 'the uploaded square mesh still owns its CPU allocation');
    assert.deepEqual(await page.evaluate(() => window.capabilityReads), { limit: 1, driver: 1 });
    assert.deepEqual(await page.evaluate(() => window.walkTest.first), [721.78, 345.88]);
    assert.deepEqual(await saved(), park);
    await page.locator('#begin').tap();
    await page.waitForSelector('body[data-mode="walking"]');
    const square = await saved();
    assert.deepEqual([square.year, square.x, square.z], [1911, 721.78, 345.88]);
    assert.ok(
      await page.evaluate(() => window.uploadedMesh.every((ref) => ref instanceof WeakRef)),
      'missing YW01 upload'
    );
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('HeapProfiler.collectGarbage');
    await cdp.detach();
    assert.ok(
      await page.evaluate(() => window.uploadedMesh.every((ref) => !ref.deref())),
      'the renderer retained the YW01 buffer'
    );
    assert.equal(new URL(page.url()).hash, '');
    // The address bar now differs from the original link only by its
    // fragment. Follow it after walking elsewhere in this same tab.
    await page.locator('#quickMap').tap();
    await page.locator('[data-place="tikhon-house"]').tap();
    await page.waitForSelector('body[data-mode="walking"]');
    const house = await saved();
    assert.deepEqual([house.year, house.x, house.z], [1911, 733, 100]);
    await Promise.all([page.waitForEvent('domcontentloaded', { timeout: 15_000 }), page.goto(squareLink)]);
    await ready(page);
    assert.deepEqual(await page.evaluate(() => window.walkTest.first), [721.78, 345.88]);
    assert.deepEqual(await saved(), house);
    await page.locator('#begin').tap();
    await page.waitForSelector('body[data-mode="walking"]');
    assert.deepEqual(await saved(), square);
    assert.equal(new URL(page.url()).hash, '');
    assert.deepEqual(await page.evaluate(() => window.walkTest.violations), []);
    assert.deepEqual(errors, []);
  }
);

test(
  '1911 stops preserve direction, attribution and one confirmed visit through both links, refresh and Back',
  { skip: live, timeout: 175_000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const sites = JSON.parse(await readFile('yaroslavl-city/edition.json', 'utf8')).sites;
    for (const phone of [false, true]) {
      const context = await browser.newContext({
        viewport: phone ? { width: 390, height: 844 } : { width: 1216, height: 716 },
        hasTouch: phone,
        isMobile: phone,
        locale: 'ru-RU',
        reducedMotion: 'reduce',
      });
      const errors = [];
      context.on('page', (p) => p.on('pageerror', (e) => errors.push(e.message)));
      await context.addInitScript(watchCamera);
      await context.addInitScript(() => {
        window.visitWrites = [];
        const write = Storage.prototype.setItem;
        Storage.prototype.setItem = function (key, value) {
          if (key === 'yaroslavl-walk:strelka') window.visitWrites.push(value);
          return write.call(this, key, value);
        };
      });
      const page = await context.newPage();
      const [key, x, y, heading, tilt, ref] = phone
        ? [
            'sandbank',
            961,
            -640,
            79.8,
            11.02,
            'https://commons.wikimedia.org/wiki/File:Yaroslavl_(Razdornov)_1911.jpg',
          ]
        : ['tikhon-house', 733, -100, -105.41, -16, 'https://www.yararchive.ru/publications/details/430/'];
      const suffix = key + '&year=1911&look=' + heading + ',' + tilt;
      const target = '/yaroslavl-walk#strelka=' + suffix;
      const pick = async (locator) => {
        if (phone) await locator.tap();
        else {
          await locator.focus();
          await locator.press('Enter');
        }
      };
      const saved = () => page.evaluate(() => localStorage.getItem('yaroslavl-walk:strelka'));
      await page.goto(origin + target.replace('#', '?quality=standard#'));
      await ready(page);
      assert.equal(await saved(), null);
      await pick(page.locator('#begin'));
      await page.waitForSelector('body[data-mode="walking"]');
      if (phone) await page.tap('#quickMap');
      else await page.keyboard.press('m');
      await page.waitForSelector('#details[open] #district');
      const entry = await saved(),
        first = JSON.parse(entry);
      assert.deepEqual([first.year, first.x, first.z], [1911, x, -y]);
      assert.deepEqual(await page.evaluate(() => window.visitWrites), [entry]);
      const toCity = page.locator('#stops [data-place="' + key + '"] + a');
      assert.equal(
        await toCity.getAttribute('href'),
        '/yaroslavl#' + (phone ? 'strelka' : 'object') + '=' + suffix
      );
      const opened = page.waitForEvent('popup');
      await pick(toCity);
      const atlas = await opened;
      const root = phone
        ? '#city-spots[open] [data-strelka="sandbank"] details[open]'
        : '#story[open] #strelka-reading';
      async function checkReading() {
        await atlas.waitForSelector('#city-map[data-dates="1911"]', { timeout: 45_000 });
        await atlas.waitForSelector(root);
        assert.equal(
          await atlas.getAttribute('#city-map', 'data-view'),
          [x, y, 60, heading, tilt, 1].join(',')
        );
        assert.equal(
          await atlas.getAttribute('#city-map', 'data-selected'),
          String(phone ? 0 : sites[key].row)
        );
        if (!phone) await atlas.waitForSelector('#model[data-key="tikhon-house"]');
        const read = atlas.locator(root);
        const url = read.locator('a[href="' + ref + '"]');
        assert.equal(await url.count(), 1);
        assert.match(await url.textContent(), phone ? /Разроднов/ : /Ф\. 509\. Оп\. 1\. Д\. 3383/);
        assert.equal(await url.getAttribute('rel'), 'noopener noreferrer');
        assert.equal(await read.locator('.summer-return').getAttribute('href'), target);
        assert.equal(await read.evaluate((e) => e.scrollWidth <= e.clientWidth + 1), true);
        assert.equal(await saved(), entry);
      }
      await checkReading();
      await atlas.reload();
      await checkReading();
      await pick(atlas.locator(root + ' .summer-return'));
      await ready(atlas);
      assert.deepEqual(await atlas.evaluate(() => window.walkTest.first), [x, -y]);
      assert.deepEqual(await atlas.evaluate(() => window.visitWrites), []);
      assert.equal(await saved(), entry);
      await atlas.goBack();
      await checkReading();
      await pick(atlas.locator(root + ' .summer-return'));
      await ready(atlas);
      await pick(atlas.locator('#begin'));
      await atlas.waitForSelector('body[data-mode="walking"]');
      assert.equal(await saved(), entry);
      assert.deepEqual(await atlas.evaluate(() => window.visitWrites), []);
      assert.deepEqual(await atlas.evaluate(() => window.walkTest.violations), []);
      assert.deepEqual(errors, []);
      await context.close();
    }
  }
);

test(
  'the studio and atlas open a playable walk without preloading the scene',
  { timeout: 180_000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      locale: 'ru-RU',
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const errors = [],
      assets = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('response', (response) => {
      if (new URL(response.url()).pathname.startsWith('/yaroslavl-walk') && response.status() >= 400)
        errors.push(response.url());
    });
    await context.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) {
        if (page.url().startsWith(origin + '/yaroslavl-walk')) errors.push(url.origin);
        return route.abort('blockedbyclient');
      }
      // Keep public smoke tests out of real visitor analytics.
      if (url.pathname === '/metrika.js')
        return route.fulfill({ status: 200, body: '', contentType: 'text/javascript' });
      if (url.pathname.startsWith('/studio/counter'))
        return route.fulfill({ status: 200, body: '', contentType: 'text/html' });
      if (url.pathname.startsWith('/yaroslavl-walk/')) assets.push(url);
      return route.continue();
    });
    await page.addInitScript(watchCamera);
    // Check exactly the selected edition, including the garden and street furniture layers.
    const { calendar } = JSON.parse(await readFile('public/yaroslavl-walk/walk.json', 'utf8'));
    const expectedLayers = (year) => {
      const { plan, ground, maps, layers } = calendar[year];
      return [plan, ground, 'cal-leaves.bin.gz', ...maps, ...layers].sort();
    };
    for (const entry of ['/', '/yaroslavl']) {
      const home = entry === '/';
      assets.length = 0;
      await page.goto(origin + entry);
      if (!home) {
        await page.waitForSelector('#city-map[data-dates]');
        await page.click('#city-guide');
      }
      const target = page.locator(home ? link : '#city-help ' + link);
      assert.equal(await target.count(), 1);
      assert.match(await target.innerText(), /1010–2026.*312 дат/);
      await target.scrollIntoViewIfNeeded();
      if (home) await page.locator('#research').evaluate((node) => node.scrollIntoView());
      else await target.locator('img').evaluate((image) => image.decode());
      await capture(page, home ? 'home' : 'atlas');
      assert.ok(assets.every((url) => url.pathname === '/yaroslavl-walk/preview.webp'));
      if (home) {
        await target.focus();
        await page.keyboard.press('Enter');
      } else await target.click();
      await page.waitForURL(origin + '/yaroslavl-walk');
      // Both links share an origin. The second visit must resume the last saved calendar date.
      await ready(page, home ? 1911 : 1010);
      const resources = assets.filter((url) => url.pathname !== '/yaroslavl-walk/preview.webp');
      assert.ok(
        resources.every((url) => !/(1962|2026)-/.test(url.pathname)),
        'An unselected epoch was loaded'
      );
      assert.ok(resources.every((url) => /^[0-9a-f]{16}$/.test(url.searchParams.get('v'))));
      const scene = home ? ['mesh.bin.gz', 'scene.json'] : expectedLayers(1010);
      assert.equal(resources.filter((url) => url.pathname.endsWith('/district.bin.gz')).length, home ? 1 : 0);
      if (home)
        assert(!resources.some((url) => /\/(?:walls|reflection|landlight)\.webp$/.test(url.pathname)));
      const chosen = resources.filter((url) => /\/(?:cal-|mesh\.bin|scene\.json)/.test(url.pathname));
      assert.deepEqual(chosen.map((url) => url.pathname.split('/').pop()).sort(), [...scene].sort());
      for (const name of [
        ...scene,
        'walk.json',
        'walk.js',
        'style.css',
        'GolosText.ttf',
        'Prata-Regular.ttf',
      ]) {
        assert.equal(resources.filter((url) => url.pathname === '/yaroslavl-walk/' + name).length, 1, name);
      }
      assert.deepEqual(await page.evaluate(() => window.walkTest.violations), []);
      if (!home) {
        await page.locator('#about').click();
        await page.waitForSelector('#details[open] #history');
        await page.keyboard.press('Escape');
        await page.locator('.brand').click();
        await page.waitForURL((url) => url.origin === origin && url.pathname === '/yaroslavl');
        await page.waitForSelector('#city-map[data-dates]');
        continue;
      }
      await capture(page, 'ready');
      await page.locator('#begin').click();
      await page.keyboard.down('w');
      try {
        await page.waitForFunction(() => window.walkTest.distance > 1, undefined, { timeout: 18_000 });
      } finally {
        await page.keyboard.up('w');
      }
      await capture(page, 'walking');
      await page.keyboard.press('m');
      await page.waitForSelector('#details[open] #district');
      await capture(page, 'map');
      await page.keyboard.press('Escape');
      await page.waitForSelector('body[data-mode="paused"]');
      assert.match(await page.locator('#begin').innerText(), /Продолжить/);
      assert.deepEqual(await page.evaluate(() => window.walkTest.violations), []);
      const walked = await page.evaluate(() => window.walkTest.distance.toFixed(2));
      await page.locator('#begin').click();
      const checkpoint = () =>
        page.evaluate(() => JSON.parse(localStorage.getItem('yaroslavl-walk:strelka')));
      const previous = await checkpoint();
      await page.locator('#badge').click();
      await capture(page, 'years');
      for (const year of [1962, 2026, 1911]) {
        if (year === 1962) await page.locator('[data-year="1962"]').click();
        else await page.keyboard.press(year === 2026 ? '3' : '1');
        await page.locator('#eras').waitFor({ state: 'hidden', timeout: 60000 });
        assert.equal(await page.locator('.year').textContent(), String(year));
        assert.equal(await page.evaluate(() => document.activeElement?.id), 'view');
        const point = await checkpoint();
        for (const key of ['x', 'z', 'yaw', 'pitch']) assert.equal(previous[key], point[key], key);
        assert.equal(point.year, year);
        assert.deepEqual(await page.evaluate(() => window.walkTest.violations), []);
        await capture(page, 'year-' + year);
        if (year === 2026) {
          const selected = assets.filter((url) => /(1962|2026)-/.test(url.pathname));
          assert.equal(selected.length, 12);
          assert.equal(new Set(selected.map((url) => url.pathname)).size, 12);
          assert.ok(selected.every((url) => /^[0-9a-f]{16}$/.test(url.searchParams.get('v'))));
          await page.reload();
          await ready(page, 2026);
          assert.match(await page.locator('#begin').innerText(), /Продолжить/);
          assert.deepEqual(await checkpoint(), point);
          await page.locator('#begin').click();
        }
      }
      await page.click('#badge');
      await page.click('#calendar');
      assert.equal(await page.locator('.calendar-year').count(), 312);
      await page.selectOption('#century', '21');
      await capture(page, 'calendar');
      await page.click('[data-date="2006"]');
      await page.locator('#eras').waitFor({ state: 'hidden', timeout: 60000 });
      assert.equal((await checkpoint()).year, 2006);
      assert.equal(await page.locator('#landmark').textContent(), 'Стройплощадка');
      const layers = assets.filter((url) => url.pathname.includes('/cal-'));
      assert.deepEqual(layers.map((url) => url.pathname.split('/').pop()).sort(), expectedLayers(2006));
      assert.equal(new Set(layers.map((url) => url.pathname)).size, layers.length);
      assert.ok(layers.every((url) => /^[0-9a-f]{16}$/.test(url.searchParams.get('v'))));
      assert.ok(layers.some((url) => url.pathname.endsWith('/cal-plan-1984.json.gz')));
      assert.ok(layers.every((url) => !url.pathname.includes('cal-model-usp')));
      const site = await checkpoint();
      await page.reload();
      await ready(page, 2006);
      assert.deepEqual(await checkpoint(), site);
      await page.click('#begin');
      await page.click('#badge');
      assert.equal(await page.evaluate(() => document.activeElement?.textContent), '2006');
      await page.keyboard.press('Home');
      await page.keyboard.press('Enter');
      await page.locator('#eras').waitFor({ state: 'hidden', timeout: 60000 });
      assert.equal((await checkpoint()).year, 1010);
      assert.deepEqual(await page.evaluate(() => window.walkTest.violations), []);
      console.log(
        'Walk confirmed on',
        origin,
        '·',
        walked,
        'm · 1911 → 1962 → 2026 → reload → 1911 → 2006 → reload → 1010'
      );
    }
    assert.deepEqual(errors, []);
  }
);

test(
  'launch failures survive navigation to the independent checker',
  { skip: live, timeout: 90000 },
  async (t) => {
    const { origin, browser } = await setup(t);
    for (const [route, client, asset, reason] of [
      ['yaroslavl', 'atlas.js', 'city3d-forms.bin', '#city-message'],
      ['yaroslavl-walk', 'walk.js', 'walk.json', '#reason'],
    ]) {
      const url = origin + '/' + route;
      // Isolate each injected response from in-flight requests and routing
      // teardown on the previous document, including its WebGL context.
      const open = () => browser.newPage({ viewport: { width: 360, height: 740 } });
      for (const status of [404, 410]) {
        const page = await open();
        await page.route('**/' + client + '?*', (r) => r.fulfill({ status, body: 'Unavailable' }));
        await page.goto(url, { waitUntil: 'domcontentloaded' });
        await page.locator('#launch-help[data-problem="SCRIPT_ERROR"] a').click();
        // Navigation can commit before check.js has decoded the incident.
        const message = page.locator('#incident');
        await message.waitFor({ state: 'visible' });
        assert.match(await message.innerText(), /SCRIPT_ERROR/);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        await page.close();
      }
      for (const [status, code] of [
        [404, 'HTTP_404'],
        [410, 'HTTP_410'],
        [503, 'HTTP_OTHER'],
        [200, 'MIME'],
      ]) {
        const page = await open();
        const help = page.locator('#launch-help a');
        await page.route('**/' + asset + '?*', (r) =>
          r.fulfill({ status, contentType: 'text/html', body: '<p>Wrong file</p>' })
        );
        await page.goto(url, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(
          ([selector, code]) => document.querySelector(selector).textContent.includes(code),
          [reason, code],
          { timeout: 8000 }
        );
        const incident = JSON.parse(decodeURIComponent((await help.getAttribute('href')).split('#')[1]));
        assert.equal(incident.asset, asset);
        assert.equal(incident.status, status);
        if (status === 410)
          assert.equal(
            await page.locator(route === 'yaroslavl' ? '#city-retry' : '#retry').textContent(),
            'Обновить страницу'
          );
        await page.close();
      }
      const page = await open();
      const help = page.locator('#launch-help a');
      await page.route(
        '**/' + asset + '?*',
        async (r) => {
          const original = await r.fetch();
          const bytes = await original.body();
          bytes[0] ^= 1;
          await r.fulfill({ response: original, body: bytes });
        },
        { times: 1 }
      );
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(
        (selector) => document.querySelector(selector).textContent.includes('HASH'),
        reason,
        { timeout: 10000 }
      );
      await help.click();
      await page.click('#go');
      await page.waitForSelector('#export');
      assert.match(await page.inputValue('#out'), /"code":"HASH"/);
      await page.close();
    }
  }
);

test(
  'checker is opt-in and checks the generated pair, with cancellation',
  { skip: live, timeout: 60000 },
  async (t) => {
    const { origin, browser } = await setup(t);
    const page = await browser.newPage({ viewport: { width: 375, height: 720 } });
    const calls = [];
    page.on('request', (req) => calls.push(req));
    await page.goto(origin + '/yaroslavl-check');
    await page.click('#go');
    await page.waitForSelector('#export');
    assert.ok(calls.every((r) => r.url().startsWith(origin + '/yaroslavl-check')));
    assert.match(await page.inputValue('#out'), /OK .*SHA256/);
    await page.click('#net');
    await page.waitForSelector('#export');
    assert.match(await page.inputValue('#out'), /OK .*PAIR/);
    const shared = calls.filter((r) => new URL(r.url()).pathname === '/yaroslavl-walk/district.bin.gz');
    assert.equal(shared.length, 1);
    assert.ok(calls.every((r) => r.method() === 'GET' && r.url().startsWith(origin + '/yaroslavl')));
    await page.route('**/yaroslavl', () => {}, { times: 1 });
    await page.click('#net');
    await page.click('#cancel');
    await page.waitForSelector('#export', { timeout: 5000 });
    assert.match(await page.inputValue('#out'), /CANCEL/);
    await page.close();
  }
);

test(
  'capability failures identify the missing feature before downloading scene data',
  { skip: live, timeout: 60000 },
  async (t) => {
    const { origin, browser } = await setup(t);
    for (const [code, override] of [
      [
        'WEBGL2',
        () => {
          HTMLCanvasElement.prototype.getContext = () => null;
        },
      ],
      [
        'TEXTURE_LIMIT',
        () => {
          WebGL2RenderingContext.prototype.getParameter = () => 2048;
        },
      ],
      [
        'CRYPTO',
        () => {
          Object.defineProperty(crypto, 'subtle', { value: undefined });
        },
      ],
      [
        'GZIP_API',
        () => {
          window.DecompressionStream = undefined;
        },
      ],
      [
        'IMAGE_API',
        () => {
          window.createImageBitmap = undefined;
        },
      ],
      [
        'ABORT_ANY',
        () => {
          AbortSignal.any = undefined;
        },
      ],
    ]) {
      const page = await browser.newPage();
      const assets = [];
      page.on('request', (req) => {
        if (/walk\.json|\.bin\?/.test(req.url())) assets.push(req.url());
      });
      await page.addInitScript(override);
      for (const path of code === 'ABORT_ANY' ? ['/yaroslavl-walk'] : ['/yaroslavl', '/yaroslavl-walk']) {
        await page.goto(origin + path);
        const selector = path === '/yaroslavl' ? '#city-message' : '#reason';
        await page.waitForFunction(
          ([selector, code]) => document.querySelector(selector).textContent.includes(code),
          [selector, code],
          { timeout: 5000 }
        );
        assert.ok(await page.locator('#launch-help a').isVisible());
      }
      assert.deepEqual(assets, []);
      await page.close();
    }
  }
);

test(
  'the first standard 1911 frame waits for the marker before checking for errors',
  { skip: live, timeout: 85000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage({ viewport: { width: 640, height: 360 }, reducedMotion: 'reduce' });
    await page.addInitScript(() => {
      const api = WebGL2RenderingContext.prototype,
        mark = api.fenceSync,
        wait = api.clientWaitSync,
        check = api.getError;
      const state = (window.launchFrame = { polls: 0, early: 0, checked: 0, release: false });
      let first,
        done = false;
      api.fenceSync = function (...args) {
        const sync = mark.apply(this, args);
        first ??= sync;
        return sync;
      };
      api.clientWaitSync = function (sync, ...args) {
        if (sync === first && !state.release) {
          state.polls++;
          return this.TIMEOUT_EXPIRED;
        }
        const status = wait.call(this, sync, ...args);
        if (sync === first) done = status === this.ALREADY_SIGNALED || status === this.CONDITION_SATISFIED;
        return status;
      };
      api.getError = function () {
        if (first) {
          if (done) state.checked++;
          else state.early++;
        }
        return check.call(this);
      };
    });
    await page.goto(origin + '/yaroslavl-walk?quality=standard#sobornaya-1911');
    await page.waitForFunction(() => window.launchFrame.polls >= 2, undefined, { timeout: 55000 });
    assert.equal(await page.locator('body').getAttribute('data-mode'), 'loading');
    assert.equal(
      await page.evaluate(() => window.launchFrame.early),
      0,
      'No blocking read before the first frame'
    );
    await page.evaluate(() => {
      window.launchFrame.release = true;
    });
    await ready(page);
    assert.equal(await page.evaluate(() => window.launchFrame.checked), 1);
  }
);

test(
  'the first 1911 frame overlaps optional downloads, releases a failed visit and accepts cancellation',
  { skip: live, timeout: 125000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage({ viewport: { width: 640, height: 360 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.addInitScript(() => {
      const state = (window.firstFrame = {
        fence: 'hold',
        waiting: false,
        uploaded: 0,
        frames: 0,
        requests: [],
        decoded: 0,
        closed: 0,
        aborted: 0,
      });
      const gl = WebGL2RenderingContext.prototype,
        wait = gl.clientWaitSync,
        mark = gl.fenceSync;
      gl.fenceSync = function (...args) {
        state.frames++;
        return mark.apply(this, args);
      };
      gl.clientWaitSync = function (...args) {
        state.waiting = true;
        if (state.fence === 'hold') return this.TIMEOUT_EXPIRED;
        if (state.fence === 'fail') return this.WAIT_FAILED;
        return wait.apply(this, args);
      };
      const fetch = window.fetch;
      window.fetch = function (url, options) {
        const name = new URL(url, location.href).pathname.split('/').pop();
        if (name.startsWith('ultra-')) {
          state.requests.push(name);
          if (state.fence === 'retry' && name === 'ultra-light.webp') {
            const { signal } = options;
            return new Promise((_, reject) =>
              signal.addEventListener(
                'abort',
                () => {
                  state.aborted++;
                  reject(signal.reason);
                },
                { once: true }
              )
            );
          }
        }
        return fetch.call(this, url, options);
      };
      // These are the two fixed atlas dimensions accepted by loadUltra.
      const detail = ({ width, height }) =>
        (width === 2048 && height === 2048) || (width === 4096 && height === 1024);
      const upload = gl.texImage2D;
      gl.texImage2D = function (...args) {
        const bitmap = args.at(-1);
        if (bitmap instanceof ImageBitmap && detail(bitmap)) state.uploaded++;
        return upload.apply(this, args);
      };
      const create = window.createImageBitmap,
        close = ImageBitmap.prototype.close;
      window.createImageBitmap = async function (...args) {
        const image = await create.apply(this, args);
        if (detail(image)) state.decoded++;
        return image;
      };
      ImageBitmap.prototype.close = function () {
        if (detail(this)) state.closed++;
        close.call(this);
      };
    });
    await page.goto(origin + '/yaroslavl-walk?quality=ultra#sobornaya-1911');
    await page.waitForFunction(() => window.firstFrame.waiting, undefined, { timeout: 55000 });
    const requests = await page.evaluate(() => window.firstFrame.requests);
    assert.equal(new Set(requests).size, 6);
    assert.equal(requests.length, 6);
    assert.equal(await page.locator('body').getAttribute('data-mode'), 'loading');
    await page.waitForFunction(() => window.firstFrame.decoded === 5);
    await page.evaluate(() => {
      window.firstFrame.fence = 'fail';
    });
    await page.waitForSelector('body[data-mode="error"]');
    await page.waitForFunction(() => window.firstFrame.closed === 5);
    await page.evaluate(() => {
      window.firstFrame.fence = 'retry';
    });
    await page.locator('#retry').click();
    await ready(page);
    const button = page.locator('#quality');
    assert.equal(await button.getAttribute('aria-busy'), 'true');
    await page.waitForFunction(() => window.firstFrame.decoded === 9);
    const retryFrames = await page.evaluate(() => window.firstFrame.frames);
    await button.click();
    await page.waitForFunction(() => window.firstFrame.aborted === 1 && window.firstFrame.closed === 9);
    const state = await page.evaluate(() => window.firstFrame);
    assert.deepEqual(state.requests, [...requests, ...requests]);
    assert.equal(await button.getAttribute('aria-busy'), 'false');
    assert.equal(await button.getAttribute('aria-pressed'), 'false');
    assert.equal(await page.locator('body').getAttribute('data-mode'), 'ready');

    // With all maps decoded before the entrance is shown, the visitor
    // must still have a chance to cancel before the first optional upload.
    await page.reload();
    await page.waitForFunction(() => window.firstFrame.waiting && window.firstFrame.decoded === 5);
    await page.evaluate(() => {
      const observer = new MutationObserver(() => {
        if (document.body.dataset.mode !== 'ready') return;
        observer.disconnect();
        requestAnimationFrame(() => {
          const choice = document.querySelector('#quality');
          const before = window.firstFrame.frames;
          const busy = choice.getAttribute('aria-busy');
          const uploaded = window.firstFrame.uploaded;
          choice.click();
          window.firstChoice = { busy, uploaded, redraws: window.firstFrame.frames - before };
        });
      });
      observer.observe(document.body, { attributes: true, attributeFilter: ['data-mode'] });
      window.firstFrame.fence = 'ready';
    });
    await page.waitForFunction(() => window.firstChoice && window.firstFrame.closed === 5);
    assert.deepEqual(await page.evaluate(() => window.firstChoice), {
      busy: 'true',
      uploaded: 0,
      redraws: 0,
    });
    assert.equal(await page.evaluate(() => window.firstFrame.uploaded), 0);
    assert.equal(state.frames, retryFrames, 'Cancelling downloads must keep the existing standard frame.');
    assert.equal(await button.getAttribute('aria-busy'), 'false');
    assert.equal(await button.getAttribute('aria-pressed'), 'false');
    await ready(page);
    assert.deepEqual(errors, []);
  }
);

test(
  'the first Ultra transfer is cancellable and owns its unconfirmed programs and textures',
  { skip: live, timeout: 115000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage({ viewport: { width: 640, height: 360 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.addInitScript(() => {
      const state = (window.transfer = {
        polls: 0,
        checks: 0,
        images: 0,
        programs: 0,
        deleted: 0,
        fail: false,
      });
      const gl = WebGL2RenderingContext.prototype;
      const owned = new Set();
      let marker;
      const accepting = () => document.body?.dataset.mode === 'ready' && !marker;
      for (const [type, field] of [
        ['Program', 'programs'],
        ['Texture', 'images'],
      ]) {
        const create = gl['create' + type],
          destroy = gl['delete' + type];
        gl['create' + type] = function (...args) {
          const object = create.apply(this, args);
          if (accepting() && object) {
            state[field]++;
            owned.add(object);
          }
          return object;
        };
        gl['delete' + type] = function (object) {
          if (owned.delete(object)) state.deleted++;
          destroy.call(this, object);
        };
      }
      const mark = gl.fenceSync,
        wait = gl.clientWaitSync,
        check = gl.getProgramParameter;
      gl.getProgramParameter = function (...args) {
        if (owned.has(args[0]) && args[1] === this.LINK_STATUS) state.checks++;
        return check.apply(this, args);
      };
      gl.fenceSync = function (...args) {
        const value = mark.apply(this, args);
        if (accepting()) marker = value;
        return value;
      };
      gl.clientWaitSync = function (sync, ...args) {
        if (marker === sync) {
          state.polls++;
          return state.fail ? this.WAIT_FAILED : this.TIMEOUT_EXPIRED;
        }
        return wait.call(this, sync, ...args);
      };
    });
    const quality = page.locator('#quality');
    for (const fail of [false, true]) {
      if (fail) await page.reload();
      else await page.goto(origin + '/yaroslavl-walk?quality=ultra#sobornaya-1911');
      await ready(page);
      await page.waitForFunction(
        () =>
          window.transfer.polls >= 2 ||
          document.querySelector('#quality').getAttribute('aria-busy') === 'false'
      );
      const staged = await page.evaluate(() => window.transfer);
      assert.ok(staged.polls >= 2);
      assert.equal(
        staged.checks,
        0,
        'A synchronous shader check would wait for all the pending texture uploads.'
      );
      assert.equal(staged.images, 5);
      assert.ok(staged.programs > 0);
      assert.equal(staged.deleted, 0);
      await page.click('#begin');
      await page.waitForSelector('body[data-mode="walking"]');
      if (fail)
        await page.evaluate(() => {
          window.transfer.fail = true;
        });
      else await page.keyboard.press('u');
      await page.waitForSelector('#quality[aria-busy="false"]', { state: 'attached' });
      await page.waitForFunction(
        () => window.transfer.images + window.transfer.programs === window.transfer.deleted
      );
      assert.equal(await quality.getAttribute('aria-pressed'), 'false');
      assert.equal(await page.locator('body').getAttribute('data-mode'), 'walking');
      assert.equal((await page.locator('#message').textContent()).includes('Не удалось включить'), fail);
      assert.equal(
        await page.evaluate(() => document.querySelector('#view').getContext('webgl2').getError()),
        0
      );
    }
    assert.deepEqual(errors, []);
  }
);

test(
  'the first Ultra frame keeps the 1911 entrance responsive and a newer choice wins',
  { skip: live, timeout: 125000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage({ viewport: { width: 640, height: 360 }, reducedMotion: 'reduce' });
    const errors = [],
      downloads = [];
    await page.addInitScript(watchCamera);
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('request', (r) => {
      if (new URL(r.url()).pathname.includes('/ultra-')) downloads.push(r.url());
    });
    await page.addInitScript(() => {
      const state = (window.enhanced = { waiting: 0, reply: 'hold' });
      const gl = WebGL2RenderingContext.prototype,
        mark = gl.fenceSync,
        wait = gl.clientWaitSync;
      let first,
        post = false;
      // The upload marker has no frame. Hold only the marker after the
      // full-screen triangle that resolves the first Ultra picture.
      const draw = gl.drawArrays;
      gl.drawArrays = function (mode, start, count) {
        if (mode === this.TRIANGLES && start === 0 && count === 3) post = true;
        return draw.call(this, mode, start, count);
      };
      gl.fenceSync = function (...args) {
        const sync = mark.apply(this, args);
        if (
          post &&
          document.body.dataset.mode === 'ready' &&
          document.querySelector('#quality').getAttribute('aria-busy') === 'true'
        )
          first ??= sync;
        post = false;
        return sync;
      };
      gl.clientWaitSync = function (sync, ...args) {
        if (sync === first && state.reply === 'fail') return this.WAIT_FAILED;
        if (sync === first && state.reply === 'hold') {
          state.waiting++;
          return this.TIMEOUT_EXPIRED;
        }
        return wait.call(this, sync, ...args);
      };
    });
    await page.goto(origin + '/yaroslavl-walk?quality=ultra#sobornaya-1911');
    await ready(page);
    const quality = page.locator('#quality');
    await page.waitForFunction(
      () =>
        window.enhanced.waiting > 1 ||
        document.querySelector('#quality').getAttribute('aria-pressed') === 'true',
      undefined,
      { timeout: 55000 }
    );
    assert.ok(
      await page.evaluate(() => window.enhanced.waiting > 1),
      'Do not block the UI while the optional frame is in flight'
    );
    assert.equal(await quality.getAttribute('aria-busy'), 'true');
    await page.click('#begin');
    await page.waitForSelector('body[data-mode="walking"]');
    await page.keyboard.press('u');
    await page.evaluate(async () => {
      window.enhanced.reply = 'ready';
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    assert.equal(await quality.getAttribute('aria-busy'), 'false');
    assert.equal(await quality.getAttribute('aria-pressed'), 'false');
    await page.keyboard.press('u');
    await page.waitForSelector('#quality[aria-pressed="true"][aria-busy="false"]', { state: 'attached' });
    assert.equal(downloads.length, 6);

    // Fail the optional frame after the walking loop is live. It must not
    // consume this marker as a fatal failure of the standard renderer.
    await page.reload();
    await ready(page);
    await page.waitForFunction(() => window.enhanced.waiting > 1);
    await page.click('#begin');
    await page.keyboard.down('w');
    const polls = await page.evaluate(async () => {
      const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
      await frame();
      const first = window.enhanced.waiting;
      for (let i = 0; i < 4; i++) await frame();
      window.enhanced.reply = 'fail';
      return window.enhanced.waiting - first;
    });
    assert.equal(polls, 4, 'The marker must have a single owner');
    await page.waitForSelector('#quality[aria-busy="false"]', { state: 'attached' });
    await page.waitForFunction(
      () => window.walkTest.distance > 0.08 || document.body.dataset.mode === 'error'
    );
    await page.keyboard.up('w');
    assert.equal(await page.locator('body').getAttribute('data-mode'), 'walking');
    assert.equal(await quality.getAttribute('aria-pressed'), 'false');
    assert.ok(await page.evaluate(() => window.walkTest.distance > 0.08));
    assert.deepEqual(errors, []);
  }
);

test(
  'the optional garden survives a failed download, supports free movement and mutes on demand',
  { skip: live, timeout: 145000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage({ viewport: { width: 850, height: 550 }, reducedMotion: 'reduce' });
    await page.addInitScript(watchCamera);
    // Exercise the WebKit buffer policy on the CI browser as well. A static
    // menu has no animation loop to replace a discarded frame.
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'vendor', { value: 'Apple Computer, Inc.' });
    });
    const errors = [],
      resources = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('request', (req) => {
      const file = new URL(req.url()).pathname.split('/').pop();
      if (file.startsWith('ultra-') || file === 'garden.mp3') resources.push(file);
    });
    await page.route(
      '**/ultra-light.webp*',
      (route) => route.fulfill({ contentType: 'image/webp', body: 'broken' }),
      { times: 1 }
    );
    await page.goto(origin + '/yaroslavl-walk');
    await ready(page);
    assert.deepEqual(resources, []);
    const button = page.locator('#quality');
    assert.equal(await button.getAttribute('aria-pressed'), 'false');
    await button.click();
    await page.waitForFunction(() =>
      document.querySelector('#message').textContent.includes('Обычная графика')
    );
    assert.equal(await button.getAttribute('aria-pressed'), 'false');
    assert.equal(await page.locator('body').getAttribute('data-mode'), 'ready');
    await page.keyboard.press('u');
    await page.waitForSelector('#quality[aria-pressed="true"][aria-busy="false"]', { timeout: 55000 });
    assert.ok(resources.includes('ultra-garden.bin.gz'));
    const retained = await page.locator('#view').evaluate(async (canvas) => {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const gl = canvas.getContext('webgl2');
      const pixel = new Uint8Array(4);
      gl.readPixels(canvas.width >> 1, canvas.height >> 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      return pixel[0] + pixel[1] + pixel[2];
    });
    assert.ok(retained > 0, 'The paused canvas must still contain the last frame');
    assert.ok(!resources.includes('garden.mp3'));
    await page.locator('#sound').click();
    await page.waitForSelector('#sound[aria-pressed="true"]');
    assert.equal(resources.filter((file) => file === 'garden.mp3').length, 1);
    await page.locator('#tour').click();
    await page.waitForFunction(() => window.walkTest.distance > 0.18);
    await page.keyboard.down('s');
    await page.waitForFunction(() => document.querySelector('#hint').hidden);
    await page.keyboard.up('s');
    await page.keyboard.press('v');
    await page.keyboard.press('p');
    await page.waitForSelector('body[data-mode="paused"] #sound[aria-pressed="false"]');
    await button.click();
    assert.equal(await button.getAttribute('aria-pressed'), 'false');
    await button.click();
    assert.equal(await button.getAttribute('aria-pressed'), 'true');
    // Simulate a device that cannot allocate a larger post-processing surface.
    await page.evaluate(() => {
      const proto = WebGL2RenderingContext.prototype;
      const original = proto.checkFramebufferStatus;
      proto.checkFramebufferStatus = function () {
        proto.checkFramebufferStatus = original;
        return this.FRAMEBUFFER_INCOMPLETE_ATTACHMENT;
      };
    });
    await page.setViewportSize({ width: 940, height: 600 });
    await page.waitForSelector('body[data-mode="paused"] #quality[aria-pressed="false"]');
    assert.match(await page.locator('#message').textContent(), /обычной графикой/);
    await page.locator('#begin').click();
    await page.waitForSelector('body[data-mode="walking"]');
    assert.deepEqual(await page.evaluate(() => window.walkTest.violations), []);
    assert.deepEqual(errors, []);
    await page.close();
  }
);

test(
  'the Lyceum Ultra link opens 1911 on a phone without prematurely replacing a saved visit',
  { timeout: 180000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      locale: 'ru-RU',
      reducedMotion: 'reduce',
    });
    await page.addInitScript(watchCamera);
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('yaroslavl-walk:strelka')));
    await page.goto(origin + '/yaroslavl-walk');
    await ready(page);
    await page.locator('#yearMenu').tap();
    await page.locator('[data-year="1962"]').tap();
    await page.waitForSelector('#eras', { state: 'hidden', timeout: 55000 });
    await ready(page, 1962);
    assert.equal((await saved()).year, 1962);
    const link = origin + '/yaroslavl-walk?quality=ultra#lyceum-1911';
    await page.goto(link);
    await ready(page);
    const loaded = '#quality[aria-pressed="true"][aria-busy="false"]';
    await page.waitForSelector(loaded, { timeout: 55000 });
    assert.equal((await saved()).year, 1962);
    for (const id of ['#quality', '#sound', '#tour', '#begin']) {
      const box = await page.locator(id).boundingBox();
      assert.ok(box && box.x >= 0 && box.x + box.width <= 390 && box.y + box.height <= 844, id);
    }
    await capture(page, 'ultra-portrait');
    await page.locator('#begin').tap();
    await page.waitForSelector('body[data-mode="walking"]');
    const start = await saved();
    assert.deepEqual([start.year, start.x, start.z], [1911, 775, 379]);
    assert.equal(new URL(page.url()).hash, '');
    await page.locator('#pause').tap();
    await page.waitForSelector('body[data-mode="paused"]');
    await page.locator('#yearMenu').tap();
    await page.locator('[data-year="2026"]').tap();
    await page.waitForSelector('#eras', { state: 'hidden', timeout: 55000 });
    await page.waitForSelector(loaded, { timeout: 55000 });
    assert.equal((await saved()).year, 2026);
    assert.ok(await page.locator('#tour').isHidden());
    assert.deepEqual(await page.evaluate(() => window.walkTest.violations), []);
    // Only the fragment changes when returning to the same entry in this tab.
    await page.goto(link);
    await ready(page);
    await page.waitForSelector(loaded, { timeout: 55000 });
    assert.equal((await saved()).year, 2026);
    assert.ok(await page.locator('#tour').isVisible());
    assert.deepEqual(await page.evaluate(() => window.walkTest.violations), []);
    assert.deepEqual(errors, []);
    await page.close();
  }
);
