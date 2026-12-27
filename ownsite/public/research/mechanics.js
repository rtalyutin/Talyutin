/* Капица 2.0 — pure SI mechanics and virtual instruments.
   No renderer, storage, timer or random state. This file is also run directly by the tests. */
(function (root, make) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = make();
  else root.Physics = make();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const G = 9.81, TIME_STEP = .01, TOL = .03, GAP = .02;
  const DATA = Object.freeze([.031,.123,.278,.499,.788,1.100,1.504,1.976]);
  const planets = Object.freeze({earth:9.81,moon:1.62,mars:3.71});
  const defaults = [
    {angle:8,model:'sphere',v0:0,gates:[.5,1,1.5,2]},
    {angle:5,length:2,rate:.02,scale:.001,mode:'manual'},
    {v0:.8,acc:.6,dt:.5,scale:.01},
    {planet:'earth',height:6,ratio:.25,mass:4},
    {speed:1.5,throw:0,height:1.6},
    {mass:2,force:3,brake:0,pulse:1}
  ];
  const spec = [
    {angle:[1,13,.1],model:['sphere','block'],v0:[0,.8,.1]},
    {angle:[2,10,.5],length:[.5,2,.125],rate:[.01,.04,.01],scale:{values:[.001,.005,.01]},mode:['manual','auto']},
    {v0:[.4,1.6,.1],acc:[0,.8,.1],dt:{values:[.25,.5,1]},scale:{values:[.01,.05,.1]}},
    {planet:Object.keys(planets),height:[2,12,.5],ratio:{values:[.25,.5,1]},mass:{values:[.25,1,4]}},
    {speed:[-2,2,.25],throw:[-1.5,1.5,.25],height:[1,2,.2]},
    {mass:[1,4,.5],force:[0,4,.5],brake:[0,4,.5],pulse:{values:[.5,1,1.5]}}
  ];
  const clean = n => +n.toFixed(10);
  const clamp = (x,lo,hi) => Math.min(hi,Math.max(lo,x));
  const clone = o => JSON.parse(JSON.stringify(o));
  const rounded = (x,d) => clean(Math.sign(x)*Math.floor(Math.abs(x)/d+.5+1e-10)*d);
  const init = id => clone(defaults[id]);
  function validate(id,c) {
    if (!Number.isInteger(id) || id<0 || id>=spec.length || !c || typeof c!=='object' ||
        Object.keys(c).sort().join()!==Object.keys(defaults[id]).sort().join()) return false;
    for (const [k,v] of Object.entries(spec[id])) {
      const o=c[k];
      if (!Array.isArray(v)) { if (!v.values.includes(o)) return false; }
      else if (typeof v[0]==='string') { if (!v.includes(o)) return false; }
      else if (!Number.isFinite(o) || o<v[0] || o>v[1] || Math.abs(rounded(o-v[0],v[2])-(o-v[0]))>1e-8) return false;
    }
    if(id===0) {
      const gs=c.gates;
      if(!Array.isArray(gs) || ![4,8].includes(gs.length) || gs.at(-1)!==(gs.length===4?2:1.976)) return false;
      if(gs.some((x,i)=>!Number.isFinite(x) || x-(gs[i-1]||0)<GAP-1e-8 || Math.abs(x-rounded(x,.001))>1e-8)) return false;
    }
    if(id===5 && c.brake>c.force) return false;
    return true;
  }
  function acceleration(angle,model) {
    return G*Math.sin(angle*Math.PI/180)/(model==='sphere'?1+2/5:1);
  }
  // Rationalized root avoids cancellation for small acceleration. Speeds are nonnegative here.
  const arrival = (s,v,a) => s===0 ? 0 : 2*s/(v+Math.sqrt(v*v+2*a*s));
  const displacement = (v,a,t) => v*t+.5*a*t*t;
  function motion(id,c,t) {
    if(id<=1) {
      const a=acceleration(c.angle,c.model||'sphere'),v=c.v0||0;
      return {x:displacement(v,a,t),v:v+a*t,a};
    }
    if(id===2) return {x:displacement(c.v0,c.acc,t),v:c.v0+c.acc*t,a:c.acc};
    if(id===3) {
      const g=planets[c.planet],s=.5*g*t*t;
      return {x:Math.min(c.height,s),y:Math.min(c.height*c.ratio,s),a:g};
    }
    if(id===4) return {x:(c.speed+c.throw)*t,car:c.speed*t,relative:c.throw*t,fall:.5*G*t*t};
    const a=(c.force-c.brake)/c.mass, u=Math.min(t,c.pulse);
    return {x:displacement(.5,a,u)+(.5+a*u)*(t-u),v:.5+a*u,a:t<c.pulse?a:0};
  }
  function events(id,c) {
    if(id===0) return c.gates.map(s=>arrival(s,c.v0,acceleration(c.angle,c.model)));
    if(id===1) return [arrival(c.length,0,acceleration(c.angle,'sphere'))];
    if(id===2) return Array.from({length:Math.round(2/c.dt)},(_,i)=>c.dt*(i+1));
    if(id===3) return [c.height*c.ratio,c.height].map(h=>Math.sqrt(2*h/planets[c.planet]));
    if(id===4) return [Math.sqrt(2*c.height/G)];
    return [.5,1,1.5,2,2.5];
  }
  function slopeMeasurement(c) {
    const times=events(0,c).map(t=>rounded(t,TIME_STEP)),n=times.length, period=times.at(-1)/n;
    const rows=times.map((t,i)=>({
      i:i+1,s:c.gates[i],ds:clean(c.gates[i]-(c.gates[i-1]||0)),t,dt:clean(t-(times[i-1]||0)),
      phase:clean(t-period*(i+1)),ratio:c.gates[i]/c.gates[0]
    }));
    const maxDev=clean(Math.max(...rows.map(r=>Math.abs(r.dt-period))));
    const delta=clean(rows.at(-1).dt-rows[0].dt);
    const empiricalP=Math.log(rows.at(-1).s/rows[0].s)/Math.log(times.at(-1)/times[0]);
    return {rows,period,maxDev,delta,empiricalP,even:maxDev<=TOL,
      answer:Math.abs(delta)<=TOL?'equal':(delta>0?'longer':'shorter')};
  }
  function read(id,c,stop=null) {
    const es=events(id,c),end=es.at(-1),tt=rounded(end,TIME_STEP);
    if(id===0) return slopeMeasurement(c);
    if(id===1) {
      const actual=c.mode==='auto'?end:(stop===null?end+1.5:clamp(stop,0,end+1.5));
      const mass=rounded(c.rate*actual,c.scale),t=clean(mass/c.rate);
      return {mass,t,tt,actual,delay:clean(actual-end),error:clean(t-tt),half:c.scale/(2*c.rate),answer:t};
    }
    if(id===2) {
      let last=0;
      const rows=es.map(t=>{
        const x=rounded(motion(id,c,t).x,c.scale),dx=clean(x-last);
        last=x; return {t,x,dx,v:clean(dx/c.dt),mid:t-c.dt/2};
      });
      return {rows,answer:last,mean:last/end,half:c.scale/2};
    }
    if(id===3) {
      const rows=[c.height*c.ratio,c.height].map((h,i)=>{
        const t=rounded(es[i],TIME_STEP);
        return {h,t,m:i===0?c.mass:1,g:2*h/(t*t),lo:2*h/(t+.005)**2,hi:2*h/(t-.005)**2};
      });
      return {rows,tt,answer:tt,ratio:tt/rows[0].t,half:.005};
    }
    if(id===4) {
      const z=motion(id,c,end);
      const ground=rounded(z.x,.01),car=rounded(z.car,.01);
      return {ground,car,relative:clean(ground-car),tt,answer:clean(ground-car),half:.01};
    }
    const rows=[0,...es].map(t=>{const z=motion(id,c,t);return {t,x:rounded(z.x,.01),v:rounded(z.v,.01),force:t<c.pulse?clean(c.force-c.brake):0};});
    const v=rows.at(-1).v;
    return {rows,answer:v,acc:clean((v-rows[0].v)/c.pulse),half:.005};
  }
  function stats(series) {
    const n=series.length;
    if(!n) return {n:0,mean:null,sd:null,se:null};
    const mean=series.reduce((a,b)=>a+b,0)/n;
    const sd=n>1?Math.sqrt(series.reduce((a,b)=>a+(b-mean)**2,0)/(n-1)):null;
    return {n,mean,sd,se:n>1?sd/Math.sqrt(n):null};
  }
  const range=(g,i)=>[clean((g[i-1]||0)+GAP),clean(g[i+1]-GAP)];
  function move(g,i,pos) {
    if (i<0 || i>=g.length-1 || !Number.isFinite(pos)) return g;
    const [lo,hi]=range(g,i);
    g[i]=clamp(rounded(pos,.001),lo,hi);
    return g;
  }
  return {G,DATA,planets,TIME_STEP,TOL,GAP,init,validate,clone,clean,clamp,rounded,acceleration,arrival,displacement,motion,events,read,range,move,stats};
});

;

'use strict';
const Stage = (()=>{
  const P=Physics;
  const n=(v,d=2)=>Number(v).toFixed(d).replace('.',',').replace('-','−');
  const fixed=(v,d=2)=>n(v,d).replace(/,?0+$/,'').replace(/,$/,'')||'0';
  const loop=(count,f)=>Array.from({length:count},(_,i)=>f(i)).join('');
  const attr=(sel,k,v)=>{const a=document.querySelector('#stage '+sel);if(a)a.setAttribute(k,v);};
  const move=(sel,x,y,rot=0)=>attr(sel,'transform',`translate(${x} ${y}) rotate(${rot})`);
  const line=(x,y,u,v,s='#587675',w=1,other='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${s}" stroke-width="${w}" ${other}/>`;
  const label=(x,y,t,cls='',anchor='middle')=>`<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  function grad(id,colors,isVertical=false) {
    return `<linearGradient id="${id}" ${isVertical?'x2="0%" y2="100%"':''}>${colors.map((z,i)=>`<stop offset="${100*i/(colors.length-1)}%" stop-color="${z}"/>`).join('')}</linearGradient>`;
  }
  const defs=`<defs>
    ${grad('walnut',['#884827','#b66b3a','#d69453','#f0b879','#ca8446','#a85e30','#76462b'],true)}
    ${grad('woodtop',['#d8a161','#ecc489','#f9d69b','#d8924f'],true)}
    ${grad('gold',['#7e4920','#cf8c3b','#ffe39b','#efba5c','#bb762e','#834824','#e2a353'])}
    ${grad('bronze',['#542e18','#95572b','#df983e','#ffda7d','#fff3bd','#e0a044','#ac6021','#643819','#dfa558'])}
    ${grad('rim',['#ffdf84','#be7724','#99522d','#5f3216'],true)}
    ${grad('iron',['#183a3e','#355653','#6a918a','#233e42','#102731','#4f726c'])}
    ${grad('cast',['#769590','#355f5c','#244347','#143033'],true)}
    ${grad('steel',['#6b736c','#c9d8d0','#fcfff4','#b9cac3','#747d77','#44544e','#aab9ae'])}
    ${grad('carpaint',['#4d8c86','#2c6764','#154846','#0d3635'],true)}
    ${grad('redpaint',['#f28752','#ca4727','#9e331b'],true)}
    ${grad('glass',['#688f89','#cedfda','#f7fcfc','#8aafa8','#b9d1c9','#658a89'])}
    ${grad('water',['#98d7d2','#4daaa9','#2c8385'],true)}
    ${grad('window',['#faf8ed','#dde6dd','#c2d5ce'],true)}
    <radialGradient id="redball" cx="30%" cy="22%" r="81%">
      <stop stop-color="#fff5ce"/><stop offset=".09" stop-color="#ffa974"/><stop offset=".24" stop-color="#ff7240"/><stop offset=".58" stop-color="#df4922"/><stop offset=".84" stop-color="#9b2b15"/><stop offset="1" stop-color="#5a291b"/>
    </radialGradient>
    <radialGradient id="tealball" cx="31%" cy="20%" r="82%">
      <stop stop-color="#fff"/><stop offset=".2" stop-color="#7ebbb1"/><stop offset=".55" stop-color="#387e76"/><stop offset=".9" stop-color="#16423e"/><stop offset="1" stop-color="#122d2d"/>
    </radialGradient>
    <radialGradient id="shade"><stop stop-color="#391b08" stop-opacity=".42"/><stop offset="1" stop-color="#51341b" stop-opacity="0"/></radialGradient>
    <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(31)">
      <path d="M0 0 V6" stroke="#527b77" opacity=".34" stroke-width="1.4"/>
    </pattern>
    <marker id="arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0 L6 3 L0 6 Z" fill="#466f6e"/></marker>
    <marker id="warm" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto"><path d="M0 0 L5 3 L0 6 Z" fill="#be4224"/></marker>
  </defs>`;
  const shadow=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#shade)"/>`;
  const screw=(x,y,r=4)=>`<g transform="translate(${x} ${y})"><circle r="${r+1}" fill="#462c19"/><circle r="${r}" fill="url(#gold)" stroke="#ffdb99" stroke-width=".7"/><path d="M${-r*.64} ${-r*.44} L${r*.64} ${r*.44}" stroke="#4e3620" stroke-width="1.1"/></g>`;
  const ball=(x,y,r=20,color='redball',id='ball')=>`<g id="${id}" transform="translate(${x} ${y})">
    <g transform="scale(${r/20})">
    <circle r="20" fill="url(#${color})" stroke="${color==='redball'?'#842b16':'#143733'}" stroke-width=".9"/>
    <path d="M-17 5 Q-11 20 5 17 Q-12 22 -17 5" fill="#ffe2aa" opacity=".34"/>
    <ellipse cx="-8" cy="-12" rx="6.8" ry="3.1" fill="#fffdf3" opacity=".76" transform="rotate(-32 -8 -12)"/>
    <g id="${id}Mark"><circle r="2" cx="10" cy="5" fill="#461707" opacity=".42"/><circle r=".8" cx="9.5" cy="6.5" fill="#ffd7ad" opacity=".68"/></g>
    </g></g>`;
  const foot=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">
    ${shadow(3,2,56,6)}
    <path d="M-29 -6 L-24 -12 L-12 -14 L-9 -24 H9 L12 -14 L24 -12 L29 -6Z" fill="url(#cast)" stroke="#152f30"/>
    <rect x="-32" y="-7" width="64" height="7" rx="2" fill="url(#cast)" stroke="#142d2e"/>
    <path d="M-30 -6 H30 M-22 -11 H-12" stroke="#98aaa0"/>
    <path d="M-26 -1H-18 M18 -1H26" stroke="#162b28" stroke-width="5"/>
  </g>`;
  function plank(w,div=100) {
    return `<g>
    <rect x="-26" y="0" width="${w+52}" height="28" rx="3" fill="url(#walnut)" stroke="#58351e" stroke-width="1.5"/>
    ${loop(9,i=>`<path d="M-23 ${3+i*2.7} q${w*.08} ${Math.sin(i)*4} ${w*.19} 0 t${w*.25} 0 t${w*.3} 0 T${w+23} ${3+i*2.7}" stroke="${i%3?'#572d12':'#fff1c1'}" fill="none" opacity=".23" stroke-width=".8"/>`)}
    <path d="M-25 23H${w+25}V27H-25Z" fill="#7e4322" opacity=".68"/>
    <rect x="-27" y="-1" width="${w+54}" height="5" rx="2" fill="url(#woodtop)" stroke="#653919"/>
    <path d="M-23 0H${w+24}" stroke="#fff0b0"/>
    <rect x="-3" y="6" width="${w+6}" height="12" rx="1" fill="#fee2a6" stroke="#935729" stroke-width=".7"/>
    ${loop(div+1,i=>line(i*w/div,6,i*w/div,i%10===0?17:i%5===0?14:10,'#4e341c',i%5===0?1.35:.85))}
    ${[-17,w+17].map(x=>screw(x,13,4.7)).join('')}
    </g>`;
  }
  function bell(x,y,k=1) {
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M-4 -28 Q-6 -38 0 -38 Q6 -38 4 -28" fill="none" stroke="#764721" stroke-width="3"/>
      <circle r="4.3" cy="0" fill="url(#bronze)" stroke="#4d331d" stroke-width="1.3"/>
      <path d="M-19 -5 C-9 -12 -16 -29 -3 -31 L3 -31 C16 -29 9 -12 19 -5Z" fill="url(#bronze)" stroke="#5d3c1d" stroke-width="1.25"/>
      <path d="M-11 -18 Q0 -15 11 -18 M-13 -11 Q0 -9 13 -11" stroke="#744019" fill="none" opacity=".56"/>
      <path d="M-11 -16 Q0 -14 11 -16 M-13 -9 Q0 -7 13 -9" stroke="#fff3ab" fill="none" opacity=".7"/>
      <rect x="-20.5" y="-6" width="41" height="5.6" rx="2.8" stroke="#613512" fill="url(#bronze)" stroke-width="1.2"/>
      <rect x="-6" y="-32" width="12" height="4" rx="2" fill="url(#gold)" stroke="#74411a"/>
      <path d="M-5 -25 L-6 -20 M-8 -14 L-9 -11" stroke="white" opacity=".74" stroke-width="2.5" stroke-linecap="round"/>
    </g>`;
  }
  const W=708;
  function geometry(c) {
    const A=c.angle*Math.PI/180;
    return {start:76,y:268-W*Math.tan(A),A,w:W/Math.cos(A),L:c.gates.at(-1)};
  }
  function gate(c,i,picked) {
    const {w,L}=geometry(c),g=c.gates, x=w*g[i]/L, small=g.length>4, locked=i===g.length-1;
    const k=small?.69:1, chosen=i===picked, raised=small?((i%2===0)?-34:0):0;
    const col=chosen?'#bc4323':'#265b57';
    return `<g data-gate="${i}" transform="translate(${x} 0) rotate(${-c.angle})" class="gate${chosen?' selected':''}${locked?' locked':''}">
      <title>${locked?'Финиш':'Струна '+(i+1)} · ${n(g[i],3)} м</title>
      <rect x="-25" y="${raised-121}" width="50" height="${119-raised}" fill="transparent"/>
      <path d="M0 -3V${raised-54}" stroke="#364b45" stroke-width="1.4"/>
      <path d="M0 -39V${raised-68}m0 -3 V${raised-86}" stroke="#4b4030" stroke-width="2.3"/>
      <path d="M1 -40V${raised-89}" stroke="#e9b05d" stroke-width="1"/>
      <g transform="translate(0 ${raised-42})">
        <circle class="wave" r="31" cy="-14" fill="#f3a133" opacity="0"/>
        <g class="clang">${bell(0,0,k)}</g>
        <path class="echo" d="M-24 -24 q-10 10 -1 20 M24 -24 q10 10 1 20 M-30 -27 q-11 12 -3 25 M30 -27 q11 12 3 25" stroke="#b53f1a" fill="none" opacity="0" stroke-width="2.5"/>
      </g>
      <g transform="translate(0 ${raised-98})">
        ${chosen?'<path d="M-23 0 l-6 -4 v8z M23 0 l6 -4 v8z" fill="#b53d19"/>':''}
        <circle r="15.8" cy="1" fill="#625434" opacity=".2"/>
        <circle r="15.7" fill="${locked?'#f8f6ea':col}" stroke="${locked?'#365d56':'#fff9ec'}" stroke-width="1.8"/>
        ${label(0,5.6,i+1,locked?'gn ink':'gn white')}
      </g>
      <g transform="rotate(${c.angle})">
        <rect x="-5.5" y="-3" width="11" height="8" rx="2" fill="${col}" stroke="#16382e"/>
        <path d="M-5 5 L5 5 L0 12Z" fill="${col}"/>
      </g>
    </g>`;
  }
  function ramp(c,sel) {
    const {start:x,y,w,A,L}=geometry(c),dy=268-y;
    const r=Math.min(w*.33,85/Math.sin(A));
    const h=Math.max(16,310-y-31);
    return `<g>
    ${line(20,312,838,312,'#869590',1.3)}
    <rect x="20" y="313" width="818" height="7" fill="url(#hatch)"/>
    ${shadow(405,310,399,11)}
    <g transform="translate(${x} 0)">
      <rect x="-8" y="${y+12}" width="16" height="${h}" fill="url(#iron)" stroke="#183735"/>
      ${loop(Math.max(0,Math.floor((268-y)/4)),i=>line(-8,y+28+i*4,8,y+28+i*4,'#d3c194',.9))}
      <rect x="-14" y="${y+27}" width="28" height="11" rx="2" stroke="#62391f" fill="url(#gold)"/>
      <rect x="-12" y="265" width="24" height="35" rx="3" stroke="#16352f" fill="url(#iron)"/>
      <rect x="-15" y="263" width="30" height="8" rx="2" fill="url(#gold)" stroke="#613920"/>
      <path d="M-11 279H-35" stroke="#1b3532" stroke-width="5"/>
      <rect x="-37" y="269" width="9" height="21" rx="3" fill="url(#bronze)" stroke="#583a1a"/>
      ${foot(0,310,1.08)}
    </g>
    ${foot(784,310,1.08)}
    ${dy>57?`<g transform="translate(784 298)">
    ${line(-675,0,0,0,'#527c77',1.1,'stroke-dasharray="6 5"')}
    <path d="M${-r} 0 A${r} ${r} 0 0 1 ${-r*Math.cos(A)} ${-r*Math.sin(A)}" fill="none" stroke="#345f59" stroke-width="1.6"/>
    ${label(-r-36,-r*Math.sin(A)/2+5,fixed(c.angle,1)+'°','dimension')}
    </g>`:''}
    <g transform="translate(${x} ${y}) rotate(${c.angle})">
      ${plank(w,100)}
       ${dy>57?`<g transform="translate(${w*.30} 50)">
      ${line(-93,-5,-59,-5,'#527c77',1.25)}${line(59,-5,93,-5,'#527c77',1.25)}
      ${label(0,1,'L = '+n(L,L===2?2:3)+' м','dimension')}</g>`:''}
      <g id="traveller">
      ${shadow(7,-1,34,5)}
      ${c.model==='sphere'?ball(0,-24,23):`<g transform="translate(-24 -33)">
        <rect width="48" height="32" rx="4" fill="url(#redpaint)" stroke="#84240e" stroke-width="1.4"/>
        <path d="M4 3H44 M2 29 H46" stroke="#fcc49e" stroke-width="1.6"/>
        ${screw(9,16,3.8)}${screw(39,16,3.8)}
        </g>`}
      </g>
    </g>
    ${dy<=57?label(430,47,'L = '+n(L,L===2?2:3)+' м   ·   '+fixed(c.angle,1)+'°','dimension'):''}
    ${screw(784,286,9)}
    <g transform="translate(${x} ${y}) rotate(${c.angle})" id="gates">${c.gates.map((_,i)=>gate(c,i,sel)).join('')}</g>
    </g>`;
  }
  return {ramp,gate,geometry,defs,plank,foot,screw,ball,shadow,line,label,move,attr,n,fixed,loop,bell};
})();


