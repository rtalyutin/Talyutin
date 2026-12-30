import type { Point } from './plan.ts';
import { type Support, support } from './alignment.ts';
import { Mesh, shade, surface, type Vec } from './geometry.ts';
import { project, rectangle, paint, type Structure } from './structures.ts';
import { Groundwork, divided, strip } from './outdoors.ts';

export type Scenery = Pick<Structure, 'data' | 'centre' | 'angle' | 'floor' | 'walls'>;

// Render-only features do not acquire a building id or a searchable
// ownership record. Their solid outlines are still in east/north metres.
export class Site {
  readonly mesh = new Mesh();
  readonly walls: Point[][] = [];
  readonly centre: Point;
  readonly angle: number;
  readonly floor: number;
  readonly world: (u: number, v: number) => Point;
  readonly level: Support;
  constructor(centre: Point, angle: number, level: Support, floor = support(level, centre)) {
    this.centre = centre;
    this.angle = angle;
    this.floor = floor;
    this.world = project(centre, angle);
    this.level = level;
  }
  height(u: number, v: number) {
    return support(this.level, this.world(u, v)) - this.floor;
  }
  block(u: number, v: number, width: number, depth: number) {
    this.walls.push(rectangle(this.world(u, v), this.angle, width, depth));
  }
  finish(): Scenery {
    const { centre, angle, floor, walls } = this;
    return { centre, angle, floor, walls, data: this.mesh.data };
  }
}

// Posts follow the interpolated ground, even where an enclosure crosses
// the rim of a ravine. A gap in a trace is a gap in its collision strip.
export function palings(work: Groundwork, trace: Point[], height: number, open = false) {
  const posts = divided(trace, open ? 3.06 : 3.47);
  const wood = shade(paint.wood, open ? 0.694 : 0.852);
  for (const [i, p] of posts.entries()) {
    const bottom = work.at(p, -0.128),
      top = work.at(p, height + 0.146);
    work.mesh.tube(bottom, top, 0.114, 0.104, wood, surface.wood, 4);
    if (!i) continue;
    const a = posts[i - 1];
    const colour = shade(wood, 0.948 + 0.064 * Math.sin(i * 2.365));
    if (!open) {
      const base = work.at(a, -0.127),
        head = work.at(a, height);
      work.mesh.quad(base, bottom, work.at(p, height), head, colour, surface.wood);
      work.mesh.quad(bottom, base, head, work.at(p, height), shade(colour, 0.85), surface.wood);
      for (const mid of divided([a, p], 0.28).slice(1, -1))
        work.rod(work.at(mid, -0.09), work.at(mid, height), 0.023, shade(wood, 0.706), surface.wood);
    }
    for (const z of open ? [0.364, height] : [0.241, height - 0.17, height])
      work.rod(work.at(a, z), work.at(p, z), 0.052, shade(wood, 0.822), surface.wood);
    work.walls.push(strip(a, p, 0.113));
  }
}
export function outdoors(work: Groundwork): Scenery {
  return { centre: work.centre, angle: 0, floor: work.floor, data: work.mesh.data, walls: work.walls };
}

export function plankSeat(site: Site, x: number, y: number, face: 1 | -1, length: number) {
  const z = site.height(x, y);
  const m = site.mesh;
  for (const u of [-0.395, 0.395]) {
    const a = x + u * length;
    m.box([a, y, z + 0.23], [0.086, 0.452, 0.643], paint.iron, surface.iron);
    m.tube(
      [a, y + face * 0.19, z + 0.325],
      [a, y + face * 0.348, z + 0.898],
      0.04,
      0.04,
      paint.iron,
      surface.iron,
      5
    );
  }
  for (const v of [-0.154, 0, 0.154])
    m.box([x, y + v, z + 0.473], [length, 0.134, 0.063], paint.wood, surface.wood);
  for (const h of [0.681, 0.836])
    m.box(
      [x, y + face * (0.234 + (h - 0.473) * 0.264), z + h],
      [length, 0.066, 0.136],
      shade(paint.wood, 1.04),
      surface.wood
    );
  site.block(x, y, length, 0.52);
}

export const white: Vec = [0.949, 0.934, 0.851];
