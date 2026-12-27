const STUDY={"study":"Valley-III-1","days":480,"follow":12,"year":120,"warmup":120,"populationUnit":"household","main":{"families":24,"range":4,"rain":100,"special":1,"learn":25,"fee":12,"trade":"free","ban":-1,"term":12,"stakes":"contest","commons":"local","ledger":"vote","forget":6,"proxy":"trust","burden":42,"shock":0,"reserve":4,"tilt":-1,"expect":"personal","storage":8},"arms":{"base":{},"isolated":{"trade":"off"},"direct":{"trade":"direct"},"equal":{"special":0},"equalOff":{"special":0,"trade":"off"},"ban0":{"ban":0},"ban1":{"ban":1},"ban2":{"ban":2},"neutral":{"expect":"flat"},"shuffled":{"expect":"rotate"},"fixed":{"learn":0},"noStakes":{"stakes":"none"},"noDefense":{"stakes":"notice"},"noCommons":{"commons":"off"},"noBooks":{"ledger":"off"},"freeBooks":{"ledger":"free"},"noForgetting":{"forget":0},"noForgettingNoBooks":{"forget":0,"ledger":"off"},"directVoice":{"proxy":"off"},"lottery":{"proxy":"random"},"busy":{"burden":78},"busyLottery":{"burden":78,"proxy":"random"},"light":{"burden":12},"local":{"range":2},"wide":{"range":7},"dear":{"fee":46},"brief":{"term":5},"patient":{"term":20},"rare":{"rain":70},"rareNotice":{"rain":70,"stakes":"notice"},"plenty":{"rain":135},"plentyNotice":{"rain":135,"stakes":"notice"},"dry":{"shock":1},"dryNoPool":{"shock":1,"commons":"off"},"reserveLow":{"reserve":3},"reserveHigh":{"reserve":6},"bias0":{"tilt":0},"bias1":{"tilt":1},"bias2":{"tilt":2},"noSpoil":{"storage":0}},"panels":{"A":[45739087,31408071,93017695,8756908,77882744,86192542,34916631,76881102,47130845,35294037,47602418,83159488,51528240,80231567,31522519,33460003,75061344,31301968,15708529,54802057,43192968,78757341,87105180,90178265],"B":[488024390,542750417,383259814,851312167,109835178,917906532,550451463,965123344,418310395,679183219,787027617,202181396,932590479,190774948,266150361,664426639,824354867,340318159,176502355,790744717,581488734,984125764,661853695,154711943]},"engineering":[0,1,2,7,42,99,1701,2026,4294967295],"money":{"minAccepted":12,"minUsers":6,"minChoice":0.25,"minComplete":0.3333333333333333,"minShare":0.45,"minMargin":0.1,"minWorlds":12,"minWins":16,"minPP":0.2},"endpoints":{"exchange":{"minPP":0.5},"claims":{"minPP":5,"minOpportunities":20,"minTenure":10,"minReaders":2},"commons":{"minPP":1,"minDuration":60,"minDonors":3,"minRecipients":3,"minSize":4},"accounts":{"minMAE":0.1},"power":{"minDiff":0.1,"minFrequency":0.25,"minGroup":5,"minMajorities":3,"minSpan":30}},"bootstrap":{"draws":20000,"seed":381117,"ci":[0.025,0.975],"unit":"paired world seed"},"perf":{"dayRate":20,"nPerBank":24,"targetRelativeError":0.1}}, EXPLORE={"label":"Separate exploratory opportunity stress test after engineering seeds 7, 1701, 42. Does not alter main contrasts.","seeds":[32745,88452,234978,78226,37204,783912,43221,258149,461288,174198,389562,55901,213987,144310,747616,475512],"arms":{"ordinary":{},"many":{"rounds":3},"restricted":{"restricted":1},"market":{"restricted":1,"rounds":3},"marketDirect":{"restricted":1,"rounds":3,"trade":"direct"},"marketNone":{"restricted":1,"rounds":3,"trade":"off"},"marketBan0":{"restricted":1,"rounds":3,"ban":0},"marketBan1":{"restricted":1,"rounds":3,"ban":1},"marketBan2":{"restricted":1,"rounds":3,"ban":2},"marketNeutral":{"restricted":1,"rounds":3,"expect":"flat"},"marketWide":{"restricted":1,"rounds":3,"range":7},"marketNoPool":{"restricted":1,"rounds":3,"commons":"off"}}}, HOLD={"id":"Valley-III-2-exploratory-follow-up","reason":"4/16 worlds in X marketNeutral reached the four coverage windows for fibre; no matched ban with that forecast in X. No change to study 1 or its cutoffs.","date":"2026-12-27 07:35 UTC","question":"Does disabling adaptive resale expectations in a complementary economy generate robust indirect exchange and useful mediation, or merely a commodity leader?","rule":"Check the complete same M gate separately at each radius in both fresh panels of 24. Paired differences in percent full basket days, 20000 paired percentile bootstrap per panel, same thresholds; report all goods and measured coverage. Compare no grain decay for fibre in the narrow radius. Diagnostics only, because the design follows panel X. No pooling with A/B.","seeds":{"Y":[968723123,217433992,332489993,899776725,615314483,885962631,311519296,797607228,741350225,490729058,412703610,774325795,646850371,997463195,486812897,532722365,908709141,677842214,478652283,922665796,205619208,289963391,596353908,942485652],"Z":[1805307543,1398712781,1278459331,1217350885,1284376083,1306805941,1162686377,1487745936,1785521908,1799344228,1596805121,1687889006,1110079730,1544580900,1783119405,1549519873,1729705735,1890253795,1709732465,1729754093,1750709570,1485548220,1526779433,1717643895]},"constant":{"restricted":1,"rounds":3,"expect":"flat"},"arms":{"short":{},"s0":{"ban":0},"s1":{"ban":1},"s2":{"ban":2},"reach":{"range":7},"r0":{"range":7,"ban":0},"r1":{"range":7,"ban":1},"r2":{"range":7,"ban":2},"stable":{"storage":0},"st2":{"storage":0,"ban":2},"adaptive":{"expect":"personal"},"noRelay":{"trade":"direct"}}};
;
const Model3=(()=>{
'use strict';
// Valley III. One file runs unmodified in the browser, worker and Node.
// Imports are inserted at build time. Randomness is indexed by shore, day, actor and decision.
const Plan = typeof STUDY !== 'undefined' ? STUDY : require('../study/design.json');
const GOODS=['Зерно','Дерево','Волокно'], SEASONS=['Весна','Лето','Осень','Зима'];
const W=16,H=15,SIZE=W*H;
const xs=i=>i%W,ys=i=>Math.floor(i/W),dist=(i,j)=>Math.abs(xs(i)-xs(j))+Math.abs(ys(i)-ys(j));
const clip=(v,lo=0,hi=1)=>Math.min(hi,Math.max(lo,v));
const zero=()=>[0,0,0],sum=a=>a.reduce((u,v)=>u+v,0);
const mix=z=>{z=Math.imul(z^(z>>>16),0x7feb352d);z=Math.imul(z^(z>>>15),0x846ca68b);return (z^(z>>>16))>>>0};
function roll(b,id,lane,extra=0){
 return mix(b.salt^Math.imul(id+1,0x9e3779b1)^Math.imul(lane+1,0x85ebca77)^Math.imul(extra+1,0x27d4eb2d))/4294967296
}
const defaults={...Plan.main,restricted:0,rounds:1,seed:Plan.panels.A[0]};
const numeric={restricted:[0,1],rounds:[1,5],seed:[0,4294967295],families:[1,42],range:[0,15],rain:[0,180],special:[0,1],learn:[0,100],fee:[0,200],ban:[-1,2],term:[2,30],forget:[0,100],burden:[0,100],shock:[0,1],reserve:[1,9],tilt:[-1,2],storage:[0,100]};
const choices={trade:['free','direct','off'],stakes:['contest','notice','none'],commons:['local','off'],ledger:['vote','free','off'],proxy:['trust','random','off'],expect:['personal','flat','rotate']};
function config(raw={}){
 const c={};
 for(const k in raw)if(!Object.hasOwn(defaults,k))throw Error('Неизвестный параметр');
 for(const [k,v] of Object.entries(defaults)){
  const q=Object.hasOwn(raw,k)?raw[k]:v;
  if(numeric[k]?(!Number.isInteger(q)||q<numeric[k][0]||q>numeric[k][1]):!choices[k].includes(q))throw Error('Проверьте '+k);
  c[k]=q
 }
 return c
}
function statistic(){
 return {days:0,hDays:0,full:0,fed:0,foodNeed:0,need:zero(),gap:zero(),peopleDays:0,work:zero(),forgone:0,
  contacts:0,bids:0,trades:0,refused:0,eligible:zero(),accepted:zero(),completed:zero(),expired:zero(),
  stakes:0,meet:0,yielded:0,stopped:0,entered:0,markDays:0,
  formed:0,closed:0,exits:0,contributed:0,aid:0,denied:0,waste:0,
  groups:0,members:0,books:0,bookCost:0,err:0,wrongDays:0,changeDays:0,
  assemblies:0,large:0,delegated:0,seats:0,major:0,different:0,binding:0,changed:0,successions:0}
}
function log(b,type,a,other,cell,group,data){
 if(!b.trace)return;
 b.events.push({day:b.t,side:b.side,type,a,other,cell,group,...data})
}
function makeBank(c,side,trace){
 const key=mix(c.seed^([0xa56d78fa,0x195fc574][side]));
 const b={c,side,key,salt:key,trace,t:0,cells:[],decisions:[],traders:[new Set(),new Set()],families:[],routes:[],funds:[],active:[],marks:[],activeMarks:[],events:[],history:[],
  total:statistic(),window:statistic(),stockStart:zero(),spent:zero(),loss:zero(),made:zero(),last:[],terrain:[],turns:[]};
 // A small stochastic mosaic. No goods index enters the forecast priors.
 for(let i=0;i<SIZE;i++){
  const x=xs(i),y=ys(i),v=Math.sin(.72*x+.34*y+side)+Math.cos(.54*y-.25*x)+roll(b,i,1)*1.4;
  const rock=roll(b,i,2)<.06;
  const g=rock?-1:v<.45?0:v>1.32?1:2;
  const cap=rock?0:4+Math.floor(5*roll(b,i,3));
  const rate=rock?0:[.40,.26,.22][g]*(.70+.60*roll(b,i,4))*(c.tilt===g?1.65:1);
  b.cells.push({i,g,cap,rate,q:cap,claim:0,times:0,owner:0})
 }
 const land=b.cells.filter(l=>l.g>=0).sort((u,v)=>roll(b,u.i,5)-roll(b,v.i,5));
 for(let id=1;id<=c.families;id++){
  const home=land[id-1].i,j=Math.floor(roll(b,id,6)*3),skill=[1,1,1];
  if(c.special)skill[j]=1.60;else skill.fill(1.20);
  const missing=c.restricted?(id-1+Math.floor(roll(b,0,71)*3))%3:-1;
  const f={id,missing,home,i:home,head:1,age:Math.floor(215*roll(b,id,7)),children:+(roll(b,id,8)<.4),health:10,
   stock:[5,3,2],skill,work:zero(),risk:.26,trust:.53,propensity:.9+.2*roll(b,id,9),q:[.37,.37,.37],ticket:null,
   act:'start',needs:zero(),target:zero(),lastGap:zero(),traded:0,relay:0,success:0,staked:0,marked:0,
   group:0,balance:0,seen:0,given:0,took:0,refused:0,returnAt:0,voices:0,fulfilled:0,aliveDays:0,
   sites:b.cells.filter(l=>l.g>=0&&l.g!==missing&&dist(l.i,home)<=3).map(l=>l.i),partners:[],life:[]};
  b.families.push(f);
  for(let g=0;g<3;g++)b.stockStart[g]+=f.stock[g]
 }
 for(const f of b.families)f.partners=b.families.filter(a=>a.id!==f.id&&dist(a.home,f.home)<=c.range).map(a=>a.id);
 b.turns=b.families.map(f=>f.id);
 b.flow=statistic();snap(b);return b
}
function create(raw={},trace=true){
 const c=config(raw);
 return {c,t:0,banks:[makeBank(c,0,trace),makeBank(c,1,trace)]}
}
const hh=(b,id)=>b.families[id-1], season=t=>Math.floor((Math.max(t,1)-1)/30)%4;
function add(b,key,n=1){
 b.flow[key]+=n;b.total[key]+=n;if(b.t>Plan.warmup&&b.t<=Plan.days)b.window[key]+=n
}
function addG(b,key,g,n=1){
 b.flow[key][g]+=n;b.total[key][g]+=n;if(b.t>Plan.warmup&&b.t<=Plan.days)b.window[key][g]+=n
}
function spend(b,f,g,n=1){f.stock[g]-=n;b.spent[g]+=n}
function startDay(b){
 b.t++;b.salt=mix(b.key+Math.imul(b.t,0x9e3779b9));b.flow=statistic();add(b,'days');
 const seasonId=season(b.t),winter=seasonId===3,scale=b.c.rain*.01*[1.05,1.28,1.2,.49][seasonId]*(b.c.shock&&b.t>240&&b.t<=360?.42:1);
 for(let k=b.activeMarks.length-1;k>=0;k--){
  const m=b.activeMarks[k];
  if(b.t>=m.start+24){
   b.cells[m.cell].claim=0;hh(b,m.owner).marked--;m.end=b.t-1;b.activeMarks.splice(k,1);
   log(b,'expiry',m.owner,0,m.cell,0,{mark:m.id,readers:m.readers.length})
  }
 }
 for(const l of b.cells)if(l.g>=0)l.q=Math.min(l.cap,l.q+scale*l.rate*(l.claim?1.32:1));
 for(let k=0;k<b.turns.length;k++)b.turns[k]=k+1;
 for(let k=b.turns.length-1;k>0;k--){
  const j=Math.floor(roll(b,k,11)*(k+1));[b.turns[k],b.turns[j]]=[b.turns[j],b.turns[k]]
 }
 for(const f of b.families){
  if(f.ticket&&b.t-f.ticket.day>=b.c.term){
   const r=f.ticket;f.ticket=null;r.end=b.t;
   if(f.stock[r.g]<14)f.stock[r.g]++;else b.loss[r.g]++;
   forecast(b,f,r.g,0);addG(b,'expired',r.g);
   log(b,'unsold',f.id,r.from,f.home,0,{g:r.g,start:r.day,route:r.id})
  }
  const phase=b.t+f.id;
  f.needs=[1+ +(f.children&&phase%4===0),+(phase%(winter?2:4)===0),+(phase%5===0)];
  f.target=[4+f.children,2+ +winter,2];
  f.age++;f.voices=0;
  if(f.age>=270){
   f.head++;f.age=0;
   for(let g=0;g<3;g++){f.skill[g]=1+(f.skill[g]-1)*.62;f.q[g]=.37+(f.q[g]-.37)*.54}
   f.risk=.26+(f.risk-.26)*.6;add(b,'successions');log(b,'heir',f.id,0,f.home,f.group,{head:f.head})
  }
 }
}
function harvest(b,f){
 // Rank physical opportunities without using their claim status. If the best is
 // claimed, an unclaimed or own alternative is available as an outside option.
 let best=null,next=null,top=-1e9,alt=-1e9;
 const c=b.c;
 for(const i of f.sites){
  const l=b.cells[i],g=l.g;
  if(l.q<1||f.stock[g]>=14)continue;
  const scarcity=Math.max(0,f.target[g]-f.stock[g]);
  const score=(g===0?1.12:.96)*scarcity+(f.stock[g]<f.needs[g]?(g===0?3:1.9):0)
    +f.skill[g]*1.65+Math.min(3.6,l.q)*.37-.15*dist(i,f.home)-.18*f.stock[g]+roll(b,f.id,13,i)*1.25;
  if(score>top){top=score;best=l}
  if((!l.claim||b.marks[l.claim-1].owner===f.id)&&score>alt){alt=score;next=l}
 }
 if(best&&best.claim&&b.marks[best.claim-1].owner!==f.id){
  const m=b.marks[best.claim-1],holder=hh(b,m.owner),g=best.g;
  add(b,'meet');m.encounters++;
  const prior=f.risk,critical=f.stock[g]<f.needs[g];
  const respect=clip(.17+.83*f.risk-.095*Math.min(3,top-alt)-.14*critical,.015,.94);
  const comply=roll(b,f.id,14,best.i)<respect;
  let blocked=false;
  if(comply){
   if(!m.readers.includes(f.id))m.readers.push(f.id);
   m.respects++;add(b,'yielded')
  }else{
   blocked=c.stakes==='contest'&&holder.stock[0]>holder.needs[0]&&roll(b,holder.id,15,f.id)<(.34+.1*Math.min(4,holder.stock[0])+.08*(holder.stock[g]<holder.target[g]));
   f.risk=clip(f.risk+c.learn*.01*(+blocked-f.risk));
   if(blocked){spend(b,holder,0);m.blocks++;add(b,'stopped')}
   else{m.entries++;add(b,'entered')}
  }
  log(b,comply?'yield':blocked?'defense':'ignore',f.id,holder.id,best.i,0,{mark:m.id,g,prior,respect,critical,alt:next?.i??-1});
  if(comply||blocked)best=next
 }
 if(!best){
  f.act='rest';f.i=f.home;add(b,'forgone');return
 }
 const g=best.g;f.i=best.i;f.act='work';
 const n=Math.min(Math.floor(best.q),14-f.stock[g],Math.max(1,Math.floor(2.60*f.skill[g]+roll(b,f.id,16)-.15*dist(f.home,best.i)-.55*(f.health<4))));
 best.q-=n;best.times++;best.owner=f.id;f.stock[g]+=n;b.made[g]+=n;f.work[g]++;addG(b,'work',g,n);
 f.skill[g]+=.01*c.learn*.08*(1.92-f.skill[g]);
 if(!best.claim&&c.stakes!=='none'&&f.marked<2&&f.stock[1]>f.needs[1]+1&&best.times>=2&&roll(b,f.id,17)<.145*f.propensity){
  spend(b,f,1);
  const m={id:b.marks.length+1,owner:f.id,cell:best.i,g,start:b.t,end:0,readers:[],encounters:0,respects:0,blocks:0,entries:0};
  best.claim=m.id;b.marks.push(m);b.activeMarks.push(m);f.staked++;f.marked++;add(b,'stakes');
  log(b,'stake',f.id,0,best.i,0,{mark:m.id,g,through:b.t+23})
 }
}
function forecast(b,f,g,outcome){
 f.q[g]+=b.c.learn*.01*(outcome-f.q[g])
}
function directGain(b,f,receive,pay,via,initiator){
 const lack=(f.target[receive]-f.stock[receive])/f.target[receive];
 const value=.37+.66*lack+.39*(f.stock[receive]<f.needs[receive]);
 const cost=via?.03:Math.max(.08,.45-.085*(f.stock[pay]-f.target[pay]));
 return value-cost-.01*b.c.fee+.2*(roll(b,f.id,22,initiator)-.5)
}
function deal(b,a,round=0){
 const lane=round*101;
 if(!a.partners.length)return;
 const v=hh(b,a.partners[Math.floor(roll(b,a.id,20+lane)*a.partners.length)]);
 add(b,'contacts');
 // Posted surpluses and needs are local to a single encounter.
 let best=-Infinity,offer=null;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  if(i===j)continue;
  const na=a.stock[j]<a.target[j],nv=v.stock[i]<v.target[i];
  if(!na&&!nv||b.c.trade==='direct'&&(!na||!nv))continue;
  const ta=!!(na&&nv&&a.ticket?.g===i&&a.ticket.from!==v.id&&a.ticket.day<b.t);
  const tv=!!(na&&nv&&v.ticket?.g===j&&v.ticket.from!==a.id&&v.ticket.day<b.t);
  if(!ta&&a.stock[i]<=a.target[i]||!tv&&v.stock[j]<=v.target[j])continue;
  if(!na&&(a.ticket||b.c.ban===j||!a.stock.some((n,k)=>n<a.target[k])))continue;
  if(!nv&&(v.ticket||b.c.ban===i||!v.stock.some((n,k)=>n<v.target[k])))continue;
  const score=3*(na+nv)+1.25*(ta+tv)+.35*(a.stock[j]<a.needs[j])+.35*(v.stock[i]<v.needs[i])+roll(b,a.id,21+lane,3*i+j)*.6;
  if(score>best){best=score;offer={i,j,na,nv,ta,tv}}
 }
 if(!offer)return;
 const {i,j,na,nv,ta,tv}=offer;add(b,'bids');
 let ga=na?directGain(b,a,j,i,ta,a.id+lane):null,gv=nv?directGain(b,v,i,j,tv,a.id+lane):null;
 let q=null,threshold=null,ask=null,g=null;
 if((!na&&gv>0)||(!nv&&ga>0)){
  ask=na?v:a;g=na?i:j;
  const paid=na?j:i;
  q=b.c.expect==='flat'?.37:ask.q[b.c.expect==='rotate'?(g+1)%3:g];
  threshold=.18+.01*b.c.fee+.055*(ask.stock[paid]===ask.target[paid]+1)+.36*(roll(b,a.id,23+lane)-.5);
  if(!na)ga=q-threshold;else gv=q-threshold;
  addG(b,'eligible',g)
 }
 const ok=ga>0&&gv>0;
 if(ask){
  b.decisions.push({day:b.t,via:ask.id,g,ok:+ok})
 }
 if(!ok){
  add(b,'refused');
  log(b,'refuse',a.id,v.id,a.home,0,{i,j,ga,gv,via:ask?.id||0,q,threshold});
  return
 }
 for(const [f,other,pay,get,use,need] of [[a,v,i,j,ta,na],[v,a,j,i,tv,nv]]){
  if(use){
   const r=f.ticket;r.end=b.t;r.to=other.id;r.received=get;f.ticket=null;f.success++;
   addG(b,'completed',pay);forecast(b,f,pay,1);
   log(b,'chain',f.id,other.id,f.home,0,{from:r.from,start:r.day,g:pay,get,route:r.id})
  }else f.stock[pay]--;
  if(need)f.stock[get]++;
  else{
   const r={id:b.routes.length+1,day:b.t,from:other.id,via:f.id,g:get,paid:pay,q,threshold,end:0,to:0,received:-1};
   f.ticket=r;b.routes.push(r);f.relay++;addG(b,'accepted',get);
   log(b,'reserve',f.id,other.id,f.home,0,{g:get,paid:pay,q,threshold,route:r.id})
  }
  f.traded++;
  if(b.t>240&&b.t<=480)b.traders[b.t<=360?0:1].add(f.id)
 }
 b.last.push([a.id,v.id,i,j]);add(b,'trades');
 log(b,'deal',a.id,v.id,a.home,0,{i,j,ga,gv,via:ask?.id||0,q,threshold})
}

// Mutual aid. A family belongs to at most one association. An observer keeps a
// physical ledger; allocation can use only the remembered or documented balance.
function join(b,p,f,founder=false){
 f.group=p.id;f.balance=0;f.seen=0;f.refused=0;f.trust=.54;p.ids.push(f.id);
 p.peak=Math.max(p.peak,p.ids.length);
 log(b,founder?'found':'join',f.id,0,p.cell,p.id,{size:p.ids.length})
}
function depart(b,p,f,reason){
 f.group=0;f.returnAt=b.t+10;f.trust=.5;f.seen=0;f.balance=0;
 p.ids.splice(p.ids.indexOf(f.id),1);
 log(b,'leave',f.id,0,p.cell,p.id,{reason,strikes:f.refused});add(b,'exits')
}
function assemble(b,p){
 const members=p.ids.map(id=>hh(b,id)),n=members.length;
 const c=b.c,votes=[],pool=[];
 for(const f of members){
  const strict=(f.balance>0&&f.stock[0]>1)||f.trust<.38;
  const book=c.ledger==='free'||(c.ledger==='vote'&&(
   f.balance!==f.seen||f.refused||roll(b,f.id,50)<.25+.18*(f.given>0)+.18*(f.stock[1]>2)));
  const busy=roll(b,f.id,51)<clip(c.burden*.01+.12*(f.stock[0]<2),0,1);
  const asks=c.proxy!=='off'&&busy;
  const v={id:f.id,strict:+strict,book:+book,asks,rep:f.id,weight:1,
   merit:(f.given+1)/(f.given+f.took+2)+.04*Math.min(f.given,7)};
  votes.push(v);if(!asks)pool.push(v)
 }
 if(pool.length)for(const v of votes)if(v.asks){
  let best=-1,who;
  for(const candidate of pool){
   const score=c.proxy==='random'?roll(b,v.id,52,candidate.id):candidate.merit+.15*roll(b,v.id,52,candidate.id);
   if(score>best){best=score;who=candidate}
  }
  v.weight=0;who.weight++;v.rep=who.id;add(b,'delegated')
 }
 const count=(k,weighted=true)=>votes.reduce((r,v)=>r+v[k]*(weighted?v.weight:1),0);
 const yes=count('strict'),equalYes=count('strict',false),bookYes=count('book'),major=votes.find(v=>v.weight*2>n);
 const prior=p.strict;
 p.strict=yes*2>n;p.book=c.ledger==='free';
 if(c.ledger==='vote'&&bookYes*2>n){
  const donor=votes.find(v=>v.book&&hh(b,v.id).stock[1]>hh(b,v.id).needs[1]+1);
  if(donor){
   spend(b,hh(b,donor.id),1);p.book=true;add(b,'bookCost');
   log(b,'record',donor.id,0,p.cell,p.id,{vote:bookYes,n})
  }
 }
 for(const v of votes)hh(b,v.id).voices=v.weight;
 const term={day:b.t,n,yes,equalYes,bookYes,book:p.book,strict:p.strict,equal:equalYes*2>n,leader:major?.id||0,
  top:Math.max(...votes.map(v=>v.weight)),delegated:votes.filter(v=>!v.weight).length,impact:0,memoryImpact:0,votes};
 p.terms.push(term);p.term=term;
 add(b,'assemblies');add(b,'seats',n);if(n>=5)add(b,'large');
 if(n>=5&&major)add(b,'major');if(term.strict!==term.equal)add(b,'different');
 if(prior!==term.strict)add(b,'changed');
 log(b,'vote',term.leader||0,0,p.cell,p.id,{term:p.terms.length,yes,n,equalYes,top:term.top,bookYes,book:p.book,rule:+p.strict})
}
function commune(b){
 const c=b.c;if(c.commons==='off')return;
 for(let k=b.active.length-1;k>=0;k--){
  const p=b.active[k];
  for(const id of p.ids.slice()){
   const f=hh(b,id);
   if(f.refused>=3||f.trust<.19||f.balance>4&&p.paid===0&&roll(b,id,40)<.09)
    depart(b,p,f,f.refused>=3?'strikes':f.trust<.19?'trust':'cost')
  }
  if(p.ids.length<2){
   for(const id of p.ids){const f=hh(b,id);f.group=0;f.balance=0;f.seen=0;f.trust=.5}
   p.end=b.t-1;p.waste=p.stock;b.loss[0]+=p.stock;add(b,'waste',p.stock);add(b,'closed');
   log(b,'collapse',p.ids[0]||0,0,p.cell,p.id,{lost:p.stock,start:p.start});
   p.stock=0;p.ids=[];b.active.splice(k,1)
  }
 }
 for(const id of b.turns){
  const f=hh(b,id);
  if(f.group||f.returnAt>b.t||roll(b,id,41)>.21)continue;
  const eligible=b.active.filter(p=>p.ids.length<9&&dist(p.cell,f.home)<=4);
  if(eligible.length){
   const p=eligible[Math.floor(roll(b,id,42)*eligible.length)];
   if(roll(b,id,43)<.34+.17*(p.stock>0)+.13*(f.stock[0]<=1))join(b,p,f);
   continue
  }
  if(f.stock[0]<=c.reserve)continue;
  const neighbor=b.turns.find(j=>j!==id&&!hh(b,j).group&&hh(b,j).returnAt<=b.t&&dist(f.home,hh(b,j).home)<=4&&roll(b,id,44,j)<.52);
  if(!neighbor)continue;
  const p={id:b.funds.length+1,cell:f.home,start:b.t,end:0,ids:[],stock:0,peak:0,strict:false,book:false,terms:[],term:null,
    donors:[],recipients:[],paid:0,income:0,waste:0,denied:0};
  b.funds.push(p);b.active.push(p);add(b,'formed');join(b,p,f,true);join(b,p,hh(b,neighbor))
 }
 for(const p of b.active){
  if((b.t-p.start)%10===0)assemble(b,p);
  const team=p.ids.map(id=>hh(b,id));
  const rep=team.reduce((r,f)=>r+(f.given+1)/(f.given+f.took+2),0)/team.length;
  for(const f of team){
   if(!p.book&&f.seen&&roll(b,f.id,45)<c.forget*.01){
    f.seen-=Math.sign(f.seen);log(b,'forget',f.id,0,p.cell,p.id,{seen:f.seen,real:f.balance})
   }
   if(f.stock[0]<=c.reserve||p.stock>=18)continue;
   const probability=.045+.36*f.trust+.21*rep+.18*(p.strict&&f.balance<=0);
   if(roll(b,f.id,46)>=probability)continue;
   f.stock[0]--;f.balance++;f.seen++;f.given++;p.stock++;p.income++;
   if(!p.donors.includes(f.id))p.donors.push(f.id);
   add(b,'contributed');log(b,'give',f.id,0,p.cell,p.id,{stock:p.stock,seen:f.seen,real:f.balance,probability})
  }
  const requests=team.filter(f=>f.stock[0]<f.needs[0]).sort((a,d)=>a.health-d.health||a.id-d.id);
  if(requests.length){
   // Resolve three allocations from the same pre-withdrawal stock. Only real is executed.
   const assign=(strict,key)=>requests.filter(f=>!strict||f[key]>0).slice(0,p.stock).map(f=>f.id);
   const real=assign(p.strict,'seen'),equal=assign(p.term.equal,'seen'),accurate=assign(p.strict,'balance');
   const differs=list=>list.length!==real.length||list.some((v,i)=>real[i]!==v);
   if(differs(equal)){
    add(b,'changeDays');
    if(p.term.n>=5&&p.term.leader&&p.ids.includes(p.term.leader)){
     p.term.impact++;add(b,'binding')
    }
   }
   if(differs(accurate)){add(b,'wrongDays');p.term.memoryImpact++}
   if(differs(equal)||differs(accurate))log(b,'pivotal',p.term.leader,0,p.cell,p.id,{
    real,equal,accurate,available:p.stock,assembly:p.term.day,controlled:!!(p.term.n>=5&&p.term.leader&&p.ids.includes(p.term.leader)&&differs(equal))});
   for(const f of requests){
    if(real.includes(f.id)){
     f.stock[0]++;f.balance--;f.seen--;f.took++;f.refused=0;f.trust+=.28*(1-f.trust);
     p.stock--;p.paid++;if(!p.recipients.includes(f.id))p.recipients.push(f.id);
     add(b,'aid');log(b,'help',f.id,0,p.cell,p.id,{stock:p.stock,seen:f.seen,real:f.balance})
    }else{
     f.refused++;p.denied++;f.trust*=.68;add(b,'denied');
     log(b,'deny',f.id,0,p.cell,p.id,{seen:f.seen,real:f.balance,why:p.strict&&f.seen<=0?'credit':'empty',strikes:f.refused})
    }
   }
  }
  for(const f of team){
   if(f.stock[0]>1)f.trust+=.045*((p.stock?.79:.36)-f.trust);
   add(b,'err',Math.abs(f.seen-f.balance))
  }
  add(b,'groups');add(b,'members',team.length);if(p.book)add(b,'books')
 }
}
function finish(b,f){
 const missing=zero();
 add(b,'hDays');add(b,'peopleDays',2+f.children);add(b,'foodNeed',f.needs[0]);
 for(let g=0;g<3;g++){
  const used=Math.min(f.stock[g],f.needs[g]);missing[g]=f.needs[g]-used;
  spend(b,f,g,used);addG(b,'need',g,f.needs[g]);addG(b,'gap',g,missing[g])
 }
 f.lastGap=missing;
 if(!missing[0])add(b,'fed');
 if(!sum(missing)){add(b,'full');f.fulfilled++}
 f.health=clip(f.health+(sum(missing)?-1.1*missing[0]-.54*missing[1]-.36*missing[2]:.45),0,12);
 if(f.stock[0]&&roll(b,f.id,60)<b.c.storage*.01){f.stock[0]--;b.loss[0]++}
 if(b.t%30===0){
  const prior=f.children;
  if(f.health>=9&&f.stock[0]>=4&&roll(b,f.id,61)<.4)f.children=1;
  if(f.health<4||f.head>1&&f.age<30)f.children=0;
  if(prior!==f.children)log(b,'size',f.id,0,f.home,f.group,{n:2+f.children})
 }
 f.aliveDays++;
 if(b.trace){
  // Byte-sized indices and flags are independent of the UI playback state.
  f.life.push([f.i,f.health,missing[0],missing[1],missing[2],f.group,f.head,f.stock[0],f.stock[1],f.stock[2],f.children,f.ticket?.g??-1,f.balance,f.seen])
 }
}
function snap(b){
 const r={day:b.t,people:0,grain:0,timber:0,fibre:0,weak:0,stock:0,groups:b.active.length,marks:b.activeMarks.length,
  members:0,books:0,escrow:0,trades:b.flow.trades,bids:b.flow.bids,full:b.flow.full,fed:b.flow.fed,help:b.flow.aid,
  refusals:b.flow.denied,deposits:b.flow.contributed,evictions:b.flow.stopped,voluntary:b.flow.yielded,
  accepted:sum(b.flow.accepted),complete:sum(b.flow.completed),withdrawals:b.flow.exits,impact:b.flow.binding,
  writtenError:b.flow.err,control:0};
 for(const f of b.families){
  r.people+=2+f.children;r.grain+=f.stock[0];r.timber+=f.stock[1];r.fibre+=f.stock[2];
  r.weak+=+(f.health<4);r.escrow+=+!!f.ticket
 }
 for(const p of b.active){
  r.stock+=p.stock;r.members+=p.ids.length;r.books+=+p.book;
  if(p.term.n>=5&&p.term.leader&&p.ids.includes(p.term.leader))r.control++
 }
 if(b.trace||!b.t||b.t%30===0)b.history.push(r)
 b.now=r
}
function stepBank(b){
 b.last=[];startDay(b);
 for(const id of b.turns)harvest(b,hh(b,id));
 add(b,'markDays',b.activeMarks.length);
 if(b.c.trade!=='off')for(let r=0;r<b.c.rounds;r++)for(const id of b.turns)deal(b,hh(b,id),r);
 commune(b);
 for(const f of b.families)finish(b,f);
 snap(b)
}
function step(s){s.t++;for(const b of s.banks)stepBank(b);return s}
function progress(s,to){while(s.t<to)step(s);return s}
function run(c,days=480,trace=false){return progress(create(c,trace),days)}
function status(b,from=121,end=b.t){
 let recognized=0,lasting=0,marked=0,durable=0,alive=0,influence=0,persistent=0,maxSpan=0;
 const episodes=[];
 for(const m of b.marks){
  if(m.start>end||(m.end||end)<from)continue;
  marked++;
  if((m.end||end)-m.start+1>=10){
   lasting++;if(m.readers.length>=2)recognized++
  }
 }
 for(const p of b.funds){
  if(p.start>end||(p.end||end)<from)continue;
  alive++;
  if((p.end||end)-p.start+1>=60&&p.peak>=4&&p.donors.length>=3&&p.recipients.length>=3)durable++;
  const leaders=new Map();
  for(const term of p.terms)if(term.day>=from&&term.day<=end&&term.n>=5&&term.leader){
   if(!leaders.has(term.leader))leaders.set(term.leader,[]);
   leaders.get(term.leader).push(term)
  }
  for(const [id,terms] of leaders){
   const span=terms.at(-1).day-terms[0].day,impact=sum(terms.map(t=>t.impact));
   const long=terms.length>=3&&span>=30;
   maxSpan=Math.max(maxSpan,span);persistent+=+long;influence+=+(long&&impact>0);
   episodes.push({pool:p.id,id,terms:terms.length,first:terms[0].day,last:terms.at(-1).day,span,impact,long:+long})
  }
 }
 return {recognized,lasting,marked,durable,alive,influence,persistent,maxSpan,episodes}
}
function moneyWindow(b,lo,hi){
 const data=GOODS.map((_,g)=>({g,offered:0,accepted:0,users:0,closed:0,share:0,margin:0,pass:0,soft:0}));
 const seen=[new Set(),new Set(),new Set()];
 for(const q of b.decisions)if(q.day>=lo&&q.day<=hi)data[q.g].offered++;
 for(const r of b.routes)if(r.day>=lo&&r.day<=hi){
  data[r.g].accepted++;seen[r.g].add(r.via);if(r.to)data[r.g].closed++
 }
 const total=sum(data.map(r=>r.closed));
 for(const r of data){
  r.users=seen[r.g].size;
  r.share=total?r.closed/total:0;
  r.margin=total?(r.closed-Math.max(...data.filter(o=>o!==r).map(o=>o.closed)))/total:0;
  r.soft=+(r.users>=3&&r.accepted>=6&&r.offered>0&&4*r.accepted>=r.offered&&3*r.closed>=r.accepted);
  r.pass=+(r.soft&&r.users>=6&&r.accepted>=12&&r.share>=.45&&r.margin>=.10);
 }
 return data
}
// Read these outcomes before allowing the follow-up to start.
function counts(b){
 const s=status(b,121,480),w=b.window,out={};
 for(const [k,v] of Object.entries(w)){
  if(Array.isArray(v))v.forEach((n,i)=>out[k+i]=n);
  else if(k!=='charges')out[k]=v
 }
 for(const [k,v] of Object.entries(s))if(k!=='episodes')out[k]=v;
 out.activeBoth=[...b.traders[0]].filter(id=>b.traders[1].has(id)).length;
 out.finalPeople=b.now.people;out.finalGroups=b.now.groups;out.finalStock=b.now.stock;
 return out
}
function bothCounts(s){
 let d=s.banks.map(counts),out={};
 for(const k of Object.keys(d[0]))out[k]=k==='maxSpan'?Math.max(d[0][k],d[1][k]):d[0][k]+d[1][k];
 out.qualifiedPower=+(out.influence>0);
 out.qualifiedCommons=+(out.durable>0);
 out.qualifiedClaims=+(out.recognized>0);
 return out
}
function finalMoney(s){
 const windows=[];
 for(const b of s.banks)for(const lo of [241,361]){
  for(const r of moneyWindow(b,lo,lo+119))windows.push({side:b.side,from:lo,...r})
 }
 const flags={};
 for(const i of [0,1,2])for(const k of ['pass','soft']){
  flags[k+i]=+windows.filter(r=>r.g===i).every(r=>r[k])
 }
 return {flags,windows}
}
const Engine={counts,bothCounts,finalMoney,Plan,GOODS,SEASONS,W,H,xs,ys,dist,defaults,numeric,choices,config,create,step,progress,run,status,moneyWindow,season,hh,stepBank};
if(typeof module!=='undefined')module.exports=Engine;

// Diagnostic L. Auto-generated by extension.py. Original functions above.
function dealHold(b,a,round,hold){
 const lane=round*101;
 if(!a.partners.length)return;
 const v=hh(b,a.partners[Math.floor(roll(b,a.id,20+lane)*a.partners.length)]);
 add(b,'contacts');
 // Posted surpluses and needs are local to a single encounter.
 let best=-Infinity,offer=null;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  if(i===j)continue;
  const na=a.stock[j]<a.target[j],nv=v.stock[i]<v.target[i];
  if(!na&&!nv||b.c.trade==='direct'&&(!na||!nv))continue;
  const ta=!!(na&&nv&&i!==hold&&a.ticket?.g===i&&a.ticket.from!==v.id&&a.ticket.day<b.t);
  const tv=!!(na&&nv&&j!==hold&&v.ticket?.g===j&&v.ticket.from!==a.id&&v.ticket.day<b.t);
  if(!ta&&a.stock[i]<=a.target[i]||!tv&&v.stock[j]<=v.target[j])continue;
  if(!na&&(a.ticket||b.c.ban===j||!a.stock.some((n,k)=>n<a.target[k])))continue;
  if(!nv&&(v.ticket||b.c.ban===i||!v.stock.some((n,k)=>n<v.target[k])))continue;
  const score=3*(na+nv)+1.25*(ta+tv)+.35*(a.stock[j]<a.needs[j])+.35*(v.stock[i]<v.needs[i])+roll(b,a.id,21+lane,3*i+j)*.6;
  if(score>best){best=score;offer={i,j,na,nv,ta,tv}}
 }
 if(!offer)return;
 const {i,j,na,nv,ta,tv}=offer;add(b,'bids');
 let ga=na?directGain(b,a,j,i,ta,a.id+lane):null,gv=nv?directGain(b,v,i,j,tv,a.id+lane):null;
 let q=null,threshold=null,ask=null,g=null;
 if((!na&&gv>0)||(!nv&&ga>0)){
  ask=na?v:a;g=na?i:j;
  const paid=na?j:i;
  q=b.c.expect==='flat'?.37:ask.q[b.c.expect==='rotate'?(g+1)%3:g];
  threshold=.18+.01*b.c.fee+.055*(ask.stock[paid]===ask.target[paid]+1)+.36*(roll(b,a.id,23+lane)-.5);
  if(!na)ga=q-threshold;else gv=q-threshold;
  addG(b,'eligible',g)
 }
 const ok=ga>0&&gv>0;
 if(ask){
  b.decisions.push({day:b.t,via:ask.id,g,ok:+ok})
 }
 if(!ok){
  add(b,'refused');
  log(b,'refuse',a.id,v.id,a.home,0,{i,j,ga,gv,via:ask?.id||0,q,threshold});
  return
 }
 for(const [f,other,pay,get,use,need] of [[a,v,i,j,ta,na],[v,a,j,i,tv,nv]]){
  if(use){
   const r=f.ticket;r.end=b.t;r.to=other.id;r.received=get;f.ticket=null;f.success++;
   addG(b,'completed',pay);forecast(b,f,pay,1);
   log(b,'chain',f.id,other.id,f.home,0,{from:r.from,start:r.day,g:pay,get,route:r.id})
  }else f.stock[pay]--;
  if(need)f.stock[get]++;
  else{
   const r={id:b.routes.length+1,day:b.t,from:other.id,via:f.id,g:get,paid:pay,q,threshold,end:0,to:0,received:-1};
   f.ticket=r;b.routes.push(r);f.relay++;addG(b,'accepted',get);
   log(b,'reserve',f.id,other.id,f.home,0,{g:get,paid:pay,q,threshold,route:r.id})
  }
  f.traded++;
  if(b.t>240&&b.t<=480)b.traders[b.t<=360?0:1].add(f.id)
 }
 b.last.push([a.id,v.id,i,j]);add(b,'trades');
 log(b,'deal',a.id,v.id,a.home,0,{i,j,ga,gv,via:ask?.id||0,q,threshold})
}
function stepBankHold(b,hold){
 b.last=[];startDay(b);
 for(const id of b.turns)harvest(b,hh(b,id));
 add(b,'markDays',b.activeMarks.length);
 if(b.c.trade!=='off')for(let r=0;r<b.c.rounds;r++)for(const id of b.turns)dealHold(b,hh(b,id),r,hold);
 commune(b);
 for(const f of b.families)finish(b,f);
 snap(b)
}
Engine.stepHold=function(s,hold){
 if(!Number.isInteger(hold)||hold< -1||hold>2) throw Error('hold');
 s.t++;for(const b of s.banks)stepBankHold(b,hold);return s
};

return {...Engine,Engine,SIZE,clip,sum,mix};
})();
const {Engine}=Model3;
;
self.onmessage=({data})=>{
 try{
  for(const [i,seed] of data.seeds.entries()){
   const rows=[];
   for(const [world,patch] of [['A',{}],['B',data.patch]]){
    const s=Engine.create({...data.original,...patch,seed},false);
    const hold=world==='B'?data.locked:-1;
    const until=t=>{while(s.t<t)if(hold>=0)Engine.stepHold(s,hold);else Engine.step(s)};
    until(480);
    const metrics=Engine.bothCounts(s);
    until(480+Math.max(s.c.term,12));
    const {stakes,...others}=metrics;
    rows.push({world,...s.c,...(data.locked<0?{}:{locked:hold}),...others,stakesMade:stakes,...Engine.finalMoney(s).flags})
   }
   self.postMessage({rows,last:i===data.seeds.length-1})
  }
 }catch(e){self.postMessage({error:e.message})}
}
