import { enhanceFounders } from '/ai-code/founders.js';
import { enhanceCases } from '/ai-code/cases.js';
import { createScheduler } from '/ai-code/motion/glyph-renderer.js';
import { createMatrixCat } from './cat.js';
import { createHunt } from './hunt.js';
import { createRain, sampleInterface } from './particles.js';
import { enhanceRequest } from './request.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const forced = matchMedia('(forced-colors: active)');
enhanceFounders();
enhanceCases(reduced);
enhanceRequest();

const menu = document.querySelector('.mobile-menu');
const summary = menu.querySelector('summary');
menu.addEventListener('toggle', () => summary.setAttribute('aria-label', menu.open ? 'Закрыть меню' : 'Открыть меню'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    summary.focus();
  }
});

// All navigation and disclosures work independently of the portrait.
const grid = document.querySelector('.hero-grid');
const cat = grid.querySelector('#cat');
const control = document.createElement('button');
control.type = 'button';
control.id = 'matrix-control';
control.hidden = true;
control.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2.4 7.1M3 4v7h7"/></svg><span>Собрать из кода</span>';
grid.querySelector('.cat-stage').append(control);
const label = control.querySelector('span');

let rain, gaze, portrait, replay;
const scheduler = createScheduler(disableMotion);
const staticMode = () => reduced.matches || forced.matches || !window.IntersectionObserver;
function finishReplay() {
  if (!replay) return;
  for (const atom of replay.atoms) atom.classList.remove('matrix-piece');
  for (const animation of replay.animations) animation.cancel();
  replay = null;
  rain.release();
  label.textContent = 'Собрать из кода';
  queueMicrotask(() => gaze?.wake());
}
function disableMotion() {
  finishReplay();
  scheduler.clear();
  gaze?.stop();
  portrait?.dispose();
  portrait = gaze = null;
  control.hidden = true;
}
function playFrame(time) {
  if (!replay) return false;
  const opacity = rain.draw(replay, time);
  if (opacity <= 0) {
    finishReplay();
    return false;
  }
  if (opacity < 1 && !replay.animations.length) {
    for (const atom of replay.atoms) {
      atom.classList.remove('matrix-piece');
      replay.animations.push(atom.animate([{opacity: 0}, {opacity: 1}], {duration: replay.duration * .08}));
    }
  }
  return true;
}
control.addEventListener('click', () => {
  if (replay) return finishReplay();
  try {
    scheduler.remove(entrance);
    gaze.reset();
    replay = {element: grid, ...sampleInterface(grid), animations: []};
    label.textContent = 'Пропустить сборку';
    rain.attach(replay, control);
    replay.start = performance.now();
    for (const atom of replay.atoms) atom.classList.add('matrix-piece');
    scheduler.add(playFrame);
  } catch { disableMotion(); }
});

// A short curtain of code settles into a still backdrop. Off-screen and idle
// portraits don't keep a canvas loop alive.
let startTime, paintedAt;
function entrance(time) {
  startTime ??= time;
  if (time - startTime >= 4000) return false;
  if (!paintedAt || time - paintedAt >= 50) {
    rain.paintBackdrop(time - startTime);
    paintedAt = time;
  }
  return true;
}
function enableMotion() {
  if (staticMode() || portrait) return;
  try {
    portrait = createMatrixCat(cat);
    gaze = createHunt(cat, scheduler, () => !replay, portrait);
    control.hidden = false;
    if (!location.hash) scheduler.add(entrance);
  } catch { disableMotion(); }
}
function preferencesChanged() {
  if (staticMode()) disableMotion();
  else enableMotion();
}
function settle() {
  scheduler.remove(entrance);
  finishReplay();
}

try {
  rain = createRain(document.querySelector('#code-layer'));
  enableMotion();
  reduced.addEventListener('change', preferencesChanged);
  forced.addEventListener('change', preferencesChanged);
  window.addEventListener('resize', () => { settle(); rain.resize(); });
  window.addEventListener('scroll', settle, {passive: true});
  document.addEventListener('matrix-themechange', () => { settle(); rain.paintBackdrop(0); });
  document.addEventListener('focusin', event => { if (event.target !== control) finishReplay(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') settle(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) settle(); });
  window.addEventListener('pagehide', settle);
} catch { disableMotion(); }
