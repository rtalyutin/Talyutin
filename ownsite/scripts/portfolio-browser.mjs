import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { startLocalStudio } from './studio-fixture.mjs';

let browser, server;
before(async () => {
  server = await startLocalStudio();
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  await server?.close();
});

async function portfolio(t, { setup, ...options } = {}) {
  const page = await browser.newPage({
    locale: 'ru-RU',
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
    ...options,
  });
  const errors = [];
  const requests = [];
  page.setDefaultTimeout(7500);
  if (setup) await setup(page);
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== server.origin) {
      if (url.hostname !== 'mc.yandex.ru') errors.push(url.hostname);
      return route.fulfill({ contentType: 'text/javascript', body: '' });
    }
    requests.push(url.pathname);
    return route.continue();
  });
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.goto(server.origin + '/portfolio');
  await page.evaluate(() => document.fonts.ready);
  return { page, requests };
}

test('the first screen and work link are readable and usable without JavaScript', async (t) => {
  const { page } = await portfolio(t, { javaScriptEnabled: false });
  assert.ok(await page.locator('#hero-title').isVisible());
  assert.ok(await page.locator('.intro').isVisible());
  await page.locator('.work-link').click();
  assert.equal(page.url(), server.origin + '/portfolio#works');
  await page.locator('[data-project="dashboard"]').click();
  assert.ok(await page.locator('#selected-case-title').isVisible());
  assert.ok(await page.locator('.case-fallback-close').isVisible());
});

test('responsive portfolio keeps normal text and touch targets at their rendered size', async (t) => {
  const { page, requests } = await portfolio(t);
  for (const width of [
    320, 365, 366, 390, 391, 420, 421, 480, 481, 720, 721, 768, 880, 881, 1024, 1080, 1081, 1440, 1920,
  ]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => {
      const box = (selector) => document.querySelector(selector).getBoundingClientRect();
      return {
        width: document.documentElement.scrollWidth,
        heading: box('#hero-title').height,
        body: box('.intro').height,
        action: box('.work-link').height,
        nav: box('.contact-link').height,
        filters: box('.filter').height,
        end: box('.work-link').bottom,
      };
    });
    assert.equal(dimensions.width, width);
    assert.ok(dimensions.heading >= 60, 'heading too small at ' + width);
    assert.ok(dimensions.body >= 36, 'description too small at ' + width);
    assert.ok(dimensions.action >= 44, 'link too small at ' + width);
    assert.ok(dimensions.nav >= 44 && dimensions.nav <= 46, 'masthead wraps at ' + width);
    assert.ok(dimensions.filters >= 44, 'filters too small at ' + width);
    assert.ok(dimensions.end <= 900, 'work link below the fold at ' + width);
  }
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  assert.equal(await page.locator('.relief canvas').count(), 0);
  assert.ok(await page.locator('.relief img').evaluate((image) => image.naturalWidth === 1200));
  assert.ok(!requests.includes('/api/works'));
  await page.locator('[data-filter="systems"]').click();
  await page.locator('[data-project="dashboard"]').click();
  await page.waitForSelector('#case-title:has-text("Dashboard")');
  assert.equal(requests.filter((path) => path === '/api/works').length, 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-project="dashboard"]:focus').count(), 1);
  assert.equal(await page.locator('[data-project]:visible').count(), 1);
});

async function checkAccessibility(page) {
  const issues = await page.evaluate(async () => {
    const report = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    });
    return report.violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)]);
  });
  assert.deepEqual(issues, []);
}

test('the catalogue and an open case pass automated accessibility checks on desktop and mobile', async (t) => {
  const { page } = await portfolio(t);
  await page.evaluate(axe.source);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await checkAccessibility(page);
    await page.locator('[data-project="dashboard"]').click();
    await page.waitForSelector('#case-title:has-text("Dashboard")');
    await checkAccessibility(page);
    await page.keyboard.press('Escape');
  }
});

// The browser owns layout, observer notifications and actual canvas painting.
// Control only time, so that tests do not depend on frame rate or CPU speed.
async function clock(page) {
  const time = new Date('2026-03-22T00:00:00Z');
  await page.clock.install({ time });
  await page.clock.pauseAt(new Date(time.getTime() + 1000));
  await page.addInitScript(() => {
    window.paints = 0;
    const clear = CanvasRenderingContext2D.prototype.clearRect;
    CanvasRenderingContext2D.prototype.clearRect = function (...args) {
      window.paints++;
      return clear.apply(this, args);
    };
  });
}

async function inView(page, selector) {
  await page.evaluate(
    (selector) =>
      new Promise((resolve) => {
        const observer = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          resolve();
        });
        observer.observe(document.querySelector(selector));
      }),
    selector
  );
}

