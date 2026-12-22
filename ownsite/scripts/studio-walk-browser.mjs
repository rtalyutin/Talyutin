import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';

const live = process.argv.includes('--public');
const shots = process.env.WALK_SCREENSHOTS === '1';
const link = 'a[href="/yaroslavl-walk"]';
const folder = live ? 'work/online' : 'work/local';

async function capture(page, name) {
  if (shots) await page.screenshot({ path: folder + '/' + name + '.png' });
}

async function ready(page) {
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
      .locator('.date')
      .textContent()
      .then((s) => s.trim()),
    '1911 год'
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

test(
  'the studio and atlas open a playable walk without preloading the scene',
  { timeout: 180_000 },
  async (t) => {
    const server = live ? undefined : await startLocalStudio({});
    const origin = server?.origin ?? 'https://talyutin.ru';
    if (server) t.after(() => server.close());
    if (shots) await mkdir(folder, { recursive: true });
    const browser = await chromium.launch({
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
    });
    t.after(() => browser.close());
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
      if (url.pathname.startsWith('/studio/counter'))
        return route.fulfill({ status: 200, body: '', contentType: 'text/html' });
      if (url.pathname.startsWith('/yaroslavl-walk/')) assets.push(url);
      return route.continue();
    });
    await page.addInitScript(watchCamera);
    for (const entry of ['/', '/yaroslavl']) {
      const home = entry === '/';
      assets.length = 0;
      await page.goto(origin + entry);
      if (!home) await page.waitForSelector('#picture-b:enabled');
      const target = page.locator(link);
      assert.equal(await target.count(), 1);
      assert.match(await target.innerText(), /1911/);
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
      await ready(page);
      const resources = assets.filter((url) => url.pathname !== '/yaroslavl-walk/preview.webp');
      assert.ok(resources.every((url) => /^[0-9a-f]{16}$/.test(url.searchParams.get('v'))));
      for (const name of [
        'mesh.bin.gz',
        'walk.json',
        'scene.json',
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
        await page.waitForURL(origin + '/yaroslavl');
        await page.waitForSelector('#picture-b:enabled');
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
      console.log(
        'Walk confirmed on',
        origin,
        '·',
        await page.evaluate(() => window.walkTest.distance.toFixed(2)),
        'm'
      );
    }
    assert.deepEqual(errors, []);
  }
);
