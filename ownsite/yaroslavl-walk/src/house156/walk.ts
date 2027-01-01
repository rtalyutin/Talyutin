import { type Barrier, type Mesh, type Vec2, type Year, requireData } from '../contract.ts';
import { groundLevel } from '../ground.ts';
import type { Layout, Tile } from '../layers.ts';
import { structurePatch } from '../mesh-patch.ts';
import { dwelling } from './architecture.ts';
import { bearing, walls } from './placement.ts';
import { angle, apron, centre, houseRow, standing } from './site.ts';

// Apply only after layout() has authenticated the source selection.
// The mesh goes into the reserved identity draw, like the ground tile.
// No unauthenticated entry is added to the manifest or its instance list.
export function houseTile(plan: Layout): Tile {
  requireData(!plan.active.some(({ id }) => id === houseRow), 'номер дома на Стрелке');
  const floor = bearing((x, y) => groundLevel(plan.heights, x, -y) ?? NaN);
  const patch = structurePatch(undefined, { centre, angle, floor, data: dwelling() });
  const n = patch.vertices;
  const mesh: Mesh = {
    xyz: new Float32Array(3 * n),
    normals: new Int8Array(4 * n),
    paint: new Uint8Array(4 * n),
    uv: new Uint16Array(2 * n),
    indices: new Uint32Array(patch.indices),
    instances: new Float32Array(),
  };
  return { mesh, base: patch.write(mesh, 0, 0), prototypes: new Map() };
}

export function houseBarriers(): Barrier[] {
  return walls.map((ring) => ({
    id: houseRow,
    points: ring.map(([x, y]): Vec2 => [x, -y]).reverse(),
  }));
}

export function attachHouse(year: Year, plan: Layout, ordered: Tile[]) {
  if (!standing(year)) return;
  const tile = houseTile(plan);
  plan.barriers.push(...houseBarriers());
  ordered.push(tile);
}

export function wear(ctx: CanvasRenderingContext2D, [x0, z0, pitch]: Layout['cover']) {
  ctx.beginPath();
  for (const [x, y] of apron) ctx.lineTo((x - x0) / pitch, (-y - z0) / pitch);
  ctx.fillStyle = '#a08f67';
  ctx.fill();
}
