import type { Point } from './plan.ts';
import { distance, rows } from './field.ts';
import type { Support } from './alignment.ts';
import {
  bottomPath,
  cathedralGrass,
  eastVerge,
  sideDrives,
  yards,
  servicePaths,
  wornPaths,
  ravineMeadow,
  volgaSlope,
} from './precinct.ts';
import { atLyceum } from './alignment.ts';
import { bankCourts, bankGardens, gardenWalks, gateTracks } from './kotorosl-yard.ts';
import { cityPavement, riverPavement, porticoDrive } from './rectory.ts';
import { upperLawn, grassPlots, forecourts, courtPaths, terracePaths } from './palace-yard.ts';
import { avenues, boundary, flankRoads, gardenAt, gardenWidth, crossWidth } from './parade.ts';
import { descentPath, kotoroslBend, line, passages, promenade, ravine } from './trails.ts';
import size from './dimensions.json' with { type: 'json' };

// One RGBA texture. Keep the existing 40 cm square at full precision,
// with a second 50 cm sheet for the approaches. The bound is below the
// WebGL2 minimum texture size even with Ultra and the reflection pass.
export const apron = [245, -474, 710, 684] as const;
const scale = 2;
const [west, south, w, h] = apron;
export const pitch = w * scale;
export const height = h * scale + rows;
export const pavingBytes = 4 * pitch * (height - rows);
export const districtIndex = (x: number, y: number) => {
  const u = Math.floor((x - west) * scale),
    v = Math.floor((y - south) * scale);
  if (u < 0 || u >= pitch || v < 0 || v >= scale * h) return -1;
  return u + v * pitch;
};
type Kind = 'green' | 'court' | 'walk' | 'track' | 'sand' | 'sod';
export type Way = {
  name: string;
  points: Point[];
  width: number;
  kind: Kind;
  drain?: number;
  taper?: number;
};
export const towardsVolga: Point[] = [
  [729, -252],
  [740, -249],
  [756, -256],
  [766.28, -265.31],
  atLyceum(50, 4),
  [790.064, -271.28],
  [797.2, -270],
];
export const towardsRiver = line('Z06-R3');
export const lyceumAxis: Point[] = [
  [744, -410],
  [756.14, -393.23],
  [773.867, -382.35],
  [776.4, -362.44],
  [790, -340],
  [798, -320],
  [802, -300.5],
];
export const lyceumPaths: Point[][] = [
  [atLyceum(36, -14), [794.8, -298.9], [802, -300.5]],
  [atLyceum(21, -14), atLyceum(22.47, -20.71), atLyceum(22.34, -26.91), [798, -320]],
  [atLyceum(0, -14), [780, -331.24], [790, -340]],
  [lyceumAxis[2], [793, -396], [811.8, -409]],
];
export const bankDrive = [...line('Z04-R2')];
bankDrive[0] = [459.3, -291.1];
bankDrive[5] = kotoroslBend;

