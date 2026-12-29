import type { Point } from './plan.ts';
import size from './dimensions.json' with { type: 'json' };

// Horizontal coordinates in Y3D1 metres. Vertices are in increasing north
// order like the atlas. The surrounding ring includes the opposite bank.
export const region = { west: -490, south: -1400, pitch: 3.5, width: 637, height: 681 } as const;
export const area = { west: 196, south: -966, east: 1043, north: 245 } as const;
export const shoreDatum = size['T02.01'];

export const reliefCount = region.width * region.height;
// Signed millimetres retain even the last wet cells of the sand spit.
// The row deltas wrap as 16-bit integers. Reject the wrong grid or units.
export function readRelief(bytes: ArrayBuffer) {
  if (bytes.byteLength !== reliefCount * 2) throw new Error('Изменилась сетка рельефа Стрелки.');
  const raw = new DataView(bytes);
  const samples = new Float32Array(reliefCount);
  let mm = 0;
  for (let i = 0; i < samples.length; i++) {
    mm = (((i % region.width ? mm : 0) + raw.getInt16(i * 2, true)) << 16) >> 16;
    samples[i] = mm * 0.001;
  }
  return samples;
}
export function elevation(values: Float32Array, x: number, y: number) {
  const { west, south, pitch, width, height } = region;
  const u = (x - west) / pitch,
    v = (y - south) / pitch,
    i = Math.floor(u),
    j = Math.floor(v);
  if (!(i >= 0 && j >= 0 && i < width - 1 && j < height - 1)) return null;
  const k = i + j * width;
  const a = u - i,
    b = v - j;
  // Same southwest-to-northeast diagonal as the atlas strip.
  return (
    (1 - Math.max(a, b)) * values[k] +
    Math.min(a, b) * values[k + width + 1] +
    Math.abs(a - b) * values[k + (a > b ? 1 : width)]
  );
}

export const shoreSections = [
  { id: 'K1', origin: [846, -543], azimuth: 75, width: size['T03.01'], rise: size['T03.06'] },
  { id: 'K2', origin: [883, -687], azimuth: 75, width: size['T03.02'], rise: size['T03.07'] },
  { id: 'K3', origin: [927, -845], azimuth: 75, width: size['T03.03'], rise: size['T03.08'] },
] as const;
export const slopeSections = [
  { id: 'V1', origin: [825, -364], azimuth: 73, crest: 0.36, slope: size['T07.01'], apron: size['T07.04'] },
  { id: 'V2', origin: [781, -204], azimuth: 69, crest: 0.44, slope: size['T07.02'], apron: size['T07.05'] },
  { id: 'V3', origin: [710, -34], azimuth: 67, crest: -1.24, slope: size['T07.03'], apron: size['T07.06'] },
] as const;
export function station({ origin, azimuth }: { origin: Point; azimuth: number }, metres: number): Point {
  const a = (azimuth * Math.PI) / 180;
  return [origin[0] + Math.sin(a) * metres, origin[1] + Math.cos(a) * metres];
}