const Illustrations=(()=>{
  const {ramp,gate,geometry,defs,plank,foot,screw,ball,shadow,line,label,move,attr,n,fixed,loop,bell}=Stage;
  const P=Physics;
  const guide=(x,y,u,v)=>line(x,y,u,v,'#537973',1.2,'stroke-dasharray="5 5"');
  function clock(c) {
    const A=c.angle*Math.PI/180, w=418/Math.cos(A),y=242-418*Math.tan(A);
    return `<g>
      ${line(30,311,824,311,'#627e78',1.4)}
      <rect x="30" y="312" width="794" height="9" fill="url(#hatch)"/>
      ${shadow(272,311,243,9)}
      ${[69,487].map((x,i)=>`<rect x="${x-9}" y="${i?265:y+24}" width="18" height="${i?32:277-y}" fill="url(#iron)"/>${foot(x,309)}`).join('')}
      <g transform="translate(69 ${y}) rotate(${c.angle})">
        ${plank(w,60)}
        <g id="traveller">${shadow(2,-1,28,5)}${ball(0,-20,19)}</g>
        ${line(w,0,w,-39,'#314845',1.7)}
        <g class="gate" transform="translate(${w} -39) rotate(${-c.angle})">
          ${line(0,-34,0,-88,'#314845',2)}
          ${bell(0,0,1.15)}
          <path class="echo" d="M-29 -28 q-10 12 -1 24 M29 -28 q10 12 1 24" fill="none" stroke="#be4320" opacity="0" stroke-width="3"/>
        </g>
        ${label(w/2,58,fixed(c.length,3)+' м','dimension')}
      </g>
      ${label(278,94,'Дорожка  ·  '+fixed(c.angle,1)+'°','dimension')}
      <g transform="translate(692 0)">
        ${shadow(5,309,134,9)}
        <rect x="-100" y="53" width="15" height="243" fill="url(#iron)" stroke="#172f29"/>
        ${foot(-93,308,.86)}
        <path d="M-93 73 H-22" stroke="#2c4741" stroke-width="9"/>
        <path d="M-93 71 H-22" stroke="#849e8f" stroke-width="1.5"/>
        <rect x="-69" y="36" width="139" height="64" rx="14" fill="url(#bronze)" stroke="#573713" stroke-width="1.7"/>
        <path d="M-68 53 H68 M-68 85 H68" stroke="#613311" stroke-width="3"/>
        <path d="M-68 55 H68 M-68 87 H68" stroke="#ffedb9" stroke-width="1"/>
        <rect x="-60" y="57" width="120" height="25" rx="4" fill="#faecca" stroke="#573619"/>
        ${label(0,75,n(c.rate)+' кг/с','dimension')}
        <rect x="-8" y="100" width="16" height="26" fill="url(#gold)" stroke="#784420"/>
        <g id="tap" transform="translate(0 110) rotate(-52)"><rect x="-4" y="-3" width="36" height="6" rx="3" fill="url(#redpaint)" stroke="#7d3219"/>${screw(0,0,5)}</g>
        <rect id="jet" x="${-c.rate*100-1}" width="${2+c.rate*200}" y="126" height="120" fill="#398888" opacity="0"/>
        <rect x="-56" y="155" width="112" height="96" rx="7" stroke="#568883" fill="url(#glass)" fill-opacity=".29" stroke-width="2"/>
        <rect x="-54" y="248" width="108" height="0" id="water" fill="url(#water)" rx="3"/>
        <path d="M-61 155 H61 M-61 157 H61" stroke="#457671" stroke-width="1.8"/>
        <path d="M-47 163V242" stroke="white" opacity=".8" stroke-width="5"/>
        ${loop(10,i=>line(52,164+i*8,i%2?40:32,164+i*8,'#2c5a58',1.5))}
        <rect x="-81" y="252" width="162" height="9" fill="url(#rim)" rx="3" stroke="#54311d"/>
        <rect x="-78" y="263" width="156" height="44" rx="7" fill="url(#cast)" stroke="#173630"/>
        <rect x="-54" y="270" width="108" height="29" rx="3" fill="#e1ead5" stroke="#0a2624"/>
        <text id="balance" class="dimension" text-anchor="middle" y="291">0,000 кг</text>
      </g>
    </g>`;
  }
  function wheel(x,y) {
    return `<g transform="translate(${x} ${y})">
      <circle r="18" fill="#173130"/><circle r="14" fill="url(#steel)" stroke="#a3a99d"/>
      <circle r="10.5" fill="#2c4844" stroke="#183333"/>
      <g class="spokes">${loop(5,i=>`<path d="M0 0 V-10" stroke="#98aea6" stroke-width="3.3" transform="rotate(${72*i})"/>`)}${screw(0,0,5)}</g></g>`;
  }
  function trackLength(id,c) {
    if(id===2) return 5;
    return Math.max(3,Math.ceil(P.motion(5,c,2.5).x+.25));
  }
  function cart(id,c) {
    const active=id===5, extent=trackLength(id,c),s=684/extent;
    const es=P.events(id,c);
    return `<g>
      ${line(21,302,838,302,'#55736f',1.3)}
      <rect x="21" y="303" width="817" height="8" fill="url(#hatch)"/>
      ${shadow(410,302,408,11)}
      ${[82,775].map(x=>`<path d="M${x-10} 247 h20 v39 h-20z" fill="url(#iron)"/>${foot(x,300)}`).join('')}
      <g transform="translate(87 228)">
        <rect x="-59" y="-3" width="804" height="7" fill="url(#steel)" stroke="#283832"/>
        <rect x="-58" y="3" width="801" height="39" rx="4" fill="url(#walnut)" stroke="#754325"/>
        <rect x="-8" y="5" width="701" height="32" fill="#ffebba" stroke="#96592b"/>
        ${loop(10*extent+1,i=>line(i*s*.1,5,i*s*.1,i%10===0?18:i%5===0?15:11,'#54361c',i%5===0?1.5:1))}
        ${loop(extent+1,i=>label(i*s,33,i,'tick'))}${label(714,32,'м','tick')}
        ${screw(-32,21,6)}${screw(732,21,6)}
        ${[0,...es].map((t,i)=>`<g class="trace" opacity="${i?0:1}" transform="translate(${s*P.motion(id,c,t).x} 0)">
          ${line(0,-6,0,-119,'#356f65',1.4,'stroke-dasharray="4 4"')}
          <circle cy="-123" r="5" fill="#1e6860" stroke="#fff9ee" stroke-width="2"/>
        </g>`).join('')}
        <g id="traveller">
          ${shadow(0,-3,66,8)}
          ${wheel(-31,-22)}${wheel(31,-22)}
          <rect x="-53" y="-57" width="106" height="25" rx="5" fill="url(#carpaint)" stroke="#11312e" stroke-width="1.6"/>
          <path d="M-50 -54H50 M-49 -36H49" stroke="#74a39a" stroke-width="1.4"/>
          ${screw(-41,-44,4)}${screw(41,-44,4)}
          ${active?`<rect x="-36" y="-86" width="72" height="28" rx="4" fill="url(#bronze)" stroke="#713e20"/>
              <rect x="-28" y="-82" width="56" height="20" rx="3" fill="#fff0c8"/>
              ${label(0,-67,fixed(c.mass,1)+' кг','tick')}`:`<path d="M-13 -57 L-8 -72H8 L13 -57Z" fill="url(#iron)"/>
              <circle r="8" cy="-77" fill="url(#redball)" stroke="#96381f"/>`}
          <path d="M0 -34 V-9" stroke="#82331c" stroke-width="2"/>
          <path d="M-6 -15 H6 L0 -3Z" fill="#c64722"/>
        </g>
      </g>
      ${active?`<g id="arrows">
        ${line(434,69,434+47*c.force,69,'#be4224',4,c.force?'marker-end="url(#warm)"':'')}
        ${line(426,69,426-47*c.brake,69,'#466f6e',4,c.brake?'marker-end="url(#arrow)"':'')}
        <circle cx="430" cy="69" r="6" fill="#183c39"/>
        ${label(448,53,fixed(c.force,1)+' Н','dimension','start')}${label(410,53,fixed(c.brake,1)+' Н','dimension','end')}
      </g>
      <g id="coast" opacity="0">${label(430,73,'Силы сняты','dimension')}</g>`:
      `<g transform="translate(430 56)">
        <rect x="-80" y="-25" width="160" height="42" rx="9" fill="url(#cast)" stroke="#173e39"/>
        <rect x="-73" y="-19" width="146" height="29" rx="5" fill="#edf1db"/>
        ${label(-12,1,'Δt = '+fixed(c.dt)+' с','dimension')}
        <circle id="flash" cx="54" cy="-4" r="9" fill="#a6522a" stroke="#2a3c35" stroke-width="2"/>
      </g>`}
    </g>`;
  }
  return {clock,wheel,trackLength,cart,guide};
})();


