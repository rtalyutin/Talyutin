import { registerVolkov } from './volkov-history.js';
import { wallHistory, wallSources } from './wall-history.js';
import { nativityChurch, yaroslavMonument } from './epiphany-models.js';
import { refectory, sacristy } from './spassky-models.js';
import { belfry } from './spassky-belfry.js';
import { statue } from './spassky-plan.js';
import { portrait } from './strelka-places.js';

const museum = wallSources.spasskyGuide;
const history = [
  'С. Е. Блажевская · Спасо-Преображенский монастырь',
  'https://yarwiki.ru/article/133/monastyr-spaso-preobrazhenskij-v-yaroslavle',
];
const square = [
  'Богоявленская площадь · история названий и транспорта',
  'https://ru.wikipedia.org/wiki/Богоявленская_площадь_(Ярославль)',
];

export function squareTitle(year) {
  if (year < 1778) return 'У церкви Рождества Богородицы';
  if (year < 1900) return 'Рождественская площадь';
  if (year >= 1920 && year < 1992) return 'Площадь Подбельского';
  return 'Богоявленская площадь';
}

const dining = 16387;
const refectoryTrees = [4164, 4433, 4623, 4840, 6527, 6721];
const chambers = 1650;
export function siteAt(site, year) {
  return site.early && year < site.start ? site.early : site;
}

export const replacedBuildings = new Set([dining, 16389, 16567]);

