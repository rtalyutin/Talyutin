import registry from './wartime.json' with { type: 'json' };
import { archHouse, archWalls } from './arch-house.js';
import { actorsHouse, actorsWalls } from './actors-house.js';
import { surveyPortrait } from './sobinova.js';

const { arch, actors, clearings } = registry;
export const archRow = arch.id;
const quarter = new Map(actors.map((house) => [house.id, house]));
const buildings = [arch, ...actors];
export const wartimeIds = buildings.map(({ id }) => id);
const keys = new Map(buildings.map((item) => ['house-' + item.osm, item]));
export const wartimeRow = (id) => id === archRow || quarter.has(id);

// A fresh survey import already carries the corrected dates. The frozen Y3D1
// release still contains the original estimates. Reject any other binding
// before changing a single record, including redirects and duplicate keys.
export function registerWartime(profiles, edition) {
  const { objects, houses, gaps, redirects } = profiles;
  const { calendar, sources } = edition;
  const first = calendar.indexOf(arch.first);
  if (
    registry.version !== 1 ||
    first < 1 ||
    keys.size !== 10 ||
    quarter.size !== 9 ||
    [...arch.sources, 'actorsNine', 'mpvo34', ...actors.map((item) => item.source)].some(
      (key) => !sources[key]
    )
  )
    throw new Error('Неполный реестр Ярославля 1941–1950');
  const found = new Set();
  for (let id = 1; id < objects.length; id++) {
    const row = objects[id];
    const site = keys.get(row[0]);
    if (!site) continue;
    if (
      site.id !== id ||
      row[8] !== site.osm ||
      row[6] !== 'survey' ||
      row[7] ||
      ![site.previous, site.first].includes(row[1]) ||
      row[2] !== 2027 ||
      !houses[row[0]] ||
      gaps[id] ||
      redirects[id]
    )
      throw new Error('Изменилась привязка дома ' + site.osm);
    found.add(site);
  }
  if (found.size !== buildings.length) throw new Error('Отсутствует дом в реестре 1941–1950');
  for (const [id, key, x, y, end] of clearings) {
    const row = objects[id];
    if (
      row?.[0] !== key ||
      row[9] !== x ||
      row[10] !== y ||
      row[6] !== 'grove' ||
      ![end, arch.first].includes(row[2]) ||
      row[1] >= arch.first ||
      redirects[id] ||
      gaps[id]
    )
      throw new Error('Изменилось окружение дома с аркой ' + id);
  }
  for (const site of buildings) {
    const row = objects[site.id];
    const house = houses[row[0]];
    row[1] = site.first;
    house[0] = site === arch ? arch.title : site.address + ' · Актёрский квартал';
    house[4] = site.source !== 'actorsPeriod';
    house[7] = site.source ?? 'arch11';
    // The nine outlying houses have no movie coverage. Keep their -1 indices.
    if (site === arch && row[3] >= 0) row[3] = first;
  }
  // Match the generator's vegetation mask without deleting or renumbering trees.
  for (const [id] of clearings) {
    const row = objects[id];
    row[2] = arch.first;
    if (row[4] >= first) row[4] = first - 1;
  }
}

function model(row, build, rings, top, radius, angle) {
  return { row, build, rings, top, radius, portrait: () => surveyPortrait(build(), angle) };
}
const archModels = [false, true].map((damaged) =>
  model(archRow, () => archHouse(archRow, damaged), archWalls(damaged), 16.93, 46, 142)
);
const cores = new Map(
  actors.map(({ id }) => [id, model(id, () => actorsHouse(id), actorsWalls(id), 10.1, 18, 122)])
);

// The 1950 cut-off is the scope of the study. It does not date repairs.
const wingsOnly = (year) => year >= Number(arch.damage[0].slice(0, 4)) && year <= 1950;
export function wartimeModel(id, year) {
  if (id === archRow && year >= arch.first) return archModels[Number(wingsOnly(year))];
  if (year <= 1950 && quarter.get(id)?.first <= year) return cores.get(id);
}

export function wartimePlots(year, positions) {
  const plots = new Map();
  for (const { id } of buildings) {
    const phase = wartimeModel(id, year);
    if (!phase) continue;
    const o = 16 * id;
    const walls = phase.rings.map((ring) => ring.map(([x, y]) => [positions[o] + x, positions[o + 1] + y]));
    plots.set(id, { phase, walls, radius: phase.radius, top: phase.top });
  }
  return plots;
}

export function wartimeFacts(id, year) {
  if (id === archRow) {
    const state = wingsOnly(year)
      ? 'Показаны уцелевшие крылья. Состояние двух центральных секций в выбранном году неизвестно. Ширина пролома и скол стены показаны приблизительно.'
      : year < 1943
        ? 'Показан довоенный вид. Положение проезда оценено по контуру здания, размеры свода и детали фасада приблизительны.'
        : 'В поздних видах показан восстановленный дом. Когда закончили ремонт арки, установить не удалось.';
    return [
      'К 1937 году дом уже стоял. В ночь с 9 на 10 июня 1943 года бомба разрушила две секции с аркой и повредила стену левого крыла. В списке МПВО указано ' +
        arch.destroyedPercent +
        '% разрушения. В ночь с 20 на 21 июня в доме выгорели квартиры.',
      state,
      arch.sources,
    ];
  }
  const site = quarter.get(id);
  if (!site) return;
  const date =
    site.source === 'actors12'
      ? 'По данным «Яркуба», этот двухэтажный кирпичный дом построили в 1948 году.'
      : site.source === 'actorsQuarter'
        ? 'Этот дом построили для артистов Волковского театра в 1948–1949 годах. В конце этого периода он уже существовал.'
        : 'Первые девять домов ансамбля относят к 1948–1950 годам. Точная дата сдачи этого дома неизвестна.';
  const shape =
    year <= 1950
      ? 'Ранний облик показан условно в два этажа, без поздних пристроек. Размеры взяты по современному контуру.'
      : 'В поздних видах использован современный контур. Даты перестроек не установлены.';
  return [
    date +
      ' На этих улицах в ночь с 9 на 10 июня 1943 года сгорели деревянные дома. Пётр Курицын проектировал новый квартал в 1946–1947 годах.',
    (site.source === 'actorsPeriod'
      ? 'Показ с 1950 года предположительный. Очерёдность строительства уточняется. '
      : '') +
      shape +
      ' Привязка сгоревших дворов к нынешним домам неизвестна.',
    [...new Set([site.source, 'actorsQuarter', 'actorsNine', 'mpvo34', 'mpvo35'])],
  ];
}

export function wartimePeriod(id) {
  const site = quarter.get(id);
  if (site?.source === 'actorsPeriod') return 'Строительство ансамбля · с 1950 года показан условно';
  if (site?.source === 'actorsQuarter') return 'Построен в 1948–1949 годах';
  if (id === archRow) return 'Существовал к 1937 году · срок восстановления неизвестен';
}
