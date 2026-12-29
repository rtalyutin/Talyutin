var C={"ultra-surface.webp":{bytes:1647342,sha256:"75b1e76063816531a434e4c1ca20bfe6c094c740a67afafde760b88147201580"},"ultra-nrm.webp":{bytes:2269122,sha256:"2fff41568e3024b76e0ae1cafbf010a760ab042b128aa15315a697ba43fc730b"},"ultra-botany.webp":{bytes:338728,sha256:"cd4142e565f381a16e70e1817bb3207806a2b5e35f62703700c3646b44324f65"},"ultra-light.webp":{bytes:461830,sha256:"c6374fb127593b1e912d0ef074f2d2b8230649860dd5b6ad2b9f9803f0eedc23"},"ultra-sky.webp":{bytes:245658,sha256:"1a4a6394903b736ec2ba3fd20f53ae9eb5ee2e9ee0fb793395e88752f57cfc97"},"ultra-garden.bin.gz":{bytes:3643848,sha256:"1c0c0cad5bf4f12129064a5f7422a0c1edbba60db8f1930b99d6a26e5d1293b7"},"garden.mp3":{bytes:609009,sha256:"aa8e0a75e8ac276a70f0dbf9f9adfa49b4b219e0f7520978b59fe5ae2a38b3b6"}};var Uo={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},ll=Object.keys(Uo),ce=class extends Error{code;phase;meta;constructor(t,n,o={},r=Uo[t]){super(r),this.code=t,this.phase=n,this.meta=o}};function Ne(e,t,n,o={}){return e instanceof ce?(e.meta={...o,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new ce("TIMEOUT",n,o):new ce(t,n,o)}function Or(e,t,n){let o=e.status,r={asset:t,status:o,expectedVersion:n.slice(0,16)};if(o!==200)throw new ce(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",r);if(!e.body)throw new ce("FETCH","fetch",r);if(e.headers.get("content-type")?.includes("text/html"))throw new ce("MIME","fetch",r);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new ce("GZIP_STREAM","unpack",r);return e.body}function Vo(e){let t=n=>{throw new ce(n,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function Co(e){let t=document.getElementById("launch-help"),n=t?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),r=performance.now(),i=!1,s=null,a=null,u=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let f=t.querySelector("button");f&&(f.hidden=!0);let c=t.querySelector("span");c&&(c.textContent="Долго загружается?")}function l(f,c){let d=c?.meta,m={route:e,build:n,phase:f,code:c?.code??null,asset:d?.asset??null,expectedVersion:d?.expectedVersion??null,status:d?.status??null,elapsedMs:Math.round(performance.now()-r),bytes:d?.bytes??null,year:s,restored:a,firstFrame:i};for(let b of o)b.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return l("script"),{begin(f){r=performance.now(),i=!1,s=f??null,a=null,t&&(t.hidden=!1),l("capabilities")},stage(f){l(f)},scene(f,c=!1){s=f,a=c,l("fetch")},ready(f){i&&s===f&&!u||(u=!1,i=!0,s=f,t&&(t.hidden=!0),l("ready"))},fail(f,c){u=!0,c!==void 0&&(s=c),l(f.phase,f);let d=f.meta.asset;return f.message+" ["+f.code+(d?" · "+d:"")+"]"}}}var Fe=[1911,1962,2026],ft=Fe[0];function De(e){return Fe.some(t=>t===e)}function Tt(e,t){return typeof e=="number"&&Object.hasOwn(t.calendar,e)}var cr=["masonry","land","grove","meadow","water","sky"],ne=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Oo=["cover","reflection","landlight","walls"],Et=e=>Oo.some(t=>t===e),Ts=[...ne.filter(e=>!Et(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Es=["mesh.bin.gz","scene.json",...Oo.map(e=>`${e}.webp`)],Ms=["placements.json.gz","survey.json"];function sr(e,t){return e===ft?t:`${e}-${t}`}function _n(e,t){return Et(t)?sr(e,`${t}.webp`):`${t}.webp`}var qo=[...Ts,...Fe.flatMap(e=>Es.map(t=>sr(e,t)))],As=[...qo,...Fe.flatMap(e=>Ms.map(t=>sr(e,t)))];function In(e,t){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&t==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var Bn="cal-leaves.bin.gz";function Un(e){return[e.plan,e.ground,Bn,...e.maps,...e.layers]}function No(e){return e===null||oe(e)&&Ae(e.id)&&Je(e.x)&&Je(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function ks(e,t){return oe(e)&&Ae(e.terrain,1010,t)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(n=>typeof n=="string"&&/^cal-paint-\d{4}\.webp$/.test(n))&&Je(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(n=>typeof n=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(n))&&new Set(e.layers).size===e.layers.length&&Ae(e.objects,1,1e4)&&ot(e.selection)&&No(e.landmark)&&No(e.belfry)&&typeof e.chambers=="boolean"}function D(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function oe(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Ae(e,t=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=n}function Je(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function xe(e,t){return Array.isArray(e)&&e.length===t&&e.every(Je)}function ot(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function Go(e){return xe(e,4)&&e[0]<e[2]&&e[1]<e[3]}function Wo(e,t="local"){let n=oe(e)&&In(e.world,e.catalogue);D(oe(e)&&e.format===3&&ot(e.baked)&&ot(e.chronology)&&ot(e.release)&&ot(e.world)&&ot(e.catalogue)&&xe(e.years,n?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((u,l,f)=>Number.isInteger(u)&&(!l||u>f[l-1]))&&oe(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&oe(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&Go(e.zone.bounds)&&oe(e.editions)&&Object.keys(e.editions).length===Fe.length&&oe(e.files),"манифест");let o=new Set(t==="web"?qo:As),r=e.sites;if(e.gardens!==void 0){D(!n&&oe(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[u,l,f,c]=e.zone.bounds;for(let[d,m]of Object.entries(e.gardens))D(/^green-[a-z0-9-]{1,48}$/.test(d)&&oe(m)&&typeof m.name=="string"&&m.name.trim()!==""&&m.name.length<=180&&Ae(m.start,1010,2026)&&Ae(m.end,m.start+1,2027)&&xe(m.view,4)&&m.view[0]>=u&&m.view[0]<=f&&m.view[1]>=l&&m.view[1]<=c&&Math.abs(m.view[2])<=180&&Math.abs(m.view[3])<=60,"точка осмотра сада")}let i=new Set,s=new Set;if(n)D(r===void 0,"предыдущий каталог");else{D(oe(r)&&Object.keys(r).length===9,"памятники Стрелки");for(let[u,l]of Object.entries(r))D(/^[a-z0-9-]{1,60}$/.test(u)&&oe(l)&&Ae(l.id)&&!i.has(l.id)&&typeof l.name=="string"&&l.name.trim().length>0&&l.name.length<=240,"запись каталога"),i.add(l.id)}for(let u of e.years){let l=e.calendar[u];if(D(ks(l,u),`календарь ${u}`),n)D(l.strelka===void 0,"предыдущий календарь");else{let f=l.strelka;D(Array.isArray(f)&&f.length<=i.size&&new Set(f).size===f.length&&f.every(c=>typeof c=="string"&&oe(r)&&Object.hasOwn(r,c)&&l.layers.includes(`cal-model-${c}.bin.gz`)),`маршрут ${u}`);for(let c of f)s.add(c)}for(let f of Un(l))o.add(f)}D(s.size===i.size,"пропуски в маршруте");let a=new Set;for(let u of Fe){let l=e.editions[u],f=e.calendar[u];D(oe(l)&&l.scene===sr(u,"scene.json")&&l.geometry===sr(u,"mesh.bin.gz")&&oe(f)&&l.terrain===f.terrain&&ot(l.light)&&!a.has(l.light),`эпоха ${u}`),a.add(l.light)}for(let u of o){let l=e.files[u];D(oe(l)&&ot(l.sha256)&&Ae(l.bytes,1,16777216),u)}return D(Object.keys(e.files).length===o.size,"набор файлов"),e}function Vn(e,t){return oe(e)&&Je(e.x)&&Je(e.z)&&Je(e.pitch)&&e.pitch>0&&Ae(e.width,2,2048)&&Ae(e.depth,2,2048)&&e.x<=t[0]&&e.z<=t[1]&&e.x+(e.width-1)*e.pitch>t[2]&&e.z+(e.depth-1)*e.pitch>t[3]&&xe(e.samples,e.width*e.depth)}function lr(e){if(!oe(e)||!Ae(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&xe(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let o of e.opaque)if(!xe(o,6)||o[4]>=o[5]||Math.hypot(o[0]-o[2],o[1]-o[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,n=e.points;for(let o=0;o<n.length;o++){let r=n[o],i=n[(o+1)%n.length];if(!xe(r,2)||!xe(i,2)||r[0]===i[0]&&r[1]===i[1])return!1;t+=r[0]*i[1]-i[0]*r[1]}return t>1e-5}function Ot(e){if(!oe(e)||"soot"in e&&(!Je(e.soot)||e.soot<0||e.soot>1)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!cr.some(n=>e.pass===n)||!Ae(e.start,0)||!Ae(e.length)||e.start%3!==0||e.length%3!==0||!Ae(e.offset,0)||!Ae(e.count)||!xe(e.box,6))return!1;let t=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||t[1]<=0)?!1:t[0]<=t[3]&&t[1]<=t[4]&&t[2]<=t[5]}function qr(e,t=ft){D(oe(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===t&&(!("selection"in e)||ot(e.selection))&&(!("probe"in e)||xe(e.probe,3))&&Go(e.bounds)&&Ae(e.byteLength,16,64*1024*1024),"версия и границы"),D(Vn(e.heights,e.bounds),"рельеф"),D(xe(e.cover,5)&&e.cover[2]>0&&Ae(e.cover[3],2,4096)&&Ae(e.cover[4],2,4096)&&xe(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&xe(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),D(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(lr),"препятствия"),D(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(Ot),"пакеты геометрии");let n=e.draws;return D(cr.every(o=>n.some(r=>r.pass===o)),"слои квартала"),e}function qt(e,t){D(e.byteLength===t.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);D(n.getUint32(0,!1)===1498886193,"YW01");let o=n.getUint32(4,!0),r=n.getUint32(8,!0),i=n.getUint32(12,!0);D(o>0&&r>0&&r%3===0&&i>0&&16+o*24+r*4+i*32===e.byteLength,"раскладка буферов");let s=new Float32Array(e,16,o*3),a=new Int8Array(e,16+o*12,o*4),u=new Uint8Array(e,16+o*16,o*4),l=new Uint16Array(e,16+o*20,o*2),f=new Uint32Array(e,16+o*24,r),c=new Float32Array(e,16+o*24+r*4,i*8);for(let d=0;d<s.length;d++)D(Je(s[d]),"координаты");for(let d=3;d<a.length;d+=4)D(a[d]>=0&&a[d]<=17,"материал");for(let d=0;d<f.length;d++)D(f[d]<o,"индексы");for(let d=0;d<c.length;d++)D(Je(c[d])&&(d%8<4||c[d]>0),"экземпляры");for(let d of t.draws)D(d.start+d.length<=r&&d.offset+d.count<=i,"диапазоны");return{xyz:s,normals:a,paint:u,uv:l,indices:f,instances:c}}var L={matte:0,iron:1,glass:2,blade:3,wood:4},Gt=10,Cn=([e,t,n],[o,r,i])=>[e-o,t-r,n-i],Nn=([e,t,n],[o,r,i])=>[t*i-n*r,n*o-e*i,e*r-t*o],On=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function G(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var ue=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,n,o,r,i=L.matte,s=r){let a=On(Nn(Cn(n,t),Cn(o,t)));this.vertices.push(...t,...a,...r,i,...n,...a,...r,i,...o,...a,...s,i)}quad(t,n,o,r,i,s){this.triangle(t,n,o,i,s),this.triangle(t,o,r,i,s)}box(t,n,o,r){let i=s=>[t[0]+((s&1)-.5)*n[0],t[1]+((s>>1&1)-.5)*n[1],t[2]+((s>>2&1)-.5)*n[2]];for(let[s,a,u,l]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(i(s),i(a),i(u),i(l),o,r)}tube(t,n,o,r,i,s=L.matte,a=8){let u=On(Cn(n,t)),l=On(Nn(Math.abs(u[2])>.94?[0,1,0]:[0,0,1],u)),f=Nn(u,l),c=(d,m,b)=>{let h=(b+.5)*2*Math.PI/a,x=m*Math.cos(h),g=m*Math.sin(h);return[d[0]+x*l[0]+g*f[0],d[1]+x*l[1]+g*f[1],d[2]+x*l[2]+g*f[2]]};for(let d=0;d<a;d++){let m=c(t,o,d),b=c(t,o,d+1),h=c(n,r,d+1),x=c(n,r,d);o>0&&this.triangle(m,b,h,i,s),r>0&&this.triangle(m,h,x,i,s)}}turn(t,n,o,r=10){for(let i=1;i<o.length;i++){let[s,a]=o[i-1],[u,l,f,c]=o[i];this.tube([t,n,s],[t,n,u],a,l,f,c,r)}}};var P={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var Ho=[719,-282],Xo=14,Mt=[Ho[0]-Math.sqrt(P["T16.02"]**2-Xo**2),Ho[1]-Xo],jo=P["T16.05"],qn=[694,-309];function Wt(e,t){let n=e(...t);if(n===null||!Number.isFinite(n)||n<=0)throw new Error("Нет опоры для объекта 1911 года.");return n}var ur={east:756.16,north:-316.54,angle:1.007404088974};function Me(e,t){let{east:n,north:o,angle:r}=ur;return[n+e*Math.cos(r)-t*Math.sin(r),o+e*Math.sin(r)+t*Math.cos(r)]}var Yo=Me(10.24,14.87);function it([e,t],n){let o=Math.cos(n),r=Math.sin(n);return(i,s)=>[e+i*o-s*r,t+i*r+s*o]}function dt(e,t,n,o){let r=it(e,t),i=n/2,s=o/2;return[r(-i,-s),r(i,-s),r(i,s),r(-i,s)]}var te={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function Gn(e,[t,n,o],r,i,s,a){let u=r/2,l=i/2,f=o+s,c=[t-u,n-l,o],d=[t+u,n-l,o],m=[t+u,n+l,o],b=[t-u,n+l,o],h=Math.max(0,u-l*.81),x=[t-h,n,f],g=[t+h,n,f];e.quad(c,d,g,x,a,L.iron),e.triangle(d,m,g,G(a,.92),L.iron),e.quad(m,b,x,g,a,L.iron),e.triangle(b,c,x,G(a,.92),L.iron),e.box([t,n,o-.07],[r,i,.14],a,L.iron),e.box([t,n,f],[h*2+.09,.096,.073],G(a,1.08),L.iron)}var Gr={key:"house-w1185575013",source:[683.515,-327.275],extent:[4.8,4.42],triangles:84};function $o(e){let t=P["T16.11"],n=P["T16.12"],o=Gr.source,r=-.59967,i=new ue,{stone:s,chalk:a,plaster:u,tin:l,panes:f,wood:c}=te;i.box([0,0,-.116],[t,n,1.145],s),i.box([0,0,1.977],[t-.13,n-.13,3.05],G(u,.93)),i.box([0,0,3.47],[t+.08,n+.08,.22],a);for(let d of[-1,1]){for(let m=-2;m<=2;m++){let b=m*2.15,h=d*n/2;if(d===1&&m===0){i.box([b,h,1.29],[1.56,.19,2.38],a),i.box([b,h+.075,1.25],[1.34,.12,2.22],G(c,.69),L.wood),i.box([b,h+.162,.066],[1.63,.406,.229],s);continue}i.box([b,h,1.904],[1.17,.169,1.846],a),i.box([b,h+d*.087,1.898],[.961,.033,1.626],f),i.box([b,h+d*.106,1.898],[.044,.051,1.663],u),i.box([b,h+d*.105,2.149],[1.065,.044,.061],u),i.box([b,h+d*.105,1.022],[1.363,.171,.102],a)}for(let m of[-1,0,1]){let b=d*t/2;i.box([b,m*2.395,1.9],[.16,1.16,1.82],a),i.box([b+d*.08,m*2.395,1.9],[.029,.934,1.592],f),i.box([b+d*.107,m*2.395,1.9],[.035,.059,1.62],u)}}return Gn(i,[0,0,3.693],t+.69,n+.69,1.757,l),i.box([1.98,.94,5.235],[.664,.68,1.923],s),i.box([1.98,.94,6.143],[.808,.82,.16],u),{...Gr,centre:o,angle:r,floor:Wt(e,o),walls:[dt(o,r,t+.28,n+.28)],data:i.data}}var At=[687.88291,-17.25411],kt=Math.atan2(10,21),Ko=Math.cos(kt),Zo=Math.sin(kt),Jo=it(At,kt);function Ss(e,t){let n=e-At[0],o=t-At[1];return[n*Ko+o*Zo,o*Ko-n*Zo]}var ie={start:-15.64,end:P["T26.01"]-15.64,top:P["T07.07"],edge:P["T26.02"]/2,clear:P["T26.04"]/2,opening:P["T26.05"]/2,rise:P["T26.06"],thickness:P["T26.10"],grade:P["T26.09"]/100},fr={u:ie.edge+P["T26.03"]+P["T25.01"]/2,v:13.77,width:P["T25.01"],depth:P["T25.02"],base:ie.top-5.8},Ps=ie.top-ie.thickness-P["T26.08"];function Ls(e){return Ps-(e+ie.edge)*ie.grade}function Fs(e){let t=(e+ie.edge)/(ie.edge*2);return Ls(e)+P["T26.08"]+t*(P["T26.07"]-P["T26.08"])}function Wn(e,t){return Math.abs(t)>ie.opening?-1/0:Fs(e)-ie.rise*(1-Math.sqrt(Math.max(0,1-(t/ie.opening)**2)))}var Ht="deck/volga-stone";function Qo(e,t,n,o,r,i){if(Math.abs(e-At[0])>29||Math.abs(t-At[1])>42)return"ground";let[s,a]=Ss(e,t),u=Math.abs(s),l=Math.min(a-ie.start,ie.end-a);if(u>=ie.edge+o||l<=-o)return"ground";let f=u+o<=ie.clear;if(l<0)return f?"ground":"wall";if(f&&(i!=="ground"||l<=.56&&Math.abs(n-ie.top)<.16))return"deck";if(i==="deck")return"wall";let c=Math.abs(a)+o,d=Wn(Math.max(-ie.edge,s-o),c);return n+r+o*ie.grade+.04<=d?"ground":"wall"}var Hn=[436.2,.5],Wr=Math.atan2(Hn[1]-Mt[1],Hn[0]-Mt[0])-Math.PI/2,ei=Math.cos(Wr),ti=Math.sin(Wr),dr=it(Mt,Wr)(0,P["T28.03"]),_e=it(dr,Wr);function zs(e,t){let n=e-dr[0],o=t-dr[1];return[n*ei+o*ti,o*ei-n*ti]}var Ds=P["T28.01"],oi=P["T28.02"]*.5,zl=zs(...Hn)[1],_s=74,Dl=_e(0,_s),ii=P["T28.05"],Is=P["T28.06"];function ri(e){let t=ii*.5+.08;return Array.from({length:14},(n,o)=>{let r=o/13*Math.PI/2;return _e(e*(t+(oi-t)*Math.sin(r)),12.5*(1-Math.cos(r)))})}function ni(e){return Array.from({length:17},(t,n)=>{let o=n/16*Math.PI*.5;return _e(e*oi*Math.cos(o),Ds-19*(1-Math.sin(o)))})}var Bs=[...ri(1),...ni(1),...ni(-1).toReversed().slice(1),...ri(-1).toReversed()];var Us=[dr,_e(0,-4),_e(15,-7),[549.7,-91.6]],Vs=[-1,1].map(e=>[_e(e*32,-58),_e(e*31,-12),_e(e*32.1,18),_e(e*32.1,134),_e(e*32.1,238),_e(e*31,267)]);var Oe={from:1911,to:1912},Qe=e=>Oe.from<=e&&e<Oe.to;var Cs={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},ai={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},mr={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},Ns={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},si={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},Os={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},mt={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},qs={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function ge(e,t,n,o,r=0){return{id:e,cover:t,...Oe,...n,priority:qs[t],points:o,width:r}}var pr=ge("sobornaya","square",Cs,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),Xn=[pr,ge("west-yard","court",ai,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),ge("school-yard","court",ai,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),ge("volga","bank",si,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),ge("kotorosl","bank",si,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),ge("orchard","turf",mr,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),ge("north-verge","turf",mr,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),ge("west-verge","turf",mr,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),ge("carriage-verge","worn",Ns,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),ge("belfry-verge","turf",mr,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),ge("lime-verge","turf",mr,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),ge("through","foot",mt,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),ge("cathedral","foot",mt,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],P["T18.02"]),ge("carriage","cart",Os,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],P["T18.03"]),ge("crossing","sand",mt,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),ge("close","foot",mt,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),ge("school","sand",mt,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),ge("south","foot",mt,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),ge("bypass","foot",mt,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),ge("riverside","foot",mt,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],ci=P["T17.01"]*P["T17.02"],li=Math.atan2(-18.8,35.5),Gs={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},ui={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},jn=.16*.73,fi=P["T14.07"]/2+jn,Yn=[{id:"chain-road",...Oe,...Gs,a:[676.5-ci*Math.cos(li),-281.66-ci*Math.sin(li)],b:[676.5,-281.66],spans:P["T17.01"],linked:!0},{id:"portico-south",...Oe,...ui,a:[732.98,-322.05],b:Me(-fi,16.65),spans:6,linked:!1},{id:"portico-north",...Oe,...ui,a:Me(fi,16.65),b:[749.48,-295.8],spans:5,linked:!1}],$n={id:"pendant",...Oe,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},Hr={id:"west-door",...Oe,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},di=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],Vl=[...new Set([...Xn,...Yn,$n,Hr].flatMap(e=>e.sources))];var br=[620,-370,176,160],[hr,Rt,mi,Kn]=br,ye=2.5,Ws=Math.SQRT1_2/ye,Re=mi*ye,ze=Kn*ye,pt=Re*ze,Zn=e=>Math.min(1,Math.max(0,e)),Xt=e=>{let t=Zn(e);return t*t*(3-2*t)},Xr=e=>Math.round(255*Zn(e));function gr(e,t){let n=Math.floor((e-hr)*ye),o=Math.floor((t-Rt)*ye);return n<0||o<0||n>=Re||o>=ze?-1:n+o*Re}function Ie(e,t,n,o=!1){let r=1/0,i=!1,s=e[o?e.length-1:0],a=s[0],u=s[1];for(let l=o?0:1;l<e.length;l++){let f=e[l][0],c=e[l][1],d=f-a,m=c-u,b=Zn(((t-a)*d+(n-u)*m)/(d*d+m*m||1)),h=t-a-d*b,x=n-u-m*b;r=Math.min(r,h*h+x*x),o&&u>n!=c>n&&t<a+(n-u)*d/m&&(i=!i),a=f,u=c}return Math.sqrt(r)*(o&&!i?-1:1)}function jr(e,t,n){let o=mi,r=0,i=Kn,s=0;for(let[c,d]of e)o=Math.min(o,c-hr-t),r=Math.max(r,c-hr+t),i=Math.min(i,d-Rt-t),s=Math.max(s,d-Rt+t);let a=Math.max(0,Math.floor(o*ye)),u=Math.min(Re,Math.ceil(r*ye)),l=Math.max(0,Math.floor(i*ye)),f=Math.min(ze,Math.ceil(s*ye));for(let c=l;c<f;c++)for(let d=a;d<u;d++)n(d+c*Re,hr+(d+.5)/ye,Rt+(c+.5)/ye)}function Hs(e){let t=new Float32Array(pt).fill(10),n=[];for(let o of e){if(o.length<3)continue;let r=Kn,i=0;for(let[,s]of o)r=Math.min(r,s-Rt),i=Math.max(i,s-Rt);for(let s=Math.max(0,Math.floor(r*ye));s<Math.min(ze,Math.ceil(i*ye));s++){n.length=0;let a=Rt+(s+.5)/ye,[u,l]=o[o.length-1];for(let[f,c]of o)l>a!=c>a&&n.push((u+(f-u)*(a-l)/(c-l)-hr)*ye),u=f,l=c;n.sort((f,c)=>f-c);for(let f=1;f<n.length;f+=2){let c=Math.max(0,Math.floor(n[f-1])),d=Math.min(Re,Math.ceil(n[f]));d>c&&t.fill(0,s*Re+c,s*Re+d)}}}for(let o of[1,-1]){let r=o*Re;for(let i=1;i<ze;i++){let s=o===1?i*Re:pt-1-i*Re;for(let a=0;a<Re;a++){let u=s+a*o,l=Math.min(t[u],t[u-r]+1/ye);a>0&&(l=Math.min(l,t[u-o]+1/ye,t[u-r-o]+Math.SQRT2/ye)),a+1<Re&&(l=Math.min(l,t[u-r+o]+Math.SQRT2/ye)),t[u]=l}}}return t}var ht=1,Xs=2;function pi(e,t){let n=new Uint8Array(pt*4),o=new Uint8Array(pt),r=new Uint8Array(pt),i=new Float32Array(pt),s=Hs(e.walls);jr(pr.points,0,(c,d,m)=>{let b=Ie(pr.points,d,m,!0);if(b<=0||(e.level(d,m)??0)<.35)return;let h=4*c;i[c]=.46*Math.sin(d*1.03-m*.69)+.32*Math.sin(m*1.7+d*.72)+.22*Math.cos(d*3.1+m*2.7),n[h+1]=Xr(.28+.047*i[c]),n[h+2]=255,n[h+3]=Math.round(128*Xt(b/8))});function a(c,d,m){n[c]=Math.round(n[c]+(d-n[c])*m)}function u(c){let{points:d,cover:m}=c;jr(d,0,(b,h,x)=>{let g=b*4;if(!n[g+3])return;let p=Ie(d,h,x,!0),y=Xt((p+1.23*i[b])/(m==="bank"?6:3));m==="court"?a(g+1,110,y):a(g,Xr((m==="bank"?.94:m==="worn"?.58:.8)+.15*i[b]),y)})}function l({points:c,width:d},m){let b=d*.5;jr(c,b+1.7,(h,x,g)=>{let p=h*4;if(!n[p+3])return;let y=Ie(c,x,g),w=b-y,E=Xt(.49+w*.71+.345*i[h]);if(m==="verge"){a(p,204,E);return}w>=-Ws&&(r[h]=ht),a(p,0,Math.max(E,Xt(.68+w*1.6)));let A=(m==="sand"?228:m==="foot"?189:158)+i[h]*13;a(p+1,A,E),m==="cart"&&(n[p+2]=Xr(y/2.5))})}for(let c of[...Xn].sort((d,m)=>d.priority-m.priority)){if(c===pr)continue;let{cover:d}=c;d==="cart"||d==="foot"||d==="sand"?l(c,d):u(c)}for(let c of e.verge)l(c,"verge");for(let c of e.ways)l(c,"sand");function f([c,d,m],b){let h=b?3.5+m:1.05+m;jr([[c,d]],h,(x,g,p)=>{let y=Math.hypot(c-g,d-p)-m,w=x*4;if(!(y>h||!n[w+3])){if(b){let E=Xt(1-y/3.5);o[x]=Math.max(o[x],Xr(E)),n[w]=Math.round(n[w]*(1-E*.68)),n[w+1]=Math.round(n[w+1]*(1-E*.67)),y<.62&&(r[x]|=Xs)}else y<.28&&(r[x]|=ht);s[x]=Math.min(s[x],Math.max(0,y)*(b?.83:1.86))}})}for(let c=0;c<pt;c++)s[c]<.51&&(r[c]=ht);for(let c of e.stems)f(c,!0);for(let c of t)f(c,!1);for(let c=0;c<pt;c++){let d=c*4;if(!n[d+3]){r[c]=ht;continue}let m=s[c];m<2.1&&(n[d]=Math.round(n[d]*Xt(m/.93)),n[d+3]===128&&(n[d+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:n,shelter:o,blocked:r}}var Yr={"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var hi={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var bi=e=>e.map(([t,n])=>[t,n]),St=e=>bi(Yr[e]),xr=[816.07,-323.04],$s=[869.8,-402.6],yr=[[xr,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],$s]],$r=e=>bi(hi[e]),gi=$r("R04"),xi=$r("R06"),Ks=$r("R03"),Zl=$r("R01");function yi(e,t){return t<-300&&t>-432&&e>680&&Ie(Ks,e,t)<1.9||e>671&&e<907&&t<-24&&t>-442&&(Ie(gi,e,t)<P["T08.03"]/2+.53||e>795&&t<-301&&yr.some(n=>Ie(n,e,t)<(P["T09.03"]+P["T09.05"])/2))?!0:e>545&&e<813&&t<11&&t>-107&&Ie(xi,e,t)<(e<721?4.7:1.75)}var Zs=Yr["Z04-20"].map(([e,t])=>[e,t]),Js=(e,t)=>e>448&&e<810&&t<-470&&t>-947&&Ie(Zs,e,t,!0)>-18;function Jn(e,t,n){return n<=.18||yi(e,t)||Js(e,t)||e>684&&e<1060&&t<-497&&t>-960||e>706&&e-t*.38>794&&e<1010&&t>-510&&n<1.6}var Qs=P["T03.05"],ec=P["T03.04"]*.01,vi=`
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
  float width=mix(max(.04,slope)*${P["T36.01"].toFixed(2)},${(Qs*ec).toFixed(4)},spit);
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
`;var ve=.32,Mi=1.7,tc=1.86,wi=.0625,jt=8,Pt=.045,Ti=Array.from({length:12},(e,t)=>{let n=ve/Math.cos(Math.PI/12);return[n*Math.cos(t*Math.PI/6),n*Math.sin(t*Math.PI/6)]}),rc=.0075;function pe(e,t,n){let o=(t-e.x)/e.pitch,r=(n-e.z)/e.pitch,i=Math.floor(o),s=Math.floor(r);if(!Number.isFinite(o)||!Number.isFinite(r)||i<0||s<0||i+1>=e.width||s+1>=e.depth)return null;let a=o-i,u=r-s,l=s*e.width+i,f=e.samples;if(e.district){let d=1-u,m=f[l+e.width]*(1-Math.max(a,d))+f[l+1]*Math.min(a,d)+Math.abs(a-d)*f[l+(a>d?e.width+1:0)];return Number.isFinite(m)?m:null}let c=(1-Math.max(a,u))*f[l]+Math.min(a,u)*f[l+e.width+1]+Math.abs(a-u)*f[l+(a>u?1:e.width)];return Number.isFinite(c)?c:null}function nc(e,t,n){let o=!1,r=Number.POSITIVE_INFINITY,i=0,s=0,a=e.at(-1);for(let u of e){let l=u[0]-a[0],f=u[1]-a[1];a[1]>n!=u[1]>n&&t<a[0]+l*(n-a[1])/f&&(o=!o);let c=Math.max(0,Math.min(1,((t-a[0])*l+(n-a[1])*f)/(l*l+f*f))),d=t-(a[0]+c*l),m=n-(a[1]+c*f),b=d*d+m*m;b<r&&(r=b,i=d,s=m),a=u}return{inside:o,distance:Math.sqrt(r),dx:i,dz:s,needed:ve}}function Qn(e,t,n){if("points"in e)return nc(e.points,t,n);let[o,r,i]=e.circle,s=t-o,a=n-r,u=Math.hypot(s,a);return{inside:u<i,distance:u,dx:s,dz:a,needed:ve+i}}function oc(e){if("circle"in e){let[o,r,i]=e.circle;return[o-i,r-i,o+i,r+i]}let t=e.points.map(o=>o[0]),n=e.points.map(o=>o[1]);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}function Ei(e,t){return`${e},${t}`}function Kr(e,t,n){return Math.max(t,Math.min(e,n))}var bt=class{grid;area;#e=new Map;constructor(t,n,o){this.grid=t,this.area=n;for(let r of o){let[i,s,a,u]=oc(r);for(let l=Math.floor((i-ve)/jt);l<=Math.floor((a+ve)/jt);l++)for(let f=Math.floor((s-ve)/jt);f<=Math.floor((u+ve)/jt);f++){let c=Ei(l,f),d=this.#e.get(c)??[];d.push(r),this.#e.set(c,d)}}}#t(t,n){return this.#e.get(Ei(Math.floor(t/jt),Math.floor(n/jt)))??[]}distanceToEdge(t,n){let[o,r,i,s]=this.area;return Math.min(t-o,n-r,i-t,s-n)-ve}support(t,n,o="highest"){if(this.distanceToEdge(t,n)<-1e-8)return"edge";let r=pe(this.grid,t,n);if(r===null)return"unknown";if(this.grid.district){let i=Qo(t,-n,r,ve,tc,o);if(i==="wall")return"wall";if(i==="deck")return{x:t,z:n,level:ie.top,deck:!0}}if(r<=Pt)return"water";for(let[i,s]of Ti){let a=pe(this.grid,t+i,n+s);if(a===null)return"unknown";if(a<=Pt)return"water";if(Math.abs(a-r)>.347)return"slope"}return{x:t,z:n,level:r}}#r(t,n,o="highest"){let r=this.support(t,n,o);if(typeof r=="string")return r;for(let i of this.#t(t,n)){let s=Qn(i,t,n);if(s.inside||s.distance<s.needed-1e-7)return"wall"}return r}safe(t,n,o="highest"){let r=this.#r(t,n,o);return typeof r=="string"?null:r}#n(){let{samples:t,width:n,pitch:o}=this.grid,r=0,i=0,s=-1/0;for(let a=0;a<t.length;a++){let u=t[a];if(!Number.isFinite(u))return null;s=Math.max(s,u),a%n>0&&(r=Math.max(r,Math.abs(u-t[a-1]))),a>=n&&(i=Math.max(i,Math.abs(u-t[a-n])))}return s>Pt?Math.hypot(r,i)/o:null}#o(t,n,o,r){for(let a of this.#t(t,n)){let u=Qn(a,t,n);if((u.inside&&"points"in a?-u.distance:u.distance)+o<u.needed-1e-7)return!0}let i=o*r,s=pe(this.grid,t,n);if(s===null)return!1;if(s+i<=Pt)return!0;for(let[a,u]of Ti){let l=pe(this.grid,t+a,n+u);if(l!==null&&(l+i<=Pt||Math.abs(l-s)>.347+2*i))return!0}return!1}landing(t,n,o="highest"){if(!Number.isFinite(t)||!Number.isFinite(n))return{kind:"blocked"};let r=this.#r(t,n,o);if(typeof r!="string")return{kind:"kept",foot:r};let i=this.#n(),[s,a,u,l]=this.area;if(i===null||u-s<2*ve||l-a<2*ve)return{kind:"blocked"};let f=null,c=1/0,d=(b,h)=>{let x=(b-t)**2+(h-n)**2;if(x>c+1e-10)return!1;let g=this.safe(b,h,o);return g?((!f||x<c-1e-10||Math.abs(x-c)<=1e-10&&(b<f.x||b===f.x&&h<f.z))&&(f=g,c=x),!0):!1},m=(b,h,x,g)=>{let p=Kr(t,b,x),y=Kr(n,h,g);if((p-t)**2+(y-n)**2>c+1e-10||d(p,y))return;let w=(b+x)*.5,E=(h+g)*.5,A=Math.hypot(x-b,g-h);if(!this.#o(w,E,A*.5,i)){if(d(w,E),A<=rc){d(b,h),d(x,h),d(b,g),d(x,g),d(w,y),d(p,E);return}x-b>=g-h?(t<=w&&m(b,h,w,g),m(w,h,x,g),t>w&&m(b,h,w,g)):(n<=E&&m(b,h,x,E),m(b,E,x,g),n>E&&m(b,h,x,E))}};return m(s+ve,a+ve,u-ve,l-ve),f?{kind:"moved",foot:f,reason:r}:{kind:"blocked"}}#i(t,n,o){let[r,i,s,a]=this.area,u=Kr(t.x+n,r+ve,s-ve),l=Kr(t.z+o,i+ve,a-ve),f=u!==t.x+n||l!==t.z+o?"edge":null,c;for(let m=0;m<4;m++){let b=!1;for(let h of this.#t(u,l)){let x=Qn(h,u,l);if(x.distance>=x.needed&&!x.inside)continue;if(c=h.id,f="wall",x.inside||x.distance<1e-9)return{...t,limit:f,object:c};let g=(x.needed-x.distance+1e-6)/x.distance;u+=x.dx*g,l+=x.dz*g,b=!0;break}if(!b)break}let d=this.#r(u,l,t.deck?"deck":"ground");return typeof d=="string"?{...t,limit:f??d,object:c}:Math.abs(d.level-t.level)>wi*1.04||Math.hypot(u-t.x,l-t.z)>Math.hypot(n,o)+1e-4?{...t,limit:"slope"}:{...d,limit:f,object:c}}move(t,n,o){let r=Math.hypot(n,o);if(!Number.isFinite(r)||r>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(r/wi)),s={...t,limit:null};for(let a=0;a<i;a++)s=this.#i(s,n/i,o/i);return s}};var vr={west:-490,south:-1400,pitch:3.5,width:637,height:681},Pe={west:196,south:-966,east:1043,north:245},u0=P["T02.01"],wr=vr.width*vr.height;function Ai(e){if(e.byteLength!==wr*2)throw new Error("Изменилась сетка рельефа Стрелки.");let t=new DataView(e),n=new Float32Array(wr),o=0;for(let r=0;r<n.length;r++)o=(r%vr.width?o:0)+t.getInt16(r*2,!0)<<16>>16,n[r]=o*.001;return n}var f0=[{id:"K1",origin:[846,-543],azimuth:75,width:P["T03.01"],rise:P["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:P["T03.02"],rise:P["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:P["T03.03"],rise:P["T03.08"]}],d0=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:P["T07.01"],apron:P["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:P["T07.02"],apron:P["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:P["T07.03"],apron:P["T07.06"]}];var eo=[Pe.west,-Pe.north,Pe.east,-Pe.south],{west:Tr,south:ic,width:et,height:Lt,pitch:je}=vr,Er=ic+(Lt-1)*je;function ac(e){if(e.length!==et*Lt)throw new Error("Неполное покрытие Стрелки.");let t=new Float32Array(e.length);for(let n=0;n<Lt;n++)t.set(e.subarray(n*et,(n+1)*et),(Lt-1-n)*et);return{x:Tr,z:-Er,width:et,depth:Lt,pitch:je,samples:t,district:!0}}function ki(e,t,n,o){let r=[];for(let i=0;i<t;i++){let s=e+i*je;(i===t-1||i%4===0||s>=n-21&&s<=o+21)&&r.push(i)}return r}function to(e,t,n,o){let r=new Map;return e.filter(i=>{if(i.actor!==void 0||!i.offset&&o)return!0;let s=r.get(i.offset);if(!s){s={count:0,min:0,max:0},r.set(i.offset,s);for(let a=i.offset;a<i.offset+i.count;a++){let u=a*8,l=t[u],f=t[u+2];if(l>=92&&l<=1736&&f>=-467&&f<=1274){let d=pe(n,l,f);if(d!==null){if(Jn(l,-f,d))continue;let m=o&&pe(o,l,f),b=t[u+1]-(m??d),h=d+Math.min(.48,Math.max(-.25,b))-t[u+1];t[u+1]+=h,s.min=Math.min(s.min,h),s.max=Math.max(s.max,h)}}let c=8*(i.offset+s.count++);c!==u&&t.copyWithin(c,u,u+8)}}return i.count=s.count,i.box[1]+=s.min,i.box[4]+=s.max,s.count>0})}function Ri(e,t,n){let o=ac(n),r=e.heights;e.heights=o,e.bounds=[...eo],e.lightRect=[Pe.west-44,-Pe.north-44,Pe.east-Pe.west+88,Pe.north-Pe.south+88],e.draws=e.draws.filter(f=>f.pass!=="land");let i=ki(Tr,et,Pe.west,Pe.east),s=ki(-Er,Lt,-Pe.north,-Pe.south),a=i.length,u=o.samples;return e.draws=to(e.draws,t,o,r),e.barriers=e.barriers.filter(f=>{if(!("circle"in f))return!0;let[c,d]=f.circle;return!Jn(c,-d,pe(o,c,d)??0)}),{vertices:a*s.length,indices:(a-1)*(s.length-1)*6,write({xyz:f,paint:c,normals:d,indices:m},b,h){for(let p=0;p<s.length;p++)for(let y=0;y<a;y++){let w=i[y],E=s[p],A=w+E*et,k=b+y+p*a;f[3*k]=Tr+w*je,f[3*k+1]=u[A],f[3*k+2]=-Er+E*je;let M=u[A-+(w>0)]-u[A+ +(w<et-1)],_=u[A-(E?et:0)]-u[A+(E<Lt-1?et:0)],R=127/Math.hypot(M,2*je,_);d[4*k]=Math.round(M*R),d[4*k+1]=Math.round(2*je*R),d[4*k+2]=Math.round(_*R),c.fill(255,4*k,4*k+4)}let x=[],g=h;for(let p=0;p<s.length-1;p+=16)for(let y=0;y<a-1;y+=16){let w=Math.min(y+16,a-1),E=Math.min(p+16,s.length-1),A=1/0,k=-1/0,M=g;for(let _=p;_<E;_++)for(let R=y;R<w;R++){let T=b+R+_*a,z=f[3*T+1],I=f[3*(T+a)+1],V=f[3*(T+1)+1],q=f[3*(T+a+1)+1],F=Math.max(z,V,I,q);F<-.032||(k=Math.max(k,F),A=Math.min(A,z,V,I,q),m[g++]=T,m[g++]=T+a,m[g++]=T+1,m[g++]=T+1,m[g++]=T+a,m[g++]=T+a+1)}g!==M&&x.push({pass:"land",start:M,length:g-M,count:1,offset:0,box:[Tr+i[y]*je,A,-Er+s[p]*je,Tr+i[w]*je,k,-Er+s[E]*je]})}return x}}}var we=Math.PI/180,Yt=.115,$t=1500,Kt=Math.tan(60*we/2);function Si(e,t){let{x:n,y:o,z:r,yaw:i,pitch:s}=e,a=Math.cos(i),u=Math.sin(i),l=Math.cos(s),f=Math.sin(s),c=[u*l,f,-a*l],d=[a,0,u],m=[-u*f,l,a*f],b=new Float32Array(16);for(let h=0;h<3;h++)b[h*4]=d[h]/(Kt*t),b[h*4+1]=m[h]/Kt,b[h*4+2]=c[h]*($t+Yt)/($t-Yt),b[h*4+3]=c[h],d[h]*=Kt*t,m[h]*=Kt;return b[14]=-2*Yt*$t/($t-Yt),{eye:[n,o,r],right:d,up:m,forward:c,clip:b}}function zt(e,t){let n=t.clip,o=t.eye;for(let r=0;r<3;r++)for(let i=-1;i<=1;i+=2){let s=n[3]+i*n[r],a=n[7]+i*n[4+r],u=n[11]+i*n[8+r];if((e[s>0?3:0]-o[0])*s+(e[a>0?4:1]-o[1])*a+(e[u>0?5:2]-o[2])*u+i*n[12+r]<-.05)return!1}return!0}function Ft(e,t){let n=Math.max(e[0]-t[0],0,t[0]-e[3]),o=Math.max(e[2]-t[2],0,t[2]-e[5]);return n*n+o*o}function sc(e,t,[n,o,r,i,s,a]){let u=r-n,l=i-o,f=u*u+l*l,c=(t[2]-o)*u-(t[0]-n)*l;if(c*c<.4**2*f)return!1;for(let d=0;d<4;d++){let m=e[d&1?3:0],b=e[d&2?5:2],h=(b-o)*u-(m-n)*l;if(c*h>=0)return!1;let x=c/(c-h),g=(t[0]+x*(m-t[0])-n)*u+(t[2]+x*(b-t[2])-o)*l;if(g<=0||g>=f||t[1]+x*(e[1]-t[1])<=s||t[1]+x*(e[4]-t[1])>=a)return!1}return!0}var Dt={width:768,height:432};function Pi(e,t,n=[]){let o={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let r of e){let[i,s,a,u,l,f]=r.box;r.pass==="masonry"&&s<0&&l>0&&zt([i,-l,a,u,0,f],t)&&o.mirror.push(r),!(r.pass==="meadow"&&Ft(r.box,t.eye)>54**2)&&(r.pass==="sky"||zt(r.box,t)&&!n.some(c=>sc(r.box,t.eye,c)))&&o[r.pass].push(r)}o.water.length||(o.mirror.length=0);for(let r of Object.values(o))r.sort((i,s)=>Ft(i.box,t.eye)-Ft(s.box,t.eye));return o}var Jr={x:775,z:379,yaw:-52*we,pitch:8.5*we};function Qr(e){let t=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...Jr,yaw:Jr.yaw+t*18*we,pitch:Jr.pitch-t*4*we}}var en=2.16,cc=5,ro=.24,kr=.0021,Mr=83*we;function Zr(e,t,n,o,r){return Number(e.has(t)||o!==void 0&&e.has(o))-Number(e.has(n)||r!==void 0&&e.has(r))}function Fi(e){return{straight:Zr(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:Zr(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:Zr(e,"KeyL","KeyJ"),tilt:Zr(e,"KeyI","KeyK")}}function Li(e){return Math.max(-Mr,Math.min(Mr,e))}var Ar=class{year;ground;#e;#t;#r;#n=null;#o;constructor(t,n=Jr){this.ground=new bt(t.heights,t.bounds,t.barriers);let o=this.ground.safe(n.x,n.z,n.deck===!1?"ground":"highest");if(!o||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=t.year,this.#e=o,this.#t=n.yaw,this.#r=Li(n.pitch)}get pose(){let{x:t,z:n,level:o}=this.#e;return{x:t,z:n,y:o+Mi,yaw:this.#t,pitch:this.#r}}get onBridge(){return this.#e.deck===!0}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:t,z:n}=this.#e;return this.ground.distanceToEdge(t,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return;let o=this.#t+t;this.#t=Math.atan2(Math.sin(o),Math.cos(o)),this.#r=Li(this.#r+n)}step(t,n,o="walk"){if(!Number.isFinite(n)||n<=0)return;let{side:r,straight:i,turn:s,tilt:a}=t,u=Math.min(n,ro);if((s||a)&&this.look(s*u*1.52,a*u*1.28),!r&&!i)return;let l=u*(o==="run"?cc:en)/Math.max(1,Math.hypot(r,i)),f=Math.sin(this.#t),c=Math.cos(this.#t),d=this.ground.move(this.#e,(f*i+c*r)*l,(-c*i+f*r)*l);this.#e=d,this.#n=d.limit,this.#o=d.object}};function zi(e,t){let o=new bt(e.heights,e.bounds,e.barriers).landing(t.x,t.z,t.deck===!1?"ground":"highest");if(o.kind==="blocked")return o;let{x:r,z:i}=o.foot,s=new Ar(e,{x:r,z:i,yaw:t.yaw,pitch:t.pitch,deck:!!o.foot.deck});return{...o,world:s}}var Di="yaroslavl-walk:strelka";function _i(e,t){return`terrain/${e.calendar[t].terrain}`}function Ii(e,t){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,o=In(n.world,n.catalogue)&&!!t.sites,r=!!t.gardens&&n.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&n.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",i=!o&&!r&&Tt(n.year,t)&&Qe(n.year),[s,a,u,l]=o?[628,205,944,382]:i?eo:t.zone.bounds,f=(c,d,m)=>typeof c=="number"&&Number.isFinite(c)&&c>=d&&c<=m;return Object.keys(n).length===13&&n.version===1&&(o||r||n.world===t.world&&n.catalogue===t.catalogue)&&n.zone===t.zone.name&&n.coordinates===1&&n.axes===t.zone.axes&&Tt(n.year,t)&&(!o||![1902,1919,2014].includes(n.year))&&(n.support===_i(t,n.year)||i&&n.support===Ht)&&f(n.x,s,u)&&f(n.z,a,l)&&f(n.level,-100,1e3)&&f(n.yaw,-Math.PI,Math.PI)&&f(n.pitch,-Mr,Mr)}function lc(e,t){let{x:n,z:o,yaw:r,pitch:i}=e.pose,s=e.ground.safe(n,o,e.onBridge?"deck":"ground");if(!s)throw new Error("Позиция не подтверждена.");let a={version:1,world:t.world,catalogue:t.catalogue,zone:t.zone.name,coordinates:1,axes:t.zone.axes,year:e.year,x:n,z:o,support:s.deck?Ht:_i(t,e.year),level:s.level,yaw:r,pitch:i};if(!Ii(a,t))throw new Error("Недопустимая позиция.");return a}function rn(e,t){if(t.year!==e.year)return!1;let n=e.support===Ht,o=t.ground.safe(e.x,e.z,n?"deck":"ground");return o!==null&&!!o.deck===n&&Math.abs(o.level-e.level)<1e-5}var tn=class{#e;#t;#r;#n=!1;constructor(t,n=()=>window.localStorage){this.#e=n,this.#t=t}read(){if(this.#n)return{kind:"unavailable"};let t;try{t=this.#e().getItem(Di)}catch{return this.#n=!0,{kind:"unavailable"}}if(t===null)return{kind:"empty"};if(!t||t.length>2048)return{kind:"invalid"};try{let n=JSON.parse(t);return Ii(n,this.#t)?(this.#r=t,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(t){if(this.#n)return!1;let n=JSON.stringify(lc(t,this.#t));if(n===this.#r)return!0;try{return this.#e().setItem(Di,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};function uc(e,t,n){let o=Math.hypot(e,t),r=Math.min(o,n),i=Math.max(0,(r/n-.13)/(1-.13)),s=o>0?1/o:0;return{x:r*e*s,y:r*t*s,side:i*e*s,straight:-i*t*s}}var no={x:0,y:0,side:0,straight:0},oo=class{#e;#t;#r=1;#n=no;get ids(){return[this.#t,this.#e].flatMap(t=>t?[t.id]:[])}get steering(){return this.#n}get stick(){return this.#e}begin(t,n,o){if(this.ids.includes(t.id))return!1;if(t.x<n*.5){if(this.#e||o.radius<=0)return!1;let r=Math.hypot(t.x-o.x,t.y-o.y)<=o.radius*1.64;this.#e=r?{id:t.id,x:o.x,y:o.y}:t,this.#r=o.radius,this.move(t)}else{if(this.#t)return!1;this.#t=t}return!0}move(t){if(this.#e?.id===t.id&&(this.#n=uc(t.x-this.#e.x,t.y-this.#e.y,this.#r)),this.#t?.id!==t.id)return;let n=t.x-this.#t.x,o=t.y-this.#t.y;if(!(Math.hypot(n,o)<.45))return this.#t=t,{dx:n,dy:o}}end(t){this.#e?.id===t&&(this.#n=no,this.#e=void 0),this.#t?.id===t&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#n=no}};function Bi(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function Ui(e,t,n){let o=new oo,r=t.querySelector(".thumb");if(!r)throw new Error("Не найден джойстик.");let i=()=>{let{x:f,y:c}=o.steering;r.style.transform=`translate(${f}px, ${c}px)`,t.toggleAttribute("data-held",!!o.stick),o.stick||t.style.removeProperty("transform")};function s(f){document.body.dataset.touch="true";let c=t.getBoundingClientRect(),d=c.x+c.width/2,m=c.y+c.height/2;if(o.begin(Bi(f),e.clientWidth,{x:d,y:m,radius:c.width*.31})){if(o.stick?.id===f.pointerId){let b=o.stick;t.style.transform=`translate(${b.x-d}px,${b.y-m}px)`,i()}e.setPointerCapture(f.pointerId)}}function a(f){let c=o.move(Bi(f));if(c){let d=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));n(c.dx*d,-c.dy*d*.82)}else o.stick?.id===f.pointerId&&i()}function u(f){let c=o.stick?.id===f.pointerId;o.end(f.pointerId),c&&i()}function l(){let f=o.ids;o.clear(),i();for(let c of f)e.hasPointerCapture(c)&&e.releasePointerCapture(c)}return{begin:s,move:a,end:u,clear:l,axes:()=>o.steering}}var fc=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function Vi(e,t,n,o){let r=new Set,i=new Set,s=!1,a=()=>s||i.size>0;function u(){n.setAttribute("aria-pressed",String(a()))}n.addEventListener("click",()=>{o.active()&&(s=!s,u())});let l=null,f=!1,c=!1,d=null,m=Ui(e,t,(p,y)=>{let w=o.active();w&&(w.look(p,y),f=!0,o.hint(""))}),b=()=>{r.clear(),i.clear(),u(),m.clear(),l&&e.hasPointerCapture(l.id)&&e.releasePointerCapture(l.id),l=null,d=null,f=!1,c=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",p=>{if(!(!o.active()||p.metaKey||p.ctrlKey||p.altKey)){if(p.code==="Escape"||p.code==="KeyP"){p.preventDefault(),o.pause();return}if(p.code==="KeyM"&&!p.repeat){p.preventDefault(),o.map();return}if(p.code==="ShiftLeft"||p.code==="ShiftRight"){if(p.repeat)return;i.add(p.code),u()}else fc.has(p.code)&&(p.preventDefault(),p.repeat||r.add(p.code))}}),document.addEventListener("keyup",p=>{r.delete(p.code),i.delete(p.code)&&u()}),window.addEventListener("blur",o.pause),screen.orientation?.addEventListener("change",b),matchMedia("(orientation: portrait)").addEventListener("change",b),window.addEventListener("pagehide",o.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&o.pause()}),e.addEventListener("touchstart",p=>{p.cancelable&&o.active()&&p.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",p=>{if(!(!o.active()||p.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),p.pointerType==="touch"){m.begin(p),o.hint("");return}e.setPointerCapture(p.pointerId),l={id:p.pointerId,x:p.clientX,y:p.clientY,moved:!1}}});let h=()=>{o.active()&&o.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",p=>{if(p.pointerType==="touch"){m.end(p);return}if(!l||l.id!==p.pointerId)return;let y=!l.moved;if(l=null,!o.active()||!y||p.pointerType!=="mouse")return;if(!e.requestPointerLock){h();return}let w={x:p.clientX,y:p.clientY};d=w;let E=()=>{d===w&&(d=null,h())};try{e.requestPointerLock()?.catch(E)}catch{E()}});function x(p){p.pointerType==="touch"?m.end(p):l?.id===p.pointerId&&(l=null)}e.addEventListener("pointercancel",x),e.addEventListener("lostpointercapture",x),document.addEventListener("pointerlockerror",()=>{d&&(d=null,h())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!o.active()||!d){document.exitPointerLock();return}c=!0,l=null,o.hint("")}else c&&(c=!1,o.pause())}),document.addEventListener("mousemove",p=>{let y=o.active();if(y&&document.pointerLockElement===e&&c){if(!p.movementX&&!p.movementY)return;if(d){let{x:w,y:E}=d;if(d=null,p.movementX===-w&&p.movementY===-E)return}y.look(p.movementX*kr,-p.movementY*kr),f=!0}}),e.addEventListener("pointermove",p=>{let y=o.active();if(p.pointerType==="touch"){y&&m.move(p);return}if(!y||!l||l.id!==p.pointerId||document.pointerLockElement===e)return;let w=p.clientX-l.x,E=p.clientY-l.y;!l.moved&&Math.hypot(w,E)<3||(y.look(w*kr,-E*kr),l={id:p.pointerId,x:p.clientX,y:p.clientY,moved:!0},f=!0,o.hint(""))});function g(p,y){let w=Fi(r),{side:E,straight:A}=m.axes();w.side+=E,w.straight+=A;let k=(w.side||w.straight)&&a()?"run":"walk";p.step(w,y,k);let M=f||r.size>0||E!==0||A!==0;return f=!1,{moving:M,gait:k}}return{advance:g,clear:b}}var Ci="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",dc={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},Rr=[.125,.16,.17],nn=[.718,.686,.621],Ni=[.71,.535,.248],io=[.252,.145,.082];function mc(e){let t=[.861,.831,.736],n=14.866-.59;e.box([0,13.016,n],[18.2,.548,.928],t);for(let o of[n-.456,n+.456])e.box([0,13.291,o],[18.26,.105,.061],nn);for(let[o,r]of[...Ci].entries()){if(r===" ")continue;let i=(Ci.length-1-2*o)*.302,s=a=>[i+(.5-Number(a[0])/5)*.352,13.329,n-.277+Number(a[1])*.083];for(let a of dc[r].split("|")){let u=a.split(" ").map(s);for(let l=1;l<u.length;l++)e.tube(u[l-1],u[l],.033,.033,[.246,.188,.107],L.iron,5)}}}var qe={back:9.9,depth:1.36,halfWidth:1.46};function ao(e){let t=new ue,{back:n,depth:o,halfWidth:r}=qe,i=P["T14.05"],s=P["T14.06"];for(let u=0;u<i;u++){let l=o-u*.242,f=(u+1)*s,c=2*(r-.042*u);t.box([0,n+l/2-.035,f-.117],[c,l,.19],G(nn,.84+.034*u)),t.box([0,n+l/2,f-.018],[c+.025,l,.036],nn)}for(let u of[-1,1]){let l=u*.547;if(t.box([l,n+.04,1.52],[1.08,.12,1.91],io,L.wood),t.box([u*1.14,n+.1,1.51],[.14,.2,2.025],nn),!!e){for(let f of[1.01,1.91])t.box([l,n+.119,f],[.85,.052,.654],G(io,1.58),L.wood),t.box([l,n+.146,f],[.74,.039,.546],G(io,.75),L.wood);t.box([u*.102,n+.141,1.464],[.071,.048,.29],Ni,L.iron),t.tube([u*.102,n+.16,1.464],[u*.102,n+.26,1.464],.035,.059,Ni,L.iron)}}let a=n+P["T14.04"];for(let u of[-1,1]){let l=u*1.676;t.quad([0,n-.08,3.126],[l,n-.08,2.708],[l,a,2.708],[0,a,3.126],Rr,L.iron),t.tube([l,n,2.718],[l,a,2.718],.073,.073,Rr,L.iron),t.tube([l,a,2.718],[0,a,3.135],.056,.056,G(Rr,1.52),L.iron),t.tube([u*1.369,n+.01,2.065],[u*1.369,a-.16,2.687],.04,.04,Rr,L.iron)}return t.triangle([-1.66,a-.04,2.717],[0,a-.04,3.126],[1.66,a-.04,2.717],G(Rr,1.31),L.iron),e&&mc(t),t}var de=[.135,.151,.143],he=[.269,.246,.193],Ge=[.727,.687,.589],Oi=[.804,.772,.673],_t=[.232,.155,.106],{wood:Zt,glass:on}=L,$=L.iron,an=1.029,sn=.815,Jt={reach:.92,level:5.15,angle:1.139};function so(e){let t=new ue;if(!e)return t.turn(0,0,[[-.14,.161,Ge],[.9,.13,Ge],[an,0,de]],6),t;t.turn(0,0,[[-.14,.175,Ge],[.085,.175,G(Ge,.6)],[.124,.16,Ge],[.16,.158,G(Ge,.86)],[.187,.142,Oi],[.763,.137,Ge],[.773,.14,he,$],[.86,.14,de,$],[.87,.137,he,$],[.92,.137,Oi],[.938,.149,de,$],[.971,.149,he,$],[1.016,.057,de,$],[an,0,he,$]],8);for(let n of[-1,1])t.tube([n*.11,0,sn],[n*.175,0,sn],.029,.025,de,$,6);return t}function qi(){let e=new ue,t=(n,o)=>{let r=n*Math.PI/6,i=o*Math.PI/2+.785,s=.0096*Math.cos(i);return[(.064+s)*Math.cos(r),.0096*Math.sin(i),(.03+s)*Math.sin(r)]};for(let n=0;n<12;n++)for(let o=0;o<4;o++)e.quad(t(n,o),t(n,o+1),t(n+1,o+1),t(n+1,o),de,$);return e}function Gi(){let e=new ue;return e.tube([-.51,0,0],[.51,0,0],.017,.017,de,$,5),e}function Wi(){let e=new ue;e.turn(0,0,[[-.18,.18,de],[.14,.18,de],[.21,.12,he],[.65,.105,de],[.71,.077,he],[2.95,.048,de],[3.22,.164,de]]),e.turn(0,0,[[3.19,.25,de],[3.25,.25,he],[3.68,.301,[.695,.72,.69],on],[3.692,.347,de],[3.742,.34,he],[3.938,.076,de],[4.032,0,he]],4);for(let t of[-1,1])for(let n of[-1,1])e.tube([.175*t,.175*n,3.239],[.217*t,.217*n,3.68],.022,.025,de,$,4);return e}function co(e){let t=new ue;t.turn(0,0,[[-.19,.166,_t],[.13,.16,de,$],[.23,.116,he,$],[5.7,.079,_t,Zt],[5.82,.095,de,$],[5.85,0,he,$]],e?10:6);let n=Jt.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[n,0,5.89],[n,0,5.49]],r=(s,a)=>{for(let u=1;u<s.length;u++)t.tube(s[u-1],s[u],a,a,de,$,6)};if(r(o,.029),e){r([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),r([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let s of[.48,.63,2.1,5.13,5.64])t.tube([0,0,s],[0,0,s+.073],.135-s*.007,.135-s*.007,de,$,10)}let i=[.71,.737,.69];return t.turn(n,0,[[4.91,0,de],[4.964,.088,he,$],[5.044,.182,i,on],[5.171,.206,i,on],[5.271,.157,i,on],[5.288,.237,de,$],[5.326,.24,he,$],[5.379,.115,de,$],[5.485,.09,de,$],[5.516,0,he,$]],e?12:6),t}function pc(e,t){let i=[.74,.695,.566],s=[.225,.231,.229],a=(u,l)=>{let f=u/8,c=Math.max(0,1-f*f*13);return[l,1.527*f,4.12+.032+.39*(1-f*f)+.19*c-.08*(-1.128-l)]};e.box([-1.128,0,4.12],[.103,3.292,.102],i,$);for(let u=-8;u<8;u++){let l=a(u,-1.128),f=a(u+1,-1.128);e.quad(l,a(u,0),a(u+1,0),f,s,$),e.tube(l,f,.043,.043,i,$,6),t&&u%3===0&&e.tube(l,a(u,0),.015,.015,he,$,4)}for(let u of[-1,1]){let l=u*1.29;if(e.box([-.55,l,4.12],[1.1,.106,.094],he,$),e.box([-1.034,l,.633],[.214,.214,.59],Ge),e.tube([-1.034,l,.9],[-1.034,l,4.12],.07,.054,i,$,8),e.tube([-1.034,l,3.54],[-1.034,.66*l,4.12],.028,.028,i,$,6),e.tube([-1.034,l,3.54],[-.63,l,4.12],.028,.028,he,$,6),!!t){for(let f of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,l,[[f-.058,.059,he],[f,.112,he,$],[f+.038,.106,i,$],[f+.075,.052,he,$]],8);for(let[f,c,d]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=b=>{let h=b*Math.PI/6,x=d*(1.385-.069*b);return[-1.128,u*(f+x*Math.sin(h)),c-x*Math.cos(h)]};for(let b=0;b<15;b++)e.tube(m(b),m(b+1),.019,.019,i,$,4)}e.tube([-1.128,0,4.12],[-1.128,u*.398,4.47],.025,.025,i,$,5),e.tube([-1.128,u*.42,4.14],[-1.128,u*1.1,4.332],.02,.02,i,$,5)}}if(t){for(let u=-10;u<=10;u++)e.tube([-1.128,u*.115,4.084],[-1.128,u*.115,3.971],.043,.01,i,$,4);e.turn(-1.128,0,[[4.68,.061,he],[4.776,.077,i,$],[4.887,0,i,$]],8)}}function lo(e){let t=new ue;for(let n=0;n<5;n++){let o=P["T16.09"]-.245*n,r=3.37-.115*n,i=P["T16.08"]*(n+1)/5;t.box([-.5*o+.05,0,i-.13],[o,r,.2],G(Ge,.81+n*.04)),t.box([-.5*o,0,i-.017],[o,r+.04,.034],Ge)}t.box([-.194,0,1.786],[.298,2.2,2.82],G(_t,.57),Zt),t.box([-.275,0,3.251],[.316,2.378,.201],G(Ge,.77));for(let n of[-1,1]){let o=n*1.134;t.box([-.237,o,1.785],[.346,.224,2.81],G(Ge,.9));let r=n*.508;if(t.box([-.371,r,1.765],[.055,.979,2.705],G(_t,1.31),Zt),!e)continue;for(let[s,a]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,r,s],[.031,.779,a],G(_t,.79),Zt),t.box([-.421,r,s],[.031,.715,a-.061],G(_t,1.6),Zt),t.box([-.441,r,s],[.031,.602,a-.141],G(_t,1.23),Zt);let i=[.689,.512,.266];for(let s of[1.374,1.588])t.tube([-.403,n*.092,s],[-.518,n*.092,s],.038,.033,i,$);t.tube([-.518,n*.092,1.35],[-.518,n*.092,1.613],.026,.026,i,$)}return pc(t,e),t}var cn={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};function at(e,t,n=[1,1,1],o=1,r=0){return{point:e,yaw:t,size:n,tint:o,pitch:r}}var Hi=P["T17.03"]/an;function bc(e,t,n,o){let r=t[0]-e[0],i=t[1]-e[1],s=Math.hypot(r,i),a=P["T17.04"]+.012*Math.sin(o*2.4),u=f=>[e[0]+f*r,e[1]+f*i,e[2]+sn*Hi+(t[2]-e[2])*f-4*a*f*(1-f)];function l(f,c){let d=[];for(let m=0;m<f;m++){let b=(m+.5)/f,h=(t[2]-e[2]+4*a*(2*b-1))/f,x=Math.atan2(h,s/f),g=Math.hypot(s/f,h),p=c?g/.102:g;d.push(at(u(b),n,[p,1,1],c&&m%2?-1:1,x))}return d}return{centre:u(.5),links:l(Math.round(s/.102),!0),line:l(10,!1)}}function Sr(e,[t,n]){let o=e(t,n);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[t,n,o]}function Xi(e,t=!1){let n=[],o=[],r=[],i=[];for(let{a:I,b:V,spans:q,linked:F}of Yn){let H=Math.atan2(V[1]-I[1],V[0]-I[0]),W;for(let re=0;re<=q;re++){let ae=I[0]+(V[0]-I[0])*re/q,B=I[1]+(V[1]-I[1])*re/q,J=Sr(e,[ae,B]),se=F?1:.73;r.push(at(J,H,[se,se,F?Hi:se],.91+.12*(re*7%11)/10)),F&&W&&i.push(bc(W,J,H,re-1)),W=J,o.push([ae,B,.17*se]),F||n.push({host:"school",edge:[ae,B,ae,B,jn]})}F&&n.push({host:"cathedral",edge:[...I,...V,.16]})}let s=at(Sr(e,$n.at),Jt.angle),[a,u,l]=s.point;n.push({host:"tower",edge:[a,u,a,u,.16]}),o.push([a,u,.18]);let f={type:"pendant",x:a+Jt.reach*Math.cos(s.yaw),y:u+Jt.reach*Math.sin(s.yaw),z:l+Jt.level},c=at(Sr(e,Hr.at),Hr.angle),d=Math.cos(c.yaw),m=Math.sin(c.yaw),b=(I,V)=>[c.point[0]-V*d-I*m,c.point[1]-V*m+I*d],h=P["T16.09"],x=[b(-1.72,0),b(-1.72,h),b(1.72,h),b(1.72,0)],g=h/2;n.push({host:"cathedral",edge:[...b(-1.72+g,g),...b(1.72-g,g),g]});let[p,y]=cn.lamp;function w([I,V]){if(t)return o.push([I,V,.18]),n.push({host:"school",edge:[I,V,I,V,.15]}),at(Sr(e,[I,V]),.33,[1,1,P["T14.09"]/4.032])}let E=w([p,y]),A=w(Yo),k=Sr(e,Me(0,qe.back)),M=at([ur.east,ur.north,k[2]],ur.angle),_=qe.depth/2,R=qe.halfWidth-_,T=qe.back+_;n.push({host:"school",edge:[...Me(-R,T),...Me(R,T),_]});let z=[Me(-qe.halfWidth,qe.back),Me(qe.halfWidth,qe.back),Me(qe.halfWidth,T+_),Me(-qe.halfWidth,T+_)];return{posts:r,spans:i,pole:s,portal:c,steps:x,emitter:f,feet:o,barriers:n,lamp:E,opposite:A,door:M,treads:z}}function uo(e){if(e!=="#sobornaya-1911")return;let[,t,n,o,r,i]=di;return{name:t,year:Oe.from,view:{x:n,z:-o,yaw:r*we,pitch:-i*we}}}function gc(e,[t,n,o,r,i]){let s=Math.atan2(r-n,o-t),a=Math.cos(s)*i,u=Math.sin(s)*i;return{id:e,points:[[t-a-u,-n+u-a],[o+a-u,-r-u-a],[o+a+u,-r-u+a],[t-a+u,-n+u+a]]}}function ji(e,t,n){let o=t.calendar[e.year],r=t.sites?.["demidov-law"];if(!Qe(e.year)||!r||!o.strelka?.includes("demidov-law")||o.landmark?.key!=="usp-19"||o.belfry?.key!=="bell-19")return;let i={school:r.id,cathedral:o.landmark.id,tower:o.belfry.id};if(!Object.values(i).every(f=>e.barriers.some(c=>c.id===f)))return;let s=(f,c)=>pe(e.heights,f,-c),a=Xi(s,!0),u={level:s,stems:[],walls:[a.steps,a.treads],ways:[],verge:[]};for(let f of e.barriers)if("circle"in f){let[c,d,m]=f.circle;u.stems.push([c,-d,m])}else u.walls.push(f.points.map(([c,d])=>[c,-d]));for(let f of cn.ways){let c={width:f.width,points:f.points.map(([d,m])=>[d,m])};(f.cover==="verge"?u.verge:u.ways).push(c)}let l=pi(u,a.feet);return{fixtures:a,field:l,terrain:{level:s,stems:u.stems},surveyed:e.barriers,previous:n,barriers:a.barriers.map(({host:f,edge:c})=>gc(i[f],c))}}var xc=new TextDecoder("utf-8",{fatal:!0});function gt(e){try{return JSON.parse(xc.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function st(e,t,n){let o={asset:n,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new ce("SIZE","integrity",o);let r=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new ce("CRYPTO","integrity",o)})):(void 0)(new Uint8Array(e));if(Array.from(r,s=>s.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new ce("HASH","integrity",o);return e}async function Pr(e,t){let n=new Uint8Array(t),o=e.getReader(),r=0;try{for(;;){let i=await o.read();if(i.done)break;if(r+i.value.byteLength>t)throw await o.cancel(),new ce("SIZE","integrity",{bytes:r+i.value.byteLength});n.set(i.value,r),r+=i.value.byteLength}}finally{o.releaseLock()}return r===t?n.buffer:n.slice(0,r).buffer}async function Qt(e,t){return Pr(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var fo=[245,-474,710,684],Yi=2,[vu,wu,yc,vc]=fo,Lr=yc*Yi,Fr=vc*Yi+ze,zr=4*Lr*(Fr-ze);var Tu=[[729,-252],[740,-249],[756,-256],Me(50,19),Me(50,4),[790,-269],[797.2,-270]],Eu=St("Z06-R3"),wc=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],Mu=[[Me(36,-14),[794.8,-298.9],[802,-300.5]],[Me(21,-14),[790,-313.4],[798,-320]],[Me(0,-14),[780,-331.24],[790,-340]],[wc[2],[793,-396],[811.8,-409]]],Tc=[...St("Z04-R2")];Tc[0]=[459.3,-291.1];function Ec(e){let t=wr*2;D(e.byteLength>t+zr,"покрытия Стрелки");let n=new Uint8Array(e,t,zr),o=gt(e.slice(t+zr));D(o&&typeof o=="object"&&"version"in o&&o.version===3&&"members"in o&&"retired"in o&&"barriers"in o,"план Стрелки");let r=new Map;D(o.members&&typeof o.members=="object"&&!Array.isArray(o.members),"ключи Стрелки");let i=new Set,s=f=>{D(Array.isArray(f)&&f.length===3&&f.every(Number.isSafeInteger),"интервал Стрелки");let[c,d,m]=f;return D(c>0&&c<1e5&&!i.has(c)&&d>=0&&m>d&&m<=16777216&&d%3===0&&m%3===0,"привязка Стрелки"),i.add(c),[c,d,m]};for(let[f,c]of Object.entries(o.members))D(/^[a-z][a-z0-9-]{0,85}$/.test(f),"ключ Стрелки"),r.set(f,s(c));D(Array.isArray(o.retired),"замены Стрелки");let a=o.retired.map(s),u=0;for(let[,f,c]of[...r.values(),...a].sort((d,m)=>d[1]-m[1]))D(f>=u,"пересечение интервалов Стрелки"),u=c;let{barriers:l}=o;return D(Array.isArray(l)&&l.length<8192&&l.every(lr),"границы Стрелки"),{values:Ai(e.slice(0,t)),paving:n,members:r,retired:a,barriers:l}}var ln="district.bin.gz";async function $i(e){let n=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!n||Number(n[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let o={sha256:n[1],bytes:Number(n[2])},r={asset:ln,expectedVersion:o.sha256.slice(0,16)},i;try{let a=await fetch("/yaroslavl-walk/"+ln+"?v="+r.expectedVersion,{credentials:"omit",redirect:"error",signal:e});i=await Pr(Or(a,ln,o.sha256),o.bytes)}catch(a){throw e.aborted&&e.reason?.name==="TimeoutError"?new ce("TIMEOUT","fetch",r):(e.throwIfAborted(),Ne(a,"FETCH","fetch",r))}let s=await st(i,o,ln);e.throwIfAborted();try{let a=await Qt(s,wr*2+zr+1048576);return Ec(a)}catch(a){throw Ne(a,"GZIP_STREAM","unpack",r)}}function Ki(e,t,n){if(!n.length)return;let o=t.xyz.length/3,r=t.indices.length,i=n.reduce((d,m)=>d+m.vertices,o),s=n.reduce((d,m)=>d+m.indices,r),a=new Float32Array(3*i),u=new Int8Array(4*i),l=new Uint8Array(4*i),f=new Uint16Array(2*i),c=new Uint32Array(s);a.set(t.xyz),u.set(t.normals),l.set(t.paint),f.set(t.uv),c.set(t.indices),Object.assign(t,{xyz:a,normals:u,paint:l,uv:f,indices:c});for(let d of n)e.draws.push(...d.write(t,o,r)),o+=d.vertices,r+=d.indices}function Zi({centre:e,angle:t,floor:n,data:o}){let r=o.length/Gt;return{vertices:r,indices:r,write({xyz:i,normals:s,paint:a,indices:u},l,f){let c=[1/0,1/0,1/0,-1/0,-1/0,-1/0],d=it(e,t),m=it([0,0],t);for(let b=0;b<r;b++){let h=l+b,x=b*Gt,[g,p]=d(o[x],o[x+1]),[y,w]=m(o[x+3],o[x+4]);i[h*3]=g,i[h*3+1]=n+o[x+2],i[h*3+2]=-p,s[h*4]=Math.round(127*y),s[h*4+1]=Math.round(127*o[x+5]),s[h*4+2]=Math.round(-127*w);let E=o[x+9];s[h*4+3]=E===L.iron?4:E===L.wood?7:E===L.glass?6:1;for(let A=0;A<3;A++)a[h*4+A]=Math.min(255,Math.round(255*o[x+6+A])),c[A]=Math.min(c[A],i[h*3+A]),c[A+3]=Math.max(c[A+3],i[h*3+A]);a[h*4+3]=151,u[f+b]=h}return[{pass:"masonry",start:f,length:r,box:c,offset:0,count:1}]}}}var It=([e,t],[n,o])=>Math.hypot(n-e,o-t);function er([e,t],[n,o],r){return[e+(n-e)*r,t+(o-t)*r]}function fn([e,t],[n,o],r){let i=r/Math.hypot(n-e,o-t);return[(t-o)*i,(n-e)*i]}var tt=([e,t],[n,o])=>[e+n,t+o];function mo(e,t,n){return dt(er(e,t,.5),Math.atan2(t[1]-e[1],t[0]-e[0]),It(e,t),n)}var un=class{mesh=new ue;walls=[];centre;level;floor;constructor(t,n,o=0){this.level=n,this.centre=t,this.floor=o}point(t,n){return[t[0]-this.centre[0],t[1]-this.centre[1],n-this.floor]}at(t,n=0){return this.point(t,Wt(this.level,t)+n)}cap(t,n,o){let r=t.map(([l,f,c])=>[l,f,c-n]),[i,s,a,u]=t;this.mesh.quad(i,s,a,u,o);for(let l=0;l<4;l++){let f=(l+1)%4;this.mesh.quad(r[l],r[f],t[f],t[l],G(o,.82))}}rod(t,n,o,r=te.iron,i=L.iron){this.mesh.tube(t,n,o,o,r,i,4)}post(t,n,o,r=te.iron){let[i,s,a]=this.at(t);this.mesh.box([i,s,a+n*.5-.045],[o,o,n+.09],r,L.iron)}};function Dr(e,t){let n=[e[0]];for(let o=1;o<e.length;o++){let r=e[o-1],i=e[o],s=Math.max(1,Math.round(It(r,i)/t));for(let a=1;a<=s;a++)n.push(er(r,i,a/s))}return n}function po(e,t,n,o,r=te.iron,i=0,s=.11){let a=Dr(t,o),u=G(r,.9);for(let[l,f]of a.entries()){if(l===0||l===a.length-1){let d=a[l===0?1:l-1],m=dt(f,Math.atan2(d[1]-f[1],d[0]-f[0]),s,s);e.cap(m.map(b=>e.at(b,n+.037)),n+.16,r),e.walls.push(m)}else e.post(f,n+.037,s,r);if(!l)continue;let c=a[l-1];for(let d of[.154,n-.031])e.rod(e.at(c,d),e.at(f,d),.044,u);for(let d=1;d<=i;d++){let m=er(c,f,d/(i+1)),[b,h,x]=e.at(m),g=.018;for(let[p,y]of[[g,0],[0,g]])e.mesh.quad([b-p,h-y,x+.15],[b+p,h+y,x+.15],[b+p,h+y,x+n-.02],[b-p,h-y,x+n-.02],r,L.iron)}}for(let[l,f]of t.entries())l&&e.walls.push(mo(t[l-1],f,s))}var mn=St("Z03-B1"),ho=.14,Mc=P["T08.04"],[_r,Ir]=mn.slice(7,9),dn=(Mc+ho)*.5/It(_r,Ir),Ji=[tt(xr,[(_r[0]-Ir[0])*dn,(_r[1]-Ir[1])*dn]),tt(xr,[(Ir[0]-_r[0])*dn,(Ir[1]-_r[1])*dn])],Ac=St("Z03-O1"),pn=Ac.map(e=>tt(e,[5.33,-11.65]));function kc(e){let[t,n]=pn,o=P["T08.01"],r=P["T08.02"],s=It(t,n)/6-r,a=Dr(pn,r+s),u=G(te.plaster,.94);for(let[l,f]of a.entries()){if(l%3===0){let[m,b,h]=e.at(f);e.mesh.box([m,b,h+.414],[s*2.7,s*2.95,o+.153],u),e.mesh.box([m,b,h+o+.033],[.422,.422,.116],te.stone),e.mesh.box([m,b,h+o+.115],[.329,.329,.054],u)}else e.post(f,o+.016,s);if(!l)continue;let c=a[l-1],d=.124;for(let m of[d,o-.053])e.rod(e.at(c,m),e.at(f,m),.052);for(let m=0;m<5;m++){let b=er(c,f,(m+.5)/5),h=x=>{let g=x*Math.PI/6,p=.192*Math.cos(g)/It(c,f);return e.at(tt(b,[p*(f[0]-c[0]),p*(f[1]-c[1])]),o*.523+.212*Math.sin(g))};for(let x=0;x<12;x++)e.rod(h(x),h(x+1),.023);e.rod(e.at(b,d),e.at(b,o*.523-.21),.029),e.rod(e.at(b,o*.523+.21),e.at(b,o-.051),.029)}}e.walls.push(mo(t,n,.282))}function Rc(e,t){let n=P["T05.01"],o=[.689,.579,.443],r=Dr(t,.544),i=r.map((s,a)=>{let u=r[Math.max(0,a-1)],l=r[Math.min(r.length-1,a+1)],f=a?fn(u,s,1):fn(s,l,1),c=a===r.length-1?f:fn(s,l,1),[d,m]=tt(f,c),b=n*.5/(d*f[0]+m*f[1]);return[tt(s,[-d*b,-m*b]),tt(s,[d*b,m*b])]});for(let s=1;s<r.length;s++){let[a,u]=i[s-1],[l,f]=i[s],c=s%6===0||t.length>2&&s<6?.021:.063;e.cap([e.at(a,.022),e.at(l,c),e.at(f,c),e.at(u,.022)],.134,G(o,1+.046*Math.sin(s*19))),c>.05&&e.rod(e.at(l,.058),e.at(f,.058),.033,G(te.wood,1.05),L.wood);for(let[d,m]of[[a,l],[u,f]])e.rod(e.at(d,.063),e.at(m,.063),.076,te.plaster,L.wood)}}function Sc(e){let t=St("Z02-S2"),n=yr[1].at(-1),o=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...t.slice(1).map((i,s)=>[t[s],i]),[[875,-387],[873,-399]]];for(let i of o){let s=Dr(i,1.37);for(let[a,u]of s.entries()){if(a%11>=7||It(u,n)<2.9)continue;let l=tt(u,[2+Math.sin(a*7)*.78,Math.cos(a*3)*.65]),f=e.at(l,-.184),c=[f[0]+Math.cos(a)*.092,f[1]-.12,f[2]+.281+Math.sin(a*11)*.065],d=G(te.stone,.68+.23*Math.cos(a*7));e.mesh.tube(f,c,.87,.41,d,L.matte,6),e.mesh.tube(c,[c[0]+.12,c[1]-.09,c[2]+.087],.41,0,d,L.matte,6)}}let r=P["T09.04"];for(let[i,s]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let a=-4;a<=4;a++){let u=tt(s,[Math.cos(i*11+a)*.654,a*.61]),l=e.at(u,-.094),f=[l[0]-.064,l[1]+.137,l[2]+r*(.84+.25*Math.cos(i*8+a))],c=[.275+.052*Math.sin(i+a),.364+.068*Math.cos(a),.143];e.mesh.tube(l,f,.51,.339,c,L.matte,5),e.mesh.tube(f,[f[0]+.17,f[1],f[2]+.18],.339,0,G(c,1.19),L.matte,5)}}function Qi(e){let t=[790,-235],n=new un(t,e);kc(n);let o=P["T08.01"],r=er(pn[1],mn[1],.12);for(let s of[.154,o-.031])n.rod(n.at(pn[1],s),n.at(r,s),.047);po(n,[r,...mn.slice(1,8),Ji[0]],o,2.38,te.iron,8,ho),po(n,[Ji[1],...mn.slice(8)],o,2.38,te.iron,8,ho);for(let s of yr)Rc(n,s);let i=dt(yr[1].at(-1),0,P["T05.05"],P["T05.05"]);return n.cap(i.map(s=>n.at(s,.031)),.106,[.644,.563,.431]),Sc(n),{key:"volga-rail",source:t,triangles:60364,extent:[108,196],angle:0,centre:t,floor:0,walls:n.walls,data:n.mesh.data}}var We=[.725,.646,.516],tr=[.647,.565,.454],Be=[.847,.783,.672],ea=[.673,.417,.294],ta=[.275,.326,.298];function Pc(e){let{edge:t,top:n,opening:o}=ie,r=36;function i(a,u,l=0,f=0){let c=Math.PI*(u/r-.5),d=Math.sin(c)*o;return[a*(t+f),d+l*Math.sin(c),Wn(a*t,d)-n+l*Math.cos(c)]}let s=a=>[a[0],a[1],-.36];for(let a=1;a<=r;a++){let u=G(We,.876+.09*Math.sin(a*37));e.quad(i(1,a-1),i(-1,a-1),i(-1,a),i(1,a),u);for(let l of[-1,1]){let f=i(l,a-1),c=i(l,a);e.quad(f,c,s(c),s(f),tr);let d=i(l,a-1,0,.126),m=i(l,a,0,.126),b=i(l,a-1,.57,.126),h=i(l,a,.57,.126);e.quad(d,m,h,b,G(Be,.92+.076*Math.sin(a*3.47))),e.quad(f,c,m,d,We),e.quad(b,h,i(l,a,.57),i(l,a-1,.57),tr)}}}function Lc(e,t){let{edge:n,clear:o,start:r,end:i}=ie,s=n-o,a=t*(n+o)*.5,u=i-r,l=(r+i)/2;e.box([a,l,.096],[s*.939,u,.204],We);for(let f of[.323,.931,1.05])e.box([a,l,f],[.086,u,.072],te.iron,L.iron);for(let f=0;f<=16;f++){let c=r+.29+(u-.58)*f/16;if(f%4===0?(e.box([a,c,.552],[s*.89,.48,1.113],Be),e.box([a,c,1.13],[s,.569,.105],We),e.box([a,c,1.204],[s*.8,.486,.072],Be)):e.box([a,c,.656],[.121,.121,.986],te.iron,L.iron),f!==16)for(let d=1;d<=10;d++){let m=c+d*(u-.58)/176;e.box([a,m,.619],[.039,.039,.693],te.iron,L.iron)}}}function ra(){let e=new ue,{edge:t,start:n,end:o,opening:r}=ie;e.box([0,(n+o)/2,-.216],[2*t,o-n,.44],We),e.box([0,(n+o)/2,-.497],[2*t+.332,o-n,.176],Be);for(let i of[-1,1]){let s=i>0?o:n,a=Math.abs(s)-r,u=(s+i*r)/2;e.box([0,u,-6.2],[2*t,a,11.413],tr);for(let l of[-1,1]){let f=l*(t+.084);e.box([f,u,-1.03],[.265,a,.39],We),e.box([f,u,-.745],[.36,a,.213],Be);for(let c=0;c<20;c++){let d=-1.426-c*.449;e.box([l*(t+.016),u,d],[.14,a-.025,.435],G(We,.94+.051*Math.sin(c*23+i)))}e.box([f,i*(r+.276),-8.67],[.29,.552,4.09],Be),e.box([f,i*(r+.483),-6.64],[.46,.96,.287],We)}Lc(e,i)}return Pc(e),{key:"volga-stone",source:[663.8,19.1],extent:[20.55,26.9],triangles:2512,centre:At,angle:kt,floor:ie.top,walls:[],data:e.data}}function Fc(e,t,n){let o=P["T25.05"];for(let r of[-1,1]){e.box([t+r*.437,0,n+o*.404],[.095,.978,o*.81],te.chalk,L.wood);for(let i=0;i<5;i++){let s=n+.157+i*.326;e.tube([t+r*.49,-.466,s+.107],[t+r*.49,.466,s-.11],.069,.069,te.iron,L.wood,5)}e.triangle([t-.497,r*.49,n+o*.804],[t+.497,r*.49,n+o*.804],[t,r*.49,n+o-.042],te.chalk,L.wood),e.quad([t,-.584,n+o],[t,.584,n+o],[t+r*.595,.584,n+o*.799],[t+r*.595,-.584,n+o*.799],ta,L.iron)}e.box([t,.466,n+o*.405],[.911,.07,o*.805],te.wood,L.wood),e.box([t,.418,n+.733],[.671,.05,1.388],G(te.wood,.32),L.wood)}function zc(e,t){let n=P["T26.03"],o=P["T25.06"],r=ie.top-fr.base,i=-t-n/2;e.box([i,0,r-.179],[n+.061,o,.356],G(te.wood,.82),L.wood);for(let s of[-1,1]){e.box([i,s*o*.478,r+.795],[n,.069,.11],te.iron,L.iron),e.tube([-t,-s*o*.358,r-3.61],[-t-n*.79,-s*o*.358,r-.19],.127,.127,te.wood,L.wood);for(let a=0;a<7;a++)e.box([-t-a*n/6,s*o*.478,r+.39],[.071,.071,.891],te.iron,L.iron)}Fc(e,i-.725,r)}function Dc(e,t,n){let r=ie.top-fr.base+2.69;e.box([t,0,r-1.355],[.22,2*1.77,2.77],ea);for(let i=1;i<=20;i++){let s=(a,u,l)=>[l,Math.cos(a*Math.PI/20)*u,r+Math.sin(a*Math.PI/20)*u];e.triangle([t+.121,0,r],s(i,1.77,t+.121),s(i-1,1.77,t+.121),ea),e.quad(s(i-1,1.77,t+.21),s(i,1.77,t+.21),s(i,1.77+.383,t+.21),s(i-1,1.77+.383,t+.21),G(Be,i%2?.92:1))}for(let i of[-1,1])e.box([t,i*(1.77+.196),r-1.406],[.419,.387,2.842],Be);for(let i=1;i<23;i++){let s=i*.186-2.706,a=s<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-s*s));a>0&&e.box([t+.136,0,r+s],[.033,a*2,.011],tr)}e.box([-t,0,r-1.27],[.319,1.639,2.656],G(te.wood,.58),L.wood);for(let i of[r-.37,r-2.13])e.box([-t-.177,0,i],[.09,1.64,.073],te.iron,L.iron);for(let i of[-1,1])e.box([-t-.08,i*.899,r-1.27],[.31,.182,2.793],We);e.box([-t,0,r+.147],[.531,2.239,.21],Be);for(let i of[-1,1])for(let s of[-.57,0,.57])e.box([s*t,i*n,2.76],[.71,.196,1.014],tr),e.box([s*t,i*(n+.107),2.556],[.353,.04,.647],te.iron)}function na(){let{width:e,depth:t,u:n,v:o}=fr,r=Jo(n,o),i=new ue,a=(Math.min(e,t)+.84)*.5*Math.tan(P["T25.03"]*Math.PI/180),u=P["T25.04"]-a,l=e*.5,f=t*.5;i.box([0,0,(u-1.55)/2],[e,t,u+1.55],G(Be,.938)),i.box([0,0,-.094],[e+.491,t+.491,2.29],We);for(let[c,d,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[u-.52,.425,.416],[u-.178,.289,.714]])i.box([0,0,c],[e+m,t+m,d],c>4?Be:We);for(let c of[-1,1]){for(let d of[-1,1]){i.box([c*(l-.461),d*(f-.461),u*.48],[1.227,1.227,u*.96],We);for(let m of[1.328,5.48,10.5,u-.691])i.box([c*(l-.461),d*(f-.461),m],[1.391,1.391,.304],Be)}for(let d of[7.705,12.676])for(let m of[-1,0,1]){let b=d>11?1.179:1.689;for(let h of[0,1]){if(!h&&m===0&&d<10)continue;let x=c*(h?f:l),g=(p,y,w,E,A)=>{let k=h?[m*4.06,x+c*p,d+E]:[x+c*p,m*4.06,d+E];i.box(k,h?[w,y,b]:[y,w,b],A)};g(.016,.16,1.19,0,tr),g(.102,.039,.897,0,G(te.panes,.716));for(let p of[-.272,0,.272])i.box(h?[m*4.06+p,x+c*.142,d]:[x+c*.142,m*4.06+p,d],[.045,.045,b+.023],te.iron,L.iron);i.box(h?[m*4.06,x,d-b*.5]:[x,m*4.06,d-b*.5],h?[1.38,.331,.15]:[.331,1.38,.15],Be)}}}return Dc(i,l,f),zc(i,l),Gn(i,[0,0,u],e+.84,t+.84,a,ta),{key:"volga",source:[698,2.8],extent:[13.88,13.46],triangles:2716,centre:r,angle:kt,floor:fr.base,walls:[dt(r,kt,e+.52,t+.52)],data:i.data}}var oa=new Map([[Gr.key,$o],["volga-stone",ra],["volga",na],["volga-rail",Qi]]);function _c(e,[t,n],o,r,i){let s=e.filter(a=>a.pass==="masonry"&&a.offset===0&&a.box[0]>=t-o&&a.box[3]<=t+o&&a.box[2]>=-n-r&&a.box[5]<=-n+r);if(s.reduce((a,u)=>a+u.length,0)!==i*3)throw new Error("Изменилась геометрия базового выпуска. Проверьте привязку Стрелки.");return s}function ia(e,[t,n,o]){let r=0;if(e.draws=e.draws.filter(i=>i.start<n||i.start>=o||i.pass!=="masonry"||i.offset!==0?!0:(r+=i.length,!1)),r!==o-n)throw new Error("Выпуски замены и геометрии не совпадают.");e.barriers=e.barriers.filter(i=>i.id!==t)}function bo(e){let{landmark:t,belfry:n}=e.place??{};return Qe(e.year)&&t?.key==="usp-19"&&n?.key==="bell-19"&&[t,n].every(o=>e.barriers.some(r=>r.id===o.id))}function aa(e,t,n){let o=e.place;if(!bo(e)||!o?.belfry)return;let r=o.belfry,i=n?[Ri(e,t.instances,n.values)]:[];if(n){e.paving=n.paving,e.barriers=[...e.barriers,...n.barriers];for(let p of n.retired)ia(e,p)}let[s,a]=Mt,[u,l]=qn;if(Math.hypot(r.x-u,r.z+l)>.01)throw new Error("Изменилась привязка колокольни.");let f=_c(e.draws,qn,9.33,9.33,13272),c=Math.min(...f.map(p=>p.box[1])),d=Math.max(...f.map(p=>p.box[4])),m=jo/(d-c),b=Wt((p,y)=>pe(e.heights,p,-y),Mt),h=s-u,x=l-a,g=new Set;for(let p of f){for(let y=p.start;y<p.start+p.length;y++){let w=t.indices[y];if(g.has(w))continue;g.add(w);let E=3*w;t.xyz[E]+=h,t.xyz[E+1]=b+(t.xyz[E+1]-c)*m,t.xyz[E+2]+=x;let A=4*w,k=t.normals,M=127/(Math.hypot(k[A],k[A+1]/m,k[A+2])||127);k[A]=Math.round(k[A]*M),k[A+1]=Math.round(k[A+1]/m*M),k[A+2]=Math.round(k[A+2]*M)}for(let y of[0,3])p.box[y]+=h,p.box[y+1]=b+(p.box[y+1]-c)*m,p.box[y+2]+=x}if(e.barriers=e.barriers.map(p=>p.id===r.id&&"points"in p?{id:p.id,points:p.points.map(([y,w])=>[y+h,w+x])}:p),e.place={...o,belfry:{...r,x:s,z:-a}},e.probe=[s+14,b+4.5,-a],n)for(let[p,y]of oa){let w=n.members.get(p);if(!w)continue;let[E,A,k]=w,M=y((_,R)=>pe(e.heights,_,-R));if(k-A!==M.triangles*3)throw new Error("Изменилась модель "+p);ia(e,w);for(let _ of M.walls)e.barriers.push({id:E,points:_.toReversed().map(([R,T])=>[R,-T])});i.push(Zi(M))}Ki(e,t,i)}var sa=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],hn=sa.length,ca=/^[a-z0-9_-]{1,60}$/,go=[586,16,400,512];async function la(e,t,n,o){D(oe(e)&&e.era===n.terrain&&xe(e.bounds,4)&&e.bounds.every((c,d)=>c===o[d])&&Vn(e.heights,o)&&xe(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&xe(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(lr),"план местности");let r=[],i=new Set,s=e.growth;D(s===void 0||oe(s),"посадки");let a=s&&Object.hasOwn(s,t)?s[t]:{};D(oe(a),"посадки этого года");let u=new Map;for(let[c,d]of Object.entries(a))D(/^[1-9]\d{0,8}$/.test(c)&&typeof d=="number"&&d>=.45&&d<1,"размер посадки"),u.set(Number(c),d);let l=0;for(let c of e.entries){D(Array.isArray(c)&&c.length===6,"размещение");let[d,m,b,h,x,g]=c;if(D(Number.isInteger(d)&&d>l&&d<=4294967295&&typeof m=="string"&&ca.test(m)&&Number.isInteger(b)&&Number.isInteger(h)&&b<h&&xe(x,hn)&&x.slice(4,8).every(p=>p>0)&&(g===null||oe(g)),"объект календаря"),l=d,!(t<b||t>=h)){if(g!==null){if(D(!u.has(d),"посадка не может перемещаться"),!Object.hasOwn(g,t))continue;let p=g[t];D(xe(p,2),"положение на реке");let y=x.slice();y[0]=p[0],y[2]=p[1],r.push({id:d,key:m,transform:y})}else if(u.has(d)){D(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(m),"вид посадки");let p=x.slice(),y=u.get(d)??1;for(let w=4;w<=6;w++)p[w]*=y;r.push({id:d,key:m,transform:p})}else r.push({id:d,key:m,transform:x});i.add(d)}}D(r.length===n.objects,"число объектов");for(let c of u.keys())D(i.has(c),"посадка вне своего интервала");let f=new DataView(new ArrayBuffer(r.length*4));for(let[c,{id:d}]of r.entries())f.setUint32(c*4,d,!0);await st(f.buffer,{bytes:f.byteLength,sha256:n.selection},"состав квартала");for(let c of[n.landmark,n.belfry])c&&D(r.some(d=>d.id===c.id&&d.key===c.key&&d.transform[0]===c.x&&d.transform[2]===c.z),"ориентир");return D(n.chambers===r.some(c=>c.key==="chambers"),"палаты"),{active:r,heights:e.heights,bounds:o,barriers:e.barriers.filter(c=>i.has(c.id)).map(c=>{let d=u.get(c.id);if(d===void 0)return c;D("circle"in c,"ствол посадки");let[m,b,h]=c.circle;return{id:c.id,circle:[m,b,h*d]}}),sun:e.sun,cover:e.texture}}function ua(e){D(e.byteLength>=20,"заголовок слоя");let t=new DataView(e).getUint32(0,!0);D(t>0&&t<=128*1024&&t+20<=e.byteLength,"описание слоя");let n=gt(e.slice(4,4+t));D(oe(n)&&oe(n.entries)&&Array.isArray(n.draws)&&n.draws.every(Ot),"пакет моделей");let o=new Map,r=n.draws.slice();for(let[s,a]of Object.entries(n.entries)){let u=Array.isArray(a)?a:[a];D(ca.test(s)&&u.length>0&&u.every(Ot),"шаблон объекта"),o.set(s,u),r.push(...u)}D(r.length>0&&r.every(s=>!s.cull&&!s.omitFromProbe&&s.count===1&&s.offset===0),"группы слоя");let i=e.slice(4+t);return{base:n.draws,prototypes:o,mesh:qt(i,{draws:r,byteLength:i.byteLength})}}function Ic(e,t,n){let[o,r,i,s,a,u,l]=n,f=Math.cos(s),c=Math.sin(s),d=n[11],m=(t[0]+t[3])*a*.5,b=(t[2]+t[5])*l*.5,h=(t[3]-t[0])*a*.5,x=(t[5]-t[2])*l*.5,g=o+f*m+c*b,p=i-c*m+f*b,y=Math.abs(f)*h+Math.abs(c)*x,w=Math.abs(c)*h+Math.abs(f)*x;e[0]=Math.min(e[0],g-y),e[1]=Math.min(e[1],r+t[1]*u+m*d-Math.abs(d)*h),e[2]=Math.min(e[2],p-w),e[3]=Math.max(e[3],g+y),e[4]=Math.max(e[4],r+t[4]*u+m*d+Math.abs(d)*h),e[5]=Math.max(e[5],p+w)}function Bc(e,t,n,o){let r=new Map;function i(s){let{transform:a,key:u}=s,l=n.get(u);D(l,u);let f=s.id===0?24:u.endsWith("-far")?144:u.endsWith("-near")?36:64,c=s.id===t.landmark?.id,d=`${u}/${Math.floor(a[0]/f)}/${Math.floor(a[2]/f)}/${Number(c)}`,m=r.get(d);m||(m={parts:l,boxes:l.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:c},r.set(d,m)),m.rows.push(a);for(let b=0;b<l.length;b++)Ic(m.boxes[b],l[b].box,a)}for(let s of e.active)i(s);for(let s of o)i(s);return r.values()}function fa(e,t,n,o,r){let i=0,s=0;for(let{mesh:M}of o)i+=M.xyz.length/3,s+=M.indices.length;let a=1+n.active.length+r.length,u=i*24+s*4+a*hn*4;D(u<=64*1024*1024,"память сцены");let l={xyz:new Float32Array(i*3),normals:new Int8Array(i*4),paint:new Uint8Array(i*4),uv:new Uint16Array(i*2),indices:new Uint32Array(s),instances:new Float32Array(a*hn)},f=[],c=new Map,d=0,m=0;for(let{mesh:M,base:_,prototypes:R}of o){l.xyz.set(M.xyz,d*3),l.normals.set(M.normals,d*4),l.paint.set(M.paint,d*4),l.uv.set(M.uv,d*2);for(let z=0;z<M.indices.length;z++)l.indices[m+z]=M.indices[z]+d;let T=z=>({...z,start:z.start+m});f.push(..._.map(T));for(let[z,I]of R){D(!c.has(z),"дублирующаяся модель");let V=z==="demidov-fire"?1:z==="demidov-works"?.72:z==="demidov-remains"?.51:0;c.set(z,I.map(q=>{let F=T(q);return V&&F.pass==="masonry"&&(F.soot=V),F}))}d+=M.xyz.length/3,m+=M.indices.length}l.instances.set(sa);let b=1;for(let M of Bc(n,t,c,r)){let _=M.rows.length;for(let[R,T]of M.parts.entries()){let z={...T,box:M.boxes[R],offset:b,count:_};z.pass==="meadow"&&(z.box[1]-=.5),M.omit&&(z.omitFromProbe=!0),f.push(z)}for(let R of M.rows)l.instances.set(R,b++*hn)}D(b===a,"диапазоны экземпляров");let h=t.landmark?.x??719,x=t.landmark?.z??282,g=pe(n.heights,h,x);D(g!==null,"опора для отражений");let{bounds:p,heights:y,barriers:w,sun:E,cover:A}=n,k=qr({version:1,year:e,coordinates:"east,up,south/m",bounds:p,lightRect:go,sun:E,cover:A,byteLength:u,heights:y,barriers:w,draws:f,probe:[h,g+4.5,x],place:t},e);return{mesh:l,scene:k}}function da(e,t){let n=document.createElement("canvas");n.width=e,n.height=t;let o=n.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!o)throw new Error("Браузер не поддерживает построение плана квартала.");return o}function ma(e,t,n){let[,,,o,r]=e.cover,i=da(o,r);for(let u of t)D(u.width===o&&u.height===r,"размер покрытия");i.drawImage(t[0],0,0);let s=i.getImageData(0,0,o,r),a=s.data;if(t.length===2){i.drawImage(t[1],0,0);let u=i.getImageData(0,0,o,r).data;for(let l=0;l<a.length;l++)a[l]=Math.round(a[l]+(u[l]-a[l])*n)}return s}function pa(e,t){let[n,o,r,i]=e.bounds,[s,a,u,l]=e.cover,f=83667;function c(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}let d=[],m=Math.floor((r-n+40)*(i-o+40)*1.24);for(let b=0;b<m;b++){let h=n-20+c()*(r-n+40),x=o-20+c()*(i-o+40),g=c(),p=c()+c()+c()-1.5,y=c()*Math.PI*2,w=c(),E=c(),A=4*(Math.round((x-a)/u)*l+Math.round((h-s)/u)),k=Math.min(1,(t[A+1]-t[A]-6)/19);if(!(k>0))continue;let M=Math.sin(h*.71+x*.48)+Math.cos(x*1.35+.6*Math.sin(h*.53))+Math.sin(x*.29+h*.37);if(k*(.52+.22*M)<=g)continue;let _=pe(e.heights,h,x);if(_===null||_<=.19)continue;let R=Math.max(.39,Math.min(1.73,.88+.13*M+.54*p));d.push({id:0,key:E<.043?"flower":"blade",transform:[h,_-.017,x,y,R,R,R,.7+.38*w+.023*M,1,1,1,0,1,1,1,0]})}return d}function xo(e,t=go){let[n,o,r,i]=t,s=e.heights.district?1:2,a=s*r,u=s*i,l=da(a,u);l.fillStyle="#e9e9e9",l.fillRect(0,0,a,u);let f=h=>(h-n)*s,c=h=>(h-o)*s;for(let h of e.barriers){if(!("circle"in h))continue;let[x,g,p]=h.circle,y=(2+6.5*p)*s,w=l.createRadialGradient(f(x),c(g),0,f(x),c(g),y);w.addColorStop(0,"#0000008c"),w.addColorStop(1,"#00000000"),l.fillStyle=w,l.fillRect(f(x)-y,c(g)-y,y*2,y*2)}l.fillStyle="#5c5c5c",l.shadowColor="#000000cb",l.shadowBlur=3*s;for(let h of e.barriers)if("points"in h){l.beginPath();for(let[x,g]of h.points)l.lineTo(f(x),c(g));l.closePath(),l.fill()}let d=l.getImageData(0,0,a,u),m=d.data,b=e.heights;for(let h=0;h<u;h++){let x=(o+(h+.5)/s-b.z)/b.pitch,g=Math.floor(x);for(let p=0;p<a;p++){let y=(n+(p+.5)/s-b.x)/b.pitch,w=Math.floor(y),E=(h*a+p)*4;if(m[E]=255,m[E+2]=0,w<0||g<0||w>=b.width-1||g>=b.depth-1)continue;let A=g*b.width+w,k=b.samples,M=b.district?k[A+(y-w+x-g>1?b.width+1:0)]:k[A+(y-w>x-g?1:b.width)],_=Math.hypot(M-k[A+(b.district?b.width:0)],k[A+(b.district?1:b.width+1)]-M)/b.pitch;m[E+2]=230*_,m[E+1]*=1-.14*Math.min(_,1)}}return d}async function gn(e,t,n,o){let r=document.getElementById(`file-${e}`);if(r){let u=r.textContent.trim();D(u.length<=Math.ceil(n/3)*4,e);let l=atob(u),f=new Uint8Array(l.length);for(let c=0;c<l.length;c++)f[c]=l.charCodeAt(c);return f.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let i=e==="manifest.json"?"walk.json":e,s={asset:i,expectedVersion:t.slice(0,16)},a;try{let u=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${t.slice(0,16)}`;a=await fetch(u,{signal:o,credentials:"omit",redirect:"error",cache:"default"});let l=Or(a,i,t);return await Pr(l,n)}catch(u){throw o.aborted&&o.reason?.name==="TimeoutError"?new ce("TIMEOUT","fetch",s):(o.throwIfAborted(),Ne(u,"FETCH","fetch",s))}}async function Uc(e,t,n){let o=0;async function r(){for(;o<e.length;)t.throwIfAborted(),await n(e[o++])}await Promise.all(Array.from({length:Math.min(4,e.length)},r))}function ha({images:e,mesh:t,square:n}){let o=t.xyz.buffer;n&&"transfer"in o&&typeof o.transfer=="function"&&o.transfer(0);for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function ba(e){Vo(!0);let t=await gn("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return Wo(gt(await st(t,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:t.byteLength},"walk.json")),"web")}var bn=class{#e=new Map;#t;#r=0;constructor(t=6*1024*1024){this.#t=t}get bytes(){return this.#r}get(t){let n=this.#e.get(t);return n&&(this.#e.delete(t),this.#e.set(t,n)),n}keep(t,n){if(!(n.byteLength>this.#t||this.#e.has(t))){for(let[o,r]of this.#e){if(this.#r+n.byteLength<=this.#t)break;this.#e.delete(o),this.#r-=r.byteLength}this.#e.set(t,n),this.#r+=n.byteLength}}};async function yo(e,t,n){try{D(e.byteLength>=18,"gzip");let o=new DataView(e).getUint32(e.byteLength-4,!0);D(o>0&&o<=t,"размер слоя");let r=await Qt(e,o);return D(r.byteLength===o,"распаковка"),r}catch(o){throw Ne(o,"GZIP_STREAM","unpack",{asset:n,bytes:e.byteLength})}}async function ga(e,t,n,o,r,i){let s=new AbortController,a=AbortSignal.any([n,s.signal]);a.throwIfAborted(),D(Tt(t,e),"нет даты в календаре");let u=e.calendar[t],l={},f=new Set;async function c(x){let g=e.files[x],p=x.startsWith("cal-")?i:void 0,y=p?.get(g.sha256);if(y)return y;let w=await st(await gn(x,g.sha256,g.bytes,a),g,x);return a.throwIfAborted(),p?.keep(g.sha256,w),w}async function d(x){let g=typeof x=="string"?new Blob([await c(x)],{type:"image/webp"}):x;a.throwIfAborted();let p=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new ce("WEBP_DECODE","image",typeof x=="string"?{asset:x,expectedVersion:e.files[x].sha256.slice(0,16)}:{})});return a.aborted&&(p.close(),a.throwIfAborted()),f.add(p),D(p.width>0&&p.width<=4096&&p.height>0&&p.height<=4096,"размер материала"),p}let m=0;async function b(x,g){await Uc(x,a,async p=>{await g(p),a.aborted||o(14+Math.round(68*(++m/x.length)))}),a.throwIfAborted()}let h=ne.filter(x=>!Et(x)&&!r?.(x));try{if(De(t)){let R=e.editions[t],T=qr(gt(await c(R.scene)),t);D(T.bounds.every((W,re)=>W===e.zone.bounds[re])&&(!e.sites||T.selection===u.selection),"контур и состав квартала"),T.place=u,a.throwIfAborted(),o(14);let z,I=bo(T),V=ne.filter(W=>(Et(W)||h.includes(W))&&!(I&&(W==="reflection"||W==="walls"||W==="landlight"))),q,F,H=["geometry"];if(I&&H.push("district"),H.push(...V),await b(H,async W=>{W==="geometry"?z=qt(await yo(await c(R.geometry),T.byteLength,R.geometry),T):W==="district"?F=await $i(a):l[W]=await d(_n(t,W))}),D(z&&V.every(W=>l[W])&&(!I||F),"комплект"),Qe(t)){let{heights:W,bounds:re,barriers:ae}=T;aa(T,z,F),q=ji(T,e,{heights:W,bounds:re,barriers:ae}),I&&(l.landlight=await d(xo(T,T.lightRect)))}return D(l.cover&&l.landlight&&l.cover.width===T.cover[3]&&l.cover.height===T.cover[4],"координаты земли"),{scene:q?{...T,barriers:[...T.barriers,...q.barriers]}:T,mesh:z,images:{...l,cover:l.cover,landlight:l.landlight},square:q}}let x=await la(gt(await yo(await c(u.plan),4*1024*1024,u.plan)),t,u,e.zone.bounds);a.throwIfAborted(),o(14);let g=[],p=new Map,y=[];for(let R of h)y.push(async()=>{l[R]=await d(_n(ft,R))});for(let[R,T]of u.maps.entries())y.push(async()=>{g[R]=await d(T)});let w=[u.ground,Bn,...u.layers];for(let R of w)y.push(async()=>{let T=await yo(await c(R),8388608,R);a.throwIfAborted(),p.set(R,ua(T))});await b(y,R=>R()),D(1+y.length===h.length+Un(u).length,"опись слоёв");let E=ma(x,g,u.blend);for(let R of g)R.close(),f.delete(R);let A=w.map(R=>{let T=p.get(R);return D(T,R),T}),k=fa(t,u,x,A,pa(x,E.data)),M=await d(E),_=await d(xo(x));return a.throwIfAborted(),o(84),{...k,images:{...l,cover:M,landlight:_}}}catch(x){s.abort();for(let g of f)g.close();throw x}}var xn=class{#e;#t=null;#r;#n=!1;constructor(t,n){this.#e=t,this.#r=n}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let t=this.#t;this.#t=null,t?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#e))}reposition(t){if(this.#n||this.#t||t.year!==this.#e.world.year)return!1;let n={...this.#e,world:t};try{this.#r.paint(n)}catch{return this.#r.paint(this.#e),!1}return this.#e=n,!0}select(t){if(this.#n||t===this.pending||(this.cancel(),t===this.current.world.year))return;let n={year:t,controller:new AbortController};return this.#t=n,this.#o(n)}async#o(t){let n=this.#r,o=this.current,r=t.controller.signal,i;try{if(i=await n.prepare(t.year,o.world.pose,r),this.#t!==t)return;if(i.visit.world.year!==t.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(r),this.#t!==t)return;try{n.paint(i.visit)}catch(s){throw n.paint(o),s}}catch(s){this.#t===t&&(this.#t=null,t.controller.abort(),n.failed(t.year,s));return}finally{i&&this.#t!==t&&n.release(i.visit)}this.#e=i.visit,this.#t=null;try{n.commit(i.visit,i.message)}finally{n.release(o)}}};function Bt(e){return new Promise((t,n)=>{e.throwIfAborted();let o=requestAnimationFrame(()=>{e.removeEventListener("abort",r),t()}),r=()=>{cancelAnimationFrame(o),n(e.reason)};e.addEventListener("abort",r,{once:!0})})}var vo={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function yn(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function vn(e,t){if(De(t))return vo[t];let n=e.calendar[t],o=yn(n),r=n.landmark?.name??o,i=l=>l.startsWith("Успенский")?l:l.replace(/^./u,f=>f.toLocaleLowerCase("ru")),s=n.belfry?` Рядом стоит ${i(n.belfry.name)}.`:"",a=n.landmark?`В центре участка — ${i(r)}.${s}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!n.landmark){let l=e.years.find(c=>c>t&&e.calendar[c].landmark);n.chambers&&(a="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let f=l&&e.calendar[l].landmark;f&&(a+=` В ${l} году в реконструкции появится ${i(f.name)}.`)}let u=n.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:r,landmark:o,story:a,route:u}}function xa(e,t){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:o,z:r,yaw:i}=t.pose,s=t.ground.safe(o,r,t.onBridge?"deck":"ground");if(!s)return n;let a=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[u,l]of a){let f=i+u*Math.PI/2,c=Math.sin(f)*1.6,d=-Math.cos(f)*1.6,m=t.ground.move(s,c,d);if(Math.hypot(m.x-o-c,m.z-r-d)<1e-6)return`${n} Можно пройти ${l}.`}return n}function ya(e,t){let n=T=>{let z=e.querySelector(`#${T}`);if(!z)throw new Error(`Нет элемента календаря ${T}`);return z},o=n("calendar"),r=n("highlights"),i=n("chronology"),s=n("dateGrid"),a=n("century"),u=n("older"),l=n("newer"),f=n("backToEras"),c=new Map,d=new Map,m=[],b=0,h,x=T=>Math.ceil(T/100),g=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function p(T){s.replaceChildren(),a.replaceChildren(),c.clear(),d.clear(),m=T.years,n("calendarLabel").textContent=`Все ${m.length} дат`,n("dateRange").textContent=`${m[0]}–${m.at(-1)}`;for(let[z,I]of m.entries()){let V=x(I),q=d.get(V);if(!q){let W=`${g[V-11]} век`,re=m.filter(B=>x(B)===V),ae=`${W} · ${re[0]}–${re.at(-1)}`;a.add(new Option(ae,String(V))),q=document.createElement("div"),q.className="date-group",q.setAttribute("role","group"),q.setAttribute("aria-label",W),s.append(q),d.set(V,q)}let F=document.createElement("button"),H=vn(T,I).title;F.type="button",F.className="calendar-year",F.dataset.date=String(I),F.tabIndex=-1,F.textContent=String(I),F.setAttribute("aria-label",`${I} год. ${H}`),F.title=H,F.addEventListener("click",()=>t(I)),F.addEventListener("keydown",W=>k(W,z)),F.addEventListener("focus",()=>w(F)),q.append(F),c.set(I,F)}}let y;function w(T){y&&(y.tabIndex=-1),y=T,y.tabIndex=0}function E(T,z,I=!1){let V=d.get(T);if(!V)return;for(let[H,W]of d)W.hidden=H!==T;a.value=String(T),u.disabled=a.selectedIndex<=0,l.disabled=a.selectedIndex>=a.length-1,s.scrollTop=0;let q=z??(x(b)===T?b:void 0),F=q!==void 0?c.get(q):V.querySelector("button");F&&(w(F),I&&F.focus({preventScroll:!0}),F.scrollIntoView({block:"nearest"}))}function A(T,z=!1){let I=a.options[a.selectedIndex+T];I&&E(Number(I.value),void 0,z)}function k(T,z){let I=d.get(x(m[z]));if(!I||T.ctrlKey||T.metaKey||T.altKey)return;let V=getComputedStyle(I).gridTemplateColumns.split(" ").length,q={ArrowDown:V,ArrowUp:-V,ArrowRight:1,ArrowLeft:-1,Home:-z,End:m.length-1-z};if(T.key==="PageUp"||T.key==="PageDown")T.preventDefault(),A(T.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(q,T.key)){T.preventDefault();let F=m[Math.min(m.length-1,Math.max(0,z+q[T.key]))];x(F)!==Number(a.value)?E(x(F),F,!0):c.get(F)?.focus()}}function M(T){i.hidden=!T,r.hidden=T,o.setAttribute("aria-expanded",String(T)),n("eraTitle").textContent=T?"Календарь":"Год прогулки",e.scrollTop=0,T&&E(x(b),b,!0)}function _(T){c.get(b)?.removeAttribute("aria-current"),b=T,c.get(T)?.setAttribute("aria-current","date")}function R(T){h!==T&&(h&&c.get(h)?.removeAttribute("data-pending"),h=T,T&&c.get(T)?.toggleAttribute("data-pending",!0))}return u.addEventListener("click",()=>A(-1)),l.addEventListener("click",()=>A(1)),a.addEventListener("change",()=>E(Number(a.value))),o.addEventListener("click",()=>M(!0)),f.addEventListener("click",()=>{M(!1),o.focus({preventScroll:!0})}),{configure:p,show:M,update:_,progress:R}}function N(e){let t=document.querySelector(e);if(!t)throw new Error(`Отсутствует элемент интерфейса ${e}`);return t}function wo(e,t){e.addEventListener("click",n=>{if(n.target!==e)return;let o=e.getBoundingClientRect();(n.clientX<o.left||n.clientX>o.right||n.clientY<o.top||n.clientY>o.bottom)&&t()})}function va(e){let t=N("#eras"),n=N("#stop"),o=N("#awaiting"),r=N("#yearMenu"),i=N("#badge"),s=Fe.map(g=>N(`.era[data-year="${g}"]`)),a=Fe[0],u=ya(t,x),l;function f(g){l=g,u.configure(g)}function c(g){a=g,u.update(g);let p=vn(l,g);N(".date span").textContent=`${g} год`,N(".year").textContent=String(g),i.setAttribute("aria-label",`Стрелка, ${g} год. Сменить год`),N("#landmark").textContent=p.landmark,N("#chapter").textContent=p.story,N("#directions").textContent=p.route,N("#now").textContent=`Сейчас · ${g} год`,N("#detailsYear").textContent=`Ярославль · ${g} год`;for(let[y,w]of s.entries())w.setAttribute("aria-pressed",String(Fe[y]===g))}function d(g,p=0){u.progress(g),n.hidden=g===void 0;for(let[y,w]of s.entries())w.toggleAttribute("data-pending",Fe[y]===g);o.textContent=g?`Загружается ${g} год${p?` · ${p}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function m(){t.open||!e.available()||(e.freeze(),d(),t.showModal(),u.show(!De(a)),De(a)&&s[Fe.indexOf(a)].focus({preventScroll:!0}))}function b(){t.open&&(t.close(),d(),e.resume())}function h(){t.open&&(e.cancel(),b())}function x(g){t.open||m(),t.open&&(g===a?h():e.select(g))}for(let[g,p]of s.entries())p.addEventListener("click",()=>x(Fe[g])),p.addEventListener("keydown",y=>{let w=["ArrowLeft","ArrowUp"].includes(y.code)?-1:["ArrowRight","ArrowDown"].includes(y.code)?1:0;w&&(y.preventDefault(),s[(g+w+s.length)%s.length].focus())});return r.addEventListener("click",m),i.addEventListener("click",m),n.addEventListener("click",h),N("#eraClose").addEventListener("click",h),t.addEventListener("cancel",g=>{g.preventDefault(),h()}),wo(t,h),document.addEventListener("keydown",g=>{g.ctrlKey||g.metaKey||g.altKey||g.repeat||!e.available()||(g.code==="KeyT"?(g.preventDefault(),t.open?h():m()):/^Digit[123]$/.test(g.code)&&(g.preventDefault(),x(Fe[Number(g.code.slice(-1))-1])))}),{dialog:t,menu:r,configure:f,update:c,progress:d,select:x,close:b,cancel:h}}function To(e,t){let n=[];for(let o of e.calendar[t].strelka??[]){let r=e.sites?.[o];if(!r)continue;let i=o.startsWith("demidov-")?[775,371,-32,7]:o.startsWith("tikhon-")?[730,117,-67,8]:o==="volga-rail"?[809,309,14,0]:o==="firewood-1910"?[880,477,45,0]:null;if(!i)continue;let[s,a,u,l]=i;n.push({key:o,name:r.name,view:{x:s,z:a,yaw:u*we,pitch:l*we}})}for(let[o,r]of Object.entries(e.gardens??{})){if(t<r.start||t>=r.end)continue;let[i,s,a,u]=r.view;n.push({key:o,name:r.name,view:{x:i,z:s,yaw:a*we,pitch:u*we}})}return n}function wa(e,t){let n=new URLSearchParams(t.replace(/^#/,"")),o=n.get("garden"),r=n.get("year");if(!o||!r||!/^\d{4}$/.test(r)||!o.startsWith("green-")||n.getAll("garden").length!==1||n.getAll("year").length!==1)return;let i=Number(r);if(!Tt(i,e))return;let s=To(e,i).find(a=>a.key===o);if(s)return{year:i,...s}}function Ta(e,t,n,o){if(e.replaceChildren(),e.hidden=!t.length,!t.length)return;let r=document.createElement("h3");r.textContent="Перейти к объекту",e.append(r);for(let[i,{key:s,name:a,view:u}]of t.entries()){let l=document.createElement("div"),f=document.createElement("button");f.type="button",f.dataset.place=s;let c=document.createElement("b");c.textContent=String(i+1),c.setAttribute("aria-hidden","true"),f.append(c,a),f.addEventListener("click",()=>o(u));let d=document.createElement("a");d.textContent="Источники",d.setAttribute("aria-label",`Источники · ${a}, ${n} год`);let m=s.startsWith("green-")?"garden":"object";d.href=`/yaroslavl#${m}=${s}&year=${n}`,d.target="_blank",d.rel="noopener noreferrer",l.append(f,d),e.append(l)}}function Ea(e,t,n,o,r){let i=e.getContext("2d");if(!i)throw new Error("Браузер не поддерживает карту.");let[s,a,u,l]=t.bounds,[f,c,d]=t.cover,m=e.width,b=e.height,h=Math.min((m-46)/(u-s),(b-46)/(l-a)),x=(m-h*(u-s))/2,g=(b-h*(l-a))/2,p=M=>(M-s)*h+x,y=M=>(M-a)*h+g;i.drawImage(n,(s-f)/d+.5,(a-c)/d+.5,(u-s)/d,(l-a)/d,x,g,p(u)-x,y(l)-g);let w=i.getImageData(0,0,m,b),E=w.data;for(let M=0;M<b;M++)for(let _=0;_<m;_++){let R=(M*m+_)*4,T=_<x||m-_<x||M<g||b-M<g,z=pe(t.heights,s+(_-x)/h,a+(M-g)/h),I=Math.max(0,Math.min(1,(E[R+1]-E[R]+5)/33)),q=z!==null&&z>3.1&&z<19.7&&z%3<.135?21:0,F=z!==null&&z<=Pt;E[R]=T?239:F?143:241-44*I-q,E[R+1]=T?231:F?182:221-17*I-q,E[R+2]=T?208:F?192:179-25*I-q,E[R+3]=255}i.putImageData(w,0,0),i.save(),i.beginPath(),i.rect(x,g,m-2*x,b-2*g),i.clip();for(let M of t.barriers){if(i.beginPath(),"circle"in M){let[_,R,T]=M.circle;i.arc(p(_),y(R),7+9*T,0,2*Math.PI),i.fillStyle="#74895c87"}else{for(let[_,R]of M.points)i.lineTo(p(_),y(R));i.closePath(),i.fillStyle="#775034"}i.fill()}i.restore(),i.save(),i.setLineDash([14,9]),i.lineWidth=3,i.strokeStyle="#846537",i.strokeRect(x,g,m-2*x,b-2*g),i.restore();let A=(M,_,R,T="left")=>{i.font="520 26px Golos, sans-serif",i.textAlign=T,i.lineWidth=8,i.strokeStyle="#eee6ce",i.lineJoin="round",i.strokeText(M,p(_),y(R)),i.fillStyle="#2a362c",i.fillText(M,p(_),y(R))},k=t.place;if(k){let M=k.landmark;M?A(yn(k),M.x+30,M.z-13):k.chambers&&A(De(t.year)?vo[t.year].landmark:yn(k),719,282,"center"),k.belfry&&A("Колокольня",k.belfry.x-9,k.belfry.z+16,"right"),k.chambers&&A("Палаты",740,220,"center")}A("Волга",940,219,"right"),i.fillStyle="#453d2f",i.beginPath(),i.moveTo(65,49),i.lineTo(52,97),i.lineTo(65,88),i.lineTo(78,97),i.closePath(),i.fill(),A("С",s+(65-x)/h,a+(128-g)/h,"center"),i.fillRect(p(s+12),y(l-12),h*50,4),A("50 м",s+37,l-16,"center");for(let[M,{view:_}]of r.entries()){let R=p(_.x),T=y(_.z);if(Math.hypot(R-p(o.x),T-y(o.z))<60){let z=R>p(o.x)?63:-63;i.beginPath(),i.moveTo(R,T),R+=z,i.lineTo(R,T),i.strokeStyle="#215650",i.lineWidth=5,i.stroke()}i.beginPath(),i.arc(R,T,23,0,Math.PI*2),i.lineWidth=5,i.strokeStyle="#fff6e2",i.fillStyle="#215650",i.fill(),i.stroke(),i.fillStyle="#fff6e2",i.font="650 29px Golos, sans-serif",i.textAlign="center",i.fillText(String(M+1),R,T+10)}i.save(),i.translate(p(o.x),y(o.z)),i.rotate(o.yaw),i.beginPath(),i.moveTo(0,-29),i.lineTo(19,18),i.lineTo(0,11),i.lineTo(-19,18),i.closePath(),i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#fff6e2",i.stroke(),i.fillStyle="#a03e2a",i.fill(),i.restore()}function Eo(e,t,n,o){function r(i,s){let a=e.createShader(i);if(!a)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(a,`#version 300 es
${s}`),e.compileShader(a),e.attachShader(t,a)}finally{e.deleteShader(a)}}return r(e.VERTEX_SHADER,o.vertex),r(e.FRAGMENT_SHADER,o.fragment),e.linkProgram(t),()=>{if(!e.getProgramParameter(t,e.LINK_STATUS)){let i=e.getAttachedShaders(t)?.map(a=>e.getShaderInfoLog(a)).join(`
`),s=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${n}). ${i||s}`)}return t}}function ct(e,t,n){let o=e.createProgram();if(!o)throw new Error("Не удалось создать графическую программу.");try{return Eo(e,o,t,n)()}catch(r){throw e.deleteProgram(o),r}}var Cc=`
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,Nc=`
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
}`;function Ma(e,t,n){let o=t(ct(e,"finish",{vertex:Cc,fragment:"#define AO_TAPS "+(n?6:14)+`
`+Nc}),h=>e.deleteProgram(h)),r=t(e.createFramebuffer(),h=>e.deleteFramebuffer(h)),i=t(e.createVertexArray(),h=>e.deleteVertexArray(h)),s=h=>{let x=t(e.createTexture(),g=>e.deleteTexture(g));return e.bindTexture(e.TEXTURE_2D,x),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),x},a=s(e.LINEAR),u=s(e.NEAREST),l=h=>e.getUniformLocation(o,h);e.useProgram(o),e.uniform1i(l("source"),0),e.uniform1i(l("depth"),1),e.uniform2f(l("planes"),Yt,$t);let f=l("sunlight"),c=l("pixel"),d=l("halfView"),m=0,b=0;return{prepare(){let h=e.drawingBufferWidth,x=e.drawingBufferHeight;if(h===m&&x===b)return r;let g=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,r),e.bindTexture(g,a),e.texImage2D(g,0,e.RGBA8,h,x,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,g,a,0),e.bindTexture(g,u),e.texImage2D(g,0,e.DEPTH_COMPONENT24,h,x,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,g,u,0);let p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!p)throw new Error("Видеопамяти для режима «Ультра» недостаточно.");let y=Math.tan(60*Math.PI/360);return e.useProgram(o),e.uniform2f(d,y*h/x,y),e.uniform2f(c,1/h,1/x),m=h,b=x,r},draw(h,x){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(o);let g=h.clip,p=w=>g[w]*x[0]+g[w+4]*x[1]+g[w+8]*x[2],y=p(3);if(y>.27){let w=.5+.5*p(0)/y,E=.5+.5*p(1)/y,A=Math.max(0,Math.min(1,(.665-Math.max(Math.abs(w-.5),Math.abs(E-.5)))*5.5));e.uniform3f(f,w,E,A)}else e.uniform3f(f,0,0,0);e.bindVertexArray(i),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,u),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}}}var wn=4;function Aa(e,t,n,o){let r=Math.PI*n,i=2*(t+r),s=(e%i+i)%i,a=n+o;if(s<t)return{u:t-s,v:-a,angle:Math.PI};if(s<t+r){let l=(s-t)/n;return{u:-a*Math.sin(l),v:-a*Math.cos(l),angle:Math.PI-l}}if(s<2*t+r)return{u:s-t-r,v:a,angle:0};let u=(s-2*t-r)/n;return{u:t+a*Math.sin(u),v:a*Math.cos(u),angle:-u}}function Oc(e,t){if(e===3){let s=Aa(t*1.22+27,43,1.35,0);return{x:747+s.u,z:385.4+s.v,heading:Math.PI/2-s.angle}}let n=e===2,o=Aa(t*1.115+26.65,43,1.62,e===0?.493:-.493),r=n?7.46:o.u-5,i=n?1.64:5.03+o.v;return{x:746.37275+.53427*r+.845313*i,z:353.97836-.845313*r+.53427*i,heading:n?-.264:Math.atan2(.53427,-.845313)-o.angle}}function ka(e,t,n){let o=e%1,r=.53,i=Math.max(0,(o-r)/(1-r)),s=Math.sin(i*Math.PI),a=n*(r*.5-o+i-Math.sin(i*2*Math.PI)/(2*Math.PI)),u=t-.087-.122*s*s,l=Math.min(.83,Math.hypot(a,u)),f=Math.atan2(a,u),c=Math.acos(Math.min(1,l/.833));return[f+c,f-c,.39*s*Math.cos(i*Math.PI),-.28*Math.cos(o*2*Math.PI)]}function Ra(e,t,n){let{x:o,z:r,heading:i}=Oc(e,t),s=pe(n,o,r);if(s===null)throw new Error("Вне рельефа сада.");let a=[o,s,r,i],u=[.935,1.008,.985,1.038][e];if(e===2){let h=[-.006+.003*Math.sin(1.63*t),.006*Math.cos(t*.73),.061*Math.sin(t*.712),u];return{origin:a,motion:h,left:[.022,-.032,0,0],right:[-.042,-.067,0,0]}}let l=e===3?1.22:1.115,f=e===0?1.134:e===1?1.279:1.341,c=(t*l/f+e*.287)%1,d=-.048-.022*Math.cos(4*Math.PI*c),m=.023*Math.sin(c*2*Math.PI),b=(e===0?.21:e===1?-.22:0)+.129*Math.sin(.94*t+e*.33);return{origin:a,motion:[d,m,b,u],left:ka(c,.92+d,f/u),right:ka(c+.5,.92+d,f/u)}}var Sa=`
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
`;var Pa=`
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
`,La=Sa+`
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
}`,Fa=`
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
}`;function za(e,t,n){let o=e.createTexture();if(!o)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,Lr,Fr),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Re,ze,e.RGBA,e.UNSIGNED_BYTE,t.data),n&&e.texSubImage2D(e.TEXTURE_2D,0,0,ze,Lr,Fr-ze,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o}var Mo=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${br.join(",")});
const vec4 districtBounds=vec4(${fo.join(",")});
const vec2 sheets=vec2(${Lr}.,${Fr}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${Re}.,${ze}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${ze}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,Da=Mo+`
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
`;var rr=[.157,.19,.075],Ao=[.343,.415,.176],Tn=[.644,.561,.307],Br=[.245,.175,.113];function En(e,t=!1){let n=new ue;for(let o=0;o<(e?11:5);o++){let r=o*2.39996,i=Math.cos(r),s=Math.sin(r),a=.17+.072*(o%6),u=1.04-.105*(o%5),l=(o%3===0?.034:.02)*(e?1:1.66),f=(w,E,A)=>[i*w-s*A,s*w+i*A,E],c=f(.025,-.056,-l),d=f(.025,-.056,l),m=f(a,u,0),b=G(o%7===5?Tn:Ao,1+o%4*.105);if(!e){n.triangle(c,d,m,rr,L.blade,b);continue}let h=u*(o%3===0?.74:.55),x=.77*l,g=f(a*.35,h,x),p=f(a*.35,h,-x),y=G(b,.8);n.triangle(c,d,g,rr,L.blade,y),n.triangle(g,p,c,y,L.blade,rr),n.triangle(p,g,m,y,L.blade,b);for(let w of[-1,1]){let E=w*.238+.056*Math.sin(o*12),A=[E,-.26,0],k=[E,.27,0],M=w<0?A:k;n.triangle([M[0]+i*l,M[1]+s*l,-.04],[M[0]-i*l,M[1]-s*l,-.04],[M[0]-s*.31,M[1]+i*.24,u*(.39+.22*(o%3))],rr,L.blade,G(b,.93))}}if(t)for(let o of[-1,1]){let r=[o*.17,.07,1.12],i=[o*.22,.086,1.34];n.triangle([-.014,0,0],[.014,0,0],r,rr,L.blade,Tn),n.triangle([r[0]-.025,.07,1.07],[r[0]+.025,.07,1.07],i,Tn,L.blade),n.triangle([r[0],.05,1.08],[r[0],.1,1.08],i,Tn,L.blade)}return n}function _a(){let e=new ue;for(let t=0;t<6;t++){let n=Math.sin(2.4*t),o=Math.cos(2.4*t),r=.56+.12*(t%4),i=[0,0,-.08],s=[.6*r*o,.6*r*n,.49],a=[r*o,r*n,.38+t*.095];for(let u of[-1,1]){let l=[s[0]+.138*n*u,s[1]-.138*o*u,.56];e.triangle(i,l,s,rr,L.blade,Ao),e.triangle(l,a,s,[.323,.43,.183],L.blade,Ao)}}return e}function Ia(){let e=new ue,t=[.53,.357,.159],n=[-.55,0,.085],o=[-.14,0,.056],r=[.47,.05,.164];for(let i of[-1,1]){let s=[-.093,i*.236,.118+i*.044];e.triangle(n,o,s,Br,L.matte,t),e.triangle(o,s,r,t,L.matte,G(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],Br),e}function Ba(){let e=new ue;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,Br,L.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,Br,L.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,Br,L.wood,4),e}function Ua(){let e=new ue,t=[.354,.274,.197],n=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,r,i,s,a])=>Array.from({length:7},(u,l)=>{let f=Math.PI*l/6;return[o,r-s*Math.cos(f),i+a*Math.sin(f)]}));for(let o=1;o<n.length;o++)for(let r=1;r<n[o].length;r++){let i=n[o-1],s=n[o];e.quad(i[r-1],s[r-1],s[r],i[r],G(t,.83+.17*Math.sin(r*1.95+o*.48)),L.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,L.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,L.wood,6),e}function Va(){let e=new ue,t=[.487,.436,.371],n=(o,r)=>{let i=o%6,s=Math.PI*i/3,a=r?.331:.524;return[Math.cos(s)*a+(r?.06:0),Math.sin(s)*a,r?.159+.063*(i%3):-.16]};for(let o=0;o<6;o++){let r=n(o,!1),i=n(o+1,!1),s=n(o+1,!0),a=n(o,!0),u=G(t,.92+.09*(o%3));e.triangle(r,i,s,G(t,.48),L.matte,u),e.triangle(s,a,r,u,L.matte,G(t,.48)),e.triangle(a,s,[.06,0,.294],u)}return e}var Le=8,Ur={desktop:43,compact:29};function Mn(e,t,n){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n+Oe.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function Ca(e,t,n,o,r,i=0){let s=[],a=n*Le,u=o*Le,l=r?Ur.compact:Ur.desktop,{data:f,shelter:c,blocked:d}=t,m=i===21?3:i===14||r?10:21;for(let b=a;b<a+Le;b++)for(let h=u;h<u+Le;h++)for(let x=0;x<m;x++){let g=H=>Mn(b,h,x*16+H),p=b+g(1),y=h+g(2),w=gr(p,y);if(w<0||d[w]||f[4*w+3]<65)continue;let E=f[w*4]/255,A=c[w]/255,k=f[4*w+1]/255,M=.51+.24*Math.sin(1.74*p-.58*y+Math.cos(y))+.15*Math.sin(3.13*y+p)+.1*Math.cos(4.7*p-2.6*y),_=g(3),R,T,z,I,V;if(_<E*(.08+1.54*M)*(1-.28*A)){let H=g(4)<.112+.44*A,W=g(5)<.084&&E>.47;R=H?"herb":W?"head":"grass",I=(.022+.267*E*(.28+.72*M)*(.27+1.08*g(6)))*(H?.45:W?1.23:1),T=H?.064+.114*g(7):.124+I*.78+g(7)*.144,z=T*(.6+.58*g(12)),V=H?12:x<3?l*(.75+.25*g(8)):x<10?13.5+7*g(8):8+6*g(8)}else if(x<7&&g(9)<A*(.64+.65*M))R=g(4)<.143?"twig":"leaf",T=R==="twig"?.12+.216*g(5):.055+.079*g(5),z=T*(.78+.21*g(6)),I=T,V=8+6*g(7);else if(x<6&&g(10)<(.104+k*.468)*(1-E*.85)*(.09+1.3*M))R="gravel",T=.023+.106*g(4)**2,z=T*(.48+.38*g(5)),I=T*(.49+.53*g(6)),V=8+5*g(7);else continue;if(V<=i)continue;let q=e.level(p,y);if(q===null||!(q>.35))continue;let F=(.76+g(0)*.435+.081*M)*(1-.21*A);s.push({kind:R,...at([p,y,q],g(11)*Math.PI*2,[T,z,I],F),range:V})}if(i)return s;for(let[b,h,x]of e.stems){if(b<a||b>=a+Le||h<u||h>=u+Le)continue;let g=gr(b,h),p=e.level(b,h);if(g<0||f[g*4+3]<65||d[g]&ht||p===null||!(p>.35))continue;let y=Math.round(b*10),w=Math.round(h*10),E=Mn(y,w,0)*Math.PI*2,A=3+Math.floor(Mn(y,w,33)*3);for(let k=0;k<A;k++){let M=H=>Mn(y,w,k*8+H),_=E+k*2.39996+M(1)*.72,R=x+.24+M(2)*.78,T=b+R*Math.cos(_),z=h+R*Math.sin(_),I=gr(T,z),V=e.level(T,z);if(I<0||d[I]&ht||V===null||Math.abs(V-p)>.16)continue;let q=!0;for(let H=1;H<6;H++){let W=H/6,re=b+(T-b)*W,ae=h+(z-h)*W,B=e.level(re,ae);if(B===null||Math.abs(B-p-(V-p)*W)>.025||d[gr(re,ae)]&ht){q=!1;break}}if(!q)continue;let F=Math.atan2(V-p,R);s.push({kind:"root",...at([b,h,p],_,[R,.57+M(3)*.62,.65+M(4)*.39],.91+.28*M(5),F),range:14})}}return s}var qc={post:()=>so(!0),postFar:()=>so(!1),pole:()=>co(!0),poleFar:()=>co(!1),portal:()=>lo(!0),portalFar:()=>lo(!1),link:qi,cable:Gi,grass:()=>En(!0),head:()=>En(!0,!0),meadow:()=>En(!1),herb:_a,gravel:Va,leaf:Ia,twig:Ba,root:Ua,lamp:Wi,lyceum:()=>ao(!0),lyceumFar:()=>ao(!1)},Rn=`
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
`,Na=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${L.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${L.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,Oa=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${L.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${L.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,An=11,ko=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(An*16);allocated=0;cursor=0;constructor(t,n){this.gl=t;let o=t.createBuffer(),r=t.createBuffer(),i=t.createVertexArray();if(!o||!r||!i)throw t.deleteBuffer(o),t.deleteBuffer(r),t.deleteVertexArray(i),new Error("Unable to allocate square meshes");this.shape=o,this.copies=r,this.vao=i;let s=n.data;this.vertices=s.length/Gt,t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW);function a(u,l,f,c=!1){t.enableVertexAttribArray(u),t.vertexAttribPointer(u,l,t.FLOAT,!1,(c?An:Gt)*4,f*4),c&&t.vertexAttribDivisor(u,1)}a(0,3,0),a(1,3,3),a(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,r),a(3,4,0,!0),a(4,4,4,!0),a(5,3,8,!0),t.bindVertexArray(null)}emit(t,n){if(this.cursor===this.buffer.length){let i=new Float32Array(this.cursor*2);i.set(this.buffer),this.buffer=i}let o=this.buffer,r=this.cursor;o[r]=t.point[0],o[r+1]=t.point[1],o[r+2]=t.point[2],o[r+3]=t.tint,o[r+4]=Math.cos(t.yaw),o[r+5]=Math.sin(t.yaw),o[r+6]=Math.cos(t.pitch),o[r+7]=Math.sin(t.pitch),o[r+8]=t.size[0]*n,o[r+9]=t.size[1]*n,o[r+10]=t.size[2]*n,this.cursor+=An}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/An),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},kn=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,n,o,r,i){this.gl=t,this.site={level:n.level,stems:n.stems},this.field=o,this.fixtures=r,this.compact=i}push(t,n,o=1){let r=this.streams.get(t);r||(r=new ko(this.gl,qc[t]()),this.streams.set(t,r)),r.emit(n,o)}detailed(t,n,o){let r=n<o*(this.near.has(t)?1.09:.93);return r?this.near.add(t):this.near.delete(t),r}ground(t){let[n,o,r]=t.eye,i=this.compact?Ur.compact:Ur.desktop,[s,a,u,l]=br;for(let[c,d]of this.tiles)((d.u-n)**2+(d.v-o)**2>(i+16)**2||r>i+30)&&this.tiles.delete(c);if(n<s-i||o<a-i||n>s+u+i||o>a+l+i||r>i+24)return;let f=Le*.71;for(let c=Math.floor((n-i)/Le);c<=Math.floor((n+i)/Le);c++)for(let d=Math.floor((o-i)/Le);d<=Math.floor((o+i)/Le);d++){let m=(c+.5)*Le,b=(d+.5)*Le;if(m<s-f||b<a-f||m>s+u+f||b>a+l+f||(m-n)**2+(b-o)**2>(i+f)**2)continue;let h=this.site.level(m,b);if(h===null||!t.visible(m,b,h,f+2))continue;let x=c+d*1024,g=Math.hypot(m-n,b-o)-f,p=g>=21?21:g>=14?14:0,y=this.tiles.get(x);(!y||y.floor>p||y.floor<p&&g>p+Le)&&(y={u:m,v:b,floor:p,items:Ca(this.site,this.field,c,d,this.compact,p)},this.tiles.set(x,y));for(let w=0;w<y.items.length;w++){let E=y.items[w],A=E.point[0],k=E.point[1],M=E.point[2],_=(A-n)**2+(k-o)**2+(M-r)**2;if(_>=E.range*E.range)continue;let R=E.kind==="grass"||E.kind==="head",T=Math.sqrt(_),z=t.pixelsPerMetreAtOne*(R?E.size[2]:E.size[0])/T,I=Math.min(1,(1-T/E.range)*4.5,(z-2.25)*.5);if(I<.02||z*I<.66)continue;let V=E.kind==="root"?E.size[0]+.33:Math.max(E.size[0],E.size[1],1.4*E.size[2]);if(!t.visible(A,k,M,V))continue;let q=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*E.size[2]/10),F=R&&!this.detailed(E,T,q)?"meadow":E.kind;this.push(F,E,I)}}}cast(t=!0){let{posts:n,pole:o,portal:r,spans:i,lamp:s}=this.fixtures;this.push("poleFar",o),s&&this.push("lamp",s),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",r);for(let a of n)this.push("postFar",a);if(t)for(let a of i)for(let u of a.line)this.push("cable",u);return this.flush()}draw(t){let{posts:n,spans:o,pole:r,portal:i}=this.fixtures,[s,a,u]=t.eye,l=(b,h,x,g)=>{let[p,y,w]=b.point;if(!t.visible(p,y,w+g*.8,g))return;let E=Math.hypot(p-s,y-a,w-u);if(E>205)return;let A=Math.min(this.compact?31:48,g*t.pixelsPerMetreAtOne/10);this.push(this.detailed(b,E,A)?h:x,b)};l(r,"pole","poleFar",3.65),this.fixtures.lamp&&l(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&l(this.fixtures.opposite,"lamp","lamp",2.45);let f=this.fixtures.door,[c,d,m]=f.point;t.visible(c,d,m+7,19)&&Math.hypot(c-s,d-a)<148&&this.push(Math.hypot(c-s,d-a)<88?"lyceum":"lyceumFar",f),l(i,"portal","portalFar",3.2);for(let b of n)l(b,"post","postFar",.65);for(let b of o){let[h,x,g]=b.centre;if(!t.visible(h,x,g,2.4))continue;let p=Math.hypot(h-s,x-a,g-u);if(p>105)continue;let y=this.detailed(b,p,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let w of y?b.links:b.line)this.push(y?"link":"cable",w)}return this.ground(t),this.flush()}flush(){let t=0;for(let n of this.streams.values())t+=n.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};var Wa={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},rt=`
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
`,Sn=`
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
`,Pn=`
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
`,Ha=`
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
`,Ro=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,Gc=Pn+`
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
}`,Wc=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,So=`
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
${Ha}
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

