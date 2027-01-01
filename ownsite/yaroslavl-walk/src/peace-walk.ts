import { type Draw, type Mesh, type Scene, requireData } from './contract.ts';
import { groundLevel } from './ground.ts';
import { attach, structurePatch } from './mesh-patch.ts';
import { eternal } from './strelka/eternal.ts';
import { firstView, inGarden, peacePlan, peaceTrees, terrace, westLimit } from './strelka/peace.ts';
import { peaceGround } from './strelka/peace-paths.ts';
import { peaceFurniture } from './strelka/peace-furniture.ts';
import { support, type Support } from './strelka/alignment.ts';
import type { Point } from './strelka/plan.ts';

// The exported walk stops at E628 but the indexed land continues beyond
// Pochtovaya. Recover the missing western columns from that very mesh. The
// outer columns of the backdrop are coarser than the 3.5 m walking grid.
function extend(scene: Scene, mesh: Mesh) {
  const old = scene.heights;
  const { pitch, depth, z } = old;
  const extra = Math.ceil((old.x - westLimit) / pitch) + 2;
  const x = old.x - extra * pitch,
    width = old.width + extra;
  const samples = new Float32Array(width * depth);
  samples.fill(NaN);
  for (let j = 0; j < depth; j++)
    samples.set(old.samples.slice(j * old.width, (j + 1) * old.width), j * width + extra);
  const touched = new Set<number>();
  for (const d of scene.draws) {
    if (d.pass !== 'land' || d.box[0] > old.x || d.box[3] < x || d.box[2] > 260) continue;
    for (let i = d.start; i < d.start + d.length; i++) {
      const k = mesh.indices[i] * 3;
      if (touched.has(k)) continue;
      touched.add(k);
      const east = mesh.xyz[k],
        south = mesh.xyz[k + 2];
      const col = (east - x) / pitch,
        row = (south - z) / pitch;
      if (col < 0 || col >= extra || row < 0 || row >= depth) continue;
      let h = mesh.xyz[k + 1];
      if (scene.year >= 1968) h = terrace(east, -south, h, 18.9);
      samples[row * width + col] = mesh.xyz[k + 1] = h;
      d.box[1] = Math.min(d.box[1], h);
      d.box[4] = Math.max(d.box[4], h);
    }
  }
  for (let j = 0; j < depth; j++) {
    const k = j * width;
    let right = extra;
    for (let i = extra - 1; i >= -1; i--) {
      if (i >= 0 && !Number.isFinite(samples[k + i])) continue;
      const a = samples[k + right],
        b = i < 0 ? a : samples[k + i];
      for (let q = i + 1; q < right; q++) samples[k + q] = a + ((b - a) * (right - q)) / (right - i);
      right = i;
    }
  }
  scene.heights = { x, z, pitch, width, depth, samples, peace: scene.year >= 1968 ? 'terrace' : 'garden' };
  scene.bounds = [westLimit, ...scene.bounds.slice(1)] as Scene['bounds'];
}

