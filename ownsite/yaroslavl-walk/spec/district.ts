import assert from 'node:assert/strict';
import test from 'node:test';
import { validBarrier } from '../src/contract.ts';
import { confirmed, Journal, restorable } from '../src/checkpoint.ts';
import { groundLevel, radius, stature } from '../src/ground.ts';
import { mapStops } from '../src/plan.ts';
import { World, arrive } from '../src/world.ts';
import { activeIn, type Point } from '../src/strelka/plan.ts';
import { geometry } from '../src/strelka/yar.ts';
import { supplement, tent } from '../src/strelka/supplements.ts';
import { readDistrict } from '../src/strelka/district.ts';
import { scatter, tileSize } from '../src/strelka/scatter.ts';
import { groundGLSL } from '../src/strelka/material.ts';
import { distance } from '../src/strelka/field.ts';
import { paving, pavingBytes, districtIndex } from '../src/strelka/paving.ts';
import { divided, length } from '../src/strelka/outdoors.ts';
import { shoreSections, slopeSections, station, reliefCount } from '../src/strelka/relief.ts';
import {
  passages,
  riverTurn,
  ledge,
  gate,
  descent,
  descentPath,
  clearApproaches,
} from '../src/strelka/trails.ts';
import { distantBank, contrast } from '../src/strelka/horizon.ts';
import { openRiver, floodplain } from '../src/strelka/channel.ts';
import { belfry } from '../src/strelka/alignment.ts';
import {
  gardenAt,
  gardenFrame,
  gardenGate,
  gardenLength,
  radius as halfWidth,
  pillar,
  fountain,
  crossingStation,
  avenues,
} from '../src/strelka/parade.ts';
import { replacements } from '../src/strelka/models.ts';
import { powderTower } from '../src/strelka/arsenal.ts';
import { shaft, bench, basin } from '../src/strelka/monument.ts';
import { grove, limes } from '../src/strelka/planting.ts';
import { decorated, stairMouth } from '../src/strelka/promenade.ts';
import {
  atCrossing,
  towerMargin,
  crossingCoordinates,
  bridgeCoordinates,
  bearingSurface,
  bridgeSupport,
  crossing,
  invert,
  soffit,
  span,
} from '../src/strelka/crossing.ts';
import size from '../src/strelka/dimensions.json' with { type: 'json' };
import traces from '../src/strelka/traces.json' with { type: 'json' };
import { assembled, district, level, manifest, raw, original } from './kit/district.ts';
import { alignWalk } from '../src/summer.ts';
import { squareFor } from '../src/square.ts';

const { scene, ground, square } = assembled();
const routes = passages(level);
function close(actual: number, expected: number, precision: number) {
  assert(Math.abs(actual - expected) < precision, actual + ' vs ' + expected + ' ± ' + precision);
}

test('dated relief, walls and pixel cover belong to a single bounded package', () => {
  assert.equal(activeIn(1910.99999), false);
  assert(activeIn(1911) && activeIn(1911.999));
  assert.equal(activeIn(1912), false);
  assert(district.members.size >= 90);
  assert(district.barriers.length > 500);
  assert(scene.barriers.every(validBarrier));
  assert.deepEqual(paving(level), district.paving);
  const bytes = raw('district.bin.gz');
  assert.throws(() => readDistrict(bytes.slice(0, reliefCount * 2 + pavingBytes)));
  assert.throws(() => readDistrict(bytes.slice(0, -1)));
  for (const [x, y] of [
    [719, -282],
    crossing,
    [436.2, 0.5],
    [497.3, -277],
    [337.8, 6.2],
    [892, -746],
    gate,
    ledge,
  ] as Point[]) {
    close(groundLevel(scene.heights, x, -y)!, level(x, y), 1e-8);
  }
  for (const [id, from, to] of district.retired) {
    assert(!scene.draws.some((d) => d.start >= from && d.start < to));
    assert(!scene.barriers.some((b) => b.id === id));
  }
  assert(openRiver(989, -462) && !openRiver(140, 90));
});

