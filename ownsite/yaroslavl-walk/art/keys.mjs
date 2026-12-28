// Bake server-independent keyframes for the editable .blend using the game clock.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { tourPose, tourSeconds } from '../src/tour.ts';
import { visitorPose, visitorCount } from '../src/visitors.ts';
import { World } from '../src/world.ts';

const scene = JSON.parse(await readFile('public/yaroslavl-walk/scene.json', 'utf8'));
const fps = 30;
const frames = [];
let angle = 0;
for (let frame = 0; frame <= fps * tourSeconds; frame += 3) {
  const seconds = frame / fps;
  const camera = new World(scene, tourPose(seconds)).pose;
  const turn = camera.yaw - angle;
  angle += Math.atan2(Math.sin(turn), Math.cos(turn));
  camera.yaw = angle;
  const people = Array.from({ length: visitorCount }, (_, i) => visitorPose(i, seconds, scene.heights));
  frames.push({ frame: frame + 1, camera, people });
}
await mkdir('work/garden', { recursive: true });
await writeFile('work/garden/actors.json', JSON.stringify({ frames, fps, duration: fps * tourSeconds }));
