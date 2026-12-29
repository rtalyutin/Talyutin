// The site is built from the reviewed register, never from an arbitrary ZIP.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { format } from 'prettier';

const directory = resolve(import.meta.dirname, '../yaroslavl-walk');
const checked = 'e2c870727e1223ccea88d46ba6835ff428488e5d62efb12eda57f25e0f647f4f';
const controls = 'a623610b784774b7b347bfb96bca24579c7bf8f45e9882ce4710125a7d421a0f';
const allowed = new Set([
  'commons.wikimedia.org',
  'imap.corp.yararchive.ru',
  'elib.rgo.ru',
  'pastvu.com',
  'www.yacgms.ru',
  'cito-web.yspu.org',
  'yarkremlin.ru',
  'www.yararchive.ru',
  'heritage-institute.ru',
  'yarwiki.ru',
  'sobory.ru',
  'github.com',
]);

function codes(prefix, length) {
  return Array.from({ length }, (_, i) => prefix + String(i + 1).padStart(2, '0'));
}

export function checkedUrl(text) {
  assert.equal(typeof text, 'string');
  const url = new URL(text);
  assert(
    url.protocol === 'https:' &&
      allowed.has(url.hostname) &&
      !url.port &&
      !url.username &&
      !url.password &&
      !/[<>"\\\s]/u.test(text),
    'Unreviewed source URL'
  );
  return url.href;
}

function checkSequence(records, keys) {
  assert.deepEqual(Object.keys(records).sort(), keys);
}
function coordinate(point) {
  assert(
    Array.isArray(point) &&
      point.length === 2 &&
      point.every((x) => Number.isFinite(x) && Math.abs(x) <= 5000),
    'Invalid EN'
  );
}

export function validateResearch({
  version,
  tasks,
  parameters,
  references,
  objects,
  anchors,
  routes,
  unplaced,
  contours,
}) {
  assert.equal(version, 'EN-1911.1');
  checkSequence(tasks, codes('T', 36));
  checkSequence(routes, codes('R', 8));
  assert.equal(Object.keys(anchors).length, 16);
  Object.values(anchors).forEach(coordinate);
  assert.deepEqual(anchors['usp-19'], [719, -282]);
  assert.equal(new Set(unplaced).size, 12);
  assert.equal(unplaced.length, 12);
  for (const [id, points] of Object.entries(contours)) {
    assert(!unplaced.includes(id) && points.length && /^Z\d\d-/.test(id), id);
    points.forEach(coordinate);
  }
  for (const [key, route] of Object.entries(routes)) {
    assert.equal(route.level, key === 'R06' ? 'низ' : 'верх');
    assert(route.points.length >= 2);
    route.points.forEach(coordinate);
  }
  const count = (items, field, expected) => {
    const groups = Object.groupBy(items, (item) => item[field]);
    assert.deepEqual(Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, v.length])), expected);
  };
  const choices = Object.values(tasks);
  count(choices, 'historical', { Принято: 8, Пробел: 28 });
  count(choices, 'mode', { Принято: 8, Частично: 12, Диапазон: 13, Сценарий: 3 });
  assert.equal(choices.filter((r) => r.priority === 'P0').length, 18);
  for (const [i, [key, task]] of Object.entries(tasks).entries()) {
    assert.equal(task.zone, codes('Z', 12)[Math.floor(i / 3)], key);
    assert.match(task.priority, /^P[012]$/);
    assert.match(task.confidence, /^[ABC]$/);
    for (const prop of ['choice', 'fact', 'hypothesis', 'limit', 'subject', 'observations'])
      assert(task[prop]?.trim(), key);
    assert.equal(task.historical === 'Принято', task.mode === 'Принято');
    assert.equal(task.mode === 'Сценарий', ['T04', 'T06', 'T21'].includes(key));
    assert(task.refs.length && new Set(task.refs).size === task.refs.length, key);
    for (const ref of task.refs) {
      assert(Object.hasOwn(references, ref), ref);
      const { url, holder, title } = references[ref];
      assert(holder && title, ref);
      checkedUrl(url);
    }
    const ids = Object.keys(parameters)
      .filter((id) => id.startsWith(key + '.'))
      .sort();
    assert(ids.length, key);
    assert.deepEqual(ids, codes(key + '.', ids.length));
  }
  // Three independent descriptions of the same wet strip. A new
  // width or a dated vessel needs a reviewed change in both renderers.
  for (const key of ['T01.04', 'T03.05'])
    assert.equal(parameters[key].nominal, parameters['T36.01'].nominal, key);
  assert.equal(parameters['T35.01'].nominal, 0);
  const metrics = Object.values(parameters);
  assert.equal(metrics.length, 253);
  count(metrics, 'role', { Основа: 195, Контроль: 29, Сценарий: 28, Альтернатива: 1 });
  count(metrics, 'confidence', { A: 8, B: 66, C: 179 });
  for (const [key, r] of Object.entries(parameters)) {
    const task = tasks[key.slice(0, 3)];
    assert(task && Object.hasOwn(objects, r.object) && !unplaced.includes(r.object), key);
    assert.equal(r.role === 'Альтернатива', key === 'T16.06');
    if (task.mode === 'Сценарий') assert(['Сценарий', 'Контроль'].includes(r.role), key);
    assert(['м', 'м²', 'шт.', '°', '%'].includes(r.unit), key);
    const { minimum: lo, nominal: x, maximum: hi, minus, plus } = r;
    assert([lo, x, hi, minus, plus].every(Number.isFinite), key);
    assert(lo <= x && x <= hi && minus >= 0 && plus >= 0, key);
    assert(Math.max(Math.abs(x - lo - minus), Math.abs(hi - x - plus)) <= 1.01e-5, key);
  }
}

