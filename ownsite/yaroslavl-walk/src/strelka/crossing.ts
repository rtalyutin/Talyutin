import type { Point } from './plan.ts';
import { project } from './structures.ts';
import size from './dimensions.json' with { type: 'json' };

// Preserve the EN-1911.1 reference frame for surrounding plots and historic traces.
const surveyOrigin: Point = [687.88291, -17.25411];
export const bearing = Math.atan2(10, 21);
const c = Math.cos(bearing),
  s = Math.sin(bearing);
export const atBridge = project(surveyOrigin, bearing);
export function bridgeCoordinates(east: number, north: number): Point {
  const x = east - surveyOrigin[0],
    y = north - surveyOrigin[1];
  return [x * c + y * s, y * c - x * s];
}
export const span = {
  // The southern landing includes a 4 m apron. Otherwise one diagonal
  // of a 3.5 m grid cell can already descend into the road at the joint.
  start: -15.64,
  end: size['T26.01'] - 15.64,
  top: size['T07.07'],
  edge: size['T26.02'] / 2,
  clear: size['T26.04'] / 2,
  opening: size['T26.05'] / 2,
  rise: size['T26.06'],
  thickness: size['T26.10'],
  grade: size['T26.09'] / 100,
};
export const arsenal = {
  u: span.edge + size['T26.03'] + size['T25.01'] / 2,
  v: 13.77,
  width: size['T25.01'],
  depth: size['T25.02'],
  base: span.top - 5.8,
};
// Fix the arch on the north side of the mapped tower footprint in every
// edition. See GAYaO R-863/1/358 and OSM w44896205, w44899216 and w105782233.
export const archOffset = 2 * arsenal.v;
export const serviceLanding = {
  v: arsenal.v - archOffset,
  half: size['T25.06'] / 2,
  length: size['T26.03'],
};
export const crossing: Point = atBridge(0, archOffset);
export const atCrossing = project(crossing, bearing);
export function crossingCoordinates(east: number, north: number): Point {
  const [u, v] = bridgeCoordinates(east, north);
  return [u, v - archOffset];
}
export function towerMargin(u: number, v: number) {
  return Math.max(Math.abs(u - arsenal.u) - arsenal.width / 2, Math.abs(v - arsenal.v) - arsenal.depth / 2);
}
const inlet = span.top - span.thickness - size['T26.08'];
export function invert(u: number) {
  return inlet - (u + span.edge) * span.grade;
}
// 9.4% over the outside width loses 0.901 m. The 29 mm difference to
// the specified 0.93 m is taken up in the taper of the soffit, not a step.
export function crown(u: number) {
  const t = (u + span.edge) / (span.edge * 2);
  return invert(u) + size['T26.08'] + t * (size['T26.07'] - size['T26.08']);
}
export function soffit(u: number, v: number) {
  if (Math.abs(v) > span.opening) return -Infinity;
  return crown(u) - span.rise * (1 - Math.sqrt(Math.max(0, 1 - (v / span.opening) ** 2)));
}

export type Tier = 'ground' | 'deck';
export type Arrival = Tier | 'highest';
export const bridgeSupport = 'deck/volga-stone';

// Only the end cuts connect the two surfaces. A body can be directly
// beneath a railing, but cannot mount it from the side or go through a pier.
export function bearingSurface(
  east: number,
  north: number,
  floor: number,
  radius: number,
  body: number,
  from: Arrival
): Tier | 'wall' {
  if (Math.abs(east - crossing[0]) > 29 || Math.abs(north - crossing[1]) > 42) return 'ground';
  const [u, v] = crossingCoordinates(east, north);
  const x = Math.abs(u),
    end = Math.min(v - span.start, span.end - v);
  if (x >= span.edge + radius || end <= -radius) return 'ground';
  const inLane = x + radius <= span.clear;
  if (end < 0) return inLane ? 'ground' : 'wall';
  if (inLane && (from !== 'ground' || (end <= 0.56 && Math.abs(floor - span.top) < 0.16))) return 'deck';
  if (from === 'deck') return 'wall';
  const edge = Math.abs(v) + radius;
  const roof = soffit(Math.max(-span.edge, u - radius), edge);
  const head = floor + body + radius * span.grade;
  return head + 0.04 <= roof ? 'ground' : 'wall';
}