function changes(point: (t: number) => Point, from: number, to: number) {
  const roots: Point[] = [];
  let previous = level(...point(from));
  for (let i = 1; i <= Math.ceil((to - from) * 10); i++) {
    const t = from + i * 0.1;
    const h = level(...point(t));
    if (previous > 0 !== h > 0) roots.push(point(t - (0.1 * h) / (h - previous)));
    previous = h;
  }
  return roots;
}

// Independent D01 map-to-local transform from the checked survey matrix.
function d01(u: number, v: number): Point {
  return [
    1.650919074676 * u - 0.270706672126 * v - 3373.05990355264,
    -0.312954342715 * u - 1.58510400501 * v + 3794.200649507424,
  ];
}
test('T01–T03, T07 and T12 · measure the triangulated coast after packing', () => {
  const base = d01(2969, 2127),
    tip = d01(3014, 2371);
  close(length(tip, base), size['T01.01'], 0.002);
  close(tip[0], size['T01.02'], 0.001);
  close(tip[1], size['T01.03'], 0.001);
  close(level(...tip), 0, 0.01);
  close(level(...base), 0, 0.01);
  for (const cut of shoreSections) {
    const hits = changes((t) => station(cut, t), -122, 127);
    assert.equal(hits.length, 2, cut.id);
    close(length(hits[0], hits[1]), cut.width, 0.06);
    close(level((hits[0][0] + hits[1][0]) * 0.5, (hits[0][1] + hits[1][1]) * 0.5), cut.rise, 0.032);
    close(0.005 * size['T03.04'] * cut.width, cut.rise, 0.0001);
  }
  for (const cut of slopeSections) {
    const at = (d: number) => level(...station(cut, cut.crest + d));
    close(at(0), 16, 0.22);
    close(at(cut.slope), 5, 0.14);
    close(at(cut.slope + cut.apron), 0, 0.002);
  }
  const bank = changes((t) => station({ origin: [488, -315], azimuth: 160 }, t), 86, 224);
  assert.equal(bank.length, 2);
  close(length(bank[0], bank[1]), size['T12.01'], 0.03);
});

test('T34 · the island separates the principal channel and the eastern branch', () => {
  const water = changes((t) => d01(t, 2013), 2890, 3330);
  assert.equal(water.length, 4);
  close(length(water[0], water[1]), size['T34.01'], 0.5);
  close(length(water[2], water[3]), size['T34.02'], 1.2);
  for (let y = -850; y < 140; y += 3) {
    assert(level(1091, y) < 0, 'land bridge to the island');
  }
  assert(ground.safe(959.2, 900.5));
  assert(!ground.safe(960.965, 907.325));
  assert.equal(ground.support(981, 907), 'water');
});

test('T05 and T08 · the path heads left on both photographs and passes the two new posts', () => {
  close(level(...gate) - level(...ledge), size['T05.03'], 0.06);
  close(level(...ledge), size['T05.04'], 0.01);
  close(length(stairMouth[0], stairMouth[1]) - 0.14, size['T08.04'], 1e-6);
  close(length(decorated[0], decorated[1]), 13.50515, 0.002);
  assert.equal(size['T05.01'], size['T08.04']);
  for (const [x, y] of [
    [964, -525],
    [1016, -554],
  ]) {
    const angle = (p: Point) => Math.atan2(p[0] - x, p[1] - y);
    assert(angle(ledge) < angle(gate));
    for (const fragment of descent) assert(angle(fragment.at(-1)!) < angle(fragment[0]));
  }
  for (const [x, n] of stairMouth) assert(!ground.safe(x, -n));
  assert(ground.safe(gate[0], -gate[1]));
  for (const [x, y] of divided(descentPath, 0.1)) assert(ground.safe(x, -y));
});

test('T05 · a continuous footpath joins the flights without wheel ruts', () => {
  const [upper, lower] = descent;
  assert.deepEqual(descentPath.slice(0, upper.length), upper);
  assert.deepEqual(descentPath.slice(-lower.length), lower);
  const chord = [upper.at(-1)!, lower[0]];
  const bends = descentPath.slice(upper.length, -lower.length);
  assert(bends.some(([x, y]) => distance(chord, x, y) > size['T05.01']));
  for (const [x, y] of divided(descentPath, 0.1)) {
    const k = districtIndex(x, y) * 4;
    assert(district.paving[k + 3] > 120 && district.paving[k] < 84, `missing footpath at ${x}, ${y}`);
    assert.equal(district.paving[k + 2], 255);
    assert(clearApproaches(x, y));
  }
});

