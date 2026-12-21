import { dive, partners, type Random, type Reef, sing, tide } from './world.ts';

export function hunt(reef: Reef, random: Random) {
  const { singer, diver } = partners(random);
  const water = tide(random);
  const { food, left, right } = water;
  const { call } = sing(reef[singer], food, random);
  const { choice } = dive(reef[diver], call, left, right, random);
  // This is a new probe, separate from training. Never apply the two updates.
  return { ...water, call, choice };
}

export type Hunt = ReturnType<typeof hunt>;
