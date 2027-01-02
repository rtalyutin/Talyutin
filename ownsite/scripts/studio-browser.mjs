import { after, before, test } from 'node:test';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { briefs } from '../public/studio/model.js';
import { startLocalStudio } from './studio-fixture.mjs';

let browser, atlasBrowser, server, origin;
before(async () => {
  server = await startLocalStudio({ AI_CODE_METRIKA_ID: '12345' });
  origin = server.origin;
  browser = await chromium.launch();
});
after(async () => {
  if (atlasBrowser && atlasBrowser !== browser) await atlasBrowser.close();
  await browser?.close();
  await server?.close();
});

// The full-resolution atlas suite can exceed the CI job window with
// SwiftShader alone. Prefer offscreen Mesa for this suite on Linux. Probe
// the driver before the tests, never retry a failed application assertion.
async function citySession(t, options) {
  if (!atlasBrowser && process.platform === 'linux') {
    let mesa;
    try {
      mesa = await chromium.launch({
        args: ['--use-gl=angle', '--use-angle=gl-egl', '--ignore-gpu-blocklist'],
        env: { ...process.env, EGL_PLATFORM: 'surfaceless', LIBGL_ALWAYS_SOFTWARE: '1' },
      });
      const probe = await mesa.newPage();
      const supported = await probe.evaluate(() => !!document.createElement('canvas').getContext('webgl2'));
      await probe.close();
      if (supported) atlasBrowser = mesa;
    } catch (error) {
      t.diagnostic('Offscreen WebGL probe failed, using default Chromium. ' + error.message);
    } finally {
      if (!atlasBrowser) await mesa?.close();
    }
  }
  atlasBrowser ??= browser;
  return session(t, options, atlasBrowser);
}

// Intercept all external destinations. No test can submit to Telegram or hit a production counter.
async function session(t, { block = [], base = origin, counterScript, ...options } = {}, engine = browser) {
  const context = await engine.newContext({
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

test('Yaroslavl updates are usable without JavaScript or the 3D engine', async (t) => {
  const { page, requests } = await session(t, { javaScriptEnabled: false });
  await page.goto(origin + '/yaroslavl/updates');
  assert.ok(await page.getByRole('heading', { name: 'История обновлений' }).isVisible());
  assert.equal(await page.locator('.timeline details[open]').count(), 1);
  const older = page.locator('.timeline details').nth(1);
  await older.locator('summary').focus();
  await page.keyboard.press('Enter');
  assert.ok(await older.locator('.notes').isVisible());
  await page.locator('.jump').click();
  assert.ok(page.url().endsWith('#roadmap'));
  assert.ok(await page.getByRole('heading', { name: 'План развития' }).isVisible());
  assert.ok(
    requests.every(({ url }) => !/\.(?:js|json|bin|gz)(?:\?|$)/.test(url)),
    '3D resources on updates'
  );
});

test('Yaroslavl history and legacy plan work on mobile and desktop without WebGL 2', async (t) => {
  const { page } = await session(t);
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === 'webgl2' ? null : get.call(this, type, ...args);
    };
  });
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 840 });
    for (const start of ['/yaroslavl', '/yaroslavl-walk']) {
      await page.goto(origin + start);
      await page.waitForSelector(start === '/yaroslavl' ? '#city-retry:visible' : '#failure:visible');
      const sections = page.getByRole('button', { name: 'Разделы', exact: true });
      assert.equal(await sections.isVisible(), width <= 1020);
      if (await sections.isVisible()) {
        await sections.click();
        await page.keyboard.press('Escape');
        assert.ok(await page.locator('#atlas-sections').isHidden());
        await sections.press('Enter');
      }
      const desk = page.getByRole('link', { name: 'Стол заказов', exact: true });
      assert.ok(await desk.isVisible());
      assert.equal(await desk.getAttribute('href'), '/yaroslavl/orders');
      const link = page.getByRole('link', { name: 'Что нового', exact: true });
      assert.equal(await link.getAttribute('href'), '/yaroslavl/updates');
      await link.click();
      await page.waitForURL(origin + '/yaroslavl/updates');
      await page.evaluate(() => document.fonts.ready);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await page.evaluate(axe.source);
    await checkAccessibility(page);
    await page.locator('.timeline details').evaluateAll((items) => {
      for (const item of items) item.open = true;
    });
    await checkAccessibility(page);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.ok(
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
        const dates = [...document.querySelectorAll('summary .date')];
        return (
          document.documentElement.scrollWidth <= innerWidth &&
          dates.every(
            (date) =>
              date.getBoundingClientRect().right <= date.nextElementSibling.getBoundingClientRect().left ||
              date.getBoundingClientRect().bottom <= date.nextElementSibling.getBoundingClientRect().top
          )
        );
      }),
      'At double text size the dates should fit alongside or above the title'
    );
    await page.goto(origin + '/yaroslavl#roadmap');
    await page.waitForSelector('#city-help[open] #roadmap[open]');
    await page.locator('#roadmap a[href="/yaroslavl/updates#roadmap"]').click();
    await page.waitForURL(origin + '/yaroslavl/updates#roadmap');
  }
});

test('Yaroslavl orders work without JS, loading a model or composing a message', async (t) => {
  const { page, requests } = await session(t, { javaScriptEnabled: false });
  await page.goto(origin + '/yaroslavl/updates');
  await page.getByRole('navigation').getByRole('link', { name: 'Стол заказов' }).click();
  await page.waitForURL(origin + '/yaroslavl/orders');
  assert.ok(await page.getByRole('heading', { name: 'Стол заказов' }).isVisible());
  assert.equal(await page.locator('canvas, input, textarea, form').count(), 0);
  assert.ok(requests.every(({ url }) => !/\.(?:js|json|bin|gz)(?:\?|$)/.test(url)));
  assert.equal(requests.filter(({ url }) => url.startsWith('https://t.me/')).length, 0);
  await page.getByRole('link', { name: 'Написать', exact: true }).click();
  await page.waitForURL('https://t.me/evieer');
  assert.equal(requests.at(-1).data, null);
  assert.equal(requests.at(-1).headers.referer, undefined);
});

test('Yaroslavl orders fit a narrow touch screen, expose both sections and link back to the archive', async (t) => {
  const { page } = await session(t, {
    isMobile: true,
    hasTouch: true,
    viewport: { width: 320, height: 720 },
  });
  await page.goto(origin + '/yaroslavl/orders');
  await page.evaluate(axe.source);
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 840 });
    await page.evaluate(() => document.fonts.ready);
    await checkAccessibility(page);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.equal(await page.locator('.register h2').count(), 2);
    const contact = page.getByRole('link', { name: 'Написать', exact: true });
    assert.ok(await contact.isVisible());
    assert.equal(await contact.getAttribute('href'), 'https://t.me/evieer');
  }
  await page.locator('header').getByRole('link', { name: 'Что нового' }).tap();
  await page.waitForURL(origin + '/yaroslavl/updates');
  await page.goto(origin + '/yaroslavl/updates#notes-streets-and-lanterns');
  await page.waitForSelector('#release-streets-and-lanterns[open] .notes');
});

