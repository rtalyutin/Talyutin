// Apply chart values via CSSOM. The site's CSP blocks inline style attributes.
(() => {
  const properties = new Set([
    'width', 'height', 'left', 'display', 'background', 'color', 'opacity', 'border-radius',
    '--dot', '--level', '--w', '--target', '--x'
  ]);
  function paint(node) {
    if (!node.hasAttribute('data-plot')) return;
    for (const pair of node.getAttribute('data-plot').split(';')) {
      const [property, value] = pair.split(':');
      if (properties.has(property) && value && !/url|[{}]/i.test(value)) {
        node.style.setProperty(property, value);
      }
    }
    node.removeAttribute('data-plot');
  }
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1) continue;
        paint(node);
        node.querySelectorAll('[data-plot]').forEach(paint);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
})();
