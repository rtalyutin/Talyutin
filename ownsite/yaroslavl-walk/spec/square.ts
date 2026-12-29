import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { gunzipSync } from 'node:zlib';
import { byYear, readManifest, readMesh, readScene, validBarrier, type Highlight } from '../src/contract.ts';
import { camera, frame, radians } from '../src/camera.ts';
import { facingWalls, squareWalls } from '../src/square-walls.ts';
import { Ground } from '../src/ground.ts';
import { confirmed } from '../src/checkpoint.ts';
import { initialPosition } from '../src/session.ts';
import { World } from '../src/world.ts';
import { stopsFor } from '../src/plan.ts';
import { squareFor, squareVisit } from '../src/square.ts';
import { distance, groundField, sampleIndex, sealed, type Site } from '../src/strelka/field.ts';
import { activeIn, boundary, doorstep, lantern, rows, zones, type Point } from '../src/strelka/plan.ts';
import { scatter, tileSize } from '../src/strelka/scatter.ts';
import { furniture } from '../src/strelka/furniture.ts';
import {
  bollard,
  chainLink,
  cable,
  hangingLight,
  westPortal,
  porticoLight,
} from '../src/strelka/fixtures.ts';
import { bunch, fallenLeaf, gravel, root, rosette, twig } from '../src/strelka/flora.ts';
import { stride } from '../src/strelka/geometry.ts';
import portico from '../src/strelka/portico.json' with { type: 'json' };

const rootDir = new URL('../../public/yaroslavl-walk/', import.meta.url);
const read = (name: string) => JSON.parse(readFileSync(new URL(name, rootDir), 'utf8'));
const manifest = readManifest(read('walk.json'), 'web');
const scene = (year: Highlight) => readScene(read(byYear(year, 'scene.json')), year);
const old = scene(1911);
const result = squareFor(old, manifest);
assert.ok(result);
const { barriers, field, fixtures, terrain } = result;
const ground = new Ground(old.heights, old.bounds, [...old.barriers, ...barriers]);

test('only complete outward-facing wall pairs can mask the far side of the square', () => {
  const file = readFileSync(new URL('mesh.bin.gz', rootDir));
  const bytes = gunzipSync(file, { maxOutputLength: old.byteLength });
  const mesh = readMesh(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), old);
  const epoch = { ...old, place: manifest.calendar[1911] };
  const sides = squareWalls(epoch, mesh);
  assert.equal(sides.length, 8);
  assert.deepEqual(squareWalls({ ...epoch, barriers: [] }, mesh), []);
  assert.deepEqual(squareWalls({ ...epoch, draws: old.draws.filter((d) => !d.cull) }, mesh), []);
  const sections = old.barriers.flatMap((b) => ('points' in b && b.opaque ? b.opaque : []));
  const view = camera({ x: 721.78, z: 345.88, y: 22.49, yaw: -20 * radians, pitch: 0.75 * radians }, 16 / 9);
  const submitted = (walls: typeof sides) =>
    Object.values(frame(old.draws, view, walls))
      .flat()
      .reduce((n, d) => n + d.length * d.count, 0);
  const facing = facingWalls(view.eye, sections, sides);
  assert.ok(submitted(facing) < submitted(sections) * 0.8);
  for (const wall of sides) {
    const [x, z, u, v] = wall;
    const opposite = facingWalls([x + u - view.eye[0], view.eye[1], z + v - view.eye[2]], [], [wall]);
    assert.notEqual(facing.includes(wall), opposite.length > 0);
  }
  const moved = mesh.instances.slice(0, 8);
  moved[0] += 2;
  assert.deepEqual(squareWalls(epoch, { ...mesh, instances: moved }), []);
  assert.deepEqual(squareWalls(epoch, { ...mesh, normals: new Int8Array(mesh.normals.length) }), []);
  // Remove every other triangle. A half wall must never acquire the
  // original depth silhouette.
  for (const d of old.draws)
    if (d.cull)
      for (let i = d.start; i + 6 <= d.start + d.length; i += 6)
        mesh.indices.fill(mesh.indices[i], i + 3, i + 6);
  assert.deepEqual(squareWalls(epoch, mesh), []);
});

