// Test-only adapter. Replace the unique closure boundary in memory and
// leave both the executable bundle and the production window untouched.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { chromium } from 'playwright';

export async function inspectCalendar(base, inspect) {
  const dir = resolve(base, 'yaroslavl-city');
  const code = await readFile(resolve(dir, 'client.js'), 'utf8');
  const at = 'function land(mode,';
  assert.equal(code.split(at).length, 2);
  const compiled = await build({
    stdin: {
      contents: code.replace(
        at,
        'globalThis.historyTest=()=>({world,years,place,renderer,camera,Footprints,Streets,screen,show,travel}); ' +
          at
      ),
      resolveDir: dir,
    },
    bundle: true,
    write: false,
    target: 'es2022',
    minify: true,
    charset: 'utf8',
    legalComments: 'none',
  });
  const errors = [];
  const { startLocalStudio } = await import(pathToFileURL(resolve(base, 'scripts/studio-fixture.mjs')));
  const server = await startLocalStudio();
  let browser;
  try {
    browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
    const page = await browser.newPage({ viewport: { width: 720, height: 480 }, reducedMotion: 'reduce' });
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push([r.status(), r.url()]);
    });
    await page.route(/\/yaroslavl\/atlas\.js\?v=/, (r) =>
      r.fulfill({
        status: 200,
        contentType: 'text/javascript; charset=utf-8',
        body: compiled.outputFiles[0].text,
      })
    );
    await page.goto(server.origin + '/yaroslavl#year=1910&labels=0&camera=702,-286,217,0,80,0');
    await page.waitForSelector('#city-map[data-dates="1910"]', { timeout: 85000 });
    const observed = await page.evaluate(inspect);
    assert.deepEqual(errors, []);
    return observed;
  } finally {
    await browser?.close();
    await server.close();
  }
}
