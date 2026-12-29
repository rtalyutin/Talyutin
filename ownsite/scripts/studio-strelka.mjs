import assert from 'node:assert/strict';
import { furniture } from '../yaroslavl-walk/src/strelka/furniture.ts';
import {
  doorstep,
  interval,
  lantern,
  reviewSources,
  rows,
  zones,
} from '../yaroslavl-walk/src/strelka/plan.ts';
import portico from '../yaroslavl-walk/src/strelka/portico.json' with { type: 'json' };

const covers = {
  square: 'открытая площадь',
  court: 'двор',
  turf: 'дернина',
  worn: 'вытоптанная трава',
  bank: 'бровка',
  cart: 'проезд',
  foot: 'тропа',
  sand: 'песчаный подход',
  verge: 'трава у портика',
};
const round = (n) => Number(n.toFixed(3));
const coords = (points) => points.map(([x, y]) => `(${round(x)}, ${round(y)})`).join(' → ');
const line = ([x, y], [a, b]) => Math.hypot(a - x, b - y);
const period = ({ from, to }) => `[${from}, ${to})`;
const references = (item) => item.sources.map((k) => `[${k}][${k}]`).join(', ');
function area({ points, width }) {
  if (width) return width * points.slice(1).reduce((sum, p, i) => sum + line(points[i], p), 0);
  return (
    Math.abs(
      points.reduce((sum, [x, y], i) => {
        const [u, v] = points.at(i - 1);
        return sum + x * v - y * u;
      }, 0)
    ) * 0.5
  );
}

// Keep context, calibration and geometric quantities next to the executable
// plan. A changed coordinate, citation, or width must invalidate the table.
export function squareRegister(sources) {
  const text = [
    '# Соборная площадь в 1911 году. Рабочий план',
    '',
    'Справочник собирается командой `npm run walk:build` из [плана](../yaroslavl-walk/src/strelka/plan.ts), [подхода к портику](../yaroslavl-walk/src/strelka/portico.json) и [расстановки](../yaroslavl-walk/src/strelka/furniture.ts). Интерпретация снимков и порядок наложения описаны в [паспорте участка](strelka-1911.md).',
    '',
    'Координаты Y3D1 даны в метрах на восток и на север. Контуры замыкаются последней стороной. Интервал включает левую границу. Это время показа слоя. Дата съёмки указана отдельно. Точность записи координат нужна для воспроизведения модели.',
    '',
    '## Зоны и коридоры',
    '',
    'S для контура рассчитана по вершинам, для полосы — по длине оси и номинальной ширине. Это исходные площади до обрезки первым контуром, пересечения с постройками и растушёвки. Они перекрываются. Складывать их нельзя. Чем выше приоритет, тем позже нанесена маска.',
    '',
    '| ID | Покрытие | Приоритет | Интервал | Ширина, м | S, м² | Контур или ось | Достоверность и источники |',
    '| --- | --- | ---: | --- | ---: | ---: | --- | --- |',
  ];
  const comments = new Map();
  function evidence(item) {
    if (!comments.has(item.note)) comments.set(item.note, []);
    comments.get(item.note).push(item.id);
    return `${item.confidence} · ${references(item)}`;
  }
  for (const zone of zones) {
    text.push(
      `| ${zone.id} | ${covers[zone.cover]} | ${zone.priority} | ${period(zone)} | ${zone.width || '—'} | ${round(area(zone))} | ${coords(zone.points)} | ${evidence(zone)} |`
    );
  }
  text.push(
    '',
    '## Столбики и цепи',
    '',
    'Ряды заданы от первого до последнего основания включительно. Указана суммарная площадь круглых оснований по радиусам прилегания к грунту. Цепь имеет длину в плане, площадь земли под ней остаётся свободной. Все количества и расстояния относятся к модели.',
    '',
    '| ID | Интервал | Концы ряда | Столбики | Шаг, м | Пролёты с цепью | S, м² | Достоверность и источники |',
    '| --- | --- | --- | ---: | ---: | ---: | ---: | --- |'
  );
  const layout = furniture(() => 1, true);
  let offset = 0;
  const baseArea = ([, , r]) => Math.PI * r * r;
  for (const row of rows) {
    const count = row.spans + 1;
    const bases = layout.feet.slice(offset, offset + count);
    const total = bases.reduce((sum, t) => sum + baseArea(t), 0);
    text.push(
      `| ${row.id} | ${period(row)} | ${coords([row.a, row.b])} | ${count} | ${round(line(row.a, row.b) / row.spans)} | ${row.linked ? row.spans : 0} | ${round(total)} | ${evidence(row)} |`
    );
    offset += count;
  }
  assert.equal(offset, layout.posts.length);
  text.push(
    '',
    '## Свет и вход',
    '',
    '| ID | Интервал | Опора или контур ступеней | S, м² | Достоверность и источники |',
    '| --- | --- | --- | ---: | --- |',
    `| ${lantern.id} | ${period(lantern)} | ${coords([lantern.at])} | ${round(baseArea(layout.feet[offset]))} | ${evidence(lantern)} |`,
    `| ${doorstep.id} | ${period(doorstep)} | ${coords(layout.steps)} | ${round(area({ points: layout.steps }))} | ${evidence(doorstep)} |`,
    `| portico-light | ${period(interval)} | ${coords([portico.lamp])} | ${round(baseArea(layout.feet[offset + 1]))} | B · [prokudin][prokudin], [pv663881][pv663881] |`,
    '',
    '## Сопряжение с портиком',
    '',
    'Уже существующий [уличный слой](yaroslavl-streets.md) определяет календарь и положение фонаря справа от входа. Для отдельной прогулки ниже указан только интервал заимствования. Приблизительные ширины и оси опираются на [вид 1910 года][prokudin] и [открытку][pv663881], уровень B. Две кромки разделены проходом перед лестницей.',
    '',
    '| ID улицы | Покрытие | Интервал | Ширина, м | S, м² | Ось |',
    '| --- | --- | --- | ---: | ---: | --- |'
  );
  for (const way of portico.ways)
    text.push(
      `| ${way.id} | ${covers[way.cover]} | ${period(interval)} | ${way.width} | ${round(area(way))} | ${coords(way.points)} |`
    );
  text.push('', '## Пояснения', '');
  for (const [note, ids] of comments) text.push(`- **${ids.join(', ')}**. ${note}`);
  text.push('', '## Источники', '');
  for (const key of reviewSources) {
    const [label, url] = sources[key];
    assert.ok(url.startsWith('https://'), key);
    text.push(`- [${label}][${key}]`);
  }
  text.push('');
  for (const key of reviewSources) text.push(`[${key}]: ${sources[key][1]}`);
  return text.join('\n') + '\n';
}
