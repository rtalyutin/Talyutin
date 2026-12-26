// Build the initial poster, room thumbnails and offline GPU fallback from our live meshes.
// No product photos, external URLs, image packages or persistent database.
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { catalogue, initialId, rooms } from '../public/studio/shelves.js';
import { startLocalStudio } from './studio-fixture.mjs';

const directory = new URL('../public/studio/shelves/', import.meta.url);
const server = await startLocalStudio();
let browser;
try {
  browser = await chromium.launch();
  const page = await browser.newPage();
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== server.origin) return route.abort();
    if (url.pathname === '/')
      return route.fulfill({
        contentType: 'text/html',
        body: '<meta charset="utf-8"><link rel="stylesheet" href="/studio/styles.css">',
      });
    return route.continue();
  });
  await page.goto(server.origin);
  await page.evaluate(async () => {
    const { createRenderer } = await import('/studio/shelves/renderer.js');
    const { catalogue, describeShelf } = await import('/studio/shelves.js');
    const canvas = document.createElement('canvas');
    const draw = createRenderer(canvas);
    if (!draw) throw Error('A WebGL 2 context is required for rendering');
    await document.fonts.load('600 40px Onest', 'Полка');
    window.preview = ({ id, room, width, height, detail, formats, thumbnail }) => {
      const item = catalogue[id];
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      draw(item, {
        room,
        detail,
        thumbnail,
        decor: !detail,
        zoom: 1,
        yaw: detail ? -0.55 : -0.4,
        pitch: detail ? 0.45 : 0.245,
      });
      const output = document.createElement('canvas');
      output.width = width;
      output.height = height;
      const ctx = output.getContext('2d');
      if (detail) {
        const dark = item.hardware === 'white';
        ctx.fillStyle = dark ? '#55554f' : '#e5e0d7';
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = dark ? '#fff' : '#201f1e';
        ctx.textAlign = 'center';
        const { title, fittings, color } = describeShelf(item);
        ctx.font = '600 40px Onest';
        ctx.fillText(title, width / 2, 120);
        ctx.font = '500 29px Onest';
        ctx.fillText('Массив лиственницы · ' + color, width / 2, 180);
        ctx.fillText(fittings, width / 2, height - 156);
        ctx.fillText(id, width / 2, height - 95);
      }
      ctx.drawImage(canvas, 0, 0);
      return formats.map(
        (ext) => output.toDataURL('image/' + (ext === 'jpg' ? 'jpeg' : ext), 0.87).split(',')[1]
      );
    };
  });
  async function save(name, params, formats = ['webp']) {
    const data = await page.evaluate((opts) => window.preview(opts), {
      id: initialId,
      room: 'living',
      detail: false,
      formats,
      ...params,
    });
    for (const [index, ext] of formats.entries()) {
      const file = name + '.' + ext;
      const bytes = Buffer.from(data[index], 'base64');
      await writeFile(new URL(file, directory), bytes);
      console.log(file, bytes.length);
    }
  }
  for (const width of [480, 800, 1200])
    await save('start-' + width, { width, height: Math.round((width * 4) / 3) }, ['webp', 'jpg']);
  for (const room of Object.keys(rooms)) await save(room, { room, width: 196, height: 140, thumbnail: true });
  for (const id of Object.keys(catalogue)) {
    if (process.argv.includes('--initial') && id !== initialId) continue;
    await save(id, { id, width: 800, height: 1067, detail: true });
  }
} finally {
  await browser?.close();
  await server.close();
}
