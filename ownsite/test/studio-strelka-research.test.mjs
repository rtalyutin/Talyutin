import assert from 'node:assert/strict';
import test from 'node:test';
import places from '../yaroslavl-walk/research/places.json' with { type: 'json' };
import records from '../yaroslavl-walk/research/implementation.json' with { type: 'json' };
import { applicationsFor, ledger } from '../scripts/studio-strelka-ledger.mjs';
import {
  checkedUrl,
  dimensions,
  register,
  validateResearch,
  visitorGuide,
} from '../scripts/studio-strelka-research.mjs';

const data = await register();

test('the 36 choices and 253 parameters keep their confidence and roles', () => {
  const values = dimensions(data);
  assert.equal(Object.keys(values).length, 195);
  assert.equal(values['T16.05'], 49.0728);
  assert.equal(data.parameters['T16.06'].nominal, 55.4736);
  assert.equal(data.parameters['T02.03'].nominal, -102.94);
  assert(Object.values(values).includes(0));
  for (const [key, p] of Object.entries(data.parameters)) {
    assert.equal(Object.hasOwn(values, key), p.role === 'Основа', key);
  }
  for (const prefix of ['T04', 'T06', 'T21'])
    assert(!Object.keys(values).some((key) => key.startsWith(prefix)));
  for (const key of data.unplaced) assert(!Object.hasOwn(data.contours, key));
});

test('reject incomplete sources, altered confidence, invalid dimensions, repeated IDs and enabled scenarios', () => {
  for (const edit of [
    (r) => delete r.tasks.T18,
    (r) => delete r.parameters['T01.02'],
    (r) => delete r.references.G03,
    (r) => r.tasks.T01.refs.push('D01'),
    (r) => (r.tasks.T04.mode = 'Диапазон'),
    (r) => (r.parameters['T04.01'].role = 'Основа'),
    (r) => (r.parameters['T16.05'].confidence = 'A'),
    (r) => (r.parameters['T17.01'].nominal = NaN),
    (r) => (r.parameters['T17.01'].nominal = null),
    (r) => (r.parameters['T15.04'].unit = 'см'),
    (r) => (r.parameters['T22.01'].minus += 0.00002),
    (r) => (r.parameters['T22.01'].maximum = -1),
    (r) => (r.routes.R01.points[0][1] = Infinity),
    (r) => (r.contours[r.unplaced[0]] = [[0, 0]]),
    (r) => r.unplaced.push(r.unplaced[0]),
    (r) => (r.references.D01.url = 'javascript:void(0)'),
  ]) {
    const copy = structuredClone(data);
    edit(copy);
    assert.throws(() => validateResearch(copy), Error, edit.toString());
  }
});

test('source links use reviewed public holders and cannot inject a different host or markup', () => {
  for (const url of [
    '//github.com',
    'https://github.com.invalid',
    'https://example.net@github.com',
    'http://github.com/',
    'https://github.com/"',
    'https://github.com:9090',
  ]) {
    assert.throws(() => checkedUrl(url));
  }
  assert.match(checkedUrl(data.references.G03.url), /^https:\/\/www\.yararchive\.ru\/publications\//);
  assert.match(data.references.G03.signature, /509/);
});

test('the public guide cites only the selected evidence in the corresponding zone', () => {
  const { notes, cameras } = visitorGuide(data, places);
  assert.equal(cameras.length, 12);
  assert.equal(new Set(cameras.map((s) => s.key)).size, 12);
  const home = notes['tikhon-house'];
  assert.equal(home.citations[0].href, data.references.G03.url);
  assert.match(home.citations[0].credit, /А\. А\. Никифоров.*Ф\. 509\. Оп\. 1\. Д\. 3383\. Л\. 4/);
  assert.match(home.fact, /14,6–15,1/);
  for (const note of Object.values(notes)) {
    for (const { href, title, credit } of note.citations) {
      assert(title && credit);
      assert.equal(checkedUrl(href), href);
      assert(
        !/\.(?:png|jpe?g|tif|pdf|zip)(?:#|$)/i.test(href) ||
          href.startsWith('https://commons.wikimedia.org/wiki/File:')
      );
    }
  }
  for (const change of [
    (p) => delete p.Z06,
    (p) => (p.Z05.key = p.Z03.key),
    (p) => (p.Z08.model = 'toString'),
    (p) => p.Z07.sources.push('G03'),
    (p) => (p.Z01.sources = []),
    (p) => p.Z01.sources.push(p.Z01.sources[0]),
    (p) => (p.Z05.view[1] = Infinity),
    (p) => (p.Z07.fact = '<i>'),
  ]) {
    const copy = structuredClone(places);
    change(copy);
    assert.throws(() => visitorGuide(data, copy), Error, change.toString());
  }
});

test('the 36 engineering records account for each parameter once and keep the original historical verdicts', async () => {
  const applications = applicationsFor(data, records);
  assert.equal(applications.size, 253);
  const documents = await ledger(data);
  const actions = documents['strelka-1911-results.md'];
  const sizes = documents['strelka-1911-dimensions.md'];
  assert.equal((actions.match(/^## Z\d\d$/gm) ?? []).length, 12);
  assert.equal((actions.match(/^### T\d\d$/gm) ?? []).length, 36);
  assert.equal((actions.match(/\*\*Исследование\*\* · Пробел/g) ?? []).length, 28);
  assert.equal((sizes.match(/^\| `T\d\d\.\d\d` /gm) ?? []).length, 253);
  for (const [id, p] of Object.entries(data.parameters)) {
    assert(sizes.includes(applications.get(id)));
    assert(sizes.includes('`' + id + '` `' + p.object + '`'));
  }
  assert(sizes.includes('**49,0728**'));
  assert(sizes.includes('**55,4736**'));
  assert(actions.includes('https://www.yararchive.ru/publications/'));
});
test('reject silent omissions, duplicates and a misplaced scenario even when task totals match', () => {
  for (const change of [
    (r) => delete r.T29,
    (r) => delete r.T01.applications['01'],
    (r) => (r.T05.applications['01 01'] = 'Повторное назначение размера'),
    (r) => (r.T02.applications['99'] = 'Параметр из другого выпуска'),
    (r) => (r.T04.status = 'Реализовано'),
    (r) => (r.T05.status = 'Принято'),
    (r) => (r.T08.keys = ['unknown']),
    (r) => (r.T12.tests = []),
    (r) => (r.T13.modules = ['../secret.ts']),
    (r) => (r.T20.atlas = '<script>unexpected</script>'),
    (r) => (r.T16.status = 'Заблокировано'),
  ]) {
    const copy = structuredClone(records);
    change(copy);
    assert.throws(() => applicationsFor(data, copy), Error, change.toString());
  }
});
