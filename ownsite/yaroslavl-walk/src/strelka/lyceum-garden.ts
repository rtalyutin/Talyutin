import type { Point } from './plan.ts';
import { atLyceum, byLyceum, type Support } from './alignment.ts';
import { paint, rectangle } from './structures.ts';
import { divided, Groundwork, railing } from './outdoors.ts';
import { shade } from './geometry.ts';
import size from './dimensions.json' with { type: 'json' };

// O055 supplies piers and vases. D03's continuous parcel would cut R03
// and R04 after alignment, so only model the lengths tied to the slope.
export const lyceumBoundary: Point[][] = [
  [
    [704, -375.5],
    [716, -383.1],
    [736.3, -395.2],
  ],
  [
    [754.2, -403.22],
    [766.2, -405.08],
    [783, -406.32],
    [799, -408.35],
  ],
  [
    [805, -394],
    [805.1, -375.37],
    [802.28, -353.74],
    [798.57, -334.68],
  ],
];

export function lyceumGarden(level: Support, floor: number) {
  const work = new Groundwork([0, 0], (u, v) => level(...atLyceum(u, v)), floor);
  const height = size['T15.07'],
    metres = 2.949;
  const { plaster, stone, chalk } = paint;
  for (const trace of lyceumBoundary) {
    const row = trace.map(byLyceum),
      posts = divided(row, metres);
    railing(work, row, height - 0.037, metres, shade(paint.iron, 1.36), 11, 0.108);
    for (const [i, p] of posts.entries()) {
      if (i % 4 !== 0 && i !== posts.length - 1) continue;
      const [x, y, z] = work.at(p);
      const m = work.mesh;
      m.box([x, y, z + height / 2 - 0.078], [0.351, 0.366, height + 0.234], plaster);
      m.box([x, y, z + 0.145], [0.423, 0.437, 0.39], stone);
      m.box([x, y, z + height + 0.037], [0.448, 0.454, 0.138], chalk);
      work.walls.push(rectangle(p, 0, 0.423, 0.437));
      if (i % 8 === 0)
        m.turn(
          x,
          y,
          [
            [z + height + 0.099, 0.112, stone],
            [z + height + 0.135, 0.14, stone],
            [z + height + 0.232, 0.072, plaster],
            [z + height + 0.359, 0.208, plaster],
            [z + height + 0.536, 0.18, chalk],
            [z + height + 0.558, 0.221, stone],
            [z + height + 0.598, 0.216, stone],
            [z + height + 0.6, 0, plaster],
          ],
          8
        );
    }
  }
  const walls = work.walls.map((ring) => ring.map((p) => atLyceum(...p)));
  return { data: work.mesh.data, walls };
}
