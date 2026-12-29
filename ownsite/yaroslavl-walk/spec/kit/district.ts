import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { readManifest, readScene, readMesh } from '../../src/contract.ts';
import { readDistrict } from '../../src/strelka/district.ts';
import { elevation } from '../../src/strelka/relief.ts';
import { alignWalk } from '../../src/summer.ts';
import { squareFor } from '../../src/square.ts';
import { Ground } from '../../src/ground.ts';
import { layout } from '../../src/layers.ts';

const directory = new URL('../../../public/yaroslavl-walk/', import.meta.url);
const bytes = (name: string) => readFileSync(new URL(name, directory));
const object = (name: string) => JSON.parse(bytes(name).toString());
export const raw = (name: string) => {
  const data = gunzipSync(bytes(name));
  return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
};
export const manifest = readManifest(object('walk.json'), 'web');
export const district = readDistrict(raw('district.bin.gz'));
export const level = (x: number, y: number) => {
  const z = elevation(district.values, x, y);
  if (z == null) throw new RangeError('Outside the city');
  return z;
};

export async function activeInPlan(year: 1910 | 1911) {
  const entry = manifest.calendar[year];
  const plan: unknown = JSON.parse(new TextDecoder().decode(raw(entry.plan)));
  return (await layout(plan, year, entry, manifest.zone.bounds)).active;
}

export function original() {
  const scene = readScene(object('scene.json'), 1911);
  scene.place = manifest.calendar[1911];
  const mesh = readMesh(raw('mesh.bin.gz'), scene);
  return { scene, mesh };
}

export function assembled() {
  const { scene, mesh } = original();
  const { heights, bounds, barriers } = scene;
  alignWalk(scene, mesh, district);
  const square = squareFor(scene, manifest, { heights, bounds, barriers });
  if (!square) throw new Error('Missing 1911 site');
  scene.barriers.push(...square.barriers);
  const ground = new Ground(scene.heights, scene.bounds, scene.barriers);
  return { scene, mesh, ground, square };
}
