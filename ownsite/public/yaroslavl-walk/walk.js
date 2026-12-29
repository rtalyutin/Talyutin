var G={"ultra-surface.webp":{bytes:1647342,sha256:"75b1e76063816531a434e4c1ca20bfe6c094c740a67afafde760b88147201580"},"ultra-nrm.webp":{bytes:2269122,sha256:"2fff41568e3024b76e0ae1cafbf010a760ab042b128aa15315a697ba43fc730b"},"ultra-botany.webp":{bytes:338728,sha256:"cd4142e565f381a16e70e1817bb3207806a2b5e35f62703700c3646b44324f65"},"ultra-light.webp":{bytes:461830,sha256:"c6374fb127593b1e912d0ef074f2d2b8230649860dd5b6ad2b9f9803f0eedc23"},"ultra-sky.webp":{bytes:245658,sha256:"1a4a6394903b736ec2ba3fd20f53ae9eb5ee2e9ee0fb793395e88752f57cfc97"},"ultra-garden.bin.gz":{bytes:3643848,sha256:"1c0c0cad5bf4f12129064a5f7422a0c1edbba60db8f1930b99d6a26e5d1293b7"},"garden.mp3":{bytes:609009,sha256:"aa8e0a75e8ac276a70f0dbf9f9adfa49b4b219e0f7520978b59fe5ae2a38b3b6"}};var xn={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},gi=Object.keys(xn),ne=class extends Error{code;phase;meta;constructor(t,n,o={},r=xn[t]){super(r),this.code=t,this.phase=n,this.meta=o}};function Ge(e,t,n,o={}){return e instanceof ne?(e.meta={...o,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new ne("TIMEOUT",n,o):new ne(t,n,o)}function vn(e,t,n){let o=e.status,r={asset:t,status:o,expectedVersion:n.slice(0,16)};if(o!==200)throw new ne(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",r);if(!e.body)throw new ne("FETCH","fetch",r);if(e.headers.get("content-type")?.includes("text/html"))throw new ne("MIME","fetch",r);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new ne("GZIP_STREAM","unpack",r);return e.body}function wn(e){let t=n=>{throw new ne(n,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function En(e){let t=document.getElementById("launch-help"),n=t?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),r=performance.now(),a=!1,c=null,i=null,u=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let d=t.querySelector("button");d&&(d.hidden=!0);let s=t.querySelector("span");s&&(s.textContent="Долго загружается?")}function l(d,s){let f=s?.meta,m={route:e,build:n,phase:d,code:s?.code??null,asset:f?.asset??null,expectedVersion:f?.expectedVersion??null,status:f?.status??null,elapsedMs:Math.round(performance.now()-r),bytes:f?.bytes??null,year:c,restored:i,firstFrame:a};for(let b of o)b.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return l("script"),{begin(d){r=performance.now(),a=!1,c=d??null,i=null,t&&(t.hidden=!1),l("capabilities")},stage(d){l(d)},scene(d,s=!1){c=d,i=s,l("fetch")},ready(d){a&&c===d&&!u||(u=!1,a=!0,c=d,t&&(t.hidden=!0),l("ready"))},fail(d,s){u=!0,s!==void 0&&(c=s),l(d.phase,d);let f=d.meta.asset;return d.message+" ["+d.code+(f?" · "+f:"")+"]"}}}var Te=[1911,1962,2026],$e=Te[0];function We(e){return Te.some(t=>t===e)}function ht(e,t){return typeof e=="number"&&Object.hasOwn(t.calendar,e)}var Ft=["masonry","land","grove","meadow","water","sky"],te=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Mn=["cover","reflection","landlight","walls"],rt=e=>Mn.some(t=>t===e),ba=[...te.filter(e=>!rt(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],ga=["mesh.bin.gz","scene.json",...Mn.map(e=>`${e}.webp`)],ya=["placements.json.gz","survey.json"];function St(e,t){return e===$e?t:`${e}-${t}`}function Rr(e,t){return rt(t)?St(e,`${t}.webp`):`${t}.webp`}var An=[...ba,...Te.flatMap(e=>ga.map(t=>St(e,t)))],xa=[...An,...Te.flatMap(e=>ya.map(t=>St(e,t)))];function Lr(e,t){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&t==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var Sr="cal-leaves.bin.gz";function Fr(e){return[e.plan,e.ground,Sr,...e.maps,...e.layers]}function Tn(e){return e===null||ee(e)&&he(e.id)&&Ie(e.x)&&Ie(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function va(e,t){return ee(e)&&he(e.terrain,1010,t)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(n=>typeof n=="string"&&/^cal-paint-\d{4}\.webp$/.test(n))&&Ie(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(n=>typeof n=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(n))&&new Set(e.layers).size===e.layers.length&&he(e.objects,1,1e4)&&qe(e.selection)&&Tn(e.landmark)&&Tn(e.belfry)&&typeof e.chambers=="boolean"}function z(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function ee(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function he(e,t=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=n}function Ie(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function de(e,t){return Array.isArray(e)&&e.length===t&&e.every(Ie)}function qe(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function kn(e){return de(e,4)&&e[0]<e[2]&&e[1]<e[3]}function Rn(e,t="local"){let n=ee(e)&&Lr(e.world,e.catalogue);z(ee(e)&&e.format===3&&qe(e.baked)&&qe(e.chronology)&&qe(e.release)&&qe(e.world)&&qe(e.catalogue)&&de(e.years,n?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((u,l,d)=>Number.isInteger(u)&&(!l||u>d[l-1]))&&ee(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&ee(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&kn(e.zone.bounds)&&ee(e.editions)&&Object.keys(e.editions).length===Te.length&&ee(e.files),"манифест");let o=new Set(t==="web"?An:xa),r=e.sites;if(e.gardens!==void 0){z(!n&&ee(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[u,l,d,s]=e.zone.bounds;for(let[f,m]of Object.entries(e.gardens))z(/^green-[a-z0-9-]{1,48}$/.test(f)&&ee(m)&&typeof m.name=="string"&&m.name.trim()!==""&&m.name.length<=180&&he(m.start,1010,2026)&&he(m.end,m.start+1,2027)&&de(m.view,4)&&m.view[0]>=u&&m.view[0]<=d&&m.view[1]>=l&&m.view[1]<=s&&Math.abs(m.view[2])<=180&&Math.abs(m.view[3])<=60,"точка осмотра сада")}let a=new Set,c=new Set;if(n)z(r===void 0,"предыдущий каталог");else{z(ee(r)&&Object.keys(r).length===9,"памятники Стрелки");for(let[u,l]of Object.entries(r))z(/^[a-z0-9-]{1,60}$/.test(u)&&ee(l)&&he(l.id)&&!a.has(l.id)&&typeof l.name=="string"&&l.name.trim().length>0&&l.name.length<=240,"запись каталога"),a.add(l.id)}for(let u of e.years){let l=e.calendar[u];if(z(va(l,u),`календарь ${u}`),n)z(l.strelka===void 0,"предыдущий календарь");else{let d=l.strelka;z(Array.isArray(d)&&d.length<=a.size&&new Set(d).size===d.length&&d.every(s=>typeof s=="string"&&ee(r)&&Object.hasOwn(r,s)&&l.layers.includes(`cal-model-${s}.bin.gz`)),`маршрут ${u}`);for(let s of d)c.add(s)}for(let d of Fr(l))o.add(d)}z(c.size===a.size,"пропуски в маршруте");let i=new Set;for(let u of Te){let l=e.editions[u],d=e.calendar[u];z(ee(l)&&l.scene===St(u,"scene.json")&&l.geometry===St(u,"mesh.bin.gz")&&ee(d)&&l.terrain===d.terrain&&qe(l.light)&&!i.has(l.light),`эпоха ${u}`),i.add(l.light)}for(let u of o){let l=e.files[u];z(ee(l)&&qe(l.sha256)&&he(l.bytes,1,16777216),u)}return z(Object.keys(e.files).length===o.size,"набор файлов"),e}function Pr(e,t){return ee(e)&&Ie(e.x)&&Ie(e.z)&&Ie(e.pitch)&&e.pitch>0&&he(e.width,2,2048)&&he(e.depth,2,2048)&&e.x<=t[0]&&e.z<=t[1]&&e.x+(e.width-1)*e.pitch>t[2]&&e.z+(e.depth-1)*e.pitch>t[3]&&de(e.samples,e.width*e.depth)}function zr(e){if(!ee(e)||!he(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&de(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let o of e.opaque)if(!de(o,6)||o[4]>=o[5]||Math.hypot(o[0]-o[2],o[1]-o[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,n=e.points;for(let o=0;o<n.length;o++){let r=n[o],a=n[(o+1)%n.length];if(!de(r,2)||!de(a,2)||r[0]===a[0]&&r[1]===a[1])return!1;t+=r[0]*a[1]-a[0]*r[1]}return t>1e-5}function bt(e){if(!ee(e)||"soot"in e&&(!Ie(e.soot)||e.soot<0||e.soot>1)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!Ft.some(n=>e.pass===n)||!he(e.start,0)||!he(e.length)||e.start%3!==0||e.length%3!==0||!he(e.offset,0)||!he(e.count)||!de(e.box,6))return!1;let t=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||t[1]<=0)?!1:t[0]<=t[3]&&t[1]<=t[4]&&t[2]<=t[5]}function Xt(e,t=$e){z(ee(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===t&&(!("selection"in e)||qe(e.selection))&&(!("probe"in e)||de(e.probe,3))&&kn(e.bounds)&&he(e.byteLength,16,64*1024*1024),"версия и границы"),z(Pr(e.heights,e.bounds),"рельеф"),z(de(e.cover,5)&&e.cover[2]>0&&he(e.cover[3],2,4096)&&he(e.cover[4],2,4096)&&de(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&de(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),z(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(zr),"препятствия"),z(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(bt),"пакеты геометрии");let n=e.draws;return z(Ft.every(o=>n.some(r=>r.pass===o)),"слои квартала"),e}function gt(e,t){z(e.byteLength===t.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);z(n.getUint32(0,!1)===1498886193,"YW01");let o=n.getUint32(4,!0),r=n.getUint32(8,!0),a=n.getUint32(12,!0);z(o>0&&r>0&&r%3===0&&a>0&&16+o*24+r*4+a*32===e.byteLength,"раскладка буферов");let c=new Float32Array(e,16,o*3),i=new Int8Array(e,16+o*12,o*4),u=new Uint8Array(e,16+o*16,o*4),l=new Uint16Array(e,16+o*20,o*2),d=new Uint32Array(e,16+o*24,r),s=new Float32Array(e,16+o*24+r*4,a*8);for(let f=0;f<c.length;f++)z(Ie(c[f]),"координаты");for(let f=3;f<i.length;f+=4)z(i[f]>=0&&i[f]<=17,"материал");for(let f=0;f<d.length;f++)z(d[f]<o,"индексы");for(let f=0;f<s.length;f++)z(Ie(s[f])&&(f%8<4||s[f]>0),"экземпляры");for(let f of t.draws)z(f.start+f.length<=r&&f.offset+f.count<=a,"диапазоны");return{xyz:c,normals:i,paint:u,uv:l,indices:d,instances:s}}var me=Math.PI/180,yt=.115,xt=1500,vt=Math.tan(60*me/2);function Ln(e,t){let{x:n,y:o,z:r,yaw:a,pitch:c}=e,i=Math.cos(a),u=Math.sin(a),l=Math.cos(c),d=Math.sin(c),s=[u*l,d,-i*l],f=[i,0,u],m=[-u*d,l,i*d],b=new Float32Array(16);for(let h=0;h<3;h++)b[h*4]=f[h]/(vt*t),b[h*4+1]=m[h]/vt,b[h*4+2]=s[h]*(xt+yt)/(xt-yt),b[h*4+3]=s[h],f[h]*=vt*t,m[h]*=vt;return b[14]=-2*yt*xt/(xt-yt),{eye:[n,o,r],right:f,up:m,forward:s,clip:b}}function ot(e,t){let n=t.clip,o=t.eye;for(let r=0;r<3;r++)for(let a=-1;a<=1;a+=2){let c=n[3]+a*n[r],i=n[7]+a*n[4+r],u=n[11]+a*n[8+r];if((e[c>0?3:0]-o[0])*c+(e[i>0?4:1]-o[1])*i+(e[u>0?5:2]-o[2])*u+a*n[12+r]<-.05)return!1}return!0}function nt(e,t){let n=Math.max(e[0]-t[0],0,t[0]-e[3]),o=Math.max(e[2]-t[2],0,t[2]-e[5]);return n*n+o*o}function wa(e,t,[n,o,r,a,c,i]){let u=r-n,l=a-o,d=u*u+l*l,s=(t[2]-o)*u-(t[0]-n)*l;if(s*s<.4**2*d)return!1;for(let f=0;f<4;f++){let m=e[f&1?3:0],b=e[f&2?5:2],h=(b-o)*u-(m-n)*l;if(s*h>=0)return!1;let g=s/(s-h),y=(t[0]+g*(m-t[0])-n)*u+(t[2]+g*(b-t[2])-o)*l;if(y<=0||y>=d||t[1]+g*(e[1]-t[1])<=c||t[1]+g*(e[4]-t[1])>=i)return!1}return!0}var at={width:768,height:432};function Sn(e,t,n=[]){let o={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let r of e){let[a,c,i,u,l,d]=r.box;r.pass==="masonry"&&c<0&&l>0&&ot([a,-l,i,u,0,d],t)&&o.mirror.push(r),!(r.pass==="meadow"&&nt(r.box,t.eye)>54**2)&&(r.pass==="sky"||ot(r.box,t)&&!n.some(s=>wa(r.box,t.eye,s)))&&o[r.pass].push(r)}o.water.length||(o.mirror.length=0);for(let r of Object.values(o))r.sort((a,c)=>nt(a.box,t.eye)-nt(c.box,t.eye));return o}var Fn=Array.from({length:12},(e,t)=>{let n=.32/Math.cos(Math.PI/12);return[n*Math.cos(t*Math.PI/6),n*Math.sin(t*Math.PI/6)]}),Ea=.0075;function Me(e,t,n){let o=(t-e.x)/e.pitch,r=(n-e.z)/e.pitch,a=Math.floor(o),c=Math.floor(r);if(!Number.isFinite(o)||!Number.isFinite(r)||a<0||c<0||a+1>=e.width||c+1>=e.depth)return null;let i=o-a,u=r-c,l=c*e.width+a,d=e.samples,s=(1-Math.max(i,u))*d[l]+Math.min(i,u)*d[l+e.width+1]+Math.abs(i-u)*d[l+(i>u?1:e.width)];return Number.isFinite(s)?s:null}function Ta(e,t,n){let o=!1,r=Number.POSITIVE_INFINITY,a=0,c=0,i=e.at(-1);for(let u of e){let l=u[0]-i[0],d=u[1]-i[1];i[1]>n!=u[1]>n&&t<i[0]+l*(n-i[1])/d&&(o=!o);let s=Math.max(0,Math.min(1,((t-i[0])*l+(n-i[1])*d)/(l*l+d*d))),f=t-(i[0]+s*l),m=n-(i[1]+s*d),b=f*f+m*m;b<r&&(r=b,a=f,c=m),i=u}return{inside:o,distance:Math.sqrt(r),dx:a,dz:c,needed:.32}}function _r(e,t,n){if("points"in e)return Ta(e.points,t,n);let[o,r,a]=e.circle,c=t-o,i=n-r,u=Math.hypot(c,i);return{inside:u<a,distance:u,dx:c,dz:i,needed:.32+a}}function Ma(e){if("circle"in e){let[o,r,a]=e.circle;return[o-a,r-a,o+a,r+a]}let t=e.points.map(o=>o[0]),n=e.points.map(o=>o[1]);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}function Pn(e,t){return`${e},${t}`}function Yt(e,t,n){return Math.max(t,Math.min(e,n))}var it=class{grid;area;#e=new Map;constructor(t,n,o){this.grid=t,this.area=n;for(let r of o){let[a,c,i,u]=Ma(r);for(let l=Math.floor((a-.32)/8);l<=Math.floor((i+.32)/8);l++)for(let d=Math.floor((c-.32)/8);d<=Math.floor((u+.32)/8);d++){let s=Pn(l,d),f=this.#e.get(s)??[];f.push(r),this.#e.set(s,f)}}}#t(t,n){return this.#e.get(Pn(Math.floor(t/8),Math.floor(n/8)))??[]}distanceToEdge(t,n){let[o,r,a,c]=this.area;return Math.min(t-o,n-r,a-t,c-n)-.32}support(t,n){if(this.distanceToEdge(t,n)<-1e-8)return"edge";let o=Me(this.grid,t,n);if(o===null)return"unknown";if(o<=.045)return"water";for(let[r,a]of Fn){let c=Me(this.grid,t+r,n+a);if(c===null)return"unknown";if(c<=.045)return"water";if(Math.abs(c-o)>.347)return"slope"}return{x:t,z:n,level:o}}#r(t,n){let o=this.support(t,n);if(typeof o=="string")return o;for(let r of this.#t(t,n)){let a=_r(r,t,n);if(a.inside||a.distance<a.needed-1e-7)return"wall"}return o}safe(t,n){let o=this.#r(t,n);return typeof o=="string"?null:o}#n(){let{samples:t,width:n,pitch:o}=this.grid,r=0,a=0,c=-1/0;for(let i=0;i<t.length;i++){let u=t[i];if(!Number.isFinite(u))return null;c=Math.max(c,u),i%n>0&&(r=Math.max(r,Math.abs(u-t[i-1]))),i>=n&&(a=Math.max(a,Math.abs(u-t[i-n])))}return c>.045?Math.hypot(r,a)/o:null}#o(t,n,o,r){for(let i of this.#t(t,n)){let u=_r(i,t,n);if((u.inside&&"points"in i?-u.distance:u.distance)+o<u.needed-1e-7)return!0}let a=o*r,c=Me(this.grid,t,n);if(c===null)return!1;if(c+a<=.045)return!0;for(let[i,u]of Fn){let l=Me(this.grid,t+i,n+u);if(l!==null&&(l+a<=.045||Math.abs(l-c)>.347+2*a))return!0}return!1}landing(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return{kind:"blocked"};let o=this.#r(t,n);if(typeof o!="string")return{kind:"kept",foot:o};let r=this.#n(),[a,c,i,u]=this.area;if(r===null||i-a<2*.32||u-c<2*.32)return{kind:"blocked"};let l=null,d=1/0,s=(m,b)=>{let h=(m-t)**2+(b-n)**2;if(h>d+1e-10)return!1;let g=this.safe(m,b);return g?((!l||h<d-1e-10||Math.abs(h-d)<=1e-10&&(m<l.x||m===l.x&&b<l.z))&&(l=g,d=h),!0):!1},f=(m,b,h,g)=>{let y=Yt(t,m,h),p=Yt(n,b,g);if((y-t)**2+(p-n)**2>d+1e-10||s(y,p))return;let x=(m+h)*.5,w=(b+g)*.5,T=Math.hypot(h-m,g-b);if(!this.#o(x,w,T*.5,r)){if(s(x,w),T<=Ea){s(m,b),s(h,b),s(m,g),s(h,g),s(x,p),s(y,w);return}h-m>=g-b?(t<=x&&f(m,b,x,g),f(x,b,h,g),t>x&&f(m,b,x,g)):(n<=w&&f(m,b,h,w),f(m,w,h,g),n>w&&f(m,b,h,w))}};return f(a+.32,c+.32,i-.32,u-.32),l?{kind:"moved",foot:l,reason:o}:{kind:"blocked"}}#a(t,n,o){let[r,a,c,i]=this.area,u=Yt(t.x+n,r+.32,c-.32),l=Yt(t.z+o,a+.32,i-.32),d=u!==t.x+n||l!==t.z+o?"edge":null,s;for(let m=0;m<4;m++){let b=!1;for(let h of this.#t(u,l)){let g=_r(h,u,l);if(g.distance>=g.needed&&!g.inside)continue;if(s=h.id,d="wall",g.inside||g.distance<1e-9)return{...t,limit:d,object:s};let y=(g.needed-g.distance+1e-6)/g.distance;u+=g.dx*y,l+=g.dz*y,b=!0;break}if(!b)break}let f=this.#r(u,l);return typeof f=="string"?{x:t.x,z:t.z,level:t.level,limit:d??f,object:s}:Math.abs(f.level-t.level)>.0625*1.04||Math.hypot(u-t.x,l-t.z)>Math.hypot(n,o)+1e-4?{x:t.x,z:t.z,level:t.level,limit:"slope"}:{...f,limit:d,object:s}}move(t,n,o){let r=Math.hypot(n,o);if(!Number.isFinite(r)||r>2)throw new RangeError("Недопустимый шаг");let a=Math.max(1,Math.ceil(r/.0625)),c={x:t.x,z:t.z,level:t.level,limit:null};for(let i=0;i<a;i++)c=this.#a(c,n/a,o/a);return c}};var jt={x:775,z:379,yaw:-52*me,pitch:8.5*me};function Kt(e){let t=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...jt,yaw:jt.yaw+t*18*me,pitch:jt.pitch-t*4*me}}var Zt=2.16,ka=5,Dr=.24,_t=.0021,Pt=83*me;function $t(e,t,n,o,r){return Number(e.has(t)||o!==void 0&&e.has(o))-Number(e.has(n)||r!==void 0&&e.has(r))}function _n(e){return{straight:$t(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:$t(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:$t(e,"KeyL","KeyJ"),tilt:$t(e,"KeyI","KeyK")}}function zn(e){return Math.max(-Pt,Math.min(Pt,e))}var zt=class{year;ground;#e;#t;#r;#n=null;#o;constructor(t,n=jt){this.ground=new it(t.heights,t.bounds,t.barriers);let o=this.ground.safe(n.x,n.z);if(!o||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=t.year,this.#e=o,this.#t=n.yaw,this.#r=zn(n.pitch)}get pose(){let{x:t,z:n,level:o}=this.#e;return{x:t,z:n,y:o+1.7,yaw:this.#t,pitch:this.#r}}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:t,z:n}=this.#e;return this.ground.distanceToEdge(t,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return;let o=this.#t+t;this.#t=Math.atan2(Math.sin(o),Math.cos(o)),this.#r=zn(this.#r+n)}step(t,n,o="walk"){if(!Number.isFinite(n)||n<=0)return;let{side:r,straight:a,turn:c,tilt:i}=t,u=Math.min(n,Dr);if((c||i)&&this.look(c*u*1.52,i*u*1.28),!r&&!a)return;let l=u*(o==="run"?ka:Zt)/Math.max(1,Math.hypot(r,a)),d=Math.sin(this.#t),s=Math.cos(this.#t),f=this.ground.move(this.#e,(d*a+s*r)*l,(-s*a+d*r)*l);this.#e=f,this.#n=f.limit,this.#o=f.object}};function Dn(e,t){let o=new it(e.heights,e.bounds,e.barriers).landing(t.x,t.z);if(o.kind==="blocked")return o;let{x:r,z:a}=o.foot,c=new zt(e,{x:r,z:a,yaw:t.yaw,pitch:t.pitch});return{...o,world:c}}var In="yaroslavl-walk:strelka";function Bn(e,t){return`terrain/${e.calendar[t].terrain}`}function Un(e,t){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,o=Lr(n.world,n.catalogue)&&!!t.sites,r=!!t.gardens&&n.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&n.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",[a,c,i,u]=o?[628,205,944,382]:t.zone.bounds,l=(d,s,f)=>typeof d=="number"&&Number.isFinite(d)&&d>=s&&d<=f;return Object.keys(n).length===13&&n.version===1&&(o||r||n.world===t.world&&n.catalogue===t.catalogue)&&n.zone===t.zone.name&&n.coordinates===1&&n.axes===t.zone.axes&&ht(n.year,t)&&(!o||![1902,1919,2014].includes(n.year))&&n.support===Bn(t,n.year)&&l(n.x,a,i)&&l(n.z,c,u)&&l(n.level,-100,1e3)&&l(n.yaw,-Math.PI,Math.PI)&&l(n.pitch,-Pt,Pt)}function Ra(e,t){let{x:n,z:o,yaw:r,pitch:a}=e.pose,c=e.ground.safe(n,o);if(!c)throw new Error("Позиция не подтверждена.");let i={version:1,world:t.world,catalogue:t.catalogue,zone:t.zone.name,coordinates:1,axes:t.zone.axes,year:e.year,x:n,z:o,support:Bn(t,e.year),level:c.level,yaw:r,pitch:a};if(!Un(i,t))throw new Error("Недопустимая позиция.");return i}function Ir(e,t){if(t.year!==e.year)return!1;let n=t.ground.safe(e.x,e.z);return n!==null&&Math.abs(n.level-e.level)<1e-5}var Jt=class{#e;#t;#r;#n=!1;constructor(t,n=()=>window.localStorage){this.#e=n,this.#t=t}read(){if(this.#n)return{kind:"unavailable"};let t;try{t=this.#e().getItem(In)}catch{return this.#n=!0,{kind:"unavailable"}}if(t===null)return{kind:"empty"};if(!t||t.length>2048)return{kind:"invalid"};try{let n=JSON.parse(t);return Un(n,this.#t)?(this.#r=t,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(t){if(this.#n)return!1;let n=JSON.stringify(Ra(t,this.#t));if(n===this.#r)return!0;try{return this.#e().setItem(In,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};function La(e,t,n){let o=Math.hypot(e,t),r=Math.min(o,n),a=Math.max(0,(r/n-.13)/(1-.13)),c=o>0?1/o:0;return{x:r*e*c,y:r*t*c,side:a*e*c,straight:-a*t*c}}var Br={x:0,y:0,side:0,straight:0},Ur=class{#e;#t;#r=1;#n=Br;get ids(){return[this.#t,this.#e].flatMap(t=>t?[t.id]:[])}get steering(){return this.#n}get stick(){return this.#e}begin(t,n,o){if(this.ids.includes(t.id))return!1;if(t.x<n*.5){if(this.#e||o.radius<=0)return!1;let r=Math.hypot(t.x-o.x,t.y-o.y)<=o.radius*1.64;this.#e=r?{id:t.id,x:o.x,y:o.y}:t,this.#r=o.radius,this.move(t)}else{if(this.#t)return!1;this.#t=t}return!0}move(t){if(this.#e?.id===t.id&&(this.#n=La(t.x-this.#e.x,t.y-this.#e.y,this.#r)),this.#t?.id!==t.id)return;let n=t.x-this.#t.x,o=t.y-this.#t.y;if(!(Math.hypot(n,o)<.45))return this.#t=t,{dx:n,dy:o}}end(t){this.#e?.id===t&&(this.#n=Br,this.#e=void 0),this.#t?.id===t&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#n=Br}};function Cn(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function Nn(e,t,n){let o=new Ur,r=t.querySelector(".thumb");if(!r)throw new Error("Не найден джойстик.");let a=()=>{let{x:d,y:s}=o.steering;r.style.transform=`translate(${d}px, ${s}px)`,t.toggleAttribute("data-held",!!o.stick),o.stick||t.style.removeProperty("transform")};function c(d){document.body.dataset.touch="true";let s=t.getBoundingClientRect(),f=s.x+s.width/2,m=s.y+s.height/2;if(o.begin(Cn(d),e.clientWidth,{x:f,y:m,radius:s.width*.31})){if(o.stick?.id===d.pointerId){let b=o.stick;t.style.transform=`translate(${b.x-f}px,${b.y-m}px)`,a()}e.setPointerCapture(d.pointerId)}}function i(d){let s=o.move(Cn(d));if(s){let f=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));n(s.dx*f,-s.dy*f*.82)}else o.stick?.id===d.pointerId&&a()}function u(d){let s=o.stick?.id===d.pointerId;o.end(d.pointerId),s&&a()}function l(){let d=o.ids;o.clear(),a();for(let s of d)e.hasPointerCapture(s)&&e.releasePointerCapture(s)}return{begin:c,move:i,end:u,clear:l,axes:()=>o.steering}}var Sa=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function Vn(e,t,n,o){let r=new Set,a=new Set,c=!1,i=()=>c||a.size>0;function u(){n.setAttribute("aria-pressed",String(i()))}n.addEventListener("click",()=>{o.active()&&(c=!c,u())});let l=null,d=!1,s=!1,f=null,m=Nn(e,t,(p,x)=>{let w=o.active();w&&(w.look(p,x),d=!0,o.hint(""))}),b=()=>{r.clear(),a.clear(),u(),m.clear(),l&&e.hasPointerCapture(l.id)&&e.releasePointerCapture(l.id),l=null,f=null,d=!1,s=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",p=>{if(!(!o.active()||p.metaKey||p.ctrlKey||p.altKey)){if(p.code==="Escape"||p.code==="KeyP"){p.preventDefault(),o.pause();return}if(p.code==="KeyM"&&!p.repeat){p.preventDefault(),o.map();return}if(p.code==="ShiftLeft"||p.code==="ShiftRight"){if(p.repeat)return;a.add(p.code),u()}else Sa.has(p.code)&&(p.preventDefault(),p.repeat||r.add(p.code))}}),document.addEventListener("keyup",p=>{r.delete(p.code),a.delete(p.code)&&u()}),window.addEventListener("blur",o.pause),screen.orientation?.addEventListener("change",b),matchMedia("(orientation: portrait)").addEventListener("change",b),window.addEventListener("pagehide",o.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&o.pause()}),e.addEventListener("touchstart",p=>{p.cancelable&&o.active()&&p.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",p=>{if(!(!o.active()||p.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),p.pointerType==="touch"){m.begin(p),o.hint("");return}e.setPointerCapture(p.pointerId),l={id:p.pointerId,x:p.clientX,y:p.clientY,moved:!1}}});let h=()=>{o.active()&&o.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",p=>{if(p.pointerType==="touch"){m.end(p);return}if(!l||l.id!==p.pointerId)return;let x=!l.moved;if(l=null,!o.active()||!x||p.pointerType!=="mouse")return;if(!e.requestPointerLock){h();return}let w={x:p.clientX,y:p.clientY};f=w;let T=()=>{f===w&&(f=null,h())};try{e.requestPointerLock()?.catch(T)}catch{T()}});function g(p){p.pointerType==="touch"?m.end(p):l?.id===p.pointerId&&(l=null)}e.addEventListener("pointercancel",g),e.addEventListener("lostpointercapture",g),document.addEventListener("pointerlockerror",()=>{f&&(f=null,h())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!o.active()||!f){document.exitPointerLock();return}s=!0,l=null,o.hint("")}else s&&(s=!1,o.pause())}),document.addEventListener("mousemove",p=>{let x=o.active();if(x&&document.pointerLockElement===e&&s){if(!p.movementX&&!p.movementY)return;if(f){let{x:w,y:T}=f;if(f=null,p.movementX===-w&&p.movementY===-T)return}x.look(p.movementX*_t,-p.movementY*_t),d=!0}}),e.addEventListener("pointermove",p=>{let x=o.active();if(p.pointerType==="touch"){x&&m.move(p);return}if(!x||!l||l.id!==p.pointerId||document.pointerLockElement===e)return;let w=p.clientX-l.x,T=p.clientY-l.y;!l.moved&&Math.hypot(w,T)<3||(x.look(w*_t,-T*_t),l={id:p.pointerId,x:p.clientX,y:p.clientY,moved:!0},d=!0,o.hint(""))});function y(p,x){let w=_n(r),{side:T,straight:D}=m.axes();w.side+=T,w.straight+=D;let F=(w.side||w.straight)&&i()?"run":"walk";p.step(w,x,F);let M=d||r.size>0||T!==0||D!==0;return d=!1,{moving:M,gait:F}}return{advance:y,clear:b}}var Ae={from:1911,to:1912},wt=e=>Ae.from<=e&&e<Ae.to;var Fa={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},On={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},Dt={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},Pa={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},Gn={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},za={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},je={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},_a={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function ce(e,t,n,o,r=0){return{id:e,cover:t,...Ae,...n,priority:_a[t],points:o,width:r}}var It=ce("sobornaya","square",Fa,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),Nr=[It,ce("west-yard","court",On,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),ce("school-yard","court",On,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),ce("volga","bank",Gn,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),ce("kotorosl","bank",Gn,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),ce("orchard","turf",Dt,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),ce("north-verge","turf",Dt,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),ce("west-verge","turf",Dt,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),ce("carriage-verge","worn",Pa,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),ce("belfry-verge","turf",Dt,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),ce("lime-verge","turf",Dt,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),ce("through","foot",je,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),ce("cathedral","foot",je,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[705.3,-275.7]],3.25),ce("carriage","cart",za,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],4.95),ce("crossing","sand",je,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),ce("close","foot",je,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),ce("school","sand",je,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),ce("south","foot",je,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),ce("bypass","foot",je,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),ce("riverside","foot",je,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],Cr={confidence:"B",sources:["sobor67","sobor68","yw165"],note:"На видах с площади различимы провисающие цепи. Количество столбиков, шаг и разрыв прохода условны."},qn={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},Vr=[{id:"chain-road",...Ae,...Cr,a:[641,-262.86],b:[676.5,-281.66],spans:10,linked:!0},{id:"chain-north",...Ae,...Cr,a:[663,-244],b:[678.3,-260.2],spans:6,linked:!0},{id:"chain-south",...Ae,...Cr,a:[685.2,-269.6],b:[694.4,-286.5],spans:5,linked:!0},{id:"portico-south",...Ae,...qn,a:[732.98,-322.05],b:[740.45,-310.15],spans:6,linked:!1},{id:"portico-north",...Ae,...qn,a:[743.05,-306.03],b:[749.48,-295.8],spans:5,linked:!1}],Or={id:"pendant",...Ae,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},Qt={id:"west-door",...Ae,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},Wn=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],Vi=[...new Set([...Nr,...Vr,Or,Qt].flatMap(e=>e.sources))];var K={matte:0,iron:1,glass:2,blade:3,wood:4},Hr=10,Gr=([e,t,n],[o,r,a])=>[e-o,t-r,n-a],qr=([e,t,n],[o,r,a])=>[t*a-n*r,n*o-e*a,e*r-t*o],Wr=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function le(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var ge=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,n,o,r,a=K.matte,c=r){let i=Wr(qr(Gr(n,t),Gr(o,t)));this.vertices.push(...t,...i,...r,a,...n,...i,...r,a,...o,...i,...c,a)}quad(t,n,o,r,a,c){this.triangle(t,n,o,a,c),this.triangle(t,o,r,a,c)}box(t,n,o,r){let a=c=>[t[0]+((c&1)-.5)*n[0],t[1]+((c>>1&1)-.5)*n[1],t[2]+((c>>2&1)-.5)*n[2]];for(let[c,i,u,l]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(a(c),a(i),a(u),a(l),o,r)}tube(t,n,o,r,a,c=K.matte,i=8){let u=Wr(Gr(n,t)),l=Wr(qr(Math.abs(u[2])>.94?[0,1,0]:[0,0,1],u)),d=qr(u,l),s=(f,m,b)=>{let h=(b+.5)*2*Math.PI/i,g=m*Math.cos(h),y=m*Math.sin(h);return[f[0]+g*l[0]+y*d[0],f[1]+g*l[1]+y*d[1],f[2]+g*l[2]+y*d[2]]};for(let f=0;f<i;f++){let m=s(t,o,f),b=s(t,o,f+1),h=s(n,r,f+1),g=s(n,r,f);o>0&&this.triangle(m,b,h,a,c),r>0&&this.triangle(m,h,g,a,c)}}turn(t,n,o,r=10){for(let a=1;a<o.length;a++){let[c,i]=o[a-1],[u,l,d,s]=o[a];this.tube([t,n,c],[t,n,u],i,l,d,s,r)}}};var oe=[.135,.151,.143],ie=[.269,.246,.193],Se=[.727,.687,.589],Hn=[.804,.772,.673],st=[.232,.155,.106],{wood:Et,glass:er}=K,q=K.iron,tr=.815,Tt={reach:.92,level:5.15,angle:1.139};function Xr(e){let t=new ge;if(!e)return t.turn(0,0,[[-.14,.161,Se],[.9,.13,Se],[.965,0,oe]],6),t;t.turn(0,0,[[-.14,.175,Se],[.085,.175,le(Se,.6)],[.124,.16,Se],[.16,.158,le(Se,.86)],[.187,.142,Hn],[.763,.137,Se],[.773,.14,ie,q],[.86,.14,oe,q],[.87,.137,ie,q],[.92,.137,Hn],[.938,.149,oe,q],[.971,.149,ie,q],[1.016,.057,oe,q],[1.029,0,ie,q]],8);for(let n of[-1,1])t.tube([n*.11,0,tr],[n*.175,0,tr],.029,.025,oe,q,6);return t}function Xn(){let e=new ge,t=(n,o)=>{let r=n*Math.PI/6,a=o*Math.PI/2+.785,c=.0096*Math.cos(a);return[(.064+c)*Math.cos(r),.0096*Math.sin(a),(.03+c)*Math.sin(r)]};for(let n=0;n<12;n++)for(let o=0;o<4;o++)e.quad(t(n,o),t(n,o+1),t(n+1,o+1),t(n+1,o),oe,q);return e}function Yn(){let e=new ge;return e.tube([-.51,0,0],[.51,0,0],.017,.017,oe,q,5),e}function $n(){let e=new ge;e.turn(0,0,[[-.18,.18,oe],[.14,.18,oe],[.21,.12,ie],[.65,.105,oe],[.71,.077,ie],[2.95,.048,oe],[3.22,.164,oe]]),e.turn(0,0,[[3.19,.25,oe],[3.25,.25,ie],[3.68,.301,[.695,.72,.69],er],[3.692,.347,oe],[3.742,.34,ie],[3.938,.076,oe],[4.032,0,ie]],4);for(let t of[-1,1])for(let n of[-1,1])e.tube([.175*t,.175*n,3.239],[.217*t,.217*n,3.68],.022,.025,oe,q,4);return e}function Yr(e){let t=new ge;t.turn(0,0,[[-.19,.166,st],[.13,.16,oe,q],[.23,.116,ie,q],[5.7,.079,st,Et],[5.82,.095,oe,q],[5.85,0,ie,q]],e?10:6);let n=Tt.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[n,0,5.89],[n,0,5.49]],r=(c,i)=>{for(let u=1;u<c.length;u++)t.tube(c[u-1],c[u],i,i,oe,q,6)};if(r(o,.029),e){r([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),r([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let c of[.48,.63,2.1,5.13,5.64])t.tube([0,0,c],[0,0,c+.073],.135-c*.007,.135-c*.007,oe,q,10)}let a=[.71,.737,.69];return t.turn(n,0,[[4.91,0,oe],[4.964,.088,ie,q],[5.044,.182,a,er],[5.171,.206,a,er],[5.271,.157,a,er],[5.288,.237,oe,q],[5.326,.24,ie,q],[5.379,.115,oe,q],[5.485,.09,oe,q],[5.516,0,ie,q]],e?12:6),t}function Da(e,t){let a=[.74,.695,.566],c=[.225,.231,.229],i=(u,l)=>{let d=u/8,s=Math.max(0,1-d*d*13);return[l,1.527*d,4.12+.032+.39*(1-d*d)+.19*s-.08*(-1.128-l)]};e.box([-1.128,0,4.12],[.103,3.292,.102],a,q);for(let u=-8;u<8;u++){let l=i(u,-1.128),d=i(u+1,-1.128);e.quad(l,i(u,0),i(u+1,0),d,c,q),e.tube(l,d,.043,.043,a,q,6),t&&u%3===0&&e.tube(l,i(u,0),.015,.015,ie,q,4)}for(let u of[-1,1]){let l=u*1.29;if(e.box([-.55,l,4.12],[1.1,.106,.094],ie,q),e.box([-1.034,l,.633],[.214,.214,.59],Se),e.tube([-1.034,l,.9],[-1.034,l,4.12],.07,.054,a,q,8),e.tube([-1.034,l,3.54],[-1.034,.66*l,4.12],.028,.028,a,q,6),e.tube([-1.034,l,3.54],[-.63,l,4.12],.028,.028,ie,q,6),!!t){for(let d of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,l,[[d-.058,.059,ie],[d,.112,ie,q],[d+.038,.106,a,q],[d+.075,.052,ie,q]],8);for(let[d,s,f]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=b=>{let h=b*Math.PI/6,g=f*(1.385-.069*b);return[-1.128,u*(d+g*Math.sin(h)),s-g*Math.cos(h)]};for(let b=0;b<15;b++)e.tube(m(b),m(b+1),.019,.019,a,q,4)}e.tube([-1.128,0,4.12],[-1.128,u*.398,4.47],.025,.025,a,q,5),e.tube([-1.128,u*.42,4.14],[-1.128,u*1.1,4.332],.02,.02,a,q,5)}}if(t){for(let u=-10;u<=10;u++)e.tube([-1.128,u*.115,4.084],[-1.128,u*.115,3.971],.043,.01,a,q,4);e.turn(-1.128,0,[[4.68,.061,ie],[4.776,.077,a,q],[4.887,0,a,q]],8)}}function $r(e){let t=new ge;for(let n=0;n<3;n++){let o=1.38-.18*n,r=3.37-.19*n,a=.137*n;t.box([-.5*o,0,a+.03],[o+.2,r,.166],le(Se,.81+n*.061)),t.box([-.5*o-.046,0,a+.116],[o+.15,r+.04,.034],Se)}t.box([-.194,0,1.786],[.298,2.2,2.82],le(st,.57),Et),t.box([-.275,0,3.251],[.316,2.378,.201],le(Se,.77));for(let n of[-1,1]){let o=n*1.134;t.box([-.237,o,1.785],[.346,.224,2.81],le(Se,.9));let r=n*.508;if(t.box([-.371,r,1.765],[.055,.979,2.705],le(st,1.31),Et),!e)continue;for(let[c,i]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,r,c],[.031,.779,i],le(st,.79),Et),t.box([-.421,r,c],[.031,.715,i-.061],le(st,1.6),Et),t.box([-.441,r,c],[.031,.602,i-.141],le(st,1.23),Et);let a=[.689,.512,.266];for(let c of[1.374,1.588])t.tube([-.403,n*.092,c],[-.518,n*.092,c],.038,.033,a,q);t.tube([-.518,n*.092,1.35],[-.518,n*.092,1.613],.026,.026,a,q)}return Da(t,e),t}var rr={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};function Ke(e,t,n=[1,1,1],o=1,r=0){return{point:e,yaw:t,size:n,tint:o,pitch:r}}function Ba(e,t,n){let o=t[0]-e[0],r=t[1]-e[1],a=Math.hypot(o,r),c=Math.min(.48,.122*a),i=l=>[e[0]+l*o,e[1]+l*r,e[2]+tr+(t[2]-e[2])*l-4*c*l*(1-l)];function u(l,d){let s=[];for(let f=0;f<l;f++){let m=(f+.5)/l,b=(t[2]-e[2]+4*c*(2*m-1))/l,h=Math.atan2(b,a/l),g=Math.hypot(a/l,b),y=d?g/.102:g;s.push(Ke(i(m),n,[y,1,1],d&&f%2?-1:1,h))}return s}return{centre:i(.5),links:u(Math.round(a/.102),!0),line:u(10,!1)}}function nr(e,[t,n]){let o=e(t,n);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[t,n,o]}function jn(e,t=!1){let n=[],o=[],r=[],a=[];for(let{a:w,b:T,spans:D,linked:F}of Vr){let M=Math.atan2(T[1]-w[1],T[0]-w[0]),U;for(let k=0;k<=D;k++){let E=w[0]+(T[0]-w[0])*k/D,L=w[1]+(T[1]-w[1])*k/D,C=nr(e,[E,L]),V=F?1:.73;r.push(Ke(C,M,[V,V,V],.91+.12*(k*7%11)/10)),F&&U&&a.push(Ba(U,C,M)),U=C,o.push([E,L,.17*V]),F||n.push({host:"school",edge:[E,L,E,L,.16*V]})}F&&n.push({host:"cathedral",edge:[...w,...T,.16]})}let c=Ke(nr(e,Or.at),Tt.angle),[i,u,l]=c.point;n.push({host:"tower",edge:[i,u,i,u,.16]}),o.push([i,u,.18]);let d={type:"pendant",x:i+Tt.reach*Math.cos(c.yaw),y:u+Tt.reach*Math.sin(c.yaw),z:l+Tt.level},s=Ke(nr(e,Qt.at),Qt.angle),f=Math.cos(s.yaw),m=Math.sin(s.yaw),b=(w,T)=>[s.point[0]-T*f-w*m,s.point[1]-T*m+w*f],h=[b(-1.72,0),b(-1.72,1.48),b(1.72,1.48),b(1.72,0)],g=1.48/2;n.push({host:"cathedral",edge:[...b(-1.72+g,g),...b(1.72-g,g),g]});let[y,p]=rr.lamp,x=t?Ke(nr(e,[y,p]),.33):void 0;return x&&(o.push([y,p,.18]),n.push({host:"school",edge:[y,p,y,p,.15]})),{posts:r,spans:a,pole:c,portal:s,steps:h,emitter:d,feet:o,barriers:n,lamp:x}}var Ct=[620,-370,176,160],[Bt,ct,Kn,jr]=Ct,pe=2.5,Ua=Math.SQRT1_2/pe,xe=Kn*pe,lt=jr*pe,Ze=xe*lt,Kr=e=>Math.min(1,Math.max(0,e)),Mt=e=>{let t=Kr(e);return t*t*(3-2*t)},or=e=>Math.round(255*Kr(e));function Nt(e,t){let n=Math.floor((e-Bt)*pe),o=Math.floor((t-ct)*pe);return n<0||o<0||n>=xe||o>=lt?-1:n+o*xe}function Ut(e,t,n,o=!1){let r=1/0,a=!1,c=e[o?e.length-1:0],i=c[0],u=c[1];for(let l=o?0:1;l<e.length;l++){let d=e[l][0],s=e[l][1],f=d-i,m=s-u,b=Kr(((t-i)*f+(n-u)*m)/(f*f+m*m||1)),h=t-i-f*b,g=n-u-m*b;r=Math.min(r,h*h+g*g),o&&u>n!=s>n&&t<i+(n-u)*f/m&&(a=!a),i=d,u=s}return Math.sqrt(r)*(o&&!a?-1:1)}function ar(e,t,n){let o=Kn,r=0,a=jr,c=0;for(let[s,f]of e)o=Math.min(o,s-Bt-t),r=Math.max(r,s-Bt+t),a=Math.min(a,f-ct-t),c=Math.max(c,f-ct+t);let i=Math.max(0,Math.floor(o*pe)),u=Math.min(xe,Math.ceil(r*pe)),l=Math.max(0,Math.floor(a*pe)),d=Math.min(lt,Math.ceil(c*pe));for(let s=l;s<d;s++)for(let f=i;f<u;f++)n(f+s*xe,Bt+(f+.5)/pe,ct+(s+.5)/pe)}function Ca(e){let t=new Float32Array(Ze).fill(10),n=[];for(let o of e){if(o.length<3)continue;let r=jr,a=0;for(let[,c]of o)r=Math.min(r,c-ct),a=Math.max(a,c-ct);for(let c=Math.max(0,Math.floor(r*pe));c<Math.min(lt,Math.ceil(a*pe));c++){n.length=0;let i=ct+(c+.5)/pe,[u,l]=o[o.length-1];for(let[d,s]of o)l>i!=s>i&&n.push((u+(d-u)*(i-l)/(s-l)-Bt)*pe),u=d,l=s;n.sort((d,s)=>d-s);for(let d=1;d<n.length;d+=2){let s=Math.max(0,Math.floor(n[d-1])),f=Math.min(xe,Math.ceil(n[d]));f>s&&t.fill(0,c*xe+s,c*xe+f)}}}for(let o of[1,-1]){let r=o*xe;for(let a=1;a<lt;a++){let c=o===1?a*xe:Ze-1-a*xe;for(let i=0;i<xe;i++){let u=c+i*o,l=Math.min(t[u],t[u-r]+1/pe);i>0&&(l=Math.min(l,t[u-o]+1/pe,t[u-r-o]+Math.SQRT2/pe)),i+1<xe&&(l=Math.min(l,t[u-r+o]+Math.SQRT2/pe)),t[u]=l}}}return t}var Je=1,Na=2;function Zn(e,t){let n=new Uint8Array(Ze*4),o=new Uint8Array(Ze),r=new Uint8Array(Ze),a=new Float32Array(Ze),c=Ca(e.walls);ar(It.points,0,(s,f,m)=>{let b=Ut(It.points,f,m,!0);if(b<=0||(e.level(f,m)??0)<.35)return;let h=4*s;a[s]=.46*Math.sin(f*1.03-m*.69)+.32*Math.sin(m*1.7+f*.72)+.22*Math.cos(f*3.1+m*2.7),n[h+1]=or(.28+.047*a[s]),n[h+2]=255,n[h+3]=Math.round(128*Mt(b/8))});function i(s,f,m){n[s]=Math.round(n[s]+(f-n[s])*m)}function u(s){let{points:f,cover:m}=s;ar(f,0,(b,h,g)=>{let y=b*4;if(!n[y+3])return;let p=Ut(f,h,g,!0),x=Mt((p+1.23*a[b])/(m==="bank"?6:3));m==="court"?i(y+1,110,x):i(y,or((m==="bank"?.94:m==="worn"?.58:.8)+.15*a[b]),x)})}function l({points:s,width:f},m){let b=f*.5;ar(s,b+1.7,(h,g,y)=>{let p=h*4;if(!n[p+3])return;let x=Ut(s,g,y),w=b-x,T=Mt(.49+w*.71+.345*a[h]);if(m==="verge"){i(p,204,T);return}w>=-Ua&&(r[h]=Je),i(p,0,Math.max(T,Mt(.68+w*1.6)));let D=(m==="sand"?228:m==="foot"?189:158)+a[h]*13;i(p+1,D,T),m==="cart"&&(n[p+2]=or(x/2.5))})}for(let s of[...Nr].sort((f,m)=>f.priority-m.priority)){if(s===It)continue;let{cover:f}=s;f==="cart"||f==="foot"||f==="sand"?l(s,f):u(s)}for(let s of e.verge)l(s,"verge");for(let s of e.ways)l(s,"sand");function d([s,f,m],b){let h=b?3.5+m:1.05+m;ar([[s,f]],h,(g,y,p)=>{let x=Math.hypot(s-y,f-p)-m,w=g*4;if(!(x>h||!n[w+3])){if(b){let T=Mt(1-x/3.5);o[g]=Math.max(o[g],or(T)),n[w]=Math.round(n[w]*(1-T*.68)),n[w+1]=Math.round(n[w+1]*(1-T*.67)),x<.62&&(r[g]|=Na)}else x<.28&&(r[g]|=Je);c[g]=Math.min(c[g],Math.max(0,x)*(b?.83:1.86))}})}for(let s=0;s<Ze;s++)c[s]<.51&&(r[s]=Je);for(let s of e.stems)d(s,!0);for(let s of t)d(s,!1);for(let s=0;s<Ze;s++){let f=s*4;if(!n[f+3]){r[s]=Je;continue}let m=c[s];m<2.1&&(n[f]=Math.round(n[f]*Mt(m/.93)),n[f+3]===128&&(n[f+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:n,shelter:o,blocked:r}}function Zr(e){if(e!=="#sobornaya-1911")return;let[,t,n,o,r,a]=Wn;return{name:t,year:Ae.from,view:{x:n,z:-o,yaw:r*me,pitch:-a*me}}}function Va(e,[t,n,o,r,a]){let c=Math.atan2(r-n,o-t),i=Math.cos(c)*a,u=Math.sin(c)*a;return{id:e,points:[[t-i-u,-n+u-i],[o+i-u,-r-u-i],[o+i+u,-r-u+i],[t-i+u,-n+u+i]]}}function Jn(e,t){let n=t.calendar[e.year],o=t.sites?.["demidov-law"];if(!wt(e.year)||!o||!n.strelka?.includes("demidov-law")||n.landmark?.key!=="usp-19"||n.belfry?.key!=="bell-19")return;let r={school:o.id,cathedral:n.landmark.id,tower:n.belfry.id};if(!Object.values(r).every(l=>e.barriers.some(d=>d.id===l)))return;let a=(l,d)=>Me(e.heights,l,-d),c=jn(a,!0),i={level:a,stems:[],walls:[c.steps],ways:[],verge:[]};for(let l of e.barriers)if("circle"in l){let[d,s,f]=l.circle;i.stems.push([d,-s,f])}else i.walls.push(l.points.map(([d,s])=>[d,-s]));for(let l of rr.ways){let d={width:l.width,points:l.points.map(([s,f])=>[s,f])};(l.cover==="verge"?i.verge:i.ways).push(d)}let u=Zn(i,c.feet);return{fixtures:c,field:u,terrain:{level:a,stems:i.stems},surveyed:e.barriers,barriers:c.barriers.map(({host:l,edge:d})=>Va(r[l],d))}}var Oa=new TextDecoder("utf-8",{fatal:!0});function At(e){try{return JSON.parse(Oa.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function ut(e,t,n){let o={asset:n,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new ne("SIZE","integrity",o);let r=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new ne("CRYPTO","integrity",o)})):(void 0)(new Uint8Array(e));if(Array.from(r,c=>c.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new ne("HASH","integrity",o);return e}async function Jr(e,t){let n=new Uint8Array(t),o=e.getReader(),r=0;try{for(;;){let a=await o.read();if(a.done)break;if(r+a.value.byteLength>t)throw await o.cancel(),new ne("SIZE","integrity",{bytes:r+a.value.byteLength});n.set(a.value,r),r+=a.value.byteLength}}finally{o.releaseLock()}return r===t?n.buffer:n.slice(0,r).buffer}async function ir(e,t){return Jr(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var Qn=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],sr=Qn.length,eo=/^[a-z0-9_-]{1,60}$/,Qr=[586,16,400,512];async function to(e,t,n,o){z(ee(e)&&e.era===n.terrain&&de(e.bounds,4)&&e.bounds.every((s,f)=>s===o[f])&&Pr(e.heights,o)&&de(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&de(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(zr),"план местности");let r=[],a=new Set,c=e.growth;z(c===void 0||ee(c),"посадки");let i=c&&Object.hasOwn(c,t)?c[t]:{};z(ee(i),"посадки этого года");let u=new Map;for(let[s,f]of Object.entries(i))z(/^[1-9]\d{0,8}$/.test(s)&&typeof f=="number"&&f>=.45&&f<1,"размер посадки"),u.set(Number(s),f);let l=0;for(let s of e.entries){z(Array.isArray(s)&&s.length===6,"размещение");let[f,m,b,h,g,y]=s;if(z(Number.isInteger(f)&&f>l&&f<=4294967295&&typeof m=="string"&&eo.test(m)&&Number.isInteger(b)&&Number.isInteger(h)&&b<h&&de(g,sr)&&g.slice(4,8).every(p=>p>0)&&(y===null||ee(y)),"объект календаря"),l=f,!(t<b||t>=h)){if(y!==null){if(z(!u.has(f),"посадка не может перемещаться"),!Object.hasOwn(y,t))continue;let p=y[t];z(de(p,2),"положение на реке");let x=g.slice();x[0]=p[0],x[2]=p[1],r.push({id:f,key:m,transform:x})}else if(u.has(f)){z(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(m),"вид посадки");let p=g.slice(),x=u.get(f)??1;for(let w=4;w<=6;w++)p[w]*=x;r.push({id:f,key:m,transform:p})}else r.push({id:f,key:m,transform:g});a.add(f)}}z(r.length===n.objects,"число объектов");for(let s of u.keys())z(a.has(s),"посадка вне своего интервала");let d=new DataView(new ArrayBuffer(r.length*4));for(let[s,{id:f}]of r.entries())d.setUint32(s*4,f,!0);await ut(d.buffer,{bytes:d.byteLength,sha256:n.selection},"состав квартала");for(let s of[n.landmark,n.belfry])s&&z(r.some(f=>f.id===s.id&&f.key===s.key&&f.transform[0]===s.x&&f.transform[2]===s.z),"ориентир");return z(n.chambers===r.some(s=>s.key==="chambers"),"палаты"),{active:r,heights:e.heights,bounds:o,barriers:e.barriers.filter(s=>a.has(s.id)).map(s=>{let f=u.get(s.id);if(f===void 0)return s;z("circle"in s,"ствол посадки");let[m,b,h]=s.circle;return{id:s.id,circle:[m,b,h*f]}}),sun:e.sun,cover:e.texture}}function ro(e){z(e.byteLength>=20,"заголовок слоя");let t=new DataView(e).getUint32(0,!0);z(t>0&&t<=128*1024&&t+20<=e.byteLength,"описание слоя");let n=At(e.slice(4,4+t));z(ee(n)&&ee(n.entries)&&Array.isArray(n.draws)&&n.draws.every(bt),"пакет моделей");let o=new Map,r=n.draws.slice();for(let[c,i]of Object.entries(n.entries)){let u=Array.isArray(i)?i:[i];z(eo.test(c)&&u.length>0&&u.every(bt),"шаблон объекта"),o.set(c,u),r.push(...u)}z(r.length>0&&r.every(c=>!c.cull&&!c.omitFromProbe&&c.count===1&&c.offset===0),"группы слоя");let a=e.slice(4+t);return{base:n.draws,prototypes:o,mesh:gt(a,{draws:r,byteLength:a.byteLength})}}function Ga(e,t,n){let[o,r,a,c,i,u,l]=n,d=Math.cos(c),s=Math.sin(c),f=n[11],m=(t[0]+t[3])*i*.5,b=(t[2]+t[5])*l*.5,h=(t[3]-t[0])*i*.5,g=(t[5]-t[2])*l*.5,y=o+d*m+s*b,p=a-s*m+d*b,x=Math.abs(d)*h+Math.abs(s)*g,w=Math.abs(s)*h+Math.abs(d)*g;e[0]=Math.min(e[0],y-x),e[1]=Math.min(e[1],r+t[1]*u+m*f-Math.abs(f)*h),e[2]=Math.min(e[2],p-w),e[3]=Math.max(e[3],y+x),e[4]=Math.max(e[4],r+t[4]*u+m*f+Math.abs(f)*h),e[5]=Math.max(e[5],p+w)}function qa(e,t,n,o){let r=new Map;function a(c){let{transform:i,key:u}=c,l=n.get(u);z(l,u);let d=c.id===0?24:u.endsWith("-far")?144:u.endsWith("-near")?36:64,s=c.id===t.landmark?.id,f=`${u}/${Math.floor(i[0]/d)}/${Math.floor(i[2]/d)}/${Number(s)}`,m=r.get(f);m||(m={parts:l,boxes:l.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:s},r.set(f,m)),m.rows.push(i);for(let b=0;b<l.length;b++)Ga(m.boxes[b],l[b].box,i)}for(let c of e.active)a(c);for(let c of o)a(c);return r.values()}function no(e,t,n,o,r){let a=0,c=0;for(let{mesh:M}of o)a+=M.xyz.length/3,c+=M.indices.length;let i=1+n.active.length+r.length,u=a*24+c*4+i*sr*4;z(u<=64*1024*1024,"память сцены");let l={xyz:new Float32Array(a*3),normals:new Int8Array(a*4),paint:new Uint8Array(a*4),uv:new Uint16Array(a*2),indices:new Uint32Array(c),instances:new Float32Array(i*sr)},d=[],s=new Map,f=0,m=0;for(let{mesh:M,base:U,prototypes:k}of o){l.xyz.set(M.xyz,f*3),l.normals.set(M.normals,f*4),l.paint.set(M.paint,f*4),l.uv.set(M.uv,f*2);for(let L=0;L<M.indices.length;L++)l.indices[m+L]=M.indices[L]+f;let E=L=>({...L,start:L.start+m});d.push(...U.map(E));for(let[L,C]of k){z(!s.has(L),"дублирующаяся модель");let V=L==="demidov-fire"?1:L==="demidov-works"?.72:L==="demidov-remains"?.51:0;s.set(L,C.map(I=>{let P=E(I);return V&&P.pass==="masonry"&&(P.soot=V),P}))}f+=M.xyz.length/3,m+=M.indices.length}l.instances.set(Qn);let b=1;for(let M of qa(n,t,s,r)){let U=M.rows.length;for(let[k,E]of M.parts.entries()){let L={...E,box:M.boxes[k],offset:b,count:U};L.pass==="meadow"&&(L.box[1]-=.5),M.omit&&(L.omitFromProbe=!0),d.push(L)}for(let k of M.rows)l.instances.set(k,b++*sr)}z(b===i,"диапазоны экземпляров");let h=t.landmark?.x??719,g=t.landmark?.z??282,y=Me(n.heights,h,g);z(y!==null,"опора для отражений");let{bounds:p,heights:x,barriers:w,sun:T,cover:D}=n,F=Xt({version:1,year:e,coordinates:"east,up,south/m",bounds:p,lightRect:Qr,sun:T,cover:D,byteLength:u,heights:x,barriers:w,draws:d,probe:[h,y+4.5,g],place:t},e);return{mesh:l,scene:F}}function oo(e,t){let n=document.createElement("canvas");n.width=e,n.height=t;let o=n.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!o)throw new Error("Браузер не поддерживает построение плана квартала.");return o}function ao(e,t,n){let[,,,o,r]=e.cover,a=oo(o,r);for(let u of t)z(u.width===o&&u.height===r,"размер покрытия");a.drawImage(t[0],0,0);let c=a.getImageData(0,0,o,r),i=c.data;if(t.length===2){a.drawImage(t[1],0,0);let u=a.getImageData(0,0,o,r).data;for(let l=0;l<i.length;l++)i[l]=Math.round(i[l]+(u[l]-i[l])*n)}return c}function io(e,t){let[n,o,r,a]=e.bounds,[c,i,u,l]=e.cover,d=83667;function s(){return d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296}let f=[],m=Math.floor((r-n+40)*(a-o+40)*1.24);for(let b=0;b<m;b++){let h=n-20+s()*(r-n+40),g=o-20+s()*(a-o+40),y=s(),p=s()+s()+s()-1.5,x=s()*Math.PI*2,w=s(),T=s(),D=4*(Math.round((g-i)/u)*l+Math.round((h-c)/u)),F=Math.min(1,(t[D+1]-t[D]-6)/19);if(!(F>0))continue;let M=Math.sin(h*.71+g*.48)+Math.cos(g*1.35+.6*Math.sin(h*.53))+Math.sin(g*.29+h*.37);if(F*(.52+.22*M)<=y)continue;let U=Me(e.heights,h,g);if(U===null||U<=.19)continue;let k=Math.max(.39,Math.min(1.73,.88+.13*M+.54*p));f.push({id:0,key:T<.043?"flower":"blade",transform:[h,U-.017,g,x,k,k,k,.7+.38*w+.023*M,1,1,1,0,1,1,1,0]})}return f}function so(e){let[t,n,o,r]=Qr,a=2*o,c=2*r,i=oo(a,c);i.fillStyle="#e9e9e9",i.fillRect(0,0,a,c);let u=m=>(m-t)*2,l=m=>(m-n)*2;for(let m of e.barriers){if(!("circle"in m))continue;let[b,h,g]=m.circle,y=4+13*g,p=i.createRadialGradient(u(b),l(h),0,u(b),l(h),y);p.addColorStop(0,"#0000008c"),p.addColorStop(1,"#00000000"),i.fillStyle=p,i.fillRect(u(b)-y,l(h)-y,y*2,y*2)}i.fillStyle="#5c5c5c",i.shadowColor="#000000cb",i.shadowBlur=6;for(let m of e.barriers)if("points"in m){i.beginPath();for(let[b,h]of m.points)i.lineTo(u(b),l(h));i.closePath(),i.fill()}let d=i.getImageData(0,0,a,c),s=d.data,f=e.heights;for(let m=0;m<c;m++){let b=(n+(m+.5)/2-f.z)/f.pitch,h=Math.floor(b);for(let g=0;g<a;g++){let y=(t+(g+.5)/2-f.x)/f.pitch,p=Math.floor(y),x=(m*a+g)*4;if(s[x]=255,s[x+2]=0,p<0||h<0||p>=f.width-1||h>=f.depth-1)continue;let w=h*f.width+p,T=f.samples,D=T[w+(y-p>b-h?1:f.width)],F=Math.hypot(D-T[w],T[w+f.width+1]-D)/f.pitch;s[x+2]=230*F,s[x+1]*=1-.14*Math.min(F,1)}}return d}async function lr(e,t,n,o){let r=document.getElementById(`file-${e}`);if(r){let u=r.textContent.trim();z(u.length<=Math.ceil(n/3)*4,e);let l=atob(u),d=new Uint8Array(l.length);for(let s=0;s<l.length;s++)d[s]=l.charCodeAt(s);return d.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let a=e==="manifest.json"?"walk.json":e,c={asset:a,expectedVersion:t.slice(0,16)},i;try{let u=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${t.slice(0,16)}`;i=await fetch(u,{signal:o,credentials:"omit",redirect:"error",cache:"default"});let l=vn(i,a,t);return await Jr(l,n)}catch(u){throw o.aborted&&o.reason?.name==="TimeoutError"?new ne("TIMEOUT","fetch",c):(o.throwIfAborted(),Ge(u,"FETCH","fetch",c))}}async function Wa(e,t,n){let o=0;async function r(){for(;o<e.length;)t.throwIfAborted(),await n(e[o++])}await Promise.all(Array.from({length:Math.min(4,e.length)},r))}function co({images:e,mesh:t,square:n}){let o=t.xyz.buffer;n&&"transfer"in o&&typeof o.transfer=="function"&&o.transfer(0);for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function lo(e){wn(!0);let t=await lr("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return Rn(At(await ut(t,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:t.byteLength},"walk.json")),"web")}var cr=class{#e=new Map;#t;#r=0;constructor(t=6*1024*1024){this.#t=t}get bytes(){return this.#r}get(t){let n=this.#e.get(t);return n&&(this.#e.delete(t),this.#e.set(t,n)),n}keep(t,n){if(!(n.byteLength>this.#t||this.#e.has(t))){for(let[o,r]of this.#e){if(this.#r+n.byteLength<=this.#t)break;this.#e.delete(o),this.#r-=r.byteLength}this.#e.set(t,n),this.#r+=n.byteLength}}};async function en(e,t,n){try{z(e.byteLength>=18,"gzip");let o=new DataView(e).getUint32(e.byteLength-4,!0);z(o>0&&o<=t,"размер слоя");let r=await ir(e,o);return z(r.byteLength===o,"распаковка"),r}catch(o){throw Ge(o,"GZIP_STREAM","unpack",{asset:n,bytes:e.byteLength})}}async function uo(e,t,n,o,r,a){let c=new AbortController,i=AbortSignal.any([n,c.signal]);i.throwIfAborted(),z(ht(t,e),"нет даты в календаре");let u=e.calendar[t],l={},d=new Set;async function s(g){let y=e.files[g],p=g.startsWith("cal-")?a:void 0,x=p?.get(y.sha256);if(x)return x;let w=await ut(await lr(g,y.sha256,y.bytes,i),y,g);return i.throwIfAborted(),p?.keep(y.sha256,w),w}async function f(g){let y=typeof g=="string"?new Blob([await s(g)],{type:"image/webp"}):g;i.throwIfAborted();let p=await createImageBitmap(y,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new ne("WEBP_DECODE","image",typeof g=="string"?{asset:g,expectedVersion:e.files[g].sha256.slice(0,16)}:{})});return i.aborted&&(p.close(),i.throwIfAborted()),d.add(p),z(p.width>0&&p.width<=4096&&p.height>0&&p.height<=4096,"размер материала"),p}let m=0;async function b(g,y){await Wa(g,i,async p=>{await y(p),i.aborted||o(14+Math.round(68*(++m/g.length)))}),i.throwIfAborted()}let h=te.filter(g=>!rt(g)&&!r?.(g));try{if(We(t)){let k=e.editions[t],E=Xt(At(await s(k.scene)),t);z(E.bounds.every((P,H)=>P===e.zone.bounds[H])&&(!e.sites||E.selection===u.selection),"контур и состав квартала"),E.place=u,i.throwIfAborted(),o(14);let L,C=te.filter(P=>rt(P)||h.includes(P)),V,I=["geometry",...C];return wt(t)&&I.push("field"),await b(I,async P=>{P==="field"?V=Jn(E,e):P==="geometry"?L=gt(await en(await s(k.geometry),E.byteLength,k.geometry),E):l[P]=await f(Rr(t,P))}),z(L&&C.every(P=>l[P]),"комплект"),z(l.cover&&l.cover.width===E.cover[3]&&l.cover.height===E.cover[4],"координаты земли"),{scene:V?{...E,barriers:[...E.barriers,...V.barriers]}:E,mesh:L,images:l,square:V}}let g=await to(At(await en(await s(u.plan),4*1024*1024,u.plan)),t,u,e.zone.bounds);i.throwIfAborted(),o(14);let y=[],p=new Map,x=[];for(let k of h)x.push(async()=>{l[k]=await f(Rr($e,k))});for(let[k,E]of u.maps.entries())x.push(async()=>{y[k]=await f(E)});let w=[u.ground,Sr,...u.layers];for(let k of w)x.push(async()=>{let E=await en(await s(k),8388608,k);i.throwIfAborted(),p.set(k,ro(E))});await b(x,k=>k()),z(1+x.length===h.length+Fr(u).length,"опись слоёв");let T=ao(g,y,u.blend);for(let k of y)k.close(),d.delete(k);let D=w.map(k=>{let E=p.get(k);return z(E,k),E}),F=no(t,u,g,D,io(g,T.data)),M=await f(T),U=await f(so(g));return i.throwIfAborted(),o(84),{...F,images:{...l,cover:M,landlight:U}}}catch(g){c.abort();for(let y of d)y.close();throw g}}var ur=class{#e;#t=null;#r;#n=!1;constructor(t,n){this.#e=t,this.#r=n}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let t=this.#t;this.#t=null,t?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#e))}reposition(t){if(this.#n||this.#t||t.year!==this.#e.world.year)return!1;let n={...this.#e,world:t};try{this.#r.paint(n)}catch{return this.#r.paint(this.#e),!1}return this.#e=n,!0}select(t){if(this.#n||t===this.pending||(this.cancel(),t===this.current.world.year))return;let n={year:t,controller:new AbortController};return this.#t=n,this.#o(n)}async#o(t){let n=this.#r,o=this.current,r=t.controller.signal,a;try{if(a=await n.prepare(t.year,o.world.pose,r),this.#t!==t)return;if(a.visit.world.year!==t.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(r),this.#t!==t)return;try{n.paint(a.visit)}catch(c){throw n.paint(o),c}}catch(c){this.#t===t&&(this.#t=null,t.controller.abort(),n.failed(t.year,c));return}finally{a&&this.#t!==t&&n.release(a.visit)}this.#e=a.visit,this.#t=null;try{n.commit(a.visit,a.message)}finally{n.release(o)}}};function ft(e){return new Promise((t,n)=>{e.throwIfAborted();let o=requestAnimationFrame(()=>{e.removeEventListener("abort",r),t()}),r=()=>{cancelAnimationFrame(o),n(e.reason)};e.addEventListener("abort",r,{once:!0})})}var tn={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function fr(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function dr(e,t){if(We(t))return tn[t];let n=e.calendar[t],o=fr(n),r=n.landmark?.name??o,a=l=>l.startsWith("Успенский")?l:l.replace(/^./u,d=>d.toLocaleLowerCase("ru")),c=n.belfry?` Рядом стоит ${a(n.belfry.name)}.`:"",i=n.landmark?`В центре участка — ${a(r)}.${c}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!n.landmark){let l=e.years.find(s=>s>t&&e.calendar[s].landmark);n.chambers&&(i="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let d=l&&e.calendar[l].landmark;d&&(i+=` В ${l} году в реконструкции появится ${a(d.name)}.`)}let u=n.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:r,landmark:o,story:i,route:u}}function fo(e,t){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:o,z:r,yaw:a}=t.pose,c=t.ground.safe(o,r);if(!c)return n;let i=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[u,l]of i){let d=a+u*Math.PI/2,s=Math.sin(d)*1.6,f=-Math.cos(d)*1.6,m=t.ground.move(c,s,f);if(Math.hypot(m.x-o-s,m.z-r-f)<1e-6)return`${n} Можно пройти ${l}.`}return n}function mo(e,t){let n=E=>{let L=e.querySelector(`#${E}`);if(!L)throw new Error(`Нет элемента календаря ${E}`);return L},o=n("calendar"),r=n("highlights"),a=n("chronology"),c=n("dateGrid"),i=n("century"),u=n("older"),l=n("newer"),d=n("backToEras"),s=new Map,f=new Map,m=[],b=0,h,g=E=>Math.ceil(E/100),y=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function p(E){c.replaceChildren(),i.replaceChildren(),s.clear(),f.clear(),m=E.years,n("calendarLabel").textContent=`Все ${m.length} дат`,n("dateRange").textContent=`${m[0]}–${m.at(-1)}`;for(let[L,C]of m.entries()){let V=g(C),I=f.get(V);if(!I){let Q=`${y[V-11]} век`,be=m.filter(Y=>g(Y)===V),_=`${Q} · ${be[0]}–${be.at(-1)}`;i.add(new Option(_,String(V))),I=document.createElement("div"),I.className="date-group",I.setAttribute("role","group"),I.setAttribute("aria-label",Q),c.append(I),f.set(V,I)}let P=document.createElement("button"),H=dr(E,C).title;P.type="button",P.className="calendar-year",P.dataset.date=String(C),P.tabIndex=-1,P.textContent=String(C),P.setAttribute("aria-label",`${C} год. ${H}`),P.title=H,P.addEventListener("click",()=>t(C)),P.addEventListener("keydown",Q=>F(Q,L)),P.addEventListener("focus",()=>w(P)),I.append(P),s.set(C,P)}}let x;function w(E){x&&(x.tabIndex=-1),x=E,x.tabIndex=0}function T(E,L,C=!1){let V=f.get(E);if(!V)return;for(let[H,Q]of f)Q.hidden=H!==E;i.value=String(E),u.disabled=i.selectedIndex<=0,l.disabled=i.selectedIndex>=i.length-1,c.scrollTop=0;let I=L??(g(b)===E?b:void 0),P=I!==void 0?s.get(I):V.querySelector("button");P&&(w(P),C&&P.focus({preventScroll:!0}),P.scrollIntoView({block:"nearest"}))}function D(E,L=!1){let C=i.options[i.selectedIndex+E];C&&T(Number(C.value),void 0,L)}function F(E,L){let C=f.get(g(m[L]));if(!C||E.ctrlKey||E.metaKey||E.altKey)return;let V=getComputedStyle(C).gridTemplateColumns.split(" ").length,I={ArrowDown:V,ArrowUp:-V,ArrowRight:1,ArrowLeft:-1,Home:-L,End:m.length-1-L};if(E.key==="PageUp"||E.key==="PageDown")E.preventDefault(),D(E.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(I,E.key)){E.preventDefault();let P=m[Math.min(m.length-1,Math.max(0,L+I[E.key]))];g(P)!==Number(i.value)?T(g(P),P,!0):s.get(P)?.focus()}}function M(E){a.hidden=!E,r.hidden=E,o.setAttribute("aria-expanded",String(E)),n("eraTitle").textContent=E?"Календарь":"Год прогулки",e.scrollTop=0,E&&T(g(b),b,!0)}function U(E){s.get(b)?.removeAttribute("aria-current"),b=E,s.get(E)?.setAttribute("aria-current","date")}function k(E){h!==E&&(h&&s.get(h)?.removeAttribute("data-pending"),h=E,E&&s.get(E)?.toggleAttribute("data-pending",!0))}return u.addEventListener("click",()=>D(-1)),l.addEventListener("click",()=>D(1)),i.addEventListener("change",()=>T(Number(i.value))),o.addEventListener("click",()=>M(!0)),d.addEventListener("click",()=>{M(!1),o.focus({preventScroll:!0})}),{configure:p,show:M,update:U,progress:k}}function B(e){let t=document.querySelector(e);if(!t)throw new Error(`Отсутствует элемент интерфейса ${e}`);return t}function rn(e,t){e.addEventListener("click",n=>{if(n.target!==e)return;let o=e.getBoundingClientRect();(n.clientX<o.left||n.clientX>o.right||n.clientY<o.top||n.clientY>o.bottom)&&t()})}function po(e){let t=B("#eras"),n=B("#stop"),o=B("#awaiting"),r=B("#yearMenu"),a=B("#badge"),c=Te.map(y=>B(`.era[data-year="${y}"]`)),i=Te[0],u=mo(t,g),l;function d(y){l=y,u.configure(y)}function s(y){i=y,u.update(y);let p=dr(l,y);B(".date span").textContent=`${y} год`,B(".year").textContent=String(y),a.setAttribute("aria-label",`Стрелка, ${y} год. Сменить год`),B("#landmark").textContent=p.landmark,B("#chapter").textContent=p.story,B("#directions").textContent=p.route,B("#now").textContent=`Сейчас · ${y} год`,B("#detailsYear").textContent=`Ярославль · ${y} год`;for(let[x,w]of c.entries())w.setAttribute("aria-pressed",String(Te[x]===y))}function f(y,p=0){u.progress(y),n.hidden=y===void 0;for(let[x,w]of c.entries())w.toggleAttribute("data-pending",Te[x]===y);o.textContent=y?`Загружается ${y} год${p?` · ${p}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function m(){t.open||!e.available()||(e.freeze(),f(),t.showModal(),u.show(!We(i)),We(i)&&c[Te.indexOf(i)].focus({preventScroll:!0}))}function b(){t.open&&(t.close(),f(),e.resume())}function h(){t.open&&(e.cancel(),b())}function g(y){t.open||m(),t.open&&(y===i?h():e.select(y))}for(let[y,p]of c.entries())p.addEventListener("click",()=>g(Te[y])),p.addEventListener("keydown",x=>{let w=["ArrowLeft","ArrowUp"].includes(x.code)?-1:["ArrowRight","ArrowDown"].includes(x.code)?1:0;w&&(x.preventDefault(),c[(y+w+c.length)%c.length].focus())});return r.addEventListener("click",m),a.addEventListener("click",m),n.addEventListener("click",h),B("#eraClose").addEventListener("click",h),t.addEventListener("cancel",y=>{y.preventDefault(),h()}),rn(t,h),document.addEventListener("keydown",y=>{y.ctrlKey||y.metaKey||y.altKey||y.repeat||!e.available()||(y.code==="KeyT"?(y.preventDefault(),t.open?h():m()):/^Digit[123]$/.test(y.code)&&(y.preventDefault(),g(Te[Number(y.code.slice(-1))-1])))}),{dialog:t,menu:r,configure:d,update:s,progress:f,select:g,close:b,cancel:h}}function nn(e,t){let n=[];for(let o of e.calendar[t].strelka??[]){let r=e.sites?.[o];if(!r)continue;let a=o.startsWith("demidov-")?[775,371,-32,7]:o.startsWith("tikhon-")?[730,117,-67,8]:o==="volga-rail"?[809,309,14,0]:o==="firewood-1910"?[880,477,45,0]:null;if(!a)continue;let[c,i,u,l]=a;n.push({key:o,name:r.name,view:{x:c,z:i,yaw:u*me,pitch:l*me}})}for(let[o,r]of Object.entries(e.gardens??{})){if(t<r.start||t>=r.end)continue;let[a,c,i,u]=r.view;n.push({key:o,name:r.name,view:{x:a,z:c,yaw:i*me,pitch:u*me}})}return n}function ho(e,t){let n=new URLSearchParams(t.replace(/^#/,"")),o=n.get("garden"),r=n.get("year");if(!o||!r||!/^\d{4}$/.test(r)||!o.startsWith("green-")||n.getAll("garden").length!==1||n.getAll("year").length!==1)return;let a=Number(r);if(!ht(a,e))return;let c=nn(e,a).find(i=>i.key===o);if(c)return{year:a,...c}}function bo(e,t,n,o){if(e.replaceChildren(),e.hidden=!t.length,!t.length)return;let r=document.createElement("h3");r.textContent="Перейти к объекту",e.append(r);for(let[a,{key:c,name:i,view:u}]of t.entries()){let l=document.createElement("div"),d=document.createElement("button");d.type="button",d.dataset.place=c;let s=document.createElement("b");s.textContent=String(a+1),s.setAttribute("aria-hidden","true"),d.append(s,i),d.addEventListener("click",()=>o(u));let f=document.createElement("a");f.textContent="Источники",f.setAttribute("aria-label",`Источники · ${i}, ${n} год`);let m=c.startsWith("green-")?"garden":"object";f.href=`/yaroslavl#${m}=${c}&year=${n}`,f.target="_blank",f.rel="noopener noreferrer",l.append(d,f),e.append(l)}}function go(e,t,n,o,r){let a=e.getContext("2d");if(!a)throw new Error("Браузер не поддерживает карту.");let[c,i,u,l]=t.bounds,[d,s,f]=t.cover,m=e.width,b=e.height,h=Math.min((m-46)/(u-c),(b-46)/(l-i)),g=(m-h*(u-c))/2,y=(b-h*(l-i))/2,p=M=>(M-c)*h+g,x=M=>(M-i)*h+y;a.drawImage(n,(c-d)/f+.5,(i-s)/f+.5,(u-c)/f,(l-i)/f,g,y,p(u)-g,x(l)-y);let w=a.getImageData(0,0,m,b),T=w.data;for(let M=0;M<b;M++)for(let U=0;U<m;U++){let k=(M*m+U)*4,E=U<g||m-U<g||M<y||b-M<y,L=Me(t.heights,c+(U-g)/h,i+(M-y)/h),C=Math.max(0,Math.min(1,(T[k+1]-T[k]+5)/33)),I=L!==null&&L>3.1&&L<19.7&&L%3<.135?21:0,P=L!==null&&L<=.045;T[k]=E?239:P?143:241-44*C-I,T[k+1]=E?231:P?182:221-17*C-I,T[k+2]=E?208:P?192:179-25*C-I,T[k+3]=255}a.putImageData(w,0,0),a.save(),a.beginPath(),a.rect(g,y,m-2*g,b-2*y),a.clip();for(let M of t.barriers){if(a.beginPath(),"circle"in M){let[U,k,E]=M.circle;a.arc(p(U),x(k),7+9*E,0,2*Math.PI),a.fillStyle="#74895c87"}else{for(let[U,k]of M.points)a.lineTo(p(U),x(k));a.closePath(),a.fillStyle="#775034"}a.fill()}a.restore(),a.save(),a.setLineDash([14,9]),a.lineWidth=3,a.strokeStyle="#846537",a.strokeRect(g,y,m-2*g,b-2*y),a.restore();let D=(M,U,k,E="left")=>{a.font="520 26px Golos, sans-serif",a.textAlign=E,a.lineWidth=8,a.strokeStyle="#eee6ce",a.lineJoin="round",a.strokeText(M,p(U),x(k)),a.fillStyle="#2a362c",a.fillText(M,p(U),x(k))},F=t.place;if(F){let M=F.landmark;M?D(fr(F),M.x+30,M.z-13):F.chambers&&D(We(t.year)?tn[t.year].landmark:fr(F),719,282,"center"),F.belfry&&D("Колокольня",F.belfry.x-9,F.belfry.z+16,"right"),F.chambers&&D("Палаты",740,220,"center")}D("Волга",940,219,"right"),a.fillStyle="#453d2f",a.beginPath(),a.moveTo(65,49),a.lineTo(52,97),a.lineTo(65,88),a.lineTo(78,97),a.closePath(),a.fill(),D("С",c+(65-g)/h,i+(128-y)/h,"center"),a.fillRect(p(c+12),x(l-12),h*50,4),D("50 м",c+37,l-16,"center");for(let[M,{view:U}]of r.entries()){let k=p(U.x),E=x(U.z);if(Math.hypot(k-p(o.x),E-x(o.z))<60){let L=k>p(o.x)?63:-63;a.beginPath(),a.moveTo(k,E),k+=L,a.lineTo(k,E),a.strokeStyle="#215650",a.lineWidth=5,a.stroke()}a.beginPath(),a.arc(k,E,23,0,Math.PI*2),a.lineWidth=5,a.strokeStyle="#fff6e2",a.fillStyle="#215650",a.fill(),a.stroke(),a.fillStyle="#fff6e2",a.font="650 29px Golos, sans-serif",a.textAlign="center",a.fillText(String(M+1),k,E+10)}a.save(),a.translate(p(o.x),x(o.z)),a.rotate(o.yaw),a.beginPath(),a.moveTo(0,-29),a.lineTo(19,18),a.lineTo(0,11),a.lineTo(-19,18),a.closePath(),a.lineJoin="round",a.lineWidth=8,a.strokeStyle="#fff6e2",a.stroke(),a.fillStyle="#a03e2a",a.fill(),a.restore()}function on(e,t,n,o){function r(a,c){let i=e.createShader(a);if(!i)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(i,`#version 300 es
${c}`),e.compileShader(i),e.attachShader(t,i)}finally{e.deleteShader(i)}}return r(e.VERTEX_SHADER,o.vertex),r(e.FRAGMENT_SHADER,o.fragment),e.linkProgram(t),()=>{if(!e.getProgramParameter(t,e.LINK_STATUS)){let a=e.getAttachedShaders(t)?.map(i=>e.getShaderInfoLog(i)).join(`
`),c=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${n}). ${a||c}`)}return t}}function He(e,t,n){let o=e.createProgram();if(!o)throw new Error("Не удалось создать графическую программу.");try{return on(e,o,t,n)()}catch(r){throw e.deleteProgram(o),r}}var Ya=`
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,$a=`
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
}`;function yo(e,t,n){let o=t(He(e,"finish",{vertex:Ya,fragment:"#define AO_TAPS "+(n?6:14)+`
`+$a}),h=>e.deleteProgram(h)),r=t(e.createFramebuffer(),h=>e.deleteFramebuffer(h)),a=t(e.createVertexArray(),h=>e.deleteVertexArray(h)),c=h=>{let g=t(e.createTexture(),y=>e.deleteTexture(y));return e.bindTexture(e.TEXTURE_2D,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),g},i=c(e.LINEAR),u=c(e.NEAREST),l=h=>e.getUniformLocation(o,h);e.useProgram(o),e.uniform1i(l("source"),0),e.uniform1i(l("depth"),1),e.uniform2f(l("planes"),yt,xt);let d=l("sunlight"),s=l("pixel"),f=l("halfView"),m=0,b=0;return{prepare(){let h=e.drawingBufferWidth,g=e.drawingBufferHeight;if(h===m&&g===b)return r;let y=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,r),e.bindTexture(y,i),e.texImage2D(y,0,e.RGBA8,h,g,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,y,i,0),e.bindTexture(y,u),e.texImage2D(y,0,e.DEPTH_COMPONENT24,h,g,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,y,u,0);let p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!p)throw new Error("Видеопамяти для режима «Ультра» недостаточно.");let x=Math.tan(60*Math.PI/360);return e.useProgram(o),e.uniform2f(f,x*h/g,x),e.uniform2f(s,1/h,1/g),m=h,b=g,r},draw(h,g){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(o);let y=h.clip,p=w=>y[w]*g[0]+y[w+4]*g[1]+y[w+8]*g[2],x=p(3);if(x>.27){let w=.5+.5*p(0)/x,T=.5+.5*p(1)/x,D=Math.max(0,Math.min(1,(.665-Math.max(Math.abs(w-.5),Math.abs(T-.5)))*5.5));e.uniform3f(d,w,T,D)}else e.uniform3f(d,0,0,0);e.bindVertexArray(a),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,u),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}}}var mr=4;function xo(e,t,n,o){let r=Math.PI*n,a=2*(t+r),c=(e%a+a)%a,i=n+o;if(c<t)return{u:t-c,v:-i,angle:Math.PI};if(c<t+r){let l=(c-t)/n;return{u:-i*Math.sin(l),v:-i*Math.cos(l),angle:Math.PI-l}}if(c<2*t+r)return{u:c-t-r,v:i,angle:0};let u=(c-2*t-r)/n;return{u:t+i*Math.sin(u),v:i*Math.cos(u),angle:-u}}function ja(e,t){if(e===3){let c=xo(t*1.22+27,43,1.35,0);return{x:747+c.u,z:385.4+c.v,heading:Math.PI/2-c.angle}}let n=e===2,o=xo(t*1.115+26.65,43,1.62,e===0?.493:-.493),r=n?7.46:o.u-5,a=n?1.64:5.03+o.v;return{x:746.37275+.53427*r+.845313*a,z:353.97836-.845313*r+.53427*a,heading:n?-.264:Math.atan2(.53427,-.845313)-o.angle}}function vo(e,t,n){let o=e%1,r=.53,a=Math.max(0,(o-r)/(1-r)),c=Math.sin(a*Math.PI),i=n*(r*.5-o+a-Math.sin(a*2*Math.PI)/(2*Math.PI)),u=t-.087-.122*c*c,l=Math.min(.83,Math.hypot(i,u)),d=Math.atan2(i,u),s=Math.acos(Math.min(1,l/.833));return[d+s,d-s,.39*c*Math.cos(a*Math.PI),-.28*Math.cos(o*2*Math.PI)]}function wo(e,t,n){let{x:o,z:r,heading:a}=ja(e,t),c=Me(n,o,r);if(c===null)throw new Error("Вне рельефа сада.");let i=[o,c,r,a],u=[.935,1.008,.985,1.038][e];if(e===2){let h=[-.006+.003*Math.sin(1.63*t),.006*Math.cos(t*.73),.061*Math.sin(t*.712),u];return{origin:i,motion:h,left:[.022,-.032,0,0],right:[-.042,-.067,0,0]}}let l=e===3?1.22:1.115,d=e===0?1.134:e===1?1.279:1.341,s=(t*l/d+e*.287)%1,f=-.048-.022*Math.cos(4*Math.PI*s),m=.023*Math.sin(s*2*Math.PI),b=(e===0?.21:e===1?-.22:0)+.129*Math.sin(.94*t+e*.33);return{origin:i,motion:[f,m,b,u],left:vo(s,.92+f,d/u),right:vo(s+.5,.92+f,d/u)}}var Eo=`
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
`;var kt=[.157,.19,.075],sn=[.343,.415,.176],pr=[.644,.561,.307],Vt=[.245,.175,.113];function hr(e,t=!1){let n=new ge;for(let o=0;o<(e?11:5);o++){let r=o*2.39996,a=Math.cos(r),c=Math.sin(r),i=.17+.072*(o%6),u=1.04-.105*(o%5),l=(o%3===0?.034:.02)*(e?1:1.66),d=(w,T,D)=>[a*w-c*D,c*w+a*D,T],s=d(.025,-.056,-l),f=d(.025,-.056,l),m=d(i,u,0),b=le(o%7===5?pr:sn,1+o%4*.105);if(!e){n.triangle(s,f,m,kt,K.blade,b);continue}let h=u*(o%3===0?.74:.55),g=.77*l,y=d(i*.35,h,g),p=d(i*.35,h,-g),x=le(b,.8);n.triangle(s,f,y,kt,K.blade,x),n.triangle(y,p,s,x,K.blade,kt),n.triangle(p,y,m,x,K.blade,b);for(let w of[-1,1]){let T=w*.238+.056*Math.sin(o*12),D=[T,-.26,0],F=[T,.27,0],M=w<0?D:F;n.triangle([M[0]+a*l,M[1]+c*l,-.04],[M[0]-a*l,M[1]-c*l,-.04],[M[0]-c*.31,M[1]+a*.24,u*(.39+.22*(o%3))],kt,K.blade,le(b,.93))}}if(t)for(let o of[-1,1]){let r=[o*.17,.07,1.12],a=[o*.22,.086,1.34];n.triangle([-.014,0,0],[.014,0,0],r,kt,K.blade,pr),n.triangle([r[0]-.025,.07,1.07],[r[0]+.025,.07,1.07],a,pr,K.blade),n.triangle([r[0],.05,1.08],[r[0],.1,1.08],a,pr,K.blade)}return n}function Lo(){let e=new ge;for(let t=0;t<6;t++){let n=Math.sin(2.4*t),o=Math.cos(2.4*t),r=.56+.12*(t%4),a=[0,0,-.08],c=[.6*r*o,.6*r*n,.49],i=[r*o,r*n,.38+t*.095];for(let u of[-1,1]){let l=[c[0]+.138*n*u,c[1]-.138*o*u,.56];e.triangle(a,l,c,kt,K.blade,sn),e.triangle(l,i,c,[.323,.43,.183],K.blade,sn)}}return e}function So(){let e=new ge,t=[.53,.357,.159],n=[-.55,0,.085],o=[-.14,0,.056],r=[.47,.05,.164];for(let a of[-1,1]){let c=[-.093,a*.236,.118+a*.044];e.triangle(n,o,c,Vt,K.matte,t),e.triangle(o,c,r,t,K.matte,le(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],Vt),e}function Fo(){let e=new ge;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,Vt,K.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,Vt,K.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,Vt,K.wood,4),e}function Po(){let e=new ge,t=[.354,.274,.197],n=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,r,a,c,i])=>Array.from({length:7},(u,l)=>{let d=Math.PI*l/6;return[o,r-c*Math.cos(d),a+i*Math.sin(d)]}));for(let o=1;o<n.length;o++)for(let r=1;r<n[o].length;r++){let a=n[o-1],c=n[o];e.quad(a[r-1],c[r-1],c[r],a[r],le(t,.83+.17*Math.sin(r*1.95+o*.48)),K.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,K.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,K.wood,6),e}function zo(){let e=new ge,t=[.487,.436,.371],n=(o,r)=>{let a=o%6,c=Math.PI*a/3,i=r?.331:.524;return[Math.cos(c)*i+(r?.06:0),Math.sin(c)*i,r?.159+.063*(a%3):-.16]};for(let o=0;o<6;o++){let r=n(o,!1),a=n(o+1,!1),c=n(o+1,!0),i=n(o,!0),u=le(t,.92+.09*(o%3));e.triangle(r,a,c,le(t,.48),K.matte,u),e.triangle(c,i,r,u,K.matte,le(t,.48)),e.triangle(i,c,[.06,0,.294],u)}return e}var ve=8,Ot={desktop:43,compact:29};function br(e,t,n){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n+Ae.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function _o(e,t,n,o,r,a=0){let c=[],i=n*ve,u=o*ve,l=r?Ot.compact:Ot.desktop,{data:d,shelter:s,blocked:f}=t,m=a===21?3:a===14||r?10:21;for(let b=i;b<i+ve;b++)for(let h=u;h<u+ve;h++)for(let g=0;g<m;g++){let y=H=>br(b,h,g*16+H),p=b+y(1),x=h+y(2),w=Nt(p,x);if(w<0||f[w]||d[4*w+3]<65)continue;let T=d[w*4]/255,D=s[w]/255,F=d[4*w+1]/255,M=.51+.24*Math.sin(1.74*p-.58*x+Math.cos(x))+.15*Math.sin(3.13*x+p)+.1*Math.cos(4.7*p-2.6*x),U=y(3),k,E,L,C,V;if(U<T*(.08+1.54*M)*(1-.28*D)){let H=y(4)<.112+.44*D,Q=y(5)<.084&&T>.47;k=H?"herb":Q?"head":"grass",C=(.022+.267*T*(.28+.72*M)*(.27+1.08*y(6)))*(H?.45:Q?1.23:1),E=H?.064+.114*y(7):.124+C*.78+y(7)*.144,L=E*(.6+.58*y(12)),V=H?12:g<3?l*(.75+.25*y(8)):g<10?13.5+7*y(8):8+6*y(8)}else if(g<7&&y(9)<D*(.64+.65*M))k=y(4)<.143?"twig":"leaf",E=k==="twig"?.12+.216*y(5):.055+.079*y(5),L=E*(.78+.21*y(6)),C=E,V=8+6*y(7);else if(g<6&&y(10)<(.104+F*.468)*(1-T*.85)*(.09+1.3*M))k="gravel",E=.023+.106*y(4)**2,L=E*(.48+.38*y(5)),C=E*(.49+.53*y(6)),V=8+5*y(7);else continue;if(V<=a)continue;let I=e.level(p,x);if(I===null||!(I>.35))continue;let P=(.76+y(0)*.435+.081*M)*(1-.21*D);c.push({kind:k,...Ke([p,x,I],y(11)*Math.PI*2,[E,L,C],P),range:V})}if(a)return c;for(let[b,h,g]of e.stems){if(b<i||b>=i+ve||h<u||h>=u+ve)continue;let y=Nt(b,h),p=e.level(b,h);if(y<0||d[y*4+3]<65||f[y]&Je||p===null||!(p>.35))continue;let x=Math.round(b*10),w=Math.round(h*10),T=br(x,w,0)*Math.PI*2,D=3+Math.floor(br(x,w,33)*3);for(let F=0;F<D;F++){let M=H=>br(x,w,F*8+H),U=T+F*2.39996+M(1)*.72,k=g+.24+M(2)*.78,E=b+k*Math.cos(U),L=h+k*Math.sin(U),C=Nt(E,L),V=e.level(E,L);if(C<0||f[C]&Je||V===null||Math.abs(V-p)>.16)continue;let I=!0;for(let H=1;H<6;H++){let Q=H/6,be=b+(E-b)*Q,_=h+(L-h)*Q,Y=e.level(be,_);if(Y===null||Math.abs(Y-p-(V-p)*Q)>.025||f[Nt(be,_)]&Je){I=!1;break}}if(!I)continue;let P=Math.atan2(V-p,k);c.push({kind:"root",...Ke([b,h,p],U,[k,.57+M(3)*.62,.65+M(4)*.39],.91+.28*M(5),P),range:14})}}return c}var Ka={post:()=>Xr(!0),postFar:()=>Xr(!1),pole:()=>Yr(!0),poleFar:()=>Yr(!1),portal:()=>$r(!0),portalFar:()=>$r(!1),link:Xn,cable:Yn,grass:()=>hr(!0),head:()=>hr(!0,!0),meadow:()=>hr(!1),herb:Lo,gravel:zo,leaf:So,twig:Fo,root:Po,lamp:$n},xr=`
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
 if(pigment.a==${K.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${K.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,Io=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${K.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${K.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,gr=11,cn=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(gr*16);allocated=0;cursor=0;constructor(t,n){this.gl=t;let o=t.createBuffer(),r=t.createBuffer(),a=t.createVertexArray();if(!o||!r||!a)throw t.deleteBuffer(o),t.deleteBuffer(r),t.deleteVertexArray(a),new Error("Unable to allocate square meshes");this.shape=o,this.copies=r,this.vao=a;let c=n.data;this.vertices=c.length/Hr,t.bindVertexArray(a),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW);function i(u,l,d,s=!1){t.enableVertexAttribArray(u),t.vertexAttribPointer(u,l,t.FLOAT,!1,(s?gr:Hr)*4,d*4),s&&t.vertexAttribDivisor(u,1)}i(0,3,0),i(1,3,3),i(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,r),i(3,4,0,!0),i(4,4,4,!0),i(5,3,8,!0),t.bindVertexArray(null)}emit(t,n){if(this.cursor===this.buffer.length){let a=new Float32Array(this.cursor*2);a.set(this.buffer),this.buffer=a}let o=this.buffer,r=this.cursor;o[r]=t.point[0],o[r+1]=t.point[1],o[r+2]=t.point[2],o[r+3]=t.tint,o[r+4]=Math.cos(t.yaw),o[r+5]=Math.sin(t.yaw),o[r+6]=Math.cos(t.pitch),o[r+7]=Math.sin(t.pitch),o[r+8]=t.size[0]*n,o[r+9]=t.size[1]*n,o[r+10]=t.size[2]*n,this.cursor+=gr}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/gr),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},yr=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,n,o,r,a){this.gl=t,this.site={level:n.level,stems:n.stems},this.field=o,this.fixtures=r,this.compact=a}push(t,n,o=1){let r=this.streams.get(t);r||(r=new cn(this.gl,Ka[t]()),this.streams.set(t,r)),r.emit(n,o)}detailed(t,n,o){let r=n<o*(this.near.has(t)?1.09:.93);return r?this.near.add(t):this.near.delete(t),r}ground(t){let[n,o,r]=t.eye,a=this.compact?Ot.compact:Ot.desktop,[c,i,u,l]=Ct;for(let[s,f]of this.tiles)((f.u-n)**2+(f.v-o)**2>(a+16)**2||r>a+30)&&this.tiles.delete(s);if(n<c-a||o<i-a||n>c+u+a||o>i+l+a||r>a+24)return;let d=ve*.71;for(let s=Math.floor((n-a)/ve);s<=Math.floor((n+a)/ve);s++)for(let f=Math.floor((o-a)/ve);f<=Math.floor((o+a)/ve);f++){let m=(s+.5)*ve,b=(f+.5)*ve;if(m<c-d||b<i-d||m>c+u+d||b>i+l+d||(m-n)**2+(b-o)**2>(a+d)**2)continue;let h=this.site.level(m,b);if(h===null||!t.visible(m,b,h,d+2))continue;let g=s+f*1024,y=Math.hypot(m-n,b-o)-d,p=y>=21?21:y>=14?14:0,x=this.tiles.get(g);(!x||x.floor>p||x.floor<p&&y>p+ve)&&(x={u:m,v:b,floor:p,items:_o(this.site,this.field,s,f,this.compact,p)},this.tiles.set(g,x));for(let w=0;w<x.items.length;w++){let T=x.items[w],D=T.point[0],F=T.point[1],M=T.point[2],U=(D-n)**2+(F-o)**2+(M-r)**2;if(U>=T.range*T.range)continue;let k=T.kind==="grass"||T.kind==="head",E=Math.sqrt(U),L=t.pixelsPerMetreAtOne*(k?T.size[2]:T.size[0])/E,C=Math.min(1,(1-E/T.range)*4.5,(L-2.25)*.5);if(C<.02||L*C<.66)continue;let V=T.kind==="root"?T.size[0]+.33:Math.max(T.size[0],T.size[1],1.4*T.size[2]);if(!t.visible(D,F,M,V))continue;let I=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*T.size[2]/10),P=k&&!this.detailed(T,E,I)?"meadow":T.kind;this.push(P,T,C)}}}cast(t=!0){let{posts:n,pole:o,portal:r,spans:a,lamp:c}=this.fixtures;this.push("poleFar",o),c&&this.push("lamp",c),this.push("portalFar",r);for(let i of n)this.push("postFar",i);if(t)for(let i of a)for(let u of i.line)this.push("cable",u);return this.flush()}draw(t){let{posts:n,spans:o,pole:r,portal:a}=this.fixtures,[c,i,u]=t.eye,l=(d,s,f,m)=>{let[b,h,g]=d.point;if(!t.visible(b,h,g+m*.8,m))return;let y=Math.hypot(b-c,h-i,g-u);if(y>205)return;let p=Math.min(this.compact?31:48,m*t.pixelsPerMetreAtOne/10);this.push(this.detailed(d,y,p)?s:f,d)};l(r,"pole","poleFar",3.65),this.fixtures.lamp&&l(this.fixtures.lamp,"lamp","lamp",2.45),l(a,"portal","portalFar",3.2);for(let d of n)l(d,"post","postFar",.65);for(let d of o){let[s,f,m]=d.centre;if(!t.visible(s,f,m,2.4))continue;let b=Math.hypot(s-c,f-i,m-u);if(b>105)continue;let h=this.detailed(d,b,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let g of h?d.links:d.line)this.push(h?"link":"cable",g)}return this.ground(t),this.flush()}flush(){let t=0;for(let n of this.streams.values())t+=n.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};var Co={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},Be=`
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
`,Za=wr+`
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
}`,Ja=`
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
`,Qa=`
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
}`,ei=`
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
}`,ti=`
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
    }`}}function Go(e,t,n=!1,o=!1,r=!1,a=!1,c=!1){let i=c&&(e==="land"||e==="meadow"),u=(i?`#define SOBORNAYA
`:"")+(r?`#define DETAIL
`:"")+(a?`#define GARDEN
`:"")+(n?`#define DATED
`:"")+(o?`#define COARSE
`:"");if(e==="mirror")return{...Uo,vertex:u+Uo.vertex};let l={masonry:Qa,land:ei,grove:Bo,meadow:Bo,water:ti,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:u+Be+vr+ln+(e==="sky"?Ja:Za),fragment:u+Be+un+(i?e==="land"?Ro:an:"")+(t&&e==="land"?`
#define SHARED_MIP
`:"")+l[e]}}function qo(e){return{vertex:`#define DATED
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
`}}var ri=["surfaceMap","reliefMap","botanyMap","gardenMap"],fn=te.length+1;function dn(e,t){ri.forEach((n,o)=>e.uniform1i(e.getUniformLocation(t,n),fn+o))}function Wo(e,t,n,o,r){if(n.selection!==t.selection||t.year!==1911)throw new Error("Сад относится к другому выпуску.");let a=o(e.createVertexArray(),_=>e.deleteVertexArray(_));e.bindVertexArray(a);let c=(_,Y)=>{let ae=o(e.createBuffer(),re=>e.deleteBuffer(re));return e.bindBuffer(_,ae),e.bufferData(_,Y,e.STATIC_DRAW),ae},{mesh:i}=n;c(e.ELEMENT_ARRAY_BUFFER,i.indices);function u(_,Y,ae,re,we){c(e.ARRAY_BUFFER,Y),e.enableVertexAttribArray(_),e.vertexAttribPointer(_,ae,re,we,0,0)}u(0,i.xyz,3,e.FLOAT,!1),u(1,i.normals,4,e.BYTE,!1),u(2,i.paint,4,e.UNSIGNED_BYTE,!0),u(3,i.uv,2,e.UNSIGNED_SHORT,!0);let l=c(e.ARRAY_BUFFER,i.instances);for(let _ of[4,5])e.enableVertexAttribArray(_),e.vertexAttribDivisor(_,1);let d=o(He(e,"garden",Vo(r)),_=>e.deleteProgram(_));e.useProgram(d);let s=_=>e.getUniformLocation(d,_);dn(e,d),e.uniform1i(s("mineralTex"),te.indexOf("mineral")),e.uniform3fv(s("sun"),t.sun);let f=s("clip"),m=s("eye"),b=s("time"),h=n.draws,g=_=>h.filter(Y=>Y.pass===_&&Y.actor===void 0),y=h.filter(_=>_.actor!==void 0),p=[...g("masonry"),...g("grove"),...g("meadow")],x=s("actor"),w=s("visitorOrigin"),T=s("motion"),D=s("casting"),F=s("leftLeg"),M=s("rightLeg"),U=o(e.createFramebuffer(),_=>e.deleteFramebuffer(_)),k=o(e.createTexture(),_=>e.deleteTexture(_)),E=te.indexOf("walls"),L=r?256:512,C=L/2;e.activeTexture(e.TEXTURE0+E),e.bindTexture(e.TEXTURE_2D,k),e.texStorage2D(e.TEXTURE_2D,1,e.R8,L,L);for(let _ of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,_,e.LINEAR);for(let _ of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,_,e.CLAMP_TO_EDGE);e.bindFramebuffer(e.FRAMEBUFFER,U),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0);let V=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!V)throw new Error("Не удалось подготовить тени прохожих.");let I=[],P=new Float32Array(mr*4);function H(_,Y){e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,l),e.disable(e.CULL_FACE),e.useProgram(d),e.uniformMatrix4fv(f,!1,_.clip),e.uniform3fv(m,_.eye),e.uniform1f(b,Y)}function Q(_){e.vertexAttribPointer(4,4,e.FLOAT,!1,32,_.offset*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,_.offset*32+16),e.drawElementsInstanced(e.TRIANGLES,_.length,e.UNSIGNED_INT,_.start*4,_.count)}function be(_,Y){e.uniform1i(x,_.actor),e.uniform4fv(w,Y.origin),e.uniform4fv(T,Y.motion),e.uniform4fv(F,Y.left),e.uniform4fv(M,Y.right),Q(_)}return{shadows(_,Y){I.length=0,P.fill(-1e4);for(let ae of y){let re=ae.actor,we=wo(re,Y,t.heights),[Fe,Xe,Pe]=we.origin,ye=Math.hypot(_.eye[0]-Fe,_.eye[2]-Pe);ye>92||ye<.38||!ot([Fe-1,Xe-.2,Pe-4.1,Fe+1,Xe+2,Pe+.8],_)||(P.set([Fe,Pe,.5*(re%2),.5*(re>>1)],re*4),I.push({draw:ae,pose:we}))}if(!I.length)return 0;H(_,Y),e.uniform1i(D,1),e.bindFramebuffer(e.FRAMEBUFFER,U),e.disable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.clearColor(0,0,0,0);for(let{draw:ae,pose:re}of I){let we=ae.actor;e.viewport(C*(we%2),C*(we>>1),C,C),be(ae,re)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),I.length},land(_,Y){e.uniform4fv(_,P),e.uniform1i(Y,E),e.activeTexture(e.TEXTURE0+E),e.bindTexture(e.TEXTURE_2D,k)},render(_,Y){H(_,Y),e.uniform1i(D,0);for(let{draw:re,pose:we}of I)be(re,we);let ae=I.length;for(let re of p)ot(re.box,_)&&(re.fade&&nt(re.box,_.eye)>re.fade*re.fade||(Q(re),ae++));return ae}}}function Ho(e,t,n,o,r){let a=He(e,"тени на площади",{vertex:`precision highp float;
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
     void main(){colour=vec4(0.,0.,0.,.16);}`}),c=e.createFramebuffer();try{if(!c)throw new Error("Не хватило памяти для освещения.");if(e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить тени на площади.");e.viewport(0,0,o.width,o.height),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.colorMask(!1,!1,!1,!0),e.useProgram(a),e.uniform3fv(e.getUniformLocation(a,"sun"),t.sun),e.uniform4fv(e.getUniformLocation(a,"lightRect"),t.lightRect),r.cast(!1)}finally{e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(c),e.useProgram(null),e.deleteProgram(a)}e.activeTexture(e.TEXTURE0+te.indexOf("landlight")),e.bindTexture(e.TEXTURE_2D,n),e.generateMipmap(e.TEXTURE_2D)}function ni(e,t,n){let o=n>>1,r=(o+1)%3,a=(o+2)%3,c=e.box;return(n%2?t[o]-c[o]:c[o+3]-t[o])>=Math.max(.09,c[r]-t[r],t[r]-c[r+3],c[a]-t[a],t[a]-c[a+3])}function Xo(e,t,n,o,r,a){let c=t.probe;if(!c)return;let i=r?128:192,u=r?1536:2048,l=e.createFramebuffer(),d=e.createRenderbuffer(),s=[];function f(h){let g=He(e,h?"солнечный свет":"отражения",qo(h));s.push(g),e.useProgram(g);let y=p=>e.getUniformLocation(g,p);for(let p of["herbs","grove","cover"]){let x=te.indexOf(p);e.activeTexture(e.TEXTURE0+x),e.bindTexture(e.TEXTURE_2D,n[x]),e.uniform1i(y(`${p}Tex`),x)}return e.uniform3fv(y("sun"),t.sun),e.uniform4fv(y("covering"),o),y}function m(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let b=t.draws.filter(h=>h.pass==="masonry"||h.pass==="land"||h.pass==="grove");try{if(!l||!d)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,l),f(!0);let h=e.TEXTURE_2D,g=n[te.indexOf("walls")];e.activeTexture(e.TEXTURE0+te.indexOf("walls")),e.bindTexture(h,g),e.texStorage2D(h,1,e.DEPTH_COMPONENT24,u,u),e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let F of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(h,F,e.CLAMP_TO_EDGE);for(let F of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(h,F,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,h,g,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),m(),e.viewport(0,0,u,u),e.clear(e.DEPTH_BUFFER_BIT);for(let F of b){let M=F.box;M[3]<557||M[0]>1016||M[5]<0||M[2]>610||a(F)}let y=f(!1);e.uniform3fv(y("eye"),c);let p=y("face"),x=y("terrain"),w=e.TEXTURE_CUBE_MAP,T=n[te.indexOf("reflection")];e.activeTexture(e.TEXTURE0+te.indexOf("reflection")),e.bindTexture(w,T),e.texStorage2D(w,1+Math.floor(Math.log2(i)),e.RGBA8,i,i),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let F of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(w,F,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,i,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,d),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,i,i);let D=b.filter(F=>!F.omitFromProbe&&nt(F.box,c)<240**2);for(let F=0;F<6;F++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+F,T,0),m(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(p,F);for(let M of D)ni(M,c,F)&&(e.uniform1i(x,+(M.pass==="land")),a(M))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(w)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(l),e.deleteRenderbuffer(d);for(let h of s)e.deleteProgram(h)}}function mn(e){let t=null,n=0;function o(){t&&e.deleteSync(t),t=null}function r(){if(o(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!t)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function a(){if(!t)return!0;let i=e.clientWaitSync(t,0,0);if(i===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(o(),i!==e.ALREADY_SIGNALED&&i!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}async function c(i){let u=t;for(;t===u&&!a();)await ft(i),i.throwIfAborted()}return{mark:r,clear:o,available:a,waitForFrame:c}}var Er=class{#e=0;#t=0;#r=0;#n=0;#o=0;#a=0;get factor(){return[1,.875,.75,.65625,.5625][this.#e]}reset(){this.#n=this.#t=this.#r=this.#a=0}frame(t,n){let o=1e3/n,r=t-this.#n;if((o!==this.#o||r<=0||r>500)&&this.reset(),this.#o=o,this.#n&&(this.#r+=Math.min(r,4*o),++this.#t>=Math.ceil(n*.65))){let a=this.#r/this.#t/o;a>1.31&&(this.#e=Math.min(4,this.#e+1)),this.#a=a<1.09?this.#a+1:0,this.#a>=6&&(this.#e=Math.max(0,this.#e-1),this.#a=0),this.#t=this.#r=0}this.#n=t}};function Yo(e,{instances:t,indices:n,xyz:o,normals:r}){let a=[];if(![0,0,0,0,1,1,1].every((i,u)=>t[u]===i))return a;let c=e.barriers.flatMap(i=>"points"in i&&(i.id===e.place?.landmark?.id||i.id===e.place?.belfry?.id)?[i.points]:[]);for(let i of e.draws){if(i.cull!=="back")continue;let[u,l,d,s,f,m]=i.box;if(!(f-l<8||Math.hypot(s-u,m-d)<12||!c.some(b=>Ut(b,(u+s)/2,(d+m)/2,!0)>0)))for(let b=i.start;b+6<=i.start+i.length;b+=3){let h=3*n[b],g=3*n[b+1],y=o[h],p=o[h+2],x=o[h+1],w=o[g],T=o[g+2],D=o[g+1];if(x-D<8)continue;let F=Math.hypot(w-y,T-p);if(F<12)continue;let M=(L,C,V,I)=>{let P=n[b+L];return r[4*P+3]===1&&o[3*P]===C&&o[3*P+1]===V&&o[3*P+2]===I};if(!M(0,y,x,p)||!M(1,w,D,T)||!M(2,y,D,p)||!M(3,w,D,T)||!M(4,y,x,p)||!M(5,w,x,T))continue;let U=.1,k=(w-y)*U/F,E=(T-p)*U/F;a.push([y+k,p+E,w-k,T-E,D+U,x-U])}}return a}function $o(e,t,n){return n.length?t.concat(n.filter(([o,r,a,c])=>(e[0]-o)*(c-r)>(e[2]-r)*(a-o))):t}var oi={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function Ko(e){let t={...oi};matchMedia("(pointer:coarse)").matches&&(t.powerPreference="low-power"),navigator.vendor?.startsWith("Apple")&&(t.preserveDrawingBuffer=!0);let n=e.getContext("webgl2",t);if(!n)throw new ne("WEBGL2","capabilities");if(n.getParameter(n.MAX_TEXTURE_SIZE)<4096)throw new ne("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);let o=n.getExtension("WEBGL_debug_renderer_info"),r=!!(o&&/swiftshader|llvmpipe|software rasterizer/i.test(n.getParameter(o.UNMASKED_RENDERER_WEBGL))),a=n.getExtension("WEBGL_multi_draw"),c=r?null:n.getExtension("EXT_texture_filter_anisotropic"),i=c&&{name:c.TEXTURE_MAX_ANISOTROPY_EXT,value:Math.min(4,n.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT))};return{canvas:e,gl:n,slow:r,multi:a,aniso:i}}function jo(e){let[t,n,o,r,a]=e;return[t-o/2,n-o/2,1/(r*o),1/(a*o)]}function Zo(e,t,n=new Map,o){let{gl:r,canvas:a,slow:c,multi:i,aniso:u}=e,{mesh:l,images:d,scene:s,square:f}=t,m=!!s.probe,b=matchMedia("(pointer:coarse)").matches,h=[],g=mn(r);h.push(g.clear);function y(){for(let I of h.splice(0).reverse())I()}function p(I,P,H=h){if(!I)throw new Error("Не хватило графической памяти для квартала.");return H.push(()=>P(I)),I}function x(I,P){let H=p(r.createBuffer(),Q=>r.deleteBuffer(Q));return r.bindBuffer(I,H),r.bufferData(I,P,r.STATIC_DRAW),H}try{let P=function(R,v,A,S,O){x(r.ARRAY_BUFFER,v),r.enableVertexAttribArray(R),r.vertexAttribPointer(R,A,S,O,0,0)},Y=function(R){if(R.offset!==_){_=R.offset;for(let v=0;v<Q;v++)r.vertexAttribPointer(v+4,4,r.FLOAT,!1,be,_*be+v*16)}},ae=function(R){Y(R),r.drawElementsInstanced(r.TRIANGLES,R.length,r.UNSIGNED_INT,4*R.start,R.count)},Xe=function(R,v){let A=R[v],S=v+1;if(i){for(;S<R.length&&R[S].offset===A.offset&&R[S].cull===A.cull;)S++;if(S>v+1){Y(A);for(let O=v;O<S;O++){let X=R[O];re[O-v]=X.length,we[O-v]=4*X.start,Fe[O-v]=X.count}return i.multiDrawElementsInstancedWEBGL(r.TRIANGLES,re,0,r.UNSIGNED_INT,we,0,Fe,0,S-v),S}}return ae(A),S},Ue=function(R){if(!Ye)return;let v=X=>r.getUniformLocation(R,X);r.useProgram(R),r.uniform3fv(v("sun"),s.sun),r.uniform4fv(v("lightRect"),s.lightRect),r.uniform1i(v("landlightTex"),te.indexOf("landlight"));let A=v("eye"),S=v("clip"),O=[0,0,0,0,0,0];return X=>(r.useProgram(R),r.disable(r.CULL_FACE),r.uniform3fv(A,X.eye),r.uniformMatrix4fv(S,!1,X.clip),Ye.draw({eye:[X.eye[0],-X.eye[2],X.eye[1]],pixelsPerMetreAtOne:r.drawingBufferHeight/(2*vt),visible($,Z,W,J){return O[0]=$-J,O[1]=W-J,O[2]=-Z-J,O[3]=$+J,O[4]=W+J,O[5]=-Z+J,ot(O,X)}}))},ue=function(R,v,A){let S=Z=>r.deleteProgram(Z),O=(Z,W)=>{if(!A)return()=>p(He(r,Z,W),S);let J=p(r.createProgram(),S,A);return on(r,J,Z,W)},X=["mirror",...Ft].map(Z=>({pass:Z,ready:O(Z,Go(Z,c,m,b,R,v,!!et))})),$=Ye&&O("square",Oo(R));return()=>({steps:X.map(({pass:W,ready:J})=>{let N=J(),j=Ee=>r.getUniformLocation(N,Ee);return r.useProgram(N),te.forEach((Ee,Ve)=>{r.uniform1i(j(`${Ee}Tex`),Ve)}),r.uniform1i(j("mirrorTex"),te.length),et&&r.uniform1i(j("squareMap"),te.length),R&&dn(r,N),r.uniform3fv(j("sun"),s.sun),r.uniform4fv(j("lightRect"),s.lightRect),r.uniform4fv(j("covering"),jo(s.cover)),{pass:W,program:N,hasMirror:j("hasMirror"),clip:j("clip"),eye:j("eye"),forward:j("forwardAxis"),up:j("upAxis"),right:j("rightAxis"),time:j("time"),soot:j("soot"),regions:j("visitorTile[0]"),silhouettes:j("silhouettes")}}),drawSquare:$&&Ue($())})},Ne=function(R,v){let A=R.maps.map((X,$)=>{let Z=$===R.maps.length-1,W=Z?te.indexOf("clouds"):fn+$,J=p(r.createTexture(),j=>r.deleteTexture(j),v);r.activeTexture(r.TEXTURE0+W);let N=r.TEXTURE_2D;return r.bindTexture(N,J),r.texImage2D(N,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,X),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(N,r.TEXTURE_WRAP_S,Z?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(N,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.generateMipmap(N),u&&$<2&&r.texParameterf(N,u.name,u.value),{unit:W,texture:J}}),S=R.garden,O=ue(!0,!!S,v);return()=>{let X=S&&Wo(r,s,S,p,b),$=S?.skip,Z=$?s.draws.filter(W=>!$.has(W.offset)||W.pass!=="masonry"&&W.pass!=="grove"):s.draws;return{textures:A,draws:Z,drawGarden:X,post:yo(r,p,b),...O()}}},De=function(){Ce=!1,ze=void 0,r.bindFramebuffer(r.FRAMEBUFFER,null);for(let R of h.splice(se).reverse())R();r.getError()},Le=function(R){let v=R();tt(),ze=v,Ce=!0},tt=function(){r.finish();let R=r.getError();if(R!==r.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${R}.`)},Lt=function(R,v){let A=Ln(R,a.width/a.height),S=Ce?ze:void 0,O=S?.steps??kr,X=S?.post.prepare()??null,$=Sn(S?.draws??s.draws,A,$o(A.eye,Rt,pt)),Z=$.mirror.length>0;r.disable(r.CULL_FACE);let W=!1;for(let[N,j]of Pe.entries())r.activeTexture(r.TEXTURE0+N),r.bindTexture(m&&te[N]==="reflection"?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,j);r.activeTexture(r.TEXTURE0+te.length),r.bindTexture(r.TEXTURE_2D,_e),S?.textures.forEach(({texture:N,unit:j})=>{r.activeTexture(r.TEXTURE0+j),r.bindTexture(r.TEXTURE_2D,N)});let J=S?.drawGarden?.shadows(A,v)??0;r.bindVertexArray(I),r.bindBuffer(r.ARRAY_BUFFER,H),_=-1;for(let N of O){N.pass==="mirror"&&Z&&(r.bindFramebuffer(r.FRAMEBUFFER,ye),r.viewport(0,0,at.width,at.height),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT)),N.pass===Ft[0]&&(r.bindFramebuffer(r.FRAMEBUFFER,X),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT));let j=$[N.pass];if(!j.length)continue;et&&(N.pass==="land"||N.pass==="meadow"||N.pass==="water")&&(r.activeTexture(r.TEXTURE0+te.length),r.bindTexture(r.TEXTURE_2D,N.pass==="water"?_e:et)),r.useProgram(N.program),N.pass==="land"&&S?.drawGarden?.land(N.regions,N.silhouettes),N.hasMirror&&r.uniform1i(N.hasMirror,Number(Z)),r.uniform3fv(N.eye,A.eye),r.uniformMatrix4fv(N.clip,!1,A.clip),r.uniform3fv(N.forward,A.forward),r.uniform3fv(N.up,A.up),r.uniform3fv(N.right,A.right),r.uniform1f(N.time,v);let Ee=-1;for(let Ve=0;Ve<j.length;){let fe=j[Ve];N.soot&&Ee!==(fe.soot??0)&&(Ee=fe.soot??0,r.uniform1f(N.soot,Ee));let Oe=fe.cull==="back";W!==Oe&&(Oe?r.enable(r.CULL_FACE):r.disable(r.CULL_FACE),W=Oe),Ve=Xe(j,Ve),J++}}return S?.drawGarden&&(J+=S.drawGarden.render(A,v)),J+=(S?.drawSquare??qt)?.(A)??0,S&&(S.post.draw(A,s.sun),J++),g.mark(),J};var w=P,T=Y,D=ae,F=Xe,M=Ue,U=ue,k=Ne,E=De,L=Le,C=tt,V=Lt;let I=p(r.createVertexArray(),R=>r.deleteVertexArray(R));r.bindVertexArray(I),x(r.ELEMENT_ARRAY_BUFFER,l.indices),P(0,l.xyz,3,r.FLOAT,!1),P(1,l.normals,4,r.BYTE,!1),P(2,l.paint,4,r.UNSIGNED_BYTE,!0),P(3,l.uv,2,r.UNSIGNED_SHORT,!0);let H=x(r.ARRAY_BUFFER,l.instances),Q=m?4:2,be=Q*16,_=-1;for(let R=4;R<4+Q;R++)r.enableVertexAttribArray(R),r.vertexAttribDivisor(R,1);r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1);let re=new Int32Array(s.draws.length),we=new Int32Array(s.draws.length),Fe=new Int32Array(s.draws.length),Pe=te.map((R,v)=>{let A=Co[R],S=!rt(R),O=S?n.get(R):void 0,X=O?.texture??r.createTexture();if(!X)throw new Error("Не хватило памяти для материалов квартала.");let $=O??{texture:X,users:0};if(S&&!O&&n.set(R,$),$.users++,h.push(()=>{--$.users===0&&(S&&n.delete(R),r.deleteTexture(X))}),O||m&&(R==="reflection"||R==="walls"))return X;let Z=d[R];if(!Z)throw new Error("Пропущен материал квартала.");let W=r.TEXTURE_2D;return r.activeTexture(r.TEXTURE0+v),r.bindTexture(W,X),R==="walls"?r.texImage2D(W,0,r.RG8,r.RG,r.UNSIGNED_BYTE,Z):r.texImage2D(W,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,Z),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(W,r.TEXTURE_MIN_FILTER,A.mips?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(W,r.TEXTURE_WRAP_S,A.repeat||R==="clouds"||R==="reflection"?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(W,r.TEXTURE_WRAP_T,A.repeat?r.REPEAT:r.CLAMP_TO_EDGE),A.mips&&!(f&&R==="landlight")&&r.generateMipmap(W),u&&(R==="soil"||R==="grass")&&r.texParameterf(W,u.name,u.value),X}),ye=p(r.createFramebuffer(),R=>r.deleteFramebuffer(R)),_e=p(r.createTexture(),R=>r.deleteTexture(R)),ke=p(r.createRenderbuffer(),R=>r.deleteRenderbuffer(R));r.bindFramebuffer(r.FRAMEBUFFER,ye),r.activeTexture(r.TEXTURE0+te.length),r.bindTexture(r.TEXTURE_2D,_e),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,at.width,at.height);for(let R of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,R,r.CLAMP_TO_EDGE);for(let R of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,R,r.LINEAR);if(r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,_e,0),r.bindRenderbuffer(r.RENDERBUFFER,ke),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,at.width,at.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,ke),r.bindRenderbuffer(r.RENDERBUFFER,null),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");r.bindFramebuffer(r.FRAMEBUFFER,null);let et=f&&p(ko(r,f.field),R=>r.deleteTexture(R)),Ye=f&&p(new yr(r,f.terrain,f.field,f.fixtures,b),R=>R.dispose()),{steps:kr,drawSquare:qt}=ue(!1,!1)();Ye&&Ho(r,s,Pe[te.indexOf("landlight")],d.landlight,Ye);let se=h.length,ze,Ce=!1;async function Wt(R,v){if(ze)return;let A=[];try{let S=Ne(R,v?A:void 0);if(v){let O=mn(r);try{O.mark(),await O.waitForFrame(v),v.throwIfAborted()}finally{O.clear()}h.push(...A),A.length=0}Le(S)}catch(S){throw v?.aborted||De(),S}finally{for(let S of A.reverse())S()}}r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.disable(r.CULL_FACE),r.cullFace(r.BACK),r.frontFace(r.CCW),r.disable(r.BLEND),r.clearColor(0,0,0,0),m&&Xo(r,s,Pe,jo(s.cover),b,ae);let Rt=s.barriers.flatMap(R=>"points"in R&&R.opaque?R.opaque:[]),pt=f?Yo(s,l):[];return o&&Le(Ne(o)),{render:Lt,dispose:y,finish:tt,available:g.available,waitForFrame:g.waitForFrame,install:Wt,detailed:()=>!!ze,discardDetail:De,setQuality(R){Ce=R&&!!ze}}}catch(I){throw y(),I}}function hn(e){e.draw.dispose(),e.cover.close()}function dt(e,t){let n=Dn(e,t);if(n.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:n.world,message:n.kind==="moved"?fo(n.reason,n.world):""}}function ai(e,t,n,o,r){if(n&&n.world!==o.world)return{...dt(e,n),restored:!0};let a=dt(e,Kt(r)).world;if(n){if(Ir(n,a))return{world:new zt(e,n),message:"",restored:!0};if(t&&Ir(n,{year:e.year,ground:new it(e.heights,e.bounds,t.surveyed)}))return{...dt(e,n),restored:!0}}return{world:a,message:n?"Сохранённая позиция недоступна. Вы у начала маршрута.":"",restored:!1}}function Jo(e,t){let n=new Map,o=new cr,{canvas:r,slow:a}=e;async function c(i,u,l,d){let s=await uo(t,i,u,l,m=>n.has(m),o),f;try{u.throwIfAborted();let{world:m,message:b,restored:h}=d(s.scene,s.square);l(87);try{f=Zo(e,s,n)}catch(g){throw Ge(g,"RENDER","gpu")}return{visit:{world:m,draw:f,scene:s.scene,cover:co(s),slow:a},message:b,restored:h}}catch(m){f?.dispose();for(let b of Object.values(s.images))b.close();throw m}}return{initial(i,u,l){return c(i?.year??$e,u,l,(d,s)=>ai(d,s,i,t,r.clientWidth/r.clientHeight))},change(i,u,l,d){return c(i,l,d,s=>dt(s,u))}}}var Qo=["ultra-surface.webp","ultra-nrm.webp"],ea=["ultra-botany.webp","ultra-light.webp"],ta="ultra-garden.bin.gz",bn="garden.mp3",Fl=[...Qo,...ea,"ultra-sky.webp",ta,bn];function ii(e){z(e.byteLength>=24,"длина файла сада");let t=4+new DataView(e).getUint32(0,!0);z(t>4&&t<256*1024&&t+16<e.byteLength,"таблица сада");let n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t-4)));z(n&&Array.isArray(n.skip)&&n.skip.length<=128&&n.skip.every(a=>typeof a=="number"&&Number.isSafeInteger(a)&&a>0)&&typeof n.selection=="string"&&/^[a-f0-9]{64}$/.test(n.selection)&&Array.isArray(n.draws)&&n.draws.length>0&&n.draws.length<=2048&&n.draws.every(a=>bt(a)&&(!("actor"in a)||typeof a.actor=="number"&&Number.isInteger(a.actor)&&a.actor>=0&&a.actor<mr&&a.count===1)&&(!("fade"in a)||typeof a.fade=="number"&&a.fade>=1&&a.fade<=54)),"группы сада");let o=e.slice(t);return{mesh:gt(o,{draws:n.draws,byteLength:o.byteLength}),skip:new Set(n.skip),draws:n.draws,selection:n.selection}}async function Tr(e,t){let n=G[e],o=await lr(e,n.sha256,n.bytes,t);return ut(o,n,e)}async function ra(e,t){let n=new AbortController,o=AbortSignal.any([t,n.signal]),r=[],a=[...Qo,...e===1911?ea:[],"ultra-sky.webp"];async function c(l,d){let s=new Blob([await Tr(l,o)],{type:"image/webp"}),f=await createImageBitmap(s,{premultiplyAlpha:l==="ultra-botany.webp"?"premultiply":"none",colorSpaceConversion:"none"}),m=l==="ultra-sky.webp";if(o.aborted||f.width!==(m?4096:2048)||f.height!==(m?1024:2048))throw f.close(),o.throwIfAborted(),new Error("Неверный размер карты детализации.");r[d]=f}let i={maps:r};async function u(){if(e===1911){let l=await Tr(ta,o),d=await ir(l,12*1024*1024);o.throwIfAborted(),i.garden=ii(d)}}try{return await Promise.all([...a.map(c),u()]),o.throwIfAborted(),i}catch(l){throw n.abort(),r.forEach(d=>d.close()),l}}var na="yaroslavl-walk.graphics.v1";function si(){let e=new URLSearchParams(location.search).get("quality");if(e==="ultra"||e==="standard")return e==="ultra";try{let t=localStorage.getItem(na);if(t)return t==="ultra"}catch{}return!1}function oa(e,t){let n=si(),o=!1,r=null;function a(){e.setAttribute("aria-pressed",String(o)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем детальные материалы…":o?"Вернуть обычную графику (U)":"Включить улучшенную графику (U)"}function c(){r?.controller.abort(),r?.frameSettled?.(),r=null,a()}function i(s,f){s.draw.setQuality(f),t.paint(s)}function u(s){o=n=!1;try{s.draw.detailed()&&s.draw.discardDetail(),i(s,!1),s.draw.finish(),t.report("Не удалось включить «Ультра». Обычная графика доступна.")}catch(f){t.failed(f)}a()}async function l(s=t.current(),f=!1){if(c(),!s||!n&&!s.draw.detailed())return;let m={controller:new AbortController};try{if(n&&!s.draw.detailed()){r=m,a();let g=AbortSignal.any([m.controller.signal,AbortSignal.timeout(45e3)]),y=f?new Promise(x=>{m.frameSettled=x}):void 0,p=await ra(s.world.year,g).finally(()=>y);try{if(f&&await ft(g),g.throwIfAborted(),t.current()?.draw!==s.draw)return;await s.draw.install(p,f?g:void 0)}finally{p.maps.forEach(x=>x.close())}}let b=t.current();if(m.controller.signal.aborted||!b||b.draw!==s.draw)return;let h=n;if(i(b,h),f&&(m.confirming=!0,await b.draw.waitForFrame(m.controller.signal)),m.controller.signal.aborted||t.current()?.draw!==s.draw)return;b.draw.finish(),o=h}catch{let b=t.current();!m.controller.signal.aborted&&b&&b.draw===s.draw&&u(b)}finally{r===m&&(r=null),a()}}function d(){if(t.current()){n=!n;try{localStorage.setItem(na,n?"ultra":"standard")}catch{}l()}}return e.addEventListener("click",d),{toggle:d,active:()=>o,confirming:()=>!!r?.confirming,recover(s){return!o&&!r?.confirming||!s.draw.detailed()||t.current()?.draw!==s.draw?!1:(c(),o=n=!1,s.draw.discardDetail(),a(),t.report("Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой."),!0)},reset(s=!1){c(),s&&(n=!1),o=!1,a()},prepare(s){n&&l(s,!0)},enter(){if(r?.frameSettled){r.frameSettled(),r.frameSettled=void 0;return}c(),o=!1,a(),n&&l()}}}var Gt=[[775,379],[765,378],[766,366],[753.45,359.15]];var aa=32,mt=128;function Mr(e){let t=1-e,n=o=>t*t*t*Gt[0][o]+3*t*t*e*Gt[1][o]+3*t*e*e*Gt[2][o]+e*e*e*Gt[3][o];return{x:n(0),z:n(1)}}var Qe=[0];for(let e=1;e<=mt;e++){let t=Mr((e-1)/mt),n=Mr(e/mt);Qe.push(Qe[e-1]+Math.hypot(t.x-n.x,t.z-n.z))}var li=Qe[mt];function ui(e,t,n){let o=Math.max(0,Math.min(1,(e-t)/(n-t)));return o*o*(3-2*o)}function fi(e){let o=Math.max(0,Math.min(21.6,e-.7)),r=21.6-1.4,a=o<1.4?o*o/(2*1.4):o>r?r-(21.6-o)**2/(2*1.4):o-1.4*.5;return li*a/r}function gn(e){let t=fi(e),n=1;for(;n<mt&&Qe[n]<t;)n++;let o=(t-Qe[n-1])/(Qe[n]-Qe[n-1]),r=(i,u)=>ui(e,i,u),a=-52-47*r(.45,4.72)+50*r(4.72,9.3)+13*r(9.3,13.2)-18*r(13.2,21.8)-151*r(23.1,31.25),c=8.5+5*r(.25,2.1)-23*r(2.1,5.1)+24*r(5.1,9.8)-5*r(9.8,13.4)+27*r(13.4,22.7)-35*r(23,28.5);return{...Mr((n-1+o)/mt),yaw:Math.atan2(Math.sin(a*me),Math.cos(a*me)),pitch:c*me}}var Ar=class{#e=0;advance(t,n){let o=Math.max(0,Math.min(n,Dr));if(!o)return!0;this.#e=Math.min(aa,this.#e+o);let r=gn(this.#e),a=t.pose,c=(r.x-a.x)/(o*Zt),i=(r.z-a.z)/(o*Zt),u=Math.cos(a.yaw),l=Math.sin(a.yaw);t.step({side:c*u+i*l,straight:c*l-i*u,turn:0,tilt:0},o),t.look(r.yaw-a.yaw,r.pitch-a.pitch);let d=t.pose;return Math.hypot(d.x-r.x,d.z-r.z)<.025&&this.#e<aa}},di=Qe.map((e,t)=>Mr(t/mt));function ia(e,t){return di.some(n=>(n.x-e)**2+(n.z-t)**2<.46)}var sa=32,ca={walk:.755,run:1.45};function mi(e,t){if(t.duration<37.95||t.duration>38.1)throw new Error("Неверная длина звуковой дорожки.");let n=e.createGain();n.gain.value=0,n.connect(e.destination);let o=e.createBufferSource();o.buffer=t,o.loop=!0,o.loopEnd=sa,o.connect(n),o.start();let r=0;return{active(a,c=e.currentTime){n.gain.cancelScheduledValues(c),n.gain.setTargetAtTime(a?.82:0,c,a?.12:.025)},footstep(a,c=e.currentTime){let i=e.createBufferSource(),u=e.createBiquadFilter(),l=e.createGain(),d=e.createStereoPanner(),s=(r*7+1)%11;i.buffer=t,i.playbackRate.value=.93+.121*(r*23%17)/17,d.pan.value=r%2?.115:-.115,u.type="lowpass",u.frequency.value=a?1260:8900,u.Q.value=.36,l.gain.value=(a?.235:.39)*(.87+r*5%9*.026),i.connect(u).connect(d).connect(l).connect(n),i.start(c,sa+.5+s*.5,.435),r++}}}function pi(e,t,n){let{x:o,z:r}=t.world.pose;if(n&&t.world.year===1911&&ia(o,r))return!1;let[a,c,i]=t.scene.cover;e.drawImage(t.cover,Math.round((o-a)/i),Math.round((r-c)/i),1,1,0,0,1,1);let[u,l]=e.getImageData(0,0,1,1).data;return l>u+2}function la(e,t){let n,o,r,a=null,c=!1,i=!1,u=0;function l(){e.setAttribute("aria-pressed",String(i)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем звуки сада…":i?"Выключить звук (V)":"Включить звуки прогулки (V)",o?.active(i&&c)}async function d(){if(r||i){r?.abort(),r=void 0,i=!1,l();return}let s=new AbortController;r=s,l();try{if(n??=new AudioContext,await n.resume(),s.signal.throwIfAborted(),!o){let f=AbortSignal.any([s.signal,AbortSignal.timeout(3e4)]),m=await Tr(bn,f),b=await n.decodeAudioData(m);f.throwIfAborted();let h=document.createElement("canvas");h.width=h.height=1,a=h.getContext("2d",{willReadFrequently:!0}),o=mi(n,b)}i=!0}catch{s.signal.aborted||t("Звук недоступен. Прогулку можно продолжить без звука.")}finally{r===s&&(r=void 0,l())}}return e.addEventListener("click",()=>{d()}),{toggle:d,play(s){c=s,u=0,o?.active(c&&i)},walk(s,f,m,b){!i||!c||!o||f<=0||f>ca[m]||(u+=f/ca[m],!(u<1)&&(u-=1,o.footstep(!!a&&pi(a,s,b))))}}}var ua=45e3,fa="#lyceum-1911",da="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function Re(e,t){e.textContent!==t&&(e.textContent=t),e.hidden=t.length===0}function hi(e,t,n,o){let r=e.clientWidth||1,a=e.clientHeight||1,c=matchMedia("(pointer:coarse)").matches,i=t?n?512*288:c?1280*720:1920*1080:n||c?1920*1080:2880*1620,u=Math.min(4096/Math.max(r,a),Math.sqrt(i/(r*a)),Math.max(1,devicePixelRatio)*(t?1:1.55)),l=Math.max(1,Math.round(r*u*o)),d=Math.max(1,Math.round(a*u*o));e.width!==l&&(e.width=l),e.height!==d&&(e.height=d)}function ma(){let e=En("yaroslavl-walk"),t=!1,n="capabilities",o=B("#view"),r=B("#details"),a=B("#progress"),c=B("#begin"),i=B("#screen"),u=B("#hint"),l=B("#notice"),d=B("#needle"),s=B("#menu"),f=B("#top"),m=B("#commands"),b=B("#walk"),h=B("#retry"),g=B("#feedback"),y=B("#again"),p=null,x,w,T,D=!1,F=!0,M=!1,U=0,k=0,E="loading",L=0,C=0,V=0,I=-1e4,P=0,H=!1,Q=!1,be=!1,_=null,Y="",ae=!1,re=new Er,we=matchMedia("(pointer:coarse)"),Fe=0,Xe=matchMedia("(prefers-reduced-motion: reduce)"),Pe=B("#tour"),ye,_e=la(B("#sound"),ue),ke=oa(B("#quality"),{current:()=>p?.current,paint:v=>De(v,H&&E==="walking"),failed:Le,report:ue});function et(v){Pe.hidden=v!==1911,ye=void 0,ke.enter()}function Ye(){return E==="walking"&&!r.open&&!se.dialog.open&&p?p.current.world:null}function Ue(){!p||!w||(w.save(p.current.world)||Re(B("#storage"),da),M=!1,U=performance.now())}function ue(v,A){clearTimeout(k),T=A,y.hidden=!A,B("#feedback-check").hidden=!A,g.hidden=!v,B("#message").textContent=v,v&&!A&&(k=window.setTimeout(()=>ue(""),7600))}function kr(){_e.play(!1),Ce.clear(),cancelAnimationFrame(L),L=0,Re(u,""),Re(l,""),E==="walking"&&Ue(),ue("")}function qt(){if(p){if(E!=="walking"){se.menu.focus({preventScroll:!0});return}_e.play(!0),o.focus({preventScroll:!0}),C=performance.now(),re.reset(),Fe=0,I=-1e4,be=H,Q=!1,H=!1,Re(l,p.current.world.notice),L=requestAnimationFrame(Wt)}}let se=po({available:()=>!!p&&!r.open,freeze:kr,select(v){p&&p.pending!==v&&(se.progress(v),p.select(v))},cancel:()=>p?.cancel(),resume:qt});function ze(v){Re(u,v),P=performance.now()+4900}let Ce=Vn(o,B("#joystick"),B("#run"),{active:Ye,pause:Rt,map:()=>pt(!0),hint:ze});function Ne(v){let A=v==="walking";E=v,document.body.dataset.mode=v,s.hidden=f.hidden=m.hidden=A,b.hidden=!A,B("#actions").hidden=v!=="ready"&&v!=="paused",B("#failure").hidden=v!=="error",B("#loading").hidden=v!=="loading",B("#begin span").textContent=v==="paused"||D?"Продолжить":"Начать прогулку",se.menu.disabled=v==="loading"||v==="error",B("#about").hidden=v==="loading"||v==="error",o.tabIndex=A?0:-1,A||(_e.play(!1),Ce.clear(),Re(l,""),Re(u,""),cancelAnimationFrame(L),L=0)}function De(v,A){hi(o,A,v.slow,A&&ke.active()&&!v.slow?re.factor:1);let S=v.world.pose;try{v.draw.render(S,V)}catch(O){if(ae||!ke.recover(v))throw O;v.draw.render(S,V),v.draw.finish()}d.style.transform=`rotate(${-S.yaw}rad)`,E==="walking"&&Re(l,v.world.notice)}function Le(v){ke.reset(ae),ye=void 0,_?.abort(),_=null,p?.dispose(),p=null,se.close(),ue(""),r.open&&r.close(),Ne("error");let A=Ge(v,n==="fetch"||n==="manifest"?"DATA":"RENDER",n);t=A.code==="HTTP_410",h.textContent=t?"Обновить страницу":"Повторить",B("#reason").textContent=e.fail(A),h.focus({preventScroll:!0})}function Wt(v){L=0;let A=p?.current;if(!(!A||!Ye()))try{let S=Math.max(0,(v-C)/1e3);C=v;let O=A.world.pose,X=Ce.advance(A.world,S),$=X.moving;ye&&($?(ye=void 0,Re(u,"")):(ye.advance(A.world,S)||(ye=void 0,ze("Теперь можно идти в любую сторону")),$=!0));let Z=A.world.pose;_e.walk(A,Math.hypot(Z.x-O.x,Z.z-O.z),X.gait,ke.active()),$&&(!g.hidden&&!T&&ue(""),I=v,Q=!0,M=!0),M&&(v-I>400||v-U>=2e3)&&Ue();let W=Q||v-I<(A.slow?620:190),J=!A.slow&&!Xe.matches&&(A.world.pose.x>780||ke.active());!Xe.matches&&(!A.slow||W)&&(V+=Math.min(.24,S)),P<v&&!u.hidden&&Re(u,""),be||=$||W!==H||J;let N=ke.active()&&!A.slow,j=we.matches||!W?30:60,Ee=!N||!J||W&&!H||v-Fe>=1e3/j-1.6;be&&Ee&&!ke.confirming()&&A.draw.available()&&(N&&(W||J)&&re.frame(v,j),Fe=v,De(A,W||J),Q=!1,H=W,be=!1),L=requestAnimationFrame(Wt)}catch(S){Le(S)}}function tt(){if(!p||E!=="ready"&&E!=="paused"||r.open||se.dialog.open)return;let v=E==="ready";Ce.clear(),F=!1,Ue(),v&&Y&&Y===location.hash&&(history.replaceState(null,"",location.pathname+location.search),Y=""),Ne("walking"),qt(),v&&!ye&&ze(matchMedia("(pointer:coarse)").matches?"Слева — движение, справа — обзор":"Щёлкните по сцене для обзора мышью")}function Rt(){se.cancel();let v=p?.current;if(!(E!=="walking"||!v)){Ue(),Ne("paused"),c.focus({preventScroll:!0});try{De(v,!1)}catch(A){Le(A)}}}function pt(v){if(!p||r.open||se.dialog.open)return;Rt();let A=p?.current;if(A){if(B("#history").hidden=v,B("#district").hidden=!v,B("#dialogTitle").textContent=v?"Карта квартала":"О реконструкции",v){let S=nn(x,A.world.year),O=B("#mapStatus");Re(O,""),go(B("#plan"),A.scene,A.cover,A.world.pose,S),bo(B("#stops"),S,A.world.year,X=>{if(!(!r.open||!p||p.current!==A))try{let $=dt(A.scene,X);if(!p.reposition($.world)){Re(O,"Не удалось показать это место. Вы остались в прежней точке.");return}ye=void 0,r.close(),tt(),ue($.message)}catch($){Le($)}})}r.showModal(),r.scrollTop=0}}async function Lt(){if(_||p)return;if(ae){B("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),n="capabilities";let v=new AbortController;_=v,Ne("loading"),a.value=0;let A=window.setTimeout(()=>v.abort(new DOMException("timeout","TimeoutError")),ua),S=null;try{let O=Ko(o);n="manifest",e.stage(n);let X=await lo(v.signal);v.signal.throwIfAborted(),x=X,se.configure(X),w=new Jt(X);let $=w.read();Re(B("#storage"),$.kind==="unavailable"?da:"");let Z=location.hash===fa,W=!Z&&$.kind==="candidate"?$.data:void 0,J=Jo(O,X);a.value=7;let N=Zr(location.hash)??ho(X,location.hash);Y=N||Z?location.hash:"";let j=fe=>{_===v&&(a.value=fe)};n="fetch",e.scene(N?.year??W?.year??$e,!N&&!!W);let Ee=N?await J.change(N.year,N.view,v.signal,j):await J.initial(W,v.signal,j);S=Ee.visit,v.signal.throwIfAborted(),D=!!Ee.restored,F=!N&&!D,n="firstFrame",e.stage(n),De(S,!1);let Ve=wt(S.world.year);Ve?ke.prepare(S):S.draw.finish(),a.value=96,await document.fonts.ready;do await ft(v.signal),v.signal.throwIfAborted();while(!S.draw.available());if(Ve&&S.draw.finish(),O.gl.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene(S.world.year,D),e.ready(S.world.year),n="ready",p=new ur(S,{prepare(fe,Oe,Ht){if(!AbortSignal.timeout)throw new ne("ABORT_TIMEOUT","capabilities");let yn=AbortSignal.any([Ht,AbortSignal.timeout(ua)]);return J.change(fe,Oe,yn,pa=>{yn.aborted||se.progress(fe,pa)})},nextFrame:ft,paint(fe){De(fe,!1),fe.draw.finish()},release:hn,commit(fe,Oe){F=!1,H=!1,e.ready(fe.world.year),se.update(fe.world.year),et(fe.world.year),Ue(),se.close(),ue(Oe)},failed(fe,Oe){se.close();let Ht=Ge(Oe,"DATA","fetch");t=Ht.code==="HTTP_410",y.textContent=t?"Обновить страницу":"Повторить",ue(`Не удалось открыть ${fe} год. ${e.fail(Ht,fe)}`,fe)}}),se.update(S.world.year),S=null,N?ue(Ee.message||N.name):$.kind==="invalid"?ue("Сохранение повреждено или устарело. Вы у начала маршрута."):ue(Ee.message),a.value=100,Ne("ready"),et(p.current.world.year)}catch(O){S&&hn(S),_===v&&Le(v.signal.aborted?Ge(O,"TIMEOUT",n):O)}finally{clearTimeout(A),_===v&&(_=null)}}Pe.addEventListener("click",()=>{if(!(!p||p.current.world.year!==1911||se.dialog.open||r.open))try{let{world:v}=dt(p.current.scene,gn(0)),A=V;if(V=0,!p.reposition(v)){V=A,ue("Не удалось начать маршрут. Вы остались в прежней точке.");return}ye=new Ar,ue(""),tt(),ze("Начните идти или осмотритесь, чтобы взять управление")}catch(v){Le(v)}}),document.addEventListener("keydown",v=>{!p||r.open||se.dialog.open||v.repeat||v.ctrlKey||v.altKey||v.metaKey||v.shiftKey||(v.code==="KeyU"&&(v.preventDefault(),ke.toggle()),v.code==="KeyV"&&(v.preventDefault(),_e.toggle()))}),c.addEventListener("click",tt),h.addEventListener("click",()=>t?location.reload():void Lt()),B("#pause").addEventListener("click",Rt),B("#map").addEventListener("click",()=>pt(!0)),B("#quickMap").addEventListener("click",()=>pt(!0)),B("#about").addEventListener("click",()=>pt(!1)),B("#close").addEventListener("click",()=>r.close()),rn(r,()=>r.close()),B("#dismiss").addEventListener("click",()=>ue("")),y.addEventListener("click",()=>{t?location.reload():T&&se.select(T)}),i.hidden=!document.fullscreenEnabled,i.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{i.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let v=!!document.fullscreenElement,A=v?"Выйти из полноэкранного режима":"На весь экран";i.title=A,i.setAttribute("aria-label",A),B("#screen use").setAttribute("href",v?"#shrink":"#expand")}),o.addEventListener("webglcontextlost",v=>{v.preventDefault(),ae=!0,Le(new ne("CONTEXT_LOST","gpu"))}),o.addEventListener("webglcontextrestored",()=>{ae=!1,B("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let R=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(R),R=requestAnimationFrame(()=>{let v=p?.current;if(v)try{if(E==="ready"&&F&&!se.dialog.open){let A=Kt(o.clientWidth/o.clientHeight),S=v.world.pose;v.world.look(A.yaw-S.yaw,A.pitch-S.pitch)}De(v,H&&E==="walking")}catch(A){Le(A)}})}),window.addEventListener("hashchange",()=>{location.hash!==fa&&!Zr(location.hash)||(E==="walking"&&Ue(),location.reload())}),Lt(),()=>p?.current.world}ma();
