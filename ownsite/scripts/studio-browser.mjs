import { after, before, test } from 'node:test';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import axe from 'axe-core';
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
  const errors = await page.evaluate(async () => {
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
      if (link.hash && !targets.get(link.pathname).getElementById(link.hash.slice(1)))
        problems.push(link.href);
    }
    return problems;
  });
  assert.deepEqual(errors, []);
}

test('all local links resolve and a broken brief with no counter retains direct contact and the examples', async (t) => {
  const clean = await startLocalStudio();
  t.after(() => clean.close());
  const { page, requests } = await session(t, { base: clean.origin, block: ['/studio/request.js'] });
  await page.goto(clean.origin + '/direct');
  assert.equal(await page.locator('iframe, #brief:visible').count(), 0);
  assert.ok(requests.every((request) => new URL(request.url).origin === clean.origin));
  assert.ok(requests.every((request) => !request.url.includes('/api/')));
  await checkLinks(page);
  await page.click('[data-choice="shelves"]');
  await page.click('#show-order');
  assert.match(await page.textContent('#order p'), /83 × 27 см/);
  await page.click('[data-cta="demo"]');
  assert.equal((await chat(page, '#contact [data-telegram]')).search, '');
});

test('three independent examples update their open summary and pass only the niche to the brief', async (t) => {
  const { page, goals, requests } = await session(t);
  await page.goto(origin + '/direct');
  await goals('studio_example', 0);
  assert.equal(await page.inputValue('#niche'), '');
  assert.equal(await page.textContent('#total'), '6 200 ₽');
  await page.click('#show-order');
  assert.equal(await page.textContent('#order p'), 'Уборка после ремонта, 50 м², 3 окна, ориентир 6 200 ₽');
  await page.uncheck('#windows');
  assert.equal(await page.textContent('#total'), '5 000 ₽');
  assert.match(await page.textContent('#order p'), /без мойки окон.*5 000 ₽/);
  await page.click('[data-choice="rental"]');
  assert.match(await page.textContent('#order p'), /15–17 января 2027, 2 ночи.*\?$/);
  await page.check('[name="departure"][value="18"]');
  assert.match(await page.textContent('#order p'), /15–18 января 2027, 3 ночи.*\?$/);
  await page.click('[data-choice="shelves"]');
  assert.match(await page.textContent('#order p'), /из дуба.*83 × 27 см/);
  await page.check('[name="wood"][value="ash"]');
  assert.match(await page.textContent('#order p'), /из ясеня.*83 × 27 см.*\?$/);
  for (const [choice, check] of [
    ['cleaning', /5 000 ₽/],
    ['rental', /3 ночи/],
    ['shelves', /из ясеня/],
  ]) {
    await page.click('[data-choice="' + choice + '"]');
    assert.match(await page.textContent('#order p'), check);
  }
  assert.equal(await page.inputValue('#niche'), '');
  assert.equal(
    requests.some((req) => req.data || req.url.includes('t.me/')),
    false
  );
  await page.click('[data-cta="demo"]');
  await page.waitForSelector('#answers input[value="launch"]:focus', { state: 'attached' });
  assert.equal(await page.inputValue('#niche'), 'shelves');
  await goals('studio_brief_start', 0);
  await page.fill('#city', 'Казань');
  await page.fill('#task', 'Хочу запросы на расчёт');
  await page.click('#answers [type="submit"]');
  const message = await page.inputValue('#message');
  assert.match(message, /запуск сайта за 19 900 ₽/);
  assert.match(message, /производство полок/);
  assert.doesNotMatch(message, /83|27|января|ясеня|6 200|5 000/);
  assert.deepEqual(
    (await goals('studio_example', 3)).map((item) => item[3].niche),
    ['cleaning', 'rental', 'shelves']
  );
  await goals('studio_brief_start', 1);
});

