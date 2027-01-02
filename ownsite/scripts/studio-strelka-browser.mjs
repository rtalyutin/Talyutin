import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';
import { checkpoint } from './studio-walk-probe.mjs';
import { crossing, span, bridgeSupport } from '../yaroslavl-walk/src/strelka/crossing.ts';

const dates = [1910, 1911, 1915, 1918, 1925, 2026, 1911];
const square = '721.78,-345.88,60,0.08,-0.75,1';
const arch = [...crossing.map((n) => Number(n.toFixed(2))), 60, 64, -5, 1].join(',');
const key = 'yaroslavl-walk:strelka';

async function start(t, mobile) {
  const server = await startLocalStudio();
  t.after(() => server.close());
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  t.after(() => browser.close());
  const errors = [];
  async function open() {
    const page = await browser.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 990, height: 692 },
      deviceScaleFactor: mobile ? 0.72 : 0.65,
      isMobile: mobile,
      hasTouch: mobile,
      locale: 'ru-RU',
      reducedMotion: 'reduce',
    });
    page.setDefaultTimeout(75000);
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('response', (resp) => {
      if (resp.status() >= 400) errors.push([resp.url(), resp.status()]);
    });
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await page.addInitScript(() => {
      const api = WebGL2RenderingContext.prototype,
        lookup = api.getUniformLocation,
        write = api.uniform3fv;
      const eyes = new WeakSet();
      api.getUniformLocation = function (p, k) {
        const value = lookup.call(this, p, k);
        if (k === 'eye' && value && (this.canvas.id === 'city-map' || lookup.call(this, p, 'clip')))
          eyes.add(value);
        return value;
      };
      api.uniform3fv = function (loc, value, ...args) {
        if (eyes.has(loc)) globalThis.seenEye = Array.from(value);
        return write.call(this, loc, value, ...args);
      };
    });
    return page;
  }
  return {
    origin: server.origin,
    open,
    errors,
    press: (page, selector) => (mobile ? page.tap(selector) : page.click(selector)),
  };
}
function close(a, b) {
  assert.ok(Math.abs(a - b) < 0.002, 'Measured ' + a + ' at expected ' + b);
}
const saved = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
const city = (page, date) =>
  page.waitForSelector('#city[aria-busy=false] #city-map[data-dates="' + date + '"]');
const view = (page) => page.getAttribute('#city-map', 'data-view');
async function jump(page, year, press) {
  await press(page, '#city-dates');
  await page.fill('#jump', String(year));
  await page.locator('#jump').press('Enter');
}
async function select(page, year, press) {
  await press(page, '#badge');
  if (await page.isVisible('#calendar')) await press(page, '#calendar');
  await page.selectOption('#century', String(Math.ceil(year / 100)));
  await press(page, '[data-date="' + year + '"]');
}
async function walked(page, year) {
  await page.locator('#eras').waitFor({ state: 'hidden' });
  assert.equal(await page.textContent('.year'), String(year));
  await page.waitForSelector('body[data-mode="walking"]');
  return saved(page);
}
for (const mobile of [false, true]) {
  test(
    'Both calendars return to summer 1911 without losing the sightline, mobile=' + mobile,
    { timeout: 420000 },
    async (t) => {
      const { origin, open, errors, press } = await start(t, mobile);
      const walk = await open();
      await walk.goto(origin + '/yaroslavl-walk?quality=standard#sobornaya-1911');
      await walk.waitForSelector('body[data-mode="ready"]');
      assert.equal(await saved(walk), null);
      await press(walk, '#begin');
      const original = await walked(walk, 1911);
      const walkLevels = [];
      for (const date of dates) {
        await select(walk, date, press);
        const entry = await walked(walk, date);
        assert.equal(entry.year, date);
        for (const name of ['x', 'z', 'yaw', 'pitch'])
          assert.equal(entry[name], original[name], date + ' ' + name);
        const eye = await walk.evaluate(() => globalThis.seenEye);
        close(eye[0], entry.x);
        close(eye[1], entry.level + 1.7);
        close(eye[2], entry.z);
        walkLevels.push(entry.level);
        if (date === 1911) assert.deepEqual(entry, original);
      }
      await walk.close();
      const atlas = await open();
      await atlas.goto(origin + '/yaroslavl#year=1910&labels=0&camera=' + square);
      let summer;
      for (const [i, date] of dates.entries()) {
        if (i) await jump(atlas, date, press);
        await city(atlas, date);
        assert.equal(await view(atlas), square);
        const eye = await atlas.evaluate(() => globalThis.seenEye);
        close(eye[0], 721.78);
        close(eye[1], -345.88);
        // Historical packages in the two products use opposite grid diagonals.
        // The 1911 adapters must agree even away from cell vertices.
        if (date === 1911) {
          close(eye[2], walkLevels[i] + 1.72);
          if (summer) assert.deepEqual(eye, summer);
          summer = eye;
        }
      }
      await atlas.goto(
        origin + '/yaroslavl#compare=1911,2026&view=curtain&split=50&labels=0&camera=' + square
      );
      await city(atlas, '1911,2026');
      const seam = atlas.locator('#city-seam');
      await seam.waitFor();
      assert.equal(await seam.getAttribute('aria-valuenow'), '50');
      for (const [code, percent] of [
        ['ArrowLeft', '47'],
        ['End', '100'],
        ['Home', '0'],
        ['ArrowRight', '3'],
      ]) {
        await seam.press(code);
        assert.equal(await seam.getAttribute('aria-valuenow'), percent);
        assert.equal(await view(atlas), square);
      }
      await atlas.close();
      assert.deepEqual(errors, []);
    }
  );
}

