import { shelfOrder } from './model.js';

const byId = (id) => document.getElementById(id);
const product = document.querySelector('.mp-product');
const options = byId('mp-options');
const summary = byId('mp-order');
const copy = byId('mp-copy');
const status = byId('mp-copy-status');
let copying = false;

function recalculate() {
  const selected = (key) => options.querySelector('[data-' + key + '][aria-pressed="true"]').dataset[key];
  const size = selected('length');
  const material = selected('wood');
  const order = shelfOrder(size, material, selected('delivery'));
  product.dataset.size = size;
  product.dataset.material = material;
  byId('mp-base').textContent = order.base;
  byId('mp-material').textContent = order.materialFee;
  byId('mp-fee').textContent = order.fee;
  byId('mp-total').textContent = order.total;
  summary.textContent = order.summary;
  status.textContent = '';
}
for (const group of options.querySelectorAll('.mp-options')) {
  const buttons = group.querySelectorAll('button');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
      recalculate();
      document.dispatchEvent(new CustomEvent('studio:example', { detail: 'shelves' }));
    });
  }
}
copy.addEventListener('click', async () => {
  if (copying) return;
  const text = summary.textContent;
  copying = true;
  try {
    await navigator.clipboard.writeText(text);
    if (text === summary.textContent) status.textContent = 'Пример скопирован.';
  } catch {
    if (text !== summary.textContent) return;
    const range = document.createRange();
    range.selectNodeContents(summary);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Текст выделен для ручного копирования.';
  } finally {
    copying = false;
  }
});
options.hidden = false;
copy.hidden = false;
