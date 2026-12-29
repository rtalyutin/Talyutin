import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { gunzipSync } from 'node:zlib';
import { camera, frame } from '../src/camera.ts';
import { confirmed, Journal, restorable } from '../src/checkpoint.ts';
import {
  byYear,
  type Box,
  type Highlight,
  type Occluder,
  readManifest,
  readScene,
  validBarrier,
} from '../src/contract.ts';
import { eyeHeight, Ground } from '../src/ground.ts';
import { layout } from '../src/layers.ts';
import { Passage } from '../src/passage.ts';
import { atlasLink, walkLink, readSight, sights } from '../src/strelka/visits.ts';
import { squareVisit } from '../src/square.ts';
import { gardenVisit, stopsFor, strelkaVisit, spreadPins } from '../src/plan.ts';
import { atPosition } from '../src/session.ts';
import { arrive, World } from '../src/world.ts';

const root = new URL('../../public/yaroslavl-walk/', import.meta.url);
const read = (name: string) => readFileSync(new URL(name, root));
const manifest = readManifest(JSON.parse(read('walk.json').toString()), 'web');
const scene = (year: Highlight) => readScene(JSON.parse(read(byYear(year, 'scene.json')).toString()), year);
const old = scene(1911);
const park = scene(1962);
const town = scene(2026);
const site = { x: 756.16, z: 316.54, yaw: -0.5, pitch: 0.1 };

test('only boxes entirely hidden by intact masonry can be omitted from the main view', () => {
  const view = camera({ x: 0, y: 2, z: 0, yaw: 0, pitch: 0 }, 1.6);
  const segment: Occluder = [-3, -5, 3, -5, 0.1, 4];
  const barrier = {
    id: 1,
    points: [
      [-3, -5],
      [3, -5],
      [3, -4],
      [-3, -4],
    ],
    opaque: [segment],
  };
  assert.ok(validBarrier(barrier));
  assert.ok(!validBarrier({ ...barrier, opaque: [[-3, -5, 3, -5, 4, 0]] }));
  assert.ok(!validBarrier({ ...barrier, opaque: [] }));
  assert.ok(!validBarrier({ id: 1, circle: [0, 0, 1], opaque: [segment] }));
  const boxes: Box[] = [
    [-1, 0, -12, 1, 3, -11],
    [-1, 0, -12, 1, 8, -11],
    [5, 0, -12, 8, 2, -11],
    [-1, 0, -6, 1, 3, -4],
    [-1, 0, -4, 1, 3, -3],
  ];
  const parts = boxes.map((box, i) => ({
    pass: 'masonry' as const,
    box,
    start: 3 * i,
    length: 3,
    count: 1,
    offset: 0,
  }));
  const blocked = frame(parts, view, [segment]);
  assert.deepEqual(
    blocked.masonry.map((part) => part.start).sort((a, b) => a - b),
    [3, 6, 9, 12]
  );
  assert.equal(frame(parts, view).masonry.length, parts.length);
});

// A continuous 361 m walk from the garden, past the southern stair and
// north along the promenade to the clergy house. No map jumps or landings.
function promenade(ground: Ground, year: number) {
  let foot = ground.safe(775, 379);
  assert.ok(foot, `Garden in ${year}`);
  for (const [x, z] of [
    [775, 385],
    [805, 385],
    [823, 384],
    [829, 373],
    [819, 321],
    [815, 303],
    [809, 272],
    [797, 226],
    [772, 179],
    [758, 155],
    [728, 109],
    [730, 117],
  ]) {
    const dx = x - foot.x,
      dz = z - foot.z;
    const steps = Math.ceil(Math.hypot(dx, dz) / 0.24);
    for (let i = 0; i < steps; i++) {
      const step = ground.move(foot, dx / steps, dz / steps);
      assert.equal(step.limit, null, `Blocked in ${year} at ${step.x}, ${step.z} by ${step.object}`);
      foot = step;
    }
    assert.ok(Math.hypot(foot.x - x, foot.z - z) < 0.001);
  }
}

