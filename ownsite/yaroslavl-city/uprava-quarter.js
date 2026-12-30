import { surveyPortrait } from './sobinova.js';
import { blockModel } from './uprava-block.js';
import { houseRow, wingRow, upravaPhases, upravaAt, registerUprava, inventory, plan } from './uprava.js';

const manor = 16350,
  annex = 15892,
  school = 16351,
  boulevard = 16816;
const archive = [
  'ГАЯО · переезд городского управления, с. 8',
  'https://www.yararchive.ru/elib/книги/Из%20истории%20городского%20управления%20Ярославля/29-chistyakovdi.pdf#page=8',
];
const corner = ['Угловой дом на фотографии', 'https://commons.wikimedia.org/wiki/File:Nobility-yar.jpg'];

// Dates are display milestones. Sources distinguish known construction
// years from the first view supported by photographs or an inventory.
const neighbours = [
  {
    row: manor,
    key: 'w44892928',
    aliases:
      'Советская 19 Первомайская 11 Ильинская Пробойная Шубин Шубина особняк Соболевых городская управа дума купеческий клуб',
    phases: [
      {
        start: 1785,
        variant: 'manor2',
        title: 'Особняк Шубина',
        duration: 'Угол Ильинской и Казанской · начало 1780-х',
        fact: 'После утверждения регулярного плана на углу выпрямленной Пробойной вырос двухэтажный каменный особняк помещика Шубина. В глубине владения оставались деревянные службы и сад. В 1812 году в особняке формировалось ярославское ополчение.',
        note: 'По описанию в паспорте. 1785 год выбран для показа дома, известного с начала 1780-х. За основу взят поздний контур. Вид окон и завершение второго этажа предположительны.',
        sources: [inventory, plan],
      },
      {
        start: 1835,
        variant: 'manor3',
        title: 'Главный дом усадьбы',
        duration: 'Советская, 19 / Первомайская, 11 · три этажа к 1835 году',
        fact: 'К 1835 году у особняка был третий этаж. В 1847 году к усадьбе присоединили соседнее владение. В описи сад и огород вместе занимали больше места, чем двор. В середине 1870-х здесь собирался купеческий клуб. Позже усадьбой владел Н. Н. Соболев.',
        note: 'По описанию и фотографии. Год надстройки неизвестен. Поздний вид срезанного угла, руста и окон перенесён на более ранний дом предположительно.',
        sources: [inventory, corner, plan],
      },
      {
        start: 1907,
        variant: 'manor3',
        title: 'Главный дом городской управы',
        duration: 'Советская, 19 / Первомайская, 11 · управа с 1907 года',
        fact: 'В 1906 году город купил бывшую усадьбу Соболевых для реального училища. Ученикам отдали прежнее здание думы на Ильинской площади. А здесь, в угловом особняке, разместилась городская управа. Часть служащих поначалу жила прямо в канцелярии. Позже комплекс перешёл военному ведомству.',
        note: 'По описанию, генплану и фотографии. Угол и положение фасадов привязаны к современной карте. Окраска, высоты и детали со двора для прежних лет предположительны.',
        sources: [archive, inventory, corner, plan],
      },
    ],
  },
  {
    row: annex,
    key: 'w150447099',
    aliases: 'Советская 19А 19 А 19к2 19 к2 корпус 2 Ильинская флигель флигели Шубина Соболева',
    phases: [
      {
        start: 1802,
        variant: 'pair',
        title: 'Два каменных флигеля',
        duration: 'Ильинская улица · известны к 1802 году',
        fact: 'Между главным домом и садовой частью усадьбы два флигеля вышли фасадами на Ильинскую. Через ворота рядом с угловым особняком можно было попасть к деревянному дому в глубине двора.',
        note: 'По описанию в паспорте. Разделение на два объёма, этажность, проёмы и ворота предположительны. Время перестройки точно не установлено. Ранний облик показан до снимка соседнего училища 1914–1916 годов.',
        sources: [inventory, plan],
      },
      {
        start: 1915,
        variant: 'annex',
        title: 'Уличный флигель усадьбы',
        duration: 'Советская, 19, корп. 2 · исторический адрес 19-А',
        fact: 'На месте двух каменных флигелей стоит единый корпус. К улице обращён низкий торец с фронтоном, а в глубине двора виден второй этаж. За этим домом от улицы скрыт небольшой дом для служащих управы.',
        note: 'Край фронтона и высокая ограда видны на фото 1914–1916 годов. Дата объединения неизвестна. Перенос всего позднего контура и дворовой части на 1915 год предположителен.',
        sources: [
          plan,
          inventory,
          ['Ограда и фронтон, 1914–1916', 'https://pastvu.com/p/208788'],
          ['Флигель со стороны улицы, 2020', 'https://prawdom.ru/img/gr-51697064.jpg'],
        ],
      },
    ],
  },
  {
    row: school,
    key: 'w44892931',
    aliases: 'Советская 17 Ильинская коммерческое училище училища школа сад огород Соболевых',
    phases: [
      {
        start: 1911,
        variant: 'school',
        title: 'Коммерческое училище',
        duration: 'Советская, 17 · здание 1911 года',
        fact: 'В 1907 году под коммерческое училище выделили 1100 квадратных саженей сада и огорода усадьбы. В 1911 году вдоль Ильинской встал учебный корпус. Длинное крыло со стороны двора оказалось рядом с домом служащих управы.',
        note: 'По описанию, снимкам и генплану. Уличный фасад восстановлен по позднему виду. Положение дворовых крыльев принято по плану 1998 года. Их первоначальная длина, отделка и время пристроек требуют уточнения.',
        sources: [
          inventory,
          plan,
          ['Училище в 1914–1916 годах', 'https://pastvu.com/p/208788'],
          ['Ограда и боковой фасад, 1925', 'https://pastvu.com/p/974155'],
          [
            'Фасад коммерческого училища',
            'https://commons.wikimedia.org/wiki/File:Здание_бывшего_коммерческого_училища.jpg',
          ],
        ],
      },
    ],
  },
  {
    row: boulevard,
    key: 'w82251197',
    aliases: 'Казанская Первомайская 11А 11 А бульвар жилые дома вал Семёновские ворота',
    phases: [
      {
        start: 1823,
        variant: 'kazanskaya',
        title: 'Жилые дома на Казанской',
        duration: 'У бульвара · после работ 1820–1822 годов',
        fact: 'Там, где проходил проулок вдоль городского вала, появилась Казанская улица. После устройства бульвара на эту сторону усадьбы вышли два жилых дома. Оба утрачены.',
        note: 'По описанию. Положение двух домов вдоль улицы, их этажность и архитектура предположительны. Даты сноса неизвестны. В модели они сохраняются до постройки дома № 11-А в 1939 году.',
        sources: [inventory, plan],
      },
      {
        start: 1939,
        variant: 'apartments',
        title: 'Жилой корпус на Первомайской',
        duration: 'Первомайская, 11-А · 1939 год',
        fact: 'Четырёхэтажный дом вытянут вдоль Первомайской улицы. За ним, со стороны двора, на плане показана группа деревьев между домом управы и крылом бывшего училища.',
        note: 'Год строительства и этажность указаны в двух жилищных справочниках. Контур принят по современной карте и генплану 1998 года. Ритм окон и высоты предположительны.',
        sources: [
          plan,
          ['Паспорт дома № 11-А', 'https://prawdom.ru/dom.php?hm=pervomajskaya-60013919_11%C0'],
          ['Жилой фонд Ярославля', 'https://jkhdom.com/dom/yaroslavskaya-oblast/yaroslavl/7234647'],
        ],
      },
    ],
  },
];

