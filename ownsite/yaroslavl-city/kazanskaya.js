import { marketTreeExcluded } from '../yaroslavl-walk/src/market-visits.ts';
import { market } from '../yaroslavl-walk/src/kazanskaya/market.ts';
import { marketPlot, marketRows, plots } from '../yaroslavl-walk/src/kazanskaya/site.ts';
import { surveyBatch } from './bukharin.js';
import { surveyPortrait } from './sobinova.js';

// The destruction of the south range and the opening of the State Bank
// are distinct events. Preserve the row numbers and the two public links.
export function registerMarket({ objects, redirects, gaps }, { calendar }) {
  const end = calendar.indexOf(1929),
    later = calendar.indexOf(1937);
  const links = [
    [42586, 'south-rows', -141.3, -186.7],
    [16672, 'house-w76185893', -148.1, -186.7],
    [16673, 'house-w76185894', -124.2, -168.4],
  ];
  for (const [id, key, x, y] of links) {
    const row = objects[id];
    if (
      end < 0 ||
      later <= end ||
      row?.[0] !== key ||
      row[9] !== x ||
      row[10] !== y ||
      gaps[id] ||
      redirects[id] ||
      ![1918, id === 16673 ? 1937 : 1929].includes(row[id === 42586 ? 2 : 1])
    )
      throw Error('Изменилась привязка Гостиного двора · ' + id);
  }
  objects[42586][2] = 1929;
  objects[42586][4] = end - 1;
  for (const id of [16672, 16673]) {
    const row = objects[id];
    row[1] = id === 16673 ? 1937 : 1929;
    row[3] = row[5] = id === 16673 ? later : end;
  }
}

