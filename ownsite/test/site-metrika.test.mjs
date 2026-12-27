import { runInNewContext } from 'node:vm';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createHandler } from '../server.mjs';
import { openDatabase } from '../db.mjs';

test('site counter and fallback appear once on each tracked project', async (t) => {
  const db = openDatabase(':memory:');
  const server = createServer(createHandler(db, {}));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    db.close();
  });
  const origin = `http://127.0.0.1:${server.address().port}`;
  for (const path of ['/portfolio', '/ai-code-matrix', '/tochki/', '/tochki/index.html', '/tool.html']) {
    const response = await fetch(origin + path);
    const page = await response.text();
    assert.equal(response.status, 200, path);
    assert.equal(page.split('src="/metrika.js"').length - 1, 1, path);
    assert.equal(page.split('https://mc.yandex.ru/watch/113739633').length - 1, 1, path);
    const csp = response.headers.get('content-security-policy');
    for (const directive of ['script', 'img', 'connect']) {
      assert.ok(
        csp
          .split('; ')
          .some((rule) => rule.startsWith(directive + '-src ') && rule.includes('https://mc.yandex.ru')),
        path
      );
    }
    assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval/);
  }
  for (const path of ['/metrika.js', '/yandex_0c716af9a9778dd2.html']) {
    const asset = await fetch(origin + path);
    assert.doesNotMatch(asset.headers.get('content-security-policy'), /yandex/);
  }
});
test('only the site counter records sessions on pages with explicit hits', () => {
  const script = readFileSync(new URL('../public/metrika.js', import.meta.url), 'utf8');
  for (const metrikaId of [undefined, '', '113739633', '42']) {
    const calls = [];
    const context = {
      document: {
        scripts: [],
        querySelectorAll: () => [],
        createElement: () => ({}),
        head: { append() {} },
        currentScript: { hasAttribute: (name) => name === 'data-pageview-only' },
        documentElement: { dataset: metrikaId === undefined ? {} : { metrikaId } },
      },
      location: { origin: 'https://example.org', pathname: '/ai-code' },
      ym: (...args) => calls.push(args),
    };
    context.window = context;
    runInNewContext(script, context);
    const sessions = calls.filter(([, method, options]) => method === 'init' && options.webvisor);
    assert.deepEqual(
      sessions.map(([id]) => id),
      [113739633]
    );
    assert.deepEqual(
      calls.filter(([id, method]) => id === 113739633 && method === 'hit'),
      [[113739633, 'hit', 'https://example.org/ai-code']]
    );
  }
});

test('production enables one site counter on studio pages and standalone projects', async (t) => {
  const dockerfile = readFileSync(new URL('../Dockerfile', import.meta.url), 'utf8');
  assert.match(dockerfile, /^ENV .*\bSITE_WEBVISOR=1\b/m);
  const server = createServer(createHandler({}, { SITE_WEBVISOR: '1', AI_CODE_METRIKA_ID: '113739633' }));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const origin = `http://127.0.0.1:${server.address().port}`;
  for (const path of [
    '/',
    '/marketplace',
    '/direct',
    '/ai-code',
    '/php2shell',
    '/support',
    '/cat-modeler',
    '/simworld',
    '/yaroslavl',
    '/yaroslavl/updates',
    '/yaroslavl/orders',
    '/yaroslavl-walk',
    '/pereslavl',
  ]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal(html.split('src="/metrika.js"').length - 1, 1, path);
    assert.equal(html.split('watch/113739633').length - 1, 1, path);
    const csp = response.headers.get('content-security-policy');
    assert.match(csp, /script-src 'self' https:\/\/mc\.yandex\.ru/);
    assert.match(csp, /connect-src [^;]*https:\/\/mc\.webvisor\.com/);
    assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval/);
    if (html.includes('id="brief"')) assert.match(html, /id="brief" class="ym-hide-content ym-disable-keys"/);
  }
  assert.equal((await fetch(origin + '/studio/counter.html')).status, 404);
});
