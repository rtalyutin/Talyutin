import type { Draw, Mesh, Scene } from './contract.ts';
import { attach, structurePatch, type Patch } from './mesh-patch.ts';
import { replacements } from './strelka/structures.ts';
import { groundLevel } from './ground.ts';
import { activeIn, type Point } from './strelka/plan.ts';
import { belfry, belfryHeight, belfrySource, support } from './strelka/alignment.ts';

// The featured scene bakes the wall groups in world space. Restrict changes
// to the complete set inside the original calibrated box, never to a row
// number from another edition. Refuse an incomplete shell.
export function shell(draws: Draw[], [x, y]: Point, dx: number, dy: number, triangles: number) {
  const selected = draws.filter(
    (d) =>
      d.pass === 'masonry' &&
      d.offset === 0 &&
      d.box[0] >= x - dx &&
      d.box[3] <= x + dx &&
      d.box[2] >= -y - dy &&
      d.box[5] <= -y + dy
  );
  if (selected.reduce((n, d) => n + d.length, 0) !== triangles * 3)
    throw new Error('Изменилась геометрия базового выпуска. Проверьте привязку Стрелки.');
  return selected;
}

// The loader owns these arrays exclusively. A decoded mesh is never reused
// between dates or read straight from the cache of compressed bytes.
export function canAlign(scene: Scene) {
  const { landmark, belfry } = scene.place ?? {};
  return (
    activeIn(scene.year) &&
    landmark?.key === 'usp-19' &&
    belfry?.key === 'bell-19' &&
    [landmark, belfry].every((p) => scene.barriers.some((b) => b.id === p.id))
  );
}
export function alignWalk(scene: Scene, mesh: Mesh) {
  const place = scene.place;
  if (!canAlign(scene) || !place?.belfry) return;
  const tower = place.belfry;
  const [x, north] = belfry;
  const [east, y] = belfrySource;
  if (Math.hypot(tower.x - east, tower.z + y) > 0.01) throw new Error('Изменилась привязка колокольни.');
  const walls = shell(scene.draws, belfrySource, 9.33, 9.33, 13272);
  // Measure from the bottom of the plinth to the tip of the cross rather
  // than scaling around world zero (the baked plinth was partly buried).
  const base = Math.min(...walls.map((d) => d.box[1]));
  const top = Math.max(...walls.map((d) => d.box[4]));
  const scale = belfryHeight / (top - base);
  const floor = support((u, v) => groundLevel(scene.heights, u, -v), belfry);
  const dx = x - east,
    dz = y - north;
  const moved = new Set<number>();
  for (const draw of walls) {
    for (let i = draw.start; i < draw.start + draw.length; i++) {
      const v = mesh.indices[i];
      if (moved.has(v)) continue;
      moved.add(v);
      const k = 3 * v;
      mesh.xyz[k] += dx;
      mesh.xyz[k + 1] = floor + (mesh.xyz[k + 1] - base) * scale;
      mesh.xyz[k + 2] += dz;
      const j = 4 * v,
        n = mesh.normals;
      const factor = 127 / (Math.hypot(n[j], n[j + 1] / scale, n[j + 2]) || 127);
      n[j] = Math.round(n[j] * factor);
      n[j + 1] = Math.round((n[j + 1] / scale) * factor);
      n[j + 2] = Math.round(n[j + 2] * factor);
    }
    for (const at of [0, 3]) {
      draw.box[at] += dx;
      draw.box[at + 1] = floor + (draw.box[at + 1] - base) * scale;
      draw.box[at + 2] += dz;
    }
  }
  scene.barriers = scene.barriers.map((b) =>
    b.id === tower.id && 'points' in b ? { id: b.id, points: b.points.map(([u, v]) => [u + dx, v + dz]) } : b
  );
  scene.place = { ...place, belfry: { ...tower, x, z: -north } };
  // Capture reflections from the gap between the two silhouettes.
  scene.probe = [x + 14, floor + 4.5, -north];
  const patches: Patch[] = [];
  for (const assemble of replacements.values()) {
    const item = assemble((u, v) => groundLevel(scene.heights, u, -v));
    const [u, v] = item.source,
      [width, depth] = item.extent;
    const ids = new Set(
      scene.barriers.flatMap((b) =>
        'points' in b &&
        b.points.every(([a, z]) => Math.abs(a - u) < width + 0.02 && Math.abs(z + v) < depth + 0.02)
          ? [b.id]
          : []
      )
    );
    const [id] = ids;
    if (ids.size !== 1) throw new Error('Не найдена граница корпуса ' + item.key);
    const old = new Set(shell(scene.draws, item.source, width, depth, item.triangles));
    scene.draws = scene.draws.filter((d) => !old.has(d));
    scene.barriers = scene.barriers.filter((b) => b.id !== id);
    for (const ring of item.walls) scene.barriers.push({ id, points: ring.map(([a, b]) => [a, -b]) });
    patches.push(structurePatch(item));
  }
  attach(scene, mesh, patches);
}
