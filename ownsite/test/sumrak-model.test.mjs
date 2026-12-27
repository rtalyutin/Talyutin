import assert from 'node:assert/strict';
import test from 'node:test';
import { BASE, PRESETS, compare, solve, tour, validate } from '../public/research/sumrak/model.js';
import vectors from './fixtures/sumrak-vectors.json' with { type: 'json' };

function close(actual, expected, name) {
  assert.ok(Math.abs(actual - expected) <= 1e-7, `${name}: ${actual} ≠ ${expected}`);
}

for (const { id, input, expected } of vectors) {
  test(`Sumrak • ${id} • every node, stop, clock and prediction`, () => {
    const { earthSec, ...params } = input;
    assert.deepEqual(PRESETS[id], params);
    const model = solve(params);
    for (const key of ['p', 'h', 'K']) {
      assert.equal(model[key].length, input.N + 1);
      assert.equal(expected[key].length, input.N - 1);
      expected[key].forEach((value, i) => close(model[key][i + 1], value, `${key}[${i + 1}]`));
    }
    const finish = tour(model, 60 * (input.N - 1));
    assert.equal(finish.node, input.N);
    assert.equal(finish.local, expected.localTotalSec);
    close(finish.earth, expected.earthTotalSec, 'tour');
    assert.equal(expected.earthAtStopsSec.length, input.N - 1);
    expected.earthAtStopsSec.forEach((value, i) => {
      const stop = tour(model, 60 * (i + 1));
      assert.equal(stop.node, i + 2);
      close(stop.earth, value, `stop ${i + 1}`);
    });
    const { A, B, diff } = compare(model, 3, 4, earthSec);
    close(A, expected.clockIIIsec, 'III');
    close(B, expected.clockIVsec, 'IV');
    close(diff, expected.gapSec, 'difference');
    close(model.speech, expected.speechEarthSec, 'speech');
    assert.equal(model.speechFits, expected.speechFits);
    assert.equal(model.color === 'cross', expected.cross34);
  });
}

test('Sumrak • chain boundaries, recurrence and symmetry', () => {
  for (const N of [6, 7, 8]) {
    for (const q of [0.48, 0.49, 0.5, 0.51, 0.52]) {
      const { p, h, K } = solve({ ...BASE, N, q });
      assert.deepEqual([p[0], p[N], h[0], h[N], K[0], K[N]], [0, 1, 0, 0, 1, 1]);
      for (let i = 1; i < N; i++) {
        close(p[i], (1 - q) * p[i - 1] + q * p[i + 1], 'p');
        close(h[i], 1 + (1 - q) * h[i - 1] + q * h[i + 1], 'h');
        if (q === 0.5) {
          close(p[i], i / N, 'symmetric p');
          close(h[i], i * (N - i), 'symmetric h');
          assert.equal(K[i], K[N - i]);
        }
      }
    }
  }
});

test('Sumrak • one cursor handles a partial minute, a skipped frame and a rewind', () => {
  const model = solve(BASE);
  assert.deepEqual(tour(model, 0), { node: 7, earth: 0, local: 0 });
  assert.equal(tour(model, 0.001).node, 1);
  assert.equal(tour(model, 359.999).node, 6);
  const position = tour(model, 90.5);
  assert.equal(position.node, 2);
  assert.equal(position.local, 90.5);
  close(position.earth, 20 + 30.5 / model.K[2], 'partial second minute');
  assert.equal(tour(model, 180).earth.toFixed(2), '23.58');
  assert.equal(tour(model, 360).earth.toFixed(2), '47.15');
  assert.deepEqual(tour(model, 90.5), position);
  const clocks = compare(model, 7, 3, 0.1);
  close(clocks.A, 0.1, 'Earth');
  close(clocks.B, 8.1, 'III');
  close(clocks.diff, 8, 'difference');
});

test('Sumrak • neutral ≠ missed crossing, pauses change only speech, classification precedes rounding', () => {
  assert.equal(solve(PRESETS.mid6).color, 'neutral');
  assert.equal(solve(PRESETS.mid8).color, 'neutral');
  assert.equal(solve(PRESETS.extreme).color, 'miss');
  const base = solve(BASE);
  const paused = solve(PRESETS.pause12);
  assert.deepEqual(tour(base, 120), tour(paused, 120));
  assert.deepEqual(compare(base, 3, 4, 1), compare(paused, 3, 4, 1));
  assert.equal(base.speechDeviation, 0);
  assert.equal(paused.speech.toFixed(2), '4.00');
  assert.equal(paused.speech.toFixed(5), '4.00415');
  assert.equal(paused.speechFits, false);
  assert.equal(paused.speechDeviation, paused.speech - 4);
  const fast = solve(PRESETS.extreme);
  assert.equal(fast.speechDeviation, 3 - fast.speech);
});

test('Sumrak • invalid inputs never enter a calculation', () => {
  for (const invalid of [
    { N: 5 },
    { N: 9 },
    { N: 6.5 },
    { q: 0.47 },
    { q: 0.495 },
    { q: '0.5' },
    { b: 0.9 },
    { b: 1.99 },
    { b: Infinity },
    { k1: 1 },
    { k1: 4.1 },
    { k1: NaN },
    { pauseSec: -1 },
    { pauseSec: 1.5 },
    { pauseSec: 21 },
    { pauseSec: null },
    { pauseSec: undefined },
  ]) {
    assert.throws(() => validate({ ...BASE, ...invalid }), RangeError);
    assert.throws(() => solve({ ...BASE, ...invalid }), RangeError);
  }
  const model = solve(BASE);
  for (const args of [
    [1, 1, 1],
    [0, 3, 1],
    [2, 8, 1],
    [3, 4, 0],
    [3, 4, 1.25],
    [3, 4, 10.1],
  ]) {
    assert.throws(() => compare(model, ...args), RangeError);
  }
  for (const u of [-1, 361, NaN, Infinity, null]) assert.throws(() => tour(model, u), RangeError);
});
