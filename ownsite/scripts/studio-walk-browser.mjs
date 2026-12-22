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
      assert.match(await target.innerText(), /1010–2026.*309 дат/);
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
      const scene = home
        ? ['mesh.bin.gz', 'scene.json']
        : [
            'cal-plan-1010.json.gz',
            'cal-ground-1010.bin.gz',
            'cal-paint-1010.webp',
            'cal-leaves.bin.gz',
            'cal-model-gate.bin.gz',
            'cal-town-0-1.bin.gz',
            'cal-town-0-11.bin.gz',
            'cal-town-0-2.bin.gz',
          ];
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
      assert.equal(await page.locator('.calendar-year').count(), 309);
      await page.selectOption('#century', '21');
      await capture(page, 'calendar');
      await page.click('[data-date="2006"]');
      await page.locator('#eras').waitFor({ state: 'hidden', timeout: 60000 });
      assert.equal((await checkpoint()).year, 2006);
      assert.equal(await page.locator('#landmark').textContent(), 'Стройплощадка');
      const layers = assets.filter((url) => url.pathname.includes('/cal-'));
      assert.ok(layers.length > 0 && layers.length <= 23);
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