test('only active viewpoints are offered and the northbound route remains open from 1900', async () => {
  const plans = new Map<string, unknown>();
  const listed = new Set<string>();
  for (const year of manifest.years) {
    const item = manifest.calendar[year];
    if (!plans.has(item.plan)) plans.set(item.plan, JSON.parse(gunzipSync(read(item.plan)).toString()));
    const plan = await layout(plans.get(item.plan), year, item, manifest.zone.bounds);
    const stops = stopsFor(manifest, year);
    const opaque = plan.barriers.filter((shape) => 'opaque' in shape);
    assert.deepEqual(
      opaque.map((s) => s.id),
      item.strelka?.includes('demidov-law') ? [manifest.sites?.['demidov-law'].id] : []
    );
    const gardens = Object.entries(manifest.gardens ?? {})
      .filter(([, place]) => place.start <= year && year < place.end)
      .map(([key]) => key);
    assert.ok(gardens.length, `No dated garden in ${year}`);
    assert.deepEqual(
      stops.map(({ key }) => key),
      [...(item.strelka ?? []), ...gardens]
    );
    assert.equal(
      plan.active.some(({ id }) => id === 15063),
      false
    );
    const ground = new Ground(plan.heights, plan.bounds, plan.barriers);
    if (year >= 1900) promenade(ground, year);
    for (const { key, view } of stops) {
      listed.add(key);
      assert.ok(ground.safe(view.x, view.z), `${key} ${year}`);
      if (gardens.includes(key)) {
        assert.deepEqual(gardenVisit(manifest, `#garden=${key}&year=${year}`)?.view, view);
        continue;
      }
      assert.ok(
        plan.barriers.some((b) => b.id === manifest.sites?.[key].id),
        `${key} ${year}`
      );
    }
  }
  assert.deepEqual([...listed].sort(), Object.keys({ ...manifest.sites, ...manifest.gardens }).sort());
});

test('garden bookmarks can only select a dated, registered view', () => {
  for (const hash of [
    '#garden=green-lookout&year=1955',
    '#garden=green-lookout&year=2010',
    '#garden=green-lookout&year=1962&year=1911',
    '#garden=green-lookout&year=1962&garden=green-park',
    '#garden=green-lookout&year=1962.0',
    '#garden=demidov-law&year=1911',
    '#garden=constructor&year=2026',
  ])
    assert.equal(gardenVisit(manifest, hash), undefined);
  assert.equal(gardenVisit(manifest, '#garden=green-lookout&year=1956')?.year, 1956);
  const invalid = structuredClone(manifest);
  assert.ok(invalid.gardens);
  invalid.gardens['green-lookout'].view[1] = -1;
  assert.throws(() => readManifest(invalid, 'web'));
});

test('changing dates never mutates the plan or detaches a young tree from its collision radius', async () => {
  const year = 1962;
  const item = manifest.calendar[year];
  const plan = JSON.parse(gunzipSync(read(item.plan)).toString());
  const expected = JSON.stringify(plan);
  const planting = Object.keys(plan.growth[year])
    .map(Number)
    .find((id) => plan.barriers.some((b: { id: number; circle?: number[] }) => b.id === id && b.circle));
  assert.ok(planting);
  const id = planting;
  const factor = plan.growth[year][id];
  const row = plan.entries.find((r: unknown[]) => r[0] === id);
  const source = plan.barriers.find((b: { id: number }) => b.id === id);
  const build = () => layout(plan, year, item, manifest.zone.bounds);
  const first = await build();
  const tree = first.active.find((entry) => entry.id === id);
  assert.ok(tree);
  assert.deepEqual(
    tree.transform.slice(4, 7),
    row[4].slice(4, 7).map((v: number) => v * factor)
  );
  const obstacle = first.barriers.find((b) => b.id === id);
  assert.ok(obstacle && 'circle' in obstacle);
  assert.equal(obstacle.circle[2], source.circle[2] * factor);
  await layout(plan, 1964, manifest.calendar[1964], manifest.zone.bounds);
  assert.deepEqual(await build(), first);
  assert.equal(JSON.stringify(plan), expected);
  for (const bad of [0.44, 1, null, '0.7']) {
    plan.growth[year][id] = bad;
    await assert.rejects(build);
  }
  plan.growth[year][id] = factor;
  row[5] = { [year]: [row[4][0], row[4][2]] };
  await assert.rejects(build);
  row[5] = null;
  plan.growth[year][99999999] = 0.51;
  await assert.rejects(build);
});