test('only an explicit chat action shares the exact draft, analytics receives one clean hit and six closed goals', async (t) => {
  const { page, metrics, requests, goals } = await session(t);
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
  await page.goto(origin + '/direct?campaign=PRIVATE_STRING#top');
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
    frame.evaluate(() => parent.document.getElementById('task')),
    /SecurityError|Blocked a frame/
  );
  assert.equal(await frame.evaluate(() => document.referrer), '');
  assert.equal(calls[0][2].url, origin + '/direct');
  assert.equal(calls[0][2].defer, true);
  assert.equal(calls[0][2].disableFormAnalytics, true);
  assert.equal(calls[1][2], origin + '/direct');
  for (const key of ['webvisor', 'clickmap', 'trackLinks', 'trackHash'])
    assert.equal(calls[0][2][key], false);
  await page.click('[data-cta="examples"]');
  await page.click('[data-choice="cleaning"]');
  await page.click('[data-cta="hero"]');
  await page.selectOption('#niche', 'cleaning');
  await page.fill('#city', 'Ярославль');
  const link = 'https://пример.рф/мойка?запрос=STUDIO_PRIVATE_78&три=окна#ответ';
  await page.fill('#link', link);
  await page.click('[data-cta="support"]');
  assert.equal(await page.inputValue('#link'), link);
  assert.equal(await page.inputValue('#city'), 'Ярославль');
  assert.equal(await page.isChecked('[name="topic"][value="support"]'), true);
  await page.click('#answers [type="submit"]');
  const draft = await page.inputValue('#message');
  assert.equal(
    draft.split('\n')[0],
    'Здравствуйте! Хочу уточнить условия сопровождения сайта от 9 900 ₽/мес.'
  );
  assert.ok(draft.includes(link));
  const edited = draft + '\n& # <i>мои правки</i>';
  await page.fill('#message', edited);
  await page.click('#edit');
  await page.click('#answers [type="submit"]');
  assert.equal(await page.inputValue('#message'), edited);
  await goals('studio_draft_ready', 1);
  await page.click('#copy');
  assert.equal(await page.evaluate(() => window.copied), edited);
  assert.equal(await page.textContent('#copy-status'), 'Скопировано');
  assert.doesNotMatch(JSON.stringify(requests), /STUDIO_PRIVATE_78|пример\.рф|t\.me\//);
  assert.ok(!page.url().includes('STUDIO_PRIVATE_78'));
  assert.doesNotMatch(
    await page.evaluate(() => JSON.stringify([localStorage, sessionStorage])),
    /STUDIO_PRIVATE_78/
  );
  assert.deepEqual([...(await chat(page, '#open-chat')).searchParams], [['text', edited]]);
  assert.equal((await chat(page, '.header-chat')).search, '');
  assert.deepEqual(
    (await goals('studio_tg', 2)).map((args) => args[3]),
    [{ mode: 'draft' }, { mode: 'direct' }]
  );
  await goals('studio_copy', 1);
  await page.click('[data-cta="launch"]');
  await page.click('#answers [type="submit"]');
  assert.equal(await page.isVisible('#replace-warning'), true);
  await page.click('#keep');
  assert.equal(await page.inputValue('#message'), edited);
  await page.click('#edit');
  await page.click('#answers [type="submit"]');
  await page.click('#replace');
  assert.match(await page.inputValue('#message'), /запуск сайта за 19 900 ₽/);
  await goals('studio_draft_ready', 2);
  await goals('studio_brief_start', 1);
  assert.deepEqual(
    (await goals('studio_cta', 4)).map((args) => args[3]),
    [
      { place: 'hero', target: 'examples' },
      { place: 'hero', target: 'contact' },
      { place: 'pricing', target: 'support' },
      { place: 'pricing', target: 'launch' },
    ]
  );
  await page.evaluate(() => {
    for (const key of ['example', 'telegram'])
      document.dispatchEvent(new CustomEvent('studio:' + key, { detail: 'STUDIO_PRIVATE_78' }));
  });
  const all = await metrics();
  assert.equal(all.filter((args) => args[1] === 'hit').length, 1);
  assert.deepEqual(
    [...new Set(all.filter((args) => args[1] === 'reachGoal').map((args) => args[2]))].sort(),
    ['studio_brief_start', 'studio_copy', 'studio_cta', 'studio_draft_ready', 'studio_example', 'studio_tg']
  );
  assert.doesNotMatch(
    JSON.stringify(all),
    /STUDIO_PRIVATE_78|PRIVATE_STRING|Ярославль|пример|правки|окна|contact#|https:\/\/t.me/
  );
});

