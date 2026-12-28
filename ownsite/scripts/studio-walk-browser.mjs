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
    if (value && name === 'eye') eyes.add(value);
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
  'wall light packing and occlusion by the intact lyceum preserve every pixel on both sides',
  { skip: live, timeout: 100_000 },
  async (t) => {
    const { browser, origin } = await setup(t);
    const page = await browser.newPage();
    const manifest = await readFile('public/yaroslavl-walk/walk.json');
    // Expose the regular renderer only in this test document. The application
    // bundle and the public site have no camera or visibility test hooks.
    const { outputFiles } = await build({
      stdin: {
        contents: `export {load} from './load.ts';
          export {webgl,openContext} from './webgl.ts';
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
    await page.route('**/compare.html', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Visibility</title>' })
    );
    await page.goto(origin + '/compare.html');
    await page.addScriptTag({ content: outputFiles[0].text });
    const results = await page.evaluate(async () => {
      const { load, webgl, openContext, Ground, eyeHeight } = window.comparison;
      const data = await load(new AbortController().signal, () => {});
      const { scene } = data;
      const ground = new Ground(scene.heights, scene.bounds, scene.barriers);
      const poses = [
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
      const gl = openContext(canvas);
      const upload = gl.texImage2D;
      const formats = [];
      gl.texImage2D = function (...args) {
        if (args.at(-1) === data.images.walls) {
          formats.push(args[2]);
          // The control keeps all four channels and submits hidden draws.
          if (formats.length === 1) args[2] = args[3] = this.RGBA;
        }
        return upload.apply(this, args);
      };
      function frames(view) {
        const gpu = webgl(canvas, { ...data, scene: view });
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
      if (formats.length !== 2 || formats[1] !== gl.RG8) throw new Error('Expected two lighting channels');
      return full.map(({ calls, bytes }, i) => ({
        same: bytes.every((v, k) => clipped[i].bytes[k] === v),
        saved: calls - clipped[i].calls,
      }));
    });
    assert.ok(results.every((r) => r.same));
    assert.ok(results.some((r) => r.saved > 0));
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
  assert.deepEqual([saved.year, saved.x, saved.z], [1911, 730, 117]);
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
        return Math.hypot(x - 730, z - 117) > 0.1;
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
    assert.deepEqual(await stops(), ['demidov-law', 'tikhon-house', 'volga-rail']);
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
  'a dated garden links both viewers and waits for entry before saving the eye position',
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
    assert.deepEqual(errors, []);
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
      const target = page.locator(link);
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
        assert.match(await page.locator('#incident').innerText(), /SCRIPT_ERROR/);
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
