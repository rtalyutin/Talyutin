import { cleaning, rental, shelves } from './model.js';

const byId = (id) => document.getElementById(id);
function example(detail) {
  document.dispatchEvent(new CustomEvent('studio:example', { detail }));
}

const windows = byId('windows');
function estimate() {
  const order = cleaning(windows.checked);
  byId('extra').textContent = (windows.checked ? '+ ' : '') + order.extra;
  byId('total').textContent = order.total;
  byId('order').textContent = order.summary;
}
windows.addEventListener('change', () => {
  estimate();
  example('cleaning');
});
estimate();
for (const [id, calculate] of [
  ['rental', rental],
  ['shelves', shelves],
]) {
  const article = byId(id);
  const summary = article.querySelector('[role="status"]');
  article.addEventListener('change', ({ target }) => {
    summary.textContent = calculate(target.value);
    example(id);
  });
}
for (const control of document.querySelectorAll('[data-interactive]')) control.hidden = false;