test(
  'real Metrica tag in isolation sends one view, six goal types and no form data',
  {
    skip:
      !process.env.METRIKA_TAG_FILE && 'Supply a local tag.js snapshot to exercise the provider SDK offline',
  },
  async (t) => {
    const { page, context, requests } = await session(t, {
      counterScript: await readFile(process.env.METRIKA_TAG_FILE),
    });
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
      (req) => pageUrl(req.url()) === origin + '/direct' && !new URL(req.url()).searchParams.has('nohit')
    );
    await page.goto(origin + '/direct?campaign=PRIVATE_STRING#top');
    await view;
    await page.click('[data-cta="examples"]');
    await page.click('[data-choice="shelves"]');
    await page.click('[data-cta="demo"]');
    await page.fill('#city', 'CITY_AUDIT_1288');
    await page.fill('#link', 'https://example.test/путь?x=STUDIO_AUDIT_456&b=7#контакт');
    await page.fill('#task', 'TASK_AUDIT_755');
    await page.click('#answers [type="submit"]');
    await page.fill('#message', (await page.inputValue('#message')) + '\nMESSAGE_AUDIT_899');
    await page.click('#copy');
    const telegram = context.waitForEvent('request', (req) => pageUrl(req.url()) === goal('studio_tg'));
    const target = await chat(page, '#open-chat');
    await telegram;
    assert.equal(target.searchParams.get('text'), await page.inputValue('#message'));
    for (const token of ['CITY_AUDIT_1288', 'STUDIO_AUDIT_456', 'TASK_AUDIT_755', 'MESSAGE_AUDIT_899']) {
      assert.ok(target.searchParams.get('text').includes(token));
    }
    const external = requests.filter((req) => new URL(req.url).hostname.startsWith('mc.yandex.'));
    assert.doesNotMatch(JSON.stringify(external), /PRIVATE_STRING|_AUDIT_|t\.me|webvisor|clickmap/);
    const watched = external.filter((req) => new URL(req.url).pathname.startsWith('/watch/'));
    const hits = watched.filter((req) => !new URL(req.url).searchParams.has('nohit'));
    assert.deepEqual(
      hits.map((req) => pageUrl(req.url)).sort(),
      [
        origin + '/direct',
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
);

test('mobile validation preserves full input, failed copy selects text, long links open an empty chat', async (t) => {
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
  await page.goto(origin + '/direct');
  const submit = () => page.click('#answers [type="submit"]');
  await page.tap('[data-cta="hero"]');
  await submit();
  assert.equal(await page.textContent('#link-error'), 'Добавьте ссылку или коротко опишите задачу');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'link');
  await page.fill('#city', 'я'.repeat(81));
  await page.fill('#link', 'javascript:void(0)');
  await page.fill('#task', 'т'.repeat(301));
  await submit();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'city');
  assert.match(await page.textContent('#city-error'), /80/);
  assert.match(await page.textContent('#task-error'), /300/);
  assert.match(await page.textContent('#link-error'), /https:\/\/ или http:\/\//);
  assert.equal((await page.inputValue('#task')).length, 301);
  await page.fill('#link', 'https://example.test/' + 'a'.repeat(500));
  await submit();
  assert.match(await page.textContent('#link-error'), /500/);
  await goals('studio_draft_ready', 0);
  await page.fill('#city', '');
  await page.fill('#link', '');
  await page.fill('#task', 'Запрос на доставку');
  await submit();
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
  assert.equal((await chat(page, '#open-chat')).search, '');
  assert.equal(await page.inputValue('#message'), long);
  assert.deepEqual(
    (await goals('studio_tg', 1)).map((args) => args[3]),
    [{ mode: 'direct' }]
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
  await page.fill('#task', 'Первый текст');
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
  await plain.goto(origin + '/direct');
  assert.equal(await plain.locator('[data-example]:visible').count(), 3);
  assert.equal(await plain.locator('#brief:visible, .choices:visible, #show-order:visible').count(), 0);
  assert.equal(await plain.locator('#contact [data-telegram]').getAttribute('href'), 'https://t.me/evieer');
  assert.ok(await plain.locator('#cat img').isVisible());
  await plain.locator('#faq-ai summary').click();
  assert.ok(await plain.locator('#faq-ai p').isVisible());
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
  await page.waitForSelector('#faq-site[open]');
  await page.click('#matrix-theme-toggle');
  assert.equal(await page.getAttribute('html', 'data-matrix-theme'), 'light');
  assert.equal(await page.getAttribute('meta[name="theme-color"]', 'content'), '#f6f9f5');
  assert.ok(await page.locator('#cat img').isVisible());
  await page.fill('#task', 'Доставка');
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
  await page.click('[data-choice="shelves"]');
  await page.click('[data-choice="rental"]');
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

test('the previous code service and Matrix keep their cases, diagnosis, Telegram drafts and independent hits', async (t) => {
  const { page } = await session(t);
  for (const path of ['/ai-code', '/ai-code-matrix']) {
    await page.goto(origin + path);
    assert.ok(await page.locator('#cases').isVisible());
    assert.equal(await page.getAttribute('link[rel="canonical"]', 'href'), 'https://talyutin.ru' + path);
    const hits = await page.evaluate(() =>
      (window.ym.a ?? []).filter((call) => call[1] === 'hit').map((call) => call[2])
    );
    assert.deepEqual(hits, [origin + path]);
    assert.equal(await page.locator('[src^="/studio/"]').count(), 0);
    if (path === '/ai-code-matrix') {
      await page.locator('#diagnosis-controls label').first().click();
      await page.click('#show-result');
      await page.click('#diagnosis-result [data-topic="personal"]');
      const link = new URL(await page.getAttribute('#composer [data-telegram="personal"]', 'href'));
      assert.equal(link.searchParams.get('text'), await page.textContent('#composer .draft-text'));
      assert.equal(link.origin + link.pathname, 'https://t.me/evieer');
    } else {
      const direct = new URL(await page.getAttribute('#request .button[data-telegram]', 'href'));
      assert.equal(direct.origin + direct.pathname, 'https://t.me/evieer');
      assert.ok(direct.searchParams.get('text'));
    }
  }
});

test('two themes reflow at the specified widths, including 200% desktop zoom equivalents, and support keyboard use', async (t) => {
  const { page } = await session(t);
  await page.goto(origin + '/direct');
  await page.evaluate(() => document.fonts.ready);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.className), 'skip');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.cta), 'hero');
  await page.keyboard.press('Enter');
  await page.waitForSelector('#answers input:focus', { state: 'attached' });
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.isChecked('input[value="support"]'), true);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'niche');
  await page.fill('#city', 'город');
  await page.evaluate(() => window.scrollTo(0, 0));
  for (const theme of ['dark', 'light']) {
    if (theme === 'light') await page.click('#matrix-theme-toggle');
    assert.equal(await page.inputValue('#city'), 'город');
    assert.equal(await page.getAttribute('html', 'data-matrix-theme'), theme);
    // Browser zoom at 200% halves the CSS viewport. Also cover points adjacent to layout changes.
    for (const [width, height] of [
      [320, 640],
      [390, 844],
      [512, 384],
      [640, 400],
      [700, 920],
      [701, 920],
      [720, 450],
      [768, 1024],
      [821, 880],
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
      assert.deepEqual(issues, [], theme + ' ' + width + ' ' + issues.join(' '));
      if (width === 390 || width === 1440) {
        const cta = await page.locator('[data-cta="hero"]').boundingBox();
        assert.ok(cta.y + cta.height <= height);
        assert.equal(
          await page
            .locator('#headline')
            .evaluate((el) => Math.round(el.offsetHeight / parseFloat(getComputedStyle(el).lineHeight))),
          3
        );
        if (width === 390) assert.ok((await page.locator('#cat').boundingBox()).y > cta.y + cta.height);
      }
    }
  }
  await page.reload();
  assert.equal(await page.getAttribute('html', 'data-matrix-theme'), 'light');
  assert.equal(await page.inputValue('#city'), '');
  assert.equal(await page.inputValue('#niche'), '');
  assert.equal(await page.isChecked('[name="topic"][value="launch"]'), true);
});

