import { frolStops } from './frol-history.js';
import { volgaPhase } from './volga-calendar.js';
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
const oldGates = [
  'И. А. Тихомиров. Ярославль в его прошлом и настоящем, гл. IX',
  'https://tehne.com/library/yaroslavl-v-ego-proshlom-i-nastoyashchem-istoricheskiy-ocherk-putevoditel-yaroslavl-1913',
];
const towerRegister = [
  'Арсенальная башня · ЕГРОКН № 761510003810006',
  'https://ru-monuments.toolforge.org/get_info.php?id=761510003810006',
];
const lowerEntry = [
  'Нижний вход с набережной, июль 2012 года',
  'https://commons.wikimedia.org/wiki/File:Арсенальная_Башня_на_набережной_вход_в_ресторан.jpg',
];
const upperEntry = [
  'Верхний вход с моста, август 2022 года',
  'https://commons.wikimedia.org/wiki/File:Вход_в_Волжскую_башню_с_Волжского_моста.jpg',
];

export function towerLinks(year) {
  const links = [volgaArchive];
  if (year < 1918) links.push(oldGates);
  if (year >= 1910 && year < 1918)
    links.push([
      'Часовой у входа, начало XX века · ГАЯО',
      'https://www.yararchive.ru/includes/images/_publications/yar-architects-volzhskaya-2a/11.jpg',
    ]);
  if (year >= 1918 && year < 1950) links.push(photo('Козырёк у входа с моста, 1918', 970814));
  if (year >= 1950 && year < 1972) links.push(photo('Башня со стороны спуска, 1955–1957', 206962));
  if (year >= 1960) links.push(towerRegister);
  if (year >= 1972 && year < 1982)
    links.push(photo('Северный фасад, 1972', 1906314), photo('Южный фасад, 1978', 544255));
  if (year >= 1982 && year < 2007)
    links.push(photo('Двухцветные стены, 1982', 207304), [
      'Вид с набережной, ноябрь 2003 года',
      'https://commons.wikimedia.org/wiki/File:Арсенальная_башня.JPG',
    ]);
  if (year >= 2007 && year < 2012)
    links.push(
      [
        'Светлые стены, май 2007 года',
        'https://commons.wikimedia.org/wiki/File:Yaroslavl_Volzhskaya_tower_001.jpg',
      ],
      ['Переход с моста, июль 2009 года', 'https://commons.wikimedia.org/wiki/File:Volga-tower-yar.jpg']
    );
  if (year >= 2012) links.push(lowerEntry);
  if (year >= 2022) links.push(upperEntry);
  return links;
}

