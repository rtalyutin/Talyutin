import { frolStops } from './frol-history.js';
import { descentAt } from './volga-descent.js';
import { courtPhase } from '../yaroslavl-walk/src/strelka/volga-court.ts';
import { activeIn } from '../yaroslavl-walk/src/strelka/plan.ts';
import { fieldAt } from '../yaroslavl-walk/src/strelka/medveditsa.ts';
import { gardenAtYear } from '../yaroslavl-walk/src/strelka/garden-history.ts';

const archive = (title, number) => [
  title + ' · ГАЯО',
  'https://www.yararchive.ru/publications/details/' + number + '/',
];
const photo = (title, number) => [title + ' · PastVu', 'https://pastvu.com/p/' + number];
const map1911 = [
  'План Ярославля 1911 года',
  'https://commons.wikimedia.org/wiki/File:Plan_of_Yaroslavl,_1911.jpg',
];
const southernGate = photo('Сад со стороны колокольни, 1911', 882741);
const streetName = [
  'Спасонагородская и Почтовая улица · Википедия',
  'https://ru.wikipedia.org/wiki/Почтовая_улица_(Ярославль)',
];
const post = archive('Дом причта на Почтовой', 475);
const school = archive('Реальное училище', 454);
const shiryaeva = archive('Которосльная набережная, 6', 433);
const tolga = archive('Толгское подворье и Соборная площадь', 437);
const razumov = archive('Дом Тихомировых', 436);
const postalRow = [
  'Памятники на Почтовой · перечень объектов наследия',
  'https://ru.wikivoyage.org/wiki/Культурное_наследие_России/Ярославская_область/Ярославль_(часть_2)',
];
const merchants = photo('Почтовая за стадионом, 1988', 985414);
const garden = [
  'Демидовский столп · Яркипедия',
  'https://yarwiki.ru/article/2237/demidovskij-stolp-pamyatnik-pg-demidovu',
];
const memorial = [
  'Памятник в саду · Яркипедия',
  'https://yarwiki.ru/article/2236/pamyatnik-zhertvam-yaroslavskogo-vosstaniya-1918-goda',
];
const hollow = photo('Медведицкий овраг, 1924', 947976);
const pitch = photo('Открытые трибуны, 1960–1962', 256406);
const courts = photo('Корты, 1993', 687050);
const track = [
  'Стадион до перестройки, 2024 · Яркуб',
  'https://yarcube.ru/newsletter/na-rekonstruktsiyu-stadiona-spartakovets-potratyat-300-millionov-rubley/',
];
const works = [
  'Начало работ, сентябрь 2025 · Яркуб',
  'https://yarcube.ru/newsletter/v-tsentre-yaroslavlya-nachinaetsya-rekonstruktsiya-stadiona/',
];
const opening = [
  'Фоторепортаж с открытия · Яркуб',
  'https://yarcube.ru/newsletter/teper-eto-pervyy-sportivnyy-park-virtualnaya-ekskursiya-po-obnovlyennomu-spartakovtsu/',
];

const parcels = new Map([
  [
    'house-w140954792',
    [
      'Дом причта Спасо-Пробоинской церкви',
      'На нынешней Почтовой, 4 в 1907 году закончили двухэтажный дом в пять окон. В 1906 году причт получил разрешение построить во дворе каменную прачечную.',
      post,
    ],
  ],
  [
    'house-w140954796',
    [
      'Дом Бутикова и двор',
      'Дом на нынешней Почтовой, 8 датируют концом XVIII века. За аркой видны службы. Уличный фасад восстановлен по позднему снимку квартала.',
      postalRow,
      merchants,
    ],
  ],
  [
    'house-w140954774',
    [
      'Дом с лавками Свежерыбного ряда',
      'Нынешняя Почтовая, 10. В перечне памятников указаны два этапа строительства, 1786 и 1895 годы.',
      postalRow,
      merchants,
    ],
  ],
  [
    'house-w140954769',
    [
      'Дом с лавками Рыкуновой',
      'На углу квартала стоял торговый дом начала XIX века. Сегодня его адрес — Почтовая, 12.',
      postalRow,
      merchants,
    ],
  ],
  [
    'house-r13085409',
    [
      'Ярославское реальное училище',
      'В 1911 году училище перестраивали. На снимке видны подпорки. К осени прежнюю колоннаду уже разобрали.',
      school,
      photo('Училище в 1911 году', 211994),
    ],
  ],
  [
    'house-w44900367',
    [
      'Дом Толгского подворья',
      'Основные работы по постройке каменного дома пришлись на 1808 год. Закруглённый угол и фронтон видны на снимке площади начала XX века.',
      tolga,
    ],
  ],
  [
    'house-w150378450',
    [
      'Флигель Толгского подворья',
      'За домом на площади Челюскинцев, 7 расположен отдельный корпус подворья, нынешний дом 7а.',
      tolga,
    ],
  ],
  [
    'house-w75391480',
    [
      'Дом Колясниковых-Ширяевой',
      'Каменный дом на Которосльной набережной, 6 строили в 1819–1821 годах. В конце XIX века его перестроили. Владелица Наталья Павловна Ширяева жила на втором этаже.',
      shiryaeva,
    ],
  ],
  [
    'house-w150378420',
    [
      'Дом Тихомировых',
      'В июле 1910 года дом приобрёл Александр Фёдорович Разумов. До следующей продажи в 1913 году он оставался его владельцем.',
      razumov,
    ],
  ],
]);

