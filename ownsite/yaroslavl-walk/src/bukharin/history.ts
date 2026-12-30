import { address, bakery, corner, manorFrom, shopFrom, unitedFrom, winterPhoto } from './parcel.ts';

type Reference = [string, string];
const study =
  'https://www.yararchive.ru/elib/книги/Из%20истории%20ярославского%20предпринимательства/003.pdf#page=';
const archive = (page: number, label: string): Reference => [
  'ГАЯО · ' + label + ' · PDF, с. ' + page,
  study + page,
];
const levin: Reference = [
  'Ян Левин · два здания и версии перестройки, 2013',
  'https://yarportal.ru/topic36531.html?st=1935#entry17673229',
];
const firm: Reference = [
  'Ян Левин · «Ярославские детали», объект № 4, 2008',
  'https://yarportal.ru/topic43711s0.html#entry1044296',
];
const street: Reference = [
  'Открытка · витрины у «Бристоля», 1911–1912 по каталогу',
  'https://pastvu.com/p/207587',
];
const winter: Reference = ['Дом № 25/9 · зимний снимок, 1956 по каталогу', 'https://pastvu.com/p/2025687'];
const later: Reference = [
  'К. Лузин · угол уже в три этажа, 1982 по каталогу',
  'https://pastvu.com/p/1377160',
];
const heritage: Reference = [
  'Перечень памятников · приложение 2, пп. 12–13',
  'https://base.garant.ru/24527557/f7ee959fd36b5699076b35abf4f52c5c/',
];
const photo: Reference = [
  '«Коммерсантъ» · снимки облицовки и плитки, 2026',
  'https://www.kommersant.ru/doc/8738893',
];
const geometry =
  'Линия улицы взята с современной карты. Граница домов, размеры, кровли, окна и входы условны. Интерьеры не восстановлены.';
const duration = address + ' · ';
const uncertain =
  'Ян Левин приводит воспоминания о жильцах над булочной в 1930-е. Надстройка в 1920–1930-е спорна. На зимнем фото, которое каталог относит к 1956 году, у витрин ещё один этаж.';
const conflict =
  'Ян Левин называет годом перестройки 1955-й. Каталог датирует фотографию раздельных домов 1956 годом. Проект и оригинал снимка не найдены. Единый дом показан условно со следующего среза, 1957 года.';
const winterAccount = {
  fact: 'На зимнем снимке видны одноэтажный ряд витрин и двухэтажный дом на углу Крестьянской и Комитетской. Вывеска «ХЛЕБ» висит над угловым входом. В модели надпись показана только в срезе 1956 года.',
  note: conflict + ' ' + geometry,
  sources: [winter, levin, later],
};
export const parcelDates = [manorFrom, shopFrom, 1911, 1918, 1935, 1950, 1955, winterPhoto, unitedFrom, 2026];

