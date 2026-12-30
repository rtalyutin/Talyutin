import { surveyPortrait } from './sobinova.js';
import { plazaKey, plazaRow } from './volkov-plaza.js';
import { hotelMesh, hotelWalls } from './volkov-hotel.js';
import { kokuevMesh, kokuevWalls } from './kokuev.js';
import { fountainMesh, monumentMesh } from './volkov-sculpture.js';

// Permanent public ids follow the reviewed fortification register. Private
// garden instances always follow ALL public rows, even in a comparison.
export const hotelRow = 15130;
export const parishRow = 42584;
export const fountainRow = 45509;
export const monumentRow = 45510;
export const kokuevRow = 45511;
export const gardenStart = 1879;
export const fountainStart = 1890;
export const monumentStart = 1973;
const book = [
  'А. В. Григорьев. Танцующие в круге · главы о гостиницах и Власьевском саде',
  'https://encyclopedia.volkovteatr.ru/books/knigi-po-istorii-teatra/tantsuyushchie-v-kruge-ploshchad-volkova-v-istorii-yaroslavlya/',
];
const archive = [
  'Городской архив · открытие памятника',
  'https://www.archiv.city-yaroslavl.ru/news/istorija_goroda_jaroslavlja_v_datakh_volkovu_volkovu_volkovu_my_vsem_objazany/2018-08-10-158',
];
const photo = (n, title) => [title + ' · PastVu', 'https://pastvu.com/p/' + n];
const view1967 = photo(1457884, 'Обе гостиницы с крыши театра, 1967');
const prewar = photo(471499, 'Фонтан в конце XIX века');
const gardenNote =
  'В начале XIX века исчезло старое приходское кладбище. Между храмами и театром оставалась открытая площадь. В 1875 году дума сохранила её свободной. По А. В. Григорьеву, сад разбили в конце 1870-х. За условный рубеж принят 1879 год. В популярных публикациях встречается и 1859 год. Места отдельных деревьев и ширина аллей приблизительны.';
const hotelNote =
  'Контур взят с современной карты. Портик, полуколонны, балконы и силуэт кровли восстановлены по фотографиям. Окраска и детали двора условны.';
const hotelSources = [
  book,
  view1967,
  ['Свободы, 2 · облик и предмет охраны', 'https://prawdom.ru/dom.php?hm=svobody-60013950_2'],
];
const hotelName = 'Гостиница «Ярославль»';
const hotelPhases = [
  {
    start: 1937,
    stage: 'works',
    title: 'Строительство гостиницы «Ярославль»',
    duration: 'С апреля 1937 года · основные работы завершены к 1941 году',
    fact: 'Здесь стояли Троицкая и Толгская церкви Власьевского прихода. Храмы, колокольню, часовню и ограду разбирали с лета 1932 года до конца 1933-го. В 1936 году объявили конкурс проектов гостиницы. Проект утвердили 27 марта 1937 года.',
    note: 'Стройплощадка показана обобщённо. Высота кладки по каждому году неизвестна.',
  },
  {
    start: 1941,
    stage: 'hospital',
    title: 'Эвакогоспиталь № 3016',
    duration: 'С 18 сентября 1941 года · около двух с половиной лет',
    fact: 'Здание ещё не успели оштукатурить. В будущих номерах разместили раненых. Выздоравливающие выходили во Власьевский сад.',
    note: 'Военные годы показаны с неотделанными фасадами. Устройство палат и двора неизвестно.',
  },
  {
    start: 1944,
    stage: 'hospital',
    title: 'Здание будущей гостиницы',
    duration: 'Конец 1944 года',
    fact: 'После госпиталя часть помещений заняло Резервное фронтовое управление. Первых постояльцев гостиница приняла в следующем году.',
    note: 'Сохранён вид здания военных лет. Календарь отделочных работ неизвестен.',
  },
  {
    start: 1945,
    stage: 'hotel',
    title: hotelName,
    duration: 'Свободы, 2 · первые постояльцы в 1945 году',
    fact: 'Пятиэтажная гостиница вышла портиком на площадь Волкова. Другой фасад тянется вдоль улицы Свободы. У Власьевской башни стояла другая гостиница, бывшая Кокуевская.',
  },
  {
    start: 1995,
    stage: 'hotel',
    title: 'Бывшая гостиница «Ярославль»',
    duration: 'Закрыта в середине 1990-х',
    fact: 'Гостиница прекратила принимать постояльцев. В 2002 году город продал здание под деловой центр.',
    note: '1995 год условно обозначает середину десятилетия. Сохранён прежний облик.',
  },
  {
    start: 2002,
    stage: 'office',
    title: 'Деловой центр «Ярославль»',
    duration: 'Свободы, 2 · продажа здания 4 октября 2002 года',
    fact: 'Бывшую гостиницу продали под офисный центр. Её корпус стоит на месте Власьевского прихода. Стеклянный фасад со стороны сада принадлежит соседнему зданию «Волков-Плаза».',
    note: 'Год продажи обозначает смену назначения. Сроки отдельных переделок неизвестны. ' + hotelNote,
  },
];
const round = (radius) =>
  Array.from({ length: 24 }, (_, i) => [
    radius * Math.cos((i * Math.PI) / 12),
    radius * Math.sin((i * Math.PI) / 12),
  ]);
