import { CALLS, callProbabilities, POPULATION, preferLeft, type Reef, SHELLS } from './world.ts';

export const identity = [0, 1, 2, 3] as const;

export function vocabulary(reef: Reef) {
  return Array.from({ length: SHELLS }, (_, food) => {
    const calls = new Float64Array(CALLS);
    for (const creature of reef) {
      const p = callProbabilities(creature, food);
      for (let c = 0; c < CALLS; c++) calls[c] += p[c] / POPULATION;
    }
    return Array.from(calls);
  });
}

export function mostLikely(distribution: number[]) {
  return distribution.indexOf(Math.max(...distribution));
}

/** Average over all ordered food–decoy pairs and all eligible partners.
 * Entry [sent][heard] is the joint contribution to accuracy if sent becomes heard. */
export function contributions(singers: Reef, divers: Reef) {
  const same = singers === divers;
  const result = Array.from({ length: CALLS }, () => new Float64Array(CALLS));
  const signals = singers.map((s) => Array.from({ length: SHELLS }, (_, food) => callProbabilities(s, food)));
  const divisor = SHELLS * (SHELLS - 1) * POPULATION * (POPULATION - Number(same));
  for (let food = 0; food < SHELLS; food++) {
    const total = new Float64Array(CALLS);
    for (const singer of signals) {
      for (let sent = 0; sent < CALLS; sent++) total[sent] += singer[food][sent];
    }
    for (let d = 0; d < POPULATION; d++) {
      for (let heard = 0; heard < CALLS; heard++) {
        let successes = 0;
        for (let other = 0; other < SHELLS; other++) {
          if (other !== food) successes += preferLeft(divers[d], heard, food, other);
        }
        for (let sent = 0; sent < CALLS; sent++) {
          const weight = total[sent] - (same ? signals[d][food][sent] : 0);
          result[sent][heard] += (weight * successes) / divisor;
        }
      }
    }
  }
  return result;
}

export type Matrix = ReturnType<typeof contributions>;

export function accuracy(matrix: Matrix, map: readonly number[] = identity) {
  return map.reduce((p, heard, sent) => p + matrix[sent][heard], 0);
}

export function dictionary(matrix: Matrix) {
  return matrix.map((row) => mostLikely(Array.from(row)));
}

export function preferences(divers: Reef, left: number, right: number) {
  return identity.map(
    (call) => divers.reduce((sum, d) => sum + preferLeft(d, call, left, right), 0) / POPULATION
  );
}

export function interpretation(leftWeight: number, rightWeight: number, rates: number[]) {
  // The translator only sees the pair and the incoming call. Each of the two
  // possible food locations has prior probability 1/2.
  return rates.map((rate) => leftWeight * rate + rightWeight * (1 - rate));
}

export function contextual(singers: Reef, divers: Reef) {
  const calls = vocabulary(singers);
  let score = 0;
  let perfectDiver = 0;
  for (let left = 0; left < SHELLS; left++) {
    for (let right = left + 1; right < SHELLS; right++) {
      const rates = preferences(divers, left, right);
      for (let sent = 0; sent < CALLS; sent++) {
        const a = calls[left][sent],
          b = calls[right][sent];
        score += Math.max(...interpretation(a, b, rates));
        perfectDiver += Math.max(a, b);
      }
    }
  }
  const pairs = SHELLS * (SHELLS - 1);
  return { context: score / pairs, perfectDiver: perfectDiver / pairs };
}
