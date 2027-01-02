import { sections, profiles as terrainSections } from './yaroslavl-walls-sections.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { gunzipSync } from 'node:zlib';
import { wallHistory, constructions, wallSources } from '../yaroslavl-city/wall-history.js';
import { wallLibrary } from '../yaroslavl-city/wall-layout.js';
import { registerVolga } from '../yaroslavl-city/volga-calendar.js';
import { approaches } from '../yaroslavl-city/wall-passages.js';

const root = new URL('../', import.meta.url);
const file = (name) => readFileSync(new URL(name, root));
const edition = JSON.parse(file('yaroslavl-city/edition.json'));
const profiles = JSON.parse(gunzipSync(file('public/yaroslavl/profiles.bin')));
registerVolga(profiles.objects, edition.sites, edition.calendar);
const { records, spans } = wallHistory(profiles, edition);
const library = wallLibrary();
const sourceBook = { ...edition.sources, ...wallSources };
const point = (p) => p.map((x) => +x.toFixed(1)).join(', ');
const interval = (a, b) => (a === b ? String(a) : a + '–' + b);
const years = ({ first, last }) => interval(first, last);
const shape = (p) => p.kind + ' ' + years(p);
const link = (key) => {
  const [name, url] = sourceBook[key];
  return '[' + name.replaceAll('|', '·') + '](<' + url + '>)';
};
const refs = new Set();
const lines = [
  '# Реестр укреплений · Ярославль',
  '',
  'Собрано командой `npm run walls:docs`. Правила находятся в [исторической модели](../yaroslavl-city/wall-history.js). [Обоснование дат и спорные места](yaroslavl-walls-sources.md).',
  '',
  'Координаты заданы в метрах на восток и север. У прясла наружная сторона слева по ходу от начала к концу. Даты в таблице показывают первую и последнюю остановки с данным обликом. Отсутствие показа может быть связано с недостатком данных. Оно само по себе не доказывает утрату.',
  '',
  '## Конструкции',
  '',
  '| Код | Облик | Длина × ширина × высота модуля, м |',
  '| --- | --- | --- |',
];
for (const [kind, { study }] of library) {
  const extents = [0, 1].map((axis) => {
    let low = Infinity,
      high = -Infinity;
    for (let i = axis; i < study.data.length; i += 4) {
      low = Math.min(low, study.data[i]);
      high = Math.max(high, study.data[i]);
    }
    return +(high - low).toFixed(2);
  });
  lines.push(
    '| ' + kind + ' | ' + constructions[kind] + ' | ' + [...extents, +study.top.toFixed(2)].join(' × ') + ' |'
  );
}
lines.push(
  '',
  'Длина модуля меняется при укладке на местности. У башен раннего мыса масштаб равен 0,76. Размеры и конструкция верха являются допущением.',
  '',
  '## Прясла и узлы',
  '',
  'В одной строке объединены последовательные номера одного прясла с общей судьбой. Для переноса оси указана новая точка. Номера в скобках обозначают годы смены состояния между остановками.',
  '',
  '| Участок | Публичные номера | Ось или точка | Остановки и модель | Источники |',
  '| --- | --- | --- | --- | --- |'
);
function describe(r) {
  const states = r.phases.map((p) => {
    const event = p.start !== p.first ? ' (' + p.start + ')' : '';
    return shape(p) + event + (p.point ? ' у ' + point(p.point) : '');
  });
  if (!states.length)
    states.push(
      profiles.redirects[r.id] ? 'Перенаправление к № ' + profiles.redirects[r.id] : 'Исключено из показа'
    );
  return states.join(' → ');
}
function row(r, ids) {
  const where = r.span
    ? point(r.span.a) + ' → ' + point(r.span.b)
    : point(r.point ?? profiles.objects[r.id].slice(9));
  r.refs.forEach((k) => refs.add(k));
  lines.push(
    '| ' +
      r.line +
      ' · ' +
      r.name +
      ' | ' +
      ids +
      ' | ' +
      where +
      ' | ' +
      describe(r) +
      ' | ' +
      r.refs.join(', ') +
      ' |'
  );
}
for (const { ids } of spans.values()) {
  for (let j = 0; j < ids.length;) {
    const first = j,
      r = records.get(ids[j++]);
    while (j < ids.length && describe(r) === describe(records.get(ids[j]))) j++;
    row(r, interval(ids[first], ids[j - 1]));
  }
}
for (const r of records.values()) if (!r.span) row(r, String(r.id));
lines.push(
  '',
  '## Именные объекты веб-издания',
  '',
  '| Объект | Номер | Положение | Остановки |',
  '| --- | --- | --- | --- |'
);
for (const [model, { row: id }] of Object.entries(edition.sites)) {
  if (
    !/^(vlas(-\d+|-turn|-timber|-bridge)?|semyon-.+|uglich(-gate|-bridge)?|frol-.+|volga(-gate|-1831)?|holy-gate|virgin|mikhail-tower|epiphany-tower)$/.test(
      model
    )
  )
    continue;
  const entry = profiles.objects[id];
  lines.push(
    '| ' +
      edition.models[model].name +
      ' | ' +
      id +
      ' | ' +
      point(entry.slice(9)) +
      ' | ' +
      interval(edition.calendar[entry[3]], edition.calendar[entry[4]]) +
      ' |'
  );
}
lines.push(
  '',
  '## Подходы',
  '',
  '| Участок | Период модели | Ширина, м | Ось |',
  '| --- | --- | --- | --- |'
);
for (const [start, end, key, width, path] of approaches)
  lines.push(
    '| ' + key + ' | ' + interval(start, end - 1) + ' | ' + width + ' | ' + path.map(point).join(' → ') + ' |'
  );
lines.push('', '## Источники', '');
for (const key of refs) lines.push('- ' + key + ' · ' + link(key));
const output = new URL('docs/yaroslavl-walls-register.md', root);
const content = lines.join('\n') + '\n';
if (process.argv.includes('--write')) writeFileSync(output, content);
else assert.ok(readFileSync(output, 'utf8') === content, 'Stale register. Run npm run walls:docs');
console.log(
  records.size + ' объектов · ' + spans.size + ' отрезков трасс · ' + edition.calendar.length + ' дат'
);
for (const [fileName, drawing] of [
  ['sections', sections()],
  ['terrain', terrainSections(records)],
]) {
  const svg = new URL('docs/fortifications/' + fileName + '.svg', root);
  if (process.argv.includes('--write')) writeFileSync(svg, drawing);
  else assert.ok(readFileSync(svg, 'utf8') === drawing, 'Stale sections. Run npm run walls:docs');
}