// Local meshes use the same metre frame as Y3D1. Only the two new monuments
// need public rows. Their numbers follow the Volkov Square records, before any
// temporary park instances. Keep the two OSM address rows for the museum.
export function cityHistory(profiles, edition) {
  const { objects, gaps, redirects } = profiles;
  const bindings = [
    [dining, 'house-w45013530', 1530, 1516],
    ...refectoryTrees.map((id) => [id, 'apple', 1010]),
    [16389, 'house-w45013532', 1800, 1817],
    [16567, 'house-w617223486', 1858],
    [14371, 'curtain', 1580],
    [33136, 'tilia', 1010],
    [24902, 'posad', 1399],
    [24901, 'posad', 1512],
  ];
  for (const [id, key, ...dates] of bindings) {
    const row = objects[id];
    if (row?.[0] !== key || !dates.includes(row[1]) || row[7] || redirects[id] || gaps[id])
      throw Error('Изменилась привязка Богоявленской площади и монастыря · ' + id);
  }
  const bell = objects[7956];
  if (
    bell?.[0] !== 'belfry' ||
    bell[1] !== 1824 ||
    bell[7] !== 'bells' ||
    bell[8] !== 'w45013547' ||
    redirects[7956] ||
    gaps[7956]
  )
    throw Error('Изменилась привязка звонницы');
  // The frozen survey still includes orchard trees through 1529. The
  // generator clips these automatically at the start of the building.
  if (refectoryTrees.some((id) => ![1516, 1530].includes(objects[id][2])))
    throw Error('Изменилась привязка деревьев у трапезной');
  // The mapped footprint at the Water Gate and the wall opening describe
  // a single building. An old link to either must show the same gate.
  const walls = wallHistory({ ...profiles, redirects: { ...redirects, 16567: 14371 } }, edition);
  const { objects: rows } = registerVolkov(walls.index, edition);
  const sites = new Map();
  function period(id, start, end, point) {
    const first = edition.calendar.findIndex((y) => y >= start && y < end);
    const last = edition.calendar.findLastIndex((y) => y >= start && y < end);
    if (first < 0) throw Error('Нет даты показа объекта № ' + id);
    const [key, , , , , best, origin, group, osm] = rows[id];
    rows[id] = [
      key,
      start,
      end,
      first,
      last,
      Math.max(first, Math.min(last, best)),
      origin,
      group,
      osm,
      ...point,
    ];
  }
  // The imported linden occupies the centre of both monuments. The two
  // conjectural posad courtyards obstruct the church and the regular plan.
  for (const [id, end] of [
    ...refectoryTrees.map((id) => [id, 1516]),
    [33136, 1720],
    [24902, 1720],
    [24901, 1778],
  ]) {
    const row = rows[id];
    period(id, row[1], end, row.slice(9));
  }

  function add(record) {
    const { form, start, end = 2027, angle = 0, centre = form.centre, view = -32 } = record;
    const id = record.id ?? rows.length;
    if (id === rows.length) {
      rows.push([record.key, start, end, 0, 0, 0, 'site', '', record.osm ?? '', ...centre]);
    }
    period(id, start, end, centre);
    const key = rows[id][0];
    const { earlyForm, ...details } = record;
    const site = {
      ...details,
      key,
      id,
      row: id,
      centre,
      start,
      end,
      angle,
      portrait: () => portrait(form, view),
    };
    if (earlyForm) {
      site.early = {
        ...site,
        end: chambers,
        title: 'Трапезная палата с Крестовой церковью',
        form: earlyForm,
        portrait: () => portrait(earlyForm, view),
      };
      site.start = chambers;
    }
    sites.set(id, site);
  }
  add({
    key: 'nativity-virgin',
    start: 1720,
    end: 1930,
    centre: [-176.2, -286.9],
    title: 'Церковь Рождества Богородицы',
    area: 'Богоявленская площадь',
    aliases: 'Рождественская площадь Подбельского',
    fact: 'В 1720 году на месте деревянной церкви возвели пятиглавый каменный храм с трапезной и трёхъярусной колокольней над входом. От него площадь получила название Рождественской. Храм закрыли в 1929 году и снесли в 1930-м.',
    note: 'Положение на площади и пропорции восстановлены приблизительно по старым видам и каталогу. Каменная ограда относится к 1820 году.',
    sources: [
      [
        'Яркипедия · описание и фотографии церкви',
        'https://yarwiki.ru/article/159/cerkov-rozhdestva-bogorodicy-v-yaroslavle',
      ],
      ['Соборы.ру · место утраченного храма', 'https://sobory.ru/article/?object=39021'],
      square,
    ],
    form: nativityChurch(),
    view: 52,
  });
  add({
    key: 'yaroslav-wise',
    start: 1993,
    centre: statue,
    osm: 'n552713443',
    title: 'Памятник Ярославу Мудрому',
    area: 'Богоявленская площадь',
    aliases: 'Ярослав Мудрый площадь Подбельского',
    fact: 'Памятник работы Олега Комова открыли 23 октября 1993 года. Князь обращён к Московскому проспекту. В правой руке он держит опущенный меч, в левой — модель города.',
    note: 'Место сверено с современной картой. Черты лица, рельефы постамента и рисунок цветников переданы условно. Первый срез после открытия — 1995 год.',
    sources: [
      [
        'Памятник основателю города · история и фотографии',
        'https://ru.wikipedia.org/wiki/Памятник_Ярославу_Мудрому_(Ярославль)',
      ],
      square,
    ],
    form: yaroslavMonument(),
    view: 25,
  });
  add({
    id: dining,
    start: 1516,
    title: 'Трапезная палата и настоятельские покои',
    area: 'Спасо-Преображенский монастырь',
    fact: 'К западу от собора в 1516 году построили двухэтажную трапезную палату с Крестовой церковью. В XVII веке к палате пристроили настоятельские покои.',
    note: 'Габариты позднего комплекса сверены с контуром на карте. Границу раннего объёма, высоту кровли и оконные оси восстановили приблизительно. 1650 год условно обозначает середину XVII века.',
    sources: [
      museum,
      history,
      ['ЕГРОКН · Трапезная палата', 'https://ru-monuments.toolforge.org/get_info.php?id=762110003750026'],
    ],
    form: refectory(),
    view: 145,
    earlyForm: { ...refectory(false), variant: 'refectory-1516', complete: true },
  });
  add({
    id: 16389,
    start: 1817,
    title: 'Ризница',
    area: 'Спасо-Преображенский монастырь',
    fact: 'В 1816–1817 годах у северной стены бывшего монастыря построили ризницу Архиерейского дома. Здесь хранили церковную утварь и облачения.',
    note: 'Положение и размеры в плане приняты по современной застройке. Фасады показаны по фотографиям, цвет и высота здания приблизительны.',
    sources: [
      museum,
      ['ЕГРОКН · Ризница', 'https://ru-monuments.toolforge.org/get_info.php?id=762110003750106'],
      [
        'Вид ризницы с северо-востока',
        'https://commons.wikimedia.org/wiki/File:Former_sacristy_of_the_Bishop_House,_view_from_northeast_in_winter.jpg',
      ],
    ],
    form: sacristy(),
  });
  add({
    id: 7956,
    start: 1824,
    title: 'Звонница Спасского монастыря',
    area: 'Спасо-Преображенский монастырь',
    fact: 'В 1823–1824 годах по проекту Петра Панькова над звонницей возвели новый ярус. За тремя арками видны колокола. Со смотровой площадки на высоте 32 метров открывается вид на Которосль.',
    note: 'План привязан к контуру церкви Печерской иконы Божией Матери. Размеры арок, завершение с часами и развеска колоколов восстановлены по фотографиям. Поздние детали обобщены для всего периода.',
    sources: [
      museum,
      ['Музей-заповедник · Звонница', 'https://yarkremlin.ru/events/permanent/zvonnitsa/'],
      ['ЕГРОКН · Звонница', 'https://ru-monuments.toolforge.org/get_info.php?id=762110003750036'],
    ],
    form: belfry(),
    view: -74,
  });
  const titles = new Map(Array.from(sites.values(), ({ key, title }) => [key, title]));
  return { ...walls, sites, titles, derivedCount: rows.length - objects.length };
}

export function placeSpassky(sites, year, positions, level, models) {
  for (const site of sites.values()) {
    const {
      id,
      key,
      centre: [x, y],
      angle,
      end,
    } = site;
    const start = site.early?.start ?? site.start;
    positions.set([x, y, level(x, y) - 0.07, angle, 1, 1, 1, 0, 1, 1, 1, start, 1, 1, 1, end], id * 16);
    const phase = siteAt(site, year);
    if (phase !== site && year >= start) models.set(key, phase.form);
  }
}