test(
  'Reload keeps the actual pedestrian level above and below the same bridge point',
  { timeout: 240000 },
  async (t) => {
    const { origin, open, errors, press } = await start(t, false);
    const [x, n] = arch.split(',').map(Number);
    const { saved: base } = await checkpoint(process.cwd(), {
      year: 1911,
      x,
      z: -n,
      yaw: (64 * Math.PI) / 180,
      pitch: (5 * Math.PI) / 180,
    });
    assert.ok(base.level + 4 < span.top);
    const page = await open();
    for (const tier of ['upper', 'lower']) {
      const deck = tier === 'upper';
      const position = deck ? { ...base, support: bridgeSupport, level: span.top } : base;
      await page.goto(origin + '/yaroslavl#year=1911&labels=0&camera=' + arch + '&level=' + tier);
      for (let i = 0; i < 2; i++) {
        if (i) await page.reload();
        await city(page, 1911);
        await page.waitForFunction(
          (value) => new URLSearchParams(location.hash.slice(1)).get('level') === value,
          tier
        );
        assert.equal(await view(page), arch);
        close((await page.evaluate(() => globalThis.seenEye))[2], position.level + 1.72);
      }
      await page.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [key, position]);
      await page.goto(origin + '/yaroslavl-walk?quality=standard');
      for (let i = 0; i < 2; i++) {
        if (i) await page.reload();
        await page.waitForSelector('body[data-mode="ready"]');
        close((await page.evaluate(() => globalThis.seenEye))[1], position.level + 1.7);
        await press(page, '#begin');
        const found = await walked(page, 1911);
        assert.equal(found.support, position.support);
        close(found.level, position.level);
        close(found.x, x);
        close(found.z, -n);
      }
    }
    await page.close();
    assert.deepEqual(errors, []);
  }
);

// Hold an actual decoded response, independent of fetch abort delivery. A
// superseded result and a damaged result both leave the old epoch usable.
test(
  'A duplicated, delayed or damaged district response cannot replace a confirmed year',
  { timeout: 260000 },
  async (t) => {
    const { origin, open, errors, press } = await start(t, false);
    for (const atlas of [false, true]) {
      const page = await open();
      await page.addInitScript(() => {
        const fetch = window.fetch;
        const test = (globalThis.timeline = { count: 0 });
        window.fetch = async (...args) => {
          if (new URL(args[0], location.href).pathname !== '/yaroslavl-walk/district.bin.gz')
            return fetch(...args);
          test.count++;
          const response = await fetch(...args);
          if (!test.fault) return response;
          const bytes = new Uint8Array(await response.arrayBuffer());
          const fault = test.fault;
          test.fault = null;
          if (fault === 'late') {
            await new Promise((resolve) => {
              test.finish = resolve;
            });
            test.delivered = true;
          } else bytes[bytes.length >> 1] ^= 1;
          return new Response(bytes, { headers: response.headers });
        };
      });
      const choose = (date) => (atlas ? jump(page, date, press) : select(page, date, press));
      const get = async (date) => {
        if (atlas) {
          await city(page, date);
          assert.equal(await view(page), square);
        } else assert.equal((await walked(page, date)).year, date);
      };
      if (atlas) await page.goto(origin + '/yaroslavl#year=1910&labels=0&camera=' + square);
      else {
        await page.goto(origin + '/yaroslavl-walk?quality=standard#sobornaya-1911');
        await page.waitForSelector('body[data-mode="ready"]');
        await press(page, '#begin');
        await walked(page, 1911);
        await choose(1910);
      }
      await get(1910);
      const count = () => page.evaluate(() => globalThis.timeline.count);
      const first = await count();
      assert.equal(first, atlas ? 0 : 1);
      await page.evaluate(() => {
        globalThis.timeline.fault = 'late';
      });
      await choose(1911);
      await page.waitForFunction(() => !!globalThis.timeline.finish);
      if (atlas) await choose(1915);
      else {
        await press(page, '[data-date="1911"]');
        await press(page, '[data-date="1915"]');
      }
      await get(1915);
      await page.evaluate(async () => {
        globalThis.timeline.finish();
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      });
      await get(1915);
      assert.equal(await count(), first + 1);
      assert.equal(await page.evaluate(() => globalThis.timeline.delivered), true);
      await page.evaluate(() => {
        globalThis.timeline.fault = 'hash';
      });
      await choose(1911);
      const retry = atlas ? '#city-status button' : '#again';
      await page.waitForSelector(retry);
      await get(1915);
      const message = await page.locator(atlas ? '#city-status' : '#feedback').innerText();
      assert.match(message, /SHA-256|HASH/);
      assert.equal(await count(), first + 2);
      await press(page, retry);
      await get(1911);
      assert.equal(await count(), first + 3);
      await page.close();
    }
    assert.deepEqual(errors, []);
  }
);

