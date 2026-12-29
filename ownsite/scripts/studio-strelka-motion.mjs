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
function reduced(key, points, material, rails = false) {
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
  // Quadrics alone can erase long thin parts of the quay. Keep the
  // horizontal rods of each bay and the full-width wooden risers.
  if (rails) {
    for (let i = 0; i < n; i += 3) {
      const k = i * 3;
      const reach = (d) => Math.hypot(points[k + d] - points[k], points[k + d + 1] - points[k + 1]);
      if (Math.max(reach(3), reach(6)) > 1) for (let j = i; j < i + 3; j++) lock[corners[j]] = 1;
    }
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
  return indices;
}

function deltas(indices) {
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
  function add(key, positions, groups, layout) {
    const n = positions.length / 3;
    if (!layout?.sections) {
      const data = reduced(key, positions, groups);
      district.levels.push([key, n, data.length]);
      chunks.push(deltas(data));
      return;
    }
    const {
      centre: [east, north],
      angle,
      sections,
    } = layout;
    assert.equal(angle, 0);
    assert.equal(key, 'volga-rail');
    const indices = [],
      intervals = [];
    let start = 0;
    for (const end of sections) {
      assert(end > start && end <= n && end % 3 === 0);
      const points = positions.subarray(3 * start, 3 * end);
      const batch = reduced(key, points, groups.subarray(start, end), true);
      for (const index of batch) indices.push(index + start);
      let w = Infinity,
        s = Infinity,
        e = -Infinity,
        t = -Infinity;
      for (let i = 0; i < points.length; i += 3) {
        w = Math.min(w, east + points[i]);
        e = Math.max(e, east + points[i]);
        s = Math.min(s, north + points[i + 1]);
        t = Math.max(t, north + points[i + 1]);
      }
      intervals.push([end - start, batch.length, Math.floor(w), Math.floor(s), Math.ceil(e), Math.ceil(t)]);
      start = end;
    }
    assert.equal(start, n);
    district.levels.push([key, n, indices.length, intervals]);
    chunks.push(deltas(indices));
  }
  function structure(key, layout) {
    const { data } = layout;
    const positions = new Float32Array((data.length / stride) * 3);
    const groups = new Uint8Array(data.length / stride);
    for (let i = 0, j = 0; i < data.length; i += stride, j++) {
      positions[j * 3] = data[i];
      positions[j * 3 + 1] = data[i + 1];
      positions[j * 3 + 2] = data[i + 2];
      groups[j] = data[i + 9];
    }
    add(key, positions, groups, layout);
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
