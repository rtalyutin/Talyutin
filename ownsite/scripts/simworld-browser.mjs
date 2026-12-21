import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import axe from 'axe-core';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';

let browser, server;
before(async () => {
  server = await startLocalStudio({ AI_CODE_METRIKA_ID: '12345' });
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  await server?.close();
});

async function visit(t, options = {}) {
  const page = await browser.newPage({
    locale: 'ru-RU',
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 800 },
    ...options,
  });
  const errors = [];
  const paths = [];
  page.setDefaultTimeout(15000);
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== server.origin || !/^\/simworld(?:\/|$)/.test(url.pathname)) {
      errors.push(url.href);
      return route.abort();
    }
    paths.push(url.pathname);
    return route.continue();
  });
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.goto(server.origin + '/simworld');
  await page.waitForSelector('.shell.open');
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.textContent('#success'), '82,0%');
  assert.equal(paths.includes('/simworld/film.mp4'), false);
  assert.equal(await page.getAttribute('#audio', 'aria-pressed'), 'false');
  return { page, paths };
}

test('world 42 plays under the production policy with local fonts, sound and a changing language', async (t) => {
  const { page, paths } = await visit(t);
  for (const face of ['lora', 'manrope']) {
    assert.ok(paths.includes('/simworld/fonts/' + face + '-cyrillic.woff2'));
  }
  assert.equal(await page.locator('.shell:enabled').count(), 2);
  assert.equal(
    await page
      .locator('#comparison .track span')
      .evaluateAll(
        (bars) =>
          bars.filter((bar) => bar.offsetWidth > 0 && bar.offsetWidth < bar.parentElement.offsetWidth).length
      ),
    4
  );
  await page.click('#listen');
  assert.equal(await page.getAttribute('#audio', 'aria-pressed'), 'true');
  await page.click('#audio');
  await page.click('#join');
  await page.click('#clue');
  assert.match(await page.textContent('#feedback'), /№ 2/);
  await page.locator('.shell:enabled').first().click();
  await page.waitForSelector('#next:visible');
  await page.click('#next');
  assert.match(await page.textContent('#status'), /^2 из 5/);
  await page.click('#leave');
  await page.click('#switch');
  assert.equal(await page.textContent('#success'), '83,2%');
  await page.click('.reef:first-child');
  await page.click('[data-step="0"]');
  assert.equal(await page.textContent('#success'), '50,0%');
  await page.click('[data-step="48000"]');
  await page.click('#pairs summary');
  assert.equal(await page.locator('#every-pair .example:visible').count(), 28);
  await page.click('#send');
  await page.waitForSelector('#send:enabled');
  assert.match(await page.textContent('#future-score'), /79,5%/);
  assert.equal(paths.includes('/simworld/film.mp4'), false);
});

test('phone controls fit a six-digit world, film loads on demand and pauses on exit', async (t) => {
  const { page, paths } = await visit(t, {
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'no-preference',
  });
  await page.tap('#world');
  await page.fill('#number', '999999');
  await page.press('#number', 'Enter');
  assert.equal(await page.textContent('#seed'), '999999');
  for (const [width, height] of [
    [320, 600],
    [640, 400],
    [375, 812],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    );
    const fits = await page.evaluate(() => {
      const root = document.documentElement;
      const brand = document.getElementById('world').getBoundingClientRect();
      const tools = document.querySelector('.tools').getBoundingClientRect();
      return root.scrollWidth === root.clientWidth && brand.right <= tools.left && tools.right <= innerWidth;
    });
    assert.ok(fits, width + 'px');
  }
  await page.tap('#watch');
  await page.tap('#film');
  await page.waitForFunction(() => document.getElementById('screen').currentTime > 0);
  assert.ok(paths.includes('/simworld/film.mp4'));
  const player = page.locator('#screen');
  await player.evaluate((video) => {
    video.textTracks[0].mode = 'showing';
    video.currentTime = 55;
  });
  await page.waitForFunction(() => {
    const video = document.getElementById('screen');
    return !video.seeking && video.currentTime >= 55 && video.textTracks[0].cues?.length > 0;
  });
  assert.equal(await player.evaluate((video) => Math.round(video.duration)), 75);
  await page.tap('#cinema .close');
  await page.waitForFunction(() => document.getElementById('screen').paused);
  assert.equal(await page.isVisible('#cinema'), false);
  assert.equal(await page.textContent('#watch-label'), 'Наблюдать');
  assert.equal(await page.textContent('#seed'), '999999');
});

test('the initial page is accessible and all internal links resolve', async (t) => {
  const { page } = await visit(t);
  const links = await page
    .locator('a[href^="#"], use')
    .evaluateAll((elements) =>
      elements
        .map((node) => node.getAttribute('href'))
        .filter((url) => !document.getElementById(url.slice(1)))
    );
  assert.deepEqual(links, []);
  await page.evaluate(axe.source);
  const issues = await page.evaluate(async () => {
    const result = await window.axe.run(document);
    return result.violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)]);
  });
  assert.deepEqual(issues, []);
});
