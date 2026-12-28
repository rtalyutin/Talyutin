// Render the actual starting position. A different renderer may round pixels
// differently, so CI checks the provenance of the committed views and their hashes.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';

const source = new URL('../yaroslavl-walk/', import.meta.url);
const output = new URL('../public/yaroslavl-walk/', import.meta.url);
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const manifest = JSON.parse(await readFile(new URL('walk.json', output), 'utf8'));
const screen = { width: 1600, height: 900 };
const server = await startLocalStudio({});
const images = new Map();
const catalogue = {
  release: manifest.release,
  client: sha(await readFile(new URL('walk.js', output))),
  images: {},
};

async function encode(page, bytes, width, height, type = 'image/webp') {
  const image = await page.evaluate(
    async ({ data, width, height, type }) => {
      const raw = Uint8Array.from(atob(data), (ch) => ch.charCodeAt(0));
      const bitmap = await createImageBitmap(new Blob([raw], { type: 'image/png' }));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.imageSmoothingQuality = 'high';
      const factor = Math.max(width / bitmap.width, height / bitmap.height);
      const w = bitmap.width * factor,
        h = bitmap.height * factor;
      ctx.drawImage(bitmap, (width - w) / 2, (height - h) / 2, w, h);
      bitmap.close();
      const pixels = ctx.getImageData(0, 0, width, height).data;
      let light = 0,
        shadow = 0;
      for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i] > 165) light++;
        if (pixels[i] < 115) shadow++;
      }
      if (Math.min(light, shadow) < width * height * 0.01) throw new Error('Empty frame');
      return canvas.toDataURL(type, 0.91).split(',')[1];
    },
    { data: bytes.toString('base64'), width, height, type }
  );
  return Buffer.from(image, 'base64');
}

try {
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  try {
    const page = await browser.newPage({ viewport: screen, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.addInitScript(() => {
      window.violations = [];
      document.addEventListener('securitypolicyviolation', (event) => {
        window.violations.push(event.violatedDirective);
      });
    });
    await page.goto(server.origin + '/yaroslavl-walk?quality=ultra#lyceum-1911');
    await page.waitForSelector('body[data-mode="ready"]', { timeout: 60000 });
    for (const [index, year] of Object.keys(manifest.editions).entries()) {
      if (index) {
        await page.locator('#yearMenu').click();
        await page.locator(`[data-year="${year}"]`).click();
        await page.locator('#eras').waitFor({ state: 'hidden', timeout: 60000 });
      }
      assert.equal((await page.locator('.date span').textContent()).trim(), year + ' год');
      await page.waitForSelector('#quality[aria-busy="false"][aria-pressed="true"]', { timeout: 60000 });
      // The site's CSP rejects injected screenshot styles. Hide the menu and
      // its scrim with the same attribute used by the running application.
      const overlays = page.locator('.shade, #top, #menu, #commands, .compass');
      assert.equal(await overlays.count(), 5);
      await overlays.evaluateAll((elements) => {
        for (const element of elements) element.hidden = true;
      });
      assert.equal(
        await overlays.evaluateAll((items) => items.some((item) => item.checkVisibility())),
        false
      );
      assert.deepEqual(await page.locator('body > :visible').evaluateAll((nodes) => nodes.map((n) => n.id)), [
        'view',
      ]);
      const shot = await page.screenshot();
      await overlays.evaluateAll((elements) => {
        for (const element of elements) element.hidden = false;
      });
      images.set(`strelka-${year}.webp`, await encode(page, shot, 208, 130));
      if (index === 0) {
        images.set('preview.webp', await encode(page, shot, 288, 162));
        images.set('share.jpg', await encode(page, shot, 1200, 630, 'image/jpeg'));
      }
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(await page.evaluate(() => window.violations), []);
  } finally {
    await browser.close();
  }
} finally {
  await server.close();
}

assert.equal(images.size, 5);
assert.equal(new Set([...images.values()].map(sha)).size, 5);
for (const [name, bytes] of images) {
  await writeFile(new URL(name, name.startsWith('strelka-') ? source : output), bytes);
  catalogue.images[name] = sha(bytes);
}
await writeFile(new URL('views.json', source), JSON.stringify(catalogue, null, 2) + '\n');
console.log('Verified camera views for', Object.keys(manifest.editions).join(', '));
