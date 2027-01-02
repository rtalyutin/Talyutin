import type { Point } from './plan.ts';
import { project } from './structures.ts';

// OSM w244429137, w244433163. Looking from Pochtovaya, +u is left,
// +v returns to the entrance. This origin is NOT the 2024 entrance stela.
export const origin: Point = [552.13, -133.17];
export const angle = Math.PI / 4;
export const at = project(origin, angle);
export function local(x: number, y: number): Point {
  const dx = x - origin[0],
    dy = y - origin[1];
  return [(dx + dy) * Math.SQRT1_2, (dy - dx) * Math.SQRT1_2];
}

export const peaceKey = 'green-memorial';
export const firstView = 1964;
export function peaceReading(year: number, key: string) {
  if (key !== peaceKey || year < firstView) return;
  if (year < 1965)
    return {
      name: 'До закладки мемориала',
      note: 'Перед сквером ещё нет памятного камня. Его установят 9 мая 1965 года.',
      refs: ['peaceArchive'],
    };
  if (year < 1968)
    return {
      name: 'Закладной камень у Почтовой',
      note: '9 мая 1965 года заложили памятник. На фотографиях видна плита с табличкой. Её положение относительно будущего огня приблизительно.',
      refs: ['peaceArchive'],
    };
  const opening =
    'Огонь зажгли 29 октября 1968 года. Слева на гранитном пилоне изображён воин, справа — труженица тыла.';
  const view =
    year < 2006
      ? ' За пилонами виден сквер на месте старого собора. Ранний план аллей условен.'
      : year < 2010
        ? ' За аллеями идёт строительство Успенского собора.'
        : ' В просвете между пилонами виден новый Успенский собор.';
  const works =
    year < 2024
      ? ''
      : ' После ремонта 2024 года у Почтовой стоят ещё две стелы. Боковые аллеи сохранили прежнее направление.';
  return {
    name: year < 2024 ? 'Вечный огонь и бульвар Мира' : 'Вечный огонь и две стелы у входа',
    note: opening + view + works,
    refs: ['peaceArchive', 'peaceCalendar', 'osm', ...(year >= 2024 ? ['peaceNew', 'peaceDone'] : [])],
  };
}

// The source relief interpolates a hollow through the two plinths. Cut a
// single terrace only around the monument, blending back into the verges.
export function terrace(x: number, y: number, height: number, datum = 18.9) {
  const [u, v] = local(x, y);
  const edge = Math.max(0, Math.min(1, (25 - Math.abs(u)) / 11, (33 - v) / 15, (v + 20) / 13));
  return height + (datum - height) * edge * edge * (3 - 2 * edge);
}

// Interpolate the two independent axes of w336839084, not a centreline
// across the lawns. The early walks have no surveyed cross connections.
export function lane(side: number, v: number) {
  return side > 0 ? 13.7 - v * 0.007 : -13 - v * 0.045;
}
export function inGarden(x: number, y: number) {
  const [u, v] = local(x, y);
  return v >= -165 && v < 49 && u > -32 - 0.04 * v && u < 36;
}
// Smooth the step over one footfall, independently of the terrain mesh.
export function stepHeight(x: number, y: number) {
  const [u, v] = local(x, y);
  const edge = Math.min(8.7 - Math.abs(u), 4 - Math.abs(v - 2.35));
  return 0.18 * Math.max(0, Math.min(1, 0.5 + edge / 0.44));
}