export async function register() {
  const readings = await readFile(resolve(directory, 'research/readings.json'));
  assert.equal(createHash('sha256').update(readings).digest('hex'), controls, 'Unreviewed source readings');
  const raw = await readFile(resolve(directory, 'research/register.json'));
  const data = JSON.parse(raw);
  validateResearch(data);
  // Also catches swapped classes with identical row counts, changed geometry
  // and duplicate object keys a JSON parser would otherwise overwrite.
  assert.equal(createHash('sha256').update(raw).digest('hex'), checked, 'Unreviewed research edition');
  return data;
}

// Scenarios, alternatives and comparison measurements never become objects.
export function dimensions(source) {
  return Object.fromEntries(
    Object.entries(source.parameters)
      .filter(([, r]) => r.role === 'Основа')
      .map(([key, r]) => [key, r.nominal])
  );
}

// Public descriptions are edited separately from the technical log. Only
// referenced catalogue cards and signatures reach the city client. The
// standalone walk needs the twelve approved cameras, not the catalogue.
export function visitorGuide(data, places) {
  checkSequence(places, codes('Z', 12));
  const cameras = [];
  const notes = {};
  const models = new Set();
  for (const [zone, place] of Object.entries(places)) {
    const { key, model, name, view, fact, choice, limit, sources } = place;
    assert.match(key, /^[a-z][a-z0-9-]*$/);
    assert(!Object.hasOwn(notes, key));
    if (model !== null) {
      assert(!models.has(model));
      assert(Object.hasOwn(data.anchors, model) || model === 'house-r13085409');
      models.add(model);
    }
    assert(Array.isArray(view) && view.length === 4 && view.every(Number.isFinite));
    const [east, north, yaw, tilt] = view;
    coordinate([east, north]);
    assert(Math.abs(yaw) <= 180 && Math.abs(tilt) <= 70 && east > 0 && north < 0);
    for (const text of [name, fact, choice, limit]) {
      assert.equal(typeof text, 'string');
      assert(text.trim() && text.length <= 240 && !/[<>]/u.test(text), zone);
    }
    const available = new Set(
      Object.values(data.tasks)
        .filter((item) => item.zone === zone)
        .flatMap((item) => item.refs)
    );
    assert(Array.isArray(sources) && sources.length && new Set(sources).size === sources.length);
    const citations = sources.map((id) => {
      assert(available.has(id), zone + '/' + id);
      const { title, date, holder, signature, author, url } = data.references[id];
      const href = checkedUrl(url);
      assert(!href.includes('github.com') && !id.includes('@'));
      const by = /^(Требует проверки|не установлен|Автор не указан)/iu.test(author)
        ? ''
        : author.replace(/\.$/u, '').replace(/([А-ЯЁ]\.)(?=[А-ЯЁ])/gu, '$1 ');
      const origin = holder.replace(/, публикация D[0-9]+$/u, '');
      const shelf =
        /^(ГАЯО|ГНИМА|РЯМЗ)/u.test(origin + ' ' + signature) || /^(ГНИМА|РЯМЗ)/u.test(signature)
          ? signature.replace(/, комплект$/u, '')
          : '';
      const credit = [...new Set([by, origin, shelf].filter(Boolean))].join(' · ');
      return { title: title + ' · ' + date, credit, href };
    });
    notes[key] = { fact, choice, limit, citations };
    cameras.push({ key, model, name, view });
  }
  return { cameras, notes };
}

if (process.argv[1] === import.meta.filename) {
  const data = await register();
  // Only release the contours used for physical placement and clearance.
  const traces = Object.fromEntries(Object.entries(data.routes).map(([id, route]) => [id, route.points]));
  const lines = Object.fromEntries(
    [
      'Z12-V1',
      'Z12-I2',
      'Z04-20',
      'Z03-B1',
      'Z03-B2',
      'Z04-B1',
      'Z04-K1',
      'Z01-V1',
      'Z01-K1',
      'Z02-L1',
      'Z03-O1',
      'Z02-S2',
      'Z04-R2',
      'Z05-O1',
      'Z05-A1',
      'Z05-A2',
      'Z06-R2',
      'Z06-R3',
      'Z10-06',
      'Z10-07',
      'Z10-P1',
      'Z10-R3',
      'Z10-R4',
    ].map((id) => {
      assert(Object.hasOwn(data.contours, id));
      return [id, data.contours[id]];
    })
  );
  const guide = visitorGuide(
    data,
    JSON.parse(await readFile(resolve(directory, 'research/places.json'), 'utf8'))
  );
  for (const [file, source] of Object.entries({ dimensions: dimensions(data), lines, traces, ...guide })) {
    const destination = resolve(directory, 'src/strelka/' + file + '.json');
    const bytes = await format(JSON.stringify(source), { parser: 'json', printWidth: 110 });
    if (process.argv[2] === '--write') await writeFile(destination, bytes);
    else assert.equal(await readFile(destination, 'utf8'), bytes, 'Run npm run walk:build');
  }
  console.log('Strelka EN-1911.1 · 36 decisions · 253 parameters · 8 routes');
}
