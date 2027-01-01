import { distance } from './field.ts';
import { atLyceum } from './alignment.ts';
import { add, divided, side } from './outdoors.ts';
import type { Point } from './plan.ts';
import { project, ringers, lodgeAngle } from './structures.ts';

export const yardAt = project(ringers.source, lodgeAngle);
export const yardGate = yardAt(-8.8, 5.51);
export const yardBoundary = [
  yardAt(-15.3, 5.51),
  yardAt(-15.3, -12),
  yardAt(-10, -13.6),
  yardAt(14.3, -12),
  yardAt(13.6, 5.51),
];

// The camera and the two renderers use one east/north plan in metres.
// These are display intervals. See docs/strelka-1911-1944.md for dates of evidence.
export function capePhase(year: number) {
  if (year < 1911 || year > 1944) return;
  if (year < 1918) return 'college';
  if (year < 1919) return 'fire';
  if (year < 1925) return 'works';
  if (year < 1929) return 'remains';
  if (year < 1937) return 'cleared';
  if (year < 1944) return 'field';
  return 'park';
}

export const parkNote =
  'К ноябрю на верхней Стрелке разбили сквер. Дорожки и ограду показали по описанию работ на набережной. Липы, смородину и шиповник сажали вдоль неё. Схема посадок в самом сквере неизвестна.';

export function capeReading(year: number, key: string) {
  if (year === 1944 && (key === 'green-lawn' || key === 'green-lyceum-site'))
    return {
      name: key === 'green-lawn' ? 'Верхний сквер на Стрелке' : 'Молодые посадки у бывшего лицея',
      note: parkNote,
      refs: ['capeLevee', 'capePark'],
    };
  if (year === 1941 && key === 'green-lawn')
    return {
      name: 'Площадка на месте собора',
      note: 'На октябрьской аэросъёмке видны открытое место и светлые полосы. Направления троп и их ширина приблизительны.',
      refs: ['capeAir'],
    };
}

export const palette = {
  turf: [98, 128, 69],
  lawn: [90, 133, 71],
  yard: [160, 143, 103],
  trail: [179, 150, 103],
  earth: [173, 141, 93],
  gravel: [187, 172, 143],
  asphalt: [134, 133, 124],
};
type Material = keyof typeof palette;
type Way = [Material, number, Point[]];
type Plot = [Material, Point[]];
export type Plant = { root: Point; kind: 'tilia' | 'shrub'; height: number; radius: number; yaw: number };

// Beyond the end post (683,−367) the 1944 Kotorosl rail continues west.
// Its return skirts the brow. The existing Volga stair stays open at E805.
export const extension: Point[] = [
  [631, -358],
  [644, -360.2],
  [658, -363.5],
  [669, -365.3],
  [683, -367],
];
export const landing: Point[] = [
  [805, -385],
  [805, -392],
  [805, -398.8],
];
const promenade: Point[] = [
  [631, -353],
  [645, -355.4],
  [657, -358],
  [672, -360],
  [685, -362],
  [708, -374],
  [738, -383],
  [756, -385],
  [783, -385],
  landing[0],
  [822, -385],
  [829, -378],
  [829, -372],
  [819, -321],
  [809, -272],
  [798, -229],
];
const front: Point[] = [
  [718, -319],
  [728, -317.8],
  [733, -314],
  [740, -307],
  [747.35, -294.47],
];
const crossing: Point[] = [
  [649, -268],
  [668, -273],
  [684, -278],
  [705, -287],
  [728, -298],
  [747, -317],
  [766, -338],
  [780, -351],
];
const fork: Point[] = [
  [694, -334],
  [702, -315],
  [712, -287],
  [728, -264],
  [745, -243],
  [767, -220],
];
const approach: Point[] = [
  [687, -277],
  [728, -298],
  [749, -316],
  [767, -338],
  [783, -353],
  [797, -361],
  [804, -371],
  landing[0],
];
const green: Point[] = [
  [644, -267],
  [681, -246],
  [732, -234],
  [771, -246],
  [795, -266],
  [815, -351],
  [824, -376],
  [816, -386],
  [756, -387],
  [707, -375],
  [680, -361],
  [647, -355],
  [641, -326],
];
const court: Point[] = [
  [655, -308],
  [666, -310],
  [679, -310],
  [691, -306],
  [700, -306],
  [709, -310],
  front[0],
];
// Preserve a passage past the south end of the building, clear of the
// existing apple trees and of the former garden's surviving lime row.
const south: Point[] = [
  front[0],
  [716, -332],
  [718, -347],
  [722, -356],
  [732, -365],
  [748, -363],
  [769, -365],
  [780, -370],
  [785, -385],
];
const back: Point[] = [
  [780, -370],
  [777, -355],
  [775, -346],
  [780, -335],
  [795, -322],
  [808, -318],
  [818.4, -318],
];
const outward: Point[] = [
  [703, -254],
  [728, -255],
  [745, -254],
  [767, -258],
  [785, -267],
  [809, -272],
];

