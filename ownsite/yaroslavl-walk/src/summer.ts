import { inspectAnchors, ensemble } from './strelka/anchors.ts';
import type { Draw, Mesh, Scene } from './contract.ts';
import { attach, structurePatch, skylinePatch, type Patch } from './mesh-patch.ts';
import { lyceumGarden } from './strelka/lyceum-garden.ts';
import { supplement } from './strelka/supplements.ts';
import { gardenFurniture } from './strelka/garden-history.ts';
import { streetScenery } from './strelka/square-life.ts';
import { walkYardLights } from './strelka/kotorosl-yard.ts';
import { replacements } from './strelka/models.ts';
import type { Binding, District } from './strelka/district.ts';
import { plant } from './limes.ts';
import { banks } from './riverbanks.ts';
import { groundLevel } from './ground.ts';
import { activeIn, type Point } from './strelka/plan.ts';
import { lyceum, belfry, belfryHeight, belfrySource, support } from './strelka/alignment.ts';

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

function remove(scene: Scene, [id, from, to]: Binding, keepFootprint = false) {
  let length = 0;
  scene.draws = scene.draws.filter((d) => {
    if (d.start < from || d.start >= to || d.pass !== 'masonry' || d.offset !== 0) return true;
    length += d.length;
    return false;
  });
  if (length !== to - from) throw new Error('Выпуски замены и геометрии не совпадают.');
  if (!keepFootprint) scene.barriers = scene.barriers.filter((b) => b.id !== id);
}

function alignTower(scene: Scene, mesh: Mesh) {
  const place = scene.place;
  const tower = place?.belfry;
  if (!tower) return;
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
}

// The loader owns these arrays exclusively. A decoded mesh is never reused
// between dates or read straight from the cache of compressed bytes.
export function alignWalk(scene: Scene, mesh: Mesh, district: District) {
  if (!activeIn(scene.year)) return;
  const { landmark, belfry: tower, strelka } = scene.place ?? {};
  scene.issues = inspectAnchors((key) => {
    const binding = district.members.get(key);
    if (key === 'elijah') return district.skyline.some((c) => c.key === key);
    if (!binding) return false;
    if (key === 'demidov-law' && !strelka?.includes(key)) return false;
    if (key === 'usp-19' || key === 'bell-19') {
      const owner = key === 'usp-19' ? landmark : tower;
      if (owner?.key !== key || owner.id !== binding[0]) return false;
    }
    return (
      !ensemble.some((k) => k === key) || scene.barriers.some((b) => b.id === binding[0] && 'points' in b)
    );
  });
  const missing = scene.issues?.missing;
  const patches: Patch[] = [banks(scene, mesh.instances, district.values)];
  if (missing?.has('volga-stone')) scene.heights.withoutDeck = true;
  scene.paving = district.paving;
  scene.barriers = [...scene.barriers, ...district.barriers];
  for (const binding of district.retired) remove(scene, binding);
  const college = district.members.get('demidov-law');
  if (college && !missing?.has('demidov-law')) {
    const centre: Point = [lyceum.east, lyceum.north];
    const level = (u: number, v: number) => groundLevel(scene.heights, u, -v);
    const floor = support(level, centre);
    const { walls, data } = lyceumGarden(level, floor);
    patches.push(structurePatch('demidov-law/grounds', { centre, floor, data, angle: lyceum.angle }));
    for (const ring of walls)
      scene.barriers.push({ id: college[0], points: ring.toReversed().map(([a, b]) => [a, -b]) });
  }
  for (const church of district.skyline) {
    if (missing?.has(church.key)) continue;
    const original = district.members.get(church.key);
    const extra = supplement(church.key, (x, y) => groundLevel(scene.heights, x, -y), church.floor);
    if (original) {
      if (original[0] !== church.id) throw new Error('В выпуске изменились церкви за садом.');
      remove(scene, original, !extra?.includesBase);
    }
    patches.push(skylinePatch(church));
    if (extra) {
      patches.push(structurePatch(church.key + '/grounds', { ...church, data: extra.data }));
      for (const ring of extra.walls)
        scene.barriers.push({ id: church.id, points: ring.toReversed().map(([a, b]) => [a, -b]) });
    }
  }

  if (!missing?.has('bell-19')) alignTower(scene, mesh);
  // Capture reflections from the gap between the two silhouettes. The
  // reflection camera is independent of the presence of either wall.
  const [x, north] = belfry;
  scene.probe = [x + 14, support((u, v) => groundLevel(scene.heights, u, -v), belfry) + 4.5, -north];

  for (const [key, assemble] of replacements) {
    const binding = district.members.get(key);
    if (!binding || missing?.has(key)) continue;
    const [id, from, to] = binding;
    const item = assemble((u, v) => groundLevel(scene.heights, u, -v));
    if (to - from !== item.triangles * 3) throw new Error('Изменилась модель ' + key);
    remove(scene, binding);
    for (const ring of item.walls)
      scene.barriers.push({ id, points: ring.toReversed().map(([a, b]) => [a, -b]) });
    patches.push(structurePatch(key, item));
  }
  // Furniture and service enclosures have no public YW01 object. Keep
  // their collision ids outside the catalogue's validated range (<100000).
  const level = (x: number, y: number) => groundLevel(scene.heights, x, -y);
  const furniture = [
    ...streetScenery(scene.year, level),
    ...gardenFurniture(scene.year, level),
    ...walkYardLights(level),
  ];
  for (const [i, piece] of furniture.entries()) {
    patches.push(structurePatch(undefined, piece));
    for (const ring of piece.walls)
      scene.barriers.push({ id: 100000 + i, points: ring.toReversed().map(([a, b]) => [a, -b]) });
  }
  plant(scene, mesh, district);
  attach(scene, mesh, patches, district.levels);
}