// Both YW01 and the calendar contain the same instanced lime and spruce
// prototypes. Their trunks and crowns share an instance range. Compact each
// range once, retaining every row outside the garden and all unrelated draws.
function plant(scene: Scene, mesh: Mesh, level: Support) {
  const stride = scene.year === 2026 ? 8 : 16;
  const trees = peaceTrees(scene.year);
  const old = mesh.instances;
  const grown = new Float32Array(old.length + stride * trees.length);
  grown.set(old);
  const groups = new Set(
    scene.draws.filter((d) => d.pass === 'grove' || d.pass === 'meadow').map((d) => d.offset)
  );
  const counts = new Map<number, number>();
  const trunks = new Map<number, Draw>();
  for (const d of scene.draws) {
    if (!groups.has(d.offset)) continue;
    if (d.pass === 'masonry') trunks.set(d.length, d);
    let count = counts.get(d.offset);
    if (count === undefined) {
      count = 0;
      for (let j = 0; j < d.count; j++) {
        const k = stride * (d.offset + j);
        if (inGarden(old[k], -old[k + 2])) continue;
        if (count !== j) grown.set(old.subarray(k, k + stride), stride * (d.offset + count));
        count++;
      }
      counts.set(d.offset, count);
    }
    d.count = count;
  }
  let offset = old.length / stride;
  for (const kind of ['spruce', 'tilia'] as const) {
    const spruce = kind === 'spruce';
    const trunk = trunks.get(spruce ? 4401 : 3162);
    const crown = scene.draws.find((d) => d.pass === 'grove' && d.offset === trunk?.offset);
    requireData(trunk && crown && crown.length === (spruce ? 6048 : 2304), 'деревья бульвара Мира');
    const start = offset;
    for (const t of trees) {
      if (t.kind !== kind) continue;
      const [x, y] = t.root,
        s = t.radius / (spruce ? 5.03 : 7.98);
      const row = [
        x,
        support(level, t.root),
        -y,
        t.yaw,
        s,
        t.height / (spruce ? 18.44 : 18.86),
        s,
        0.98 + 0.04 * Math.sin(t.yaw),
      ];
      if (stride === 16) row.push(1, 1, 1, 0, 1, 1, 1, 0);
      grown.set(row, stride * offset++);
      scene.barriers.push({ id: 110000 + offset, circle: [x, -y, t.height * 0.013] });
    }
    for (const d of [trunk, crown])
      scene.draws.push({ ...d, offset: start, count: offset - start, box: [487, 13, 52, 705, 43, 286] });
  }
  scene.draws = scene.draws.filter((d) => d.count);
  mesh.instances = grown;
}

// Calendar selection and baked mesh hashes are checked before this pass.
export function fitPeace(scene: Scene, mesh: Mesh) {
  const { year } = scene;
  if (year < firstView) return;
  extend(scene, mesh);
  if (year < 1965) return;
  const level: Support = (x, y) => groundLevel(scene.heights, x, -y);
  if (year >= 1968) {
    if (year === 2026) {
      // Single uninstanced 276-triangle landmark in the verified 2026 export.
      const old = scene.draws.filter(
        (d) =>
          d.pass === 'masonry' &&
          !d.offset &&
          d.length === 828 &&
          Math.abs((d.box[0] + d.box[3]) / 2 - 522.5) < 0.02 &&
          Math.abs((d.box[2] + d.box[5]) / 2 - 105.5) < 0.02
      );
      requireData(old.length === 1, 'исходный Вечный огонь');
      scene.draws = scene.draws.filter((d) => d !== old[0]);
    }
    scene.barriers = scene.barriers.filter((b) => !('circle' in b && inGarden(b.circle[0], -b.circle[1])));
    plant(scene, mesh, level);
  }
  const monument = eternal(year, level);
  requireData(monument, 'Вечный огонь');
  const pieces = [monument, ...peaceGround(year, level), ...peaceFurniture(year, level)];
  const patches = pieces.map((piece, i) => {
    for (const ring of piece.walls)
      scene.barriers.push({ id: 112000 + i, points: ring.toReversed().map(([x, y]) => [x, -y]) });
    return structurePatch(undefined, piece);
  });
  attach(scene, mesh, patches, new Map());
}

export function peaceOverlay(year: number) {
  const plan = peacePlan(year);
  if (!plan) return;
  return (ctx: CanvasRenderingContext2D, [west, north, pitch]: Scene['cover']) => {
    ctx.setTransform(1 / pitch, 0, 0, -1 / pitch, 0.5 - west / pitch, 0.5 - north / pitch);
    function trace(points: Point[]) {
      ctx.beginPath();
      for (const [x, y] of points) ctx.lineTo(x, y);
    }
    for (const [key, p] of plan.plots) {
      trace(p);
      ctx.fillStyle = key === 'lawn' ? '#5a8547' : '#aaa597';
      ctx.fill();
    }
    ctx.lineCap = 'round';
    for (const [, width, p] of plan.ways) {
      trace(p);
      ctx.lineWidth = width;
      ctx.strokeStyle = '#aaa597';
      ctx.stroke();
    }
  };
}
