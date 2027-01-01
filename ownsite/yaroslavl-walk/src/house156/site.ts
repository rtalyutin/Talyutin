import type { Vec2 } from '../contract.ts';
import { project } from '../strelka/structures.ts';

// Public catalogue slot, not the excavation number. These are display limits.
// See docs/yaroslavl-house156.md for the conflicting dendrochronology.
export const houseRow = 45514;
export const houseKey = 'strelka-house-156';
export const houseName = 'Дом с погребом на Стрелке';
export const firstView = 1225;
export const destruction = 1238;
export const standing = (year: number) => firstView <= year && year < destruction;

// МСАИ 34, fig. 1. The amphora symbol is near an edge of the cellar.
// Extrapolate the missing half of the 6 m frame. The order of the axes
// and the front facing SW are choices, not surveyed façade lines.
export const centre: Vec2 = [664, -162];
export const angle = -Math.PI / 4;
export const at = project(centre, angle);
// Step back on a portrait screen so the eaves and the entrance fit together.
export const approach = (aspect: number): [number, number, number, number] =>
  aspect < 0.9 ? [632, -177, 66, -4] : [650, -167, 70, -7];
export const overview = [...centre, 39, 71, 31, 0];
export const overviewFor = (aspect: number) => {
  const view = [...overview];
  view[2] = Math.round(view[2] / Math.min(1, Math.max(0.35, aspect * 1.5)));
  return view;
};
export const walkLink = (year: number) => `/yaroslavl-walk#object=${houseRow}&year=${year}`;

// A little trampled earth under the eaves and by the steps, without drawing
// a parcel boundary or a public street.
export const apron = [
  [-5.7, -5.8],
  [-4.3, -6.6],
  [-2.2, -6.7],
  [-0.6, -7.5],
  [0.8, -8.8],
  [2.4, -9.1],
  [3.7, -8.3],
  [4.1, -6.9],
  [5.4, -6.2],
  [5.9, -4.1],
  [5.5, 1.1],
  [5.8, 5.5],
  [4.8, 6.7],
  [-0.8, 6.6],
  [-5.3, 6.4],
  [-5.9, 3.4],
  [-5.5, 0.6],
  [-5.9, -2.6],
].map(([x, y]) => at(x, y));
