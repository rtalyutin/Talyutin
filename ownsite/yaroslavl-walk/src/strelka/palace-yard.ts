import type { Point } from './plan.ts';
import { atPalace, palaceDoors, northWing } from './chambers.ts';
import { atJohn, entrance } from './chrysostom.ts';
import { atTikhon } from './tikhon.ts';
import { cityPavement, riverPavement, porticoDrive } from './rectory.ts';
import { wornPaths } from './precinct.ts';

// A continuous underlay between the old garden, the square and Z03-B1.
// Stop inside the banks. The bridge cut and the cathedral have their own
// profiles. All coordinates in this table are metres in the Tikhon frame.
function strip(...points: Point[]) {
  return points.map(([u, v]) => atTikhon(u, v));
}
export const upperLawn = strip(
  [-91, -39],
  [-84, -13],
  [-61, 2],
  [-34, 21],
  [6, 43],
  [21, 50],
  [41, 52],
  [45, 37],
  [44, 12],
  [39, -48],
  [34, -102],
  [29, -150],
  [20, -188],
  [9, -224],
  [-37, -201],
  [-52, -151],
  [-78, -101],
  [-87, -69]
);
export const grassPlots = [
  strip([-38, -55], [-31, -40], [-8, -37], [5, -49], [8, -62], [4, -72], [-6, -83], [-31, -87], [-40, -70]),
  strip([-53, -96], [-31, -92], [-33, -124], [-57, -120]),
  strip([19, -49], [30, -28], [37, 13], [25, 12], [20, -6]),
  strip([10, -124], [20, -143], [23, -125], [24, -103], [18, -88], [11, -92]),
  strip([-16, -157], [8, -160], [10, -137], [-8, -129], [-26, -132]),
];
export const forecourts = [
  strip(
    [-29, -123],
    [-27, -93],
    [-20, -88],
    [-8, -86],
    [10, -90],
    [15, -100],
    [12, -126],
    [-5, -132],
    [-24, -131]
  ),
  strip([-17, -34], [-17, -19], [-6, -18], [9, -16], [20, -20], [21, -37], [15, -43], [1, -41]),
  strip([-23, -14], [-24, 9], [-18, 16], [9, 17], [20, 12], [21, -9], [11, -17], [-12, -17]),
  strip([-74, -61], [-73, -43], [-63, -32], [-46, -33], [-37, -47], [-40, -60], [-57, -67]),
];

// Entry axes are fixed by the meshes. Interior bends and the worn edges
// are interpretive. The orchard remains open only at its existing gaps.
// In particular, neither footway passes through the closed T24 fence.
const fork: Point = [697, -173.5];
const northDoorTurn: Point = [711, -179];
const orchard: Point = [705, -140];
const riverTurn: Point = [735, -141];
const southGate: Point = [665, -178];
const entranceLane = atTikhon(-22.2, -36.21);
export const courtPaths: Point[][] = [
  [
    wornPaths[6].at(-1)!,
    southGate,
    atJohn(entrance[0], entrance[1] - 3.2),
    atJohn(...entrance),
    atJohn(entrance[0], entrance[1] + 3.1),
  ],
  [
    southGate,
    [678, -180],
    [688, -176.6],
    [693, -175.15],
    fork,
    northDoorTurn,
    [720, -171.3],
    atPalace(northWing.x, 18.86),
    palaceDoors.north,
  ],
  [northDoorTurn, [710, -186], atPalace(-20.3, 0), palaceDoors.west],
  [
    fork,
    [703, -170],
    [705, -155],
    [705, -147],
    orchard,
    [713, -139],
    [725, -140.5],
    riverTurn,
    ...strip([17, -75.5], [20.65, -82.4], [24.31, -89.66], [26.11, -91.3]),
  ],
  [porticoDrive.at(-1)!, entranceLane, [693, -134], [698, -137], [705, -137.4], orchard],
  [cityPavement.at(-1)!, entranceLane],
  [
    palaceDoors.south,
    atPalace(0, -16.31),
    ...strip(
      [-1.85, -132.3],
      [0.06, -137.7],
      [0.73, -143.6],
      [6.02, -154.25],
      [9.36, -166],
      [13.2, -173],
      [16.4, -177]
    ),
  ],
  [wornPaths[4].at(-1)!, ...strip([-62.35, -37.4], [-66.23, -40.01], [-69.14, -42.9], [-70.5, -43.8])],
  [porticoDrive[0], cityPavement[0], ...strip([-12, 15.92], [-3, 16.65], [8, 16.32]), riverPavement.at(-1)!],
];
// Cross the inner bank obliquely to avoid sending pedestrians directly
// down the steepest cross-section. Leave both rows of lime roots clear.
export const terracePaths: Point[][] = [
  [riverPavement[0], ...strip([21.26, -47.6], [23.74, -55.72], [26.5, -63.05], [28.24, -67.43])],
  [riverPavement.at(-1)!, ...strip([23.13, 13.3], [26.87, 7.23], [30.1, 0.24], [33.84, -4.43])],
];
