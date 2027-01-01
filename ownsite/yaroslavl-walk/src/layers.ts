import { checked, json } from './binary.ts';
import {
  type Box,
  type CalendarEntry,
  type Draw,
  type LayerFile,
  type Manifest,
  type Mesh,
  object,
  type Rect,
  readMesh,
  readScene,
  requireData,
  type Scene,
  validBarrier,
  validDraw,
  validGrid,
  vector,
  type Year,
} from './contract.ts';
import { groundLevel } from './ground.ts';
import { belfry, belfryHeight, belfrySource } from './strelka/alignment.ts';
import { belfryFloor, belfryKey, datedBelfry } from './strelka/belfry.ts';
import { distance } from './strelka/field.ts';

const identity = [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0];
const stride = identity.length;
const model = /^[a-z0-9_-]{1,60}$/;
export const lightRect: Rect = [586, 16, 400, 512];

interface Placement {
  id: number;
  key: string;
  transform: number[];
}
export type Layout = Pick<Scene, 'heights' | 'bounds' | 'cover' | 'sun' | 'barriers'> & {
  active: Placement[];
};

/** End dates are exclusive. A ship only exists if the atlas gives it a position that year. */
export async function layout(value: unknown, year: Year, item: CalendarEntry, bounds: Rect): Promise<Layout> {
  requireData(
    object(value) &&
      value.era === item.terrain &&
      vector(value.bounds, 4) &&
      value.bounds.every((v, i) => v === bounds[i]) &&
      validGrid(value.heights, bounds) &&
      vector(value.sun, 3) &&
      Math.abs(Math.hypot(...value.sun) - 1) < 1e-5 &&
      vector(value.texture, 5) &&
      value.texture[2] > 0 &&
      value.texture[3] === 800 &&
      value.texture[4] === 640 &&
      Array.isArray(value.entries) &&
      value.entries.length <= 10000 &&
      Array.isArray(value.barriers) &&
      value.barriers.length <= 10000 &&
      value.barriers.every(validBarrier),
    'план местности'
  );
  const active: Placement[] = [];
  const selected = new Set<number>();
  const growth = value.growth;
  requireData(growth === undefined || object(growth), 'посадки');
  const planted = growth && Object.hasOwn(growth, year) ? growth[year] : {};
  requireData(object(planted), 'посадки этого года');
  const scales = new Map<number, number>();
  for (const [id, factor] of Object.entries(planted)) {
    requireData(
      /^[1-9]\d{0,8}$/.test(id) && typeof factor === 'number' && factor >= 0.45 && factor < 1,
      'размер посадки'
    );
    scales.set(Number(id), factor);
  }
  let last = 0;
  for (const row of value.entries) {
    requireData(Array.isArray(row) && row.length === 6, 'размещение');
    const [id, key, from, until, pose, motion] = row;
    requireData(
      Number.isInteger(id) &&
        id > last &&
        id <= 0xffffffff &&
        typeof key === 'string' &&
        model.test(key) &&
        Number.isInteger(from) &&
        Number.isInteger(until) &&
        from < until &&
        vector(pose, stride) &&
        pose.slice(4, 8).every((v) => v > 0) &&
        (motion === null || object(motion)),
      'объект календаря'
    );
    last = id;
    if (year < from || year >= until) continue;
    if (motion !== null) {
      requireData(!scales.has(id), 'посадка не может перемещаться');
      if (!Object.hasOwn(motion, year)) continue;
      const at = motion[year];
      requireData(vector(at, 2), 'положение на реке');
      const copy = pose.slice();
      copy[0] = at[0];
      copy[2] = at[1];
      active.push({ id, key, transform: copy });
    } else if (scales.has(id)) {
      requireData(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(key), 'вид посадки');
      const copy = pose.slice();
      const scale = scales.get(id) ?? 1;
      for (let k = 4; k <= 6; k++) copy[k] *= scale;
      active.push({ id, key, transform: copy });
    } else active.push({ id, key, transform: pose });
    selected.add(id);
  }
  requireData(active.length === item.objects, 'число объектов');
  for (const id of scales.keys()) requireData(selected.has(id), 'посадка вне своего интервала');
  const ids = new DataView(new ArrayBuffer(active.length * 4));
  for (const [index, { id }] of active.entries()) ids.setUint32(index * 4, id, true);
  await checked(ids.buffer, { bytes: ids.byteLength, sha256: item.selection }, 'состав квартала');
  for (const feature of [item.landmark, item.belfry]) {
    if (feature)
      requireData(
        active.some(
          (p) =>
            p.id === feature.id &&
            p.key === feature.key &&
            p.transform[0] === feature.x &&
            p.transform[2] === feature.z
        ),
        'ориентир'
      );
  }
  requireData(item.chambers === active.some((p) => p.key === 'chambers'), 'палаты');
  return {
    active,
    heights: value.heights,
    bounds,
    barriers: value.barriers
      .filter((shape) => selected.has(shape.id))
      .map((shape) => {
        const scale = scales.get(shape.id);
        if (scale === undefined) return shape;
        requireData('circle' in shape, 'ствол посадки');
        const [x, z, r] = shape.circle;
        return { id: shape.id, circle: [x, z, r * scale] as [number, number, number] };
      }),
    sun: value.sun as Scene['sun'],
    cover: value.texture as Scene['cover'],
  };
}

