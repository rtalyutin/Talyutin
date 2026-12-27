import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { renderOrders } from '../scripts/studio-orders.mjs';
import { reconstructionKey } from '../yaroslavl-city/reconstruction.js';

const read = (file) => readFile(new URL('../' + file, import.meta.url));
const { releases } = JSON.parse(await read('yaroslavl-city/updates.json'));
const edition = JSON.parse(await read('yaroslavl-city/edition.json'));
const profiles = JSON.parse(gunzipSync(await read('public/yaroslavl/profiles.bin')));
const scene = { edition, profiles };
const registry = JSON.parse(await read('yaroslavl-city/orders.json'));

test('only the public HTML is rendered and both entry points have the same direct Telegram link', async () => {
  const { queue, published } = renderOrders(registry, releases, scene);
  const html = (await read('public/yaroslavl/orders.html')).toString();
  assert.ok(html.includes(queue) && html.includes(published));
  assert.equal((html.match(/<li id="order-/g) ?? []).length, registry.orders.length);
  assert.doesNotMatch(
    html,
    /<script|<canvas|<form|<input|<textarea|\.bin|orders\.json|atlas\.js|walk\.js|mailto:|tel:/i
  );
  for (const name of ['index', 'orders']) {
    const page = (await read('public/yaroslavl/' + name + '.html')).toString();
    assert.deepEqual(
      [...page.matchAll(/href="(https:\/\/t\.me\/[^"]*)"/g)].map((m) => m[1]),
      ['https://t.me/evieer']
    );
  }
  const empty = renderOrders({ orders: [] }, releases, scene);
  assert.match(empty.published, /Пока нет опубликованных заказов/);
  assert.doesNotMatch(empty.queue + empty.published, /<li/);
});

test('landmarks and individual survey footprints are eligible, generic models and outdated rows are not', () => {
  assert.equal(reconstructionKey(edition, profiles, edition.sites['demidov-law'].row), 'demidov-law');
  assert.equal(reconstructionKey(edition, profiles, 15389), 'house-w115478389');
  for (const group of ['tree', 'grove', 'regular', 'road', 'garden', 'posad']) {
    const row = profiles.objects.findIndex((item) => item?.[6] === group);
    assert.ok(row > 0);
    assert.equal(reconstructionKey(edition, profiles, row), undefined, group);
  }
  for (const id of Object.keys(profiles.redirects))
    assert.equal(reconstructionKey(edition, profiles, Number(id)), undefined);
});

// Synthetic records exist only in memory. Production data always comes from orders.json.
const sample = {
  id: 'test',
  title: 'Тест',
  objectId: 'demidov-law',
  era: '1900–1911',
  status: 'queued',
  rank: 2,
  summary: 'Текст <i> & "план"',
  createdAt: '2026-12-21T04:10:00Z',
  updatedAt: '2026-12-21T21:00:00Z',
  atlasLink: '/yaroslavl#object=demidov-law&year=1911',
  publicSources: [],
  releaseId: null,
};
const render = (...changes) =>
  renderOrders({ orders: changes.map((item) => ({ ...sample, ...item })) }, releases, scene);
const ids = (list) => [...list.matchAll(/id="order-([^"]+)"/g)].map((m) => m[1]);

test('staff rank, stable ties, statuses, Moscow dates and opt-in credit are public, markup is escaped', () => {
  const { queue } = render(
    { id: 'b', status: 'paused', pauseReason: 'Ждём план' },
    {
      id: 'c',
      status: 'review',
      rank: 1,
      address: 'ул. <Проверка>',
      patronDisplayName: 'Тест & Ко',
      patronConsent: true,
    },
    {
      id: 'a',
      status: 'research',
      publicSources: [{ label: 'План <1>', href: 'https://example.org/plan?year=1911&sheet=5' }],
    },
    { id: 'd', status: 'working', objectId: null, atlasLink: '/yaroslavl#year=1911' },
    { id: 'e', objectId: 'house-w115478389', atlasLink: '/yaroslavl#object=15389&year=2026', era: '2026' }
  );
  assert.deepEqual(ids(queue), ['c', 'a', 'b', 'd', 'e']);
  for (const expected of [
    'В очереди',
    'Изучаем источники',
    'В работе',
    'На проверке',
    'На паузе',
    'Ждём план',
    'Тест &amp; Ко',
    'ул. &lt;Проверка&gt;',
    'Текст &lt;i&gt; &amp; &quot;план&quot;',
    'План &lt;1&gt;',
    'year=1911&amp;sheet=5',
    'datetime="2026-12-22">22 декабря 2026 г.',
  ])
    assert.ok(queue.includes(expected), expected);
  assert.doesNotMatch(queue, /patronConsent|<i>|#notes-/);
});

test('publications sort by the referenced release, independently from the last order edit', () => {
  const archive = [
    { id: 'older', title: 'Раньше', changedAt: '2026-12-23T10:00:00Z' },
    { id: 'later', title: 'Позже', changedAt: '2026-12-22T09:00:00Z', publishedAt: '2026-12-24T11:00:00Z' },
  ];
  const orders = archive.map((release, i) => ({
    ...sample,
    id: release.id,
    status: 'published',
    rank: null,
    releaseId: release.id,
    updatedAt: i ? '2026-12-24T11:00:00Z' : '2026-12-25T11:00:00Z',
  }));
  const { queue, published } = renderOrders({ orders }, archive, scene);
  assert.deepEqual(ids(queue), []);
  assert.deepEqual(ids(published), ['later', 'older']);
  assert.match(published, /Опубликовано/);
  assert.match(published, /href="\/yaroslavl\/updates#notes-later">Позже/);
});

test('invalid public fields, broken dates, mismatched objects and unsafe links stop the build', () => {
  assert.throws(() => render({}, {}), /Duplicate order/);
  assert.throws(() => renderOrders({ orders: [], private: [] }, releases, scene), /Unexpected public field/);
  for (const item of [
    { id: 'a" onclick' },
    { title: '' },
    { price: 0 },
    { phone: 'x' },
    { email: 'x' },
    { payment: 'x' },
    { notes: 'x' },
    { patronDisplayName: 'x' },
    { patronDisplayName: 'x', patronConsent: false },
    { patronConsent: true },
    { status: 'unknown' },
    { status: '__proto__' },
    { status: 'paused' },
    { pauseReason: 'x' },
    { status: 'published', rank: null },
    { status: 'published', rank: null, releaseId: 'absent' },
    { releaseId: releases[0].id },
    { rank: 0 },
    { rank: 1.3 },
    { createdAt: '2026-12-32T00:00:00Z' },
    { updatedAt: '2026-01-01T10:00:00Z' },
    { atlasLink: '//example.org' },
    { atlasLink: '/yaroslavl#year=1911' },
    { atlasLink: '/yaroslavl#object=demidov-law&year=1912', era: '1912' },
    { atlasLink: '/yaroslavl#object=demidov-law&year=1925', era: '1925' },
    { objectId: 'house-w115478389' },
    { objectId: null },
    { era: '1750' },
    { era: '<span>' },
    { objectId: 'tilia', atlasLink: '/yaroslavl#object=32477&year=2026', era: '2026' },
    { publicSources: [{ label: 'Лист', href: 'https://example.org/sheet', private: 'x' }] },
    ...[
      'javascript:alert(1)',
      'data:text/html,',
      '//example.org',
      'http://example.org',
      'https://user:pass@example.org/',
      'https://localhost/x',
      'https://127.0.0.1/x',
      'https://example.org/file?token=secret',
    ].map((href) => ({ publicSources: [{ label: 'Источник', href }] })),
  ])
    assert.throws(() => render(item), undefined, JSON.stringify(item));
});
