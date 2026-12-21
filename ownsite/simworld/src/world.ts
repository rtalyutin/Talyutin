/** Two notes with repetition, in order. All shell identifiers are zero-based. */
export const SHELLS = 8;
export const CALLS = 4;
export const POPULATION = 8;
export const REPLACEMENT_INTERVAL = 3000;
export const TURNOVER = REPLACEMENT_INTERVAL * POPULATION;
export const DURATION = 2 * TURNOVER;
export const STRIDE = 250;

export type Random = () => number;

/** Mulberry32. Keep weather, decisions and demonstrations on distinct streams. */
export function stream(seed: number): Random {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let x = Math.imul(state ^ (state >>> 15), state | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function differentIndex(random: Random, count: number, excluded: number) {
  const other = Math.floor(random() * (count - 1));
  return other + Number(other >= excluded);
}

export function tide(random: Random, food = Math.floor(random() * SHELLS)) {
  const decoy = differentIndex(random, SHELLS, food);
  return { food, left: Math.min(food, decoy), right: Math.max(food, decoy) };
}

export type Tide = ReturnType<typeof tide>;

export function partners(random: Random) {
  const singer = Math.floor(random() * POPULATION);
  return { singer, diver: differentIndex(random, POPULATION, singer) };
}

export function hatchling() {
  // For each shell, one logit for note 1 and two for note 2 given note 1.
  return {
    melody: new Float64Array(3 * SHELLS),
    appeal: new Float64Array(CALLS * SHELLS),
  };
}

export type Creature = ReturnType<typeof hatchling>;
export type Reef = Creature[];

function sigmoid(x: number) {
  return 1 / (1 + Math.exp(-x));
}

export function sing({ melody }: Creature, food: number, random: Random) {
  const index = food * 3;
  const high = sigmoid(melody[index]);
  const first = Number(random() < high);
  const next = index + 1 + first;
  const highAgain = sigmoid(melody[next]);
  const second = Number(random() < highAgain);
  return {
    call: 2 * first + second,
    learn(reward: number) {
      melody[index] += 0.18 * reward * (first - high);
      melody[next] += 0.18 * reward * (second - highAgain);
    },
  };
}

export function callProbabilities({ melody }: Creature, food: number) {
  const offset = food * 3;
  const p = sigmoid(melody[offset]);
  const q = sigmoid(melody[offset + 1]);
  const r = sigmoid(melody[offset + 2]);
  return [(1 - p) * (1 - q), (1 - p) * q, p * (1 - r), p * r];
}

export function preferLeft({ appeal }: Creature, call: number, left: number, right: number) {
  const offset = call * SHELLS;
  return sigmoid(appeal[offset + left] - appeal[offset + right]);
}

export function dive(diver: Creature, call: number, left: number, right: number, random: Random) {
  const chance = preferLeft(diver, call, left, right);
  const goLeft = random() < chance;
  return {
    choice: goLeft ? left : right,
    learn(reward: number) {
      const delta = 0.16 * reward * (Number(goLeft) - chance);
      diver.appeal[call * SHELLS + left] += delta;
      diver.appeal[call * SHELLS + right] -= delta;
    },
  };
}

export function feed(reef: Reef, water: Tide, random: Random) {
  const { singer, diver } = partners(random);
  const song = sing(reef[singer], water.food, random);
  const move = dive(reef[diver], song.call, water.left, water.right, random);
  const reward = move.choice === water.food ? 1 : -1;
  song.learn(reward);
  move.learn(reward);
  return { call: song.call, choice: move.choice, singer, diver };
}

export function newcomers(step: number) {
  return step <= TURNOVER ? 0 : Math.ceil((step - TURNOVER) / REPLACEMENT_INTERVAL);
}

function snapshot(reef: Reef) {
  return reef.map(({ melody, appeal }) => ({ melody: melody.slice(), appeal: appeal.slice() }));
}

export type Succession = 'gradual' | 'together';

export interface Frame {
  step: number;
  reefs: [Reef, Reef];
}

/** Yield copies at fixed intervals so a reader can pause or inspect a trial
 * without touching the ongoing training or changing random draws. */
export function* checkpoints(
  seed: number,
  succession: Succession,
  stride: number,
  generations: number
): Generator<Frame> {
  const until = TURNOVER * (generations + 1);
  if (
    !Number.isSafeInteger(generations) ||
    generations < 1 ||
    !Number.isSafeInteger(stride) ||
    stride <= 0 ||
    TURNOVER % stride !== 0
  )
    throw new RangeError('Invalid history checkpoints');
  const weather = stream(seed);
  const west = stream(seed ^ 0x92875da4);
  const east = stream(seed ^ 0x68423ba7);
  const reefs: [Reef, Reef] = [
    Array.from({ length: POPULATION }, hatchling),
    Array.from({ length: POPULATION }, hatchling),
  ];
  for (let step = 0; step <= until; step++) {
    if (step % stride === 0) yield { step, reefs: [snapshot(reefs[0]), snapshot(reefs[1])] };
    if (step === until) break;
    if (succession === 'together' && step > 0 && step % TURNOVER === 0) {
      for (const reef of reefs) for (let i = 0; i < POPULATION; i++) reef[i] = hatchling();
    }
    if (succession === 'gradual' && step >= TURNOVER && step % REPLACEMENT_INTERVAL === 0) {
      const index = newcomers(step) % POPULATION;
      reefs[0][index] = hatchling();
      reefs[1][index] = hatchling();
    }
    const water = tide(weather);
    feed(reefs[0], water, west);
    feed(reefs[1], water, east);
  }
}

export function history(seed: number, succession: Succession = 'gradual', stride = STRIDE, generations = 1) {
  return Array.from(checkpoints(seed, succession, stride, generations));
}
