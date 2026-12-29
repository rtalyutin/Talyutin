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
import { stride } from '../src/strelka/geometry.ts';
import { inscription, intercolumniation, lyceumColumns } from '../src/strelka/lyceum.ts';
import { boundary, zones, rows, postRadius, type Point } from '../src/strelka/plan.ts';
import { roads } from '../src/strelka/paving.ts';
import { level } from './kit/district.ts';
import survey from '../research/register.json' with { type: 'json' };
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
  const squarePaths = zones.filter((z) =>
    ['school', 'carriage', 'cathedral', 'bypass', 'south'].includes(z.id)
  );
  const links = roads(level).filter(({ name }) =>
    [
      'crossing',
      'approach',
      'garden-cross',
      'garden-side',
      'cape-path',
      'volga-link',
      'kotorosl-link',
      'terrace',
    ].includes(name)
  );
  assert.equal(squarePaths.length, 5);
  assert.equal(links.length, 11);
  for (const lane of [...squarePaths, ...links]) {
    const id = 'id' in lane ? lane.id : lane.name;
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

test('T15 · back colonnade, slope and stack projection on the commissioned model', () => {
  const { mesh } = tile(raw('cal-model-demidov-law.bin.gz'));
  const axes = new Set<number>();
  const roof: Point[] = [];
  let stack = 0;
  for (let i = 0; i < mesh.xyz.length; i += 3) {
    const u = mesh.xyz[i],
      v = -mesh.xyz[i + 2],
      z = mesh.xyz[i + 1];
    if (Math.abs(u) < 16 && v < -8.7 && z > 4 && z < 11.75) axes.add(Math.round(u / 1.8 - 0.5));
    const finish = mesh.normals[(i / 3) * 4 + 3];
    // A transverse section through an ordinary roof seam misses both
    // the raised pediment and the caps of the flues.
    if (finish === 5 && Math.abs(u) > 25 && Math.abs(u) < 28 && z > 13.7) roof.push([v, z]);
    if (v > 1.91 && v < 3.2 && z > 17) stack = Math.max(stack, z);
  }
  assert.equal(axes.size, 12);
  const check = (id: keyof typeof size, n: number) => {
    const row = survey.parameters[id];
    assert(n >= row.minimum && n <= row.maximum, id + ' ' + n);
  };
  check('T15.01', (Math.max(...axes) - Math.min(...axes)) * 1.8);
  const [v, z] = roof.reduce((a, b) => (a[0] < b[0] ? a : b));
  const [u, h] = roof.reduce((a, b) => (a[1] > b[1] ? a : b));
  const grade = (h - z) / (u - v);
  check('T15.05', (Math.atan(grade) * 180) / Math.PI);
  check('T15.06', stack - (h - (2.55 - u) * grade));
  assert(!Object.hasOwn(size, 'T15.04'));
});
test('T18 · repeat the D22 area and both D03 conflicts before measuring clearance in the scene', () => {
  const area = boundary.points.reduce((sum, [x, y], i) => {
    const [a, b] = boundary.points.at(i - 1)!;
    return sum + (x * b - y * a) / 2;
  }, 0);
  assert.equal(area, survey.parameters['T18.01'].nominal);
  const path = zones.find((z) => z.id === 'school')!.points;
  const outline = survey.contours['Z05-01'].map(([x, y]): Point => [x, y]);
  const trial = survey.parameters['T18.06'];
  for (const [dx, dy, target] of [
    [0, 0, trial.minimum],
    [9.8876, 15.3076, trial.maximum],
  ]) {
    let inside = 0;
    for (let i = 1; i < path.length; i++) {
      const [x, y] = path[i - 1],
        [u, v] = path[i];
      const length = Math.hypot(u - x, v - y);
      const n = Math.ceil(length / 0.002);
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n;
        if (distance(outline, x - dx + t * (u - x), y - dy + t * (v - y), true) > 0) inside += length / n;
      }
    }
    assert(Math.abs(inside - target) < 0.009, inside + ' vs ' + target);
  }
});

test('T13–T15 · the streaming atlas keeps the shafts separated in four groups at walking speed', () => {
  const shafts = lyceumColumns();
  assert(shafts.count <= 8000, String(shafts.count));
  const coords = shafts.data;
  const rows = new Map<number, Set<number>>();
  for (let k = 0; k < coords.length; k += stride) {
    const x = coords[k],
      y = coords[k + 1],
      height = coords[k + 2];
    if (height < 1 || height > 11.8) continue;
    const row = y > 0 ? 0 : Math.abs(x) < 20 ? 1 : x < 0 ? 2 : 3;
    if (!rows.has(row)) rows.set(row, new Set());
    const centre = row > 1 ? (row === 2 ? -36.88 : 36.88) : 0;
    const pitch = [2.02, 1.8, 1.74, 1.74][row];
    const axis = Math.round((x - centre) / pitch - 0.5);
    assert(Math.abs(x - centre - (axis + 0.5) * pitch) < 0.64);
    rows.get(row)!.add(axis);
  }
  assert.deepEqual(
    [0, 1, 2, 3].map((key) => rows.get(key)?.size),
    [12, 12, 6, 6]
  );
});
