import cameras from './cameras.json' with { type: 'json' };
import { activeIn, interval } from './plan.ts';

export type Sight = (typeof cameras)[number];
export type Gaze = { x: number; y: number; heading: number; tilt: number };
export const sights: readonly Sight[] = cameras;

export function forModel(key: string, year: number) {
  return activeIn(year) ? sights.find((s) => s.model === key) : undefined;
}

// A visitor may turn at a stop. A link can change the direction there,
// never the support, the layer, the model ID or an asset path.
export function readSight(query: URLSearchParams, param: 'strelka' | 'object' = 'strelka') {
  if (
    query.getAll('year').length !== 1 ||
    query.get('year') !== String(interval.from) ||
    query.getAll(param).length !== 1
  )
    return;
  const key = query.get(param);
  const sight = sights.find((s) => s.key === key && (param !== 'object' || s.model === key));
  if (!sight) return;
  const look = query.getAll('look');
  const [x, y, heading, tilt] = sight.view;
  if (!look.length) return { sight, x, y, heading, tilt };
  if (look.length !== 1 || !/^-?\d{1,3}(?:\.\d{1,2})?,-?\d{1,2}(?:\.\d{1,2})?$/.test(look[0])) return;
  const [h, t] = look[0].split(',').map(Number);
  if (Math.abs(h) <= 180 && t >= -77 && t <= 74) return { sight, x, y, heading: h, tilt: t };
}

function orientation(sight: Sight, camera?: Gaze) {
  const [x, y, heading, tilt] = sight.view;
  if (!camera || Math.hypot(camera.x - x, camera.y - y) > 0.025) return '';
  const h = Math.round(camera.heading * 100) / 100;
  const t = Math.round(Math.min(74, Math.max(-77, camera.tilt)) * 100) / 100;
  if (!Number.isFinite(t) || !(Math.abs(h) <= 180) || (heading === h && tilt === t)) return '';
  return '&look=' + h + ',' + t;
}
function fragment(sight: Sight, param: 'object' | 'strelka', look: string) {
  return '#' + param + '=' + encodeURIComponent(sight.key) + '&year=' + interval.from + look;
}

export function walkLink(sight: Sight, camera?: Gaze) {
  const look = orientation(sight, camera);
  const suffix = sight.key === 'usp-19' && !look ? '#sobornaya-1911' : fragment(sight, 'strelka', look);
  return '/yaroslavl-walk' + suffix;
}
export function atlasLink(sight: Sight, camera?: Gaze) {
  return (
    '/yaroslavl' +
    fragment(sight, sight.model === sight.key ? 'object' : 'strelka', orientation(sight, camera))
  );
}
