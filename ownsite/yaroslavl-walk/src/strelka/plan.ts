import { atLyceum } from './alignment.ts';
import size from './dimensions.json' with { type: 'json' };

// Y3D1 local east/north metres. This is a summer interpretation of one
// calendar entry. Dates of the evidence are distinct from the display interval.
export type Point = readonly [east: number, north: number];
export const interval = { from: 1911, to: 1912 } as const;
export const activeIn = (year: number) => interval.from <= year && year < interval.to;

export const additionalSources = {
  sobor67: [
    'Успенский собор зимой, начало XX века · Ярославский музей-заповедник',
    'https://yarkremlin.ru/upload/landing/9d5/uti0hcni7ka0ju2pyjnukhj8opopajp7/67_1x_1x.jpg',
  ],
  sobor68: [
    'Собор и колокольня со стороны площади, начало XX века · Ярославский музей-заповедник',
    'https://yarkremlin.ru/upload/landing/e26/1adwnd6jl66rq2szyw1eg6qszdx2l6cd/68_1x_1x.jpg',
  ],
  archivePlan1913: [
    'План Ярославля 1913 года · Государственный архив Ярославской области, с. 2',
    'https://imap.corp.yararchive.ru/elib/книги/1914-1918.pdf#page=2',
  ],
};
type Source = keyof typeof additionalSources | 'plan11' | 'prokudin' | 'pv209403' | 'pv663881' | 'yw165';
type Evidence = { confidence: 'A' | 'B' | 'C'; sources: readonly Source[]; note: string };
const survey: Evidence = {
  confidence: 'A',
  sources: ['plan11', 'archivePlan1913', 'sobor68'],
  note: 'Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны.',
};
const precinct: Evidence = {
  confidence: 'B',
  sources: ['plan11', 'archivePlan1913', 'prokudin'],
  note: 'От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна.',
};
const grass: Evidence = {
  confidence: 'C',
  sources: ['prokudin', 'pv663881', 'plan11'],
  note: 'Группы низкой травы у края прохода и под кронами. Рисунок дернины условен.',
};
const wornGrass: Evidence = {
  confidence: 'B',
  sources: ['yw165', 'sobor68', 'plan11'],
  note: 'Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны.',
};
const slope: Evidence = {
  confidence: 'C',
  sources: ['plan11', 'archivePlan1913'],
  note: 'Переход к датированным посадкам и откосу по высотам атласа.',
};
const track: Evidence = {
  confidence: 'B',
  sources: ['sobor67', 'sobor68', 'yw165', 'plan11'],
  note: 'Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны.',
};
const path: Evidence = {
  confidence: 'C',
  sources: ['sobor68', 'plan11', 'prokudin'],
  note: 'Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена.',
};

export type Cover = 'square' | 'court' | 'turf' | 'worn' | 'bank' | 'cart' | 'foot' | 'sand';
export type Zone = Evidence &
  typeof interval & {
    id: string;
    cover: Cover;
    priority: number;
    points: readonly Point[];
    width: number;
  };
const priority = { square: 0, court: 1, bank: 2, turf: 3, worn: 3, foot: 4, sand: 5, cart: 6 };
function zone(id: string, cover: Cover, evidence: Evidence, points: Point[], width = 0): Zone {
  return { id, cover, ...interval, ...evidence, priority: priority[cover], points, width };
}

// The same footpath crosses the seam between the square and the bank.
export const lodgeWalk: Point[] = [
  [666, -309],
  [662, -319],
  [661, -330],
  [664, -337],
];

