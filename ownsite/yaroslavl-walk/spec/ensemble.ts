import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import test from 'node:test';
import { readManifest, readScene, readMesh, type Vec2 } from '../src/contract.ts';
import { tile } from '../src/layers.ts';
import { alignWalk, shell } from '../src/summer.ts';
import { readDistrict } from '../src/strelka/district.ts';
import { World } from '../src/world.ts';
import { squareFor } from '../src/square.ts';
import { belfry, belfryHeight, atLyceum } from '../src/strelka/alignment.ts';
import { distance } from '../src/strelka/field.ts';
import { inscription, intercolumniation } from '../src/strelka/lyceum.ts';
import { zones, rows, postRadius, type Point } from '../src/strelka/plan.ts';
import size from '../src/strelka/dimensions.json' with { type: 'json' };

const root = new URL('../../public/yaroslavl-walk/', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, root));
const raw = (file: string) => {
  const data = gunzipSync(read(file));
  return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
};
const manifest = readManifest(JSON.parse(read('walk.json').toString()), 'web');
const source = manifest.calendar[1911];
const scene = readScene(JSON.parse(read('scene.json').toString()), 1911);
const mesh = readMesh(raw('mesh.bin.gz'), scene);
scene.place = source;
alignWalk(scene, mesh, readDistrict(raw('district.bin.gz')));
const square = squareFor(scene, manifest);
assert.ok(square);
scene.barriers.push(...square.barriers);

test('the 1911 shell resolves the wing, two deeper ends, three window courses and twelve shafts', () => {
  const { mesh } = tile(raw('cal-model-demidov-law.bin.gz'));
  const axes = new Set<number>(),
    courses = new Set<number>(),
    edges = new Set<number>();
  const ends = [[], [], []] as number[][];
  let left = Infinity,
    right = -Infinity,
    ridge = 0;
  for (let k = 0; k < mesh.xyz.length; k += 3) {
    const u = mesh.xyz[k],
      v = -mesh.xyz[k + 2],
      z = mesh.xyz[k + 1];
    left = Math.min(u, left);
    right = Math.max(u, right);
    ridge = Math.max(z, ridge);
    const x = Math.abs(u);
    if (z > 0.5 && z < 12 && x > 15 && x < 42) ends[x < 30 ? 1 : u < 0 ? 0 : 2].push(v);
    if (v > 11.2 && z > 4 && z < 11.75) axes.add(Math.round(u / intercolumniation - 0.5));
    // Class 6 is the actual glazing. Count the two jambs, not the
    // triangles, and only on the visitor's right of the inscription.
    if (v > 9 && u < -12 && mesh.normals[(k / 3) * 4 + 3] === 6) {
      courses.add(Math.round(z * 100));
      if (z > 9) edges.add(Math.round(u * 100));
    }
  }
  assert.ok(Math.abs(right - left - 90.57) < 0.001);
  assert.deepEqual(
    ends.map((a) => Math.round((Math.max(...a) - Math.min(...a)) * 100)),
    [2227, 1684, 2227]
  );
  assert.ok(ridge > 16 && ridge < 21);
  assert.deepEqual(
    [...courses].sort((a, b) => a - b),
    [62, 236, 411, 725, 1002, 1210]
  );
  assert.ok(edges.size >= 30);
  assert.equal(axes.size, size['T14.01']);
  assert.equal(inscription, 'ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ');
});

test('the plinth-to-cross survey and the collision body move together without moving another date', () => {
  const tower = scene.place?.belfry;
  assert.ok(tower);
  assert.equal(source.belfry?.x, 694);
  assert.ok(Math.abs(Math.hypot(tower.x - 719, tower.z - 282) - size['T16.02']) < 1e-5);
  const walls = shell(scene.draws, belfry, 9.33, 9.33, 13272);
  let min = Infinity,
    max = -Infinity;
  for (const d of walls)
    for (let k = d.start; k < d.start + d.length; k++) {
      const v = mesh.xyz[mesh.indices[k] * 3 + 1];
      min = Math.min(min, v);
      max = Math.max(max, v);
    }
  assert.ok(Math.abs(max - min - belfryHeight) < 0.001);
  assert.ok(Math.abs(min - square!.terrain.level(...belfry)!) < 0.001);
  const world = new World(scene, { x: 641, z: 285, yaw: 0, pitch: 0 });
  assert.equal(world.ground.safe(tower.x, tower.z), null);
  assert.ok(world.ground.safe(694, 309));
  const [a, b] = [rows[1].b, rows[2].a];
  assert.ok(Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1]) - 2 * postRadius - size['T14.07']) < 1e-6);
  assert.ok(world.ground.safe(a[0] / 2 + b[0] / 2, -a[1] / 2 - b[1] / 2));
  const [x, y] = atLyceum(0, 10.5);
  assert.equal(world.ground.safe(x, -y), null);
  assert.equal(world.ground.safe(683.515, 327.275), null);
});

// Exact for disjoint segments. Also check the interiors so a crossing
// with all four vertices outside cannot be missed.
function gap(line: readonly Point[], ring: Vec2[]) {
  let nearest = Math.min(...ring.map(([x, y]) => distance(line, x, y)));
  for (let i = 1; i < line.length; i++) {
    const [x, y] = line[i - 1],
      [u, v] = line[i];
    const n = Math.ceil(Math.hypot(u - x, v - y) / 0.05);
    for (let j = 0; j <= n; j++)
      nearest = Math.min(nearest, -distance(ring, x + ((u - x) * j) / n, y + ((v - y) * j) / n, true));
  }
  return nearest;
}

test('entire approach including rounded ends stays outside façades, risers and posts', () => {
  for (const id of ['school', 'carriage', 'cathedral', 'bypass', 'south']) {
    const lane = zones.find((z) => z.id === id)!;
    for (const b of scene.barriers) {
      const edge =
        'points' in b
          ? gap(
              lane.points,
              b.points.map(([x, z]) => [x, -z])
            )
          : distance(lane.points, b.circle[0], -b.circle[1]) - b.circle[2];
      assert.ok(edge >= lane.width / 2, id + ' / ' + b.id + ' margin ' + (edge - lane.width / 2));
    }
  }
});
