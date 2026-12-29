var G={"ultra-surface.webp":{bytes:1647342,sha256:"75b1e76063816531a434e4c1ca20bfe6c094c740a67afafde760b88147201580"},"ultra-nrm.webp":{bytes:2269122,sha256:"2fff41568e3024b76e0ae1cafbf010a760ab042b128aa15315a697ba43fc730b"},"ultra-botany.webp":{bytes:338728,sha256:"cd4142e565f381a16e70e1817bb3207806a2b5e35f62703700c3646b44324f65"},"ultra-light.webp":{bytes:461830,sha256:"c6374fb127593b1e912d0ef074f2d2b8230649860dd5b6ad2b9f9803f0eedc23"},"ultra-sky.webp":{bytes:245658,sha256:"1a4a6394903b736ec2ba3fd20f53ae9eb5ee2e9ee0fb793395e88752f57cfc97"},"ultra-garden.bin.gz":{bytes:3643848,sha256:"1c0c0cad5bf4f12129064a5f7422a0c1edbba60db8f1930b99d6a26e5d1293b7"},"garden.mp3":{bytes:609009,sha256:"aa8e0a75e8ac276a70f0dbf9f9adfa49b4b219e0f7520978b59fe5ae2a38b3b6"}};var _n={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},ts=Object.keys(_n),se=class extends Error{code;phase;meta;constructor(t,n,o={},r=_n[t]){super(r),this.code=t,this.phase=n,this.meta=o}};function qe(e,t,n,o={}){return e instanceof se?(e.meta={...o,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new se("TIMEOUT",n,o):new se(t,n,o)}function In(e,t,n){let o=e.status,r={asset:t,status:o,expectedVersion:n.slice(0,16)};if(o!==200)throw new se(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",r);if(!e.body)throw new se("FETCH","fetch",r);if(e.headers.get("content-type")?.includes("text/html"))throw new se("MIME","fetch",r);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new se("GZIP_STREAM","unpack",r);return e.body}function Bn(e){let t=n=>{throw new se(n,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function Un(e){let t=document.getElementById("launch-help"),n=t?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),r=performance.now(),i=!1,s=null,a=null,u=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let d=t.querySelector("button");d&&(d.hidden=!0);let c=t.querySelector("span");c&&(c.textContent="Долго загружается?")}function l(d,c){let f=c?.meta,m={route:e,build:n,phase:d,code:c?.code??null,asset:f?.asset??null,expectedVersion:f?.expectedVersion??null,status:f?.status??null,elapsedMs:Math.round(performance.now()-r),bytes:f?.bytes??null,year:s,restored:a,firstFrame:i};for(let y of o)y.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return l("script"),{begin(d){r=performance.now(),i=!1,s=d??null,a=null,t&&(t.hidden=!1),l("capabilities")},stage(d){l(d)},scene(d,c=!1){s=d,a=c,l("fetch")},ready(d){i&&s===d&&!u||(u=!1,i=!0,s=d,t&&(t.hidden=!0),l("ready"))},fail(d,c){u=!0,c!==void 0&&(s=c),l(d.phase,d);let f=d.meta.asset;return d.message+" ["+d.code+(f?" · "+f:"")+"]"}}}var Ae=[1911,1962,2026],Ke=Ae[0];function ke(e){return Ae.some(t=>t===e)}function xt(e,t){return typeof e=="number"&&Object.hasOwn(t.calendar,e)}var Bt=["masonry","land","grove","meadow","water","sky"],te=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Vn=["cover","reflection","landlight","walls"],ot=e=>Vn.some(t=>t===e),Xi=[...te.filter(e=>!ot(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Yi=["mesh.bin.gz","scene.json",...Vn.map(e=>`${e}.webp`)],ji=["placements.json.gz","survey.json"];function It(e,t){return e===Ke?t:`${e}-${t}`}function Ur(e,t){return ot(t)?It(e,`${t}.webp`):`${t}.webp`}var Nn=[...Xi,...Ae.flatMap(e=>Yi.map(t=>It(e,t)))],$i=[...Nn,...Ae.flatMap(e=>ji.map(t=>It(e,t)))];function Cr(e,t){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&t==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var Vr="cal-leaves.bin.gz";function Nr(e){return[e.plan,e.ground,Vr,...e.maps,...e.layers]}function Cn(e){return e===null||ne(e)&&ge(e.id)&&Ne(e.x)&&Ne(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function Ki(e,t){return ne(e)&&ge(e.terrain,1010,t)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(n=>typeof n=="string"&&/^cal-paint-\d{4}\.webp$/.test(n))&&Ne(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(n=>typeof n=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(n))&&new Set(e.layers).size===e.layers.length&&ge(e.objects,1,1e4)&&We(e.selection)&&Cn(e.landmark)&&Cn(e.belfry)&&typeof e.chambers=="boolean"}function z(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function ne(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function ge(e,t=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=n}function Ne(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function pe(e,t){return Array.isArray(e)&&e.length===t&&e.every(Ne)}function We(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function On(e){return pe(e,4)&&e[0]<e[2]&&e[1]<e[3]}function Gn(e,t="local"){let n=ne(e)&&Cr(e.world,e.catalogue);z(ne(e)&&e.format===3&&We(e.baked)&&We(e.chronology)&&We(e.release)&&We(e.world)&&We(e.catalogue)&&pe(e.years,n?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((u,l,d)=>Number.isInteger(u)&&(!l||u>d[l-1]))&&ne(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&ne(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&On(e.zone.bounds)&&ne(e.editions)&&Object.keys(e.editions).length===Ae.length&&ne(e.files),"манифест");let o=new Set(t==="web"?Nn:$i),r=e.sites;if(e.gardens!==void 0){z(!n&&ne(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[u,l,d,c]=e.zone.bounds;for(let[f,m]of Object.entries(e.gardens))z(/^green-[a-z0-9-]{1,48}$/.test(f)&&ne(m)&&typeof m.name=="string"&&m.name.trim()!==""&&m.name.length<=180&&ge(m.start,1010,2026)&&ge(m.end,m.start+1,2027)&&pe(m.view,4)&&m.view[0]>=u&&m.view[0]<=d&&m.view[1]>=l&&m.view[1]<=c&&Math.abs(m.view[2])<=180&&Math.abs(m.view[3])<=60,"точка осмотра сада")}let i=new Set,s=new Set;if(n)z(r===void 0,"предыдущий каталог");else{z(ne(r)&&Object.keys(r).length===9,"памятники Стрелки");for(let[u,l]of Object.entries(r))z(/^[a-z0-9-]{1,60}$/.test(u)&&ne(l)&&ge(l.id)&&!i.has(l.id)&&typeof l.name=="string"&&l.name.trim().length>0&&l.name.length<=240,"запись каталога"),i.add(l.id)}for(let u of e.years){let l=e.calendar[u];if(z(Ki(l,u),`календарь ${u}`),n)z(l.strelka===void 0,"предыдущий календарь");else{let d=l.strelka;z(Array.isArray(d)&&d.length<=i.size&&new Set(d).size===d.length&&d.every(c=>typeof c=="string"&&ne(r)&&Object.hasOwn(r,c)&&l.layers.includes(`cal-model-${c}.bin.gz`)),`маршрут ${u}`);for(let c of d)s.add(c)}for(let d of Nr(l))o.add(d)}z(s.size===i.size,"пропуски в маршруте");let a=new Set;for(let u of Ae){let l=e.editions[u],d=e.calendar[u];z(ne(l)&&l.scene===It(u,"scene.json")&&l.geometry===It(u,"mesh.bin.gz")&&ne(d)&&l.terrain===d.terrain&&We(l.light)&&!a.has(l.light),`эпоха ${u}`),a.add(l.light)}for(let u of o){let l=e.files[u];z(ne(l)&&We(l.sha256)&&ge(l.bytes,1,16777216),u)}return z(Object.keys(e.files).length===o.size,"набор файлов"),e}function Or(e,t){return ne(e)&&Ne(e.x)&&Ne(e.z)&&Ne(e.pitch)&&e.pitch>0&&ge(e.width,2,2048)&&ge(e.depth,2,2048)&&e.x<=t[0]&&e.z<=t[1]&&e.x+(e.width-1)*e.pitch>t[2]&&e.z+(e.depth-1)*e.pitch>t[3]&&pe(e.samples,e.width*e.depth)}function Gr(e){if(!ne(e)||!ge(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&pe(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let o of e.opaque)if(!pe(o,6)||o[4]>=o[5]||Math.hypot(o[0]-o[2],o[1]-o[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,n=e.points;for(let o=0;o<n.length;o++){let r=n[o],i=n[(o+1)%n.length];if(!pe(r,2)||!pe(i,2)||r[0]===i[0]&&r[1]===i[1])return!1;t+=r[0]*i[1]-i[0]*r[1]}return t>1e-5}function vt(e){if(!ne(e)||"soot"in e&&(!Ne(e.soot)||e.soot<0||e.soot>1)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!Bt.some(n=>e.pass===n)||!ge(e.start,0)||!ge(e.length)||e.start%3!==0||e.length%3!==0||!ge(e.offset,0)||!ge(e.count)||!pe(e.box,6))return!1;let t=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||t[1]<=0)?!1:t[0]<=t[3]&&t[1]<=t[4]&&t[2]<=t[5]}function er(e,t=Ke){z(ne(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===t&&(!("selection"in e)||We(e.selection))&&(!("probe"in e)||pe(e.probe,3))&&On(e.bounds)&&ge(e.byteLength,16,64*1024*1024),"версия и границы"),z(Or(e.heights,e.bounds),"рельеф"),z(pe(e.cover,5)&&e.cover[2]>0&&ge(e.cover[3],2,4096)&&ge(e.cover[4],2,4096)&&pe(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&pe(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),z(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(Gr),"препятствия"),z(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(vt),"пакеты геометрии");let n=e.draws;return z(Bt.every(o=>n.some(r=>r.pass===o)),"слои квартала"),e}function wt(e,t){z(e.byteLength===t.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);z(n.getUint32(0,!1)===1498886193,"YW01");let o=n.getUint32(4,!0),r=n.getUint32(8,!0),i=n.getUint32(12,!0);z(o>0&&r>0&&r%3===0&&i>0&&16+o*24+r*4+i*32===e.byteLength,"раскладка буферов");let s=new Float32Array(e,16,o*3),a=new Int8Array(e,16+o*12,o*4),u=new Uint8Array(e,16+o*16,o*4),l=new Uint16Array(e,16+o*20,o*2),d=new Uint32Array(e,16+o*24,r),c=new Float32Array(e,16+o*24+r*4,i*8);for(let f=0;f<s.length;f++)z(Ne(s[f]),"координаты");for(let f=3;f<a.length;f+=4)z(a[f]>=0&&a[f]<=17,"материал");for(let f=0;f<d.length;f++)z(d[f]<o,"индексы");for(let f=0;f<c.length;f++)z(Ne(c[f])&&(f%8<4||c[f]>0),"экземпляры");for(let f of t.draws)z(f.start+f.length<=r&&f.offset+f.count<=i,"диапазоны");return{xyz:s,normals:a,paint:u,uv:l,indices:d,instances:c}}var he=Math.PI/180,Tt=.115,Et=1500,Mt=Math.tan(60*he/2);function qn(e,t){let{x:n,y:o,z:r,yaw:i,pitch:s}=e,a=Math.cos(i),u=Math.sin(i),l=Math.cos(s),d=Math.sin(s),c=[u*l,d,-a*l],f=[a,0,u],m=[-u*d,l,a*d],y=new Float32Array(16);for(let h=0;h<3;h++)y[h*4]=f[h]/(Mt*t),y[h*4+1]=m[h]/Mt,y[h*4+2]=c[h]*(Et+Tt)/(Et-Tt),y[h*4+3]=c[h],f[h]*=Mt*t,m[h]*=Mt;return y[14]=-2*Tt*Et/(Et-Tt),{eye:[n,o,r],right:f,up:m,forward:c,clip:y}}function at(e,t){let n=t.clip,o=t.eye;for(let r=0;r<3;r++)for(let i=-1;i<=1;i+=2){let s=n[3]+i*n[r],a=n[7]+i*n[4+r],u=n[11]+i*n[8+r];if((e[s>0?3:0]-o[0])*s+(e[a>0?4:1]-o[1])*a+(e[u>0?5:2]-o[2])*u+i*n[12+r]<-.05)return!1}return!0}function it(e,t){let n=Math.max(e[0]-t[0],0,t[0]-e[3]),o=Math.max(e[2]-t[2],0,t[2]-e[5]);return n*n+o*o}function Zi(e,t,[n,o,r,i,s,a]){let u=r-n,l=i-o,d=u*u+l*l,c=(t[2]-o)*u-(t[0]-n)*l;if(c*c<.4**2*d)return!1;for(let f=0;f<4;f++){let m=e[f&1?3:0],y=e[f&2?5:2],h=(y-o)*u-(m-n)*l;if(c*h>=0)return!1;let g=c/(c-h),b=(t[0]+g*(m-t[0])-n)*u+(t[2]+g*(y-t[2])-o)*l;if(b<=0||b>=d||t[1]+g*(e[1]-t[1])<=s||t[1]+g*(e[4]-t[1])>=a)return!1}return!0}var st={width:768,height:432};function Wn(e,t,n=[]){let o={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let r of e){let[i,s,a,u,l,d]=r.box;r.pass==="masonry"&&s<0&&l>0&&at([i,-l,a,u,0,d],t)&&o.mirror.push(r),!(r.pass==="meadow"&&it(r.box,t.eye)>54**2)&&(r.pass==="sky"||at(r.box,t)&&!n.some(c=>Zi(r.box,t.eye,c)))&&o[r.pass].push(r)}o.water.length||(o.mirror.length=0);for(let r of Object.values(o))r.sort((i,s)=>it(i.box,t.eye)-it(s.box,t.eye));return o}var Hn=Array.from({length:12},(e,t)=>{let n=.32/Math.cos(Math.PI/12);return[n*Math.cos(t*Math.PI/6),n*Math.sin(t*Math.PI/6)]}),Ji=.0075;function xe(e,t,n){let o=(t-e.x)/e.pitch,r=(n-e.z)/e.pitch,i=Math.floor(o),s=Math.floor(r);if(!Number.isFinite(o)||!Number.isFinite(r)||i<0||s<0||i+1>=e.width||s+1>=e.depth)return null;let a=o-i,u=r-s,l=s*e.width+i,d=e.samples,c=(1-Math.max(a,u))*d[l]+Math.min(a,u)*d[l+e.width+1]+Math.abs(a-u)*d[l+(a>u?1:e.width)];return Number.isFinite(c)?c:null}function Qi(e,t,n){let o=!1,r=Number.POSITIVE_INFINITY,i=0,s=0,a=e.at(-1);for(let u of e){let l=u[0]-a[0],d=u[1]-a[1];a[1]>n!=u[1]>n&&t<a[0]+l*(n-a[1])/d&&(o=!o);let c=Math.max(0,Math.min(1,((t-a[0])*l+(n-a[1])*d)/(l*l+d*d))),f=t-(a[0]+c*l),m=n-(a[1]+c*d),y=f*f+m*m;y<r&&(r=y,i=f,s=m),a=u}return{inside:o,distance:Math.sqrt(r),dx:i,dz:s,needed:.32}}function qr(e,t,n){if("points"in e)return Qi(e.points,t,n);let[o,r,i]=e.circle,s=t-o,a=n-r,u=Math.hypot(s,a);return{inside:u<i,distance:u,dx:s,dz:a,needed:.32+i}}function ea(e){if("circle"in e){let[o,r,i]=e.circle;return[o-i,r-i,o+i,r+i]}let t=e.points.map(o=>o[0]),n=e.points.map(o=>o[1]);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}function Xn(e,t){return`${e},${t}`}function tr(e,t,n){return Math.max(t,Math.min(e,n))}var ct=class{grid;area;#e=new Map;constructor(t,n,o){this.grid=t,this.area=n;for(let r of o){let[i,s,a,u]=ea(r);for(let l=Math.floor((i-.32)/8);l<=Math.floor((a+.32)/8);l++)for(let d=Math.floor((s-.32)/8);d<=Math.floor((u+.32)/8);d++){let c=Xn(l,d),f=this.#e.get(c)??[];f.push(r),this.#e.set(c,f)}}}#t(t,n){return this.#e.get(Xn(Math.floor(t/8),Math.floor(n/8)))??[]}distanceToEdge(t,n){let[o,r,i,s]=this.area;return Math.min(t-o,n-r,i-t,s-n)-.32}support(t,n){if(this.distanceToEdge(t,n)<-1e-8)return"edge";let o=xe(this.grid,t,n);if(o===null)return"unknown";if(o<=.045)return"water";for(let[r,i]of Hn){let s=xe(this.grid,t+r,n+i);if(s===null)return"unknown";if(s<=.045)return"water";if(Math.abs(s-o)>.347)return"slope"}return{x:t,z:n,level:o}}#r(t,n){let o=this.support(t,n);if(typeof o=="string")return o;for(let r of this.#t(t,n)){let i=qr(r,t,n);if(i.inside||i.distance<i.needed-1e-7)return"wall"}return o}safe(t,n){let o=this.#r(t,n);return typeof o=="string"?null:o}#n(){let{samples:t,width:n,pitch:o}=this.grid,r=0,i=0,s=-1/0;for(let a=0;a<t.length;a++){let u=t[a];if(!Number.isFinite(u))return null;s=Math.max(s,u),a%n>0&&(r=Math.max(r,Math.abs(u-t[a-1]))),a>=n&&(i=Math.max(i,Math.abs(u-t[a-n])))}return s>.045?Math.hypot(r,i)/o:null}#o(t,n,o,r){for(let a of this.#t(t,n)){let u=qr(a,t,n);if((u.inside&&"points"in a?-u.distance:u.distance)+o<u.needed-1e-7)return!0}let i=o*r,s=xe(this.grid,t,n);if(s===null)return!1;if(s+i<=.045)return!0;for(let[a,u]of Hn){let l=xe(this.grid,t+a,n+u);if(l!==null&&(l+i<=.045||Math.abs(l-s)>.347+2*i))return!0}return!1}landing(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return{kind:"blocked"};let o=this.#r(t,n);if(typeof o!="string")return{kind:"kept",foot:o};let r=this.#n(),[i,s,a,u]=this.area;if(r===null||a-i<2*.32||u-s<2*.32)return{kind:"blocked"};let l=null,d=1/0,c=(m,y)=>{let h=(m-t)**2+(y-n)**2;if(h>d+1e-10)return!1;let g=this.safe(m,y);return g?((!l||h<d-1e-10||Math.abs(h-d)<=1e-10&&(m<l.x||m===l.x&&y<l.z))&&(l=g,d=h),!0):!1},f=(m,y,h,g)=>{let b=tr(t,m,h),p=tr(n,y,g);if((b-t)**2+(p-n)**2>d+1e-10||c(b,p))return;let v=(m+h)*.5,w=(y+g)*.5,E=Math.hypot(h-m,g-y);if(!this.#o(v,w,E*.5,r)){if(c(v,w),E<=Ji){c(m,y),c(h,y),c(m,g),c(h,g),c(v,p),c(b,w);return}h-m>=g-y?(t<=v&&f(m,y,v,g),f(v,y,h,g),t>v&&f(m,y,v,g)):(n<=w&&f(m,y,h,w),f(m,w,h,g),n>w&&f(m,y,h,w))}};return f(i+.32,s+.32,a-.32,u-.32),l?{kind:"moved",foot:l,reason:o}:{kind:"blocked"}}#i(t,n,o){let[r,i,s,a]=this.area,u=tr(t.x+n,r+.32,s-.32),l=tr(t.z+o,i+.32,a-.32),d=u!==t.x+n||l!==t.z+o?"edge":null,c;for(let m=0;m<4;m++){let y=!1;for(let h of this.#t(u,l)){let g=qr(h,u,l);if(g.distance>=g.needed&&!g.inside)continue;if(c=h.id,d="wall",g.inside||g.distance<1e-9)return{...t,limit:d,object:c};let b=(g.needed-g.distance+1e-6)/g.distance;u+=g.dx*b,l+=g.dz*b,y=!0;break}if(!y)break}let f=this.#r(u,l);return typeof f=="string"?{x:t.x,z:t.z,level:t.level,limit:d??f,object:c}:Math.abs(f.level-t.level)>.0625*1.04||Math.hypot(u-t.x,l-t.z)>Math.hypot(n,o)+1e-4?{x:t.x,z:t.z,level:t.level,limit:"slope"}:{...f,limit:d,object:c}}move(t,n,o){let r=Math.hypot(n,o);if(!Number.isFinite(r)||r>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(r/.0625)),s={x:t.x,z:t.z,level:t.level,limit:null};for(let a=0;a<i;a++)s=this.#i(s,n/i,o/i);return s}};var nr={x:775,z:379,yaw:-52*he,pitch:8.5*he};function or(e){let t=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...nr,yaw:nr.yaw+t*18*he,pitch:nr.pitch-t*4*he}}var ir=2.16,ra=5,Wr=.24,Vt=.0021,Ut=83*he;function rr(e,t,n,o,r){return Number(e.has(t)||o!==void 0&&e.has(o))-Number(e.has(n)||r!==void 0&&e.has(r))}function jn(e){return{straight:rr(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:rr(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:rr(e,"KeyL","KeyJ"),tilt:rr(e,"KeyI","KeyK")}}function Yn(e){return Math.max(-Ut,Math.min(Ut,e))}var Ct=class{year;ground;#e;#t;#r;#n=null;#o;constructor(t,n=nr){this.ground=new ct(t.heights,t.bounds,t.barriers);let o=this.ground.safe(n.x,n.z);if(!o||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=t.year,this.#e=o,this.#t=n.yaw,this.#r=Yn(n.pitch)}get pose(){let{x:t,z:n,level:o}=this.#e;return{x:t,z:n,y:o+1.7,yaw:this.#t,pitch:this.#r}}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:t,z:n}=this.#e;return this.ground.distanceToEdge(t,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return;let o=this.#t+t;this.#t=Math.atan2(Math.sin(o),Math.cos(o)),this.#r=Yn(this.#r+n)}step(t,n,o="walk"){if(!Number.isFinite(n)||n<=0)return;let{side:r,straight:i,turn:s,tilt:a}=t,u=Math.min(n,Wr);if((s||a)&&this.look(s*u*1.52,a*u*1.28),!r&&!i)return;let l=u*(o==="run"?ra:ir)/Math.max(1,Math.hypot(r,i)),d=Math.sin(this.#t),c=Math.cos(this.#t),f=this.ground.move(this.#e,(d*i+c*r)*l,(-c*i+d*r)*l);this.#e=f,this.#n=f.limit,this.#o=f.object}};function $n(e,t){let o=new ct(e.heights,e.bounds,e.barriers).landing(t.x,t.z);if(o.kind==="blocked")return o;let{x:r,z:i}=o.foot,s=new Ct(e,{x:r,z:i,yaw:t.yaw,pitch:t.pitch});return{...o,world:s}}var Kn="yaroslavl-walk:strelka";function Zn(e,t){return`terrain/${e.calendar[t].terrain}`}function Jn(e,t){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,o=Cr(n.world,n.catalogue)&&!!t.sites,r=!!t.gardens&&n.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&n.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",[i,s,a,u]=o?[628,205,944,382]:t.zone.bounds,l=(d,c,f)=>typeof d=="number"&&Number.isFinite(d)&&d>=c&&d<=f;return Object.keys(n).length===13&&n.version===1&&(o||r||n.world===t.world&&n.catalogue===t.catalogue)&&n.zone===t.zone.name&&n.coordinates===1&&n.axes===t.zone.axes&&xt(n.year,t)&&(!o||![1902,1919,2014].includes(n.year))&&n.support===Zn(t,n.year)&&l(n.x,i,a)&&l(n.z,s,u)&&l(n.level,-100,1e3)&&l(n.yaw,-Math.PI,Math.PI)&&l(n.pitch,-Ut,Ut)}function na(e,t){let{x:n,z:o,yaw:r,pitch:i}=e.pose,s=e.ground.safe(n,o);if(!s)throw new Error("Позиция не подтверждена.");let a={version:1,world:t.world,catalogue:t.catalogue,zone:t.zone.name,coordinates:1,axes:t.zone.axes,year:e.year,x:n,z:o,support:Zn(t,e.year),level:s.level,yaw:r,pitch:i};if(!Jn(a,t))throw new Error("Недопустимая позиция.");return a}function Hr(e,t){if(t.year!==e.year)return!1;let n=t.ground.safe(e.x,e.z);return n!==null&&Math.abs(n.level-e.level)<1e-5}var ar=class{#e;#t;#r;#n=!1;constructor(t,n=()=>window.localStorage){this.#e=n,this.#t=t}read(){if(this.#n)return{kind:"unavailable"};let t;try{t=this.#e().getItem(Kn)}catch{return this.#n=!0,{kind:"unavailable"}}if(t===null)return{kind:"empty"};if(!t||t.length>2048)return{kind:"invalid"};try{let n=JSON.parse(t);return Jn(n,this.#t)?(this.#r=t,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(t){if(this.#n)return!1;let n=JSON.stringify(na(t,this.#t));if(n===this.#r)return!0;try{return this.#e().setItem(Kn,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};function oa(e,t,n){let o=Math.hypot(e,t),r=Math.min(o,n),i=Math.max(0,(r/n-.13)/(1-.13)),s=o>0?1/o:0;return{x:r*e*s,y:r*t*s,side:i*e*s,straight:-i*t*s}}var Xr={x:0,y:0,side:0,straight:0},Yr=class{#e;#t;#r=1;#n=Xr;get ids(){return[this.#t,this.#e].flatMap(t=>t?[t.id]:[])}get steering(){return this.#n}get stick(){return this.#e}begin(t,n,o){if(this.ids.includes(t.id))return!1;if(t.x<n*.5){if(this.#e||o.radius<=0)return!1;let r=Math.hypot(t.x-o.x,t.y-o.y)<=o.radius*1.64;this.#e=r?{id:t.id,x:o.x,y:o.y}:t,this.#r=o.radius,this.move(t)}else{if(this.#t)return!1;this.#t=t}return!0}move(t){if(this.#e?.id===t.id&&(this.#n=oa(t.x-this.#e.x,t.y-this.#e.y,this.#r)),this.#t?.id!==t.id)return;let n=t.x-this.#t.x,o=t.y-this.#t.y;if(!(Math.hypot(n,o)<.45))return this.#t=t,{dx:n,dy:o}}end(t){this.#e?.id===t&&(this.#n=Xr,this.#e=void 0),this.#t?.id===t&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#n=Xr}};function Qn(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function eo(e,t,n){let o=new Yr,r=t.querySelector(".thumb");if(!r)throw new Error("Не найден джойстик.");let i=()=>{let{x:d,y:c}=o.steering;r.style.transform=`translate(${d}px, ${c}px)`,t.toggleAttribute("data-held",!!o.stick),o.stick||t.style.removeProperty("transform")};function s(d){document.body.dataset.touch="true";let c=t.getBoundingClientRect(),f=c.x+c.width/2,m=c.y+c.height/2;if(o.begin(Qn(d),e.clientWidth,{x:f,y:m,radius:c.width*.31})){if(o.stick?.id===d.pointerId){let y=o.stick;t.style.transform=`translate(${y.x-f}px,${y.y-m}px)`,i()}e.setPointerCapture(d.pointerId)}}function a(d){let c=o.move(Qn(d));if(c){let f=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));n(c.dx*f,-c.dy*f*.82)}else o.stick?.id===d.pointerId&&i()}function u(d){let c=o.stick?.id===d.pointerId;o.end(d.pointerId),c&&i()}function l(){let d=o.ids;o.clear(),i();for(let c of d)e.hasPointerCapture(c)&&e.releasePointerCapture(c)}return{begin:s,move:a,end:u,clear:l,axes:()=>o.steering}}var ia=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function to(e,t,n,o){let r=new Set,i=new Set,s=!1,a=()=>s||i.size>0;function u(){n.setAttribute("aria-pressed",String(a()))}n.addEventListener("click",()=>{o.active()&&(s=!s,u())});let l=null,d=!1,c=!1,f=null,m=eo(e,t,(p,v)=>{let w=o.active();w&&(w.look(p,v),d=!0,o.hint(""))}),y=()=>{r.clear(),i.clear(),u(),m.clear(),l&&e.hasPointerCapture(l.id)&&e.releasePointerCapture(l.id),l=null,f=null,d=!1,c=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",p=>{if(!(!o.active()||p.metaKey||p.ctrlKey||p.altKey)){if(p.code==="Escape"||p.code==="KeyP"){p.preventDefault(),o.pause();return}if(p.code==="KeyM"&&!p.repeat){p.preventDefault(),o.map();return}if(p.code==="ShiftLeft"||p.code==="ShiftRight"){if(p.repeat)return;i.add(p.code),u()}else ia.has(p.code)&&(p.preventDefault(),p.repeat||r.add(p.code))}}),document.addEventListener("keyup",p=>{r.delete(p.code),i.delete(p.code)&&u()}),window.addEventListener("blur",o.pause),screen.orientation?.addEventListener("change",y),matchMedia("(orientation: portrait)").addEventListener("change",y),window.addEventListener("pagehide",o.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&o.pause()}),e.addEventListener("touchstart",p=>{p.cancelable&&o.active()&&p.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",p=>{if(!(!o.active()||p.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),p.pointerType==="touch"){m.begin(p),o.hint("");return}e.setPointerCapture(p.pointerId),l={id:p.pointerId,x:p.clientX,y:p.clientY,moved:!1}}});let h=()=>{o.active()&&o.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",p=>{if(p.pointerType==="touch"){m.end(p);return}if(!l||l.id!==p.pointerId)return;let v=!l.moved;if(l=null,!o.active()||!v||p.pointerType!=="mouse")return;if(!e.requestPointerLock){h();return}let w={x:p.clientX,y:p.clientY};f=w;let E=()=>{f===w&&(f=null,h())};try{e.requestPointerLock()?.catch(E)}catch{E()}});function g(p){p.pointerType==="touch"?m.end(p):l?.id===p.pointerId&&(l=null)}e.addEventListener("pointercancel",g),e.addEventListener("lostpointercapture",g),document.addEventListener("pointerlockerror",()=>{f&&(f=null,h())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!o.active()||!f){document.exitPointerLock();return}c=!0,l=null,o.hint("")}else c&&(c=!1,o.pause())}),document.addEventListener("mousemove",p=>{let v=o.active();if(v&&document.pointerLockElement===e&&c){if(!p.movementX&&!p.movementY)return;if(f){let{x:w,y:E}=f;if(f=null,p.movementX===-w&&p.movementY===-E)return}v.look(p.movementX*Vt,-p.movementY*Vt),d=!0}}),e.addEventListener("pointermove",p=>{let v=o.active();if(p.pointerType==="touch"){v&&m.move(p);return}if(!v||!l||l.id!==p.pointerId||document.pointerLockElement===e)return;let w=p.clientX-l.x,E=p.clientY-l.y;!l.moved&&Math.hypot(w,E)<3||(v.look(w*Vt,-E*Vt),l={id:p.pointerId,x:p.clientX,y:p.clientY,moved:!0},d=!0,o.hint(""))});function b(p,v){let w=jn(r),{side:E,straight:R}=m.axes();w.side+=E,w.straight+=R;let L=(w.side||w.straight)&&a()?"run":"walk";p.step(w,v,L);let M=d||r.size>0||E!==0||R!==0;return d=!1,{moving:M,gait:L}}return{advance:b,clear:y}}var ae={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var ro=[719,-282],no=14,jr=[ro[0]-Math.sqrt(ae["T16.02"]**2-no**2),ro[1]-no],oo=ae["T16.05"],$r=[694,-309];function sr(e,t){let n=e(...t);if(n===null||!Number.isFinite(n)||n<=0)throw new Error("Нет опоры для объекта 1911 года.");return n}var Nt={east:756.16,north:-316.54,angle:1.007404088974};function Fe(e,t){let{east:n,north:o,angle:r}=Nt;return[n+e*Math.cos(r)-t*Math.sin(r),o+e*Math.sin(r)+t*Math.cos(r)]}var io=Fe(10.24,14.87);var Pe={from:1911,to:1912},Je=e=>Pe.from<=e&&e<Pe.to;var sa={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},ao={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},Ot={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},ca={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},so={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},la={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},Ze={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},ua={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function de(e,t,n,o,r=0){return{id:e,cover:t,...Pe,...n,priority:ua[t],points:o,width:r}}var Gt=de("sobornaya","square",sa,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),Kr=[Gt,de("west-yard","court",ao,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),de("school-yard","court",ao,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),de("volga","bank",so,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),de("kotorosl","bank",so,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),de("orchard","turf",Ot,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),de("north-verge","turf",Ot,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),de("west-verge","turf",Ot,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),de("carriage-verge","worn",ca,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),de("belfry-verge","turf",Ot,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),de("lime-verge","turf",Ot,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),de("through","foot",Ze,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),de("cathedral","foot",Ze,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],ae["T18.02"]),de("carriage","cart",la,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],ae["T18.03"]),de("crossing","sand",Ze,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),de("close","foot",Ze,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),de("school","sand",Ze,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),de("south","foot",Ze,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),de("bypass","foot",Ze,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),de("riverside","foot",Ze,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],co=ae["T17.01"]*ae["T17.02"],lo=Math.atan2(-18.8,35.5),fa={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},uo={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},Zr=.16*.73,fo=ae["T14.07"]/2+Zr,Jr=[{id:"chain-road",...Pe,...fa,a:[676.5-co*Math.cos(lo),-281.66-co*Math.sin(lo)],b:[676.5,-281.66],spans:ae["T17.01"],linked:!0},{id:"portico-south",...Pe,...uo,a:[732.98,-322.05],b:Fe(-fo,16.65),spans:6,linked:!1},{id:"portico-north",...Pe,...uo,a:Fe(fo,16.65),b:[749.48,-295.8],spans:5,linked:!1}],Qr={id:"pendant",...Pe,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},cr={id:"west-door",...Pe,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},mo=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],Fs=[...new Set([...Kr,...Jr,Qr,cr].flatMap(e=>e.sources))];var N={matte:0,iron:1,glass:2,blade:3,wood:4},At=10,en=([e,t,n],[o,r,i])=>[e-o,t-r,n-i],tn=([e,t,n],[o,r,i])=>[t*i-n*r,n*o-e*i,e*r-t*o],rn=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function ee(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var me=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,n,o,r,i=N.matte,s=r){let a=rn(tn(en(n,t),en(o,t)));this.vertices.push(...t,...a,...r,i,...n,...a,...r,i,...o,...a,...s,i)}quad(t,n,o,r,i,s){this.triangle(t,n,o,i,s),this.triangle(t,o,r,i,s)}box(t,n,o,r){let i=s=>[t[0]+((s&1)-.5)*n[0],t[1]+((s>>1&1)-.5)*n[1],t[2]+((s>>2&1)-.5)*n[2]];for(let[s,a,u,l]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(i(s),i(a),i(u),i(l),o,r)}tube(t,n,o,r,i,s=N.matte,a=8){let u=rn(en(n,t)),l=rn(tn(Math.abs(u[2])>.94?[0,1,0]:[0,0,1],u)),d=tn(u,l),c=(f,m,y)=>{let h=(y+.5)*2*Math.PI/a,g=m*Math.cos(h),b=m*Math.sin(h);return[f[0]+g*l[0]+b*d[0],f[1]+g*l[1]+b*d[1],f[2]+g*l[2]+b*d[2]]};for(let f=0;f<a;f++){let m=c(t,o,f),y=c(t,o,f+1),h=c(n,r,f+1),g=c(n,r,f);o>0&&this.triangle(m,y,h,i,s),r>0&&this.triangle(m,h,g,i,s)}}turn(t,n,o,r=10){for(let i=1;i<o.length;i++){let[s,a]=o[i-1],[u,l,d,c]=o[i];this.tube([t,n,s],[t,n,u],a,l,d,c,r)}}};var po="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",da={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},qt=[.125,.16,.17],lr=[.718,.686,.621],ho=[.71,.535,.248],nn=[.252,.145,.082];function ma(e){let t=[.861,.831,.736],n=14.866-.59;e.box([0,13.016,n],[18.2,.548,.928],t);for(let o of[n-.456,n+.456])e.box([0,13.291,o],[18.26,.105,.061],lr);for(let[o,r]of[...po].entries()){if(r===" ")continue;let i=(po.length-1-2*o)*.302,s=a=>[i+(.5-Number(a[0])/5)*.352,13.329,n-.277+Number(a[1])*.083];for(let a of da[r].split("|")){let u=a.split(" ").map(s);for(let l=1;l<u.length;l++)e.tube(u[l-1],u[l],.033,.033,[.246,.188,.107],N.iron,5)}}}var ze={back:9.9,depth:1.36,halfWidth:1.46};function on(e){let t=new me,{back:n,depth:o,halfWidth:r}=ze,i=ae["T14.05"],s=ae["T14.06"];for(let u=0;u<i;u++){let l=o-u*.242,d=(u+1)*s,c=2*(r-.042*u);t.box([0,n+l/2-.035,d-.117],[c,l,.19],ee(lr,.84+.034*u)),t.box([0,n+l/2,d-.018],[c+.025,l,.036],lr)}for(let u of[-1,1]){let l=u*.547;if(t.box([l,n+.04,1.52],[1.08,.12,1.91],nn,N.wood),t.box([u*1.14,n+.1,1.51],[.14,.2,2.025],lr),!!e){for(let d of[1.01,1.91])t.box([l,n+.119,d],[.85,.052,.654],ee(nn,1.58),N.wood),t.box([l,n+.146,d],[.74,.039,.546],ee(nn,.75),N.wood);t.box([u*.102,n+.141,1.464],[.071,.048,.29],ho,N.iron),t.tube([u*.102,n+.16,1.464],[u*.102,n+.26,1.464],.035,.059,ho,N.iron)}}let a=n+ae["T14.04"];for(let u of[-1,1]){let l=u*1.676;t.quad([0,n-.08,3.126],[l,n-.08,2.708],[l,a,2.708],[0,a,3.126],qt,N.iron),t.tube([l,n,2.718],[l,a,2.718],.073,.073,qt,N.iron),t.tube([l,a,2.718],[0,a,3.135],.056,.056,ee(qt,1.52),N.iron),t.tube([u*1.369,n+.01,2.065],[u*1.369,a-.16,2.687],.04,.04,qt,N.iron)}return t.triangle([-1.66,a-.04,2.717],[0,a-.04,3.126],[1.66,a-.04,2.717],ee(qt,1.31),N.iron),e&&ma(t),t}var ce=[.135,.151,.143],ue=[.269,.246,.193],De=[.727,.687,.589],bo=[.804,.772,.673],lt=[.232,.155,.106],{wood:kt,glass:ur}=N,X=N.iron,fr=1.029,dr=.815,Rt={reach:.92,level:5.15,angle:1.139};function an(e){let t=new me;if(!e)return t.turn(0,0,[[-.14,.161,De],[.9,.13,De],[fr,0,ce]],6),t;t.turn(0,0,[[-.14,.175,De],[.085,.175,ee(De,.6)],[.124,.16,De],[.16,.158,ee(De,.86)],[.187,.142,bo],[.763,.137,De],[.773,.14,ue,X],[.86,.14,ce,X],[.87,.137,ue,X],[.92,.137,bo],[.938,.149,ce,X],[.971,.149,ue,X],[1.016,.057,ce,X],[fr,0,ue,X]],8);for(let n of[-1,1])t.tube([n*.11,0,dr],[n*.175,0,dr],.029,.025,ce,X,6);return t}function yo(){let e=new me,t=(n,o)=>{let r=n*Math.PI/6,i=o*Math.PI/2+.785,s=.0096*Math.cos(i);return[(.064+s)*Math.cos(r),.0096*Math.sin(i),(.03+s)*Math.sin(r)]};for(let n=0;n<12;n++)for(let o=0;o<4;o++)e.quad(t(n,o),t(n,o+1),t(n+1,o+1),t(n+1,o),ce,X);return e}function go(){let e=new me;return e.tube([-.51,0,0],[.51,0,0],.017,.017,ce,X,5),e}function xo(){let e=new me;e.turn(0,0,[[-.18,.18,ce],[.14,.18,ce],[.21,.12,ue],[.65,.105,ce],[.71,.077,ue],[2.95,.048,ce],[3.22,.164,ce]]),e.turn(0,0,[[3.19,.25,ce],[3.25,.25,ue],[3.68,.301,[.695,.72,.69],ur],[3.692,.347,ce],[3.742,.34,ue],[3.938,.076,ce],[4.032,0,ue]],4);for(let t of[-1,1])for(let n of[-1,1])e.tube([.175*t,.175*n,3.239],[.217*t,.217*n,3.68],.022,.025,ce,X,4);return e}function sn(e){let t=new me;t.turn(0,0,[[-.19,.166,lt],[.13,.16,ce,X],[.23,.116,ue,X],[5.7,.079,lt,kt],[5.82,.095,ce,X],[5.85,0,ue,X]],e?10:6);let n=Rt.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[n,0,5.89],[n,0,5.49]],r=(s,a)=>{for(let u=1;u<s.length;u++)t.tube(s[u-1],s[u],a,a,ce,X,6)};if(r(o,.029),e){r([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),r([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let s of[.48,.63,2.1,5.13,5.64])t.tube([0,0,s],[0,0,s+.073],.135-s*.007,.135-s*.007,ce,X,10)}let i=[.71,.737,.69];return t.turn(n,0,[[4.91,0,ce],[4.964,.088,ue,X],[5.044,.182,i,ur],[5.171,.206,i,ur],[5.271,.157,i,ur],[5.288,.237,ce,X],[5.326,.24,ue,X],[5.379,.115,ce,X],[5.485,.09,ce,X],[5.516,0,ue,X]],e?12:6),t}function pa(e,t){let i=[.74,.695,.566],s=[.225,.231,.229],a=(u,l)=>{let d=u/8,c=Math.max(0,1-d*d*13);return[l,1.527*d,4.12+.032+.39*(1-d*d)+.19*c-.08*(-1.128-l)]};e.box([-1.128,0,4.12],[.103,3.292,.102],i,X);for(let u=-8;u<8;u++){let l=a(u,-1.128),d=a(u+1,-1.128);e.quad(l,a(u,0),a(u+1,0),d,s,X),e.tube(l,d,.043,.043,i,X,6),t&&u%3===0&&e.tube(l,a(u,0),.015,.015,ue,X,4)}for(let u of[-1,1]){let l=u*1.29;if(e.box([-.55,l,4.12],[1.1,.106,.094],ue,X),e.box([-1.034,l,.633],[.214,.214,.59],De),e.tube([-1.034,l,.9],[-1.034,l,4.12],.07,.054,i,X,8),e.tube([-1.034,l,3.54],[-1.034,.66*l,4.12],.028,.028,i,X,6),e.tube([-1.034,l,3.54],[-.63,l,4.12],.028,.028,ue,X,6),!!t){for(let d of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,l,[[d-.058,.059,ue],[d,.112,ue,X],[d+.038,.106,i,X],[d+.075,.052,ue,X]],8);for(let[d,c,f]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=y=>{let h=y*Math.PI/6,g=f*(1.385-.069*y);return[-1.128,u*(d+g*Math.sin(h)),c-g*Math.cos(h)]};for(let y=0;y<15;y++)e.tube(m(y),m(y+1),.019,.019,i,X,4)}e.tube([-1.128,0,4.12],[-1.128,u*.398,4.47],.025,.025,i,X,5),e.tube([-1.128,u*.42,4.14],[-1.128,u*1.1,4.332],.02,.02,i,X,5)}}if(t){for(let u=-10;u<=10;u++)e.tube([-1.128,u*.115,4.084],[-1.128,u*.115,3.971],.043,.01,i,X,4);e.turn(-1.128,0,[[4.68,.061,ue],[4.776,.077,i,X],[4.887,0,i,X]],8)}}function cn(e){let t=new me;for(let n=0;n<5;n++){let o=ae["T16.09"]-.245*n,r=3.37-.115*n,i=ae["T16.08"]*(n+1)/5;t.box([-.5*o+.05,0,i-.13],[o,r,.2],ee(De,.81+n*.04)),t.box([-.5*o,0,i-.017],[o,r+.04,.034],De)}t.box([-.194,0,1.786],[.298,2.2,2.82],ee(lt,.57),kt),t.box([-.275,0,3.251],[.316,2.378,.201],ee(De,.77));for(let n of[-1,1]){let o=n*1.134;t.box([-.237,o,1.785],[.346,.224,2.81],ee(De,.9));let r=n*.508;if(t.box([-.371,r,1.765],[.055,.979,2.705],ee(lt,1.31),kt),!e)continue;for(let[s,a]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,r,s],[.031,.779,a],ee(lt,.79),kt),t.box([-.421,r,s],[.031,.715,a-.061],ee(lt,1.6),kt),t.box([-.441,r,s],[.031,.602,a-.141],ee(lt,1.23),kt);let i=[.689,.512,.266];for(let s of[1.374,1.588])t.tube([-.403,n*.092,s],[-.518,n*.092,s],.038,.033,i,X);t.tube([-.518,n*.092,1.35],[-.518,n*.092,1.613],.026,.026,i,X)}return pa(t,e),t}var mr={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};function He(e,t,n=[1,1,1],o=1,r=0){return{point:e,yaw:t,size:n,tint:o,pitch:r}}var vo=ae["T17.03"]/fr;function ba(e,t,n,o){let r=t[0]-e[0],i=t[1]-e[1],s=Math.hypot(r,i),a=ae["T17.04"]+.012*Math.sin(o*2.4),u=d=>[e[0]+d*r,e[1]+d*i,e[2]+dr*vo+(t[2]-e[2])*d-4*a*d*(1-d)];function l(d,c){let f=[];for(let m=0;m<d;m++){let y=(m+.5)/d,h=(t[2]-e[2]+4*a*(2*y-1))/d,g=Math.atan2(h,s/d),b=Math.hypot(s/d,h),p=c?b/.102:b;f.push(He(u(y),n,[p,1,1],c&&m%2?-1:1,g))}return f}return{centre:u(.5),links:l(Math.round(s/.102),!0),line:l(10,!1)}}function Wt(e,[t,n]){let o=e(t,n);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[t,n,o]}function wo(e,t=!1){let n=[],o=[],r=[],i=[];for(let{a:_,b:U,spans:O,linked:F}of Jr){let V=Math.atan2(U[1]-_[1],U[0]-_[0]),K;for(let oe=0;oe<=O;oe++){let P=_[0]+(U[0]-_[0])*oe/O,Y=_[1]+(U[1]-_[1])*oe/O,re=Wt(e,[P,Y]),J=F?1:.73;r.push(He(re,V,[J,J,F?vo:J],.91+.12*(oe*7%11)/10)),F&&K&&i.push(ba(K,re,V,oe-1)),K=re,o.push([P,Y,.17*J]),F||n.push({host:"school",edge:[P,Y,P,Y,Zr]})}F&&n.push({host:"cathedral",edge:[..._,...U,.16]})}let s=He(Wt(e,Qr.at),Rt.angle),[a,u,l]=s.point;n.push({host:"tower",edge:[a,u,a,u,.16]}),o.push([a,u,.18]);let d={type:"pendant",x:a+Rt.reach*Math.cos(s.yaw),y:u+Rt.reach*Math.sin(s.yaw),z:l+Rt.level},c=He(Wt(e,cr.at),cr.angle),f=Math.cos(c.yaw),m=Math.sin(c.yaw),y=(_,U)=>[c.point[0]-U*f-_*m,c.point[1]-U*m+_*f],h=ae["T16.09"],g=[y(-1.72,0),y(-1.72,h),y(1.72,h),y(1.72,0)],b=h/2;n.push({host:"cathedral",edge:[...y(-1.72+b,b),...y(1.72-b,b),b]});let[p,v]=mr.lamp;function w([_,U]){if(t)return o.push([_,U,.18]),n.push({host:"school",edge:[_,U,_,U,.15]}),He(Wt(e,[_,U]),.33,[1,1,ae["T14.09"]/4.032])}let E=w([p,v]),R=w(io),L=Wt(e,Fe(0,ze.back)),M=He([Nt.east,Nt.north,L[2]],Nt.angle),B=ze.depth/2,A=ze.halfWidth-B,T=ze.back+B;n.push({host:"school",edge:[...Fe(-A,T),...Fe(A,T),B]});let S=[Fe(-ze.halfWidth,ze.back),Fe(ze.halfWidth,ze.back),Fe(ze.halfWidth,T+B),Fe(-ze.halfWidth,T+B)];return{posts:r,spans:i,pole:s,portal:c,steps:g,emitter:d,feet:o,barriers:n,lamp:E,opposite:R,door:M,treads:S}}var Yt=[620,-370,176,160],[Ht,ut,To,ln]=Yt,be=2.5,ya=Math.SQRT1_2/be,Te=To*be,ft=ln*be,Qe=Te*ft,un=e=>Math.min(1,Math.max(0,e)),St=e=>{let t=un(e);return t*t*(3-2*t)},pr=e=>Math.round(255*un(e));function jt(e,t){let n=Math.floor((e-Ht)*be),o=Math.floor((t-ut)*be);return n<0||o<0||n>=Te||o>=ft?-1:n+o*Te}function Xt(e,t,n,o=!1){let r=1/0,i=!1,s=e[o?e.length-1:0],a=s[0],u=s[1];for(let l=o?0:1;l<e.length;l++){let d=e[l][0],c=e[l][1],f=d-a,m=c-u,y=un(((t-a)*f+(n-u)*m)/(f*f+m*m||1)),h=t-a-f*y,g=n-u-m*y;r=Math.min(r,h*h+g*g),o&&u>n!=c>n&&t<a+(n-u)*f/m&&(i=!i),a=d,u=c}return Math.sqrt(r)*(o&&!i?-1:1)}function hr(e,t,n){let o=To,r=0,i=ln,s=0;for(let[c,f]of e)o=Math.min(o,c-Ht-t),r=Math.max(r,c-Ht+t),i=Math.min(i,f-ut-t),s=Math.max(s,f-ut+t);let a=Math.max(0,Math.floor(o*be)),u=Math.min(Te,Math.ceil(r*be)),l=Math.max(0,Math.floor(i*be)),d=Math.min(ft,Math.ceil(s*be));for(let c=l;c<d;c++)for(let f=a;f<u;f++)n(f+c*Te,Ht+(f+.5)/be,ut+(c+.5)/be)}function ga(e){let t=new Float32Array(Qe).fill(10),n=[];for(let o of e){if(o.length<3)continue;let r=ln,i=0;for(let[,s]of o)r=Math.min(r,s-ut),i=Math.max(i,s-ut);for(let s=Math.max(0,Math.floor(r*be));s<Math.min(ft,Math.ceil(i*be));s++){n.length=0;let a=ut+(s+.5)/be,[u,l]=o[o.length-1];for(let[d,c]of o)l>a!=c>a&&n.push((u+(d-u)*(a-l)/(c-l)-Ht)*be),u=d,l=c;n.sort((d,c)=>d-c);for(let d=1;d<n.length;d+=2){let c=Math.max(0,Math.floor(n[d-1])),f=Math.min(Te,Math.ceil(n[d]));f>c&&t.fill(0,s*Te+c,s*Te+f)}}}for(let o of[1,-1]){let r=o*Te;for(let i=1;i<ft;i++){let s=o===1?i*Te:Qe-1-i*Te;for(let a=0;a<Te;a++){let u=s+a*o,l=Math.min(t[u],t[u-r]+1/be);a>0&&(l=Math.min(l,t[u-o]+1/be,t[u-r-o]+Math.SQRT2/be)),a+1<Te&&(l=Math.min(l,t[u-r+o]+Math.SQRT2/be)),t[u]=l}}}return t}var et=1,xa=2;function Eo(e,t){let n=new Uint8Array(Qe*4),o=new Uint8Array(Qe),r=new Uint8Array(Qe),i=new Float32Array(Qe),s=ga(e.walls);hr(Gt.points,0,(c,f,m)=>{let y=Xt(Gt.points,f,m,!0);if(y<=0||(e.level(f,m)??0)<.35)return;let h=4*c;i[c]=.46*Math.sin(f*1.03-m*.69)+.32*Math.sin(m*1.7+f*.72)+.22*Math.cos(f*3.1+m*2.7),n[h+1]=pr(.28+.047*i[c]),n[h+2]=255,n[h+3]=Math.round(128*St(y/8))});function a(c,f,m){n[c]=Math.round(n[c]+(f-n[c])*m)}function u(c){let{points:f,cover:m}=c;hr(f,0,(y,h,g)=>{let b=y*4;if(!n[b+3])return;let p=Xt(f,h,g,!0),v=St((p+1.23*i[y])/(m==="bank"?6:3));m==="court"?a(b+1,110,v):a(b,pr((m==="bank"?.94:m==="worn"?.58:.8)+.15*i[y]),v)})}function l({points:c,width:f},m){let y=f*.5;hr(c,y+1.7,(h,g,b)=>{let p=h*4;if(!n[p+3])return;let v=Xt(c,g,b),w=y-v,E=St(.49+w*.71+.345*i[h]);if(m==="verge"){a(p,204,E);return}w>=-ya&&(r[h]=et),a(p,0,Math.max(E,St(.68+w*1.6)));let R=(m==="sand"?228:m==="foot"?189:158)+i[h]*13;a(p+1,R,E),m==="cart"&&(n[p+2]=pr(v/2.5))})}for(let c of[...Kr].sort((f,m)=>f.priority-m.priority)){if(c===Gt)continue;let{cover:f}=c;f==="cart"||f==="foot"||f==="sand"?l(c,f):u(c)}for(let c of e.verge)l(c,"verge");for(let c of e.ways)l(c,"sand");function d([c,f,m],y){let h=y?3.5+m:1.05+m;hr([[c,f]],h,(g,b,p)=>{let v=Math.hypot(c-b,f-p)-m,w=g*4;if(!(v>h||!n[w+3])){if(y){let E=St(1-v/3.5);o[g]=Math.max(o[g],pr(E)),n[w]=Math.round(n[w]*(1-E*.68)),n[w+1]=Math.round(n[w+1]*(1-E*.67)),v<.62&&(r[g]|=xa)}else v<.28&&(r[g]|=et);s[g]=Math.min(s[g],Math.max(0,v)*(y?.83:1.86))}})}for(let c=0;c<Qe;c++)s[c]<.51&&(r[c]=et);for(let c of e.stems)d(c,!0);for(let c of t)d(c,!1);for(let c=0;c<Qe;c++){let f=c*4;if(!n[f+3]){r[c]=et;continue}let m=s[c];m<2.1&&(n[f]=Math.round(n[f]*St(m/.93)),n[f+3]===128&&(n[f+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:n,shelter:o,blocked:r}}function fn(e){if(e!=="#sobornaya-1911")return;let[,t,n,o,r,i]=mo;return{name:t,year:Pe.from,view:{x:n,z:-o,yaw:r*he,pitch:-i*he}}}function va(e,[t,n,o,r,i]){let s=Math.atan2(r-n,o-t),a=Math.cos(s)*i,u=Math.sin(s)*i;return{id:e,points:[[t-a-u,-n+u-a],[o+a-u,-r-u-a],[o+a+u,-r-u+a],[t-a+u,-n+u+a]]}}function Mo(e,t){let n=t.calendar[e.year],o=t.sites?.["demidov-law"];if(!Je(e.year)||!o||!n.strelka?.includes("demidov-law")||n.landmark?.key!=="usp-19"||n.belfry?.key!=="bell-19")return;let r={school:o.id,cathedral:n.landmark.id,tower:n.belfry.id};if(!Object.values(r).every(l=>e.barriers.some(d=>d.id===l)))return;let i=(l,d)=>xe(e.heights,l,-d),s=wo(i,!0),a={level:i,stems:[],walls:[s.steps,s.treads],ways:[],verge:[]};for(let l of e.barriers)if("circle"in l){let[d,c,f]=l.circle;a.stems.push([d,-c,f])}else a.walls.push(l.points.map(([d,c])=>[d,-c]));for(let l of mr.ways){let d={width:l.width,points:l.points.map(([c,f])=>[c,f])};(l.cover==="verge"?a.verge:a.ways).push(d)}let u=Eo(a,s.feet);return{fixtures:s,field:u,terrain:{level:i,stems:a.stems},surveyed:e.barriers,barriers:s.barriers.map(({host:l,edge:d})=>va(r[l],d))}}function br([e,t],n){let o=Math.cos(n),r=Math.sin(n);return(i,s)=>[e+i*o-s*r,t+i*r+s*o]}function wa(e,t,n,o){let r=br(e,t),i=n/2,s=o/2;return[r(-i,-s),r(i,-s),r(i,s),r(-i,s)]}var Ta={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function Ea(e,[t,n,o],r,i,s,a){let u=r/2,l=i/2,d=o+s,c=[t-u,n-l,o],f=[t+u,n-l,o],m=[t+u,n+l,o],y=[t-u,n+l,o],h=Math.max(0,u-l*.81),g=[t-h,n,d],b=[t+h,n,d];e.quad(c,f,b,g,a,N.iron),e.triangle(f,m,b,ee(a,.92),N.iron),e.quad(m,y,g,b,a,N.iron),e.triangle(y,c,g,ee(a,.92),N.iron),e.box([t,n,o-.07],[r,i,.14],a,N.iron),e.box([t,n,d],[h*2+.09,.096,.073],ee(a,1.08),N.iron)}var dn={key:"house-w1185575013",source:[683.515,-327.275],extent:[4.8,4.42],triangles:84};function Ma(e){let t=ae["T16.11"],n=ae["T16.12"],o=dn.source,r=-.59967,i=new me,{stone:s,chalk:a,plaster:u,tin:l,panes:d,wood:c}=Ta;i.box([0,0,-.116],[t,n,1.145],s),i.box([0,0,1.977],[t-.13,n-.13,3.05],ee(u,.93)),i.box([0,0,3.47],[t+.08,n+.08,.22],a);for(let f of[-1,1]){for(let m=-2;m<=2;m++){let y=m*2.15,h=f*n/2;if(f===1&&m===0){i.box([y,h,1.29],[1.56,.19,2.38],a),i.box([y,h+.075,1.25],[1.34,.12,2.22],ee(c,.69),N.wood),i.box([y,h+.162,.066],[1.63,.406,.229],s);continue}i.box([y,h,1.904],[1.17,.169,1.846],a),i.box([y,h+f*.087,1.898],[.961,.033,1.626],d),i.box([y,h+f*.106,1.898],[.044,.051,1.663],u),i.box([y,h+f*.105,2.149],[1.065,.044,.061],u),i.box([y,h+f*.105,1.022],[1.363,.171,.102],a)}for(let m of[-1,0,1]){let y=f*t/2;i.box([y,m*2.395,1.9],[.16,1.16,1.82],a),i.box([y+f*.08,m*2.395,1.9],[.029,.934,1.592],d),i.box([y+f*.107,m*2.395,1.9],[.035,.059,1.62],u)}}return Ea(i,[0,0,3.693],t+.69,n+.69,1.757,l),i.box([1.98,.94,5.235],[.664,.68,1.923],s),i.box([1.98,.94,6.143],[.808,.82,.16],u),{...dn,centre:o,angle:r,floor:sr(e,o),walls:[wa(o,r,t+.28,n+.28)],data:i.data}}var Ao=new Map([[dn.key,Ma]]);function ko(e,t,n){if(!n.length)return;let o=t.xyz.length/3,r=t.indices.length,i=n.reduce((f,m)=>f+m.vertices,o),s=n.reduce((f,m)=>f+m.indices,r),a=new Float32Array(3*i),u=new Int8Array(4*i),l=new Uint8Array(4*i),d=new Uint16Array(2*i),c=new Uint32Array(s);a.set(t.xyz),u.set(t.normals),l.set(t.paint),d.set(t.uv),c.set(t.indices),Object.assign(t,{xyz:a,normals:u,paint:l,uv:d,indices:c});for(let f of n)e.draws.push(...f.write(t,o,r)),o+=f.vertices,r+=f.indices}function Ro({centre:e,angle:t,floor:n,data:o}){let r=o.length/At;return{vertices:r,indices:r,write({xyz:i,normals:s,paint:a,indices:u},l,d){let c=[1/0,1/0,1/0,-1/0,-1/0,-1/0],f=br(e,t),m=br([0,0],t);for(let y=0;y<r;y++){let h=l+y,g=y*At,[b,p]=f(o[g],o[g+1]),[v,w]=m(o[g+3],o[g+4]);i[h*3]=b,i[h*3+1]=n+o[g+2],i[h*3+2]=-p,s[h*4]=Math.round(127*v),s[h*4+1]=Math.round(127*o[g+5]),s[h*4+2]=Math.round(-127*w);let E=o[g+9];s[h*4+3]=E===N.iron?4:E===N.wood?7:E===N.glass?6:1;for(let R=0;R<3;R++)a[h*4+R]=Math.min(255,Math.round(255*o[g+6+R])),c[R]=Math.min(c[R],i[h*3+R]),c[R+3]=Math.max(c[R+3],i[h*3+R]);a[h*4+3]=151,u[d+y]=h}return[{pass:"masonry",start:d,length:r,box:c,offset:0,count:1}]}}}function So(e,[t,n],o,r,i){let s=e.filter(a=>a.pass==="masonry"&&a.offset===0&&a.box[0]>=t-o&&a.box[3]<=t+o&&a.box[2]>=-n-r&&a.box[5]<=-n+r);if(s.reduce((a,u)=>a+u.length,0)!==i*3)throw new Error("Изменилась геометрия базового выпуска. Проверьте привязку Стрелки.");return s}function mn(e){let{landmark:t,belfry:n}=e.place??{};return Je(e.year)&&t?.key==="usp-19"&&n?.key==="bell-19"&&[t,n].every(o=>e.barriers.some(r=>r.id===o.id))}function Lo(e,t){let n=e.place;if(!mn(e)||!n?.belfry)return;let o=n.belfry,[r,i]=jr,[s,a]=$r;if(Math.hypot(o.x-s,o.z+a)>.01)throw new Error("Изменилась привязка колокольни.");let u=So(e.draws,$r,9.33,9.33,13272),l=Math.min(...u.map(b=>b.box[1])),d=Math.max(...u.map(b=>b.box[4])),c=oo/(d-l),f=sr((b,p)=>xe(e.heights,b,-p),jr),m=r-s,y=a-i,h=new Set;for(let b of u){for(let p=b.start;p<b.start+b.length;p++){let v=t.indices[p];if(h.has(v))continue;h.add(v);let w=3*v;t.xyz[w]+=m,t.xyz[w+1]=f+(t.xyz[w+1]-l)*c,t.xyz[w+2]+=y;let E=4*v,R=t.normals,L=127/(Math.hypot(R[E],R[E+1]/c,R[E+2])||127);R[E]=Math.round(R[E]*L),R[E+1]=Math.round(R[E+1]/c*L),R[E+2]=Math.round(R[E+2]*L)}for(let p of[0,3])b.box[p]+=m,b.box[p+1]=f+(b.box[p+1]-l)*c,b.box[p+2]+=y}e.barriers=e.barriers.map(b=>b.id===o.id&&"points"in b?{id:b.id,points:b.points.map(([p,v])=>[p+m,v+y])}:b),e.place={...n,belfry:{...o,x:r,z:-i}},e.probe=[r+14,f+4.5,-i];let g=[];for(let b of Ao.values()){let p=b((A,T)=>xe(e.heights,A,-T)),[v,w]=p.source,[E,R]=p.extent,L=new Set(e.barriers.flatMap(A=>"points"in A&&A.points.every(([T,S])=>Math.abs(T-v)<E+.02&&Math.abs(S+w)<R+.02)?[A.id]:[])),[M]=L;if(L.size!==1)throw new Error("Не найдена граница корпуса "+p.key);let B=new Set(So(e.draws,p.source,E,R,p.triangles));e.draws=e.draws.filter(A=>!B.has(A)),e.barriers=e.barriers.filter(A=>A.id!==M);for(let A of p.walls)e.barriers.push({id:M,points:A.map(([T,S])=>[T,-S])});g.push(Ro(p))}ko(e,t,g)}var Aa=new TextDecoder("utf-8",{fatal:!0});function Lt(e){try{return JSON.parse(Aa.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function dt(e,t,n){let o={asset:n,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new se("SIZE","integrity",o);let r=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new se("CRYPTO","integrity",o)})):(void 0)(new Uint8Array(e));if(Array.from(r,s=>s.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new se("HASH","integrity",o);return e}async function pn(e,t){let n=new Uint8Array(t),o=e.getReader(),r=0;try{for(;;){let i=await o.read();if(i.done)break;if(r+i.value.byteLength>t)throw await o.cancel(),new se("SIZE","integrity",{bytes:r+i.value.byteLength});n.set(i.value,r),r+=i.value.byteLength}}finally{o.releaseLock()}return r===t?n.buffer:n.slice(0,r).buffer}async function yr(e,t){return pn(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var Fo=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],gr=Fo.length,Po=/^[a-z0-9_-]{1,60}$/,hn=[586,16,400,512];async function zo(e,t,n,o){z(ne(e)&&e.era===n.terrain&&pe(e.bounds,4)&&e.bounds.every((c,f)=>c===o[f])&&Or(e.heights,o)&&pe(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&pe(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(Gr),"план местности");let r=[],i=new Set,s=e.growth;z(s===void 0||ne(s),"посадки");let a=s&&Object.hasOwn(s,t)?s[t]:{};z(ne(a),"посадки этого года");let u=new Map;for(let[c,f]of Object.entries(a))z(/^[1-9]\d{0,8}$/.test(c)&&typeof f=="number"&&f>=.45&&f<1,"размер посадки"),u.set(Number(c),f);let l=0;for(let c of e.entries){z(Array.isArray(c)&&c.length===6,"размещение");let[f,m,y,h,g,b]=c;if(z(Number.isInteger(f)&&f>l&&f<=4294967295&&typeof m=="string"&&Po.test(m)&&Number.isInteger(y)&&Number.isInteger(h)&&y<h&&pe(g,gr)&&g.slice(4,8).every(p=>p>0)&&(b===null||ne(b)),"объект календаря"),l=f,!(t<y||t>=h)){if(b!==null){if(z(!u.has(f),"посадка не может перемещаться"),!Object.hasOwn(b,t))continue;let p=b[t];z(pe(p,2),"положение на реке");let v=g.slice();v[0]=p[0],v[2]=p[1],r.push({id:f,key:m,transform:v})}else if(u.has(f)){z(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(m),"вид посадки");let p=g.slice(),v=u.get(f)??1;for(let w=4;w<=6;w++)p[w]*=v;r.push({id:f,key:m,transform:p})}else r.push({id:f,key:m,transform:g});i.add(f)}}z(r.length===n.objects,"число объектов");for(let c of u.keys())z(i.has(c),"посадка вне своего интервала");let d=new DataView(new ArrayBuffer(r.length*4));for(let[c,{id:f}]of r.entries())d.setUint32(c*4,f,!0);await dt(d.buffer,{bytes:d.byteLength,sha256:n.selection},"состав квартала");for(let c of[n.landmark,n.belfry])c&&z(r.some(f=>f.id===c.id&&f.key===c.key&&f.transform[0]===c.x&&f.transform[2]===c.z),"ориентир");return z(n.chambers===r.some(c=>c.key==="chambers"),"палаты"),{active:r,heights:e.heights,bounds:o,barriers:e.barriers.filter(c=>i.has(c.id)).map(c=>{let f=u.get(c.id);if(f===void 0)return c;z("circle"in c,"ствол посадки");let[m,y,h]=c.circle;return{id:c.id,circle:[m,y,h*f]}}),sun:e.sun,cover:e.texture}}function Do(e){z(e.byteLength>=20,"заголовок слоя");let t=new DataView(e).getUint32(0,!0);z(t>0&&t<=128*1024&&t+20<=e.byteLength,"описание слоя");let n=Lt(e.slice(4,4+t));z(ne(n)&&ne(n.entries)&&Array.isArray(n.draws)&&n.draws.every(vt),"пакет моделей");let o=new Map,r=n.draws.slice();for(let[s,a]of Object.entries(n.entries)){let u=Array.isArray(a)?a:[a];z(Po.test(s)&&u.length>0&&u.every(vt),"шаблон объекта"),o.set(s,u),r.push(...u)}z(r.length>0&&r.every(s=>!s.cull&&!s.omitFromProbe&&s.count===1&&s.offset===0),"группы слоя");let i=e.slice(4+t);return{base:n.draws,prototypes:o,mesh:wt(i,{draws:r,byteLength:i.byteLength})}}function ka(e,t,n){let[o,r,i,s,a,u,l]=n,d=Math.cos(s),c=Math.sin(s),f=n[11],m=(t[0]+t[3])*a*.5,y=(t[2]+t[5])*l*.5,h=(t[3]-t[0])*a*.5,g=(t[5]-t[2])*l*.5,b=o+d*m+c*y,p=i-c*m+d*y,v=Math.abs(d)*h+Math.abs(c)*g,w=Math.abs(c)*h+Math.abs(d)*g;e[0]=Math.min(e[0],b-v),e[1]=Math.min(e[1],r+t[1]*u+m*f-Math.abs(f)*h),e[2]=Math.min(e[2],p-w),e[3]=Math.max(e[3],b+v),e[4]=Math.max(e[4],r+t[4]*u+m*f+Math.abs(f)*h),e[5]=Math.max(e[5],p+w)}function Ra(e,t,n,o){let r=new Map;function i(s){let{transform:a,key:u}=s,l=n.get(u);z(l,u);let d=s.id===0?24:u.endsWith("-far")?144:u.endsWith("-near")?36:64,c=s.id===t.landmark?.id,f=`${u}/${Math.floor(a[0]/d)}/${Math.floor(a[2]/d)}/${Number(c)}`,m=r.get(f);m||(m={parts:l,boxes:l.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:c},r.set(f,m)),m.rows.push(a);for(let y=0;y<l.length;y++)ka(m.boxes[y],l[y].box,a)}for(let s of e.active)i(s);for(let s of o)i(s);return r.values()}function _o(e,t,n,o,r){let i=0,s=0;for(let{mesh:M}of o)i+=M.xyz.length/3,s+=M.indices.length;let a=1+n.active.length+r.length,u=i*24+s*4+a*gr*4;z(u<=64*1024*1024,"память сцены");let l={xyz:new Float32Array(i*3),normals:new Int8Array(i*4),paint:new Uint8Array(i*4),uv:new Uint16Array(i*2),indices:new Uint32Array(s),instances:new Float32Array(a*gr)},d=[],c=new Map,f=0,m=0;for(let{mesh:M,base:B,prototypes:A}of o){l.xyz.set(M.xyz,f*3),l.normals.set(M.normals,f*4),l.paint.set(M.paint,f*4),l.uv.set(M.uv,f*2);for(let S=0;S<M.indices.length;S++)l.indices[m+S]=M.indices[S]+f;let T=S=>({...S,start:S.start+m});d.push(...B.map(T));for(let[S,_]of A){z(!c.has(S),"дублирующаяся модель");let U=S==="demidov-fire"?1:S==="demidov-works"?.72:S==="demidov-remains"?.51:0;c.set(S,_.map(O=>{let F=T(O);return U&&F.pass==="masonry"&&(F.soot=U),F}))}f+=M.xyz.length/3,m+=M.indices.length}l.instances.set(Fo);let y=1;for(let M of Ra(n,t,c,r)){let B=M.rows.length;for(let[A,T]of M.parts.entries()){let S={...T,box:M.boxes[A],offset:y,count:B};S.pass==="meadow"&&(S.box[1]-=.5),M.omit&&(S.omitFromProbe=!0),d.push(S)}for(let A of M.rows)l.instances.set(A,y++*gr)}z(y===a,"диапазоны экземпляров");let h=t.landmark?.x??719,g=t.landmark?.z??282,b=xe(n.heights,h,g);z(b!==null,"опора для отражений");let{bounds:p,heights:v,barriers:w,sun:E,cover:R}=n,L=er({version:1,year:e,coordinates:"east,up,south/m",bounds:p,lightRect:hn,sun:E,cover:R,byteLength:u,heights:v,barriers:w,draws:d,probe:[h,b+4.5,g],place:t},e);return{mesh:l,scene:L}}function Io(e,t){let n=document.createElement("canvas");n.width=e,n.height=t;let o=n.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!o)throw new Error("Браузер не поддерживает построение плана квартала.");return o}function Bo(e,t,n){let[,,,o,r]=e.cover,i=Io(o,r);for(let u of t)z(u.width===o&&u.height===r,"размер покрытия");i.drawImage(t[0],0,0);let s=i.getImageData(0,0,o,r),a=s.data;if(t.length===2){i.drawImage(t[1],0,0);let u=i.getImageData(0,0,o,r).data;for(let l=0;l<a.length;l++)a[l]=Math.round(a[l]+(u[l]-a[l])*n)}return s}function Uo(e,t){let[n,o,r,i]=e.bounds,[s,a,u,l]=e.cover,d=83667;function c(){return d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296}let f=[],m=Math.floor((r-n+40)*(i-o+40)*1.24);for(let y=0;y<m;y++){let h=n-20+c()*(r-n+40),g=o-20+c()*(i-o+40),b=c(),p=c()+c()+c()-1.5,v=c()*Math.PI*2,w=c(),E=c(),R=4*(Math.round((g-a)/u)*l+Math.round((h-s)/u)),L=Math.min(1,(t[R+1]-t[R]-6)/19);if(!(L>0))continue;let M=Math.sin(h*.71+g*.48)+Math.cos(g*1.35+.6*Math.sin(h*.53))+Math.sin(g*.29+h*.37);if(L*(.52+.22*M)<=b)continue;let B=xe(e.heights,h,g);if(B===null||B<=.19)continue;let A=Math.max(.39,Math.min(1.73,.88+.13*M+.54*p));f.push({id:0,key:E<.043?"flower":"blade",transform:[h,B-.017,g,v,A,A,A,.7+.38*w+.023*M,1,1,1,0,1,1,1,0]})}return f}function Co(e){let[t,n,o,r]=hn,i=2*o,s=2*r,a=Io(i,s);a.fillStyle="#e9e9e9",a.fillRect(0,0,i,s);let u=m=>(m-t)*2,l=m=>(m-n)*2;for(let m of e.barriers){if(!("circle"in m))continue;let[y,h,g]=m.circle,b=4+13*g,p=a.createRadialGradient(u(y),l(h),0,u(y),l(h),b);p.addColorStop(0,"#0000008c"),p.addColorStop(1,"#00000000"),a.fillStyle=p,a.fillRect(u(y)-b,l(h)-b,b*2,b*2)}a.fillStyle="#5c5c5c",a.shadowColor="#000000cb",a.shadowBlur=6;for(let m of e.barriers)if("points"in m){a.beginPath();for(let[y,h]of m.points)a.lineTo(u(y),l(h));a.closePath(),a.fill()}let d=a.getImageData(0,0,i,s),c=d.data,f=e.heights;for(let m=0;m<s;m++){let y=(n+(m+.5)/2-f.z)/f.pitch,h=Math.floor(y);for(let g=0;g<i;g++){let b=(t+(g+.5)/2-f.x)/f.pitch,p=Math.floor(b),v=(m*i+g)*4;if(c[v]=255,c[v+2]=0,p<0||h<0||p>=f.width-1||h>=f.depth-1)continue;let w=h*f.width+p,E=f.samples,R=E[w+(b-p>y-h?1:f.width)],L=Math.hypot(R-E[w],E[w+f.width+1]-R)/f.pitch;c[v+2]=230*L,c[v+1]*=1-.14*Math.min(L,1)}}return d}async function vr(e,t,n,o){let r=document.getElementById(`file-${e}`);if(r){let u=r.textContent.trim();z(u.length<=Math.ceil(n/3)*4,e);let l=atob(u),d=new Uint8Array(l.length);for(let c=0;c<l.length;c++)d[c]=l.charCodeAt(c);return d.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let i=e==="manifest.json"?"walk.json":e,s={asset:i,expectedVersion:t.slice(0,16)},a;try{let u=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${t.slice(0,16)}`;a=await fetch(u,{signal:o,credentials:"omit",redirect:"error",cache:"default"});let l=In(a,i,t);return await pn(l,n)}catch(u){throw o.aborted&&o.reason?.name==="TimeoutError"?new se("TIMEOUT","fetch",s):(o.throwIfAborted(),qe(u,"FETCH","fetch",s))}}async function Sa(e,t,n){let o=0;async function r(){for(;o<e.length;)t.throwIfAborted(),await n(e[o++])}await Promise.all(Array.from({length:Math.min(4,e.length)},r))}function Vo({images:e,mesh:t,square:n}){let o=t.xyz.buffer;n&&"transfer"in o&&typeof o.transfer=="function"&&o.transfer(0);for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function No(e){Bn(!0);let t=await vr("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return Gn(Lt(await dt(t,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:t.byteLength},"walk.json")),"web")}var xr=class{#e=new Map;#t;#r=0;constructor(t=6*1024*1024){this.#t=t}get bytes(){return this.#r}get(t){let n=this.#e.get(t);return n&&(this.#e.delete(t),this.#e.set(t,n)),n}keep(t,n){if(!(n.byteLength>this.#t||this.#e.has(t))){for(let[o,r]of this.#e){if(this.#r+n.byteLength<=this.#t)break;this.#e.delete(o),this.#r-=r.byteLength}this.#e.set(t,n),this.#r+=n.byteLength}}};async function bn(e,t,n){try{z(e.byteLength>=18,"gzip");let o=new DataView(e).getUint32(e.byteLength-4,!0);z(o>0&&o<=t,"размер слоя");let r=await yr(e,o);return z(r.byteLength===o,"распаковка"),r}catch(o){throw qe(o,"GZIP_STREAM","unpack",{asset:n,bytes:e.byteLength})}}async function Oo(e,t,n,o,r,i){let s=new AbortController,a=AbortSignal.any([n,s.signal]);a.throwIfAborted(),z(xt(t,e),"нет даты в календаре");let u=e.calendar[t],l={},d=new Set;async function c(g){let b=e.files[g],p=g.startsWith("cal-")?i:void 0,v=p?.get(b.sha256);if(v)return v;let w=await dt(await vr(g,b.sha256,b.bytes,a),b,g);return a.throwIfAborted(),p?.keep(b.sha256,w),w}async function f(g){let b=typeof g=="string"?new Blob([await c(g)],{type:"image/webp"}):g;a.throwIfAborted();let p=await createImageBitmap(b,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new se("WEBP_DECODE","image",typeof g=="string"?{asset:g,expectedVersion:e.files[g].sha256.slice(0,16)}:{})});return a.aborted&&(p.close(),a.throwIfAborted()),d.add(p),z(p.width>0&&p.width<=4096&&p.height>0&&p.height<=4096,"размер материала"),p}let m=0;async function y(g,b){await Sa(g,a,async p=>{await b(p),a.aborted||o(14+Math.round(68*(++m/g.length)))}),a.throwIfAborted()}let h=te.filter(g=>!ot(g)&&!r?.(g));try{if(ke(t)){let A=e.editions[t],T=er(Lt(await c(A.scene)),t);z(T.bounds.every((V,K)=>V===e.zone.bounds[K])&&(!e.sites||T.selection===u.selection),"контур и состав квартала"),T.place=u,a.throwIfAborted(),o(14);let S,_=mn(T),U=te.filter(V=>(ot(V)||h.includes(V))&&!(_&&(V==="reflection"||V==="walls"))),O,F=["geometry",...U];return await y(F,async V=>{V==="geometry"?(S=wt(await bn(await c(A.geometry),T.byteLength,A.geometry),T),Je(t)&&(Lo(T,S),O=Mo(T,e))):l[V]=await f(Ur(t,V))}),z(S&&U.every(V=>l[V]),"комплект"),z(l.cover&&l.landlight&&l.cover.width===T.cover[3]&&l.cover.height===T.cover[4],"координаты земли"),{scene:O?{...T,barriers:[...T.barriers,...O.barriers]}:T,mesh:S,images:{...l,cover:l.cover,landlight:l.landlight},square:O}}let g=await zo(Lt(await bn(await c(u.plan),4*1024*1024,u.plan)),t,u,e.zone.bounds);a.throwIfAborted(),o(14);let b=[],p=new Map,v=[];for(let A of h)v.push(async()=>{l[A]=await f(Ur(Ke,A))});for(let[A,T]of u.maps.entries())v.push(async()=>{b[A]=await f(T)});let w=[u.ground,Vr,...u.layers];for(let A of w)v.push(async()=>{let T=await bn(await c(A),8388608,A);a.throwIfAborted(),p.set(A,Do(T))});await y(v,A=>A()),z(1+v.length===h.length+Nr(u).length,"опись слоёв");let E=Bo(g,b,u.blend);for(let A of b)A.close(),d.delete(A);let R=w.map(A=>{let T=p.get(A);return z(T,A),T}),L=_o(t,u,g,R,Uo(g,E.data)),M=await f(E),B=await f(Co(g));return a.throwIfAborted(),o(84),{...L,images:{...l,cover:M,landlight:B}}}catch(g){s.abort();for(let b of d)b.close();throw g}}var wr=class{#e;#t=null;#r;#n=!1;constructor(t,n){this.#e=t,this.#r=n}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let t=this.#t;this.#t=null,t?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#e))}reposition(t){if(this.#n||this.#t||t.year!==this.#e.world.year)return!1;let n={...this.#e,world:t};try{this.#r.paint(n)}catch{return this.#r.paint(this.#e),!1}return this.#e=n,!0}select(t){if(this.#n||t===this.pending||(this.cancel(),t===this.current.world.year))return;let n={year:t,controller:new AbortController};return this.#t=n,this.#o(n)}async#o(t){let n=this.#r,o=this.current,r=t.controller.signal,i;try{if(i=await n.prepare(t.year,o.world.pose,r),this.#t!==t)return;if(i.visit.world.year!==t.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(r),this.#t!==t)return;try{n.paint(i.visit)}catch(s){throw n.paint(o),s}}catch(s){this.#t===t&&(this.#t=null,t.controller.abort(),n.failed(t.year,s));return}finally{i&&this.#t!==t&&n.release(i.visit)}this.#e=i.visit,this.#t=null;try{n.commit(i.visit,i.message)}finally{n.release(o)}}};function mt(e){return new Promise((t,n)=>{e.throwIfAborted();let o=requestAnimationFrame(()=>{e.removeEventListener("abort",r),t()}),r=()=>{cancelAnimationFrame(o),n(e.reason)};e.addEventListener("abort",r,{once:!0})})}var yn={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function Tr(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function Er(e,t){if(ke(t))return yn[t];let n=e.calendar[t],o=Tr(n),r=n.landmark?.name??o,i=l=>l.startsWith("Успенский")?l:l.replace(/^./u,d=>d.toLocaleLowerCase("ru")),s=n.belfry?` Рядом стоит ${i(n.belfry.name)}.`:"",a=n.landmark?`В центре участка — ${i(r)}.${s}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!n.landmark){let l=e.years.find(c=>c>t&&e.calendar[c].landmark);n.chambers&&(a="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let d=l&&e.calendar[l].landmark;d&&(a+=` В ${l} году в реконструкции появится ${i(d.name)}.`)}let u=n.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:r,landmark:o,story:a,route:u}}function Go(e,t){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:o,z:r,yaw:i}=t.pose,s=t.ground.safe(o,r);if(!s)return n;let a=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[u,l]of a){let d=i+u*Math.PI/2,c=Math.sin(d)*1.6,f=-Math.cos(d)*1.6,m=t.ground.move(s,c,f);if(Math.hypot(m.x-o-c,m.z-r-f)<1e-6)return`${n} Можно пройти ${l}.`}return n}function qo(e,t){let n=T=>{let S=e.querySelector(`#${T}`);if(!S)throw new Error(`Нет элемента календаря ${T}`);return S},o=n("calendar"),r=n("highlights"),i=n("chronology"),s=n("dateGrid"),a=n("century"),u=n("older"),l=n("newer"),d=n("backToEras"),c=new Map,f=new Map,m=[],y=0,h,g=T=>Math.ceil(T/100),b=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function p(T){s.replaceChildren(),a.replaceChildren(),c.clear(),f.clear(),m=T.years,n("calendarLabel").textContent=`Все ${m.length} дат`,n("dateRange").textContent=`${m[0]}–${m.at(-1)}`;for(let[S,_]of m.entries()){let U=g(_),O=f.get(U);if(!O){let K=`${b[U-11]} век`,oe=m.filter(Y=>g(Y)===U),P=`${K} · ${oe[0]}–${oe.at(-1)}`;a.add(new Option(P,String(U))),O=document.createElement("div"),O.className="date-group",O.setAttribute("role","group"),O.setAttribute("aria-label",K),s.append(O),f.set(U,O)}let F=document.createElement("button"),V=Er(T,_).title;F.type="button",F.className="calendar-year",F.dataset.date=String(_),F.tabIndex=-1,F.textContent=String(_),F.setAttribute("aria-label",`${_} год. ${V}`),F.title=V,F.addEventListener("click",()=>t(_)),F.addEventListener("keydown",K=>L(K,S)),F.addEventListener("focus",()=>w(F)),O.append(F),c.set(_,F)}}let v;function w(T){v&&(v.tabIndex=-1),v=T,v.tabIndex=0}function E(T,S,_=!1){let U=f.get(T);if(!U)return;for(let[V,K]of f)K.hidden=V!==T;a.value=String(T),u.disabled=a.selectedIndex<=0,l.disabled=a.selectedIndex>=a.length-1,s.scrollTop=0;let O=S??(g(y)===T?y:void 0),F=O!==void 0?c.get(O):U.querySelector("button");F&&(w(F),_&&F.focus({preventScroll:!0}),F.scrollIntoView({block:"nearest"}))}function R(T,S=!1){let _=a.options[a.selectedIndex+T];_&&E(Number(_.value),void 0,S)}function L(T,S){let _=f.get(g(m[S]));if(!_||T.ctrlKey||T.metaKey||T.altKey)return;let U=getComputedStyle(_).gridTemplateColumns.split(" ").length,O={ArrowDown:U,ArrowUp:-U,ArrowRight:1,ArrowLeft:-1,Home:-S,End:m.length-1-S};if(T.key==="PageUp"||T.key==="PageDown")T.preventDefault(),R(T.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(O,T.key)){T.preventDefault();let F=m[Math.min(m.length-1,Math.max(0,S+O[T.key]))];g(F)!==Number(a.value)?E(g(F),F,!0):c.get(F)?.focus()}}function M(T){i.hidden=!T,r.hidden=T,o.setAttribute("aria-expanded",String(T)),n("eraTitle").textContent=T?"Календарь":"Год прогулки",e.scrollTop=0,T&&E(g(y),y,!0)}function B(T){c.get(y)?.removeAttribute("aria-current"),y=T,c.get(T)?.setAttribute("aria-current","date")}function A(T){h!==T&&(h&&c.get(h)?.removeAttribute("data-pending"),h=T,T&&c.get(T)?.toggleAttribute("data-pending",!0))}return u.addEventListener("click",()=>R(-1)),l.addEventListener("click",()=>R(1)),a.addEventListener("change",()=>E(Number(a.value))),o.addEventListener("click",()=>M(!0)),d.addEventListener("click",()=>{M(!1),o.focus({preventScroll:!0})}),{configure:p,show:M,update:B,progress:A}}function I(e){let t=document.querySelector(e);if(!t)throw new Error(`Отсутствует элемент интерфейса ${e}`);return t}function gn(e,t){e.addEventListener("click",n=>{if(n.target!==e)return;let o=e.getBoundingClientRect();(n.clientX<o.left||n.clientX>o.right||n.clientY<o.top||n.clientY>o.bottom)&&t()})}function Wo(e){let t=I("#eras"),n=I("#stop"),o=I("#awaiting"),r=I("#yearMenu"),i=I("#badge"),s=Ae.map(b=>I(`.era[data-year="${b}"]`)),a=Ae[0],u=qo(t,g),l;function d(b){l=b,u.configure(b)}function c(b){a=b,u.update(b);let p=Er(l,b);I(".date span").textContent=`${b} год`,I(".year").textContent=String(b),i.setAttribute("aria-label",`Стрелка, ${b} год. Сменить год`),I("#landmark").textContent=p.landmark,I("#chapter").textContent=p.story,I("#directions").textContent=p.route,I("#now").textContent=`Сейчас · ${b} год`,I("#detailsYear").textContent=`Ярославль · ${b} год`;for(let[v,w]of s.entries())w.setAttribute("aria-pressed",String(Ae[v]===b))}function f(b,p=0){u.progress(b),n.hidden=b===void 0;for(let[v,w]of s.entries())w.toggleAttribute("data-pending",Ae[v]===b);o.textContent=b?`Загружается ${b} год${p?` · ${p}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function m(){t.open||!e.available()||(e.freeze(),f(),t.showModal(),u.show(!ke(a)),ke(a)&&s[Ae.indexOf(a)].focus({preventScroll:!0}))}function y(){t.open&&(t.close(),f(),e.resume())}function h(){t.open&&(e.cancel(),y())}function g(b){t.open||m(),t.open&&(b===a?h():e.select(b))}for(let[b,p]of s.entries())p.addEventListener("click",()=>g(Ae[b])),p.addEventListener("keydown",v=>{let w=["ArrowLeft","ArrowUp"].includes(v.code)?-1:["ArrowRight","ArrowDown"].includes(v.code)?1:0;w&&(v.preventDefault(),s[(b+w+s.length)%s.length].focus())});return r.addEventListener("click",m),i.addEventListener("click",m),n.addEventListener("click",h),I("#eraClose").addEventListener("click",h),t.addEventListener("cancel",b=>{b.preventDefault(),h()}),gn(t,h),document.addEventListener("keydown",b=>{b.ctrlKey||b.metaKey||b.altKey||b.repeat||!e.available()||(b.code==="KeyT"?(b.preventDefault(),t.open?h():m()):/^Digit[123]$/.test(b.code)&&(b.preventDefault(),g(Ae[Number(b.code.slice(-1))-1])))}),{dialog:t,menu:r,configure:d,update:c,progress:f,select:g,close:y,cancel:h}}function xn(e,t){let n=[];for(let o of e.calendar[t].strelka??[]){let r=e.sites?.[o];if(!r)continue;let i=o.startsWith("demidov-")?[775,371,-32,7]:o.startsWith("tikhon-")?[730,117,-67,8]:o==="volga-rail"?[809,309,14,0]:o==="firewood-1910"?[880,477,45,0]:null;if(!i)continue;let[s,a,u,l]=i;n.push({key:o,name:r.name,view:{x:s,z:a,yaw:u*he,pitch:l*he}})}for(let[o,r]of Object.entries(e.gardens??{})){if(t<r.start||t>=r.end)continue;let[i,s,a,u]=r.view;n.push({key:o,name:r.name,view:{x:i,z:s,yaw:a*he,pitch:u*he}})}return n}function Ho(e,t){let n=new URLSearchParams(t.replace(/^#/,"")),o=n.get("garden"),r=n.get("year");if(!o||!r||!/^\d{4}$/.test(r)||!o.startsWith("green-")||n.getAll("garden").length!==1||n.getAll("year").length!==1)return;let i=Number(r);if(!xt(i,e))return;let s=xn(e,i).find(a=>a.key===o);if(s)return{year:i,...s}}function Xo(e,t,n,o){if(e.replaceChildren(),e.hidden=!t.length,!t.length)return;let r=document.createElement("h3");r.textContent="Перейти к объекту",e.append(r);for(let[i,{key:s,name:a,view:u}]of t.entries()){let l=document.createElement("div"),d=document.createElement("button");d.type="button",d.dataset.place=s;let c=document.createElement("b");c.textContent=String(i+1),c.setAttribute("aria-hidden","true"),d.append(c,a),d.addEventListener("click",()=>o(u));let f=document.createElement("a");f.textContent="Источники",f.setAttribute("aria-label",`Источники · ${a}, ${n} год`);let m=s.startsWith("green-")?"garden":"object";f.href=`/yaroslavl#${m}=${s}&year=${n}`,f.target="_blank",f.rel="noopener noreferrer",l.append(d,f),e.append(l)}}function Yo(e,t,n,o,r){let i=e.getContext("2d");if(!i)throw new Error("Браузер не поддерживает карту.");let[s,a,u,l]=t.bounds,[d,c,f]=t.cover,m=e.width,y=e.height,h=Math.min((m-46)/(u-s),(y-46)/(l-a)),g=(m-h*(u-s))/2,b=(y-h*(l-a))/2,p=M=>(M-s)*h+g,v=M=>(M-a)*h+b;i.drawImage(n,(s-d)/f+.5,(a-c)/f+.5,(u-s)/f,(l-a)/f,g,b,p(u)-g,v(l)-b);let w=i.getImageData(0,0,m,y),E=w.data;for(let M=0;M<y;M++)for(let B=0;B<m;B++){let A=(M*m+B)*4,T=B<g||m-B<g||M<b||y-M<b,S=xe(t.heights,s+(B-g)/h,a+(M-b)/h),_=Math.max(0,Math.min(1,(E[A+1]-E[A]+5)/33)),O=S!==null&&S>3.1&&S<19.7&&S%3<.135?21:0,F=S!==null&&S<=.045;E[A]=T?239:F?143:241-44*_-O,E[A+1]=T?231:F?182:221-17*_-O,E[A+2]=T?208:F?192:179-25*_-O,E[A+3]=255}i.putImageData(w,0,0),i.save(),i.beginPath(),i.rect(g,b,m-2*g,y-2*b),i.clip();for(let M of t.barriers){if(i.beginPath(),"circle"in M){let[B,A,T]=M.circle;i.arc(p(B),v(A),7+9*T,0,2*Math.PI),i.fillStyle="#74895c87"}else{for(let[B,A]of M.points)i.lineTo(p(B),v(A));i.closePath(),i.fillStyle="#775034"}i.fill()}i.restore(),i.save(),i.setLineDash([14,9]),i.lineWidth=3,i.strokeStyle="#846537",i.strokeRect(g,b,m-2*g,y-2*b),i.restore();let R=(M,B,A,T="left")=>{i.font="520 26px Golos, sans-serif",i.textAlign=T,i.lineWidth=8,i.strokeStyle="#eee6ce",i.lineJoin="round",i.strokeText(M,p(B),v(A)),i.fillStyle="#2a362c",i.fillText(M,p(B),v(A))},L=t.place;if(L){let M=L.landmark;M?R(Tr(L),M.x+30,M.z-13):L.chambers&&R(ke(t.year)?yn[t.year].landmark:Tr(L),719,282,"center"),L.belfry&&R("Колокольня",L.belfry.x-9,L.belfry.z+16,"right"),L.chambers&&R("Палаты",740,220,"center")}R("Волга",940,219,"right"),i.fillStyle="#453d2f",i.beginPath(),i.moveTo(65,49),i.lineTo(52,97),i.lineTo(65,88),i.lineTo(78,97),i.closePath(),i.fill(),R("С",s+(65-g)/h,a+(128-b)/h,"center"),i.fillRect(p(s+12),v(l-12),h*50,4),R("50 м",s+37,l-16,"center");for(let[M,{view:B}]of r.entries()){let A=p(B.x),T=v(B.z);if(Math.hypot(A-p(o.x),T-v(o.z))<60){let S=A>p(o.x)?63:-63;i.beginPath(),i.moveTo(A,T),A+=S,i.lineTo(A,T),i.strokeStyle="#215650",i.lineWidth=5,i.stroke()}i.beginPath(),i.arc(A,T,23,0,Math.PI*2),i.lineWidth=5,i.strokeStyle="#fff6e2",i.fillStyle="#215650",i.fill(),i.stroke(),i.fillStyle="#fff6e2",i.font="650 29px Golos, sans-serif",i.textAlign="center",i.fillText(String(M+1),A,T+10)}i.save(),i.translate(p(o.x),v(o.z)),i.rotate(o.yaw),i.beginPath(),i.moveTo(0,-29),i.lineTo(19,18),i.lineTo(0,11),i.lineTo(-19,18),i.closePath(),i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#fff6e2",i.stroke(),i.fillStyle="#a03e2a",i.fill(),i.restore()}function vn(e,t,n,o){function r(i,s){let a=e.createShader(i);if(!a)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(a,`#version 300 es
${s}`),e.compileShader(a),e.attachShader(t,a)}finally{e.deleteShader(a)}}return r(e.VERTEX_SHADER,o.vertex),r(e.FRAGMENT_SHADER,o.fragment),e.linkProgram(t),()=>{if(!e.getProgramParameter(t,e.LINK_STATUS)){let i=e.getAttachedShaders(t)?.map(a=>e.getShaderInfoLog(a)).join(`
`),s=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${n}). ${i||s}`)}return t}}function Xe(e,t,n){let o=e.createProgram();if(!o)throw new Error("Не удалось создать графическую программу.");try{return vn(e,o,t,n)()}catch(r){throw e.deleteProgram(o),r}}var Pa=`
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,za=`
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
}`;function jo(e,t,n){let o=t(Xe(e,"finish",{vertex:Pa,fragment:"#define AO_TAPS "+(n?6:14)+`
`+za}),h=>e.deleteProgram(h)),r=t(e.createFramebuffer(),h=>e.deleteFramebuffer(h)),i=t(e.createVertexArray(),h=>e.deleteVertexArray(h)),s=h=>{let g=t(e.createTexture(),b=>e.deleteTexture(b));return e.bindTexture(e.TEXTURE_2D,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),g},a=s(e.LINEAR),u=s(e.NEAREST),l=h=>e.getUniformLocation(o,h);e.useProgram(o),e.uniform1i(l("source"),0),e.uniform1i(l("depth"),1),e.uniform2f(l("planes"),Tt,Et);let d=l("sunlight"),c=l("pixel"),f=l("halfView"),m=0,y=0;return{prepare(){let h=e.drawingBufferWidth,g=e.drawingBufferHeight;if(h===m&&g===y)return r;let b=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,r),e.bindTexture(b,a),e.texImage2D(b,0,e.RGBA8,h,g,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,b,a,0),e.bindTexture(b,u),e.texImage2D(b,0,e.DEPTH_COMPONENT24,h,g,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,b,u,0);let p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!p)throw new Error("Видеопамяти для режима «Ультра» недостаточно.");let v=Math.tan(60*Math.PI/360);return e.useProgram(o),e.uniform2f(f,v*h/g,v),e.uniform2f(c,1/h,1/g),m=h,y=g,r},draw(h,g){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(o);let b=h.clip,p=w=>b[w]*g[0]+b[w+4]*g[1]+b[w+8]*g[2],v=p(3);if(v>.27){let w=.5+.5*p(0)/v,E=.5+.5*p(1)/v,R=Math.max(0,Math.min(1,(.665-Math.max(Math.abs(w-.5),Math.abs(E-.5)))*5.5));e.uniform3f(d,w,E,R)}else e.uniform3f(d,0,0,0);e.bindVertexArray(i),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,u),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}}}var Mr=4;function $o(e,t,n,o){let r=Math.PI*n,i=2*(t+r),s=(e%i+i)%i,a=n+o;if(s<t)return{u:t-s,v:-a,angle:Math.PI};if(s<t+r){let l=(s-t)/n;return{u:-a*Math.sin(l),v:-a*Math.cos(l),angle:Math.PI-l}}if(s<2*t+r)return{u:s-t-r,v:a,angle:0};let u=(s-2*t-r)/n;return{u:t+a*Math.sin(u),v:a*Math.cos(u),angle:-u}}function Da(e,t){if(e===3){let s=$o(t*1.22+27,43,1.35,0);return{x:747+s.u,z:385.4+s.v,heading:Math.PI/2-s.angle}}let n=e===2,o=$o(t*1.115+26.65,43,1.62,e===0?.493:-.493),r=n?7.46:o.u-5,i=n?1.64:5.03+o.v;return{x:746.37275+.53427*r+.845313*i,z:353.97836-.845313*r+.53427*i,heading:n?-.264:Math.atan2(.53427,-.845313)-o.angle}}function Ko(e,t,n){let o=e%1,r=.53,i=Math.max(0,(o-r)/(1-r)),s=Math.sin(i*Math.PI),a=n*(r*.5-o+i-Math.sin(i*2*Math.PI)/(2*Math.PI)),u=t-.087-.122*s*s,l=Math.min(.83,Math.hypot(a,u)),d=Math.atan2(a,u),c=Math.acos(Math.min(1,l/.833));return[d+c,d-c,.39*s*Math.cos(i*Math.PI),-.28*Math.cos(o*2*Math.PI)]}function Zo(e,t,n){let{x:o,z:r,heading:i}=Da(e,t),s=xe(n,o,r);if(s===null)throw new Error("Вне рельефа сада.");let a=[o,s,r,i],u=[.935,1.008,.985,1.038][e];if(e===2){let h=[-.006+.003*Math.sin(1.63*t),.006*Math.cos(t*.73),.061*Math.sin(t*.712),u];return{origin:a,motion:h,left:[.022,-.032,0,0],right:[-.042,-.067,0,0]}}let l=e===3?1.22:1.115,d=e===0?1.134:e===1?1.279:1.341,c=(t*l/d+e*.287)%1,f=-.048-.022*Math.cos(4*Math.PI*c),m=.023*Math.sin(c*2*Math.PI),y=(e===0?.21:e===1?-.22:0)+.129*Math.sin(.94*t+e*.33);return{origin:a,motion:[f,m,y,u],left:Ko(c,.92+f,d/u),right:Ko(c+.5,.92+f,d/u)}}var Jo=`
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
`;var Qo=`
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
`,ei=Jo+`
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
}`,ti=`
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
}`;function ri(e,t){let n=e.createTexture();if(!n)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Te,ft,0,e.RGBA,e.UNSIGNED_BYTE,t.data),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}var wn=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${Yt.join(",")});
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))return vec4(0.);
  return textureLod(squareMap,q,0.);
}
`,ni=wn+`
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
`;var Ft=[.157,.19,.075],Tn=[.343,.415,.176],Ar=[.644,.561,.307],$t=[.245,.175,.113];function kr(e,t=!1){let n=new me;for(let o=0;o<(e?11:5);o++){let r=o*2.39996,i=Math.cos(r),s=Math.sin(r),a=.17+.072*(o%6),u=1.04-.105*(o%5),l=(o%3===0?.034:.02)*(e?1:1.66),d=(w,E,R)=>[i*w-s*R,s*w+i*R,E],c=d(.025,-.056,-l),f=d(.025,-.056,l),m=d(a,u,0),y=ee(o%7===5?Ar:Tn,1+o%4*.105);if(!e){n.triangle(c,f,m,Ft,N.blade,y);continue}let h=u*(o%3===0?.74:.55),g=.77*l,b=d(a*.35,h,g),p=d(a*.35,h,-g),v=ee(y,.8);n.triangle(c,f,b,Ft,N.blade,v),n.triangle(b,p,c,v,N.blade,Ft),n.triangle(p,b,m,v,N.blade,y);for(let w of[-1,1]){let E=w*.238+.056*Math.sin(o*12),R=[E,-.26,0],L=[E,.27,0],M=w<0?R:L;n.triangle([M[0]+i*l,M[1]+s*l,-.04],[M[0]-i*l,M[1]-s*l,-.04],[M[0]-s*.31,M[1]+i*.24,u*(.39+.22*(o%3))],Ft,N.blade,ee(y,.93))}}if(t)for(let o of[-1,1]){let r=[o*.17,.07,1.12],i=[o*.22,.086,1.34];n.triangle([-.014,0,0],[.014,0,0],r,Ft,N.blade,Ar),n.triangle([r[0]-.025,.07,1.07],[r[0]+.025,.07,1.07],i,Ar,N.blade),n.triangle([r[0],.05,1.08],[r[0],.1,1.08],i,Ar,N.blade)}return n}function oi(){let e=new me;for(let t=0;t<6;t++){let n=Math.sin(2.4*t),o=Math.cos(2.4*t),r=.56+.12*(t%4),i=[0,0,-.08],s=[.6*r*o,.6*r*n,.49],a=[r*o,r*n,.38+t*.095];for(let u of[-1,1]){let l=[s[0]+.138*n*u,s[1]-.138*o*u,.56];e.triangle(i,l,s,Ft,N.blade,Tn),e.triangle(l,a,s,[.323,.43,.183],N.blade,Tn)}}return e}function ii(){let e=new me,t=[.53,.357,.159],n=[-.55,0,.085],o=[-.14,0,.056],r=[.47,.05,.164];for(let i of[-1,1]){let s=[-.093,i*.236,.118+i*.044];e.triangle(n,o,s,$t,N.matte,t),e.triangle(o,s,r,t,N.matte,ee(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],$t),e}function ai(){let e=new me;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,$t,N.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,$t,N.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,$t,N.wood,4),e}function si(){let e=new me,t=[.354,.274,.197],n=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,r,i,s,a])=>Array.from({length:7},(u,l)=>{let d=Math.PI*l/6;return[o,r-s*Math.cos(d),i+a*Math.sin(d)]}));for(let o=1;o<n.length;o++)for(let r=1;r<n[o].length;r++){let i=n[o-1],s=n[o];e.quad(i[r-1],s[r-1],s[r],i[r],ee(t,.83+.17*Math.sin(r*1.95+o*.48)),N.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,N.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,N.wood,6),e}function ci(){let e=new me,t=[.487,.436,.371],n=(o,r)=>{let i=o%6,s=Math.PI*i/3,a=r?.331:.524;return[Math.cos(s)*a+(r?.06:0),Math.sin(s)*a,r?.159+.063*(i%3):-.16]};for(let o=0;o<6;o++){let r=n(o,!1),i=n(o+1,!1),s=n(o+1,!0),a=n(o,!0),u=ee(t,.92+.09*(o%3));e.triangle(r,i,s,ee(t,.48),N.matte,u),e.triangle(s,a,r,u,N.matte,ee(t,.48)),e.triangle(a,s,[.06,0,.294],u)}return e}var Ee=8,Kt={desktop:43,compact:29};function Rr(e,t,n){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n+Pe.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function li(e,t,n,o,r,i=0){let s=[],a=n*Ee,u=o*Ee,l=r?Kt.compact:Kt.desktop,{data:d,shelter:c,blocked:f}=t,m=i===21?3:i===14||r?10:21;for(let y=a;y<a+Ee;y++)for(let h=u;h<u+Ee;h++)for(let g=0;g<m;g++){let b=V=>Rr(y,h,g*16+V),p=y+b(1),v=h+b(2),w=jt(p,v);if(w<0||f[w]||d[4*w+3]<65)continue;let E=d[w*4]/255,R=c[w]/255,L=d[4*w+1]/255,M=.51+.24*Math.sin(1.74*p-.58*v+Math.cos(v))+.15*Math.sin(3.13*v+p)+.1*Math.cos(4.7*p-2.6*v),B=b(3),A,T,S,_,U;if(B<E*(.08+1.54*M)*(1-.28*R)){let V=b(4)<.112+.44*R,K=b(5)<.084&&E>.47;A=V?"herb":K?"head":"grass",_=(.022+.267*E*(.28+.72*M)*(.27+1.08*b(6)))*(V?.45:K?1.23:1),T=V?.064+.114*b(7):.124+_*.78+b(7)*.144,S=T*(.6+.58*b(12)),U=V?12:g<3?l*(.75+.25*b(8)):g<10?13.5+7*b(8):8+6*b(8)}else if(g<7&&b(9)<R*(.64+.65*M))A=b(4)<.143?"twig":"leaf",T=A==="twig"?.12+.216*b(5):.055+.079*b(5),S=T*(.78+.21*b(6)),_=T,U=8+6*b(7);else if(g<6&&b(10)<(.104+L*.468)*(1-E*.85)*(.09+1.3*M))A="gravel",T=.023+.106*b(4)**2,S=T*(.48+.38*b(5)),_=T*(.49+.53*b(6)),U=8+5*b(7);else continue;if(U<=i)continue;let O=e.level(p,v);if(O===null||!(O>.35))continue;let F=(.76+b(0)*.435+.081*M)*(1-.21*R);s.push({kind:A,...He([p,v,O],b(11)*Math.PI*2,[T,S,_],F),range:U})}if(i)return s;for(let[y,h,g]of e.stems){if(y<a||y>=a+Ee||h<u||h>=u+Ee)continue;let b=jt(y,h),p=e.level(y,h);if(b<0||d[b*4+3]<65||f[b]&et||p===null||!(p>.35))continue;let v=Math.round(y*10),w=Math.round(h*10),E=Rr(v,w,0)*Math.PI*2,R=3+Math.floor(Rr(v,w,33)*3);for(let L=0;L<R;L++){let M=V=>Rr(v,w,L*8+V),B=E+L*2.39996+M(1)*.72,A=g+.24+M(2)*.78,T=y+A*Math.cos(B),S=h+A*Math.sin(B),_=jt(T,S),U=e.level(T,S);if(_<0||f[_]&et||U===null||Math.abs(U-p)>.16)continue;let O=!0;for(let V=1;V<6;V++){let K=V/6,oe=y+(T-y)*K,P=h+(S-h)*K,Y=e.level(oe,P);if(Y===null||Math.abs(Y-p-(U-p)*K)>.025||f[jt(oe,P)]&et){O=!1;break}}if(!O)continue;let F=Math.atan2(U-p,A);s.push({kind:"root",...He([y,h,p],B,[A,.57+M(3)*.62,.65+M(4)*.39],.91+.28*M(5),F),range:14})}}return s}var _a={post:()=>an(!0),postFar:()=>an(!1),pole:()=>sn(!0),poleFar:()=>sn(!1),portal:()=>cn(!0),portalFar:()=>cn(!1),link:yo,cable:go,grass:()=>kr(!0),head:()=>kr(!0,!0),meadow:()=>kr(!1),herb:oi,gravel:ci,leaf:ii,twig:ai,root:si,lamp:xo,lyceum:()=>on(!0),lyceumFar:()=>on(!1)},Fr=`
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
`,ui=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${N.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${N.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,fi=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${N.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${N.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,Sr=11,En=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(Sr*16);allocated=0;cursor=0;constructor(t,n){this.gl=t;let o=t.createBuffer(),r=t.createBuffer(),i=t.createVertexArray();if(!o||!r||!i)throw t.deleteBuffer(o),t.deleteBuffer(r),t.deleteVertexArray(i),new Error("Unable to allocate square meshes");this.shape=o,this.copies=r,this.vao=i;let s=n.data;this.vertices=s.length/At,t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW);function a(u,l,d,c=!1){t.enableVertexAttribArray(u),t.vertexAttribPointer(u,l,t.FLOAT,!1,(c?Sr:At)*4,d*4),c&&t.vertexAttribDivisor(u,1)}a(0,3,0),a(1,3,3),a(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,r),a(3,4,0,!0),a(4,4,4,!0),a(5,3,8,!0),t.bindVertexArray(null)}emit(t,n){if(this.cursor===this.buffer.length){let i=new Float32Array(this.cursor*2);i.set(this.buffer),this.buffer=i}let o=this.buffer,r=this.cursor;o[r]=t.point[0],o[r+1]=t.point[1],o[r+2]=t.point[2],o[r+3]=t.tint,o[r+4]=Math.cos(t.yaw),o[r+5]=Math.sin(t.yaw),o[r+6]=Math.cos(t.pitch),o[r+7]=Math.sin(t.pitch),o[r+8]=t.size[0]*n,o[r+9]=t.size[1]*n,o[r+10]=t.size[2]*n,this.cursor+=Sr}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/Sr),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},Lr=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,n,o,r,i){this.gl=t,this.site={level:n.level,stems:n.stems},this.field=o,this.fixtures=r,this.compact=i}push(t,n,o=1){let r=this.streams.get(t);r||(r=new En(this.gl,_a[t]()),this.streams.set(t,r)),r.emit(n,o)}detailed(t,n,o){let r=n<o*(this.near.has(t)?1.09:.93);return r?this.near.add(t):this.near.delete(t),r}ground(t){let[n,o,r]=t.eye,i=this.compact?Kt.compact:Kt.desktop,[s,a,u,l]=Yt;for(let[c,f]of this.tiles)((f.u-n)**2+(f.v-o)**2>(i+16)**2||r>i+30)&&this.tiles.delete(c);if(n<s-i||o<a-i||n>s+u+i||o>a+l+i||r>i+24)return;let d=Ee*.71;for(let c=Math.floor((n-i)/Ee);c<=Math.floor((n+i)/Ee);c++)for(let f=Math.floor((o-i)/Ee);f<=Math.floor((o+i)/Ee);f++){let m=(c+.5)*Ee,y=(f+.5)*Ee;if(m<s-d||y<a-d||m>s+u+d||y>a+l+d||(m-n)**2+(y-o)**2>(i+d)**2)continue;let h=this.site.level(m,y);if(h===null||!t.visible(m,y,h,d+2))continue;let g=c+f*1024,b=Math.hypot(m-n,y-o)-d,p=b>=21?21:b>=14?14:0,v=this.tiles.get(g);(!v||v.floor>p||v.floor<p&&b>p+Ee)&&(v={u:m,v:y,floor:p,items:li(this.site,this.field,c,f,this.compact,p)},this.tiles.set(g,v));for(let w=0;w<v.items.length;w++){let E=v.items[w],R=E.point[0],L=E.point[1],M=E.point[2],B=(R-n)**2+(L-o)**2+(M-r)**2;if(B>=E.range*E.range)continue;let A=E.kind==="grass"||E.kind==="head",T=Math.sqrt(B),S=t.pixelsPerMetreAtOne*(A?E.size[2]:E.size[0])/T,_=Math.min(1,(1-T/E.range)*4.5,(S-2.25)*.5);if(_<.02||S*_<.66)continue;let U=E.kind==="root"?E.size[0]+.33:Math.max(E.size[0],E.size[1],1.4*E.size[2]);if(!t.visible(R,L,M,U))continue;let O=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*E.size[2]/10),F=A&&!this.detailed(E,T,O)?"meadow":E.kind;this.push(F,E,_)}}}cast(t=!0){let{posts:n,pole:o,portal:r,spans:i,lamp:s}=this.fixtures;this.push("poleFar",o),s&&this.push("lamp",s),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",r);for(let a of n)this.push("postFar",a);if(t)for(let a of i)for(let u of a.line)this.push("cable",u);return this.flush()}draw(t){let{posts:n,spans:o,pole:r,portal:i}=this.fixtures,[s,a,u]=t.eye,l=(y,h,g,b)=>{let[p,v,w]=y.point;if(!t.visible(p,v,w+b*.8,b))return;let E=Math.hypot(p-s,v-a,w-u);if(E>205)return;let R=Math.min(this.compact?31:48,b*t.pixelsPerMetreAtOne/10);this.push(this.detailed(y,E,R)?h:g,y)};l(r,"pole","poleFar",3.65),this.fixtures.lamp&&l(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&l(this.fixtures.opposite,"lamp","lamp",2.45);let d=this.fixtures.door,[c,f,m]=d.point;t.visible(c,f,m+7,19)&&Math.hypot(c-s,f-a)<148&&this.push(Math.hypot(c-s,f-a)<88?"lyceum":"lyceumFar",d),l(i,"portal","portalFar",3.2);for(let y of n)l(y,"post","postFar",.65);for(let y of o){let[h,g,b]=y.centre;if(!t.visible(h,g,b,2.4))continue;let p=Math.hypot(h-s,g-a,b-u);if(p>105)continue;let v=this.detailed(y,p,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let w of v?y.links:y.line)this.push(v?"link":"cable",w)}return this.ground(t),this.flush()}flush(){let t=0;for(let n of this.streams.values())t+=n.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};var pi={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},Oe=`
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
`,Pr=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 normalCode;
layout(location=2) in vec4 tint;
layout(location=3) in vec2 st;
layout(location=4) in vec4 anchor;
layout(location=5) in vec4 stretch;
#if defined(DATED) && !defined(BAKED)
layout(location=6) in vec4 facade;
layout(location=7) in vec4 roof;
#endif
`,zr=`
void place(out vec3 p,out vec3 norm,out vec4 paint){
  float c=cos(anchor.w),s=sin(anchor.w);
  mat2 rotate=mat2(c,-s,s,c);
  p=point*stretch.xyz;
  norm=normalCode.xyz/127.;
  paint=vec4(tint.rgb*stretch.w,tint.a);
#if defined(DATED) && !defined(BAKED)
  p.y+=p.x*facade.w;
  norm/=stretch.xyz;
  norm.x-=norm.y*facade.w;
  norm=normalize(norm);
  if(normalCode.w<=7.) paint.rgb*=st.x>.75?roof.rgb:st.x>.25?facade.rgb:vec3(1.);
#endif
  p.xz=rotate*p.xz;
  norm.xz=rotate*norm.xz;
}
`,hi=`
// The orthographic volume extends beyond the walk in the sun direction.
// This keeps off-screen occluders and high belfries in the shadow pass.
vec3 lightSpace(vec3 p){
  vec3 q=p-vec3(786.,20.,272.);
  vec3 r=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,r);
  return vec3(dot(q,r)/213.,dot(q,up)/175.,-dot(q,sun)/320.);
}
`,Mn=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,Ia=zr+`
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
}`,Ba=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,An=`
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
${hi}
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

${Qo}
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
#if defined(DATED) && !defined(FIXTURE)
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
`,Ua=`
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
}`,Ca=`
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
}`,di=`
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
}`,Va=`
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
}`,mi={vertex:`${Oe+Pr+zr}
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
 }`,fragment:`${Oe}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function bi(e){let t=`#define DETAIL
#define GARDEN
`+(e?`#define COARSE
`:"");return{vertex:t+Oe+Pr+zr+Mn+ei,fragment:t+Oe+An+ti}}function yi(e,t=!1){let n=(e?`#define DETAIL
`:"")+(t?`#define DATED
#define FIXTURE
`:"");return{vertex:Oe+Fr+ui+`
    void main(){
      prepareDetail();
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      gl_Position=clip*vec4(p-eye,1.);
    }`,fragment:n+Oe+An+fi+`
    void main(){
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      vec3 normal=normalize(vec3(localNormal.x,localNormal.z,-localNormal.y));
      vec3 delta=p-eye;
      vec2 light=landLight(p.xz).rg;
#ifdef DATED
      light.x=visibility(p,normal);
#endif
      vec3 rgb=sq(substance())*naturalLight(normal,light);
      finalColour=vec4(finishColour(air(rgb,normalize(delta),length(delta))),1.);
    }`}}function gi(e,t,n=!1,o=!1,r=!1,i=!1,s=!1,a=!1){let u=s&&(e==="land"||e==="meadow"),l=(a?`#define BAKED
`:"")+(u?`#define SOBORNAYA
`:"")+(r?`#define DETAIL
`:"")+(i?`#define GARDEN
`:"")+(n?`#define DATED
`:"")+(o?`#define COARSE
`:"");if(e==="mirror")return{...mi,vertex:l+mi.vertex};let d={masonry:Ua,land:Ca,grove:di,meadow:di,water:Va,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:l+Oe+Pr+Mn+(e==="sky"?Ba:Ia),fragment:l+Oe+An+(u?e==="land"?ni:wn:"")+(t&&e==="land"?`
#define SHARED_MIP
`:"")+d[e]}}function xi(e,t=!1){return{vertex:`#define DATED
`+(t?`#define BAKED
`:"")+Oe+Pr+zr+Mn+hi+`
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
`,fragment:Oe+`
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
`}}var Na=["surfaceMap","reliefMap","botanyMap","gardenMap"],kn=te.length+1;function Rn(e,t){Na.forEach((n,o)=>e.uniform1i(e.getUniformLocation(t,n),kn+o))}function vi(e,t,n,o,r){if(n.selection!==t.selection||t.year!==1911)throw new Error("Сад относится к другому выпуску.");let i=o(e.createVertexArray(),P=>e.deleteVertexArray(P));e.bindVertexArray(i);let s=(P,Y)=>{let re=o(e.createBuffer(),J=>e.deleteBuffer(J));return e.bindBuffer(P,re),e.bufferData(P,Y,e.STATIC_DRAW),re},{mesh:a}=n;s(e.ELEMENT_ARRAY_BUFFER,a.indices);function u(P,Y,re,J,Me){s(e.ARRAY_BUFFER,Y),e.enableVertexAttribArray(P),e.vertexAttribPointer(P,re,J,Me,0,0)}u(0,a.xyz,3,e.FLOAT,!1),u(1,a.normals,4,e.BYTE,!1),u(2,a.paint,4,e.UNSIGNED_BYTE,!0),u(3,a.uv,2,e.UNSIGNED_SHORT,!0);let l=s(e.ARRAY_BUFFER,a.instances);for(let P of[4,5])e.enableVertexAttribArray(P),e.vertexAttribDivisor(P,1);let d=o(Xe(e,"garden",bi(r)),P=>e.deleteProgram(P));e.useProgram(d);let c=P=>e.getUniformLocation(d,P);Rn(e,d),e.uniform1i(c("mineralTex"),te.indexOf("mineral")),e.uniform3fv(c("sun"),t.sun);let f=c("clip"),m=c("eye"),y=c("time"),h=n.draws,g=P=>h.filter(Y=>Y.pass===P&&Y.actor===void 0),b=h.filter(P=>P.actor!==void 0),p=[...g("masonry"),...g("grove"),...g("meadow")],v=c("actor"),w=c("visitorOrigin"),E=c("motion"),R=c("casting"),L=c("leftLeg"),M=c("rightLeg"),B=o(e.createFramebuffer(),P=>e.deleteFramebuffer(P)),A=o(e.createTexture(),P=>e.deleteTexture(P)),T=te.indexOf("reflection"),S=r?256:512,_=S/2;e.activeTexture(e.TEXTURE0+T),e.bindTexture(e.TEXTURE_2D,A),e.texStorage2D(e.TEXTURE_2D,1,e.R8,S,S);for(let P of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,P,e.LINEAR);for(let P of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,P,e.CLAMP_TO_EDGE);e.bindFramebuffer(e.FRAMEBUFFER,B),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,A,0);let U=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!U)throw new Error("Не удалось подготовить тени прохожих.");let O=[],F=new Float32Array(Mr*4);function V(P,Y){e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,l),e.disable(e.CULL_FACE),e.useProgram(d),e.uniformMatrix4fv(f,!1,P.clip),e.uniform3fv(m,P.eye),e.uniform1f(y,Y)}function K(P){e.vertexAttribPointer(4,4,e.FLOAT,!1,32,P.offset*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,P.offset*32+16),e.drawElementsInstanced(e.TRIANGLES,P.length,e.UNSIGNED_INT,P.start*4,P.count)}function oe(P,Y){e.uniform1i(v,P.actor),e.uniform4fv(w,Y.origin),e.uniform4fv(E,Y.motion),e.uniform4fv(L,Y.left),e.uniform4fv(M,Y.right),K(P)}return{shadows(P,Y){O.length=0,F.fill(-1e4);for(let re of b){let J=re.actor,Me=Zo(J,Y,t.heights),[_e,Ye,Be]=Me.origin,ve=Math.hypot(P.eye[0]-_e,P.eye[2]-Be);ve>92||ve<.38||!at([_e-1,Ye-.2,Be-4.1,_e+1,Ye+2,Be+.8],P)||(F.set([_e,Be,.5*(J%2),.5*(J>>1)],J*4),O.push({draw:re,pose:Me}))}if(!O.length)return 0;V(P,Y),e.uniform1i(R,1),e.bindFramebuffer(e.FRAMEBUFFER,B),e.disable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.clearColor(0,0,0,0);for(let{draw:re,pose:J}of O){let Me=re.actor;e.viewport(_*(Me%2),_*(Me>>1),_,_),oe(re,J)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),O.length},land(P,Y){e.uniform4fv(P,F),e.uniform1i(Y,T),e.activeTexture(e.TEXTURE0+T),e.bindTexture(e.TEXTURE_2D,A)},render(P,Y){V(P,Y),e.uniform1i(R,0);for(let{draw:J,pose:Me}of O)oe(J,Me);let re=O.length;for(let J of p)at(J.box,P)&&(J.fade&&it(J.box,P.eye)>J.fade*J.fade||(K(J),re++));return re}}}function wi(e,t,n,o,r){let i=Xe(e,"тени на площади",{vertex:`precision highp float;
`+Fr+`
    uniform vec3 sun;
    uniform vec4 lightRect;
    void main(){
      vec3 p=mounted();
      float rise=max(0.,p.z-anchor.z);
      vec2 at=vec2(p.x,-p.y)-sun.xz*rise/max(.1,sun.y);
      gl_Position=vec4((at-lightRect.xy)*2./lightRect.zw-1.,0.,1.);
    }`,fragment:`precision highp float;
     out vec4 colour;
     void main(){colour=vec4(0.,0.,0.,.16);}`}),s=e.createFramebuffer();try{if(!s)throw new Error("Не хватило памяти для освещения.");if(e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить тени на площади.");e.viewport(0,0,o.width,o.height),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.colorMask(!1,!1,!1,!0),e.useProgram(i),e.uniform3fv(e.getUniformLocation(i,"sun"),t.sun),e.uniform4fv(e.getUniformLocation(i,"lightRect"),t.lightRect),r.cast(!1)}finally{e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(s),e.useProgram(null),e.deleteProgram(i)}e.activeTexture(e.TEXTURE0+te.indexOf("landlight")),e.bindTexture(e.TEXTURE_2D,n),e.generateMipmap(e.TEXTURE_2D)}function Oa(e,t,n){let o=n>>1,r=(o+1)%3,i=(o+2)%3,s=e.box;return(n%2?t[o]-s[o]:s[o+3]-t[o])>=Math.max(.09,s[r]-t[r],t[r]-s[r+3],s[i]-t[i],t[i]-s[i+3])}function Ti(e,t,n,o,r,i){let s=t.probe;if(!s)return;let a=r?128:192,u=r?1536:2048,l=e.createFramebuffer(),d=e.createRenderbuffer(),c=[];function f(h){let g=Xe(e,h?"солнечный свет":"отражения",xi(h,ke(t.year)));c.push(g),e.useProgram(g);let b=p=>e.getUniformLocation(g,p);for(let p of["herbs","grove","cover"]){let v=te.indexOf(p);e.activeTexture(e.TEXTURE0+v),e.bindTexture(e.TEXTURE_2D,n[v]),e.uniform1i(b(`${p}Tex`),v)}return e.uniform3fv(b("sun"),t.sun),e.uniform4fv(b("covering"),o),b}function m(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let y=t.draws.filter(h=>h.pass==="masonry"||h.pass==="land"||h.pass==="grove");try{if(!l||!d)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,l),f(!0);let h=e.TEXTURE_2D,g=n[te.indexOf("walls")];e.activeTexture(e.TEXTURE0+te.indexOf("walls")),e.bindTexture(h,g),e.texStorage2D(h,1,e.DEPTH_COMPONENT24,u,u),e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let L of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(h,L,e.CLAMP_TO_EDGE);for(let L of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(h,L,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,h,g,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),m(),e.viewport(0,0,u,u),e.clear(e.DEPTH_BUFFER_BIT);for(let L of y){let M=L.box;M[3]<557||M[0]>1016||M[5]<0||M[2]>610||i(L)}let b=f(!1);e.uniform3fv(b("eye"),s);let p=b("face"),v=b("terrain"),w=e.TEXTURE_CUBE_MAP,E=n[te.indexOf("reflection")];e.activeTexture(e.TEXTURE0+te.indexOf("reflection")),e.bindTexture(w,E),e.texStorage2D(w,1+Math.floor(Math.log2(a)),e.RGBA8,a,a),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let L of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(w,L,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,a,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,d),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,a,a);let R=y.filter(L=>!L.omitFromProbe&&it(L.box,s)<240**2);for(let L=0;L<6;L++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+L,E,0),m(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(p,L);for(let M of R)Oa(M,s,L)&&(e.uniform1i(v,+(M.pass==="land")),i(M))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(w)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(l),e.deleteRenderbuffer(d);for(let h of c)e.deleteProgram(h)}}function Sn(e){let t=null,n=0;function o(){t&&e.deleteSync(t),t=null}function r(){if(o(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!t)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function i(){if(!t)return!0;let a=e.clientWaitSync(t,0,0);if(a===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(o(),a!==e.ALREADY_SIGNALED&&a!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}async function s(a){let u=t;for(;t===u&&!i();)await mt(a),a.throwIfAborted()}return{mark:r,clear:o,available:i,waitForFrame:s}}var Dr=class{#e=0;#t=0;#r=0;#n=0;#o=0;#i=0;get factor(){return[1,.875,.75,.65625,.5625][this.#e]}reset(){this.#n=this.#t=this.#r=this.#i=0}frame(t,n){let o=1e3/n,r=t-this.#n;if((o!==this.#o||r<=0||r>500)&&this.reset(),this.#o=o,this.#n&&(this.#r+=Math.min(r,4*o),++this.#t>=Math.ceil(n*.65))){let i=this.#r/this.#t/o;i>1.31&&(this.#e=Math.min(4,this.#e+1)),this.#i=i<1.09?this.#i+1:0,this.#i>=6&&(this.#e=Math.max(0,this.#e-1),this.#i=0),this.#t=this.#r=0}this.#n=t}};function Ei(e,{instances:t,indices:n,xyz:o,normals:r}){let i=[];if(![0,0,0,0,1,1,1].every((a,u)=>t[u]===a))return i;let s=e.barriers.flatMap(a=>"points"in a&&(a.id===e.place?.landmark?.id||a.id===e.place?.belfry?.id)?[a.points]:[]);for(let a of e.draws){if(a.cull!=="back")continue;let[u,l,d,c,f,m]=a.box;if(!(f-l<8||Math.hypot(c-u,m-d)<12||!s.some(y=>Xt(y,(u+c)/2,(d+m)/2,!0)>0)))for(let y=a.start;y+6<=a.start+a.length;y+=3){let h=3*n[y],g=3*n[y+1],b=o[h],p=o[h+2],v=o[h+1],w=o[g],E=o[g+2],R=o[g+1];if(v-R<8)continue;let L=Math.hypot(w-b,E-p);if(L<12)continue;let M=(S,_,U,O)=>{let F=n[y+S];return r[4*F+3]===1&&o[3*F]===_&&o[3*F+1]===U&&o[3*F+2]===O};if(!M(0,b,v,p)||!M(1,w,R,E)||!M(2,b,R,p)||!M(3,w,R,E)||!M(4,b,v,p)||!M(5,w,v,E))continue;let B=.1,A=(w-b)*B/L,T=(E-p)*B/L;i.push([b+A,p+T,w-A,E-T,R+B,v-B])}}return i}function Mi(e,t,n){return n.length?t.concat(n.filter(([o,r,i,s])=>(e[0]-o)*(s-r)>(e[2]-r)*(i-o))):t}var Ga={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function ki(e){let t={...Ga};matchMedia("(pointer:coarse)").matches&&(t.powerPreference="low-power"),navigator.vendor?.startsWith("Apple")&&(t.preserveDrawingBuffer=!0);let n=e.getContext("webgl2",t);if(!n)throw new se("WEBGL2","capabilities");if(n.getParameter(n.MAX_TEXTURE_SIZE)<4096)throw new se("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);let o=n.getExtension("WEBGL_debug_renderer_info"),r=!!(o&&/swiftshader|llvmpipe|software rasterizer/i.test(n.getParameter(o.UNMASKED_RENDERER_WEBGL))),i=n.getExtension("WEBGL_multi_draw"),s=r?null:n.getExtension("EXT_texture_filter_anisotropic"),a=s&&{name:s.TEXTURE_MAX_ANISOTROPY_EXT,value:Math.min(4,n.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT))};return{canvas:e,gl:n,slow:r,multi:i,aniso:a}}function Ai(e){let[t,n,o,r,i]=e;return[t-o/2,n-o/2,1/(r*o),1/(i*o)]}function Ri(e,t,n=new Map,o){let{gl:r,canvas:i,slow:s,multi:a,aniso:u}=e,{mesh:l,images:d,scene:c,square:f}=t,m=!!c.probe,y=m&&ke(c.year),h=matchMedia("(pointer:coarse)").matches,g=[],b=Sn(r);g.push(b.clear);function p(){for(let F of g.splice(0).reverse())F()}function v(F,V,K=g){if(!F)throw new Error("Не хватило графической памяти для квартала.");return K.push(()=>V(F)),F}function w(F,V){let K=v(r.createBuffer(),oe=>r.deleteBuffer(oe));return r.bindBuffer(F,K),r.bufferData(F,V,r.STATIC_DRAW),K}try{let V=function(x,k,D,C,W){w(r.ARRAY_BUFFER,k),r.enableVertexAttribArray(x),r.vertexAttribPointer(x,D,C,W,0,0)},re=function(x){if(x.offset!==Y){Y=x.offset;for(let k=0;k<oe;k++)r.vertexAttribPointer(k+4,4,r.FLOAT,!1,P,Y*P+k*16)}},J=function(x){re(x),r.drawElementsInstanced(r.TRIANGLES,x.length,r.UNSIGNED_INT,4*x.start,x.count)},Be=function(x,k){let D=x[k],C=k+1;if(a){for(;C<x.length&&x[C].offset===D.offset&&x[C].cull===D.cull;)C++;if(C>k+1){re(D);for(let W=k;W<C;W++){let H=x[W];Me[W-k]=H.length,_e[W-k]=4*H.start,Ye[W-k]=H.count}return a.multiDrawElementsInstancedWEBGL(r.TRIANGLES,Me,0,r.UNSIGNED_INT,_e,0,Ye,0,C-k),C}}return J(D),C},ye=function(x){if(!Se)return;let k=H=>r.getUniformLocation(x,H);r.useProgram(x),r.uniform3fv(k("sun"),c.sun),r.uniform4fv(k("lightRect"),c.lightRect),r.uniform1i(k("landlightTex"),te.indexOf("landlight")),r.uniform1i(k("wallsTex"),te.indexOf("walls"));let D=k("eye"),C=k("clip"),W=[0,0,0,0,0,0];return H=>(r.useProgram(x),r.disable(r.CULL_FACE),r.uniform3fv(D,H.eye),r.uniformMatrix4fv(C,!1,H.clip),Se.draw({eye:[H.eye[0],-H.eye[2],H.eye[1]],pixelsPerMetreAtOne:r.drawingBufferHeight/(2*Mt),visible(ie,j,$,Q){return W[0]=ie-Q,W[1]=$-Q,W[2]=-j-Q,W[3]=ie+Q,W[4]=$+Q,W[5]=-j+Q,at(W,H)}}))},zt=function(x,k,D){let C=j=>r.deleteProgram(j),W=(j,$)=>{if(!D)return()=>v(Xe(r,j,$),C);let Q=v(r.createProgram(),C,D);return vn(r,Q,j,$)},H=["mirror",...Bt].map(j=>({pass:j,ready:W(j,gi(j,s,m,h,x,k,!!rt,y))})),ie=Se&&W("square",yi(x,m));return()=>({steps:H.map(({pass:$,ready:Q})=>{let q=Q(),Z=Ve=>r.getUniformLocation(q,Ve);return r.useProgram(q),te.forEach((Ve,le)=>{r.uniform1i(Z(`${Ve}Tex`),le)}),r.uniform1i(Z("mirrorTex"),te.length),rt&&r.uniform1i(Z("squareMap"),te.length),x&&Rn(r,q),r.uniform3fv(Z("sun"),c.sun),r.uniform4fv(Z("lightRect"),c.lightRect),r.uniform4fv(Z("covering"),Ai(c.cover)),{pass:$,program:q,hasMirror:Z("hasMirror"),clip:Z("clip"),eye:Z("eye"),forward:Z("forwardAxis"),up:Z("upAxis"),right:Z("rightAxis"),time:Z("time"),soot:Z("soot"),regions:Z("visitorTile[0]"),silhouettes:Z("silhouettes")}}),drawSquare:ie&&ye(ie())})},Ce=function(x,k){let D=x.maps.map((H,ie)=>{let j=ie===x.maps.length-1,$=j?te.indexOf("clouds"):kn+ie,Q=v(r.createTexture(),Z=>r.deleteTexture(Z),k);r.activeTexture(r.TEXTURE0+$);let q=r.TEXTURE_2D;return r.bindTexture(q,Q),r.texImage2D(q,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,H),r.texParameteri(q,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(q,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(q,r.TEXTURE_WRAP_S,j?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(q,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.generateMipmap(q),u&&ie<2&&r.texParameterf(q,u.name,u.value),{unit:$,texture:Q}}),C=x.garden,W=zt(!0,!!C,k);return()=>{let H=C&&vi(r,c,C,v,h),ie=C?.skip,j=ie?c.draws.filter($=>!ie.has($.offset)||$.pass!=="masonry"&&$.pass!=="grove"):c.draws;return{textures:D,draws:j,drawGarden:H,post:jo(r,v,h),...W()}}},Le=function(){Ue=!1,Ie=void 0,r.bindFramebuffer(r.FRAMEBUFFER,null);for(let x of g.splice(bt).reverse())x();r.getError()},yt=function(x){let k=x();nt(),Ie=k,Ue=!0},nt=function(){r.finish();let x=r.getError();if(x!==r.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${x}.`)},_t=function(x,k){let D=qn(x,i.width/i.height),C=Ue?Ie:void 0,W=C?.steps??Jt,H=C?.post.prepare()??null,ie=Wn(C?.draws??c.draws,D,Mi(D.eye,gt,Qt)),j=ie.mirror.length>0;r.disable(r.CULL_FACE);let $=!1;for(let[q,Z]of ve.entries())r.activeTexture(r.TEXTURE0+q),r.bindTexture(m&&te[q]==="reflection"?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Z);r.activeTexture(r.TEXTURE0+te.length),r.bindTexture(r.TEXTURE_2D,we),C?.textures.forEach(({texture:q,unit:Z})=>{r.activeTexture(r.TEXTURE0+Z),r.bindTexture(r.TEXTURE_2D,q)});let Q=C?.drawGarden?.shadows(D,k)??0;r.bindVertexArray(F),r.bindBuffer(r.ARRAY_BUFFER,K),Y=-1;for(let q of W){q.pass==="mirror"&&j&&(r.bindFramebuffer(r.FRAMEBUFFER,je),r.viewport(0,0,st.width,st.height),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT)),q.pass===Bt[0]&&(r.bindFramebuffer(r.FRAMEBUFFER,H),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT));let Z=ie[q.pass];if(!Z.length)continue;rt&&(q.pass==="land"||q.pass==="meadow"||q.pass==="water")&&(r.activeTexture(r.TEXTURE0+te.length),r.bindTexture(r.TEXTURE_2D,q.pass==="water"?we:rt)),r.useProgram(q.program),q.pass==="land"&&C?.drawGarden?.land(q.regions,q.silhouettes),q.hasMirror&&r.uniform1i(q.hasMirror,Number(j)),r.uniform3fv(q.eye,D.eye),r.uniformMatrix4fv(q.clip,!1,D.clip),r.uniform3fv(q.forward,D.forward),r.uniform3fv(q.up,D.up),r.uniform3fv(q.right,D.right),r.uniform1f(q.time,k);let Ve=-1;for(let le=0;le<Z.length;){let Ge=Z[le];q.soot&&Ve!==(Ge.soot??0)&&(Ve=Ge.soot??0,r.uniform1f(q.soot,Ve));let $e=Ge.cull==="back";$!==$e&&($e?r.enable(r.CULL_FACE):r.disable(r.CULL_FACE),$=$e),le=Be(Z,le),Q++}}return C?.drawGarden&&(Q+=C.drawGarden.render(D,k)),Q+=(C?.drawSquare??fe)?.(D)??0,C&&(C.post.draw(D,c.sun),Q++),b.mark(),Q};var E=V,R=re,L=J,M=Be,B=ye,A=zt,T=Ce,S=Le,_=yt,U=nt,O=_t;let F=v(r.createVertexArray(),x=>r.deleteVertexArray(x));r.bindVertexArray(F),w(r.ELEMENT_ARRAY_BUFFER,l.indices),V(0,l.xyz,3,r.FLOAT,!1),V(1,l.normals,4,r.BYTE,!1),V(2,l.paint,4,r.UNSIGNED_BYTE,!0),V(3,l.uv,2,r.UNSIGNED_SHORT,!0);let K=w(r.ARRAY_BUFFER,l.instances),oe=m&&!y?4:2,P=oe*16,Y=-1;for(let x=4;x<4+oe;x++)r.enableVertexAttribArray(x),r.vertexAttribDivisor(x,1);r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1);let Me=new Int32Array(c.draws.length),_e=new Int32Array(c.draws.length),Ye=new Int32Array(c.draws.length),ve=te.map((x,k)=>{let D=pi[x],C=!ot(x),W=C?n.get(x):void 0,H=W?.texture??r.createTexture();if(!H)throw new Error("Не хватило памяти для материалов квартала.");let ie=W??{texture:H,users:0};if(C&&!W&&n.set(x,ie),ie.users++,g.push(()=>{--ie.users===0&&(C&&n.delete(x),r.deleteTexture(H))}),W||m&&(x==="reflection"||x==="walls"))return H;let j=d[x];if(!j)throw new Error("Пропущен материал квартала.");let $=r.TEXTURE_2D;return r.activeTexture(r.TEXTURE0+k),r.bindTexture($,H),x==="walls"?r.texImage2D($,0,r.RG8,r.RG,r.UNSIGNED_BYTE,j):r.texImage2D($,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,j),r.texParameteri($,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri($,r.TEXTURE_MIN_FILTER,D.mips?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri($,r.TEXTURE_WRAP_S,D.repeat||x==="clouds"||x==="reflection"?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri($,r.TEXTURE_WRAP_T,D.repeat?r.REPEAT:r.CLAMP_TO_EDGE),D.mips&&!(f&&x==="landlight")&&r.generateMipmap($),u&&(x==="soil"||x==="grass")&&r.texParameterf($,u.name,u.value),H}),je=v(r.createFramebuffer(),x=>r.deleteFramebuffer(x)),we=v(r.createTexture(),x=>r.deleteTexture(x)),Pt=v(r.createRenderbuffer(),x=>r.deleteRenderbuffer(x));r.bindFramebuffer(r.FRAMEBUFFER,je),r.activeTexture(r.TEXTURE0+te.length),r.bindTexture(r.TEXTURE_2D,we),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,st.width,st.height);for(let x of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,x,r.CLAMP_TO_EDGE);for(let x of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,x,r.LINEAR);if(r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,we,0),r.bindRenderbuffer(r.RENDERBUFFER,Pt),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,st.width,st.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,Pt),r.bindRenderbuffer(r.RENDERBUFFER,null),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");r.bindFramebuffer(r.FRAMEBUFFER,null);let rt=f&&v(ri(r,f.field),x=>r.deleteTexture(x)),Se=f&&v(new Lr(r,f.terrain,f.field,f.fixtures,h),x=>x.dispose()),{steps:Jt,drawSquare:fe}=zt(!1,!1)();Se&&wi(r,c,ve[te.indexOf("landlight")],d.landlight,Se);let bt=g.length,Ie,Ue=!1;async function Dt(x,k){if(Ie)return;let D=[];try{let C=Ce(x,k?D:void 0);if(k){let W=Sn(r);try{W.mark(),await W.waitForFrame(k),k.throwIfAborted()}finally{W.clear()}g.push(...D),D.length=0}yt(C)}catch(C){throw k?.aborted||Le(),C}finally{for(let C of D.reverse())C()}}r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.disable(r.CULL_FACE),r.cullFace(r.BACK),r.frontFace(r.CCW),r.disable(r.BLEND),r.clearColor(0,0,0,0),m&&(r.bindVertexArray(F),r.bindBuffer(r.ARRAY_BUFFER,K),Ti(r,c,ve,Ai(c.cover),h,J));let gt=c.barriers.flatMap(x=>"points"in x&&x.opaque?x.opaque:[]),Qt=f?Ei(c,l):[];return o&&yt(Ce(o)),{render:_t,dispose:p,finish:nt,available:b.available,waitForFrame:b.waitForFrame,install:Dt,detailed:()=>!!Ie,discardDetail:Le,setQuality(x){Ue=x&&!!Ie}}}catch(F){throw p(),F}}function Fn(e){e.draw.dispose(),e.cover.close()}function pt(e,t){let n=$n(e,t);if(n.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:n.world,message:n.kind==="moved"?Go(n.reason,n.world):""}}function qa(e,t,n,o,r){if(n&&n.world!==o.world)return{...pt(e,n),restored:!0};let i=pt(e,or(r)).world;if(n){if(Hr(n,i))return{world:new Ct(e,n),message:"",restored:!0};if(t&&Hr(n,{year:e.year,ground:new ct(e.heights,e.bounds,t.surveyed)}))return{...pt(e,n),restored:!0}}return{world:i,message:n?"Сохранённая позиция недоступна. Вы у начала маршрута.":"",restored:!1}}function Si(e,t){let n=new Map,o=new xr,{canvas:r,slow:i}=e;async function s(a,u,l,d){let c=await Oo(t,a,u,l,m=>n.has(m),o),f;try{u.throwIfAborted();let{world:m,message:y,restored:h}=d(c.scene,c.square);l(87);try{f=Ri(e,c,n)}catch(g){throw qe(g,"RENDER","gpu")}return{visit:{world:m,draw:f,scene:c.scene,cover:Vo(c),slow:i},message:y,restored:h}}catch(m){f?.dispose();for(let y of Object.values(c.images))y.close();throw m}}return{initial(a,u,l){return s(a?.year??Ke,u,l,(d,c)=>qa(d,c,a,t,r.clientWidth/r.clientHeight))},change(a,u,l,d){return s(a,l,d,c=>pt(c,u))}}}var Li=["ultra-surface.webp","ultra-nrm.webp"],Fi=["ultra-botany.webp","ultra-light.webp"],Pi="ultra-garden.bin.gz",Pn="garden.mp3",Xu=[...Li,...Fi,"ultra-sky.webp",Pi,Pn];function Wa(e){z(e.byteLength>=24,"длина файла сада");let t=4+new DataView(e).getUint32(0,!0);z(t>4&&t<256*1024&&t+16<e.byteLength,"таблица сада");let n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t-4)));z(n&&Array.isArray(n.skip)&&n.skip.length<=128&&n.skip.every(i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0)&&typeof n.selection=="string"&&/^[a-f0-9]{64}$/.test(n.selection)&&Array.isArray(n.draws)&&n.draws.length>0&&n.draws.length<=2048&&n.draws.every(i=>vt(i)&&(!("actor"in i)||typeof i.actor=="number"&&Number.isInteger(i.actor)&&i.actor>=0&&i.actor<Mr&&i.count===1)&&(!("fade"in i)||typeof i.fade=="number"&&i.fade>=1&&i.fade<=54)),"группы сада");let o=e.slice(t);return{mesh:wt(o,{draws:n.draws,byteLength:o.byteLength}),skip:new Set(n.skip),draws:n.draws,selection:n.selection}}async function _r(e,t){let n=G[e],o=await vr(e,n.sha256,n.bytes,t);return dt(o,n,e)}async function zi(e,t){let n=new AbortController,o=AbortSignal.any([t,n.signal]),r=[],i=[...Li,...e===1911?Fi:[],"ultra-sky.webp"];async function s(l,d){let c=new Blob([await _r(l,o)],{type:"image/webp"}),f=await createImageBitmap(c,{premultiplyAlpha:l==="ultra-botany.webp"?"premultiply":"none",colorSpaceConversion:"none"}),m=l==="ultra-sky.webp";if(o.aborted||f.width!==(m?4096:2048)||f.height!==(m?1024:2048))throw f.close(),o.throwIfAborted(),new Error("Неверный размер карты детализации.");r[d]=f}let a={maps:r};async function u(){if(e===1911){let l=await _r(Pi,o),d=await yr(l,12*1024*1024);o.throwIfAborted(),a.garden=Wa(d)}}try{return await Promise.all([...i.map(s),u()]),o.throwIfAborted(),a}catch(l){throw n.abort(),r.forEach(d=>d.close()),l}}var Di="yaroslavl-walk.graphics.v1";function Ha(){let e=new URLSearchParams(location.search).get("quality");if(e==="ultra"||e==="standard")return e==="ultra";try{let t=localStorage.getItem(Di);if(t)return t==="ultra"}catch{}return!1}function _i(e,t){let n=Ha(),o=!1,r=null;function i(){e.setAttribute("aria-pressed",String(o)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем детальные материалы…":o?"Вернуть обычную графику (U)":"Включить улучшенную графику (U)"}function s(){r?.controller.abort(),r?.frameSettled?.(),r=null,i()}function a(c,f){c.draw.setQuality(f),t.paint(c)}function u(c){o=n=!1;try{c.draw.detailed()&&c.draw.discardDetail(),a(c,!1),c.draw.finish(),t.report("Не удалось включить «Ультра». Обычная графика доступна.")}catch(f){t.failed(f)}i()}async function l(c=t.current(),f=!1){if(s(),!c||!n&&!c.draw.detailed())return;let m={controller:new AbortController};try{if(n&&!c.draw.detailed()){r=m,i();let g=AbortSignal.any([m.controller.signal,AbortSignal.timeout(45e3)]),b=f?new Promise(v=>{m.frameSettled=v}):void 0,p=await zi(c.world.year,g).finally(()=>b);try{if(f&&await mt(g),g.throwIfAborted(),t.current()?.draw!==c.draw)return;await c.draw.install(p,f?g:void 0)}finally{p.maps.forEach(v=>v.close())}}let y=t.current();if(m.controller.signal.aborted||!y||y.draw!==c.draw)return;let h=n;if(a(y,h),f&&(m.confirming=!0,await y.draw.waitForFrame(m.controller.signal)),m.controller.signal.aborted||t.current()?.draw!==c.draw)return;y.draw.finish(),o=h}catch{let y=t.current();!m.controller.signal.aborted&&y&&y.draw===c.draw&&u(y)}finally{r===m&&(r=null),i()}}function d(){if(t.current()){n=!n;try{localStorage.setItem(Di,n?"ultra":"standard")}catch{}l()}}return e.addEventListener("click",d),{toggle:d,active:()=>o,confirming:()=>!!r?.confirming,recover(c){return!o&&!r?.confirming||!c.draw.detailed()||t.current()?.draw!==c.draw?!1:(s(),o=n=!1,c.draw.discardDetail(),i(),t.report("Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой."),!0)},reset(c=!1){s(),c&&(n=!1),o=!1,i()},prepare(c){n&&l(c,!0)},enter(){if(r?.frameSettled){r.frameSettled(),r.frameSettled=void 0;return}s(),o=!1,i(),n&&l()}}}var Zt=[[775,379],[765,378],[766,366],[753.45,359.15]];var Ii=32,ht=128;function Ir(e){let t=1-e,n=o=>t*t*t*Zt[0][o]+3*t*t*e*Zt[1][o]+3*t*e*e*Zt[2][o]+e*e*e*Zt[3][o];return{x:n(0),z:n(1)}}var tt=[0];for(let e=1;e<=ht;e++){let t=Ir((e-1)/ht),n=Ir(e/ht);tt.push(tt[e-1]+Math.hypot(t.x-n.x,t.z-n.z))}var Ya=tt[ht];function ja(e,t,n){let o=Math.max(0,Math.min(1,(e-t)/(n-t)));return o*o*(3-2*o)}function $a(e){let o=Math.max(0,Math.min(21.6,e-.7)),r=21.6-1.4,i=o<1.4?o*o/(2*1.4):o>r?r-(21.6-o)**2/(2*1.4):o-1.4*.5;return Ya*i/r}function zn(e){let t=$a(e),n=1;for(;n<ht&&tt[n]<t;)n++;let o=(t-tt[n-1])/(tt[n]-tt[n-1]),r=(a,u)=>ja(e,a,u),i=-52-47*r(.45,4.72)+50*r(4.72,9.3)+13*r(9.3,13.2)-18*r(13.2,21.8)-151*r(23.1,31.25),s=8.5+5*r(.25,2.1)-23*r(2.1,5.1)+24*r(5.1,9.8)-5*r(9.8,13.4)+27*r(13.4,22.7)-35*r(23,28.5);return{...Ir((n-1+o)/ht),yaw:Math.atan2(Math.sin(i*he),Math.cos(i*he)),pitch:s*he}}var Br=class{#e=0;advance(t,n){let o=Math.max(0,Math.min(n,Wr));if(!o)return!0;this.#e=Math.min(Ii,this.#e+o);let r=zn(this.#e),i=t.pose,s=(r.x-i.x)/(o*ir),a=(r.z-i.z)/(o*ir),u=Math.cos(i.yaw),l=Math.sin(i.yaw);t.step({side:s*u+a*l,straight:s*l-a*u,turn:0,tilt:0},o),t.look(r.yaw-i.yaw,r.pitch-i.pitch);let d=t.pose;return Math.hypot(d.x-r.x,d.z-r.z)<.025&&this.#e<Ii}},Ka=tt.map((e,t)=>Ir(t/ht));function Bi(e,t){return Ka.some(n=>(n.x-e)**2+(n.z-t)**2<.46)}var Ui=32,Ci={walk:.755,run:1.45};function Za(e,t){if(t.duration<37.95||t.duration>38.1)throw new Error("Неверная длина звуковой дорожки.");let n=e.createGain();n.gain.value=0,n.connect(e.destination);let o=e.createBufferSource();o.buffer=t,o.loop=!0,o.loopEnd=Ui,o.connect(n),o.start();let r=0;return{active(i,s=e.currentTime){n.gain.cancelScheduledValues(s),n.gain.setTargetAtTime(i?.82:0,s,i?.12:.025)},footstep(i,s=e.currentTime){let a=e.createBufferSource(),u=e.createBiquadFilter(),l=e.createGain(),d=e.createStereoPanner(),c=(r*7+1)%11;a.buffer=t,a.playbackRate.value=.93+.121*(r*23%17)/17,d.pan.value=r%2?.115:-.115,u.type="lowpass",u.frequency.value=i?1260:8900,u.Q.value=.36,l.gain.value=(i?.235:.39)*(.87+r*5%9*.026),a.connect(u).connect(d).connect(l).connect(n),a.start(s,Ui+.5+c*.5,.435),r++}}}function Ja(e,t,n){let{x:o,z:r}=t.world.pose;if(n&&t.world.year===1911&&Bi(o,r))return!1;let[i,s,a]=t.scene.cover;e.drawImage(t.cover,Math.round((o-i)/a),Math.round((r-s)/a),1,1,0,0,1,1);let[u,l]=e.getImageData(0,0,1,1).data;return l>u+2}function Vi(e,t){let n,o,r,i=null,s=!1,a=!1,u=0;function l(){e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем звуки сада…":a?"Выключить звук (V)":"Включить звуки прогулки (V)",o?.active(a&&s)}async function d(){if(r||a){r?.abort(),r=void 0,a=!1,l();return}let c=new AbortController;r=c,l();try{if(n??=new AudioContext,await n.resume(),c.signal.throwIfAborted(),!o){let f=AbortSignal.any([c.signal,AbortSignal.timeout(3e4)]),m=await _r(Pn,f),y=await n.decodeAudioData(m);f.throwIfAborted();let h=document.createElement("canvas");h.width=h.height=1,i=h.getContext("2d",{willReadFrequently:!0}),o=Za(n,y)}a=!0}catch{c.signal.aborted||t("Звук недоступен. Прогулку можно продолжить без звука.")}finally{r===c&&(r=void 0,l())}}return e.addEventListener("click",()=>{d()}),{toggle:d,play(c){s=c,u=0,o?.active(s&&a)},walk(c,f,m,y){!a||!s||!o||f<=0||f>Ci[m]||(u+=f/Ci[m],!(u<1)&&(u-=1,o.footstep(!!i&&Ja(i,c,y))))}}}var Ni=45e3,Oi="#lyceum-1911",Gi="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function Re(e,t){e.textContent!==t&&(e.textContent=t),e.hidden=t.length===0}function Qa(e,t,n,o){let r=e.clientWidth||1,i=e.clientHeight||1,s=matchMedia("(pointer:coarse)").matches,a=t?n?512*288:s?1280*720:1920*1080:n||s?1920*1080:2880*1620,u=Math.min(4096/Math.max(r,i),Math.sqrt(a/(r*i)),Math.max(1,devicePixelRatio)*(t?1:1.55)),l=Math.max(1,Math.round(r*u*o)),d=Math.max(1,Math.round(i*u*o));e.width!==l&&(e.width=l),e.height!==d&&(e.height=d)}function qi(){let e=Un("yaroslavl-walk"),t=!1,n="capabilities",o=I("#view"),r=I("#details"),i=I("#progress"),s=I("#begin"),a=I("#screen"),u=I("#hint"),l=I("#notice"),d=I("#needle"),c=I("#menu"),f=I("#top"),m=I("#commands"),y=I("#walk"),h=I("#retry"),g=I("#feedback"),b=I("#again"),p=null,v,w,E,R=!1,L=!0,M=!1,B=0,A=0,T="loading",S=0,_=0,U=0,O=-1e4,F=0,V=!1,K=!1,oe=!1,P=null,Y="",re=!1,J=new Dr,Me=matchMedia("(pointer:coarse)"),_e=0,Ye=matchMedia("(prefers-reduced-motion: reduce)"),Be=I("#tour"),ve,je=Vi(I("#sound"),ye),we=_i(I("#quality"),{current:()=>p?.current,paint:x=>Ce(x,V&&T==="walking"),failed:Le,report:ye});function Pt(x){Be.hidden=x!==1911,ve=void 0,we.enter()}function rt(){return T==="walking"&&!r.open&&!fe.dialog.open&&p?p.current.world:null}function Se(){!p||!w||(w.save(p.current.world)||Re(I("#storage"),Gi),M=!1,B=performance.now())}function ye(x,k){clearTimeout(A),E=k,b.hidden=!k,I("#feedback-check").hidden=!k,g.hidden=!x,I("#message").textContent=x,x&&!k&&(A=window.setTimeout(()=>ye(""),7600))}function zt(){je.play(!1),Ie.clear(),cancelAnimationFrame(S),S=0,Re(u,""),Re(l,""),T==="walking"&&Se(),ye("")}function Jt(){if(p){if(T!=="walking"){fe.menu.focus({preventScroll:!0});return}je.play(!0),o.focus({preventScroll:!0}),_=performance.now(),J.reset(),_e=0,O=-1e4,oe=V,K=!1,V=!1,Re(l,p.current.world.notice),S=requestAnimationFrame(yt)}}let fe=Wo({available:()=>!!p&&!r.open,freeze:zt,select(x){p&&p.pending!==x&&(fe.progress(x),p.select(x))},cancel:()=>p?.cancel(),resume:Jt});function bt(x){Re(u,x),F=performance.now()+4900}let Ie=to(o,I("#joystick"),I("#run"),{active:rt,pause:nt,map:()=>gt(!0),hint:bt});function Ue(x){let k=x==="walking";T=x,document.body.dataset.mode=x,c.hidden=f.hidden=m.hidden=k,y.hidden=!k,I("#actions").hidden=x!=="ready"&&x!=="paused",I("#failure").hidden=x!=="error",I("#loading").hidden=x!=="loading",I("#begin span").textContent=x==="paused"||R?"Продолжить":"Начать прогулку",fe.menu.disabled=x==="loading"||x==="error",I("#about").hidden=x==="loading"||x==="error",o.tabIndex=k?0:-1,k||(je.play(!1),Ie.clear(),Re(l,""),Re(u,""),cancelAnimationFrame(S),S=0)}function Ce(x,k){Qa(o,k,x.slow,k&&we.active()&&!x.slow?J.factor:1);let D=x.world.pose;try{x.draw.render(D,U)}catch(C){if(re||!we.recover(x))throw C;x.draw.render(D,U),x.draw.finish()}d.style.transform=`rotate(${-D.yaw}rad)`,T==="walking"&&Re(l,x.world.notice)}function Le(x){we.reset(re),ve=void 0,P?.abort(),P=null,p?.dispose(),p=null,fe.close(),ye(""),r.open&&r.close(),Ue("error");let k=qe(x,n==="fetch"||n==="manifest"?"DATA":"RENDER",n);t=k.code==="HTTP_410",h.textContent=t?"Обновить страницу":"Повторить",I("#reason").textContent=e.fail(k),h.focus({preventScroll:!0})}function yt(x){S=0;let k=p?.current;if(!(!k||!rt()))try{let D=Math.max(0,(x-_)/1e3);_=x;let C=k.world.pose,W=Ie.advance(k.world,D),H=W.moving;ve&&(H?(ve=void 0,Re(u,"")):(ve.advance(k.world,D)||(ve=void 0,bt("Теперь можно идти в любую сторону")),H=!0));let ie=k.world.pose;je.walk(k,Math.hypot(ie.x-C.x,ie.z-C.z),W.gait,we.active()),H&&(!g.hidden&&!E&&ye(""),O=x,K=!0,M=!0),M&&(x-O>400||x-B>=2e3)&&Se();let j=K||x-O<(k.slow?620:190),$=!k.slow&&!Ye.matches&&(k.world.pose.x>780||we.active());!Ye.matches&&(!k.slow||j)&&(U+=Math.min(.24,D)),F<x&&!u.hidden&&Re(u,""),oe||=H||j!==V||$;let Q=we.active()&&!k.slow,q=Me.matches||!j?30:60,Z=!Q||!$||j&&!V||x-_e>=1e3/q-1.6;oe&&Z&&!we.confirming()&&k.draw.available()&&(Q&&(j||$)&&J.frame(x,q),_e=x,Ce(k,j||$),K=!1,V=j,oe=!1),S=requestAnimationFrame(yt)}catch(D){Le(D)}}function Dt(){if(!p||T!=="ready"&&T!=="paused"||r.open||fe.dialog.open)return;let x=T==="ready";Ie.clear(),L=!1,Se(),x&&Y&&Y===location.hash&&(history.replaceState(null,"",location.pathname+location.search),Y=""),Ue("walking"),Jt(),x&&!ve&&bt(matchMedia("(pointer:coarse)").matches?"Слева — движение, справа — обзор":"Щёлкните по сцене для обзора мышью")}function nt(){fe.cancel();let x=p?.current;if(!(T!=="walking"||!x)){Se(),Ue("paused"),s.focus({preventScroll:!0});try{Ce(x,!1)}catch(k){Le(k)}}}function gt(x){if(!p||r.open||fe.dialog.open)return;nt();let k=p?.current;if(k){if(I("#history").hidden=x,I("#district").hidden=!x,I("#dialogTitle").textContent=x?"Карта квартала":"О реконструкции",x){let D=xn(v,k.world.year),C=I("#mapStatus");Re(C,""),Yo(I("#plan"),k.scene,k.cover,k.world.pose,D),Xo(I("#stops"),D,k.world.year,W=>{if(!(!r.open||!p||p.current!==k))try{let H=pt(k.scene,W);if(!p.reposition(H.world)){Re(C,"Не удалось показать это место. Вы остались в прежней точке.");return}ve=void 0,r.close(),Dt(),ye(H.message)}catch(H){Le(H)}})}r.showModal(),r.scrollTop=0}}async function Qt(){if(P||p)return;if(re){I("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),n="capabilities";let x=new AbortController;P=x,Ue("loading"),i.value=0;let k=window.setTimeout(()=>x.abort(new DOMException("timeout","TimeoutError")),Ni),D=null;try{let C=ki(o);n="manifest",e.stage(n);let W=await No(x.signal);x.signal.throwIfAborted(),v=W,fe.configure(W),w=new ar(W);let H=w.read();Re(I("#storage"),H.kind==="unavailable"?Gi:"");let ie=location.hash===Oi,j=!ie&&H.kind==="candidate"?H.data:void 0,$=Si(C,W);i.value=7;let Q=fn(location.hash)??Ho(W,location.hash);Y=Q||ie?location.hash:"";let q=le=>{P===x&&(i.value=le)};n="fetch",e.scene(Q?.year??j?.year??Ke,!Q&&!!j);let Z=Q?await $.change(Q.year,Q.view,x.signal,q):await $.initial(j,x.signal,q);D=Z.visit,x.signal.throwIfAborted(),R=!!Z.restored,L=!Q&&!R,n="firstFrame",e.stage(n),Ce(D,!1);let Ve=Je(D.world.year);Ve?we.prepare(D):D.draw.finish(),i.value=96,await document.fonts.ready;do await mt(x.signal),x.signal.throwIfAborted();while(!D.draw.available());if(Ve&&D.draw.finish(),C.gl.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene(D.world.year,R),e.ready(D.world.year),n="ready",p=new wr(D,{prepare(le,Ge,$e){if(!AbortSignal.timeout)throw new se("ABORT_TIMEOUT","capabilities");let Dn=AbortSignal.any([$e,AbortSignal.timeout(Ni)]);return $.change(le,Ge,Dn,Wi=>{Dn.aborted||fe.progress(le,Wi)})},nextFrame:mt,paint(le){Ce(le,!1),le.draw.finish()},release:Fn,commit(le,Ge){L=!1,V=!1,e.ready(le.world.year),fe.update(le.world.year),Pt(le.world.year),Se(),fe.close(),ye(Ge)},failed(le,Ge){fe.close();let $e=qe(Ge,"DATA","fetch");t=$e.code==="HTTP_410",b.textContent=t?"Обновить страницу":"Повторить",ye(`Не удалось открыть ${le} год. ${e.fail($e,le)}`,le)}}),fe.update(D.world.year),D=null,Q?ye(Z.message||Q.name):H.kind==="invalid"?ye("Сохранение повреждено или устарело. Вы у начала маршрута."):ye(Z.message),i.value=100,Ue("ready"),Pt(p.current.world.year)}catch(C){D&&Fn(D),P===x&&Le(x.signal.aborted?qe(C,"TIMEOUT",n):C)}finally{clearTimeout(k),P===x&&(P=null)}}Be.addEventListener("click",()=>{if(!(!p||p.current.world.year!==1911||fe.dialog.open||r.open))try{let{world:x}=pt(p.current.scene,zn(0)),k=U;if(U=0,!p.reposition(x)){U=k,ye("Не удалось начать маршрут. Вы остались в прежней точке.");return}ve=new Br,ye(""),Dt(),bt("Начните идти или осмотритесь, чтобы взять управление")}catch(x){Le(x)}}),document.addEventListener("keydown",x=>{!p||r.open||fe.dialog.open||x.repeat||x.ctrlKey||x.altKey||x.metaKey||x.shiftKey||(x.code==="KeyU"&&(x.preventDefault(),we.toggle()),x.code==="KeyV"&&(x.preventDefault(),je.toggle()))}),s.addEventListener("click",Dt),h.addEventListener("click",()=>t?location.reload():void Qt()),I("#pause").addEventListener("click",nt),I("#map").addEventListener("click",()=>gt(!0)),I("#quickMap").addEventListener("click",()=>gt(!0)),I("#about").addEventListener("click",()=>gt(!1)),I("#close").addEventListener("click",()=>r.close()),gn(r,()=>r.close()),I("#dismiss").addEventListener("click",()=>ye("")),b.addEventListener("click",()=>{t?location.reload():E&&fe.select(E)}),a.hidden=!document.fullscreenEnabled,a.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{a.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let x=!!document.fullscreenElement,k=x?"Выйти из полноэкранного режима":"На весь экран";a.title=k,a.setAttribute("aria-label",k),I("#screen use").setAttribute("href",x?"#shrink":"#expand")}),o.addEventListener("webglcontextlost",x=>{x.preventDefault(),re=!0,Le(new se("CONTEXT_LOST","gpu"))}),o.addEventListener("webglcontextrestored",()=>{re=!1,I("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let _t=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(_t),_t=requestAnimationFrame(()=>{let x=p?.current;if(x)try{if(T==="ready"&&L&&!fe.dialog.open){let k=or(o.clientWidth/o.clientHeight),D=x.world.pose;x.world.look(k.yaw-D.yaw,k.pitch-D.pitch)}Ce(x,V&&T==="walking")}catch(k){Le(k)}})}),window.addEventListener("hashchange",()=>{location.hash!==Oi&&!fn(location.hash)||(T==="walking"&&Se(),location.reload())}),Qt(),()=>p?.current.world}qi();
