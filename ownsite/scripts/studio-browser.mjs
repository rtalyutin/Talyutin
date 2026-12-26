import { after, before, test } from 'node:test';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { briefs } from '../public/studio/model.js';
import { startLocalStudio } from './studio-fixture.mjs';

let browser, server, origin;
before(async () => {
  server = await startLocalStudio({ AI_CODE_METRIKA_ID: '12345' });
  origin = server.origin;
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  await server?.close();
});

// Intercept all external destinations. No test can submit to Telegram or hit a production counter.
async function session(t, { block = [], base = origin, counterScript, ...options } = {}) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    locale: 'ru-RU',
    reducedMotion: 'reduce',
    ...options,
  });
  const errors = [];
  const requests = [];
  context.setDefaultTimeout(15000);
  context.on('request', (request) =>
    requests.push({ url: request.url(), data: request.postData(), headers: request.headers() })
  );
  context.on('weberror', (event) => errors.push(event.error().message));
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (block.includes(url.pathname)) return route.abort();
    if (url.origin === base) return route.continue();
    if (url.origin === 'https://t.me')
      return route.fulfill({ contentType: 'text/plain', body: 'Intercepted' });
    if (counterScript && url.href === 'https://mc.yandex.ru/metrika/tag.js') {
      return route.fulfill({ contentType: 'text/javascript', body: counterScript });
    }
    if (counterScript && url.pathname.startsWith('/watch/')) {
      return route.fulfill({
        contentType: 'application/json',
        headers: { 'Access-Control-Allow-Origin': 'null', 'Access-Control-Allow-Credentials': 'true' },
        json: { settings: {} },
      });
    }
    return route.fulfill({ contentType: 'text/javascript', body: '' });
  });
  t.after(async () => {
    await context.close();
    assert.deepEqual(errors, []);
  });
  const page = await context.newPage();
  async function metrics(goal, minimum = 0) {
    const element = await page.waitForSelector('iframe[src="/studio/counter.html"]', { state: 'attached' });
    const frame = await element.contentFrame();
    // The sandbox receives goals asynchronously via MessagePort. The initial
    // page view can be present while the last click is still in transit.
    const snapshot = await frame.waitForFunction(
      ({ goal, minimum }) => {
        const queue = window.ym?.a;
        if (!queue || queue.length < 2) return false;
        const calls = goal ? queue.filter((args) => args[1] === 'reachGoal' && args[2] === goal) : queue;
        return calls.length >= minimum && calls.map((args) => Array.from(args));
      },
      { goal, minimum },
      { polling: 25 }
    );
    try {
      return await snapshot.jsonValue();
    } finally {
      await snapshot.dispose();
    }
  }
  async function goals(name, expected) {
    const calls = await metrics(name, expected);
    assert.equal(calls.length, expected, name);
    return calls;
  }
  return { page, context, requests, metrics, goals };
}

test('Yaroslavl 3D shares dates and landmark IDs with the atlas under the site CSP', async (t) => {
  const { page, requests } = await session(t, { viewport: { width: 900, height: 660 } });
  page.setDefaultTimeout(40000);
  await page.goto(origin + '/yaroslavl#mode=3d&compare=1911,2026&view=curtain&split=33');
  await page.waitForSelector('#city-map[data-dates="1911,2026"]');
  assert.equal(await page.getAttribute('#city-map', 'data-renderer'), 'WebGL2');
  assert.equal(await page.getAttribute('#city-seam', 'aria-valuenow'), '33');
  await page.evaluate(axe.source);
  await page.evaluate(() => document.fonts.ready);
  await checkAccessibility(page);
  const paths = () => requests.map(({ url }) => new URL(url).pathname);
  assert.ok(!paths().some((name) => /\/\d{4}\.webp$/.test(name)));
  assert.equal(paths().filter((name) => name === '/yaroslavl/city3d-layout.bin').length, 1);
  assert.ok(
    requests
      .filter(({ url }) => url.includes('/city3d-'))
      .every(({ url }) => {
        const request = new URL(url);
        return request.origin === origin && /^[0-9a-f]{16}$/.test(request.searchParams.get('v'));
      })
  );
  await page.click('#city-one');
  await page.waitForSelector('#city-map[data-dates="2026"]');
  await page.click('#city-search');
  await page.fill('#search', 'Успенский собор');
  await page.click('#rows [data-row="41778"]');
  await page.waitForSelector('#story[open] #city-focus:enabled');
  assert.equal(await page.textContent('#story-title'), 'Успенский собор');
  await page.click('#city-focus');
  await page.waitForSelector('#city-map[data-selected="41778"]');
  await page.waitForFunction(() =>
    performance
      .getEntriesByType('resource')
      .some(
        (item) => new URL(item.name).pathname.includes('/yaroslavl/city3d-tile-') && item.encodedBodySize > 0
      )
  );
  await page.click('#city-exit');
  await page.waitForSelector('#picture-a:enabled');
  await page.waitForSelector('#picture-b:enabled');
  assert.equal(await page.textContent('#stamp-a'), '1911');
  assert.equal(await page.textContent('#stamp-b'), '2026');
  assert.ok(!page.url().includes('mode=3d'));
  await checkAccessibility(page);
});

const strelkaWalk = '/yaroslavl#mode=3d&camera=814,-542,260,-18,-3,1';

async function cityCamera(page) {
  return (await page.getAttribute('#city-map', 'data-view')).split(',').map(Number);
}

test('Yaroslavl 3D switches pace in place and preserves flight in a camera link', async (t) => {
  const { page } = await session(t, { viewport: { width: 800, height: 600 } });
  page.setDefaultTimeout(40000);
  await page.goto(origin + strelkaWalk);
  await page.waitForSelector('#city-walk[aria-pressed="true"]');
  assert.deepEqual(await cityCamera(page), [814, -542, 260, -18, -3, 1]);
  const step = async () => {
    const before = await cityCamera(page);
    // Down and up in one task give each pace one step, independent of GPU speed.
    await page.evaluate(() => {
      for (const type of ['keydown', 'keyup'])
        window.dispatchEvent(new KeyboardEvent(type, { code: 'KeyW' }));
    });
    await page.waitForFunction(
      (x) => Number(document.querySelector('#city-map').dataset.view.split(',')[0]) !== x,
      before[0]
    );
    const after = await cityCamera(page);
    return Math.hypot(after[0] - before[0], after[1] - before[1]);
  };
  const walking = await step();
  const street = await cityCamera(page);
  await page.getByRole('button', { name: 'Бег', exact: true }).click();
  await page.waitForSelector('#city-run[aria-pressed="true"]');
  assert.deepEqual(await cityCamera(page), [...street.slice(0, 5), 2]);
  assert.equal(await page.getAttribute('#city-walk', 'aria-pressed'), 'false');
  const running = await step();
  assert.ok(running > walking * 1.5 && running < walking * 2);
  const spot = await cityCamera(page);
  await page.click('#city-fly');
  await page.waitForSelector('#city-altitude');
  assert.equal(await page.getAttribute('#city-run', 'aria-pressed'), 'false');
  const flight = await cityCamera(page);
  assert.deepEqual(flight.slice(0, 2), spot.slice(0, 2));
  assert.equal(flight[5], 3);
  await page.keyboard.press('PageUp');
  await page.waitForFunction(
    (height) => Number(document.querySelector('#city-map').dataset.view.split(',')[2]) > height,
    flight[2]
  );
  const raised = await cityCamera(page);
  await page.waitForFunction(
    (view) => new URLSearchParams(location.hash.slice(1)).get('camera') === view,
    raised.join(',')
  );
  await page.reload();
  await page.waitForSelector('#city-fly[aria-pressed="true"]');
  assert.deepEqual(await cityCamera(page), raised);
  await page.keyboard.press('Escape');
  await page.waitForSelector('#city-stick', { state: 'hidden' });
  assert.ok(await page.isHidden('#city-altitude'));
  assert.equal((await cityCamera(page))[5], 0);
});

test('Yaroslavl 3D has touch controls for running, flying and changing altitude', async (t) => {
  const { page } = await session(t, {
    viewport: { width: 320, height: 640 },
    isMobile: true,
    hasTouch: true,
  });
  page.setDefaultTimeout(40000);
  await page.goto(origin + '/yaroslavl#mode=3d');
  await page.waitForSelector('#city-map[data-renderer="WebGL2"]');
  for (const mode of ['run', 'fly']) {
    await page.tap('#city-' + mode);
    await page.waitForSelector('#city-' + mode + '[aria-pressed="true"]');
    const stick = await page.locator('#city-stick').boundingBox();
    const [x] = await cityCamera(page);
    await page.touchscreen.tap(stick.x + stick.width / 2, stick.y + 12);
    await page.waitForFunction(
      (x) => Number(document.querySelector('#city-map').dataset.view.split(',')[0]) !== x,
      x
    );
  }
  const [x, y, height] = await cityCamera(page);
  await page.tap('#city-in');
  await page.waitForFunction(
    (height) => Number(document.querySelector('#city-map').dataset.view.split(',')[2]) > height,
    height
  );
  assert.deepEqual((await cityCamera(page)).slice(0, 2), [x, y]);
  await page.tap('#city-out');
  await page.waitForFunction(
    (height) => Number(document.querySelector('#city-map').dataset.view.split(',')[2]) === height,
    height
  );
  await page.tap('#city-walk');
  await page.waitForSelector('#city-walk[aria-pressed="true"]');
  assert.ok(await page.isHidden('#city-altitude'));
  await page.tap('#city-walk');
  await page.waitForSelector('#city-stick', { state: 'hidden' });
  assert.equal((await cityCamera(page))[5], 0);
});

