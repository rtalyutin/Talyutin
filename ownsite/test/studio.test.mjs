import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer, get as httpGet } from 'node:http';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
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

for (const section of ['updates', 'orders']) {
  test(
    'atlas ' + section + ' is a standalone document with versioned assets and a build-time registry',
    async (t) => {
      const get = await serve(t);
      const path = '/yaroslavl/' + section;
      const res = await get(path);
      assert.equal(res.status, 200);
      assert.match(res.headers.get('content-type'), /text\/html/);
      assert.match(res.headers.get('content-security-policy'), /font-src 'self'/);
      assert.doesNotMatch(res.headers.get('content-security-policy'), /unsafe-/);
      assert.equal((await get(path, 'HEAD')).headers.get('etag'), res.headers.get('etag'));
      assert.equal((await get(path, 'GET', { 'If-None-Match': res.headers.get('etag') })).status, 304);
      assert.equal((await get(path, 'POST')).status, 405);
      assert.equal((await get(path + '.json')).status, 404);
      assert.equal((await get(path + '.html?from=walk')).headers.get('location'), path + '?from=walk');
      const page = await res.text();
      const styles = [...page.matchAll(/href="(\/yaroslavl\/(?:updates|orders)\.css\?v=[0-9a-f]{16})"/g)];
      assert.ok(styles.some(([, href]) => href.startsWith(path + '.css?')));
      let markup = page;
      for (const [, style] of styles) {
        const css = await get(style);
        assert.match(css.headers.get('cache-control'), /immutable/);
        markup += await css.text();
      }
      assert.equal((await get(path + '.css?v=old')).status, 410);
      for (const [, asset] of markup.matchAll(/['"](\/yaroslavl[^'"]+\?v=[0-9a-f]{16})['"]/g)) {
        assert.equal((await get(asset, 'HEAD')).status, 200, asset);
      }
    }
  );
}

test('Roman lists SEO and GEO on the studio and both AI code pages', async (t) => {
  const get = await serve(t);
  for (const [path, marker, end] of [
    ['/', 'id="team-roman"', '</article>'],
    ['/ai-code', 'id="founder-roman"', '</div>'],
    ['/ai-code-matrix', 'id="founder-roman"', '</article>'],
  ]) {
    const html = await (await get(path)).text();
    const profile = html.split(marker)[1]?.split(end)[0];
    assert.equal(profile?.match(/Занимается SEO и GEO\./g)?.length, 1, path);
  }
});