export function roads(level: Support): Way[] {
  const { paths, crossing } = avenues();
  const routes = passages(level);
  const channel = routes.R06;
  const ways: Way[] = [];
  const put = (
    name: string,
    points: Point[],
    width: number,
    kind: Kind = 'walk',
    drain?: number,
    taper?: number
  ) => ways.push({ name, points, width, kind, drain, taper });
  put('west-portico', porticoDrive, 4.49, 'track');
  for (const path of courtPaths) put('court-path', path, 1.4);
  for (const path of terracePaths) put('bank-link', path, 1.68, 'sand');
  for (const points of [cityPavement, riverPavement])
    put('pavement', points, size['T24.03'], 'sand', size['T24.05']);
  put('promenade', promenade, size['T08.03'], 'sand');
  put('bank-stairs', [[805.3, -322.5], [811.4, -322.6], ...descentPath], size['T05.01']);
  put('terrace', bankDrive, size['T11.01'], 'track', size['T11.04']);
  for (const path of gateTracks) put('gate-track', path, 2.42, 'track');
  for (const path of gardenWalks) put('garden-walk', path, 1.48);
  put('cape-link', [bankDrive.at(-1)!, [709, -388], lyceumAxis[0]], 1.55);
  put('garden-side', lyceumAxis.slice(1), size['T15.02'], 'sand');
  put('cape-path', lyceumAxis.slice(0, 2).reverse(), size['T15.02'], 'sand', 0, size['T15.03']);
  for (const path of lyceumPaths) put('garden-cross', path, size['T15.03'], 'sand');
  put('volga-link', towardsVolga, size['T18.04']);
  put('kotorosl-link', towardsRiver, size['T18.05']);
  put('slope-road', ravine.slice(0, 9), 5.17, 'track', 0.27);
  put('narrowing', ravine.slice(8, 11), 5.17, 'walk', 0, size['T27.01']);
  put('waterside', channel.slice(10), size['T27.01']);
  for (const path of servicePaths) put('yard-track', path, 2.15, 'track');
  for (const path of sideDrives) put('parade-sides', path, size['T30.02'], 'track', size['T30.05']);
  for (const path of wornPaths) put('grass-path', path, 1.66, 'walk');
  put('medveditsa-trail', bottomPath, 2.28, 'track');
  put('parade-ground', routes.R01.slice(0, -2), size['T30.01']);
  put('parade-gate', routes.R01.slice(0, 2), 3.17, 'walk', 0, size['T30.01']);
  put('parade-fork', routes.R08, 2.4);
  put(
    'crossing',
    [
      [589, -184],
      [612, -217],
      [631, -246],
      [641, -269],
    ],
    size['T18.03'],
    'track'
  );
  put(
    'approach',
    [
      [633, -250],
      [636, -252],
      [647, -252],
    ],
    size['T18.02']
  );
  for (const path of flankRoads) put('side-street', path, size['T30.02'], 'track', size['T30.05']);
  for (const path of paths) put('longitudinal', path, gardenWidth, 'sand');
  for (const path of crossing) put('transverse', path, crossWidth, 'sand');
  return ways;
}

