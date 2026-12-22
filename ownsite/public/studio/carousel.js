const hero = document.getElementById('intro');
const controls = hero.querySelector('.picker');
const buttons = [...controls.querySelectorAll('[data-pick]')];
const slides = [...hero.querySelectorAll('[data-slide]')];
let index = 0;

// Old saved links to the order form and pricing still lead to the same service.
function legacyLink() {
  if (
    /^#(examples|cleaning|rental|shelves|included|discovery|approach|pricing|extras|maintenance|faq(-ai|-marketplace|-site|-updates)?|brief)$/.test(
      location.hash
    )
  )
    location.replace('/direct' + location.search + location.hash);
}
legacyLink();
window.addEventListener('hashchange', legacyLink);

function show(position, focus = false) {
  const moveFocus = focus || slides[index].contains(document.activeElement);
  index = (position + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.toggleAttribute('inert', i !== index);
    buttons[i].setAttribute('aria-pressed', String(i === index));
  });
  document.body.dataset.service = slides[index].dataset.slide;
  if (moveFocus) buttons[index].focus({ preventScroll: true });
}
buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
controls
  .querySelectorAll('[data-step]')
  .forEach((button) => button.addEventListener('click', () => show(index + Number(button.dataset.step))));
hero.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const keys = new Map([
    ['ArrowLeft', index - 1],
    ['ArrowRight', index + 1],
    ['Home', 0],
    ['End', slides.length - 1],
  ]);
  if (!keys.has(event.key)) return;
  event.preventDefault();
  show(keys.get(event.key), event.target.hasAttribute('data-pick'));
});
let touch;
hero.addEventListener(
  'touchstart',
  ({ touches }) => {
    touch = touches.length === 1 ? touches[0] : null;
  },
  { passive: true }
);
hero.addEventListener('touchcancel', () => {
  touch = null;
});
hero.addEventListener(
  'touchend',
  ({ changedTouches }) => {
    if (!touch) return;
    const dx = changedTouches[0].clientX - touch.clientX;
    const dy = changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > 1.7 * Math.abs(dy)) show(index - Math.sign(dx));
  },
  { passive: true }
);
hero.setAttribute('aria-roledescription', 'карусель');
controls.hidden = false;
