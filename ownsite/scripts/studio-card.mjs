import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { renderStudio } from '../studio.mjs';
import { catPoster } from '../public/ai-code-matrix/cat.js';
import { makeStreams, streamHead } from '../public/ai-code-matrix/particles.js';

// Render the actual brand, headline and portrait without service calls or system fonts.
const asset = (path) => new URL('../public/' + path, import.meta.url);
const target = asset('studio/social-preview.png');
const css = `
  body { width: 1200px; height: 630px; }
  .wrap { width: 1072px; }
  .masthead .wrap { height: 112px; }
  .brand { font-size: 34px; }
  .masthead .wrap::after {
    content: 'TALYUTIN.RU';
    color: var(--muted);
    font-size: 19px;
    font-weight: 580;
    letter-spacing: .13em;
  }
  .masthead nav, .header-actions, .hero-copy > :not(.eyebrow, h1),
  figcaption, .section, footer { display: none; }
  .hero { height: 518px; min-height: 0; padding: 0; }
  h1 { margin-block: 22px 10px; font-size: 88px; }
  .hero .eyebrow { font: 520 18px Onest; letter-spacing: .015em; }
  .portrait { width: 550px; justify-self: center; }
  .cat-stage .stream {
    position: absolute;
    color: var(--green);
    font: 510 15px/1.15 Onest;
    white-space: nowrap;
    writing-mode: vertical-lr;
    text-orientation: upright;
    mask-image: linear-gradient(transparent, #0009 75%, black);
  }
`;

// Subpixel font positioning depends on the system rasterizer, even with a bundled webfont.
const browser = await chromium.launch({
  args: [
    '--disable-skia-runtime-opts',
    '--font-render-hinting=none',
    '--disable-font-subpixel-positioning',
    '--disable-lcd-text',
    '--disable-gpu',
  ],
});
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, javaScriptEnabled: false });
  await page.route('**/*', (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/') return route.fulfill({ contentType: 'text/html', body: renderStudio('') });
    if (path === '/ai-code-matrix/cat.svg')
      return route.fulfill({ contentType: 'image/svg+xml', body: catPoster() });
    if (path === '/studio/styles.css') {
      return readFile(asset(path.slice(1)), 'utf8').then((sheet) =>
        route.fulfill({ contentType: 'text/css', body: sheet + css })
      );
    }
    if (['/ai-code-matrix/mark.svg', '/ai-code/fonts/onest-latin-cyrillic.woff2'].includes(path)) {
      return readFile(asset(path.slice(1))).then((body) =>
        route.fulfill({ contentType: path.endsWith('svg') ? 'image/svg+xml' : 'font/woff2', body })
      );
    }
    return route.abort();
  });
  await page.goto('https://studio.invalid/');
  const ready = await page.evaluate(async () => {
    await document.fonts.ready;
    const assets = document.querySelectorAll('.brand img, #cat img');
    return (
      document.fonts.check('780 88px Onest') &&
      assets.length > 1 &&
      Array.from(assets).every((image) => image.complete && image.naturalWidth > 0)
    );
  });
  if (!ready) throw Error('The local portrait, brand or font was unavailable.');
  // Freeze the same streams as the live stage, using only glyphs bundled in Onest.
  const { width, height } = await page.locator('.cat-stage').boundingBox();
  const streams = makeStreams(width, height).map((stream) => ({
    ...stream,
    head: streamHead(stream, 1850).row,
  }));
  await page.evaluate((streams) => {
    const stage = document.querySelector('.cat-stage');
    const codes = '10+170/10:001+038201:001011/01010+01107';
    for (const { x, head, size, length, seed, opacity, step } of streams) {
      const strip = document.createElement('span');
      strip.className = 'stream';
      strip.textContent = codes.repeat(2).slice(seed % codes.length, (seed % codes.length) + length);
      strip.style.left = x + 'px';
      strip.style.top = (head - length + 1) * step + 'px';
      strip.style.fontSize = size + 'px';
      strip.style.opacity = opacity * 0.39;
      stage.prepend(strip);
    }
  }, streams);
  const bytes = await page.screenshot();
  if (process.argv.includes('--check')) {
    if (!bytes.equals(await readFile(target)))
      throw Error('Social card changed. Run npm run card with the pinned Playwright Chromium.');
  } else {
    await writeFile(target, bytes);
  }
} finally {
  await browser.close();
}
