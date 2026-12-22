/** The three detailed editions have previews, baked lighting and permanent shortcuts. */
export const years = [1911, 1962, 2026] as const;
export type Highlight = (typeof years)[number];
export type Year = number;
export const initialYear = years[0];
export function featured(value: number): value is Highlight {
  return years.some((year) => year === value);
}
export function isYear(value: unknown, manifest: Manifest): value is Year {
  return typeof value === 'number' && Object.hasOwn(manifest.calendar, value);
}
export type Vec2 = [number, number];
export type Vec3 = [number, number, number];
export type Rect = [number, number, number, number];
export type Box = [number, number, number, number, number, number];
export interface Heights {
  x: number;
  z: number;
  pitch: number;
  width: number;
  depth: number;
  samples: number[];
}
export type Barrier = { id: number; points: Vec2[] } | { id: number; circle: Vec3 };
export const passes = ['masonry', 'land', 'grove', 'meadow', 'water', 'sky'] as const;
export type Pass = (typeof passes)[number];
export interface Draw {
  pass: Pass;
  cull?: 'back';
  omitFromProbe?: true;
  start: number;
  length: number;
  offset: number;
  count: number;
  box: Box;
}
export interface Scene {
  version: 1;
  year: Year;
  coordinates: 'east,up,south/m';
  bounds: Rect;
  lightRect: Rect;
  sun: Vec3;
  cover: [number, number, number, number, number];
  byteLength: number;
  heights: Heights;
  barriers: Barrier[];
  draws: Draw[];
  probe?: Vec3;
  place?: Place;
}
export interface Mesh {
  xyz: Float32Array;
  normals: Int8Array;
  paint: Uint8Array;
  uv: Uint16Array;
  indices: Uint32Array;
  instances: Float32Array;
}
export const maps = [
  'cover',
  'mineral',
  'relief',
  'herbs',
  'grove',
  'clouds',
  'soil',
  'grass',
  'reflection',
  'landlight',
  'walls',
] as const;
export type MapName = (typeof maps)[number];
export type Images = Record<MapName, ImageBitmap>;
export type WorldData = { scene: Scene; mesh: Mesh; images: Images };
export const datedMaps = ['cover', 'reflection', 'landlight', 'walls'] as const;
export type DatedMap = (typeof datedMaps)[number];
export type EpochData = Omit<WorldData, 'images'> & {
  images: Pick<Images, 'cover' | 'landlight'> & Partial<Images>;
};
export const isDatedMap = (key: MapName): key is DatedMap => datedMaps.some((name) => name === key);
const shared = [
  ...maps.filter((key) => !isDatedMap(key)).map((key) => `${key}.webp` as const),
  'GolosText.ttf',
  'Prata-Regular.ttf',
  'OFL-golostext.txt',
  'OFL-prata.txt',
] as const;
const dated = ['mesh.bin.gz', 'scene.json', ...datedMaps.map((name) => `${name}.webp` as const)] as const;
const records = ['placements.json.gz', 'survey.json'] as const;
type DatedName = (typeof dated)[number] | (typeof records)[number];
type YearFile<T extends DatedName> = T | `${Highlight}-${T}`;
export function byYear<T extends DatedName>(year: Highlight, name: T): YearFile<T> {
  return year === initialYear ? name : `${year}-${name}`;
}
export function textureName(year: Highlight, key: MapName) {
  return isDatedMap(key) ? byYear(year, `${key}.webp`) : (`${key}.webp` as const);
}
export const publicFiles = [...shared, ...years.flatMap((year) => dated.map((file) => byYear(year, file)))];
export const httpFiles = [
  ...publicFiles,
  ...years.flatMap((year) => records.map((file) => byYear(year, file))),
];
export type PublicFile = (typeof publicFiles)[number];
export type FileName = (typeof httpFiles)[number];
export type LayerFile = `cal-${string}`;
export type Asset = FileName | LayerFile;
export type FileInfo = { sha256: string; bytes: number };
export interface Edition {
  scene: YearFile<'scene.json'>;
  geometry: YearFile<'mesh.bin.gz'>;
  light: string;
  terrain: number;
}
interface Feature {
  id: number;
  key: string;
  name: string;
  x: number;
  z: number;
}
export interface Place {
  landmark: Feature | null;
  belfry: Feature | null;
  chambers: boolean;
}
export interface CalendarEntry extends Place {
  terrain: number;
  plan: LayerFile;
  ground: LayerFile;
  maps: LayerFile[];
  blend: number;
  layers: LayerFile[];
  objects: number;
  selection: string;
}
export const foliage = 'cal-leaves.bin.gz';
export function resources(entry: CalendarEntry): LayerFile[] {
  return [entry.plan, entry.ground, foliage, ...entry.maps, ...entry.layers];
}
export interface Manifest {
  format: 3;
  release: string;
  baked: string;
  chronology: string;
  world: string;
  catalogue: string;
  years: Year[];
  zone: { name: 'strelka'; bounds: Rect; axes: Scene['coordinates'] };
  editions: Record<Highlight, Edition>;
  calendar: Record<Year, CalendarEntry>;
  files: Record<PublicFile | LayerFile, FileInfo> & Partial<Record<FileName, FileInfo>>;
}
export function layerName(value: string): value is LayerFile {
  return /^cal-(?:ground-\d{4}\.bin\.gz|plan-\d{4}\.json\.gz|paint-\d{4}\.webp|leaves\.bin\.gz|(?:model|town)-[a-z0-9-]+\.bin\.gz)$/.test(
    value
  );
}
function feature(value: unknown): value is Feature | null {
  return (
    value === null ||
    (object(value) &&
      natural(value.id) &&
      finite(value.x) &&
      finite(value.z) &&
      typeof value.key === 'string' &&
      /^[a-z0-9_-]{1,60}$/.test(value.key) &&
      typeof value.name === 'string' &&
      value.name.length > 0 &&
      value.name.length <= 240)
  );
}
function validEntry(entry: unknown, year: Year): entry is CalendarEntry {
  return (
    object(entry) &&
    natural(entry.terrain, 1010, year) &&
    entry.plan === `cal-plan-${entry.terrain}.json.gz` &&
    entry.ground === `cal-ground-${entry.terrain}.bin.gz` &&
    Array.isArray(entry.maps) &&
    (entry.maps.length === 1 || entry.maps.length === 2) &&
    entry.maps.every((k) => typeof k === 'string' && /^cal-paint-\d{4}\.webp$/.test(k)) &&
    finite(entry.blend) &&
    entry.blend >= 0 &&
    entry.blend <= 1 &&
    (entry.maps.length === 1 ? entry.blend === 0 : entry.maps[0] < entry.maps[1]) &&
    Array.isArray(entry.layers) &&
    entry.layers.length > 0 &&
    entry.layers.length <= 60 &&
    entry.layers.every((k) => typeof k === 'string' && /^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(k)) &&
    new Set(entry.layers).size === entry.layers.length &&
    natural(entry.objects, 1, 10000) &&
    digest(entry.selection) &&
    feature(entry.landmark) &&
    feature(entry.belfry) &&
    typeof entry.chambers === 'boolean'
  );
}