for (const mobile of [false, true]) {
  test('Yaroslavl fullscreen keeps the active frame and bottom timeline, mobile=' + mobile, async (t) => {
    const { page, requests } = await session(
      t,
      mobile ? { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } : {}
    );
    if (mobile) {
      // Some mobile browsers expose the API but reject the request.
      await page.addInitScript(() => {
        Element.prototype.requestFullscreen = () => Promise.reject(new TypeError('Fullscreen unavailable'));
      });
    }
    await page.goto(origin + '/yaroslavl#compare=1010,1525');
    await page.waitForSelector('#picture-b:enabled');
    const trigger = page.getByRole('button', { name: /таймлапс на весь экран/i });
    assert.equal(await trigger.count(), 1);
    if (mobile) await trigger.tap();
    else await trigger.click();
    const screen = page.locator('#atlas[data-screen]');
    await screen.waitFor();
    if (!mobile) await page.waitForSelector('#atlas:fullscreen');
    assert.equal(await page.isVisible('#shot-a'), !mobile);
    assert.equal(await page.isVisible('#shot-b'), true);
    assert.equal(await page.isVisible('#era'), false);
    const { width, height } = page.viewportSize();
    const frame = await screen.boundingBox();
    const slider = await page.locator('#year').boundingBox();
    assert.deepEqual(frame, { x: 0, y: 0, width, height });
    assert.ok(slider.y > height * 0.8 && slider.y + slider.height <= height);
    assert.equal(await page.getAttribute('#year', 'aria-valuetext'), '1525 год');
    assert.deepEqual(
      requests
        .map(({ url }) => new URL(url).pathname)
        .filter((path) => /\/\d{4}\.webp$/.test(path))
        .sort(),
      ['/yaroslavl/1010.webp', '/yaroslavl/1525.webp']
    );
    if (mobile) {
      // Playwright's touchscreen.tap cannot interrupt a drag midway.
      const input = await page.context().newCDPSession(page);
      const y = slider.y + slider.height / 2;
      await input.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x: slider.x + slider.width / 3, y }],
      });
      await input.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ x: slider.x + slider.width - 3, y }],
      });
      await page.waitForFunction(() => document.getElementById('stamp-b').textContent === '2026');
      assert.ok(await page.isVisible('#seek-year'));
      await input.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
      await page.waitForSelector('#seek-year', { state: 'hidden' });
      assert.match(page.url(), /#compare=1010,2026$/);
      await input.detach();
      await page.tap('#screen-mode');
      assert.ok(await page.isVisible('#shot-a'));
      await page.tap('#screen-close');
    } else {
      await page.press('#year', 'ArrowRight');
      await page.waitForFunction(() => document.getElementById('stamp-b').textContent === '1530');
      await page.click('#screen-mode');
      assert.ok(await page.isHidden('#shot-a'));
      await page.evaluate(() => document.exitFullscreen());
    }
    await screen.waitFor({ state: 'detached' });
    assert.equal(await page.textContent('#stamp-a'), '1010');
    assert.equal(await page.textContent('#stamp-b'), mobile ? '2026' : '1530');
    assert.match(page.url(), mobile ? /#compare=1010,2026$/ : /#compare=1010,1530$/);
    assert.ok(await trigger.evaluate((button) => document.activeElement === button));
    assert.ok(await page.isVisible('#era'));
    assert.ok(await page.isVisible('#shot-a'));
    assert.equal(
      requests.some(({ url }) => /\/(pick|mesh|city)-/.test(url)),
      false
    );
  });

  test(
    'Yaroslavl selects the crossing in both views and keeps the tram through 1975, mobile=' + mobile,
    async (t) => {
      const { page } = await session(
        t,
        mobile ? { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } : {}
      );
      await page.goto(origin + '/yaroslavl#compare=1961,1962&view=curtain');
      await page.waitForSelector('#picture-a:enabled');
      await page.waitForSelector('#picture-b:enabled');
      await page.click('#tab-a');
      assert.match(await page.textContent('#era-note'), /Чисто/);
      await page.click('#side');
      async function checkPhase(key, year) {
        await page.waitForSelector(`#story[open] #model[data-key="${key}"][data-angle]`);
        await page.waitForFunction(
          (y) => document.getElementById('loc-year').textContent === String(y),
          year
        );
        await page.waitForSelector('#marker:not([hidden])');
        const hash = new URLSearchParams(new URL(page.url()).hash.slice(1));
        assert.equal(hash.get('object'), key);
        assert.equal(hash.get('year'), String(year));
      }
      for (const [side, key, year] of [
        ['a', 'tram-bridge', 1961],
        ['b', 'american-with-tram', 1962],
      ]) {
        const shot = page.locator('#shot-' + side);
        await shot.scrollIntoViewIfNeeded();
        const bounds = await shot.boundingBox();
        // One shared pixel inside the two decks on the 1080 × 1920 city views.
        const x = bounds.x + (bounds.width * 52.5) / 1080,
          y = bounds.y + (bounds.height * 982.5) / 1920;
        if (mobile) await page.touchscreen.tap(x, y);
        else await page.mouse.click(x, y);
        await checkPhase(key, year);
        if (side === 'a') await page.click('#story .close');
      }
      await page.locator('#phases button', { hasText: '1964' }).click();
      await checkPhase('american-two-tracks', 1964);
      await page.click('#last');
      await checkPhase('american-two-tracks', 1975);
      await page.click('#following');
      await checkPhase('american-concrete', 1976);
      await page.click('#last');
      await checkPhase('american-concrete', 2009);
      await page.click('#following');
      await checkPhase('american', 2010);
      assert.match(await page.textContent('#story-type'), /№ 3232$/);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
    }
  );

  test('Yaroslavl opens the selected building and compares the floodplain, mobile=' + mobile, async (t) => {
    const { page, requests } = await session(
      t,
      mobile ? { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } : {}
    );
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text().slice(0, 200));
    });
    await page.goto(origin + '/yaroslavl');
    await page.waitForSelector('#picture-b:enabled');
    const paths = requests.map(({ url }) => new URL(url).pathname);
    assert.deepEqual(paths.filter((path) => /\/\d{4}\.webp$/.test(path)).sort(), [
      '/yaroslavl/1010.webp',
      '/yaroslavl/2026.webp',
    ]);
    assert.equal(
      paths.some((path) => /\/(mesh|houses|pick|city)-/.test(path)),
      false
    );
    assert.ok(!paths.includes('/yaroslavl/landmarks.webp'));
    const box = await page.locator('#shot-b').boundingBox();
    // At 1080 x 1920 this pixel is 21 pixels inside the visible roof of the new cathedral.
    const x = box.x + (813.5 * box.width) / 1080,
      y = box.y + (1168.5 * box.height) / 1920;
    if (mobile) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    await page.waitForSelector('#story[open] #model[data-key="uspensky"][data-angle]');
    await page.waitForSelector('#marker:not([hidden])');
    assert.equal(await page.textContent('#story-title'), 'Успенский собор');
    assert.equal(await page.textContent('#loc-year'), '2026');
    const yaw = await page.getAttribute('#model', 'data-angle');
    await page.press('#model', 'ArrowLeft');
    await page.waitForFunction((a) => document.getElementById('model').dataset.angle !== a, yaw);
    await page.click('#district');
    await page.locator('#still').evaluate((photo) => photo.decode());
    assert.equal(await page.locator('#still').evaluate((photo) => photo.naturalWidth), 1080);
    await page.click('#story .close');
    await page.click('#water');
    await page.click('#toggle-plan');
    await page.waitForSelector('#underlay:not([hidden])');
    assert.equal(await page.locator('#archive').evaluate((img) => img.naturalWidth), 1153);
    await page.click('#toggle-plan');
    await page.click('[data-water-year="1956"]');
    await page.waitForSelector('#chart[data-year="1956"]');
    await page.locator('#chart').evaluate((photo) => photo.decode());
    assert.match(await page.textContent('#chart-note'), /неизвестна/);
    for (const text of ['Иваньковское', 'Угличское', 'Рыбинское', 'Костромское', 'Горьковское'])
      assert.ok((await page.textContent('#cascade-list')).includes(text));
    await page.click('[data-compare="1911,1957"]');
    await page.waitForFunction(
      () =>
        document.getElementById('stamp-a').textContent === '1911' &&
        document.getElementById('stamp-b').textContent === '1957'
    );
    assert.equal(await page.getAttribute('html', 'data-view'), 'curtain');
    assert.match(page.url(), /#compare=1911,1957&view=curtain/);
    await page.press('#seam', 'ArrowLeft');
    assert.equal(await page.getAttribute('#seam', 'aria-valuenow'), '47');
    await page.click('#water');
    await page.click('[data-water-year="1960"]');
    await page.waitForSelector('#chart[data-year="1960"]');
    assert.match(await page.textContent('#chart-note'), /выпрямили/);
    await page.click('[data-compare="1957,1960"]');
    await page.waitForFunction(
      () =>
        document.getElementById('stamp-a').textContent === '1957' &&
        document.getElementById('stamp-b').textContent === '1960'
    );
    assert.match(page.url(), /#compare=1957,1960&view=curtain/);
    await page.click('[data-model="veles"]');
    await page.waitForSelector('#story.essay[open] #model[data-key="veles"]');
    assert.match(await page.textContent('#fact'), /Волосовой логовине/);
    assert.ok(await page.locator('.locator').isHidden());
    await page.click('#places');
    await page.locator('#still').evaluate((img) => img.decode());
    assert.match(await page.getAttribute('#still', 'alt'), /Петровского монастыря/);
    await page.click('[data-target="kyiv"]');
    await page.waitForSelector('#model[data-key="kyiv"]');
    assert.match(await page.textContent('#fact'), /Киеве.*980/);
    assert.ok(await page.isHidden('#place-note'));
    await page.click('#story .close');
    await page.click('#bridges');
    await page.click('#rows [data-essay="floodway"]');
    await page.click('[data-target="floating"]');
    await page.waitForSelector('#story #marker:not([hidden])');
    await page.locator('#phases button', { hasText: '1853' }).click();
    await page.waitForSelector('#model[data-key="wood-bridge"]');
    assert.match(await page.textContent('#story-title'), /американской системы/);
    await page.goto(origin + '/yaroslavl#compare=1900,1911&object=volkov&year=1911');
    await page.waitForSelector('#model[data-key="volkov"]');
    await page.waitForFunction(() => document.getElementById('loc-year').textContent === '1911');
    assert.deepEqual(await page.locator('#phases button').allTextContents(), [
      '1819',
      '1832',
      '1841',
      '1882',
      '1909',
      '1911',
      '1965',
      '1967',
    ]);
    await page.locator('#phases button', { hasText: '1882' }).click();
    await page.waitForSelector('#model[data-key="volkov-1882"]');
    assert.match(await page.textContent('#fact'), /купол/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
    assert.ok(
      requests.every(
        ({ url }) => new URL(url).origin === origin && new URL(url).pathname.startsWith('/yaroslavl')
      )
    );
    assert.deepEqual(errors, []);
  });
  test(`Pereslavl opens just two views and follows the cathedral through time (mobile=${mobile})`, async (t) => {
    const { page, requests } = await session(
      t,
      mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : {}
    );
    const violations = [];
    page.on('console', (m) => {
      if (m.type() === 'error') violations.push(m.text().slice(0, 160));
    });
    await page.goto(origin + '/pereslavl');
    await page.waitForSelector('#explore:enabled');
    await page.waitForSelector('#left[data-year="1132"]');
    await page.waitForSelector('#right[data-year="2026"]');
    const shots = new Set(
      requests.filter(({ url }) => url.endsWith('.webp')).map(({ url }) => new URL(url).pathname)
    );
    assert.deepEqual([...shots].sort(), ['/pereslavl/1132.webp', '/pereslavl/2026.webp']);
    if (mobile) {
      // Reference pixel on the cathedral in the published 810 × 1440 view, right of the curtain.
      const { x, y, width, height } = await page.locator('#right').boundingBox();
      const scale = Math.min(width / 810, height / 1440);
      await page.touchscreen.tap(x + width / 2 + 182.5 * scale, y + height / 2 + 49.5 * scale);
    } else {
      await page.click('#explore');
      await page.fill('#find-object', 'spas20');
      await page.click('#catalog [data-id="spas20"]');
    }
    await page.waitForSelector('#biography[open] #bio-image[data-year="2026"]');
    assert.equal(await page.textContent('#object-id'), 'spas20');
    assert.equal(await page.locator('#phases button').count(), 5);
    await page.click('#phases [data-id="spas12"]');
    await page.waitForSelector('#bio-image[data-year="1162"]');
    assert.equal(await page.textContent('#object-id'), 'spas12');
    assert.match(await page.textContent('#fact'), /1155–1157/);
    assert.ok(requests.every(({ url }) => new URL(url).origin === origin));
    assert.deepEqual(violations, []);
  });
}

// Compare the visible crop in image coordinates, independent of screen size.
async function camera(page, side = 'b') {
  return page.locator('#picture-' + side).evaluate((frame) => {
    const box = frame.getBoundingClientRect();
    const image = frame.querySelector('img').getBoundingClientRect();
    const round = (n) => Math.round(n * 1000) / 1000;
    return {
      scale: round(image.width / box.width),
      x: round((image.left - box.left) / box.width),
      y: round((image.top - box.top) / box.height),
    };
  });
}

test('Yaroslavl camera follows the mouse and keeps both years aligned during playback', async (t) => {
  const { page, requests } = await session(t);
  await page.goto(origin + '/yaroslavl#compare=1010,2020');
  await page.waitForSelector('#picture-b:enabled');
  await page.click('#timelapse');
  await page.waitForSelector('#atlas:fullscreen');
  const frame = await page.locator('#picture-a').boundingBox();
  const slider = await page.locator('#year').boundingBox();
  const right = await page.locator('#picture-b').boundingBox();
  const scroll = async (delta, enlarged) => {
    await page.mouse.wheel(0, delta);
    // A wheel listener in the test changes event delivery in Chromium.
    // Wait for the actual picture size instead.
    await page.waitForFunction((expected) => {
      const view = document.getElementById('picture-b').getBoundingClientRect();
      return document.getElementById('shot-b').getBoundingClientRect().width > view.width * 1.1 === expected;
    }, enlarged);
  };
  await page.mouse.move(right.x + right.width * 0.8, right.y + right.height * 0.84);
  await scroll(-200, true);
  await scroll(400, false);
  assert.deepEqual(await camera(page), { scale: 1, x: 0, y: 0 });
  const x = frame.x + frame.width * 0.3,
    y = frame.y + frame.height * 0.6;
  await page.mouse.move(x, y);
  await scroll(-300, true);
  const zoom = await camera(page);
  assert.deepEqual(zoom, await camera(page, 'a'));
  assert.ok(Math.abs(zoom.x + 0.3 * (zoom.scale - 1)) < 0.01);
  assert.ok(Math.abs(zoom.y + 0.6 * (zoom.scale - 1)) < 0.01);
  await page.mouse.down();
  await page.mouse.move(x + 40, y - 45, { steps: 5 });
  await page.mouse.up();
  const crop = await camera(page);
  assert.ok(crop.x > zoom.x && crop.y < zoom.y);
  assert.deepEqual(crop, await camera(page, 'a'));
  assert.equal(await page.getAttribute('#pair', 'data-active'), 'b');
  assert.deepEqual(await page.locator('#year').boundingBox(), slider);
  assert.equal(requests.filter(({ url }) => /\/\d{4}\.webp/.test(url)).length, 2);
  await page.click('#play');
  await page.waitForFunction(() => document.getElementById('stamp-b').textContent === '2026');
  assert.deepEqual(await camera(page), crop);
  await page.click('#picture-a');
  assert.equal(await page.getAttribute('#pair', 'data-active'), 'a');
  await page.click('#screen-mode');
  assert.deepEqual(await camera(page, 'a'), crop);
  await page.click('#screen-close');
  await page.waitForSelector('#timelapse:focus');
  assert.deepEqual(await camera(page), { scale: 1, x: 0, y: 0 });
  assert.ok(await page.isHidden('#camera'));
  assert.ok(await page.isHidden('dialog[open]'));
});

test('Yaroslavl camera pinches and pans on a phone without scaling the controls', async (t) => {
  const { page } = await session(t, {
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await page.addInitScript(() => Object.defineProperty(document, 'fullscreenEnabled', { value: false }));
  await page.goto(origin + '/yaroslavl#compare=1010,1525');
  await page.waitForSelector('#picture-b:enabled');
  await page.tap('#timelapse');
  const frame = await page.locator('#picture-b').boundingBox();
  const slider = await page.locator('#year').boundingBox();
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, ...points) =>
    cdp.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: points.map(([x, y], id) => ({ x: frame.x + x, y: frame.y + y, id })),
    });
  // Pointer moves for the two fingers arrive separately. A translation at
  // the minimum scale must not turn into a zoom after the first move clamps.
  await touch('touchStart', [100, 300], [200, 300]);
  await touch('touchMove', [150, 300], [250, 300]);
  await touch('touchMove', [100, 300], [200, 300]);
  await touch('touchEnd');
  assert.deepEqual(await camera(page), { scale: 1, x: 0, y: 0 });
  await touch('touchStart', [100, 300], [200, 300]);
  await touch('touchMove', [50, 320], [250, 320]);
  await touch('touchEnd');
  const zoom = await camera(page);
  assert.equal(zoom.scale, 2);
  assert.ok(Math.abs(zoom.x * frame.width + 150) < 1);
  assert.ok(Math.abs(zoom.y * frame.height + 280) < 1);
  assert.equal(await page.evaluate(() => window.visualViewport.scale), 1);
  assert.deepEqual(await page.locator('#year').boundingBox(), slider);
  await touch('touchStart', [120, 220]);
  await touch('touchMove', [200, 280]);
  await touch('touchCancel');
  const moved = await camera(page);
  assert.ok(moved.x > zoom.x && moved.y > zoom.y);
  await page.tap('#screen-mode');
  assert.deepEqual(await camera(page, 'a'), moved);
  await page.touchscreen.tap(slider.x + slider.width - 4, slider.y + slider.height / 2);
  await page.waitForFunction(() => document.getElementById('stamp-b').textContent === '2026');
  assert.deepEqual(await camera(page), moved);
  await page.tap('#camera-reset');
  assert.deepEqual(await camera(page), { scale: 1, x: 0, y: 0 });
  await cdp.detach();
});

