import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createHandler } from '../server.mjs';
import { openDatabase } from '../db.mjs';

async function serve(t, env = {}, database = {}) {
  const server = createServer(createHandler(database, env));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const origin = 'http://127.0.0.1:' + server.address().port;
  return (path, method = 'GET', headers = {}) =>
    fetch(origin + path, { method, headers, redirect: 'manual' });
}

test('without STUDIO_HOME the studio serves HTML and HEAD without a single portfolio read', async (t) => {
  let calls = 0;
  function offline() {
    calls++;
    throw Error('unavailable');
  }
  const get = await serve(t, {}, { publicWorks: offline, publicContacts: offline });
  const result = await get('/');
  assert.equal(result.status, 200);
  assert.equal(calls, 0);
  assert.equal(result.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.match(result.headers.get('content-security-policy'), /form-action 'none'/);
  assert.doesNotMatch(result.headers.get('content-security-policy'), /unsafe-|yandex|webvisor/);
  const html = await result.text();
  assert.match(html, /<title>Сайт для прямых заказов из объявления \| ИИ-КОТ<\/title>/);
  assert.match(html, /<html lang="ru"/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal(
    html
      .match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]
      .replace(/<[^>]+>/g, '')
      .trim()
      .replace(/\s+/g, ' '),
    'Свой сайт. Заказы напрямую.'
  );
  assert.deepEqual(
    [...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]),
    ['intro', 'examples', 'included', 'discovery', 'approach', 'pricing', 'works', 'faq', 'contact']
  );
  for (const id of ['works', 'contact']) {
    const section = html.split('<section id="' + id + '"')[1].split('</section>')[0];
    assert.ok(section.includes('href="/portfolio#' + id + '"'), 'Legacy link inside #' + id);
  }
  for (const phrase of [
    'ИИ-студия для бизнеса на площадках',
    'Запуск за 19 900 ₽',
    'от 9 900 ₽/мес.',
    'Обновляем условия на сайте, проверяем видимость в поиске и ответах ИИ, показываем, откуда приходят обращения',
    'Демонстрация · данные условные',
    'Мойка 3 окон',
    '6 200 ₽',
    '15–17 января 2027',
    '83 × 27 см',
    'Роман Талютин',
    'Илья Еремин',
    'Личные контакты Романа',
    '/portfolio#works',
    '/portfolio#contact',
    'https://t.me/evieer',
    'href="/ai-code"',
    'href="https://talyutin.ru/"',
    'property="og:url" content="https://talyutin.ru/"',
    'src="/ai-code-matrix/cat.svg"',
    'href="/ai-code-matrix/mark.svg"',
    'id="matrix-theme-toggle"',
    'Покажите ваше объявление',
    'Нужно уходить с площадки?',
    'Написать без анкеты',
  ])
    assert.ok(html.includes(phrase), phrase);
  assert.doesNotMatch(
    html,
    /\{\{|\b(?:app|metrika)\.js|\/ai-code\/(?:events\.js|styles\.css)|Собрать из кода|Навайбкодил|Заявка отправлена|<script(?![^>]+\bsrc=)|\son\w+=|\sstyle=/i
  );
  const head = await get('/', 'HEAD');
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  assert.equal(calls, 0);
  assert.equal((await get('/readyz')).status, 503);
  assert.equal(calls, 1);
  assert.equal((await get('/healthz')).status, 200);
});

for (const mode of [undefined, '1', '0']) {
  test(
    'studio flag ' + (mode ?? 'unset') + ' keeps legacy links, query bytes, filters and the SSR return path',
    async (t) => {
      const db = openDatabase(':memory:');
      t.after(() => db.close());
      const get = await serve(t, { STUDIO_HOME: mode }, db);
      const query = '?work=dashboard&mode=reveal&tool=calc&next=//other.test&x=a%20b&x=%2F%26';
      for (const [from, to] of [
        ['/' + query, '/portfolio' + query],
        ['/index.html' + query, '/portfolio' + query],
        ['/portfolio/' + query, '/portfolio' + query],
        ['/portfolio/', '/portfolio'],
        ['/index.html?tag=%23x+%26', '/?tag=%23x+%26'],
        ['/index.html', '/'],
        ['/?work=', '/portfolio?work='],
      ]) {
        for (const method of ['GET', 'HEAD']) {
          const response = await get(from, method);
          assert.equal(response.status, 302, method + ' ' + from);
          assert.equal(response.headers.get('location'), to);
        }
      }
      assert.equal((await get('/', 'HEAD')).status, 200);
      const root = await (await get('/')).text();
      assert.equal(root.includes('id="works-data"'), mode === '0');
      assert.equal(root.includes('id="headline"'), mode !== '0');
      const page = await get('/portfolio' + query);
      assert.equal(page.status, 200);
      const html = await page.text();
      assert.match(html, /id="selected-case-title">Dashboard/);
      assert.match(html, /href="\/portfolio\?work=ycs&amp;mode=reveal#works"/);
      assert.match(html, /href="\/portfolio#works">← Все работы/);
      assert.match(html, /data-filter="systems"/);
      assert.match(html, /src="\/app\.js"/);
      assert.match(html, /id="contact"/);
      assert.equal((await get('/portfolio', 'HEAD')).status, 200);
      for (const path of [
        '/',
        '/index.html',
        '/portfolio',
        '/?work=ycs',
        '/studio/styles.css',
        '/sitemap.xml',
      ]) {
        assert.equal((await get(path, 'POST')).status, 405);
      }
      for (const path of [
        '/studio',
        '/studio/index.html',
        '/studio/unknown.js',
        '/portfolio/x',
        '/studio/../server.mjs',
      ]) {
        for (const method of ['GET', 'HEAD']) assert.equal((await get(path, method)).status, 404);
      }
      for (const path of [
        '/ai-code',
        '/ai-code-matrix',
        '/php2shell',
        '/tochki/',
        '/api/works',
        '/api/works/dashboard',
        '/healthz',
        '/readyz',
      ]) {
        assert.equal((await get(path)).status, 200, path);
      }
      const planner = await get('/tool.html');
      assert.equal(planner.status, 200);
      assert.ok((await planner.text()).includes('href="/portfolio?work=ycs&amp;mode=reveal#works"'));
      db.prepare('UPDATE works SET show = 0 WHERE slug = ?').run('ycs');
      assert.equal((await get('/tool.html')).status, 404);
      assert.doesNotMatch(await (await get('/portfolio?work=ycs')).text(), /id="selected-case"/);
    }
  );
}

test('explicit rollback and invalid switches preserve the portfolio fallback without hiding empty responses', async (t) => {
  for (const mode of ['0', '', 'true', '01']) {
    let calls = 0;
    const unavailable = () => {
      calls++;
      throw Error('unavailable');
    };
    const env = { STUDIO_HOME: mode };
    const get = await serve(t, env, { publicWorks: unavailable, publicContacts: unavailable });
    const redirect = await get('/index.html?work=dashboard');
    assert.equal(redirect.headers.get('location'), '/portfolio?work=dashboard');
    assert.equal(calls, 0);
    for (const path of ['/', '/portfolio']) {
      const html = await (await get(path)).text();
      assert.equal((html.match(/data-direct="true"/g) || []).length, 3);
      assert.match(html, /mailto:r\.talyutin@gmail\.com/);
    }
    assert.equal(calls, 4);
    const empty = await serve(t, env, { publicWorks: () => [], publicContacts: () => [] });
    const html = await (await empty('/')).text();
    assert.match(html, /Работы скоро появятся/);
    assert.doesNotMatch(html, /data-direct="true"|mailto:/);
  }
});

test('studio assets and social image are allowlisted, compressed where useful and served locally', async (t) => {
  const get = await serve(t);
  const html = await (await get('/')).text();
  for (const path of [
    '/studio/styles.css',
    '/studio/examples.js',
    '/studio/request.js',
    '/studio/events.js',
    '/studio/motion.js',
    ...Array.from(html.matchAll(/(?:src|href)="(\/[^"]+\.(?:js|css|woff2|svg|jpg|webp))"/g), (m) => m[1]),
  ]) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    if (path.endsWith('.js')) assert.match(response.headers.get('content-type'), /javascript/);
  }
  const zipped = await get('/', 'GET', { 'accept-encoding': 'gzip' });
  assert.equal(zipped.headers.get('content-encoding'), 'gzip');
  assert.equal(await zipped.text(), html);
  assert.match(html, /property="og:image" content="https:\/\/talyutin\.ru\/studio\/social-preview\.png"/);
  assert.match(html, /property="og:image:alt" content="[^"]+"/);
  const image = await get('/studio/social-preview.png');
  assert.equal(image.status, 200);
  const bytes = Buffer.from(await image.arrayBuffer());
  assert.equal(bytes.toString('ascii', 1, 4), 'PNG');
  assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [1200, 630]);
});

