// Motion for experiment v1. Touch and mouse drive the same normalized pose.
const neutral = () => ({ x: 0, y: 0, eyeX: 0, eyeY: 0, ear: 0 });
const clamp = (value) => Math.max(-1, Math.min(1, value));
const follow = (current, target, elapsed, lag) => target + (current - target) * Math.exp(-elapsed / lag);
const drops = [
  { x: 423, char: 'ネ' },
  { x: 55, char: '+' },
  { x: 407, char: '1' },
  { x: 70, char: 'メ' },
];
export const fallDuration = 1850;
export function fallingGlyph(elapsed, index) {
  const { x, char } = drops[index % drops.length];
  const progress = Math.min(1, elapsed / fallDuration);
  const y = 40 + 292 * progress;
  return { x, y, char, opacity: Math.min(1, progress * 10, (1 - progress) * 8) };
}

export function glyphTarget(glyph) {
  return { x: clamp((glyph.x - 240) / 205), y: clamp((glyph.y - 176) / 160) };
}

// Inputs are CSS pixels for turn detection, normalized coordinates for gaze, ms for time.
// The caller owns the clock, so a recorded gesture can use the same integrator.
export function createTracker() {
  let pose = neutral();
  let direction = 0,
    turnAnchor = null,
    turnTime = 0;
  let earSide = 0,
    earStarted = -Infinity;

  function flick(side, time) {
    if (time - earStarted < 450) return;
    earSide = side;
    earStarted = time;
  }
  function move(x, time) {
    // Measure travel from the last extreme, so a reversal can span several events.
    if (turnAnchor === null || time - turnTime > 200) {
      direction = 0;
      turnAnchor = x;
    }
    const travel = x - turnAnchor;
    if (direction && direction * travel > 0) turnAnchor = x;
    else if (Math.abs(travel) >= 18) {
      const next = Math.sign(travel);
      if (direction && direction !== next) flick(next, time);
      direction = next;
      turnAnchor = x;
    }
    turnTime = time;
  }
  function release() {
    turnAnchor = null;
    direction = 0;
  }
  function step(targetX, targetY, elapsed, time, { eyes = 52, head = 205 } = {}) {
    const eyeX = follow(pose.eyeX, targetX, elapsed, eyes),
      eyeY = follow(pose.eyeY, targetY, elapsed, (eyes * 62) / 52);
    // The neck follows the eyes with a longer response, including when a target disappears.
    const x = follow(pose.x, eyeX, elapsed, head),
      y = follow(pose.y, eyeY, elapsed, (head * 240) / 205);
    const t = Math.min(1, (time - earStarted) / 360);
    const ear = earSide * Math.sin(Math.PI * t) ** 2;
    pose = { x, y, eyeX, eyeY, ear };
    return pose;
  }
  return { move, release, flick, step };
}