test('five independent service pages include the offer, example and contact without the portfolio API', async (t) => {
  let calls = 0;
  function offline() {
    calls++;
    throw Error('unavailable');
  }
  const get = await serve(t, {}, { publicWorks: offline, publicContacts: offline });
  const services = {
    marketplace: {
      title: 'Свой сайт для прямых заказов',
      h1: '«А у вас напрямую можно?» Ответьте ссылкой на свой сайт.',
      sections: ['intro', 'examples', 'development', 'terms', 'contact'],
      anchors: ['examples', 'pricing', 'terms', 'contact', 'brief', 'included', 'maintenance', 'faq-updates'],
      cta: 'Получить бесплатный разбор',
      price: '19 900 ₽',
      phrases: [
        'Один товар с вариантами, одна зона доставки, один способ получения заявки.',
        'Полный каталог рассчитывается отдельно.',
        'Развитие по желанию со второго месяца — <b>от 9 900 ₽/мес.</b>',
        'Каталог, дополнительные зоны, интеграция со складом, онлайн-оплата и реклама рассчитываются отдельно.',
        'Как выбрать из <span>64 вариантов</span>',
        'Настенные полки · S60-O-F-W-1 · 1 комплект из 1 полки',
        '60 × 14 × 2 см · лиственница · цвет «дуб»',
        'Итого по примеру 1 600 ₽',
        'Итого по примеру 3 500 ₽',
        'Для цвета «дуб» подходят белые и чёрные кронштейны.',
        'id="mp-selected"',
        'Демо. Условные цены. Без отправки и оплаты',
        'Разберём ваш товар',
        'href="/support#report">Посмотреть пример отчёта',
        'data-request-intent="launch">Обсудить запуск за 19 900 ₽',
        'itemprop="price" content="19900"',
      ],
    },
    direct: {
      title: 'Сайт из объявления на Авито для прямых заказов',
      h1: 'Объявление ушло вниз. Заявки закончились?',
      sections: ['intro', 'included', 'examples', 'contact'],
      anchors: [
        'examples',
        'pricing',
        'contact',
        'faq-ai',
        'rental',
        'shelves',
        'cleaning',
        'faq-updates',
        'discovery-example',
        'works',
      ],
      cta: 'Разобрать объявление',
      price: '19 900 ₽',
      phrases: [
        'Одна услуга, один город или район, один способ заказа.',
        'Онлайн-оплату и подтверждённую бронь оценим отдельно.',
        'связь с календарём, складом и запуск в других городах.',
        'Гарантировать размещение и заказы нельзя.',
        'Вымыть 3 окна',
        '6 200 ₽',
        '15–17 января 2027',
        '83 × 27 см',
        'Личные контакты Романа',
        '/portfolio#works',
        '/portfolio#contact',
        'Что у вас заказывают?',
      ],
    },
    'ai-code': {
      title: 'Доработка сервиса, созданного с ИИ',
      h1: 'Исправили одно. Сломалось другое?',
      sections: ['intro', 'process', 'cases', 'request'],
      anchors: [
        'cases',
        'pricing',
        'request',
        'contact',
        'situations',
        'case-1',
        'case-2',
        'team',
        'access',
        'result',
      ],
      cta: 'Описать сбой',
      price: 'Стоимость и проверку согласуем до старта.',
      phrases: [
        'Цена по задаче',
        'Доступ к коду на первом этапе не нужен.',
        'проверку под нагрузкой и изменения за пределами выбранной функции',
        'Роман Талютин',
        'Илья Еремин',
        'Что перестало работать?',
      ],
    },
    php2shell: {
      title: 'Проверка и обновление PHP для 1С-Битрикс',
      h1: 'Как обновить PHP и не сорвать заказы?',
      sections: ['intro', 'scope', 'report', 'request'],
      anchors: ['provider', 'scope', 'request', 'questions'],
      cta: 'Обсудить обновление',
      price: 'от 5 000 ₽',
      phrases: [
        'Переход на новую версию PHP и восстановление после взлома оценим отдельно.',
        'Доработку нестандартных модулей оценим отдельно.',
        'Условный отчёт',
        'Не пришло',
        'Сообщаем владельцу о проблеме',
        'Какой магазин проверить?',
      ],
    },
    support: {
      title: 'Сопровождение сайта, техподдержка, SEO и GEO',
      h1: 'Кто будет развивать сайт после запуска?',
      sections: ['intro', 'scope', 'report', 'contact'],
      anchors: ['scope', 'pricing', 'report', 'method', 'visibility', 'contact', 'brief'],
      cta: 'Обсудить сопровождение',
      price: 'от 9 900 ₽/мес.',
      phrases: [
        'Продлеваем домен и хостинг, устраняем сбои и проверяем форму заявки.',
        'Один приоритет месяца',
        'Для действующего сайта достаточно согласовать сопровождение.',
        'Пример ежемесячного отчёта',
        'Новую функциональность, рекламу и платные размещения оценим отдельно.',
        'Какой сайт взять на сопровождение?',
        'Ссылка на сайт или описание задачи',
        'Условный пример',
        'itemtype="https://schema.org/UnitPriceSpecification"',
        'itemprop="minPrice" content="9900"',
        'itemprop="priceCurrency" content="RUB"',
        'itemprop="unitCode" content="MON"',
      ],
    },
  };
  for (const [service, spec] of Object.entries(services)) {
    const path = '/' + service;
    const result = await get(path);
    assert.equal(result.status, 200);
    assert.equal(result.headers.get('x-robots-tag'), 'noindex, nofollow');
    assert.equal(result.headers.get('referrer-policy'), 'no-referrer');
    assert.match(result.headers.get('content-security-policy'), /form-action 'none'/);
    assert.doesNotMatch(result.headers.get('content-security-policy'), /unsafe-|yandex|webvisor/);
    const html = await result.text();
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.equal(
      html
        .match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]
        .replace(/<[^>]+>/g, '')
        .trim()
        .replace(/\s+/g, ' '),
      spec.h1
    );
    assert.deepEqual(
      [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map((m) => m[1]),
      spec.sections
    );
    assert.ok(html.match(/<meta name="description" content="([^"]+)"/)[1].includes(spec.price));
    assert.equal((html.match(/itemtype="https:\/\/schema.org\/Service"/g) || []).length, 1);
    assert.equal((html.match(/data-cta="hero"/g) || []).length, 1);
    assert.equal((html.match(/id="detail-\d"/g) || []).length, service === 'marketplace' ? 3 : 5);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, path + ' duplicate ID');
    assert.equal((html.match(/\srequired\b/g) || []).length, 1);
    for (const id of spec.anchors) assert.ok(html.includes('id="' + id + '"'), path + '#' + id);
    for (const sibling of Object.keys(services).filter((k) => k !== service))
      assert.ok(html.split('<footer>')[1].includes('href="/' + sibling + '"'));
    for (const phrase of [
      '<html lang="ru"',
      '<title>' + spec.title + ' | ИИ-КОТ</title>',
      'href="https://talyutin.ru' + path + '"',
      'property="og:url" content="https://talyutin.ru' + path + '"',
      'href="/#services">Все услуги',
      'src="/ai-code-matrix/cat.svg"',
      'href="/ai-code-matrix/mark.svg"',
      'id="matrix-theme-toggle"',
      'https://t.me/evieer',
      'Написать @evieer',
      service === 'marketplace' ? 'Проверить текст' : 'Подготовить сообщение',
      'Без кода, паролей и данных клиентов.',
      'href="/studio/landing.css"',
      'src="/studio/request.js"',
      'href="#' +
        spec.sections.at(-1) +
        '" data-cta="hero"' +
        (service === 'marketplace' ? ' data-request-intent="review"' : '') +
        '>' +
        spec.cta,
      ...spec.phrases,
    ])
      assert.ok(html.includes(phrase), path + ' ' + phrase);
    if (service === 'php2shell') {
      assert.match(html, /Услугу оказывает Роман Талютин/);
      assert.match(html, /mailto:R\.talyutin@gmail\.com/);
      assert.doesNotMatch(html, /ИП Еремин/);
      assert.match(html, /itemprop="minPrice" content="5000"/);
    } else {
      assert.match(html, /ИП Еремин Илья Алексеевич/);
      assert.match(html, /760418313060.*319762700001572/);
      assert.match(html, /mailto:r\.talyutin@gmail\.com/);
      assert.doesNotMatch(html, /id="email-request"/);
    }
    if (service === 'direct') {
      assert.match(html, /itemprop="price" content="19900"/);
      assert.match(html, /Запустим страницу на вашем домене и передадим вам доступы/);
      assert.match(html, /Подключаем по желанию\. Домен и хостинг включены\./);
      assert.match(html, /Техподдержка, работы по SEO и GEO с ежемесячным отчётом/);
      assert.match(html, /Если нужен только запуск, домен и хостинг вы оплачиваете сами/);
      assert.match(html, /Реклама и платные размещения — отдельно/);
    }
    assert.doesNotMatch(html, /Домен, хостинг, реклама и платные размещения оплачиваются отдельно/);
    if (service !== 'support') {
      assert.match(
        html.split('</main>')[0],
        /class="support-link" href="\/support"><span>Сопровождение сайта <strong>от 9 900 ₽\/мес\.<\/strong>/
      );
    } else {
      assert.doesNotMatch(html, /href="\/support"|19 900 ₽|5 000 ₽/);
      assert.match(html, /<strong>от 9 900 ₽<\/strong> <span>в месяц<\/span>/);
    }
    assert.doesNotMatch(
      html,
      /\{\{|schema\.org\/(?:Product|Review)|data-slide=|\/ai-code\/(?:events\.js|styles\.css)|Собрать из кода|Заявка отправлена|<script(?![^>]+\bsrc=)|\son\w+=|\sstyle=/i
    );
    const head = await get(path, 'HEAD');
    assert.equal(head.status, 200);
    assert.equal(await head.text(), '');
    assert.equal((await get(path, 'POST')).status, 405);
    assert.equal(calls, 0);
  }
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
          const permanent = from.startsWith('/index.html') && !from.includes('work=');
          assert.equal(response.status, permanent ? 308 : 302, method + ' ' + from);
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
        '/support',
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
    '/studio/landing.css',
    '/studio/market.css',
    '/studio/market.js',
    '/studio/shelves.js',
    ...['viewer', 'renderer', 'model', 'mesh', 'props', 'rooms', 'shaders'].map(
      (name) => '/studio/shelves/' + name + '.js'
    ),
    '/studio/navigation.js',
    '/studio/model.js',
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
  for (const [path, name] of [
    ['/', 'home'],
    ['/direct', 'social'],
    ['/marketplace', 'marketplace'],
    ['/ai-code', 'ai-code'],
    ['/php2shell', 'php2shell'],
    ['/support', 'support'],
  ]) {
    const page = await (await get(path)).text();
    const card = '/studio/' + name + '-preview.png';
    assert.ok(page.includes('property="og:image" content="https://talyutin.ru' + card + '"'));
    assert.match(page, /property="og:image:alt" content="[^"]+"/);
    const image = await get(card);
    assert.equal(image.status, 200);
    const bytes = Buffer.from(await image.arrayBuffer());
    assert.equal(bytes.toString('ascii', 1, 4), 'PNG');
    assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [1200, 630]);
  }
});

