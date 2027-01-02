// Local metres about the fixed arsenal centre. +x faces the Volga, +y is
// the left turn when leaving the ravine. See docs/volga-gates.md.
export const gateFloor = 4.6;
export const innFloor = 7.6;
export const gateHalf = 8.65;
export const foreRadius = 7.5;
export const turnX = 12.5;
export const gateRadius = 2.15;

// Display boundaries rather than exact building dates. The next available
// views after the drawing of 1708 and the first lease of 1814 are 1710 and 1815.
export function volgaPhase(year) {
  if (year < 1669) return 'bank';
  if (year < 1708) return 'tent';
  if (year < 1814) return 'gate';
  if (year < 1820) return 'inn';
  if (year < 1821) return 'quay';
  if (year < 1832) return 'tavern';
  if (year < 1848) return 'fire';
  if (year < 1857) return 'arsenal';
  if (year < 1882) return 'link';
  return 'late';
}

export const towerKeys = ['volga-gate', 'volga-1831', 'volga'];

// The imported key contains the earlier possible year of the fire. Use
// Pankov's 1842 description for the visible change, keeping shared links.
export function registerVolga(objects, sites, years) {
  const prior = objects[sites['volga-gate'].row];
  const ruin = objects[sites['volga-1831'].row];
  const first = years.findIndex((year) => volgaPhase(year) === 'fire');
  if (prior[0] !== 'volga-gate' || ruin[0] !== 'volga-1831' || first < 1 || first > ruin[4])
    throw Error('Нарушена привязка Волжских ворот');
  prior[2] = ruin[1] = years[first];
  prior[4] = first - 1;
  ruin[3] = ruin[5] = first;
}

// These are the photographic reference dates, not dates of repainting.
const photographs = [1955, 1972, 1982, 2007, 2012];
export function facadeYear(year) {
  return photographs.findLast((date) => date <= year);
}
