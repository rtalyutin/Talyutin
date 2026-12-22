import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['**/*.mjs'],
    languageOptions: { globals: globals.nodeBuiltin },
  },
  {
    files: [
      'public/**/*.js',
      'scripts/studio-browser.mjs',
      'scripts/studio-walk-browser.mjs',
      'scripts/portfolio-*.mjs',
      'scripts/cat-modeler-browser.mjs',
      'scripts/simworld-browser.mjs',
      'scripts/simworld-card.mjs',
      'scripts/studio-card.mjs',
      'scripts/studio-screenshots.mjs',
    ],
    languageOptions: { globals: globals.browser },
  },
];
