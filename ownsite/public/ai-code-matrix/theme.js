(() => {
  const root = document.documentElement;
  const button = document.querySelector('#matrix-theme-toggle');
  const key = 'iikot-matrix-theme';

  function apply(theme, notify = true) {
    const light = theme === 'light';
    root.dataset.matrixTheme = light ? 'light' : 'dark';
    button.setAttribute('aria-pressed', String(light));
    button.title = light ? 'Включить тёмную тему' : 'Включить светлую тему';
    document.querySelector('meta[name="theme-color"]').content = light ? '#f6f9f5' : '#080e0c';
    if (notify) document.dispatchEvent(new CustomEvent('matrix-themechange'));
  }
  apply(root.dataset.matrixTheme, false);
  button.hidden = false;
  button.addEventListener('click', () => {
    apply(root.dataset.matrixTheme === 'light' ? 'dark' : 'light');
    try { localStorage.setItem(key, root.dataset.matrixTheme); } catch { /* Tab only. */ }
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
})();
