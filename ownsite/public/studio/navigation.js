// Resolve the fragment as an element ID, never as a selector.
function openQuestion() {
  let id;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const item = document.getElementById(id);
  if (item instanceof HTMLDetailsElement) {
    item.open = true;
    item.querySelector('summary').focus({ preventScroll: true });
    item.scrollIntoView({ block: 'start' });
  }
}
window.addEventListener('hashchange', openQuestion);
openQuestion();
