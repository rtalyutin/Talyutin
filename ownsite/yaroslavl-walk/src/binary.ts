import { LaunchError } from './launch.ts';
import { type FileInfo } from './contract.ts';

declare function httpHash(value: Uint8Array): Uint8Array;
const text = new TextDecoder('utf-8', { fatal: true });

export function json(buffer: ArrayBuffer): unknown {
  try {
    return JSON.parse(text.decode(buffer));
  } catch {
    throw new Error('Не удалось прочитать описание квартала.');
  }
}

export async function checked(buffer: ArrayBuffer, info: FileInfo, key: string): Promise<ArrayBuffer> {
  const meta = { asset: key, expectedVersion: info.sha256.slice(0, 16), bytes: buffer.byteLength };
  if (buffer.byteLength !== info.bytes) throw new LaunchError('SIZE', 'integrity', meta);
  const bytes = globalThis.crypto?.subtle
    ? new Uint8Array(
        await crypto.subtle.digest('SHA-256', buffer).catch(() => {
          throw new LaunchError('CRYPTO', 'integrity', meta);
        })
      )
    : httpHash(new Uint8Array(buffer));
  const sha = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  if (sha !== info.sha256) throw new LaunchError('HASH', 'integrity', meta);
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
        throw new LaunchError('SIZE', 'integrity', { bytes: length + part.value.byteLength });
      }
      data.set(part.value, length);
      length += part.value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
  return length === maximum ? data.buffer : data.slice(0, length).buffer;
}

export async function expand(buffer: ArrayBuffer, limit: number) {
  return bounded(new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip')), limit);
}
export function localDigestAvailable() {
  return !!globalThis.crypto?.subtle || typeof httpHash === 'function';
}
