import type { Vec2 } from '../contract.ts';

// One local baseline through the surveyed street front. Increasing u
// follows Kazanskaya towards the monastery. v is positive into the shops.
const length = Math.hypot(51.08, 62.81);
const c = 51.08 / length,
  s = 62.81 / length;
export function street(u: number, v: number): Vec2 {
  return [-83.77 + c * u + s * v, -172 - s * u + c * v];
}

// Positions and floors from Y3D1. Slots on either side of an import
// boundary share a building. The switch is not a dated rebuilding.
export const plots = [
  [18933, 1799, 1961, -194.128, -21.978, 19.095],
  [18951, 1801, 1891, -149.15, -69.098, 19.184],
  [15605, 1891, 1941, -149.15, -69.098, 19.184],
  [16381, 1838, 1957, -99.616, -126.246, 18.949],
  [14481, 1796, 1905, -73.866, -170.879, 18.843],
  [16395, 1905, 1957, -73.866, -170.879, 18.843],
  [14515, 1796, 1955, -66.779, -179.248, 18.748],
  [15627, 1955, 1957, -66.779, -179.248, 18.748],
  [16394, 1862, 1957, -54.955, -194.749, 18.655],
  [15626, 1791, 1957, -46.474, -205.543, 18.628],
  [19039, 1804, 1957, -31.708, -219.715, 18.58],
  [16378, 1807, 1957, 3.565, -234.565, 18.175],
  [16377, 1808, 1957, 51.975, -285.376, 17.432],
  [15845, 1836, 1957, -225.2, -59.5, 18.972],
  [16396, 1836, 1957, -172.4, -118.2, 18.901],
  [42586, 1836, 1929, -141.3, -186.7, 18.696],
  [41773, 1895, 1925, -39.4, -264.9, 18.283],
  [16672, 1929, 1937, -148.114, -186.671, 18.885],
];
export const marketRows = plots.map(([id]) => id);
export function marketPlot(id: number, year: number) {
  if (year < 1836 || year >= 1961) return;
  return plots.find(([row, from, to]) => row === id && year >= from && year < to);
}