const detailPath = /\/yaroslavl\/detail-/;

async function detailedPhoto(page, year, side = 'b') {
  await page.waitForFunction(
    ({ side, year }) => {
      const tiles = document.querySelectorAll('#picture-' + side + ' canvas');
      return (
        tiles.length > 0 && [...tiles].every((tile) => !tile.hidden && tile.dataset.year === String(year))
      );
    },
    { side, year }
  );
}

test('Yaroslavl resolves the 1745 church on a phone and requests only the visible area', async (t) => {
  const { page, requests } = await session(t, {
    viewport: { width: 360, height: 800 },
    deviceScaleFactor: 1.6,
    isMobile: true,
    hasTouch: true,
  });
  await page.addInitScript(() => Object.defineProperty(document, 'fullscreenEnabled', { value: false }));
  await page.goto(origin + '/yaroslavl#compare=1010,1745');
  await page.waitForSelector('#picture-b:enabled');
  await page.tap('#timelapse');
  const slider = await page.locator('#year').boundingBox();
  const box = await page.locator('#picture-b').boundingBox();
  assert.ok(!requests.some(({ url }) => detailPath.test(url)));
  // A 180 × 320 crop of the original photo starting at (454, 842).
  const x = box.x + (454 / 900) * box.width,
    y = box.y + (842 / 1600) * box.height;
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, d) =>
    cdp.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: d
        ? [
            { id: 0, x: x - d, y },
            { id: 1, x: x + d, y },
          ]
        : [],
    });
  await touch('touchStart', 20);
  await touch('touchMove', 120);
  await touch('touchEnd');
  await cdp.detach();
  assert.equal((await camera(page)).scale, 6);
  await detailedPhoto(page, 1745);
  const paths = requests.filter(({ url }) => detailPath.test(url)).map(({ url }) => new URL(url));
  assert.equal(paths.length, 6);
  assert.deepEqual(
    paths.map((url) => Number(url.pathname.split('-')[2])).sort((a, b) => a - b),
    [74, 75, 84, 85, 94, 95]
  );
  assert.ok(
    paths.every(
      (url) =>
        url.pathname.startsWith('/yaroslavl/detail-6-') && /^[a-f0-9]{16}$/.test(url.searchParams.get('v'))
    )
  );
  assert.equal(await page.locator('#picture-a canvas').count(), 0);
  assert.deepEqual(await page.locator('#year').boundingBox(), slider);

  // The actual composition must contain fine edges missing from a stretched
  // 1080px photograph. A CSS scale or a canvas copy alone fails this check.
  const [base, detail] = await page.locator('#picture-b').evaluate((frame) => {
    const box = frame.getBoundingClientRect();
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    ctx.canvas.width = 1080;
    ctx.canvas.height = 1920;
    function draw(source) {
      const r = source.getBoundingClientRect();
      ctx.drawImage(
        source,
        ((r.left - box.left) * 1080) / box.width,
        ((r.top - box.top) * 1920) / box.height,
        (r.width * 1080) / box.width,
        (r.height * 1920) / box.height
      );
    }
    function edges() {
      const pixels = ctx.getImageData(340, 900, 260, 320).data;
      let count = 0;
      for (let i = 4; i < pixels.length; i += 4) if (Math.abs(pixels[i + 1] - pixels[i - 3]) > 32) count++;
      return count;
    }
    draw(frame.querySelector('img'));
    const low = edges();
    frame.querySelectorAll('canvas').forEach(draw);
    return [low, edges()];
  });
  assert.ok(detail > base * 2 && detail > 300, `Fine detail missing: ${base} vs ${detail}`);
  await page.press('#year', 'End');
  await detailedPhoto(page, 2026);
  await page.tap('#camera-reset');
  assert.equal(await page.locator('.picture canvas').count(), 0);
});

test('Yaroslavl keeps slow detail synchronized and discards it on exit', async (t) => {
  const { page, requests } = await session(t);
  await page.goto(origin + '/yaroslavl#compare=1010,1010');
  await page.waitForSelector('#picture-b:enabled');
  await page.click('#timelapse');
  const pending = Promise.withResolvers();
  await page.route(detailPath, (route) => pending.resolve(route), { times: 1 });
  const firstDetail = page.waitForRequest(detailPath);
  for (let i = 0; i < 3; i++) await page.keyboard.press('=');
  await firstDetail;
  const paused = await pending.promise;
  assert.ok(paused.request().url().includes('detail-3-'));
  await page.press('#year', 'ArrowRight');
  await page.waitForFunction(() => document.querySelector('#stamp-b').textContent === '1015');
  assert.equal(new URL(paused.request().url()).origin, origin);
  await paused.continue();
  await detailedPhoto(page, 1010, 'a');
  await detailedPhoto(page, 1015);
  const names = requests.filter(({ url }) => detailPath.test(url)).map(({ url }) => url);
  assert.equal(names.length, new Set(names).size);
  await page.keyboard.press('0');

  const next = Promise.withResolvers();
  await page.route(detailPath, (route) => next.resolve(route), { times: 1 });
  const secondDetail = page.waitForRequest(detailPath);
  for (let i = 0; i < 3; i++) await page.keyboard.press('=');
  await secondDetail;
  const late = await next.promise;
  await page.click('#screen-close');
  assert.equal(new URL(late.request().url()).origin, origin);
  await late.continue();
  await page.waitForSelector('#timelapse:focus');
  assert.equal(await page.locator('.detail-layer').count(), 0);
  assert.equal(await page.textContent('#stamp-b'), '1015');
});

test('Yaroslavl keeps the medium crop while a slow network fetches the highest resolution', async (t) => {
  const { page } = await session(t, {
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2.625,
  });
  await page.addInitScript(() => Object.defineProperty(document, 'fullscreenEnabled', { value: false }));
  await page.goto(origin + '/yaroslavl#compare=1010,1065');
  await page.waitForSelector('#picture-b:enabled');
  await page.tap('#timelapse');
  for (let i = 0; i < 3; i++) await page.keyboard.press('=');
  await detailedPhoto(page, 1065);
  const previews = page.locator('#picture-b canvas[data-scale="3"]:not([hidden])');
  assert.ok(await previews.count());
  const release = Promise.withResolvers();
  const high = /\/yaroslavl\/detail-6-/;
  let queued = 0;
  await page.route(high, async (route) => {
    queued++;
    await release.promise;
    await route.fallback();
  });
  const start = page.waitForRequest(high);
  try {
    for (let i = 0; i < 3; i++) await page.keyboard.press('=');
    await start;
    assert.ok(await previews.count());
    assert.ok(queued <= 4);
  } finally {
    release.resolve();
  }
  await detailedPhoto(page, 1065);
  assert.equal(await previews.count(), 0);
  assert.ok(await page.locator('#picture-b canvas[data-scale="6"]:not([hidden])').count());
});

test('Yaroslavl restores the same pixels on a reverse seek and only repaints changed cells', async (t) => {
  const { page } = await session(t, {
    viewport: { width: 360, height: 800 },
    isMobile: true,
    hasTouch: true,
  });
  await page.goto(origin + '/yaroslavl#compare=1010,1040');
  await page.waitForSelector('#picture-b:enabled');
  await page.tap('#timelapse');
  for (let i = 0; i < 6; i++) await page.keyboard.press('=');
  await detailedPhoto(page, 1040);
  const pixels = () =>
    page.locator('#picture-b canvas').evaluateAll((tiles) =>
      Promise.all(
        tiles.map(async (tile) => {
          const bytes = tile.getContext('2d').getImageData(0, 0, tile.width, tile.height).data;
          return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)));
        })
      )
    );
  const before = await pixels();
  const counter = await page.evaluateHandle(() => {
    let count = 0;
    for (const tile of document.querySelectorAll('#picture-b canvas')) {
      const context = tile.getContext('2d');
      const draw = context.drawImage.bind(context);
      context.drawImage = (...args) => {
        count++;
        draw(...args);
      };
    }
    return () => count;
  });
  await page.press('#year', 'ArrowRight');
  await detailedPhoto(page, 1045);
  assert.notDeepEqual(await pixels(), before);
  const draws = await counter.evaluate((read) => read());
  // Only a few cells of the central crop change here. A full region has 360.
  assert.ok(draws > 0 && draws < 360, `Unexpected paint count: ${draws}`);
  await page.press('#year', 'ArrowLeft');
  await detailedPhoto(page, 1040);
  assert.deepEqual(await pixels(), before);
  await counter.dispose();
  // Browsers can drop a canvas backing store under memory pressure.
  const hidden = await page
    .locator('#picture-b canvas')
    .first()
    .evaluate((tile) => {
      tile.getContext('2d').clearRect(0, 0, tile.width, tile.height);
      tile.dispatchEvent(new Event('contextlost'));
      const hidden = tile.hidden;
      tile.dispatchEvent(new Event('contextrestored'));
      return hidden;
    });
  assert.ok(hidden);
  await detailedPhoto(page, 1040);
  assert.deepEqual(await pixels(), before);
});

test('Yaroslavl remains usable when detail is unavailable', async (t) => {
  const { page } = await session(t);
  await page.route(detailPath, (route) => route.fulfill({ status: 503, body: 'Unavailable' }));
  await page.goto(origin + '/yaroslavl#compare=1010,1745&view=curtain');
  await page.waitForSelector('#picture-b:enabled');
  await page.click('#timelapse');
  const failed = page.waitForResponse((r) => detailPath.test(r.url()) && r.status() === 503);
  for (let i = 0; i < 6; i++) await page.keyboard.press('=');
  await failed;
  await page.press('#year', 'Home');
  await page.waitForFunction(() => document.getElementById('stamp-b').textContent === '1010');
  assert.equal(await page.locator('.picture canvas:not([hidden])').count(), 0);
  assert.ok(await page.locator('#shot-b').evaluate((img) => img.complete && img.naturalWidth === 1080));
  assert.equal((await camera(page)).scale, 6);
  assert.ok(await page.isHidden('#failure'));
  await page.unroute(detailPath);
  await page.keyboard.press('0');
  for (let i = 0; i < 6; i++) await page.keyboard.press('=');
  await detailedPhoto(page, 1010, 'a');
  await detailedPhoto(page, 1010);
  assert.deepEqual(await camera(page, 'a'), await camera(page));
});

test('Yaroslavl camera keeps the curtain independent and resets on re-entry', async (t) => {
  const { page } = await session(t);
  await page.goto(origin + '/yaroslavl#compare=1911,1957&view=curtain');
  await page.waitForSelector('#picture-b:enabled');
  await page.click('#timelapse');
  await page.waitForSelector('#atlas:fullscreen');
  await page.keyboard.press('=');
  const zoom = await camera(page);
  assert.ok(zoom.scale > 1);
  assert.deepEqual(zoom, await camera(page, 'a'));
  const seam = await page.locator('#seam').boundingBox();
  await page.mouse.move(seam.x + seam.width / 2, seam.y + seam.height / 2);
  await page.mouse.down();
  await page.mouse.move(seam.x + 90, seam.y + seam.height / 2);
  await page.mouse.up();
  assert.ok(Number(await page.getAttribute('#seam', 'aria-valuenow')) > 50);
  assert.deepEqual(await camera(page), zoom);
  await page.click('#camera-out');
  assert.deepEqual(await camera(page), { scale: 1, x: 0, y: 0 });
  await page.click('#camera-in');
  await page.keyboard.press('0');
  assert.deepEqual(await camera(page), { scale: 1, x: 0, y: 0 });
  await page.click('#camera-in');
  await page.evaluate(() => document.exitFullscreen());
  await page.waitForSelector('#timelapse:focus');
  await page.click('#timelapse');
  await page.waitForSelector('#atlas:fullscreen');
  assert.deepEqual(await camera(page), { scale: 1, x: 0, y: 0 });
  await page.keyboard.press('=');
  assert.deepEqual(await camera(page), zoom);
});

test('Yaroslavl camera releases a drag on Escape without picking a building', async (t) => {
  const { page, requests } = await session(t);
  await page.goto(origin + '/yaroslavl#compare=1010,1525');
  await page.waitForSelector('#picture-b:enabled');
  await page.click('#timelapse');
  await page.waitForSelector('#atlas:fullscreen');
  await page.click('#camera-in');
  const frame = await page.locator('#picture-b').boundingBox();
  const x = frame.x + frame.width / 4,
    y = frame.y + frame.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 24, y + 18);
  await page.keyboard.press('Escape');
  await page.waitForSelector('#timelapse:focus');
  await page.mouse.up();
  // Wait for input processing, without depending on the pick request finishing.
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  assert.ok(await page.isHidden('dialog[open]'));
  assert.ok(!requests.some(({ url }) => url.includes('/yaroslavl/pick-')));
});

test('Yaroslavl returns focus if the player closes before native fullscreen starts', async (t) => {
  const { page, requests } = await session(t);
  await page.goto(origin + '/yaroslavl#compare=1010,1525');
  await page.waitForSelector('#picture-b:enabled');
  // Close in the same gesture, before the browser can deliver fullscreenchange.
  await page.evaluate(() => {
    window.fullscreenChanges = 0;
    document.addEventListener('fullscreenchange', () => window.fullscreenChanges++);
    document
      .getElementById('timelapse')
      .addEventListener('click', () => document.getElementById('screen-close').click(), {
        once: true,
      });
  });
  await page.click('#timelapse');
  await page.waitForFunction(() => window.fullscreenChanges === 2);
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  assert.ok(await page.isVisible('#timelapse:focus'));
  assert.ok(await page.isHidden('#screen-close'));
  assert.equal(await page.evaluate(() => document.fullscreenElement), null);
  await page.click('#timelapse');
  await page.waitForSelector('#atlas:fullscreen');
  assert.equal(await page.textContent('#stamp-b'), '1525');
  assert.equal(requests.filter(({ url }) => /\/\d{4}\.webp/.test(url)).length, 2);
});

async function releaseFrame(page, pending) {
  const response = page.waitForResponse(pending.request().url());
  await pending.continue();
  await (await response).finished();
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
}

