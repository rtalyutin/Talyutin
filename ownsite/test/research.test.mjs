import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createHandler } from '../server.mjs';

test('research navigation, local demonstrations and downloads use the strict site policy', async (t) => {
  const server = createServer(createHandler({}, { STUDIO_HOME: '1', SITE_WEBVISOR: '1' }));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const home = await (await fetch(origin)).text();
  const section = home.match(/<section id="research"[\s\S]*?<\/section>/)[0];
  const queue = new Set();
  for (const slug of ['veles', 'makosh', 'perun']) {
    const path = '/research/' + slug + '.html';
    assert.ok(section.includes('href="' + path + '"'));
    queue.add(path);
  }
  for (const path of queue) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    assert.doesNotMatch(response.headers.get('content-security-policy'), /unsafe-/);
    const body = Buffer.from(await response.arrayBuffer());
    assert.ok(body.length, path);
    if (path.endsWith('.zip')) assert.equal(body.subarray(0, 2).toString(), 'PK');
    if (!path.endsWith('.html')) continue;
    assert.match(response.headers.get('content-type'), /^text\/html/);
    const html = body.toString();
    assert.doesNotMatch(html, /<style\b|\sstyle=|<script(?! src=)|\son\w+=/i);
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const link = new URL(ref, origin + path);
      if (link.pathname.startsWith('/research/')) queue.add(link.pathname);
    }
  }
  for (const demo of ['valley', 'museum', 'compare', 'open']) {
    assert.ok(queue.has('/research/' + demo + '.html'));
  }
  assert.equal((await fetch(origin + '/research/unknown.txt')).status, 404);
});
