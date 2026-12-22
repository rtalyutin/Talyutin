import { drawRelief } from './portfolio/relief.js';

const stage = document.querySelector('.reference-scene');
if (stage && window.matchMedia && window.Path2D && window.ResizeObserver && window.IntersectionObserver) {
  observe(stage);
}

// Keep the server-rendered illustration until a frame has actually been painted.
// A page restored from the back/forward cache must not replay the entrance.
function observe(stage) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let firstView = true;
  let pageActive = true;
  let stop;
  const enabled = () => pageActive && !document.hidden && !preference.matches;

  function suspend() {
    stop?.();
    stop = undefined;
  }

  const view = new IntersectionObserver((entries) => {
    if (!enabled() || !entries.at(-1).isIntersecting) {
      suspend();
    } else if (!stop) {
      stop = animate(stage, firstView && window.scrollY < 1);
      firstView = false;
    }
  });

  function configure() {
    if (enabled()) view.observe(stage);
    else {
      view.disconnect();
      suspend();
    }
  }

  preference.addEventListener('change', configure);
  document.addEventListener('visibilitychange', configure);
  window.addEventListener('pagehide', () => {
    pageActive = false;
    configure();
  });
  window.addEventListener('pageshow', () => {
    pageActive = true;
    configure();
  });
  configure();
}

function animate(stage, enter) {
  const frame = stage.querySelector('.relief');
  const still = frame?.querySelector('img');
  const letters = [...stage.querySelectorAll('.signature span')];
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx || !still || !letters.length) return;

  const listeners = new AbortController();
  const options = { passive: true, signal: listeners.signal };
  const resize = new ResizeObserver(([entry]) => {
    if (Math.round(entry.contentRect.width) !== lastWidth) schedule();
  });
  const target = { x: 0, y: 0, letter: 0 };
  const pose = { ...target };
  let pointedLetter = null;
  let active = 0;
  let started;
  let previous;
  let lastWidth;
  let tick;

  function schedule() {
    if (tick === undefined && !listeners.signal.aborted) tick = requestAnimationFrame(paint);
  }

  function highlight(index) {
    if (active === index) return;
    letters[active].classList.remove('current');
    letters[index].classList.add('current');
    active = index;
  }

  function stop() {
    listeners.abort();
    resize.disconnect();
    cancelAnimationFrame(tick);
    canvas.remove();
    still.hidden = false;
    highlight(0);
  }

  function paint(now) {
    tick = undefined;
    const rect = frame.getBoundingClientRect();
    if (!rect.width || rect.bottom <= 0 || rect.top >= window.innerHeight) return;
    lastWidth = Math.round(rect.width);

    // Fold between whole glyphs while the sculpture is still in view. No scroll interception.
    const distance = window.scrollY + rect.top + rect.height * 0.4;
    const progress = Math.max(0, Math.min(1, window.scrollY / Math.max(1, distance)));
    target.letter = pointedLetter ?? Math.round(progress * (letters.length - 1));
    if (started === undefined) {
      started = now;
      pose.letter = target.letter;
    }

    const age = enter ? Math.min(1, (now - started) / 1950) : 1;
    const entrance = (1 - age) ** 2 * Math.cos(age * Math.PI * 1.1);
    const strength = 1 - Math.exp(-Math.min(64, now - (previous ?? now - 16)) / 110);
    let moving = age < 1;
    for (const key of Object.keys(pose)) {
      const delta = target[key] - pose[key];
      if (Math.abs(delta) < 0.002) pose[key] = target[key];
      else {
        pose[key] += delta * strength;
        moving = true;
      }
    }

    // Limit overdraw in motion and resolve fine edges at double density once at rest.
    const size = moving
      ? Math.min(640, Math.round(rect.width * Math.min(2, Math.max(1.2, devicePixelRatio))))
      : Math.min(1400, Math.round(rect.width * 2));
    if (canvas.width !== size) canvas.width = canvas.height = size;
    try {
      drawRelief(ctx, { ...pose, entrance });
    } catch (error) {
      stop();
      console.warn('Portfolio illustration unavailable', error);
      return;
    }
    if (!canvas.isConnected) {
      frame.append(canvas);
      still.hidden = true;
    }
    highlight(Math.round(pose.letter));
    previous = moving ? now : undefined;
    if (moving) schedule();
  }

  function point(event) {
    const rect = stage.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const index = letters.indexOf(event.target);
    if (index >= 0) pointedLetter = index;
    else if (event.pointerType === 'touch') pointedLetter = Math.round(x * (letters.length - 1));
    else pointedLetter = null;
    target.x = index >= 0 ? 0 : 2 * x - 1;
    target.y = index >= 0 ? 0 : 2 * y - 1;
    schedule();
  }

  function reset() {
    target.x = target.y = 0;
    pointedLetter = null;
    schedule();
  }

  resize.observe(frame);
  stage.addEventListener('pointermove', point, options);
  stage.addEventListener('pointerdown', point, options);
  stage.addEventListener(
    'pointerleave',
    (event) => {
      if (event.pointerType !== 'touch') reset();
    },
    options
  );
  stage.addEventListener('pointercancel', reset, options);
  window.addEventListener('scroll', reset, options);
  canvas.addEventListener('contextlost', stop, options);
  schedule();
  return stop;
}