test('T25 · the 1911 arsenal stands south of the arch, clear of the descent and trees', () => {
  const tower = replacements.get('volga')!(level);
  assert.deepEqual(tower.centre, powderTower().centre, 'tower stays on the same footprint');
  assert(tower.data.length > powderTower().data.length, 'guard booth only in the 1911 model');
  const foot = tower.floor + Math.min(...tower.data.filter((_, i) => i % 4 === 2));
  for (const point of tower.walls[0]) {
    assert(crossingCoordinates(...point)[1] < -span.opening);
    assert(distance(routes.R06, ...point) > 5.17 / 2);
    assert(foot <= level(...point));
  }
  for (const obstacle of scene.barriers) {
    if (!('circle' in obstacle)) continue;
    const [x, z] = obstacle.circle;
    assert(towerMargin(...bridgeCoordinates(x, -z)) > 0.26);
  }
});

test('T25 and T26 · arch, armory and deck exclude the correct body at the same EN position', () => {
  close(span.end - span.start, size['T26.01'], 1e-8);
  close(span.clear * 2, size['T26.04'], 1e-8);
  for (const sign of [-1, 1]) {
    const u = span.edge * sign;
    const h = level(...atCrossing(u, 0));
    close(h, invert(u), 0.001);
    close(soffit(u, 0) - h, sign === 1 ? 5.9 : 4.97, 0.001);
    const support = (u: number, v: number, tier: 'ground' | 'deck') =>
      bearingSurface(...atCrossing(u, v), invert(u), radius, stature, tier);
    assert.equal(support(u, 0, 'ground'), 'ground');
    assert.equal(support(u, sign * (span.opening - radius + 0.02), 'ground'), 'wall');
    assert.equal(support(sign * (span.clear - radius + 0.02), 0, 'deck'), 'wall');
    assert.equal(support(sign * (span.clear - radius - 0.02), 0, 'deck'), 'deck');
    assert.equal(support(0, sign * 7, 'ground'), 'wall');
  }
  const [x, n] = powderTower().centre;
  assert(!ground.safe(x, -n));
  for (const dim of [true, false]) {
    const world = new World(scene, { x: crossing[0], z: -crossing[1], deck: dim, yaw: -0.31, pitch: 0.42 });
    assert.equal(world.onBridge, dim);
    const item = confirmed(world, manifest);
    assert.equal(item.support, dim ? bridgeSupport : 'terrain/1873');
    assert(restorable(item, world));
    assert(!restorable({ ...item, support: dim ? 'terrain/1873' : bridgeSupport }, world));
    assert(!restorable({ ...item, level: item.level + 0.01 }, world));
    const store = {
      value: '',
      getItem() {
        return this.value;
      },
      setItem(_k: string, v: string) {
        this.value = v;
      },
    };
    const journal = new Journal(manifest, () => store);
    assert(journal.save(world));
    const saved = journal.read();
    assert(saved.kind === 'candidate');
    const landing = arrive(scene, { ...saved.data, deck: saved.data.support === bridgeSupport });
    assert(landing.kind === 'kept');
    assert.equal(landing.world.onBridge, dim);
    assert.deepEqual(landing.world.pose, world.pose);
  }
});

test('T27 · follow R06 past the control point and stop one metre before the water', () => {
  const { edge, curve, end } = riverTurn(level);
  close(edge - 778, size['T27.02'], 0.01);
  assert.deepEqual(routes.R06.at(-1), end);
  assert(curve.every(([x, y]) => level(x, y) > 0.18));
  let closest = Infinity;
  for (let i = 0; i < 360; i++) {
    const t = (i * Math.PI) / 180;
    let a = 0,
      b = 2;
    for (let n = 0; n < 14; n++) {
      const u = (a + b) * 0.5;
      if (level(end[0] + u * Math.cos(t), end[1] + u * Math.sin(t)) > 0) a = u;
      else b = u;
    }
    closest = Math.min(closest, b);
  }
  close(closest, size['T27.04'], 0.02);
  const player = new World(scene, { x: end[0], z: -end[1], yaw: Math.PI * 0.5, pitch: 0 });
  player.step({ side: 0, straight: 1, turn: 0, tilt: 0 }, 1, 'run');
  assert.equal(player.limit, 'water');
  assert(ground.safe(player.pose.x, player.pose.z));
});

