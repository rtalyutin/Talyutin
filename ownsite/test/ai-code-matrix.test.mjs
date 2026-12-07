import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createHandler } from '../server.mjs';

test('Matrix variant shares content but isolates its route, boot and motion assets', async t => {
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
 for(const asset of ['boot.js','theme.js','main.js','particles.js','styles.css','cat.js','hunt.js','cat.svg']) assert.equal((await fetch(origin+'/ai-code-matrix/'+asset)).status,200);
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
 assert.match(team,/Разбирается в задаче и согласует ожидаемый результат\./);
 assert.match(team,/стартапы, финтех, крупные компании, легалтех, смарт-контракты/);
 assert.match(team,/стартапы, фарма, финтех, спорттех, металлургия, логистика, маркетплейсы, CRM, криптофинтех, мобильные приложения и мессенджеры/);
 assert.doesNotMatch(normal,/Опыт основателей|ai-code-matrix/);
 assert.equal(normal.match(/<section id="team"[\s\S]*?<\/section>/)[0],team);
 assert.equal((await fetch(origin+'/ai-code/founders.js')).status,200);
 const sections=markup=>[...markup.matchAll(/<section id="(?!team")[^" ]+"[\s\S]*?<\/section>/g)].map(match=>match[0]);
 const matrixCat = 'src="/ai-code-matrix/cat.svg" width="480" height="410"';
 const originalCat = 'src="/ai-code/cat-static.svg" width="640" height="590"';
 assert.ok(html.includes(matrixCat));
 assert.ok(normal.includes(originalCat));
 assert.deepEqual(sections(html.replace(matrixCat,originalCat)),sections(normal));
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