test('Yaroslavl samples a moving slider and commits the released year ahead of a slow preview', async (t) => {
  const { page, requests } = await session(t);
  const preview = Promise.withResolvers();
  await page.route(/\/yaroslavl\/\d{4}\.webp/, (route) => {
    if (/\/(1010|1525|2026)\.webp/.test(route.request().url())) return route.continue();
    preview.resolve(route);
  });
  await page.clock.install({ time: new Date('2026-01-01T10:00:00Z') });
  await page.goto(origin + '/yaroslavl#compare=1010,1525');
  await page.waitForSelector('#picture-b:enabled');
  await page.click('#timelapse');
  await page.waitForSelector('#atlas:fullscreen');
  const bar = await page.locator('#year').boundingBox();
  await page.clock.pauseAt(new Date('2026-01-01T10:01:00Z'));
  const sample = page.waitForRequest(/\/yaroslavl\/\d{4}\.webp/);
  await page.mouse.move(bar.x + bar.width / 2, bar.y + bar.height / 2);
  await page.mouse.down();
  await page.locator('#year').evaluate((slider) => {
    for (let i = 1; i <= 20; i++) {
      setTimeout(() => {
        slider.valueAsNumber = i;
        slider.dispatchEvent(new Event('input'));
      }, 20 * i);
    }
  });
  await page.clock.runFor(400);
  await sample;
  assert.equal(requests.filter(({ url }) => /\/\d{4}\.webp/.test(url)).length, 3);
  const pending = await preview.promise;
  assert.equal(await page.textContent('#stamp-b'), '1525');
  assert.ok(await page.isVisible('#seek-year'));
  const previewYear = await page.textContent('#seek-year');
  assert.equal(await page.getAttribute('#year', 'aria-valuetext'), previewYear + ' год');
  await page.mouse.move(bar.x + bar.width - 2, bar.y + bar.height / 2);
  assert.equal(await page.textContent('#seek-year'), '2026');
  await page.mouse.up();
  await page.clock.resume();
  await page.waitForFunction(() => document.getElementById('stamp-b').textContent === '2026');
  assert.ok(await page.isHidden('#seek-year'));
  await releaseFrame(page, pending);
  assert.equal(await page.textContent('#stamp-b'), '2026');
  assert.match(page.url(), /#compare=1010,2026$/);
});

test('Yaroslavl pauses on the visible year even when a playback frame arrives late', async (t) => {
  const { page } = await session(t);
  const frame = Promise.withResolvers();
  await page.route('**/yaroslavl/1530.webp*', frame.resolve, { times: 1 });
  await page.goto(origin + '/yaroslavl#compare=1010,1525');
  await page.waitForSelector('#picture-b:enabled');
  await page.click('#timelapse');
  await page.press('#year', 'Space');
  const delayed = await frame.promise;
  assert.equal(await page.getAttribute('#year', 'aria-valuetext'), '1525 год');
  await page.press('#year', 'Space');
  assert.equal(await page.getAttribute('#play', 'aria-label'), 'Листать автоматически');
  await releaseFrame(page, delayed);
  assert.equal(await page.getAttribute('#year', 'aria-valuetext'), '1525 год');
  assert.equal(await page.textContent('#stamp-b'), '1525');
  assert.equal(await page.getAttribute('#picture-b', 'aria-busy'), 'false');
  assert.match(page.url(), /#compare=1010,1525$/);
});

test('Yaroslavl discards a pending timelapse frame on exit and recovers after a failed seek', async (t) => {
  const { page } = await session(t);
  const frame = Promise.withResolvers();
  await page.route('**/yaroslavl/2025.webp*', frame.resolve, { times: 1 });
  await page.goto(origin + '/yaroslavl');
  await page.waitForSelector('#picture-b:enabled');
  await page.click('#timelapse');
  await page.click('#back');
  const delayed = await frame.promise;
  await page.click('#screen-close');
  await page.waitForFunction(() => !document.fullscreenElement);
  assert.ok(await page.isVisible('#timelapse:focus'));
  await releaseFrame(page, delayed);
  assert.equal(await page.textContent('#stamp-b'), '2026');
  assert.equal(await page.getAttribute('#year', 'aria-valuetext'), '2026 год');
  assert.equal(await page.getAttribute('#picture-b', 'aria-busy'), 'false');
  assert.match(page.url(), /#compare=1010,2026$/);
  // Use a different year for the failure. The late 2025 image may already be cached.
  await page.route('**/yaroslavl/2020.webp*', (route) => route.fulfill({ status: 503 }), { times: 1 });
  await page.click('#timelapse');
  await page.press('#year', 'ArrowLeft');
  await page.waitForFunction(() => document.getElementById('stamp-b').textContent === '2025');
  await page.press('#year', 'ArrowLeft');
  await page.waitForSelector('#failure:not([hidden])');
  assert.match(await page.textContent('#failure'), /2020/);
  assert.equal(await page.getAttribute('#year', 'aria-valuetext'), '2025 год');
  assert.equal(await page.textContent('#stamp-b'), '2025');
  await page.click('#back');
  await page.waitForFunction(() => document.getElementById('stamp-b').textContent === '2020');
  assert.ok(await page.isHidden('#failure'));
  await page.evaluate(() => {
    const stamp = document.getElementById('stamp-b');
    const slider = document.getElementById('year');
    window.playedYears = [];
    new MutationObserver(() => {
      window.playedYears.push([stamp.textContent, slider.getAttribute('aria-valuetext')]);
    }).observe(stamp, { childList: true });
  });
  await page.click('#play');
  await page.waitForFunction(() => document.getElementById('stamp-b').textContent === '2026');
  assert.deepEqual(await page.evaluate(() => window.playedYears), [
    ['2025', '2025 год'],
    ['2026', '2026 год'],
  ]);
  assert.equal(await page.getAttribute('#play', 'aria-label'), 'Листать автоматически');
  await page.goto(origin + '/yaroslavl#compare=1911,1957&view=curtain');
  await page.waitForFunction(() => document.getElementById('stamp-b').textContent === '1957');
  assert.ok(await page.isHidden('#screen-close'));
  assert.equal(await page.getAttribute('html', 'data-view'), 'curtain');
});

test('Yaroslavl deep links open accessible plans and historical models', async (t) => {
  const { page } = await session(t);
  await page.goto(origin + '/Yaroslavl?from=map#volkov-1882');
  await page.waitForSelector('#story[open] #model[data-key="volkov-1882"][data-angle]');
  const target = new URL(page.url());
  assert.equal(target.pathname, '/yaroslavl');
  assert.equal(target.search, '?from=map');
  for (const [fragment, selector] of [
    ['rivers=1911&plan=50', '#underlay:not([hidden])'],
    ['veles', '#story.essay[open] #model[data-key="veles"][data-angle]'],
    ['kyiv', '#story.essay[open] #model[data-key="kyiv"][data-angle]'],
    ['floodway', '#story.essay[open] #model[data-key="floodway"][data-angle]'],
    ['32306', '#story[open] #marker:not([hidden])'],
    ['42546', '#story[open] #model[data-key="tram-bridge"][data-angle]'],
    ['3232', '#story[open] #model[data-key="american"][data-angle]'],
    ['object=american&year=1975', '#story[open] #model[data-key="american-two-tracks"][data-angle]'],
    ['uglich-bridge', '#story[open] #model[data-key="uglich-bridge"][data-angle]'],
    ['object=volkov&year=2026', '#story[open] #model[data-key="volkov-modern"][data-angle]'],
    ['uspensky', '#story[open] #marker:not([hidden])'],
    ['tikhon-19', '#story[open] #model[data-key="tikhon-19"][data-angle]'],
  ]) {
    await page.goto(origin + '/yaroslavl#' + fragment);
    await page.waitForSelector(selector);
    if (fragment === 'tikhon-19') {
      assert.deepEqual(await page.locator('#phases button').allTextContents(), [
        '1669',
        '1682',
        '1694',
        '1831',
        '1924',
        '2010',
      ]);
      await page.locator('#phases button', { hasText: '1924' }).click();
      await page.waitForSelector('#model[data-key="tikhon-20"][data-angle]');
      assert.equal(await page.textContent('#story-title'), 'Ильинско-Тихоновская церковь без главы');
      assert.equal(await page.textContent('#loc-year'), '1924');
    }
    await page.evaluate(axe.source);
    const violations = await page.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
        })
      ).violations.map(({ id, nodes }) => [id, nodes.map((n) => n.target)])
    );
    assert.deepEqual(violations, []);
    await page.goto('about:blank');
  }
});

test('a failed superseded frame cannot undo a later year on the atlas', async (t) => {
  const { page } = await session(t);
  const { promise: waiting, resolve } = Promise.withResolvers();
  await page.route('**/pereslavl/1137.webp', resolve);
  await page.goto(origin + '/pereslavl');
  await page.waitForSelector('#right[data-year="2026"]');
  const seek = (index) =>
    page.locator('#timeline').evaluate((slider, value) => {
      slider.valueAsNumber = value;
      slider.dispatchEvent(new Event('input'));
    }, index);
  await seek(1);
  const request = await waiting;
  await seek(2);
  await request.abort();
  await page.waitForSelector('#right-picture[aria-busy="false"]');
  assert.equal(await page.getAttribute('#right', 'data-year'), '1142');
  assert.equal(await page.textContent('#year-right'), '1142');
  assert.ok(await page.isHidden('#error'));
});

async function chat(page, selector) {
  const request = page.context().waitForEvent('request', (req) => req.url().startsWith('https://t.me/'));
  const popup = page.context().waitForEvent('page');
  await page.click(selector);
  const target = new URL((await request).url());
  await (await popup).close();
  assert.equal(target.origin + target.pathname, 'https://t.me/evieer');
  return target;
}

async function checkLinks(page) {
  const errors = await page.evaluate(async (walk) => {
    const problems = [];
    const targets = new Map([[location.pathname, document]]);
    for (const link of document.links) {
      if (link.origin !== location.origin) continue;
      if (!targets.has(link.pathname)) {
        const response = await fetch(link.pathname, { redirect: 'manual' });
        if (response.status !== 200) problems.push(link.href);
        const html = await response.text();
        targets.set(link.pathname, new DOMParser().parseFromString(html, 'text/html'));
      }
      if (!link.hash) continue;
      // The exact Strelka camera URL is exercised in the movement test above.
      const ids =
        link.href === location.origin + walk
          ? ['city-map', 'city-walk', 'city-run', 'city-fly']
          : [link.hash.slice(1)];
      if (ids.some((id) => !targets.get(link.pathname).getElementById(id))) problems.push(link.href);
    }
    return problems;
  }, strelkaWalk);
  assert.deepEqual(errors, []);
}

const catalogue = ['marketplace', 'direct', 'ai-code', 'php2shell', 'support'];
const submit = (page) => page.click('#answers [type="submit"]');
const focusId = (page) => page.evaluate(() => document.activeElement.id);
const answerFor = {
  marketplace: 'Полки на заказ',
  direct: 'Чистка мебели',
  'ai-code': 'После продления подписки нет доступа',
  php2shell: 'магазин.рф',
  support: 'Требуется сопровождение сайта мастерской',
};

test('all internal links resolve and a blocked brief leaves the examples and direct contact usable', async (t) => {
  const clean = await startLocalStudio();
  t.after(() => clean.close());
  const { page, requests } = await session(t, { base: clean.origin, block: ['/studio/request.js'] });
  for (const service of catalogue) {
    await page.goto(clean.origin + '/' + service);
    assert.equal(await page.locator('iframe, #brief:visible').count(), 0);
    assert.equal(
      await page.locator('.direct-contact [data-telegram]').getAttribute('href'),
      'https://t.me/evieer'
    );
    await checkLinks(page);
  }
  assert.ok(requests.every((request) => new URL(request.url).origin === clean.origin));
  assert.ok(requests.every((request) => !request.url.includes('/api/')));
  await page.goto(clean.origin + '/direct');
  await page.click('#other-examples summary');
  assert.match(await page.textContent('#shelves [role="status"]'), /83 × 27 см/);
  await page.click('[data-cta="hero"]');
  assert.equal((await chat(page, '#contact [data-telegram]')).search, '');
});

test('three independent direct examples recalculate in place and never prefill the actual request', async (t) => {
  const { page, goals, requests } = await session(t);
  await page.goto(origin + '/direct');
  await goals('studio_example', 0);
  assert.equal(await page.textContent('#total'), '6 200 ₽');
  assert.equal(await page.textContent('#order'), 'Уборка после ремонта, 50 м², 3 окна, ориентир 6 200 ₽');
  await page.focus('#windows');
  await page.keyboard.press('Space');
  assert.equal(await focusId(page), 'windows');
  assert.equal(await page.textContent('#total'), '5 000 ₽');
  assert.equal(await page.textContent('#order'), 'Уборка после ремонта, 50 м², ориентир 5 000 ₽');
  await page.click('#other-examples summary');
  assert.match(await page.textContent('#rental [role="status"]'), /15–17 января 2027, 2 ночи, 4 гостя.*\?$/);
  await page.check('[name="departure"][value="18"]');
  assert.match(await page.textContent('#rental [role="status"]'), /15–18 января 2027, 3 ночи, 4 гостя.*\?$/);
  assert.match(await page.textContent('#shelves [role="status"]'), /из дуба.*83 × 27 см/);
  await page.check('[name="wood"][value="ash"]');
  await page.click('#other-examples summary');
  await page.click('#other-examples summary');
  assert.match(await page.textContent('#shelves [role="status"]'), /из ясеня.*83 × 27 см.*\?$/);
  assert.match(await page.textContent('#rental [role="status"]'), /3 ночи/);
  assert.equal(await page.textContent('#total'), '5 000 ₽');
  assert.equal(await page.inputValue('#answer'), '');
  assert.equal(
    requests.some((req) => req.data || req.url.includes('t.me/')),
    false
  );
  await goals('studio_brief_start', 0);
  await page.fill('#answer', 'Хочу запросы на расчёт');
  await submit(page);
  assert.equal(await page.inputValue('#message'), briefs.direct.greeting + '\nХочу запросы на расчёт');
  assert.deepEqual(
    (await goals('studio_example', 3)).map((item) => item[3].niche),
    ['cleaning', 'rental', 'shelves']
  );
  await goals('studio_brief_start', 1);
});

