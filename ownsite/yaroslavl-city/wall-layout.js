import { constructions, phaseAt } from './wall-history.js';
import { wallModel } from './wall-models.js';

// GPU resources are shared. Visibility and row membership belong to one
// immutable frame, including when both sides use the same height field.
// Only the terrain-facing copy needs extra foundation below the bank.
// The Volga lip reaches 6.72 m under the watch roof and 2.31 m under the adjoining curtain.
function founded(form, kind) {
  if (!['watch', 'gate', 'stone-gate', 'stone-watch-gate', 'remnant', 'logs', 'frol-arch'].includes(kind))
    return form;
  const bottom = kind === 'watch' ? -7 : -2.8;
  const data = form.data.slice();
  for (let i = 2; i < data.length; i += 4) if (data[i] < -1.59) data[i] = bottom;
  return { ...form, data, bottom, radius: Math.max(form.radius, Math.hypot(4.5, 4.5, bottom)) };
}
export function wallLibrary() {
  const library = new Map();
  for (const kind of Object.keys(constructions)) {
    const study = wallModel(kind);
    library.set(kind, {
      key: 'wall/' + kind,
      wall: true,
      rows: [],
      study,
      form: founded(study, kind),
      coarse: founded(wallModel(kind, true), kind),
    });
  }
  return library;
}

export function bay(record, phase) {
  const { span, j, count, left, right } = record;
  const pitch = span.length / count;
  const start = j * pitch + (j === 0 ? left : 0);
  const end = (j + 1) * pitch - (j === count - 1 ? (phase?.clearance ?? right) : 0);
  const t = (start + end) / (2 * span.length);
  return { point: span.a.map((a, i) => a + (span.b[i] - a) * t), length: end - start, yaw: span.yaw };
}

export function fitWall(record, phase, level) {
  const segment = record.span ? bay(record, phase) : record;
  const { yaw } = segment;
  const [x, y] = phase.point ?? segment.point;
  let z = level(x, y),
    slope = 0,
    sx = phase.scale;
  if (record.span) {
    const half = segment.length / 2,
      dx = half * Math.cos(yaw),
      dy = half * Math.sin(yaw);
    const a = level(x - dx, y - dy),
      b = level(x + dx, y + dy);
    z = (a + b) * 0.5;
    slope = (b - a) / segment.length;
    sx = segment.length / 8;
  }
  return [x, y, z - 0.06, yaw, sx, phase.scale, phase.scale, slope, 1, 1, 1, phase.start, 1, 1, 1, phase.end];
}

export function placeWalls(history, library, positions, year, surface) {
  const rows = new Map(),
    models = new Map(),
    gates = new Set();
  for (const record of history.records.values()) {
    const { id } = record;
    const phase = phaseAt(record, year);
    if (!phase) {
      positions[id * 16 + 11] = positions[id * 16 + 15];
      continue;
    }
    const group = library.get(phase.kind);
    if (!rows.has(group.key)) rows.set(group.key, []);
    rows.get(group.key).push(id);
    models.set(id, group.form);
    if (phase.kind.endsWith('gate') || phase.kind.endsWith('-arch')) gates.add(id);
    positions.set(fitWall(record, phase, surface.level), id * 16);
  }
  return { rows, models, gates };
}

// Preserve the deck levels of historic bridges. Move buildings on the
// reshaped bank by their change in ground level, retaining foundation depth.
export function alignBank(positions, place, year, surface) {
  if (!surface.bankBase) return;
  for (let id = 1; id * 16 < positions.length; id++) {
    const off = id * 16,
      x = positions[off],
      y = positions[off + 1];
    if (year < positions[off + 11] || year >= positions[off + 15]) continue;
    if (year < 1218 ? x < 575 || x > 720 || y < -365 || y > -140 : x < -395 || x > 250 || y < -345 || y > 900)
      continue;
    const row = place(id);
    if (row[6] === 'defence' || row[6] === 'cloister' || row[6] === 'navigation') continue;
    const key = row[0];
    if (key === 'semyon-1659' || key === 'semyon-1711') {
      // The local passage axis is X. The export placed it across the bridge.
      positions[off + 3] -= Math.PI / 2;
      continue;
    }
    if (key.endsWith('-bridge') || key === 'vlas-turn') continue;
    const h = surface.level(x, y);
    if ((year >= 1658 && year < 1795 && /^vlas-\d+$/.test(key)) || key === 'uglich-gate') {
      positions[off + 2] = h - 0.19;
    } else positions[off + 2] += h - surface.bankBase.level(x, y);
  }
}
