import { surveyPortrait } from './sobinova.js';
import { upravaHouse, houseWalls } from './uprava-house.js';
import { upravaWing, wingWalls } from './uprava-wing.js';

// Keep both public links. The original regional tile and the instanced gable
// cover this parcel at different dates, so both need to be retired together.
export const wingRow = 14482;
export const houseRow = 15891;
export const yard = 'uprava-yard';
const houseKey = 'house-w150447098';
const houseTitle = 'Жилой дом городской управы';
const wingTitle = 'Деревянный флигель усадьбы';
const passport =
  'https://web.archive.org/web/20140308180943id_/http://www.yarregion.ru/depts/dcul/DocLib1/0675%20Паспорт%20Сов%2019%201998.pdf';
const registry = [
  'ЕГРОКН · № 771410032180004',
  'https://ru-monuments.toolforge.org/get_info.php?id=771410032180004',
];
export const inventory = ['Паспорт памятника · история участка, с. 2–5', passport + '#page=2'];
export const plan = ['Генплан, обмеры и фотографии, с. 9–18', passport + '#page=9'];

// Milestones are evidence dates. The shared atlas calendar samples each
// phase on the first available date on or after that year.
export const upravaPhases = [
  {
    row: wingRow,
    start: 1770,
    title: 'Деревянная постройка в усадьбе',
    fact: 'На углу Пробойной улицы и проулка вдоль вала, у Семёновских ворот, с XVII века находился большой усадебный двор. Планы 1770-х годов отмечают деревянную постройку на этом месте. Позднее в глубине двора стоял одноэтажный флигель, за ним был сад.',
    note: '1770 год условно обозначает начало десятилетия. Неизвестно, была ли ранняя постройка тем же флигелем. Размеры, окна, крыльцо и кровля показаны по аналогии.',
    sources: [
      inventory,
      [
        'Земляной город и дом Шубина под № 60',
        'https://commons.wikimedia.org/wiki/File:Plan_of_Yaroslavl,_18th_c..jpg',
      ],
    ],
    build: () => upravaWing(wingRow),
  },
  {
    row: wingRow,
    start: 1886,
    title: 'Деревянный флигель с мезонином',
    fact: 'На плане усадьбы Николая Соболева 1886 года за флигелем с мезонином отмечен сад. В 1906 году усадьба перешла городу. Часть сада и огорода отвели под коммерческое училище, а на месте обветшавшего флигеля решили построить жильё для служащих управы.',
    note: 'Мезонин описан в паспорте памятника со ссылкой на план 1886 года. Когда он появился, неизвестно. Форма мезонина, обшивка, цвет и расположение окон предположительны.',
    sources: [
      inventory,
      [
        'Заседание городской думы 12 апреля 1907 года, с. 14–15',
        'https://www.yararchive.ru/elib/книги/Из%20истории%20городского%20управления%20Ярославля/29-chistyakovdi.pdf#page=14',
      ],
    ],
    build: () => upravaWing(wingRow, true),
  },
  {
    row: houseRow,
    start: 1908,
    title: houseTitle,
    fact: 'Советская, 19, корпус 3. После переезда управы в главный дом усадьбы Соболевых многим служащим пришлось жить в канцелярии. Для них на месте деревянного флигеля возвели кирпичный дом. В 1910 году на каждом этаже было по три отдельные комнаты и одной квартире из двух помещений.',
    note: 'В реестре указан 1908 год. Паспорт допускает завершение к 1909 году. Скошенные углы, выступ входа, оконные оси и кирпичный узор воссозданы по обмерам и фотографиям 1998 года. Высота, цвет кирпича и первоначальная форма кровли приблизительны.',
    sources: [registry, inventory, plan, ['Фасад в 1997–1998 годах · PastVu', 'https://pastvu.com/p/685300']],
    build: () => upravaHouse(houseRow),
  },
  {
    row: houseRow,
    start: 2013,
    title: houseTitle,
    fact: 'Советская, 19, корпус 3, прежний адрес — 19-Б. Дом построили для служащих управы в 1908 году. Позднее здесь работал военный политотдел. В 1998 году шёл ремонт с частичной реставрацией. В 2008 году дом получил статус памятника местного значения.',
    note: 'Светлый фасад и металлический козырёк показаны по фотографии от 4 декабря 2013 года. Дата их появления неизвестна. Пропорции крыши, оттенок стен и узлы крепления козырька оценены по снимкам.',
    sources: [
      registry,
      plan,
      [
        'Зимний снимок департамента культуры, 2013',
        'https://web.archive.org/web/20140308175656id_/http://www.yarregion.ru/depts/dcul/DocLib2/Ярославль,%20Советская%20ул.,%2019,%203.JPG',
      ],
    ],
    build: () => upravaHouse(houseRow, true),
  },
].map((phase) => ({
  ...phase,
  // The inspector compares function identities when scrolling within one row.
  portrait: () => surveyPortrait(phase.build(), 148),
}));

export function upravaAt(year) {
  for (let i = upravaPhases.length - 1; i >= 0; i--) {
    if (upravaPhases[i].start <= year) return upravaPhases[i];
  }
}

export function upravaTitle(row) {
  if (row[7] === yard) return row[0] === houseKey ? houseTitle : wingTitle;
}

export function registerUprava(profiles) {
  const { objects, groups, redirects, gaps } = profiles;
  const house = objects[houseRow],
    wing = objects[wingRow];
  if (
    house?.[0] !== houseKey ||
    house[8] !== 'w150447098' ||
    wing?.[0] !== 'gable' ||
    [houseRow, wingRow].some(
      (id) =>
        objects[id][9] !== -75.1 || objects[id][10] !== 616.7 || objects[id][7] || redirects[id] || gaps[id]
    ) ||
    groups[yard]
  ) {
    throw new Error('Изменилась привязка участка Советской, 19, корпус 3');
  }
  const first = upravaPhases[0].start;
  const built = upravaPhases.find((phase) => phase.row === houseRow).start;
  wing[1] = first;
  wing[2] = house[1] = built;
  wing[7] = house[7] = yard;
  groups[yard] = [wingRow, houseRow];
}

// The two Y3D1 rows share a centre. Take the long axis from the existing
// parcel and face the porch towards the projection of the surveyed outline.
export function placeUprava(year, positions) {
  const phase = upravaAt(year);
  if (!phase) return;
  const offset = phase.row * 16;
  const angle = positions[wingRow * 16 + 3];
  positions[offset + 3] = angle;
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const wing = phase.row === wingRow;
  const ring = wing ? wingWalls : houseWalls;
  const walls = [
    ring.map(([x, y]) => [positions[offset] + x * c - y * s, positions[offset + 1] + x * s + y * c]),
  ];
  return {
    phase,
    walls,
    radius: wing ? 12 : 16,
    top: wing ? (phase === upravaPhases[0] ? 6.76 : 8.03) : 10.48,
  };
}