test('Yaroslavl keeps a direct walk link in the top bar on desktop and mobile', async (t) => {
  const { page, requests } = await citySession(t, {
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  page.setDefaultTimeout(40000);
  await page.goto(origin + '/yaroslavl');
  await page.waitForSelector('#city-map[data-dates]');
  await page.evaluate(() => document.fonts.ready);
  const bar = page.locator('.city-bar');
  const walk = bar.getByRole('link', { name: 'Прогулка по Стрелке', exact: true });
  for (const width of [1440, 1021, 761, 441, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    assert.ok(await walk.isVisible(), 'Walk link at ' + width);
    assert.ok(await bar.evaluate((node) => node.scrollWidth <= node.clientWidth), 'Top bar at ' + width);
  }
  assert.ok(!requests.some(({ url }) => url.startsWith(origin + '/yaroslavl-walk/')));
  await walk.tap();
  await page.waitForURL(origin + '/yaroslavl-walk');
  await page.waitForSelector('body[data-mode="ready"] #begin:enabled');
});

const houseMarker = (page) =>
  page.getByRole('button', { name: 'Место дома с погребом, 1238 год. Открыть историю', exact: true });

async function houseCard(page, year, dates = String(year)) {
  await page.waitForSelector('#story[open] #city-focus:enabled');
  await page.waitForSelector(`#city[aria-busy="false"] #city-map[data-dates="${dates}"]`);
  const hash = new URLSearchParams(new URL(page.url()).hash.slice(1));
  assert.equal(hash.get('object'), '45514');
  assert.equal(hash.get('year'), String(year));
  assert.equal(await page.locator('#phases [aria-pressed=true]').innerText(), String(year));
  assert.equal(await page.locator('#city-years [aria-pressed=true] strong').innerText(), String(year));
  assert.ok(await page.locator('#house-caption').isVisible());
  assert.ok(await page.locator('#story').evaluate((node) => node.scrollWidth <= node.clientWidth));
  const walk = page.locator('#strelka-reading a[href^="/yaroslavl-walk"]');
  if ([1225, 1230, 1235].includes(year)) {
    await page.waitForSelector('#model[data-key="strelka-house-156"]');
    assert.ok(await page.locator('#house-return').isHidden());
    assert.equal(await walk.getAttribute('href'), '/yaroslavl-walk#object=45514&year=' + year);
  } else {
    assert.equal(await walk.count(), 0);
    assert.equal(
      await page.locator('#model-area:visible, #order-action:visible, #place-note:visible').count(),
      0
    );
    assert.equal(await page.innerText('#house-return'), 'К дому в 1235 году');
    assert.equal(await page.innerText('#city-focus-label'), 'Показать место · ' + year);
  }
}

test('Strelka house 156 has a cutaway, one dated plot and a walk from the same card', async (t) => {
  const { page } = await citySession(t, {
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 0.5,
  });
  page.setDefaultTimeout(60000);
  await page.goto(origin + '/yaroslavl#object=45514&year=1237');
  await houseCard(page, 1235);
  const closeView = await cityCamera(page);
  assert.deepEqual(closeView.slice(0, 2), [664, -162]);
  assert.match(await page.textContent('#story-title'), /Дом с погребом/);
  assert.match(await page.textContent('#fact'), /10 × 12 м.*6 × 6 м.*1238/);
  assert.match(await page.textContent('#approximation'), /четырём образцам/);
  assert.ok(await page.locator('#references a[href$="msai_34.pdf#page=252"]').count());
  await page.tap('#section');
  await page.waitForSelector('#section[aria-pressed=true]');
  await page.tap('#screen');
  await page.waitForSelector('#viewer.wide #place-note');
  assert.match(await page.textContent('#place-note'), /Глубина.*условны/);
  assert.ok(
    await page.locator('#place-note').evaluate((p) => p.getBoundingClientRect().bottom <= innerHeight)
  );
  await page.tap('#screen');
  await page.tap('#rotate');
  await page.tap('#phases button:text-is("1238")');
  await houseCard(page, 1238);
  assert.match(await page.innerText('#house-caption'), /разрушен.*погребе захоронили/);
  await page.tap('#city-focus');
  await houseMarker(page).waitFor();
  await page.setViewportSize({ width: 568, height: 320 });
  await houseMarker(page).tap();
  await houseCard(page, 1238);
  await page.tap('#story .close');
  await page.setViewportSize({ width: 390, height: 844 });
  await houseMarker(page).tap();
  await houseCard(page, 1238);
  await page.tap('#house-return');
  await houseCard(page, 1235);
  await page.tap('#strelka-reading a[href^="#compare"]');
  await page.waitForSelector('#city[aria-busy="false"] #city-map[data-dates="1235,1238"]');
  const pair = await cityCamera(page);
  assert.deepEqual(pair.slice(0, 2), [664, -162]);
  assert(pair[2] > closeView[2]);
  assert.ok(await page.locator('#house-marker').isHidden());
  await page.tap('#city-names');
  const marker = houseMarker(page);
  await marker.waitFor();
  const bounds = await marker.boundingBox();
  assert.ok(bounds.x > page.viewportSize().width / 2);
  await marker.tap();
  await houseCard(page, 1238, '1235,1238');
  await page.tap('#story .close');
  await page.tap('#city-names');
  await page.tap('#city-one');
  await page.waitForSelector('#city-map[data-dates="1238"]');
  await page.tap('#city-search');
  const row = page.locator('#rows [data-row="45514"]');
  await page.fill('#search', '156');
  await page.waitForSelector('#rows [data-row="156"]');
  assert.equal(await row.count(), 0);
  for (const query of ['амфора', 'погреб 156', '45514']) {
    await page.fill('#search', query);
    assert.match(await row.innerText(), /Открыть в 1235 году/);
    assert.equal(await page.locator('#rows > *').count(), 1);
  }
  await page.tap('[data-filter=frame]');
  await page.locator('#count').filter({ hasText: 'Совпадений нет' }).waitFor();
  assert.equal(await row.count(), 0);
  await page.tap('[data-filter=all]');
  await row.tap();
  await houseCard(page, 1235);
  for (const year of [1224, 1225, 1230, 1235, 1225]) {
    await page.tap(`#phases button:text-is("${year}")`);
    await houseCard(page, year);
    if (year === 1224) assert.match(await page.innerText('#house-caption'), /№ 180.*неизвестно/);
    if (year === 1225) {
      assert.match(
        await page.innerText('#house-caption'),
        /1225 год выбран условно.*год постройки неизвестен/
      );
      assert.ok(
        await page.locator('#house-caption').evaluate((el) => {
          const box = el.getBoundingClientRect();
          return box.top >= 0 && box.bottom <= innerHeight;
        })
      );
    }
  }
  await page.tap('#house-dating summary');
  assert.match(await page.innerText('#house-dating'), /№ 180.*1223 и 1225.*№ 56.*четыре дубовых/s);
  await page.tap('#locate');
  await page.fill('#search', 'амфора');
  await page.tap('[data-filter=frame]');
  await row.tap();
  await houseCard(page, 1225);
  await page.tap('#strelka-reading a[href="/yaroslavl-walk#object=45514&year=1225"]');
  await page.waitForSelector('body[data-mode="ready"] #begin:enabled');
  assert.match(await page.textContent('#landmark'), /Дом с погребом/);
  await page.tap('#map');
  assert.equal(await page.locator('#stops a[href="/yaroslavl#object=45514&year=1225"]').count(), 1);
  await page.tap('#stops button[data-place="45514"]');
  await page.waitForSelector('body[data-mode="walking"]');
  await page.tap('#pause');
  for (const year of [1230, 1235, 1238, 1235, 2026]) {
    await page.tap('#yearMenu');
    await page.selectOption('#century', String(Math.ceil(year / 100)));
    await page.tap(`[data-date="${year}"]`);
    await page.waitForSelector(`#yearMenu span:text-is("${year} год")`);
    if (year === 1238) {
      await page.tap('#about');
      assert.match(await page.innerText('#details[open] #chapter'), /1238.*погребе захоронили/);
      await page.tap('#close');
    }
    await page.tap('#map');
    const showing = year === 1230 || year === 1235;
    assert.equal(await page.locator('#stops [data-place="45514"]').count(), Number(showing));
    const links = await page
      .locator('#stops a[href*="object=45514"]')
      .evaluateAll((items) => items.map((a) => a.getAttribute('href')));
    assert.deepEqual(links, showing ? ['/yaroslavl#object=45514&year=' + year] : []);
    await page.tap('#close');
  }
});

test('Strelka house 156 keeps the 1238 plot on the map and on its own side of a comparison', async (t) => {
  const { page, requests } = await citySession(t, { deviceScaleFactor: 0.5 });
  page.setDefaultTimeout(60000);
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push([response.status(), response.url()]);
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (url) => (window.copiedHouse = url) },
    });
  });
  await page.goto(origin + '/yaroslavl#object=45514&year=1238');
  await page.waitForSelector('#story[open] #city-focus:enabled');
  assert.equal(await page.innerText('#city-focus-label'), 'Показать место · 1238');
  await page.click('#city-focus');
  const marker = houseMarker(page);
  await marker.waitFor();
  assert.equal(await page.getAttribute('#city-map', 'data-dates'), '1238');
  assert.equal(await page.getAttribute('#city-map', 'data-selected'), '0');
  assert.deepEqual((await cityCamera(page)).slice(0, 2), [664, -162]);
  assert.equal(await marker.innerText(), 'Место дома');
  await marker.press('Enter');
  await houseCard(page, 1238);
  await page.keyboard.press('Escape');
  await page.waitForSelector('#house-marker:focus, #city-map:focus');
  await page.click('#city-names');
  assert.ok(await marker.isHidden());
  await page.click('#city-names');
  await marker.press('Space');
  await houseCard(page, 1238);
  await page.click('#following');
  await houseCard(page, 1240);
  await page.click('#phases button:text-is("2026")');
  await houseCard(page, 2026);
  await page.click('#city-focus');
  await page.waitForSelector('#city-map[data-dates="2026"][data-selected="0"]');
  assert.ok(await page.locator('#house-marker').isHidden());
  await page.click('#city-search');
  await page.fill('#search', 'амфора');
  await page.click('#rows [data-row="45514"]');
  await houseCard(page, 1235);
  await page.waitForSelector('#model[data-angle]');
  const angle = await page.getAttribute('#model', 'data-angle');
  await page.press('#model', 'ArrowRight');
  await page.waitForFunction((initial) => document.querySelector('#model').dataset.angle !== initial, angle);
  await page.click('#section');
  await page.waitForSelector('#section[aria-pressed=true]');
  // Dispatch in a single task, before any earlier scene preparation can resolve.
  await page.locator('#phases').evaluate((phases) => {
    for (const year of ['1225', '1238', '1235', '1238'])
      [...phases.querySelectorAll('button')].find((button) => button.textContent === year).click();
  });
  await houseCard(page, 1238);
  await page.click('#share');
  await page.waitForSelector('#share[aria-label="Ссылка скопирована"]');
  const copied = await page.evaluate(() => window.copiedHouse);
  assert.equal(copied, page.url());
  await page.click('#locate');
  await page.fill('#search', '41778');
  await page.click('#rows [data-row="41778"]');
  await page.waitForSelector('#story[open] #city-focus:enabled');
  assert.equal(await page.innerText('#story-title'), 'Успенский собор');
  assert.equal(
    await page.locator('#house-history:visible, #house-dating:visible, #section:visible').count(),
    0
  );
  await page.waitForSelector('#model-area #model:visible');
  await page.goto(copied);
  await houseCard(page, 1238);
  await page.click('#strelka-reading a[href^="#compare"]');
  await page.waitForSelector('#city-map[data-dates="1235,1238"]');
  assert.equal(await page.getAttribute('#city-names', 'aria-pressed'), 'false');
  assert.ok(await page.locator('#house-marker').isHidden());
  await page.click('#city-names');
  await marker.waitFor();
  const middle = page.viewportSize().width / 2;
  assert.ok((await marker.boundingBox()).x > middle);
  await page.click('#city-b');
  await page.click('#city-prev');
  await page.waitForSelector('#city-map[data-dates="1235,1235"]');
  assert.ok(await page.locator('#house-marker').isHidden());
  await page.click('#city-a');
  await page.click('#city-next');
  await page.waitForSelector('#city-map[data-dates="1238,1235"]');
  await marker.waitFor();
  const left = await marker.boundingBox();
  assert.ok(left.x + left.width < middle);
  await page.click('#city-b');
  await marker.click();
  await houseCard(page, 1238, '1238,1235');
  await page.keyboard.press('Escape');
  await page.click('#city-curtain');
  await page.press('#city-seam', 'End');
  await marker.waitFor();
  await page.press('#city-seam', 'Home');
  await marker.waitFor({ state: 'hidden' });
  assert.deepEqual(errors, []);
  assert.ok(
    !requests.some(
      ({ url }) => url.startsWith('https://archaeolog.ru/') || url.startsWith('https://doi.org/')
    )
  );
});

