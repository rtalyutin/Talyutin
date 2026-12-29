import { type Pose, radians } from './camera.ts';
import type { Scene } from './contract.ts';
import { eyeHeight, type Foot, Ground, type Limit } from './ground.ts';

export type Viewpoint = Pick<Pose, 'x' | 'z' | 'yaw' | 'pitch'> & { deck?: boolean };
// In 1911 the original starting point is almost under a portico.
export const start: Viewpoint = { x: 775, z: 379, yaw: -52 * radians, pitch: 8.5 * radians };
export function initialView(aspect: number): Viewpoint {
  // Frame the cupolas above the college in portrait mode, without moving the observer.
  const narrow = Math.max(0, Math.min(1, (1.59 - aspect) / 1.07));
  return { ...start, yaw: start.yaw + narrow * 18 * radians, pitch: start.pitch - narrow * 4 * radians };
}
export const pace = 2.16;
export const runPace = 5;
export type Gait = 'walk' | 'run';
export const maxDelta = 0.24;
export const sensitivity = 0.0021;
export const pitchLimit = 83 * radians;
export interface Axes {
  side: number;
  straight: number;
  turn: number;
  tilt: number;
}
function axis(
  keys: ReadonlySet<string>,
  positive: string,
  negative: string,
  positiveAlt?: string,
  negativeAlt?: string
) {
  return (
    Number(keys.has(positive) || (positiveAlt !== undefined && keys.has(positiveAlt))) -
    Number(keys.has(negative) || (negativeAlt !== undefined && keys.has(negativeAlt)))
  );
}
export function keyboard(keys: ReadonlySet<string>): Axes {
  return {
    straight: axis(keys, 'KeyW', 'KeyS', 'ArrowUp', 'ArrowDown'),
    side: axis(keys, 'KeyD', 'KeyA', 'ArrowRight', 'ArrowLeft'),
    turn: axis(keys, 'KeyL', 'KeyJ'),
    tilt: axis(keys, 'KeyI', 'KeyK'),
  };
}
export function boundedPitch(angle: number) {
  return Math.max(-pitchLimit, Math.min(pitchLimit, angle));
}

export class World {
  readonly year: Scene['year'];
  readonly ground: Ground;
  #place: Foot;
  #yaw: number;
  #pitch: number;
  #contact: Limit = null;
  #obstacle: number | undefined;

  constructor(scene: Scene, origin: Viewpoint = start) {
    this.ground = new Ground(scene.heights, scene.bounds, scene.barriers);
    const pos = this.ground.safe(origin.x, origin.z, origin.deck === false ? 'ground' : 'highest');
    if (!pos || !Number.isFinite(origin.yaw) || !Number.isFinite(origin.pitch))
      throw new Error('Начальная точка недоступна. Проверьте комплект квартала.');
    this.year = scene.year;
    this.#place = pos;
    this.#yaw = origin.yaw;
    this.#pitch = boundedPitch(origin.pitch);
  }

  get pose(): Pose {
    const { x, z, level } = this.#place;
    return { x, z, y: level + eyeHeight, yaw: this.#yaw, pitch: this.#pitch };
  }
  get onBridge() {
    return this.#place.deck === true;
  }
  get limit() {
    return this.#contact;
  }
  get obstacle() {
    return this.#obstacle;
  }
  get notice() {
    const { x, z } = this.#place;
    if (this.ground.distanceToEdge(x, z) < 2.1) return 'Здесь заканчивается доступный участок';
    if (this.#contact === 'water') return 'Здесь начинается вода';
    if (this.#contact === 'unknown') return 'Нет данных о рельефе';
    if (this.#contact === 'slope') return 'Здесь слишком крутой склон';
    return '';
  }
  look(yaw: number, pitch: number) {
    if (!Number.isFinite(yaw) || !Number.isFinite(pitch)) return;
    const angle = this.#yaw + yaw;
    this.#yaw = Math.atan2(Math.sin(angle), Math.cos(angle));
    this.#pitch = boundedPitch(this.#pitch + pitch);
  }
  step(input: Axes, seconds: number, gait: Gait = 'walk') {
    if (!Number.isFinite(seconds) || seconds <= 0) return;
    const { side, straight, turn, tilt } = input;
    const dt = Math.min(seconds, maxDelta);
    if (turn || tilt) this.look(turn * dt * 1.52, tilt * dt * 1.28);
    if (!side && !straight) return;
    const speed = (dt * (gait === 'run' ? runPace : pace)) / Math.max(1, Math.hypot(side, straight));
    const s = Math.sin(this.#yaw),
      c = Math.cos(this.#yaw);
    const moved = this.ground.move(
      this.#place,
      (s * straight + c * side) * speed,
      (-c * straight + s * side) * speed
    );
    this.#place = moved;
    this.#contact = moved.limit;
    this.#obstacle = moved.object;
  }
}

export function arrive(scene: Scene, from: Viewpoint) {
  const ground = new Ground(scene.heights, scene.bounds, scene.barriers);
  const landing = ground.landing(from.x, from.z, from.deck === false ? 'ground' : 'highest');
  if (landing.kind === 'blocked') return landing;
  const { x, z } = landing.foot;
  const world = new World(scene, { x, z, yaw: from.yaw, pitch: from.pitch, deck: !!landing.foot.deck });
  return { ...landing, world };
}
