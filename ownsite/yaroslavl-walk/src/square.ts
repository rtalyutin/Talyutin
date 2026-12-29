import type { Barrier, Manifest, Scene } from './contract.ts';
import { groundLevel } from './ground.ts';
import { radians } from './camera.ts';
import { activeIn, interval, stop, type Point } from './strelka/plan.ts';
import { furniture, type Edge } from './strelka/furniture.ts';
import { groundField, type Corridor, type Site } from './strelka/field.ts';
import portico from './strelka/portico.json' with { type: 'json' };

export function squareVisit(hash: string) {
  if (hash !== '#sobornaya-1911') return;
  const [, name, x, north, yaw, tilt] = stop;
  return { name, year: interval.from, view: { x, z: -north, yaw: yaw * radians, pitch: -tilt * radians } };
}

// Closed polygons use the same parent IDs as the calibrated scene. They
// participate in movement and the plan, never in the opaque-wall culler.
function barrier(id: number, [x, y, u, v, r]: Edge): Barrier {
  const angle = Math.atan2(v - y, u - x);
  const c = Math.cos(angle) * r,
    s = Math.sin(angle) * r;
  return {
    id,
    points: [
      [x - c - s, -y + s - c],
      [u + c - s, -v - s - c],
      [u + c + s, -v - s + c],
      [x - c + s, -y + s + c],
    ],
  };
}

// Baked walk coordinates are east/up/south. Do the sign conversion at
// this boundary and sample the walk mesh, not the atlas elevation grid.
export function squareFor(
  scene: Scene,
  manifest: Manifest,
  previous?: Pick<Scene, 'heights' | 'bounds' | 'barriers'>
) {
  const entry = manifest.calendar[scene.year];
  const school = manifest.sites?.['demidov-law'];
  if (
    !activeIn(scene.year) ||
    scene.issues?.square === false ||
    !school ||
    !entry.strelka?.includes('demidov-law') ||
    entry.landmark?.key !== 'usp-19' ||
    entry.belfry?.key !== 'bell-19'
  )
    return;
  const owners = { school: school.id, cathedral: entry.landmark.id, tower: entry.belfry.id };
  if (!Object.values(owners).every((id) => scene.barriers.some((b) => b.id === id))) return;
  const level = (x: number, y: number) => groundLevel(scene.heights, x, -y);
  const fixtures = furniture(level, true);
  const site: Site = { level, stems: [], walls: [fixtures.steps, fixtures.treads], ways: [], verge: [] };
  for (const item of scene.barriers) {
    if ('circle' in item) {
      const [x, z, r] = item.circle;
      site.stems.push([x, -z, r]);
    } else site.walls.push(item.points.map(([x, z]): Point => [x, -z]));
  }
  for (const way of portico.ways) {
    const lane: Corridor = { width: way.width, points: way.points.map(([x, y]) => [x, y]) };
    (way.cover === 'verge' ? site.verge : site.ways).push(lane);
  }
  const field = groundField(site, fixtures.feet);
  return {
    fixtures,
    field,
    terrain: { level, stems: site.stems },
    surveyed: scene.barriers,
    previous,
    barriers: fixtures.barriers.map(({ host, edge }) => barrier(owners[host], edge)),
  };
}

export type Square = NonNullable<ReturnType<typeof squareFor>>;
