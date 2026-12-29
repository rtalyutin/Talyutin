import test from 'node:test';
import assert from 'node:assert/strict';
import { assembled, level, district } from './kit/district.ts';
import { geometry } from '../src/strelka/yar.ts';
import { stride, type Vec } from '../src/strelka/geometry.ts';
import { councilHouse, palaceWindows, storeys } from '../src/strelka/chambers.ts';
import { atJohn, entrance, gateAxis } from '../src/strelka/chrysostom.ts';
import { radius } from '../src/ground.ts';
import { length } from '../src/strelka/outdoors.ts';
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
