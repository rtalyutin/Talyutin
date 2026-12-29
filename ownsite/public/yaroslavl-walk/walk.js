var U={"ultra-surface.webp":{bytes:1647342,sha256:"75b1e76063816531a434e4c1ca20bfe6c094c740a67afafde760b88147201580"},"ultra-nrm.webp":{bytes:2269122,sha256:"2fff41568e3024b76e0ae1cafbf010a760ab042b128aa15315a697ba43fc730b"},"ultra-botany.webp":{bytes:338728,sha256:"cd4142e565f381a16e70e1817bb3207806a2b5e35f62703700c3646b44324f65"},"ultra-light.webp":{bytes:461830,sha256:"c6374fb127593b1e912d0ef074f2d2b8230649860dd5b6ad2b9f9803f0eedc23"},"ultra-sky.webp":{bytes:245658,sha256:"1a4a6394903b736ec2ba3fd20f53ae9eb5ee2e9ee0fb793395e88752f57cfc97"},"ultra-garden.bin.gz":{bytes:3643848,sha256:"1c0c0cad5bf4f12129064a5f7422a0c1edbba60db8f1930b99d6a26e5d1293b7"},"garden.mp3":{bytes:609009,sha256:"aa8e0a75e8ac276a70f0dbf9f9adfa49b4b219e0f7520978b59fe5ae2a38b3b6"}};var ei={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},ql=Object.keys(ei),ue=class extends Error{code;phase;meta;constructor(t,n,o={},r=ei[t]){super(r),this.code=t,this.phase=n,this.meta=o}};function Oe(e,t,n,o={}){return e instanceof ue?(e.meta={...o,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new ue("TIMEOUT",n,o):new ue(t,n,o)}function Zr(e,t,n){let o=e.status,r={asset:t,status:o,expectedVersion:n.slice(0,16)};if(o!==200)throw new ue(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",r);if(!e.body)throw new ue("FETCH","fetch",r);if(e.headers.get("content-type")?.includes("text/html"))throw new ue("MIME","fetch",r);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new ue("GZIP_STREAM","unpack",r);return e.body}function ti(e){let t=n=>{throw new ue(n,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function ri(e){let t=document.getElementById("launch-help"),n=t?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),r=performance.now(),i=!1,a=null,s=null,c=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let f=t.querySelector("button");f&&(f.hidden=!0);let l=t.querySelector("span");l&&(l.textContent="Долго загружается?")}function u(f,l){let d=l?.meta,m={route:e,build:n,phase:f,code:l?.code??null,asset:d?.asset??null,expectedVersion:d?.expectedVersion??null,status:d?.status??null,elapsedMs:Math.round(performance.now()-r),bytes:d?.bytes??null,year:a,restored:s,firstFrame:i};for(let p of o)p.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return u("script"),{begin(f){r=performance.now(),i=!1,a=f??null,s=null,t&&(t.hidden=!1),u("capabilities")},stage(f){u(f)},scene(f,l=!1){a=f,s=l,u("fetch")},ready(f){i&&a===f&&!c||(c=!1,i=!0,a=f,t&&(t.hidden=!0),u("ready"))},fail(f,l){c=!0,l!==void 0&&(a=l),u(f.phase,f);let d=f.meta.asset;return f.message+" ["+f.code+(d?" · "+d:"")+"]"}}}var De=[1911,1962,2026],yt=De[0];function _e(e){return De.some(t=>t===e)}function Pt(e,t){return typeof e=="number"&&Object.hasOwn(t.calendar,e)}var mr=["masonry","land","grove","meadow","water","sky"],se=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],oi=["cover","reflection","landlight","walls"],Lt=e=>oi.some(t=>t===e),Xs=[...se.filter(e=>!Lt(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Ys=["mesh.bin.gz","scene.json",...oi.map(e=>`${e}.webp`)],$s=["placements.json.gz","survey.json"];function dr(e,t){return e===yt?t:`${e}-${t}`}function Xn(e,t){return Lt(t)?dr(e,`${t}.webp`):`${t}.webp`}var ii=[...Xs,...De.flatMap(e=>Ys.map(t=>dr(e,t)))],Ks=[...ii,...De.flatMap(e=>$s.map(t=>dr(e,t)))];function Yn(e,t){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&t==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var $n="cal-leaves.bin.gz";function Kn(e){return[e.plan,e.ground,$n,...e.maps,...e.layers]}function ni(e){return e===null||ce(e)&&Re(e.id)&&et(e.x)&&et(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function Zs(e,t){return ce(e)&&Re(e.terrain,1010,t)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(n=>typeof n=="string"&&/^cal-paint-\d{4}\.webp$/.test(n))&&et(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(n=>typeof n=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(n))&&new Set(e.layers).size===e.layers.length&&Re(e.objects,1,1e4)&&st(e.selection)&&ni(e.landmark)&&ni(e.belfry)&&typeof e.chambers=="boolean"}function F(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function ce(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Re(e,t=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=n}function et(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function xe(e,t){return Array.isArray(e)&&e.length===t&&e.every(et)}function st(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function ai(e){return xe(e,4)&&e[0]<e[2]&&e[1]<e[3]}function si(e,t="local"){let n=ce(e)&&Yn(e.world,e.catalogue);F(ce(e)&&e.format===3&&st(e.baked)&&st(e.chronology)&&st(e.release)&&st(e.world)&&st(e.catalogue)&&xe(e.years,n?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((c,u,f)=>Number.isInteger(c)&&(!u||c>f[u-1]))&&ce(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&ce(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&ai(e.zone.bounds)&&ce(e.editions)&&Object.keys(e.editions).length===De.length&&ce(e.files),"манифест");let o=new Set(t==="web"?ii:Ks),r=e.sites;if(e.gardens!==void 0){F(!n&&ce(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[c,u,f,l]=e.zone.bounds;for(let[d,m]of Object.entries(e.gardens))F(/^green-[a-z0-9-]{1,48}$/.test(d)&&ce(m)&&typeof m.name=="string"&&m.name.trim()!==""&&m.name.length<=180&&Re(m.start,1010,2026)&&Re(m.end,m.start+1,2027)&&xe(m.view,4)&&m.view[0]>=c&&m.view[0]<=f&&m.view[1]>=u&&m.view[1]<=l&&Math.abs(m.view[2])<=180&&Math.abs(m.view[3])<=60,"точка осмотра сада")}let i=new Set,a=new Set;if(n)F(r===void 0,"предыдущий каталог");else{F(ce(r)&&Object.keys(r).length===9,"памятники Стрелки");for(let[c,u]of Object.entries(r))F(/^[a-z0-9-]{1,60}$/.test(c)&&ce(u)&&Re(u.id)&&!i.has(u.id)&&typeof u.name=="string"&&u.name.trim().length>0&&u.name.length<=240,"запись каталога"),i.add(u.id)}for(let c of e.years){let u=e.calendar[c];if(F(Zs(u,c),`календарь ${c}`),n)F(u.strelka===void 0,"предыдущий календарь");else{let f=u.strelka;F(Array.isArray(f)&&f.length<=i.size&&new Set(f).size===f.length&&f.every(l=>typeof l=="string"&&ce(r)&&Object.hasOwn(r,l)&&u.layers.includes(`cal-model-${l}.bin.gz`)),`маршрут ${c}`);for(let l of f)a.add(l)}for(let f of Kn(u))o.add(f)}F(a.size===i.size,"пропуски в маршруте");let s=new Set;for(let c of De){let u=e.editions[c],f=e.calendar[c];F(ce(u)&&u.scene===dr(c,"scene.json")&&u.geometry===dr(c,"mesh.bin.gz")&&ce(f)&&u.terrain===f.terrain&&st(u.light)&&!s.has(u.light),`эпоха ${c}`),s.add(u.light)}for(let c of o){let u=e.files[c];F(ce(u)&&st(u.sha256)&&Re(u.bytes,1,16777216),c)}return F(Object.keys(e.files).length===o.size,"набор файлов"),e}function Zn(e,t){return ce(e)&&et(e.x)&&et(e.z)&&et(e.pitch)&&e.pitch>0&&Re(e.width,2,2048)&&Re(e.depth,2,2048)&&e.x<=t[0]&&e.z<=t[1]&&e.x+(e.width-1)*e.pitch>t[2]&&e.z+(e.depth-1)*e.pitch>t[3]&&xe(e.samples,e.width*e.depth)}function pr(e){if(!ce(e)||!Re(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&xe(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let o of e.opaque)if(!xe(o,6)||o[4]>=o[5]||Math.hypot(o[0]-o[2],o[1]-o[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,n=e.points;for(let o=0;o<n.length;o++){let r=n[o],i=n[(o+1)%n.length];if(!xe(r,2)||!xe(i,2)||r[0]===i[0]&&r[1]===i[1])return!1;t+=r[0]*i[1]-i[0]*r[1]}return t>1e-5}function Xt(e){if(!ce(e)||"soot"in e&&(!et(e.soot)||e.soot<0||e.soot>1)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!mr.some(n=>e.pass===n)||!Re(e.start,0)||!Re(e.length)||e.start%3!==0||e.length%3!==0||!Re(e.offset,0)||!Re(e.count)||!xe(e.box,6))return!1;let t=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||t[1]<=0)?!1:t[0]<=t[3]&&t[1]<=t[4]&&t[2]<=t[5]}function Jr(e,t=yt){F(ce(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===t&&(!("selection"in e)||st(e.selection))&&(!("probe"in e)||xe(e.probe,3))&&ai(e.bounds)&&Re(e.byteLength,16,64*1024*1024),"версия и границы"),F(Zn(e.heights,e.bounds),"рельеф"),F(xe(e.cover,5)&&e.cover[2]>0&&Re(e.cover[3],2,4096)&&Re(e.cover[4],2,4096)&&xe(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&xe(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),F(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(pr),"препятствия"),F(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(Xt),"пакеты геометрии");let n=e.draws;return F(mr.every(o=>n.some(r=>r.pass===o)),"слои квартала"),e}function Yt(e,t){F(e.byteLength===t.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);F(n.getUint32(0,!1)===1498886193,"YW01");let o=n.getUint32(4,!0),r=n.getUint32(8,!0),i=n.getUint32(12,!0);F(o>0&&r>0&&r%3===0&&i>0&&16+o*24+r*4+i*32===e.byteLength,"раскладка буферов");let a=new Float32Array(e,16,o*3),s=new Int8Array(e,16+o*12,o*4),c=new Uint8Array(e,16+o*16,o*4),u=new Uint16Array(e,16+o*20,o*2),f=new Uint32Array(e,16+o*24,r),l=new Float32Array(e,16+o*24+r*4,i*8);for(let d=0;d<a.length;d++)F(et(a[d]),"координаты");for(let d=3;d<s.length;d+=4)F(s[d]>=0&&s[d]<=17,"материал");for(let d=0;d<f.length;d++)F(f[d]<o,"индексы");for(let d=0;d<l.length;d++)F(et(l[d])&&(d%8<4||l[d]>0),"экземпляры");for(let d of t.draws)F(d.start+d.length<=r&&d.offset+d.count<=i,"диапазоны");return{xyz:a,normals:s,paint:c,uv:u,indices:f,instances:l}}var R={matte:0,iron:1,glass:2,blade:3,wood:4},xt=10,Jn=([e,t,n],[o,r,i])=>[e-o,t-r,n-i],Qn=([e,t,n],[o,r,i])=>[t*i-n*r,n*o-e*i,e*r-t*o],eo=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function N(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var ae=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,n,o,r,i=R.matte,a=r){let s=eo(Qn(Jn(n,t),Jn(o,t)));this.vertices.push(...t,...s,...r,i,...n,...s,...r,i,...o,...s,...a,i)}quad(t,n,o,r,i,a){this.triangle(t,n,o,i,a),this.triangle(t,o,r,i,a)}box(t,n,o,r){let i=a=>[t[0]+((a&1)-.5)*n[0],t[1]+((a>>1&1)-.5)*n[1],t[2]+((a>>2&1)-.5)*n[2]];for(let[a,s,c,u]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(i(a),i(s),i(c),i(u),o,r)}tube(t,n,o,r,i,a=R.matte,s=8){let c=eo(Jn(n,t)),u=eo(Qn(Math.abs(c[2])>.94?[0,1,0]:[0,0,1],c)),f=Qn(c,u),l=(d,m,p)=>{let h=(p+.5)*2*Math.PI/s,y=m*Math.cos(h),g=m*Math.sin(h);return[d[0]+y*u[0]+g*f[0],d[1]+y*u[1]+g*f[1],d[2]+y*u[2]+g*f[2]]};for(let d=0;d<s;d++){let m=l(t,o,d),p=l(t,o,d+1),h=l(n,r,d+1),y=l(n,r,d);o>0&&this.triangle(m,p,h,i,a),r>0&&this.triangle(m,h,y,i,a)}}turn(t,n,o,r=10){for(let i=1;i<o.length;i++){let[a,s]=o[i-1],[c,u,f,l]=o[i];this.tube([t,n,a],[t,n,c],s,u,f,l,r)}}};var S={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var ci=[719,-282],li=14,Ft=[ci[0]-Math.sqrt(S["T16.02"]**2-li**2),ci[1]-li],ui=S["T16.05"],to=[694,-309];function tt(e,t){let n=e(...t);if(n===null||!Number.isFinite(n)||n<=0)throw new Error("Нет опоры для объекта 1911 года.");return n}var hr={east:756.16,north:-316.54,angle:1.007404088974};function Ae(e,t){let{east:n,north:o,angle:r}=hr;return[n+e*Math.cos(r)-t*Math.sin(r),o+e*Math.sin(r)+t*Math.cos(r)]}var fi=Ae(10.24,14.87);function ct([e,t],n){let o=Math.cos(n),r=Math.sin(n);return(i,a)=>[e+i*o-a*r,t+i*r+a*o]}function qe(e,t,n,o){let r=ct(e,t),i=n/2,a=o/2;return[r(-i,-a),r(i,-a),r(i,a),r(-i,a)]}var Z={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function ro(e,[t,n,o],r,i,a,s){let c=r/2,u=i/2,f=o+a,l=[t-c,n-u,o],d=[t+c,n-u,o],m=[t+c,n+u,o],p=[t-c,n+u,o],h=Math.max(0,c-u*.81),y=[t-h,n,f],g=[t+h,n,f];e.quad(l,d,g,y,s,R.iron),e.triangle(d,m,g,N(s,.92),R.iron),e.quad(m,p,y,g,s,R.iron),e.triangle(p,l,y,N(s,.92),R.iron),e.box([t,n,o-.07],[r,i,.14],s,R.iron),e.box([t,n,f],[h*2+.09,.096,.073],N(s,1.08),R.iron)}var Qr={key:"house-w1185575013",source:[683.515,-327.275],triangles:84};function di(e){let t=S["T16.11"],n=S["T16.12"],o=Qr.source,r=-.59967,i=new ae,{stone:a,chalk:s,plaster:c,tin:u,panes:f,wood:l}=Z;i.box([0,0,-.116],[t,n,1.145],a),i.box([0,0,1.977],[t-.13,n-.13,3.05],N(c,.93)),i.box([0,0,3.47],[t+.08,n+.08,.22],s);for(let d of[-1,1]){for(let m=-2;m<=2;m++){let p=m*2.15,h=d*n/2;if(d===1&&m===0){i.box([p,h,1.29],[1.56,.19,2.38],s),i.box([p,h+.075,1.25],[1.34,.12,2.22],N(l,.69),R.wood),i.box([p,h+.162,.066],[1.63,.406,.229],a);continue}i.box([p,h,1.904],[1.17,.169,1.846],s),i.box([p,h+d*.087,1.898],[.961,.033,1.626],f),i.box([p,h+d*.106,1.898],[.044,.051,1.663],c),i.box([p,h+d*.105,2.149],[1.065,.044,.061],c),i.box([p,h+d*.105,1.022],[1.363,.171,.102],s)}for(let m of[-1,0,1]){let p=d*t/2;i.box([p,m*2.395,1.9],[.16,1.16,1.82],s),i.box([p+d*.08,m*2.395,1.9],[.029,.934,1.592],f),i.box([p+d*.107,m*2.395,1.9],[.035,.059,1.62],c)}}return ro(i,[0,0,3.693],t+.69,n+.69,1.757,u),i.box([1.98,.94,5.235],[.664,.68,1.923],a),i.box([1.98,.94,6.143],[.808,.82,.16],c),{...Qr,centre:o,angle:r,floor:tt(e,o),walls:[qe(o,r,t+.28,n+.28)],data:i.data}}var zt=[687.88291,-17.25411],Dt=Math.atan2(10,21),mi=Math.cos(Dt),pi=Math.sin(Dt),hi=ct(zt,Dt);function Qs(e,t){let n=e-zt[0],o=t-zt[1];return[n*mi+o*pi,o*mi-n*pi]}var le={start:-15.64,end:S["T26.01"]-15.64,top:S["T07.07"],edge:S["T26.02"]/2,clear:S["T26.04"]/2,opening:S["T26.05"]/2,rise:S["T26.06"],thickness:S["T26.10"],grade:S["T26.09"]/100},br={u:le.edge+S["T26.03"]+S["T25.01"]/2,v:13.77,width:S["T25.01"],depth:S["T25.02"],base:le.top-5.8},ec=le.top-le.thickness-S["T26.08"];function tc(e){return ec-(e+le.edge)*le.grade}function rc(e){let t=(e+le.edge)/(le.edge*2);return tc(e)+S["T26.08"]+t*(S["T26.07"]-S["T26.08"])}function no(e,t){return Math.abs(t)>le.opening?-1/0:rc(e)-le.rise*(1-Math.sqrt(Math.max(0,1-(t/le.opening)**2)))}var $t="deck/volga-stone";function bi(e,t,n,o,r,i){if(Math.abs(e-zt[0])>29||Math.abs(t-zt[1])>42)return"ground";let[a,s]=Qs(e,t),c=Math.abs(a),u=Math.min(s-le.start,le.end-s);if(c>=le.edge+o||u<=-o)return"ground";let f=c+o<=le.clear;if(u<0)return f?"ground":"wall";if(f&&(i!=="ground"||u<=.56&&Math.abs(n-le.top)<.16))return"deck";if(i==="deck")return"wall";let l=Math.abs(s)+o,d=no(Math.max(-le.edge,a-o),l);return n+r+o*le.grade+.04<=d?"ground":"wall"}var gr=[436.2,.5],xr=Math.atan2(gr[1]-Ft[1],gr[0]-Ft[0])-Math.PI/2,gi=Math.cos(xr),yi=Math.sin(xr),yr=ct(Ft,xr)(0,S["T28.03"]),ke=ct(yr,xr),lt=xr;function oo(e,t){let n=e-yr[0],o=t-yr[1];return[n*gi+o*yi,o*gi-n*yi]}var rn=S["T28.01"],vr=S["T28.02"]*.5,Kt=oo(...gr)[1],nc=74,nn=ke(0,nc),xi=S["T28.05"],io=S["T28.06"];function en(e){let t=xi*.5+.08;return Array.from({length:14},(n,o)=>{let r=o/13*Math.PI/2;return ke(e*(t+(vr-t)*Math.sin(r)),12.5*(1-Math.cos(r)))})}function tn(e){return Array.from({length:17},(t,n)=>{let o=n/16*Math.PI*.5;return ke(e*vr*Math.cos(o),rn-19*(1-Math.sin(o)))})}var oc=[...en(1),...tn(1),...tn(-1).toReversed().slice(1),...en(-1).toReversed()];var ic=[yr,ke(0,-4),ke(15,-7),[549.7,-91.6]],ac=[-1,1].map(e=>[ke(e*32,-58),ke(e*31,-12),ke(e*32.1,18),ke(e*32.1,134),ke(e*32.1,238),ke(e*31,267)]);function sc(){let e=[];for(let t of[-1,1])for(let n of[0,1]){let o=1+n+ +(t>0)*2;for(let r=0;r<23;r++){let i=r%2===0,s=Math.floor(r/2)/(i?11:10),c=n?Kt+8.5:i?18:10,u=n?rn-(i?18:12):Kt-8.5,f=o*23+r,l=c+s*(u-c)+Math.cos(f*11.147)*1.75,d=(i?18.9:9.84)+Math.sin(f*7.1)*1.27,m=9.45+1.15*Math.sin(f*4.29);e.push({root:ke(d*t,l),width:m,height:13.6+1.85*Math.cos(f*5.52),angle:f*2.39%(2*Math.PI),group:o})}}return e}var ao=sc(),cc=S["T09.03"],lc=S["T09.02"],vi=[[812,-315],[815,-333],[820,-349],[823,-365],[816,-378]],on=vi.map((e,t)=>({root:t===0?[811.87,-313.17]:t===4?[821.1,-361.7]:[814.31+1.42*(t-1),-334.54-lc*(t-1)+.234*Math.sin(t*7)],width:cc*(1+.04*Math.sin(t*8)),height:S["T09.01"]*(1-.073*Math.sin(t*9)**2),angle:t*1.21,group:0}));function wi(e,t){if(!(e<810||e>825||t<-380||t>-310))return on[vi.findIndex(([n,o])=>Math.abs(e-n)<.02&&Math.abs(t-o)<.02)]}function Ti(e,t){if(e<295||e>569||t<-141||t>176)return!1;let[n,o]=oo(e,t);return Math.abs(n)<35&&o>=-8&&o<=rn+8}var Ge={from:1911,to:1912},rt=e=>Ge.from<=e&&e<Ge.to;var uc={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},Mi={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},wr={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},fc={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},Ei={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},dc={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},vt={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},mc={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function ye(e,t,n,o,r=0){return{id:e,cover:t,...Ge,...n,priority:mc[t],points:o,width:r}}var Tr=ye("sobornaya","square",uc,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),so=[Tr,ye("west-yard","court",Mi,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),ye("school-yard","court",Mi,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),ye("volga","bank",Ei,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),ye("kotorosl","bank",Ei,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),ye("orchard","turf",wr,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),ye("north-verge","turf",wr,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),ye("west-verge","turf",wr,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),ye("carriage-verge","worn",fc,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),ye("belfry-verge","turf",wr,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),ye("lime-verge","turf",wr,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),ye("through","foot",vt,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),ye("cathedral","foot",vt,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],S["T18.02"]),ye("carriage","cart",dc,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],S["T18.03"]),ye("crossing","sand",vt,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),ye("close","foot",vt,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),ye("school","sand",vt,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),ye("south","foot",vt,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),ye("bypass","foot",vt,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),ye("riverside","foot",vt,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],Ai=S["T17.01"]*S["T17.02"],ki=Math.atan2(-18.8,35.5),pc={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},Ri={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},co=.16*.73,Si=S["T14.07"]/2+co,lo=[{id:"chain-road",...Ge,...pc,a:[676.5-Ai*Math.cos(ki),-281.66-Ai*Math.sin(ki)],b:[676.5,-281.66],spans:S["T17.01"],linked:!0},{id:"portico-south",...Ge,...Ri,a:[732.98,-322.05],b:Ae(-Si,16.65),spans:6,linked:!1},{id:"portico-north",...Ge,...Ri,a:Ae(Si,16.65),b:[749.48,-295.8],spans:5,linked:!1}],uo={id:"pendant",...Ge,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},an={id:"west-door",...Ge,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},Pi=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],x0=[...new Set([...so,...lo,uo,an].flatMap(e=>e.sources))];var Er=[620,-370,176,160],[Mr,It,Li,fo]=Er,ve=2.5,hc=Math.SQRT1_2/ve,Pe=Li*ve,Ie=fo*ve,wt=Pe*Ie,mo=e=>Math.min(1,Math.max(0,e)),Zt=e=>{let t=mo(e);return t*t*(3-2*t)},sn=e=>Math.round(255*mo(e));function Ar(e,t){let n=Math.floor((e-Mr)*ve),o=Math.floor((t-It)*ve);return n<0||o<0||n>=Pe||o>=Ie?-1:n+o*Pe}function Be(e,t,n,o=!1){let r=1/0,i=!1,a=e[o?e.length-1:0],s=a[0],c=a[1];for(let u=o?0:1;u<e.length;u++){let f=e[u][0],l=e[u][1],d=f-s,m=l-c,p=mo(((t-s)*d+(n-c)*m)/(d*d+m*m||1)),h=t-s-d*p,y=n-c-m*p;r=Math.min(r,h*h+y*y),o&&c>n!=l>n&&t<s+(n-c)*d/m&&(i=!i),s=f,c=l}return Math.sqrt(r)*(o&&!i?-1:1)}function cn(e,t,n){let o=Li,r=0,i=fo,a=0;for(let[l,d]of e)o=Math.min(o,l-Mr-t),r=Math.max(r,l-Mr+t),i=Math.min(i,d-It-t),a=Math.max(a,d-It+t);let s=Math.max(0,Math.floor(o*ve)),c=Math.min(Pe,Math.ceil(r*ve)),u=Math.max(0,Math.floor(i*ve)),f=Math.min(Ie,Math.ceil(a*ve));for(let l=u;l<f;l++)for(let d=s;d<c;d++)n(d+l*Pe,Mr+(d+.5)/ve,It+(l+.5)/ve)}function bc(e){let t=new Float32Array(wt).fill(10),n=[];for(let o of e){if(o.length<3)continue;let r=fo,i=0;for(let[,a]of o)r=Math.min(r,a-It),i=Math.max(i,a-It);for(let a=Math.max(0,Math.floor(r*ve));a<Math.min(Ie,Math.ceil(i*ve));a++){n.length=0;let s=It+(a+.5)/ve,[c,u]=o[o.length-1];for(let[f,l]of o)u>s!=l>s&&n.push((c+(f-c)*(s-u)/(l-u)-Mr)*ve),c=f,u=l;n.sort((f,l)=>f-l);for(let f=1;f<n.length;f+=2){let l=Math.max(0,Math.floor(n[f-1])),d=Math.min(Pe,Math.ceil(n[f]));d>l&&t.fill(0,a*Pe+l,a*Pe+d)}}}for(let o of[1,-1]){let r=o*Pe;for(let i=1;i<Ie;i++){let a=o===1?i*Pe:wt-1-i*Pe;for(let s=0;s<Pe;s++){let c=a+s*o,u=Math.min(t[c],t[c-r]+1/ve);s>0&&(u=Math.min(u,t[c-o]+1/ve,t[c-r-o]+Math.SQRT2/ve)),s+1<Pe&&(u=Math.min(u,t[c-r+o]+Math.SQRT2/ve)),t[c]=u}}}return t}var Tt=1,gc=2;function Fi(e,t){let n=new Uint8Array(wt*4),o=new Uint8Array(wt),r=new Uint8Array(wt),i=new Float32Array(wt),a=bc(e.walls);cn(Tr.points,0,(l,d,m)=>{let p=Be(Tr.points,d,m,!0);if(p<=0||(e.level(d,m)??0)<.35)return;let h=4*l;i[l]=.46*Math.sin(d*1.03-m*.69)+.32*Math.sin(m*1.7+d*.72)+.22*Math.cos(d*3.1+m*2.7),n[h+1]=sn(.28+.047*i[l]),n[h+2]=255,n[h+3]=Math.round(128*Zt(p/8))});function s(l,d,m){n[l]=Math.round(n[l]+(d-n[l])*m)}function c(l){let{points:d,cover:m}=l;cn(d,0,(p,h,y)=>{let g=p*4;if(!n[g+3])return;let b=Be(d,h,y,!0),x=Zt((b+1.23*i[p])/(m==="bank"?6:3));m==="court"?s(g+1,110,x):s(g,sn((m==="bank"?.94:m==="worn"?.58:.8)+.15*i[p]),x)})}function u({points:l,width:d},m){let p=d*.5;cn(l,p+1.7,(h,y,g)=>{let b=h*4;if(!n[b+3])return;let x=Be(l,y,g),w=p-x,T=Zt(.49+w*.71+.345*i[h]);if(m==="verge"){s(b,204,T);return}w>=-hc&&(r[h]=Tt),s(b,0,Math.max(T,Zt(.68+w*1.6)));let A=(m==="sand"?228:m==="foot"?189:158)+i[h]*13;s(b+1,A,T),m==="cart"&&(n[b+2]=sn(x/2.5))})}for(let l of[...so].sort((d,m)=>d.priority-m.priority)){if(l===Tr)continue;let{cover:d}=l;d==="cart"||d==="foot"||d==="sand"?u(l,d):c(l)}for(let l of e.verge)u(l,"verge");for(let l of e.ways)u(l,"sand");function f([l,d,m],p){let h=p?3.5+m:1.05+m;cn([[l,d]],h,(y,g,b)=>{let x=Math.hypot(l-g,d-b)-m,w=y*4;if(!(x>h||!n[w+3])){if(p){let T=Zt(1-x/3.5);o[y]=Math.max(o[y],sn(T)),n[w]=Math.round(n[w]*(1-T*.68)),n[w+1]=Math.round(n[w+1]*(1-T*.67)),x<.62&&(r[y]|=gc)}else x<.28&&(r[y]|=Tt);a[y]=Math.min(a[y],Math.max(0,x)*(p?.83:1.86))}})}for(let l=0;l<wt;l++)a[l]<.51&&(r[l]=Tt);for(let l of e.stems)f(l,!0);for(let l of t)f(l,!1);for(let l=0;l<wt;l++){let d=l*4;if(!n[d+3]){r[l]=Tt;continue}let m=a[l];m<2.1&&(n[d]=Math.round(n[d]*Zt(m/.93)),n[d+3]===128&&(n[d+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:n,shelter:o,blocked:r}}var ln={"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var zi={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var Di=e=>e.map(([t,n])=>[t,n]),_t=e=>Di(ln[e]),kr=[816.07,-323.04],vc=[869.8,-402.6],Rr=[[kr,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],vc]],un=e=>Di(zi[e]),Ii=un("R04"),_i=un("R06"),wc=un("R03"),z0=un("R01");function Bi(e,t){return t<-300&&t>-432&&e>680&&Be(wc,e,t)<1.9||e>671&&e<907&&t<-24&&t>-442&&(Be(Ii,e,t)<S["T08.03"]/2+.53||e>795&&t<-301&&Rr.some(n=>Be(n,e,t)<(S["T09.03"]+S["T09.05"])/2))?!0:e>545&&e<813&&t<11&&t>-107&&Be(_i,e,t)<(e<721?4.7:1.75)}var Tc=ln["Z04-20"].map(([e,t])=>[e,t]),Mc=(e,t)=>e>448&&e<810&&t<-470&&t>-947&&Be(Tc,e,t,!0)>-18;function po(e,t,n){return n<=.18||Bi(e,t)||Ti(e,t)||!!wi(e,t)||Mc(e,t)||e>684&&e<1060&&t<-497&&t>-960||e>706&&e-t*.38>794&&e<1010&&t>-510&&n<1.6}var Ec=S["T03.05"],Ac=S["T03.04"]*.01,Ui=`
float tongue(vec2 p) {
  return smoothstep(676.,753.,p.x)*(1.-smoothstep(1022.,1063.,p.x))
    *smoothstep(422.,510.,-p.y)*(1.-smoothstep(928.,978.,-p.y));
}
float lowMeadow(vec2 p){
  return smoothstep(435.,485.,p.x)*(1.-smoothstep(714.,810.,p.x))
    *smoothstep(454.,520.,-p.y)*(1.-smoothstep(863.,968.,-p.y));
}
vec3 exposedBank(vec3 soil,vec2 p,float h,float slope,vec3 band){
  float spit=tongue(p);
  float lower=lowMeadow(p);
  float border=smoothstep(328.,468.,p.x)*(1.-smoothstep(998.,1120.,p.x))
    *smoothstep(-965.,-827.,p.y)*(1.-smoothstep(24.,85.,p.y));
  float width=mix(max(.04,slope)*${S["T36.01"].toFixed(2)},${(Ec*Ac).toFixed(4)},spit);
  float water=1.-smoothstep(.75*width,1.25*width,h);
  float grains=1.+band.x*.13+band.y*.09+band.z*.075;
  vec3 sand=vec3(.823,.741,.561)*grains;
  vec3 damp=vec3(.449,.383,.271)*(1.+band.z*.055+band.x*.09);
  float edge=smoothstep(1.7,2.4,h);
  vec3 bottom=mix(sand,damp,water);
  float grass=smoothstep(.22,.91,h+band.x*.32+band.y*.22);
  vec3 flood=mix(sand,vec3(.542,.608,.353)*grains,grass);
  soil=mix(soil,flood,lower*smoothstep(.13,.74,h));
  float seam=max(spit,max(lower,border)*.79*(1.-smoothstep(width,width*2.7,h)));
  return mix(soil,bottom,seam*(1.-edge));
}
`;var we=.32,Oi=1.7,kc=1.86,Vi=.0625,Jt=8,Bt=.045,Ci=Array.from({length:12},(e,t)=>{let n=we/Math.cos(Math.PI/12);return[n*Math.cos(t*Math.PI/6),n*Math.sin(t*Math.PI/6)]}),Rc=.0075;function me(e,t,n){let o=(t-e.x)/e.pitch,r=(n-e.z)/e.pitch,i=Math.floor(o),a=Math.floor(r);if(!Number.isFinite(o)||!Number.isFinite(r)||i<0||a<0||i+1>=e.width||a+1>=e.depth)return null;let s=o-i,c=r-a,u=a*e.width+i,f=e.samples;if(e.district){let d=1-c,m=f[u+e.width]*(1-Math.max(s,d))+f[u+1]*Math.min(s,d)+Math.abs(s-d)*f[u+(s>d?e.width+1:0)];return Number.isFinite(m)?m:null}let l=(1-Math.max(s,c))*f[u]+Math.min(s,c)*f[u+e.width+1]+Math.abs(s-c)*f[u+(s>c?1:e.width)];return Number.isFinite(l)?l:null}function Sc(e,t,n){let o=!1,r=Number.POSITIVE_INFINITY,i=0,a=0,s=e.at(-1);for(let c of e){let u=c[0]-s[0],f=c[1]-s[1];s[1]>n!=c[1]>n&&t<s[0]+u*(n-s[1])/f&&(o=!o);let l=Math.max(0,Math.min(1,((t-s[0])*u+(n-s[1])*f)/(u*u+f*f))),d=t-(s[0]+l*u),m=n-(s[1]+l*f),p=d*d+m*m;p<r&&(r=p,i=d,a=m),s=c}return{inside:o,distance:Math.sqrt(r),dx:i,dz:a,needed:we}}function ho(e,t,n){if("points"in e)return Sc(e.points,t,n);let[o,r,i]=e.circle,a=t-o,s=n-r,c=Math.hypot(a,s);return{inside:c<i,distance:c,dx:a,dz:s,needed:we+i}}function Pc(e){if("circle"in e){let[o,r,i]=e.circle;return[o-i,r-i,o+i,r+i]}let t=e.points.map(o=>o[0]),n=e.points.map(o=>o[1]);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}function Ni(e,t){return`${e},${t}`}function fn(e,t,n){return Math.max(t,Math.min(e,n))}var Mt=class{grid;area;#e=new Map;constructor(t,n,o){this.grid=t,this.area=n;for(let r of o){let[i,a,s,c]=Pc(r);for(let u=Math.floor((i-we)/Jt);u<=Math.floor((s+we)/Jt);u++)for(let f=Math.floor((a-we)/Jt);f<=Math.floor((c+we)/Jt);f++){let l=Ni(u,f),d=this.#e.get(l)??[];d.push(r),this.#e.set(l,d)}}}#t(t,n){return this.#e.get(Ni(Math.floor(t/Jt),Math.floor(n/Jt)))??[]}distanceToEdge(t,n){let[o,r,i,a]=this.area;return Math.min(t-o,n-r,i-t,a-n)-we}support(t,n,o="highest"){if(this.distanceToEdge(t,n)<-1e-8)return"edge";let r=me(this.grid,t,n);if(r===null)return"unknown";if(this.grid.district){let i=bi(t,-n,r,we,kc,o);if(i==="wall")return"wall";if(i==="deck")return{x:t,z:n,level:le.top,deck:!0}}if(r<=Bt)return"water";for(let[i,a]of Ci){let s=me(this.grid,t+i,n+a);if(s===null)return"unknown";if(s<=Bt)return"water";if(Math.abs(s-r)>.347)return"slope"}return{x:t,z:n,level:r}}#r(t,n,o="highest"){let r=this.support(t,n,o);if(typeof r=="string")return r;for(let i of this.#t(t,n)){let a=ho(i,t,n);if(a.inside||a.distance<a.needed-1e-7)return"wall"}return r}safe(t,n,o="highest"){let r=this.#r(t,n,o);return typeof r=="string"?null:r}#n(){let{samples:t,width:n,pitch:o}=this.grid,r=0,i=0,a=-1/0;for(let s=0;s<t.length;s++){let c=t[s];if(!Number.isFinite(c))return null;a=Math.max(a,c),s%n>0&&(r=Math.max(r,Math.abs(c-t[s-1]))),s>=n&&(i=Math.max(i,Math.abs(c-t[s-n])))}return a>Bt?Math.hypot(r,i)/o:null}#o(t,n,o,r){for(let s of this.#t(t,n)){let c=ho(s,t,n);if((c.inside&&"points"in s?-c.distance:c.distance)+o<c.needed-1e-7)return!0}let i=o*r,a=me(this.grid,t,n);if(a===null)return!1;if(a+i<=Bt)return!0;for(let[s,c]of Ci){let u=me(this.grid,t+s,n+c);if(u!==null&&(u+i<=Bt||Math.abs(u-a)>.347+2*i))return!0}return!1}landing(t,n,o="highest"){if(!Number.isFinite(t)||!Number.isFinite(n))return{kind:"blocked"};let r=this.#r(t,n,o);if(typeof r!="string")return{kind:"kept",foot:r};let i=this.#n(),[a,s,c,u]=this.area;if(i===null||c-a<2*we||u-s<2*we)return{kind:"blocked"};let f=null,l=1/0,d=(p,h)=>{let y=(p-t)**2+(h-n)**2;if(y>l+1e-10)return!1;let g=this.safe(p,h,o);return g?((!f||y<l-1e-10||Math.abs(y-l)<=1e-10&&(p<f.x||p===f.x&&h<f.z))&&(f=g,l=y),!0):!1},m=(p,h,y,g)=>{let b=fn(t,p,y),x=fn(n,h,g);if((b-t)**2+(x-n)**2>l+1e-10||d(b,x))return;let w=(p+y)*.5,T=(h+g)*.5,A=Math.hypot(y-p,g-h);if(!this.#o(w,T,A*.5,i)){if(d(w,T),A<=Rc){d(p,h),d(y,h),d(p,g),d(y,g),d(w,x),d(b,T);return}y-p>=g-h?(t<=w&&m(p,h,w,g),m(w,h,y,g),t>w&&m(p,h,w,g)):(n<=T&&m(p,h,y,T),m(p,T,y,g),n>T&&m(p,h,y,T))}};return m(a+we,s+we,c-we,u-we),f?{kind:"moved",foot:f,reason:r}:{kind:"blocked"}}#i(t,n,o){let[r,i,a,s]=this.area,c=fn(t.x+n,r+we,a-we),u=fn(t.z+o,i+we,s-we),f=c!==t.x+n||u!==t.z+o?"edge":null,l;for(let m=0;m<4;m++){let p=!1;for(let h of this.#t(c,u)){let y=ho(h,c,u);if(y.distance>=y.needed&&!y.inside)continue;if(l=h.id,f="wall",y.inside||y.distance<1e-9)return{...t,limit:f,object:l};let g=(y.needed-y.distance+1e-6)/y.distance;c+=y.dx*g,u+=y.dz*g,p=!0;break}if(!p)break}let d=this.#r(c,u,t.deck?"deck":"ground");return typeof d=="string"?{...t,limit:f??d,object:l}:Math.abs(d.level-t.level)>Vi*1.04||Math.hypot(c-t.x,u-t.z)>Math.hypot(n,o)+1e-4?{...t,limit:"slope"}:{...d,limit:f,object:l}}move(t,n,o){let r=Math.hypot(n,o);if(!Number.isFinite(r)||r>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(r/Vi)),a={...t,limit:null};for(let s=0;s<i;s++)a=this.#i(a,n/i,o/i);return a}};var Sr={west:-490,south:-1400,pitch:3.5,width:637,height:681},Fe={west:196,south:-966,east:1043,north:245},j0=S["T02.01"],Pr=Sr.width*Sr.height;function qi(e){if(e.byteLength!==Pr*2)throw new Error("Изменилась сетка рельефа Стрелки.");let t=new DataView(e),n=new Float32Array(Pr),o=0;for(let r=0;r<n.length;r++)o=(r%Sr.width?o:0)+t.getInt16(r*2,!0)<<16>>16,n[r]=o*.001;return n}var X0=[{id:"K1",origin:[846,-543],azimuth:75,width:S["T03.01"],rise:S["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:S["T03.02"],rise:S["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:S["T03.03"],rise:S["T03.08"]}],Y0=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:S["T07.01"],apron:S["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:S["T07.02"],apron:S["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:S["T07.03"],apron:S["T07.06"]}];var bo=[Fe.west,-Fe.north,Fe.east,-Fe.south],{west:Lr,south:Lc,width:nt,height:Ut,pitch:$e}=Sr,Fr=Lc+(Ut-1)*$e;function Fc(e){if(e.length!==nt*Ut)throw new Error("Неполное покрытие Стрелки.");let t=new Float32Array(e.length);for(let n=0;n<Ut;n++)t.set(e.subarray(n*nt,(n+1)*nt),(Ut-1-n)*nt);return{x:Lr,z:-Fr,width:nt,depth:Ut,pitch:$e,samples:t,district:!0}}function Gi(e,t,n,o){let r=[];for(let i=0;i<t;i++){let a=e+i*$e;(i===t-1||i%4===0||a>=n-21&&a<=o+21)&&r.push(i)}return r}function go(e,t,n,o){let r=new Map;return e.filter(i=>{if(i.actor!==void 0||!i.offset&&o)return!0;let a=r.get(i.offset);if(!a){a={count:0,min:0,max:0},r.set(i.offset,a);for(let s=i.offset;s<i.offset+i.count;s++){let c=s*8,u=t[c],f=t[c+2];if(u>=92&&u<=1736&&f>=-467&&f<=1274){let d=me(n,u,f);if(d!==null){if(po(u,-f,d))continue;let m=o&&me(o,u,f),p=t[c+1]-(m??d),h=d+Math.min(.48,Math.max(-.25,p))-t[c+1];t[c+1]+=h,a.min=Math.min(a.min,h),a.max=Math.max(a.max,h)}}let l=8*(i.offset+a.count++);l!==c&&t.copyWithin(l,c,c+8)}}return i.count=a.count,i.box[1]+=a.min,i.box[4]+=a.max,a.count>0})}function Wi(e,t,n){let o=Fc(n),r=e.heights;e.heights=o,e.bounds=[...bo],e.lightRect=[Fe.west-44,-Fe.north-44,Fe.east-Fe.west+88,Fe.north-Fe.south+88],e.draws=e.draws.filter(f=>f.pass!=="land");let i=Gi(Lr,nt,Fe.west,Fe.east),a=Gi(-Fr,Ut,-Fe.north,-Fe.south),s=i.length,c=o.samples;return e.draws=go(e.draws,t,o,r),e.barriers=e.barriers.filter(f=>{if(!("circle"in f))return!0;let[l,d]=f.circle;return!po(l,-d,me(o,l,d)??0)}),{vertices:s*a.length,indices:(s-1)*(a.length-1)*6,write({xyz:f,paint:l,normals:d,indices:m},p,h){for(let b=0;b<a.length;b++)for(let x=0;x<s;x++){let w=i[x],T=a[b],A=w+T*nt,k=p+x+b*s;f[3*k]=Lr+w*$e,f[3*k+1]=c[A],f[3*k+2]=-Fr+T*$e;let E=c[A-+(w>0)]-c[A+ +(w<nt-1)],D=c[A-(T?nt:0)]-c[A+(T<Ut-1?nt:0)],P=127/Math.hypot(E,2*$e,D);d[4*k]=Math.round(E*P),d[4*k+1]=Math.round(2*$e*P),d[4*k+2]=Math.round(D*P),l.fill(255,4*k,4*k+4)}let y=[],g=h;for(let b=0;b<a.length-1;b+=16)for(let x=0;x<s-1;x+=16){let w=Math.min(x+16,s-1),T=Math.min(b+16,a.length-1),A=1/0,k=-1/0,E=g;for(let D=b;D<T;D++)for(let P=x;P<w;P++){let M=p+P+D*s,I=f[3*M+1],_=f[3*(M+s)+1],V=f[3*(M+1)+1],G=f[3*(M+s+1)+1],z=Math.max(I,V,_,G);z<-.032||(k=Math.max(k,z),A=Math.min(A,I,V,_,G),m[g++]=M,m[g++]=M+s,m[g++]=M+1,m[g++]=M+1,m[g++]=M+s,m[g++]=M+s+1)}g!==E&&y.push({pass:"land",start:E,length:g-E,count:1,offset:0,box:[Lr+i[x]*$e,A,-Fr+a[b]*$e,Lr+i[w]*$e,k,-Fr+a[T]*$e]})}return y}}}var Te=Math.PI/180,Qt=.115,er=1500,tr=Math.tan(60*Te/2);function Hi(e,t){let{x:n,y:o,z:r,yaw:i,pitch:a}=e,s=Math.cos(i),c=Math.sin(i),u=Math.cos(a),f=Math.sin(a),l=[c*u,f,-s*u],d=[s,0,c],m=[-c*f,u,s*f],p=new Float32Array(16);for(let h=0;h<3;h++)p[h*4]=d[h]/(tr*t),p[h*4+1]=m[h]/tr,p[h*4+2]=l[h]*(er+Qt)/(er-Qt),p[h*4+3]=l[h],d[h]*=tr*t,m[h]*=tr;return p[14]=-2*Qt*er/(er-Qt),{eye:[n,o,r],right:d,up:m,forward:l,clip:p}}function Ct(e,t){let n=t.clip,o=t.eye;for(let r=0;r<3;r++)for(let i=-1;i<=1;i+=2){let a=n[3]+i*n[r],s=n[7]+i*n[4+r],c=n[11]+i*n[8+r];if((e[a>0?3:0]-o[0])*a+(e[s>0?4:1]-o[1])*s+(e[c>0?5:2]-o[2])*c+i*n[12+r]<-.05)return!1}return!0}function Vt(e,t){let n=Math.max(e[0]-t[0],0,t[0]-e[3]),o=Math.max(e[2]-t[2],0,t[2]-e[5]);return n*n+o*o}function zc(e,t,[n,o,r,i,a,s]){let c=r-n,u=i-o,f=c*c+u*u,l=(t[2]-o)*c-(t[0]-n)*u;if(l*l<.4**2*f)return!1;for(let d=0;d<4;d++){let m=e[d&1?3:0],p=e[d&2?5:2],h=(p-o)*c-(m-n)*u;if(l*h>=0)return!1;let y=l/(l-h),g=(t[0]+y*(m-t[0])-n)*c+(t[2]+y*(p-t[2])-o)*u;if(g<=0||g>=f||t[1]+y*(e[1]-t[1])<=a||t[1]+y*(e[4]-t[1])>=s)return!1}return!0}var Nt={width:768,height:432};function ji(e,t,n=[]){let o={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let r of e){let[i,a,s,c,u,f]=r.box;r.pass==="masonry"&&a<0&&u>0&&Ct([i,-u,s,c,0,f],t)&&o.mirror.push(r),!(r.pass==="meadow"&&Vt(r.box,t.eye)>54**2)&&(r.pass==="sky"||Ct(r.box,t)&&!n.some(l=>zc(r.box,t.eye,l)))&&o[r.pass].push(r)}o.water.length||(o.mirror.length=0);for(let r of Object.values(o))r.sort((i,a)=>Vt(i.box,t.eye)-Vt(a.box,t.eye));return o}var mn={x:775,z:379,yaw:-52*Te,pitch:8.5*Te};function pn(e){let t=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...mn,yaw:mn.yaw+t*18*Te,pitch:mn.pitch-t*4*Te}}var hn=2.16,Dc=5,yo=.24,Ir=.0021,zr=83*Te;function dn(e,t,n,o,r){return Number(e.has(t)||o!==void 0&&e.has(o))-Number(e.has(n)||r!==void 0&&e.has(r))}function Yi(e){return{straight:dn(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:dn(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:dn(e,"KeyL","KeyJ"),tilt:dn(e,"KeyI","KeyK")}}function Xi(e){return Math.max(-zr,Math.min(zr,e))}var Dr=class{year;ground;#e;#t;#r;#n=null;#o;constructor(t,n=mn){this.ground=new Mt(t.heights,t.bounds,t.barriers);let o=this.ground.safe(n.x,n.z,n.deck===!1?"ground":"highest");if(!o||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=t.year,this.#e=o,this.#t=n.yaw,this.#r=Xi(n.pitch)}get pose(){let{x:t,z:n,level:o}=this.#e;return{x:t,z:n,y:o+Oi,yaw:this.#t,pitch:this.#r}}get onBridge(){return this.#e.deck===!0}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:t,z:n}=this.#e;return this.ground.distanceToEdge(t,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return;let o=this.#t+t;this.#t=Math.atan2(Math.sin(o),Math.cos(o)),this.#r=Xi(this.#r+n)}step(t,n,o="walk"){if(!Number.isFinite(n)||n<=0)return;let{side:r,straight:i,turn:a,tilt:s}=t,c=Math.min(n,yo);if((a||s)&&this.look(a*c*1.52,s*c*1.28),!r&&!i)return;let u=c*(o==="run"?Dc:hn)/Math.max(1,Math.hypot(r,i)),f=Math.sin(this.#t),l=Math.cos(this.#t),d=this.ground.move(this.#e,(f*i+l*r)*u,(-l*i+f*r)*u);this.#e=d,this.#n=d.limit,this.#o=d.object}};function $i(e,t){let o=new Mt(e.heights,e.bounds,e.barriers).landing(t.x,t.z,t.deck===!1?"ground":"highest");if(o.kind==="blocked")return o;let{x:r,z:i}=o.foot,a=new Dr(e,{x:r,z:i,yaw:t.yaw,pitch:t.pitch,deck:!!o.foot.deck});return{...o,world:a}}var Ki="yaroslavl-walk:strelka";function Zi(e,t){return`terrain/${e.calendar[t].terrain}`}function Ji(e,t){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,o=Yn(n.world,n.catalogue)&&!!t.sites,r=!!t.gardens&&n.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&n.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",i=!o&&!r&&Pt(n.year,t)&&rt(n.year),[a,s,c,u]=o?[628,205,944,382]:i?bo:t.zone.bounds,f=(l,d,m)=>typeof l=="number"&&Number.isFinite(l)&&l>=d&&l<=m;return Object.keys(n).length===13&&n.version===1&&(o||r||n.world===t.world&&n.catalogue===t.catalogue)&&n.zone===t.zone.name&&n.coordinates===1&&n.axes===t.zone.axes&&Pt(n.year,t)&&(!o||![1902,1919,2014].includes(n.year))&&(n.support===Zi(t,n.year)||i&&n.support===$t)&&f(n.x,a,c)&&f(n.z,s,u)&&f(n.level,-100,1e3)&&f(n.yaw,-Math.PI,Math.PI)&&f(n.pitch,-zr,zr)}function Ic(e,t){let{x:n,z:o,yaw:r,pitch:i}=e.pose,a=e.ground.safe(n,o,e.onBridge?"deck":"ground");if(!a)throw new Error("Позиция не подтверждена.");let s={version:1,world:t.world,catalogue:t.catalogue,zone:t.zone.name,coordinates:1,axes:t.zone.axes,year:e.year,x:n,z:o,support:a.deck?$t:Zi(t,e.year),level:a.level,yaw:r,pitch:i};if(!Ji(s,t))throw new Error("Недопустимая позиция.");return s}function gn(e,t){if(t.year!==e.year)return!1;let n=e.support===$t,o=t.ground.safe(e.x,e.z,n?"deck":"ground");return o!==null&&!!o.deck===n&&Math.abs(o.level-e.level)<1e-5}var bn=class{#e;#t;#r;#n=!1;constructor(t,n=()=>window.localStorage){this.#e=n,this.#t=t}read(){if(this.#n)return{kind:"unavailable"};let t;try{t=this.#e().getItem(Ki)}catch{return this.#n=!0,{kind:"unavailable"}}if(t===null)return{kind:"empty"};if(!t||t.length>2048)return{kind:"invalid"};try{let n=JSON.parse(t);return Ji(n,this.#t)?(this.#r=t,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(t){if(this.#n)return!1;let n=JSON.stringify(Ic(t,this.#t));if(n===this.#r)return!0;try{return this.#e().setItem(Ki,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};function _c(e,t,n){let o=Math.hypot(e,t),r=Math.min(o,n),i=Math.max(0,(r/n-.13)/(1-.13)),a=o>0?1/o:0;return{x:r*e*a,y:r*t*a,side:i*e*a,straight:-i*t*a}}var xo={x:0,y:0,side:0,straight:0},vo=class{#e;#t;#r=1;#n=xo;get ids(){return[this.#t,this.#e].flatMap(t=>t?[t.id]:[])}get steering(){return this.#n}get stick(){return this.#e}begin(t,n,o){if(this.ids.includes(t.id))return!1;if(t.x<n*.5){if(this.#e||o.radius<=0)return!1;let r=Math.hypot(t.x-o.x,t.y-o.y)<=o.radius*1.64;this.#e=r?{id:t.id,x:o.x,y:o.y}:t,this.#r=o.radius,this.move(t)}else{if(this.#t)return!1;this.#t=t}return!0}move(t){if(this.#e?.id===t.id&&(this.#n=_c(t.x-this.#e.x,t.y-this.#e.y,this.#r)),this.#t?.id!==t.id)return;let n=t.x-this.#t.x,o=t.y-this.#t.y;if(!(Math.hypot(n,o)<.45))return this.#t=t,{dx:n,dy:o}}end(t){this.#e?.id===t&&(this.#n=xo,this.#e=void 0),this.#t?.id===t&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#n=xo}};function Qi(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function ea(e,t,n){let o=new vo,r=t.querySelector(".thumb");if(!r)throw new Error("Не найден джойстик.");let i=()=>{let{x:f,y:l}=o.steering;r.style.transform=`translate(${f}px, ${l}px)`,t.toggleAttribute("data-held",!!o.stick),o.stick||t.style.removeProperty("transform")};function a(f){document.body.dataset.touch="true";let l=t.getBoundingClientRect(),d=l.x+l.width/2,m=l.y+l.height/2;if(o.begin(Qi(f),e.clientWidth,{x:d,y:m,radius:l.width*.31})){if(o.stick?.id===f.pointerId){let p=o.stick;t.style.transform=`translate(${p.x-d}px,${p.y-m}px)`,i()}e.setPointerCapture(f.pointerId)}}function s(f){let l=o.move(Qi(f));if(l){let d=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));n(l.dx*d,-l.dy*d*.82)}else o.stick?.id===f.pointerId&&i()}function c(f){let l=o.stick?.id===f.pointerId;o.end(f.pointerId),l&&i()}function u(){let f=o.ids;o.clear(),i();for(let l of f)e.hasPointerCapture(l)&&e.releasePointerCapture(l)}return{begin:a,move:s,end:c,clear:u,axes:()=>o.steering}}var Bc=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function ta(e,t,n,o){let r=new Set,i=new Set,a=!1,s=()=>a||i.size>0;function c(){n.setAttribute("aria-pressed",String(s()))}n.addEventListener("click",()=>{o.active()&&(a=!a,c())});let u=null,f=!1,l=!1,d=null,m=ea(e,t,(b,x)=>{let w=o.active();w&&(w.look(b,x),f=!0,o.hint(""))}),p=()=>{r.clear(),i.clear(),c(),m.clear(),u&&e.hasPointerCapture(u.id)&&e.releasePointerCapture(u.id),u=null,d=null,f=!1,l=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",b=>{if(!(!o.active()||b.metaKey||b.ctrlKey||b.altKey)){if(b.code==="Escape"||b.code==="KeyP"){b.preventDefault(),o.pause();return}if(b.code==="KeyM"&&!b.repeat){b.preventDefault(),o.map();return}if(b.code==="ShiftLeft"||b.code==="ShiftRight"){if(b.repeat)return;i.add(b.code),c()}else Bc.has(b.code)&&(b.preventDefault(),b.repeat||r.add(b.code))}}),document.addEventListener("keyup",b=>{r.delete(b.code),i.delete(b.code)&&c()}),window.addEventListener("blur",o.pause),screen.orientation?.addEventListener("change",p),matchMedia("(orientation: portrait)").addEventListener("change",p),window.addEventListener("pagehide",o.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&o.pause()}),e.addEventListener("touchstart",b=>{b.cancelable&&o.active()&&b.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",b=>{if(!(!o.active()||b.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),b.pointerType==="touch"){m.begin(b),o.hint("");return}e.setPointerCapture(b.pointerId),u={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!1}}});let h=()=>{o.active()&&o.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",b=>{if(b.pointerType==="touch"){m.end(b);return}if(!u||u.id!==b.pointerId)return;let x=!u.moved;if(u=null,!o.active()||!x||b.pointerType!=="mouse")return;if(!e.requestPointerLock){h();return}let w={x:b.clientX,y:b.clientY};d=w;let T=()=>{d===w&&(d=null,h())};try{e.requestPointerLock()?.catch(T)}catch{T()}});function y(b){b.pointerType==="touch"?m.end(b):u?.id===b.pointerId&&(u=null)}e.addEventListener("pointercancel",y),e.addEventListener("lostpointercapture",y),document.addEventListener("pointerlockerror",()=>{d&&(d=null,h())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!o.active()||!d){document.exitPointerLock();return}l=!0,u=null,o.hint("")}else l&&(l=!1,o.pause())}),document.addEventListener("mousemove",b=>{let x=o.active();if(x&&document.pointerLockElement===e&&l){if(!b.movementX&&!b.movementY)return;if(d){let{x:w,y:T}=d;if(d=null,b.movementX===-w&&b.movementY===-T)return}x.look(b.movementX*Ir,-b.movementY*Ir),f=!0}}),e.addEventListener("pointermove",b=>{let x=o.active();if(b.pointerType==="touch"){x&&m.move(b);return}if(!x||!u||u.id!==b.pointerId||document.pointerLockElement===e)return;let w=b.clientX-u.x,T=b.clientY-u.y;!u.moved&&Math.hypot(w,T)<3||(x.look(w*Ir,-T*Ir),u={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!0},f=!0,o.hint(""))});function g(b,x){let w=Yi(r),{side:T,straight:A}=m.axes();w.side+=T,w.straight+=A;let k=(w.side||w.straight)&&s()?"run":"walk";b.step(w,x,k);let E=f||r.size>0||T!==0||A!==0;return f=!1,{moving:E,gait:k}}return{advance:g,clear:p}}var ra="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",Uc={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},_r=[.125,.16,.17],yn=[.718,.686,.621],na=[.71,.535,.248],wo=[.252,.145,.082];function Vc(e){let t=[.861,.831,.736],n=14.866-.59;e.box([0,13.016,n],[18.2,.548,.928],t);for(let o of[n-.456,n+.456])e.box([0,13.291,o],[18.26,.105,.061],yn);for(let[o,r]of[...ra].entries()){if(r===" ")continue;let i=(ra.length-1-2*o)*.302,a=s=>[i+(.5-Number(s[0])/5)*.352,13.329,n-.277+Number(s[1])*.083];for(let s of Uc[r].split("|")){let c=s.split(" ").map(a);for(let u=1;u<c.length;u++)e.tube(c[u-1],c[u],.033,.033,[.246,.188,.107],R.iron,5)}}}var We={back:9.9,depth:1.36,halfWidth:1.46};function To(e){let t=new ae,{back:n,depth:o,halfWidth:r}=We,i=S["T14.05"],a=S["T14.06"];for(let c=0;c<i;c++){let u=o-c*.242,f=(c+1)*a,l=2*(r-.042*c);t.box([0,n+u/2-.035,f-.117],[l,u,.19],N(yn,.84+.034*c)),t.box([0,n+u/2,f-.018],[l+.025,u,.036],yn)}for(let c of[-1,1]){let u=c*.547;if(t.box([u,n+.04,1.52],[1.08,.12,1.91],wo,R.wood),t.box([c*1.14,n+.1,1.51],[.14,.2,2.025],yn),!!e){for(let f of[1.01,1.91])t.box([u,n+.119,f],[.85,.052,.654],N(wo,1.58),R.wood),t.box([u,n+.146,f],[.74,.039,.546],N(wo,.75),R.wood);t.box([c*.102,n+.141,1.464],[.071,.048,.29],na,R.iron),t.tube([c*.102,n+.16,1.464],[c*.102,n+.26,1.464],.035,.059,na,R.iron)}}let s=n+S["T14.04"];for(let c of[-1,1]){let u=c*1.676;t.quad([0,n-.08,3.126],[u,n-.08,2.708],[u,s,2.708],[0,s,3.126],_r,R.iron),t.tube([u,n,2.718],[u,s,2.718],.073,.073,_r,R.iron),t.tube([u,s,2.718],[0,s,3.135],.056,.056,N(_r,1.52),R.iron),t.tube([c*1.369,n+.01,2.065],[c*1.369,s-.16,2.687],.04,.04,_r,R.iron)}return t.triangle([-1.66,s-.04,2.717],[0,s-.04,3.126],[1.66,s-.04,2.717],N(_r,1.31),R.iron),e&&Vc(t),t}var de=[.135,.151,.143],be=[.269,.246,.193],He=[.727,.687,.589],oa=[.804,.772,.673],Ot=[.232,.155,.106],{wood:rr,glass:xn}=R,$=R.iron,vn=1.029,wn=.815,nr={reach:.92,level:5.15,angle:1.139};function Mo(e){let t=new ae;if(!e)return t.turn(0,0,[[-.14,.161,He],[.9,.13,He],[vn,0,de]],6),t;t.turn(0,0,[[-.14,.175,He],[.085,.175,N(He,.6)],[.124,.16,He],[.16,.158,N(He,.86)],[.187,.142,oa],[.763,.137,He],[.773,.14,be,$],[.86,.14,de,$],[.87,.137,be,$],[.92,.137,oa],[.938,.149,de,$],[.971,.149,be,$],[1.016,.057,de,$],[vn,0,be,$]],8);for(let n of[-1,1])t.tube([n*.11,0,wn],[n*.175,0,wn],.029,.025,de,$,6);return t}function ia(){let e=new ae,t=(n,o)=>{let r=n*Math.PI/6,i=o*Math.PI/2+.785,a=.0096*Math.cos(i);return[(.064+a)*Math.cos(r),.0096*Math.sin(i),(.03+a)*Math.sin(r)]};for(let n=0;n<12;n++)for(let o=0;o<4;o++)e.quad(t(n,o),t(n,o+1),t(n+1,o+1),t(n+1,o),de,$);return e}function aa(){let e=new ae;return e.tube([-.51,0,0],[.51,0,0],.017,.017,de,$,5),e}function sa(){let e=new ae;e.turn(0,0,[[-.18,.18,de],[.14,.18,de],[.21,.12,be],[.65,.105,de],[.71,.077,be],[2.95,.048,de],[3.22,.164,de]]),e.turn(0,0,[[3.19,.25,de],[3.25,.25,be],[3.68,.301,[.695,.72,.69],xn],[3.692,.347,de],[3.742,.34,be],[3.938,.076,de],[4.032,0,be]],4);for(let t of[-1,1])for(let n of[-1,1])e.tube([.175*t,.175*n,3.239],[.217*t,.217*n,3.68],.022,.025,de,$,4);return e}function Eo(e){let t=new ae;t.turn(0,0,[[-.19,.166,Ot],[.13,.16,de,$],[.23,.116,be,$],[5.7,.079,Ot,rr],[5.82,.095,de,$],[5.85,0,be,$]],e?10:6);let n=nr.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[n,0,5.89],[n,0,5.49]],r=(a,s)=>{for(let c=1;c<a.length;c++)t.tube(a[c-1],a[c],s,s,de,$,6)};if(r(o,.029),e){r([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),r([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let a of[.48,.63,2.1,5.13,5.64])t.tube([0,0,a],[0,0,a+.073],.135-a*.007,.135-a*.007,de,$,10)}let i=[.71,.737,.69];return t.turn(n,0,[[4.91,0,de],[4.964,.088,be,$],[5.044,.182,i,xn],[5.171,.206,i,xn],[5.271,.157,i,xn],[5.288,.237,de,$],[5.326,.24,be,$],[5.379,.115,de,$],[5.485,.09,de,$],[5.516,0,be,$]],e?12:6),t}function Cc(e,t){let i=[.74,.695,.566],a=[.225,.231,.229],s=(c,u)=>{let f=c/8,l=Math.max(0,1-f*f*13);return[u,1.527*f,4.12+.032+.39*(1-f*f)+.19*l-.08*(-1.128-u)]};e.box([-1.128,0,4.12],[.103,3.292,.102],i,$);for(let c=-8;c<8;c++){let u=s(c,-1.128),f=s(c+1,-1.128);e.quad(u,s(c,0),s(c+1,0),f,a,$),e.tube(u,f,.043,.043,i,$,6),t&&c%3===0&&e.tube(u,s(c,0),.015,.015,be,$,4)}for(let c of[-1,1]){let u=c*1.29;if(e.box([-.55,u,4.12],[1.1,.106,.094],be,$),e.box([-1.034,u,.633],[.214,.214,.59],He),e.tube([-1.034,u,.9],[-1.034,u,4.12],.07,.054,i,$,8),e.tube([-1.034,u,3.54],[-1.034,.66*u,4.12],.028,.028,i,$,6),e.tube([-1.034,u,3.54],[-.63,u,4.12],.028,.028,be,$,6),!!t){for(let f of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,u,[[f-.058,.059,be],[f,.112,be,$],[f+.038,.106,i,$],[f+.075,.052,be,$]],8);for(let[f,l,d]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=p=>{let h=p*Math.PI/6,y=d*(1.385-.069*p);return[-1.128,c*(f+y*Math.sin(h)),l-y*Math.cos(h)]};for(let p=0;p<15;p++)e.tube(m(p),m(p+1),.019,.019,i,$,4)}e.tube([-1.128,0,4.12],[-1.128,c*.398,4.47],.025,.025,i,$,5),e.tube([-1.128,c*.42,4.14],[-1.128,c*1.1,4.332],.02,.02,i,$,5)}}if(t){for(let c=-10;c<=10;c++)e.tube([-1.128,c*.115,4.084],[-1.128,c*.115,3.971],.043,.01,i,$,4);e.turn(-1.128,0,[[4.68,.061,be],[4.776,.077,i,$],[4.887,0,i,$]],8)}}function Ao(e){let t=new ae;for(let n=0;n<5;n++){let o=S["T16.09"]-.245*n,r=3.37-.115*n,i=S["T16.08"]*(n+1)/5;t.box([-.5*o+.05,0,i-.13],[o,r,.2],N(He,.81+n*.04)),t.box([-.5*o,0,i-.017],[o,r+.04,.034],He)}t.box([-.194,0,1.786],[.298,2.2,2.82],N(Ot,.57),rr),t.box([-.275,0,3.251],[.316,2.378,.201],N(He,.77));for(let n of[-1,1]){let o=n*1.134;t.box([-.237,o,1.785],[.346,.224,2.81],N(He,.9));let r=n*.508;if(t.box([-.371,r,1.765],[.055,.979,2.705],N(Ot,1.31),rr),!e)continue;for(let[a,s]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,r,a],[.031,.779,s],N(Ot,.79),rr),t.box([-.421,r,a],[.031,.715,s-.061],N(Ot,1.6),rr),t.box([-.441,r,a],[.031,.602,s-.141],N(Ot,1.23),rr);let i=[.689,.512,.266];for(let a of[1.374,1.588])t.tube([-.403,n*.092,a],[-.518,n*.092,a],.038,.033,i,$);t.tube([-.518,n*.092,1.35],[-.518,n*.092,1.613],.026,.026,i,$)}return Cc(t,e),t}var Tn={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};function ut(e,t,n=[1,1,1],o=1,r=0){return{point:e,yaw:t,size:n,tint:o,pitch:r}}var ca=S["T17.03"]/vn;function Oc(e,t,n,o){let r=t[0]-e[0],i=t[1]-e[1],a=Math.hypot(r,i),s=S["T17.04"]+.012*Math.sin(o*2.4),c=f=>[e[0]+f*r,e[1]+f*i,e[2]+wn*ca+(t[2]-e[2])*f-4*s*f*(1-f)];function u(f,l){let d=[];for(let m=0;m<f;m++){let p=(m+.5)/f,h=(t[2]-e[2]+4*s*(2*p-1))/f,y=Math.atan2(h,a/f),g=Math.hypot(a/f,h),b=l?g/.102:g;d.push(ut(c(p),n,[b,1,1],l&&m%2?-1:1,y))}return d}return{centre:c(.5),links:u(Math.round(a/.102),!0),line:u(10,!1)}}function Br(e,[t,n]){let o=e(t,n);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[t,n,o]}function la(e,t=!1){let n=[],o=[],r=[],i=[];for(let{a:_,b:V,spans:G,linked:z}of lo){let H=Math.atan2(V[1]-_[1],V[0]-_[0]),W;for(let re=0;re<=G;re++){let K=_[0]+(V[0]-_[0])*re/G,B=_[1]+(V[1]-_[1])*re/G,J=Br(e,[K,B]),oe=z?1:.73;r.push(ut(J,H,[oe,oe,z?ca:oe],.91+.12*(re*7%11)/10)),z&&W&&i.push(Oc(W,J,H,re-1)),W=J,o.push([K,B,.17*oe]),z||n.push({host:"school",edge:[K,B,K,B,co]})}z&&n.push({host:"cathedral",edge:[..._,...V,.16]})}let a=ut(Br(e,uo.at),nr.angle),[s,c,u]=a.point;n.push({host:"tower",edge:[s,c,s,c,.16]}),o.push([s,c,.18]);let f={type:"pendant",x:s+nr.reach*Math.cos(a.yaw),y:c+nr.reach*Math.sin(a.yaw),z:u+nr.level},l=ut(Br(e,an.at),an.angle),d=Math.cos(l.yaw),m=Math.sin(l.yaw),p=(_,V)=>[l.point[0]-V*d-_*m,l.point[1]-V*m+_*d],h=S["T16.09"],y=[p(-1.72,0),p(-1.72,h),p(1.72,h),p(1.72,0)],g=h/2;n.push({host:"cathedral",edge:[...p(-1.72+g,g),...p(1.72-g,g),g]});let[b,x]=Tn.lamp;function w([_,V]){if(t)return o.push([_,V,.18]),n.push({host:"school",edge:[_,V,_,V,.15]}),ut(Br(e,[_,V]),.33,[1,1,S["T14.09"]/4.032])}let T=w([b,x]),A=w(fi),k=Br(e,Ae(0,We.back)),E=ut([hr.east,hr.north,k[2]],hr.angle),D=We.depth/2,P=We.halfWidth-D,M=We.back+D;n.push({host:"school",edge:[...Ae(-P,M),...Ae(P,M),D]});let I=[Ae(-We.halfWidth,We.back),Ae(We.halfWidth,We.back),Ae(We.halfWidth,M+D),Ae(-We.halfWidth,M+D)];return{posts:r,spans:i,pole:a,portal:l,steps:y,emitter:f,feet:o,barriers:n,lamp:T,opposite:A,door:E,treads:I}}function ko(e){if(e!=="#sobornaya-1911")return;let[,t,n,o,r,i]=Pi;return{name:t,year:Ge.from,view:{x:n,z:-o,yaw:r*Te,pitch:-i*Te}}}function qc(e,[t,n,o,r,i]){let a=Math.atan2(r-n,o-t),s=Math.cos(a)*i,c=Math.sin(a)*i;return{id:e,points:[[t-s-c,-n+c-s],[o+s-c,-r-c-s],[o+s+c,-r-c+s],[t-s+c,-n+c+s]]}}function ua(e,t,n){let o=t.calendar[e.year],r=t.sites?.["demidov-law"];if(!rt(e.year)||!r||!o.strelka?.includes("demidov-law")||o.landmark?.key!=="usp-19"||o.belfry?.key!=="bell-19")return;let i={school:r.id,cathedral:o.landmark.id,tower:o.belfry.id};if(!Object.values(i).every(f=>e.barriers.some(l=>l.id===f)))return;let a=(f,l)=>me(e.heights,f,-l),s=la(a,!0),c={level:a,stems:[],walls:[s.steps,s.treads],ways:[],verge:[]};for(let f of e.barriers)if("circle"in f){let[l,d,m]=f.circle;c.stems.push([l,-d,m])}else c.walls.push(f.points.map(([l,d])=>[l,-d]));for(let f of Tn.ways){let l={width:f.width,points:f.points.map(([d,m])=>[d,m])};(f.cover==="verge"?c.verge:c.ways).push(l)}let u=Fi(c,s.feet);return{fixtures:s,field:u,terrain:{level:a,stems:c.stems},surveyed:e.barriers,previous:n,barriers:s.barriers.map(({host:f,edge:l})=>qc(i[f],l))}}var Gc=new TextDecoder("utf-8",{fatal:!0});function Et(e){try{return JSON.parse(Gc.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function ft(e,t,n){let o={asset:n,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new ue("SIZE","integrity",o);let r=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new ue("CRYPTO","integrity",o)})):(void 0)(new Uint8Array(e));if(Array.from(r,a=>a.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new ue("HASH","integrity",o);return e}async function Ur(e,t){let n=new Uint8Array(t),o=e.getReader(),r=0;try{for(;;){let i=await o.read();if(i.done)break;if(r+i.value.byteLength>t)throw await o.cancel(),new ue("SIZE","integrity",{bytes:r+i.value.byteLength});n.set(i.value,r),r+=i.value.byteLength}}finally{o.releaseLock()}return r===t?n.buffer:n.slice(0,r).buffer}async function or(e,t){return Ur(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var Ro=[245,-474,710,684],fa=2,[rf,nf,Wc,Hc]=Ro,Vr=Wc*fa,Cr=Hc*fa+Ie,Nr=4*Vr*(Cr-Ie);var of=[[729,-252],[740,-249],[756,-256],Ae(50,19),Ae(50,4),[790,-269],[797.2,-270]],af=_t("Z06-R3"),jc=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],sf=[[Ae(36,-14),[794.8,-298.9],[802,-300.5]],[Ae(21,-14),[790,-313.4],[798,-320]],[Ae(0,-14),[780,-331.24],[790,-340]],[jc[2],[793,-396],[811.8,-409]]],Xc=[..._t("Z04-R2")];Xc[0]=[459.3,-291.1];var So={resurrection:S["T33.01"],"proboi-19":S["T33.02"],elijah:S["T33.03"],rubleny:S["T10.03"],spas:null,"tikhon-19":S["T23.03"]};function da(e,t,n){let o=Object.keys(So);F(Array.isArray(e)&&e.length===o.length,"силуэты храмов");let r=[],i=new Set;for(let[a,s]of o.entries()){let c=e[a];F(c&&typeof c=="object"&&"key"in c&&c.key===s&&"id"in c&&"angle"in c&&"centre"in c&&"length"in c&&"floor"in c,"ориентир");let{id:u,centre:f,angle:l,floor:d,length:m}=c;F(typeof u=="number"&&Number.isSafeInteger(u)&&u>0&&u<1e5&&!i.has(u)&&Array.isArray(f)&&f.length===2&&f.every(Number.isFinite)&&f[0]>180&&f[0]<850&&Math.abs(f[1])<400&&typeof l=="number"&&Number.isFinite(l)&&Math.abs(l)<7&&typeof d=="number"&&d>1&&d<36&&typeof m=="number"&&Number.isSafeInteger(m)&&m>40&&m<=6e5&&n+m<=t.byteLength,"привязка ориентира"),i.add(u),r.push({key:s,id:u,centre:[f[0],f[1]],angle:l,floor:d,data:t.slice(n,n+m)}),n+=m}return F(n===t.byteLength,"окончание данных храмов"),r}function Yc(e){let t=Pr*2;F(e.byteLength>t+Nr,"покрытия Стрелки");let n=new Uint8Array(e,t,Nr),o=t+Nr;F(e.byteLength>o+4,"длина описания Стрелки");let r=new DataView(e).getUint32(o,!0),i=o+4+r;F(r>0&&r<1024*1024&&i<e.byteLength,"описание Стрелки");let a=Et(e.slice(o+4,i));F(a&&typeof a=="object"&&"version"in a&&a.version===6&&"skyline"in a&&"linden"in a&&"members"in a&&"retired"in a&&"barriers"in a,"план Стрелки");let s=new Map;F(a.members&&typeof a.members=="object"&&!Array.isArray(a.members),"ключи Стрелки");let c=new Set,u=p=>{F(Array.isArray(p)&&p.length===3&&p.every(Number.isSafeInteger),"интервал Стрелки");let[h,y,g]=p;return F(h>0&&h<1e5&&!c.has(h)&&y>=0&&g>y&&g<=16777216&&y%3===0&&g%3===0,"привязка Стрелки"),c.add(h),[h,y,g]};for(let[p,h]of Object.entries(a.members))F(/^[a-z][a-z0-9-]{0,85}$/.test(p),"ключ Стрелки"),s.set(p,u(h));F(Array.isArray(a.retired),"замены Стрелки");let f=a.retired.map(u),l=0;for(let[,p,h]of[...s.values(),...f].sort((y,g)=>y[1]-g[1]))F(p>=l,"пересечение интервалов Стрелки"),l=h;let{barriers:d,linden:m}=a;return F(Array.isArray(m)&&m.length===2&&m.every(p=>Number.isSafeInteger(p)&&p>=0&&p%3===0)&&m[0]!==m[1],"модель липы"),F(Array.isArray(d)&&d.length<8192&&d.every(pr),"границы Стрелки"),{values:qi(e.slice(0,t)),paving:n,members:s,retired:f,barriers:d,linden:m,skyline:da(a.skyline,e,i)}}var Mn="district.bin.gz";async function ma(e){let n=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!n||Number(n[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let o={sha256:n[1],bytes:Number(n[2])},r={asset:Mn,expectedVersion:o.sha256.slice(0,16)},i;try{let s=await fetch("/yaroslavl-walk/"+Mn+"?v="+r.expectedVersion,{credentials:"omit",redirect:"error",signal:e});i=await Ur(Zr(s,Mn,o.sha256),o.bytes)}catch(s){throw e.aborted&&e.reason?.name==="TimeoutError"?new ue("TIMEOUT","fetch",r):(e.throwIfAborted(),Oe(s,"FETCH","fetch",r))}let a=await ft(i,o,Mn);e.throwIfAborted();try{let s=await or(a,Pr*2+Nr+3145728);return Yc(s)}catch(s){throw Oe(s,"GZIP_STREAM","unpack",r)}}function pa(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let n=t.getUint32(4,!0),o=[8,12,16].map(c=>t.getFloat32(c,!0)),r=[20,24,28].map(c=>t.getFloat32(c,!0));if(![...o,...r].every(Number.isFinite)||Math.min(...r)<=0)throw new Error("Model dimensions");let i=(e.byteLength-32-8*n)/6;if(i<=0||i>12e5||i%3!==0||n<1||n>256)throw new Error("Model size");let a=[],s=32;for(let c=0;c<n;c++){let u=t.getUint32(s,!0);if(u===0||u%3!==0||s+8+u*6>e.byteLength)throw new Error("Material size");let f=t.getUint32(s+4,!0);a.push({rgbm:f,points:new Uint16Array(e,s+8,u*3)}),s+=8+u*6}if(s!==e.byteLength)throw new Error("Model length");return{count:i,origin:o,size:r,parts:a}}function ha(e,t,n){if(!n.length)return;let o=t.xyz.length/3,r=t.indices.length,i=n.reduce((d,m)=>d+m.vertices,o),a=n.reduce((d,m)=>d+m.indices,r),s=new Float32Array(3*i),c=new Int8Array(4*i),u=new Uint8Array(4*i),f=new Uint16Array(2*i),l=new Uint32Array(a);s.set(t.xyz),c.set(t.normals),u.set(t.paint),f.set(t.uv),l.set(t.indices),Object.assign(t,{xyz:s,normals:c,paint:u,uv:f,indices:l});for(let d of n)e.draws.push(...d.write(t,o,r)),o+=d.vertices,r+=d.indices}function Po({centre:e,angle:t,floor:n,data:o}){let r=o.length/xt;return{vertices:r,indices:r,write({xyz:i,normals:a,paint:s,indices:c},u,f){let l=[1/0,1/0,1/0,-1/0,-1/0,-1/0],d=ct(e,t),m=ct([0,0],t);for(let p=0;p<r;p++){let h=u+p,y=p*xt,[g,b]=d(o[y],o[y+1]),[x,w]=m(o[y+3],o[y+4]);i[h*3]=g,i[h*3+1]=n+o[y+2],i[h*3+2]=-b,a[h*4]=Math.round(127*x),a[h*4+1]=Math.round(127*o[y+5]),a[h*4+2]=Math.round(-127*w);let T=o[y+9];a[h*4+3]=T===R.iron?4:T===R.wood?7:T===R.glass?6:1;for(let A=0;A<3;A++)s[h*4+A]=Math.min(255,Math.round(255*o[y+6+A])),l[A]=Math.min(l[A],i[h*3+A]),l[A+3]=Math.max(l[A+3],i[h*3+A]);s[h*4+3]=151,c[f+p]=h}return[{pass:"masonry",start:f,length:r,box:l,offset:0,count:1}]}}}function ba({centre:e,angle:t,floor:n,key:o,data:r}){let{origin:i,size:a,parts:s,count:c}=pa(r),u=Math.cos(t),f=Math.sin(t),l=a[0]/65535,d=a[1]/65535,m=(So[o]??a[2])/65535;return{vertices:c,indices:c,write({xyz:p,normals:h,paint:y,indices:g},b,x){let w=[1/0,1/0,1/0,-1/0,-1/0,-1/0],T=b;for(let{points:A,rgbm:k}of s)for(let E=0;E<A.length;E+=9){let D=T*3;for(let K=E;K<E+9;K+=3){let B=i[0]+A[K]*l,J=i[1]+A[K+1]*d,oe=T*3;p[oe]=e[0]+B*u-J*f,p[oe+1]=n+A[K+2]*m,p[oe+2]=-e[1]-B*f-J*u;for(let te=0;te<3;te++)y[T*4+te]=k>>>te*8&255,w[te]=Math.min(w[te],p[oe+te]),w[te+3]=Math.max(w[te+3],p[oe+te]);y[T*4+3]=159,g[x+T-b]=T,T++}let P=p[D+3]-p[D],M=p[D+4]-p[D+1],I=p[D+5]-p[D+2],_=p[D+6]-p[D],V=p[D+7]-p[D+1],G=p[D+8]-p[D+2],z=M*G-I*V,H=I*_-P*G,W=P*V-M*_,re=127/(Math.hypot(z,H,W)||1);for(let K=T-3;K<T;K++)h[K*4]=Math.round(z*re),h[K*4+1]=Math.round(H*re),h[K*4+2]=Math.round(W*re),h[K*4+3]=k>>>24>0?4:1}return[{pass:"masonry",start:x,length:c,box:w,offset:0,count:1}]}}}var $c=[-12.14,4.528];function Kc(){let e=new ae,[t,n]=$c,{iron:o,chalk:r,stone:i}=Z,a=[.762,.342,.235],s=[.226,.267,.277],c=[.955,.756,.356];e.box([t,n,11.876],[4.66,4.66,4.496],a);for(let u of[-1,1])for(let f of[-1,1])e.box([t+u*2.114,n+f*2.114,12.455],[.55,.55,2.966],N(r,.92));e.box([t,n,13.967],[4.95,4.95,.275],i),e.turn(t,n,[[14.083,2.55,a],[14.524,2.133,a],[15.011,2.067,a],[15.07,2.324,r],[15.248,2.32,i],[15.276,.001,o]],8);for(let u=0;u<8;u++){let f=Math.PI*(u+.5)/4,l=1.872*Math.cos(f),d=1.872*Math.sin(f);e.turn(t+l,n+d,[[15.2,.273,i],[15.47,.28,r],[15.57,.196,i],[17.511,.185,a],[17.531,.268,i],[17.778,.27,r],[18.142,.3,a]],6),e.tube([t+l,n+d,17.41],[t+l*.811-d*.343,n+d*.811+l*.343,18.085],.208,.239,a),e.tube([t+l,n+d,17.41],[t+l*.811+d*.343,n+d*.811-l*.343,18.085],.208,.239,a)}e.turn(t,n,[[17.36,0,o],[17.718,.625,o],[17.925,.353,o],[18.029,.111,o],[18.042,2.181,a],[18.232,2.274,a],[18.364,2.365,r],[18.534,2.392,i],[18.652,2.56,s,R.iron],[24.576,.346,N(s,.881),R.iron],[24.648,.448,r],[24.958,.347,i],[25.048,.355,r],[25.468,.566,s,R.iron],[25.741,.505,s,R.iron],[26.213,.064,s,R.iron],[26.303,.135,c,R.iron],[26.443,.051,c,R.iron],[27.696,.034,c,R.iron]],8);for(let[u,f,l]of[[27.068,.413,.001],[27.485,.19,.001],[26.675,.242,.088]])e.tube([t-f,n,u-l],[t+f,n,u+l],.036,.036,c,R.iron,6);return{walls:[],data:e.data}}function ga(e){if(e==="resurrection")return Kc()}var dt=([e,t],[n,o])=>Math.hypot(n-e,o-t);function mt([e,t],[n,o],r){return[e+(n-e)*r,t+(o-t)*r]}function En([e,t],[n,o],r){let i=r/Math.hypot(n-e,o-t);return[(t-o)*i,(n-e)*i]}var ot=([e,t],[n,o])=>[e+n,t+o];function Or(e,t,n){return qe(mt(e,t,.5),Math.atan2(t[1]-e[1],t[0]-e[0]),dt(e,t),n)}var ir=class{mesh=new ae;walls=[];centre;level;floor;constructor(t,n,o=0){this.level=n,this.centre=t,this.floor=o}point(t,n){return[t[0]-this.centre[0],t[1]-this.centre[1],n-this.floor]}at(t,n=0){return this.point(t,tt(this.level,t)+n)}cap(t,n,o){let r=t.map(([u,f,l])=>[u,f,l-n]),[i,a,s,c]=t;this.mesh.quad(i,a,s,c,o);for(let u=0;u<4;u++){let f=(u+1)%4;this.mesh.quad(r[u],r[f],t[f],t[u],N(o,.82))}}rod(t,n,o,r=Z.iron,i=R.iron){this.mesh.tube(t,n,o,o,r,i,4)}post(t,n,o,r=Z.iron){let[i,a,s]=this.at(t);this.mesh.box([i,a,s+n*.5-.045],[o,o,n+.09],r,R.iron)}};function qr(e,t){let n=[e[0]];for(let o=1;o<e.length;o++){let r=e[o-1],i=e[o],a=Math.max(1,Math.round(dt(r,i)/t));for(let s=1;s<=a;s++)n.push(mt(r,i,s/a))}return n}function Lo(e,t,n,o,r=Z.iron,i=0,a=.11){let s=qr(t,o),c=N(r,.9);for(let[u,f]of s.entries()){if(u===0||u===s.length-1){let d=s[u===0?1:u-1],m=qe(f,Math.atan2(d[1]-f[1],d[0]-f[0]),a,a);e.cap(m.map(p=>e.at(p,n+.037)),n+.16,r),e.walls.push(m)}else e.post(f,n+.037,a,r);if(!u)continue;let l=s[u-1];for(let d of[.154,n-.031])e.rod(e.at(l,d),e.at(f,d),.044,c);for(let d=1;d<=i;d++){let m=mt(l,f,d/(i+1)),[p,h,y]=e.at(m),g=.018;for(let[b,x]of[[g,0],[0,g]])e.mesh.quad([p-b,h-x,y+.15],[p+b,h+x,y+.15],[p+b,h+x,y+n-.02],[p-b,h-x,y+n-.02],r,R.iron)}}for(let[u,f]of t.entries())u&&e.walls.push(Or(t[u-1],f,a))}var he=[.204,.246,.226],Gr=[.645,.513,.256],Zc=[.925,.729,.293],ya=[.537,.367,.281],Jc=[4.237,4.237+S["T28.04"]];function Qc(e,t,n,o){for(let i=0;i<14;i++){let a=(i/14-.5)*Math.PI,s=((i+1)/14-.5)*Math.PI;e.tube([0,0,t+n*Math.sin(a)],[0,0,t+n*Math.sin(s)],i?n*Math.cos(a):0,i===13?0:n*Math.cos(s),o,R.iron,24)}}function va(e,t,n,o){let r=n/2,i=o?Zc:N(he,1.56),a=(c,u,f)=>[t[0]+c*r,t[1]+u*r,t[2]+f*r],s=(c,u,f,l,d=1)=>e.tube(c,u,f*r,l*r,N(i,d),R.iron,7);for(let c of[-1,1]){s(a(c*.09,0,0),a(c*.07,0,.257),.019,.046,.83),s(a(c*.08,0,.3),a(c*.46,-.012,.539),.115,.163,.95);for(let u=0;u<9;u++){let f=u/8,l=1-.48*f*f,d=o?.96-.86*f:.7-.441*f;s(a(c*.37,0,.56-.22*f),a(c*l,0,d),.075,.012,.88+.19*(u%2))}o&&(s(a(c*.042,0,.27),a(c*.136,-.06,.665),.107,.046),s(a(c*.136,-.06,.657),a(c*.221,-.066,.686),.088,.068),s(a(c*.189,-.062,.671),a(c*.315,-.088,.62),.063,.004,.73),s(a(c*.176,-.068,.736),a(c*.176,-.068,.802),.032,.065,1.11),s(a(0,0,.23),a(c*.27,.018,.032),.084,.008,.94))}s(a(0,0,.139),a(0,0,.37),.055,.159,.88),s(a(0,0,.37),a(0,0,.543),.159,.062),o?(s(a(0,0,.759),a(0,0,.857),.047,.098),s(a(0,0,.819),a(0,0,.989),.014,.014),s(a(-.041,0,.94),a(.041,0,.94),.014,.014)):(s(a(0,-.018,.397),a(0,-.133,.65),.095,.055),s(a(0,-.131,.656),a(0,-.239,.668),.094,.068),s(a(0,-.205,.654),a(0,-.444,.586),.062,0,1.12))}function el(e){for(let r=0;r<4;r++){let i=4.78-r*.54;e.box([0,0,r*.177-.183],[i,i,.724],r===0?Z.stone:N(ya,1.27-r*.042))}for(let[r,i,a,s]of[[.897,2.77,.385,1.02],[1.146,2.54,.133,.92],[2.28,2.163,2.261,.94],[3.491,2.348,.22,.85],[3.694,2.681,.214,1.1],[3.837,2.445,.121,1.02]])e.box([0,0,r],[i,i,a],N(ya,s));for(let r of[-1,1])e.box([0,r*1.092,2.378],[1.427,.053,1.257],he,R.iron),e.box([0,r*1.12,2.378],[1.312,.044,1.141],N(he,1.24),R.iron);let[t,n]=Jc;e.turn(0,0,[[3.89,.948,he],[3.97,.948,he],[4.024,.822,Gr],[4.109,.827,he],[t,.683,he]],28);for(let r of[0,.5])e.tube([0,0,t+(n-t)*r],[0,0,t+(n-t)*(r+.5)],.675-r*.178,.675-(r+.5)*.178,N(he,1.08-r*.085),R.iron,32);let o=(t+n)*.5;e.tube([0,0,o-.018],[0,0,o+.018],.599,.599,N(he,.7),R.iron,32),e.turn(0,0,[[n,.494,he],[n+.103,.58,he],[n+.152,.576,Gr],[n+.338,.777,he],[n+.429,.79,he],[n+.51,.674,he],[n+.54,.135,Gr]],28),Qc(e,n+1.092,.58,N(he,1.35)),va(e,[0,0,n+1.663],2.239,!0)}function tl(e){let t=io*.5+.09;return[[...en(e),ke(e*vr,Kt-t)],[ke(e*vr,Kt+t),...tn(e)]]}function rl(e){let t=S["T29.06"],n=S["T29.07"];for(let o of[-1,1])for(let[r,i]of tl(o).entries()){let a=0,s=i.map((l,d)=>(d&&(a+=dt(i[d-1],l)),a)),c=Math.round(a/n),u=1,f=i[0];for(let l=0;l<=c;l++){let d=a*l/c;for(;u<s.length-1&&s[u]<d;)u++;let m=mt(i[u-1],i[u],(d-s[u-1])/(s[u]-s[u-1]));if(!(r===1&&l===c&&o===-1)){let p=l===0||l===c,h=p?.174:.128;e.post(m,t,h,Z.plaster);let[y,g,b]=e.at(m,t);e.mesh.box([y,g,b],[h+.038,h+.038,.066],Z.stone),p&&e.walls.push(qe(m,lt,h,h))}if(l>0){for(let p of[.165,t-.174])e.rod(e.at(f,p),e.at(m,p),.038);for(let p=1;p<=5;p++){let h=mt(f,m,p/6),[y,g,b]=e.at(h),x=[y,g,b+.158];e.mesh.tube(x,[y,g,b+t-.165],.026,.022,Z.iron,R.iron,3)}e.walls.push(Or(f,m,.123))}f=m}}}function wa(e){let t=gr,n=tt(e,t),o=new ir(t,e,n),r=new ae;el(r);let i=Math.cos(lt),a=Math.sin(lt),s=(l,d,m)=>[l*i-d*a,d*i+l*a,m],c=r.data;for(let l=0;l<c.length;l+=xt)c.set(s(c[l],c[l+1],c[l+2]),l),c.set(s(c[l+3],c[l+4],c[l+5]),l+3);rl(o);let u=o.mesh.data,f=new Float32Array(c.length+u.length);return f.set(c),f.set(u,c.length),{key:"pillar-1829",source:t,triangles:142,centre:t,angle:0,floor:n,walls:[qe(t,lt,4.78,4.78),...o.walls],data:f}}var pt=-6.827,xa=()=>[nn[0]+Math.cos(lt)*pt,nn[1]+Math.sin(lt)*pt];function Ta(e){let t=new ae,n=nn,o=tt(e,n),{stone:r,plaster:i,iron:a,wood:s}=Z,c=S["T29.05"]*.5;t.turn(0,0,[[-.27,c,r],[.197,c,r],[.257,c+.009,i],[.278,c-.157,r],[.081,c-.186,r],[.079,.001,r]],28),t.turn(0,0,[[.067,.431,he],[.228,.438,he],[.269,.278,Gr],[.81,.151,he],[.962,.481,he],[1.064,.545,he],[1.113,.404,he],[1.193,.216,Gr],[1.216,0,he]],20),va(t,[0,0,1.203],S["T29.04"],!1);let u=S["T29.02"],f=tt(e,xa())-o,l=f+S["T29.03"],d=f+S["T29.01"];for(let p of[-.375,.375]){let h=u*p;for(let y of[-.205,.203])t.tube([pt+y*1.2,h,f-.112],[pt+y,h,l],.043,.038,a,R.iron);t.box([pt,h,l-.074],[.592,.06,.073],a),t.tube([pt-.213,h,l-.104],[pt-.315,h,d],.032,.029,a,R.iron)}for(let p=0;p<5;p++)t.box([pt-.228+p*.114,0,l-.024],[.104,u,.048],N(s,1-.062*(p%2)),R.wood);for(let p=0;p<2;p++)t.box([pt-.244-p*.042,0,d-.168+p*.115],[.042,u,.106],s,R.wood);let m=Array.from({length:24},(p,h)=>[n[0]+c*Math.cos(h*Math.PI/12),n[1]+c*Math.sin(h*Math.PI/12)]);return{key:"garden-basin",source:[463,-37],triangles:904,centre:n,floor:o,angle:lt,walls:[m,qe(xa(),lt,.647,u)],data:t.data}}var kn=_t("Z03-B1"),Fo=.14,nl=S["T08.04"],[Wr,Hr]=kn.slice(7,9),An=(nl+Fo)*.5/dt(Wr,Hr),Ma=[ot(kr,[(Wr[0]-Hr[0])*An,(Wr[1]-Hr[1])*An]),ot(kr,[(Hr[0]-Wr[0])*An,(Hr[1]-Wr[1])*An])],ol=_t("Z03-O1"),Rn=ol.map(e=>ot(e,[5.33,-11.65]));function il(e){let[t,n]=Rn,o=S["T08.01"],r=S["T08.02"],a=dt(t,n)/6-r,s=qr(Rn,r+a),c=N(Z.plaster,.94);for(let[u,f]of s.entries()){if(u%3===0){let[m,p,h]=e.at(f);e.mesh.box([m,p,h+.414],[a*2.7,a*2.95,o+.153],c),e.mesh.box([m,p,h+o+.033],[.422,.422,.116],Z.stone),e.mesh.box([m,p,h+o+.115],[.329,.329,.054],c)}else e.post(f,o+.016,a);if(!u)continue;let l=s[u-1],d=.124;for(let m of[d,o-.053])e.rod(e.at(l,m),e.at(f,m),.052);for(let m=0;m<5;m++){let p=mt(l,f,(m+.5)/5),h=y=>{let g=y*Math.PI/6,b=.192*Math.cos(g)/dt(l,f);return e.at(ot(p,[b*(f[0]-l[0]),b*(f[1]-l[1])]),o*.523+.212*Math.sin(g))};for(let y=0;y<12;y++)e.rod(h(y),h(y+1),.023);e.rod(e.at(p,d),e.at(p,o*.523-.21),.029),e.rod(e.at(p,o*.523+.21),e.at(p,o-.051),.029)}}e.walls.push(Or(t,n,.282))}function al(e,t){let n=S["T05.01"],o=[.689,.579,.443],r=qr(t,.544),i=r.map((a,s)=>{let c=r[Math.max(0,s-1)],u=r[Math.min(r.length-1,s+1)],f=s?En(c,a,1):En(a,u,1),l=s===r.length-1?f:En(a,u,1),[d,m]=ot(f,l),p=n*.5/(d*f[0]+m*f[1]);return[ot(a,[-d*p,-m*p]),ot(a,[d*p,m*p])]});for(let a=1;a<r.length;a++){let[s,c]=i[a-1],[u,f]=i[a],l=a%6===0||t.length>2&&a<6?.021:.063;e.cap([e.at(s,.022),e.at(u,l),e.at(f,l),e.at(c,.022)],.134,N(o,1+.046*Math.sin(a*19))),l>.05&&e.rod(e.at(u,.058),e.at(f,.058),.033,N(Z.wood,1.05),R.wood);for(let[d,m]of[[s,u],[c,f]])e.rod(e.at(d,.063),e.at(m,.063),.076,Z.plaster,R.wood)}}function sl(e){let t=_t("Z02-S2"),n=Rr[1].at(-1),o=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...t.slice(1).map((i,a)=>[t[a],i]),[[875,-387],[873,-399]]];for(let i of o){let a=qr(i,1.37);for(let[s,c]of a.entries()){if(s%11>=7||dt(c,n)<2.9)continue;let u=ot(c,[2+Math.sin(s*7)*.78,Math.cos(s*3)*.65]),f=e.at(u,-.184),l=[f[0]+Math.cos(s)*.092,f[1]-.12,f[2]+.281+Math.sin(s*11)*.065],d=N(Z.stone,.68+.23*Math.cos(s*7));e.mesh.tube(f,l,.87,.41,d,R.matte,6),e.mesh.tube(l,[l[0]+.12,l[1]-.09,l[2]+.087],.41,0,d,R.matte,6)}}let r=S["T09.04"];for(let[i,a]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let s=-4;s<=4;s++){let c=ot(a,[Math.cos(i*11+s)*.654,s*.61]),u=e.at(c,-.094),f=[u[0]-.064,u[1]+.137,u[2]+r*(.84+.25*Math.cos(i*8+s))],l=[.275+.052*Math.sin(i+s),.364+.068*Math.cos(s),.143];e.mesh.tube(u,f,.51,.339,l,R.matte,5),e.mesh.tube(f,[f[0]+.17,f[1],f[2]+.18],.339,0,N(l,1.19),R.matte,5)}}function Ea(e){let t=[790,-235],n=new ir(t,e);il(n);let o=S["T08.01"],r=mt(Rn[1],kn[1],.12);for(let a of[.154,o-.031])n.rod(n.at(Rn[1],a),n.at(r,a),.047);Lo(n,[r,...kn.slice(1,8),Ma[0]],o,2.38,Z.iron,8,Fo),Lo(n,[Ma[1],...kn.slice(8)],o,2.38,Z.iron,8,Fo);for(let a of Rr)al(n,a);let i=qe(Rr[1].at(-1),0,S["T05.05"],S["T05.05"]);return n.cap(i.map(a=>n.at(a,.031)),.106,[.644,.563,.431]),sl(n),{key:"volga-rail",source:t,triangles:60364,angle:0,centre:t,floor:0,walls:n.walls,data:n.mesh.data}}var je=[.725,.646,.516],ar=[.647,.565,.454],Ue=[.847,.783,.672],Aa=[.673,.417,.294],ka=[.275,.326,.298];function cl(e){let{edge:t,top:n,opening:o}=le,r=36;function i(s,c,u=0,f=0){let l=Math.PI*(c/r-.5),d=Math.sin(l)*o;return[s*(t+f),d+u*Math.sin(l),no(s*t,d)-n+u*Math.cos(l)]}let a=s=>[s[0],s[1],-.36];for(let s=1;s<=r;s++){let c=N(je,.876+.09*Math.sin(s*37));e.quad(i(1,s-1),i(-1,s-1),i(-1,s),i(1,s),c);for(let u of[-1,1]){let f=i(u,s-1),l=i(u,s);e.quad(f,l,a(l),a(f),ar);let d=i(u,s-1,0,.126),m=i(u,s,0,.126),p=i(u,s-1,.57,.126),h=i(u,s,.57,.126);e.quad(d,m,h,p,N(Ue,.92+.076*Math.sin(s*3.47))),e.quad(f,l,m,d,je),e.quad(p,h,i(u,s,.57),i(u,s-1,.57),ar)}}}function ll(e,t){let{edge:n,clear:o,start:r,end:i}=le,a=n-o,s=t*(n+o)*.5,c=i-r,u=(r+i)/2;e.box([s,u,.096],[a*.939,c,.204],je);for(let f of[.323,.931,1.05])e.box([s,u,f],[.086,c,.072],Z.iron,R.iron);for(let f=0;f<=16;f++){let l=r+.29+(c-.58)*f/16;if(f%4===0?(e.box([s,l,.552],[a*.89,.48,1.113],Ue),e.box([s,l,1.13],[a,.569,.105],je),e.box([s,l,1.204],[a*.8,.486,.072],Ue)):e.box([s,l,.656],[.121,.121,.986],Z.iron,R.iron),f!==16)for(let d=1;d<=10;d++){let m=l+d*(c-.58)/176;e.box([s,m,.619],[.039,.039,.693],Z.iron,R.iron)}}}function Ra(){let e=new ae,{edge:t,start:n,end:o,opening:r}=le;e.box([0,(n+o)/2,-.216],[2*t,o-n,.44],je),e.box([0,(n+o)/2,-.497],[2*t+.332,o-n,.176],Ue);for(let i of[-1,1]){let a=i>0?o:n,s=Math.abs(a)-r,c=(a+i*r)/2;e.box([0,c,-6.2],[2*t,s,11.413],ar);for(let u of[-1,1]){let f=u*(t+.084);e.box([f,c,-1.03],[.265,s,.39],je),e.box([f,c,-.745],[.36,s,.213],Ue);for(let l=0;l<20;l++){let d=-1.426-l*.449;e.box([u*(t+.016),c,d],[.14,s-.025,.435],N(je,.94+.051*Math.sin(l*23+i)))}e.box([f,i*(r+.276),-8.67],[.29,.552,4.09],Ue),e.box([f,i*(r+.483),-6.64],[.46,.96,.287],je)}ll(e,i)}return cl(e),{key:"volga-stone",source:[663.8,19.1],triangles:2512,centre:zt,angle:Dt,floor:le.top,walls:[],data:e.data}}function ul(e,t,n){let o=S["T25.05"];for(let r of[-1,1]){e.box([t+r*.437,0,n+o*.404],[.095,.978,o*.81],Z.chalk,R.wood);for(let i=0;i<5;i++){let a=n+.157+i*.326;e.tube([t+r*.49,-.466,a+.107],[t+r*.49,.466,a-.11],.069,.069,Z.iron,R.wood,5)}e.triangle([t-.497,r*.49,n+o*.804],[t+.497,r*.49,n+o*.804],[t,r*.49,n+o-.042],Z.chalk,R.wood),e.quad([t,-.584,n+o],[t,.584,n+o],[t+r*.595,.584,n+o*.799],[t+r*.595,-.584,n+o*.799],ka,R.iron)}e.box([t,.466,n+o*.405],[.911,.07,o*.805],Z.wood,R.wood),e.box([t,.418,n+.733],[.671,.05,1.388],N(Z.wood,.32),R.wood)}function fl(e,t){let n=S["T26.03"],o=S["T25.06"],r=le.top-br.base,i=-t-n/2;e.box([i,0,r-.179],[n+.061,o,.356],N(Z.wood,.82),R.wood);for(let a of[-1,1]){e.box([i,a*o*.478,r+.795],[n,.069,.11],Z.iron,R.iron),e.tube([-t,-a*o*.358,r-3.61],[-t-n*.79,-a*o*.358,r-.19],.127,.127,Z.wood,R.wood);for(let s=0;s<7;s++)e.box([-t-s*n/6,a*o*.478,r+.39],[.071,.071,.891],Z.iron,R.iron)}ul(e,i-.725,r)}function dl(e,t,n){let r=le.top-br.base+2.69;e.box([t,0,r-1.355],[.22,2*1.77,2.77],Aa);for(let i=1;i<=20;i++){let a=(s,c,u)=>[u,Math.cos(s*Math.PI/20)*c,r+Math.sin(s*Math.PI/20)*c];e.triangle([t+.121,0,r],a(i,1.77,t+.121),a(i-1,1.77,t+.121),Aa),e.quad(a(i-1,1.77,t+.21),a(i,1.77,t+.21),a(i,1.77+.383,t+.21),a(i-1,1.77+.383,t+.21),N(Ue,i%2?.92:1))}for(let i of[-1,1])e.box([t,i*(1.77+.196),r-1.406],[.419,.387,2.842],Ue);for(let i=1;i<23;i++){let a=i*.186-2.706,s=a<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-a*a));s>0&&e.box([t+.136,0,r+a],[.033,s*2,.011],ar)}e.box([-t,0,r-1.27],[.319,1.639,2.656],N(Z.wood,.58),R.wood);for(let i of[r-.37,r-2.13])e.box([-t-.177,0,i],[.09,1.64,.073],Z.iron,R.iron);for(let i of[-1,1])e.box([-t-.08,i*.899,r-1.27],[.31,.182,2.793],je);e.box([-t,0,r+.147],[.531,2.239,.21],Ue);for(let i of[-1,1])for(let a of[-.57,0,.57])e.box([a*t,i*n,2.76],[.71,.196,1.014],ar),e.box([a*t,i*(n+.107),2.556],[.353,.04,.647],Z.iron)}function Sa(){let{width:e,depth:t,u:n,v:o}=br,r=hi(n,o),i=new ae,s=(Math.min(e,t)+.84)*.5*Math.tan(S["T25.03"]*Math.PI/180),c=S["T25.04"]-s,u=e*.5,f=t*.5;i.box([0,0,(c-1.55)/2],[e,t,c+1.55],N(Ue,.938)),i.box([0,0,-.094],[e+.491,t+.491,2.29],je);for(let[l,d,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[c-.52,.425,.416],[c-.178,.289,.714]])i.box([0,0,l],[e+m,t+m,d],l>4?Ue:je);for(let l of[-1,1]){for(let d of[-1,1]){i.box([l*(u-.461),d*(f-.461),c*.48],[1.227,1.227,c*.96],je);for(let m of[1.328,5.48,10.5,c-.691])i.box([l*(u-.461),d*(f-.461),m],[1.391,1.391,.304],Ue)}for(let d of[7.705,12.676])for(let m of[-1,0,1]){let p=d>11?1.179:1.689;for(let h of[0,1]){if(!h&&m===0&&d<10)continue;let y=l*(h?f:u),g=(b,x,w,T,A)=>{let k=h?[m*4.06,y+l*b,d+T]:[y+l*b,m*4.06,d+T];i.box(k,h?[w,x,p]:[x,w,p],A)};g(.016,.16,1.19,0,ar),g(.102,.039,.897,0,N(Z.panes,.716));for(let b of[-.272,0,.272])i.box(h?[m*4.06+b,y+l*.142,d]:[y+l*.142,m*4.06+b,d],[.045,.045,p+.023],Z.iron,R.iron);i.box(h?[m*4.06,y,d-p*.5]:[y,m*4.06,d-p*.5],h?[1.38,.331,.15]:[.331,1.38,.15],Ue)}}}return dl(i,u,f),fl(i,u),ro(i,[0,0,c],e+.84,t+.84,s,ka),{key:"volga",source:[698,2.8],triangles:2716,centre:r,angle:Dt,floor:br.base,walls:[qe(r,Dt,e+.52,t+.52)],data:i.data}}var Pa=new Map([[Qr.key,di],["volga-stone",Ra],["volga",Sa],["volga-rail",Ea],["pillar-1829",wa],["garden-basin",Ta]]);function La(e,t,n){let o=n.linden.map(u=>{let f=e.draws.find(l=>l.start===u&&l.offset>0);if(!f)throw new Error("В выпуске не найдена ближняя модель липы.");return f}),r=0,i=0;for(let u of o){let f=1/0,l=-1/0;for(let d=u.start;d<u.start+u.length;d++){let m=t.indices[d]*3;r=Math.max(r,t.xyz[m+1]),f=Math.min(f,t.xyz[m]),l=Math.max(l,t.xyz[m])}i=Math.max(i,l-f)}if(!(i>0&&r>0))throw new Error("Пустая модель липы.");let a=t.instances.length/8,s=new Float32Array(t.instances.length+(ao.length+on.length)*8);s.set(t.instances);function c(u,f){let l=n.members.get(u)?.[0];if(!l)return;let d=new Map;for(let m of f){let[p,h]=m.root,y=Math.floor(p/36)+Math.floor(h/36)*128,g=d.get(y)??[];g.push(m),d.set(y,g)}for(let m of d.values()){let p=a,h=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let{root:[y,g],angle:b,width:x,height:w}of m){let T=me(e.heights,y,-g);if(!T||T<0)throw new Error("Посадка за границей суши.");let A=x/i;s.set([y,T,-g,b,A,w/r,A,.975+.052*Math.sin(y*11+g)],8*a++);let k=x*.65;h[0]=Math.min(h[0],y-k),h[1]=Math.min(h[1],T-1),h[2]=Math.min(h[2],-g-k),h[3]=Math.max(h[3],y+k),h[4]=Math.max(h[4],T+w+.14),h[5]=Math.max(h[5],-g+k),e.barriers.push({id:l,circle:[y,-g,.23*A]})}for(let y of o)e.draws.push({...y,box:[...h],offset:p,count:m.length})}}c("pillar-1829",ao),c("volga-rail",on),t.instances=s}function ml(e,[t,n],o,r,i){let a=e.filter(s=>s.pass==="masonry"&&s.offset===0&&s.box[0]>=t-o&&s.box[3]<=t+o&&s.box[2]>=-n-r&&s.box[5]<=-n+r);if(a.reduce((s,c)=>s+c.length,0)!==i*3)throw new Error("Изменилась геометрия базового выпуска. Проверьте привязку Стрелки.");return a}function zo(e,[t,n,o],r=!1){let i=0;if(e.draws=e.draws.filter(a=>a.start<n||a.start>=o||a.pass!=="masonry"||a.offset!==0?!0:(i+=a.length,!1)),i!==o-n)throw new Error("Выпуски замены и геометрии не совпадают.");r||(e.barriers=e.barriers.filter(a=>a.id!==t))}function Do(e){let{landmark:t,belfry:n}=e.place??{};return rt(e.year)&&t?.key==="usp-19"&&n?.key==="bell-19"&&[t,n].every(o=>e.barriers.some(r=>r.id===o.id))}function Fa(e,t,n){let o=e.place;if(!Do(e)||!o?.belfry)return;let r=o.belfry,i=n?[Wi(e,t.instances,n.values)]:[];if(n){e.paving=n.paving,e.barriers=[...e.barriers,...n.barriers];for(let b of n.retired)zo(e,b);for(let b of n.skyline){let x=n.members.get(b.key);if(x){if(x[0]!==b.id)throw new Error("В выпуске изменились церкви за садом.");zo(e,x,!0)}i.push(ba(b));let w=ga(b.key);if(w){i.push(Po({...b,data:w.data}));for(let T of w.walls)e.barriers.push({id:b.id,points:T.toReversed().map(([A,k])=>[A,-k])})}}}let[a,s]=Ft,[c,u]=to;if(Math.hypot(r.x-c,r.z+u)>.01)throw new Error("Изменилась привязка колокольни.");let f=ml(e.draws,to,9.33,9.33,13272),l=Math.min(...f.map(b=>b.box[1])),d=Math.max(...f.map(b=>b.box[4])),m=ui/(d-l),p=tt((b,x)=>me(e.heights,b,-x),Ft),h=a-c,y=u-s,g=new Set;for(let b of f){for(let x=b.start;x<b.start+b.length;x++){let w=t.indices[x];if(g.has(w))continue;g.add(w);let T=3*w;t.xyz[T]+=h,t.xyz[T+1]=p+(t.xyz[T+1]-l)*m,t.xyz[T+2]+=y;let A=4*w,k=t.normals,E=127/(Math.hypot(k[A],k[A+1]/m,k[A+2])||127);k[A]=Math.round(k[A]*E),k[A+1]=Math.round(k[A+1]/m*E),k[A+2]=Math.round(k[A+2]*E)}for(let x of[0,3])b.box[x]+=h,b.box[x+1]=p+(b.box[x+1]-l)*m,b.box[x+2]+=y}if(e.barriers=e.barriers.map(b=>b.id===r.id&&"points"in b?{id:b.id,points:b.points.map(([x,w])=>[x+h,w+y])}:b),e.place={...o,belfry:{...r,x:a,z:-s}},e.probe=[a+14,p+4.5,-s],n)for(let[b,x]of Pa){let w=n.members.get(b);if(!w)continue;let[T,A,k]=w,E=x((D,P)=>me(e.heights,D,-P));if(k-A!==E.triangles*3)throw new Error("Изменилась модель "+b);zo(e,w);for(let D of E.walls)e.barriers.push({id:T,points:D.toReversed().map(([P,M])=>[P,-M])});i.push(Po(E))}n&&La(e,t,n),ha(e,t,i)}var za=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],Sn=za.length,Da=/^[a-z0-9_-]{1,60}$/,Io=[586,16,400,512];async function Ia(e,t,n,o){F(ce(e)&&e.era===n.terrain&&xe(e.bounds,4)&&e.bounds.every((l,d)=>l===o[d])&&Zn(e.heights,o)&&xe(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&xe(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(pr),"план местности");let r=[],i=new Set,a=e.growth;F(a===void 0||ce(a),"посадки");let s=a&&Object.hasOwn(a,t)?a[t]:{};F(ce(s),"посадки этого года");let c=new Map;for(let[l,d]of Object.entries(s))F(/^[1-9]\d{0,8}$/.test(l)&&typeof d=="number"&&d>=.45&&d<1,"размер посадки"),c.set(Number(l),d);let u=0;for(let l of e.entries){F(Array.isArray(l)&&l.length===6,"размещение");let[d,m,p,h,y,g]=l;if(F(Number.isInteger(d)&&d>u&&d<=4294967295&&typeof m=="string"&&Da.test(m)&&Number.isInteger(p)&&Number.isInteger(h)&&p<h&&xe(y,Sn)&&y.slice(4,8).every(b=>b>0)&&(g===null||ce(g)),"объект календаря"),u=d,!(t<p||t>=h)){if(g!==null){if(F(!c.has(d),"посадка не может перемещаться"),!Object.hasOwn(g,t))continue;let b=g[t];F(xe(b,2),"положение на реке");let x=y.slice();x[0]=b[0],x[2]=b[1],r.push({id:d,key:m,transform:x})}else if(c.has(d)){F(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(m),"вид посадки");let b=y.slice(),x=c.get(d)??1;for(let w=4;w<=6;w++)b[w]*=x;r.push({id:d,key:m,transform:b})}else r.push({id:d,key:m,transform:y});i.add(d)}}F(r.length===n.objects,"число объектов");for(let l of c.keys())F(i.has(l),"посадка вне своего интервала");let f=new DataView(new ArrayBuffer(r.length*4));for(let[l,{id:d}]of r.entries())f.setUint32(l*4,d,!0);await ft(f.buffer,{bytes:f.byteLength,sha256:n.selection},"состав квартала");for(let l of[n.landmark,n.belfry])l&&F(r.some(d=>d.id===l.id&&d.key===l.key&&d.transform[0]===l.x&&d.transform[2]===l.z),"ориентир");return F(n.chambers===r.some(l=>l.key==="chambers"),"палаты"),{active:r,heights:e.heights,bounds:o,barriers:e.barriers.filter(l=>i.has(l.id)).map(l=>{let d=c.get(l.id);if(d===void 0)return l;F("circle"in l,"ствол посадки");let[m,p,h]=l.circle;return{id:l.id,circle:[m,p,h*d]}}),sun:e.sun,cover:e.texture}}function _a(e){F(e.byteLength>=20,"заголовок слоя");let t=new DataView(e).getUint32(0,!0);F(t>0&&t<=128*1024&&t+20<=e.byteLength,"описание слоя");let n=Et(e.slice(4,4+t));F(ce(n)&&ce(n.entries)&&Array.isArray(n.draws)&&n.draws.every(Xt),"пакет моделей");let o=new Map,r=n.draws.slice();for(let[a,s]of Object.entries(n.entries)){let c=Array.isArray(s)?s:[s];F(Da.test(a)&&c.length>0&&c.every(Xt),"шаблон объекта"),o.set(a,c),r.push(...c)}F(r.length>0&&r.every(a=>!a.cull&&!a.omitFromProbe&&a.count===1&&a.offset===0),"группы слоя");let i=e.slice(4+t);return{base:n.draws,prototypes:o,mesh:Yt(i,{draws:r,byteLength:i.byteLength})}}function pl(e,t,n){let[o,r,i,a,s,c,u]=n,f=Math.cos(a),l=Math.sin(a),d=n[11],m=(t[0]+t[3])*s*.5,p=(t[2]+t[5])*u*.5,h=(t[3]-t[0])*s*.5,y=(t[5]-t[2])*u*.5,g=o+f*m+l*p,b=i-l*m+f*p,x=Math.abs(f)*h+Math.abs(l)*y,w=Math.abs(l)*h+Math.abs(f)*y;e[0]=Math.min(e[0],g-x),e[1]=Math.min(e[1],r+t[1]*c+m*d-Math.abs(d)*h),e[2]=Math.min(e[2],b-w),e[3]=Math.max(e[3],g+x),e[4]=Math.max(e[4],r+t[4]*c+m*d+Math.abs(d)*h),e[5]=Math.max(e[5],b+w)}function hl(e,t,n,o){let r=new Map;function i(a){let{transform:s,key:c}=a,u=n.get(c);F(u,c);let f=a.id===0?24:c.endsWith("-far")?144:c.endsWith("-near")?36:64,l=a.id===t.landmark?.id,d=`${c}/${Math.floor(s[0]/f)}/${Math.floor(s[2]/f)}/${Number(l)}`,m=r.get(d);m||(m={parts:u,boxes:u.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:l},r.set(d,m)),m.rows.push(s);for(let p=0;p<u.length;p++)pl(m.boxes[p],u[p].box,s)}for(let a of e.active)i(a);for(let a of o)i(a);return r.values()}function Ba(e,t,n,o,r){let i=0,a=0;for(let{mesh:E}of o)i+=E.xyz.length/3,a+=E.indices.length;let s=1+n.active.length+r.length,c=i*24+a*4+s*Sn*4;F(c<=64*1024*1024,"память сцены");let u={xyz:new Float32Array(i*3),normals:new Int8Array(i*4),paint:new Uint8Array(i*4),uv:new Uint16Array(i*2),indices:new Uint32Array(a),instances:new Float32Array(s*Sn)},f=[],l=new Map,d=0,m=0;for(let{mesh:E,base:D,prototypes:P}of o){u.xyz.set(E.xyz,d*3),u.normals.set(E.normals,d*4),u.paint.set(E.paint,d*4),u.uv.set(E.uv,d*2);for(let I=0;I<E.indices.length;I++)u.indices[m+I]=E.indices[I]+d;let M=I=>({...I,start:I.start+m});f.push(...D.map(M));for(let[I,_]of P){F(!l.has(I),"дублирующаяся модель");let V=I==="demidov-fire"?1:I==="demidov-works"?.72:I==="demidov-remains"?.51:0;l.set(I,_.map(G=>{let z=M(G);return V&&z.pass==="masonry"&&(z.soot=V),z}))}d+=E.xyz.length/3,m+=E.indices.length}u.instances.set(za);let p=1;for(let E of hl(n,t,l,r)){let D=E.rows.length;for(let[P,M]of E.parts.entries()){let I={...M,box:E.boxes[P],offset:p,count:D};I.pass==="meadow"&&(I.box[1]-=.5),E.omit&&(I.omitFromProbe=!0),f.push(I)}for(let P of E.rows)u.instances.set(P,p++*Sn)}F(p===s,"диапазоны экземпляров");let h=t.landmark?.x??719,y=t.landmark?.z??282,g=me(n.heights,h,y);F(g!==null,"опора для отражений");let{bounds:b,heights:x,barriers:w,sun:T,cover:A}=n,k=Jr({version:1,year:e,coordinates:"east,up,south/m",bounds:b,lightRect:Io,sun:T,cover:A,byteLength:c,heights:x,barriers:w,draws:f,probe:[h,g+4.5,y],place:t},e);return{mesh:u,scene:k}}function Ua(e,t){let n=document.createElement("canvas");n.width=e,n.height=t;let o=n.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!o)throw new Error("Браузер не поддерживает построение плана квартала.");return o}function Va(e,t,n){let[,,,o,r]=e.cover,i=Ua(o,r);for(let c of t)F(c.width===o&&c.height===r,"размер покрытия");i.drawImage(t[0],0,0);let a=i.getImageData(0,0,o,r),s=a.data;if(t.length===2){i.drawImage(t[1],0,0);let c=i.getImageData(0,0,o,r).data;for(let u=0;u<s.length;u++)s[u]=Math.round(s[u]+(c[u]-s[u])*n)}return a}function Ca(e,t){let[n,o,r,i]=e.bounds,[a,s,c,u]=e.cover,f=83667;function l(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}let d=[],m=Math.floor((r-n+40)*(i-o+40)*1.24);for(let p=0;p<m;p++){let h=n-20+l()*(r-n+40),y=o-20+l()*(i-o+40),g=l(),b=l()+l()+l()-1.5,x=l()*Math.PI*2,w=l(),T=l(),A=4*(Math.round((y-s)/c)*u+Math.round((h-a)/c)),k=Math.min(1,(t[A+1]-t[A]-6)/19);if(!(k>0))continue;let E=Math.sin(h*.71+y*.48)+Math.cos(y*1.35+.6*Math.sin(h*.53))+Math.sin(y*.29+h*.37);if(k*(.52+.22*E)<=g)continue;let D=me(e.heights,h,y);if(D===null||D<=.19)continue;let P=Math.max(.39,Math.min(1.73,.88+.13*E+.54*b));d.push({id:0,key:T<.043?"flower":"blade",transform:[h,D-.017,y,x,P,P,P,.7+.38*w+.023*E,1,1,1,0,1,1,1,0]})}return d}function _o(e,t=Io){let[n,o,r,i]=t,a=e.heights.district?1:2,s=a*r,c=a*i,u=Ua(s,c);u.fillStyle="#e9e9e9",u.fillRect(0,0,s,c);let f=h=>(h-n)*a,l=h=>(h-o)*a;for(let h of e.barriers){if(!("circle"in h))continue;let[y,g,b]=h.circle,x=(2+6.5*b)*a,w=u.createRadialGradient(f(y),l(g),0,f(y),l(g),x);w.addColorStop(0,"#0000008c"),w.addColorStop(1,"#00000000"),u.fillStyle=w,u.fillRect(f(y)-x,l(g)-x,x*2,x*2)}u.fillStyle="#5c5c5c",u.shadowColor="#000000cb",u.shadowBlur=3*a;for(let h of e.barriers)if("points"in h){u.beginPath();for(let[y,g]of h.points)u.lineTo(f(y),l(g));u.closePath(),u.fill()}let d=u.getImageData(0,0,s,c),m=d.data,p=e.heights;for(let h=0;h<c;h++){let y=(o+(h+.5)/a-p.z)/p.pitch,g=Math.floor(y);for(let b=0;b<s;b++){let x=(n+(b+.5)/a-p.x)/p.pitch,w=Math.floor(x),T=(h*s+b)*4;if(m[T]=255,m[T+2]=0,w<0||g<0||w>=p.width-1||g>=p.depth-1)continue;let A=g*p.width+w,k=p.samples,E=p.district?k[A+(x-w+y-g>1?p.width+1:0)]:k[A+(x-w>y-g?1:p.width)],D=Math.hypot(E-k[A+(p.district?p.width:0)],k[A+(p.district?1:p.width+1)]-E)/p.pitch;m[T+2]=230*D,m[T+1]*=1-.14*Math.min(D,1)}}return d}async function Ln(e,t,n,o){let r=document.getElementById(`file-${e}`);if(r){let c=r.textContent.trim();F(c.length<=Math.ceil(n/3)*4,e);let u=atob(c),f=new Uint8Array(u.length);for(let l=0;l<u.length;l++)f[l]=u.charCodeAt(l);return f.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let i=e==="manifest.json"?"walk.json":e,a={asset:i,expectedVersion:t.slice(0,16)},s;try{let c=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${t.slice(0,16)}`;s=await fetch(c,{signal:o,credentials:"omit",redirect:"error",cache:"default"});let u=Zr(s,i,t);return await Ur(u,n)}catch(c){throw o.aborted&&o.reason?.name==="TimeoutError"?new ue("TIMEOUT","fetch",a):(o.throwIfAborted(),Oe(c,"FETCH","fetch",a))}}async function bl(e,t,n){let o=0;async function r(){for(;o<e.length;)t.throwIfAborted(),await n(e[o++])}await Promise.all(Array.from({length:Math.min(4,e.length)},r))}function Na({images:e,mesh:t,square:n}){let o=t.xyz.buffer;n&&"transfer"in o&&typeof o.transfer=="function"&&o.transfer(0);for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function Oa(e){ti(!0);let t=await Ln("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return si(Et(await ft(t,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:t.byteLength},"walk.json")),"web")}var Pn=class{#e=new Map;#t;#r=0;constructor(t=6*1024*1024){this.#t=t}get bytes(){return this.#r}get(t){let n=this.#e.get(t);return n&&(this.#e.delete(t),this.#e.set(t,n)),n}keep(t,n){if(!(n.byteLength>this.#t||this.#e.has(t))){for(let[o,r]of this.#e){if(this.#r+n.byteLength<=this.#t)break;this.#e.delete(o),this.#r-=r.byteLength}this.#e.set(t,n),this.#r+=n.byteLength}}};async function Bo(e,t,n){try{F(e.byteLength>=18,"gzip");let o=new DataView(e).getUint32(e.byteLength-4,!0);F(o>0&&o<=t,"размер слоя");let r=await or(e,o);return F(r.byteLength===o,"распаковка"),r}catch(o){throw Oe(o,"GZIP_STREAM","unpack",{asset:n,bytes:e.byteLength})}}async function qa(e,t,n,o,r,i){let a=new AbortController,s=AbortSignal.any([n,a.signal]);s.throwIfAborted(),F(Pt(t,e),"нет даты в календаре");let c=e.calendar[t],u={},f=new Set;async function l(y){let g=e.files[y],b=y.startsWith("cal-")?i:void 0,x=b?.get(g.sha256);if(x)return x;let w=await ft(await Ln(y,g.sha256,g.bytes,s),g,y);return s.throwIfAborted(),b?.keep(g.sha256,w),w}async function d(y){let g=typeof y=="string"?new Blob([await l(y)],{type:"image/webp"}):y;s.throwIfAborted();let b=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new ue("WEBP_DECODE","image",typeof y=="string"?{asset:y,expectedVersion:e.files[y].sha256.slice(0,16)}:{})});return s.aborted&&(b.close(),s.throwIfAborted()),f.add(b),F(b.width>0&&b.width<=4096&&b.height>0&&b.height<=4096,"размер материала"),b}let m=0;async function p(y,g){await bl(y,s,async b=>{await g(b),s.aborted||o(14+Math.round(68*(++m/y.length)))}),s.throwIfAborted()}let h=se.filter(y=>!Lt(y)&&!r?.(y));try{if(_e(t)){let P=e.editions[t],M=Jr(Et(await l(P.scene)),t);F(M.bounds.every((W,re)=>W===e.zone.bounds[re])&&(!e.sites||M.selection===c.selection),"контур и состав квартала"),M.place=c,s.throwIfAborted(),o(14);let I,_=Do(M),V=se.filter(W=>(Lt(W)||h.includes(W))&&!(_&&(W==="reflection"||W==="walls"||W==="landlight"))),G,z,H=["geometry"];if(_&&H.push("district"),H.push(...V),await p(H,async W=>{W==="geometry"?I=Yt(await Bo(await l(P.geometry),M.byteLength,P.geometry),M):W==="district"?z=await ma(s):u[W]=await d(Xn(t,W))}),F(I&&V.every(W=>u[W])&&(!_||z),"комплект"),rt(t)){let{heights:W,bounds:re,barriers:K}=M;Fa(M,I,z),G=ua(M,e,{heights:W,bounds:re,barriers:K}),_&&(u.landlight=await d(_o(M,M.lightRect)))}return F(u.cover&&u.landlight&&u.cover.width===M.cover[3]&&u.cover.height===M.cover[4],"координаты земли"),{scene:G?{...M,barriers:[...M.barriers,...G.barriers]}:M,mesh:I,images:{...u,cover:u.cover,landlight:u.landlight},square:G}}let y=await Ia(Et(await Bo(await l(c.plan),4*1024*1024,c.plan)),t,c,e.zone.bounds);s.throwIfAborted(),o(14);let g=[],b=new Map,x=[];for(let P of h)x.push(async()=>{u[P]=await d(Xn(yt,P))});for(let[P,M]of c.maps.entries())x.push(async()=>{g[P]=await d(M)});let w=[c.ground,$n,...c.layers];for(let P of w)x.push(async()=>{let M=await Bo(await l(P),8388608,P);s.throwIfAborted(),b.set(P,_a(M))});await p(x,P=>P()),F(1+x.length===h.length+Kn(c).length,"опись слоёв");let T=Va(y,g,c.blend);for(let P of g)P.close(),f.delete(P);let A=w.map(P=>{let M=b.get(P);return F(M,P),M}),k=Ba(t,c,y,A,Ca(y,T.data)),E=await d(T),D=await d(_o(y));return s.throwIfAborted(),o(84),{...k,images:{...u,cover:E,landlight:D}}}catch(y){a.abort();for(let g of f)g.close();throw y}}var Fn=class{#e;#t=null;#r;#n=!1;constructor(t,n){this.#e=t,this.#r=n}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let t=this.#t;this.#t=null,t?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#e))}reposition(t){if(this.#n||this.#t||t.year!==this.#e.world.year)return!1;let n={...this.#e,world:t};try{this.#r.paint(n)}catch{return this.#r.paint(this.#e),!1}return this.#e=n,!0}select(t){if(this.#n||t===this.pending||(this.cancel(),t===this.current.world.year))return;let n={year:t,controller:new AbortController};return this.#t=n,this.#o(n)}async#o(t){let n=this.#r,o=this.current,r=t.controller.signal,i;try{if(i=await n.prepare(t.year,o.world.pose,r),this.#t!==t)return;if(i.visit.world.year!==t.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(r),this.#t!==t)return;try{n.paint(i.visit)}catch(a){throw n.paint(o),a}}catch(a){this.#t===t&&(this.#t=null,t.controller.abort(),n.failed(t.year,a));return}finally{i&&this.#t!==t&&n.release(i.visit)}this.#e=i.visit,this.#t=null;try{n.commit(i.visit,i.message)}finally{n.release(o)}}};function qt(e){return new Promise((t,n)=>{e.throwIfAborted();let o=requestAnimationFrame(()=>{e.removeEventListener("abort",r),t()}),r=()=>{cancelAnimationFrame(o),n(e.reason)};e.addEventListener("abort",r,{once:!0})})}var Uo={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function zn(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function Dn(e,t){if(_e(t))return Uo[t];let n=e.calendar[t],o=zn(n),r=n.landmark?.name??o,i=u=>u.startsWith("Успенский")?u:u.replace(/^./u,f=>f.toLocaleLowerCase("ru")),a=n.belfry?` Рядом стоит ${i(n.belfry.name)}.`:"",s=n.landmark?`В центре участка — ${i(r)}.${a}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!n.landmark){let u=e.years.find(l=>l>t&&e.calendar[l].landmark);n.chambers&&(s="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let f=u&&e.calendar[u].landmark;f&&(s+=` В ${u} году в реконструкции появится ${i(f.name)}.`)}let c=n.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:r,landmark:o,story:s,route:c}}function Ga(e,t){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:o,z:r,yaw:i}=t.pose,a=t.ground.safe(o,r,t.onBridge?"deck":"ground");if(!a)return n;let s=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[c,u]of s){let f=i+c*Math.PI/2,l=Math.sin(f)*1.6,d=-Math.cos(f)*1.6,m=t.ground.move(a,l,d);if(Math.hypot(m.x-o-l,m.z-r-d)<1e-6)return`${n} Можно пройти ${u}.`}return n}function Wa(e,t){let n=M=>{let I=e.querySelector(`#${M}`);if(!I)throw new Error(`Нет элемента календаря ${M}`);return I},o=n("calendar"),r=n("highlights"),i=n("chronology"),a=n("dateGrid"),s=n("century"),c=n("older"),u=n("newer"),f=n("backToEras"),l=new Map,d=new Map,m=[],p=0,h,y=M=>Math.ceil(M/100),g=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function b(M){a.replaceChildren(),s.replaceChildren(),l.clear(),d.clear(),m=M.years,n("calendarLabel").textContent=`Все ${m.length} дат`,n("dateRange").textContent=`${m[0]}–${m.at(-1)}`;for(let[I,_]of m.entries()){let V=y(_),G=d.get(V);if(!G){let W=`${g[V-11]} век`,re=m.filter(B=>y(B)===V),K=`${W} · ${re[0]}–${re.at(-1)}`;s.add(new Option(K,String(V))),G=document.createElement("div"),G.className="date-group",G.setAttribute("role","group"),G.setAttribute("aria-label",W),a.append(G),d.set(V,G)}let z=document.createElement("button"),H=Dn(M,_).title;z.type="button",z.className="calendar-year",z.dataset.date=String(_),z.tabIndex=-1,z.textContent=String(_),z.setAttribute("aria-label",`${_} год. ${H}`),z.title=H,z.addEventListener("click",()=>t(_)),z.addEventListener("keydown",W=>k(W,I)),z.addEventListener("focus",()=>w(z)),G.append(z),l.set(_,z)}}let x;function w(M){x&&(x.tabIndex=-1),x=M,x.tabIndex=0}function T(M,I,_=!1){let V=d.get(M);if(!V)return;for(let[H,W]of d)W.hidden=H!==M;s.value=String(M),c.disabled=s.selectedIndex<=0,u.disabled=s.selectedIndex>=s.length-1,a.scrollTop=0;let G=I??(y(p)===M?p:void 0),z=G!==void 0?l.get(G):V.querySelector("button");z&&(w(z),_&&z.focus({preventScroll:!0}),z.scrollIntoView({block:"nearest"}))}function A(M,I=!1){let _=s.options[s.selectedIndex+M];_&&T(Number(_.value),void 0,I)}function k(M,I){let _=d.get(y(m[I]));if(!_||M.ctrlKey||M.metaKey||M.altKey)return;let V=getComputedStyle(_).gridTemplateColumns.split(" ").length,G={ArrowDown:V,ArrowUp:-V,ArrowRight:1,ArrowLeft:-1,Home:-I,End:m.length-1-I};if(M.key==="PageUp"||M.key==="PageDown")M.preventDefault(),A(M.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(G,M.key)){M.preventDefault();let z=m[Math.min(m.length-1,Math.max(0,I+G[M.key]))];y(z)!==Number(s.value)?T(y(z),z,!0):l.get(z)?.focus()}}function E(M){i.hidden=!M,r.hidden=M,o.setAttribute("aria-expanded",String(M)),n("eraTitle").textContent=M?"Календарь":"Год прогулки",e.scrollTop=0,M&&T(y(p),p,!0)}function D(M){l.get(p)?.removeAttribute("aria-current"),p=M,l.get(M)?.setAttribute("aria-current","date")}function P(M){h!==M&&(h&&l.get(h)?.removeAttribute("data-pending"),h=M,M&&l.get(M)?.toggleAttribute("data-pending",!0))}return c.addEventListener("click",()=>A(-1)),u.addEventListener("click",()=>A(1)),s.addEventListener("change",()=>T(Number(s.value))),o.addEventListener("click",()=>E(!0)),f.addEventListener("click",()=>{E(!1),o.focus({preventScroll:!0})}),{configure:b,show:E,update:D,progress:P}}function O(e){let t=document.querySelector(e);if(!t)throw new Error(`Отсутствует элемент интерфейса ${e}`);return t}function Vo(e,t){e.addEventListener("click",n=>{if(n.target!==e)return;let o=e.getBoundingClientRect();(n.clientX<o.left||n.clientX>o.right||n.clientY<o.top||n.clientY>o.bottom)&&t()})}function Ha(e){let t=O("#eras"),n=O("#stop"),o=O("#awaiting"),r=O("#yearMenu"),i=O("#badge"),a=De.map(g=>O(`.era[data-year="${g}"]`)),s=De[0],c=Wa(t,y),u;function f(g){u=g,c.configure(g)}function l(g){s=g,c.update(g);let b=Dn(u,g);O(".date span").textContent=`${g} год`,O(".year").textContent=String(g),i.setAttribute("aria-label",`Стрелка, ${g} год. Сменить год`),O("#landmark").textContent=b.landmark,O("#chapter").textContent=b.story,O("#directions").textContent=b.route,O("#now").textContent=`Сейчас · ${g} год`,O("#detailsYear").textContent=`Ярославль · ${g} год`;for(let[x,w]of a.entries())w.setAttribute("aria-pressed",String(De[x]===g))}function d(g,b=0){c.progress(g),n.hidden=g===void 0;for(let[x,w]of a.entries())w.toggleAttribute("data-pending",De[x]===g);o.textContent=g?`Загружается ${g} год${b?` · ${b}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function m(){t.open||!e.available()||(e.freeze(),d(),t.showModal(),c.show(!_e(s)),_e(s)&&a[De.indexOf(s)].focus({preventScroll:!0}))}function p(){t.open&&(t.close(),d(),e.resume())}function h(){t.open&&(e.cancel(),p())}function y(g){t.open||m(),t.open&&(g===s?h():e.select(g))}for(let[g,b]of a.entries())b.addEventListener("click",()=>y(De[g])),b.addEventListener("keydown",x=>{let w=["ArrowLeft","ArrowUp"].includes(x.code)?-1:["ArrowRight","ArrowDown"].includes(x.code)?1:0;w&&(x.preventDefault(),a[(g+w+a.length)%a.length].focus())});return r.addEventListener("click",m),i.addEventListener("click",m),n.addEventListener("click",h),O("#eraClose").addEventListener("click",h),t.addEventListener("cancel",g=>{g.preventDefault(),h()}),Vo(t,h),document.addEventListener("keydown",g=>{g.ctrlKey||g.metaKey||g.altKey||g.repeat||!e.available()||(g.code==="KeyT"?(g.preventDefault(),t.open?h():m()):/^Digit[123]$/.test(g.code)&&(g.preventDefault(),y(De[Number(g.code.slice(-1))-1])))}),{dialog:t,menu:r,configure:f,update:l,progress:d,select:y,close:p,cancel:h}}function Co(e,t){let n=[];for(let o of e.calendar[t].strelka??[]){let r=e.sites?.[o];if(!r)continue;let i=o.startsWith("demidov-")?[775,371,-32,7]:o.startsWith("tikhon-")?[730,117,-67,8]:o==="volga-rail"?[809,309,14,0]:o==="firewood-1910"?[880,477,45,0]:null;if(!i)continue;let[a,s,c,u]=i;n.push({key:o,name:r.name,view:{x:a,z:s,yaw:c*Te,pitch:u*Te}})}for(let[o,r]of Object.entries(e.gardens??{})){if(t<r.start||t>=r.end)continue;let[i,a,s,c]=r.view;n.push({key:o,name:r.name,view:{x:i,z:a,yaw:s*Te,pitch:c*Te}})}return n}function ja(e,t){let n=new URLSearchParams(t.replace(/^#/,"")),o=n.get("garden"),r=n.get("year");if(!o||!r||!/^\d{4}$/.test(r)||!o.startsWith("green-")||n.getAll("garden").length!==1||n.getAll("year").length!==1)return;let i=Number(r);if(!Pt(i,e))return;let a=Co(e,i).find(s=>s.key===o);if(a)return{year:i,...a}}function Xa(e,t,n,o){if(e.replaceChildren(),e.hidden=!t.length,!t.length)return;let r=document.createElement("h3");r.textContent="Перейти к объекту",e.append(r);for(let[i,{key:a,name:s,view:c}]of t.entries()){let u=document.createElement("div"),f=document.createElement("button");f.type="button",f.dataset.place=a;let l=document.createElement("b");l.textContent=String(i+1),l.setAttribute("aria-hidden","true"),f.append(l,s),f.addEventListener("click",()=>o(c));let d=document.createElement("a");d.textContent="Источники",d.setAttribute("aria-label",`Источники · ${s}, ${n} год`);let m=a.startsWith("green-")?"garden":"object";d.href=`/yaroslavl#${m}=${a}&year=${n}`,d.target="_blank",d.rel="noopener noreferrer",u.append(f,d),e.append(u)}}function Ya(e,t,n,o,r){let i=e.getContext("2d");if(!i)throw new Error("Браузер не поддерживает карту.");let[a,s,c,u]=t.bounds,[f,l,d]=t.cover,m=e.width,p=e.height,h=Math.min((m-46)/(c-a),(p-46)/(u-s)),y=(m-h*(c-a))/2,g=(p-h*(u-s))/2,b=E=>(E-a)*h+y,x=E=>(E-s)*h+g;i.drawImage(n,(a-f)/d+.5,(s-l)/d+.5,(c-a)/d,(u-s)/d,y,g,b(c)-y,x(u)-g);let w=i.getImageData(0,0,m,p),T=w.data;for(let E=0;E<p;E++)for(let D=0;D<m;D++){let P=(E*m+D)*4,M=D<y||m-D<y||E<g||p-E<g,I=me(t.heights,a+(D-y)/h,s+(E-g)/h),_=Math.max(0,Math.min(1,(T[P+1]-T[P]+5)/33)),G=I!==null&&I>3.1&&I<19.7&&I%3<.135?21:0,z=I!==null&&I<=Bt;T[P]=M?239:z?143:241-44*_-G,T[P+1]=M?231:z?182:221-17*_-G,T[P+2]=M?208:z?192:179-25*_-G,T[P+3]=255}i.putImageData(w,0,0),i.save(),i.beginPath(),i.rect(y,g,m-2*y,p-2*g),i.clip();for(let E of t.barriers){if(i.beginPath(),"circle"in E){let[D,P,M]=E.circle;i.arc(b(D),x(P),7+9*M,0,2*Math.PI),i.fillStyle="#74895c87"}else{for(let[D,P]of E.points)i.lineTo(b(D),x(P));i.closePath(),i.fillStyle="#775034"}i.fill()}i.restore(),i.save(),i.setLineDash([14,9]),i.lineWidth=3,i.strokeStyle="#846537",i.strokeRect(y,g,m-2*y,p-2*g),i.restore();let A=(E,D,P,M="left")=>{i.font="520 26px Golos, sans-serif",i.textAlign=M,i.lineWidth=8,i.strokeStyle="#eee6ce",i.lineJoin="round",i.strokeText(E,b(D),x(P)),i.fillStyle="#2a362c",i.fillText(E,b(D),x(P))},k=t.place;if(k){let E=k.landmark;E?A(zn(k),E.x+30,E.z-13):k.chambers&&A(_e(t.year)?Uo[t.year].landmark:zn(k),719,282,"center"),k.belfry&&A("Колокольня",k.belfry.x-9,k.belfry.z+16,"right"),k.chambers&&A("Палаты",740,220,"center")}A("Волга",940,219,"right"),i.fillStyle="#453d2f",i.beginPath(),i.moveTo(65,49),i.lineTo(52,97),i.lineTo(65,88),i.lineTo(78,97),i.closePath(),i.fill(),A("С",a+(65-y)/h,s+(128-g)/h,"center"),i.fillRect(b(a+12),x(u-12),h*50,4),A("50 м",a+37,u-16,"center");for(let[E,{view:D}]of r.entries()){let P=b(D.x),M=x(D.z);if(Math.hypot(P-b(o.x),M-x(o.z))<60){let I=P>b(o.x)?63:-63;i.beginPath(),i.moveTo(P,M),P+=I,i.lineTo(P,M),i.strokeStyle="#215650",i.lineWidth=5,i.stroke()}i.beginPath(),i.arc(P,M,23,0,Math.PI*2),i.lineWidth=5,i.strokeStyle="#fff6e2",i.fillStyle="#215650",i.fill(),i.stroke(),i.fillStyle="#fff6e2",i.font="650 29px Golos, sans-serif",i.textAlign="center",i.fillText(String(E+1),P,M+10)}i.save(),i.translate(b(o.x),x(o.z)),i.rotate(o.yaw),i.beginPath(),i.moveTo(0,-29),i.lineTo(19,18),i.lineTo(0,11),i.lineTo(-19,18),i.closePath(),i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#fff6e2",i.stroke(),i.fillStyle="#a03e2a",i.fill(),i.restore()}function No(e,t,n,o){function r(i,a){let s=e.createShader(i);if(!s)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(s,`#version 300 es
${a}`),e.compileShader(s),e.attachShader(t,s)}finally{e.deleteShader(s)}}return r(e.VERTEX_SHADER,o.vertex),r(e.FRAGMENT_SHADER,o.fragment),e.linkProgram(t),()=>{if(!e.getProgramParameter(t,e.LINK_STATUS)){let i=e.getAttachedShaders(t)?.map(s=>e.getShaderInfoLog(s)).join(`
`),a=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${n}). ${i||a}`)}return t}}function ht(e,t,n){let o=e.createProgram();if(!o)throw new Error("Не удалось создать графическую программу.");try{return No(e,o,t,n)()}catch(r){throw e.deleteProgram(o),r}}var yl=`
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,xl=`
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
}`;function $a(e,t,n){let o=t(ht(e,"finish",{vertex:yl,fragment:"#define AO_TAPS "+(n?6:14)+`
`+xl}),h=>e.deleteProgram(h)),r=t(e.createFramebuffer(),h=>e.deleteFramebuffer(h)),i=t(e.createVertexArray(),h=>e.deleteVertexArray(h)),a=h=>{let y=t(e.createTexture(),g=>e.deleteTexture(g));return e.bindTexture(e.TEXTURE_2D,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),y},s=a(e.LINEAR),c=a(e.NEAREST),u=h=>e.getUniformLocation(o,h);e.useProgram(o),e.uniform1i(u("source"),0),e.uniform1i(u("depth"),1),e.uniform2f(u("planes"),Qt,er);let f=u("sunlight"),l=u("pixel"),d=u("halfView"),m=0,p=0;return{prepare(){let h=e.drawingBufferWidth,y=e.drawingBufferHeight;if(h===m&&y===p)return r;let g=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,r),e.bindTexture(g,s),e.texImage2D(g,0,e.RGBA8,h,y,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,g,s,0),e.bindTexture(g,c),e.texImage2D(g,0,e.DEPTH_COMPONENT24,h,y,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,g,c,0);let b=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!b)throw new Error("Видеопамяти для режима «Ультра» недостаточно.");let x=Math.tan(60*Math.PI/360);return e.useProgram(o),e.uniform2f(d,x*h/y,x),e.uniform2f(l,1/h,1/y),m=h,p=y,r},draw(h,y){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(o);let g=h.clip,b=w=>g[w]*y[0]+g[w+4]*y[1]+g[w+8]*y[2],x=b(3);if(x>.27){let w=.5+.5*b(0)/x,T=.5+.5*b(1)/x,A=Math.max(0,Math.min(1,(.665-Math.max(Math.abs(w-.5),Math.abs(T-.5)))*5.5));e.uniform3f(f,w,T,A)}else e.uniform3f(f,0,0,0);e.bindVertexArray(i),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,s),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,c),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}}}var In=4;function Ka(e,t,n,o){let r=Math.PI*n,i=2*(t+r),a=(e%i+i)%i,s=n+o;if(a<t)return{u:t-a,v:-s,angle:Math.PI};if(a<t+r){let u=(a-t)/n;return{u:-s*Math.sin(u),v:-s*Math.cos(u),angle:Math.PI-u}}if(a<2*t+r)return{u:a-t-r,v:s,angle:0};let c=(a-2*t-r)/n;return{u:t+s*Math.sin(c),v:s*Math.cos(c),angle:-c}}function vl(e,t){if(e===3){let a=Ka(t*1.22+27,43,1.35,0);return{x:747+a.u,z:385.4+a.v,heading:Math.PI/2-a.angle}}let n=e===2,o=Ka(t*1.115+26.65,43,1.62,e===0?.493:-.493),r=n?7.46:o.u-5,i=n?1.64:5.03+o.v;return{x:746.37275+.53427*r+.845313*i,z:353.97836-.845313*r+.53427*i,heading:n?-.264:Math.atan2(.53427,-.845313)-o.angle}}function Za(e,t,n){let o=e%1,r=.53,i=Math.max(0,(o-r)/(1-r)),a=Math.sin(i*Math.PI),s=n*(r*.5-o+i-Math.sin(i*2*Math.PI)/(2*Math.PI)),c=t-.087-.122*a*a,u=Math.min(.83,Math.hypot(s,c)),f=Math.atan2(s,c),l=Math.acos(Math.min(1,u/.833));return[f+l,f-l,.39*a*Math.cos(i*Math.PI),-.28*Math.cos(o*2*Math.PI)]}function Ja(e,t,n){let{x:o,z:r,heading:i}=vl(e,t),a=me(n,o,r);if(a===null)throw new Error("Вне рельефа сада.");let s=[o,a,r,i],c=[.935,1.008,.985,1.038][e];if(e===2){let h=[-.006+.003*Math.sin(1.63*t),.006*Math.cos(t*.73),.061*Math.sin(t*.712),c];return{origin:s,motion:h,left:[.022,-.032,0,0],right:[-.042,-.067,0,0]}}let u=e===3?1.22:1.115,f=e===0?1.134:e===1?1.279:1.341,l=(t*u/f+e*.287)%1,d=-.048-.022*Math.cos(4*Math.PI*l),m=.023*Math.sin(l*2*Math.PI),p=(e===0?.21:e===1?-.22:0)+.129*Math.sin(.94*t+e*.33);return{origin:s,motion:[d,m,p,c],left:Za(l,.92+d,f/c),right:Za(l+.5,.92+d,f/c)}}var Qa=`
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
`;var es=`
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
`,ts=Qa+`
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
}`,rs=`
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
}`;function ns(e,t,n){let o=e.createTexture();if(!o)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,Vr,Cr),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Pe,Ie,e.RGBA,e.UNSIGNED_BYTE,t.data),n&&e.texSubImage2D(e.TEXTURE_2D,0,0,Ie,Vr,Cr-Ie,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o}var Oo=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${Er.join(",")});
const vec4 districtBounds=vec4(${Ro.join(",")});
const vec2 sheets=vec2(${Vr}.,${Cr}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${Pe}.,${Ie}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${Ie}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,os=Oo+`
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
`;var sr=[.157,.19,.075],qo=[.343,.415,.176],_n=[.644,.561,.307],jr=[.245,.175,.113];function Bn(e,t=!1){let n=new ae;for(let o=0;o<(e?11:5);o++){let r=o*2.39996,i=Math.cos(r),a=Math.sin(r),s=.17+.072*(o%6),c=1.04-.105*(o%5),u=(o%3===0?.034:.02)*(e?1:1.66),f=(w,T,A)=>[i*w-a*A,a*w+i*A,T],l=f(.025,-.056,-u),d=f(.025,-.056,u),m=f(s,c,0),p=N(o%7===5?_n:qo,1+o%4*.105);if(!e){n.triangle(l,d,m,sr,R.blade,p);continue}let h=c*(o%3===0?.74:.55),y=.77*u,g=f(s*.35,h,y),b=f(s*.35,h,-y),x=N(p,.8);n.triangle(l,d,g,sr,R.blade,x),n.triangle(g,b,l,x,R.blade,sr),n.triangle(b,g,m,x,R.blade,p);for(let w of[-1,1]){let T=w*.238+.056*Math.sin(o*12),A=[T,-.26,0],k=[T,.27,0],E=w<0?A:k;n.triangle([E[0]+i*u,E[1]+a*u,-.04],[E[0]-i*u,E[1]-a*u,-.04],[E[0]-a*.31,E[1]+i*.24,c*(.39+.22*(o%3))],sr,R.blade,N(p,.93))}}if(t)for(let o of[-1,1]){let r=[o*.17,.07,1.12],i=[o*.22,.086,1.34];n.triangle([-.014,0,0],[.014,0,0],r,sr,R.blade,_n),n.triangle([r[0]-.025,.07,1.07],[r[0]+.025,.07,1.07],i,_n,R.blade),n.triangle([r[0],.05,1.08],[r[0],.1,1.08],i,_n,R.blade)}return n}function is(){let e=new ae;for(let t=0;t<6;t++){let n=Math.sin(2.4*t),o=Math.cos(2.4*t),r=.56+.12*(t%4),i=[0,0,-.08],a=[.6*r*o,.6*r*n,.49],s=[r*o,r*n,.38+t*.095];for(let c of[-1,1]){let u=[a[0]+.138*n*c,a[1]-.138*o*c,.56];e.triangle(i,u,a,sr,R.blade,qo),e.triangle(u,s,a,[.323,.43,.183],R.blade,qo)}}return e}function as(){let e=new ae,t=[.53,.357,.159],n=[-.55,0,.085],o=[-.14,0,.056],r=[.47,.05,.164];for(let i of[-1,1]){let a=[-.093,i*.236,.118+i*.044];e.triangle(n,o,a,jr,R.matte,t),e.triangle(o,a,r,t,R.matte,N(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],jr),e}function ss(){let e=new ae;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,jr,R.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,jr,R.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,jr,R.wood,4),e}function cs(){let e=new ae,t=[.354,.274,.197],n=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,r,i,a,s])=>Array.from({length:7},(c,u)=>{let f=Math.PI*u/6;return[o,r-a*Math.cos(f),i+s*Math.sin(f)]}));for(let o=1;o<n.length;o++)for(let r=1;r<n[o].length;r++){let i=n[o-1],a=n[o];e.quad(i[r-1],a[r-1],a[r],i[r],N(t,.83+.17*Math.sin(r*1.95+o*.48)),R.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,R.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,R.wood,6),e}function ls(){let e=new ae,t=[.487,.436,.371],n=(o,r)=>{let i=o%6,a=Math.PI*i/3,s=r?.331:.524;return[Math.cos(a)*s+(r?.06:0),Math.sin(a)*s,r?.159+.063*(i%3):-.16]};for(let o=0;o<6;o++){let r=n(o,!1),i=n(o+1,!1),a=n(o+1,!0),s=n(o,!0),c=N(t,.92+.09*(o%3));e.triangle(r,i,a,N(t,.48),R.matte,c),e.triangle(a,s,r,c,R.matte,N(t,.48)),e.triangle(s,a,[.06,0,.294],c)}return e}var ze=8,Xr={desktop:43,compact:29};function Un(e,t,n){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n+Ge.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function us(e,t,n,o,r,i=0){let a=[],s=n*ze,c=o*ze,u=r?Xr.compact:Xr.desktop,{data:f,shelter:l,blocked:d}=t,m=i===21?3:i===14||r?10:21;for(let p=s;p<s+ze;p++)for(let h=c;h<c+ze;h++)for(let y=0;y<m;y++){let g=H=>Un(p,h,y*16+H),b=p+g(1),x=h+g(2),w=Ar(b,x);if(w<0||d[w]||f[4*w+3]<65)continue;let T=f[w*4]/255,A=l[w]/255,k=f[4*w+1]/255,E=.51+.24*Math.sin(1.74*b-.58*x+Math.cos(x))+.15*Math.sin(3.13*x+b)+.1*Math.cos(4.7*b-2.6*x),D=g(3),P,M,I,_,V;if(D<T*(.08+1.54*E)*(1-.28*A)){let H=g(4)<.112+.44*A,W=g(5)<.084&&T>.47;P=H?"herb":W?"head":"grass",_=(.022+.267*T*(.28+.72*E)*(.27+1.08*g(6)))*(H?.45:W?1.23:1),M=H?.064+.114*g(7):.124+_*.78+g(7)*.144,I=M*(.6+.58*g(12)),V=H?12:y<3?u*(.75+.25*g(8)):y<10?13.5+7*g(8):8+6*g(8)}else if(y<7&&g(9)<A*(.64+.65*E))P=g(4)<.143?"twig":"leaf",M=P==="twig"?.12+.216*g(5):.055+.079*g(5),I=M*(.78+.21*g(6)),_=M,V=8+6*g(7);else if(y<6&&g(10)<(.104+k*.468)*(1-T*.85)*(.09+1.3*E))P="gravel",M=.023+.106*g(4)**2,I=M*(.48+.38*g(5)),_=M*(.49+.53*g(6)),V=8+5*g(7);else continue;if(V<=i)continue;let G=e.level(b,x);if(G===null||!(G>.35))continue;let z=(.76+g(0)*.435+.081*E)*(1-.21*A);a.push({kind:P,...ut([b,x,G],g(11)*Math.PI*2,[M,I,_],z),range:V})}if(i)return a;for(let[p,h,y]of e.stems){if(p<s||p>=s+ze||h<c||h>=c+ze)continue;let g=Ar(p,h),b=e.level(p,h);if(g<0||f[g*4+3]<65||d[g]&Tt||b===null||!(b>.35))continue;let x=Math.round(p*10),w=Math.round(h*10),T=Un(x,w,0)*Math.PI*2,A=3+Math.floor(Un(x,w,33)*3);for(let k=0;k<A;k++){let E=H=>Un(x,w,k*8+H),D=T+k*2.39996+E(1)*.72,P=y+.24+E(2)*.78,M=p+P*Math.cos(D),I=h+P*Math.sin(D),_=Ar(M,I),V=e.level(M,I);if(_<0||d[_]&Tt||V===null||Math.abs(V-b)>.16)continue;let G=!0;for(let H=1;H<6;H++){let W=H/6,re=p+(M-p)*W,K=h+(I-h)*W,B=e.level(re,K);if(B===null||Math.abs(B-b-(V-b)*W)>.025||d[Ar(re,K)]&Tt){G=!1;break}}if(!G)continue;let z=Math.atan2(V-b,P);a.push({kind:"root",...ut([p,h,b],D,[P,.57+E(3)*.62,.65+E(4)*.39],.91+.28*E(5),z),range:14})}}return a}var wl={post:()=>Mo(!0),postFar:()=>Mo(!1),pole:()=>Eo(!0),poleFar:()=>Eo(!1),portal:()=>Ao(!0),portalFar:()=>Ao(!1),link:ia,cable:aa,grass:()=>Bn(!0),head:()=>Bn(!0,!0),meadow:()=>Bn(!1),herb:is,gravel:ls,leaf:as,twig:ss,root:cs,lamp:sa,lyceum:()=>To(!0),lyceumFar:()=>To(!1)},Nn=`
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
`,fs=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${R.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${R.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,ds=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${R.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${R.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,Vn=11,Go=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(Vn*16);allocated=0;cursor=0;constructor(t,n){this.gl=t;let o=t.createBuffer(),r=t.createBuffer(),i=t.createVertexArray();if(!o||!r||!i)throw t.deleteBuffer(o),t.deleteBuffer(r),t.deleteVertexArray(i),new Error("Unable to allocate square meshes");this.shape=o,this.copies=r,this.vao=i;let a=n.data;this.vertices=a.length/xt,t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW);function s(c,u,f,l=!1){t.enableVertexAttribArray(c),t.vertexAttribPointer(c,u,t.FLOAT,!1,(l?Vn:xt)*4,f*4),l&&t.vertexAttribDivisor(c,1)}s(0,3,0),s(1,3,3),s(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,r),s(3,4,0,!0),s(4,4,4,!0),s(5,3,8,!0),t.bindVertexArray(null)}emit(t,n){if(this.cursor===this.buffer.length){let i=new Float32Array(this.cursor*2);i.set(this.buffer),this.buffer=i}let o=this.buffer,r=this.cursor;o[r]=t.point[0],o[r+1]=t.point[1],o[r+2]=t.point[2],o[r+3]=t.tint,o[r+4]=Math.cos(t.yaw),o[r+5]=Math.sin(t.yaw),o[r+6]=Math.cos(t.pitch),o[r+7]=Math.sin(t.pitch),o[r+8]=t.size[0]*n,o[r+9]=t.size[1]*n,o[r+10]=t.size[2]*n,this.cursor+=Vn}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/Vn),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},Cn=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,n,o,r,i){this.gl=t,this.site={level:n.level,stems:n.stems},this.field=o,this.fixtures=r,this.compact=i}push(t,n,o=1){let r=this.streams.get(t);r||(r=new Go(this.gl,wl[t]()),this.streams.set(t,r)),r.emit(n,o)}detailed(t,n,o){let r=n<o*(this.near.has(t)?1.09:.93);return r?this.near.add(t):this.near.delete(t),r}ground(t){let[n,o,r]=t.eye,i=this.compact?Xr.compact:Xr.desktop,[a,s,c,u]=Er;for(let[l,d]of this.tiles)((d.u-n)**2+(d.v-o)**2>(i+16)**2||r>i+30)&&this.tiles.delete(l);if(n<a-i||o<s-i||n>a+c+i||o>s+u+i||r>i+24)return;let f=ze*.71;for(let l=Math.floor((n-i)/ze);l<=Math.floor((n+i)/ze);l++)for(let d=Math.floor((o-i)/ze);d<=Math.floor((o+i)/ze);d++){let m=(l+.5)*ze,p=(d+.5)*ze;if(m<a-f||p<s-f||m>a+c+f||p>s+u+f||(m-n)**2+(p-o)**2>(i+f)**2)continue;let h=this.site.level(m,p);if(h===null||!t.visible(m,p,h,f+2))continue;let y=l+d*1024,g=Math.hypot(m-n,p-o)-f,b=g>=21?21:g>=14?14:0,x=this.tiles.get(y);(!x||x.floor>b||x.floor<b&&g>b+ze)&&(x={u:m,v:p,floor:b,items:us(this.site,this.field,l,d,this.compact,b)},this.tiles.set(y,x));for(let w=0;w<x.items.length;w++){let T=x.items[w],A=T.point[0],k=T.point[1],E=T.point[2],D=(A-n)**2+(k-o)**2+(E-r)**2;if(D>=T.range*T.range)continue;let P=T.kind==="grass"||T.kind==="head",M=Math.sqrt(D),I=t.pixelsPerMetreAtOne*(P?T.size[2]:T.size[0])/M,_=Math.min(1,(1-M/T.range)*4.5,(I-2.25)*.5);if(_<.02||I*_<.66)continue;let V=T.kind==="root"?T.size[0]+.33:Math.max(T.size[0],T.size[1],1.4*T.size[2]);if(!t.visible(A,k,E,V))continue;let G=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*T.size[2]/10),z=P&&!this.detailed(T,M,G)?"meadow":T.kind;this.push(z,T,_)}}}cast(t=!0){let{posts:n,pole:o,portal:r,spans:i,lamp:a}=this.fixtures;this.push("poleFar",o),a&&this.push("lamp",a),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",r);for(let s of n)this.push("postFar",s);if(t)for(let s of i)for(let c of s.line)this.push("cable",c);return this.flush()}draw(t){let{posts:n,spans:o,pole:r,portal:i}=this.fixtures,[a,s,c]=t.eye,u=(p,h,y,g)=>{let[b,x,w]=p.point;if(!t.visible(b,x,w+g*.8,g))return;let T=Math.hypot(b-a,x-s,w-c);if(T>205)return;let A=Math.min(this.compact?31:48,g*t.pixelsPerMetreAtOne/10);this.push(this.detailed(p,T,A)?h:y,p)};u(r,"pole","poleFar",3.65),this.fixtures.lamp&&u(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&u(this.fixtures.opposite,"lamp","lamp",2.45);let f=this.fixtures.door,[l,d,m]=f.point;t.visible(l,d,m+7,19)&&Math.hypot(l-a,d-s)<148&&this.push(Math.hypot(l-a,d-s)<88?"lyceum":"lyceumFar",f),u(i,"portal","portalFar",3.2);for(let p of n)u(p,"post","postFar",.65);for(let p of o){let[h,y,g]=p.centre;if(!t.visible(h,y,g,2.4))continue;let b=Math.hypot(h-a,y-s,g-c);if(b>105)continue;let x=this.detailed(p,b,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let w of x?p.links:p.line)this.push(x?"link":"cable",w)}return this.ground(t),this.flush()}flush(){let t=0;for(let n of this.streams.values())t+=n.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};var hs={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},it=`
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
`,On=`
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
`,qn=`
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
`,bs=`
// The orthographic volume extends beyond the walk in the sun direction.
// This keeps off-screen occluders and high belfries in the shadow pass.
vec3 lightSpace(vec3 p){
#ifdef BAKED
  vec3 q=p-vec3(620.,18.,196.);
#else
  vec3 q=p-vec3(786.,20.,272.);
#endif
  vec3 r=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,r);
