import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import test from 'node:test';
import { HtmlValidate } from 'html-validate';
import { createHandler } from '../server.mjs';

async function serve(t, env = {}) {
  const calls = [];
  const offline = () => {
    calls.push('portfolio');
    throw new Error('offline');
  };
  const server = createServer(createHandler({ publicWorks: offline, publicContacts: offline }, env));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    assert.deepEqual(calls, []);
  });
  const origin = 'http://127.0.0.1:' + server.address().port;
  return (path, options) => fetch(origin + path, { redirect: 'manual', ...options });
}

test('simworld is canonical, independent of the portfolio and restricted to its own assets', async (t) => {
  const get = await serve(t, { AI_CODE_METRIKA_ID: '12345' });
  const page = await get('/simworld');
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-type'), /text\/html/);
  assert.equal(page.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.equal(page.headers.get('content-encoding'), 'gzip');
  const policy = page.headers.get('content-security-policy');
  assert.match(policy, /default-src 'none'/);
  assert.match(policy, /script-src 'self'/);
  assert.doesNotMatch(policy, /unsafe-|yandex/);
  const html = await page.text();
  assert.match(html, /<title>Песни двух рифов<\/title>/);
  assert.match(html, /rel="canonical" href="https:\/\/talyutin\.ru\/simworld"/);
  assert.doesNotMatch(html, /<style|style=|{{|metrika|counter\.html/);
  const validator = new HtmlValidate({ extends: ['html-validate:recommended'] });
  const markup = await validator.validateString(html);
  assert.ok(markup.valid, JSON.stringify(markup.results.flatMap((result) => result.messages)));
  for (const alias of ['/simworld/', '/simworld/index.html']) {
    const redirect = await get(alias + '?from=link');
    assert.equal(redirect.status, 308);
    assert.equal(redirect.headers.get('location'), '/simworld?from=link');
  }
  for (const [file, type] of [
    ['app.js', 'text/javascript'],
    ['styles.css', 'text/css'],
    ['cover.jpg', 'image/jpeg'],
    ['icon.svg', 'image/svg+xml'],
    ['film.ru.vtt', 'text/vtt'],
    ['fonts/manrope-cyrillic.woff2', 'font/woff2'],
    ['fonts/lora-latin.woff2', 'font/woff2'],
    ['fonts/lora-cyrillic.woff2', 'font/woff2'],
    ['fonts/manrope-latin.woff2', 'font/woff2'],
    ['fonts/lora-OFL.txt', 'text/plain'],
    ['fonts/manrope-OFL.txt', 'text/plain'],
  ]) {
    const response = await get('/simworld/' + file);
    assert.equal(response.status, 200, file);
    assert.equal(response.headers.get('content-type').split(';')[0], type);
    const original = await readFile(new URL('../public/simworld/' + file, import.meta.url));
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), original);
  }
  for (const path of ['main.ts', 'app.js.map', 'fonts/private.txt', 'film.mp4/extra', '%2e%2e/server.mjs']) {
    assert.equal((await get('/simworld/' + path)).status, 404, path);
  }
  assert.equal((await get('/simworld', { method: 'POST' })).status, 405);
  const head = await get('/simworld', { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
});

test('the film supports seeking, suffixes and unsatisfiable ranges', async (t) => {
  const get = await serve(t, { STUDIO_HOME: '0' });
  const path = '/simworld/film.mp4';
  const head = await get(path, { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(head.headers.get('accept-ranges'), 'bytes');
  assert.equal(head.headers.get('content-type'), 'video/mp4');
  assert.equal(await head.text(), '');
  const film = await readFile(new URL('../public' + path, import.meta.url));
  const size = film.length;
  assert.equal(Number(head.headers.get('content-length')), size);
  assert.equal(film.toString('ascii', 4, 8), 'ftyp');
  const read = (range) => get(path, { headers: { Range: range } });
  for (const [range, start, end] of [
    ['bytes=0-1', 0, 1],
    ['bytes=1500-2789', 1500, 2789],
    ['bytes=-128', size - 128, size - 1],
    ['bytes=' + (size - 3) + '-', size - 3, size - 1],
    ['bytes=' + (size - 1) + '-' + size, size - 1, size - 1],
  ]) {
    const part = await read(range);
    assert.equal(part.status, 206, range);
    assert.equal(part.headers.get('content-range'), 'bytes ' + start + '-' + end + '/' + size);
    assert.equal(Number(part.headers.get('content-length')), end - start + 1);
    assert.deepEqual(Buffer.from(await part.arrayBuffer()), film.subarray(start, end + 1));
  }
  for (const invalid of ['bytes=' + size + '-', 'bytes=-0']) {
    const response = await read(invalid);
    assert.equal(response.status, 416);
    assert.equal(response.headers.get('content-range'), 'bytes */' + size);
  }
  const whole = await get(path);
  assert.equal(whole.status, 200);
  assert.deepEqual(Buffer.from(await whole.arrayBuffer()), film);
  assert.equal((await get(path, { method: 'POST' })).status, 405);
});
