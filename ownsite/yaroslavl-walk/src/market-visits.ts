import { radians } from './camera.ts';
import type { Rect } from './contract.ts';
import { street } from './kazanskaya/site.ts';
import type { Viewpoint } from './world.ts';

export const archiveView = {
  x: -300.3,
  y: 40,
  distance: 25,
  heading: 132.54,
  tilt: 4.24,
  mode: 'fly',
  lens: true,
};
export const marketAsset = 'kazanskaya.json.gz';
export const marketBounds: Rect = [-245, -10, -10, 275];

// Imported avenue trees conflict with the galleries and the visible break
// in the frontage by the rotunda. Keep their unmodified modern positions.
export function marketTreeExcluded(id: number, year: number) {
  return (
    (id === 32628 && year >= 1836 && year < 1929) ||
    (id === 32630 && year >= 1836 && year < 1957) ||
    (id === 32631 && year >= 1895 && year < 1918)
  );
}

// Distances along the building line and offsets towards the roadway.
// A visitor looks at the same place after changing dates, even when the
// landmark itself has disappeared. Heights always come from the dated grid.
function view(u: number, v: number, along: number, across: number, pitch: number): Viewpoint {
  const [x, y] = street(u, v);
  const [a, b] = street(along, across);
  return { x, z: -y, yaw: Math.atan2(a - x, b - y), pitch: pitch * radians };
}
export const towardsSquare = view(-192, -8, -100, -1, 4);

export function marketStops(year: number) {
  if (year < 1818) return [];
  const stops = [
    { key: '15845', name: 'Со стороны башни', view: towardsSquare },
    { key: '16396', name: 'К ротонде', view: view(-81, -11, -98, -35, 7) },
  ];
  if (year >= 1838) stops.push({ key: '16381', name: 'Вдоль лавок', view: view(-55, -8, 80, -6, 4) });
  if (year >= 1865) stops.push({ key: '16394', name: 'От площади к рядам', view: view(62, -8, 25, 0, 6) });
  return stops;
}

export function streetName(year: number) {
  return year < 1778 ? 'Земляной город' : year < 1924 ? 'Казанская' : 'Первомайская';
}

const chapters = [
  {
    from: 1010,
    title: 'До перепланировки',
    story: 'Улица появится после регулярной перепланировки. Для ранних лет доступен общий слой атласа.',
  },
  {
    from: 1778,
    title: 'Торговая площадь',
    story:
      'После перепланировки на месте укреплений возникла торговая площадь. Оба корпуса Гостиного двора можно увидеть с 1818 года.',
  },
  {
    from: 1818,
    title: 'Гостиный двор',
    story:
      'Справа находятся корпуса Гостиного двора. У ротонды дорога выходит к поперечной улице. Впереди видна Угличская башня Спасского монастыря.',
  },
  {
    from: 1918,
    title: 'После пожара',
    story:
      'В июле 1918 года пострадал южный корпус Гостиного двора. Срок разборки его остатков точно не установлен.',
  },
  {
    from: 1929,
    title: 'Стройка Госбанка',
    story:
      'На месте южного корпуса Гостиного двора строят Госбанк. Вид строительной площадки условный. Состояние работ по годам неизвестно.',
  },
  {
    from: 1937,
    title: 'У Госбанка',
    story:
      'На месте южного корпуса Гостиного двора появился Госбанк. Со стороны башни сохранились северное крыло и ротонда.',
  },
];
export function marketChapter(year: number) {
  const { title, story } = chapters.findLast((item) => item.from <= year) ?? chapters[0];
  return {
    title: year >= 1957 ? 'Первомайская улица' : title,
    landmark: year >= 1957 ? 'У ротонды' : title,
    story,
    route:
      year >= 1818
        ? 'Пройдите от ротонды к площади. Смените год на месте и сравните две стороны улицы.'
        : 'Выберите 1911 год, чтобы пройти вдоль торговых рядов.',
  };
}

export function marketNotes(root: HTMLElement, year: number) {
  root.replaceChildren();
  const note = document.createElement('p');
  note.textContent =
    'Музейный снимок датирован концом XIX — началом XX века. Место съёмки, цвета и размеры деталей приблизительны. В прогулке показана возможная летняя панорама.';
  const links = document.createElement('p');
  links.className = 'links';
  const photo = document.createElement('a');
  photo.href = 'https://yarkremlin.ru/lp/yaroslavl_100_let_nazad/';
  photo.textContent = 'Выставка музея-заповедника';
  photo.target = '_blank';
  photo.rel = 'noopener noreferrer';
  const atlas = document.createElement('a');
  atlas.href =
    year >= 1838
      ? '/yaroslavl#object=16381&year=' + year
      : '/yaroslavl#year=' + year + '&camera=-129,-109,227,140,45,0';
  atlas.textContent = 'Открыть в атласе';
  links.append(photo, ' · ', atlas);
  if (year >= 1836 && year < 1957) {
    const high = document.createElement('a');
    const { x, y, distance, heading, tilt } = archiveView;
    high.href =
      '/yaroslavl#year=' +
      year +
      '&camera=' +
      [x, y, distance, heading, tilt, 3].join(',') +
      '&lens=kazanskaya&labels=0';
    high.textContent = 'Вид от башни сверху';
    links.append(' · ', high);
  }
  root.append(note, links);
}
