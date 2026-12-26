// Intentionally a classic script. The sandbox has an opaque origin and no access
// to the parent document, its form controls, storage, location or referrer.
function receiveCounter(event) {
  const {
    data,
    ports: [port],
  } = event;
  if (parent === window || event.source !== parent || event.origin !== location.origin) return;
  const { id, path } = data ?? {};
  if (!['/', '/direct', '/marketplace', '/ai-code', '/php2shell', '/support'].includes(path)) return;
  if (!port || !Number.isSafeInteger(id) || id < 1 || id > 999999999999) return;
  window.removeEventListener('message', receiveCounter);

  const page = location.origin + path;
  window.ym = function () {
    (window.ym.a ??= []).push(arguments);
  };
  window.ym.l = Date.now();
  // Metrica also reads url during the initial nohit request, before the explicit hit.
  window.ym(id, 'init', {
    defer: true,
    url: page,
    referrer: page,
    nck: true,
    webvisor: false,
    disableFormAnalytics: true,
    clickmap: false,
    trackLinks: false,
    trackHash: false,
    sendTitle: false,
    accurateTrackBounce: false,
    ecommerce: false,
  });
  window.ym(id, 'hit', page, { referer: '' });
  const script = document.createElement('script');
  script.src = 'https://mc.yandex.ru/metrika/tag.js';
  script.referrerPolicy = 'no-referrer';
  script.addEventListener(
    'load',
    () => {
      const goals = new Set([
        'studio_service',
        'studio_cta',
        'studio_example',
        'studio_seller_view',
        'studio_brief_start',
        'studio_draft_ready',
        'studio_copy',
        'studio_tg',
      ]);
      port.onmessage = ({ data }) => {
        if (!Array.isArray(data) || !goals.has(data[0])) return;
        const [name, params] = data;
        if (name === 'studio_seller_view' && path !== '/marketplace') return;
        window.ym(id, 'reachGoal', name, params);
      };
      port.postMessage('ready');
    },
    { once: true }
  );
  document.head.append(script);
}

window.addEventListener('message', receiveCounter);
