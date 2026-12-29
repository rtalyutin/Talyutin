import type { Mesh, Occluder, Scene, Vec3 } from './contract.ts';
import { distance } from './strelka/field.ts';

// The footprint locates the building, but it does not prove that a wall is
// solid. Only accept two complete triangles of the stationary YW01 masonry.
// A different tessellation or a real opening simply loses the optimisation.
export function squareWalls(scene: Scene, { instances, indices, xyz, normals }: Mesh): Occluder[] {
  const walls: Occluder[] = [];
  if (![0, 0, 0, 0, 1, 1, 1].every((v, i) => instances[i] === v)) return walls;
  const rings = scene.barriers.flatMap((b) =>
    'points' in b && (b.id === scene.place?.landmark?.id || b.id === scene.place?.belfry?.id)
      ? [b.points]
      : []
  );
  for (const draw of scene.draws) {
    // Only the static shell uses back-face culling and instance zero.
    // Ultra gardens can replace non-zero instances only.
    if (draw.cull !== 'back') continue;
    const [x0, y0, z0, x1, y1, z1] = draw.box;
    if (
      y1 - y0 < 8 ||
      Math.hypot(x1 - x0, z1 - z0) < 12 ||
      !rings.some((ring) => distance(ring, (x0 + x1) / 2, (z0 + z1) / 2, true) > 0)
    )
      continue;
    for (let i = draw.start; i + 6 <= draw.start + draw.length; i += 3) {
      // CCW: upper-left, lower-right, lower-left, then the opposite
      // diagonal and upper-right. The two triangles use separate vertices.
      const a = 3 * indices[i],
        b = 3 * indices[i + 1];
      const x = xyz[a],
        z = xyz[a + 2],
        top = xyz[a + 1];
      const u = xyz[b],
        v = xyz[b + 2],
        bottom = xyz[b + 1];
      if (top - bottom < 8) continue;
      const length = Math.hypot(u - x, v - z);
      if (length < 12) continue;
      const matches = (j: number, east: number, up: number, south: number) => {
        const k = indices[i + j];
        return (
          normals[4 * k + 3] === 1 && xyz[3 * k] === east && xyz[3 * k + 1] === up && xyz[3 * k + 2] === south
        );
      };
      if (
        !matches(0, x, top, z) ||
        !matches(1, u, bottom, v) ||
        !matches(2, x, bottom, z) ||
        !matches(3, u, bottom, v) ||
        !matches(4, x, top, z) ||
        !matches(5, u, top, v)
      )
        continue;
      // Leave a margin at silhouettes for subpixel rasterisation.
      const inset = 0.1,
        dx = ((u - x) * inset) / length,
        dz = ((v - z) * inset) / length;
      walls.push([x + dx, z + dz, u - dx, v - dz, bottom + inset, top - inset]);
    }
  }
  return walls;
}

// The existing inside sections of the lyceum work from either side. A
// single CCW face only writes depth when its outward normal points at us.
export function facingWalls(eye: Vec3, sections: Occluder[], walls: Occluder[]) {
  if (!walls.length) return sections;
  return sections.concat(walls.filter(([x, z, u, v]) => (eye[0] - x) * (v - z) > (eye[2] - z) * (u - x)));
}