async function checkAccessibility(page) {
  const results = await page.evaluate(async () => {
    const report = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    });
    return report.violations.map(({ id, nodes }) => [
      id,
      nodes.map((node) => [node.target, node.failureSummary]),
    ]);
  });
  assert.deepEqual(results, []);
}

test('automated WCAG checks cover dark and light content and the draft', async (t) => {
  const { page } = await session(t);
  await page.goto(origin + '/direct');
  await page.evaluate(axe.source);
  await checkAccessibility(page);
  await page.setViewportSize({ width: 390, height: 844 });
  // Inspect the same turn as the switch. A later axe scan can miss brief
  // low-contrast colors on a fast machine or when the runner is busy.
  const transitions = await page.locator('#matrix-theme-toggle').evaluate((toggle) => {
    toggle.click();
    return document
      .getAnimations()
      .filter((animation) => animation instanceof CSSTransition)
      .map((animation) => animation.transitionProperty)
      .filter((property) => property === 'color' || property === 'background-color');
  });
  assert.deepEqual(transitions, [], 'Switch foregrounds and backgrounds together');
  assert.equal(await page.getAttribute('html', 'data-matrix-theme'), 'light');
  await page.click('[data-choice="rental"]');
  await page.click('#show-order');
  await page.fill('#task', 'Нужны заявки');
  await page.click('#answers [type="submit"]');
  await checkAccessibility(page);
});

const catalogue = ['marketplace', 'direct', 'ai-code', 'php2shell'];

