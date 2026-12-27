import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { startLocalStudio } from './studio-fixture.mjs';

let browser, server;
before(async () => {
  server = await startLocalStudio({ SITE_WEBVISOR: '1' });
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  await server?.close();
});

const route = '/research/sumrak/';
const shift = '#v=1&mode=clocks&N=7&q=0.51&b=2&k1=3&a=3&z=4&earthSec=1&pauseSec=0&u=0&focus=3';

async function visit(t, { hash = '', reducedMotion = 'no-preference', badData = false } = {}) {
  const page = await browser.newPage({
    locale: 'ru-RU',
    viewport: { width: 360, height: 800 },
    reducedMotion,
  });
  page.setDefaultTimeout(5500);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (url.origin !== server.origin || req.method() !== 'GET' || /metrika|webvisor/.test(url.pathname))
      errors.push(req.url());
  });
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  if (badData) await page.route('**/catalog.json', (route) => route.fulfill({ json: { creatures: [] } }));
  await page.goto(server.origin + route + hash);
  await page.waitForSelector('.node', { state: 'attached' });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function audit(page) {
  await page.evaluate(axe.source);
  const failures = await page.evaluate(async () =>
    (await window.axe.run()).violations.map((v) => [v.id, v.nodes.map((n) => n.target)])
  );
  assert.deepEqual(failures, []);
}

test('Первое знакомство · за свою минуту Иной узнаёт, сколько ждал друг', async (t) => {
  const page = await visit(t);
  const intro = page.locator('.intro');
  assert.match(await intro.innerText(), /Иной из Ночного Дозора/);
  assert.match(await intro.innerText(), /Сумрак/);
  assert.match(await page.innerText('.timers'), /друг/iu);
  assert.doesNotMatch(await page.innerText('body'), /47,15|q =|степень b/);
  const first = page.getByRole('button', { name: 'Войти на минуту', exact: true });
  assert.ok(await first.isVisible());
  assert.ok((await first.boundingBox()).y < 750);
  await first.click();
  assert.match(await intro.innerText(), /1 минута[\s\S]*20 секунд/);
  assert.match(await intro.innerText(), /втрое|в 3 раза/);
  assert.equal(await page.textContent('#earth'), '00:20,00');
  await page.click('#step');
  assert.match(await intro.innerText(), /2 минуты[\s\S]*22,84 секунды/);
  await page.click('#finish');
  assert.match(await intro.innerText(), /6 минут[\s\S]*47,15 секунды/);
  assert.equal(await page.locator('#stops tbody tr').count(), 6);
  assert.match(await page.innerText('#stops tbody tr:last-child'), /47,15/);
  assert.match(await page.innerText('#conclusion'), /книг|роман/i);
  await page.click('#play');
  assert.match(await page.innerText('#clocks'), /81/);
  assert.doesNotMatch(await page.innerText('#clocks'), /q =|b =/);
  await page.click('[data-pair="first"]');
  assert.match(await page.innerText('#readings'), /1,00 с[\s\S]*3,00 с/);
  await page.click('[data-mode=lab]');
  assert.ok(!(await page.isVisible('.lab-chain')));
  assert.match(await page.innerText('#lab'), /Арин/);
  await page.click('#try-pause');
  assert.match(await page.textContent('.lab-speech'), /4,00415/);
  await page.click('#try-pause');
  assert.match(await page.textContent('.lab-speech'), /3,44/);
  await page.click('[data-mode=tour]');
  assert.equal(await page.textContent('#local'), '06:00,00');
});

