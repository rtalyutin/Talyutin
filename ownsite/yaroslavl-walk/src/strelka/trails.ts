import type { Point } from './plan.ts';
import { gardenGate, gardenAt, gateToFork } from './parade.ts';
import { distance } from './field.ts';
import type { Support } from './alignment.ts';
import lines from './lines.json' with { type: 'json' };
import traces from './traces.json' with { type: 'json' };
import size from './dimensions.json' with { type: 'json' };

export const points = (line: number[][]): Point[] => line.map(([x, y]) => [x, y]);
export const line = (id: keyof typeof lines) => points(lines[id]);
export const gate: Point = [816.07, -323.04];
export const ledge: Point = [869.8, -402.6];
export const descent: readonly Point[][] = [
  [gate, [818.075, -322.592], [818.944, -322.899], [819.488, -323.69], [823.82, -338.14]],
  [[864.13, -389.6], ledge],
];
// P05 and M23 only show the two flights. Continue their bearings with
// a conjectural footpath on the slope, keeping the steps on the flights.
export const descentPath: Point[] = [
  ...descent[0],
  [825.4, -342.6],
  [828.6, -347.5],
  [833.1, -352.6],
  [838.2, -357.3],
  [843.7, -362.1],
  [849.1, -367.2],
  [854.2, -372.9],
  [858.5, -378.4],
  [861.8, -384.4],
  ...descent[1],
];

const axis = (key: keyof typeof traces) => points(traces[key]);
export const promenade = axis('R04');
export const ravine = axis('R06');
export const terrace = axis('R03');
// Share the same bend round the lime with the crossfall and wheel ruts.
export const kotoroslBend: Point = [575.548, -325.662];
export const gateRoad = axis('R01');

// The control line ends on dry land. Find the zero contour of the actual
// interpolated surface, not the nearest vertex of the source polyline.
export function riverTurn(level: Support) {
  const [x0, y0] = ravine.at(-1)!;
  function bank(y: number) {
    let a = x0,
      b = x0 + size['T27.02'] + 24;
    if ((level(a, y) ?? 0) <= 0 || (level(b, y) ?? 1) > 0) throw new Error('В створе спуска не найден урез.');
    for (let i = 0; i < 24; i++) {
      const m = (a + b) / 2;
      if ((level(m, y) ?? 0) > 0) a = m;
      else b = m;
    }
    return (a + b) / 2;
  }
  function inside(y: number): Point {
    const x = bank(y),
      dx = bank(y - 0.18) - bank(y + 0.18);
    const retreat = size['T27.04'] / Math.hypot(0.36, dx);
    return [x - retreat * 0.36, y - retreat * dx];
  }
  const end = inside(y0 - 0.96);
  const control: Point = [inside(y0 + 1.02)[0] - 0.58, y0];
  const start: Point = [control[0] - 3.2, y0];
  const curve = [start];
  for (let i = 1; i <= 8; i++) {
    const t = i / 8,
      a = (1 - t) ** 2,
      b = 2 * t * (1 - t),
      c = t * t;
    curve.push([a * start[0] + b * control[0] + c * end[0], a * start[1] + b * control[1] + c * end[1]]);
  }
  return { edge: bank(y0), end, curve };
}

// Keep the two unmodified traces in the research register. The detours
// clear individual trees, and R02 ends immediately before the first riser.
export function passages(level: Support): Record<keyof typeof traces, Point[]> {
  const path = gateRoad.slice();
  path.splice(2, 0, [543.54, -135.88]);
  path.splice(0, 1, gardenGate, gardenAt(0, -4));
  const bank = terrace.slice();
  bank.splice(5, 1, kotoroslBend);
  // Stay outside the seven visible posts and the western return at St Nicholas.
  bank.splice(2, 0, line('Z04-R2')[1]);
  return {
    R01: path,
    R02: [
      [701, -318],
      [710, -317],
      [718, -319],
      [728, -318],
      [733, -314],
      [739.9, -306.32],
      [743.6, -308.66],
    ],
    R03: bank,
    R04: promenade,
    R05: axis('R05'),
    R06: [...ravine, ...riverTurn(level).curve],
    R07: axis('R07'),
    R08: gateToFork,
  };
}

export function clearApproaches(x: number, y: number) {
  if (y < -300 && y > -432 && x > 680 && distance(terrace, x, y) < 1.9) return true;
  if (x > 671 && x < 907 && y < -24 && y > -442) {
    if (distance(promenade, x, y) < size['T08.03'] / 2 + 0.53) return true;
    if (x > 795 && y < -301 && distance(descentPath, x, y) < (size['T09.03'] + size['T09.05']) / 2)
      return true;
  }
  return x > 545 && x < 813 && y < 11 && y > -107 && distance(ravine, x, y) < (x < 721 ? 4.7 : 1.75);
}
