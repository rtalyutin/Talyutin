var Z=[1911,1962,2026],xe=Z[0];function ae(e){return Z.some(r=>r===e)}function De(e,r){return typeof e=="number"&&Object.hasOwn(r.calendar,e)}var Te=["masonry","land","grove","meadow","water","sky"],q=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],wt=["cover","reflection","landlight","walls"],pe=e=>wt.some(r=>r===e),xr=[...q.filter(e=>!pe(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],wr=["mesh.bin.gz","scene.json",...wt.map(e=>`${e}.webp`)],vr=["placements.json.gz","survey.json"];function Ee(e,r){return e===xe?r:`${e}-${r}`}function Ze(e,r){return pe(r)?Ee(e,`${r}.webp`):`${r}.webp`}var vt=[...xr,...Z.flatMap(e=>wr.map(r=>Ee(e,r)))],Er=[...vt,...Z.flatMap(e=>vr.map(r=>Ee(e,r)))],Qe="cal-leaves.bin.gz";function et(e){return[e.plan,e.ground,Qe,...e.maps,...e.layers]}function xt(e){return e===null||X(e)&&J(e.id)&&ie(e.x)&&ie(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function Tr(e,r){return X(e)&&J(e.terrain,1010,r)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(n=>typeof n=="string"&&/^cal-paint-\d{4}\.webp$/.test(n))&&ie(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(n=>typeof n=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(n))&&new Set(e.layers).size===e.layers.length&&J(e.objects,1,1e4)&&le(e.selection)&&xt(e.landmark)&&xt(e.belfry)&&typeof e.chambers=="boolean"}function L(e,r){if(!e)throw new Error(`Повреждены данные участка (${r}).`)}function X(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function J(e,r=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=r&&e<=n}function ie(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function G(e,r){return Array.isArray(e)&&e.length===r&&e.every(ie)}function le(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function Et(e){return G(e,4)&&e[0]<e[2]&&e[1]<e[3]}function Tt(e,r="local"){L(X(e)&&e.format===3&&le(e.baked)&&le(e.chronology)&&le(e.release)&&le(e.world)&&le(e.catalogue)&&G(e.years,309)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((o,i,s)=>Number.isInteger(o)&&(!i||o>s[i-1]))&&X(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&X(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&Et(e.zone.bounds)&&X(e.editions)&&Object.keys(e.editions).length===Z.length&&X(e.files),"манифест");let n=new Set(r==="web"?vt:Er);for(let o of e.years){let i=e.calendar[o];L(Tr(i,o),`календарь ${o}`);for(let s of et(i))n.add(s)}let t=new Set;for(let o of Z){let i=e.editions[o],s=e.calendar[o];L(X(i)&&i.scene===Ee(o,"scene.json")&&i.geometry===Ee(o,"mesh.bin.gz")&&X(s)&&i.terrain===s.terrain&&le(i.light)&&!t.has(i.light),`эпоха ${o}`),t.add(i.light)}for(let o of n){let i=e.files[o];L(X(i)&&le(i.sha256)&&J(i.bytes,1,16777216),o)}return L(Object.keys(e.files).length===n.size,"набор файлов"),e}function tt(e,r){return X(e)&&ie(e.x)&&ie(e.z)&&ie(e.pitch)&&e.pitch>0&&J(e.width,2,2048)&&J(e.depth,2,2048)&&e.x<=r[0]&&e.z<=r[1]&&e.x+(e.width-1)*e.pitch>r[2]&&e.z+(e.depth-1)*e.pitch>r[3]&&G(e.samples,e.width*e.depth)}function rt(e){if(!X(e)||!J(e.id))return!1;if("circle"in e)return!("points"in e)&&G(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let r=0,n=e.points;for(let t=0;t<n.length;t++){let o=n[t],i=n[(t+1)%n.length];if(!G(o,2)||!G(i,2)||o[0]===i[0]&&o[1]===i[1])return!1;r+=o[0]*i[1]-i[0]*o[1]}return r>1e-5}function Ie(e){if(!X(e)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!Te.some(n=>e.pass===n)||!J(e.start,0)||!J(e.length)||e.start%3!==0||e.length%3!==0||!J(e.offset,0)||!J(e.count)||!G(e.box,6))return!1;let r=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||r[1]<=0)?!1:r[0]<=r[3]&&r[1]<=r[4]&&r[2]<=r[5]}function ze(e,r=xe){L(X(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===r&&(!("probe"in e)||G(e.probe,3))&&Et(e.bounds)&&J(e.byteLength,16,64*1024*1024),"версия и границы"),L(tt(e.heights,e.bounds),"рельеф"),L(G(e.cover,5)&&e.cover[2]>0&&J(e.cover[3],2,4096)&&J(e.cover[4],2,4096)&&G(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&G(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),L(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(rt),"препятствия"),L(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(Ie),"пакеты геометрии");let n=e.draws;return L(Te.every(t=>n.some(o=>o.pass===t)),"слои квартала"),e}function Ce(e,r){L(e.byteLength===r.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);L(n.getUint32(0,!1)===1498886193,"YW01");let t=n.getUint32(4,!0),o=n.getUint32(8,!0),i=n.getUint32(12,!0);L(t>0&&o>0&&o%3===0&&i>0&&16+t*24+o*4+i*32===e.byteLength,"раскладка буферов");let s=new Float32Array(e,16,t*3),a=new Int8Array(e,16+t*12,t*4),l=new Uint8Array(e,16+t*16,t*4),u=new Uint16Array(e,16+t*20,t*2),p=new Uint32Array(e,16+t*24,o),f=new Float32Array(e,16+t*24+o*4,i*8);for(let m=0;m<s.length;m++)L(ie(s[m]),"координаты");for(let m=3;m<a.length;m+=4)L(a[m]>=0&&a[m]<=17,"материал");for(let m=0;m<p.length;m++)L(p[m]<t,"индексы");for(let m=0;m<f.length;m++)L(ie(f[m])&&(m%8<4||f[m]>0),"экземпляры");for(let m of r.draws)L(m.start+m.length<=o&&m.offset+m.count<=i,"диапазоны");return{xyz:s,normals:a,paint:l,uv:u,indices:p,instances:f}}var he=Math.PI/180,Be=.115,Ne=1500,Ue=Math.tan(60*he/2);function At(e,r){let{x:n,y:t,z:o,yaw:i,pitch:s}=e,a=Math.cos(i),l=Math.sin(i),u=Math.cos(s),p=Math.sin(s),f=[l*u,p,-a*u],m=[a,0,l],c=[-l*p,u,a*p],b=new Float32Array(16);for(let d=0;d<3;d++)b[d*4]=m[d]/(Ue*r),b[d*4+1]=c[d]/Ue,b[d*4+2]=f[d]*(Ne+Be)/(Ne-Be),b[d*4+3]=f[d],m[d]*=Ue*r,c[d]*=Ue;return b[14]=-2*Be*Ne/(Ne-Be),{eye:[n,t,o],right:m,up:c,forward:f,clip:b}}function Mt(e,r){let n=r.clip,t=r.eye;for(let o=0;o<3;o++)for(let i=-1;i<=1;i+=2){let s=n[3]+i*n[o],a=n[7]+i*n[4+o],l=n[11]+i*n[8+o];if((e[s>0?3:0]-t[0])*s+(e[a>0?4:1]-t[1])*a+(e[l>0?5:2]-t[2])*l+i*n[12+o]<-.05)return!1}return!0}function Me(e,r){let n=Math.max(e[0]-r[0],0,r[0]-e[3]),t=Math.max(e[2]-r[2],0,r[2]-e[5]);return n*n+t*t}var ge={width:768,height:432};function Lt(e,r){let n={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let t of e){let[o,i,s,a,l,u]=t.box;t.pass==="masonry"&&i<0&&l>0&&Mt([o,-l,s,a,0,u],r)&&n.mirror.push(t),!(t.pass==="meadow"&&Me(t.box,r.eye)>54**2)&&(t.pass==="sky"||Mt(t.box,r))&&n[t.pass].push(t)}n.water.length||(n.mirror.length=0);for(let t of Object.values(n))t.sort((o,i)=>Me(o.box,r.eye)-Me(i.box,r.eye));return n}var kt=Array.from({length:12},(e,r)=>{let n=.32/Math.cos(Math.PI/12);return[n*Math.cos(r*Math.PI/6),n*Math.sin(r*Math.PI/6)]}),Mr=.0075;function re(e,r,n){let t=(r-e.x)/e.pitch,o=(n-e.z)/e.pitch,i=Math.floor(t),s=Math.floor(o);if(!Number.isFinite(t)||!Number.isFinite(o)||i<0||s<0||i+1>=e.width||s+1>=e.depth)return null;let a=t-i,l=o-s,u=s*e.width+i,p=e.samples,f=(1-Math.max(a,l))*p[u]+Math.min(a,l)*p[u+e.width+1]+Math.abs(a-l)*p[u+(a>l?1:e.width)];return Number.isFinite(f)?f:null}function Ar(e,r,n){let t=!1,o=Number.POSITIVE_INFINITY,i=0,s=0,a=e.at(-1);for(let l of e){let u=l[0]-a[0],p=l[1]-a[1];a[1]>n!=l[1]>n&&r<a[0]+u*(n-a[1])/p&&(t=!t);let f=Math.max(0,Math.min(1,((r-a[0])*u+(n-a[1])*p)/(u*u+p*p))),m=r-(a[0]+f*u),c=n-(a[1]+f*p),b=m*m+c*c;b<o&&(o=b,i=m,s=c),a=l}return{inside:t,distance:Math.sqrt(o),dx:i,dz:s,needed:.32}}function nt(e,r,n){if("points"in e)return Ar(e.points,r,n);let[t,o,i]=e.circle,s=r-t,a=n-o,l=Math.hypot(s,a);return{inside:l<i,distance:l,dx:s,dz:a,needed:.32+i}}function Lr(e){if("circle"in e){let[t,o,i]=e.circle;return[t-i,o-i,t+i,o+i]}let r=e.points.map(t=>t[0]),n=e.points.map(t=>t[1]);return[Math.min(...r),Math.min(...n),Math.max(...r),Math.max(...n)]}function Rt(e,r){return`${e},${r}`}function He(e,r,n){return Math.max(r,Math.min(e,n))}var Ae=class{grid;area;#t=new Map;constructor(r,n,t){this.grid=r,this.area=n;for(let o of t){let[i,s,a,l]=Lr(o);for(let u=Math.floor((i-.32)/8);u<=Math.floor((a+.32)/8);u++)for(let p=Math.floor((s-.32)/8);p<=Math.floor((l+.32)/8);p++){let f=Rt(u,p),m=this.#t.get(f)??[];m.push(o),this.#t.set(f,m)}}}#e(r,n){return this.#t.get(Rt(Math.floor(r/8),Math.floor(n/8)))??[]}distanceToEdge(r,n){let[t,o,i,s]=this.area;return Math.min(r-t,n-o,i-r,s-n)-.32}support(r,n){if(this.distanceToEdge(r,n)<-1e-8)return"edge";let t=re(this.grid,r,n);if(t===null)return"unknown";if(t<=.045)return"water";for(let[o,i]of kt){let s=re(this.grid,r+o,n+i);if(s===null)return"unknown";if(s<=.045)return"water";if(Math.abs(s-t)>.347)return"slope"}return{x:r,z:n,level:t}}#r(r,n){let t=this.support(r,n);if(typeof t=="string")return t;for(let o of this.#e(r,n)){let i=nt(o,r,n);if(i.inside||i.distance<i.needed-1e-7)return"wall"}return t}safe(r,n){let t=this.#r(r,n);return typeof t=="string"?null:t}#n(){let{samples:r,width:n,pitch:t}=this.grid,o=0,i=0,s=-1/0;for(let a=0;a<r.length;a++){let l=r[a];if(!Number.isFinite(l))return null;s=Math.max(s,l),a%n>0&&(o=Math.max(o,Math.abs(l-r[a-1]))),a>=n&&(i=Math.max(i,Math.abs(l-r[a-n])))}return s>.045?Math.hypot(o,i)/t:null}#o(r,n,t,o){for(let a of this.#e(r,n)){let l=nt(a,r,n);if((l.inside&&"points"in a?-l.distance:l.distance)+t<l.needed-1e-7)return!0}let i=t*o,s=re(this.grid,r,n);if(s===null)return!1;if(s+i<=.045)return!0;for(let[a,l]of kt){let u=re(this.grid,r+a,n+l);if(u!==null&&(u+i<=.045||Math.abs(u-s)>.347+2*i))return!0}return!1}landing(r,n){if(!Number.isFinite(r)||!Number.isFinite(n))return{kind:"blocked"};let t=this.#r(r,n);if(typeof t!="string")return{kind:"kept",foot:t};let o=this.#n(),[i,s,a,l]=this.area;if(o===null||a-i<2*.32||l-s<2*.32)return{kind:"blocked"};let u=null,p=1/0,f=(c,b)=>{let d=(c-r)**2+(b-n)**2;if(d>p+1e-10)return!1;let h=this.safe(c,b);return h?((!u||d<p-1e-10||Math.abs(d-p)<=1e-10&&(c<u.x||c===u.x&&b<u.z))&&(u=h,p=d),!0):!1},m=(c,b,d,h)=>{let g=He(r,c,d),w=He(n,b,h);if((g-r)**2+(w-n)**2>p+1e-10||f(g,w))return;let A=(c+d)*.5,E=(b+h)*.5,S=Math.hypot(d-c,h-b);if(!this.#o(A,E,S*.5,o)){if(f(A,E),S<=Mr){f(c,b),f(d,b),f(c,h),f(d,h),f(A,w),f(g,E);return}d-c>=h-b?(r<=A&&m(c,b,A,h),m(A,b,d,h),r>A&&m(c,b,A,h)):(n<=E&&m(c,b,d,E),m(c,E,d,h),n>E&&m(c,b,d,E))}};return m(i+.32,s+.32,a-.32,l-.32),u?{kind:"moved",foot:u,reason:t}:{kind:"blocked"}}#i(r,n,t){let[o,i,s,a]=this.area,l=He(r.x+n,o+.32,s-.32),u=He(r.z+t,i+.32,a-.32),p=l!==r.x+n||u!==r.z+t?"edge":null,f;for(let c=0;c<4;c++){let b=!1;for(let d of this.#e(l,u)){let h=nt(d,l,u);if(h.distance>=h.needed&&!h.inside)continue;if(f=d.id,p="wall",h.inside||h.distance<1e-9)return{...r,limit:p,object:f};let g=(h.needed-h.distance+1e-6)/h.distance;l+=h.dx*g,u+=h.dz*g,b=!0;break}if(!b)break}let m=this.#r(l,u);return typeof m=="string"?{x:r.x,z:r.z,level:r.level,limit:p??m,object:f}:Math.abs(m.level-r.level)>.0625*1.04||Math.hypot(l-r.x,u-r.z)>Math.hypot(n,t)+1e-4?{x:r.x,z:r.z,level:r.level,limit:"slope"}:{...m,limit:p,object:f}}move(r,n,t){let o=Math.hypot(n,t);if(!Number.isFinite(o)||o>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(o/.0625)),s={x:r.x,z:r.z,level:r.level,limit:null};for(let a=0;a<i;a++)s=this.#i(s,n/i,t/i);return s}};var We={x:750,z:361,yaw:-46*he,pitch:12.5*he};function $e(e){let r=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...We,yaw:We.yaw+r*24*he,pitch:We.pitch-r*8*he}}var Rr=2.16,Fr=.24,Re=.0021,Le=83*he;function Oe(e,r,n,t,o){return Number(e.has(r)||t!==void 0&&e.has(t))-Number(e.has(n)||o!==void 0&&e.has(o))}function St(e){return{straight:Oe(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:Oe(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:Oe(e,"KeyL","KeyJ"),tilt:Oe(e,"KeyI","KeyK")}}function Ft(e){return Math.max(-Le,Math.min(Le,e))}var ke=class{year;ground;#t;#e;#r;#n=null;#o;constructor(r,n=We){this.ground=new Ae(r.heights,r.bounds,r.barriers);let t=this.ground.safe(n.x,n.z);if(!t||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=r.year,this.#t=t,this.#e=n.yaw,this.#r=Ft(n.pitch)}get pose(){let{x:r,z:n,level:t}=this.#t;return{x:r,z:n,y:t+1.7,yaw:this.#e,pitch:this.#r}}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:r,z:n}=this.#t;return this.ground.distanceToEdge(r,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(r,n){if(!Number.isFinite(r)||!Number.isFinite(n))return;let t=this.#e+r;this.#e=Math.atan2(Math.sin(t),Math.cos(t)),this.#r=Ft(this.#r+n)}step(r,n){if(!Number.isFinite(n)||n<=0)return;let{side:t,straight:o,turn:i,tilt:s}=r,a=Math.min(n,Fr);if((i||s)&&this.look(i*a*1.52,s*a*1.28),!t&&!o)return;let l=a*Rr/Math.max(1,Math.hypot(t,o)),u=Math.sin(this.#e),p=Math.cos(this.#e),f=this.ground.move(this.#t,(u*o+p*t)*l,(-p*o+u*t)*l);this.#t=f,this.#n=f.limit,this.#o=f.object}};function ot(e,r){let t=new Ae(e.heights,e.bounds,e.barriers).landing(r.x,r.z);if(t.kind==="blocked")return t;let{x:o,z:i}=t.foot,s=new ke(e,{x:o,z:i,yaw:r.yaw,pitch:r.pitch});return{...t,world:s}}var _t="yaroslavl-walk:strelka";function Pt(e,r){return`terrain/${e.calendar[r].terrain}`}function Dt(e,r){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,[t,o,i,s]=r.zone.bounds,a=(l,u,p)=>typeof l=="number"&&Number.isFinite(l)&&l>=u&&l<=p;return Object.keys(n).length===13&&n.version===1&&n.world===r.world&&n.catalogue===r.catalogue&&n.zone===r.zone.name&&n.coordinates===1&&n.axes===r.zone.axes&&De(n.year,r)&&n.support===Pt(r,n.year)&&a(n.x,t,i)&&a(n.z,o,s)&&a(n.level,-100,1e3)&&a(n.yaw,-Math.PI,Math.PI)&&a(n.pitch,-Le,Le)}function Sr(e,r){let{x:n,z:t,yaw:o,pitch:i}=e.pose,s=e.ground.safe(n,t);if(!s)throw new Error("Позиция не подтверждена.");let a={version:1,world:r.world,catalogue:r.catalogue,zone:r.zone.name,coordinates:1,axes:r.zone.axes,year:e.year,x:n,z:t,support:Pt(r,e.year),level:s.level,yaw:o,pitch:i};if(!Dt(a,r))throw new Error("Недопустимая позиция.");return a}function It(e,r){if(r.year!==e.year)return!1;let n=r.ground.safe(e.x,e.z);return n!==null&&Math.abs(n.level-e.level)<1e-5}var Ye=class{#t;#e;#r;#n=!1;constructor(r,n=()=>window.localStorage){this.#t=n,this.#e=r}read(){if(this.#n)return{kind:"unavailable"};let r;try{r=this.#t().getItem(_t)}catch{return this.#n=!0,{kind:"unavailable"}}if(r===null)return{kind:"empty"};if(!r||r.length>2048)return{kind:"invalid"};try{let n=JSON.parse(r);return Dt(n,this.#e)?(this.#r=r,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(r){if(this.#n)return!1;let n=JSON.stringify(Sr(r,this.#e));if(n===this.#r)return!0;try{return this.#t().setItem(_t,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};function _r(e,r,n){let t=Math.hypot(e,r),o=Math.min(t,n),i=Math.max(0,(o/n-.13)/(1-.13)),s=t>0?1/t:0;return{x:o*e*s,y:o*r*s,side:i*e*s,straight:-i*r*s}}var it={x:0,y:0,side:0,straight:0},at=class{#t;#e;#r=1;#n=it;get ids(){return[this.#e,this.#t].flatMap(r=>r?[r.id]:[])}get steering(){return this.#n}get stick(){return this.#t}begin(r,n,t){if(this.ids.includes(r.id))return!1;if(r.x<n*.5){if(this.#t||t.radius<=0)return!1;let o=Math.hypot(r.x-t.x,r.y-t.y)<=t.radius*1.64;this.#t=o?{id:r.id,x:t.x,y:t.y}:r,this.#r=t.radius,this.move(r)}else{if(this.#e)return!1;this.#e=r}return!0}move(r){if(this.#t?.id===r.id&&(this.#n=_r(r.x-this.#t.x,r.y-this.#t.y,this.#r)),this.#e?.id!==r.id)return;let n=r.x-this.#e.x,t=r.y-this.#e.y;if(!(Math.hypot(n,t)<.45))return this.#e=r,{dx:n,dy:t}}end(r){this.#t?.id===r&&(this.#n=it,this.#t=void 0),this.#e?.id===r&&(this.#e=void 0)}clear(){this.#t=void 0,this.#e=void 0,this.#n=it}};function zt(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function Ct(e,r,n){let t=new at,o=r.querySelector(".thumb");if(!o)throw new Error("Не найден джойстик.");let i=()=>{let{x:p,y:f}=t.steering;o.style.transform=`translate(${p}px, ${f}px)`,r.toggleAttribute("data-held",!!t.stick),t.stick||r.style.removeProperty("transform")};function s(p){document.body.dataset.touch="true";let f=r.getBoundingClientRect(),m=f.x+f.width/2,c=f.y+f.height/2;if(t.begin(zt(p),e.clientWidth,{x:m,y:c,radius:f.width*.31})){if(t.stick?.id===p.pointerId){let b=t.stick;r.style.transform=`translate(${b.x-m}px,${b.y-c}px)`,i()}e.setPointerCapture(p.pointerId)}}function a(p){let f=t.move(zt(p));if(f){let m=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));n(f.dx*m,-f.dy*m*.82)}else t.stick?.id===p.pointerId&&i()}function l(p){let f=t.stick?.id===p.pointerId;t.end(p.pointerId),f&&i()}function u(){let p=t.ids;t.clear(),i();for(let f of p)e.hasPointerCapture(f)&&e.releasePointerCapture(f)}return{begin:s,move:a,end:l,clear:u,axes:()=>t.steering}}var Pr=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function Bt(e,r,n){let t=new Set,o=null,i=!1,s=!1,a=null,l=Ct(e,r,(c,b)=>{let d=n.active();d&&(d.look(c,b),i=!0,n.hint(""))}),u=()=>{t.clear(),l.clear(),o&&e.hasPointerCapture(o.id)&&e.releasePointerCapture(o.id),o=null,a=null,i=!1,s=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",c=>{if(!(!n.active()||c.metaKey||c.ctrlKey||c.altKey)){if(c.code==="Escape"||c.code==="KeyP"){c.preventDefault(),n.pause();return}if(c.code==="KeyM"&&!c.repeat){c.preventDefault(),n.map();return}Pr.has(c.code)&&(c.preventDefault(),c.repeat||t.add(c.code))}}),document.addEventListener("keyup",c=>t.delete(c.code)),window.addEventListener("blur",n.pause),screen.orientation?.addEventListener("change",u),matchMedia("(orientation: portrait)").addEventListener("change",u),window.addEventListener("pagehide",n.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&n.pause()}),e.addEventListener("touchstart",c=>{c.cancelable&&n.active()&&c.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",c=>{if(!(!n.active()||c.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),c.pointerType==="touch"){l.begin(c),n.hint("");return}e.setPointerCapture(c.pointerId),o={id:c.pointerId,x:c.clientX,y:c.clientY,moved:!1}}});let p=()=>{n.active()&&n.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",c=>{if(c.pointerType==="touch"){l.end(c);return}if(!o||o.id!==c.pointerId)return;let b=!o.moved;if(o=null,!n.active()||!b||c.pointerType!=="mouse")return;if(!e.requestPointerLock){p();return}let d={x:c.clientX,y:c.clientY};a=d;let h=()=>{a===d&&(a=null,p())};try{e.requestPointerLock()?.catch(h)}catch{h()}});function f(c){c.pointerType==="touch"?l.end(c):o?.id===c.pointerId&&(o=null)}e.addEventListener("pointercancel",f),e.addEventListener("lostpointercapture",f),document.addEventListener("pointerlockerror",()=>{a&&(a=null,p())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!n.active()||!a){document.exitPointerLock();return}s=!0,o=null,n.hint("")}else s&&(s=!1,n.pause())}),document.addEventListener("mousemove",c=>{let b=n.active();if(b&&document.pointerLockElement===e&&s){if(!c.movementX&&!c.movementY)return;if(a){let{x:d,y:h}=a;if(a=null,c.movementX===-d&&c.movementY===-h)return}b.look(c.movementX*Re,-c.movementY*Re),i=!0}}),e.addEventListener("pointermove",c=>{let b=n.active();if(c.pointerType==="touch"){b&&l.move(c);return}if(!b||!o||o.id!==c.pointerId||document.pointerLockElement===e)return;let d=c.clientX-o.x,h=c.clientY-o.y;!o.moved&&Math.hypot(d,h)<3||(b.look(d*Re,-h*Re),o={id:c.pointerId,x:c.clientX,y:c.clientY,moved:!0},i=!0,n.hint(""))});function m(c,b){let d=St(t),{side:h,straight:g}=l.axes();d.side+=h,d.straight+=g,c.step(d,b);let w=i||t.size>0||h!==0||g!==0;return i=!1,w}return{advance:m,clear:u}}var Dr=new TextDecoder("utf-8",{fatal:!0});function we(e){try{return JSON.parse(Dr.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function Fe(e,r,n){L(e.byteLength===r.bytes,n);let t=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e)):(void 0)(new Uint8Array(e)),o=Array.from(t,i=>i.toString(16).padStart(2,"0")).join("");return L(o===r.sha256,n),e}async function st(e,r){let n=new Uint8Array(r),t=e.getReader(),o=0;try{for(;;){let i=await t.read();if(i.done)break;if(o+i.value.byteLength>r)throw await t.cancel(),new Error("Размер данных превышает размер в манифесте.");n.set(i.value,o),o+=i.value.byteLength}}finally{t.releaseLock()}return o===r?n.buffer:n.slice(0,o).buffer}async function Nt(e,r){return st(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),r)}var Ut=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],Xe=Ut.length,Ht=/^[a-z0-9_-]{1,60}$/,ct=[585,164,384,240];async function Ot(e,r,n,t){L(X(e)&&e.era===n.terrain&&G(e.bounds,4)&&e.bounds.every((l,u)=>l===t[u])&&tt(e.heights,t)&&G(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&G(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(rt),"план местности");let o=[],i=new Set,s=0;for(let l of e.entries){L(Array.isArray(l)&&l.length===6,"размещение");let[u,p,f,m,c,b]=l;if(L(Number.isInteger(u)&&u>s&&u<=4294967295&&typeof p=="string"&&Ht.test(p)&&Number.isInteger(f)&&Number.isInteger(m)&&f<m&&G(c,Xe)&&c.slice(4,8).every(d=>d>0)&&(b===null||X(b)),"объект календаря"),s=u,!(r<f||r>=m)){if(b!==null){if(!Object.hasOwn(b,r))continue;let d=b[r];L(G(d,2),"положение на реке");let h=c.slice();h[0]=d[0],h[2]=d[1],o.push({id:u,key:p,transform:h})}else o.push({id:u,key:p,transform:c});i.add(u)}}L(o.length===n.objects,"число объектов");let a=new DataView(new ArrayBuffer(o.length*4));for(let[l,{id:u}]of o.entries())a.setUint32(l*4,u,!0);await Fe(a.buffer,{bytes:a.byteLength,sha256:n.selection},"состав квартала");for(let l of[n.landmark,n.belfry])l&&L(o.some(u=>u.id===l.id&&u.key===l.key&&u.transform[0]===l.x&&u.transform[2]===l.z),"ориентир");return L(n.chambers===o.some(l=>l.key==="chambers"),"палаты"),{active:o,heights:e.heights,bounds:t,barriers:e.barriers.filter(l=>i.has(l.id)),sun:e.sun,cover:e.texture}}function Wt(e){L(e.byteLength>=20,"заголовок слоя");let r=new DataView(e).getUint32(0,!0);L(r>0&&r<=128*1024&&r+20<=e.byteLength,"описание слоя");let n=we(e.slice(4,4+r));L(X(n)&&X(n.entries)&&Array.isArray(n.draws)&&n.draws.every(Ie),"пакет моделей");let t=new Map,o=n.draws.slice();for(let[s,a]of Object.entries(n.entries)){let l=Array.isArray(a)?a:[a];L(Ht.test(s)&&l.length>0&&l.every(Ie),"шаблон объекта"),t.set(s,l),o.push(...l)}L(o.length>0&&o.every(s=>!s.cull&&!s.omitFromProbe&&s.count===1&&s.offset===0),"группы слоя");let i=e.slice(4+r);return{base:n.draws,prototypes:t,mesh:Ce(i,{draws:o,byteLength:i.byteLength})}}function Ir(e,r,n){let[t,o,i,s,a,l,u]=n,p=Math.cos(s),f=Math.sin(s),m=n[11],c=(r[0]+r[3])*a*.5,b=(r[2]+r[5])*u*.5,d=(r[3]-r[0])*a*.5,h=(r[5]-r[2])*u*.5,g=t+p*c+f*b,w=i-f*c+p*b,A=Math.abs(p)*d+Math.abs(f)*h,E=Math.abs(f)*d+Math.abs(p)*h;e[0]=Math.min(e[0],g-A),e[1]=Math.min(e[1],o+r[1]*l+c*m-Math.abs(m)*d),e[2]=Math.min(e[2],w-E),e[3]=Math.max(e[3],g+A),e[4]=Math.max(e[4],o+r[4]*l+c*m+Math.abs(m)*d),e[5]=Math.max(e[5],w+E)}function zr(e,r,n,t){let o=new Map;function i(s){let{transform:a,key:l}=s,u=n.get(l);L(u,l);let p=s.id===0?24:l.endsWith("-far")?144:l.endsWith("-near")?36:64,f=s.id===r.landmark?.id,m=`${l}/${Math.floor(a[0]/p)}/${Math.floor(a[2]/p)}/${Number(f)}`,c=o.get(m);c||(c={parts:u,box:[1/0,1/0,1/0,-1/0,-1/0,-1/0],rows:[],omit:f},o.set(m,c)),c.rows.push(a),Ir(c.box,u[0].box,a)}for(let s of e.active)i(s);for(let s of t)i(s);return o.values()}function $t(e,r,n,t,o){let i=0,s=0;for(let{mesh:T}of t)i+=T.xyz.length/3,s+=T.indices.length;let a=1+n.active.length+o.length,l=i*24+s*4+a*Xe*4;L(l<=64*1024*1024,"память сцены");let u={xyz:new Float32Array(i*3),normals:new Int8Array(i*4),paint:new Uint8Array(i*4),uv:new Uint16Array(i*2),indices:new Uint32Array(s),instances:new Float32Array(a*Xe)},p=[],f=new Map,m=0,c=0;for(let{mesh:T,base:P,prototypes:R}of t){u.xyz.set(T.xyz,m*3),u.normals.set(T.normals,m*4),u.paint.set(T.paint,m*4),u.uv.set(T.uv,m*2);for(let _=0;_<T.indices.length;_++)u.indices[c+_]=T.indices[_]+m;let x=_=>({..._,start:_.start+c});p.push(...P.map(x));for(let[_,B]of R)L(!f.has(_),"дублирующаяся модель"),f.set(_,B.map(x));m+=T.xyz.length/3,c+=T.indices.length}u.instances.set(Ut);let b=1;for(let T of zr(n,r,f,o)){let P=T.rows.length;for(let R of T.parts){let x={...R,box:T.box,offset:b,count:P};T.omit&&(x.omitFromProbe=!0),p.push(x)}for(let R of T.rows)u.instances.set(R,b++*Xe)}L(b===a,"диапазоны экземпляров");let d=r.landmark?.x??719,h=r.landmark?.z??282,g=re(n.heights,d,h);L(g!==null,"опора для отражений");let{bounds:w,heights:A,barriers:E,sun:S,cover:z}=n,v=ze({version:1,year:e,coordinates:"east,up,south/m",bounds:w,lightRect:ct,sun:S,cover:z,byteLength:l,heights:A,barriers:E,draws:p,probe:[d,g+4.5,h],place:r},e);return{mesh:u,scene:v}}function Yt(e,r){let n=document.createElement("canvas");n.width=e,n.height=r;let t=n.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!t)throw new Error("Браузер не поддерживает построение плана квартала.");return t}function Xt(e,r,n){let[,,,t,o]=e.cover,i=Yt(t,o);for(let l of r)L(l.width===t&&l.height===o,"размер покрытия");i.drawImage(r[0],0,0);let s=i.getImageData(0,0,t,o),a=s.data;if(r.length===2){i.drawImage(r[1],0,0);let l=i.getImageData(0,0,t,o).data;for(let u=0;u<a.length;u++)a[u]=Math.round(a[u]+(l[u]-a[u])*n)}return s}function Vt(e,r){let[n,t,o,i]=e.bounds,[s,a,l,u]=e.cover,p=83667;function f(){return p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296}let m=[],c=Math.floor((o-n+40)*(i-t+40)*1.24);for(let b=0;b<c;b++){let d=n-20+f()*(o-n+40),h=t-20+f()*(i-t+40),g=f(),w=f()+f()+f()-1.5,A=f()*Math.PI*2,E=f(),S=f(),z=4*(Math.round((h-a)/l)*u+Math.round((d-s)/l)),v=Math.min(1,(r[z+1]-r[z]-6)/19);if(!(v>0))continue;let T=Math.sin(d*.71+h*.48)+Math.cos(h*1.35+.6*Math.sin(d*.53))+Math.sin(h*.29+d*.37);if(v*(.52+.22*T)<=g)continue;let P=re(e.heights,d,h);if(P===null||P<=.19)continue;let R=Math.max(.39,Math.min(1.73,.88+.13*T+.54*w));m.push({id:0,key:S<.043?"flower":"blade",transform:[d,P-.017,h,A,R,R,R,.7+.38*E+.023*T,1,1,1,0,1,1,1,0]})}return m}function Gt(e){let[r,n,t,o]=ct,i=2*t,s=2*o,a=Yt(i,s);a.fillStyle="#e9e9e9",a.fillRect(0,0,i,s);let l=c=>(c-r)*2,u=c=>(c-n)*2;for(let c of e.barriers){if(!("circle"in c))continue;let[b,d,h]=c.circle,g=4+13*h,w=a.createRadialGradient(l(b),u(d),0,l(b),u(d),g);w.addColorStop(0,"#0000008c"),w.addColorStop(1,"#00000000"),a.fillStyle=w,a.fillRect(l(b)-g,u(d)-g,g*2,g*2)}a.fillStyle="#5c5c5c",a.shadowColor="#000000cb",a.shadowBlur=6;for(let c of e.barriers)if("points"in c){a.beginPath();for(let[b,d]of c.points)a.lineTo(l(b),u(d));a.closePath(),a.fill()}let p=a.getImageData(0,0,i,s),f=p.data,m=e.heights;for(let c=0;c<s;c++){let b=(n+(c+.5)/2-m.z)/m.pitch,d=Math.floor(b);for(let h=0;h<i;h++){let g=(r+(h+.5)/2-m.x)/m.pitch,w=Math.floor(g),A=(c*i+h)*4;if(f[A]=255,f[A+2]=0,w<0||d<0||w>=m.width-1||d>=m.depth-1)continue;let E=d*m.width+w,S=m.samples,z=S[E+(g-w>b-d?1:m.width)],v=Math.hypot(z-S[E],S[E+m.width+1]-z)/m.pitch;f[A+2]=230*v,f[A+1]*=1-.14*Math.min(v,1)}}return p}async function qt(e,r,n,t){let o=document.getElementById(`file-${e}`);if(o){let s=o.textContent.trim();L(s.length<=Math.ceil(n/3)*4,e);let a=atob(s),l=new Uint8Array(a.length);for(let u=0;u<a.length;u++)l[u]=a.charCodeAt(u);return l.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let i;try{let s=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${r.slice(0,16)}`;i=await fetch(s,{signal:t,credentials:"omit",redirect:"error",cache:"default"})}catch{throw t.throwIfAborted(),new Error("Связь прервалась. Проверьте подключение и повторите загрузку.")}if(i.status===410)throw new Error("Прогулка обновилась. Перезагрузите страницу, чтобы открыть новую версию.");if(!i.ok||!i.body)throw new Error(`Файл ${e} недоступен. Повторите загрузку.`);return st(i.body,n)}async function Cr(e,r,n){let t=0;async function o(){for(;t<e.length;)r.throwIfAborted(),await n(e[t++])}await Promise.all(Array.from({length:Math.min(4,e.length)},o))}function jt(e){for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function Kt(e){if(!globalThis.crypto?.subtle||!globalThis.DecompressionStream||!globalThis.createImageBitmap)throw new Error("Для прогулки нужен современный браузер с WebGL 2 и подключение по HTTPS.");let r=await qt("manifest.json","c71cd3c72e368f9ff446fd8142be661dc5977e07eecdf6d3376fdb80b6cbb7ea",512*1024,e);return Tt(we(await Fe(r,{sha256:"c71cd3c72e368f9ff446fd8142be661dc5977e07eecdf6d3376fdb80b6cbb7ea",bytes:r.byteLength},"манифест")),"web")}var Ve=class{#t=new Map;#e;#r=0;constructor(r=6*1024*1024){this.#e=r}get bytes(){return this.#r}get(r){let n=this.#t.get(r);return n&&(this.#t.delete(r),this.#t.set(r,n)),n}keep(r,n){if(!(n.byteLength>this.#e||this.#t.has(r))){for(let[t,o]of this.#t){if(this.#r+n.byteLength<=this.#e)break;this.#t.delete(t),this.#r-=o.byteLength}this.#t.set(r,n),this.#r+=n.byteLength}}};async function lt(e,r){L(e.byteLength>=18,"gzip");let n=new DataView(e).getUint32(e.byteLength-4,!0);L(n>0&&n<=r,"размер слоя");let t=await Nt(e,n);return L(t.byteLength===n,"распаковка"),t}async function Jt(e,r,n,t,o,i){let s=new AbortController,a=AbortSignal.any([n,s.signal]);a.throwIfAborted(),L(De(r,e),"нет даты в календаре");let l=e.calendar[r],u={},p=new Set;async function f(h){let g=e.files[h],w=h.startsWith("cal-")?i:void 0,A=w?.get(g.sha256);if(A)return A;let E=await Fe(await qt(h,g.sha256,g.bytes,a),g,h);return a.throwIfAborted(),w?.keep(g.sha256,E),E}async function m(h){let g=typeof h=="string"?new Blob([await f(h)],{type:"image/webp"}):h;a.throwIfAborted();let w=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"});return a.aborted&&(w.close(),a.throwIfAborted()),p.add(w),L(w.width>0&&w.width<=4096&&w.height>0&&w.height<=4096,"размер материала"),w}let c=0;async function b(h,g){await Cr(h,a,async w=>{await g(w),a.aborted||t(14+Math.round(68*(++c/h.length)))}),a.throwIfAborted()}let d=q.filter(h=>!pe(h)&&!o?.(h));try{if(ae(r)){let R=e.editions[r],x=ze(we(await f(R.scene)),r);L(x.bounds.every((D,C)=>D===e.zone.bounds[C]),"контур"),x.place=l,a.throwIfAborted(),t(14);let _,B=q.filter(D=>pe(D)||d.includes(D));return await b(["geometry",...B],async D=>{D==="geometry"?_=Ce(await lt(await f(R.geometry),x.byteLength),x):u[D]=await m(Ze(r,D))}),L(_&&B.every(D=>u[D]),"комплект"),L(u.cover&&u.cover.width===x.cover[3]&&u.cover.height===x.cover[4],"координаты земли"),{scene:x,mesh:_,images:u}}let h=await Ot(we(await lt(await f(l.plan),4*1024*1024)),r,l,e.zone.bounds);a.throwIfAborted(),t(14);let g=[],w=new Map,A=[];for(let R of d)A.push(async()=>{u[R]=await m(Ze(xe,R))});for(let[R,x]of l.maps.entries())A.push(async()=>{g[R]=await m(x)});let E=[l.ground,Qe,...l.layers];for(let R of E)A.push(async()=>{let x=await lt(await f(R),8388608);a.throwIfAborted(),w.set(R,Wt(x))});await b(A,R=>R()),L(1+A.length===d.length+et(l).length,"опись слоёв");let S=Xt(h,g,l.blend);for(let R of g)R.close(),p.delete(R);let z=E.map(R=>{let x=w.get(R);return L(x,R),x}),v=$t(r,l,h,z,Vt(h,S.data)),T=await m(S),P=await m(Gt(h));return a.throwIfAborted(),t(84),{...v,images:{...u,cover:T,landlight:P}}}catch(h){s.abort();for(let g of p)g.close();throw h}}var Ge=class{#t;#e=null;#r;#n=!1;constructor(r,n){this.#t=r,this.#r=n}get current(){return this.#t}get pending(){return this.#e?.year??null}cancel(){let r=this.#e;this.#e=null,r?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#t))}select(r){if(this.#n||r===this.pending||(this.cancel(),r===this.current.world.year))return;let n={year:r,controller:new AbortController};return this.#e=n,this.#o(n)}async#o(r){let n=this.#r,t=this.current,o=r.controller.signal,i;try{if(i=await n.prepare(r.year,t.world.pose,o),this.#e!==r)return;if(i.visit.world.year!==r.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(o),this.#e!==r)return;try{n.paint(i.visit)}catch(s){throw n.paint(t),s}}catch(s){this.#e===r&&(this.#e=null,r.controller.abort(),n.failed(r.year,s));return}finally{i&&this.#e!==r&&n.release(i.visit)}this.#t=i.visit,this.#e=null;try{n.commit(i.visit,i.message)}finally{n.release(t)}}};function ut(e){return new Promise((r,n)=>{e.throwIfAborted();let t=requestAnimationFrame(()=>{e.removeEventListener("abort",o),r()}),o=()=>{cancelAnimationFrame(t),n(e.reason)};e.addEventListener("abort",o,{once:!0})})}var dt={1911:{title:"Старый собор и колокольня",landmark:"Успенский собор",story:"Две постройки отмечают Стрелку у слияния Волги и Которосли. Слева от старого Успенского собора стоит отдельная колокольня. Собор разрушили в 1937 году.",route:"От колокольни пройдите вдоль южной стены собора. За углом поверните на север, к Митрополичьим палатам. Справа, за склоном, видна Волга."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. На севере, у границы участка, стоят Митрополичьи палаты."}};function qe(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function je(e,r){if(ae(r))return dt[r];let n=e.calendar[r],t=qe(n),o=n.landmark?.name??t,i=u=>u.startsWith("Успенский")?u:u.replace(/^./u,p=>p.toLocaleLowerCase("ru")),s=n.belfry?` Рядом стоит ${i(n.belfry.name)}.`:"",a=n.landmark?`В центре участка — ${i(o)}.${s}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!n.landmark){let u=e.years.find(f=>f>r&&e.calendar[f].landmark);n.chambers&&(a="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let p=u&&e.calendar[u].landmark;p&&(a+=` В ${u} году в реконструкции появится ${i(p.name)}.`)}let l=n.chambers?"Найдите на северной границе участка Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:o,landmark:t,story:a,route:l}}function Zt(e,r){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:t,z:o,yaw:i}=r.pose,s=r.ground.safe(t,o);if(!s)return n;let a=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[l,u]of a){let p=i+l*Math.PI/2,f=Math.sin(p)*1.6,m=-Math.cos(p)*1.6,c=r.ground.move(s,f,m);if(Math.hypot(c.x-t-f,c.z-o-m)<1e-6)return`${n} Можно пройти ${u}.`}return n}function Qt(e,r){let n=x=>{let _=e.querySelector(`#${x}`);if(!_)throw new Error(`Нет элемента календаря ${x}`);return _},t=n("calendar"),o=n("highlights"),i=n("chronology"),s=n("dateGrid"),a=n("century"),l=n("older"),u=n("newer"),p=n("backToEras"),f=new Map,m=new Map,c=[],b=0,d,h=x=>Math.ceil(x/100),g=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function w(x){s.replaceChildren(),a.replaceChildren(),f.clear(),m.clear(),c=x.years,n("calendarLabel").textContent=`Все ${c.length} дат`,n("dateRange").textContent=`${c[0]}–${c.at(-1)}`;for(let[_,B]of c.entries()){let D=h(B),C=m.get(D);if(!C){let j=`${g[D-11]} век`,K=c.filter(se=>h(se)===D),be=`${j} · ${K[0]}–${K.at(-1)}`;a.add(new Option(be,String(D))),C=document.createElement("div"),C.className="date-group",C.setAttribute("role","group"),C.setAttribute("aria-label",j),s.append(C),m.set(D,C)}let N=document.createElement("button"),ee=je(x,B).title;N.type="button",N.className="calendar-year",N.dataset.date=String(B),N.tabIndex=-1,N.textContent=String(B),N.setAttribute("aria-label",`${B} год. ${ee}`),N.title=ee,N.addEventListener("click",()=>r(B)),N.addEventListener("keydown",j=>v(j,_)),N.addEventListener("focus",()=>E(N)),C.append(N),f.set(B,N)}}let A;function E(x){A&&(A.tabIndex=-1),A=x,A.tabIndex=0}function S(x,_,B=!1){let D=m.get(x);if(!D)return;for(let[ee,j]of m)j.hidden=ee!==x;a.value=String(x),l.disabled=a.selectedIndex<=0,u.disabled=a.selectedIndex>=a.length-1,s.scrollTop=0;let C=_??(h(b)===x?b:void 0),N=C!==void 0?f.get(C):D.querySelector("button");N&&(E(N),B&&N.focus({preventScroll:!0}),N.scrollIntoView({block:"nearest"}))}function z(x,_=!1){let B=a.options[a.selectedIndex+x];B&&S(Number(B.value),void 0,_)}function v(x,_){let B=m.get(h(c[_]));if(!B||x.ctrlKey||x.metaKey||x.altKey)return;let D=getComputedStyle(B).gridTemplateColumns.split(" ").length,C={ArrowDown:D,ArrowUp:-D,ArrowRight:1,ArrowLeft:-1,Home:-_,End:c.length-1-_};if(x.key==="PageUp"||x.key==="PageDown")x.preventDefault(),z(x.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(C,x.key)){x.preventDefault();let N=c[Math.min(c.length-1,Math.max(0,_+C[x.key]))];h(N)!==Number(a.value)?S(h(N),N,!0):f.get(N)?.focus()}}function T(x){i.hidden=!x,o.hidden=x,t.setAttribute("aria-expanded",String(x)),n("eraTitle").textContent=x?"Календарь":"Год прогулки",e.scrollTop=0,x&&S(h(b),b,!0)}function P(x){f.get(b)?.removeAttribute("aria-current"),b=x,f.get(x)?.setAttribute("aria-current","date")}function R(x){d!==x&&(d&&f.get(d)?.removeAttribute("data-pending"),d=x,x&&f.get(x)?.toggleAttribute("data-pending",!0))}return l.addEventListener("click",()=>z(-1)),u.addEventListener("click",()=>z(1)),a.addEventListener("change",()=>S(Number(a.value))),t.addEventListener("click",()=>T(!0)),p.addEventListener("click",()=>{T(!1),t.focus({preventScroll:!0})}),{configure:w,show:T,update:P,progress:R}}function k(e){let r=document.querySelector(e);if(!r)throw new Error(`Отсутствует элемент интерфейса ${e}`);return r}function ft(e,r){e.addEventListener("click",n=>{if(n.target!==e)return;let t=e.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&r()})}function er(e){let r=k("#eras"),n=k("#stop"),t=k("#awaiting"),o=k("#yearMenu"),i=k("#badge"),s=Z.map(g=>k(`.era[data-year="${g}"]`)),a=Z[0],l=Qt(r,h),u;function p(g){u=g,l.configure(g)}function f(g){a=g,l.update(g);let w=je(u,g);k(".date span").textContent=`${g} год`,k(".year").textContent=String(g),i.setAttribute("aria-label",`Стрелка, ${g} год. Сменить год`),k("#landmark").textContent=w.landmark,k("#chapter").textContent=w.story,k("#directions").textContent=w.route,k("#now").textContent=`Сейчас · ${g} год`,k("#detailsYear").textContent=`Ярославль · ${g} год`;for(let[A,E]of s.entries())E.setAttribute("aria-pressed",String(Z[A]===g))}function m(g,w=0){l.progress(g),n.hidden=g===void 0;for(let[A,E]of s.entries())E.toggleAttribute("data-pending",Z[A]===g);t.textContent=g?`Загружается ${g} год${w?` · ${w}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function c(){r.open||!e.available()||(e.freeze(),m(),r.showModal(),l.show(!ae(a)),ae(a)&&s[Z.indexOf(a)].focus({preventScroll:!0}))}function b(){r.open&&(r.close(),m(),e.resume())}function d(){r.open&&(e.cancel(),b())}function h(g){r.open||c(),r.open&&(g===a?d():e.select(g))}for(let[g,w]of s.entries())w.addEventListener("click",()=>h(Z[g])),w.addEventListener("keydown",A=>{let E=["ArrowLeft","ArrowUp"].includes(A.code)?-1:["ArrowRight","ArrowDown"].includes(A.code)?1:0;E&&(A.preventDefault(),s[(g+E+s.length)%s.length].focus())});return o.addEventListener("click",c),i.addEventListener("click",c),n.addEventListener("click",d),k("#eraClose").addEventListener("click",d),r.addEventListener("cancel",g=>{g.preventDefault(),d()}),ft(r,d),document.addEventListener("keydown",g=>{g.ctrlKey||g.metaKey||g.altKey||g.repeat||!e.available()||(g.code==="KeyT"?(g.preventDefault(),r.open?d():c()):/^Digit[123]$/.test(g.code)&&(g.preventDefault(),h(Z[Number(g.code.slice(-1))-1])))}),{dialog:r,menu:o,configure:p,update:f,progress:m,select:h,close:b,cancel:d}}function tr(e,r,n,t){let o=e.getContext("2d");if(!o)throw new Error("Браузер не поддерживает карту.");let[i,s,a,l]=r.bounds,[u,p,f]=r.cover,m=e.width,c=e.height,b=Math.min((m-46)/(a-i),(c-46)/(l-s)),d=(m-b*(a-i))/2,h=(c-b*(l-s))/2,g=v=>(v-i)*b+d,w=v=>(v-s)*b+h;o.drawImage(n,(i-u)/f+.5,(s-p)/f+.5,(a-i)/f,(l-s)/f,d,h,g(a)-d,w(l)-h);let A=o.getImageData(0,0,m,c),E=A.data;for(let v=0;v<c;v++)for(let T=0;T<m;T++){let P=(v*m+T)*4,R=T<d||m-T<d||v<h||c-v<h,x=re(r.heights,i+(T-d)/b,s+(v-h)/b),_=Math.max(0,Math.min(1,(E[P+1]-E[P]+5)/33)),D=x!==null&&x>3.1&&x<19.7&&x%3<.135?21:0,C=x!==null&&x<=.045;E[P]=R?239:C?143:241-44*_-D,E[P+1]=R?231:C?182:221-17*_-D,E[P+2]=R?208:C?192:179-25*_-D,E[P+3]=255}o.putImageData(A,0,0),o.save(),o.beginPath(),o.rect(d,h,m-2*d,c-2*h),o.clip();for(let v of r.barriers){if(o.beginPath(),"circle"in v){let[T,P,R]=v.circle;o.arc(g(T),w(P),7+9*R,0,2*Math.PI),o.fillStyle="#74895c87"}else{for(let[T,P]of v.points)o.lineTo(g(T),w(P));o.closePath(),o.fillStyle="#775034"}o.fill()}o.restore(),o.save(),o.setLineDash([14,9]),o.lineWidth=3,o.strokeStyle="#846537",o.strokeRect(d,h,m-2*d,c-2*h),o.restore();let S=(v,T,P,R="left")=>{o.font="520 26px Golos, sans-serif",o.textAlign=R,o.lineWidth=8,o.strokeStyle="#eee6ce",o.lineJoin="round",o.strokeText(v,g(T),w(P)),o.fillStyle="#2a362c",o.fillText(v,g(T),w(P))},z=r.place;if(z){let v=z.landmark;v?S(qe(z),v.x+31,v.z+4):z.chambers&&S(ae(r.year)?dt[r.year].landmark:qe(z),719,282,"center"),z.belfry&&S("Колокольня",z.belfry.x-12,z.belfry.z-8,"right"),z.chambers&&S("Палаты",740,220,"center")}S("Волга",940,219,"right"),o.fillStyle="#453d2f",o.beginPath(),o.moveTo(65,49),o.lineTo(52,97),o.lineTo(65,88),o.lineTo(78,97),o.closePath(),o.fill(),S("С",640,235,"center"),o.fillRect(g(637),w(372),b*50,4),S("50 м",662,369,"center"),o.save(),o.translate(g(t.x),w(t.z)),o.rotate(t.yaw),o.beginPath(),o.moveTo(0,-29),o.lineTo(19,18),o.lineTo(0,11),o.lineTo(-19,18),o.closePath(),o.lineJoin="round",o.lineWidth=8,o.strokeStyle="#fff6e2",o.stroke(),o.fillStyle="#a03e2a",o.fill(),o.restore()}function Ke(e,r,n){let t=e.createProgram();if(!t)throw new Error("Не удалось создать графическую программу.");function o(i,s){let a=e.createShader(i);if(!a)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(a,`#version 300 es
${s}`),e.compileShader(a),e.attachShader(t,a)}finally{e.deleteShader(a)}}try{if(o(e.VERTEX_SHADER,n.vertex),o(e.FRAGMENT_SHADER,n.fragment),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){let i=e.getAttachedShaders(t)?.map(a=>e.getShaderInfoLog(a)).join(`
`),s=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${r}). ${i||s}`)}return t}catch(i){throw e.deleteProgram(t),i}}var or={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},ve=`
precision highp float;
precision highp int;
precision highp sampler2D;
uniform mat4 clip;
uniform vec3 eye;
uniform vec3 sun;
uniform vec3 rightAxis;
uniform vec3 upAxis;
uniform vec3 forwardAxis;
uniform vec4 lightRect;
uniform vec4 covering;
uniform float time;
`,mt=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 normalCode;
layout(location=2) in vec4 tint;
layout(location=3) in vec2 st;
layout(location=4) in vec4 anchor;
layout(location=5) in vec4 stretch;
#ifdef DATED
layout(location=6) in vec4 facade;
layout(location=7) in vec4 roof;
#endif
`,pt=`
void place(out vec3 p,out vec3 norm,out vec4 paint){
  float c=cos(anchor.w),s=sin(anchor.w);
  mat2 rotate=mat2(c,-s,s,c);
  p=point*stretch.xyz;
  norm=normalCode.xyz/127.;
  paint=vec4(tint.rgb*stretch.w,tint.a);
#ifdef DATED
  p.y+=p.x*facade.w;
  norm/=stretch.xyz;
  norm.x-=norm.y*facade.w;
  norm=normalize(norm);
  if(normalCode.w<=7.) paint.rgb*=st.x>.75?roof.rgb:st.x>.25?facade.rgb:vec3(1.);
#endif
  p.xz=rotate*p.xz;
  norm.xz=rotate*norm.xz;
}
`,ir=`
// The orthographic volume extends beyond the walk in the sun direction.
// This keeps off-screen occluders and high belfries in the shadow pass.
vec3 lightSpace(vec3 p){
  vec3 q=p-vec3(786.,20.,293.);
  vec3 r=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,r);
  return vec3(dot(q,r)/208.,dot(q,up)/132.,-dot(q,sun)/260.);
}
`,ar=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,Nr=pt+`
void main(){
  place(local,n,paint);
  kind=int(normalCode.w);
  uv=st;
  if(kind==12){
    float d=distance(eye.xz,anchor.xz);
    local.y-=.50*smoothstep(29.,53.,d);
  }
  local+=anchor.xyz;
  gl_Position=clip*vec4(local-eye,1.);
}`,Ur=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,Hr=`
in vec3 local;
in vec3 n;
in vec4 paint;
in vec2 uv;
flat in int kind;
out vec4 finalColour;
uniform sampler2D mineralTex;
uniform sampler2D reliefTex;
uniform sampler2D herbsTex;
uniform sampler2D groveTex;
uniform sampler2D coverTex;
uniform sampler2D landlightTex;
uniform sampler2D cloudsTex;
uniform sampler2D soilTex;
uniform sampler2D grassTex;
#ifdef DATED
uniform highp samplerCube reflectionTex;
uniform highp sampler2DShadow wallsTex;
${ir}
float visibility(vec3 p,vec3 norm){
  float front=max(0.,dot(norm,sun));
  vec3 uvw=.5+.5*lightSpace(p+norm*(.045+.104*(1.-front))+sun*.07);
  float limit=max(max(abs(uvw.x-.5),abs(uvw.y-.5)),abs(uvw.z-.5));
  if(limit>=.5)return 1.;
  vec2 stepSize=.66/vec2(textureSize(wallsTex,0));
  float s=.25*(texture(wallsTex,uvw+vec3(stepSize,0.))+
    texture(wallsTex,uvw-vec3(stepSize,0.))+
    texture(wallsTex,uvw+vec3(stepSize.x,-stepSize.y,0.))+
    texture(wallsTex,uvw+vec3(-stepSize.x,stepSize.y,0.)));
  return mix(s,1.,smoothstep(.451,.5,limit));
}
#else
uniform sampler2D reflectionTex;
uniform sampler2D wallsTex;
#endif

const vec3 warmth=vec3(1.15,.975,.742);
float sat(float v){return clamp(v,0.,1.);}
vec3 sq(vec3 v){return v*v;}
vec3 finishColour(vec3 linearRGB){
  // Shoulder preserves bright limestone details. All effects above it are in linear light.
  vec3 base=max(vec3(.0),linearRGB);
  vec3 excess=max(base-vec3(.69),vec3(.0));
  base=base-excess+excess/(1.+excess*2.99);
  return clamp(sqrt(base)*1.046-.037,0.,1.);
}
vec3 haze(vec3 ray){
  float morning=pow(sat(dot(ray,sun)),4.);
  return mix(vec3(.695,.773,.806),vec3(1.04,.881,.692),morning);
}
vec3 air(vec3 color,vec3 ray,float d){
  // Across the Volga the low floodplain is 600–850 m away. Longer visibility
  // keeps the opposite bank distinct, while the city still fades into haze.
  float across=smoothstep(.22,.70,ray.x);
  float low=1.-exp(-mix(.00078,.00051,across)*max(0.,d-10.));
  float mist=smoothstep(435.+175.*across,1130.+300.*across,d);
  return mix(color,haze(ray),mix(low,1.,mist));
}
vec3 sky(vec3 ray){
  float y=sat(ray.y);
  float glare=sat(dot(ray,sun));
  vec3 horizon=haze(ray);
  vec3 clear=mix(horizon,vec3(.033,.185,.411),1.-exp(-4.15*y));
  clear+=vec3(.28,.164,.067)*pow(glare,9.);
  vec2 cuv=vec2(atan(ray.z,ray.x)*.15915494+.5,asin(y)*.63661977);
  // Avoid the longitude seam in implicit derivatives at the wrap point.
  vec3 cloud=textureLod(cloudsTex,cuv,0.).rgb;
  vec3 pure=mix(vec3(.183,.264,.415),vec3(1.34,1.21,.984),pow(cloud.g,3.8));
  float fade=smoothstep(.01,.13,y);
  clear=mix(clear,vec3(.84,.865,.904),cloud.b*fade);
  clear=mix(clear,pure,cloud.r*fade);
  clear+=vec3(1.72,1.37,.79)*(pow(glare,170.)+.39*pow(glare,22.))*(1.-cloud.r*.79);
  clear+=vec3(4.0,3.8,2.7)*smoothstep(.99989,.99998,glare);
  return clear;
}
vec3 naturalLight(vec3 norm,vec2 light){
  float halfSky=.5+.5*norm.y;
  vec3 diffuse=mix(vec3(.346,.265,.182),vec3(.267,.419,.638),halfSky);
  float contact=.095+.92*light.y;
  return diffuse*contact+warmth*1.12*max(0.,dot(norm,sun))*light.x;
}
vec3 landLight(vec2 xz){
  vec2 v=(xz-lightRect.xy)/lightRect.zw;
  vec3 sampleLight=texture(landlightTex,v).rgb;
#ifdef DATED
  sampleLight.r=visibility(local,normalize(n));
#endif
  vec2 margin=min(v,vec2(1.)-v)*lightRect.zw;
  return mix(vec3(1.,.865,.0),sampleLight,smoothstep(.0,10.,min(margin.x,margin.y)));
}
`,Or=`
float fineBar(float along,float halfWidth){
  float distanceToEdge=abs(fract(along+.5)-.5);
  float aa=clamp(fwidth(along)*.62,.001,.55);
  return (1.-smoothstep(halfWidth-aa,halfWidth+aa,distanceToEdge))*min(1.,.165/aa);
}
float glazing(vec3 param){
  vec2 p=param.xy;
  float aspect=param.z;
  float root=1.-.5*aspect;
  vec2 arch=vec2(p.x-.5,(p.y-root)/aspect);
  float fan=atan(arch.y,arch.x)*1.2732395;
  float rays=fineBar(fan,.015/max(.098,length(arch)));
  float bars=max(fineBar(4.*p.x,.039),fineBar((p.y-root)*4./aspect,.036));
  float ring=length(vec2(arch.x,max(.0,arch.y)));
  float rim=1.-smoothstep(.017,.036+min(.04,fwidth(ring)),abs(.49-ring));
  return max(rim,p.y>root?rays:bars);
}
void main(){
  vec3 here=local-eye;
  float d=length(here);
  vec3 ray=here/d;
  vec3 norm=normalize(n);
  if(dot(norm,ray)>.0)norm=-norm;
#ifdef DATED
  // Pale plaster receives diffuse bounce from the square beneath the wall.
  float fill=kind==1||kind==2 ? mix(paint.w,sqrt(paint.w),.92) : paint.w;
  vec2 light=vec2(visibility(local,norm),fill);
#else
  vec2 light=uv.x>0.?texture(wallsTex,uv).rg:vec2(uv.y,paint.w);
#endif
  vec3 absn=abs(norm);
  vec2 coord=absn.y>.74?local.xz:vec2(absn.x>absn.z?local.z:local.x,local.y);
  float detail=1.-smoothstep(38.,124.,d);
  vec3 pat=texture(mineralTex,coord*.27).rgb-.5;
  float grain=texture(reliefTex,coord*.84).b-.5;
  float blot=texture(mineralTex,coord*.082).r-.5;
  vec3 pigment=kind==16?vec3(.212,.263,.290):kind==17?vec3(.109,.13,.15):paint.rgb;
  if(kind==1||kind==2){
    float marks=pat.r*.119+blot*.105+grain*.20;
    if(kind==2)marks+=pat.b*.08;
    pigment*=1.+marks*detail;
    pigment*=mix(vec3(.871,.857,.819),vec3(1.),smoothstep(.18,.58,light.g));
  }
  if(kind==3||kind==7||kind==8){
    float wood=texture(mineralTex,coord*vec2(2.42,.19)).r-.5;
    pigment*=1.+(wood*.33+grain*.29+pat.r*.16)*detail;
  }
  vec3 halfVector=normalize(sun-ray);
  float shine=max(dot(norm,halfVector),0.);
  vec3 reflection=reflect(ray,norm);
  float fresnel=pow(1.-sat(dot(-ray,norm)),4.);
  vec3 base=sq(pigment);
  vec3 color=base*naturalLight(norm,light)+.025*warmth*light.r*pow(shine,13.);
  if(kind==4){
    // Gilding: a dark band below the skyline and a narrow, view-dependent glint.
    float h=reflection.y;
    float variation=.99+.024*sin(atan(norm.x,norm.z)*43.+pat.r)+grain*.069;
    float field=.118+.25*sat(-h*2.5);
    float dome=mix(1.49,.253,smoothstep(-.08,.88,h));
    float env=mix(field,dome,smoothstep(-.095,.099,h+pat.r*.041));
    float glare=pow(max(0.,dot(sun,reflection)),19.);
    vec3 gilding=base*vec3(1.,.79,.49);
    color=mix(gilding,vec3(1.,.83,.56),fresnel*.83)*variation*
      ((.14+.88*light.g)*env+.48*light.r*max(.0,dot(norm,sun))+1.41*glare);
    color+=light.r*warmth*vec3(5.1,4.2,2.1)*pow(shine,163.);
  }else if(kind==6||kind==16||kind==17){
    vec3 r=normalize(reflection+.039*vec3(pat.r,pat.g,blot));
#ifdef DATED
    vec4 probe=textureLod(reflectionTex,r,clamp(log2(d*.066),.8,3.8));
#else
    vec2 sampleAt=vec2(atan(r.z,r.x)*.15915494+.5,asin(clamp(r.y,-1.,1.))*.31830989+.5);
    vec4 probe=textureLod(reflectionTex,sampleAt,clamp(log2(d*.066),1.25,4.1));
    #endif
    vec3 mirrored=mix(sky(r),sq(probe.rgb),probe.a);
    float mask=smoothstep(-.32,.19,r.y)*.65+.35;
    color=base*.52+mirrored*vec3(.77,.87,1.)*(.25+.49*fresnel)*(.34+.68*light.y)*mask+warmth*light.x*pow(shine,113.);
    if(kind==16||kind==17){
      vec3 bar=sq(vec3(.84,.80,.71))*naturalLight(norm,light);
      if(kind==17){color*=.46;bar*=.56;}
      color=mix(color,bar,glazing(paint.rgb));
    }
  }else if(kind==5){
    color*=1.+pat.r*.13;
    color+=vec3(.078,.095,.15)*light.g*(.16+fresnel)+.37*warmth*light.x*pow(shine,55.);
  }
  finalColour=vec4(finishColour(air(color,ray,d)),1.);
}`,Wr=`
// Blend translated patches across a triangular lattice. Use gradients from
// the unbroken coordinates so mip selection stays stable at each cell edge.
vec2 phase(vec2 id){
  vec3 v=fract(id.xyx*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.xx+v.yz)*v.zy);
}
vec3 fieldSample(sampler2D tile,vec2 p,vec3 average){
#ifdef COARSE
  // Keep the near texture resolution. Reduce remote sampling cost on touch devices.
  return texture(tile,p).rgb;
#else
  vec2 grid=mat2(1.,.0,-.57735,1.1547)*p*1.52;
  vec2 base=floor(grid);
  vec2 cell=grid-base;
  bool lower=cell.x+cell.y<=1.;
  vec3 weights=lower?vec3(1.-cell.x-cell.y,cell):vec3(cell.x+cell.y-1.,1.-cell.yx);
  weights=weights*weights;
  weights/=max(dot(weights,vec3(1.)),.001);
  vec2 dx=dFdx(p)*.821;
  vec2 dy=dFdy(p)*.821;
  vec2 u=p+phase(base+(lower?vec2(0.):vec2(1.)));
  vec2 v=p+phase(base+vec2(1.,0.));
  vec2 w=p+phase(base+vec2(0.,1.));
#ifdef SHARED_MIP
  // Isotropic filtering has the same footprint for all three translations.
  // SwiftShader benefits from computing a single level instead of three.
  vec2 size=vec2(textureSize(tile,0));
  float level=.5*log2(max(1.,max(dot(size*dx,size*dx),dot(size*dy,size*dy))));
  vec3 a=textureLod(tile,u,level).rgb;
  vec3 b=textureLod(tile,v,level).rgb;
  vec3 c=textureLod(tile,w,level).rgb;
#else
  vec3 a=textureGrad(tile,u,dx,dy).rgb;
  vec3 b=textureGrad(tile,v,dx,dy).rgb;
  vec3 c=textureGrad(tile,w,dx,dy).rgb;
#endif
  return average+(a*weights.x+b*weights.y+c*weights.z-average)*inversesqrt(dot(weights,weights));
#endif
}
void main(){
  vec3 here=local-eye;
  float d=length(here);
  vec2 p=local.xz;
  vec3 flux=landLight(p);
  vec2 field=mat2(.7174,-.6967,.6967,.7174)*p;
  vec2 drift=vec2(textureLod(mineralTex,p*.0068,6.).r,
                   textureLod(mineralTex,field*.0113,6.65).r)-.5;
  vec3 broad=texture(mineralTex,(field+drift*14.)*.0278).rgb-.5;
  vec3 mid=texture(mineralTex,(p+drift*2.7)*.148).rgb-.5;
  vec3 grit=texture(mineralTex,p*.588).rgb-.5;
  vec3 bump=texture(reliefTex,p*.148).rgb-.5;
  vec2 edge=p+(broad.rb+mid.rg+grit.br*.48)*1.72;
  vec3 source=texture(coverTex,(edge-covering.xy)*covering.zw).rgb;
  float meadow=smoothstep(-.035,.10,source.g-source.r+.077*mid.r+.11*grit.b);
  float shore=1.-smoothstep(.05,1.4,local.y);
  float dry=smoothstep(.045,.61,local.y);
  float worn=sat(.50+broad.x+mid.r*1.3);
  float stones=(1.-meadow)*(1.-shore)*(1.-flux.b)*(.73+.27*worn);
  vec3 norm=normalize(n+vec3(bump.x,0.,bump.y)*stones*.71);
  // Perturb the field on two different scales to break up parallel bands
  // at grazing angles without changing the route, the shoreline or the light.
  vec2 groundUV=mat2(.921,.389,-.389,.921)*p+7.5*drift;
  vec3 soil=fieldSample(soilTex,groundUV*.237,vec3(.698,.592,.451));
  soil*=mix(vec3(.942,.926,.867),vec3(1.069,1.105,1.164),worn);
  soil*=1.+.162*broad.r+.13*mid.r+.084*grit.r+.10*grit.b+.127*bump.z;
  soil*=1.+.49*stones*mid.g;
  vec3 leaf=fieldSample(grassTex,groundUV*.252,vec3(.384,.451,.247));
  leaf=mix(leaf,vec3(.384,.451,.247),.66*smoothstep(29.,90.,d));
  leaf*=mix(vec3(.692,.74,.72),vec3(1.284,1.235,1.18),sat(.40+broad.r+drift.x*.9+.67*mid.r));
  leaf*=1.+.104*grit.r+.125*mid.b+.118*grit.b+.107*bump.z;
  vec3 pigment=mix(soil,leaf,meadow*(1.-shore));
  pigment=mix(pigment,source,smoothstep(23.,165.,d)*.84);
  pigment*=.73+.27*dry;
  vec3 result=sq(pigment)*naturalLight(norm,flux.xy);
  result*=1.-.21*meadow*smoothstep(36.,280.,d);
  result+=vec3(.022,.016,.009)*flux.y*meadow;
  result*=1.-.38*smoothstep(390.,655.,d)*meadow;
  result*=1.+(.63*drift.y-.40*drift.x)*meadow*smoothstep(15.,70.,d);
  finalColour=vec4(finishColour(air(result,here/d,d)),1.);
}`,rr=`
void main(){
  vec4 texel=kind==13?texture(groveTex,uv):texture(herbsTex,uv);
  if(texel.a<(kind==12?.39:.36))discard;
  vec3 here=local-eye;
  float d=length(here);
  vec3 ray=here/d;
  vec3 pigment=paint.rgb;
  vec3 color;
  if(kind==13){
    color=sq(texel.rgb*pigment)*1.08;
  }else if(kind==11){
    float lambert=dot(n,sun);
    float through=pow(sat(dot(ray,sun)),3.);
    vec3 lighting=vec3(.34,.403,.411)*(.82+.43*n.y)+warmth*(.15+max(.0,lambert)*.91);
    lighting+=vec3(.95,.88,.33)*through*.67;
    pigment*=mix(texel.rrr,texel.rgb,.47)*vec3(1.48,1.40,1.53);
    color=sq(pigment)*lighting;
  }else{
    vec2 flux=landLight(local.xz).rg;
    float top=sat(2.*(1.-uv.y));
    pigment*=texel.rgb*1.56;
    float flower=smoothstep(.69,.78,texel.b);
    pigment=mix(pigment,texel.rgb,flower);
    color=sq(pigment)*naturalLight(vec3(0.,1.,0.),flux)*(.53+top*.91);
  }
  finalColour=vec4(finishColour(air(color,ray,d)),1.);
}`,$r=`
uniform sampler2D mirrorTex;
uniform bool hasMirror;
void main(){
  vec3 here=local-eye;
  float d=length(here);
  vec3 ray=here/d;
  vec2 p=local.xz;
  vec2 course=mat2(.792,.611,-.611,.792)*p;
  vec2 wind=textureLod(mineralTex,course*.009+time*vec2(.0013,-.0017),4.).rb-.5;
  float level=clamp(log2(.076*d),.89,5.6);
  vec2 ripple=textureLod(reliefTex,course*vec2(.027,.071)+wind*.015+time*vec2(.012,.009),level*.63).rg-.5;
  vec2 swell=textureLod(mineralTex,p*vec2(.029,.067)+time*vec2(.006,-.007),level).rb-.5;
  vec2 q=(.26*ripple+.17*swell)*(.89+wind.x*1.12);
  vec2 slope=q*mix(.98,.33,smoothstep(34.,250.,d));
  vec3 norm=normalize(vec3(slope.x,1.,slope.y));
  vec3 reflected=reflect(ray,norm);
  float f=pow(1.-sat(-dot(norm,ray)),4.);
  vec3 incoming=sky(reflected);
  if(hasMirror){
    vec4 projected=clip*vec4(here,1.);
    vec2 sampleAt=.5+.5*projected.xy/projected.w;
    // The alpha channel represents coverage, with black outside the silhouettes.
    vec4 boat=textureLod(mirrorTex,sampleAt+q*vec2(.09,.27),0.);
    vec2 margin=min(sampleAt,vec2(1.)-sampleAt);
    float amount=.76*smoothstep(.0,.02,min(margin.x,margin.y));
    incoming=incoming*(1.-amount*boat.a)+boat.rgb*amount;
  }
  vec3 water=mix(vec3(.037,.125,.150),incoming,.115+.53*f);
  water*=.98+.11*swell.x+.14*wind.x;
  water+=vec3(2.9,2.36,1.77)*pow(sat(dot(reflected,sun)),299.);
  finalColour=vec4(finishColour(air(water,ray,d)),1.);
}`,nr={vertex:`${ve+mt+pt}
 out vec3 tintMirror;
 out float height;
 void main(){
   vec3 norm,pos;
   vec4 pigment;
   place(pos,norm,pigment);
   pos+=anchor.xyz;
   height=pos.y;
   tintMirror=pigment.rgb*pigment.rgb*(.28+max(.0,dot(norm,sun))*.8);
   gl_Position=clip*vec4(pos*vec3(1.,-1.,1.)-eye,1.);
 }`,fragment:`${ve}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function sr(e,r,n=!1,t=!1){let o=(n?`#define DATED
`:"")+(t?`#define COARSE
`:"");if(e==="mirror")return{...nr,vertex:o+nr.vertex};let i={masonry:Or,land:Wr,grove:rr,meadow:rr,water:$r,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:o+ve+mt+ar+(e==="sky"?Ur:Nr),fragment:o+ve+Hr+(r&&e==="land"?`
#define SHARED_MIP
`:"")+i[e]}}function cr(e){return{vertex:`#define DATED
`+ve+mt+pt+ar+ir+`
uniform int face;
void main(){
  place(local,n,paint);
  local+=anchor.xyz;
  uv=st;
  kind=int(normalCode.w);
  ${e?"gl_Position=vec4(lightSpace(local),1.);":`
  vec3 q=local-eye;
  vec3 p=face==0?vec3(-q.z,-q.y,q.x):
         face==1?vec3(q.z,-q.y,-q.x):
         face==2?vec3(q.x,q.z,q.y):
         face==3?vec3(q.x,-q.z,-q.y):
         face==4?vec3(q.x,-q.y,q.z):vec3(-q.x,-q.y,-q.z);
  gl_Position=vec4(p.xy,p.z*1.00066-.20,p.z);`}
}
`,fragment:ve+`
in vec3 local;
in vec3 n;
in vec4 paint;
in vec2 uv;
flat in int kind;
uniform sampler2D groveTex;
uniform sampler2D herbsTex;
uniform sampler2D coverTex;
uniform bool terrain;
out vec4 colour;
void main(){
  vec3 tex=paint.rgb;
  if(kind==11 || kind==13){
    vec4 leaf=kind==13?texture(groveTex,uv):texture(herbsTex,uv);
    if(leaf.a<.36)discard;
    tex*=leaf.rgb;
  }
  ${e?"colour=vec4(0.);":`
  if(terrain)tex=texture(coverTex,(local.xz-covering.xy)*covering.zw).rgb;
  if(kind==16||kind==17)tex=vec3(.21,.26,.29);
  colour=vec4(tex*(.61+.45*max(0.,dot(sun,normalize(n)))),1.);`}
}
`}}function Yr(e,r,n){let t=n>>1,o=(t+1)%3,i=(t+2)%3,s=e.box;return(n%2?r[t]-s[t]:s[t+3]-r[t])>=Math.max(.09,s[o]-r[o],r[o]-s[o+3],s[i]-r[i],r[i]-s[i+3])}function lr(e,r,n,t,o,i){let s=r.probe;if(!s)return;let a=o?128:192,l=o?1536:2048,u=e.createFramebuffer(),p=e.createRenderbuffer(),f=[];function m(d){let h=Ke(e,d?"солнечный свет":"отражения",cr(d));f.push(h),e.useProgram(h);let g=w=>e.getUniformLocation(h,w);for(let w of["herbs","grove","cover"]){let A=q.indexOf(w);e.activeTexture(e.TEXTURE0+A),e.bindTexture(e.TEXTURE_2D,n[A]),e.uniform1i(g(`${w}Tex`),A)}return e.uniform3fv(g("sun"),r.sun),e.uniform4fv(g("covering"),t),g}function c(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let b=r.draws.filter(d=>d.pass==="masonry"||d.pass==="land"||d.pass==="grove");try{if(!u||!p)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,u),m(!0);let d=e.TEXTURE_2D,h=n[q.indexOf("walls")];e.activeTexture(e.TEXTURE0+q.indexOf("walls")),e.bindTexture(d,h),e.texStorage2D(d,1,e.DEPTH_COMPONENT24,l,l),e.texParameteri(d,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(d,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let v of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(d,v,e.CLAMP_TO_EDGE);for(let v of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(d,v,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,d,h,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),c(),e.viewport(0,0,l,l),e.clear(e.DEPTH_BUFFER_BIT);for(let v of b){let T=v.box;T[3]<557||T[0]>1016||T[5]<40||T[2]>610||i(v)}let g=m(!1);e.uniform3fv(g("eye"),s);let w=g("face"),A=g("terrain"),E=e.TEXTURE_CUBE_MAP,S=n[q.indexOf("reflection")];e.activeTexture(e.TEXTURE0+q.indexOf("reflection")),e.bindTexture(E,S),e.texStorage2D(E,1+Math.floor(Math.log2(a)),e.RGBA8,a,a),e.texParameteri(E,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(E,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let v of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(E,v,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,p),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,a,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,p),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,a,a);let z=b.filter(v=>!v.omitFromProbe&&Me(v.box,s)<240**2);for(let v=0;v<6;v++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+v,S,0),c(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(w,v);for(let T of z)Yr(T,s,v)&&(e.uniform1i(A,+(T.pass==="land")),i(T))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(E)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(u),e.deleteRenderbuffer(p);for(let d of f)e.deleteProgram(d)}}function ur(e){let r=null,n=0;function t(){r&&e.deleteSync(r),r=null}function o(){if(t(),r=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!r)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function i(){if(!r)return!0;let s=e.clientWaitSync(r,0,0);if(s===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(t(),s!==e.ALREADY_SIGNALED&&s!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}return{mark:o,clear:t,available:i}}var dr={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function Se(e){let r=e.getContext("webgl2",matchMedia("(pointer:coarse)").matches?{...dr,powerPreference:"low-power"}:dr);if(!r)throw new Error("Для прогулки нужен WebGL 2. Проверьте аппаратное ускорение в настройках браузера или откройте приложение в свежей версии Chrome, Firefox или Edge.");if(r.getParameter(r.MAX_TEXTURE_SIZE)<4096)throw new Error("Для этого квартала нужна поддержка текстур 4096 × 4096 в WebGL 2.");return r}function ht(e){let r=e.getExtension("WEBGL_debug_renderer_info");return!!(r&&/swiftshader|llvmpipe|software rasterizer/i.test(e.getParameter(r.UNMASKED_RENDERER_WEBGL)))}function fr(e){let[r,n,t,o,i]=e;return[r-t/2,n-t/2,1/(o*t),1/(i*t)]}function mr(e,r,n=new Map){let t=Se(e),{mesh:o,images:i,scene:s}=r,a=!!s.probe,l=matchMedia("(pointer:coarse)").matches,u=[],p=ur(t);u.push(p.clear);function f(){for(let E of u.splice(0).reverse())E()}function m(E,S){if(!E)throw new Error("Не хватило графической памяти для квартала.");return u.push(()=>S(E)),E}function c(E,S){let z=m(t.createBuffer(),v=>t.deleteBuffer(v));return t.bindBuffer(E,z),t.bufferData(E,S,t.STATIC_DRAW),z}try{let S=function(M,U,I,H,O){c(t.ARRAY_BUFFER,U),t.enableVertexAttribArray(M),t.vertexAttribPointer(M,I,H,O,0,0)},R=function(M){if(M.offset!==P){P=M.offset;for(let U=0;U<v;U++)t.vertexAttribPointer(U+4,4,t.FLOAT,!1,T,P*T+U*16)}},x=function(M){R(M),t.drawElementsInstanced(t.TRIANGLES,M.length,t.UNSIGNED_INT,4*M.start,M.count)},ee=function(M,U){let I=M[U],H=U+1;if(B){for(;H<M.length&&M[H].offset===I.offset&&M[H].cull===I.cull;)H++;if(H>U+1){R(I);for(let O=U;O<H;O++){let V=M[O];D[O-U]=V.length,C[O-U]=4*V.start,N[O-U]=V.count}return B.multiDrawElementsInstancedWEBGL(t.TRIANGLES,D,0,t.UNSIGNED_INT,C,0,N,0,H-U),H}}return x(I),H},ue=function(){t.finish();let M=t.getError();if(M!==t.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${M}.`)},ce=function(M,U){let I=At(M,e.width/e.height),H=Lt(s.draws,I),O=H.mirror.length>0;t.disable(t.CULL_FACE);let V=!1;for(let[W,y]of K.entries())t.activeTexture(t.TEXTURE0+W),t.bindTexture(a&&q[W]==="reflection"?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,y);t.activeTexture(t.TEXTURE0+q.length),t.bindTexture(t.TEXTURE_2D,se),t.bindVertexArray(E),t.bindBuffer(t.ARRAY_BUFFER,z),P=-1;let oe=0;for(let W of _e){W.pass==="mirror"&&O&&(t.bindFramebuffer(t.FRAMEBUFFER,be),t.viewport(0,0,ge.width,ge.height),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT)),W.pass===Te[0]&&(t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT));let y=H[W.pass];if(y.length){t.useProgram(W.program),W.hasMirror&&t.uniform1i(W.hasMirror,Number(O)),t.uniform3fv(W.eye,I.eye),t.uniformMatrix4fv(W.clip,!1,I.clip),t.uniform3fv(W.forward,I.forward),t.uniform3fv(W.up,I.up),t.uniform3fv(W.right,I.right),t.uniform1f(W.time,U);for(let F=0;F<y.length;){let te=y[F].cull==="back";V!==te&&(te?t.enable(t.CULL_FACE):t.disable(t.CULL_FACE),V=te),F=ee(y,F),oe++}}}return p.mark(),oe};var b=S,d=R,h=x,g=ee,w=ue,A=ce;let E=m(t.createVertexArray(),M=>t.deleteVertexArray(M));t.bindVertexArray(E),c(t.ELEMENT_ARRAY_BUFFER,o.indices),S(0,o.xyz,3,t.FLOAT,!1),S(1,o.normals,4,t.BYTE,!1),S(2,o.paint,4,t.UNSIGNED_BYTE,!0),S(3,o.uv,2,t.UNSIGNED_SHORT,!0);let z=c(t.ARRAY_BUFFER,o.instances),v=a?4:2,T=v*16,P=-1;for(let M=4;M<4+v;M++)t.enableVertexAttribArray(M),t.vertexAttribDivisor(M,1);t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1);let _=ht(t),B=t.getExtension("WEBGL_multi_draw"),D=new Int32Array(s.draws.length),C=new Int32Array(s.draws.length),N=new Int32Array(s.draws.length),j=_?null:t.getExtension("EXT_texture_filter_anisotropic"),K=q.map((M,U)=>{let I=or[M],H=!pe(M),O=H?n.get(M):void 0,V=O?.texture??t.createTexture();if(!V)throw new Error("Не хватило памяти для материалов квартала.");let oe=O??{texture:V,users:0};if(H&&!O&&n.set(M,oe),oe.users++,u.push(()=>{--oe.users===0&&(H&&n.delete(M),t.deleteTexture(V))}),O||a&&(M==="reflection"||M==="walls"))return V;let W=i[M];if(!W)throw new Error("Пропущен материал квартала.");let y=t.TEXTURE_2D;return t.activeTexture(t.TEXTURE0+U),t.bindTexture(y,V),t.texImage2D(y,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,W),t.texParameteri(y,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(y,t.TEXTURE_MIN_FILTER,I.mips?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(y,t.TEXTURE_WRAP_S,I.repeat||M==="clouds"||M==="reflection"?t.REPEAT:t.CLAMP_TO_EDGE),t.texParameteri(y,t.TEXTURE_WRAP_T,I.repeat?t.REPEAT:t.CLAMP_TO_EDGE),I.mips&&t.generateMipmap(y),j&&(M==="soil"||M==="grass")&&t.texParameterf(y,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,t.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),V}),be=m(t.createFramebuffer(),M=>t.deleteFramebuffer(M)),se=m(t.createTexture(),M=>t.deleteTexture(M)),Y=m(t.createRenderbuffer(),M=>t.deleteRenderbuffer(M));t.bindFramebuffer(t.FRAMEBUFFER,be),t.activeTexture(t.TEXTURE0+q.length),t.bindTexture(t.TEXTURE_2D,se),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,ge.width,ge.height);for(let M of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,M,t.CLAMP_TO_EDGE);for(let M of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,M,t.LINEAR);if(t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,se,0),t.bindRenderbuffer(t.RENDERBUFFER,Y),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,ge.width,ge.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,Y),t.bindRenderbuffer(t.RENDERBUFFER,null),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");t.bindFramebuffer(t.FRAMEBUFFER,null);let _e=["mirror",...Te].map(M=>{let U=m(Ke(t,M,sr(M,_,a,l)),H=>t.deleteProgram(H)),I=H=>t.getUniformLocation(U,H);return t.useProgram(U),q.forEach((H,O)=>{t.uniform1i(I(`${H}Tex`),O)}),t.uniform1i(I("mirrorTex"),q.length),t.uniform3fv(I("sun"),s.sun),t.uniform4fv(I("lightRect"),s.lightRect),t.uniform4fv(I("covering"),fr(s.cover)),{pass:M,program:U,hasMirror:I("hasMirror"),clip:I("clip"),eye:I("eye"),forward:I("forwardAxis"),up:I("upAxis"),right:I("rightAxis"),time:I("time")}});return t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.disable(t.CULL_FACE),t.cullFace(t.BACK),t.frontFace(t.CCW),t.disable(t.BLEND),t.clearColor(0,0,0,0),a&&lr(t,s,K,fr(s.cover),l,x),{render:ce,dispose:f,finish:ue,available:p.available}}catch(E){throw f(),E}}function gt(e){e.draw.dispose(),e.cover.close()}function pr(e,r){let n=new Map,t=new Ve,o=ht(Se(e));async function i(s,a,l,u){let p=await Jt(r,s,a,l,f=>n.has(f),t);try{a.throwIfAborted();let{world:f,message:m}=u(p.scene);l(87);let c=mr(e,p,n);return{visit:{world:f,draw:c,scene:p.scene,cover:jt(p.images),slow:o},message:m}}catch(f){for(let m of Object.values(p.images))m.close();throw f}}return{initial(s,a,l){return i(s?.year??xe,a,l,u=>{let p=ot(u,$e(e.clientWidth/e.clientHeight));if(p.kind==="blocked")throw new Error("На участке нет безопасной опоры.");let f=p.world;return s&&It(s,f)?{world:new ke(u,s),message:""}:{world:f,message:s?"Сохранённая позиция недоступна. Вы у начала маршрута.":""}})},change(s,a,l,u){return i(s,l,u,p=>{let f=ot(p,a);if(f.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:f.world,message:f.kind==="moved"?Zt(f.reason,f.world):""}})}}}var hr=45e3,gr="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function ne(e,r){e.textContent!==r&&(e.textContent=r),e.hidden=r.length===0}function Xr(e,r,n){let t=e.clientWidth||1,o=e.clientHeight||1,i=matchMedia("(pointer:coarse)").matches,s=r?n?512*288:i?1280*720:1920*1080:n||i?1920*1080:2880*1620,a=Math.min(4096/Math.max(t,o),Math.sqrt(s/(t*o)),Math.max(1,devicePixelRatio)*(r?1:1.55)),l=Math.max(1,Math.round(t*a)),u=Math.max(1,Math.round(o*a));e.width!==l&&(e.width=l),e.height!==u&&(e.height=u)}function br(){let e=k("#view"),r=k("#details"),n=k("#progress"),t=k("#begin"),o=k("#screen"),i=k("#hint"),s=k("#notice"),a=k("#needle"),l=k("#menu"),u=k("#top"),p=k("#commands"),f=k("#walk"),m=k("#retry"),c=k("#feedback"),b=k("#again"),d=null,h,g,w=!1,A=!0,E=!1,S=0,z=0,v="loading",T=0,P=0,R=0,x=-1e4,_=0,B=!1,D=!1,C=null,N=!1;function ee(){return v==="walking"&&!r.open&&!Y.dialog.open&&d?d.current.world:null}function j(){!d||!h||(h.save(d.current.world)||ne(k("#storage"),gr),E=!1,S=performance.now())}function K(y,F){clearTimeout(z),g=F,b.hidden=!F,c.hidden=!y,k("#message").textContent=y,y&&!F&&(z=window.setTimeout(()=>K(""),7600))}function be(){ue.clear(),cancelAnimationFrame(T),T=0,ne(i,""),ne(s,""),v==="walking"&&j(),K("")}function se(){if(d){if(v!=="walking"){Y.menu.focus({preventScroll:!0});return}e.focus({preventScroll:!0}),P=performance.now(),x=-1e4,D=B,B=!1,ne(s,d.current.world.notice),T=requestAnimationFrame(I)}}let Y=er({available:()=>!!d&&!r.open,freeze:be,select(y){d&&d.pending!==y&&(Y.progress(y),d.select(y))},cancel:()=>d?.cancel(),resume:se});function _e(y){ne(i,y),_=performance.now()+4900}let ue=Bt(e,k("#joystick"),{active:ee,pause:O,map:()=>V(!0),hint:_e});function ce(y){let F=y==="walking";v=y,document.body.dataset.mode=y,l.hidden=u.hidden=p.hidden=F,f.hidden=!F,k("#actions").hidden=y!=="ready"&&y!=="paused",k("#failure").hidden=y!=="error",k("#loading").hidden=y!=="loading",k("#begin span").textContent=y==="paused"||w?"Продолжить":"Начать прогулку",Y.menu.disabled=y==="loading"||y==="error",k("#about").hidden=y==="loading"||y==="error",e.tabIndex=F?0:-1,F||(ue.clear(),ne(s,""),ne(i,""),cancelAnimationFrame(T),T=0)}function M(y,F){Xr(e,F,y.slow);let $=y.world.pose;y.draw.render($,R),a.style.transform=`rotate(${-$.yaw}rad)`,v==="walking"&&ne(s,y.world.notice)}function U(y){C?.abort(),C=null,d?.dispose(),d=null,Y.close(),K(""),r.open&&r.close(),ce("error");let F=y instanceof Error?y.message:"";k("#reason").textContent=/[А-Яа-яЁё]/.test(F)?F:"Не удалось открыть данные квартала. Проверьте комплект прогулки.",m.focus({preventScroll:!0})}function I(y){T=0;let F=d?.current;if(!(!F||!ee()))try{let $=Math.max(0,(y-P)/1e3);P=y;let te=ue.advance(F.world,$);te&&(!c.hidden&&!g&&K(""),x=y,E=!0),E&&(y-x>400||y-S>=2e3)&&j();let de=y-x<(F.slow?620:190),fe=!F.slow&&F.world.pose.x>780;_<y&&!i.hidden&&ne(i,""),D||=te||de!==B||fe,D&&F.draw.available()&&(R+=Math.min(.1,$),M(F,de||fe),B=de,D=!1),T=requestAnimationFrame(I)}catch($){U($)}}function H(){if(!d||v!=="ready"&&v!=="paused"||r.open||Y.dialog.open)return;let y=v==="ready";ue.clear(),A=!1,j(),ce("walking"),se(),y&&_e(matchMedia("(pointer:coarse)").matches?"Слева ходьба, справа обзор":"Щёлкните по сцене для обзора мышью")}function O(){Y.cancel();let y=d?.current;if(!(v!=="walking"||!y)){j(),ce("paused"),t.focus({preventScroll:!0});try{M(y,!1)}catch(F){U(F)}}}function V(y){if(!d||r.open||Y.dialog.open)return;O();let F=d?.current;F&&(k("#history").hidden=y,k("#district").hidden=!y,k("#dialogTitle").textContent=y?"Карта квартала":"О реконструкции",y&&tr(k("#plan"),F.scene,F.cover,F.world.pose),r.showModal(),r.scrollTop=0)}async function oe(){if(C||d)return;if(N){k("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}let y=new AbortController;C=y,ce("loading"),n.value=0;let F=window.setTimeout(()=>y.abort(),hr),$=null;try{let te=Se(e),de=await Kt(y.signal);y.signal.throwIfAborted(),Y.configure(de),h=new Ye(de);let fe=h.read();ne(k("#storage"),fe.kind==="unavailable"?gr:"");let bt=fe.kind==="candidate"?fe.data:void 0,yt=pr(e,de);n.value=7;let Je=await yt.initial(bt,y.signal,Q=>{C===y&&(n.value=Q)});$=Je.visit,y.signal.throwIfAborted(),w=!!bt&&!Je.message,A=!w,M($,!1),$.draw.finish(),n.value=96,await document.fonts.ready;do await ut(y.signal),y.signal.throwIfAborted();while(!$.draw.available());if(te.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");d=new Ge($,{prepare(Q,ye,me){let Pe=AbortSignal.any([me,AbortSignal.timeout(hr)]);return yt.change(Q,ye,Pe,yr=>{Pe.aborted||Y.progress(Q,yr)})},nextFrame:ut,paint(Q){M(Q,!1),Q.draw.finish()},release:gt,commit(Q,ye){A=!1,B=!1,Y.update(Q.world.year),j(),Y.close(),K(ye)},failed(Q,ye){Y.close();let me=ye instanceof Error?ye.message:"",Pe=me.startsWith("Прогулка обновилась")||me.startsWith("На участке нет")?me:me.includes("Повреждены данные")?"Файл не прошёл проверку.":me.includes("Связь")?"Проверьте подключение.":"Прежняя эпоха остаётся доступной.";K(`Не удалось открыть ${Q} год. ${Pe}`,Q)}}),Y.update($.world.year),$=null,fe.kind==="invalid"?K("Сохранение повреждено или устарело. Вы у начала маршрута."):K(Je.message),n.value=100,ce("ready")}catch(te){$&&gt($),C===y&&U(y.signal.aborted?new Error("Время загрузки вышло. Проверьте локальный сервер."):te)}finally{clearTimeout(F),C===y&&(C=null)}}t.addEventListener("click",H),m.addEventListener("click",oe),k("#pause").addEventListener("click",O),k("#map").addEventListener("click",()=>V(!0)),k("#quickMap").addEventListener("click",()=>V(!0)),k("#about").addEventListener("click",()=>V(!1)),k("#close").addEventListener("click",()=>r.close()),ft(r,()=>r.close()),k("#dismiss").addEventListener("click",()=>K("")),b.addEventListener("click",()=>{g&&Y.select(g)}),o.hidden=!document.fullscreenEnabled,o.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{o.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let y=!!document.fullscreenElement,F=y?"Выйти из полноэкранного режима":"На весь экран";o.title=F,o.setAttribute("aria-label",F),k("#screen use").setAttribute("href",y?"#shrink":"#expand")}),e.addEventListener("webglcontextlost",y=>{y.preventDefault(),N=!0,U(new Error("Браузер потерял графический контекст. Дождитесь восстановления и повторите запуск."))}),e.addEventListener("webglcontextrestored",()=>{N=!1,k("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let W=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(W),W=requestAnimationFrame(()=>{let y=d?.current;if(y)try{if(v==="ready"&&A&&!Y.dialog.open){let F=$e(e.clientWidth/e.clientHeight),$=y.world.pose;y.world.look(F.yaw-$.yaw,F.pitch-$.pitch)}M(y,B&&v==="walking")}catch(F){U(F)}})}),oe(),()=>d?.current.world}br();