test('I03 · every original and adopted axis lies within relief coverage with a full body radius', () => {
  for (const paths of [traces, routes]) {
    assert.equal(Object.keys(paths).length, 8);
    for (const points of Object.values(paths))
      for (const [x, y] of points) {
        assert(ground.distanceToEdge(x, -y) > 0);
        assert((groundLevel(scene.heights, x, -y) ?? -1) > 0);
      }
  }
});

test('T09, T28–30 · four stands, open gate, breaks in rail and nine connected walks', () => {
  close(length(gardenGate, belfry), size['T28.03'], 0.00001);
  close(length(gardenGate, gardenAt(0, gardenLength)), size['T28.01'], 0.00001);
  close(length(gardenAt(halfWidth, 9), gardenAt(-halfWidth, 9)), size['T28.02'], 0.00001);
  close(shaft[1] - shaft[0], size['T28.04'], 0.00001);
  close(gardenFrame(...pillar)[0], 0, 1e-6);
  close(gardenFrame(...fountain)[0], 0, 1e-6);
  const a = basin(level);
  assert.equal(a.walls.length, 2);
  assert(gardenFrame(...bench())[0] < 0);
  close(length(a.walls[0][0], a.walls[0][12]), size['T29.05'], 0.00001);
  close(length(a.walls[1][1], a.walls[1][2]), size['T29.02'], 0.00001);
  for (const [x, y] of [pillar, fountain, bench(), gardenAt(halfWidth, crossingStation - 7)])
    assert(!ground.safe(x, -y));
  assert.equal(limes.length, 92);
  for (const tree of grove) {
    assert(length(tree.root, gate) - tree.width * 0.5 > size['T09.05'] / 2);
  }
  for (const {
    root: [x, y],
  } of [...limes, ...grove])
    assert(!ground.safe(x, -y));
  const groups = new Set(
    limes.map(({ root, width }) => {
      const [u, v] = gardenFrame(...root);
      assert(Math.abs(u) - width * 0.5 > size['T28.05'] * 0.5);
      assert(Math.abs(v - crossingStation) - width * 0.5 > size['T28.06'] * 0.5);
      return 2 * Number(u > 0) + Number(v > crossingStation);
    })
  );
  assert.equal(groups.size, 4);
  const { paths, crossing } = avenues();
  for (const path of [...paths, ...crossing]) {
    const [x, y] = path[0];
    let foot = ground.safe(x, -y);
    assert(foot);
    for (let i = 1; i < path.length; i++) {
      const [a, b] = path[i - 1],
        [u, v] = path[i];
      const n = Math.ceil(length(path[i - 1], path[i]) / 0.12);
      for (let k = 1; k <= n; k++) {
        const next = ground.move(foot, a + ((u - a) * k) / n - foot.x, -b - ((v - b) * k) / n - foot.z);
        assert(!next.limit);
        foot = next;
      }
    }
  }
  assert.deepEqual(routes.R01[0], gardenGate);
  assert.deepEqual(routes.R08[0], gardenGate);
});

test('T33 · three distinct skyline groups measured in the loaded walk', () => {
  for (const [x, y, h, r] of [
    [369, -13, size['T33.01'], 18.1],
    [337.8, 6.2, size['T33.02'], 20.3],
    [264.2, 198.8, size['T33.03'], 32],
  ]) {
    const selected = scene.draws.filter(
      (d) =>
        d.pass === 'masonry' &&
        !d.offset &&
        Math.abs((d.box[0] + d.box[3]) * 0.5 - x) < r * 0.5 &&
        Math.abs((d.box[2] + d.box[5]) * 0.5 + y) < r * 0.5
    );
    assert(selected.length);
    const tall = selected.reduce((a, b) => (a.box[4] > b.box[4] ? a : b));
    const bottom = tall.box[1];
    close(tall.box[4] - bottom, h, 0.025);
    close(level(x, y) - bottom, 0.19, 0.025);
    assert(!ground.safe(x, -y));
  }
});