test('Yaroslavl display links redirect to the atlas without aliasing its assets', async (t) => {
  const get = await serve(t, {}, {});
  for (const endpoint of ['/Yaroslavl', '/Yaroslavl/', '/Yaroslavl/index.html']) {
    for (const method of ['GET', 'HEAD']) {
      const r = await get(endpoint + '?from=map&v=1', method);
      assert.equal(r.status, 308);
      assert.equal(r.headers.get('location'), '/yaroslavl?from=map&v=1');
      if (method === 'HEAD') assert.equal(await r.text(), '');
    }
  }
  assert.equal((await get('/Yaroslavl', 'POST')).status, 405);
  for (const path of ['/Yaroslavlx', '/Yaroslavl/2026.webp', '/Yaroslavl/manifest.json']) {
    assert.equal((await get(path)).status, 404, path);
  }
});

test('Yaroslavl has its own allowlist, handles HEAD and never touches the portfolio', async (t) => {
  let calls = 0;
  const unexpected = () => {
    calls++;
    throw Error('portfolio unavailable');
  };
  const get = await serve(
    t,
    { AI_CODE_METRIKA_ID: '7855345' },
    { publicWorks: unexpected, publicContacts: unexpected }
  );
  const page = await get('/yaroslavl');
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-security-policy'), /script-src 'self'/);
  assert.doesNotMatch(page.headers.get('content-security-policy'), /unsafe-|yandex/);
  const html = await page.text();
  assert.match(html, /Ярославль, 1010–2026/);
  assert.doesNotMatch(html, /mc\.yandex|metrika\.js|<script>(?!<)/);
  assert.match(html, /href="https:\/\/talyutin\.ru\/yaroslavl"/);
  for (const path of ['/yaroslavl/', '/yaroslavl/index.html']) {
    const r = await get(path + '?from=map');
    assert.equal(r.status, 308);
    assert.equal(r.headers.get('location'), '/yaroslavl?from=map');
  }
  for (const path of [
    '/yaroslavl/manifest.json',
    '/yaroslavl/visibility.bin',
    '/yaroslavl/atlas.css',
    '/pereslavl/pick-0.bin',
    '/pereslavl/mesh-elijah.bin',
    '/yaroslavl/2027.webp',
    '/yaroslavl/1907.webp',
    '/yaroslavl/1911.webp',
    '/yaroslavl/pick-0.bin',
    '/yaroslavl/detail-3-0-0.bin',
    '/yaroslavl/detail-6-0-0.bin',
    '/yaroslavl/%2e%2e%2fserver.mjs',
    '/yaroslavl/centre.json.gz/',
    '/yaroslavl/__proto__',
    '/yaroslavlx',
  ]) {
    assert.equal((await get(path)).status, 404, path);
  }
  assert.equal((await get('/yaroslavl', 'POST')).status, 405);
  for (const [path, type] of [
    ['', 'text/html'],
    ['/style.css', 'text/css'],
    ['/atlas.js', 'text/javascript'],
    ['/mesh-elijah.bin', 'application/gzip'],
    ['/mesh-veles.bin', 'application/gzip'],
    ['/city3d-forms.bin', 'application/gzip'],
    ['/city3d-layout.bin', 'application/gzip'],
    ['/landmarks.webp', 'image/webp'],
    ['/city-uglich-bridge.webp', 'image/webp'],
    ['/city-volkov-1882.webp', 'image/webp'],
    ['/city3d-cover-1885.webp', 'image/webp'],
    ['/centre.json.gz', 'application/gzip'],
    ['/city3d-cover-1918.webp', 'image/webp'],
  ]) {
    const head = await get('/yaroslavl' + path, 'HEAD');
    assert.equal(head.status, 200, path);
    assert.ok(head.headers.get('content-type').startsWith(type), path);
    assert.equal((await head.arrayBuffer()).byteLength, 0);
    const tag = head.headers.get('etag');
    assert.match(tag, /^W\/"[a-f0-9]{64}"$/);
    assert.equal((await get('/yaroslavl' + path, 'GET', { 'If-None-Match': tag })).status, 304);
    if (path) {
      const current = await get('/yaroslavl' + path + '?v=' + tag.slice(3, 19), 'HEAD');
      assert.equal(current.status, 200);
      assert.match(current.headers.get('cache-control'), /immutable/);
      const mismatch = await get('/yaroslavl' + path + '?v=0000000000000000', 'HEAD');
      assert.equal(mismatch.status, 410);
      assert.equal(mismatch.headers.get('cache-control'), 'no-store');
    }
    if (type === 'application/gzip') assert.equal(head.headers.get('content-encoding'), null);
  }
  const old = await get('/pereslavl/2026.webp', 'HEAD');
  const current = await get('/yaroslavl/2026.webp', 'HEAD');
  assert.equal(old.status, 200);
  assert.equal(current.status, 404);
  assert.equal(calls, 0);
});

