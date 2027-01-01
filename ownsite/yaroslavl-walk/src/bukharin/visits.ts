import type { Manifest, Street } from '../contract.ts';
import { radians } from '../camera.ts';
import type { Viewpoint } from '../world.ts';
import { address, bakery, corner, manorFrom, shopFrom, unitedFrom, isParcel } from './parcel.ts';
import { accountAt, tileDetail } from './history.ts';
import { bounds as bakeryBounds } from './scene.ts';
import { marketBounds, marketChapter, towardsSquare } from '../market-visits.ts';

const look = (x: number, north: number, heading: number, pitch: number): Viewpoint => ({
  x,
  z: -north,
  yaw: heading * radians,
  pitch: pitch * radians,
});
const panorama = look(-31, 164, -80, 6.8);
const shop = look(-46, 175, -116, 10);
const intersection = look(-62, 214, -171, 10);

// The first labels correspond to the address in the advertisements.
// Use only the regular street pair we can date, with annual granularity.
export function streetNames(year: number) {
  if (year < 1897) return;
  if (year < 1918) return ['Екатерининская', 'Всехсвятская'];
  if (year < 1984) return ['Крестьянская', 'Комитетская'];
  return ['Андропова', 'Максимова'];
}

export function streetStops(year: number) {
  const cornerHouse = year >= manorFrom && year < unitedFrom;
  const stops = [];
  if (year >= shopFrom) {
    stops.push({
      key: String(bakery),
      name: year < 1910 ? 'Со стороны Угличской' : year < 1918 ? 'Со стороны «Бристоля»' : 'Вдоль фасада',
      view: panorama,
    });
    stops.push({
      key: String(bakery),
      name: year < unitedFrom ? 'У входа в булочную' : 'Бывшая булочная',
      view: shop,
    });
  }
  if (year >= manorFrom)
    stops.push({
      key: String(cornerHouse ? corner : bakery),
      name: cornerHouse ? 'Угловой дом' : 'Перекрёсток',
      view: intersection,
    });
  return stops;
}
export function streetVisit(manifest: Manifest, hash: string, district: Street = 'andropova') {
  const market = district === 'kazanskaya';
  const bounds = market ? marketBounds : bakeryBounds;
  const q = new URLSearchParams(hash.replace(/^#/, ''));
  const year = manifest.years.findLast((y) => y <= Number(q.get('year'))) ?? 1911;
  const [x, y, heading, pitch] = q.get('look')?.split(',').map(Number) ?? [];
  const valid =
    [x, y, heading, pitch].every(Number.isFinite) &&
    x > bounds[0] &&
    x < bounds[2] &&
    -y > bounds[1] &&
    -y < bounds[3] &&
    Math.abs(heading) <= 360 &&
    Math.abs(pitch) <= 83;
  const view = valid
    ? look(x, y, heading, pitch)
    : market
      ? towardsSquare
      : Number(q.get('object')) === corner
        ? intersection
        : panorama;
  return { year, view, name: '', key: district };
}
export function streetBookmark(year: number, { x, z, yaw, pitch }: Viewpoint, district: Street) {
  const q = new URLSearchParams(location.hash.slice(1));
  q.set('year', String(year));
  if (district === 'kazanskaya' || !isParcel(Number(q.get('object')))) q.delete('object');
  q.set('look', [x, -z, (yaw / radians) % 360, pitch / radians].map((n) => Number(n.toFixed(5))).join(','));
  history.replaceState(null, '', '#' + q);
}

export function streetChapter(year: number, row = bakery) {
  const detail = accountAt(row, year) ?? accountAt(bakery, year) ?? accountAt(corner, year);
  const names = streetNames(year);
  const title =
    year >= unitedFrom
      ? 'Объединённый дом'
      : year >= shopFrom
        ? 'Булочная и особняк'
        : year >= manorFrom
          ? 'Угловой дом'
          : 'Участок будущей булочной';
  return {
    title,
    landmark:
      detail?.row === corner ? 'Угловой дом' : year >= shopFrom && year < 1918 ? 'Булочная Бухарина' : title,
    story:
      detail?.fact ??
      'Для этого времени точный вид владения неизвестен. Окружение взято из общего слоя атласа.',
    route:
      year >= shopFrom && names
        ? names.join(' и ') +
          '. Пройдите вдоль витрин к перекрёстку. Смените год на месте, чтобы сравнить высоту зданий и линию крыш.'
        : 'Смените год на 1911-й, чтобы увидеть булочную и угловой особняк.',
    detail,
  };
}

export function streetNotes(root: HTMLElement, year: number, row: number) {
  const { detail } = streetChapter(year, row);
  root.replaceChildren();
  if (!detail) return;
  const note = document.createElement('p');
  note.textContent = detail.note;
  const links = document.createElement('p');
  links.className = 'links';
  const review = document.createElement('a');
  review.href = '/yaroslavl#object=' + detail.row + '&year=' + year;
  review.textContent = 'Карточка и источники в атласе';
  links.append(review);
  root.append(note);
  if (year >= 2008) tileDetail(root);
  root.append(links);
}

export function streetPage(district: Street) {
  const market = district === 'kazanskaya',
    name = market ? 'Казанская' : 'Андропова';
  document.body.dataset.district = district;
  document.title = 'Ярославль · ' + (market ? 'Казанская улица' : address) + ' · Прогулка';
  document
    .getElementById('view')!
    .setAttribute('aria-label', market ? 'Прогулка по Казанской улице' : 'Прогулка по улице Андропова');
  document
    .getElementById('plan')!
    .setAttribute(
      'aria-label',
      market ? 'План улицы у Гостиного двора' : 'План участка у бывшей булочной Бухарина'
    );
  document.querySelector('#badge span')!.textContent = name;
  document.querySelector('#location')!.textContent = market ? name : address;
  // The dated caption arrives with the first frame. Do not show the
  // default Strelka landmark during loading or on a failed launch.
  document.querySelector('#landmark')!.textContent = market ? 'Гостиный двор' : 'Угол с Максимова';
  const link = document.querySelector<HTMLAnchorElement>(market ? '#market-district' : '#other-district')!;
  link.href = '/yaroslavl-walk';
  link.textContent = 'Вернуться на Стрелку';
  for (const item of document.querySelectorAll<HTMLElement>('.era')) {
    item.querySelector('img')?.remove();
    item.querySelector('small')!.textContent = (market ? marketChapter : streetChapter)(
      Number(item.dataset.year)
    ).title;
  }
}