// Slice the actual triangulation through all five onion domes. Counting
// crosses would miss a historical LOD which left the gold tips suspended.
test('T33.04 · five closed dome sections and a separate north-west tent', () => {
  const group = district.skyline.find((c) => c.key === 'resurrection')!;
  const { size, parts } = geometry(group.data);
  const section = (20.25 * 65535) / size[2];
  const edges = new Map<string, Set<string>>();
  for (const { points: p } of parts)
    for (let k = 0; k < p.length; k += 9) {
      const cut: string[] = [];
      for (let i = 0; i < 3; i++) {
        const a = k + 3 * i,
          b = k + 3 * ((i + 1) % 3);
        if (p[a + 2] > section === p[b + 2] > section) continue;
        cut.push([String(p.subarray(a, a + 3)), String(p.subarray(b, b + 3))].sort().join('/'));
      }
      if (!cut.length) continue;
      assert.equal(cut.length, 2);
      for (const [a, b] of [cut, cut.toReversed()]) edges.set(a, (edges.get(a) ?? new Set()).add(b));
    }
  const left = new Set(edges.keys());
  let components = 0;
  for (const start of left) {
    components++;
    const pending = [start];
    let n = 0;
    while (pending.length) {
      const key = pending.pop()!;
      if (!left.delete(key)) continue;
      const near = edges.get(key)!;
      assert.equal(near.size, 2);
      pending.push(...near);
      n++;
    }
    assert(n > 6);
  }
  assert.equal(components, 5);
  assert(tent[0] < -9 && tent[1] > 3);
  const apex = supplement('resurrection', level, group.floor)!;
  assert(!apex.walls.length);
  const tip = apex.data.filter((_, i) => i % 10 === 2);
  assert(Math.min(...tip) > 9 && Math.max(...tip) < size[2] && Math.max(...tip) > 26);
});

test('T36 · east bank is a distant silhouette and stays beyond the fairway', () => {
  const bank = distantBank(level);
  const villages = bank.filter((b) => b.kind === 'village');
  assert(bank.length > 200 && villages.length > 0);
  assert.deepEqual(
    distantBank(() => null),
    []
  );
  for (const {
    placement: {
      point: [x, y, z],
    },
  } of bank) {
    assert(x > 1060 && z > 0.25);
    close(level(x, y), z, 1e-5);
  }
  assert(contrast >= 0.25 && contrast <= 0.65);
  // Angular, not cadastral, occupancy from the 16:9 control camera at the spit.
  const half = Math.atan((16 / 9) * Math.tan(Math.PI / 6));
  const centre = (65 * Math.PI) / 180;
  const intervals = villages
    .map(
      ({
        placement: {
          point: [x, y],
          size: [s],
          yaw,
        },
      }) => {
        const bearing = (side: number) =>
          Math.atan2(x + side * s * Math.cos(yaw) - 922, y + side * s * Math.sin(yaw) + 440);
        const a = bearing(-8),
          b = bearing(8);
        return [Math.max(centre - half, Math.min(a, b)), Math.min(centre + half, Math.max(a, b))];
      }
    )
    .filter(([a, b]) => b > a)
    .sort(([a], [b]) => a - b);
  assert(intervals.every(([a], i) => i === 0 || a >= intervals[i - 1][1]));
  const fraction = intervals.reduce((n, [a, b]) => n + b - a, 0) / (2 * half);
  close(fraction, size['T36.03'] / 100, 0.01);
});

test('all twelve inspection points and all three existing gardens are on a dry and accessible surface', () => {
  const stops = mapStops(manifest, scene);
  assert.equal(stops.length, 15);
  assert.equal(stops.filter((s) => s.sight).length, 12);
  assert.equal(new Set(stops.map((s) => s.key)).size, stops.length);
  for (const {
    key,
    view: { x, z },
  } of stops) {
    assert.equal(ground.landing(x, z).kind, 'kept', key);
    assert(ground.distanceToEdge(x, z) > 0);
  }
});

