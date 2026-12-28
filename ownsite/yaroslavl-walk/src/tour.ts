import { radians } from './camera.ts';
import trail from './trail.json' with { type: 'json' };
import { maxDelta, pace, type Viewpoint, type World } from './world.ts';

export const tourSeconds = 32;
const intervals = 128;
function point(t: number) {
  const u = 1 - t;
  const axis = (i: number) =>
    u * u * u * trail[0][i] +
    3 * u * u * t * trail[1][i] +
    3 * u * t * t * trail[2][i] +
    t * t * t * trail[3][i];
  return { x: axis(0), z: axis(1) };
}
const lengths = [0];
for (let i = 1; i <= intervals; i++) {
  const a = point((i - 1) / intervals),
    b = point(i / intervals);
  lengths.push(lengths[i - 1] + Math.hypot(a.x - b.x, a.z - b.z));
}
export const tourLength = lengths[intervals];

function ease(value: number, start: number, stop: number) {
  const t = Math.max(0, Math.min(1, (value - start) / (stop - start)));
  return t * t * (3 - 2 * t);
}

// Ramp the walking speed up and down over 1.4 seconds. Distance, rather
// than the cubic parameter, determines the stride on bends.
export function alongTrail(seconds: number) {
  const ramp = 1.4,
    duration = 21.6;
  const t = Math.max(0, Math.min(duration, seconds - 0.7));
  const cruise = duration - ramp;
  const travel =
    t < ramp ? (t * t) / (2 * ramp) : t > cruise ? cruise - (duration - t) ** 2 / (2 * ramp) : t - ramp * 0.5;
  return (tourLength * travel) / cruise;
}
export function tourPose(seconds: number): Viewpoint {
  const path = alongTrail(seconds);
  let i = 1;
  while (i < intervals && lengths[i] < path) i++;
  const fraction = (path - lengths[i - 1]) / (lengths[i] - lengths[i - 1]);
  const sweep = (start: number, stop: number) => ease(seconds, start, stop);
  // A glance into the canopy and down to the verge, then across the
  // facade, up to the capitals and finally round to the embankment.
  const yaw =
    -52 -
    47 * sweep(0.45, 4.72) +
    50 * sweep(4.72, 9.3) +
    13 * sweep(9.3, 13.2) -
    18 * sweep(13.2, 21.8) -
    151 * sweep(23.1, 31.25);
  const pitch =
    8.5 +
    5 * sweep(0.25, 2.1) -
    23 * sweep(2.1, 5.1) +
    24 * sweep(5.1, 9.8) -
    5 * sweep(9.8, 13.4) +
    27 * sweep(13.4, 22.7) -
    35 * sweep(23, 28.5);
  return {
    ...point((i - 1 + fraction) / intervals),
    yaw: Math.atan2(Math.sin(yaw * radians), Math.cos(yaw * radians)),
    pitch: pitch * radians,
  };
}

/** Uses exactly the same collision and height queries as free movement. */
export class Tour {
  #time = 0;
  advance(world: World, seconds: number) {
    const dt = Math.max(0, Math.min(seconds, maxDelta));
    if (!dt) return true;
    this.#time = Math.min(tourSeconds, this.#time + dt);
    const target = tourPose(this.#time);
    const p = world.pose;
    const dx = (target.x - p.x) / (dt * pace),
      dz = (target.z - p.z) / (dt * pace);
    const c = Math.cos(p.yaw),
      s = Math.sin(p.yaw);
    world.step({ side: dx * c + dz * s, straight: dx * s - dz * c, turn: 0, tilt: 0 }, dt);
    world.look(target.yaw - p.yaw, target.pitch - p.pitch);
    const result = world.pose;
    const arrived = Math.hypot(result.x - target.x, result.z - target.z) < 0.025;
    return arrived && this.#time < tourSeconds;
  }
}

/** Approximate the worn centre of the trail for the sound underfoot. */
const samples = lengths.map((_, i) => point(i / intervals));
export function onTrail(x: number, z: number) {
  return samples.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < 0.46);
}
