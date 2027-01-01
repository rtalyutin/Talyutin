import { fitPeace, peaceOverlay } from './peace-walk.ts';
import { inGarden } from './strelka/peace.ts';
import { standing } from './house156/site.ts';
import { attachHouse, wear } from './house156/walk.ts';
import { marketAsset } from './market-visits.ts';
import { streetAsset } from './bukharin/parcel.ts';
import { readStreet, streetScene, streetSurface } from './bukharin/scene.ts';
import type { UltraFile } from './ultra.ts';
import { squareFor, type Square } from './square.ts';
import { district, summerMaps, type District } from './strelka/district.ts';
import { activeIn } from './strelka/plan.ts';
import { prepareCape } from './cape.ts';
import { attach } from './mesh-patch.ts';
import { alignWalk } from './summer.ts';
import { LaunchError, checkResponse, asFailure, capabilities } from './launch.ts';
import { bounded, checked, expand, json, localDigestAvailable } from './binary.ts';
import {
  type EpochData,
  featured,
  foliage,
  type Images,
  initialYear,
  isDatedMap,
  isYear,
  type LayerFile,
  type Manifest,
  type MapName,
  maps,
  type PublicFile,
  type Street,
  readManifest,
  readMesh,
  readScene,
  requireData,
  resources,
  textureName,
  type WorldData,
  type Year,
} from './contract.ts';
import { irradiance, meadow, surface } from './landscape.ts';
import { assemble, datedLayout, type Tile, tile } from './layers.ts';

declare const __KAZANSKAYA__: string;
declare const __ANDROPOVA__: string;
declare const __MANIFEST_SHA__: string;
declare const __WEB_RELEASE__: boolean;
export async function source(
  key: PublicFile | LayerFile | UltraFile | typeof streetAsset | typeof marketAsset | 'manifest.json',
  digest: string,
  limit: number,
  signal: AbortSignal
): Promise<ArrayBuffer> {
  const payload = document.getElementById(`file-${key}`);
  if (payload) {
    const value = payload.textContent.trim();
    requireData(value.length <= Math.ceil(limit / 3) * 4, key);
    const binary = atob(value);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes.buffer;
  }
  if (location.protocol === 'file:')
    throw new Error('Запустите start.py из папки приложения или откройте автономный файл прогулки.');
  const asset = key === 'manifest.json' ? 'walk.json' : key;
  const meta = { asset, expectedVersion: digest.slice(0, 16) };
  let response: Response;
  try {
    const path = __WEB_RELEASE__
      ? `/yaroslavl-walk/${key === 'manifest.json' ? 'walk.json' : key}?v=${digest.slice(0, 16)}`
      : key;
    response = await fetch(path, {
      signal,
      credentials: 'omit',
      redirect: 'error',
      cache: __WEB_RELEASE__ ? 'default' : 'no-cache',
    });
    const stream = checkResponse(response, asset, digest);
    return await bounded(stream, limit);
  } catch (error) {
    if (signal.aborted && signal.reason?.name === 'TimeoutError')
      throw new LaunchError('TIMEOUT', 'fetch', meta);
    signal.throwIfAborted();
    throw asFailure(error, 'FETCH', 'fetch', meta);
  }
}

async function limited<T>(list: readonly T[], signal: AbortSignal, run: (value: T) => Promise<void>) {
  let next = 0;
  async function pull() {
    while (next < list.length) {
      signal.throwIfAborted();
      await run(list[next++]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(4, list.length) }, pull));
}

/** Consume a successfully uploaded epoch. Only the plan still needs a CPU image. */
export function keepPlan({ images, mesh, scene }: EpochData): ImageBitmap {
  // YW01 originally had one private buffer. The expanded district can
  // replace all six arrays. No CPU geometry is needed after GPU upload.
  if (scene.heights.district || scene.street) {
    const buffers = new Set(Object.values(mesh).map((view) => view.buffer as ArrayBufferLike));
    for (const buffer of buffers)
      if ('transfer' in buffer && typeof buffer.transfer === 'function') buffer.transfer(0);
  }
  for (const image of Object.values(images)) if (image !== images.cover) image.close();
  return images.cover;
}

