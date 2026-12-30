import { nextFrame } from './passage.ts';
import type { Session } from './session.ts';
import { loadUltra } from './ultra.ts';

const setting = 'yaroslavl-walk.graphics.v1';
function preference() {
  const query = new URLSearchParams(location.search).get('quality');
  if (query === 'ultra' || query === 'standard') return query === 'ultra';
  try {
    const stored = localStorage.getItem(setting);
    if (stored) return stored === 'ultra';
  } catch {
    // Private mode can disable storage. Controls still work for this session.
  }
  return false;
}

interface DetailRequest {
  controller: AbortController;
  // Resolve on both success and cancellation. The abort signal decides
  // whether the decoded images may be used or must only be released.
  frameSettled?: () => void;
  confirming?: boolean;
}

interface QualityActions {
  current(): Session | undefined;
  paint(session: Session): void;
  report(message: string): void;
  failed(error: unknown): void;
}

/** Standard stays live while the optional layer is checked and decoded.
 * Repositioning reuses a renderer, so always draw its most recent camera. */
export function qualityControl(button: HTMLButtonElement, actions: QualityActions) {
  let wanted = preference(),
    active = false;
  let request: DetailRequest | null = null;
  function show() {
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-busy', String(!!request));
    button.title = request
      ? 'Загружаем детальные материалы…'
      : active
        ? 'Вернуть обычную графику (U)'
        : 'Включить улучшенную графику (U)';
  }
  function cancel() {
    request?.controller.abort();
    request?.frameSettled?.();
    request = null;
    show();
  }
  function repaint(session: Session, enabled: boolean) {
    session.draw.setQuality(enabled);
    actions.paint(session);
  }
  function fallback(session: Session) {
    active = wanted = false;
    try {
      if (session.draw.detailed()) session.draw.discardDetail();
      repaint(session, false);
      session.draw.finish();
      actions.report('Не удалось включить «Ультра». Обычная графика доступна.');
    } catch (error) {
      actions.failed(error);
    }
    show();
  }
  async function update(session = actions.current(), firstFrame = false) {
    cancel();
    // Cancelling while maps are still pending leaves the standard image
    // intact. Repainting it here would block the very input we just accepted.
    if (!session || (!wanted && !session.draw.detailed())) return;
    const job: DetailRequest = { controller: new AbortController() };
    try {
      if (wanted && !session.draw.detailed()) {
        request = job;
        show();
        const signal = AbortSignal.any([job.controller.signal, AbortSignal.timeout(45000)]);
        // Decode during the first draw. Neither uploads nor failure messages
        // can belong to a visit until its standard frame is accepted.
        const ready = firstFrame
          ? new Promise<void>((resolve) => {
              job.frameSettled = resolve;
            })
          : undefined;
        const assets = await loadUltra(
          session.world.year,
          signal,
          session.scene.andropova ? false : undefined
        ).finally(() => ready);
        try {
          // Let the browser present the entrance and handle a cancellation
          // even if all five textures arrived before the standard frame.
          if (firstFrame) await nextFrame(signal);
          signal.throwIfAborted();
          if (actions.current()?.draw !== session.draw) return;
          await session.draw.install(assets, firstFrame ? signal : undefined);
        } finally {
          assets.maps.forEach((image) => image.close());
        }
      }
      const current = actions.current();
      if (job.controller.signal.aborted || !current || current.draw !== session.draw) return;
      const enabled = wanted;
      repaint(current, enabled);
      // The visitor may enter, switch dates or press U during this frame.
      // Keep input live and confirm only the choice that is still current.
      if (firstFrame) {
        job.confirming = true;
        await current.draw.waitForFrame(job.controller.signal);
      }
      if (job.controller.signal.aborted || actions.current()?.draw !== session.draw) return;
      current.draw.finish();
      active = enabled;
    } catch {
      const current = actions.current();
      if (!job.controller.signal.aborted && current && current.draw === session.draw) fallback(current);
    } finally {
      if (request === job) request = null;
      show();
    }
  }
  function toggle() {
    if (!actions.current()) return;
    wanted = !wanted;
    try {
      localStorage.setItem(setting, wanted ? 'ultra' : 'standard');
    } catch {
      /* In-memory choice only. */
    }
    void update();
  }
  button.addEventListener('click', toggle);
  return {
    toggle,
    active: () => active,
    confirming: () => !!request?.confirming,
    recover(session: Session) {
      if (
        (!active && !request?.confirming) ||
        !session.draw.detailed() ||
        actions.current()?.draw !== session.draw
      )
        return false;
      cancel();
      active = wanted = false;
      session.draw.discardDetail();
      show();
      actions.report('Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой.');
      return true;
    },
    reset(lost = false) {
      cancel();
      if (lost) wanted = false;
      active = false;
      show();
    },
    prepare(session: Session) {
      if (wanted) void update(session, true);
    },
    enter() {
      if (request?.frameSettled) {
        request.frameSettled();
        request.frameSettled = undefined;
        return;
      }
      cancel();
      active = false;
      show();
      if (wanted) void update();
    },
  };
}