const plots = [
  {
    row: hotelRow,
    key: 'house-w101513784',
    aliases: 'Свободы 2 гостиница Ярославль эвакогоспиталь 3016 бизнес центр',
    walls: hotelWalls,
    radius: 62,
    top: 22.25,
    heading: -110,
    sources: hotelSources,
    note: hotelNote,
    phases: hotelPhases,
    build: (stage) => hotelMesh(hotelRow, stage),
  },
  {
    row: fountainRow,
    key: 'vlas-basin',
    aliases: 'Власьевский сад Волковский сквер фонтан Вакх мальчики рыба',
    centre: [-427, 162],
    walls: round(3.96),
    radius: 5.6,
    top: 3.4,
    heading: -82,
    sources: [book, prewar, photo(1807721, 'Мальчики с рыбой, 1951')],
    note: gardenNote,
    phases: [
      {
        start: fountainStart,
        stage: 'bacchus',
        title: 'Фонтан с Вакхом',
        duration: 'Конец XIX века · показан с 1890 года условно',
        fact: 'Среди еловых аллей стояла круглая чаша с фигурой Вакха. На открытках видны низкая решётка и скамейки по кругу. К началу XX века кроны почти скрывали фонтан.',
      },
      {
        start: 1918,
        stage: 'dry',
        title: 'Старый фонтан в саду',
        duration: 'После революции · точные сроки простоя неизвестны',
        fact: 'Сад зарос, вода в фонтан перестала поступать. Осенью 1950 года горисполком распорядился привести сад в порядок.',
        note: 'Начало простоя и срок сохранения старой скульптуры неизвестны. В модели с 1918 года чаша сухая.',
      },
      {
        start: 1951,
        stage: 'fish',
        title: 'Фонтан «Мальчики с рыбой»',
        duration: 'Известен по снимкам 1950-х · разобран в 1973 году',
        fact: 'Посреди чаши двое мальчиков держали рыбу. При устройстве площадки для памятника Волкову фонтан разобрали. Памятник поставили ближе к театру.',
        note: 'Точная дата замены Вакха неизвестна. За основу взята фотография начала 1950-х.',
      },
    ],
    end: monumentStart,
    build: (stage) => fountainMesh(fountainRow, stage === 'fish', stage === 'dry'),
  },
  {
    row: monumentRow,
    key: 'volkov-statue',
    aliases:
      'Волковская площадь Волкова Волковский Власьевский сад памятник Волкову Волкова Фёдор Григорьевич',
    centre: [-389, 166],
    yaw: 0.66,
    walls: [
      [-3.3, -4],
      [3.3, -4],
      [3.3, 4],
      [-3.3, 4],
    ],
    radius: 8.6,
    top: 6.7,
    heading: -57,
    sources: [
      book,
      archive,
      [
        'Памятник со стороны площади · Викисклад',
        'https://commons.wikimedia.org/wiki/File:Памятник_Федору_Григорьевичу_Волкову_(1729-1763).jpg',
      ],
    ],
    phases: [
      {
        start: monumentStart,
        title: 'Памятник Фёдору Волкову',
        duration:
          'Основные работы по установке завершили в мае 1973 года. Памятник открыли 10 августа 1973 года в 16 часов.',
        fact: 'Скульптор А. И. Соловьёв, архитектор В. Ф. Маров. Бронзовая фигура на круглом гранитном постаменте обращена к театру. Перед открытием разобрали фонтан и сняли ограду со стороны площади. На площадке установили гранитные скамьи с театральными масками.',
        note: 'Положение фигуры и ступеней оценено по фотографиям. Между 1970 и 1975 годами в календаре нет промежуточного снимка.',
      },
    ],
    build: () => monumentMesh(monumentRow),
  },
  {
    row: kokuevRow,
    key: 'kokuev',
    aliases: 'гостиница Берлин Кокуева Кокуевская Кокуевка Центральная Дубова Плешка',
    centre: [-321, 81],
    yaw: 0.16,
    walls: kokuevWalls,
    radius: 36,
    top: 14.5,
    heading: 64,
    end: 1980,
    sources: [
      book,
      view1967,
      [
        'Гостиница П. Кокуева и церковь Святого Власия',
        'https://commons.wikimedia.org/wiki/File:Гостиница_П._Кокуева_и_церковь_Святого_Власия_в_Ярославле.jpg',
      ],
    ],
    note: 'Место рядом с башней, этажность, балкон и расположение лавок восстановлены по описаниям и снимкам. Контур, размеры и дворовая часть предположительны.',
    phases: [
      {
        start: 1834,
        stage: 'berlin',
        title: 'Дом Дубова · гостиница «Берлин»',
        duration: 'Дом 1833–1834 годов · гостиница с 1835 года',
        fact: 'Купец Фёдор Дубов построил у Власьевской башни дом с лавками. В 1835 году он получил разрешение открыть гостиницу «Берлин».',
      },
      {
        start: 1866,
        stage: 'kokuev',
        title: 'Гостиница Кокуева',
        duration: 'Разрешение на перестройку в 1866 году',
        fact: 'Рафаил Кокуев купил дом Дубова в 1862 году. При перестройке фасад выдвинули к площади. Внизу работали магазины, наверху принимали постояльцев. Перед домом ждали пассажиров извозчики.',
      },
      {
        start: 1935,
        stage: 'central',
        title: 'Гостиница «Центральная»',
        duration: 'Надстройка 1930-х · закрыта в 1976 году',
        fact: 'В 1930-е годы часть бывшей Кокуевской гостиницы надстроили третьим этажом. Позднее гостиница называлась «Центральной». Для надстройки условно принят 1935 год.',
      },
      {
        start: 1976,
        stage: 'closed',
        title: 'Закрытая «Центральная»',
        duration: 'Закрыта в 1976 году · разобрана в апреле 1980 года',
        fact: 'Гостиницу закрыли из-за трещин в стенах. После разборки здания у Власьевской башни устроили сквер, известный как «Плешка».',
      },
    ],
    build: (stage) => kokuevMesh(kokuevRow, stage),
  },
];
const byRow = new Map(plots.map((plot) => [plot.row, plot]));
const titles = new Map();
for (const plot of plots) {
  titles.set(plot.key, plot.phases[0].title);
  for (const phase of plot.phases) {
    plot.aliases += ' ' + phase.title;
    phase.row = plot.row;
    phase.heading = plot.heading;
    phase.note ??= plot.note;
    phase.sources = plot.sources;
    phase.build = () => plot.build(phase.stage);
    phase.portrait = () => surveyPortrait(phase.build(), plot.row === kokuevRow ? 72 : 236);
  }
}
export const volkovAdded = plots.filter((plot) => plot.centre).length;
export const volkovRows = [...byRow.keys()];
export const volkovTitle = (key) => titles.get(key);
export const volkovSteps = (id) => byRow.get(id)?.phases;
export const volkovSearch = (id) => byRow.get(id)?.aliases;
export function volkovPhase(id, year) {
  const plot = byRow.get(id);
  if (plot && year < (plot.end ?? 2027)) return plot.phases.findLast((phase) => phase.start <= year);
}