export async function openRelease(signal: AbortSignal): Promise<Manifest> {
  if (__WEB_RELEASE__) capabilities(true);
  else if (!localDigestAvailable() || !globalThis.DecompressionStream || !globalThis.createImageBitmap)
    throw new Error('Откройте прогулку в современном браузере с поддержкой WebGL 2 и распаковки gzip.');
  const bytes = await source('manifest.json', __MANIFEST_SHA__, 512 * 1024, signal);
  return readManifest(
    json(await checked(bytes, { sha256: __MANIFEST_SHA__, bytes: bytes.byteLength }, 'walk.json')),
    __WEB_RELEASE__ ? 'web' : 'local'
  );
}

/** Only verified compressed layers are cached. A release or context restart drops the entire pool. */
export class LayerCache {
  readonly #files = new Map<string, ArrayBuffer>();
  readonly #limit: number;
  #size = 0;
  constructor(limit = 6 * 1024 * 1024) {
    this.#limit = limit;
  }
  get bytes() {
    return this.#size;
  }
  get(key: string) {
    const value = this.#files.get(key);
    if (value) {
      this.#files.delete(key);
      this.#files.set(key, value);
    }
    return value;
  }
  keep(key: string, data: ArrayBuffer) {
    if (data.byteLength > this.#limit || this.#files.has(key)) return;
    for (const [old, bytes] of this.#files) {
      if (this.#size + data.byteLength <= this.#limit) break;
      this.#files.delete(old);
      this.#size -= bytes.byteLength;
    }
    this.#files.set(key, data);
    this.#size += data.byteLength;
  }
}

async function unpack(data: ArrayBuffer, maximum: number, asset: string) {
  try {
    // ISIZE is only a hint for allocation. The stream counter still enforces the hard limit.
    requireData(data.byteLength >= 18, 'gzip');
    const size = new DataView(data).getUint32(data.byteLength - 4, true);
    requireData(size > 0 && size <= maximum, 'размер слоя');
    const result = await expand(data, size);
    requireData(result.byteLength === size, 'распаковка');
    return result;
  } catch (error) {
    throw asFailure(error, 'GZIP_STREAM', 'unpack', { asset, bytes: data.byteLength });
  }
}

/** Only an existing texture on this context can satisfy a shared resource. */
export async function loadEpoch(
  manifest: Manifest,
  year: Year,
  parent: AbortSignal,
  progress: (percent: number) => void,
  resident?: (name: MapName) => boolean,
  cache?: LayerCache,
  decoded?: (key: MapName, bitmap: ImageBitmap) => void,
  street?: Street
): Promise<EpochData> {
  const local = new AbortController();
  const signal = AbortSignal.any([parent, local.signal]);
  signal.throwIfAborted();
  requireData(isYear(year, manifest), 'нет даты в календаре');
  const sourceEntry = manifest.calendar[year];
  const images: Partial<Images> = {};
  const owned = new Set<ImageBitmap>();
  async function get(key: PublicFile | LayerFile) {
    const info = manifest.files[key];
    const pool = key.startsWith('cal-') ? cache : undefined;
    const previous = pool?.get(info.sha256);
    if (previous) return previous;
    const data = await checked(await source(key, info.sha256, info.bytes, signal), info, key);
    signal.throwIfAborted();
    pool?.keep(info.sha256, data);
    return data;
  }
  async function image(input: ImageData | PublicFile | LayerFile) {
    const src = typeof input === 'string' ? new Blob([await get(input)], { type: 'image/webp' }) : input;
    signal.throwIfAborted();
    const bitmap = await createImageBitmap(src, {
      colorSpaceConversion: 'none',
      premultiplyAlpha: 'none',
      imageOrientation: 'none',
    }).catch(() => {
      throw new LaunchError(
        'WEBP_DECODE',
        'image',
        typeof input === 'string'
          ? { asset: input, expectedVersion: manifest.files[input].sha256.slice(0, 16) }
          : {}
      );
    });
    if (signal.aborted) {
      bitmap.close();
      signal.throwIfAborted();
    }
    owned.add(bitmap);
    requireData(
      bitmap.width > 0 && bitmap.width <= 4096 && bitmap.height > 0 && bitmap.height <= 4096,
      'размер материала'
    );
    return bitmap;
  }
  let completed = 0;
  async function process<T>(jobs: readonly T[], run: (v: T) => Promise<void>) {
    await limited(jobs, signal, async (key) => {
      await run(key);
      if (!signal.aborted) progress(14 + Math.round(68 * (++completed / jobs.length)));
    });
    signal.throwIfAborted();
  }
  const common = maps.filter((key) => !isDatedMap(key) && !resident?.(key));
  try {
    if (street) {
      const market = street === 'kazanskaya';
      const asset = market ? marketAsset : streetAsset;
      const [sha256, size] = (market ? __KAZANSKAYA__ : __ANDROPOVA__).split('.');
      const bytes = Number(size);
      let district = cache?.get(sha256);
      if (!district) {
        district = await checked(await source(asset, sha256, bytes, signal), { sha256, bytes }, asset);
        signal.throwIfAborted();
        cache?.keep(sha256, district);
      }
      const data = readStreet(json(await unpack(district, (market ? 3 : 2) * 1024 * 1024, asset)), street);
      signal.throwIfAborted();
      const { scene, mesh } = streetScene(data, year, street);
      // No foliage billboards in the Y3D1 street scene. The renderer uses
      // the free grove unit for the shared fieldstone normal map instead.
      await process(
        common.filter((key) => !market || key !== 'grove'),
        async (key) => {
          images[key] = await image(textureName(initialYear, key));
        }
      );
      const cover = await image(streetSurface(scene, data.roads));
      const landlight = await image(irradiance(scene, scene.lightRect));
      return { scene, mesh, images: { ...images, cover, landlight } };
    }
    if (featured(year)) {
      const edition = manifest.editions[year];
      const scene = readScene(json(await get(edition.scene)), year);
      requireData(
        scene.bounds.every((coord, i) => coord === manifest.zone.bounds[i]) &&
          (!manifest.sites || scene.selection === sourceEntry.selection),
        'контур и состав квартала'
      );
      scene.place = sourceEntry;
      signal.throwIfAborted();
      progress(14);
      let mesh: WorldData['mesh'] | undefined;
      const relight = activeIn(scene.year);
      const needed = (relight ? summerMaps : maps).filter((key) => isDatedMap(key) || common.includes(key));
      let square: Square | undefined;
      let values: District | undefined;
      const jobs: ('geometry' | 'district' | MapName)[] = ['geometry'];
      if (relight) jobs.push('district');
      jobs.push(...needed);
      await process(jobs, async (key) => {
        if (key === 'geometry') {
          mesh = readMesh(
            await unpack(await get(edition.geometry), scene.byteLength, edition.geometry),
            scene
          );
        } else if (key === 'district') values = await district(signal);
        else {
          let bitmap = await image(textureName(year, key));
          if (year === 2026 && key === 'cover') {
            const updated = await image(surface(scene, [bitmap], 0, peaceOverlay(year)));
            bitmap.close();
            owned.delete(bitmap);
            bitmap = updated;
          }
          signal.throwIfAborted();
          images[key] = bitmap;
          decoded?.(key, bitmap);
          return;
        }
        // Exactly the second of the two geometry jobs sees both inputs.
        // Use its slot while the other workers decode the remaining maps.
        if (mesh && values) {
          signal.throwIfAborted();
          const { heights, bounds, barriers } = scene;
          alignWalk(scene, mesh, values);
          square = squareFor(scene, manifest, { heights, bounds, barriers });
          images.landlight = await image(irradiance(scene, scene.lightRect));
        }
      });
      requireData(mesh && needed.every((key) => images[key]) && (!relight || values), 'комплект');
      requireData(
        images.cover &&
          images.landlight &&
          images.cover.width === scene.cover[3] &&
          images.cover.height === scene.cover[4],
        'координаты земли'
      );
      fitPeace(scene, mesh);
      return {
        scene: square ? { ...scene, barriers: [...scene.barriers, ...square.barriers] } : scene,
        mesh,
        images: { ...images, cover: images.cover, landlight: images.landlight },
        square,
      };
    }
    const { plan, entry } = await datedLayout(
      json(await unpack(await get(sourceEntry.plan), 4 * 1024 * 1024, sourceEntry.plan)),
      year,
      manifest
    );
    signal.throwIfAborted();
    progress(14);
    const paint: ImageBitmap[] = [];
    const layers = new Map<LayerFile, Tile>();
    const jobs: (() => Promise<void>)[] = [];
    for (const key of common)
      jobs.push(async () => {
        images[key] = await image(textureName(initialYear, key));
      });
    for (const [i, key] of entry.maps.entries())
      jobs.push(async () => {
        paint[i] = await image(key);
      });
    const geometry: LayerFile[] = [entry.ground, foliage, ...entry.layers];
    for (const key of geometry)
      jobs.push(async () => {
        const raw = await unpack(await get(key), 8 * 1024 * 1024, key);
        signal.throwIfAborted();
        layers.set(key, tile(raw));
      });
    await process(jobs, (job) => job());
    requireData(1 + jobs.length === common.length + resources(entry).length, 'опись слоёв');
    const capeWork = prepareCape(year, plan);
    if (year >= 1968) {
      const removed = new Set(
        plan.active
          .filter(
            ({ key, transform: [x, , z] }) => key === 'flame' || (key === 'park-seat' && inGarden(x, -z))
          )
          .map((p) => p.id)
      );
      plan.active = plan.active.filter((row) => !removed.has(row.id));
      plan.barriers = plan.barriers.filter((b) => !removed.has(b.id));
    }
    const cover = surface(
      plan,
      paint,
      entry.blend,
      standing(year) ? wear : (capeWork?.overlay ?? peaceOverlay(year))
    );
    for (const pic of paint) {
      pic.close();
      owned.delete(pic);
    }
    const ordered = geometry.map((key) => {
      const layer = layers.get(key);
      requireData(layer, key);
      return layer;
    });
    attachHouse(year, plan, ordered);
    const result = assemble(year, entry, plan, ordered, meadow(plan, cover.data));
    fitPeace(result.scene, result.mesh);
    if (capeWork) attach(result.scene, result.mesh, capeWork.patches, new Map());
    const top = await image(cover);
    const light = await image(irradiance(result.scene));
    signal.throwIfAborted();
    progress(84);
    return { ...result, images: { ...images, cover: top, landlight: light } };
  } catch (error) {
    local.abort();
    for (const bitmap of owned) bitmap.close();
    throw error;
  }
}

/** Standalone benchmark renderers receive a complete first epoch, with no external texture pool. */
export async function load(signal: AbortSignal, progress: (percent: number) => void): Promise<WorldData> {
  const manifest = await openRelease(signal);
  progress(7);
  const data = await loadEpoch(manifest, initialYear, signal, progress);
  requireData(data.scene.probe || (data.images.walls && data.images.reflection), 'материалы');
  const { images } = data;
  requireData(firstLoad(images), 'материалы');
  return { ...data, images };
}

function firstLoad(images: EpochData['images']): images is WorldData['images'] {
  return maps.every((key) => key === 'walls' || key === 'reflection' || images[key]);
}
