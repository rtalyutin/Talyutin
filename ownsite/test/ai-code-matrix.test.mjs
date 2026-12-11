import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createHandler } from '../server.mjs';

test('Matrix keeps nine distinct sections while sharing contacts, founders, chapters and assets', async t => {
 const server=createServer(createHandler({publicWorks(){throw new Error('offline');}}));
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>new Promise(resolve=>server.close(resolve)));
 const origin=`http://127.0.0.1:${server.address().port}`;
 const response=await fetch(origin+'/ai-code-matrix');
 assert.equal(response.status,200);
 assert.doesNotMatch(response.headers.get('content-security-policy'),/unsafe-inline|unsafe-eval/);
 const html=await response.text();
 assert.match(html, /rel="canonical" href="https:\/\/talyutin.ru\/ai-code-matrix"/);
 assert.match(html, /src="\/ai-code-matrix\/main.js"/);
 assert.doesNotMatch(html, /src="\/ai-code\/main.js"/);
 assert.match(html, /id="matrix-theme-toggle" aria-pressed="false"/);
 assert.match(html, /Еремин Илья Алексеевич/);
 assert.equal((html.match(/class="case-card"/g)||[]).length,2);
 assert.match(html, /content="https:\/\/talyutin.ru\/ai-code\/social-preview.png"/);
 for(const asset of ['boot.js','theme.js','main.js','interface.js','request.js','mark.svg','calendar.svg','trophy.svg','particles.js','styles.css','cat.js','hunt.js','cat.svg']) assert.equal((await fetch(origin+'/ai-code-matrix/'+asset)).status,200);
 for(const path of ['/ai-code-matrix/','/ai-code-matrix/index.html']) {
  const redirect=await fetch(origin+path,{redirect:'manual'});assert.equal(redirect.status,308);assert.equal(redirect.headers.get('location'),'/ai-code-matrix');
 }
 for (const person of ['ilya','roman']) {
  const photo=await fetch(origin+'/ai-code/'+person+'.jpg');
  assert.equal(photo.status,200);
  assert.match(photo.headers.get('content-type'),/^image\/jpeg/);
  assert.ok((await photo.arrayBuffer()).byteLength>10000);
  assert.ok(html.includes('/ai-code/'+person+'.jpg'));
 }
 assert.doesNotMatch(html,/Место для фотографии/);
 assert.equal((await fetch(origin+'/ai-code-matrix/missing.js')).status,404);
 assert.equal((await fetch(origin+'/ai-code-matrix',{method:'POST'})).status,405);
 const normal=await (await fetch(origin+'/ai-code')).text();
 assert.doesNotMatch(normal,/matrix-controls|ai-code-matrix/);
 assert.match(normal,/src="\/ai-code\/main.js"/);
 const team=html.match(/<section id="team"[\s\S]*?<\/section>/)[0];
 assert.match(team,/За ИИКотом —<br>Илья и Роман/);
 assert.doesNotMatch(team,/class="number"|Опыт основателей|<details/);
 assert.equal((team.match(/aria-expanded="true"/g)||[]).length,2);
 assert.match(team,/Senior-разработчик · 15 лет в ИТ/);
 assert.match(team,/Продакт-менеджер · 20 лет в ИТ/);
 assert.match(team,/Отвечает за изменения в коде и их проверку\./);
 assert.match(team,/Помогает описать задачу и согласовать результат\./);
 assert.match(team,/стартапы, финтех, крупные компании, легалтех, смарт-контракты/);
 assert.match(team,/стартапы, фарма, финтех, спорттех, металлургия, логистика, маркетплейсы, CRM, криптофинтех, мобильные приложения и мессенджеры/);
 assert.doesNotMatch(normal,/Опыт основателей|ai-code-matrix/);
 assert.equal(normal.match(/<section id="team"[\s\S]*?<\/section>/)[0],
   team.replace('>КОМАНДА<','>04 / КОМАНДА<')
     .replace('Помогает описать задачу и согласовать результат.', 'Разбирается в задаче и согласует ожидаемый результат.'));
 assert.equal((await fetch(origin+'/ai-code/founders.js')).status,200);
 const sections = markup => [...markup.matchAll(/<section id="([^"]+)"/g)].map(match => match[1]);
 assert.deepEqual(sections(html), ['intro','dialogue','diagnosis','outcomes','cases','process','team','pricing','faq','request']);
 assert.deepEqual(sections(normal), ['intro','cases','process','team','pricing','request']);
 assert.match(html, /<section id="process"(?:(?!<\/section>)[\s\S])*<section id="team"/);
 assert.doesNotMatch(normal, /diagnosis|Показать результат|Мои ответы|Черновик для Telegram/);
 assert.match(normal, /Доработаем код, который ты собрал с ИИ\./);
 assert.match(normal, /id="request-title" data-glyph>Что хочешь<br>исправить/);
 const matrixCat = 'src="/ai-code-matrix/cat.svg" width="480" height="410"';
 const originalCat = 'src="/ai-code/cat-static.svg" width="640" height="590"';
 assert.ok(html.includes(matrixCat));
 assert.ok(normal.includes(originalCat));

 const fragment = variant => readFile(new URL(`../public/${variant}/nav.html`, import.meta.url), 'utf8');
 const links = await readFile(new URL('../public/ai-code-matrix/footer-links.html', import.meta.url), 'utf8');
 const matrixNav = (await fragment('ai-code-matrix')).replace('{{AI_CODE_FOOTER_LINKS}}', links);
 const normalNav = await fragment('ai-code');
 assert.ok(html.includes(matrixNav) && normal.includes(normalNav));
 for (const id of ['diagnosis','cases','team','process','pricing','faq','request']) assert.ok(matrixNav.includes(`href="#${id}"`));
 assert.match(html, /class="view-cases" href="#cases"/);
 assert.match(html, /href="\/ai-code">Обычная версия/);
 assert.doesNotMatch(html, /{{AI_CODE_/);
 assert.doesNotMatch(normal, /view-cases|matrix-theme-toggle|{{AI_CODE_/);
 assert.ok(html.includes(links, html.indexOf('<footer')));
 assert.equal((html.match(/<h1 /g) || []).length, 1);
 assert.match(html, /href="#diagnosis" data-cta="diagnosis">Понять, что происходит с моим продуктом/);
 assert.equal((html.match(/data-detail="faq-/g) || []).length, 7);
 assert.equal((html.split('</main>')[0].match(/<dt>/g) || []).length, 5);
 assert.equal((html.match(/<p><strong>Первый шаг/g) || []).length, 6);
 assert.match(html, /id="diagnosis-controls" hidden/);
 assert.match(html, /id="composer" hidden/);
 assert.match(html, /<div id="diagnosis-result" role="region"/);
 assert.match(html, /<details id="result"/);
 assert.match(html, /Я продолжил развивать платформу с ИИ сам\.[\s\S]*?id="case-1-story"/);
 assert.match(html, /data-case-cta="yarkiberseason">У меня тоже ломается после обновлений/);
 assert.match(html, /data-case-cta="talyutin-online">Хочу передать код разработчику/);
 for (const id of ['situations','case-1','case-2','contact','access']) assert.ok(html.includes('id="' + id + '"'));
 const chapters = markup => [...markup.matchAll(/<div class="case-chapter">.*?<\/div>/g)].map(match => match[0]);
 assert.equal(chapters(html).length, 8);
 assert.deepEqual(chapters(html), chapters(normal));
 assert.equal(html.split('<div class="footer-legal">')[1].split('<div class="footer-bottom">')[0],
   normal.split('<div class="footer-legal">')[1].split('<div class="footer-bottom">')[0]);
 const poster = await fetch(origin+'/ai-code-matrix/cat.svg');
 const {catPoster} = await import('../public/ai-code-matrix/cat.js');
 assert.equal(await poster.text(),catPoster(), 'static and interactive portraits share their geometry');

});

test('captured code drops enter from above and keep their vertical trajectory and identity', async () => {
 const {dropPosition}=await import('../public/ai-code-matrix/particles.js');
 const drop={id:7,x:102,from:-18,speed:.5,born:100,target:{x:104,y:200,letter:'カ'}};
 assert.equal(dropPosition(drop,99),null);
 assert.deepEqual(dropPosition(drop,100),{x:102,y:-18,captured:false});
 let previous=-Infinity;
 for(let time=100;time<700;time++) {
  const point=dropPosition(drop,time);
  assert.ok(point.y>=previous && point.y<=200);
  if(point.y<182)assert.equal(point.x,102);
  previous=point.y;
 }
 assert.deepEqual(dropPosition(drop,536),{x:104,y:200,captured:true});
 assert.deepEqual(dropPosition(drop,1000),dropPosition(drop,536));
 assert.equal(drop.id,7);assert.equal(drop.target.letter,'カ');
});

test('a rain head advances on one column and the whole tail leaves before re-entry', async () => {
  const {makeStreams, streamHead} = await import('../public/ai-code-matrix/particles.js');
  for (const [width, height] of [[390,844], [1440,900]]) {
    const streams = makeStreams(width, height);
    assert.equal(new Set(streams.map(s => s.size)).size, 3);
    assert.ok(new Set(streams.map(s => s.length)).size > 8);
    for (const stream of streams) {
      const time = (stream.period - stream.phase + 2.1) / stream.rate;
      const first = streamHead(stream, time);
      assert.deepEqual(first, {row:2, cycle:1});
      assert.deepEqual(streamHead(stream, time + 1 / stream.rate), {row:3, cycle:1});
      const end = streamHead(stream, (stream.period - stream.phase - .1) / stream.rate);
      assert.ok(end.row - stream.length > stream.rows, 'a tail wrapped to the top while still visible');
      assert.deepEqual(streamHead(stream, time), first, 'frame history changed the stream');
    }
  }
});

test('replay completes even when the last frame arrives late', async () => {
  const { replayOpacity } = await import('../public/ai-code-matrix/particles.js');
  assert.equal(replayOpacity(0), 1);
  assert.equal(replayOpacity(.9), 1);
  assert.ok(Math.abs(replayOpacity(.96) - .5) < 1e-10);
  assert.equal(replayOpacity(1), 0);
  assert.equal(replayOpacity(1.25), 0);
});

test('each case opens an appropriate, editable Telegram draft for the same recipient', async () => {
  const { telegramDraft } = await import('../public/ai-code-matrix/request.js');
  const { cases } = await import('../ai-code-cases.mjs');
  const contact = 'https://t.me/evieer?text=old';
  const fallback = telegramDraft(contact);
  assert.match(fallback.text, /доработать/);
  assert.deepEqual(telegramDraft(contact, 'unknown'), fallback);
  const drafts = cases.map(item => telegramDraft(contact, item.code));
  assert.match(drafts[0].text, /обновлений/);
  assert.match(drafts[1].text, /передать продукт/);
  for (const { href, text } of [...drafts, fallback]) {
    const url = new URL(href);
    assert.equal(url.origin + url.pathname, 'https://t.me/evieer');
    assert.deepEqual([...url.searchParams], [['text', text]]);
    assert.ok(!text.includes('old'));
  }
});

test('all 63 confirmed combinations use the exact static situations and only those, in page order', async () => {
  const { telegramDraft } = await import('../public/ai-code-matrix/request.js');
  const sections = await readFile(new URL('../public/ai-code-matrix/sections.html', import.meta.url), 'utf8');
  const choices = [...sections.matchAll(/<article>\s*<h4>([^<]+)<\/h4>/g)].map(match => match[1]);
  assert.equal(choices.length, 6);
  const contact = 'https://t.me/evieer';
  assert.deepEqual(telegramDraft(contact, 'personal', []), telegramDraft(contact));
  for (let mask = 1; mask < 64; mask++) {
    const answers = choices.filter((_, i) => mask & (1 << i));
    const { text, href } = telegramDraft(contact, 'personal', answers);
    assert.deepEqual(text.split('\n'), [
      'Здравствуйте! Я с сайта ИИКОТ.',
      'Я собрал продукт с ИИ. Вот что меня беспокоит.',
      ...answers.map(answer => '• ' + answer),
      'С чего лучше начать и как оценить стоимость работы?',
    ]);
    const url = new URL(href);
    assert.equal(url.origin + url.pathname, contact);
    assert.deepEqual([...url.searchParams], [['text', text]]);
    for (const key of ['general', 'yarkiberseason', 'talyutin-online']) {
      assert.deepEqual(telegramDraft(contact, key, answers), telegramDraft(contact, key));
    }
  }
  assert.equal(telegramDraft(contact, 'personal', [choices[0], choices[2]]).text,
    `Здравствуйте! Я с сайта ИИКОТ.
Я собрал продукт с ИИ. Вот что меня беспокоит.
• После обновления ломается то, что раньше работало.
• Я откладываю новую функцию, потому что боюсь что-нибудь сломать.
С чего лучше начать и как оценить стоимость работы?`);
});
