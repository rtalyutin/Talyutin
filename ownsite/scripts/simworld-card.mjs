import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';

const cover = new URL('../public/simworld/cover.jpg', import.meta.url);
const layout = `
  #hero { min-height: 630px; }
  .topbar, #deck, .explore, .label, .shell span, .listen-label, #notes, #hero::after { display:none; }
  .intro { margin-top: 54px; }
  h1 { font-size: 88px; }
  .intro p { display: none; }
  .intro::after {
    display: block;
    content: 'Может ли песня пережить тех, кто её придумал?';
    color: #d4e9e9;
    font-size: 27px;
    margin-top: 10px;
  }
  #habitat { height: 405px; }
  #wave { transform: scale(1.3); }
`;

const server = await startLocalStudio();
let browser;
try {
  browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: 'reduce',
  });
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== server.origin) return route.abort();
    if (url.pathname !== '/simworld/styles.css') return route.continue();
    const sheet = await readFile(new URL('../public/simworld/styles.css', import.meta.url), 'utf8');
    return route.fulfill({ contentType: 'text/css', body: sheet + layout });
  });
  await page.goto(server.origin + '/simworld');
  await page.waitForSelector('.shell.open');
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  const image = await page.screenshot({ type: 'jpeg', quality: 87 });
  if (process.argv.includes('--check')) {
    if (!image.equals(await readFile(cover))) throw Error('Run npm run simworld:card with pinned Chromium.');
  } else {
    await writeFile(cover, image);
  }
} finally {
  await browser?.close();
  await server.close();
}
