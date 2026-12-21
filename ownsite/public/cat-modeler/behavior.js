import { createTracker } from './hunt.js';
import { fps } from './scenes.js';

export const parameters = [
  { key: 'eyes', name: 'Реакция глаз', min: 20, max: 160, step: 1, unit: 'мс' },
  { key: 'head', name: 'Инерция головы', min: 80, max: 520, step: 5, unit: 'мс' },
  { key: 'curiosity', name: 'Любопытство', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'alertness', name: 'Настороженность', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'patience', name: 'Потеря интереса', min: 1, max: 9, step: 0.5, unit: 'с' },
];

export const presets = [
  { name: 'Любопытный', eyes: 42, head: 265, curiosity: 85, alertness: 55, patience: 4.5 },
  { name: 'Соня', eyes: 125, head: 480, curiosity: 35, alertness: 10, patience: 1.5 },
  { name: 'Охотник', eyes: 24, head: 125, curiosity: 55, alertness: 86, patience: 8 },
  { name: 'Осторожный', eyes: 64, head: 360, curiosity: 60, alertness: 100, patience: 3 },
];

/** @typedef {{eyes:number, head:number, curiosity:number, alertness:number, patience:number}} Settings */
/** @returns {Settings | null} */
export function readSettings(value) {
  if (!value || typeof value !== 'object') return null;
  for (const { key, min, max, step } of parameters) {
    const n = value[key];
    if (!Number.isFinite(n) || n < min || n > max || !Number.isInteger((n - min) / step)) return null;
  }
  const { eyes, head, curiosity, alertness, patience } = value;
  return { eyes, head, curiosity, alertness, patience };
}

const dt = 1000 / fps;
const smooth = (previous, next, lag) => next + (previous - next) * Math.exp(-dt / lag);
const limit = (n) => Math.min(1, Math.max(-1, n));

// A seeded schedule keeps blink and glance timing independent of the display frame rate.
function makeBlink(seed) {
  let index = 0,
    start = 1550 + (seed % 800),
    span = 200;
  return (time, sleepy) => {
    if (time > start + span) {
      index++;
      start = time + 2300 + ((index * 1637 + seed * 101) % 2100);
      span = sleepy ? 490 : 210;
    }
    const phase = (time - start) / span;
    return phase < 0 ? 0 : Math.sin(Math.PI * phase) ** 2;
  };
}

function observeMotion() {
  let previous = null,
    anchor = null,
    lastMoved = 0,
    lastSeen = 0;
  let direction = 0,
    extreme = 0,
    lastTurn = -Infinity;
  let startledUntil = 0,
    alertUntil = 0,
    huntingUntil = 0;
  return (point, time, { alertness, patience }) => {
    const threshold = 4.8 - alertness * 0.035;
    if (!point) {
      previous = anchor = null;
      direction = 0;
      lastTurn = -Infinity;
      startledUntil = alertUntil = huntingUntil = 0;
      return 'calm';
    }
    if (!previous) {
      if (time - lastSeen >= 450) startledUntil = time + 520;
      extreme = point.x;
    }
    const distance = previous ? Math.hypot(point.x - previous.x, point.y - previous.y) : 0;
    // Ignore pointer jitter without losing a very slow approach.
    if (!anchor || Math.hypot(point.x - anchor.x, point.y - anchor.y) > 0.025) {
      anchor = point;
      lastMoved = time;
    }
    const dx = point.x - extreme;
    if (direction * dx > 0) extreme = point.x;
    else if (Math.abs(dx) >= 0.09) {
      if (direction) {
        if (time - lastTurn < 1050) huntingUntil = time + 1080;
        lastTurn = time;
        alertUntil = time + 425;
      }
      direction = Math.sign(dx);
      extreme = point.x;
    }
    if (distance > 0.4) startledUntil = time + 500;
    if (distance * fps > threshold) alertUntil = time + 360;
    previous = point;
    lastSeen = time;
    if (time < startledUntil) return 'surprised';
    if (time - lastMoved >= patience * 1000) return 'bored';
    if (time < huntingUntil) return 'hunting';
    if (time < alertUntil) return 'alert';
    return 'curious';
  };
}

// A single call advances both cats by exactly one frame. A target is a normalized
// {x, y} with an optional rain glyph, or null when the visitor leaves the stage.
export function createPair(settings, seed = 41) {
  let options;
  function configure(value) {
    const next = readSettings(value);
    if (!next) throw new RangeError('Недопустимые параметры поведения');
    options = next;
  }
  configure(settings);
  const reference = createTracker();
  const experiment = createTracker();
  const observe = observeMotion();
  const blink = makeBlink(seed);
  let index = 0,
    lastTarget = null,
    lastState = 'calm';
  let lean = 0,
    roll = 0,
    pupil = 1,
    lids = 0,
    glance = 1;

  function step(target) {
    const curiosity = options.curiosity / 100;
    const sensitivity = options.alertness / 100;
    const time = index++ * dt;
    const state = observe(target, time, options);
    const x = target?.x ?? 0,
      y = target?.y ?? 0;
    const glyph = target?.glyph ?? null;
    const side = x < 0 ? -1 : 1;
    for (const tracker of [reference, experiment]) {
      if (!target) tracker.release();
      else if (glyph) {
        if (!lastTarget?.glyph) tracker.flick(side, time);
      } else if (x !== lastTarget?.x || y !== lastTarget?.y) {
        tracker.move((x + 1) * 240, time);
      }
    }
    lastTarget = target;
    const a = { ...reference.step(x, y, dt, time), glyph };

    // Reversals first draw the ears, then the cat crouches and keeps its head still.
    const asleep = state === 'bored';
    const hunting = state === 'hunting';
    const alert = state === 'alert' || state === 'surprised';
    if (state !== lastState) {
      if (alert) experiment.flick(side, time);
      if (asleep) glance = -side;
    }
    lastState = state;
    const breath = Math.sin(time / 780 + seed);
    const gazeX = asleep ? 0.78 * glance : x;
    const gazeY = asleep ? 0.34 + 0.07 * breath : y;
    const pose = experiment.step(gazeX, gazeY, dt, time, options);

    const tilt = state === 'curious' ? limit(x * 3) * 11 * curiosity : asleep ? 5 * glance : 0;
    const depth = hunting
      ? 35
      : state === 'surprised'
        ? -33
        : alert
          ? -12
          : asleep
            ? -17
            : state === 'curious'
              ? 16 * curiosity
              : 0;
    const dilation = state === 'surprised' ? 3.5 : hunting ? 2.35 : alert ? 1.7 + sensitivity : 1.15;
    roll = smooth(roll, tilt, alert ? 96 : 320);
    lean = smooth(lean, depth, alert ? 84 : 230);
    pupil = smooth(pupil, dilation, alert ? 50 : 245);
    lids = smooth(lids, asleep ? 0.5 : hunting ? 0.17 : state === 'calm' ? 0.12 : 0, 185);
    const close = blink(time, asleep || state === 'calm');
    const b = {
      ...pose,
      glyph,
      pupil,
      roll: roll + 0.62 * breath,
      lean: lean + 2 * breath,
      blink: lids + (1 - lids) * close,
      ear: pose.ear * (0.55 + 0.45 * sensitivity),
      x: pose.x * (1 - Math.max(0, lean) / 70),
      y: limit(pose.y + lean * 0.004),
    };
    return { a, b, state, target };
  }
  return Object.assign(step, { configure });
}
