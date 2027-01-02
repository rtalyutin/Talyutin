import { frolGateStart, frolGateEnd, zelyEnd } from './frol-calendar.js';
import { endOfBishopWall, greenGate, nicholasGate, precincts } from './wall-precincts.js';

// Coordinates are metres east and north in the Y3D1 frame. Closed paths run clockwise.
// Public slots belong to the paired 312-date edition, not to the Python film.
export const profileHash = '9a98b2405d1f0ae00c15868abc13b2a4bbf764225fa852f311cbdd09d7fc84f8';
export const calendarHash = '0007759092d532333913e9bb3cc32516a42f923fa8d4cadcd426b4e92c6ead30';
export const earlyRing = [
  [618, -311],
  [680, -195],
  [749, -218],
  [796, -345],
  [759, -385],
  [671, -346],
  [618, -311],
];
export const stoneBank = [
  [-39, -265],
  [-113, -185],
  [-248, -32],
  [-300.3, 40],
  [-316, 153],
  [-288, 254],
  [-250, 357],
  [-215, 444],
  [-174, 538],
  [-87, 713],
  [7, 779],
  [106, 824],
  [169, 830],
];
const kremlin = [
  [432, -313],
  [481, -223],
  [572, -123],
  [679, -15],
  [715, -74],
  [768, -184],
  [814, -329],
  [803, -389],
  [752, -398],
  [656, -352],
  [540, -316],
  [432, -313],
];
const town = [
  [-39, -265],
  [-153, -143],
  [-250, -52],
  [-300, 40],
  [-315, 147],
  [-310, 222],
  [-282, 351],
  [-241, 464],
  [-166, 623],
  [-87, 713],
  [13, 765],
  [117, 806],
  [169, 830],
  [223, 753],
  [295, 627],
  [341, 523],
  [432, 377],
  [501, 248],
  [572, 147],
  [662, 19],
  [569, -95],
  [478, -208],
  [419, -300],
  [306, -284],
  [190, -296],
  [92, -356],
  [-39, -265],
];
const abbey = [
  [-149, -478],
  [-155, -332],
  [-72, -302],
  [-39, -265],
  [92, -356],
  [13, -453],
  [-4, -467],
  [-108, -489],
  [-149, -478],
];
const cape = 'Укрепление на мысу',
  fort = 'Рубленый город',
  outer = 'Земляной город',
  spas = 'Спасский монастырь';
const early = ['engovatova', 'dig', 'rampart'],
  inner = ['fort', 'fire1711', 'ravine'],
  land = ['wall', 'plan18', 'streets'],
  stone = ['spasHistory', 'museum', 'plan18', 'plan11'];
const conjecture = 'Положение и размеры приблизительны. Верх показан по аналогии.';
const burnt = 'Локализация потерь и срок ремонта условны. Пожар не означает исчезновения всей линии.';
const after =
  'На панораме 1731 года берег виден с разрывами. Сплошная деревянная ограда после пожара 1658 года здесь не подтверждена.';
const ramp =
  'План XVIII века позволяет проверить положение башен, но не датирует слом. Сроки работ и форма верха в модели условны.';
const cloister =
  'Каменная ограда возводилась в 1550–1580 годах и усиливалась в XVII веке. Очерёдность отдельных прясел и их высота условны.';