#ifdef BAKED
  return vec3(dot(q,r)/680.,dot(q,up)/585.,-dot(q,sun)/790.);
#else
  return vec3(dot(q,r)/213.,dot(q,up)/175.,-dot(q,sun)/320.);
#endif
}
`,Wo=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,Tl=qn+`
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
}`,Ml=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,Ho=`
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
${bs}
float visibility(vec3 p,vec3 norm){
  float front=max(0.,dot(norm,sun));
  vec3 uvw=.5+.5*lightSpace(p+norm*(.045+.104*(1.-front))+sun*.07);
  float limit=max(max(abs(uvw.x-.5),abs(uvw.y-.5)),abs(uvw.z-.5));
  if(limit>=.5)return 1.;
  // Receiver-plane bias for the broader footprint of the north–south walk.
  // A fixed depth offset on horizontal sand produced stripes at low sun angles.
  vec2 stepSize=.55/vec2(textureSize(wallsTex,0));
#if defined(DETAIL) || defined(BAKED)
  // The grazing angle changes with both the hillside and the light.
  // Account for the depth slope across all four bilinear comparisons.
  vec3 right=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,right);
#ifdef BAKED
  vec2 slope=vec2(dot(norm,right)*1360.,dot(norm,up)*1170.)/(1580.*max(front,.215));
