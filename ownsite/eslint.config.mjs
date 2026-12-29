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
      'yaroslavl-city/*.js',
      'scripts/studio-browser.mjs',
      'scripts/studio-shelves.mjs',
      'scripts/studio-walk-browser.mjs',
      'scripts/studio-walk-benchmark.mjs',
      'scripts/studio-walk-probe.mjs',
      'scripts/studio-strelka-benchmark.mjs',
      'scripts/studio-strelka-browser.mjs',
      'scripts/studio-walk-cards.mjs',
      'scripts/portfolio-*.mjs',
      'scripts/cat-modeler-browser.mjs',
      'scripts/simworld-browser.mjs',
      'scripts/sumrak-*.mjs',
      'scripts/simworld-card.mjs',
      'scripts/studio-card.mjs',
      'scripts/studio-screenshots.mjs',
    ],
    languageOptions: { globals: globals.browser },
  },
];
