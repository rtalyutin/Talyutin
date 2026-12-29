import { replacements } from './models.ts';
import { ringers } from './structures.ts';
import { skyline } from './skyline.ts';

// Only genuine dependencies belong here. The bell-ringers' house is set out
// from the new belfry and the rectory from the church, but neither alteration
// is a prerequisite for the other bank or for movement under the bridge.
const supportedBy = new Map([
  ['bell-19', 'usp-19'],
  [ringers.key, 'bell-19'],
  ['tikhon-house', 'tikhon-19'],
  ['volga', 'volga-stone'],
  ['garden-basin', 'pillar-1829'],
]);
export const ensemble = ['usp-19', 'bell-19', 'demidov-law'] as const;
export const calibrated = [...ensemble, 'chrysostom'] as const;
export const attachments = [...ensemble, ...Object.keys(skyline), ...replacements.keys()];

export function inspectAnchors(available: (key: string) => boolean) {
  const missing = new Set(attachments.filter((key) => !available(key)));
  for (const [key, base] of supportedBy) if (missing.has(base)) missing.add(key);
  if (!missing.size) return;
  const square = ensemble.every((key) => !missing.has(key));
  const areas = [];
  if (!square) areas.push('Соборная площадь');
  if (missing.has('volga') || missing.has('volga-stone')) areas.push('Волжский мост');
  if (missing.has('tikhon-house')) areas.push('Ильинско-Тихоновская церковь');
  if (missing.has('pillar-1829') || missing.has('garden-basin')) areas.push('Демидовский сад');
  const locations = areas.length ? ' Затронутые места — ' + areas.join(', ') + '.' : '';
  return {
    missing,
    square,
    message:
      'Для части объектов 1911 года нет надёжной привязки. Сохранён исходный вид этих объектов.' + locations,
  };
}
export type AnchorIssues = ReturnType<typeof inspectAnchors>;
