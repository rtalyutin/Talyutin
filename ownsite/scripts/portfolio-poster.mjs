import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';

// The still shown without motion uses precisely the same projection as the live letters.
const target = new URL('../public/portfolio/relief.webp', import.meta.url);
const server = await startLocalStudio();
let browser;
try {
  browser = await chromium.launch({ args: ['--disable-gpu', '--disable-skia-runtime-opts'] });
  const page = await browser.newPage();
  await page.goto(server.origin + '/healthz');
  const encoded = await page.evaluate(async () => {
    const { drawRelief } = await import('/portfolio/relief.js');
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1200;
    drawRelief(canvas.getContext('2d'));
    return canvas.toDataURL('image/webp', 0.94).split(',')[1];
  });
  const image = Buffer.from(encoded, 'base64');
  if (process.argv.includes('--check')) {
    if (!image.equals(await readFile(target)))
      throw Error('Run npm run portfolio:poster with pinned Chromium.');
  } else {
    await writeFile(target, image);
  }
} finally {
  await browser?.close();
  await server.close();
}