/** Apply historical corrections only after validating the imported selection. */
export async function datedLayout(value: unknown, year: Year, manifest: Manifest) {
  const entry = manifest.calendar[year];
  const plan = await layout(value, year, entry, manifest.zone.bounds);
  if (!datedBelfry(year)) return { plan, entry };

  // The missing dates use the same terrain plan as 1920. Reuse its verified
  // model and original footprint without importing any other 1920 objects.
  const reference = manifest.calendar[1920];
  const tower = reference.belfry;
  const layer: LayerFile = `cal-model-${belfryKey}.bin.gz`;
  requireData(
    reference.plan === entry.plan &&
      tower?.key === belfryKey &&
      reference.layers.includes(layer) &&
      object(value) &&
      Array.isArray(value.entries) &&
      Array.isArray(value.barriers),
    'колокольня на плане'
  );
  const row = value.entries.find(([id]) => id === tower.id);
  const wall = value.barriers.find((shape) => shape.id === tower.id);
  const [east, north] = belfrySource;
  requireData(
    row?.[1] === tower.key &&
      row[4][0] === east &&
      row[4][2] === -north &&
      validBarrier(wall) &&
      'points' in wall,
    'основание колокольни'
  );
  const [x, y] = belfry;
  const transform: number[] = row[4].slice();
  transform[0] = x;
  transform[1] = belfryFloor((u, v) => groundLevel(plan.heights, u, -v));
  transform[2] = -y;
  transform[5] = belfryHeight / 54.878; // cal-model-bell-19, plinth to cross
  const points = wall.points.map(([u, v]): [number, number] => [u + x - east, v - y + north]);

  // As in the atlas tree pass, suppress generic stems inside the new base.
  const removed = new Set([tower.id]);
  for (const shape of plan.barriers) {
    if ('circle' in shape) {
      const [u, v, r] = shape.circle;
      if (Math.hypot(u - x, v + y) < 10 + r && distance(points, u, v, true) >= -r) removed.add(shape.id);
    }
  }
  plan.active = plan.active.filter(({ id }) => !removed.has(id));
  plan.barriers = plan.barriers.filter(({ id }) => !removed.has(id));
  plan.active.push({ id: tower.id, key: tower.key, transform });
  plan.barriers.push({ id: tower.id, points });
  const layers = entry.layers.includes(layer) ? entry.layers : [...entry.layers, layer];
  return { plan, entry: { ...entry, belfry: { ...tower, x, z: -y }, layers } };
}

export interface Tile {
  base: Draw[];
  prototypes: Map<string, Draw[]>;
  mesh: Mesh;
}
export function tile(buffer: ArrayBuffer): Tile {
  requireData(buffer.byteLength >= 20, 'заголовок слоя');
  const size = new DataView(buffer).getUint32(0, true);
  requireData(size > 0 && size <= 128 * 1024 && size + 20 <= buffer.byteLength, 'описание слоя');
  const header = json(buffer.slice(4, 4 + size));
  requireData(
    object(header) && object(header.entries) && Array.isArray(header.draws) && header.draws.every(validDraw),
    'пакет моделей'
  );
  const prototypes = new Map<string, Draw[]>();
  const draws = header.draws.slice();
  for (const [key, value] of Object.entries(header.entries)) {
    const parts = Array.isArray(value) ? value : [value];
    requireData(model.test(key) && parts.length > 0 && parts.every(validDraw), 'шаблон объекта');
    prototypes.set(key, parts);
    draws.push(...parts);
  }
  requireData(
    draws.length > 0 && draws.every((d) => !d.cull && !d.omitFromProbe && d.count === 1 && d.offset === 0),
    'группы слоя'
  );
  const data = buffer.slice(4 + size);
  return { base: header.draws, prototypes, mesh: readMesh(data, { draws, byteLength: data.byteLength }) };
}

interface Batch {
  parts: Draw[];
  boxes: Box[];
  rows: number[][];
  omit: boolean;
}