const Scene=(()=>{
  const {ramp,gate,geometry,defs,plank,foot,screw,ball,shadow,line,label,move,attr,n,fixed,loop,bell}=Stage;
  const {clock,wheel,trackLength,cart,guide}=Illustrations;
  const P=Physics;
  function fall(c) {
    return `<g>
    ${line(55,314,806,314,'#547773',1.3)}
    <rect x="55" y="315" width="751" height="9" fill="url(#hatch)"/>
    ${shadow(430,312,374,9)}
    ${[c.ratio,1].map((r,i)=>{
      const h=c.height*r,b=287-r*198;
      return `<g transform="translate(${i?589:271} 0)">
        <rect x="-84" y="32" width="168" height="270" rx="34" fill="url(#glass)" fill-opacity=".29" stroke="#71938c" stroke-width="2"/>
        <rect x="-70" y="46" width="141" height="247" rx="28" fill="#fffffc" fill-opacity=".46"/>
        <path d="M-60 61 V264" stroke="white" opacity=".8" stroke-linecap="round" stroke-width="6"/>
        <path d="M72 63 V271" stroke="#46746f" opacity=".33" stroke-linecap="round" stroke-width="3"/>
        <rect x="-88" y="24" rx="7" width="176" height="26" fill="url(#cast)" stroke="#123735"/>
        ${screw(-70,37,5)}${screw(70,37,5)}
        ${label(0,43,(i?'Б  ·  1':'А  ·  '+fixed(c.mass))+' кг','white dimension')}
        <rect x="-89" y="287" width="178" height="24" rx="3" fill="url(#cast)" stroke="#16423a"/>
        <rect x="-70" y="287" width="140" height="6" rx="1" fill="url(#rim)" class="pad"/>
        ${screw(-77,299)}${screw(77,299)}
        <rect x="-53" y="59" width="17" height="228" rx="4" fill="#ffe6aa" stroke="#a56f3c"/>
        ${loop(21,j=>line(-53,287-j*9.9,j%5===0?-38:-45,287-j*9.9,'#744920',j%5===0?1.5:1))}
        ${guide(-35,b,57,b)}
        ${line(105,b,105,287,'#466f6e',1.5,'marker-start="url(#arrow)" marker-end="url(#arrow)"')}
        ${label(118,(287+b)/2+5,fixed(h,3)+' м','dimension','start')}
        ${ball(8,b-15,15,i?'redball':'tealball','fall'+i)}
        <g class="fallTrace"></g>
      </g>`;
    }).join('')}
    ${label(430,190,'Вакуум','dimension')}</g>`;
  }
  function train(c) {
    return `<g>
      <g id="outside">
      ${loop(10,i=>`<g transform="translate(${i*127-164} 0)">
        <path d="M0 254V117L36 89L73 117V254 M73 254V${60+i%3*20}H125V254" fill="#dbe4db" stroke="#92aba4" stroke-width="1.5"/>
        <path d="M-4 118L36 85L77 118 M69 ${60+i%3*20}H128" stroke="#749790" stroke-width="5" fill="none"/>
        ${loop(4,j=>`<rect x="${10+j*30}" y="132" width="18" height="34" rx="6" fill="#afcbc2" stroke="#93aca3"/>`)}
      </g>`)}
      <rect x="-123" y="244" width="1180" height="58" fill="#e2dbbc" stroke="#b49e7c"/>
      ${loop(32,i=>`<path d="M${-100+i*36} 244 v55 l18 -55" fill="#d2c8a9"/>`)}
      ${guide(430,24,430,330)}
      ${loop(17,i=>`<g transform="translate(${430+(i-8)*100} 0)">
      ${line(0,304,0,316,'#3f5b52',2)}${label(0,334,(i-8)+' м','tick')}</g>`)}
      </g>
      ${line(0,302,860,302,'#344e47',3)}
      <g id="car">
        ${shadow(0,300,196,10)}
        <rect x="-164" y="39" width="328" height="230" rx="13" fill="#fffdf3" fill-opacity=".81" stroke="#225750" stroke-width="8"/>
        <rect x="-174" y="18" width="348" height="24" rx="10" fill="url(#cast)" stroke="#143532"/>
        <path d="M-163 34H164" stroke="#bb904b" stroke-width="4"/>
        ${loop(3,i=>`<rect x="${-146+100*i}" y="60" width="92" height="160" fill="url(#window)" fill-opacity=".53" stroke="#95b3a5" stroke-width="2" rx="13"/>`)}
        ${[-121,-77,77,121].map(x=>wheel(x,282)).join('')}
        <rect x="-174" y="246" width="348" height="24" rx="5" fill="url(#carpaint)" stroke="#13312d" stroke-width="2"/>
        <rect x="-164" y="242" width="328" height="6" rx="1" fill="url(#gold)" stroke="#925124"/>
        ${screw(-160,258)}${screw(160,258)}
        ${loop(3,i=>label((i-1)*100,264,['−1','0','1'][i]+' м','tick white'))}
        ${guide(0,42,0,243)}
        ${line(-140,242-c.height*100,-140,239,'#537973',1.1,'marker-start="url(#arrow)" marker-end="url(#arrow)"')}
        ${label(-133,234-c.height*50,fixed(c.height,1)+' м','dimension','start')}
      </g>
      <path id="arc" fill="none" stroke="#b43d21" stroke-dasharray="3 7" stroke-width="3.2" stroke-linecap="round"/>
      ${ball(430,232-c.height*100,10)}
      </g>`;
  }
  function draw(id,c,sel=0) {
    const body=[()=>ramp(c,sel),()=>clock(c),()=>cart(2,c),()=>fall(c),()=>train(c),()=>cart(5,c)][id]();
    return defs+body;
  }
  function pose(id,c,t,f='ground',flow=null) {
    const es=P.events(id,c),end=es.at(-1),u=Math.min(t,end),z=P.motion(id,c,u);
    if(id===0||id===1) {
      const px=id===0?geometry(c).w/geometry(c).L:418/(Math.cos(c.angle*Math.PI/180)*c.length);
      move('#traveller',px*z.x,0);
      attr('#ballMark','transform',`rotate(${px*z.x*180/(Math.PI*(id===0?23:19))})`);
      if(id===1) {
        const val=c.rate*(flow===null?0:Math.min(t,flow)),hh=val/.23*88,live=flow!==null&&t<flow;
        attr('#jet','opacity',live?.79:0);
        attr('#water','height',hh);attr('#water','y',248-hh);
        attr('#tap','transform',`translate(0 110) rotate(${live?0:-52})`);
        document.querySelector('#balance').textContent=n(P.rounded(val,c.scale),3)+' кг';
      }
    } else if(id===2||id===5) {
      const d=z.x*684/trackLength(id,c);
      move('#traveller',d,0);
      document.querySelectorAll('#stage .spokes').forEach(w=>w.setAttribute('transform',`rotate(${d/18*180/Math.PI})`));
      document.querySelectorAll('#stage .trace').forEach((w,i)=>w.setAttribute('opacity',!i||es[i-1]<=t?'1':'0'));
      if(id===5) {
        attr('#arrows','opacity',u<c.pulse?1:0);attr('#coast','opacity',u<c.pulse?0:1);
      }
    } else if(id===3) {
      [c.ratio,1].forEach((r,i)=>{
        const b=272-r*198,dy=(i===0?z.y:z.x)*198/c.height;
        move('#fall'+i,8,b+dy);
        const trace=document.querySelectorAll('#stage .fallTrace')[i];
        const ticks=Math.min(8,Math.floor(Math.min(t,es[i])*8/end));
        if(trace.dataset.n!==String(ticks)){
          trace.dataset.n=ticks;
          trace.innerHTML=loop(ticks,k=>`<circle cx="8" cy="${b+198*(k/8)**2}" r="2.6" fill="${i===0?'#26655f':'#bd4220'}" opacity=".55"/>`);
        }
      });
    } else if(id===4) {
      const trainView=f==='train',offset=trainView?-z.car:0;
      move('#outside',offset*100,0);
      move('#car',430+(z.car+offset)*100,0);
      move('#ball',430+(z.x+offset)*100,232-c.height*100+100*z.fall);
      const xb=430+(z.x+offset)*100,y0=232-c.height*100;
      attr('#arc','d',`M430 ${y0} Q${(430+xb)/2} ${y0} ${xb} ${y0+z.fall*100}`);
    }
  }
  return {draw,pose};
})();


;

