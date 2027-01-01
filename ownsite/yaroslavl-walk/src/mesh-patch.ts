import type { Box, Draw, Mesh, Scene } from './contract.ts';
import { stride, surface } from './strelka/geometry.ts';
import { walkGlaze } from './bukharin/glaze.ts';
import type { Profiles } from './strelka/motion.ts';
import type { Structure } from './strelka/structures.ts';

import { skyline, type Landmark } from './strelka/skyline.ts';
import { geometry } from './strelka/yar.ts';

// Capacity and address calculations are confined to the YW01 adapter. Do
// not reallocate the city buffers for each object or copy them once per tile.
export interface Patch {
  key?: string;
  vertices: number;
  indices: number;
  write(mesh: Mesh, start: number, first: number): Draw[];
}
export function attach(scene: Scene, mesh: Mesh, patches: Patch[], profiles: Profiles) {
  if (!patches.length) return;
  let start = mesh.xyz.length / 3,
    first = mesh.indices.length;
  const n = patches.reduce((sum, p) => sum + p.vertices, start);
  const end = patches.reduce((sum, p) => sum + p.indices, first);
  const alternate = patches.reduce(
    (sum, p) => sum + (p.key ? (profiles.get(p.key)?.indices.length ?? 0) : 0),
    end
  );
  const xyz = new Float32Array(3 * n),
    normals = new Int8Array(4 * n),
    paint = new Uint8Array(4 * n),
    uv = new Uint16Array(2 * n),
    indices = new Uint32Array(alternate);
  xyz.set(mesh.xyz);
  normals.set(mesh.normals);
  paint.set(mesh.paint);
  uv.set(mesh.uv);
  indices.set(mesh.indices);
  Object.assign(mesh, { xyz, normals, paint, uv, indices });
  let cursor = end;
  for (const patch of patches) {
    const draws = patch.write(mesh, start, first);
    if (patch.key) {
      const shape = profiles.get(patch.key);
      if (!shape || shape.count !== patch.vertices || draws.length !== 1)
        throw new Error('Выпуски детализации не совпадают для ' + patch.key);
      draws[0].distant = {
        start: cursor,
        length: shape.indices.length,
        beyond: 54,
        key: patch.key,
        sections: shape.sections,
      };
      for (let i = 0; i < shape.indices.length; i++) indices[cursor++] = start + shape.indices[i];
    }
    scene.draws.push(...draws);
    start += patch.vertices;
    first += patch.indices;
  }
}

export function structurePatch(
  key: string | undefined,
  { centre, angle, floor, data }: Pick<Structure, 'centre' | 'angle' | 'floor' | 'data'>
): Patch {
  const count = data.length / stride;
  return {
    key,
    vertices: count,
    indices: count,
    write({ xyz, normals, paint, indices }, start, first) {
      const box: Box = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
      const c = Math.cos(angle),
        s = Math.sin(angle);
      for (let i = 0; i < count; i++) {
        const v = start + i,
          k = i * stride;
        const x = centre[0] + c * data[k] - s * data[k + 1],
          y = centre[1] + s * data[k] + c * data[k + 1];
        const dx = c * data[k + 3] - s * data[k + 4],
          dy = s * data[k + 3] + c * data[k + 4];
        xyz[v * 3] = x;
        xyz[v * 3 + 1] = floor + data[k + 2];
        xyz[v * 3 + 2] = -y;
        normals[v * 4] = Math.round(127 * dx);
        normals[v * 4 + 1] = Math.round(127 * data[k + 5]);
        normals[v * 4 + 2] = Math.round(-127 * dy);
        const kind = data[k + 9];
        normals[v * 4 + 3] =
          kind === surface.iron
            ? 4
            : kind === surface.sheet
              ? 5
              : kind === surface.wood
                ? 7
                : kind === surface.glass
                  ? 6
                  : kind === surface.glaze
                    ? walkGlaze
                    : kind === surface.flame
                      ? 19
                      : 1;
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

// Convert YAR1 directly to the shared YW01 buffer, including face normals.
// Avoid staging a second 10-float array for each of the seven detailed groups.
export function skylinePatch({ centre, angle, floor, key, data }: Landmark): Patch {
  return surveyPatch({ centre, angle, floor }, geometry(data), undefined, key);
}

export function surveyPatch(
  {
    centre,
    angle,
    floor,
    scale = [1, 1, 1],
  }: Pick<Landmark, 'centre' | 'angle' | 'floor'> & { scale?: number[] },
  { origin, size, parts, count }: ReturnType<typeof geometry>,
  paints?: Record<number, number>,
  key?: Landmark['key']
): Patch {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const kx = size[0] / 65535,
    ky = size[1] / 65535,
    kz = ((key && skyline[key]) ?? size[2]) / 65535;
  return {
    key,
    vertices: count,
    indices: count,
    write({ xyz, normals, paint, indices }, start, first) {
      const box: Box = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
      let v = start;
      for (const { points, rgbm } of parts) {
        for (let i = 0; i < points.length; i += 9) {
          const j = v * 3;
          for (let d = i; d < i + 9; d += 3) {
            const a = (origin[0] + points[d] * kx) * scale[0],
              b = (origin[1] + points[d + 1] * ky) * scale[1];
            const k = v * 3;
            xyz[k] = centre[0] + a * c - b * s;
            xyz[k + 1] = floor + ((key ? 0 : origin[2]) + points[d + 2] * kz) * scale[2];
            xyz[k + 2] = -centre[1] - a * s - b * c;
            for (let axis = 0; axis < 3; axis++) {
              paint[v * 4 + axis] = (rgbm >>> (axis * 8)) & 255;
              box[axis] = Math.min(box[axis], xyz[k + axis]);
              box[axis + 3] = Math.max(box[axis + 3], xyz[k + axis]);
            }
            paint[v * 4 + 3] = 159;
            indices[first + v - start] = v;
            v++;
          }
          const x = xyz[j + 3] - xyz[j],
            y = xyz[j + 4] - xyz[j + 1],
            z = xyz[j + 5] - xyz[j + 2],
            a = xyz[j + 6] - xyz[j],
            b = xyz[j + 7] - xyz[j + 1],
            h = xyz[j + 8] - xyz[j + 2];
          const nx = y * h - z * b,
            ny = z * a - x * h,
            nz = x * b - y * a;
          const gain = 127 / (Math.hypot(nx, ny, nz) || 1);
          for (let i = v - 3; i < v; i++) {
            normals[i * 4] = Math.round(nx * gain);
            normals[i * 4 + 1] = Math.round(ny * gain);
            normals[i * 4 + 2] = Math.round(nz * gain);
            normals[i * 4 + 3] = paints?.[rgbm] ?? (rgbm >>> 24 > 0 ? 4 : 1);
          }
        }
      }
      return [{ pass: 'masonry', start: first, length: count, box, offset: 0, count: 1 }];
    },
  };
}