test('Andropova 25/9 opens the two historic cards, a dated walk and one modern survey', async (t) => {
  const { page, requests } = await citySession(t, {
    viewport: { width: 900, height: 600 },
    deviceScaleFactor: 0.5,
  });
  page.setDefaultTimeout(60000);
  await page.goto(origin + '/yaroslavl#object=16407&year=1911');
  const ready = '#story[open] #city-focus:enabled';
  await page.waitForSelector(ready);
  assert.match(await page.textContent('#story-title'), /Булочная и кондитерская Бухарина/);
  assert.match(await page.textContent('#story-type'), /Условная реконструкция.*1911/);
  assert.match(await page.textContent('#fact'), /одноэтажная/);
  assert.match(await page.textContent('#approximation'), /год установки.*неизвестен/i);
  assert.equal(await page.locator('.perks-tile').count(), 0);
  assert.ok(await page.locator('#references a[href$="003.pdf#page=10"]').count());
  await page.locator('#related-links button').filter({ hasText: 'Угловой дом' }).click();
  await page.waitForURL(/object=18958/);
  await page.waitForSelector(ready);
  assert.match(await page.textContent('#fact'), /втором этаже/);
  const phase = async (year) => {
    await page.click('#phases button:text-is("' + year + '")');
    await page.waitForSelector('#city[aria-busy="false"] #city-map[data-dates="' + year + '"]');
    await page.waitForSelector(ready);
  };
  for (const year of [1955, 1956]) {
    await phase(year);
    assert.match(page.url(), /object=18958/);
    assert.match(await page.textContent('#story-type'), /Условная реконструкция/);
    assert.match(await page.textContent('#approximation'), /Левин.*1955.*1956.*условно.*1957/);
    assert.ok(await page.locator('#references a[href$="/p/2025687"]').count());
  }
  assert.match(await page.textContent('#story-title'), /вывеской «ХЛЕБ»/);
  await phase(1957);
  assert.match(page.url(), /object=16407/);
  assert.match(await page.textContent('#approximation'), /Левин.*1955.*1956.*условно.*1957/);
  assert.match(await page.textContent('#story-type'), /современному контуру.*1957/);
  assert.equal(await page.locator('.perks-tile').count(), 0);
  await phase(2026);
  assert.match(await page.innerText('.perks-tile strong'), /АРТУРЪ ПЕРКСЪ/);
  await page.click('#locate');
  await page.fill('#search', 'Андропова 25/9');
  const modern = '#rows [data-row="16407"]';
  assert.match(await page.textContent(modern + ' small'), /перестройка в середине XX века/);
  assert.match(await page.textContent('#rows [data-row="18958"] small'), /зимний снимок, 1956 по каталогу/);
  await page.click(modern);
  await page.waitForSelector(ready);
  await phase(1911);
  assert.equal(await page.locator('.perks-tile').count(), 0);
  assert(!requests.some(({ url }) => url.includes('andropova.json.gz')));
  await page.evaluate(() => localStorage.setItem('yaroslavl-walk:strelka', 'unchanged'));
  // The atlas itself loads the Strelka terrain in 1911. Only the new
  // document's requests tell us whether the walk loads both districts.
  const navigation = requests.length;
  await page.locator('#strelka-reading a.summer-return').click();
  await page.waitForSelector('body[data-mode="ready"][data-district="andropova"]');
  assert.match(await page.textContent('#landmark'), /Булочная Бухарина/);
  await page.click('#map');
  assert.equal(await page.locator('#stops button').count(), 3);
  assert.match(await page.textContent('#directions'), /Екатерининская и Всехсвятская/);
  assert.ok(await page.locator('#stops a[href*="object=18958"]').count());
  await page.locator('#stops button').filter({ hasText: 'У входа' }).click();
  await page.waitForSelector('body[data-mode="walking"]');
  const look = () => new URLSearchParams(new URL(page.url()).hash.slice(1)).get('look');
  const eye = look();
  assert.ok(eye);
  for (const year of [1918, 1935, 1950, 1955, 1956, 1957, 2026]) {
    await page.click('#badge');
    if (await page.isVisible('#calendar')) await page.click('#calendar');
    await page.selectOption('#century', String(Math.ceil(year / 100)));
    await page.click('[data-date="' + year + '"]');
    await page.waitForFunction(
      (y) =>
        !document.querySelector('#eras').open && document.querySelector('.year').textContent === String(y),
      year
    );
    assert.equal(look(), eye);
    assert.match(
      await page.textContent('#directions'),
      year < 1984 ? /Крестьянская и Комитетская/ : /Андропова и Максимова/
    );
    assert.equal(await page.locator('.perks-tile').count(), year === 2026 ? 1 : 0);
  }
  assert.equal(requests.filter(({ url }) => url.includes('andropova.json.gz')).length, 1);
  assert(!requests.slice(navigation).some(({ url }) => url.includes('/yaroslavl-walk/district.bin.gz')));
  assert.equal(await page.evaluate(() => localStorage.getItem('yaroslavl-walk:strelka')), 'unchanged');
});

test('Yaroslavl has a direct Telegram link inside a surveyed building on mobile', async (t) => {
  const { page, requests } = await citySession(t, {
    isMobile: true,
    hasTouch: true,
    viewport: { width: 320, height: 720 },
  });
  page.setDefaultTimeout(40000);
  await page.goto(origin + '/yaroslavl#object=15389&year=2026');
  const write = page.locator('#story[open]').getByRole('link', { name: 'Написать', exact: true });
  await write.waitFor();
  assert.equal(await page.innerText('#story-title'), 'Собинова, 33');
  assert.equal(await write.getAttribute('href'), 'https://t.me/evieer');
  const rect = await write.boundingBox();
  assert.ok(rect.x >= 0 && rect.x + rect.width <= 320);
  await write.tap();
  await page.waitForURL('https://t.me/evieer');
  assert.deepEqual(
    requests.filter(({ url }) => url.startsWith('https://t.me/')).map(({ url }) => url),
    ['https://t.me/evieer']
  );
});

test('Yaroslavl 3D shares dates and landmark IDs with the atlas under the site CSP', async (t) => {
  const { page, requests } = await citySession(t, { viewport: { width: 900, height: 660 } });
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
  assert.equal(await page.getAttribute('#order-action:not([hidden]) a', 'href'), 'https://t.me/evieer');
  await page.click('#city-focus');
  await page.waitForSelector('#city-map[data-selected="41778"]');
  await page.waitForFunction(() =>
    performance
      .getEntriesByType('resource')
      .some(
        (item) => new URL(item.name).pathname.includes('/yaroslavl/city3d-tile-') && item.encodedBodySize > 0
      )
  );
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#city-exit, #timelapse, #shot-a, #shot-b').count(), 0);
  assert.ok(await page.isVisible('#city-map'));
  assert.ok(!paths().some((name) => /\/(?:\d{4}\.webp|pick-|detail-)/.test(name)));
  await checkAccessibility(page);
});

const strelkaWalk = '/yaroslavl#mode=3d&camera=814,-542,260,-18,-3,1';

async function cityCamera(page) {
  return (await page.getAttribute('#city-map', 'data-view')).split(',').map(Number);
}