test('one summer interval, unique anchored polygons and no inferred use in other years', () => {
  assert.equal(manifest.years.length, 312);
  assert.deepEqual(manifest.years.filter(activeIn), [1911]);
  const all = [...zones, ...rows, doorstep, lantern];
  assert.equal(new Set(all.map(({ id }) => id)).size, all.length);
  for (const item of all) {
    assert.deepEqual([item.from, item.to], [1911, 1912]);
    assert.ok(item.sources.length && item.note.length, item.id);
  }
  for (const { points, width, id } of zones) {
    let signed = 0;
    for (let i = width ? 1 : 0; i < points.length; i++) {
      const [x, y] = points.at(i - 1)!;
      const [u, v] = points[i];
      assert.ok(Math.hypot(u - x, v - y) > 0.1, id);
      signed += x * v - y * u;
    }
    if (!width) assert.ok(signed < 0, id);
  }
  for (const year of [1962, 2026] as const) assert.equal(squareFor(scene(year), manifest), undefined);
  assert.equal(squareFor({ ...old, year: 1918 }, manifest), undefined);
  assert.equal(squareFor({ ...old, barriers: [] }, manifest), undefined);
  assert.equal(squareFor(old, { ...manifest, sites: undefined }), undefined);
  assert.deepEqual(scene(1911).barriers, old.barriers);
  assert.deepEqual(squareFor(scene(1911), manifest)?.field, field);
  assert.throws(() => furniture(() => null), /Unsupported/);
});

test('the 1911 entrance, pendant and bollards align with the active Y3D1 models', () => {
  const edition = read('../../yaroslavl-city/edition.json');
  const bytes = gunzipSync(readFileSync(new URL('../yaroslavl/city3d-layout.bin', rootDir)), {
    maxOutputLength: 20 * 1024 * 1024,
  });
  const count = edition.city.count;
  const size = bytes.readUInt32LE(0);
  assert.equal(edition.city.format, 'Y3D1');
  assert.equal(bytes.length, 4 + size + 4 * count * (edition.city.eras.length + 13));
  // The ground survey is registered to these imported models. Catch a
  // moved or rotated facade even if the new atlas itself is consistent.
  function anchor(name: 'usp-19' | 'demidov-law' | 'bell-19') {
    const id = edition.sites[name].row;
    assert.ok(Number.isInteger(id) && id > 0 && id <= count);
    const value = (column: number) => bytes.readFloatLE(4 + size + 4 * (column * count + id - 1));
    return [value(0), value(1), value(2)];
  }
  const [x, y, angle] = anchor('usp-19');
  assert.ok(Math.abs(doorstep.angle - angle) < 0.001);
  assert.ok(
    Math.hypot(x - 15.15 * Math.cos(angle) - doorstep.at[0], y - 15.15 * Math.sin(angle) - doorstep.at[1]) <
      0.05
  );
  const [u, v] = anchor('bell-19');
  assert.ok(Math.hypot(lantern.at[0] - u - 0.9, lantern.at[1] - v - 18.9) < 0.05);
  const [east, north, yaw] = anchor('demidov-law');
  for (const row of rows.filter((row) => row.id.startsWith('portico-'))) {
    for (const [a, b] of [row.a, row.b]) {
      const setback = (east - a) * Math.sin(yaw) + (b - north) * Math.cos(yaw);
      assert.ok(Math.abs(setback - 16.65) < 0.1, row.id);
    }
  }
});