export const wallSources = {
  spasskyGuide: [
    'Ярославский музей-заповедник · схема ансамбля и входы',
    'https://yarkremlin.ru/upload/medialibrary/4f8/4f81292790366cdd173833b73c0eee7e.pdf',
  ],
  museumHistory: ['Ярославский музей-заповедник · история музея', 'https://yarkremlin.ru/museum/history/'],
  waterGateRegister: [
    'ЕГРОКН · Водяные ворота',
    'https://ru-monuments.toolforge.org/get_info.php?id=762110003750176',
  ],
  waterGate: ['Контур Водяных ворот · OpenStreetMap', 'https://www.openstreetmap.org/way/617223486'],
  museumEntrance: ['Пешеходный подход к входу · OpenStreetMap', 'https://www.openstreetmap.org/way/45013535'],
  trefoleva: [
    'Предмет охраны · Южная стена с воротами',
    'https://ru-monuments.toolforge.org/get_info.php?id=761811357560055',
  ],
  pokrovPhoto: [
    'Восточная стена у Покровской церкви · фотография',
    'https://commons.wikimedia.org/wiki/File:Восточная_стена_с_воротами_у_Покровской_церкви_Казанского_монастыря.jpg',
  ],
  medveditsaDig: [
    'А. В. Энговатова · укрепления древнего Ярославля, с. 92–95',
    'https://www.drevnyaya.ru/vyp/2019_4/part_8.pdf#page=2',
  ],
  census1668: [
    'Д. Н. Чекмасов, ГАЯО · переписная книга 1668 года, стб. 241–243',
    'https://www.yararchive.ru/publications/details/506/',
  ],
  zelyPayment: [
    'ГАЯО · журнал городской думы от 27 июня 1803 года, док. 5',
    'https://www.yararchive.ru/elib/книги/Из%20истории%20городского%20управления%20Ярославля/06-protasovai.pdf#page=11',
  ],
  inventory: [
    'Описание города Ярославля начала XVIII века · с. 50',
    'https://books.google.com/books?id=eAwFAAAAYAAJ&pg=RA2-PA50',
  ],
  townStudy: [
    'Э. Д. Добровольская, Б. В. Гнедовский · Ярославль. Тутаев',
    'https://coollib.com/b/257622-ella-dmitrievna-dobrovolskaya-yaroslavl-tutaev/read',
  ],
  bishops: [
    'И. В. Иванова · Митрополичьи палаты',
    'https://yarwiki.ru/article/2076/mitropolichi-palaty-v-yaroslavle',
  ],
  novikov: [
    'С. Е. Новиков · Реконструкция Власьевских ворот',
    'https://www.yarwiki.ru/uploaded/f/d/fddc796ca1e14f6dc8d7652f2e7ca551-1000.jpg',
  ],
  parishPhoto: [
    'Ограда Власьевской церкви · историческая фотография',
    'https://yarwiki.ru/uploaded/7/d/7dca9b0abf8160e843f7c659e0370d6e-1000.jpg',
  ],
  kazanWalls: [
    'А. В. Григорьев, А. И. Шемякин · Казанский женский монастырь',
    'https://yarwiki.ru/article/132/monastyr-kazanskij-zhenskij-v-yaroslavle',
  ],
  kazanRegister: [
    'Казанский монастырь · перечень объектов культурного наследия',
    'https://ru-monuments.toolforge.org/get_info.php?id=761821357560005',
  ],
  view1731: [
    'А. Ростовцев · Панорама Ярославля, 1731',
    'https://commons.wikimedia.org/wiki/File:Yaroslavl,_1731.jpg',
  ],
  nomination: [
    'Номинационное досье ЮНЕСКО № 1170 · с. 7, 13–17',
    'https://whc.unesco.org/uploads/nominations/1170.pdf#page=17',
  ],
  fires: [
    'А. И. Шемякин · Ярославские пожары',
    'https://yarwiki.ru/article/1047/yaroslavskie-pozhary-v-xiii-xviii-vv',
  ],
};
export const constructions = {
  'kazan-arch': 'Арочный въезд с калиткой',
  'kazan-gate': 'Прямоугольный въезд в монастырской стене',
  'kazan-wall': 'Каменная ограда с арочными нишами',
  'kazan-tower': 'Двухэтажная угловая башня монастыря',
  estate: 'Каменная ограда с проёмами под двускатной кровлей',
  'estate-gate': 'Каменные въездные ворота с аркой',
  leonty: 'Одноглавая домовая церковь',
  enclosure: 'Каменная монастырская ограда',
  parish: 'Каменная ограда с решёткой',
  'parish-gate': 'Каменные арочные ворота',
  ravine: 'Короткая городская стена с неизвестным материалом',
  'round-turret': 'Угловая башенка ограды',
  early: 'Деревянные клети с засыпкой и частоколом',
  logs: 'Рубленая стена с боевым ходом',
  'frol-arch': 'Деревянный проезд под боевым ходом',
  timber: 'Деревянная ограда',
  remnant: 'Остатки сгоревшей деревянной стены',
  masonry: 'Каменная стена с галереей',
  'low-masonry': 'Пониженная каменная ограда',
  'museum-arch': 'Проход под галереей к музейному двору',
  'water-arch': 'Водяные ворота со сводчатым проездом к Которосли',
  watch: 'Глухая деревянная башня',
  gate: 'Деревянные ворота',
  'stone-watch': 'Каменная башня с деревянным шатром',
  'stone-cap': 'Каменная башня с низкой кровлей',
  'stone-watch-gate': 'Каменные ворота под шатром',
  'stone-gate': 'Каменные ворота с низкой кровлей',
};
const direction = ([x, y], [u, v]) => Math.atan2(v - y, u - x);
const mix = ([x, y], [u, v], t) => [x + (u - x) * t, y + (v - y) * t];
function phase(start, end, kind, reason = '', scale = 1) {
  return { start, end, kind, reason, scale };
}
export function phaseAt(record, year) {
  return record?.phases.find((p) => p.start <= year && year < p.end);
}
function states(start, end, kind, losses = []) {
  const result = [];
  let since = start;
  for (const [fire, repair] of losses) {
    if (fire < since || fire >= end) continue;
    if (since < fire) result.push(phase(since, fire, kind));
    result.push(phase(fire, Math.min(end, repair), 'remnant', burnt));
    since = repair;
  }
  if (since < end) result.push(phase(since, end, kind));
  return result;
}
function towerPhases(start, end, gate = false, cap = 1711) {
  const roof = gate ? 'stone-watch-gate' : 'stone-watch';
  return [
    phase(start, cap, roof),
    phase(
      cap,
      end,
      gate ? 'stone-gate' : 'stone-cap',
      'Низкая кровля обозначает неизвестное завершение. Утрата шатра в 1711 году документирована у Власьевской башни, для соседних башен это допущение.'
    ),
  ];
}
function corner(path, i) {
  const n = path.length - 1,
    prev = path[(i + n - 1) % n],
    dest = path[(i + 1) % n];
  const before = direction(prev, path[i]),
    after = direction(path[i], dest);
  return Math.atan2(Math.sin(before) + Math.sin(after), Math.cos(before) + Math.cos(after));
}
function verify(ok, id) {
  if (!ok) throw new Error('Несовместимый реестр укреплений · ' + id);
}

