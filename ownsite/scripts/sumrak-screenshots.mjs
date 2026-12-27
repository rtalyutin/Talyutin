import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';

const directory = resolve(process.argv[2] ?? 'docs/screenshots/sumrak');
await mkdir(directory, { recursive: true });
const server = await startLocalStudio();
let browser;
try {
  browser = await chromium.launch();
  const wide = { width: 1440, height: 900 };
  const page = await browser.newPage({ locale: 'ru-RU', viewport: wide });
  await page.route('**/*', (route) =>
    new URL(route.request().url()).origin === server.origin ? route.continue() : route.abort()
  );
  async function capture(name, fullPage = false) {
    await page.mouse.move(0, 0);
    await page.evaluate(async () => {
      await document.fonts.ready;
      window.scrollTo(0, 0);
    });
    await page.screenshot({ path: join(directory, name + '.jpg'), quality: 94, fullPage });
  }

  await page.goto(server.origin + '/research/sumrak/');
  await page.waitForSelector('.node');
  await capture('desktop');
  await page.setViewportSize({ width: 360, height: 800 });
  await capture('mobile');
  await page.click('#step');
  await capture('minute');
  await page.click('#finish');
  await capture('finish', true);
  await page.click('#play');
  await page.click('#shift');
  await page.click('#accept');
  await page.setViewportSize(wide);
  await capture('shift', true);

  await page.click('#to-lab');
  await page.click('[data-preset=base]');
  await page.click('#try-pause');
  await capture('lab', true);
  await page.click('#model-controls summary');
  await page.locator('#model-controls').screenshot({ path: join(directory, 'rules.jpg'), quality: 94 });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.click('[data-mode=tour]');
  await page.click('[data-node="2"]');
  const sheet = page.locator('#sheet');
  await sheet.getByRole('button', { name: 'Существа', exact: true }).click();
  await sheet.getByRole('button', { name: /Кошки/ }).click();
  await sheet.getByRole('button', { name: /Откуда.*Связь с мирами/ }).click();
  await capture('cats');
} finally {
  await browser?.close();
  await server.close();
}