// A corridor is rasterised once per segment rather than visiting the
// complete bounding rectangle of a winding, several-hundred-metre road.
function scan(trace: Point[], pad: number, visit: (k: number, x: number, y: number) => void) {
  const u = trace.map((p) => p[0] - west),
    v = trace.map((p) => p[1] - south);
  const l = Math.max(0, Math.floor(scale * (Math.min(...u) - pad)));
  const r = Math.min(pitch, Math.ceil(scale * (Math.max(...u) + pad)));
  const bottom = Math.max(0, Math.floor(scale * (Math.min(...v) - pad)));
  const top = Math.min(h * scale, Math.ceil(scale * (Math.max(...v) + pad)));
  for (let j = bottom; j < top; j++)
    for (let i = l; i < r; i++)
      visit(4 * (j * pitch + i), west + (i + 0.5) / scale, south + (j + 0.5) / scale);
}
const clip = (n: number) => Math.min(1, Math.max(0, n));
const ink: Record<Kind, readonly [number, number]> = {
  green: [223, 36],
  sod: [179, 61],
  court: [20, 101],
  sand: [0, 238],
  walk: [8, 209],
  track: [5, 152],
};
export function paving(level: Support) {
  const pixels = new Uint8Array(pavingBytes);
  const shade = (k: number, r: number, g: number, b: number, a: number, dark = 0) => {
    if (a <= 0) return;
    const prev = pixels[k + 3];
    const v = a / (a + (1 - a) * Math.min(1, prev / 128));
    for (let i = 0; i < 3; i++) {
      const target = i === 0 ? r : i === 1 ? g : b;
      pixels[k + i] = Math.round(pixels[k + i] * (1 - v) + target * v);
    }
    pixels[k + 3] = Math.round(128 * a + prev * (1 - a) + dark * a);
  };
  function patch(outline: Point[], kind: Kind, feather = 3, bank = false) {
    scan(outline, 0, (k, x, y) => {
      const d = distance(outline, x, y, true);
      if (d < 0) return;
      // The wet strip belongs to exposedBank. Follow the actual 1911
      // relief instead of treating a map contour as the waterline.
      const dry = bank ? clip(((level(x, y) ?? 0) - 0.65) / 1.75) : 1;
      shade(k, ...ink[kind], 255, clip(d / feather) * dry);
    });
  }
  // Carry turf under the finer terrace, forecourts and paths. Overlap the
  // two banks at the cape, feathering before the edge of the RGBA sheet.
  patch(
    [
      [414, -253],
      [467, -212],
      [521, -202],
      [583, -215],
      [636, -205],
      [702, -196],
      [769, -233],
      [812, -312],
      [861, -408],
      [880, -462],
      [826, -474],
      [714, -474],
      ...line('Z01-K1').slice(10, 15),
      [416, -409],
    ],
    'sod',
    15,
    true
  );
  patch(
    [
      ...line('Z03-B1').map(([x, y]): Point => [x - 23, y]),
      [820, -453],
      [908, -474],
      [955, -454],
      ...line('Z01-V1').slice(3, 9).reverse(),
    ],
    'sod',
    12,
    true
  );
  for (const yard of bankCourts) patch(yard, 'court', 5);
  for (const plot of bankGardens) patch(plot, 'green', 4);
  for (const yard of yards) patch(yard, 'court', 7);
  patch(ravineMeadow, 'sod', 7);
  patch(volgaSlope, 'green', 6);
  patch(boundary, 'green');
  patch(
    [gardenAt(-25, -2), gardenAt(25, -2), [598, -134], [635, -221], [627, -268], [551, -215], [486, -138]],
    'court',
    12
  );
  patch(upperLawn, 'sod', 10);
  for (const plot of grassPlots) patch(plot, 'green', 4);
  for (const plot of forecourts) patch(plot, 'court', 5);
  patch(eastVerge, 'sod', 9);
  patch(cathedralGrass, 'green', 5);
  patch(
    [
      [534, -103],
      [557, -88],
      [581, -118],
      [550, -138],
    ],
    'sod',
    6
  );
  patch(
    [
      [693, -385],
      [737, -424],
      [819, -429],
      [834, -420],
      [818, -328],
      [807, -271],
      [780, -290],
      [744, -360],
    ],
    'green',
    6
  );
  patch(
    [
      ...line('Z03-B1').map(([x, y]): Point => [x - 11, y]),
      [847, -442],
      [871, -419],
      [890, -388],
      ...line('Z03-B2').slice(1, -1).reverse(),
      [729, -14],
    ],
    'green',
    9
  );

  for (const { points, width, kind, drain = 0, taper = width } of roads(level)) {
    const [red, green] = ink[kind];
    const track = kind === 'track';
    for (let part = 1; part < points.length; part++) {
      const a = points[part - 1],
        b = points[part];
      const dx = b[0] - a[0],
        dy = b[1] - a[1],
        len2 = dx * dx + dy * dy;
      if (len2 < 0.0001) continue;
      scan([a, b], width / 2 + drain + 1.55, (k, x, y) => {
        const t = clip(((x - a[0]) * dx + (y - a[1]) * dy) / len2);
        const u = x - a[0] - t * dx,
          v = y - a[1] - t * dy;
        const d = Math.sqrt(u * u + v * v);
        const r = (width + (taper - width) * ((part - 1 + t) / (points.length - 1))) * 0.5;
        if (d > r + drain + 1.2) return;
        const fade = clip(
          0.5 + (r - d) * 0.91 + 0.084 * Math.sin(1.71 * y + 0.57 * x) + 0.07 * Math.sin(2.58 * x - y)
        );
        const gutter =
          drain > 0 && dy * u - dx * v > 0
            ? clip(0.5 + (drain * 0.5 - Math.abs(d - r - drain * 0.5)) * 2.4)
            : 0;
        const alpha = Math.max(fade, 0.86 * gutter);
        if (alpha < 0.005) return;
        // Don't smear a second axle across the inside of a bend.
        const axle = track ? Math.min(pixels[k + 3] ? pixels[k + 2] : 255, Math.round(d * 102)) : 255;
        shade(k, red, green * (1 - 0.64 * gutter), axle, alpha, gutter * 75);
      });
    }
  }
  // Approximate the fraction of sky hidden by the two banks. Sample the
  // final constrained relief (including R06), so the darkening follows the
  // channel into the arch and fades naturally on both rims. Use the existing
  // fully opaque contact channel, leaving road width and axle distance intact.
  for (const area of [ravineMeadow, volgaSlope])
    scan(area, 0, (k, x, y) => {
      const alpha = pixels[k + 3];
      if (alpha < 128 || distance(area, x, y, true) < 0) return;
      const floor = level(x, y);
      if (floor === null || floor >= 19) return;
      let rise = 0;
      for (const [a, b] of skylineSamples) rise += Math.max(0, (level(x + a, y + b) ?? floor) - floor);
      const depth = clip(rise / (skylineSamples.length * 4.85));
      pixels[k + 3] = Math.min(255, alpha + Math.round(depth * 18) * 4);
    });
  return pixels;
}
const skylineSamples = Array.from({ length: 8 }, (_, j) => [
  24 * Math.cos((j * Math.PI) / 4),
  24 * Math.sin((j * Math.PI) / 4),
]);
