import { bankPlants, pond } from './frol-banks.js';
import { frolBridge, frolWorks } from './frol-bridge.js';
import { frolPlot, frolQuarter, quarterGround } from './frol-quarter.js';
import { frolWays } from './wall-passages.js';
import { frolAt, frolCoordinates } from './frol-calendar.js';
import { frolHeight, frolClearing, lowerPath } from './frol-relief.js';
import { bridgeKey, descentHeight, descentPlan, onDescent, trafficLane } from './volga-descent.js';
import { courtHeight, courtYear, inCourt, volgaCourt } from '../yaroslavl-walk/src/strelka/volga-court.ts';
import { volgaBridge, volgaBridgePhase } from '../yaroslavl-walk/src/strelka/volga-bridge.ts';
import { powderTower } from '../yaroslavl-walk/src/strelka/arsenal.ts';
import { eternal } from '../yaroslavl-walk/src/strelka/eternal.ts';
import { inGarden, peacePlan, peaceTrees, terrace } from '../yaroslavl-walk/src/strelka/peace.ts';
import { peaceGround } from '../yaroslavl-walk/src/strelka/peace-paths.ts';
import { peaceFurniture } from '../yaroslavl-walk/src/strelka/peace-furniture.ts';
import { capePlan } from '../yaroslavl-walk/src/strelka/cape.ts';
import { capeHouses, capeScenery } from '../yaroslavl-walk/src/strelka/cape-scenery.ts';
import { spasskyDetails } from './spassky-details.js';
import { rootHeight } from './grass.js';
import { species } from './tree-model.js';
import { activeIn } from '../yaroslavl-walk/src/strelka/plan.ts';
import { limes, rebuildStand } from '../yaroslavl-walk/src/strelka/planting.ts';
import { gardenAt, flankRoads } from '../yaroslavl-walk/src/strelka/parade.ts';
import { placeLime, facade } from './strelka.js';
import { monument, basin } from '../yaroslavl-walk/src/strelka/monument.ts';
import { streetScenery } from '../yaroslavl-walk/src/strelka/square-life.ts';
import {
  gardenAtYear,
  gardenTree,
  boulevard,
  gardenFurniture,
} from '../yaroslavl-walk/src/strelka/garden-history.ts';
import {
  fieldAt,
  valleyHeight,
  stadiumFrame,
  apronDistance,
  valleyBounds,
  bareHollow,
} from '../yaroslavl-walk/src/strelka/medveditsa.ts';
import {
  cathedralGrass,
  eastVerge,
  sideDrives,
  wornPaths,
  bottomPath,
  ravineMeadow,
  volgaSlope,
} from '../yaroslavl-walk/src/strelka/precinct.ts';
import { stadium } from '../yaroslavl-walk/src/strelka/stadium.ts';

// Only the two cuts differ from the imported era. Keep separate immutable
// arrays for a curtain across the change to a level playing field.
export function gradeFor(year) {
  const field = fieldAt(year);
  if (activeIn(year)) return;
  if (field === 'natural') return year >= 1101 ? 'path' : undefined;
  return field === 'hollow' ? 'hollow' : year >= 1968 ? 'terrace' : 'bowl';
}

export function reliefKey(year, grade) {
  const { linked, market, yards, woodChurch, church, filled } = frolAt(year);
  return [grade, linked, market, yards, woodChurch, church, filled, year >= 1820, year >= courtYear].join(
    '/'
  );
}

const bounds = { ...valleyBounds, east: 746, north: 95 };

export function valleySurface(meta, source, grade, year) {
  const {
    origin: [x0, y0],
    cell,
    grid: [columns, rows],
  } = meta;
  const { west, east, south, north } = bounds;
  const i0 = Math.ceil((west - x0) / cell),
    i1 = Math.floor((east - x0) / cell);
  const j0 = Math.ceil((south - y0) / cell),
    j1 = Math.floor((north - y0) / cell);
  if (i0 < 1 || j0 < 1 || i1 >= columns - 1 || j1 >= rows - 1 || source.values.length !== columns * rows)
    throw Error('Овраги вне сетки атласа.');
  const values = source.values.slice();
  const state = frolAt(year);
  for (let j = j0; j <= j1; j++) {
    for (let i = i0; i <= i1; i++) {
      const index = i + columns * j;
      const x = x0 + i * cell,
        y = y0 + j * cell;
      let z = values[index];
      if (year >= 1832) z = valleyHeight(grade === 'hollow' ? 'hollow' : 'stadium', x, y, z);
      if (year < 1950) z = frolHeight(state, x, y, z);
      z = descentHeight(x, y, z, year);
      if (year >= courtYear && x > 540) z = courtHeight(x, y, z);
      values[index] = z;
    }
  }
  if (grade === 'terrace') {
    for (let j = Math.ceil((-171 - y0) / cell); j <= (-91 - y0) / cell; j++) {
      for (let i = Math.ceil((510 - x0) / cell); i <= (590 - x0) / cell; i++) {
        const k = i + columns * j;
        values[k] = terrace(x0 + i * cell, y0 + j * cell, values[k]);
      }
    }
  }
  const valley = valleyLevel(meta, values, source.level, grade);
  const level =
    grade === 'terrace' ? (x, y) => (inGarden(x, y) ? rootHeight(meta, values, x, y) : valley(x, y)) : valley;
  return { era: source.era, baseGrid: source, grade, reliefKey: reliefKey(year, grade), values, level };
}

