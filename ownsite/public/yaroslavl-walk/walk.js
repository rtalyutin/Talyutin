var ee=[1911,1962,2026],ve=ee[0];function me(e){return ee.some(r=>r===e)}function Ee(e,r){return typeof e=="number"&&Object.hasOwn(r.calendar,e)}var Re=["masonry","land","grove","meadow","water","sky"],j=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Lt=["cover","reflection","landlight","walls"],ye=e=>Lt.some(r=>r===e),Sr=[...j.filter(e=>!ye(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Fr=["mesh.bin.gz","scene.json",...Lt.map(e=>`${e}.webp`)],Pr=["placements.json.gz","survey.json"];function Le(e,r){return e===ve?r:`${e}-${r}`}function it(e,r){return ye(r)?Le(e,`${r}.webp`):`${r}.webp`}var Rt=[...Sr,...ee.flatMap(e=>Fr.map(r=>Le(e,r)))],_r=[...Rt,...ee.flatMap(e=>Pr.map(r=>Le(e,r)))];function at(e,r){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&r==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var st="cal-leaves.bin.gz";function ct(e){return[e.plan,e.ground,st,...e.maps,...e.layers]}function kt(e){return e===null||H(e)&&G(e.id)&&fe(e.x)&&fe(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function zr(e,r){return H(e)&&G(e.terrain,1010,r)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(n=>typeof n=="string"&&/^cal-paint-\d{4}\.webp$/.test(n))&&fe(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(n=>typeof n=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(n))&&new Set(e.layers).size===e.layers.length&&G(e.objects,1,1e4)&&de(e.selection)&&kt(e.landmark)&&kt(e.belfry)&&typeof e.chambers=="boolean"}function T(e,r){if(!e)throw new Error(`Повреждены данные участка (${r}).`)}function H(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function G(e,r=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=r&&e<=n}function fe(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function X(e,r){return Array.isArray(e)&&e.length===r&&e.every(fe)}function de(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function St(e){return X(e,4)&&e[0]<e[2]&&e[1]<e[3]}function Ft(e,r="local"){let n=H(e)&&at(e.world,e.catalogue);T(H(e)&&e.format===3&&de(e.baked)&&de(e.chronology)&&de(e.release)&&de(e.world)&&de(e.catalogue)&&X(e.years,n?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((u,c,p)=>Number.isInteger(u)&&(!c||u>p[c-1]))&&H(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&H(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&St(e.zone.bounds)&&H(e.editions)&&Object.keys(e.editions).length===ee.length&&H(e.files),"манифест");let t=new Set(r==="web"?Rt:_r),i=e.sites;if(e.gardens!==void 0){T(!n&&H(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[u,c,p,d]=e.zone.bounds;for(let[f,l]of Object.entries(e.gardens))T(/^green-[a-z0-9-]{1,48}$/.test(f)&&H(l)&&typeof l.name=="string"&&l.name.trim()!==""&&l.name.length<=180&&G(l.start,1010,2026)&&G(l.end,l.start+1,2027)&&X(l.view,4)&&l.view[0]>=u&&l.view[0]<=p&&l.view[1]>=c&&l.view[1]<=d&&Math.abs(l.view[2])<=180&&Math.abs(l.view[3])<=60,"точка осмотра сада")}let o=new Set,a=new Set;if(n)T(i===void 0,"предыдущий каталог");else{T(H(i)&&Object.keys(i).length===9,"памятники Стрелки");for(let[u,c]of Object.entries(i))T(/^[a-z0-9-]{1,60}$/.test(u)&&H(c)&&G(c.id)&&!o.has(c.id)&&typeof c.name=="string"&&c.name.trim().length>0&&c.name.length<=240,"запись каталога"),o.add(c.id)}for(let u of e.years){let c=e.calendar[u];if(T(zr(c,u),`календарь ${u}`),n)T(c.strelka===void 0,"предыдущий календарь");else{let p=c.strelka;T(Array.isArray(p)&&p.length<=o.size&&new Set(p).size===p.length&&p.every(d=>typeof d=="string"&&H(i)&&Object.hasOwn(i,d)&&c.layers.includes(`cal-model-${d}.bin.gz`)),`маршрут ${u}`);for(let d of p)a.add(d)}for(let p of ct(c))t.add(p)}T(a.size===o.size,"пропуски в маршруте");let s=new Set;for(let u of ee){let c=e.editions[u],p=e.calendar[u];T(H(c)&&c.scene===Le(u,"scene.json")&&c.geometry===Le(u,"mesh.bin.gz")&&H(p)&&c.terrain===p.terrain&&de(c.light)&&!s.has(c.light),`эпоха ${u}`),s.add(c.light)}for(let u of t){let c=e.files[u];T(H(c)&&de(c.sha256)&&G(c.bytes,1,16777216),u)}return T(Object.keys(e.files).length===t.size,"набор файлов"),e}function lt(e,r){return H(e)&&fe(e.x)&&fe(e.z)&&fe(e.pitch)&&e.pitch>0&&G(e.width,2,2048)&&G(e.depth,2,2048)&&e.x<=r[0]&&e.z<=r[1]&&e.x+(e.width-1)*e.pitch>r[2]&&e.z+(e.depth-1)*e.pitch>r[3]&&X(e.samples,e.width*e.depth)}function ut(e){if(!H(e)||!G(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&X(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let t of e.opaque)if(!X(t,6)||t[4]>=t[5]||Math.hypot(t[0]-t[2],t[1]-t[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let r=0,n=e.points;for(let t=0;t<n.length;t++){let i=n[t],o=n[(t+1)%n.length];if(!X(i,2)||!X(o,2)||i[0]===o[0]&&i[1]===o[1])return!1;r+=i[0]*o[1]-o[0]*i[1]}return r>1e-5}function Ue(e){if(!H(e)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!Re.some(n=>e.pass===n)||!G(e.start,0)||!G(e.length)||e.start%3!==0||e.length%3!==0||!G(e.offset,0)||!G(e.count)||!X(e.box,6))return!1;let r=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||r[1]<=0)?!1:r[0]<=r[3]&&r[1]<=r[4]&&r[2]<=r[5]}function Oe(e,r=ve){T(H(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===r&&(!("selection"in e)||de(e.selection))&&(!("probe"in e)||X(e.probe,3))&&St(e.bounds)&&G(e.byteLength,16,64*1024*1024),"версия и границы"),T(lt(e.heights,e.bounds),"рельеф"),T(X(e.cover,5)&&e.cover[2]>0&&G(e.cover[3],2,4096)&&G(e.cover[4],2,4096)&&X(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&X(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),T(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(ut),"препятствия"),T(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(Ue),"пакеты геометрии");let n=e.draws;return T(Re.every(t=>n.some(i=>i.pass===t)),"слои квартала"),e}function He(e,r){T(e.byteLength===r.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);T(n.getUint32(0,!1)===1498886193,"YW01");let t=n.getUint32(4,!0),i=n.getUint32(8,!0),o=n.getUint32(12,!0);T(t>0&&i>0&&i%3===0&&o>0&&16+t*24+i*4+o*32===e.byteLength,"раскладка буферов");let a=new Float32Array(e,16,t*3),s=new Int8Array(e,16+t*12,t*4),u=new Uint8Array(e,16+t*16,t*4),c=new Uint16Array(e,16+t*20,t*2),p=new Uint32Array(e,16+t*24,i),d=new Float32Array(e,16+t*24+i*4,o*8);for(let f=0;f<a.length;f++)T(fe(a[f]),"координаты");for(let f=3;f<s.length;f+=4)T(s[f]>=0&&s[f]<=17,"материал");for(let f=0;f<p.length;f++)T(p[f]<t,"индексы");for(let f=0;f<d.length;f++)T(fe(d[f])&&(f%8<4||d[f]>0),"экземпляры");for(let f of r.draws)T(f.start+f.length<=i&&f.offset+f.count<=o,"диапазоны");return{xyz:a,normals:s,paint:u,uv:c,indices:p,instances:d}}var oe=Math.PI/180,$e=.115,We=1500,Ye=Math.tan(60*oe/2);function _t(e,r){let{x:n,y:t,z:i,yaw:o,pitch:a}=e,s=Math.cos(o),u=Math.sin(o),c=Math.cos(a),p=Math.sin(a),d=[u*c,p,-s*c],f=[s,0,u],l=[-u*p,c,s*p],b=new Float32Array(16);for(let m=0;m<3;m++)b[m*4]=f[m]/(Ye*r),b[m*4+1]=l[m]/Ye,b[m*4+2]=d[m]*(We+$e)/(We-$e),b[m*4+3]=d[m],f[m]*=Ye*r,l[m]*=Ye;return b[14]=-2*$e*We/(We-$e),{eye:[n,t,i],right:f,up:l,forward:d,clip:b}}function Pt(e,r){let n=r.clip,t=r.eye;for(let i=0;i<3;i++)for(let o=-1;o<=1;o+=2){let a=n[3]+o*n[i],s=n[7]+o*n[4+i],u=n[11]+o*n[8+i];if((e[a>0?3:0]-t[0])*a+(e[s>0?4:1]-t[1])*s+(e[u>0?5:2]-t[2])*u+o*n[12+i]<-.05)return!1}return!0}function Se(e,r){let n=Math.max(e[0]-r[0],0,r[0]-e[3]),t=Math.max(e[2]-r[2],0,r[2]-e[5]);return n*n+t*t}function Dr(e,r,[n,t,i,o,a,s]){let u=i-n,c=o-t,p=u*u+c*c,d=(r[2]-t)*u-(r[0]-n)*c;if(d*d<.4**2*p)return!1;for(let f=0;f<4;f++){let l=e[f&1?3:0],b=e[f&2?5:2],m=(b-t)*u-(l-n)*c;if(d*m>=0)return!1;let h=d/(d-m),g=(r[0]+h*(l-r[0])-n)*u+(r[2]+h*(b-r[2])-t)*c;if(g<=0||g>=p||r[1]+h*(e[1]-r[1])<=a||r[1]+h*(e[4]-r[1])>=s)return!1}return!0}var xe={width:768,height:432};function zt(e,r,n=[]){let t={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let i of e){let[o,a,s,u,c,p]=i.box;i.pass==="masonry"&&a<0&&c>0&&Pt([o,-c,s,u,0,p],r)&&t.mirror.push(i),!(i.pass==="meadow"&&Se(i.box,r.eye)>54**2)&&(i.pass==="sky"||Pt(i.box,r)&&!n.some(d=>Dr(i.box,r.eye,d)))&&t[i.pass].push(i)}t.water.length||(t.mirror.length=0);for(let i of Object.values(t))i.sort((o,a)=>Se(o.box,r.eye)-Se(a.box,r.eye));return t}var Dt=Array.from({length:12},(e,r)=>{let n=.32/Math.cos(Math.PI/12);return[n*Math.cos(r*Math.PI/6),n*Math.sin(r*Math.PI/6)]}),Ir=.0075;function ce(e,r,n){let t=(r-e.x)/e.pitch,i=(n-e.z)/e.pitch,o=Math.floor(t),a=Math.floor(i);if(!Number.isFinite(t)||!Number.isFinite(i)||o<0||a<0||o+1>=e.width||a+1>=e.depth)return null;let s=t-o,u=i-a,c=a*e.width+o,p=e.samples,d=(1-Math.max(s,u))*p[c]+Math.min(s,u)*p[c+e.width+1]+Math.abs(s-u)*p[c+(s>u?1:e.width)];return Number.isFinite(d)?d:null}function Cr(e,r,n){let t=!1,i=Number.POSITIVE_INFINITY,o=0,a=0,s=e.at(-1);for(let u of e){let c=u[0]-s[0],p=u[1]-s[1];s[1]>n!=u[1]>n&&r<s[0]+c*(n-s[1])/p&&(t=!t);let d=Math.max(0,Math.min(1,((r-s[0])*c+(n-s[1])*p)/(c*c+p*p))),f=r-(s[0]+d*c),l=n-(s[1]+d*p),b=f*f+l*l;b<i&&(i=b,o=f,a=l),s=u}return{inside:t,distance:Math.sqrt(i),dx:o,dz:a,needed:.32}}function dt(e,r,n){if("points"in e)return Cr(e.points,r,n);let[t,i,o]=e.circle,a=r-t,s=n-i,u=Math.hypot(a,s);return{inside:u<o,distance:u,dx:a,dz:s,needed:.32+o}}function Br(e){if("circle"in e){let[t,i,o]=e.circle;return[t-o,i-o,t+o,i+o]}let r=e.points.map(t=>t[0]),n=e.points.map(t=>t[1]);return[Math.min(...r),Math.min(...n),Math.max(...r),Math.max(...n)]}function It(e,r){return`${e},${r}`}function Ve(e,r,n){return Math.max(r,Math.min(e,n))}var Fe=class{grid;area;#e=new Map;constructor(r,n,t){this.grid=r,this.area=n;for(let i of t){let[o,a,s,u]=Br(i);for(let c=Math.floor((o-.32)/8);c<=Math.floor((s+.32)/8);c++)for(let p=Math.floor((a-.32)/8);p<=Math.floor((u+.32)/8);p++){let d=It(c,p),f=this.#e.get(d)??[];f.push(i),this.#e.set(d,f)}}}#t(r,n){return this.#e.get(It(Math.floor(r/8),Math.floor(n/8)))??[]}distanceToEdge(r,n){let[t,i,o,a]=this.area;return Math.min(r-t,n-i,o-r,a-n)-.32}support(r,n){if(this.distanceToEdge(r,n)<-1e-8)return"edge";let t=ce(this.grid,r,n);if(t===null)return"unknown";if(t<=.045)return"water";for(let[i,o]of Dt){let a=ce(this.grid,r+i,n+o);if(a===null)return"unknown";if(a<=.045)return"water";if(Math.abs(a-t)>.347)return"slope"}return{x:r,z:n,level:t}}#r(r,n){let t=this.support(r,n);if(typeof t=="string")return t;for(let i of this.#t(r,n)){let o=dt(i,r,n);if(o.inside||o.distance<o.needed-1e-7)return"wall"}return t}safe(r,n){let t=this.#r(r,n);return typeof t=="string"?null:t}#n(){let{samples:r,width:n,pitch:t}=this.grid,i=0,o=0,a=-1/0;for(let s=0;s<r.length;s++){let u=r[s];if(!Number.isFinite(u))return null;a=Math.max(a,u),s%n>0&&(i=Math.max(i,Math.abs(u-r[s-1]))),s>=n&&(o=Math.max(o,Math.abs(u-r[s-n])))}return a>.045?Math.hypot(i,o)/t:null}#o(r,n,t,i){for(let s of this.#t(r,n)){let u=dt(s,r,n);if((u.inside&&"points"in s?-u.distance:u.distance)+t<u.needed-1e-7)return!0}let o=t*i,a=ce(this.grid,r,n);if(a===null)return!1;if(a+o<=.045)return!0;for(let[s,u]of Dt){let c=ce(this.grid,r+s,n+u);if(c!==null&&(c+o<=.045||Math.abs(c-a)>.347+2*o))return!0}return!1}landing(r,n){if(!Number.isFinite(r)||!Number.isFinite(n))return{kind:"blocked"};let t=this.#r(r,n);if(typeof t!="string")return{kind:"kept",foot:t};let i=this.#n(),[o,a,s,u]=this.area;if(i===null||s-o<2*.32||u-a<2*.32)return{kind:"blocked"};let c=null,p=1/0,d=(l,b)=>{let m=(l-r)**2+(b-n)**2;if(m>p+1e-10)return!1;let h=this.safe(l,b);return h?((!c||m<p-1e-10||Math.abs(m-p)<=1e-10&&(l<c.x||l===c.x&&b<c.z))&&(c=h,p=m),!0):!1},f=(l,b,m,h)=>{let g=Ve(r,l,m),x=Ve(n,b,h);if((g-r)**2+(x-n)**2>p+1e-10||d(g,x))return;let E=(l+m)*.5,M=(b+h)*.5,P=Math.hypot(m-l,h-b);if(!this.#o(E,M,P*.5,i)){if(d(E,M),P<=Ir){d(l,b),d(m,b),d(l,h),d(m,h),d(E,x),d(g,M);return}m-l>=h-b?(r<=E&&f(l,b,E,h),f(E,b,m,h),r>E&&f(l,b,E,h)):(n<=M&&f(l,b,m,M),f(l,M,m,h),n>M&&f(l,b,m,M))}};return f(o+.32,a+.32,s-.32,u-.32),c?{kind:"moved",foot:c,reason:t}:{kind:"blocked"}}#i(r,n,t){let[i,o,a,s]=this.area,u=Ve(r.x+n,i+.32,a-.32),c=Ve(r.z+t,o+.32,s-.32),p=u!==r.x+n||c!==r.z+t?"edge":null,d;for(let l=0;l<4;l++){let b=!1;for(let m of this.#t(u,c)){let h=dt(m,u,c);if(h.distance>=h.needed&&!h.inside)continue;if(d=m.id,p="wall",h.inside||h.distance<1e-9)return{...r,limit:p,object:d};let g=(h.needed-h.distance+1e-6)/h.distance;u+=h.dx*g,c+=h.dz*g,b=!0;break}if(!b)break}let f=this.#r(u,c);return typeof f=="string"?{x:r.x,z:r.z,level:r.level,limit:p??f,object:d}:Math.abs(f.level-r.level)>.0625*1.04||Math.hypot(u-r.x,c-r.z)>Math.hypot(n,t)+1e-4?{x:r.x,z:r.z,level:r.level,limit:"slope"}:{...f,limit:p,object:d}}move(r,n,t){let i=Math.hypot(n,t);if(!Number.isFinite(i)||i>2)throw new RangeError("Недопустимый шаг");let o=Math.max(1,Math.ceil(i/.0625)),a={x:r.x,z:r.z,level:r.level,limit:null};for(let s=0;s<o;s++)a=this.#i(a,n/o,t/o);return a}};var qe={x:775,z:379,yaw:-52*oe,pitch:8.5*oe};function Ge(e){let r=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...qe,yaw:qe.yaw+r*18*oe,pitch:qe.pitch-r*4*oe}}var Ur=2.16,Or=.24,ze=.0021,Pe=83*oe;function Xe(e,r,n,t,i){return Number(e.has(r)||t!==void 0&&e.has(t))-Number(e.has(n)||i!==void 0&&e.has(i))}function Bt(e){return{straight:Xe(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:Xe(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:Xe(e,"KeyL","KeyJ"),tilt:Xe(e,"KeyI","KeyK")}}function Ct(e){return Math.max(-Pe,Math.min(Pe,e))}var _e=class{year;ground;#e;#t;#r;#n=null;#o;constructor(r,n=qe){this.ground=new Fe(r.heights,r.bounds,r.barriers);let t=this.ground.safe(n.x,n.z);if(!t||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=r.year,this.#e=t,this.#t=n.yaw,this.#r=Ct(n.pitch)}get pose(){let{x:r,z:n,level:t}=this.#e;return{x:r,z:n,y:t+1.7,yaw:this.#t,pitch:this.#r}}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:r,z:n}=this.#e;return this.ground.distanceToEdge(r,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(r,n){if(!Number.isFinite(r)||!Number.isFinite(n))return;let t=this.#t+r;this.#t=Math.atan2(Math.sin(t),Math.cos(t)),this.#r=Ct(this.#r+n)}step(r,n){if(!Number.isFinite(n)||n<=0)return;let{side:t,straight:i,turn:o,tilt:a}=r,s=Math.min(n,Or);if((o||a)&&this.look(o*s*1.52,a*s*1.28),!t&&!i)return;let u=s*Ur/Math.max(1,Math.hypot(t,i)),c=Math.sin(this.#t),p=Math.cos(this.#t),d=this.ground.move(this.#e,(c*i+p*t)*u,(-p*i+c*t)*u);this.#e=d,this.#n=d.limit,this.#o=d.object}};function Nt(e,r){let t=new Fe(e.heights,e.bounds,e.barriers).landing(r.x,r.z);if(t.kind==="blocked")return t;let{x:i,z:o}=t.foot,a=new _e(e,{x:i,z:o,yaw:r.yaw,pitch:r.pitch});return{...t,world:a}}var Ut="yaroslavl-walk:strelka";function Ot(e,r){return`terrain/${e.calendar[r].terrain}`}function Ht(e,r){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,t=at(n.world,n.catalogue)&&!!r.sites,i=!!r.gardens&&n.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&n.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",[o,a,s,u]=t?[628,205,944,382]:r.zone.bounds,c=(p,d,f)=>typeof p=="number"&&Number.isFinite(p)&&p>=d&&p<=f;return Object.keys(n).length===13&&n.version===1&&(t||i||n.world===r.world&&n.catalogue===r.catalogue)&&n.zone===r.zone.name&&n.coordinates===1&&n.axes===r.zone.axes&&Ee(n.year,r)&&(!t||![1902,1919,2014].includes(n.year))&&n.support===Ot(r,n.year)&&c(n.x,o,s)&&c(n.z,a,u)&&c(n.level,-100,1e3)&&c(n.yaw,-Math.PI,Math.PI)&&c(n.pitch,-Pe,Pe)}function Hr(e,r){let{x:n,z:t,yaw:i,pitch:o}=e.pose,a=e.ground.safe(n,t);if(!a)throw new Error("Позиция не подтверждена.");let s={version:1,world:r.world,catalogue:r.catalogue,zone:r.zone.name,coordinates:1,axes:r.zone.axes,year:e.year,x:n,z:t,support:Ot(r,e.year),level:a.level,yaw:i,pitch:o};if(!Ht(s,r))throw new Error("Недопустимая позиция.");return s}function $t(e,r){if(r.year!==e.year)return!1;let n=r.ground.safe(e.x,e.z);return n!==null&&Math.abs(n.level-e.level)<1e-5}var je=class{#e;#t;#r;#n=!1;constructor(r,n=()=>window.localStorage){this.#e=n,this.#t=r}read(){if(this.#n)return{kind:"unavailable"};let r;try{r=this.#e().getItem(Ut)}catch{return this.#n=!0,{kind:"unavailable"}}if(r===null)return{kind:"empty"};if(!r||r.length>2048)return{kind:"invalid"};try{let n=JSON.parse(r);return Ht(n,this.#t)?(this.#r=r,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(r){if(this.#n)return!1;let n=JSON.stringify(Hr(r,this.#t));if(n===this.#r)return!0;try{return this.#e().setItem(Ut,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};function $r(e,r,n){let t=Math.hypot(e,r),i=Math.min(t,n),o=Math.max(0,(i/n-.13)/(1-.13)),a=t>0?1/t:0;return{x:i*e*a,y:i*r*a,side:o*e*a,straight:-o*r*a}}var ft={x:0,y:0,side:0,straight:0},mt=class{#e;#t;#r=1;#n=ft;get ids(){return[this.#t,this.#e].flatMap(r=>r?[r.id]:[])}get steering(){return this.#n}get stick(){return this.#e}begin(r,n,t){if(this.ids.includes(r.id))return!1;if(r.x<n*.5){if(this.#e||t.radius<=0)return!1;let i=Math.hypot(r.x-t.x,r.y-t.y)<=t.radius*1.64;this.#e=i?{id:r.id,x:t.x,y:t.y}:r,this.#r=t.radius,this.move(r)}else{if(this.#t)return!1;this.#t=r}return!0}move(r){if(this.#e?.id===r.id&&(this.#n=$r(r.x-this.#e.x,r.y-this.#e.y,this.#r)),this.#t?.id!==r.id)return;let n=r.x-this.#t.x,t=r.y-this.#t.y;if(!(Math.hypot(n,t)<.45))return this.#t=r,{dx:n,dy:t}}end(r){this.#e?.id===r&&(this.#n=ft,this.#e=void 0),this.#t?.id===r&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#n=ft}};function Wt(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function Yt(e,r,n){let t=new mt,i=r.querySelector(".thumb");if(!i)throw new Error("Не найден джойстик.");let o=()=>{let{x:p,y:d}=t.steering;i.style.transform=`translate(${p}px, ${d}px)`,r.toggleAttribute("data-held",!!t.stick),t.stick||r.style.removeProperty("transform")};function a(p){document.body.dataset.touch="true";let d=r.getBoundingClientRect(),f=d.x+d.width/2,l=d.y+d.height/2;if(t.begin(Wt(p),e.clientWidth,{x:f,y:l,radius:d.width*.31})){if(t.stick?.id===p.pointerId){let b=t.stick;r.style.transform=`translate(${b.x-f}px,${b.y-l}px)`,o()}e.setPointerCapture(p.pointerId)}}function s(p){let d=t.move(Wt(p));if(d){let f=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));n(d.dx*f,-d.dy*f*.82)}else t.stick?.id===p.pointerId&&o()}function u(p){let d=t.stick?.id===p.pointerId;t.end(p.pointerId),d&&o()}function c(){let p=t.ids;t.clear(),o();for(let d of p)e.hasPointerCapture(d)&&e.releasePointerCapture(d)}return{begin:a,move:s,end:u,clear:c,axes:()=>t.steering}}var Wr=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function Vt(e,r,n){let t=new Set,i=null,o=!1,a=!1,s=null,u=Yt(e,r,(l,b)=>{let m=n.active();m&&(m.look(l,b),o=!0,n.hint(""))}),c=()=>{t.clear(),u.clear(),i&&e.hasPointerCapture(i.id)&&e.releasePointerCapture(i.id),i=null,s=null,o=!1,a=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",l=>{if(!(!n.active()||l.metaKey||l.ctrlKey||l.altKey)){if(l.code==="Escape"||l.code==="KeyP"){l.preventDefault(),n.pause();return}if(l.code==="KeyM"&&!l.repeat){l.preventDefault(),n.map();return}Wr.has(l.code)&&(l.preventDefault(),l.repeat||t.add(l.code))}}),document.addEventListener("keyup",l=>t.delete(l.code)),window.addEventListener("blur",n.pause),screen.orientation?.addEventListener("change",c),matchMedia("(orientation: portrait)").addEventListener("change",c),window.addEventListener("pagehide",n.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&n.pause()}),e.addEventListener("touchstart",l=>{l.cancelable&&n.active()&&l.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",l=>{if(!(!n.active()||l.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),l.pointerType==="touch"){u.begin(l),n.hint("");return}e.setPointerCapture(l.pointerId),i={id:l.pointerId,x:l.clientX,y:l.clientY,moved:!1}}});let p=()=>{n.active()&&n.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",l=>{if(l.pointerType==="touch"){u.end(l);return}if(!i||i.id!==l.pointerId)return;let b=!i.moved;if(i=null,!n.active()||!b||l.pointerType!=="mouse")return;if(!e.requestPointerLock){p();return}let m={x:l.clientX,y:l.clientY};s=m;let h=()=>{s===m&&(s=null,p())};try{e.requestPointerLock()?.catch(h)}catch{h()}});function d(l){l.pointerType==="touch"?u.end(l):i?.id===l.pointerId&&(i=null)}e.addEventListener("pointercancel",d),e.addEventListener("lostpointercapture",d),document.addEventListener("pointerlockerror",()=>{s&&(s=null,p())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!n.active()||!s){document.exitPointerLock();return}a=!0,i=null,n.hint("")}else a&&(a=!1,n.pause())}),document.addEventListener("mousemove",l=>{let b=n.active();if(b&&document.pointerLockElement===e&&a){if(!l.movementX&&!l.movementY)return;if(s){let{x:m,y:h}=s;if(s=null,l.movementX===-m&&l.movementY===-h)return}b.look(l.movementX*ze,-l.movementY*ze),o=!0}}),e.addEventListener("pointermove",l=>{let b=n.active();if(l.pointerType==="touch"){b&&u.move(l);return}if(!b||!i||i.id!==l.pointerId||document.pointerLockElement===e)return;let m=l.clientX-i.x,h=l.clientY-i.y;!i.moved&&Math.hypot(m,h)<3||(b.look(m*ze,-h*ze),i={id:l.pointerId,x:l.clientX,y:l.clientY,moved:!0},o=!0,n.hint(""))});function f(l,b){let m=Bt(t),{side:h,straight:g}=u.axes();m.side+=h,m.straight+=g,l.step(m,b);let x=o||t.size>0||h!==0||g!==0;return o=!1,x}return{advance:f,clear:c}}var Yr=new TextDecoder("utf-8",{fatal:!0});function Te(e){try{return JSON.parse(Yr.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function De(e,r,n){T(e.byteLength===r.bytes,n);let t=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e)):(void 0)(new Uint8Array(e)),i=Array.from(t,o=>o.toString(16).padStart(2,"0")).join("");return T(i===r.sha256,n),e}async function pt(e,r){let n=new Uint8Array(r),t=e.getReader(),i=0;try{for(;;){let o=await t.read();if(o.done)break;if(i+o.value.byteLength>r)throw await t.cancel(),new Error("Размер данных превышает размер в манифесте.");n.set(o.value,i),i+=o.value.byteLength}}finally{t.releaseLock()}return i===r?n.buffer:n.slice(0,i).buffer}async function Xt(e,r){return pt(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),r)}var qt=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],Ke=qt.length,Gt=/^[a-z0-9_-]{1,60}$/,ht=[586,16,400,512];async function jt(e,r,n,t){T(H(e)&&e.era===n.terrain&&X(e.bounds,4)&&e.bounds.every((d,f)=>d===t[f])&&lt(e.heights,t)&&X(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&X(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(ut),"план местности");let i=[],o=new Set,a=e.growth;T(a===void 0||H(a),"посадки");let s=a&&Object.hasOwn(a,r)?a[r]:{};T(H(s),"посадки этого года");let u=new Map;for(let[d,f]of Object.entries(s))T(/^[1-9]\d{0,8}$/.test(d)&&typeof f=="number"&&f>=.45&&f<1,"размер посадки"),u.set(Number(d),f);let c=0;for(let d of e.entries){T(Array.isArray(d)&&d.length===6,"размещение");let[f,l,b,m,h,g]=d;if(T(Number.isInteger(f)&&f>c&&f<=4294967295&&typeof l=="string"&&Gt.test(l)&&Number.isInteger(b)&&Number.isInteger(m)&&b<m&&X(h,Ke)&&h.slice(4,8).every(x=>x>0)&&(g===null||H(g)),"объект календаря"),c=f,!(r<b||r>=m)){if(g!==null){if(T(!u.has(f),"посадка не может перемещаться"),!Object.hasOwn(g,r))continue;let x=g[r];T(X(x,2),"положение на реке");let E=h.slice();E[0]=x[0],E[2]=x[1],i.push({id:f,key:l,transform:E})}else if(u.has(f)){T(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(l),"вид посадки");let x=h.slice(),E=u.get(f)??1;for(let M=4;M<=6;M++)x[M]*=E;i.push({id:f,key:l,transform:x})}else i.push({id:f,key:l,transform:h});o.add(f)}}T(i.length===n.objects,"число объектов");for(let d of u.keys())T(o.has(d),"посадка вне своего интервала");let p=new DataView(new ArrayBuffer(i.length*4));for(let[d,{id:f}]of i.entries())p.setUint32(d*4,f,!0);await De(p.buffer,{bytes:p.byteLength,sha256:n.selection},"состав квартала");for(let d of[n.landmark,n.belfry])d&&T(i.some(f=>f.id===d.id&&f.key===d.key&&f.transform[0]===d.x&&f.transform[2]===d.z),"ориентир");return T(n.chambers===i.some(d=>d.key==="chambers"),"палаты"),{active:i,heights:e.heights,bounds:t,barriers:e.barriers.filter(d=>o.has(d.id)).map(d=>{let f=u.get(d.id);if(f===void 0)return d;T("circle"in d,"ствол посадки");let[l,b,m]=d.circle;return{id:d.id,circle:[l,b,m*f]}}),sun:e.sun,cover:e.texture}}function Kt(e){T(e.byteLength>=20,"заголовок слоя");let r=new DataView(e).getUint32(0,!0);T(r>0&&r<=128*1024&&r+20<=e.byteLength,"описание слоя");let n=Te(e.slice(4,4+r));T(H(n)&&H(n.entries)&&Array.isArray(n.draws)&&n.draws.every(Ue),"пакет моделей");let t=new Map,i=n.draws.slice();for(let[a,s]of Object.entries(n.entries)){let u=Array.isArray(s)?s:[s];T(Gt.test(a)&&u.length>0&&u.every(Ue),"шаблон объекта"),t.set(a,u),i.push(...u)}T(i.length>0&&i.every(a=>!a.cull&&!a.omitFromProbe&&a.count===1&&a.offset===0),"группы слоя");let o=e.slice(4+r);return{base:n.draws,prototypes:t,mesh:He(o,{draws:i,byteLength:o.byteLength})}}function Vr(e,r,n){let[t,i,o,a,s,u,c]=n,p=Math.cos(a),d=Math.sin(a),f=n[11],l=(r[0]+r[3])*s*.5,b=(r[2]+r[5])*c*.5,m=(r[3]-r[0])*s*.5,h=(r[5]-r[2])*c*.5,g=t+p*l+d*b,x=o-d*l+p*b,E=Math.abs(p)*m+Math.abs(d)*h,M=Math.abs(d)*m+Math.abs(p)*h;e[0]=Math.min(e[0],g-E),e[1]=Math.min(e[1],i+r[1]*u+l*f-Math.abs(f)*m),e[2]=Math.min(e[2],x-M),e[3]=Math.max(e[3],g+E),e[4]=Math.max(e[4],i+r[4]*u+l*f+Math.abs(f)*m),e[5]=Math.max(e[5],x+M)}function Xr(e,r,n,t){let i=new Map;function o(a){let{transform:s,key:u}=a,c=n.get(u);T(c,u);let p=a.id===0?24:u.endsWith("-far")?144:u.endsWith("-near")?36:64,d=a.id===r.landmark?.id,f=`${u}/${Math.floor(s[0]/p)}/${Math.floor(s[2]/p)}/${Number(d)}`,l=i.get(f);l||(l={parts:c,boxes:c.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:d},i.set(f,l)),l.rows.push(s);for(let b=0;b<c.length;b++)Vr(l.boxes[b],c[b].box,s)}for(let a of e.active)o(a);for(let a of t)o(a);return i.values()}function Jt(e,r,n,t,i){let o=0,a=0;for(let{mesh:w}of t)o+=w.xyz.length/3,a+=w.indices.length;let s=1+n.active.length+i.length,u=o*24+a*4+s*Ke*4;T(u<=64*1024*1024,"память сцены");let c={xyz:new Float32Array(o*3),normals:new Int8Array(o*4),paint:new Uint8Array(o*4),uv:new Uint16Array(o*2),indices:new Uint32Array(a),instances:new Float32Array(s*Ke)},p=[],d=new Map,f=0,l=0;for(let{mesh:w,base:_,prototypes:k}of t){c.xyz.set(w.xyz,f*3),c.normals.set(w.normals,f*4),c.paint.set(w.paint,f*4),c.uv.set(w.uv,f*2);for(let R=0;R<w.indices.length;R++)c.indices[l+R]=w.indices[R]+f;let y=R=>({...R,start:R.start+l});p.push(..._.map(y));for(let[R,N]of k)T(!d.has(R),"дублирующаяся модель"),d.set(R,N.map(y));f+=w.xyz.length/3,l+=w.indices.length}c.instances.set(qt);let b=1;for(let w of Xr(n,r,d,i)){let _=w.rows.length;for(let[k,y]of w.parts.entries()){let R={...y,box:w.boxes[k],offset:b,count:_};R.pass==="meadow"&&(R.box[1]-=.5),w.omit&&(R.omitFromProbe=!0),p.push(R)}for(let k of w.rows)c.instances.set(k,b++*Ke)}T(b===s,"диапазоны экземпляров");let m=r.landmark?.x??719,h=r.landmark?.z??282,g=ce(n.heights,m,h);T(g!==null,"опора для отражений");let{bounds:x,heights:E,barriers:M,sun:P,cover:C}=n,S=Oe({version:1,year:e,coordinates:"east,up,south/m",bounds:x,lightRect:ht,sun:P,cover:C,byteLength:u,heights:E,barriers:M,draws:p,probe:[m,g+4.5,h],place:r},e);return{mesh:c,scene:S}}function Zt(e,r){let n=document.createElement("canvas");n.width=e,n.height=r;let t=n.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!t)throw new Error("Браузер не поддерживает построение плана квартала.");return t}function Qt(e,r,n){let[,,,t,i]=e.cover,o=Zt(t,i);for(let u of r)T(u.width===t&&u.height===i,"размер покрытия");o.drawImage(r[0],0,0);let a=o.getImageData(0,0,t,i),s=a.data;if(r.length===2){o.drawImage(r[1],0,0);let u=o.getImageData(0,0,t,i).data;for(let c=0;c<s.length;c++)s[c]=Math.round(s[c]+(u[c]-s[c])*n)}return a}function er(e,r){let[n,t,i,o]=e.bounds,[a,s,u,c]=e.cover,p=83667;function d(){return p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296}let f=[],l=Math.floor((i-n+40)*(o-t+40)*1.24);for(let b=0;b<l;b++){let m=n-20+d()*(i-n+40),h=t-20+d()*(o-t+40),g=d(),x=d()+d()+d()-1.5,E=d()*Math.PI*2,M=d(),P=d(),C=4*(Math.round((h-s)/u)*c+Math.round((m-a)/u)),S=Math.min(1,(r[C+1]-r[C]-6)/19);if(!(S>0))continue;let w=Math.sin(m*.71+h*.48)+Math.cos(h*1.35+.6*Math.sin(m*.53))+Math.sin(h*.29+m*.37);if(S*(.52+.22*w)<=g)continue;let _=ce(e.heights,m,h);if(_===null||_<=.19)continue;let k=Math.max(.39,Math.min(1.73,.88+.13*w+.54*x));f.push({id:0,key:P<.043?"flower":"blade",transform:[m,_-.017,h,E,k,k,k,.7+.38*M+.023*w,1,1,1,0,1,1,1,0]})}return f}function tr(e){let[r,n,t,i]=ht,o=2*t,a=2*i,s=Zt(o,a);s.fillStyle="#e9e9e9",s.fillRect(0,0,o,a);let u=l=>(l-r)*2,c=l=>(l-n)*2;for(let l of e.barriers){if(!("circle"in l))continue;let[b,m,h]=l.circle,g=4+13*h,x=s.createRadialGradient(u(b),c(m),0,u(b),c(m),g);x.addColorStop(0,"#0000008c"),x.addColorStop(1,"#00000000"),s.fillStyle=x,s.fillRect(u(b)-g,c(m)-g,g*2,g*2)}s.fillStyle="#5c5c5c",s.shadowColor="#000000cb",s.shadowBlur=6;for(let l of e.barriers)if("points"in l){s.beginPath();for(let[b,m]of l.points)s.lineTo(u(b),c(m));s.closePath(),s.fill()}let p=s.getImageData(0,0,o,a),d=p.data,f=e.heights;for(let l=0;l<a;l++){let b=(n+(l+.5)/2-f.z)/f.pitch,m=Math.floor(b);for(let h=0;h<o;h++){let g=(r+(h+.5)/2-f.x)/f.pitch,x=Math.floor(g),E=(l*o+h)*4;if(d[E]=255,d[E+2]=0,x<0||m<0||x>=f.width-1||m>=f.depth-1)continue;let M=m*f.width+x,P=f.samples,C=P[M+(g-x>b-m?1:f.width)],S=Math.hypot(C-P[M],P[M+f.width+1]-C)/f.pitch;d[E+2]=230*S,d[E+1]*=1-.14*Math.min(S,1)}}return p}async function rr(e,r,n,t){let i=document.getElementById(`file-${e}`);if(i){let a=i.textContent.trim();T(a.length<=Math.ceil(n/3)*4,e);let s=atob(a),u=new Uint8Array(s.length);for(let c=0;c<s.length;c++)u[c]=s.charCodeAt(c);return u.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let o;try{let a=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${r.slice(0,16)}`;o=await fetch(a,{signal:t,credentials:"omit",redirect:"error",cache:"default"})}catch{throw t.throwIfAborted(),new Error("Связь прервалась. Проверьте подключение и повторите загрузку.")}if(o.status===410)throw new Error("Прогулка обновилась. Перезагрузите страницу, чтобы открыть новую версию.");if(!o.ok||!o.body)throw new Error(`Файл ${e} недоступен. Повторите загрузку.`);return pt(o.body,n)}async function qr(e,r,n){let t=0;async function i(){for(;t<e.length;)r.throwIfAborted(),await n(e[t++])}await Promise.all(Array.from({length:Math.min(4,e.length)},i))}function nr(e){for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function or(e){if(!globalThis.crypto?.subtle||!globalThis.DecompressionStream||!globalThis.createImageBitmap)throw new Error("Для прогулки нужен современный браузер с WebGL 2 и подключение по HTTPS.");let r=await rr("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return Ft(Te(await De(r,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:r.byteLength},"манифест")),"web")}var Je=class{#e=new Map;#t;#r=0;constructor(r=6*1024*1024){this.#t=r}get bytes(){return this.#r}get(r){let n=this.#e.get(r);return n&&(this.#e.delete(r),this.#e.set(r,n)),n}keep(r,n){if(!(n.byteLength>this.#t||this.#e.has(r))){for(let[t,i]of this.#e){if(this.#r+n.byteLength<=this.#t)break;this.#e.delete(t),this.#r-=i.byteLength}this.#e.set(r,n),this.#r+=n.byteLength}}};async function gt(e,r){T(e.byteLength>=18,"gzip");let n=new DataView(e).getUint32(e.byteLength-4,!0);T(n>0&&n<=r,"размер слоя");let t=await Xt(e,n);return T(t.byteLength===n,"распаковка"),t}async function ir(e,r,n,t,i,o){let a=new AbortController,s=AbortSignal.any([n,a.signal]);s.throwIfAborted(),T(Ee(r,e),"нет даты в календаре");let u=e.calendar[r],c={},p=new Set;async function d(h){let g=e.files[h],x=h.startsWith("cal-")?o:void 0,E=x?.get(g.sha256);if(E)return E;let M=await De(await rr(h,g.sha256,g.bytes,s),g,h);return s.throwIfAborted(),x?.keep(g.sha256,M),M}async function f(h){let g=typeof h=="string"?new Blob([await d(h)],{type:"image/webp"}):h;s.throwIfAborted();let x=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"});return s.aborted&&(x.close(),s.throwIfAborted()),p.add(x),T(x.width>0&&x.width<=4096&&x.height>0&&x.height<=4096,"размер материала"),x}let l=0;async function b(h,g){await qr(h,s,async x=>{await g(x),s.aborted||t(14+Math.round(68*(++l/h.length)))}),s.throwIfAborted()}let m=j.filter(h=>!ye(h)&&!i?.(h));try{if(me(r)){let k=e.editions[r],y=Oe(Te(await d(k.scene)),r);T(y.bounds.every((I,O)=>I===e.zone.bounds[O])&&(!e.sites||y.selection===u.selection),"контур и состав квартала"),y.place=u,s.throwIfAborted(),t(14);let R,N=j.filter(I=>ye(I)||m.includes(I));return await b(["geometry",...N],async I=>{I==="geometry"?R=He(await gt(await d(k.geometry),y.byteLength),y):c[I]=await f(it(r,I))}),T(R&&N.every(I=>c[I]),"комплект"),T(c.cover&&c.cover.width===y.cover[3]&&c.cover.height===y.cover[4],"координаты земли"),{scene:y,mesh:R,images:c}}let h=await jt(Te(await gt(await d(u.plan),4*1024*1024)),r,u,e.zone.bounds);s.throwIfAborted(),t(14);let g=[],x=new Map,E=[];for(let k of m)E.push(async()=>{c[k]=await f(it(ve,k))});for(let[k,y]of u.maps.entries())E.push(async()=>{g[k]=await f(y)});let M=[u.ground,st,...u.layers];for(let k of M)E.push(async()=>{let y=await gt(await d(k),8388608);s.throwIfAborted(),x.set(k,Kt(y))});await b(E,k=>k()),T(1+E.length===m.length+ct(u).length,"опись слоёв");let P=Qt(h,g,u.blend);for(let k of g)k.close(),p.delete(k);let C=M.map(k=>{let y=x.get(k);return T(y,k),y}),S=Jt(r,u,h,C,er(h,P.data)),w=await f(P),_=await f(tr(h));return s.throwIfAborted(),t(84),{...S,images:{...c,cover:w,landlight:_}}}catch(h){a.abort();for(let g of p)g.close();throw h}}var Ze=class{#e;#t=null;#r;#n=!1;constructor(r,n){this.#e=r,this.#r=n}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let r=this.#t;this.#t=null,r?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#e))}reposition(r){if(this.#n||this.#t||r.year!==this.#e.world.year)return!1;let n={...this.#e,world:r};try{this.#r.paint(n)}catch{return this.#r.paint(this.#e),!1}return this.#e=n,!0}select(r){if(this.#n||r===this.pending||(this.cancel(),r===this.current.world.year))return;let n={year:r,controller:new AbortController};return this.#t=n,this.#o(n)}async#o(r){let n=this.#r,t=this.current,i=r.controller.signal,o;try{if(o=await n.prepare(r.year,t.world.pose,i),this.#t!==r)return;if(o.visit.world.year!==r.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(i),this.#t!==r)return;try{n.paint(o.visit)}catch(a){throw n.paint(t),a}}catch(a){this.#t===r&&(this.#t=null,r.controller.abort(),n.failed(r.year,a));return}finally{o&&this.#t!==r&&n.release(o.visit)}this.#e=o.visit,this.#t=null;try{n.commit(o.visit,o.message)}finally{n.release(t)}}};function bt(e){return new Promise((r,n)=>{e.throwIfAborted();let t=requestAnimationFrame(()=>{e.removeEventListener("abort",i),r()}),i=()=>{cancelAnimationFrame(t),n(e.reason)};e.addEventListener("abort",i,{once:!0})})}var yt={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function Qe(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function et(e,r){if(me(r))return yt[r];let n=e.calendar[r],t=Qe(n),i=n.landmark?.name??t,o=c=>c.startsWith("Успенский")?c:c.replace(/^./u,p=>p.toLocaleLowerCase("ru")),a=n.belfry?` Рядом стоит ${o(n.belfry.name)}.`:"",s=n.landmark?`В центре участка — ${o(i)}.${a}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!n.landmark){let c=e.years.find(d=>d>r&&e.calendar[d].landmark);n.chambers&&(s="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let p=c&&e.calendar[c].landmark;p&&(s+=` В ${c} году в реконструкции появится ${o(p.name)}.`)}let u=n.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:i,landmark:t,story:s,route:u}}function ar(e,r){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:t,z:i,yaw:o}=r.pose,a=r.ground.safe(t,i);if(!a)return n;let s=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[u,c]of s){let p=o+u*Math.PI/2,d=Math.sin(p)*1.6,f=-Math.cos(p)*1.6,l=r.ground.move(a,d,f);if(Math.hypot(l.x-t-d,l.z-i-f)<1e-6)return`${n} Можно пройти ${c}.`}return n}function sr(e,r){let n=y=>{let R=e.querySelector(`#${y}`);if(!R)throw new Error(`Нет элемента календаря ${y}`);return R},t=n("calendar"),i=n("highlights"),o=n("chronology"),a=n("dateGrid"),s=n("century"),u=n("older"),c=n("newer"),p=n("backToEras"),d=new Map,f=new Map,l=[],b=0,m,h=y=>Math.ceil(y/100),g=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function x(y){a.replaceChildren(),s.replaceChildren(),d.clear(),f.clear(),l=y.years,n("calendarLabel").textContent=`Все ${l.length} дат`,n("dateRange").textContent=`${l[0]}–${l.at(-1)}`;for(let[R,N]of l.entries()){let I=h(N),O=f.get(I);if(!O){let Z=`${g[I-11]} век`,le=l.filter(ae=>h(ae)===I),he=`${Z} · ${le[0]}–${le.at(-1)}`;s.add(new Option(he,String(I))),O=document.createElement("div"),O.className="date-group",O.setAttribute("role","group"),O.setAttribute("aria-label",Z),a.append(O),f.set(I,O)}let D=document.createElement("button"),K=et(y,N).title;D.type="button",D.className="calendar-year",D.dataset.date=String(N),D.tabIndex=-1,D.textContent=String(N),D.setAttribute("aria-label",`${N} год. ${K}`),D.title=K,D.addEventListener("click",()=>r(N)),D.addEventListener("keydown",Z=>S(Z,R)),D.addEventListener("focus",()=>M(D)),O.append(D),d.set(N,D)}}let E;function M(y){E&&(E.tabIndex=-1),E=y,E.tabIndex=0}function P(y,R,N=!1){let I=f.get(y);if(!I)return;for(let[K,Z]of f)Z.hidden=K!==y;s.value=String(y),u.disabled=s.selectedIndex<=0,c.disabled=s.selectedIndex>=s.length-1,a.scrollTop=0;let O=R??(h(b)===y?b:void 0),D=O!==void 0?d.get(O):I.querySelector("button");D&&(M(D),N&&D.focus({preventScroll:!0}),D.scrollIntoView({block:"nearest"}))}function C(y,R=!1){let N=s.options[s.selectedIndex+y];N&&P(Number(N.value),void 0,R)}function S(y,R){let N=f.get(h(l[R]));if(!N||y.ctrlKey||y.metaKey||y.altKey)return;let I=getComputedStyle(N).gridTemplateColumns.split(" ").length,O={ArrowDown:I,ArrowUp:-I,ArrowRight:1,ArrowLeft:-1,Home:-R,End:l.length-1-R};if(y.key==="PageUp"||y.key==="PageDown")y.preventDefault(),C(y.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(O,y.key)){y.preventDefault();let D=l[Math.min(l.length-1,Math.max(0,R+O[y.key]))];h(D)!==Number(s.value)?P(h(D),D,!0):d.get(D)?.focus()}}function w(y){o.hidden=!y,i.hidden=y,t.setAttribute("aria-expanded",String(y)),n("eraTitle").textContent=y?"Календарь":"Год прогулки",e.scrollTop=0,y&&P(h(b),b,!0)}function _(y){d.get(b)?.removeAttribute("aria-current"),b=y,d.get(y)?.setAttribute("aria-current","date")}function k(y){m!==y&&(m&&d.get(m)?.removeAttribute("data-pending"),m=y,y&&d.get(y)?.toggleAttribute("data-pending",!0))}return u.addEventListener("click",()=>C(-1)),c.addEventListener("click",()=>C(1)),s.addEventListener("change",()=>P(Number(s.value))),t.addEventListener("click",()=>w(!0)),p.addEventListener("click",()=>{w(!1),t.focus({preventScroll:!0})}),{configure:x,show:w,update:_,progress:k}}function L(e){let r=document.querySelector(e);if(!r)throw new Error(`Отсутствует элемент интерфейса ${e}`);return r}function xt(e,r){e.addEventListener("click",n=>{if(n.target!==e)return;let t=e.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&r()})}function cr(e){let r=L("#eras"),n=L("#stop"),t=L("#awaiting"),i=L("#yearMenu"),o=L("#badge"),a=ee.map(g=>L(`.era[data-year="${g}"]`)),s=ee[0],u=sr(r,h),c;function p(g){c=g,u.configure(g)}function d(g){s=g,u.update(g);let x=et(c,g);L(".date span").textContent=`${g} год`,L(".year").textContent=String(g),o.setAttribute("aria-label",`Стрелка, ${g} год. Сменить год`),L("#landmark").textContent=x.landmark,L("#chapter").textContent=x.story,L("#directions").textContent=x.route,L("#now").textContent=`Сейчас · ${g} год`,L("#detailsYear").textContent=`Ярославль · ${g} год`;for(let[E,M]of a.entries())M.setAttribute("aria-pressed",String(ee[E]===g))}function f(g,x=0){u.progress(g),n.hidden=g===void 0;for(let[E,M]of a.entries())M.toggleAttribute("data-pending",ee[E]===g);t.textContent=g?`Загружается ${g} год${x?` · ${x}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function l(){r.open||!e.available()||(e.freeze(),f(),r.showModal(),u.show(!me(s)),me(s)&&a[ee.indexOf(s)].focus({preventScroll:!0}))}function b(){r.open&&(r.close(),f(),e.resume())}function m(){r.open&&(e.cancel(),b())}function h(g){r.open||l(),r.open&&(g===s?m():e.select(g))}for(let[g,x]of a.entries())x.addEventListener("click",()=>h(ee[g])),x.addEventListener("keydown",E=>{let M=["ArrowLeft","ArrowUp"].includes(E.code)?-1:["ArrowRight","ArrowDown"].includes(E.code)?1:0;M&&(E.preventDefault(),a[(g+M+a.length)%a.length].focus())});return i.addEventListener("click",l),o.addEventListener("click",l),n.addEventListener("click",m),L("#eraClose").addEventListener("click",m),r.addEventListener("cancel",g=>{g.preventDefault(),m()}),xt(r,m),document.addEventListener("keydown",g=>{g.ctrlKey||g.metaKey||g.altKey||g.repeat||!e.available()||(g.code==="KeyT"?(g.preventDefault(),r.open?m():l()):/^Digit[123]$/.test(g.code)&&(g.preventDefault(),h(ee[Number(g.code.slice(-1))-1])))}),{dialog:r,menu:i,configure:p,update:d,progress:f,select:h,close:b,cancel:m}}function wt(e,r){let n=[];for(let t of e.calendar[r].strelka??[]){let i=e.sites?.[t];if(!i)continue;let o=t.startsWith("demidov-")?[775,371,-32,7]:t.startsWith("tikhon-")?[730,117,-67,8]:t==="volga-rail"?[809,309,14,0]:t==="firewood-1910"?[880,477,45,0]:null;if(!o)continue;let[a,s,u,c]=o;n.push({key:t,name:i.name,view:{x:a,z:s,yaw:u*oe,pitch:c*oe}})}for(let[t,i]of Object.entries(e.gardens??{})){if(r<i.start||r>=i.end)continue;let[o,a,s,u]=i.view;n.push({key:t,name:i.name,view:{x:o,z:a,yaw:s*oe,pitch:u*oe}})}return n}function lr(e,r){let n=new URLSearchParams(r.replace(/^#/,"")),t=n.get("garden"),i=n.get("year");if(!t||!i||!/^\d{4}$/.test(i)||!t.startsWith("green-")||n.getAll("garden").length!==1||n.getAll("year").length!==1)return;let o=Number(i);if(!Ee(o,e))return;let a=wt(e,o).find(s=>s.key===t);if(a)return{year:o,...a}}function ur(e,r,n,t){if(e.replaceChildren(),e.hidden=!r.length,!r.length)return;let i=document.createElement("h3");i.textContent="Перейти к объекту",e.append(i);for(let[o,{key:a,name:s,view:u}]of r.entries()){let c=document.createElement("div"),p=document.createElement("button");p.type="button",p.dataset.place=a;let d=document.createElement("b");d.textContent=String(o+1),d.setAttribute("aria-hidden","true"),p.append(d,s),p.addEventListener("click",()=>t(u));let f=document.createElement("a");f.textContent="Источники",f.setAttribute("aria-label",`Источники · ${s}, ${n} год`);let l=a.startsWith("green-")?"garden":"object";f.href=`/yaroslavl#${l}=${a}&year=${n}`,f.target="_blank",f.rel="noopener noreferrer",c.append(p,f),e.append(c)}}function dr(e,r,n,t,i){let o=e.getContext("2d");if(!o)throw new Error("Браузер не поддерживает карту.");let[a,s,u,c]=r.bounds,[p,d,f]=r.cover,l=e.width,b=e.height,m=Math.min((l-46)/(u-a),(b-46)/(c-s)),h=(l-m*(u-a))/2,g=(b-m*(c-s))/2,x=w=>(w-a)*m+h,E=w=>(w-s)*m+g;o.drawImage(n,(a-p)/f+.5,(s-d)/f+.5,(u-a)/f,(c-s)/f,h,g,x(u)-h,E(c)-g);let M=o.getImageData(0,0,l,b),P=M.data;for(let w=0;w<b;w++)for(let _=0;_<l;_++){let k=(w*l+_)*4,y=_<h||l-_<h||w<g||b-w<g,R=ce(r.heights,a+(_-h)/m,s+(w-g)/m),N=Math.max(0,Math.min(1,(P[k+1]-P[k]+5)/33)),O=R!==null&&R>3.1&&R<19.7&&R%3<.135?21:0,D=R!==null&&R<=.045;P[k]=y?239:D?143:241-44*N-O,P[k+1]=y?231:D?182:221-17*N-O,P[k+2]=y?208:D?192:179-25*N-O,P[k+3]=255}o.putImageData(M,0,0),o.save(),o.beginPath(),o.rect(h,g,l-2*h,b-2*g),o.clip();for(let w of r.barriers){if(o.beginPath(),"circle"in w){let[_,k,y]=w.circle;o.arc(x(_),E(k),7+9*y,0,2*Math.PI),o.fillStyle="#74895c87"}else{for(let[_,k]of w.points)o.lineTo(x(_),E(k));o.closePath(),o.fillStyle="#775034"}o.fill()}o.restore(),o.save(),o.setLineDash([14,9]),o.lineWidth=3,o.strokeStyle="#846537",o.strokeRect(h,g,l-2*h,b-2*g),o.restore();let C=(w,_,k,y="left")=>{o.font="520 26px Golos, sans-serif",o.textAlign=y,o.lineWidth=8,o.strokeStyle="#eee6ce",o.lineJoin="round",o.strokeText(w,x(_),E(k)),o.fillStyle="#2a362c",o.fillText(w,x(_),E(k))},S=r.place;if(S){let w=S.landmark;w?C(Qe(S),w.x+30,w.z-13):S.chambers&&C(me(r.year)?yt[r.year].landmark:Qe(S),719,282,"center"),S.belfry&&C("Колокольня",S.belfry.x-9,S.belfry.z+16,"right"),S.chambers&&C("Палаты",740,220,"center")}C("Волга",940,219,"right"),o.fillStyle="#453d2f",o.beginPath(),o.moveTo(65,49),o.lineTo(52,97),o.lineTo(65,88),o.lineTo(78,97),o.closePath(),o.fill(),C("С",a+(65-h)/m,s+(128-g)/m,"center"),o.fillRect(x(a+12),E(c-12),m*50,4),C("50 м",a+37,c-16,"center");for(let[w,{view:_}]of i.entries()){let k=x(_.x),y=E(_.z);if(Math.hypot(k-x(t.x),y-E(t.z))<60){let R=k>x(t.x)?63:-63;o.beginPath(),o.moveTo(k,y),k+=R,o.lineTo(k,y),o.strokeStyle="#215650",o.lineWidth=5,o.stroke()}o.beginPath(),o.arc(k,y,23,0,Math.PI*2),o.lineWidth=5,o.strokeStyle="#fff6e2",o.fillStyle="#215650",o.fill(),o.stroke(),o.fillStyle="#fff6e2",o.font="650 29px Golos, sans-serif",o.textAlign="center",o.fillText(String(w+1),k,y+10)}o.save(),o.translate(x(t.x),E(t.z)),o.rotate(t.yaw),o.beginPath(),o.moveTo(0,-29),o.lineTo(19,18),o.lineTo(0,11),o.lineTo(-19,18),o.closePath(),o.lineJoin="round",o.lineWidth=8,o.strokeStyle="#fff6e2",o.stroke(),o.fillStyle="#a03e2a",o.fill(),o.restore()}function tt(e,r,n){let t=e.createProgram();if(!t)throw new Error("Не удалось создать графическую программу.");function i(o,a){let s=e.createShader(o);if(!s)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(s,`#version 300 es
${a}`),e.compileShader(s),e.attachShader(t,s)}finally{e.deleteShader(s)}}try{if(i(e.VERTEX_SHADER,n.vertex),i(e.FRAGMENT_SHADER,n.fragment),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){let o=e.getAttachedShaders(t)?.map(s=>e.getShaderInfoLog(s)).join(`
`),a=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${r}). ${o||a}`)}return t}catch(o){throw e.deleteProgram(t),o}}var pr={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},Me=`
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
`,vt=`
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
`,Et=`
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
`,hr=`
// The orthographic volume extends beyond the walk in the sun direction.
// This keeps off-screen occluders and high belfries in the shadow pass.
vec3 lightSpace(vec3 p){
  vec3 q=p-vec3(786.,20.,272.);
  vec3 r=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,r);
  return vec3(dot(q,r)/213.,dot(q,up)/175.,-dot(q,sun)/320.);
}
`,gr=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,jr=Et+`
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
}`,Kr=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,Jr=`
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
${hr}
float visibility(vec3 p,vec3 norm){
  float front=max(0.,dot(norm,sun));
  vec3 uvw=.5+.5*lightSpace(p+norm*(.045+.104*(1.-front))+sun*.07);
  float limit=max(max(abs(uvw.x-.5),abs(uvw.y-.5)),abs(uvw.z-.5));
  if(limit>=.5)return 1.;
  // Receiver-plane bias for the broader footprint of the north–south walk.
  // A fixed depth offset on horizontal sand produced stripes at low sun angles.
  vec2 stepSize=.55/vec2(textureSize(wallsTex,0));
  uvw.z-=stepSize.y*.43*(1.-front);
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
  vec3 diffuse=mix(vec3(.37,.309,.242),vec3(.318,.444,.627),halfSky);
  float contact=.121+.9*light.y;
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
`,Zr=`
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
  float fill=kind==1||kind==2||kind==9 ? mix(paint.w,sqrt(paint.w),.92) : paint.w;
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
  if(kind==9){
    // Brickwork on the exposed walls. Fade joints below a pixel, preserving
    // the average wall colour on small screens and distant silhouettes.
    vec2 course=vec2(dot(local.xz,normalize(norm.zx*vec2(1.,-1.)+vec2(.0001))),local.y)/vec2(.271,.081);
    vec2 footprint=fwidth(course);
    course.x+=.5*mod(floor(course.y),2.);
    vec2 seam=abs(fract(course+.5)-.5);
    vec2 joint=1.-smoothstep(vec2(.016,.043),vec2(.031,.082)+.38*footprint,seam);
    float grainScale=1.-smoothstep(.23,1.05,max(footprint.x,footprint.y));
    float mortar=grainScale*max(joint.x,joint.y)*smoothstep(.1,.45,1.-absn.y);
    float fired=fract(sin(dot(floor(course),vec2(7.23,31.41)))*1847.);
    pigment*=vec3(.861,1.072,1.134)*(1.+(.2*grain+.21*blot+.19*pat.b+(fired-.5)*.136*grainScale)*detail);
    pigment=mix(pigment,vec3(.69,.592,.492),mortar*.58);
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
    color=base*.58+mirrored*vec3(.77,.87,1.)*(.30+.49*fresnel)*(.34+.68*light.y)*mask+warmth*light.x*pow(shine,113.);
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
}`,Qr=`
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
  float meadow=smoothstep(-.005,.105,source.g-source.r+.046*mid.r+.066*grit.b);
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
  // The dated cover already distinguishes sand, gravel, paving and asphalt.
  // Bring its hue down to eye level instead of losing it to the soil tile.
  float hard=1.-smoothstep(.055,.218,source.r-source.b);
  vec3 aggregate=source*(1.+.09*mid.g+.11*grit.r+.072*bump.z);
  soil=mix(soil,aggregate,(.46+.42*hard)*(1.-shore));
  vec3 leaf=fieldSample(grassTex,groundUV*.252,vec3(.384,.451,.247));
  leaf=mix(leaf,vec3(.384,.451,.247),.66*smoothstep(29.,90.,d));
  leaf*=mix(vec3(.692,.74,.72),vec3(1.284,1.235,1.18),sat(.40+broad.r+drift.x*.9+.67*mid.r));
  leaf*=1.+.104*grit.r+.125*mid.b+.118*grit.b+.107*bump.z;
  vec3 pigment=mix(soil,leaf,meadow*(1.-shore));
  float sand=(1.-meadow)*(1.-smoothstep(2.6,4.7,local.y))*(1.-smoothstep(.16,.42,flux.b));
  pigment=mix(pigment,vec3(.835,.751,.589)*(1.+.13*broad.r+.11*mid.g+.07*grit.b),sand*.78);
  pigment=mix(pigment,source,smoothstep(23.,165.,d)*.84);
  pigment*=.73+.27*dry;
  vec3 result=sq(pigment)*naturalLight(norm,flux.xy);
  result*=1.-.21*meadow*smoothstep(36.,280.,d);
  result+=vec3(.022,.016,.009)*flux.y*meadow;
  result*=1.-.38*smoothstep(390.,655.,d)*meadow;
  result*=1.+(.63*drift.y-.40*drift.x)*meadow*smoothstep(15.,70.,d);
  finalColour=vec4(finishColour(air(result,here/d,d)),1.);
}`,fr=`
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
}`,en=`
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
}`,mr={vertex:`${Me+vt+Et}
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
 }`,fragment:`${Me}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function br(e,r,n=!1,t=!1){let i=(n?`#define DATED
`:"")+(t?`#define COARSE
`:"");if(e==="mirror")return{...mr,vertex:i+mr.vertex};let o={masonry:Zr,land:Qr,grove:fr,meadow:fr,water:en,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:i+Me+vt+gr+(e==="sky"?Kr:jr),fragment:i+Me+Jr+(r&&e==="land"?`
#define SHARED_MIP
`:"")+o[e]}}function yr(e){return{vertex:`#define DATED
`+Me+vt+Et+gr+hr+`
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
`,fragment:Me+`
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
`}}function tn(e,r,n){let t=n>>1,i=(t+1)%3,o=(t+2)%3,a=e.box;return(n%2?r[t]-a[t]:a[t+3]-r[t])>=Math.max(.09,a[i]-r[i],r[i]-a[i+3],a[o]-r[o],r[o]-a[o+3])}function xr(e,r,n,t,i,o){let a=r.probe;if(!a)return;let s=i?128:192,u=i?1536:2048,c=e.createFramebuffer(),p=e.createRenderbuffer(),d=[];function f(m){let h=tt(e,m?"солнечный свет":"отражения",yr(m));d.push(h),e.useProgram(h);let g=x=>e.getUniformLocation(h,x);for(let x of["herbs","grove","cover"]){let E=j.indexOf(x);e.activeTexture(e.TEXTURE0+E),e.bindTexture(e.TEXTURE_2D,n[E]),e.uniform1i(g(`${x}Tex`),E)}return e.uniform3fv(g("sun"),r.sun),e.uniform4fv(g("covering"),t),g}function l(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let b=r.draws.filter(m=>m.pass==="masonry"||m.pass==="land"||m.pass==="grove");try{if(!c||!p)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,c),f(!0);let m=e.TEXTURE_2D,h=n[j.indexOf("walls")];e.activeTexture(e.TEXTURE0+j.indexOf("walls")),e.bindTexture(m,h),e.texStorage2D(m,1,e.DEPTH_COMPONENT24,u,u),e.texParameteri(m,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(m,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let S of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(m,S,e.CLAMP_TO_EDGE);for(let S of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(m,S,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,m,h,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),l(),e.viewport(0,0,u,u),e.clear(e.DEPTH_BUFFER_BIT);for(let S of b){let w=S.box;w[3]<557||w[0]>1016||w[5]<0||w[2]>610||o(S)}let g=f(!1);e.uniform3fv(g("eye"),a);let x=g("face"),E=g("terrain"),M=e.TEXTURE_CUBE_MAP,P=n[j.indexOf("reflection")];e.activeTexture(e.TEXTURE0+j.indexOf("reflection")),e.bindTexture(M,P),e.texStorage2D(M,1+Math.floor(Math.log2(s)),e.RGBA8,s,s),e.texParameteri(M,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(M,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let S of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(M,S,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,p),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,s,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,p),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,s,s);let C=b.filter(S=>!S.omitFromProbe&&Se(S.box,a)<240**2);for(let S=0;S<6;S++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+S,P,0),l(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(x,S);for(let w of C)tn(w,a,S)&&(e.uniform1i(E,+(w.pass==="land")),o(w))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(M)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(c),e.deleteRenderbuffer(p);for(let m of d)e.deleteProgram(m)}}function wr(e){let r=null,n=0;function t(){r&&e.deleteSync(r),r=null}function i(){if(t(),r=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!r)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function o(){if(!r)return!0;let a=e.clientWaitSync(r,0,0);if(a===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(t(),a!==e.ALREADY_SIGNALED&&a!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}return{mark:i,clear:t,available:o}}var vr={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function Ie(e){let r=e.getContext("webgl2",matchMedia("(pointer:coarse)").matches?{...vr,powerPreference:"low-power"}:vr);if(!r)throw new Error("Для прогулки нужен WebGL 2. Проверьте аппаратное ускорение в настройках браузера или откройте приложение в свежей версии Chrome, Firefox или Edge.");if(r.getParameter(r.MAX_TEXTURE_SIZE)<4096)throw new Error("Для этого квартала нужна поддержка текстур 4096 × 4096 в WebGL 2.");return r}function Tt(e){let r=e.getExtension("WEBGL_debug_renderer_info");return!!(r&&/swiftshader|llvmpipe|software rasterizer/i.test(e.getParameter(r.UNMASKED_RENDERER_WEBGL)))}function Er(e){let[r,n,t,i,o]=e;return[r-t/2,n-t/2,1/(i*t),1/(o*t)]}function Tr(e,r,n=new Map){let t=Ie(e),{mesh:i,images:o,scene:a}=r,s=!!a.probe,u=matchMedia("(pointer:coarse)").matches,c=[],p=wr(t);c.push(p.clear);function d(){for(let M of c.splice(0).reverse())M()}function f(M,P){if(!M)throw new Error("Не хватило графической памяти для квартала.");return c.push(()=>P(M)),M}function l(M,P){let C=f(t.createBuffer(),S=>t.deleteBuffer(S));return t.bindBuffer(M,C),t.bufferData(M,P,t.STATIC_DRAW),C}try{let P=function(A,U,z,B,Y){l(t.ARRAY_BUFFER,U),t.enableVertexAttribArray(A),t.vertexAttribPointer(A,z,B,Y,0,0)},k=function(A){if(A.offset!==_){_=A.offset;for(let U=0;U<S;U++)t.vertexAttribPointer(U+4,4,t.FLOAT,!1,w,_*w+U*16)}},y=function(A){k(A),t.drawElementsInstanced(t.TRIANGLES,A.length,t.UNSIGNED_INT,4*A.start,A.count)},K=function(A,U){let z=A[U],B=U+1;if(N){for(;B<A.length&&A[B].offset===z.offset&&A[B].cull===z.cull;)B++;if(B>U+1){k(z);for(let Y=U;Y<B;Y++){let J=A[Y];I[Y-U]=J.length,O[Y-U]=4*J.start,D[Y-U]=J.count}return N.multiDrawElementsInstancedWEBGL(t.TRIANGLES,I,0,t.UNSIGNED_INT,O,0,D,0,B-U),B}}return y(z),B},Ae=function(){t.finish();let A=t.getError();if(A!==t.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${A}.`)},ke=function(A,U){let z=_t(A,e.width/e.height),B=zt(a.draws,z,q),Y=B.mirror.length>0;t.disable(t.CULL_FACE);let J=!1;for(let[$,V]of le.entries())t.activeTexture(t.TEXTURE0+$),t.bindTexture(s&&j[$]==="reflection"?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,V);t.activeTexture(t.TEXTURE0+j.length),t.bindTexture(t.TEXTURE_2D,ae),t.bindVertexArray(M),t.bindBuffer(t.ARRAY_BUFFER,C),_=-1;let se=0;for(let $ of rt){$.pass==="mirror"&&Y&&(t.bindFramebuffer(t.FRAMEBUFFER,he),t.viewport(0,0,xe.width,xe.height),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT)),$.pass===Re[0]&&(t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT));let V=B[$.pass];if(V.length){t.useProgram($.program),$.hasMirror&&t.uniform1i($.hasMirror,Number(Y)),t.uniform3fv($.eye,z.eye),t.uniformMatrix4fv($.clip,!1,z.clip),t.uniform3fv($.forward,z.forward),t.uniform3fv($.up,z.up),t.uniform3fv($.right,z.right),t.uniform1f($.time,U);for(let ge=0;ge<V.length;){let F=V[ge].cull==="back";J!==F&&(F?t.enable(t.CULL_FACE):t.disable(t.CULL_FACE),J=F),ge=K(V,ge),se++}}}return p.mark(),se};var b=P,m=k,h=y,g=K,x=Ae,E=ke;let M=f(t.createVertexArray(),A=>t.deleteVertexArray(A));t.bindVertexArray(M),l(t.ELEMENT_ARRAY_BUFFER,i.indices),P(0,i.xyz,3,t.FLOAT,!1),P(1,i.normals,4,t.BYTE,!1),P(2,i.paint,4,t.UNSIGNED_BYTE,!0),P(3,i.uv,2,t.UNSIGNED_SHORT,!0);let C=l(t.ARRAY_BUFFER,i.instances),S=s?4:2,w=S*16,_=-1;for(let A=4;A<4+S;A++)t.enableVertexAttribArray(A),t.vertexAttribDivisor(A,1);t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1);let R=Tt(t),N=t.getExtension("WEBGL_multi_draw"),I=new Int32Array(a.draws.length),O=new Int32Array(a.draws.length),D=new Int32Array(a.draws.length),Z=R?null:t.getExtension("EXT_texture_filter_anisotropic"),le=j.map((A,U)=>{let z=pr[A],B=!ye(A),Y=B?n.get(A):void 0,J=Y?.texture??t.createTexture();if(!J)throw new Error("Не хватило памяти для материалов квартала.");let se=Y??{texture:J,users:0};if(B&&!Y&&n.set(A,se),se.users++,c.push(()=>{--se.users===0&&(B&&n.delete(A),t.deleteTexture(J))}),Y||s&&(A==="reflection"||A==="walls"))return J;let $=o[A];if(!$)throw new Error("Пропущен материал квартала.");let V=t.TEXTURE_2D;return t.activeTexture(t.TEXTURE0+U),t.bindTexture(V,J),A==="walls"?t.texImage2D(V,0,t.RG8,t.RG,t.UNSIGNED_BYTE,$):t.texImage2D(V,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,$),t.texParameteri(V,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(V,t.TEXTURE_MIN_FILTER,z.mips?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(V,t.TEXTURE_WRAP_S,z.repeat||A==="clouds"||A==="reflection"?t.REPEAT:t.CLAMP_TO_EDGE),t.texParameteri(V,t.TEXTURE_WRAP_T,z.repeat?t.REPEAT:t.CLAMP_TO_EDGE),z.mips&&t.generateMipmap(V),Z&&(A==="soil"||A==="grass")&&t.texParameterf(V,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,t.getParameter(Z.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),J}),he=f(t.createFramebuffer(),A=>t.deleteFramebuffer(A)),ae=f(t.createTexture(),A=>t.deleteTexture(A)),Q=f(t.createRenderbuffer(),A=>t.deleteRenderbuffer(A));t.bindFramebuffer(t.FRAMEBUFFER,he),t.activeTexture(t.TEXTURE0+j.length),t.bindTexture(t.TEXTURE_2D,ae),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,xe.width,xe.height);for(let A of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,A,t.CLAMP_TO_EDGE);for(let A of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,A,t.LINEAR);if(t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ae,0),t.bindRenderbuffer(t.RENDERBUFFER,Q),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,xe.width,xe.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,Q),t.bindRenderbuffer(t.RENDERBUFFER,null),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");t.bindFramebuffer(t.FRAMEBUFFER,null);let rt=["mirror",...Re].map(A=>{let U=f(tt(t,A,br(A,R,s,u)),B=>t.deleteProgram(B)),z=B=>t.getUniformLocation(U,B);return t.useProgram(U),j.forEach((B,Y)=>{t.uniform1i(z(`${B}Tex`),Y)}),t.uniform1i(z("mirrorTex"),j.length),t.uniform3fv(z("sun"),a.sun),t.uniform4fv(z("lightRect"),a.lightRect),t.uniform4fv(z("covering"),Er(a.cover)),{pass:A,program:U,hasMirror:z("hasMirror"),clip:z("clip"),eye:z("eye"),forward:z("forwardAxis"),up:z("upAxis"),right:z("rightAxis"),time:z("time")}});t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.disable(t.CULL_FACE),t.cullFace(t.BACK),t.frontFace(t.CCW),t.disable(t.BLEND),t.clearColor(0,0,0,0),s&&xr(t,a,le,Er(a.cover),u,y);let q=a.barriers.flatMap(A=>"points"in A&&A.opaque?A.opaque:[]);return{render:ke,dispose:d,finish:Ae,available:p.available}}catch(M){throw d(),M}}function Mt(e){e.draw.dispose(),e.cover.close()}function Ce(e,r){let n=Nt(e,r);if(n.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:n.world,message:n.kind==="moved"?ar(n.reason,n.world):""}}function Mr(e,r){let n=new Map,t=new Je,i=Tt(Ie(e));async function o(a,s,u,c){let p=await ir(r,a,s,u,d=>n.has(d),t);try{s.throwIfAborted();let{world:d,message:f}=c(p.scene);u(87);let l=Tr(e,p,n);return{visit:{world:d,draw:l,scene:p.scene,cover:nr(p.images),slow:i},message:f}}catch(d){for(let f of Object.values(p.images))f.close();throw d}}return{initial(a,s,u){return o(a?.year??ve,s,u,c=>{if(a&&a.world!==r.world)return Ce(c,a);let p=Ce(c,Ge(e.clientWidth/e.clientHeight)).world;return a&&$t(a,p)?{world:new _e(c,a),message:""}:{world:p,message:a?"Сохранённая позиция недоступна. Вы у начала маршрута.":""}})},change(a,s,u,c){return o(a,u,c,p=>Ce(p,s))}}}var Ar=45e3,kr="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function ie(e,r){e.textContent!==r&&(e.textContent=r),e.hidden=r.length===0}function rn(e,r,n){let t=e.clientWidth||1,i=e.clientHeight||1,o=matchMedia("(pointer:coarse)").matches,a=r?n?512*288:o?1280*720:1920*1080:n||o?1920*1080:2880*1620,s=Math.min(4096/Math.max(t,i),Math.sqrt(a/(t*i)),Math.max(1,devicePixelRatio)*(r?1:1.55)),u=Math.max(1,Math.round(t*s)),c=Math.max(1,Math.round(i*s));e.width!==u&&(e.width=u),e.height!==c&&(e.height=c)}function Lr(){let e=L("#view"),r=L("#details"),n=L("#progress"),t=L("#begin"),i=L("#screen"),o=L("#hint"),a=L("#notice"),s=L("#needle"),u=L("#menu"),c=L("#top"),p=L("#commands"),d=L("#walk"),f=L("#retry"),l=L("#feedback"),b=L("#again"),m=null,h,g,x,E=!1,M=!0,P=!1,C=0,S=0,w="loading",_=0,k=0,y=0,R=-1e4,N=0,I=!1,O=!1,D=!1,K=null,Z="",le=!1;function he(){return w==="walking"&&!r.open&&!q.dialog.open&&m?m.current.world:null}function ae(){!m||!g||(g.save(m.current.world)||ie(L("#storage"),kr),P=!1,C=performance.now())}function Q(v,F){clearTimeout(S),x=F,b.hidden=!F,l.hidden=!v,L("#message").textContent=v,v&&!F&&(S=window.setTimeout(()=>Q(""),7600))}function rt(){A.clear(),cancelAnimationFrame(_),_=0,ie(o,""),ie(a,""),w==="walking"&&ae(),Q("")}function Ae(){if(m){if(w!=="walking"){q.menu.focus({preventScroll:!0});return}e.focus({preventScroll:!0}),k=performance.now(),R=-1e4,D=I,O=!1,I=!1,ie(a,m.current.world.notice),_=requestAnimationFrame(Y)}}let q=cr({available:()=>!!m&&!r.open,freeze:rt,select(v){m&&m.pending!==v&&(q.progress(v),m.select(v))},cancel:()=>m?.cancel(),resume:Ae});function ke(v){ie(o,v),N=performance.now()+4900}let A=Vt(e,L("#joystick"),{active:he,pause:se,map:()=>$(!0),hint:ke});function U(v){let F=v==="walking";w=v,document.body.dataset.mode=v,u.hidden=c.hidden=p.hidden=F,d.hidden=!F,L("#actions").hidden=v!=="ready"&&v!=="paused",L("#failure").hidden=v!=="error",L("#loading").hidden=v!=="loading",L("#begin span").textContent=v==="paused"||E?"Продолжить":"Начать прогулку",q.menu.disabled=v==="loading"||v==="error",L("#about").hidden=v==="loading"||v==="error",e.tabIndex=F?0:-1,F||(A.clear(),ie(a,""),ie(o,""),cancelAnimationFrame(_),_=0)}function z(v,F){rn(e,F,v.slow);let W=v.world.pose;v.draw.render(W,y),s.style.transform=`rotate(${-W.yaw}rad)`,w==="walking"&&ie(a,v.world.notice)}function B(v){K?.abort(),K=null,m?.dispose(),m=null,q.close(),Q(""),r.open&&r.close(),U("error");let F=v instanceof Error?v.message:"";L("#reason").textContent=/[А-Яа-яЁё]/.test(F)?F:"Не удалось открыть данные квартала. Проверьте комплект прогулки.",f.focus({preventScroll:!0})}function Y(v){_=0;let F=m?.current;if(!(!F||!he()))try{let W=Math.max(0,(v-k)/1e3);k=v;let ue=A.advance(F.world,W);ue&&(!l.hidden&&!x&&Q(""),R=v,O=!0,P=!0),P&&(v-R>400||v-C>=2e3)&&ae();let te=O||v-R<(F.slow?620:190),re=!F.slow&&F.world.pose.x>780;N<v&&!o.hidden&&ie(o,""),D||=ue||te!==I||re,D&&F.draw.available()&&(y+=Math.min(.1,W),z(F,te||re),O=!1,I=te,D=!1),_=requestAnimationFrame(Y)}catch(W){B(W)}}function J(){if(!m||w!=="ready"&&w!=="paused"||r.open||q.dialog.open)return;let v=w==="ready";A.clear(),M=!1,ae(),v&&Z&&Z===location.hash&&(history.replaceState(null,"",location.pathname+location.search),Z=""),U("walking"),Ae(),v&&ke(matchMedia("(pointer:coarse)").matches?"Слева ходьба, справа обзор":"Щёлкните по сцене для обзора мышью")}function se(){q.cancel();let v=m?.current;if(!(w!=="walking"||!v)){ae(),U("paused"),t.focus({preventScroll:!0});try{z(v,!1)}catch(F){B(F)}}}function $(v){if(!m||r.open||q.dialog.open)return;se();let F=m?.current;if(F){if(L("#history").hidden=v,L("#district").hidden=!v,L("#dialogTitle").textContent=v?"Карта квартала":"О реконструкции",v){let W=wt(h,F.world.year),ue=L("#mapStatus");ie(ue,""),dr(L("#plan"),F.scene,F.cover,F.world.pose,W),ur(L("#stops"),W,F.world.year,te=>{if(!(!r.open||!m||m.current!==F))try{let re=Ce(F.scene,te);if(!m.reposition(re.world)){ie(ue,"Не удалось показать это место. Вы остались в прежней точке.");return}r.close(),J(),Q(re.message)}catch(re){B(re)}})}r.showModal(),r.scrollTop=0}}async function V(){if(K||m)return;if(le){L("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}let v=new AbortController;K=v,U("loading"),n.value=0;let F=window.setTimeout(()=>v.abort(),Ar),W=null;try{let ue=Ie(e),te=await or(v.signal);v.signal.throwIfAborted(),h=te,q.configure(te),g=new je(te);let re=g.read();ie(L("#storage"),re.kind==="unavailable"?kr:"");let nt=re.kind==="candidate"?re.data:void 0,ot=Mr(e,te);n.value=7;let pe=lr(te,location.hash);Z=pe?location.hash:"";let At=ne=>{K===v&&(n.value=ne)},Be=pe?await ot.change(pe.year,pe.view,v.signal,At):await ot.initial(nt,v.signal,At);W=Be.visit,v.signal.throwIfAborted(),E=!pe&&!!nt&&(!Be.message||nt.world!==te.world),M=!pe&&!E,z(W,!1),W.draw.finish(),n.value=96,await document.fonts.ready;do await bt(v.signal),v.signal.throwIfAborted();while(!W.draw.available());if(ue.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");m=new Ze(W,{prepare(ne,we,be){let Ne=AbortSignal.any([be,AbortSignal.timeout(Ar)]);return ot.change(ne,we,Ne,Rr=>{Ne.aborted||q.progress(ne,Rr)})},nextFrame:bt,paint(ne){z(ne,!1),ne.draw.finish()},release:Mt,commit(ne,we){M=!1,I=!1,q.update(ne.world.year),ae(),q.close(),Q(we)},failed(ne,we){q.close();let be=we instanceof Error?we.message:"",Ne=be.startsWith("Прогулка обновилась")||be.startsWith("На участке нет")?be:be.includes("Повреждены данные")?"Файл не прошёл проверку.":be.includes("Связь")?"Проверьте подключение.":"Прежняя эпоха остаётся доступной.";Q(`Не удалось открыть ${ne} год. ${Ne}`,ne)}}),q.update(W.world.year),W=null,pe?Q(Be.message||pe.name):re.kind==="invalid"?Q("Сохранение повреждено или устарело. Вы у начала маршрута."):Q(Be.message),n.value=100,U("ready")}catch(ue){W&&Mt(W),K===v&&B(v.signal.aborted?new Error("Время загрузки вышло. Проверьте локальный сервер."):ue)}finally{clearTimeout(F),K===v&&(K=null)}}t.addEventListener("click",J),f.addEventListener("click",V),L("#pause").addEventListener("click",se),L("#map").addEventListener("click",()=>$(!0)),L("#quickMap").addEventListener("click",()=>$(!0)),L("#about").addEventListener("click",()=>$(!1)),L("#close").addEventListener("click",()=>r.close()),xt(r,()=>r.close()),L("#dismiss").addEventListener("click",()=>Q("")),b.addEventListener("click",()=>{x&&q.select(x)}),i.hidden=!document.fullscreenEnabled,i.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{i.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let v=!!document.fullscreenElement,F=v?"Выйти из полноэкранного режима":"На весь экран";i.title=F,i.setAttribute("aria-label",F),L("#screen use").setAttribute("href",v?"#shrink":"#expand")}),e.addEventListener("webglcontextlost",v=>{v.preventDefault(),le=!0,B(new Error("Браузер потерял графический контекст. Дождитесь восстановления и повторите запуск."))}),e.addEventListener("webglcontextrestored",()=>{le=!1,L("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let ge=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(ge),ge=requestAnimationFrame(()=>{let v=m?.current;if(v)try{if(w==="ready"&&M&&!q.dialog.open){let F=Ge(e.clientWidth/e.clientHeight),W=v.world.pose;v.world.look(F.yaw-W.yaw,F.pitch-W.pitch)}z(v,I&&w==="walking")}catch(F){B(F)}})}),V(),()=>m?.current.world}Lr();
