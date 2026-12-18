import { cleaning, rental, shelves } from './model.js';

const demo = document.querySelector('.demo');
const choices = document.querySelector('.choices');
const panels = [...demo.querySelectorAll('[data-example]')];
const discuss = document.querySelector('[data-cta="demo"]');
const show = document.querySelector('#show-order');
const order = document.querySelector('#order');
const windows = document.querySelector('#windows');
const reduce = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
let selected = panels[0];
let animations = [];

// Native checkboxes and radios retain the visitor's last choice in each panel.
function update() {
  let result;
  switch (selected.id) {
    case 'cleaning':
      result = cleaning(windows.checked);
      document.querySelector('#extra').textContent = windows.checked ? result.extra : '—';
      document.querySelector('#total').textContent = result.total;
      selected.querySelector('.tip').textContent = windows.checked
        ? 'Выключите мойку окон. Сумма изменится сразу.'
        : 'Включите мойку окон, чтобы добавить её к расчёту.';
      break;
    case 'rental':
      result = rental(selected.querySelector('input:checked').value);
      document.querySelector('#dates').textContent = result.dates;
      document.querySelector('#nights').textContent = result.nights;
      break;
    case 'shelves':
      result = shelves(selected.querySelector('input:checked').value);
      document.querySelector('#material').textContent = result.material;
      break;
  }
  selected.querySelector('em').textContent = result.question;
  if (!order.hidden) order.querySelector('p').textContent = result.summary;
}

function stopHighlight() {
  for (const animation of animations) animation.cancel();
  animations = [];
}
function highlight() {
  stopHighlight();
  if (reduce.matches || document.hidden || !selected.animate) return;
  for (const fragment of selected.querySelectorAll('[data-match]')) {
    animations.push(
      fragment.animate(
        [
          { backgroundColor: 'transparent' },
          { backgroundColor: 'var(--wash)', offset: 0.3 },
          { backgroundColor: 'transparent' },
        ],
        { duration: 540, easing: 'ease-out' }
      )
    );
  }
}
function select(panel) {
  selected = panel;
  for (const item of panels) item.hidden = item !== selected;
  for (const button of choices.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.choice === selected.id));
  }
  // The only value crossing into the contact CTA is the public niche code.
  discuss.dataset.niche = selected.id;
  update();
}
function interact() {
  document.dispatchEvent(new CustomEvent('studio:example', { detail: selected.id }));
  highlight();
}
choices.addEventListener('click', (event) => {
  const panel = panels.find((item) => item.id === event.target.closest('button')?.dataset.choice);
  if (!panel) return;
  select(panel);
  interact();
});
demo.addEventListener('change', () => {
  update();
  interact();
});
show.addEventListener('click', () => {
  order.hidden = !order.hidden;
  show.textContent = order.hidden ? 'Показать заявку' : 'Скрыть заявку';
  show.setAttribute('aria-expanded', String(!order.hidden));
  update();
  if (!order.hidden) order.scrollIntoView({ block: 'nearest' });
  document.dispatchEvent(new CustomEvent('studio:example', { detail: selected.id }));
});

select(selected);
demo.classList.add('interactive');
choices.hidden = show.hidden = false;
for (const item of demo.querySelectorAll('[data-interactive]')) item.hidden = false;
document.addEventListener('visibilitychange', stopHighlight);
reduce.addEventListener('change', stopHighlight);
if (window.IntersectionObserver) {
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) stopHighlight();
  }).observe(demo);
}