const entries = new Map(neighbours.map((entry) => [entry.row, entry]));
export const quarterRows = [wingRow, houseRow, ...entries.keys()];
export const surveyRows = new Set([houseRow, ...entries.keys()]);
const isCourtyard = (id) => id === wingRow || id === houseRow;
export const quarterSearch = (id) => entries.get(id)?.aliases;
export function buildingStages(year) {
  return {
    manor: !!quarterPhase(manor, year),
    annex: !!quarterPhase(annex, year),
    joined: quarterPhase(annex, year)?.variant === 'annex',
    school: !!quarterPhase(school, year),
    avenue: !!quarterPhase(boulevard, year),
    flats: quarterPhase(boulevard, year)?.variant === 'apartments',
    house: upravaAt(year)?.row === houseRow,
    modern: upravaAt(year) === upravaPhases.at(-1),
  };
}
export const quarterSteps = (id) => (isCourtyard(id) ? upravaPhases : entries.get(id)?.phases);

// Cache one mesh per architectural variant, not one per date or camera.
for (const entry of neighbours) {
  const { row, phases } = entry;
  const models = new Map();
  for (const phase of phases) {
    entry.aliases += ' ' + phase.title;
    phase.row = row;
    phase.heading = row === boulevard ? 104 : -121;
    phase.model = (distant = false) => {
      const key = distant ? phase.variant + '/far' : phase.variant;
      if (!models.has(key)) models.set(key, blockModel(row, phase.variant, distant));
      return models.get(key);
    };
    phase.portrait = () => surveyPortrait(phase.model().data, row === boulevard ? 61 : 225);
  }
}