test('robots, sitemap and canonical URLs agree before and after the switch', async (t) => {
  for (const mode of [undefined, '1', '0']) {
    const env = { STUDIO_HOME: mode };
    const enabled = mode !== '0';
    const get = await serve(
      t,
      { ...env, ALLOW_INDEXING: '1' },
      { publicWorks: () => [], publicContacts: () => [] }
    );
    const robots = await (await get('/robots.txt')).text();
    assert.match(robots, /Allow: \/\nSitemap: https:\/\/talyutin\.ru\/sitemap\.xml/);
    const result = await get('/sitemap.xml');
    assert.match(result.headers.get('content-type'), /application\/xml/);
    const xml = await result.text();
    const urls = Array.from(xml.matchAll(/<loc>https:\/\/talyutin\.ru(\/[^<]*)<\/loc>/g), (m) => m[1]);
    assert.deepEqual(
      urls.sort(),
      [
        '/',
        ...(enabled ? ['/portfolio'] : []),
        '/ai-code',
        '/ai-code-matrix',
        '/php2shell',
        '/simworld',
        '/tochki/',
      ].sort()
    );
    for (const path of urls) {
      const page = await get(path);
      assert.equal(page.status, 200, path);
      assert.equal(page.headers.get('x-robots-tag'), null);
      if (path !== '/tochki/')
        assert.ok(
          (await page.text()).includes('rel="canonical" href="https://talyutin.ru' + path + '"'),
          path
        );
    }
    const restricted = await serve(t, env, { publicWorks: () => [], publicContacts: () => [] });
    assert.equal(await (await restricted('/robots.txt')).text(), 'User-agent: *\nDisallow: /\n');
    for (const path of [...urls, '/portfolio'])
      assert.equal((await restricted(path)).headers.get('x-robots-tag'), 'noindex, nofollow');
  }
});