test('the square bookmark, every old stop and the active approaches admit a walking body', () => {
  const visit = squareVisit('#sobornaya-1911');
  assert.ok(visit);
  assert.equal(visit.year, 1911);
  assert.equal(squareVisit('#sobornaya-1911&year=2026'), undefined);
  for (const { view } of [...stopsFor(manifest, 1911), visit]) {
    assert.equal(ground.landing(view.x, view.z).kind, 'kept');
  }
  // Walk each axis in substeps including the gaps in the chains. The last
  // metres against a closed entrance are checked separately below.
  const walks = zones.filter((z) => z.width).map((z) => ({ id: z.id, points: z.points }));
  for (const path of portico.ways)
    if (path.cover !== 'verge') {
      walks.push({ id: path.id, points: path.points.map(([x, y]): Point => [x, y]) });
    }
  for (const { id, points } of walks) {
    let [x, y] = points[0];
    // The west end of the cart track also serves the larger atlas.
    // This camera is confined to the smaller, independent walk.
    if (x < ground.area[0]) {
      const west = ground.area[0] + 1;
      y += ((points[1][1] - y) * (west - x)) / (points[1][0] - x);
      x = west;
    }
    const start = ground.safe(x, -y);
    assert.ok(start, id);
    let at = start;
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i];
      const dx = a - at.x,
        dz = -b - at.z;
      const steps = Math.ceil(Math.hypot(dx, dz) / 0.21);
      const end = i === points.length - 1;
      const stopShort = end ? ({ cathedral: 0.45, through: 1.4, carriage: 0.95, entrance: 0.4 }[id] ?? 0) : 0;
      for (let j = 0; j < steps - Math.ceil(stopShort / 0.21); j++) {
        const next = ground.move(at, dx / steps, dz / steps);
        assert.equal(next.limit, null, `${id} at ${at.x}, ${at.z} blocked by ${next.object}`);
        at = next;
      }
    }
  }
});

