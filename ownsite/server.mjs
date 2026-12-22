import { gzipSync } from 'node:zlib';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { open, readFile } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { createHash } from 'node:crypto';
import { extname, join, resolve, relative, isAbsolute } from 'node:path';
import { openDatabase, publicWorks, publicWork, publicContacts } from './db.mjs';
import { openPostgres } from './pg-db.mjs';
import { seedWorks } from './seed-works.mjs';
import { openRemotePortfolio } from './remote-db.mjs';
import { renderCatalogue, renderCase } from './public/registry.js';
import { offlineWorks } from './public/offline-works.js';
import { renderCases } from './ai-code-cases.mjs';
import { catPoster } from './public/ai-code-matrix/cat.js';
import { portrait, renderStudio, servicePaths } from './studio.mjs';

const matrixPortrait = catPoster();

const root = resolve(import.meta.dirname, 'public');
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.txt': 'text/plain', '.vtt': 'text/vtt', '.woff2': 'font/woff2' };
const staticFiles = new Set(['/favicon.svg', '/app.js', '/registry.js', '/offline-works.js', '/motion.js', '/metrika.js', '/styles.css', '/tool.html', '/tool.js', '/tool.css']);
const php2shellFiles = new Set(['/php2shell', '/php2shell/styles.css', '/php2shell/app.js']);
const simworldFiles = new Set([
  '/simworld', '/simworld/app.js', '/simworld/styles.css', '/simworld/icon.svg', '/simworld/cover.jpg', '/simworld/film.ru.vtt',
  '/simworld/fonts/lora-cyrillic.woff2', '/simworld/fonts/lora-latin.woff2', '/simworld/fonts/lora-OFL.txt',
  '/simworld/fonts/manrope-cyrillic.woff2', '/simworld/fonts/manrope-latin.woff2', '/simworld/fonts/manrope-OFL.txt',
]);
const simworldCsp = "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; " +
  "img-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const aiCodeFiles = new Set(['/ai-code/service.css', '/ai-code/cat-static.svg', '/ai-code/rain.svg', '/ai-code/social-preview.png', '/ai-code', '/ai-code/styles.css', '/ai-code/boot.js', '/ai-code/main.js', '/ai-code/cases.js', '/ai-code/events.js', '/ai-code/founders.js', '/ai-code/ilya.jpg', '/ai-code/roman.jpg', '/ai-code/motion/studio.js', '/ai-code/fonts/onest-latin-cyrillic.woff2', '/ai-code/fonts/OFL.txt', '/ai-code/motion/config.js', '/ai-code/motion/cat-model.js', '/ai-code/motion/cat-volume.js', '/ai-code/motion/cat-gaze.js', '/ai-code/motion/glyph-renderer.js', '/ai-code/motion/sections.js']);
const matrixFiles = new Set([
  '/ai-code-matrix', '/ai-code-matrix/boot.js', '/ai-code-matrix/theme.js',
  '/ai-code-matrix/mark.svg', '/ai-code-matrix/trophy.svg', '/ai-code-matrix/calendar.svg',
  '/ai-code-matrix/request.js', '/ai-code-matrix/interface.js', '/ai-code-matrix/main.js', '/ai-code-matrix/particles.js',
  '/ai-code-matrix/cat.js', '/ai-code-matrix/hunt.js', '/ai-code-matrix/cat.svg', '/ai-code-matrix/styles.css',
]);
const modelerFiles = new Set([
  '/cat-modeler/app.js', '/cat-modeler/styles.css', '/cat-modeler/behavior.js', '/cat-modeler/scenes.js',
  '/cat-modeler/session.js', '/cat-modeler/portrait.js', '/cat-modeler/cat.js', '/cat-modeler/hunt.js',
]);
const plannerFiles = new Set(['/tool.html', '/tool.js', '/tool.css']);
const studioFiles = new Set([
  '/studio/services.css', '/studio/portrait.css', '/studio/carousel.js', '/studio/market.css', '/studio/market.js',
  '/studio/home-preview.png', '/studio/marketplace-preview.png',
  '/studio/styles.css', '/studio/model.js', '/studio/examples.js', '/studio/request.js',
  '/studio/events.js', '/studio/motion.js', '/studio/navigation.js', '/studio/social-preview.png',
]);
const tochkiFiles = new Set([
  '/tochki/', '/tochki/index.html', '/tochki/app.js', '/tochki/game.css',
  '/tochki/worker.js', '/tochki/core.js', '/tochki/bot.js', '/tochki/capture.js',
  '/tochki/assets/background-desktop.png', '/tochki/assets/background-mobile.png',
  '/tochki/assets/board-paper.png', '/tochki/assets/captured-zone-red.png',
  '/tochki/assets/captured-zone-blue.png',
]);

