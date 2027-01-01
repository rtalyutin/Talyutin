import { type Layout } from './layers.ts';
import { groundLevel } from './ground.ts';
import { requireData } from './contract.ts';
import { structurePatch } from './mesh-patch.ts';
import { capeHouses, capeScenery } from './strelka/cape-scenery.ts';
import type { Point } from './strelka/plan.ts';
import { capePhase, capePlan, type Cape, palette } from './strelka/cape.ts';
import { distance } from './strelka/field.ts';
import { support } from './strelka/alignment.ts';

// The source plan and tiles have already passed selection and hash checks.
// Change this visit's instance list only. The next date can reuse the same bytes.
export function prepareCape(year: number, plan: Layout) {
  if (!capePhase(year) || year === 1911) return;
  const level = (x: number, y: number) => groundLevel(plan.heights, x, -y);
  const cape = capePlan(year);
  const patches = [];
  const replaced = new Set<number>();
  const items = capeScenery(year, level);
  for (const house of capeHouses(year, level)) {
    const row = plan.active.find((p) => p.key === house.key);
    requireData(
      row && Math.hypot(row.transform[0] - house.source[0], row.transform[2] + house.source[1]) < 0.02,
      house.key
    );
    replaced.add(row.id);
    items.push(house);
  }
  // Apply the same path clearance to anonymous scatter as in the atlas.
  if (cape)
    for (const {
      id,
      key,
      transform: [x, , z],
    } of plan.active) {
      if (x < 628 || x > 840 || z < 215 || z > 400 || !key.endsWith('-near')) continue;
      if (cape.ways.some(([, width, points]) => distance(points, x, -z) < width / 2 + 0.21)) replaced.add(id);
    }
  plan.active = plan.active.filter((p) => !replaced.has(p.id));
  plan.barriers = plan.barriers.filter((p) => !replaced.has(p.id));
  for (const [i, piece] of items.entries()) {
    patches.push(structurePatch(undefined, piece));
    for (const ring of piece.walls)
      plan.barriers.push({ id: 100000 + i, points: ring.toReversed().map(([x, y]) => [x, -y]) });
  }
  for (const [
    i,
    {
      kind,
      root: [x, y],
      height,
      radius,
      yaw,
    },
  ] of (cape?.plants ?? []).entries()) {
    const tree = kind === 'tilia';
    // Extents of the two instanced prototypes in cal-leaves, metres.
    const horizontal = radius / (tree ? 7.98 : 2.81),
      vertical = height / (tree ? 18.86 : 4.38);
    const tone = 0.95 + 0.08 * Math.sin(i * 17);
    plan.active.push({
      key: kind + '-near',
      id: 0,
      transform: [
        x,
        support(level, [x, y]),
        -y,
        yaw,
        horizontal,
        vertical,
        horizontal,
        tone,
        0.92,
        1,
        0.84,
        0,
        1,
        1,
        1,
        0,
      ],
    });
    if (tree) plan.barriers.push({ id: 101000 + i, circle: [x, -y, 0.074] });
  }
  return { cape, patches, overlay: cape && paintCape(cape) };
}

function paintCape(cape: Cape) {
  return (ctx: CanvasRenderingContext2D, [west, north, pitch]: Layout['cover']) => {
    // Stamp the upper terrace in the same coordinates used by the grass
    // scatter and the shader. The old riverbed and lower spit stay intact.
    ctx.setTransform(1 / pitch, 0, 0, -1 / pitch, 0.5 - west / pitch, 0.5 - north / pitch);
    ctx.lineJoin = ctx.lineCap = 'round';
    function trace(points: Point[]) {
      ctx.beginPath();
      for (const [x, y] of points) ctx.lineTo(x, y);
    }
    for (const [material, points] of cape.plots) {
      trace(points);
      ctx.fillStyle = 'rgb(' + palette[material].join(',') + ')';
      ctx.fill();
    }
    for (const [material, width, points] of cape.ways) {
      trace(points);
      ctx.lineWidth = width;
      ctx.strokeStyle = 'rgb(' + palette[material].join(',') + ')';
      ctx.stroke();
    }
  };
}