test('Подсказки, книга, смена правил и отмена доступны с клавиатуры без потери пути', async (t) => {
  const page = await visit(t);
  const key = page.keyboard;
  await page.locator('#step').focus();
  await key.press('Enter');
  await page.locator('#guide details:last-child summary').focus();
  await key.press('Enter');
  await key.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'lift');
  await key.press('Enter');
  await page.getByText('Ночной Дозор', { exact: true }).waitFor();
  assert.match(await page.innerText('#sheet'), /девятого этажа/);
  await key.press('Escape');
  await page.waitForSelector('#drawer', { state: 'hidden' });
  assert.equal(await page.evaluate(() => document.activeElement.id), 'lift');
  await key.press('Tab');
  await key.press('Enter');
  assert.ok(await page.isVisible('#lab-k1'));
  await page.fill('#lab-k1', '4');
  await page.click('#cancel');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'lab-k1');
  assert.equal(await page.inputValue('#lab-k1'), '3');
  await page.fill('#lab-k1', '4');
  await page.click('#accept');
  await page.click('[data-mode=tour]');
  assert.equal(await page.textContent('#earth'), '00:00,00');
  await page.click('#step');
  assert.match(await page.innerText('.intro'), /15 секунд/);
  await page.click('[data-node="1"]');
  assert.match(await page.innerText('#sheet'), /15 секунд/);
  await page.click('#close');
  await page.click('#reset');
  await page.click('#finish');
  await page.click('#play');
  await page.click('#shift');
  await page.click('#cancel');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'shift');
  await page.click('#shift');
  await page.click('#accept');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'readings');
  assert.match(await page.innerText('#impact'), /6,67/);
  await page.click('#balance');
  assert.match(await page.innerText('#impact'), /одно и то же время/);
  await page.click('[data-mode=lab]');
  assert.equal(await page.isVisible('#lab-k1'), false);
});

test('Остановка и справочник работают с увеличенным текстом и при потере данных', async (t) => {
  const page = await visit(t, { badData: true });
  await page.setViewportSize({ width: 320, height: 640 });
  await page.evaluate(() => (document.documentElement.style.fontSize = '24px'));
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.click('#step');
  await page.click('[data-node="1"]');
  await page.getByText(/Справочник недоступен/).waitFor();
  assert.match(await page.textContent('#sheet'), /20 секунд/);
  await page.click('#close');
  await page.click('#finish');
  await page.click('#stops button');
  assert.match(await page.textContent('#sheet'), /20 секунд/);
  await page.click('#close');
  assert.equal(await page.textContent('#local'), '06:00,00');
});

test('A01–02 · skipped frames, background tab, exact steps and reduced motion', async (t) => {
  const page = await visit(t);
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:00:03Z'));
  await page.locator('#play').evaluate((b) => b.click());
  await page.clock.fastForward(6000);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.clock.fastForward(9000);
  assert.equal(await page.textContent('#local'), '03:00,00');
  assert.equal(await page.textContent('#earth'), '00:23,58');
  assert.equal(await page.textContent('#play span'), 'Продолжить');
  assert.equal(await page.getAttribute('.node.active', 'data-node'), '4');
  await page.clock.resume();
  await page.click('#restart');
  for (const time of ['20,00', '22,84', '23,58', '24,32', '27,15', '47,15']) {
    await page.click('#step');
    assert.equal(await page.textContent('#earth'), '00:' + time);
  }
  assert.equal(await page.textContent('#local'), '06:00,00');
  assert.equal(await page.getAttribute('.node.active', 'data-node'), '7');
  await page.click('#restart');
  await page.click('#finish');
  assert.equal(await page.textContent('#earth'), '00:47,15');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.click('#restart');
  await page.click('#play');
  assert.equal(await page.textContent('#earth'), '00:47,15');
  await page.click('#play');
  await page.click('#shift');
  assert.ok(await page.locator('#experiment').evaluate((el) => el.inert));
  await page.click('#cancel');
  await page.click('[data-mode=tour]');
  assert.equal(await page.textContent('#local'), '06:00,00');
});

test('A03 · clocks, share, clipboard fallback, precision and symmetry', async (t) => {
  const page = await visit(t);
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.click('[data-mode=clocks]');
  const values = () => page.locator('.readout strong').allTextContents();
  assert.deepEqual(await values(), ['81,00 с', '81,00 с']);
  await page.click('#shift');
  assert.deepEqual(await values(), ['64,33 с', '57,66 с']);
  assert.equal(await page.locator('.track rect').count(), 4);
  await page.click('header [data-copy]');
  const url = await page.inputValue('#notice input');
  assert.ok(url.startsWith(server.origin + route + '#v=1'));
  await page.goto(url);
  await page.reload();
  await page.waitForSelector('#clocks');
  assert.match(await page.textContent('#readings'), /6,67 с/);
  assert.match(await page.textContent('#bias'), /3,73 с/);
  await page.fill('#interval', '1,05');
  assert.ok(await page.isVisible('#interval-error'));
  assert.deepEqual(await values(), ['64,33 с', '57,66 с']);
  await page.fill('#interval', '2,5');
  assert.deepEqual(await values(), ['160,84 с', '144,15 с']);
  await page.click('#math-clock summary');
  await page.click('#linear');
  assert.deepEqual(await values(), ['9,00 с', '9,00 с']);
  await page.click('#reset');
  await page.click('[data-mode=clocks]');
  await page.selectOption('#a', '1');
  await page.click('[data-target=z]');
  await page.click('[data-node="3"]');
  assert.match(await page.textContent('#steps-clock'), /Проверка квадрата/);
  await page.selectOption('#z', '7');
  assert.deepEqual(await values(), ['3,00 с', '1,00 с']);
  await page.goto(
    server.origin +
      route +
      shift.replace('0.51', '0.49').replace('b=2&k1=3', 'b=1&k1=2').replace('earthSec=1', 'earthSec=0.1')
  );
  await page.waitForSelector('#readings summary');
  assert.deepEqual(await values(), ['0,42 с', '0,42 с']);
  assert.match(await page.textContent('#readings details'), /0,008002/);
});