// End of the paving at the near kerb of the transverse road.
export const forecourtEnd = 42.8;
export const entrance = [-8.25, 6.35] as const;
export const crossways = [-31, -70, -100, -129.5];
export function peacePlan(year: number) {
  if (year < 1968) return;
  const modern = year >= 2010;
  const ways: [string, number, Point[]][] = [];
  const plots: [string, Point[]][] = [];
  // Rounded lawn contours from w545868295/296/299/300/302/304/306/307/309.
  // Leave the perimeter and the transverse junctions in the underlying cover.
  if (modern) {
    const lawn = (...points: Point[]) => plots.push(['lawn', points.map(([u, v]) => at(u, v))]);
    lawn([-34, 48], [-9, 49], [-8, 19], [-17, 16], [-16, -1], [-11, -164], [-25, -164], [-33, 14]);
    lawn([7, 48], [40, 49], [40, -28], [18, -27], [19, 11], [23, 11], [23, 16], [18, 16], [18, 19], [9, 19]);
    lawn([18, -35], [40, -35], [39, -97], [18, -98]);
    lawn([18, -103], [39, -102], [39, -165], [18, -165]);
    for (const [v, end, right, far, left] of [
      [-2, -29, -9.5, -8.6, 12],
      [-34, -68, -7.5, -5.8, 12.5],
      [-72, -99, -6, -4.6, 12.8],
      [-103, -128, -5, -3.7, 12.6],
      [-132, -165, -3.8, -2.3, 13],
    ])
      lawn([right, v], [left, v], [left, end], [far, end]);
  } else plots.push(['lawn', [at(-31.5, 48), at(-25, -165), at(36, -165), at(36, 48)]]);
  const tile = year >= 2024 ? 'paving' : 'square';
  plots.push([tile, [at(-16, -1.8), at(16, -1.8), at(16, 19), at(-16, 19)]]);
  plots.push([
    tile,
    [at(entrance[0], 18), at(entrance[1], 18), at(entrance[1], forecourtEnd), at(entrance[0], forecourtEnd)],
  ]);
  for (const s of [-1, 1]) {
    const edge = (v: number) => at(modern ? lane(s, v) : s * 12, v);
    ways.push([tile, modern ? 5 : 4, [edge(0), edge(-165), at(modern ? lane(s, -180) : s * 12, -180)]]);
  }
  if (modern) {
    for (const v of crossways)
      ways.push([tile, 4, [at(lane(-1, v), v), at(v === -31 || v === -100 ? 36 : lane(1, v), v)]]);
    ways.push([tile, 4, [at(15, 10.37), at(36, 10.37)]]);
  }
  return { ways, plots };
}

// Retain the whole original walk. Only the narrow boulevard west of its
// boundary is opened to the foot camera, never the neighbouring blocks.
export const westLimit = 500;
export function peaceEdge(x: number, z: number) {
  const [u, v] = local(x, -z);
  return Math.max(x - 628, Math.min(49 - v, 28 + u, 36 - u));
}

export type Plant = { root: Point; kind: 'spruce' | 'tilia'; height: number; radius: number; yaw: number };
export function peaceTrees(year: number) {
  const plants: Plant[] = [];
  if (year < 1968) return plants;
  function tree(u: number, v: number, h: number, kind: Plant['kind'] = 'tilia') {
    const yaw = Math.sin(u * 17 + v) * Math.PI;
    const height = h * (1 + 0.075 * Math.sin(v + 3 * u));
    plants.push({ root: at(u, v), height, yaw, kind, radius: height * (kind === 'spruce' ? 0.234 : 0.334) });
  }
  // The original photographs show a frame of conifers, not a wall across
  // the axis. Keep sightlines between the flower beds and the cathedral.
  for (const [u, v, h] of [
    [-7, -6, 14],
    [8, -6, 15],
    [-6, -23, 12],
    [9, -23, 12],
  ])
    tree(u, v, h * Math.min(1, 0.5 + (year - 1968) / 65), 'spruce');
  for (const [u, v] of [
    [-23, 24],
    [-26, 34],
    [24, 30],
    [-24, -29],
    [24, -25],
    [28, -44],
    [-21, -77],
    [25, -93],
    [-20, -105],
    [21, -150],
    [-17, -150],
  ])
    tree(u, v, year < 1975 ? 8 : 13);
  if (year >= 2010) {
    for (const s of [-1, 1]) {
      for (const v of [-40, -50, -60, -77, -86, -94, -110, -119, -137, -147, -157]) {
        tree(lane(s, v) - s * 4.9, v, year >= 2024 ? 4 : 7);
        if (s < 0) tree(-21 + 0.034 * (v + 90), v + 2.1, year >= 2024 ? 3.8 : 8);
      }
    }
  }
  if (year >= 2024) for (const v of [-6, -11, -15, -19]) tree(21, v, 3.5, 'spruce');
  return plants;
}
