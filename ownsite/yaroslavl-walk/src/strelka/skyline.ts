import type { Point } from './plan.ts';
import { requireData } from '../contract.ts';
import size from './dimensions.json' with { type: 'json' };

// Heights from each building's own base. Keep the existing YAR1 height
// when the survey measures only the width or the adjacent bell tower.
export const skyline = {
  resurrection: size['T33.01'],
  'proboi-19': size['T33.02'],
  elijah: size['T33.03'],
  rubleny: size['T10.03'],
  spas: null,
  chrysostom: null,
  'tikhon-19': size['T23.03'],
};
export type Church = keyof typeof skyline;
export interface Landmark {
  key: Church;
  id: number;
  centre: Point;
  angle: number;
  floor: number;
  data: ArrayBuffer;
}
export function readSkyline(input: unknown, raw: ArrayBuffer, offset: number): Landmark[] {
  const keys = Object.keys(skyline) as Church[];
  requireData(Array.isArray(input) && input.length === keys.length, 'силуэты храмов');
  const records: Landmark[] = [];
  const used = new Set<number>();
  for (const [j, key] of keys.entries()) {
    const object: unknown = input[j];
    requireData(
      object &&
        typeof object === 'object' &&
        'key' in object &&
        object.key === key &&
        'id' in object &&
        'angle' in object &&
        'centre' in object &&
        'length' in object &&
        'floor' in object,
      'ориентир'
    );
    const { id, centre, angle, floor, length } = object;
    requireData(
      typeof id === 'number' &&
        Number.isSafeInteger(id) &&
        id > 0 &&
        id < 100000 &&
        !used.has(id) &&
        Array.isArray(centre) &&
        centre.length === 2 &&
        centre.every(Number.isFinite) &&
        centre[0] > 180 &&
        centre[0] < 850 &&
        Math.abs(centre[1]) < 400 &&
        typeof angle === 'number' &&
        Number.isFinite(angle) &&
        Math.abs(angle) < 7 &&
        typeof floor === 'number' &&
        floor > 1 &&
        floor < 36 &&
        typeof length === 'number' &&
        Number.isSafeInteger(length) &&
        length > 40 &&
        length <= 600000 &&
        offset + length <= raw.byteLength,
      'привязка ориентира'
    );
    used.add(id);
    records.push({
      key,
      id,
      centre: [centre[0], centre[1]],
      angle,
      floor,
      data: raw.slice(offset, offset + length),
    });
    offset += length;
  }
  requireData(offset === raw.byteLength, 'окончание данных храмов');
  return records;
}
