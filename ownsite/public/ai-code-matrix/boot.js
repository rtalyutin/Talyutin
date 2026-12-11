// Synchronous, before first paint. No content depends on the motion module.
try {
  if (localStorage.getItem('iikot-matrix-theme') === 'light') {
    document.documentElement.dataset.matrixTheme = 'light';
  }
} catch { /* The default palette also works without storage. */ }
