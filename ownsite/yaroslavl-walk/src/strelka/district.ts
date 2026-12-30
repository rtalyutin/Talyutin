import { maps, requireData, validBarrier, type Barrier } from '../contract.ts';
import { json, checked, bounded, expand } from '../binary.ts';
import { asFailure, checkResponse, LaunchError } from '../launch.ts';
import { pavingBytes } from './paving.ts';
import { calibrated } from './anchors.ts';
import type { Point } from './plan.ts';
import { readSkyline, type Landmark } from './skyline.ts';
import { readProfiles, type Profiles } from './motion.ts';
import { readRelief, reliefCount } from './relief.ts';

export type Binding = readonly [id: number, start: number, end: number];
export interface District {
  values: Float32Array;
  paving: Uint8Array<ArrayBuffer>;
  members: Map<string, Binding>;
  retired: Binding[];
  skyline: Landmark[];
  linden: number[];
  distantLime: number;
  levels: Profiles;
  barriers: Barrier[];
  foundations: Map<string, Point[][]>;
}

export function readDistrict(raw: ArrayBuffer): District {
  const end = reliefCount * 2;
  requireData(raw.byteLength > end + pavingBytes, 'покрытия Стрелки');
  const planes = new Uint8Array(raw, end, pavingBytes);
  const paving = new Uint8Array(pavingBytes);
  const area = pavingBytes / 4;
  for (let i = 0; i < area; i++) for (let k = 0; k < 4; k++) paving[4 * i + k] = planes[k * area + i];
  const cursor = end + pavingBytes;
  requireData(raw.byteLength > cursor + 4, 'длина описания Стрелки');
  const length = new DataView(raw).getUint32(cursor, true),
    models = cursor + 4 + length;
  requireData(length > 0 && length < 1024 * 1024 && models < raw.byteLength, 'описание Стрелки');
  const meta = json(raw.slice(cursor + 4, models));
  requireData(
    meta &&
      typeof meta === 'object' &&
      'version' in meta &&
      (meta.version === 11 || meta.version === 12) &&
      'levels' in meta &&
      'distantLime' in meta &&
      'foundations' in meta &&
      'skyline' in meta &&
      'linden' in meta &&
      'members' in meta &&
      'retired' in meta &&
      'barriers' in meta,
    'план Стрелки'
  );
  const members = new Map<string, Binding>();
  requireData(
    meta.members && typeof meta.members === 'object' && !Array.isArray(meta.members),
    'ключи Стрелки'
  );
  const used = new Set<number>();
  const binding = (a: unknown): Binding => {
    requireData(Array.isArray(a) && a.length === 3 && a.every(Number.isSafeInteger), 'интервал Стрелки');
    const [id, from, to] = a;
    requireData(
      id > 0 &&
        id < 100000 &&
        !used.has(id) &&
        from >= 0 &&
        to > from &&
        to <= 16777216 &&
        from % 3 === 0 &&
        to % 3 === 0,
      'привязка Стрелки'
    );
    used.add(id);
    return [id, from, to];
  };
  for (const [key, a] of Object.entries(meta.members)) {
    requireData(/^[a-z][a-z0-9-]{0,85}$/.test(key), 'ключ Стрелки');
    members.set(key, binding(a));
  }
  requireData(Array.isArray(meta.retired), 'замены Стрелки');
  const retired = meta.retired.map(binding);
  let edge = 0;
  for (const [, start, end] of [...members.values(), ...retired].sort((a, b) => a[1] - b[1])) {
    requireData(start >= edge, 'пересечение интервалов Стрелки');
    edge = end;
  }
  const { barriers, linden, distantLime } = meta;
  requireData(
    typeof distantLime === 'number' &&
      Number.isSafeInteger(distantLime) &&
      distantLime >= 0 &&
      distantLime % 3 === 0,
    'дальняя липа'
  );
  requireData(
    Array.isArray(linden) &&
      linden.length === 2 &&
      linden.every((n) => Number.isSafeInteger(n) && n >= 0 && n % 3 === 0) &&
      linden[0] !== linden[1],
    'модель липы'
  );
  requireData(
    Array.isArray(barriers) && barriers.length < 8192 && barriers.every(validBarrier),
    'границы Стрелки'
  );
  const { foundations: base } = meta;
  requireData(
    Array.isArray(base) && base.length <= 256 && base.every((b) => validBarrier(b) && 'points' in b),
    'контуры оснований'
  );
  const { levels, offset } = readProfiles(meta.levels, raw, models);
  const skyline = readSkyline(meta.skyline, raw, offset, meta.version);
  const owners = new Map<number, string>();
  for (const key of calibrated) {
    const binding = members.get(key);
    requireData(binding, 'ключ основания');
    owners.set(binding[0], key);
  }
  for (const church of skyline) owners.set(church.id, church.key);
  const foundations = new Map<string, Point[][]>();
  function add(shape: Barrier, required = false) {
    const key = owners.get(shape.id);
    if (!key || !('points' in shape)) {
      requireData(!required, 'владелец основания');
      return;
    }
    const rings = foundations.get(key) ?? [];
    rings.push(shape.points.toReversed().map(([x, z]) => [x, -z]));
    foundations.set(key, rings);
  }
  for (const b of base) add(b, true);
  for (const b of barriers) add(b);
  for (const key of calibrated) requireData(foundations.has(key), 'пропущен контур основания');
  return {
    values: readRelief(raw.slice(0, end)),
    paving,
    members,
    retired,
    barriers,
    linden,
    distantLime,
    levels,
    skyline,
    foundations,
  };
}

export const districtAsset = 'district.bin.gz';
// Lighting and reflections are rebuilt from the corrected geometry.
export const summerMaps = maps.filter(
  (key) => key !== 'walls' && key !== 'reflection' && key !== 'landlight'
);
export async function district(signal: AbortSignal) {
  const asset = districtAsset;
  // The same versioned object is referenced from both release pages.
  // Never reuse a successful entry after a release or a WebGL restart.
  const source = document.querySelector<HTMLMetaElement>('meta[name="strelka-1911"]')?.content;
  const match = source?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);
  if (!match || Number(match[2]) > 1024 * 1024) throw new Error('Не найдена версия рельефа Стрелки.');
  const info = { sha256: match[1], bytes: Number(match[2]) };
  const meta = { asset, expectedVersion: info.sha256.slice(0, 16) };
  let compressed: ArrayBuffer;
  try {
    const response = await fetch('/yaroslavl-walk/' + asset + '?v=' + meta.expectedVersion, {
      credentials: 'omit',
      redirect: 'error',
      signal,
    });
    compressed = await bounded(checkResponse(response, asset, info.sha256), info.bytes);
  } catch (error) {
    if (signal.aborted && signal.reason?.name === 'TimeoutError')
      throw new LaunchError('TIMEOUT', 'fetch', meta);
    signal.throwIfAborted();
    throw asFailure(error, 'FETCH', 'fetch', meta);
  }
  const bytes = await checked(compressed, info, asset);
  signal.throwIfAborted();
  try {
    const raw = await expand(bytes, reliefCount * 2 + pavingBytes + 3 * 1024 * 1024);
    return readDistrict(raw);
  } catch (error) {
    throw asFailure(error, 'GZIP_STREAM', 'unpack', meta);
  }
}