for (const service of catalogue) {
  test('private editable draft, one isolated hit and only fixed event codes for /' + service, async (t) => {
    const { page, metrics, requests, goals } = await session(t);
    const last = briefs[service].questions.length - 1;
    const tail = '#detail-' + last;
    const intent = service === 'marketplace' ? { intent: 'review' } : {};
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text) => {
            window.copied = text;
          },
        },
      });
    });
    const cleanURL = origin + '/' + service;
    await page.goto(cleanURL + '?campaign=PRIVATE_STRING#PRIVATE_HASH');
    const calls = await metrics();
    assert.deepEqual(
      calls.map((c) => c.slice(0, 2)),
      [
        [12345, 'init'],
        [12345, 'hit'],
      ]
    );
    assert.equal(await page.evaluate(() => typeof window.ym), 'undefined');
    const frame = page.frame({ url: origin + '/studio/counter.html' });
    assert.equal(await frame.evaluate(() => window.origin), 'null');
    await assert.rejects(
      frame.evaluate(() => parent.document.getElementById('answer')),
      /SecurityError|Blocked a frame/
    );
    assert.equal(await frame.evaluate(() => document.referrer), '');
    assert.equal(calls[0][2].url, cleanURL);
    assert.equal(calls[0][2].defer, true);
    assert.equal(calls[0][2].disableFormAnalytics, true);
    assert.equal(calls[1][2], cleanURL);
    for (const key of ['webvisor', 'clickmap', 'trackLinks', 'trackHash'])
      assert.equal(calls[0][2][key], false);
    const target = { 'ai-code': 'cases', php2shell: 'provider', support: 'report' }[service] ?? 'examples';
    await page.click('[data-cta="' + target + '"]');
    const sample = {
      marketplace: 'shelves',
      direct: 'cleaning',
      'ai-code': 'yarkiberseason',
      php2shell: 'provider',
      support: 'monthly-report',
    }[service];
    if (service === 'direct') {
      await page.uncheck('#windows');
      await page.check('#windows');
    } else if (service === 'marketplace') {
      await page.click('[data-length="100"]');
      await page.click('[data-wood="ash"]');
    } else if (service === 'ai-code') {
      await page.click('#case-1-story summary');
      assert.ok(await page.isVisible('#case-1-story p'));
    } else if (service === 'support') {
      assert.equal(new URL(page.url()).hash, '#report');
      assert.ok(await page.isVisible('.report-results'));
      await page.click('#method summary');
      assert.ok(await page.isVisible('#method p'));
    } else {
      await page.waitForSelector('#provider[open]');
      assert.ok(await page.isVisible('#hosting-question'));
    }
    assert.deepEqual((await goals('studio_example', 1))[0][3], { service, niche: sample });
    await page.click('[data-cta="hero"]');
    await submit(page);
    assert.equal(await page.textContent('#answer-error'), briefs[service].error);
    assert.equal(await focusId(page), 'answer');
    await goals('studio_brief_start', 0);
    if (service === 'php2shell') {
      for (const bad of [
        'https://магазин.рф',
        'user:pass@магазин.рф',
        'магазин.рф/x',
        'магазин.рф?k=v',
        'магазин.рф#x',
      ]) {
        await page.fill('#answer', bad);
        await submit(page);
        assert.equal(await page.textContent('#answer-error'), briefs[service].error);
      }
    }
    const answer =
      service === 'direct'
        ? 'https://пример.рф/мойка?запрос=STUDIO_PRIVATE_78&три=окна#ответ'
        : answerFor[service];
    await page.fill('#answer', '  ' + answer + '  ');
    await page.click('#details summary');
    await page.fill('#detail-1', ' STUDIO_PRIVATE_78 ');
    await page.fill(tail, 'вечером');
    await page.click('#details summary');
    await submit(page);
    const draft = await page.inputValue('#message');
    assert.equal(await focusId(page), 'message');
    assert.equal(
      draft,
      [
        briefs[service].greeting,
        answer,
        briefs[service].questions[1] + ' STUDIO_PRIVATE_78',
        briefs[service].questions[last] + ' вечером',
      ].join('\n')
    );
    const edited = draft + '\n& # <i>мои правки</i>';
    await page.fill('#message', edited);
    await page.click('#edit');
    await submit(page);
    assert.equal(await page.inputValue('#message'), edited);
    await goals('studio_draft_ready', 1);
    if (service === 'php2shell') {
      await page.click('#copy-hosting');
      assert.equal(await page.evaluate(() => window.copied), await page.textContent('#hosting-question'));
      assert.equal(await page.inputValue('#message'), edited);
      await goals('studio_copy', 0);
      assert.equal(
        await page.getAttribute('.direct-contact [href^="mailto:"]', 'href'),
        'mailto:R.talyutin@gmail.com'
      );
      // Capture and cancel mailto before it can leave the test browser.
      await page.evaluate(() => {
        window.navigation.addEventListener('navigate', (event) => {
          if (!event.destination.url.startsWith('mailto:')) return;
          event.preventDefault();
          window.letter = event.destination.url;
        });
      });
      await page.click('#email-request');
      const email = new URL(await page.evaluate(() => window.letter));
      assert.equal(email.protocol, 'mailto:');
      assert.equal(email.pathname, 'R.talyutin@gmail.com');
      assert.deepEqual(
        [...email.searchParams],
        [
          ['subject', 'Обновление PHP для 1С-Битрикс'],
          ['body', edited],
        ]
      );
      assert.equal(await page.inputValue('#message'), edited);
      await goals('studio_tg', 0);
    }
    await page.click('#copy');
    assert.equal(await page.evaluate(() => window.copied), edited);
    assert.equal(await page.textContent('#copy-status'), 'Скопировано');
    assert.doesNotMatch(JSON.stringify(requests), /STUDIO_PRIVATE_78|пример\.рф|магазин\.рф|xn--|t\.me\//);
    assert.ok(!page.url().includes('STUDIO_PRIVATE_78'));
    assert.doesNotMatch(
      await page.evaluate(() =>
        JSON.stringify([localStorage, sessionStorage, Array.from(document.links, (a) => a.href)])
      ),
      /STUDIO_PRIVATE_78|магазин\.рф|правки/
    );
    assert.deepEqual([...(await chat(page, '#open-chat')).searchParams], [['text', edited]]);
    assert.equal((await chat(page, '.header-chat')).search, '');
    assert.deepEqual(
      (await goals('studio_tg', 2)).map((args) => args[3]),
      [
        { service, mode: 'draft', ...intent },
        { service, mode: 'direct' },
      ]
    );
    assert.deepEqual((await goals('studio_copy', 1))[0][3], { service, mode: 'draft', ...intent });
    await page.click('#edit');
    await page.click('#details summary');
    assert.equal(await page.inputValue(tail), 'вечером');
    await page.fill(tail, 'утром');
    await submit(page);
    assert.equal(await focusId(page), 'warning');
    await page.click('#keep');
    assert.equal(await page.inputValue('#message'), edited);
    await page.click('#edit');
    assert.equal(await page.inputValue(tail), 'утром');
    if (service === 'marketplace') await page.fill(tail, 'днём');
    await submit(page);
    await page.click('#replace');
    assert.equal(
      await page.inputValue('#message'),
      draft.replace('вечером', service === 'marketplace' ? 'днём' : 'утром')
    );
    await goals('studio_draft_ready', 2);
    await goals('studio_brief_start', 1);
    assert.deepEqual(
      (await goals('studio_cta', 2)).map((args) => args[3]),
      [
        { place: 'hero', target, service },
        { place: 'hero', target: 'contact', service },
      ]
    );
    await page.evaluate(() => {
      for (const key of ['example', 'telegram'])
        document.dispatchEvent(new CustomEvent('studio:' + key, { detail: 'STUDIO_PRIVATE_78' }));
    });
    const all = await metrics();
    assert.equal(all.filter((args) => args[1] === 'hit').length, 1);
    const reached = all.filter((args) => args[1] === 'reachGoal');
    assert.ok(reached.every((args) => args[3].service === service));
    assert.deepEqual([...new Set(reached.map((args) => args[2]))].sort(), [
      'studio_brief_start',
      'studio_copy',
      'studio_cta',
      'studio_draft_ready',
      'studio_example',
      'studio_tg',
    ]);
    assert.doesNotMatch(
      JSON.stringify(all),
      /STUDIO_PRIVATE_78|PRIVATE_STRING|PRIVATE_HASH|вечером|пример|правки|окна|магазин|xn--|contact#|https:\/\/t.me/
    );
    await page.reload();
    for (const id of ['answer', 'detail-1', tail.slice(1), 'message'])
      assert.equal(await page.inputValue('#' + id), '');
    assert.ok(await page.isHidden('#draft'));
  });
}

test(
  'real Metrica tag is isolated on all five pages with one view, six goal types and no form data',
  {
    skip:
      !process.env.METRIKA_TAG_FILE && 'Supply a local tag.js snapshot to exercise the provider SDK offline',
  },
  async (t) => {
    const counterScript = await readFile(process.env.METRIKA_TAG_FILE);
    for (const service of catalogue) {
      const { page, context, requests } = await session(t, { counterScript });
      const cleanURL = origin + '/' + service;
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: { writeText: async () => {} },
        });
      });
      const pageUrl = (request) => new URL(request).searchParams.get('page-url');
      const goal = (name) => 'goal://127.0.0.1/' + name;
      const view = context.waitForEvent(
        'request',
        (req) => pageUrl(req.url()) === cleanURL && !new URL(req.url()).searchParams.has('nohit')
      );
      await page.goto(cleanURL + '?campaign=PRIVATE_STRING#top');
      await view;
      await page.click('.hero-actions .text-link');
      if (service === 'direct') await page.uncheck('#windows');
      if (service === 'marketplace') await page.click('[data-length="100"]');
      await page.click('[data-cta="hero"]');
      await page.click('#details summary');
      await page.fill('#detail-0', 'CITY_AUDIT_1288');
      const marker = service === 'php2shell' ? 'studio-audit-456.example.test' : 'STUDIO_AUDIT_456';
      const answer = ['marketplace', 'direct', 'support'].includes(service)
        ? `https://example.test/путь?x=${marker}&b=7#контакт`
        : marker;
      await page.fill('#answer', answer);
      await page.fill('#detail-1', 'TASK_AUDIT_755');
      await page.click('#answers [type="submit"]');
      await page.fill('#message', (await page.inputValue('#message')) + '\nMESSAGE_AUDIT_899');
      await page.click('#copy');
      const telegram = context.waitForEvent('request', (req) => pageUrl(req.url()) === goal('studio_tg'));
      const target = await chat(page, '#open-chat');
      await telegram;
      assert.equal(target.searchParams.get('text'), await page.inputValue('#message'));
      for (const token of ['CITY_AUDIT_1288', marker, 'TASK_AUDIT_755', 'MESSAGE_AUDIT_899']) {
        assert.ok(target.searchParams.get('text').includes(token));
      }
      const external = requests.filter((req) => new URL(req.url).hostname.startsWith('mc.yandex.'));
      assert.doesNotMatch(
        JSON.stringify(external),
        /PRIVATE_STRING|_AUDIT_|studio-audit-456|t\.me|webvisor|clickmap/
      );
      const watched = external.filter((req) => new URL(req.url).pathname.startsWith('/watch/'));
      const hits = watched.filter((req) => !new URL(req.url).searchParams.has('nohit'));
      assert.deepEqual(
        hits.map((req) => pageUrl(req.url)).sort(),
        [
          cleanURL,
          goal('studio_cta'),
          goal('studio_example'),
          goal('studio_cta'),
          goal('studio_brief_start'),
          goal('studio_draft_ready'),
          goal('studio_copy'),
          goal('studio_tg'),
        ].sort()
      );
    }
  }
);

test('mobile marketplace validation preserves full input, failed copy selects text, long links open an empty chat', async (t) => {
  const { page, goals } = await session(t, {
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async () => {
          throw Error('denied');
        },
      },
    });
  });
  await page.goto(origin + '/marketplace');
  const submit = () => page.click('#answers [type="submit"]');
  await page.tap('[data-cta="hero"]');
  await submit();
  assert.equal(await page.textContent('#answer-error'), briefs.marketplace.error);
  assert.equal(await focusId(page), 'answer');
  await page.fill('#answer', 'javascript:void(0)');
  await submit();
  assert.match(await page.textContent('#answer-error'), /https:\/\/ или http:\/\//);
  await page.fill('#answer', 'т'.repeat(700) + '🏡');
  await page.click('#details summary');
  await page.fill('#detail-2', 'я'.repeat(250) + '🏡');
  await page.click('#details summary');
  await submit();
  assert.equal(await focusId(page), 'answer');
  assert.match(await page.textContent('#answer-error'), /700/);
  assert.match(await page.textContent('#detail-2-error'), /250/);
  assert.equal((await page.inputValue('#answer')).match(/./gu).length, 701);
  assert.equal((await page.inputValue('#detail-2')).match(/./gu).length, 251);
  await page.fill('#answer', 'ю'.repeat(699) + '🏡');
  await page.click('#details summary');
  await submit();
  assert.equal(await focusId(page), 'detail-2');
  assert.ok(await page.isVisible('#detail-2-error'));
  await goals('studio_draft_ready', 0);
  await page.fill('#detail-2', 'д'.repeat(249) + '🏡');
  await page.click('#details summary');
  await submit();
  assert.ok((await page.inputValue('#message')).includes('ю'.repeat(699) + '🏡'));
  assert.ok((await page.inputValue('#message')).includes('д'.repeat(249) + '🏡'));
  await page.fill('#message', 'Запрос на доставку');
  assert.ok(await page.isHidden('#long-draft'));
  await page.click('#copy');
  const selection = await page
    .locator('#message')
    .evaluate((el) => el.value.slice(el.selectionStart, el.selectionEnd));
  assert.equal(selection, await page.inputValue('#message'));
  assert.match(await page.textContent('#copy-status'), /вручную/);
  await goals('studio_copy', 0);
  const long = 'ю'.repeat(320);
  await page.fill('#message', long);
  assert.equal(await page.isVisible('#long-draft'), true);
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    'long draft fits the mobile viewport'
  );
  assert.equal((await chat(page, '#open-chat')).search, '');
  assert.equal(await page.inputValue('#message'), long);
  assert.deepEqual(
    (await goals('studio_tg', 1)).map((args) => args[3]),
    [{ mode: 'direct', service: 'marketplace', intent: 'review' }]
  );
  await page.fill('#message', '');
  assert.ok(await page.isDisabled('#copy'));
  assert.ok(await page.isDisabled('#open-chat'));
});

