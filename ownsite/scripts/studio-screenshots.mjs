import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { servicePaths } from '../studio.mjs';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';

const directory = resolve(process.argv[2] ?? 'work/studio-screenshots');
await mkdir(directory, { recursive: true });
const server = await startLocalStudio();
let browser;
try {
  browser = await chromium.launch();
  for (const [view, width, height] of [
    ['desktop', 1440, 900],
    ['mobile', 390, 844],
  ]) {
    for (const theme of ['dark', 'light']) {
      const page = await browser.newPage({
        viewport: { width, height },
        isMobile: view === 'mobile',
        hasTouch: view === 'mobile',
        locale: 'ru-RU',
      });
      await page.route('**/*', (route) =>
        new URL(route.request().url()).origin === server.origin ? route.continue() : route.abort()
      );
      await page.addInitScript((color) => localStorage.setItem('iikot-matrix-theme', color), theme);
      for (const kind of ['home', ...servicePaths.map((path) => path.slice(1))]) {
        await page.goto(server.origin + (kind === 'home' ? '/' : '/' + kind));
        await page.waitForSelector('html[data-matrix-theme="' + theme + '"] .code-rain');
        await page.waitForSelector(kind === 'home' ? '.picker' : '#brief');
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            Array.from(document.images, (image) => {
              image.loading = 'eager';
              return image.decode();
            })
          );
        });
        const capture = async (label) => {
          const file = [kind, view, theme, label].join('-') + '.jpg';
          await page.screenshot({
            fullPage: label === 'page',
            type: 'jpeg',
            quality: 92,
            animations: 'disabled',
            path: join(directory, file),
          });
          console.log(file);
        };
        // Record the settled portrait, after the 1.85 s entrance in a foreground tab.
        await page.waitForTimeout(2100);
        await capture('hero');
        await capture('page');
        if (kind === 'home') {
          // Switch without moving the pointer or scrolling the mobile page to the control.
          const buttons = await page.locator('[data-pick]').all();
          for (const button of buttons.slice(1)) {
            const service = await button.getAttribute('data-pick');
            await button.evaluate((element) => element.click());
            await page.waitForSelector('[data-slide="' + service + '"]');
            await capture('hero-' + service);
          }
        }
      }
      await page.close();
    }
  }
} finally {
  await browser?.close();
  await server.close();
}
