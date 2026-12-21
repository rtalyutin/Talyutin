import { accuracy, contextual, contributions, dictionary, mostLikely, vocabulary } from './measure.ts';
import type { Frame, Reef } from './world.ts';

export function retained(original: Reef, current: Reef) {
  const before = vocabulary(original);
  return vocabulary(current).filter((calls, shell) => mostLikely(calls) === mostLikely(before[shell])).length;
}

export function results(founders: Frame, end: Frame, reset: Frame) {
  const [a, b] = end.reefs;
  const foreign = contributions(a, b);
  return {
    lunar: accuracy(contributions(a, a)),
    amber: accuracy(contributions(b, b)),
    guest: accuracy(foreign),
    dictionary: accuracy(foreign, dictionary(foreign)),
    context: contextual(a, b).context,
    retainedLunar: retained(founders.reefs[0], a),
    retainedAmber: retained(founders.reefs[1], b),
    resetLunar: retained(founders.reefs[0], reset.reefs[0]),
    resetAmber: retained(founders.reefs[1], reset.reefs[1]),
  };
}
