import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { readFile } from 'node:fs/promises';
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

const failures = [];

async function openLab(mobile = false) {
  const page = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1366, height: 768 },
    hasTouch: mobile,
    reducedMotion: mobile ? 'no-preference' : 'reduce',
  });
  page.setDefaultTimeout(12000);
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') failures.push(message.text().slice(0, 200));
  });
  // The actual server must provide every resource. No counters or requests outside this origin.
  const url = server.origin + '/cat-modeler';
  await page.route('**/*', (route) => {
    const target = new URL(route.request().url());
    if (
      target.origin === server.origin &&
      (target.pathname === '/cat-modeler' ||
        target.pathname.startsWith('/cat-modeler/') ||
        target.pathname === '/ai-code/fonts/onest-latin-cyrillic.woff2')
    ) {
      return route.continue();
    }
    failures.push('Unexpected request: ' + target.origin + target.pathname);
    return route.abort();
  });
  const start = new Date('2026-01-01T10:00:00Z');
  await page.clock.install({ time: start });
  await page.clock.pauseAt(new Date(start.getTime() + 1000));
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('.matrix-portrait').count(), 2);
  return page;
}

async function desktop() {
  const page = await openLab();
  const ui = (id) => page.locator('#' + id);
  const a = page.locator('.portrait').first().locator('#iris-left');
  const b = page.locator('.portrait').last().locator('#iris-left');
  const before = await a.getAttribute('d');
  assert.equal(await ui('play').getAttribute('aria-label'), 'Воспроизвести');
  await page.clock.runFor(250);
  assert.equal(await ui('seek').inputValue(), '0');
  await ui('next').click();
  assert.equal(await ui('seek').inputValue(), '1');
  await ui('previous').click();
  assert.equal(await a.getAttribute('d'), before);
  await ui('speed').selectOption('.25');
  await ui('play').click();
  await page.clock.runFor(416);
  const position = Number(await ui('seek').inputValue());
  assert.ok(position >= 5 && position <= 7);
  await ui('help').click();
  await page.clock.runFor(180);
  assert.equal(Number(await ui('seek').inputValue()), position);
  await page.keyboard.press('Escape');
  await ui('seek').fill('702');
  assert.equal(await page.locator('.state span').last().textContent(), 'Скука');
  const original = await a.getAttribute('d');
  const edited = await b.getAttribute('d');
  await ui('preset').selectOption('2');
  assert.equal(await a.getAttribute('d'), original);
  assert.notEqual(await b.getAttribute('d'), edited);
  await ui('eyes').fill('73');
  assert.equal(await ui('preset').inputValue(), 'custom');
  await page.reload();
  assert.equal(await ui('eyes').inputValue(), '73');
  await ui('reset').click();
  assert.equal(await ui('eyes').inputValue(), '42');

  await ui('blind').click();
  assert.equal(await page.locator('[data-role=blind]').count(), 2);
  assert.ok(await ui('sliders').isHidden());
  await ui('vote-a').click();
  const role = await page.locator('.stage').first().getAttribute('data-role');
  assert.equal(await ui('question').textContent(), 'Кот A — ' + (role === 'b' ? 'эксперимент' : 'оригинал'));
  await ui('again').click();
  await ui('back').click();
  assert.equal(await page.locator('.stage').first().getAttribute('data-role'), 'a');

  await ui('scene').selectOption('rain');
  await ui('seek').fill('31');
  assert.deepEqual(await page.locator('.matrix-prey').allTextContents(), ['ネ', 'ネ']);
  await ui('arena').focus();
  await page.keyboard.press('ArrowUp');
  await page.clock.runFor(64);
  assert.equal(await ui('live').getAttribute('aria-pressed'), 'true');
  await page.keyboard.press('Escape');

  await ui('record').click();
  assert.ok(await ui('preset').isDisabled());
  await page.mouse.move(160, 295);
  await page.clock.runFor(160);
  await page.mouse.move(400, 310);
  await page.clock.runFor(96);
  await page.mouse.move(1, 1);
  await page.clock.runFor(96);
  await ui('record').click();
  assert.equal(await ui('scene').inputValue(), 'recorded');
  const download = page.waitForEvent('download');
  await ui('save').click();
  const file = await download;
  const buffer = await readFile(await file.path());
  const samples = JSON.parse(buffer.toString()).samples;
  assert.ok(samples.length > 10 && samples.some((p) => !p) && samples.some((p) => p?.[0] > 0));
  const last = await ui('seek').getAttribute('max');
  await ui('scene').selectOption('intro');
  const upload = { name: 'experience.json', mimeType: 'application/json', buffer };
  await ui('file').setInputFiles(upload);
  await page.waitForFunction(() => document.querySelector('#hint').textContent.includes('открыт'));
  assert.equal(await ui('seek').getAttribute('max'), last);
  await ui('file').setInputFiles({ ...upload, buffer: Buffer.from('{}') });
  await page.waitForFunction(() => document.querySelector('#hint').textContent.includes('не подходит'));
  assert.equal(await ui('scene').inputValue(), 'recorded');

  // Hold a real File.text() read behind a barrier while a newer selection wins.
  await page.evaluate(() => {
    const read = File.prototype.text;
    const gate = new Promise((resolve) =>
      document.addEventListener('complete-read', () => resolve(null), { once: true })
    );
    File.prototype.text = async function () {
      const result = await read.call(this);
      await gate;
      return result;
    };
  });
  await ui('file').setInputFiles(upload);
  await ui('scene').selectOption('tease');
  await page.evaluate(() => document.dispatchEvent(new Event('complete-read')));
  await page.clock.runFor(32);
  assert.equal(await ui('scene').inputValue(), 'tease');
  await page.close();
  assert.deepEqual(failures, []);
}

