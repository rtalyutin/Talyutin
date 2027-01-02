// Y3D1 local metres. t crosses the ravine from the posad to the Kremlin.
// r runs along the ravine towards the Volga. Retain the imported bridge axis.
const angle = (-42.6 * Math.PI) / 180;
const c = Math.cos(angle),
  s = Math.sin(angle);
export const frolFloor = 19.5;
export const secondOffset = 55;
export const zelyEnd = 1803;
export const frolGateStart = 1536;
export const frolGateEnd = 1658;

export function atFrol(t, r = 0) {
  return [518 + c * t - s * r, -142 + s * t + c * r];
}

export function frolCoordinates(x, y) {
  return [c * (x - 518) + s * (y + 142), c * (y + 142) - s * (x - 518)];
}

// Display intervals, not exact construction dates. See docs/medveditsa.md.
// The 1802 inventory falls between the available 1800 and 1803 frames.
const crossings = [
  ['frol-wood', frolGateStart, 1711],
  ['frol-later', 1715, 1803],
  ['frol-stone', 1803, 1830],
];
export const frolKeys = crossings.map(([key]) => key);

export function frolAt(year) {
  const bridge = crossings.find(([, start, end]) => year >= start && year < end)?.[0] ?? null;
  return {
    bridge,
    second: year >= 1788 && year < 1795,
    squareApproach: year >= 1788,
    church: year >= 1712 && year < 1820,
    gate: year >= frolGateStart && year < frolGateEnd,
    wet: year >= 1788 && year < 1831,
    works: year >= 1830 && year < 1832,
    filled: year >= 1832,
    linked: year >= 1218,
    woodChurch: year >= 1646 && year < 1695 && year !== 1658,
    yards: year >= 1600 && year < 1709 && year !== 1658,
    market: Boolean(bridge) && year < 1778 && year !== 1658,
  };
}

export function registerFrol(objects, sites, years) {
  for (const [key, start, end] of crossings) {
    const row = objects[sites[key].row];
    if (row[0] !== key) throw Error('Изменилась привязка ' + key);
    const first = years.findIndex((y) => y >= start);
    const last = years.findLastIndex((y) => y < end);
    row.splice(1, 5, start, end, first, last, Math.max(first, Math.min(last, row[5])));
  }
}
export { crossings as frolCrossings, angle as frolAngle };
export const frolChurch = [-46, 31];
export const frolYards = [
  [-22, -47],
  [-19, 82],
];
export const frolMarket = [
  [-85, -49, -28, -8],
  [-87, -65, 8, 30],
]; // t0, t1, r0, r1
