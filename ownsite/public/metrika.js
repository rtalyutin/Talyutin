// External bootstrap keeps inline scripts disabled by CSP.
(() => {
  const siteId = 113739633;
  const src = `https://mc.yandex.ru/metrika/tag.js?id=${siteId}`;
  if (Array.from(document.scripts).some((script) => script.src === src)) return;

  // Mark input controls before the vendor script can start recording.
  document.querySelectorAll('input, textarea, select').forEach((field) => {
    field.classList.add('ym-disable-keys');
  });
  window.ym ||= function () {
    (window.ym.a ||= []).push(arguments);
  };
  window.ym.l = Date.now();
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.append(script);

  // Send a canonical pageview and keep session recording on the site counter only.
  if (document.currentScript.hasAttribute('data-pageview-only')) {
    const page = document.documentElement.dataset;
    const goalId = Number(page.metrikaId) || siteId;
    if ('metrikaId' in page) page.metrikaId = String(goalId);
    for (const id of new Set([siteId, goalId])) {
      ym(id, 'init', {
        defer: true,
        disableFormAnalytics: true,
        url: location.origin + location.pathname,
        webvisor: id === siteId,
        clickmap: false,
        trackLinks: false,
        trackHash: false,
      });
      ym(id, 'hit', location.origin + location.pathname);
    }
    return;
  }

  ym(siteId, 'init', {
    ssr: true,
    webvisor: true,
    trackHash: true,
    clickmap: true,
    ecommerce: 'dataLayer',
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  });
})();
