// Runs in the Playwright-only atlas bundle at the CPU/GPU boundary.
// Pack positions as float32 for transfer without rounding to printed metres.
import { attachments } from '../yaroslavl-walk/src/strelka/anchors.ts';

function positionsEN(data, [x, y, z, angle, sx, sy, sz, tilt]) {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const points = new Float32Array((data.length / 4) * 3);
  for (let i = 0, k = 0; i < data.length; i += 4) {
    const u = data[i] * sx,
      v = data[i + 1] * sy;
    points[k++] = x + u * c - v * s;
    points[k++] = y + u * s + v * c;
    points[k++] = z + data[i + 2] * sz + tilt * u;
  }
  return new Uint8Array(points.buffer).toBase64();
}

export function inspectAtlas(world, year, placement, surface, catalogue, place, align) {
  // Simulate a missing local anchor in a private copy, then let the actual
  // epoch proceed unchanged. Even test code must not share a writable pose.
  const sites = { ...catalogue.sites };
  delete sites['usp-19'];
  const incomplete = { ...surface };
  const kept = align(world, year, placement.slice(), incomplete, sites, place);
  const summer = align(world, year, placement, surface, catalogue.sites, place);
  const rows = attachments.map((key) => {
    const row = catalogue.sites[key]?.row ?? world.summerRows.get(key);
    const p = Array.from(placement.subarray(16 * row, 16 * row + 16));
    const form = summer.get(key);
    if (!form || place(row)[0] !== key || p[11] > year || p[15] <= year)
      throw Error('Missing 1911 instance ' + key);
    const segments = [];
    function add(shape) {
      if (!shape.distant) throw Error('Missing moving geometry ' + key);
      segments.push([positionsEN(shape.data, p), positionsEN(shape.distant, p)]);
    }
    if (form.complete || surface.churches.has(key)) add(form);
    if (form.addition) add(form.addition);
    return {
      key,
      row,
      pose: p.slice(0, 8),
      segments,
      height: (form.top - form.bottom) * p[6],
      walls: [...(form.walls ?? []), ...(form.addition?.walls ?? [])],
    };
  });
  globalThis.atlasDraft = {
    rows,
    survey: catalogue.survey,
    missing: [...(incomplete.issues?.missing ?? [])],
    kept: [...kept.keys()],
  };
  return summer;
}