test('both flights reach the old shore, the iron spans and solid walls block the walker', () => {
  const g = new Ground(old.heights, old.bounds, old.barriers);
  for (const [x, z, angle] of [
    [778, 181, -Math.atan2(27, 46)],
    [805, 392, Math.PI / 2],
  ]) {
    const dx = Math.cos(angle),
      dz = Math.sin(angle);
    let foot = g.safe(x - 3 * dx, z - 3 * dz);
    assert.ok(foot);
    const level = foot.level;
    for (let i = 0; i < 180; i++) {
      const step = g.move(foot, dx / 4, dz / 4);
      assert.equal(step.limit, null);
      foot = step;
    }
    assert.ok(level - foot.level > 16 && foot.level > 0);
    assert.ok(Math.hypot(foot.x - x - 42 * dx, foot.z - z - 42 * dz) < 0.001);
  }
  const start = g.safe(822, 310);
  assert.ok(start);
  const hit = g.move(start, 2, 0);
  assert.equal(hit.limit, 'wall');
  assert.equal(hit.object, manifest.sites?.['volga-rail'].id);
  assert.equal(g.safe(site.x, site.z), null);
  assert.equal(g.safe(703.77, 105.63), null);
});

test('the park point moves to the nearest support in 1911 and free views survive every change', () => {
  const from = new World(park, site);
  const result = arrive(old, from.pose);
  assert.equal(result.kind, 'moved');
  assert.equal(result.reason, 'wall');
  const { x, y, z, yaw, pitch } = result.world.pose;
  assert.equal(yaw, site.yaw);
  assert.equal(pitch, site.pitch);
  assert.ok(Math.hypot(x - site.x, z - site.z) < 7.3);
  const foot = result.world.ground.safe(x, z);
  assert.ok(foot);
  assert.equal(y, foot.level + eyeHeight);
  const clear = { x: 775, z: 371, yaw: 1, pitch: 0.1 };
  for (const epoch of [old, park, town]) {
    const next = arrive(epoch, clear);
    assert.equal(next.kind, 'kept');
    const { x, z, yaw, pitch } = next.world.pose;
    assert.deepEqual({ x, z, yaw, pitch }, clear);
  }
});

test('migrate only metre-compatible editions, recheck every write and ignore bad saves', () => {
  const legacy = {
    ...confirmed(new World(old), manifest),
    ...site,
    world: 'a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc',
    catalogue: '74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9',
  };
  const saves: string[] = [];
  function journal(value: unknown) {
    return new Journal(manifest, () => ({
      getItem: () => JSON.stringify(value),
      setItem: (_key, raw) => saves.push(raw),
    }));
  }
  const record = journal(legacy);
  const strelka = {
    ...legacy,
    world: '7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f',
    catalogue: 'bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b',
  };
  assert.equal(journal(strelka).read().kind, 'candidate');
  assert.equal(journal({ ...strelka, catalogue: manifest.catalogue }).read().kind, 'invalid');
  const candidate = record.read();
  assert.equal(candidate.kind, 'candidate');
  assert.equal(saves.length, 0);
  const next = atPosition(old, candidate.data);
  assert.match(next.message, /препятствие/);
  assert.equal(next.world.pose.yaw, legacy.yaw);
  assert.equal(next.world.pose.pitch, legacy.pitch);
  assert.equal(record.save(next.world), true);
  assert.equal(record.save(next.world), true);
  assert.equal(saves.length, 1);
  const current = JSON.parse(saves[0]);
  assert.equal(current.world, manifest.world);
  assert.equal(restorable(current, next.world), true);
  assert.equal(restorable({ ...current, level: -1 }, next.world), false);
  for (const field of [
    { world: '0'.repeat(64) },
    { catalogue: manifest.catalogue },
    { z: 199 },
    { year: 1919 },
    { pitch: 3 },
    { axes: 'ENU' },
    { support: 'terrain/1010' },
  ]) {
    assert.equal(journal({ ...legacy, ...field }).read().kind, 'invalid');
  }
});