test('A04–05 · independent lab controls, rounding and pending changes', async (t) => {
  const page = await visit(t);
  await page.click('#step');
  await page.click('[data-mode=lab]');
  await page.fill('#lab-pauseSec', '12');
  assert.match(await page.textContent('.lab-speech'), /4,00415/);
  assert.equal(await page.getAttribute('.lab-speech', 'data-fits'), 'false');
  await page.fill('#lab-pauseSec', '0');
  assert.equal(await page.getAttribute('.lab-speech', 'data-fits'), 'true');
  await page.click('[data-mode=tour]');
  assert.equal(await page.textContent('#local'), '01:00,00');
  await page.click('[data-mode=lab]');
  await page.click('#model-controls summary');
  for (const n of ['6', '8']) {
    await page.fill('#lab-N', n);
    assert.equal(await page.textContent('.lab-color'), 'Воля и память сравнялись');
    assert.equal(await page.inputValue('#lab-q'), '50');
  }
  await page.click('[data-panel=creatures]');
  await page.getByRole('button', { name: /Вампиры/ }).click();
  assert.match(await page.textContent('#sheet'), /Вернуть семь слоёв/);
  await page.click('#close');
  await page.click('#cancel');
  assert.equal(await page.inputValue('#lab-N'), '7');
  await page.click('[data-preset=eight]');
  await page.click('.lab-apply');
  await page.click('#accept');
  assert.equal(await page.locator('.node').count(), 8);
  assert.match(await page.textContent('#readings'), /92,08 с[\s\S]*131,30 с/);
  await page.click('[data-mode=tour]');
  assert.equal(await page.inputValue('#path'), '0');
  assert.match(await page.textContent('#duration'), /14 секунд/);
  await page.click('#finish');
  assert.equal(await page.textContent('#earth'), '00:57,04');
});

test('A06 · nested evidence, card URL, browser Back, isolated comparison and focus', async (t) => {
  const page = await visit(t);
  const sheet = page.locator('#sheet');
  await page.click('#step');
  await page.click('[data-node="2"]');
  await sheet.getByRole('button', { name: 'Существа', exact: true }).click();
  assert.equal(await sheet.locator('li').count(), 3);
  await sheet.getByRole('button', { name: /Кошки/ }).click();
  await sheet.getByRole('button', { name: 'Откуда это известно? · Связь с мирами' }).click();
  assert.match(page.url(), /creature=cats&trait=worlds/);
  await sheet.getByRole('button', { name: /S03/ }).first().click();
  assert.match(await sheet.textContent(), /Дом Егора/);
  await page.goBack();
  assert.match(await sheet.textContent(), /Слова Антона/);
  await sheet.getByRole('button', { name: 'Сравнить часы' }).click();
  assert.match(await sheet.textContent(), /Пульс кота неизвестен/);
  await page.click('#close');
  await page.waitForSelector('#drawer', { state: 'hidden' });
  assert.equal(await page.textContent('#earth'), '00:20,00');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.node), '2');
  await page.goto(server.origin + route + shift + '&panel=creatures&layers=2&creature=cats&trait=worlds');
  await sheet.getByText('Кошки', { exact: true }).waitFor();
  await page.reload();
  await sheet.getByText('Кошки', { exact: true }).waitFor();
  await page.goBack();
  await sheet.getByText(/Существа · 3/).waitFor();
  await page.keyboard.press('Escape');
  await page.waitForSelector('#drawer', { state: 'hidden' });
  assert.match(await page.textContent('#readings'), /6,67 с/);
});

