import { parseArgs } from 'node:util';
import { parity } from './studio-strelka-parity.mjs';
import { journal } from './studio-strelka-journal.mjs';
import { verifyTrials } from './studio-strelka-trials.mjs';
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { chromium } from 'playwright';
import { startLocalStudio } from './studio-fixture.mjs';
import { assembled, level } from '../yaroslavl-walk/spec/kit/district.ts';
import { passages } from '../yaroslavl-walk/src/strelka/trails.ts';
import { throughWalk } from './studio-strelka-paths.mjs';
import { World, pace, runPace, maxDelta } from '../yaroslavl-walk/src/world.ts';
import { radius, eyeHeight } from '../yaroslavl-walk/src/ground.ts';
import { sights } from '../yaroslavl-walk/src/strelka/visits.ts';

const routes = passages(level);
const {
  values: { write, trace: tracePath },
} = parseArgs({ options: { write: { type: 'boolean' }, trace: { type: 'string' } } });
const saveTrace = !!tracePath;

async function atlas() {
  const client = await readFile('yaroslavl-city/client.js', 'utf8');
  // Exercise the private pedestrian controller in the real 1911 scene.
  // This hook only exists in the in-memory response to this one Playwright page.
  const location = 'function land(mode, arriving = false) {';
  assert.equal(client.split(location).length, 2);
  const hook = `globalThis.exercise = (routes,sights,saveTrace) => ({
 ...throughAtlas(routes,{streets,place,footSpeed,clearance},saveTrace),
 rails:railRanges(renderer,screen),
 catalogue:globalThis.atlasDraft.visitors.map(({id})=>({id,shown:variantAt(id,streets.epochs[0].index)===id})),
 issues: [...(streets.epochs[0].surface.issues?.missing??[])],
 forms:[...streets.epochs[0].summer.keys()],
 stops:sights.map(({key,view:[x,y]})=>[key,streets.walkable(x,y)]),
 });`;
  const call = 'alignAtlas(this, years[index], positions, surface2, edition.sites, place)';
  assert.equal(client.split(call).length, 2);
  const inspected = client.replace(
    call,
    '(activeIn(years[index]) ? inspectAtlas(this,years[index],positions,surface2,edition,place,alignAtlas) : ' +
      call +
      ')'
  );
  const { outputFiles } = await build({
    stdin: {
      contents:
        "import {throughAtlas} from '../scripts/studio-strelka-paths.mjs';import {inspectAtlas, railRanges} from '../scripts/studio-strelka-observe.mjs';\n" +
        inspected.replace(location, hook + location),
      resolveDir: process.cwd() + '/yaroslavl-city',
    },
    bundle: true,
    write: false,
    target: 'es2022',
    minify: true,
    legalComments: 'none',
    charset: 'utf8',
  });
  const server = await startLocalStudio({});
  try {
    const browser = await chromium.launch({
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
    });
    try {
      const page = await browser.newPage({ viewport: { width: 960, height: 600 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.route(/\/yaroslavl\/atlas\.js\?v=/, (r) =>
        r.fulfill({ contentType: 'text/javascript; charset=utf-8', body: outputFiles[0].text })
      );
      await page.goto(server.origin + '/yaroslavl#year=1911&labels=0&camera=667,-27,60,64,-5,1');
      await page.waitForSelector('#city-map[data-dates="1911"]', { timeout: 65_000 });
      const snapshot = await page.evaluate(() => globalThis.atlasDraft);
      const result = await page.evaluate((args) => globalThis.exercise(...args), [routes, sights, saveTrace]);
      assert.deepEqual(errors, []);
      return { snapshot, city: result };
    } finally {
      await browser.close();
    }
  } finally {
    await server.close();
  }
}

const { city, snapshot } = await atlas();
const area = assembled();
const { scene, ground } = area;
const records = parity(snapshot, area, city.rails, city.catalogue);
const walk = throughWalk(
  routes,
  { World, scene, ground, pace, runPace, maxDelta, radius, eyeHeight, level },
  saveTrace
);
walk.stops = sights.map(({ key, view: [x, y] }) => [key, Boolean(ground.safe(x, -y))]);
const result = { routes, city, walk, records };
verifyTrials(result);
const output = 'docs/strelka-1911-routes.md';
const report = journal(result);
if (write) await writeFile(output, report);
else
  assert.ok(
    (await readFile(output, 'utf8')) === report,
    'Обновите ведомость командой npm run strelka:routes -- --write'
  );
console.log(
  'Пройдено 64 маршрута, 24 связки и 8 спусков или подъёмов. Проверено 12 остановок и 26 привязок.'
);
if (tracePath) await writeFile(tracePath, JSON.stringify(result), { flag: 'wx' });
