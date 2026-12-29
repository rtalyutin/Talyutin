import type { Box, Draw, Mesh, Scene } from './contract.ts';
import { stride, surface } from './strelka/geometry.ts';
import { project, type Structure } from './strelka/structures.ts';

// Capacity and address calculations are confined to the YW01 adapter. Do
// not reallocate the city buffers for each object or copy them once per tile.
export interface Patch {
  vertices: number;
  indices: number;
  write(mesh: Mesh, start: number, first: number): Draw[];
}
export function attach(scene: Scene, mesh: Mesh, patches: Patch[]) {
  if (!patches.length) return;
  let start = mesh.xyz.length / 3,
    first = mesh.indices.length;
  const n = patches.reduce((sum, p) => sum + p.vertices, start);
  const end = patches.reduce((sum, p) => sum + p.indices, first);
  const xyz = new Float32Array(3 * n),
    normals = new Int8Array(4 * n),
    paint = new Uint8Array(4 * n),
    uv = new Uint16Array(2 * n),
    indices = new Uint32Array(end);
  xyz.set(mesh.xyz);
  normals.set(mesh.normals);
  paint.set(mesh.paint);
  uv.set(mesh.uv);
  indices.set(mesh.indices);
  Object.assign(mesh, { xyz, normals, paint, uv, indices });
  for (const patch of patches) {
    scene.draws.push(...patch.write(mesh, start, first));
    start += patch.vertices;
    first += patch.indices;
  }
}

export function structurePatch({ centre, angle, floor, data }: Structure): Patch {
  const count = data.length / stride;
  return {
    vertices: count,
    indices: count,
    write({ xyz, normals, paint, indices }, start, first) {
      const box: Box = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
      const position = project(centre, angle),
        direction = project([0, 0], angle);
      for (let i = 0; i < count; i++) {
        const v = start + i,
          k = i * stride;
        const [x, y] = position(data[k], data[k + 1]);
        const [dx, dy] = direction(data[k + 3], data[k + 4]);
        xyz[v * 3] = x;
        xyz[v * 3 + 1] = floor + data[k + 2];
        xyz[v * 3 + 2] = -y;
        normals[v * 4] = Math.round(127 * dx);
        normals[v * 4 + 1] = Math.round(127 * data[k + 5]);
        normals[v * 4 + 2] = Math.round(-127 * dy);
        const kind = data[k + 9];
        normals[v * 4 + 3] =
          kind === surface.iron ? 4 : kind === surface.wood ? 7 : kind === surface.glass ? 6 : 1;
        for (let j = 0; j < 3; j++) {
          paint[v * 4 + j] = Math.min(255, Math.round(255 * data[k + 6 + j]));
          box[j] = Math.min(box[j], xyz[v * 3 + j]);
          box[j + 3] = Math.max(box[j + 3], xyz[v * 3 + j]);
        }
        paint[v * 4 + 3] = 151;
        indices[first + i] = v;
      }
      return [{ pass: 'masonry', start: first, length: count, box, offset: 0, count: 1 }];
    },
  };
}