// The ravine uses the triangles of the rendered mesh even when another
// dated overlay changes the ground on the other side of town.
export function valleyLevel(meta, values, fallback) {
  const { west, east, south, north } = bounds;
  const { cell } = meta;
  return (x, y) =>
    x < west - cell || x > east + cell || y < south - cell || y > north + cell
      ? fallback(x, y)
      : rootHeight(meta, values, x, y);
}

const replacedPlots = new Set(['green-garden', 'green-fountain', 'green-peace', 'green-restored']);
export function landUse(year, plan, gardens) {
  const local = precinctPlan(year, plan, gardens);
  if (year >= 1101 && year < 1835) {
    const state = frolAt(year);
    const overlay = quarterGround(year);
    const key = [
      'frol',
      reliefKey(year, gradeFor(year)),
      state.bridge,
      state.second,
      state.squareApproach,
      state.wet,
      state.works,
    ].join('-');
    for (const [kind, width, points] of frolWays(year)) {
      overlay.ways.push([kind === 'square' ? 'setts' : kind === 'works' ? 'earth' : kind, width, points]);
    }
    if (state.linked && !state.filled) overlay.ways.push(['bank', 1.45, lowerPath(year)]);
    local.plan = {
      ...local.plan,
      ravine: state,
      gardens: { ...local.plan.gardens, [key]: overlay, 'green-ravine': { plots: [], ways: [] } },
    };
    local.plots = [...local.plots.filter((name) => name !== 'green-ravine'), key];
  }
  const road = descentPlan(year);
  if (!road) return local;
  // The garden texture is also used in winter and beyond the street shader's range.
  const ways = road.ways.flatMap(([kind, width, points]) => {
    const cover = kind === 'square' ? 'setts' : kind === 'asphalt' || kind === 'marked' ? 'roadway' : kind;
    return width < 4
      ? [[cover, width, points]]
      : [
          ['gravel', width + 0.85, points],
          [cover, width, points],
        ];
  });
  const next = {
    ...local.plan,
    surfaces: { ...plan.surfaces, bank: [145, 126, 87], setts: [134, 118, 98], roadway: [91, 94, 92] },
    gardens: { ...local.plan.gardens, [road.key]: { ways, plots: [] } },
  };
  return { plan: next, plots: [...local.plots, road.key] };
}

function precinctPlan(year, plan, gardens) {
  if (activeIn(year))
    return { plan, plots: gardens.filter((key) => !replacedPlots.has(key) && key !== 'green-lyceum') };
  if (fieldAt(year) === 'natural') return { plan, plots: gardens };
  const phase = gardenAtYear(year);
  const { plots, ways } = boulevard(year);
  if (year >= 1835) plots.push(['turf', ravineMeadow], ['turf', volgaSlope]);
  if (phase.planted)
    for (const points of flankRoads) ways.push([year < 1950 ? 'earth' : 'paving', 4.95, points.slice(1)]);
  if (fieldAt(year) === 'hollow') {
    if (year >= 1835) {
      ways.push(['trail', 2.4, bottomPath]);
      plots.push(['turf', eastVerge], ['turf', cathedralGrass]);
      for (const drive of sideDrives.slice(0, 2)) ways.push(['earth', 5.38, drive]);
      ways.push(['earth', 5.38, [...sideDrives[2].slice(0, 6), sideDrives[0][0]]]);
      for (const path of wornPaths) ways.push(['trail', 1.64, path]);
      ways.push(['trail', 2.58, [gardenAt(0, -2), gardenAt(3, -48), gardenAt(8, -100), gardenAt(3, -182)]]);
    }
  }
  // The key describes the actual cover, including the state of the axis.
  // Never reuse the pre-war texture on the other side of a comparison.
  const key = [
    'medveditsa',
    year >= 1835,
    phase.planted,
    phase.pillar,
    phase.fountain,
    phase.memorial,
    phase.material,
    phase.flame,
    gradeFor(year),
  ].join('-');
  const next = { ...plan, gardens: { ...plan.gardens, [key]: { plots, ways } } };
  const names = gardens.filter((k) => !replacedPlots.has(k));
  const peace = peacePlan(year);
  if (names.includes('green-memorial')) {
    // Retain the registered garden stop, retire the imported axial road.
    next.gardens['green-memorial'] = { plots: [], ways: [] };
    if (peace) {
      const id =
        year < 2010
          ? 'peace-1968'
          : year < 2024
            ? 'peace-2010'
            : year === 2026
              ? 'peace-winter'
              : 'peace-2024';
      next.gardens[id] =
        year === 2026 ? { ...peace, plots: peace.plots.filter(([type]) => type !== 'lawn') } : peace;
      next.peace = peaceTrees(year);
      names.push(id);
    }
  }
  const cape = capePlan(year);
  if (!cape) return { plan: next, plots: [...names, key] };
  // Preserve the public garden keys in the menu but retire the imported
  // tracks in the paint, vegetation and street passes together.
  const id = 'cape-' + cape.phase;
  next.gardens[id] = cape;
  next.cape = cape;
  if (names.includes('green-ruins')) {
    next.gardens['green-ruins'] = {
      plots: [],
      ways: cape.workWays,
    };
  }
  const retired = ['green-ruins', 'green-lyceum-site', 'green-lawn'];
  return { plan: next, plots: [...names.filter((k) => !retired.includes(k)), key, id] };
}