export function towerNote(year) {
  const phase = volgaPhase(year);
  if (phase === 'bank') return '';
  if (phase === 'tent')
    return 'Каменные ворота у рва Рубленого города охраняли четверо посадских. Над въездом со стороны города был образ Богоявления. Со стороны Волги ворота прикрывала полукруглая стрельница.';
  if (phase === 'gate')
    return 'На виде Ярославля по рисунку 1708 года башня уже без высокого шатра. Возможно, к этому времени исчезла и стрельница. Ворота по-прежнему ведут из рва к Волге.';
  if (phase === 'inn' || phase === 'quay')
    return (
      'Весной 1814 года город сдал в аренду двухэтажную пристройку у башни под харчевню. ' +
      (year < 1816
        ? 'Для неё отвели узкую полосу у стены.'
        : 'С 1816 по 1819 год саму башню снимал ярославец Яков Пищальников.')
    );
  if (phase === 'tavern')
    return 'В башне пробили новые окна и заменили обрушившиеся своды деревянными перекрытиями. Для трактира полностью отделали только верхний этаж.';
  if (phase === 'fire')
    return (
      'После пожара 1831 или 1832 года восстановили только пристройку. ' +
      (year < 1842
        ? 'Сама башня стоит без кровли.'
        : 'В 1842 году Николай I распорядился устроить в башне склад оружия.')
    );
  if (phase === 'arsenal')
    return 'К 1848 году башню перестроили под военный склад. Отсюда второе название — Арсенальная. Внизу у стены сохранилась узкая пристройка бывшей харчевни.';
  if (phase === 'link')
    return 'В 1857 году мост соединили с верхним этажом Арсенальной башни. У нижнего этажа ещё стоит пристройка бывшей харчевни.';
  if (year < 1907)
    return 'В 1882 году дума распорядилась разобрать ветхую пристройку. Часовой у верхней двери не мог заметить пожар внизу.';
  if (year < 1918)
    return 'По описи 1907 года все три этажа занимал склад оружия. К верхней двери вёл короткий переход с моста. Вход охранял часовой.';
  if (year < 1960)
    return 'Старые ворота внизу заложены. К верхнему этажу можно подойти прямо с моста. Этот переход построили в 1857 году, когда в башне хранили оружие.';
  if (year < 1982)
    return 'В 1960 году Арсенальную башню взяли под государственную охрану. Переход с моста ведёт к верхнему этажу, а у подножия проходит дорога вдоль Волги.';
  if (year < 2007)
    return 'На снимках 1982 и 2003 годов у башни двухцветные стены. Белые полосы обрамляют три охристых прямоугольника на фасаде. Оттенок восстановлен приблизительно.';
  if (year < 2012)
    return 'На фотографии мая 2007 года стены снова светлые. Над верхней дверью со стороны моста виден металлический козырёк.';
  return 'К башне ведут два пути. Со стороны Волги внизу виден вход в кафе под навесом. Верхняя дверь выходит на короткий переход к мосту.';
}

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
  const phase = volgaPhase(year);
  if (phase === 'bank') {
    links.push(archaeology);
    lines.push(
      'По склону Медведицкого оврага показан возможный путь из посада к Волге. Точная линия пути неизвестна.'
    );
    if (year >= 1218 && year < 1658) lines.push('За оврагом поднимается деревянная стена Рубленого города.');
  } else if (phase === 'tent') {
    lines.push(
      'Из оврага дорога ведёт сквозь башню в стрельницу. Там нужно повернуть под прямым углом и выйти к Волге через боковые ворота. На какой стороне они были, неизвестно. Здесь показан поворот влево.'
    );
    links.push(oldGates);
  } else if (phase === 'gate') {
    lines.push(
      'Из Медведицкого оврага путь к Волге идёт прямо через двое ворот в противоположных стенах башни. Точная линия спуска выше ворот неизвестна.'
    );
    links.push(oldGates);
  } else if (phase === 'inn') {
    lines.push(
      'Если идти к Волге, дорога огибает башню слева. Моста вдоль берега ещё нет. Обход показан со времени появления харчевни у башни. Точная дата закрытия ворот неизвестна.'
    );
    links.push(oldGates);
  } else {
    if (year < 1852)
      lines.push(
        'Спуск проходит под деревянным мостом слева от башни и выходит к Волге. Первую переправу вдоль берега относят примерно к 1820 году.'
      );
    else
      lines.push(
        'Под аркой моста дорога спускается к нижней набережной слева от башни. Сверху вдоль берега идёт Волжская набережная. Каменный мост достроили в 1852 году.'
      );
    if (year >= 1857) lines.push('К 1857 году устои укрепили контрфорсами.');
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

function volgaStops(year) {
  const stops = [descentStop(year)];
  const phase = volgaPhase(year);
  if (phase !== 'bank')
    stops.push({
      key: 'volga-tower',
      title: phase === 'tent' || phase === 'gate' ? 'Волжские ворота' : 'Волжская башня',
      text: towerNote(year),
      camera: [698, 3, phase === 'tent' ? 121 : 101, -145, 27, 0],
      links: towerLinks(year),
    });
  return stops;
}

export function precinctStops(year) {
  if (fieldAt(year) === 'natural') return descentAt(year) ? [...frolStops(year), ...volgaStops(year)] : [];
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
  stops.push(...volgaStops(year));
  return stops;
}
