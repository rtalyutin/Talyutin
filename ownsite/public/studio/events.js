// Only small, fixed codes cross the analytics boundary, never labels, URLs or form values.
const destinations = new Map([
  ['hero', { place: 'hero', target: 'contact' }],
  ['examples', { place: 'hero', target: 'examples' }],
  ['demo', { place: 'examples', target: 'contact' }],
  ['launch', { place: 'pricing', target: 'launch' }],
  ['support', { place: 'pricing', target: 'support' }],
]);

function enable(counter) {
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
      const path = ['/marketplace', '/direct'].includes(location.pathname) ? location.pathname : '/';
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
  function send(...goal) {
    if (!pending) port1.postMessage(goal);
    else if (pending.length < 64) pending.push(goal);
  }

  const seen = new Set();
  document.addEventListener('studio:example', ({ detail: niche }) => {
    if (!['cleaning', 'rental', 'shelves'].includes(niche) || seen.has(niche)) return;
    seen.add(niche);
    send('studio_example', { niche });
  });
  document.getElementById('answers')?.addEventListener(
    'input',
    () => {
      send('studio_brief_start');
    },
    { once: true }
  );
  document.addEventListener('studio:draft', () => send('studio_draft_ready'));
  document.addEventListener('studio:copy', () => send('studio_copy', { mode: 'draft' }));
  document.addEventListener('studio:telegram', ({ detail: mode }) => {
    if (mode === 'draft' || mode === 'direct') send('studio_tg', { mode });
  });
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a');
    if (!link) return;
    if (link.hasAttribute('data-telegram')) send('studio_tg', { mode: 'direct' });
    const service = link.dataset.open;
    if (['marketplace', 'direct', 'ai-code', 'php2shell'].includes(service)) {
      send('studio_service', { service, place: link.closest('#intro') ? 'hero' : 'services' });
    }
    const destination = destinations.get(link.dataset.cta);
    if (destination) send('studio_cta', destination);
  });
}

const id = document.documentElement.dataset.metrikaId;
if (/^\d{1,12}$/.test(id) && Number(id) > 0 && window.MessageChannel) enable(Number(id));