test('A07 · viewport, accessibility and long values', async (t) => {
  const page = await visit(t);
  for (const [width, height] of [
    [320, 568],
    [360, 800],
    [375, 667],
    [390, 844],
    [768, 1024],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.ok(
      await page.evaluate(() =>
        [...document.querySelectorAll('button:not([hidden]),input')].every((e) => {
          const r = e.getBoundingClientRect();
          return !r.width || (r.width >= 43.99 && r.height >= 43.99);
        })
      )
    );
    const launch = await page.locator('#play').boundingBox();
    assert.ok(launch.y + launch.height <= height, 'Launch in first viewport at ' + width);
    if (width === 360) {
      for (const id of ['question', 'dial', 'local', 'earth', 'duration']) {
        const area = await page.locator('#' + id).boundingBox();
        assert.ok(area.y >= 0 && area.y + area.height <= height, id + ' is in the first viewport');
      }
    }
    await page.locator('#step').click();
    // Compare the painted row. Chromium lays out font line boxes in fractions of a pixel.
    assert.equal(Math.round((await page.locator('#play').boundingBox()).y), Math.round(launch.y));
    await page.locator('#path').evaluate((slider) => {
      slider.value = 0;
      slider.dispatchEvent(new Event('input'));
    });
  }
  await audit(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(
    server.origin +
      route +
      '#v=1&mode=clocks&N=8&q=0.48&b=2&k1=4&a=4&z=5&earthSec=10&pauseSec=20&u=180&focus=3'
  );
  await page.waitForSelector('#clocks');
  assert.match(await page.textContent('#readings'), /13:13:49,88/);
  assert.ok(
    await page.evaluate(() =>
      [...document.querySelectorAll('.node,.readout')].every((e) => e.scrollWidth <= e.clientWidth)
    )
  );
  await audit(page);
  await page.click('[data-mode=lab]');
  await audit(page);
  await page.click('[data-panel=sources]');
  await audit(page);
});

test('Unusable data and links leave local clock operations available', async (t) => {
  const page = await visit(t, { hash: '#v=8', badData: true });
  assert.ok(await page.isVisible('#warning'));
  await page.click('[data-panel=creatures]');
  await page.getByText('Справочник недоступен', { exact: true }).waitFor();
  await page.click('#close');
  await page.click('#finish');
  assert.equal(await page.textContent('#earth'), '00:47,15');
});

test('Forward reopens a layer using its original world after a change of N', async (t) => {
  const page = await visit(t);
  await page.click('[data-node="7"]');
  await page.click('#close');
  await page.click('[data-mode=lab]');
  await page.click('[data-preset=six]');
  await page.click('[data-mode=tour]');
  assert.equal(await page.locator('.node').count(), 6);
  await page.goForward();
  await page.getByText('VII слой · Земля', { exact: true }).waitFor();
  assert.equal(await page.locator('.node').count(), 7);
});

// Run on a quiet machine. CI tests behavior without making wall-time assertions on shared runners.
if (process.env.SUMRAK_BENCH === '1')
  test('Sumrak lab · 30 input-to-frame samples at 4x CPU slowdown', async (t) => {
    const page = await visit(t);
    await page.click('[data-mode=lab]');
    await page.click('#model-controls summary');
    await page.locator('#lab-q').scrollIntoViewIfNeeded();
    const session = await page.context().newCDPSession(page);
    await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const times = await page.evaluate(async () => {
      const q = document.querySelector('[name=q]');
      const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
      const samples = [];
      await frame();
      for (let i = 0; i < 30; i++) {
        q.value = String(48 + (i % 5));
        const start = performance.now();
        q.dispatchEvent(new Event('input', { bubbles: true }));
        await frame();
        await frame();
        samples.push(performance.now() - start);
      }
      return samples.sort((a, b) => a - b);
    });
    const percentile = (p) => times[Math.ceil(p * times.length) - 1];
    t.diagnostic(
      'Chromium ' +
        browser.version() +
        ' · 360×800 · p95 ' +
        percentile(0.95).toFixed(1) +
        ' ms · p99 ' +
        percentile(0.99).toFixed(1) +
        ' ms'
    );
    assert.ok(percentile(0.95) <= 100);
  });