#else
  vec2 slope=vec2(dot(norm,right)*426.,dot(norm,up)*350.)/(640.*max(front,.215));
#endif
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

${es}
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
`,El=`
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
}`,Al=`
#ifdef BAKED
${Ui}
#endif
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
#ifdef BAKED
  pigment=exposedBank(pigment,vec2(p.x,-p.y),local.y,length(n.xz)/max(.2,n.y),vec3(broad.r,mid.g,grit.b));
  dry=mix(dry,1.,tongue(vec2(p.x,-p.y)));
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
}`,ms=`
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
}`,kl=`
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
}`,ps={vertex:`${it+On+qn}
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
 }`,fragment:`${it}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function gs(e){let t=`#define DETAIL
#define GARDEN
`+(e?`#define COARSE
`:"");return{vertex:t+it+On+qn+Wo+ts,fragment:t+it+Ho+rs}}function ys(e,t=!1){let n=(e?`#define DETAIL
`:"")+(t?`#define DATED
#define FIXTURE
#define BAKED
`:"");return{vertex:it+Nn+fs+`
    void main(){
      prepareDetail();
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      gl_Position=clip*vec4(p-eye,1.);
    }`,fragment:n+it+Ho+ds+`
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
    }`}}function xs(e,t,n=!1,o=!1,r=!1,i=!1,a=!1,s=!1){let c=a&&(e==="land"||e==="meadow"),u=(s?`#define BAKED
`:"")+(c?`#define SOBORNAYA
`:"")+(r?`#define DETAIL
`:"")+(i?`#define GARDEN
`:"")+(n?`#define DATED
`:"")+(o?`#define COARSE
`:"");if(e==="mirror")return{...ps,vertex:u+ps.vertex};let f={masonry:El,land:Al,grove:ms,meadow:ms,water:kl,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:u+it+On+Wo+(e==="sky"?Ml:Tl),fragment:u+it+Ho+(c?e==="land"?os:Oo:"")+(t&&e==="land"?`
#define SHARED_MIP
`:"")+f[e]}}function vs(e,t=!1){return{vertex:`#define DATED
`+(t?`#define BAKED
`:"")+it+On+qn+Wo+bs+`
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
`,fragment:it+`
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
`}}var Rl=["surfaceMap","reliefMap","botanyMap","gardenMap"],jo=se.length+1;function Xo(e,t){Rl.forEach((n,o)=>e.uniform1i(e.getUniformLocation(t,n),jo+o))}function ws(e,t,n,o,r){if(n.selection!==t.selection||t.year!==1911)throw new Error("Сад относится к другому выпуску.");let i=o(e.createVertexArray(),B=>e.deleteVertexArray(B));e.bindVertexArray(i);let a=(B,J)=>{let oe=o(e.createBuffer(),te=>e.deleteBuffer(te));return e.bindBuffer(B,oe),e.bufferData(B,J,e.STATIC_DRAW),oe},{mesh:s}=n;a(e.ELEMENT_ARRAY_BUFFER,s.indices);function c(B,J,oe,te,Se){a(e.ARRAY_BUFFER,J),e.enableVertexAttribArray(B),e.vertexAttribPointer(B,oe,te,Se,0,0)}c(0,s.xyz,3,e.FLOAT,!1),c(1,s.normals,4,e.BYTE,!1),c(2,s.paint,4,e.UNSIGNED_BYTE,!0),c(3,s.uv,2,e.UNSIGNED_SHORT,!0);let u=t.heights.district?s.instances.slice():s.instances,f=t.heights.district?go(structuredClone(n.draws),u,t.heights):n.draws,l=a(e.ARRAY_BUFFER,u);for(let B of[4,5])e.enableVertexAttribArray(B),e.vertexAttribDivisor(B,1);let d=o(ht(e,"garden",gs(r)),B=>e.deleteProgram(B));e.useProgram(d);let m=B=>e.getUniformLocation(d,B);Xo(e,d),e.uniform1i(m("mineralTex"),se.indexOf("mineral")),e.uniform3fv(m("sun"),t.sun);let p=m("clip"),h=m("eye"),y=m("time"),g=B=>f.filter(J=>J.pass===B&&J.actor===void 0),b=f.filter(B=>B.actor!==void 0),x=[...g("masonry"),...g("grove"),...g("meadow")],w=m("actor"),T=m("visitorOrigin"),A=m("motion"),k=m("casting"),E=m("leftLeg"),D=m("rightLeg"),P=o(e.createFramebuffer(),B=>e.deleteFramebuffer(B)),M=o(e.createTexture(),B=>e.deleteTexture(B)),I=se.indexOf("reflection"),_=r?256:512,V=_/2;e.activeTexture(e.TEXTURE0+I),e.bindTexture(e.TEXTURE_2D,M),e.texStorage2D(e.TEXTURE_2D,1,e.R8,_,_);for(let B of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,B,e.LINEAR);for(let B of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,B,e.CLAMP_TO_EDGE);e.bindFramebuffer(e.FRAMEBUFFER,P),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,M,0);let G=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!G)throw new Error("Не удалось подготовить тени прохожих.");let z=[],H=new Float32Array(In*4);function W(B,J){e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,l),e.disable(e.CULL_FACE),e.useProgram(d),e.uniformMatrix4fv(p,!1,B.clip),e.uniform3fv(h,B.eye),e.uniform1f(y,J)}function re(B){e.vertexAttribPointer(4,4,e.FLOAT,!1,32,B.offset*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,B.offset*32+16),e.drawElementsInstanced(e.TRIANGLES,B.length,e.UNSIGNED_INT,B.start*4,B.count)}function K(B,J){e.uniform1i(w,B.actor),e.uniform4fv(T,J.origin),e.uniform4fv(A,J.motion),e.uniform4fv(E,J.left),e.uniform4fv(D,J.right),re(B)}return{shadows(B,J){z.length=0,H.fill(-1e4);for(let oe of b){let te=oe.actor,Se=Ja(te,J,t.heights),[Ke,bt,Me]=Se.origin,Xe=Math.hypot(B.eye[0]-Ke,B.eye[2]-Me);Xe>92||Xe<.38||!Ct([Ke-1,bt-.2,Me-4.1,Ke+1,bt+2,Me+.8],B)||(H.set([Ke,Me,.5*(te%2),.5*(te>>1)],te*4),z.push({draw:oe,pose:Se}))}if(!z.length)return 0;W(B,J),e.uniform1i(k,1),e.bindFramebuffer(e.FRAMEBUFFER,P),e.disable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.clearColor(0,0,0,0);for(let{draw:oe,pose:te}of z){let Se=oe.actor;e.viewport(V*(Se%2),V*(Se>>1),V,V),K(oe,te)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),z.length},land(B,J){e.uniform4fv(B,H),e.uniform1i(J,I),e.activeTexture(e.TEXTURE0+I),e.bindTexture(e.TEXTURE_2D,M)},render(B,J){W(B,J),e.uniform1i(k,0);for(let{draw:te,pose:Se}of z)K(te,Se);let oe=z.length;for(let te of x)Ct(te.box,B)&&(te.fade&&Vt(te.box,B.eye)>te.fade*te.fade||(re(te),oe++));return oe}}}function Ts(e,t,n,o,r){let i=ht(e,"тени на площади",{vertex:`precision highp float;
`+Nn+`
    uniform vec3 sun;
    uniform vec4 lightRect;
    void main(){
      vec3 p=mounted();
      float rise=max(0.,p.z-anchor.z);
      vec2 at=vec2(p.x,-p.y)-sun.xz*rise/max(.1,sun.y);
      gl_Position=vec4((at-lightRect.xy)*2./lightRect.zw-1.,0.,1.);
    }`,fragment:`precision highp float;
     out vec4 colour;
     void main(){colour=vec4(0.,0.,0.,.16);}`}),a=e.createFramebuffer();try{if(!a)throw new Error("Не хватило памяти для освещения.");if(e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить тени на площади.");e.viewport(0,0,o.width,o.height),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.colorMask(!1,!1,!1,!0),e.useProgram(i),e.uniform3fv(e.getUniformLocation(i,"sun"),t.sun),e.uniform4fv(e.getUniformLocation(i,"lightRect"),t.lightRect),r.cast(!1)}finally{e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(a),e.useProgram(null),e.deleteProgram(i)}e.activeTexture(e.TEXTURE0+se.indexOf("landlight")),e.bindTexture(e.TEXTURE_2D,n),e.generateMipmap(e.TEXTURE_2D)}function Sl(e,t,n){let o=n>>1,r=(o+1)%3,i=(o+2)%3,a=e.box;return(n%2?t[o]-a[o]:a[o+3]-t[o])>=Math.max(.09,a[r]-t[r],t[r]-a[r+3],a[i]-t[i],t[i]-a[i+3])}function Ms(e,t,n,o,r,i){let a=t.probe;if(!a)return;let s=r?128:192,c=r?1536:2048,u=e.createFramebuffer(),f=e.createRenderbuffer(),l=[];function d(h){let y=ht(e,h?"солнечный свет":"отражения",vs(h,_e(t.year)));l.push(y),e.useProgram(y);let g=b=>e.getUniformLocation(y,b);for(let b of["herbs","grove","cover"]){let x=se.indexOf(b);e.activeTexture(e.TEXTURE0+x),e.bindTexture(e.TEXTURE_2D,n[x]),e.uniform1i(g(`${b}Tex`),x)}return e.uniform3fv(g("sun"),t.sun),e.uniform4fv(g("covering"),o),g}function m(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let p=t.draws.filter(h=>h.pass==="masonry"||h.pass==="land"||h.pass==="grove");try{if(!u||!f)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,u),d(!0);let h=e.TEXTURE_2D,y=n[se.indexOf("walls")];e.activeTexture(e.TEXTURE0+se.indexOf("walls")),e.bindTexture(h,y),e.texStorage2D(h,1,e.DEPTH_COMPONENT24,c,c),e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let k of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(h,k,e.CLAMP_TO_EDGE);for(let k of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(h,k,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,h,y,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),m(),e.viewport(0,0,c,c),e.clear(e.DEPTH_BUFFER_BIT);for(let k of p){let E=k.box;if(t.heights.district){if(k.pass==="land")continue;let[D,P,M,I]=t.bounds;if(E[3]<D-86||E[0]>M+86||E[5]<P-86||E[2]>I+86)continue}else if(E[3]<557||E[0]>1016||E[5]<0||E[2]>610)continue;i(k)}let g=d(!1);e.uniform3fv(g("eye"),a);let b=g("face"),x=g("terrain"),w=e.TEXTURE_CUBE_MAP,T=n[se.indexOf("reflection")];e.activeTexture(e.TEXTURE0+se.indexOf("reflection")),e.bindTexture(w,T),e.texStorage2D(w,1+Math.floor(Math.log2(s)),e.RGBA8,s,s),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let k of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(w,k,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,f),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,s,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,f),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,s,s);let A=p.filter(k=>!k.omitFromProbe&&Vt(k.box,a)<240**2);for(let k=0;k<6;k++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,T,0),m(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(b,k);for(let E of A)Sl(E,a,k)&&(e.uniform1i(x,+(E.pass==="land")),i(E))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(w)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(u),e.deleteRenderbuffer(f);for(let h of l)e.deleteProgram(h)}}function Yo(e){let t=null,n=0;function o(){t&&e.deleteSync(t),t=null}function r(){if(o(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!t)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function i(){if(!t)return!0;let s=e.clientWaitSync(t,0,0);if(s===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(o(),s!==e.ALREADY_SIGNALED&&s!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}async function a(s){let c=t;for(;t===c&&!i();)await qt(s),s.throwIfAborted()}return{mark:r,clear:o,available:i,waitForFrame:a}}var Gn=class{#e=0;#t=0;#r=0;#n=0;#o=0;#i=0;get factor(){return[1,.875,.75,.65625,.5625][this.#e]}reset(){this.#n=this.#t=this.#r=this.#i=0}frame(t,n){let o=1e3/n,r=t-this.#n;if((o!==this.#o||r<=0||r>500)&&this.reset(),this.#o=o,this.#n&&(this.#r+=Math.min(r,4*o),++this.#t>=Math.ceil(n*.65))){let i=this.#r/this.#t/o;i>1.31&&(this.#e=Math.min(4,this.#e+1)),this.#i=i<1.09?this.#i+1:0,this.#i>=6&&(this.#e=Math.max(0,this.#e-1),this.#i=0),this.#t=this.#r=0}this.#n=t}};function Es(e,{instances:t,indices:n,xyz:o,normals:r}){let i=[];if(![0,0,0,0,1,1,1].every((s,c)=>t[c]===s))return i;let a=e.barriers.flatMap(s=>"points"in s&&(s.id===e.place?.landmark?.id||s.id===e.place?.belfry?.id)?[s.points]:[]);for(let s of e.draws){if(s.cull!=="back")continue;let[c,u,f,l,d,m]=s.box;if(!(d-u<8||Math.hypot(l-c,m-f)<12||!a.some(p=>Be(p,(c+l)/2,(f+m)/2,!0)>0)))for(let p=s.start;p+6<=s.start+s.length;p+=3){let h=3*n[p],y=3*n[p+1],g=o[h],b=o[h+2],x=o[h+1],w=o[y],T=o[y+2],A=o[y+1];if(x-A<8)continue;let k=Math.hypot(w-g,T-b);if(k<12)continue;let E=(I,_,V,G)=>{let z=n[p+I];return r[4*z+3]===1&&o[3*z]===_&&o[3*z+1]===V&&o[3*z+2]===G};if(!E(0,g,x,b)||!E(1,w,A,T)||!E(2,g,A,b)||!E(3,w,A,T)||!E(4,g,x,b)||!E(5,w,x,T))continue;let D=.1,P=(w-g)*D/k,M=(T-b)*D/k;i.push([g+P,b+M,w-P,T-M,A+D,x-D])}}return i}function As(e,t,n){return n.length?t.concat(n.filter(([o,r,i,a])=>(e[0]-o)*(a-r)>(e[2]-r)*(i-o))):t}var Pl={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function Rs(e){let t={...Pl};matchMedia("(pointer:coarse)").matches&&(t.powerPreference="low-power"),navigator.vendor?.startsWith("Apple")&&(t.preserveDrawingBuffer=!0);let n=e.getContext("webgl2",t);if(!n)throw new ue("WEBGL2","capabilities");if(n.getParameter(n.MAX_TEXTURE_SIZE)<4096)throw new ue("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);let o=n.getExtension("WEBGL_debug_renderer_info"),r=!!(o&&/swiftshader|llvmpipe|software rasterizer/i.test(n.getParameter(o.UNMASKED_RENDERER_WEBGL))),i=n.getExtension("WEBGL_multi_draw"),a=r?null:n.getExtension("EXT_texture_filter_anisotropic"),s=a&&{name:a.TEXTURE_MAX_ANISOTROPY_EXT,value:Math.min(4,n.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT))};return{canvas:e,gl:n,slow:r,multi:i,aniso:s}}function ks(e){let[t,n,o,r,i]=e;return[t-o/2,n-o/2,1/(r*o),1/(i*o)]}function Ss(e,t,n=new Map,o){let{gl:r,canvas:i,slow:a,multi:s,aniso:c}=e,{mesh:u,images:f,scene:l,square:d}=t,m=!!l.probe,p=m&&_e(l.year),h=matchMedia("(pointer:coarse)").matches,y=[],g=Yo(r);y.push(g.clear);function b(){for(let z of y.splice(0).reverse())z()}function x(z,H,W=y){if(!z)throw new Error("Не хватило графической памяти для квартала.");return W.push(()=>H(z)),z}function w(z,H){let W=x(r.createBuffer(),re=>r.deleteBuffer(re));return r.bindBuffer(z,W),r.bufferData(z,H,r.STATIC_DRAW),W}try{let H=function(v,L,C,q,X){w(r.ARRAY_BUFFER,L),r.enableVertexAttribArray(v),r.vertexAttribPointer(v,C,q,X,0,0)},J=function(v){if(v.offset!==B){B=v.offset;for(let L=0;L<re;L++)r.vertexAttribPointer(L+4,4,r.FLOAT,!1,K,B*K+L*16)}},oe=function(v){J(v),r.drawElementsInstanced(r.TRIANGLES,v.length,r.UNSIGNED_INT,4*v.start,v.count)},bt=function(v,L){let C=v[L],q=L+1;if(s){for(;q<v.length&&v[q].offset===C.offset&&v[q].cull===C.cull;)q++;if(q>L+1){J(C);for(let X=L;X<q;X++){let Y=v[X];te[X-L]=Y.length,Se[X-L]=4*Y.start,Ke[X-L]=Y.count}return s.multiDrawElementsInstancedWEBGL(r.TRIANGLES,te,0,r.UNSIGNED_INT,Se,0,Ke,0,q-L),q}}return oe(C),q},Ee=function(v){if(!Ce)return;let L=Y=>r.getUniformLocation(v,Y);r.useProgram(v),r.uniform3fv(L("sun"),l.sun),r.uniform4fv(L("lightRect"),l.lightRect),r.uniform1i(L("landlightTex"),se.indexOf("landlight")),r.uniform1i(L("wallsTex"),se.indexOf("walls"));let C=L("eye"),q=L("clip"),X=[0,0,0,0,0,0];return Y=>(r.useProgram(v),r.disable(r.CULL_FACE),r.uniform3fv(C,Y.eye),r.uniformMatrix4fv(q,!1,Y.clip),Ce.draw({eye:[Y.eye[0],-Y.eye[2],Y.eye[1]],pixelsPerMetreAtOne:r.drawingBufferHeight/(2*tr),visible(fe,Q,ee,ie){return X[0]=fe-ie,X[1]=ee-ie,X[2]=-Q-ie,X[3]=fe+ie,X[4]=ee+ie,X[5]=-Q+ie,Ct(X,Y)}}))},lr=function(v,L,C){let q=Q=>r.deleteProgram(Q),X=(Q,ee)=>{if(!C)return()=>x(ht(r,Q,ee),q);let ie=x(r.createProgram(),q,C);return No(r,ie,Q,ee)},Y=["mirror",...mr].map(Q=>({pass:Q,ready:X(Q,xs(Q,a,m,h,v,L,!!Rt,p))})),fe=Ce&&X("square",ys(v,m));return()=>({steps:Y.map(({pass:ee,ready:ie})=>{let j=ie(),ne=Qe=>r.getUniformLocation(j,Qe);return r.useProgram(j),se.forEach((Qe,pe)=>{r.uniform1i(ne(`${Qe}Tex`),pe)}),r.uniform1i(ne("mirrorTex"),se.length),Rt&&r.uniform1i(ne("squareMap"),se.length),v&&Xo(r,j),r.uniform3fv(ne("sun"),l.sun),r.uniform4fv(ne("lightRect"),l.lightRect),r.uniform4fv(ne("covering"),ks(l.cover)),{pass:ee,program:j,hasMirror:ne("hasMirror"),clip:ne("clip"),eye:ne("eye"),forward:ne("forwardAxis"),up:ne("upAxis"),right:ne("rightAxis"),time:ne("time"),soot:ne("soot"),regions:ne("visitorTile[0]"),silhouettes:ne("silhouettes")}}),drawSquare:fe&&Ee(fe())})},Je=function(v,L){let C=v.maps.map((Y,fe)=>{let Q=fe===v.maps.length-1,ee=Q?se.indexOf("clouds"):jo+fe,ie=x(r.createTexture(),ne=>r.deleteTexture(ne),L);r.activeTexture(r.TEXTURE0+ee);let j=r.TEXTURE_2D;return r.bindTexture(j,ie),r.texImage2D(j,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,Y),r.texParameteri(j,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(j,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(j,r.TEXTURE_WRAP_S,Q?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(j,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.generateMipmap(j),c&&fe<2&&r.texParameterf(j,c.name,c.value),{unit:ee,texture:ie}}),q=v.garden,X=lr(!0,!!q,L);return()=>{let Y=q&&ws(r,l,q,x,h),fe=q?.skip,Q=fe?l.draws.filter(ee=>!fe.has(ee.offset)||ee.pass!=="masonry"&&ee.pass!=="grove"):l.draws;return{textures:C,draws:Q,drawGarden:Y,post:$a(r,x,h),...X()}}},Ne=function(){Ze=!1,Ye=void 0,r.bindFramebuffer(r.FRAMEBUFFER,null);for(let v of y.splice(Wt).reverse())v();r.getError()},Ht=function(v){let L=v();St(),Ye=L,Ze=!0},St=function(){r.finish();let v=r.getError();if(v!==r.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${v}.`)},fr=function(v,L){let C=Hi(v,i.width/i.height),q=Ze?Ye:void 0,X=q?.steps??$r,Y=q?.post.prepare()??null,fe=ji(q?.draws??l.draws,C,As(C.eye,jt,Kr)),Q=fe.mirror.length>0;r.disable(r.CULL_FACE);let ee=!1;for(let[j,ne]of Me.entries())r.activeTexture(r.TEXTURE0+j),r.bindTexture(m&&se[j]==="reflection"?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,ne);r.activeTexture(r.TEXTURE0+se.length),r.bindTexture(r.TEXTURE_2D,Le),q?.textures.forEach(({texture:j,unit:ne})=>{r.activeTexture(r.TEXTURE0+ne),r.bindTexture(r.TEXTURE_2D,j)});let ie=q?.drawGarden?.shadows(C,L)??0;r.bindVertexArray(z),r.bindBuffer(r.ARRAY_BUFFER,W),B=-1;for(let j of X){j.pass==="mirror"&&Q&&(r.bindFramebuffer(r.FRAMEBUFFER,Xe),r.viewport(0,0,Nt.width,Nt.height),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT)),j.pass===mr[0]&&(r.bindFramebuffer(r.FRAMEBUFFER,Y),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT));let ne=fe[j.pass];if(!ne.length)continue;Rt&&(j.pass==="land"||j.pass==="meadow"||j.pass==="water")&&(r.activeTexture(r.TEXTURE0+se.length),r.bindTexture(r.TEXTURE_2D,j.pass==="water"?Le:Rt)),r.useProgram(j.program),j.pass==="land"&&q?.drawGarden?.land(j.regions,j.silhouettes),j.hasMirror&&r.uniform1i(j.hasMirror,Number(Q)),r.uniform3fv(j.eye,C.eye),r.uniformMatrix4fv(j.clip,!1,C.clip),r.uniform3fv(j.forward,C.forward),r.uniform3fv(j.up,C.up),r.uniform3fv(j.right,C.right),r.uniform1f(j.time,L);let Qe=-1;for(let pe=0;pe<ne.length;){let at=ne[pe];j.soot&&Qe!==(at.soot??0)&&(Qe=at.soot??0,r.uniform1f(j.soot,Qe));let gt=at.cull==="back";ee!==gt&&(gt?r.enable(r.CULL_FACE):r.disable(r.CULL_FACE),ee=gt),pe=bt(ne,pe),ie++}}return q?.drawGarden&&(ie+=q.drawGarden.render(C,L)),ie+=(q?.drawSquare??ge)?.(C)??0,q&&(q.post.draw(C,l.sun),ie++),g.mark(),ie};var T=H,A=J,k=oe,E=bt,D=Ee,P=lr,M=Je,I=Ne,_=Ht,V=St,G=fr;let z=x(r.createVertexArray(),v=>r.deleteVertexArray(v));r.bindVertexArray(z),w(r.ELEMENT_ARRAY_BUFFER,u.indices),H(0,u.xyz,3,r.FLOAT,!1),H(1,u.normals,4,r.BYTE,!1),H(2,u.paint,4,r.UNSIGNED_BYTE,!0),H(3,u.uv,2,r.UNSIGNED_SHORT,!0);let W=w(r.ARRAY_BUFFER,u.instances),re=m&&!p?4:2,K=re*16,B=-1;for(let v=4;v<4+re;v++)r.enableVertexAttribArray(v),r.vertexAttribDivisor(v,1);r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1);let te=new Int32Array(l.draws.length),Se=new Int32Array(l.draws.length),Ke=new Int32Array(l.draws.length),Me=se.map((v,L)=>{let C=hs[v],q=!Lt(v),X=q?n.get(v):void 0,Y=X?.texture??r.createTexture();if(!Y)throw new Error("Не хватило памяти для материалов квартала.");let fe=X??{texture:Y,users:0};if(q&&!X&&n.set(v,fe),fe.users++,y.push(()=>{--fe.users===0&&(q&&n.delete(v),r.deleteTexture(Y))}),X||m&&(v==="reflection"||v==="walls"))return Y;let Q=f[v];if(!Q)throw new Error("Пропущен материал квартала.");let ee=r.TEXTURE_2D;return r.activeTexture(r.TEXTURE0+L),r.bindTexture(ee,Y),v==="walls"?r.texImage2D(ee,0,r.RG8,r.RG,r.UNSIGNED_BYTE,Q):r.texImage2D(ee,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,Q),r.texParameteri(ee,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(ee,r.TEXTURE_MIN_FILTER,C.mips?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(ee,r.TEXTURE_WRAP_S,C.repeat||v==="clouds"||v==="reflection"?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(ee,r.TEXTURE_WRAP_T,C.repeat?r.REPEAT:r.CLAMP_TO_EDGE),C.mips&&!(d&&v==="landlight")&&r.generateMipmap(ee),c&&(v==="soil"||v==="grass")&&r.texParameterf(ee,c.name,c.value),Y}),Xe=x(r.createFramebuffer(),v=>r.deleteFramebuffer(v)),Le=x(r.createTexture(),v=>r.deleteTexture(v)),cr=x(r.createRenderbuffer(),v=>r.deleteRenderbuffer(v));r.bindFramebuffer(r.FRAMEBUFFER,Xe),r.activeTexture(r.TEXTURE0+se.length),r.bindTexture(r.TEXTURE_2D,Le),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,Nt.width,Nt.height);for(let v of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,v,r.CLAMP_TO_EDGE);for(let v of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,v,r.LINEAR);if(r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Le,0),r.bindRenderbuffer(r.RENDERBUFFER,cr),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,Nt.width,Nt.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,cr),r.bindRenderbuffer(r.RENDERBUFFER,null),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");r.bindFramebuffer(r.FRAMEBUFFER,null);let Rt=d&&x(ns(r,d.field,l.paving),v=>r.deleteTexture(v)),Ce=d&&x(new Cn(r,d.terrain,d.field,d.fixtures,h),v=>v.dispose()),{steps:$r,drawSquare:ge}=lr(!1,!1)();Ce&&Ts(r,l,Me[se.indexOf("landlight")],f.landlight,Ce);let Wt=y.length,Ye,Ze=!1;async function ur(v,L){if(Ye)return;let C=[];try{let q=Je(v,L?C:void 0);if(L){let X=Yo(r);try{X.mark(),await X.waitForFrame(L),L.throwIfAborted()}finally{X.clear()}y.push(...C),C.length=0}Ht(q)}catch(q){throw L?.aborted||Ne(),q}finally{for(let q of C.reverse())q()}}r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.disable(r.CULL_FACE),r.cullFace(r.BACK),r.frontFace(r.CCW),r.disable(r.BLEND),r.clearColor(0,0,0,0),m&&(r.bindVertexArray(z),r.bindBuffer(r.ARRAY_BUFFER,W),Ms(r,l,Me,ks(l.cover),h,oe));let jt=l.barriers.flatMap(v=>"points"in v&&v.opaque?v.opaque:[]),Kr=d?Es(l,u):[];return o&&Ht(Je(o)),{render:fr,dispose:b,finish:St,available:g.available,waitForFrame:g.waitForFrame,install:ur,detailed:()=>!!Ye,discardDetail:Ne,setQuality(v){Ze=v&&!!Ye}}}catch(z){throw b(),z}}function Ko(e){e.draw.dispose(),e.cover.close()}function At(e,t){let n=$i(e,t);if(n.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:n.world,message:n.kind==="moved"?Ga(n.reason,n.world):""}}function Ll(e,t,n,o,r){if(n&&n.world!==o.world)return{...At(e,n),restored:!0};let i=At(e,pn(r)).world;if(n){if(gn(n,i))return{world:new Dr(e,{...n,deck:n.support===$t}),message:"",restored:!0};if(t?.previous){let{heights:a,bounds:s,barriers:c}=t.previous;if(gn(n,{year:e.year,ground:new Mt(a,s,c)}))return{...At(e,n),restored:!0}}if(t&&gn(n,{year:e.year,ground:new Mt(e.heights,e.bounds,t.surveyed)}))return{...At(e,n),restored:!0}}return{world:i,message:n?"Сохранённая позиция недоступна. Вы у начала маршрута.":"",restored:!1}}function Ps(e,t){let n=new Map,o=new Pn,{canvas:r,slow:i}=e;async function a(s,c,u,f){let l=await qa(t,s,c,u,m=>n.has(m),o),d;try{c.throwIfAborted();let{world:m,message:p,restored:h}=f(l.scene,l.square);u(87);try{d=Ss(e,l,n)}catch(y){throw Oe(y,"RENDER","gpu")}return{visit:{world:m,draw:d,scene:l.scene,cover:Na(l),slow:i},message:p,restored:h}}catch(m){d?.dispose();for(let p of Object.values(l.images))p.close();throw m}}return{initial(s,c,u){return a(s?.year??yt,c,u,(f,l)=>Ll(f,l,s,t,r.clientWidth/r.clientHeight))},change(s,c,u,f){return a(s,u,f,l=>At(l,c))}}}var Ls=["ultra-surface.webp","ultra-nrm.webp"],Fs=["ultra-botany.webp","ultra-light.webp"],zs="ultra-garden.bin.gz",Zo="garden.mp3",$m=[...Ls,...Fs,"ultra-sky.webp",zs,Zo];function Fl(e){F(e.byteLength>=24,"длина файла сада");let t=4+new DataView(e).getUint32(0,!0);F(t>4&&t<256*1024&&t+16<e.byteLength,"таблица сада");let n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t-4)));F(n&&Array.isArray(n.skip)&&n.skip.length<=128&&n.skip.every(i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0)&&typeof n.selection=="string"&&/^[a-f0-9]{64}$/.test(n.selection)&&Array.isArray(n.draws)&&n.draws.length>0&&n.draws.length<=2048&&n.draws.every(i=>Xt(i)&&(!("actor"in i)||typeof i.actor=="number"&&Number.isInteger(i.actor)&&i.actor>=0&&i.actor<In&&i.count===1)&&(!("fade"in i)||typeof i.fade=="number"&&i.fade>=1&&i.fade<=54)),"группы сада");let o=e.slice(t);return{mesh:Yt(o,{draws:n.draws,byteLength:o.byteLength}),skip:new Set(n.skip),draws:n.draws,selection:n.selection}}async function Wn(e,t){let n=U[e],o=await Ln(e,n.sha256,n.bytes,t);return ft(o,n,e)}async function Ds(e,t){let n=new AbortController,o=AbortSignal.any([t,n.signal]),r=[],i=[...Ls,...e===1911?Fs:[],"ultra-sky.webp"];async function a(u,f){let l=new Blob([await Wn(u,o)],{type:"image/webp"}),d=await createImageBitmap(l,{premultiplyAlpha:u==="ultra-botany.webp"?"premultiply":"none",colorSpaceConversion:"none"}),m=u==="ultra-sky.webp";if(o.aborted||d.width!==(m?4096:2048)||d.height!==(m?1024:2048))throw d.close(),o.throwIfAborted(),new Error("Неверный размер карты детализации.");r[f]=d}let s={maps:r};async function c(){if(e===1911){let u=await Wn(zs,o),f=await or(u,12*1024*1024);o.throwIfAborted(),s.garden=Fl(f)}}try{return await Promise.all([...i.map(a),c()]),o.throwIfAborted(),s}catch(u){throw n.abort(),r.forEach(f=>f.close()),u}}var Is="yaroslavl-walk.graphics.v1";function zl(){let e=new URLSearchParams(location.search).get("quality");if(e==="ultra"||e==="standard")return e==="ultra";try{let t=localStorage.getItem(Is);if(t)return t==="ultra"}catch{}return!1}function _s(e,t){let n=zl(),o=!1,r=null;function i(){e.setAttribute("aria-pressed",String(o)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем детальные материалы…":o?"Вернуть обычную графику (U)":"Включить улучшенную графику (U)"}function a(){r?.controller.abort(),r?.frameSettled?.(),r=null,i()}function s(l,d){l.draw.setQuality(d),t.paint(l)}function c(l){o=n=!1;try{l.draw.detailed()&&l.draw.discardDetail(),s(l,!1),l.draw.finish(),t.report("Не удалось включить «Ультра». Обычная графика доступна.")}catch(d){t.failed(d)}i()}async function u(l=t.current(),d=!1){if(a(),!l||!n&&!l.draw.detailed())return;let m={controller:new AbortController};try{if(n&&!l.draw.detailed()){r=m,i();let y=AbortSignal.any([m.controller.signal,AbortSignal.timeout(45e3)]),g=d?new Promise(x=>{m.frameSettled=x}):void 0,b=await Ds(l.world.year,y).finally(()=>g);try{if(d&&await qt(y),y.throwIfAborted(),t.current()?.draw!==l.draw)return;await l.draw.install(b,d?y:void 0)}finally{b.maps.forEach(x=>x.close())}}let p=t.current();if(m.controller.signal.aborted||!p||p.draw!==l.draw)return;let h=n;if(s(p,h),d&&(m.confirming=!0,await p.draw.waitForFrame(m.controller.signal)),m.controller.signal.aborted||t.current()?.draw!==l.draw)return;p.draw.finish(),o=h}catch{let p=t.current();!m.controller.signal.aborted&&p&&p.draw===l.draw&&c(p)}finally{r===m&&(r=null),i()}}function f(){if(t.current()){n=!n;try{localStorage.setItem(Is,n?"ultra":"standard")}catch{}u()}}return e.addEventListener("click",f),{toggle:f,active:()=>o,confirming:()=>!!r?.confirming,recover(l){return!o&&!r?.confirming||!l.draw.detailed()||t.current()?.draw!==l.draw?!1:(a(),o=n=!1,l.draw.discardDetail(),i(),t.report("Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой."),!0)},reset(l=!1){a(),l&&(n=!1),o=!1,i()},prepare(l){n&&u(l,!0)},enter(){if(r?.frameSettled){r.frameSettled(),r.frameSettled=void 0;return}a(),o=!1,i(),n&&u()}}}var Yr=[[775,379],[765,378],[766,366],[753.45,359.15]];var Bs=32,Gt=128;function Hn(e){let t=1-e,n=o=>t*t*t*Yr[0][o]+3*t*t*e*Yr[1][o]+3*t*e*e*Yr[2][o]+e*e*e*Yr[3][o];return{x:n(0),z:n(1)}}var kt=[0];for(let e=1;e<=Gt;e++){let t=Hn((e-1)/Gt),n=Hn(e/Gt);kt.push(kt[e-1]+Math.hypot(t.x-n.x,t.z-n.z))}var Il=kt[Gt];function _l(e,t,n){let o=Math.max(0,Math.min(1,(e-t)/(n-t)));return o*o*(3-2*o)}function Bl(e){let o=Math.max(0,Math.min(21.6,e-.7)),r=21.6-1.4,i=o<1.4?o*o/(2*1.4):o>r?r-(21.6-o)**2/(2*1.4):o-1.4*.5;return Il*i/r}function Jo(e){let t=Bl(e),n=1;for(;n<Gt&&kt[n]<t;)n++;let o=(t-kt[n-1])/(kt[n]-kt[n-1]),r=(s,c)=>_l(e,s,c),i=-52-47*r(.45,4.72)+50*r(4.72,9.3)+13*r(9.3,13.2)-18*r(13.2,21.8)-151*r(23.1,31.25),a=8.5+5*r(.25,2.1)-23*r(2.1,5.1)+24*r(5.1,9.8)-5*r(9.8,13.4)+27*r(13.4,22.7)-35*r(23,28.5);return{...Hn((n-1+o)/Gt),yaw:Math.atan2(Math.sin(i*Te),Math.cos(i*Te)),pitch:a*Te}}var jn=class{#e=0;advance(t,n){let o=Math.max(0,Math.min(n,yo));if(!o)return!0;this.#e=Math.min(Bs,this.#e+o);let r=Jo(this.#e),i=t.pose,a=(r.x-i.x)/(o*hn),s=(r.z-i.z)/(o*hn),c=Math.cos(i.yaw),u=Math.sin(i.yaw);t.step({side:a*c+s*u,straight:a*u-s*c,turn:0,tilt:0},o),t.look(r.yaw-i.yaw,r.pitch-i.pitch);let f=t.pose;return Math.hypot(f.x-r.x,f.z-r.z)<.025&&this.#e<Bs}},Ul=kt.map((e,t)=>Hn(t/Gt));function Us(e,t){return Ul.some(n=>(n.x-e)**2+(n.z-t)**2<.46)}var Vs=32,Cs={walk:.755,run:1.45};function Vl(e,t){if(t.duration<37.95||t.duration>38.1)throw new Error("Неверная длина звуковой дорожки.");let n=e.createGain();n.gain.value=0,n.connect(e.destination);let o=e.createBufferSource();o.buffer=t,o.loop=!0,o.loopEnd=Vs,o.connect(n),o.start();let r=0;return{active(i,a=e.currentTime){n.gain.cancelScheduledValues(a),n.gain.setTargetAtTime(i?.82:0,a,i?.12:.025)},footstep(i,a=e.currentTime){let s=e.createBufferSource(),c=e.createBiquadFilter(),u=e.createGain(),f=e.createStereoPanner(),l=(r*7+1)%11;s.buffer=t,s.playbackRate.value=.93+.121*(r*23%17)/17,f.pan.value=r%2?.115:-.115,c.type="lowpass",c.frequency.value=i?1260:8900,c.Q.value=.36,u.gain.value=(i?.235:.39)*(.87+r*5%9*.026),s.connect(c).connect(f).connect(u).connect(n),s.start(a,Vs+.5+l*.5,.435),r++}}}function Cl(e,t,n){let{x:o,z:r}=t.world.pose;if(n&&t.world.year===1911&&Us(o,r))return!1;let[i,a,s]=t.scene.cover;e.drawImage(t.cover,Math.round((o-i)/s),Math.round((r-a)/s),1,1,0,0,1,1);let[c,u]=e.getImageData(0,0,1,1).data;return u>c+2}function Ns(e,t){let n,o,r,i=null,a=!1,s=!1,c=0;function u(){e.setAttribute("aria-pressed",String(s)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем звуки сада…":s?"Выключить звук (V)":"Включить звуки прогулки (V)",o?.active(s&&a)}async function f(){if(r||s){r?.abort(),r=void 0,s=!1,u();return}let l=new AbortController;r=l,u();try{if(n??=new AudioContext,await n.resume(),l.signal.throwIfAborted(),!o){let d=AbortSignal.any([l.signal,AbortSignal.timeout(3e4)]),m=await Wn(Zo,d),p=await n.decodeAudioData(m);d.throwIfAborted();let h=document.createElement("canvas");h.width=h.height=1,i=h.getContext("2d",{willReadFrequently:!0}),o=Vl(n,p)}s=!0}catch{l.signal.aborted||t("Звук недоступен. Прогулку можно продолжить без звука.")}finally{r===l&&(r=void 0,u())}}return e.addEventListener("click",()=>{f()}),{toggle:f,play(l){a=l,c=0,o?.active(a&&s)},walk(l,d,m,p){!s||!a||!o||d<=0||d>Cs[m]||(c+=d/Cs[m],!(c<1)&&(c-=1,o.footstep(!!i&&Cl(i,l,p))))}}}var Os=45e3,qs="#lyceum-1911",Gs="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function Ve(e,t){e.textContent!==t&&(e.textContent=t),e.hidden=t.length===0}function Nl(e,t,n,o){let r=e.clientWidth||1,i=e.clientHeight||1,a=matchMedia("(pointer:coarse)").matches,s=t?n?512*288:a?1280*720:1920*1080:n||a?1920*1080:2880*1620,c=Math.min(4096/Math.max(r,i),Math.sqrt(s/(r*i)),Math.max(1,devicePixelRatio)*(t?1:1.55)),u=Math.max(1,Math.round(r*c*o)),f=Math.max(1,Math.round(i*c*o));e.width!==u&&(e.width=u),e.height!==f&&(e.height=f)}function Ws(){let e=ri("yaroslavl-walk"),t=!1,n="capabilities",o=O("#view"),r=O("#details"),i=O("#progress"),a=O("#begin"),s=O("#screen"),c=O("#hint"),u=O("#notice"),f=O("#needle"),l=O("#menu"),d=O("#top"),m=O("#commands"),p=O("#walk"),h=O("#retry"),y=O("#feedback"),g=O("#again"),b=null,x,w,T,A=!1,k=!0,E=!1,D=0,P=0,M="loading",I=0,_=0,V=0,G=-1e4,z=0,H=!1,W=!1,re=!1,K=null,B="",J=!1,oe=new Gn,te=matchMedia("(pointer:coarse)"),Se=0,Ke=matchMedia("(prefers-reduced-motion: reduce)"),bt=O("#tour"),Me,Xe=Ns(O("#sound"),Ee),Le=_s(O("#quality"),{current:()=>b?.current,paint:v=>Je(v,H&&M==="walking"),failed:Ne,report:Ee});function cr(v){bt.hidden=v!==1911,Me=void 0,Le.enter()}function Rt(){return M==="walking"&&!r.open&&!ge.dialog.open&&b?b.current.world:null}function Ce(){!b||!w||(w.save(b.current.world)||Ve(O("#storage"),Gs),E=!1,D=performance.now())}function Ee(v,L){clearTimeout(P),T=L,g.hidden=!L,O("#feedback-check").hidden=!L,y.hidden=!v,O("#message").textContent=v,v&&!L&&(P=window.setTimeout(()=>Ee(""),7600))}function lr(){Xe.play(!1),Ye.clear(),cancelAnimationFrame(I),I=0,Ve(c,""),Ve(u,""),M==="walking"&&Ce(),Ee("")}function $r(){if(b){if(M!=="walking"){ge.menu.focus({preventScroll:!0});return}Xe.play(!0),o.focus({preventScroll:!0}),_=performance.now(),oe.reset(),Se=0,G=-1e4,re=H,W=!1,H=!1,Ve(u,b.current.world.notice),I=requestAnimationFrame(Ht)}}let ge=Ha({available:()=>!!b&&!r.open,freeze:lr,select(v){b&&b.pending!==v&&(ge.progress(v),b.select(v))},cancel:()=>b?.cancel(),resume:$r});function Wt(v){Ve(c,v),z=performance.now()+4900}let Ye=ta(o,O("#joystick"),O("#run"),{active:Rt,pause:St,map:()=>jt(!0),hint:Wt});function Ze(v){let L=v==="walking";M=v,document.body.dataset.mode=v,l.hidden=d.hidden=m.hidden=L,p.hidden=!L,O("#actions").hidden=v!=="ready"&&v!=="paused",O("#failure").hidden=v!=="error",O("#loading").hidden=v!=="loading",O("#begin span").textContent=v==="paused"||A?"Продолжить":"Начать прогулку",ge.menu.disabled=v==="loading"||v==="error",O("#about").hidden=v==="loading"||v==="error",o.tabIndex=L?0:-1,L||(Xe.play(!1),Ye.clear(),Ve(u,""),Ve(c,""),cancelAnimationFrame(I),I=0)}function Je(v,L){Nl(o,L,v.slow,L&&Le.active()&&!v.slow?oe.factor:1);let C=v.world.pose;try{v.draw.render(C,V)}catch(q){if(J||!Le.recover(v))throw q;v.draw.render(C,V),v.draw.finish()}f.style.transform=`rotate(${-C.yaw}rad)`,M==="walking"&&Ve(u,v.world.notice)}function Ne(v){Le.reset(J),Me=void 0,K?.abort(),K=null,b?.dispose(),b=null,ge.close(),Ee(""),r.open&&r.close(),Ze("error");let L=Oe(v,n==="fetch"||n==="manifest"?"DATA":"RENDER",n);t=L.code==="HTTP_410",h.textContent=t?"Обновить страницу":"Повторить",O("#reason").textContent=e.fail(L),h.focus({preventScroll:!0})}function Ht(v){I=0;let L=b?.current;if(!(!L||!Rt()))try{let C=Math.max(0,(v-_)/1e3);_=v;let q=L.world.pose,X=Ye.advance(L.world,C),Y=X.moving;Me&&(Y?(Me=void 0,Ve(c,"")):(Me.advance(L.world,C)||(Me=void 0,Wt("Теперь можно идти в любую сторону")),Y=!0));let fe=L.world.pose;Xe.walk(L,Math.hypot(fe.x-q.x,fe.z-q.z),X.gait,Le.active()),Y&&(!y.hidden&&!T&&Ee(""),G=v,W=!0,E=!0),E&&(v-G>400||v-D>=2e3)&&Ce();let Q=W||v-G<(L.slow?620:190),ee=!L.slow&&!Ke.matches&&(L.world.pose.x>780||Le.active());!Ke.matches&&(!L.slow||Q)&&(V+=Math.min(.24,C)),z<v&&!c.hidden&&Ve(c,""),re||=Y||Q!==H||ee;let ie=Le.active()&&!L.slow,j=te.matches||!Q?30:60,ne=!ie||!ee||Q&&!H||v-Se>=1e3/j-1.6;re&&ne&&!Le.confirming()&&L.draw.available()&&(ie&&(Q||ee)&&oe.frame(v,j),Se=v,Je(L,Q||ee),W=!1,H=Q,re=!1),I=requestAnimationFrame(Ht)}catch(C){Ne(C)}}function ur(){if(!b||M!=="ready"&&M!=="paused"||r.open||ge.dialog.open)return;let v=M==="ready";Ye.clear(),k=!1,Ce(),v&&B&&B===location.hash&&(history.replaceState(null,"",location.pathname+location.search),B=""),Ze("walking"),$r(),v&&!Me&&Wt(matchMedia("(pointer:coarse)").matches?"Слева — движение, справа — обзор":"Щёлкните по сцене для обзора мышью")}function St(){ge.cancel();let v=b?.current;if(!(M!=="walking"||!v)){Ce(),Ze("paused"),a.focus({preventScroll:!0});try{Je(v,!1)}catch(L){Ne(L)}}}function jt(v){if(!b||r.open||ge.dialog.open)return;St();let L=b?.current;if(L){if(O("#history").hidden=v,O("#district").hidden=!v,O("#dialogTitle").textContent=v?"Карта квартала":"О реконструкции",v){let C=Co(x,L.world.year),q=O("#mapStatus");Ve(q,""),Ya(O("#plan"),L.scene,L.cover,L.world.pose,C),Xa(O("#stops"),C,L.world.year,X=>{if(!(!r.open||!b||b.current!==L))try{let Y=At(L.scene,X);if(!b.reposition(Y.world)){Ve(q,"Не удалось показать это место. Вы остались в прежней точке.");return}Me=void 0,r.close(),ur(),Ee(Y.message)}catch(Y){Ne(Y)}})}r.showModal(),r.scrollTop=0}}async function Kr(){if(K||b)return;if(J){O("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),n="capabilities";let v=new AbortController;K=v,Ze("loading"),i.value=0;let L=window.setTimeout(()=>v.abort(new DOMException("timeout","TimeoutError")),Os),C=null;try{let q=Rs(o);n="manifest",e.stage(n);let X=await Oa(v.signal);v.signal.throwIfAborted(),x=X,ge.configure(X),w=new bn(X);let Y=w.read();Ve(O("#storage"),Y.kind==="unavailable"?Gs:"");let fe=location.hash===qs,Q=!fe&&Y.kind==="candidate"?Y.data:void 0,ee=Ps(q,X);i.value=7;let ie=ko(location.hash)??ja(X,location.hash);B=ie||fe?location.hash:"";let j=pe=>{K===v&&(i.value=pe)};n="fetch",e.scene(ie?.year??Q?.year??yt,!ie&&!!Q);let ne=ie?await ee.change(ie.year,ie.view,v.signal,j):await ee.initial(Q,v.signal,j);C=ne.visit,v.signal.throwIfAborted(),A=!!ne.restored,k=!ie&&!A,n="firstFrame",e.stage(n),Je(C,!1);let Qe=rt(C.world.year);Qe?Le.prepare(C):C.draw.finish(),i.value=96,await document.fonts.ready;do await qt(v.signal),v.signal.throwIfAborted();while(!C.draw.available());if(Qe&&C.draw.finish(),q.gl.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene(C.world.year,A),e.ready(C.world.year),n="ready",b=new Fn(C,{prepare(pe,at,gt){if(!AbortSignal.timeout)throw new ue("ABORT_TIMEOUT","capabilities");let Qo=AbortSignal.any([gt,AbortSignal.timeout(Os)]);return ee.change(pe,at,Qo,Hs=>{Qo.aborted||ge.progress(pe,Hs)})},nextFrame:qt,paint(pe){Je(pe,!1),pe.draw.finish()},release:Ko,commit(pe,at){k=!1,H=!1,e.ready(pe.world.year),ge.update(pe.world.year),cr(pe.world.year),Ce(),ge.close(),Ee(at)},failed(pe,at){ge.close();let gt=Oe(at,"DATA","fetch");t=gt.code==="HTTP_410",g.textContent=t?"Обновить страницу":"Повторить",Ee(`Не удалось открыть ${pe} год. ${e.fail(gt,pe)}`,pe)}}),ge.update(C.world.year),C=null,ie?Ee(ne.message||ie.name):Y.kind==="invalid"?Ee("Сохранение повреждено или устарело. Вы у начала маршрута."):Ee(ne.message),i.value=100,Ze("ready"),cr(b.current.world.year)}catch(q){C&&Ko(C),K===v&&Ne(v.signal.aborted?Oe(q,"TIMEOUT",n):q)}finally{clearTimeout(L),K===v&&(K=null)}}bt.addEventListener("click",()=>{if(!(!b||b.current.world.year!==1911||ge.dialog.open||r.open))try{let{world:v}=At(b.current.scene,Jo(0)),L=V;if(V=0,!b.reposition(v)){V=L,Ee("Не удалось начать маршрут. Вы остались в прежней точке.");return}Me=new jn,Ee(""),ur(),Wt("Начните идти или осмотритесь, чтобы взять управление")}catch(v){Ne(v)}}),document.addEventListener("keydown",v=>{!b||r.open||ge.dialog.open||v.repeat||v.ctrlKey||v.altKey||v.metaKey||v.shiftKey||(v.code==="KeyU"&&(v.preventDefault(),Le.toggle()),v.code==="KeyV"&&(v.preventDefault(),Xe.toggle()))}),a.addEventListener("click",ur),h.addEventListener("click",()=>t?location.reload():void Kr()),O("#pause").addEventListener("click",St),O("#map").addEventListener("click",()=>jt(!0)),O("#quickMap").addEventListener("click",()=>jt(!0)),O("#about").addEventListener("click",()=>jt(!1)),O("#close").addEventListener("click",()=>r.close()),Vo(r,()=>r.close()),O("#dismiss").addEventListener("click",()=>Ee("")),g.addEventListener("click",()=>{t?location.reload():T&&ge.select(T)}),s.hidden=!document.fullscreenEnabled,s.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{s.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let v=!!document.fullscreenElement,L=v?"Выйти из полноэкранного режима":"На весь экран";s.title=L,s.setAttribute("aria-label",L),O("#screen use").setAttribute("href",v?"#shrink":"#expand")}),o.addEventListener("webglcontextlost",v=>{v.preventDefault(),J=!0,Ne(new ue("CONTEXT_LOST","gpu"))}),o.addEventListener("webglcontextrestored",()=>{J=!1,O("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let fr=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(fr),fr=requestAnimationFrame(()=>{let v=b?.current;if(v)try{if(M==="ready"&&k&&!ge.dialog.open){let L=pn(o.clientWidth/o.clientHeight),C=v.world.pose;v.world.look(L.yaw-C.yaw,L.pitch-C.pitch)}Je(v,H&&M==="walking")}catch(L){Ne(L)}})}),window.addEventListener("hashchange",()=>{location.hash!==qs&&!ko(location.hash)||(M==="walking"&&Ce(),location.reload())}),Kr(),()=>b?.current.world}Ws();
