import original from '../yaroslavl-walk/src/strelka/traces.json' with { type: 'json' };
import { sights, atlasLink, walkLink } from '../yaroslavl-walk/src/strelka/visits.ts';
import { length, tip } from './studio-strelka-paths.mjs';

const changes = {
  R01: 'Общая калитка сада привязана к оси столпа и звонницы. Поворот у дерева свободен.',
  R02: 'Конец перенесён от южной стены к первой ступени действующего портика лицея.',
  R03: 'Два коротких обхода проходят снаружи ограды Никольского двора и мимо липы.',
  R04: 'От конца R03 у сада лицея до южного въезда на Волжский мост.',
  R05: 'По настилу мимо арсенала. Ось совпадает с положением моста в остальных срезах атласа.',
  R06: 'От прежней развилки под общей аркой и вокруг башни. Последняя точка маршрута в метре от уреза воды.',
  R07: 'Исходная ось южнее звонницы. Оба стыка общие с R01 и R02.',
  R08: 'От той же калитки, что и R01, наружу между створками, затем к развилке R06.',
};
const obstacles = {
  tree: 'дерево',
  wall: 'контур',
  mesh: 'модель',
  shore: 'урез воды',
  pier: 'устой',
  rail: 'решётка',
};
const probes = {
  door: 'Дверь лицея',
  water: 'Волга',
  post: 'Столбик',
  fence: 'Ограда дома причта',
  rail: 'Решётка на настиле',
  pier: 'Устой моста',
};
const fmt = (x, n = 2) => Number(x.toFixed(n)).toFixed(n).replace('.', ',');
const point = ([x, y]) => fmt(x) + ' / ' + fmt(y);
const coordinate = ([x, y]) => [x, y].map((n) => Number(n.toFixed(5))).join(',');
const routeName = (t) => (t.route === 'spit' ? 'коса' : t.route);
const step = (t) => (t.mode === 'walk' ? 'шаг' : 'бег') + (t.reverse ? ' ←' : ' →');
const support = (t) => t.tiers.map((tier) => (tier === 'deck' ? 'настил' : 'земля')).join(' → ');
const obstacle = (t) => obstacles[t.object] + (t.owner ? ' `' + t.owner + '`' : '');
const pass = (t) => !t.stops.length;

