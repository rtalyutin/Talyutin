import type { Support } from './alignment.ts';
import { westPortal } from './tikhon.ts';
import { southGate } from './chrysostom.ts';
import { parish } from './kotorosl.ts';
import type { Point } from './plan.ts';
import { Mesh, shade, surface, type Vec } from './geometry.ts';
import { paint } from './structures.ts';

export interface Addition {
  data: Float32Array;
  walls: Point[][];
  includesBase?: true;
}

// O213 places the belfry above the north-west corner of the adjoining
// church. Its precise roof profile and the rise of each stage are inferred.
// It has no separate foundation, shadow proxy, ID, or ground obstruction.
export const tent: Point = [-12.14, 4.528];
function resurrection(): Addition {
  const m = new Mesh();
  const [x, y] = tent;
  const { iron, chalk, stone } = paint;
  const red: Vec = [0.762, 0.342, 0.235],
    copper: Vec = [0.226, 0.267, 0.277],
    gold: Vec = [0.955, 0.756, 0.356];
  m.box([x, y, 11.876], [4.66, 4.66, 4.496], red);
  for (const sign of [-1, 1])
    for (const flip of [-1, 1]) {
      m.box([x + sign * 2.114, y + flip * 2.114, 12.455], [0.55, 0.55, 2.966], shade(chalk, 0.92));
    }
  m.box([x, y, 13.967], [4.95, 4.95, 0.275], stone);
  m.turn(
    x,
    y,
    [
      [14.083, 2.55, red],
      [14.524, 2.133, red],
      [15.011, 2.067, red],
      [15.07, 2.324, chalk],
      [15.248, 2.32, stone],
      [15.276, 0.001, iron],
    ],
    8
  );
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * (i + 0.5)) / 4,
      dx = 1.872 * Math.cos(a),
      dy = 1.872 * Math.sin(a);
    m.turn(
      x + dx,
      y + dy,
      [
        [15.2, 0.273, stone],
        [15.47, 0.28, chalk],
        [15.57, 0.196, stone],
        [17.511, 0.185, red],
        [17.531, 0.268, stone],
        [17.778, 0.27, chalk],
        [18.142, 0.3, red],
      ],
      6
    );
    m.tube(
      [x + dx, y + dy, 17.41],
      [x + dx * 0.811 - dy * 0.343, y + dy * 0.811 + dx * 0.343, 18.085],
      0.208,
      0.239,
      red
    );
    m.tube(
      [x + dx, y + dy, 17.41],
      [x + dx * 0.811 + dy * 0.343, y + dy * 0.811 - dx * 0.343, 18.085],
      0.208,
      0.239,
      red
    );
  }
  m.turn(
    x,
    y,
    [
      [17.36, 0, iron],
      [17.718, 0.625, iron],
      [17.925, 0.353, iron],
      [18.029, 0.111, iron],
      [18.042, 2.181, red],
      [18.232, 2.274, red],
      [18.364, 2.365, chalk],
      [18.534, 2.392, stone],
      [18.652, 2.56, copper, surface.iron],
      [24.576, 0.346, shade(copper, 0.881), surface.iron],
      [24.648, 0.448, chalk],
      [24.958, 0.347, stone],
      [25.048, 0.355, chalk],
      [25.468, 0.566, copper, surface.iron],
      [25.741, 0.505, copper, surface.iron],
      [26.213, 0.064, copper, surface.iron],
      [26.303, 0.135, gold, surface.iron],
      [26.443, 0.051, gold, surface.iron],
      [27.696, 0.034, gold, surface.iron],
    ],
    8
  );
  for (const [h, w, rise] of [
    [27.068, 0.413, 0.001],
    [27.485, 0.19, 0.001],
    [26.675, 0.242, 0.088],
  ])
    m.tube([x - w, y, h - rise], [x + w, y, h + rise], 0.036, 0.036, gold, surface.iron, 6);
  return { walls: [], data: m.data };
}
export function supplement(key: string, level: Support, floor: number): Addition | undefined {
  if (key === 'tikhon-19') return westPortal(level, floor);
  if (key === 'chrysostom') return southGate(level, floor);
  if (key === 'rubleny') return parish(level, floor);
  if (key === 'resurrection') return resurrection();
}
