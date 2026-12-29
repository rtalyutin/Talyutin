import type { Point } from './plan.ts';
import size from './dimensions.json' with { type: 'json' };

// M010 measures a gap between centres. D03 is too coarse to override the
// surveyed cathedral or the adjacent walls. Fix the northing in the open
// strip between chain-road and R07, then solve for the western easting.
const cathedral: Point = [719, -282];
const south = 14;
export const belfry: Point = [
  cathedral[0] - Math.sqrt(size['T16.02'] ** 2 - south ** 2),
  cathedral[1] - south,
];
export const belfryHeight = size['T16.05'];
export const belfrySource: Point = [694, -309];
export type Support = (east: number, north: number) => number | null;
export function support(level: Support, at: Point) {
  const z = level(...at);
  if (z === null || !Number.isFinite(z) || z <= 0) throw new Error('Нет опоры для объекта 1911 года.');
  return z;
}

// The façade and garden share one local frame. +u follows the façade
// northward and +v points out to the square, in Y3D1 metres.
export const lyceum = { east: 756.16, north: -316.54, angle: 1.007404088974 };
export function atLyceum(u: number, v: number): Point {
  const { east, north, angle } = lyceum;
  return [
    east + u * Math.cos(angle) - v * Math.sin(angle),
    north + u * Math.sin(angle) + v * Math.cos(angle),
  ];
}
export function byLyceum([x, y]: Point): Point {
  const { east, north, angle } = lyceum;
  const c = Math.cos(angle),
    s = Math.sin(angle);
  return [(x - east) * c + (y - north) * s, (y - north) * c - (x - east) * s];
}
export const northLamp = atLyceum(10.24, 14.87);