export function journal({ routes, city, walk, records }) {
  const log = [];
  const clients = [
    ['Прогулка', walk],
    ['Атлас', city],
  ];
  const rows = (key) => clients.flatMap(([label, client]) => client[key].map((t) => [label, t]));
  function table(head, body) {
    for (const row of [head, head.map(() => '---'), ...body]) {
      if (row.length !== head.length || row.some((v) => v == null || String(v).includes('|')))
        throw Error('Invalid journal row');
      log.push('| ' + row.join(' | ') + ' |');
    }
    log.push('');
  }
  function section(title, ...lines) {
    log.push(title, '');
    for (const line of lines) log.push(line, '');
  }
  const controls = rows('controls');
  const stopped = controls.filter(([, t]) => !pass(t));
  const trials = rows('trials');
  const min = Math.min(...trials.map(([, t]) => t.gap));
  const head = Math.min(...trials.filter(([, t]) => t.route === 'R06').map(([, t]) => t.head));
  section(
    '# Проходы по Стрелке в 1911 году',
    '[Обзор района](strelka-1911.md) · [Линии движения](../yaroslavl-walk/src/strelka/trails.ts) · [Проверка](../scripts/studio-strelka-routes.mjs)',
    'В обоих клиентах пройдены все ' +
      trials.length +
      ' маршрута с учётом направлений и темпа. На исходных осях проходят ' +
      (controls.length - stopped.length) +
      ' из ' +
      controls.length +
      ' попыток. Минимальный боковой запас на рабочих линиях ' +
      fmt(min, 3) +
      ' м. Под сводом сверх роста и поправки на уклон остаётся не меньше ' +
      fmt(head, 3) +
      ' м.',
    'Эту ведомость формирует `npm run strelka:routes -- --write` из каталога `ownsite`. Команда `npm run strelka:routes` заново проходит район и сверяет документ. Для покадровой записи в новый файл добавьте `-- --trace /tmp/paths.json` к команде проверки. В каждом массиве `trace` хранятся восток, север, высота опоры и признак настила (0 или 1).',
    'Использованы собранный пакет прогулки и атлас в Chromium. Проверка передаёт команды движения в `World.step` и `Streets.move`. Частота 10 Гц, последний шаг отрезка укорочен. Радиус и скорость шага в прогулке 0,32 м и 2,16 м/с, в атласе 0,34 м и 2,90 м/с. Бег везде 5 м/с. Между звеньями положение и ярус сохраняются. Проходимость модели сама по себе не подтверждает доступность двора в 1911 году.'
  );
  section(
    '## Исходные и рабочие оси',
    'Все расстояния и высоты даны в метрах. Длина измерена в плане. Изменения касаются траекторий проверки и привязки подходов. [Исходные координаты](../yaroslavl-walk/src/strelka/traces.json) сохранены отдельно. В последнем столбце указана доля проходов по исходной линии в этой же сборке.'
  );
  table(
    ['Путь', 'Исходная', 'Рабочая', 'Разница', 'Решение', 'Прошли по исходной'],
    Object.entries(routes).map(([id, line]) => {
      const a = length(original[id]),
        b = length(line);
      return [
        id,
        fmt(a),
        fmt(b),
        fmt(b - a),
        changes[id],
        controls.filter(([, t]) => t.route === id && pass(t)).length + '/8',
      ];
    })
  );
  section(
    '### Координаты проходов',
    'В каждой паре сначала указан восток, затем север. Десятичный разделитель здесь точка. Координаты для воспроизведения округлены, точная линия вычисляется в `passages`. Дополнительный подход к мысу завершается на последней выбранной сухой точке, общей для обоих клиентов.'
  );
  for (const [id, line] of Object.entries({ ...routes, Коса: tip }))
    log.push('- ' + id + ' `' + line.map(coordinate).join(' ') + '`');
  log.push('');
  section(
    '## 64 прохода',
    'Стрелка вправо означает порядок точек в списке. В колонке опоры показана последовательность ярусов. Перепад — наибольшее изменение высоты за один шаг измерения. Зазор от края тела до ближайшего препятствия измерен на каждом кадре независимым [расчётом](../scripts/studio-strelka-clearance.mjs) по отрезкам, стволам, границам треугольников и нулевой изолинии рельефа. На R06 приведён также минимум по высоте. Допуск отклонения от линии и конечной точки 0,01 мм.'
  );
  function journeys(items) {
    table(
      [
        'Сцена',
        'Путь',
        'Темп',
        'Шагов',
        'Длина',
        'Опора',
        'Начало / конец по высоте',
        'Перепад',
        'Зазор',
        'Ближайшее препятствие',
        'Восток / север',
        'Над головой',
        'Остановок',
      ],
      items.map(([name, t]) => [
        name,
        routeName(t),
        step(t),
        t.steps,
        fmt(t.distance),
        support(t),
        fmt(t.start.h) + ' / ' + fmt(t.end.h),
        fmt(t.rise, 3),
        fmt(t.gap, 3),
        obstacle(t),
        point(t.point),
        t.head == null ? '—' : fmt(t.head, 3),
        t.stops.length,
      ])
    );
  }
  journeys(trials);
  section(
    '## Связки и спуск на косу',
    'Каждую связку прошли непрерывно в одном направлении и затем проверили в обратном. Общая точка R03 и R04 лежит в ' +
      point(routes.R04[0]) +
      '.'
  );
  journeys(rows('links'));
  section(
    '## Препятствия',
    'Попытка бега на максимально допустимом шаге времени. Зазор измерен при первом неполном шаге. В последней колонке указана конечная точка после повторного нажатия в том же направлении.'
  );
  table(
    ['Сцена', 'Проверка', 'Препятствие', 'Зазор', 'Восток / север'],
    rows('blocked').map(([name, t]) => [
      name,
      probes[t.kind],
      obstacle(t.obstacle),
      fmt(t.obstacle.gap, 3),
      point([t.end.x, t.end.y]),
    ])
  );
  section(
    '## Где прерываются архивные линии',
    'Записан первый шаг, на котором движение упёрлось в препятствие или сместилось вбок. Расстояние отсчитано до последнего полного шага. Препятствие определено на момент отклонения. В прогулке отдельно показан код контроллера.'
  );
  table(
    ['Сцена', 'Путь', 'Темп', 'Пройдено', 'Причина', 'Ближайшее препятствие', 'Восток / север'],
    stopped.map(([name, t]) => {
      const { reason, x, y, target } = t.stops[0];
      return [
        name,
        t.route,
        step(t),
        fmt(t.distance),
        reason === 'off axis' ? 'скольжение' : reason === 'start' ? 'занято начало' : '`' + reason + '`',
        t.obstacle ? obstacle(t.obstacle) : '—',
        point(x == null ? target : [x, y]),
      ];
    })
  );
  section(
    '## Точки осмотра',
    'Проверены допустимость опоры и отсутствие препятствия для тела. Пути открываются на локальном сервере. Направление дано в градусах от севера по часовой стрелке, положительный наклон направлен вниз.'
  );
  table(
    ['Зона', 'Место', 'Восток / север', 'Азимут / наклон', 'Прогулка', 'Атлас'],
    sights.map((s, i) => [
      'Z' + String(i + 1).padStart(2, '0'),
      s.name,
      point(s.view),
      point(s.view.slice(2)),
      '`' + walkLink(s) + '`',
      '`' + atlasLink(s) + '`',
    ])
  );
  const count = (key) => records.reduce((n, r) => n + r[key], 0);
  section(
    '## Совпадение геометрии',
    'Сверены ' +
      records.length +
      ' ключей, ' +
      count('rings') +
      ' замкнутых контуров и ' +
      count('vertices') +
      ' вершин подробной сетки и ' +
      count('reduced') +
      ' вершин для дальнего вида с учётом повторов в индексах. Максимальная разница координат между массивами отрисовки составляет ' +
      fmt(1000 * Math.max(...records.map((r) => r.delta)), 4) +
      ' мм при допуске 0,25 мм. Сравнение выполнено до передачи на видеокарту. Преобразования используют 32-битные числа с плавающей точкой.',
    'Для исходной геометрии без новой сетки проверяются привязки и доступные контуры. Для колокольни дополнительно проверены центр и высота. Результат не характеризует историческую точность. Номер строки в атласе учитывает вставки съёмки и относится только к текущей редакции.'
  );
  table(
    ['Ключ', 'ID прогулки', 'Строка атласа', 'Контуров', 'Вершин вблизи', 'Вдалеке', 'Макс. разница, мм'],
    records.map((r) => [
      '`' + r.key + '`',
      r.id,
      r.row,
      r.rings,
      r.vertices,
      r.reduced,
      r.vertices ? fmt(1000 * r.delta, 4) : '—',
    ])
  );
  return log.join('\n');
}