test('the atlas release has one verified frame per date and matching object data', async () => {
  const dir = new URL('../public/pereslavl/', import.meta.url);
  const read = (file) => readFile(new URL(file, dir));
  const { files, source } = JSON.parse(await read('manifest.json'));
  assert.match(source, /^[a-f0-9]{64}$/);
  const years = Array.from({ length: 180 }, (_, i) => Math.min(1132 + i * 5, 2026));
  const names = [
    'index.html',
    'atlas.js',
    'atlas.css',
    'profiles.bin',
    'visibility.bin',
    ...years.map((year) => year + '.webp'),
  ];
  assert.deepEqual((await readdir(dir)).sort(), [...names, 'manifest.json'].sort());
  assert.deepEqual(Object.keys(files).sort(), names.sort());
  for (const name of names) {
    const bytes = await read(name);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), files[name], name);
  }
  const html = (await read('index.html')).toString();
  const entries = JSON.parse(html.match(/<script id="data" type="application\/json">(.*?)<\/script>/s)[1]);
  assert.deepEqual(
    entries.map(({ year }) => year),
    years
  );
  const profiles = JSON.parse(gunzipSync(await read('profiles.bin')));
  // The renderer samples the first movie frame in each labeled year, up to 0.434 years later.
  assert.equal(profiles.calendar.length, years.length);
  for (const [i, year] of years.entries()) {
    const delta = profiles.calendar[i] - year;
    assert.ok(delta >= 0 && delta < 0.434, 'Frame time for ' + year);
  }
  assert.equal(Object.keys(profiles.objects).length, 92474);
});

