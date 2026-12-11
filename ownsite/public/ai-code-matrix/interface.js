import { enhanceFounders } from '/ai-code/founders.js';
import { enhanceCases } from '/ai-code/cases.js';
import { enhanceRequest } from './request.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
enhanceFounders();
enhanceCases(reduced);
enhanceRequest();

const menu = document.querySelector('.mobile-menu');
const summary = menu.querySelector('summary');
menu.addEventListener('toggle', () => summary.setAttribute('aria-label', menu.open ? 'Закрыть меню' : 'Открыть меню'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    summary.focus();
  }
});