test('duplicate or late clipboard completions do not overwrite new edits', async (t) => {
  const { page, goals } = await session(t);
  await page.addInitScript(() => {
    window.writes = 0;
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: () =>
          new Promise((resolve) => {
            window.writes++;
            window.releaseWrite = resolve;
          }),
      },
    });
  });
  await page.goto(origin + '/direct');
  await page.fill('#answer', 'Первый текст');
  await page.click('#answers [type="submit"]');
  await page.locator('#copy').evaluate((el) => {
    el.click();
    el.click();
  });
  assert.equal(await page.evaluate(() => window.writes), 1);
  await goals('studio_copy', 0);
  await page.fill('#message', 'Новый текст');
  await page.evaluate(() => window.releaseWrite());
  assert.equal(await page.textContent('#copy-status'), '');
  await goals('studio_copy', 1);
});

test('JS disabled, blocked storage, missing modules, forced colors and reduced motion preserve meaningful content', async (t) => {
  const { page: plain } = await session(t, { javaScriptEnabled: false });
  for (const service of catalogue) {
    await plain.goto(origin + '/' + service);
    assert.ok(await plain.locator('#headline').isVisible());
    assert.ok(await plain.locator('#pricing').isVisible());
    assert.ok(await plain.locator('#cat img').isVisible());
    assert.equal(
      await plain.locator('#brief:visible, button:visible, input:visible,textarea:visible').count(),
      0
    );
    assert.equal(
      await plain.locator('.direct-contact [data-telegram]').getAttribute('href'),
      'https://t.me/evieer'
    );
    assert.equal(await plain.locator('details details').count(), 0);
    if (service === 'marketplace') assert.equal(await plain.textContent('#mp-total'), '4 300 ₽');
    if (service === 'ai-code') assert.ok(await plain.isVisible('#case-1 .outcome'));
    if (service === 'support') {
      assert.equal((await plain.textContent('#pricing div')).trim(), 'от 9 900 ₽ в месяц');
      assert.equal(await plain.locator('.support-scope dt:visible').count(), 3);
      assert.equal(await plain.locator('.report-results dd:visible').count(), 3);
      await plain.click('#method summary');
      assert.ok(await plain.isVisible('#method p'));
    }
    if (service === 'php2shell') {
      await plain.click('#provider summary');
      assert.ok(await plain.isVisible('#hosting-question'));
      assert.ok(await plain.isVisible('.direct-contact [href^="mailto:"]'));
    }
    if (service === 'direct') {
      assert.equal(await plain.textContent('#total'), '6 200 ₽');
      await plain.click('#faq-ai summary');
      assert.ok(await plain.locator('#faq-ai p').isVisible());
      await plain.click('#other-examples summary');
      assert.ok(await plain.isVisible('#rental p'));
      assert.ok(await plain.isVisible('#shelves p'));
    }
  }
  const { page } = await session(t, {
    block: ['/ai-code-matrix/cat.js', '/metrika/tag.js'],
    reducedMotion: 'no-preference',
  });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw Error('Denied');
      },
    });
  });
  await page.goto(origin + '/#faq-ai');
  await page.waitForURL(origin + '/direct#faq-ai');
  await page.waitForSelector('#faq-ai[open]');
  assert.equal(await page.locator('#faq-ai').getAttribute('open'), '');
  await page.evaluate(() => {
    location.hash = 'faq-site';
  });
  await page.waitForURL(origin + '/direct#faq-site');
  assert.ok(await page.isVisible('#answer'));
  await page.click('#matrix-theme-toggle');
  assert.equal(await page.getAttribute('html', 'data-matrix-theme'), 'light');
  assert.equal(await page.getAttribute('meta[name="theme-color"]', 'content'), '#f6f9f5');
  assert.ok(await page.locator('#cat img').isVisible());
  await page.fill('#answer', 'Доставка');
  await page.click('#answers [type="submit"]');
  assert.ok((await chat(page, '#open-chat')).searchParams.has('text'));
  const { page: staticPage } = await session(t);
  await staticPage.goto(origin + '/direct');
  assert.equal(await staticPage.locator('.matrix-portrait, canvas').count(), 0);
  await staticPage.emulateMedia({ reducedMotion: 'no-preference', forcedColors: 'active' });
  assert.equal(await staticPage.locator('.matrix-portrait, canvas').count(), 0);
  assert.ok(await staticPage.locator('#cat img').isVisible());
});

test('motion is confined to the portrait and stops when the stage is out of view', async (t) => {
  const { page } = await session(t, { reducedMotion: 'no-preference' });
  await page.goto(origin + '/direct');
  await page.waitForSelector('.cat-stage .code-rain');
  await page.mouse.move(1100, 360);
  await page.waitForSelector('.cat-stage .matrix-portrait');
  const initial = await page.getAttribute('#iris-left', 'd');
  await page.mouse.move(80, 175);
  await page.waitForFunction((d) => document.querySelector('#iris-left').getAttribute('d') !== d, initial);
  assert.equal(await page.locator('canvas').count(), 1);
  assert.deepEqual(
    await page.locator('.cat-stage').boundingBox(),
    await page.locator('.code-rain').boundingBox()
  );
  await page.click('[data-cta="examples"]');
  await page.waitForSelector('.matrix-portrait', { state: 'detached' });
  assert.equal(await page.locator('canvas').count(), 0);
  await page.click('#other-examples summary');
  await page.check('[name="departure"][value="18"]');
  assert.equal(
    await page.locator('#shelves').evaluate((panel) => panel.getAnimations({ subtree: true }).length),
    0
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForSelector('.code-rain');
  await page.mouse.move(800, 360);
  await page.waitForSelector('.matrix-portrait');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForSelector('.matrix-portrait', { state: 'detached' });
  assert.ok(await page.locator('#cat img').isVisible());
});

test('a touchscreen scroll leaves the cat still, a deliberate tap wakes it, and forced colors stop it', async (t) => {
  const { page, context } = await session(t, {
    viewport: { width: 390, height: 844 },
    reducedMotion: 'no-preference',
    isMobile: true,
    hasTouch: true,
  });
  await page.goto(origin + '/direct');
  await page.waitForSelector('.cat-stage .code-rain');
  const touch = await context.newCDPSession(page);
  const drag = (type, y) =>
    touch.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: y ? [{ x: 190, y }] : [],
    });
  await drag('touchStart', 783);
  await drag('touchMove', 757);
  await drag('touchMove', 721);
  await drag('touchEnd');
  await page.waitForFunction(() => window.scrollY > 0);
  assert.equal(await page.locator('.matrix-portrait').count(), 0);
  await page.tap('#cat');
  await page.waitForSelector('.matrix-portrait');
  await page.emulateMedia({ forcedColors: 'active' });
  await page.waitForSelector('.code-rain, .matrix-portrait', { state: 'detached' });
  assert.ok(await page.locator('#cat img').isVisible());
});

test('legacy Dashboard links retain the fragment, serve without JavaScript and keep filter and Back navigation', async (t) => {
  const path = '/?work=dashboard&mode=reveal#works';
  const { page } = await session(t);
  await page.goto(origin + path);
  await page.waitForSelector('#case-dialog[open] #case-title');
  assert.equal(page.url(), origin + '/portfolio' + path.slice(1));
  assert.equal(await page.textContent('#case-title'), 'Dashboard');
  await page.click('#close-case');
  assert.equal(page.url(), origin + '/portfolio#works');
  await page.click('[data-filter="systems"]');
  assert.equal(await page.locator('[data-project]:visible').count(), 1);
  await page.click('[data-project="dashboard"]');
  await page.waitForSelector('#case-title');
  await page.goBack();
  assert.equal(await page.isVisible('#case-dialog'), false);
  assert.equal(page.url(), origin + '/portfolio#works');
  await page.click('[data-filter="all"]');
  assert.equal(await page.locator('[data-project]:visible').count(), 2);
  const { page: noJs } = await session(t, { javaScriptEnabled: false });
  await noJs.goto(origin + '/index.html' + path.slice(1));
  assert.equal(noJs.url(), origin + '/portfolio' + path.slice(1));
  assert.equal(await noJs.textContent('#selected-case-title'), 'Dashboard');
  await noJs.click('.case-fallback-close');
  assert.equal(noJs.url(), origin + '/portfolio#works');
  assert.equal(await noJs.isVisible('#selected-case'), false);
});

test('the studio code page and Matrix keep independent cases, Telegram drafts and hits', async (t) => {
  const { page, metrics } = await session(t);
  for (const path of ['/ai-code', '/ai-code-matrix']) {
    await page.goto(origin + path);
    assert.ok(await page.locator('#cases').isVisible());
    assert.equal(await page.getAttribute('link[rel="canonical"]', 'href'), 'https://talyutin.ru' + path);
    if (path === '/ai-code-matrix') {
      const hits = await page.evaluate(() =>
        (window.ym.a ?? []).filter((call) => call[1] === 'hit').map((call) => [call[0], call[2]])
      );
      assert.deepEqual(hits, [
        [113739633, origin + path],
        [12345, origin + path],
      ]);
      assert.equal(await page.locator('[src^="/studio/"]').count(), 0);
      await page.locator('#diagnosis-controls label').first().click();
      await page.click('#show-result');
      await page.click('#diagnosis-result [data-topic="personal"]');
      const link = new URL(await page.getAttribute('#composer [data-telegram="personal"]', 'href'));
      assert.equal(link.searchParams.get('text'), await page.textContent('#composer .draft-text'));
      assert.equal(link.origin + link.pathname, 'https://t.me/evieer');
    } else {
      assert.equal((await metrics())[1][2], origin + path);
      assert.equal(await page.locator('#diagnosis-controls,.case-card').count(), 0);
      assert.equal(await page.getAttribute('#request [data-telegram]', 'href'), 'https://t.me/evieer');
      assert.ok(await page.isVisible('#case-1 .outcome'));
      assert.ok(await page.isVisible('#case-2'));
    }
  }
});

test('keyboard navigation reaches the brief, details, errors and editable draft in reading order', async (t) => {
  const { page } = await session(t);
  await page.goto(origin + '/direct');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.className), 'skip');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.cta), 'hero');
  await page.keyboard.press('Enter');
  await page.waitForURL(origin + '/direct#contact');
  await page.keyboard.press('Tab');
  assert.equal(await focusId(page), 'answer');
  await page.keyboard.insertText('Нужны заявки на уборку');
  await page.keyboard.press('Tab');
  assert.ok(await page.locator('#details summary:focus-visible').count());
  await page.keyboard.press('Space');
  await page.keyboard.press('Tab');
  assert.equal(await focusId(page), 'detail-0');
  await page.keyboard.insertText('Ярославль');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  assert.equal(await focusId(page), 'message');
  assert.match(await page.inputValue('#message'), /Ярославль/);
  await page.click('#matrix-theme-toggle');
  assert.match(await page.inputValue('#message'), /Ярославль/);
  await page.reload();
  assert.equal(await page.getAttribute('html', 'data-matrix-theme'), 'light');
  assert.equal(await page.inputValue('#answer'), '');
  assert.equal(await page.inputValue('#detail-0'), '');
});

test('each catalogue entry and carousel example opens the right service and supports Back', async (t) => {
  const { page } = await session(t);
  await page.goto(origin + '/#services');
  const anchors = {
    marketplace: 'examples',
    direct: 'examples',
    'ai-code': 'cases',
    php2shell: 'scope',
    support: 'report',
  };
  for (const service of catalogue) {
    await page.click('#services a[href="/' + service + '"]');
    await page.waitForURL(origin + '/' + service);
    assert.ok(await page.isVisible('#headline'));
    await page.goBack();
    await page.waitForURL(origin + '/#services');
    await page.click('[data-pick="' + service + '"]');
    const fragment = anchors[service];
    await page.click('[data-slide="' + service + '"] .text-link');
    await page.waitForURL(origin + '/' + service + '#' + fragment);
    assert.ok(
      await page.locator('#' + fragment).evaluate((el) => el.getBoundingClientRect().top < innerHeight)
    );
    await page.click('.masthead a[href="/#services"]');
    await page.waitForURL(origin + '/#services');
    await checkCatalogue(page);
  }
});

test('the optional support offer is reachable from all four services and keeps the monthly brief separate', async (t) => {
  const { page } = await session(t, { viewport: { width: 360, height: 740 }, hasTouch: true });
  for (const service of catalogue.filter((key) => key !== 'support')) {
    await page.goto(origin + '/' + service);
    const link = page.locator('main a[href="/support"]');
    assert.equal(await link.count(), 1);
    assert.ok(await link.isVisible());
    assert.match(await link.innerText(), /от 9 900 ₽\/мес\./);
    assert.equal(await page.locator('footer a[href="/support"]').count(), 1);
    await link.click();
    await page.waitForURL(origin + '/support');
    assert.equal((await page.textContent('#pricing div')).trim(), 'от 9 900 ₽ в месяц');
    await page.goBack();
    await page.waitForURL(origin + '/' + service);
  }
  await page.click('footer a[href="/support"]');
  await page.waitForURL(origin + '/support');
  await page.click('[data-cta="report"]');
  await page.click('#method summary');
  await page.click('[data-cta="hero"]');
  await page.fill('#answer', 'https://пример.рф');
  await submit(page);
  assert.equal(
    await page.inputValue('#message'),
    'Здравствуйте! Хочу обсудить ежемесячное сопровождение сайта.\nhttps://пример.рф'
  );
});

