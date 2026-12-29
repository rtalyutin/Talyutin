import type { Scene, Mesh, Box } from './contract.ts';
import { groundLevel } from './ground.ts';
import { grove, limes, type Tree } from './strelka/planting.ts';
import type { District } from './strelka/district.ts';

// Replace the far billboards by the edition's own close-range trunks and
// foliage. Batch neighbouring trees, without changing any original offset
// (Ultra addresses its 1911 replacements by the original instance block).
export function plant(scene: Scene, mesh: Mesh, district: District) {
  const templates = district.linden.map((start) => {
    const d = scene.draws.find((d) => d.start === start && d.offset > 0);
    if (!d) throw new Error('В выпуске не найдена ближняя модель липы.');
    return d;
  });
  const far = scene.draws.find((d) => d.start === district.distantLime && d.pass === 'grove');
  if (!far) throw new Error('В выпуске не найдена дальняя модель липы.');
  const { start: farStart, length: farLength } = far;
  let top = 0,
    diameter = 0;
  for (const d of templates) {
    let lo = Infinity,
      hi = -Infinity;
    for (let i = d.start; i < d.start + d.length; i++) {
      const v = mesh.indices[i] * 3;
      top = Math.max(top, mesh.xyz[v + 1]);
      lo = Math.min(lo, mesh.xyz[v]);
      hi = Math.max(hi, mesh.xyz[v]);
    }
    diameter = Math.max(diameter, hi - lo);
  }
  if (!(diameter > 0 && top > 0)) throw new Error('Пустая модель липы.');
  let offset = mesh.instances.length / 8;
  const rows = new Float32Array(mesh.instances.length + (limes.length + grove.length) * 8);
  rows.set(mesh.instances);
  function group(key: string, trees: Tree[]) {
    const id = district.members.get(key)?.[0];
    if (!id) return;
    const batches = new Map<number, Tree[]>();
    for (const tree of trees) {
      const [x, y] = tree.root;
      const tag = Math.floor(x / 36) + Math.floor(y / 36) * 128;
      const items = batches.get(tag) ?? [];
      items.push(tree);
      batches.set(tag, items);
    }
    for (const items of batches.values()) {
      const first = offset;
      const box: Box = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
      for (const {
        root: [x, y],
        angle,
        width,
        height,
      } of items) {
        const level = groundLevel(scene.heights, x, -y);
        if (!level || level < 0) throw new Error('Посадка за границей суши.');
        const w = width / diameter;
        rows.set(
          [x, level, -y, angle, w, height / top, w, 0.975 + 0.052 * Math.sin(x * 11 + y)],
          8 * offset++
        );
        const r = width * 0.65;
        box[0] = Math.min(box[0], x - r);
        box[1] = Math.min(box[1], level - 1);
        box[2] = Math.min(box[2], -y - r);
        box[3] = Math.max(box[3], x + r);
        box[4] = Math.max(box[4], level + height + 0.14);
        box[5] = Math.max(box[5], -y + r);
        scene.barriers.push({ id, circle: [x, -y, 0.23 * w] });
      }
      for (const template of templates) {
        // Tilia's far mesh includes the trunk. Reuse this measured instance
        // transform for both presentations and keep just one stem collider.
        const distant = { start: farStart, length: template.pass === 'grove' ? farLength : 0, beyond: 87 };
        scene.draws.push({ ...template, distant, box: [...box], offset: first, count: items.length });
      }
    }
  }
  group('pillar-1829', limes);
  group('volga-rail', grove);
  mesh.instances = rows;
}
