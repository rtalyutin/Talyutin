import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from 'esbuild';

// The production image serves public/ directly and installs no build tooling.
const output = new URL('../public/simworld/app.js', import.meta.url);
const result = await build({
  absWorkingDir: resolve(import.meta.dirname, '..'),
  entryPoints: ['simworld/src/main.ts'],
  write: false,
  bundle: true,
  minify: true,
  platform: 'browser',
  target: 'es2022',
  charset: 'utf8',
  banner: { js: '/* Generated from simworld/src by npm run simworld:build. */' },
});
const script = result.outputFiles[0].text;
if (process.argv.includes('--write')) {
  await writeFile(output, script);
} else {
  assert.ok((await readFile(output, 'utf8')) === script, 'Run npm run simworld:build to refresh app.js');
}
