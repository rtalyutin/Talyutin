import test from 'node:test';
import assert from 'node:assert/strict';
import { assembled, level, district } from './kit/district.ts';
import { geometry } from '../src/strelka/yar.ts';
import { stride, type Vec } from '../src/strelka/geometry.ts';
import { councilHouse, palaceWindows, storeys } from '../src/strelka/chambers.ts';
import { atJohn, entrance, gateAxis } from '../src/strelka/chrysostom.ts';
import { supplement } from '../src/strelka/supplements.ts';
import { atTikhon, byTikhon, portico } from '../src/strelka/tikhon.ts';
import {
  parcel,
  axes,
  rectory,
  cityPavement,
  riverPavement,
  boundaryU,
  rearDepth,
} from '../src/strelka/rectory.ts';
import { roads, districtIndex } from '../src/strelka/paving.ts';
import { radius } from '../src/ground.ts';
import { length, add, side, along } from '../src/strelka/outdoors.ts';
import { belfry } from '../src/strelka/alignment.ts';
import type { Point } from '../src/strelka/plan.ts';
import size from '../src/strelka/dimensions.json' with { type: 'json' };
import survey from '../research/register.json' with { type: 'json' };

const { ground, scene } = assembled();
const open = ([x, y]: Point) => !!ground.safe(x, -y);
function close(a: number, b: number, err = 0.001) {
  assert(Math.abs(a - b) < err, a + ' vs ' + b);
}
function measure(id: keyof typeof size, value: number) {
  const { minimum, maximum } = survey.parameters[id];
  assert(value >= minimum && value <= maximum, id + ' measured ' + value);
}
function vertices(key: string) {
  const { data } = district.skyline.find((c) => c.key === key)!;
  const { parts, origin, size } = geometry(data);
  const pts: Vec[] = [];
  for (const { points: p } of parts)
    for (let i = 0; i < p.length; i += 3)
      pts.push([
        origin[0] + (size[0] * p[i]) / 65535,
        origin[1] + (size[1] * p[i + 1]) / 65535,
        origin[2] + (size[2] * p[i + 2]) / 65535,
      ]);
  return pts;
}
function bounds(pts: Vec[], axis: number) {
  let a = Infinity,
    b = -Infinity;
  for (const p of pts) {
    a = Math.min(a, p[axis]);
    b = Math.max(b, p[axis]);
  }
  return { a, b, span: b - a };
}
test('T10 · church footprints on the Kotorosl terrace', () => {
  const n = vertices('rubleny');
  const base = n.filter((p) => p[2] < 0.001);
  measure('T10.01', bounds(base, 0).span);
  measure('T10.02', bounds(base, 1).span);
  close(bounds(n, 2).span, size['T10.03']);
  measure(
    'T10.07',
    bounds(
      vertices('spas').filter((p) => p[2] < 0.001),
      1
    ).span
  );
});
test('T19, T21 · three levels towards the Volga, narrow north wing, no yard buildings', () => {
  const { data, walls, key, centre } = councilHouse(level);
  const [id, from, to] = district.members.get(key)!;
  assert(!scene.draws.some((d) => d.start >= from && d.start < to));
  assert.equal(scene.barriers.filter((b) => b.id === id).length, 2);
  assert(!open(centre));
  const [a, b, c] = walls[0];
  close(length(a, b) - 0.222, size['T19.01']);
  close(length(b, c) - 0.222, size['T19.02']);
  assert(length(walls[1][0], walls[1][1]) < 0.5 * length(a, b));
  assert.equal(storeys.length, size['T19.03']);
  // Sample the glass from the built eastern elevation independently
  // of the generation loop. Count measured axes, including the basement.
  const rows = storeys.map(() => new Set<number>());
  let ridge = -Infinity;
  for (let i = 0; i < data.length; i += stride) {
    const x = data[i],
      y = data[i + 1],
      z = data[i + 2];
    // The chimney pots stand above the ridge, off its centreline.
    if (Math.abs(y) < 0.1) ridge = Math.max(ridge, z);
    if (
      x < size['T19.01'] / 2 + 0.05 ||
      x > size['T19.01'] / 2 + 0.114 ||
      data[i + 6] > 0.35 ||
      z > storeys[2]
    )
      continue;
    const axis = palaceWindows.findIndex((v) => Math.abs(v - y) < 0.7);
    if (axis >= 0) rows[storeys.findIndex((h) => h > z)].add(axis);
  }
  assert.deepEqual(
    rows.map((row) => row.size),
    [8, 8, 8]
  );
  assert.deepEqual(
    palaceWindows.flatMap((x, i) => (i > 0 && x - palaceWindows[i - 1] > 3 ? [i] : [])),
    [3, 5]
  );
  close(ridge, size['T19.07']);
  const isolated = Object.entries(survey.parameters).filter(([id]) => id.startsWith('T21.'));
  assert.equal(isolated.length, 9);
  for (const [id, p] of isolated) {
    assert.equal(p.role, 'Сценарий');
    assert(!Object.hasOwn(size, id));
  }
});
test('T20 · measure the standing walls, western bell and usable southern opening', () => {
  const p = vertices('chrysostom');
  const base = p.filter((q) => q[2] < 0.001);
  measure('T20.01', bounds(base, 0).span);
  measure('T20.02', bounds(base, 1).span);
  measure(
    'T20.03',
    bounds(
      p.filter((q) => q[0] < -7),
      2
    ).b
  );
  const [u, v] = entrance;
  const clear = gateAxis - size['T20.06'];
  close(clear, size['T20.07']);
  for (const sign of [-1, 1]) {
    const limit = clear / 2 - radius;
    assert(open(atJohn(u + sign * (limit - 0.002), v)));
    assert(!open(atJohn(u + sign * (limit + 0.002), v)));
    assert(!open(atJohn(u + sign * (gateAxis / 2 + 1.6), v)));
  }
  let foot = ground.safe(...south(u, v - 5))!;
  for (let k = 1; k <= 90; k++) {
    const [x, z] = south(u, v - 5 + k * 0.1);
    const step = ground.move(foot, x - foot.x, z - foot.z);
    assert(!step.limit);
    foot = step;
  }
  function south(u: number, v: number): [number, number] {
    const [x, y] = atJohn(u, v);
    return [x, -y];
  }
  for (const station of [belfry, [642, -219] as Point]) {
    const near = atJohn(3.41, 0);
    const far = district.skyline.find((c) => c.key === 'tikhon-19')!.centre;
    assert(length(station, near) + 50 < length(station, far));
  }
});

