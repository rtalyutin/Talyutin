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
import { catalogue, rooms } from './public/studio/shelves.js';
import { renderStudio, servicePaths } from './studio.mjs';

const matrixPortrait = catPoster();

const root = resolve(import.meta.dirname, 'public');
const mime = { '.pdf': 'application/pdf', '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.txt': 'text/plain', '.vtt': 'text/vtt', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.json': 'application/json' };
const staticFiles = new Set([
  '/research/Lora-OFL.txt',
  '/research/Lora_400Regular.ttf',
  '/research/Lora_700Bold.ttf',
  '/research/Manrope-OFL.txt',
  '/research/Manrope_400Regular.ttf',
  '/research/Manrope_700Bold.ttf',
  '/research/arena01.zip',
  '/research/arena02.zip',
  '/research/arena06.zip',
  '/research/kapitsa.html',
  '/research/mechanics.css',
  '/research/mechanics.html',
  '/research/mechanics.js',
  '/research/mechanics.pdf',
  '/research/mechanics.zip',
  '/research/plot-style.js',
  '/research/review.css',
  '/research/review.html',
  '/research/review.js',
  '/research/review.md',
  '/research/review.pdf',
  '/research/starter06.zip',
  '/research/valley3-worker.js',
  '/research/valley3.css',
  '/research/valley3.html',
  '/research/valley3.js',
  '/research/valley3.pdf',
  '/research/valley3.zip',
  '/research/valley4-channels.zip',
  '/research/valley4-families.zip',
  '/research/valley4-months.zip',
  '/research/valley4-societies.zip',
  '/research/valley4-towns.zip',
  '/research/valley4-worker.js',
  '/research/valley4-worlds.zip',
  '/research/valley4.css',
  '/research/valley4.html',
  '/research/valley4.js',
  '/research/valley4.pdf',
  '/research/valley4.zip',
  '/research/arena03.zip',
  '/research/arena04.zip',
  '/research/arena05.zip',
  '/research/compare.css',
  '/research/compare.html',
  '/research/compare.js',
  '/research/engineering.md',
  '/research/makosh.html',
  '/research/makosh.zip',
  '/research/museum.css',
  '/research/museum.html',
  '/research/museum.js',
  '/research/open.css',
  '/research/open.html',
  '/research/perun.html',
  '/research/series.csv',
  '/research/sources.md',
  '/research/starter04.zip',
  '/research/starter05.zip',
  '/research/study.css',
  '/research/valley.css',
  '/research/valley.html',
  '/research/valley.js',
  '/research/valley.md',
  '/research/veles.html',
  '/research/veles.zip',
  '/yandex_0c716af9a9778dd2.html',
  '/favicon.svg', '/app.js', '/registry.js', '/offline-works.js', '/motion.js', '/metrika.js', '/styles.css',
  '/portfolio/mark.svg', '/portfolio/cormorant-italic.woff2', '/portfolio/cormorant-OFL.txt',
  '/portfolio/relief.js', '/portfolio/relief.webp', '/portfolio/marks.svg',
  '/tool.html', '/tool.js', '/tool.css',
]);
const sumrakPath = '/research/sumrak/';
const sumrakFiles = new Set([
  'app.js', 'model.js', 'session.js', 'journey.js', 'dial.js', 'clocks.js', 'style.css', 'mark.svg', 'twilight.svg', 'city.svg',
  'content.js', 'catalog-view.js', 'catalog.json', 'catalog.css', 'lab.js', 'lab.css',
].map(file => sumrakPath + file));
const simworldFiles = new Set([
  '/simworld', '/simworld/app.js', '/simworld/styles.css', '/simworld/icon.svg', '/simworld/cover.jpg', '/simworld/film.ru.vtt',
  '/simworld/fonts/lora-cyrillic.woff2', '/simworld/fonts/lora-latin.woff2', '/simworld/fonts/lora-OFL.txt',
  '/simworld/fonts/manrope-cyrillic.woff2', '/simworld/fonts/manrope-latin.woff2', '/simworld/fonts/manrope-OFL.txt',
]);
const simworldCsp = "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; " +
  "img-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const aiCodeFiles = new Set(['/ai-code/service.css', '/ai-code/cat-static.svg', '/ai-code/rain.svg', '/ai-code/social-preview.png', '/ai-code/styles.css', '/ai-code/boot.js', '/ai-code/main.js', '/ai-code/cases.js', '/ai-code/events.js', '/ai-code/founders.js', '/ai-code/ilya.jpg', '/ai-code/roman.jpg', '/ai-code/motion/studio.js', '/ai-code/fonts/onest-latin-cyrillic.woff2', '/ai-code/fonts/OFL.txt', '/ai-code/motion/config.js', '/ai-code/motion/cat-model.js', '/ai-code/motion/cat-volume.js', '/ai-code/motion/cat-gaze.js', '/ai-code/motion/glyph-renderer.js', '/ai-code/motion/sections.js']);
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
const shelfImages = new Set([
  ...[480, 800, 1200].flatMap(width => ['webp', 'jpg'].map(ext => `/studio/shelves/start-${width}.${ext}`)),
  ...[...Object.keys(rooms), ...Object.keys(catalogue)].map(name => '/studio/shelves/' + name + '.webp'),
]);
const studioFiles = new Set([
  '/studio/shelves.js', '/studio/shelves/viewer.js', '/studio/shelves/mesh.js', '/studio/shelves/renderer.js',
  '/studio/shelves/shaders.js', '/studio/shelves/model.js', '/studio/shelves/props.js', '/studio/shelves/rooms.js',
  '/studio/services.css', '/studio/portrait.css', '/studio/carousel.js', '/studio/market.css', '/studio/market.js',
  '/studio/home-preview.png', '/studio/marketplace-preview.png', '/studio/ai-code-preview.png', '/studio/php2shell-preview.png', '/studio/support-preview.png',
  '/studio/landing.css', '/php2shell/styles.css', '/php2shell/app.js',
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
function renderMatrix(counter) {
  const variant = 'ai-code-matrix';
  const fragment = file => readFileSync(join(root, variant, file + '.html'), 'utf8');
  const fragments = {
    AI_CODE_NAV: fragment('nav'),
    AI_CODE_OFFER: fragment('offer'),
    AI_CODE_SECTIONS: fragment('sections'),
  };
  const page = readFileSync(join(root, 'ai-code/index.html'), 'utf8')
    .replace(/{{(AI_CODE_(?:NAV|OFFER|SECTIONS))}}/g, (_, key) => fragments[key]);
  const content = {
    AI_CODE_SKIP: 'diagnosis',
    AI_CODE_FOOTER_LINKS: fragment('footer-links'),
    AI_CODE_VARIANT: variant,
    AI_CODE_SUFFIX: ' · Matrix',
    AI_CODE_COLOR: '#080e0c',
    AI_CODE_ICON: '/ai-code-matrix/mark.svg',
    AI_CODE_EXTRA_HEAD: [
      '<link rel="stylesheet" href="/ai-code-matrix/styles.css">',
      '<script defer src="/ai-code-matrix/theme.js"></script>',
      '<script type="module" src="/ai-code-matrix/interface.js"></script>',
    ].join('\n') + '\n',
    AI_CODE_METRIKA_ID: counter,
    AI_CODE_PORTRAIT: 'src="/ai-code-matrix/cat.svg" width="480" height="410"',
    AI_CODE_CASES: renderCases(true),
    AI_CODE_FOUNDERS: readFileSync(join(root, 'ai-code/founders.html'), 'utf8')
      .replace('{{AI_CODE_TEAM_LABEL}}', 'КОМАНДА')
      .replace(
        '{{AI_CODE_ROMAN_TASK}}',
        'Помогает описать задачу и согласовать результат. Занимается SEO и GEO.'
      ),
    AI_CODE_ALTERNATE: '<a href="/ai-code">Обычная версия ↗</a>',
  };
  return page.replace(/{{(AI_CODE_[A-Z_]+)}}/g, (_, key) => content[key]);
}

// Decorate only public HTML before compression. Keep each project's resource restrictions.
function sendProject(req, res, webvisor, type, body, headers) {
  if (!webvisor || type !== 'text/html') return sendLanding(req, res, type, body, headers);
  const html = body.toString()
    .replace('</head>', '<script src="/metrika.js" data-pageview-only defer></script></head>')
    .replace(/<body[^>]*>/, '$&<noscript><div hidden><img src="https://mc.yandex.ru/watch/113739633" alt=""></div></noscript>');
  const directives = new Map(headers['Content-Security-Policy'].split('; ').map(rule => {
    const [name, ...values] = rule.split(' ');
    return [name, values];
  }));
  function allow(name, origins) {
    const current = directives.get(name) || directives.get('default-src');
    directives.set(name, [...current.filter(value => value !== "'none'"), origins]);
  }
  allow('script-src', metrikaHttps + ' https://yastatic.net');
  allow('connect-src', metrikaHttps + ' ' + metrikaWss);
  allow('img-src', metrikaHttps);
  allow('frame-src', 'blob: ' + metrikaHttps);
  // Preserve the original worker policy even where it falls back to script-src.
  directives.set('worker-src', ["'self'"]);
  const policy = Array.from(directives, ([key, values]) => [key, ...values].join(' ')).join('; ');
  return sendLanding(req, res, type, html, { ...headers, 'Content-Security-Policy': policy });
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

// The atlases and the walk have independent asset allowlists and ETags.
// Load each manifest lazily so other routes work even if one release is missing.
const atlasRoutes = ['pereslavl', 'yaroslavl', 'yaroslavl-walk'];
const atlasDocuments = new Map([
  ['/yaroslavl/updates', 'updates.html'],
  ['/yaroslavl/orders', 'orders.html'],
]);
const atlasReleases = new Map();
function atlasPolicy(localFonts) {
  return `default-src 'none'; script-src 'self'; style-src 'self'; font-src ${localFonts ? "'self'" : 'data:'}; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-ancestors 'none'`;
}
async function sendAtlas(req, res, city, url, webvisor) {
  const prefix = '/' + city;
  const directory = join(root, city);
  if (!atlasReleases.has(city)) {
    atlasReleases.set(city, JSON.parse(readFileSync(join(directory, 'manifest.json'), 'utf8')).files);
  }
  const atlasFiles = atlasReleases.get(city);
  const document = atlasDocuments.get(url.pathname);
  const name = document ?? (url.pathname === prefix ? 'index.html' : url.pathname.slice(prefix.length + 1));
  if (!Object.hasOwn(atlasFiles, name)) return send(res, 404, 'text/plain', 'Not found');
  const type = name.endsWith('.bin') || name.endsWith('.gz') ? 'application/gzip' : mime[extname(name)];
  const walk = city === 'yaroslavl-walk';
  const versioned = (city === 'yaroslavl' || walk || city === 'yaroslavl-check') && type !== 'text/html' && url.searchParams.has('v');
  // An older open tab must never pick a new building from yesterday's pixel indices.
  if (versioned && url.searchParams.get('v') !== atlasFiles[name].slice(0, 16)) {
    return send(res, 410, 'text/plain', 'Atlas updated. Reload the page.', { 'Cache-Control': 'no-store' });
  }
  if (webvisor && type === 'text/html') {
    // The manifest hash identifies the original file, not the HTML with analytics.
    return sendProject(req, res, true, type, await readFile(join(directory, name)), {
      'Content-Security-Policy': atlasPolicy(walk || Boolean(document)),
      'Referrer-Policy': 'no-referrer',
    });
  }
  const etag = 'W/"' + atlasFiles[name] + '"';
  const headers = {
    'Content-Security-Policy': atlasPolicy(walk || Boolean(document)),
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
    `script-src 'self'; style-src 'self'; frame-src ${frames}`;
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

const publicPages = [...servicePaths, ...atlasRoutes.map(city => '/' + city), ...atlasDocuments.keys(), '/simworld', '/cat-modeler'];
const publicAssets = ['/studio/', '/ai-code/', '/ai-code-matrix/', '/php2shell/', '/simworld/', '/cat-modeler/',
  ...atlasRoutes.map(city => '/' + city + '/')];

// Redirect only known document aliases. Asset paths remain case-sensitive.
const pageAliases = new Map([['/index.html', '/'], ['/yaroslavl-check/', '/yaroslavl-check'], ['/yaroslavl-check/index.html', '/yaroslavl-check']]);
for (const path of atlasDocuments.keys()) pageAliases.set(path + '.html', path);
for (const path of publicPages) {
  pageAliases.set(path + '/', path);
  pageAliases.set(path + '/index.html', path);
}

function productionRobots(paths) {
  const documents = new Set(paths);
  for (const [alias, target] of pageAliases) {
    if (documents.has(target)) documents.add(alias);
  }
  for (const suffix of ['', '/', '/index.html']) documents.add('/Yaroslavl' + suffix);
  return ['User-agent: *', 'Disallow: /',
    ...Array.from(documents).flatMap(path => ['Allow: ' + path + '$', 'Allow: ' + path + '?']),
    'Disallow: /?work=', 'Disallow: /?*&work=', 'Disallow: /index.html?work=', 'Disallow: /index.html?*&work=',
    ...publicAssets.map(path => 'Allow: ' + path), 'Disallow: /studio/counter.',
    'Allow: /favicon.svg$', 'Allow: /sitemap.xml$', 'Sitemap: https://talyutin.ru/sitemap.xml', ''].join('\n');
}

function sitemap(paths) {
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map(path => `  <url><loc>https://talyutin.ru${path}</loc></url>`), '</urlset>', ''].join('\n');
}

// Never construct a redirect origin from a request header.
function studioHost(req) {
  const host = req.headers.host;
  const forwarded = req.headers['x-forwarded-host']?.split(',')[0].trim();
  for (const value of [host, forwarded]) {
    if (/^talyutin\.ru(?::\d+)?$/i.test(value)) return 'canonical';
    if (/^www\.talyutin\.ru(?::\d+)?$/i.test(value)) return 'www';
  }
  return 'other';
}

export function createHandler(database, env = process.env) {
  const settings = {
    webvisor: env.SITE_WEBVISOR === '1',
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

async function handle(req, res, database, { studioHome, indexable, studioIndexing, counter, webvisor }) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'text/plain', 'Method not allowed');
  const url = new URL(req.url, 'http://localhost');
  const host = studioHost(req);
  const scoped = studioIndexing && host === 'canonical';
  const pages = indexable
    ? ['/', ...(studioHome ? ['/portfolio'] : []), ...publicPages, '/ai-code-matrix', '/tochki/']
    : [...(studioHome ? ['/'] : []), ...publicPages];
  const lower = url.pathname.toLowerCase();
  const target = pageAliases.get(lower) ?? (publicPages.includes(lower) ? lower : url.pathname);
  const legacyWork = target === '/' && url.searchParams.has('work');
  const mirror = studioIndexing && host === 'www';
  if ((scoped || mirror) && !legacyWork && (pages.includes(target) || ['/robots.txt', '/sitemap.xml'].includes(target))) {
    res.removeHeader('X-Robots-Tag');
  }
  const prefix = mirror ? 'https://talyutin.ru' : '';
  if (legacyWork || url.pathname === '/portfolio/') {
    return send(res, 302, 'text/plain', 'Found', { Location: prefix + '/portfolio' + url.search });
  }
  if (mirror || target !== url.pathname) {
    return send(res, 308, 'text/plain', 'Moved', { Location: prefix + target + url.search });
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

  const home = url.pathname === '/';
  const studioCounter = !webvisor && studioHome && Number(counter) > 0 ? counter : '';
  if ((home && studioHome) || servicePaths.includes(url.pathname)) {
    return sendProject(req, res, webvisor, 'text/html', renderStudio(studioCounter, home ? 'home' : url.pathname.slice(1)), {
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
  if (shelfImages.has(url.pathname)) {
    const image = await readFile(join(root, url.pathname)).catch(() => null);
    if (!image) return send(res, 404, 'text/plain', 'Not found');
    return send(res, 200, mime[extname(url.pathname)], image, { 'Cache-Control': 'public, max-age=3600' });
  }
  if (studioFiles.has(url.pathname)) {
    return sendLanding(req, res, mime[extname(url.pathname)], readFileSync(join(root, url.pathname)));
  }
  if (url.pathname === '/cat-modeler' || modelerFiles.has(url.pathname)) {
    const path = url.pathname === '/cat-modeler' ? '/cat-modeler/index.html' : url.pathname;
    return sendProject(req, res, webvisor, mime[extname(path)], readFileSync(join(root, path)), {
      'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; " +
        "img-src 'self' data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      'Referrer-Policy': 'no-referrer',
    });
  }
  if (url.pathname === '/ai-code-matrix/' || url.pathname === '/ai-code-matrix/index.html') return send(res, 308, 'text/plain', 'Moved', { Location: '/ai-code-matrix' });
  if (aiCodeFiles.has(url.pathname) || matrixFiles.has(url.pathname)) {
    const path = url.pathname;
    try {
      if (path === '/ai-code-matrix') {
        const html = renderMatrix(counter);
        return sendLanding(req, res, 'text/html', html, {
          'Content-Security-Policy': portfolioCsp,
        });
      }
      if (path === '/ai-code-matrix/cat.svg') return sendLanding(req, res, mime['.svg'], matrixPortrait);
      return sendLanding(req, res, mime[extname(path)], readFileSync(resolve(root, '.' + path)));
    }
    catch { return send(res, 404, 'text/plain', 'Not found'); }
  }
  if (url.pathname === '/yaroslavl-check' || url.pathname.startsWith('/yaroslavl-check/')) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    return sendAtlas(req, res, 'yaroslavl-check', url, false);
  }
  // Keep the standalone contest document outside the generated 3D asset manifest.
  if (url.pathname === '/yaroslavl/rgo.pdf') {
    const pdf = await readFile(join(root, 'yaroslavl-rgo.pdf'));
    return send(res, 200, mime['.pdf'], pdf, {
      'Content-Type': mime['.pdf'],
      'Content-Length': pdf.length,
      'Content-Disposition': 'inline; filename="rgo.pdf"',
      'Cache-Control': 'public, no-cache',
    });
  }
  for (const city of atlasRoutes) {
    if (url.pathname === '/' + city || url.pathname.startsWith('/' + city + '/')) {
      return sendAtlas(req, res, city, url, webvisor);
    }
  }
  if (url.pathname === sumrakPath.slice(0, -1) || url.pathname === sumrakPath + 'index.html') {
    return send(res, 308, 'text/plain', 'Moved', { Location: sumrakPath + url.search });
  }
  if (url.pathname === sumrakPath || sumrakFiles.has(url.pathname)) {
    const path = url.pathname === sumrakPath ? sumrakPath + 'index.html' : url.pathname;
    return sendLanding(req, res, mime[extname(path)], await readFile(join(root, path)), {
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-ancestors 'none'",
    });
  }
  if (url.pathname === '/simworld/film.mp4') return sendFilm(req, res);
  if (simworldFiles.has(url.pathname)) {
    const path = url.pathname === '/simworld' ? '/simworld/index.html' : url.pathname;
    return sendProject(req, res, webvisor, mime[extname(path)], readFileSync(join(root, path)), {
      'Content-Security-Policy': simworldCsp,
      'Referrer-Policy': 'no-referrer',
    });
  }
  if (url.pathname === '/tochki') return send(res, 308, 'text/plain', 'Moved', { Location: '/tochki/' });
  if (tochkiFiles.has(url.pathname)) {
    const path = url.pathname === '/tochki/' ? '/tochki/index.html' : url.pathname;
    try { return send(res, 200, mime[extname(path)], readTochkiFile(path),
      path === '/tochki/index.html' ? { 'Content-Security-Policy': portfolioCsp } : {}); }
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
    try { return send(res, 200, mime[extname(safe)] || 'application/octet-stream', readFileSync(safe),
      url.pathname === '/tool.html' ? { 'Content-Security-Policy': portfolioCsp } : {}); }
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

