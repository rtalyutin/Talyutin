import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { renderStudio, servicePaths } from '../studio.mjs';
import { catPoster } from '../public/ai-code-matrix/cat.js';
import { makeStreams, streamHead } from '../public/ai-code-matrix/particles.js';

// Render the brand, headlines and portrait with local assets and the same fixed crop on every run.
const asset = (path) => new URL('../public/' + path, import.meta.url);
const pages = { '/': 'home', ...Object.fromEntries(servicePaths.map((path) => [path, path.slice(1)])) };
const sheets = [
  '/studio/styles.css',
  '/studio/services.css',
  '/studio/portrait.css',
  '/studio/market.css',
  '/studio/landing.css',
  '/ai-code/service.css',
  '/php2shell/styles.css',
];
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
  #slides, figcaption, main > :not(.hero), footer { display: none; }
  [data-page] .hero { height: 517px; min-height: 0; padding: 0; }
  h1 { margin-block: 22px 10px; font-size: 88px; letter-spacing: -.042em; }
  .hero .eyebrow { font: 580 20px Onest; letter-spacing: .015em; }
  [data-page] .portrait { width: 546px; justify-self: center; }
  [data-page]:not([data-page="home"]) .hero { grid-template-columns: 558px 490px; gap: 24px; }
  [data-page]:not([data-page="home"]) .portrait { width: 490px; }
  [data-page]:not([data-page="home"]) .hero h1 {
    margin: 18px 0; font-size: 55px; line-height: 1.07; letter-spacing: -.045em;
  }
  [data-page="home"] h1 { font-size: 79px; }
  [data-page="home"] h1 span:nth-child(2) { color: #76ff99; margin-bottom: 20px; }
  [data-page="home"] h1 span:last-child { color: #87c2ff; }
  [data-page="home"] .cat-stage { width: 176px; height: 150px; }
  .ensemble { position: relative; top: -12px; height: 468px; }
  .ensemble img { position: absolute; width: 176px; height: 150px; }
  .ensemble img:nth-child(odd) { left: 28px; }
  .ensemble img:nth-child(even) { right: 28px; }
  .ensemble img:nth-child(-n+2) { top: 0; }
  .ensemble img:nth-child(n+3) { bottom: 0; }
  .ensemble img:last-child { inset: 0; margin: auto; }
  .cat-stage .stream {
    position: absolute;
    color: var(--kot-ink);
    font: 510 15px/1.15 Onest;
    white-space: nowrap;
    writing-mode: vertical-lr;
    text-orientation: upright;
    mask-image: linear-gradient(transparent, #0009 75%, black);
  }
`;

// Four portraits frame the support cat. Capture each using the carousel’s shared SVG filters.
async function ensemble(page) {
  const frames = [];
  const services = await page
    .locator('[data-slide]')
    .evaluateAll((slides) => slides.map((el) => el.dataset.slide));
  for (const service of services) {
    await page.evaluate((value) => {
      document.body.dataset.service = value;
    }, service);
    const frame = await page.locator('.cat-stage').screenshot();
    frames.push('data:image/png;base64,' + frame.toString('base64'));
  }
  await page.evaluate(async (frames) => {
    document.body.dataset.service = document.querySelector('[data-slide]').dataset.slide;
    const portrait = document.querySelector('.portrait');
    const images = frames.map((src) => {
      const image = new Image();
      image.src = src;
      return image;
    });
    await Promise.all(images.map((image) => image.decode()));
    portrait.replaceChildren(...images);
    portrait.classList.add('ensemble');
    const heading = document.querySelector('h1');
    heading.classList.remove('reader');
    heading.replaceChildren(
      ...['Сайты для', 'продаж.', 'Поддержка', 'и развитие.'].map((text) => {
        const line = document.createElement('span');
        line.textContent = text;
        return line;
      })
    );
  }, frames);
}

// Freeze the same streams as the live stage, using only glyphs bundled in Onest.
async function addStreams(page) {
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
}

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
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    javaScriptEnabled: false,
    reducedMotion: 'reduce',
  });
  await page.route('**/*', async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (Object.hasOwn(pages, path))
      return route.fulfill({ contentType: 'text/html', body: renderStudio('', pages[path]) });
    if (path === '/ai-code-matrix/cat.svg')
      return route.fulfill({ contentType: 'image/svg+xml', body: catPoster() });
    if (sheets.includes(path)) {
      const sheet = await readFile(asset(path.slice(1)), 'utf8');
      const home = new URL(page.url()).pathname === '/';
      const coverSheet = home ? '/studio/portrait.css' : '/studio/landing.css';
      return route.fulfill({ contentType: 'text/css', body: sheet + (path === coverSheet ? css : '') });
    }
    if (['/ai-code-matrix/mark.svg', '/ai-code/fonts/onest-latin-cyrillic.woff2'].includes(path)) {
      return route.fulfill({
        contentType: path.endsWith('svg') ? 'image/svg+xml' : 'font/woff2',
        body: await readFile(asset(path.slice(1))),
      });
    }
    return route.abort();
  });
  for (const [path, kind] of Object.entries(pages)) {
    await page.goto('https://studio.invalid' + path);
    const ready = await page.evaluate(async () => {
      await document.fonts.ready;
      const assets = document.querySelectorAll('.masthead .brand img, #cat img');
      return (
        document.fonts.check('780 88px Onest') &&
        assets.length === 2 &&
        Array.from(assets).every((image) => image.complete && image.naturalWidth > 0)
      );
    });
    if (!ready) throw Error('The local portrait, brand or font was unavailable.');
    if (kind === 'home') await ensemble(page);
    else await addStreams(page);
    const fits = await page.locator('.hero-copy, .portrait').evaluateAll((parts) =>
      parts.every((el) => {
        const bounds = el.getBoundingClientRect();
        return bounds.top >= 0 && bounds.bottom <= innerHeight && el.scrollWidth <= el.clientWidth;
      })
    );
    if (!fits) throw Error(kind + ' social card exceeds its crop.');
    const output = kind === 'direct' ? 'social' : kind;
    const target = asset('studio/' + output + '-preview.png');
    const bytes = await page.screenshot();
    if (process.argv.includes('--check')) {
      if (!bytes.equals(await readFile(target)))
        throw Error(kind + ' social card changed. Run npm run card with the pinned Playwright Chromium.');
    } else {
      await writeFile(target, bytes);
    }
  }
} finally {
  await browser.close();
}