test('the Bitrix hosting question can be selected manually even when the clipboard is denied', async (t) => {
  const { page, goals } = await session(t);
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.goto(origin + '/php2shell#provider');
  await page.click('#copy-hosting');
  assert.match(await page.textContent('#hosting-status'), /вручную/);
  assert.equal(
    await page.evaluate(() => getSelection().toString()),
    await page.textContent('#hosting-question')
  );
  assert.equal(await page.inputValue('#answer'), '');
  await goals('studio_brief_start', 0);
  await goals('studio_copy', 0);
});

test('direct, repeated and history links reveal the correct question and focus its summary', async (t) => {
  const { page } = await session(t);
  const check = async (id) => {
    await page.waitForSelector('#' + id + '[open] > summary:focus', { timeout: 3000 });
    assert.ok(
      await page.locator('#' + id + ' summary').evaluate((el) => {
        const r = el.getBoundingClientRect();
        return r.top >= -1 && r.bottom <= innerHeight + 1;
      }),
      id
    );
  };
  for (const [service, anchor, id] of [
    ['direct', 'faq-ai', 'faq-ai'],
    ['direct', 'rental', 'other-examples'],
    ['direct', 'shelves', 'other-examples'],
    ['direct', 'faq-marketplace', 'faq-ai'],
    ['direct', 'discovery-example', 'faq-ai'],
    ['direct', 'faq-updates', 'maintenance'],
    ['marketplace', 'maintenance', 'maintenance'],
    ['marketplace', 'faq-updates', 'maintenance'],
    ['marketplace', 'quantity', 'details'],
    ['ai-code', 'access', 'team'],
    ['ai-code', 'team', 'team'],
    ['ai-code', 'case-1-story', 'case-1-story'],
    ['support', 'visibility', 'visibility'],
    ['support', 'method', 'method'],
    ['php2shell', 'questions', 'provider'],
    ['php2shell', 'provider', 'provider'],
  ]) {
    await page.goto(origin + '/' + service + '#' + anchor);
    await check(id);
  }
  await page.click('#provider summary');
  assert.ok(await page.isHidden('#hosting-question'));
  await page.click('[data-cta="provider"]');
  await check('provider');
  await page.click('#provider summary');
  await page.click('[data-cta="hero"]');
  await page.waitForURL('**/php2shell#request');
  await page.goBack();
  await check('provider');
  await page.goto(origin + '/?src=test#faq-ai');
  await page.waitForURL(origin + '/direct?src=test#faq-ai');
  await check('faq-ai');
  await page.evaluate(() => {
    location.hash = 'shelves';
  });
  await check('other-examples');
  await page.evaluate(() => {
    location.hash = 'faq%2Dupdates';
  });
  await check('maintenance');
});

test('both themes reflow at the breakpoints, short screens, double text size and zoom equivalents', async (t) => {
  const { page } = await session(t);
  for (const service of catalogue) {
    await page.goto(origin + '/' + service);
    await page.evaluate(() => document.fonts.ready);
    for (const theme of ['dark', 'light']) {
      if ((await page.getAttribute('html', 'data-matrix-theme')) !== theme)
        await page.click('#matrix-theme-toggle');
      assert.equal(await page.getAttribute('html', 'data-matrix-theme'), theme);
      await page.evaluate(() => {
        window.scrollTo(0, 0);
        for (const d of document.querySelectorAll('details')) d.open = false;
      });
      for (const [width, height] of [
        [360, 740],
        [390, 844],
        [1440, 900],
      ]) {
        await page.setViewportSize({ width, height });
        const data = await page.evaluate(() => {
          const rect = (selector) => document.querySelector(selector).getBoundingClientRect();
          const words = (selector) =>
            document
              .querySelector(selector)
              .innerText.split(/\s+/)
              .filter((w) => /\p{L}/u.test(w)).length;
          const hero = rect('.hero'),
            title = rect('h1'),
            cat = rect('.portrait'),
            cta = rect('[data-cta="hero"]');
          return {
            hero: words('.hero'),
            total: words('main'),
            bottom: cta.bottom,
            catAbove: cat.bottom <= title.top,
            catRight: cat.left >= title.right,
            full: Math.abs(cta.width - hero.width) < 1,
          };
        });
        assert.ok(data.bottom <= height, service + ' ' + width + ' CTA ' + data.bottom);
        if (width < 600) {
          assert.ok(data.catAbove && data.full, service + ' mobile hero');
          // The marketplace and support offers disclose the commercial terms and report method.
          const [heroLimit, totalLimit] =
            service === 'marketplace' ? [105, 480] : service === 'support' ? [65, 285] : [65, 220];
          assert.ok(
            data.hero <= heroLimit && data.total <= totalLimit,
            service + ' reading length ' + JSON.stringify(data)
          );
        } else assert.ok(data.catRight, service + ' desktop portrait');
      }
      await page.evaluate(() => {
        for (const d of document.querySelectorAll('details')) d.open = true;
      });
      // Desktop zoom at 200% halves the CSS viewport. Also exercise font enlargement itself.
      for (const font of ['100%', '200%']) {
        await page.evaluate((size) => {
          document.documentElement.style.fontSize = size;
        }, font);
        for (const [width, height] of [
          [320, 640],
          [360, 740],
          [390, 844],
          [512, 384],
          [600, 900],
          [601, 900],
          [640, 400],
          [700, 920],
          [701, 920],
          [720, 450],
          [768, 1024],
          [821, 880],
          [880, 880],
          [881, 880],
          [1024, 768],
          [1181, 820],
          [1440, 900],
        ]) {
          await page.setViewportSize({ width, height });
          const issues = await page.evaluate(() => {
            const issues = [];
            if (document.documentElement.scrollWidth > innerWidth) issues.push('horizontal overflow');
            for (const el of document.querySelectorAll('a,button,summary,select,textarea,input')) {
              if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue;
              const target = el.closest('label') || el;
              const { width, height, left, right } = target.getBoundingClientRect();
              if (width < 44 || height < 44 || left < -1 || right > innerWidth + 1)
                issues.push(target.outerHTML.slice(0, 100));
            }
            for (const el of document.querySelectorAll(
              'h1,h2,h3,p,label,button,.button,summary,nav,.hero-actions'
            )) {
              if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1)
                issues.push('clipped ' + el.outerHTML.slice(0, 100));
            }
            return issues;
          });
          assert.deepEqual(
            issues,
            [],
            service + ' ' + font + ' ' + theme + ' ' + width + ' ' + issues.join(' ')
          );
        }
      }
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '';
      });
    }
  }
});

async function checkAccessibility(page) {
  const results = await page.evaluate(async () => {
    const report = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    });
    return report.violations.map(({ id, nodes }) => [
      id,
      nodes.map((node) => [node.target, node.failureSummary]),
    ]);
  });
  assert.deepEqual(results, []);
}

test('automated WCAG checks cover dark and light content, errors, expanded examples and drafts', async (t) => {
  const { page } = await session(t, { reducedMotion: 'no-preference', block: ['/studio/motion.js'] });
  for (const service of catalogue) {
    await page.goto(origin + '/' + service);
    await page.evaluate(axe.source);
    await page.evaluate(() => document.fonts.ready);
    if ((await page.getAttribute('html', 'data-matrix-theme')) === 'light')
      await page.click('#matrix-theme-toggle');
    await page.setViewportSize({ width: 1440, height: 900 });
    await checkAccessibility(page);
    await page.evaluate(() => {
      for (const d of document.querySelectorAll('details')) d.open = true;
    });
    await submit(page);
    await checkAccessibility(page);
    await page.setViewportSize({ width: 390, height: 844 });
    const transitions = await page.locator('#matrix-theme-toggle').evaluate((toggle) => {
      toggle.click();
      return document
        .getAnimations()
        .filter((a) => a instanceof CSSTransition)
        .map((a) => a.transitionProperty)
        .filter((p) => p === 'color' || p === 'background-color');
    });
    assert.deepEqual(transitions, [], 'Switch foregrounds and backgrounds together');
    assert.equal(await page.getAttribute('html', 'data-matrix-theme'), 'light');
    await checkAccessibility(page);
    await page.fill('#answer', answerFor[service]);
    await submit(page);
    await checkAccessibility(page);
    await page.click('#matrix-theme-toggle');
    await checkAccessibility(page);
  }
});

async function checkCatalogue(page) {
  const links = page.locator('#services a.entry:visible');
  assert.deepEqual(
    await links.evaluateAll((items) => items.map((item) => item.getAttribute('href'))),
    catalogue.map((service) => '/' + service)
  );
}