export function quarterPhase(id, year) {
  if (isCourtyard(id)) return upravaAt(year);
  const steps = entries.get(id)?.phases;
  if (steps) for (let i = steps.length - 1; i >= 0; i--) if (year >= steps[i].start) return steps[i];
}

export function registerQuarter(profiles) {
  const { objects, redirects, gaps } = profiles;
  for (const { row, key } of neighbours) {
    const obj = objects[row];
    if (obj?.[0] !== 'house-' + key || obj[8] !== key || obj[7] || redirects[row] || gaps[row])
      throw new Error('Изменилась привязка квартала управы: ' + key);
  }
  // The two generic merchant houses occupy exactly the same centres.
  const retired = [
    [18959, manor],
    [18935, boulevard],
  ];
  for (const [old, id] of retired) {
    const a = objects[old],
      b = objects[id];
    if (a?.[0] !== 'merchant' || a[9] !== b[9] || a[10] !== b[10] || a[7] || redirects[old])
      throw new Error('Изменился предшественник дома № ' + id);
  }
  // The utility shed is a present-day transformer substation (TP 185).
  if (objects[15898]?.[8] !== 'w150447106') throw new Error('Изменилась привязка ТП 185');
  // Scattered trees and a generic posad house inside later buildings
  // finish when their sites are occupied. Reject stale bindings atomically.
  const cleared = [
    [22745, 'posad', manor],
    [9703, 'birch', manor],
    [10501, 'birch', manor],
    [12606, 'birch', wingRow],
    [40358, 'tilia', wingRow],
    [1753, 'alder', wingRow],
  ];
  for (const [id, key] of cleared) {
    if (objects[id]?.[0] !== key || objects[id][7] || redirects[id])
      throw new Error('Изменилась застройка на углу Ильинской');
  }
  registerUprava(profiles);
  objects[15898][1] = 2012;
  for (const { row, phases } of neighbours) objects[row][1] = phases[0].start;
  for (const [old, id] of retired) redirects[old] = id;
  for (const [id, , next] of cleared) objects[id][2] = objects[next][1];
}

// Collision and street masks consume absolute outlines. Render vertices
// remain in the survey row's local frame, shared between comparison panes.
export function quarterForms(year, positions, plot) {
  const forms = new Map();
  if (plot) forms.set(plot.phase.row, plot);
  for (const id of entries.keys()) {
    const phase = quarterPhase(id, year);
    if (!phase) continue;
    const offset = id * 16;
    const { walls, top, radius } = phase.model(true);
    const x = positions[offset],
      y = positions[offset + 1];
    // Include the cornices omitted from the distant mesh in the culling sphere.
    forms.set(id, {
      phase,
      top,
      radius: radius + 1,
      walls: walls.map((ring) => ring.map(([u, v]) => [x + u, y + v])),
    });
  }
  return forms;
}
