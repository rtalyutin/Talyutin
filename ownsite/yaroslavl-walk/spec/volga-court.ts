import assert from 'node:assert/strict';
import test from 'node:test';
import { atBridge, bearing, bridgeCoordinates } from '../src/strelka/crossing.ts';
import { stride } from '../src/strelka/geometry.ts';
import { courtHeight, courtPhase, courtYear, inCourt, volgaCourt } from '../src/strelka/volga-court.ts';

const ground = (x: number, y: number) => courtHeight(x, y, 16);

test('equipment only appears in the two documented periods at the Volga end of the ravine', () => {
  assert.equal(courtYear, 1964);
  assert.equal(courtPhase(1963), undefined);
  assert.equal(courtPhase(1964), 'basketball');
  assert.equal(courtPhase(1975), 'basketball');
  assert.equal(courtPhase(1976), 'grass');
  assert.equal(courtPhase(2009), 'grass');
  assert.equal(courtPhase(2010), 'tennis');
  for (const year of [1152, 1941, 1963, 1976, 1983, 2009])
    assert.deepEqual(
      volgaCourt(year, () => assert.fail('inactive year sampled terrain')),
      []
    );
  const [basketball] = volgaCourt(1968, ground);
  assert.equal(basketball.walls.length, 2);
  assert.deepEqual(volgaCourt(1964, ground), volgaCourt(1975, ground));
  const [tennis] = volgaCourt(2010, ground);
  const nets = tennis.walls.filter((wall) =>
    wall.every((p) => Math.abs(bridgeCoordinates(...p)[1] + 10.5) < 0.3)
  );
  assert.equal(nets.length, 4);
  assert.deepEqual([tennis], volgaCourt(2026, ground));
});

test('both layouts stay on the terrace without cutting the road, the upper rim or the bridge', () => {
  for (const u of [-100, -85, -60, -35, -20]) {
    for (const v of [-40, -28, 7, 8, 24]) {
      const point = atBridge(u, v);
      assert.equal(ground(...point), 16);
      assert(!inCourt(...point));
    }
  }
  for (const u of [-140, -114, -8, 0]) assert.equal(ground(...atBridge(u, -10.5)), 16);
  // These corners of 3.5 m triangles support the right wheel track at
  // the top of the hill. Lowering just one also dents the carriageway.
  assert.equal(ground(591.5, -56), 16);
  assert.equal(ground(595, -56), 16);
  assert.equal(ground(598.5, -52.5), 16);
  assert.equal(ground(598.5, -56), 11.25);
  for (const year of [1968, 2025]) {
    const [court] = volgaCourt(year, ground);
    assert.equal(court.angle, bearing);
    assert.equal(court.floor, ground(...court.centre));
    assert(court.data.length % (stride * 3) === 0 && court.data.every(Number.isFinite));
    const [u, v] = bridgeCoordinates(...court.centre);
    for (let i = 0; i < court.data.length; i += stride) {
      const a = u + court.data[i],
        b = v + court.data[i + 1];
      assert(a >= -96 && a <= -25 && b >= -24.5 && b <= 3.5);
      assert(inCourt(...atBridge(a, b)));
    }
  }
});