${Pa}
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
`,Hc=`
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
}`,Xc=`
#ifdef BAKED
${vi}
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
}`,qa=`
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
}`,jc=`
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
}`,Ga={vertex:`${rt+Sn+Pn}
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
 }`,fragment:`${rt}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function Xa(e){let t=`#define DETAIL
#define GARDEN
`+(e?`#define COARSE
`:"");return{vertex:t+rt+Sn+Pn+Ro+La,fragment:t+rt+So+Fa}}function ja(e,t=!1){let n=(e?`#define DETAIL
`:"")+(t?`#define DATED
#define FIXTURE
#define BAKED
`:"");return{vertex:rt+Rn+Na+`
    void main(){
      prepareDetail();
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      gl_Position=clip*vec4(p-eye,1.);
    }`,fragment:n+rt+So+Oa+`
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
    }`}}function Ya(e,t,n=!1,o=!1,r=!1,i=!1,s=!1,a=!1){let u=s&&(e==="land"||e==="meadow"),l=(a?`#define BAKED
`:"")+(u?`#define SOBORNAYA
`:"")+(r?`#define DETAIL
`:"")+(i?`#define GARDEN
`:"")+(n?`#define DATED
`:"")+(o?`#define COARSE
`:"");if(e==="mirror")return{...Ga,vertex:l+Ga.vertex};let f={masonry:Hc,land:Xc,grove:qa,meadow:qa,water:jc,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:l+rt+Sn+Ro+(e==="sky"?Wc:Gc),fragment:l+rt+So+(u?e==="land"?Da:Mo:"")+(t&&e==="land"?`
#define SHARED_MIP
`:"")+f[e]}}function $a(e,t=!1){return{vertex:`#define DATED
`+(t?`#define BAKED
`:"")+rt+Sn+Pn+Ro+Ha+`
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
`,fragment:rt+`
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
`}}var Yc=["surfaceMap","reliefMap","botanyMap","gardenMap"],Po=ne.length+1;function Lo(e,t){Yc.forEach((n,o)=>e.uniform1i(e.getUniformLocation(t,n),Po+o))}function Ka(e,t,n,o,r){if(n.selection!==t.selection||t.year!==1911)throw new Error("Сад относится к другому выпуску.");let i=o(e.createVertexArray(),B=>e.deleteVertexArray(B));e.bindVertexArray(i);let s=(B,J)=>{let se=o(e.createBuffer(),fe=>e.deleteBuffer(fe));return e.bindBuffer(B,se),e.bufferData(B,J,e.STATIC_DRAW),se},{mesh:a}=n;s(e.ELEMENT_ARRAY_BUFFER,a.indices);function u(B,J,se,fe,ke){s(e.ARRAY_BUFFER,J),e.enableVertexAttribArray(B),e.vertexAttribPointer(B,se,fe,ke,0,0)}u(0,a.xyz,3,e.FLOAT,!1),u(1,a.normals,4,e.BYTE,!1),u(2,a.paint,4,e.UNSIGNED_BYTE,!0),u(3,a.uv,2,e.UNSIGNED_SHORT,!0);let l=t.heights.district?a.instances.slice():a.instances,f=t.heights.district?to(structuredClone(n.draws),l,t.heights):n.draws,c=s(e.ARRAY_BUFFER,l);for(let B of[4,5])e.enableVertexAttribArray(B),e.vertexAttribDivisor(B,1);let d=o(ct(e,"garden",Xa(r)),B=>e.deleteProgram(B));e.useProgram(d);let m=B=>e.getUniformLocation(d,B);Lo(e,d),e.uniform1i(m("mineralTex"),ne.indexOf("mineral")),e.uniform3fv(m("sun"),t.sun);let b=m("clip"),h=m("eye"),x=m("time"),g=B=>f.filter(J=>J.pass===B&&J.actor===void 0),p=f.filter(B=>B.actor!==void 0),y=[...g("masonry"),...g("grove"),...g("meadow")],w=m("actor"),E=m("visitorOrigin"),A=m("motion"),k=m("casting"),M=m("leftLeg"),_=m("rightLeg"),R=o(e.createFramebuffer(),B=>e.deleteFramebuffer(B)),T=o(e.createTexture(),B=>e.deleteTexture(B)),z=ne.indexOf("reflection"),I=r?256:512,V=I/2;e.activeTexture(e.TEXTURE0+z),e.bindTexture(e.TEXTURE_2D,T),e.texStorage2D(e.TEXTURE_2D,1,e.R8,I,I);for(let B of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,B,e.LINEAR);for(let B of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,B,e.CLAMP_TO_EDGE);e.bindFramebuffer(e.FRAMEBUFFER,R),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,T,0);let q=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!q)throw new Error("Не удалось подготовить тени прохожих.");let F=[],H=new Float32Array(wn*4);function W(B,J){e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,c),e.disable(e.CULL_FACE),e.useProgram(d),e.uniformMatrix4fv(b,!1,B.clip),e.uniform3fv(h,B.eye),e.uniform1f(x,J)}function re(B){e.vertexAttribPointer(4,4,e.FLOAT,!1,32,B.offset*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,B.offset*32+16),e.drawElementsInstanced(e.TRIANGLES,B.length,e.UNSIGNED_INT,B.start*4,B.count)}function ae(B,J){e.uniform1i(w,B.actor),e.uniform4fv(E,J.origin),e.uniform4fv(A,J.motion),e.uniform4fv(M,J.left),e.uniform4fv(_,J.right),re(B)}return{shadows(B,J){F.length=0,H.fill(-1e4);for(let se of p){let fe=se.actor,ke=Ra(fe,J,t.heights),[Ye,lt,Te]=ke.origin,He=Math.hypot(B.eye[0]-Ye,B.eye[2]-Te);He>92||He<.38||!zt([Ye-1,lt-.2,Te-4.1,Ye+1,lt+2,Te+.8],B)||(H.set([Ye,Te,.5*(fe%2),.5*(fe>>1)],fe*4),F.push({draw:se,pose:ke}))}if(!F.length)return 0;W(B,J),e.uniform1i(k,1),e.bindFramebuffer(e.FRAMEBUFFER,R),e.disable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.clearColor(0,0,0,0);for(let{draw:se,pose:fe}of F){let ke=se.actor;e.viewport(V*(ke%2),V*(ke>>1),V,V),ae(se,fe)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),F.length},land(B,J){e.uniform4fv(B,H),e.uniform1i(J,z),e.activeTexture(e.TEXTURE0+z),e.bindTexture(e.TEXTURE_2D,T)},render(B,J){W(B,J),e.uniform1i(k,0);for(let{draw:fe,pose:ke}of F)ae(fe,ke);let se=F.length;for(let fe of y)zt(fe.box,B)&&(fe.fade&&Ft(fe.box,B.eye)>fe.fade*fe.fade||(re(fe),se++));return se}}}function Za(e,t,n,o,r){let i=ct(e,"тени на площади",{vertex:`precision highp float;
`+Rn+`
    uniform vec3 sun;
    uniform vec4 lightRect;
    void main(){
      vec3 p=mounted();
      float rise=max(0.,p.z-anchor.z);
      vec2 at=vec2(p.x,-p.y)-sun.xz*rise/max(.1,sun.y);
      gl_Position=vec4((at-lightRect.xy)*2./lightRect.zw-1.,0.,1.);
    }`,fragment:`precision highp float;
     out vec4 colour;
     void main(){colour=vec4(0.,0.,0.,.16);}`}),s=e.createFramebuffer();try{if(!s)throw new Error("Не хватило памяти для освещения.");if(e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить тени на площади.");e.viewport(0,0,o.width,o.height),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.colorMask(!1,!1,!1,!0),e.useProgram(i),e.uniform3fv(e.getUniformLocation(i,"sun"),t.sun),e.uniform4fv(e.getUniformLocation(i,"lightRect"),t.lightRect),r.cast(!1)}finally{e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(s),e.useProgram(null),e.deleteProgram(i)}e.activeTexture(e.TEXTURE0+ne.indexOf("landlight")),e.bindTexture(e.TEXTURE_2D,n),e.generateMipmap(e.TEXTURE_2D)}function $c(e,t,n){let o=n>>1,r=(o+1)%3,i=(o+2)%3,s=e.box;return(n%2?t[o]-s[o]:s[o+3]-t[o])>=Math.max(.09,s[r]-t[r],t[r]-s[r+3],s[i]-t[i],t[i]-s[i+3])}function Ja(e,t,n,o,r,i){let s=t.probe;if(!s)return;let a=r?128:192,u=r?1536:2048,l=e.createFramebuffer(),f=e.createRenderbuffer(),c=[];function d(h){let x=ct(e,h?"солнечный свет":"отражения",$a(h,De(t.year)));c.push(x),e.useProgram(x);let g=p=>e.getUniformLocation(x,p);for(let p of["herbs","grove","cover"]){let y=ne.indexOf(p);e.activeTexture(e.TEXTURE0+y),e.bindTexture(e.TEXTURE_2D,n[y]),e.uniform1i(g(`${p}Tex`),y)}return e.uniform3fv(g("sun"),t.sun),e.uniform4fv(g("covering"),o),g}function m(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let b=t.draws.filter(h=>h.pass==="masonry"||h.pass==="land"||h.pass==="grove");try{if(!l||!f)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,l),d(!0);let h=e.TEXTURE_2D,x=n[ne.indexOf("walls")];e.activeTexture(e.TEXTURE0+ne.indexOf("walls")),e.bindTexture(h,x),e.texStorage2D(h,1,e.DEPTH_COMPONENT24,u,u),e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let k of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(h,k,e.CLAMP_TO_EDGE);for(let k of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(h,k,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,h,x,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),m(),e.viewport(0,0,u,u),e.clear(e.DEPTH_BUFFER_BIT);for(let k of b){let M=k.box;if(t.heights.district){if(k.pass==="land")continue;let[_,R,T,z]=t.bounds;if(M[3]<_-86||M[0]>T+86||M[5]<R-86||M[2]>z+86)continue}else if(M[3]<557||M[0]>1016||M[5]<0||M[2]>610)continue;i(k)}let g=d(!1);e.uniform3fv(g("eye"),s);let p=g("face"),y=g("terrain"),w=e.TEXTURE_CUBE_MAP,E=n[ne.indexOf("reflection")];e.activeTexture(e.TEXTURE0+ne.indexOf("reflection")),e.bindTexture(w,E),e.texStorage2D(w,1+Math.floor(Math.log2(a)),e.RGBA8,a,a),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let k of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(w,k,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,f),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,a,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,f),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,a,a);let A=b.filter(k=>!k.omitFromProbe&&Ft(k.box,s)<240**2);for(let k=0;k<6;k++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,E,0),m(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(p,k);for(let M of A)$c(M,s,k)&&(e.uniform1i(y,+(M.pass==="land")),i(M))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(w)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(l),e.deleteRenderbuffer(f);for(let h of c)e.deleteProgram(h)}}function Fo(e){let t=null,n=0;function o(){t&&e.deleteSync(t),t=null}function r(){if(o(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!t)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function i(){if(!t)return!0;let a=e.clientWaitSync(t,0,0);if(a===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(o(),a!==e.ALREADY_SIGNALED&&a!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}async function s(a){let u=t;for(;t===u&&!i();)await Bt(a),a.throwIfAborted()}return{mark:r,clear:o,available:i,waitForFrame:s}}var Ln=class{#e=0;#t=0;#r=0;#n=0;#o=0;#i=0;get factor(){return[1,.875,.75,.65625,.5625][this.#e]}reset(){this.#n=this.#t=this.#r=this.#i=0}frame(t,n){let o=1e3/n,r=t-this.#n;if((o!==this.#o||r<=0||r>500)&&this.reset(),this.#o=o,this.#n&&(this.#r+=Math.min(r,4*o),++this.#t>=Math.ceil(n*.65))){let i=this.#r/this.#t/o;i>1.31&&(this.#e=Math.min(4,this.#e+1)),this.#i=i<1.09?this.#i+1:0,this.#i>=6&&(this.#e=Math.max(0,this.#e-1),this.#i=0),this.#t=this.#r=0}this.#n=t}};function Qa(e,{instances:t,indices:n,xyz:o,normals:r}){let i=[];if(![0,0,0,0,1,1,1].every((a,u)=>t[u]===a))return i;let s=e.barriers.flatMap(a=>"points"in a&&(a.id===e.place?.landmark?.id||a.id===e.place?.belfry?.id)?[a.points]:[]);for(let a of e.draws){if(a.cull!=="back")continue;let[u,l,f,c,d,m]=a.box;if(!(d-l<8||Math.hypot(c-u,m-f)<12||!s.some(b=>Ie(b,(u+c)/2,(f+m)/2,!0)>0)))for(let b=a.start;b+6<=a.start+a.length;b+=3){let h=3*n[b],x=3*n[b+1],g=o[h],p=o[h+2],y=o[h+1],w=o[x],E=o[x+2],A=o[x+1];if(y-A<8)continue;let k=Math.hypot(w-g,E-p);if(k<12)continue;let M=(z,I,V,q)=>{let F=n[b+z];return r[4*F+3]===1&&o[3*F]===I&&o[3*F+1]===V&&o[3*F+2]===q};if(!M(0,g,y,p)||!M(1,w,A,E)||!M(2,g,A,p)||!M(3,w,A,E)||!M(4,g,y,p)||!M(5,w,y,E))continue;let _=.1,R=(w-g)*_/k,T=(E-p)*_/k;i.push([g+R,p+T,w-R,E-T,A+_,y-_])}}return i}function es(e,t,n){return n.length?t.concat(n.filter(([o,r,i,s])=>(e[0]-o)*(s-r)>(e[2]-r)*(i-o))):t}var Kc={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function rs(e){let t={...Kc};matchMedia("(pointer:coarse)").matches&&(t.powerPreference="low-power"),navigator.vendor?.startsWith("Apple")&&(t.preserveDrawingBuffer=!0);let n=e.getContext("webgl2",t);if(!n)throw new ce("WEBGL2","capabilities");if(n.getParameter(n.MAX_TEXTURE_SIZE)<4096)throw new ce("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);let o=n.getExtension("WEBGL_debug_renderer_info"),r=!!(o&&/swiftshader|llvmpipe|software rasterizer/i.test(n.getParameter(o.UNMASKED_RENDERER_WEBGL))),i=n.getExtension("WEBGL_multi_draw"),s=r?null:n.getExtension("EXT_texture_filter_anisotropic"),a=s&&{name:s.TEXTURE_MAX_ANISOTROPY_EXT,value:Math.min(4,n.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT))};return{canvas:e,gl:n,slow:r,multi:i,aniso:a}}function ts(e){let[t,n,o,r,i]=e;return[t-o/2,n-o/2,1/(r*o),1/(i*o)]}function ns(e,t,n=new Map,o){let{gl:r,canvas:i,slow:s,multi:a,aniso:u}=e,{mesh:l,images:f,scene:c,square:d}=t,m=!!c.probe,b=m&&De(c.year),h=matchMedia("(pointer:coarse)").matches,x=[],g=Fo(r);x.push(g.clear);function p(){for(let F of x.splice(0).reverse())F()}function y(F,H,W=x){if(!F)throw new Error("Не хватило графической памяти для квартала.");return W.push(()=>H(F)),F}function w(F,H){let W=y(r.createBuffer(),re=>r.deleteBuffer(re));return r.bindBuffer(F,W),r.bufferData(F,H,r.STATIC_DRAW),W}try{let H=function(v,S,U,O,j){w(r.ARRAY_BUFFER,S),r.enableVertexAttribArray(v),r.vertexAttribPointer(v,U,O,j,0,0)},J=function(v){if(v.offset!==B){B=v.offset;for(let S=0;S<re;S++)r.vertexAttribPointer(S+4,4,r.FLOAT,!1,ae,B*ae+S*16)}},se=function(v){J(v),r.drawElementsInstanced(r.TRIANGLES,v.length,r.UNSIGNED_INT,4*v.start,v.count)},lt=function(v,S){let U=v[S],O=S+1;if(a){for(;O<v.length&&v[O].offset===U.offset&&v[O].cull===U.cull;)O++;if(O>S+1){J(U);for(let j=S;j<O;j++){let Y=v[j];fe[j-S]=Y.length,ke[j-S]=4*Y.start,Ye[j-S]=Y.count}return a.multiDrawElementsInstancedWEBGL(r.TRIANGLES,fe,0,r.UNSIGNED_INT,ke,0,Ye,0,O-S),O}}return se(U),O},Ee=function(v){if(!Ve)return;let S=Y=>r.getUniformLocation(v,Y);r.useProgram(v),r.uniform3fv(S("sun"),c.sun),r.uniform4fv(S("lightRect"),c.lightRect),r.uniform1i(S("landlightTex"),ne.indexOf("landlight")),r.uniform1i(S("wallsTex"),ne.indexOf("walls"));let U=S("eye"),O=S("clip"),j=[0,0,0,0,0,0];return Y=>(r.useProgram(v),r.disable(r.CULL_FACE),r.uniform3fv(U,Y.eye),r.uniformMatrix4fv(O,!1,Y.clip),Ve.draw({eye:[Y.eye[0],-Y.eye[2],Y.eye[1]],pixelsPerMetreAtOne:r.drawingBufferHeight/(2*Kt),visible(le,K,Z,ee){return j[0]=le-ee,j[1]=Z-ee,j[2]=-K-ee,j[3]=le+ee,j[4]=Z+ee,j[5]=-K+ee,zt(j,Y)}}))},or=function(v,S,U){let O=K=>r.deleteProgram(K),j=(K,Z)=>{if(!U)return()=>y(ct(r,K,Z),O);let ee=y(r.createProgram(),O,U);return Eo(r,ee,K,Z)},Y=["mirror",...cr].map(K=>({pass:K,ready:j(K,Ya(K,s,m,h,v,S,!!vt,b))})),le=Ve&&j("square",ja(v,m));return()=>({steps:Y.map(({pass:Z,ready:ee})=>{let X=ee(),Q=Ze=>r.getUniformLocation(X,Ze);return r.useProgram(X),ne.forEach((Ze,me)=>{r.uniform1i(Q(`${Ze}Tex`),me)}),r.uniform1i(Q("mirrorTex"),ne.length),vt&&r.uniform1i(Q("squareMap"),ne.length),v&&Lo(r,X),r.uniform3fv(Q("sun"),c.sun),r.uniform4fv(Q("lightRect"),c.lightRect),r.uniform4fv(Q("covering"),ts(c.cover)),{pass:Z,program:X,hasMirror:Q("hasMirror"),clip:Q("clip"),eye:Q("eye"),forward:Q("forwardAxis"),up:Q("upAxis"),right:Q("rightAxis"),time:Q("time"),soot:Q("soot"),regions:Q("visitorTile[0]"),silhouettes:Q("silhouettes")}}),drawSquare:le&&Ee(le())})},Ke=function(v,S){let U=v.maps.map((Y,le)=>{let K=le===v.maps.length-1,Z=K?ne.indexOf("clouds"):Po+le,ee=y(r.createTexture(),Q=>r.deleteTexture(Q),S);r.activeTexture(r.TEXTURE0+Z);let X=r.TEXTURE_2D;return r.bindTexture(X,ee),r.texImage2D(X,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,Y),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(X,r.TEXTURE_WRAP_S,K?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(X,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.generateMipmap(X),u&&le<2&&r.texParameterf(X,u.name,u.value),{unit:Z,texture:ee}}),O=v.garden,j=or(!0,!!O,S);return()=>{let Y=O&&Ka(r,c,O,y,h),le=O?.skip,K=le?c.draws.filter(Z=>!le.has(Z.offset)||Z.pass!=="masonry"&&Z.pass!=="grove"):c.draws;return{textures:U,draws:K,drawGarden:Y,post:Ma(r,y,h),...j()}}},Ce=function(){$e=!1,Xe=void 0,r.bindFramebuffer(r.FRAMEBUFFER,null);for(let v of x.splice(Vt).reverse())v();r.getError()},Ct=function(v){let S=v();wt(),Xe=S,$e=!0},wt=function(){r.finish();let v=r.getError();if(v!==r.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${v}.`)},ar=function(v,S){let U=Si(v,i.width/i.height),O=$e?Xe:void 0,j=O?.steps??Cr,Y=O?.post.prepare()??null,le=Pi(O?.draws??c.draws,U,es(U.eye,Nt,Nr)),K=le.mirror.length>0;r.disable(r.CULL_FACE);let Z=!1;for(let[X,Q]of Te.entries())r.activeTexture(r.TEXTURE0+X),r.bindTexture(m&&ne[X]==="reflection"?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Q);r.activeTexture(r.TEXTURE0+ne.length),r.bindTexture(r.TEXTURE_2D,Se),O?.textures.forEach(({texture:X,unit:Q})=>{r.activeTexture(r.TEXTURE0+Q),r.bindTexture(r.TEXTURE_2D,X)});let ee=O?.drawGarden?.shadows(U,S)??0;r.bindVertexArray(F),r.bindBuffer(r.ARRAY_BUFFER,W),B=-1;for(let X of j){X.pass==="mirror"&&K&&(r.bindFramebuffer(r.FRAMEBUFFER,He),r.viewport(0,0,Dt.width,Dt.height),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT)),X.pass===cr[0]&&(r.bindFramebuffer(r.FRAMEBUFFER,Y),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT));let Q=le[X.pass];if(!Q.length)continue;vt&&(X.pass==="land"||X.pass==="meadow"||X.pass==="water")&&(r.activeTexture(r.TEXTURE0+ne.length),r.bindTexture(r.TEXTURE_2D,X.pass==="water"?Se:vt)),r.useProgram(X.program),X.pass==="land"&&O?.drawGarden?.land(X.regions,X.silhouettes),X.hasMirror&&r.uniform1i(X.hasMirror,Number(K)),r.uniform3fv(X.eye,U.eye),r.uniformMatrix4fv(X.clip,!1,U.clip),r.uniform3fv(X.forward,U.forward),r.uniform3fv(X.up,U.up),r.uniform3fv(X.right,U.right),r.uniform1f(X.time,S);let Ze=-1;for(let me=0;me<Q.length;){let nt=Q[me];X.soot&&Ze!==(nt.soot??0)&&(Ze=nt.soot??0,r.uniform1f(X.soot,Ze));let ut=nt.cull==="back";Z!==ut&&(ut?r.enable(r.CULL_FACE):r.disable(r.CULL_FACE),Z=ut),me=lt(Q,me),ee++}}return O?.drawGarden&&(ee+=O.drawGarden.render(U,S)),ee+=(O?.drawSquare??be)?.(U)??0,O&&(O.post.draw(U,c.sun),ee++),g.mark(),ee};var E=H,A=J,k=se,M=lt,_=Ee,R=or,T=Ke,z=Ce,I=Ct,V=wt,q=ar;let F=y(r.createVertexArray(),v=>r.deleteVertexArray(v));r.bindVertexArray(F),w(r.ELEMENT_ARRAY_BUFFER,l.indices),H(0,l.xyz,3,r.FLOAT,!1),H(1,l.normals,4,r.BYTE,!1),H(2,l.paint,4,r.UNSIGNED_BYTE,!0),H(3,l.uv,2,r.UNSIGNED_SHORT,!0);let W=w(r.ARRAY_BUFFER,l.instances),re=m&&!b?4:2,ae=re*16,B=-1;for(let v=4;v<4+re;v++)r.enableVertexAttribArray(v),r.vertexAttribDivisor(v,1);r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1);let fe=new Int32Array(c.draws.length),ke=new Int32Array(c.draws.length),Ye=new Int32Array(c.draws.length),Te=ne.map((v,S)=>{let U=Wa[v],O=!Et(v),j=O?n.get(v):void 0,Y=j?.texture??r.createTexture();if(!Y)throw new Error("Не хватило памяти для материалов квартала.");let le=j??{texture:Y,users:0};if(O&&!j&&n.set(v,le),le.users++,x.push(()=>{--le.users===0&&(O&&n.delete(v),r.deleteTexture(Y))}),j||m&&(v==="reflection"||v==="walls"))return Y;let K=f[v];if(!K)throw new Error("Пропущен материал квартала.");let Z=r.TEXTURE_2D;return r.activeTexture(r.TEXTURE0+S),r.bindTexture(Z,Y),v==="walls"?r.texImage2D(Z,0,r.RG8,r.RG,r.UNSIGNED_BYTE,K):r.texImage2D(Z,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,K),r.texParameteri(Z,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(Z,r.TEXTURE_MIN_FILTER,U.mips?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(Z,r.TEXTURE_WRAP_S,U.repeat||v==="clouds"||v==="reflection"?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(Z,r.TEXTURE_WRAP_T,U.repeat?r.REPEAT:r.CLAMP_TO_EDGE),U.mips&&!(d&&v==="landlight")&&r.generateMipmap(Z),u&&(v==="soil"||v==="grass")&&r.texParameterf(Z,u.name,u.value),Y}),He=y(r.createFramebuffer(),v=>r.deleteFramebuffer(v)),Se=y(r.createTexture(),v=>r.deleteTexture(v)),nr=y(r.createRenderbuffer(),v=>r.deleteRenderbuffer(v));r.bindFramebuffer(r.FRAMEBUFFER,He),r.activeTexture(r.TEXTURE0+ne.length),r.bindTexture(r.TEXTURE_2D,Se),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,Dt.width,Dt.height);for(let v of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,v,r.CLAMP_TO_EDGE);for(let v of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,v,r.LINEAR);if(r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Se,0),r.bindRenderbuffer(r.RENDERBUFFER,nr),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,Dt.width,Dt.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,nr),r.bindRenderbuffer(r.RENDERBUFFER,null),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");r.bindFramebuffer(r.FRAMEBUFFER,null);let vt=d&&y(za(r,d.field,c.paving),v=>r.deleteTexture(v)),Ve=d&&y(new kn(r,d.terrain,d.field,d.fixtures,h),v=>v.dispose()),{steps:Cr,drawSquare:be}=or(!1,!1)();Ve&&Za(r,c,Te[ne.indexOf("landlight")],f.landlight,Ve);let Vt=x.length,Xe,$e=!1;async function ir(v,S){if(Xe)return;let U=[];try{let O=Ke(v,S?U:void 0);if(S){let j=Fo(r);try{j.mark(),await j.waitForFrame(S),S.throwIfAborted()}finally{j.clear()}x.push(...U),U.length=0}Ct(O)}catch(O){throw S?.aborted||Ce(),O}finally{for(let O of U.reverse())O()}}r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.disable(r.CULL_FACE),r.cullFace(r.BACK),r.frontFace(r.CCW),r.disable(r.BLEND),r.clearColor(0,0,0,0),m&&(r.bindVertexArray(F),r.bindBuffer(r.ARRAY_BUFFER,W),Ja(r,c,Te,ts(c.cover),h,se));let Nt=c.barriers.flatMap(v=>"points"in v&&v.opaque?v.opaque:[]),Nr=d?Qa(c,l):[];return o&&Ct(Ke(o)),{render:ar,dispose:p,finish:wt,available:g.available,waitForFrame:g.waitForFrame,install:ir,detailed:()=>!!Xe,discardDetail:Ce,setQuality(v){$e=v&&!!Xe}}}catch(F){throw p(),F}}function Do(e){e.draw.dispose(),e.cover.close()}function xt(e,t){let n=zi(e,t);if(n.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:n.world,message:n.kind==="moved"?xa(n.reason,n.world):""}}function Zc(e,t,n,o,r){if(n&&n.world!==o.world)return{...xt(e,n),restored:!0};let i=xt(e,Qr(r)).world;if(n){if(rn(n,i))return{world:new Ar(e,{...n,deck:n.support===Ht}),message:"",restored:!0};if(t?.previous){let{heights:s,bounds:a,barriers:u}=t.previous;if(rn(n,{year:e.year,ground:new bt(s,a,u)}))return{...xt(e,n),restored:!0}}if(t&&rn(n,{year:e.year,ground:new bt(e.heights,e.bounds,t.surveyed)}))return{...xt(e,n),restored:!0}}return{world:i,message:n?"Сохранённая позиция недоступна. Вы у начала маршрута.":"",restored:!1}}function os(e,t){let n=new Map,o=new bn,{canvas:r,slow:i}=e;async function s(a,u,l,f){let c=await ga(t,a,u,l,m=>n.has(m),o),d;try{u.throwIfAborted();let{world:m,message:b,restored:h}=f(c.scene,c.square);l(87);try{d=ns(e,c,n)}catch(x){throw Ne(x,"RENDER","gpu")}return{visit:{world:m,draw:d,scene:c.scene,cover:ha(c),slow:i},message:b,restored:h}}catch(m){d?.dispose();for(let b of Object.values(c.images))b.close();throw m}}return{initial(a,u,l){return s(a?.year??ft,u,l,(f,c)=>Zc(f,c,a,t,r.clientWidth/r.clientHeight))},change(a,u,l,f){return s(a,l,f,c=>xt(c,u))}}}var is=["ultra-surface.webp","ultra-nrm.webp"],as=["ultra-botany.webp","ultra-light.webp"],ss="ultra-garden.bin.gz",_o="garden.mp3",C1=[...is,...as,"ultra-sky.webp",ss,_o];function Jc(e){D(e.byteLength>=24,"длина файла сада");let t=4+new DataView(e).getUint32(0,!0);D(t>4&&t<256*1024&&t+16<e.byteLength,"таблица сада");let n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t-4)));D(n&&Array.isArray(n.skip)&&n.skip.length<=128&&n.skip.every(i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0)&&typeof n.selection=="string"&&/^[a-f0-9]{64}$/.test(n.selection)&&Array.isArray(n.draws)&&n.draws.length>0&&n.draws.length<=2048&&n.draws.every(i=>Ot(i)&&(!("actor"in i)||typeof i.actor=="number"&&Number.isInteger(i.actor)&&i.actor>=0&&i.actor<wn&&i.count===1)&&(!("fade"in i)||typeof i.fade=="number"&&i.fade>=1&&i.fade<=54)),"группы сада");let o=e.slice(t);return{mesh:qt(o,{draws:n.draws,byteLength:o.byteLength}),skip:new Set(n.skip),draws:n.draws,selection:n.selection}}async function Fn(e,t){let n=C[e],o=await gn(e,n.sha256,n.bytes,t);return st(o,n,e)}async function cs(e,t){let n=new AbortController,o=AbortSignal.any([t,n.signal]),r=[],i=[...is,...e===1911?as:[],"ultra-sky.webp"];async function s(l,f){let c=new Blob([await Fn(l,o)],{type:"image/webp"}),d=await createImageBitmap(c,{premultiplyAlpha:l==="ultra-botany.webp"?"premultiply":"none",colorSpaceConversion:"none"}),m=l==="ultra-sky.webp";if(o.aborted||d.width!==(m?4096:2048)||d.height!==(m?1024:2048))throw d.close(),o.throwIfAborted(),new Error("Неверный размер карты детализации.");r[f]=d}let a={maps:r};async function u(){if(e===1911){let l=await Fn(ss,o),f=await Qt(l,12*1024*1024);o.throwIfAborted(),a.garden=Jc(f)}}try{return await Promise.all([...i.map(s),u()]),o.throwIfAborted(),a}catch(l){throw n.abort(),r.forEach(f=>f.close()),l}}var ls="yaroslavl-walk.graphics.v1";function Qc(){let e=new URLSearchParams(location.search).get("quality");if(e==="ultra"||e==="standard")return e==="ultra";try{let t=localStorage.getItem(ls);if(t)return t==="ultra"}catch{}return!1}function us(e,t){let n=Qc(),o=!1,r=null;function i(){e.setAttribute("aria-pressed",String(o)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем детальные материалы…":o?"Вернуть обычную графику (U)":"Включить улучшенную графику (U)"}function s(){r?.controller.abort(),r?.frameSettled?.(),r=null,i()}function a(c,d){c.draw.setQuality(d),t.paint(c)}function u(c){o=n=!1;try{c.draw.detailed()&&c.draw.discardDetail(),a(c,!1),c.draw.finish(),t.report("Не удалось включить «Ультра». Обычная графика доступна.")}catch(d){t.failed(d)}i()}async function l(c=t.current(),d=!1){if(s(),!c||!n&&!c.draw.detailed())return;let m={controller:new AbortController};try{if(n&&!c.draw.detailed()){r=m,i();let x=AbortSignal.any([m.controller.signal,AbortSignal.timeout(45e3)]),g=d?new Promise(y=>{m.frameSettled=y}):void 0,p=await cs(c.world.year,x).finally(()=>g);try{if(d&&await Bt(x),x.throwIfAborted(),t.current()?.draw!==c.draw)return;await c.draw.install(p,d?x:void 0)}finally{p.maps.forEach(y=>y.close())}}let b=t.current();if(m.controller.signal.aborted||!b||b.draw!==c.draw)return;let h=n;if(a(b,h),d&&(m.confirming=!0,await b.draw.waitForFrame(m.controller.signal)),m.controller.signal.aborted||t.current()?.draw!==c.draw)return;b.draw.finish(),o=h}catch{let b=t.current();!m.controller.signal.aborted&&b&&b.draw===c.draw&&u(b)}finally{r===m&&(r=null),i()}}function f(){if(t.current()){n=!n;try{localStorage.setItem(ls,n?"ultra":"standard")}catch{}l()}}return e.addEventListener("click",f),{toggle:f,active:()=>o,confirming:()=>!!r?.confirming,recover(c){return!o&&!r?.confirming||!c.draw.detailed()||t.current()?.draw!==c.draw?!1:(s(),o=n=!1,c.draw.discardDetail(),i(),t.report("Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой."),!0)},reset(c=!1){s(),c&&(n=!1),o=!1,i()},prepare(c){n&&l(c,!0)},enter(){if(r?.frameSettled){r.frameSettled(),r.frameSettled=void 0;return}s(),o=!1,i(),n&&l()}}}var Vr=[[775,379],[765,378],[766,366],[753.45,359.15]];var fs=32,Ut=128;function zn(e){let t=1-e,n=o=>t*t*t*Vr[0][o]+3*t*t*e*Vr[1][o]+3*t*e*e*Vr[2][o]+e*e*e*Vr[3][o];return{x:n(0),z:n(1)}}var yt=[0];for(let e=1;e<=Ut;e++){let t=zn((e-1)/Ut),n=zn(e/Ut);yt.push(yt[e-1]+Math.hypot(t.x-n.x,t.z-n.z))}var tl=yt[Ut];function rl(e,t,n){let o=Math.max(0,Math.min(1,(e-t)/(n-t)));return o*o*(3-2*o)}function nl(e){let o=Math.max(0,Math.min(21.6,e-.7)),r=21.6-1.4,i=o<1.4?o*o/(2*1.4):o>r?r-(21.6-o)**2/(2*1.4):o-1.4*.5;return tl*i/r}function Io(e){let t=nl(e),n=1;for(;n<Ut&&yt[n]<t;)n++;let o=(t-yt[n-1])/(yt[n]-yt[n-1]),r=(a,u)=>rl(e,a,u),i=-52-47*r(.45,4.72)+50*r(4.72,9.3)+13*r(9.3,13.2)-18*r(13.2,21.8)-151*r(23.1,31.25),s=8.5+5*r(.25,2.1)-23*r(2.1,5.1)+24*r(5.1,9.8)-5*r(9.8,13.4)+27*r(13.4,22.7)-35*r(23,28.5);return{...zn((n-1+o)/Ut),yaw:Math.atan2(Math.sin(i*we),Math.cos(i*we)),pitch:s*we}}var Dn=class{#e=0;advance(t,n){let o=Math.max(0,Math.min(n,ro));if(!o)return!0;this.#e=Math.min(fs,this.#e+o);let r=Io(this.#e),i=t.pose,s=(r.x-i.x)/(o*en),a=(r.z-i.z)/(o*en),u=Math.cos(i.yaw),l=Math.sin(i.yaw);t.step({side:s*u+a*l,straight:s*l-a*u,turn:0,tilt:0},o),t.look(r.yaw-i.yaw,r.pitch-i.pitch);let f=t.pose;return Math.hypot(f.x-r.x,f.z-r.z)<.025&&this.#e<fs}},ol=yt.map((e,t)=>zn(t/Ut));function ds(e,t){return ol.some(n=>(n.x-e)**2+(n.z-t)**2<.46)}var ms=32,ps={walk:.755,run:1.45};function il(e,t){if(t.duration<37.95||t.duration>38.1)throw new Error("Неверная длина звуковой дорожки.");let n=e.createGain();n.gain.value=0,n.connect(e.destination);let o=e.createBufferSource();o.buffer=t,o.loop=!0,o.loopEnd=ms,o.connect(n),o.start();let r=0;return{active(i,s=e.currentTime){n.gain.cancelScheduledValues(s),n.gain.setTargetAtTime(i?.82:0,s,i?.12:.025)},footstep(i,s=e.currentTime){let a=e.createBufferSource(),u=e.createBiquadFilter(),l=e.createGain(),f=e.createStereoPanner(),c=(r*7+1)%11;a.buffer=t,a.playbackRate.value=.93+.121*(r*23%17)/17,f.pan.value=r%2?.115:-.115,u.type="lowpass",u.frequency.value=i?1260:8900,u.Q.value=.36,l.gain.value=(i?.235:.39)*(.87+r*5%9*.026),a.connect(u).connect(f).connect(l).connect(n),a.start(s,ms+.5+c*.5,.435),r++}}}function al(e,t,n){let{x:o,z:r}=t.world.pose;if(n&&t.world.year===1911&&ds(o,r))return!1;let[i,s,a]=t.scene.cover;e.drawImage(t.cover,Math.round((o-i)/a),Math.round((r-s)/a),1,1,0,0,1,1);let[u,l]=e.getImageData(0,0,1,1).data;return l>u+2}function hs(e,t){let n,o,r,i=null,s=!1,a=!1,u=0;function l(){e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем звуки сада…":a?"Выключить звук (V)":"Включить звуки прогулки (V)",o?.active(a&&s)}async function f(){if(r||a){r?.abort(),r=void 0,a=!1,l();return}let c=new AbortController;r=c,l();try{if(n??=new AudioContext,await n.resume(),c.signal.throwIfAborted(),!o){let d=AbortSignal.any([c.signal,AbortSignal.timeout(3e4)]),m=await Fn(_o,d),b=await n.decodeAudioData(m);d.throwIfAborted();let h=document.createElement("canvas");h.width=h.height=1,i=h.getContext("2d",{willReadFrequently:!0}),o=il(n,b)}a=!0}catch{c.signal.aborted||t("Звук недоступен. Прогулку можно продолжить без звука.")}finally{r===c&&(r=void 0,l())}}return e.addEventListener("click",()=>{f()}),{toggle:f,play(c){s=c,u=0,o?.active(s&&a)},walk(c,d,m,b){!a||!s||!o||d<=0||d>ps[m]||(u+=d/ps[m],!(u<1)&&(u-=1,o.footstep(!!i&&al(i,c,b))))}}}var bs=45e3,gs="#lyceum-1911",xs="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function Ue(e,t){e.textContent!==t&&(e.textContent=t),e.hidden=t.length===0}function sl(e,t,n,o){let r=e.clientWidth||1,i=e.clientHeight||1,s=matchMedia("(pointer:coarse)").matches,a=t?n?512*288:s?1280*720:1920*1080:n||s?1920*1080:2880*1620,u=Math.min(4096/Math.max(r,i),Math.sqrt(a/(r*i)),Math.max(1,devicePixelRatio)*(t?1:1.55)),l=Math.max(1,Math.round(r*u*o)),f=Math.max(1,Math.round(i*u*o));e.width!==l&&(e.width=l),e.height!==f&&(e.height=f)}function ys(){let e=Co("yaroslavl-walk"),t=!1,n="capabilities",o=N("#view"),r=N("#details"),i=N("#progress"),s=N("#begin"),a=N("#screen"),u=N("#hint"),l=N("#notice"),f=N("#needle"),c=N("#menu"),d=N("#top"),m=N("#commands"),b=N("#walk"),h=N("#retry"),x=N("#feedback"),g=N("#again"),p=null,y,w,E,A=!1,k=!0,M=!1,_=0,R=0,T="loading",z=0,I=0,V=0,q=-1e4,F=0,H=!1,W=!1,re=!1,ae=null,B="",J=!1,se=new Ln,fe=matchMedia("(pointer:coarse)"),ke=0,Ye=matchMedia("(prefers-reduced-motion: reduce)"),lt=N("#tour"),Te,He=hs(N("#sound"),Ee),Se=us(N("#quality"),{current:()=>p?.current,paint:v=>Ke(v,H&&T==="walking"),failed:Ce,report:Ee});function nr(v){lt.hidden=v!==1911,Te=void 0,Se.enter()}function vt(){return T==="walking"&&!r.open&&!be.dialog.open&&p?p.current.world:null}function Ve(){!p||!w||(w.save(p.current.world)||Ue(N("#storage"),xs),M=!1,_=performance.now())}function Ee(v,S){clearTimeout(R),E=S,g.hidden=!S,N("#feedback-check").hidden=!S,x.hidden=!v,N("#message").textContent=v,v&&!S&&(R=window.setTimeout(()=>Ee(""),7600))}function or(){He.play(!1),Xe.clear(),cancelAnimationFrame(z),z=0,Ue(u,""),Ue(l,""),T==="walking"&&Ve(),Ee("")}function Cr(){if(p){if(T!=="walking"){be.menu.focus({preventScroll:!0});return}He.play(!0),o.focus({preventScroll:!0}),I=performance.now(),se.reset(),ke=0,q=-1e4,re=H,W=!1,H=!1,Ue(l,p.current.world.notice),z=requestAnimationFrame(Ct)}}let be=va({available:()=>!!p&&!r.open,freeze:or,select(v){p&&p.pending!==v&&(be.progress(v),p.select(v))},cancel:()=>p?.cancel(),resume:Cr});function Vt(v){Ue(u,v),F=performance.now()+4900}let Xe=Vi(o,N("#joystick"),N("#run"),{active:vt,pause:wt,map:()=>Nt(!0),hint:Vt});function $e(v){let S=v==="walking";T=v,document.body.dataset.mode=v,c.hidden=d.hidden=m.hidden=S,b.hidden=!S,N("#actions").hidden=v!=="ready"&&v!=="paused",N("#failure").hidden=v!=="error",N("#loading").hidden=v!=="loading",N("#begin span").textContent=v==="paused"||A?"Продолжить":"Начать прогулку",be.menu.disabled=v==="loading"||v==="error",N("#about").hidden=v==="loading"||v==="error",o.tabIndex=S?0:-1,S||(He.play(!1),Xe.clear(),Ue(l,""),Ue(u,""),cancelAnimationFrame(z),z=0)}function Ke(v,S){sl(o,S,v.slow,S&&Se.active()&&!v.slow?se.factor:1);let U=v.world.pose;try{v.draw.render(U,V)}catch(O){if(J||!Se.recover(v))throw O;v.draw.render(U,V),v.draw.finish()}f.style.transform=`rotate(${-U.yaw}rad)`,T==="walking"&&Ue(l,v.world.notice)}function Ce(v){Se.reset(J),Te=void 0,ae?.abort(),ae=null,p?.dispose(),p=null,be.close(),Ee(""),r.open&&r.close(),$e("error");let S=Ne(v,n==="fetch"||n==="manifest"?"DATA":"RENDER",n);t=S.code==="HTTP_410",h.textContent=t?"Обновить страницу":"Повторить",N("#reason").textContent=e.fail(S),h.focus({preventScroll:!0})}function Ct(v){z=0;let S=p?.current;if(!(!S||!vt()))try{let U=Math.max(0,(v-I)/1e3);I=v;let O=S.world.pose,j=Xe.advance(S.world,U),Y=j.moving;Te&&(Y?(Te=void 0,Ue(u,"")):(Te.advance(S.world,U)||(Te=void 0,Vt("Теперь можно идти в любую сторону")),Y=!0));let le=S.world.pose;He.walk(S,Math.hypot(le.x-O.x,le.z-O.z),j.gait,Se.active()),Y&&(!x.hidden&&!E&&Ee(""),q=v,W=!0,M=!0),M&&(v-q>400||v-_>=2e3)&&Ve();let K=W||v-q<(S.slow?620:190),Z=!S.slow&&!Ye.matches&&(S.world.pose.x>780||Se.active());!Ye.matches&&(!S.slow||K)&&(V+=Math.min(.24,U)),F<v&&!u.hidden&&Ue(u,""),re||=Y||K!==H||Z;let ee=Se.active()&&!S.slow,X=fe.matches||!K?30:60,Q=!ee||!Z||K&&!H||v-ke>=1e3/X-1.6;re&&Q&&!Se.confirming()&&S.draw.available()&&(ee&&(K||Z)&&se.frame(v,X),ke=v,Ke(S,K||Z),W=!1,H=K,re=!1),z=requestAnimationFrame(Ct)}catch(U){Ce(U)}}function ir(){if(!p||T!=="ready"&&T!=="paused"||r.open||be.dialog.open)return;let v=T==="ready";Xe.clear(),k=!1,Ve(),v&&B&&B===location.hash&&(history.replaceState(null,"",location.pathname+location.search),B=""),$e("walking"),Cr(),v&&!Te&&Vt(matchMedia("(pointer:coarse)").matches?"Слева — движение, справа — обзор":"Щёлкните по сцене для обзора мышью")}function wt(){be.cancel();let v=p?.current;if(!(T!=="walking"||!v)){Ve(),$e("paused"),s.focus({preventScroll:!0});try{Ke(v,!1)}catch(S){Ce(S)}}}function Nt(v){if(!p||r.open||be.dialog.open)return;wt();let S=p?.current;if(S){if(N("#history").hidden=v,N("#district").hidden=!v,N("#dialogTitle").textContent=v?"Карта квартала":"О реконструкции",v){let U=To(y,S.world.year),O=N("#mapStatus");Ue(O,""),Ea(N("#plan"),S.scene,S.cover,S.world.pose,U),Ta(N("#stops"),U,S.world.year,j=>{if(!(!r.open||!p||p.current!==S))try{let Y=xt(S.scene,j);if(!p.reposition(Y.world)){Ue(O,"Не удалось показать это место. Вы остались в прежней точке.");return}Te=void 0,r.close(),ir(),Ee(Y.message)}catch(Y){Ce(Y)}})}r.showModal(),r.scrollTop=0}}async function Nr(){if(ae||p)return;if(J){N("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),n="capabilities";let v=new AbortController;ae=v,$e("loading"),i.value=0;let S=window.setTimeout(()=>v.abort(new DOMException("timeout","TimeoutError")),bs),U=null;try{let O=rs(o);n="manifest",e.stage(n);let j=await ba(v.signal);v.signal.throwIfAborted(),y=j,be.configure(j),w=new tn(j);let Y=w.read();Ue(N("#storage"),Y.kind==="unavailable"?xs:"");let le=location.hash===gs,K=!le&&Y.kind==="candidate"?Y.data:void 0,Z=os(O,j);i.value=7;let ee=uo(location.hash)??wa(j,location.hash);B=ee||le?location.hash:"";let X=me=>{ae===v&&(i.value=me)};n="fetch",e.scene(ee?.year??K?.year??ft,!ee&&!!K);let Q=ee?await Z.change(ee.year,ee.view,v.signal,X):await Z.initial(K,v.signal,X);U=Q.visit,v.signal.throwIfAborted(),A=!!Q.restored,k=!ee&&!A,n="firstFrame",e.stage(n),Ke(U,!1);let Ze=Qe(U.world.year);Ze?Se.prepare(U):U.draw.finish(),i.value=96,await document.fonts.ready;do await Bt(v.signal),v.signal.throwIfAborted();while(!U.draw.available());if(Ze&&U.draw.finish(),O.gl.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene(U.world.year,A),e.ready(U.world.year),n="ready",p=new xn(U,{prepare(me,nt,ut){if(!AbortSignal.timeout)throw new ce("ABORT_TIMEOUT","capabilities");let Bo=AbortSignal.any([ut,AbortSignal.timeout(bs)]);return Z.change(me,nt,Bo,vs=>{Bo.aborted||be.progress(me,vs)})},nextFrame:Bt,paint(me){Ke(me,!1),me.draw.finish()},release:Do,commit(me,nt){k=!1,H=!1,e.ready(me.world.year),be.update(me.world.year),nr(me.world.year),Ve(),be.close(),Ee(nt)},failed(me,nt){be.close();let ut=Ne(nt,"DATA","fetch");t=ut.code==="HTTP_410",g.textContent=t?"Обновить страницу":"Повторить",Ee(`Не удалось открыть ${me} год. ${e.fail(ut,me)}`,me)}}),be.update(U.world.year),U=null,ee?Ee(Q.message||ee.name):Y.kind==="invalid"?Ee("Сохранение повреждено или устарело. Вы у начала маршрута."):Ee(Q.message),i.value=100,$e("ready"),nr(p.current.world.year)}catch(O){U&&Do(U),ae===v&&Ce(v.signal.aborted?Ne(O,"TIMEOUT",n):O)}finally{clearTimeout(S),ae===v&&(ae=null)}}lt.addEventListener("click",()=>{if(!(!p||p.current.world.year!==1911||be.dialog.open||r.open))try{let{world:v}=xt(p.current.scene,Io(0)),S=V;if(V=0,!p.reposition(v)){V=S,Ee("Не удалось начать маршрут. Вы остались в прежней точке.");return}Te=new Dn,Ee(""),ir(),Vt("Начните идти или осмотритесь, чтобы взять управление")}catch(v){Ce(v)}}),document.addEventListener("keydown",v=>{!p||r.open||be.dialog.open||v.repeat||v.ctrlKey||v.altKey||v.metaKey||v.shiftKey||(v.code==="KeyU"&&(v.preventDefault(),Se.toggle()),v.code==="KeyV"&&(v.preventDefault(),He.toggle()))}),s.addEventListener("click",ir),h.addEventListener("click",()=>t?location.reload():void Nr()),N("#pause").addEventListener("click",wt),N("#map").addEventListener("click",()=>Nt(!0)),N("#quickMap").addEventListener("click",()=>Nt(!0)),N("#about").addEventListener("click",()=>Nt(!1)),N("#close").addEventListener("click",()=>r.close()),wo(r,()=>r.close()),N("#dismiss").addEventListener("click",()=>Ee("")),g.addEventListener("click",()=>{t?location.reload():E&&be.select(E)}),a.hidden=!document.fullscreenEnabled,a.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{a.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let v=!!document.fullscreenElement,S=v?"Выйти из полноэкранного режима":"На весь экран";a.title=S,a.setAttribute("aria-label",S),N("#screen use").setAttribute("href",v?"#shrink":"#expand")}),o.addEventListener("webglcontextlost",v=>{v.preventDefault(),J=!0,Ce(new ce("CONTEXT_LOST","gpu"))}),o.addEventListener("webglcontextrestored",()=>{J=!1,N("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let ar=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(ar),ar=requestAnimationFrame(()=>{let v=p?.current;if(v)try{if(T==="ready"&&k&&!be.dialog.open){let S=Qr(o.clientWidth/o.clientHeight),U=v.world.pose;v.world.look(S.yaw-U.yaw,S.pitch-U.pitch)}Ke(v,H&&T==="walking")}catch(S){Ce(S)}})}),window.addEventListener("hashchange",()=>{location.hash!==gs&&!uo(location.hash)||(T==="walking"&&Ve(),location.reload())}),Nr(),()=>p?.current.world}ys();
