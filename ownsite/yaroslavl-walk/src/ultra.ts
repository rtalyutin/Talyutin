import { checked, expand } from './binary.ts';
import { type Draw, type FileInfo, type Mesh, readMesh, requireData, validDraw } from './contract.ts';
import { visitorCount } from './visitors.ts';
import { source } from './load.ts';

export const surfaceMaps = ['ultra-surface.webp', 'ultra-nrm.webp'] as const;
export const gardenMaps = ['ultra-botany.webp', 'ultra-light.webp'] as const;
const geometry = 'ultra-garden.bin.gz';
export const ambientFile = 'garden.mp3';
export const ultraFiles = [...surfaceMaps, ...gardenMaps, 'ultra-sky.webp', geometry, ambientFile] as const;
export type UltraFile = (typeof ultraFiles)[number];
declare const __ULTRA_FILES__: Record<UltraFile, FileInfo>;
export type GardenDraw = Draw & { fade?: number; actor?: number };
export type Garden = { mesh: Mesh; skip: Set<number>; draws: GardenDraw[]; selection: string };
export type UltraAssets = { maps: ImageBitmap[]; garden?: Garden };

/** A length-prefixed table of replacement groups followed by an ordinary YW01 mesh. */
export function readGarden(buffer: ArrayBuffer): Garden {
  requireData(buffer.byteLength >= 24, 'длина файла сада');
  const end = 4 + new DataView(buffer).getUint32(0, true);
  requireData(end > 4 && end < 256 * 1024 && end + 16 < buffer.byteLength, 'таблица сада');
  const meta = JSON.parse(
    new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(buffer, 4, end - 4))
  );
  requireData(
    meta &&
      Array.isArray(meta.skip) &&
      meta.skip.length <= 128 &&
      meta.skip.every((n: unknown) => typeof n === 'number' && Number.isSafeInteger(n) && n > 0) &&
      typeof meta.selection === 'string' &&
      /^[a-f0-9]{64}$/.test(meta.selection) &&
      Array.isArray(meta.draws) &&
      meta.draws.length > 0 &&
      meta.draws.length <= 2048 &&
      meta.draws.every(
        (d: GardenDraw) =>
          validDraw(d) &&
          (!('actor' in d) ||
            (typeof d.actor === 'number' &&
              Number.isInteger(d.actor) &&
              d.actor >= 0 &&
              d.actor < visitorCount &&
              d.count === 1)) &&
          (!('fade' in d) || (typeof d.fade === 'number' && d.fade >= 1 && d.fade <= 54))
      ),
    'группы сада'
  );
  const data = buffer.slice(end);
  const mesh = readMesh(data, { draws: meta.draws, byteLength: data.byteLength });
  return { mesh, skip: new Set(meta.skip), draws: meta.draws, selection: meta.selection };
}

export async function fetchDetail(key: UltraFile, signal: AbortSignal) {
  const info = __ULTRA_FILES__[key];
  const raw = await source(key, info.sha256, info.bytes, signal);
  return checked(raw, info, key);
}

export async function loadUltra(
  year: number,
  signal: AbortSignal,
  garden = year === 1911
): Promise<UltraAssets> {
  const local = new AbortController();
  const task = AbortSignal.any([signal, local.signal]);
  const maps: ImageBitmap[] = [];
  const names = [...surfaceMaps, ...(garden ? gardenMaps : []), 'ultra-sky.webp'] as const;
  async function loadImage(key: (typeof names)[number], unit: number) {
    const blob = new Blob([await fetchDetail(key, task)], { type: 'image/webp' });
    const image = await createImageBitmap(blob, {
      premultiplyAlpha: key === 'ultra-botany.webp' ? 'premultiply' : 'none',
      colorSpaceConversion: 'none',
    });
    const sky = key === 'ultra-sky.webp';
    if (task.aborted || image.width !== (sky ? 4096 : 2048) || image.height !== (sky ? 1024 : 2048)) {
      image.close();
      task.throwIfAborted();
      throw new Error('Неверный размер карты детализации.');
    }
    maps[unit] = image;
  }
  const result: UltraAssets = { maps };
  async function loadModel() {
    if (garden) {
      const raw = await fetchDetail(geometry, task);
      const buffer = await expand(raw, 12 * 1024 * 1024);
      task.throwIfAborted();
      result.garden = readGarden(buffer);
    }
  }
  try {
    await Promise.all([...names.map(loadImage), loadModel()]);
    task.throwIfAborted();
    return result;
  } catch (error) {
    local.abort();
    maps.forEach((image) => image.close());
    throw error;
  }
}