function plantings(ways: Way[]) {
  const plants: Plant[] = [];
  function band(trace: Point[], setback: number, kind: Plant['kind']) {
    const tree = kind === 'tilia';
    const row = divided(trace, tree ? 8.6 : 1.17);
    for (let i = 1; i < row.length - 1; i++) {
      const t = i * 2.39996 + setback;
      const root = add(row[i], side(row[i - 1], row[i + 1], setback + 0.15 * Math.sin(t)));
      const clear = tree ? 1.12 : 0.62;
      if (ways.some(([, width, points]) => distance(points, ...root) < width / 2 + clear)) continue;
      const scale = 1 + 0.14 * Math.sin(t * 7.61);
      plants.push({
        root,
        kind,
        height: (tree ? 3.13 : 0.69) * scale,
        radius: (tree ? 0.79 : 0.48) * scale,
        yaw: t,
      });
    }
  }
  for (const s of [-1, 1]) {
    band(approach.slice(1, 6), 4.9 * s, 'tilia');
    band(approach.slice(3, 5), 3.12 * s, 'shrub');
  }
  band(fork.slice(2, 4), 3.9, 'tilia');
  band(promenade.slice(0, 5), 4.4, 'tilia');
  return plants;
}

export function capePlan(year: number) {
  const phase = capePhase(year);
  if (!phase || phase === 'college') return;
  const park = phase === 'park',
    field = phase === 'field';
  const workWays: Way[] = [];
  const plots: Plot[] = [[park ? 'lawn' : 'turf', green]];
  const ways: Way[] = [
    [park ? 'asphalt' : 'earth', park ? 4.5 : 3.47, promenade],
    [park ? 'asphalt' : 'trail', 3.24, landing],
  ];
  if (park) {
    ways.push(
      ['asphalt', 4.35, [[649, -268], ...approach]],
      ['asphalt', 3.35, fork],
      [
        'asphalt',
        3.24,
        [
          [749, -316],
          [763, -303],
          [777, -296],
          [791, -291],
          [812.96, -291],
        ],
      ],
      [
        'asphalt',
        3.12,
        [
          [749, -316],
          [741, -329],
          [727, -342],
          [718, -354],
          [708, -374],
        ],
      ]
    );
  } else if (field) {
    // The survey and aerial photo establish open ground and crossings.
    // Keep the 1937 trace through 1941. The buried fill is not a mound.
    ways.push(
      ['earth', 3.2, crossing],
      ['trail', 2.2, fork],
      ['trail', 1.91, [crossing[7], [797, -364], landing[0]]]
    );
  } else {
    ways.push(
      [
        'trail',
        1.93,
        [
          [644, -263],
          [655, -262],
          [665, -267],
          [683, -270],
          [695, -272],
          [704, -275],
        ],
      ],
      ['trail', 1.68, [[662, -268], [680, -283], court[2]]],
      ['earth', 2.58, court],
      ['trail', 1.82, [court[1], [663, -317], [661, -328], [664, -341], [672, -360]]],
      ['trail', 1.96, [[683, -270], [694, -260], ...outward]],
      ['trail', 1.96, [[695, -272], [698, -287], court[4]]],
      ['earth', 2.61, south],
      ['trail', 1.82, [south[5], [754, -374], [756, -385]]]
    );
    if (phase === 'cleared') {
      ways.push(
        [
          'trail',
          1.85,
          [
            [744, -363],
            [747, -345],
            [759, -330],
            [767, -321],
            [789, -310],
            [817, -310],
          ],
        ],
        ['trail', 1.63, [front[0], [735, -317], [752, -321], [767, -321]]]
      );
    } else {
      plots.push(['yard', yardBoundary]);
      ways.push(['trail', 1.64, [court[2], yardGate, yardAt(-9.32, 1)]]);
      const width = phase === 'fire' ? 15.5 : phase === 'works' ? 14.8 : 13.6;
      plots.push([
        'yard',
        [
          atLyceum(-46, -width),
          atLyceum(-46, width),
          atLyceum(-14, width + 1.9),
          atLyceum(15, width + 1.5),
          atLyceum(46, width),
          atLyceum(47, -width),
          atLyceum(28, -width - 1.6),
          atLyceum(0, -width),
        ],
      ]);
      workWays.push(['earth', phase === 'fire' ? 2.1 : 3.04, front], ['earth', 2.7, back]);
      ways.push(...workWays, ['trail', 1.81, [front.at(-1)!, [752, -285], [762, -271], [767, -258]]]);
    }
  }
  return { phase, ways, workWays, plots, plants: park ? plantings(ways) : [] };
}

export type Cape = NonNullable<ReturnType<typeof capePlan>>;
