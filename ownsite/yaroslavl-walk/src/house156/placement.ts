import { outline } from './architecture.ts';
import { at } from './site.ts';

export const walls = outline().map((ring) => ring.map(([x, y]) => at(x, y)));

// The timber courses are horizontal. The bases of the corner stones are
// buried up to 30 cm, so check both uphill and downhill edges on each grid.
export function bearing(level: (x: number, y: number) => number) {
  const heights = walls.flat().map(([x, y]) => level(x, y));
  const top = Math.max(...heights);
  if (!Number.isFinite(top) || top - Math.min(...heights) > 0.27)
    throw Error('Изменилась поверхность у погреба № 156');
  return top;
}
