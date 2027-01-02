import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { type Box, foliage, readScene, type Scene, type Vec2 } from '../src/contract.ts';
import { type Ground, groundLevel, radius } from '../src/ground.ts';
import { chapterFor } from '../src/history.ts';
import { houseHistory } from '../src/house156/history.ts';
import { bearing, walls } from '../src/house156/placement.ts';
import { at, centre, houseName, houseRow, standing, walkLink } from '../src/house156/site.ts';
import { attachHouse } from '../src/house156/walk.ts';
import { assemble, include, layout, type Layout, tile, type Tile } from '../src/layers.ts';
import { houseVisit, mapStops } from '../src/plan.ts';
import { confirmed } from '../src/checkpoint.ts';
import { initialPosition } from '../src/session.ts';
import { arrive, World } from '../src/world.ts';
import { manifest, raw } from './kit/district.ts';

const visit = (year: number) => houseVisit(manifest, new URL(walkLink(year), 'https://talyutin.ru').hash);

test('the find is near the SE cellar wall and the assumed entrance faces SW', () => {
  // Native pixels on the MSAI 34 overview, fig. 1. See docs/yaroslavl-house156.md.
  const x = 306.63151 + 0.35612177 * 1020 - 0.01222533 * 348;
  const y = -27.21528 - 0.01222533 * 1020 - 0.35612177 * 348;
  const shift = (3 - (2 * (423 - 391)) / 111) / Math.SQRT2;
  assert.deepEqual(centre, [Math.round(x - shift), Math.round(y + shift)]);
  const [east, north] = at(2.4, 0);
  assert(Math.hypot(east - x, north - y) < 0.2);
  assert(walls[1].every(([u, v]) => u < centre[0] && v < centre[1]));
  assert.deepEqual(manifest.years.filter(standing), [1225, 1230, 1235]);
  assert.equal(houseVisit(manifest, '#year=1225&object=18035'), undefined);
});

test('only exact house slices offer a visit, while the 1238 chapter still explains the cellar', () => {
  assert.deepEqual(manifest.years.filter(visit), [1225, 1230, 1235]);
  for (const year of [1225, 1230, 1235]) {
    const stop = visit(year);
    assert.equal(stop?.year, year);
    assert.equal(stop?.key, String(houseRow));
    const chapter = chapterFor(manifest, year);
    assert.ok(chapter.story.includes(houseHistory(year).caption));
    assert.match(chapter.route, /Подойдите к углу сруба/);
  }
  for (const year of [1224, 1226, 1237, 1238, 1240, 2026]) assert.equal(visit(year), undefined);
  const ruined = chapterFor(manifest, 1238);
  assert.match(ruined.story, /дом был разрушен.*Позднее.*в его погребе захоронили погибших/);
  assert.match(ruined.story, /участок.*неизвестно/);
  assert.doesNotMatch(ruined.route, /дом с погребом|сруб/i);
  assert.doesNotMatch(chapterFor(manifest, 2026).story, /погреб|захоронени/);
});

function separation(plan: Layout, layers: Tile[], house: Tile) {
  const box = house.base[0].box;
  const models = new Map(
    layers.flatMap((layer) =>
      [...layer.prototypes].map(([key, draws]) => [key, { mesh: layer.mesh, draws }] as const)
    )
  );
  for (const { id, key, transform } of plan.active) {
    const model = models.get(key);
    assert(model);
    for (const draw of model.draws) {
      const other: Box = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
      include(other, draw.box, transform);
      const gap = (i: number) => Math.max(0, box[i] - other[i + 3], other[i] - box[i + 3]);
      if (id !== 18035) {
        assert(Math.hypot(gap(0), gap(2)) > 2 * radius, key + ' #' + id);
        continue;
      }

      // Project every indexed triangle, including both eaves, onto the hut's local +Z axis.
      // Rotation cancels for the hut itself. A positive gap separates the whole meshes.
      const [x, , z, yaw, , , sz] = transform;
      const s = Math.sin(yaw),
        c = Math.cos(yaw);
      let edge = -Infinity,
        near = Infinity;
      const points = house.mesh.xyz;
      for (const i of house.mesh.indices) {
        edge = Math.max(edge, (points[3 * i] - x) * s + (points[3 * i + 2] - z) * c);
      }
      const { indices, xyz } = model.mesh;
      for (const i of indices.subarray(draw.start, draw.start + draw.length))
        near = Math.min(near, sz * xyz[3 * i + 2]);
      assert(near - edge > 2.4, 'clearance to #18035: ' + (near - edge));
    }
  }
}

function support(plan: Layout, house: Tile) {
  const level = (x: number, y: number) => groundLevel(plan.heights, x, -y) ?? NaN;
  const floor = bearing(level);
  for (const [x, y] of walls.flat()) {
    const h = level(x, y);
    assert(h > 0 && h <= floor && floor - h < 0.27);
  }
  // Verify the actual packed bases, including the downhill side of each boulder.
  const { xyz } = house.mesh;
  const corners = new Set<string>();
  for (let i = 0; i < xyz.length; i += 3) {
    if (Math.abs(xyz[i + 1] - floor + 0.3) > 1e-4) continue;
    const x = xyz[i],
      y = -xyz[i + 2];
    assert(xyz[i + 1] < level(x, y));
    const dx = x - centre[0],
      dy = y - centre[1];
    corners.add([Math.sign(dx - dy), Math.sign(dx + dy)].join());
  }
  assert.equal(corners.size, 4);
}