export interface Account {
  row: number;
  start: number;
  title: string;
  duration: string;
  fact: string;
  note: string;
  sources: Reference[];
}
export const accounts: Account[] = [
  {
    row: corner,
    start: manorFrom,
    title: 'Угловой дом XIX века',
    duration: duration + 'угол с Максимова · XIX век',
    fact: 'В XIX веке здесь стоял отдельный особняк. К началу XX века улицы назывались Екатерининской и Всехсвятской. О. В. Кузнецова упоминает шестикомнатную квартиру хозяина булочной на втором этаже углового дома.',
    note:
      'Два этажа показаны по описанию Яна Левина. Охранная датировка относится к памятнику в целом. 1850 год выбран для показа условно. ' +
      geometry,
    sources: [archive(4, 'квартира в угловом доме'), levin, street, winter, heritage],
  },
  {
    row: corner,
    start: 1955,
    title: 'Угловой дом на Комитетской',
    duration: duration + 'два этажа на углу',
    ...winterAccount,
  },
  {
    row: corner,
    start: winterPhoto,
    title: 'Угловой дом с вывеской «ХЛЕБ»',
    duration: duration + 'зимний снимок, 1956 по каталогу',
    ...winterAccount,
  },
  {
    row: bakery,
    start: shopFrom,
    title: 'Булочная А. А. Бухарина',
    duration: duration + 'Екатерининская улица · начало XX века',
    fact: 'Бухарины торговали здесь с конца XIX века. В 1895 году Бухарин-старший купил треть владения. В 1905 году полицейский протокол упоминает булочную в доме Друженковых.',
    note:
      'Ян Левин относит одноэтажное здание к началу XX века. С 1905 года оно показано условно по дате документа о торговле. ' +
      geometry,
    sources: [archive(2, 'купчая 1895 года'), archive(6, 'протокол 1905 года'), levin, street],
  },
  {
    row: bakery,
    start: 1911,
    title: 'Булочная и кондитерская Бухарина',
    duration: duration + 'Екатерининская улица · начало XX века',
    fact: 'По описанию Яна Левина, сразу за гостиницей «Бристоль» стояла одноэтажная булочная, а на углу со Всехсвятской — двухэтажный особняк. На открытке за витринами видна более низкая часть фасада. Газета «Голос» печатала объявления булочной и кондитерской А. А. Бухарина в 1911 и 1913 годах.',
    note:
      'Светлая глазурованная керамика показана предположительно, по сохранившейся облицовке. Год установки плитки «Артуръ Перксъ» неизвестен. Арочные обрамления взяты с более позднего снимка. ' +
      geometry,
    sources: [
      archive(10, 'объявления в газете «Голос»'),
      archive(4, 'угловой дом'),
      levin,
      street,
      winter,
      firm,
      photo,
    ],
  },
  {
    row: bakery,
    start: 1918,
    title: 'Бывшая булочная Бухарина',
    duration: duration + 'после открытия городской пекарни',
    fact: 'В январе 1917 года на базе прежнего предприятия открылась городская хлебопекарня. Сведений о перестройке в этот момент нет. Декор показан упрощённо.',
    note: uncertain + ' ' + geometry,
    sources: [archive(14, 'городская хлебопекарня'), levin, winter, street],
  },
  {
    row: bakery,
    start: 1955,
    title: 'Бывшая булочная на Крестьянской',
    duration: duration + 'спорная дата перестройки',
    ...winterAccount,
  },
  {
    row: bakery,
    start: unitedFrom,
    title: 'Дом на месте булочной Бухарина',
    duration: duration + 'перестройка в середине XX века',
    fact: 'В трёхэтажном доме объединены одноэтажная булочная со стороны «Бристоля» и двухэтажный особняк на углу с Максимова. В охранном перечне «Булочная Бухарина» датирована первой половиной XIX века.',
    note: conflict + ' Двор и фасады упрощены по современному контуру.',
    sources: [
      levin,
      winter,
      later,
      heritage,
      ['Приказ № 122 · схема границы памятника', 'https://docs.cntd.ru/document/577960868/titles/2FT6PT7'],
      firm,
      photo,
    ],
  },
];
export const accountAt = (row: number, year: number) =>
  accounts.findLast(
    (item) => item.row === row && year >= item.start && (row !== corner || year < unitedFrom)
  );

export function tileDetail(parent: HTMLElement) {
  // A transcription at reading size, not a photograph or a dated location
  // on one of the conjectural doors. First directly observed in April 2008.
  const tile = document.createElement('figure');
  tile.className = 'perks-tile';
  const face = document.createElement('div');
  face.append('Декоративно-строительная контора');
  const lettering = document.createElement('strong');
  lettering.textContent = 'АРТУРЪ ПЕРКСЪ';
  face.append(lettering, 'г. Москва · Телефонъ № 2589');
  const caption = document.createElement('figcaption');
  caption.textContent =
    'Надпись на одной плитке у входа со стороны Андропова. Ян Левин описал её в 2008 году. Наборная реконструкция, дата установки неизвестна.';
  tile.append(face, caption);
  parent.append(tile);
}