function install(models, positions, i, name, structure, variant) {
  const [x, y] = structure.source;
  if (Math.hypot(positions[i] - x, positions[i + 1] - y) > 0.02) throw Error('Изменилась привязка ' + name);
  positions.set([...structure.centre, structure.floor, structure.angle, 1, 1, 1, 0, 1, 1, 1], i);
  positions.set([1, 1, 1], i + 12);
  models.set(name, { ...facade(structure), variant });
}

// Preserve the catalogue's inclusive birth and exclusive end. The 92
// existing lime ids grow on their recorded curves, in the four groups
// shared with 1911. Duplicate generic trees, benches and rail fragments
// would otherwise occupy the path or the new stadium.
export function setOut(world, year, positions, surface, place) {
  if (!surface.baseGrid) return;
  const phase = gardenAtYear(year);
  const models = new Map();
  for (const house of capeHouses(year, surface.level)) {
    const row = world.summerRows.get(house.key);
    if (!row || place(row)[0] !== house.key) throw Error('Нет привязки ' + house.key);
    install(models, positions, row * 16, house.key, house, 'cape/' + house.key);
  }
  const bridgeName = bridgeKey(year);
  const state = frolAt(year);
  let lime = 0;
  for (let id = 1; id <= world.meta.count; id++) {
    const i = id * 16,
      x = positions[i],
      y = positions[i + 1];
    if (
      x < 240 ||
      x > bounds.east ||
      y < -332 ||
      y > 192 ||
      year < positions[i + 11] ||
      year >= positions[i + 15]
    )
      continue;

    const row = place(id),
      name = row[0],
      group = row[6];
    if (name === 'auto' && year >= 1968 && x > 475 && y > -151) {
      const lane = trafficLane(x, y, positions[i + 3]);
      if (lane) {
        const [east, north, yaw] = lane;
        positions.set([east, north, surface.level(east, north), yaw], i);
        continue;
      }
    }
    if (name === state.bridge) {
      install(models, positions, i, name, frolBridge(name, year), name + (state.gate ? '/gate' : '/open'));
      continue;
    }
    if (name === bridgeName) {
      const bridge = volgaBridge(year);
      install(models, positions, i, name, bridge, 'volga-bridge/' + volgaBridgePhase(year));
      continue;
    }
    if (name === 'volga' && year >= 1857) {
      install(models, positions, i, name, powderTower(), 'volga/arsenal');
      continue;
    }
    if (year >= 1820 && (name === 'volga-1831' || name === 'volga-gate' || name === 'volga')) {
      positions[i + 2] = surface.level(x, y) - 0.18;
      continue;
    }
    if (name === 'flame') {
      const form = eternal(year, surface.level);
      install(
        models,
        positions,
        i,
        name,
        form,
        'flame/' + (year >= 2018 ? 2018 : year >= 2009 ? 2009 : 1968)
      );
      continue;
    }
    if (
      year >= 1968 &&
      inGarden(x, y) &&
      (species.has(name) || (name === 'park-seat' && group === 'green-memorial'))
    ) {
      positions[i + 11] = positions[i + 15];
      continue;
    }
    if (name === 'garden-lime' && group === 'green-garden') {
      const base = world.fields[5 * world.meta.count + id - 1];
      const growth = positions[i + 6] / base;
      placeLime(world, positions, i, gardenTree(lime++, year), surface.level, growth);
      continue;
    }
    if (name === 'pillar-1829' || name === 'demidov') {
      const model = monument(surface.level, { eagle: phase.pillar !== 'shaft', rails: phase.rails });
      install(models, positions, i, name, model, 'pillar/' + phase.pillar + '/' + phase.rails);
      continue;
    }
    if (name === 'garden-basin') {
      install(models, positions, i, name, basin(surface.level), 'basin/bird');
      continue;
    }
    if (
      (group === 'green-garden-fence' && name === 'gallery-rail') ||
      (group === 'green-fountain' && name === 'garden-bench') ||
      (name === 'park-seat' && (group === 'green-peace' || group === 'green-restored'))
    ) {
      positions[i + 11] = positions[i + 15];
      continue;
    }
    const plant = species.has(name);
    if (year < 1832 && (plant || group === 'posad' || group === 'fort')) {
      const [t, r] = frolCoordinates(x, y);
      if (frolPlot(year, x, y) || frolClearing(state, t, r, plant)) {
        positions[i + 11] = positions[i + 15];
        continue;
      }
    }
    if (plant) {
      const [u, v] = stadiumFrame(x, y);
      if (
        (x > 476 && y > -161 && onDescent(x, y, year)) ||
        (year >= courtYear && inCourt(x, y)) ||
        (phase.planted && rebuildStand(x, y)) ||
        ((surface.grade === 'bowl' || surface.grade === 'terrace') &&
          (apronDistance(u, v) < 13.4 ||
            (Math.abs(u) < 47 && v >= -44 && v <= 40) ||
            (year >= 2026 && u >= 55 && u < 80 && Math.abs(v) < 13))) ||
        (year >= 1830 && bareHollow(x, y))
      ) {
        positions[i + 11] = positions[i + 15];
        continue;
      }
    }
    const { west, south, east, north } = bounds;
    if (x < west || x > east || y < south || y > north) continue;
    const old = surface.baseGrid.level(x, y),
      z = surface.level(x, y);
    if (plant) positions[i + 2] = z + Math.max(-0.21, Math.min(0.16, positions[i + 2] - old));
    else if (group === 'road' || (year < 1900 && ['posad', 'fort', 'regular'].includes(group)))
      positions[i + 2] += z - old;
  }
  if (phase.planted && lime !== limes.length) throw Error('Изменились посадки Демидовского сада.');
  return models;
}

