import type { Vec2 } from '../contract.ts';

// One Y3D1 address, two streets. Keep the existing generic predecessor on
// its original row rather than adding an overlapping copy to the survey.
export const bakery = 16407;
export const corner = 18958;
export const streetAsset = 'andropova.json.gz';
export const address = 'Андропова, 25/9';
export const house = 'house-w45016403';
export const centre: Vec2 = [-66.652, 178.407];

// First *display* dates, not foundation dates. See docs/yaroslavl-bukharin.md.
export const manorFrom = 1850;
export const shopFrom = 1905;
// Levin cites 1955. PastVu 2025687 still shows separate roofs and is
// catalogued as 1956. Only the next atlas date switches to the survey.
export const winterPhoto = 1956;
export const unitedFrom = 1957;
export function isParcel(id: number) {
  return id === bakery || id === corner;
}

export type Body = 'manor' | 'bread' | 'shop' | 'confectionery' | 'former';
export const isManor = (body: Body) => body === 'manor' || body === 'bread';
export function bodyAt(id: number, year: number): Body | undefined {
  if (year >= unitedFrom) return;
  if (id === corner && year >= manorFrom) return year === winterPhoto ? 'bread' : 'manor';
  if (id !== bakery || year < shopFrom) return;
  return year < 1911 ? 'shop' : year < 1918 ? 'confectionery' : 'former';
}

// Coordinates in the east/north grid. Start at the wall shared with the
// Bristol plot, follow Ekaterininskaya towards Vsekhsvyatskaya. Only the
// existing street line and the corner are surveyed. No historic lot plan.
export const bristol: Vec2 = [-44.54, 160.8];
export const crossing: Vec2 = [-72.72, 200.03];
export const frontage = Math.hypot(crossing[0] - bristol[0], crossing[1] - bristol[1]);
const dx = (crossing[0] - bristol[0]) / frontage;
const dy = (crossing[1] - bristol[1]) / frontage;
export function along(u: number, inward = 0): Vec2 {
  return [bristol[0] + dx * u - dy * inward, bristol[1] + dy * u + dx * inward];
}