async function checkSlide(page, service) {
  const slide = page.locator('[data-slide]:visible');
  assert.equal(await slide.count(), 1);
  assert.equal(await slide.getAttribute('data-slide'), service);
  assert.equal(await slide.locator('[data-open]').getAttribute('href'), '/' + service);
  assert.equal(await page.getAttribute('body', 'data-service'), service);
  assert.deepEqual(
    await page
      .locator('[data-pick][aria-pressed="true"]')
      .evaluateAll((items) => items.map((item) => item.dataset.pick)),
    [service]
  );
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

async function checkShelf(page, length, wood, delivery, total) {
  for (const [name, value] of Object.entries({ length, wood, delivery })) {
    const attribute = 'data-' + name;
    const active = page.locator(`#mp-options [${attribute}][aria-pressed="true"]`);
    assert.equal(await active.count(), 1);
    assert.equal(await active.getAttribute(attribute), value);
  }
  const fees = { pickup: '0 ₽', city: '500 ₽' };
  const routes = { pickup: /самовывоз/i, city: /Ярославл/i };
  assert.equal(
    (await page.textContent('[data-delivery="' + delivery + '"] small')).replace('+', ''),
    fees[delivery]
  );
  assert.equal(await page.getAttribute('.mp-product', 'data-size'), length);
  assert.equal(await page.getAttribute('.mp-product', 'data-material'), wood);
  assert.equal(await page.textContent('#mp-fee'), fees[delivery]);
  assert.equal(await page.textContent('#mp-material'), wood === 'ash' ? '400 ₽' : '0 ₽');
  assert.ok(await page.locator('.mp-length-' + length).isVisible());
  assert.equal(await page.textContent('#mp-total'), total);
  const order = await page.textContent('#mp-order');
  assert.ok(order.includes(length + ' × 20 см'), order);
  assert.match(order, wood === 'oak' ? /дуба/i : /ясеня/i);
  assert.match(order, routes[delivery]);
  assert.ok(order.includes(total), order);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

test('home team shows both profiles and the CRM example in both themes and at double text size', async (t) => {
  const { page } = await session(t);
  await page.goto(origin);
  await page.evaluate(() => document.fonts.ready);
  await page
    .getByRole('navigation', { name: 'Основное меню' })
    .getByRole('link', { name: 'Команда' })
    .click();
  assert.equal(page.url(), origin + '/#works');

  const team = page.getByRole('region', { name: 'Команда ИИ-КОТа' });
  assert.deepEqual(
    await team.evaluate((section) => [section.previousElementSibling.id, section.nextElementSibling.id]),
    ['services', 'research']
  );
  const profiles = team.getByRole('article');
  assert.deepEqual(await profiles.getByRole('heading', { level: 3 }).allTextContents(), [
    'Роман Талютин',
    'Илья Еремин',
  ]);
  assert.equal(await profiles.getByRole('heading', { name: 'В ИИ-КОТе' }).count(), 2);
  assert.equal(await profiles.nth(0).getByRole('listitem').count(), 4);
  assert.ok(await profiles.nth(0).getByText('Занимается SEO и GEO.', { exact: true }).isVisible());
  assert.equal(await profiles.nth(1).getByRole('listitem').count(), 3);
  assert.ok(await team.getByText('Пример задачи', { exact: true }).isVisible());
  assert.ok(await team.getByText(/что тестовая заявка дошла до менеджера/).isVisible());

  const portfolio = team.getByRole('link', { name: 'Работы Романа' });
  assert.equal(await team.getByRole('link').count(), 1);
  await page.keyboard.press('Tab');
  assert.ok(await portfolio.evaluate((link) => link.matches(':focus-visible')));
  assert.notEqual(await portfolio.evaluate((link) => getComputedStyle(link).outlineStyle), 'none');
  await team.evaluate((section) =>
    Promise.all(Array.from(section.querySelectorAll('img'), (img) => img.decode()))
  );

  for (const theme of ['dark', 'light']) {
    await page.setViewportSize({ width: 1440, height: 900 });
    if (theme === 'light') await page.click('#matrix-theme-toggle');
    assert.equal(await page.getAttribute('html', 'data-matrix-theme'), theme);
    for (const size of [100, 200]) {
      await page.evaluate((percent) => (document.documentElement.style.fontSize = `${percent}%`), size);
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const layout = await team.evaluate((section) => {
          const photos = Array.from(section.querySelectorAll('img'), (img) => {
            const { y, width, height } = img.parentElement.getBoundingClientRect();
            return { y, width, height, loaded: img.complete && img.naturalWidth > 0 };
          });
          const wrap = section.firstElementChild.getBoundingClientRect();
          const clipping = [];
          for (const text of section.querySelectorAll('h2, h3, h4, p, li, a')) {
            const range = document.createRange();
            range.selectNodeContents(text);
            if (
              Array.from(range.getClientRects()).some(
                (line) => line.left < wrap.left - 1 || line.right > wrap.right + 1
              )
            )
              clipping.push(text.textContent.trim());
          }
          const [roman, ilya] = section.querySelectorAll('.team-contribution h4');
          const title = roman.getBoundingClientRect();
          const link = section.querySelector('a').getBoundingClientRect();
          const namesFit = Array.from(section.querySelectorAll('article h3')).every(
            (name) =>
              name.getBoundingClientRect().height <= 2 * parseFloat(getComputedStyle(name).lineHeight) + 1
          );
          return {
            photos,
            clipping,
            namesFit,
            linkOverlapsTitle: link.left < title.right && link.top < title.bottom && link.bottom > title.top,
            dutiesAligned: title.top === ilya.getBoundingClientRect().top,
            pageWidth: document.documentElement.scrollWidth,
          };
        });
        const variant = `${theme}, ${width}px, ${size}%`;
        assert.deepEqual(layout.clipping, [], variant);
        assert.ok(layout.namesFit, 'Each name fits on at most two lines: ' + variant);
        assert.ok(!layout.linkOverlapsTitle, variant);
        assert.equal(layout.pageWidth, width, variant);
        assert.ok(
          layout.photos.every((photo) => photo.loaded && Math.abs(photo.width / photo.height - 0.8) < 0.01),
          variant
        );
        if (width <= 768 || size === 200) assert.ok(layout.photos[0].y < layout.photos[1].y, variant);
        else {
          assert.equal(layout.photos[0].y, layout.photos[1].y, variant);
          assert.ok(layout.dutiesAligned, variant);
        }
      }
    }
    await page.evaluate(() => document.documentElement.style.removeProperty('font-size'));
  }
  await portfolio.click();
  assert.equal(page.url(), origin + '/portfolio#works');
});

for (const mobile of [false, true]) {
  const device = mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : {};
  test('studio offers all services via cards, carousel and keyboard, mobile=' + mobile, async (t) => {
    const { page, metrics, goals, context } = await session(t, device);
    await page.goto(origin);
    await page.waitForSelector('.picker');
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(axe.source);
    assert.equal((await metrics())[1][2], origin + '/');
    await checkCatalogue(page);
    await checkSlide(page, 'marketplace');
    if (!mobile) await checkLinks(page);
    if (mobile) {
      // Drag an actual touch pointer inside the hero, not a click on the pager.
      const touch = await context.newCDPSession(page);
      const { y, height } = await page.locator('[data-slide]:visible h2').boundingBox();
      for (const [type, x] of [
        ['touchStart', 290],
        ['touchMove', 190],
        ['touchMove', 80],
        ['touchEnd', null],
      ]) {
        await touch.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: x ? [{ x, y: y + height / 2 }] : [],
        });
      }
      await page.waitForSelector('[data-slide="direct"]:visible');
      await checkSlide(page, 'direct');
      await touch.detach();
    }
    for (const theme of ['dark', 'light']) {
      if (theme === 'light') await page.click('#matrix-theme-toggle');
      assert.equal(await page.getAttribute('html', 'data-matrix-theme'), theme);
      for (const key of catalogue) {
        await page.click('[data-pick="' + key + '"]');
        await checkSlide(page, key);
        await checkAccessibility(page);
      }
    }
    if (!mobile) {
      await page.click('[data-step="1"]');
      await checkSlide(page, 'marketplace');
      await page.click('[data-step="-1"]');
      await checkSlide(page, 'support');
    }
    await page.click('[data-pick="php2shell"]');
    await checkSlide(page, 'php2shell');
    await page.press('[data-pick="php2shell"]', 'ArrowRight');
    await checkSlide(page, 'support');
    await page.press('[data-pick="support"]', 'ArrowRight');
    await checkSlide(page, 'marketplace');
    await page.press('[data-pick="marketplace"]', 'ArrowLeft');
    await checkSlide(page, 'support');
    await checkCatalogue(page);
    // Keep this document alive long enough to inspect both events on its private port.
    for (const selector of ['[data-slide]:visible [data-open]', '#services a[href="/direct"]']) {
      await page
        .locator(selector)
        .evaluate((a) => a.addEventListener('click', (e) => e.preventDefault(), { once: true }));
      await page.click(selector);
    }
    assert.deepEqual(
      (await goals('studio_service', 2)).map((item) => item[3]),
      [
        { service: 'support', place: 'hero' },
        { service: 'direct', place: 'services' },
      ]
    );
    await page.click('#services a[href="/marketplace"]');
    assert.equal(page.url(), origin + '/marketplace');
  });

  test('marketplace configures a shelf and prepares a private draft, mobile=' + mobile, async (t) => {
    const { page, metrics, requests, goals } = await session(t, device);
    await page.goto(origin + '/marketplace?campaign=PRIVATE_STRING');
    await page.waitForSelector('#mp-options');
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(axe.source);
    const calls = await metrics();
    assert.equal(calls[0][2].url, origin + '/marketplace');
    assert.equal(calls[1][2], origin + '/marketplace');
    if (!mobile) await checkLinks(page);
    await page.click('[data-cta="examples"]');
    assert.ok(await page.isVisible('#mp-order'));
    await checkShelf(page, '100', 'ash', 'city', '4 300 ₽');
    assert.equal(await page.locator('[data-delivery=region]').count(), 0);
    for (const [length, price] of [
      ['60', 2400],
      ['80', 2900],
      ['100', 3400],
    ]) {
      await page.click(`#mp-options [data-length="${length}"]`);
      for (const wood of ['oak', 'ash']) {
        await page.click(`#mp-options [data-wood="${wood}"]`);
        for (const [delivery, fee] of [
          ['pickup', 0],
          ['city', 500],
        ]) {
          const option = page.locator(`#mp-options [data-delivery="${delivery}"]`);
          await option.press('Space');
          assert.ok(await option.evaluate((el) => document.activeElement === el));
          const total = price + (wood === 'ash' ? 400 : 0) + fee;
          await checkShelf(
            page,
            length,
            wood,
            delivery,
            total.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₽'
          );
        }
      }
    }
    await checkAccessibility(page);
    const choices = await page.textContent('#mp-order');
    await page.evaluate(() => {
      location.hash = 'terms';
    });
    await page.goBack();
    assert.equal(new URL(page.url()).hash, '#examples');
    assert.equal(await page.textContent('#mp-order'), choices);
    await page.click('#matrix-theme-toggle');
    assert.equal(await page.getAttribute('html', 'data-matrix-theme'), 'light');
    await page.click('[data-cta="hero"]');
    await page.fill('#answer', 'https://user:pass@example.org');
    await submit(page);
    assert.equal(await page.locator('#answers [aria-invalid=true]').count(), 1);
    assert.equal(await focusId(page), 'answer');
    await goals('studio_draft_ready', 0);
    const link = 'https://пример.рф/магазин?name=SHOP_PRIVATE&size=1#товары';
    await page.fill('#answer', link);
    await page.click('#details summary');
    await page.fill('#detail-0', '32');
    await page.fill('#detail-1', 'Кострома');
    await page.click('#details summary');
    await submit(page);
    const draft = await page.inputValue('#message');
    assert.ok(draft.includes(link));
    assert.match(draft, /Хочу бесплатный разбор товара[\s\S]*32[\s\S]*Кострома/);
    assert.doesNotMatch(draft, /дуба|ясеня|× 20 см|2 900 ₽|4 700 ₽|самовывоз|Ярославской области/i);
    await checkAccessibility(page);
    assert.doesNotMatch(JSON.stringify(requests), /SHOP_PRIVATE|t\.me\//);
    await goals('studio_draft_ready', 1);
    await goals('studio_example', 1);
    assert.doesNotMatch(JSON.stringify(await metrics()), /SHOP_PRIVATE|PRIVATE_STRING|Кострома|пример/);
    assert.equal((await chat(page, '#open-chat')).searchParams.get('text'), draft);
    await page.click('#edit');
    assert.equal(await page.inputValue('#answer'), link);
    await page.fill('#answer', 'https://пример.рф/' + 'я'.repeat(350));
    await submit(page);
    assert.equal((await chat(page, '#open-chat')).search, '');
    await page.click('#edit');
    assert.ok(await page.locator('#answers').isVisible());
  });
}

test('without scripts the service directory and default shelf order stay available', async (t) => {
  const { page } = await session(t, { javaScriptEnabled: false });
  await page.goto(origin);
  assert.ok(await page.locator('.picker').isHidden());
  await checkCatalogue(page);
  await page.click('#services a[href="/marketplace"]');
  assert.equal(page.url(), origin + '/marketplace');
  assert.ok(await page.locator('#mp-options').isHidden());
  assert.ok(await page.locator('#brief').isHidden());
  assert.ok(await page.isVisible('#mp-order'));
  const order = await page.textContent('#mp-order');
  assert.match(order, /100 × 20 см/);
  assert.match(order, /ясеня/i);
  assert.match(order, /4 300 ₽/);
  assert.equal(await page.textContent('#mp-total'), '4 300 ₽');
  assert.match(await page.innerText('#pricing'), /19 900 ₽[\s\S]*со второго месяца[\s\S]*от 9 900 ₽/);
  assert.match(await page.innerText('#terms'), /Один товар с вариантами/);
  assert.equal(await page.getAttribute('#contact [data-telegram]', 'href'), 'https://t.me/evieer');
});

test('marketplace keeps separate drafts for review and launch with a private encoded handoff', async (t) => {
  const { page, requests, metrics, goals } = await session(t, { viewport: { width: 768, height: 1024 } });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => {} },
    });
  });
  await page.goto(origin + '/marketplace#contact');
  const selection = (mode) => page.locator('#brief [data-intent="' + mode + '"]');
  assert.equal(await selection('review').getAttribute('aria-pressed'), 'true');
  await page.fill('#answer', 'TEST_PRIVATE товар');
  await submit(page);
  const edited = (await page.inputValue('#message')) + '\nРучная правка';
  await page.fill('#message', edited);
  await page.click('[data-request-intent="launch"]');
  await page.waitForSelector('#answer:focus');
  assert.equal(await focusId(page), 'answer');
  assert.equal(await page.textContent('#contact-title'), 'Обсудим запуск сайта');
  assert.ok(await page.isHidden('#draft'));
  await submit(page);
  assert.match(await page.inputValue('#message'), /запуск за 19 900 ₽/);
  assert.doesNotMatch(await page.inputValue('#message'), /Ручная правка/);
  await page.click('#copy');
  await selection('review').click();
  assert.equal(await page.inputValue('#message'), edited);

  await page.click('#edit');
  await page.fill('#answer', 'Второй TEST_PRIVATE товар');
  await submit(page);
  assert.equal(await focusId(page), 'warning');
  assert.ok(await page.isHidden('#open-chat'));
  await page.click('#keep');
  assert.equal(await page.inputValue('#message'), edited);
  await page.click('#edit');
  await page.fill('#answer', 'Третий TEST_PRIVATE товар');
  await submit(page);
  await page.click('#replace');
  assert.match(await page.inputValue('#message'), /Третий TEST_PRIVATE товар/);
  assert.doesNotMatch(await page.inputValue('#message'), /Ручная правка/);
  // The untouched launch draft must regenerate after shared answers change.
  await selection('launch').click();
  assert.ok(await page.isHidden('#draft'));
  await submit(page);
  assert.match(await page.inputValue('#message'), /запуск за 19 900 ₽[\s\S]*Третий TEST_PRIVATE товар/);
  await page.fill('#message', '   ');
  assert.ok(await page.isDisabled('#open-chat'));
  assert.ok(await page.isDisabled('#copy'));
  const prefix = 'https://t.me/evieer?text=';
  const boundary = '🏡' + 'x'.repeat(1800 - prefix.length - encodeURIComponent('🏡').length);
  await page.fill('#message', boundary);
  assert.ok(await page.isHidden('#long-draft'));
  assert.doesNotMatch(JSON.stringify(requests), /TEST_PRIVATE|t\.me\//);
  assert.doesNotMatch(JSON.stringify(await metrics()), /TEST_PRIVATE|Ручная правка/);
  assert.equal((await chat(page, '#open-chat')).href.length, 1800);
  await page.fill('#message', boundary + 'x');
  assert.ok(await page.isVisible('#long-draft'));
  assert.equal((await chat(page, '#open-chat')).href, 'https://t.me/evieer');
  assert.equal((await chat(page, '.header-chat')).href, 'https://t.me/evieer');
  assert.deepEqual(
    (await goals('studio_draft_ready', 4)).map((call) => call[3].intent),
    ['review', 'launch', 'review', 'launch']
  );
  assert.deepEqual((await goals('studio_copy', 1))[0][3], {
    service: 'marketplace',
    mode: 'draft',
    intent: 'launch',
  });
  assert.deepEqual(
    (await goals('studio_tg', 3)).map((call) => call[3]),
    [
      { service: 'marketplace', mode: 'draft', intent: 'launch' },
      { service: 'marketplace', mode: 'direct', intent: 'launch' },
      { service: 'marketplace', mode: 'direct' },
    ]
  );
});

test('production records one view and each brief action once without draft contents', async (t) => {
  const site = await startLocalStudio({ STUDIO_INDEXING: '1', SITE_WEBVISOR: '1' });
  t.after(() => site.close());
  const { page } = await session(t, { base: site.origin });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} } });
    window.open = () => null;
  });
  for (const service of ['marketplace', 'direct', 'ai-code', 'php2shell', 'support']) {
    const url = site.origin + '/' + service;
    await page.goto(url + '?private=PRIVATE_STRING#contact');
    await page.fill('#answer', 'audit-example.test');
    await page.click('#answers button[type=submit]');
    await page.fill('#message', 'PRIVATE_DRAFT');
    await page.click('#copy');
    await page.click('#open-chat');
    const calls = await page.evaluate(() => window.ym.a.map((args) => Array.from(args)));
    assert.deepEqual(
      calls.filter(([, method]) => method === 'hit'),
      [[113739633, 'hit', url]]
    );
    for (const goal of ['studio_brief_start', 'studio_draft_ready', 'studio_copy', 'studio_tg']) {
      const events = calls.filter(([, method, name]) => method === 'reachGoal' && name === goal);
      assert.equal(events.length, 1, service + ' ' + goal);
      assert.equal(events[0][0], 113739633);
      assert.equal(events[0][3].service, service);
    }
    assert.doesNotMatch(JSON.stringify(calls), /PRIVATE_STRING|PRIVATE_DRAFT|audit-example/);
  }
});