function circuit(ground: Ground, x: number, z: number) {
  const start = ground.safe(x, z);
  assert(start);
  let foot = start;
  const path: Vec2[] = [
    [-6.3, -8.7],
    [6.3, -8.7],
    [6.3, 7.3],
    [-6.3, 7.3],
    [-6.3, -8.7],
  ];
  for (const [u, v] of path) {
    const [east, north] = at(u, v);
    const dx = east - foot.x,
      dz = -north - foot.z;
    const steps = Math.ceil(Math.hypot(dx, dz) / 0.4);
    for (let i = 0; i < steps; i++) {
      const next = ground.move(foot, dx / steps, dz / steps);
      assert.equal(next.limit, null, 'blocked by ' + next.object);
      foot = next;
    }
    assert(Math.hypot(foot.x - east, foot.z + north) < 1e-6);
  }
  for (const [u, v] of [
    [-2, -6],
    [2.1, -7.6],
  ]) {
    const [a, b] = at(u, v - 1),
      [c, d] = at(u, v + 0.3);
    const from = ground.safe(a, -b);
    assert(from);
    assert.equal(ground.move(from, c - a, b - d).object, houseRow);
    assert.equal(ground.safe(c, -d), null);
  }
}

test('dated walk layers keep the adjacent huts, clear the site in 1238 and return to the modern view', async () => {
  const start = visit(1225);
  assert(start);
  let pose = start.view;
  let beforeDestruction: Scene | undefined;
  for (const year of [1215, 1224, 1225, 1230, 1235, 1238, 1240, 2026]) {
    const visible = [1225, 1230, 1235].includes(year);
    const entry = manifest.calendar[year];
    const plan = await layout(
      JSON.parse(new TextDecoder().decode(raw(entry.plan))),
      year,
      entry,
      manifest.zone.bounds
    );
    const layers = [entry.ground, foliage, ...entry.layers].map((name) => tile(raw(name)));
    const count = layers.length;
    const barriers = structuredClone(plan.barriers);
    attachHouse(year, plan, layers);
    assert.equal(layers.length, count + Number(visible));
    assert.deepEqual(plan.barriers.slice(0, barriers.length), barriers);
    assert.equal(plan.barriers.length, barriers.length + (visible ? 2 : 0));
    assert.equal(plan.active.length, entry.objects);
    assert(!plan.active.some(({ id }) => id === houseRow));
    assert.deepEqual(
      plan.active.filter(({ id }) => id === 18034 || id === 18035).map((p) => p.id),
      year === 1215 ? [18034] : year === 1230 || year === 1235 ? [18035] : []
    );

    // The featured 2026 scene is baked. For calendar layers one blade is enough
    // to exercise the required meadow pass without decoding WebP in Node.
    const modern = new URL('../../public/yaroslavl-walk/' + manifest.editions[2026].scene, import.meta.url);
    const scene =
      year === 2026
        ? readScene(JSON.parse(readFileSync(modern, 'utf8')), 2026)
        : assemble(year, entry, plan, layers, [
            { id: 0, key: 'blade', transform: [650, 20, 167, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0] },
          ]).scene;
    const landing = arrive(scene, pose);
    assert.equal(landing.kind, 'kept');
    pose = landing.world.pose;
    const stops = mapStops(manifest, scene).filter((s) => s.key === String(houseRow));
    assert.equal(stops.length, Number(visible));
    assert.equal(visit(year)?.year, visible ? year : undefined);
    assert.equal(chapterFor(manifest, year).landmark === houseName, visible);
    assert.equal(scene.barriers.filter((b) => b.id === houseRow).length, visible ? 2 : 0);
    if (year !== 2026)
      assert.equal(scene.draws.filter((d) => d.pass === 'masonry' && d.offset === 0).length, Number(visible));
    const inside = arrive(scene, { ...pose, x: centre[0], z: -centre[1] });
    if (year === 1235) beforeDestruction = scene;
    if (!visible) {
      assert.equal(inside.kind, 'kept');
      if (year === 1238) {
        assert(beforeDestruction);
        const back = arrive(beforeDestruction, inside.world.pose);
        assert.equal(back.kind, 'moved');
        assert.equal(back.reason, 'wall');
        assert(back.world.ground.safe(back.foot.x, back.foot.z));
        assert.equal(back.world.pose.yaw, inside.world.pose.yaw);
      }
      continue;
    }
    assert.deepEqual(stops[0].view, start.view);
    assert.equal(inside.kind, 'moved');
    assert.equal(inside.reason, 'wall');
    assert(Math.hypot(inside.foot.x - centre[0], inside.foot.z + centre[1]) < 5.4);
    const phone = houseVisit(manifest, new URL(walkLink(year), 'https://talyutin.ru').hash, 390 / 844);
    assert(phone);
    assert.deepEqual(mapStops(manifest, scene, 390 / 844)[0].view, phone.view);
    assert.equal(arrive(scene, phone.view).kind, 'kept');
    circuit(landing.world.ground, phone.view.x, phone.view.z);
    const old = new World({ ...scene, barriers }, { ...pose, x: centre[0], z: -centre[1] });
    const checkpoint = confirmed(old, manifest);
    const resumed = initialPosition(scene, undefined, checkpoint, manifest, 1);
    assert(resumed.restored && resumed.message);
    assert.deepEqual(resumed.world.pose, inside.world.pose);
    assert(
      !initialPosition(scene, undefined, { ...checkpoint, level: checkpoint.level + 1 }, manifest, 1).restored
    );
    circuit(landing.world.ground, pose.x, pose.z);
    separation(plan, layers, layers[count]);
    support(plan, layers[count]);
  }
});