export function requireData(test: unknown, item: string): asserts test {
  if (!test) throw new Error(`Повреждены данные участка (${item}).`);
}
export function object(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function natural(value: unknown, minimum = 1, maximum = 100_000_000): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= minimum && value <= maximum;
}
export function finite(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && Math.abs(value) < 100_000;
}
export function vector(value: unknown, length: number): value is number[] {
  return Array.isArray(value) && value.length === length && value.every(finite);
}
function digest(value: unknown): value is string {
  return typeof value === 'string' && /^[0-9a-f]{64}$/.test(value);
}
function bounds(value: unknown): value is Rect {
  return vector(value, 4) && value[0] < value[2] && value[1] < value[3];
}
export function readManifest(value: unknown, distribution: 'local' | 'web' = 'local'): Manifest {
  requireData(
    object(value) &&
      value.format === 3 &&
      digest(value.baked) &&
      digest(value.chronology) &&
      digest(value.release) &&
      digest(value.world) &&
      digest(value.catalogue) &&
      vector(value.years, 309) &&
      value.years[0] === 1010 &&
      value.years.at(-1) === 2026 &&
      value.years.every((v, i, list) => Number.isInteger(v) && (!i || v > list[i - 1])) &&
      object(value.calendar) &&
      Object.keys(value.calendar).length === value.years.length &&
      object(value.zone) &&
      value.zone.name === 'strelka' &&
      value.zone.axes === 'east,up,south/m' &&
      bounds(value.zone.bounds) &&
      object(value.editions) &&
      Object.keys(value.editions).length === years.length &&
      object(value.files),
    'манифест'
  );
  const names = new Set<string>(distribution === 'web' ? publicFiles : httpFiles);
  for (const year of value.years) {
    const item = value.calendar[year];
    requireData(validEntry(item, year), `календарь ${year}`);
    for (const key of resources(item)) names.add(key);
  }
  const lights = new Set<string>();
  for (const year of years) {
    const entry = value.editions[year];
    const matching = value.calendar[year];
    requireData(
      object(entry) &&
        entry.scene === byYear(year, 'scene.json') &&
        entry.geometry === byYear(year, 'mesh.bin.gz') &&
        object(matching) &&
        entry.terrain === matching.terrain &&
        digest(entry.light) &&
        !lights.has(entry.light),
      `эпоха ${year}`
    );
    lights.add(entry.light);
  }
  for (const key of names) {
    const file = value.files[key];
    requireData(object(file) && digest(file.sha256) && natural(file.bytes, 1, 16_777_216), key);
  }
  requireData(Object.keys(value.files).length === names.size, 'набор файлов');
  return value as unknown as Manifest;
}
export function validGrid(h: unknown, box: Rect): h is Heights {
  return (
    object(h) &&
    finite(h.x) &&
    finite(h.z) &&
    finite(h.pitch) &&
    h.pitch > 0 &&
    natural(h.width, 2, 2048) &&
    natural(h.depth, 2, 2048) &&
    h.x <= box[0] &&
    h.z <= box[1] &&
    h.x + (h.width - 1) * h.pitch > box[2] &&
    h.z + (h.depth - 1) * h.pitch > box[3] &&
    vector(h.samples, h.width * h.depth)
  );
}
export function validBarrier(shape: unknown): shape is Barrier {
  if (!object(shape) || !natural(shape.id)) return false;
  if ('circle' in shape)
    return !('points' in shape) && vector(shape.circle, 3) && shape.circle[2] > 0 && shape.circle[2] < 10;
  if (!Array.isArray(shape.points) || shape.points.length < 3 || shape.points.length > 4096) return false;
  let sum = 0;
  const pts = shape.points;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i],
      b = pts[(i + 1) % pts.length];
    if (!vector(a, 2) || !vector(b, 2) || (a[0] === b[0] && a[1] === b[1])) return false;
    sum += a[0] * b[1] - b[0] * a[1];
  }
  return sum > 0.00001;
}
export function validDraw(draw: unknown): draw is Draw {
  if (
    !object(draw) ||
    ('omitFromProbe' in draw && draw.omitFromProbe !== true) ||
    !passes.some((p) => draw.pass === p) ||
    !natural(draw.start, 0) ||
    !natural(draw.length) ||
    draw.start % 3 !== 0 ||
    draw.length % 3 !== 0 ||
    !natural(draw.offset, 0) ||
    !natural(draw.count) ||
    !vector(draw.box, 6)
  )
    return false;
  const b = draw.box;
  if (
    'cull' in draw &&
    (draw.cull !== 'back' || draw.pass !== 'masonry' || draw.count !== 1 || draw.offset !== 0 || b[1] <= 0)
  )
    return false;
  return b[0] <= b[3] && b[1] <= b[4] && b[2] <= b[5];
}
export function readScene(scene: unknown, year: Year = initialYear): Scene {
  requireData(
    object(scene) &&
      scene.version === 1 &&
      scene.coordinates === 'east,up,south/m' &&
      scene.year === year &&
      (!('probe' in scene) || vector(scene.probe, 3)) &&
      bounds(scene.bounds) &&
      natural(scene.byteLength, 16, 64 * 1024 * 1024),
    'версия и границы'
  );
  requireData(validGrid(scene.heights, scene.bounds), 'рельеф');
  requireData(
    vector(scene.cover, 5) &&
      scene.cover[2] > 0 &&
      natural(scene.cover[3], 2, 4096) &&
      natural(scene.cover[4], 2, 4096) &&
      vector(scene.lightRect, 4) &&
      scene.lightRect[2] > 0 &&
      scene.lightRect[3] > 0 &&
      vector(scene.sun, 3) &&
      Math.abs(Math.hypot(...scene.sun) - 1) < 1e-5 &&
      scene.sun[1] > 0,
    'покрытие и свет'
  );
  requireData(
    Array.isArray(scene.barriers) &&
      scene.barriers.length > 0 &&
      scene.barriers.length <= 10_000 &&
      scene.barriers.every(validBarrier),
    'препятствия'
  );
  requireData(
    Array.isArray(scene.draws) && scene.draws.length <= 10_000 && scene.draws.every(validDraw),
    'пакеты геометрии'
  );
  const draws = scene.draws;
  requireData(
    passes.every((pass) => draws.some((d) => d.pass === pass)),
    'слои квартала'
  );
  return scene as unknown as Scene;
}