test('analytics is off by default, invalid IDs cannot alter markup or CSP', async (t) => {
  for (const id of ['', '0', '-1', '12.3', '1234567890123', '5"><script>', '12345']) {
    const get = await serve(t, { AI_CODE_METRIKA_ID: id });
    const result = await get('/');
    const csp = result.headers.get('content-security-policy');
    const html = await result.text();
    assert.doesNotMatch(csp, /unsafe-|webvisor|yastatic|yandex/);
    assert.ok(csp.includes(id === '12345' ? "frame-src 'self'" : "frame-src 'none'"));
    assert.equal(html.match(/data-metrika-id="([^"]*)"/)?.[1], id === '12345' ? id : '');
    const frame = await get('/studio/counter.html');
    assert.equal(frame.status, id === '12345' ? 200 : 404);
    if (frame.ok) {
      const policy = frame.headers.get('content-security-policy');
      assert.match(policy, /sandbox allow-scripts;/);
      assert.doesNotMatch(policy, /allow-same-origin|unsafe-|webvisor|yastatic/);
      assert.match(policy, /frame-ancestors 'self'/);
      assert.match(policy, /script-src 'self' https:\/\/mc\.yandex\.ru\/metrika\/tag\.js;/);
      for (const zone of ['ru', 'com'])
        assert.ok(policy.includes('https://mc.yandex.' + zone + '/watch/12345'));
      assert.equal(frame.headers.get('x-robots-tag'), 'noindex, nofollow');
      assert.equal(frame.headers.get('referrer-policy'), 'no-referrer');
      assert.equal((await get('/studio/counter.js')).status, 200);
    }
  }
});
