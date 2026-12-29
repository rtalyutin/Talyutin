import { bareBank } from './strelka/channel.ts';
import { groundLevel } from './ground.ts';
import type { Draw, Heights, Rect, Scene } from './contract.ts';
import { area, region } from './strelka/relief.ts';
import type { Patch } from './mesh-patch.ts';

export const reach: Rect = [area.west, -area.north, area.east, -area.south];
const { west, south, width, height, pitch } = region;
const north = south + (height - 1) * pitch;
// Convert EN to east/south once. The cell diagonal changes handedness.
export function bankGrid(values: Float32Array): Heights {
  if (values.length !== width * height) throw new Error('Неполное покрытие Стрелки.');
  const samples = new Float32Array(values.length);
  for (let j = 0; j < height; j++)
    samples.set(values.subarray(j * width, (j + 1) * width), (height - 1 - j) * width);
  return { x: west, z: -north, width, depth: height, pitch, samples, district: true };
}
function nodes(first: number, n: number, from: number, to: number) {
  const indices = [];
  for (let k = 0; k < n; k++) {
    const p = first + k * pitch;
    if (k === n - 1 || k % 4 === 0 || (p >= from - 21 && p <= to + 21)) indices.push(k);
  }
  return indices;
}

// Compact each planting once, including trees with several meshes sharing
// a run. The two formats identify trunks differently in the opaque pass.
export function fitGrove<T extends Draw & { actor?: number }>(
  draws: T[],
  instances: Float32Array,
  grid: Heights,
  isTrunk: (draw: T) => boolean,
  old?: Heights
) {
  const blocks = new Map<number, { count: number; min: number; max: number }>();
  return draws.filter((d) => {
    const planted = d.pass === 'grove' || d.pass === 'meadow' || (d.pass === 'masonry' && isTrunk(d));
    if (d.actor !== undefined || !planted) return true;
    let block = blocks.get(d.offset);
    if (!block) {
      block = { count: 0, min: 0, max: 0 };
      blocks.set(d.offset, block);
      for (let i = d.offset; i < d.offset + d.count; i++) {
        const k = i * 8,
          x = instances[k],
          z = instances[k + 2];
        if (x >= 92 && x <= 1736 && z >= -467 && z <= 1274) {
          const floor = groundLevel(grid, x, z);
          if (floor !== null) {
            if (bareBank(x, -z, floor)) continue;
            const source = old && groundLevel(old, x, z);
            const delta = instances[k + 1] - (source ?? floor);
            const shift = floor + Math.min(0.48, Math.max(-0.25, delta)) - instances[k + 1];
            instances[k + 1] += shift;
            block.min = Math.min(block.min, shift);
            block.max = Math.max(block.max, shift);
          }
        }
        const target = 8 * (d.offset + block.count++);
        if (target !== k) instances.copyWithin(target, k, k + 8);
      }
    }
    d.count = block.count;
    d.box[1] += block.min;
    d.box[4] += block.max;
    return block.count > 0;
  });
}

// Each fan retains every edge vertex. Adjacent tiles can change detail
// independently. Cells intersecting the waterline keep their exact two
// triangles, as do slopes whose height cannot be approximated closely.
function terrainLevels(
  draws: Draw[],
  xyz: Float32Array,
  indices: Uint32Array,
  stride: number,
  tiles: number[],
  cursor: number,
  end: number
) {
  const result: number[] = [];
  const h = (v: number) => xyz[3 * v + 1];
  function patch(nw: number, size: number) {
    const sw = nw + stride * size,
      ne = nw + size;
    const north = h(nw),
      south = h(sw + size),
      east = h(ne),
      west = h(sw);
    let min = Infinity,
      max = -Infinity,
      delta = 0;
    const dx = size / (xyz[ne * 3] - xyz[nw * 3]),
      dz = size / (xyz[sw * 3 + 2] - xyz[nw * 3 + 2]);
    for (let j = 0; j <= size; j++)
      for (let i = 0; i <= size; i++) {
        const v = h(nw + i + stride * j);
        min = Math.min(min, v);
        max = Math.max(max, v);
        const a = dx * (xyz[(nw + i) * 3] - xyz[nw * 3]),
          b = dz * (xyz[(nw + stride * j) * 3 + 2] - xyz[nw * 3 + 2]);
        const estimate =
          (a + b <= size
            ? north * (size - a - b) + east * a + west * b
            : south * (a + b - size) + west * (size - a) + east * (size - b)) / size;
        delta = Math.max(delta, Math.abs(v - estimate));
      }
    if (max < -0.032) return;
    if (min > 0 && delta < 0.23) {
      const centre = nw + (size / 2) * (stride + 1);
      for (let i = 0; i < size; i++) {
        const a = nw + stride * i,
          b = sw + i,
          c = sw + size - stride * i,
          d = ne - i;
        result.push(centre, a, a + stride, centre, b, b + 1, centre, c, c - stride, centre, d, d - 1);
      }
    } else if (size > 4) {
      const half = size / 2;
      patch(nw, half);
      patch(nw + half, half);
      patch(nw + stride * half, half);
      patch(nw + stride * half + half, half);
    } else {
      for (let b = 0; b < size; b++)
        for (let a = 0; a < size; a++) {
          const v = nw + a + b * stride;
          if (Math.max(h(v), h(v + 1), h(v + stride), h(v + stride + 1)) >= -0.032)
            result.push(v, v + stride, v + 1, v + 1, v + stride, v + stride + 1);
        }
    }
  }
  for (const [i, d] of draws.entries()) {
    const first = tiles[i];
    if (first < 0) continue;
    result.length = 0;
    patch(first, 16);
    // Coarse indices reuse the unused capacity from fully submerged cells.
    // Keep the original range when no slots or too few triangles are saved.
    if (!result.length || result.length >= d.length * 0.94 || cursor + result.length > end) continue;
    indices.set(result, cursor);
    d.distant = { start: cursor, length: result.length, beyond: 76 };
    cursor += result.length;
  }
}

