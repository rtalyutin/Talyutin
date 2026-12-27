import assert from 'node:assert/strict';
import { dateLabel, day, instant, objectKey, text } from './studio-updates.mjs';

const states = {
  queued: 'В очереди',
  research: 'Изучаем источники',
  working: 'В работе',
  review: 'На проверке',
  published: 'Опубликовано',
  paused: 'На паузе',
};

const fields = [
  'id',
  'objectId',
  'title',
  'address',
  'era',
  'status',
  'rank',
  'summary',
  'createdAt',
  'updatedAt',
  'atlasLink',
  'publicSources',
  'releaseId',
  'pauseReason',
  'patronDisplayName',
  'patronConsent',
];

function only(record, allowed) {
  assert.ok(record && typeof record === 'object' && !Array.isArray(record));
  for (const key of Object.keys(record)) assert.ok(allowed.includes(key), `Unexpected public field: ${key}`);
}

function source(item) {
  only(item, ['label', 'href']);
  const { label, href } = item;
  assert.match(href, /^https:\/\/[^\s\\]+$/u);
  const url = new URL(href);
  assert.ok(
    !/\b(?:token|signature|password|access_token|api_key)=/i.test(url.search),
    'Remove private source credentials'
  );
  assert.ok(!url.username && !url.password && !url.port && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname));
  return `<a href="${text(url.href)}" rel="noreferrer">${text(label)}</a>`;
}

function checkScene({ atlasLink, objectId, era }, scene) {
  const match = /^\/yaroslavl#(?:object=([a-z0-9-]+)&)?year=(\d{4})$/.exec(atlasLink);
  assert.ok(match, 'Use the canonical atlas link with a year');
  const [, key, year] = match;
  assert.ok(scene.edition.calendar.includes(Number(year)), 'Unknown year');
  assert.match(era, /^\d{4}(?:–\d{4})?$/);
  const [start, end = start] = era.split('–').map(Number);
  assert.ok(start <= year && year <= end, 'Link does not match the era');
  if (!key) return assert.equal(objectId, null, 'Missing object link');
  // Survey links use a numeric profile. Keep the immutable OSM-derived key as a cross-check.
  assert.equal(objectId, objectKey(key, Number(year), scene), 'Link does not match the reconstruction');
}

function card(order, release, updated) {
  const {
    id,
    title,
    address,
    era,
    status,
    summary,
    atlasLink,
    publicSources,
    pauseReason,
    patronDisplayName,
  } = order;
  const links = publicSources.map(source);
  return `<li id="order-${id}">
    <div class="order-heading"><h3>${text(title)}</h3><span class="status ${release ? 'released' : 'active'}">${states[status]}</span></div>
    <p class="order-place">${era}${address === undefined ? '' : ' · ' + text(address)}</p>
    <p>${text(summary)}</p>
    ${status === 'paused' ? `<p>${text(pauseReason)}</p>` : ''}
    ${patronDisplayName === undefined ? '' : `<p>При поддержке ${text(patronDisplayName)}</p>`}
    ${links.length ? `<p class="order-sources">Основания реконструкции · ${links.join(' · ')}</p>` : ''}
    <div class="order-links">
      <a href="${text(atlasLink)}">Открыть в атласе</a>
      ${release ? `<a href="/yaroslavl/updates#notes-${text(release.id)}">${text(release.title)}</a>` : ''}
    </div>
    <p class="order-date">Обновлено <time datetime="${day.format(updated)}">${dateLabel.format(updated)}</time></p>
  </li>`;
}

function list(items, empty) {
  if (!items.length) return `<p class="order-empty">${empty}</p>`;
  items.sort((a, b) => a.sort - b.sort || (a.id < b.id ? -1 : 1));
  return `<ol class="order-list">${items.map((item) => item.html).join('\n')}</ol>`;
}

export function renderOrders(registry, releases, scene) {
  only(registry, ['orders']);
  assert.ok(Array.isArray(registry.orders));
  const ids = new Set();
  const queue = [],
    published = [];
  for (const order of registry.orders) {
    only(order, fields);
    const { id, status, createdAt, updatedAt, rank, releaseId, patronDisplayName, patronConsent } = order;
    assert.match(id, /^[a-z][a-z0-9-]*$/);
    assert.ok(!ids.has(id), `Duplicate order: ${id}`);
    ids.add(id);
    assert.ok(typeof status === 'string' && Object.hasOwn(states, status), 'Unknown status');
    assert.ok(Array.isArray(order.publicSources));
    assert.equal(typeof order.atlasLink, 'string');
    assert.equal(Object.hasOwn(order, 'pauseReason'), status === 'paused', 'Check pause reason');
    assert.ok(
      patronDisplayName === undefined ? patronConsent === undefined : patronConsent === true,
      'Check public credit consent'
    );
    const updated = instant(updatedAt);
    assert.ok(instant(createdAt) <= updated, 'Order dates reversed');
    checkScene(order, scene);
    let release, sort;
    if (status === 'published') {
      release = releases.find((item) => item.id === releaseId);
      assert.ok(release, 'Unknown release');
      assert.equal(rank, null);
      sort = -instant(release.publishedAt ?? release.changedAt).getTime();
    } else {
      assert.equal(releaseId, null);
      assert.ok(Number.isSafeInteger(rank) && rank > 0, 'Check queue rank');
      sort = rank;
    }
    (release ? published : queue).push({ id, sort, html: card(order, release, updated) });
  }
  return {
    queue: list(queue, 'Сейчас в очереди нет согласованных заказов.'),
    published: list(
      published,
      registry.orders.length
        ? 'Здесь появятся готовые реконструкции.'
        : 'Пока нет опубликованных заказов. Если у вас есть объект, который хотелось бы восстановить раньше, напишите нам.'
    ),
  };
}