'use strict';
const icons={
  checklist:'<rect x="4" y="5" width="16" height="16" rx="3"/><rect x="9" y="2" width="6" height="5" rx="1" fill="#faf9f4"/><path d="m8 14 2.5 2.5L16 11"/>',
  book:'<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M6 9h2m-2 4h2"/>',
  help:'<path d="M7.5 8a4.5 4.5 0 1 1 7 3.8C12 13 12 13.5 12 15"/><circle cx="12" cy="19.3" r=".7"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/>',
  guide:'<circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-2.7 6.3-6.3 2.7 2.7-6.3z"/>',
  back:'<path d="M3 4v6h6M3.3 10A9 9 0 1 1 5 18"/>',
  speed:'<path d="M4.6 19a10 10 0 1 1 14.8 0zM12 14l5-6M6 13h.1M9 8h.1"/><circle cx="12" cy="14" r="1.3"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  play:'<path d="M7 4 20 12 7 20Z" fill="currentColor" stroke-width="1.4"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
  sound:'<path d="M11 4 6 8H3v8h3l5 4zM15 8q4 4 0 8m3-11q7 7 0 14"/>',
  mute:'<path d="M11 4 6 8H3v8h3l5 4zM16 9l6 6m-6 0 6-6"/>',
  predict:'<path d="M8 16c0-2-3-3-3-7a7 7 0 1 1 14 0c0 4-3 5-3 7ZM9 19h6m-5 3h4M10 9l2 2 2-2m-2 2v5"/>',
  tune:'<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h3m4 0h11"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
  add:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
  table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10M15 10v10"/>',
  arrow:'<path d="M4 12h16M14 6l6 6-6 6"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 15v2"/>',
  saved:'<circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-6"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  upload:'<path d="M12 15V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',
  pencil:'<path d="m5 14 11-11 5 5-11 11-7 2zM13 6l5 5"/>',
  graph:'<path d="M4 3v17h17M8 15v-4m5 4V8m5 7V5"/>',
  ear:'<path d="M5 10a7 7 0 1 1 13 4c-2 3-4 3-4 5a4 4 0 0 1-7-1M9 10a3 3 0 0 1 6 0c0 3-3 3-3 5"/>'
};
const icon=k=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${icons[k]||''}</svg>`;
const esc=s=>String(s??'').replace(/[<>"'&]/g,k=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'})[k]);
const fmt=(x,d=2)=>Number(x).toFixed(d).replace('.',',').replace('-','−');
const short=(x,d=3)=>String(+Number(x).toFixed(d)).replace('.',',').replace('-','−');
const signed=(x,d=2)=>(x>0?'+':'')+fmt(x,d);
const labels={shorter:'Короче',equal:'Такая же',longer:'Длиннее',earth:'Земля',moon:'Луна',mars:'Марс',manual:'Вручную',auto:'Автомат',sphere:'Шар',block:'Брусок',ground:'Перрон',train:'Вагон'};
const lessons=[
  {name:'Ритм',title:'Наклонная плоскость',
  objective:'Расставьте колокольчики так, чтобы от старта до финиша удары шли через равные промежутки времени.',
  question:'Какой будет последняя пауза по сравнению с первой?',
  unit:'', guide:[
    'Сначала оставьте равные расстояния. Сравните в уме паузу от старта до первого звона с последней паузой. Выберите прогноз и нажмите «Пуск».',
    'Сухой щелчок отмечает старт. Четвёртый колокольчик закреплён на финише. При выключенном звуке следите за вспышками и отметками времени.',
    'Передвигайте за номер или колокольчик. Для точной настройки выберите номер, введите координату в метрах или нажимайте «−» и «+». Меняйте по одной позиции.',
    'После пуска нажмите «Повторить» и «Ровный ритм». Тёмные риски на шкале задают цель, рыжие показывают ваши удары. Если отметка запаздывает, сдвиньте струну к началу. Цель — отклонение каждой паузы от средней не больше 0,03 с.',
    'Сопоставьте координаты при равных паузах. Запишите свою закономерность. После этого откроются разбор и позиции восьми струн из реальной реконструкции.'
  ],
  prompt:'При удвоении времени во сколько раз вырос путь? Сверьте ответ ещё на одной паре отметок.',
  formula:'s = ½at²  ·  sₙ/s₁ = n² при v₀ = 0',
  law:'Если каждую секунду скорость растёт одинаково, график скорости от времени — прямая. Путь равен площади под ней. От старта из покоя это треугольник с основанием t и высотой at. Удвоение времени удваивает обе стороны, площадь растёт вчетверо.',
  test:'При равных паузах четыре координаты относятся как 1, 4, 9, 16. Длины самих участков относятся как 1, 3, 5, 7. Добавьте начальную скорость, оставив струны на месте. Теперь s = v₀t + ½at². Что случилось с ритмом?',
  model:'Без проскальзывания часть энергии однородного шара уходит во вращение. При I = ⅖mR² ускорение равно ⁵⁄₇ g sin α. Гладкий брусок скользит без трения с a = g sin α. Нить не тормозит тело. При ненулевой начальной скорости шар уже вращается с нужной частотой.',
  next:'Насколько точно вы поймали бы последний удар вручную?'},
  {name:'Измерение',title:'Водяные часы',
  objective:'Перекройте струю в момент удара. Повторите три раза и сравните разброс с точностью весов.',
  question:'Сколько секунд покажут водяные часы?',unit:'с',guide:[
    'Струя запускается вместе с шаром. Настройте расход воды и цену деления весов. Запишите прогноз в секундах.',
    'Нажмите «Пуск», а при звоне — «Перекрыть» или пробел. Если не успеете, через 1,5 с клапан закроется сам. Такой пуск не попадёт в статистику ручной реакции.',
    'Повторите три раза с теми же условиями. Оцените, насколько результаты отличаются друг от друга и от показания фотодатчика.',
    'Включите автоматическую остановку. Выберите вдвое больший расход. Осталась ли разница с фотодатчиком?'
  ],
  prompt:'Сравните две попытки при одном расходе. Что меняется при переходе к автоматической остановке?',
  formula:'t = m / Q  ·  δt весов = dₘ / (2Q)',
  law:'За каждую секунду прибывает Q килограммов. Масса собранной воды m даёт время. Весы округляют до ближайшего деления dₘ. При большем расходе та же ошибка массы означает меньшую ошибку времени.',
  test:'Разброс остановок показывает повторяемость. Систематическая задержка не исчезнет от усреднения. Сравните среднее с фотодатчиком и проверьте себя на половине длины.',
  model:'Постоянный расход, обнулённые весы, нет потерь и задержки клапана. Фотодатчик округляет время до 0,01 с. В ручной режим входят реакция человека и задержки вывода звука, экрана и ввода.',
  next:'А если вместо одной остановки сделать серию снимков?'},
  {name:'Скорость',title:'Следы тележки',
  objective:'Снимайте положение тележки через равные интервалы. Найдите условие, при котором следы идут ровно.',
  question:'Где будет тележка через 2 секунды от старта?',unit:'м',guide:[
    'Выберите начальную скорость и ускорение. Спрогнозируйте конечную координату при старте из нуля.',
    'После пуска сравните промежутки между отметками. Разделите каждый пройденный отрезок на время между снимками.',
    'Повторите с нулевым ускорением. Затем укоротите интервал съёмки и загрубите линейку. Объясните разброс вычисленных скоростей.'
  ],
  prompt:'Соседние участки сняты за одно время. Как разность координат связана со скоростью на участке?',
  formula:'v̄ = (x₂ − x₁) / Δt  ·  x = v₀t + ½at²',
  law:'Один снимок говорит о месте, два дают среднюю скорость. При постоянном ускорении средняя скорость на участке совпадает с мгновенной в середине этого интервала. Рост скорости за соседние равные интервалы равен aΔt.',
  test:'Сравните скорость на последнем отрезке со средней за весь путь. Если два конца участка измерены с ошибкой до d/2, разность может ошибиться на d. Погрешность скорости доходит до d/Δt.',
  model:'Тележка движется вдоль оси без поворотов. Привод поддерживает заданное ускорение, вспышки синхронны. Линейка округляет координаты, математическое начало точно задано.',
  next:'Можно ли узнать ускорение, если известны только высота и время?'},
  {name:'Падение',title:'Две высоты',
  objective:'Сбросьте два шара в вакууме. Выясните, от чего зависит время падения, меняя по одному условию.',
  question:'Когда шар Б достигнет дна после старта?',unit:'с',guide:[
    'Шар Б всегда имеет массу 1 кг. Поставьте оба шара на одну высоту, измените массу А и спрогнозируйте время Б.',
    'Повторите с высотой А в четверть высоты Б. Сравните два времени и две оценки ускорения.',
    'Смените небесное тело. Проверьте, как меняются времена и их отношение. Сопоставьте с наклонной дорожкой.'
  ],
  prompt:'Что дали равные высоты и разные массы? Как меняется время при росте высоты в четыре раза?',
  formula:'h = ½gt²  ·  g = 2h / t²',
  law:'В вакууме сила тяжести mg растёт пропорционально массе. Инертность тоже. Поэтому две разные массы в одном поле начинают падать с одинаковым ускорением. Четверти высоты соответствует половина времени.',
  test:'Наклонная плоскость растягивает опыт во времени. Здесь ускорение равно g. Сравните две оценки g с учётом округления часов. На меньшей высоте та же ошибка времени заметнее.',
  model:'Покой в начале, однородное поле, нет воздуха, вращения планеты и упругого отскока. Отсчёт высоты от нижней точки шара до дна. Приняты округлённые g в м/с² для Земли 9,81, Луны 1,62 и Марса 3,71.',
  next:'Что увидят два наблюдателя, если шар отпустить в движущемся вагоне?'},
  {name:'Отсчёт',title:'Внутри вагона',
  objective:'Отпустите шар в движущемся вагоне. Переключите наблюдателя и сравните две траектории одного броска.',
  question:'На сколько метров шар сместится по полу вагона до касания? Влево — минус.',unit:'м',negative:true,guide:[
    'Ноль на полу под точкой выпуска. Положительное направление вправо. Начните без броска, задав горизонтальную скорость шара относительно вагона равной нулю.',
    'Предскажите смещение относительно пола. Запустите опыт. Переключите вид с перрона на вагон после приземления.',
    'Бросьте шар против хода. Найдите скорость броска, при которой траектория с перрона станет вертикальной.'
  ],
  prompt:'Сравните две координаты приземления. Как связаны смещение шара, смещение вагона и показание на полу?',
  formula:'x′ = x − Ut  ·  v′ₓ = vₓ − U',
  law:'В момент выпуска нули обеих осей совпадают. Через t секунд ноль вагона сместился на Ut. Вычтем это смещение из координаты шара на перроне. Без броска шар сохраняет горизонтальную скорость вагона, поэтому падает под точкой выпуска в вагоне.',
  test:'При броске со скоростью u относительно пола перрон видит горизонтальную скорость U + u. Поменяйте направление движения вагона, оставив бросок прежним. Изменится ли время полёта?',
  model:'Вагон идёт с постоянной скоростью по горизонтали. Нет ветра, сопротивления и вращения. Высота — зазор до пола. На рисунке показаны проекции на прямую, знаки координат совпадают у наблюдателей.',
  next:'Почему горизонтальная скорость без толчка сохраняется?'},
  {name:'Силы',title:'После толчка',
  objective:'Дайте тележке короткий толчок и снимите обе силы. Проследите, как меняется скорость до и после отключения.',
  question:'Какой будет скорость через 2,5 с? В начале она равна 0,50 м/с.',unit:'м/с',guide:[
    'Установите две одинаковые противоположные горизонтальные силы. Запишите прогноз и сравните скорость до и после снятия сил.',
    'Уменьшите одну силу. Затем повторите с вдвое большей массой при прежних силах и длительности толчка.',
    'Найдите две настройки, дающие одинаковую конечную скорость при разных массах. Используйте для сравнения журнал.'
  ],
  prompt:'Когда скорость перестаёт меняться? Сравните два пуска при одинаковой разности сил и разных массах.',
  formula:'a = (F→ − F←) / m  ·  v = v₀ + aτ после толчка',
  law:'Если силы уравновешены, скорость постоянна, даже когда тележка уже едет. Пока есть равнодействующая, скорость меняется. При одной и той же силе удвоение массы уменьшает ускорение вдвое.',
  test:'Подберите два разных сочетания силы и длительности с одинаковым импульсом (F→ − F←)τ. При одинаковой массе сравните конечные скорости, затем пути. Какое измерение различает эти толчки?',
  model:'Инерциальная лаборатория, горизонталь, нет сопротивления, вертикальные силы компенсированы. Силы приложены одновременно до τ и затем равны нулю. Направленная вправо сила не меньше встречной. Массой и вращением колёс пренебрегаем.',
  next:'Перенесите найденные законы на новые задачи.'}
];


;

'use strict';
/* Short, original test transients. No samples, score, background soundtrack or external URLs.
   A dry latch at release, one inharmonic impact per sensor. Source nodes run on the audio clock. */
const Signals=(()=>{
  let context=null,sources=[],enabled=true;
  const samples=new WeakMap();
  function buffer(ctx,kind) {
    if(!samples.has(ctx)) samples.set(ctx,new Map());
    const set=samples.get(ctx);
    if(set.has(kind))return set.get(kind);
    const dry=kind==='start',comparison=kind==='reference',gate=kind==='bell';
    const dur=dry?.046:gate?.155:.068;
    const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*dur),ctx.sampleRate),x=b.getChannelData(0);
    let seed=32719;
    const wave=(f,t)=>Math.sin(2*Math.PI*f*t);
    for(let i=0;i<x.length;i++){
      const t=i/ctx.sampleRate;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const noise=(seed/2147483648-1)*Math.exp(-t*410);
      const env=Math.min(1,t/.0008)*Math.min(1,(dur-t)/.006);
      // The short wooden click and brass contact use fixed, unrelated resonances.
      const tone=gate?.22*wave(1263,t)*Math.exp(-t*28)+.09*wave(3107,t)*Math.exp(-t*37)+.04*wave(4449,t)*Math.exp(-t*65):
        .23*wave(dry?542:comparison?821:980,t)*Math.exp(-t*90)+.06*wave(2347,t)*Math.exp(-t*140);
      x[i]=env*(tone+.15*noise);
    }
    set.set(kind,b);return b;
  }
  function emit(ctx,kind,at) {
    const src=ctx.createBufferSource();
    src.buffer=buffer(ctx,kind);src.connect(ctx.destination);
    src.start(at);return src;
  }
  function cancel(){
    for(const s of sources)try{s.stop();s.disconnect();}catch{}
    sources=[];
  }
  function prepare(){
    if(!enabled)return false;
    try{
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)return false;
      if(!context||context.state==='closed')context=new AC({latencyHint:'interactive'});
      if(context.state!=='running')context.resume().catch(()=>{});
      return true;
    }catch{return false;}
  }
  function schedule(events,rate,from=0,kind='bell',delay=.06) {
    cancel();
    if(!enabled||!prepare())return;
    const t0=context.currentTime+delay;
    let prev=-Infinity;
    for(const t of [0,...events]) {
      if(t<from-1e-6||Math.abs(t-prev)<1e-6)continue;
      sources.push(emit(context,t===0?'start':kind,t0+(t-from)/rate));
      prev=t;
    }
  }
  return {buffer,emit,cancel,prepare,schedule,get available(){return context?.state==='running';},
    get enabled(){return enabled;},set enabled(on){enabled=!!on;if(!enabled)cancel();}};
})();


;
'use strict';
const Exam=(()=>{
  // Parallel forms sample the same six concepts in the same order. No keys shown until transfer.
  const forms={
    A:[
      ['Сани разгоняются из покоя с постоянным ускорением. За первые 2 с они прошли 3 м. Сколько от старта за 4 с?', ['6 м','9 м','12 м','15 м'],2,'Время выросло вдвое. Путь от старта вырос вчетверо.'],
      ['Масса растёт на 0,020 кг каждую секунду. Весы округляют до 0,002 кг. Какова предельная ошибка времени только из-за округления?', ['0,05 с','0,10 с','0,20 с','0,01 с'],0,'Половина деления 0,001 кг. Делим на 0,020 кг/с.'],
      ['В 1,0 с метка была на 0,7 м, в 1,5 с — на 1,6 м. Средняя скорость на участке равна…', ['0,9 м/с','1,6 м/с','1,2 м/с','1,8 м/с'],3,'Изменение координаты составляет 0,9 м за 0,5 с.'],
      ['В вакууме шар падает из покоя с высоты h за t. Другой шар вдвое тяжелее. Сколько он падает с той же высоты?', ['t/2','t','2t','4t'],1,'При одинаковой высоте и поле время не зависит от массы.'],
      ['Лента движется вправо со скоростью 3 м/с. Робот едет по ней влево со скоростью 1 м/с относительно ленты. Его скорость относительно цеха…', ['4 м/с вправо','2 м/с вправо','1 м/с влево','2 м/с влево'],1,'Сложите скорости с учётом направлений. Получается 3 − 1.'],
      ['Тело массой 2 кг летит со скоростью 3 м/с. Вдоль движения 1 с действует сила 4 Н, затем равнодействующая равна нулю. Скорость через 3 с от начала толчка…',['5 м/с','0 м/с','7 м/с','9 м/с'],0,'Прибавка за первую секунду 2 м/с, затем скорость сохраняется.']
    ],
    B:[
      ['Капсула ускоряется из покоя равномерно. За первую секунду она проходит 2 м. Каков весь путь за 3 с?', ['6 м','8 м','12 м','18 м'],3,'Время от старта выросло втрое. Путь вырос в девять раз.'],
      ['Капли поступают с постоянным расходом 0,010 кг/с. Весы округляют до 0,004 кг. Какова предельная ошибка времени только от округления?', ['0,04 с','0,10 с','0,20 с','0,40 с'],2,'Половина деления 0,002 кг. Делим на 0,010 кг/с.'],
      ['На отметке 2,0 с груз был на 1,2 м, на отметке 2,4 с — на 2,0 м. Найдите среднюю скорость за этот отрезок.', ['2 м/с','0,8 м/с','1 м/с','1,6 м/с'],0,'Разность 0,8 м за 0,4 с.'],
      ['В безвоздушной шахте два тела отпущены с одной высоты. Первое в четыре раза легче. За какое время оно упадёт, если второе падает за t?', ['4t','t/4','t/2','t'],3,'Ускорение обоих тел в данном поле одинаково.'],
      ['Плот плывёт вправо со скоростью 4 м/с. Человек идёт по плоту влево со скоростью 1,5 м/с. Его скорость относительно берега…', ['2,5 м/с вправо','5,5 м/с вправо','2,5 м/с влево','1,5 м/с влево'],0,'Скорость относительно берега равна 4 − 1,5 м/с.'],
      ['Аппарат массой 3 кг движется со скоростью 1 м/с. Мотор тянет вперёд с силой 6 Н в течение 2 с. После выключения других сил нет. Скорость ещё через 2 с…',['0 м/с','5 м/с','9 м/с','4 м/с'],1,'Прибавка скорости равна (6 / 3) · 2 м/с. Дальше аппарат летит по инерции.']
    ]
  };
  const transfer=[
    ['На конвейере посылка уже движется со скоростью 1 м/с и дальше ускоряется на 2 м/с каждую секунду. Где поставить второй датчик, чтобы от начала до первого и от первого до второго проходило по 1 с? Первую координату укажите в объяснении.', 'м',6,'Первая координата 2 м. Вторая 1·2 + ½·2·2² = 6 м. Учитывается начальная скорость.'],
    ['Беспилотник летит вправо со скоростью 3 м/с. Он без толчка отпускает пакет с высоты 5 м. Как далеко по горизонтали от места сброса пакет коснётся земли? Воздуха нет, g = 10 м/с².', 'м',3,'Время падения равно 1 с. Пакет сохраняет горизонтальную скорость беспилотника 3 м/с.'],
    ['Платформа массой 2 кг движется со скоростью 1 м/с. В течение 2 с её тянут силой 5 Н вперёд и 3 Н назад. Затем обе силы сняты. Какой путь платформа пройдёт только за следующие 3 с? Трения нет.', 'м',9,'Результирующая сила 2 Н даёт ускорение 1 м/с². После толчка скорость равна 3 м/с и сохраняется три секунды.']
  ];
  const score=e=>forms[e.form].reduce((s,q,i)=>s+Number(q[2]===e.answers[i]),0);
  const ts=e=>transfer.reduce((s,q,i)=>s+Number(Math.abs(q[2]-e.answers[2*i])<1e-8),0);
  function validate(exams){
    if(!exams||typeof exams!=='object'||Array.isArray(exams))throw Error('Неверные данные проверки.');
    const clean={};
    for(const [k,e] of Object.entries(exams)){
      if(!['before','after','transfer'].includes(k)||!e||!Number.isSafeInteger(e.at)||e.at<0||e.at>8640000000000000||!['A','B'].includes(e.form)||!Array.isArray(e.answers)||e.answers.length!==6)throw Error('Неизвестный формат проверки.');
      if(e.answers.some((v,i)=>k==='transfer'?(i%2?(typeof v!=='string'||v.length>800):(!Number.isFinite(v)||Math.abs(v)>1e6)):(!Number.isInteger(v)||v<0||v>3)))throw Error('Ответы не прошли проверку.');
      clean[k]={form:e.form,at:e.at,answers:e.answers};
    }
    if(clean.before&&clean.after&&clean.before.form===clean.after.form)throw Error('Совпадают формы проверки.');
    return clean;
  }
  function home(){
    const {runs,exams:e}=Notebook.data,done=new Set(runs.filter(r=>r.opened).map(r=>r.lab)).size;
    const before=e.before,after=e.after,tr=e.transfer;
    const canBegin=!before&&!runs.length&&!after;
    return `<div class="prose">
      <p>Проверка добровольная. Один ответ на вопрос, без подсказок. Две формы по шесть заданий. Ключ откроется после задач на перенос.</p>
      <h3>До первого пуска</h3>
      ${before?`<p>Записана форма ${before.form}. ${after?'Верно '+score(before)+' из 6.':'Ответы пока скрыты.'}</p>`:canBegin?`<p>Если преподаватель не назначил форму, начните с А. После главы вы получите другую.</p><div class="buttons"><button class="primary" data-exam="before:A">Начать с А</button><button class="secondary" data-exam="before:B">Начать с Б</button></div>`:'<p>Первый пуск уже состоялся. Исходную проверку задним числом не проводим.</p>'}
      <h3>После шести опытов</h3>
      ${after?`<p>Форма ${after.form}. Верно ${score(after)} из 6. ${before?'Изменение в баллах — '+signed(score(after)-score(before),0)+'.':''}</p>`:
        done===6?`<button class="primary" data-exam="after:${before?.form==='A'?'B':'A'}">Пройти проверку</button>`:`<p>Открыто разборов — ${done} из 6. После собственного вывода в каждом опыте станет доступна итоговая форма.</p>`}
      <h3>Перенос на новые задачи</h3>
      ${tr?`<p>Численных ответов верно — ${ts(tr)} из 3. Объяснения оценивает человек по критериям ниже.</p>`:after?`<p>Желательно вернуться через 7 дней без повторения главы. Результат останется в журнале. Можно пройти сейчас, отметив это в протоколе.</p><div class="buttons"><button class="primary" data-exam="transfer:${after.form}">Решить три задачи</button></div>`:'<p>Следующий этап станет доступен после итоговой проверки.</p>'}
      ${tr?review(e):''}
      <p class="mini" local-eee3f850>Эти баллы описывают один сеанс. Они не доказывают эффективность методики. Ответы сохраняются в этом браузере и выгружаются вместе с журналом.</p></div>`;
  }
  function review(e){
    return ['before','after'].map(k=>e[k]?`<details><summary>Форма ${e[k].form} · ответы</summary>${forms[e[k].form].map(([q,opt,a,why],i)=>`<p><b>${i+1}. ${q}</b></p><p>Вы выбрали «${opt[e[k].answers[i]]}». Верно «${opt[a]}». ${why}</p>`).join('')}</details>`:'').join('')+
    `<details><summary>Перенос · критерии</summary><p>За каждую задачу по баллу за число и за верное обоснование. Числа проверены автоматически. За обоснование засчитывается явная связь величин с условиями, даже при арифметической ошибке.</p>${transfer.map(([q,u,a,why],i)=>`<p><b>${i+1}. ${q}</b></p><p>Ваш ответ — ${short(e.transfer.answers[2*i])} ${u}.</p><p class="quote">${esc(e.transfer.answers[2*i+1])}</p><p>Эталон — ${a} ${u}. ${why}</p>`).join('')}</details>`;
  }
  function form(key,name){
    return `<form id="examForm" data-key="${key}" data-form="${name}">
    <p>${key==='transfer'?'Запишите число в метрах и объясните решение.':'Форма '+name+'. Выберите по одному ответу.'} После отправки ответы зафиксируются.</p>
    ${key==='transfer'?transfer.map(([q,u],i)=>`<fieldset class="testitem"><legend>${i+1}. ${q}</legend><label>Ответ, ${u}<span class="entry"><input name="n${i}" required inputmode="decimal" maxlength="12" autocomplete="off"></span></label><textarea aria-label="Объяснение ${i+1}" name="r${i}" required minlength="5" maxlength="800" placeholder="Почему так?"></textarea></fieldset>`).join(''):forms[name].map(([q,options],i)=>`<fieldset class="testitem"><legend>${i+1}. ${q}</legend>${options.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}" required>${o}</label>`).join('')}</fieldset>`).join('')}
    <div role="alert" class="error"></div><button class="primary" type="submit">Записать ответы</button></form>`;
  }
  function submit(f){
    const d=new FormData(f),k=f.dataset.key,name=f.dataset.form,answers=[];
    if(Notebook.data.exams[k])return false;
    if(k==='transfer'){
      for(let i=0;i<3;i++){
        const s=d.get('n'+i).trim().replace(',','.'),v=d.get('r'+i).trim();
        if(!/^-?\d+(\.\d+)?$/.test(s)||Math.abs(Number(s))>1e6||v.length<5){
          f.querySelector('.error').textContent='Задача '+(i+1)+'. Введите число и обоснование не короче пяти знаков.';return false;
        }
        answers.push(Number(s),v);
      }
    }else for(let i=0;i<6;i++)answers.push(Number(d.get('q'+i)));
    Notebook.data.exams[k]={form:name,at:Date.now(),answers};Notebook.save();return true;
  }
  return {validate,score,home,form,submit,printable:()=>({forms,transfer})};
})();
if(typeof module==='object'&&module.exports)module.exports=Exam;

