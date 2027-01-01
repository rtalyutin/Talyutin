import assert from 'node:assert/strict';
import { houseKey, houseRow, standing } from '../yaroslavl-walk/src/house156/site.ts';
import { bakery, house } from '../yaroslavl-walk/src/bukharin/parcel.ts';
import { reconstructionKey } from '../yaroslavl-city/reconstruction.js';

import { archiveView } from '../yaroslavl-city/kazanskaya.js';

const statuses = { planned: 'Запланировано', active: 'В работе', released: 'Выпущено' };
const moscow = { timeZone: 'Europe/Moscow' };
export const day = new Intl.DateTimeFormat('sv-SE', moscow);
export const dateLabel = new Intl.DateTimeFormat('ru-RU', { ...moscow, dateStyle: 'long' });

export function text(value) {
  assert.ok(typeof value === 'string' && value.trim(), 'Missing update text');
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function instant(value) {
  assert.match(value, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/);
  const time = new Date(value);
  assert.equal(time.toISOString(), value.replace('Z', '.000Z'), 'Invalid update date');
  return time;
}

// Sharing an object uses landmark slugs or a numeric row for surveyed buildings.
export function objectKey(key, year, { edition, profiles }) {
  const numeric = /^[1-9]\d*$/.test(key);
  const row = numeric ? Number(key) : edition.sites[key]?.row;
  const stable = reconstructionKey(edition, profiles, row);
  assert.ok(stable && (numeric ? !edition.sites[stable] : stable === key), 'Unknown atlas object');
  const [, start, end] = profiles.objects[row];
  const gap = profiles.gaps[row];
  assert.ok(
    start <= year && year < end && !(gap && gap[0] <= year && year < gap[1]),
    'Object absent that year'
  );
  return stable;
}

// Use the actual year and model bounds, not just a successful HTTP response for the page.
function link({ label, href, image, objectId }, { edition, walk, profiles }) {
  const match = /^\/yaroslavl(-walk)?#(?:(object|garden|winter)=([a-z0-9-]+)&)?year=(\d{4})$/.exec(href);
  const district = /^\/yaroslavl-walk\?district=andropova#year=(\d{4})&object=(\d+)$/.exec(href);
  const { x, y, distance, heading, tilt } = archiveView;
  const panorama =
    href ===
    `/yaroslavl#year=1900&camera=${x},${y},${distance},${heading},${tilt},3&lens=kazanskaya&labels=0`;
  const market = href === '/yaroslavl-walk?district=kazanskaya#year=1911';
  const pair =
    /^\/yaroslavl#compare=(\d{4}),(\d{4})&view=(?:side|curtain)(?:&camera=(-?\d{1,5}),(-?\d{1,5}),(\d{1,4}),(-?\d{1,3}),(\d\d),0)?$/.exec(
      href
    );
  const street =
    /^\/yaroslavl#year=(\d{4})&camera=(-?\d{1,5}),(-?\d{1,5}),60,(-?\d{1,3}),(-?\d\d?),1(?:&night=1)?$/.exec(
      href
    );
  assert.ok(
    match || pair || street || district || panorama || market || href === '/yaroslavl/orders',
    `Invalid atlas link: ${href}`
  );
  const validYear = (year) => edition.calendar.includes(Number(year));
  const inside = (value, axis) => {
    const { origin, grid, cell } = edition.city;
    return value >= origin[axis] + 6 && value <= origin[axis] + (grid[axis] - 1) * cell - 6;
  };
  if (panorama) {
    assert.ok(validYear(1900) && inside(x, 0) && inside(y, 1));
  } else if (market) {
    assert.ok(validYear(1911) && walk.years.includes(1911));
  } else if (district) {
    const [, year, id] = district;
    assert.ok(validYear(year) && walk.years.includes(Number(year)), href);
    assert.equal(id, String(bakery));
    assert.equal(objectKey(id, Number(year), { edition, profiles }), house);
  } else if (street) {
    const [year, x, y, heading, tilt] = street.slice(1).map(Number);
    assert.ok(validYear(year) && year < 2026 && inside(x, 0) && inside(y, 1), href);
    assert.ok(Math.abs(heading) <= 180 && tilt >= -77 && tilt <= 74, href);
  } else if (pair) {
    assert.ok(validYear(pair[1]) && validYear(pair[2]) && pair[1] !== pair[2], href);
    if (pair[3] !== undefined) {
      const [x, y, distance, heading, tilt] = pair.slice(3).map(Number);
      assert.ok(inside(x, 0) && inside(y, 1) && distance >= 18 && distance <= 7200, href);
      assert.ok(Math.abs(heading) <= 180 && tilt >= 12 && tilt <= 90, href);
    }
  } else if (match) {
    const [, walking, type, key, date] = match;
    const year = Number(date);
    assert.ok(validYear(year), href);
    if (type === 'object' && key === String(houseRow)) {
      const row = profiles.objects[houseRow];
      assert.ok(standing(year) && row?.[0] === houseKey && row[1] <= year && year < row[2], href);
      if (walking) assert.ok(walk.years.includes(year), href);
      else assert.equal(objectId, houseKey);
    } else if (walking) {
      const stop = walk.gardens[key];
      assert.ok(type === 'garden' && stop && stop.start <= year && year < stop.end, href);
    } else if (type === 'winter') {
      assert.ok(year === 2026 && Object.hasOwn(edition.december, key), href);
    } else if (type === 'garden') {
      const [start, end] = edition.landscape[key] ?? [];
      assert.ok(edition.gardenFocus[key] && start <= year && year < end, href);
    } else if (type === 'object') {
      const stable = objectKey(key, year, { edition, profiles });
      assert.equal(objectId ?? key, stable, 'Atlas link changed its target');
    }
  }
  let picture = '';
  if (image !== undefined) {
    assert.ok(
      match?.[2] === 'object' && image === 'city-' + match[3] + '.webp' && edition.assets[image],
      href
    );
    picture = `<img loading="lazy" src="/yaroslavl/${image}?v=${edition.assets[image].slice(0, 16)}" alt="">`;
  }
  return `<a class="${picture ? 'picture' : 'explore'}" href="${text(href)}">${picture}<span>${text(label)}</span></a>`;
}

