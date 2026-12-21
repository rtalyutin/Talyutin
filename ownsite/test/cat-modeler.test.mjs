import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { HtmlValidate } from 'html-validate';
import { createHandler } from '../server.mjs';

async function open(t, env) {
  let reads = 0;
  const fail = () => {
    reads++;
    throw new Error('Backend is unavailable');
  };
  const server = createServer(createHandler({ publicWorks: fail, publicContacts: fail }, env));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    assert.equal(reads, 0);
  });
  const origin = 'http://127.0.0.1:' + server.address().port;
  return (path, options) => fetch(origin + path, { redirect: 'manual', ...options });
}

test('cat-modeler is a standalone page under both home configurations, even with no backend', async (t) => {
  for (const home of ['0', '1']) {
    const get = await open(t, { STUDIO_HOME: home, AI_CODE_METRIKA_ID: '12345', ALLOW_INDEXING: '1' });
    const response = await get('/cat-modeler');
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^text\/html; charset=utf-8/);
    const csp = response.headers.get('content-security-policy');
    assert.match(csp, /script-src 'self'/);
    assert.match(csp, /connect-src 'none'/);
    assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval|yandex/);
    const html = await response.text();
    const validation = await new HtmlValidate({ extends: ['html-validate:recommended'] }).validateString(
      html
    );
    assert.ok(validation.valid, JSON.stringify(validation.results.flatMap((r) => r.messages)));
    assert.match(html, /Лаборатория поведения/);
    assert.match(html, /src="\/cat-modeler\/app.js"/);
    assert.match(html, /href="\/cat-modeler\/styles.css"/);
    assert.doesNotMatch(html, /metrika|<iframe|\{\{\w+\}\}/i);
    const head = await get('/cat-modeler', { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(await head.text(), '');
    for (const path of ['/cat-modeler/', '/cat-modeler/index.html']) {
      const redirect = await get(path);
      assert.equal(redirect.status, 308);
      assert.equal(redirect.headers.get('location'), '/cat-modeler');
    }
    const zipped = await get('/cat-modeler', { headers: { 'accept-encoding': 'gzip' } });
    assert.equal(zipped.headers.get('content-encoding'), 'gzip');
    assert.equal(await zipped.text(), html);
    assert.equal((await get('/cat-modeler', { method: 'POST' })).status, 405);
    for (const path of [
      '/cat-modeler/missing',
      '/cat-modeler/build.mjs',
      '/cat-modeler/package.json',
      '/cat-modeler/%2e%2e%2fserver.mjs',
      '/work/iikot-lab.html',
    ]) {
      assert.equal((await get(path)).status, 404, path);
    }
  }
});

test('only the modeler client resources are served and the rendered page uses their current bytes', async (t) => {
  const get = await open(t, {});
  for (const file of [
    'app.js',
    'cat.js',
    'hunt.js',
    'scenes.js',
    'behavior.js',
    'session.js',
    'portrait.js',
    'styles.css',
  ]) {
    const response = await get('/cat-modeler/' + file, { headers: { 'accept-encoding': 'identity' } });
    assert.equal(response.status, 200, file);
    assert.match(
      response.headers.get('content-type'),
      file.endsWith('.js') ? /^text\/javascript/ : /^text\/css/
    );
    assert.equal(
      await response.text(),
      await readFile(new URL('../public/cat-modeler/' + file, import.meta.url), 'utf8')
    );
  }
});