test('a missing cathedral disables its local ensemble, never the river, garden or bridge', () => {
  const { scene, mesh } = original();
  scene.barriers = scene.barriers.filter((b) => b.id !== scene.place?.landmark?.id);
  alignWalk(scene, mesh, district);
  assert(scene.heights.district);
  assert(scene.paving);
  assert(scene.probe);
  assert.equal(scene.place?.belfry?.x, 694);
  assert(scene.issues?.missing.has('usp-19'));
  assert(scene.issues?.missing.has('bell-19'));
  assert.equal(squareFor(scene, manifest), undefined);
  assert(scene.barriers.some((b) => b.id === district.members.get('tikhon-house')![0]));
  const [x, y] = crossing;
  assert(new World(scene, { x, z: -y, yaw: 0, pitch: 0 }).onBridge);
  assert.equal(
    mapStops(manifest, scene).some((s) => s.key === 'usp-19'),
    false
  );
  assert.equal(
    mapStops(manifest, scene).some((s) => s.key === 'sandbank'),
    true
  );
});

test('a missing deck model cannot leave an invisible floor, a marker or a floating tower behind', () => {
  const { scene, mesh } = original();
  const members = new Map(district.members);
  members.delete('volga-stone');
  alignWalk(scene, mesh, { ...district, members });
  const [x, y] = crossing;
  const body = new World(scene, { x, z: -y, yaw: 0, pitch: 0 });
  assert(!body.onBridge);
  assert(scene.issues?.missing.has('volga-stone'));
  assert(scene.issues?.missing.has('volga'));
  assert.equal(
    mapStops(manifest, scene).some((s) => s.key === 'volga-stone'),
    false
  );
  assert(squareFor(scene, manifest));
});

test('T12 · sparse low grass lies inside Z04-20 above the broken strip of bare ground', () => {
  const tiles = (compact: boolean) => {
    const field = [];
    for (let x = 68; x < 78; x++)
      for (let y = -82; y < -63; y++) field.push(...scatter(square.terrain, square.field, x, y, compact));
    return field;
  };
  const full = tiles(false);
  assert(full.length > 420 && full.length < 0.25 * tileSize ** 2 * 190, String(full.length));
  assert.deepEqual(full, tiles(true));
  for (const {
    kind,
    point: [x, y, z],
    size: [, , h],
  } of full) {
    assert.equal(kind, 'grass');
    assert(distance(floodplain, x, y, true) > 0 && z > size['T12.02'] * 0.14);
    close(level(x, y), z, 1e-6);
    assert(h > 0.15 && h < 0.9);
  }
  close(full.reduce((total, t) => total + t.size[2] * 1.04, 0) / full.length, size['T12.03'], 0.012);
  for (const [x, y] of [
    [632, -449],
    [655, -490],
    [789, -606],
    [927, -845],
  ]) {
    assert.equal(
      scatter(square.terrain, square.field, Math.floor(x / tileSize), Math.floor(y / tileSize), false).length,
      0
    );
  }
});

test('T30 · both lateral roads carry two wheel tracks of the reviewed width and gauge', () => {
  const parameter = (name: string) => Number(new RegExp(name + '=([.0-9]+);').exec(groundGLSL)?.[1]);
  const gauge = parameter('axleTrack');
  close(gauge, size['T30.03'], 0.001);
  close(parameter('rutWidth'), size['T30.04'], 0.001);
  for (const sign of [-1, 1])
    for (const dir of [-1, 1]) {
      const offsets = [];
      for (let d = 55; d < 94; d++) {
        const [x, y] = gardenAt(sign * 32.1 + (dir * gauge) / 2, d);
        const k = districtIndex(x, y) * 4;
        assert(district.paving[k + 3] > 120);
        offsets.push(district.paving[k + 2] / 102);
      }
      close(offsets.reduce((sum, m) => sum + m, 0) / offsets.length, gauge / 2, 0.055);
    }
});
