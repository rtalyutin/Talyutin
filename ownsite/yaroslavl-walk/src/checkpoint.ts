import { firstView, peaceEdge, westLimit } from './strelka/peace.ts';
import type { Manifest, Year } from './contract.ts';
import { isYear, previousEdition } from './contract.ts';
import { bridgeSupport } from './strelka/crossing.ts';
import { reach } from './riverbanks.ts';
import { activeIn } from './strelka/plan.ts';
import { pitchLimit, type Viewpoint, type World } from './world.ts';

export const storageKey = 'yaroslavl-walk:strelka';
export interface Checkpoint extends Omit<Viewpoint, 'deck'> {
  version: 1;
  world: string;
  catalogue: string;
  zone: Manifest['zone']['name'];
  coordinates: 1;
  axes: Manifest['zone']['axes'];
  year: Year;
  support: string;
  level: number;
}

type Start =
  { kind: 'empty' } | { kind: 'invalid' } | { kind: 'unavailable' } | { kind: 'candidate'; data: Checkpoint };
type Store = Pick<Storage, 'getItem' | 'setItem'>;

function support(manifest: Manifest, year: Year) {
  return `terrain/${manifest.calendar[year].terrain}`;
}
function valid(value: unknown, manifest: Manifest): value is Checkpoint {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const e = value as Record<string, unknown>;
  const legacy = previousEdition(e.world, e.catalogue) && !!manifest.sites;
  const strelka =
    !!manifest.gardens &&
    e.world === '7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f' &&
    e.catalogue === 'bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b';
  const district = !legacy && !strelka && isYear(e.year, manifest) && activeIn(e.year);
  const [west, north, east, south] = legacy ? [628, 205, 944, 382] : district ? reach : manifest.zone.bounds;
  const range = (n: unknown, a: number, b: number) =>
    typeof n === 'number' && Number.isFinite(n) && n >= a && n <= b;
  return (
    Object.keys(e).length === 13 &&
    e.version === 1 &&
    (legacy || strelka || (e.world === manifest.world && e.catalogue === manifest.catalogue)) &&
    e.zone === manifest.zone.name &&
    e.coordinates === 1 &&
    e.axes === manifest.zone.axes &&
    isYear(e.year, manifest) &&
    (!legacy || ![1902, 1919, 2014].includes(e.year)) &&
    (e.support === support(manifest, e.year) || (district && e.support === bridgeSupport)) &&
    range(e.z, north, south) &&
    (range(e.x, west, east) ||
      (!legacy &&
        !strelka &&
        e.year >= firstView &&
        range(e.x, westLimit, west) &&
        peaceEdge(Number(e.x), Number(e.z)) >= 0)) &&
    range(e.level, -100, 1000) &&
    range(e.yaw, -Math.PI, Math.PI) &&
    range(e.pitch, -pitchLimit, pitchLimit)
  );
}

export function confirmed(world: World, manifest: Manifest): Checkpoint {
  const { x, z, yaw, pitch } = world.pose;
  const foot = world.ground.safe(x, z, world.onBridge ? 'deck' : 'ground');
  if (!foot) throw new Error('Позиция не подтверждена.');
  const value: Checkpoint = {
    version: 1,
    world: manifest.world,
    catalogue: manifest.catalogue,
    zone: manifest.zone.name,
    coordinates: 1,
    axes: manifest.zone.axes,
    year: world.year,
    x,
    z,
    support: foot.deck ? bridgeSupport : support(manifest, world.year),
    level: foot.level,
    yaw,
    pitch,
  };
  if (!valid(value, manifest)) throw new Error('Недопустимая позиция.');
  return value;
}

/** Never install persisted coordinates into the camera before rechecking the target terrain and walls. */
export function restorable(candidate: Checkpoint, world: Pick<World, 'ground' | 'year'>) {
  if (world.year !== candidate.year) return false;
  const deck = candidate.support === bridgeSupport;
  const foot = world.ground.safe(candidate.x, candidate.z, deck ? 'deck' : 'ground');
  return foot !== null && !!foot.deck === deck && Math.abs(foot.level - candidate.level) < 1e-5;
}

export class Journal {
  readonly #open: () => Store;
  readonly #manifest: Manifest;
  #last: string | undefined;
  #disabled = false;
  constructor(manifest: Manifest, open: () => Store = () => window.localStorage) {
    this.#open = open;
    this.#manifest = manifest;
  }
  read(): Start {
    if (this.#disabled) return { kind: 'unavailable' };
    let raw: string | null;
    try {
      raw = this.#open().getItem(storageKey);
    } catch {
      this.#disabled = true;
      return { kind: 'unavailable' };
    }
    if (raw === null) return { kind: 'empty' };
    if (!raw || raw.length > 2048) return { kind: 'invalid' };
    try {
      const data: unknown = JSON.parse(raw);
      if (!valid(data, this.#manifest)) return { kind: 'invalid' };
      this.#last = raw;
      return { kind: 'candidate', data };
    } catch {
      return { kind: 'invalid' };
    }
  }
  save(world: World): boolean {
    if (this.#disabled) return false;
    const raw = JSON.stringify(confirmed(world, this.#manifest));
    if (raw === this.#last) return true;
    try {
      // A single atomic storage write. Never clear a good record before attempting its replacement.
      this.#open().setItem(storageKey, raw);
      this.#last = raw;
      return true;
    } catch {
      this.#disabled = true;
      return false;
    }
  }
}
