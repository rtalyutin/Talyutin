import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import test from 'node:test';
import { createHandler } from '../server.mjs';

const path = '/yaroslavl-walk';
const dir = new URL('../public/yaroslavl-walk/', import.meta.url);

async function start(t) {
  const calls = [];
  const fail = () => {
    calls.push('portfolio');
    throw new Error('Offline');
  };
  const server = createServer(
    createHandler({ publicWorks: fail, publicContacts: fail }, { STUDIO_INDEXING: '1' })
  );
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  t.after(() => assert.deepEqual(calls, []));
  return (endpoint, method = 'GET', headers = {}) =>
    fetch('http://127.0.0.1:' + server.address().port + endpoint, {
      method,
      headers: { 'x-forwarded-host': 'talyutin.ru', ...headers },
      redirect: 'manual',
    });
}

test('the studio and the Yaroslavl atlas each link directly to the walk with the complete calendar', async (t) => {
  const get = await start(t);
  for (const site of ['/', '/yaroslavl']) {
    const response = await get(site);
    assert.equal(response.status, 200);
    const html = await response.text();
    const links = [...html.matchAll(/<a\b[^>]*href="\/yaroslavl-walk"[^>]*>([\s\S]*?)<\/a>/g)];
    assert.equal(links.length, site === '/yaroslavl' ? 2 : 1, site);
    const cards = links.filter(([, text]) => /1010–2026.*312 дат/.test(text));
    assert.equal(cards.length, 1, site);
    assert.match(cards[0][1], /прогулка/i);
    assert.doesNotMatch(html, /<(?:script|link)\b[^>]*(?:src|href)="\/yaroslavl-walk\//);
  }
});

test('one public walk with a canonical URL, a strict policy and no portfolio calls', async (t) => {
  const get = await start(t);
  const response = await get(path + '?from=atlas');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/html/);
  assert.equal(response.headers.get('x-robots-tag'), null);
  const policy = response.headers.get('content-security-policy');
  for (const item of [
    "default-src 'none'",
    "script-src 'self'",
    "connect-src 'self'",
    "font-src 'self'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
  ])
    assert.ok(policy.includes(item), item);
  assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval/);
  const html = await response.text();
  assert.ok(html.includes('rel="canonical" href="https://talyutin.ru/yaroslavl-walk"'));
  assert.ok(html.includes('href="/yaroslavl"'));
  assert.match(html, /Начать прогулку/);
  assert.deepEqual(
    [...html.matchAll(/data-year="(\d{4})"/g)].map((item) => item[1]),
    ['1911', '1962', '2026']
  );
  const release = await (await get(path + '/walk.json')).json();
  assert.equal(release.format, 3);
  assert.equal(release.years.length, 312);
  assert.deepEqual(release.zone.bounds, [628, 52, 944, 492]);
  assert.deepEqual(release.calendar[1911].strelka, ['demidov-law', 'tikhon-house', 'volga-rail']);
  assert.ok(release.calendar[1910].strelka.includes('firewood-1910'));
  assert.equal(release.sites['demidov-law'].id, 42593);
  assert.ok(release.calendar[1918].strelka.includes('demidov-fire'));
  assert.ok(release.calendar[1919].strelka.includes('demidov-works'));
  assert.ok(release.calendar[1925].strelka.includes('demidov-remains'));
  assert.deepEqual(release.calendar[1962].strelka, ['tikhon-house']);
  assert.deepEqual(release.calendar[2026].strelka, ['tikhon-shell']);
  assert.deepEqual(release.years, Object.keys(release.calendar).map(Number));
  assert.equal(release.years[0], 1010);
  assert.equal(release.years.at(-1), 2026);
  assert(!release.years.includes(1912));
  assert.equal(release.calendar[1219].landmark.key, 'usp-13');
  assert.equal(release.calendar[1937].landmark, null);
  assert.equal(release.calendar[2006].landmark.key, 'foundation');
  assert.equal(release.calendar[2010].landmark.key, 'uspensky');
  assert.match(html, /id="joystick"/);
  assert.match(html, /id="calendar"/);
  assert.deepEqual(Object.keys(release.editions), ['1911', '1962', '2026']);
  assert.equal(new Set(Object.values(release.editions).map((record) => record.light)).size, 3);
  assert.equal(Object.keys(release.files).length, 177);
  assert.equal(Object.keys(release.gardens).length, 28);
  assert.equal(release.gardens['green-lookout'].start, 1956);
  assert.equal(release.gardens['green-lookout'].end, 2010);
  assert.ok(Object.keys(release.files).every((name) => !/survey|placements/.test(name)));
  assert.match(html, /OpenStreetMap/);
  assert.match(html, /SIL OPEN FONT LICENSE/i);
  assert.doesNotMatch(html, /mc\.yandex|\/studio\/counter|api\/portfolio/);
  for (const suffix of ['/', '/index.html']) {
    const alias = await get(path + suffix + '?from=atlas&x=1');
    assert.equal(alias.status, 308);
    assert.equal(alias.headers.get('location'), path + '?from=atlas&x=1');
  }
  assert.equal((await get(path, 'POST')).status, 405);
  for (const file of [
    'manifest.json',
    'README.txt',
    'start.py',
    'survey.json',
    'placements.json.gz',
    '1962-survey.json',
    '2026-placements.json.gz',
    'Yaroslavl-Walk.html',
    'server.mjs',
    'src/main.ts',
    '__proto__',
    'mesh.bin.gz/',
    'extra.webp',
    '%2e%2e%2fserver.mjs',
  ]) {
    assert.equal((await get(path + '/' + file)).status, 404, file);
  }
  assert.equal((await get(path + 'x')).status, 404);
});