export function renderUpdates({ releases, plan }, scene) {
  const ids = new Set();
  const register = (id) => {
    assert.match(id, /^[a-z][a-z0-9-]*$/);
    assert.ok(!ids.has(id), `Duplicate update id: ${id}`);
    ids.add(id);
  };
  assert.ok(Array.isArray(releases) && releases.length && Array.isArray(plan) && plan.length);
  let previous = Infinity;
  const history = releases
    .map(({ id, changedAt, publishedAt, publishedOn, title, changes, links = [] }, index) => {
      register(id);
      const changed = instant(changedAt);
      // Same-day releases can record the Moscow calendar day without guessing a deployment time.
      if (publishedOn !== undefined) {
        assert.equal(publishedAt, undefined, 'Use only one publication date');
        assert.equal(publishedOn, day.format(changed), 'Use publishedAt for a later release');
      }
      const date = publishedAt === undefined ? changed : instant(publishedAt);
      assert.ok(date >= changed && date <= previous, `Check release order and dates: ${id}`);
      previous = date;
      assert.ok(Array.isArray(changes) && changes.length >= 2 && changes.length <= 5, id);
      const items = changes.map(({ category, text: copy }) => {
        text(category);
        return `<li>${text(copy)}</li>`;
      });
      const photos = links.filter((item) => item.image !== undefined);
      assert.ok(photos.length <= 1, id);
      const others = links.filter((item) => item.image === undefined);
      return `<li><details id="release-${id}"${index === 0 ? ' open' : ''}>
      <summary>
        <span class="date"><time datetime="${day.format(date)}">${dateLabel.format(date)}</time>
          <span>${publishedAt || publishedOn ? 'Дата выпуска' : 'Дата изменения исходников'}</span>
        </span>
        <span class="title">${text(title)}</span>
      </summary>
      <div class="notes" id="notes-${id}">
        <div><ul>${items.join('\n')}</ul>${others.map((l) => link(l, scene)).join('\n')}</div>
${photos.map((l) => link(l, scene)).join('')}
      </div>
    </details></li>`;
    })
    .join('\n');

  const releaseIds = new Set(ids);
  const roadmap = plan
    .map(({ id, title, tasks }) => {
      register(id);
      assert.ok(Array.isArray(tasks) && tasks.length, id);
      const entries = tasks.map(({ status, text: copy, release, link: target }) => {
        assert.ok(Object.hasOwn(statuses, status), `Unknown plan status: ${status}`);
        assert.ok(status === 'released' ? releaseIds.has(release) : release === undefined, id);
        return `<p><span class="status ${status}">${statuses[status]}</span> <span>${text(copy)}${target ? ' ' + link(target, scene) : ''}</span></p>`;
      });
      return `<li id="plan-${id}"><h3>${text(title)}</h3>${entries.join('\n')}</li>`;
    })
    .join('\n');
  return { history, roadmap };
}