function readTochkiFile(path) {
  if (path.startsWith('/tochki/assets/') && path.endsWith('.png')) {
    const directory = join(root, 'tochki', 'assets');
    const name = path.slice('/tochki/assets/'.length);
    const asset = JSON.parse(readFileSync(join(directory, 'packed-assets.json'), 'utf8'))[name];
    if (asset) {
      // Transfer packaging only: reconstruct the original PNG byte for byte.
      const content = asset.parts.map(part => {
        if (!/^[a-z-]+\.part-\d{3}\.b64$/.test(part)) throw new Error('Invalid asset part');
        return readFileSync(join(directory, part), 'utf8');
      }).join('');
      const bytes = Buffer.from(content, 'base64');
      if (bytes.length !== asset.size || createHash('sha256').update(bytes).digest('hex') !== asset.sha256) {
        throw new Error('Invalid packed asset');
      }
      return bytes;
    }
  }
  return readFileSync(resolve(root, '.' + path));
}

export function escapeHtml(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
}

async function getWorks(database) {
  return typeof database.publicWorks === 'function' ? database.publicWorks() : publicWorks(database);
}
async function getWork(database, slug) {
  return typeof database.publicWork === 'function' ? database.publicWork(slug) : publicWork(database, slug);
}
async function getContacts(database) {
  return typeof database.publicContacts === 'function' ? database.publicContacts() : publicContacts(database);
}

// Approved public contacts from the accepted homepage, independent of portfolio uptime.
// A successful empty contact response still hides them intentionally.
const publicEmail = 'r.talyutin@gmail.com';
const offlineContacts = [
  { label: 'Написать письмо', href: `mailto:${publicEmail}` },
  { label: 'Позвонить', href: 'tel:+79065253445' },
  { label: 'ВКонтакте', href: 'https://vk.com/talyutin' }
];