test('T23 · measure the clear flight between plaster walls and count six shafts', () => {
  const key = 'tikhon-19';
  const p = vertices(key);
  const c = district.skyline.find((c) => c.key === key)!;
  const extra = supplement(key, level, c.floor);
  if (extra)
    for (let k = 0; k < extra.data.length; k += stride)
      p.push([extra.data[k], extra.data[k + 1], extra.data[k + 2]]);
  const foot = p.filter((q) => q[2] < 0.01 && q[0] > -21);
  measure('T23.01', bounds(foot, 0).span);
  measure('T23.02', bounds(foot, 1).span);
  close(bounds(p, 2).b, size['T23.03']);
  const stairs = p.filter((q) => q[0] < -16.75 && q[2] < 4.6 && Math.abs(q[1] + 0.25) < 4.03);
  const gap = 2 * Math.min(...stairs.map((q) => Math.abs(q[1] + 0.25)));
  close(gap, size['T23.06']);
  const start = stairs.filter((q) => q[0] < -20.35 && q[2] > 0.01 && q[2] < 1.4);
  close(bounds(start, 2).span, size['T23.07']);
  const topTread = bounds(
    p.filter(([x, y, z]) => x > -16.8 && x < -16.35 && Math.abs(Math.abs(y + 0.25) - 2.615) < 0.001 && z < 4),
    2
  ).b;
  measure('T23.05', topTread - level(...atTikhon(-20.44, -0.25)) + c.floor);
  // Upper shaft rings sit above the stair posts and below the capitals.
  const centres = p
    .filter(([x, , z]) => x < -15 && z > 5 && z < 9.5)
    .map((q) => q[1])
    .sort((a, b) => a - b);
  assert.equal(centres.filter((y, i) => i === 0 || y - centres[i - 1] > 0.8).length, size['T23.04']);
});