// Never edit the binary profiles. The catalogue, renderer and inspection all
// read this same derived index. An empty phase list keeps a retired URL usable.
export function wallHistory(profiles, edition) {
  const years = edition.calendar;
  verify(
    edition.assets['profiles.bin'] === profileHash &&
      profiles.objects.length === edition.count + 1 &&
      edition.city.count === edition.count &&
      years.length === 312 &&
      years[0] === 1010 &&
      years.at(-1) === 2026,
    'Y3D1'
  );
  const records = new Map(),
    byRow = new WeakMap(),
    objects = profiles.objects.slice();
  const spans = new Map();
  function add(id, model, line, name, refs, note, phases, placement) {
    const row = objects[id];
    verify(
      row?.[0] === model &&
        row[6] ===
          (line === spas ? 'cloister' : placement?.site && line !== outer ? 'precinct' : 'defence') &&
        !records.has(id) &&
        !profiles.gaps[id],
      id
    );
    if (profiles.redirects[id]) phases = [];
    const compiled = phases.map((p, i) => {
      verify(
        p.start < p.end && (!i || phases[i - 1].end === p.start) && Object.hasOwn(constructions, p.kind),
        id
      );
      const first = years.findIndex((y) => y >= p.start),
        last = years.findLastIndex((y) => y < p.end);
      verify(first >= 0 && last >= first, id);
      return { ...p, first: years[first], last: years[last] };
    });
    const point = placement?.point ?? row.slice(9);
    const from = compiled[0]?.start ?? row[1],
      to = compiled.at(-1)?.end ?? from;
    const first = years.findIndex((y) => y >= from && y < to),
      last = first < 0 ? -1 : years.findLastIndex((y) => y < to);
    const copy = [
      model,
      from,
      to,
      first,
      last,
      first < 0 ? -1 : Math.max(first, Math.min(last, row[5])),
      ...row.slice(6, 9),
      ...point,
    ];
    objects[id] = copy;
    const entry = { id, line, name, refs, note, phases: compiled, ...placement };
    records.set(id, entry);
    byRow.set(copy, entry);
  }
  // ID order follows Scene.wall. Check each segment centre before attaching
  // geometry, even when two adjacent records happen to have identical models.
  function trace(path, firstId, lastId, pitch, model, line, refs, select) {
    let id = firstId;
    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i],
        b = path[i + 1],
        length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const count = Math.max(1, Math.round(length / pitch));
      const span = { id: firstId + '-' + i, a, b, line, length, yaw: direction(a, b) + Math.PI, ids: [] };
      spans.set(span.id, span);
      for (let j = 0; j < count; j++, id++) {
        const [x, y] = mix(a, b, (j + 0.5) / count);
        verify(Math.hypot(objects[id][9] - x, objects[id][10] - y) < 0.09, id);
        const [name, note, phases, left = 0, right = 0, sources = refs] = select(i, id, j, count);
        span.ids.push(id);
        add(id, model, line, name, sources, note, phases, { span, j, count, left, right });
      }
    }
    verify(id === lastId + 1, firstId);
  }
  function tower(id, line, path, i, refs, note, phases, name, model = 'tower', yaw = corner(path, i)) {
    add(id, model, line, name, refs, note, phases, { point: path[i], yaw });
  }
  const exposed =
    'Трасса, верх и привязка к традиционной дате основания условны. Археологи нашли остатки дерево-земляных укреплений XI века.';
  trace(earlyRing, 31756, 31824, 8, 'stockade', cape, early, (i) => [
    i === 0 ? 'Напольная сторона мыса' : 'Береговая сторона мыса',
    exposed,
    [phase(1010, 1218, 'early')],
    i % 2 === 0 ? 2.7 : 0,
    i % 2 === 1 ? 2.7 : 0,
  ]);
  for (const [i, id] of [
    [0, 14545],
    [2, 41728],
    [4, 41729],
  ])
    tower(
      id,
      cape,
      earlyRing,
      i,
      early,
      exposed,
      [phase(1010, 1218, i ? 'watch' : 'gate', '', 0.76)],
      i ? 'Дозор на мысу' : 'Въезд на мыс',
      i ? 'tower' : 'gate'
    );
  const ravineRefs = ['medveditsaDig', 'census1668', 'fires'];
  const frolEntry =
    'Проезд со стороны переправы показан условно. Перепись 1668 года даёт число башен до пожара, но не указывает место въезда.';
  trace(kremlin, 14553, 14686, 8.77, 'gorodnya', fort, [...inner, 'fires'], (i, id) => {
    const losses = i === 0 ? [[1221, 1224]] : i === 1 ? [[1238, 1240]] : i === 8 ? [[1501, 1504]] : [];
    const phases = states(1218, id === 14574 ? frolGateStart : frolGateEnd, 'logs', losses);
    if (id === 14574) phases.push(phase(frolGateStart, frolGateEnd, 'frol-arch', frolEntry));
    return [
      i < 3 ? 'У Медведицкого оврага' : i < 7 ? 'Волжская сторона' : 'Которосльская сторона',
      id === 14574
        ? 'До 1536 года здесь показано прясло. Положение и дата появления проезда к мосту предположительны.'
        : 'Расширение с 1218 года принято по хронологии атласа. ' + conjecture,
      phases,
      3.45,
      3.45,
      i < 3 ? ravineRefs : undefined,
    ];
  });
  [41730, 14546, 41731, 41732, 41733, 41734, 41735, 41736, 41737, 14547, 41738].forEach((id, i) => {
    if (id === 14546) {
      // The old tower is 85 m off the crossing. Do not depict a third
      // entrance when the bridge approach becomes passable at 14574.
      tower(
        id,
        fort,
        kremlin,
        i,
        ravineRefs,
        'Место башни условно. Ось Фроловского моста проходит примерно в 85 м отсюда. Смена назначения в 1536 году принята для реконструкции.',
        [
          phase(
            1218,
            frolGateStart,
            'gate',
            'Условный въезд со стороны оврага до появления переправы в модели.'
          ),
          phase(frolGateStart, frolGateEnd, 'watch', 'Проезд показан восточнее, в стене у настила.'),
        ],
        'Башня у Медведицкого оврага',
        'gate'
      );
      return;
    }
    const gate = i === 9;
    tower(
      id,
      fort,
      kremlin,
      i,
      i <= 3 ? ravineRefs : inner,
      conjecture,
      [phase(1218, frolGateEnd, gate ? 'gate' : 'watch')],
      gate ? 'Проездная башня' : 'Глухая башня',
      gate ? 'gate' : 'tower'
    );
  });
  trace(town, 14687, 15062, 8.77, 'gorodnya', outer, [...land, 'fires'], (i, id, j, n) => {
    const name =
      i < 12
        ? 'На городовом валу'
        : i < 19
          ? 'Волжский берег'
          : i < 22
            ? 'У Медведицкого оврага'
            : i < 25
              ? 'Вдоль Которосли'
              : 'Общее прясло у монастыря';
    if (i >= 19 && i < 22)
      return [
        name,
        'Вторая линия вдоль оврага на стороне посада не подтверждена. Деревянная стена показана по бровке Рубленого города.',
        [],
        0,
        0,
        ravineRefs,
      ];
    if (i === 25) return [name, 'Эту линию защищала ограда монастыря. Второй ряд исключён.', []];
    const losses = i === 0 || i === 1 ? [[1536, 1540]] : [];
    const list = states(1536, 1658, 'logs', losses);
    if (i === 4 && j < n / 2) list.push(phase(1658, 1659, 'remnant', burnt));
    return [
      name,
      'В 1536 году укрепления уже упоминаются. Расстановка по описи 1648 года приблизительна. ' + conjecture,
      list,
      3.6,
      3.6,
    ];
  });
  // Do not infer a second ring along the ravine from the redirected rows.
  for (const [id, end, path, line] of [
    [31825, 31972, kremlin, fort],
    [31973, 32382, town, outer],
  ]) {
    trace(path, id, end, 8, 'stockade', line, [...land, 'view1731'], (i) => [
      i === 25 ? 'Общее прясло у монастыря' : 'Прежняя линия частокола',
      i === 25 ? 'Общая стена показана в составе монастыря.' : after,
      [],
    ]);
  }
  const townNodes = [
    null,
    41746,
    41747,
    42587,
    41748,
    41749,
    41750,
    41751,
    41752,
    14550,
    41753,
    41754,
    41755,
    41756,
    41757,
    41758,
    41759,
    41760,
    41761,
    null,
    41762,
    41763,
    41764,
    41765,
    41766,
  ];
  const later = new Map([
    [41746, [1, 1663, 1795]],
    [41749, [5, 1665, 1780]],
    [41751, [7, 1663, 1785]],
    [41752, [8, 1663, 1780]],
    [41765, [23, 1665, 1785]],
  ]);
  townNodes.forEach((id, i) => {
    if (!id || id === 42587) return;
    if (id === 41762 || id === 41763) {
      tower(
        id,
        outer,
        town,
        i,
        ravineRefs,
        'Соседние прясла второй линии исключены. Отдельная башня на склоне и её основание не подтверждены источниками.',
        [],
        'Предполагаемая башня у оврага'
      );
      return;
    }
    const gate = i === 9 || i === 22;
    const phases = [phase(1536, 1658, gate ? 'gate' : 'watch')];
    const future = later.get(id);
    if (future) phases.push(phase(1658, future[1], 'remnant', burnt), ...towerPhases(future[1], future[2]));
    tower(
      id,
      outer,
      town,
      i,
      land,
      future ? ramp : conjecture,
      phases,
      gate ? 'Проездная башня' : 'Глухая башня',
      i === 9 ? 'gate' : 'tower'
    );
    if (future)
      for (const p of records.get(id).phases)
        if (p.start >= future[1])
          p.point =
            id === 41752
              ? mix(stoneBank[8], stoneBank[9], 0.5)
              : future[0] === 23
                ? town[23]
                : stoneBank[future[0]];
  });
  add(14551, 'gate', outer, 'Власьевские ворота', land, conjecture, []);
  // Blind towers are attached to plan marks, not distributed at regular
  // intervals. Loss dates without a measured terminus are display bounds.
  for (const [id, i, start, end] of [
    [3233, 2, 1663, 1788],
    [3234, 4, 1660, 1810],
    [3235, 6, 1663, 1758],
    [3236, 8, 1665, 1790],
    [3238, 10, 1663, 1795],
    [3239, 11, 1665, 1785],
  ]) {
    tower(
      id,
      outer,
      stoneBank,
      i,
      [...land, 'view1731', 'nomination'],
      ramp +
        (id === 3239
          ? ' Знак на плане расположен западнее прежнего угла. Вдоль Волги частокол не показан.'
          : '') +
        (id === 3235
          ? ' В 1758 году башню передали Казанскому монастырю. Отождествление с этим знаком предположительно.'
          : ''),
      towerPhases(start, end),
      i >= 10 ? 'Башня на валу у Волги' : 'Глухая башня на валу',
      'angle_tower'
    );
  }
  for (const id of [3237, 3240, 3241, 3242, 3243])
    add(id, 'angle_tower', outer, 'Предполагаемая башня', [...land, 'view1731'], after, []);
  for (const [id, i, gate, start, end] of [
    [3244, 22, true, 1663, zelyEnd],
    [3245, 24, false, 1665, 1790],
  ])
    tower(
      id,
      outer,
      gate ? [greenGate] : town,
      gate ? 0 : i,
      gate ? [...land, 'inventory', 'census1668', 'zelyPayment'] : [...land, 'view1731'],
      gate
        ? 'Зелейные ворота привязаны к знаку № 42 на плане XVIII века. Положение и размеры условны. 27 июня 1803 года дума постановила оплатить разборку Подзеленской башни и очистку кирпича.'
        : conjecture + ' ' + after,
      towerPhases(start, end, gate),
      gate ? 'Подзеленские ворота' : 'Башня у Которосли',
      'angle_tower',
      gate ? 0 : undefined
    );
  for (const id of [14548, 41739, 41740, 41741, 41742, 41743])
    add(
      id,
      id === 14548 ? 'gate' : 'tower',
      fort,
      'Предполагаемая башня',
      [...inner, 'view1731'],
      'После 1658 года укрепление оврага не возобновили. ' + after,
      []
    );
  for (const [id, i, start, end] of [
    [41744, 8, 1668, 1780],
    [14549, 9, 1665, 1788],
    [41745, 10, 1663, 1775],
  ]) {
    const gate = id === 14549;
    tower(
      id,
      fort,
      gate ? [nicholasGate] : kremlin,
      gate ? 0 : i,
      gate ? [...inner, 'inventory', 'plan18'] : [...inner, 'view1731'],
      gate
        ? 'Положение предложено по длине прясла от Зелейных ворот. В описи начала XVIII века между воротами указано двадцать саженей стены. Направление и ширина проезда условны.'
        : 'На Которосли различимы три башни. Даты работ и положение на бровке условны. ' + after,
      towerPhases(start, end, gate),
      gate ? 'Никольские ворота' : 'Береговая башня',
      gate ? 'gate' : 'tower',
      gate ? 0 : undefined
    );
  }
  // The two enclosures have different subdivisions. Switch whole faces,
  // never a single slot of one mesh against an arbitrary slot of the other.
  const built = [1555, 1565, 1565, 1580, 1570, 1570, 1550, 1550];
  const common = 'Общее прясло от Угличской до Михайловской башни';
  trace(abbey, 32383, 32474, 8, 'stockade', spas, stone, (i, id) => {
    const end = i === 5 || id === 32457 ? 1516 : built[i];
    return [
      i === 3 ? common : 'Деревянная ограда',
      cloister,
      states(1230, end, 'timber', i === 6 ? [[1501, 1504]] : []),
      [0, 1, 3, 4].includes(i) ? 3 : 0,
      [0, 2, 3, 7].includes(i) ? 3 : 0,
    ];
  });
  const curtain = (i, id) => {
    const south = id >= 14364,
      shared = id >= 14351 && id <= 14363;
    const start = south ? (id < 14376 ? 1550 : 1570) : built[i];
    if (id === 14347)
      return [
        'Участок у входа с Богоявленской площади',
        'Вход на схеме музея расположен в изгибе стены западнее Угличской башни. Ширина прохода и вид арки условны.',
        [
          phase(start, 1959, 'masonry'),
          phase(
            1959,
            2027,
            'museum-arch',
            'Начало показа связано с размещением музея-заповедника в ансамбле. Точная дата устройства входа неизвестна.'
          ),
        ],
        0,
        0,
        [...stone, 'spasskyGuide', 'museumHistory', 'museumEntrance'],
      ];
    if (id === 14371)
      return [
        'Водяные ворота у Которосли',
        'Ворота относятся к первой трети XVII века. 1623 год выбран условно, по времени постройки Богородицкой башни. Контур совмещён с осью стены, форма свода и кровли приблизительна.',
        [
          phase(start, 1623, 'masonry'),
          phase(
            1623,
            2027,
            'water-arch',
            'Проезд открыт в реконструкции. Для посещения музея служат другие входы.'
          ),
        ],
        0,
        0,
        [...stone, 'spasskyGuide', 'waterGateRegister', 'waterGate'],
      ];
    const phases =
      id === 14350
        ? [
            phase(start, 1635, 'masonry'),
            { ...phase(1635, 1785, 'masonry', 'Оставлен поворот с моста в Угличские ворота.'), clearance: 9 },
            phase(1785, 2027, 'masonry'),
          ]
        : [phase(start, south ? 1810 : 2027, 'masonry')];
    if (south)
      phases.push(
        phase(
          1810,
          2027,
          'low-masonry',
          'Понижение южной стены относят к началу XIX века. Год показа условен.'
        )
      );
    const left = [14328, 14340, 14351, 14376].includes(id) ? 3.1 : 0;
    const right = [14339, 14350, 14363, 14374].includes(id) ? 3.1 : 0;
    return [
      shared ? common : south ? 'Ограда вдоль Которосли' : 'Каменная ограда',
      cloister + (shared ? ' В XVII веке прясло входило в городскую оборону.' : ''),
      id === 14375 ? [] : phases,
      left,
      right,
    ];
  };
  trace(abbey.slice(0, 5), 14328, 14363, 12, 'curtain', spas, stone, curtain);
  trace(
    [
      [-15, -465],
      [-109, -489],
      [-149, -483],
      [-154, -476],
    ],
    14364,
    14375,
    12,
    'curtain',
    spas,
    stone,
    curtain
  );
  trace(
    [
      [93, -356],
      [72, -387],
      [5, -462],
    ],
    14376,
    14386,
    12,
    'curtain',
    spas,
    stone,
    curtain
  );
  for (const [i, point, start, end, name] of [
    [0, [-157, -329], 1555, 1623, 'Северо-западная башня'],
    [1, [-39, -265], 1580, 1635, 'Угличский угол'],
    [2, [93, -356], 1570, 1803, 'Михайловский угол'],
    [3, [-150, -483], 1550, 1804, 'Юго-западная башня'],
  ]) {
    const yaw = i === 2 ? -0.61 : 0;
    const phases =
      i === 2
        ? [phase(start, 1650, 'stone-cap'), ...towerPhases(1650, end, true)]
        : [phase(start, end, 'stone-cap')];
    add(41767 + i, 'tower', spas, name, stone, cloister, [phase(1230, start, i === 1 ? 'gate' : 'watch')], {
      point: i === 3 ? abbey[0] : point,
      yaw,
    });
    add(3246 + i, 'angle_tower', spas, name, [...stone, 'nomination'], cloister, phases, { point, yaw });
  }
  for (const [id, row] of objects.entries())
    if (row && ['defence', 'cloister'].includes(row[6]) && row[0] !== 'court') verify(records.has(id), id);
  // New rows follow the immutable Y3D1 catalogue. Never borrow a retired
  // public number, including one whose geometry is currently hidden.
  const stops = [];
  for (const { site, line, name, note, refs, camera, parts } of precincts) {
    const first = objects.length;
    const origin = line === outer ? 'defence' : 'precinct';
    for (const part of parts) {
      const { kind, start, end, scale = 1 } = part;
      const append = (point, placement) => {
        const id = objects.length;
        const model = kind === 'leonty' ? 'leonty' : placement.span ? 'curtain' : 'angle_tower';
        objects.push([model, start, end, 0, 0, 0, origin, '', '', ...point]);
        add(
          id,
          model,
          line,
          part.name ?? name,
          refs,
          part.note ?? note,
          [phase(start, end, kind, '', scale)],
          { site, camera: part.camera ?? camera, ...placement }
        );
        return id;
      };
      for (const [a, b, count, left = 0, right = 0] of part.runs ?? []) {
        const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
        verify(
          Number.isInteger(count) &&
            count > 0 &&
            length / count > Math.max(left, right) &&
            length > left + right,
          site
        );
        const span = {
          id: site + '-' + objects.length,
          a,
          b,
          line,
          length,
          yaw: direction(a, b) + Math.PI,
          ids: [],
        };
        spans.set(span.id, span);
        for (let j = 0; j < count; j++) {
          const point = mix(a, b, (j + 0.5) / count);
          span.ids.push(append(point, { span, j, count, left, right }));
        }
      }
      for (const point of part.points ?? []) append(point, { point, yaw: part.yaw ?? 0 });
    }
    const ids = Array.from({ length: objects.length - first }, (_, i) => first + i);
    stops.push({ site, refs, ids });
  }
  // These two board panels of the later garden cut across the east wall.
  for (const id of [44079, 44080]) {
    const row = objects[id];
    verify(row[0] === 'yard-boards' && row[6] === 'green-regular' && row[1] === 1778, id);
    const start = endOfBishopWall;
    const first = years.findIndex((y) => y >= start);
    const next = row.slice();
    next[1] = start;
    next[3] = first;
    next[5] = Math.max(first, row[5]);
    objects[id] = next;
  }
  // A tree can clear the footprint at ground level and still grow through
  // a roof or vault. Retain the imported scatter outside the conflicting phase.
  const gaps = { ...profiles.gaps };
  for (const [id, model, start, end] of [
    [34628, 'tilia', 1663, zelyEnd],
    [41350, 'tilia', 1663, zelyEnd],
    [2657, 'alder', 1665, 1780],
    [9556, 'birch', 1663, zelyEnd],
    [9100, 'birch', 1665, 1788],
    [9898, 'birch', 1700, 1778],
    [40305, 'tilia', 1690, 1809],
    [34831, 'tilia', 1659, 1823],
  ]) {
    verify(objects[id][0] === model && objects[id][6] === 'grove' && !gaps[id], id);
    gaps[id] = [start, end];
  }
  return {
    records,
    spans,
    byRow,
    stops,
    derivedCount: objects.length - profiles.objects.length,
    index: { ...profiles, objects, gaps },
  };
}