async function renderIndex(url, database, studioHome) {
  const [worksResult, contactsResult] = await Promise.allSettled([
    getWorks(database), getContacts(database)
  ]);
  const worksUnavailable = worksResult.status === 'rejected';
  const works = worksUnavailable ? offlineWorks : worksResult.value;
  const requested = url.searchParams.get('work');
  const chosen = worksUnavailable ? undefined : works.find(work => work.slug === requested);
  // The owner's current website email also applies while an upstream retains the old address.
  const contacts = (contactsResult.status === 'fulfilled' ? contactsResult.value : offlineContacts)
    .map(link => link.href.startsWith('mailto:') ? { ...link, href: `mailto:${publicEmail}` } : link);
  const outlets = contacts.map(link => {
    const kind = link.href.startsWith('tel:') ? 'phone' : link.href.startsWith('mailto:') ? 'email' : 'external';
    let value = kind === 'external' ? link.label : link.href.replace(/^(tel:|mailto:)/, '').split('?')[0];
    if (kind === 'phone') value = value.replace(/^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/, '+7 $1 $2-$3-$4');
    return `<a data-contact="${kind}" href="${escapeHtml(link.href)}" ${kind === 'external' ? 'target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(value)} <span aria-hidden="true">↗</span></a>`;
  }).join('') || '<p class="contact-p">Контакты скоро появятся.</p>';
  const primary = contacts.find(link => link.href.startsWith('mailto:')) ?? contacts[0];
  const values = {
    PORTFOLIO_CANONICAL: studioHome ? '/portfolio' : '/',
    PAGE_TITLE: escapeHtml(chosen ? `${chosen.title} · Роман Талютин` : 'Задача → решение · Роман Талютин'),
    CATALOGUE: renderCatalogue(works, chosen?.slug, { direct: worksUnavailable }) || `<p class="catalogue-empty">${worksUnavailable ? 'Портфолио временно недоступно. Попробуйте зайти позже.' : 'Работы скоро появятся.'}</p>`,
    CATALOGUE_HINT: worksUnavailable ? 'Проекты откроются в новой вкладке.' : 'У каждого проекта — свой разбор.',
    CASE_COUNT: String(works.length).padStart(2, '0'),
    WORKS_UNAVAILABLE: String(worksUnavailable),
    FILTER_STATUS: worksUnavailable ? `Избранные проекты: ${works.length}` : `Показано работ: ${works.length}`,
    SELECTED_CASE: chosen ? `<section class="case-fallback" id="selected-case" aria-labelledby="selected-case-title">${renderCase(chosen, { titleId: 'selected-case-title' })}<a class="case-fallback-close" href="/portfolio#works">← Все работы</a></section>` : '',
    CONTACT_CTA: primary ? `<a class="email-cta" href="${escapeHtml(primary.href)}">${primary.href.startsWith('tel:') ? 'Позвонить' : 'Написать о задаче'} <b aria-hidden="true">↗</b></a>` : '',
    CONTACT_OUTLETS: outlets,
    WORKS_JSON: escapeHtml(JSON.stringify(works))
  };
  // One pass: editorial content cannot inject another template replacement.
  return readFileSync(join(root, 'index.html'), 'utf8').replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => values[key] ?? '');
}

const defaultCsp = "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; frame-src 'self' https://xn--90aiaibl0ahlel5n.xn--p1ai https://ycs.bar https://yarcyberseason.ru; connect-src 'self'; base-uri 'none'; object-src 'none'";
// Exact Metrica hosts from https://yandex.ru/support/metrica/ru/code/install-counter-csp.
const metrikaHosts = [
  'mc.yandex.ru', 'mc.yandex.az', 'mc.yandex.by', 'mc.yandex.co.il',
  'mc.yandex.com', 'mc.yandex.com.am', 'mc.yandex.com.ge', 'mc.yandex.com.tr',
  'mc.yandex.ee', 'mc.yandex.fr', 'mc.yandex.kg', 'mc.yandex.kz',
  'mc.yandex.lt', 'mc.yandex.lv', 'mc.yandex.md', 'mc.yandex.tj',
  'mc.yandex.tm', 'mc.yandex.uz', 'mc.webvisor.com', 'mc.webvisor.org'
];
const metrikaHttps = metrikaHosts.map(host => `https://${host}`).join(' ');
const metrikaWss = metrikaHosts.map(host => `wss://${host}`).join(' ');
const portfolioCsp = defaultCsp
  .replace("img-src 'self' data:", `img-src 'self' data: ${metrikaHttps}`)
  .replace("script-src 'self'", `script-src 'self' ${metrikaHttps} https://yastatic.net`)
  .replace("frame-src 'self'", `frame-src 'self' blob: ${metrikaHttps}`)
  .replace("connect-src 'self'", `connect-src 'self' ${metrikaHttps} ${metrikaWss}`)
  + `; child-src 'self' blob: ${metrikaHttps}`;

function send(res, code, type, body, extra = {}) {
  res.writeHead(code, {
    'Content-Type': (type.startsWith('image/') || type === 'model/gltf-binary' || type === 'font/woff2') ? type : `${type}; charset=utf-8`,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': defaultCsp,
    ...extra
  });
  res.end(body);
}

