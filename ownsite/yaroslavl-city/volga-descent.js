import { approaches } from './wall-passages.js';
import {
  arsenal,
  atBridge,
  bridgeCoordinates,
  invert,
  span,
} from '../yaroslavl-walk/src/strelka/crossing.ts';
import { at as atPeace } from '../yaroslavl-walk/src/strelka/peace.ts';
import { activeIn } from '../yaroslavl-walk/src/strelka/plan.ts';
import { distance } from '../yaroslavl-walk/src/strelka/field.ts';

// The EN-1911.1 survey fixes R05/R06 independently. For the other dates
// register the opening north of the tower (GAYaO, 1961, and OSM w44896205).
// Keep the tower on its original footprint and the same two walking tiers.
const shift = 2 * arsenal.v;
export const portal = atBridge(0, shift);
export const bridgeKeys = ['volga-wood', 'volga-columns', 'volga-stone'];
const starts = [1820, 1831, 1852];
export function bridgeKey(year) {
  return bridgeKeys[starts.findLastIndex((from) => year >= from)];
}

export function registerBridges(objects, sites, years) {
  for (const [i, key] of bridgeKeys.entries()) {
    const row = objects[sites[key].row];
    const from = starts[i],
      until = starts[i + 1] ?? years.at(-1) + 1;
    const first = years.findIndex((y) => y >= from),
      last = years.findLastIndex((y) => y < until);
    // The card, focus marker and GPU birth/death lanes use the same interval.
    row.splice(1, 5, from, until, first, last, Math.max(first, Math.min(last, row[5])));
    row.splice(9, 2, ...portal);
  }
}

// No evidence for a paved road or a precise alignment before the 1820s.
// The path hugs the town side, outside the reconstructed Kremlin wall.
const trail = [
  [-185, -5, 18.8],
  [-169, 0, 17.9],
  [-151, 2.4, 16.3],
  [-133, 1, 14.7],
  [-110, 5.6, 13.1],
  [-94, 6.1, 12.3],
  [-74, 11.8, 11.55],
  [-63, 12.9, 11.1],
  [-46, 19.5, 10.5],
  [-29, 22, 9.3],
  [-17, 25.9, 8.35],
  [-5, 26.8, 7.25],
  [5, 26.1, 6.1],
  [12, 28, 5.25],
  [22, 31, 4.2],
  [32, 30, 2.8],
  [38, 27, 1.9],
];
const path = trail.map(([u, v]) => atBridge(u, v));

// The district already records the Frol landing and the fire gap. Reuse
// its exact endpoint rather than tracing a second line over the deck.
const viaFrol = approaches
  .filter(([, , key]) => key === 'frol-entry')
  .map(([from, until, , , axis]) => ({
    from,
    until,
    points: [axis[0], [503, -114.6], [514, -108.5], ...path],
  }));
const earlyPath = (year) => viaFrol.find(({ from, until }) => year >= from && year < until)?.points ?? path;

// Station, lateral offset and height in local metres. The road falls from
// the square to the lower quay, with a 9.4% tangent under the bridge.
const stations = [
  [-146, 21.7, 18.55],
  [-128, 20.8, 17.1],
  [-110, 20.5, 15.46],
  [-90, 20.7, 13.93],
  [-64, 21.1, 12.23],
  [-40, 21.6, 10.77],
  [-25, 23.3, 9.81],
  [-12, shift, invert(-12)],
  [0, shift, invert(0)],
  [9, shift, invert(9)],
  [13, shift + 0.65, 6.58],
  [16.4, shift + 2.35, 6.21],
  [19, shift + 5.1, 5.93],
  [20.7, shift + 8.9, 5.63],
  [21.1, shift + 13.2, 5.31],
  [21.4, shift + 26, 4.74],
  [21.6, shift + 42, 4.37],
];
const descent = stations.map(([u, v]) => atBridge(u, v));
const transverse = [
  atPeace(-42, 46),
  atPeace(-12, 46),
  atPeace(20, 46),
  atPeace(32, 47),
  atPeace(42, 51.8),
  descent[0],
];
const approach = [
  atBridge(0, shift + span.start - 27),
  atBridge(0, shift + span.start),
  atBridge(0, shift + span.end),
  atBridge(-4, shift + span.end + 17),
];

export function descentAt(year) {
  if (year < 1101 || activeIn(year)) return;
  if (year < 1820)
    return year < 1669
      ? { kind: 'trail', width: 1.85, points: earlyPath(year) }
      : { kind: 'earth', width: 3.4, points: earlyPath(year) };
  if (year < 1829) return { kind: 'earth', width: year < 1823 ? 3.7 : 5.2, points: descent };
  // 1961 survey still shows stones. 1972 is photographic evidence for
  // a smooth carriageway, not a documented resurfacing date.
  if (year < 1972) return { kind: 'square', width: year < 1950 ? 5.7 : 6.4, points: descent };
  return { kind: 'asphalt', width: 6.6, points: descent };
}