export function wallsReading(year) {
  if (year < 1218)
    return 'На мысу показаны срубные клети с засыпкой. Археологи нашли остатки укреплений XI века. Весь контур, верх и точный год постройки неизвестны.';
  if (year < 1536)
    return 'Рубленый город занимает мыс. Деревянная ограда Спасского монастыря появляется с 1230 года. Обе даты расширения условны, места повреждений при пожарах известны лишь приблизительно.';
  if (year < 1658)
    return 'Рубленые стены посада опираются на вал. В Рубленый город с моста ведёт проезд под боевым ходом. Место въезда и дата его появления условны. Стена монастыря между Угличской и Михайловской башнями защищает также Земляной город.';
  if (year < 1711)
    return (
      'После пожара 1658 года деревянной стены вдоль оврага уже нет. На валу постепенно появляются каменные башни.' +
      (year >= 1660
        ? ' Короткие стены по сторонам Власьевских ворот показаны по реконструкции С. Е. Новикова. Их материал и длина неизвестны.'
        : '') +
      (year >= 1690 ? ' Каменная ограда окружает двор митрополита у Успенского собора.' : '') +
      (year >= 1700
        ? ' У Которосли показаны двадцать саженей стены, упомянутые в описи начала XVIII века.'
        : '')
    );
  if (year < 1778)
    return (
      'После пожара 1711 года башни лишились деревянных верхов. У Волги оставлен открытый вал. В описи начала века указаны двадцать саженей стены у Которосли, около 43 м. Материал и срок её сохранности неизвестны. Каменная ограда у палат окружала только двор митрополита.' +
      (year >= 1766 ? ' В 1766 году каменной стеной обнесли Казанский монастырь.' : '')
    );
  const bank =
    year < 1823
      ? 'По мере перепланировки города вал и ров постепенно исчезают.'
      : 'Власьевская и Волжская башни остались после срытия городского вала. Южную стену Спасского монастыря понизили в начале XIX века.';
  const kazan =
    year < 1818
      ? ' Контур первой каменной ограды Казанского монастыря условен.'
      : year < 1918
        ? ' В 1818 году Казанский монастырь получил новую стену с четырьмя башнями и тремя воротами.'
        : ' На Первомайской и Трефолева сохранились участки стен Казанского монастыря. Срок утраты других участков точно не установлен.';
  return (
    bank +
    kazan +
    (year >= 1834 && year < 1933
      ? ' У Власьевской церкви видны четыре круглые башенки и решётка на каменном цоколе.'
      : '')
  );
}
