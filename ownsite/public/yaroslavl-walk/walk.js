var _t={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},pn=Object.keys(_t),Y=class extends Error{code;phase;meta;constructor(r,n,t={},i=_t[r]){super(i),this.code=r,this.phase=n,this.meta=t}};function me(e,r,n,t={}){return e instanceof Y?(e.meta={...t,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new Y("TIMEOUT",n,t):new Y(r,n,t)}function It(e,r,n){let t=e.status,i={asset:r,status:t,expectedVersion:n.slice(0,16)};if(t!==200)throw new Y(t===410?"HTTP_410":t===404?"HTTP_404":"HTTP_OTHER","fetch",i);if(!e.body)throw new Y("FETCH","fetch",i);if(e.headers.get("content-type")?.includes("text/html"))throw new Y("MIME","fetch",i);if(/\.(gz|bin)$/.test(r)&&e.headers.has("content-encoding"))throw new Y("GZIP_STREAM","unpack",i);return e.body}function Dt(e){let r=n=>{throw new Y(n,"capabilities")};globalThis.isSecureContext||r("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||r("CRYPTO"),globalThis.DecompressionStream||r("GZIP_API"),globalThis.createImageBitmap||r("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&r("STREAM_API"),e&&!AbortSignal.any&&r("ABORT_ANY")}function zt(e){let r=document.getElementById("launch-help"),n=r?.dataset.build??null,t=document.querySelectorAll("a[data-check]"),i=performance.now(),o=!1,a=null,s=null,l=!1;if(document.documentElement.dataset.client="started",r){delete r.dataset.problem;let m=r.querySelector("button");m&&(m.hidden=!0);let d=r.querySelector("span");d&&(d.textContent="Долго загружается?")}function c(m,d){let f=d?.meta,u={route:e,build:n,phase:m,code:d?.code??null,asset:f?.asset??null,expectedVersion:f?.expectedVersion??null,status:f?.status??null,elapsedMs:Math.round(performance.now()-i),bytes:f?.bytes??null,year:a,restored:s,firstFrame:o};for(let b of t)b.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(u))}return c("script"),{begin(m){i=performance.now(),o=!1,a=m??null,s=null,r&&(r.hidden=!1),c("capabilities")},stage(m){c(m)},scene(m,d=!1){a=m,s=d,c("fetch")},ready(m){o&&a===m&&!l||(l=!1,o=!0,a=m,r&&(r.hidden=!0),c("ready"))},fail(m,d){l=!0,d!==void 0&&(a=d),c(m.phase,m);let f=m.meta.asset;return m.message+" ["+m.code+(f?" · "+f:"")+"]"}}}var ee=[1911,1962,2026],xe=ee[0];function ge(e){return ee.some(r=>r===e)}function Me(e,r){return typeof e=="number"&&Object.hasOwn(r.calendar,e)}var Fe=["masonry","land","grove","meadow","water","sky"],K=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Bt=["cover","reflection","landlight","walls"],we=e=>Bt.some(r=>r===e),Ur=[...K.filter(e=>!we(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Or=["mesh.bin.gz","scene.json",...Bt.map(e=>`${e}.webp`)],Hr=["placements.json.gz","survey.json"];function Pe(e,r){return e===xe?r:`${e}-${r}`}function ct(e,r){return we(r)?Pe(e,`${r}.webp`):`${r}.webp`}var Nt=[...Ur,...ee.flatMap(e=>Or.map(r=>Pe(e,r)))],$r=[...Nt,...ee.flatMap(e=>Hr.map(r=>Pe(e,r)))];function lt(e,r){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&r==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var ut="cal-leaves.bin.gz";function dt(e){return[e.plan,e.ground,ut,...e.maps,...e.layers]}function Ct(e){return e===null||H(e)&&j(e.id)&&he(e.x)&&he(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function Wr(e,r){return H(e)&&j(e.terrain,1010,r)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(n=>typeof n=="string"&&/^cal-paint-\d{4}\.webp$/.test(n))&&he(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(n=>typeof n=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(n))&&new Set(e.layers).size===e.layers.length&&j(e.objects,1,1e4)&&pe(e.selection)&&Ct(e.landmark)&&Ct(e.belfry)&&typeof e.chambers=="boolean"}function M(e,r){if(!e)throw new Error(`Повреждены данные участка (${r}).`)}function H(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function j(e,r=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=r&&e<=n}function he(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function q(e,r){return Array.isArray(e)&&e.length===r&&e.every(he)}function pe(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function Ut(e){return q(e,4)&&e[0]<e[2]&&e[1]<e[3]}function Ot(e,r="local"){let n=H(e)&&lt(e.world,e.catalogue);M(H(e)&&e.format===3&&pe(e.baked)&&pe(e.chronology)&&pe(e.release)&&pe(e.world)&&pe(e.catalogue)&&q(e.years,n?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((l,c,m)=>Number.isInteger(l)&&(!c||l>m[c-1]))&&H(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&H(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&Ut(e.zone.bounds)&&H(e.editions)&&Object.keys(e.editions).length===ee.length&&H(e.files),"манифест");let t=new Set(r==="web"?Nt:$r),i=e.sites;if(e.gardens!==void 0){M(!n&&H(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[l,c,m,d]=e.zone.bounds;for(let[f,u]of Object.entries(e.gardens))M(/^green-[a-z0-9-]{1,48}$/.test(f)&&H(u)&&typeof u.name=="string"&&u.name.trim()!==""&&u.name.length<=180&&j(u.start,1010,2026)&&j(u.end,u.start+1,2027)&&q(u.view,4)&&u.view[0]>=l&&u.view[0]<=m&&u.view[1]>=c&&u.view[1]<=d&&Math.abs(u.view[2])<=180&&Math.abs(u.view[3])<=60,"точка осмотра сада")}let o=new Set,a=new Set;if(n)M(i===void 0,"предыдущий каталог");else{M(H(i)&&Object.keys(i).length===9,"памятники Стрелки");for(let[l,c]of Object.entries(i))M(/^[a-z0-9-]{1,60}$/.test(l)&&H(c)&&j(c.id)&&!o.has(c.id)&&typeof c.name=="string"&&c.name.trim().length>0&&c.name.length<=240,"запись каталога"),o.add(c.id)}for(let l of e.years){let c=e.calendar[l];if(M(Wr(c,l),`календарь ${l}`),n)M(c.strelka===void 0,"предыдущий календарь");else{let m=c.strelka;M(Array.isArray(m)&&m.length<=o.size&&new Set(m).size===m.length&&m.every(d=>typeof d=="string"&&H(i)&&Object.hasOwn(i,d)&&c.layers.includes(`cal-model-${d}.bin.gz`)),`маршрут ${l}`);for(let d of m)a.add(d)}for(let m of dt(c))t.add(m)}M(a.size===o.size,"пропуски в маршруте");let s=new Set;for(let l of ee){let c=e.editions[l],m=e.calendar[l];M(H(c)&&c.scene===Pe(l,"scene.json")&&c.geometry===Pe(l,"mesh.bin.gz")&&H(m)&&c.terrain===m.terrain&&pe(c.light)&&!s.has(c.light),`эпоха ${l}`),s.add(c.light)}for(let l of t){let c=e.files[l];M(H(c)&&pe(c.sha256)&&j(c.bytes,1,16777216),l)}return M(Object.keys(e.files).length===t.size,"набор файлов"),e}function ft(e,r){return H(e)&&he(e.x)&&he(e.z)&&he(e.pitch)&&e.pitch>0&&j(e.width,2,2048)&&j(e.depth,2,2048)&&e.x<=r[0]&&e.z<=r[1]&&e.x+(e.width-1)*e.pitch>r[2]&&e.z+(e.depth-1)*e.pitch>r[3]&&q(e.samples,e.width*e.depth)}function mt(e){if(!H(e)||!j(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&q(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let t of e.opaque)if(!q(t,6)||t[4]>=t[5]||Math.hypot(t[0]-t[2],t[1]-t[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let r=0,n=e.points;for(let t=0;t<n.length;t++){let i=n[t],o=n[(t+1)%n.length];if(!q(i,2)||!q(o,2)||i[0]===o[0]&&i[1]===o[1])return!1;r+=i[0]*o[1]-o[0]*i[1]}return r>1e-5}function Ye(e){if(!H(e)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!Fe.some(n=>e.pass===n)||!j(e.start,0)||!j(e.length)||e.start%3!==0||e.length%3!==0||!j(e.offset,0)||!j(e.count)||!q(e.box,6))return!1;let r=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||r[1]<=0)?!1:r[0]<=r[3]&&r[1]<=r[4]&&r[2]<=r[5]}function Ve(e,r=xe){M(H(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===r&&(!("selection"in e)||pe(e.selection))&&(!("probe"in e)||q(e.probe,3))&&Ut(e.bounds)&&j(e.byteLength,16,64*1024*1024),"версия и границы"),M(ft(e.heights,e.bounds),"рельеф"),M(q(e.cover,5)&&e.cover[2]>0&&j(e.cover[3],2,4096)&&j(e.cover[4],2,4096)&&q(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&q(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),M(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(mt),"препятствия"),M(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(Ye),"пакеты геометрии");let n=e.draws;return M(Fe.every(t=>n.some(i=>i.pass===t)),"слои квартала"),e}function Xe(e,r){M(e.byteLength===r.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);M(n.getUint32(0,!1)===1498886193,"YW01");let t=n.getUint32(4,!0),i=n.getUint32(8,!0),o=n.getUint32(12,!0);M(t>0&&i>0&&i%3===0&&o>0&&16+t*24+i*4+o*32===e.byteLength,"раскладка буферов");let a=new Float32Array(e,16,t*3),s=new Int8Array(e,16+t*12,t*4),l=new Uint8Array(e,16+t*16,t*4),c=new Uint16Array(e,16+t*20,t*2),m=new Uint32Array(e,16+t*24,i),d=new Float32Array(e,16+t*24+i*4,o*8);for(let f=0;f<a.length;f++)M(he(a[f]),"координаты");for(let f=3;f<s.length;f+=4)M(s[f]>=0&&s[f]<=17,"материал");for(let f=0;f<m.length;f++)M(m[f]<t,"индексы");for(let f=0;f<d.length;f++)M(he(d[f])&&(f%8<4||d[f]>0),"экземпляры");for(let f of r.draws)M(f.start+f.length<=i&&f.offset+f.count<=o,"диапазоны");return{xyz:a,normals:s,paint:l,uv:c,indices:m,instances:d}}var ae=Math.PI/180,Ge=.115,qe=1500,je=Math.tan(60*ae/2);function $t(e,r){let{x:n,y:t,z:i,yaw:o,pitch:a}=e,s=Math.cos(o),l=Math.sin(o),c=Math.cos(a),m=Math.sin(a),d=[l*c,m,-s*c],f=[s,0,l],u=[-l*m,c,s*m],b=new Float32Array(16);for(let p=0;p<3;p++)b[p*4]=f[p]/(je*r),b[p*4+1]=u[p]/je,b[p*4+2]=d[p]*(qe+Ge)/(qe-Ge),b[p*4+3]=d[p],f[p]*=je*r,u[p]*=je;return b[14]=-2*Ge*qe/(qe-Ge),{eye:[n,t,i],right:f,up:u,forward:d,clip:b}}function Ht(e,r){let n=r.clip,t=r.eye;for(let i=0;i<3;i++)for(let o=-1;o<=1;o+=2){let a=n[3]+o*n[i],s=n[7]+o*n[4+i],l=n[11]+o*n[8+i];if((e[a>0?3:0]-t[0])*a+(e[s>0?4:1]-t[1])*s+(e[l>0?5:2]-t[2])*l+o*n[12+i]<-.05)return!1}return!0}function _e(e,r){let n=Math.max(e[0]-r[0],0,r[0]-e[3]),t=Math.max(e[2]-r[2],0,r[2]-e[5]);return n*n+t*t}function Yr(e,r,[n,t,i,o,a,s]){let l=i-n,c=o-t,m=l*l+c*c,d=(r[2]-t)*l-(r[0]-n)*c;if(d*d<.4**2*m)return!1;for(let f=0;f<4;f++){let u=e[f&1?3:0],b=e[f&2?5:2],p=(b-t)*l-(u-n)*c;if(d*p>=0)return!1;let h=d/(d-p),g=(r[0]+h*(u-r[0])-n)*l+(r[2]+h*(b-r[2])-t)*c;if(g<=0||g>=m||r[1]+h*(e[1]-r[1])<=a||r[1]+h*(e[4]-r[1])>=s)return!1}return!0}var ve={width:768,height:432};function Wt(e,r,n=[]){let t={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let i of e){let[o,a,s,l,c,m]=i.box;i.pass==="masonry"&&a<0&&c>0&&Ht([o,-c,s,l,0,m],r)&&t.mirror.push(i),!(i.pass==="meadow"&&_e(i.box,r.eye)>54**2)&&(i.pass==="sky"||Ht(i.box,r)&&!n.some(d=>Yr(i.box,r.eye,d)))&&t[i.pass].push(i)}t.water.length||(t.mirror.length=0);for(let i of Object.values(t))i.sort((o,a)=>_e(o.box,r.eye)-_e(a.box,r.eye));return t}var Yt=Array.from({length:12},(e,r)=>{let n=.32/Math.cos(Math.PI/12);return[n*Math.cos(r*Math.PI/6),n*Math.sin(r*Math.PI/6)]}),Vr=.0075;function fe(e,r,n){let t=(r-e.x)/e.pitch,i=(n-e.z)/e.pitch,o=Math.floor(t),a=Math.floor(i);if(!Number.isFinite(t)||!Number.isFinite(i)||o<0||a<0||o+1>=e.width||a+1>=e.depth)return null;let s=t-o,l=i-a,c=a*e.width+o,m=e.samples,d=(1-Math.max(s,l))*m[c]+Math.min(s,l)*m[c+e.width+1]+Math.abs(s-l)*m[c+(s>l?1:e.width)];return Number.isFinite(d)?d:null}function Xr(e,r,n){let t=!1,i=Number.POSITIVE_INFINITY,o=0,a=0,s=e.at(-1);for(let l of e){let c=l[0]-s[0],m=l[1]-s[1];s[1]>n!=l[1]>n&&r<s[0]+c*(n-s[1])/m&&(t=!t);let d=Math.max(0,Math.min(1,((r-s[0])*c+(n-s[1])*m)/(c*c+m*m))),f=r-(s[0]+d*c),u=n-(s[1]+d*m),b=f*f+u*u;b<i&&(i=b,o=f,a=u),s=l}return{inside:t,distance:Math.sqrt(i),dx:o,dz:a,needed:.32}}function pt(e,r,n){if("points"in e)return Xr(e.points,r,n);let[t,i,o]=e.circle,a=r-t,s=n-i,l=Math.hypot(a,s);return{inside:l<o,distance:l,dx:a,dz:s,needed:.32+o}}function Gr(e){if("circle"in e){let[t,i,o]=e.circle;return[t-o,i-o,t+o,i+o]}let r=e.points.map(t=>t[0]),n=e.points.map(t=>t[1]);return[Math.min(...r),Math.min(...n),Math.max(...r),Math.max(...n)]}function Vt(e,r){return`${e},${r}`}function Ke(e,r,n){return Math.max(r,Math.min(e,n))}var Ie=class{grid;area;#e=new Map;constructor(r,n,t){this.grid=r,this.area=n;for(let i of t){let[o,a,s,l]=Gr(i);for(let c=Math.floor((o-.32)/8);c<=Math.floor((s+.32)/8);c++)for(let m=Math.floor((a-.32)/8);m<=Math.floor((l+.32)/8);m++){let d=Vt(c,m),f=this.#e.get(d)??[];f.push(i),this.#e.set(d,f)}}}#t(r,n){return this.#e.get(Vt(Math.floor(r/8),Math.floor(n/8)))??[]}distanceToEdge(r,n){let[t,i,o,a]=this.area;return Math.min(r-t,n-i,o-r,a-n)-.32}support(r,n){if(this.distanceToEdge(r,n)<-1e-8)return"edge";let t=fe(this.grid,r,n);if(t===null)return"unknown";if(t<=.045)return"water";for(let[i,o]of Yt){let a=fe(this.grid,r+i,n+o);if(a===null)return"unknown";if(a<=.045)return"water";if(Math.abs(a-t)>.347)return"slope"}return{x:r,z:n,level:t}}#r(r,n){let t=this.support(r,n);if(typeof t=="string")return t;for(let i of this.#t(r,n)){let o=pt(i,r,n);if(o.inside||o.distance<o.needed-1e-7)return"wall"}return t}safe(r,n){let t=this.#r(r,n);return typeof t=="string"?null:t}#n(){let{samples:r,width:n,pitch:t}=this.grid,i=0,o=0,a=-1/0;for(let s=0;s<r.length;s++){let l=r[s];if(!Number.isFinite(l))return null;a=Math.max(a,l),s%n>0&&(i=Math.max(i,Math.abs(l-r[s-1]))),s>=n&&(o=Math.max(o,Math.abs(l-r[s-n])))}return a>.045?Math.hypot(i,o)/t:null}#o(r,n,t,i){for(let s of this.#t(r,n)){let l=pt(s,r,n);if((l.inside&&"points"in s?-l.distance:l.distance)+t<l.needed-1e-7)return!0}let o=t*i,a=fe(this.grid,r,n);if(a===null)return!1;if(a+o<=.045)return!0;for(let[s,l]of Yt){let c=fe(this.grid,r+s,n+l);if(c!==null&&(c+o<=.045||Math.abs(c-a)>.347+2*o))return!0}return!1}landing(r,n){if(!Number.isFinite(r)||!Number.isFinite(n))return{kind:"blocked"};let t=this.#r(r,n);if(typeof t!="string")return{kind:"kept",foot:t};let i=this.#n(),[o,a,s,l]=this.area;if(i===null||s-o<2*.32||l-a<2*.32)return{kind:"blocked"};let c=null,m=1/0,d=(u,b)=>{let p=(u-r)**2+(b-n)**2;if(p>m+1e-10)return!1;let h=this.safe(u,b);return h?((!c||p<m-1e-10||Math.abs(p-m)<=1e-10&&(u<c.x||u===c.x&&b<c.z))&&(c=h,m=p),!0):!1},f=(u,b,p,h)=>{let g=Ke(r,u,p),y=Ke(n,b,h);if((g-r)**2+(y-n)**2>m+1e-10||d(g,y))return;let v=(u+p)*.5,E=(b+h)*.5,P=Math.hypot(p-u,h-b);if(!this.#o(v,E,P*.5,i)){if(d(v,E),P<=Vr){d(u,b),d(p,b),d(u,h),d(p,h),d(v,y),d(g,E);return}p-u>=h-b?(r<=v&&f(u,b,v,h),f(v,b,p,h),r>v&&f(u,b,v,h)):(n<=E&&f(u,b,p,E),f(u,E,p,h),n>E&&f(u,b,p,E))}};return f(o+.32,a+.32,s-.32,l-.32),c?{kind:"moved",foot:c,reason:t}:{kind:"blocked"}}#i(r,n,t){let[i,o,a,s]=this.area,l=Ke(r.x+n,i+.32,a-.32),c=Ke(r.z+t,o+.32,s-.32),m=l!==r.x+n||c!==r.z+t?"edge":null,d;for(let u=0;u<4;u++){let b=!1;for(let p of this.#t(l,c)){let h=pt(p,l,c);if(h.distance>=h.needed&&!h.inside)continue;if(d=p.id,m="wall",h.inside||h.distance<1e-9)return{...r,limit:m,object:d};let g=(h.needed-h.distance+1e-6)/h.distance;l+=h.dx*g,c+=h.dz*g,b=!0;break}if(!b)break}let f=this.#r(l,c);return typeof f=="string"?{x:r.x,z:r.z,level:r.level,limit:m??f,object:d}:Math.abs(f.level-r.level)>.0625*1.04||Math.hypot(l-r.x,c-r.z)>Math.hypot(n,t)+1e-4?{x:r.x,z:r.z,level:r.level,limit:"slope"}:{...f,limit:m,object:d}}move(r,n,t){let i=Math.hypot(n,t);if(!Number.isFinite(i)||i>2)throw new RangeError("Недопустимый шаг");let o=Math.max(1,Math.ceil(i/.0625)),a={x:r.x,z:r.z,level:r.level,limit:null};for(let s=0;s<o;s++)a=this.#i(a,n/o,t/o);return a}};var Je={x:775,z:379,yaw:-52*ae,pitch:8.5*ae};function Qe(e){let r=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...Je,yaw:Je.yaw+r*18*ae,pitch:Je.pitch-r*4*ae}}var jr=2.16,Kr=.24,Ce=.0021,De=83*ae;function Ze(e,r,n,t,i){return Number(e.has(r)||t!==void 0&&e.has(t))-Number(e.has(n)||i!==void 0&&e.has(i))}function Gt(e){return{straight:Ze(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:Ze(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:Ze(e,"KeyL","KeyJ"),tilt:Ze(e,"KeyI","KeyK")}}function Xt(e){return Math.max(-De,Math.min(De,e))}var ze=class{year;ground;#e;#t;#r;#n=null;#o;constructor(r,n=Je){this.ground=new Ie(r.heights,r.bounds,r.barriers);let t=this.ground.safe(n.x,n.z);if(!t||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=r.year,this.#e=t,this.#t=n.yaw,this.#r=Xt(n.pitch)}get pose(){let{x:r,z:n,level:t}=this.#e;return{x:r,z:n,y:t+1.7,yaw:this.#t,pitch:this.#r}}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:r,z:n}=this.#e;return this.ground.distanceToEdge(r,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(r,n){if(!Number.isFinite(r)||!Number.isFinite(n))return;let t=this.#t+r;this.#t=Math.atan2(Math.sin(t),Math.cos(t)),this.#r=Xt(this.#r+n)}step(r,n){if(!Number.isFinite(n)||n<=0)return;let{side:t,straight:i,turn:o,tilt:a}=r,s=Math.min(n,Kr);if((o||a)&&this.look(o*s*1.52,a*s*1.28),!t&&!i)return;let l=s*jr/Math.max(1,Math.hypot(t,i)),c=Math.sin(this.#t),m=Math.cos(this.#t),d=this.ground.move(this.#e,(c*i+m*t)*l,(-m*i+c*t)*l);this.#e=d,this.#n=d.limit,this.#o=d.object}};function qt(e,r){let t=new Ie(e.heights,e.bounds,e.barriers).landing(r.x,r.z);if(t.kind==="blocked")return t;let{x:i,z:o}=t.foot,a=new ze(e,{x:i,z:o,yaw:r.yaw,pitch:r.pitch});return{...t,world:a}}var jt="yaroslavl-walk:strelka";function Kt(e,r){return`terrain/${e.calendar[r].terrain}`}function Zt(e,r){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,t=lt(n.world,n.catalogue)&&!!r.sites,i=!!r.gardens&&n.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&n.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",[o,a,s,l]=t?[628,205,944,382]:r.zone.bounds,c=(m,d,f)=>typeof m=="number"&&Number.isFinite(m)&&m>=d&&m<=f;return Object.keys(n).length===13&&n.version===1&&(t||i||n.world===r.world&&n.catalogue===r.catalogue)&&n.zone===r.zone.name&&n.coordinates===1&&n.axes===r.zone.axes&&Me(n.year,r)&&(!t||![1902,1919,2014].includes(n.year))&&n.support===Kt(r,n.year)&&c(n.x,o,s)&&c(n.z,a,l)&&c(n.level,-100,1e3)&&c(n.yaw,-Math.PI,Math.PI)&&c(n.pitch,-De,De)}function Zr(e,r){let{x:n,z:t,yaw:i,pitch:o}=e.pose,a=e.ground.safe(n,t);if(!a)throw new Error("Позиция не подтверждена.");let s={version:1,world:r.world,catalogue:r.catalogue,zone:r.zone.name,coordinates:1,axes:r.zone.axes,year:e.year,x:n,z:t,support:Kt(r,e.year),level:a.level,yaw:i,pitch:o};if(!Zt(s,r))throw new Error("Недопустимая позиция.");return s}function Jt(e,r){if(r.year!==e.year)return!1;let n=r.ground.safe(e.x,e.z);return n!==null&&Math.abs(n.level-e.level)<1e-5}var et=class{#e;#t;#r;#n=!1;constructor(r,n=()=>window.localStorage){this.#e=n,this.#t=r}read(){if(this.#n)return{kind:"unavailable"};let r;try{r=this.#e().getItem(jt)}catch{return this.#n=!0,{kind:"unavailable"}}if(r===null)return{kind:"empty"};if(!r||r.length>2048)return{kind:"invalid"};try{let n=JSON.parse(r);return Zt(n,this.#t)?(this.#r=r,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(r){if(this.#n)return!1;let n=JSON.stringify(Zr(r,this.#t));if(n===this.#r)return!0;try{return this.#e().setItem(jt,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};function Jr(e,r,n){let t=Math.hypot(e,r),i=Math.min(t,n),o=Math.max(0,(i/n-.13)/(1-.13)),a=t>0?1/t:0;return{x:i*e*a,y:i*r*a,side:o*e*a,straight:-o*r*a}}var ht={x:0,y:0,side:0,straight:0},gt=class{#e;#t;#r=1;#n=ht;get ids(){return[this.#t,this.#e].flatMap(r=>r?[r.id]:[])}get steering(){return this.#n}get stick(){return this.#e}begin(r,n,t){if(this.ids.includes(r.id))return!1;if(r.x<n*.5){if(this.#e||t.radius<=0)return!1;let i=Math.hypot(r.x-t.x,r.y-t.y)<=t.radius*1.64;this.#e=i?{id:r.id,x:t.x,y:t.y}:r,this.#r=t.radius,this.move(r)}else{if(this.#t)return!1;this.#t=r}return!0}move(r){if(this.#e?.id===r.id&&(this.#n=Jr(r.x-this.#e.x,r.y-this.#e.y,this.#r)),this.#t?.id!==r.id)return;let n=r.x-this.#t.x,t=r.y-this.#t.y;if(!(Math.hypot(n,t)<.45))return this.#t=r,{dx:n,dy:t}}end(r){this.#e?.id===r&&(this.#n=ht,this.#e=void 0),this.#t?.id===r&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#n=ht}};function Qt(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function er(e,r,n){let t=new gt,i=r.querySelector(".thumb");if(!i)throw new Error("Не найден джойстик.");let o=()=>{let{x:m,y:d}=t.steering;i.style.transform=`translate(${m}px, ${d}px)`,r.toggleAttribute("data-held",!!t.stick),t.stick||r.style.removeProperty("transform")};function a(m){document.body.dataset.touch="true";let d=r.getBoundingClientRect(),f=d.x+d.width/2,u=d.y+d.height/2;if(t.begin(Qt(m),e.clientWidth,{x:f,y:u,radius:d.width*.31})){if(t.stick?.id===m.pointerId){let b=t.stick;r.style.transform=`translate(${b.x-f}px,${b.y-u}px)`,o()}e.setPointerCapture(m.pointerId)}}function s(m){let d=t.move(Qt(m));if(d){let f=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));n(d.dx*f,-d.dy*f*.82)}else t.stick?.id===m.pointerId&&o()}function l(m){let d=t.stick?.id===m.pointerId;t.end(m.pointerId),d&&o()}function c(){let m=t.ids;t.clear(),o();for(let d of m)e.hasPointerCapture(d)&&e.releasePointerCapture(d)}return{begin:a,move:s,end:l,clear:c,axes:()=>t.steering}}var Qr=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function tr(e,r,n){let t=new Set,i=null,o=!1,a=!1,s=null,l=er(e,r,(u,b)=>{let p=n.active();p&&(p.look(u,b),o=!0,n.hint(""))}),c=()=>{t.clear(),l.clear(),i&&e.hasPointerCapture(i.id)&&e.releasePointerCapture(i.id),i=null,s=null,o=!1,a=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",u=>{if(!(!n.active()||u.metaKey||u.ctrlKey||u.altKey)){if(u.code==="Escape"||u.code==="KeyP"){u.preventDefault(),n.pause();return}if(u.code==="KeyM"&&!u.repeat){u.preventDefault(),n.map();return}Qr.has(u.code)&&(u.preventDefault(),u.repeat||t.add(u.code))}}),document.addEventListener("keyup",u=>t.delete(u.code)),window.addEventListener("blur",n.pause),screen.orientation?.addEventListener("change",c),matchMedia("(orientation: portrait)").addEventListener("change",c),window.addEventListener("pagehide",n.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&n.pause()}),e.addEventListener("touchstart",u=>{u.cancelable&&n.active()&&u.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",u=>{if(!(!n.active()||u.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),u.pointerType==="touch"){l.begin(u),n.hint("");return}e.setPointerCapture(u.pointerId),i={id:u.pointerId,x:u.clientX,y:u.clientY,moved:!1}}});let m=()=>{n.active()&&n.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",u=>{if(u.pointerType==="touch"){l.end(u);return}if(!i||i.id!==u.pointerId)return;let b=!i.moved;if(i=null,!n.active()||!b||u.pointerType!=="mouse")return;if(!e.requestPointerLock){m();return}let p={x:u.clientX,y:u.clientY};s=p;let h=()=>{s===p&&(s=null,m())};try{e.requestPointerLock()?.catch(h)}catch{h()}});function d(u){u.pointerType==="touch"?l.end(u):i?.id===u.pointerId&&(i=null)}e.addEventListener("pointercancel",d),e.addEventListener("lostpointercapture",d),document.addEventListener("pointerlockerror",()=>{s&&(s=null,m())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!n.active()||!s){document.exitPointerLock();return}a=!0,i=null,n.hint("")}else a&&(a=!1,n.pause())}),document.addEventListener("mousemove",u=>{let b=n.active();if(b&&document.pointerLockElement===e&&a){if(!u.movementX&&!u.movementY)return;if(s){let{x:p,y:h}=s;if(s=null,u.movementX===-p&&u.movementY===-h)return}b.look(u.movementX*Ce,-u.movementY*Ce),o=!0}}),e.addEventListener("pointermove",u=>{let b=n.active();if(u.pointerType==="touch"){b&&l.move(u);return}if(!b||!i||i.id!==u.pointerId||document.pointerLockElement===e)return;let p=u.clientX-i.x,h=u.clientY-i.y;!i.moved&&Math.hypot(p,h)<3||(b.look(p*Ce,-h*Ce),i={id:u.pointerId,x:u.clientX,y:u.clientY,moved:!0},o=!0,n.hint(""))});function f(u,b){let p=Gt(t),{side:h,straight:g}=l.axes();p.side+=h,p.straight+=g,u.step(p,b);let y=o||t.size>0||h!==0||g!==0;return o=!1,y}return{advance:f,clear:c}}var en=new TextDecoder("utf-8",{fatal:!0});function Ae(e){try{return JSON.parse(en.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function Be(e,r,n){let t={asset:n,expectedVersion:r.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==r.bytes)throw new Y("SIZE","integrity",t);let i=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new Y("CRYPTO","integrity",t)})):(void 0)(new Uint8Array(e));if(Array.from(i,a=>a.toString(16).padStart(2,"0")).join("")!==r.sha256)throw new Y("HASH","integrity",t);return e}async function bt(e,r){let n=new Uint8Array(r),t=e.getReader(),i=0;try{for(;;){let o=await t.read();if(o.done)break;if(i+o.value.byteLength>r)throw await t.cancel(),new Y("SIZE","integrity",{bytes:i+o.value.byteLength});n.set(o.value,i),i+=o.value.byteLength}}finally{t.releaseLock()}return i===r?n.buffer:n.slice(0,i).buffer}async function rr(e,r){return bt(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),r)}var nr=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],tt=nr.length,or=/^[a-z0-9_-]{1,60}$/,yt=[586,16,400,512];async function ir(e,r,n,t){M(H(e)&&e.era===n.terrain&&q(e.bounds,4)&&e.bounds.every((d,f)=>d===t[f])&&ft(e.heights,t)&&q(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&q(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(mt),"план местности");let i=[],o=new Set,a=e.growth;M(a===void 0||H(a),"посадки");let s=a&&Object.hasOwn(a,r)?a[r]:{};M(H(s),"посадки этого года");let l=new Map;for(let[d,f]of Object.entries(s))M(/^[1-9]\d{0,8}$/.test(d)&&typeof f=="number"&&f>=.45&&f<1,"размер посадки"),l.set(Number(d),f);let c=0;for(let d of e.entries){M(Array.isArray(d)&&d.length===6,"размещение");let[f,u,b,p,h,g]=d;if(M(Number.isInteger(f)&&f>c&&f<=4294967295&&typeof u=="string"&&or.test(u)&&Number.isInteger(b)&&Number.isInteger(p)&&b<p&&q(h,tt)&&h.slice(4,8).every(y=>y>0)&&(g===null||H(g)),"объект календаря"),c=f,!(r<b||r>=p)){if(g!==null){if(M(!l.has(f),"посадка не может перемещаться"),!Object.hasOwn(g,r))continue;let y=g[r];M(q(y,2),"положение на реке");let v=h.slice();v[0]=y[0],v[2]=y[1],i.push({id:f,key:u,transform:v})}else if(l.has(f)){M(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(u),"вид посадки");let y=h.slice(),v=l.get(f)??1;for(let E=4;E<=6;E++)y[E]*=v;i.push({id:f,key:u,transform:y})}else i.push({id:f,key:u,transform:h});o.add(f)}}M(i.length===n.objects,"число объектов");for(let d of l.keys())M(o.has(d),"посадка вне своего интервала");let m=new DataView(new ArrayBuffer(i.length*4));for(let[d,{id:f}]of i.entries())m.setUint32(d*4,f,!0);await Be(m.buffer,{bytes:m.byteLength,sha256:n.selection},"состав квартала");for(let d of[n.landmark,n.belfry])d&&M(i.some(f=>f.id===d.id&&f.key===d.key&&f.transform[0]===d.x&&f.transform[2]===d.z),"ориентир");return M(n.chambers===i.some(d=>d.key==="chambers"),"палаты"),{active:i,heights:e.heights,bounds:t,barriers:e.barriers.filter(d=>o.has(d.id)).map(d=>{let f=l.get(d.id);if(f===void 0)return d;M("circle"in d,"ствол посадки");let[u,b,p]=d.circle;return{id:d.id,circle:[u,b,p*f]}}),sun:e.sun,cover:e.texture}}function ar(e){M(e.byteLength>=20,"заголовок слоя");let r=new DataView(e).getUint32(0,!0);M(r>0&&r<=128*1024&&r+20<=e.byteLength,"описание слоя");let n=Ae(e.slice(4,4+r));M(H(n)&&H(n.entries)&&Array.isArray(n.draws)&&n.draws.every(Ye),"пакет моделей");let t=new Map,i=n.draws.slice();for(let[a,s]of Object.entries(n.entries)){let l=Array.isArray(s)?s:[s];M(or.test(a)&&l.length>0&&l.every(Ye),"шаблон объекта"),t.set(a,l),i.push(...l)}M(i.length>0&&i.every(a=>!a.cull&&!a.omitFromProbe&&a.count===1&&a.offset===0),"группы слоя");let o=e.slice(4+r);return{base:n.draws,prototypes:t,mesh:Xe(o,{draws:i,byteLength:o.byteLength})}}function tn(e,r,n){let[t,i,o,a,s,l,c]=n,m=Math.cos(a),d=Math.sin(a),f=n[11],u=(r[0]+r[3])*s*.5,b=(r[2]+r[5])*c*.5,p=(r[3]-r[0])*s*.5,h=(r[5]-r[2])*c*.5,g=t+m*u+d*b,y=o-d*u+m*b,v=Math.abs(m)*p+Math.abs(d)*h,E=Math.abs(d)*p+Math.abs(m)*h;e[0]=Math.min(e[0],g-v),e[1]=Math.min(e[1],i+r[1]*l+u*f-Math.abs(f)*p),e[2]=Math.min(e[2],y-E),e[3]=Math.max(e[3],g+v),e[4]=Math.max(e[4],i+r[4]*l+u*f+Math.abs(f)*p),e[5]=Math.max(e[5],y+E)}function rn(e,r,n,t){let i=new Map;function o(a){let{transform:s,key:l}=a,c=n.get(l);M(c,l);let m=a.id===0?24:l.endsWith("-far")?144:l.endsWith("-near")?36:64,d=a.id===r.landmark?.id,f=`${l}/${Math.floor(s[0]/m)}/${Math.floor(s[2]/m)}/${Number(d)}`,u=i.get(f);u||(u={parts:c,boxes:c.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:d},i.set(f,u)),u.rows.push(s);for(let b=0;b<c.length;b++)tn(u.boxes[b],c[b].box,s)}for(let a of e.active)o(a);for(let a of t)o(a);return i.values()}function sr(e,r,n,t,i){let o=0,a=0;for(let{mesh:T}of t)o+=T.xyz.length/3,a+=T.indices.length;let s=1+n.active.length+i.length,l=o*24+a*4+s*tt*4;M(l<=64*1024*1024,"память сцены");let c={xyz:new Float32Array(o*3),normals:new Int8Array(o*4),paint:new Uint8Array(o*4),uv:new Uint16Array(o*2),indices:new Uint32Array(a),instances:new Float32Array(s*tt)},m=[],d=new Map,f=0,u=0;for(let{mesh:T,base:I,prototypes:k}of t){c.xyz.set(T.xyz,f*3),c.normals.set(T.normals,f*4),c.paint.set(T.paint,f*4),c.uv.set(T.uv,f*2);for(let L=0;L<T.indices.length;L++)c.indices[u+L]=T.indices[L]+f;let x=L=>({...L,start:L.start+u});m.push(...I.map(x));for(let[L,B]of k)M(!d.has(L),"дублирующаяся модель"),d.set(L,B.map(x));f+=T.xyz.length/3,u+=T.indices.length}c.instances.set(nr);let b=1;for(let T of rn(n,r,d,i)){let I=T.rows.length;for(let[k,x]of T.parts.entries()){let L={...x,box:T.boxes[k],offset:b,count:I};L.pass==="meadow"&&(L.box[1]-=.5),T.omit&&(L.omitFromProbe=!0),m.push(L)}for(let k of T.rows)c.instances.set(k,b++*tt)}M(b===s,"диапазоны экземпляров");let p=r.landmark?.x??719,h=r.landmark?.z??282,g=fe(n.heights,p,h);M(g!==null,"опора для отражений");let{bounds:y,heights:v,barriers:E,sun:P,cover:z}=n,S=Ve({version:1,year:e,coordinates:"east,up,south/m",bounds:y,lightRect:yt,sun:P,cover:z,byteLength:l,heights:v,barriers:E,draws:m,probe:[p,g+4.5,h],place:r},e);return{mesh:c,scene:S}}function cr(e,r){let n=document.createElement("canvas");n.width=e,n.height=r;let t=n.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!t)throw new Error("Браузер не поддерживает построение плана квартала.");return t}function lr(e,r,n){let[,,,t,i]=e.cover,o=cr(t,i);for(let l of r)M(l.width===t&&l.height===i,"размер покрытия");o.drawImage(r[0],0,0);let a=o.getImageData(0,0,t,i),s=a.data;if(r.length===2){o.drawImage(r[1],0,0);let l=o.getImageData(0,0,t,i).data;for(let c=0;c<s.length;c++)s[c]=Math.round(s[c]+(l[c]-s[c])*n)}return a}function ur(e,r){let[n,t,i,o]=e.bounds,[a,s,l,c]=e.cover,m=83667;function d(){return m=Math.imul(m,1664525)+1013904223>>>0,m/4294967296}let f=[],u=Math.floor((i-n+40)*(o-t+40)*1.24);for(let b=0;b<u;b++){let p=n-20+d()*(i-n+40),h=t-20+d()*(o-t+40),g=d(),y=d()+d()+d()-1.5,v=d()*Math.PI*2,E=d(),P=d(),z=4*(Math.round((h-s)/l)*c+Math.round((p-a)/l)),S=Math.min(1,(r[z+1]-r[z]-6)/19);if(!(S>0))continue;let T=Math.sin(p*.71+h*.48)+Math.cos(h*1.35+.6*Math.sin(p*.53))+Math.sin(h*.29+p*.37);if(S*(.52+.22*T)<=g)continue;let I=fe(e.heights,p,h);if(I===null||I<=.19)continue;let k=Math.max(.39,Math.min(1.73,.88+.13*T+.54*y));f.push({id:0,key:P<.043?"flower":"blade",transform:[p,I-.017,h,v,k,k,k,.7+.38*E+.023*T,1,1,1,0,1,1,1,0]})}return f}function dr(e){let[r,n,t,i]=yt,o=2*t,a=2*i,s=cr(o,a);s.fillStyle="#e9e9e9",s.fillRect(0,0,o,a);let l=u=>(u-r)*2,c=u=>(u-n)*2;for(let u of e.barriers){if(!("circle"in u))continue;let[b,p,h]=u.circle,g=4+13*h,y=s.createRadialGradient(l(b),c(p),0,l(b),c(p),g);y.addColorStop(0,"#0000008c"),y.addColorStop(1,"#00000000"),s.fillStyle=y,s.fillRect(l(b)-g,c(p)-g,g*2,g*2)}s.fillStyle="#5c5c5c",s.shadowColor="#000000cb",s.shadowBlur=6;for(let u of e.barriers)if("points"in u){s.beginPath();for(let[b,p]of u.points)s.lineTo(l(b),c(p));s.closePath(),s.fill()}let m=s.getImageData(0,0,o,a),d=m.data,f=e.heights;for(let u=0;u<a;u++){let b=(n+(u+.5)/2-f.z)/f.pitch,p=Math.floor(b);for(let h=0;h<o;h++){let g=(r+(h+.5)/2-f.x)/f.pitch,y=Math.floor(g),v=(u*o+h)*4;if(d[v]=255,d[v+2]=0,y<0||p<0||y>=f.width-1||p>=f.depth-1)continue;let E=p*f.width+y,P=f.samples,z=P[E+(g-y>b-p?1:f.width)],S=Math.hypot(z-P[E],P[E+f.width+1]-z)/f.pitch;d[v+2]=230*S,d[v+1]*=1-.14*Math.min(S,1)}}return m}async function fr(e,r,n,t){let i=document.getElementById(`file-${e}`);if(i){let l=i.textContent.trim();M(l.length<=Math.ceil(n/3)*4,e);let c=atob(l),m=new Uint8Array(c.length);for(let d=0;d<c.length;d++)m[d]=c.charCodeAt(d);return m.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let o=e==="manifest.json"?"walk.json":e,a={asset:o,expectedVersion:r.slice(0,16)},s;try{let l=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${r.slice(0,16)}`;s=await fetch(l,{signal:t,credentials:"omit",redirect:"error",cache:"default"});let c=It(s,o,r);return await bt(c,n)}catch(l){throw t.aborted&&t.reason?.name==="TimeoutError"?new Y("TIMEOUT","fetch",a):(t.throwIfAborted(),me(l,"FETCH","fetch",a))}}async function nn(e,r,n){let t=0;async function i(){for(;t<e.length;)r.throwIfAborted(),await n(e[t++])}await Promise.all(Array.from({length:Math.min(4,e.length)},i))}function mr(e){for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function pr(e){Dt(!0);let r=await fr("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return Ot(Ae(await Be(r,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:r.byteLength},"walk.json")),"web")}var rt=class{#e=new Map;#t;#r=0;constructor(r=6*1024*1024){this.#t=r}get bytes(){return this.#r}get(r){let n=this.#e.get(r);return n&&(this.#e.delete(r),this.#e.set(r,n)),n}keep(r,n){if(!(n.byteLength>this.#t||this.#e.has(r))){for(let[t,i]of this.#e){if(this.#r+n.byteLength<=this.#t)break;this.#e.delete(t),this.#r-=i.byteLength}this.#e.set(r,n),this.#r+=n.byteLength}}};async function xt(e,r,n){try{M(e.byteLength>=18,"gzip");let t=new DataView(e).getUint32(e.byteLength-4,!0);M(t>0&&t<=r,"размер слоя");let i=await rr(e,t);return M(i.byteLength===t,"распаковка"),i}catch(t){throw me(t,"GZIP_STREAM","unpack",{asset:n,bytes:e.byteLength})}}async function hr(e,r,n,t,i,o){let a=new AbortController,s=AbortSignal.any([n,a.signal]);s.throwIfAborted(),M(Me(r,e),"нет даты в календаре");let l=e.calendar[r],c={},m=new Set;async function d(h){let g=e.files[h],y=h.startsWith("cal-")?o:void 0,v=y?.get(g.sha256);if(v)return v;let E=await Be(await fr(h,g.sha256,g.bytes,s),g,h);return s.throwIfAborted(),y?.keep(g.sha256,E),E}async function f(h){let g=typeof h=="string"?new Blob([await d(h)],{type:"image/webp"}):h;s.throwIfAborted();let y=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new Y("WEBP_DECODE","image",typeof h=="string"?{asset:h,expectedVersion:e.files[h].sha256.slice(0,16)}:{})});return s.aborted&&(y.close(),s.throwIfAborted()),m.add(y),M(y.width>0&&y.width<=4096&&y.height>0&&y.height<=4096,"размер материала"),y}let u=0;async function b(h,g){await nn(h,s,async y=>{await g(y),s.aborted||t(14+Math.round(68*(++u/h.length)))}),s.throwIfAborted()}let p=K.filter(h=>!we(h)&&!i?.(h));try{if(ge(r)){let k=e.editions[r],x=Ve(Ae(await d(k.scene)),r);M(x.bounds.every((N,O)=>N===e.zone.bounds[O])&&(!e.sites||x.selection===l.selection),"контур и состав квартала"),x.place=l,s.throwIfAborted(),t(14);let L,B=K.filter(N=>we(N)||p.includes(N));return await b(["geometry",...B],async N=>{N==="geometry"?L=Xe(await xt(await d(k.geometry),x.byteLength,k.geometry),x):c[N]=await f(ct(r,N))}),M(L&&B.every(N=>c[N]),"комплект"),M(c.cover&&c.cover.width===x.cover[3]&&c.cover.height===x.cover[4],"координаты земли"),{scene:x,mesh:L,images:c}}let h=await ir(Ae(await xt(await d(l.plan),4*1024*1024,l.plan)),r,l,e.zone.bounds);s.throwIfAborted(),t(14);let g=[],y=new Map,v=[];for(let k of p)v.push(async()=>{c[k]=await f(ct(xe,k))});for(let[k,x]of l.maps.entries())v.push(async()=>{g[k]=await f(x)});let E=[l.ground,ut,...l.layers];for(let k of E)v.push(async()=>{let x=await xt(await d(k),8388608,k);s.throwIfAborted(),y.set(k,ar(x))});await b(v,k=>k()),M(1+v.length===p.length+dt(l).length,"опись слоёв");let P=lr(h,g,l.blend);for(let k of g)k.close(),m.delete(k);let z=E.map(k=>{let x=y.get(k);return M(x,k),x}),S=sr(r,l,h,z,ur(h,P.data)),T=await f(P),I=await f(dr(h));return s.throwIfAborted(),t(84),{...S,images:{...c,cover:T,landlight:I}}}catch(h){a.abort();for(let g of m)g.close();throw h}}var nt=class{#e;#t=null;#r;#n=!1;constructor(r,n){this.#e=r,this.#r=n}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let r=this.#t;this.#t=null,r?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#e))}reposition(r){if(this.#n||this.#t||r.year!==this.#e.world.year)return!1;let n={...this.#e,world:r};try{this.#r.paint(n)}catch{return this.#r.paint(this.#e),!1}return this.#e=n,!0}select(r){if(this.#n||r===this.pending||(this.cancel(),r===this.current.world.year))return;let n={year:r,controller:new AbortController};return this.#t=n,this.#o(n)}async#o(r){let n=this.#r,t=this.current,i=r.controller.signal,o;try{if(o=await n.prepare(r.year,t.world.pose,i),this.#t!==r)return;if(o.visit.world.year!==r.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(i),this.#t!==r)return;try{n.paint(o.visit)}catch(a){throw n.paint(t),a}}catch(a){this.#t===r&&(this.#t=null,r.controller.abort(),n.failed(r.year,a));return}finally{o&&this.#t!==r&&n.release(o.visit)}this.#e=o.visit,this.#t=null;try{n.commit(o.visit,o.message)}finally{n.release(t)}}};function wt(e){return new Promise((r,n)=>{e.throwIfAborted();let t=requestAnimationFrame(()=>{e.removeEventListener("abort",i),r()}),i=()=>{cancelAnimationFrame(t),n(e.reason)};e.addEventListener("abort",i,{once:!0})})}var vt={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function ot(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function it(e,r){if(ge(r))return vt[r];let n=e.calendar[r],t=ot(n),i=n.landmark?.name??t,o=c=>c.startsWith("Успенский")?c:c.replace(/^./u,m=>m.toLocaleLowerCase("ru")),a=n.belfry?` Рядом стоит ${o(n.belfry.name)}.`:"",s=n.landmark?`В центре участка — ${o(i)}.${a}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!n.landmark){let c=e.years.find(d=>d>r&&e.calendar[d].landmark);n.chambers&&(s="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let m=c&&e.calendar[c].landmark;m&&(s+=` В ${c} году в реконструкции появится ${o(m.name)}.`)}let l=n.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:i,landmark:t,story:s,route:l}}function gr(e,r){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:t,z:i,yaw:o}=r.pose,a=r.ground.safe(t,i);if(!a)return n;let s=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[l,c]of s){let m=o+l*Math.PI/2,d=Math.sin(m)*1.6,f=-Math.cos(m)*1.6,u=r.ground.move(a,d,f);if(Math.hypot(u.x-t-d,u.z-i-f)<1e-6)return`${n} Можно пройти ${c}.`}return n}function br(e,r){let n=x=>{let L=e.querySelector(`#${x}`);if(!L)throw new Error(`Нет элемента календаря ${x}`);return L},t=n("calendar"),i=n("highlights"),o=n("chronology"),a=n("dateGrid"),s=n("century"),l=n("older"),c=n("newer"),m=n("backToEras"),d=new Map,f=new Map,u=[],b=0,p,h=x=>Math.ceil(x/100),g=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function y(x){a.replaceChildren(),s.replaceChildren(),d.clear(),f.clear(),u=x.years,n("calendarLabel").textContent=`Все ${u.length} дат`,n("dateRange").textContent=`${u[0]}–${u.at(-1)}`;for(let[L,B]of u.entries()){let N=h(B),O=f.get(N);if(!O){let Z=`${g[N-11]} век`,ce=u.filter(le=>h(le)===N),te=`${Z} · ${ce[0]}–${ce.at(-1)}`;s.add(new Option(te,String(N))),O=document.createElement("div"),O.className="date-group",O.setAttribute("role","group"),O.setAttribute("aria-label",Z),a.append(O),f.set(N,O)}let C=document.createElement("button"),J=it(x,B).title;C.type="button",C.className="calendar-year",C.dataset.date=String(B),C.tabIndex=-1,C.textContent=String(B),C.setAttribute("aria-label",`${B} год. ${J}`),C.title=J,C.addEventListener("click",()=>r(B)),C.addEventListener("keydown",Z=>S(Z,L)),C.addEventListener("focus",()=>E(C)),O.append(C),d.set(B,C)}}let v;function E(x){v&&(v.tabIndex=-1),v=x,v.tabIndex=0}function P(x,L,B=!1){let N=f.get(x);if(!N)return;for(let[J,Z]of f)Z.hidden=J!==x;s.value=String(x),l.disabled=s.selectedIndex<=0,c.disabled=s.selectedIndex>=s.length-1,a.scrollTop=0;let O=L??(h(b)===x?b:void 0),C=O!==void 0?d.get(O):N.querySelector("button");C&&(E(C),B&&C.focus({preventScroll:!0}),C.scrollIntoView({block:"nearest"}))}function z(x,L=!1){let B=s.options[s.selectedIndex+x];B&&P(Number(B.value),void 0,L)}function S(x,L){let B=f.get(h(u[L]));if(!B||x.ctrlKey||x.metaKey||x.altKey)return;let N=getComputedStyle(B).gridTemplateColumns.split(" ").length,O={ArrowDown:N,ArrowUp:-N,ArrowRight:1,ArrowLeft:-1,Home:-L,End:u.length-1-L};if(x.key==="PageUp"||x.key==="PageDown")x.preventDefault(),z(x.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(O,x.key)){x.preventDefault();let C=u[Math.min(u.length-1,Math.max(0,L+O[x.key]))];h(C)!==Number(s.value)?P(h(C),C,!0):d.get(C)?.focus()}}function T(x){o.hidden=!x,i.hidden=x,t.setAttribute("aria-expanded",String(x)),n("eraTitle").textContent=x?"Календарь":"Год прогулки",e.scrollTop=0,x&&P(h(b),b,!0)}function I(x){d.get(b)?.removeAttribute("aria-current"),b=x,d.get(x)?.setAttribute("aria-current","date")}function k(x){p!==x&&(p&&d.get(p)?.removeAttribute("data-pending"),p=x,x&&d.get(x)?.toggleAttribute("data-pending",!0))}return l.addEventListener("click",()=>z(-1)),c.addEventListener("click",()=>z(1)),s.addEventListener("change",()=>P(Number(s.value))),t.addEventListener("click",()=>T(!0)),m.addEventListener("click",()=>{T(!1),t.focus({preventScroll:!0})}),{configure:y,show:T,update:I,progress:k}}function R(e){let r=document.querySelector(e);if(!r)throw new Error(`Отсутствует элемент интерфейса ${e}`);return r}function Et(e,r){e.addEventListener("click",n=>{if(n.target!==e)return;let t=e.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&r()})}function yr(e){let r=R("#eras"),n=R("#stop"),t=R("#awaiting"),i=R("#yearMenu"),o=R("#badge"),a=ee.map(g=>R(`.era[data-year="${g}"]`)),s=ee[0],l=br(r,h),c;function m(g){c=g,l.configure(g)}function d(g){s=g,l.update(g);let y=it(c,g);R(".date span").textContent=`${g} год`,R(".year").textContent=String(g),o.setAttribute("aria-label",`Стрелка, ${g} год. Сменить год`),R("#landmark").textContent=y.landmark,R("#chapter").textContent=y.story,R("#directions").textContent=y.route,R("#now").textContent=`Сейчас · ${g} год`,R("#detailsYear").textContent=`Ярославль · ${g} год`;for(let[v,E]of a.entries())E.setAttribute("aria-pressed",String(ee[v]===g))}function f(g,y=0){l.progress(g),n.hidden=g===void 0;for(let[v,E]of a.entries())E.toggleAttribute("data-pending",ee[v]===g);t.textContent=g?`Загружается ${g} год${y?` · ${y}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function u(){r.open||!e.available()||(e.freeze(),f(),r.showModal(),l.show(!ge(s)),ge(s)&&a[ee.indexOf(s)].focus({preventScroll:!0}))}function b(){r.open&&(r.close(),f(),e.resume())}function p(){r.open&&(e.cancel(),b())}function h(g){r.open||u(),r.open&&(g===s?p():e.select(g))}for(let[g,y]of a.entries())y.addEventListener("click",()=>h(ee[g])),y.addEventListener("keydown",v=>{let E=["ArrowLeft","ArrowUp"].includes(v.code)?-1:["ArrowRight","ArrowDown"].includes(v.code)?1:0;E&&(v.preventDefault(),a[(g+E+a.length)%a.length].focus())});return i.addEventListener("click",u),o.addEventListener("click",u),n.addEventListener("click",p),R("#eraClose").addEventListener("click",p),r.addEventListener("cancel",g=>{g.preventDefault(),p()}),Et(r,p),document.addEventListener("keydown",g=>{g.ctrlKey||g.metaKey||g.altKey||g.repeat||!e.available()||(g.code==="KeyT"?(g.preventDefault(),r.open?p():u()):/^Digit[123]$/.test(g.code)&&(g.preventDefault(),h(ee[Number(g.code.slice(-1))-1])))}),{dialog:r,menu:i,configure:m,update:d,progress:f,select:h,close:b,cancel:p}}function Tt(e,r){let n=[];for(let t of e.calendar[r].strelka??[]){let i=e.sites?.[t];if(!i)continue;let o=t.startsWith("demidov-")?[775,371,-32,7]:t.startsWith("tikhon-")?[730,117,-67,8]:t==="volga-rail"?[809,309,14,0]:t==="firewood-1910"?[880,477,45,0]:null;if(!o)continue;let[a,s,l,c]=o;n.push({key:t,name:i.name,view:{x:a,z:s,yaw:l*ae,pitch:c*ae}})}for(let[t,i]of Object.entries(e.gardens??{})){if(r<i.start||r>=i.end)continue;let[o,a,s,l]=i.view;n.push({key:t,name:i.name,view:{x:o,z:a,yaw:s*ae,pitch:l*ae}})}return n}function xr(e,r){let n=new URLSearchParams(r.replace(/^#/,"")),t=n.get("garden"),i=n.get("year");if(!t||!i||!/^\d{4}$/.test(i)||!t.startsWith("green-")||n.getAll("garden").length!==1||n.getAll("year").length!==1)return;let o=Number(i);if(!Me(o,e))return;let a=Tt(e,o).find(s=>s.key===t);if(a)return{year:o,...a}}function wr(e,r,n,t){if(e.replaceChildren(),e.hidden=!r.length,!r.length)return;let i=document.createElement("h3");i.textContent="Перейти к объекту",e.append(i);for(let[o,{key:a,name:s,view:l}]of r.entries()){let c=document.createElement("div"),m=document.createElement("button");m.type="button",m.dataset.place=a;let d=document.createElement("b");d.textContent=String(o+1),d.setAttribute("aria-hidden","true"),m.append(d,s),m.addEventListener("click",()=>t(l));let f=document.createElement("a");f.textContent="Источники",f.setAttribute("aria-label",`Источники · ${s}, ${n} год`);let u=a.startsWith("green-")?"garden":"object";f.href=`/yaroslavl#${u}=${a}&year=${n}`,f.target="_blank",f.rel="noopener noreferrer",c.append(m,f),e.append(c)}}function vr(e,r,n,t,i){let o=e.getContext("2d");if(!o)throw new Error("Браузер не поддерживает карту.");let[a,s,l,c]=r.bounds,[m,d,f]=r.cover,u=e.width,b=e.height,p=Math.min((u-46)/(l-a),(b-46)/(c-s)),h=(u-p*(l-a))/2,g=(b-p*(c-s))/2,y=T=>(T-a)*p+h,v=T=>(T-s)*p+g;o.drawImage(n,(a-m)/f+.5,(s-d)/f+.5,(l-a)/f,(c-s)/f,h,g,y(l)-h,v(c)-g);let E=o.getImageData(0,0,u,b),P=E.data;for(let T=0;T<b;T++)for(let I=0;I<u;I++){let k=(T*u+I)*4,x=I<h||u-I<h||T<g||b-T<g,L=fe(r.heights,a+(I-h)/p,s+(T-g)/p),B=Math.max(0,Math.min(1,(P[k+1]-P[k]+5)/33)),O=L!==null&&L>3.1&&L<19.7&&L%3<.135?21:0,C=L!==null&&L<=.045;P[k]=x?239:C?143:241-44*B-O,P[k+1]=x?231:C?182:221-17*B-O,P[k+2]=x?208:C?192:179-25*B-O,P[k+3]=255}o.putImageData(E,0,0),o.save(),o.beginPath(),o.rect(h,g,u-2*h,b-2*g),o.clip();for(let T of r.barriers){if(o.beginPath(),"circle"in T){let[I,k,x]=T.circle;o.arc(y(I),v(k),7+9*x,0,2*Math.PI),o.fillStyle="#74895c87"}else{for(let[I,k]of T.points)o.lineTo(y(I),v(k));o.closePath(),o.fillStyle="#775034"}o.fill()}o.restore(),o.save(),o.setLineDash([14,9]),o.lineWidth=3,o.strokeStyle="#846537",o.strokeRect(h,g,u-2*h,b-2*g),o.restore();let z=(T,I,k,x="left")=>{o.font="520 26px Golos, sans-serif",o.textAlign=x,o.lineWidth=8,o.strokeStyle="#eee6ce",o.lineJoin="round",o.strokeText(T,y(I),v(k)),o.fillStyle="#2a362c",o.fillText(T,y(I),v(k))},S=r.place;if(S){let T=S.landmark;T?z(ot(S),T.x+30,T.z-13):S.chambers&&z(ge(r.year)?vt[r.year].landmark:ot(S),719,282,"center"),S.belfry&&z("Колокольня",S.belfry.x-9,S.belfry.z+16,"right"),S.chambers&&z("Палаты",740,220,"center")}z("Волга",940,219,"right"),o.fillStyle="#453d2f",o.beginPath(),o.moveTo(65,49),o.lineTo(52,97),o.lineTo(65,88),o.lineTo(78,97),o.closePath(),o.fill(),z("С",a+(65-h)/p,s+(128-g)/p,"center"),o.fillRect(y(a+12),v(c-12),p*50,4),z("50 м",a+37,c-16,"center");for(let[T,{view:I}]of i.entries()){let k=y(I.x),x=v(I.z);if(Math.hypot(k-y(t.x),x-v(t.z))<60){let L=k>y(t.x)?63:-63;o.beginPath(),o.moveTo(k,x),k+=L,o.lineTo(k,x),o.strokeStyle="#215650",o.lineWidth=5,o.stroke()}o.beginPath(),o.arc(k,x,23,0,Math.PI*2),o.lineWidth=5,o.strokeStyle="#fff6e2",o.fillStyle="#215650",o.fill(),o.stroke(),o.fillStyle="#fff6e2",o.font="650 29px Golos, sans-serif",o.textAlign="center",o.fillText(String(T+1),k,x+10)}o.save(),o.translate(y(t.x),v(t.z)),o.rotate(t.yaw),o.beginPath(),o.moveTo(0,-29),o.lineTo(19,18),o.lineTo(0,11),o.lineTo(-19,18),o.closePath(),o.lineJoin="round",o.lineWidth=8,o.strokeStyle="#fff6e2",o.stroke(),o.fillStyle="#a03e2a",o.fill(),o.restore()}function at(e,r,n){let t=e.createProgram();if(!t)throw new Error("Не удалось создать графическую программу.");function i(o,a){let s=e.createShader(o);if(!s)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(s,`#version 300 es
${a}`),e.compileShader(s),e.attachShader(t,s)}finally{e.deleteShader(s)}}try{if(i(e.VERTEX_SHADER,n.vertex),i(e.FRAGMENT_SHADER,n.fragment),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){let o=e.getAttachedShaders(t)?.map(s=>e.getShaderInfoLog(s)).join(`
`),a=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${r}). ${o||a}`)}return t}catch(o){throw e.deleteProgram(t),o}}var Mr={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},ke=`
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
`,Mt=`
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
`,At=`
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
`,Ar=`
// The orthographic volume extends beyond the walk in the sun direction.
// This keeps off-screen occluders and high belfries in the shadow pass.
vec3 lightSpace(vec3 p){
  vec3 q=p-vec3(786.,20.,272.);
  vec3 r=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,r);
  return vec3(dot(q,r)/213.,dot(q,up)/175.,-dot(q,sun)/320.);
}
`,kr=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,an=At+`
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
}`,sn=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,cn=`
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
${Ar}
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
`,ln=`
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
}`,un=`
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
}`,Er=`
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
}`,dn=`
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
}`,Tr={vertex:`${ke+Mt+At}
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
 }`,fragment:`${ke}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function Rr(e,r,n=!1,t=!1){let i=(n?`#define DATED
`:"")+(t?`#define COARSE
`:"");if(e==="mirror")return{...Tr,vertex:i+Tr.vertex};let o={masonry:ln,land:un,grove:Er,meadow:Er,water:dn,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:i+ke+Mt+kr+(e==="sky"?sn:an),fragment:i+ke+cn+(r&&e==="land"?`
#define SHARED_MIP
`:"")+o[e]}}function Lr(e){return{vertex:`#define DATED
`+ke+Mt+At+kr+Ar+`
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
`,fragment:ke+`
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
`}}function fn(e,r,n){let t=n>>1,i=(t+1)%3,o=(t+2)%3,a=e.box;return(n%2?r[t]-a[t]:a[t+3]-r[t])>=Math.max(.09,a[i]-r[i],r[i]-a[i+3],a[o]-r[o],r[o]-a[o+3])}function Sr(e,r,n,t,i,o){let a=r.probe;if(!a)return;let s=i?128:192,l=i?1536:2048,c=e.createFramebuffer(),m=e.createRenderbuffer(),d=[];function f(p){let h=at(e,p?"солнечный свет":"отражения",Lr(p));d.push(h),e.useProgram(h);let g=y=>e.getUniformLocation(h,y);for(let y of["herbs","grove","cover"]){let v=K.indexOf(y);e.activeTexture(e.TEXTURE0+v),e.bindTexture(e.TEXTURE_2D,n[v]),e.uniform1i(g(`${y}Tex`),v)}return e.uniform3fv(g("sun"),r.sun),e.uniform4fv(g("covering"),t),g}function u(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let b=r.draws.filter(p=>p.pass==="masonry"||p.pass==="land"||p.pass==="grove");try{if(!c||!m)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,c),f(!0);let p=e.TEXTURE_2D,h=n[K.indexOf("walls")];e.activeTexture(e.TEXTURE0+K.indexOf("walls")),e.bindTexture(p,h),e.texStorage2D(p,1,e.DEPTH_COMPONENT24,l,l),e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let S of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(p,S,e.CLAMP_TO_EDGE);for(let S of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(p,S,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,p,h,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),u(),e.viewport(0,0,l,l),e.clear(e.DEPTH_BUFFER_BIT);for(let S of b){let T=S.box;T[3]<557||T[0]>1016||T[5]<0||T[2]>610||o(S)}let g=f(!1);e.uniform3fv(g("eye"),a);let y=g("face"),v=g("terrain"),E=e.TEXTURE_CUBE_MAP,P=n[K.indexOf("reflection")];e.activeTexture(e.TEXTURE0+K.indexOf("reflection")),e.bindTexture(E,P),e.texStorage2D(E,1+Math.floor(Math.log2(s)),e.RGBA8,s,s),e.texParameteri(E,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(E,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let S of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(E,S,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,m),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,s,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,m),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,s,s);let z=b.filter(S=>!S.omitFromProbe&&_e(S.box,a)<240**2);for(let S=0;S<6;S++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+S,P,0),u(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(y,S);for(let T of z)fn(T,a,S)&&(e.uniform1i(v,+(T.pass==="land")),o(T))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(E)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(c),e.deleteRenderbuffer(m);for(let p of d)e.deleteProgram(p)}}function Pr(e){let r=null,n=0;function t(){r&&e.deleteSync(r),r=null}function i(){if(t(),r=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!r)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function o(){if(!r)return!0;let a=e.clientWaitSync(r,0,0);if(a===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(t(),a!==e.ALREADY_SIGNALED&&a!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}return{mark:i,clear:t,available:o}}var Fr={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function Ne(e){let r=e.getContext("webgl2",matchMedia("(pointer:coarse)").matches?{...Fr,powerPreference:"low-power"}:Fr);if(!r)throw new Y("WEBGL2","capabilities");if(r.getParameter(r.MAX_TEXTURE_SIZE)<4096)throw new Y("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);return r}function Rt(e){let r=e.getExtension("WEBGL_debug_renderer_info");return!!(r&&/swiftshader|llvmpipe|software rasterizer/i.test(e.getParameter(r.UNMASKED_RENDERER_WEBGL)))}function _r(e){let[r,n,t,i,o]=e;return[r-t/2,n-t/2,1/(i*t),1/(o*t)]}function Ir(e,r,n=new Map){let t=Ne(e),{mesh:i,images:o,scene:a}=r,s=!!a.probe,l=matchMedia("(pointer:coarse)").matches,c=[],m=Pr(t);c.push(m.clear);function d(){for(let E of c.splice(0).reverse())E()}function f(E,P){if(!E)throw new Error("Не хватило графической памяти для квартала.");return c.push(()=>P(E)),E}function u(E,P){let z=f(t.createBuffer(),S=>t.deleteBuffer(S));return t.bindBuffer(E,z),t.bufferData(E,P,t.STATIC_DRAW),z}try{let P=function(A,_,D,U,W){u(t.ARRAY_BUFFER,_),t.enableVertexAttribArray(A),t.vertexAttribPointer(A,D,U,W,0,0)},k=function(A){if(A.offset!==I){I=A.offset;for(let _=0;_<S;_++)t.vertexAttribPointer(_+4,4,t.FLOAT,!1,T,I*T+_*16)}},x=function(A){k(A),t.drawElementsInstanced(t.TRIANGLES,A.length,t.UNSIGNED_INT,4*A.start,A.count)},J=function(A,_){let D=A[_],U=_+1;if(B){for(;U<A.length&&A[U].offset===D.offset&&A[U].cull===D.cull;)U++;if(U>_+1){k(D);for(let W=_;W<U;W++){let X=A[W];N[W-_]=X.length,O[W-_]=4*X.start,C[W-_]=X.count}return B.multiDrawElementsInstancedWEBGL(t.TRIANGLES,N,0,t.UNSIGNED_INT,O,0,C,0,U-_),U}}return x(D),U},be=function(){t.finish();let A=t.getError();if(A!==t.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${A}.`)},He=function(A,_){let D=$t(A,e.width/e.height),U=Wt(a.draws,D,re),W=U.mirror.length>0;t.disable(t.CULL_FACE);let X=!1;for(let[V,G]of ce.entries())t.activeTexture(t.TEXTURE0+V),t.bindTexture(s&&K[V]==="reflection"?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,G);t.activeTexture(t.TEXTURE0+K.length),t.bindTexture(t.TEXTURE_2D,le),t.bindVertexArray(E),t.bindBuffer(t.ARRAY_BUFFER,z),I=-1;let ne=0;for(let V of Oe){V.pass==="mirror"&&W&&(t.bindFramebuffer(t.FRAMEBUFFER,te),t.viewport(0,0,ve.width,ve.height),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT)),V.pass===Fe[0]&&(t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT));let G=U[V.pass];if(G.length){t.useProgram(V.program),V.hasMirror&&t.uniform1i(V.hasMirror,Number(W)),t.uniform3fv(V.eye,D.eye),t.uniformMatrix4fv(V.clip,!1,D.clip),t.uniform3fv(V.forward,D.forward),t.uniform3fv(V.up,D.up),t.uniform3fv(V.right,D.right),t.uniform1f(V.time,_);for(let ye=0;ye<G.length;){let Te=G[ye].cull==="back";X!==Te&&(Te?t.enable(t.CULL_FACE):t.disable(t.CULL_FACE),X=Te),ye=J(G,ye),ne++}}}return m.mark(),ne};var b=P,p=k,h=x,g=J,y=be,v=He;let E=f(t.createVertexArray(),A=>t.deleteVertexArray(A));t.bindVertexArray(E),u(t.ELEMENT_ARRAY_BUFFER,i.indices),P(0,i.xyz,3,t.FLOAT,!1),P(1,i.normals,4,t.BYTE,!1),P(2,i.paint,4,t.UNSIGNED_BYTE,!0),P(3,i.uv,2,t.UNSIGNED_SHORT,!0);let z=u(t.ARRAY_BUFFER,i.instances),S=s?4:2,T=S*16,I=-1;for(let A=4;A<4+S;A++)t.enableVertexAttribArray(A),t.vertexAttribDivisor(A,1);t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1);let L=Rt(t),B=t.getExtension("WEBGL_multi_draw"),N=new Int32Array(a.draws.length),O=new Int32Array(a.draws.length),C=new Int32Array(a.draws.length),Z=L?null:t.getExtension("EXT_texture_filter_anisotropic"),ce=K.map((A,_)=>{let D=Mr[A],U=!we(A),W=U?n.get(A):void 0,X=W?.texture??t.createTexture();if(!X)throw new Error("Не хватило памяти для материалов квартала.");let ne=W??{texture:X,users:0};if(U&&!W&&n.set(A,ne),ne.users++,c.push(()=>{--ne.users===0&&(U&&n.delete(A),t.deleteTexture(X))}),W||s&&(A==="reflection"||A==="walls"))return X;let V=o[A];if(!V)throw new Error("Пропущен материал квартала.");let G=t.TEXTURE_2D;return t.activeTexture(t.TEXTURE0+_),t.bindTexture(G,X),A==="walls"?t.texImage2D(G,0,t.RG8,t.RG,t.UNSIGNED_BYTE,V):t.texImage2D(G,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,V),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(G,t.TEXTURE_MIN_FILTER,D.mips?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(G,t.TEXTURE_WRAP_S,D.repeat||A==="clouds"||A==="reflection"?t.REPEAT:t.CLAMP_TO_EDGE),t.texParameteri(G,t.TEXTURE_WRAP_T,D.repeat?t.REPEAT:t.CLAMP_TO_EDGE),D.mips&&t.generateMipmap(G),Z&&(A==="soil"||A==="grass")&&t.texParameterf(G,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,t.getParameter(Z.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),X}),te=f(t.createFramebuffer(),A=>t.deleteFramebuffer(A)),le=f(t.createTexture(),A=>t.deleteTexture(A)),Ee=f(t.createRenderbuffer(),A=>t.deleteRenderbuffer(A));t.bindFramebuffer(t.FRAMEBUFFER,te),t.activeTexture(t.TEXTURE0+K.length),t.bindTexture(t.TEXTURE_2D,le),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,ve.width,ve.height);for(let A of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,A,t.CLAMP_TO_EDGE);for(let A of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,A,t.LINEAR);if(t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,le,0),t.bindRenderbuffer(t.RENDERBUFFER,Ee),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,ve.width,ve.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,Ee),t.bindRenderbuffer(t.RENDERBUFFER,null),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");t.bindFramebuffer(t.FRAMEBUFFER,null);let Oe=["mirror",...Fe].map(A=>{let _=f(at(t,A,Rr(A,L,s,l)),U=>t.deleteProgram(U)),D=U=>t.getUniformLocation(_,U);return t.useProgram(_),K.forEach((U,W)=>{t.uniform1i(D(`${U}Tex`),W)}),t.uniform1i(D("mirrorTex"),K.length),t.uniform3fv(D("sun"),a.sun),t.uniform4fv(D("lightRect"),a.lightRect),t.uniform4fv(D("covering"),_r(a.cover)),{pass:A,program:_,hasMirror:D("hasMirror"),clip:D("clip"),eye:D("eye"),forward:D("forwardAxis"),up:D("upAxis"),right:D("rightAxis"),time:D("time")}});t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.disable(t.CULL_FACE),t.cullFace(t.BACK),t.frontFace(t.CCW),t.disable(t.BLEND),t.clearColor(0,0,0,0),s&&Sr(t,a,ce,_r(a.cover),l,x);let re=a.barriers.flatMap(A=>"points"in A&&A.opaque?A.opaque:[]);return{render:He,dispose:d,finish:be,available:m.available}}catch(E){throw d(),E}}function Lt(e){e.draw.dispose(),e.cover.close()}function Ue(e,r){let n=qt(e,r);if(n.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:n.world,message:n.kind==="moved"?gr(n.reason,n.world):""}}function Dr(e,r){let n=new Map,t=new rt,i=Rt(Ne(e));async function o(a,s,l,c){let m=await hr(r,a,s,l,d=>n.has(d),t);try{s.throwIfAborted();let{world:d,message:f}=c(m.scene);l(87);let u;try{u=Ir(e,m,n)}catch(b){throw me(b,"RENDER","gpu")}return{visit:{world:d,draw:u,scene:m.scene,cover:mr(m.images),slow:i},message:f}}catch(d){for(let f of Object.values(m.images))f.close();throw d}}return{initial(a,s,l){return o(a?.year??xe,s,l,c=>{if(a&&a.world!==r.world)return Ue(c,a);let m=Ue(c,Qe(e.clientWidth/e.clientHeight)).world;return a&&Jt(a,m)?{world:new ze(c,a),message:""}:{world:m,message:a?"Сохранённая позиция недоступна. Вы у начала маршрута.":""}})},change(a,s,l,c){return o(a,l,c,m=>Ue(m,s))}}}var zr=45e3,Cr="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function se(e,r){e.textContent!==r&&(e.textContent=r),e.hidden=r.length===0}function mn(e,r,n){let t=e.clientWidth||1,i=e.clientHeight||1,o=matchMedia("(pointer:coarse)").matches,a=r?n?512*288:o?1280*720:1920*1080:n||o?1920*1080:2880*1620,s=Math.min(4096/Math.max(t,i),Math.sqrt(a/(t*i)),Math.max(1,devicePixelRatio)*(r?1:1.55)),l=Math.max(1,Math.round(t*s)),c=Math.max(1,Math.round(i*s));e.width!==l&&(e.width=l),e.height!==c&&(e.height=c)}function Br(){let e=zt("yaroslavl-walk"),r=!1,n="capabilities",t=R("#view"),i=R("#details"),o=R("#progress"),a=R("#begin"),s=R("#screen"),l=R("#hint"),c=R("#notice"),m=R("#needle"),d=R("#menu"),f=R("#top"),u=R("#commands"),b=R("#walk"),p=R("#retry"),h=R("#feedback"),g=R("#again"),y=null,v,E,P,z=!1,S=!0,T=!1,I=0,k=0,x="loading",L=0,B=0,N=0,O=-1e4,C=0,J=!1,Z=!1,ce=!1,te=null,le="",Ee=!1;function Oe(){return x==="walking"&&!i.open&&!_.dialog.open&&y?y.current.world:null}function be(){!y||!E||(E.save(y.current.world)||se(R("#storage"),Cr),T=!1,I=performance.now())}function re(w,F){clearTimeout(k),P=F,g.hidden=!F,R("#feedback-check").hidden=!F,h.hidden=!w,R("#message").textContent=w,w&&!F&&(k=window.setTimeout(()=>re(""),7600))}function He(){U.clear(),cancelAnimationFrame(L),L=0,se(l,""),se(c,""),x==="walking"&&be(),re("")}function A(){if(y){if(x!=="walking"){_.menu.focus({preventScroll:!0});return}t.focus({preventScroll:!0}),B=performance.now(),O=-1e4,ce=J,Z=!1,J=!1,se(c,y.current.world.notice),L=requestAnimationFrame(V)}}let _=yr({available:()=>!!y&&!i.open,freeze:He,select(w){y&&y.pending!==w&&(_.progress(w),y.select(w))},cancel:()=>y?.cancel(),resume:A});function D(w){se(l,w),C=performance.now()+4900}let U=tr(t,R("#joystick"),{active:Oe,pause:ye,map:()=>Re(!0),hint:D});function W(w){let F=w==="walking";x=w,document.body.dataset.mode=w,d.hidden=f.hidden=u.hidden=F,b.hidden=!F,R("#actions").hidden=w!=="ready"&&w!=="paused",R("#failure").hidden=w!=="error",R("#loading").hidden=w!=="loading",R("#begin span").textContent=w==="paused"||z?"Продолжить":"Начать прогулку",_.menu.disabled=w==="loading"||w==="error",R("#about").hidden=w==="loading"||w==="error",t.tabIndex=F?0:-1,F||(U.clear(),se(c,""),se(l,""),cancelAnimationFrame(L),L=0)}function X(w,F){mn(t,F,w.slow);let $=w.world.pose;w.draw.render($,N),m.style.transform=`rotate(${-$.yaw}rad)`,x==="walking"&&se(c,w.world.notice)}function ne(w){te?.abort(),te=null,y?.dispose(),y=null,_.close(),re(""),i.open&&i.close(),W("error");let F=me(w,n==="fetch"||n==="manifest"?"DATA":"RENDER",n);r=F.code==="HTTP_410",p.textContent=r?"Обновить страницу":"Повторить",R("#reason").textContent=e.fail(F),p.focus({preventScroll:!0})}function V(w){L=0;let F=y?.current;if(!(!F||!Oe()))try{let $=Math.max(0,(w-B)/1e3);B=w;let ue=U.advance(F.world,$);ue&&(!h.hidden&&!P&&re(""),O=w,Z=!0,T=!0),T&&(w-O>400||w-I>=2e3)&&be();let oe=Z||w-O<(F.slow?620:190),ie=!F.slow&&F.world.pose.x>780;C<w&&!l.hidden&&se(l,""),ce||=ue||oe!==J||ie,ce&&F.draw.available()&&(N+=Math.min(.1,$),X(F,oe||ie),Z=!1,J=oe,ce=!1),L=requestAnimationFrame(V)}catch($){ne($)}}function G(){if(!y||x!=="ready"&&x!=="paused"||i.open||_.dialog.open)return;let w=x==="ready";U.clear(),S=!1,be(),w&&le&&le===location.hash&&(history.replaceState(null,"",location.pathname+location.search),le=""),W("walking"),A(),w&&D(matchMedia("(pointer:coarse)").matches?"Слева ходьба, справа обзор":"Щёлкните по сцене для обзора мышью")}function ye(){_.cancel();let w=y?.current;if(!(x!=="walking"||!w)){be(),W("paused"),a.focus({preventScroll:!0});try{X(w,!1)}catch(F){ne(F)}}}function Re(w){if(!y||i.open||_.dialog.open)return;ye();let F=y?.current;if(F){if(R("#history").hidden=w,R("#district").hidden=!w,R("#dialogTitle").textContent=w?"Карта квартала":"О реконструкции",w){let $=Tt(v,F.world.year),ue=R("#mapStatus");se(ue,""),vr(R("#plan"),F.scene,F.cover,F.world.pose,$),wr(R("#stops"),$,F.world.year,oe=>{if(!(!i.open||!y||y.current!==F))try{let ie=Ue(F.scene,oe);if(!y.reposition(ie.world)){se(ue,"Не удалось показать это место. Вы остались в прежней точке.");return}i.close(),G(),re(ie.message)}catch(ie){ne(ie)}})}i.showModal(),i.scrollTop=0}}async function Te(){if(te||y)return;if(Ee){R("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),n="capabilities";let w=new AbortController;te=w,W("loading"),o.value=0;let F=window.setTimeout(()=>w.abort(new DOMException("timeout","TimeoutError")),zr),$=null;try{let ue=Ne(t);n="manifest",e.stage(n);let oe=await pr(w.signal);w.signal.throwIfAborted(),v=oe,_.configure(oe),E=new et(oe);let ie=E.read();se(R("#storage"),ie.kind==="unavailable"?Cr:"");let Le=ie.kind==="candidate"?ie.data:void 0,st=Dr(t,oe);o.value=7;let de=xr(oe,location.hash);le=de?location.hash:"";let Pt=Q=>{te===w&&(o.value=Q)};n="fetch",e.scene(de?.year??Le?.year??xe,!de&&!!Le);let $e=de?await st.change(de.year,de.view,w.signal,Pt):await st.initial(Le,w.signal,Pt);$=$e.visit,w.signal.throwIfAborted(),z=!de&&!!Le&&(!$e.message||Le.world!==oe.world),S=!de&&!z,n="firstFrame",e.stage(n),X($,!1),$.draw.finish(),o.value=96,await document.fonts.ready;do await wt(w.signal),w.signal.throwIfAborted();while(!$.draw.available());if(ue.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene($.world.year,z),e.ready($.world.year),n="ready",y=new nt($,{prepare(Q,Se,We){if(!AbortSignal.timeout)throw new Y("ABORT_TIMEOUT","capabilities");let Ft=AbortSignal.any([We,AbortSignal.timeout(zr)]);return st.change(Q,Se,Ft,Nr=>{Ft.aborted||_.progress(Q,Nr)})},nextFrame:wt,paint(Q){X(Q,!1),Q.draw.finish()},release:Lt,commit(Q,Se){S=!1,J=!1,e.ready(Q.world.year),_.update(Q.world.year),be(),_.close(),re(Se)},failed(Q,Se){_.close();let We=me(Se,"DATA","fetch");r=We.code==="HTTP_410",g.textContent=r?"Обновить страницу":"Повторить",re(`Не удалось открыть ${Q} год. ${e.fail(We,Q)}`,Q)}}),_.update($.world.year),$=null,de?re($e.message||de.name):ie.kind==="invalid"?re("Сохранение повреждено или устарело. Вы у начала маршрута."):re($e.message),o.value=100,W("ready")}catch(ue){$&&Lt($),te===w&&ne(w.signal.aborted?me(ue,"TIMEOUT",n):ue)}finally{clearTimeout(F),te===w&&(te=null)}}a.addEventListener("click",G),p.addEventListener("click",()=>r?location.reload():void Te()),R("#pause").addEventListener("click",ye),R("#map").addEventListener("click",()=>Re(!0)),R("#quickMap").addEventListener("click",()=>Re(!0)),R("#about").addEventListener("click",()=>Re(!1)),R("#close").addEventListener("click",()=>i.close()),Et(i,()=>i.close()),R("#dismiss").addEventListener("click",()=>re("")),g.addEventListener("click",()=>{r?location.reload():P&&_.select(P)}),s.hidden=!document.fullscreenEnabled,s.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{s.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let w=!!document.fullscreenElement,F=w?"Выйти из полноэкранного режима":"На весь экран";s.title=F,s.setAttribute("aria-label",F),R("#screen use").setAttribute("href",w?"#shrink":"#expand")}),t.addEventListener("webglcontextlost",w=>{w.preventDefault(),Ee=!0,ne(new Y("CONTEXT_LOST","gpu"))}),t.addEventListener("webglcontextrestored",()=>{Ee=!1,R("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let St=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(St),St=requestAnimationFrame(()=>{let w=y?.current;if(w)try{if(x==="ready"&&S&&!_.dialog.open){let F=Qe(t.clientWidth/t.clientHeight),$=w.world.pose;w.world.look(F.yaw-$.yaw,F.pitch-$.pitch)}X(w,J&&x==="walking")}catch(F){ne(F)}})}),Te(),()=>y?.current.world}Br();