async function touchAndLayout() {
  const page = await openLab(true);
  await page.clock.runFor(180);
  assert.ok(Number(await page.locator('#seek').inputValue()) > 0);
  await page.setViewportSize({ width: 390, height: 420 });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.locator('#arena:not(.running)').waitFor({ state: 'attached' });
  const offscreen = await page.locator('#seek').inputValue();
  await page.clock.runFor(250);
  assert.equal(await page.locator('#seek').inputValue(), offscreen);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#arena.running').waitFor();
  await page.clock.runFor(100);
  assert.notEqual(await page.locator('#seek').inputValue(), offscreen);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#arena:not(.running)').waitFor({ state: 'attached' });
  assert.equal(await page.locator('#play').getAttribute('aria-label'), 'Воспроизвести');
  await page.touchscreen.tap(111, 213);
  assert.equal(await page.locator('#live').getAttribute('aria-pressed'), 'true');
  await page.clock.runFor(250);
  assert.ok(
    await page.locator('.target').first().isVisible(),
    'A touch release must leave the target pinned'
  );
  await page.locator('#live').tap();
  for (const width of [320, 375, 390, 430, 695, 696, 768, 820, 960, 1001, 1024, 1221, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    const layout = await page.evaluate(() => {
      const times = document.querySelector('.timeline');
      const area = document.querySelector('#arena').getBoundingClientRect();
      return (
        document.documentElement.scrollWidth <= innerWidth &&
        times.clientHeight < 32 &&
        [...document.querySelectorAll('.field')].every((node) => {
          const field = node.getBoundingClientRect();
          return field.width >= 140 && field.y >= area.y && field.bottom <= area.bottom;
        })
      );
    });
    assert.ok(layout, 'Layout at width ' + width);
  }
  await page.close();
  assert.deepEqual(failures, []);
}

test('cat-modeler plays both tracks, switches profiles and reopens a recorded experiment', desktop);
test('cat-modeler supports touch, reduced motion, suspension and responsive layouts', touchAndLayout);
