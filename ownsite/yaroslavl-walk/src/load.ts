import {
  type FileInfo,
  type FileName,
  type Images,
  maps,
  readManifest,
  readMesh,
  readScene,
  requireData,
  type WorldData,
} from './contract.ts';

declare const __MANIFEST_SHA__: string;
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

// The page URL has no trailing slash. Resolve data next to the module, not at the site root.
async function source(
  key: FileName | 'walk.json',
  digest: string,
  limit: number,
  signal: AbortSignal
): Promise<ArrayBuffer> {
  const url = new URL(key, import.meta.url);
  url.searchParams.set('v', digest.slice(0, 16));
  let response: Response;
  try {
    response = await fetch(url, { signal, credentials: 'omit', redirect: 'error' });
  } catch {
    throw new Error('Связь прервалась. Проверьте подключение и повторите загрузку.');
  }
  if (response.status === 410) {
    throw new Error('Прогулка обновилась. Перезагрузите страницу, чтобы открыть новую версию.');
  }
  if (!response.ok || !response.body) throw new Error('Не удалось загрузить квартал. Попробуйте ещё раз.');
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
export function keepPlan(images: Images): ImageBitmap {
  for (const image of Object.values(images)) if (image !== images.cover) image.close();
  return images.cover;
}

export async function load(signal: AbortSignal, progress: (percent: number) => void): Promise<WorldData> {
  if (!globalThis.crypto?.subtle || !globalThis.DecompressionStream || !globalThis.createImageBitmap)
    throw new Error('Откройте ссылку в актуальной версии браузера с поддержкой WebGL 2 по HTTPS.');
  const bytes = await source('walk.json', __MANIFEST_SHA__, 16_384, signal);
  const manifest = readManifest(
    json(await checked(bytes, { sha256: __MANIFEST_SHA__, bytes: bytes.byteLength }, 'манифест'))
  );
  progress(7);
  const get = async (key: FileName) => {
    const info = manifest.files[key];
    return checked(await source(key, info.sha256, info.bytes, signal), info, key);
  };
  const scene = readScene(json(await get('scene.json')));
  requireData(
    scene.bounds.every((coord, i) => coord === manifest.zone.bounds[i]),
    'контур'
  );
  progress(14);
  const images: Partial<Images> = {};
  let mesh: WorldData['mesh'] | undefined;
  let completed = 0;
  let failed = false;
  try {
    await limited(['geometry', ...maps] as const, signal, async (key) => {
      if (key === 'geometry') {
        const stream = new Blob([await get('mesh.bin.gz')])
          .stream()
          .pipeThrough(new DecompressionStream('gzip'));
        mesh = readMesh(await bounded(stream, scene.byteLength), scene);
      } else {
        const data = await get(`${key}.webp`);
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
      if (!failed && !signal.aborted) progress(14 + Math.round(70 * (++completed / (maps.length + 1))));
    });
    signal.throwIfAborted();
    requireData(mesh && maps.every((key) => images[key]), 'комплект');
    return { scene, mesh, images: images as Images };
  } catch (error) {
    failed = true;
    for (const image of Object.values(images)) image.close();
    throw error;
  }
}
