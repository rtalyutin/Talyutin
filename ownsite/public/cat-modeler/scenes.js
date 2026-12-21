import { fallDuration, fallingGlyph, glyphTarget } from './hunt.js';

// Capture, pause, slow motion and scrubbing all share this time base.
export const fps = 60;
export const maxFrames = 30 * fps;
const point = (x, y) => ({ x, y });
const ease = (t) => (1 - Math.cos(t * Math.PI)) / 2;

function approach(t) {
  const d = ease(t / 4);
  return point(0.87 - d * 0.8, -0.63 + d * 0.88);
}

function tease(t) {
  return point(-0.8 * Math.cos(t * 6.3), -0.15 - 0.61 * Math.sin(t * 3.15));
}

function introduction(t) {
  if (t < 2.4) return approach(t);
  if (t < 3.2) return point(0.35 - 1.15 * ease((t - 2.4) / 0.8), -0.05);
  if (t < 6.2) return tease(t - 3.2);
  if (t < 6.8) return point(-0.8 + 1.56 * ease((t - 6.2) / 0.6), -0.15 - 0.4 * ease((t - 6.2) / 0.6));
  if (t < 12.6) return point(0.76, -0.55);
  if (t < 13.6) return null;
  return point(-0.75 + 0.38 * ease((t - 13.6) / 1.4), 0.55);
}

function rain(t) {
  const elapsed = (t % 3) * 1000;
  if (elapsed >= fallDuration) return null;
  const glyph = fallingGlyph(elapsed, Math.floor(t / 3));
  return { ...glyphTarget(glyph), glyph };
}

export const scenarios = [
  { id: 'intro', name: 'Знакомство', seconds: 15, at: introduction },
  { id: 'slow', name: 'Медленный подход', seconds: 4, at: approach },
  {
    id: 'turn',
    name: 'Резкий разворот',
    seconds: 4,
    at: (t) => point(0.87 - (1.74 * Math.abs(t - 2)) / 2, 0.28 * Math.sin(t * Math.PI)),
  },
  {
    id: 'orbit',
    name: 'По кругу',
    seconds: 8,
    at: (t) => point(0.83 * Math.cos((t * Math.PI) / 2), 0.75 * Math.sin((t * Math.PI) / 2)),
  },
  { id: 'tease', name: 'Дразнилка', seconds: 6, at: tease },
  { id: 'still', name: 'Замри', seconds: 11, at: (t) => point(0.8, -0.46 + 0.9 * ease(Math.min(1, t))) },
  {
    id: 'return',
    name: 'Исчезновение',
    seconds: 7,
    at: (t) => (t < 2 ? point(0.83, -0.62 + t * 0.6) : t < 4 ? null : point(-0.8, 0.52 - 0.33 * (t - 4))),
  },
  { id: 'rain', name: 'Падающие символы', seconds: 12, at: rain },
];

export function sampleScene(scene) {
  return Array.from({ length: scene.seconds * fps }, (_, i) => scene.at(i / fps));
}
