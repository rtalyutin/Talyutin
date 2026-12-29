var G={"ultra-surface.webp":{bytes:1647342,sha256:"75b1e76063816531a434e4c1ca20bfe6c094c740a67afafde760b88147201580"},"ultra-nrm.webp":{bytes:2269122,sha256:"2fff41568e3024b76e0ae1cafbf010a760ab042b128aa15315a697ba43fc730b"},"ultra-botany.webp":{bytes:338728,sha256:"cd4142e565f381a16e70e1817bb3207806a2b5e35f62703700c3646b44324f65"},"ultra-light.webp":{bytes:461830,sha256:"c6374fb127593b1e912d0ef074f2d2b8230649860dd5b6ad2b9f9803f0eedc23"},"ultra-sky.webp":{bytes:245658,sha256:"1a4a6394903b736ec2ba3fd20f53ae9eb5ee2e9ee0fb793395e88752f57cfc97"},"ultra-garden.bin.gz":{bytes:3643848,sha256:"1c0c0cad5bf4f12129064a5f7422a0c1edbba60db8f1930b99d6a26e5d1293b7"},"garden.mp3":{bytes:609009,sha256:"aa8e0a75e8ac276a70f0dbf9f9adfa49b4b219e0f7520978b59fe5ae2a38b3b6"}};var xn={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},bi=Object.keys(xn),ne=class extends Error{code;phase;meta;constructor(t,n,o={},r=xn[t]){super(r),this.code=t,this.phase=n,this.meta=o}};function Ge(e,t,n,o={}){return e instanceof ne?(e.meta={...o,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new ne("TIMEOUT",n,o):new ne(t,n,o)}function vn(e,t,n){let o=e.status,r={asset:t,status:o,expectedVersion:n.slice(0,16)};if(o!==200)throw new ne(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",r);if(!e.body)throw new ne("FETCH","fetch",r);if(e.headers.get("content-type")?.includes("text/html"))throw new ne("MIME","fetch",r);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new ne("GZIP_STREAM","unpack",r);return e.body}function wn(e){let t=n=>{throw new ne(n,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function En(e){let t=document.getElementById("launch-help"),n=t?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),r=performance.now(),a=!1,s=null,i=null,l=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let d=t.querySelector("button");d&&(d.hidden=!0);let c=t.querySelector("span");c&&(c.textContent="Долго загружается?")}function u(d,c){let f=c?.meta,m={route:e,build:n,phase:d,code:c?.code??null,asset:f?.asset??null,expectedVersion:f?.expectedVersion??null,status:f?.status??null,elapsedMs:Math.round(performance.now()-r),bytes:f?.bytes??null,year:s,restored:i,firstFrame:a};for(let h of o)h.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return u("script"),{begin(d){r=performance.now(),a=!1,s=d??null,i=null,t&&(t.hidden=!1),u("capabilities")},stage(d){u(d)},scene(d,c=!1){s=d,i=c,u("fetch")},ready(d){a&&s===d&&!l||(l=!1,a=!0,s=d,t&&(t.hidden=!0),u("ready"))},fail(d,c){l=!0,c!==void 0&&(s=c),u(d.phase,d);let f=d.meta.asset;return d.message+" ["+d.code+(f?" · "+f:"")+"]"}}}var Ee=[1911,1962,2026],$e=Ee[0];function We(e){return Ee.some(t=>t===e)}function ht(e,t){return typeof e=="number"&&Object.hasOwn(t.calendar,e)}var Ft=["masonry","land","grove","meadow","water","sky"],ee=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Mn=["cover","reflection","landlight","walls"],rt=e=>Mn.some(t=>t===e),ba=[...ee.filter(e=>!rt(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],ga=["mesh.bin.gz","scene.json",...Mn.map(e=>`${e}.webp`)],ya=["placements.json.gz","survey.json"];function St(e,t){return e===$e?t:`${e}-${t}`}function Rr(e,t){return rt(t)?St(e,`${t}.webp`):`${t}.webp`}var An=[...ba,...Ee.flatMap(e=>ga.map(t=>St(e,t)))],xa=[...An,...Ee.flatMap(e=>ya.map(t=>St(e,t)))];function Lr(e,t){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&t==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var Sr="cal-leaves.bin.gz";function Fr(e){return[e.plan,e.ground,Sr,...e.maps,...e.layers]}function Tn(e){return e===null||Q(e)&&he(e.id)&&Ie(e.x)&&Ie(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function va(e,t){return Q(e)&&he(e.terrain,1010,t)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(n=>typeof n=="string"&&/^cal-paint-\d{4}\.webp$/.test(n))&&Ie(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(n=>typeof n=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(n))&&new Set(e.layers).size===e.layers.length&&he(e.objects,1,1e4)&&qe(e.selection)&&Tn(e.landmark)&&Tn(e.belfry)&&typeof e.chambers=="boolean"}function P(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function Q(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function he(e,t=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=n}function Ie(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function de(e,t){return Array.isArray(e)&&e.length===t&&e.every(Ie)}function qe(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function kn(e){return de(e,4)&&e[0]<e[2]&&e[1]<e[3]}function Rn(e,t="local"){let n=Q(e)&&Lr(e.world,e.catalogue);P(Q(e)&&e.format===3&&qe(e.baked)&&qe(e.chronology)&&qe(e.release)&&qe(e.world)&&qe(e.catalogue)&&de(e.years,n?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((l,u,d)=>Number.isInteger(l)&&(!u||l>d[u-1]))&&Q(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&Q(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&kn(e.zone.bounds)&&Q(e.editions)&&Object.keys(e.editions).length===Ee.length&&Q(e.files),"манифест");let o=new Set(t==="web"?An:xa),r=e.sites;if(e.gardens!==void 0){P(!n&&Q(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[l,u,d,c]=e.zone.bounds;for(let[f,m]of Object.entries(e.gardens))P(/^green-[a-z0-9-]{1,48}$/.test(f)&&Q(m)&&typeof m.name=="string"&&m.name.trim()!==""&&m.name.length<=180&&he(m.start,1010,2026)&&he(m.end,m.start+1,2027)&&de(m.view,4)&&m.view[0]>=l&&m.view[0]<=d&&m.view[1]>=u&&m.view[1]<=c&&Math.abs(m.view[2])<=180&&Math.abs(m.view[3])<=60,"точка осмотра сада")}let a=new Set,s=new Set;if(n)P(r===void 0,"предыдущий каталог");else{P(Q(r)&&Object.keys(r).length===9,"памятники Стрелки");for(let[l,u]of Object.entries(r))P(/^[a-z0-9-]{1,60}$/.test(l)&&Q(u)&&he(u.id)&&!a.has(u.id)&&typeof u.name=="string"&&u.name.trim().length>0&&u.name.length<=240,"запись каталога"),a.add(u.id)}for(let l of e.years){let u=e.calendar[l];if(P(va(u,l),`календарь ${l}`),n)P(u.strelka===void 0,"предыдущий календарь");else{let d=u.strelka;P(Array.isArray(d)&&d.length<=a.size&&new Set(d).size===d.length&&d.every(c=>typeof c=="string"&&Q(r)&&Object.hasOwn(r,c)&&u.layers.includes(`cal-model-${c}.bin.gz`)),`маршрут ${l}`);for(let c of d)s.add(c)}for(let d of Fr(u))o.add(d)}P(s.size===a.size,"пропуски в маршруте");let i=new Set;for(let l of Ee){let u=e.editions[l],d=e.calendar[l];P(Q(u)&&u.scene===St(l,"scene.json")&&u.geometry===St(l,"mesh.bin.gz")&&Q(d)&&u.terrain===d.terrain&&qe(u.light)&&!i.has(u.light),`эпоха ${l}`),i.add(u.light)}for(let l of o){let u=e.files[l];P(Q(u)&&qe(u.sha256)&&he(u.bytes,1,16777216),l)}return P(Object.keys(e.files).length===o.size,"набор файлов"),e}function Pr(e,t){return Q(e)&&Ie(e.x)&&Ie(e.z)&&Ie(e.pitch)&&e.pitch>0&&he(e.width,2,2048)&&he(e.depth,2,2048)&&e.x<=t[0]&&e.z<=t[1]&&e.x+(e.width-1)*e.pitch>t[2]&&e.z+(e.depth-1)*e.pitch>t[3]&&de(e.samples,e.width*e.depth)}function zr(e){if(!Q(e)||!he(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&de(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let o of e.opaque)if(!de(o,6)||o[4]>=o[5]||Math.hypot(o[0]-o[2],o[1]-o[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,n=e.points;for(let o=0;o<n.length;o++){let r=n[o],a=n[(o+1)%n.length];if(!de(r,2)||!de(a,2)||r[0]===a[0]&&r[1]===a[1])return!1;t+=r[0]*a[1]-a[0]*r[1]}return t>1e-5}function bt(e){if(!Q(e)||"soot"in e&&(!Ie(e.soot)||e.soot<0||e.soot>1)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!Ft.some(n=>e.pass===n)||!he(e.start,0)||!he(e.length)||e.start%3!==0||e.length%3!==0||!he(e.offset,0)||!he(e.count)||!de(e.box,6))return!1;let t=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||t[1]<=0)?!1:t[0]<=t[3]&&t[1]<=t[4]&&t[2]<=t[5]}function Xt(e,t=$e){P(Q(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===t&&(!("selection"in e)||qe(e.selection))&&(!("probe"in e)||de(e.probe,3))&&kn(e.bounds)&&he(e.byteLength,16,64*1024*1024),"версия и границы"),P(Pr(e.heights,e.bounds),"рельеф"),P(de(e.cover,5)&&e.cover[2]>0&&he(e.cover[3],2,4096)&&he(e.cover[4],2,4096)&&de(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&de(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),P(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(zr),"препятствия"),P(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(bt),"пакеты геометрии");let n=e.draws;return P(Ft.every(o=>n.some(r=>r.pass===o)),"слои квартала"),e}function gt(e,t){P(e.byteLength===t.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);P(n.getUint32(0,!1)===1498886193,"YW01");let o=n.getUint32(4,!0),r=n.getUint32(8,!0),a=n.getUint32(12,!0);P(o>0&&r>0&&r%3===0&&a>0&&16+o*24+r*4+a*32===e.byteLength,"раскладка буферов");let s=new Float32Array(e,16,o*3),i=new Int8Array(e,16+o*12,o*4),l=new Uint8Array(e,16+o*16,o*4),u=new Uint16Array(e,16+o*20,o*2),d=new Uint32Array(e,16+o*24,r),c=new Float32Array(e,16+o*24+r*4,a*8);for(let f=0;f<s.length;f++)P(Ie(s[f]),"координаты");for(let f=3;f<i.length;f+=4)P(i[f]>=0&&i[f]<=17,"материал");for(let f=0;f<d.length;f++)P(d[f]<o,"индексы");for(let f=0;f<c.length;f++)P(Ie(c[f])&&(f%8<4||c[f]>0),"экземпляры");for(let f of t.draws)P(f.start+f.length<=r&&f.offset+f.count<=a,"диапазоны");return{xyz:s,normals:i,paint:l,uv:u,indices:d,instances:c}}var me=Math.PI/180,yt=.115,xt=1500,vt=Math.tan(60*me/2);function Ln(e,t){let{x:n,y:o,z:r,yaw:a,pitch:s}=e,i=Math.cos(a),l=Math.sin(a),u=Math.cos(s),d=Math.sin(s),c=[l*u,d,-i*u],f=[i,0,l],m=[-l*d,u,i*d],h=new Float32Array(16);for(let p=0;p<3;p++)h[p*4]=f[p]/(vt*t),h[p*4+1]=m[p]/vt,h[p*4+2]=c[p]*(xt+yt)/(xt-yt),h[p*4+3]=c[p],f[p]*=vt*t,m[p]*=vt;return h[14]=-2*yt*xt/(xt-yt),{eye:[n,o,r],right:f,up:m,forward:c,clip:h}}function ot(e,t){let n=t.clip,o=t.eye;for(let r=0;r<3;r++)for(let a=-1;a<=1;a+=2){let s=n[3]+a*n[r],i=n[7]+a*n[4+r],l=n[11]+a*n[8+r];if((e[s>0?3:0]-o[0])*s+(e[i>0?4:1]-o[1])*i+(e[l>0?5:2]-o[2])*l+a*n[12+r]<-.05)return!1}return!0}function nt(e,t){let n=Math.max(e[0]-t[0],0,t[0]-e[3]),o=Math.max(e[2]-t[2],0,t[2]-e[5]);return n*n+o*o}function wa(e,t,[n,o,r,a,s,i]){let l=r-n,u=a-o,d=l*l+u*u,c=(t[2]-o)*l-(t[0]-n)*u;if(c*c<.4**2*d)return!1;for(let f=0;f<4;f++){let m=e[f&1?3:0],h=e[f&2?5:2],p=(h-o)*l-(m-n)*u;if(c*p>=0)return!1;let b=c/(c-p),g=(t[0]+b*(m-t[0])-n)*l+(t[2]+b*(h-t[2])-o)*u;if(g<=0||g>=d||t[1]+b*(e[1]-t[1])<=s||t[1]+b*(e[4]-t[1])>=i)return!1}return!0}var at={width:768,height:432};function Sn(e,t,n=[]){let o={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let r of e){let[a,s,i,l,u,d]=r.box;r.pass==="masonry"&&s<0&&u>0&&ot([a,-u,i,l,0,d],t)&&o.mirror.push(r),!(r.pass==="meadow"&&nt(r.box,t.eye)>54**2)&&(r.pass==="sky"||ot(r.box,t)&&!n.some(c=>wa(r.box,t.eye,c)))&&o[r.pass].push(r)}o.water.length||(o.mirror.length=0);for(let r of Object.values(o))r.sort((a,s)=>nt(a.box,t.eye)-nt(s.box,t.eye));return o}var Fn=Array.from({length:12},(e,t)=>{let n=.32/Math.cos(Math.PI/12);return[n*Math.cos(t*Math.PI/6),n*Math.sin(t*Math.PI/6)]}),Ea=.0075;function Te(e,t,n){let o=(t-e.x)/e.pitch,r=(n-e.z)/e.pitch,a=Math.floor(o),s=Math.floor(r);if(!Number.isFinite(o)||!Number.isFinite(r)||a<0||s<0||a+1>=e.width||s+1>=e.depth)return null;let i=o-a,l=r-s,u=s*e.width+a,d=e.samples,c=(1-Math.max(i,l))*d[u]+Math.min(i,l)*d[u+e.width+1]+Math.abs(i-l)*d[u+(i>l?1:e.width)];return Number.isFinite(c)?c:null}function Ta(e,t,n){let o=!1,r=Number.POSITIVE_INFINITY,a=0,s=0,i=e.at(-1);for(let l of e){let u=l[0]-i[0],d=l[1]-i[1];i[1]>n!=l[1]>n&&t<i[0]+u*(n-i[1])/d&&(o=!o);let c=Math.max(0,Math.min(1,((t-i[0])*u+(n-i[1])*d)/(u*u+d*d))),f=t-(i[0]+c*u),m=n-(i[1]+c*d),h=f*f+m*m;h<r&&(r=h,a=f,s=m),i=l}return{inside:o,distance:Math.sqrt(r),dx:a,dz:s,needed:.32}}function _r(e,t,n){if("points"in e)return Ta(e.points,t,n);let[o,r,a]=e.circle,s=t-o,i=n-r,l=Math.hypot(s,i);return{inside:l<a,distance:l,dx:s,dz:i,needed:.32+a}}function Ma(e){if("circle"in e){let[o,r,a]=e.circle;return[o-a,r-a,o+a,r+a]}let t=e.points.map(o=>o[0]),n=e.points.map(o=>o[1]);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}function Pn(e,t){return`${e},${t}`}function Yt(e,t,n){return Math.max(t,Math.min(e,n))}var it=class{grid;area;#e=new Map;constructor(t,n,o){this.grid=t,this.area=n;for(let r of o){let[a,s,i,l]=Ma(r);for(let u=Math.floor((a-.32)/8);u<=Math.floor((i+.32)/8);u++)for(let d=Math.floor((s-.32)/8);d<=Math.floor((l+.32)/8);d++){let c=Pn(u,d),f=this.#e.get(c)??[];f.push(r),this.#e.set(c,f)}}}#t(t,n){return this.#e.get(Pn(Math.floor(t/8),Math.floor(n/8)))??[]}distanceToEdge(t,n){let[o,r,a,s]=this.area;return Math.min(t-o,n-r,a-t,s-n)-.32}support(t,n){if(this.distanceToEdge(t,n)<-1e-8)return"edge";let o=Te(this.grid,t,n);if(o===null)return"unknown";if(o<=.045)return"water";for(let[r,a]of Fn){let s=Te(this.grid,t+r,n+a);if(s===null)return"unknown";if(s<=.045)return"water";if(Math.abs(s-o)>.347)return"slope"}return{x:t,z:n,level:o}}#r(t,n){let o=this.support(t,n);if(typeof o=="string")return o;for(let r of this.#t(t,n)){let a=_r(r,t,n);if(a.inside||a.distance<a.needed-1e-7)return"wall"}return o}safe(t,n){let o=this.#r(t,n);return typeof o=="string"?null:o}#n(){let{samples:t,width:n,pitch:o}=this.grid,r=0,a=0,s=-1/0;for(let i=0;i<t.length;i++){let l=t[i];if(!Number.isFinite(l))return null;s=Math.max(s,l),i%n>0&&(r=Math.max(r,Math.abs(l-t[i-1]))),i>=n&&(a=Math.max(a,Math.abs(l-t[i-n])))}return s>.045?Math.hypot(r,a)/o:null}#o(t,n,o,r){for(let i of this.#t(t,n)){let l=_r(i,t,n);if((l.inside&&"points"in i?-l.distance:l.distance)+o<l.needed-1e-7)return!0}let a=o*r,s=Te(this.grid,t,n);if(s===null)return!1;if(s+a<=.045)return!0;for(let[i,l]of Fn){let u=Te(this.grid,t+i,n+l);if(u!==null&&(u+a<=.045||Math.abs(u-s)>.347+2*a))return!0}return!1}landing(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return{kind:"blocked"};let o=this.#r(t,n);if(typeof o!="string")return{kind:"kept",foot:o};let r=this.#n(),[a,s,i,l]=this.area;if(r===null||i-a<2*.32||l-s<2*.32)return{kind:"blocked"};let u=null,d=1/0,c=(m,h)=>{let p=(m-t)**2+(h-n)**2;if(p>d+1e-10)return!1;let b=this.safe(m,h);return b?((!u||p<d-1e-10||Math.abs(p-d)<=1e-10&&(m<u.x||m===u.x&&h<u.z))&&(u=b,d=p),!0):!1},f=(m,h,p,b)=>{let g=Yt(t,m,p),y=Yt(n,h,b);if((g-t)**2+(y-n)**2>d+1e-10||c(g,y))return;let v=(m+p)*.5,E=(h+b)*.5,M=Math.hypot(p-m,b-h);if(!this.#o(v,E,M*.5,r)){if(c(v,E),M<=Ea){c(m,h),c(p,h),c(m,b),c(p,b),c(v,y),c(g,E);return}p-m>=b-h?(t<=v&&f(m,h,v,b),f(v,h,p,b),t>v&&f(m,h,v,b)):(n<=E&&f(m,h,p,E),f(m,E,p,b),n>E&&f(m,h,p,E))}};return f(a+.32,s+.32,i-.32,l-.32),u?{kind:"moved",foot:u,reason:o}:{kind:"blocked"}}#a(t,n,o){let[r,a,s,i]=this.area,l=Yt(t.x+n,r+.32,s-.32),u=Yt(t.z+o,a+.32,i-.32),d=l!==t.x+n||u!==t.z+o?"edge":null,c;for(let m=0;m<4;m++){let h=!1;for(let p of this.#t(l,u)){let b=_r(p,l,u);if(b.distance>=b.needed&&!b.inside)continue;if(c=p.id,d="wall",b.inside||b.distance<1e-9)return{...t,limit:d,object:c};let g=(b.needed-b.distance+1e-6)/b.distance;l+=b.dx*g,u+=b.dz*g,h=!0;break}if(!h)break}let f=this.#r(l,u);return typeof f=="string"?{x:t.x,z:t.z,level:t.level,limit:d??f,object:c}:Math.abs(f.level-t.level)>.0625*1.04||Math.hypot(l-t.x,u-t.z)>Math.hypot(n,o)+1e-4?{x:t.x,z:t.z,level:t.level,limit:"slope"}:{...f,limit:d,object:c}}move(t,n,o){let r=Math.hypot(n,o);if(!Number.isFinite(r)||r>2)throw new RangeError("Недопустимый шаг");let a=Math.max(1,Math.ceil(r/.0625)),s={x:t.x,z:t.z,level:t.level,limit:null};for(let i=0;i<a;i++)s=this.#a(s,n/a,o/a);return s}};var jt={x:775,z:379,yaw:-52*me,pitch:8.5*me};function Kt(e){let t=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...jt,yaw:jt.yaw+t*18*me,pitch:jt.pitch-t*4*me}}var Zt=2.16,Dr=.24,_t=.0021,Pt=83*me;function $t(e,t,n,o,r){return Number(e.has(t)||o!==void 0&&e.has(o))-Number(e.has(n)||r!==void 0&&e.has(r))}function _n(e){return{straight:$t(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:$t(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:$t(e,"KeyL","KeyJ"),tilt:$t(e,"KeyI","KeyK")}}function zn(e){return Math.max(-Pt,Math.min(Pt,e))}var zt=class{year;ground;#e;#t;#r;#n=null;#o;constructor(t,n=jt){this.ground=new it(t.heights,t.bounds,t.barriers);let o=this.ground.safe(n.x,n.z);if(!o||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=t.year,this.#e=o,this.#t=n.yaw,this.#r=zn(n.pitch)}get pose(){let{x:t,z:n,level:o}=this.#e;return{x:t,z:n,y:o+1.7,yaw:this.#t,pitch:this.#r}}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:t,z:n}=this.#e;return this.ground.distanceToEdge(t,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return;let o=this.#t+t;this.#t=Math.atan2(Math.sin(o),Math.cos(o)),this.#r=zn(this.#r+n)}step(t,n){if(!Number.isFinite(n)||n<=0)return;let{side:o,straight:r,turn:a,tilt:s}=t,i=Math.min(n,Dr);if((a||s)&&this.look(a*i*1.52,s*i*1.28),!o&&!r)return;let l=i*Zt/Math.max(1,Math.hypot(o,r)),u=Math.sin(this.#t),d=Math.cos(this.#t),c=this.ground.move(this.#e,(u*r+d*o)*l,(-d*r+u*o)*l);this.#e=c,this.#n=c.limit,this.#o=c.object}};function Dn(e,t){let o=new it(e.heights,e.bounds,e.barriers).landing(t.x,t.z);if(o.kind==="blocked")return o;let{x:r,z:a}=o.foot,s=new zt(e,{x:r,z:a,yaw:t.yaw,pitch:t.pitch});return{...o,world:s}}var In="yaroslavl-walk:strelka";function Bn(e,t){return`terrain/${e.calendar[t].terrain}`}function Un(e,t){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,o=Lr(n.world,n.catalogue)&&!!t.sites,r=!!t.gardens&&n.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&n.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",[a,s,i,l]=o?[628,205,944,382]:t.zone.bounds,u=(d,c,f)=>typeof d=="number"&&Number.isFinite(d)&&d>=c&&d<=f;return Object.keys(n).length===13&&n.version===1&&(o||r||n.world===t.world&&n.catalogue===t.catalogue)&&n.zone===t.zone.name&&n.coordinates===1&&n.axes===t.zone.axes&&ht(n.year,t)&&(!o||![1902,1919,2014].includes(n.year))&&n.support===Bn(t,n.year)&&u(n.x,a,i)&&u(n.z,s,l)&&u(n.level,-100,1e3)&&u(n.yaw,-Math.PI,Math.PI)&&u(n.pitch,-Pt,Pt)}function ka(e,t){let{x:n,z:o,yaw:r,pitch:a}=e.pose,s=e.ground.safe(n,o);if(!s)throw new Error("Позиция не подтверждена.");let i={version:1,world:t.world,catalogue:t.catalogue,zone:t.zone.name,coordinates:1,axes:t.zone.axes,year:e.year,x:n,z:o,support:Bn(t,e.year),level:s.level,yaw:r,pitch:a};if(!Un(i,t))throw new Error("Недопустимая позиция.");return i}function Ir(e,t){if(t.year!==e.year)return!1;let n=t.ground.safe(e.x,e.z);return n!==null&&Math.abs(n.level-e.level)<1e-5}var Jt=class{#e;#t;#r;#n=!1;constructor(t,n=()=>window.localStorage){this.#e=n,this.#t=t}read(){if(this.#n)return{kind:"unavailable"};let t;try{t=this.#e().getItem(In)}catch{return this.#n=!0,{kind:"unavailable"}}if(t===null)return{kind:"empty"};if(!t||t.length>2048)return{kind:"invalid"};try{let n=JSON.parse(t);return Un(n,this.#t)?(this.#r=t,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(t){if(this.#n)return!1;let n=JSON.stringify(ka(t,this.#t));if(n===this.#r)return!0;try{return this.#e().setItem(In,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};function Ra(e,t,n){let o=Math.hypot(e,t),r=Math.min(o,n),a=Math.max(0,(r/n-.13)/(1-.13)),s=o>0?1/o:0;return{x:r*e*s,y:r*t*s,side:a*e*s,straight:-a*t*s}}var Br={x:0,y:0,side:0,straight:0},Ur=class{#e;#t;#r=1;#n=Br;get ids(){return[this.#t,this.#e].flatMap(t=>t?[t.id]:[])}get steering(){return this.#n}get stick(){return this.#e}begin(t,n,o){if(this.ids.includes(t.id))return!1;if(t.x<n*.5){if(this.#e||o.radius<=0)return!1;let r=Math.hypot(t.x-o.x,t.y-o.y)<=o.radius*1.64;this.#e=r?{id:t.id,x:o.x,y:o.y}:t,this.#r=o.radius,this.move(t)}else{if(this.#t)return!1;this.#t=t}return!0}move(t){if(this.#e?.id===t.id&&(this.#n=Ra(t.x-this.#e.x,t.y-this.#e.y,this.#r)),this.#t?.id!==t.id)return;let n=t.x-this.#t.x,o=t.y-this.#t.y;if(!(Math.hypot(n,o)<.45))return this.#t=t,{dx:n,dy:o}}end(t){this.#e?.id===t&&(this.#n=Br,this.#e=void 0),this.#t?.id===t&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#n=Br}};function Cn(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function Nn(e,t,n){let o=new Ur,r=t.querySelector(".thumb");if(!r)throw new Error("Не найден джойстик.");let a=()=>{let{x:d,y:c}=o.steering;r.style.transform=`translate(${d}px, ${c}px)`,t.toggleAttribute("data-held",!!o.stick),o.stick||t.style.removeProperty("transform")};function s(d){document.body.dataset.touch="true";let c=t.getBoundingClientRect(),f=c.x+c.width/2,m=c.y+c.height/2;if(o.begin(Cn(d),e.clientWidth,{x:f,y:m,radius:c.width*.31})){if(o.stick?.id===d.pointerId){let h=o.stick;t.style.transform=`translate(${h.x-f}px,${h.y-m}px)`,a()}e.setPointerCapture(d.pointerId)}}function i(d){let c=o.move(Cn(d));if(c){let f=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));n(c.dx*f,-c.dy*f*.82)}else o.stick?.id===d.pointerId&&a()}function l(d){let c=o.stick?.id===d.pointerId;o.end(d.pointerId),c&&a()}function u(){let d=o.ids;o.clear(),a();for(let c of d)e.hasPointerCapture(c)&&e.releasePointerCapture(c)}return{begin:s,move:i,end:l,clear:u,axes:()=>o.steering}}var La=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function Vn(e,t,n){let o=new Set,r=null,a=!1,s=!1,i=null,l=Nn(e,t,(m,h)=>{let p=n.active();p&&(p.look(m,h),a=!0,n.hint(""))}),u=()=>{o.clear(),l.clear(),r&&e.hasPointerCapture(r.id)&&e.releasePointerCapture(r.id),r=null,i=null,a=!1,s=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",m=>{if(!(!n.active()||m.metaKey||m.ctrlKey||m.altKey)){if(m.code==="Escape"||m.code==="KeyP"){m.preventDefault(),n.pause();return}if(m.code==="KeyM"&&!m.repeat){m.preventDefault(),n.map();return}La.has(m.code)&&(m.preventDefault(),m.repeat||o.add(m.code))}}),document.addEventListener("keyup",m=>o.delete(m.code)),window.addEventListener("blur",n.pause),screen.orientation?.addEventListener("change",u),matchMedia("(orientation: portrait)").addEventListener("change",u),window.addEventListener("pagehide",n.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&n.pause()}),e.addEventListener("touchstart",m=>{m.cancelable&&n.active()&&m.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",m=>{if(!(!n.active()||m.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),m.pointerType==="touch"){l.begin(m),n.hint("");return}e.setPointerCapture(m.pointerId),r={id:m.pointerId,x:m.clientX,y:m.clientY,moved:!1}}});let d=()=>{n.active()&&n.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",m=>{if(m.pointerType==="touch"){l.end(m);return}if(!r||r.id!==m.pointerId)return;let h=!r.moved;if(r=null,!n.active()||!h||m.pointerType!=="mouse")return;if(!e.requestPointerLock){d();return}let p={x:m.clientX,y:m.clientY};i=p;let b=()=>{i===p&&(i=null,d())};try{e.requestPointerLock()?.catch(b)}catch{b()}});function c(m){m.pointerType==="touch"?l.end(m):r?.id===m.pointerId&&(r=null)}e.addEventListener("pointercancel",c),e.addEventListener("lostpointercapture",c),document.addEventListener("pointerlockerror",()=>{i&&(i=null,d())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!n.active()||!i){document.exitPointerLock();return}s=!0,r=null,n.hint("")}else s&&(s=!1,n.pause())}),document.addEventListener("mousemove",m=>{let h=n.active();if(h&&document.pointerLockElement===e&&s){if(!m.movementX&&!m.movementY)return;if(i){let{x:p,y:b}=i;if(i=null,m.movementX===-p&&m.movementY===-b)return}h.look(m.movementX*_t,-m.movementY*_t),a=!0}}),e.addEventListener("pointermove",m=>{let h=n.active();if(m.pointerType==="touch"){h&&l.move(m);return}if(!h||!r||r.id!==m.pointerId||document.pointerLockElement===e)return;let p=m.clientX-r.x,b=m.clientY-r.y;!r.moved&&Math.hypot(p,b)<3||(h.look(p*_t,-b*_t),r={id:m.pointerId,x:m.clientX,y:m.clientY,moved:!0},a=!0,n.hint(""))});function f(m,h){let p=_n(o),{side:b,straight:g}=l.axes();p.side+=b,p.straight+=g,m.step(p,h);let y=a||o.size>0||b!==0||g!==0;return a=!1,y}return{advance:f,clear:u}}var Me={from:1911,to:1912},wt=e=>Me.from<=e&&e<Me.to;var Sa={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},On={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},Dt={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},Fa={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},Gn={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},Pa={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},je={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},za={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function ce(e,t,n,o,r=0){return{id:e,cover:t,...Me,...n,priority:za[t],points:o,width:r}}var It=ce("sobornaya","square",Sa,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),Nr=[It,ce("west-yard","court",On,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),ce("school-yard","court",On,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),ce("volga","bank",Gn,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),ce("kotorosl","bank",Gn,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),ce("orchard","turf",Dt,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),ce("north-verge","turf",Dt,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),ce("west-verge","turf",Dt,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),ce("carriage-verge","worn",Fa,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),ce("belfry-verge","turf",Dt,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),ce("lime-verge","turf",Dt,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),ce("through","foot",je,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),ce("cathedral","foot",je,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[705.3,-275.7]],3.25),ce("carriage","cart",Pa,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],4.95),ce("crossing","sand",je,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),ce("close","foot",je,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),ce("school","sand",je,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),ce("south","foot",je,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),ce("bypass","foot",je,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),ce("riverside","foot",je,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],Cr={confidence:"B",sources:["sobor67","sobor68","yw165"],note:"На видах с площади различимы провисающие цепи. Количество столбиков, шаг и разрыв прохода условны."},qn={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},Vr=[{id:"chain-road",...Me,...Cr,a:[641,-262.86],b:[676.5,-281.66],spans:10,linked:!0},{id:"chain-north",...Me,...Cr,a:[663,-244],b:[678.3,-260.2],spans:6,linked:!0},{id:"chain-south",...Me,...Cr,a:[685.2,-269.6],b:[694.4,-286.5],spans:5,linked:!0},{id:"portico-south",...Me,...qn,a:[732.98,-322.05],b:[740.45,-310.15],spans:6,linked:!1},{id:"portico-north",...Me,...qn,a:[743.05,-306.03],b:[749.48,-295.8],spans:5,linked:!1}],Or={id:"pendant",...Me,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},Qt={id:"west-door",...Me,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},Wn=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],Ni=[...new Set([...Nr,...Vr,Or,Qt].flatMap(e=>e.sources))];var Z={matte:0,iron:1,glass:2,blade:3,wood:4},Hr=10,Gr=([e,t,n],[o,r,a])=>[e-o,t-r,n-a],qr=([e,t,n],[o,r,a])=>[t*a-n*r,n*o-e*a,e*r-t*o],Wr=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function le(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var ge=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,n,o,r,a=Z.matte,s=r){let i=Wr(qr(Gr(n,t),Gr(o,t)));this.vertices.push(...t,...i,...r,a,...n,...i,...r,a,...o,...i,...s,a)}quad(t,n,o,r,a,s){this.triangle(t,n,o,a,s),this.triangle(t,o,r,a,s)}box(t,n,o,r){let a=s=>[t[0]+((s&1)-.5)*n[0],t[1]+((s>>1&1)-.5)*n[1],t[2]+((s>>2&1)-.5)*n[2]];for(let[s,i,l,u]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(a(s),a(i),a(l),a(u),o,r)}tube(t,n,o,r,a,s=Z.matte,i=8){let l=Wr(Gr(n,t)),u=Wr(qr(Math.abs(l[2])>.94?[0,1,0]:[0,0,1],l)),d=qr(l,u),c=(f,m,h)=>{let p=(h+.5)*2*Math.PI/i,b=m*Math.cos(p),g=m*Math.sin(p);return[f[0]+b*u[0]+g*d[0],f[1]+b*u[1]+g*d[1],f[2]+b*u[2]+g*d[2]]};for(let f=0;f<i;f++){let m=c(t,o,f),h=c(t,o,f+1),p=c(n,r,f+1),b=c(n,r,f);o>0&&this.triangle(m,h,p,a,s),r>0&&this.triangle(m,p,b,a,s)}}turn(t,n,o,r=10){for(let a=1;a<o.length;a++){let[s,i]=o[a-1],[l,u,d,c]=o[a];this.tube([t,n,s],[t,n,l],i,u,d,c,r)}}};var oe=[.135,.151,.143],ie=[.269,.246,.193],Se=[.727,.687,.589],Hn=[.804,.772,.673],st=[.232,.155,.106],{wood:Et,glass:er}=Z,q=Z.iron,tr=.815,Tt={reach:.92,level:5.15,angle:1.139};function Xr(e){let t=new ge;if(!e)return t.turn(0,0,[[-.14,.161,Se],[.9,.13,Se],[.965,0,oe]],6),t;t.turn(0,0,[[-.14,.175,Se],[.085,.175,le(Se,.6)],[.124,.16,Se],[.16,.158,le(Se,.86)],[.187,.142,Hn],[.763,.137,Se],[.773,.14,ie,q],[.86,.14,oe,q],[.87,.137,ie,q],[.92,.137,Hn],[.938,.149,oe,q],[.971,.149,ie,q],[1.016,.057,oe,q],[1.029,0,ie,q]],8);for(let n of[-1,1])t.tube([n*.11,0,tr],[n*.175,0,tr],.029,.025,oe,q,6);return t}function Xn(){let e=new ge,t=(n,o)=>{let r=n*Math.PI/6,a=o*Math.PI/2+.785,s=.0096*Math.cos(a);return[(.064+s)*Math.cos(r),.0096*Math.sin(a),(.03+s)*Math.sin(r)]};for(let n=0;n<12;n++)for(let o=0;o<4;o++)e.quad(t(n,o),t(n,o+1),t(n+1,o+1),t(n+1,o),oe,q);return e}function Yn(){let e=new ge;return e.tube([-.51,0,0],[.51,0,0],.017,.017,oe,q,5),e}function $n(){let e=new ge;e.turn(0,0,[[-.18,.18,oe],[.14,.18,oe],[.21,.12,ie],[.65,.105,oe],[.71,.077,ie],[2.95,.048,oe],[3.22,.164,oe]]),e.turn(0,0,[[3.19,.25,oe],[3.25,.25,ie],[3.68,.301,[.695,.72,.69],er],[3.692,.347,oe],[3.742,.34,ie],[3.938,.076,oe],[4.032,0,ie]],4);for(let t of[-1,1])for(let n of[-1,1])e.tube([.175*t,.175*n,3.239],[.217*t,.217*n,3.68],.022,.025,oe,q,4);return e}function Yr(e){let t=new ge;t.turn(0,0,[[-.19,.166,st],[.13,.16,oe,q],[.23,.116,ie,q],[5.7,.079,st,Et],[5.82,.095,oe,q],[5.85,0,ie,q]],e?10:6);let n=Tt.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[n,0,5.89],[n,0,5.49]],r=(s,i)=>{for(let l=1;l<s.length;l++)t.tube(s[l-1],s[l],i,i,oe,q,6)};if(r(o,.029),e){r([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),r([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let s of[.48,.63,2.1,5.13,5.64])t.tube([0,0,s],[0,0,s+.073],.135-s*.007,.135-s*.007,oe,q,10)}let a=[.71,.737,.69];return t.turn(n,0,[[4.91,0,oe],[4.964,.088,ie,q],[5.044,.182,a,er],[5.171,.206,a,er],[5.271,.157,a,er],[5.288,.237,oe,q],[5.326,.24,ie,q],[5.379,.115,oe,q],[5.485,.09,oe,q],[5.516,0,ie,q]],e?12:6),t}function _a(e,t){let a=[.74,.695,.566],s=[.225,.231,.229],i=(l,u)=>{let d=l/8,c=Math.max(0,1-d*d*13);return[u,1.527*d,4.12+.032+.39*(1-d*d)+.19*c-.08*(-1.128-u)]};e.box([-1.128,0,4.12],[.103,3.292,.102],a,q);for(let l=-8;l<8;l++){let u=i(l,-1.128),d=i(l+1,-1.128);e.quad(u,i(l,0),i(l+1,0),d,s,q),e.tube(u,d,.043,.043,a,q,6),t&&l%3===0&&e.tube(u,i(l,0),.015,.015,ie,q,4)}for(let l of[-1,1]){let u=l*1.29;if(e.box([-.55,u,4.12],[1.1,.106,.094],ie,q),e.box([-1.034,u,.633],[.214,.214,.59],Se),e.tube([-1.034,u,.9],[-1.034,u,4.12],.07,.054,a,q,8),e.tube([-1.034,u,3.54],[-1.034,.66*u,4.12],.028,.028,a,q,6),e.tube([-1.034,u,3.54],[-.63,u,4.12],.028,.028,ie,q,6),!!t){for(let d of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,u,[[d-.058,.059,ie],[d,.112,ie,q],[d+.038,.106,a,q],[d+.075,.052,ie,q]],8);for(let[d,c,f]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=h=>{let p=h*Math.PI/6,b=f*(1.385-.069*h);return[-1.128,l*(d+b*Math.sin(p)),c-b*Math.cos(p)]};for(let h=0;h<15;h++)e.tube(m(h),m(h+1),.019,.019,a,q,4)}e.tube([-1.128,0,4.12],[-1.128,l*.398,4.47],.025,.025,a,q,5),e.tube([-1.128,l*.42,4.14],[-1.128,l*1.1,4.332],.02,.02,a,q,5)}}if(t){for(let l=-10;l<=10;l++)e.tube([-1.128,l*.115,4.084],[-1.128,l*.115,3.971],.043,.01,a,q,4);e.turn(-1.128,0,[[4.68,.061,ie],[4.776,.077,a,q],[4.887,0,a,q]],8)}}function $r(e){let t=new ge;for(let n=0;n<3;n++){let o=1.38-.18*n,r=3.37-.19*n,a=.137*n;t.box([-.5*o,0,a+.03],[o+.2,r,.166],le(Se,.81+n*.061)),t.box([-.5*o-.046,0,a+.116],[o+.15,r+.04,.034],Se)}t.box([-.194,0,1.786],[.298,2.2,2.82],le(st,.57),Et),t.box([-.275,0,3.251],[.316,2.378,.201],le(Se,.77));for(let n of[-1,1]){let o=n*1.134;t.box([-.237,o,1.785],[.346,.224,2.81],le(Se,.9));let r=n*.508;if(t.box([-.371,r,1.765],[.055,.979,2.705],le(st,1.31),Et),!e)continue;for(let[s,i]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,r,s],[.031,.779,i],le(st,.79),Et),t.box([-.421,r,s],[.031,.715,i-.061],le(st,1.6),Et),t.box([-.441,r,s],[.031,.602,i-.141],le(st,1.23),Et);let a=[.689,.512,.266];for(let s of[1.374,1.588])t.tube([-.403,n*.092,s],[-.518,n*.092,s],.038,.033,a,q);t.tube([-.518,n*.092,1.35],[-.518,n*.092,1.613],.026,.026,a,q)}return _a(t,e),t}var rr={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};function Ke(e,t,n=[1,1,1],o=1,r=0){return{point:e,yaw:t,size:n,tint:o,pitch:r}}function Ia(e,t,n){let o=t[0]-e[0],r=t[1]-e[1],a=Math.hypot(o,r),s=Math.min(.48,.122*a),i=u=>[e[0]+u*o,e[1]+u*r,e[2]+tr+(t[2]-e[2])*u-4*s*u*(1-u)];function l(u,d){let c=[];for(let f=0;f<u;f++){let m=(f+.5)/u,h=(t[2]-e[2]+4*s*(2*m-1))/u,p=Math.atan2(h,a/u),b=Math.hypot(a/u,h),g=d?b/.102:b;c.push(Ke(i(m),n,[g,1,1],d&&f%2?-1:1,p))}return c}return{centre:i(.5),links:l(Math.round(a/.102),!0),line:l(10,!1)}}function nr(e,[t,n]){let o=e(t,n);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[t,n,o]}function jn(e,t=!1){let n=[],o=[],r=[],a=[];for(let{a:E,b:M,spans:D,linked:z}of Vr){let T=Math.atan2(M[1]-E[1],M[0]-E[0]),U;for(let k=0;k<=D;k++){let w=E[0]+(M[0]-E[0])*k/D,L=E[1]+(M[1]-E[1])*k/D,C=nr(e,[w,L]),V=z?1:.73;r.push(Ke(C,T,[V,V,V],.91+.12*(k*7%11)/10)),z&&U&&a.push(Ia(U,C,T)),U=C,o.push([w,L,.17*V]),z||n.push({host:"school",edge:[w,L,w,L,.16*V]})}z&&n.push({host:"cathedral",edge:[...E,...M,.16]})}let s=Ke(nr(e,Or.at),Tt.angle),[i,l,u]=s.point;n.push({host:"tower",edge:[i,l,i,l,.16]}),o.push([i,l,.18]);let d={type:"pendant",x:i+Tt.reach*Math.cos(s.yaw),y:l+Tt.reach*Math.sin(s.yaw),z:u+Tt.level},c=Ke(nr(e,Qt.at),Qt.angle),f=Math.cos(c.yaw),m=Math.sin(c.yaw),h=(E,M)=>[c.point[0]-M*f-E*m,c.point[1]-M*m+E*f],p=[h(-1.72,0),h(-1.72,1.48),h(1.72,1.48),h(1.72,0)],b=1.48/2;n.push({host:"cathedral",edge:[...h(-1.72+b,b),...h(1.72-b,b),b]});let[g,y]=rr.lamp,v=t?Ke(nr(e,[g,y]),.33):void 0;return v&&(o.push([g,y,.18]),n.push({host:"school",edge:[g,y,g,y,.15]})),{posts:r,spans:a,pole:s,portal:c,steps:p,emitter:d,feet:o,barriers:n,lamp:v}}var Ct=[620,-370,176,160],[Bt,ct,Kn,jr]=Ct,pe=2.5,Ba=Math.SQRT1_2/pe,xe=Kn*pe,lt=jr*pe,Ze=xe*lt,Kr=e=>Math.min(1,Math.max(0,e)),Mt=e=>{let t=Kr(e);return t*t*(3-2*t)},or=e=>Math.round(255*Kr(e));function Nt(e,t){let n=Math.floor((e-Bt)*pe),o=Math.floor((t-ct)*pe);return n<0||o<0||n>=xe||o>=lt?-1:n+o*xe}function Ut(e,t,n,o=!1){let r=1/0,a=!1,s=e[o?e.length-1:0],i=s[0],l=s[1];for(let u=o?0:1;u<e.length;u++){let d=e[u][0],c=e[u][1],f=d-i,m=c-l,h=Kr(((t-i)*f+(n-l)*m)/(f*f+m*m||1)),p=t-i-f*h,b=n-l-m*h;r=Math.min(r,p*p+b*b),o&&l>n!=c>n&&t<i+(n-l)*f/m&&(a=!a),i=d,l=c}return Math.sqrt(r)*(o&&!a?-1:1)}function ar(e,t,n){let o=Kn,r=0,a=jr,s=0;for(let[c,f]of e)o=Math.min(o,c-Bt-t),r=Math.max(r,c-Bt+t),a=Math.min(a,f-ct-t),s=Math.max(s,f-ct+t);let i=Math.max(0,Math.floor(o*pe)),l=Math.min(xe,Math.ceil(r*pe)),u=Math.max(0,Math.floor(a*pe)),d=Math.min(lt,Math.ceil(s*pe));for(let c=u;c<d;c++)for(let f=i;f<l;f++)n(f+c*xe,Bt+(f+.5)/pe,ct+(c+.5)/pe)}function Ua(e){let t=new Float32Array(Ze).fill(10),n=[];for(let o of e){if(o.length<3)continue;let r=jr,a=0;for(let[,s]of o)r=Math.min(r,s-ct),a=Math.max(a,s-ct);for(let s=Math.max(0,Math.floor(r*pe));s<Math.min(lt,Math.ceil(a*pe));s++){n.length=0;let i=ct+(s+.5)/pe,[l,u]=o[o.length-1];for(let[d,c]of o)u>i!=c>i&&n.push((l+(d-l)*(i-u)/(c-u)-Bt)*pe),l=d,u=c;n.sort((d,c)=>d-c);for(let d=1;d<n.length;d+=2){let c=Math.max(0,Math.floor(n[d-1])),f=Math.min(xe,Math.ceil(n[d]));f>c&&t.fill(0,s*xe+c,s*xe+f)}}}for(let o of[1,-1]){let r=o*xe;for(let a=1;a<lt;a++){let s=o===1?a*xe:Ze-1-a*xe;for(let i=0;i<xe;i++){let l=s+i*o,u=Math.min(t[l],t[l-r]+1/pe);i>0&&(u=Math.min(u,t[l-o]+1/pe,t[l-r-o]+Math.SQRT2/pe)),i+1<xe&&(u=Math.min(u,t[l-r+o]+Math.SQRT2/pe)),t[l]=u}}}return t}var Je=1,Ca=2;function Zn(e,t){let n=new Uint8Array(Ze*4),o=new Uint8Array(Ze),r=new Uint8Array(Ze),a=new Float32Array(Ze),s=Ua(e.walls);ar(It.points,0,(c,f,m)=>{let h=Ut(It.points,f,m,!0);if(h<=0||(e.level(f,m)??0)<.35)return;let p=4*c;a[c]=.46*Math.sin(f*1.03-m*.69)+.32*Math.sin(m*1.7+f*.72)+.22*Math.cos(f*3.1+m*2.7),n[p+1]=or(.28+.047*a[c]),n[p+2]=255,n[p+3]=Math.round(128*Mt(h/8))});function i(c,f,m){n[c]=Math.round(n[c]+(f-n[c])*m)}function l(c){let{points:f,cover:m}=c;ar(f,0,(h,p,b)=>{let g=h*4;if(!n[g+3])return;let y=Ut(f,p,b,!0),v=Mt((y+1.23*a[h])/(m==="bank"?6:3));m==="court"?i(g+1,110,v):i(g,or((m==="bank"?.94:m==="worn"?.58:.8)+.15*a[h]),v)})}function u({points:c,width:f},m){let h=f*.5;ar(c,h+1.7,(p,b,g)=>{let y=p*4;if(!n[y+3])return;let v=Ut(c,b,g),E=h-v,M=Mt(.49+E*.71+.345*a[p]);if(m==="verge"){i(y,204,M);return}E>=-Ba&&(r[p]=Je),i(y,0,Math.max(M,Mt(.68+E*1.6)));let D=(m==="sand"?228:m==="foot"?189:158)+a[p]*13;i(y+1,D,M),m==="cart"&&(n[y+2]=or(v/2.5))})}for(let c of[...Nr].sort((f,m)=>f.priority-m.priority)){if(c===It)continue;let{cover:f}=c;f==="cart"||f==="foot"||f==="sand"?u(c,f):l(c)}for(let c of e.verge)u(c,"verge");for(let c of e.ways)u(c,"sand");function d([c,f,m],h){let p=h?3.5+m:1.05+m;ar([[c,f]],p,(b,g,y)=>{let v=Math.hypot(c-g,f-y)-m,E=b*4;if(!(v>p||!n[E+3])){if(h){let M=Mt(1-v/3.5);o[b]=Math.max(o[b],or(M)),n[E]=Math.round(n[E]*(1-M*.68)),n[E+1]=Math.round(n[E+1]*(1-M*.67)),v<.62&&(r[b]|=Ca)}else v<.28&&(r[b]|=Je);s[b]=Math.min(s[b],Math.max(0,v)*(h?.83:1.86))}})}for(let c=0;c<Ze;c++)s[c]<.51&&(r[c]=Je);for(let c of e.stems)d(c,!0);for(let c of t)d(c,!1);for(let c=0;c<Ze;c++){let f=c*4;if(!n[f+3]){r[c]=Je;continue}let m=s[c];m<2.1&&(n[f]=Math.round(n[f]*Mt(m/.93)),n[f+3]===128&&(n[f+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:n,shelter:o,blocked:r}}function Zr(e){if(e!=="#sobornaya-1911")return;let[,t,n,o,r,a]=Wn;return{name:t,year:Me.from,view:{x:n,z:-o,yaw:r*me,pitch:-a*me}}}function Na(e,[t,n,o,r,a]){let s=Math.atan2(r-n,o-t),i=Math.cos(s)*a,l=Math.sin(s)*a;return{id:e,points:[[t-i-l,-n+l-i],[o+i-l,-r-l-i],[o+i+l,-r-l+i],[t-i+l,-n+l+i]]}}function Jn(e,t){let n=t.calendar[e.year],o=t.sites?.["demidov-law"];if(!wt(e.year)||!o||!n.strelka?.includes("demidov-law")||n.landmark?.key!=="usp-19"||n.belfry?.key!=="bell-19")return;let r={school:o.id,cathedral:n.landmark.id,tower:n.belfry.id};if(!Object.values(r).every(u=>e.barriers.some(d=>d.id===u)))return;let a=(u,d)=>Te(e.heights,u,-d),s=jn(a,!0),i={level:a,stems:[],walls:[s.steps],ways:[],verge:[]};for(let u of e.barriers)if("circle"in u){let[d,c,f]=u.circle;i.stems.push([d,-c,f])}else i.walls.push(u.points.map(([d,c])=>[d,-c]));for(let u of rr.ways){let d={width:u.width,points:u.points.map(([c,f])=>[c,f])};(u.cover==="verge"?i.verge:i.ways).push(d)}let l=Zn(i,s.feet);return{fixtures:s,field:l,terrain:{level:a,stems:i.stems},surveyed:e.barriers,barriers:s.barriers.map(({host:u,edge:d})=>Na(r[u],d))}}var Va=new TextDecoder("utf-8",{fatal:!0});function At(e){try{return JSON.parse(Va.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function ut(e,t,n){let o={asset:n,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new ne("SIZE","integrity",o);let r=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new ne("CRYPTO","integrity",o)})):(void 0)(new Uint8Array(e));if(Array.from(r,s=>s.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new ne("HASH","integrity",o);return e}async function Jr(e,t){let n=new Uint8Array(t),o=e.getReader(),r=0;try{for(;;){let a=await o.read();if(a.done)break;if(r+a.value.byteLength>t)throw await o.cancel(),new ne("SIZE","integrity",{bytes:r+a.value.byteLength});n.set(a.value,r),r+=a.value.byteLength}}finally{o.releaseLock()}return r===t?n.buffer:n.slice(0,r).buffer}async function ir(e,t){return Jr(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var Qn=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],sr=Qn.length,eo=/^[a-z0-9_-]{1,60}$/,Qr=[586,16,400,512];async function to(e,t,n,o){P(Q(e)&&e.era===n.terrain&&de(e.bounds,4)&&e.bounds.every((c,f)=>c===o[f])&&Pr(e.heights,o)&&de(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&de(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(zr),"план местности");let r=[],a=new Set,s=e.growth;P(s===void 0||Q(s),"посадки");let i=s&&Object.hasOwn(s,t)?s[t]:{};P(Q(i),"посадки этого года");let l=new Map;for(let[c,f]of Object.entries(i))P(/^[1-9]\d{0,8}$/.test(c)&&typeof f=="number"&&f>=.45&&f<1,"размер посадки"),l.set(Number(c),f);let u=0;for(let c of e.entries){P(Array.isArray(c)&&c.length===6,"размещение");let[f,m,h,p,b,g]=c;if(P(Number.isInteger(f)&&f>u&&f<=4294967295&&typeof m=="string"&&eo.test(m)&&Number.isInteger(h)&&Number.isInteger(p)&&h<p&&de(b,sr)&&b.slice(4,8).every(y=>y>0)&&(g===null||Q(g)),"объект календаря"),u=f,!(t<h||t>=p)){if(g!==null){if(P(!l.has(f),"посадка не может перемещаться"),!Object.hasOwn(g,t))continue;let y=g[t];P(de(y,2),"положение на реке");let v=b.slice();v[0]=y[0],v[2]=y[1],r.push({id:f,key:m,transform:v})}else if(l.has(f)){P(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(m),"вид посадки");let y=b.slice(),v=l.get(f)??1;for(let E=4;E<=6;E++)y[E]*=v;r.push({id:f,key:m,transform:y})}else r.push({id:f,key:m,transform:b});a.add(f)}}P(r.length===n.objects,"число объектов");for(let c of l.keys())P(a.has(c),"посадка вне своего интервала");let d=new DataView(new ArrayBuffer(r.length*4));for(let[c,{id:f}]of r.entries())d.setUint32(c*4,f,!0);await ut(d.buffer,{bytes:d.byteLength,sha256:n.selection},"состав квартала");for(let c of[n.landmark,n.belfry])c&&P(r.some(f=>f.id===c.id&&f.key===c.key&&f.transform[0]===c.x&&f.transform[2]===c.z),"ориентир");return P(n.chambers===r.some(c=>c.key==="chambers"),"палаты"),{active:r,heights:e.heights,bounds:o,barriers:e.barriers.filter(c=>a.has(c.id)).map(c=>{let f=l.get(c.id);if(f===void 0)return c;P("circle"in c,"ствол посадки");let[m,h,p]=c.circle;return{id:c.id,circle:[m,h,p*f]}}),sun:e.sun,cover:e.texture}}function ro(e){P(e.byteLength>=20,"заголовок слоя");let t=new DataView(e).getUint32(0,!0);P(t>0&&t<=128*1024&&t+20<=e.byteLength,"описание слоя");let n=At(e.slice(4,4+t));P(Q(n)&&Q(n.entries)&&Array.isArray(n.draws)&&n.draws.every(bt),"пакет моделей");let o=new Map,r=n.draws.slice();for(let[s,i]of Object.entries(n.entries)){let l=Array.isArray(i)?i:[i];P(eo.test(s)&&l.length>0&&l.every(bt),"шаблон объекта"),o.set(s,l),r.push(...l)}P(r.length>0&&r.every(s=>!s.cull&&!s.omitFromProbe&&s.count===1&&s.offset===0),"группы слоя");let a=e.slice(4+t);return{base:n.draws,prototypes:o,mesh:gt(a,{draws:r,byteLength:a.byteLength})}}function Oa(e,t,n){let[o,r,a,s,i,l,u]=n,d=Math.cos(s),c=Math.sin(s),f=n[11],m=(t[0]+t[3])*i*.5,h=(t[2]+t[5])*u*.5,p=(t[3]-t[0])*i*.5,b=(t[5]-t[2])*u*.5,g=o+d*m+c*h,y=a-c*m+d*h,v=Math.abs(d)*p+Math.abs(c)*b,E=Math.abs(c)*p+Math.abs(d)*b;e[0]=Math.min(e[0],g-v),e[1]=Math.min(e[1],r+t[1]*l+m*f-Math.abs(f)*p),e[2]=Math.min(e[2],y-E),e[3]=Math.max(e[3],g+v),e[4]=Math.max(e[4],r+t[4]*l+m*f+Math.abs(f)*p),e[5]=Math.max(e[5],y+E)}function Ga(e,t,n,o){let r=new Map;function a(s){let{transform:i,key:l}=s,u=n.get(l);P(u,l);let d=s.id===0?24:l.endsWith("-far")?144:l.endsWith("-near")?36:64,c=s.id===t.landmark?.id,f=`${l}/${Math.floor(i[0]/d)}/${Math.floor(i[2]/d)}/${Number(c)}`,m=r.get(f);m||(m={parts:u,boxes:u.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:c},r.set(f,m)),m.rows.push(i);for(let h=0;h<u.length;h++)Oa(m.boxes[h],u[h].box,i)}for(let s of e.active)a(s);for(let s of o)a(s);return r.values()}function no(e,t,n,o,r){let a=0,s=0;for(let{mesh:T}of o)a+=T.xyz.length/3,s+=T.indices.length;let i=1+n.active.length+r.length,l=a*24+s*4+i*sr*4;P(l<=64*1024*1024,"память сцены");let u={xyz:new Float32Array(a*3),normals:new Int8Array(a*4),paint:new Uint8Array(a*4),uv:new Uint16Array(a*2),indices:new Uint32Array(s),instances:new Float32Array(i*sr)},d=[],c=new Map,f=0,m=0;for(let{mesh:T,base:U,prototypes:k}of o){u.xyz.set(T.xyz,f*3),u.normals.set(T.normals,f*4),u.paint.set(T.paint,f*4),u.uv.set(T.uv,f*2);for(let L=0;L<T.indices.length;L++)u.indices[m+L]=T.indices[L]+f;let w=L=>({...L,start:L.start+m});d.push(...U.map(w));for(let[L,C]of k){P(!c.has(L),"дублирующаяся модель");let V=L==="demidov-fire"?1:L==="demidov-works"?.72:L==="demidov-remains"?.51:0;c.set(L,C.map(I=>{let F=w(I);return V&&F.pass==="masonry"&&(F.soot=V),F}))}f+=T.xyz.length/3,m+=T.indices.length}u.instances.set(Qn);let h=1;for(let T of Ga(n,t,c,r)){let U=T.rows.length;for(let[k,w]of T.parts.entries()){let L={...w,box:T.boxes[k],offset:h,count:U};L.pass==="meadow"&&(L.box[1]-=.5),T.omit&&(L.omitFromProbe=!0),d.push(L)}for(let k of T.rows)u.instances.set(k,h++*sr)}P(h===i,"диапазоны экземпляров");let p=t.landmark?.x??719,b=t.landmark?.z??282,g=Te(n.heights,p,b);P(g!==null,"опора для отражений");let{bounds:y,heights:v,barriers:E,sun:M,cover:D}=n,z=Xt({version:1,year:e,coordinates:"east,up,south/m",bounds:y,lightRect:Qr,sun:M,cover:D,byteLength:l,heights:v,barriers:E,draws:d,probe:[p,g+4.5,b],place:t},e);return{mesh:u,scene:z}}function oo(e,t){let n=document.createElement("canvas");n.width=e,n.height=t;let o=n.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!o)throw new Error("Браузер не поддерживает построение плана квартала.");return o}function ao(e,t,n){let[,,,o,r]=e.cover,a=oo(o,r);for(let l of t)P(l.width===o&&l.height===r,"размер покрытия");a.drawImage(t[0],0,0);let s=a.getImageData(0,0,o,r),i=s.data;if(t.length===2){a.drawImage(t[1],0,0);let l=a.getImageData(0,0,o,r).data;for(let u=0;u<i.length;u++)i[u]=Math.round(i[u]+(l[u]-i[u])*n)}return s}function io(e,t){let[n,o,r,a]=e.bounds,[s,i,l,u]=e.cover,d=83667;function c(){return d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296}let f=[],m=Math.floor((r-n+40)*(a-o+40)*1.24);for(let h=0;h<m;h++){let p=n-20+c()*(r-n+40),b=o-20+c()*(a-o+40),g=c(),y=c()+c()+c()-1.5,v=c()*Math.PI*2,E=c(),M=c(),D=4*(Math.round((b-i)/l)*u+Math.round((p-s)/l)),z=Math.min(1,(t[D+1]-t[D]-6)/19);if(!(z>0))continue;let T=Math.sin(p*.71+b*.48)+Math.cos(b*1.35+.6*Math.sin(p*.53))+Math.sin(b*.29+p*.37);if(z*(.52+.22*T)<=g)continue;let U=Te(e.heights,p,b);if(U===null||U<=.19)continue;let k=Math.max(.39,Math.min(1.73,.88+.13*T+.54*y));f.push({id:0,key:M<.043?"flower":"blade",transform:[p,U-.017,b,v,k,k,k,.7+.38*E+.023*T,1,1,1,0,1,1,1,0]})}return f}function so(e){let[t,n,o,r]=Qr,a=2*o,s=2*r,i=oo(a,s);i.fillStyle="#e9e9e9",i.fillRect(0,0,a,s);let l=m=>(m-t)*2,u=m=>(m-n)*2;for(let m of e.barriers){if(!("circle"in m))continue;let[h,p,b]=m.circle,g=4+13*b,y=i.createRadialGradient(l(h),u(p),0,l(h),u(p),g);y.addColorStop(0,"#0000008c"),y.addColorStop(1,"#00000000"),i.fillStyle=y,i.fillRect(l(h)-g,u(p)-g,g*2,g*2)}i.fillStyle="#5c5c5c",i.shadowColor="#000000cb",i.shadowBlur=6;for(let m of e.barriers)if("points"in m){i.beginPath();for(let[h,p]of m.points)i.lineTo(l(h),u(p));i.closePath(),i.fill()}let d=i.getImageData(0,0,a,s),c=d.data,f=e.heights;for(let m=0;m<s;m++){let h=(n+(m+.5)/2-f.z)/f.pitch,p=Math.floor(h);for(let b=0;b<a;b++){let g=(t+(b+.5)/2-f.x)/f.pitch,y=Math.floor(g),v=(m*a+b)*4;if(c[v]=255,c[v+2]=0,y<0||p<0||y>=f.width-1||p>=f.depth-1)continue;let E=p*f.width+y,M=f.samples,D=M[E+(g-y>h-p?1:f.width)],z=Math.hypot(D-M[E],M[E+f.width+1]-D)/f.pitch;c[v+2]=230*z,c[v+1]*=1-.14*Math.min(z,1)}}return d}async function lr(e,t,n,o){let r=document.getElementById(`file-${e}`);if(r){let l=r.textContent.trim();P(l.length<=Math.ceil(n/3)*4,e);let u=atob(l),d=new Uint8Array(u.length);for(let c=0;c<u.length;c++)d[c]=u.charCodeAt(c);return d.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let a=e==="manifest.json"?"walk.json":e,s={asset:a,expectedVersion:t.slice(0,16)},i;try{let l=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${t.slice(0,16)}`;i=await fetch(l,{signal:o,credentials:"omit",redirect:"error",cache:"default"});let u=vn(i,a,t);return await Jr(u,n)}catch(l){throw o.aborted&&o.reason?.name==="TimeoutError"?new ne("TIMEOUT","fetch",s):(o.throwIfAborted(),Ge(l,"FETCH","fetch",s))}}async function qa(e,t,n){let o=0;async function r(){for(;o<e.length;)t.throwIfAborted(),await n(e[o++])}await Promise.all(Array.from({length:Math.min(4,e.length)},r))}function co({images:e,mesh:t,square:n}){let o=t.xyz.buffer;n&&"transfer"in o&&typeof o.transfer=="function"&&o.transfer(0);for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function lo(e){wn(!0);let t=await lr("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return Rn(At(await ut(t,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:t.byteLength},"walk.json")),"web")}var cr=class{#e=new Map;#t;#r=0;constructor(t=6*1024*1024){this.#t=t}get bytes(){return this.#r}get(t){let n=this.#e.get(t);return n&&(this.#e.delete(t),this.#e.set(t,n)),n}keep(t,n){if(!(n.byteLength>this.#t||this.#e.has(t))){for(let[o,r]of this.#e){if(this.#r+n.byteLength<=this.#t)break;this.#e.delete(o),this.#r-=r.byteLength}this.#e.set(t,n),this.#r+=n.byteLength}}};async function en(e,t,n){try{P(e.byteLength>=18,"gzip");let o=new DataView(e).getUint32(e.byteLength-4,!0);P(o>0&&o<=t,"размер слоя");let r=await ir(e,o);return P(r.byteLength===o,"распаковка"),r}catch(o){throw Ge(o,"GZIP_STREAM","unpack",{asset:n,bytes:e.byteLength})}}async function uo(e,t,n,o,r,a){let s=new AbortController,i=AbortSignal.any([n,s.signal]);i.throwIfAborted(),P(ht(t,e),"нет даты в календаре");let l=e.calendar[t],u={},d=new Set;async function c(b){let g=e.files[b],y=b.startsWith("cal-")?a:void 0,v=y?.get(g.sha256);if(v)return v;let E=await ut(await lr(b,g.sha256,g.bytes,i),g,b);return i.throwIfAborted(),y?.keep(g.sha256,E),E}async function f(b){let g=typeof b=="string"?new Blob([await c(b)],{type:"image/webp"}):b;i.throwIfAborted();let y=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new ne("WEBP_DECODE","image",typeof b=="string"?{asset:b,expectedVersion:e.files[b].sha256.slice(0,16)}:{})});return i.aborted&&(y.close(),i.throwIfAborted()),d.add(y),P(y.width>0&&y.width<=4096&&y.height>0&&y.height<=4096,"размер материала"),y}let m=0;async function h(b,g){await qa(b,i,async y=>{await g(y),i.aborted||o(14+Math.round(68*(++m/b.length)))}),i.throwIfAborted()}let p=ee.filter(b=>!rt(b)&&!r?.(b));try{if(We(t)){let k=e.editions[t],w=Xt(At(await c(k.scene)),t);P(w.bounds.every((F,H)=>F===e.zone.bounds[H])&&(!e.sites||w.selection===l.selection),"контур и состав квартала"),w.place=l,i.throwIfAborted(),o(14);let L,C=ee.filter(F=>rt(F)||p.includes(F)),V,I=["geometry",...C];return wt(t)&&I.push("field"),await h(I,async F=>{F==="field"?V=Jn(w,e):F==="geometry"?L=gt(await en(await c(k.geometry),w.byteLength,k.geometry),w):u[F]=await f(Rr(t,F))}),P(L&&C.every(F=>u[F]),"комплект"),P(u.cover&&u.cover.width===w.cover[3]&&u.cover.height===w.cover[4],"координаты земли"),{scene:V?{...w,barriers:[...w.barriers,...V.barriers]}:w,mesh:L,images:u,square:V}}let b=await to(At(await en(await c(l.plan),4*1024*1024,l.plan)),t,l,e.zone.bounds);i.throwIfAborted(),o(14);let g=[],y=new Map,v=[];for(let k of p)v.push(async()=>{u[k]=await f(Rr($e,k))});for(let[k,w]of l.maps.entries())v.push(async()=>{g[k]=await f(w)});let E=[l.ground,Sr,...l.layers];for(let k of E)v.push(async()=>{let w=await en(await c(k),8388608,k);i.throwIfAborted(),y.set(k,ro(w))});await h(v,k=>k()),P(1+v.length===p.length+Fr(l).length,"опись слоёв");let M=ao(b,g,l.blend);for(let k of g)k.close(),d.delete(k);let D=E.map(k=>{let w=y.get(k);return P(w,k),w}),z=no(t,l,b,D,io(b,M.data)),T=await f(M),U=await f(so(b));return i.throwIfAborted(),o(84),{...z,images:{...u,cover:T,landlight:U}}}catch(b){s.abort();for(let g of d)g.close();throw b}}var ur=class{#e;#t=null;#r;#n=!1;constructor(t,n){this.#e=t,this.#r=n}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let t=this.#t;this.#t=null,t?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#e))}reposition(t){if(this.#n||this.#t||t.year!==this.#e.world.year)return!1;let n={...this.#e,world:t};try{this.#r.paint(n)}catch{return this.#r.paint(this.#e),!1}return this.#e=n,!0}select(t){if(this.#n||t===this.pending||(this.cancel(),t===this.current.world.year))return;let n={year:t,controller:new AbortController};return this.#t=n,this.#o(n)}async#o(t){let n=this.#r,o=this.current,r=t.controller.signal,a;try{if(a=await n.prepare(t.year,o.world.pose,r),this.#t!==t)return;if(a.visit.world.year!==t.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(r),this.#t!==t)return;try{n.paint(a.visit)}catch(s){throw n.paint(o),s}}catch(s){this.#t===t&&(this.#t=null,t.controller.abort(),n.failed(t.year,s));return}finally{a&&this.#t!==t&&n.release(a.visit)}this.#e=a.visit,this.#t=null;try{n.commit(a.visit,a.message)}finally{n.release(o)}}};function ft(e){return new Promise((t,n)=>{e.throwIfAborted();let o=requestAnimationFrame(()=>{e.removeEventListener("abort",r),t()}),r=()=>{cancelAnimationFrame(o),n(e.reason)};e.addEventListener("abort",r,{once:!0})})}var tn={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function fr(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function dr(e,t){if(We(t))return tn[t];let n=e.calendar[t],o=fr(n),r=n.landmark?.name??o,a=u=>u.startsWith("Успенский")?u:u.replace(/^./u,d=>d.toLocaleLowerCase("ru")),s=n.belfry?` Рядом стоит ${a(n.belfry.name)}.`:"",i=n.landmark?`В центре участка — ${a(r)}.${s}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!n.landmark){let u=e.years.find(c=>c>t&&e.calendar[c].landmark);n.chambers&&(i="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let d=u&&e.calendar[u].landmark;d&&(i+=` В ${u} году в реконструкции появится ${a(d.name)}.`)}let l=n.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:r,landmark:o,story:i,route:l}}function fo(e,t){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:o,z:r,yaw:a}=t.pose,s=t.ground.safe(o,r);if(!s)return n;let i=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[l,u]of i){let d=a+l*Math.PI/2,c=Math.sin(d)*1.6,f=-Math.cos(d)*1.6,m=t.ground.move(s,c,f);if(Math.hypot(m.x-o-c,m.z-r-f)<1e-6)return`${n} Можно пройти ${u}.`}return n}function mo(e,t){let n=w=>{let L=e.querySelector(`#${w}`);if(!L)throw new Error(`Нет элемента календаря ${w}`);return L},o=n("calendar"),r=n("highlights"),a=n("chronology"),s=n("dateGrid"),i=n("century"),l=n("older"),u=n("newer"),d=n("backToEras"),c=new Map,f=new Map,m=[],h=0,p,b=w=>Math.ceil(w/100),g=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function y(w){s.replaceChildren(),i.replaceChildren(),c.clear(),f.clear(),m=w.years,n("calendarLabel").textContent=`Все ${m.length} дат`,n("dateRange").textContent=`${m[0]}–${m.at(-1)}`;for(let[L,C]of m.entries()){let V=b(C),I=f.get(V);if(!I){let J=`${g[V-11]} век`,be=m.filter($=>b($)===V),_=`${J} · ${be[0]}–${be.at(-1)}`;i.add(new Option(_,String(V))),I=document.createElement("div"),I.className="date-group",I.setAttribute("role","group"),I.setAttribute("aria-label",J),s.append(I),f.set(V,I)}let F=document.createElement("button"),H=dr(w,C).title;F.type="button",F.className="calendar-year",F.dataset.date=String(C),F.tabIndex=-1,F.textContent=String(C),F.setAttribute("aria-label",`${C} год. ${H}`),F.title=H,F.addEventListener("click",()=>t(C)),F.addEventListener("keydown",J=>z(J,L)),F.addEventListener("focus",()=>E(F)),I.append(F),c.set(C,F)}}let v;function E(w){v&&(v.tabIndex=-1),v=w,v.tabIndex=0}function M(w,L,C=!1){let V=f.get(w);if(!V)return;for(let[H,J]of f)J.hidden=H!==w;i.value=String(w),l.disabled=i.selectedIndex<=0,u.disabled=i.selectedIndex>=i.length-1,s.scrollTop=0;let I=L??(b(h)===w?h:void 0),F=I!==void 0?c.get(I):V.querySelector("button");F&&(E(F),C&&F.focus({preventScroll:!0}),F.scrollIntoView({block:"nearest"}))}function D(w,L=!1){let C=i.options[i.selectedIndex+w];C&&M(Number(C.value),void 0,L)}function z(w,L){let C=f.get(b(m[L]));if(!C||w.ctrlKey||w.metaKey||w.altKey)return;let V=getComputedStyle(C).gridTemplateColumns.split(" ").length,I={ArrowDown:V,ArrowUp:-V,ArrowRight:1,ArrowLeft:-1,Home:-L,End:m.length-1-L};if(w.key==="PageUp"||w.key==="PageDown")w.preventDefault(),D(w.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(I,w.key)){w.preventDefault();let F=m[Math.min(m.length-1,Math.max(0,L+I[w.key]))];b(F)!==Number(i.value)?M(b(F),F,!0):c.get(F)?.focus()}}function T(w){a.hidden=!w,r.hidden=w,o.setAttribute("aria-expanded",String(w)),n("eraTitle").textContent=w?"Календарь":"Год прогулки",e.scrollTop=0,w&&M(b(h),h,!0)}function U(w){c.get(h)?.removeAttribute("aria-current"),h=w,c.get(w)?.setAttribute("aria-current","date")}function k(w){p!==w&&(p&&c.get(p)?.removeAttribute("data-pending"),p=w,w&&c.get(w)?.toggleAttribute("data-pending",!0))}return l.addEventListener("click",()=>D(-1)),u.addEventListener("click",()=>D(1)),i.addEventListener("change",()=>M(Number(i.value))),o.addEventListener("click",()=>T(!0)),d.addEventListener("click",()=>{T(!1),o.focus({preventScroll:!0})}),{configure:y,show:T,update:U,progress:k}}function B(e){let t=document.querySelector(e);if(!t)throw new Error(`Отсутствует элемент интерфейса ${e}`);return t}function rn(e,t){e.addEventListener("click",n=>{if(n.target!==e)return;let o=e.getBoundingClientRect();(n.clientX<o.left||n.clientX>o.right||n.clientY<o.top||n.clientY>o.bottom)&&t()})}function po(e){let t=B("#eras"),n=B("#stop"),o=B("#awaiting"),r=B("#yearMenu"),a=B("#badge"),s=Ee.map(g=>B(`.era[data-year="${g}"]`)),i=Ee[0],l=mo(t,b),u;function d(g){u=g,l.configure(g)}function c(g){i=g,l.update(g);let y=dr(u,g);B(".date span").textContent=`${g} год`,B(".year").textContent=String(g),a.setAttribute("aria-label",`Стрелка, ${g} год. Сменить год`),B("#landmark").textContent=y.landmark,B("#chapter").textContent=y.story,B("#directions").textContent=y.route,B("#now").textContent=`Сейчас · ${g} год`,B("#detailsYear").textContent=`Ярославль · ${g} год`;for(let[v,E]of s.entries())E.setAttribute("aria-pressed",String(Ee[v]===g))}function f(g,y=0){l.progress(g),n.hidden=g===void 0;for(let[v,E]of s.entries())E.toggleAttribute("data-pending",Ee[v]===g);o.textContent=g?`Загружается ${g} год${y?` · ${y}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function m(){t.open||!e.available()||(e.freeze(),f(),t.showModal(),l.show(!We(i)),We(i)&&s[Ee.indexOf(i)].focus({preventScroll:!0}))}function h(){t.open&&(t.close(),f(),e.resume())}function p(){t.open&&(e.cancel(),h())}function b(g){t.open||m(),t.open&&(g===i?p():e.select(g))}for(let[g,y]of s.entries())y.addEventListener("click",()=>b(Ee[g])),y.addEventListener("keydown",v=>{let E=["ArrowLeft","ArrowUp"].includes(v.code)?-1:["ArrowRight","ArrowDown"].includes(v.code)?1:0;E&&(v.preventDefault(),s[(g+E+s.length)%s.length].focus())});return r.addEventListener("click",m),a.addEventListener("click",m),n.addEventListener("click",p),B("#eraClose").addEventListener("click",p),t.addEventListener("cancel",g=>{g.preventDefault(),p()}),rn(t,p),document.addEventListener("keydown",g=>{g.ctrlKey||g.metaKey||g.altKey||g.repeat||!e.available()||(g.code==="KeyT"?(g.preventDefault(),t.open?p():m()):/^Digit[123]$/.test(g.code)&&(g.preventDefault(),b(Ee[Number(g.code.slice(-1))-1])))}),{dialog:t,menu:r,configure:d,update:c,progress:f,select:b,close:h,cancel:p}}function nn(e,t){let n=[];for(let o of e.calendar[t].strelka??[]){let r=e.sites?.[o];if(!r)continue;let a=o.startsWith("demidov-")?[775,371,-32,7]:o.startsWith("tikhon-")?[730,117,-67,8]:o==="volga-rail"?[809,309,14,0]:o==="firewood-1910"?[880,477,45,0]:null;if(!a)continue;let[s,i,l,u]=a;n.push({key:o,name:r.name,view:{x:s,z:i,yaw:l*me,pitch:u*me}})}for(let[o,r]of Object.entries(e.gardens??{})){if(t<r.start||t>=r.end)continue;let[a,s,i,l]=r.view;n.push({key:o,name:r.name,view:{x:a,z:s,yaw:i*me,pitch:l*me}})}return n}function ho(e,t){let n=new URLSearchParams(t.replace(/^#/,"")),o=n.get("garden"),r=n.get("year");if(!o||!r||!/^\d{4}$/.test(r)||!o.startsWith("green-")||n.getAll("garden").length!==1||n.getAll("year").length!==1)return;let a=Number(r);if(!ht(a,e))return;let s=nn(e,a).find(i=>i.key===o);if(s)return{year:a,...s}}function bo(e,t,n,o){if(e.replaceChildren(),e.hidden=!t.length,!t.length)return;let r=document.createElement("h3");r.textContent="Перейти к объекту",e.append(r);for(let[a,{key:s,name:i,view:l}]of t.entries()){let u=document.createElement("div"),d=document.createElement("button");d.type="button",d.dataset.place=s;let c=document.createElement("b");c.textContent=String(a+1),c.setAttribute("aria-hidden","true"),d.append(c,i),d.addEventListener("click",()=>o(l));let f=document.createElement("a");f.textContent="Источники",f.setAttribute("aria-label",`Источники · ${i}, ${n} год`);let m=s.startsWith("green-")?"garden":"object";f.href=`/yaroslavl#${m}=${s}&year=${n}`,f.target="_blank",f.rel="noopener noreferrer",u.append(d,f),e.append(u)}}function go(e,t,n,o,r){let a=e.getContext("2d");if(!a)throw new Error("Браузер не поддерживает карту.");let[s,i,l,u]=t.bounds,[d,c,f]=t.cover,m=e.width,h=e.height,p=Math.min((m-46)/(l-s),(h-46)/(u-i)),b=(m-p*(l-s))/2,g=(h-p*(u-i))/2,y=T=>(T-s)*p+b,v=T=>(T-i)*p+g;a.drawImage(n,(s-d)/f+.5,(i-c)/f+.5,(l-s)/f,(u-i)/f,b,g,y(l)-b,v(u)-g);let E=a.getImageData(0,0,m,h),M=E.data;for(let T=0;T<h;T++)for(let U=0;U<m;U++){let k=(T*m+U)*4,w=U<b||m-U<b||T<g||h-T<g,L=Te(t.heights,s+(U-b)/p,i+(T-g)/p),C=Math.max(0,Math.min(1,(M[k+1]-M[k]+5)/33)),I=L!==null&&L>3.1&&L<19.7&&L%3<.135?21:0,F=L!==null&&L<=.045;M[k]=w?239:F?143:241-44*C-I,M[k+1]=w?231:F?182:221-17*C-I,M[k+2]=w?208:F?192:179-25*C-I,M[k+3]=255}a.putImageData(E,0,0),a.save(),a.beginPath(),a.rect(b,g,m-2*b,h-2*g),a.clip();for(let T of t.barriers){if(a.beginPath(),"circle"in T){let[U,k,w]=T.circle;a.arc(y(U),v(k),7+9*w,0,2*Math.PI),a.fillStyle="#74895c87"}else{for(let[U,k]of T.points)a.lineTo(y(U),v(k));a.closePath(),a.fillStyle="#775034"}a.fill()}a.restore(),a.save(),a.setLineDash([14,9]),a.lineWidth=3,a.strokeStyle="#846537",a.strokeRect(b,g,m-2*b,h-2*g),a.restore();let D=(T,U,k,w="left")=>{a.font="520 26px Golos, sans-serif",a.textAlign=w,a.lineWidth=8,a.strokeStyle="#eee6ce",a.lineJoin="round",a.strokeText(T,y(U),v(k)),a.fillStyle="#2a362c",a.fillText(T,y(U),v(k))},z=t.place;if(z){let T=z.landmark;T?D(fr(z),T.x+30,T.z-13):z.chambers&&D(We(t.year)?tn[t.year].landmark:fr(z),719,282,"center"),z.belfry&&D("Колокольня",z.belfry.x-9,z.belfry.z+16,"right"),z.chambers&&D("Палаты",740,220,"center")}D("Волга",940,219,"right"),a.fillStyle="#453d2f",a.beginPath(),a.moveTo(65,49),a.lineTo(52,97),a.lineTo(65,88),a.lineTo(78,97),a.closePath(),a.fill(),D("С",s+(65-b)/p,i+(128-g)/p,"center"),a.fillRect(y(s+12),v(u-12),p*50,4),D("50 м",s+37,u-16,"center");for(let[T,{view:U}]of r.entries()){let k=y(U.x),w=v(U.z);if(Math.hypot(k-y(o.x),w-v(o.z))<60){let L=k>y(o.x)?63:-63;a.beginPath(),a.moveTo(k,w),k+=L,a.lineTo(k,w),a.strokeStyle="#215650",a.lineWidth=5,a.stroke()}a.beginPath(),a.arc(k,w,23,0,Math.PI*2),a.lineWidth=5,a.strokeStyle="#fff6e2",a.fillStyle="#215650",a.fill(),a.stroke(),a.fillStyle="#fff6e2",a.font="650 29px Golos, sans-serif",a.textAlign="center",a.fillText(String(T+1),k,w+10)}a.save(),a.translate(y(o.x),v(o.z)),a.rotate(o.yaw),a.beginPath(),a.moveTo(0,-29),a.lineTo(19,18),a.lineTo(0,11),a.lineTo(-19,18),a.closePath(),a.lineJoin="round",a.lineWidth=8,a.strokeStyle="#fff6e2",a.stroke(),a.fillStyle="#a03e2a",a.fill(),a.restore()}function on(e,t,n,o){function r(a,s){let i=e.createShader(a);if(!i)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(i,`#version 300 es
${s}`),e.compileShader(i),e.attachShader(t,i)}finally{e.deleteShader(i)}}return r(e.VERTEX_SHADER,o.vertex),r(e.FRAGMENT_SHADER,o.fragment),e.linkProgram(t),()=>{if(!e.getProgramParameter(t,e.LINK_STATUS)){let a=e.getAttachedShaders(t)?.map(i=>e.getShaderInfoLog(i)).join(`
`),s=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${n}). ${a||s}`)}return t}}function He(e,t,n){let o=e.createProgram();if(!o)throw new Error("Не удалось создать графическую программу.");try{return on(e,o,t,n)()}catch(r){throw e.deleteProgram(o),r}}var Xa=`
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,Ya=`
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 colour;
uniform sampler2D source;
uniform sampler2D depth;
uniform vec2 pixel;
uniform vec2 halfView;
uniform vec2 planes;
uniform vec3 sunlight;
vec3 scatter(vec3 base){
  vec2 path=sunlight.xy-uv;
  float distanceToSun=length(path*halfView*2.);
  if(sunlight.z<=.0||distanceToSun>1.17)return base;
  float angle=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  const int count=AO_TAPS;
  float shafts=0.;
  for(int i=0;i<count;i++){
    float s=(float(i)+angle)/float(count);
    vec2 p=uv+path*(s*.76);
    float d=textureLod(depth,p,0.).x;
    float clear=smoothstep(.9996,.99999,d);
    shafts+=clear*(1.-s*.67);
  }
  float glow=shafts/float(count);
  glow*=sunlight.z*(1.-smoothstep(.0,1.17,distanceToSun));
  return base+(1.-base)*glow*vec3(.39,.288,.175);
}
vec3 position(vec2 p){
  float d=texture(depth,p).x;
  float z=planes.x*planes.y/(planes.y*(1.-d)+planes.x*d);
  return vec3((p*2.-1.)*halfView,1.)*z;
}
vec3 slope(vec2 p,vec3 centre){
  vec3 a=position(uv+p)-centre,b=centre-position(uv-p);
  return abs(a.z)<abs(b.z)?a:b;
}
float ambient(){
  vec3 centre=position(uv);
  if(centre.z>112.) return 1.;
  vec3 a=slope(vec2(pixel.x,0.),centre),b=slope(vec2(0.,pixel.y),centre);
  vec3 normal=normalize(cross(b,a));
  float scale=2.*pixel.y*halfView.y*centre.z;
  float radius=clamp(1.34/scale,5.,62.);
  const int count=AO_TAPS;
  float sum=0.;
  // Interleave tap directions so a distant post cannot print a
  // second silhouette on the wall behind it.
  float angle=6.2831853*fract(52.982*.99996*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 dir=vec2(cos(angle),sin(angle));
  for(int i=0;i<count;i++){
    float s=(float(i)+.5)/float(count);
    vec3 other=position(uv+pixel*dir*(1.55+radius*s*s));
    vec3 ray=other-centre;
    float dist=length(ray);
    float face=max(0.,dot(normal,ray)-.36*scale-.004)/max(.001,dist);
    sum+=max(.0,face-.068)*(1.-smoothstep(.15,1.55,dist));
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  return 1.-min(.364,1.61*sum/float(count))*(1.-smoothstep(68.,112.,centre.z));
}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 tap(vec2 d){return texture(source,uv+pixel*d).rgb;}
void main(){
  vec3 centre=tap(vec2(0.));
  vec3 nw=tap(vec2(-1.,1.)),ne=tap(vec2(1.,1.)),sw=tap(vec2(-1.,-1.)),se=tap(vec2(1.,-1.));
  float l=lum(centre);
  float a=lum(nw),b=lum(ne),c=lum(sw),d=lum(se);
  float low=min(l,min(min(a,b),min(c,d))),high=max(l,max(max(a,b),max(c,d)));
  vec3 soft=(nw+ne+sw+se)*.25;
  vec3 rgb=centre;
  if(high-low>max(.048,high*.095)){
    vec2 dir=vec2(c+d-a-b,a+c-b-d);
    float damp=max(.008,.028*(a+b+c+d));
    dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+damp),vec2(-5.),vec2(5.));
    vec3 shortSpan=.5*(tap(dir*.1667)+tap(-dir*.1667));
    vec3 longSpan=.5*shortSpan+.25*(tap(.5*dir)+tap(-.5*dir));
    vec3 edge=(lum(longSpan)<low||lum(longSpan)>high)?shortSpan:longSpan;
    rgb=mix(centre,edge,.79);
  }else{
    rgb+=.19*(centre-soft);
  }
  rgb=scatter(rgb*ambient());
  vec2 axis=uv-.5;
  float vignette=1.-.225*dot(axis,axis);
  float t=smoothstep(.09,.79,lum(rgb));
  rgb=mix(vec3(lum(rgb)),rgb,.878+.086*t);
  rgb*=mix(vec3(.949,1.006,1.057),vec3(1.035,1.008,.984),t)*vignette;
  rgb+=vec3(.011,.013,.018)*(1.-t);
  colour=vec4(rgb,1.);
}`;function yo(e,t,n){let o=t(He(e,"finish",{vertex:Xa,fragment:"#define AO_TAPS "+(n?6:14)+`
`+Ya}),p=>e.deleteProgram(p)),r=t(e.createFramebuffer(),p=>e.deleteFramebuffer(p)),a=t(e.createVertexArray(),p=>e.deleteVertexArray(p)),s=p=>{let b=t(e.createTexture(),g=>e.deleteTexture(g));return e.bindTexture(e.TEXTURE_2D,b),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),b},i=s(e.LINEAR),l=s(e.NEAREST),u=p=>e.getUniformLocation(o,p);e.useProgram(o),e.uniform1i(u("source"),0),e.uniform1i(u("depth"),1),e.uniform2f(u("planes"),yt,xt);let d=u("sunlight"),c=u("pixel"),f=u("halfView"),m=0,h=0;return{prepare(){let p=e.drawingBufferWidth,b=e.drawingBufferHeight;if(p===m&&b===h)return r;let g=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,r),e.bindTexture(g,i),e.texImage2D(g,0,e.RGBA8,p,b,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,g,i,0),e.bindTexture(g,l),e.texImage2D(g,0,e.DEPTH_COMPONENT24,p,b,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,g,l,0);let y=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!y)throw new Error("Видеопамяти для режима «Ультра» недостаточно.");let v=Math.tan(60*Math.PI/360);return e.useProgram(o),e.uniform2f(f,v*p/b,v),e.uniform2f(c,1/p,1/b),m=p,h=b,r},draw(p,b){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(o);let g=p.clip,y=E=>g[E]*b[0]+g[E+4]*b[1]+g[E+8]*b[2],v=y(3);if(v>.27){let E=.5+.5*y(0)/v,M=.5+.5*y(1)/v,D=Math.max(0,Math.min(1,(.665-Math.max(Math.abs(E-.5),Math.abs(M-.5)))*5.5));e.uniform3f(d,E,M,D)}else e.uniform3f(d,0,0,0);e.bindVertexArray(a),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}}}var mr=4;function xo(e,t,n,o){let r=Math.PI*n,a=2*(t+r),s=(e%a+a)%a,i=n+o;if(s<t)return{u:t-s,v:-i,angle:Math.PI};if(s<t+r){let u=(s-t)/n;return{u:-i*Math.sin(u),v:-i*Math.cos(u),angle:Math.PI-u}}if(s<2*t+r)return{u:s-t-r,v:i,angle:0};let l=(s-2*t-r)/n;return{u:t+i*Math.sin(l),v:i*Math.cos(l),angle:-l}}function $a(e,t){if(e===3){let s=xo(t*1.22+27,43,1.35,0);return{x:747+s.u,z:385.4+s.v,heading:Math.PI/2-s.angle}}let n=e===2,o=xo(t*1.115+26.65,43,1.62,e===0?.493:-.493),r=n?7.46:o.u-5,a=n?1.64:5.03+o.v;return{x:746.37275+.53427*r+.845313*a,z:353.97836-.845313*r+.53427*a,heading:n?-.264:Math.atan2(.53427,-.845313)-o.angle}}function vo(e,t,n){let o=e%1,r=.53,a=Math.max(0,(o-r)/(1-r)),s=Math.sin(a*Math.PI),i=n*(r*.5-o+a-Math.sin(a*2*Math.PI)/(2*Math.PI)),l=t-.087-.122*s*s,u=Math.min(.83,Math.hypot(i,l)),d=Math.atan2(i,l),c=Math.acos(Math.min(1,u/.833));return[d+c,d-c,.39*s*Math.cos(a*Math.PI),-.28*Math.cos(o*2*Math.PI)]}function wo(e,t,n){let{x:o,z:r,heading:a}=$a(e,t),s=Te(n,o,r);if(s===null)throw new Error("Вне рельефа сада.");let i=[o,s,r,a],l=[.935,1.008,.985,1.038][e];if(e===2){let p=[-.006+.003*Math.sin(1.63*t),.006*Math.cos(t*.73),.061*Math.sin(t*.712),l];return{origin:i,motion:p,left:[.022,-.032,0,0],right:[-.042,-.067,0,0]}}let u=e===3?1.22:1.115,d=e===0?1.134:e===1?1.279:1.341,c=(t*u/d+e*.287)%1,f=-.048-.022*Math.cos(4*Math.PI*c),m=.023*Math.sin(c*2*Math.PI),h=(e===0?.21:e===1?-.22:0)+.129*Math.sin(.94*t+e*.33);return{origin:i,motion:[f,m,h,l],left:vo(c,.92+f,d/l),right:vo(c+.5,.92+f,d/l)}}var Eo=`
uniform vec4 visitorOrigin;
uniform vec4 motion;
uniform vec4 leftLeg;
uniform vec4 rightLeg;
uniform int actor;
uniform bool casting;
mat2 turn(float a){
  float s=sin(a),c=cos(a);
  return mat2(c,-s,s,c);
}
void articulate(inout vec3 p,inout vec3 normal){
  int part=int(st.x*16.+.5);
  vec4 chain=(part%2==0?leftLeg:rightLeg);
  float balance=motion.y;
  if(part==1){
    mat2 glance=turn(motion.z);
    p.xz=glance*p.xz;
    normal.xz=glance*normal.xz;
    if(actor==2){
      mat2 nod=turn(-.33+.03*sin(time*1.27));
      p.yz=nod*(p.yz-vec2(1.491,0.))+vec2(1.491,0.);
      normal.yz=nod*normal.yz;
    }
  }else if(part>=2 && part<=5){
    mat2 thigh=turn(chain.x);
    mat2 shin=turn(chain.y);
    vec2 knee=vec2(.92,0.)+thigh*vec2(-.412,0.);
    if(part<4){
      mat2 bone=shin*(1.-st.y)+thigh*st.y;
      p.yz=knee+bone*(p.yz-vec2(.508,0.));
      normal.yz=bone*normal.yz;
    }else{
      vec2 ankle=knee+shin*vec2(-.421,0.);
      p.yz=ankle+turn(chain.z)*(p.yz-vec2(.087,0.));
      normal.yz=turn(chain.z)*normal.yz;
    }
  }else if(part==6||part==7){
    mat2 swing=turn(chain.w);
    p.yz=swing*(p.yz-vec2(1.375,0.))+vec2(1.375,0.);
    normal.yz=swing*normal.yz;
  }else if(part==8){
    float hem=1.-smoothstep(.07,.87,p.y);
    float forward=point.x<0.?leftLeg.x:rightLeg.x;
    float fold=hem*(.221*max(0.,sin(forward))+.022*sin(time*6.175+point.x*7.));
    p.z+=fold*smoothstep(-.2,.23,point.z);
    p.y+=hem*(.042+.011*sin(11.*point.x+time*4.));
  }
  p.x+=balance*smoothstep(.04,.94,p.y);
  p.y+=motion.x;
  p*=motion.w;
  p.xz=turn(visitorOrigin.w)*p.xz;
  normal.xz=turn(visitorOrigin.w)*normal.xz;
}
`;var To=`
#ifdef DETAIL
uniform sampler2D surfaceMap;
uniform sampler2D reliefMap;
#ifdef GARDEN
uniform sampler2D gardenMap;
uniform sampler2D botanyMap;
vec2 parkUV(vec2 p){return (p-vec2(704.,276.))/128.;}
float parkWeight(vec2 p){
  vec2 q=abs(parkUV(p)-.5);
  return 1.-smoothstep(.365,.491,max(q.x,q.y));
}
#endif
struct Surface{
  vec3 colour;
  vec2 slope;
  float roughness;
};
Surface sampleSurface(vec2 pos, vec2 tile){
  // Derivatives before wrapping keep the texture footprint continuous on long paths.
  vec2 dx=dFdx(pos)*.5,dy=dFdy(pos)*.5;
  float footprint=clamp(2.*max(length(dx),length(dy)),.001,.13);
  vec2 sampleAt=.5*(tile+clamp(fract(pos),vec2(footprint),vec2(1.-footprint)));
  vec3 colour=textureGrad(surfaceMap,sampleAt,dx,dy).rgb;
  vec3 normal=textureGrad(reliefMap,sampleAt,dx,dy).rgb;
  return Surface(colour,(normal.xy-.5)*2.,normal.b);
}
vec3 microNormal(vec3 p,vec3 norm,vec2 coord,vec2 bump){
  vec3 dpdx=dFdx(p),dpdy=dFdy(p);
  vec3 tx=cross(dpdy,norm),ty=cross(norm,dpdx);
  vec2 s=dFdx(coord),t=dFdy(coord);
  vec3 T=tx*s.x+ty*t.x, B=tx*s.y+ty*t.y;
  float k=inversesqrt(max(1.e-12,max(dot(T,T),dot(B,B))));
  return normalize(norm+(T*bump.x-B*bump.y)*k);
}
// Energy-conserving dielectric lobe with a GGX normal distribution.
float gloss(vec3 N,vec3 ray,float roughness){
  vec3 H=normalize(sun-ray);
  float V=max(dot(N,-ray),.01),L=max(dot(N,sun),0.);
  float a=clamp(roughness,.25,.96); a*=a;
  float a2=a*a;
  float h=max(dot(N,H),0.);
  float t=h*h*(a2-1.)+1.;
  float distribution=a2/max(3.14159*t*t,.0001);
  float visibility=.5/max(.001,L*mix(V,1.,a)+V*mix(L,1.,a));
  float fresnel=.038+.962*pow(1.-clamp(dot(H,sun),.0,1.),5.);
  return min(.48,distribution*visibility*fresnel*L);
}
#endif
`,Mo=Eo+`
void main(){
  place(local,n,paint);
  kind=int(normalCode.w);
  uv=st;
  if(kind>=16){
    // Gulls bank through the turn and alternate short beats and glides.
    float a=anchor.w+time*.182;
    vec2 arc=vec2(34.*cos(a),41.*sin(a));
    vec2 velocity=vec2(-34.*sin(a),41.*cos(a));
    float heading=atan(velocity.x,velocity.y);
    local=point*stretch.xyz;
    n=normalCode.xyz/127.;
    if(kind==17){
      float phase=time*(15.8+1.6*stretch.x)+anchor.w*5.7;
      float burst=smoothstep(.15,.83,cos(a*3.47+anchor.y));
      float flap=sin(phase-.76*st.x-.24*st.y)*burst;
      mat2 beat=turn(sign(point.x)*(.035+.61*flap-.19*st.x));
      local.xy=beat*local.xy;
      n.xy=beat*n.xy;
    }
    mat2 bank=turn(-.15+.09*sin(a*3.));
    local.xy=bank*local.xy;
    n.xy=bank*n.xy;
    local.xz=turn(heading)*local.xz;
    n.xz=turn(heading)*n.xz;
    local+=anchor.xyz+vec3(arc.x,1.34*sin(a*1.35),arc.y);
    gl_Position=clip*vec4(local-eye,1.);
    return;
  }
  if(kind>=10){
    articulate(local,n);
    if(casting){
      // Project each moving silhouette into its own 4 by 5 metre sun tile.
      vec2 shadow=local.xz-local.y*sun.xz/sun.y;
      gl_Position=vec4((shadow+vec2(0.,2.))*vec2(.5,.4),0.,1.);
    }else{
      local+=visitorOrigin.xyz;
      gl_Position=clip*vec4(local-eye,1.);
    }
    return;
  }
  float d=distance(eye.xz,anchor.xz);
  if(kind==1||kind==2||kind==3||kind==4){
    vec2 p=local.xz+anchor.xz;
    float wave=.70*sin(p.x*1.6+p.y*.63+time*1.4)+.30*sin(p.y*3.1-p.x*2.7+time*2.65);
    float tip=kind==1?1.-st.y*2.:max(local.y,0.);
    local.xz+=wave*tip*(kind==1?.058:.24)*vec2(.88,.47);
  }
  if(kind>=2 && kind<=6){
    float limit=kind==2?14.:kind==3?36.:kind==4?22.:kind==5?13.:17.;
#ifdef COARSE
    limit*=.68;
#endif
    float near=1.-smoothstep(limit*.61,limit,d);
    if(kind==2){
      local.xz+=point.xz*.59;
      near*=1.24;
    }
    if(kind==3) near*=.46+.47*smoothstep(3.,10.,d);
    local.y=local.y*near-max(0.,1.-near)*.025;
  }
  local+=anchor.xyz;
  gl_Position=clip*vec4(local-eye,1.);
}`,Ao=`
uniform bool casting;
uniform int actor;
uniform vec4 visitorOrigin;
void main(){
  if(casting){
    finalColour=vec4(0.,0.,0.,1.);
    return;
  }
  vec3 delta=local-eye;
  float dist=length(delta);
  vec3 ray=delta/dist;
  vec3 norm=normalize(n);
  vec3 tintRGB=paint.rgb;
  if(kind==1||kind==3||kind==6){
    vec4 spray=texture(botanyMap,uv);
    if(spray.a<(kind==3?.29:mix(.51,.43,smoothstep(6.,50.,dist)))) discard;
    tintRGB*=spray.rgb/max(spray.a,.17);
  }
  vec3 c;
  if(kind==0){
    vec2 coord=uv*vec2(2.,20.);
    coord.x+=.028*sin(coord.y*5.87+coord.x*4.)+.009*cos(coord.y*14.);
    Surface bark=sampleSurface(coord,vec2(0.));
    vec3 surface=microNormal(local,norm,coord,bark.slope*1.37);
    float fleck=texture(mineralTex,local.xz*.052+local.y*.115).g;
    float shade=paint.w*smoothstep(.27,.83,.44+.69*fleck);
    shade*=.64+smoothstep(.41,.70,fleck)*.68;
    vec3 alb=bark.colour*tintRGB*vec3(1.08,1.071,1.03);
    float lichen=smoothstep(.57,.74,texture(mineralTex,local.xy*.78+local.zy*.53).r);
    alb=mix(alb,vec3(.52,.501,.34),lichen*.36);
    vec2 lit=vec2(shade,.91*paint.w);
    c=sq(alb)*naturalLight(surface,lit)+.34*shade*gloss(surface,ray,bark.roughness)*warmth;
  }else if(kind==1){
    float back=pow(sat(dot(ray,sun)),3.);
    float edge=sat(.5+.5*norm.y);
    float lambert=max(0.,dot(norm,sun));
    float vis=clamp(paint.w*(1.+.21*sin(local.x*3.1+local.y*.8)),.13,1.04);
    vec3 skylight=vec3(.188,.223,.275)*(.55+.55*edge)*(.37+.70*vis);
    vec3 through=vec3(1.34,1.13,.53)*(.19+.64*back);
    vec3 sunlit=(vec3(1.32,1.14,.79)*lambert+through)*vis*vis;
    vec3 pigment=tintRGB*vec3(.92,.887,.944);
    c=sq(pigment)*(skylight+sunlit);
    c+=warmth*.035*vis*vis*pow(sat(dot(norm,normalize(sun-ray))),17.);
  }else if(kind>=16){
    float wing=kind==17?max(dot(norm,sun),0.):.0;
    c=sq(tintRGB)*(naturalLight(norm,vec2(.88,.96))+wing*.27);
  }else if(kind>=10){
    if(dot(norm,ray)>.0) norm=-norm;
    vec2 flux=texture(gardenMap,parkUV(visitorOrigin.xz)).rg;
    float height=local.y-visitorOrigin.y;
    float skyFill=smoothstep(.15,1.56,height);
    flux.y=mix(.81,1.,skyFill)*mix(.64,1.,flux.y)*paint.w;
    flux.x*=paint.w;
    vec3 surface=tintRGB;
    if(actor==3 && kind==10) surface*=vec3(.39,.46,.54);
    if(kind==11) surface*=vec3(1.,.992,.98);
    float sheen=pow(max(0.,1.-abs(dot(ray,norm))),3.);
    vec3 fill=naturalLight(norm,flux);
    if(kind==10) fill+=.29*sheen*vec3(.76,.815,.9);
    if(kind==11) fill+=.11*vec3(.99,.74,.51);
    if(kind==14) fill*=1.+.039*sin(339.*height);
    c=sq(surface)*fill;
    if(kind==12||kind==13)c+=gloss(norm,ray,kind==13?.323:.46)*warmth*flux.x;
  }else if(kind>=7){
    float facing=dot(ray,norm);
    if(facing>.0) norm=-norm;
    vec2 coord=abs(norm.y)>.75?local.xz:vec2(abs(norm.x)>abs(norm.z)?local.z:local.x,local.y);
    Surface lime=sampleSurface(coord*.88,vec2(1.,.0));
    vec3 surface=microNormal(local,norm,coord,lime.slope*.58);
    float vis=paint.w;
    vec2 light=vec2(vis,vis);
    vec3 pigment=tintRGB*mix(vec3(1.),lime.colour*vec3(1.51,1.58,1.66),.42);
    c=sq(pigment)*naturalLight(surface,light);
    if(kind==8) c+=warmth*gloss(norm,ray,.35)*vis;
    if(kind==9){
      vec3 r=reflect(ray,norm);
      c=.041+min(sky(r),vec3(1.3))*(.21+.53*pow(1.-abs(facing),3.));
    }
  }else{
    vec2 flux=texture(gardenMap,parkUV(local.xz)).rg;
    float tip=kind==2?uv.x:kind==3?2.-2.*uv.y:.42;
    vec3 light=naturalLight(norm,flux);
    if(kind==2||kind==3){
      tintRGB=kind==2?tintRGB*vec3(1.23,1.12,1.42):mix(tintRGB*vec3(1.36,1.29,1.51),vec3(.336,.38,.222),.66);
      float shift=.5+.5*sin(local.z*1.7+local.x*1.27+sin(local.x*2.5)+sin(local.z*2.2));
      vec3 hue=mix(vec3(.94,1.,1.02),vec3(1.12,1.011,.92),shift);
      tintRGB=mix(tintRGB*.97,vec3(.47,.524,.27),kind==2?.39:.35)*hue;
      float scatter=pow(sat(dot(ray,sun)),3.);
      light+=vec3(.34,.32,.13)*flux.x*tip*(.4+scatter);
      light*=mix(.903,1.23,tip);
      light+=vec3(.122,.139,.054)*flux.x*tip;
    }
    c=sq(tintRGB)*light;
  }
  finalColour=vec4(finishColour(air(c,ray,dist)),1.);
}`;function ko(e,t){let n=e.createTexture();if(!n)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,xe,lt,0,e.RGBA,e.UNSIGNED_BYTE,t.data),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}var an=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${Ct.join(",")});
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))return vec4(0.);
  return textureLod(squareMap,q,0.);
}
`,Ro=an+`
float squareWeight(vec4 field){return min(1.,field.a*1.9921875);}
void squareFinish(vec2 p,vec4 field,vec3 bands,float pixelSize,inout vec3 base,inout vec3 n){
 float blend=squareWeight(field);
 float contact=max(0.,field.a*2.008-1.008);
 float fine=1.-smoothstep(.055,.34,pixelSize);
 float variation=bands.x*.39+bands.y*.52*(1.-smoothstep(.19,.64,pixelSize))+bands.z*.32*fine;
 float green=smoothstep(.03,.94,field.r+variation*min(1.,field.r*4.));
 float wear=smoothstep(.11,.95,field.g+variation*.19);
 vec3 court=mix(vec3(.504,.421,.323),vec3(.692,.615,.486),wear);
 vec3 sod=mix(vec3(.417,.422,.236),vec3(.294,.344,.184),green);
 // Dry grass at the trampled edge. Retain patches of bare soil between roots.
 vec3 coat=mix(court,sod,green*.94);
 coat*=1.+variation*.29+bands.z*fine*.12;
 float axle=field.b*2.5;
 if(axle<2.1){
  float drift=.093*bands.x+(.044*bands.y+.021*bands.z)*fine;
  float groove=abs(axle-.705+drift);
  float aa=min(.24,.56*pixelSize);
  float rut=1.-smoothstep(.035,.144+aa,groove);
  float ridge=1.-smoothstep(.032,.15+aa,abs(groove-.172));
  float continuity=.18+.82*smoothstep(-.36,.16,bands.x+fine*(.72*bands.y+.46*bands.z));
  coat*=1.+continuity*((.105*ridge-.228*rut)*(.63+.37*fine)-.061*(1.-smoothstep(.65,1.52,axle)));
  if(fine>0. && groove<.36){
   vec2 slope=vec2(squareSample(p+vec2(.21,0.)).b-squareSample(p-vec2(.21,0.)).b,
                   squareSample(p+vec2(0.,.21)).b-squareSample(p-vec2(0.,.21)).b);
   float lift=ridge-1.6*rut;
   n=normalize(n+vec3(slope,0.)*sign(axle-.705)*lift*1.29*fine*continuity*blend);
  }
 }
 // A sparse layer of embedded aggregate, 12–55 mm across. Restrict
 // each irregular chip to its own jittered cell. The pixel footprint
 // attenuates the relief before a chip becomes smaller than a pixel.
 float scaleFade=1.-smoothstep(.012,.068,pixelSize);
 if(scaleFade>0. && green<.93){
  mat2 basis=mat2(.8,.6,-.6,.8);
  vec2 cells=basis*p*6.8;
  vec3 h=fract(floor(cells).xyx*vec3(.1031,.1030,.0973));
  h+=dot(h,h.yzx+33.33);
  h=fract((h.xxy+h.yzz)*h.zyx);
  vec2 q=fract(cells)-.5-(h.xy-.5)*.51;
  float radius=.049+.126*h.z*h.z;
  vec2 axis=vec2(1.+.45*h.x,1.+.66*h.y);
  float chip=max(length(q*axis),abs(dot(q,vec2(.83,-.91))));
  float aa=.017+min(.097,3.8*pixelSize);
  float density=smoothstep(.22,.79,h.x+.24*bands.x+.43*bands.y);
  float amount=scaleFade*density*(1.-.91*green);
  float core=(1.-smoothstep(radius-aa,min(.239,radius+aa),chip))*amount;
  float rim=(1.-smoothstep(radius-.024,min(.24,radius+.084+aa),chip))*amount;
  coat*=1.-.245*rim;
  coat=mix(coat,mix(vec3(.342,.29,.227),vec3(.837,.781,.683),h.y),core*.83);
  n=normalize(n+vec3((q*basis)*(core*blend*.71/radius),0.));
 }
 base=mix(base,coat*mix(vec3(1.),vec3(.51,.49,.45),contact),blend);
}
`;var kt=[.157,.19,.075],sn=[.343,.415,.176],pr=[.644,.561,.307],Vt=[.245,.175,.113];function hr(e,t=!1){let n=new ge;for(let o=0;o<(e?11:5);o++){let r=o*2.39996,a=Math.cos(r),s=Math.sin(r),i=.17+.072*(o%6),l=1.04-.105*(o%5),u=(o%3===0?.034:.02)*(e?1:1.66),d=(E,M,D)=>[a*E-s*D,s*E+a*D,M],c=d(.025,-.056,-u),f=d(.025,-.056,u),m=d(i,l,0),h=le(o%7===5?pr:sn,1+o%4*.105);if(!e){n.triangle(c,f,m,kt,Z.blade,h);continue}let p=l*(o%3===0?.74:.55),b=.77*u,g=d(i*.35,p,b),y=d(i*.35,p,-b),v=le(h,.8);n.triangle(c,f,g,kt,Z.blade,v),n.triangle(g,y,c,v,Z.blade,kt),n.triangle(y,g,m,v,Z.blade,h);for(let E of[-1,1]){let M=E*.238+.056*Math.sin(o*12),D=[M,-.26,0],z=[M,.27,0],T=E<0?D:z;n.triangle([T[0]+a*u,T[1]+s*u,-.04],[T[0]-a*u,T[1]-s*u,-.04],[T[0]-s*.31,T[1]+a*.24,l*(.39+.22*(o%3))],kt,Z.blade,le(h,.93))}}if(t)for(let o of[-1,1]){let r=[o*.17,.07,1.12],a=[o*.22,.086,1.34];n.triangle([-.014,0,0],[.014,0,0],r,kt,Z.blade,pr),n.triangle([r[0]-.025,.07,1.07],[r[0]+.025,.07,1.07],a,pr,Z.blade),n.triangle([r[0],.05,1.08],[r[0],.1,1.08],a,pr,Z.blade)}return n}function Lo(){let e=new ge;for(let t=0;t<6;t++){let n=Math.sin(2.4*t),o=Math.cos(2.4*t),r=.56+.12*(t%4),a=[0,0,-.08],s=[.6*r*o,.6*r*n,.49],i=[r*o,r*n,.38+t*.095];for(let l of[-1,1]){let u=[s[0]+.138*n*l,s[1]-.138*o*l,.56];e.triangle(a,u,s,kt,Z.blade,sn),e.triangle(u,i,s,[.323,.43,.183],Z.blade,sn)}}return e}function So(){let e=new ge,t=[.53,.357,.159],n=[-.55,0,.085],o=[-.14,0,.056],r=[.47,.05,.164];for(let a of[-1,1]){let s=[-.093,a*.236,.118+a*.044];e.triangle(n,o,s,Vt,Z.matte,t),e.triangle(o,s,r,t,Z.matte,le(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],Vt),e}function Fo(){let e=new ge;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,Vt,Z.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,Vt,Z.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,Vt,Z.wood,4),e}function Po(){let e=new ge,t=[.354,.274,.197],n=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,r,a,s,i])=>Array.from({length:7},(l,u)=>{let d=Math.PI*u/6;return[o,r-s*Math.cos(d),a+i*Math.sin(d)]}));for(let o=1;o<n.length;o++)for(let r=1;r<n[o].length;r++){let a=n[o-1],s=n[o];e.quad(a[r-1],s[r-1],s[r],a[r],le(t,.83+.17*Math.sin(r*1.95+o*.48)),Z.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,Z.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,Z.wood,6),e}function zo(){let e=new ge,t=[.487,.436,.371],n=(o,r)=>{let a=o%6,s=Math.PI*a/3,i=r?.331:.524;return[Math.cos(s)*i+(r?.06:0),Math.sin(s)*i,r?.159+.063*(a%3):-.16]};for(let o=0;o<6;o++){let r=n(o,!1),a=n(o+1,!1),s=n(o+1,!0),i=n(o,!0),l=le(t,.92+.09*(o%3));e.triangle(r,a,s,le(t,.48),Z.matte,l),e.triangle(s,i,r,l,Z.matte,le(t,.48)),e.triangle(i,s,[.06,0,.294],l)}return e}var ve=8,Ot={desktop:43,compact:29};function br(e,t,n){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n+Me.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function _o(e,t,n,o,r,a=0){let s=[],i=n*ve,l=o*ve,u=r?Ot.compact:Ot.desktop,{data:d,shelter:c,blocked:f}=t,m=a===21?3:a===14||r?10:21;for(let h=i;h<i+ve;h++)for(let p=l;p<l+ve;p++)for(let b=0;b<m;b++){let g=H=>br(h,p,b*16+H),y=h+g(1),v=p+g(2),E=Nt(y,v);if(E<0||f[E]||d[4*E+3]<65)continue;let M=d[E*4]/255,D=c[E]/255,z=d[4*E+1]/255,T=.51+.24*Math.sin(1.74*y-.58*v+Math.cos(v))+.15*Math.sin(3.13*v+y)+.1*Math.cos(4.7*y-2.6*v),U=g(3),k,w,L,C,V;if(U<M*(.08+1.54*T)*(1-.28*D)){let H=g(4)<.112+.44*D,J=g(5)<.084&&M>.47;k=H?"herb":J?"head":"grass",C=(.022+.267*M*(.28+.72*T)*(.27+1.08*g(6)))*(H?.45:J?1.23:1),w=H?.064+.114*g(7):.124+C*.78+g(7)*.144,L=w*(.6+.58*g(12)),V=H?12:b<3?u*(.75+.25*g(8)):b<10?13.5+7*g(8):8+6*g(8)}else if(b<7&&g(9)<D*(.64+.65*T))k=g(4)<.143?"twig":"leaf",w=k==="twig"?.12+.216*g(5):.055+.079*g(5),L=w*(.78+.21*g(6)),C=w,V=8+6*g(7);else if(b<6&&g(10)<(.104+z*.468)*(1-M*.85)*(.09+1.3*T))k="gravel",w=.023+.106*g(4)**2,L=w*(.48+.38*g(5)),C=w*(.49+.53*g(6)),V=8+5*g(7);else continue;if(V<=a)continue;let I=e.level(y,v);if(I===null||!(I>.35))continue;let F=(.76+g(0)*.435+.081*T)*(1-.21*D);s.push({kind:k,...Ke([y,v,I],g(11)*Math.PI*2,[w,L,C],F),range:V})}if(a)return s;for(let[h,p,b]of e.stems){if(h<i||h>=i+ve||p<l||p>=l+ve)continue;let g=Nt(h,p),y=e.level(h,p);if(g<0||d[g*4+3]<65||f[g]&Je||y===null||!(y>.35))continue;let v=Math.round(h*10),E=Math.round(p*10),M=br(v,E,0)*Math.PI*2,D=3+Math.floor(br(v,E,33)*3);for(let z=0;z<D;z++){let T=H=>br(v,E,z*8+H),U=M+z*2.39996+T(1)*.72,k=b+.24+T(2)*.78,w=h+k*Math.cos(U),L=p+k*Math.sin(U),C=Nt(w,L),V=e.level(w,L);if(C<0||f[C]&Je||V===null||Math.abs(V-y)>.16)continue;let I=!0;for(let H=1;H<6;H++){let J=H/6,be=h+(w-h)*J,_=p+(L-p)*J,$=e.level(be,_);if($===null||Math.abs($-y-(V-y)*J)>.025||f[Nt(be,_)]&Je){I=!1;break}}if(!I)continue;let F=Math.atan2(V-y,k);s.push({kind:"root",...Ke([h,p,y],U,[k,.57+T(3)*.62,.65+T(4)*.39],.91+.28*T(5),F),range:14})}}return s}var ja={post:()=>Xr(!0),postFar:()=>Xr(!1),pole:()=>Yr(!0),poleFar:()=>Yr(!1),portal:()=>$r(!0),portalFar:()=>$r(!1),link:Xn,cable:Yn,grass:()=>hr(!0),head:()=>hr(!0,!0),meadow:()=>hr(!1),herb:Lo,gravel:zo,leaf:So,twig:Fo,root:Po,lamp:$n},xr=`
layout(location=0) in vec3 shape;
layout(location=1) in vec3 face;
layout(location=2) in vec4 pigment;
layout(location=3) in vec4 anchor;
layout(location=4) in vec4 orientation;
layout(location=5) in vec3 size;
vec3 orient(vec3 v){
  if(anchor.w<0.)v.yz=vec2(-v.z,v.y);
  vec4 a=orientation;
  v.xz=mat2(a.z,a.w,-a.w,a.z)*v.xz;
  v.xy=mat2(a.x,a.y,-a.y,a.x)*v.xy;
  return v;
}
vec3 mounted(){return anchor.xyz+orient(shape*size);}
`,Do=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${Z.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${Z.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,Io=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${Z.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${Z.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,gr=11,cn=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(gr*16);allocated=0;cursor=0;constructor(t,n){this.gl=t;let o=t.createBuffer(),r=t.createBuffer(),a=t.createVertexArray();if(!o||!r||!a)throw t.deleteBuffer(o),t.deleteBuffer(r),t.deleteVertexArray(a),new Error("Unable to allocate square meshes");this.shape=o,this.copies=r,this.vao=a;let s=n.data;this.vertices=s.length/Hr,t.bindVertexArray(a),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW);function i(l,u,d,c=!1){t.enableVertexAttribArray(l),t.vertexAttribPointer(l,u,t.FLOAT,!1,(c?gr:Hr)*4,d*4),c&&t.vertexAttribDivisor(l,1)}i(0,3,0),i(1,3,3),i(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,r),i(3,4,0,!0),i(4,4,4,!0),i(5,3,8,!0),t.bindVertexArray(null)}emit(t,n){if(this.cursor===this.buffer.length){let a=new Float32Array(this.cursor*2);a.set(this.buffer),this.buffer=a}let o=this.buffer,r=this.cursor;o[r]=t.point[0],o[r+1]=t.point[1],o[r+2]=t.point[2],o[r+3]=t.tint,o[r+4]=Math.cos(t.yaw),o[r+5]=Math.sin(t.yaw),o[r+6]=Math.cos(t.pitch),o[r+7]=Math.sin(t.pitch),o[r+8]=t.size[0]*n,o[r+9]=t.size[1]*n,o[r+10]=t.size[2]*n,this.cursor+=gr}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/gr),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},yr=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,n,o,r,a){this.gl=t,this.site={level:n.level,stems:n.stems},this.field=o,this.fixtures=r,this.compact=a}push(t,n,o=1){let r=this.streams.get(t);r||(r=new cn(this.gl,ja[t]()),this.streams.set(t,r)),r.emit(n,o)}detailed(t,n,o){let r=n<o*(this.near.has(t)?1.09:.93);return r?this.near.add(t):this.near.delete(t),r}ground(t){let[n,o,r]=t.eye,a=this.compact?Ot.compact:Ot.desktop,[s,i,l,u]=Ct;for(let[c,f]of this.tiles)((f.u-n)**2+(f.v-o)**2>(a+16)**2||r>a+30)&&this.tiles.delete(c);if(n<s-a||o<i-a||n>s+l+a||o>i+u+a||r>a+24)return;let d=ve*.71;for(let c=Math.floor((n-a)/ve);c<=Math.floor((n+a)/ve);c++)for(let f=Math.floor((o-a)/ve);f<=Math.floor((o+a)/ve);f++){let m=(c+.5)*ve,h=(f+.5)*ve;if(m<s-d||h<i-d||m>s+l+d||h>i+u+d||(m-n)**2+(h-o)**2>(a+d)**2)continue;let p=this.site.level(m,h);if(p===null||!t.visible(m,h,p,d+2))continue;let b=c+f*1024,g=Math.hypot(m-n,h-o)-d,y=g>=21?21:g>=14?14:0,v=this.tiles.get(b);(!v||v.floor>y||v.floor<y&&g>y+ve)&&(v={u:m,v:h,floor:y,items:_o(this.site,this.field,c,f,this.compact,y)},this.tiles.set(b,v));for(let E=0;E<v.items.length;E++){let M=v.items[E],D=M.point[0],z=M.point[1],T=M.point[2],U=(D-n)**2+(z-o)**2+(T-r)**2;if(U>=M.range*M.range)continue;let k=M.kind==="grass"||M.kind==="head",w=Math.sqrt(U),L=t.pixelsPerMetreAtOne*(k?M.size[2]:M.size[0])/w,C=Math.min(1,(1-w/M.range)*4.5,(L-2.25)*.5);if(C<.02||L*C<.66)continue;let V=M.kind==="root"?M.size[0]+.33:Math.max(M.size[0],M.size[1],1.4*M.size[2]);if(!t.visible(D,z,T,V))continue;let I=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*M.size[2]/10),F=k&&!this.detailed(M,w,I)?"meadow":M.kind;this.push(F,M,C)}}}cast(t=!0){let{posts:n,pole:o,portal:r,spans:a,lamp:s}=this.fixtures;this.push("poleFar",o),s&&this.push("lamp",s),this.push("portalFar",r);for(let i of n)this.push("postFar",i);if(t)for(let i of a)for(let l of i.line)this.push("cable",l);return this.flush()}draw(t){let{posts:n,spans:o,pole:r,portal:a}=this.fixtures,[s,i,l]=t.eye,u=(d,c,f,m)=>{let[h,p,b]=d.point;if(!t.visible(h,p,b+m*.8,m))return;let g=Math.hypot(h-s,p-i,b-l);if(g>205)return;let y=Math.min(this.compact?31:48,m*t.pixelsPerMetreAtOne/10);this.push(this.detailed(d,g,y)?c:f,d)};u(r,"pole","poleFar",3.65),this.fixtures.lamp&&u(this.fixtures.lamp,"lamp","lamp",2.45),u(a,"portal","portalFar",3.2);for(let d of n)u(d,"post","postFar",.65);for(let d of o){let[c,f,m]=d.centre;if(!t.visible(c,f,m,2.4))continue;let h=Math.hypot(c-s,f-i,m-l);if(h>105)continue;let p=this.detailed(d,h,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let b of p?d.links:d.line)this.push(p?"link":"cable",b)}return this.ground(t),this.flush()}flush(){let t=0;for(let n of this.streams.values())t+=n.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};var Co={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},Be=`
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
`,vr=`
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
`,wr=`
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
`,No=`
// The orthographic volume extends beyond the walk in the sun direction.
// This keeps off-screen occluders and high belfries in the shadow pass.
vec3 lightSpace(vec3 p){
  vec3 q=p-vec3(786.,20.,272.);
  vec3 r=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,r);
  return vec3(dot(q,r)/213.,dot(q,up)/175.,-dot(q,sun)/320.);
}
`,ln=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,Ka=wr+`
void main(){
  place(local,n,paint);
  kind=int(normalCode.w);
  uv=st;
#ifdef DETAIL
  if(kind==11){
    float wind=sin(time*1.29+point.y*1.55+anchor.x*.65)+.39*sin(point.z*2.7+time*2.8);
    local.xz+=wind*vec2(.044,.018)*smoothstep(.0,5.,point.y);
  }
  if(kind==8 && length(point.xz)<.84){
    float flare=1.-smoothstep(.03,1.67,point.y);
    float groove=sin(atan(point.z,point.x)*7.+.5*sin(point.y*.84));
    local.xz*=1.+flare*(.421+.168*groove)+.055*groove;
  }
#endif
  if(kind==12){
    float d=distance(eye.xz,anchor.xz);
    local.y-=.50*smoothstep(29.,53.,d);
  }
  local+=anchor.xyz;
  gl_Position=clip*vec4(local-eye,1.);
}`,Za=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,un=`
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
${No}
float visibility(vec3 p,vec3 norm){
  float front=max(0.,dot(norm,sun));
  vec3 uvw=.5+.5*lightSpace(p+norm*(.045+.104*(1.-front))+sun*.07);
  float limit=max(max(abs(uvw.x-.5),abs(uvw.y-.5)),abs(uvw.z-.5));
  if(limit>=.5)return 1.;
  // Receiver-plane bias for the broader footprint of the north–south walk.
  // A fixed depth offset on horizontal sand produced stripes at low sun angles.
  vec2 stepSize=.55/vec2(textureSize(wallsTex,0));
#ifdef DETAIL
  // The grazing angle changes with both the hillside and the light.
  // Account for the depth slope across all four bilinear comparisons.
  vec3 right=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,right);
  vec2 slope=vec2(dot(norm,right)*426.,dot(norm,up)*350.)/(640.*max(front,.215));
  vec2 footprint=stepSize/.55;
  uvw.z-=dot(abs(slope),footprint)*.92;
#else
  uvw.z-=stepSize.y*.43*(1.-front);
#endif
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

${To}
const vec3 warmth=vec3(1.15,.975,.742);
float sat(float v){return clamp(v,0.,1.);}
vec3 sq(vec3 v){return v*v;}
vec3 finishColour(vec3 linearRGB){
  // Shoulder preserves bright limestone details. All effects above it are in linear light.
  vec3 base=max(vec3(.0),linearRGB);
#ifdef DETAIL
  vec3 shoulder=max(base-.61,vec3(0.));
  base+=shoulder/(1.+shoulder*2.52)-shoulder;
  vec3 film=1.062*sqrt(base)-.045;
  return clamp(mix(vec3(dot(film,vec3(.2126,.7152,.0722))),film,1.04),.0,1.);
#else
  vec3 excess=max(base-vec3(.69),vec3(.0));
  base=base-excess+excess/(1.+excess*2.99);
  return clamp(sqrt(base)*1.046-.037,0.,1.);
#endif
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
#ifdef DETAIL
  // Rotate the HDR sky so its sun coincides with the site's recorded light
  // direction. The elevation mapping pins both horizon and zenith.
  float lon=atan(ray.z,ray.x)-atan(sun.z,sun.x);
  float lat=asin(min(1.,y))*.63661977;
  float l=clamp(asin(sun.y)*.63661977,.05,.95);
  float h=lat+clamp((.421-l)/(l*(1.-l)),-.8,.8)*lat*(1.-lat);
  vec2 dome=vec2(.59937+.15915494*lon,1.-h);
  vec3 radiance=.25*(exp2(5.*textureLod(cloudsTex,dome,0.).rgb)-1.);
  vec3 tone=radiance*vec3(1.92,2.13,2.28);
  float luminance=dot(tone,vec3(.2126,.7152,.0722));
  float over=max(0.,luminance-.59);
  tone*=(luminance-over+over/(1.+1.78*over))/max(.001,luminance);
  tone=mix(tone,vec3(.213,.442,.752),.162*smoothstep(.033,.31,y));
  vec3 light=mix(haze(ray),tone,smoothstep(.0,.125,y));
  return light+warmth*(.46*pow(glare,733.)+3.48*smoothstep(.99987,.999997,glare));
#else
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
#endif
}
vec3 naturalLight(vec3 norm,vec2 light){
  float halfSky=.5+.5*norm.y;
#ifdef DETAIL
  vec3 diffuse=mix(vec3(.31,.252,.183),vec3(.331,.408,.564),halfSky);
  vec3 bounce=vec3(.068,.056,.031)*(1.-max(0.,norm.y));
  return (diffuse+bounce)*(.07+.93*light.y)+vec3(1.48,1.31,1.03)*max(0.,dot(norm,sun))*light.x;
#else
  vec3 diffuse=mix(vec3(.37,.309,.242),vec3(.318,.444,.627),halfSky);
  float contact=.121+.9*light.y;
  return diffuse*contact+warmth*1.12*max(0.,dot(norm,sun))*light.x;
#endif
}
#ifdef GARDEN
uniform vec4 visitorTile[4];
uniform sampler2D silhouettes;
float movingShadow(vec2 xz){
  float direct=1.;
  for(int i=0;i<4;i++){
    vec2 pos=xz-visitorTile[i].xy;
    vec2 tile=(pos+vec2(0.,2.))*vec2(.25,.2)+.5;
    if(any(greaterThan(abs(tile-.5),vec2(.497))))continue;
    vec2 offset=visitorTile[i].zw+tile*.5;
    const vec2 w=vec2(.0016,0.);
    float shade=.25*(textureLod(silhouettes,offset+w,0.).x+textureLod(silhouettes,offset-w,0.).x+
      textureLod(silhouettes,offset+w.yx,0.).x+textureLod(silhouettes,offset-w.yx,0.).x);
    float contact=exp(-19.*dot(pos,pos));
    direct*=min(1.-.71*contact,.036+.964*shade);
  }
  return direct;
}
#endif
vec3 landLight(vec2 xz){
  vec2 v=(xz-lightRect.xy)/lightRect.zw;
  vec4 light=texture(landlightTex,v);
  vec3 sampleLight=light.rgb;
#ifdef DATED
  sampleLight.r=visibility(local,normalize(n));
#endif
#ifdef GARDEN
  sampleLight.rg=mix(sampleLight.rg,texture(gardenMap,parkUV(xz)).rg,parkWeight(xz));
  sampleLight.r*=movingShadow(xz);
#endif
#ifdef SOBORNAYA
  sampleLight.r*=light.a;
#endif
  vec2 margin=min(v,vec2(1.)-v)*lightRect.zw;
  return mix(vec3(1.,.865,.0),sampleLight,smoothstep(.0,10.,min(margin.x,margin.y)));
}
`,Ja=`
#if defined(DETAIL) && defined(DATED)
uniform float soot;
#endif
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
#ifdef DETAIL
  float surfaceSpec=0.;
#ifdef DATED
  // These are stains on surviving masonry, never a new building footprint.
  if(soot>0. && (kind==1 || kind==2 || kind==9)){
    vec2 wall=vec2(dot(local.xz,vec2(.53427,-.845313)),local.y-20.55);
    float plume=texture(mineralTex,wall*vec2(.48,.088)+pat.rg*.072).g-.5;
    float mark=texture(mineralTex,wall*vec2(.152,.065)+grain*.073).r-.5;
    float streak=texture(mineralTex,wall*vec2(1.742,.267)).b-.5;
    float ash=clamp(.19+.61*smoothstep(2.1,13.,wall.y)+1.08*mark+2.18*plume+.56*streak+.45*blot+.33*grain,0.,1.);
    float edge=1.-smoothstep(.0,.43,wall.y+grain*.19);
    float charred=soot*max(.34*edge,ash*(.53+.42*smoothstep(.1,6.,wall.y)));
    vec3 coal=mix(vec3(.258,.212,.189),vec3(.107,.103,.098),smoothstep(.54,.91,ash));
    pigment=mix(pigment,coal*(.975+.88*pat.r+.67*grain),charred*(kind==2?.765:.898));
    pigment*=mix(vec3(1.),vec3(.77,.74,.72),soot);
    norm=microNormal(local,norm,coord,vec2(grain,pat.r)*soot*.35);
  }
#endif
  if(kind==1||kind==2){
    vec2 wall=coord*.88;
    Surface lime=sampleSurface(wall,vec2(1.,0.));
    float fade=1.-smoothstep(16.,87.,d);
    norm=microNormal(local,norm,wall,lime.slope*(kind==2?.59:.84)*fade);
    pigment*=mix(vec3(1.),lime.colour*vec3(1.51,1.58,1.66),.48*fade);
    float cavity=1.-smoothstep(.06,.68,light.g);
    pigment*=vec3(1.,.992,.972)*(1.-.145*cavity);
    surfaceSpec=gloss(norm,ray,lime.roughness)*light.x;
  }
  if(kind==8||kind==7||kind==3){
    Surface wood=sampleSurface(coord*vec2(1.04,.7),vec2(0.));
    pigment*=mix(vec3(1.),wood.colour*vec3(1.94,2.,2.22),detail*.57);
    if(kind==8){
      norm=microNormal(local,norm,coord,wood.slope*1.37*detail);
      pigment=mix(pigment,wood.colour*vec3(1.02,1.06,1.1),detail*.72);
    }
  }
  if(kind==5){
    pigment*=mix(vec3(.56,.64,.65),vec3(1.),smoothstep(0.,53.,d));
    pigment*=1.+grain*.33+pat.x*.13;
  }
#endif
  vec3 halfVector=normalize(sun-ray);
  float shine=max(dot(norm,halfVector),0.);
  vec3 reflection=reflect(ray,norm);
  float fresnel=pow(1.-sat(dot(-ray,norm)),4.);
  vec3 base=sq(pigment);
  vec3 color=base*naturalLight(norm,light)+.025*warmth*light.r*pow(shine,13.);
#ifdef DETAIL
  color+=surfaceSpec*warmth;
#endif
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
#ifdef DETAIL
    float pane=.5+.5*sin(dot(floor(coord*vec2(2.2,1.43)),vec2(17.92,83.5)));
    vec3 glass=vec3(.062,.074,.071)*(.29+.78*pane);
    vec3 reflected=mix(mirrored,sky(r),.17+.28*sat(r.y+.1));
    float gleam=pow(sat(dot(sun,r)),215.);
    color=glass+reflected*vec3(.89,.95,1.)*(.225+.67*fresnel)*(.49+.51*light.y)*(.74+.26*pane)*mask;
    color+=gleam*warmth*light.x;
#endif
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
}`,Qa=`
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
#ifdef SOBORNAYA
  vec2 en=vec2(p.x,-p.y);
  vec4 square=squareSample(en);
  float weight=shore<.01?squareWeight(square):0.;
  float footprint=max(length(dFdx(p)),length(dFdy(p)));
  float turf=smoothstep(.04,.93,square.r+.36*grit.b+.16*mid.r);
#endif
#ifdef DETAIL
  // Real-world scale. The broad phase drift is shared by the albedo and tangent-space normals.
  vec2 metric=p+drift*.64;
  Surface gravel=sampleSurface(metric/2.48,vec2(0.,1.));
  Surface lawn=sampleSurface(metric/2.,vec2(1.));
  float close=1.-smoothstep(32.,81.,d);
  float nearPark=0.;
#ifdef GARDEN
  nearPark=parkWeight(p);
  float grass=texture(gardenMap,parkUV(p)).b;
  meadow=mix(meadow,smoothstep(.13,.78,grass+.54*grit.b+.27*mid.r),nearPark);
#endif
  float bank=1.-shore;
  float road=1.-hard*(1.-nearPark);
  vec3 sandTint=gravel.colour*vec3(1.07,1.26,1.48);
  vec3 groundTone=mix(vec3(.978,.995,1.038),vec3(1.06,1.036,.964),worn);
  vec3 wornSoil=sandTint*groundTone*(1.+.22*mid.r+.37*broad.g-.12*broad.r);
  soil=mix(soil,wornSoil,bank*close*road*.89);
  vec3 fieldTone=mix(vec3(.578,.684,.514),vec3(.786,.854,.69),sat(.51+1.94*broad.r+mid.b));
  vec3 wildGrass=lawn.colour*fieldTone*vec3(1.03,1.06,.993)*(1.+mid.r*.23);
  float small=sat(.49+2.35*grit.b-.66*mid.g+drift.x*.67);
  wildGrass*=mix(vec3(.852,.888,.931),vec3(1.20,1.13,1.043),small);
  leaf=mix(leaf,wildGrass,close*.79);
  float grassFraction=meadow;
#ifdef SOBORNAYA
  grassFraction=mix(grassFraction,turf,weight);
  road=mix(road,1.,weight);
#endif
  vec2 bumpDetail=mix(gravel.slope*1.52*road,lawn.slope*.92,grassFraction);
  norm=normalize(norm+vec3(bumpDetail.x,0.,-bumpDetail.y)*bank*close);
  float roughness=mix(gravel.roughness,lawn.roughness,grassFraction);
#endif
  vec3 pigment=mix(soil,leaf,meadow*(1.-shore));
  float sand=(1.-meadow)*(1.-smoothstep(2.6,4.7,local.y))*(1.-smoothstep(.16,.42,flux.b));
  pigment=mix(pigment,vec3(.835,.751,.589)*(1.+.13*broad.r+.11*mid.g+.07*grit.b),sand*.78);
  pigment=mix(pigment,source,smoothstep(23.,165.,d)*.84);
#ifdef SOBORNAYA
  if(weight>0.){
    vec3 surfaceNormal=vec3(norm.x,-norm.z,norm.y);
    squareFinish(en,square,vec3(broad.r,mid.g,grit.b)*1.95,footprint,pigment,surfaceNormal);
    norm=vec3(surfaceNormal.x,surfaceNormal.z,-surfaceNormal.y);
    // Keep the walk's soil, leaf and Ultra normal maps underneath the wear.
    vec3 textureTone=mix(soil/vec3(.682,.592,.456),leaf/vec3(.384,.451,.247),turf);
    pigment*=mix(vec3(1.),clamp(textureTone,vec3(.58),vec3(1.48)),.78*weight);
    meadow=mix(meadow,turf,weight);
  }
#endif
  pigment*=.73+.27*dry;
  vec3 result=sq(pigment)*naturalLight(norm,flux.xy);
  result*=1.-.21*meadow*smoothstep(36.,280.,d);
#ifdef DETAIL
  result+=gloss(norm,here/d,roughness)*warmth*flux.x*close*.67;
#else
  result+=vec3(.022,.016,.009)*flux.y*meadow;
 #endif
  result*=1.-.38*smoothstep(390.,655.,d)*meadow;
  result*=1.+(.63*drift.y-.40*drift.x)*meadow*smoothstep(15.,70.,d);
  finalColour=vec4(finishColour(air(result,here/d,d)),1.);
}`,Bo=`
void main(){
#ifdef SOBORNAYA
  if(kind==12 && squareSample(vec2(local.x,-local.z)).a>.25)discard;
#endif
#ifdef GARDEN
  if(kind==12&&parkWeight(local.xz)>.51&&local.z>312.&&local.z<392.) discard;
#endif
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
#ifdef DETAIL
    float canopyTone=texture(mineralTex,local.xz*.19+local.y*.064).g;
    lighting*=.67+canopyTone*.85;
    pigment*=vec3(1.04,1.01,.923);
#endif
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
}`,ei=`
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
#ifdef DETAIL
  vec3 deepWater=mix(vec3(.031,.084,.093),vec3(.068,.135,.11),sat(.42+wind.x+.73*swell.y));
  // Shallow thermals, capillary ripples and the changing width of the sun trail.
  float bands=texture(mineralTex,course*vec2(.0023,.044)+time*.00091).g;
  vec3 water=mix(deepWater,min(incoming,vec3(2.4)),.149+.553*f);
  water*=.83+.31*bands;
  water+=vec3(1.2,1.04,.8)*pow(sat(dot(reflected,sun)),78.)*max(0.,2.8*bands-1.42);
#else
  vec3 water=mix(vec3(.037,.125,.150),incoming,.115+.53*f);
#endif
  water*=.98+.11*swell.x+.14*wind.x;
  water+=vec3(2.9,2.36,1.77)*pow(sat(dot(reflected,sun)),299.);
  finalColour=vec4(finishColour(air(water,ray,d)),1.);
}`,Uo={vertex:`${Be+vr+wr}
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
 }`,fragment:`${Be}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function Vo(e){let t=`#define DETAIL
#define GARDEN
`+(e?`#define COARSE
`:"");return{vertex:t+Be+vr+wr+ln+Mo,fragment:t+Be+un+Ao}}function Oo(e){let t=e?`#define DETAIL
`:"";return{vertex:Be+xr+Do+`
    void main(){
      prepareDetail();
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      gl_Position=clip*vec4(p-eye,1.);
    }`,fragment:t+Be+un+Io+`
    void main(){
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      vec3 normal=normalize(vec3(localNormal.x,localNormal.z,-localNormal.y));
      vec3 delta=p-eye;
      vec3 rgb=sq(substance())*naturalLight(normal,landLight(p.xz).rg);
      finalColour=vec4(finishColour(air(rgb,normalize(delta),length(delta))),1.);
    }`}}function Go(e,t,n=!1,o=!1,r=!1,a=!1,s=!1){let i=s&&(e==="land"||e==="meadow"),l=(i?`#define SOBORNAYA
`:"")+(r?`#define DETAIL
`:"")+(a?`#define GARDEN
`:"")+(n?`#define DATED
`:"")+(o?`#define COARSE
`:"");if(e==="mirror")return{...Uo,vertex:l+Uo.vertex};let u={masonry:Ja,land:Qa,grove:Bo,meadow:Bo,water:ei,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:l+Be+vr+ln+(e==="sky"?Za:Ka),fragment:l+Be+un+(i?e==="land"?Ro:an:"")+(t&&e==="land"?`
#define SHARED_MIP
`:"")+u[e]}}function qo(e){return{vertex:`#define DATED
`+Be+vr+wr+ln+No+`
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
`,fragment:Be+`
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
`}}var ti=["surfaceMap","reliefMap","botanyMap","gardenMap"],fn=ee.length+1;function dn(e,t){ti.forEach((n,o)=>e.uniform1i(e.getUniformLocation(t,n),fn+o))}function Wo(e,t,n,o,r){if(n.selection!==t.selection||t.year!==1911)throw new Error("Сад относится к другому выпуску.");let a=o(e.createVertexArray(),_=>e.deleteVertexArray(_));e.bindVertexArray(a);let s=(_,$)=>{let ae=o(e.createBuffer(),te=>e.deleteBuffer(te));return e.bindBuffer(_,ae),e.bufferData(_,$,e.STATIC_DRAW),ae},{mesh:i}=n;s(e.ELEMENT_ARRAY_BUFFER,i.indices);function l(_,$,ae,te,we){s(e.ARRAY_BUFFER,$),e.enableVertexAttribArray(_),e.vertexAttribPointer(_,ae,te,we,0,0)}l(0,i.xyz,3,e.FLOAT,!1),l(1,i.normals,4,e.BYTE,!1),l(2,i.paint,4,e.UNSIGNED_BYTE,!0),l(3,i.uv,2,e.UNSIGNED_SHORT,!0);let u=s(e.ARRAY_BUFFER,i.instances);for(let _ of[4,5])e.enableVertexAttribArray(_),e.vertexAttribDivisor(_,1);let d=o(He(e,"garden",Vo(r)),_=>e.deleteProgram(_));e.useProgram(d);let c=_=>e.getUniformLocation(d,_);dn(e,d),e.uniform1i(c("mineralTex"),ee.indexOf("mineral")),e.uniform3fv(c("sun"),t.sun);let f=c("clip"),m=c("eye"),h=c("time"),p=n.draws,b=_=>p.filter($=>$.pass===_&&$.actor===void 0),g=p.filter(_=>_.actor!==void 0),y=[...b("masonry"),...b("grove"),...b("meadow")],v=c("actor"),E=c("visitorOrigin"),M=c("motion"),D=c("casting"),z=c("leftLeg"),T=c("rightLeg"),U=o(e.createFramebuffer(),_=>e.deleteFramebuffer(_)),k=o(e.createTexture(),_=>e.deleteTexture(_)),w=ee.indexOf("walls"),L=r?256:512,C=L/2;e.activeTexture(e.TEXTURE0+w),e.bindTexture(e.TEXTURE_2D,k),e.texStorage2D(e.TEXTURE_2D,1,e.R8,L,L);for(let _ of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,_,e.LINEAR);for(let _ of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,_,e.CLAMP_TO_EDGE);e.bindFramebuffer(e.FRAMEBUFFER,U),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0);let V=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!V)throw new Error("Не удалось подготовить тени прохожих.");let I=[],F=new Float32Array(mr*4);function H(_,$){e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,u),e.disable(e.CULL_FACE),e.useProgram(d),e.uniformMatrix4fv(f,!1,_.clip),e.uniform3fv(m,_.eye),e.uniform1f(h,$)}function J(_){e.vertexAttribPointer(4,4,e.FLOAT,!1,32,_.offset*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,_.offset*32+16),e.drawElementsInstanced(e.TRIANGLES,_.length,e.UNSIGNED_INT,_.start*4,_.count)}function be(_,$){e.uniform1i(v,_.actor),e.uniform4fv(E,$.origin),e.uniform4fv(M,$.motion),e.uniform4fv(z,$.left),e.uniform4fv(T,$.right),J(_)}return{shadows(_,$){I.length=0,F.fill(-1e4);for(let ae of g){let te=ae.actor,we=wo(te,$,t.heights),[Fe,Xe,Pe]=we.origin,ye=Math.hypot(_.eye[0]-Fe,_.eye[2]-Pe);ye>92||ye<.38||!ot([Fe-1,Xe-.2,Pe-4.1,Fe+1,Xe+2,Pe+.8],_)||(F.set([Fe,Pe,.5*(te%2),.5*(te>>1)],te*4),I.push({draw:ae,pose:we}))}if(!I.length)return 0;H(_,$),e.uniform1i(D,1),e.bindFramebuffer(e.FRAMEBUFFER,U),e.disable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.clearColor(0,0,0,0);for(let{draw:ae,pose:te}of I){let we=ae.actor;e.viewport(C*(we%2),C*(we>>1),C,C),be(ae,te)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),I.length},land(_,$){e.uniform4fv(_,F),e.uniform1i($,w),e.activeTexture(e.TEXTURE0+w),e.bindTexture(e.TEXTURE_2D,k)},render(_,$){H(_,$),e.uniform1i(D,0);for(let{draw:te,pose:we}of I)be(te,we);let ae=I.length;for(let te of y)ot(te.box,_)&&(te.fade&&nt(te.box,_.eye)>te.fade*te.fade||(J(te),ae++));return ae}}}function Ho(e,t,n,o,r){let a=He(e,"тени на площади",{vertex:`precision highp float;
`+xr+`
    uniform vec3 sun;
    uniform vec4 lightRect;
    void main(){
      vec3 p=mounted();
      float rise=max(0.,p.z-anchor.z);
      vec2 at=vec2(p.x,-p.y)-sun.xz*rise/max(.1,sun.y);
      gl_Position=vec4((at-lightRect.xy)*2./lightRect.zw-1.,0.,1.);
    }`,fragment:`precision highp float;
     out vec4 colour;
     void main(){colour=vec4(0.,0.,0.,.16);}`}),s=e.createFramebuffer();try{if(!s)throw new Error("Не хватило памяти для освещения.");if(e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить тени на площади.");e.viewport(0,0,o.width,o.height),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.colorMask(!1,!1,!1,!0),e.useProgram(a),e.uniform3fv(e.getUniformLocation(a,"sun"),t.sun),e.uniform4fv(e.getUniformLocation(a,"lightRect"),t.lightRect),r.cast(!1)}finally{e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(s),e.useProgram(null),e.deleteProgram(a)}e.activeTexture(e.TEXTURE0+ee.indexOf("landlight")),e.bindTexture(e.TEXTURE_2D,n),e.generateMipmap(e.TEXTURE_2D)}function ri(e,t,n){let o=n>>1,r=(o+1)%3,a=(o+2)%3,s=e.box;return(n%2?t[o]-s[o]:s[o+3]-t[o])>=Math.max(.09,s[r]-t[r],t[r]-s[r+3],s[a]-t[a],t[a]-s[a+3])}function Xo(e,t,n,o,r,a){let s=t.probe;if(!s)return;let i=r?128:192,l=r?1536:2048,u=e.createFramebuffer(),d=e.createRenderbuffer(),c=[];function f(p){let b=He(e,p?"солнечный свет":"отражения",qo(p));c.push(b),e.useProgram(b);let g=y=>e.getUniformLocation(b,y);for(let y of["herbs","grove","cover"]){let v=ee.indexOf(y);e.activeTexture(e.TEXTURE0+v),e.bindTexture(e.TEXTURE_2D,n[v]),e.uniform1i(g(`${y}Tex`),v)}return e.uniform3fv(g("sun"),t.sun),e.uniform4fv(g("covering"),o),g}function m(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let h=t.draws.filter(p=>p.pass==="masonry"||p.pass==="land"||p.pass==="grove");try{if(!u||!d)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,u),f(!0);let p=e.TEXTURE_2D,b=n[ee.indexOf("walls")];e.activeTexture(e.TEXTURE0+ee.indexOf("walls")),e.bindTexture(p,b),e.texStorage2D(p,1,e.DEPTH_COMPONENT24,l,l),e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let z of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(p,z,e.CLAMP_TO_EDGE);for(let z of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(p,z,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,p,b,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),m(),e.viewport(0,0,l,l),e.clear(e.DEPTH_BUFFER_BIT);for(let z of h){let T=z.box;T[3]<557||T[0]>1016||T[5]<0||T[2]>610||a(z)}let g=f(!1);e.uniform3fv(g("eye"),s);let y=g("face"),v=g("terrain"),E=e.TEXTURE_CUBE_MAP,M=n[ee.indexOf("reflection")];e.activeTexture(e.TEXTURE0+ee.indexOf("reflection")),e.bindTexture(E,M),e.texStorage2D(E,1+Math.floor(Math.log2(i)),e.RGBA8,i,i),e.texParameteri(E,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(E,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let z of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(E,z,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,i,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,d),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,i,i);let D=h.filter(z=>!z.omitFromProbe&&nt(z.box,s)<240**2);for(let z=0;z<6;z++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,M,0),m(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(y,z);for(let T of D)ri(T,s,z)&&(e.uniform1i(v,+(T.pass==="land")),a(T))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(E)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(u),e.deleteRenderbuffer(d);for(let p of c)e.deleteProgram(p)}}function mn(e){let t=null,n=0;function o(){t&&e.deleteSync(t),t=null}function r(){if(o(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!t)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function a(){if(!t)return!0;let i=e.clientWaitSync(t,0,0);if(i===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(o(),i!==e.ALREADY_SIGNALED&&i!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}async function s(i){let l=t;for(;t===l&&!a();)await ft(i),i.throwIfAborted()}return{mark:r,clear:o,available:a,waitForFrame:s}}var Er=class{#e=0;#t=0;#r=0;#n=0;#o=0;#a=0;get factor(){return[1,.875,.75,.65625,.5625][this.#e]}reset(){this.#n=this.#t=this.#r=this.#a=0}frame(t,n){let o=1e3/n,r=t-this.#n;if((o!==this.#o||r<=0||r>500)&&this.reset(),this.#o=o,this.#n&&(this.#r+=Math.min(r,4*o),++this.#t>=Math.ceil(n*.65))){let a=this.#r/this.#t/o;a>1.31&&(this.#e=Math.min(4,this.#e+1)),this.#a=a<1.09?this.#a+1:0,this.#a>=6&&(this.#e=Math.max(0,this.#e-1),this.#a=0),this.#t=this.#r=0}this.#n=t}};function Yo(e,{instances:t,indices:n,xyz:o,normals:r}){let a=[];if(![0,0,0,0,1,1,1].every((i,l)=>t[l]===i))return a;let s=e.barriers.flatMap(i=>"points"in i&&(i.id===e.place?.landmark?.id||i.id===e.place?.belfry?.id)?[i.points]:[]);for(let i of e.draws){if(i.cull!=="back")continue;let[l,u,d,c,f,m]=i.box;if(!(f-u<8||Math.hypot(c-l,m-d)<12||!s.some(h=>Ut(h,(l+c)/2,(d+m)/2,!0)>0)))for(let h=i.start;h+6<=i.start+i.length;h+=3){let p=3*n[h],b=3*n[h+1],g=o[p],y=o[p+2],v=o[p+1],E=o[b],M=o[b+2],D=o[b+1];if(v-D<8)continue;let z=Math.hypot(E-g,M-y);if(z<12)continue;let T=(L,C,V,I)=>{let F=n[h+L];return r[4*F+3]===1&&o[3*F]===C&&o[3*F+1]===V&&o[3*F+2]===I};if(!T(0,g,v,y)||!T(1,E,D,M)||!T(2,g,D,y)||!T(3,E,D,M)||!T(4,g,v,y)||!T(5,E,v,M))continue;let U=.1,k=(E-g)*U/z,w=(M-y)*U/z;a.push([g+k,y+w,E-k,M-w,D+U,v-U])}}return a}function $o(e,t,n){return n.length?t.concat(n.filter(([o,r,a,s])=>(e[0]-o)*(s-r)>(e[2]-r)*(a-o))):t}var ni={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function Ko(e){let t={...ni};matchMedia("(pointer:coarse)").matches&&(t.powerPreference="low-power"),navigator.vendor?.startsWith("Apple")&&(t.preserveDrawingBuffer=!0);let n=e.getContext("webgl2",t);if(!n)throw new ne("WEBGL2","capabilities");if(n.getParameter(n.MAX_TEXTURE_SIZE)<4096)throw new ne("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);let o=n.getExtension("WEBGL_debug_renderer_info"),r=!!(o&&/swiftshader|llvmpipe|software rasterizer/i.test(n.getParameter(o.UNMASKED_RENDERER_WEBGL))),a=n.getExtension("WEBGL_multi_draw"),s=r?null:n.getExtension("EXT_texture_filter_anisotropic"),i=s&&{name:s.TEXTURE_MAX_ANISOTROPY_EXT,value:Math.min(4,n.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT))};return{canvas:e,gl:n,slow:r,multi:a,aniso:i}}function jo(e){let[t,n,o,r,a]=e;return[t-o/2,n-o/2,1/(r*o),1/(a*o)]}function Zo(e,t,n=new Map,o){let{gl:r,canvas:a,slow:s,multi:i,aniso:l}=e,{mesh:u,images:d,scene:c,square:f}=t,m=!!c.probe,h=matchMedia("(pointer:coarse)").matches,p=[],b=mn(r);p.push(b.clear);function g(){for(let I of p.splice(0).reverse())I()}function y(I,F,H=p){if(!I)throw new Error("Не хватило графической памяти для квартала.");return H.push(()=>F(I)),I}function v(I,F){let H=y(r.createBuffer(),J=>r.deleteBuffer(J));return r.bindBuffer(I,H),r.bufferData(I,F,r.STATIC_DRAW),H}try{let F=function(R,x,A,S,O){v(r.ARRAY_BUFFER,x),r.enableVertexAttribArray(R),r.vertexAttribPointer(R,A,S,O,0,0)},$=function(R){if(R.offset!==_){_=R.offset;for(let x=0;x<J;x++)r.vertexAttribPointer(x+4,4,r.FLOAT,!1,be,_*be+x*16)}},ae=function(R){$(R),r.drawElementsInstanced(r.TRIANGLES,R.length,r.UNSIGNED_INT,4*R.start,R.count)},Xe=function(R,x){let A=R[x],S=x+1;if(i){for(;S<R.length&&R[S].offset===A.offset&&R[S].cull===A.cull;)S++;if(S>x+1){$(A);for(let O=x;O<S;O++){let W=R[O];te[O-x]=W.length,we[O-x]=4*W.start,Fe[O-x]=W.count}return i.multiDrawElementsInstancedWEBGL(r.TRIANGLES,te,0,r.UNSIGNED_INT,we,0,Fe,0,S-x),S}}return ae(A),S},Ue=function(R){if(!Ye)return;let x=W=>r.getUniformLocation(R,W);r.useProgram(R),r.uniform3fv(x("sun"),c.sun),r.uniform4fv(x("lightRect"),c.lightRect),r.uniform1i(x("landlightTex"),ee.indexOf("landlight"));let A=x("eye"),S=x("clip"),O=[0,0,0,0,0,0];return W=>(r.useProgram(R),r.disable(r.CULL_FACE),r.uniform3fv(A,W.eye),r.uniformMatrix4fv(S,!1,W.clip),Ye.draw({eye:[W.eye[0],-W.eye[2],W.eye[1]],pixelsPerMetreAtOne:r.drawingBufferHeight/(2*vt),visible(j,Y,X,re){return O[0]=j-re,O[1]=X-re,O[2]=-Y-re,O[3]=j+re,O[4]=X+re,O[5]=-Y+re,ot(O,W)}}))},ue=function(R,x,A){let S=Y=>r.deleteProgram(Y),O=(Y,X)=>{if(!A)return()=>y(He(r,Y,X),S);let re=y(r.createProgram(),S,A);return on(r,re,Y,X)},W=["mirror",...Ft].map(Y=>({pass:Y,ready:O(Y,Go(Y,s,m,h,R,x,!!et))})),j=Ye&&O("square",Oo(R));return()=>({steps:W.map(({pass:X,ready:re})=>{let N=re(),K=Le=>r.getUniformLocation(N,Le);return r.useProgram(N),ee.forEach((Le,Ve)=>{r.uniform1i(K(`${Le}Tex`),Ve)}),r.uniform1i(K("mirrorTex"),ee.length),et&&r.uniform1i(K("squareMap"),ee.length),R&&dn(r,N),r.uniform3fv(K("sun"),c.sun),r.uniform4fv(K("lightRect"),c.lightRect),r.uniform4fv(K("covering"),jo(c.cover)),{pass:X,program:N,hasMirror:K("hasMirror"),clip:K("clip"),eye:K("eye"),forward:K("forwardAxis"),up:K("upAxis"),right:K("rightAxis"),time:K("time"),soot:K("soot"),regions:K("visitorTile[0]"),silhouettes:K("silhouettes")}}),drawSquare:j&&Ue(j())})},Ne=function(R,x){let A=R.maps.map((W,j)=>{let Y=j===R.maps.length-1,X=Y?ee.indexOf("clouds"):fn+j,re=y(r.createTexture(),K=>r.deleteTexture(K),x);r.activeTexture(r.TEXTURE0+X);let N=r.TEXTURE_2D;return r.bindTexture(N,re),r.texImage2D(N,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,W),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(N,r.TEXTURE_WRAP_S,Y?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(N,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.generateMipmap(N),l&&j<2&&r.texParameterf(N,l.name,l.value),{unit:X,texture:re}}),S=R.garden,O=ue(!0,!!S,x);return()=>{let W=S&&Wo(r,c,S,y,h),j=S?.skip,Y=j?c.draws.filter(X=>!j.has(X.offset)||X.pass!=="masonry"&&X.pass!=="grove"):c.draws;return{textures:A,draws:Y,drawGarden:W,post:yo(r,y,h),...O()}}},De=function(){Ce=!1,ze=void 0,r.bindFramebuffer(r.FRAMEBUFFER,null);for(let R of p.splice(se).reverse())R();r.getError()},Re=function(R){let x=R();tt(),ze=x,Ce=!0},tt=function(){r.finish();let R=r.getError();if(R!==r.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${R}.`)},Lt=function(R,x){let A=Ln(R,a.width/a.height),S=Ce?ze:void 0,O=S?.steps??kr,W=S?.post.prepare()??null,j=Sn(S?.draws??c.draws,A,$o(A.eye,Rt,pt)),Y=j.mirror.length>0;r.disable(r.CULL_FACE);let X=!1;for(let[N,K]of Pe.entries())r.activeTexture(r.TEXTURE0+N),r.bindTexture(m&&ee[N]==="reflection"?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,K);r.activeTexture(r.TEXTURE0+ee.length),r.bindTexture(r.TEXTURE_2D,_e),S?.textures.forEach(({texture:N,unit:K})=>{r.activeTexture(r.TEXTURE0+K),r.bindTexture(r.TEXTURE_2D,N)});let re=S?.drawGarden?.shadows(A,x)??0;r.bindVertexArray(I),r.bindBuffer(r.ARRAY_BUFFER,H),_=-1;for(let N of O){N.pass==="mirror"&&Y&&(r.bindFramebuffer(r.FRAMEBUFFER,ye),r.viewport(0,0,at.width,at.height),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT)),N.pass===Ft[0]&&(r.bindFramebuffer(r.FRAMEBUFFER,W),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT));let K=j[N.pass];if(!K.length)continue;et&&(N.pass==="land"||N.pass==="meadow"||N.pass==="water")&&(r.activeTexture(r.TEXTURE0+ee.length),r.bindTexture(r.TEXTURE_2D,N.pass==="water"?_e:et)),r.useProgram(N.program),N.pass==="land"&&S?.drawGarden?.land(N.regions,N.silhouettes),N.hasMirror&&r.uniform1i(N.hasMirror,Number(Y)),r.uniform3fv(N.eye,A.eye),r.uniformMatrix4fv(N.clip,!1,A.clip),r.uniform3fv(N.forward,A.forward),r.uniform3fv(N.up,A.up),r.uniform3fv(N.right,A.right),r.uniform1f(N.time,x);let Le=-1;for(let Ve=0;Ve<K.length;){let fe=K[Ve];N.soot&&Le!==(fe.soot??0)&&(Le=fe.soot??0,r.uniform1f(N.soot,Le));let Oe=fe.cull==="back";X!==Oe&&(Oe?r.enable(r.CULL_FACE):r.disable(r.CULL_FACE),X=Oe),Ve=Xe(K,Ve),re++}}return S?.drawGarden&&(re+=S.drawGarden.render(A,x)),re+=(S?.drawSquare??qt)?.(A)??0,S&&(S.post.draw(A,c.sun),re++),b.mark(),re};var E=F,M=$,D=ae,z=Xe,T=Ue,U=ue,k=Ne,w=De,L=Re,C=tt,V=Lt;let I=y(r.createVertexArray(),R=>r.deleteVertexArray(R));r.bindVertexArray(I),v(r.ELEMENT_ARRAY_BUFFER,u.indices),F(0,u.xyz,3,r.FLOAT,!1),F(1,u.normals,4,r.BYTE,!1),F(2,u.paint,4,r.UNSIGNED_BYTE,!0),F(3,u.uv,2,r.UNSIGNED_SHORT,!0);let H=v(r.ARRAY_BUFFER,u.instances),J=m?4:2,be=J*16,_=-1;for(let R=4;R<4+J;R++)r.enableVertexAttribArray(R),r.vertexAttribDivisor(R,1);r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1);let te=new Int32Array(c.draws.length),we=new Int32Array(c.draws.length),Fe=new Int32Array(c.draws.length),Pe=ee.map((R,x)=>{let A=Co[R],S=!rt(R),O=S?n.get(R):void 0,W=O?.texture??r.createTexture();if(!W)throw new Error("Не хватило памяти для материалов квартала.");let j=O??{texture:W,users:0};if(S&&!O&&n.set(R,j),j.users++,p.push(()=>{--j.users===0&&(S&&n.delete(R),r.deleteTexture(W))}),O||m&&(R==="reflection"||R==="walls"))return W;let Y=d[R];if(!Y)throw new Error("Пропущен материал квартала.");let X=r.TEXTURE_2D;return r.activeTexture(r.TEXTURE0+x),r.bindTexture(X,W),R==="walls"?r.texImage2D(X,0,r.RG8,r.RG,r.UNSIGNED_BYTE,Y):r.texImage2D(X,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,Y),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(X,r.TEXTURE_MIN_FILTER,A.mips?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(X,r.TEXTURE_WRAP_S,A.repeat||R==="clouds"||R==="reflection"?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(X,r.TEXTURE_WRAP_T,A.repeat?r.REPEAT:r.CLAMP_TO_EDGE),A.mips&&!(f&&R==="landlight")&&r.generateMipmap(X),l&&(R==="soil"||R==="grass")&&r.texParameterf(X,l.name,l.value),W}),ye=y(r.createFramebuffer(),R=>r.deleteFramebuffer(R)),_e=y(r.createTexture(),R=>r.deleteTexture(R)),Ae=y(r.createRenderbuffer(),R=>r.deleteRenderbuffer(R));r.bindFramebuffer(r.FRAMEBUFFER,ye),r.activeTexture(r.TEXTURE0+ee.length),r.bindTexture(r.TEXTURE_2D,_e),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,at.width,at.height);for(let R of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,R,r.CLAMP_TO_EDGE);for(let R of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,R,r.LINEAR);if(r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,_e,0),r.bindRenderbuffer(r.RENDERBUFFER,Ae),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,at.width,at.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,Ae),r.bindRenderbuffer(r.RENDERBUFFER,null),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");r.bindFramebuffer(r.FRAMEBUFFER,null);let et=f&&y(ko(r,f.field),R=>r.deleteTexture(R)),Ye=f&&y(new yr(r,f.terrain,f.field,f.fixtures,h),R=>R.dispose()),{steps:kr,drawSquare:qt}=ue(!1,!1)();Ye&&Ho(r,c,Pe[ee.indexOf("landlight")],d.landlight,Ye);let se=p.length,ze,Ce=!1;async function Wt(R,x){if(ze)return;let A=[];try{let S=Ne(R,x?A:void 0);if(x){let O=mn(r);try{O.mark(),await O.waitForFrame(x),x.throwIfAborted()}finally{O.clear()}p.push(...A),A.length=0}Re(S)}catch(S){throw x?.aborted||De(),S}finally{for(let S of A.reverse())S()}}r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.disable(r.CULL_FACE),r.cullFace(r.BACK),r.frontFace(r.CCW),r.disable(r.BLEND),r.clearColor(0,0,0,0),m&&Xo(r,c,Pe,jo(c.cover),h,ae);let Rt=c.barriers.flatMap(R=>"points"in R&&R.opaque?R.opaque:[]),pt=f?Yo(c,u):[];return o&&Re(Ne(o)),{render:Lt,dispose:g,finish:tt,available:b.available,waitForFrame:b.waitForFrame,install:Wt,detailed:()=>!!ze,discardDetail:De,setQuality(R){Ce=R&&!!ze}}}catch(I){throw g(),I}}function hn(e){e.draw.dispose(),e.cover.close()}function dt(e,t){let n=Dn(e,t);if(n.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:n.world,message:n.kind==="moved"?fo(n.reason,n.world):""}}function oi(e,t,n,o,r){if(n&&n.world!==o.world)return{...dt(e,n),restored:!0};let a=dt(e,Kt(r)).world;if(n){if(Ir(n,a))return{world:new zt(e,n),message:"",restored:!0};if(t&&Ir(n,{year:e.year,ground:new it(e.heights,e.bounds,t.surveyed)}))return{...dt(e,n),restored:!0}}return{world:a,message:n?"Сохранённая позиция недоступна. Вы у начала маршрута.":"",restored:!1}}function Jo(e,t){let n=new Map,o=new cr,{canvas:r,slow:a}=e;async function s(i,l,u,d){let c=await uo(t,i,l,u,m=>n.has(m),o),f;try{l.throwIfAborted();let{world:m,message:h,restored:p}=d(c.scene,c.square);u(87);try{f=Zo(e,c,n)}catch(b){throw Ge(b,"RENDER","gpu")}return{visit:{world:m,draw:f,scene:c.scene,cover:co(c),slow:a},message:h,restored:p}}catch(m){f?.dispose();for(let h of Object.values(c.images))h.close();throw m}}return{initial(i,l,u){return s(i?.year??$e,l,u,(d,c)=>oi(d,c,i,t,r.clientWidth/r.clientHeight))},change(i,l,u,d){return s(i,u,d,c=>dt(c,l))}}}var Qo=["ultra-surface.webp","ultra-nrm.webp"],ea=["ultra-botany.webp","ultra-light.webp"],ta="ultra-garden.bin.gz",bn="garden.mp3",Sl=[...Qo,...ea,"ultra-sky.webp",ta,bn];function ai(e){P(e.byteLength>=24,"длина файла сада");let t=4+new DataView(e).getUint32(0,!0);P(t>4&&t<256*1024&&t+16<e.byteLength,"таблица сада");let n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t-4)));P(n&&Array.isArray(n.skip)&&n.skip.length<=128&&n.skip.every(a=>typeof a=="number"&&Number.isSafeInteger(a)&&a>0)&&typeof n.selection=="string"&&/^[a-f0-9]{64}$/.test(n.selection)&&Array.isArray(n.draws)&&n.draws.length>0&&n.draws.length<=2048&&n.draws.every(a=>bt(a)&&(!("actor"in a)||typeof a.actor=="number"&&Number.isInteger(a.actor)&&a.actor>=0&&a.actor<mr&&a.count===1)&&(!("fade"in a)||typeof a.fade=="number"&&a.fade>=1&&a.fade<=54)),"группы сада");let o=e.slice(t);return{mesh:gt(o,{draws:n.draws,byteLength:o.byteLength}),skip:new Set(n.skip),draws:n.draws,selection:n.selection}}async function Tr(e,t){let n=G[e],o=await lr(e,n.sha256,n.bytes,t);return ut(o,n,e)}async function ra(e,t){let n=new AbortController,o=AbortSignal.any([t,n.signal]),r=[],a=[...Qo,...e===1911?ea:[],"ultra-sky.webp"];async function s(u,d){let c=new Blob([await Tr(u,o)],{type:"image/webp"}),f=await createImageBitmap(c,{premultiplyAlpha:u==="ultra-botany.webp"?"premultiply":"none",colorSpaceConversion:"none"}),m=u==="ultra-sky.webp";if(o.aborted||f.width!==(m?4096:2048)||f.height!==(m?1024:2048))throw f.close(),o.throwIfAborted(),new Error("Неверный размер карты детализации.");r[d]=f}let i={maps:r};async function l(){if(e===1911){let u=await Tr(ta,o),d=await ir(u,12*1024*1024);o.throwIfAborted(),i.garden=ai(d)}}try{return await Promise.all([...a.map(s),l()]),o.throwIfAborted(),i}catch(u){throw n.abort(),r.forEach(d=>d.close()),u}}var na="yaroslavl-walk.graphics.v1";function ii(){let e=new URLSearchParams(location.search).get("quality");if(e==="ultra"||e==="standard")return e==="ultra";try{let t=localStorage.getItem(na);if(t)return t==="ultra"}catch{}return!1}function oa(e,t){let n=ii(),o=!1,r=null;function a(){e.setAttribute("aria-pressed",String(o)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем детальные материалы…":o?"Вернуть обычную графику (U)":"Включить улучшенную графику (U)"}function s(){r?.controller.abort(),r?.frameSettled?.(),r=null,a()}function i(c,f){c.draw.setQuality(f),t.paint(c)}function l(c){o=n=!1;try{c.draw.detailed()&&c.draw.discardDetail(),i(c,!1),c.draw.finish(),t.report("Не удалось включить «Ультра». Обычная графика доступна.")}catch(f){t.failed(f)}a()}async function u(c=t.current(),f=!1){if(s(),!c||!n&&!c.draw.detailed())return;let m={controller:new AbortController};try{if(n&&!c.draw.detailed()){r=m,a();let b=AbortSignal.any([m.controller.signal,AbortSignal.timeout(45e3)]),g=f?new Promise(v=>{m.frameSettled=v}):void 0,y=await ra(c.world.year,b).finally(()=>g);try{if(f&&await ft(b),b.throwIfAborted(),t.current()?.draw!==c.draw)return;await c.draw.install(y,f?b:void 0)}finally{y.maps.forEach(v=>v.close())}}let h=t.current();if(m.controller.signal.aborted||!h||h.draw!==c.draw)return;let p=n;if(i(h,p),f&&(m.confirming=!0,await h.draw.waitForFrame(m.controller.signal)),m.controller.signal.aborted||t.current()?.draw!==c.draw)return;h.draw.finish(),o=p}catch{let h=t.current();!m.controller.signal.aborted&&h&&h.draw===c.draw&&l(h)}finally{r===m&&(r=null),a()}}function d(){if(t.current()){n=!n;try{localStorage.setItem(na,n?"ultra":"standard")}catch{}u()}}return e.addEventListener("click",d),{toggle:d,active:()=>o,confirming:()=>!!r?.confirming,recover(c){return!o&&!r?.confirming||!c.draw.detailed()||t.current()?.draw!==c.draw?!1:(s(),o=n=!1,c.draw.discardDetail(),a(),t.report("Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой."),!0)},reset(c=!1){s(),c&&(n=!1),o=!1,a()},prepare(c){n&&u(c,!0)},enter(){if(r?.frameSettled){r.frameSettled(),r.frameSettled=void 0;return}s(),o=!1,a(),n&&u()}}}var Gt=[[775,379],[765,378],[766,366],[753.45,359.15]];var aa=32,mt=128;function Mr(e){let t=1-e,n=o=>t*t*t*Gt[0][o]+3*t*t*e*Gt[1][o]+3*t*e*e*Gt[2][o]+e*e*e*Gt[3][o];return{x:n(0),z:n(1)}}var Qe=[0];for(let e=1;e<=mt;e++){let t=Mr((e-1)/mt),n=Mr(e/mt);Qe.push(Qe[e-1]+Math.hypot(t.x-n.x,t.z-n.z))}var ci=Qe[mt];function li(e,t,n){let o=Math.max(0,Math.min(1,(e-t)/(n-t)));return o*o*(3-2*o)}function ui(e){let o=Math.max(0,Math.min(21.6,e-.7)),r=21.6-1.4,a=o<1.4?o*o/(2*1.4):o>r?r-(21.6-o)**2/(2*1.4):o-1.4*.5;return ci*a/r}function gn(e){let t=ui(e),n=1;for(;n<mt&&Qe[n]<t;)n++;let o=(t-Qe[n-1])/(Qe[n]-Qe[n-1]),r=(i,l)=>li(e,i,l),a=-52-47*r(.45,4.72)+50*r(4.72,9.3)+13*r(9.3,13.2)-18*r(13.2,21.8)-151*r(23.1,31.25),s=8.5+5*r(.25,2.1)-23*r(2.1,5.1)+24*r(5.1,9.8)-5*r(9.8,13.4)+27*r(13.4,22.7)-35*r(23,28.5);return{...Mr((n-1+o)/mt),yaw:Math.atan2(Math.sin(a*me),Math.cos(a*me)),pitch:s*me}}var Ar=class{#e=0;advance(t,n){let o=Math.max(0,Math.min(n,Dr));if(!o)return!0;this.#e=Math.min(aa,this.#e+o);let r=gn(this.#e),a=t.pose,s=(r.x-a.x)/(o*Zt),i=(r.z-a.z)/(o*Zt),l=Math.cos(a.yaw),u=Math.sin(a.yaw);t.step({side:s*l+i*u,straight:s*u-i*l,turn:0,tilt:0},o),t.look(r.yaw-a.yaw,r.pitch-a.pitch);let d=t.pose;return Math.hypot(d.x-r.x,d.z-r.z)<.025&&this.#e<aa}},fi=Qe.map((e,t)=>Mr(t/mt));function ia(e,t){return fi.some(n=>(n.x-e)**2+(n.z-t)**2<.46)}var sa=32,ca=.755;function di(e,t){if(t.duration<37.95||t.duration>38.1)throw new Error("Неверная длина звуковой дорожки.");let n=e.createGain();n.gain.value=0,n.connect(e.destination);let o=e.createBufferSource();o.buffer=t,o.loop=!0,o.loopEnd=sa,o.connect(n),o.start();let r=0;return{active(a,s=e.currentTime){n.gain.cancelScheduledValues(s),n.gain.setTargetAtTime(a?.82:0,s,a?.12:.025)},footstep(a,s=e.currentTime){let i=e.createBufferSource(),l=e.createBiquadFilter(),u=e.createGain(),d=e.createStereoPanner(),c=(r*7+1)%11;i.buffer=t,i.playbackRate.value=.93+.121*(r*23%17)/17,d.pan.value=r%2?.115:-.115,l.type="lowpass",l.frequency.value=a?1260:8900,l.Q.value=.36,u.gain.value=(a?.235:.39)*(.87+r*5%9*.026),i.connect(l).connect(d).connect(u).connect(n),i.start(s,sa+.5+c*.5,.435),r++}}}function mi(e,t,n){let{x:o,z:r}=t.world.pose;if(n&&t.world.year===1911&&ia(o,r))return!1;let[a,s,i]=t.scene.cover;e.drawImage(t.cover,Math.round((o-a)/i),Math.round((r-s)/i),1,1,0,0,1,1);let[l,u]=e.getImageData(0,0,1,1).data;return u>l+2}function la(e,t){let n,o,r,a=null,s=!1,i=!1,l=0;function u(){e.setAttribute("aria-pressed",String(i)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем звуки сада…":i?"Выключить звук (V)":"Включить звуки прогулки (V)",o?.active(i&&s)}async function d(){if(r||i){r?.abort(),r=void 0,i=!1,u();return}let c=new AbortController;r=c,u();try{if(n??=new AudioContext,await n.resume(),c.signal.throwIfAborted(),!o){let f=AbortSignal.any([c.signal,AbortSignal.timeout(3e4)]),m=await Tr(bn,f),h=await n.decodeAudioData(m);f.throwIfAborted();let p=document.createElement("canvas");p.width=p.height=1,a=p.getContext("2d",{willReadFrequently:!0}),o=di(n,h)}i=!0}catch{c.signal.aborted||t("Звук недоступен. Прогулку можно продолжить без звука.")}finally{r===c&&(r=void 0,u())}}return e.addEventListener("click",()=>{d()}),{toggle:d,play(c){s=c,l=0,o?.active(s&&i)},walk(c,f,m){!i||!s||!o||f<=0||f>1||(l+=f,!(l<ca)&&(l%=ca,o.footstep(!!a&&mi(a,c,m))))}}}var ua=45e3,fa="#lyceum-1911",da="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function ke(e,t){e.textContent!==t&&(e.textContent=t),e.hidden=t.length===0}function pi(e,t,n,o){let r=e.clientWidth||1,a=e.clientHeight||1,s=matchMedia("(pointer:coarse)").matches,i=t?n?512*288:s?1280*720:1920*1080:n||s?1920*1080:2880*1620,l=Math.min(4096/Math.max(r,a),Math.sqrt(i/(r*a)),Math.max(1,devicePixelRatio)*(t?1:1.55)),u=Math.max(1,Math.round(r*l*o)),d=Math.max(1,Math.round(a*l*o));e.width!==u&&(e.width=u),e.height!==d&&(e.height=d)}function ma(){let e=En("yaroslavl-walk"),t=!1,n="capabilities",o=B("#view"),r=B("#details"),a=B("#progress"),s=B("#begin"),i=B("#screen"),l=B("#hint"),u=B("#notice"),d=B("#needle"),c=B("#menu"),f=B("#top"),m=B("#commands"),h=B("#walk"),p=B("#retry"),b=B("#feedback"),g=B("#again"),y=null,v,E,M,D=!1,z=!0,T=!1,U=0,k=0,w="loading",L=0,C=0,V=0,I=-1e4,F=0,H=!1,J=!1,be=!1,_=null,$="",ae=!1,te=new Er,we=matchMedia("(pointer:coarse)"),Fe=0,Xe=matchMedia("(prefers-reduced-motion: reduce)"),Pe=B("#tour"),ye,_e=la(B("#sound"),ue),Ae=oa(B("#quality"),{current:()=>y?.current,paint:x=>De(x,H&&w==="walking"),failed:Re,report:ue});function et(x){Pe.hidden=x!==1911,ye=void 0,Ae.enter()}function Ye(){return w==="walking"&&!r.open&&!se.dialog.open&&y?y.current.world:null}function Ue(){!y||!E||(E.save(y.current.world)||ke(B("#storage"),da),T=!1,U=performance.now())}function ue(x,A){clearTimeout(k),M=A,g.hidden=!A,B("#feedback-check").hidden=!A,b.hidden=!x,B("#message").textContent=x,x&&!A&&(k=window.setTimeout(()=>ue(""),7600))}function kr(){_e.play(!1),Ce.clear(),cancelAnimationFrame(L),L=0,ke(l,""),ke(u,""),w==="walking"&&Ue(),ue("")}function qt(){if(y){if(w!=="walking"){se.menu.focus({preventScroll:!0});return}_e.play(!0),o.focus({preventScroll:!0}),C=performance.now(),te.reset(),Fe=0,I=-1e4,be=H,J=!1,H=!1,ke(u,y.current.world.notice),L=requestAnimationFrame(Wt)}}let se=po({available:()=>!!y&&!r.open,freeze:kr,select(x){y&&y.pending!==x&&(se.progress(x),y.select(x))},cancel:()=>y?.cancel(),resume:qt});function ze(x){ke(l,x),F=performance.now()+4900}let Ce=Vn(o,B("#joystick"),{active:Ye,pause:Rt,map:()=>pt(!0),hint:ze});function Ne(x){let A=x==="walking";w=x,document.body.dataset.mode=x,c.hidden=f.hidden=m.hidden=A,h.hidden=!A,B("#actions").hidden=x!=="ready"&&x!=="paused",B("#failure").hidden=x!=="error",B("#loading").hidden=x!=="loading",B("#begin span").textContent=x==="paused"||D?"Продолжить":"Начать прогулку",se.menu.disabled=x==="loading"||x==="error",B("#about").hidden=x==="loading"||x==="error",o.tabIndex=A?0:-1,A||(_e.play(!1),Ce.clear(),ke(u,""),ke(l,""),cancelAnimationFrame(L),L=0)}function De(x,A){pi(o,A,x.slow,A&&Ae.active()&&!x.slow?te.factor:1);let S=x.world.pose;try{x.draw.render(S,V)}catch(O){if(ae||!Ae.recover(x))throw O;x.draw.render(S,V),x.draw.finish()}d.style.transform=`rotate(${-S.yaw}rad)`,w==="walking"&&ke(u,x.world.notice)}function Re(x){Ae.reset(ae),ye=void 0,_?.abort(),_=null,y?.dispose(),y=null,se.close(),ue(""),r.open&&r.close(),Ne("error");let A=Ge(x,n==="fetch"||n==="manifest"?"DATA":"RENDER",n);t=A.code==="HTTP_410",p.textContent=t?"Обновить страницу":"Повторить",B("#reason").textContent=e.fail(A),p.focus({preventScroll:!0})}function Wt(x){L=0;let A=y?.current;if(!(!A||!Ye()))try{let S=Math.max(0,(x-C)/1e3);C=x;let O=A.world.pose,W=Ce.advance(A.world,S);ye&&(W?(ye=void 0,ke(l,"")):(ye.advance(A.world,S)||(ye=void 0,ze("Теперь можно идти в любую сторону")),W=!0));let j=A.world.pose;_e.walk(A,Math.hypot(j.x-O.x,j.z-O.z),Ae.active()),W&&(!b.hidden&&!M&&ue(""),I=x,J=!0,T=!0),T&&(x-I>400||x-U>=2e3)&&Ue();let Y=J||x-I<(A.slow?620:190),X=!A.slow&&!Xe.matches&&(A.world.pose.x>780||Ae.active());!Xe.matches&&(!A.slow||Y)&&(V+=Math.min(.24,S)),F<x&&!l.hidden&&ke(l,""),be||=W||Y!==H||X;let re=Ae.active()&&!A.slow,N=we.matches||!Y?30:60,K=!re||!X||Y&&!H||x-Fe>=1e3/N-1.6;be&&K&&!Ae.confirming()&&A.draw.available()&&(re&&(Y||X)&&te.frame(x,N),Fe=x,De(A,Y||X),J=!1,H=Y,be=!1),L=requestAnimationFrame(Wt)}catch(S){Re(S)}}function tt(){if(!y||w!=="ready"&&w!=="paused"||r.open||se.dialog.open)return;let x=w==="ready";Ce.clear(),z=!1,Ue(),x&&$&&$===location.hash&&(history.replaceState(null,"",location.pathname+location.search),$=""),Ne("walking"),qt(),x&&!ye&&ze(matchMedia("(pointer:coarse)").matches?"Слева ходьба, справа обзор":"Щёлкните по сцене для обзора мышью")}function Rt(){se.cancel();let x=y?.current;if(!(w!=="walking"||!x)){Ue(),Ne("paused"),s.focus({preventScroll:!0});try{De(x,!1)}catch(A){Re(A)}}}function pt(x){if(!y||r.open||se.dialog.open)return;Rt();let A=y?.current;if(A){if(B("#history").hidden=x,B("#district").hidden=!x,B("#dialogTitle").textContent=x?"Карта квартала":"О реконструкции",x){let S=nn(v,A.world.year),O=B("#mapStatus");ke(O,""),go(B("#plan"),A.scene,A.cover,A.world.pose,S),bo(B("#stops"),S,A.world.year,W=>{if(!(!r.open||!y||y.current!==A))try{let j=dt(A.scene,W);if(!y.reposition(j.world)){ke(O,"Не удалось показать это место. Вы остались в прежней точке.");return}ye=void 0,r.close(),tt(),ue(j.message)}catch(j){Re(j)}})}r.showModal(),r.scrollTop=0}}async function Lt(){if(_||y)return;if(ae){B("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),n="capabilities";let x=new AbortController;_=x,Ne("loading"),a.value=0;let A=window.setTimeout(()=>x.abort(new DOMException("timeout","TimeoutError")),ua),S=null;try{let O=Ko(o);n="manifest",e.stage(n);let W=await lo(x.signal);x.signal.throwIfAborted(),v=W,se.configure(W),E=new Jt(W);let j=E.read();ke(B("#storage"),j.kind==="unavailable"?da:"");let Y=location.hash===fa,X=!Y&&j.kind==="candidate"?j.data:void 0,re=Jo(O,W);a.value=7;let N=Zr(location.hash)??ho(W,location.hash);$=N||Y?location.hash:"";let K=fe=>{_===x&&(a.value=fe)};n="fetch",e.scene(N?.year??X?.year??$e,!N&&!!X);let Le=N?await re.change(N.year,N.view,x.signal,K):await re.initial(X,x.signal,K);S=Le.visit,x.signal.throwIfAborted(),D=!!Le.restored,z=!N&&!D,n="firstFrame",e.stage(n),De(S,!1);let Ve=wt(S.world.year);Ve?Ae.prepare(S):S.draw.finish(),a.value=96,await document.fonts.ready;do await ft(x.signal),x.signal.throwIfAborted();while(!S.draw.available());if(Ve&&S.draw.finish(),O.gl.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene(S.world.year,D),e.ready(S.world.year),n="ready",y=new ur(S,{prepare(fe,Oe,Ht){if(!AbortSignal.timeout)throw new ne("ABORT_TIMEOUT","capabilities");let yn=AbortSignal.any([Ht,AbortSignal.timeout(ua)]);return re.change(fe,Oe,yn,pa=>{yn.aborted||se.progress(fe,pa)})},nextFrame:ft,paint(fe){De(fe,!1),fe.draw.finish()},release:hn,commit(fe,Oe){z=!1,H=!1,e.ready(fe.world.year),se.update(fe.world.year),et(fe.world.year),Ue(),se.close(),ue(Oe)},failed(fe,Oe){se.close();let Ht=Ge(Oe,"DATA","fetch");t=Ht.code==="HTTP_410",g.textContent=t?"Обновить страницу":"Повторить",ue(`Не удалось открыть ${fe} год. ${e.fail(Ht,fe)}`,fe)}}),se.update(S.world.year),S=null,N?ue(Le.message||N.name):j.kind==="invalid"?ue("Сохранение повреждено или устарело. Вы у начала маршрута."):ue(Le.message),a.value=100,Ne("ready"),et(y.current.world.year)}catch(O){S&&hn(S),_===x&&Re(x.signal.aborted?Ge(O,"TIMEOUT",n):O)}finally{clearTimeout(A),_===x&&(_=null)}}Pe.addEventListener("click",()=>{if(!(!y||y.current.world.year!==1911||se.dialog.open||r.open))try{let{world:x}=dt(y.current.scene,gn(0)),A=V;if(V=0,!y.reposition(x)){V=A,ue("Не удалось начать маршрут. Вы остались в прежней точке.");return}ye=new Ar,ue(""),tt(),ze("Начните идти или осмотритесь, чтобы взять управление")}catch(x){Re(x)}}),document.addEventListener("keydown",x=>{!y||r.open||se.dialog.open||x.repeat||x.ctrlKey||x.altKey||x.metaKey||x.shiftKey||(x.code==="KeyU"&&(x.preventDefault(),Ae.toggle()),x.code==="KeyV"&&(x.preventDefault(),_e.toggle()))}),s.addEventListener("click",tt),p.addEventListener("click",()=>t?location.reload():void Lt()),B("#pause").addEventListener("click",Rt),B("#map").addEventListener("click",()=>pt(!0)),B("#quickMap").addEventListener("click",()=>pt(!0)),B("#about").addEventListener("click",()=>pt(!1)),B("#close").addEventListener("click",()=>r.close()),rn(r,()=>r.close()),B("#dismiss").addEventListener("click",()=>ue("")),g.addEventListener("click",()=>{t?location.reload():M&&se.select(M)}),i.hidden=!document.fullscreenEnabled,i.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{i.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let x=!!document.fullscreenElement,A=x?"Выйти из полноэкранного режима":"На весь экран";i.title=A,i.setAttribute("aria-label",A),B("#screen use").setAttribute("href",x?"#shrink":"#expand")}),o.addEventListener("webglcontextlost",x=>{x.preventDefault(),ae=!0,Re(new ne("CONTEXT_LOST","gpu"))}),o.addEventListener("webglcontextrestored",()=>{ae=!1,B("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let R=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(R),R=requestAnimationFrame(()=>{let x=y?.current;if(x)try{if(w==="ready"&&z&&!se.dialog.open){let A=Kt(o.clientWidth/o.clientHeight),S=x.world.pose;x.world.look(A.yaw-S.yaw,A.pitch-S.pitch)}De(x,H&&w==="walking")}catch(A){Re(A)}})}),window.addEventListener("hashchange",()=>{location.hash!==fa&&!Zr(location.hash)||(w==="walking"&&Ue(),location.reload())}),Lt(),()=>y?.current.world}ma();
