// This small classic script must also run when the main client cannot be parsed.
(function () {
  const panel = document.getElementById('launch-help');
  const name = panel.dataset.route === 'yaroslavl' ? 'atlas.js' : 'walk.js';
  const started = performance.now();
  function show(code) {
    if (document.documentElement.dataset.client) return;
    panel.dataset.problem = code;
    const event = {
      route: panel.dataset.route,
      build: panel.dataset.build,
      phase: 'script',
      code,
      asset: name,
      expectedVersion: panel.dataset.build,
      status: null,
      elapsedMs: Math.round(performance.now() - started),
      bytes: null,
      year: null,
      restored: null,
      firstFrame: false,
    };
    panel.querySelector('span').textContent =
      code === 'SCRIPT_ERROR' ? 'Не удалось запустить приложение.' : 'Запуск задерживается.';
    panel.querySelector('[data-check]').href =
      '/yaroslavl-check#' + encodeURIComponent(JSON.stringify(event));
    panel.querySelector('button').hidden = false;
  }
  const timer = setTimeout(() => show('SCRIPT_WAIT'), 10000);
  window.addEventListener(
    'error',
    function (e) {
      const path = e.target instanceof HTMLScriptElement ? e.target.src : e.filename;
      if (path && path.indexOf('/' + panel.dataset.route + '/' + name + '?') !== -1) {
        clearTimeout(timer);
        show('SCRIPT_ERROR');
      }
    },
    true
  );
  panel.querySelector('button').onclick = function () {
    location.reload();
  };
})();
