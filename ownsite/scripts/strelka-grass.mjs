import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { build } from 'esbuild';
import { resolve } from 'node:path';

test('Strelka masks preserve rail interiors and follow actual site phases', async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  const bundle = await build({
    entryPoints: [resolve(import.meta.dirname, '../yaroslavl-city/grass.js')],
    bundle: true,
    format: 'iife',
    globalName: 'grass',
    write: false,
  });
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  const result = await page.evaluate(() => {
    const { buildHabitat, randomAt } = window.grass;
    const rect = [
      [0, 0],
      [100, 0],
      [100, 100],
      [0, 100],
    ];
    const plan = {
      gardens: {
        garden: {
          plots: [['turf', rect]],
          ways: [
            [
              'sand',
              2,
              [
                [0, 10],
                [100, 10],
              ],
            ],
          ],
        },
      },
    };
    const positions = new Float32Array(48);
    positions.set([0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1800, 0, 0, 0, 1950], 16);
    positions.set([50, 50, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1918, 0, 0, 0, 1919], 32);
    const epoch = {
      positions,
      gardens: ['garden'],
      surface: { level: (x) => (x < 5 ? 0 : 8) },
      covers: [1, 1],
      blend: 0,
    };
    const forms = new Map([
      ['rail', { radius: 150, data: [0, 0, 0, 0, 100, 100, 0, 0, 100, 99, 0, 0] }],
      ['demidov-fire', { radius: 5, data: [-2, -2, 0, 0, 2, 2, 0, 0, 2, -2, 0, 0] }],
    ]);
    const world = { meta: { count: 2 }, plan, forms };
    const covers = new Map([[1, new Uint8Array(200 * 200 * 4)]]);
    const habitat = (year) =>
      buildHabitat(
        world,
        epoch,
        year,
        (id) => [id === 1 ? 'rail' : 'demidov-fire'],
        covers,
        [0, 0, 100, 100]
      );
    const before = habitat(1911),
      fire = habitat(1918),
      after = habitat(1919);
    return [
      !!before(3, 60),
      !!before(52, 10),
      !!before(40, 40),
      before(30, 60).type,
      !!fire(51, 50),
      fire(55, 50).disturbed,
      after(55, 50).disturbed,
      before(30, 60).density === fire(30, 60).density,
      randomAt(700, -302, 2) === randomAt(700, -302, 2),
      randomAt(700, -302, 2) !== randomAt(700, -301, 2),
    ];
  });
  assert.deepEqual(result, [false, false, false, 'garden', false, 1, 0, true, true, true]);
});