test('a failed local paint and a superseded date must not change the confirmed camera', async () => {
  const original = { world: new World(old) };
  const local = atPosition(old, { x: 730, z: 117, yaw: 0, pitch: 0 }).world;
  const draws: World[] = [];
  const commits: number[] = [];
  const releases: number[] = [];
  let unblock!: () => void;
  const gate = new Promise<void>((resolve) => {
    unblock = resolve;
  });
  const passage = new Passage(original, {
    async prepare(year) {
      if (year === 1962) await gate;
      return { visit: { world: new World(year === 1962 ? park : town) }, message: '' };
    },
    nextFrame: async () => {},
    paint(visit) {
      draws.push(visit.world);
      if (visit.world === local) throw new Error('test paint failure');
    },
    release(visit) {
      releases.push(visit.world.year);
    },
    commit(visit) {
      commits.push(visit.world.year);
    },
    failed() {
      assert.fail('superseded');
    },
  });
  assert.equal(passage.reposition(local), false);
  assert.deepEqual(draws, [local, original.world]);
  assert.equal(passage.current, original);
  const late = passage.select(1962);
  assert.equal(passage.reposition(local), false);
  assert.equal(passage.select(1962), undefined);
  await passage.select(2026);
  unblock();
  await late;
  assert.equal(passage.current.world.year, 2026);
  assert.deepEqual(commits, [2026]);
  assert.deepEqual(releases, [1911, 1962]);
});

test('twelve registered viewpoints exchange orientation, never arbitrary coordinates or a year', () => {
  const query = (url: string) => new URL(url, 'https://example.org').hash;
  assert.equal(sights.length, 12);
  for (const sight of sights) {
    const [x, y, heading, tilt] = sight.view;
    for (const camera of [
      { x, y, heading, tilt },
      { x, y, heading: 175.85, tilt: -27.01 },
    ]) {
      const hash = query(walkLink(sight, camera));
      const visit = strelkaVisit(hash) ?? squareVisit(hash);
      assert(visit);
      assert.equal(visit.year, 1911);
      assert.deepEqual([visit.view.x, visit.view.z], [x, -y]);
      assert(Math.abs(visit.view.yaw - (camera.heading * Math.PI) / 180) < 1e-10);
      assert(Math.abs(visit.view.pitch + (camera.tilt * Math.PI) / 180) < 1e-10);
      const params = new URLSearchParams(query(atlasLink(sight, camera)).slice(1));
      const result = readSight(params, params.has('object') ? 'object' : 'strelka');
      assert.deepEqual(result, { sight, ...camera });
    }
    assert.equal(walkLink(sight, { x: x + 1, y, heading: 99, tilt: 70 }), walkLink(sight));
  }
  for (const invalid of [
    'constructor&year=1911',
    'tikhon-house&year=1912',
    'sandbank&year=1911&year=1911',
    'real-school&year=1911&strelka=rubleny',
    'sandbank&year=1911&camera=1,2',
    ...['NaN,5', '25,89', '3,8.0.', '1,0&look=0,0', '1e2,50', '360,0', ''].map(
      (s) => 'sandbank&year=1911&look=' + s
    ),
  ])
    assert.equal(strelkaVisit('#strelka=' + invalid), undefined, invalid);
});
test('nearby numbered pins leave both the eye and the edge readable', () => {
  const seeds = [
    [775, 370],
    [775, 370],
    [775, 358],
    [799, 378],
    [844, 368],
    [30, 30],
  ];
  const player = [775, 370];
  const pins = spreadPins(seeds, player, 850, 1140);
  assert.equal(pins.length, seeds.length);
  for (const [i, [x, y]] of pins.entries()) {
    assert(x >= 29 && x <= 821 && y >= 29 && y <= 1111);
    for (const [a, b] of [player, ...pins.slice(0, i)]) assert(Math.hypot(x - a, y - b) > 62.99);
  }
});