// Scenery is baked into world coordinates per epoch. Row zero is reserved
// by the pick buffer for ground. Never alias it to an unrelated public id.
export function sceneryFor(year, level, cape, peace) {
  const additions = capeScenery(year, level);
  additions.push(...frolQuarter(year, level), ...frolWorks(year, level));
  if (frolAt(year).second) additions.push(frolBridge('frol-second', year));
  if (year >= 1965 && year < 1968) additions.push(eternal(year, level));
  additions.push(...peaceGround(year, level, year === 2026), ...peaceFurniture(year, level));
  const pieces = [
    ...streetScenery(year, level),
    ...gardenFurniture(year, level),
    ...stadium(year, level),
    ...volgaCourt(year, level),
    ...additions,
  ];
  const barriers = [];
  for (const {
    kind,
    root: [x, y],
  } of cape?.plants ?? [])
    if (kind === 'tilia') barriers.push([x - 0.005, y, x + 0.005, y, 0.07]);
  for (const {
    root: [x, y],
    height,
  } of peace ?? [])
    barriers.push([x - 0.005, y, x + 0.005, y, height * 0.013]);
  const parts = [];
  spasskyDetails(year, level, parts, barriers);
  pond(year, level, parts);
  bankPlants(year, level, parts);
  if (!parts.length && !pieces.length) return;
  for (const item of pieces) {
    const { data, radius } = facade(item);
    const [x, y] = item.centre,
      c = Math.cos(item.angle),
      s = Math.sin(item.angle);
    const z = item.floor;
    for (let k = 0; k < data.length; k += 4) {
      const u = data[k],
        v = data[k + 1];
      data[k] = x + u * c - v * s;
      data[k + 1] = y + v * c + u * s;
      data[k + 2] += z;
    }
    for (const ring of item.walls) {
      for (const [j, p] of ring.entries()) barriers.push([...p, ...ring.at(j - 1), 0]);
    }
    parts.push({ x, y, z, radius, data });
  }
  // A change of year can put the eye inside a newly visible shed,
  // beyond the reach of all its individual edges.
  const enclosures = additions.flatMap((item) => item.walls);
  return { parts, barriers, enclosures };
}