test('Yaroslavl releases a failed shader batch or shadow target and retries the same camera', async (t) => {
  const { page } = await citySession(t, { viewport: { width: 720, height: 540 } });
  page.setDefaultTimeout(45000);
  // An unrelated facade download can install another pair of buffers
  // between the two inventory reads. Keep those responses in flight
  // through the rollback, then let the same page use them on retry.
  const upgrades = Promise.withResolvers();
  t.after(() => upgrades.resolve());
  await page.route(/\/yaroslavl\/(mesh-|city3d-tile-).*\.bin/, async (route) => {
    await upgrades.promise;
    await route.fallback();
  });
  async function choose(year) {
    await page.click('#city-dates');
    await page.fill('#jump', String(year));
    await page.locator('#jump').press('Enter');
  }
  await page.addInitScript(() => {
    const api = WebGL2RenderingContext.prototype;
    const { shaderSource, checkFramebufferStatus } = api;
    const live = { Program: 0, Texture: 0, Framebuffer: 0, Buffer: 0 };
    window.linkTest = { live, failed: false, failShadow: false };
    for (const kind of Object.keys(live)) {
      const allocated = new WeakSet();
      const create = api['create' + kind],
        drop = api['delete' + kind];
      api['create' + kind] = function () {
        const resource = create.call(this);
        if (resource && this.canvas.id === 'city-map') {
          live[kind]++;
          allocated.add(resource);
        }
        return resource;
      };
      api['delete' + kind] = function (resource) {
        if (allocated.delete(resource)) live[kind]--;
        return drop.call(this, resource);
      };
    }
    api.checkFramebufferStatus = function (target) {
      const status = checkFramebufferStatus.call(this, target);
      if (this.canvas.id !== 'city-map' || !window.linkTest.failShadow) return status;
      window.linkTest.failShadow = false;
      return this.FRAMEBUFFER_INCOMPLETE_ATTACHMENT;
    };
    api.shaderSource = function (shader, source) {
      if (this.canvas.id === 'city-map' && !window.linkTest.failed) {
        window.linkTest.failed = true;
        source += '\n#error Simulated compilation failure';
      }
      return shaderSource.call(this, shader, source);
    };
  });
  const start = [721.78, -345.88, 60, 0.08, -0.75, 1];
  await page.goto(origin + '/yaroslavl#year=1911&labels=0&camera=' + start.join(','));
  await page.waitForSelector('#city-retry:visible');
  assert.deepEqual(await page.evaluate(() => [window.linkTest.failed, window.linkTest.live.Program]), [
    true,
    0,
  ]);
  // The local grass mask is read only after the terrain has been drawn.
  // A readback failure must not strand the program intended for that mask.
  await page.evaluate(() => {
    const api = WebGL2RenderingContext.prototype,
      draw = api.drawArrays;
    api.drawArrays = function (mode, first, count) {
      draw.call(this, mode, first, count);
      if (this.canvas.id !== 'city-map' || mode !== this.TRIANGLE_STRIP) return;
      api.drawArrays = draw;
      const sheet = CanvasRenderingContext2D.prototype,
        read = sheet.getImageData;
      sheet.getImageData = function () {
        sheet.getImageData = read;
        window.grassFault = true;
        throw new DOMException('Simulated grass mask readback failure', 'InvalidStateError');
      };
    };
  });
  await page.click('#city-retry');
  await page.waitForFunction(() => window.grassFault);
  await page.waitForSelector('#city-retry:visible');
  assert.equal(await page.evaluate(() => window.linkTest.live.Program), 0, 'Grass mask rollback');
  // The program already exists when WebGL receives the grass silhouette.
  await page.evaluate(() => {
    const api = WebGL2RenderingContext.prototype,
      draw = api.drawArrays,
      upload = api.texImage2D;
    api.drawArrays = function (mode, first, count) {
      draw.call(this, mode, first, count);
      if (this.canvas.id !== 'city-map' || mode !== this.TRIANGLE_STRIP) return;
      api.drawArrays = draw;
      api.texImage2D = function (...args) {
        const image = args.at(-1);
        if (!(image instanceof HTMLCanvasElement) || image.width !== 64 || image.height !== 64)
          return upload.apply(this, args);
        api.texImage2D = upload;
        window.cardFault = true;
        throw new DOMException('Simulated grass upload failure', 'InvalidStateError');
      };
    };
  });
  await page.click('#city-retry');
  await page.waitForFunction(() => window.cardFault);
  await page.waitForSelector('#city-retry:visible');
  const rolledBack = await page.evaluate(() => window.linkTest.live);
  assert.deepEqual([rolledBack.Program, rolledBack.Texture], [0, 0], 'Grass upload rollback');
  await page.click('#city-retry');
  await page.waitForSelector('#city[aria-busy="false"] #city-map[data-dates="1911"]');
  assert.deepEqual(await cityCamera(page), start);
  // Populate the shared lantern and arc meshes before counting resources
  // owned by a single date. The city keeps those two until the last epoch.
  await choose(1918);
  await page.waitForSelector('#city[aria-busy="false"] #city-map[data-dates="1918"]');
  assert.deepEqual(await cityCamera(page), start);
  const live = await page.evaluate(() => {
    window.linkTest.failShadow = true;
    return window.linkTest.live;
  });
  assert.ok(live.Program > 0);
  // The new epoch owns its own street buffers, shaders and pose map by
  // the time its shadow target fails. The previous view stays interactive.
  await choose(1911);
  await page.waitForSelector('#city-status button');
  assert.equal(await page.getAttribute('#city-map', 'data-dates'), '1918');
  assert.deepEqual(await page.evaluate(() => window.linkTest), { live, failed: true, failShadow: false });
  upgrades.resolve();
  await page.click('#city-status button');
  await page.waitForSelector('#city[aria-busy="false"] #city-map[data-dates="1911"]');
  assert.deepEqual(await cityCamera(page), start);

  // Hold a decoded WebP across a newer selection. Two links have been
  // submitted but neither they nor the old bitmap may become visible.
  await choose(2026);
  const modern = '#city[aria-busy="false"] #city-map[data-dates="2026"]';
  await page.waitForSelector(modern);
  const count = await page.evaluate(() => {
    const decode = window.createImageBitmap;
    window.createImageBitmap = async (...args) => {
      const bitmap = await decode(...args);
      if (args[0]?.type === 'image/webp') {
        window.createImageBitmap = decode;
        await new Promise((resolve) => {
          window.releaseCover = resolve;
        });
      }
      return bitmap;
    };
    return window.linkTest.live.Program;
  });
  await choose(1911);
  await page.waitForFunction(() => !!window.releaseCover);
  assert.equal(await page.evaluate(() => window.linkTest.live.Program), count + 2);
  await choose(2026);
  await page.waitForSelector(modern);
  await page.evaluate(() => window.releaseCover());
  await page.waitForFunction((n) => window.linkTest.live.Program === n, count);
  assert.ok(await page.isVisible(modern));
  assert.deepEqual(await cityCamera(page), start);
});

test('Yaroslavl uses dated fortress geometry for bookmarks, roof loss and the Vlas arch', async (t) => {
  const { page, requests } = await citySession(t, {
    viewport: { width: 900, height: 600 },
    deviceScaleFactor: 0.65,
  });
  page.setDefaultTimeout(45000);
  await page.goto(origin + '/yaroslavl#object=3239&year=1735&labels=0&camera=106,824,90,-30,39,0');
  await page.waitForSelector('#story[open] #city-focus:enabled');
  assert.match(await page.textContent('#story-type'), /Земляной город/);
  assert.match(await page.textContent('#story-title'), /Башня на валу у Волги/);
  assert.match(await page.textContent('#fact'), /низкой кровлей/);
  assert.ok(await page.locator('#references a[href*="1731"]').count());
  await page.click('#phases button:text-is("1665")');
  await page.waitForSelector('#city-map[data-dates="1665"]');
  await page.waitForFunction(() => document.getElementById('fact').textContent.includes('шатром'));
  await page.click('#last');
  await page.waitForSelector('#city-map[data-dates="1780"]');
  await page.click('#following');
  await page.waitForSelector('#city-map[data-dates="1785"]');
  await page.waitForSelector('#model-area[hidden]', { state: 'attached' });
  assert.ok(!requests.some(({ url }) => new URL(url).pathname.includes('/mesh-wall/')));

  const start = [-308.08, 37.26, 60, 70.6, 0, 1];
  await page.goto(origin + '/yaroslavl#year=1735&labels=0&camera=' + start.join(','));
  await page.waitForSelector('#city[aria-busy="false"] #city-map[data-dates="1735"][data-view^="-308.08,"]');
  await page.focus('#city-map');
  // Travel 24.6 m through the arch and under the church canopy beyond it.
  await page.evaluate(() => {
    const target = document.getElementById('city-map');
    const key = { key: 'w', code: 'KeyW', bubbles: true, cancelable: true };
    for (let i = 0; i < 212; i++) {
      target.dispatchEvent(new KeyboardEvent('keydown', key));
      target.dispatchEvent(new KeyboardEvent('keyup', key));
      window.dispatchEvent(new Event('blur'));
    }
  });
  await page.waitForFunction(
    () => Number(document.getElementById('city-map').dataset.view.split(',')[0]) > -285
  );
  const [x, y] = await cityCamera(page);
  assert.ok(Math.abs(Math.hypot(x - start[0], y - start[1]) - 24.6) < 0.04);
});

test('Yaroslavl blocks the road at the chain in 1911 and opens it after a date change', async (t) => {
  const { page } = await citySession(t, { viewport: { width: 800, height: 600 } });
  page.setDefaultTimeout(45000);
  // Four metres south of the central post on the road. Sixty short taps
  // cover almost seven metres of open ground even with a slow renderer.
  const start = [658.75, -276.26, 60, 0, -8, 1];
  await page.goto(origin + '/yaroslavl#year=1911&labels=0&camera=' + start.join(','));
  await page.waitForSelector('#city[aria-busy="false"] #city-map[data-dates="1911"]');
  assert.deepEqual(await cityCamera(page), start);
  async function jump(year) {
    // Replacing location.hash opens a new map. Use the calendar to
    // exercise stale hit areas and camera continuity in the same scene.
    const before = await cityCamera(page);
    await page.click('#city-dates');
    await page.fill('#jump', String(year));
    await page.locator('#jump').press('Enter');
    await page.waitForSelector(`#city[aria-busy="false"] #city-map[data-dates="${year}"]`);
    assert.deepEqual(await cityCamera(page), before);
  }
  async function step(code, delayFrame = false) {
    const [, before] = await cityCamera(page);
    await page.evaluate(
      ({ code, delayFrame }) => {
        if (delayFrame) {
          // Keep the previous frame busy until the idle timer publishes the
          // new address. The first draw must still use the movement budget.
          const gl = document.querySelector('#city-map').getContext('webgl2');
          const { clientWaitSync, fenceSync, getError } = gl;
          const hash = location.hash;
          const area = () => gl.drawingBufferWidth * gl.drawingBufferHeight;
          const gate = (window.delayedStep = {
            initial: area(),
            draws: [],
            waits: 0,
            polls: 0,
            signalled: false,
            checks: [],
          });
          let still;
          gl.clientWaitSync = function (fence, ...args) {
            if (!gate.draws.length && location.hash === hash) {
              gate.waits++;
              return this.TIMEOUT_EXPIRED;
            }
            // Hold the first still frame too. Reading getError during
            // these polls would synchronously drain the graphics queue.
            if (still && fence === still && ++gate.polls < 3) return this.TIMEOUT_EXPIRED;
            const result = clientWaitSync.call(this, fence, ...args);
            if (
              still &&
              fence === still &&
              (result === this.ALREADY_SIGNALED || result === this.CONDITION_SATISFIED)
            )
              gate.signalled = true;
            return result;
          };
          gl.fenceSync = function (...args) {
            const fence = fenceSync.apply(this, args);
            gate.draws.push(area());
            if (area() === gate.initial) {
              still = fence;
              this.fenceSync = fenceSync;
            }
            return fence;
          };
          gl.getError = function () {
            if (gate.draws.length) {
              gate.checks.push(gate.signalled);
              Object.assign(this, { clientWaitSync, getError });
            }
            return getError.call(this);
          };
        }
        for (let i = 0; i < 60; i++) {
          for (const type of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(type, { code }));
          window.dispatchEvent(new Event('blur'));
        }
      },
      { code, delayFrame }
    );
    await page.waitForFunction(
      (y) => Number(document.querySelector('#city-map').dataset.view.split(',')[1]) !== y,
      before
    );
    return (await cityCamera(page))[1];
  }
  const north = await step('KeyW', true);
  assert.ok(north > -273 && north < -272.8);
  await page.waitForFunction(() => window.delayedStep.draws.includes(window.delayedStep.initial));
  await page.waitForFunction(() => window.delayedStep.checks.length > 0);
  const gate = await page.evaluate(() => window.delayedStep);
  assert.ok(gate.waits > 0 && gate.draws[0] < gate.initial);
  assert.deepEqual(gate.checks, [true]);
  assert.ok(gate.polls >= 3);
  await jump(1918);
  assert.ok((await step('KeyW')) > -266.2);
  await jump(1925);
  await jump(2026);
  await jump(1911);
  // Approaching from the opposite side must stop against the same chain.
  const south = await step('KeyS');
  assert.ok(south > -271.8 && south < -271.5);
  await page.click('#city-places');
  await page.click('[data-street="sobornaya"]');
  await page.waitForSelector('#city-map[data-view="721.78,-345.88,60,0.08,-0.75,1"]');
});

