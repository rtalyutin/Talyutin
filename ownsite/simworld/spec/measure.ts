import assert from 'node:assert/strict';
import test from 'node:test';
import { hunt } from '../src/hunt.ts';
import { contexts, contrast } from '../src/interpret.ts';
import { legacy } from '../src/legacy.ts';
import { accuracy, contextual, contributions, dictionary, identity, vocabulary } from '../src/measure.ts';
import { results } from '../src/results.ts';
import { callProbabilities, history, preferLeft, type Reef, SHELLS, stream, TURNOVER } from '../src/world.ts';

const [, founders, end] = history(42, 'gradual', TURNOVER);
const [a, b] = end.reefs;
const close = (x: number, y: number, tolerance = 1e-10) =>
  assert.ok(Math.abs(x - y) < tolerance, `${x} != ${y}`);

// Independent, intentionally slow reference. Sample the correct shell in
// either position. Enumerate ordered animal pairs without factoring the sum.
function enumerate(singers: Reef, divers: Reef, map: readonly number[]) {
  let total = 0,
    n = 0;
  for (const s of singers)
    for (const d of divers) {
      if (s === d) continue;
      for (let left = 0; left < SHELLS; left++)
        for (let right = left + 1; right < SHELLS; right++) {
          const l = callProbabilities(s, left),
            r = callProbabilities(s, right);
          for (const call of identity) {
            const p = preferLeft(d, map[call], left, right);
            total += l[call] * p + r[call] * (1 - p);
          }
          n += 2;
        }
    }
  return total / n;
}
test('exact success agrees with brute force and a large independent sample', () => {
  for (const other of [a, b]) {
    const m = contributions(a, other);
    close(accuracy(m), enumerate(a, other, identity));
    for (const c of identity)
      close(
        accuracy(
          m,
          identity.map(() => c)
        ),
        0.5
      );
  }
  let successes = 0;
  const random = stream(982);
  for (let i = 0; i < 60000; i++) {
    const { food, choice } = hunt(a, random);
    successes += Number(food === choice);
  }
  close(successes / 60000, accuracy(contributions(a, a)), 0.006);
});

test('dictionary optimum covers all 256 mappings, including collisions', () => {
  const m = contributions(a, b);
  const best = dictionary(m);
  close(accuracy(m, best), enumerate(a, b, best));
  for (let code = 0; code < 256; code++) {
    const map = identity.map((i) => (code >> (2 * i)) & 3);
    assert.ok(accuracy(m, map) <= accuracy(m, best));
  }
  assert.equal(new Set(best).size, 3);
});

test('pair examples reconstruct full-context and untranslated rates with true event weights', () => {
  let direct = 0,
    score = 0,
    weight = 0;
  const calls = vocabulary(a);
  for (const call of identity) {
    const rows = contexts(a, b, call);
    assert.equal(rows.length, 28);
    for (const row of rows) {
      const p = (calls[row.a][call] + calls[row.b][call]) / 56;
      direct += row.direct * p;
      score += row.success * p;
      weight += p;
    }
  }
  close(weight, 1);
  close(direct, accuracy(contributions(a, b)));
  const { context, perfectDiver } = contextual(a, b);
  close(score, context);
  assert.ok(score <= perfectDiver);
  assert.deepEqual(
    contrast(contexts(a, b, 3)).map((row) => [row.a + 1, row.b + 1, row.best]),
    [
      [2, 3, 0],
      [2, 8, 2],
    ]
  );
});

test('illustrated world 42, modal songs and succession controls', () => {
  const summary = results(founders, end, history(42, 'together', TURNOVER)[2]);
  close(summary.lunar, 0.819937898);
  close(summary.amber, 0.83207310682);
  close(summary.guest, 0.37089870569);
  close(summary.dictionary, 0.69478716879);
  close(summary.context, 0.80597180333);
  assert.equal(summary.retainedLunar, 8);
  assert.equal(summary.retainedAmber, 8);
  assert.equal(summary.resetLunar, 3);
  assert.equal(summary.resetAmber, 3);
  const rows = legacy(42, 2);
  assert.equal(rows.length, 4);
  close(rows[0].first, enumerate(founders.reefs[0], a, identity));
  close(rows[0].local, summary.lunar);
  assert.equal(rows[1].calls, '00321123');
});
