import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { HtmlValidate } from 'html-validate';
import { createHandler } from '../server.mjs';
import { openDatabase } from '../db.mjs';

const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../public/styles.css', import.meta.url), 'utf8');

test('portfolio template has accessible content, local artwork and only the noscript analytics pixel off site', async () => {
  const validator = new HtmlValidate({ extends: ['html-validate:recommended'] });
  const report = await validator.validateString(html);
  assert.ok(report.valid, JSON.stringify(report.results));
  assert.match(html, /class="skip" href="#main"/);
  assert.match(html, /<main id="main" tabindex="-1">/);
  assert.match(html, /aria-label="ТАЛЮТИН"/);
  const layout = html.replace(/<noscript>[\s\S]*?<\/noscript>/g, '');
  assert.doesNotMatch(layout, /<(form|input|textarea|select|canvas|style|iframe|object|embed)\b/i);
  assert.deepEqual(
    [...layout.matchAll(/<img\b[^>]*src="([^"]+)"/gi)].map((m) => m[1]),
    ['/portfolio/relief.webp']
  );
  assert.match(layout, /<img\b[^>]*src="\/portfolio\/relief\.webp"[^>]*alt=""/);
  for (const [svg] of layout.matchAll(/<svg\b[\s\S]*?<\/svg>/gi)) {
    assert.match(svg, /aria-hidden="true"/);
    assert.doesNotMatch(svg, /href="(?!#)|<image\b|<foreignObject\b/i);
  }
  assert.match(
    html,
    /<noscript><div hidden><img src="https:\/\/mc\.yandex\.ru\/watch\/113739633" alt=""><\/div><\/noscript>/
  );
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)|\sstyle=|\son\w+=|preview-chip/i);
  assert.doesNotMatch(css, /@import/i);
  assert.deepEqual(
    [...css.matchAll(/url\(([^)]+)\)/gi)].map((m) => m[1].replace(/['"]/g, '')),
    ['/ai-code/fonts/onest-latin-cyrillic.woff2', '/portfolio/cormorant-italic.woff2', '/portfolio/marks.svg']
  );
  const reduced = css.replace(/\s/g, '').split('@media(prefers-reduced-motion:reduce)')[1];
  assert.match(reduced, /scroll-behavior:auto/);
  assert.match(reduced, /animation:none!important;transition:none!important/);
});

test('homepage serves its modules under strict CSP, drops phone routes and keeps deep links', async (t) => {
  const db = openDatabase(':memory:');
  const server = createServer(createHandler(db));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    db.close();
  });
  const origin = `http://127.0.0.1:${server.address().port}`;
  const response = await fetch(origin + '/?work=dashboard&mode=reveal');
  const page = await response.text();
  assert.equal(response.status, 200);
  assert.match(
    response.headers.get('content-security-policy'),
    /script-src 'self' https:\/\/mc\.yandex\.ru /
  );
  assert.doesNotMatch(response.headers.get('content-security-policy'), /unsafe-inline|unsafe-eval/);
  assert.match(page, /id="selected-case-title">Dashboard/);
  assert.match(page, /<article data-artwork="dashboard">/);
  assert.match(page, /Публичная демо-проекция работает/);
  const validator = new HtmlValidate({ extends: ['html-validate:standard'] });
  const report = await validator.validateString(page);
  assert.ok(report.valid, JSON.stringify(report.results));
  assert.doesNotMatch(page, /\{\{[A-Z_]+\}\}|phone-viewer|МАКЕТ \/ HTML/);
  for (const asset of [
    '/app.js',
    '/registry.js',
    '/motion.js',
    '/metrika.js',
    '/styles.css',
    '/tool.html',
    '/portfolio/relief.js',
    '/portfolio/relief.webp',
    '/portfolio/mark.svg',
    '/portfolio/marks.svg',
    '/portfolio/cormorant-italic.woff2',
    '/portfolio/cormorant-OFL.txt',
    '/ai-code/fonts/onest-latin-cyrillic.woff2',
  ]) {
    assert.equal((await fetch(origin + asset)).status, 200, asset);
  }
  for (const asset of [
    '/phone-viewer.js',
    '/phone-viewer.js.LEGAL.txt',
    '/assets/rt-phone.glb',
    '/assets/torn-paper.jpg',
    '/portfolio/index.html',
    '/portfolio/unknown.svg',
  ]) {
    assert.equal((await fetch(origin + asset)).status, 404, asset);
  }
});
