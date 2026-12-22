import {
  type EpochData,
  type FileInfo,
  type Images,
  initialYear,
  isDatedMap,
  type Manifest,
  type MapName,
  maps,
  type PublicFile,
  readManifest,
  readMesh,
  readScene,
  requireData,
  textureName,
  type WorldData,
  type Year,
} from './contract.ts';

declare const __MANIFEST_SHA__: string;
declare const __WEB_RELEASE__: boolean;
const text = new TextDecoder('utf-8', { fatal: true });

function json(buffer: ArrayBuffer): unknown {
  try {
    return JSON.parse(text.decode(buffer));
  } catch {
    throw new Error('Не удалось прочитать описание квартала.');
  }
}

export async function checked(buffer: ArrayBuffer, info: FileInfo, key: string): Promise<ArrayBuffer> {
  requireData(buffer.byteLength === info.bytes, key);
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', buffer));
  const sha = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  requireData(sha === info.sha256, key);
  return buffer;
}

// A hard limit also applies to the *decoded* stream. A Content-Length header alone is insufficient.
export async function bounded(stream: ReadableStream<Uint8Array>, maximum: number): Promise<ArrayBuffer> {
  const data = new Uint8Array(maximum);
  const reader = stream.getReader();
  let length = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      if (length + part.value.byteLength > maximum) {
        await reader.cancel();
        throw new Error('Размер данных превышает размер в манифесте.');
      }
      data.set(part.value, length);
      length += part.value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
  return length === maximum ? data.buffer : data.slice(0, length).buffer;
}

async function source(
  key: PublicFile | 'manifest.json',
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
  } catch {
    signal.throwIfAborted();
    throw new Error(
      __WEB_RELEASE__
        ? 'Связь прервалась. Проверьте подключение и повторите загрузку.'
        : `Не удалось получить ${key}. Проверьте локальный сервер.`
    );
  }
  if (response.status === 410)
    throw new Error('Прогулка обновилась. Перезагрузите страницу, чтобы открыть новую версию.');
  if (!response.ok || !response.body) throw new Error(`Файл ${key} недоступен. Повторите загрузку.`);
  return bounded(response.body, limit);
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

/** The GPU owns a copy after upload. The plan is the only remaining CPU consumer. */
export function keepPlan(images: EpochData['images']): ImageBitmap {
  for (const image of Object.values(images)) if (image !== images.cover) image.close();
  return images.cover;
}

export async function openRelease(signal: AbortSignal): Promise<Manifest> {
  if (!globalThis.crypto?.subtle || !globalThis.DecompressionStream || !globalThis.createImageBitmap)
    throw new Error(
      __WEB_RELEASE__
        ? 'Для прогулки нужен современный браузер с WebGL 2 и подключение по HTTPS.'
        : 'Откройте прогулку в современном браузере на этом компьютере через localhost или автономный файл.'
    );
  const bytes = await source('manifest.json', __MANIFEST_SHA__, 16_384, signal);
  return readManifest(
    json(await checked(bytes, { sha256: __MANIFEST_SHA__, bytes: bytes.byteLength }, 'манифест')),
    __WEB_RELEASE__ ? 'web' : 'local'
  );
}

/** Only an existing texture on this context can satisfy a shared resource. */
export async function loadEpoch(
  manifest: Manifest,
  year: Year,
  parent: AbortSignal,
  progress: (percent: number) => void,
  resident?: (name: MapName) => boolean
): Promise<EpochData> {
  const local = new AbortController();
  const signal = AbortSignal.any([parent, local.signal]);
  signal.throwIfAborted();
  const entry = manifest.editions[year];
  const get = async (key: PublicFile) => {
    const info = manifest.files[key];
    return checked(await source(key, info.sha256, info.bytes, signal), info, key);
  };
  const scene = readScene(json(await get(entry.scene)), year);
  requireData(
    scene.bounds.every((coord, i) => coord === manifest.zone.bounds[i]),
    'контур'
  );
  signal.throwIfAborted();
  progress(14);
  const needed = maps.filter((key) => isDatedMap(key) || !resident?.(key));
  const images: Partial<Images> = {};
  let mesh: WorldData['mesh'] | undefined;
  let completed = 0;
  let failed = false;
  try {
    await limited(['geometry', ...needed] as const, signal, async (key) => {
      if (key === 'geometry') {
        const stream = new Blob([await get(entry.geometry)])
          .stream()
          .pipeThrough(new DecompressionStream('gzip'));
        mesh = readMesh(await bounded(stream, scene.byteLength), scene);
      } else {
        const data = await get(textureName(year, key));
        signal.throwIfAborted();
        const bitmap = await createImageBitmap(new Blob([data], { type: 'image/webp' }), {
          colorSpaceConversion: 'none',
          premultiplyAlpha: 'none',
          imageOrientation: 'none',
        });
        if (failed || signal.aborted) {
          bitmap.close();
          return;
        }
        images[key] = bitmap;
        requireData(
          bitmap.width > 0 && bitmap.width <= 4096 && bitmap.height > 0 && bitmap.height <= 4096,
          key
        );
        if (key === 'cover')
          requireData(
            bitmap.width === scene.cover[3] && bitmap.height === scene.cover[4],
            'координаты земли'
          );
      }
      if (!failed && !signal.aborted) progress(14 + Math.round(70 * (++completed / (needed.length + 1))));
    });
    signal.throwIfAborted();
    requireData(mesh && needed.every((key) => images[key]), 'комплект');
    return { scene, mesh, images: images as EpochData['images'] };
  } catch (error) {
    failed = true;
    local.abort();
    for (const image of Object.values(images)) image.close();
    throw error;
  }
}

/** Standalone benchmark renderers receive a complete first epoch, with no external texture pool. */
export async function load(signal: AbortSignal, progress: (percent: number) => void): Promise<WorldData> {
  const manifest = await openRelease(signal);
  progress(7);
  const data = await loadEpoch(manifest, initialYear, signal, progress);
  requireData(
    maps.every((key) => data.images[key]),
    'материалы'
  );
  return { ...data, images: data.images as Images };
}