// Compose trusted HTML fragments first. Insert escaped case copy and metadata
// last, so their contents cannot introduce more template substitutions.
function renderAiCode(isMatrix, counter) {
  const variant = isMatrix ? 'ai-code-matrix' : 'ai-code';
  const fragment = file => readFileSync(join(root, variant, file + '.html'), 'utf8');
  const fragments = {
    AI_CODE_NAV: fragment('nav'),
    AI_CODE_OFFER: fragment('offer'),
    AI_CODE_SECTIONS: fragment('sections'),
  };
  const page = readFileSync(join(root, 'ai-code/index.html'), 'utf8')
    .replace(/{{(AI_CODE_(?:NAV|OFFER|SECTIONS))}}/g, (_, key) => fragments[key]);
  const content = {
    AI_CODE_SKIP: isMatrix ? 'diagnosis' : 'cases',
    AI_CODE_FOOTER_LINKS: fragment('footer-links'),
    AI_CODE_VARIANT: variant,
    AI_CODE_SUFFIX: isMatrix ? ' · Matrix' : '',
    AI_CODE_COLOR: isMatrix ? '#080e0c' : '#080f19',
    AI_CODE_ICON: isMatrix ? '/ai-code-matrix/mark.svg' : '/favicon.svg',
    AI_CODE_EXTRA_HEAD: isMatrix ? [
      '<link rel="stylesheet" href="/ai-code-matrix/styles.css">',
      '<script defer src="/ai-code-matrix/theme.js"></script>',
      '<script type="module" src="/ai-code-matrix/interface.js"></script>',
    ].join('\n') + '\n' : '<link rel="stylesheet" href="/ai-code/service.css">',
    AI_CODE_METRIKA_ID: counter,
    AI_CODE_PORTRAIT: isMatrix
      ? 'src="/ai-code-matrix/cat.svg" width="480" height="410"'
      : 'src="/ai-code/cat-static.svg" width="640" height="590"',
    AI_CODE_CASES: renderCases(isMatrix),
    AI_CODE_FOUNDERS: readFileSync(join(root, 'ai-code/founders.html'), 'utf8')
      .replace('{{AI_CODE_TEAM_LABEL}}', isMatrix ? 'КОМАНДА' : '04 / КОМАНДА')
      .replace('{{AI_CODE_ROMAN_TASK}}', isMatrix
        ? 'Помогает описать задачу и согласовать результат.'
        : 'Разбирается в задаче и согласует ожидаемый результат.'),
    AI_CODE_ALTERNATE: isMatrix ? '<a href="/ai-code">Обычная версия ↗</a>' : '',
  };
  return page.replace(/{{(AI_CODE_[A-Z_]+)}}/g, (_, key) => content[key]);
}

// Compress static landing pages without changing the API or data-backed catalogue.
// A bounded entry per allowlisted path keeps repeated requests inexpensive.
const landingCompression = new Map();
function sendLanding(req, res, type, body, extra = {}) {
  const bytes = Buffer.isBuffer(body) ? body : Buffer.from(body);
  const headers = { Vary: 'Accept-Encoding', ...extra };
  const acceptsGzip = /(?:^|,)\s*gzip\s*(?:,|$|;)/i.test(req.headers['accept-encoding'] || '')
    && !/(?:^|,)\s*gzip\s*;\s*q=0(?:\.0*)?\s*(?:,|$)/i.test(req.headers['accept-encoding'] || '');
  if (acceptsGzip && bytes.length > 1024 && (type.startsWith('text/') || type === mime['.svg'])) {
    const key = new URL(req.url, 'http://localhost').pathname;
    let cached = landingCompression.get(key);
    if (!cached || !cached.source.equals(bytes)) {
      cached = { source: bytes, compressed: gzipSync(bytes) };
      landingCompression.set(key, cached);
    }
    return send(res, 200, type, cached.compressed, { ...headers, 'Content-Encoding': 'gzip' });
  }
  return send(res, 200, type, bytes, headers);
}

