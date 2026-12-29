import { type Support, support } from './alignment.ts';
import { project, paint, rectangle } from './structures.ts';
import { Mesh, shade, surface, type Vec } from './geometry.ts';
import { grille } from './grille.ts';
import { strip } from './outdoors.ts';
import type { Point } from './plan.ts';
import size from './dimensions.json' with { type: 'json' };

const angle = (32 * Math.PI) / 180;
export const atJohn = project([664, -155], angle);
// SS003 supplies a spacing and an elevation. It does not give a surveyed
// coordinate. Stop short of the inherited rail at the eastern return.
export const entrance: Point = [-3.863, -15.88];
export const gateAxis = size['T20.04'];
const thickness = size['T20.06'];
const { slate, plaster, stone, chalk } = paint;

function chapel(m: Mesh) {
  const x = 7.833,
    y = -7.824;
  const gold: Vec = [0.924, 0.749, 0.358];
  m.turn(
    x,
    y,
    [
      [5.017, 0.887, plaster],
      [5.782, 0.873, plaster],
      [5.813, 0.964, chalk],
      [5.976, 0.968, chalk],
      [6.058, 0.768, plaster],
      [7.144, 0.732, plaster],
      [7.165, 0.86, chalk],
      [7.29, 0.89, chalk],
      [7.315, 0.631, slate],
      [7.843, 1.049, slate, surface.iron],
      [8.194, 1.074, slate, surface.iron],
      [8.748, 0.799, slate, surface.iron],
      [9.337, 0.158, slate, surface.iron],
      [9.51, 0.062, slate, surface.iron],
      [9.664, 0.152, gold, surface.iron],
      [9.771, 0.04, gold, surface.iron],
      [10.989, 0.034, gold, surface.iron],
    ],
    12
  );
  for (const [z, r, a] of [
    [10.454, 0.399, 0],
    [10.824, 0.22, 0],
    [10.056, 0.241, 0.097],
  ])
    m.tube([x - r, y, z - a], [x + r, y, z + a], 0.038, 0.036, gold, surface.iron, 6);
}
export function southGate(level: Support, floor: number) {
  const m = new Mesh();
  const walls: Point[][] = [];
  const [u, v] = entrance;
  chapel(m);
  for (const side of [-1, 1]) {
    let last = u,
      previous = 0;
    for (let i = 0; i <= (side === 1 ? 4 : 3); i++) {
      const x = u + side * (gateAxis * 0.5 + i * 3.351);
      const h = support(level, atJohn(x, v)) - floor;
      const top = h + size['T20.05'] + (i === 0 ? 0.728 : 0);
      m.box([x, v, (h + top) * 0.5 - 0.319], [thickness, thickness, top - h - 0.184], plaster);
      m.box([x, v, h + 0.102], [thickness, thickness + 0.079, 0.414], stone);
      m.box([x, v, top - 0.466], [thickness, thickness + 0.133, 0.176], chalk);
      // A hip with a square plan leaves the clear opening unchanged.
      m.tube(
        [x, v, top - 0.391],
        [x, v, top],
        thickness / Math.SQRT2,
        0,
        shade(slate, 1.073),
        surface.iron,
        4
      );
      walls.push(rectangle(atJohn(x, v), angle, thickness, thickness + 0.08));
      if (i) {
        grille(m, [last, v], [x, v], previous, h, 1.941);
        walls.push(strip(atJohn(last, v), atJohn(x, v), 0.265));
      }
      last = x;
      previous = h;
    }
  }
  return { data: m.data, walls };
}
