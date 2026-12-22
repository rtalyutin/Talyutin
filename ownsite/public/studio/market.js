import { shelfOrder } from './model.js';

const byId = (id) => document.getElementById(id);
const product = document.querySelector('.mp-product');
const options = byId('mp-options');

function recalculate() {
  const selected = (key) => options.querySelector('[data-' + key + '][aria-pressed="true"]').dataset[key];
  const size = selected('length');
  const material = selected('wood');
  const order = shelfOrder(size, material, selected('delivery'));
  product.dataset.size = size;
  product.dataset.material = material;
  byId('mp-total').textContent = order.total;
  byId('mp-order').textContent = order.summary;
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
options.hidden = false;