async function checkCatalogue(page) {
  const links = page.locator('#services a:visible');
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

async function openShelfOrder(page) {
  const summary = page.locator('details:not([open]):has(#mp-order) > summary');
  if (await summary.count()) await summary.click();
  assert.ok(await page.locator('#mp-order').isVisible());
}

async function checkShelf(page, length, wood, delivery, total) {
  for (const [name, value] of Object.entries({ length, wood, delivery })) {
    const attribute = 'data-' + name;
    const active = page.locator(`#mp-options [${attribute}][aria-pressed="true"]`);
    assert.equal(await active.count(), 1);
    assert.equal(await active.getAttribute(attribute), value);
  }
  const fees = { pickup: '0 ₽', city: '500 ₽', region: '900 ₽' };
  const routes = { pickup: /самовывоз/i, city: /Ярославл|по городу/i, region: /област/i };
  assert.equal(await page.textContent('#mp-fee'), fees[delivery]);
  assert.equal(await page.textContent('#mp-total'), total);
  const order = await page.textContent('#mp-order');
  assert.ok(order.includes(length + ' × 20 см'), order);
  assert.match(order, wood === 'oak' ? /дуба/i : /ясеня/i);
  assert.match(order, routes[delivery]);
  assert.ok(order.includes(total), order);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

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
      await checkSlide(page, 'php2shell');
    }
    await page.press('[data-pick="php2shell"]', 'ArrowRight');
    await checkSlide(page, 'marketplace');
    await page.press('[data-pick="marketplace"]', 'ArrowLeft');
    await checkSlide(page, 'php2shell');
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
        { service: 'php2shell', place: 'hero' },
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
    await openShelfOrder(page);
    await checkShelf(page, '80', 'oak', 'pickup', '2 900 ₽');
    for (const [option, length, wood, delivery, total] of [
      ['length', '60', 'oak', 'pickup', '2 400 ₽'],
      ['wood', '60', 'ash', 'pickup', '2 800 ₽'],
      ['delivery', '60', 'ash', 'city', '3 300 ₽'],
      ['length', '100', 'ash', 'city', '4 300 ₽'],
      ['delivery', '100', 'ash', 'region', '4 700 ₽'],
      ['wood', '100', 'oak', 'region', '4 300 ₽'],
      ['delivery', '100', 'oak', 'pickup', '3 400 ₽'],
      ['length', '80', 'oak', 'pickup', '2 900 ₽'],
    ]) {
      const value = { length, wood, delivery }[option];
      await page.click(`#mp-options [data-${option}="${value}"]`);
      await checkShelf(page, length, wood, delivery, total);
    }
    await checkAccessibility(page);
    await page.click('#matrix-theme-toggle');
    assert.equal(await page.getAttribute('html', 'data-matrix-theme'), 'light');
    await page.click('[data-cta="demo"]');
    await page.fill('#link', 'https://user:pass@example.org');
    await page.fill('#quantity', '0');
    const submit = () => page.click('#answers [type="submit"]');
    await submit();
    assert.equal(await page.locator('#answers [aria-invalid=true]').count(), 3);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'link');
    await goals('studio_draft_ready', 0);
    const link = 'https://пример.рф/магазин?name=SHOP_PRIVATE&size=1#товары';
    await page.fill('#link', link);
    await page.fill('#quantity', '32');
    await page.fill('#city', 'Кострома');
    await submit();
    const draft = await page.inputValue('#message');
    assert.ok(draft.includes(link));
    assert.match(draft, /перенести товары[\s\S]*32[\s\S]*Кострома/);
    assert.doesNotMatch(draft, /дуба|ясеня|80 × 20 см|2 900 ₽|самовывоз/i);
    await checkAccessibility(page);
    assert.doesNotMatch(JSON.stringify(requests), /SHOP_PRIVATE|t\.me\//);
    await goals('studio_draft_ready', 1);
    assert.doesNotMatch(JSON.stringify(await metrics()), /SHOP_PRIVATE|PRIVATE_STRING|Кострома|пример/);
    assert.equal((await chat(page, '#open-chat')).searchParams.get('text'), draft);
    await page.click('[data-cta="support"]');
    assert.ok(await page.isChecked('input[value="support"]'));
    assert.equal(await page.inputValue('#link'), link);
    await page.fill('#link', 'https://пример.рф/' + 'я'.repeat(350));
    await submit();
    assert.match(await page.inputValue('#message'), /сопровождение/);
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
  await openShelfOrder(page);
  const order = await page.textContent('#mp-order');
  assert.match(order, /80 × 20 см/);
  assert.match(order, /дуба/i);
  assert.match(order, /2 900 ₽/);
  assert.equal(await page.textContent('#mp-total'), '2 900 ₽');
  assert.equal(await page.getAttribute('#contact [data-telegram]', 'href'), 'https://t.me/evieer');
});