/** Axis-aligned extent of a rotated, stretched and sloped model, including its whole silhouette. */
export function include(box: Box, local: Box, m: number[]) {
  const [x, y, z, angle, sx, sy, sz] = m;
  const c = Math.cos(angle),
    s = Math.sin(angle),
    slope = m[11];
  const dx = (local[0] + local[3]) * sx * 0.5,
    dz = (local[2] + local[5]) * sz * 0.5;
  const hx = (local[3] - local[0]) * sx * 0.5,
    hz = (local[5] - local[2]) * sz * 0.5;
  const cx = x + c * dx + s * dz,
    cz = z - s * dx + c * dz;
  const rx = Math.abs(c) * hx + Math.abs(s) * hz,
    rz = Math.abs(s) * hx + Math.abs(c) * hz;
  box[0] = Math.min(box[0], cx - rx);
  box[1] = Math.min(box[1], y + local[1] * sy + dx * slope - Math.abs(slope) * hx);
  box[2] = Math.min(box[2], cz - rz);
  box[3] = Math.max(box[3], cx + rx);
  box[4] = Math.max(box[4], y + local[4] * sy + dx * slope + Math.abs(slope) * hx);
  box[5] = Math.max(box[5], cz + rz);
}

function batches(site: Layout, item: CalendarEntry, templates: Map<string, Draw[]>, meadow: Placement[]) {
  const cells = new Map<string, Batch>();
  function add(p: Placement) {
    const { transform: m, key } = p;
    const parts = templates.get(key);
    requireData(parts, key);
    const step = p.id === 0 ? 24 : key.endsWith('-far') ? 144 : key.endsWith('-near') ? 36 : 64;
    const omit = p.id === item.landmark?.id;
    const name = `${key}/${Math.floor(m[0] / step)}/${Math.floor(m[2] / step)}/${Number(omit)}`;
    let group = cells.get(name);
    if (!group) {
      group = {
        parts,
        boxes: parts.map(() => [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]),
        rows: [],
        omit,
      };
      cells.set(name, group);
    }
    group.rows.push(m);
    // The railing spans many camera frusta. Test each section against its own extent.
    for (let i = 0; i < parts.length; i++) include(group.boxes[i], parts[i].box, m);
  }
  for (const p of site.active) add(p);
  for (const p of meadow) add(p);
  return cells.values();
}

export function assemble(year: Year, item: CalendarEntry, site: Layout, tiles: Tile[], meadow: Placement[]) {
  let n = 0,
    k = 0;
  for (const { mesh } of tiles) {
    n += mesh.xyz.length / 3;
    k += mesh.indices.length;
  }
  const m = 1 + site.active.length + meadow.length;
  const byteLength = n * 24 + k * 4 + m * stride * 4;
  requireData(byteLength <= 64 * 1024 * 1024, 'память сцены');
  const mesh: Mesh = {
    xyz: new Float32Array(n * 3),
    normals: new Int8Array(n * 4),
    paint: new Uint8Array(n * 4),
    uv: new Uint16Array(n * 2),
    indices: new Uint32Array(k),
    instances: new Float32Array(m * stride),
  };
  const draws: Draw[] = [];
  const templates = new Map<string, Draw[]>();
  let point = 0,
    index = 0;
  for (const { mesh: src, base, prototypes } of tiles) {
    mesh.xyz.set(src.xyz, point * 3);
    mesh.normals.set(src.normals, point * 4);
    mesh.paint.set(src.paint, point * 4);
    mesh.uv.set(src.uv, point * 2);
    for (let i = 0; i < src.indices.length; i++) mesh.indices[index + i] = src.indices[i] + point;
    const shifted = (d: Draw): Draw => ({ ...d, start: d.start + index });
    draws.push(...base.map(shifted));
    for (const [key, parts] of prototypes) {
      requireData(!templates.has(key), 'дублирующаяся модель');
      const soot =
        key === 'demidov-fire' ? 1 : key === 'demidov-works' ? 0.72 : key === 'demidov-remains' ? 0.51 : 0;
      templates.set(
        key,
        parts.map((part) => {
          const draw = shifted(part);
          if (soot && draw.pass === 'masonry') draw.soot = soot;
          return draw;
        })
      );
    }
    point += src.xyz.length / 3;
    index += src.indices.length;
  }
  mesh.instances.set(identity);
  let offset = 1;
  for (const group of batches(site, item, templates, meadow)) {
    const count = group.rows.length;
    for (const [i, part] of group.parts.entries()) {
      const draw = { ...part, box: group.boxes[i], offset, count };
      if (draw.pass === 'meadow') draw.box[1] -= 0.5; // Shader sinks distant grass by up to 50 cm.
      if (group.omit) draw.omitFromProbe = true;
      draws.push(draw);
    }
    for (const row of group.rows) mesh.instances.set(row, offset++ * stride);
  }
  requireData(offset === m, 'диапазоны экземпляров');
  const x = item.landmark?.x ?? 719,
    z = item.landmark?.z ?? 282;
  const level = groundLevel(site.heights, x, z);
  requireData(level !== null, 'опора для отражений');
  const { bounds, heights, barriers, sun, cover } = site;
  const scene = readScene(
    {
      version: 1,
      year,
      coordinates: 'east,up,south/m',
      bounds,
      lightRect,
      sun,
      cover,
      byteLength,
      heights,
      barriers,
      draws,
      probe: [x, level + 4.5, z],
      place: item,
    },
    year
  );
  return { mesh, scene };
}