// Share all edge vertices across the 56 m tiles. Preserve full resolution
// inside the walking limits and decimate only beyond the guard ring.
export function banks(scene: Scene, instances: Float32Array, values: Float32Array): Patch {
  const grid = bankGrid(values);
  const old = scene.heights;
  scene.heights = grid;
  scene.bounds = [...reach];
  scene.lightRect = [
    area.west - 44,
    -area.north - 44,
    area.east - area.west + 88,
    area.north - area.south + 88,
  ];
  scene.draws = scene.draws.filter((d) => d.pass !== 'land');
  const xs = nodes(west, width, area.west, area.east),
    zs = nodes(-north, height, -area.north, -area.south);
  const n = xs.length;
  const h = grid.samples;
  // In the base mesh trunks and crowns reference the same instance range.
  const trees = new Set(scene.draws.filter((d) => d.pass === 'grove').map((d) => d.offset));
  scene.draws = fitGrove(scene.draws, instances, grid, (d) => trees.has(d.offset), old);
  scene.barriers = scene.barriers.filter((shape) => {
    if (!('circle' in shape)) return true;
    const [x, z] = shape.circle;
    return !bareBank(x, -z, groundLevel(grid, x, z) ?? 0);
  });
  const patch: Patch = {
    vertices: n * zs.length,
    indices: (n - 1) * (zs.length - 1) * 6,
    write({ xyz, paint, normals, indices }, start, first) {
      for (let j = 0; j < zs.length; j++)
        for (let i = 0; i < n; i++) {
          const a = xs[i],
            b = zs[j],
            k = a + b * width,
            v = start + i + j * n;
          xyz[3 * v] = west + a * pitch;
          xyz[3 * v + 1] = h[k];
          xyz[3 * v + 2] = -north + b * pitch;
          const dx = h[k - Number(a > 0)] - h[k + Number(a < width - 1)];
          const dz = h[k - (b ? width : 0)] - h[k + (b < height - 1 ? width : 0)];
          const scale = 127 / Math.hypot(dx, 2 * pitch, dz);
          normals[4 * v] = Math.round(dx * scale);
          normals[4 * v + 1] = Math.round(2 * pitch * scale);
          normals[4 * v + 2] = Math.round(dz * scale);
          paint.fill(255, 4 * v, 4 * v + 4);
        }
      const draws: Draw[] = [];
      const tiles: number[] = [];
      let cursor = first;
      for (let j = 0; j < zs.length - 1; j += 16)
        for (let i = 0; i < n - 1; i += 16) {
          const x1 = Math.min(i + 16, n - 1),
            z1 = Math.min(j + 16, zs.length - 1);
          let low = Infinity,
            high = -Infinity;
          const offset = cursor;
          for (let b = j; b < z1; b++)
            for (let a = i; a < x1; a++) {
              const v = start + a + b * n;
              const nw = xyz[3 * v + 1],
                sw = xyz[3 * (v + n) + 1],
                ne = xyz[3 * (v + 1) + 1],
                se = xyz[3 * (v + n + 1) + 1];
              const max = Math.max(nw, ne, sw, se);
              if (max < -0.032) continue;
              high = Math.max(high, max);
              low = Math.min(low, nw, ne, sw, se);
              indices[cursor++] = v;
              indices[cursor++] = v + n;
              indices[cursor++] = v + 1;
              indices[cursor++] = v + 1;
              indices[cursor++] = v + n;
              indices[cursor++] = v + n + 1;
            }
          if (cursor === offset) continue;
          tiles.push(x1 - i === 16 && z1 - j === 16 ? start + i + j * n : -1);
          draws.push({
            pass: 'land',
            start: offset,
            length: cursor - offset,
            count: 1,
            offset: 0,
            box: [
              west + xs[i] * pitch,
              low,
              -north + zs[j] * pitch,
              west + xs[x1] * pitch,
              high,
              -north + zs[z1] * pitch,
            ],
          });
        }
      terrainLevels(draws, xyz, indices, n, tiles, cursor, first + patch.indices);
      return draws;
    },
  };
  return patch;
}
