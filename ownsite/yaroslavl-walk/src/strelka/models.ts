import type { Support } from './alignment.ts';
import { ringers, lodge, type Structure } from './structures.ts';
import { school, realSchool } from './school.ts';
import { parishHouse, rectory } from './rectory.ts';
import { palace, councilHouse } from './chambers.ts';
import { compounds } from './compounds.ts';
import { estates } from './estates.ts';
import { monument, basin } from './monument.ts';
import { riverRail } from './promenade.ts';
import { arsenal1911 } from './crossing.ts';
import { stoneBridge, powderTower } from './arsenal.ts';

export const replacements = new Map<string, (level: Support) => Structure>([
  ...estates,
  ...compounds,
  [palace.key, councilHouse],
  [parishHouse.key, rectory],
  [school.key, realSchool],
  [ringers.key, lodge],
  ['volga-stone', stoneBridge],
  ['volga', () => powderTower(arsenal1911.v, true)],
  ['volga-rail', riverRail],
  ['pillar-1829', monument],
  ['garden-basin', basin],
]);