test('Yaroslavl 3D switches pace in place and preserves flight in a camera link', async (t) => {
  const { page } = await citySession(t, { viewport: { width: 800, height: 600 } });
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
  const { page } = await citySession(t, {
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
    // On slow frames the link can already match an intermediate step of
    // the tap. Let the last 145 ms camera timer run after release, then
    // wait for the renderer to catch up with that final position.
    await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 150)));
    await page.waitForFunction((x) => {
      const drawn = document.querySelector('#city-map').dataset.view;
      const settled = new URLSearchParams(location.hash.slice(1)).get('camera');
      return Number(drawn.split(',')[0]) !== x && drawn === settled;
    }, x);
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
  test('Yaroslavl opens directly in 3D and zooms the camera, mobile=' + mobile, async (t) => {
    const { page, requests } = await citySession(
      t,
      mobile ? { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } : {}
    );
    page.setDefaultTimeout(40000);
    await page.goto(origin + '/yaroslavl');
    await page.waitForSelector('#city-map[data-dates="2026"]');
    assert.equal(await page.getAttribute('#city-map', 'data-renderer'), 'WebGL2');
    assert.ok(await page.isHidden('#city-night'));
    const before = await cityCamera(page);
    if (mobile) await page.tap('#city-in');
    else await page.keyboard.press('+');
    await page.waitForFunction(
      (d) => Number(document.querySelector('#city-map').dataset.view.split(',')[2]) < d,
      before[2]
    );
    await page.click('#city-dates');
    await page.fill('#jump', '1911');
    await page.locator('#jump').press('Enter');
    await page.waitForSelector('#city-map[data-dates="1911"]');
    assert.match(await page.getAttribute('#city-map', 'data-gardens'), /green-lyceum/);
    const day = await cityCamera(page);
    if (mobile) await page.tap('#city-night');
    else await page.click('#city-night');
    assert.equal(await page.getAttribute('#city-night', 'aria-pressed'), 'true');
    assert.equal(new URL(page.url()).hash.includes('night=1'), true);
    assert.deepEqual(await cityCamera(page), day);
    await page.click('#city-places');
    assert.ok(await page.isVisible('[data-street="portico"]'));
    assert.ok(await page.isVisible('[data-street="sobornaya"]'));
    assert.equal(await page.locator('#sobornaya-notes').getAttribute('hidden'), null);
    const sources = await page
      .locator('#sobornaya-sources a')
      .evaluateAll((links) => links.map((a) => a.href));
    const catalogue = JSON.parse(await page.locator('#edition').textContent()).sources;
    const citations = [
      'plan11',
      'archivePlan1913',
      'sobor67',
      'sobor68',
      'yw165',
      'prokudin',
      'pv209403',
      'pv663881',
    ];
    assert.deepEqual(sources.toSorted(), citations.map((id) => new URL(catalogue[id][1]).href).sort());
    assert.ok(sources.some((link) => link.startsWith('https://yarwiki.ru/article/165/')));
    assert.equal(await page.locator('#sobornaya-notes a[href="/yaroslavl-walk#sobornaya-1911"]').count(), 1);
    assert.ok(await page.isVisible('[data-street="vlas"]'));
    assert.equal(await page.locator('[data-street="green-ruins"]').count(), 0);
    await page.click('[data-garden="green-lyceum"]');
    await page.waitForFunction(() =>
      document.querySelector('#city-map').dataset.view.startsWith('759,-307,')
    );
    await page.click('#city-next');
    await page.waitForSelector('#city-map[data-dates="1915"]');
    await page.click('#city-places');
    assert.equal(await page.locator('[data-street="sobornaya"]').count(), 0);
    assert.equal(await page.locator('#sobornaya-notes').getAttribute('hidden'), '');
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#city-exit,#picture-a,#picture-b,#timelapse').count(), 0);
    assert.ok(!requests.some(({ url }) => /\/yaroslavl\/(?:\d{4}\.webp|detail-|pick-)/.test(url)));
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

test('Yaroslavl keeps shared camera comparison and model links in 3D', async (t) => {
  // Render both sides of the curtain and the separate model in software.
  // Keep the 1440 × 900 layout and the same interaction deadlines.
  const { page, requests } = await citySession(t, { deviceScaleFactor: 0.5 });
  page.setDefaultTimeout(40000);
  await page.goto(origin + '/yaroslavl#compare=1911,1962&view=curtain');
  const scene = page.locator('#city-map');
  await page.waitForSelector('#city-map[data-dates="1911,1962"]');
  const [left, right] = (await scene.getAttribute('data-gardens')).split(',');
  assert.match(left, /green-lyceum/);
  assert.doesNotMatch(right, /green-lyceum/);
  assert.match(right, /green-lookout/);
  await page.goto(origin + '/yaroslavl#object=demidov-law&year=1911');
  await page.waitForSelector('#story[open] #city-focus:enabled');
  assert.match(await page.textContent('#story-title'), /Демидовский/);
  await page.waitForSelector('#model[data-key="demidov-law"]');
  await page.click('#screen');
  await page.waitForSelector('#viewer.wide');
  assert.ok(await page.locator('#story-text').evaluate((node) => node.inert));
  await page.keyboard.press('Escape');
  await page.waitForSelector('#story[open] #viewer:not(.wide)');
  assert.ok(await page.locator('#story-text').evaluate((node) => !node.inert));
  await page.click('#phases button:text-is("1918")');
  await page.waitForSelector('#city-map[data-dates="1918"]');
  await page.click('#city-focus');
  await page.waitForSelector('#city-map[data-selected="43841"]');
  assert.ok(!requests.some(({ url }) => /\/yaroslavl\/(?:\d{4}\.webp|detail-|pick-)/.test(url)));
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
      await page.click('[data-length="50"]');
      await page.click('[data-finish="wenge"]');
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
      if (service === 'marketplace') await page.click('[data-length="50"]');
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
    if (service === 'marketplace') assert.equal(await plain.textContent('#mp-total'), '1 600 ₽');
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

async function checkShelf(page, id, delivery, total) {
  const [size, finish, bracket, hardware, pack] = id.split('-');
  const expected = {
    length: size.slice(1),
    finish: { W: 'white', O: 'oak', V: 'wenge' }[finish],
    bracket: bracket === 'S' ? 'straight' : 'curved',
    hardware: hardware === 'W' ? 'white' : 'black',
    pack,
    delivery,
  };
  for (const [name, value] of Object.entries(expected)) {
    const attribute = 'data-' + name;
    const active = page.locator(`#mp-options [${attribute}][aria-pressed="true"]`);
    assert.equal(await active.count(), 1);
    assert.equal(await active.getAttribute(attribute), value);
  }
  assert.equal(await page.textContent('#mp-code'), id);
  assert.equal(await page.textContent('#mp-fee'), delivery === 'city' ? '500 ₽' : '0 ₽');
  assert.equal(await page.textContent('#mp-total'), total);
  const order = await page.textContent('#mp-order');
  assert.ok(order.includes(id));
  assert.ok(order.includes(size.slice(1) + ' × 14 × 2 см'), order);
  assert.match(order, delivery === 'city' ? /Ярославлю/ : /самовывоз/);
  assert.ok(order.endsWith(total), order);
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
    await page.waitForSelector('#mp-model[data-kit="S60-O-F-W-1"]');
    assert.ok(await page.isHidden('#mp-selected'));
    assert.equal(await page.inputValue('#mp-width'), '');
    assert.equal(await page.locator('[data-delivery=region]').count(), 0);
    await checkShelf(page, 'S60-O-F-W-1', 'pickup', '1 600 ₽');
    await page.fill('#mp-width', '73');
    assert.ok(await page.isHidden('#mp-total'));
    assert.ok(await page.isDisabled('#mp-show'));
    await page.press('#mp-width', 'Enter');
    assert.match(await page.textContent('#mp-remainder'), /13 см, по 6,5 см/);
    assert.ok(await page.isDisabled('[data-length="80"]'));
    assert.match(await page.textContent('#mp-shortfalls'), /80 см — не хватает 7 см/);
    await page.click('[data-pack="2"]');
    await page.click('[data-room="kitchen"]');
    await page.click('[data-hardware="black"]');
    await checkShelf(page, 'S60-O-F-B-2', 'pickup', '3 000 ₽');
    await page.press('[data-delivery="city"]', 'Space');
    assert.ok(await page.locator('[data-delivery="city"]:focus').count());
    await checkShelf(page, 'S60-O-F-B-2', 'city', '3 500 ₽');
    await page.waitForSelector('#mp-model[data-kit="S60-O-F-B-2"][data-scene="kitchen"]');
    await checkAccessibility(page);
    await page.click('#mp-show');
    await page.waitForSelector('#mp-result-title:focus');
    const choices = await page.textContent('#mp-order');
    assert.match(choices, /Свободная ширина 73 см/);
    assert.match(choices, /Комплект 3 000 ₽ \+ доставка по Ярославлю 500 ₽/);
    assert.equal(new URL(page.url()).hash, '#mp-selected');
    await checkAccessibility(page);
    await page.click('#mp-back');
    await page.waitForSelector('#mp-show:focus');
    assert.equal(await page.inputValue('#mp-width'), '73');
    assert.equal(await page.getAttribute('[data-room="kitchen"]', 'aria-pressed'), 'true');
    assert.equal(await page.textContent('#mp-order'), choices);
    await page.evaluate(() => {
      location.hash = 'terms';
    });
    await page.goBack();
    assert.equal(new URL(page.url()).hash, '#examples');
    assert.equal(await page.textContent('#mp-order'), choices);
    await goals('studio_seller_view', 1);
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
    assert.doesNotMatch(draft, /дуб|лиственниц|× 14|3 500 ₽|S60-O-F-B-2|самовывоз|Ярославлю/i);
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

test('marketplace A02/A03 · applied width, centring, errors and hardware stay in sync', async (t) => {
  const { page } = await session(t);
  await page.goto(origin + '/marketplace#examples');
  await page.waitForSelector('#mp-model[data-kit]');
  const checkBlocked = async () => {
    assert.ok(await page.isHidden('#mp-cost'));
    assert.equal(await page.textContent('#mp-total'), '');
    assert.equal(await page.textContent('#mp-order'), '');
    assert.ok(await page.isDisabled('#mp-show'));
    assert.ok(await page.isDisabled('#mp-copy'));
  };
  const measure = async (value) => {
    await page.fill('#mp-width', value);
    await checkBlocked();
    await page.click('#mp-apply');
  };
  await measure('39');
  await checkBlocked();
  assert.match(await page.textContent('#mp-width-status'), /Самая короткая полка — 40 см/);
  assert.equal(await page.locator('[data-length]:disabled').count(), 4);
  assert.equal(await page.getAttribute('#mp-width', 'aria-invalid'), 'true');
  await page.evaluate(() => (location.hash = 'mp-selected'));
  await page.waitForSelector('#mp-width:focus');
  assert.ok(await page.isHidden('#mp-selected'));
  await page.evaluate(() => (location.hash = 'examples'));
  for (const [text, length] of [
    ['40', 40],
    ['80', 80],
    ['73', 60],
    ['73,1', 60],
    ['73.1', 60],
  ]) {
    await measure(text);
    assert.equal(await page.getAttribute('[data-length][aria-pressed=true]', 'data-length'), String(length));
    const pct = await page
      .locator('#mp-board')
      .evaluate((board) => (100 * board.clientWidth) / board.parentElement.clientWidth);
    assert.ok(Math.abs(pct - (length / Number(text.replace(',', '.'))) * 100) < 0.3);
    const rest = await page.textContent('#mp-remainder');
    if (length !== 60) assert.match(rest, /впритык\. Уточните место под крепления/);
    else if (text === '73') assert.match(rest, /13 см, по 6,5 см/);
    else {
      assert.match(rest, /13,1 см, по 6,55 см/);
      assert.match(await page.textContent('#mp-shortfalls'), /не хватает 6,9 см/);
      assert.ok(await page.isDisabled('[data-length="80"]'));
    }
  }
  await page.click('[data-length="50"]');
  assert.match(await page.textContent('#mp-remainder'), /23,1 см, по 11,55 см/);
  for (const value of ['-2', 'абв', '73.01', '1000', '0']) {
    await measure(value);
    await checkBlocked();
    assert.match(await page.textContent('#mp-width-status'), /от 0,1 до 999,9 см/);
  }
  await page.click('#mp-clear');
  assert.equal(await page.inputValue('#mp-width'), '');
  assert.ok(await page.isEnabled('[data-length="80"]'));
  assert.doesNotMatch(await page.textContent('#mp-order'), /Свободная ширина/);
  await checkShelf(page, 'S50-O-F-W-1', 'pickup', '1 400 ₽');
  await page.click('[data-room=bedroom]');
  await page.click('[data-bracket=straight]');
  for (const [finish, color, replaced] of [
    ['oak', 'white', false],
    ['wenge', 'black', true],
    ['oak', 'black', false],
    ['white', 'white', true],
  ]) {
    await page.click('[data-finish=' + finish + ']');
    assert.equal(await page.getAttribute('[data-hardware][aria-pressed=true]', 'data-hardware'), color);
    assert.equal(await page.locator('[data-hardware]:disabled').count(), finish === 'oak' ? 0 : 1);
    assert.equal((await page.textContent('#mp-constraint')).includes('Цвет крепежа изменён'), replaced);
    assert.equal(await page.getAttribute('[data-bracket=straight]', 'aria-pressed'), 'true');
    assert.equal(await page.getAttribute('[data-room=bedroom]', 'aria-pressed'), 'true');
    assert.equal(await page.textContent('#mp-total'), '1 400 ₽');
  }
  await page.click('#mp-try');
  await checkShelf(page, 'S60-W-S-W-1', 'pickup', '1 600 ₽');
  await page.fill('#mp-width', '');
  assert.equal(await page.textContent('#mp-total'), '1 600 ₽');
  assert.ok(await page.isHidden('#mp-fit'));
});

test('marketplace A09 · missing kit or missing price blocks the receipt and allows a full reset', async (t) => {
  const { page } = await session(t);
  const source = await readFile(new URL('../public/studio/shelves.js', import.meta.url), 'utf8');
  const body = source.replace('190000, 360000', 'null, 360000');
  assert.notEqual(body, source);
  await page.route('**/studio/shelves.js', (route) =>
    route.fulfill({ contentType: 'text/javascript', body })
  );
  await page.goto(origin + '/marketplace#examples');
  await page.waitForSelector('#mp-model[data-kit]');
  const price = page.locator('[data-length="80"]');
  const unknown = page.locator('[data-length]').nth(1);
  await unknown.evaluate((button) => (button.dataset.length = '100'));
  for (const invalid of [price, unknown]) {
    await invalid.click();
    assert.equal(await page.textContent('#mp-total'), '');
    assert.equal(await page.textContent('#mp-order'), '');
    assert.ok(await page.isHidden('#mp-cost'));
    assert.ok(await page.isDisabled('#mp-copy'));
    assert.ok(await page.isDisabled('#mp-show'));
    assert.equal(await page.innerText('#mp-error p'), 'Не удалось рассчитать пример');
    if (invalid === unknown) assert.ok(await page.isHidden('#mp-model'));
    await page.click('#mp-reset');
    await page.waitForSelector('#mp-model[data-kit="S60-O-F-W-1"]');
    await checkShelf(page, 'S60-O-F-W-1', 'pickup', '1 600 ₽');
    assert.ok(await page.isHidden('#mp-error'));
  }
});

test('marketplace A05 · orbit, zoom, switching rooms, full view and steel profiles use a live mesh', async (t) => {
  const { page, requests } = await session(t);
  // Firefox may report the old and new positions in a single batch on a fragment jump.
  await page.addInitScript(() => {
    window.IntersectionObserver = class extends IntersectionObserver {
      constructor(callback, options) {
        super((entries, observer) => {
          const last = entries.at(-1);
          if (last.target.id === 'mp-stage' && last.isIntersecting)
            entries = [{ target: last.target, isIntersecting: false }, ...entries];
          callback(entries, observer);
        }, options);
      }
    };
  });
  await page.goto(origin + '/marketplace#examples');
  const model = page.locator('#mp-model');
  await page.waitForSelector('#mp-model[data-kit]');
  const frame = () =>
    model.evaluate(async (canvas) => {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const copy = document.createElement('canvas');
      copy.width = 72;
      copy.height = 96;
      copy.getContext('2d').drawImage(canvas, 0, 0, 72, 96);
      return copy.toDataURL();
    });
  const first = await frame();
  await model.press('ArrowRight');
  const rotated = await frame();
  assert.ok(rotated !== first);
  await page.click('#mp-zoom-in');
  assert.ok((await frame()) !== rotated);
  await page.click('[data-room=hall]');
  await page.waitForSelector('#mp-model[data-scene=hall]');
  await page.click('[data-room=living]');
  await page.click('#mp-zoom-out');
  assert.ok((await frame()) === rotated, 'Room changes preserve the orbit and zoom');
  await page.click('#mp-decor');
  assert.ok((await frame()) !== rotated);
  await page.click('#mp-decor');
  await page.click('#mp-detail');
  await page.waitForSelector('#mp-model[data-view=details]');
  assert.deepEqual(await page.locator('#mp-dimensions text').allTextContents(), ['60 см', '14 см', '2 см']);
  await page.click('#mp-grain');
  await page.waitForSelector('#mp-model[data-view=grain]');
  assert.equal(await page.locator('#mp-dimensions text').count(), 0);
  assert.match(await page.textContent('#mp-part'), /дуб/);
  const oak = await frame();
  await model.press('ArrowUp');
  assert.notEqual(await frame(), oak);
  await model.press('Home');
  assert.equal(await frame(), oak);
  await page.click('[data-finish=white]');
  await page.waitForSelector('#mp-model[data-view=grain][data-kit="S60-W-F-W-1"]');
  assert.notEqual(await frame(), oak);
  assert.match(await page.textContent('#mp-part'), /белый/);
  await page.click('[data-finish=oak]');
  await page.waitForSelector('#mp-model[data-view=grain][data-kit="S60-O-F-W-1"]');
  assert.equal(await frame(), oak);
  await page.click('#mp-measured');
  await page.waitForSelector('#mp-model[data-view=details]');
  assert.equal(await page.locator('#mp-dimensions text').count(), 3);
  await page.click('#mp-closeup');
  await page.waitForSelector('#mp-model[data-view=hardware]');
  const curved = await frame();
  await page.click('[data-bracket=straight]');
  await page.waitForSelector('#mp-model[data-kit="S60-O-S-W-1"]');
  assert.ok((await frame()) !== curved);
  assert.match(await page.textContent('#mp-part'), /Прямой/);
  await page.click('#mp-expand');
  await page.waitForSelector('#mp-dialog[open] #mp-close:focus');
  const box = await model.boundingBox();
  assert.ok(box.width > 800);
  const expanded = await frame();
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.6, { steps: 4 });
  await page.mouse.up();
  assert.ok((await frame()) !== expanded);
  await page.keyboard.press('Escape');
  await page.waitForSelector('#mp-expand:focus');
  await page.click('#mp-detail');
  await page.click('[data-bracket=curved]');
  await page.waitForSelector('#mp-model[data-view=interior][data-kit="S60-O-F-W-1"]');
  assert.ok((await frame()) === rotated);
  await model.press('Home');
  assert.ok((await frame()) === first);
  assert.equal(await page.textContent('#mp-total'), '1 600 ₽');
  const images = requests.filter((r) => /\/studio\/shelves\/.*\.(webp|jpg)$/.test(r.url));
  assert.equal(images.length, 7);
  assert.equal(images.filter((r) => r.url.includes('/start-')).length, 1);
  const bytes = await page.evaluate(() =>
    performance
      .getEntriesByType('resource')
      .filter((r) => /\/studio\/shelves\/.*\.(webp|jpg)$/.test(r.name))
      .reduce((n, r) => n + r.encodedBodySize, 0)
  );
  assert.ok(bytes > 0 && bytes < 500000);
});

test('marketplace A05 · lost renderer, stale card, failed card and retry never show the wrong kit', async (t) => {
  const { page } = await session(t);
  await page.addInitScript(() => {
    const native = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...options) {
      if (type === 'webgl2' && !window.allowGPU) return null;
      return native.call(this, type, ...options);
    };
  });
  const old = Promise.withResolvers();
  let unblock = false;
  await page.route('**/studio/shelves/S60-O-F-W-1.webp', (route) => old.resolve(route));
  await page.route('**/studio/shelves/S80-V-S-B-2.webp', (route) =>
    unblock ? route.continue() : route.abort()
  );
  await page.goto(origin + '/marketplace#examples', { waitUntil: 'domcontentloaded' });
  const delayed = await old.promise;
  await page.evaluate(() => {
    for (const selector of [
      '[data-length="50"]',
      '[data-bracket=straight]',
      '[data-finish=wenge]',
      '[data-pack="2"]',
      '[data-length="80"]',
    ]) {
      document.querySelector(selector).click();
    }
  });
  await page.waitForSelector('#mp-visual-error');
  await checkShelf(page, 'S80-V-S-B-2', 'pickup', '3 600 ₽');
  assert.match(await page.textContent('#mp-fallback'), /80 × 14 × 2 см.*венге.*Прямые кронштейны, чёрные/);
  await delayed.continue();
  await page.waitForLoadState('load');
  assert.equal(await page.locator('#mp-stage > img').count(), 0);
  assert.ok(await page.isHidden('#mp-poster'));
  unblock = true;
  await page.click('#mp-retry');
  await page.waitForSelector('#mp-stage > img[src$="S80-V-S-B-2.webp"]');
  assert.equal(await page.locator('#mp-stage > img').count(), 1);
  await page.evaluate(() => (window.allowGPU = true));
  await page.click('#mp-reconnect');
  await page.waitForSelector('#mp-model[data-kit="S80-V-S-B-2"]');
  assert.equal(await page.locator('#mp-stage > img').count(), 0);
  assert.equal(await page.textContent('#mp-render-status'), '');
});

test('marketplace A06/A07 · hash history, clean studio form and independent edits survive both example links', async (t) => {
  const { page, requests } = await session(t);
  await page.goto(origin + '/marketplace#examples');
  await page.waitForSelector('#mp-model[data-kit]');
  await page.click('#mp-try');
  await page.click('[data-length="50"]');
  await page.click('[data-pack="2"]');
  await page.click('[data-room=office]');
  await page.click('[data-delivery=city]');
  await page.click('#mp-show');
  await page.waitForSelector('#mp-result-title:focus');
  const summary = await page.textContent('#mp-order');
  assert.match(summary, /S50-O-F-W-2[\s\S]*3 100 ₽/);
  await page.goBack();
  await page.waitForSelector('#mp-show:focus');
  assert.equal(new URL(page.url()).hash, '#examples');
  assert.equal(await page.inputValue('#mp-width'), '73');
  assert.equal(await page.getAttribute('[data-room=office]', 'aria-pressed'), 'true');
  await page.goForward();
  await page.waitForSelector('#mp-result-title:focus');
  assert.equal(await page.textContent('#mp-order'), summary);
  await page.click('#mp-back');
  await page.waitForSelector('#mp-show:focus');
  const answer = 'Собственные изделия для дома';
  const edits = { review: 'Моя правка для разбора', launch: 'Моя правка для запуска' };
  for (const edited of [false, true])
    for (const intent of ['review', 'launch']) {
      await page.click('.mp-contact [data-request-intent=' + intent + ']');
      await page.waitForSelector('#answer:focus');
      assert.equal(new URL(page.url()).hash, '#contact');
      assert.equal(await page.getAttribute('#brief [data-intent=' + intent + ']', 'aria-pressed'), 'true');
      const empty = !edited && intent === 'review';
      assert.equal(await page.inputValue('#answer'), empty ? '' : answer);
      if (empty) {
        await page.click('.mp-contact [data-request-intent=review]');
        await page.waitForSelector('#answer:focus');
        assert.equal(new URL(page.url()).hash, '#contact');
      }
      for (const field of await page.locator('#details textarea').all())
        assert.equal(await field.inputValue(), '');
      if (empty) await page.fill('#answer', answer);
      await submit(page);
      const message = await page.inputValue('#message');
      assert.doesNotMatch(message, /73 см|S50-O-F-W-2|лиственница|Ярославл|3 100 ₽|полк/i);
      if (edited) assert.equal(message, edits[intent]);
      else await page.fill('#message', edits[intent]);
      await page.evaluate(() => (location.hash = 'examples'));
      assert.equal(await page.textContent('#mp-order'), summary);
    }
  assert.ok(!requests.some((r) => r.url.includes('t.me/')));
  await page.goto(origin + '/marketplace#mp-selected');
  await page.reload();
  await page.waitForSelector('#mp-result-title:focus');
  assert.equal(await page.inputValue('#mp-width'), '');
  assert.equal(await page.getAttribute('[data-room=living]', 'aria-pressed'), 'true');
  assert.match(await page.textContent('#mp-order'), /S60-O-F-W-1[\s\S]*1 600 ₽/);
  assert.doesNotMatch(await page.textContent('#mp-order'), /Свободная ширина/);
});

test('marketplace A08/A11 · once per load, explicit seller view and a private copy even after denial', async (t) => {
  const { page, context, requests, goals, metrics } = await session(t);
  await page.addInitScript(() => {
    window.copied = [];
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          if (window.deny) throw new DOMException('Denied', 'NotAllowedError');
          window.copied.push(text);
        },
      },
    });
  });
  await page.goto(origin + '/marketplace?audit=PRIVATE_DEMO#mp-selected');
  await page.waitForSelector('#mp-back');
  await goals('studio_example', 0);
  await goals('studio_seller_view', 0);
  await page.click('#mp-back');
  await page.waitForSelector('#mp-show:focus');
  await page.click('#mp-show');
  await goals('studio_example', 1);
  await goals('studio_seller_view', 1);
  await page.click('#mp-back');
  await page.waitForSelector('#mp-show:focus');
  await page.fill('#mp-width', '97,7');
  await page.press('#mp-width', 'Enter');
  for (const name of [
    'pack="2"',
    'length="40"',
    'length="60"',
    'hardware=black',
    'bracket=straight',
    'delivery=city',
  ]) {
    await page.click('[data-' + name + ']');
  }
  await page.click('#mp-show');
  await page.waitForSelector('#mp-result-title:focus');
  const summary = await page.textContent('#mp-order');
  await page.click('#mp-copy');
  assert.equal(await page.textContent('#mp-copy-status'), 'Скопировано');
  assert.deepEqual(await page.evaluate(() => window.copied), [summary]);
  assert.ok(summary.startsWith('ДЕМО'));
  await page.click('#mp-back');
  await page.click('[data-length="50"]');
  assert.equal(await page.textContent('#mp-copy-status'), '');
  await page.click('#mp-show');
  await page.waitForSelector('#mp-result-title:focus');
  await page.evaluate(() => (window.deny = true));
  await page.click('#mp-copy');
  const receipt = await page.textContent('#mp-order');
  assert.notEqual(receipt, summary);
  assert.deepEqual(await page.evaluate(() => window.copied), [summary]);
  assert.equal(await page.textContent('#mp-copy-status'), 'Текст выделен. Скопируйте его вручную.');
  const selected = await page.evaluate(() => getSelection().toString());
  assert.equal(selected.replace(/\s+/g, ' '), receipt.replace(/\s+/g, ' '));
  assert.equal(context.pages().length, 1);
  const hits = (await metrics()).filter((e) => e[1] === 'reachGoal').map((e) => e.slice(2));
  assert.deepEqual(hits, [
    ['studio_example', { service: 'marketplace', niche: 'shelves' }],
    ['studio_seller_view', { service: 'marketplace' }],
  ]);
  assert.doesNotMatch(
    JSON.stringify(await metrics()),
    /PRIVATE_DEMO|97[,.]7|S50-O-S|Ярославл|полк|mp-selected/i
  );
  assert.doesNotMatch(JSON.stringify(requests), /97[,.]7|t\.me\//);
});

test('marketplace A10 · controls stay reachable by keyboard, without statistics and on all screen sizes', async (t) => {
  const local = await startLocalStudio();
  t.after(() => local.close());
  const { page, requests } = await session(t, { base: local.origin, viewport: { width: 360, height: 740 } });
  await page.goto(local.origin + '/marketplace#examples');
  await page.waitForSelector('#mp-model[data-kit]');
  await page.evaluate(() => document.fonts.ready);
  await page.press('#mp-try', 'Enter');
  await page.press('#mp-width', 'Enter');
  await page.press('#mp-show', 'Enter');
  await page.waitForSelector('#mp-result-title:focus');
  await page.press('#mp-back', 'Enter');
  await page.waitForSelector('#mp-show:focus');
  for (const chord of ['Shift+Tab', 'Tab']) {
    const seen = new Set();
    for (let i = 0; i < 24; i++) {
      await page.keyboard.press(chord);
      const current = await page.evaluate(() => {
        const el = document.activeElement;
        const { left, top, width, height, bottom } = el.getBoundingClientRect();
        const target = document.elementFromPoint(left + width / 2, top + height / 2);
        return {
          id: el.id,
          label: el.outerHTML.slice(0, 100),
          reachable: top >= 0 && bottom <= innerHeight + 1 && el.contains(target),
        };
      });
      assert.ok(current.reachable, current.label);
      seen.add(current.id);
      if (current.id === (chord === 'Tab' ? 'mp-show' : 'mp-try')) break;
    }
    assert.ok(seen.has('mp-width') && seen.has('mp-apply'));
  }
  for (const [width, height] of [
    [360, 740],
    [390, 844],
    [768, 1024],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.getElementById('examples').scrollIntoView());
    const sizes = await page.evaluate(() => {
      const broken = [];
      for (const field of document.querySelectorAll(
        '#examples button,#examples a,#examples input,#examples summary'
      )) {
        const { width, height } = field.getBoundingClientRect();
        if (width && height && (width < 44 || height < 44 || field.scrollWidth > field.clientWidth + 1))
          broken.push(field.outerHTML.slice(0, 80));
      }
      if (document.documentElement.scrollWidth > innerWidth) broken.push('page');
      return broken;
    });
    assert.deepEqual(sizes, [], width + 'px');
  }
  assert.equal(await page.locator('iframe[src*="counter"]').count(), 0);
  assert.ok(requests.every(({ url }) => new URL(url).origin === local.origin));
});

test('marketplace A05/A07 · unavailable 3D modules leave the catalogue and legacy fragments working', async (t) => {
  const { page } = await session(t, { block: ['/studio/shelves/mesh.js'] });
  await page.goto(origin + '/marketplace#examples');
  await page.waitForSelector('#mp-stage > img[src$="S60-O-F-W-1.webp"]');
  await page.click('[data-length="80"]');
  await page.waitForSelector('#mp-stage > img[src$="S80-O-F-W-1.webp"]');
  await checkShelf(page, 'S80-O-F-W-1', 'pickup', '1 900 ₽');
  const hash = async (id) => {
    await page.evaluate(
      (id) =>
        new Promise((resolve) => {
          window.addEventListener('hashchange', () => resolve(), { once: true });
          location.hash = id;
        }),
      id
    );
  };
  for (const id of ['mp-item', 'mp-order', 'mp-selected']) {
    await hash(id);
    await page.waitForSelector('#mp-result-title:focus');
    assert.match(await page.textContent('#mp-order'), /S80-O-F-W-1/);
    await hash('mp-price');
    assert.ok(await page.isVisible('#mp-total'));
    assert.equal(await page.textContent('#mp-total'), '1 900 ₽');
  }
  for (const id of ['mp-method', 'mp-fee', 'development', 'terms', 'contact', 'brief', 'examples']) {
    await hash(id);
    assert.ok(await page.isVisible('#' + id));
  }
  assert.equal(await page.textContent('#mp-code'), 'S80-O-F-W-1');
});

test('marketplace A11 · five changes and two explicit opens emit just two allowlisted goals', async (t) => {
  const { page, goals, metrics } = await session(t);
  await page.goto(origin + '/marketplace#examples');
  await page.waitForSelector('#mp-model[data-kit]');
  await page.click('[data-room=office]');
  await goals('studio_example', 0);
  await page.evaluate(() => {
    for (const choice of ['length="50"', 'pack="2"', 'hardware=black', 'bracket=straight', 'length="40"']) {
      document.querySelector('[data-' + choice + ']').click();
    }
  });
  await goals('studio_example', 1);
  await goals('studio_seller_view', 0);
  for (let i = 0; i < 2; i++) {
    await page.click('#mp-show');
    await page.waitForSelector('#mp-result-title:focus');
    await page.click('#mp-back');
    await page.waitForSelector('#mp-show:focus');
  }
  await goals('studio_seller_view', 1);
  assert.deepEqual(
    (await metrics()).filter((call) => call[1] === 'reachGoal').map((call) => call.slice(2)),
    [
      ['studio_example', { service: 'marketplace', niche: 'shelves' }],
      ['studio_seller_view', { service: 'marketplace' }],
    ]
  );
});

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
  assert.match(order, /60 × 14 × 2 см/);
  assert.match(order, /лиственница · цвет «дуб»/);
  assert.match(await page.textContent('#discovery'), /по 6,5 см[\s\S]*3 500 ₽/);
  assert.ok(await page.isVisible('#mp-poster img'));
  assert.match(order, /1 600 ₽/);
  assert.equal(await page.textContent('#mp-total'), '1 600 ₽');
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

test('Yaroslavl keeps the winter stops and lights local to December 2026', async (t) => {
  const { page, requests } = await citySession(t, { viewport: { width: 860, height: 620 } });
  page.setDefaultTimeout(40000);
  const { december } = JSON.parse(await readFile(new URL('../yaroslavl-city/edition.json', import.meta.url)));
  const waitForWinterView = (key) =>
    page.waitForSelector('#city-map[data-dates="2026"][data-view="' + december[key].camera.join(',') + '"]');
  const winterFile = '/yaroslavl/city3d-december.bin';
  await page.goto(origin + '/yaroslavl#year=2025&camera=227,166,139,54.2,31,0');
  await page.waitForSelector('#city-map[data-dates="2025"]');
  assert.ok(!requests.some(({ url }) => new URL(url).pathname === winterFile));
  const baseline = await cityCamera(page);
  // A bad seasonal asset cannot leave new dates or hit areas on the previous map.
  await page.route('**/city3d-december.bin*', (route) => route.fulfill({ body: 'wrong revision' }), {
    times: 1,
  });
  await page.click('#city-next');
  await page.waitForSelector('#city-status button');
  assert.equal(await page.getAttribute('#city-map', 'data-dates'), '2025');
  await page.click('#city-status button');
  await page.waitForSelector('#city-map[data-dates="2026"]');
  assert.deepEqual(await cityCamera(page), baseline);
  assert.equal(await page.locator('#winter-tours').count(), 0);
  for (const key of [
    'kirova',
    'deputatskaya',
    'nakhimsona',
    'andropova',
    'maksimova',
    'pereulok',
    'chapel',
    'square',
  ]) {
    await page.click('#city-places');
    assert.equal(await page.locator('#winter-stops [data-winter]').count(), 8);
    await page.click('#winter-stops [data-winter="' + key + '"]');
    if (key !== 'square') await waitForWinterView(key);
    else await page.waitForFunction(() => document.querySelector('#city-map').dataset.view.endsWith(',0'));
    const here = await cityCamera(page);
    assert.equal(
      here.at(-1),
      key === 'square' ? 0 : ['maksimova', 'pereulok', 'chapel'].includes(key) ? 1 : 3
    );
  }
  await page.click('#city-places');
  assert.equal(await page.locator('#winter-stops [data-winter-look]').count(), 21);
  await page.locator('#winter-notes summary').click();
  assert.ok(await page.locator('#winter-sources a[href="https://vk.ru/wall-44527927_12724"]').isVisible());
  assert.ok(await page.locator('#winter-sources a[href*="76835065"]').isVisible());
  assert.ok(await page.locator('#winter-sources a[href*="formaf.ru/projects/"]').isVisible());
  assert.ok(await page.locator('#winter-sources a[href*="102336-"]').isVisible());
  assert.ok(await page.locator('#winter-sources a[href*="76746824"]').isVisible());
  await page.keyboard.press('Escape');
  await page.click('#city-prev');
  await page.waitForSelector('#city-map[data-dates="2025"]');
  assert.deepEqual(await cityCamera(page), baseline);
  await page.goto(origin + '/yaroslavl#winter=deputatskaya&year=2026');
  await waitForWinterView('deputatskaya');
  await page.setViewportSize({ width: 320, height: 650 });
  await page.goto(origin + '/yaroslavl#winter=square&year=2026');
  await page.waitForSelector('#city-map[data-dates="2026"]');
  assert.equal(await page.locator('#winter-tours').count(), 0);
  await page.click('#city-places');
  await page.click('#winter-stops [data-winter="nakhimsona"]');
  await waitForWinterView('nakhimsona');
  await page.click('#city-places');
  await page.click('[data-winter-look="firebird"]');
  await page.waitForFunction(() => document.querySelector('#city-map').dataset.view.endsWith(',1'));
  assert.equal((await cityCamera(page)).at(-1), 1);
  assert.equal(await page.isVisible('#city-spots'), false);
  await page.locator('#city-map').click();
  await page.waitForSelector('#winter-selection button');
  assert.equal(await page.innerText('#winter-selection button'), 'Жар-птица');
  await page.click('#winter-selection button');
  assert.equal(await page.isVisible('#city-spots'), false);
  await page.goto(origin + '/yaroslavl#winter=wallet&year=2026');
  await waitForWinterView('wallet');
  assert.equal((await cityCamera(page)).at(-1), 1);
  await page.click('#city-places');
  assert.equal(await page.innerText('#winter-selection button'), '«Кошелёк»');
  await page.keyboard.press('Escape');
  await page.goto(origin + '/yaroslavl#winter=maksimova&year=2026');
  await waitForWinterView('maksimova');
  const music = await cityCamera(page);
  assert.deepEqual(music, december.maksimova.camera);
  await page.click('#city-places');
  await page.click('[data-winter-look="piano"]');
  await page.waitForSelector('#city-spots', { state: 'hidden' });
  // The dialog closes before the next frame records the position. Both views
  // share the same active street, so wait for the full camera pose.
  await page.waitForSelector('#city-map[data-view="' + december.piano.camera.join(',') + '"]');
  await page.locator('#city-map').click();
  await page.waitForSelector('#winter-selection button');
  assert.equal(await page.innerText('#winter-selection button'), 'Фонтан-рояль');
  // The pierced metal globe is selectable through its narrow openings too.
  await page.click('[data-winter-look="lace"]');
  await page.waitForSelector('#city-map[data-view="' + december.lace.camera.join(',') + '"]');
  await page.locator('#city-map').click();
  await page.waitForSelector('#winter-selection button');
  assert.equal(await page.innerText('#winter-selection button'), 'Ажурный шар');
  await page.click('[data-winter-look="basin"]');
  await waitForWinterView('basin');
  assert.deepEqual(await cityCamera(page), december.basin.camera);
});
