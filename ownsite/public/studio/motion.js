import { createScheduler } from '/ai-code/motion/glyph-renderer.js';
import { createMatrixCat } from '/ai-code-matrix/cat.js';
import { createHunt } from '/ai-code-matrix/hunt.js';
import { createRain } from '/ai-code-matrix/particles.js';

function watchPortrait() {
  const cat = document.getElementById('cat');
  const stage = cat.parentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
  const fine = matchMedia('(pointer: fine)');
  const scheduler = createScheduler(fail);
  let portrait, hunt, rain;
  let visible = false;
  let failed = false;
  let played = false;
  let tapped = false;
  let start, last;

  function active() {
    return visible && !document.hidden && !still.matches && !failed;
  }
  function stop() {
    scheduler.clear();
    hunt?.stop();
    portrait?.dispose();
    stage.querySelector('.code-rain')?.remove();
    portrait = hunt = rain = null;
    tapped = false;
  }
  function fail() {
    failed = true;
    stop();
  }
  function entrance(time) {
    if (!active()) return false;
    const elapsed = time - start;
    if (elapsed >= 1850) {
      rain.paintBackdrop(1850);
      return false;
    }
    if (!last || time - last >= 50) {
      rain.paintBackdrop(elapsed);
      last = time;
    }
    return true;
  }
  function sync() {
    if (!active()) return stop();
    if (hunt) return;
    try {
      // Only the stage backdrop is mounted. The Matrix replay buffer is never attached.
      rain = createRain(document.createElement('canvas'));
      const backdrop = stage.querySelector('.code-rain');
      backdrop.addEventListener('contextlost', fail, { once: true });
      // On touchscreens a scroll must not start a chase. Keep the cheap poster
      // until a tap; the first pose replaces it without changing its size.
      hunt = createHunt(cat, scheduler, () => active() && (fine.matches || tapped), {
        render(pose) {
          portrait ??= createMatrixCat(cat);
          portrait.render(pose);
        },
        neutral() {
          if (!failed) portrait?.neutral();
        },
      });
      if (!played) {
        played = true;
        if (fine.matches) {
          start = performance.now();
          scheduler.add(entrance);
        } else {
          // On mobile, slide one composited Matrix frame instead of redrawing the atlas.
          backdrop.animate?.(
            [
              { transform: 'translateY(-28%)', opacity: 0.1 },
              { transform: 'translateY(-8%)', opacity: 0.75, offset: 0.55 },
              { transform: 'translateY(0)' },
            ],
            { duration: 1750, easing: 'ease-out' }
          );
        }
      }
    } catch {
      fail();
    }
  }
  function repaint() {
    if (!rain || !active()) return;
    scheduler.remove(entrance);
    try {
      rain.resize();
    } catch {
      fail();
    }
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(cat);
  cat.addEventListener(
    'click',
    () => {
      tapped = active();
    },
    { capture: true }
  );
  still.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('matrix-themechange', repaint);
  window.addEventListener('resize', repaint);
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', sync);
}

if (window.IntersectionObserver) watchPortrait();
