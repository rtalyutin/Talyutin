// Only small, fixed codes cross the analytics boundary, never labels, URLs or form values.
const destinations = new Map([
  ['hero', { place: 'hero', target: 'contact' }],
  ['launch', { place: 'hero', target: 'contact' }],
  ['examples', { place: 'hero', target: 'examples' }],
  ['cases', { place: 'hero', target: 'cases' }],
  ['report', { place: 'hero', target: 'report' }],
  ['provider', { place: 'hero', target: 'provider' }],
]);
const services = ['marketplace', 'direct', 'ai-code', 'php2shell', 'support'];

function isolatedSender(counter, service) {
  const { port1, port2 } = new MessageChannel();
  const frame = document.createElement('iframe');
  frame.title = 'Статистика ИИ-КОТа';
  frame.hidden = true;
  frame.sandbox = 'allow-scripts';
  frame.referrerPolicy = 'no-referrer';
  frame.src = '/studio/counter.html';
  frame.addEventListener(
    'load',
    () => {
      // An opaque frame cannot be addressed by origin. Transfer a private port
      // to this frame only. No user values cross the channel.
      const path = '/' + service;
      frame.contentWindow.postMessage({ id: counter, path }, '*', [port2]);
    },
    { once: true }
  );
  document.body.append(frame);
  let pending = [];
  port1.onmessage = ({ data }) => {
    if (data !== 'ready' || !pending) return;
    for (const goal of pending) port1.postMessage(goal);
    pending = null;
  };
  return (goal) => {
    if (!pending) port1.postMessage(goal);
    else if (pending.length < 64) pending.push(goal);
  };
}

function enable(counter, direct) {
  const key = location.pathname.slice(1);
  const service = services.includes(key) ? key : '';
  const deliver = direct
    ? (goal) => window.ym?.(counter, 'reachGoal', ...goal)
    : isolatedSender(counter, service);
  function send(name, params = {}) {
    deliver([name, service ? { ...params, service } : params]);
  }
  function draftIntent() {
    const intent =
      service === 'marketplace' &&
      document.querySelector('#brief [data-intent][aria-pressed="true"]')?.dataset.intent;
    return intent === 'review' || intent === 'launch' ? { intent } : {};
  }

  const seen = new Set();
  function example(niche) {
    if (
      ![
        'cleaning',
        'rental',
        'shelves',
        'yarkiberseason',
        'talyutin-online',
        'provider',
        'monthly-report',
      ].includes(niche) ||
      seen.has(niche)
    )
      return;
    seen.add(niche);
    send('studio_example', { niche });
  }
  document.addEventListener('studio:example', ({ detail }) => example(detail));
  if (service === 'marketplace') {
    document.addEventListener(
      'studio:seller',
      () => {
        example('shelves');
        send('studio_seller_view');
      },
      { once: true }
    );
  }
  document.getElementById('answers')?.addEventListener(
    'input',
    () => {
      send('studio_brief_start');
    },
    { once: true }
  );
  document.addEventListener('studio:draft', () => send('studio_draft_ready', draftIntent()));
  document.addEventListener('studio:copy', () => send('studio_copy', { mode: 'draft', ...draftIntent() }));
  document.addEventListener('studio:telegram', ({ detail: mode }) => {
    if (mode === 'draft' || mode === 'direct') send('studio_tg', { mode, ...draftIntent() });
  });
  document.addEventListener('click', (event) => {
    const sample = event.target.closest?.('[data-example]');
    if (sample && !sample.closest('details[open] > summary')) example(sample.dataset.example);
    const link = event.target.closest?.('a');
    if (!link) return;
    if (link.hasAttribute('data-telegram')) send('studio_tg', { mode: 'direct' });
    const service = link.dataset.open;
    if (services.includes(service)) {
      send('studio_service', { service, place: link.closest('#intro') ? 'hero' : 'services' });
    }
    const destination = destinations.get(link.dataset.cta);
    if (destination) send('studio_cta', destination);
  });
}

const id = document.documentElement.dataset.metrikaId;
const direct = Boolean(document.querySelector('script[src="/metrika.js"]'));
if (/^\d{1,12}$/.test(id) && Number(id) > 0 && (direct || window.MessageChannel)) enable(Number(id), direct);