export function registerVolkov(index, edition) {
  const { objects, redirects, gaps } = index;
  const { calendar } = edition;
  const hotel = objects[hotelRow],
    plaza = objects[plazaRow];
  if (
    objects.length !== fountainRow ||
    hotel?.[0] !== byRow.get(hotelRow).key ||
    ![1957, 1937].includes(hotel[1]) ||
    hotel[8] !== 'w101513784' ||
    plaza?.[0] !== plazaKey ||
    ![1822, 2020].includes(plaza[1]) ||
    plaza[8] !== 'w336837167' ||
    objects[parishRow]?.[0] !== 'vlas-parish-1866' ||
    objects[parishRow][2] !== 1933 ||
    [hotelRow, plazaRow].some((id) => redirects[id] || gaps[id] || objects[id][7] || objects[id][2] !== 2027)
  )
    throw new Error('Изменилась привязка площади Волкова');
  const historic = objects.filter((o) => o?.[6] === 'green-vlas');
  if (!historic.length || historic.some((o) => o[1] !== 1859 || o[2] !== 2012))
    throw new Error('Изменились даты Власьевского сада');
  const first = (year) => calendar.findIndex((date) => date >= year);
  function setStart(obj, year) {
    obj[1] = year;
    obj[3] = first(year);
    obj[5] = Math.max(obj[3], obj[5]);
  }
  for (const { row, key, centre, phases, end = 2027 } of plots) {
    const from = phases[0].start;
    if (centre)
      objects[row] = [
        key,
        from,
        end,
        first(from),
        calendar.findLastIndex((y) => y < end),
        first(from),
        'site',
        '',
        '',
        ...centre,
      ];
    else setStart(objects[row], from);
  }
  setStart(plaza, 2020);
  for (const obj of historic) setStart(obj, gardenStart);
  return index;
}

