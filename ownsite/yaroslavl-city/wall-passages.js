// Historic approach axes in local metres. The bridge deck is a separate
// object. Its piers and the moat below must not become a footpath.
export const semyonExit = [-76.09, 701.3];
export const approaches = [
  [
    1818,
    2027,
    'kazan-south-entry',
    2.4,
    [
      [-189, 237.8],
      [-195.5, 242.5],
      [-200, 240.7],
      [-214, 245],
    ],
  ],
  [
    1818,
    2027,
    'kazan-east-entry',
    2.8,
    [
      [-132, 310],
      [-141.2, 317.15],
      [-149, 323],
    ],
  ],

  [
    1663,
    1810,
    'zeleynaya-entry',
    3.3,
    [
      [388, -330],
      [386, -323],
      [386, -310],
      [374, -292],
    ],
  ],
  [
    1665,
    1788,
    'nicholas-entry',
    3.2,
    [
      [431, -333],
      [436.03, -323],
      [436.03, -311],
      [446, -291],
    ],
  ],
  [
    1834,
    1933,
    'parish-entry',
    2.7,
    [
      [-402, 34],
      [-401, 46.4],
      [-400.7, 51],
      [-394, 55],
    ],
  ],
  [
    1766,
    1818,
    'kazan-early-entry',
    2.4,
    [
      [-183, 334],
      [-178, 342.33],
      [-176.5, 344.1],
    ],
  ],
  [
    1818,
    1918,
    'kazan-west-entry',
    3.2,
    [
      [-236, 367],
      [-221.5, 362],
      [-207, 358],
    ],
  ],

  [
    1010,
    1218,
    'cape-entry',
    2.3,
    [
      [601.24, -302.04],
      [610.25, -312.95],
      [618, -311],
      [631.57, -307.58],
    ],
  ],
  [
    1536,
    1711,
    'frol-entry',
    4,
    [
      [490.76, -116.96],
      [518, -142],
      [547.44, -169.08],
    ],
  ],
  [
    1715,
    1830,
    'frol-entry',
    4,
    [
      [490.76, -116.96],
      [518, -142],
      [547.44, -169.08],
    ],
  ],
  [
    1536,
    1658,
    'vlas-entry',
    3.6,
    [
      [-318.22, 33.69],
      [-300.3, 40],
      [-286.15, 44.98],
    ],
  ],
  [
    1659,
    1790,
    'vlas-entry',
    3.4,
    [
      [-347.99, 7.07],
      [-310.15, 23.37],
      [-308.93, 23.89],
      [-311.36, 28.9],
      [-313.62, 35.31],
      [-300.3, 40],
      [-286.15, 44.98],
    ],
  ],
  [
    1790,
    1823,
    'vlas-entry',
    3.6,
    [
      [-358.97, 19.68],
      [-320.78, 32.46],
      [-300.3, 40],
      [-286.15, 44.98],
    ],
  ],
  [
    1823,
    1930,
    'vlas-entry',
    3.6,
    [
      [-325.77, 31.03],
      [-300.3, 40],
      [-286.15, 44.98],
    ],
  ],
  [1659, 1821, 'semyon-entry', 3.4, [[-124.47, 754.56], [-92.35, 718.9], [-87, 713], semyonExit]],
  [
    1635,
    1785,
    'uglich-entry',
    3,
    [
      [-81.48, -277.58],
      [-46.5, -268.86],
      [-42.88, -269.16],
      [-39.4, -264.9],
      [-31.8, -255.61],
    ],
  ],
  [
    1516,
    1930,
    'holy-entry',
    3.6,
    [
      [-12.6, -437.33],
      [-8.75, -449.75],
    ],
  ],
  [
    1516,
    1930,
    'holy-entry',
    3.6,
    [
      [-2.85, -468.85],
      [0.12, -478.41],
    ],
  ],
];
export const decks = new Map([
  ['vlas-turn', 16.6],
  ['vlas-bridge', 16.28],
  ['semyon-bridge', 21],
  ['uglich-bridge', 15.05],
  ['frol-wood', 30],
  ['frol-later', 30],
  ['frol-stone', 29.68],
]);
export function bridgeFloor(sites, positions, year, level) {
  const active = [];
  for (const [key, half] of decks) {
    const i = 16 * sites[key].row;
    if (year < positions[i + 11] || year >= positions[i + 15]) continue;
    const c = Math.cos(positions[i + 3]),
      s = Math.sin(positions[i + 3]);
    const x = positions[i],
      y = positions[i + 1],
      z = positions[i + 2];
    active.push({ c, s, x, y, z, half });
  }
  if (!active.length) return level;
  return (x, y) => {
    const ground = level(x, y);
    for (const d of active) {
      const dx = x - d.x,
        dy = y - d.y;
      if (Math.abs(dx) > d.half + 5 || Math.abs(dy) > d.half + 5) continue;
      const edge = Math.abs(dx * d.c + dy * d.s) - d.half;
      if (edge > 4 || Math.abs(dy * d.c - dx * d.s) > 2.6) continue;
      return edge <= 0 ? d.z : d.z + ((ground - d.z) * edge) / 4;
    }
    return ground;
  };
}

export const passageModels = new Set([
  'vlas-timber',
  'vlas-1659',
  'vlas-1711',
  'vlas-1790',
  'vlas-1823',
  'vlas',
  'uglich-gate',
  'holy-gate',
  'semyon-1659',
  'semyon-1711',
  'volga-gate',
  // The Znamenskaya church canopy extends above the exit on the town side.
  'sign-wood',
  'sign-chapel',
  'sign-1861',
  'sign-1897',
  'sign-20',
  'sign',
]);