test('the atlas serves only the public release without calls to the portfolio', async (t) => {
  let calls = 0;
  const offline = () => {
    calls++;
    throw Error('unavailable');
  };
  const get = await serve(
    t,
    { AI_CODE_METRIKA_ID: '12345' },
    { publicWorks: offline, publicContacts: offline }
  );
  const result = await get('/pereslavl');
  assert.equal(result.status, 200);
  assert.match(result.headers.get('content-type'), /text\/html/);
  assert.equal(result.headers.get('content-encoding'), 'gzip');
  const csp = result.headers.get('content-security-policy');
  assert.match(csp, /default-src 'none'/);
  assert.match(csp, /script-src 'self'/);
  assert.doesNotMatch(csp, /unsafe-|yandex/);
  const html = await result.text();
  assert.match(html, /Переславль-Залесский · Атлас 1132–2026/);
  assert.doesNotMatch(html, /application\/octet-stream|unsafe-inline|метрика|без сети/i);
  assert.ok(html.length < 150000);
  for (const suffix of ['/', '/index.html']) {
    const r = await get('/pereslavl' + suffix + '?from=map');
    assert.equal(r.status, 308);
    assert.equal(r.headers.get('location'), '/pereslavl?from=map');
  }
  for (const path of ['manifest.json', '2027.webp', 'atlas.js.map', '%2e%2e%2fserver.mjs', 'profiles.bin/']) {
    assert.equal((await get('/pereslavl/' + path)).status, 404, path);
  }
  assert.equal((await get('/pereslavl', 'POST')).status, 405);
  const head = await get('/pereslavl', 'HEAD');
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  const photo = await get('/pereslavl/2026.webp');
  assert.equal(photo.headers.get('content-type'), 'image/webp');
  const bytes = Buffer.from(await photo.arrayBuffer());
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  const etag = photo.headers.get('etag');
  assert.ok(etag);
  const cached = await get('/pereslavl/2026.webp', 'GET', { 'If-None-Match': etag });
  assert.equal(cached.status, 304);
  assert.equal(await cached.text(), '');
  assert.equal(calls, 0);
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
        '/direct',
        '/marketplace',
        '/cat-modeler',
        '/ai-code',
        '/ai-code-matrix',
        '/pereslavl',
        '/yaroslavl',
        '/yaroslavl/updates',
        '/yaroslavl/orders',
        '/yaroslavl-walk',
        '/php2shell',
        '/support',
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
    for (const path of ['/', '/marketplace', '/direct', '/ai-code', '/php2shell', '/support']) {
      const result = await get(path);
      const csp = result.headers.get('content-security-policy');
      const html = await result.text();
      assert.doesNotMatch(csp, /unsafe-|webvisor|yastatic|yandex/);
      assert.ok(csp.includes(id === '12345' ? "frame-src 'self'" : "frame-src 'none'"));
      assert.equal(html.match(/data-metrika-id="([^"]*)"/)?.[1], id === '12345' ? id : '');
      assert.doesNotMatch(html, /mc\.yandex|\/ai-code\/events\.js/);
    }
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

test('all five services and studies have plain HTML links, independent of the portfolio API', async (t) => {
  const get = await serve(t);
  const html = await (await get('/')).text();
  const rate = 'Запуск одного товара — 19 900 ₽. Развитие по желанию — от 9 900 ₽/мес.';
  assert.equal(html.split(rate).length - 1, 2);
  assert.match(html, /data-open="marketplace" href="\/marketplace">Как это работает/);
  assert.match(html, /href="\/marketplace#examples">Пример с полкой/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/data-slide=/g) || []).length, 5);
  for (const key of ['marketplace', 'direct', 'ai-code', 'php2shell', 'support']) {
    assert.ok(html.includes('data-slide="' + key + '"'));
    assert.ok(html.includes('data-pick="' + key + '"'));
    assert.ok(html.includes('href="/' + key + '" class="entry"'));
  }
  assert.match(html, /aria-label="5 из 5"/);
  assert.match(html, /href="\/support#report">Пример отчёта/);
  assert.match(html, /<strong>от 9 900 ₽\/мес\.<\/strong>/);
  for (const study of ['yaroslavl', 'pereslavl', 'simworld', 'cat-modeler'])
    assert.ok(html.includes('href="/' + study + '"'));
  for (const service of ['/marketplace', '/direct', '/support']) {
    for (const suffix of ['/', '/index.html']) {
      const moved = await get(service + suffix + '?test=a%20b');
      assert.equal(moved.status, 308);
      assert.equal(moved.headers.get('location'), service + '?test=a%20b');
    }
    const body = await (await get(service)).text();
    assert.doesNotMatch(body, /\{\{|\son\w+=|\sstyle=/i);
  }
});

test('production sitemap and robots expose only the studio and research on the canonical domain', async (t) => {
  const server = createServer(
    createHandler(
      { publicWorks: () => [], publicContacts: () => [] },
      { NODE_ENV: 'production', ALLOW_INDEXING: '0', STUDIO_INDEXING: '1' }
    )
  );
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const get = (path, host = 'talyutin.ru', forwarded) =>
    new Promise((resolve, reject) => {
      httpGet(
        {
          hostname: '127.0.0.1',
          port: server.address().port,
          path,
          headers: { host, ...(forwarded ? { 'x-forwarded-host': forwarded } : {}) },
        },
        (res) => {
          let text = '';
          res.setEncoding('utf8');
          res.on('data', (chunk) => {
            text += chunk;
          });
          res.on('end', () =>
            resolve({
              status: res.statusCode,
              location: res.headers.location,
              robots: res.headers['x-robots-tag'],
              text,
            })
          );
        }
      ).on('error', reject);
    });
  const expected = [
    '/',
    '/marketplace',
    '/direct',
    '/ai-code',
    '/php2shell',
    '/support',
    '/pereslavl',
    '/yaroslavl',
    '/yaroslavl/updates',
    '/yaroslavl/orders',
    '/yaroslavl-walk',
    '/simworld',
    '/cat-modeler',
  ];
  assert.match(await readFile(new URL('../Dockerfile', import.meta.url), 'utf8'), /\bSTUDIO_INDEXING=1\b/);
  assert.equal((await get('/marketplace', 'proxy.internal:4173', 'talyutin.ru')).robots, undefined);
  assert.equal((await get('/yaroslavl', 'proxy.internal:4173', 'talyutin.ru:443')).robots, undefined);
  assert.equal((await get('/portfolio', 'proxy.internal:4173', 'talyutin.ru')).robots, 'noindex, nofollow');
  assert.equal(
    (await get('/marketplace', 'proxy.internal:4173', 'talyutin.ru.example.com')).robots,
    'noindex, nofollow'
  );
  assert.equal(
    (await get('/robots.txt', 'proxy.internal:4173', 'preview.talyutin.ru')).text,
    'User-agent: *\nDisallow: /\n'
  );
  const stop = await serve(t, { STUDIO_INDEXING: '0', ALLOW_INDEXING: '1' });
  assert.equal((await stop('/marketplace')).headers.get('x-robots-tag'), 'noindex, nofollow');
  const map = await get('/sitemap.xml');
  const robots = await get('/robots.txt');
  assert.equal(map.robots, undefined);
  assert.equal(robots.robots, undefined);
  assert.deepEqual(
    Array.from(map.text.matchAll(/<loc>https:\/\/talyutin\.ru([^<]+)<\/loc>/g), (m) => m[1]).sort(),
    [...expected].sort()
  );
  const query = '?utm_source=search&utm_campaign=a%20b&x=%2F%26';
  for (const path of expected) {
    for (const suffix of path === '/' ? ['index.html'] : ['/', '/index.html']) {
      const alias = path + suffix;
      const moved = await get(alias + query);
      assert.equal(moved.status, 308, alias);
      assert.equal(moved.location, path + query, alias);
      assert.equal(moved.robots, undefined, alias);
    }
    assert.ok(robots.text.includes('Allow: ' + path + '?\n'));
    const tagged = await get(path + query);
    assert.equal(tagged.status, 200);
    assert.ok(tagged.text.includes('rel="canonical" href="https://talyutin.ru' + path + '"'));
    const mirror = await get(path + query, 'www.talyutin.ru');
    assert.equal(mirror.status, 308);
    assert.equal(mirror.location, 'https://talyutin.ru' + path + query);
  }
  for (const path of ['/index.html', '/support/', '/direct/index.html', '/marketplace/', '/Yaroslavl']) {
    assert.ok(robots.text.includes('Allow: ' + path + '$\n'), path);
  }
  assert.equal((await get('/AI-CODE/index.html' + query)).location, '/ai-code' + query);
  assert.equal(
    (await get('/support/' + query, 'www.talyutin.ru')).location,
    'https://talyutin.ru/support' + query
  );
  assert.equal(
    (await get('/support', 'proxy.internal', 'www.talyutin.ru')).location,
    'https://talyutin.ru/support'
  );
  assert.equal((await get('/support', 'www.talyutin.ru.example.org')).location, undefined);
  assert.equal((await get('/support', 'talyutin.ru', 'www.talyutin.ru')).location, undefined);
  assert.equal((await get('/?work=x')).robots, 'noindex, nofollow');
  assert.ok(robots.text.includes('Sitemap: https://talyutin.ru/sitemap.xml'));
  for (const url of expected) {
    const result = await get(url);
    assert.equal(result.status, 200, url);
    assert.equal(result.robots, undefined, url);
    assert.ok(robots.text.includes('Allow: ' + url + '$\n'), url);
    assert.ok(result.text.includes('rel="canonical" href="https://talyutin.ru' + url + '"'), url);
    assert.doesNotMatch(result.text, /name="robots"[^>]*noindex/i);
    assert.equal((await get(url, 'preview.talyutin.ru')).robots, 'noindex, nofollow');
  }
  assert.equal((await get('/robots.txt', 'preview.talyutin.ru')).text, 'User-agent: *\nDisallow: /\n');
  for (const url of [
    '/portfolio',
    '/tochki/',
    '/tool.html',
    '/healthz',
    '/ai-code-matrix',
    '/studio/counter.html',
    '/api/works',
    '/missing',
  ]) {
    assert.equal((await get(url)).robots, 'noindex, nofollow', url);
  }
});