;
'use strict';
const Notebook=(()=>{
  const key='kapitsa-2.0:chapter-1:v1',P=Physics;
  const empty=()=>({format:'Kapitsa 2.0 / 1',runs:[],exams:{}});
  let db=empty(),persistent=false,blocked=false;
  const units=[
    {angle:'°',model:'',v0:'м/с'},
    {angle:'°',length:'м',rate:'кг/с',scale:'кг',mode:''},
    {v0:'м/с',acc:'м/с²',dt:'с',scale:'м'},
    {planet:'',height:'м',ratio:'',mass:'кг'},
    {speed:'м/с',throw:'м/с',height:'м'},
    {mass:'кг',force:'Н',brake:'Н',pulse:'с'}
  ];
  const titles=[
    {angle:'Угол',model:'Тело',v0:'Старт'},
    {angle:'Угол',length:'Длина',rate:'Расход',scale:'Весы',mode:'Клапан'},
    {v0:'Старт',acc:'Ускорение',dt:'Шаг снимков',scale:'Линейка'},
    {planet:'Поле',height:'Высота Б',ratio:'А/Б',mass:'Масса А'},
    {speed:'Вагон',throw:'Бросок',height:'Высота'},
    {mass:'Масса',force:'Вправо',brake:'Влево',pulse:'Толчок'}
  ];
  const measures={
    i:['Номер',''],s:['Путь','м'],ds:['Участок','м'],t:['Время','с'],dt:['Интервал','с'],
    phase:['Сдвиг от такта','с'],ratio:['Отношение',''],period:['Средняя пауза','с'],maxDev:['Макс. отклонение паузы','с'],
    delta:['Последняя пауза минус первая','с'],empiricalP:['Показатель степени по двум точкам',''],
    even:['Ровный ритм',''],mass:['Собранная вода','кг'],tt:['Фотодатчик','с'],actual:['Клапан закрыт через','с'],
    delay:['Задержка относительно модели','с'],error:['Часы минус фотодатчик','с'],x:['Координата','м'],
    dx:['Перемещение','м'],v:['Скорость','м/с'],mid:['Середина интервала','с'],mean:['Средняя скорость','м/с'],
    h:['Высота','м'],m:['Масса тела','кг'],g:['Оценка g','м/с²'],lo:['Нижняя граница g','м/с²'],
    hi:['Верхняя граница g','м/с²'],ground:['Шар на перроне','м'],car:['Вагон на перроне','м'],
    relative:['Шар в вагоне','м'],force:['Равнодействующая','Н'],acc:['Измеренное ускорение','м/с²']
  };
  function validPrediction(id,p){
    return id===0?['shorter','longer','equal'].includes(p):
      Number.isFinite(p)&&p>=(id===4?-10000:0)&&p<=10000;
  }
  function parse(record) {
    if(!record||record.format!==empty().format||!Array.isArray(record.runs)||record.runs.length>5000)throw Error('Формат журнала не распознан.');
    const clean=empty(),seen=new Set();
    for(const r of record.runs){
      if(!r||typeof r.key!=='string'||!/^[a-z0-9-]{5,60}$/.test(r.key)||seen.has(r.key)||!P.validate(r.lab,r.setup)||
        !Number.isSafeInteger(r.at)||r.at<0||r.at>8640000000000000||!validPrediction(r.lab,r.pred)||
        ![.25,.5,1,2].includes(r.rate)||typeof r.note!=='string'||r.note.length>1200||typeof r.opened!=='boolean'||
        (r.opened&&r.note.trim().length<5)||typeof r.timeout!=='boolean'||!['own','archive','ideal'].includes(r.source))
        throw Error('Некорректная запись. Импорт отменён.');
      const manual=r.lab===1&&r.setup.mode==='manual';
      if(manual?(!Number.isFinite(r.stop)||r.stop<0||r.stop>P.events(1,r.setup)[0]+1.50001||r.rate!==1):
        (r.stop!==null||r.timeout)) throw Error('Неверные данные клапана.');
      const {key,at,lab,setup,pred,stop,timeout,rate,note,opened,source}=r;
      const power=(Number.isFinite(r.power)&&r.power>=.5&&r.power<=3)?r.power:1;
      clean.runs.push({key,at,lab,setup,pred,stop,timeout,rate,note,opened,source,power});seen.add(r.key);
    }
    clean.exams=Exam.validate(record.exams);
    return clean;
  }
  function save() {
    try{if(blocked)throw Error();localStorage.setItem(key,JSON.stringify(db));persistent=true;}
    catch{persistent=false;}
    const store=document.querySelector('#storage');
    if(store)store.innerHTML=persistent?icon('saved')+'Записи хранятся в этом браузере':icon('info')+'Только до закрытия страницы. Скачайте JSON в журнале.';
    return persistent;
  }
  function load() {
    try {
      const entry=localStorage.getItem(key);
      if(entry)db=parse(JSON.parse(entry));
    } catch {blocked=true;}
    save();
  }
  function add(lab,setup,pred,rate,stop,timeout,source){
    const at=Date.now();
    const r={key:at.toString(36)+'-'+Math.random().toString(36).slice(2,10),at,lab,setup:P.clone(setup),pred,stop,timeout,rate,note:'',opened:false,source,power:1};
    db.runs.push(r);save();return r;
  }
  function merge(text){
    const next=parse(JSON.parse(text));
    const known=new Set(db.runs.map(r=>r.key));
    const newer=next.runs.filter(r=>!known.has(r.key));
    if(newer.length+known.size>5000)throw Error('В объединённом журнале больше 5000 пусков.');
    db.runs.push(...newer);db.runs.sort((a,b)=>a.at-b.at);
    const exams=Object.keys(db.exams).length===0;
    if(exams)db.exams=next.exams;
    save();return {added:newer.length,skip:!exams&&Object.keys(next.exams).length>0};
  }
  const measurement=r=>P.read(r.lab,r.setup,r.stop);
  const same=(a,b)=>a.lab===b.lab&&Object.keys(a.setup).every(k=>JSON.stringify(a.setup[k])===JSON.stringify(b.setup[k]));
  const series=r=>db.runs.filter(x=>same(x,r)&&!x.timeout&&x.at<=r.at);
  function params(r) {
    const {lab,setup:c}=r;
    const tags=Object.keys(titles[lab]).map(k=>titles[lab][k]+' '+(labels[c[k]]||short(c[k]))+(units[lab][k]==='°'?'':' ')+units[lab][k]);
    if(lab===0)tags.push(c.gates.length+' '+(c.gates.length===4?'метки':'меток'));
    if(r.source!=='own')tags.push(r.source==='ideal'?'Контрольная расстановка':'Координаты из таблицы 2');
    return tags;
  }
  function csv(){
    const out=[['ID','Дата UTC','Опыт','Серия','Номер строки','Величина','Значение','Единица СИ / обозначение']];
    for(const r of db.runs){
      const base=[r.key,new Date(r.at).toISOString(),lessons[r.lab].title],u=lessons[r.lab].unit;
      const push=(kind,row,name,value,unit='')=>out.push([...base,kind,row,name,value,unit]);
      for(const field of Object.keys(titles[r.lab]))push('Условия','',titles[r.lab][field],labels[r.setup[field]]||r.setup[field],units[r.lab][field]);
      push('Условия','','Скорость показа',r.rate,'×');
      if(r.lab===0){push('Условия','','Вид расстановки',r.source);push('Гипотеза','','Пробная степень',r.power);}
      if(r.lab===1)push('Условия','','Автозакрытие по тайм-ауту',r.timeout?'Да':'Нет');
      push('Прогноз','','Ответ',labels[r.pred]||r.pred,u);
      const measured=measurement(r);
      const flatten=(o,j='')=>{
        for(const [k,v] of Object.entries(o)){
          if(k==='rows')v.forEach((s,i)=>flatten(s,i+1));
          else if(k==='answer')push('Итог','','Показание для сравнения',labels[v]||v,u);
          else if(k==='half')push('Итог','','Граница округления',v,u);
          else if(k==='empiricalP'&&!r.opened)continue;
          else if(measures[k])push(j?'Показание':'Итог',j,measures[k][0],v,measures[k][1]);
        }
      };
      flatten(measured);
      push('Запись','','Мой вывод',r.note);push('Запись','','Открыт разбор',r.opened?'Да':'Нет');
    }
    for(const [k,e] of Object.entries(db.exams)){
      const base=['exam-'+k,new Date(e.at).toISOString(),'Проверка',k];
      e.answers.forEach((v,i)=>out.push([...base,i+1,'Ответ, форма '+e.form,v,'']));
      if(k!=='transfer')out.push([...base,'','Верно',Exam.score(e),'из 6']);
    }
    const field=v=>{
      let value=typeof v==='number'?short(v,9).replace('−','-'):String(v);
      if(typeof v==='string'&&/^[\s\u0000-\u001f]*[+=@-]/.test(value))value="'"+value;
      return '"'+value.replace(/"/g,'""')+'"';
    };
    return '\uFEFF'+out.map(row=>row.map(field).join(';')).join('\r\n');
  }
  function json(){
    return JSON.stringify({...db,runs:db.runs.map(r=>({...r,readings:measurement(r)}))},null,2);
  }
  function download(kind){
    const file=new Blob([kind==='csv'?csv():json()],{type:kind==='csv'?'text/csv;charset=utf-8':'application/json;charset=utf-8'});
    const url=URL.createObjectURL(file),a=document.createElement('a');
    a.href=url;a.download='Kapitsa-'+new Date().toISOString().slice(0,10)+'.'+kind;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  return {titles,units,add,parse,load,save,params,measurement,series,same,merge,download,validPrediction,
    get data(){return db;},get persistent(){return persistent;}};
})();

;
'use strict';
const Results=(()=>{
  const P=Physics,N=Notebook;
  const tags=r=>`<div class="tags">${N.params(r).map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
  const table=(title,head,rows,styles=[])=>`<div class="tablewrap"><table aria-label="${esc(title)}"><thead><tr>${head.map(k=>`<th scope="col">${k}</th>`).join('')}</tr></thead><tbody>${rows.map((row,i)=>`<tr class="${styles[i]||''}">${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  function compare(r,o=N.measurement(r)){
    const u=lessons[r.lab].unit;
    if(r.lab===0){
      const match=r.pred===o.answer;
      return `<div class="banner ${match?'':'warn'}"><p><b>${match?'Прогноз совпал.':'Прогноз разошёлся с опытом.'}</b> Последняя пауза ${o.answer==='equal'?'совпадает с первой в пределах 0,03 с':labels[o.answer].toLowerCase()+', чем первая'}. Ваш выбор — «${labels[r.pred]}».</p>
        <p>${o.even?'Все паузы отличаются от средней не больше чем на 0,03 с.':'Проверьте и внутренние паузы. Максимальное отклонение от средней — '+short(o.maxDev,4)+' с.'}</p></div>`;
    }
    const error=P.clean(o.answer-r.pred);
    return `<div class="banner ${Math.abs(error)>o.half?'warn':''}">
      <p><b>${Math.abs(error)<=o.half?'В пределах округления.':'Разница с прогнозом — '+signed(error,3)+' '+u+'.'}</b>
      Вы ожидали ${short(r.pred)} ${u}, прибор дал ${short(o.answer)} ${u}.</p>
      ${r.lab===1&&r.timeout?'<p>Клапан закрылся по тайм-ауту. Этот пуск не включён в серию ручных остановок.</p>':''}</div>`;
  }
  function bars(set,caption,target,max){
    const limit=Math.max(max||0,...set.map(x=>Math.abs(x[1])),Math.abs(target)||0,.001);
    return `<div class="bargraph" role="img" aria-label="${esc(caption)}">${set.map(([label,val,unit])=>
      `<div class="barline"><span>${label}</span><div class="bar ${Number.isFinite(target)?'hasTarget':''}" data-plot="--w:${Math.abs(val)/limit*100}%;--target:${Number.isFinite(target)?target/limit*100:-10}%"></div><span>${fmt(val)} ${unit}</span></div>`).join('')}</div>`;
  }
  function readings(r,o=N.measurement(r),brief=false) {
    const c=r.setup;
    if(r.lab===0){
      const q=table('Время и координаты струн',['№','s, м','Δs, м','t, с','Δt, с','Сдвиг, с'],o.rows.map(v=>[v.i,fmt(v.s,3),fmt(v.ds,3),fmt(v.t),fmt(v.dt),signed(v.phase,3)]),o.rows.map(v=>Math.abs(v.dt-o.period)>.030000001?'hot':'good'));
      return q+`<p class="mini">Δs и Δt — путь и время от предыдущей метки. Сдвиг — время удара минус время его места в ровном ритме. «+» значит позже.</p>${brief?'':`
      <div class="bargraph">${bars(o.rows.map(v=>['Δt'+v.i,v.dt,'с']),'Паузы между ударами, вертикальная черта обозначает среднюю паузу',o.period)}</div>
      <p class="mini">Черта — средняя пауза ${short(o.period,4)} с. Часы округляют t до 0,01 с, поэтому граница ошибки времени ±0,005 с, разности двух отсчётов ±0,01 с. Координаты задаются с шагом 0,001 м. Одинаковыми считаем первую и последнюю паузы при разнице до 0,03 с.</p>
      <details class="history-row" id="fit"><summary>Подобрать кривую по точкам</summary>
      <p class="small">Что лучше ложится на показания? Передвигайте ползунок. Начало и финиш закреплены, меняется только форма кривой.</p>
      <div id="powerChart">${chart(r)}</div>
      <label class="setting" for="power">Степень p <output id="powerValue">${fmt(r.power)}</output></label>
      <input id="power" type="range" min="0.5" max="3" step="0.05" value="${r.power}">
      <p class="mini">Проверяется гипотеза s = L(t/T)ᵖ. L и T взяты с финиша. Отклонение считается по внутренним точкам. Сравнение форм ещё не объясняет механизм.</p></details>`}`;
    }
    if(r.lab===1){
      const trials=N.series(r),st=P.stats(trials.map(x=>N.measurement(x).t));
      return table('Водяные часы',['Вода, кг','Часы, с','Датчик, с','Разность, с'],[[fmt(o.mass,3),fmt(o.t,3),fmt(o.tt),signed(o.error,3)]])+
      `<p class="mini">Весы ±${short(c.scale/2,4)} кг. При расходе ${fmt(c.rate)} кг/с это ±${short(o.half,4)} с. Фотодатчик ±0,005 с. Предел ошибки разности из-за округления ±${short(o.half+.005,4)} с.</p>
      ${brief?'':`<div class="banner"><strong>Серия при тех же настройках · ${st.n}</strong>
       <p>${st.n?'Среднее '+fmt(st.mean,3)+' с. ':''}${st.sd===null?'Нужно не меньше двух пусков для оценки разброса.':'Выборочное стандартное отклонение '+fmt(st.sd,3)+' с. Стандартная ошибка среднего '+fmt(st.se,3)+' с.'}</p></div>
       ${st.n>1?table('Повторные измерения',['№','Часы, с','Датчик, с','Разность, с'],trials.slice(-6).map((x,i)=>{const a=N.measurement(x);return [st.n-Math.min(st.n,6)+1+i,fmt(a.t,3),fmt(a.tt),signed(a.error,3)];})):''}
       <p class="mini">Показано до шести последних пусков. Статистика учитывает всю серию до этой записи. Повторный автоматический пуск воспроизводит то же округление. Это не независимая случайная ошибка.</p>`}`;
    }
    if(r.lab===2){
      return table('Отметки тележки',['t, с','x, м','Δx, м','v̄, м/с'],[[fmt(0),fmt(0),'—','—'],...o.rows.map(z=>[fmt(z.t),fmt(z.x),fmt(z.dx),fmt(z.v)])])+
       `<p class="mini">Средняя скорость за 2 с — ${fmt(o.mean,3)} м/с. Линейка ±${short(o.half)} м. На участке между двумя снимками ошибка Δx до ${short(c.scale)} м, скорости до ${short(c.scale/c.dt)} м/с.</p>`+
       (brief?'':bars(o.rows.map(z=>[fmt(z.t)+' с',z.dx,'м']),'Путь за каждый интервал съёмки'));
    }
    if(r.lab===3){
      if(!r.opened)return table('Время падения',['Шар','m, кг','h, м','t, с'],o.rows.map((z,i)=>[i?'Б':'А',short(z.m),short(z.h),fmt(z.t)]))+
        `<p class="mini">Отношение времён Б/А — ${fmt(o.ratio)}. Отсчёты часов имеют погрешность до 0,005 с. Высоты задаются точно. Оценку ускорения сравните после собственного вывода.</p>`+
        (brief?'':bars(o.rows.map((z,i)=>[i?'Б':'А',z.t,'с']),'Длительности двух падений'));
      return table('Время падения',['Шар','m, кг','h, м','t, с','2h/t², м/с²'],o.rows.map((z,i)=>[i?'Б':'А',short(z.m),short(z.h),fmt(z.t),fmt(z.g)]))+
        `<p class="mini">Отношение времён Б/А — ${fmt(o.ratio)}. При ошибке часов ±0,005 с возможные диапазоны 2h/t² для А и Б равны ${o.rows.map(z=>'['+fmt(Math.floor(z.lo*100)/100)+' … '+fmt(Math.ceil(z.hi*100)/100)+']').join(' и ')} м/с². Высоты задаются точно.</p>`+
       (brief?'':bars(o.rows.map((z,i)=>[i?'Б':'А',z.t,'с']),'Длительности двух падений'));
    }
    if(r.lab===4){
      return table('Сравнение двух наблюдателей',['Что измерено','Значение'],[
        ['Время падения',fmt(o.tt)+' с'],['Шар с перрона',signed(o.ground)+' м'],['Ноль вагона с перрона',signed(o.car)+' м'],['Шар в вагоне',signed(o.relative)+' м']])+
        `<p class="mini">У каждой координаты с перрона погрешность до 0,005 м. Показание в вагоне найдено по разности двух отсчётов, предел ±0,01 м. Часы ±0,005 с. Измените наблюдателя и проверьте след.</p>`;
    }
    return table('Тележка и силы',['t, с','ΣF, Н','x, м','v, м/с'],o.rows.map(z=>[fmt(z.t),fmt(z.force,1),fmt(z.x),fmt(z.v)]))+
      `<p class="mini">В момент отключения показана сила сразу после снятия. За время толчка Δv / Δt = ${fmt(o.acc,3)} м/с². Цена деления датчиков 0,01 м и 0,01 м/с. Для разности двух скоростей предел ±0,01 м/с, для ускорения ±${short(.01/c.pulse,4)} м/с².</p>`+
      (brief?'':bars(o.rows.map(z=>[fmt(z.t)+' с',z.v,'м/с']),'Скорость в моменты регистрации'));
  }
  function chart(r){
    const o=N.measurement(r),L=o.rows.at(-1).s,T=o.rows.at(-1).t,p=r.power;
    const curve=Array.from({length:101},(_,i)=>(i?'L':'M')+(46+3.4*i)+' '+(196-165*(i/100)**p)).join(' ');
    const middle=o.rows.slice(0,-1);
    const rmse=Math.sqrt(middle.reduce((s,v)=>s+(v.s-L*(v.t/T)**p)**2,0)/middle.length);
    return `<svg width="100%" class="curve" role="img" aria-label="График координаты от времени, среднеквадратичное отклонение ${fmt(rmse,3)} м" viewBox="0 0 425 236">
      <g fill="#29554d" font-size="13"><text x="8" y="18">s, м</text><text x="397" y="189">t, с</text>
      ${[0,.25,.5,.75,1].map(a=>`<path d="M${46+340*a} 31V196 M46 ${196-165*a}H386" stroke="#d7e0d9"/><text text-anchor="end" x="38" y="${201-165*a}">${short(a*L,2)}</text><text text-anchor="middle" x="${46+340*a}" y="214">${short(a*T,2)}</text>`).join('')}</g>
      <path d="M46 26V196H396" stroke="#335f58" fill="none" stroke-width="1.5"/>
      <path d="${curve}" stroke="#c54922" stroke-width="2.4" fill="none"/>
      ${o.rows.map(v=>`<circle cx="${46+340*v.t/T}" cy="${196-165*v.s/L}" r="5" stroke="white" stroke-width="1.5" fill="#185951"/>`).join('')}
    </svg><p class="small">Среднеквадратичное отклонение — <b>${fmt(rmse,4)} м</b></p>`;
  }
  function feedback(r){
    const o=N.measurement(r),c=r.setup,id=r.lab;
    if(id===0) {
      const row=o.rows.slice(0,-1).sort((a,b)=>Math.abs(b.phase)-Math.abs(a.phase))[0];
      return `<b>${o.even?'Ритм собран.':'Паузы пока не равны.'}</b> ${o.even?'Сравните координаты в таблице.':`Струна №${row.i} ${row.phase>0?'опаздывает':'спешит'} на ${short(Math.abs(row.phase),3)} с. Сдвиньте её ${row.phase>0?'к старту':'к финишу'}.`}`;
    }
    if(id===1) return r.timeout?'Сработал тайм-аут. Повторите пуск или выберите автоматическую остановку.':`Часы дали <b>${short(o.t)} с</b>, фотодатчик — ${fmt(o.tt)} с. Разность ${signed(o.error,3)} с.`;
    if(id===2) return `За ${short(c.dt)} с тележка прошла сначала <b>${fmt(o.rows[0].dx)} м</b>, в конце — <b>${fmt(o.rows.at(-1).dx)} м</b>.`;
    if(id===3) return `Шар А падал <b>${fmt(o.rows[0].t)} с</b>, шар Б — <b>${fmt(o.tt)} с</b>.${c.ratio===1?' Сравните их массы.':' Сравните отношение времён с отношением высот.'}`;
    if(id===4) return `Смещение с перрона <b>${signed(o.ground)} м</b>, в вагоне <b>${signed(o.relative)} м</b>. Смените наблюдателя.`;
    return `При отключении <b>${fmt(o.rows.find(v=>v.t===c.pulse).v)} м/с</b>, в конце <b>${fmt(o.answer)} м/с</b>.`;
  }
  function explain(r) {
    const l=lessons[r.lab],o=N.measurement(r);
    return `<div class="prose reveal" tabindex="-1" id="solution">
      <h3>Как это объяснить</h3><div class="math">${l.formula}</div>
      <p>${l.law}</p>
      ${r.lab===0?`<p>В этом пуске ${r.setup.v0?'есть начальная скорость. Степенной закон для старта из покоя нельзя применять ко всему пути.':`по первой и последней точкам оценка p = ln(sₙ/s₁) / ln(tₙ/t₁) ≈ ${fmt(o.empiricalP)}. Это оценка по двум округлённым отсчётам.${o.even?'':' Ритм пока неровный. Для проверки отношения координат настройте паузы.'}`}</p>`:''}
      <p><b>Проверка.</b> ${l.test}</p>
      <p><b>Условия модели.</b> ${l.model}</p>
      ${r.lab===0?`<details><summary>Сравнить с реконструкцией 2005 года</summary>
      <p>Участники настраивали восемь струн без внешней музыки. При наклоне 1,9° первая оказалась на 0,031 м, восьмая на 1,976 м. Если взять первую за основу точной серии, восьмая была бы на 1,984 м. Разность −0,008 м.</p>
      <p>Кнопка «Восемь струн» переносит координаты таблицы 2. Время заново рассчитывает наша модель шара на плоской дорожке. В реконструкции использовали желоб, и на качение влияет геометрия контакта.</p>
      <div class="buttons"><button class="secondary" data-preset="archive">Восемь струн</button><button class="secondary" data-preset="ideal">Ровный ритм · 4</button></div></details>`:''}
      <div class="buttons"><button class="link" data-edit="1">${icon('pencil')}Уточнить вывод</button></div>
      </div>`;
  }
  function result(r,edit=false){
    const id=r.lab,o=N.measurement(r),l=lessons[id],number=N.data.runs.indexOf(r)+1;
    return `<section class="paper sheet" aria-label="Результаты опыта">
      <div class="line"><h2>Показания приборов</h2><span class="tag">Запись №${number} · ${N.persistent?'в журнале':'в памяти вкладки'}</span></div>
      <div local-f9f81afd>${tags(r)}</div>
      ${compare(r,o)}
      <div class="panels">
        <div><h3>Измерения</h3>${readings(r,o)}${PairView.choices()[id].length>1?`<div class="buttons"><button class="secondary" data-pair="${number-1}">${icon('graph')}Сравнить два пуска</button></div>`:''}</div>
        <div><div class="noteCard"><h3>Мой закон</h3>
        ${r.opened&&!edit?`<p class="quote">${esc(r.note)}</p>${explain(r)}`:
        `<label for="note">${l.prompt}</label>
          <textarea id="note" maxlength="1200" placeholder="Я заметил, что…">${esc(r.note)}</textarea>
          <div class="mini" id="draft">${r.note?'Черновик в журнале.':'Сначала своя версия, затем разбор.'}</div>
          <div class="buttons"><button id="reveal" class="primary teal">${icon('book')}${r.opened?'Сохранить вывод':'Записать и открыть разбор'}</button></div>
          <p id="noteError" class="error" role="alert"></p>`}
        </div>
        ${r.opened&&!edit?`<div class="discover"><p>${l.next}</p><div class="buttons"><button class="primary" data-next="${id+1}">${id<5?lessons[id+1].title:'Проверка знаний'} ${icon('arrow')}</button></div></div>`:''}
        </div>
      </div>
    </section>`;
  }
  function journal(){
    const a=N.data.runs;
    return `<div class="prose"><p>Каждый завершённый пуск записывается автоматически. JSON переносит весь журнал. CSV открывается в таблицах. Включены ответы на проверку и личные заметки.</p>
      <div class="buttons"><button class="secondary" data-export="csv">${icon('download')}CSV</button>
      <button class="secondary" data-export="json">${icon('download')}JSON</button>
      <button class="mutedbtn" id="importButton">${icon('upload')}Загрузить JSON</button></div>
      <p class="mini" local-f9f81afd>При импорте добавятся новые пуски. Дубликаты пропускаются. Если есть результаты проверки, они сохранятся без замены.</p>
      <p role="status" id="importMessage"></p>
      ${PairView.choices().some(list=>list.length>1)?'<div class="buttons"><button class="primary teal" data-pair>Сравнить два пуска</button></div>':''}
      ${a.length?`<h3>Пуски · ${a.length}</h3>
        <p class="mini">Откройте две записи для сравнения. Чтобы проверить другую гипотезу, верните условия на стенд.</p>
        <div class="ledger">${a.slice().reverse().map((r,i)=>`<details data-index="${a.length-1-i}">
          <summary><em>${a.length-i}</em><span>${lessons[r.lab].title}${r.opened?' ✓':''}</span><time>${new Date(r.at).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'})}</time></summary>
          <div></div></details>`).join('')}</div>`:
        '<div class="banner">Пока нет пусков. Выберите прогноз, запустите установку и дождитесь финиша.</div>'}</div>`;
  }
  function record(r,i) {
    return `${tags(r)}${compare(r)}${readings(r,N.measurement(r),true)}
      ${r.note?`<p class="quote">${esc(r.note)}</p>`:''}
      <div class="buttons"><button class="secondary" data-load="${i}">Посмотреть пуск</button>
      <button class="mutedbtn" data-retry="${i}">Повторить условия</button></div>`;
  }
  return {result,feedback,readings,compare,chart,record,journal,table};
})();

// Cross-run comparison keeps both input sets in view and separates a controlled change from a confound.
const PairView=(()=>{
  const N=Notebook,R=Results;
  function choices(){
    const a=N.data.runs,r=a.map((x,i)=>({i,lab:x.lab}));
    return lessons.map((l,id)=>r.filter(x=>x.lab===id).map(x=>x.i));
  }
  function metrics(r){
    const c=r.setup,m=N.measurement(r);
    return [
      ()=>[['Время финиша, с',fmt(m.rows.at(-1).t)],['Средняя пауза, с',short(m.period,4)],['Макс. отклонение, с',short(m.maxDev,4)],...m.rows.map(v=>['Пауза №'+v.i+', с',fmt(v.dt)])],
      ()=>[['Масса воды, кг',fmt(m.mass,3)],['Часы, с',fmt(m.t,3)],['Фотодатчик, с',fmt(m.tt)],['Разность, с',signed(m.error,3)],['Ошибка весов по времени, с','±'+short(m.half,4)],['Тайм-аут',r.timeout?'Да':'Нет']],
      ()=>[['Путь, м',fmt(m.answer)],['Средняя скорость, м/с',fmt(m.mean,3)],['Последний участок, м',fmt(m.rows.at(-1).dx)],['Скорость на нём, м/с',fmt(m.rows.at(-1).v,3)]],
      ()=>[['Падение А, с',fmt(m.rows[0].t)],['Падение Б, с',fmt(m.tt)],['Время Б / время А',fmt(m.ratio,3)],['Разница времён, с',fmt(m.tt-m.rows[0].t)]],
      ()=>[['Время, с',fmt(m.tt)],['Шар с перрона, м',signed(m.ground)],['Вагон с перрона, м',signed(m.car)],['Шар в вагоне, м',signed(m.relative)]],
      ()=>[['Суммарная сила до снятия, Н',short(c.force-c.brake)],['Ускорение, м/с²',fmt(m.acc,3)],['Скорость в конце, м/с',fmt(m.answer)],['Путь, м',fmt(m.rows.at(-1).x)]]
    ][r.lab]();
  }
  function settings(r){
    const k=r.lab;
    return Object.entries(N.titles[k]).map(([field,t])=>{
      const v=r.setup[field],u=N.units[k][field];return [t+(u?', '+u:''),labels[v]||short(v)];
    }).concat(k===0?r.setup.gates.map((s,i)=>['Струна №'+(i+1)+', м',fmt(s,3)]):[]);
  }
  function table(name,left,right,i,j){
    const l=new Map(left),r=new Map(right),fields=[...new Set([...l.keys(),...r.keys()])];
    return R.table(name,['Величина','№'+(i+1),'№'+(j+1)],fields.map(k=>[k,l.get(k)??'—',r.get(k)??'—']),fields.map(k=>l.get(k)!==r.get(k)?'hot':''));
  }
  function view(id,first,second){
    const set=choices(),a=N.data.runs;
    if(!set[id]||set[id].length<2)id=set.findIndex(v=>v.length>1);
    if(id===-1)return '<p>Завершите два пуска одного опыта.</p>';
    const list=set[id];
    let j=list.includes(second)?second:list.at(-1);
    let i=list.includes(first)&&first!==j?first:list.filter(x=>x!==j).at(-1);
    const l=a[i],r=a[j],L=settings(l),B=settings(r);
    const changes=new Set([...L,...B].map(z=>z[0]));
    let different=0;
    for(const k of changes) if(new Map(L).get(k)!==new Map(B).get(k))different++;
    const pick=(which,active)=>`<label class="pairPick">${which==='one'?'Первый':'Второй'} пуск<select id="${which}">${list.map(k=>`<option value="${k}" ${k===active?'selected':''}>№${k+1} · ${new Date(a[k].at).toLocaleTimeString('ru-RU')}</option>`).join('')}</select></label>`;
    return `<div class="prose" id="pair">
      <label class="pairPick">Опыт<select id="whichLab">${set.map((ids,k)=>ids.length>=2?`<option value="${k}" ${id===k?'selected':''}>${lessons[k].title}</option>`:'').join('')}</select></label>
      <div class="row">${pick('one',i)}${pick('two',j)}</div>
      <div class="banner ${different>1?'warn':''}">${different===0?'Условия совпадают. Сравните повторяемость измерений.':different===1?'Изменилось одно условие. Как оно повлияло на результаты?':'Изменились сразу несколько условий. Чтобы установить причину, повторите пуск, поменяв только одно.'}</div>
      <h3>Условия</h3>${table('Условия двух пусков',L,B,i,j)}
      <h3>Показания</h3>${table('Сравнение показаний',metrics(l),metrics(r),i,j)}
      <p class="mini">Цветом выделены различия. Значения округлены по показаниям приборов. Сравните их с пределами погрешности в записях.</p>
      <div class="buttons"><button data-retry="${j}" class="secondary">Повторить №${j+1}</button><button class="link" data-book>Все записи</button></div>
    </div>`;
  }
  return {view,choices};
})();

;
'use strict';
(()=>{
  const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
  const P=Physics,N=Notebook,R=Results,S=Signals;
  const rateDefault=[1,1,1,.5,.25,1];
  const initial=id=>({id,c:P.init(id),rate:rateDefault[id],frame:'ground',phase:'idle',sel:0,pred:null,draft:'',last:null,t:0,advanced:false,source:'own'});
  const cache=lessons.map((_,i)=>initial(i));
  let a=cache[0],job=null,raf=0,reference=0,gesture=null,notice=0,playingRef=null;
  let reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const manual=()=>a.id===1&&a.c.mode==='manual';
  const uid=()=>a.id+1;
  const name=()=>lessons[a.id];
  const duration=()=>P.events(a.id,a.c).at(-1);
  const completed=id=>N.data.runs.some(r=>r.lab===id&&r.opened);
  const elasped=(when=performance.now())=>job?job.offset+Math.max(0,when-job.since)*a.rate/1000:a.t;
  const vnum=x=>/^[-+]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(String(x).trim().replace('−','-'))?Number(String(x).trim().replace('−','-').replace(',','.')):NaN;
  function toast(msg){
    clearTimeout(notice);$('#toast').textContent=msg;
    notice=setTimeout(()=>$('#toast').textContent='',3500);
  }
  function show(title,html,wide=false){
    const modal=$('#modal');
    if(a.phase==='running'){
      if(manual()){cancelTrial();toast('Ручной пуск остановлен. Запустите опыт ещё раз.');}
      else pause();
    }
    cancelRef();
    modal.classList.toggle('wide',wide);
    $('#modalHeading').textContent=title;
    $('#modalBody').innerHTML=html;
    if(!modal.open)modal.showModal();
    modal.scrollTop=0;$('#close').focus({preventScroll:true});
  }
  function close(){if($('#modal').open)$('#modal').close();}
  function exam(){show('Проверка знаний',Exam.home());}
  function journal(){show('Лабораторный журнал',R.journal(),true);}
  function guide(){
    show(name().title,`<div class="prose"><p><b>${name().objective}</b></p>
      <ol>${name().guide.map(s=>`<li>${s}</li>`).join('')}</ol>
      <p class="mini">Все показания даёт численная модель с виртуальными приборами. Завершённый опыт записывается автоматически.</p>
      <div class="buttons"><button class="primary" data-close>К установке</button>${!N.data.runs.length&&!N.data.exams.before?'<button class="secondary" data-test>Пройти входную проверку</button>':''}</div></div>`);
  }
  function help(){
    show('Как работать в лаборатории',`<div class="prose">
      <h3>От прогноза к закону</h3>
      <p>Выберите прогноз или введите число. Запустите опыт. Измените одно условие и повторите. Сравните записи в журнале. Под таблицей или рядом с ней запишите свою версию закона, затем откройте разбор.</p>
      <p>На панели опыта есть кнопка «Ход опыта» с планом для каждого стенда. Проходить главу можно в любом порядке. Галочка отмечает записанный вывод и открытый разбор.</p>
      <h3>Управление</h3>
      <ul><li><b>Пробел</b> вне полей и кнопок — пуск, пауза, продолжение или перекрытие воды. На кнопке — её обычное действие.</li>
      <li><b>Tab</b> выбирает элемент. <b>Стрелки</b> меняют значение ползунка. <b>Esc</b> закрывает диалог.</li>
      <li>Струны можно тащить пальцем, мышью или выбирать по номеру. Шаг ползунка 0,001 м, кнопок ±0,010 м. Последняя отметка закреплена. При тесной расстановке пользуйтесь номерами.</li>
      <li>Круговая стрелка возвращает тело на старт, сохраняя настройки и замеры. «Начальные условия» восстанавливают исходные параметры.</li>
      <li>Скорость показа меняет только воспроизведение. Ручные водяные часы всегда идут в реальном времени. Без звука доступны вспышки и отсчёты.</li></ul>
      <label class="row"><input type="checkbox" id="reduce" ${reduce?'checked':''}>Меньше движения — обновлять сцену по отметкам</label>
      <h3>Где записи</h3>
      <p>Хранилище браузера для локальных файлов может быть отключено или зависеть от пути к файлу. Скачайте JSON до закрытия страницы и загрузите его в журнале на другом устройстве. Имена не требуются. Файл содержит ваши тексты и ответы.</p>
      <p>Для надёжного запуска скачайте HTML и откройте в полноценном браузере. Встроенный просмотрщик может ограничивать JavaScript, сохранение или звук.</p>
      <div class="buttons"><button class="secondary" data-test>Проверка знаний</button><button class="mutedbtn" data-sources>Об источниках</button></div></div>`);
  }
  function sources(){
    show('Модели и источники',`<div class="prose"><p>«Капица 2.0» — самостоятельный учебный проект. Тексты, рисунки и программа созданы для этой лаборатории. Фамилия в названии не означает авторства или одобрения издания.</p>
    <h3>Откуда взялись струны</h3>
    <p>В «Беседах…» 1638 года Галилей описал скатывание шара по желобу. Для измерения времени он собирал воду из тонкой струи и взвешивал её. В этом описании нет свидетельства об использовании колокольчиков.</p>
    <p>В 2005 году Ф. Рисс, П. Херинг и Д. Наврат опубликовали реконструкцию с восемью струнами. После собственного вывода в первом опыте можно испытать их координаты. Мы заимствуем только численные данные. Звуковой метод остаётся исторической гипотезой.</p>
    <p>Работа 2021 года о виртуальном парке физики подсказала идею проверить ненулевую скорость в начале спуска. Это пример учебной постановки. Доказательств эффекта именно нашей лаборатории пока нет.</p>
    <h3>Расчёты и ограничения</h3>
    <p>Физические координаты считаются в СИ. Угол вводится в градусах и переводится в радианы. Земное ускорение принято равным 9,81 м/с². Показания округляются до деления прибора. Точной координате в модели соответствует ближайшее деление виртуальной линейки.</p>
    <p>События рассчитываются независимо от кадров экрана. Звук и ввод могут запаздывать на устройстве. Размеры приборов, тел и толщины линий условны. При смене опыта или диапазона меняется масштаб. Подробные условия каждого опыта приведены в разборе.</p>
    <h3>Литература</h3>
    <ol>
      <li><a target="_blank" rel="noopener noreferrer" href="https://oll-resources.s3.us-east-2.amazonaws.com/oll3/store/titles/753/Galileo_0416_EBk_v6.0.pdf#page=146">Галилей. Две новые науки, третий день</a>. 1638. Английский перевод, с. 146 PDF.</li>
      <li>Rieß, Heering, Nawrath. <a target="_blank" rel="noopener noreferrer" href="https://www.researchgate.net/publication/254334167_Reconstructing_Galileo%27s_Inclined_Plane_Experiments_for_Teaching_Purposes">Reconstructing Galileo’s Inclined Plane Experiments for Teaching Purposes</a>. IHPST, 2005, таблица 2. <a target="_blank" rel="noopener noreferrer" href="https://physikdidaktik.uni-bremen.de/publikationen/riess-f-et-al-2005-reconstructing-galileos-inclined-plane-experiments-for-teaching-purposes/">Карточка Бременского университета</a>.</li>
      <li>Marrara, Saija, Wanderlingh, Vasi. <a target="_blank" rel="noopener noreferrer" href="https://iris.unime.it/retrieve/ea550307-f745-471b-a4f8-0c5221d5532b/3221720.pdf#page=3">Minecraft: A means for the teaching and the disclosure of physics</a>. 2021, раздел 3.2.</li>
      <li>OpenStax. <a target="_blank" rel="noopener noreferrer" href="https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion">University Physics, т. 1</a>. Главы 3–5 и 11.</li>
    </ol>
    <p class="mini">Интернет нужен только при переходе по внешним ссылкам. Шрифты Manrope и Lora встроены по SIL Open Font License 1.1.</p></div>`);
  }
  function updateRoute(){
    $('#route').innerHTML=lessons.map((l,i)=>`${i?'<div class="connector"></div>':''}<button class="navstep ${completed(i)?'done':''}" data-id="${i}" ${a.id===i?'aria-current="step"':''} title="${l.title}${completed(i)?'. Разбор открыт':''}"><span>${completed(i)?icon('check'):'0'+(i+1)}</span>${l.name}<span class="sr">. ${l.title}${completed(i)?'. Разбор открыт':''}</span></button>`).join('');
    $('#count').textContent=N.data.runs.length;
    $('#book').title='Открыть журнал';
  }
  function prediction(){
    const l=name();
    const pick=a.id===0?`<div class="choices predict" role="group" aria-labelledby="question">${['shorter','equal','longer'].map((k,j)=>{
      const d=[[2,29,44,52],[2,19,36,53],[2,10,25,52]][j];
      return `<button type="button" class="chip" data-guess="${k}" aria-pressed="${a.pred===k}"><svg class="rhythm" viewBox="0 0 56 16" aria-hidden="true">${d.map(x=>`<rect x="${x-1}" y="2" width="3" height="12" rx="1.5" fill="currentColor"/>`).join('')}</svg>${labels[k]}</button>`;
    }).join('')}</div>`:`<div class="row"><label class="entry" local-83725d2c><input id="guess" inputmode="decimal" autocomplete="off" maxlength="12" placeholder="Например, 1,25" value="${esc(a.draft)}" aria-labelledby="question unit"><span id="unit">${l.unit}</span></label>${a.id===4?'<button class="adjustbtn" id="negate" aria-label="Изменить знак">±</button>':''}</div>`;
    $('#prediction').innerHTML=`<h2 class="secTitle">${icon('predict')}Ваш прогноз</h2><p class="question" id="question">${l.question}</p>${pick}<div id="predError" class="error" role="alert" hidden></div>`;
  }
  const formatRange=(k,v,unit)=>short(v)+((unit==='°'||!unit)?'':' ')+unit;
  function slider(k,title,min,max,step,unit,val=a.c[k]){
    return `<div class="group"><div class="setting"><label for="p-${k}">${title}</label><output class="value" id="o-${k}" for="p-${k}">${formatRange(k,val,unit)}</output></div><input aria-valuetext="${formatRange(k,val,unit)}" type="range" min="${min}" max="${max}" step="${step}" value="${val}" id="p-${k}" data-param="${k}" data-unit="${unit}"></div>`;
  }
  function choices(k,title,values,selected=a.c[k]){
    return `<div class="group"><div class="setting" id="l-${k}">${title}</div><div class="choices" role="group" aria-labelledby="l-${k}">${values.map(([v,t])=>`<button class="chip" data-kind="${k}" data-value="${v}" aria-pressed="${selected===v}">${t}</button>`).join('')}</div></div>`;
  }
  function position(){
    const gs=a.c.gates,s=a.sel,val=gs[s],[min,max]=P.range(gs,s);
    return `<div class="setting"><span>Струна</span><div class="gatenums ${gs.length>4?'many':''}" role="group" aria-label="Выберите струну">${gs.slice(0,-1).map((_,i)=>`<button data-select="${i}" aria-label="Струна ${i+1}" aria-pressed="${s===i}">${i+1}</button>`).join('')}</div></div>
      <div class="position" local-f9f81afd><button class="adjustbtn" id="minus" data-step="-0.01" title="На 0,01 м к старту" aria-label="На 0,01 м к старту">${icon('minus')}</button>
      <label class="entry"><input id="position" inputmode="decimal" maxlength="8" value="${fmt(val,3)}" aria-label="Расстояние от старта до струны ${s+1}, м"><span>м</span></label>
      <button class="adjustbtn" id="plus" data-step="0.01" title="На 0,01 м к финишу" aria-label="На 0,01 м к финишу">${icon('add')}</button></div>
      <input id="tuner" type="range" min="${min}" max="${max}" step="0.001" value="${val}" aria-valuetext="${fmt(val,3)} м" aria-label="Точная настройка струны ${s+1}">`;
  }
  function adjust(){
    const c=a.c;
    const body=[
      ()=>`<div class="group" id="positionBox">${position()}</div>${slider('angle','Угол наклона',1,13,.1,'°')}
      <details id="more" ${a.advanced?'open':''}><summary>Условия опыта</summary>
      ${choices('model','Тело',[['sphere','Шар · качение'],['block','Брусок · скольжение']])}
      ${slider('v0','Начальная скорость',0,.8,.1,'м/с')}
      ${choices('amount','Струны и длина дорожки',[[4,'4 · 2 м'],[8,'8 · 1,976 м']],c.gates.length)}
      <p class="asideNote">При смене числа струн они встанут на равных расстояниях. Последняя закреплена.</p>
      <button class="link" data-preset="flat">Равные расстояния</button></details>`,
      ()=>`${choices('mode','Остановка воды',[['manual','Вручную'],['auto','Автомат']])}
      <p class="asideNote">${manual()?'При ударе нажмите «Перекрыть» или пробел.':'Клапан закроется при ударе.'}</p>
      ${slider('length','Длина дорожки',.5,2,.125,'м')}
      ${slider('angle','Угол наклона',2,10,.5,'°')}
      ${slider('rate','Расход воды',.01,.04,.01,'кг/с')}
      ${choices('scale','Цена деления весов, кг',[[.001,'0,001'],[.005,'0,005'],[.01,'0,010']])}`,
      ()=>`${slider('v0','Начальная скорость',.4,1.6,.1,'м/с')}${slider('acc','Ускорение',0,.8,.1,'м/с²')}
      ${choices('dt','Интервал снимков, с',[[.25,'0,25'],[.5,'0,5'],[1,'1']])}
      ${choices('scale','Цена деления линейки, м',[[.01,'0,01'],[.05,'0,05'],[.1,'0,10']])}`,
      ()=>`${choices('planet','Небесное тело',Object.keys(P.planets).map(k=>[k,labels[k]]))}
      ${slider('height','Высота Б',2,12,.5,'м')}
      ${choices('ratio','Высота А от высоты Б',[[.25,'¼'],[.5,'½'],[1,'Та же']])}
      ${choices('mass','Масса А, кг',[[.25,'0,25'],[1,'1'],[4,'4']])}<p class="asideNote">Масса Б постоянна и равна 1 кг. Оба шара стартуют из покоя.</p>`,
      ()=>`${choices('frame','Наблюдатель',[['ground','Перрон'],['train','Вагон']],a.frame)}
      ${slider('speed','Скорость вагона',-2,2,.25,'м/с')}
      ${slider('throw','Бросок вдоль вагона',-1.5,1.5,.25,'м/с')}
      ${slider('height','Высота над полом',1,2,.2,'м')}<p class="asideNote">Вправо — плюс. Бросок задан относительно вагона. Наблюдателя можно менять во время пуска.</p>`,
      ()=>`${slider('mass','Масса тележки',1,4,.5,'кг')}
      ${slider('force','Сила вправо',0,4,.5,'Н')}
      ${slider('brake','Встречная сила',0,c.force,.5,'Н')}
      ${choices('pulse','Длительность толчка, с',[[.5,'0,5'],[1,'1'],[1.5,'1,5']])}
      <p class="asideNote">Обе силы выключаются вместе. Встречная сила ограничена силой вправо.</p>`
    ][a.id]();
    $('#adjust').innerHTML=`<h2 class="secTitle">${icon('tune')}Настройка</h2>${body}<div class="optionset"><button class="link" id="original">${icon('back')}Начальные условия</button></div>`;
    $$('input[type=range]').forEach(paintRange);
    if($('#more'))$('#more').ontoggle=ev=>{if(ev.currentTarget.isConnected)a.advanced=ev.currentTarget.open;};
  }
  function paintRange(el){
    const percent=(Number(el.value)-Number(el.min))/(Number(el.max)-Number(el.min)||1)*100;
    el.style.setProperty('--pct',percent+'%');
  }
  function locks(){
    const busy=!!job;
    $('.bench').classList.toggle('busy',busy);
    $$('.controls button,.controls input').forEach(el=>{el.disabled=busy&&el.dataset.kind!=='frame';});
    if($('#p-brake'))$('#p-brake').disabled=busy||!a.c.force;
    $('#rate').disabled=busy||manual();
    $('#rate').value=String(a.rate);
    $('#audio').setAttribute('aria-pressed',String(S.enabled));
    $('#audio').innerHTML=icon(S.enabled?'sound':'mute');
    $('#audio').title=S.enabled?'Выключить звук':'Включить звук';
    const status={idle:'Готово к пуску',running:manual()&&job?.stop!==null?'Клапан закрыт':'Идёт опыт',done:'Опыт завершён',paused:'Пауза'};
    $('#status').textContent=status[a.phase];
    const [sym,caption]=a.phase==='running'?(manual()?['stop','Перекрыть']:['pause','Пауза']):a.phase==='paused'?['play','Продолжить']:['play','Пуск'];
    $('#run').innerHTML=icon(sym)+caption;
    $('#run').disabled=!!job&&manual()&&job.stop!==null;
  }
  function draw(){
    const top=a.id===0?(a.c.gates.length>4?62:20):0;
    $('#stage').setAttribute('viewBox','0 '+(-top)+' 860 '+(348+top));
    $('#stage').innerHTML=Scene.draw(a.id,a.c,a.sel);
    $('#diagram').textContent=lessons[a.id].title+'. '+N.params({lab:a.id,setup:a.c,source:a.source}).join('. ')+
      (a.id===0?'. Координаты в метрах от старта '+a.c.gates.map((x,i)=>(i+1)+' — '+fmt(x,3)).join(', ')+'. Последняя закреплена.':'');
    Scene.pose(a.id,a.c,a.t,a.frame,a.id===1&&a.phase==='done'?(a.last.stop??duration()):null);
    timer(a.t);
  }
  function timer(t){
    const val=manual()&&job?'—':fmt(P.rounded(t,.01));
    if($('#timer').dataset.val!==val){
      $('#timer').dataset.val=val;$('#timer').innerHTML=val+' <small>с</small>';
    }
  }
  function scale(events,end,kind,live=false){
    const all=[0,...events];
    return `<div class="scale ${kind==='real'&&all.length<=5?'timed':''}" aria-hidden="true">
      ${a.id===0&&kind==='real'?all.map((_,i)=>`<span class="mark target" data-plot="--x:${100*i/events.length}%"></span>`).join(''):''}
      ${all.map((t,i)=>`<span data-hit="${i}" class="mark ${kind}" data-plot="--x:${100*t/end}%;opacity:${live&&i?0:1}"></span>${!live&&kind==='real'&&i&&events.length<=4&&(t-all[i-1])/end>.105?`<span class="interval" data-plot="--x:${50*(t+all[i-1])/end}%">${fmt(t-all[i-1])}</span>`:''}`).join('')}
      <span class="needle" hidden></span></div>`;
  }
  function trace(){
    const l=a.id,done=a.phase==='done',live=!!job;
    const captions=[
      'Перетащите струны за номера или задайте их координаты. Последняя закреплена.',
      manual()?'При звоне перекройте воду кнопкой пуска или пробелом.':'Фотодатчик перекроет воду при ударе.',
      'Метки появятся в моменты съёмки. Каждая пауза равна '+short(a.c.dt)+' с.',
      'Оба шара стартуют одновременно. При ударе загорается площадка.',
      'Сравните след с перрона и из вагона, не меняя бросок.',
      'Верхние стрелки показывают приложенные силы. Щелчки идут через 0,5 с.'
    ];
    const header=['Ритм ударов','Время до удара','Снимки тележки','Касание дна','Время полёта','Датчик скорости'][l];
    let ticks=[],T=1;
    if(done){
      const o=N.measurement(a.last);
      ticks=l===0?o.rows.map(v=>v.t):P.events(l,a.c).map(t=>P.rounded(t,.01));T=ticks.at(-1);
    }
    const graph=done?scale(ticks,T,'real'):live?scale(job.events,job.end,'real',true):scale(Array.from({length:l===0?a.c.gates.length:4},(_,i)=>(i+1)/(l===0?a.c.gates.length:4)),1,'');
    const side=done&&l===0?`<span class="listen"><button class="link" id="replay" aria-label="Повторить ритм пуска">${icon('ear')}Повторить</button><button class="link" id="reference">Ровный ритм</button></span>`:live?'Измерение…':done?'Время, с':l===0?'Цель · равные паузы':'Часы · 0,01 с';
    $('#trace').innerHTML=`<div class="plothead"><strong>${header}</strong>${side}</div>${graph}
      <div class="tracecaption" aria-live="polite">${done?R.feedback(a.last)+' <button class="link" data-results>К измерениям ↓</button>':live?(manual()?'Перекройте струю при ударе.':'Смотрите на появление отметок.'):captions[l]}</div>`;
  }
  function data(edit=false){
    if(a.last){
      $('#data').innerHTML=(a.phase==='done'?'':'<p class="tag" local-3e47b193>Предыдущий пуск</p>')+R.result(a.last,edit);
      if($('#power'))paintRange($('#power'));
    }else{
      const noTrials=!N.data.runs.length&&!N.data.exams.before;
      $('#data').innerHTML=`<section class="paper empty"><span class="decor">${icon('table')}</span><div class="copy"><h3>Показания приборов</h3>
      <p>Здесь появятся измерения и поле для вашего закона. Каждый пуск запишется в журнал.</p></div>
      ${noTrials?'<button class="link" data-test>Проверить себя до опыта</button>':'<button class="link" data-book>Мой журнал</button>'}</section>`;
    }
  }
  function render(){
    updateRoute();$('#title').textContent=name().title;$('#objective').textContent=name().objective;
    document.title=name().title+' · Капица 2.0';
    prediction();adjust();draw();locks();trace();data();$('#hint').textContent='';
  }
  function go(id,top=true){
    if(id===6){exam();return;}
    close();terminate();a=cache[id];render();
    if(top){window.scrollTo({top:0});$('#work').focus({preventScroll:true});}
  }
  function loadRun(index,retry){
    const r=N.data.runs[index];if(!r)return;
    terminate();a=cache[r.lab]=initial(r.lab);a.c=P.clone(r.setup);a.rate=r.rate;a.source=r.source;
    if(!retry){
      a.t=duration();a.phase='done';a.pred=r.pred;a.last=r;a.draft=a.id?short(r.pred):'';
    }
    go(r.lab);
    if(!retry)$('#data').scrollIntoView({block:'start'});
  }
  function changed(){
    cancelRef();
    if(a.phase==='done'){
      a.phase='idle';a.t=0;a.pred=null;a.draft='';
      prediction();locks();
      if(a.last&&!$('#data>.tag'))$('#data').insertAdjacentHTML('afterbegin','<p class="tag" local-3e47b193>Предыдущий пуск</p>');
    }
    clearError();$('#hint').textContent='';
  }
  function setPos(value,notify=false) {
    if(job||a.id!==0)return;
    const g=a.c.gates,s=a.sel,old=g[s];
    P.move(g,s,value);
    if(old!==g[s]){changed();a.source='own';}
    const field=$('#position'),tune=$('#tuner');
    field.value=fmt(g[s],3);tune.value=g[s];tune.setAttribute('aria-valuetext',fmt(g[s],3)+' м');paintRange(tune);
    if(notify&&(!Number.isFinite(value)||Math.abs(value-g[s])>.00051)){
      const [lo,hi]=P.range(g,s);
      toast('Диапазон этой струны от '+fmt(lo,3)+' до '+fmt(hi,3)+' м.');
    }
    draw();trace();
  }
  function selectGate(i,focus=false){
    if(job||a.id!==0||i>=a.c.gates.length-1)return;
    a.sel=i;$('#positionBox').innerHTML=position();
    paintRange($('#tuner'));draw();
    if(focus)$('#positionBox [aria-pressed=true]').focus({preventScroll:true});
  }
  function config(k,v,focus=true){
    if(k==='frame'){
      a.frame=v;$$('[data-kind=frame]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.value===v)));
      Scene.pose(4,a.c,a.t,a.frame);return;
    }
    if(job)return;
    changed();
    if(k==='amount'){
      const step=v===4?.5:.247;
      a.c.gates=Array.from({length:v},(_,i)=>P.clean(step*(i+1)));a.sel=0;a.source='own';
    }else if(k==='initial'){
      a.c=P.init(a.id);a.sel=0;a.frame='ground';a.rate=rateDefault[a.id];a.source='own';
      a.pred=null;a.draft='';prediction();
    }else a.c[k]=v;
    if(manual())a.rate=1;
    adjust();draw();trace();locks();
    if(focus){
      const choice=$('[data-kind="'+k+'"][aria-pressed=true]');if(choice)choice.focus({preventScroll:true});
    }
  }
  function preset(k){
    if(job)return;
    if(k==='flat'){config('amount',a.c.gates.length,false);return;}
    changed();a.c=P.init(0);a.sel=0;a.source=k;
    if(k==='archive'){a.c.gates=P.DATA.slice();a.c.angle=1.9;}
    if(k==='ideal')a.c.gates=[.125,.5,1.125,2];
    a.pred=null;render();$('#work').scrollIntoView();
    $('#hint').textContent=k==='archive'?'Установлены координаты восьми струн из таблицы 2. Время рассчитает модель.':'Контрольная расстановка. Измените наклон или добавьте начальную скорость.';
  }
  function clearError(){
    $('#prediction').classList.remove('invalid');$('#predError').hidden=true;$('#predError').textContent='';
    if($('#guess'))$('#guess').removeAttribute('aria-invalid');
  }
  function validateGuess(){
    if(a.id!==0)a.pred=vnum($('#guess').value);
    if(!N.validPrediction(a.id,a.pred)){
      $('#prediction').classList.add('invalid');
      const el=$('#predError');el.hidden=false;
      el.textContent=a.id===0?'Перед пуском выберите прогноз.':'Введите '+(a.id===4?'число':'неотрицательное число')+' до 10 000.';
      if($('#guess'))$('#guess').setAttribute('aria-invalid','true');
      const q=$('#guess')||$('[data-guess]');
      q.focus({preventScroll:true});$('#prediction').scrollIntoView({block:'nearest'});
      return false;
    }
    clearError();return true;
  }
  function cancelRef(){
    if(reference){cancelAnimationFrame(reference);reference=0;S.cancel();const b=$('#reference'),p=$('#replay');if(b)b.textContent='Ровный ритм';if(p){p.innerHTML=icon('ear')+'Повторить';p.setAttribute('aria-label','Повторить ритм пуска');}playingRef=null;const needle=$('.needle');if(needle)needle.hidden=true;}
  }
  function hearReference(actual=false){
    if(reference){const same=actual===playingRef;cancelRef();if(same)return;}
    if(job||!a.last||a.id!==0)return;
    playingRef=actual;
    const o=N.measurement(a.last),times=actual?P.events(0,a.last.setup):o.rows.map(v=>v.i*o.period),T=times.at(-1),start=performance.now()+70;
    S.schedule(times,a.rate,0,actual?'bell':'reference',.07);
    const b=$(actual?'#replay':'#reference');
    b.innerHTML=icon('stop')+'Остановить';
    if(actual)b.setAttribute('aria-label','Остановить повтор');
    const needle=$('.needle');needle.hidden=false;
    const step=()=>{
      const u=Math.max(0,performance.now()-start)*a.rate/1000;needle.style.left=Math.min(100,u/T*100)+'%';
      needle.style.background=[0,...times].some(t=>t<=u&&(u-t)/a.rate<.09)?'#be4320':'#23534d';
      if(u>T+.12*a.rate){cancelRef();return;}
      reference=requestAnimationFrame(step);
    };
    reference=requestAnimationFrame(step);
  }
  function terminate(){
    cancelRef();cancelAnimationFrame(raf);S.cancel();
    if(job){a.phase='idle';a.t=0;}
    job=null;
  }
  function cancelTrial(){
    terminate();a.phase='idle';a.t=0;draw();locks();trace();
    if(a.last&&!$('#data>.tag'))$('#data').insertAdjacentHTML('afterbegin','<p class="tag" local-3e47b193>Предыдущий пуск</p>');
    $('#hint').textContent='';
  }
  function start(){
    if(!validateGuess())return;
    $('#announcement').textContent='';
    if(!P.validate(a.id,a.c)){toast('Проверьте параметры установки.');return;}
    cancelRef();S.cancel();a.t=0;a.phase='running';
    const events=P.events(a.id,a.c),end=events.at(-1);
    job={events,end,offset:0,stop:null,timeout:false,since:0,last:-1,flash:0,warned:false,previous:-1,pred:a.pred};
    $('#hint').textContent='';draw();locks();trace();
    if(a.last&&!$('#data>.tag'))$('#data').insertAdjacentHTML('afterbegin','<p class="tag" local-3e47b193>Предыдущий пуск</p>');
    if(window.innerWidth<=880&&$('.bench').getBoundingClientRect().top<0)$('.bench').scrollIntoView({block:'start'});
    play();
  }
  function play(){
    if(!job)return;
    a.phase='running';locks();
    if(S.enabled&&!S.prepare()){S.enabled=false;locks();toast('Звук недоступен. Следите за отметками.');}
    const delay=.075;
    S.schedule(job.events,a.rate,job.offset,a.id<=1?'bell':'pulse',delay);
    job.since=performance.now()+delay*1000;
    raf=requestAnimationFrame(tick);
  }
  function pause(){
    if(!job||manual())return;
    a.t=Math.min(job.end,elasped());
    job.offset=a.t;cancelAnimationFrame(raf);S.cancel();a.phase='paused';locks();
    Scene.pose(a.id,a.c,a.t,a.frame,a.id===1?job.end:null);
    timer(a.t);
  }
  function hit(i,now){
    const marks=$$('.scale [data-hit]');
    if(marks[i+1])marks[i+1].style.opacity='1';
    const g=$$('#stage .gate')[i];if(g)g.classList.add('hit');
    if(a.id===2)Stage.attr('#flash','fill','#ffb22b');
    if(a.id===3){const pad=$$('#stage .pad')[i];if(pad)pad.setAttribute('fill','#c34b25');}
    job.flash=now;
  }
  function endFlash(){
    $$('#stage .hit').forEach(t=>t.classList.remove('hit'));
    if($('#flash'))Stage.attr('#flash','fill','#a6522a');
  }
  function tick(now){
    if(!job||a.phase!=='running')return;
    const t=elasped(now),{events,end}=job;
    a.t=Math.min(t,end);
    if(manual()&&t>=end+1.5&&job.stop===null){job.timeout=true;job.stop=end+1.5;}
    if(job.flash&&now-job.flash>145){endFlash();job.flash=0;}
    const last=job.last;
    while(job.last+1<events.length&&events[job.last+1]<=t)hit(++job.last,now);
    if(!reduce||job.last!==last||manual()||job.previous===-1){
      Scene.pose(a.id,a.c,t,a.frame,a.id===1?(manual()?job.stop??(end+1.5):end):null);
      job.previous=t;
    }
    timer(a.t);
    const needle=$('.needle');needle.hidden=reduce;needle.style.left=Math.min(100,t/end*100)+'%';
    if(t>.25&&S.enabled&&!S.available&&!job.warned){job.warned=true;toast('Устройство не включило звук. Ориентируйтесь по шкале.');}
    if(t>=end&&(!manual()||job.stop!==null)){finish();return;}
    raf=requestAnimationFrame(tick);
  }
  function finish(){
    const j=job;job=null;a.t=j.end;a.phase='done';
    const r=N.add(a.id,a.c,j.pred,a.rate,j.stop,j.timeout,a.source);a.last=r;
    Scene.pose(a.id,a.c,Math.max(a.t,j.stop||0),a.frame,a.id===1?(j.stop??j.end):null);timer(a.t);
    locks();trace();data();updateRoute();
    $('#announcement').textContent='Опыт завершён. '+$('.tracecaption').textContent+' '+$('#data .banner').textContent;
    if(!N.persistent)$('#hint').textContent='Запись в памяти вкладки. Скачайте JSON, чтобы сохранить её после закрытия.';
    setTimeout(()=>{if(!job&&a.last===r)endFlash();},170);
  }
  function activate(){
    if(a.phase==='running'&&manual()){
      if(job.stop===null){
        const captured=elasped();
        job.stop=Math.min(captured,job.end+1.5);job.timeout=captured>job.end+1.5;
        locks();
        if(captured>=job.end){cancelAnimationFrame(raf);finish();}
      }
    }else if(a.phase==='running')pause();
    else if(a.phase==='paused')play();
    else start();
  }
  function toggleSound(){
    S.enabled=!S.enabled;
    if(S.enabled&&!S.prepare()){S.enabled=false;toast('В этом браузере нет доступного аудиовыхода. Вы можете следить за отметками.');}
    if(S.enabled&&job&&a.phase==='running')S.schedule(job.events,a.rate,elasped()+.015*a.rate,a.id<=1?'bell':'pulse',.015);
    locks();
  }
  function reveal(){
    const note=$('#note').value.trim();if(note.length<5){
      $('#noteError').textContent='Запишите свою версию своими словами, хотя бы пять знаков.';$('#note').focus();return;
    }
    a.last.note=note;a.last.opened=true;N.save();data();updateRoute();
    $('#solution').focus({preventScroll:true});$('#solution').scrollIntoView({block:'nearest'});
  }
  function bind(){
    $$('i[data-icon]').forEach(x=>x.innerHTML=icon(x.dataset.icon));
    $('#book').onclick=journal;$('#test').onclick=exam;$('#how').onclick=guide;$('#help').onclick=help;
    $('#sources').onclick=sources;$('#close').onclick=close;
    $('#run').onclick=activate;$('#reset').onclick=cancelTrial;$('#audio').onclick=toggleSound;
    $('#rate').onchange=e=>{if(!job&&!manual()){cancelRef();a.rate=Number(e.target.value);}};
    document.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b||b.disabled)return;
      const d=b.dataset;
      if(d.id!==undefined){if(a.id!==+d.id)go(+d.id);return;}
      if(d.guess){a.pred=d.guess;$$('[data-guess]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));clearError();return;}
      if(d.select!==undefined){selectGate(+d.select,true);return;}
      if(d.step){setPos(a.c.gates[a.sel]+Number(d.step),true);return;}
      if(d.kind){config(d.kind,Number.isFinite(+d.value)?+d.value:d.value);return;}
      if(d.preset){preset(d.preset);return;}
      if(d.results!==undefined){$('#data').scrollIntoView({block:'start'});return;}
      if(d.close!==undefined){close();return;}
      if(d.pair!==undefined){show('Два пуска рядом',PairView.view(a.id,null,d.pair===''?null:+d.pair));return;}
      if(d.test!==undefined){exam();return;}
      if(d.book!==undefined){journal();return;}
      if(d.sources!==undefined){sources();return;}
      if(d.next!==undefined){go(+d.next);return;}
      if(d.edit!==undefined){data(true);$('#note').focus();return;}
      if(d.load!==undefined){loadRun(+d.load,false);return;}
      if(d.retry!==undefined){loadRun(+d.retry,true);return;}
      if(d.exam){const [k,v]=d.exam.split(':');show(k==='transfer'?'Новые задачи':'Проверка знаний',Exam.form(k,v));return;}
      if(d.export){N.download(d.export);return;}
      if(b.id==='original'){config('initial',null,false);$('#original').focus({preventScroll:true});}
      if(b.id==='reference'||b.id==='replay')hearReference(b.id==='replay');
      if(b.id==='reveal')reveal();
      if(b.id==='importButton')$('#import').click();
      if(b.id==='negate'){
        const v=$('#guess');v.value=/^[-−]/.test(v.value)?v.value.slice(1):'-'+v.value;
        a.draft=v.value;v.focus();clearError();
      }
    });
    document.addEventListener('input',e=>{
      const t=e.target,k=t.dataset.param;
      if(t.id==='guess'){a.draft=t.value;clearError();}
      if(t.id==='tuner')setPos(+t.value);
      if(t.id==='note'){
        if(!a.last.opened){a.last.note=t.value;N.save();$('#draft').textContent=N.persistent?'Черновик сохранён в журнале.':'Черновик только в этой вкладке.';}
        else $('#draft').textContent='Нажмите «Сохранить вывод» после исправления.';
        $('#noteError').textContent='';
      }
      if(t.id==='power'){
        a.last.power=Number(t.value);N.save();paintRange(t);
        $('#powerValue').textContent=fmt(a.last.power);$('#powerChart').innerHTML=R.chart(a.last);
      }
      if(k&&!job){
        changed();const v=Number(t.value);a.c[k]=v;
        const text=formatRange(k,v,t.dataset.unit);$('#o-'+k).textContent=text;t.setAttribute('aria-valuetext',text);paintRange(t);
        if(k==='force'){
          a.c.brake=Math.min(a.c.brake,v);const nb=$('#p-brake');nb.max=v;nb.value=a.c.brake;nb.disabled=!v;
          $('#o-brake').textContent=short(a.c.brake)+' Н';nb.setAttribute('aria-valuetext',$('#o-brake').textContent);paintRange(nb);
        }
        draw();trace();
      }
    });
    document.addEventListener('change',e=>{
      const t=e.target;
      if(t.id==='position')setPos(vnum(t.value),true);
      if(t.id==='reduce')reduce=t.checked;
      if(['one','two','whichLab'].includes(t.id)){
        const first=+$('#one').value,second=+$('#two').value,id=+$('#whichLab').value;
        const swapped=t.id==='one'&&first===second;
        $('#modalBody').innerHTML=PairView.view(id,swapped?null:first,second);
        $('#'+t.id).focus({preventScroll:true});
      }
    });
    document.addEventListener('keydown',e=>{
      if($('#modal').open||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
      if(e.key==='Enter'&&e.target.id==='guess'){e.preventDefault();activate();if(job)$('#run').focus({preventScroll:true});return;}
      if(e.key==='Enter'&&e.target.id==='position'){e.preventDefault();setPos(vnum(e.target.value),true);return;}
      if(e.code==='Space'&&e.repeat&&e.target.id==='run'){e.preventDefault();return;}
      if(e.code==='Space'&&!e.target.closest('button,input,textarea,select,summary,a,[contenteditable]')){
        e.preventDefault();if(!e.repeat)activate();
      }
    });
    $('#stage').addEventListener('pointerdown',e=>{
      if(a.id!==0||job||!e.isPrimary||e.button!==0)return;
      const g=e.target.closest('[data-gate]');if(!g)return;
      const i=+g.dataset.gate;if(i===a.c.gates.length-1){toast('Последний колокольчик закреплён на финише.');return;}
      e.preventDefault();
      const svg=$('#stage'),scale=svg.getScreenCTM().a;
      gesture={pointer:e.pointerId,x:e.clientX,old:a.c.gates[i],unit:Stage.geometry(a.c).L/(708*scale)};
      svg.setPointerCapture(e.pointerId);selectGate(i);
    });
    $('#stage').addEventListener('pointermove',e=>{
      if(!gesture||gesture.pointer!==e.pointerId||job)return;
      e.preventDefault();setPos(gesture.old+(e.clientX-gesture.x)*gesture.unit);
    });
    for(const ev of ['pointerup','pointercancel','lostpointercapture'])$('#stage').addEventListener(ev,()=>gesture=null);
    $('#modalBody').addEventListener('toggle',e=>{
      const d=e.target;
      if(d.matches('details[data-index]')&&d.open&&!d.querySelector('div').innerHTML){
        const i=+d.dataset.index;d.querySelector('div').innerHTML=R.record(N.data.runs[i],i);
      }
    },true);
    $('#modalBody').addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='examForm'&&Exam.submit(e.target)){exam();data();}});
    $('#import').onchange=async e=>{
      const file=e.target.files[0];if(!file)return;
      e.target.value='';
      try{
        if(file.size>25000000)throw Error('Файл больше 25 МБ.');
        const contents=await file.text();
        if(!$('#modal').open||!$('#importMessage'))return;
        const result=N.merge(contents);journal();updateRoute();data();
        $('#importMessage').textContent='Добавлено пусков — '+result.added+'.'+(result.skip?' Текущая проверка сохранена.':'');
      }catch(err){
        if($('#importMessage'))$('#importMessage').textContent='Загрузка не выполнена. '+(err instanceof SyntaxError?'Нужен JSON из этого журнала.':err.message);
      }
    };
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){cancelRef();if(a.phase==='running'){if(manual()){cancelTrial();$('#hint').textContent='Ручной пуск прерван при смене вкладки.';}else pause();}}
    });
  }
  N.load();bind();render();
})();
