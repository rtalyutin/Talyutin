var V={"ultra-surface.webp":{bytes:1647342,sha256:"75b1e76063816531a434e4c1ca20bfe6c094c740a67afafde760b88147201580"},"ultra-nrm.webp":{bytes:2269122,sha256:"2fff41568e3024b76e0ae1cafbf010a760ab042b128aa15315a697ba43fc730b"},"ultra-botany.webp":{bytes:338728,sha256:"cd4142e565f381a16e70e1817bb3207806a2b5e35f62703700c3646b44324f65"},"ultra-light.webp":{bytes:461830,sha256:"c6374fb127593b1e912d0ef074f2d2b8230649860dd5b6ad2b9f9803f0eedc23"},"ultra-sky.webp":{bytes:245658,sha256:"1a4a6394903b736ec2ba3fd20f53ae9eb5ee2e9ee0fb793395e88752f57cfc97"},"ultra-garden.bin.gz":{bytes:3643848,sha256:"1c0c0cad5bf4f12129064a5f7422a0c1edbba60db8f1930b99d6a26e5d1293b7"},"garden.mp3":{bytes:609009,sha256:"aa8e0a75e8ac276a70f0dbf9f9adfa49b4b219e0f7520978b59fe5ae2a38b3b6"}};var sr={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},Eo=Object.keys(sr),K=class extends Error{code;phase;meta;constructor(t,n,o={},r=sr[t]){super(r),this.code=t,this.phase=n,this.meta=o}};function Le(e,t,n,o={}){return e instanceof K?(e.meta={...o,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new K("TIMEOUT",n,o):new K(t,n,o)}function cr(e,t,n){let o=e.status,r={asset:t,status:o,expectedVersion:n.slice(0,16)};if(o!==200)throw new K(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",r);if(!e.body)throw new K("FETCH","fetch",r);if(e.headers.get("content-type")?.includes("text/html"))throw new K("MIME","fetch",r);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new K("GZIP_STREAM","unpack",r);return e.body}function lr(e){let t=n=>{throw new K(n,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function ur(e){let t=document.getElementById("launch-help"),n=t?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),r=performance.now(),i=!1,s=null,a=null,u=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let d=t.querySelector("button");d&&(d.hidden=!0);let c=t.querySelector("span");c&&(c.textContent="Долго загружается?")}function l(d,c){let m=c?.meta,f={route:e,build:n,phase:d,code:c?.code??null,asset:m?.asset??null,expectedVersion:m?.expectedVersion??null,status:m?.status??null,elapsedMs:Math.round(performance.now()-r),bytes:m?.bytes??null,year:s,restored:a,firstFrame:i};for(let g of o)g.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(f))}return l("script"),{begin(d){r=performance.now(),i=!1,s=d??null,a=null,t&&(t.hidden=!1),l("capabilities")},stage(d){l(d)},scene(d,c=!1){s=d,a=c,l("fetch")},ready(d){i&&s===d&&!u||(u=!1,i=!0,s=d,t&&(t.hidden=!0),l("ready"))},fail(d,c){u=!0,c!==void 0&&(s=c),l(d.phase,d);let m=d.meta.asset;return d.message+" ["+d.code+(m?" · "+m:"")+"]"}}}var he=[1911,1962,2026],Pe=he[0];function Fe(e){return he.some(t=>t===e)}function Xe(e,t){return typeof e=="number"&&Object.hasOwn(t.calendar,e)}var tt=["masonry","land","grove","meadow","water","sky"],J=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],dr=["cover","reflection","landlight","walls"],Be=e=>dr.some(t=>t===e),Dn=[...J.filter(e=>!Be(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],In=["mesh.bin.gz","scene.json",...dr.map(e=>`${e}.webp`)],Cn=["placements.json.gz","survey.json"];function et(e,t){return e===Pe?t:`${e}-${t}`}function It(e,t){return Be(t)?et(e,`${t}.webp`):`${t}.webp`}var mr=[...Dn,...he.flatMap(e=>In.map(t=>et(e,t)))],Un=[...mr,...he.flatMap(e=>Cn.map(t=>et(e,t)))];function Ct(e,t){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&t==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var Ut="cal-leaves.bin.gz";function Bt(e){return[e.plan,e.ground,Ut,...e.maps,...e.layers]}function fr(e){return e===null||q(e)&&se(e.id)&&Re(e.x)&&Re(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function Bn(e,t){return q(e)&&se(e.terrain,1010,t)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(n=>typeof n=="string"&&/^cal-paint-\d{4}\.webp$/.test(n))&&Re(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(n=>typeof n=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(n))&&new Set(e.layers).size===e.layers.length&&se(e.objects,1,1e4)&&Se(e.selection)&&fr(e.landmark)&&fr(e.belfry)&&typeof e.chambers=="boolean"}function A(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function q(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function se(e,t=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=n}function Re(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function ne(e,t){return Array.isArray(e)&&e.length===t&&e.every(Re)}function Se(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function pr(e){return ne(e,4)&&e[0]<e[2]&&e[1]<e[3]}function hr(e,t="local"){let n=q(e)&&Ct(e.world,e.catalogue);A(q(e)&&e.format===3&&Se(e.baked)&&Se(e.chronology)&&Se(e.release)&&Se(e.world)&&Se(e.catalogue)&&ne(e.years,n?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((u,l,d)=>Number.isInteger(u)&&(!l||u>d[l-1]))&&q(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&q(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&pr(e.zone.bounds)&&q(e.editions)&&Object.keys(e.editions).length===he.length&&q(e.files),"манифест");let o=new Set(t==="web"?mr:Un),r=e.sites;if(e.gardens!==void 0){A(!n&&q(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[u,l,d,c]=e.zone.bounds;for(let[m,f]of Object.entries(e.gardens))A(/^green-[a-z0-9-]{1,48}$/.test(m)&&q(f)&&typeof f.name=="string"&&f.name.trim()!==""&&f.name.length<=180&&se(f.start,1010,2026)&&se(f.end,f.start+1,2027)&&ne(f.view,4)&&f.view[0]>=u&&f.view[0]<=d&&f.view[1]>=l&&f.view[1]<=c&&Math.abs(f.view[2])<=180&&Math.abs(f.view[3])<=60,"точка осмотра сада")}let i=new Set,s=new Set;if(n)A(r===void 0,"предыдущий каталог");else{A(q(r)&&Object.keys(r).length===9,"памятники Стрелки");for(let[u,l]of Object.entries(r))A(/^[a-z0-9-]{1,60}$/.test(u)&&q(l)&&se(l.id)&&!i.has(l.id)&&typeof l.name=="string"&&l.name.trim().length>0&&l.name.length<=240,"запись каталога"),i.add(l.id)}for(let u of e.years){let l=e.calendar[u];if(A(Bn(l,u),`календарь ${u}`),n)A(l.strelka===void 0,"предыдущий календарь");else{let d=l.strelka;A(Array.isArray(d)&&d.length<=i.size&&new Set(d).size===d.length&&d.every(c=>typeof c=="string"&&q(r)&&Object.hasOwn(r,c)&&l.layers.includes(`cal-model-${c}.bin.gz`)),`маршрут ${u}`);for(let c of d)s.add(c)}for(let d of Bt(l))o.add(d)}A(s.size===i.size,"пропуски в маршруте");let a=new Set;for(let u of he){let l=e.editions[u],d=e.calendar[u];A(q(l)&&l.scene===et(u,"scene.json")&&l.geometry===et(u,"mesh.bin.gz")&&q(d)&&l.terrain===d.terrain&&Se(l.light)&&!a.has(l.light),`эпоха ${u}`),a.add(l.light)}for(let u of o){let l=e.files[u];A(q(l)&&Se(l.sha256)&&se(l.bytes,1,16777216),u)}return A(Object.keys(e.files).length===o.size,"набор файлов"),e}function Nt(e,t){return q(e)&&Re(e.x)&&Re(e.z)&&Re(e.pitch)&&e.pitch>0&&se(e.width,2,2048)&&se(e.depth,2,2048)&&e.x<=t[0]&&e.z<=t[1]&&e.x+(e.width-1)*e.pitch>t[2]&&e.z+(e.depth-1)*e.pitch>t[3]&&ne(e.samples,e.width*e.depth)}function Ot(e){if(!q(e)||!se(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&ne(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let o of e.opaque)if(!ne(o,6)||o[4]>=o[5]||Math.hypot(o[0]-o[2],o[1]-o[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,n=e.points;for(let o=0;o<n.length;o++){let r=n[o],i=n[(o+1)%n.length];if(!ne(r,2)||!ne(i,2)||r[0]===i[0]&&r[1]===i[1])return!1;t+=r[0]*i[1]-i[0]*r[1]}return t>1e-5}function We(e){if(!q(e)||"soot"in e&&(!Re(e.soot)||e.soot<0||e.soot>1)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!tt.some(n=>e.pass===n)||!se(e.start,0)||!se(e.length)||e.start%3!==0||e.length%3!==0||!se(e.offset,0)||!se(e.count)||!ne(e.box,6))return!1;let t=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||t[1]<=0)?!1:t[0]<=t[3]&&t[1]<=t[4]&&t[2]<=t[5]}function mt(e,t=Pe){A(q(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===t&&(!("selection"in e)||Se(e.selection))&&(!("probe"in e)||ne(e.probe,3))&&pr(e.bounds)&&se(e.byteLength,16,64*1024*1024),"версия и границы"),A(Nt(e.heights,e.bounds),"рельеф"),A(ne(e.cover,5)&&e.cover[2]>0&&se(e.cover[3],2,4096)&&se(e.cover[4],2,4096)&&ne(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&ne(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),A(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(Ot),"препятствия"),A(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(We),"пакеты геометрии");let n=e.draws;return A(tt.every(o=>n.some(r=>r.pass===o)),"слои квартала"),e}function Ye(e,t){A(e.byteLength===t.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);A(n.getUint32(0,!1)===1498886193,"YW01");let o=n.getUint32(4,!0),r=n.getUint32(8,!0),i=n.getUint32(12,!0);A(o>0&&r>0&&r%3===0&&i>0&&16+o*24+r*4+i*32===e.byteLength,"раскладка буферов");let s=new Float32Array(e,16,o*3),a=new Int8Array(e,16+o*12,o*4),u=new Uint8Array(e,16+o*16,o*4),l=new Uint16Array(e,16+o*20,o*2),d=new Uint32Array(e,16+o*24,r),c=new Float32Array(e,16+o*24+r*4,i*8);for(let m=0;m<s.length;m++)A(Re(s[m]),"координаты");for(let m=3;m<a.length;m+=4)A(a[m]>=0&&a[m]<=17,"материал");for(let m=0;m<d.length;m++)A(d[m]<o,"индексы");for(let m=0;m<c.length;m++)A(Re(c[m])&&(m%8<4||c[m]>0),"экземпляры");for(let m of t.draws)A(m.start+m.length<=r&&m.offset+m.count<=i,"диапазоны");return{xyz:s,normals:a,paint:u,uv:l,indices:d,instances:c}}var le=Math.PI/180,qe=.115,$e=1500,pt=Math.tan(60*le/2);function br(e,t){let{x:n,y:o,z:r,yaw:i,pitch:s}=e,a=Math.cos(i),u=Math.sin(i),l=Math.cos(s),d=Math.sin(s),c=[u*l,d,-a*l],m=[a,0,u],f=[-u*d,l,a*d],g=new Float32Array(16);for(let p=0;p<3;p++)g[p*4]=m[p]/(pt*t),g[p*4+1]=f[p]/pt,g[p*4+2]=c[p]*($e+qe)/($e-qe),g[p*4+3]=c[p],m[p]*=pt*t,f[p]*=pt;return g[14]=-2*qe*$e/($e-qe),{eye:[n,o,r],right:m,up:f,forward:c,clip:g}}function rt(e,t){let n=t.clip,o=t.eye;for(let r=0;r<3;r++)for(let i=-1;i<=1;i+=2){let s=n[3]+i*n[r],a=n[7]+i*n[4+r],u=n[11]+i*n[8+r];if((e[s>0?3:0]-o[0])*s+(e[a>0?4:1]-o[1])*a+(e[u>0?5:2]-o[2])*u+i*n[12+r]<-.05)return!1}return!0}function Ne(e,t){let n=Math.max(e[0]-t[0],0,t[0]-e[3]),o=Math.max(e[2]-t[2],0,t[2]-e[5]);return n*n+o*o}function Nn(e,t,[n,o,r,i,s,a]){let u=r-n,l=i-o,d=u*u+l*l,c=(t[2]-o)*u-(t[0]-n)*l;if(c*c<.4**2*d)return!1;for(let m=0;m<4;m++){let f=e[m&1?3:0],g=e[m&2?5:2],p=(g-o)*u-(f-n)*l;if(c*p>=0)return!1;let h=c/(c-p),b=(t[0]+h*(f-t[0])-n)*u+(t[2]+h*(g-t[2])-o)*l;if(b<=0||b>=d||t[1]+h*(e[1]-t[1])<=s||t[1]+h*(e[4]-t[1])>=a)return!1}return!0}var Oe={width:768,height:432};function gr(e,t,n=[]){let o={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let r of e){let[i,s,a,u,l,d]=r.box;r.pass==="masonry"&&s<0&&l>0&&rt([i,-l,a,u,0,d],t)&&o.mirror.push(r),!(r.pass==="meadow"&&Ne(r.box,t.eye)>54**2)&&(r.pass==="sky"||rt(r.box,t)&&!n.some(c=>Nn(r.box,t.eye,c)))&&o[r.pass].push(r)}o.water.length||(o.mirror.length=0);for(let r of Object.values(o))r.sort((i,s)=>Ne(i.box,t.eye)-Ne(s.box,t.eye));return o}var yr=Array.from({length:12},(e,t)=>{let n=.32/Math.cos(Math.PI/12);return[n*Math.cos(t*Math.PI/6),n*Math.sin(t*Math.PI/6)]}),On=.0075;function we(e,t,n){let o=(t-e.x)/e.pitch,r=(n-e.z)/e.pitch,i=Math.floor(o),s=Math.floor(r);if(!Number.isFinite(o)||!Number.isFinite(r)||i<0||s<0||i+1>=e.width||s+1>=e.depth)return null;let a=o-i,u=r-s,l=s*e.width+i,d=e.samples,c=(1-Math.max(a,u))*d[l]+Math.min(a,u)*d[l+e.width+1]+Math.abs(a-u)*d[l+(a>u?1:e.width)];return Number.isFinite(c)?c:null}function Gn(e,t,n){let o=!1,r=Number.POSITIVE_INFINITY,i=0,s=0,a=e.at(-1);for(let u of e){let l=u[0]-a[0],d=u[1]-a[1];a[1]>n!=u[1]>n&&t<a[0]+l*(n-a[1])/d&&(o=!o);let c=Math.max(0,Math.min(1,((t-a[0])*l+(n-a[1])*d)/(l*l+d*d))),m=t-(a[0]+c*l),f=n-(a[1]+c*d),g=m*m+f*f;g<r&&(r=g,i=m,s=f),a=u}return{inside:o,distance:Math.sqrt(r),dx:i,dz:s,needed:.32}}function Gt(e,t,n){if("points"in e)return Gn(e.points,t,n);let[o,r,i]=e.circle,s=t-o,a=n-r,u=Math.hypot(s,a);return{inside:u<i,distance:u,dx:s,dz:a,needed:.32+i}}function Hn(e){if("circle"in e){let[o,r,i]=e.circle;return[o-i,r-i,o+i,r+i]}let t=e.points.map(o=>o[0]),n=e.points.map(o=>o[1]);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}function xr(e,t){return`${e},${t}`}function ht(e,t,n){return Math.max(t,Math.min(e,n))}var nt=class{grid;area;#e=new Map;constructor(t,n,o){this.grid=t,this.area=n;for(let r of o){let[i,s,a,u]=Hn(r);for(let l=Math.floor((i-.32)/8);l<=Math.floor((a+.32)/8);l++)for(let d=Math.floor((s-.32)/8);d<=Math.floor((u+.32)/8);d++){let c=xr(l,d),m=this.#e.get(c)??[];m.push(r),this.#e.set(c,m)}}}#t(t,n){return this.#e.get(xr(Math.floor(t/8),Math.floor(n/8)))??[]}distanceToEdge(t,n){let[o,r,i,s]=this.area;return Math.min(t-o,n-r,i-t,s-n)-.32}support(t,n){if(this.distanceToEdge(t,n)<-1e-8)return"edge";let o=we(this.grid,t,n);if(o===null)return"unknown";if(o<=.045)return"water";for(let[r,i]of yr){let s=we(this.grid,t+r,n+i);if(s===null)return"unknown";if(s<=.045)return"water";if(Math.abs(s-o)>.347)return"slope"}return{x:t,z:n,level:o}}#r(t,n){let o=this.support(t,n);if(typeof o=="string")return o;for(let r of this.#t(t,n)){let i=Gt(r,t,n);if(i.inside||i.distance<i.needed-1e-7)return"wall"}return o}safe(t,n){let o=this.#r(t,n);return typeof o=="string"?null:o}#n(){let{samples:t,width:n,pitch:o}=this.grid,r=0,i=0,s=-1/0;for(let a=0;a<t.length;a++){let u=t[a];if(!Number.isFinite(u))return null;s=Math.max(s,u),a%n>0&&(r=Math.max(r,Math.abs(u-t[a-1]))),a>=n&&(i=Math.max(i,Math.abs(u-t[a-n])))}return s>.045?Math.hypot(r,i)/o:null}#o(t,n,o,r){for(let a of this.#t(t,n)){let u=Gt(a,t,n);if((u.inside&&"points"in a?-u.distance:u.distance)+o<u.needed-1e-7)return!0}let i=o*r,s=we(this.grid,t,n);if(s===null)return!1;if(s+i<=.045)return!0;for(let[a,u]of yr){let l=we(this.grid,t+a,n+u);if(l!==null&&(l+i<=.045||Math.abs(l-s)>.347+2*i))return!0}return!1}landing(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return{kind:"blocked"};let o=this.#r(t,n);if(typeof o!="string")return{kind:"kept",foot:o};let r=this.#n(),[i,s,a,u]=this.area;if(r===null||a-i<2*.32||u-s<2*.32)return{kind:"blocked"};let l=null,d=1/0,c=(f,g)=>{let p=(f-t)**2+(g-n)**2;if(p>d+1e-10)return!1;let h=this.safe(f,g);return h?((!l||p<d-1e-10||Math.abs(p-d)<=1e-10&&(f<l.x||f===l.x&&g<l.z))&&(l=h,d=p),!0):!1},m=(f,g,p,h)=>{let b=ht(t,f,p),y=ht(n,g,h);if((b-t)**2+(y-n)**2>d+1e-10||c(b,y))return;let E=(f+p)*.5,k=(g+h)*.5,C=Math.hypot(p-f,h-g);if(!this.#o(E,k,C*.5,r)){if(c(E,k),C<=On){c(f,g),c(p,g),c(f,h),c(p,h),c(E,y),c(b,k);return}p-f>=h-g?(t<=E&&m(f,g,E,h),m(E,g,p,h),t>E&&m(f,g,E,h)):(n<=k&&m(f,g,p,k),m(f,k,p,h),n>k&&m(f,g,p,k))}};return m(i+.32,s+.32,a-.32,u-.32),l?{kind:"moved",foot:l,reason:o}:{kind:"blocked"}}#i(t,n,o){let[r,i,s,a]=this.area,u=ht(t.x+n,r+.32,s-.32),l=ht(t.z+o,i+.32,a-.32),d=u!==t.x+n||l!==t.z+o?"edge":null,c;for(let f=0;f<4;f++){let g=!1;for(let p of this.#t(u,l)){let h=Gt(p,u,l);if(h.distance>=h.needed&&!h.inside)continue;if(c=p.id,d="wall",h.inside||h.distance<1e-9)return{...t,limit:d,object:c};let b=(h.needed-h.distance+1e-6)/h.distance;u+=h.dx*b,l+=h.dz*b,g=!0;break}if(!g)break}let m=this.#r(u,l);return typeof m=="string"?{x:t.x,z:t.z,level:t.level,limit:d??m,object:c}:Math.abs(m.level-t.level)>.0625*1.04||Math.hypot(u-t.x,l-t.z)>Math.hypot(n,o)+1e-4?{x:t.x,z:t.z,level:t.level,limit:"slope"}:{...m,limit:d,object:c}}move(t,n,o){let r=Math.hypot(n,o);if(!Number.isFinite(r)||r>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(r/.0625)),s={x:t.x,z:t.z,level:t.level,limit:null};for(let a=0;a<i;a++)s=this.#i(s,n/i,o/i);return s}};var gt={x:775,z:379,yaw:-52*le,pitch:8.5*le};function yt(e){let t=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...gt,yaw:gt.yaw+t*18*le,pitch:gt.pitch-t*4*le}}var xt=2.16,Ht=.24,at=.0021,ot=83*le;function bt(e,t,n,o,r){return Number(e.has(t)||o!==void 0&&e.has(o))-Number(e.has(n)||r!==void 0&&e.has(r))}function wr(e){return{straight:bt(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:bt(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:bt(e,"KeyL","KeyJ"),tilt:bt(e,"KeyI","KeyK")}}function vr(e){return Math.max(-ot,Math.min(ot,e))}var it=class{year;ground;#e;#t;#r;#n=null;#o;constructor(t,n=gt){this.ground=new nt(t.heights,t.bounds,t.barriers);let o=this.ground.safe(n.x,n.z);if(!o||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=t.year,this.#e=o,this.#t=n.yaw,this.#r=vr(n.pitch)}get pose(){let{x:t,z:n,level:o}=this.#e;return{x:t,z:n,y:o+1.7,yaw:this.#t,pitch:this.#r}}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:t,z:n}=this.#e;return this.ground.distanceToEdge(t,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return;let o=this.#t+t;this.#t=Math.atan2(Math.sin(o),Math.cos(o)),this.#r=vr(this.#r+n)}step(t,n){if(!Number.isFinite(n)||n<=0)return;let{side:o,straight:r,turn:i,tilt:s}=t,a=Math.min(n,Ht);if((i||s)&&this.look(i*a*1.52,s*a*1.28),!o&&!r)return;let u=a*xt/Math.max(1,Math.hypot(o,r)),l=Math.sin(this.#t),d=Math.cos(this.#t),c=this.ground.move(this.#e,(l*r+d*o)*u,(-d*r+l*o)*u);this.#e=c,this.#n=c.limit,this.#o=c.object}};function Er(e,t){let o=new nt(e.heights,e.bounds,e.barriers).landing(t.x,t.z);if(o.kind==="blocked")return o;let{x:r,z:i}=o.foot,s=new it(e,{x:r,z:i,yaw:t.yaw,pitch:t.pitch});return{...o,world:s}}var Tr="yaroslavl-walk:strelka";function Ar(e,t){return`terrain/${e.calendar[t].terrain}`}function Mr(e,t){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,o=Ct(n.world,n.catalogue)&&!!t.sites,r=!!t.gardens&&n.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&n.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",[i,s,a,u]=o?[628,205,944,382]:t.zone.bounds,l=(d,c,m)=>typeof d=="number"&&Number.isFinite(d)&&d>=c&&d<=m;return Object.keys(n).length===13&&n.version===1&&(o||r||n.world===t.world&&n.catalogue===t.catalogue)&&n.zone===t.zone.name&&n.coordinates===1&&n.axes===t.zone.axes&&Xe(n.year,t)&&(!o||![1902,1919,2014].includes(n.year))&&n.support===Ar(t,n.year)&&l(n.x,i,a)&&l(n.z,s,u)&&l(n.level,-100,1e3)&&l(n.yaw,-Math.PI,Math.PI)&&l(n.pitch,-ot,ot)}function Xn(e,t){let{x:n,z:o,yaw:r,pitch:i}=e.pose,s=e.ground.safe(n,o);if(!s)throw new Error("Позиция не подтверждена.");let a={version:1,world:t.world,catalogue:t.catalogue,zone:t.zone.name,coordinates:1,axes:t.zone.axes,year:e.year,x:n,z:o,support:Ar(t,e.year),level:s.level,yaw:r,pitch:i};if(!Mr(a,t))throw new Error("Недопустимая позиция.");return a}function kr(e,t){if(t.year!==e.year)return!1;let n=t.ground.safe(e.x,e.z);return n!==null&&Math.abs(n.level-e.level)<1e-5}var vt=class{#e;#t;#r;#n=!1;constructor(t,n=()=>window.localStorage){this.#e=n,this.#t=t}read(){if(this.#n)return{kind:"unavailable"};let t;try{t=this.#e().getItem(Tr)}catch{return this.#n=!0,{kind:"unavailable"}}if(t===null)return{kind:"empty"};if(!t||t.length>2048)return{kind:"invalid"};try{let n=JSON.parse(t);return Mr(n,this.#t)?(this.#r=t,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(t){if(this.#n)return!1;let n=JSON.stringify(Xn(t,this.#t));if(n===this.#r)return!0;try{return this.#e().setItem(Tr,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};function Wn(e,t,n){let o=Math.hypot(e,t),r=Math.min(o,n),i=Math.max(0,(r/n-.13)/(1-.13)),s=o>0?1/o:0;return{x:r*e*s,y:r*t*s,side:i*e*s,straight:-i*t*s}}var Vt={x:0,y:0,side:0,straight:0},Xt=class{#e;#t;#r=1;#n=Vt;get ids(){return[this.#t,this.#e].flatMap(t=>t?[t.id]:[])}get steering(){return this.#n}get stick(){return this.#e}begin(t,n,o){if(this.ids.includes(t.id))return!1;if(t.x<n*.5){if(this.#e||o.radius<=0)return!1;let r=Math.hypot(t.x-o.x,t.y-o.y)<=o.radius*1.64;this.#e=r?{id:t.id,x:o.x,y:o.y}:t,this.#r=o.radius,this.move(t)}else{if(this.#t)return!1;this.#t=t}return!0}move(t){if(this.#e?.id===t.id&&(this.#n=Wn(t.x-this.#e.x,t.y-this.#e.y,this.#r)),this.#t?.id!==t.id)return;let n=t.x-this.#t.x,o=t.y-this.#t.y;if(!(Math.hypot(n,o)<.45))return this.#t=t,{dx:n,dy:o}}end(t){this.#e?.id===t&&(this.#n=Vt,this.#e=void 0),this.#t?.id===t&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#n=Vt}};function Rr(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function Lr(e,t,n){let o=new Xt,r=t.querySelector(".thumb");if(!r)throw new Error("Не найден джойстик.");let i=()=>{let{x:d,y:c}=o.steering;r.style.transform=`translate(${d}px, ${c}px)`,t.toggleAttribute("data-held",!!o.stick),o.stick||t.style.removeProperty("transform")};function s(d){document.body.dataset.touch="true";let c=t.getBoundingClientRect(),m=c.x+c.width/2,f=c.y+c.height/2;if(o.begin(Rr(d),e.clientWidth,{x:m,y:f,radius:c.width*.31})){if(o.stick?.id===d.pointerId){let g=o.stick;t.style.transform=`translate(${g.x-m}px,${g.y-f}px)`,i()}e.setPointerCapture(d.pointerId)}}function a(d){let c=o.move(Rr(d));if(c){let m=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));n(c.dx*m,-c.dy*m*.82)}else o.stick?.id===d.pointerId&&i()}function u(d){let c=o.stick?.id===d.pointerId;o.end(d.pointerId),c&&i()}function l(){let d=o.ids;o.clear(),i();for(let c of d)e.hasPointerCapture(c)&&e.releasePointerCapture(c)}return{begin:s,move:a,end:u,clear:l,axes:()=>o.steering}}var Yn=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function Sr(e,t,n){let o=new Set,r=null,i=!1,s=!1,a=null,u=Lr(e,t,(f,g)=>{let p=n.active();p&&(p.look(f,g),i=!0,n.hint(""))}),l=()=>{o.clear(),u.clear(),r&&e.hasPointerCapture(r.id)&&e.releasePointerCapture(r.id),r=null,a=null,i=!1,s=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",f=>{if(!(!n.active()||f.metaKey||f.ctrlKey||f.altKey)){if(f.code==="Escape"||f.code==="KeyP"){f.preventDefault(),n.pause();return}if(f.code==="KeyM"&&!f.repeat){f.preventDefault(),n.map();return}Yn.has(f.code)&&(f.preventDefault(),f.repeat||o.add(f.code))}}),document.addEventListener("keyup",f=>o.delete(f.code)),window.addEventListener("blur",n.pause),screen.orientation?.addEventListener("change",l),matchMedia("(orientation: portrait)").addEventListener("change",l),window.addEventListener("pagehide",n.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&n.pause()}),e.addEventListener("touchstart",f=>{f.cancelable&&n.active()&&f.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",f=>{if(!(!n.active()||f.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),f.pointerType==="touch"){u.begin(f),n.hint("");return}e.setPointerCapture(f.pointerId),r={id:f.pointerId,x:f.clientX,y:f.clientY,moved:!1}}});let d=()=>{n.active()&&n.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",f=>{if(f.pointerType==="touch"){u.end(f);return}if(!r||r.id!==f.pointerId)return;let g=!r.moved;if(r=null,!n.active()||!g||f.pointerType!=="mouse")return;if(!e.requestPointerLock){d();return}let p={x:f.clientX,y:f.clientY};a=p;let h=()=>{a===p&&(a=null,d())};try{e.requestPointerLock()?.catch(h)}catch{h()}});function c(f){f.pointerType==="touch"?u.end(f):r?.id===f.pointerId&&(r=null)}e.addEventListener("pointercancel",c),e.addEventListener("lostpointercapture",c),document.addEventListener("pointerlockerror",()=>{a&&(a=null,d())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!n.active()||!a){document.exitPointerLock();return}s=!0,r=null,n.hint("")}else s&&(s=!1,n.pause())}),document.addEventListener("mousemove",f=>{let g=n.active();if(g&&document.pointerLockElement===e&&s){if(!f.movementX&&!f.movementY)return;if(a){let{x:p,y:h}=a;if(a=null,f.movementX===-p&&f.movementY===-h)return}g.look(f.movementX*at,-f.movementY*at),i=!0}}),e.addEventListener("pointermove",f=>{let g=n.active();if(f.pointerType==="touch"){g&&u.move(f);return}if(!g||!r||r.id!==f.pointerId||document.pointerLockElement===e)return;let p=f.clientX-r.x,h=f.clientY-r.y;!r.moved&&Math.hypot(p,h)<3||(g.look(p*at,-h*at),r={id:f.pointerId,x:f.clientX,y:f.clientY,moved:!0},i=!0,n.hint(""))});function m(f,g){let p=wr(o),{side:h,straight:b}=u.axes();p.side+=h,p.straight+=b,f.step(p,g);let y=i||o.size>0||h!==0||b!==0;return i=!1,y}return{advance:m,clear:l}}var qn=new TextDecoder("utf-8",{fatal:!0});function je(e){try{return JSON.parse(qn.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function Ge(e,t,n){let o={asset:n,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new K("SIZE","integrity",o);let r=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new K("CRYPTO","integrity",o)})):(void 0)(new Uint8Array(e));if(Array.from(r,s=>s.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new K("HASH","integrity",o);return e}async function Wt(e,t){let n=new Uint8Array(t),o=e.getReader(),r=0;try{for(;;){let i=await o.read();if(i.done)break;if(r+i.value.byteLength>t)throw await o.cancel(),new K("SIZE","integrity",{bytes:r+i.value.byteLength});n.set(i.value,r),r+=i.value.byteLength}}finally{o.releaseLock()}return r===t?n.buffer:n.slice(0,r).buffer}async function wt(e,t){return Wt(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var Fr=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],Et=Fr.length,_r=/^[a-z0-9_-]{1,60}$/,Yt=[586,16,400,512];async function Pr(e,t,n,o){A(q(e)&&e.era===n.terrain&&ne(e.bounds,4)&&e.bounds.every((c,m)=>c===o[m])&&Nt(e.heights,o)&&ne(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&ne(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(Ot),"план местности");let r=[],i=new Set,s=e.growth;A(s===void 0||q(s),"посадки");let a=s&&Object.hasOwn(s,t)?s[t]:{};A(q(a),"посадки этого года");let u=new Map;for(let[c,m]of Object.entries(a))A(/^[1-9]\d{0,8}$/.test(c)&&typeof m=="number"&&m>=.45&&m<1,"размер посадки"),u.set(Number(c),m);let l=0;for(let c of e.entries){A(Array.isArray(c)&&c.length===6,"размещение");let[m,f,g,p,h,b]=c;if(A(Number.isInteger(m)&&m>l&&m<=4294967295&&typeof f=="string"&&_r.test(f)&&Number.isInteger(g)&&Number.isInteger(p)&&g<p&&ne(h,Et)&&h.slice(4,8).every(y=>y>0)&&(b===null||q(b)),"объект календаря"),l=m,!(t<g||t>=p)){if(b!==null){if(A(!u.has(m),"посадка не может перемещаться"),!Object.hasOwn(b,t))continue;let y=b[t];A(ne(y,2),"положение на реке");let E=h.slice();E[0]=y[0],E[2]=y[1],r.push({id:m,key:f,transform:E})}else if(u.has(m)){A(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(f),"вид посадки");let y=h.slice(),E=u.get(m)??1;for(let k=4;k<=6;k++)y[k]*=E;r.push({id:m,key:f,transform:y})}else r.push({id:m,key:f,transform:h});i.add(m)}}A(r.length===n.objects,"число объектов");for(let c of u.keys())A(i.has(c),"посадка вне своего интервала");let d=new DataView(new ArrayBuffer(r.length*4));for(let[c,{id:m}]of r.entries())d.setUint32(c*4,m,!0);await Ge(d.buffer,{bytes:d.byteLength,sha256:n.selection},"состав квартала");for(let c of[n.landmark,n.belfry])c&&A(r.some(m=>m.id===c.id&&m.key===c.key&&m.transform[0]===c.x&&m.transform[2]===c.z),"ориентир");return A(n.chambers===r.some(c=>c.key==="chambers"),"палаты"),{active:r,heights:e.heights,bounds:o,barriers:e.barriers.filter(c=>i.has(c.id)).map(c=>{let m=u.get(c.id);if(m===void 0)return c;A("circle"in c,"ствол посадки");let[f,g,p]=c.circle;return{id:c.id,circle:[f,g,p*m]}}),sun:e.sun,cover:e.texture}}function zr(e){A(e.byteLength>=20,"заголовок слоя");let t=new DataView(e).getUint32(0,!0);A(t>0&&t<=128*1024&&t+20<=e.byteLength,"описание слоя");let n=je(e.slice(4,4+t));A(q(n)&&q(n.entries)&&Array.isArray(n.draws)&&n.draws.every(We),"пакет моделей");let o=new Map,r=n.draws.slice();for(let[s,a]of Object.entries(n.entries)){let u=Array.isArray(a)?a:[a];A(_r.test(s)&&u.length>0&&u.every(We),"шаблон объекта"),o.set(s,u),r.push(...u)}A(r.length>0&&r.every(s=>!s.cull&&!s.omitFromProbe&&s.count===1&&s.offset===0),"группы слоя");let i=e.slice(4+t);return{base:n.draws,prototypes:o,mesh:Ye(i,{draws:r,byteLength:i.byteLength})}}function $n(e,t,n){let[o,r,i,s,a,u,l]=n,d=Math.cos(s),c=Math.sin(s),m=n[11],f=(t[0]+t[3])*a*.5,g=(t[2]+t[5])*l*.5,p=(t[3]-t[0])*a*.5,h=(t[5]-t[2])*l*.5,b=o+d*f+c*g,y=i-c*f+d*g,E=Math.abs(d)*p+Math.abs(c)*h,k=Math.abs(c)*p+Math.abs(d)*h;e[0]=Math.min(e[0],b-E),e[1]=Math.min(e[1],r+t[1]*u+f*m-Math.abs(m)*p),e[2]=Math.min(e[2],y-k),e[3]=Math.max(e[3],b+E),e[4]=Math.max(e[4],r+t[4]*u+f*m+Math.abs(m)*p),e[5]=Math.max(e[5],y+k)}function jn(e,t,n,o){let r=new Map;function i(s){let{transform:a,key:u}=s,l=n.get(u);A(l,u);let d=s.id===0?24:u.endsWith("-far")?144:u.endsWith("-near")?36:64,c=s.id===t.landmark?.id,m=`${u}/${Math.floor(a[0]/d)}/${Math.floor(a[2]/d)}/${Number(c)}`,f=r.get(m);f||(f={parts:l,boxes:l.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:c},r.set(m,f)),f.rows.push(a);for(let g=0;g<l.length;g++)$n(f.boxes[g],l[g].box,a)}for(let s of e.active)i(s);for(let s of o)i(s);return r.values()}function Dr(e,t,n,o,r){let i=0,s=0;for(let{mesh:w}of o)i+=w.xyz.length/3,s+=w.indices.length;let a=1+n.active.length+r.length,u=i*24+s*4+a*Et*4;A(u<=64*1024*1024,"память сцены");let l={xyz:new Float32Array(i*3),normals:new Int8Array(i*4),paint:new Uint8Array(i*4),uv:new Uint16Array(i*2),indices:new Uint32Array(s),instances:new Float32Array(a*Et)},d=[],c=new Map,m=0,f=0;for(let{mesh:w,base:P,prototypes:M}of o){l.xyz.set(w.xyz,m*3),l.normals.set(w.normals,m*4),l.paint.set(w.paint,m*4),l.uv.set(w.uv,m*2);for(let L=0;L<w.indices.length;L++)l.indices[f+L]=w.indices[L]+m;let v=L=>({...L,start:L.start+f});d.push(...P.map(v));for(let[L,N]of M){A(!c.has(L),"дублирующаяся модель");let U=L==="demidov-fire"?1:L==="demidov-works"?.72:L==="demidov-remains"?.51:0;c.set(L,N.map(B=>{let D=v(B);return U&&D.pass==="masonry"&&(D.soot=U),D}))}m+=w.xyz.length/3,f+=w.indices.length}l.instances.set(Fr);let g=1;for(let w of jn(n,t,c,r)){let P=w.rows.length;for(let[M,v]of w.parts.entries()){let L={...v,box:w.boxes[M],offset:g,count:P};L.pass==="meadow"&&(L.box[1]-=.5),w.omit&&(L.omitFromProbe=!0),d.push(L)}for(let M of w.rows)l.instances.set(M,g++*Et)}A(g===a,"диапазоны экземпляров");let p=t.landmark?.x??719,h=t.landmark?.z??282,b=we(n.heights,p,h);A(b!==null,"опора для отражений");let{bounds:y,heights:E,barriers:k,sun:C,cover:G}=n,_=mt({version:1,year:e,coordinates:"east,up,south/m",bounds:y,lightRect:Yt,sun:C,cover:G,byteLength:u,heights:E,barriers:k,draws:d,probe:[p,b+4.5,h],place:t},e);return{mesh:l,scene:_}}function Ir(e,t){let n=document.createElement("canvas");n.width=e,n.height=t;let o=n.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!o)throw new Error("Браузер не поддерживает построение плана квартала.");return o}function Cr(e,t,n){let[,,,o,r]=e.cover,i=Ir(o,r);for(let u of t)A(u.width===o&&u.height===r,"размер покрытия");i.drawImage(t[0],0,0);let s=i.getImageData(0,0,o,r),a=s.data;if(t.length===2){i.drawImage(t[1],0,0);let u=i.getImageData(0,0,o,r).data;for(let l=0;l<a.length;l++)a[l]=Math.round(a[l]+(u[l]-a[l])*n)}return s}function Ur(e,t){let[n,o,r,i]=e.bounds,[s,a,u,l]=e.cover,d=83667;function c(){return d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296}let m=[],f=Math.floor((r-n+40)*(i-o+40)*1.24);for(let g=0;g<f;g++){let p=n-20+c()*(r-n+40),h=o-20+c()*(i-o+40),b=c(),y=c()+c()+c()-1.5,E=c()*Math.PI*2,k=c(),C=c(),G=4*(Math.round((h-a)/u)*l+Math.round((p-s)/u)),_=Math.min(1,(t[G+1]-t[G]-6)/19);if(!(_>0))continue;let w=Math.sin(p*.71+h*.48)+Math.cos(h*1.35+.6*Math.sin(p*.53))+Math.sin(h*.29+p*.37);if(_*(.52+.22*w)<=b)continue;let P=we(e.heights,p,h);if(P===null||P<=.19)continue;let M=Math.max(.39,Math.min(1.73,.88+.13*w+.54*y));m.push({id:0,key:C<.043?"flower":"blade",transform:[p,P-.017,h,E,M,M,M,.7+.38*k+.023*w,1,1,1,0,1,1,1,0]})}return m}function Br(e){let[t,n,o,r]=Yt,i=2*o,s=2*r,a=Ir(i,s);a.fillStyle="#e9e9e9",a.fillRect(0,0,i,s);let u=f=>(f-t)*2,l=f=>(f-n)*2;for(let f of e.barriers){if(!("circle"in f))continue;let[g,p,h]=f.circle,b=4+13*h,y=a.createRadialGradient(u(g),l(p),0,u(g),l(p),b);y.addColorStop(0,"#0000008c"),y.addColorStop(1,"#00000000"),a.fillStyle=y,a.fillRect(u(g)-b,l(p)-b,b*2,b*2)}a.fillStyle="#5c5c5c",a.shadowColor="#000000cb",a.shadowBlur=6;for(let f of e.barriers)if("points"in f){a.beginPath();for(let[g,p]of f.points)a.lineTo(u(g),l(p));a.closePath(),a.fill()}let d=a.getImageData(0,0,i,s),c=d.data,m=e.heights;for(let f=0;f<s;f++){let g=(n+(f+.5)/2-m.z)/m.pitch,p=Math.floor(g);for(let h=0;h<i;h++){let b=(t+(h+.5)/2-m.x)/m.pitch,y=Math.floor(b),E=(f*i+h)*4;if(c[E]=255,c[E+2]=0,y<0||p<0||y>=m.width-1||p>=m.depth-1)continue;let k=p*m.width+y,C=m.samples,G=C[k+(b-y>g-p?1:m.width)],_=Math.hypot(G-C[k],C[k+m.width+1]-G)/m.pitch;c[E+2]=230*_,c[E+1]*=1-.14*Math.min(_,1)}}return d}async function At(e,t,n,o){let r=document.getElementById(`file-${e}`);if(r){let u=r.textContent.trim();A(u.length<=Math.ceil(n/3)*4,e);let l=atob(u),d=new Uint8Array(l.length);for(let c=0;c<l.length;c++)d[c]=l.charCodeAt(c);return d.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let i=e==="manifest.json"?"walk.json":e,s={asset:i,expectedVersion:t.slice(0,16)},a;try{let u=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${t.slice(0,16)}`;a=await fetch(u,{signal:o,credentials:"omit",redirect:"error",cache:"default"});let l=cr(a,i,t);return await Wt(l,n)}catch(u){throw o.aborted&&o.reason?.name==="TimeoutError"?new K("TIMEOUT","fetch",s):(o.throwIfAborted(),Le(u,"FETCH","fetch",s))}}async function Kn(e,t,n){let o=0;async function r(){for(;o<e.length;)t.throwIfAborted(),await n(e[o++])}await Promise.all(Array.from({length:Math.min(4,e.length)},r))}function Nr(e){for(let t of Object.values(e))t!==e.cover&&t.close();return e.cover}async function Or(e){lr(!0);let t=await At("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return hr(je(await Ge(t,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:t.byteLength},"walk.json")),"web")}var Tt=class{#e=new Map;#t;#r=0;constructor(t=6*1024*1024){this.#t=t}get bytes(){return this.#r}get(t){let n=this.#e.get(t);return n&&(this.#e.delete(t),this.#e.set(t,n)),n}keep(t,n){if(!(n.byteLength>this.#t||this.#e.has(t))){for(let[o,r]of this.#e){if(this.#r+n.byteLength<=this.#t)break;this.#e.delete(o),this.#r-=r.byteLength}this.#e.set(t,n),this.#r+=n.byteLength}}};async function qt(e,t,n){try{A(e.byteLength>=18,"gzip");let o=new DataView(e).getUint32(e.byteLength-4,!0);A(o>0&&o<=t,"размер слоя");let r=await wt(e,o);return A(r.byteLength===o,"распаковка"),r}catch(o){throw Le(o,"GZIP_STREAM","unpack",{asset:n,bytes:e.byteLength})}}async function Gr(e,t,n,o,r,i){let s=new AbortController,a=AbortSignal.any([n,s.signal]);a.throwIfAborted(),A(Xe(t,e),"нет даты в календаре");let u=e.calendar[t],l={},d=new Set;async function c(h){let b=e.files[h],y=h.startsWith("cal-")?i:void 0,E=y?.get(b.sha256);if(E)return E;let k=await Ge(await At(h,b.sha256,b.bytes,a),b,h);return a.throwIfAborted(),y?.keep(b.sha256,k),k}async function m(h){let b=typeof h=="string"?new Blob([await c(h)],{type:"image/webp"}):h;a.throwIfAborted();let y=await createImageBitmap(b,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new K("WEBP_DECODE","image",typeof h=="string"?{asset:h,expectedVersion:e.files[h].sha256.slice(0,16)}:{})});return a.aborted&&(y.close(),a.throwIfAborted()),d.add(y),A(y.width>0&&y.width<=4096&&y.height>0&&y.height<=4096,"размер материала"),y}let f=0;async function g(h,b){await Kn(h,a,async y=>{await b(y),a.aborted||o(14+Math.round(68*(++f/h.length)))}),a.throwIfAborted()}let p=J.filter(h=>!Be(h)&&!r?.(h));try{if(Fe(t)){let M=e.editions[t],v=mt(je(await c(M.scene)),t);A(v.bounds.every((U,B)=>U===e.zone.bounds[B])&&(!e.sites||v.selection===u.selection),"контур и состав квартала"),v.place=u,a.throwIfAborted(),o(14);let L,N=J.filter(U=>Be(U)||p.includes(U));return await g(["geometry",...N],async U=>{U==="geometry"?L=Ye(await qt(await c(M.geometry),v.byteLength,M.geometry),v):l[U]=await m(It(t,U))}),A(L&&N.every(U=>l[U]),"комплект"),A(l.cover&&l.cover.width===v.cover[3]&&l.cover.height===v.cover[4],"координаты земли"),{scene:v,mesh:L,images:l}}let h=await Pr(je(await qt(await c(u.plan),4*1024*1024,u.plan)),t,u,e.zone.bounds);a.throwIfAborted(),o(14);let b=[],y=new Map,E=[];for(let M of p)E.push(async()=>{l[M]=await m(It(Pe,M))});for(let[M,v]of u.maps.entries())E.push(async()=>{b[M]=await m(v)});let k=[u.ground,Ut,...u.layers];for(let M of k)E.push(async()=>{let v=await qt(await c(M),8388608,M);a.throwIfAborted(),y.set(M,zr(v))});await g(E,M=>M()),A(1+E.length===p.length+Bt(u).length,"опись слоёв");let C=Cr(h,b,u.blend);for(let M of b)M.close(),d.delete(M);let G=k.map(M=>{let v=y.get(M);return A(v,M),v}),_=Dr(t,u,h,G,Ur(h,C.data)),w=await m(C),P=await m(Br(h));return a.throwIfAborted(),o(84),{..._,images:{...l,cover:w,landlight:P}}}catch(h){s.abort();for(let b of d)b.close();throw h}}var Mt=class{#e;#t=null;#r;#n=!1;constructor(t,n){this.#e=t,this.#r=n}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let t=this.#t;this.#t=null,t?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#e))}reposition(t){if(this.#n||this.#t||t.year!==this.#e.world.year)return!1;let n={...this.#e,world:t};try{this.#r.paint(n)}catch{return this.#r.paint(this.#e),!1}return this.#e=n,!0}select(t){if(this.#n||t===this.pending||(this.cancel(),t===this.current.world.year))return;let n={year:t,controller:new AbortController};return this.#t=n,this.#o(n)}async#o(t){let n=this.#r,o=this.current,r=t.controller.signal,i;try{if(i=await n.prepare(t.year,o.world.pose,r),this.#t!==t)return;if(i.visit.world.year!==t.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(r),this.#t!==t)return;try{n.paint(i.visit)}catch(s){throw n.paint(o),s}}catch(s){this.#t===t&&(this.#t=null,t.controller.abort(),n.failed(t.year,s));return}finally{i&&this.#t!==t&&n.release(i.visit)}this.#e=i.visit,this.#t=null;try{n.commit(i.visit,i.message)}finally{n.release(o)}}};function $t(e){return new Promise((t,n)=>{e.throwIfAborted();let o=requestAnimationFrame(()=>{e.removeEventListener("abort",r),t()}),r=()=>{cancelAnimationFrame(o),n(e.reason)};e.addEventListener("abort",r,{once:!0})})}var jt={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function kt(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function Rt(e,t){if(Fe(t))return jt[t];let n=e.calendar[t],o=kt(n),r=n.landmark?.name??o,i=l=>l.startsWith("Успенский")?l:l.replace(/^./u,d=>d.toLocaleLowerCase("ru")),s=n.belfry?` Рядом стоит ${i(n.belfry.name)}.`:"",a=n.landmark?`В центре участка — ${i(r)}.${s}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!n.landmark){let l=e.years.find(c=>c>t&&e.calendar[c].landmark);n.chambers&&(a="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let d=l&&e.calendar[l].landmark;d&&(a+=` В ${l} году в реконструкции появится ${i(d.name)}.`)}let u=n.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:r,landmark:o,story:a,route:u}}function Hr(e,t){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:o,z:r,yaw:i}=t.pose,s=t.ground.safe(o,r);if(!s)return n;let a=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[u,l]of a){let d=i+u*Math.PI/2,c=Math.sin(d)*1.6,m=-Math.cos(d)*1.6,f=t.ground.move(s,c,m);if(Math.hypot(f.x-o-c,f.z-r-m)<1e-6)return`${n} Можно пройти ${l}.`}return n}function Vr(e,t){let n=v=>{let L=e.querySelector(`#${v}`);if(!L)throw new Error(`Нет элемента календаря ${v}`);return L},o=n("calendar"),r=n("highlights"),i=n("chronology"),s=n("dateGrid"),a=n("century"),u=n("older"),l=n("newer"),d=n("backToEras"),c=new Map,m=new Map,f=[],g=0,p,h=v=>Math.ceil(v/100),b=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function y(v){s.replaceChildren(),a.replaceChildren(),c.clear(),m.clear(),f=v.years,n("calendarLabel").textContent=`Все ${f.length} дат`,n("dateRange").textContent=`${f[0]}–${f.at(-1)}`;for(let[L,N]of f.entries()){let U=h(N),B=m.get(U);if(!B){let ie=`${b[U-11]} век`,be=f.filter(W=>h(W)===U),R=`${ie} · ${be[0]}–${be.at(-1)}`;a.add(new Option(R,String(U))),B=document.createElement("div"),B.className="date-group",B.setAttribute("role","group"),B.setAttribute("aria-label",ie),s.append(B),m.set(U,B)}let D=document.createElement("button"),te=Rt(v,N).title;D.type="button",D.className="calendar-year",D.dataset.date=String(N),D.tabIndex=-1,D.textContent=String(N),D.setAttribute("aria-label",`${N} год. ${te}`),D.title=te,D.addEventListener("click",()=>t(N)),D.addEventListener("keydown",ie=>_(ie,L)),D.addEventListener("focus",()=>k(D)),B.append(D),c.set(N,D)}}let E;function k(v){E&&(E.tabIndex=-1),E=v,E.tabIndex=0}function C(v,L,N=!1){let U=m.get(v);if(!U)return;for(let[te,ie]of m)ie.hidden=te!==v;a.value=String(v),u.disabled=a.selectedIndex<=0,l.disabled=a.selectedIndex>=a.length-1,s.scrollTop=0;let B=L??(h(g)===v?g:void 0),D=B!==void 0?c.get(B):U.querySelector("button");D&&(k(D),N&&D.focus({preventScroll:!0}),D.scrollIntoView({block:"nearest"}))}function G(v,L=!1){let N=a.options[a.selectedIndex+v];N&&C(Number(N.value),void 0,L)}function _(v,L){let N=m.get(h(f[L]));if(!N||v.ctrlKey||v.metaKey||v.altKey)return;let U=getComputedStyle(N).gridTemplateColumns.split(" ").length,B={ArrowDown:U,ArrowUp:-U,ArrowRight:1,ArrowLeft:-1,Home:-L,End:f.length-1-L};if(v.key==="PageUp"||v.key==="PageDown")v.preventDefault(),G(v.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(B,v.key)){v.preventDefault();let D=f[Math.min(f.length-1,Math.max(0,L+B[v.key]))];h(D)!==Number(a.value)?C(h(D),D,!0):c.get(D)?.focus()}}function w(v){i.hidden=!v,r.hidden=v,o.setAttribute("aria-expanded",String(v)),n("eraTitle").textContent=v?"Календарь":"Год прогулки",e.scrollTop=0,v&&C(h(g),g,!0)}function P(v){c.get(g)?.removeAttribute("aria-current"),g=v,c.get(v)?.setAttribute("aria-current","date")}function M(v){p!==v&&(p&&c.get(p)?.removeAttribute("data-pending"),p=v,v&&c.get(v)?.toggleAttribute("data-pending",!0))}return u.addEventListener("click",()=>G(-1)),l.addEventListener("click",()=>G(1)),a.addEventListener("change",()=>C(Number(a.value))),o.addEventListener("click",()=>w(!0)),d.addEventListener("click",()=>{w(!1),o.focus({preventScroll:!0})}),{configure:y,show:w,update:P,progress:M}}function S(e){let t=document.querySelector(e);if(!t)throw new Error(`Отсутствует элемент интерфейса ${e}`);return t}function Kt(e,t){e.addEventListener("click",n=>{if(n.target!==e)return;let o=e.getBoundingClientRect();(n.clientX<o.left||n.clientX>o.right||n.clientY<o.top||n.clientY>o.bottom)&&t()})}function Xr(e){let t=S("#eras"),n=S("#stop"),o=S("#awaiting"),r=S("#yearMenu"),i=S("#badge"),s=he.map(b=>S(`.era[data-year="${b}"]`)),a=he[0],u=Vr(t,h),l;function d(b){l=b,u.configure(b)}function c(b){a=b,u.update(b);let y=Rt(l,b);S(".date span").textContent=`${b} год`,S(".year").textContent=String(b),i.setAttribute("aria-label",`Стрелка, ${b} год. Сменить год`),S("#landmark").textContent=y.landmark,S("#chapter").textContent=y.story,S("#directions").textContent=y.route,S("#now").textContent=`Сейчас · ${b} год`,S("#detailsYear").textContent=`Ярославль · ${b} год`;for(let[E,k]of s.entries())k.setAttribute("aria-pressed",String(he[E]===b))}function m(b,y=0){u.progress(b),n.hidden=b===void 0;for(let[E,k]of s.entries())k.toggleAttribute("data-pending",he[E]===b);o.textContent=b?`Загружается ${b} год${y?` · ${y}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function f(){t.open||!e.available()||(e.freeze(),m(),t.showModal(),u.show(!Fe(a)),Fe(a)&&s[he.indexOf(a)].focus({preventScroll:!0}))}function g(){t.open&&(t.close(),m(),e.resume())}function p(){t.open&&(e.cancel(),g())}function h(b){t.open||f(),t.open&&(b===a?p():e.select(b))}for(let[b,y]of s.entries())y.addEventListener("click",()=>h(he[b])),y.addEventListener("keydown",E=>{let k=["ArrowLeft","ArrowUp"].includes(E.code)?-1:["ArrowRight","ArrowDown"].includes(E.code)?1:0;k&&(E.preventDefault(),s[(b+k+s.length)%s.length].focus())});return r.addEventListener("click",f),i.addEventListener("click",f),n.addEventListener("click",p),S("#eraClose").addEventListener("click",p),t.addEventListener("cancel",b=>{b.preventDefault(),p()}),Kt(t,p),document.addEventListener("keydown",b=>{b.ctrlKey||b.metaKey||b.altKey||b.repeat||!e.available()||(b.code==="KeyT"?(b.preventDefault(),t.open?p():f()):/^Digit[123]$/.test(b.code)&&(b.preventDefault(),h(he[Number(b.code.slice(-1))-1])))}),{dialog:t,menu:r,configure:d,update:c,progress:m,select:h,close:g,cancel:p}}function Zt(e,t){let n=[];for(let o of e.calendar[t].strelka??[]){let r=e.sites?.[o];if(!r)continue;let i=o.startsWith("demidov-")?[775,371,-32,7]:o.startsWith("tikhon-")?[730,117,-67,8]:o==="volga-rail"?[809,309,14,0]:o==="firewood-1910"?[880,477,45,0]:null;if(!i)continue;let[s,a,u,l]=i;n.push({key:o,name:r.name,view:{x:s,z:a,yaw:u*le,pitch:l*le}})}for(let[o,r]of Object.entries(e.gardens??{})){if(t<r.start||t>=r.end)continue;let[i,s,a,u]=r.view;n.push({key:o,name:r.name,view:{x:i,z:s,yaw:a*le,pitch:u*le}})}return n}function Wr(e,t){let n=new URLSearchParams(t.replace(/^#/,"")),o=n.get("garden"),r=n.get("year");if(!o||!r||!/^\d{4}$/.test(r)||!o.startsWith("green-")||n.getAll("garden").length!==1||n.getAll("year").length!==1)return;let i=Number(r);if(!Xe(i,e))return;let s=Zt(e,i).find(a=>a.key===o);if(s)return{year:i,...s}}function Yr(e,t,n,o){if(e.replaceChildren(),e.hidden=!t.length,!t.length)return;let r=document.createElement("h3");r.textContent="Перейти к объекту",e.append(r);for(let[i,{key:s,name:a,view:u}]of t.entries()){let l=document.createElement("div"),d=document.createElement("button");d.type="button",d.dataset.place=s;let c=document.createElement("b");c.textContent=String(i+1),c.setAttribute("aria-hidden","true"),d.append(c,a),d.addEventListener("click",()=>o(u));let m=document.createElement("a");m.textContent="Источники",m.setAttribute("aria-label",`Источники · ${a}, ${n} год`);let f=s.startsWith("green-")?"garden":"object";m.href=`/yaroslavl#${f}=${s}&year=${n}`,m.target="_blank",m.rel="noopener noreferrer",l.append(d,m),e.append(l)}}function qr(e,t,n,o,r){let i=e.getContext("2d");if(!i)throw new Error("Браузер не поддерживает карту.");let[s,a,u,l]=t.bounds,[d,c,m]=t.cover,f=e.width,g=e.height,p=Math.min((f-46)/(u-s),(g-46)/(l-a)),h=(f-p*(u-s))/2,b=(g-p*(l-a))/2,y=w=>(w-s)*p+h,E=w=>(w-a)*p+b;i.drawImage(n,(s-d)/m+.5,(a-c)/m+.5,(u-s)/m,(l-a)/m,h,b,y(u)-h,E(l)-b);let k=i.getImageData(0,0,f,g),C=k.data;for(let w=0;w<g;w++)for(let P=0;P<f;P++){let M=(w*f+P)*4,v=P<h||f-P<h||w<b||g-w<b,L=we(t.heights,s+(P-h)/p,a+(w-b)/p),N=Math.max(0,Math.min(1,(C[M+1]-C[M]+5)/33)),B=L!==null&&L>3.1&&L<19.7&&L%3<.135?21:0,D=L!==null&&L<=.045;C[M]=v?239:D?143:241-44*N-B,C[M+1]=v?231:D?182:221-17*N-B,C[M+2]=v?208:D?192:179-25*N-B,C[M+3]=255}i.putImageData(k,0,0),i.save(),i.beginPath(),i.rect(h,b,f-2*h,g-2*b),i.clip();for(let w of t.barriers){if(i.beginPath(),"circle"in w){let[P,M,v]=w.circle;i.arc(y(P),E(M),7+9*v,0,2*Math.PI),i.fillStyle="#74895c87"}else{for(let[P,M]of w.points)i.lineTo(y(P),E(M));i.closePath(),i.fillStyle="#775034"}i.fill()}i.restore(),i.save(),i.setLineDash([14,9]),i.lineWidth=3,i.strokeStyle="#846537",i.strokeRect(h,b,f-2*h,g-2*b),i.restore();let G=(w,P,M,v="left")=>{i.font="520 26px Golos, sans-serif",i.textAlign=v,i.lineWidth=8,i.strokeStyle="#eee6ce",i.lineJoin="round",i.strokeText(w,y(P),E(M)),i.fillStyle="#2a362c",i.fillText(w,y(P),E(M))},_=t.place;if(_){let w=_.landmark;w?G(kt(_),w.x+30,w.z-13):_.chambers&&G(Fe(t.year)?jt[t.year].landmark:kt(_),719,282,"center"),_.belfry&&G("Колокольня",_.belfry.x-9,_.belfry.z+16,"right"),_.chambers&&G("Палаты",740,220,"center")}G("Волга",940,219,"right"),i.fillStyle="#453d2f",i.beginPath(),i.moveTo(65,49),i.lineTo(52,97),i.lineTo(65,88),i.lineTo(78,97),i.closePath(),i.fill(),G("С",s+(65-h)/p,a+(128-b)/p,"center"),i.fillRect(y(s+12),E(l-12),p*50,4),G("50 м",s+37,l-16,"center");for(let[w,{view:P}]of r.entries()){let M=y(P.x),v=E(P.z);if(Math.hypot(M-y(o.x),v-E(o.z))<60){let L=M>y(o.x)?63:-63;i.beginPath(),i.moveTo(M,v),M+=L,i.lineTo(M,v),i.strokeStyle="#215650",i.lineWidth=5,i.stroke()}i.beginPath(),i.arc(M,v,23,0,Math.PI*2),i.lineWidth=5,i.strokeStyle="#fff6e2",i.fillStyle="#215650",i.fill(),i.stroke(),i.fillStyle="#fff6e2",i.font="650 29px Golos, sans-serif",i.textAlign="center",i.fillText(String(w+1),M,v+10)}i.save(),i.translate(y(o.x),E(o.z)),i.rotate(o.yaw),i.beginPath(),i.moveTo(0,-29),i.lineTo(19,18),i.lineTo(0,11),i.lineTo(-19,18),i.closePath(),i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#fff6e2",i.stroke(),i.fillStyle="#a03e2a",i.fill(),i.restore()}function ze(e,t,n){let o=e.createProgram();if(!o)throw new Error("Не удалось создать графическую программу.");function r(i,s){let a=e.createShader(i);if(!a)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(a,`#version 300 es
${s}`),e.compileShader(a),e.attachShader(o,a)}finally{e.deleteShader(a)}}try{if(r(e.VERTEX_SHADER,n.vertex),r(e.FRAGMENT_SHADER,n.fragment),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){let i=e.getAttachedShaders(o)?.map(a=>e.getShaderInfoLog(a)).join(`
`),s=e.getProgramInfoLog(o);throw new Error(`Ошибка WebGL 2 (${t}). ${i||s}`)}return o}catch(i){throw e.deleteProgram(o),i}}var Qn=`
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,eo=`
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
}`;function $r(e,t,n){let o=t(ze(e,"finish",{vertex:Qn,fragment:"#define AO_TAPS "+(n?6:14)+`
`+eo}),p=>e.deleteProgram(p)),r=t(e.createFramebuffer(),p=>e.deleteFramebuffer(p)),i=t(e.createVertexArray(),p=>e.deleteVertexArray(p)),s=p=>{let h=t(e.createTexture(),b=>e.deleteTexture(b));return e.bindTexture(e.TEXTURE_2D,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),h},a=s(e.LINEAR),u=s(e.NEAREST),l=p=>e.getUniformLocation(o,p);e.useProgram(o),e.uniform1i(l("source"),0),e.uniform1i(l("depth"),1),e.uniform2f(l("planes"),qe,$e);let d=l("sunlight"),c=l("pixel"),m=l("halfView"),f=0,g=0;return{prepare(){let p=e.drawingBufferWidth,h=e.drawingBufferHeight;if(p===f&&h===g)return r;let b=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,r),e.bindTexture(b,a),e.texImage2D(b,0,e.RGBA8,p,h,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,b,a,0),e.bindTexture(b,u),e.texImage2D(b,0,e.DEPTH_COMPONENT24,p,h,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,b,u,0);let y=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!y)throw new Error("Видеопамяти для режима «Ультра» недостаточно.");let E=Math.tan(60*Math.PI/360);return e.useProgram(o),e.uniform2f(m,E*p/h,E),e.uniform2f(c,1/p,1/h),f=p,g=h,r},draw(p,h){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(o);let b=p.clip,y=k=>b[k]*h[0]+b[k+4]*h[1]+b[k+8]*h[2],E=y(3);if(E>.27){let k=.5+.5*y(0)/E,C=.5+.5*y(1)/E,G=Math.max(0,Math.min(1,(.665-Math.max(Math.abs(k-.5),Math.abs(C-.5)))*5.5));e.uniform3f(d,k,C,G)}else e.uniform3f(d,0,0,0);e.bindVertexArray(i),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,u),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}}}var Lt=4;function jr(e,t,n,o){let r=Math.PI*n,i=2*(t+r),s=(e%i+i)%i,a=n+o;if(s<t)return{u:t-s,v:-a,angle:Math.PI};if(s<t+r){let l=(s-t)/n;return{u:-a*Math.sin(l),v:-a*Math.cos(l),angle:Math.PI-l}}if(s<2*t+r)return{u:s-t-r,v:a,angle:0};let u=(s-2*t-r)/n;return{u:t+a*Math.sin(u),v:a*Math.cos(u),angle:-u}}function to(e,t){if(e===3){let s=jr(t*1.22+27,43,1.35,0);return{x:747+s.u,z:385.4+s.v,heading:Math.PI/2-s.angle}}let n=e===2,o=jr(t*1.115+26.65,43,1.62,e===0?.493:-.493),r=n?7.46:o.u-5,i=n?1.64:5.03+o.v;return{x:746.37275+.53427*r+.845313*i,z:353.97836-.845313*r+.53427*i,heading:n?-.264:Math.atan2(.53427,-.845313)-o.angle}}function Kr(e,t,n){let o=e%1,r=.53,i=Math.max(0,(o-r)/(1-r)),s=Math.sin(i*Math.PI),a=n*(r*.5-o+i-Math.sin(i*2*Math.PI)/(2*Math.PI)),u=t-.087-.122*s*s,l=Math.min(.83,Math.hypot(a,u)),d=Math.atan2(a,u),c=Math.acos(Math.min(1,l/.833));return[d+c,d-c,.39*s*Math.cos(i*Math.PI),-.28*Math.cos(o*2*Math.PI)]}function Zr(e,t,n){let{x:o,z:r,heading:i}=to(e,t),s=we(n,o,r);if(s===null)throw new Error("Вне рельефа сада.");let a=[o,s,r,i],u=[.935,1.008,.985,1.038][e];if(e===2){let p=[-.006+.003*Math.sin(1.63*t),.006*Math.cos(t*.73),.061*Math.sin(t*.712),u];return{origin:a,motion:p,left:[.022,-.032,0,0],right:[-.042,-.067,0,0]}}let l=e===3?1.22:1.115,d=e===0?1.134:e===1?1.279:1.341,c=(t*l/d+e*.287)%1,m=-.048-.022*Math.cos(4*Math.PI*c),f=.023*Math.sin(c*2*Math.PI),g=(e===0?.21:e===1?-.22:0)+.129*Math.sin(.94*t+e*.33);return{origin:a,motion:[m,f,g,u],left:Kr(c,.92+m,d/u),right:Kr(c+.5,.92+m,d/u)}}var Jr=`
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
`;var Qr=`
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
`,en=Jr+`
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
}`,tn=`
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
}`;var on={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},De=`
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
`,St=`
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
`,Ft=`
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
`,an=`
// The orthographic volume extends beyond the walk in the sun direction.
// This keeps off-screen occluders and high belfries in the shadow pass.
vec3 lightSpace(vec3 p){
  vec3 q=p-vec3(786.,20.,272.);
  vec3 r=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,r);
  return vec3(dot(q,r)/213.,dot(q,up)/175.,-dot(q,sun)/320.);
}
`,Jt=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,ro=Ft+`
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
}`,no=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,sn=`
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
${an}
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

${Qr}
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
  vec3 sampleLight=texture(landlightTex,v).rgb;
#ifdef DATED
  sampleLight.r=visibility(local,normalize(n));
#endif
#ifdef GARDEN
  sampleLight.rg=mix(sampleLight.rg,texture(gardenMap,parkUV(xz)).rg,parkWeight(xz));
  sampleLight.r*=movingShadow(xz);
#endif
  vec2 margin=min(v,vec2(1.)-v)*lightRect.zw;
  return mix(vec3(1.,.865,.0),sampleLight,smoothstep(.0,10.,min(margin.x,margin.y)));
}
`,oo=`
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
}`,io=`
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
  vec2 bumpDetail=mix(gravel.slope*1.52*road,lawn.slope*.92,meadow);
  norm=normalize(norm+vec3(bumpDetail.x,0.,-bumpDetail.y)*bank*close);
  float roughness=mix(gravel.roughness,lawn.roughness,meadow);
#endif
  vec3 pigment=mix(soil,leaf,meadow*(1.-shore));
  float sand=(1.-meadow)*(1.-smoothstep(2.6,4.7,local.y))*(1.-smoothstep(.16,.42,flux.b));
  pigment=mix(pigment,vec3(.835,.751,.589)*(1.+.13*broad.r+.11*mid.g+.07*grit.b),sand*.78);
  pigment=mix(pigment,source,smoothstep(23.,165.,d)*.84);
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
}`,rn=`
void main(){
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
}`,ao=`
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
}`,nn={vertex:`${De+St+Ft}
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
 }`,fragment:`${De}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function cn(e){let t=`#define DETAIL
#define GARDEN
`+(e?`#define COARSE
`:"");return{vertex:t+De+St+Ft+Jt+en,fragment:t+De+sn+tn}}function ln(e,t,n=!1,o=!1,r=!1,i=!1){let s=(r?`#define DETAIL
`:"")+(i?`#define GARDEN
`:"")+(n?`#define DATED
`:"")+(o?`#define COARSE
`:"");if(e==="mirror")return{...nn,vertex:s+nn.vertex};let a={masonry:oo,land:io,grove:rn,meadow:rn,water:ao,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:s+De+St+Jt+(e==="sky"?no:ro),fragment:s+De+sn+(t&&e==="land"?`
#define SHARED_MIP
`:"")+a[e]}}function un(e){return{vertex:`#define DATED
`+De+St+Ft+Jt+an+`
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
`,fragment:De+`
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
`}}var so=["surfaceMap","reliefMap","botanyMap","gardenMap"],Qt=J.length+1;function er(e,t){so.forEach((n,o)=>e.uniform1i(e.getUniformLocation(t,n),Qt+o))}function fn(e,t,n,o,r){if(n.selection!==t.selection||t.year!==1911)throw new Error("Сад относится к другому выпуску.");let i=o(e.createVertexArray(),R=>e.deleteVertexArray(R));e.bindVertexArray(i);let s=(R,W)=>{let $=o(e.createBuffer(),j=>e.deleteBuffer(j));return e.bindBuffer(R,$),e.bufferData(R,W,e.STATIC_DRAW),$},{mesh:a}=n;s(e.ELEMENT_ARRAY_BUFFER,a.indices);function u(R,W,$,j,de){s(e.ARRAY_BUFFER,W),e.enableVertexAttribArray(R),e.vertexAttribPointer(R,$,j,de,0,0)}u(0,a.xyz,3,e.FLOAT,!1),u(1,a.normals,4,e.BYTE,!1),u(2,a.paint,4,e.UNSIGNED_BYTE,!0),u(3,a.uv,2,e.UNSIGNED_SHORT,!0);let l=s(e.ARRAY_BUFFER,a.instances);for(let R of[4,5])e.enableVertexAttribArray(R),e.vertexAttribDivisor(R,1);let d=o(ze(e,"garden",cn(r)),R=>e.deleteProgram(R));e.useProgram(d);let c=R=>e.getUniformLocation(d,R);er(e,d),e.uniform1i(c("mineralTex"),J.indexOf("mineral")),e.uniform3fv(c("sun"),t.sun);let m=c("clip"),f=c("eye"),g=c("time"),p=n.draws,h=R=>p.filter(W=>W.pass===R&&W.actor===void 0),b=p.filter(R=>R.actor!==void 0),y=[...h("masonry"),...h("grove"),...h("meadow")],E=c("actor"),k=c("visitorOrigin"),C=c("motion"),G=c("casting"),_=c("leftLeg"),w=c("rightLeg"),P=o(e.createFramebuffer(),R=>e.deleteFramebuffer(R)),M=o(e.createTexture(),R=>e.deleteTexture(R)),v=J.indexOf("walls"),L=r?256:512,N=L/2;e.activeTexture(e.TEXTURE0+v),e.bindTexture(e.TEXTURE_2D,M),e.texStorage2D(e.TEXTURE_2D,1,e.R8,L,L);for(let R of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,R,e.LINEAR);for(let R of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,R,e.CLAMP_TO_EDGE);e.bindFramebuffer(e.FRAMEBUFFER,P),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,M,0);let U=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!U)throw new Error("Не удалось подготовить тени прохожих.");let B=[],D=new Float32Array(Lt*4);function te(R,W){e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,l),e.disable(e.CULL_FACE),e.useProgram(d),e.uniformMatrix4fv(m,!1,R.clip),e.uniform3fv(f,R.eye),e.uniform1f(g,W)}function ie(R){e.vertexAttribPointer(4,4,e.FLOAT,!1,32,R.offset*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,R.offset*32+16),e.drawElementsInstanced(e.TRIANGLES,R.length,e.UNSIGNED_INT,R.start*4,R.count)}function be(R,W){e.uniform1i(E,R.actor),e.uniform4fv(k,W.origin),e.uniform4fv(C,W.motion),e.uniform4fv(_,W.left),e.uniform4fv(w,W.right),ie(R)}return{shadows(R,W){B.length=0,D.fill(-1e4);for(let $ of b){let j=$.actor,de=Zr(j,W,t.heights),[xe,_e,Ee]=de.origin,me=Math.hypot(R.eye[0]-xe,R.eye[2]-Ee);me>92||me<.38||!rt([xe-1,_e-.2,Ee-4.1,xe+1,_e+2,Ee+.8],R)||(D.set([xe,Ee,.5*(j%2),.5*(j>>1)],j*4),B.push({draw:$,pose:de}))}if(!B.length)return 0;te(R,W),e.uniform1i(G,1),e.bindFramebuffer(e.FRAMEBUFFER,P),e.disable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.clearColor(0,0,0,0);for(let{draw:$,pose:j}of B){let de=$.actor;e.viewport(N*(de%2),N*(de>>1),N,N),be($,j)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),B.length},land(R,W){e.uniform4fv(R,D),e.uniform1i(W,v),e.activeTexture(e.TEXTURE0+v),e.bindTexture(e.TEXTURE_2D,M)},render(R,W){te(R,W),e.uniform1i(G,0);for(let{draw:j,pose:de}of B)be(j,de);let $=B.length;for(let j of y)rt(j.box,R)&&(j.fade&&Ne(j.box,R.eye)>j.fade*j.fade||(ie(j),$++));return $}}}function co(e,t,n){let o=n>>1,r=(o+1)%3,i=(o+2)%3,s=e.box;return(n%2?t[o]-s[o]:s[o+3]-t[o])>=Math.max(.09,s[r]-t[r],t[r]-s[r+3],s[i]-t[i],t[i]-s[i+3])}function dn(e,t,n,o,r,i){let s=t.probe;if(!s)return;let a=r?128:192,u=r?1536:2048,l=e.createFramebuffer(),d=e.createRenderbuffer(),c=[];function m(p){let h=ze(e,p?"солнечный свет":"отражения",un(p));c.push(h),e.useProgram(h);let b=y=>e.getUniformLocation(h,y);for(let y of["herbs","grove","cover"]){let E=J.indexOf(y);e.activeTexture(e.TEXTURE0+E),e.bindTexture(e.TEXTURE_2D,n[E]),e.uniform1i(b(`${y}Tex`),E)}return e.uniform3fv(b("sun"),t.sun),e.uniform4fv(b("covering"),o),b}function f(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let g=t.draws.filter(p=>p.pass==="masonry"||p.pass==="land"||p.pass==="grove");try{if(!l||!d)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,l),m(!0);let p=e.TEXTURE_2D,h=n[J.indexOf("walls")];e.activeTexture(e.TEXTURE0+J.indexOf("walls")),e.bindTexture(p,h),e.texStorage2D(p,1,e.DEPTH_COMPONENT24,u,u),e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let _ of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(p,_,e.CLAMP_TO_EDGE);for(let _ of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(p,_,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,p,h,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),f(),e.viewport(0,0,u,u),e.clear(e.DEPTH_BUFFER_BIT);for(let _ of g){let w=_.box;w[3]<557||w[0]>1016||w[5]<0||w[2]>610||i(_)}let b=m(!1);e.uniform3fv(b("eye"),s);let y=b("face"),E=b("terrain"),k=e.TEXTURE_CUBE_MAP,C=n[J.indexOf("reflection")];e.activeTexture(e.TEXTURE0+J.indexOf("reflection")),e.bindTexture(k,C),e.texStorage2D(k,1+Math.floor(Math.log2(a)),e.RGBA8,a,a),e.texParameteri(k,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(k,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let _ of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(k,_,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,a,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,d),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,a,a);let G=g.filter(_=>!_.omitFromProbe&&Ne(_.box,s)<240**2);for(let _=0;_<6;_++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+_,C,0),f(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(y,_);for(let w of G)co(w,s,_)&&(e.uniform1i(E,+(w.pass==="land")),i(w))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(k)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(l),e.deleteRenderbuffer(d);for(let p of c)e.deleteProgram(p)}}function mn(e){let t=null,n=0;function o(){t&&e.deleteSync(t),t=null}function r(){if(o(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!t)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function i(){if(!t)return!0;let s=e.clientWaitSync(t,0,0);if(s===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(o(),s!==e.ALREADY_SIGNALED&&s!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}return{mark:r,clear:o,available:i}}var _t=class{#e=0;#t=0;#r=0;#n=0;#o=0;#i=0;get factor(){return[1,.875,.75,.65625,.5625][this.#e]}reset(){this.#n=this.#t=this.#r=this.#i=0}frame(t,n){let o=1e3/n,r=t-this.#n;if((o!==this.#o||r<=0||r>500)&&this.reset(),this.#o=o,this.#n&&(this.#r+=Math.min(r,4*o),++this.#t>=Math.ceil(n*.65))){let i=this.#r/this.#t/o;i>1.31&&(this.#e=Math.min(4,this.#e+1)),this.#i=i<1.09?this.#i+1:0,this.#i>=6&&(this.#e=Math.max(0,this.#e-1),this.#i=0),this.#t=this.#r=0}this.#n=t}};var lo={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function st(e){let t={...lo};matchMedia("(pointer:coarse)").matches&&(t.powerPreference="low-power"),navigator.vendor?.startsWith("Apple")&&(t.preserveDrawingBuffer=!0);let n=e.getContext("webgl2",t);if(!n)throw new K("WEBGL2","capabilities");if(n.getParameter(n.MAX_TEXTURE_SIZE)<4096)throw new K("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);return n}function rr(e){let t=e.getExtension("WEBGL_debug_renderer_info");return!!(t&&/swiftshader|llvmpipe|software rasterizer/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))}function pn(e){let[t,n,o,r,i]=e;return[t-o/2,n-o/2,1/(r*o),1/(i*o)]}function hn(e,t,n=new Map,o){let r=st(e),{mesh:i,images:s,scene:a}=t,u=!!a.probe,l=matchMedia("(pointer:coarse)").matches,d=[],c=mn(r);d.push(c.clear);function m(){for(let w of d.splice(0).reverse())w()}function f(w,P){if(!w)throw new Error("Не хватило графической памяти для квартала.");return d.push(()=>P(w)),w}function g(w,P){let M=f(r.createBuffer(),v=>r.deleteBuffer(v));return r.bindBuffer(w,M),r.bufferData(w,P,r.STATIC_DRAW),M}try{let P=function(T,H,O,I,z){g(r.ARRAY_BUFFER,H),r.enableVertexAttribArray(T),r.vertexAttribPointer(T,O,I,z,0,0)},U=function(T){if(T.offset!==N){N=T.offset;for(let H=0;H<v;H++)r.vertexAttribPointer(H+4,4,r.FLOAT,!1,L,N*L+H*16)}},B=function(T){U(T),r.drawElementsInstanced(r.TRIANGLES,T.length,r.UNSIGNED_INT,4*T.start,T.count)},W=function(T,H){let O=T[H],I=H+1;if(te){for(;I<T.length&&T[I].offset===O.offset&&T[I].cull===O.cull;)I++;if(I>H+1){U(O);for(let z=H;z<I;z++){let Z=T[z];ie[z-H]=Z.length,be[z-H]=4*Z.start,R[z-H]=Z.count}return te.multiDrawElementsInstancedWEBGL(r.TRIANGLES,ie,0,r.UNSIGNED_INT,be,0,R,0,I-H),I}}return B(O),I},Ze=function(T){let H=T.maps.map((oe,pe)=>{let ee=pe===T.maps.length-1,Ae=ee?J.indexOf("clouds"):Qt+pe,Y=f(r.createTexture(),F=>r.deleteTexture(F));r.activeTexture(r.TEXTURE0+Ae);let x=r.TEXTURE_2D;return r.bindTexture(x,Y),r.texImage2D(x,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,oe),r.texParameteri(x,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(x,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(x,r.TEXTURE_WRAP_S,ee?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(x,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.generateMipmap(x),$&&pe<2&&r.texParameterf(x,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,r.getParameter($.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),{unit:Ae,texture:Y}}),O=T.garden,I=O&&fn(r,a,O,f,l),z=O?.skip,Z=z?a.draws.filter(oe=>!z.has(oe.offset)||oe.pass!=="masonry"&&oe.pass!=="grove"):a.draws;return{textures:H,draws:Z,drawGarden:I,post:$r(r,f,l),steps:Ee(!0,!!O)}},Te=function(){Ue=!1,ue=void 0,r.bindFramebuffer(r.FRAMEBUFFER,null);for(let T of d.splice(Ce).reverse())T();r.getError()},re=function(T){if(!ue)try{let H=Ze(T);Je(),ue=H,Ue=!0}catch(H){throw Te(),H}},Je=function(){r.finish();let T=r.getError();if(T!==r.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${T}.`)},Q=function(T,H){let O=br(T,e.width/e.height),I=Ue?ue:void 0,z=I?.steps??me,Z=I?.post.prepare()??null,oe=gr(I?.draws??a.draws,O,lt),pe=oe.mirror.length>0;r.disable(r.CULL_FACE);let ee=!1;for(let[Y,x]of j.entries())r.activeTexture(r.TEXTURE0+Y),r.bindTexture(u&&J[Y]==="reflection"?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,x);r.activeTexture(r.TEXTURE0+J.length),r.bindTexture(r.TEXTURE_2D,xe),I?.textures.forEach(({texture:Y,unit:x})=>{r.activeTexture(r.TEXTURE0+x),r.bindTexture(r.TEXTURE_2D,Y)});let Ae=I?.drawGarden?.shadows(O,H)??0;r.bindVertexArray(w),r.bindBuffer(r.ARRAY_BUFFER,M),N=-1;for(let Y of z){Y.pass==="mirror"&&pe&&(r.bindFramebuffer(r.FRAMEBUFFER,de),r.viewport(0,0,Oe.width,Oe.height),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT)),Y.pass===tt[0]&&(r.bindFramebuffer(r.FRAMEBUFFER,Z),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT));let x=oe[Y.pass];if(!x.length)continue;r.useProgram(Y.program),Y.pass==="land"&&I?.drawGarden?.land(Y.regions,Y.silhouettes),Y.hasMirror&&r.uniform1i(Y.hasMirror,Number(pe)),r.uniform3fv(Y.eye,O.eye),r.uniformMatrix4fv(Y.clip,!1,O.clip),r.uniform3fv(Y.forward,O.forward),r.uniform3fv(Y.up,O.up),r.uniform3fv(Y.right,O.right),r.uniform1f(Y.time,H);let F=-1;for(let X=0;X<x.length;){let ce=x[X];Y.soot&&F!==(ce.soot??0)&&(F=ce.soot??0,r.uniform1f(Y.soot,F));let ae=ce.cull==="back";ee!==ae&&(ae?r.enable(r.CULL_FACE):r.disable(r.CULL_FACE),ee=ae),X=W(x,X),Ae++}}return I?.drawGarden&&(Ae+=I.drawGarden.render(O,H)),I&&(I.post.draw(O,a.sun),Ae++),c.mark(),Ae};var p=P,h=U,b=B,y=W,E=Ze,k=Te,C=re,G=Je,_=Q;let w=f(r.createVertexArray(),T=>r.deleteVertexArray(T));r.bindVertexArray(w),g(r.ELEMENT_ARRAY_BUFFER,i.indices),P(0,i.xyz,3,r.FLOAT,!1),P(1,i.normals,4,r.BYTE,!1),P(2,i.paint,4,r.UNSIGNED_BYTE,!0),P(3,i.uv,2,r.UNSIGNED_SHORT,!0);let M=g(r.ARRAY_BUFFER,i.instances),v=u?4:2,L=v*16,N=-1;for(let T=4;T<4+v;T++)r.enableVertexAttribArray(T),r.vertexAttribDivisor(T,1);r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1);let D=rr(r),te=r.getExtension("WEBGL_multi_draw"),ie=new Int32Array(a.draws.length),be=new Int32Array(a.draws.length),R=new Int32Array(a.draws.length),$=D?null:r.getExtension("EXT_texture_filter_anisotropic"),j=J.map((T,H)=>{let O=on[T],I=!Be(T),z=I?n.get(T):void 0,Z=z?.texture??r.createTexture();if(!Z)throw new Error("Не хватило памяти для материалов квартала.");let oe=z??{texture:Z,users:0};if(I&&!z&&n.set(T,oe),oe.users++,d.push(()=>{--oe.users===0&&(I&&n.delete(T),r.deleteTexture(Z))}),z||u&&(T==="reflection"||T==="walls"))return Z;let pe=s[T];if(!pe)throw new Error("Пропущен материал квартала.");let ee=r.TEXTURE_2D;return r.activeTexture(r.TEXTURE0+H),r.bindTexture(ee,Z),T==="walls"?r.texImage2D(ee,0,r.RG8,r.RG,r.UNSIGNED_BYTE,pe):r.texImage2D(ee,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,pe),r.texParameteri(ee,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(ee,r.TEXTURE_MIN_FILTER,O.mips?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(ee,r.TEXTURE_WRAP_S,O.repeat||T==="clouds"||T==="reflection"?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(ee,r.TEXTURE_WRAP_T,O.repeat?r.REPEAT:r.CLAMP_TO_EDGE),O.mips&&r.generateMipmap(ee),$&&(T==="soil"||T==="grass")&&r.texParameterf(ee,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,r.getParameter($.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),Z}),de=f(r.createFramebuffer(),T=>r.deleteFramebuffer(T)),xe=f(r.createTexture(),T=>r.deleteTexture(T)),_e=f(r.createRenderbuffer(),T=>r.deleteRenderbuffer(T));r.bindFramebuffer(r.FRAMEBUFFER,de),r.activeTexture(r.TEXTURE0+J.length),r.bindTexture(r.TEXTURE_2D,xe),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,Oe.width,Oe.height);for(let T of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,T,r.CLAMP_TO_EDGE);for(let T of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,T,r.LINEAR);if(r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,xe,0),r.bindRenderbuffer(r.RENDERBUFFER,_e),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,Oe.width,Oe.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,_e),r.bindRenderbuffer(r.RENDERBUFFER,null),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");r.bindFramebuffer(r.FRAMEBUFFER,null);let Ee=(T=!1,H=!1)=>["mirror",...tt].map(O=>{let I=f(ze(r,O,ln(O,D,u,l,T,H)),Z=>r.deleteProgram(Z)),z=Z=>r.getUniformLocation(I,Z);return r.useProgram(I),J.forEach((Z,oe)=>{r.uniform1i(z(`${Z}Tex`),oe)}),r.uniform1i(z("mirrorTex"),J.length),T&&er(r,I),r.uniform3fv(z("sun"),a.sun),r.uniform4fv(z("lightRect"),a.lightRect),r.uniform4fv(z("covering"),pn(a.cover)),{pass:O,program:I,hasMirror:z("hasMirror"),clip:z("clip"),eye:z("eye"),forward:z("forwardAxis"),up:z("upAxis"),right:z("rightAxis"),time:z("time"),soot:z("soot"),regions:z("visitorTile[0]"),silhouettes:z("silhouettes")}}),me=Ee(),Ce=d.length,ue,Ue=!1;r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.disable(r.CULL_FACE),r.cullFace(r.BACK),r.frontFace(r.CCW),r.disable(r.BLEND),r.clearColor(0,0,0,0),u&&dn(r,a,j,pn(a.cover),l,B);let lt=a.barriers.flatMap(T=>"points"in T&&T.opaque?T.opaque:[]);return o&&re(o),{render:Q,dispose:m,finish:Je,available:c.available,install:re,detailed:()=>!!ue,discardDetail:Te,setQuality(T){Ue=T&&!!ue}}}catch(w){throw m(),w}}function nr(e){e.draw.dispose(),e.cover.close()}function Ke(e,t){let n=Er(e,t);if(n.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:n.world,message:n.kind==="moved"?Hr(n.reason,n.world):""}}function bn(e,t){let n=new Map,o=new Tt,r=rr(st(e));async function i(s,a,u,l){let d=await Gr(t,s,a,u,c=>n.has(c),o);try{a.throwIfAborted();let{world:c,message:m}=l(d.scene);u(87);let f;try{f=hn(e,d,n)}catch(g){throw Le(g,"RENDER","gpu")}return{visit:{world:c,draw:f,scene:d.scene,cover:Nr(d.images),slow:r},message:m}}catch(c){for(let m of Object.values(d.images))m.close();throw c}}return{initial(s,a,u){return i(s?.year??Pe,a,u,l=>{if(s&&s.world!==t.world)return Ke(l,s);let d=Ke(l,yt(e.clientWidth/e.clientHeight)).world;return s&&kr(s,d)?{world:new it(l,s),message:""}:{world:d,message:s?"Сохранённая позиция недоступна. Вы у начала маршрута.":""}})},change(s,a,u,l){return i(s,u,l,d=>Ke(d,a))}}}var gn=["ultra-surface.webp","ultra-nrm.webp"],yn=["ultra-botany.webp","ultra-light.webp"],xn="ultra-garden.bin.gz",or="garden.mp3",Pa=[...gn,...yn,"ultra-sky.webp",xn,or];function uo(e){A(e.byteLength>=24,"длина файла сада");let t=4+new DataView(e).getUint32(0,!0);A(t>4&&t<256*1024&&t+16<e.byteLength,"таблица сада");let n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t-4)));A(n&&Array.isArray(n.skip)&&n.skip.length<=128&&n.skip.every(i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0)&&typeof n.selection=="string"&&/^[a-f0-9]{64}$/.test(n.selection)&&Array.isArray(n.draws)&&n.draws.length>0&&n.draws.length<=2048&&n.draws.every(i=>We(i)&&(!("actor"in i)||typeof i.actor=="number"&&Number.isInteger(i.actor)&&i.actor>=0&&i.actor<Lt&&i.count===1)&&(!("fade"in i)||typeof i.fade=="number"&&i.fade>=1&&i.fade<=54)),"группы сада");let o=e.slice(t);return{mesh:Ye(o,{draws:n.draws,byteLength:o.byteLength}),skip:new Set(n.skip),draws:n.draws,selection:n.selection}}async function Pt(e,t){let n=V[e],o=await At(e,n.sha256,n.bytes,t);return Ge(o,n,e)}async function vn(e,t){let n=new AbortController,o=AbortSignal.any([t,n.signal]),r=[],i=[...gn,...e===1911?yn:[],"ultra-sky.webp"];async function s(l,d){let c=new Blob([await Pt(l,o)],{type:"image/webp"}),m=await createImageBitmap(c,{premultiplyAlpha:l==="ultra-botany.webp"?"premultiply":"none",colorSpaceConversion:"none"}),f=l==="ultra-sky.webp";if(o.aborted||m.width!==(f?4096:2048)||m.height!==(f?1024:2048))throw m.close(),o.throwIfAborted(),new Error("Неверный размер карты детализации.");r[d]=m}let a={maps:r};async function u(){if(e===1911){let l=await Pt(xn,o),d=await wt(l,12*1024*1024);o.throwIfAborted(),a.garden=uo(d)}}try{return await Promise.all([...i.map(s),u()]),o.throwIfAborted(),a}catch(l){throw n.abort(),r.forEach(d=>d.close()),l}}var wn="yaroslavl-walk.graphics.v1";function fo(){let e=new URLSearchParams(location.search).get("quality");if(e==="ultra"||e==="standard")return e==="ultra";try{let t=localStorage.getItem(wn);if(t)return t==="ultra"}catch{}return!1}function En(e,t){let n=fo(),o=!1,r=null;function i(){e.setAttribute("aria-pressed",String(o)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем детальные материалы…":o?"Вернуть обычную графику (U)":"Включить улучшенную графику (U)"}function s(){r?.abort(),r=null,i()}function a(c,m){c.draw.setQuality(m),t.paint(c),c.draw.finish(),o=m}function u(c){o=n=!1;try{c.draw.detailed()&&c.draw.discardDetail(),a(c,!1),t.report("Не удалось включить «Ультра». Обычная графика доступна.")}catch(m){t.failed(m)}i()}async function l(){s();let c=t.current();if(!c)return;let m=new AbortController,f;try{if(n&&!c.draw.detailed()){r=m,i();let p=AbortSignal.any([m.signal,AbortSignal.timeout(45e3)]);if(f=await vn(c.world.year,p),p.throwIfAborted(),t.current()?.draw!==c.draw)return;c.draw.install(f)}let g=t.current();g&&g.draw===c.draw&&a(g,n)}catch{let g=t.current();!m.signal.aborted&&g&&g.draw===c.draw&&u(g)}finally{f?.maps.forEach(g=>g.close()),r===m&&(r=null),i()}}function d(){if(t.current()){n=!n;try{localStorage.setItem(wn,n?"ultra":"standard")}catch{}l()}}return e.addEventListener("click",d),{toggle:d,active:()=>o,recover(c){return!o||!c.draw.detailed()||t.current()?.draw!==c.draw?!1:(o=n=!1,c.draw.discardDetail(),i(),t.report("Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой."),!0)},reset(c=!1){s(),c&&(n=!1),o=!1,i()},enter(){s(),o=!1,i(),n&&l()}}}var ct=[[775,379],[765,378],[766,366],[753.45,359.15]];var Tn=32,He=128;function zt(e){let t=1-e,n=o=>t*t*t*ct[0][o]+3*t*t*e*ct[1][o]+3*t*e*e*ct[2][o]+e*e*e*ct[3][o];return{x:n(0),z:n(1)}}var Ie=[0];for(let e=1;e<=He;e++){let t=zt((e-1)/He),n=zt(e/He);Ie.push(Ie[e-1]+Math.hypot(t.x-n.x,t.z-n.z))}var po=Ie[He];function ho(e,t,n){let o=Math.max(0,Math.min(1,(e-t)/(n-t)));return o*o*(3-2*o)}function bo(e){let o=Math.max(0,Math.min(21.6,e-.7)),r=21.6-1.4,i=o<1.4?o*o/(2*1.4):o>r?r-(21.6-o)**2/(2*1.4):o-1.4*.5;return po*i/r}function ir(e){let t=bo(e),n=1;for(;n<He&&Ie[n]<t;)n++;let o=(t-Ie[n-1])/(Ie[n]-Ie[n-1]),r=(a,u)=>ho(e,a,u),i=-52-47*r(.45,4.72)+50*r(4.72,9.3)+13*r(9.3,13.2)-18*r(13.2,21.8)-151*r(23.1,31.25),s=8.5+5*r(.25,2.1)-23*r(2.1,5.1)+24*r(5.1,9.8)-5*r(9.8,13.4)+27*r(13.4,22.7)-35*r(23,28.5);return{...zt((n-1+o)/He),yaw:Math.atan2(Math.sin(i*le),Math.cos(i*le)),pitch:s*le}}var Dt=class{#e=0;advance(t,n){let o=Math.max(0,Math.min(n,Ht));if(!o)return!0;this.#e=Math.min(Tn,this.#e+o);let r=ir(this.#e),i=t.pose,s=(r.x-i.x)/(o*xt),a=(r.z-i.z)/(o*xt),u=Math.cos(i.yaw),l=Math.sin(i.yaw);t.step({side:s*u+a*l,straight:s*l-a*u,turn:0,tilt:0},o),t.look(r.yaw-i.yaw,r.pitch-i.pitch);let d=t.pose;return Math.hypot(d.x-r.x,d.z-r.z)<.025&&this.#e<Tn}},go=Ie.map((e,t)=>zt(t/He));function An(e,t){return go.some(n=>(n.x-e)**2+(n.z-t)**2<.46)}var Mn=32,kn=.755;function yo(e,t){if(t.duration<37.95||t.duration>38.1)throw new Error("Неверная длина звуковой дорожки.");let n=e.createGain();n.gain.value=0,n.connect(e.destination);let o=e.createBufferSource();o.buffer=t,o.loop=!0,o.loopEnd=Mn,o.connect(n),o.start();let r=0;return{active(i,s=e.currentTime){n.gain.cancelScheduledValues(s),n.gain.setTargetAtTime(i?.82:0,s,i?.12:.025)},footstep(i,s=e.currentTime){let a=e.createBufferSource(),u=e.createBiquadFilter(),l=e.createGain(),d=e.createStereoPanner(),c=(r*7+1)%11;a.buffer=t,a.playbackRate.value=.93+.121*(r*23%17)/17,d.pan.value=r%2?.115:-.115,u.type="lowpass",u.frequency.value=i?1260:8900,u.Q.value=.36,l.gain.value=(i?.235:.39)*(.87+r*5%9*.026),a.connect(u).connect(d).connect(l).connect(n),a.start(s,Mn+.5+c*.5,.435),r++}}}function xo(e,t,n){let{x:o,z:r}=t.world.pose;if(n&&t.world.year===1911&&An(o,r))return!1;let[i,s,a]=t.scene.cover;e.drawImage(t.cover,Math.round((o-i)/a),Math.round((r-s)/a),1,1,0,0,1,1);let[u,l]=e.getImageData(0,0,1,1).data;return l>u+2}function Rn(e,t){let n,o,r,i=null,s=!1,a=!1,u=0;function l(){e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем звуки сада…":a?"Выключить звук (V)":"Включить звуки прогулки (V)",o?.active(a&&s)}async function d(){if(r||a){r?.abort(),r=void 0,a=!1,l();return}let c=new AbortController;r=c,l();try{if(n??=new AudioContext,await n.resume(),c.signal.throwIfAborted(),!o){let m=AbortSignal.any([c.signal,AbortSignal.timeout(3e4)]),f=await Pt(or,m),g=await n.decodeAudioData(f);m.throwIfAborted();let p=document.createElement("canvas");p.width=p.height=1,i=p.getContext("2d",{willReadFrequently:!0}),o=yo(n,g)}a=!0}catch{c.signal.aborted||t("Звук недоступен. Прогулку можно продолжить без звука.")}finally{r===c&&(r=void 0,l())}}return e.addEventListener("click",()=>{d()}),{toggle:d,play(c){s=c,u=0,o?.active(s&&a)},walk(c,m,f){!a||!s||!o||m<=0||m>1||(u+=m,!(u<kn)&&(u%=kn,o.footstep(!!i&&xo(i,c,f))))}}}var Ln=45e3,Sn="#lyceum-1911",Fn="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function ye(e,t){e.textContent!==t&&(e.textContent=t),e.hidden=t.length===0}function vo(e,t,n,o){let r=e.clientWidth||1,i=e.clientHeight||1,s=matchMedia("(pointer:coarse)").matches,a=t?n?512*288:s?1280*720:1920*1080:n||s?1920*1080:2880*1620,u=Math.min(4096/Math.max(r,i),Math.sqrt(a/(r*i)),Math.max(1,devicePixelRatio)*(t?1:1.55)),l=Math.max(1,Math.round(r*u*o)),d=Math.max(1,Math.round(i*u*o));e.width!==l&&(e.width=l),e.height!==d&&(e.height=d)}function _n(){let e=ur("yaroslavl-walk"),t=!1,n="capabilities",o=S("#view"),r=S("#details"),i=S("#progress"),s=S("#begin"),a=S("#screen"),u=S("#hint"),l=S("#notice"),d=S("#needle"),c=S("#menu"),m=S("#top"),f=S("#commands"),g=S("#walk"),p=S("#retry"),h=S("#feedback"),b=S("#again"),y=null,E,k,C,G=!1,_=!0,w=!1,P=0,M=0,v="loading",L=0,N=0,U=0,B=-1e4,D=0,te=!1,ie=!1,be=!1,R=null,W="",$=!1,j=new _t,de=matchMedia("(pointer:coarse)"),xe=0,_e=matchMedia("(prefers-reduced-motion: reduce)"),Ee=S("#tour"),me,Ce=Rn(S("#sound"),re),ue=En(S("#quality"),{current:()=>y?.current,paint:x=>I(x,te&&v==="walking"),failed:z,report:re});function Ue(x){Ee.hidden=x!==1911,me=void 0,ue.enter()}function Ze(){return v==="walking"&&!r.open&&!Q.dialog.open&&y?y.current.world:null}function Te(){!y||!k||(k.save(y.current.world)||ye(S("#storage"),Fn),w=!1,P=performance.now())}function re(x,F){clearTimeout(M),C=F,b.hidden=!F,S("#feedback-check").hidden=!F,h.hidden=!x,S("#message").textContent=x,x&&!F&&(M=window.setTimeout(()=>re(""),7600))}function Je(){Ce.play(!1),H.clear(),cancelAnimationFrame(L),L=0,ye(u,""),ye(l,""),v==="walking"&&Te(),re("")}function lt(){if(y){if(v!=="walking"){Q.menu.focus({preventScroll:!0});return}Ce.play(!0),o.focus({preventScroll:!0}),N=performance.now(),j.reset(),xe=0,B=-1e4,be=te,ie=!1,te=!1,ye(l,y.current.world.notice),L=requestAnimationFrame(Z)}}let Q=Xr({available:()=>!!y&&!r.open,freeze:Je,select(x){y&&y.pending!==x&&(Q.progress(x),y.select(x))},cancel:()=>y?.cancel(),resume:lt});function T(x){ye(u,x),D=performance.now()+4900}let H=Sr(o,S("#joystick"),{active:Ze,pause:pe,map:()=>ee(!0),hint:T});function O(x){let F=x==="walking";v=x,document.body.dataset.mode=x,c.hidden=m.hidden=f.hidden=F,g.hidden=!F,S("#actions").hidden=x!=="ready"&&x!=="paused",S("#failure").hidden=x!=="error",S("#loading").hidden=x!=="loading",S("#begin span").textContent=x==="paused"||G?"Продолжить":"Начать прогулку",Q.menu.disabled=x==="loading"||x==="error",S("#about").hidden=x==="loading"||x==="error",o.tabIndex=F?0:-1,F||(Ce.play(!1),H.clear(),ye(l,""),ye(u,""),cancelAnimationFrame(L),L=0)}function I(x,F){vo(o,F,x.slow,F&&ue.active()&&!x.slow?j.factor:1);let X=x.world.pose;try{x.draw.render(X,U)}catch(ce){if($||!ue.recover(x))throw ce;x.draw.render(X,U),x.draw.finish()}d.style.transform=`rotate(${-X.yaw}rad)`,v==="walking"&&ye(l,x.world.notice)}function z(x){ue.reset($),me=void 0,R?.abort(),R=null,y?.dispose(),y=null,Q.close(),re(""),r.open&&r.close(),O("error");let F=Le(x,n==="fetch"||n==="manifest"?"DATA":"RENDER",n);t=F.code==="HTTP_410",p.textContent=t?"Обновить страницу":"Повторить",S("#reason").textContent=e.fail(F),p.focus({preventScroll:!0})}function Z(x){L=0;let F=y?.current;if(!(!F||!Ze()))try{let X=Math.max(0,(x-N)/1e3);N=x;let ce=F.world.pose,ae=H.advance(F.world,X);me&&(ae?(me=void 0,ye(u,"")):(me.advance(F.world,X)||(me=void 0,T("Теперь можно идти в любую сторону")),ae=!0));let ve=F.world.pose;Ce.walk(F,Math.hypot(ve.x-ce.x,ve.z-ce.z),ue.active()),ae&&(!h.hidden&&!C&&re(""),B=x,ie=!0,w=!0),w&&(x-B>400||x-P>=2e3)&&Te();let Me=ie||x-B<(F.slow?620:190),ke=!F.slow&&!_e.matches&&(F.world.pose.x>780||ue.active());!_e.matches&&(!F.slow||Me)&&(U+=Math.min(.24,X)),D<x&&!u.hidden&&ye(u,""),be||=ae||Me!==te||ke;let Ve=ue.active()&&!F.slow,ge=de.matches||!Me?30:60,ut=!Ve||!ke||Me&&!te||x-xe>=1e3/ge-1.6;be&&ut&&F.draw.available()&&(Ve&&(Me||ke)&&j.frame(x,ge),xe=x,I(F,Me||ke),ie=!1,te=Me,be=!1),L=requestAnimationFrame(Z)}catch(X){z(X)}}function oe(){if(!y||v!=="ready"&&v!=="paused"||r.open||Q.dialog.open)return;let x=v==="ready";H.clear(),_=!1,Te(),x&&W&&W===location.hash&&(history.replaceState(null,"",location.pathname+location.search),W=""),O("walking"),lt(),x&&!me&&T(matchMedia("(pointer:coarse)").matches?"Слева ходьба, справа обзор":"Щёлкните по сцене для обзора мышью")}function pe(){Q.cancel();let x=y?.current;if(!(v!=="walking"||!x)){Te(),O("paused"),s.focus({preventScroll:!0});try{I(x,!1)}catch(F){z(F)}}}function ee(x){if(!y||r.open||Q.dialog.open)return;pe();let F=y?.current;if(F){if(S("#history").hidden=x,S("#district").hidden=!x,S("#dialogTitle").textContent=x?"Карта квартала":"О реконструкции",x){let X=Zt(E,F.world.year),ce=S("#mapStatus");ye(ce,""),qr(S("#plan"),F.scene,F.cover,F.world.pose,X),Yr(S("#stops"),X,F.world.year,ae=>{if(!(!r.open||!y||y.current!==F))try{let ve=Ke(F.scene,ae);if(!y.reposition(ve.world)){ye(ce,"Не удалось показать это место. Вы остались в прежней точке.");return}me=void 0,r.close(),oe(),re(ve.message)}catch(ve){z(ve)}})}r.showModal(),r.scrollTop=0}}async function Ae(){if(R||y)return;if($){S("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),n="capabilities";let x=new AbortController;R=x,O("loading"),i.value=0;let F=window.setTimeout(()=>x.abort(new DOMException("timeout","TimeoutError")),Ln),X=null;try{let ce=st(o);n="manifest",e.stage(n);let ae=await Or(x.signal);x.signal.throwIfAborted(),E=ae,Q.configure(ae),k=new vt(ae);let ve=k.read();ye(S("#storage"),ve.kind==="unavailable"?Fn:"");let Me=location.hash===Sn,ke=!Me&&ve.kind==="candidate"?ve.data:void 0,Ve=bn(o,ae);i.value=7;let ge=Wr(ae,location.hash);W=ge||Me?location.hash:"";let ut=fe=>{R===x&&(i.value=fe)};n="fetch",e.scene(ge?.year??ke?.year??Pe,!ge&&!!ke);let ft=ge?await Ve.change(ge.year,ge.view,x.signal,ut):await Ve.initial(ke,x.signal,ut);X=ft.visit,x.signal.throwIfAborted(),G=!ge&&!!ke&&(!ft.message||ke.world!==ae.world),_=!ge&&!G,n="firstFrame",e.stage(n),I(X,!1),X.draw.finish(),i.value=96,await document.fonts.ready;do await $t(x.signal),x.signal.throwIfAborted();while(!X.draw.available());if(ce.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene(X.world.year,G),e.ready(X.world.year),n="ready",y=new Mt(X,{prepare(fe,Qe,dt){if(!AbortSignal.timeout)throw new K("ABORT_TIMEOUT","capabilities");let ar=AbortSignal.any([dt,AbortSignal.timeout(Ln)]);return Ve.change(fe,Qe,ar,Pn=>{ar.aborted||Q.progress(fe,Pn)})},nextFrame:$t,paint(fe){I(fe,!1),fe.draw.finish()},release:nr,commit(fe,Qe){_=!1,te=!1,e.ready(fe.world.year),Q.update(fe.world.year),Ue(fe.world.year),Te(),Q.close(),re(Qe)},failed(fe,Qe){Q.close();let dt=Le(Qe,"DATA","fetch");t=dt.code==="HTTP_410",b.textContent=t?"Обновить страницу":"Повторить",re(`Не удалось открыть ${fe} год. ${e.fail(dt,fe)}`,fe)}}),Q.update(X.world.year),X=null,ge?re(ft.message||ge.name):ve.kind==="invalid"?re("Сохранение повреждено или устарело. Вы у начала маршрута."):re(ft.message),i.value=100,O("ready"),Ue(y.current.world.year)}catch(ce){X&&nr(X),R===x&&z(x.signal.aborted?Le(ce,"TIMEOUT",n):ce)}finally{clearTimeout(F),R===x&&(R=null)}}Ee.addEventListener("click",()=>{if(!(!y||y.current.world.year!==1911||Q.dialog.open||r.open))try{let{world:x}=Ke(y.current.scene,ir(0)),F=U;if(U=0,!y.reposition(x)){U=F,re("Не удалось начать маршрут. Вы остались в прежней точке.");return}me=new Dt,re(""),oe(),T("Начните идти или осмотритесь, чтобы взять управление")}catch(x){z(x)}}),document.addEventListener("keydown",x=>{!y||r.open||Q.dialog.open||x.repeat||x.ctrlKey||x.altKey||x.metaKey||x.shiftKey||(x.code==="KeyU"&&(x.preventDefault(),ue.toggle()),x.code==="KeyV"&&(x.preventDefault(),Ce.toggle()))}),s.addEventListener("click",oe),p.addEventListener("click",()=>t?location.reload():void Ae()),S("#pause").addEventListener("click",pe),S("#map").addEventListener("click",()=>ee(!0)),S("#quickMap").addEventListener("click",()=>ee(!0)),S("#about").addEventListener("click",()=>ee(!1)),S("#close").addEventListener("click",()=>r.close()),Kt(r,()=>r.close()),S("#dismiss").addEventListener("click",()=>re("")),b.addEventListener("click",()=>{t?location.reload():C&&Q.select(C)}),a.hidden=!document.fullscreenEnabled,a.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{a.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let x=!!document.fullscreenElement,F=x?"Выйти из полноэкранного режима":"На весь экран";a.title=F,a.setAttribute("aria-label",F),S("#screen use").setAttribute("href",x?"#shrink":"#expand")}),o.addEventListener("webglcontextlost",x=>{x.preventDefault(),$=!0,z(new K("CONTEXT_LOST","gpu"))}),o.addEventListener("webglcontextrestored",()=>{$=!1,S("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let Y=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(Y),Y=requestAnimationFrame(()=>{let x=y?.current;if(x)try{if(v==="ready"&&_&&!Q.dialog.open){let F=yt(o.clientWidth/o.clientHeight),X=x.world.pose;x.world.look(F.yaw-X.yaw,F.pitch-X.pitch)}I(x,te&&v==="walking")}catch(F){z(F)}})}),window.addEventListener("hashchange",()=>{location.hash===Sn&&(v==="walking"&&Te(),location.reload())}),Ae(),()=>y?.current.world}_n();