export function parcelNote(model, year) {
  const entry = activeIn(year) && parcels.get(model);
  if (!entry) return;
  const [title, text, ...links] = entry;
  return { title, text, links };
}

function gardenStop(year) {
  const phase = gardenAtYear(year);
  const title = !phase.planted
    ? 'Плац-парадная площадь'
    : year >= 1931 && year < 2005
      ? 'Сквер и бульвар Мира'
      : 'Демидовский сад';
  const lines = [
    phase.planted
      ? 'В 1885 году Иван Вахрамеев заложил сад на Парадной площади. Липы обрамляли продольную аллею.'
      : 'До устройства сада здесь оставалась открытая площадь для смотров.',
  ];
  const links = [garden];
  if (phase.planted) links.push(southernGate);
  if (phase.pillar === 'original')
    lines.push('В центре стоит столп в честь Павла Демидова. Его открыли в марте 1829 года.');
  if (phase.pillar === 'shaft') lines.push('В 1918 году с колонны сняли навершие с орлом.');
  if (year >= 1931 && year < 2005)
    lines.push('После разборки столпа в 1931 году центральная аллея осталась открытой.');
  if (phase.pillar === 'replica') lines.push('В 2005 году столп восстановили. Дорожка огибает его по кругу.');
  if (phase.fountain === 'bird') lines.push('На южной половине аллеи видна чаша фонтана с птицей.');
  if (phase.fountain === 'jets') {
    lines.push(
      'Советский фонтан передан по фотографиям. Оформление середины чаши и период показа приблизительны.'
    );
    links.push(photo('Фонтан в сквере', 209780));
  }
  if (phase.memorial !== 'none') {
    lines.push(
      phase.memorial === 'timber'
        ? 'В 1919 году западнее аллеи установили деревянный памятник с семигранным шпилем.'
        : 'В июле 1958 года гранитный обелиск сменил деревянный памятник 1919 года.'
    );
    links.push(memorial);
  }
  return { key: 'boulevard', title, text: lines.join(' '), links, camera: [438, -2, 348, -38, 47, 0] };
}

function fieldStop(year) {
  const phase = fieldAt(year);
  const camera = [455, -214, 181, -38, 41, 0];
  const view = (title, text, links) => ({ key: 'medveditsa', title, text, links, camera });
  if (phase === 'hollow') {
    const sheds =
      year >= 1890 && year < 1931
        ? ' Расположение и число небольших деревянных построек предположительны.'
        : '';
    return view(
      'Медведицкий овраг',
      'Между нынешней Почтовой улицей и церковью Николы Рубленого лежал овраг. В 1924 году фотограф журнала «Огонёк» ещё застал застройку на его дне.' +
        sheds,
      [map1911, hollow]
    );
  }
  if (phase === 'cinder')
    return view(
      'Стадион в овраге',
      'К середине XX века в овраге устроили спортивное поле. На фотографиях видны открытые трибуны на склоне, лестница и футбольные ворота. Начало этого периода на шкале условно.',
      [hollow, photo('Стадион, 1950-е годы', 1404002), pitch, photo('Игра на поле, 1971', 161853)]
    );
  if (phase === 'stadium')
    return view(
      'Стадион «Спартаковец»',
      'До реконструкции на дне оврага были открытые трибуны и овальная дорожка. Их вид передан по фотографии из публикации 2024 года. Дата смены покрытия и разметка условны.',
      [track, courts, works]
    );
  if (phase === 'tennis')
    return view(
      'Стадион «Спартаковец»',
      'На снимке 1993 года видны несколько кортов и открытые трибуны. Разметка и сетки показывают один из вариантов использования площадки до реконструкции.',
      [courts, merchants, works]
    );
  if (phase === 'works')
    return view(
      'Реконструкция «Спартаковца»',
      'Осенью 2025 года началась реконструкция. На карте показан этап демонтажа. Ограждения и временные помещения расставлены условно.',
      [works, track]
    );
  return view(
    'Спортивный парк «Спартаковец»',
    'После реконструкции парк открыли 24 сентября 2026 года. На склоне появились крытые трибуны из лиственницы. Внизу видны беговые дорожки, площадки для игр и павильоны. Цвет покрытия взят с сентябрьских фотографий. Освещение и зимний вид приблизительны.',
    [opening, works, pitch]
  );
}

