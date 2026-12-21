import assert from 'node:assert/strict';
import test from 'node:test';
import { hunt } from '../src/hunt.ts';
import { hear, record } from '../src/legacy.ts';
import { accuracy, contributions, vocabulary } from '../src/measure.ts';
import {
  callProbabilities,
  checkpoints,
  DURATION,
  dive,
  feed,
  hatchling,
  history,
  newcomers,
  POPULATION,
  partners,
  preferLeft,
  REPLACEMENT_INTERVAL,
  SHELLS,
  sing,
  stream,
  TURNOVER,
  tide,
} from '../src/world.ts';

test('empty, individual memory and a fair start for both roles', () => {
  const reef = Array.from({ length: POPULATION }, hatchling);
  for (const p of vocabulary(reef)) assert.deepEqual(p, [0.25, 0.25, 0.25, 0.25]);
  assert.ok(Math.abs(accuracy(contributions(reef, reef)) - 0.5) < 1e-12);
  for (const a of reef)
    for (const b of reef)
      if (a !== b) {
        assert.notEqual(a.appeal, b.appeal);
        assert.notEqual(a.melody, b.melody);
      }
});

test('environment never injects an answer by order or role', () => {
  const possible = new Set<string>();
  const pairs = new Set<string>();
  const random = stream(912);
  for (let i = 0; i < 5000; i++) {
    const { food, left, right } = tide(random);
    assert.ok(left >= 0 && right < SHELLS && left < right);
    assert.ok(food === left || food === right);
    possible.add([food, left, right].join());
    const { singer, diver } = partners(random);
    assert.notEqual(singer, diver);
    pairs.add([singer, diver].join());
  }
  assert.equal(possible.size, SHELLS * (SHELLS - 1));
  assert.equal(pairs.size, POPULATION * (POPULATION - 1));
});

test('binary feedback changes only the two active policies in the intended direction', () => {
  for (const outcome of [1, -1]) {
    const a = hatchling();
    const song = sing(a, 4, () => 0.9);
    assert.equal(song.call, 0);
    song.learn(outcome);
    assert.ok((callProbabilities(a, 4)[0] - 0.25) * outcome > 0);
    assert.deepEqual(callProbabilities(a, 5), [0.25, 0.25, 0.25, 0.25]);
    const b = hatchling();
    const move = dive(b, 0, 1, 7, () => 0.1);
    assert.equal(move.choice, 1);
    move.learn(outcome);
    assert.ok((preferLeft(b, 0, 1, 7) - 0.5) * outcome > 0);
    assert.equal(preferLeft(b, 0, 0, 5), 0.5);
    assert.equal(preferLeft(b, 1, 1, 7), 0.5);
  }
  const reef = Array.from({ length: POPULATION }, hatchling);
  let draws = 0;
  const { singer, diver } = feed(reef, { food: 2, left: 2, right: 3 }, () => {
    draws++;
    return 0.2;
  });
  assert.equal(draws, 5);
  for (const [i, individual] of reef.entries()) {
    if (i === singer) assert.equal(individual.melody[6], 0.09);
    else assert.deepEqual(individual.melody, hatchling().melody);
    if (i === diver) assert.equal(individual.appeal[3 * SHELLS + 2], 0.08);
    else assert.deepEqual(individual.appeal, hatchling().appeal);
  }
});

test('reproducible, isolated streams, sampling frequency and empty new generations', () => {
  const ref = history(42, 'gradual', TURNOVER);
  const control = history(42, 'together', TURNOVER);
  assert.deepEqual(ref[1], control[1]);
  assert.deepEqual(ref[0], control[0]);
  assert.notDeepEqual(ref[2].reefs[0], ref[2].reefs[1]);
  assert.notDeepEqual(ref[2], control[2]);
  assert.equal(newcomers(TURNOVER), 0);
  assert.equal(newcomers(TURNOVER + 1), 1);
  assert.equal(newcomers(DURATION), POPULATION);
  const probe = checkpoints(42, 'gradual', REPLACEMENT_INTERVAL, 1);
  for (const frame of probe) {
    if (frame.step === DURATION) assert.deepEqual(ref[2], frame);
    if (frame.step === TURNOVER) frame.reefs[0][0].melody.fill(1e6);
  }
  const reset = history(42, 'together', TURNOVER, 2);
  assert.deepEqual(reset[2], control[2]);
  assert.throws(() => history(1, 'gradual', 0), RangeError);
});

test('observation, game and a recording never write to training state', () => {
  const [, founders, end] = history(42, 'gradual', TURNOVER);
  const before = structuredClone([founders, end]);
  const random = stream(23);
  for (let i = 0; i < 1000; i++) {
    const sample = hunt(end.reefs[0], random);
    assert.ok([sample.left, sample.right].includes(sample.choice));
    const food = i % SHELLS;
    const call = record(founders.reefs[0], food, random);
    const attempt = hear(end.reefs[0], call, food, random);
    assert.ok([attempt.left, attempt.right].includes(attempt.choice));
    assert.ok([attempt.left, attempt.right].includes(food));
  }
  assert.deepEqual([founders, end], before);
});