test('solid objects protect their full footprint, including landings inside the stairs', () => {
  assert.ok(barriers.every(validBarrier));
  assert.ok(barriers.every((b) => old.barriers.some((s) => s.id === b.id)));
  for (const item of [...fixtures.posts, fixtures.pole, fixtures.lamp!]) {
    const [x, y, z] = item.point;
    assert.equal(terrain.level(x, y), z);
    assert.ok(distance(boundary.points, x, y, true) > 0);
    assert.equal(ground.safe(x, -y), null);
    assert.ok(field.blocked[sampleIndex(x, y)]);
  }
  // Sample the perimeter too. A supported centre alone would miss a
  // footing overhanging a drop or a tread sunk into a sloping approach.
  for (const [x, y, radius] of fixtures.feet) {
    const height = terrain.level(x, y);
    assert.notEqual(height, null);
    for (let k = 0; k < 8; k++) {
      const angle = (k * Math.PI) / 4;
      const rim = terrain.level(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
      assert.ok(height !== null && rim !== null && Math.abs(rim - height) < 0.06);
    }
  }
  for (const [u, v] of fixtures.steps) {
    const height = terrain.level(u, v);
    assert.ok(height !== null && Math.abs(height - fixtures.portal.point[2]) < 0.05);
  }
  const [a, , b] = fixtures.steps;
  const x = (a[0] + b[0]) / 2,
    z = -(a[1] + b[1]) / 2;
  assert.equal(ground.safe(x, z), null);
  const landed = ground.landing(x, z);
  assert.equal(landed.kind, 'moved');
  assert.ok(ground.safe(landed.foot.x, landed.foot.z));
  const { spans } = fixtures;
  assert.equal(
    spans.length,
    rows.reduce((n, r) => n + (r.linked ? r.spans : 0), 0)
  );
  for (const { centre, links, line } of spans) {
    const [x, y] = centre;
    assert.equal(ground.safe(x, -y), null);
    assert.ok(links.length > line.length);
    for (const link of [...links, ...line]) {
      const [u, v, h] = link.point;
      const level = terrain.level(u, v);
      assert.ok(level !== null && h - level > 0.25 && h - level < 0.88);
    }
  }
});

test('a valid earlier save under a new post moves locally without accepting an incorrect support', () => {
  const [x, y] = fixtures.pole.point;
  const checkpoint = confirmed(new World(old, { x, z: -y, yaw: 0.71, pitch: 0.1 }), manifest);
  const patched = { ...old, barriers: [...old.barriers, ...barriers] };
  const visit = initialPosition(patched, result, checkpoint, manifest, 1.8);
  assert.ok(visit.restored);
  assert.ok(visit.message);
  const at = visit.world.pose;
  assert.ok(ground.safe(at.x, at.z));
  assert.ok(Math.hypot(at.x - x, at.z + y) < 0.55);
  assert.deepEqual([at.yaw, at.pitch], [checkpoint.yaw, checkpoint.pitch]);
  const forged = initialPosition(
    patched,
    result,
    { ...checkpoint, level: checkpoint.level + 1 },
    manifest,
    1.8
  );
  assert.equal(forged.restored, false);
  assert.deepEqual(forged.world.pose, initialPosition(patched, result, undefined, manifest, 1.8).world.pose);
});

test('the material, exclusion masks and deterministic grass use the same metre grid', () => {
  const pos = (x: number, y: number) => sampleIndex(x, y) * 4;
  assert.equal(sampleIndex(619.9, -325), -1);
  assert.equal(field.data[pos(622, -333) + 3], 0);
  assert.ok(field.data[pos(721, -343)] < 20);
  assert.ok(field.data[pos(721, -343) + 1] > 145);
  assert.ok(field.data[pos(710, -329)] > 95);
  assert.ok(field.data[pos(667, -280.4) + 2] < 45);
  assert.ok(field.data[pos(661, -263)] > 85);
  assert.equal(field.data[pos(661, -255.6)], 0);
  const tile = (x: number, y: number, small = false) =>
    scatter(terrain, field, Math.floor(x / tileSize), Math.floor(y / tileSize), small);
  const lawn = tile(711, -329);
  assert.ok(lawn.length > 100);
  assert.deepEqual(lawn, tile(711, -329));
  const limited = tile(711, -329, true);
  assert.ok(limited.length < lawn.length);
  const tx = Math.floor(711 / tileSize),
    ty = Math.floor(-329 / tileSize);
  for (const compact of [false, true])
    for (const min of [14, 21] as const) {
      const far = scatter(terrain, field, tx, ty, compact, min);
      // Far tiles must contain the same objects as the near pass at the
      // same seed. Crossing a cache boundary cannot move a visible clump.
      const expected = (compact ? limited : lawn).filter((p) => p.range > min);
      assert.ok(expected.length > 0 && expected.length < lawn.length);
      assert.equal(far.length, expected.length);
      assert.deepEqual(far, expected);
    }
  const full = new Set(lawn.map((item) => JSON.stringify([item.kind, item.point, item.size])));
  assert.ok(limited.every((p) => full.has(JSON.stringify([p.kind, p.point, p.size]))));
  for (const item of [...lawn, ...tile(721, -343), ...tile(704, -276), ...tile(667, -280)]) {
    const [x, y, z] = item.point;
    assert.equal(terrain.level(x, y), z);
    if (item.kind !== 'root') assert.ok(!field.blocked[sampleIndex(x, y)]);
    assert.ok(z > 0.35);
  }
  const site: Site = {
    stems: [],
    walls: [
      [
        [704, -336],
        [704, -332],
        [707, -332],
        [707, -336],
      ],
    ],
    ways: [],
    verge: [],
    level: (x) => (x < 704 ? null : x > 709 ? 0 : 12),
  };
  const mask = groundField(site, []);
  for (const x of [702, 706, 711]) assert.ok(mask.blocked[sampleIndex(x, -334)]);
  assert.equal(mask.data[pos(711, -334) + 3], 0);
});

test('a diagonal lane also excludes placements in the overlapping corner of a soil texel', () => {
  // The axis is 1.26 m from the centre of a 40 cm texel. The lane
  // extends 1 m either side and crosses the north-east corner.
  const x = 709,
    y = -333.8;
  const a = x + 1.26 * Math.SQRT1_2,
    b = y + 1.26 * Math.SQRT1_2;
  const axis: Point[] = [
    [a - 2, b + 2],
    [a + 2, b - 2],
  ];
  const site: Site = {
    level: () => 12,
    stems: [],
    walls: [],
    verge: [],
    ways: [{ points: axis, width: 2 }],
  };
  const layer = groundField(site, []);
  const corner: Point = [x + 0.195, y + 0.195];
  assert.ok(distance(axis, ...corner) < 1 && distance(axis, x, y) > 1);
  assert.equal(sampleIndex(...corner), sampleIndex(x, y));
  assert.ok(layer.blocked[sampleIndex(...corner)] & sealed);
  assert.equal(layer.blocked[sampleIndex(x - 0.4, y)], 0);
});

test('a root cannot bridge a sealed strip, water or an unsupported hollow', () => {
  const [x, y] = [709, -334];
  const tile = [Math.floor(x / tileSize), Math.floor(y / tileSize)] as const;
  const site: Site = { level: () => 12, stems: [[x, y, 0.52]], walls: [], ways: [], verge: [] };
  const layer = groundField(site, []);
  const roots = () => scatter(site, layer, ...tile, false).filter((p) => p.kind === 'root');
  const all = roots();
  assert.ok(all.length >= 3);
  const longest = all.toSorted((a, b) => b.size[0] - a.size[0])[0];
  const u = Math.cos(longest.yaw) * longest.size[0],
    v = Math.sin(longest.yaw) * longest.size[0];
  const mid = sampleIndex(x + u / 2, y + v / 2);
  assert.notEqual(mid, sampleIndex(x, y));
  assert.notEqual(mid, sampleIndex(x + u, y + v));
  const old = layer.blocked[mid];
  layer.blocked[mid] |= sealed;
  const retained = () => roots().some((p) => p.yaw === longest.yaw);
  assert.equal(retained(), false);
  layer.blocked[mid] = old;
  assert.ok(retained());
  for (const height of [0, null, 11.93]) {
    site.level = (a, b) => (sampleIndex(a, b) === mid ? height : 12);
    assert.equal(retained(), false);
  }
});

test('every mesh has non-degenerate triangles, finite local coordinates and unit normals', () => {
  const meshes = [
    chainLink(),
    cable(),
    porticoLight(),
    gravel(),
    fallenLeaf(),
    twig(),
    root(),
    rosette(),
    bunch(true, true),
  ];
  for (const detail of [false, true])
    meshes.push(bollard(detail), westPortal(detail), hangingLight(detail), bunch(detail));
  for (const mesh of meshes) {
    const data = mesh.data;
    assert.ok(data.length > 0 && data.every(Number.isFinite));
    assert.equal(data.length % (3 * stride), 0);
    for (let i = 0; i < data.length; i += stride) {
      assert.ok(Math.abs(Math.hypot(data[i + 3], data[i + 4], data[i + 5]) - 1) < 1e-6);
    }
  }
});

test('T17 shows the five documented spans on six supports and keeps an open end', () => {
  assert.equal(fixtures.spans.length, 5);
  const links = rows.filter((q) => q.linked);
  assert.equal(links.length, 1);
  const { a, b } = links[0];
  const distance = Math.hypot(b[0] - a[0], b[1] - a[1]);
  assert.ok(Math.abs(distance / 5 - 4.017) < 1e-5);
  for (const near of [true, false]) {
    const shape = bollard(near).data;
    let top = -Infinity;
    for (let i = 2; i < shape.length; i += stride) top = Math.max(top, shape[i]);
    assert.ok(Math.abs(top * fixtures.posts[0].size[2] - 0.75) < 1e-5);
  }
  for (const span of fixtures.spans) {
    const [x, y, z] = span.centre;
    assert.ok(Math.abs(z - terrain.level(x, y)! - 0.344) < 0.04);
  }
  const x = b[0] + (b[0] - a[0]) / distance,
    y = b[1] + (b[1] - a[1]) / distance;
  assert.ok(ground.safe(x, -y));
});