async function snapshot(page) {
  return page.locator('.relief canvas').evaluate((canvas) => {
    const swatch = document.createElement('canvas');
    swatch.width = swatch.height = 32;
    swatch.getContext('2d').drawImage(canvas, 0, 0, 32, 32);
    return swatch.toDataURL();
  });
}

test('one visible entrance, then idle, responsive to the signature and no replay after scroll or pagehide', async (t) => {
  const { page, requests } = await portfolio(t, {
    viewport: { width: 1080, height: 840 },
    reducedMotion: 'no-preference',
    setup: clock,
  });
  const canvas = page.locator('.relief canvas');
  const poster = page.locator('.relief img');
  await inView(page, '.reference-scene');
  await page.clock.runFor(64);
  const start = await snapshot(page);
  assert.equal(await poster.isVisible(), false);
  await page.clock.fastForward(2020);
  const resting = await snapshot(page);
  assert.notEqual(start, resting);
  const count = await page.evaluate(() => window.paints);
  await page.clock.fastForward(3000);
  assert.equal(await page.evaluate(() => window.paints), count, 'must stop requesting frames at rest');

  await page.locator('.signature span').nth(3).hover({ force: true });
  await page.clock.runFor(960);
  assert.equal(await page.locator('.signature .current').textContent(), 'Ю');
  assert.notEqual(await snapshot(page), resting);
  await page.mouse.move(0, 0);
  await page.evaluate(() => document.querySelector('#approach').scrollIntoView({ behavior: 'instant' }));
  await canvas.waitFor({ state: 'detached' });
  assert.ok(await poster.isVisible());
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await inView(page, '.reference-scene');
  await page.clock.runFor(64);
  assert.equal(await snapshot(page), resting);
  assert.ok(!requests.includes('/api/works'));

  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
  assert.equal(await canvas.count(), 0);
  assert.ok(await poster.isVisible());
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
  await inView(page, '.reference-scene');
  await page.clock.runFor(64);
  assert.equal(await snapshot(page), resting);
  assert.equal(await canvas.count(), 1);
});

test('touch selects a letter, motion preference cancels mid-fold and context loss restores the poster', async (t) => {
  const { page } = await portfolio(t, { reducedMotion: 'no-preference', hasTouch: true, setup: clock });
  await inView(page, '.reference-scene');
  await page.clock.runFor(80);
  const canvas = page.locator('.relief canvas');
  await page.locator('.signature span').last().tap({ force: true });
  await page.clock.runFor(460);
  assert.equal(await page.locator('.signature .current').textContent(), 'Н');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await canvas.waitFor({ state: 'detached' });
  const paints = await page.evaluate(() => window.paints);
  await page.clock.fastForward(3000);
  assert.equal(await page.evaluate(() => window.paints), paints);
  assert.ok(await page.locator('.relief img').isVisible());
  assert.equal(await page.locator('.signature .current').textContent(), 'Т');

  // Wait for the browser to resume observation before advancing the paused animation clock.
  await page.evaluate(() => {
    window.motionRestored = new Promise((resolve) => {
      matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => resolve(), {
        once: true,
      });
    });
  });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.evaluate(() => window.motionRestored);
  await inView(page, '.reference-scene');
  await page.clock.runFor(96);
  await canvas.dispatchEvent('contextlost');
  assert.equal(await canvas.count(), 0);
  assert.ok(await page.locator('.relief img').isVisible());
});

test('the static illustration stays available without canvas support', async (t) => {
  const { page } = await portfolio(t, {
    reducedMotion: 'no-preference',
    setup: async (page) => {
      await page.addInitScript(() => {
        HTMLCanvasElement.prototype.getContext = () => null;
      });
    },
  });
  await inView(page, '.reference-scene');
  assert.ok(await page.locator('.relief img').isVisible());
  assert.equal(await page.locator('.relief canvas').count(), 0);
  await page.locator('.work-link').click();
  assert.equal(page.url(), server.origin + '/portfolio#works');
});

test('the spiral remains concentric during scrolling and within the mobile column', async (t) => {
  const { page } = await portfolio(t, { reducedMotion: 'no-preference' });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    await page.evaluate(() => document.querySelector('#approach').scrollIntoView({ behavior: 'instant' }));
    await inView(page, '.spiral');
    const aligned = await page.evaluate(() => {
      const svg = document.querySelector('.spiral').getBoundingClientRect();
      return [...document.querySelectorAll('.spiral > use')].every((layer) => {
        const box = layer.getBoundingClientRect();
        return (
          box.left >= 0 &&
          box.right <= innerWidth &&
          Math.abs(box.x + box.width / 2 - svg.x - svg.width / 2) < 1 &&
          Math.abs(box.y + box.height / 2 - svg.y - svg.height / 2) < 1
        );
      });
    });
    assert.ok(aligned, 'misaligned spiral at ' + width);
  }
});