test(
  'The initial summer upload is bounded, released on failure and reused exactly once on retry',
  { timeout: 140000 },
  async (t) => {
    const { origin, open, errors } = await start(t, false);
    const page = await open();
    await page.addInitScript(() => {
      const gl = WebGL2RenderingContext.prototype;
      const pending = new Set(),
        mapped = new Map();
      const counts = (globalThis.staging = { maps: 0, programs: 0, live: 0, duplicates: 0, uploads: 0 });
      for (const kind of ['Texture', 'Program']) {
        const create = gl['create' + kind],
          free = gl['delete' + kind];
        gl['create' + kind] = function (...args) {
          const object = create.apply(this, args);
          if (this.canvas.id === 'view' && object) {
            pending.add(object);
            counts[kind === 'Texture' ? 'maps' : 'programs']++;
            counts.live = pending.size;
          }
          return object;
        };
        gl['delete' + kind] = function (object) {
          if (this.canvas.id === 'view' && object) {
            if (!pending.delete(object)) counts.duplicates++;
            counts.live = pending.size;
          }
          return free.call(this, object);
        };
      }
      const upload = gl.texImage2D;
      gl.texImage2D = function (...args) {
        const bitmap = args.at(-1);
        if (this.canvas.id === 'view' && bitmap instanceof ImageBitmap) {
          counts.uploads++;
          if (mapped.has(bitmap)) counts.duplicates++;
          mapped.set(bitmap, true);
        }
        return upload.apply(this, args);
      };
      const decode = window.createImageBitmap;
      counts.irradiance = 0;
      window.createImageBitmap = function (src, ...args) {
        if (src instanceof ImageData) counts.irradiance++;
        return decode.call(window, src, ...args);
      };
      const get = window.fetch;
      window.fetch = async (...args) => {
        const response = await get(...args);
        if (
          globalThis.holdGrass &&
          new URL(args[0], location.href).pathname === '/yaroslavl-walk/grass.webp'
        ) {
          await new Promise((resolve) => {
            globalThis.releaseGrass = resolve;
          });
        }
        if (new URL(args[0], location.href).pathname !== '/yaroslavl-walk/district.bin.gz' || counts.held)
          return response;
        counts.held = true;
        const bytes = new Uint8Array(await response.arrayBuffer());
        await new Promise((resolve) => {
          globalThis.failSurvey = resolve;
        });
        bytes[0] ^= 1;
        return new Response(bytes, { headers: response.headers });
      };
    });
    await page.goto(origin + '/yaroslavl-walk?quality=standard#sobornaya-1911');
    await page.waitForFunction(() => globalThis.failSurvey && globalThis.staging.uploads >= 3);
    const inspect = () => page.evaluate(() => globalThis.staging);
    const staged = await inspect();
    assert.equal(staged.programs, 8);
    assert(staged.maps >= 3 && staged.maps <= 8);
    assert.equal(staged.live, staged.maps + staged.programs);
    await page.evaluate(() => globalThis.failSurvey());
    await page.waitForSelector('body[data-mode=error]');
    assert.match(await page.textContent('#reason'), /SHA-256|HASH/);
    const failed = await inspect();
    assert.equal(failed.live, 0);
    assert.equal(failed.duplicates, 0);
    assert.equal(failed.irradiance, 0);
    assert.equal(await saved(page), null);
    // Geometry and local lighting can finish before the last material.
    // The visitor must not enter until the complete set has arrived.
    await page.evaluate(() => {
      globalThis.holdGrass = true;
    });
    await page.click('#retry');
    await page.waitForFunction(() => globalThis.releaseGrass && globalThis.staging.irradiance === 1);
    assert.equal(await page.getAttribute('body', 'data-mode'), 'loading');
    await page.evaluate(() => globalThis.releaseGrass());
    await page.waitForSelector('body[data-mode=ready]');
    const final = await inspect();
    assert.equal(final.duplicates, 0);
    assert.equal(final.uploads - failed.uploads, 9);
    assert.equal(final.irradiance, 1);
    assert.equal(final.programs - failed.programs, 11);
    assert.equal(await saved(page), null);
    await page.close();
    assert.deepEqual(errors, []);
  }
);

