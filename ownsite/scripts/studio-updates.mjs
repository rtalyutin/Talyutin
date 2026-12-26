import assert from 'node:assert/strict';

const statuses = { planned: 'Запланировано', active: 'В работе', released: 'Выпущено' };
const moscow = { timeZone: 'Europe/Moscow' };
const day = new Intl.DateTimeFormat('sv-SE', moscow);
const dateLabel = new Intl.DateTimeFormat('ru-RU', { ...moscow, dateStyle: 'long' });

function text(value) {
  assert.ok(typeof value === 'string' && value.trim(), 'Missing update text');
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function instant(value) {
  assert.match(value, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/);
  const time = new Date(value);
  assert.equal(time.toISOString(), value.replace('Z', '.000Z'), 'Invalid update date');
  return time;
}

// Use the actual year and model bounds, not just a successful HTTP response for the page.
function link({ label, href, image }, { edition, walk, profiles }) {
  const match = /^\/yaroslavl(-walk)?#(?:(object|garden|winter)=([a-z0-9-]+)&)?year=(\d{4})$/.exec(href);
  const pair = /^\/yaroslavl#compare=(\d{4}),(\d{4})&view=(?:side|curtain)$/.exec(href);
  assert.ok(match || pair, `Invalid atlas link: ${href}`);
  const validYear = (year) => edition.calendar.includes(Number(year));
  if (pair) {
    assert.ok(validYear(pair[1]) && validYear(pair[2]) && pair[1] !== pair[2], href);
  } else {
    const [, walking, type, key, date] = match;
    const year = Number(date);
    assert.ok(validYear(year), href);
    if (walking) {
      const stop = walk.gardens[key];
      assert.ok(type === 'garden' && stop && stop.start <= year && year < stop.end, href);
    } else if (type === 'winter') {
      assert.ok(year === 2026 && Object.hasOwn(edition.december, key), href);
    } else if (type === 'garden') {
      const [start, end] = edition.landscape[key] ?? [];
      assert.ok(edition.gardenFocus[key] && start <= year && year < end, href);
    } else if (type === 'object') {
      const row = edition.sites[key]?.row;
      const [name, start, end] = profiles.objects[row] ?? [];
      const gap = profiles.gaps[row];
      assert.ok(
        name === key && start <= year && year < end && !(gap && gap[0] <= year && year < gap[1]),
        href
      );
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
    .map(({ id, changedAt, publishedAt, title, changes, links = [] }, index) => {
      register(id);
      const changed = instant(changedAt);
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
          <span>${publishedAt ? 'Дата выпуска' : 'Дата изменения исходников'}</span>
        </span>
        <span class="title">${text(title)}</span>
      </summary>
      <div class="notes">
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
