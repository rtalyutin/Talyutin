import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Import only the reviewed, self-contained publication. Do not copy the film project or run its code.
const [input, expected] = process.argv.slice(2);
assert.ok(input && expected, 'Usage: node scripts/studio-pereslavl.mjs Pereslavl_Atlas.html SHA256');
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const original = await readFile(input);
assert.equal(sha256(original), expected, 'Unexpected atlas release');
const files = new Map();
function add(name, bytes) {
  assert.ok(!files.has(name), 'Duplicate atlas file ' + name);
  files.set(name, bytes);
}

let html = original.toString('utf8');
const entries = JSON.parse(html.match(/<script id="data" type="application\/json">(.*?)<\/script>/s)[1]);
const names = ['profiles', 'visibility', ...entries.map(({ year }) => 'shot-' + year)];
const payload =
  /<script id="(profiles|visibility|shot-\d{4})" type="application\/octet-stream">([A-Za-z0-9+/=]+)<\/script>\n/g;
html = html.replace(payload, (_, id, text) => {
  assert.equal(id, names.shift(), 'Unexpected payload order');
  add(id.startsWith('shot-') ? id.slice(5) + '.webp' : id + '.bin', Buffer.from(text, 'base64'));
  return '';
});
assert.deepEqual(names, []);

// The website supplies a strict CSP in HTTP headers. Keep all executable code and CSS external.
const [style, css] = html.match(/<style>(.*?)<\/style>/s);
add('atlas.css', css);
const [script, code] = html.match(/<script>(.*?)<\/script>/s);
const webCode = code
  .replace(/\/\*\* @param \{string\} id \*\/\nfunction embedded\(id\) \{.*?\n\}\n\n/s, '')
  .replace(
    /function objectUrl\(year\) \{.*?\n\}/s,
    'function objectUrl(year) {\n\treturn new URL("/pereslavl/" + year + ".webp", location.origin).href;\n}'
  )
  .replace(
    /\t+(?:if \((?:old|next)\) )?URL\.revokeObjectURL\((?:next|old)\);\n|\t+const old = p\.url;\n/g,
    ''
  )
  .replace(/\t+(?:let )?next = "";\n/g, '')
  .replace('next = objectUrl(year);', 'const next = objectUrl(year);')
  // Slow or failed requests are possible with individual WebPs. A stale failure
  // must not roll the slider back while a more recent selection is pending.
  .replace(
    'await photo.decode();',
    [
      'try {',
      '\t\t\t\tawait photo.decode();',
      '\t\t\t} catch (error) {',
      '\t\t\t\tif (reading !== p.desired) continue;',
      '\t\t\t\tthrow error;',
      '\t\t\t}',
    ].join('\n')
  )
  .replace(
    'p.shown = reading;',
    'p.shown = reading;\n\t\t\tif (plates.left.shown >= 0 && plates.right.shown >= 0) errorLabel.hidden = true;'
  )
  .replace('for (const _date of entries)', 'for (let frame = 0; frame < entries.length; frame++)')
  .replace(
    'const input = new Blob([embedded(id)]).stream();',
    'const response = await fetch("/pereslavl/" + id + ".bin");\n\tif (!response.ok || !response.body) throw new Error("Missing " + id);\n\tconst input = response.body;'
  )
  .replace('Откройте полный файл в современном браузере.', 'Обновите страницу в современном браузере.');
assert.doesNotMatch(webCode, /embedded\(|ObjectURL|полный файл/);
assert.match(webCode, /response\.body/);
add('atlas.js', webCode);
const description =
  'Сравните Переславль-Залесский в разные годы с 1132 по 2026. Выберите здание, дерево или судно на снимке, чтобы узнать его историю.';
html = html
  .replace(
    / {2}<meta http-equiv="Content-Security-Policy" [^\n]+/,
    [
      '  <link rel="canonical" href="https://talyutin.ru/pereslavl">',
      '  <link rel="preload" as="image" href="/pereslavl/1132.webp">',
      '  <link rel="preload" as="image" href="/pereslavl/2026.webp">',
      '  <link rel="icon" href="/favicon.svg" type="image/svg+xml">',
      '  <meta name="description" content="' + description + '">',
      '  <meta property="og:title" content="Переславль-Залесский · Атлас 1132–2026">',
      '  <meta property="og:description" content="' + description + '">',
      '  <meta property="og:url" content="https://talyutin.ru/pereslavl">',
      '  <meta property="og:type" content="website">',
      '  <meta property="og:image" content="https://talyutin.ru/pereslavl/2026.webp">',
    ].join('\n')
  )
  .replace(style, '<link rel="stylesheet" href="/pereslavl/atlas.css">')
  .replace(script, '<script src="/pereslavl/atlas.js"></script>')
  .replace(
    /<noscript>.*?<\/noscript>/,
    '<noscript><p class="wrap">Чтобы открыть атлас, включите JavaScript в браузере.</p></noscript>'
  )
  .replace(
    'Повторно откройте полный файл в современном браузере.',
    'Проверьте соединение и обновите страницу.'
  )
  .replace(' Атлас открывается без сети. Ссылки на источники требуют интернета.', '')
  .replace(/[ \t]+$/gm, '');
assert.doesNotMatch(html, /<style>|<script>|http-equiv|application\/octet-stream|полный файл|без сети/);
add('index.html', html);
const target = join(import.meta.dirname, '../public/pereslavl');
const manifest = { source: expected, files: {} };
await mkdir(target, { recursive: true });
for (const [name, bytes] of files) {
  await writeFile(join(target, name), bytes);
  manifest.files[name] = sha256(bytes);
}
await writeFile(join(target, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
