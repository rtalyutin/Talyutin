/* global release */

(function () {
  'use strict';
  const C = 'yaroslavl',
    W = C + '-walk';
  const { pins, paint, texture, volumes, versions, district } = release;
  let cancelled = false,
    activeRequest;
  const $ = (id) => document.getElementById(id),
    names = ['Оба режима', 'Карта', 'Прогулка'],
    state = { device: [], net: [] };
  let started = {},
    busy = false;
  const bytes = (s) => Uint8Array.from(atob(s), (x) => x.charCodeAt(0));
  const hex = (a) => Array.from(new Uint8Array(a), (v) => ('0' + v.toString(16)).slice(-2)).join('');
  const sha = async (a) => hex(await crypto.subtle.digest('SHA-256', a));
  const group = (k) => (k === C ? 1 : 2);
  function add(list, scope, status, code, title, detail) {
    state[list].push({ scope, status, code, title, detail });
    render();
  }

  // Accept only the documented fields. Neither a fragment nor an asset in it
  // can select a network destination. The built-in release list drives all GETs.
  function readIncident() {
    const raw = location.hash.slice(1);
    if (raw === C || raw === W) return { route: raw };
    try {
      if (!raw || raw.length > 1500) return;
      const data = JSON.parse(decodeURIComponent(raw));
      if (![C, W].includes(data.route)) return;
      const event = { route: data.route };
      for (const key of ['build', 'expectedVersion'])
        if (typeof data[key] === 'string' && /^[a-f0-9]{16}$/.test(data[key])) event[key] = data[key];
      if (
        [
          'script',
          'capabilities',
          'manifest',
          'fetch',
          'integrity',
          'unpack',
          'image',
          'gpu',
          'firstFrame',
          'ready',
        ].includes(data.phase)
      )
        event.phase = data.phase;
      if (versions.includes(data.code)) event.code = data.code;
      if (
        typeof data.asset === 'string' &&
        (data.asset === district.name || release.assets[data.route].includes(data.asset))
      )
        event.asset = data.asset;
      for (const key of ['status', 'elapsedMs', 'bytes', 'year'])
        if (Number.isSafeInteger(data[key]) && data[key] >= 0 && data[key] <= 1e9) event[key] = data[key];
      for (const key of ['firstFrame', 'restored'])
        if (typeof data[key] === 'boolean') event[key] = data[key];
      return event;
    } catch {
      return undefined;
    }
  }
  const incident = readIncident();
  if (incident) {
    $('route').selectedIndex = group(incident.route);
    if (incident.code) {
      $('incident').hidden = false;
      $('incident').textContent =
        'При открытии · ' +
        names[group(incident.route)] +
        ' · ' +
        incident.code +
        (incident.asset ? ' · ' + incident.asset : '') +
        '. Этот сбой сохранён в отчёте.';
    }
  }
  function targets() {
    const choice = $('route').selectedIndex;
    return [C, W].filter((k) => !choice || choice === group(k));
  }
  function policy() {
    const routes = targets();
    const mb = routes.reduce((sum, k) => sum + volumes[k], routes.includes(W) ? 0 : district.bytes);
    $('policy').textContent =
      'Проверка браузера работает без загрузки сцены. По кнопке «Проверить файлы сайта» загрузится около ' +
      Math.ceil(mb / 1e6) +
      ' МБ. Отчёт остаётся здесь.';
  }
  function render() {
    policy();

    const all = state.device.concat(state.net),
      sel = $('route').selectedIndex;
    const labels = { ok: 'Готово', bad: 'Сбой', warn: 'Внимание', dim: 'Пропуск' };
    $('rows').textContent = '';
    const ua = navigator.userAgent.match(/(EdgA?|OPR|Firefox|FxiOS|CriOS|Chrome|Version)\/(\d+)/g) || [];
    let lines = [
      'Атлас · повторная проверка',
      'Браузер · ' +
        (ua.slice(-1)[0] || 'браузер не определён') +
        (/; wv\)/.test(navigator.userAgent) ? ' · WebView' : ''),
      $('route').value + ' / ' + $('sym').value,
      $('via').value,
    ];
    if (incident) lines.push('При открытии · ' + JSON.stringify(incident));
    for (const part of ['device', 'net']) {
      lines.push((part === 'device' ? 'Браузер' : 'Ресурсы') + ' · ' + (started[part] || 'не проверялись'));
      for (const r of state[part]) {
        let row = document.createElement('div'),
          tag = document.createElement('span'),
          box = document.createElement('div'),
          t = document.createElement('b'),
          d = document.createElement('small');
        row.className = 'row';
        tag.className = 'tag ' + r.status;
        tag.textContent = labels[r.status];
        t.textContent = r.title;
        d.textContent = r.detail;
        box.append(t, d);
        row.append(tag, box);
        $('rows').append(row);
        lines.push([r.status.toUpperCase(), names[r.scope], r.code, r.title, r.detail].join(' · '));
      }
    }
    const msg = [1, 2]
      .filter((i) => !sel || sel === i)
      .map((i) => {
        const a = all.filter((r) => !r.scope || r.scope === i);
        const fails = a.filter((r) => r.status === 'bad');
        const dev = state.device.some((r) => r.scope === i);
        return (
          names[i] +
          ' — ' +
          (fails.length
            ? 'сбой проверки (' + fails.map((r) => r.code).join(', ') + ')'
            : a.some((r) => r.status === 'warn' || r.status === 'dim')
              ? 'есть ограничения проверки'
              : !dev
                ? 'браузер ещё не проверен'
                : 'базовые тесты пройдены')
        );
      });
    $('summary').textContent = busy ? '' : msg.join('. ') + '.';
    $('out').value = lines.join('\n');
    $('copymsg').textContent = '';
  }
  function must(value, code) {
    if (!value) throw Error(code);
  }
  function deadline(p, ms) {
    let timer;
    return Promise.race([
      p,
      new Promise((_, no) => (timer = setTimeout(() => no(Error('TIMEOUT')), ms))),
    ]).finally(() => clearTimeout(timer));
  }
  async function check(scope, code, title, fn, tip) {
    try {
      let info = await deadline(Promise.resolve().then(fn), 6000);
      add('device', scope, 'ok', code, title, info);
    } catch (e) {
      add('device', scope, 'bad', code, title, (e.message === 'TIMEOUT' ? 'Тест не завершился. ' : '') + tip);
    }
  }
  function graphics(i) {
    const map = i === 1,
      need = map ? Math.max(...paint) : texture,
      canvas = document.createElement('canvas');
    canvas.width = canvas.height = 4;
    let gl;
    try {
      gl = canvas.getContext(
        'webgl2',
        map
          ? { alpha: false, antialias: true, preserveDrawingBuffer: false }
          : {
              alpha: false,
              antialias: false,
              depth: true,
              stencil: false,
              powerPreference: matchMedia('(pointer:coarse)').matches ? 'low-power' : 'high-performance',
              preserveDrawingBuffer: false,
              premultipliedAlpha: false,
            }
      );
      if (!gl || gl.isContextLost())
        return add(
          'device',
          i,
          'bad',
          'WEBGL2',
          names[i] + ' · WebGL 2',
          'Контекст недоступен. Откройте в полном браузере, проверьте аппаратное ускорение.'
        );
      const n = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      gl.clearColor(0, 1, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const pixel = new Uint8Array(4);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      must(pixel[1] === 255 && gl.getError() === gl.NO_ERROR && !gl.isContextLost(), 'PIXEL');
      add(
        'device',
        i,
        'ok',
        'WEBGL2',
        names[i] + ' · WebGL 2',
        'Контекст создан, контрольный пиксель прочитан.'
      );
      add(
        'device',
        i,
        n >= need ? 'ok' : 'bad',
        'TEXTURE',
        names[i] + ' · текстуры',
        'Лимит ' +
          n +
          ' пикс. Требуется ' +
          (map ? paint.join(' × ') : texture + ' × ' + texture) +
          '.' +
          (n < need ? ' Попробуйте другое устройство.' : '')
      );
    } catch (e) {
      add(
        'device',
        i,
        'bad',
        'GL_TEST',
        names[i] + ' · графика',
        'Не прошёл тест WebGL 2. Перезапустите браузер и повторите.'
      );
    } finally {
      if (gl)
        try {
          const ext = gl.getExtension('WEBGL_lose_context');
          if (ext) ext.loseContext();
        } catch (e) {}
    }
  }
  async function device() {
    graphics(1);
    graphics(2);

    add(
      'device',
      0,
      window.isSecureContext ? 'ok' : 'bad',
      'CONTEXT',
      'Защищённое окно',
      window.isSecureContext ? 'Доступно в этом окне.' : 'Для проверки откройте страницу через HTTPS.'
    );
    await check(
      0,
      'SHA256',
      'Web Crypto',
      async () => {
        must(
          (await sha(new Uint8Array([97, 98, 99]))) ===
            'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
          'SHA'
        );
        return 'Контрольный SHA-256 совпал.';
      },
      'SHA-256 недоступен здесь. Откройте сайт через HTTPS в обновлённом браузере.'
    );
    await check(
      0,
      'GZIP',
      'Распаковка gzip',
      async () => {
        let stream = new Blob([bytes('H4sIAAAAAAACA0tMSgYAwkEkNQMAAAA=')])
          .stream()
          .pipeThrough(new DecompressionStream('gzip'));
        must((await new Response(stream).text()) === 'abc', 'GZIP');
        return 'DecompressionStream вернул ожидаемый текст.';
      },
      'Браузер не распаковал тестовый файл. Обновите его или смените браузер.'
    );
    const webp = new Blob([bytes('UklGRhwAAABXRUJQVlA4TA8AAAAvAQAAAAcQ/Y/+ByKi/wEA')], {
      type: 'image/webp',
    });
    for (const i of [1, 2])
      await check(
        i,
        'WEBP',
        names[i] + ' · WebP',
        async () => {
          const b = await (i === 1
            ? createImageBitmap(webp)
            : createImageBitmap(webp, {
                colorSpaceConversion: 'none',
                premultiplyAlpha: 'none',
                imageOrientation: 'none',
              }));
          try {
            must(b.width === 2 && b.height === 1, 'SIZE');
            return 'createImageBitmap декодировал 2 × 1.';
          } finally {
            b.close();
          }
        },
        'Ошибка чтения текстуры. Попробуйте свежий браузер.'
      );
    await check(
      0,
      'BASE',
      'Загрузка данных',
      () => {
        let a = new AbortController();
        a.signal.throwIfAborted();
        must(
          window.fetch &&
            window.TextDecoder &&
            Object.hasOwn({ a: 1 }, 'a') &&
            new Response('x').body.getReader,
          'API'
        );
        return 'Потоки, fetch, Object.hasOwn и throwIfAborted доступны.';
      },
      'Не хватает функций загрузчика. Обновите браузер.'
    );
    await check(
      2,
      'SIGNALS',
      'Прогулка · загрузка эпохи',
      () => {
        let a = new AbortController(),
          s = AbortSignal.any([a.signal]);
        a.abort();
        must(s.aborted, 'ANY');
        return 'AbortSignal.any передал отмену.';
      },
      'AbortSignal.any недоступен. Откройте прогулку в обновлённом браузере.'
    );
    if (!window.AbortSignal || !window.AbortSignal.timeout)
      add(
        'device',
        2,
        'warn',
        'YEAR_TIMEOUT',
        'Смена года',
        'Нет AbortSignal.timeout. Возможен сбой при переходе в другую эпоху.'
      );
  }
  async function readLimited(stream, max) {
    if (!stream) throw Error('BODY');
    const r = stream.getReader(),
      blocks = [];
    let total = 0;
    try {
      for (;;) {
        let x = await r.read();
        if (x.done) break;
        total += x.value.length;
        must(total <= max, 'SIZE');
        blocks.push(x.value);
      }
    } finally {
      try {
        await r.cancel();
      } catch (e) {}
    }
    const out = new Uint8Array(total);
    let pos = 0;
    for (const b of blocks) {
      out.set(b, pos);
      pos += b.length;
    }
    return out;
  }
  async function get(k, n) {
    const ctl = new AbortController(),
      timer = setTimeout(() => ctl.abort(), 30000);
    activeRequest = ctl;
    const hash = pins[k][n],
      url = '/' + k + (n ? '/' + n + '?v=' + hash.slice(0, 16) : '');
    try {
      const r = await fetch(url, {
        cache: 'no-store',
        credentials: 'omit',
        redirect: 'error',
        signal: ctl.signal,
      });
      must(r.status === 200, 'HTTP_' + r.status);
      const type = (r.headers.get('content-type') || '').split(';')[0].trim();
      const gz = /\.(bin|gz)$/.test(n);
      if (gz) must(!r.headers.get('content-encoding'), 'ENCODING');
      const mime = {
        js: ['text/javascript', 'application/javascript'],
        css: ['text/css'],
        webp: ['image/webp'],
        json: ['application/json'],
        ttf: ['font/ttf'],
        bin: ['application/gzip'],
        gz: ['application/gzip'],
        '': ['text/html'],
      };
      must(mime[n.split('.').pop()].includes(type), 'MIME');
      const b = await readLimited(r.body, n ? 8388608 : 1048576);
      if (n) {
        must(window.crypto && crypto.subtle, 'NO_SHA');
        must((await sha(b)) === hash, 'HASH');
        if (gz) {
          must(b[0] === 31 && b[1] === 139, 'MAGIC');
          must(window.DecompressionStream, 'NO_GZIP');
          try {
            let raw = await readLimited(
              new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip')),
              k === C ? 20971520 : 41943040
            );
            must(raw.length > 0, 'SIZE');
          } catch (e) {
            throw Error('GZIP');
          }
        }
        if (n.endsWith('.webp')) {
          try {
            const bitmap = await createImageBitmap(new Blob([b], { type }));
            bitmap.close();
          } catch (e) {
            throw Error('WEBP');
          }
        }
      }
      return b;
    } catch (e) {
      if (ctl.signal.aborted) throw Error('TIMEOUT');
      throw e;
    } finally {
      activeRequest = null;
      clearTimeout(timer);
    }
  }
  function decode(b) {
    return new TextDecoder('utf-8', { fatal: true }).decode(b);
  }
  async function full() {
    const info = {};
    let count = 0;
    const routes = targets();
    for (const k of routes) {
      const i = group(k),
        list = Object.keys(pins[k]);
      // Both pages share one object under the walk prefix. Verify its
      // descriptor on both pages, and its body just once per run.
      if (k === C && !routes.includes(W)) list.push(district.name);
      let n = '',
        read = 0;
      try {
        $('progress').textContent = 'Проверяем страницу · ' + names[i];
        const html = decode(await deadline(get(k, ''), 36000));
        for (const f of list.filter((x) => /\.(js|css)$/.test(x)))
          must(html.includes('/' + k + '/' + f + '?v=' + pins[k][f].slice(0, 16)), 'OTHER_BUILD');
        const descriptor = pins[W][district.name] + '.' + district.bytes;
        must(html.includes('name="strelka-1911" content="' + descriptor + '"'), 'OTHER_BUILD');
        let meta;
        if (k === C) {
          const match = html.match(/<script id="edition" type="application\/json">([\s\S]*?)<\/script>/);
          must(match, 'HTML');
          meta = JSON.parse(match[1]);
          for (const f of list.filter((x) => /\.(bin|webp)$/.test(x)))
            must(meta.assets[f] === pins[k][f], 'OTHER_BUILD');
        }
        for (n of list.sort((a, b) => (a === 'walk.json' ? -1 : b === 'walk.json' ? 1 : 0))) {
          $('progress').textContent = names[i] + ' · ' + (read + 1) + ' из ' + list.length + ' · ' + n;
          must(!cancelled, 'CANCEL');
          const b = await deadline(get(n === district.name ? W : k, n), 36000);
          must(!cancelled, 'CANCEL');
          if (n === district.name) must(b.byteLength === district.bytes, 'SIZE');
          if (n === 'walk.js') must(decode(b).includes(pins[k]['walk.json']), 'BUNDLE');
          if (n === 'walk.json') {
            meta = JSON.parse(decode(b));
            for (const f of list.filter(
              (x) => !['walk.js', 'walk.json', 'style.css', district.name].includes(x)
            ))
              must(meta.files[f].sha256 === pins[k][f], 'MANIFEST');
          }
          read++;
          count++;
        }
        info[k] = meta;
        add(
          'net',
          i,
          'ok',
          'FILES',
          names[i] + ' · ' + pins[k][k === C ? 'atlas.js' : 'walk.js'].slice(0, 8),
          read + ' файлов. HTTP 200, типы, SHA-256, распаковка и чтение WebP проверены.'
        );
      } catch (e) {
        if (cancelled) {
          add('net', i, 'dim', 'CANCEL', names[i], 'Проверка остановлена.');
          return;
        }
        const code =
          /^(HTTP_\d+|NO_SHA|NO_GZIP|HASH|MAGIC|GZIP|MIME|WEBP|OTHER_BUILD|HTML|BUNDLE|MANIFEST|BODY|SIZE|ENCODING|TIMEOUT)$/.test(
            e.message
          )
            ? e.message
            : 'FETCH_OR_PARSE';
        let tip =
          code === 'OTHER_BUILD'
            ? 'Обновите страницу диагностики. Её версии отличаются от страницы атласа.'
            : code === 'HTTP_410'
              ? 'Страница ссылается на отклонённую версию. Обновите её и повторите тест.'
              : code === 'TIMEOUT'
                ? 'Истёк лимит теста 30 с на запрос.'
                : code === 'FETCH_OR_PARSE'
                  ? 'Не удалось получить или прочитать ответ.'
                  : 'Проверьте код и имя файла в отчёте.';
        add(
          'net',
          i,
          ['HTTP_410', 'OTHER_BUILD', 'TIMEOUT', 'NO_SHA', 'NO_GZIP'].includes(code) ? 'warn' : 'bad',
          code,
          n || '/' + k,
          code + ' · проверено ' + read + ' из ' + list.length + '. ' + tip
        );
      }
    }
    if (routes.length === 1) return;
    if (info[C] && info[W]) {
      const a = info[C],
        b = info[W],
        ok =
          a.world === b.world &&
          a.catalogue === b.catalogue &&
          JSON.stringify(a.calendar) === JSON.stringify(b.years);
      add(
        'net',
        0,
        ok ? 'ok' : 'bad',
        'PAIR',
        'Карта и прогулка',
        ok
          ? 'Совпали мир, каталог и календарь. Всего файлов ' + count + '.'
          : 'Различаются мир, каталог или календарь.'
      );
    } else add('net', 0, 'dim', 'PAIR', 'Сверка выпусков', 'Для сравнения нужны оба комплекта.');
  }
  async function run(part) {
    if (busy) return;
    cancelled = false;
    $('cancel').hidden = part !== 'net';
    $('route').disabled = true;
    busy = true;
    $('go').disabled = $('net').disabled = true;
    $('export').hidden = true;
    $('results').hidden = false;
    started[part] = new Date().toISOString();
    state[part] = [];
    render();
    $('progress').textContent = 'Идёт проверка…';
    try {
      if (part === 'device') await device();
      else await full();
    } catch (e) {
      add(part, 0, 'warn', 'INCOMPLETE', 'Проверка прервана', 'Повторите в полном браузере.');
    } finally {
      $('cancel').hidden = true;
      $('route').disabled = false;
      busy = false;
      $('go').disabled = $('net').disabled = false;
      $('progress').textContent = '';
      $('export').hidden = false;
      render();
    }
  }
  $('go').onclick = () => run('device');
  $('net').onclick = () => run('net');
  $('route').onchange = $('sym').onchange = $('via').onchange = render;
  $('copy').onclick = async () => {
    const t = $('out');
    try {
      await navigator.clipboard.writeText(t.value);
      $('copymsg').textContent = 'Текст скопирован.';
    } catch (e) {
      t.focus();
      t.select();
      t.setSelectionRange(0, t.value.length);
      $('copymsg').textContent = 'Выделили текст. Выберите «Копировать» в меню браузера.';
    }
  };
  $('save').onclick = () => {
    let a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([$('out').value], { type: 'text/plain;charset=utf-8' }));
    a.download = 'atlas-check.txt';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 15000);
  };
  $('cancel').onclick = () => {
    cancelled = true;
    if (activeRequest) activeRequest.abort();
  };
  policy();
  $('start').hidden = true;
  $('go').disabled = $('net').disabled = false;
})();
