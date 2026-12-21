import { identity, interpretation, mostLikely, preferences, vocabulary } from './measure.ts';
import { type Reef, SHELLS } from './world.ts';

export function favorites(reef: Reef, call: number) {
  return vocabulary(reef).flatMap((p, i) => (mostLikely(p) === call ? [i] : []));
}

/** Posterior given the message and a visible pair. Neither the translator nor
 * the illustrative example selector gets to see a sampled food location. */
export function contexts(singers: Reef, divers: Reef, call: number) {
  const songs = vocabulary(singers);
  const rows = [];
  for (let a = 0; a < SHELLS; a++) {
    for (let b = a + 1; b < SHELLS; b++) {
      const weights = [songs[a][call], songs[b][call]];
      const p = weights[0] / (weights[0] + weights[1]);
      const scores = interpretation(p, 1 - p, preferences(divers, a, b));
      const target = p >= 0.5 ? a : b;
      const best = mostLikely(scores);
      rows.push({
        a,
        b,
        target,
        other: target === a ? b : a,
        best,
        success: scores[best],
        direct: scores[call],
        evidence: Math.max(...weights),
        margin: scores[best] - Math.max(...identity.filter((i) => i !== best).map((i) => scores[i])),
      });
    }
  }
  return rows;
}

export type Example = ReturnType<typeof contexts>[number];

/** Prefer two clear examples with a common alternative. All 28 pairs are
 * available for inspection regardless of which examples are shown first. */
export function contrast(rows: Example[]) {
  let score = -Infinity;
  let pair = [rows[0], rows[1]];
  for (const first of rows) {
    for (const second of rows) {
      if (first === second || first.other !== second.other) continue;
      const value =
        Number(first.best !== second.best) +
        Math.min(first.evidence, second.evidence) +
        first.success +
        second.success +
        0.25 * (first.margin + second.margin);
      if (value > score) {
        score = value;
        pair = [first, second];
      }
    }
  }
  return pair;
}
