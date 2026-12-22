// A small first-paint guard; failure always resolves to complete native content.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && window.IntersectionObserver && Element.prototype.animate && !location.hash) {
  document.documentElement.classList.add('boot-intro');
  window.aiBootTimeout = setTimeout(() => document.documentElement.classList.remove('boot-intro'), 1000);
}

// Use the same preference as the studio, even when decorative modules are unavailable.
(() => {
  const root = document.documentElement;
  const themeKey = 'iikot-matrix-theme';
  try {
    if (localStorage.getItem(themeKey) === 'light') root.dataset.codeTheme = 'light';
  } catch { /* The visitor can still change this tab's appearance. */ }
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.code-theme');
    if (!button) return;
    function apply(light) {
      root.dataset.codeTheme = light ? 'light' : 'dark';
      button.setAttribute('aria-pressed', String(light));
      button.title = light ? 'Включить тёмную тему' : 'Включить светлую тему';
      document.querySelector('meta[name="theme-color"]').content = light ? '#f5f9ff' : '#080f19';
    }
    apply(root.dataset.codeTheme === 'light');
    button.hidden = false;
    button.addEventListener('click', () => {
      apply(root.dataset.codeTheme !== 'light');
      try { localStorage.setItem(themeKey, root.dataset.codeTheme); } catch { /* Tab only. */ }
    });
    window.addEventListener('storage', event => {
      if (event.key === themeKey || event.key === null) apply(event.newValue === 'light');
    });
  });
})();
