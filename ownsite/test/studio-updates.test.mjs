import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { registerCity } from '../yaroslavl-city/city-quarters.js';
import { renderUpdates } from '../scripts/studio-updates.mjs';

const read = (file) => readFile(new URL('../' + file, import.meta.url));
const registry = JSON.parse(await read('yaroslavl-city/updates.json'));
const edition = JSON.parse(await read('yaroslavl-city/edition.json'));
const profiles = JSON.parse(gunzipSync(await read('public/yaroslavl/profiles.bin')));
const scene = {
  edition,
  walk: JSON.parse(await read('public/yaroslavl-walk/walk.json')),
  profiles: registerCity(profiles, edition).index,
};

test('history and both plans come from the registry, with Moscow dates and only the latest entry open', async () => {
  const { history, roadmap } = renderUpdates(registry, scene);
  const html = (await read('public/yaroslavl/updates.html')).toString();
  const map = (await read('public/yaroslavl/index.html')).toString();
  assert.ok(html.includes(history) && html.includes(roadmap) && map.includes(roadmap));
  assert.equal((history.match(/<details [^>]+ open>/g) ?? []).length, 1);
  assert.ok(history.startsWith(`<li><details id="release-${registry.releases[0].id}" open>`));
  assert.match(history, /datetime="2026-12-23">23 декабря 2026 г\./);
  for (const key of [
    'nakhimsona',
    'andropova',
    'wallet',
    'firebird',
    'maksimova',
    'strings',
    'piano',
    'conductor',
    'pereulok',
    'ballerinas',
    'chapel',
    'basin',
  ]) {
    assert.ok(history.includes('/yaroslavl#winter=' + key + '&amp;year=2026'));
  }
  assert.doesNotMatch(html, /<script|<canvas|github\.com|\.bin|walk\.js|atlas\.js|updates\.json/);
  const plan = structuredClone(registry.plan);
  plan[0].tasks.push({ status: 'active', text: 'Новая задача' });
  const revised = renderUpdates({ ...registry, plan }, scene);
  assert.notEqual(revised.roadmap, roadmap);
  assert.equal(revised.history, history);
});

test('orders release records its Moscow day and is linked to the completed step', () => {
  const entry = registry.releases.find((r) => r.id === 'reconstruction-orders');
  const step = registry.plan.find((p) => p.id === 'orders').tasks.find((t) => t.release === entry.id);
  assert.equal(step.status, 'released');
  assert.equal(entry.publishedOn, '2026-12-27');
  assert.ok(entry.links.some((link) => link.href === '/yaroslavl/orders'));
  const { history } = renderUpdates(
    { releases: [entry], plan: [{ id: 'desk', tasks: [step], title: 'Стол' }] },
    scene
  );
  assert.match(history, /datetime="2026-12-27"[^<]*<\/time>\s*<span>Дата выпуска/);
  const bad = structuredClone(registry);
  bad.releases.find((r) => r.id === entry.id).publishedOn = '2026-12-28';
  assert.throws(() => renderUpdates(bad, scene), /Use publishedAt/);
});

test('confirmed publication overrides the source date, with text escaped', () => {
  const release = {
    ...registry.releases[0],
    publishedOn: undefined,
    changedAt: '2026-12-26T12:00:00Z',
    publishedAt: '2026-12-26T21:05:00Z',
    title: '<a href="x">Атлас & прогулка</a>',
  };
  const plan = [{ id: 'test-area', title: 'План', tasks: [{ status: 'planned', text: 'Задача' }] }];
  const next = renderUpdates({ releases: [release], plan }, scene);
  assert.match(next.history, /datetime="2026-12-27">27 декабря 2026 г\./);
  assert.match(next.history, /Дата выпуска/);
  assert.match(next.history, /&lt;a href=&quot;x&quot;&gt;Атлас &amp; прогулка&lt;\/a&gt;/);
});

test('reject incomplete, unsorted or duplicate entries and links outside the published scene', () => {
  for (const edit of [
    (r) => r.releases.reverse(),
    (r) => (r.releases[0].changedAt = '2026-02-31T12:00:00Z'),
    (r) => (r.releases[0].publishedAt = '2026-01-01T00:00:00Z'),
    (r) => (r.releases[0].id = r.releases[1].id),
    (r) => (r.plan[1].id = r.releases[0].id),
    (r) => (r.releases[0].changes = []),
    (r) => delete r.releases[0].changes[0].category,
    (r) => (r.releases[0].title = ' '),
    (r) => (r.plan[0].tasks[0].status = 'unknown'),
    (r) => r.plan[0].tasks.push({ status: 'released', text: 'Нет ссылки на выпуск' }),
    (r) => r.plan[0].tasks.push({ status: 'active', text: 'Ещё не выпущено', release: r.releases[0].id }),
    (r) => (r.plan[0].tasks[0].link = { label: 'Место', href: '//example.net' }),
    (r) => (r.releases[0].links = [{ label: 'Место', href: 'javascript:alert(1)' }]),
    (r) => (r.releases[0].links = [{ label: 'Место', href: '/yaroslavl#winter=square&year=2025' }]),
    (r) => (r.releases[0].links = [{ label: 'Место', href: '/yaroslavl#winter=unknown&year=2026' }]),
    (r) => (r.releases[0].links = [{ label: 'Место', href: '/yaroslavl#object=demidov-law&year=1929' }]),
    (r) => (r.releases[0].links = [{ label: 'Место', href: '/yaroslavl#object=missing&year=1911' }]),
    (r) => (r.releases[0].links = [{ label: 'Дом', href: '/yaroslavl-walk#object=45514&year=1238' }]),
    (r) =>
      (r.releases[0].links = [{ label: 'Дом', href: '/yaroslavl#object=45514&year=1225', objectId: 'izba' }]),
    (r) =>
      (r.releases[0].links = [
        { label: 'Дом', href: '/yaroslavl#object=15389&year=1255', objectId: 'house-w115478389' },
      ]),
    (r) =>
      (r.releases[0].links = [
        { label: 'Дом', href: '/yaroslavl#object=15389&year=2026', objectId: 'house-w1' },
      ]),
    (r) =>
      (r.releases[0].links = [{ label: 'Улица', href: '/yaroslavl#year=1911&camera=9000,42,60,94,13,1' }]),
    (r) =>
      (r.releases[0].links = [
        { label: 'Улица', href: '/yaroslavl#year=1911&camera=-481,42,60,94,13,1&night=1&x=1' },
      ]),
    (r) => (r.releases[0].links = [{ label: 'Место', href: '/yaroslavl#compare=1911,2500&view=side' }]),
    (r) =>
      (r.releases[0].links = [
        { label: 'Стрелка', href: '/yaroslavl#compare=1911,1944&view=side&camera=9000,-329,225,-32,45,0' },
      ]),
    (r) =>
      (r.releases[0].links = [
        { label: 'Стрелка', href: '/yaroslavl#compare=1911,1944&view=side&camera=753,-329,225,-32,11,0' },
      ]),
    (r) =>
      (r.releases[0].links = [
        { label: 'Дом', href: '/yaroslavl-walk?district=andropova#year=1911&object=16408' },
      ]),
    (r) =>
      (r.releases[0].links = [
        { label: 'Дом', href: '/yaroslavl-walk?district=andropova#year=1954&object=16407' },
      ]),
    (r) =>
      (r.releases[0].links = [{ label: 'Место', href: '/yaroslavl-walk#garden=green-lookout&year=1010' }]),
  ]) {
    const data = structuredClone(registry);
    edit(data);
    assert.throws(() => renderUpdates(data, scene), assert.AssertionError, edit.toString());
  }
});