test(
  'The 1911 search follows the moorings while an omitted boat keeps its catalogue record',
  { timeout: 180000 },
  async (t) => {
    const { origin, open, press, errors } = await start(t, false);
    const atlas = await open();
    await atlas.goto(origin + '/yaroslavl#year=1911&labels=0&selected=14179&camera=' + square);
    await city(atlas, 1911);
    assert.equal(await atlas.getAttribute('#city-map', 'data-selected'), '0');
    await press(atlas, '#city-search');
    await press(atlas, '#filters [data-filter="frame"]');
    const results = atlas.locator('#rows [data-row]');
    await atlas.fill('#search', '14181');
    await atlas.waitForSelector('#rows [data-row="14181"]');
    assert.equal(await results.count(), 1);
    await atlas.fill('#search', '14179');
    await atlas.getByText('Совпадений нет.', { exact: false }).waitFor();
    assert.equal(await results.count(), 0);
    await press(atlas, '#filters [data-filter="all"]');
    await press(atlas, '#rows [data-row="14179"]');
    await atlas.getByText('В летнем виде 1911 года этот объект не показан.').waitFor();
    assert(await atlas.isDisabled('#city-focus'));
    assert.equal(await view(atlas), square);
    await atlas.close();
    assert.deepEqual(errors, []);
  }
);

test(
  'Precinct stops and evidence follow the chosen side and open the dated street view',
  { timeout: 240000 },
  async (t) => {
    const { origin, open, press, errors } = await start(t, false);
    const atlas = await open();
    await atlas.goto(origin + '/yaroslavl#year=1911&labels=0&camera=581,-173,438,-38,37,0');
    await city(atlas, 1911);
    await press(atlas, '#city-places');
    assert.equal(await atlas.locator('[data-precinct]').count(), 7);
    assert.match(await atlas.textContent('[data-precinct="volga-tower"]'), /Волжская башня/);
    assert.match(await atlas.textContent('[data-precinct="postal"]'), /Спасонагородская/);
    assert.match(await atlas.textContent('[data-precinct="medveditsa"]'), /Медведицкий овраг/);
    await press(atlas, '#precinct-notes summary');
    assert(await atlas.isVisible('#precinct-notes a[href*="/details/475/"]'));
    await press(atlas, '[data-precinct="postal"]');
    await atlas.waitForSelector('#city-map[data-view="386,-184,161,-38,31,0"]');
    await press(atlas, '#city-search');
    await press(atlas, '#filters [data-filter="frame"]');
    await atlas.fill('#search', 'дом причта');
    await press(atlas, '#rows [data-row="15695"]');
    await atlas.waitForSelector('#story[open]');
    assert.match(await atlas.textContent('#story-title'), /Дом причта/);
    assert.match(await atlas.textContent('#fact'), /1907.+пять окон/);
    await atlas.keyboard.press('Escape');
    await jump(atlas, 2026, press);
    await city(atlas, 2026);
    await press(atlas, '#city-places');
    assert.equal(await atlas.locator('[data-precinct="postal"]').count(), 0);
    assert.match(await atlas.textContent('[data-precinct="medveditsa"]'), /Спартаковец/);
    assert.match(await atlas.textContent('#precinct-notes'), /24 сентября 2026 года/);
    await press(atlas, '[data-precinct="medveditsa"]');
    await atlas.waitForSelector('#city-map[data-view="455,-214,181,-38,41,0"]');
    await atlas.close();
    assert.deepEqual(errors, []);
  }
);