export function readMesh(buffer: ArrayBuffer, scene: Pick<Scene, 'draws' | 'byteLength'>): Mesh {
  requireData(buffer.byteLength === scene.byteLength && buffer.byteLength >= 16, 'размер геометрии');
  const header = new DataView(buffer);
  requireData(header.getUint32(0, false) === 0x59573031, 'YW01');
  const n = header.getUint32(4, true),
    k = header.getUint32(8, true),
    m = header.getUint32(12, true);
  requireData(
    n > 0 && k > 0 && k % 3 === 0 && m > 0 && 16 + n * 24 + k * 4 + m * 32 === buffer.byteLength,
    'раскладка буферов'
  );
  const xyz = new Float32Array(buffer, 16, n * 3);
  const normals = new Int8Array(buffer, 16 + n * 12, n * 4);
  const paint = new Uint8Array(buffer, 16 + n * 16, n * 4);
  const uv = new Uint16Array(buffer, 16 + n * 20, n * 2);
  const indices = new Uint32Array(buffer, 16 + n * 24, k);
  const instances = new Float32Array(buffer, 16 + n * 24 + k * 4, m * 8);
  for (let i = 0; i < xyz.length; i++) requireData(finite(xyz[i]), 'координаты');
  for (let i = 3; i < normals.length; i += 4) requireData(normals[i] >= 0 && normals[i] <= 17, 'материал');
  for (let i = 0; i < indices.length; i++) requireData(indices[i] < n, 'индексы');
  for (let i = 0; i < instances.length; i++)
    requireData(finite(instances[i]) && (i % 8 < 4 || instances[i] > 0), 'экземпляры');
  for (const d of scene.draws) requireData(d.start + d.length <= k && d.offset + d.count <= m, 'диапазоны');
  return { xyz, normals, paint, uv, indices, instances };
}
