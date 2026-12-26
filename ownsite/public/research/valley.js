
"use strict";
const W=32,H=19,G=['Зерно','Дерево','Волокно'],seasons=['Весна','Лето','Осень','Зима'],
base={policy:'vote',buffer:4,gate:42,lock:12,ban:-1,seed:4101,n:72,radius:3,rain:100,winter:70,learn:25,mode:'free'},
modes={free:'Свободный обмен',direct:'Только по нужде',none:'Без обмена',fixed:'Без обучения',dry:'Засуха во 2-й год',flat:'Без сезонности'};
const zero=()=>[0,0,0],sum=a=>a.reduce((x,y)=>x+y,0),x=i=>i%W,y=i=>Math.floor(i/W),
dist=(i,j)=>Math.abs(x(i)-x(j))+Math.abs(y(i)-y(j)),
river=r=>15+3*Math.sin(r*.44)+1.4*Math.cos(r*.8);
function world(config){
 const c={...base,...config},s={c,events:[],routes:[],pools:[],archive:[],asked:zero(),expired:zero(),founded:0,closed:0,deposits:0,aid:0,denials:0,abandoned:0,switches:0,exits:0,fills:0,meals:0,peopleDays:0,r:c.seed>>>0,t:0,land:[],pop:[],next:0,log:[],links:[],history:[],made:zero(),used:zero(),lost:zero(),accepted:zero(),passed:zero(),pairs:0,offers:0,trades:0,born:0,dead:0};
 for(let i=0;i<W*H;i++){
  const d=Math.abs(x(i)-river(y(i))),v=Math.sin(.35*x(i)+.5*y(i))+Math.cos(.6*x(i)-.27*y(i))+rnd(s)*.7;
  const g=d<1&&y(i)%6!==3?-1:d<3?2:v>.46?1:v<-.95?2:0;
  let cap=g<0?0:5+Math.floor(6*rnd(s));
  s.land.push({g,cap,q:cap,house:0,visits:0,flow:0});
 }
 for(let j=0;j<c.n;j++){
  let i;do{i=Math.floor(rnd(s)*W*H)}while(s.land[i].g<0);
  let a=person(s,i);a.b=[4,2,2];a.skill[Math.floor(rnd(s)*3)]=1.25;a.age=Math.floor(rnd(s)*250);
 }
 record(s,0);return s;
}
function rnd(s){s.r=(Math.imul(s.r,1664525)+1013904223)>>>0;return s.r/4294967296}
function person(s,i){
 const a={id:++s.next,i,b:zero(),pool:0,until:0,ticket:null,given:0,taken:0,strikes:0,trust:.5,family:s.next,parent:0,life:[],start:s.t,skill:[1,1,1],q:[.3,.3,.3],work:zero(),hp:12,age:0,tool:0,coat:0,child:0,partners:{},memory:[],act:'Осваивается',deals:0};
 s.pop.push(a);return a;
}
function note(s,a,msg){a.memory.unshift(s.t+' · '+msg);a.memory.length=Math.min(6,a.memory.length)}
function event(s,msg){s.log.unshift(s.t+' · '+msg);if(s.log.length>60)s.log.pop()}
function target(s,a){return [3,2+(season(s)===3?1:0),a.coat?1:2]}
function season(s){return Math.floor(Math.max(0,s.t-1)/30)%4}
function learn(s,a,g,v){a.q[g]+=rate(s)*(v-a.q[g])}
function rate(s){return s.c.mode==='fixed'?0:s.c.learn/100}
function removeUnit(s,a,g,kind){
 a.b[g]--;
 if(kind==='used'||kind==='lost')s[kind][g]++;
}
function consume(s,a,g,n=1){while(n--)removeUnit(s,a,g,'used')}
function labor(s,a){
 const l=s.land[a.i],b=a.b,t=target(s,a);
 if(b[0]>=2&&b[1]>=4&&b[2]>=3&&!l.house&&l.visits>5){
  consume(s,a,1,3);consume(s,a,2,2);l.house=220;a.act='Строит укрытие';event(s,'№'+a.id+' построил укрытие ('+x(a.i)+', '+y(a.i)+')');return
 }
 if(b[0]>=2&&b[2]>=2&&!a.coat){consume(s,a,2,2);a.coat=55;a.act='Шьёт одежду';return}
 if(b[0]>=2&&b[1]>=3&&b[2]&&!a.tool){consume(s,a,1,2);consume(s,a,2);a.tool=32;a.act='Делает инструмент';return}
 if(b[0]<2&&(l.g!==0||l.q<1)){
  let queue=[[a.i,a.i]],seen=new Set([a.i]);
  for(let [i,first] of queue){
   if(s.land[i].g===0&&s.land[i].q>=1.8){a.i=first;a.act='Идёт к зерну';return}
   if(dist(a.i,i)>=4)continue;
   for(let j of [i-1,i+1,i-W,i+W])if(bank(j)===bank(a.i)&&s.land[j]?.g>=0&&!seen.has(j)&&dist(i,j)===1){
    seen.add(j);queue.push([j,i===a.i?j:first])
   }
  }
 }
 let best=-Infinity,to=a.i;
 for(let j of [a.i,a.i-1,a.i+1,a.i-W,a.i+W]){
  let f=s.land[j];if(bank(j)!==bank(a.i)||!f||f.g<0||dist(j,a.i)>1)continue;
  const g=f.g,score=(f.q>=1?1:0)*(1.2*a.skill[g]+a.q[g]*2+Math.max(0,t[g]-b[g])*(g?1:2.4)-b[g]*.14)+(j===a.i?.46:0)+rnd(s)*1.6+(f.house?.6:0);
  if(score>best){best=score;to=j}
 }
 if(to!==a.i){a.i=to;a.act='Ищет ресурсы';return}
 const g=l.g,n=Math.min(Math.floor(l.q),Math.floor(2.85*a.skill[g]+(a.tool?1:0)+rnd(s)),14-b[g]);
 if(n<=0){a.act='Отдыхает';return}
 l.q-=n;a.work[g]++;b[g]+=n;s.made[g]+=n;a.act='Добывает · '+G[g];
 a.skill[g]+=rate(s)*.15*(2-a.skill[g]);
}
// Decision draws keyed to agent and day, separate from the environmental stream.
function draw(s,id,lane){
 let v=s.c.seed^Math.imul(id,0x45d9f3b)^Math.imul(s.t+13,0x27d4eb2d)^Math.imul(lane,0x165667b1);
 v=Math.imul(v^(v>>>16),0x7feb352d);v=Math.imul(v^(v>>>15),0x846ca68b);
 return ((v^(v>>>16))>>>0)/4294967296
}
const policies={vote:'Голосование',off:'Без амбаров',open:'Всем участникам',credit:'Только за вклад',blind:'Без памяти доверия'};
const bank=i=>+(x(i)>=16);
function journal(s,a,msg,p=0){
 const r={day:s.t,id:a.id,family:a.family,cell:a.i,pool:p,msg};
 s.events.push(r);note(s,a,msg);event(s,'№'+a.id+' · '+msg)
}
function reputation(s,p,a){
 if(s.c.policy==='blind')return .5;
 return (1+a.given)/(2+a.given+a.taken)
}
function commune(s,order){
 if(s.c.policy==='off')return;
 const byId=new Map(order.map(a=>[a.id,a]));
 const blind=s.c.policy==='blind';
 // Departure precedes recruitment. No inherited membership or office.
 for(let a of order){
  if(!a.pool)continue;
  let p=s.pools.find(p=>p.id===a.pool);
  if(dist(a.i,p.i)>5||a.trust<.2||a.strikes>=3){
   journal(s,a,'Выход из амбара '+p.id+(dist(a.i,p.i)>5?' · далеко':' · разногласия'),p.id);
   a.pool=0;a.until=s.t+10;a.strikes=0;a.trust=.5;s.exits++
  }
 }
 dissolve(s,byId);
 for(let a of order){
  if(a.pool||s.t<a.until||draw(s,a.id,1)>.13)continue;
  let p=s.pools.find(p=>p.ids.length<9&&dist(a.i,p.i)<=3&&bank(a.i)===bank(p.i));
  if(p){
   if(a.trust+.18*(a.b[0]<2)>draw(s,a.id,2)){
    a.pool=p.id;p.ids.push(a.id);journal(s,a,'Вступление в амбар '+p.id,p.id)
   }
   continue
  }
  if(a.b[0]<=s.c.buffer||a.trust<.35)continue;
  let b=order.find(b=>b!==a&&!b.pool&&s.t>=b.until&&bank(a.i)===bank(b.i)&&dist(a.i,b.i)<=3&&b.trust>draw(s,b.id,3));
  if(!b)continue;
  p={id:++s.founded,i:a.i,ids:[a.id,b.id],stock:0,day:s.t,rule:s.c.policy==='credit',yes:0,denied:0,paid:0};
  a.pool=b.pool=p.id;s.pools.push(p);
  journal(s,a,'Основан амбар '+p.id+' вместе с №'+b.id,p.id);
 }
 for(let p of s.pools){
  let group=p.ids.map(id=>byId.get(id)).filter(a=>dist(a.i,p.i)<=3);
  if((s.t-p.day)%10===0&&group.length>=2){
   let yes=group.filter(a=>a.given>a.taken&&a.b[0]>=2||a.trust<.4).length;
   p.yes=yes;p.votes=group.length;
   if(!['open','credit'].includes(s.c.policy)){
    let next=yes*2>group.length;
    if(p.rule!==next){
     p.rule=next;s.switches++;
     journal(s,group[0],'Амбар '+p.id+' · '+yes+'/'+group.length+' за вклад · '+(next?'введён ценз':'общий доступ'),p.id)
    }
   }
  }
  for(let a of group){
   if(a.b[0]<=s.c.buffer||p.stock>=18)continue;
   let confidence=group.reduce((t,b)=>t+reputation(s,p,b),0)/group.length;
   if(draw(s,a.id,4)>.05+.48*a.trust+.25*confidence+.16*(p.rule&&a.given<=a.taken))continue;
   a.b[0]--;a.given++;p.stock++;s.deposits++;
   journal(s,a,'Взнос зерна · амбар '+p.id,p.id)
  }
  let requests=group.filter(a=>!a.b[0]).sort((a,b)=>a.hp-b.hp||a.id-b.id);
  for(let a of requests){
   if(!p.stock||p.rule&&a.given<=a.taken){
    a.strikes++;p.denied++;s.denials++;if(!blind)a.trust*=.7;
    journal(s,a,'Отказ · '+(p.stock?'нет зачёта':'пусто')+' · амбар '+p.id,p.id);
   }else{
    p.stock--;a.b[0]++;a.taken++;p.paid++;s.aid++;a.strikes=0;
    if(!blind)a.trust+=.28*(1-a.trust);
    journal(s,a,'Помощь · амбар '+p.id,p.id)
   }
  }
  if(!blind)for(let a of group)if(a.b[0]>1)a.trust+=.035*((p.stock?.8:.35)-a.trust);
 }
}
// Escrow is physically separate. Only a third party with a direct need can redeem it.
function trade(s,a){
 const near=s.pop.filter(b=>a!==b&&dist(a.i,b.i)<=s.c.radius&&bank(a.i)===bank(b.i));
 if(!near.length)return;
 const b=near[Math.floor(draw(s,a.id,10)*near.length)],ta=target(s,a),tb=target(s,b);
 let best=-1,deal;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  if(i===j||a.b[j]>=14||b.b[i]>=14)continue;
  let na=a.b[j]<ta[j],nb=b.b[i]<tb[i];
  if(!na&&!nb||s.c.mode==='direct'&&!(na&&nb))continue;
  let ra=na&&nb&&a.ticket?.g===i&&a.ticket.day<s.t&&a.ticket.from!==b.id;
  let rb=na&&nb&&b.ticket?.g===j&&b.ticket.day<s.t&&b.ticket.from!==a.id;
  if(!ra&&a.b[i]<=ta[i]||!rb&&b.b[j]<=tb[j])continue;
  if(!na&&(a.ticket||s.c.ban===j||!a.b.some((v,k)=>v<ta[k]))||
     !nb&&(b.ticket||s.c.ban===i||!b.b.some((v,k)=>v<tb[k])))continue;
  let score=2*(na+nb)+(ra?1:0)+(rb?1:0)+draw(s,a.id,20+i*3+j)*.4;
  if(score>best){best=score;deal=[i,j,ra,rb,na,nb]}
 }
 if(!deal)return;
 const [i,j,ra,rb,na,nb]=deal;s.offers++;
 if(!(na&&nb)){
  let u=na?b:a,g=na?i:j;
  s.asked[g]++;
  // Accept iff subjective resale value exceeds the cost threshold, with idiosyncratic noise.
  if(u.q[g]+.35*(draw(s,a.id,40)-.5)<s.c.gate/100){
   learn(s,a,i,0);learn(s,b,j,0);return
  }
 }
 if(!a.partners[b.id])s.pairs++;
 for(let [u,v,g,h,redeem,need] of [[a,b,i,j,ra,na],[b,a,j,i,rb,nb]]){
  u.partners[v.id]=(u.partners[v.id]||0)+1;u.deals++;
  if(redeem){
   let t=u.ticket;u.ticket=null;s.passed[g]++;
   s.routes[t.index].end=s.t;s.routes[t.index].to=v.id;s.routes[t.index].received=h;
   journal(s,u,G[g]+' от №'+t.from+' → №'+v.id+' за '+G[h])
  }else u.b[g]--;
  learn(s,u,g,1);
  if(need){u.b[h]++;s.fills++}
  else{
   u.ticket={g:h,from:v.id,day:s.t,index:s.routes.length};
   s.routes.push({day:s.t,bank:bank(u.i),family:u.family,g:h,from:v.id,via:u.id,to:0,end:0,received:-1});
   s.accepted[h]++;journal(s,u,'Для обмена · '+G[h]+' от №'+v.id)
  }
  note(s,u,'№'+v.id+' · '+G[g]+' → '+G[h]);s.land[u.i].flow++
 }
 s.trades++;s.links.push([a.i,b.i,i,j,a.id,b.id])
}
function release(s,a,dead=false){
 let t=a.ticket;if(!t)return;
 let g=t.g;if(!dead&&a.b[g]<14)a.b[g]++;else s.lost[g]++;
 s.routes[t.index].end=s.t;a.ticket=null;s.expired[g]++;learn(s,a,g,0)
}
function evidence(s,g,from=121){
 let r=s.routes.filter(t=>t.g===g&&t.day>=from&&t.day<=s.t-s.c.lock);
 let banks=[0,1].map(b=>{
  let a=r.filter(t=>t.bank===b),ok=a.filter(t=>t.to);
  return {n:a.length,ok:ok.length,users:new Set(a.map(t=>t.via)).size,lines:new Set(a.map(t=>t.family)).size,rate:ok.length/(a.length||1)}
 });
 return {banks,pass:banks.every(b=>b.users>=4&&b.rate>=.35)}
}
function tick(s){
 s.t++;s.links=[];s.peopleDays+=s.pop.length;
 for(let a of s.pop)if(a.ticket&&s.t-a.ticket.day>=s.c.lock)release(s,a);
 const k=season(s),winter=k===3&&s.c.mode!=='flat',dry=s.c.mode==='dry'&&s.t>120&&s.t<=240;
 if(s.t%30===1)event(s,seasons[k]+', год '+Math.ceil(s.t/120)+(dry?' · засуха':''));
 for(let l of s.land){
  if(l.house)l.house--;
  if(l.g>=0)l.q=Math.min(l.cap,l.q+s.c.rain/100*(dry?.23:1)*(s.c.mode==='flat'?.75:[1,1.1,.8,1-s.c.winter/100][k])*[.48,.24,.31][l.g])
 }
 const order=s.pop.slice();
 for(let i=order.length-1;i>0;i--){let j=Math.floor(rnd(s)*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 for(let a of order){s.land[a.i].visits++;labor(s,a)}
 if(s.c.mode!=='none')for(let a of order)trade(s,a);
 commune(s,order);
 let hungry=0;
 for(let a of order){
  a.age++;let b=a.b,l=s.land[a.i];
  if(b[0]){s.meals++;consume(s,a,0);a.hp=Math.min(12,a.hp+.82)}else{a.hp-=1.7;hungry++}
  if(winter&&!l.house&&rnd(s)<s.c.winter/100*(a.coat?.18:.65)){
   if(b[1])consume(s,a,1);else a.hp-=1.2
  }
  if(b[0]&&rnd(s)<.12)removeUnit(s,a,0,'lost');
  for(let key of ['coat','tool','child'])if(a[key])a[key]--;
  a.life.push(a.i+(a.pool?1024:0)+(a.hp<5?2048:0));
  if(a.age>830||a.hp<=0){
   release(s,a,true);a.end=s.t;s.archive.push(a);journal(s,a,"Конец жизни");b.forEach((v,g)=>s.lost[g]+=v);s.dead++;a.gone=true;event(s,'№'+a.id+' погиб · '+(a.hp<=0?'истощение':'возраст'));continue
  }
  if(!a.child&&a.age>=80&&a.hp>=10&&b[0]>=6&&b[1]&&b[2]&&s.pop.length<220&&rnd(s)<.028){
   let child=person(s,a.i);child.family=a.family;child.parent=a.id;journal(s,a,'Новое хозяйство №'+child.id);child.b=[3,1,1];child.b.forEach((v,g)=>{for(let m=0;m<v;m++)removeUnit(s,a,g,'gift')});
   a.child=130;s.born++;event(s,'№'+a.id+' → новый житель №'+child.id)
  }
 }
 s.pop=s.pop.filter(a=>!a.gone);
 if(s.pools.length)dissolve(s,new Map(s.pop.map(a=>[a.id,a])));
 record(s,hungry)
}
function record(s,hungry){
 let n=s.pop.length,stock=zero(),spec=0;
 for(let a of s.pop){a.b.forEach((v,i)=>stock[i]+=v);if(sum(a.work))spec+=Math.max(...a.work)/sum(a.work)}
 s.history.push({day:s.t,pop:n,hungry,grain:stock[0],wood:stock[1],fiber:stock[2],houses:s.land.filter(l=>l.house).length,specialization:n?spec/n:0,
 pools:s.pools.length,members:s.pop.filter(a=>a.pool).length,reserve:s.pools.reduce((v,p)=>v+p.stock,0),founded:s.founded,closed:s.closed,exits:s.exits,switches:s.switches,aid:s.aid,deposits:s.deposits,denials:s.denials,abandoned:s.abandoned,meals:s.meals,peopleDays:s.peopleDays,fills:s.fills,expired:sum(s.expired),asked:sum(s.asked),
 pairs:s.pairs,repeated:s.trades-s.pairs,trades:s.trades,offers:s.offers,accepted:sum(s.accepted),passed:sum(s.passed),born:s.born,dead:s.dead,pass0:s.passed[0],pass1:s.passed[1],pass2:s.passed[2]})
}
function run(c,days){let s=world(c);while(s.t<days)tick(s);return s}
if(typeof module!=='undefined')module.exports={world,tick,run,modes,base,evidence,policies,bank};

function dissolve(s,byId){
 for(let p of s.pools){
  p.ids=p.ids.filter(id=>byId.get(id)?.pool===p.id);
  if(p.ids.length<2){
   for(let id of p.ids)byId.get(id).pool=0;
   let a=byId.get(p.ids[0])||{id:0,i:p.i,family:0,memory:[]};
   journal(s,a,'Распад амбара '+p.id+' · утрачено '+p.stock,p.id);
   s.lost[0]+=p.stock;s.abandoned+=p.stock;s.closed++
  }
 }
 s.pools=s.pools.filter(p=>p.ids.length>=2);
}

const $=id=>document.getElementById(id),colors=['#ffcb71','#8bdab1','#c4b1f5'],pct=v=>Math.round(100*v)+'%',
 swatch=(c,t)=>'<span><i class="ink-'+c.replace("#","")+'"></i>'+t+'</span>',
 line=t=>'<div class="line">'+t+'</div>',
 bar=(t,v,n,c)=>'<div class="row between"><span>'+t+'</span><b>'+n+'</b></div><div class="bar"><svg width="100%" height="6" aria-hidden="true"><rect width="'+pct(v)+'" height="6" fill="'+c+'"/></svg></div>',
 nums={buffer:['Порог взноса, шт.',2,8],gate:['Порог принятия, %',0,100],n:['Население',10,140],radius:['Радиус обмена',1,8],rain:['Восстановление, %',40,160],winter:['Суровость зимы, %',0,100],learn:['Шаг обучения, %',0,100]};
let s=world(base),focusId=1,timer,selected=-1,rows=[],busy=false;
const context=$('map').getContext('2d');
function paint(s=mainState(),ctx=context,layer=$('layer').selectedIndex,mini=false){
 let hero=mini?null:find(s,focusId);
 const rect=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 function poly(c,...p){ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.fill()}
 function dot(c,x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()}
 for(let [i,l] of s.land.entries()){
  let X=x(i)*40,Y=y(i)*40,g=l.g,u=l.q/l.cap,z=(i*673%97)/97;
  ctx.save();ctx.translate(X,Y);
  if(g<0){
   rect('#347c97',0,0,40,40);rect('#75b7c8',6+z*13,8,11,2);rect('#549bae',4,27,17,3)
  }else{
   let hue=[44,145,93][g],light=[55,29,44][g]+z*5;
   rect('hsl('+hue+',33%,'+light+'%)',0,0,40,40);
   if(layer){
    rect('#14292e',0,0,40,40);
    let v=layer===1?u:layer===2?l.flow:l.visits;
    ctx.globalAlpha=layer===1?v:Math.min(.95,Math.log(1+v)/5);
    rect(layer===1?colors[g]:layer===2?'#50daba':'#ffa859',1,1,39,39);ctx.globalAlpha=1;
   }else{
    ctx.globalAlpha=.22+.78*u;
    for(let k=0;k<3;k++){
     let a=7+(k*11+z*10)%27,b=10+((k+2)*17+z*16)%24;
     if(g===1){
      rect('#473d2d',a-2,b-2,4,8);poly('#20493c',a,b-18,a-10,b+2,a+10,b+2);
      poly('#669865',a,b-18,a-9,b-2,a,b-5);
     }else if(g===0){
      rect('#805f32',a,b-4,2,10);rect('#f4d276',a-2,b-10,5,8);rect('#ffdf84',a+3,b-6,3,4)
     }else{
      poly('#476c4a',a,b+5,a-6,b-4,a,b,a+5,b-10);
      dot('#e1daee',a+3,b-8,3)
     }
    }
    ctx.globalAlpha=1;
    if(season(s)===3)rect('#def5ff50',0,0,40,40)
   }
   if(l.house){rect('#f1d8a4',5,17,24,18);rect('#694731',13,24,8,11);poly('#a24d32',17,3,0,20,34,20)}
  }
  ctx.restore()
 }
 if(layer===2)for(let [i,j] of s.links){
  ctx.strokeStyle='#ffdf86';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x(i)*40+20,y(i)*40+20);ctx.lineTo(x(j)*40+20,y(j)*40+20);ctx.stroke()
 }
 ctx.save();ctx.setLineDash([9,8]);ctx.strokeStyle='#fcf3ccaa';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(640,0);ctx.lineTo(640,760);ctx.stroke();ctx.restore();
 if(layer===5&&hero){
  ctx.strokeStyle='#7affe0';ctx.lineWidth=7;ctx.beginPath();
  for(let v of hero.life.slice(-90)){let i=v%1024;ctx.lineTo(x(i)*40+20,y(i)*40+20)}ctx.stroke()
 }
 if(layer===6){
  let counts=new Map();
  for(let k=s.events.length-1;k>=0&&s.events[k].day>s.t-30;k--){
   let e=s.events[k];counts.set(e.cell,1+(counts.get(e.cell)||0))
  }
  for(let [i,v] of counts)dot('#ffac69',x(i)*40+20,y(i)*40+20,Math.min(19,4+3*Math.sqrt(v)));
 }
 for(let p of s.pools){
  let X=x(p.i)*40+20,Y=y(p.i)*40+20;
  if(layer===4)for(let id of p.ids){
   let a=find(s,id);if(!a)continue;ctx.strokeStyle=p.rule?'#e3bbff':'#f7cb64';ctx.lineWidth=3;
   ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(x(a.i)*40+20,y(a.i)*40+20);ctx.stroke()
  }
  dot('#2b2624',X,Y,21);dot(p.rule?'#e3bbff':'#ffd067',X,Y,17);
  ctx.fillStyle='#10282b';ctx.font='bold 21px system-ui';ctx.textAlign='center';ctx.fillText(p.id,X,Y+7,30);
 }
 for(let a of s.pop){
  let X=x(a.i)*40+20+(a.id%3-1)*8,Y=y(a.i)*40+20+(a.id%5-2)*4;
  if(s.pools.some(p=>p.i===a.i)){X+=16;Y+=12}
  if(layer===5&&a.family===hero?.family)dot('#46ebc8',X,Y,16);
  dot('#10282b',X,Y,11);dot(a.hp<5?'#ff785f':'#fff7dd',X,Y,7)
 }
 if(mini)return;
 for(let i of [selected,hero?.i])if(i>=0){ctx.strokeStyle=i===hero?.i?'#ffed66':'white';ctx.lineWidth=4;ctx.strokeRect(40*x(i)+1,40*y(i)+1,38,38)}
 $('legend').innerHTML=[['#c4ac67','#397254','#88a665'].map((c,i)=>swatch(c,G[i])).join('')+swatch('#347c97','Река'), 'Яркость — остаток от ёмкости клетки', 'Бирюзовый — накопленные сделки · линии — сегодня','Яркость — число посещений','Линии — участники амбара','Путь за 90 дней · бирюзовые кольца — семья','Размер круга — события за 30 дней. Нажмите клетку.'][layer]+swatch('#fff7dd','Житель')+swatch('#ff785f','Слаб')+swatch('#ffed66','Выбран')+swatch('#ffd067','Амбар')+swatch('#e3bbff','За вклад')
 $('place').innerHTML=selected>=0?recent(e=>e.cell===selected&&e.day>s.t-30,10):'';
 hint(selected)
}
function hint(i){
 let l=s.land[i];$('hint').textContent=l?'('+x(i)+', '+y(i)+') · '+(l.g<0?'Река':G[l.g]+' '+l.q.toFixed(1)+' / '+l.cap+' · визиты '+l.visits+' · обмены '+l.flow+(l.house?' · укрытие '+l.house+' дн.':'')):'Выберите клетку или жителя на карте'
}
function cell(e){let r=$('map').getBoundingClientRect();return Math.floor((e.clientX-r.left)/r.width*W)+W*Math.floor((e.clientY-r.top)/r.height*H)}
$('map').onpointermove=e=>hint(cell(e));$('map').onpointerleave=()=>hint(selected);
$('map').onclick=e=>{selected=cell(e);let p=s.pools.find(p=>p.i===selected);if(p&&$('layer').selectedIndex!==6){poolFocus=p.id;tab(1);return}let a=s.pop.filter(a=>a.i===selected);if(a.length)focusId=a[(a.findIndex(v=>v.id===focusId)+1)%a.length].id;render()}
$('layer').onchange=()=>paint();
const metrics=[[['pop','Жители'],['hungry','Без еды']],[['grain',G[0]],['wood',G[1]],['fiber',G[2]]],[['offers','Предложения',1],['trades','Сделки',1]],[['houses','Укрытия']],[0,1,2].map(g=>['pass'+g,G[g],1]),[['pairs','Уникальные пары'],['repeated','Повторные сделки']]];
metrics.push([['pools','Амбары'],['members','Участники'],['reserve','Общее зерно']],[['deposits','Взносы'],['aid','Помощь'],['denials','Отказы']],[['closed','Распады'],['exits','Выходы']]);
let series;
function graph(pair=false){
 const ctx=$(pair?'plot':'graph').getContext('2d'),fields=metrics[$('metric').selectedIndex];
 series=pair?[s,other].map(v=>v.history.map(h=>h[$('pairMetric').value])):fields.map(([k,t,d])=>s.history.map((h,i)=>h[k]-(i&&d?s.history[i-1][k]:0)));
 let top=1;for(let a of series)for(let v of a)top=Math.max(v,top);
 ctx.clearRect(0,0,1100,260);ctx.font=innerWidth<600?'32px system-ui':'22px system-ui';ctx.fillStyle='#a7bbba';
 for(let i=0;i<=2;i++){let Y=220-i*100;ctx.fillText(String(top*i/2),0,Y+6,60);ctx.fillRect(65,Y,1010,1)}
 ctx.fillText('0',65,254);ctx.textAlign='right';ctx.fillText('День '+s.t,1075,254);ctx.textAlign='left';
 series.forEach((v,i)=>{ctx.beginPath();ctx.lineWidth=4;ctx.strokeStyle=colors[i];v.forEach((n,j)=>ctx.lineTo(65+1010*j/(s.t||1),220-n*200/top));ctx.stroke();ctx.fillStyle=colors[i];ctx.fillRect((s.t?1075:65)-5,215-v.at(-1)*200/top,10,10)});
 if(pair)return;
 $('keys').innerHTML=fields.map(([,t],i)=>swatch(colors[i],t+' · '+series[i].at(-1))).join('');$('point').textContent=''
}
$('graph').onpointermove=e=>{let i=Math.max(0,Math.min(s.t,Math.round((e.offsetX/$('graph').clientWidth*1100-65)/1010*s.t)));$('point').textContent='День '+i+' · '+series.map(v=>v[i]).join(' / ')};
$('metric').onchange=()=>graph();
function pause(){clearInterval(timer);timer=null;$('play').textContent='▶ Старт'}
function advance(n){for(let i=0;i<n;i++){tick(s);if(other)tick(other)}furthest=Math.max(furthest,s.t);render();if(!s.pop.length&&!other?.pop.length)pause()}
function play(){pause();$('play').textContent='Ⅱ Пауза';let v=+$('speed').value,last=performance.now(),pending=0;
 timer=setInterval(()=>{
  let now=performance.now();pending+=Math.min(1500,now-last)*v/1000;last=now;
  let steps=Math.min(45,Math.floor(pending));pending-=steps;
  if(steps)advance(steps)
 },v>=20?125:80)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
$('play').onclick=()=>timer?pause():play();$('speed').onchange=()=>timer&&play();
$('step').onclick=()=>{pause();advance(1)};$('month').onclick=()=>{pause();advance(30)};
function fill(c){
 $('policy').value=c.policy;$('ban').value=c.ban;$('mode').value=c.mode;$('key').value=c.seed;
 $('ranges').innerHTML=Object.entries(nums).map(([k,[t,min,max]])=>'<label for="'+k+'">'+t+'<output>'+c[k]+'</output></label><input id="'+k+'" type="range" min="'+min+'" max="'+max+'" value="'+c[k]+'">').join('');
}
$('ranges').oninput=e=>e.target.previousSibling.lastChild.textContent=e.target.value;
$('settings').onclick=()=>{pause();fill(s.c);$('dlg').showModal()};
$('default').onclick=()=>fill(base);$('close').onclick=()=>$('dlg').close();
$('config').onsubmit=e=>{e.preventDefault();let c={...base,policy:$('policy').value,ban:+$('ban').value,seed:+$('key').value,mode:$('mode').value};for(let k in nums)c[k]=+$(k).value;reset(world(c));$('dlg').close();tab(0)};
function download(name,data){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:name.endsWith('csv')?'text/csv':'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
const design={
 "version":2,"days":360,"seedPanels":[[4101,4112],[8201,8212]],
 "settings":{"n":72,"radius":3,"rain":100,"winter":70,"learn":25,"mode":"free","policy":"vote","buffer":4,"gate":42,"lock":12,"ban":-1},
 "arms":{"base":{},"noPool":{"policy":"off"},"open":{"policy":"open"},"credit":{"policy":"credit"},"noTrust":{"policy":"blind"},"noLearning":{"mode":"fixed"},"direct":{"mode":"direct"},"drought":{"mode":"dry"},"lowGate":{"gate":25},"highGate":{"gate":65},"lowBuffer":{"buffer":3},"highBuffer":{"buffer":6},"near":{"radius":2},"far":{"radius":5},"ban0":{"ban":0},"ban1":{"ban":1},"ban2":{"ban":2}},
 "criterion":{"minHoldingDays":1,"from":121,"acceptorsPerBank":4,"minConversion":0.35,"minWorldsPerPanel":6,"minPositivePairsPerPanel":9,"minMeanMealsPerFounder":1},
 "target":{"dailyStepsPerSecond":20,"population":72,"mobileWidth":390,"desktopWidth":1366}
}
, [reference,decisions]=[[{"arm": "base", "pop": 35.29, "meals": 14335.71, "founded": 72.88, "closed": 67.79, "switches": 67.83, "deposits": 751.08, "aid": 491.67, "denials": 329.83, "exits": 194.08, "abandoned": 240.42, "accepted": 140.62, "passed": 34.21, "miss": 13.27, "mealDiff": 0.0, "sd": 0.0, "min": 0.0, "max": 0.0, "baseHigher": 0}, {"arm": "noPool", "pop": 35.96, "meals": 14179.17, "founded": 0.0, "closed": 0.0, "switches": 0.0, "deposits": 0.0, "aid": 0.0, "denials": 0.0, "exits": 0.0, "abandoned": 0.0, "accepted": 143.96, "passed": 32.79, "miss": 15.04, "mealDiff": 156.54, "sd": 1110.56, "min": -2432.0, "max": 2115.0, "baseHigher": 13}, {"arm": "open", "pop": 35.71, "meals": 14314.29, "founded": 73.38, "closed": 69.04, "switches": 0.0, "deposits": 749.08, "aid": 521.67, "denials": 321.83, "exits": 193.25, "abandoned": 213.04, "accepted": 143.42, "passed": 33.0, "miss": 13.2, "mealDiff": 21.42, "sd": 956.58, "min": -1269.0, "max": 1847.0, "baseHigher": 11}, {"arm": "credit", "pop": 33.67, "meals": 13933.62, "founded": 77.62, "closed": 73.46, "switches": 0.0, "deposits": 747.96, "aid": 367.42, "denials": 363.58, "exits": 201.75, "abandoned": 361.62, "accepted": 142.62, "passed": 32.38, "miss": 13.79, "mealDiff": 402.08, "sd": 965.9, "min": -1926.0, "max": 2221.0, "baseHigher": 18}, {"arm": "noTrust", "pop": 35.46, "meals": 14234.42, "founded": 74.17, "closed": 69.71, "switches": 61.08, "deposits": 672.25, "aid": 448.75, "denials": 352.83, "exits": 197.25, "abandoned": 209.54, "accepted": 146.12, "passed": 35.92, "miss": 13.34, "mealDiff": 101.29, "sd": 804.4, "min": -1709.0, "max": 1647.0, "baseHigher": 12}, {"arm": "noLearning", "pop": 21.5, "meals": 11906.83, "founded": 51.62, "closed": 50.42, "switches": 34.08, "deposits": 235.33, "aid": 189.79, "denials": 301.04, "exits": 136.79, "abandoned": 44.25, "accepted": 84.71, "passed": 13.54, "miss": 16.6, "mealDiff": 2428.88, "sd": 863.3, "min": 282.0, "max": 3891.0, "baseHigher": 24}, {"arm": "direct", "pop": 35.79, "meals": 14276.88, "founded": 73.62, "closed": 69.17, "switches": 71.42, "deposits": 762.08, "aid": 487.79, "denials": 333.88, "exits": 194.0, "abandoned": 255.88, "accepted": 0.0, "passed": 0.0, "miss": 13.26, "mealDiff": 58.83, "sd": 659.8, "min": -1072.0, "max": 1274.0, "baseHigher": 13}, {"arm": "drought", "pop": 14.5, "meals": 9780.08, "founded": 45.79, "closed": 44.25, "switches": 35.08, "deposits": 388.92, "aid": 272.25, "denials": 235.5, "exits": 127.5, "abandoned": 107.54, "accepted": 75.42, "passed": 14.58, "miss": 16.39, "mealDiff": 4555.62, "sd": 881.05, "min": 2737.0, "max": 6244.0, "baseHigher": 24}, {"arm": "lowGate", "pop": 35.42, "meals": 14126.67, "founded": 72.88, "closed": 68.79, "switches": 69.25, "deposits": 763.46, "aid": 484.96, "denials": 321.67, "exits": 195.21, "abandoned": 262.46, "accepted": 229.33, "passed": 52.92, "miss": 13.0, "mealDiff": 209.04, "sd": 987.07, "min": -1647.0, "max": 2112.0, "baseHigher": 13}, {"arm": "highGate", "pop": 32.33, "meals": 13793.62, "founded": 75.12, "closed": 70.79, "switches": 67.29, "deposits": 704.88, "aid": 462.25, "denials": 339.42, "exits": 194.42, "abandoned": 233.38, "accepted": 22.08, "passed": 6.58, "miss": 13.92, "mealDiff": 542.08, "sd": 1084.83, "min": -1190.0, "max": 2899.0, "baseHigher": 16}, {"arm": "lowBuffer", "pop": 34.83, "meals": 14277.0, "founded": 80.38, "closed": 75.42, "switches": 81.0, "deposits": 1016.96, "aid": 691.79, "denials": 336.04, "exits": 207.17, "abandoned": 302.83, "accepted": 141.21, "passed": 34.08, "miss": 12.89, "mealDiff": 58.71, "sd": 1026.56, "min": -2153.0, "max": 2083.0, "baseHigher": 14}, {"arm": "highBuffer", "pop": 35.54, "meals": 14234.08, "founded": 56.67, "closed": 53.79, "switches": 47.21, "deposits": 386.04, "aid": 251.83, "denials": 281.08, "exits": 161.38, "abandoned": 126.54, "accepted": 145.88, "passed": 36.46, "miss": 14.01, "mealDiff": 101.62, "sd": 1053.83, "min": -1753.0, "max": 1936.0, "baseHigher": 13}, {"arm": "near", "pop": 35.12, "meals": 13899.71, "founded": 71.83, "closed": 67.5, "switches": 68.21, "deposits": 734.08, "aid": 485.62, "denials": 327.21, "exits": 191.21, "abandoned": 232.83, "accepted": 114.04, "passed": 21.79, "miss": 13.51, "mealDiff": 436.0, "sd": 972.7, "min": -2073.0, "max": 2052.0, "baseHigher": 15}, {"arm": "far", "pop": 35.83, "meals": 14546.62, "founded": 75.62, "closed": 71.04, "switches": 70.71, "deposits": 776.25, "aid": 491.83, "denials": 335.42, "exits": 203.29, "abandoned": 269.21, "accepted": 166.58, "passed": 53.08, "miss": 13.22, "mealDiff": -210.92, "sd": 877.16, "min": -2781.0, "max": 1232.0, "baseHigher": 10}, {"arm": "ban0", "pop": 34.12, "meals": 13987.96, "founded": 71.67, "closed": 67.38, "switches": 67.04, "deposits": 741.42, "aid": 483.29, "denials": 328.58, "exits": 192.79, "abandoned": 239.58, "accepted": 106.96, "passed": 25.29, "miss": 13.41, "mealDiff": 347.75, "sd": 1120.98, "min": -1805.0, "max": 2344.0, "baseHigher": 13}, {"arm": "ban1", "pop": 34.88, "meals": 14345.29, "founded": 75.12, "closed": 71.04, "switches": 69.04, "deposits": 758.04, "aid": 494.21, "denials": 341.04, "exits": 199.21, "abandoned": 243.33, "accepted": 101.21, "passed": 26.79, "miss": 13.34, "mealDiff": -9.58, "sd": 1052.74, "min": -1689.0, "max": 1806.0, "baseHigher": 10}, {"arm": "ban2", "pop": 34.5, "meals": 14202.83, "founded": 72.46, "closed": 68.5, "switches": 68.83, "deposits": 748.29, "aid": 497.5, "denials": 330.67, "exits": 195.12, "abandoned": 236.29, "accepted": 89.12, "passed": 19.08, "miss": 13.45, "mealDiff": 132.88, "sd": 916.78, "min": -2224.0, "max": 2228.0, "baseHigher": 15}], [{"g": 0, "panel": 0, "bothBanks": 2, "moreMeals": 6, "meanExtraMealsPerFounder": 2.226, "min": -1805.0, "max": 2344.0, "passed": 0}, {"g": 0, "panel": 1, "bothBanks": 0, "moreMeals": 7, "meanExtraMealsPerFounder": 7.434, "min": -1098.0, "max": 1955.0, "passed": 0}, {"g": 1, "panel": 0, "bothBanks": 2, "moreMeals": 8, "meanExtraMealsPerFounder": 4.331, "min": -1689.0, "max": 1768.0, "passed": 0}, {"g": 1, "panel": 1, "bothBanks": 0, "moreMeals": 2, "meanExtraMealsPerFounder": -4.597, "min": -1343.0, "max": 1806.0, "passed": 0}, {"g": 2, "panel": 0, "bothBanks": 1, "moreMeals": 8, "meanExtraMealsPerFounder": 2.722, "min": -2224.0, "max": 2228.0, "passed": 0}, {"g": 2, "panel": 1, "bothBanks": 2, "moreMeals": 7, "meanExtraMealsPerFounder": 0.969, "min": -1100.0, "max": 1254.0, "passed": 0}]];
const labels={base:'Стартовые условия',noPool:'Без амбаров',open:'Общий доступ',credit:'Только за вклад',noTrust:'Без памяти доверия',noLearning:'Без обучения',direct:'Только по нужде',drought:'Засуха',lowGate:'Принятие 25 %',highGate:'Принятие 65 %',lowBuffer:'Взнос сверх 3',highBuffer:'Взнос сверх 6',near:'Радиус 2',far:'Радиус 5',ban0:'Без посредника · зерно',ban1:'Без посредника · дерево',ban2:'Без посредника · волокно'};
const mainState=()=>s,find=(v,id)=>v.pop.find(a=>a.id===id)||v.archive.find(a=>a.id===id),
 options=o=>Object.entries(o).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join(''),
 table=(head,rows)=>'<div class="scroll"><table><tr>'+head.map(k=>'<th>'+k+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</table></div>',
 link=(id,name)=>'<button class="tiny" data-agent="'+id+'">'+name+'</button>',
 val=(v,k)=>v.history.at(-1)[k],
 csv=r=>r.length?[Object.keys(r[0]),...r.map(o=>Object.values(o).map(v=>typeof v==='string'?'"'+v.replaceAll('"','""')+'"':v))].join('\r\n'):'';
let furthest=0,other=null,arm='',page=0,poolFocus=0;
$('mode').innerHTML=options(modes);$('policy').innerHTML=options(policies);
$('variant').innerHTML=$('compare').innerHTML=options(Object.fromEntries(Object.entries(labels).slice(1)));
function render(){
 $('scrub').max=furthest;$('scrub').value=s.t;$('time').textContent=s.t+' / '+furthest;
 $('date').textContent=seasons[season(s)]+' · год '+Math.ceil((s.t||1)/120)+' · день '+s.t+(s.c.mode==='dry'&&s.t>120&&s.t<=240?' · засуха':'');
 if(page===1)return commons();
 if(page===2)return chain();
 if(page===3)return twins();
 if(page!==0)return;
 let h=s.history.at(-1);
 $('stats').innerHTML=[['Население',h.pop],['Без еды сегодня',h.hungry],['Амбары / семьи в них',h.pools+' / '+new Set(s.pop.filter(a=>a.pool).map(a=>a.family)).size],['Общее зерно',h.reserve]].map(([k,v])=>'<div class="stat"><small>'+k+'</small><b>'+v+'</b></div>').join('');
 $('seed').textContent='№ '+s.c.seed+' · '+modes[s.c.mode]+' · '+policies[s.c.policy];
 const list=[...s.pop,...s.archive],a=find(s,focusId)||list[0];focusId=a.id;
 if($('agent').dataset.n!==s.next+'-'+s.dead){
 $('agent').innerHTML=list.map(a=>'<option value="'+a.id+'">№ '+a.id+(a.end?' †':'')+'</option>').join('');$('agent').dataset.n=s.next+'-'+s.dead}
 $('agent').value=focusId;
 const memoryOpen=$('bio').querySelector('details')?.open;
 $('bio').innerHTML='<p class="mint">'+(a.end?'Жизнь завершилась · день '+a.end:a.act)+'</p><small>Возраст '+a.age+' дн. · ('+x(a.i)+', '+y(a.i)+') · сделок '+a.deals+'</small><hr>'+bar('Здоровье',Math.max(0,a.hp/12),Math.max(0,a.hp).toFixed(1)+' / 12',a.hp<5?'salmon':colors[1])+bar('Доверие',a.trust,pct(a.trust),colors[2])+'<p>'+(a.end?'Последнее состояние':a.pool?'Амбар № '+a.pool:'Вне общины')+'</p><small>Взносы '+a.given+' · помощь '+a.taken+' · отказы подряд '+a.strikes+'</small>'+table(['Товар','Шт.','Навык','Сбыт'],G.map((g,i)=>[g,a.b[i],a.skill[i].toFixed(2),pct(a.q[i])]))+(a.ticket?'<p class="sun">Для обмена · '+G[a.ticket.g]+' · осталось '+(s.c.lock+a.ticket.day-s.t)+' дн.</p>':'')+'<details><summary>Личная память и снаряжение</summary>Одежда '+a.coat+' · инструмент '+a.tool+a.memory.map(line).join('')+'</details>';
 if(memoryOpen)$('bio').querySelector('details').open=true;
 $('lineage').textContent='Семья '+a.family+(a.parent?' · от № '+a.parent:' · основатель');
 $('relatives').innerHTML=list.filter(b=>b.family===a.family).map(b=>link(b.id,'№ '+b.id+(b.end?' †':''))).join('');
 const c=$('life').getContext('2d');c.clearRect(0,0,640,90);
 a.life.forEach((v,i)=>{c.fillStyle=v>=2048?'#ff876a':v&1024?'#91dab0':'#758996';c.fillRect(i*640/a.life.length,8,Math.ceil(640/a.life.length),70)});
 $('lifeInfo').textContent='Дни '+(a.start+1)+'–'+(a.end||s.t)+' · серый — один, зелёный — в общине, красный — слаб';
 if(!a.life.length)$('lifeInfo').textContent='История начнётся на следующий день';
 $('familylog').innerHTML=recent(e=>e.family===a.family,8);
 $('chain').innerHTML='<br>'+G.map((g,i)=>bar(g,s.passed[i]/(h.passed||1),s.passed[i],colors[i])).join('')+'<small>Взято для обмена '+h.accepted+' · передано '+h.passed+' · не удалось '+h.expired+'</small>';
 $('events').innerHTML=s.log.slice(0,12).map(line).join('')||'Начало наблюдений';
 paint();graph()
}
function recent(predicate,n=80){
 let out='';
 for(let i=s.events.length-1;i>=0&&n;i--){
  let e=s.events[i];if(!predicate(e))continue;
  out+='<button class="event" data-day="'+e.day+'" data-id="'+e.id+'" data-cell="'+e.cell+'"><span class="sun">'+e.day+'</span> · №'+e.id+' · '+e.msg+'</button>';n--
 }
 return out||'<small>Нет событий в этой выборке</small>'
}
function commons(){
 let h=s.history.at(-1);
 $('commons').textContent=policies[s.c.policy]+' · создано '+s.founded+' · распалось '+s.closed+' · выходов '+s.exits+' · выдано '+s.aid+' · потеряно '+s.abandoned+' · в запасе '+h.reserve;
 let pools=s.pools.slice().sort((a,b)=>(b.id===poolFocus)-(a.id===poolFocus));
 $('houses').innerHTML=pools.map(p=>'<div class="house"><div class="row between"><strong class="sun">Амбар '+p.id+'</strong><small>с дня '+p.day+'</small></div><p>'+(p.rule?'Только за вклад':'Доступ всем участникам')+'</p>'+bar('Зерно',p.stock/18,p.stock+' / 18',colors[0])+'<small>Выдано '+p.paid+' · отказов '+p.denied+'<br>'+(p.votes&&['vote','blind'].includes(s.c.policy)?'За ценз '+p.yes+' из '+p.votes:'')+'</small><div class="row">'+p.ids.map(id=>link(id,'№ '+id)).join('')+'</div><button class="tiny" data-pool="'+p.id+'">История амбара</button></div>').join('')||'<p>Сейчас амбаров нет. '+(s.c.policy==='off'?'Они отключены в настройках.':'Пройдите ещё несколько дней.')+'</p>';
 let q=[/./,/Основан|Распад/,/ценз|общий доступ/,/Взнос|Помощь/,/Отказ|Выход/][$('filter').selectedIndex];
 $('ledger').innerHTML=(poolFocus?'<button data-pool="0">Амбар '+poolFocus+' ×</button>':'')+recent(e=>e.pool&&(!poolFocus||poolFocus===e.pool)&&q.test(e.msg))
}
function chain(){
 $('goods').innerHTML=table(['Товар','Запросы','Принято','Цепочки','Запад','Восток','Порог'],G.map((g,i)=>{
  let e=evidence(s,i);
  return [g,s.asked[i],s.accepted[i],s.passed[i],...e.banks.map(b=>b.n?b.users+' чел. · '+b.ok+'/'+b.n:'—'),e.pass?'Пройден':s.t<133?'Рано':'Нет']
 }));
 let i=$('goodsFilter').selectedIndex;
 $('routes').innerHTML=s.routes.filter(r=>(!i||i===r.g+1)&&(!$('success').checked||r.to)).slice(-80).reverse().map(r=>'<button class="event" data-day="'+(r.end||r.day)+'" data-id="'+r.via+'">'+r.day+' → '+(r.end||'…')+' · '+G[r.g]+' · №'+r.from+' → №'+r.via+' → '+(r.to?'№'+r.to+' за '+G[r.received]:r.end?'не реализовано':'ожидание')+'</button>').join('')||'Пока нет цепочек'
}
$('goodsFilter').onchange=$('success').onchange=chain;$('filter').onchange=commons;
$('agent').onchange=()=>{focusId=+$('agent').value;selected=-1;render()};
$('life').onclick=e=>{let a=find(s,focusId);if(a.life.length)seek(a.start+Math.min(a.life.length,1+Math.floor(a.life.length*e.offsetX/$('life').clientWidth)))};
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;let d=b.dataset;
 if(d.pool!==undefined){poolFocus=+d.pool;$('filter').selectedIndex=0;commons();$('ledger').scrollIntoView({block:'center'})}
 if(d.agent||d.day){
  focusId=+(d.agent||d.id)||1;selected=d.cell===undefined?-1:+d.cell;
  if(d.day){seek(+d.day);focusId=+(d.agent||d.id)||1}
  $('layer').selectedIndex=5;tab(0);$('map').scrollIntoView({block:'center'})
 }
});
function twins(){
 $('twins').hidden=$('pairPlot').hidden=$('pairCSV').disabled=!other;
 if(!other){$('delta').textContent='Выберите изменение и запустите сравнение.';return}
 $('delta').textContent=(JSON.stringify(s.c)===JSON.stringify(other.c)?'Условия совпадают. ':'')+'А − Б · жителей '+(s.pop.length-other.pop.length)+' · рационов '+(s.meals-other.meals)+' · успешных цепочек '+(sum(s.passed)-sum(other.passed));
 if(!$('mini0'))$('twins').innerHTML=[0,1].map(i=>'<div class="panel"><h2 id="label'+i+'"></h2><canvas id="mini'+i+'" width="1280" height="760"></canvas><div id="miniStats'+i+'"></div></div>').join('');
 [s,other].forEach((v,i)=>{
 $('label'+i).textContent=i?'Б · '+labels[arm]:'А · №'+s.c.seed;
 paint(v,$('mini'+i).getContext('2d'),0,true);
 $('miniStats'+i).innerHTML='<small>'+modes[v.c.mode]+' · '+policies[v.c.policy]+'</small><p>Жители '+v.pop.length+' · амбары '+v.pools.length+' · помощь '+v.aid+'</p><p>Рационы '+v.meals+' · пропуски '+(v.peopleDays?pct(1-v.meals/v.peopleDays):'—')+'</p>'
 });graph(true)
}
$('pair').onclick=()=>{pause();arm=$('variant').value;other=run({...s.c,...design.arms[arm]},s.t);twins()};
$('pairMetric').onchange=twins;
function seek(day){
 pause();if(day<s.t){s=world(s.c);if(other)other=world(other.c);$('agent').dataset.n=''}
 advance(day-s.t)
}
$('scrub').oninput=e=>$('time').textContent='День '+e.target.value;
$('scrub').onchange=e=>seek(+e.target.value);
$('back').onclick=()=>seek(Math.max(0,s.t-30));$('year').onclick=()=>{pause();advance(120)};
function reset(v){
 pause();s=v;other=null;arm='';poolFocus=0;furthest=s.t;selected=-1;focusId=1;$('agent').dataset.n='';setup();render()
}
$('reset').onclick=()=>seek(0);
function tab(i){
 pause();page=i;$('dock').hidden=i>3;
 document.querySelectorAll('section').forEach((a,j)=>a.hidden=i!==j);
 document.querySelectorAll('nav button').forEach((a,j)=>a.classList.toggle('active',i===j));render()
}
document.querySelectorAll('nav button').forEach((a,i)=>a.onclick=()=>{if(i===1)poolFocus=0;tab(i)});
const dump=(name,r)=>r.length?download(name+'-'+s.c.seed+'.csv',csv(r)):alert('В этом мире ещё нет записей');
$('eventsCSV').onclick=()=>dump('communities',s.events);
$('routesCSV').onclick=()=>dump('routes',s.routes);
$('csv').onclick=()=>dump('valley-II',s.history.map(h=>({...s.c,...h})));
$('pairCSV').onclick=()=>dump('comparison',[s,other].flatMap((v,i)=>v.history.map(h=>({world:i?'B':'A',...v.c,...h}))));
$('save').onclick=()=>{pause();download('valley-II-'+s.c.seed+'-'+s.t+'.json',JSON.stringify({version:2,c:s.c,day:s.t,focusId,arm,furthest}))};
$('load').onclick=()=>{pause();$('file').click()};
$('file').onchange=async e=>{
 try{
 let data=JSON.parse(await e.target.files[0].text()),{c,version,day}=data;
 if(version===1){alert('Это мир первой версии. Откройте его в оригинальном Valley.html из папки legacy.');return}
 if(version!==2||!Number.isSafeInteger(day)||day<0||!Number.isSafeInteger(data.furthest)||data.furthest<day||typeof c.mode!=='string'||!Object.hasOwn(modes,c.mode)||typeof c.policy!=='string'||!Object.hasOwn(policies,c.policy)||c.lock!==12||typeof data.arm!=='string'||data.arm&&!Object.hasOwn(design.arms,data.arm))throw Error();
 for(let [k,[,min,max]] of Object.entries({...nums,seed:['',0,4294967295],ban:['',-1,2]}))if(!Number.isInteger(c[k])||c[k]<min||c[k]>max)throw Error();
 if(data.furthest>5000&&!confirm('Файл содержит длинную историю. Продолжить?'))return;
 let v=world(Object.fromEntries(Object.keys(base).map(k=>[k,c[k]])));
 while(v.t<day)tick(v);
 reset(v);focusId=find(s,data.focusId)?.id||1;furthest=data.furthest;
 if(data.arm){arm=data.arm;$('variant').value=arm;other=run({...s.c,...design.arms[arm]},day)}
 tab(0)
 }catch{alert('Проверьте файл мира второй версии.')}finally{e.target.value=''}
};
function setup(){
 $('setup').textContent='А · '+modes[s.c.mode]+' · '+policies[s.c.policy]+' · первый seed '+s.c.seed+', затем +1. Б · изменение из списка, остальное совпадает.';
 rows=[];$('results').innerHTML=$('summary').innerHTML=$('progress').textContent='';$('out').disabled=true
}
$('ref').innerHTML=table(['Условия','Жители','Рационы','Пропуски, %','Помощь','Цепочки'],reference.map(r=>[labels[r.arm],r.pop,r.meals,r.miss,r.aid,r.passed]));
$('verdict').innerHTML='<h3>Ни один товар не прошёл весь тест</h3><p>В каждом наборе нужно 6 из 12 миров с охватом обоих берегов, 9 из 12 с большим числом рационов, чем при запрете, и средний выигрыш от 1 рациона на стартового жителя.</p>'+table(['Товар','Начало набора','Оба берега','Больше еды','Δ на жителя'],decisions.map(r=>[G[r.g],design.seedPanels[r.panel][0],r.bothBanks,r.moreMeals,r.meanExtraMealsPerFounder]));
$('batch').onclick=async()=>{
 if(busy){busy=false;$('batch').disabled=true;return}
 pause();setup();busy=true;$('batch').textContent='Остановить';
 let control=$('compare').value,N=+$('count').value,d=+$('days').value;
 for(let id of ['compare','count','days','settings','load'])$(id).disabled=true;
 for(let j=0;j<N&&busy;j++){
  for(let key of ['base',control]){
   let c={...s.c,...design.arms[key],seed:(s.c.seed+j)>>>0},v=world(c);
   while(v.t<d){
    for(let k=0;k<60;k++)tick(v);
    await new Promise(r=>setTimeout(r,0))
   }
   rows.push({arm:key,...c,...v.history.at(-1),...Object.fromEntries(G.map((g,i)=>['passBanks'+i,+evidence(v,i).pass]))})
  }
  $('progress').textContent='Готово пар '+(j+1)+' / '+N;
  $('results').innerHTML=table(['Условия','Seed','Жители','Рационы','Помощь','Цепочки'],rows.map(a=>[labels[a.arm],a.seed,a.pop,a.meals,a.aid,a.passed]));
  let diff=rows.filter((a,i)=>!(i%2)).map((a,i)=>a.meals-rows[2*i+1].meals);
  $('summary').textContent='Разница рационов А − Б · средняя '+(sum(diff)/diff.length).toFixed(2)+' · диапазон '+Math.min(...diff)+' … '+Math.max(...diff);
 }
 busy=false;$('batch').textContent='Сравнить';
 for(let id of ['compare','count','days','settings','load','batch','out'])$(id).disabled=false
};
$('out').onclick=()=>dump('paired',rows);setup();render();

$('familyCSV').onclick=()=>{
 const family=find(s,focusId).family;
 dump('family-'+family,[...s.pop,...s.archive].filter(a=>a.family===family).flatMap(a=>a.life.map((v,i)=>({family,id:a.id,parent:a.parent,day:a.start+i+1,x:x(v%1024),y:y(v%1024),member:+!!(v&1024),weak:+!!(v&2048)}))))
};