// Both the historical and renewed gardens are outside the separate Strelka walk.
export function gardenHistory(edition) {
  const garden = edition.landscape['green-vlas'];
  garden[0] = gardenStart;
  garden[3] = 'Диагональные еловые аллеи, группы лип, решётка и круглая площадка. ' + gardenNote;
  garden[4] = ['volkovBook', ...garden[4]];
  edition.sources.volkovBook = book;
  edition.landscape['green-vlas-new'][4] = ['volkovBook', ...edition.landscape['green-vlas-new'][4]];
  edition.landscape['green-vlas-new'][3] =
    'В 1973 году у входа со стороны театра открыли памятник Фёдору Волкову. В 2012 году замостили дорожки и заменили скамейки и фонари. Планировка и посадки показаны приближённо.';
}

export function placeVolkov(forms, year, positions, level) {
  for (const { row, centre, yaw = 0, walls, radius, top } of plots) {
    const phase = volkovPhase(row, year);
    if (!phase) continue;
    const i = 16 * row;
    if (centre)
      positions.set(
        [
          ...centre,
          level(...centre),
          yaw,
          1,
          1,
          1,
          0,
          1,
          1,
          1,
          phase.start,
          1,
          1,
          1,
          byRow.get(row).end ?? 2027,
        ],
        i
      );
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    forms.set(row, {
      phase,
      radius,
      top: phase.stage === 'works' ? 8.5 : top,
      walls: [walls.map(([u, v]) => [positions[i] + c * u - s * v, positions[i + 1] + s * u + c * v])],
    });
  }
}