// Frames share filenames across cities. Keep separate allowlists and ETags.
// Load each manifest lazily so other routes work even if one release is missing.
const atlasCities = ['pereslavl', 'yaroslavl'];
const atlasReleases = new Map();
async function sendAtlas(req, res, city, url) {
  const prefix = '/' + city;
  if (url.pathname === prefix + '/' || url.pathname === prefix + '/index.html') {
    return send(res, 308, 'text/plain', 'Moved', { Location: prefix + url.search });
  }
  const directory = join(root, city);
  if (!atlasReleases.has(city)) {
    atlasReleases.set(city, JSON.parse(readFileSync(join(directory, 'manifest.json'), 'utf8')).files);
  }
  const atlasFiles = atlasReleases.get(city);
  const name = url.pathname === prefix ? 'index.html' : url.pathname.slice(prefix.length + 1);
  if (!Object.hasOwn(atlasFiles, name)) return send(res, 404, 'text/plain', 'Not found');
  const type = name.endsWith('.bin') || name.endsWith('.gz') ? 'application/gzip' : mime[extname(name)];
  const versioned = city === 'yaroslavl' && name !== 'index.html' && url.searchParams.has('v');
  // An older open tab must never pick a new building from yesterday's pixel indices.
  if (versioned && url.searchParams.get('v') !== atlasFiles[name].slice(0, 16)) {
    return send(res, 410, 'text/plain', 'Atlas updated. Reload the page.', { 'Cache-Control': 'no-store' });
  }
  const etag = 'W/"' + atlasFiles[name] + '"';
  const headers = {
    'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; font-src data:; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-ancestors 'none'",
    'Referrer-Policy': 'no-referrer',
    'Cache-Control': versioned ? 'public, max-age=31536000, immutable' : 'public, no-cache',
    ETag: etag,
    Vary: 'Accept-Encoding',
  };
  const text = type.startsWith('text/');
  if (!text) headers['Content-Type'] = type;
  const tags = (req.headers['if-none-match'] || '').split(',').map(tag => tag.trim().replace(/^W\//, ''));
  if (tags.includes('*') || tags.includes(etag.slice(2))) return send(res, 304, type, '', headers);
  const source = join(directory, name);
  if (text) return sendLanding(req, res, type, await readFile(source), headers);
  const file = await open(source, 'r');
  try {
    const { size } = await file.stat();
    res.writeHead(200, { ...headers, 'Content-Length': size, 'X-Content-Type-Options': 'nosniff' });
    if (req.method === 'HEAD') return res.end();
    await pipeline(file.createReadStream({ autoClose: false }), res);
  } finally {
    await file.close();
  }
}

function studioCsp(counter) {
  const frames = counter ? "'self'" : "'none'";
  return "default-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; " +
    `script-src 'self'; frame-src ${frames}`;
}

// Keep the vendor script and automatic DOM tracking out of the studio document.
function counterCsp(id) {
  const destinations = ['ru', 'com'].flatMap(zone => {
    const watch = `https://mc.yandex.${zone}/watch/${Number(id)}`;
    return [watch, watch + '/'];
  }).join(' ');
  return "sandbox allow-scripts; default-src 'none'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'; " +
    "script-src 'self' https://mc.yandex.ru/metrika/tag.js; " +
    `connect-src ${destinations}; img-src ${destinations}`;
}

// The native video player probes the first bytes and seeks before downloading the whole film.
// Ignore unsupported multipart requests and If-Range without a matching validator (RFC 9110).
async function sendFilm(req, res) {
  const file = await open(join(root, 'simworld/film.mp4'), 'r');
  try {
    const { size } = await file.stat();
    const range = req.method === 'GET' && !req.headers['if-range']
      ? /^bytes=(\d+)-(\d*)$|^bytes=-(\d+)$/i.exec(req.headers.range || '') : null;
    const start = range?.[3] ? Math.max(0, size - Number(range[3])) : Number(range?.[1] || 0);
    const end = range?.[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end || start >= size) {
      return send(res, 416, 'text/plain', 'Range not satisfiable', { 'Content-Range': 'bytes */' + size });
    }
    res.writeHead(range ? 206 : 200, {
      'Content-Type': 'video/mp4',
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      ...(range ? { 'Content-Range': `bytes ${start}-${end}/${size}` } : {}),
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': simworldCsp,
    });
    if (req.method === 'HEAD') return res.end();
    await pipeline(file.createReadStream({ start, end, autoClose: false }), res);
  } finally {
    await file.close();
  }
}

const publicPages = [...servicePaths, ...atlasCities.map(city => '/' + city), '/simworld', '/cat-modeler'];
const publicAssets = ['/studio/', '/ai-code/', '/ai-code-matrix/', '/php2shell/', '/simworld/', '/cat-modeler/',
  ...atlasCities.map(city => '/' + city + '/')];

function productionRobots(paths) {
  return ['User-agent: *', 'Disallow: /', ...paths.map(path => 'Allow: ' + path + '$'),
    ...publicAssets.map(path => 'Allow: ' + path), 'Disallow: /studio/counter.',
    'Allow: /favicon.svg$', 'Allow: /sitemap.xml$', 'Sitemap: https://talyutin.ru/sitemap.xml', ''].join('\n');
}

function sitemap(paths) {
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map(path => `  <url><loc>https://talyutin.ru${path}</loc></url>`), '</urlset>', ''].join('\n');
}

// Only use the public host to decide crawler directives. It never forms a URL,
// changes access checks or selects data. A reverse proxy may rewrite Host.
function isStudioHost(req) {
  const forwarded = req.headers['x-forwarded-host']?.split(',')[0].trim();
  return [req.headers.host, forwarded].some(host => /^talyutin\.ru(?::\d+)?$/i.test(host || ''));
}

export function createHandler(database, env = process.env) {
  const settings = {
    studioHome: env.STUDIO_HOME === undefined || env.STUDIO_HOME === '1',
    // The deployable image opts into the public list separately from the legacy all-site switch.
    indexable: env.STUDIO_INDEXING === undefined && env.ALLOW_INDEXING === '1',
    studioIndexing: env.STUDIO_INDEXING === '1',
    counter: /^\d{1,12}$/.test(env.AI_CODE_METRIKA_ID || '') ? env.AI_CODE_METRIKA_ID : '',
  };
  return (req, res) => {
    if (!settings.indexable) res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    void handle(req, res, database, settings).catch(() => {
      if (!res.headersSent) send(res, 503, 'text/plain', 'Service unavailable');
      else res.destroy();
    });
  };
}

async function handle(req, res, database, { studioHome, indexable, studioIndexing, counter }) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'text/plain', 'Method not allowed');
  const url = new URL(req.url, 'http://localhost');
  const scoped = studioIndexing && isStudioHost(req);
  const pages = indexable
    ? ['/', ...(studioHome ? ['/portfolio'] : []), ...publicPages, '/ai-code-matrix', '/tochki/']
    : [...(studioHome ? ['/'] : []), ...publicPages];
  if (scoped && (pages.includes(url.pathname) || ['/robots.txt', '/sitemap.xml'].includes(url.pathname))) {
    res.removeHeader('X-Robots-Tag');
  }
  if (url.pathname === '/healthz') {
    return send(res, 200, 'text/plain', 'OK');
  }
  if (url.pathname === '/robots.txt') {
    return send(res, 200, 'text/plain', indexable
      ? 'User-agent: *\nAllow: /\nSitemap: https://talyutin.ru/sitemap.xml\n'
      : scoped ? productionRobots(pages) : 'User-agent: *\nDisallow: /\n');
  }
  if (url.pathname === '/sitemap.xml') return send(res, 200, 'application/xml', sitemap(pages));

  // Never take a redirect destination from the query. Leave the fragment to the browser.
  const home = url.pathname === '/' || url.pathname === '/index.html';
  if ((home && url.searchParams.has('work')) || url.pathname === '/portfolio/') {
    return send(res, 302, 'text/plain', 'Found', { Location: '/portfolio' + url.search });
  }
  if (url.pathname === '/index.html') return send(res, 302, 'text/plain', 'Found', { Location: '/' + url.search });
  const studioCounter = studioHome && Number(counter) > 0 ? counter : '';
  const alias = url.pathname.match(/^\/(marketplace|direct)\/(?:index\.html)?$/);
  if (alias) return send(res, 308, 'text/plain', 'Moved', { Location: '/' + alias[1] + url.search });
  if ((home && studioHome) || url.pathname === '/marketplace' || url.pathname === '/direct') {
    return sendLanding(req, res, 'text/html', renderStudio(studioCounter, home ? 'home' : url.pathname.slice(1)), {
      'Content-Security-Policy': studioCsp(studioCounter),
      'Referrer-Policy': 'no-referrer',
    });
  }
  if (home || url.pathname === '/portfolio') {
    return send(res, 200, 'text/html', await renderIndex(url, database, studioHome), { 'Content-Security-Policy': portfolioCsp });
  }
  if (studioCounter && (url.pathname === '/studio/counter.html' || url.pathname === '/studio/counter.js')) {
    return sendLanding(req, res, mime[extname(url.pathname)], readFileSync(join(root, url.pathname)), {
      'Content-Security-Policy': counterCsp(studioCounter),
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow',
    });
  }
  if (studioFiles.has(url.pathname)) {
    return sendLanding(req, res, mime[extname(url.pathname)], readFileSync(join(root, url.pathname)));
  }
  if (url.pathname === '/cat-modeler/' || url.pathname === '/cat-modeler/index.html') {
    return send(res, 308, 'text/plain', 'Moved', { Location: '/cat-modeler' });
  }
  if (url.pathname === '/cat-modeler' || modelerFiles.has(url.pathname)) {
    const path = url.pathname === '/cat-modeler' ? '/cat-modeler/index.html' : url.pathname;
    return sendLanding(req, res, mime[extname(path)], readFileSync(join(root, path)), {
      'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; " +
        "img-src 'self' data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      'Referrer-Policy': 'no-referrer',
    });
  }
  if (url.pathname === '/ai-code/' || url.pathname === '/ai-code/index.html') return send(res, 308, 'text/plain', 'Moved', { Location: '/ai-code' });
  if (url.pathname === '/ai-code-matrix/' || url.pathname === '/ai-code-matrix/index.html') return send(res, 308, 'text/plain', 'Moved', { Location: '/ai-code-matrix' });
  if (aiCodeFiles.has(url.pathname) || matrixFiles.has(url.pathname)) {
    const isMatrix = url.pathname === '/ai-code-matrix';
    const path = url.pathname;
    try {
      if (url.pathname === '/ai-code' || isMatrix) {
        const html = renderAiCode(isMatrix, counter);
        return sendLanding(req, res, 'text/html', html, {
          ...(counter ? { 'Content-Security-Policy': portfolioCsp } : {}),
        });
      }
      if (path === '/ai-code-matrix/cat.svg') return sendLanding(req, res, mime['.svg'], matrixPortrait);
      return sendLanding(req, res, mime[extname(path)], readFileSync(resolve(root, '.' + path)));
    }
    catch { return send(res, 404, 'text/plain', 'Not found'); }
  }
  if (url.pathname === '/Yaroslavl' || url.pathname === '/Yaroslavl/' || url.pathname === '/Yaroslavl/index.html') {
    return send(res, 308, 'text/plain', 'Moved', { Location: '/yaroslavl' + url.search });
  }
  for (const city of atlasCities) {
    if (url.pathname === '/' + city || url.pathname.startsWith('/' + city + '/')) {
      return sendAtlas(req, res, city, url);
    }
  }
  if (url.pathname === '/php2shell/' || url.pathname === '/php2shell/index.html') return send(res, 308, 'text/plain', 'Moved', { Location: '/php2shell' });
  if (php2shellFiles.has(url.pathname)) {
    const path = url.pathname === '/php2shell' ? '/php2shell/index.html' : url.pathname;
    try {
      const file = readFileSync(resolve(root, '.' + path));
      return sendLanding(req, res, mime[extname(path)], url.pathname === '/php2shell'
        ? file.toString().replace('{{PORTRAIT}}', () => portrait) : file);
    }
    catch { return send(res, 404, 'text/plain', 'Not found'); }
  }
  if (url.pathname === '/simworld/' || url.pathname === '/simworld/index.html') {
    return send(res, 308, 'text/plain', 'Moved', { Location: '/simworld' + url.search });
  }
  if (url.pathname === '/simworld/film.mp4') return sendFilm(req, res);
  if (simworldFiles.has(url.pathname)) {
    const path = url.pathname === '/simworld' ? '/simworld/index.html' : url.pathname;
    return sendLanding(req, res, mime[extname(path)], readFileSync(join(root, path)), {
      'Content-Security-Policy': simworldCsp,
      'Referrer-Policy': 'no-referrer',
    });
  }
  if (url.pathname === '/tochki') return send(res, 308, 'text/plain', 'Moved', { Location: '/tochki/' });
  if (tochkiFiles.has(url.pathname)) {
    const path = url.pathname === '/tochki/' ? '/tochki/index.html' : url.pathname;
    try { return send(res, 200, mime[extname(path)], readTochkiFile(path)); }
    catch { return send(res, 404, 'text/plain', 'Not found'); }
  }
  if (url.pathname === '/readyz') {
    await getWorks(database);
    return send(res, 200, 'text/plain', 'OK');
  }
  if (url.pathname === '/api/works') return send(res, 200, 'application/json', JSON.stringify(await getWorks(database)));
  if (url.pathname.startsWith('/api/works/')) {
    let slug;
    try { slug = decodeURIComponent(url.pathname.slice('/api/works/'.length)); }
    catch { return send(res, 404, 'application/json', '{"error":"Not found"}'); }
    const work = await getWork(database, slug);
    return work ? send(res, 200, 'application/json', JSON.stringify(work)) : send(res, 404, 'application/json', '{"error":"Not found"}');
  }
  if (staticFiles.has(url.pathname) || url.pathname.startsWith('/assets/')) {
    if (plannerFiles.has(url.pathname) && !(await getWorks(database)).some(work => work.slug === 'ycs')) {
      return send(res, 404, 'text/plain', 'Not found');
    }
    if (url.pathname.startsWith('/assets/')) {
      const works = await getWorks(database);
      if (!works.some(work => work.poster === url.pathname || work.tools?.some(tool => tool.poster === url.pathname))) {
        return send(res, 404, 'text/plain', 'Not found');
      }
    }
    const safe = resolve(root, '.' + url.pathname);
    const within = relative(root, safe);
    if (within.startsWith('..') || isAbsolute(within)) return send(res, 404, 'text/plain', 'Not found');
    try { return send(res, 200, mime[extname(safe)] || 'application/octet-stream', readFileSync(safe)); }
    catch { return send(res, 404, 'text/plain', 'Not found'); }
  }
  return send(res, 404, 'text/plain', 'Not found');
}

export async function openConfiguredPortfolio(env = process.env) {
  if (env.PORTFOLIO_API_URL) return openRemotePortfolio(env.PORTFOLIO_API_URL, { allowLoopback: env.NODE_ENV !== 'production' });
  if (env.REQUIRE_PORTFOLIO_API_URL === '1') throw new Error('PORTFOLIO_API_URL is required for this deployment');
  return env.DATABASE_URL
    ? await openPostgres(env.DATABASE_URL, seedWorks, { phone: env.PUBLIC_PHONE, email: env.PUBLIC_EMAIL })
    : env.REQUIRE_DATABASE_URL === '1'
      ? (() => { throw new Error('DATABASE_URL is required for this deployment'); })()
      : openDatabase(env.PORTFOLIO_DB || resolve(import.meta.dirname, 'data', 'portfolio.sqlite'));
}

async function start() {
  const database = await openConfiguredPortfolio();
  const port = Number(process.env.PORT || 4173);
  createServer(createHandler(database)).listen(port, '0.0.0.0', () => process.stdout.write(`Portfolio listening on port ${port}\n`));
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
  start().catch(() => { process.stderr.write('Portfolio startup failed: check database configuration\n'); process.exitCode = 1; });
}

