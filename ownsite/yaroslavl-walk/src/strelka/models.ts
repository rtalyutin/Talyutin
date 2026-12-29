import type { Support } from './alignment.ts';
import { ringers, lodge, type Structure } from './structures.ts';
import { monument, basin } from './monument.ts';
import { riverRail } from './promenade.ts';
import { stoneBridge, powderTower } from './arsenal.ts';

export const replacements = new Map<string, (level: Support) => Structure>([
  [ringers.key, lodge],
  ['volga-stone', stoneBridge],
  ['volga', powderTower],
  ['volga-rail', riverRail],
  ['pillar-1829', monument],
  ['garden-basin', basin],
]);
