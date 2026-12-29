import assert from 'node:assert/strict';
import { readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { dirname, relative, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { HtmlValidate } from 'html-validate';
import { marked } from 'marked';
import { shelfOrder } from '../public/studio/shelves.js';
import { renderStudio, servicePaths } from '../studio.mjs';
import {
  cleaning,
  departures,
  draftText,
  launchPrice,
  limits,
  briefs,
  marketplaceIntents,
  updatePrice,
  shopEmail,
  rental,
  shelves,
  supportPrice,
  telegram,
  telegramUrlLimit,
  validateBrief,
} from '../public/studio/model.js';

const root = resolve(import.meta.dirname, '..');
const reference = resolve(root, 'docs/studio-contract.md');

function contract() {
  const demos = [
    shelfOrder().summary,
    shelfOrder('S60-O-F-B-2', 'city', 730).summary,
    cleaning(true).summary,
    cleaning(false).summary,
    ...departures.map(rental),
    shelves('oak'),
    shelves('ash'),
  ];
  const examples = {
    marketplace: 'Дубовые полки с доставкой по Ярославлю',
    direct: 'Уборка квартир после ремонта',
    'ai-code': 'Клиент продлил подписку, доступ не открылся',
    php2shell: 'магазин.рф',
    support: 'Сайт мастерской. После обновления перестали приходить заявки.',
  };
  return [
    '# Условия и расчёты ИИ-КОТа',
    '',
    'Справочник создаёт `npm run docs` из [модели](../public/studio/model.js) и [каталога полок](../public/studio/shelves.js). Правки вносите в исходник.',
    '',
    '| Параметр | Значение |',
    '| --- | --- |',
    `| Один товар или одна услуга | ${launchPrice} разово |`,
    '| Доработка сервиса с ИИ | Цена по задаче |',
    `| Обновление PHP для магазина | ${updatePrice} |`,
    `| Сопровождение сайта | ${supportPrice} |`,
    '| Сопровождение после запуска товара | По согласованию со второго месяца |',
    '| Что входит в сопровождение | Техподдержка, хостинг, домен, SEO и GEO, ежемесячный отчёт |',
    `| Получатель | ${telegram} |`,
    `| Почта по вопросам 1С-Битрикс | ${shopEmail} |`,
    `| Первый ответ для товаров, объявлений, сервиса с ИИ и сопровождения | ${limits.answer} символов |`,
    '| Первый ответ для 1С-Битрикс | Только домен, включая кириллицу |',
    `| Каждое уточнение | ${limits.detail} символов. Три для товаров, пять для остальных услуг |`,
    `| Предел длины полного URL после кодирования | ${telegramUrlLimit} символов |`,
    '',
    '## Варианты демонстраций',
    '',
    ...demos.map((item) => '- ' + item.replaceAll('\n', '<br>\n  ')),
    '',
    '## Первое сообщение по каждой услуге',
    '',
    ...Object.entries(examples).flatMap(([service, answer]) => [
      `### /${service} · ${briefs[service].title}`,
      '',
      '```text',
      draftText({ service, answer }),
      '```',
      '',
    ]),
    `### /marketplace · ${marketplaceIntents.launch.title}`,
    '',
    '```text',
    draftText({ service: 'marketplace', intent: 'launch', answer: examples.marketplace }),
    '```',
    '',
  ].join('\n');
}

async function checkPage() {
  const validator = new HtmlValidate({ extends: ['html-validate:recommended'] });
  const counter = await readFile(resolve(root, 'public/studio/counter.html'), 'utf8');
  const yaroslavl = await readFile(resolve(root, 'public/yaroslavl/index.html'), 'utf8');
  for (const page of [
    ...['home', ...servicePaths.map((path) => path.slice(1))].flatMap((kind) =>
      ['', '12345'].map((id) => renderStudio(id, kind))
    ),
    counter,
    await readFile(resolve(root, 'public/research/sumrak/index.html'), 'utf8'),
    yaroslavl,
    await readFile(resolve(root, 'public/yaroslavl/updates.html'), 'utf8'),
    await readFile(resolve(root, 'public/yaroslavl/orders.html'), 'utf8'),
    await readFile(resolve(root, 'public/yaroslavl-walk/index.html'), 'utf8'),
  ]) {
    const report = await validator.validateString(page);
    for (const result of report.results) {
      for (const { line, column, message } of result.messages) console.error(line, column, message);
    }
    assert.ok(report.valid, 'Invalid HTML');
  }
}

function headingIds(tokens) {
  return new Set(
    tokens
      .filter((token) => token.type === 'heading')
      .map((heading) =>
        heading.text
          .toLowerCase()
          .replace(/[^\p{L}\p{N}_ -]/gu, '')
          .replaceAll(' ', '-')
      )
  );
}

async function checkDocumentation() {
  const docs = (await readdir(resolve(root, 'docs'), { recursive: true }))
    .filter((path) => path.endsWith('.md'))
    .map((path) => resolve(root, 'docs', path));
  const links = [];
  const headings = new Map();
  let examples = 0;
  for (const file of [resolve(root, '../README.md'), resolve(root, 'README.md'), ...docs]) {
    const tokens = marked.lexer(await readFile(file, 'utf8'));
    headings.set(file, headingIds(tokens));
    const titles = tokens.filter((token) => token.type === 'heading' && token.depth === 1);
    assert.equal(titles.length, 1, file);
    marked.walkTokens(tokens, (token) => {
      if (token.type === 'link' || token.type === 'image') {
        if (/^(https?:|mailto:)/.test(token.href)) return;
        assert.ok(token.href && !token.href.startsWith('/'), file);
        const [path, fragment] = decodeURIComponent(token.href).split('#');
        const target = path ? resolve(dirname(file), path) : file;
        assert.ok(!relative(resolve(root, '..'), target).startsWith('..'), token.href);
        links.push({ target, fragment, file });
      }
      if (token.type !== 'code') return;
      if (token.lang === 'bash') {
        const check = spawnSync('bash', ['-n'], { input: token.text, encoding: 'utf8' });
        assert.equal(check.status, 0, file + ' ' + check.stderr);
      }
      // Execute only data examples via the public model, never arbitrary Markdown as JS or shell.
      if (token.lang === 'json' && file === resolve(root, 'docs/studio.md')) {
        const { answers, expected } = JSON.parse(token.text);
        assert.deepEqual(validateBrief(answers), {});
        assert.equal(draftText(answers), expected, file);
        examples++;
      }
    });
  }
  assert.ok(examples > 0, 'Missing executable brief example');
  for (const { target, fragment, file } of links) {
    await stat(target);
    if (!fragment) continue;
    if (!headings.has(target)) headings.set(target, headingIds(marked.lexer(await readFile(target, 'utf8'))));
    assert.ok(headings.get(target).has(fragment), file + ': unknown #' + fragment);
  }
  console.log(
    `Verified studio HTML, ${docs.length + 2} documents, ${links.length} local links and ${examples} brief example(s).`
  );
}

if (process.argv.includes('--write')) {
  await writeFile(reference, contract());
} else {
  assert.equal(await readFile(reference, 'utf8'), contract(), 'Regenerate the reference with npm run docs');
  await checkPage();
  await checkDocumentation();
}
