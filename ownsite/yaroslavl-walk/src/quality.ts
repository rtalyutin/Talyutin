import type { Session } from './session.ts';
import { loadUltra, type UltraAssets } from './ultra.ts';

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
  let request: AbortController | null = null;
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
    request?.abort();
    request = null;
    show();
  }
  function repaint(session: Session, enabled: boolean) {
    session.draw.setQuality(enabled);
    actions.paint(session);
    session.draw.finish();
    active = enabled;
  }
  function fallback(session: Session) {
    active = wanted = false;
    try {
      if (session.draw.detailed()) session.draw.discardDetail();
      repaint(session, false);
      actions.report('Не удалось включить «Ультра». Обычная графика доступна.');
    } catch (error) {
      actions.failed(error);
    }
    show();
  }
  async function update() {
    cancel();
    const session = actions.current();
    if (!session) return;
    const job = new AbortController();
    let assets: UltraAssets | undefined;
    try {
      if (wanted && !session.draw.detailed()) {
        request = job;
        show();
        const signal = AbortSignal.any([job.signal, AbortSignal.timeout(45000)]);
        assets = await loadUltra(session.world.year, signal);
        signal.throwIfAborted();
        if (actions.current()?.draw !== session.draw) return;
        session.draw.install(assets);
      }
      const current = actions.current();
      if (current && current.draw === session.draw) repaint(current, wanted);
    } catch {
      const current = actions.current();
      if (!job.signal.aborted && current && current.draw === session.draw) fallback(current);
    } finally {
      assets?.maps.forEach((image) => image.close());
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
    recover(session: Session) {
      if (!active || !session.draw.detailed() || actions.current()?.draw !== session.draw) return false;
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
    enter() {
      cancel();
      active = false;
      show();
      if (wanted) void update();
    },
  };
}
