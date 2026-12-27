import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { startLocalStudio } from '../scripts/studio-fixture.mjs';

test('Sumrak is linked from research, serves only its public assets and never loads trackers', async (t) => {
  const server = await startLocalStudio({ SITE_WEBVISOR: '1', STUDIO_INDEXING: '1' });
  t.after(() => server.close());
  const base = server.origin + '/research/sumrak/';
  const section = (await (await fetch(server.origin)).text()).match(
    /<section id="research"[\s\S]*?<\/section>/
  )[0];
  assert.equal(section.split('href="/research/sumrak/"').length, 2);
  const page = await fetch(base);
  assert.equal(page.status, 200);
  assert.doesNotMatch(page.headers.get('content-security-policy'), /unsafe-|yandex/);
  const html = await page.text();
  assert.match(html, /Время Сумрака/);
  assert.doesNotMatch(html, /metrika|webvisor|watch\/\d+|47,15/);
  for (const alias of [base.slice(0, -1), base + 'index.html']) {
    const response = await fetch(alias + '?from=link', { redirect: 'manual' });
    assert.equal(response.status, 308);
    assert.equal(response.headers.get('location'), '/research/sumrak/?from=link');
  }
  const dir = new URL('../public/research/sumrak/', import.meta.url);
  for (const name of await readdir(dir)) {
    const response = await fetch(base + name);
    assert.equal(response.status, 200, name);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(new URL(name, dir)));
  }
  assert.equal((await fetch(base + 'vectors.json')).status, 404);
  assert.equal((await fetch(base, { method: 'POST' })).status, 405);
});