export function descentPlan(year) {
  const road = descentAt(year);
  if (!road) return;
  const { kind, width, points } = road;
  // The centre marks and painted kerbs are visible in 2023/25 photographs.
  const ways = [[year >= 2023 ? 'marked' : kind, width, points]];
  if (year >= 1820) {
    const deck = year < 1829 ? 'earth' : year < 1944 ? 'square' : 'asphalt';
    ways.push([deck, 6.6, approach.slice(0, 2)], [deck, 6.6, approach.slice(2)]);
    ways.push([kind, width, transverse]);
  }

  const posts = [];
  // Eight lamps in the account of the imperial visit. The arrangement
  // and how long the fittings survived are unknown.
  if (year >= 1823 && year < 1831)
    for (const i of [1, 3, 5, 6]) {
      const [u, v] = stations[i];
      for (const side of [-1, 1]) posts.push([...atBridge(u, v + side * 4.35), 'lantern']);
    }
  return {
    ways,
    posts,
    key:
      'descent-' +
      kind +
      '-' +
      width +
      '-' +
      (year >= 1944) +
      (year < 1820 && points !== path ? '-frol' : ''),
  };
}

export function onDescent(x, y, year) {
  if (year < 1820) return distance(earlyPath(year), x, y) < 3.15;
  return distance(descent, x, y) < 5 || distance(transverse, x, y) < 4.4 || distance(approach, x, y) < 5.4;
}

function fade(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
const mix = (a, b, t) => a + (b - a) * t;

// Use the nearest segment, including the bend to the north. Sampling by
// east coordinate alone would cut across the bend.
function nearestSection(line, u, v) {
  let nearest = Infinity,
    segment = 0,
    ratio = 0;
  for (let i = 1; i < line.length; i++) {
    const [x, y] = line[i - 1],
      [ex, ey] = line[i],
      a = ex - x,
      b = ey - y;
    const t = Math.max(0, Math.min(1, ((u - x) * a + (v - y) * b) / (a * a + b * b)));
    const d = (u - x - t * a) ** 2 + (v - y - t * b) ** 2;
    if (d < nearest) {
      nearest = d;
      segment = i;
      ratio = t;
    }
  }
  return { start: line[segment - 1], end: line[segment], t: ratio, d: Math.sqrt(nearest) };
}
function section(u, v, profile) {
  const { start, end, t, d } = nearestSection(profile, u, v);
  return [d, mix(start[2], end[2], t)];
}

// The imported cars follow the modern OSM centreline, before fitting the
// street between the garden and the model façades. Keep their direction.
export function trafficLane(x, y, angle) {
  for (const line of [descent, transverse]) {
    const { start, end, t, d } = nearestSection(line, x, y);
    if (d > 9 || t === 0 || t === 1) continue;
    const axis = Math.atan2(end[1] - start[1], end[0] - start[0]);
    if (Math.abs(Math.cos(axis - angle)) < 0.85) continue;
    const yaw = Math.cos(axis - angle) < 0 ? axis + Math.PI : axis;
    return [
      mix(start[0], end[0], t) + 1.65 * Math.sin(yaw),
      mix(start[1], end[1], t) - 1.65 * Math.cos(yaw),
      yaw,
    ];
  }
}

export function descentHeight(x, y, previous, year) {
  if (x < 505 || x > 740 || y < -120 || y > 89 || previous <= 0) return previous;
  const [u, v] = bridgeCoordinates(x, y);
  if (year < 1820) {
    const [d, floor] = section(u, v, trail);
    return mix(previous, floor, fade(13, 4.6, d) * fade(-199, -184, u) * fade(47, 38, u));
  }
  const a = Math.abs(u),
    b = v - shift;
  if (u < -180 || u > 43 || b > 85 || b < -60) return previous;
  let z = previous;
  const [d, floor] = section(u, v, stations);
  const seam = Math.min(b - span.start, span.end - b);
  z = mix(z, span.top, fade(-24, -6, seam) * fade(17, 7, a));
  const lip = Math.max(
    Math.abs(u - arsenal.u) - arsenal.width / 2,
    Math.abs(v - arsenal.v) - arsenal.depth / 2
  );
  z = mix(z, arsenal.base, fade(9, 0, lip));
  if (a < 8.5 && Math.abs(b) < 8.05) return invert(u);
  const cut = fade(6.6, u > 6 ? 11.2 : 18, d);
  z = mix(z, floor, (1 - cut) * fade(-161, -146, u) * fade(82, 66, b));
  // Preserve a whole cell of level ground at each end of the upper deck.
  if (seam < 5 && a < 11) z = mix(z, span.top, fade(11, 7.9, a) * fade(-21, -7, seam));
  return mix(z, Math.min(z, span.top - 0.42), fade(7, 3.8, a) * fade(4.2, 6, seam));
}