test('T22 · project width, extension and five bays face the river', () => {
  const { walls, data, floor } = rectory(level);
  const [a, b, c] = walls[0];
  const d = length(a, b) - 0.222,
    w = length(b, c) - 0.222;
  close(w, size['T22.01']);
  close(d, size['T22.02']);
  const [west, east, rear] = walls[1];
  close(length(west, east) - 0.222, rearDepth);
  close(length(rear, east) - 0.222, size['T22.09']);
  close(d + rearDepth, size['T22.03']);
  close(rearDepth, 3.277);
  for (const [name, value] of [
    ['T22.10', w],
    ['T22.11', d + rearDepth],
    ['T22.12', size['T24.01']],
  ] as const) {
    const p = survey.parameters[name];
    assert.equal(p.role, 'Контроль');
    assert(value >= p.minimum && value <= p.maximum);
    assert(!Object.hasOwn(size, name));
  }
  assert.equal(axes.length, 5);
  close(axes[1] - axes[0], size['T22.07']);
  close(axes[2] - axes[1], size['T22.08']);
  assert.deepEqual(
    axes,
    axes.toReversed().map((x) => (x === 0 ? 0 : -x))
  );
  for (const q of walls[0]) close(level(...q), floor, 0.025);
  const caps = new Set<number>();
  let ridge = -Infinity;
  for (let i = 0; i < data.length; i += stride) {
    if (Math.abs(data[i + 1]) < 0.1) ridge = Math.max(ridge, data[i + 2]);
    if (data[i + 2] > size['T22.04'] + 0.858) caps.add(Math.sign(data[i]));
  }
  close(ridge, size['T22.04']);
  assert.equal(caps.size, 2);
  close(portico.south - (byTikhon(...c)[1] - 0.111), size['T24.01']);
});
test('T24 · walk beside both elevations without entering the yard', () => {
  const pavements = roads(level).filter((r) => r.name === 'pavement');
  assert.equal(pavements.length, 2);
  for (const { points, width, drain } of pavements) {
    close(width, size['T24.03']);
    close(drain!, size['T24.05']);
    assert(points === cityPavement || points === riverPavement);
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i];
      for (const margin of [-1, 0, 1]) {
        const correction = side(a, b, margin * (width / 2 - radius));
        const count = Math.ceil(length(a, b) / 0.1);
        for (let j = 0; j <= count; j++) assert(open(add(along(a, b, j / count), correction)));
      }
    }
  }
  for (let y = -7.6; y > -36.75; y -= 0.09) assert(!open(atTikhon(boundaryU, y)));
  for (let u = boundaryU; u < parcel.u - parcel.d * 0.5; u += 0.09)
    assert(!open(atTikhon(u, parcel.north - 0.252)));
  const [x, y] = atTikhon(boundaryU - 1.583, -18.502);
  const foot = ground.safe(x, -y)!;
  const [a, b] = atTikhon(boundaryU + 2.35, -18.502);
  const stop = ground.move(ground.move(foot, (a - x) / 2, (y - b) / 2), (a - x) / 2, (y - b) / 2);
  assert.equal(stop.limit, 'wall');
  assert(byTikhon(stop.x, -stop.z)[0] < boundaryU);
  assert(!Object.hasOwn(size, 'T24.04'));
});

// Samples outside the 40 cm cathedral sheet must be present in both
// clients, even if the underlying city colour tile contains an older road.
test('Z07–Z08 · the orchard, gates and three palace entrances have continuous ground cover', () => {
  const tile = (point: Point) => {
    const k = districtIndex(...point) * 4;
    assert(k >= 0);
    return district.paving.subarray(k, k + 4);
  };
  for (const point of [
    [741.9, -196.8],
    [727.7, -168],
    [718, -194.5],
    atJohn(...entrance),
    [705, -155],
    atTikhon(-72, -29),
    atTikhon(22, -30),
  ] as Point[]) {
    assert(tile(point)[3] >= 120, 'blank base tile at ' + point);
  }
  assert(tile(atTikhon(23.5, -28))[0] > 135, 'grass on the inner bank');
  assert(tile(atJohn(...entrance))[0] < 70, 'path through the opening');
  for (const path of roads(level).filter((r) => r.name === 'promenade')) {
    for (const p of path.points.slice(4, 9)) assert(tile(p)[0] < 70, 'keep the river walk');
  }
});
test('Z08 · the pavement does not pitch towards the river before the edge of the terrace', () => {
  let low = Infinity,
    high = -Infinity;
  for (let v = -37; v <= 11; v += 0.5) {
    const z = level(...atTikhon(19.45, v));
    low = Math.min(low, z);
    high = Math.max(high, z);
  }
  assert(high - low < 0.26, 'ripple along the gutter ' + (high - low));
});

test('Z07–Z08 · every approach clears the fences and tree trunks up to its doorstep', () => {
  const links = roads(level).filter(({ name }) => name === 'court-path' || name === 'bank-link');
  assert.equal(links.filter(({ name }) => name === 'bank-link').length, 2);
  assert(links.some(({ points }) => points.some((p) => length(p, atJohn(...entrance)) < 0.01)));
  for (const { points, width, name } of links) {
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i];
      const n = Math.ceil(length(a, b) / 0.25);
      for (let j = 0; j <= n; j++) {
        const point = along(a, b, j / n);
        // The last texels meet the actual wall. A pedestrian's centre
        // stops short by the plinth projection and body clearance.
        if (length(point, points[0]) < 0.75 || length(point, points.at(-1)!) < 0.75) continue;
        for (const offset of [-width / 2, 0, width / 2]) {
          const p = add(point, side(a, b, offset));
          assert(open(p), name + ' blocked at ' + p);
        }
        if (j > 0) {
          const prev = along(a, b, (j - 1) / n);
          const slope = Math.abs(level(...point) - level(...prev)) / length(point, prev);
          assert(slope < 0.3, name + ' abrupt change at ' + point);
        }
      }
    }
  }
});