// The first ring clips all the other polygons and corridors. Anchors are the
// courtyard path, high bank, ends of the lyceum, survey houses and orchard.
export const boundary = zone('sobornaya', 'square', survey, [
  [628, -262],
  [641, -245],
  [655, -220],
  [675, -215],
  [700, -226],
  [733, -229],
  [763, -248],
  [782, -269],
  [793, -284],
  [786, -297],
  [763, -295],
  [742, -337],
  [749, -364],
  [731, -366],
  [705, -359],
  [684, -344],
  [658, -336],
  [638, -315],
  [630, -292],
]);
export const zones: Zone[] = [
  boundary,
  zone('west-yard', 'court', precinct, [
    [629, -270],
    [647, -279],
    [663, -301],
    [687, -316],
    [687, -346],
    [643, -325],
    [631, -300],
  ]),
  zone('school-yard', 'court', precinct, [
    [679, -319],
    [700, -298],
    [722, -302],
    [755, -282],
    [759, -311],
    [734, -358],
    [716, -355],
    [684, -341],
  ]),
  zone('volga', 'bank', slope, [
    [694, -222],
    [751, -221],
    [798, -273],
    [795, -296],
    [770, -293],
    [757, -269],
    [743, -258],
    [725, -250],
  ]),
  zone('kotorosl', 'bank', slope, [
    [640, -311],
    [680, -332],
    [703, -340],
    [719, -351],
    [749, -354],
    [746, -370],
    [688, -358],
    [662, -344],
  ]),
  zone('orchard', 'turf', grass, [
    [625, -262],
    [663, -213],
    [687, -216],
    [678, -237],
    [663, -250],
    [640, -254],
  ]),
  zone('north-verge', 'turf', grass, [
    [670, -217],
    [699, -220],
    [733, -229],
    [746, -260],
    [723, -260],
    [698, -249],
    [686, -241],
  ]),
  zone('west-verge', 'turf', grass, [
    [636, -272],
    [651, -270],
    [658, -278],
    [671, -298],
    [679, -332],
    [654, -330],
    [640, -309],
  ]),
  zone('carriage-verge', 'worn', wornGrass, [
    [632, -258],
    [641, -247],
    [653, -245],
    [664, -248],
    [677, -261],
    [672, -264],
    [677, -272],
    [679, -283],
    [659, -275],
    [644, -266],
  ]),
  zone('belfry-verge', 'turf', grass, [
    [676, -326],
    [690, -321],
    [704, -315],
    [718, -325],
    [715, -346],
    [702, -349],
    [680, -338],
  ]),
  zone('lime-verge', 'turf', grass, [
    [700, -346],
    [706, -333],
    [715, -332],
    [719, -327],
    [726, -323],
    [729, -313],
    [739, -326],
    [729, -352],
    [719, -357],
  ]),
  zone(
    'belfry-walk',
    'foot',
    path,
    [
      [641, -285],
      [643, -301],
      [659, -307],
      [666, -309],
      [678, -309],
      [684, -305],
      [687.4, -302.8],
    ],
    1.92
  ),
  zone('lodge-turn', 'foot', path, lodgeWalk, 1.68),
  zone(
    'through',
    'foot',
    path,
    [
      [657, -222],
      [666, -230],
      [676, -246],
      [680, -258],
      [681, -264.8],
      [681.7, -270.7],
      [684.6, -281],
      [688.3, -293],
      [688.7, -299],
      [687.8, -306.1],
    ],
    2.45
  ),
  zone(
    'cathedral',
    'foot',
    path,
    [
      [634, -244],
      [649, -250],
      [661, -255.6],
      [681, -264.8],
      [693, -270],
      // The round end of this strip stops 0.26 m before the first riser.
      [701.54, -273.94],
    ],
    size['T18.02']
  ),
  zone(
    'carriage',
    'cart',
    track,
    [
      [624, -260],
      [642, -268.4],
      [655, -274.1],
      [667, -280.4],
      [677, -286.8],
      [682.8, -292],
      [686.3, -297.6],
      [687.8, -306.1],
    ],
    size['T18.03']
  ),
  zone(
    'crossing',
    'sand',
    path,
    [
      [682.8, -292],
      [690, -293.4],
      [697.5, -295.7],
      [704, -301],
      [710.2, -309.5],
      [718, -319],
    ],
    3.05
  ),
  zone(
    'close',
    'foot',
    path,
    [
      [695, -271],
      [697, -279],
      [699, -289],
      [697.5, -295.7],
    ],
    1.95
  ),
  zone(
    'school',
    'sand',
    path,
    [
      [718, -319],
      [717.3, -324],
      [717.7, -329.2],
      [718.7, -335.8],
      [720.8, -343],
      [720.5, -347.6],
      [720.9, -350.4],
      [722.7, -352.25],
      [727.2, -355.1],
      [736.6, -360.9],
      [742.55, -362],
      [748, -362],
    ],
    3.65
  ),
  zone(
    'south',
    'foot',
    path,
    [
      [678, -341],
      [689, -337],
      [700, -337.4],
      [712, -339.5],
      [720.8, -343],
    ],
    1.55
  ),
  zone(
    'bypass',
    'foot',
    path,
    [
      [710.2, -309.5],
      [716.4, -308.7],
      [724.4, -311],
      [733, -314],
    ],
    1.65
  ),
  zone(
    'riverside',
    'foot',
    path,
    [
      [681, -264.8],
      [691, -258.9],
      [703, -254],
      [713, -253.5],
      [731, -259],
      [741, -268],
      [746.2, -278],
      [746, -288],
      [747.35, -294.47],
    ],
    2.1
  ),
];

// Retain the eastern end and bearing of chain-road. W15 resolves only
// five complete spans. Do not extrapolate around the other approaches.
const run = size['T17.01'] * size['T17.02'];
const bearing = Math.atan2(-18.8, 35.5);
const chains: Evidence = {
  confidence: 'A',
  sources: ['sobor67', 'sobor68', 'yw165'],
  note: 'Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны.',
};
const markers: Evidence = {
  confidence: 'B',
  sources: ['pv209403', 'pv663881', 'prokudin'],
  note: 'Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана.',
};
export const postRadius = 0.16 * 0.73;
const opening = size['T14.07'] / 2 + postRadius;
export const rows = [
  {
    id: 'chain-road',
    ...interval,
    ...chains,
    a: [676.5 - run * Math.cos(bearing), -281.66 - run * Math.sin(bearing)],
    b: [676.5, -281.66],
    spans: size['T17.01'],
    linked: true,
  },
  {
    id: 'portico-south',
    ...interval,
    ...markers,
    a: [732.98, -322.05],
    b: atLyceum(-opening, 16.65),
    spans: 6,
    linked: false,
  },
  {
    id: 'portico-north',
    ...interval,
    ...markers,
    a: atLyceum(opening, 16.65),
    b: [749.48, -295.8],
    spans: 5,
    linked: false,
  },
] as const;
export const lantern = {
  id: 'pendant',
  ...interval,
  confidence: 'B',
  sources: ['sobor68', 'yw165'],
  at: [694.9, -290.1],
  note: 'Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны.',
} as const;
export const doorstep = {
  id: 'west-door',
  ...interval,
  confidence: 'B',
  sources: ['sobor67', 'sobor68', 'yw165'],
  at: [705.25, -275.65],
  angle: -0.432,
  note: 'На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны.',
} as const;
export const stop = ['sobornaya', 'От лицея к Успенскому собору', 721.78, -345.88, 0.08, -0.75] as const;
export const reviewSources = [
  ...new Set([...zones, ...rows, lantern, doorstep].flatMap((item) => item.sources)),
];