test('Volkov square links the dated monument, fountain, hotel and parish', { timeout: 240000 }, async (t) => {
  const { origin, open, press, errors } = await start(t, false);
  const page = await open();
  const ready = async (year, title) => {
    await city(page, year);
    await page.waitForSelector('#story[open] #city-focus:enabled');
    assert.match(await page.textContent('#story-title'), title);
    assert.ok(await page.locator('#references a[href*="volkovteatr.ru"]').count());
  };
  await page.goto(origin + '/yaroslavl#object=45510&year=1973&labels=0&camera=-366,128,305,-34,36,0');
  await ready(1975, /Памятник Фёдору Волкову/);
  assert.match(await page.textContent('#duration'), /10 августа 1973/);
  await press(page, '#related-links button:has-text("Мальчики")');
  await ready(1970, /Мальчики с рыбой/);
  await press(page, '#following');
  await ready(1975, /Мальчики с рыбой/);
  assert.match(await page.textContent('#visibility'), /уже нет/);
  await press(page, '#phases button:text-is("1890")');
  await ready(1890, /Фонтан с Вакхом/);
  await press(page, '#related-links button:has-text("Строительство гостиницы")');
  await ready(1937, /Строительство гостиницы/);
  await press(page, '#phases button:text-is("1941")');
  await ready(1941, /Эвакогоспиталь № 3016/);
  await press(page, '#phases button:text-is("1945")');
  await ready(1945, /Гостиница «Ярославль»/);
  await press(page, '#related-links button:has-text("1932")');
  await ready(1932, /Влас|Троиц/);
  assert.match(await page.textContent('#fact'), /1933/);
  await press(page, '#city-focus');
  await press(page, '#city-search');
  await page.fill('#search', 'Мальчики с рыбой');
  await page.waitForSelector('#rows [data-row="45509"]');
  await page.fill('#search', 'Деловой центр Ярославль');
  await page.waitForSelector('#rows [data-row="15130"]');
  assert.equal(await page.locator('#rows [data-row="15130"]').count(), 1);
  await page.close();
  assert.deepEqual(errors, []);
});

test(
  'Epiphany square links the lost church and the monument across the atlas calendar',
  { timeout: 240000 },
  async (t) => {
    const { origin, open, press, errors } = await start(t, false);
    const atlas = await open();
    await atlas.goto(origin + '/yaroslavl#year=1911&labels=0&camera=-40,-379,300,-38,46,0');
    await city(atlas, 1911);
    await press(atlas, '#city-places');
    await atlas.locator('#city-stops button').filter({ hasText: 'Богоявленская площадь' }).click();
    await atlas.waitForSelector('#city-map[data-view="-150,-300,234,-24,48,0"]');
    await press(atlas, '#city-search');
    await atlas.fill('#search', 'Рождества Богородицы');
    await press(atlas, '#rows [data-row="45512"]');
    await atlas.waitForSelector('#story[open]');
    assert.equal(await atlas.textContent('#story-title'), 'Церковь Рождества Богородицы');
    assert.match(await atlas.textContent('#fact'), /1929.+1930/);
    assert.ok(await atlas.locator('#references a[href*="yarwiki.ru/article/159/"]').count());
    await atlas
      .locator('#related-links button')
      .filter({ hasText: 'Памятник Ярославу Мудрому · 1995' })
      .click();
    await atlas.locator('#story-title').getByText('Памятник Ярославу Мудрому').waitFor();
    assert.match(await atlas.textContent('#fact'), /23 октября 1993/);
    await press(atlas, '#city-focus');
    await city(atlas, 1995);
    await atlas.goto(origin + '/yaroslavl#year=1516&object=16387');
    await atlas.locator('#story-title').getByText('Трапезная палата с Крестовой церковью').waitFor();
    await atlas.locator('#phases button').last().click();
    await atlas.locator('#story-title').getByText('Трапезная палата и настоятельские покои').waitFor();
    await atlas.goto(origin + '/yaroslavl#year=2025&object=16567');
    await atlas.locator('#story-title').getByText('Водяные ворота у Которосли').waitFor();
    await atlas.goto(origin + '/yaroslavl#compare=1911,2025&view=side&camera=-150,-300,234,-24,48,0');
    await city(atlas, '1911,2025');
    await atlas.close();
    assert.deepEqual(errors, []);
  }
);
