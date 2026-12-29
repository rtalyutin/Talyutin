import assert from 'node:assert/strict';
import { MeshoptSimplifier as simplifier } from 'meshoptimizer';
import { replacements } from '../yaroslavl-walk/src/strelka/models.ts';
import { supplement } from '../yaroslavl-walk/src/strelka/supplements.ts';
import { lyceumGarden } from '../yaroslavl-walk/src/strelka/lyceum-garden.ts';
import { lyceum } from '../yaroslavl-walk/src/strelka/alignment.ts';
import { stride } from '../yaroslavl-walk/src/strelka/geometry.ts';
import { geometry } from '../yaroslavl-walk/src/strelka/yar.ts';

// The moving views share index lists, not a second set of coordinates or
// collision footprints. The vertex ordinal is the same in YAR1 and YW01.
function reduced(key, points, material) {
  const n = points.length / 3;
  assert(n > 0 && n <= 65535 && n % 3 === 0, key);
  const corners = simplifier.generatePositionRemap(points, 3);
  const lock = new Uint8Array(n);
  let top = -Infinity;
  for (let i = 2; i < points.length; i += 3) top = Math.max(top, points[i]);
  // The error metric alone can drop thin crosses several metres high.
  // Keep the summit of each silhouette. Weld colour seams only inside an
  // individual material so the pale masonry cannot inherit roof colours.
  const surfaces = new Map();
  for (let i = 0; i < n; i++) {
    const slot = corners[i] + material[i] * 65536;
    const j = surfaces.get(slot) ?? i;
    surfaces.set(slot, j);
    corners[i] = j;
    if (points[3 * i + 2] >= top - 0.1) lock[j] = 1;
  }
  const [indices] = simplifier.simplifyWithAttributes(
    corners,
    points,
    3,
    new Float32Array(0),
    0,
    [],
    lock,
    3 * Math.floor((n * 0.09) / 3),
    0.34,
    ['ErrorAbsolute', 'Sparse', 'RegularizeLight']
  );
  assert(indices.length && indices.length % 3 === 0 && indices.length <= n, key);
  assert(
    indices.some((i) => points[i * 3 + 2] === top),
    key + ' lost the highest point'
  );
  const bytes = Buffer.alloc(indices.length * 2);
  let previous = 0;
  for (const [i, index] of indices.entries()) {
    bytes.writeUInt16LE((index - previous) & 0xffff, i * 2);
    previous = index;
  }
  return bytes;
}

export async function districtDetails(district, churches, level) {
  await simplifier.ready;
  const chunks = [];
  district.levels = [];
  function add(key, positions, groups) {
    const data = reduced(key, positions, groups);
    district.levels.push([key, positions.length / 3, data.length / 2]);
    chunks.push(data);
  }
  function structure(key, { data }) {
    const positions = new Float32Array((data.length / stride) * 3);
    const groups = new Uint8Array(data.length / stride);
    for (let i = 0, j = 0; i < data.length; i += stride, j++) {
      positions[j * 3] = data[i];
      positions[j * 3 + 1] = data[i + 1];
      positions[j * 3 + 2] = data[i + 2];
      groups[j] = data[i + 9];
    }
    add(key, positions, groups);
  }
  for (const [key, build] of replacements) structure(key, build(level));
  structure('demidov-law/grounds', lyceumGarden(level, level(lyceum.east, lyceum.north)));
  for (const [index, { key, floor }] of district.skyline.entries()) {
    const body = churches[index];
    const { count, size, parts } = geometry(
      body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength)
    );
    const positions = new Float32Array(3 * count);
    const groups = new Uint8Array(count);
    let k = 0;
    for (const [group, { points }] of parts.entries()) {
      for (let i = 0; i < points.length; i++) {
        positions[k] = (points[i] * size[i % 3]) / 65535;
        groups[Math.floor(k / 3)] = group;
        k++;
      }
    }
    add(key, positions, groups);
    const extra = supplement(key, level, floor);
    if (extra) structure(key + '/grounds', extra);
  }
  return chunks;
}

// Group the four independently varying coverage channels for DEFLATE.
// Restore interleaved RGBA once at read time, before computing street masks.
export function planar(cover) {
  const planes = Buffer.alloc(cover.length);
  const n = cover.length / 4;
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) planes[n * k + i] = cover[4 * i + k];
  return planes;
}
