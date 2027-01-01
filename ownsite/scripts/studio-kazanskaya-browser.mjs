import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';

// Exercise the public navigation, including URL parsing, not an instrumented
// copy of the renderer. Keep large GPU checks separate from the unit tests.
test(
  'Kazanskaya from the release notes, Places, the atlas card and a touch walk',
  { timeout: 420000 },
  async (t) => {
    const site = await startLocalStudio({});
    t.after(() => site.close());
    const browser = await chromium.launch({
      args:
        process.env.EGL_PLATFORM === 'surfaceless'
          ? ['--use-gl=angle', '--use-angle=gl-egl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader']
          : ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
    });
    t.after(() => browser.close());
    const errors = [];
    const pageFor = async (touch = false) => {
      const page = await browser.newPage({
        viewport: touch ? { width: 412, height: 850 } : { width: 960, height: 680 },
        hasTouch: touch,
        reducedMotion: 'reduce',
        locale: 'ru-RU',
      });
      page.on('pageerror', (err) => errors.push(err.message));
      page.on('response', (resp) => {
        if (resp.url().startsWith(site.origin) && resp.status() >= 400)
          errors.push([resp.status(), resp.url()]);
      });
      page.setDefaultTimeout(75000);
      return page;
    };
    const release = async (page, index) => {
      await page.goto(site.origin + '/yaroslavl/updates');
      const links = page.locator('#release-kazanskaya-market a.explore');
      assert.equal(await links.count(), 3);
      await links.nth(index).click();
    };
    const atlas = async (page, dates) => {
      const canvas = page.locator('#city[aria-busy="false"] #city-map[data-dates="' + dates + '"]');
      await canvas.waitFor();
      assert.equal(await canvas.getAttribute('data-renderer'), 'WebGL2');
      return canvas;
    };
    const desktop = await pageFor();
    await release(desktop, 0);
    const map = await atlas(desktop, '1900');
    const high = '-300.3,40,25,132.54,4.24,3';
    assert.equal(await map.getAttribute('data-view'), high);
    for (const [label, camera] of [
      ['Вдоль лавок', '-211,-28,60,130,-6,1'],
      ['Вид от башни', high],
    ]) {
      await desktop.click('#city-places');
      await desktop.locator('#street-stops button', { hasText: label }).click();
      await desktop.waitForFunction(
        (value) => globalThis.document.querySelector('#city-map').dataset.view === value,
        camera
      );
      await desktop.waitForURL(
        (url) => new URLSearchParams(url.hash.slice(1)).has('lens') === (camera === high)
      );
    }
    await release(desktop, 2);
    await atlas(desktop, '1911,1925');
    await desktop.goto(site.origin + '/yaroslavl#object=16381&year=1911');
    await atlas(desktop, '1911');
    await desktop
      .locator('#strelka-reading a[href="/yaroslavl-walk?district=kazanskaya#year=1911"]')
      .waitFor();
    await desktop.close();
    const mobile = await pageFor(true);
    await release(mobile, 1);
    await mobile.tap('body[data-mode="ready"] #begin:enabled');
    await mobile.waitForSelector('body[data-mode="walking"] #badge');
    assert(await mobile.locator('#view').evaluate((canvas) => !!canvas.getContext('webgl2')));
    await mobile.tap('#quickMap');
    await mobile.waitForSelector('#details[open] [data-place="16381"]');
    await mobile.locator('#stops [data-place="16381"]').tap();
    await mobile.waitForSelector('body[data-mode="walking"]');
    const look = () => new URLSearchParams(new URL(mobile.url()).hash.slice(1)).get('look');
    await mobile.waitForURL((url) => url.hash.includes('look=') && !url.hash.includes('-211.'));
    const pose = look();
    assert(pose);
    for (const year of [1918, 1929, 1937, 2026]) {
      await mobile.tap('#badge');
      if (await mobile.isVisible('#calendar')) await mobile.tap('#calendar');
      await mobile.selectOption('#century', String(Math.ceil(year / 100)));
      await mobile.tap('[data-date="' + year + '"]');
      await mobile.waitForSelector('body[data-mode="walking"] #badge');
      await mobile.waitForURL((url) => url.hash.includes('year=' + year));
      assert.equal(look(), pose);
      assert.equal(await mobile.locator('#badge .year').innerText(), String(year));
      assert.match(
        await mobile.locator('#badge').getAttribute('aria-label'),
        year >= 1924 ? /Первомайская/ : /Казанская/
      );
    }
    assert(
      await mobile.evaluate(() => globalThis.document.documentElement.scrollWidth <= globalThis.innerWidth)
    );
    await mobile.close();
    assert.deepEqual(errors, []);
  }
);
