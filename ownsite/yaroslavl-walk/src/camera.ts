import { closeToFence, sectionRuns } from './strelka/motion.ts';
import type { Box, Draw, Occluder, Pass, Vec3 } from './contract.ts';

export interface Pose {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
}
export const fieldOfView = 60;
export const radians = Math.PI / 180;
export const near = 0.115,
  far = 1500,
  half = Math.tan((fieldOfView * radians) / 2);
export interface View {
  eye: Vec3;
  right: Vec3;
  up: Vec3;
  forward: Vec3;
  clip: Float32Array;
}

export function camera(pose: Pose, aspect: number): View {
  const { x, y, z, yaw, pitch } = pose;
  const c = Math.cos(yaw),
    s = Math.sin(yaw),
    a = Math.cos(pitch),
    b = Math.sin(pitch);
  const forward: Vec3 = [s * a, b, -c * a];
  const right: Vec3 = [c, 0, s];
  const up: Vec3 = [-s * b, a, c * b];
  const clip = new Float32Array(16);
  for (let i = 0; i < 3; i++) {
    clip[i * 4] = right[i] / (half * aspect);
    clip[i * 4 + 1] = up[i] / half;
    clip[i * 4 + 2] = (forward[i] * (far + near)) / (far - near);
    clip[i * 4 + 3] = forward[i];
    right[i] *= half * aspect;
    up[i] *= half;
  }
  clip[14] = (-2 * near * far) / (far - near);
  return { eye: [x, y, z], right, up, forward, clip };
}

export function visible(box: Box, view: View) {
  const m = view.clip,
    eye = view.eye;
  for (let i = 0; i < 3; i++) {
    for (let sign = -1; sign <= 1; sign += 2) {
      const a = m[3] + sign * m[i],
        b = m[7] + sign * m[4 + i],
        c = m[11] + sign * m[8 + i];
      const distance =
        (box[a > 0 ? 3 : 0] - eye[0]) * a +
        (box[b > 0 ? 4 : 1] - eye[1]) * b +
        (box[c > 0 ? 5 : 2] - eye[2]) * c;
      if (distance + sign * m[12 + i] < -0.05) return false;
    }
  }
  return true;
}
export function distanceSquared(box: Box, eye: Vec3) {
  const x = Math.max(box[0] - eye[0], 0, eye[0] - box[3]);
  const z = Math.max(box[2] - eye[2], 0, eye[2] - box[5]);
  return x * x + z * z;
}

// The projection of a solid rectangle forms a convex volume behind it. Reject
// a box only when rays to all eight corners pass strictly inside that rectangle.
function hidden(box: Box, eye: Vec3, [x0, z0, x1, z1, bottom, top]: Occluder): boolean {
  const dx = x1 - x0,
    dz = z1 - z0,
    length2 = dx * dx + dz * dz;
  const side = (eye[2] - z0) * dx - (eye[0] - x0) * dz;
  if (side * side < 0.4 ** 2 * length2) return false;
  for (let i = 0; i < 4; i++) {
    const x = box[i & 1 ? 3 : 0],
      z = box[i & 2 ? 5 : 2];
    const distance = (z - z0) * dx - (x - x0) * dz;
    if (side * distance >= 0) return false;
    const t = side / (side - distance);
    const along = (eye[0] + t * (x - eye[0]) - x0) * dx + (eye[2] + t * (z - eye[2]) - z0) * dz;
    if (
      along <= 0 ||
      along >= length2 ||
      eye[1] + t * (box[1] - eye[1]) <= bottom ||
      eye[1] + t * (box[4] - eye[1]) >= top
    )
      return false;
  }
  return true;
}

// A separate small render target is shared by the vessels and sampled only by water.
// Its aspect ratio is independent of the projection, which follows the main view.
export const mirrorSize = { width: 768, height: 432 };
export type Batches = Record<Pass | 'mirror', Draw[]>;
export function distantRange(draw: Draw, eye?: Vec3): Draw | undefined {
  const lod = draw.distant;
  if (!lod) return draw;
  if (eye) {
    const fence = lod.key ? closeToFence(lod.key, eye[0], -eye[2], lod.beyond) : undefined;
    if (fence ?? distanceSquared(draw.box, eye) < lod.beyond ** 2) return draw;
  }
  return lod.length ? { ...draw, start: lod.start, length: lod.length } : undefined;
}
export function frame(draws: Draw[], view: View, panels: readonly Occluder[] = [], moving = false): Batches {
  const result: Batches = { masonry: [], land: [], grove: [], meadow: [], water: [], sky: [], mirror: [] };
  for (const original of draws) {
    const segmented = moving && original.distant?.sections;
    const draw = moving && !segmented ? distantRange(original, view.eye) : original;
    if (!draw) continue;
    const [x0, y0, z0, x1, y1, z1] = draw.box;
    // In this release only hulls cross the waterline. Test reflected bounds
    // independently: the sail may be above the screen while its image is visible.
    if (draw.pass === 'masonry' && y0 < 0 && y1 > 0 && visible([x0, -y1, z0, x1, 0, z1], view))
      result.mirror.push(draw);
    if (draw.pass === 'meadow' && distanceSquared(draw.box, view.eye) > 54 ** 2) continue;
    if (
      draw.pass === 'sky' ||
      (visible(draw.box, view) && !panels.some((panel) => hidden(draw.box, view.eye, panel)))
    )
      if (segmented && draw.distant) {
        for (const part of sectionRuns(segmented, view.eye[0], -view.eye[2])) {
          const base = part.far ? draw.distant : draw;
          result[draw.pass].push({ ...draw, start: base.start + part.start, length: part.length });
        }
      } else result[draw.pass].push(draw);
  }
  if (!result.water.length) result.mirror.length = 0;
  for (const list of Object.values(result)) {
    list.sort((a, b) => distanceSquared(a.box, view.eye) - distanceSquared(b.box, view.eye));
  }
  return result;
}

export interface Renderer {
  render(pose: Pose, time: number, moving?: boolean): number;
  available(): boolean;
  finish(): void;
  dispose(): void;
}
