// Keep the browser's native history. Never use URL fragments as CSS selectors.
const legacy = {
  marketplace: {
    'mp-included-title': 'included',
    'mp-pricing-title': 'pricing',
    'mp-contact-title': 'contact',
    'mp-price': 'mp-total',
    'mp-method': 'mp-options',
    'mp-fee': 'mp-options',
    'mp-item': 'mp-order',
    'link-error': 'contact',
    'quantity-error': 'details',
    'city-error': 'details',
    link: 'contact',
    quantity: 'details',
    city: 'details',
  },
  direct: {
    'approach-title': 'approach',
    'cleaning-title': 'cleaning',
    'discovery-title': 'faq-ai',
    'faq-title': 'faq-ai',
    'rental-title': 'rental',
    dates: 'rental',
    nights: 'rental',
    'shelves-title': 'shelves',
    material: 'shelves',
    'show-order': 'cleaning',
    'works-title': 'works',
    'pricing-title': 'pricing',
    'city-length': 'details',
    'city-error': 'details',
    'link-error': 'contact',
    'link-length': 'contact',
    'link-tip': 'contact',
    'task-error': 'contact',
    'task-length': 'contact',
    'task-tip': 'contact',
    task: 'contact',
    link: 'contact',
    city: 'details',
    niche: 'details',
  },
  'ai-code': {
    'code-layer': 'intro',
    'hero-title': 'intro',
    'pricing-title': 'pricing',
    'request-title': 'request',
    'team-title': 'team',
    'case-1-title': 'case-1',
    'case-2-title': 'case-2',
    'roman-experience': 'team',
    'ilya-experience': 'team',
  },
  php2shell: {
    'hero-title': 'intro',
    main: 'intro',
    'provider-title': 'provider',
    'faq-title': 'provider',
    'request-title': 'request',
    'incident-link': 'request',
    'request-form': 'request',
    site: 'request',
    'site-help': 'request',
    'form-error': 'request',
    'form-mode-note': 'request',
    'result-note': 'request',
    'request-status': 'request',
    situation: 'details',
    cms: 'details',
    'prepare-request': 'request',
    'request-result': 'request',
    'request-text': 'request',
    'copy-request': 'request',
    'result-title': 'request',
  },
};

export function currentAnchor() {
  let id;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  if (!id) return;
  const aliases = legacy[document.body.dataset.page];
  return aliases && Object.hasOwn(aliases, id) ? aliases[id] : id;
}

function openQuestion() {
  const id = currentAnchor();
  if (!id) return;
  const mapped = location.hash.slice(1) !== id;
  const target = document.getElementById(id);
  if (!target) return;
  const item = target.closest('details');
  if (item) {
    item.open = true;
    item.querySelector('summary').focus({ preventScroll: true });
    item.scrollIntoView({ block: 'start' });
  } else if (mapped) {
    target.scrollIntoView({ block: 'start' });
  }
}

window.addEventListener('hashchange', openQuestion);
// A second click after manually closing the disclosure does not cause hashchange.
document.addEventListener('click', (event) => {
  const link = event.target.closest?.('a[href^="#"]');
  if (
    link &&
    !event.defaultPrevented &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !event.shiftKey &&
    link.hash === location.hash
  )
    requestAnimationFrame(openQuestion);
});
// Initial fragment navigation can clear focus after module execution.
// Wait for the browser to finish jumping and for the enhanced form to be available.
if (document.readyState === 'complete') openQuestion();
else window.addEventListener('pageshow', openQuestion, { once: true });
