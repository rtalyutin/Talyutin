import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { checkedUrl } from './studio-strelka-research.mjs';
import { attachments } from '../yaroslavl-walk/src/strelka/anchors.ts';
import { sights, walkLink } from '../yaroslavl-walk/src/strelka/visits.ts';
import { passes } from '../yaroslavl-walk/src/contract.ts';

const outcomes = ['Реализовано', 'Уже соответствовало', 'Исключено по сценарию', 'Заблокировано'];
const keys = new Set([...attachments, ...passes, 'firewood-1910', 'boat', 'sail']);
const test =
  /^(?:yaroslavl-walk\/spec\/[a-z-]+\.ts|scripts\/studio-strelka-[a-z-]+\.mjs|test\/studio-strelka-[a-z-]+\.test\.mjs)$/;
const source =
  /^(?:yaroslavl-walk\/src\/(?:strelka\/)?[a-z-]+\.ts|yaroslavl-city\/[a-z-]+\.js|scripts\/studio-strelka-[a-z-]+\.mjs)$/;

function narrative(text, id) {
  assert(typeof text === 'string' && text.trim().length > 12 && !/[<>|\n\r[\]`]/.test(text), id);
}

// An application can describe several related quantities. After expansion
// every code must appear exactly once, including constraints with no mesh.
export function applicationsFor({ tasks, parameters }, records) {
  assert.deepEqual(Object.keys(records), Object.keys(tasks).sort(), 'Incomplete implementation ledger');
  const links = new Map();
  for (const [id, r] of Object.entries(records)) {
    assert(outcomes.includes(r.status), id);
    assert.equal(r.status === outcomes[2], tasks[id].mode === 'Сценарий', id);
    if (r.status === outcomes[3]) for (const k of ['resource', 'mode', 'next']) narrative(r[k], id);
    for (const k of ['walk', 'atlas', 'deviation']) narrative(r[k], id);
    for (const k of ['keys', 'modules', 'tests']) {
      const entries = r[k];
      assert(
        Array.isArray(entries) && entries.length > 0 && entries.length === new Set(entries).size,
        id + '/' + k
      );
      for (const token of entries) {
        assert(
          typeof token === 'string' &&
            (k === 'keys' ? keys.has(token) : (k === 'tests' ? test : source).test(token)),
          id + '/' + token
        );
      }
    }
    assert(r.applications && typeof r.applications === 'object' && !Array.isArray(r.applications), id);
    for (const [group, why] of Object.entries(r.applications)) {
      assert.match(group, /^\d{2}( \d{2})*$/);
      narrative(why, id);
      for (const suffix of group.split(' ')) {
        const key = id + '.' + suffix;
        assert(Object.hasOwn(parameters, key) && !links.has(key), key);
        links.set(key, why);
      }
    }
  }
  for (const id of Object.keys(parameters)) assert(links.has(id), 'Unaccounted dimension ' + id);
  return links;
}

const code = (v) => '`' + v + '`';
const label = (v) => String(v).replaceAll('|', '&#124;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const metres = (value) => String(value).replace('.', ',').replace('-', '−');
const local = (paths) => paths.map((p) => '[' + p.split('/').at(-1) + '](../' + p + ')').join(' · ');
const sourceLink = (r, id) => '[' + id + '](<' + checkedUrl(r.references[id].url) + '>)';
const ids = (parameters, id) =>
  Object.keys(parameters)
    .filter((k) => k.startsWith(id + '.'))
    .sort();
const number = (i) => String(i + 1).padStart(2, '0');
const overview =
  '[Как запустить и повторить проверку](strelka-1911.md) · [Проходы в двух сценах](strelka-1911-routes.md)';

// Both reports live next to the code, outside the two public manifests.
export function renderLedger(research, records) {
  const links = applicationsFor(research, records);
  const { tasks, parameters } = research,
    taskIds = Object.keys(tasks).sort();
  const completed = taskIds.filter((k) => records[k].status !== outcomes[3]);
  const severe = completed.filter((k) => tasks[k].priority === 'P0');
  assert.equal(sights.length, 12);
  const counts = outcomes.map(
    (status) => status + ' — ' + taskIds.filter((k) => records[k].status === status).length
  );
  const decisions = [
    '# Стрелка летом 1911 года. Ведомость решений',
    '',
    overview + ' · [Все размеры](strelka-1911-dimensions.md)',
    '',
    'Подготовлено ' +
      completed.length +
      ' из ' +
      taskIds.length +
      ' решений, в том числе ' +
      severe.length +
      ' из 18 с приоритетом P0. В обеих сценах доступны ' +
      sights.length +
      ' точек осмотра. Инженерный статус относится к рабочей версии. Историческая оценка исследования сохранена отдельно.',
    '',
    counts.join(' · '),
    '',
    'Результаты сгруппированы по точкам осмотра. Внутри каждой зоны даны ссылки на код и проверки. В разделе «Материалы» идентификаторы наблюдений относятся к таблице ' +
      code('observations.csv') +
      ', ссылки ведут к описаниям источников.',
    '',
    '| Зона | Точка осмотра | Задачи | Размеров |',
    '| --- | --- | --- | --- |',
  ];
  const details = [
    '# Стрелка летом 1911 года. Расчётные размеры',
    '',
    '[Ведомость решений](strelka-1911-results.md) · ' + overview,
    '',
    'Все ' +
      links.size +
      ' строк выведены из [проверенного реестра](../yaroslavl-walk/research/register.json). В таблицах указаны номинал, нижняя и верхняя границы, затем отклонения вниз и вверх. Для значений с одной точной границей одно из отклонений равно нулю. Отрицательные отсчёты сохраняют направление оси.',
    '',
    'Для 195 основных значений приведено применение в сцене или проверка существующего размера. 29 контрольных значений сверяются отдельно. 28 сценарных значений и одна альтернативная высота не создают объектов в летнем виде. Класс A, B или C относится к свидетельству для этого параметра.',
    '',
    'Связи с кодом и тестами задаёт [карта применения](../yaroslavl-walk/research/implementation.json). Меняйте её вместе с моделью. Оба документа пересобирает ' +
      code('npm run walk:build') +
      '.',
    '',
  ];
  for (const [i, s] of sights.entries()) {
    const zone = 'Z' + number(i);
    const members = taskIds.filter((k) => tasks[k].zone === zone);
    assert.equal(members.length, 3, zone);
    const n = members.reduce((sum, k) => sum + ids(parameters, k).length, 0);
    decisions.push(
      '| [' +
        zone +
        '](#' +
        zone.toLowerCase() +
        ') | ' +
        s.name +
        ' | ' +
        members.join(' · ') +
        ' | ' +
        n +
        ' |'
    );
    details.push(
      '**' + zone + '** ' + members.map((k) => '[' + k + '](#' + k.toLowerCase() + ')').join(' · '),
      ''
    );
  }
  decisions.push(
    '',
    'Ссылки на камеры рассчитаны на локальный сервер по адресу ' +
      code('http://127.0.0.1:4173') +
      '. Пары снимков создаёт ' +
      code('npm run strelka:views') +
      '. Геоданные © [участники OpenStreetMap](https://www.openstreetmap.org/copyright) под [ODbL](https://opendatacommons.org/licenses/odbl/1-0/).',
    ''
  );
  for (const [i, s] of sights.entries()) {
    const zone = 'Z' + number(i),
      [x, y, h, t] = s.view;
    const origin = 'http://127.0.0.1:4173';
    const walk = walkLink(s).replace('#', '?quality=standard#');
    const atlas = '/yaroslavl#year=1911&labels=0&camera=' + [x, y, 60, h, t, 1].join(',');
    decisions.push(
      '## ' + zone,
      '',
      '**' + s.name + '** · [Прогулка](' + origin + walk + ') · [Атлас](' + origin + atlas + ')',
      '',
      'Камера ' +
        code(s.view.join(', ')) +
        ' задаёт восток, север, азимут и наклон. Снимки ' +
        code(zone + '-walk-after.png') +
        ' и ' +
        code(zone + '-atlas-after.png') +
        '.',
      ''
    );
    for (const id of taskIds.filter((k) => tasks[k].zone === zone)) {
      const choice = tasks[id],
        r = records[id],
        list = ids(parameters, id);
      const objects = [...new Set(list.map((k) => parameters[k].object))];
      decisions.push(
        '### ' + id,
        '',
        '**' +
          choice.subject +
          '** · ' +
          choice.priority +
          ' · **' +
          r.status +
          '** · [Размеры и применение](strelka-1911-dimensions.md#' +
          id.toLowerCase() +
          ')',
        '',
        '| Проверка | Результат |',
        '| --- | --- |',
        '| Прогулка | ' + r.walk + ' |',
        '| Атлас | ' + r.atlas + ' |',
        '| Привязка и отклонения | ' + r.deviation + ' |',
        '| Объекты | ' + objects.map(code).join(' · ') + ' |',
        '| Ключи и слои | ' + r.keys.map(code).join(' · ') + ' |',
        '| Реализация | ' + local(r.modules) + ' |',
        '| Проверки | ' + local(r.tests) + ' |',
        '',
        '**Исследование** · ' + choice.historical + ' · ' + choice.mode + ' · ' + choice.confidence,
        '',
        '- **Выбор.** ' + label(choice.choice),
        '- **Свидетельство.** ' + label(choice.fact),
        '- **Допущение.** ' + label(choice.hypothesis),
        '- **Ограничение.** ' + label(choice.limit),
        '',
        '**Материалы** · ' +
          code(choice.observations) +
          ' · ' +
          choice.refs.map((k) => sourceLink(research, k)).join(' · '),
        ''
      );
      if (r.status === outcomes[3]) decisions.push(r.resource + ' ' + r.mode + ' ' + r.next, '');
      details.push(
        '## ' + id,
        '',
        '[' + zone + ' · ' + choice.subject + '](strelka-1911-results.md#' + id.toLowerCase() + ')',
        '',
        '| ID и объект | Величина | Номинал и границы | Отклонения | Роль и класс | Основание и оговорка | Применение или причина исключения |',
        '| --- | --- | --- | --- | --- | --- | --- |'
      );
      for (const k of list) {
        const p = parameters[k];
        details.push(
          '| ' +
            [
              code(k) + ' ' + code(p.object),
              label(p.dimension) + ' (' + p.unit + ')',
              '**' + metres(p.nominal) + '** (' + metres(p.minimum) + '…' + metres(p.maximum) + ')',
              '−' + metres(p.minus) + ' / +' + metres(p.plus),
              p.role + ' · ' + p.confidence,
              code(p.basis) + ' ' + label(p.note),
              links.get(k),
            ].join(' | ') +
            ' |'
        );
      }
      details.push('');
    }
  }
  return {
    'strelka-1911-results.md': decisions.join('\n'),
    'strelka-1911-dimensions.md': details.join('\n'),
  };
}

export async function ledger(research) {
  const url = new URL('../yaroslavl-walk/research/implementation.json', import.meta.url);
  const text = await readFile(url, 'utf8');
  const records = JSON.parse(text);
  // Reject duplicate object keys before the parsed ledger can mask them.
  assert.equal(text, JSON.stringify(records, null, 2) + '\n', 'Non-canonical implementation records');
  return renderLedger(research, records);
}