export const marketSet = new Set(marketRows);
export { archiveView } from '../yaroslavl-walk/src/market-visits.ts';
export const streetPhoto = [
  'Музей-заповедник · Казанская на рубеже веков',
  'https://yarkremlin.ru/lp/yaroslavl_100_let_nazad/',
];
const dutov = [
  'Н. В. Дутов · Старый Гостиный двор и открытки, с. 139–144, 183–184',
  'https://cito-web.yspu.org/rio/2012/2012-1-10.pdf#page=183',
];
const sources = {
  41773: [
    'С. Е. Блажевская · башни и разборка пристроек',
    'https://yarwiki.ru/article/133/monastyr-spaso-preobrazhenskij-v-yaroslavle',
  ],
  16672: ['Банк России · строительство в 1929–1936 годах', 'https://www.cbr.ru/yaroslavl/history/'],
  18933: [
    'Лавки Уздяного ряда',
    'https://yarcube.ru/newsletter/lavki-v-tsentre-yaroslavlya-priznali-obektom-kulturnogo-naslediya/',
  ],
  15605: [
    'Первомайская, 39/10 · год постройки жилого дома',
    'https://jkhdom.com/dom/yaroslavskaya-oblast/yaroslavl/7230686',
  ],
  16381: ['Дом Анкудинова · охранный приказ № 198', 'https://base.garant.ru/413023779/'],
  14515: ['Лавка, Первомайская, 47 · приказ № 126', 'https://base.garant.ru/414485793/'],
  16394: [
    'Лавки Кузнецова · вид фасада',
    'https://commons.wikimedia.org/wiki/File:Main_facade_of_the_former_Kuznetsov_shops.jpg',
  ],
  15845: [
    'Северный корпус · приказ № 406, обмеры',
    'https://rulaws.ru/acts/Prikaz-Minkultury-Rossii-ot-25.03.2020-N-406/',
  ],
  16396: ['Ротонда · приказ № 1095', 'https://rulaws.ru/acts/Prikaz-Minkultury-Rossii-ot-29.06.2022-N-1095/'],
  42586: [
    'Гостиный двор после обстрела, 1918',
    'https://commons.wikimedia.org/wiki/File:Гостиный_двор_в_1918_году.jpg',
  ],
};
const places = {
  41773: [
    'Угличская башня со стороны Казанской',
    'На открытке начала XX века у башни нет высокого шатра. У основания со стороны площади видны лавки. Их убрали при реставрации 1919–1920 годов. Возврат к обычной модели с 1925 года условен.',
  ],
  16672: [
    'Строительство Госбанка',
    'Банк России относит строительство здания И. И. Князева при участии Г. П. Гольца к 1929–1936 годам. Для этого интервала показана условная стройплощадка. Готовое здание появляется в следующем срезе 1937 года.',
  ],
  18933: [
    'Уздяной ряд · № 33',
    'Открытка издателя Микерина показывает рядом несколько лавок с отдельными входами. Видны полотняные маркизы и козырьки. В 1918 году часть ряда пострадала при обстреле. Степень разрушения по лавкам неизвестна.',
  ],
  15605: [
    'Угол Сретенской · № 39/10',
    'До жилого дома здесь находился доходный дом Ф. А. Некрасова. На виде от башни различимы аркада и более низкий фасад перед перекрёстком. Четыре этажа возвращаются по году постройки из жилищной карточки.',
  ],
  16381: [
    'От Сретенской до Масляного пролома · № 43–45',
    'У скошенного угла виден балкон. Дальше за рядом арок находится предполагаемое место двухэтажного дома Анкудинова. Длину фасада и положение проезда сопоставили с границей территории памятника. Дата перестройки спорна.',
  ],
  16395: [
    'Высокий дом у пролома · № 47',
    'Соседство с узкой лавкой и ширина фасада позволяют связать этот контур с трёхэтажной частью № 47. Привязка предположительная.',
  ],
  14515: [
    'Узкая лавка · № 47',
    'Два проёма под вторым этажом отличают эту небольшую лавку от соседнего трёхэтажного дома.',
  ],
  16394: [
    'Лавки Кузнецова · № 49',
    'Более широкий фасад с четырьмя проёмами и парами окон выходит к рядам. Форма аттика взята с позднего снимка.',
  ],
  15626: [
    'Соседние лавки · № 51',
    'Двухэтажный корпус на линии торговых рядов. Число проёмов показано по аналогии.',
  ],
  19039: [
    'Угол у Рождественской · № 53',
    'Два этажа и срезанный угол под вальмой. Строительство фабричного корпуса в глубине квартала не датирует этот фасад.',
  ],
  16378: [
    'Торговый квартал за перекрёстком',
    'Здесь улица меняет направление. Габариты приближены к современной линии застройки, членение фасада условно.',
  ],
  16377: [
    'Застройка вдоль монастыря',
    'Дальний план у поворота улицы. Этажность и размеры даны по поздней застройке.',
  ],
  15845: [
    'Гостиный двор · северный корпус',
    'За открытой колоннадой расположены лавки, в центре пять арок под мезонином. Размеры взяты из предмета охраны. Глубина торговых помещений и дальние крылья условны.',
  ],
  16396: [
    'Ротонда Гостиного двора',
    'Шестиколонный портик обращён на Казанскую. За ним круглящийся объём с пологим куполом и флюгером. Пропорции сверены с планом и разрезом памятника.',
  ],
  42586: [
    'Гостиный двор · южный корпус',
    'В июле 1918 года пострадал южный корпус. В 1929–1936 годах на его месте построили Госбанк. План утраченных галерей восстановлен по снимкам и по аналогии с северным корпусом.',
  ],
};
const address = (id) => ({ 18951: 15605, 14481: 16395, 15627: 14515 })[id] ?? id;
// Calendar bookmarks include comparison dates and the renaming of the
// street. Reuse geometry until an actual model boundary is crossed.
function shapeAt(row, year) {
  if (row === 41773) return year < 1920 ? 'shops' : 'tower';
  if (row === 42586) return year < 1918 ? 'south' : 'ruin';
  if ([15845, 16396, 16672].includes(row)) return 'fixed';
  if (row === 18933 && year >= 1918 && year < 1920) return 'damaged';
  if (year < 1880) return 'early';
  if (year < 1895) return 'late';
  if (year < 1905 && [18933, 15605].includes(row)) return 'awnings';
  if (year < 1918) return 'trade';
  return year < 1930 ? 'pavement' : 'later';
}
const steps = new Map();
for (const [row, first, last] of plots) {
  const key = address(row);
  const [name, fact] = places[key];
  const dates = [
    Math.max(1836, first),
    ...[
      1880,
      1895,
      1911,
      1918,
      1924,
      1930,
      ...([18933, 15605].includes(row) ? [1905] : []),
      ...([18933, 41773].includes(row) ? [1920] : []),
    ]
      .filter((y) => y > first && y < last)
      .sort((a, b) => a - b),
  ];
  const cache = new Map();
  steps.set(
    row,
    dates.map((start) => {
      const stage = shapeAt(row, start);
      const ruin = stage === 'ruin';
      if (!cache.has(stage)) cache.set(stage, []);
      const variants = cache.get(stage);
      function model(far = false) {
        if (!variants[+far]) {
          const geometry = market(row, start, far);
          variants[+far] = { ...surveyBatch(row, geometry), walls: geometry.walls };
        }
        return variants[+far];
      }
      const note = ruin
        ? 'Положение уцелевших фрагментов и сроки разборки приблизительны.'
        : 'Показан возможный облик. Цвета, детали двора и годы изменения фасадов условны. ' +
          (stage === 'awnings'
            ? 'Маркизы показаны по открытке 1895–1904 годов.'
            : 'Музейный снимок датирован концом XIX — началом XX века.');
      return {
        row,
        start,
        title: ruin ? 'Остатки южного корпуса' : name,
        fact,
        note,
        heading: 132,
        duration: (start < 1924 ? 'Казанская улица' : 'Первомайская улица') + ' · историческая реконструкция',
        sources: [streetPhoto, dutov, ...(sources[key] ? [sources[key]] : [])],
        model,
        portrait: () => surveyPortrait(model().data, 225),
      };
    })
  );
}
export const marketSteps = (row) => steps.get(row);
export const marketPhase = (row, year) =>
  marketPlot(row, year) ? steps.get(row).findLast((p) => year >= p.start) : undefined;
export const marketSearch = (row) =>
  marketSet.has(row)
    ? 'Казанская улица Первомайская Старый Гостиный двор ' + places[address(row)].join(' ')
    : undefined;
export function placeMarket(forms, year, positions) {
  if (year < 1836 || year >= 1961) return;
  for (const id of [32628, 32630, 32631]) {
    if (marketTreeExcluded(id, year)) positions[16 * id + 11] = positions[16 * id + 15];
  }
  for (const id of marketRows) {
    const phase = marketPhase(id, year);
    if (!phase) continue;
    const { radius, top, walls } = phase.model(true);
    positions[id * 16 + 3] = 0;
    forms.set(id, { phase, radius, top, walls });
  }
}