test('the walk serves only one checked release, preserving gzip and conditional caching', async (t) => {
  const get = await start(t);
  const { files } = JSON.parse(await readFile(new URL('manifest.json', dir), 'utf8'));
  const published = await readdir(dir, { withFileTypes: true });
  assert.ok(published.every((f) => f.isFile()));
  assert.deepEqual(published.map((f) => f.name).sort(), [...Object.keys(files), 'manifest.json'].sort());
  const types = {
    html: 'text/html',
    js: 'text/javascript',
    css: 'text/css',
    json: 'application/json',
    gz: 'application/gzip',
    webp: 'image/webp',
    mp3: 'audio/mpeg',
    jpg: 'image/jpeg',
    ttf: 'font/ttf',
    txt: 'text/plain',
  };
  for (const [file, hash] of Object.entries(files)) {
    const index = file === 'index.html';
    const endpoint = index ? path : path + '/' + file;
    const url = index ? endpoint : endpoint + '?v=' + hash.slice(0, 16);
    const response = await get(url);
    assert.equal(response.status, 200, file);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(response.headers.get('content-type').split(';')[0], types[file.split('.').at(-1)], file);
    assert.ok(response.headers.get('cache-control').includes(index ? 'no-cache' : 'immutable'));
    if (file.endsWith('.gz')) assert.equal(response.headers.get('content-encoding'), null);
    const bytes = Buffer.from(await response.arrayBuffer());
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, file);
    const etag = response.headers.get('etag');
    assert.equal(etag, 'W/"' + hash + '"');
    const head = await get(endpoint, 'HEAD');
    assert.equal(head.status, 200);
    assert.equal(head.headers.get('etag'), etag);
    assert.ok(head.headers.get('cache-control').includes('no-cache'));
    assert.equal((await head.arrayBuffer()).byteLength, 0);
    assert.equal((await get(url, 'GET', { 'if-none-match': etag })).status, 304);
    if (!index) {
      const stale = await get(endpoint + '?v=outdated');
      assert.equal(stale.status, 410);
      assert.equal(stale.headers.get('cache-control'), 'no-store');
    }
  }
});

test('both entries keep a static escape route and serve a separate, versioned checker', async (t) => {
  const get = await start(t);
  for (const [route, client] of [
    ['yaroslavl', 'atlas.js'],
    ['yaroslavl-walk', 'walk.js'],
  ]) {
    const body = await (await get('/' + route)).text();
    const boot = body.match(/src="(\/yaroslavl-check\/start.js\?v=[a-f0-9]{16})"/);
    assert.ok(boot && boot.index < body.indexOf('/' + route + '/' + client));
    assert.equal((await get(boot[1])).status, 200);
    assert.ok(body.split('href="/yaroslavl-check#' + route + '"').length >= 4);
  }
  const page = await get('/yaroslavl-check');
  assert.equal(page.status, 200);
  assert.match(page.headers.get('cache-control'), /no-cache/);
  assert.match(page.headers.get('x-robots-tag'), /noindex/);
  assert.doesNotMatch(page.headers.get('content-security-policy'), /unsafe-inline|unsafe-eval/);
  const html = await page.text();
  assert.doesNotMatch(html, /metrika|<style|style=|<script>/);
  const resources = [...html.matchAll(/(?:src|href)="(\/yaroslavl-check\/[\w.]+\?v=([a-f0-9]{16}))"/g)];
  assert.equal(resources.length, 2);
  for (const [, url, hash] of resources) {
    const res = await get(url);
    assert.equal(
      createHash('sha256')
        .update(await res.text())
        .digest('hex')
        .slice(0, 16),
      hash
    );
    assert.match(res.headers.get('cache-control'), /immutable/);
    assert.equal((await get(url + 'x')).status, 410);
  }
  assert.equal((await get('/yaroslavl-check/manifest.json')).status, 404);
});

test('the first walk and both diagnostic pages refer to exactly one verified summer layer', async () => {
  const script = await readFile(new URL('../yaroslavl-check/check.js', dir), 'utf8');
  const release = JSON.parse(script.match(/^const release = (.*);\n/)[1]);
  const files = release.pins['yaroslavl-walk'];
  const layer = 'district.bin.gz';
  const data = await readFile(new URL(layer, dir));
  const sha = createHash('sha256').update(data).digest('hex');
  assert.equal(files[layer], sha);
  assert.deepEqual(release.district, { name: layer, bytes: data.length });
  for (const page of ['index.html', '../yaroslavl/index.html']) {
    const html = await readFile(new URL(page, dir), 'utf8');
    assert(html.includes('name="strelka-1911" content="' + sha + '.' + data.length + '"'));
  }
  for (const name of ['reflection.webp', 'walls.webp', 'landlight.webp']) assert(!Object.hasOwn(files, name));
  const body = await readFile(new URL('index.html', dir));
  let total = body.byteLength;
  for (const name of Object.keys(files)) total += (await readFile(new URL(name, dir))).length;
  assert.equal(release.volumes['yaroslavl-walk'], total);
});
