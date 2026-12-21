import { accuracy, contributions, mostLikely, vocabulary } from './measure.ts';
import { dive, history, type Random, type Reef, sing, TURNOVER, tide } from './world.ts';

export const GENERATIONS = 100;

function modes(reef: Reef) {
  return vocabulary(reef).map(mostLikely);
}

/** At each census the reef has turned over entirely. Only frozen probes
 * compare cohorts. The founders never participate in a later training trial. */
export function legacy(seed: number, generations = GENERATIONS) {
  const [, founders, ...epochs] = history(seed, 'gradual', TURNOVER, generations);
  return founders.reefs.flatMap((original, side) => {
    const first = modes(original);
    const uninterrupted = first.map(() => true);
    return epochs.map(({ reefs }, index) => {
      const reef = reefs[side];
      const other = reefs[1 - side];
      const current = modes(reef);
      const match = current.map((call, i) => call === first[i]);
      for (let i = 0; i < match.length; i++) if (!match[i]) uninterrupted[i] = false;
      return {
        seed,
        side,
        generation: index + 1,
        retained: match.filter(Boolean).length,
        continuous: uninterrupted.filter(Boolean).length,
        first: accuracy(contributions(original, reef)),
        local: accuracy(contributions(reef, reef)),
        foreign: accuracy(contributions(original, other)),
        calls: current.join(''),
      };
    });
  });
}

export function record(founders: Reef, shell: number, random: Random) {
  const singer = founders[Math.floor(random() * founders.length)];
  return sing(singer, shell, random).call;
}

export function hear(future: Reef, call: number, food: number, random: Random) {
  const { left, right } = tide(random, food);
  const listener = future[Math.floor(random() * future.length)];
  return { left, right, choice: dive(listener, call, left, right, random).choice };
}