export const volgaArchive = archive('Д. Н. Чекмасов. Волжская башня и мост', 506);
const archaeology = [
  'А. В. Энговатова. Ярославль до монгольского нашествия, с. 92',
  'https://www.drevnyaya.ru/vyp/2019_4/part_8.pdf#page=2',
];
const lowerQuay = [
  'Поворот к нижней набережной · OpenStreetMap',
  'https://www.openstreetmap.org/way/44896205',
];

function descentStop(year) {
  const links = [volgaArchive];
  const lines = [];
  if (year < 1820) {
    links.push(archaeology);
    lines.push(
      'Со стороны посада к Волге можно было спуститься по склону Медведицкого оврага. Точная линия пути неизвестна.'
    );
    if (year >= 1218 && year < 1658) lines.push('За оврагом поднимается деревянная стена Рубленого города.');
    if (year >= 1669) lines.push('У реки стоят проездные Волжские ворота. Моста вдоль берега здесь ещё нет.');
  } else {
    if (year < 1852)
      lines.push('По верху идёт деревянный мост. Первую переправу относят примерно к 1820 году.');
    else
      lines.push(
        'Верхняя набережная идёт по мосту, а спуск к Волге проходит под его аркой. Каменный мост достроили в 1852 году и укрепили к 1857-му.'
      );
    if (year >= 1823 && year < 1831)
      lines.push(
        'К приезду Александра I в 1823 году спуск выровняли, склоны обложили дёрном и поставили восемь фонарей. Их расстановка условна.'
      );
    if (year >= 1829 && year < 1961) lines.push('К концу 1820-х спуск замостили.');
    if (year >= 1831 && year < 1852)
      lines.push('В 1831 году под деревянным настилом появились каменные колонны.');
    if (year === 1855)
      lines.push(
        'После ливня 8 июня мост накренился. Проход по верху временно закрыли, стены подперли деревянными распорками. Показан вид до закрытия.'
      );
    if (year >= 1852 && year < 1950) links.push(map1911, photo('Дом у спуска, 1920-е', 970819));
    if (year >= 1950 && year < 1961) links.push(photo('Перед аркой, 1950-е', 2140368));
    if (year >= 1961) {
      lines.push(
        'На обмере 1961 года показаны камни, на снимке 1972 года покрытие уже гладкое. Когда уложили асфальт, точно неизвестно.'
      );
      if (year < 1972) lines.push('Для этого года в модели оставлена каменная мостовая.');
      links.push(photo('Под мостом, 1966', 829306), photo('Спуск к Волге, 1972', 1906313));
    }
    const court = courtPhase(year);
    if (court === 'basketball') {
      lines.push('Справа по пути к реке видны дугообразные стойки баскетбольных щитов.');
      links.push(photo('Баскетбол в овраге, 1964', 495354));
    }
    if (court === 'tennis') {
      lines.push('Внизу устроены теннисные корты. Их видно на фотографии 2010 года.');
      links.push(
        ['Корты у Волги, июль 2010', 'https://commons.wikimedia.org/wiki/File:Volga_tennis.jpg'],
        lowerQuay
      );
    }
    if (year >= 2023)
      links.push([
        'Проезд под мостом в июне 2025 года',
        'https://commons.wikimedia.org/wiki/File:Арочный_проезд_Подволжского_моста_летним_утром.jpg',
      ]);
    lines.push('Ширина дороги и профиль склонов восстановлены приблизительно.');
  }
  return {
    key: 'volga',
    title: 'Волжский спуск',
    text: lines.join(' '),
    camera: [605, -58, 245, -18, 46, 0],
    links,
  };
}

export function precinctStops(year) {
  if (fieldAt(year) === 'natural') return descentAt(year) ? [...frolStops(year), descentStop(year)] : [];
  const stops = [...frolStops(year), gardenStop(year), fieldStop(year)];
  if (activeIn(year))
    stops.push(
      {
        key: 'postal',
        title: 'Спасонагородская улица',
        text: 'В 1924 году улицу переименовали в Почтовую. От училища вдоль оврага тянется ряд домов с лавками и арочным проездом. У красного дома причта два этажа и пять окон по фасаду. Границы дворов и расположение служб приблизительны.',
        camera: [386, -184, 161, -38, 31, 0],
        links: [post, school, postalRow, merchants, streetName],
      },
      {
        key: 'square',
        title: 'Путь к собору',
        text: 'С колокольни виден открытый проход между собором и садом. Через траву ведут тропы, по краям идут проезды. Полосатые столбы у входа видны на фотографии из архива. Точные места столбов и колей неизвестны.',
        camera: [587, -186, 264, -38, 50, 0],
        links: [southernGate, tolga, photo('Ильинский бульвар, 1911', 211994)],
      },
      {
        key: 'estates',
        title: 'Дворы у Николы Рубленого',
        text: 'На площадь выходят дом Тихомировых и Толгское подворье. Ближе к Которосли стоит дом Ширяевой. Облик дворов восстановлен по описям, снимкам и планам разных лет.',
        camera: [535, -253, 179, -38, 45, 0],
        links: [shiryaeva, tolga, razumov],
      }
    );
  stops.push(descentStop(year));
  return stops;
}
