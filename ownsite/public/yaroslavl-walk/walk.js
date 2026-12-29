var B={"ultra-surface.webp":{bytes:1647342,sha256:"75b1e76063816531a434e4c1ca20bfe6c094c740a67afafde760b88147201580"},"ultra-nrm.webp":{bytes:2269122,sha256:"2fff41568e3024b76e0ae1cafbf010a760ab042b128aa15315a697ba43fc730b"},"ultra-botany.webp":{bytes:338728,sha256:"cd4142e565f381a16e70e1817bb3207806a2b5e35f62703700c3646b44324f65"},"ultra-light.webp":{bytes:461830,sha256:"c6374fb127593b1e912d0ef074f2d2b8230649860dd5b6ad2b9f9803f0eedc23"},"ultra-sky.webp":{bytes:245658,sha256:"1a4a6394903b736ec2ba3fd20f53ae9eb5ee2e9ee0fb793395e88752f57cfc97"},"ultra-garden.bin.gz":{bytes:3643848,sha256:"1c0c0cad5bf4f12129064a5f7422a0c1edbba60db8f1930b99d6a26e5d1293b7"},"garden.mp3":{bytes:609009,sha256:"aa8e0a75e8ac276a70f0dbf9f9adfa49b4b219e0f7520978b59fe5ae2a38b3b6"}};var Gi={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},L1=Object.keys(Gi),de=class extends Error{code;phase;meta;constructor(t,r,n={},o=Gi[t]){super(o),this.code=t,this.phase=r,this.meta=n}};function Je(e,t,r,n={}){return e instanceof de?(e.meta={...n,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new de("TIMEOUT",r,n):new de(t,r,n)}function Ro(e,t,r){let n=e.status,o={asset:t,status:n,expectedVersion:r.slice(0,16)};if(n!==200)throw new de(n===410?"HTTP_410":n===404?"HTTP_404":"HTTP_OTHER","fetch",o);if(!e.body)throw new de("FETCH","fetch",o);if(e.headers.get("content-type")?.includes("text/html"))throw new de("MIME","fetch",o);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new de("GZIP_STREAM","unpack",o);return e.body}function Wi(e){let t=r=>{throw new de(r,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function ji(e){let t=document.getElementById("launch-help"),r=t?.dataset.build??null,n=document.querySelectorAll("a[data-check]"),o=performance.now(),i=!1,a=null,s=null,c=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let f=t.querySelector("button");f&&(f.hidden=!0);let u=t.querySelector("span");u&&(u.textContent="Долго загружается?")}function l(f,u){let d=u?.meta,m={route:e,build:r,phase:f,code:u?.code??null,asset:d?.asset??null,expectedVersion:d?.expectedVersion??null,status:d?.status??null,elapsedMs:Math.round(performance.now()-o),bytes:d?.bytes??null,year:a,restored:s,firstFrame:i};for(let p of n)p.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return l("script"),{begin(f){o=performance.now(),i=!1,a=f??null,s=null,t&&(t.hidden=!1),l("capabilities")},stage(f){l(f)},scene(f,u=!1){a=f,s=u,l("fetch")},ready(f){i&&a===f&&!c||(c=!1,i=!0,a=f,t&&(t.hidden=!0),l("ready"))},fail(f,u){c=!0,u!==void 0&&(a=u),l(f.phase,f);let d=f.meta.asset;return f.message+" ["+f.code+(d?" · "+d:"")+"]"}}}var qe=[1911,1962,2026],St=qe[0];function je(e){return qe.some(t=>t===e)}function qt(e,t){return typeof e=="number"&&Object.hasOwn(t.calendar,e)}var Br=["masonry","land","grove","meadow","water","sky"],ce=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Xi=["cover","reflection","landlight","walls"],Ot=e=>Xi.some(t=>t===e),i0=[...ce.filter(e=>!Ot(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],a0=["mesh.bin.gz","scene.json",...Xi.map(e=>`${e}.webp`)],s0=["placements.json.gz","survey.json"];function _r(e,t){return e===St?t:`${e}-${t}`}function Fn(e,t){return Ot(t)?_r(e,`${t}.webp`):`${t}.webp`}var Yi=[...i0,...qe.flatMap(e=>a0.map(t=>_r(e,t)))],c0=[...Yi,...qe.flatMap(e=>s0.map(t=>_r(e,t)))];function Dn(e,t){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&t==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var In="cal-leaves.bin.gz";function zn(e){return[e.plan,e.ground,In,...e.maps,...e.layers]}function Hi(e){return e===null||ue(e)&&De(e.id)&&dt(e.x)&&dt(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function l0(e,t){return ue(e)&&De(e.terrain,1010,t)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(r=>typeof r=="string"&&/^cal-paint-\d{4}\.webp$/.test(r))&&dt(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(r=>typeof r=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(r))&&new Set(e.layers).size===e.layers.length&&De(e.objects,1,1e4)&&xt(e.selection)&&Hi(e.landmark)&&Hi(e.belfry)&&typeof e.chambers=="boolean"}function D(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function ue(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function De(e,t=1,r=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=r}function dt(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function Me(e,t){return Array.isArray(e)&&e.length===t&&e.every(dt)}function xt(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function $i(e){return Me(e,4)&&e[0]<e[2]&&e[1]<e[3]}function Ki(e,t="local"){let r=ue(e)&&Dn(e.world,e.catalogue);D(ue(e)&&e.format===3&&xt(e.baked)&&xt(e.chronology)&&xt(e.release)&&xt(e.world)&&xt(e.catalogue)&&Me(e.years,r?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((c,l,f)=>Number.isInteger(c)&&(!l||c>f[l-1]))&&ue(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&ue(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&$i(e.zone.bounds)&&ue(e.editions)&&Object.keys(e.editions).length===qe.length&&ue(e.files),"манифест");let n=new Set(t==="web"?Yi:c0),o=e.sites;if(e.gardens!==void 0){D(!r&&ue(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[c,l,f,u]=e.zone.bounds;for(let[d,m]of Object.entries(e.gardens))D(/^green-[a-z0-9-]{1,48}$/.test(d)&&ue(m)&&typeof m.name=="string"&&m.name.trim()!==""&&m.name.length<=180&&De(m.start,1010,2026)&&De(m.end,m.start+1,2027)&&Me(m.view,4)&&m.view[0]>=c&&m.view[0]<=f&&m.view[1]>=l&&m.view[1]<=u&&Math.abs(m.view[2])<=180&&Math.abs(m.view[3])<=60,"точка осмотра сада")}let i=new Set,a=new Set;if(r)D(o===void 0,"предыдущий каталог");else{D(ue(o)&&Object.keys(o).length===9,"памятники Стрелки");for(let[c,l]of Object.entries(o))D(/^[a-z0-9-]{1,60}$/.test(c)&&ue(l)&&De(l.id)&&!i.has(l.id)&&typeof l.name=="string"&&l.name.trim().length>0&&l.name.length<=240,"запись каталога"),i.add(l.id)}for(let c of e.years){let l=e.calendar[c];if(D(l0(l,c),`календарь ${c}`),r)D(l.strelka===void 0,"предыдущий календарь");else{let f=l.strelka;D(Array.isArray(f)&&f.length<=i.size&&new Set(f).size===f.length&&f.every(u=>typeof u=="string"&&ue(o)&&Object.hasOwn(o,u)&&l.layers.includes(`cal-model-${u}.bin.gz`)),`маршрут ${c}`);for(let u of f)a.add(u)}for(let f of zn(l))n.add(f)}D(a.size===i.size,"пропуски в маршруте");let s=new Set;for(let c of qe){let l=e.editions[c],f=e.calendar[c];D(ue(l)&&l.scene===_r(c,"scene.json")&&l.geometry===_r(c,"mesh.bin.gz")&&ue(f)&&l.terrain===f.terrain&&xt(l.light)&&!s.has(l.light),`эпоха ${c}`),s.add(l.light)}for(let c of n){let l=e.files[c];D(ue(l)&&xt(l.sha256)&&De(l.bytes,1,16777216),c)}return D(Object.keys(e.files).length===n.size,"набор файлов"),e}function _n(e,t){return ue(e)&&dt(e.x)&&dt(e.z)&&dt(e.pitch)&&e.pitch>0&&De(e.width,2,2048)&&De(e.depth,2,2048)&&e.x<=t[0]&&e.z<=t[1]&&e.x+(e.width-1)*e.pitch>t[2]&&e.z+(e.depth-1)*e.pitch>t[3]&&Me(e.samples,e.width*e.depth)}function Vr(e){if(!ue(e)||!De(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&Me(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let n of e.opaque)if(!Me(n,6)||n[4]>=n[5]||Math.hypot(n[0]-n[2],n[1]-n[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,r=e.points;for(let n=0;n<r.length;n++){let o=r[n],i=r[(n+1)%r.length];if(!Me(o,2)||!Me(i,2)||o[0]===i[0]&&o[1]===i[1])return!1;t+=o[0]*i[1]-i[0]*o[1]}return t>1e-5}function dr(e){if(!ue(e)||"soot"in e&&(!dt(e.soot)||e.soot<0||e.soot>1)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!Br.some(r=>e.pass===r)||!De(e.start,0)||!De(e.length)||e.start%3!==0||e.length%3!==0||!De(e.offset,0)||!De(e.count)||!Me(e.box,6))return!1;let t=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||t[1]<=0)?!1:t[0]<=t[3]&&t[1]<=t[4]&&t[2]<=t[5]}function So(e,t=St){D(ue(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===t&&(!("selection"in e)||xt(e.selection))&&(!("probe"in e)||Me(e.probe,3))&&$i(e.bounds)&&De(e.byteLength,16,64*1024*1024),"версия и границы"),D(_n(e.heights,e.bounds),"рельеф"),D(Me(e.cover,5)&&e.cover[2]>0&&De(e.cover[3],2,4096)&&De(e.cover[4],2,4096)&&Me(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&Me(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),D(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(Vr),"препятствия"),D(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(dr),"пакеты геометрии");let r=e.draws;return D(Br.every(n=>r.some(o=>o.pass===n)),"слои квартала"),e}function mr(e,t){D(e.byteLength===t.byteLength&&e.byteLength>=16,"размер геометрии");let r=new DataView(e);D(r.getUint32(0,!1)===1498886193,"YW01");let n=r.getUint32(4,!0),o=r.getUint32(8,!0),i=r.getUint32(12,!0);D(n>0&&o>0&&o%3===0&&i>0&&16+n*24+o*4+i*32===e.byteLength,"раскладка буферов");let a=new Float32Array(e,16,n*3),s=new Int8Array(e,16+n*12,n*4),c=new Uint8Array(e,16+n*16,n*4),l=new Uint16Array(e,16+n*20,n*2),f=new Uint32Array(e,16+n*24,o),u=new Float32Array(e,16+n*24+o*4,i*8);for(let d=0;d<a.length;d++)D(dt(a[d]),"координаты");for(let d=3;d<s.length;d+=4)D(s[d]>=0&&s[d]<=17,"материал");for(let d=0;d<f.length;d++)D(f[d]<n,"индексы");for(let d=0;d<u.length;d++)D(dt(u[d])&&(d%8<4||u[d]>0),"экземпляры");for(let d of t.draws)D(d.start+d.length<=o&&d.offset+d.count<=i,"диапазоны");return{xyz:a,normals:s,paint:c,uv:l,indices:f,instances:u}}var M={matte:0,iron:1,glass:2,blade:3,wood:4},Pt=10,Bn=([e,t,r],[n,o,i])=>[e-n,t-o,r-i],Vn=([e,t,r],[n,o,i])=>[t*i-r*o,r*n-e*i,e*o-t*n],Un=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function S(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var J=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,r,n,o,i=M.matte,a=o){let s=Un(Vn(Bn(r,t),Bn(n,t)));this.vertices.push(...t,...s,...o,i,...r,...s,...o,i,...n,...s,...a,i)}quad(t,r,n,o,i,a){this.triangle(t,r,n,i,a),this.triangle(t,n,o,i,a)}box(t,r,n,o){let i=a=>[t[0]+((a&1)-.5)*r[0],t[1]+((a>>1&1)-.5)*r[1],t[2]+((a>>2&1)-.5)*r[2]];for(let[a,s,c,l]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(i(a),i(s),i(c),i(l),n,o)}tube(t,r,n,o,i,a=M.matte,s=8){let c=Un(Bn(r,t)),l=Un(Vn(Math.abs(c[2])>.94?[0,1,0]:[0,0,1],c)),f=Vn(c,l),u=(d,m,p)=>{let h=(p+.5)*2*Math.PI/s,y=m*Math.cos(h),g=m*Math.sin(h);return[d[0]+y*l[0]+g*f[0],d[1]+y*l[1]+g*f[1],d[2]+y*l[2]+g*f[2]]};for(let d=0;d<s;d++){let m=u(t,n,d),p=u(t,n,d+1),h=u(r,o,d+1),y=u(r,o,d);n>0&&this.triangle(m,p,h,i,a),o>0&&this.triangle(m,h,y,i,a)}}turn(t,r,n,o=10){for(let i=1;i<n.length;i++){let[a,s]=n[i-1],[c,l,f,u]=n[i];this.tube([t,r,a],[t,r,c],s,l,f,u,o)}}};var E={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var Zi=[719,-282],Ji=14,Gt=[Zi[0]-Math.sqrt(E["T16.02"]**2-Ji**2),Zi[1]-Ji],Qi=E["T16.05"],Cn=[694,-309];function Ee(e,t){let r=e(...t);if(r===null||!Number.isFinite(r)||r<=0)throw new Error("Нет опоры для объекта 1911 года.");return r}var Ur={east:756.16,north:-316.54,angle:1.007404088974};function Le(e,t){let{east:r,north:n,angle:o}=Ur;return[r+e*Math.cos(o)-t*Math.sin(o),n+e*Math.sin(o)+t*Math.cos(o)]}var ea=Le(10.24,14.87);function Ie([e,t],r){let n=Math.cos(r),o=Math.sin(r);return(i,a)=>[e+i*n-a*o,t+i*o+a*n]}function xe(e,t,r,n){let o=Ie(e,t),i=r/2,a=n/2;return[o(-i,-a),o(i,-a),o(i,a),o(-i,a)]}var O={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function Wt(e,[t,r,n],o,i,a,s){let c=o/2,l=i/2,f=n+a,u=[t-c,r-l,n],d=[t+c,r-l,n],m=[t+c,r+l,n],p=[t-c,r+l,n],h=Math.max(0,c-l*.81),y=[t-h,r,f],g=[t+h,r,f];e.quad(u,d,g,y,s,M.iron),e.triangle(d,m,g,S(s,.92),M.iron),e.quad(m,p,y,g,s,M.iron),e.triangle(p,u,y,S(s,.92),M.iron),e.box([t,r,n-.07],[o,i,.14],s,M.iron),e.box([t,r,f],[h*2+.09,.096,.073],S(s,1.08),M.iron)}var Po={key:"house-w1185575013",source:[683.515,-327.275],triangles:84};function ta(e){let t=E["T16.11"],r=E["T16.12"],n=Po.source,o=-.59967,i=new J,{stone:a,chalk:s,plaster:c,tin:l,panes:f,wood:u}=O;i.box([0,0,-.116],[t,r,1.145],a),i.box([0,0,1.977],[t-.13,r-.13,3.05],S(c,.93)),i.box([0,0,3.47],[t+.08,r+.08,.22],s);for(let d of[-1,1]){for(let m=-2;m<=2;m++){let p=m*2.15,h=d*r/2;if(d===1&&m===0){i.box([p,h,1.29],[1.56,.19,2.38],s),i.box([p,h+.075,1.25],[1.34,.12,2.22],S(u,.69),M.wood),i.box([p,h+.162,.066],[1.63,.406,.229],a);continue}i.box([p,h,1.904],[1.17,.169,1.846],s),i.box([p,h+d*.087,1.898],[.961,.033,1.626],f),i.box([p,h+d*.106,1.898],[.044,.051,1.663],c),i.box([p,h+d*.105,2.149],[1.065,.044,.061],c),i.box([p,h+d*.105,1.022],[1.363,.171,.102],s)}for(let m of[-1,0,1]){let p=d*t/2;i.box([p,m*2.395,1.9],[.16,1.16,1.82],s),i.box([p+d*.08,m*2.395,1.9],[.029,.934,1.592],f),i.box([p+d*.107,m*2.395,1.9],[.035,.059,1.62],c)}}return Wt(i,[0,0,3.693],t+.69,r+.69,1.757,l),i.box([1.98,.94,5.235],[.664,.68,1.923],a),i.box([1.98,.94,6.143],[.808,.82,.16],c),{...Po,centre:n,angle:o,floor:Ee(e,n),walls:[xe(n,o,t+.28,r+.28)],data:i.data}}var jt=[687.88291,-17.25411],Ht=Math.atan2(10,21),ra=Math.cos(Ht),oa=Math.sin(Ht),na=Ie(jt,Ht);function f0(e,t){let r=e-jt[0],n=t-jt[1];return[r*ra+n*oa,n*ra-r*oa]}var fe={start:-15.64,end:E["T26.01"]-15.64,top:E["T07.07"],edge:E["T26.02"]/2,clear:E["T26.04"]/2,opening:E["T26.05"]/2,rise:E["T26.06"],thickness:E["T26.10"],grade:E["T26.09"]/100},Cr={u:fe.edge+E["T26.03"]+E["T25.01"]/2,v:13.77,width:E["T25.01"],depth:E["T25.02"],base:fe.top-5.8},d0=fe.top-fe.thickness-E["T26.08"];function m0(e){return d0-(e+fe.edge)*fe.grade}function p0(e){let t=(e+fe.edge)/(fe.edge*2);return m0(e)+E["T26.08"]+t*(E["T26.07"]-E["T26.08"])}function Nn(e,t){return Math.abs(t)>fe.opening?-1/0:p0(e)-fe.rise*(1-Math.sqrt(Math.max(0,1-(t/fe.opening)**2)))}var pr="deck/volga-stone";function ia(e,t,r,n,o,i){if(Math.abs(e-jt[0])>29||Math.abs(t-jt[1])>42)return"ground";let[a,s]=f0(e,t),c=Math.abs(a),l=Math.min(s-fe.start,fe.end-s);if(c>=fe.edge+n||l<=-n)return"ground";let f=c+n<=fe.clear;if(l<0)return f?"ground":"wall";if(f&&(i!=="ground"||l<=.56&&Math.abs(r-fe.top)<.16))return"deck";if(i==="deck")return"wall";let u=Math.abs(s)+n,d=Nn(Math.max(-fe.edge,a-n),u);return r+o+n*fe.grade+.04<=d?"ground":"wall"}var Nr=[436.2,.5],Or=Math.atan2(Nr[1]-Gt[1],Nr[0]-Gt[0])-Math.PI/2,aa=Math.cos(Or),sa=Math.sin(Or),qr=Ie(Gt,Or)(0,E["T28.03"]),le=Ie(qr,Or),Fe=Or;function qn(e,t){let r=e-qr[0],n=t-qr[1];return[r*aa+n*sa,n*aa-r*sa]}var Do=E["T28.01"],Gr=E["T28.02"]*.5,hr=qn(...Nr)[1],h0=74,Io=le(0,h0),ca=E["T28.05"],On=E["T28.06"];function Lo(e){let t=ca*.5+.08;return Array.from({length:14},(r,n)=>{let o=n/13*Math.PI/2;return le(e*(t+(Gr-t)*Math.sin(o)),12.5*(1-Math.cos(o)))})}function Fo(e){return Array.from({length:17},(t,r)=>{let n=r/16*Math.PI*.5;return le(e*Gr*Math.cos(n),Do-19*(1-Math.sin(n)))})}var b0=[...Lo(1),...Fo(1),...Fo(-1).toReversed().slice(1),...Lo(-1).toReversed()];var g0=[qr,le(0,-4),le(15,-7),[549.7,-91.6]],y0=[-1,1].map(e=>[le(e*32,-58),le(e*31,-12),le(e*32.1,18),le(e*32.1,134),le(e*32.1,238),le(e*31,267)]);function x0(){let e=[];for(let t of[-1,1])for(let r of[0,1]){let n=1+r+ +(t>0)*2;for(let o=0;o<23;o++){let i=o%2===0,s=Math.floor(o/2)/(i?11:10),c=r?hr+8.5:i?18:10,l=r?Do-(i?18:12):hr-8.5,f=n*23+o,u=c+s*(l-c)+Math.cos(f*11.147)*1.75,d=(i?18.9:9.84)+Math.sin(f*7.1)*1.27,m=9.45+1.15*Math.sin(f*4.29);e.push({root:le(d*t,u),width:m,height:13.6+1.85*Math.cos(f*5.52),angle:f*2.39%(2*Math.PI),group:n})}}return e}var Gn=x0(),w0=E["T09.03"],v0=E["T09.02"],la=[[812,-315],[815,-333],[820,-349],[823,-365],[816,-378]],zo=la.map((e,t)=>({root:t===0?[811.87,-313.17]:t===4?[821.1,-361.7]:[814.31+1.42*(t-1),-334.54-v0*(t-1)+.234*Math.sin(t*7)],width:w0*(1+.04*Math.sin(t*8)),height:E["T09.01"]*(1-.073*Math.sin(t*9)**2),angle:t*1.21,group:0}));function ua(e,t){if(!(e<810||e>825||t<-380||t>-310))return zo[la.findIndex(([r,n])=>Math.abs(e-r)<.02&&Math.abs(t-n)<.02)]}function fa(e,t){if(e<295||e>569||t<-141||t>176)return!1;let[r,n]=qn(e,t);return Math.abs(r)<35&&n>=-8&&n<=Do+8}var Qe={from:1911,to:1912},mt=e=>Qe.from<=e&&e<Qe.to;var T0={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},da={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},Wr={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},M0={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},ma={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},E0={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},Lt={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},A0={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function Te(e,t,r,n,o=0){return{id:e,cover:t,...Qe,...r,priority:A0[t],points:n,width:o}}var jr=Te("sobornaya","square",T0,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),Wn=[jr,Te("west-yard","court",da,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),Te("school-yard","court",da,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),Te("volga","bank",ma,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),Te("kotorosl","bank",ma,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),Te("orchard","turf",Wr,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),Te("north-verge","turf",Wr,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),Te("west-verge","turf",Wr,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),Te("carriage-verge","worn",M0,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),Te("belfry-verge","turf",Wr,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),Te("lime-verge","turf",Wr,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),Te("through","foot",Lt,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),Te("cathedral","foot",Lt,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],E["T18.02"]),Te("carriage","cart",E0,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],E["T18.03"]),Te("crossing","sand",Lt,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),Te("close","foot",Lt,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),Te("school","sand",Lt,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),Te("south","foot",Lt,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),Te("bypass","foot",Lt,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),Te("riverside","foot",Lt,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],pa=E["T17.01"]*E["T17.02"],ha=Math.atan2(-18.8,35.5),k0={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},ba={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},jn=.16*.73,ga=E["T14.07"]/2+jn,Hn=[{id:"chain-road",...Qe,...k0,a:[676.5-pa*Math.cos(ha),-281.66-pa*Math.sin(ha)],b:[676.5,-281.66],spans:E["T17.01"],linked:!0},{id:"portico-south",...Qe,...ba,a:[732.98,-322.05],b:Le(-ga,16.65),spans:6,linked:!1},{id:"portico-north",...Qe,...ba,a:Le(ga,16.65),b:[749.48,-295.8],spans:5,linked:!1}],Xn={id:"pendant",...Qe,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},_o={id:"west-door",...Qe,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},ya=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],su=[...new Set([...Wn,...Hn,Xn,_o].flatMap(e=>e.sources))];var Xr=[620,-370,176,160],[Hr,Xt,xa,Yn]=Xr,Ae=2.5,R0=Math.SQRT1_2/Ae,Be=xa*Ae,Oe=Yn*Ae,Ft=Be*Oe,$n=e=>Math.min(1,Math.max(0,e)),br=e=>{let t=$n(e);return t*t*(3-2*t)},Bo=e=>Math.round(255*$n(e));function Yr(e,t){let r=Math.floor((e-Hr)*Ae),n=Math.floor((t-Xt)*Ae);return r<0||n<0||r>=Be||n>=Oe?-1:r+n*Be}function He(e,t,r,n=!1){let o=1/0,i=!1,a=e[n?e.length-1:0],s=a[0],c=a[1];for(let l=n?0:1;l<e.length;l++){let f=e[l][0],u=e[l][1],d=f-s,m=u-c,p=$n(((t-s)*d+(r-c)*m)/(d*d+m*m||1)),h=t-s-d*p,y=r-c-m*p;o=Math.min(o,h*h+y*y),n&&c>r!=u>r&&t<s+(r-c)*d/m&&(i=!i),s=f,c=u}return Math.sqrt(o)*(n&&!i?-1:1)}function Vo(e,t,r){let n=xa,o=0,i=Yn,a=0;for(let[u,d]of e)n=Math.min(n,u-Hr-t),o=Math.max(o,u-Hr+t),i=Math.min(i,d-Xt-t),a=Math.max(a,d-Xt+t);let s=Math.max(0,Math.floor(n*Ae)),c=Math.min(Be,Math.ceil(o*Ae)),l=Math.max(0,Math.floor(i*Ae)),f=Math.min(Oe,Math.ceil(a*Ae));for(let u=l;u<f;u++)for(let d=s;d<c;d++)r(d+u*Be,Hr+(d+.5)/Ae,Xt+(u+.5)/Ae)}function S0(e){let t=new Float32Array(Ft).fill(10),r=[];for(let n of e){if(n.length<3)continue;let o=Yn,i=0;for(let[,a]of n)o=Math.min(o,a-Xt),i=Math.max(i,a-Xt);for(let a=Math.max(0,Math.floor(o*Ae));a<Math.min(Oe,Math.ceil(i*Ae));a++){r.length=0;let s=Xt+(a+.5)/Ae,[c,l]=n[n.length-1];for(let[f,u]of n)l>s!=u>s&&r.push((c+(f-c)*(s-l)/(u-l)-Hr)*Ae),c=f,l=u;r.sort((f,u)=>f-u);for(let f=1;f<r.length;f+=2){let u=Math.max(0,Math.floor(r[f-1])),d=Math.min(Be,Math.ceil(r[f]));d>u&&t.fill(0,a*Be+u,a*Be+d)}}}for(let n of[1,-1]){let o=n*Be;for(let i=1;i<Oe;i++){let a=n===1?i*Be:Ft-1-i*Be;for(let s=0;s<Be;s++){let c=a+s*n,l=Math.min(t[c],t[c-o]+1/Ae);s>0&&(l=Math.min(l,t[c-n]+1/Ae,t[c-o-n]+Math.SQRT2/Ae)),s+1<Be&&(l=Math.min(l,t[c-o+n]+Math.SQRT2/Ae)),t[c]=l}}}return t}var Dt=1,P0=2;function wa(e,t){let r=new Uint8Array(Ft*4),n=new Uint8Array(Ft),o=new Uint8Array(Ft),i=new Float32Array(Ft),a=S0(e.walls);Vo(jr.points,0,(u,d,m)=>{let p=He(jr.points,d,m,!0);if(p<=0||(e.level(d,m)??0)<.35)return;let h=4*u;i[u]=.46*Math.sin(d*1.03-m*.69)+.32*Math.sin(m*1.7+d*.72)+.22*Math.cos(d*3.1+m*2.7),r[h+1]=Bo(.28+.047*i[u]),r[h+2]=255,r[h+3]=Math.round(128*br(p/8))});function s(u,d,m){r[u]=Math.round(r[u]+(d-r[u])*m)}function c(u){let{points:d,cover:m}=u;Vo(d,0,(p,h,y)=>{let g=p*4;if(!r[g+3])return;let b=He(d,h,y,!0),x=br((b+1.23*i[p])/(m==="bank"?6:3));m==="court"?s(g+1,110,x):s(g,Bo((m==="bank"?.94:m==="worn"?.58:.8)+.15*i[p]),x)})}function l({points:u,width:d},m){let p=d*.5;Vo(u,p+1.7,(h,y,g)=>{let b=h*4;if(!r[b+3])return;let x=He(u,y,g),w=p-x,T=br(.49+w*.71+.345*i[h]);if(m==="verge"){s(b,204,T);return}w>=-R0&&(o[h]=Dt),s(b,0,Math.max(T,br(.68+w*1.6)));let R=(m==="sand"?228:m==="foot"?189:158)+i[h]*13;s(b+1,R,T),m==="cart"&&(r[b+2]=Bo(x/2.5))})}for(let u of[...Wn].sort((d,m)=>d.priority-m.priority)){if(u===jr)continue;let{cover:d}=u;d==="cart"||d==="foot"||d==="sand"?l(u,d):c(u)}for(let u of e.verge)l(u,"verge");for(let u of e.ways)l(u,"sand");function f([u,d,m],p){let h=p?3.5+m:1.05+m;Vo([[u,d]],h,(y,g,b)=>{let x=Math.hypot(u-g,d-b)-m,w=y*4;if(!(x>h||!r[w+3])){if(p){let T=br(1-x/3.5);n[y]=Math.max(n[y],Bo(T)),r[w]=Math.round(r[w]*(1-T*.68)),r[w+1]=Math.round(r[w+1]*(1-T*.67)),x<.62&&(o[y]|=P0)}else x<.28&&(o[y]|=Dt);a[y]=Math.min(a[y],Math.max(0,x)*(p?.83:1.86))}})}for(let u=0;u<Ft;u++)a[u]<.51&&(o[u]=Dt);for(let u of e.stems)f(u,!0);for(let u of t)f(u,!1);for(let u=0;u<Ft;u++){let d=u*4;if(!r[d+3]){o[u]=Dt;continue}let m=a[u];m<2.1&&(r[d]=Math.round(r[d]*br(m/.93)),r[d+3]===128&&(r[d+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:r,shelter:n,blocked:o}}var Uo={"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var va={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var Ta=e=>e.map(([t,r])=>[t,r]),Yt=e=>Ta(Uo[e]),$r=[816.07,-323.04],D0=[869.8,-402.6],Kr=[[$r,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],D0]],Co=e=>Ta(va[e]),Ma=Co("R04"),Ea=Co("R06"),I0=Co("R03"),wu=Co("R01");function Aa(e,t){return t<-300&&t>-432&&e>680&&He(I0,e,t)<1.9||e>671&&e<907&&t<-24&&t>-442&&(He(Ma,e,t)<E["T08.03"]/2+.53||e>795&&t<-301&&Kr.some(r=>He(r,e,t)<(E["T09.03"]+E["T09.05"])/2))?!0:e>545&&e<813&&t<11&&t>-107&&He(Ea,e,t)<(e<721?4.7:1.75)}var z0=Uo["Z04-20"].map(([e,t])=>[e,t]),_0=(e,t)=>e>448&&e<810&&t<-470&&t>-947&&He(z0,e,t,!0)>-18;function Kn(e,t,r){return r<=.18||Math.abs(e-793)<.03&&Math.abs(t+234)<.03||Aa(e,t)||fa(e,t)||!!ua(e,t)||_0(e,t)||e>684&&e<1060&&t<-497&&t>-960||e>706&&e-t*.38>794&&e<1010&&t>-510&&r<1.6}var B0=E["T03.05"],V0=E["T03.04"]*.01,ka=`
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
  float width=mix(max(.04,slope)*${E["T36.01"].toFixed(2)},${(B0*V0).toFixed(4)},spit);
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
`;var ke=.32,La=1.7,U0=1.86,Ra=.0625,gr=8,$t=.045,Sa=Array.from({length:12},(e,t)=>{let r=ke/Math.cos(Math.PI/12);return[r*Math.cos(t*Math.PI/6),r*Math.sin(t*Math.PI/6)]}),C0=.0075;function he(e,t,r){let n=(t-e.x)/e.pitch,o=(r-e.z)/e.pitch,i=Math.floor(n),a=Math.floor(o);if(!Number.isFinite(n)||!Number.isFinite(o)||i<0||a<0||i+1>=e.width||a+1>=e.depth)return null;let s=n-i,c=o-a,l=a*e.width+i,f=e.samples;if(e.district){let d=1-c,m=f[l+e.width]*(1-Math.max(s,d))+f[l+1]*Math.min(s,d)+Math.abs(s-d)*f[l+(s>d?e.width+1:0)];return Number.isFinite(m)?m:null}let u=(1-Math.max(s,c))*f[l]+Math.min(s,c)*f[l+e.width+1]+Math.abs(s-c)*f[l+(s>c?1:e.width)];return Number.isFinite(u)?u:null}function N0(e,t,r){let n=!1,o=Number.POSITIVE_INFINITY,i=0,a=0,s=e.at(-1);for(let c of e){let l=c[0]-s[0],f=c[1]-s[1];s[1]>r!=c[1]>r&&t<s[0]+l*(r-s[1])/f&&(n=!n);let u=Math.max(0,Math.min(1,((t-s[0])*l+(r-s[1])*f)/(l*l+f*f))),d=t-(s[0]+u*l),m=r-(s[1]+u*f),p=d*d+m*m;p<o&&(o=p,i=d,a=m),s=c}return{inside:n,distance:Math.sqrt(o),dx:i,dz:a,needed:ke}}function Zn(e,t,r){if("points"in e)return N0(e.points,t,r);let[n,o,i]=e.circle,a=t-n,s=r-o,c=Math.hypot(a,s);return{inside:c<i,distance:c,dx:a,dz:s,needed:ke+i}}function q0(e){if("circle"in e){let[n,o,i]=e.circle;return[n-i,o-i,n+i,o+i]}let t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function Pa(e,t){return`${e},${t}`}function No(e,t,r){return Math.max(t,Math.min(e,r))}var It=class{grid;area;#e=new Map;constructor(t,r,n){this.grid=t,this.area=r;for(let o of n){let[i,a,s,c]=q0(o);for(let l=Math.floor((i-ke)/gr);l<=Math.floor((s+ke)/gr);l++)for(let f=Math.floor((a-ke)/gr);f<=Math.floor((c+ke)/gr);f++){let u=Pa(l,f),d=this.#e.get(u)??[];d.push(o),this.#e.set(u,d)}}}#t(t,r){return this.#e.get(Pa(Math.floor(t/gr),Math.floor(r/gr)))??[]}distanceToEdge(t,r){let[n,o,i,a]=this.area;return Math.min(t-n,r-o,i-t,a-r)-ke}support(t,r,n="highest"){if(this.distanceToEdge(t,r)<-1e-8)return"edge";let o=he(this.grid,t,r);if(o===null)return"unknown";if(this.grid.district){let i=ia(t,-r,o,ke,U0,n);if(i==="wall")return"wall";if(i==="deck")return{x:t,z:r,level:fe.top,deck:!0}}if(o<=$t)return"water";for(let[i,a]of Sa){let s=he(this.grid,t+i,r+a);if(s===null)return"unknown";if(s<=$t)return"water";if(Math.abs(s-o)>.347)return"slope"}return{x:t,z:r,level:o}}#r(t,r,n="highest"){let o=this.support(t,r,n);if(typeof o=="string")return o;for(let i of this.#t(t,r)){let a=Zn(i,t,r);if(a.inside||a.distance<a.needed-1e-7)return"wall"}return o}safe(t,r,n="highest"){let o=this.#r(t,r,n);return typeof o=="string"?null:o}#o(){let{samples:t,width:r,pitch:n}=this.grid,o=0,i=0,a=-1/0;for(let s=0;s<t.length;s++){let c=t[s];if(!Number.isFinite(c))return null;a=Math.max(a,c),s%r>0&&(o=Math.max(o,Math.abs(c-t[s-1]))),s>=r&&(i=Math.max(i,Math.abs(c-t[s-r])))}return a>$t?Math.hypot(o,i)/n:null}#n(t,r,n,o){for(let s of this.#t(t,r)){let c=Zn(s,t,r);if((c.inside&&"points"in s?-c.distance:c.distance)+n<c.needed-1e-7)return!0}let i=n*o,a=he(this.grid,t,r);if(a===null)return!1;if(a+i<=$t)return!0;for(let[s,c]of Sa){let l=he(this.grid,t+s,r+c);if(l!==null&&(l+i<=$t||Math.abs(l-a)>.347+2*i))return!0}return!1}landing(t,r,n="highest"){if(!Number.isFinite(t)||!Number.isFinite(r))return{kind:"blocked"};let o=this.#r(t,r,n);if(typeof o!="string")return{kind:"kept",foot:o};let i=this.#o(),[a,s,c,l]=this.area;if(i===null||c-a<2*ke||l-s<2*ke)return{kind:"blocked"};let f=null,u=1/0,d=(p,h)=>{let y=(p-t)**2+(h-r)**2;if(y>u+1e-10)return!1;let g=this.safe(p,h,n);return g?((!f||y<u-1e-10||Math.abs(y-u)<=1e-10&&(p<f.x||p===f.x&&h<f.z))&&(f=g,u=y),!0):!1},m=(p,h,y,g)=>{let b=No(t,p,y),x=No(r,h,g);if((b-t)**2+(x-r)**2>u+1e-10||d(b,x))return;let w=(p+y)*.5,T=(h+g)*.5,R=Math.hypot(y-p,g-h);if(!this.#n(w,T,R*.5,i)){if(d(w,T),R<=C0){d(p,h),d(y,h),d(p,g),d(y,g),d(w,x),d(b,T);return}y-p>=g-h?(t<=w&&m(p,h,w,g),m(w,h,y,g),t>w&&m(p,h,w,g)):(r<=T&&m(p,h,y,T),m(p,T,y,g),r>T&&m(p,h,y,T))}};return m(a+ke,s+ke,c-ke,l-ke),f?{kind:"moved",foot:f,reason:o}:{kind:"blocked"}}#i(t,r,n){let[o,i,a,s]=this.area,c=No(t.x+r,o+ke,a-ke),l=No(t.z+n,i+ke,s-ke),f=c!==t.x+r||l!==t.z+n?"edge":null,u;for(let m=0;m<4;m++){let p=!1;for(let h of this.#t(c,l)){let y=Zn(h,c,l);if(y.distance>=y.needed&&!y.inside)continue;if(u=h.id,f="wall",y.inside||y.distance<1e-9)return{...t,limit:f,object:u};let g=(y.needed-y.distance+1e-6)/y.distance;c+=y.dx*g,l+=y.dz*g,p=!0;break}if(!p)break}let d=this.#r(c,l,t.deck?"deck":"ground");return typeof d=="string"?{...t,limit:f??d,object:u}:Math.abs(d.level-t.level)>Ra*1.04||Math.hypot(c-t.x,l-t.z)>Math.hypot(r,n)+1e-4?{...t,limit:"slope"}:{...d,limit:f,object:u}}move(t,r,n){let o=Math.hypot(r,n);if(!Number.isFinite(o)||o>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(o/Ra)),a={...t,limit:null};for(let s=0;s<i;s++)a=this.#i(a,r/i,n/i);return a}};var Zr={west:-490,south:-1400,pitch:3.5,width:637,height:681},Ue={west:196,south:-966,east:1043,north:245},zu=E["T02.01"],Jr=Zr.width*Zr.height;function Fa(e){if(e.byteLength!==Jr*2)throw new Error("Изменилась сетка рельефа Стрелки.");let t=new DataView(e),r=new Float32Array(Jr),n=0;for(let o=0;o<r.length;o++)n=(o%Zr.width?n:0)+t.getInt16(o*2,!0)<<16>>16,r[o]=n*.001;return r}var _u=[{id:"K1",origin:[846,-543],azimuth:75,width:E["T03.01"],rise:E["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:E["T03.02"],rise:E["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:E["T03.03"],rise:E["T03.08"]}],Bu=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:E["T07.01"],apron:E["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:E["T07.02"],apron:E["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:E["T07.03"],apron:E["T07.06"]}];var Jn=[Ue.west,-Ue.north,Ue.east,-Ue.south],{west:Qr,south:O0,width:pt,height:Kt,pitch:it}=Zr,eo=O0+(Kt-1)*it;function G0(e){if(e.length!==pt*Kt)throw new Error("Неполное покрытие Стрелки.");let t=new Float32Array(e.length);for(let r=0;r<Kt;r++)t.set(e.subarray(r*pt,(r+1)*pt),(Kt-1-r)*pt);return{x:Qr,z:-eo,width:pt,depth:Kt,pitch:it,samples:t,district:!0}}function Da(e,t,r,n){let o=[];for(let i=0;i<t;i++){let a=e+i*it;(i===t-1||i%4===0||a>=r-21&&a<=n+21)&&o.push(i)}return o}function Qn(e,t,r,n){let o=new Map;return e.filter(i=>{if(i.actor!==void 0||!i.offset&&n)return!0;let a=o.get(i.offset);if(!a){a={count:0,min:0,max:0},o.set(i.offset,a);for(let s=i.offset;s<i.offset+i.count;s++){let c=s*8,l=t[c],f=t[c+2];if(l>=92&&l<=1736&&f>=-467&&f<=1274){let d=he(r,l,f);if(d!==null){if(Kn(l,-f,d))continue;let m=n&&he(n,l,f),p=t[c+1]-(m??d),h=d+Math.min(.48,Math.max(-.25,p))-t[c+1];t[c+1]+=h,a.min=Math.min(a.min,h),a.max=Math.max(a.max,h)}}let u=8*(i.offset+a.count++);u!==c&&t.copyWithin(u,c,c+8)}}return i.count=a.count,i.box[1]+=a.min,i.box[4]+=a.max,a.count>0})}function Ia(e,t,r){let n=G0(r),o=e.heights;e.heights=n,e.bounds=[...Jn],e.lightRect=[Ue.west-44,-Ue.north-44,Ue.east-Ue.west+88,Ue.north-Ue.south+88],e.draws=e.draws.filter(f=>f.pass!=="land");let i=Da(Qr,pt,Ue.west,Ue.east),a=Da(-eo,Kt,-Ue.north,-Ue.south),s=i.length,c=n.samples;return e.draws=Qn(e.draws,t,n,o),e.barriers=e.barriers.filter(f=>{if(!("circle"in f))return!0;let[u,d]=f.circle;return!Kn(u,-d,he(n,u,d)??0)}),{vertices:s*a.length,indices:(s-1)*(a.length-1)*6,write({xyz:f,paint:u,normals:d,indices:m},p,h){for(let b=0;b<a.length;b++)for(let x=0;x<s;x++){let w=i[x],T=a[b],R=w+T*pt,P=p+x+b*s;f[3*P]=Qr+w*it,f[3*P+1]=c[R],f[3*P+2]=-eo+T*it;let k=c[R-+(w>0)]-c[R+ +(w<pt-1)],z=c[R-(T?pt:0)]-c[R+(T<Kt-1?pt:0)],L=127/Math.hypot(k,2*it,z);d[4*P]=Math.round(k*L),d[4*P+1]=Math.round(2*it*L),d[4*P+2]=Math.round(z*L),u.fill(255,4*P,4*P+4)}let y=[],g=h;for(let b=0;b<a.length-1;b+=16)for(let x=0;x<s-1;x+=16){let w=Math.min(x+16,s-1),T=Math.min(b+16,a.length-1),R=1/0,P=-1/0,k=g;for(let z=b;z<T;z++)for(let L=x;L<w;L++){let A=p+L+z*s,_=f[3*A+1],V=f[3*(A+s)+1],C=f[3*(A+1)+1],W=f[3*(A+s+1)+1],I=Math.max(_,C,V,W);I<-.032||(P=Math.max(P,I),R=Math.min(R,_,C,V,W),m[g++]=A,m[g++]=A+s,m[g++]=A+1,m[g++]=A+1,m[g++]=A+s,m[g++]=A+s+1)}g!==k&&y.push({pass:"land",start:k,length:g-k,count:1,offset:0,box:[Qr+i[x]*it,R,-eo+a[b]*it,Qr+i[w]*it,P,-eo+a[T]*it]})}return y}}}var Re=Math.PI/180,yr=.115,xr=1500,wr=Math.tan(60*Re/2);function za(e,t){let{x:r,y:n,z:o,yaw:i,pitch:a}=e,s=Math.cos(i),c=Math.sin(i),l=Math.cos(a),f=Math.sin(a),u=[c*l,f,-s*l],d=[s,0,c],m=[-c*f,l,s*f],p=new Float32Array(16);for(let h=0;h<3;h++)p[h*4]=d[h]/(wr*t),p[h*4+1]=m[h]/wr,p[h*4+2]=u[h]*(xr+yr)/(xr-yr),p[h*4+3]=u[h],d[h]*=wr*t,m[h]*=wr;return p[14]=-2*yr*xr/(xr-yr),{eye:[r,n,o],right:d,up:m,forward:u,clip:p}}function Jt(e,t){let r=t.clip,n=t.eye;for(let o=0;o<3;o++)for(let i=-1;i<=1;i+=2){let a=r[3]+i*r[o],s=r[7]+i*r[4+o],c=r[11]+i*r[8+o];if((e[a>0?3:0]-n[0])*a+(e[s>0?4:1]-n[1])*s+(e[c>0?5:2]-n[2])*c+i*r[12+o]<-.05)return!1}return!0}function Zt(e,t){let r=Math.max(e[0]-t[0],0,t[0]-e[3]),n=Math.max(e[2]-t[2],0,t[2]-e[5]);return r*r+n*n}function W0(e,t,[r,n,o,i,a,s]){let c=o-r,l=i-n,f=c*c+l*l,u=(t[2]-n)*c-(t[0]-r)*l;if(u*u<.4**2*f)return!1;for(let d=0;d<4;d++){let m=e[d&1?3:0],p=e[d&2?5:2],h=(p-n)*c-(m-r)*l;if(u*h>=0)return!1;let y=u/(u-h),g=(t[0]+y*(m-t[0])-r)*c+(t[2]+y*(p-t[2])-n)*l;if(g<=0||g>=f||t[1]+y*(e[1]-t[1])<=a||t[1]+y*(e[4]-t[1])>=s)return!1}return!0}var Qt={width:768,height:432};function _a(e,t,r=[]){let n={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let o of e){let[i,a,s,c,l,f]=o.box;o.pass==="masonry"&&a<0&&l>0&&Jt([i,-l,s,c,0,f],t)&&n.mirror.push(o),!(o.pass==="meadow"&&Zt(o.box,t.eye)>54**2)&&(o.pass==="sky"||Jt(o.box,t)&&!r.some(u=>W0(o.box,t.eye,u)))&&n[o.pass].push(o)}n.water.length||(n.mirror.length=0);for(let o of Object.values(n))o.sort((i,a)=>Zt(i.box,t.eye)-Zt(a.box,t.eye));return n}var Oo={x:775,z:379,yaw:-52*Re,pitch:8.5*Re};function Go(e){let t=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...Oo,yaw:Oo.yaw+t*18*Re,pitch:Oo.pitch-t*4*Re}}var Wo=2.16,j0=5,ei=.24,oo=.0021,to=83*Re;function qo(e,t,r,n,o){return Number(e.has(t)||n!==void 0&&e.has(n))-Number(e.has(r)||o!==void 0&&e.has(o))}function Va(e){return{straight:qo(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:qo(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:qo(e,"KeyL","KeyJ"),tilt:qo(e,"KeyI","KeyK")}}function Ba(e){return Math.max(-to,Math.min(to,e))}var ro=class{year;ground;#e;#t;#r;#o=null;#n;constructor(t,r=Oo){this.ground=new It(t.heights,t.bounds,t.barriers);let n=this.ground.safe(r.x,r.z,r.deck===!1?"ground":"highest");if(!n||!Number.isFinite(r.yaw)||!Number.isFinite(r.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=t.year,this.#e=n,this.#t=r.yaw,this.#r=Ba(r.pitch)}get pose(){let{x:t,z:r,level:n}=this.#e;return{x:t,z:r,y:n+La,yaw:this.#t,pitch:this.#r}}get onBridge(){return this.#e.deck===!0}get limit(){return this.#o}get obstacle(){return this.#n}get notice(){let{x:t,z:r}=this.#e;return this.ground.distanceToEdge(t,r)<2.1?"Здесь заканчивается доступный участок":this.#o==="water"?"Здесь начинается вода":this.#o==="unknown"?"Нет данных о рельефе":this.#o==="slope"?"Здесь слишком крутой склон":""}look(t,r){if(!Number.isFinite(t)||!Number.isFinite(r))return;let n=this.#t+t;this.#t=Math.atan2(Math.sin(n),Math.cos(n)),this.#r=Ba(this.#r+r)}step(t,r,n="walk"){if(!Number.isFinite(r)||r<=0)return;let{side:o,straight:i,turn:a,tilt:s}=t,c=Math.min(r,ei);if((a||s)&&this.look(a*c*1.52,s*c*1.28),!o&&!i)return;let l=c*(n==="run"?j0:Wo)/Math.max(1,Math.hypot(o,i)),f=Math.sin(this.#t),u=Math.cos(this.#t),d=this.ground.move(this.#e,(f*i+u*o)*l,(-u*i+f*o)*l);this.#e=d,this.#o=d.limit,this.#n=d.object}};function Ua(e,t){let n=new It(e.heights,e.bounds,e.barriers).landing(t.x,t.z,t.deck===!1?"ground":"highest");if(n.kind==="blocked")return n;let{x:o,z:i}=n.foot,a=new ro(e,{x:o,z:i,yaw:t.yaw,pitch:t.pitch,deck:!!n.foot.deck});return{...n,world:a}}var Ca="yaroslavl-walk:strelka";function Na(e,t){return`terrain/${e.calendar[t].terrain}`}function qa(e,t){if(!e||typeof e!="object"||Array.isArray(e))return!1;let r=e,n=Dn(r.world,r.catalogue)&&!!t.sites,o=!!t.gardens&&r.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&r.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",i=!n&&!o&&qt(r.year,t)&&mt(r.year),[a,s,c,l]=n?[628,205,944,382]:i?Jn:t.zone.bounds,f=(u,d,m)=>typeof u=="number"&&Number.isFinite(u)&&u>=d&&u<=m;return Object.keys(r).length===13&&r.version===1&&(n||o||r.world===t.world&&r.catalogue===t.catalogue)&&r.zone===t.zone.name&&r.coordinates===1&&r.axes===t.zone.axes&&qt(r.year,t)&&(!n||![1902,1919,2014].includes(r.year))&&(r.support===Na(t,r.year)||i&&r.support===pr)&&f(r.x,a,c)&&f(r.z,s,l)&&f(r.level,-100,1e3)&&f(r.yaw,-Math.PI,Math.PI)&&f(r.pitch,-to,to)}function H0(e,t){let{x:r,z:n,yaw:o,pitch:i}=e.pose,a=e.ground.safe(r,n,e.onBridge?"deck":"ground");if(!a)throw new Error("Позиция не подтверждена.");let s={version:1,world:t.world,catalogue:t.catalogue,zone:t.zone.name,coordinates:1,axes:t.zone.axes,year:e.year,x:r,z:n,support:a.deck?pr:Na(t,e.year),level:a.level,yaw:o,pitch:i};if(!qa(s,t))throw new Error("Недопустимая позиция.");return s}function Ho(e,t){if(t.year!==e.year)return!1;let r=e.support===pr,n=t.ground.safe(e.x,e.z,r?"deck":"ground");return n!==null&&!!n.deck===r&&Math.abs(n.level-e.level)<1e-5}var jo=class{#e;#t;#r;#o=!1;constructor(t,r=()=>window.localStorage){this.#e=r,this.#t=t}read(){if(this.#o)return{kind:"unavailable"};let t;try{t=this.#e().getItem(Ca)}catch{return this.#o=!0,{kind:"unavailable"}}if(t===null)return{kind:"empty"};if(!t||t.length>2048)return{kind:"invalid"};try{let r=JSON.parse(t);return qa(r,this.#t)?(this.#r=t,{kind:"candidate",data:r}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(t){if(this.#o)return!1;let r=JSON.stringify(H0(t,this.#t));if(r===this.#r)return!0;try{return this.#e().setItem(Ca,r),this.#r=r,!0}catch{return this.#o=!0,!1}}};function X0(e,t,r){let n=Math.hypot(e,t),o=Math.min(n,r),i=Math.max(0,(o/r-.13)/(1-.13)),a=n>0?1/n:0;return{x:o*e*a,y:o*t*a,side:i*e*a,straight:-i*t*a}}var ti={x:0,y:0,side:0,straight:0},ri=class{#e;#t;#r=1;#o=ti;get ids(){return[this.#t,this.#e].flatMap(t=>t?[t.id]:[])}get steering(){return this.#o}get stick(){return this.#e}begin(t,r,n){if(this.ids.includes(t.id))return!1;if(t.x<r*.5){if(this.#e||n.radius<=0)return!1;let o=Math.hypot(t.x-n.x,t.y-n.y)<=n.radius*1.64;this.#e=o?{id:t.id,x:n.x,y:n.y}:t,this.#r=n.radius,this.move(t)}else{if(this.#t)return!1;this.#t=t}return!0}move(t){if(this.#e?.id===t.id&&(this.#o=X0(t.x-this.#e.x,t.y-this.#e.y,this.#r)),this.#t?.id!==t.id)return;let r=t.x-this.#t.x,n=t.y-this.#t.y;if(!(Math.hypot(r,n)<.45))return this.#t=t,{dx:r,dy:n}}end(t){this.#e?.id===t&&(this.#o=ti,this.#e=void 0),this.#t?.id===t&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#o=ti}};function Oa(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function Ga(e,t,r){let n=new ri,o=t.querySelector(".thumb");if(!o)throw new Error("Не найден джойстик.");let i=()=>{let{x:f,y:u}=n.steering;o.style.transform=`translate(${f}px, ${u}px)`,t.toggleAttribute("data-held",!!n.stick),n.stick||t.style.removeProperty("transform")};function a(f){document.body.dataset.touch="true";let u=t.getBoundingClientRect(),d=u.x+u.width/2,m=u.y+u.height/2;if(n.begin(Oa(f),e.clientWidth,{x:d,y:m,radius:u.width*.31})){if(n.stick?.id===f.pointerId){let p=n.stick;t.style.transform=`translate(${p.x-d}px,${p.y-m}px)`,i()}e.setPointerCapture(f.pointerId)}}function s(f){let u=n.move(Oa(f));if(u){let d=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));r(u.dx*d,-u.dy*d*.82)}else n.stick?.id===f.pointerId&&i()}function c(f){let u=n.stick?.id===f.pointerId;n.end(f.pointerId),u&&i()}function l(){let f=n.ids;n.clear(),i();for(let u of f)e.hasPointerCapture(u)&&e.releasePointerCapture(u)}return{begin:a,move:s,end:c,clear:l,axes:()=>n.steering}}var Y0=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function Wa(e,t,r,n){let o=new Set,i=new Set,a=!1,s=()=>a||i.size>0;function c(){r.setAttribute("aria-pressed",String(s()))}r.addEventListener("click",()=>{n.active()&&(a=!a,c())});let l=null,f=!1,u=!1,d=null,m=Ga(e,t,(b,x)=>{let w=n.active();w&&(w.look(b,x),f=!0,n.hint(""))}),p=()=>{o.clear(),i.clear(),c(),m.clear(),l&&e.hasPointerCapture(l.id)&&e.releasePointerCapture(l.id),l=null,d=null,f=!1,u=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",b=>{if(!(!n.active()||b.metaKey||b.ctrlKey||b.altKey)){if(b.code==="Escape"||b.code==="KeyP"){b.preventDefault(),n.pause();return}if(b.code==="KeyM"&&!b.repeat){b.preventDefault(),n.map();return}if(b.code==="ShiftLeft"||b.code==="ShiftRight"){if(b.repeat)return;i.add(b.code),c()}else Y0.has(b.code)&&(b.preventDefault(),b.repeat||o.add(b.code))}}),document.addEventListener("keyup",b=>{o.delete(b.code),i.delete(b.code)&&c()}),window.addEventListener("blur",n.pause),screen.orientation?.addEventListener("change",p),matchMedia("(orientation: portrait)").addEventListener("change",p),window.addEventListener("pagehide",n.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&n.pause()}),e.addEventListener("touchstart",b=>{b.cancelable&&n.active()&&b.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",b=>{if(!(!n.active()||b.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),b.pointerType==="touch"){m.begin(b),n.hint("");return}e.setPointerCapture(b.pointerId),l={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!1}}});let h=()=>{n.active()&&n.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",b=>{if(b.pointerType==="touch"){m.end(b);return}if(!l||l.id!==b.pointerId)return;let x=!l.moved;if(l=null,!n.active()||!x||b.pointerType!=="mouse")return;if(!e.requestPointerLock){h();return}let w={x:b.clientX,y:b.clientY};d=w;let T=()=>{d===w&&(d=null,h())};try{e.requestPointerLock()?.catch(T)}catch{T()}});function y(b){b.pointerType==="touch"?m.end(b):l?.id===b.pointerId&&(l=null)}e.addEventListener("pointercancel",y),e.addEventListener("lostpointercapture",y),document.addEventListener("pointerlockerror",()=>{d&&(d=null,h())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!n.active()||!d){document.exitPointerLock();return}u=!0,l=null,n.hint("")}else u&&(u=!1,n.pause())}),document.addEventListener("mousemove",b=>{let x=n.active();if(x&&document.pointerLockElement===e&&u){if(!b.movementX&&!b.movementY)return;if(d){let{x:w,y:T}=d;if(d=null,b.movementX===-w&&b.movementY===-T)return}x.look(b.movementX*oo,-b.movementY*oo),f=!0}}),e.addEventListener("pointermove",b=>{let x=n.active();if(b.pointerType==="touch"){x&&m.move(b);return}if(!x||!l||l.id!==b.pointerId||document.pointerLockElement===e)return;let w=b.clientX-l.x,T=b.clientY-l.y;!l.moved&&Math.hypot(w,T)<3||(x.look(w*oo,-T*oo),l={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!0},f=!0,n.hint(""))});function g(b,x){let w=Va(o),{side:T,straight:R}=m.axes();w.side+=T,w.straight+=R;let P=(w.side||w.straight)&&s()?"run":"walk";b.step(w,x,P);let k=f||o.size>0||T!==0||R!==0;return f=!1,{moving:k,gait:P}}return{advance:g,clear:p}}var ja="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",$0={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},no=[.125,.16,.17],Xo=[.718,.686,.621],Ha=[.71,.535,.248],oi=[.252,.145,.082];function K0(e){let t=[.861,.831,.736],r=14.866-.59;e.box([0,13.016,r],[18.2,.548,.928],t);for(let n of[r-.456,r+.456])e.box([0,13.291,n],[18.26,.105,.061],Xo);for(let[n,o]of[...ja].entries()){if(o===" ")continue;let i=(ja.length-1-2*n)*.302,a=s=>[i+(.5-Number(s[0])/5)*.352,13.329,r-.277+Number(s[1])*.083];for(let s of $0[o].split("|")){let c=s.split(" ").map(a);for(let l=1;l<c.length;l++)e.tube(c[l-1],c[l],.033,.033,[.246,.188,.107],M.iron,5)}}}var et={back:9.9,depth:1.36,halfWidth:1.46};function ni(e){let t=new J,{back:r,depth:n,halfWidth:o}=et,i=E["T14.05"],a=E["T14.06"];for(let c=0;c<i;c++){let l=n-c*.242,f=(c+1)*a,u=2*(o-.042*c);t.box([0,r+l/2-.035,f-.117],[u,l,.19],S(Xo,.84+.034*c)),t.box([0,r+l/2,f-.018],[u+.025,l,.036],Xo)}for(let c of[-1,1]){let l=c*.547;if(t.box([l,r+.04,1.52],[1.08,.12,1.91],oi,M.wood),t.box([c*1.14,r+.1,1.51],[.14,.2,2.025],Xo),!!e){for(let f of[1.01,1.91])t.box([l,r+.119,f],[.85,.052,.654],S(oi,1.58),M.wood),t.box([l,r+.146,f],[.74,.039,.546],S(oi,.75),M.wood);t.box([c*.102,r+.141,1.464],[.071,.048,.29],Ha,M.iron),t.tube([c*.102,r+.16,1.464],[c*.102,r+.26,1.464],.035,.059,Ha,M.iron)}}let s=r+E["T14.04"];for(let c of[-1,1]){let l=c*1.676;t.quad([0,r-.08,3.126],[l,r-.08,2.708],[l,s,2.708],[0,s,3.126],no,M.iron),t.tube([l,r,2.718],[l,s,2.718],.073,.073,no,M.iron),t.tube([l,s,2.718],[0,s,3.135],.056,.056,S(no,1.52),M.iron),t.tube([c*1.369,r+.01,2.065],[c*1.369,s-.16,2.687],.04,.04,no,M.iron)}return t.triangle([-1.66,s-.04,2.717],[0,s-.04,3.126],[1.66,s-.04,2.717],S(no,1.31),M.iron),e&&K0(t),t}var be=[.135,.151,.143],we=[.269,.246,.193],tt=[.727,.687,.589],Xa=[.804,.772,.673],er=[.232,.155,.106],{wood:vr,glass:Yo}=M,K=M.iron,$o=1.029,Ko=.815,Tr={reach:.92,level:5.15,angle:1.139};function ii(e){let t=new J;if(!e)return t.turn(0,0,[[-.14,.161,tt],[.9,.13,tt],[$o,0,be]],6),t;t.turn(0,0,[[-.14,.175,tt],[.085,.175,S(tt,.6)],[.124,.16,tt],[.16,.158,S(tt,.86)],[.187,.142,Xa],[.763,.137,tt],[.773,.14,we,K],[.86,.14,be,K],[.87,.137,we,K],[.92,.137,Xa],[.938,.149,be,K],[.971,.149,we,K],[1.016,.057,be,K],[$o,0,we,K]],8);for(let r of[-1,1])t.tube([r*.11,0,Ko],[r*.175,0,Ko],.029,.025,be,K,6);return t}function Ya(){let e=new J,t=(r,n)=>{let o=r*Math.PI/6,i=n*Math.PI/2+.785,a=.0096*Math.cos(i);return[(.064+a)*Math.cos(o),.0096*Math.sin(i),(.03+a)*Math.sin(o)]};for(let r=0;r<12;r++)for(let n=0;n<4;n++)e.quad(t(r,n),t(r,n+1),t(r+1,n+1),t(r+1,n),be,K);return e}function $a(){let e=new J;return e.tube([-.51,0,0],[.51,0,0],.017,.017,be,K,5),e}function Ka(){let e=new J;e.turn(0,0,[[-.18,.18,be],[.14,.18,be],[.21,.12,we],[.65,.105,be],[.71,.077,we],[2.95,.048,be],[3.22,.164,be]]),e.turn(0,0,[[3.19,.25,be],[3.25,.25,we],[3.68,.301,[.695,.72,.69],Yo],[3.692,.347,be],[3.742,.34,we],[3.938,.076,be],[4.032,0,we]],4);for(let t of[-1,1])for(let r of[-1,1])e.tube([.175*t,.175*r,3.239],[.217*t,.217*r,3.68],.022,.025,be,K,4);return e}function ai(e){let t=new J;t.turn(0,0,[[-.19,.166,er],[.13,.16,be,K],[.23,.116,we,K],[5.7,.079,er,vr],[5.82,.095,be,K],[5.85,0,we,K]],e?10:6);let r=Tr.reach,n=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[r,0,5.89],[r,0,5.49]],o=(a,s)=>{for(let c=1;c<a.length;c++)t.tube(a[c-1],a[c],s,s,be,K,6)};if(o(n,.029),e){o([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),o([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let a of[.48,.63,2.1,5.13,5.64])t.tube([0,0,a],[0,0,a+.073],.135-a*.007,.135-a*.007,be,K,10)}let i=[.71,.737,.69];return t.turn(r,0,[[4.91,0,be],[4.964,.088,we,K],[5.044,.182,i,Yo],[5.171,.206,i,Yo],[5.271,.157,i,Yo],[5.288,.237,be,K],[5.326,.24,we,K],[5.379,.115,be,K],[5.485,.09,be,K],[5.516,0,we,K]],e?12:6),t}function Z0(e,t){let i=[.74,.695,.566],a=[.225,.231,.229],s=(c,l)=>{let f=c/8,u=Math.max(0,1-f*f*13);return[l,1.527*f,4.12+.032+.39*(1-f*f)+.19*u-.08*(-1.128-l)]};e.box([-1.128,0,4.12],[.103,3.292,.102],i,K);for(let c=-8;c<8;c++){let l=s(c,-1.128),f=s(c+1,-1.128);e.quad(l,s(c,0),s(c+1,0),f,a,K),e.tube(l,f,.043,.043,i,K,6),t&&c%3===0&&e.tube(l,s(c,0),.015,.015,we,K,4)}for(let c of[-1,1]){let l=c*1.29;if(e.box([-.55,l,4.12],[1.1,.106,.094],we,K),e.box([-1.034,l,.633],[.214,.214,.59],tt),e.tube([-1.034,l,.9],[-1.034,l,4.12],.07,.054,i,K,8),e.tube([-1.034,l,3.54],[-1.034,.66*l,4.12],.028,.028,i,K,6),e.tube([-1.034,l,3.54],[-.63,l,4.12],.028,.028,we,K,6),!!t){for(let f of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,l,[[f-.058,.059,we],[f,.112,we,K],[f+.038,.106,i,K],[f+.075,.052,we,K]],8);for(let[f,u,d]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=p=>{let h=p*Math.PI/6,y=d*(1.385-.069*p);return[-1.128,c*(f+y*Math.sin(h)),u-y*Math.cos(h)]};for(let p=0;p<15;p++)e.tube(m(p),m(p+1),.019,.019,i,K,4)}e.tube([-1.128,0,4.12],[-1.128,c*.398,4.47],.025,.025,i,K,5),e.tube([-1.128,c*.42,4.14],[-1.128,c*1.1,4.332],.02,.02,i,K,5)}}if(t){for(let c=-10;c<=10;c++)e.tube([-1.128,c*.115,4.084],[-1.128,c*.115,3.971],.043,.01,i,K,4);e.turn(-1.128,0,[[4.68,.061,we],[4.776,.077,i,K],[4.887,0,i,K]],8)}}function si(e){let t=new J;for(let r=0;r<5;r++){let n=E["T16.09"]-.245*r,o=3.37-.115*r,i=E["T16.08"]*(r+1)/5;t.box([-.5*n+.05,0,i-.13],[n,o,.2],S(tt,.81+r*.04)),t.box([-.5*n,0,i-.017],[n,o+.04,.034],tt)}t.box([-.194,0,1.786],[.298,2.2,2.82],S(er,.57),vr),t.box([-.275,0,3.251],[.316,2.378,.201],S(tt,.77));for(let r of[-1,1]){let n=r*1.134;t.box([-.237,n,1.785],[.346,.224,2.81],S(tt,.9));let o=r*.508;if(t.box([-.371,o,1.765],[.055,.979,2.705],S(er,1.31),vr),!e)continue;for(let[a,s]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,o,a],[.031,.779,s],S(er,.79),vr),t.box([-.421,o,a],[.031,.715,s-.061],S(er,1.6),vr),t.box([-.441,o,a],[.031,.602,s-.141],S(er,1.23),vr);let i=[.689,.512,.266];for(let a of[1.374,1.588])t.tube([-.403,r*.092,a],[-.518,r*.092,a],.038,.033,i,K);t.tube([-.518,r*.092,1.35],[-.518,r*.092,1.613],.026,.026,i,K)}return Z0(t,e),t}var Zo={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};function wt(e,t,r=[1,1,1],n=1,o=0){return{point:e,yaw:t,size:r,tint:n,pitch:o}}var Za=E["T17.03"]/$o;function Q0(e,t,r,n){let o=t[0]-e[0],i=t[1]-e[1],a=Math.hypot(o,i),s=E["T17.04"]+.012*Math.sin(n*2.4),c=f=>[e[0]+f*o,e[1]+f*i,e[2]+Ko*Za+(t[2]-e[2])*f-4*s*f*(1-f)];function l(f,u){let d=[];for(let m=0;m<f;m++){let p=(m+.5)/f,h=(t[2]-e[2]+4*s*(2*p-1))/f,y=Math.atan2(h,a/f),g=Math.hypot(a/f,h),b=u?g/.102:g;d.push(wt(c(p),r,[b,1,1],u&&m%2?-1:1,y))}return d}return{centre:c(.5),links:l(Math.round(a/.102),!0),line:l(10,!1)}}function io(e,[t,r]){let n=e(t,r);if(n===null||!Number.isFinite(n)||n<.35)throw new Error("Unsupported square fixture");return[t,r,n]}function Ja(e,t=!1){let r=[],n=[],o=[],i=[];for(let{a:V,b:C,spans:W,linked:I}of Hn){let H=Math.atan2(C[1]-V[1],C[0]-V[0]),j;for(let oe=0;oe<=W;oe++){let Z=V[0]+(C[0]-V[0])*oe/W,U=V[1]+(C[1]-V[1])*oe/W,Q=io(e,[Z,U]),ae=I?1:.73;o.push(wt(Q,H,[ae,ae,I?Za:ae],.91+.12*(oe*7%11)/10)),I&&j&&i.push(Q0(j,Q,H,oe-1)),j=Q,n.push([Z,U,.17*ae]),I||r.push({host:"school",edge:[Z,U,Z,U,jn]})}I&&r.push({host:"cathedral",edge:[...V,...C,.16]})}let a=wt(io(e,Xn.at),Tr.angle),[s,c,l]=a.point;r.push({host:"tower",edge:[s,c,s,c,.16]}),n.push([s,c,.18]);let f={type:"pendant",x:s+Tr.reach*Math.cos(a.yaw),y:c+Tr.reach*Math.sin(a.yaw),z:l+Tr.level},u=wt(io(e,_o.at),_o.angle),d=Math.cos(u.yaw),m=Math.sin(u.yaw),p=(V,C)=>[u.point[0]-C*d-V*m,u.point[1]-C*m+V*d],h=E["T16.09"],y=[p(-1.72,0),p(-1.72,h),p(1.72,h),p(1.72,0)],g=h/2;r.push({host:"cathedral",edge:[...p(-1.72+g,g),...p(1.72-g,g),g]});let[b,x]=Zo.lamp;function w([V,C]){if(t)return n.push([V,C,.18]),r.push({host:"school",edge:[V,C,V,C,.15]}),wt(io(e,[V,C]),.33,[1,1,E["T14.09"]/4.032])}let T=w([b,x]),R=w(ea),P=io(e,Le(0,et.back)),k=wt([Ur.east,Ur.north,P[2]],Ur.angle),z=et.depth/2,L=et.halfWidth-z,A=et.back+z;r.push({host:"school",edge:[...Le(-L,A),...Le(L,A),z]});let _=[Le(-et.halfWidth,et.back),Le(et.halfWidth,et.back),Le(et.halfWidth,A+z),Le(-et.halfWidth,A+z)];return{posts:o,spans:i,pole:a,portal:u,steps:y,emitter:f,feet:n,barriers:r,lamp:T,opposite:R,door:k,treads:_}}function ci(e){if(e!=="#sobornaya-1911")return;let[,t,r,n,o,i]=ya;return{name:t,year:Qe.from,view:{x:r,z:-n,yaw:o*Re,pitch:-i*Re}}}function el(e,[t,r,n,o,i]){let a=Math.atan2(o-r,n-t),s=Math.cos(a)*i,c=Math.sin(a)*i;return{id:e,points:[[t-s-c,-r+c-s],[n+s-c,-o-c-s],[n+s+c,-o-c+s],[t-s+c,-r+c+s]]}}function Qa(e,t,r){let n=t.calendar[e.year],o=t.sites?.["demidov-law"];if(!mt(e.year)||!o||!n.strelka?.includes("demidov-law")||n.landmark?.key!=="usp-19"||n.belfry?.key!=="bell-19")return;let i={school:o.id,cathedral:n.landmark.id,tower:n.belfry.id};if(!Object.values(i).every(f=>e.barriers.some(u=>u.id===f)))return;let a=(f,u)=>he(e.heights,f,-u),s=Ja(a,!0),c={level:a,stems:[],walls:[s.steps,s.treads],ways:[],verge:[]};for(let f of e.barriers)if("circle"in f){let[u,d,m]=f.circle;c.stems.push([u,-d,m])}else c.walls.push(f.points.map(([u,d])=>[u,-d]));for(let f of Zo.ways){let u={width:f.width,points:f.points.map(([d,m])=>[d,m])};(f.cover==="verge"?c.verge:c.ways).push(u)}let l=wa(c,s.feet);return{fixtures:s,field:l,terrain:{level:a,stems:c.stems},surveyed:e.barriers,previous:r,barriers:s.barriers.map(({host:f,edge:u})=>el(i[f],u))}}var tl=new TextDecoder("utf-8",{fatal:!0});function zt(e){try{return JSON.parse(tl.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function vt(e,t,r){let n={asset:r,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new de("SIZE","integrity",n);let o=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new de("CRYPTO","integrity",n)})):(void 0)(new Uint8Array(e));if(Array.from(o,a=>a.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new de("HASH","integrity",n);return e}async function ao(e,t){let r=new Uint8Array(t),n=e.getReader(),o=0;try{for(;;){let i=await n.read();if(i.done)break;if(o+i.value.byteLength>t)throw await n.cancel(),new de("SIZE","integrity",{bytes:o+i.value.byteLength});r.set(i.value,o),o+=i.value.byteLength}}finally{n.releaseLock()}return o===t?r.buffer:r.slice(0,o).buffer}async function Mr(e,t){return ao(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var li=[245,-474,710,684],es=2,[jf,Hf,rl,ol]=li,so=rl*es,co=ol*es+Oe,lo=4*so*(co-Oe);var Xf=[[729,-252],[740,-249],[756,-256],Le(50,19),Le(50,4),[790,-269],[797.2,-270]],Yf=Yt("Z06-R3"),nl=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],$f=[[Le(36,-14),[794.8,-298.9],[802,-300.5]],[Le(21,-14),[790,-313.4],[798,-320]],[Le(0,-14),[780,-331.24],[790,-340]],[nl[2],[793,-396],[811.8,-409]]],il=[...Yt("Z04-R2")];il[0]=[459.3,-291.1];var ui={resurrection:E["T33.01"],"proboi-19":E["T33.02"],elijah:E["T33.03"],rubleny:E["T10.03"],spas:null,chrysostom:null,"tikhon-19":E["T23.03"]};function ts(e,t,r){let n=Object.keys(ui);D(Array.isArray(e)&&e.length===n.length,"силуэты храмов");let o=[],i=new Set;for(let[a,s]of n.entries()){let c=e[a];D(c&&typeof c=="object"&&"key"in c&&c.key===s&&"id"in c&&"angle"in c&&"centre"in c&&"length"in c&&"floor"in c,"ориентир");let{id:l,centre:f,angle:u,floor:d,length:m}=c;D(typeof l=="number"&&Number.isSafeInteger(l)&&l>0&&l<1e5&&!i.has(l)&&Array.isArray(f)&&f.length===2&&f.every(Number.isFinite)&&f[0]>180&&f[0]<850&&Math.abs(f[1])<400&&typeof u=="number"&&Number.isFinite(u)&&Math.abs(u)<7&&typeof d=="number"&&d>1&&d<36&&typeof m=="number"&&Number.isSafeInteger(m)&&m>40&&m<=6e5&&r+m<=t.byteLength,"привязка ориентира"),i.add(l),o.push({key:s,id:l,centre:[f[0],f[1]],angle:u,floor:d,data:t.slice(r,r+m)}),r+=m}return D(r===t.byteLength,"окончание данных храмов"),o}function al(e){let t=Jr*2;D(e.byteLength>t+lo,"покрытия Стрелки");let r=new Uint8Array(e,t,lo),n=t+lo;D(e.byteLength>n+4,"длина описания Стрелки");let o=new DataView(e).getUint32(n,!0),i=n+4+o;D(o>0&&o<1024*1024&&i<e.byteLength,"описание Стрелки");let a=zt(e.slice(n+4,i));D(a&&typeof a=="object"&&"version"in a&&a.version===8&&"skyline"in a&&"linden"in a&&"members"in a&&"retired"in a&&"barriers"in a,"план Стрелки");let s=new Map;D(a.members&&typeof a.members=="object"&&!Array.isArray(a.members),"ключи Стрелки");let c=new Set,l=p=>{D(Array.isArray(p)&&p.length===3&&p.every(Number.isSafeInteger),"интервал Стрелки");let[h,y,g]=p;return D(h>0&&h<1e5&&!c.has(h)&&y>=0&&g>y&&g<=16777216&&y%3===0&&g%3===0,"привязка Стрелки"),c.add(h),[h,y,g]};for(let[p,h]of Object.entries(a.members))D(/^[a-z][a-z0-9-]{0,85}$/.test(p),"ключ Стрелки"),s.set(p,l(h));D(Array.isArray(a.retired),"замены Стрелки");let f=a.retired.map(l),u=0;for(let[,p,h]of[...s.values(),...f].sort((y,g)=>y[1]-g[1]))D(p>=u,"пересечение интервалов Стрелки"),u=h;let{barriers:d,linden:m}=a;return D(Array.isArray(m)&&m.length===2&&m.every(p=>Number.isSafeInteger(p)&&p>=0&&p%3===0)&&m[0]!==m[1],"модель липы"),D(Array.isArray(d)&&d.length<8192&&d.every(Vr),"границы Стрелки"),{values:Fa(e.slice(0,t)),paving:r,members:s,retired:f,barriers:d,linden:m,skyline:ts(a.skyline,e,i)}}var Jo="district.bin.gz";async function rs(e){let r=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!r||Number(r[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let n={sha256:r[1],bytes:Number(r[2])},o={asset:Jo,expectedVersion:n.sha256.slice(0,16)},i;try{let s=await fetch("/yaroslavl-walk/"+Jo+"?v="+o.expectedVersion,{credentials:"omit",redirect:"error",signal:e});i=await ao(Ro(s,Jo,n.sha256),n.bytes)}catch(s){throw e.aborted&&e.reason?.name==="TimeoutError"?new de("TIMEOUT","fetch",o):(e.throwIfAborted(),Je(s,"FETCH","fetch",o))}let a=await vt(i,n,Jo);e.throwIfAborted();try{let s=await Mr(a,Jr*2+lo+3145728);return al(s)}catch(s){throw Je(s,"GZIP_STREAM","unpack",o)}}function os(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let r=t.getUint32(4,!0),n=[8,12,16].map(c=>t.getFloat32(c,!0)),o=[20,24,28].map(c=>t.getFloat32(c,!0));if(![...n,...o].every(Number.isFinite)||Math.min(...o)<=0)throw new Error("Model dimensions");let i=(e.byteLength-32-8*r)/6;if(i<=0||i>12e5||i%3!==0||r<1||r>256)throw new Error("Model size");let a=[],s=32;for(let c=0;c<r;c++){let l=t.getUint32(s,!0);if(l===0||l%3!==0||s+8+l*6>e.byteLength)throw new Error("Material size");let f=t.getUint32(s+4,!0);a.push({rgbm:f,points:new Uint16Array(e,s+8,l*3)}),s+=8+l*6}if(s!==e.byteLength)throw new Error("Model length");return{count:i,origin:n,size:o,parts:a}}function ns(e,t,r){if(!r.length)return;let n=t.xyz.length/3,o=t.indices.length,i=r.reduce((d,m)=>d+m.vertices,n),a=r.reduce((d,m)=>d+m.indices,o),s=new Float32Array(3*i),c=new Int8Array(4*i),l=new Uint8Array(4*i),f=new Uint16Array(2*i),u=new Uint32Array(a);s.set(t.xyz),c.set(t.normals),l.set(t.paint),f.set(t.uv),u.set(t.indices),Object.assign(t,{xyz:s,normals:c,paint:l,uv:f,indices:u});for(let d of r)e.draws.push(...d.write(t,n,o)),n+=d.vertices,o+=d.indices}function fi({centre:e,angle:t,floor:r,data:n}){let o=n.length/Pt;return{vertices:o,indices:o,write({xyz:i,normals:a,paint:s,indices:c},l,f){let u=[1/0,1/0,1/0,-1/0,-1/0,-1/0],d=Ie(e,t),m=Ie([0,0],t);for(let p=0;p<o;p++){let h=l+p,y=p*Pt,[g,b]=d(n[y],n[y+1]),[x,w]=m(n[y+3],n[y+4]);i[h*3]=g,i[h*3+1]=r+n[y+2],i[h*3+2]=-b,a[h*4]=Math.round(127*x),a[h*4+1]=Math.round(127*n[y+5]),a[h*4+2]=Math.round(-127*w);let T=n[y+9];a[h*4+3]=T===M.iron?4:T===M.wood?7:T===M.glass?6:1;for(let R=0;R<3;R++)s[h*4+R]=Math.min(255,Math.round(255*n[y+6+R])),u[R]=Math.min(u[R],i[h*3+R]),u[R+3]=Math.max(u[R+3],i[h*3+R]);s[h*4+3]=151,c[f+p]=h}return[{pass:"masonry",start:f,length:o,box:u,offset:0,count:1}]}}}function is({centre:e,angle:t,floor:r,key:n,data:o}){let{origin:i,size:a,parts:s,count:c}=os(o),l=Math.cos(t),f=Math.sin(t),u=a[0]/65535,d=a[1]/65535,m=(ui[n]??a[2])/65535;return{vertices:c,indices:c,write({xyz:p,normals:h,paint:y,indices:g},b,x){let w=[1/0,1/0,1/0,-1/0,-1/0,-1/0],T=b;for(let{points:R,rgbm:P}of s)for(let k=0;k<R.length;k+=9){let z=T*3;for(let Z=k;Z<k+9;Z+=3){let U=i[0]+R[Z]*u,Q=i[1]+R[Z+1]*d,ae=T*3;p[ae]=e[0]+U*l-Q*f,p[ae+1]=r+R[Z+2]*m,p[ae+2]=-e[1]-U*f-Q*l;for(let re=0;re<3;re++)y[T*4+re]=P>>>re*8&255,w[re]=Math.min(w[re],p[ae+re]),w[re+3]=Math.max(w[re+3],p[ae+re]);y[T*4+3]=159,g[x+T-b]=T,T++}let L=p[z+3]-p[z],A=p[z+4]-p[z+1],_=p[z+5]-p[z+2],V=p[z+6]-p[z],C=p[z+7]-p[z+1],W=p[z+8]-p[z+2],I=A*W-_*C,H=_*V-L*W,j=L*C-A*V,oe=127/(Math.hypot(I,H,j)||1);for(let Z=T-3;Z<T;Z++)h[Z*4]=Math.round(I*oe),h[Z*4+1]=Math.round(H*oe),h[Z*4+2]=Math.round(j*oe),h[Z*4+3]=P>>>24>0?4:1}return[{pass:"masonry",start:x,length:c,box:w,offset:0,count:1}]}}}var{stone:Qo,chalk:tr,plaster:rr,panes:sl,iron:en,wood:Er}=O,Ar=[.88,.715,.504],Ce=[.847,.774,.629],di=[.81,.577,.455],ze=[.349,.404,.421],at=[.237,.419,.377],ie=(e,t,r=0)=>Array.from({length:e},(n,o)=>r+(o-(e-1)*.5)*t),me=class{mesh;at;constructor(t,r,n=0){this.mesh=t;let o=Math.cos(n),i=Math.sin(n);this.at=(a,s,c)=>[r[0]+a*o+s*i,r[1]+a*i-s*o,c]}panel(t,r,n,o,i,a){let s=o/2,c=i/2,l=this.at;this.mesh.quad(l(t-s,r,n-c),l(t+s,r,n-c),l(t+s,r,n+c),l(t-s,r,n+c),a)}trim(t,r,n,o,i,a){let s=this.at,c=n/2,l=o/2,f=this.mesh;this.panel(t,i,r,n,o,a),f.quad(s(t-c,i,r+l),s(t+c,i,r+l),s(t+c,0,r+l),s(t-c,0,r+l),S(a,1.04)),f.quad(s(t-c,0,r-l),s(t+c,0,r-l),s(t+c,i,r-l),s(t-c,i,r-l),S(a,.74));for(let u of[-1,1]){let d=t+u*c;f.quad(s(d,i,r-l*u),s(d,0,r-l*u),s(d,0,r+l*u),s(d,i,r+l*u),S(a,.9))}}window(t,r,n,o,i="square"){let a=i==="arched",s=i==="plain",c=a?n*.48:0,l=r+o*.5-c,f=r-o*.5,u=o-c,d=S(sl,.92+.055*Math.sin(t*3+r)),m=s?rr:tr,p=s?.053:.098,h=this.at;if(s?this.panel(t,p,(l+f)/2,n+.185,u+.214,m):this.trim(t,(l+f)/2,n+.264,u+.22,p,m),this.panel(t,p+.014,(l+f)/2,n,u,d),a){for(let y=0;y<10;y++){let g=y*Math.PI/10,b=g+Math.PI/10,x=(w,T,R)=>h(t+n*T*Math.cos(w),R,l+c*2*T*Math.sin(w));this.mesh.quad(x(g,.48,p+.013),x(g,.619,p+.013),x(b,.619,p+.013),x(b,.48,p+.013),tr),this.mesh.triangle(h(t,p+.019,l),x(g,.5,p+.019),x(b,.5,p+.019),d),this.mesh.quad(x(g,.619,p+.013),x(g,.619,0),x(b,.619,0),x(b,.619,p+.013),rr)}this.trim(t,l+c+.09,.226,.255,.188,rr)}o>1.3&&(this.panel(t,p+.034,l-(a?0:u*.31),n,.056,rr),this.panel(t,p+.038,r,.053,o,S(rr,.9))),s||(this.trim(t,f-.118,n+.406,.122,.199,Qo),a||this.trim(t,l+.161,n+.421,.124,.168,m))}door(t,r,n,o){this.trim(t,r+o*.5,n+.37,o+.29,.133,tr),this.panel(t,.158,r+o*.5,n,o,S(Er,.63));for(let i of[-1,1]){for(let a=0;a<3;a++){let s=r+o*(a+.5)/3;this.panel(t+i*n*.25,.179,s,n*.38,o*.263,Er),this.panel(t+i*n*.25,.191,s,n*.323,o*.224,S(Er,.779))}this.panel(t+i*n*.084,.206,r+1.068,.064,.151,en)}}pediment(t,r,n,o,i){let a=this.at,s=this.mesh;this.trim(t,r,n+.289,.223,.326,tr),s.triangle(a(t-n/2,.132,r),a(t+n/2,.132,r),a(t,.132,r+o),i);for(let c of[-1,1]){let l=a(t+n*.5*c,.196,r),f=a(t,.196,r+o);s.tube(l,f,.146,.146,tr,M.matte,6),s.tube(a(t+n*.5*c,.246,r+.108),a(t,.246,r+o+.108),.055,.055,en,M.iron,5)}}},Ge=class{m=new J;walls=[];centre;angle;floor;world;registration;constructor(t,r,n,o=t.source){this.registration=t,this.centre=o,this.angle=n,this.floor=Ee(r,o),this.world=Ie(o,n)}finish(){return{...this.registration,centre:this.centre,angle:this.angle,floor:this.floor,walls:this.walls,data:this.m.data}}wall(t,r,n,o){this.walls.push(xe(this.world(t,r),this.angle,n,o))}body(t,r,n,o,i,a){this.wall(t,r,n+.222,o+.222);let s=this.m;return s.box([t,r,-.235],[n+.143,o+.143,1.65],Qo),s.box([t,r,.602],[n+.221,o+.221,.182],S(Qo,1.14)),s.box([t,r,i*.5+.207],[n,o,i-.563],a),s.box([t,r,i-.294],[n+.235,o+.235,.192],S(tr,.92)),s.box([t,r,i-.113],[n+.452,o+.452,.198],tr),s.box([t,r,i-.511],[n+.135,o+.135,.074],rr),new me(s,[t,r-o/2])}ridge(t,r,n,o,i,a,s,c){if(Wt(this.m,[t,r,i+.071],n+.764,o+.746,a-.071,s),c)for(let l of ie(c,Math.min(n/c,n*.52),t))this.chimney(l,r+o*.17,i+a)}chimney(t,r,n){this.m.box([t,r,n-.524],[.742,.638,2.489],S(Qo,.91)),this.m.box([t,r,n+.695],[.871,.758,.154],rr),this.m.box([t,r,n+.827],[.813,.713,.136],en,M.iron)}returns(t,r,n,o,i,a){for(let l of[-1,1]){let f=new me(this.m,[t+l*n/2,r],l*Math.PI/2);for(let u of i)for(let d of ie(a,o/(a+.5)))f.window(d,u,1.044,1.648,"plain")}let s=new me(this.m,[t,r+o/2],Math.PI),c=Math.floor(n/3.035);for(let l of i)for(let f of ie(c,n/(c+.33)))s.window(f,l,1.107,1.706,"plain")}gate(t,r,n,o,i=!1){let a=this.m,s=(f,u,d)=>i?[t+u,r+f,d]:[t+f,r+u,d],c=(f,u,d)=>i?[u,f,d]:[f,u,d];this.wall(t,r,i?.414:n,i?n:.414);let l=Math.ceil(n/.199);for(let f=0;f<l;f++)a.box(s(n*((f+.5)/l-.5),0,o*.5-.133),c(n/l-.008,.105,o+.27),S(Er,.882+.067*Math.sin(f*1.832)),M.wood);for(let f of[-1,1]){let u=f*(n*.5-.103);a.box(s(u,0,o*.5-.055),c(.215,.273,o+.605),S(Er,.65),M.wood),a.box(s(u,0,o+.197),c(.317,.375,.138),en,M.iron),a.box(s(0,f*.081,o*.65),c(n,.066,.136),S(Er,.73),M.wood)}}};var cl=[687.5,-85.5],rn=.5026548504829407,as=Ie(cl,rn),Sd=Math.cos(rn),Pd=Math.sin(rn);var ss={south:-11.1,landing:3.06,x:-16.37,y:-.25,run:4.07,stairs:17},{stone:ll,plaster:tn,chalk:ul,iron:fl}=O;function cs(e,t){let r=new J,{x:n,y:o,landing:i,run:a,stairs:s}=ss,c=n-a,l=E["T23.06"]/2,f=Ee(e,as(c,o))-t,u=i-f,d=l*2,m=E["T23.07"];for(let g=0;g<s;g++){let b=c+(g+.5)*a/s,x=f+u*(g+1)/s;r.box([b,o,x/2],[a/s+.014,d+.73,x],S(ll,1.21-.024*(g%2)));for(let w of[-1,1]){let T=o+w*(l+.235);r.box([b,T,(x+m)/2],[a/s+.012,.47,x+m],tn)}}for(let g of[-1,1])for(let b of[.068,.936]){let x=c+a*b,w=o+g*(l+.455),T=f+u*b+1.23;r.box([x,w,T/2],[.75,.75,T],tn),r.box([x,w,T+.081],[.91,.91,.174],ul)}let p=new me(r,[-13.286,o],-Math.PI/2);r.box([-13.179,o,4.994],[.218,3.126,4.023],tn),p.door(0,i,2.483,3.408);for(let g of[-1,1]){let b=g*4.76;r.box([-13.177,o-b,5.723],[.217,1.856,2.989],tn),p.window(b,5.72,1.332,2.533,"arched");for(let x=-2;x<=2;x++)r.tube(p.at(b+x*.218,.201,4.508),p.at(b+x*.218,.201,6.486),.024,.024,fl,M.iron,4)}let h=(g,b,x,w)=>xe(as(g,b),rn,x,w),y=[h(1.46,-.26,29.45,15.04),h(1.72,-.26,16.56,ss.south*-2-.52),h(-14.864,o,3.328,14.427),h((n+c)/2,o,a+.27,d+1.82)];return{data:r.data,walls:y,includesBase:!0}}var Xe=([e,t],[r,n])=>Math.hypot(r-e,n-t);function st([e,t],[r,n],o){return[e+(r-e)*o,t+(n-t)*o]}function on([e,t],[r,n],o){let i=o/Math.hypot(r-e,n-t);return[(t-n)*i,(r-e)*i]}var ht=([e,t],[r,n])=>[e+r,t+n];function Tt(e,t,r){return xe(st(e,t,.5),Math.atan2(t[1]-e[1],t[0]-e[0]),Xe(e,t),r)}var kr=class{mesh=new J;walls=[];centre;level;floor;constructor(t,r,n=0){this.level=r,this.centre=t,this.floor=n}point(t,r){return[t[0]-this.centre[0],t[1]-this.centre[1],r-this.floor]}at(t,r=0){return this.point(t,Ee(this.level,t)+r)}cap(t,r,n){let o=t.map(([l,f,u])=>[l,f,u-r]),[i,a,s,c]=t;this.mesh.quad(i,a,s,c,n);for(let l=0;l<4;l++){let f=(l+1)%4;this.mesh.quad(o[l],o[f],t[f],t[l],S(n,.82))}}rod(t,r,n,o=O.iron,i=M.iron){this.mesh.tube(t,r,n,n,o,i,4)}post(t,r,n,o=O.iron){let[i,a,s]=this.at(t);this.mesh.box([i,a,s+r*.5-.045],[n,n,r+.09],o,M.iron)}};function uo(e,t){let r=[e[0]];for(let n=1;n<e.length;n++){let o=e[n-1],i=e[n],a=Math.max(1,Math.round(Xe(o,i)/t));for(let s=1;s<=a;s++)r.push(st(o,i,s/a))}return r}function mi(e,t,r,n,o=O.iron,i=0,a=.11){let s=uo(t,n),c=S(o,.9);for(let[l,f]of s.entries()){if(l===0||l===s.length-1){let d=s[l===0?1:l-1],m=xe(f,Math.atan2(d[1]-f[1],d[0]-f[0]),a,a);e.cap(m.map(p=>e.at(p,r+.037)),r+.16,o),e.walls.push(m)}else e.post(f,r+.037,a,o);if(!l)continue;let u=s[l-1];for(let d of[.154,r-.031])e.rod(e.at(u,d),e.at(f,d),.044,c);for(let d=1;d<=i;d++){let m=st(u,f,d/(i+1)),[p,h,y]=e.at(m),g=.018;for(let[b,x]of[[g,0],[0,g]])e.mesh.quad([p-b,h-x,y+.15],[p+b,h+x,y+.15],[p+b,h+x,y+r-.02],[p-b,h-x,y+r-.02],o,M.iron)}}for(let[l,f]of t.entries())l&&e.walls.push(Tt(t[l-1],f,a))}function ls(e,t,r,n,o,i){let a=(l,f)=>[...st(t,r,l),n+(o-n)*l+f],s=Math.ceil(Xe(t,r)/.171);for(let l of[.258,i-.428,i-.234])e.tube(a(0,l),a(1,l),.045,.045,O.iron,M.iron,4);for(let l=1;l<s;l++){let f=l/s;e.tube(a(f,.185),a(f,i-.073),.026,.026,O.iron,M.iron,4),e.tube(a(f,i-.088),a(f,i+.035),.056,0,S(O.iron,1.161),M.iron,4)}let c=.183;e.tube(a(0,.067),a(1,.067),c,c,O.stone,M.matte,4)}var us=32*Math.PI/180,nn=Ie([664,-155],us),dl=[-3.863,-15.88],ml=E["T20.04"],Mt=E["T20.06"],{slate:or,plaster:fo,stone:pl,chalk:mo}=O;function hl(e){let n=[.924,.749,.358];e.turn(7.833,-7.824,[[5.017,.887,fo],[5.782,.873,fo],[5.813,.964,mo],[5.976,.968,mo],[6.058,.768,fo],[7.144,.732,fo],[7.165,.86,mo],[7.29,.89,mo],[7.315,.631,or],[7.843,1.049,or,M.iron],[8.194,1.074,or,M.iron],[8.748,.799,or,M.iron],[9.337,.158,or,M.iron],[9.51,.062,or,M.iron],[9.664,.152,n,M.iron],[9.771,.04,n,M.iron],[10.989,.034,n,M.iron]],12);for(let[o,i,a]of[[10.454,.399,0],[10.824,.22,0],[10.056,.241,.097]])e.tube([7.833-i,-7.824,o-a],[7.833+i,-7.824,o+a],.038,.036,n,M.iron,6)}function fs(e,t){let r=new J,n=[],[o,i]=dl;hl(r);for(let a of[-1,1]){let s=o,c=0;for(let l=0;l<=(a===1?4:3);l++){let f=o+a*(ml*.5+l*3.351),u=Ee(e,nn(f,i))-t,d=u+E["T20.05"]+(l===0?.728:0);r.box([f,i,(u+d)*.5-.319],[Mt,Mt,d-u-.184],fo),r.box([f,i,u+.102],[Mt,Mt+.079,.414],pl),r.box([f,i,d-.466],[Mt,Mt+.133,.176],mo),r.tube([f,i,d-.391],[f,i,d],Mt/Math.SQRT2,0,S(or,1.073),M.iron,4),n.push(xe(nn(f,i),us,Mt,Mt+.08)),l&&(ls(r,[s,i],[f,i],c,u,1.941),n.push(Tt(nn(s,i),nn(f,i),.265))),s=f,c=u}}return{data:r.data,walls:n}}var bl=[497.3,-277],bo=19*Math.PI/180,Rr=Ie(bl,bo),om=Math.cos(bo),nm=Math.sin(bo);var ms={x:-17.352-E["T10.04"]*.5,y:2.714,width:E["T10.04"],depth:13.21,grade:18.513},{plaster:po,chalk:pi,stone:an,iron:ds,wood:gl}=O,ho=[[-34.34,2.095]];for(let[e,t]of[[-1.533,3.8],[-1.496,3.975],[-.53,2.77],[-.421,2.622],[-.35,2.887],[-.226,E["T11.02"]],[-.144,2.726],[-.054,2.665]]){let[r,n]=ho[ho.length-1];ho.push([r+t*Math.cos(e),n+t*Math.sin(e)])}function yl(e,t){let{x:r,y:n,width:o,depth:i}=ms,a=E["T10.05"],s=E["T10.06"];e.box([r,n,t-1.221],[o+.139,i+.151,3.333],an),e.box([r,n,t+a*.5+.132],[o,i,a-.425],Ce),e.box([r,n,t+a-.103],[o+.492,i+.499,.314],po);let c=new me(e,[r,n-i/2]),l=new me(e,[r-o/2,n],-Math.PI/2);for(let[p,h]of[[c,o],[l,i]]){p.trim(0,t+2.606,h+.12,.206,.143,pi);for(let y of ie(4,h/4.437))p.window(y,t+1.463,1.128,1.069,"plain"),p.window(y,t+4.998,1.257,2.244);for(let y of[-1,1])p.trim(y*(h*.5-.33),t+3.68,.413,6.372,.159,po)}let f=new me(e,[r,n+i/2],Math.PI);f.door(0,t+.19,1.554,2.28);for(let p of ie(4,o/4.606))f.window(p,t+4.844,1.231,2.051,"plain");Wt(e,[r,n,t+a+.032],o+.691,i+.726,s-a-.032,ze);for(let p of[-1,1]){let h=r+p*o*.218;e.box([h,n+.474,t+s-.883],[.831,.733,4.125],an),e.box([h,n+.474,t+s+1.088],[.972,.862,.217],pi),e.box([h,n+.474,t+s+1.247],[1.06,.955,.13],ds,M.iron)}let u=new me(e,[r,n-3.85]);e.box([r,n-3.202,t+8.94],[1.47,1.441,1.217],po),u.panel(0,.086,t+9.059,.899,.719,ds),u.pediment(0,t+9.569,1.628,.591,ze);let d=r-o/2+.189,m=n-i/2-.223;e.tube([d,m,t+.371],[d,m,t+a],.091,.089,S(ze,.711),M.iron),e.tube([d,m,t+.371],[d,m-.302,t+.171],.091,.091,ze,M.iron)}function ps(e,t){let r=new J,{x:n,y:o,width:i,depth:a,grade:s}=ms;yl(r,s-t);let c=[xe(Rr(n,o),bo,i+.31,a+.293)],l=([m,p],h)=>[m,p,Ee(e,Rr(m,p))+h-t],f=-8.149,u=Ee(e,Rr(-14,f-1.785))-t;r.box([-14.039,-6.123,-.584],[5.977,4.211,1.281],an);let d=Math.max(2,Math.ceil(-u/.178));for(let m=1;m<=d;m++){let p=-.033+u*(m-1)/d,h=1.881*m/d;r.box([-14.039,f-h*.5,p-1.041],[4.277,h,2.082],S(an,1-.031*(m%2)))}c.push(xe(Rr(-14.039,-9.084),bo,4.339,2.091));for(let[m,p]of ho.entries()){let[h,y,g]=l(p,0);if(r.box([h,y,g+.384],[.159,.162,1.056],po),r.box([h,y,g+.891],[.208,.21,.122],pi),!m)continue;let b=ho[m-1];r.tube(l(b,.783),l(p,.783),.08,.08,S(gl,1.29),M.wood,4),(m===3||m===4)&&r.tube(l(b,m===3?.051:.702),l(p,m===3?.702:.064),.052,.052,po,M.wood,4);let x=Rr(...p),w=Rr(...b);if(Xe(x,w)<.25)throw new Error("Сбились интервалы ограды у Николы.");c.push(Tt(x,w,.203))}return{data:r.data,walls:c}}var xl=[-12.14,4.528];function wl(){let e=new J,[t,r]=xl,{iron:n,chalk:o,stone:i}=O,a=[.762,.342,.235],s=[.226,.267,.277],c=[.955,.756,.356];e.box([t,r,11.876],[4.66,4.66,4.496],a);for(let l of[-1,1])for(let f of[-1,1])e.box([t+l*2.114,r+f*2.114,12.455],[.55,.55,2.966],S(o,.92));e.box([t,r,13.967],[4.95,4.95,.275],i),e.turn(t,r,[[14.083,2.55,a],[14.524,2.133,a],[15.011,2.067,a],[15.07,2.324,o],[15.248,2.32,i],[15.276,.001,n]],8);for(let l=0;l<8;l++){let f=Math.PI*(l+.5)/4,u=1.872*Math.cos(f),d=1.872*Math.sin(f);e.turn(t+u,r+d,[[15.2,.273,i],[15.47,.28,o],[15.57,.196,i],[17.511,.185,a],[17.531,.268,i],[17.778,.27,o],[18.142,.3,a]],6),e.tube([t+u,r+d,17.41],[t+u*.811-d*.343,r+d*.811+u*.343,18.085],.208,.239,a),e.tube([t+u,r+d,17.41],[t+u*.811+d*.343,r+d*.811-u*.343,18.085],.208,.239,a)}e.turn(t,r,[[17.36,0,n],[17.718,.625,n],[17.925,.353,n],[18.029,.111,n],[18.042,2.181,a],[18.232,2.274,a],[18.364,2.365,o],[18.534,2.392,i],[18.652,2.56,s,M.iron],[24.576,.346,S(s,.881),M.iron],[24.648,.448,o],[24.958,.347,i],[25.048,.355,o],[25.468,.566,s,M.iron],[25.741,.505,s,M.iron],[26.213,.064,s,M.iron],[26.303,.135,c,M.iron],[26.443,.051,c,M.iron],[27.696,.034,c,M.iron]],8);for(let[l,f,u]of[[27.068,.413,.001],[27.485,.19,.001],[26.675,.242,.088]])e.tube([t-f,r,l-u],[t+f,r,l+u],.036,.036,c,M.iron,6);return{walls:[],data:e.data}}function hs(e,t,r){if(e==="tikhon-19")return cs(t,r);if(e==="chrysostom")return fs(t,r);if(e==="rubleny")return ps(t,r);if(e==="resurrection")return wl()}var yi={key:"house-r13085409",source:[432.45053,-108.48147],triangles:1220},gi=E["T32.01"],ws=E["T32.02"],vl=le(-57.205,64.018),bs=ie(16,(gi-21.658)/32,(gi+20.824)/4),Tl=ie(6,3.454),go=[2.725,6.707,10.664],Ml=12.776,gs=[.87,.797,.676],{chalk:hi,iron:El,stone:ys,wood:bi,plaster:xs}=O,nr=20.872,sn=-ws*.5-2.014;function Al(e){let t=e.m,r=S(bi,.79),n=(o,i,a)=>[o,sn-i,a];for(let o of Tl){let i=S(r,.919+.105*Math.sin(o*2.41));t.box(n(o,2.795,.162),[.362,5.114,.487],r,M.wood),t.tube(n(o,4.987,.234),n(o,.62,12.113),.197,.168,i,M.wood,4),t.tube(n(o,4.718,.198),n(o,.634,7.234),.164,.132,i,M.wood,4),t.box(n(o,.633,6.249),[.223,.247,12.052],i,M.wood);for(let a of[1.052,7.328,11.948])t.box(n(o,.771,a),[.244,.284,.184],El,M.iron)}for(let o of[4.751,8.678,12.103])t.box(n(0,.655,o),[nr-.737,.376,.213],S(bi,.7),M.wood),t.box(n(0,.282,o+.118),[nr-.737,.794,.119],S(bi,.917),M.wood);e.wall(0,sn-2.416,nr-.72,5.577)}function vs(e,t="work"){let r=new Ge(yi,e,Fe+Math.PI*.5+.002,vl),n=gi,o=ws,i=Ml,a=r.body(0,0,n,o,i,gs),s=bs[10];for(let y of[-1,1]){for(let[g,b]of bs.entries()){let x=y*b;for(let w of go)w===go[0]&&y>0&&x===s||a.window(x,w,1.241,w===go[1]?2.219:1.877,"plain");if(g%4===0){let w=y*(b-1.278);a.trim(w,6.536,.284,11.633,.107,xs),a.trim(w,12.017,.497,.298,.137,hi)}}a.trim(y*(n/2-.315),6.473,.457,11.841,.18,hi)}for(let y of[4.606,8.836])a.trim(0,y,n+.151,.183,.171,hi),a.trim(0,y-.243,n+.044,.071,.104,ys);a.door(s,.536,1.841,3.243),a.pediment(s,3.99,3.597,.758,Ce);for(let y=0;y<4;y++)r.m.box([s,-o*.5-.872+.168*y,.116*y-.215],[3.143-.191*y,1.705-.336*y,.684],ys);r.wall(s,-o/2-.767,3.186,1.964),r.returns(0,0,n,o,go,5),r.ridge(0,0,n,o,i,3.171,at,6);let c=t==="work"?S(Ce,.603):Ce,l=r.body(0,-o*.5-1.004,nr,2.02,i+.06,c);for(let y of ie(7,2.768))for(let g of go)l.window(y,g,1.291,2.093,t==="work"?"plain":"square");for(let y of[4.586,8.836])l.trim(0,y,nr,.193,.18,S(xs,t==="work"?.74:1));let f=r.m;l.pediment(0,i,nr+.418,3.239,S(gs,.932));for(let y of[-1,1]){let g=y*(nr/2+.24),b=[g,sn-.211,i+.053],x=[g,.036,i+.053],w=[0,.036,i+3.316],T=[0,sn-.211,i+3.316];y>0?f.quad(b,x,w,T,at,M.iron):f.quad(T,w,x,b,at,M.iron)}t==="work"&&Al(r);let u=14.175,d=20.478,m=-n*.5+u*.5+1.236,p=o*.5+d*.5;r.body(m,p,u,d,8.147,S(Ce,.967));let h=new me(f,[m-u*.5,p],-Math.PI/2);for(let y of ie(7,2.773))for(let g of[2.242,5.98])h.window(y,g,1.193,1.919,"plain");return r.ridge(m,p,u,d,8.147,2.613,at,1),r.finish()}var{chalk:Ts,plaster:Ms,stone:Es}=O,xi={key:"chambers",source:[734.6,-184.6],triangles:13896},yo=E["T19.04"],Sr=yo+E["T19.05"],ir=Sr+E["T19.06"];var kl=[...ie(3,2.834,-8.084),...ie(2,2.822),...ie(3,2.834,8.084)];function cn(e,t,r,n=!1,o=!1){for(let i of[yo,Sr])e.trim(0,i-.079,t+.216,.234,.155,Ms),e.trim(0,i+.105,t+.33,.126,.222,Ts);for(let i of r)o&&Math.abs(i)<.1?e.door(i,.186,1.573,2.095):e.window(i,yo*.55,1.07,1.034,"plain"),e.window(i,(Sr+yo)*.5+.027,1.288,2.238,n?"arched":"square"),e.window(i,(ir+Sr)*.5-.129,1.211,1.824);for(let i of[-1,1]){let a=[i*(t*.5-.386)];n&&a.push(i*3.376);for(let s of a){for(let c=0;c<5;c++)e.trim(s,.789+c*.367,.681,.329,.123,S(Es,1.176));for(let[c,l]of[[yo,Sr],[Sr,ir]])e.trim(s,(c+l)*.5,.53,l-c-.332,.129,Ms),e.trim(s,l-.432,.683,.189,.172,Ts)}}}function As(e){let t=new Ge(xi,e,.5375614),r=E["T19.01"],n=E["T19.02"],o=t.body(0,0,r,n,ir,Ce);t.m.box([0,0,-.897],[r+.139,n+.138,1.104],S(Es,.891)),cn(o,r,ie(11,3.112),!1,!0),cn(new me(t.m,[r/2,0],Math.PI/2),n,kl,!0),cn(new me(t.m,[-r/2,0],-Math.PI/2),n,ie(7,3.287),!1,!0),t.ridge(0,0,r,n,ir,E["T19.07"]-ir-.0365,at,0);for(let f of[-7.512,5.984])t.chimney(f,1.853,E["T19.07"]-.146);let i=2.58,a=16.171,s=3.588,c=new me(t.m,[0,n*.5],Math.PI);for(let f of[-15.441,-12.075,7.752,10.743,13.754,16.372])c.window(f,1.55,1.102,1.046,"plain"),c.window(f,4.963,1.135,1.902),c.window(f,8.802,1.127,1.728,"plain");let l=n*.5+s*.5;t.body(i,l,a,s,ir-.223,S(Ce,.96)),cn(new me(t.m,[i,n*.5+s],Math.PI),a,ie(5,2.805),!1,!0);for(let f of[-1,1]){let u=new me(t.m,[i+f*a*.5,l],f*Math.PI/2);for(let d of[4.813,8.626])u.window(0,d,1.095,1.724)}return t.ridge(i,l,a,s,ir-.223,1.473,at,0),t.finish()}var{chalk:_t,iron:bt,plaster:Bt,wood:ar,stone:ks}=O,We={karpychev:{key:"house-w75391476",source:[615.0575,-307.3261],triangles:202},razumov:{key:"house-w150378420",source:[607.425,-256.055],triangles:300},tolga:{key:"house-w44900367",source:[556.84387,-208.57095],triangles:219},opposite:{key:"house-w141481175",source:[553.01355,-35.00261],triangles:254},post:{key:"house-w150378418",source:[311.96594,-155.28989],triangles:302},gymnasium:{key:"house-w140954750",source:[335.98712,-101.49194],triangles:268},smoliny:{key:"house-w140954751",source:[296.78543,-124.60674],triangles:204}};function Rl(e){let t=E["T31.01"],r=10.67,n=8.118,o=new Ge(We.karpychev,e,Fe+.474,le(-47.74,-217.11)),i=o.body(0,0,t,r,n,Ce),a=t*.2;i.trim(0,4.059,t+.073,.18,.18,_t);for(let s of[a,-t*.5+.327,t*.5-.327])i.trim(s,4.15,.488,6.928,.143,Bt);for(let[s,c]of ie(10,t*.0978).entries())i.window(c,2.284,1.116,1.678,"plain"),i.window(c,5.896,1.198,2.084),s<7&&i.trim(c,7.201,1.468,.095,.135,_t);return o.returns(0,0,t,r,[2.284,5.896],4),o.ridge(0,0,t,r,n,2.678,at,3),o.gate(t/2+1.916,-r/2+.24,3.54,2.315),o.finish()}var Sl=[-7.218-E["T31.05"],-7.218,-4.731,-2.36,0,2.36,4.731,7.218,7.218+E["T31.05"]],Pl=ie(4,E["T31.06"]*.295);function Ll(e,t,r,n){let o=e.m,i=E["T31.06"],a=E["T31.07"],s=r-a;o.box([t,r-a/2,n-.104],[i,a,.209],S(ks,1.07));for(let c of Pl){let l=t+c;o.box([l,r-.115,n-.648],[.273,.234,.935],bt,M.iron),o.tube([l,r-.187,n-1.026],[l,s+.181,n-.178],.093,.082,bt,M.iron,6),o.tube([l,r-.183,n-.523],[l,s+.561,n-.167],.046,.043,bt,M.iron,6)}for(let c of[.106,.858,1.016]){o.box([t,s+.05,n+c],[i,.08,.063],bt,M.iron);for(let l of[-1,1])o.box([t+l*(i/2-.046),r-a/2,n+c],[.084,a,.063],bt,M.iron)}for(let c=0;c<=36;c++){let l=t+(c/36-.5)*(i-.084),f=c%6===0?.067:.026;if(o.box([l,s+.05,n+.5],[f,.047,1.015],bt,M.iron),c%2===1)for(let u of[-1,1])o.tube([l,s+.05,n+.218],[l+u*.186,s+.05,n+.485],.022,.021,bt,M.iron,4),o.tube([l+u*.186,s+.05,n+.485],[l,s+.05,n+.736],.021,.022,bt,M.iron,4)}for(let c of[-1,1])for(let l=1;l<=6;l++)o.box([t+c*(i/2-.046),s+a*l/7,n+.5],[.047,.041,1.014],bt,M.iron)}function Fl(e){let t=E["T31.02"],r=E["T31.03"],n=14.885,o=E["T31.04"],i=t-r,a=new Ge(We.razumov,e,Fe+Math.PI*.5+.147,le(-24.251,-171.62)),s=-i*.5,c=-n/2,l=a.body(s,0,r,n,o,Ar);a.body(r/2,1.324,i,n-2.648,o-1.132,S(Ar,.917)).door(r/2,.095,1.347,2.616),a.ridge(r/2,1.324,i,n-2.648,o-1.132,.961,ze,0),l.trim(s,4.737,r+.082,.246,.235,_t),l.trim(s,8.981,r+.208,.162,.213,_t);for(let f of[-r*.5+.26,-6.018,6.018,r*.5-.26]){l.trim(s+f,4.837,.411,7.915,.172,Bt);for(let u of[1.029,4.55,5.033,8.764])l.trim(s+f,u,.548,.224,.183,_t)}for(let[f,u]of Sl.entries()){let d=s+u;l.window(d,2.719,1.164,1.964,"plain"),l.window(d,6.957,1.324,f===4?3.415:2.516,f>=2&&f<=6?"arched":"square"),f!==4&&l.trim(d,5.293,1.289,.264,.058,S(Ar,.949))}return a.returns(s,0,r,n,[2.697,6.962],5),a.ridge(s,0,r,n,o,3.179,ze,3),l.pediment(s,o-.118,8.62,1.676,S(Ar,.959)),Ll(a,s,c,4.91),a.gate(t/2+1.862,c+3.173,3.529,2.27),a.finish()}function Rs(e,t,r,n,o,i,a,s,c){let l=e.m,f=t-n/2,u=r-o/2,d=[[f,u]];for(let g=0;g<=s;g++){let b=(g/s-1)*Math.PI*.5;d.push([f+n-a+a*Math.cos(b),u+a+a*Math.sin(b)])}d.push([f+n,u+o],[f,u+o]),e.walls.push(d.map(([g,b])=>e.world(g,b)));for(let g=0;g<d.length;g++){let b=d[g],x=d[(g+1)%d.length],w=(T,R)=>[...T,R];for(let[T,R,P]of[[-.759,.537,ks],[.537,.692,Bt],[.692,i-.365,c],[i-.365,i-.209,Bt],[i-.209,i,_t]])l.quad(w(b,T),w(x,T),w(x,R),w(b,R),P);l.triangle(w(b,i),w(x,i),[t,r,i],O.slate,M.iron)}let m=Math.min(2.846,o*.237),p=Math.max(0,n*.5-o*.468),h=[t-p,r,i+m],y=[t+p,r,i+m];for(let g=0;g<d.length;g++){let b=[...d[g],i],x=[...d[(g+1)%d.length],i];g===0?l.quad(b,x,y,h,ze,M.iron):g===s+2?l.quad(b,x,h,y,ze,M.iron):l.triangle(b,x,g===d.length-1?h:y,ze,M.iron)}return new me(l,[t,u])}function Dl(e){let t=E["T31.08"],r=E["T31.09"],n=2.27,o=new Ge(We.tolga,e,Fe+Math.PI*.5+.187,le(-34.05,-103.58)),i=Rs(o,0,0,t+n,r,7.56,n,7,di);i.trim(-n/2,3.888,t,.176,.162,Bt);for(let c of ie(8,t/8.13,-n/2))i.window(c,2.299,1.091,1.633,"plain"),i.window(c,5.683,1.167,1.905);let a=new me(o.m,[(t+n)*.5,n*.5],Math.PI*.5);for(let c of ie(2,2.849))for(let l of[2.28,5.68])a.window(c,l,1.22,1.769,"plain");let s=t*.5-2.27;return o.body(s,r*.5+2.768,6.574,5.536,6.715,Ce),o.ridge(s,r*.5+2.768,6.574,5.536,6.715,1.584,ze,0),o.chimney(-4.68,.7,9.471),o.gate(-(t+n)*.5-2.127,-r*.5+.118,3.88,2.145),o.finish()}function Il(e){let t=E["T31.20"],r=E["T31.21"],n=E["T31.22"],o=new Ge(We.opposite,e,Fe-Math.PI/2,le(66.08,36.742)),i=o.body(0,0,t,r,n,Bt);for(let g of ie(5,2.822))i.window(g,1.391,1.081,.935,"plain"),i.window(g,4.291,1.152,1.893),i.window(g,7.953,1.142,1.762);for(let g of[2.632,6.148])i.trim(0,g,t+.142,.218,.14,_t);for(let g of[-1,1]){let b=new me(o.m,[g*t*.5,0],g*Math.PI*.5);for(let x of ie(3,2.762))b.window(x,1.378,1.067,.925,"plain"),b.window(x,4.294,1.132,1.852,"plain"),b.window(x,7.965,1.132,1.803,"plain")}o.ridge(0,0,t,r,n,2.737,ze,2);let a=E["T31.26"];o.gate(-t*.5+.164,r/2+a*.5,a,2.373,!0);let s=E["T31.23"],c=E["T31.24"],l=E["T31.25"],f=r*.5+a,u=(s-t)*.5,d=f+c*.5,m=-t*.5,p=m+s,h=o.m,y=l*.666;o.wall(u,d,s,c),h.box([u,d,y/2-.117],[s,c,y+.234],S(ar,.63),M.wood);for(let g of ie(7,s/7,u)){h.box([g,f-.04,1.12],[2.471,.104,2.537],S(ar,.426),M.wood);for(let b of ie(12,.192,g))h.box([b,f-.132,1.098],[.184,.084,2.43],S(ar,.795+.126*Math.sin(b*2.9)),M.wood);for(let b of[.378,1.862])h.box([g,f-.213,b],[2.395,.073,.135],S(ar,.71),M.wood);h.box([g,f-.218,1.114],[.049,.077,2.326],bt,M.iron)}for(let[g,b]of[[m,-1],[p,1]]){h.triangle([g,d-b*c/2,y],[g,d+b*c/2,y],[g,d,l],ar,M.wood);for(let x of ie(23,c/23)){let w=l-Math.abs(x)*2*(l-y)/c;h.box([g+b*.021,d+x,w/2-.044],[.062,c/23-.01,w+.115],S(ar,.749+.066*Math.sin(13*x)),M.wood)}}for(let g of[-1,1]){let b=d+g*(c/2+.299),x=m-.245,w=p+.245,T=g<0?x:w,R=g<0?w:x;h.quad([T,b,y-.075],[R,b,y-.075],[R,d,l],[T,d,l],S(ze,.81),M.iron),h.box([u,b,y-.102],[s+.49,.122,.151],S(ar,.575),M.wood)}return o.finish()}function zl(e){let t=E["T31.10"],r=22.538,n=7.943,o=new Ge(We.post,e,Fe-Math.PI/2-.116,le(-192.58,89.48)),i=o.body(0,0,t,r,n,Ce);for(let a of ie(5,t/5.45))i.window(a,2.348,1.134,1.817,"plain"),i.window(a,5.876,1.193,1.962);return i.trim(0,4.058,t,.147,.175,Bt),o.returns(0,0,t,r,[2.307,5.874],6),o.ridge(0,0,t,r,n,2.171,ze,2),o.finish()}var zm=E["T31.14"],_l=E["T31.15"],Ss=Fe+Math.PI-.091;function Bl(e){let t=_l,r=12.035,n=9.237,o=new Ge(We.gymnasium,e,Ss,le(-131.314,131.895)),i=o.body(0,0,t,r,n,Ce);for(let a of ie(13,t/13.149))Math.abs(a)>t*.5-7.531||(i.window(a,1.017,1.165,.651,"plain"),i.window(a,3.546,1.413,2.073),i.window(a,7.118,1.427,2.209));i.trim(0,5.294,t,.174,.167,_t);for(let a of[-1,1]){let s=a<0?7.77:8.03,c=a*(t-s)*.5,l=o.body(c,-r/2-1.144,s,2.304,n+.496,S(Ar,.983));for(let f of ie(3,s/3.15,c))l.window(f,3.513,1.387,2.121),l.window(f,7.307,1.373,2.594,"arched");o.ridge(c,-r/2-1.144,s,2.304,n+.496,.792,ze,0)}return o.returns(0,0,t,r,[3.546,7.119],4),o.ridge(0,0,t,r,n,2.873,ze,3),o.gate(-t/2-1.933,-r/2-.101,3.662,2.187),o.finish()}var Vl=.974;function Ul(e){let t=E["T31.16"],r=E["T31.17"],n=2.405,o=new Ge(We.smoliny,e,Ss,le(-191.04,142.54)),i=Rs(o,0,0,t,r+n,9.592,n,1,di);for(let m of ie(6,(t-n)/6.223,-n/2))i.window(m,2.219,1.139,1.841,"plain"),i.window(m,5.799,1.149,1.977),i.window(m,8.231,1.124,.879,"plain");let a=new me(o.m,[t*.5,n*.5],Math.PI*.5);for(let m of ie(5,r/5.258))for(let p of[2.219,5.799])a.window(m,p,1.201,1.883,"plain");let s=new me(o.m,[t/2-n/2,-r/2],Math.PI*.25);s.door(0,.15,1.749,2.788),s.window(0,5.798,1.256,2.118);let c=E["T31.18"],l=E["T31.19"],f=-(t+c)*.5-Vl,u=-(r+n-l)*.5,d=o.body(f,u,c,l,7.718,Bt);for(let m of ie(7,c/7.42,f))d.window(m,2.276,1.189,1.794,"plain"),d.window(m,5.737,1.232,1.947);return o.ridge(f,u,c,l,7.718,2.149,at,2),o.finish()}var Ps=new Map([[We.karpychev.key,Rl],[We.razumov.key,Fl],[We.tolga.key,Dl],[We.opposite.key,Il],[We.post.key,zl],[We.gymnasium.key,Bl],[We.smoliny.key,Ul]]);var ye=[.204,.246,.226],xo=[.645,.513,.256],Cl=[.925,.729,.293],Ls=[.537,.367,.281],Nl=[4.237,4.237+E["T28.04"]];function ql(e,t,r,n){for(let i=0;i<14;i++){let a=(i/14-.5)*Math.PI,s=((i+1)/14-.5)*Math.PI;e.tube([0,0,t+r*Math.sin(a)],[0,0,t+r*Math.sin(s)],i?r*Math.cos(a):0,i===13?0:r*Math.cos(s),n,M.iron,24)}}function Ds(e,t,r,n){let o=r/2,i=n?Cl:S(ye,1.56),a=(c,l,f)=>[t[0]+c*o,t[1]+l*o,t[2]+f*o],s=(c,l,f,u,d=1)=>e.tube(c,l,f*o,u*o,S(i,d),M.iron,7);for(let c of[-1,1]){s(a(c*.09,0,0),a(c*.07,0,.257),.019,.046,.83),s(a(c*.08,0,.3),a(c*.46,-.012,.539),.115,.163,.95);for(let l=0;l<9;l++){let f=l/8,u=1-.48*f*f,d=n?.96-.86*f:.7-.441*f;s(a(c*.37,0,.56-.22*f),a(c*u,0,d),.075,.012,.88+.19*(l%2))}n&&(s(a(c*.042,0,.27),a(c*.136,-.06,.665),.107,.046),s(a(c*.136,-.06,.657),a(c*.221,-.066,.686),.088,.068),s(a(c*.189,-.062,.671),a(c*.315,-.088,.62),.063,.004,.73),s(a(c*.176,-.068,.736),a(c*.176,-.068,.802),.032,.065,1.11),s(a(0,0,.23),a(c*.27,.018,.032),.084,.008,.94))}s(a(0,0,.139),a(0,0,.37),.055,.159,.88),s(a(0,0,.37),a(0,0,.543),.159,.062),n?(s(a(0,0,.759),a(0,0,.857),.047,.098),s(a(0,0,.819),a(0,0,.989),.014,.014),s(a(-.041,0,.94),a(.041,0,.94),.014,.014)):(s(a(0,-.018,.397),a(0,-.133,.65),.095,.055),s(a(0,-.131,.656),a(0,-.239,.668),.094,.068),s(a(0,-.205,.654),a(0,-.444,.586),.062,0,1.12))}function Ol(e){for(let o=0;o<4;o++){let i=4.78-o*.54;e.box([0,0,o*.177-.183],[i,i,.724],o===0?O.stone:S(Ls,1.27-o*.042))}for(let[o,i,a,s]of[[.897,2.77,.385,1.02],[1.146,2.54,.133,.92],[2.28,2.163,2.261,.94],[3.491,2.348,.22,.85],[3.694,2.681,.214,1.1],[3.837,2.445,.121,1.02]])e.box([0,0,o],[i,i,a],S(Ls,s));for(let o of[-1,1])e.box([0,o*1.092,2.378],[1.427,.053,1.257],ye,M.iron),e.box([0,o*1.12,2.378],[1.312,.044,1.141],S(ye,1.24),M.iron);let[t,r]=Nl;e.turn(0,0,[[3.89,.948,ye],[3.97,.948,ye],[4.024,.822,xo],[4.109,.827,ye],[t,.683,ye]],28);for(let o of[0,.5])e.tube([0,0,t+(r-t)*o],[0,0,t+(r-t)*(o+.5)],.675-o*.178,.675-(o+.5)*.178,S(ye,1.08-o*.085),M.iron,32);let n=(t+r)*.5;e.tube([0,0,n-.018],[0,0,n+.018],.599,.599,S(ye,.7),M.iron,32),e.turn(0,0,[[r,.494,ye],[r+.103,.58,ye],[r+.152,.576,xo],[r+.338,.777,ye],[r+.429,.79,ye],[r+.51,.674,ye],[r+.54,.135,xo]],28),ql(e,r+1.092,.58,S(ye,1.35)),Ds(e,[0,0,r+1.663],2.239,!0)}function Gl(e){let t=On*.5+.09;return[[...Lo(e),le(e*Gr,hr-t)],[le(e*Gr,hr+t),...Fo(e)]]}function Wl(e){let t=E["T29.06"],r=E["T29.07"];for(let n of[-1,1])for(let[o,i]of Gl(n).entries()){let a=0,s=i.map((u,d)=>(d&&(a+=Xe(i[d-1],u)),a)),c=Math.round(a/r),l=1,f=i[0];for(let u=0;u<=c;u++){let d=a*u/c;for(;l<s.length-1&&s[l]<d;)l++;let m=st(i[l-1],i[l],(d-s[l-1])/(s[l]-s[l-1]));if(!(o===1&&u===c&&n===-1)){let p=u===0||u===c,h=p?.174:.128;e.post(m,t,h,O.plaster);let[y,g,b]=e.at(m,t);e.mesh.box([y,g,b],[h+.038,h+.038,.066],O.stone),p&&e.walls.push(xe(m,Fe,h,h))}if(u>0){for(let p of[.165,t-.174])e.rod(e.at(f,p),e.at(m,p),.038);for(let p=1;p<=5;p++){let h=st(f,m,p/6),[y,g,b]=e.at(h),x=[y,g,b+.158];e.mesh.tube(x,[y,g,b+t-.165],.026,.022,O.iron,M.iron,3)}e.walls.push(Tt(f,m,.123))}f=m}}}function Is(e){let t=Nr,r=Ee(e,t),n=new kr(t,e,r),o=new J;Ol(o);let i=Math.cos(Fe),a=Math.sin(Fe),s=(u,d,m)=>[u*i-d*a,d*i+u*a,m],c=o.data;for(let u=0;u<c.length;u+=Pt)c.set(s(c[u],c[u+1],c[u+2]),u),c.set(s(c[u+3],c[u+4],c[u+5]),u+3);Wl(n);let l=n.mesh.data,f=new Float32Array(c.length+l.length);return f.set(c),f.set(l,c.length),{key:"pillar-1829",source:t,triangles:142,centre:t,angle:0,floor:r,walls:[xe(t,Fe,4.78,4.78),...n.walls],data:f}}var Et=-6.827,Fs=()=>[Io[0]+Math.cos(Fe)*Et,Io[1]+Math.sin(Fe)*Et];function zs(e){let t=new J,r=Io,n=Ee(e,r),{stone:o,plaster:i,iron:a,wood:s}=O,c=E["T29.05"]*.5;t.turn(0,0,[[-.27,c,o],[.197,c,o],[.257,c+.009,i],[.278,c-.157,o],[.081,c-.186,o],[.079,.001,o]],28),t.turn(0,0,[[.067,.431,ye],[.228,.438,ye],[.269,.278,xo],[.81,.151,ye],[.962,.481,ye],[1.064,.545,ye],[1.113,.404,ye],[1.193,.216,xo],[1.216,0,ye]],20),Ds(t,[0,0,1.203],E["T29.04"],!1);let l=E["T29.02"],f=Ee(e,Fs())-n,u=f+E["T29.03"],d=f+E["T29.01"];for(let p of[-.375,.375]){let h=l*p;for(let y of[-.205,.203])t.tube([Et+y*1.2,h,f-.112],[Et+y,h,u],.043,.038,a,M.iron);t.box([Et,h,u-.074],[.592,.06,.073],a),t.tube([Et-.213,h,u-.104],[Et-.315,h,d],.032,.029,a,M.iron)}for(let p=0;p<5;p++)t.box([Et-.228+p*.114,0,u-.024],[.104,l,.048],S(s,1-.062*(p%2)),M.wood);for(let p=0;p<2;p++)t.box([Et-.244-p*.042,0,d-.168+p*.115],[.042,l,.106],s,M.wood);let m=Array.from({length:24},(p,h)=>[r[0]+c*Math.cos(h*Math.PI/12),r[1]+c*Math.sin(h*Math.PI/12)]);return{key:"garden-basin",source:[463,-37],triangles:904,centre:r,floor:n,angle:Fe,walls:[m,xe(Fs(),Fe,.647,l)],data:t.data}}var un=Yt("Z03-B1"),wi=.14,jl=E["T08.04"],[wo,vo]=un.slice(7,9),ln=(jl+wi)*.5/Xe(wo,vo),_s=[ht($r,[(wo[0]-vo[0])*ln,(wo[1]-vo[1])*ln]),ht($r,[(vo[0]-wo[0])*ln,(vo[1]-wo[1])*ln])],Hl=Yt("Z03-O1"),fn=Hl.map(e=>ht(e,[5.33,-11.65]));function Xl(e){let[t,r]=fn,n=E["T08.01"],o=E["T08.02"],a=Xe(t,r)/6-o,s=uo(fn,o+a),c=S(O.plaster,.94);for(let[l,f]of s.entries()){if(l%3===0){let[m,p,h]=e.at(f);e.mesh.box([m,p,h+.414],[a*2.7,a*2.95,n+.153],c),e.mesh.box([m,p,h+n+.033],[.422,.422,.116],O.stone),e.mesh.box([m,p,h+n+.115],[.329,.329,.054],c)}else e.post(f,n+.016,a);if(!l)continue;let u=s[l-1],d=.124;for(let m of[d,n-.053])e.rod(e.at(u,m),e.at(f,m),.052);for(let m=0;m<5;m++){let p=st(u,f,(m+.5)/5),h=y=>{let g=y*Math.PI/6,b=.192*Math.cos(g)/Xe(u,f);return e.at(ht(p,[b*(f[0]-u[0]),b*(f[1]-u[1])]),n*.523+.212*Math.sin(g))};for(let y=0;y<12;y++)e.rod(h(y),h(y+1),.023);e.rod(e.at(p,d),e.at(p,n*.523-.21),.029),e.rod(e.at(p,n*.523+.21),e.at(p,n-.051),.029)}}e.walls.push(Tt(t,r,.282))}function Yl(e,t){let r=E["T05.01"],n=[.689,.579,.443],o=uo(t,.544),i=o.map((a,s)=>{let c=o[Math.max(0,s-1)],l=o[Math.min(o.length-1,s+1)],f=s?on(c,a,1):on(a,l,1),u=s===o.length-1?f:on(a,l,1),[d,m]=ht(f,u),p=r*.5/(d*f[0]+m*f[1]);return[ht(a,[-d*p,-m*p]),ht(a,[d*p,m*p])]});for(let a=1;a<o.length;a++){let[s,c]=i[a-1],[l,f]=i[a],u=a%6===0||t.length>2&&a<6?.021:.063;e.cap([e.at(s,.022),e.at(l,u),e.at(f,u),e.at(c,.022)],.134,S(n,1+.046*Math.sin(a*19))),u>.05&&e.rod(e.at(l,.058),e.at(f,.058),.033,S(O.wood,1.05),M.wood);for(let[d,m]of[[s,l],[c,f]])e.rod(e.at(d,.063),e.at(m,.063),.076,O.plaster,M.wood)}}function $l(e){let t=Yt("Z02-S2"),r=Kr[1].at(-1),n=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...t.slice(1).map((i,a)=>[t[a],i]),[[875,-387],[873,-399]]];for(let i of n){let a=uo(i,1.37);for(let[s,c]of a.entries()){if(s%11>=7||Xe(c,r)<2.9)continue;let l=ht(c,[2+Math.sin(s*7)*.78,Math.cos(s*3)*.65]),f=e.at(l,-.184),u=[f[0]+Math.cos(s)*.092,f[1]-.12,f[2]+.281+Math.sin(s*11)*.065],d=S(O.stone,.68+.23*Math.cos(s*7));e.mesh.tube(f,u,.87,.41,d,M.matte,6),e.mesh.tube(u,[u[0]+.12,u[1]-.09,u[2]+.087],.41,0,d,M.matte,6)}}let o=E["T09.04"];for(let[i,a]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let s=-4;s<=4;s++){let c=ht(a,[Math.cos(i*11+s)*.654,s*.61]),l=e.at(c,-.094),f=[l[0]-.064,l[1]+.137,l[2]+o*(.84+.25*Math.cos(i*8+s))],u=[.275+.052*Math.sin(i+s),.364+.068*Math.cos(s),.143];e.mesh.tube(l,f,.51,.339,u,M.matte,5),e.mesh.tube(f,[f[0]+.17,f[1],f[2]+.18],.339,0,S(u,1.19),M.matte,5)}}function Bs(e){let t=[790,-235],r=new kr(t,e);Xl(r);let n=E["T08.01"],o=st(fn[1],un[1],.12);for(let a of[.154,n-.031])r.rod(r.at(fn[1],a),r.at(o,a),.047);mi(r,[o,...un.slice(1,8),_s[0]],n,2.38,O.iron,8,wi),mi(r,[_s[1],...un.slice(8)],n,2.38,O.iron,8,wi);for(let a of Kr)Yl(r,a);let i=xe(Kr[1].at(-1),0,E["T05.05"],E["T05.05"]);return r.cap(i.map(a=>r.at(a,.031)),.106,[.644,.563,.431]),$l(r),{key:"volga-rail",source:t,triangles:60364,angle:0,centre:t,floor:0,walls:r.walls,data:r.mesh.data}}var rt=[.725,.646,.516],Pr=[.647,.565,.454],Ye=[.847,.783,.672],Vs=[.673,.417,.294],Us=[.275,.326,.298];function Kl(e){let{edge:t,top:r,opening:n}=fe,o=36;function i(s,c,l=0,f=0){let u=Math.PI*(c/o-.5),d=Math.sin(u)*n;return[s*(t+f),d+l*Math.sin(u),Nn(s*t,d)-r+l*Math.cos(u)]}let a=s=>[s[0],s[1],-.36];for(let s=1;s<=o;s++){let c=S(rt,.876+.09*Math.sin(s*37));e.quad(i(1,s-1),i(-1,s-1),i(-1,s),i(1,s),c);for(let l of[-1,1]){let f=i(l,s-1),u=i(l,s);e.quad(f,u,a(u),a(f),Pr);let d=i(l,s-1,0,.126),m=i(l,s,0,.126),p=i(l,s-1,.57,.126),h=i(l,s,.57,.126);e.quad(d,m,h,p,S(Ye,.92+.076*Math.sin(s*3.47))),e.quad(f,u,m,d,rt),e.quad(p,h,i(l,s,.57),i(l,s-1,.57),Pr)}}}function Zl(e,t){let{edge:r,clear:n,start:o,end:i}=fe,a=r-n,s=t*(r+n)*.5,c=i-o,l=(o+i)/2;e.box([s,l,.096],[a*.939,c,.204],rt);for(let f of[.323,.931,1.05])e.box([s,l,f],[.086,c,.072],O.iron,M.iron);for(let f=0;f<=16;f++){let u=o+.29+(c-.58)*f/16;if(f%4===0?(e.box([s,u,.552],[a*.89,.48,1.113],Ye),e.box([s,u,1.13],[a,.569,.105],rt),e.box([s,u,1.204],[a*.8,.486,.072],Ye)):e.box([s,u,.656],[.121,.121,.986],O.iron,M.iron),f!==16)for(let d=1;d<=10;d++){let m=u+d*(c-.58)/176;e.box([s,m,.619],[.039,.039,.693],O.iron,M.iron)}}}function Cs(){let e=new J,{edge:t,start:r,end:n,opening:o}=fe;e.box([0,(r+n)/2,-.216],[2*t,n-r,.44],rt),e.box([0,(r+n)/2,-.497],[2*t+.332,n-r,.176],Ye);for(let i of[-1,1]){let a=i>0?n:r,s=Math.abs(a)-o,c=(a+i*o)/2;e.box([0,c,-6.2],[2*t,s,11.413],Pr);for(let l of[-1,1]){let f=l*(t+.084);e.box([f,c,-1.03],[.265,s,.39],rt),e.box([f,c,-.745],[.36,s,.213],Ye);for(let u=0;u<20;u++){let d=-1.426-u*.449;e.box([l*(t+.016),c,d],[.14,s-.025,.435],S(rt,.94+.051*Math.sin(u*23+i)))}e.box([f,i*(o+.276),-8.67],[.29,.552,4.09],Ye),e.box([f,i*(o+.483),-6.64],[.46,.96,.287],rt)}Zl(e,i)}return Kl(e),{key:"volga-stone",source:[663.8,19.1],triangles:2512,centre:jt,angle:Ht,floor:fe.top,walls:[],data:e.data}}function Jl(e,t,r){let n=E["T25.05"];for(let o of[-1,1]){e.box([t+o*.437,0,r+n*.404],[.095,.978,n*.81],O.chalk,M.wood);for(let i=0;i<5;i++){let a=r+.157+i*.326;e.tube([t+o*.49,-.466,a+.107],[t+o*.49,.466,a-.11],.069,.069,O.iron,M.wood,5)}e.triangle([t-.497,o*.49,r+n*.804],[t+.497,o*.49,r+n*.804],[t,o*.49,r+n-.042],O.chalk,M.wood),e.quad([t,-.584,r+n],[t,.584,r+n],[t+o*.595,.584,r+n*.799],[t+o*.595,-.584,r+n*.799],Us,M.iron)}e.box([t,.466,r+n*.405],[.911,.07,n*.805],O.wood,M.wood),e.box([t,.418,r+.733],[.671,.05,1.388],S(O.wood,.32),M.wood)}function Ql(e,t){let r=E["T26.03"],n=E["T25.06"],o=fe.top-Cr.base,i=-t-r/2;e.box([i,0,o-.179],[r+.061,n,.356],S(O.wood,.82),M.wood);for(let a of[-1,1]){e.box([i,a*n*.478,o+.795],[r,.069,.11],O.iron,M.iron),e.tube([-t,-a*n*.358,o-3.61],[-t-r*.79,-a*n*.358,o-.19],.127,.127,O.wood,M.wood);for(let s=0;s<7;s++)e.box([-t-s*r/6,a*n*.478,o+.39],[.071,.071,.891],O.iron,M.iron)}Jl(e,i-.725,o)}function e1(e,t,r){let o=fe.top-Cr.base+2.69;e.box([t,0,o-1.355],[.22,2*1.77,2.77],Vs);for(let i=1;i<=20;i++){let a=(s,c,l)=>[l,Math.cos(s*Math.PI/20)*c,o+Math.sin(s*Math.PI/20)*c];e.triangle([t+.121,0,o],a(i,1.77,t+.121),a(i-1,1.77,t+.121),Vs),e.quad(a(i-1,1.77,t+.21),a(i,1.77,t+.21),a(i,1.77+.383,t+.21),a(i-1,1.77+.383,t+.21),S(Ye,i%2?.92:1))}for(let i of[-1,1])e.box([t,i*(1.77+.196),o-1.406],[.419,.387,2.842],Ye);for(let i=1;i<23;i++){let a=i*.186-2.706,s=a<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-a*a));s>0&&e.box([t+.136,0,o+a],[.033,s*2,.011],Pr)}e.box([-t,0,o-1.27],[.319,1.639,2.656],S(O.wood,.58),M.wood);for(let i of[o-.37,o-2.13])e.box([-t-.177,0,i],[.09,1.64,.073],O.iron,M.iron);for(let i of[-1,1])e.box([-t-.08,i*.899,o-1.27],[.31,.182,2.793],rt);e.box([-t,0,o+.147],[.531,2.239,.21],Ye);for(let i of[-1,1])for(let a of[-.57,0,.57])e.box([a*t,i*r,2.76],[.71,.196,1.014],Pr),e.box([a*t,i*(r+.107),2.556],[.353,.04,.647],O.iron)}function Ns(){let{width:e,depth:t,u:r,v:n}=Cr,o=na(r,n),i=new J,s=(Math.min(e,t)+.84)*.5*Math.tan(E["T25.03"]*Math.PI/180),c=E["T25.04"]-s,l=e*.5,f=t*.5;i.box([0,0,(c-1.55)/2],[e,t,c+1.55],S(Ye,.938)),i.box([0,0,-.094],[e+.491,t+.491,2.29],rt);for(let[u,d,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[c-.52,.425,.416],[c-.178,.289,.714]])i.box([0,0,u],[e+m,t+m,d],u>4?Ye:rt);for(let u of[-1,1]){for(let d of[-1,1]){i.box([u*(l-.461),d*(f-.461),c*.48],[1.227,1.227,c*.96],rt);for(let m of[1.328,5.48,10.5,c-.691])i.box([u*(l-.461),d*(f-.461),m],[1.391,1.391,.304],Ye)}for(let d of[7.705,12.676])for(let m of[-1,0,1]){let p=d>11?1.179:1.689;for(let h of[0,1]){if(!h&&m===0&&d<10)continue;let y=u*(h?f:l),g=(b,x,w,T,R)=>{let P=h?[m*4.06,y+u*b,d+T]:[y+u*b,m*4.06,d+T];i.box(P,h?[w,x,p]:[x,w,p],R)};g(.016,.16,1.19,0,Pr),g(.102,.039,.897,0,S(O.panes,.716));for(let b of[-.272,0,.272])i.box(h?[m*4.06+b,y+u*.142,d]:[y+u*.142,m*4.06+b,d],[.045,.045,p+.023],O.iron,M.iron);i.box(h?[m*4.06,y,d-p*.5]:[y,m*4.06,d-p*.5],h?[1.38,.331,.15]:[.331,1.38,.15],Ye)}}}return e1(i,l,f),Ql(i,l),Wt(i,[0,0,c],e+.84,t+.84,s,Us),{key:"volga",source:[698,2.8],triangles:2716,centre:o,angle:Ht,floor:Cr.base,walls:[xe(o,Ht,e+.52,t+.52)],data:i.data}}var qs=new Map([...Ps,[xi.key,As],[yi.key,vs],[Po.key,ta],["volga-stone",Cs],["volga",Ns],["volga-rail",Bs],["pillar-1829",Is],["garden-basin",zs]]);function Os(e,t,r){let n=r.linden.map(l=>{let f=e.draws.find(u=>u.start===l&&u.offset>0);if(!f)throw new Error("В выпуске не найдена ближняя модель липы.");return f}),o=0,i=0;for(let l of n){let f=1/0,u=-1/0;for(let d=l.start;d<l.start+l.length;d++){let m=t.indices[d]*3;o=Math.max(o,t.xyz[m+1]),f=Math.min(f,t.xyz[m]),u=Math.max(u,t.xyz[m])}i=Math.max(i,u-f)}if(!(i>0&&o>0))throw new Error("Пустая модель липы.");let a=t.instances.length/8,s=new Float32Array(t.instances.length+(Gn.length+zo.length)*8);s.set(t.instances);function c(l,f){let u=r.members.get(l)?.[0];if(!u)return;let d=new Map;for(let m of f){let[p,h]=m.root,y=Math.floor(p/36)+Math.floor(h/36)*128,g=d.get(y)??[];g.push(m),d.set(y,g)}for(let m of d.values()){let p=a,h=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let{root:[y,g],angle:b,width:x,height:w}of m){let T=he(e.heights,y,-g);if(!T||T<0)throw new Error("Посадка за границей суши.");let R=x/i;s.set([y,T,-g,b,R,w/o,R,.975+.052*Math.sin(y*11+g)],8*a++);let P=x*.65;h[0]=Math.min(h[0],y-P),h[1]=Math.min(h[1],T-1),h[2]=Math.min(h[2],-g-P),h[3]=Math.max(h[3],y+P),h[4]=Math.max(h[4],T+w+.14),h[5]=Math.max(h[5],-g+P),e.barriers.push({id:u,circle:[y,-g,.23*R]})}for(let y of n)e.draws.push({...y,box:[...h],offset:p,count:m.length})}}c("pillar-1829",Gn),c("volga-rail",zo),t.instances=s}function t1(e,[t,r],n,o,i){let a=e.filter(s=>s.pass==="masonry"&&s.offset===0&&s.box[0]>=t-n&&s.box[3]<=t+n&&s.box[2]>=-r-o&&s.box[5]<=-r+o);if(a.reduce((s,c)=>s+c.length,0)!==i*3)throw new Error("Изменилась геометрия базового выпуска. Проверьте привязку Стрелки.");return a}function vi(e,[t,r,n],o=!1){let i=0;if(e.draws=e.draws.filter(a=>a.start<r||a.start>=n||a.pass!=="masonry"||a.offset!==0?!0:(i+=a.length,!1)),i!==n-r)throw new Error("Выпуски замены и геометрии не совпадают.");o||(e.barriers=e.barriers.filter(a=>a.id!==t))}function Ti(e){let{landmark:t,belfry:r}=e.place??{};return mt(e.year)&&t?.key==="usp-19"&&r?.key==="bell-19"&&[t,r].every(n=>e.barriers.some(o=>o.id===n.id))}function Gs(e,t,r){let n=e.place;if(!Ti(e)||!n?.belfry)return;let o=n.belfry,i=r?[Ia(e,t.instances,r.values)]:[];if(r){e.paving=r.paving,e.barriers=[...e.barriers,...r.barriers];for(let b of r.retired)vi(e,b);for(let b of r.skyline){let x=r.members.get(b.key),w=hs(b.key,(T,R)=>he(e.heights,T,-R),b.floor);if(x){if(x[0]!==b.id)throw new Error("В выпуске изменились церкви за садом.");vi(e,x,!w?.includesBase)}if(i.push(is(b)),w){i.push(fi({...b,data:w.data}));for(let T of w.walls)e.barriers.push({id:b.id,points:T.toReversed().map(([R,P])=>[R,-P])})}}}let[a,s]=Gt,[c,l]=Cn;if(Math.hypot(o.x-c,o.z+l)>.01)throw new Error("Изменилась привязка колокольни.");let f=t1(e.draws,Cn,9.33,9.33,13272),u=Math.min(...f.map(b=>b.box[1])),d=Math.max(...f.map(b=>b.box[4])),m=Qi/(d-u),p=Ee((b,x)=>he(e.heights,b,-x),Gt),h=a-c,y=l-s,g=new Set;for(let b of f){for(let x=b.start;x<b.start+b.length;x++){let w=t.indices[x];if(g.has(w))continue;g.add(w);let T=3*w;t.xyz[T]+=h,t.xyz[T+1]=p+(t.xyz[T+1]-u)*m,t.xyz[T+2]+=y;let R=4*w,P=t.normals,k=127/(Math.hypot(P[R],P[R+1]/m,P[R+2])||127);P[R]=Math.round(P[R]*k),P[R+1]=Math.round(P[R+1]/m*k),P[R+2]=Math.round(P[R+2]*k)}for(let x of[0,3])b.box[x]+=h,b.box[x+1]=p+(b.box[x+1]-u)*m,b.box[x+2]+=y}if(e.barriers=e.barriers.map(b=>b.id===o.id&&"points"in b?{id:b.id,points:b.points.map(([x,w])=>[x+h,w+y])}:b),e.place={...n,belfry:{...o,x:a,z:-s}},e.probe=[a+14,p+4.5,-s],r)for(let[b,x]of qs){let w=r.members.get(b);if(!w)continue;let[T,R,P]=w,k=x((z,L)=>he(e.heights,z,-L));if(P-R!==k.triangles*3)throw new Error("Изменилась модель "+b);vi(e,w);for(let z of k.walls)e.barriers.push({id:T,points:z.toReversed().map(([L,A])=>[L,-A])});i.push(fi(k))}r&&Os(e,t,r),ns(e,t,i)}var Ws=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],dn=Ws.length,js=/^[a-z0-9_-]{1,60}$/,Mi=[586,16,400,512];async function Hs(e,t,r,n){D(ue(e)&&e.era===r.terrain&&Me(e.bounds,4)&&e.bounds.every((u,d)=>u===n[d])&&_n(e.heights,n)&&Me(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&Me(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(Vr),"план местности");let o=[],i=new Set,a=e.growth;D(a===void 0||ue(a),"посадки");let s=a&&Object.hasOwn(a,t)?a[t]:{};D(ue(s),"посадки этого года");let c=new Map;for(let[u,d]of Object.entries(s))D(/^[1-9]\d{0,8}$/.test(u)&&typeof d=="number"&&d>=.45&&d<1,"размер посадки"),c.set(Number(u),d);let l=0;for(let u of e.entries){D(Array.isArray(u)&&u.length===6,"размещение");let[d,m,p,h,y,g]=u;if(D(Number.isInteger(d)&&d>l&&d<=4294967295&&typeof m=="string"&&js.test(m)&&Number.isInteger(p)&&Number.isInteger(h)&&p<h&&Me(y,dn)&&y.slice(4,8).every(b=>b>0)&&(g===null||ue(g)),"объект календаря"),l=d,!(t<p||t>=h)){if(g!==null){if(D(!c.has(d),"посадка не может перемещаться"),!Object.hasOwn(g,t))continue;let b=g[t];D(Me(b,2),"положение на реке");let x=y.slice();x[0]=b[0],x[2]=b[1],o.push({id:d,key:m,transform:x})}else if(c.has(d)){D(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(m),"вид посадки");let b=y.slice(),x=c.get(d)??1;for(let w=4;w<=6;w++)b[w]*=x;o.push({id:d,key:m,transform:b})}else o.push({id:d,key:m,transform:y});i.add(d)}}D(o.length===r.objects,"число объектов");for(let u of c.keys())D(i.has(u),"посадка вне своего интервала");let f=new DataView(new ArrayBuffer(o.length*4));for(let[u,{id:d}]of o.entries())f.setUint32(u*4,d,!0);await vt(f.buffer,{bytes:f.byteLength,sha256:r.selection},"состав квартала");for(let u of[r.landmark,r.belfry])u&&D(o.some(d=>d.id===u.id&&d.key===u.key&&d.transform[0]===u.x&&d.transform[2]===u.z),"ориентир");return D(r.chambers===o.some(u=>u.key==="chambers"),"палаты"),{active:o,heights:e.heights,bounds:n,barriers:e.barriers.filter(u=>i.has(u.id)).map(u=>{let d=c.get(u.id);if(d===void 0)return u;D("circle"in u,"ствол посадки");let[m,p,h]=u.circle;return{id:u.id,circle:[m,p,h*d]}}),sun:e.sun,cover:e.texture}}function Xs(e){D(e.byteLength>=20,"заголовок слоя");let t=new DataView(e).getUint32(0,!0);D(t>0&&t<=128*1024&&t+20<=e.byteLength,"описание слоя");let r=zt(e.slice(4,4+t));D(ue(r)&&ue(r.entries)&&Array.isArray(r.draws)&&r.draws.every(dr),"пакет моделей");let n=new Map,o=r.draws.slice();for(let[a,s]of Object.entries(r.entries)){let c=Array.isArray(s)?s:[s];D(js.test(a)&&c.length>0&&c.every(dr),"шаблон объекта"),n.set(a,c),o.push(...c)}D(o.length>0&&o.every(a=>!a.cull&&!a.omitFromProbe&&a.count===1&&a.offset===0),"группы слоя");let i=e.slice(4+t);return{base:r.draws,prototypes:n,mesh:mr(i,{draws:o,byteLength:i.byteLength})}}function r1(e,t,r){let[n,o,i,a,s,c,l]=r,f=Math.cos(a),u=Math.sin(a),d=r[11],m=(t[0]+t[3])*s*.5,p=(t[2]+t[5])*l*.5,h=(t[3]-t[0])*s*.5,y=(t[5]-t[2])*l*.5,g=n+f*m+u*p,b=i-u*m+f*p,x=Math.abs(f)*h+Math.abs(u)*y,w=Math.abs(u)*h+Math.abs(f)*y;e[0]=Math.min(e[0],g-x),e[1]=Math.min(e[1],o+t[1]*c+m*d-Math.abs(d)*h),e[2]=Math.min(e[2],b-w),e[3]=Math.max(e[3],g+x),e[4]=Math.max(e[4],o+t[4]*c+m*d+Math.abs(d)*h),e[5]=Math.max(e[5],b+w)}function o1(e,t,r,n){let o=new Map;function i(a){let{transform:s,key:c}=a,l=r.get(c);D(l,c);let f=a.id===0?24:c.endsWith("-far")?144:c.endsWith("-near")?36:64,u=a.id===t.landmark?.id,d=`${c}/${Math.floor(s[0]/f)}/${Math.floor(s[2]/f)}/${Number(u)}`,m=o.get(d);m||(m={parts:l,boxes:l.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:u},o.set(d,m)),m.rows.push(s);for(let p=0;p<l.length;p++)r1(m.boxes[p],l[p].box,s)}for(let a of e.active)i(a);for(let a of n)i(a);return o.values()}function Ys(e,t,r,n,o){let i=0,a=0;for(let{mesh:k}of n)i+=k.xyz.length/3,a+=k.indices.length;let s=1+r.active.length+o.length,c=i*24+a*4+s*dn*4;D(c<=64*1024*1024,"память сцены");let l={xyz:new Float32Array(i*3),normals:new Int8Array(i*4),paint:new Uint8Array(i*4),uv:new Uint16Array(i*2),indices:new Uint32Array(a),instances:new Float32Array(s*dn)},f=[],u=new Map,d=0,m=0;for(let{mesh:k,base:z,prototypes:L}of n){l.xyz.set(k.xyz,d*3),l.normals.set(k.normals,d*4),l.paint.set(k.paint,d*4),l.uv.set(k.uv,d*2);for(let _=0;_<k.indices.length;_++)l.indices[m+_]=k.indices[_]+d;let A=_=>({..._,start:_.start+m});f.push(...z.map(A));for(let[_,V]of L){D(!u.has(_),"дублирующаяся модель");let C=_==="demidov-fire"?1:_==="demidov-works"?.72:_==="demidov-remains"?.51:0;u.set(_,V.map(W=>{let I=A(W);return C&&I.pass==="masonry"&&(I.soot=C),I}))}d+=k.xyz.length/3,m+=k.indices.length}l.instances.set(Ws);let p=1;for(let k of o1(r,t,u,o)){let z=k.rows.length;for(let[L,A]of k.parts.entries()){let _={...A,box:k.boxes[L],offset:p,count:z};_.pass==="meadow"&&(_.box[1]-=.5),k.omit&&(_.omitFromProbe=!0),f.push(_)}for(let L of k.rows)l.instances.set(L,p++*dn)}D(p===s,"диапазоны экземпляров");let h=t.landmark?.x??719,y=t.landmark?.z??282,g=he(r.heights,h,y);D(g!==null,"опора для отражений");let{bounds:b,heights:x,barriers:w,sun:T,cover:R}=r,P=So({version:1,year:e,coordinates:"east,up,south/m",bounds:b,lightRect:Mi,sun:T,cover:R,byteLength:c,heights:x,barriers:w,draws:f,probe:[h,g+4.5,y],place:t},e);return{mesh:l,scene:P}}function $s(e,t){let r=document.createElement("canvas");r.width=e,r.height=t;let n=r.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!n)throw new Error("Браузер не поддерживает построение плана квартала.");return n}function Ks(e,t,r){let[,,,n,o]=e.cover,i=$s(n,o);for(let c of t)D(c.width===n&&c.height===o,"размер покрытия");i.drawImage(t[0],0,0);let a=i.getImageData(0,0,n,o),s=a.data;if(t.length===2){i.drawImage(t[1],0,0);let c=i.getImageData(0,0,n,o).data;for(let l=0;l<s.length;l++)s[l]=Math.round(s[l]+(c[l]-s[l])*r)}return a}function Zs(e,t){let[r,n,o,i]=e.bounds,[a,s,c,l]=e.cover,f=83667;function u(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}let d=[],m=Math.floor((o-r+40)*(i-n+40)*1.24);for(let p=0;p<m;p++){let h=r-20+u()*(o-r+40),y=n-20+u()*(i-n+40),g=u(),b=u()+u()+u()-1.5,x=u()*Math.PI*2,w=u(),T=u(),R=4*(Math.round((y-s)/c)*l+Math.round((h-a)/c)),P=Math.min(1,(t[R+1]-t[R]-6)/19);if(!(P>0))continue;let k=Math.sin(h*.71+y*.48)+Math.cos(y*1.35+.6*Math.sin(h*.53))+Math.sin(y*.29+h*.37);if(P*(.52+.22*k)<=g)continue;let z=he(e.heights,h,y);if(z===null||z<=.19)continue;let L=Math.max(.39,Math.min(1.73,.88+.13*k+.54*b));d.push({id:0,key:T<.043?"flower":"blade",transform:[h,z-.017,y,x,L,L,L,.7+.38*w+.023*k,1,1,1,0,1,1,1,0]})}return d}function Ei(e,t=Mi){let[r,n,o,i]=t,a=e.heights.district?1:2,s=a*o,c=a*i,l=$s(s,c);l.fillStyle="#e9e9e9",l.fillRect(0,0,s,c);let f=h=>(h-r)*a,u=h=>(h-n)*a;for(let h of e.barriers){if(!("circle"in h))continue;let[y,g,b]=h.circle,x=(2+6.5*b)*a,w=l.createRadialGradient(f(y),u(g),0,f(y),u(g),x);w.addColorStop(0,"#0000008c"),w.addColorStop(1,"#00000000"),l.fillStyle=w,l.fillRect(f(y)-x,u(g)-x,x*2,x*2)}l.fillStyle="#5c5c5c",l.shadowColor="#000000cb",l.shadowBlur=3*a;for(let h of e.barriers)if("points"in h){l.beginPath();for(let[y,g]of h.points)l.lineTo(f(y),u(g));l.closePath(),l.fill()}let d=l.getImageData(0,0,s,c),m=d.data,p=e.heights;for(let h=0;h<c;h++){let y=(n+(h+.5)/a-p.z)/p.pitch,g=Math.floor(y);for(let b=0;b<s;b++){let x=(r+(b+.5)/a-p.x)/p.pitch,w=Math.floor(x),T=(h*s+b)*4;if(m[T]=255,m[T+2]=0,w<0||g<0||w>=p.width-1||g>=p.depth-1)continue;let R=g*p.width+w,P=p.samples,k=p.district?P[R+(x-w+y-g>1?p.width+1:0)]:P[R+(x-w>y-g?1:p.width)],z=Math.hypot(k-P[R+(p.district?p.width:0)],P[R+(p.district?1:p.width+1)]-k)/p.pitch;m[T+2]=230*z,m[T+1]*=1-.14*Math.min(z,1)}}return d}async function pn(e,t,r,n){let o=document.getElementById(`file-${e}`);if(o){let c=o.textContent.trim();D(c.length<=Math.ceil(r/3)*4,e);let l=atob(c),f=new Uint8Array(l.length);for(let u=0;u<l.length;u++)f[u]=l.charCodeAt(u);return f.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let i=e==="manifest.json"?"walk.json":e,a={asset:i,expectedVersion:t.slice(0,16)},s;try{let c=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${t.slice(0,16)}`;s=await fetch(c,{signal:n,credentials:"omit",redirect:"error",cache:"default"});let l=Ro(s,i,t);return await ao(l,r)}catch(c){throw n.aborted&&n.reason?.name==="TimeoutError"?new de("TIMEOUT","fetch",a):(n.throwIfAborted(),Je(c,"FETCH","fetch",a))}}async function n1(e,t,r){let n=0;async function o(){for(;n<e.length;)t.throwIfAborted(),await r(e[n++])}await Promise.all(Array.from({length:Math.min(4,e.length)},o))}function Js({images:e,mesh:t,square:r}){let n=t.xyz.buffer;r&&"transfer"in n&&typeof n.transfer=="function"&&n.transfer(0);for(let o of Object.values(e))o!==e.cover&&o.close();return e.cover}async function Qs(e){Wi(!0);let t=await pn("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return Ki(zt(await vt(t,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:t.byteLength},"walk.json")),"web")}var mn=class{#e=new Map;#t;#r=0;constructor(t=6*1024*1024){this.#t=t}get bytes(){return this.#r}get(t){let r=this.#e.get(t);return r&&(this.#e.delete(t),this.#e.set(t,r)),r}keep(t,r){if(!(r.byteLength>this.#t||this.#e.has(t))){for(let[n,o]of this.#e){if(this.#r+r.byteLength<=this.#t)break;this.#e.delete(n),this.#r-=o.byteLength}this.#e.set(t,r),this.#r+=r.byteLength}}};async function Ai(e,t,r){try{D(e.byteLength>=18,"gzip");let n=new DataView(e).getUint32(e.byteLength-4,!0);D(n>0&&n<=t,"размер слоя");let o=await Mr(e,n);return D(o.byteLength===n,"распаковка"),o}catch(n){throw Je(n,"GZIP_STREAM","unpack",{asset:r,bytes:e.byteLength})}}async function ec(e,t,r,n,o,i){let a=new AbortController,s=AbortSignal.any([r,a.signal]);s.throwIfAborted(),D(qt(t,e),"нет даты в календаре");let c=e.calendar[t],l={},f=new Set;async function u(y){let g=e.files[y],b=y.startsWith("cal-")?i:void 0,x=b?.get(g.sha256);if(x)return x;let w=await vt(await pn(y,g.sha256,g.bytes,s),g,y);return s.throwIfAborted(),b?.keep(g.sha256,w),w}async function d(y){let g=typeof y=="string"?new Blob([await u(y)],{type:"image/webp"}):y;s.throwIfAborted();let b=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new de("WEBP_DECODE","image",typeof y=="string"?{asset:y,expectedVersion:e.files[y].sha256.slice(0,16)}:{})});return s.aborted&&(b.close(),s.throwIfAborted()),f.add(b),D(b.width>0&&b.width<=4096&&b.height>0&&b.height<=4096,"размер материала"),b}let m=0;async function p(y,g){await n1(y,s,async b=>{await g(b),s.aborted||n(14+Math.round(68*(++m/y.length)))}),s.throwIfAborted()}let h=ce.filter(y=>!Ot(y)&&!o?.(y));try{if(je(t)){let L=e.editions[t],A=So(zt(await u(L.scene)),t);D(A.bounds.every((j,oe)=>j===e.zone.bounds[oe])&&(!e.sites||A.selection===c.selection),"контур и состав квартала"),A.place=c,s.throwIfAborted(),n(14);let _,V=Ti(A),C=ce.filter(j=>(Ot(j)||h.includes(j))&&!(V&&(j==="reflection"||j==="walls"||j==="landlight"))),W,I,H=["geometry"];if(V&&H.push("district"),H.push(...C),await p(H,async j=>{j==="geometry"?_=mr(await Ai(await u(L.geometry),A.byteLength,L.geometry),A):j==="district"?I=await rs(s):l[j]=await d(Fn(t,j))}),D(_&&C.every(j=>l[j])&&(!V||I),"комплект"),mt(t)){let{heights:j,bounds:oe,barriers:Z}=A;Gs(A,_,I),W=Qa(A,e,{heights:j,bounds:oe,barriers:Z}),V&&(l.landlight=await d(Ei(A,A.lightRect)))}return D(l.cover&&l.landlight&&l.cover.width===A.cover[3]&&l.cover.height===A.cover[4],"координаты земли"),{scene:W?{...A,barriers:[...A.barriers,...W.barriers]}:A,mesh:_,images:{...l,cover:l.cover,landlight:l.landlight},square:W}}let y=await Hs(zt(await Ai(await u(c.plan),4*1024*1024,c.plan)),t,c,e.zone.bounds);s.throwIfAborted(),n(14);let g=[],b=new Map,x=[];for(let L of h)x.push(async()=>{l[L]=await d(Fn(St,L))});for(let[L,A]of c.maps.entries())x.push(async()=>{g[L]=await d(A)});let w=[c.ground,In,...c.layers];for(let L of w)x.push(async()=>{let A=await Ai(await u(L),8388608,L);s.throwIfAborted(),b.set(L,Xs(A))});await p(x,L=>L()),D(1+x.length===h.length+zn(c).length,"опись слоёв");let T=Ks(y,g,c.blend);for(let L of g)L.close(),f.delete(L);let R=w.map(L=>{let A=b.get(L);return D(A,L),A}),P=Ys(t,c,y,R,Zs(y,T.data)),k=await d(T),z=await d(Ei(y));return s.throwIfAborted(),n(84),{...P,images:{...l,cover:k,landlight:z}}}catch(y){a.abort();for(let g of f)g.close();throw y}}var hn=class{#e;#t=null;#r;#o=!1;constructor(t,r){this.#e=t,this.#r=r}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let t=this.#t;this.#t=null,t?.controller.abort()}dispose(){this.#o||(this.#o=!0,this.cancel(),this.#r.release(this.#e))}reposition(t){if(this.#o||this.#t||t.year!==this.#e.world.year)return!1;let r={...this.#e,world:t};try{this.#r.paint(r)}catch{return this.#r.paint(this.#e),!1}return this.#e=r,!0}select(t){if(this.#o||t===this.pending||(this.cancel(),t===this.current.world.year))return;let r={year:t,controller:new AbortController};return this.#t=r,this.#n(r)}async#n(t){let r=this.#r,n=this.current,o=t.controller.signal,i;try{if(i=await r.prepare(t.year,n.world.pose,o),this.#t!==t)return;if(i.visit.world.year!==t.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await r.nextFrame(o),this.#t!==t)return;try{r.paint(i.visit)}catch(a){throw r.paint(n),a}}catch(a){this.#t===t&&(this.#t=null,t.controller.abort(),r.failed(t.year,a));return}finally{i&&this.#t!==t&&r.release(i.visit)}this.#e=i.visit,this.#t=null;try{r.commit(i.visit,i.message)}finally{r.release(n)}}};function sr(e){return new Promise((t,r)=>{e.throwIfAborted();let n=requestAnimationFrame(()=>{e.removeEventListener("abort",o),t()}),o=()=>{cancelAnimationFrame(n),r(e.reason)};e.addEventListener("abort",o,{once:!0})})}var ki={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function bn(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function gn(e,t){if(je(t))return ki[t];let r=e.calendar[t],n=bn(r),o=r.landmark?.name??n,i=l=>l.startsWith("Успенский")?l:l.replace(/^./u,f=>f.toLocaleLowerCase("ru")),a=r.belfry?` Рядом стоит ${i(r.belfry.name)}.`:"",s=r.landmark?`В центре участка — ${i(o)}.${a}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!r.landmark){let l=e.years.find(u=>u>t&&e.calendar[u].landmark);r.chambers&&(s="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let f=l&&e.calendar[l].landmark;f&&(s+=` В ${l} году в реконструкции появится ${i(f.name)}.`)}let c=r.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:o,landmark:n,story:s,route:c}}function tc(e,t){let r=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:n,z:o,yaw:i}=t.pose,a=t.ground.safe(n,o,t.onBridge?"deck":"ground");if(!a)return r;let s=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[c,l]of s){let f=i+c*Math.PI/2,u=Math.sin(f)*1.6,d=-Math.cos(f)*1.6,m=t.ground.move(a,u,d);if(Math.hypot(m.x-n-u,m.z-o-d)<1e-6)return`${r} Можно пройти ${l}.`}return r}function rc(e,t){let r=A=>{let _=e.querySelector(`#${A}`);if(!_)throw new Error(`Нет элемента календаря ${A}`);return _},n=r("calendar"),o=r("highlights"),i=r("chronology"),a=r("dateGrid"),s=r("century"),c=r("older"),l=r("newer"),f=r("backToEras"),u=new Map,d=new Map,m=[],p=0,h,y=A=>Math.ceil(A/100),g=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function b(A){a.replaceChildren(),s.replaceChildren(),u.clear(),d.clear(),m=A.years,r("calendarLabel").textContent=`Все ${m.length} дат`,r("dateRange").textContent=`${m[0]}–${m.at(-1)}`;for(let[_,V]of m.entries()){let C=y(V),W=d.get(C);if(!W){let j=`${g[C-11]} век`,oe=m.filter(U=>y(U)===C),Z=`${j} · ${oe[0]}–${oe.at(-1)}`;s.add(new Option(Z,String(C))),W=document.createElement("div"),W.className="date-group",W.setAttribute("role","group"),W.setAttribute("aria-label",j),a.append(W),d.set(C,W)}let I=document.createElement("button"),H=gn(A,V).title;I.type="button",I.className="calendar-year",I.dataset.date=String(V),I.tabIndex=-1,I.textContent=String(V),I.setAttribute("aria-label",`${V} год. ${H}`),I.title=H,I.addEventListener("click",()=>t(V)),I.addEventListener("keydown",j=>P(j,_)),I.addEventListener("focus",()=>w(I)),W.append(I),u.set(V,I)}}let x;function w(A){x&&(x.tabIndex=-1),x=A,x.tabIndex=0}function T(A,_,V=!1){let C=d.get(A);if(!C)return;for(let[H,j]of d)j.hidden=H!==A;s.value=String(A),c.disabled=s.selectedIndex<=0,l.disabled=s.selectedIndex>=s.length-1,a.scrollTop=0;let W=_??(y(p)===A?p:void 0),I=W!==void 0?u.get(W):C.querySelector("button");I&&(w(I),V&&I.focus({preventScroll:!0}),I.scrollIntoView({block:"nearest"}))}function R(A,_=!1){let V=s.options[s.selectedIndex+A];V&&T(Number(V.value),void 0,_)}function P(A,_){let V=d.get(y(m[_]));if(!V||A.ctrlKey||A.metaKey||A.altKey)return;let C=getComputedStyle(V).gridTemplateColumns.split(" ").length,W={ArrowDown:C,ArrowUp:-C,ArrowRight:1,ArrowLeft:-1,Home:-_,End:m.length-1-_};if(A.key==="PageUp"||A.key==="PageDown")A.preventDefault(),R(A.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(W,A.key)){A.preventDefault();let I=m[Math.min(m.length-1,Math.max(0,_+W[A.key]))];y(I)!==Number(s.value)?T(y(I),I,!0):u.get(I)?.focus()}}function k(A){i.hidden=!A,o.hidden=A,n.setAttribute("aria-expanded",String(A)),r("eraTitle").textContent=A?"Календарь":"Год прогулки",e.scrollTop=0,A&&T(y(p),p,!0)}function z(A){u.get(p)?.removeAttribute("aria-current"),p=A,u.get(A)?.setAttribute("aria-current","date")}function L(A){h!==A&&(h&&u.get(h)?.removeAttribute("data-pending"),h=A,A&&u.get(A)?.toggleAttribute("data-pending",!0))}return c.addEventListener("click",()=>R(-1)),l.addEventListener("click",()=>R(1)),s.addEventListener("change",()=>T(Number(s.value))),n.addEventListener("click",()=>k(!0)),f.addEventListener("click",()=>{k(!1),n.focus({preventScroll:!0})}),{configure:b,show:k,update:z,progress:L}}function q(e){let t=document.querySelector(e);if(!t)throw new Error(`Отсутствует элемент интерфейса ${e}`);return t}function Ri(e,t){e.addEventListener("click",r=>{if(r.target!==e)return;let n=e.getBoundingClientRect();(r.clientX<n.left||r.clientX>n.right||r.clientY<n.top||r.clientY>n.bottom)&&t()})}function oc(e){let t=q("#eras"),r=q("#stop"),n=q("#awaiting"),o=q("#yearMenu"),i=q("#badge"),a=qe.map(g=>q(`.era[data-year="${g}"]`)),s=qe[0],c=rc(t,y),l;function f(g){l=g,c.configure(g)}function u(g){s=g,c.update(g);let b=gn(l,g);q(".date span").textContent=`${g} год`,q(".year").textContent=String(g),i.setAttribute("aria-label",`Стрелка, ${g} год. Сменить год`),q("#landmark").textContent=b.landmark,q("#chapter").textContent=b.story,q("#directions").textContent=b.route,q("#now").textContent=`Сейчас · ${g} год`,q("#detailsYear").textContent=`Ярославль · ${g} год`;for(let[x,w]of a.entries())w.setAttribute("aria-pressed",String(qe[x]===g))}function d(g,b=0){c.progress(g),r.hidden=g===void 0;for(let[x,w]of a.entries())w.toggleAttribute("data-pending",qe[x]===g);n.textContent=g?`Загружается ${g} год${b?` · ${b}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function m(){t.open||!e.available()||(e.freeze(),d(),t.showModal(),c.show(!je(s)),je(s)&&a[qe.indexOf(s)].focus({preventScroll:!0}))}function p(){t.open&&(t.close(),d(),e.resume())}function h(){t.open&&(e.cancel(),p())}function y(g){t.open||m(),t.open&&(g===s?h():e.select(g))}for(let[g,b]of a.entries())b.addEventListener("click",()=>y(qe[g])),b.addEventListener("keydown",x=>{let w=["ArrowLeft","ArrowUp"].includes(x.code)?-1:["ArrowRight","ArrowDown"].includes(x.code)?1:0;w&&(x.preventDefault(),a[(g+w+a.length)%a.length].focus())});return o.addEventListener("click",m),i.addEventListener("click",m),r.addEventListener("click",h),q("#eraClose").addEventListener("click",h),t.addEventListener("cancel",g=>{g.preventDefault(),h()}),Ri(t,h),document.addEventListener("keydown",g=>{g.ctrlKey||g.metaKey||g.altKey||g.repeat||!e.available()||(g.code==="KeyT"?(g.preventDefault(),t.open?h():m()):/^Digit[123]$/.test(g.code)&&(g.preventDefault(),y(qe[Number(g.code.slice(-1))-1])))}),{dialog:t,menu:o,configure:f,update:u,progress:d,select:y,close:p,cancel:h}}function Si(e,t){let r=[];for(let n of e.calendar[t].strelka??[]){let o=e.sites?.[n];if(!o)continue;let i=n.startsWith("demidov-")?[775,371,-32,7]:n.startsWith("tikhon-")?[730,117,-67,8]:n==="volga-rail"?[809,309,14,0]:n==="firewood-1910"?[880,477,45,0]:null;if(!i)continue;let[a,s,c,l]=i;r.push({key:n,name:o.name,view:{x:a,z:s,yaw:c*Re,pitch:l*Re}})}for(let[n,o]of Object.entries(e.gardens??{})){if(t<o.start||t>=o.end)continue;let[i,a,s,c]=o.view;r.push({key:n,name:o.name,view:{x:i,z:a,yaw:s*Re,pitch:c*Re}})}return r}function nc(e,t){let r=new URLSearchParams(t.replace(/^#/,"")),n=r.get("garden"),o=r.get("year");if(!n||!o||!/^\d{4}$/.test(o)||!n.startsWith("green-")||r.getAll("garden").length!==1||r.getAll("year").length!==1)return;let i=Number(o);if(!qt(i,e))return;let a=Si(e,i).find(s=>s.key===n);if(a)return{year:i,...a}}function ic(e,t,r,n){if(e.replaceChildren(),e.hidden=!t.length,!t.length)return;let o=document.createElement("h3");o.textContent="Перейти к объекту",e.append(o);for(let[i,{key:a,name:s,view:c}]of t.entries()){let l=document.createElement("div"),f=document.createElement("button");f.type="button",f.dataset.place=a;let u=document.createElement("b");u.textContent=String(i+1),u.setAttribute("aria-hidden","true"),f.append(u,s),f.addEventListener("click",()=>n(c));let d=document.createElement("a");d.textContent="Источники",d.setAttribute("aria-label",`Источники · ${s}, ${r} год`);let m=a.startsWith("green-")?"garden":"object";d.href=`/yaroslavl#${m}=${a}&year=${r}`,d.target="_blank",d.rel="noopener noreferrer",l.append(f,d),e.append(l)}}function ac(e,t,r,n,o){let i=e.getContext("2d");if(!i)throw new Error("Браузер не поддерживает карту.");let[a,s,c,l]=t.bounds,[f,u,d]=t.cover,m=e.width,p=e.height,h=Math.min((m-46)/(c-a),(p-46)/(l-s)),y=(m-h*(c-a))/2,g=(p-h*(l-s))/2,b=k=>(k-a)*h+y,x=k=>(k-s)*h+g;i.drawImage(r,(a-f)/d+.5,(s-u)/d+.5,(c-a)/d,(l-s)/d,y,g,b(c)-y,x(l)-g);let w=i.getImageData(0,0,m,p),T=w.data;for(let k=0;k<p;k++)for(let z=0;z<m;z++){let L=(k*m+z)*4,A=z<y||m-z<y||k<g||p-k<g,_=he(t.heights,a+(z-y)/h,s+(k-g)/h),V=Math.max(0,Math.min(1,(T[L+1]-T[L]+5)/33)),W=_!==null&&_>3.1&&_<19.7&&_%3<.135?21:0,I=_!==null&&_<=$t;T[L]=A?239:I?143:241-44*V-W,T[L+1]=A?231:I?182:221-17*V-W,T[L+2]=A?208:I?192:179-25*V-W,T[L+3]=255}i.putImageData(w,0,0),i.save(),i.beginPath(),i.rect(y,g,m-2*y,p-2*g),i.clip();for(let k of t.barriers){if(i.beginPath(),"circle"in k){let[z,L,A]=k.circle;i.arc(b(z),x(L),7+9*A,0,2*Math.PI),i.fillStyle="#74895c87"}else{for(let[z,L]of k.points)i.lineTo(b(z),x(L));i.closePath(),i.fillStyle="#775034"}i.fill()}i.restore(),i.save(),i.setLineDash([14,9]),i.lineWidth=3,i.strokeStyle="#846537",i.strokeRect(y,g,m-2*y,p-2*g),i.restore();let R=(k,z,L,A="left")=>{i.font="520 26px Golos, sans-serif",i.textAlign=A,i.lineWidth=8,i.strokeStyle="#eee6ce",i.lineJoin="round",i.strokeText(k,b(z),x(L)),i.fillStyle="#2a362c",i.fillText(k,b(z),x(L))},P=t.place;if(P){let k=P.landmark;k?R(bn(P),k.x+30,k.z-13):P.chambers&&R(je(t.year)?ki[t.year].landmark:bn(P),719,282,"center"),P.belfry&&R("Колокольня",P.belfry.x-9,P.belfry.z+16,"right"),P.chambers&&R("Палаты",740,220,"center")}R("Волга",940,219,"right"),i.fillStyle="#453d2f",i.beginPath(),i.moveTo(65,49),i.lineTo(52,97),i.lineTo(65,88),i.lineTo(78,97),i.closePath(),i.fill(),R("С",a+(65-y)/h,s+(128-g)/h,"center"),i.fillRect(b(a+12),x(l-12),h*50,4),R("50 м",a+37,l-16,"center");for(let[k,{view:z}]of o.entries()){let L=b(z.x),A=x(z.z);if(Math.hypot(L-b(n.x),A-x(n.z))<60){let _=L>b(n.x)?63:-63;i.beginPath(),i.moveTo(L,A),L+=_,i.lineTo(L,A),i.strokeStyle="#215650",i.lineWidth=5,i.stroke()}i.beginPath(),i.arc(L,A,23,0,Math.PI*2),i.lineWidth=5,i.strokeStyle="#fff6e2",i.fillStyle="#215650",i.fill(),i.stroke(),i.fillStyle="#fff6e2",i.font="650 29px Golos, sans-serif",i.textAlign="center",i.fillText(String(k+1),L,A+10)}i.save(),i.translate(b(n.x),x(n.z)),i.rotate(n.yaw),i.beginPath(),i.moveTo(0,-29),i.lineTo(19,18),i.lineTo(0,11),i.lineTo(-19,18),i.closePath(),i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#fff6e2",i.stroke(),i.fillStyle="#a03e2a",i.fill(),i.restore()}function Pi(e,t,r,n){function o(i,a){let s=e.createShader(i);if(!s)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(s,`#version 300 es
${a}`),e.compileShader(s),e.attachShader(t,s)}finally{e.deleteShader(s)}}return o(e.VERTEX_SHADER,n.vertex),o(e.FRAGMENT_SHADER,n.fragment),e.linkProgram(t),()=>{if(!e.getProgramParameter(t,e.LINK_STATUS)){let i=e.getAttachedShaders(t)?.map(s=>e.getShaderInfoLog(s)).join(`
`),a=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${r}). ${i||a}`)}return t}}function At(e,t,r){let n=e.createProgram();if(!n)throw new Error("Не удалось создать графическую программу.");try{return Pi(e,n,t,r)()}catch(o){throw e.deleteProgram(n),o}}var a1=`
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,s1=`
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
}`;function sc(e,t,r){let n=t(At(e,"finish",{vertex:a1,fragment:"#define AO_TAPS "+(r?6:14)+`
`+s1}),h=>e.deleteProgram(h)),o=t(e.createFramebuffer(),h=>e.deleteFramebuffer(h)),i=t(e.createVertexArray(),h=>e.deleteVertexArray(h)),a=h=>{let y=t(e.createTexture(),g=>e.deleteTexture(g));return e.bindTexture(e.TEXTURE_2D,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),y},s=a(e.LINEAR),c=a(e.NEAREST),l=h=>e.getUniformLocation(n,h);e.useProgram(n),e.uniform1i(l("source"),0),e.uniform1i(l("depth"),1),e.uniform2f(l("planes"),yr,xr);let f=l("sunlight"),u=l("pixel"),d=l("halfView"),m=0,p=0;return{prepare(){let h=e.drawingBufferWidth,y=e.drawingBufferHeight;if(h===m&&y===p)return o;let g=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,o),e.bindTexture(g,s),e.texImage2D(g,0,e.RGBA8,h,y,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,g,s,0),e.bindTexture(g,c),e.texImage2D(g,0,e.DEPTH_COMPONENT24,h,y,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,g,c,0);let b=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!b)throw new Error("Видеопамяти для режима «Ультра» недостаточно.");let x=Math.tan(60*Math.PI/360);return e.useProgram(n),e.uniform2f(d,x*h/y,x),e.uniform2f(u,1/h,1/y),m=h,p=y,o},draw(h,y){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(n);let g=h.clip,b=w=>g[w]*y[0]+g[w+4]*y[1]+g[w+8]*y[2],x=b(3);if(x>.27){let w=.5+.5*b(0)/x,T=.5+.5*b(1)/x,R=Math.max(0,Math.min(1,(.665-Math.max(Math.abs(w-.5),Math.abs(T-.5)))*5.5));e.uniform3f(f,w,T,R)}else e.uniform3f(f,0,0,0);e.bindVertexArray(i),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,s),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,c),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}}}var yn=4;function cc(e,t,r,n){let o=Math.PI*r,i=2*(t+o),a=(e%i+i)%i,s=r+n;if(a<t)return{u:t-a,v:-s,angle:Math.PI};if(a<t+o){let l=(a-t)/r;return{u:-s*Math.sin(l),v:-s*Math.cos(l),angle:Math.PI-l}}if(a<2*t+o)return{u:a-t-o,v:s,angle:0};let c=(a-2*t-o)/r;return{u:t+s*Math.sin(c),v:s*Math.cos(c),angle:-c}}function c1(e,t){if(e===3){let a=cc(t*1.22+27,43,1.35,0);return{x:747+a.u,z:385.4+a.v,heading:Math.PI/2-a.angle}}let r=e===2,n=cc(t*1.115+26.65,43,1.62,e===0?.493:-.493),o=r?7.46:n.u-5,i=r?1.64:5.03+n.v;return{x:746.37275+.53427*o+.845313*i,z:353.97836-.845313*o+.53427*i,heading:r?-.264:Math.atan2(.53427,-.845313)-n.angle}}function lc(e,t,r){let n=e%1,o=.53,i=Math.max(0,(n-o)/(1-o)),a=Math.sin(i*Math.PI),s=r*(o*.5-n+i-Math.sin(i*2*Math.PI)/(2*Math.PI)),c=t-.087-.122*a*a,l=Math.min(.83,Math.hypot(s,c)),f=Math.atan2(s,c),u=Math.acos(Math.min(1,l/.833));return[f+u,f-u,.39*a*Math.cos(i*Math.PI),-.28*Math.cos(n*2*Math.PI)]}function uc(e,t,r){let{x:n,z:o,heading:i}=c1(e,t),a=he(r,n,o);if(a===null)throw new Error("Вне рельефа сада.");let s=[n,a,o,i],c=[.935,1.008,.985,1.038][e];if(e===2){let h=[-.006+.003*Math.sin(1.63*t),.006*Math.cos(t*.73),.061*Math.sin(t*.712),c];return{origin:s,motion:h,left:[.022,-.032,0,0],right:[-.042,-.067,0,0]}}let l=e===3?1.22:1.115,f=e===0?1.134:e===1?1.279:1.341,u=(t*l/f+e*.287)%1,d=-.048-.022*Math.cos(4*Math.PI*u),m=.023*Math.sin(u*2*Math.PI),p=(e===0?.21:e===1?-.22:0)+.129*Math.sin(.94*t+e*.33);return{origin:s,motion:[d,m,p,c],left:lc(u,.92+d,f/c),right:lc(u+.5,.92+d,f/c)}}var fc=`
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
`;var dc=`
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
`,mc=fc+`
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
}`,pc=`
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
}`;function hc(e,t,r){let n=e.createTexture();if(!n)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,so,co),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Be,Oe,e.RGBA,e.UNSIGNED_BYTE,t.data),r&&e.texSubImage2D(e.TEXTURE_2D,0,0,Oe,so,co-Oe,e.RGBA,e.UNSIGNED_BYTE,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}var Li=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${Xr.join(",")});
const vec4 districtBounds=vec4(${li.join(",")});
const vec2 sheets=vec2(${so}.,${co}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${Be}.,${Oe}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${Oe}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,bc=Li+`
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
`;var Lr=[.157,.19,.075],Fi=[.343,.415,.176],xn=[.644,.561,.307],To=[.245,.175,.113];function wn(e,t=!1){let r=new J;for(let n=0;n<(e?11:5);n++){let o=n*2.39996,i=Math.cos(o),a=Math.sin(o),s=.17+.072*(n%6),c=1.04-.105*(n%5),l=(n%3===0?.034:.02)*(e?1:1.66),f=(w,T,R)=>[i*w-a*R,a*w+i*R,T],u=f(.025,-.056,-l),d=f(.025,-.056,l),m=f(s,c,0),p=S(n%7===5?xn:Fi,1+n%4*.105);if(!e){r.triangle(u,d,m,Lr,M.blade,p);continue}let h=c*(n%3===0?.74:.55),y=.77*l,g=f(s*.35,h,y),b=f(s*.35,h,-y),x=S(p,.8);r.triangle(u,d,g,Lr,M.blade,x),r.triangle(g,b,u,x,M.blade,Lr),r.triangle(b,g,m,x,M.blade,p);for(let w of[-1,1]){let T=w*.238+.056*Math.sin(n*12),R=[T,-.26,0],P=[T,.27,0],k=w<0?R:P;r.triangle([k[0]+i*l,k[1]+a*l,-.04],[k[0]-i*l,k[1]-a*l,-.04],[k[0]-a*.31,k[1]+i*.24,c*(.39+.22*(n%3))],Lr,M.blade,S(p,.93))}}if(t)for(let n of[-1,1]){let o=[n*.17,.07,1.12],i=[n*.22,.086,1.34];r.triangle([-.014,0,0],[.014,0,0],o,Lr,M.blade,xn),r.triangle([o[0]-.025,.07,1.07],[o[0]+.025,.07,1.07],i,xn,M.blade),r.triangle([o[0],.05,1.08],[o[0],.1,1.08],i,xn,M.blade)}return r}function gc(){let e=new J;for(let t=0;t<6;t++){let r=Math.sin(2.4*t),n=Math.cos(2.4*t),o=.56+.12*(t%4),i=[0,0,-.08],a=[.6*o*n,.6*o*r,.49],s=[o*n,o*r,.38+t*.095];for(let c of[-1,1]){let l=[a[0]+.138*r*c,a[1]-.138*n*c,.56];e.triangle(i,l,a,Lr,M.blade,Fi),e.triangle(l,s,a,[.323,.43,.183],M.blade,Fi)}}return e}function yc(){let e=new J,t=[.53,.357,.159],r=[-.55,0,.085],n=[-.14,0,.056],o=[.47,.05,.164];for(let i of[-1,1]){let a=[-.093,i*.236,.118+i*.044];e.triangle(r,n,a,To,M.matte,t),e.triangle(n,a,o,t,M.matte,S(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],To),e}function xc(){let e=new J;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,To,M.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,To,M.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,To,M.wood,4),e}function wc(){let e=new J,t=[.354,.274,.197],r=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([n,o,i,a,s])=>Array.from({length:7},(c,l)=>{let f=Math.PI*l/6;return[n,o-a*Math.cos(f),i+s*Math.sin(f)]}));for(let n=1;n<r.length;n++)for(let o=1;o<r[n].length;o++){let i=r[n-1],a=r[n];e.quad(i[o-1],a[o-1],a[o],i[o],S(t,.83+.17*Math.sin(o*1.95+n*.48)),M.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,M.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,M.wood,6),e}function vc(){let e=new J,t=[.487,.436,.371],r=(n,o)=>{let i=n%6,a=Math.PI*i/3,s=o?.331:.524;return[Math.cos(a)*s+(o?.06:0),Math.sin(a)*s,o?.159+.063*(i%3):-.16]};for(let n=0;n<6;n++){let o=r(n,!1),i=r(n+1,!1),a=r(n+1,!0),s=r(n,!0),c=S(t,.92+.09*(n%3));e.triangle(o,i,a,S(t,.48),M.matte,c),e.triangle(a,s,o,c,M.matte,S(t,.48)),e.triangle(s,a,[.06,0,.294],c)}return e}var Ne=8,Mo={desktop:43,compact:29};function vn(e,t,r){let n=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(r+Qe.from,83492791);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function Tc(e,t,r,n,o,i=0){let a=[],s=r*Ne,c=n*Ne,l=o?Mo.compact:Mo.desktop,{data:f,shelter:u,blocked:d}=t,m=i===21?3:i===14||o?10:21;for(let p=s;p<s+Ne;p++)for(let h=c;h<c+Ne;h++)for(let y=0;y<m;y++){let g=H=>vn(p,h,y*16+H),b=p+g(1),x=h+g(2),w=Yr(b,x);if(w<0||d[w]||f[4*w+3]<65)continue;let T=f[w*4]/255,R=u[w]/255,P=f[4*w+1]/255,k=.51+.24*Math.sin(1.74*b-.58*x+Math.cos(x))+.15*Math.sin(3.13*x+b)+.1*Math.cos(4.7*b-2.6*x),z=g(3),L,A,_,V,C;if(z<T*(.08+1.54*k)*(1-.28*R)){let H=g(4)<.112+.44*R,j=g(5)<.084&&T>.47;L=H?"herb":j?"head":"grass",V=(.022+.267*T*(.28+.72*k)*(.27+1.08*g(6)))*(H?.45:j?1.23:1),A=H?.064+.114*g(7):.124+V*.78+g(7)*.144,_=A*(.6+.58*g(12)),C=H?12:y<3?l*(.75+.25*g(8)):y<10?13.5+7*g(8):8+6*g(8)}else if(y<7&&g(9)<R*(.64+.65*k))L=g(4)<.143?"twig":"leaf",A=L==="twig"?.12+.216*g(5):.055+.079*g(5),_=A*(.78+.21*g(6)),V=A,C=8+6*g(7);else if(y<6&&g(10)<(.104+P*.468)*(1-T*.85)*(.09+1.3*k))L="gravel",A=.023+.106*g(4)**2,_=A*(.48+.38*g(5)),V=A*(.49+.53*g(6)),C=8+5*g(7);else continue;if(C<=i)continue;let W=e.level(b,x);if(W===null||!(W>.35))continue;let I=(.76+g(0)*.435+.081*k)*(1-.21*R);a.push({kind:L,...wt([b,x,W],g(11)*Math.PI*2,[A,_,V],I),range:C})}if(i)return a;for(let[p,h,y]of e.stems){if(p<s||p>=s+Ne||h<c||h>=c+Ne)continue;let g=Yr(p,h),b=e.level(p,h);if(g<0||f[g*4+3]<65||d[g]&Dt||b===null||!(b>.35))continue;let x=Math.round(p*10),w=Math.round(h*10),T=vn(x,w,0)*Math.PI*2,R=3+Math.floor(vn(x,w,33)*3);for(let P=0;P<R;P++){let k=H=>vn(x,w,P*8+H),z=T+P*2.39996+k(1)*.72,L=y+.24+k(2)*.78,A=p+L*Math.cos(z),_=h+L*Math.sin(z),V=Yr(A,_),C=e.level(A,_);if(V<0||d[V]&Dt||C===null||Math.abs(C-b)>.16)continue;let W=!0;for(let H=1;H<6;H++){let j=H/6,oe=p+(A-p)*j,Z=h+(_-h)*j,U=e.level(oe,Z);if(U===null||Math.abs(U-b-(C-b)*j)>.025||d[Yr(oe,Z)]&Dt){W=!1;break}}if(!W)continue;let I=Math.atan2(C-b,L);a.push({kind:"root",...wt([p,h,b],z,[L,.57+k(3)*.62,.65+k(4)*.39],.91+.28*k(5),I),range:14})}}return a}var l1={post:()=>ii(!0),postFar:()=>ii(!1),pole:()=>ai(!0),poleFar:()=>ai(!1),portal:()=>si(!0),portalFar:()=>si(!1),link:Ya,cable:$a,grass:()=>wn(!0),head:()=>wn(!0,!0),meadow:()=>wn(!1),herb:gc,gravel:vc,leaf:yc,twig:xc,root:wc,lamp:Ka,lyceum:()=>ni(!0),lyceumFar:()=>ni(!1)},En=`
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
`,Mc=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${M.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${M.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,Ec=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${M.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${M.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,Tn=11,Di=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(Tn*16);allocated=0;cursor=0;constructor(t,r){this.gl=t;let n=t.createBuffer(),o=t.createBuffer(),i=t.createVertexArray();if(!n||!o||!i)throw t.deleteBuffer(n),t.deleteBuffer(o),t.deleteVertexArray(i),new Error("Unable to allocate square meshes");this.shape=n,this.copies=o,this.vao=i;let a=r.data;this.vertices=a.length/Pt,t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW);function s(c,l,f,u=!1){t.enableVertexAttribArray(c),t.vertexAttribPointer(c,l,t.FLOAT,!1,(u?Tn:Pt)*4,f*4),u&&t.vertexAttribDivisor(c,1)}s(0,3,0),s(1,3,3),s(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,o),s(3,4,0,!0),s(4,4,4,!0),s(5,3,8,!0),t.bindVertexArray(null)}emit(t,r){if(this.cursor===this.buffer.length){let i=new Float32Array(this.cursor*2);i.set(this.buffer),this.buffer=i}let n=this.buffer,o=this.cursor;n[o]=t.point[0],n[o+1]=t.point[1],n[o+2]=t.point[2],n[o+3]=t.tint,n[o+4]=Math.cos(t.yaw),n[o+5]=Math.sin(t.yaw),n[o+6]=Math.cos(t.pitch),n[o+7]=Math.sin(t.pitch),n[o+8]=t.size[0]*r,n[o+9]=t.size[1]*r,n[o+10]=t.size[2]*r,this.cursor+=Tn}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/Tn),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},Mn=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,r,n,o,i){this.gl=t,this.site={level:r.level,stems:r.stems},this.field=n,this.fixtures=o,this.compact=i}push(t,r,n=1){let o=this.streams.get(t);o||(o=new Di(this.gl,l1[t]()),this.streams.set(t,o)),o.emit(r,n)}detailed(t,r,n){let o=r<n*(this.near.has(t)?1.09:.93);return o?this.near.add(t):this.near.delete(t),o}ground(t){let[r,n,o]=t.eye,i=this.compact?Mo.compact:Mo.desktop,[a,s,c,l]=Xr;for(let[u,d]of this.tiles)((d.u-r)**2+(d.v-n)**2>(i+16)**2||o>i+30)&&this.tiles.delete(u);if(r<a-i||n<s-i||r>a+c+i||n>s+l+i||o>i+24)return;let f=Ne*.71;for(let u=Math.floor((r-i)/Ne);u<=Math.floor((r+i)/Ne);u++)for(let d=Math.floor((n-i)/Ne);d<=Math.floor((n+i)/Ne);d++){let m=(u+.5)*Ne,p=(d+.5)*Ne;if(m<a-f||p<s-f||m>a+c+f||p>s+l+f||(m-r)**2+(p-n)**2>(i+f)**2)continue;let h=this.site.level(m,p);if(h===null||!t.visible(m,p,h,f+2))continue;let y=u+d*1024,g=Math.hypot(m-r,p-n)-f,b=g>=21?21:g>=14?14:0,x=this.tiles.get(y);(!x||x.floor>b||x.floor<b&&g>b+Ne)&&(x={u:m,v:p,floor:b,items:Tc(this.site,this.field,u,d,this.compact,b)},this.tiles.set(y,x));for(let w=0;w<x.items.length;w++){let T=x.items[w],R=T.point[0],P=T.point[1],k=T.point[2],z=(R-r)**2+(P-n)**2+(k-o)**2;if(z>=T.range*T.range)continue;let L=T.kind==="grass"||T.kind==="head",A=Math.sqrt(z),_=t.pixelsPerMetreAtOne*(L?T.size[2]:T.size[0])/A,V=Math.min(1,(1-A/T.range)*4.5,(_-2.25)*.5);if(V<.02||_*V<.66)continue;let C=T.kind==="root"?T.size[0]+.33:Math.max(T.size[0],T.size[1],1.4*T.size[2]);if(!t.visible(R,P,k,C))continue;let W=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*T.size[2]/10),I=L&&!this.detailed(T,A,W)?"meadow":T.kind;this.push(I,T,V)}}}cast(t=!0){let{posts:r,pole:n,portal:o,spans:i,lamp:a}=this.fixtures;this.push("poleFar",n),a&&this.push("lamp",a),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",o);for(let s of r)this.push("postFar",s);if(t)for(let s of i)for(let c of s.line)this.push("cable",c);return this.flush()}draw(t){let{posts:r,spans:n,pole:o,portal:i}=this.fixtures,[a,s,c]=t.eye,l=(p,h,y,g)=>{let[b,x,w]=p.point;if(!t.visible(b,x,w+g*.8,g))return;let T=Math.hypot(b-a,x-s,w-c);if(T>205)return;let R=Math.min(this.compact?31:48,g*t.pixelsPerMetreAtOne/10);this.push(this.detailed(p,T,R)?h:y,p)};l(o,"pole","poleFar",3.65),this.fixtures.lamp&&l(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&l(this.fixtures.opposite,"lamp","lamp",2.45);let f=this.fixtures.door,[u,d,m]=f.point;t.visible(u,d,m+7,19)&&Math.hypot(u-a,d-s)<148&&this.push(Math.hypot(u-a,d-s)<88?"lyceum":"lyceumFar",f),l(i,"portal","portalFar",3.2);for(let p of r)l(p,"post","postFar",.65);for(let p of n){let[h,y,g]=p.centre;if(!t.visible(h,y,g,2.4))continue;let b=Math.hypot(h-a,y-s,g-c);if(b>105)continue;let x=this.detailed(p,b,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let w of x?p.links:p.line)this.push(x?"link":"cable",w)}return this.ground(t),this.flush()}flush(){let t=0;for(let r of this.streams.values())t+=r.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};var Rc={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},gt=`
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
`,An=`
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
`,kn=`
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
`,Sc=`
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
`,Ii=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,u1=kn+`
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
}`,f1=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,zi=`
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
${Sc}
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

${dc}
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
`,d1=`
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
}`,m1=`
#ifdef BAKED
${ka}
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
}`,Ac=`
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
}`,p1=`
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
}`,kc={vertex:`${gt+An+kn}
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
 }`,fragment:`${gt}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function Pc(e){let t=`#define DETAIL
#define GARDEN
`+(e?`#define COARSE
`:"");return{vertex:t+gt+An+kn+Ii+mc,fragment:t+gt+zi+pc}}function Lc(e,t=!1){let r=(e?`#define DETAIL
`:"")+(t?`#define DATED
#define FIXTURE
#define BAKED
`:"");return{vertex:gt+En+Mc+`
    void main(){
      prepareDetail();
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      gl_Position=clip*vec4(p-eye,1.);
    }`,fragment:r+gt+zi+Ec+`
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
    }`}}function Fc(e,t,r=!1,n=!1,o=!1,i=!1,a=!1,s=!1){let c=a&&(e==="land"||e==="meadow"),l=(s?`#define BAKED
`:"")+(c?`#define SOBORNAYA
`:"")+(o?`#define DETAIL
`:"")+(i?`#define GARDEN
`:"")+(r?`#define DATED
`:"")+(n?`#define COARSE
`:"");if(e==="mirror")return{...kc,vertex:l+kc.vertex};let f={masonry:d1,land:m1,grove:Ac,meadow:Ac,water:p1,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:l+gt+An+Ii+(e==="sky"?f1:u1),fragment:l+gt+zi+(c?e==="land"?bc:Li:"")+(t&&e==="land"?`
#define SHARED_MIP
`:"")+f[e]}}function Dc(e,t=!1){return{vertex:`#define DATED
`+(t?`#define BAKED
`:"")+gt+An+kn+Ii+Sc+`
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
`,fragment:gt+`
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
`}}var h1=["surfaceMap","reliefMap","botanyMap","gardenMap"],_i=ce.length+1;function Bi(e,t){h1.forEach((r,n)=>e.uniform1i(e.getUniformLocation(t,r),_i+n))}function Ic(e,t,r,n,o){if(r.selection!==t.selection||t.year!==1911)throw new Error("Сад относится к другому выпуску.");let i=n(e.createVertexArray(),U=>e.deleteVertexArray(U));e.bindVertexArray(i);let a=(U,Q)=>{let ae=n(e.createBuffer(),re=>e.deleteBuffer(re));return e.bindBuffer(U,ae),e.bufferData(U,Q,e.STATIC_DRAW),ae},{mesh:s}=r;a(e.ELEMENT_ARRAY_BUFFER,s.indices);function c(U,Q,ae,re,_e){a(e.ARRAY_BUFFER,Q),e.enableVertexAttribArray(U),e.vertexAttribPointer(U,ae,re,_e,0,0)}c(0,s.xyz,3,e.FLOAT,!1),c(1,s.normals,4,e.BYTE,!1),c(2,s.paint,4,e.UNSIGNED_BYTE,!0),c(3,s.uv,2,e.UNSIGNED_SHORT,!0);let l=t.heights.district?s.instances.slice():s.instances,f=t.heights.district?Qn(structuredClone(r.draws),l,t.heights):r.draws,u=a(e.ARRAY_BUFFER,l);for(let U of[4,5])e.enableVertexAttribArray(U),e.vertexAttribDivisor(U,1);let d=n(At(e,"garden",Pc(o)),U=>e.deleteProgram(U));e.useProgram(d);let m=U=>e.getUniformLocation(d,U);Bi(e,d),e.uniform1i(m("mineralTex"),ce.indexOf("mineral")),e.uniform3fv(m("sun"),t.sun);let p=m("clip"),h=m("eye"),y=m("time"),g=U=>f.filter(Q=>Q.pass===U&&Q.actor===void 0),b=f.filter(U=>U.actor!==void 0),x=[...g("masonry"),...g("grove"),...g("meadow")],w=m("actor"),T=m("visitorOrigin"),R=m("motion"),P=m("casting"),k=m("leftLeg"),z=m("rightLeg"),L=n(e.createFramebuffer(),U=>e.deleteFramebuffer(U)),A=n(e.createTexture(),U=>e.deleteTexture(U)),_=ce.indexOf("reflection"),V=o?256:512,C=V/2;e.activeTexture(e.TEXTURE0+_),e.bindTexture(e.TEXTURE_2D,A),e.texStorage2D(e.TEXTURE_2D,1,e.R8,V,V);for(let U of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,U,e.LINEAR);for(let U of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,U,e.CLAMP_TO_EDGE);e.bindFramebuffer(e.FRAMEBUFFER,L),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,A,0);let W=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!W)throw new Error("Не удалось подготовить тени прохожих.");let I=[],H=new Float32Array(yn*4);function j(U,Q){e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,u),e.disable(e.CULL_FACE),e.useProgram(d),e.uniformMatrix4fv(p,!1,U.clip),e.uniform3fv(h,U.eye),e.uniform1f(y,Q)}function oe(U){e.vertexAttribPointer(4,4,e.FLOAT,!1,32,U.offset*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,U.offset*32+16),e.drawElementsInstanced(e.TRIANGLES,U.length,e.UNSIGNED_INT,U.start*4,U.count)}function Z(U,Q){e.uniform1i(w,U.actor),e.uniform4fv(T,Q.origin),e.uniform4fv(R,Q.motion),e.uniform4fv(k,Q.left),e.uniform4fv(z,Q.right),oe(U)}return{shadows(U,Q){I.length=0,H.fill(-1e4);for(let ae of b){let re=ae.actor,_e=uc(re,Q,t.heights),[ct,kt,Se]=_e.origin,ot=Math.hypot(U.eye[0]-ct,U.eye[2]-Se);ot>92||ot<.38||!Jt([ct-1,kt-.2,Se-4.1,ct+1,kt+2,Se+.8],U)||(H.set([ct,Se,.5*(re%2),.5*(re>>1)],re*4),I.push({draw:ae,pose:_e}))}if(!I.length)return 0;j(U,Q),e.uniform1i(P,1),e.bindFramebuffer(e.FRAMEBUFFER,L),e.disable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.clearColor(0,0,0,0);for(let{draw:ae,pose:re}of I){let _e=ae.actor;e.viewport(C*(_e%2),C*(_e>>1),C,C),Z(ae,re)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),I.length},land(U,Q){e.uniform4fv(U,H),e.uniform1i(Q,_),e.activeTexture(e.TEXTURE0+_),e.bindTexture(e.TEXTURE_2D,A)},render(U,Q){j(U,Q),e.uniform1i(P,0);for(let{draw:re,pose:_e}of I)Z(re,_e);let ae=I.length;for(let re of x)Jt(re.box,U)&&(re.fade&&Zt(re.box,U.eye)>re.fade*re.fade||(oe(re),ae++));return ae}}}function zc(e,t,r,n,o){let i=At(e,"тени на площади",{vertex:`precision highp float;
`+En+`
    uniform vec3 sun;
    uniform vec4 lightRect;
    void main(){
      vec3 p=mounted();
      float rise=max(0.,p.z-anchor.z);
      vec2 at=vec2(p.x,-p.y)-sun.xz*rise/max(.1,sun.y);
      gl_Position=vec4((at-lightRect.xy)*2./lightRect.zw-1.,0.,1.);
    }`,fragment:`precision highp float;
     out vec4 colour;
     void main(){colour=vec4(0.,0.,0.,.16);}`}),a=e.createFramebuffer();try{if(!a)throw new Error("Не хватило памяти для освещения.");if(e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить тени на площади.");e.viewport(0,0,n.width,n.height),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.colorMask(!1,!1,!1,!0),e.useProgram(i),e.uniform3fv(e.getUniformLocation(i,"sun"),t.sun),e.uniform4fv(e.getUniformLocation(i,"lightRect"),t.lightRect),o.cast(!1)}finally{e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(a),e.useProgram(null),e.deleteProgram(i)}e.activeTexture(e.TEXTURE0+ce.indexOf("landlight")),e.bindTexture(e.TEXTURE_2D,r),e.generateMipmap(e.TEXTURE_2D)}function b1(e,t,r){let n=r>>1,o=(n+1)%3,i=(n+2)%3,a=e.box;return(r%2?t[n]-a[n]:a[n+3]-t[n])>=Math.max(.09,a[o]-t[o],t[o]-a[o+3],a[i]-t[i],t[i]-a[i+3])}function _c(e,t,r,n,o,i){let a=t.probe;if(!a)return;let s=o?128:192,c=o?1536:2048,l=e.createFramebuffer(),f=e.createRenderbuffer(),u=[];function d(h){let y=At(e,h?"солнечный свет":"отражения",Dc(h,je(t.year)));u.push(y),e.useProgram(y);let g=b=>e.getUniformLocation(y,b);for(let b of["herbs","grove","cover"]){let x=ce.indexOf(b);e.activeTexture(e.TEXTURE0+x),e.bindTexture(e.TEXTURE_2D,r[x]),e.uniform1i(g(`${b}Tex`),x)}return e.uniform3fv(g("sun"),t.sun),e.uniform4fv(g("covering"),n),g}function m(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let p=t.draws.filter(h=>h.pass==="masonry"||h.pass==="land"||h.pass==="grove");try{if(!l||!f)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,l),d(!0);let h=e.TEXTURE_2D,y=r[ce.indexOf("walls")];e.activeTexture(e.TEXTURE0+ce.indexOf("walls")),e.bindTexture(h,y),e.texStorage2D(h,1,e.DEPTH_COMPONENT24,c,c),e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let P of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(h,P,e.CLAMP_TO_EDGE);for(let P of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(h,P,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,h,y,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),m(),e.viewport(0,0,c,c),e.clear(e.DEPTH_BUFFER_BIT);for(let P of p){let k=P.box;if(t.heights.district){if(P.pass==="land")continue;let[z,L,A,_]=t.bounds;if(k[3]<z-86||k[0]>A+86||k[5]<L-86||k[2]>_+86)continue}else if(k[3]<557||k[0]>1016||k[5]<0||k[2]>610)continue;i(P)}let g=d(!1);e.uniform3fv(g("eye"),a);let b=g("face"),x=g("terrain"),w=e.TEXTURE_CUBE_MAP,T=r[ce.indexOf("reflection")];e.activeTexture(e.TEXTURE0+ce.indexOf("reflection")),e.bindTexture(w,T),e.texStorage2D(w,1+Math.floor(Math.log2(s)),e.RGBA8,s,s),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let P of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(w,P,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,f),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,s,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,f),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,s,s);let R=p.filter(P=>!P.omitFromProbe&&Zt(P.box,a)<240**2);for(let P=0;P<6;P++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+P,T,0),m(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(b,P);for(let k of R)b1(k,a,P)&&(e.uniform1i(x,+(k.pass==="land")),i(k))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(w)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(l),e.deleteRenderbuffer(f);for(let h of u)e.deleteProgram(h)}}function Vi(e){let t=null,r=0;function n(){t&&e.deleteSync(t),t=null}function o(){if(n(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!t)throw new Error("Сбой синхронизации WebGL 2.");r=performance.now(),e.flush()}function i(){if(!t)return!0;let s=e.clientWaitSync(t,0,0);if(s===e.TIMEOUT_EXPIRED&&performance.now()-r<15e3)return!1;if(n(),s!==e.ALREADY_SIGNALED&&s!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}async function a(s){let c=t;for(;t===c&&!i();)await sr(s),s.throwIfAborted()}return{mark:o,clear:n,available:i,waitForFrame:a}}var Rn=class{#e=0;#t=0;#r=0;#o=0;#n=0;#i=0;get factor(){return[1,.875,.75,.65625,.5625][this.#e]}reset(){this.#o=this.#t=this.#r=this.#i=0}frame(t,r){let n=1e3/r,o=t-this.#o;if((n!==this.#n||o<=0||o>500)&&this.reset(),this.#n=n,this.#o&&(this.#r+=Math.min(o,4*n),++this.#t>=Math.ceil(r*.65))){let i=this.#r/this.#t/n;i>1.31&&(this.#e=Math.min(4,this.#e+1)),this.#i=i<1.09?this.#i+1:0,this.#i>=6&&(this.#e=Math.max(0,this.#e-1),this.#i=0),this.#t=this.#r=0}this.#o=t}};function Bc(e,{instances:t,indices:r,xyz:n,normals:o}){let i=[];if(![0,0,0,0,1,1,1].every((s,c)=>t[c]===s))return i;let a=e.barriers.flatMap(s=>"points"in s&&(s.id===e.place?.landmark?.id||s.id===e.place?.belfry?.id)?[s.points]:[]);for(let s of e.draws){if(s.cull!=="back")continue;let[c,l,f,u,d,m]=s.box;if(!(d-l<8||Math.hypot(u-c,m-f)<12||!a.some(p=>He(p,(c+u)/2,(f+m)/2,!0)>0)))for(let p=s.start;p+6<=s.start+s.length;p+=3){let h=3*r[p],y=3*r[p+1],g=n[h],b=n[h+2],x=n[h+1],w=n[y],T=n[y+2],R=n[y+1];if(x-R<8)continue;let P=Math.hypot(w-g,T-b);if(P<12)continue;let k=(_,V,C,W)=>{let I=r[p+_];return o[4*I+3]===1&&n[3*I]===V&&n[3*I+1]===C&&n[3*I+2]===W};if(!k(0,g,x,b)||!k(1,w,R,T)||!k(2,g,R,b)||!k(3,w,R,T)||!k(4,g,x,b)||!k(5,w,x,T))continue;let z=.1,L=(w-g)*z/P,A=(T-b)*z/P;i.push([g+L,b+A,w-L,T-A,R+z,x-z])}}return i}function Vc(e,t,r){return r.length?t.concat(r.filter(([n,o,i,a])=>(e[0]-n)*(a-o)>(e[2]-o)*(i-n))):t}var g1={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function Cc(e){let t={...g1};matchMedia("(pointer:coarse)").matches&&(t.powerPreference="low-power"),navigator.vendor?.startsWith("Apple")&&(t.preserveDrawingBuffer=!0);let r=e.getContext("webgl2",t);if(!r)throw new de("WEBGL2","capabilities");if(r.getParameter(r.MAX_TEXTURE_SIZE)<4096)throw new de("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);let n=r.getExtension("WEBGL_debug_renderer_info"),o=!!(n&&/swiftshader|llvmpipe|software rasterizer/i.test(r.getParameter(n.UNMASKED_RENDERER_WEBGL))),i=r.getExtension("WEBGL_multi_draw"),a=o?null:r.getExtension("EXT_texture_filter_anisotropic"),s=a&&{name:a.TEXTURE_MAX_ANISOTROPY_EXT,value:Math.min(4,r.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT))};return{canvas:e,gl:r,slow:o,multi:i,aniso:s}}function Uc(e){let[t,r,n,o,i]=e;return[t-n/2,r-n/2,1/(o*n),1/(i*n)]}function Nc(e,t,r=new Map,n){let{gl:o,canvas:i,slow:a,multi:s,aniso:c}=e,{mesh:l,images:f,scene:u,square:d}=t,m=!!u.probe,p=m&&je(u.year),h=matchMedia("(pointer:coarse)").matches,y=[],g=Vi(o);y.push(g.clear);function b(){for(let I of y.splice(0).reverse())I()}function x(I,H,j=y){if(!I)throw new Error("Не хватило графической памяти для квартала.");return j.push(()=>H(I)),I}function w(I,H){let j=x(o.createBuffer(),oe=>o.deleteBuffer(oe));return o.bindBuffer(I,j),o.bufferData(I,H,o.STATIC_DRAW),j}try{let H=function(v,F,N,G,Y){w(o.ARRAY_BUFFER,F),o.enableVertexAttribArray(v),o.vertexAttribPointer(v,N,G,Y,0,0)},Q=function(v){if(v.offset!==U){U=v.offset;for(let F=0;F<oe;F++)o.vertexAttribPointer(F+4,4,o.FLOAT,!1,Z,U*Z+F*16)}},ae=function(v){Q(v),o.drawElementsInstanced(o.TRIANGLES,v.length,o.UNSIGNED_INT,4*v.start,v.count)},kt=function(v,F){let N=v[F],G=F+1;if(s){for(;G<v.length&&v[G].offset===N.offset&&v[G].cull===N.cull;)G++;if(G>F+1){Q(N);for(let Y=F;Y<G;Y++){let $=v[Y];re[Y-F]=$.length,_e[Y-F]=4*$.start,ct[Y-F]=$.count}return s.multiDrawElementsInstancedWEBGL(o.TRIANGLES,re,0,o.UNSIGNED_INT,_e,0,ct,0,G-F),G}}return ae(N),G},Pe=function(v){if(!Ke)return;let F=$=>o.getUniformLocation(v,$);o.useProgram(v),o.uniform3fv(F("sun"),u.sun),o.uniform4fv(F("lightRect"),u.lightRect),o.uniform1i(F("landlightTex"),ce.indexOf("landlight")),o.uniform1i(F("wallsTex"),ce.indexOf("walls"));let N=F("eye"),G=F("clip"),Y=[0,0,0,0,0,0];return $=>(o.useProgram(v),o.disable(o.CULL_FACE),o.uniform3fv(N,$.eye),o.uniformMatrix4fv(G,!1,$.clip),Ke.draw({eye:[$.eye[0],-$.eye[2],$.eye[1]],pixelsPerMetreAtOne:o.drawingBufferHeight/(2*wr),visible(pe,ee,te,se){return Y[0]=pe-se,Y[1]=te-se,Y[2]=-ee-se,Y[3]=pe+se,Y[4]=te+se,Y[5]=-ee+se,Jt(Y,$)}}))},Dr=function(v,F,N){let G=ee=>o.deleteProgram(ee),Y=(ee,te)=>{if(!N)return()=>x(At(o,ee,te),G);let se=x(o.createProgram(),G,N);return Pi(o,se,ee,te)},$=["mirror",...Br].map(ee=>({pass:ee,ready:Y(ee,Fc(ee,a,m,h,v,F,!!Ct,p))})),pe=Ke&&Y("square",Lc(v,m));return()=>({steps:$.map(({pass:te,ready:se})=>{let X=se(),ne=ft=>o.getUniformLocation(X,ft);return o.useProgram(X),ce.forEach((ft,ge)=>{o.uniform1i(ne(`${ft}Tex`),ge)}),o.uniform1i(ne("mirrorTex"),ce.length),Ct&&o.uniform1i(ne("squareMap"),ce.length),v&&Bi(o,X),o.uniform3fv(ne("sun"),u.sun),o.uniform4fv(ne("lightRect"),u.lightRect),o.uniform4fv(ne("covering"),Uc(u.cover)),{pass:te,program:X,hasMirror:ne("hasMirror"),clip:ne("clip"),eye:ne("eye"),forward:ne("forwardAxis"),up:ne("upAxis"),right:ne("rightAxis"),time:ne("time"),soot:ne("soot"),regions:ne("visitorTile[0]"),silhouettes:ne("silhouettes")}}),drawSquare:pe&&Pe(pe())})},ut=function(v,F){let N=v.maps.map(($,pe)=>{let ee=pe===v.maps.length-1,te=ee?ce.indexOf("clouds"):_i+pe,se=x(o.createTexture(),ne=>o.deleteTexture(ne),F);o.activeTexture(o.TEXTURE0+te);let X=o.TEXTURE_2D;return o.bindTexture(X,se),o.texImage2D(X,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,$),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(X,o.TEXTURE_WRAP_S,ee?o.REPEAT:o.CLAMP_TO_EDGE),o.texParameteri(X,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.generateMipmap(X),c&&pe<2&&o.texParameterf(X,c.name,c.value),{unit:te,texture:se}}),G=v.garden,Y=Dr(!0,!!G,F);return()=>{let $=G&&Ic(o,u,G,x,h),pe=G?.skip,ee=pe?u.draws.filter(te=>!pe.has(te.offset)||te.pass!=="masonry"&&te.pass!=="grove"):u.draws;return{textures:N,draws:ee,drawGarden:$,post:sc(o,x,h),...Y()}}},Ze=function(){lt=!1,nt=void 0,o.bindFramebuffer(o.FRAMEBUFFER,null);for(let v of y.splice(lr).reverse())v();o.getError()},ur=function(v){let F=v();Nt(),nt=F,lt=!0},Nt=function(){o.finish();let v=o.getError();if(v!==o.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${v}.`)},zr=function(v,F){let N=za(v,i.width/i.height),G=lt?nt:void 0,Y=G?.steps??Ao,$=G?.post.prepare()??null,pe=_a(G?.draws??u.draws,N,Vc(N.eye,fr,ko)),ee=pe.mirror.length>0;o.disable(o.CULL_FACE);let te=!1;for(let[X,ne]of Se.entries())o.activeTexture(o.TEXTURE0+X),o.bindTexture(m&&ce[X]==="reflection"?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,ne);o.activeTexture(o.TEXTURE0+ce.length),o.bindTexture(o.TEXTURE_2D,Ve),G?.textures.forEach(({texture:X,unit:ne})=>{o.activeTexture(o.TEXTURE0+ne),o.bindTexture(o.TEXTURE_2D,X)});let se=G?.drawGarden?.shadows(N,F)??0;o.bindVertexArray(I),o.bindBuffer(o.ARRAY_BUFFER,j),U=-1;for(let X of Y){X.pass==="mirror"&&ee&&(o.bindFramebuffer(o.FRAMEBUFFER,ot),o.viewport(0,0,Qt.width,Qt.height),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT)),X.pass===Br[0]&&(o.bindFramebuffer(o.FRAMEBUFFER,$),o.viewport(0,0,o.drawingBufferWidth,o.drawingBufferHeight),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT));let ne=pe[X.pass];if(!ne.length)continue;Ct&&(X.pass==="land"||X.pass==="meadow"||X.pass==="water")&&(o.activeTexture(o.TEXTURE0+ce.length),o.bindTexture(o.TEXTURE_2D,X.pass==="water"?Ve:Ct)),o.useProgram(X.program),X.pass==="land"&&G?.drawGarden?.land(X.regions,X.silhouettes),X.hasMirror&&o.uniform1i(X.hasMirror,Number(ee)),o.uniform3fv(X.eye,N.eye),o.uniformMatrix4fv(X.clip,!1,N.clip),o.uniform3fv(X.forward,N.forward),o.uniform3fv(X.up,N.up),o.uniform3fv(X.right,N.right),o.uniform1f(X.time,F);let ft=-1;for(let ge=0;ge<ne.length;){let yt=ne[ge];X.soot&&ft!==(yt.soot??0)&&(ft=yt.soot??0,o.uniform1f(X.soot,ft));let Rt=yt.cull==="back";te!==Rt&&(Rt?o.enable(o.CULL_FACE):o.disable(o.CULL_FACE),te=Rt),ge=kt(ne,ge),se++}}return G?.drawGarden&&(se+=G.drawGarden.render(N,F)),se+=(G?.drawSquare??ve)?.(N)??0,G&&(G.post.draw(N,u.sun),se++),g.mark(),se};var T=H,R=Q,P=ae,k=kt,z=Pe,L=Dr,A=ut,_=Ze,V=ur,C=Nt,W=zr;let I=x(o.createVertexArray(),v=>o.deleteVertexArray(v));o.bindVertexArray(I),w(o.ELEMENT_ARRAY_BUFFER,l.indices),H(0,l.xyz,3,o.FLOAT,!1),H(1,l.normals,4,o.BYTE,!1),H(2,l.paint,4,o.UNSIGNED_BYTE,!0),H(3,l.uv,2,o.UNSIGNED_SHORT,!0);let j=w(o.ARRAY_BUFFER,l.instances),oe=m&&!p?4:2,Z=oe*16,U=-1;for(let v=4;v<4+oe;v++)o.enableVertexAttribArray(v),o.vertexAttribDivisor(v,1);o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.NONE),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1);let re=new Int32Array(u.draws.length),_e=new Int32Array(u.draws.length),ct=new Int32Array(u.draws.length),Se=ce.map((v,F)=>{let N=Rc[v],G=!Ot(v),Y=G?r.get(v):void 0,$=Y?.texture??o.createTexture();if(!$)throw new Error("Не хватило памяти для материалов квартала.");let pe=Y??{texture:$,users:0};if(G&&!Y&&r.set(v,pe),pe.users++,y.push(()=>{--pe.users===0&&(G&&r.delete(v),o.deleteTexture($))}),Y||m&&(v==="reflection"||v==="walls"))return $;let ee=f[v];if(!ee)throw new Error("Пропущен материал квартала.");let te=o.TEXTURE_2D;return o.activeTexture(o.TEXTURE0+F),o.bindTexture(te,$),v==="walls"?o.texImage2D(te,0,o.RG8,o.RG,o.UNSIGNED_BYTE,ee):o.texImage2D(te,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,ee),o.texParameteri(te,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(te,o.TEXTURE_MIN_FILTER,N.mips?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(te,o.TEXTURE_WRAP_S,N.repeat||v==="clouds"||v==="reflection"?o.REPEAT:o.CLAMP_TO_EDGE),o.texParameteri(te,o.TEXTURE_WRAP_T,N.repeat?o.REPEAT:o.CLAMP_TO_EDGE),N.mips&&!(d&&v==="landlight")&&o.generateMipmap(te),c&&(v==="soil"||v==="grass")&&o.texParameterf(te,c.name,c.value),$}),ot=x(o.createFramebuffer(),v=>o.deleteFramebuffer(v)),Ve=x(o.createTexture(),v=>o.deleteTexture(v)),Fr=x(o.createRenderbuffer(),v=>o.deleteRenderbuffer(v));o.bindFramebuffer(o.FRAMEBUFFER,ot),o.activeTexture(o.TEXTURE0+ce.length),o.bindTexture(o.TEXTURE_2D,Ve),o.texStorage2D(o.TEXTURE_2D,1,o.RGBA8,Qt.width,Qt.height);for(let v of[o.TEXTURE_WRAP_S,o.TEXTURE_WRAP_T])o.texParameteri(o.TEXTURE_2D,v,o.CLAMP_TO_EDGE);for(let v of[o.TEXTURE_MIN_FILTER,o.TEXTURE_MAG_FILTER])o.texParameteri(o.TEXTURE_2D,v,o.LINEAR);if(o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ve,0),o.bindRenderbuffer(o.RENDERBUFFER,Fr),o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_COMPONENT24,Qt.width,Qt.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,Fr),o.bindRenderbuffer(o.RENDERBUFFER,null),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");o.bindFramebuffer(o.FRAMEBUFFER,null);let Ct=d&&x(hc(o,d.field,u.paving),v=>o.deleteTexture(v)),Ke=d&&x(new Mn(o,d.terrain,d.field,d.fixtures,h),v=>v.dispose()),{steps:Ao,drawSquare:ve}=Dr(!1,!1)();Ke&&zc(o,u,Se[ce.indexOf("landlight")],f.landlight,Ke);let lr=y.length,nt,lt=!1;async function Ir(v,F){if(nt)return;let N=[];try{let G=ut(v,F?N:void 0);if(F){let Y=Vi(o);try{Y.mark(),await Y.waitForFrame(F),F.throwIfAborted()}finally{Y.clear()}y.push(...N),N.length=0}ur(G)}catch(G){throw F?.aborted||Ze(),G}finally{for(let G of N.reverse())G()}}o.enable(o.DEPTH_TEST),o.depthFunc(o.LEQUAL),o.disable(o.CULL_FACE),o.cullFace(o.BACK),o.frontFace(o.CCW),o.disable(o.BLEND),o.clearColor(0,0,0,0),m&&(o.bindVertexArray(I),o.bindBuffer(o.ARRAY_BUFFER,j),_c(o,u,Se,Uc(u.cover),h,ae));let fr=u.barriers.flatMap(v=>"points"in v&&v.opaque?v.opaque:[]),ko=d?Bc(u,l):[];return n&&ur(ut(n)),{render:zr,dispose:b,finish:Nt,available:g.available,waitForFrame:g.waitForFrame,install:Ir,detailed:()=>!!nt,discardDetail:Ze,setQuality(v){lt=v&&!!nt}}}catch(I){throw b(),I}}function Ci(e){e.draw.dispose(),e.cover.close()}function Vt(e,t){let r=Ua(e,t);if(r.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:r.world,message:r.kind==="moved"?tc(r.reason,r.world):""}}function y1(e,t,r,n,o){if(r&&r.world!==n.world)return{...Vt(e,r),restored:!0};let i=Vt(e,Go(o)).world;if(r){if(Ho(r,i))return{world:new ro(e,{...r,deck:r.support===pr}),message:"",restored:!0};if(t?.previous){let{heights:a,bounds:s,barriers:c}=t.previous;if(Ho(r,{year:e.year,ground:new It(a,s,c)}))return{...Vt(e,r),restored:!0}}if(t&&Ho(r,{year:e.year,ground:new It(e.heights,e.bounds,t.surveyed)}))return{...Vt(e,r),restored:!0}}return{world:i,message:r?"Сохранённая позиция недоступна. Вы у начала маршрута.":"",restored:!1}}function qc(e,t){let r=new Map,n=new mn,{canvas:o,slow:i}=e;async function a(s,c,l,f){let u=await ec(t,s,c,l,m=>r.has(m),n),d;try{c.throwIfAborted();let{world:m,message:p,restored:h}=f(u.scene,u.square);l(87);try{d=Nc(e,u,r)}catch(y){throw Je(y,"RENDER","gpu")}return{visit:{world:m,draw:d,scene:u.scene,cover:Js(u),slow:i},message:p,restored:h}}catch(m){d?.dispose();for(let p of Object.values(u.images))p.close();throw m}}return{initial(s,c,l){return a(s?.year??St,c,l,(f,u)=>y1(f,u,s,t,o.clientWidth/o.clientHeight))},change(s,c,l,f){return a(s,l,f,u=>Vt(u,c))}}}var Oc=["ultra-surface.webp","ultra-nrm.webp"],Gc=["ultra-botany.webp","ultra-light.webp"],Wc="ultra-garden.bin.gz",Ni="garden.mp3",Kh=[...Oc,...Gc,"ultra-sky.webp",Wc,Ni];function x1(e){D(e.byteLength>=24,"длина файла сада");let t=4+new DataView(e).getUint32(0,!0);D(t>4&&t<256*1024&&t+16<e.byteLength,"таблица сада");let r=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t-4)));D(r&&Array.isArray(r.skip)&&r.skip.length<=128&&r.skip.every(i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0)&&typeof r.selection=="string"&&/^[a-f0-9]{64}$/.test(r.selection)&&Array.isArray(r.draws)&&r.draws.length>0&&r.draws.length<=2048&&r.draws.every(i=>dr(i)&&(!("actor"in i)||typeof i.actor=="number"&&Number.isInteger(i.actor)&&i.actor>=0&&i.actor<yn&&i.count===1)&&(!("fade"in i)||typeof i.fade=="number"&&i.fade>=1&&i.fade<=54)),"группы сада");let n=e.slice(t);return{mesh:mr(n,{draws:r.draws,byteLength:n.byteLength}),skip:new Set(r.skip),draws:r.draws,selection:r.selection}}async function Sn(e,t){let r=B[e],n=await pn(e,r.sha256,r.bytes,t);return vt(n,r,e)}async function jc(e,t){let r=new AbortController,n=AbortSignal.any([t,r.signal]),o=[],i=[...Oc,...e===1911?Gc:[],"ultra-sky.webp"];async function a(l,f){let u=new Blob([await Sn(l,n)],{type:"image/webp"}),d=await createImageBitmap(u,{premultiplyAlpha:l==="ultra-botany.webp"?"premultiply":"none",colorSpaceConversion:"none"}),m=l==="ultra-sky.webp";if(n.aborted||d.width!==(m?4096:2048)||d.height!==(m?1024:2048))throw d.close(),n.throwIfAborted(),new Error("Неверный размер карты детализации.");o[f]=d}let s={maps:o};async function c(){if(e===1911){let l=await Sn(Wc,n),f=await Mr(l,12*1024*1024);n.throwIfAborted(),s.garden=x1(f)}}try{return await Promise.all([...i.map(a),c()]),n.throwIfAborted(),s}catch(l){throw r.abort(),o.forEach(f=>f.close()),l}}var Hc="yaroslavl-walk.graphics.v1";function w1(){let e=new URLSearchParams(location.search).get("quality");if(e==="ultra"||e==="standard")return e==="ultra";try{let t=localStorage.getItem(Hc);if(t)return t==="ultra"}catch{}return!1}function Xc(e,t){let r=w1(),n=!1,o=null;function i(){e.setAttribute("aria-pressed",String(n)),e.setAttribute("aria-busy",String(!!o)),e.title=o?"Загружаем детальные материалы…":n?"Вернуть обычную графику (U)":"Включить улучшенную графику (U)"}function a(){o?.controller.abort(),o?.frameSettled?.(),o=null,i()}function s(u,d){u.draw.setQuality(d),t.paint(u)}function c(u){n=r=!1;try{u.draw.detailed()&&u.draw.discardDetail(),s(u,!1),u.draw.finish(),t.report("Не удалось включить «Ультра». Обычная графика доступна.")}catch(d){t.failed(d)}i()}async function l(u=t.current(),d=!1){if(a(),!u||!r&&!u.draw.detailed())return;let m={controller:new AbortController};try{if(r&&!u.draw.detailed()){o=m,i();let y=AbortSignal.any([m.controller.signal,AbortSignal.timeout(45e3)]),g=d?new Promise(x=>{m.frameSettled=x}):void 0,b=await jc(u.world.year,y).finally(()=>g);try{if(d&&await sr(y),y.throwIfAborted(),t.current()?.draw!==u.draw)return;await u.draw.install(b,d?y:void 0)}finally{b.maps.forEach(x=>x.close())}}let p=t.current();if(m.controller.signal.aborted||!p||p.draw!==u.draw)return;let h=r;if(s(p,h),d&&(m.confirming=!0,await p.draw.waitForFrame(m.controller.signal)),m.controller.signal.aborted||t.current()?.draw!==u.draw)return;p.draw.finish(),n=h}catch{let p=t.current();!m.controller.signal.aborted&&p&&p.draw===u.draw&&c(p)}finally{o===m&&(o=null),i()}}function f(){if(t.current()){r=!r;try{localStorage.setItem(Hc,r?"ultra":"standard")}catch{}l()}}return e.addEventListener("click",f),{toggle:f,active:()=>n,confirming:()=>!!o?.confirming,recover(u){return!n&&!o?.confirming||!u.draw.detailed()||t.current()?.draw!==u.draw?!1:(a(),n=r=!1,u.draw.discardDetail(),i(),t.report("Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой."),!0)},reset(u=!1){a(),u&&(r=!1),n=!1,i()},prepare(u){r&&l(u,!0)},enter(){if(o?.frameSettled){o.frameSettled(),o.frameSettled=void 0;return}a(),n=!1,i(),r&&l()}}}var Eo=[[775,379],[765,378],[766,366],[753.45,359.15]];var Yc=32,cr=128;function Pn(e){let t=1-e,r=n=>t*t*t*Eo[0][n]+3*t*t*e*Eo[1][n]+3*t*e*e*Eo[2][n]+e*e*e*Eo[3][n];return{x:r(0),z:r(1)}}var Ut=[0];for(let e=1;e<=cr;e++){let t=Pn((e-1)/cr),r=Pn(e/cr);Ut.push(Ut[e-1]+Math.hypot(t.x-r.x,t.z-r.z))}var T1=Ut[cr];function M1(e,t,r){let n=Math.max(0,Math.min(1,(e-t)/(r-t)));return n*n*(3-2*n)}function E1(e){let n=Math.max(0,Math.min(21.6,e-.7)),o=21.6-1.4,i=n<1.4?n*n/(2*1.4):n>o?o-(21.6-n)**2/(2*1.4):n-1.4*.5;return T1*i/o}function qi(e){let t=E1(e),r=1;for(;r<cr&&Ut[r]<t;)r++;let n=(t-Ut[r-1])/(Ut[r]-Ut[r-1]),o=(s,c)=>M1(e,s,c),i=-52-47*o(.45,4.72)+50*o(4.72,9.3)+13*o(9.3,13.2)-18*o(13.2,21.8)-151*o(23.1,31.25),a=8.5+5*o(.25,2.1)-23*o(2.1,5.1)+24*o(5.1,9.8)-5*o(9.8,13.4)+27*o(13.4,22.7)-35*o(23,28.5);return{...Pn((r-1+n)/cr),yaw:Math.atan2(Math.sin(i*Re),Math.cos(i*Re)),pitch:a*Re}}var Ln=class{#e=0;advance(t,r){let n=Math.max(0,Math.min(r,ei));if(!n)return!0;this.#e=Math.min(Yc,this.#e+n);let o=qi(this.#e),i=t.pose,a=(o.x-i.x)/(n*Wo),s=(o.z-i.z)/(n*Wo),c=Math.cos(i.yaw),l=Math.sin(i.yaw);t.step({side:a*c+s*l,straight:a*l-s*c,turn:0,tilt:0},n),t.look(o.yaw-i.yaw,o.pitch-i.pitch);let f=t.pose;return Math.hypot(f.x-o.x,f.z-o.z)<.025&&this.#e<Yc}},A1=Ut.map((e,t)=>Pn(t/cr));function $c(e,t){return A1.some(r=>(r.x-e)**2+(r.z-t)**2<.46)}var Kc=32,Zc={walk:.755,run:1.45};function k1(e,t){if(t.duration<37.95||t.duration>38.1)throw new Error("Неверная длина звуковой дорожки.");let r=e.createGain();r.gain.value=0,r.connect(e.destination);let n=e.createBufferSource();n.buffer=t,n.loop=!0,n.loopEnd=Kc,n.connect(r),n.start();let o=0;return{active(i,a=e.currentTime){r.gain.cancelScheduledValues(a),r.gain.setTargetAtTime(i?.82:0,a,i?.12:.025)},footstep(i,a=e.currentTime){let s=e.createBufferSource(),c=e.createBiquadFilter(),l=e.createGain(),f=e.createStereoPanner(),u=(o*7+1)%11;s.buffer=t,s.playbackRate.value=.93+.121*(o*23%17)/17,f.pan.value=o%2?.115:-.115,c.type="lowpass",c.frequency.value=i?1260:8900,c.Q.value=.36,l.gain.value=(i?.235:.39)*(.87+o*5%9*.026),s.connect(c).connect(f).connect(l).connect(r),s.start(a,Kc+.5+u*.5,.435),o++}}}function R1(e,t,r){let{x:n,z:o}=t.world.pose;if(r&&t.world.year===1911&&$c(n,o))return!1;let[i,a,s]=t.scene.cover;e.drawImage(t.cover,Math.round((n-i)/s),Math.round((o-a)/s),1,1,0,0,1,1);let[c,l]=e.getImageData(0,0,1,1).data;return l>c+2}function Jc(e,t){let r,n,o,i=null,a=!1,s=!1,c=0;function l(){e.setAttribute("aria-pressed",String(s)),e.setAttribute("aria-busy",String(!!o)),e.title=o?"Загружаем звуки сада…":s?"Выключить звук (V)":"Включить звуки прогулки (V)",n?.active(s&&a)}async function f(){if(o||s){o?.abort(),o=void 0,s=!1,l();return}let u=new AbortController;o=u,l();try{if(r??=new AudioContext,await r.resume(),u.signal.throwIfAborted(),!n){let d=AbortSignal.any([u.signal,AbortSignal.timeout(3e4)]),m=await Sn(Ni,d),p=await r.decodeAudioData(m);d.throwIfAborted();let h=document.createElement("canvas");h.width=h.height=1,i=h.getContext("2d",{willReadFrequently:!0}),n=k1(r,p)}s=!0}catch{u.signal.aborted||t("Звук недоступен. Прогулку можно продолжить без звука.")}finally{o===u&&(o=void 0,l())}}return e.addEventListener("click",()=>{f()}),{toggle:f,play(u){a=u,c=0,n?.active(a&&s)},walk(u,d,m,p){!s||!a||!n||d<=0||d>Zc[m]||(c+=d/Zc[m],!(c<1)&&(c-=1,n.footstep(!!i&&R1(i,u,p))))}}}var Qc=45e3,e0="#lyceum-1911",t0="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function $e(e,t){e.textContent!==t&&(e.textContent=t),e.hidden=t.length===0}function S1(e,t,r,n){let o=e.clientWidth||1,i=e.clientHeight||1,a=matchMedia("(pointer:coarse)").matches,s=t?r?512*288:a?1280*720:1920*1080:r||a?1920*1080:2880*1620,c=Math.min(4096/Math.max(o,i),Math.sqrt(s/(o*i)),Math.max(1,devicePixelRatio)*(t?1:1.55)),l=Math.max(1,Math.round(o*c*n)),f=Math.max(1,Math.round(i*c*n));e.width!==l&&(e.width=l),e.height!==f&&(e.height=f)}function r0(){let e=ji("yaroslavl-walk"),t=!1,r="capabilities",n=q("#view"),o=q("#details"),i=q("#progress"),a=q("#begin"),s=q("#screen"),c=q("#hint"),l=q("#notice"),f=q("#needle"),u=q("#menu"),d=q("#top"),m=q("#commands"),p=q("#walk"),h=q("#retry"),y=q("#feedback"),g=q("#again"),b=null,x,w,T,R=!1,P=!0,k=!1,z=0,L=0,A="loading",_=0,V=0,C=0,W=-1e4,I=0,H=!1,j=!1,oe=!1,Z=null,U="",Q=!1,ae=new Rn,re=matchMedia("(pointer:coarse)"),_e=0,ct=matchMedia("(prefers-reduced-motion: reduce)"),kt=q("#tour"),Se,ot=Jc(q("#sound"),Pe),Ve=Xc(q("#quality"),{current:()=>b?.current,paint:v=>ut(v,H&&A==="walking"),failed:Ze,report:Pe});function Fr(v){kt.hidden=v!==1911,Se=void 0,Ve.enter()}function Ct(){return A==="walking"&&!o.open&&!ve.dialog.open&&b?b.current.world:null}function Ke(){!b||!w||(w.save(b.current.world)||$e(q("#storage"),t0),k=!1,z=performance.now())}function Pe(v,F){clearTimeout(L),T=F,g.hidden=!F,q("#feedback-check").hidden=!F,y.hidden=!v,q("#message").textContent=v,v&&!F&&(L=window.setTimeout(()=>Pe(""),7600))}function Dr(){ot.play(!1),nt.clear(),cancelAnimationFrame(_),_=0,$e(c,""),$e(l,""),A==="walking"&&Ke(),Pe("")}function Ao(){if(b){if(A!=="walking"){ve.menu.focus({preventScroll:!0});return}ot.play(!0),n.focus({preventScroll:!0}),V=performance.now(),ae.reset(),_e=0,W=-1e4,oe=H,j=!1,H=!1,$e(l,b.current.world.notice),_=requestAnimationFrame(ur)}}let ve=oc({available:()=>!!b&&!o.open,freeze:Dr,select(v){b&&b.pending!==v&&(ve.progress(v),b.select(v))},cancel:()=>b?.cancel(),resume:Ao});function lr(v){$e(c,v),I=performance.now()+4900}let nt=Wa(n,q("#joystick"),q("#run"),{active:Ct,pause:Nt,map:()=>fr(!0),hint:lr});function lt(v){let F=v==="walking";A=v,document.body.dataset.mode=v,u.hidden=d.hidden=m.hidden=F,p.hidden=!F,q("#actions").hidden=v!=="ready"&&v!=="paused",q("#failure").hidden=v!=="error",q("#loading").hidden=v!=="loading",q("#begin span").textContent=v==="paused"||R?"Продолжить":"Начать прогулку",ve.menu.disabled=v==="loading"||v==="error",q("#about").hidden=v==="loading"||v==="error",n.tabIndex=F?0:-1,F||(ot.play(!1),nt.clear(),$e(l,""),$e(c,""),cancelAnimationFrame(_),_=0)}function ut(v,F){S1(n,F,v.slow,F&&Ve.active()&&!v.slow?ae.factor:1);let N=v.world.pose;try{v.draw.render(N,C)}catch(G){if(Q||!Ve.recover(v))throw G;v.draw.render(N,C),v.draw.finish()}f.style.transform=`rotate(${-N.yaw}rad)`,A==="walking"&&$e(l,v.world.notice)}function Ze(v){Ve.reset(Q),Se=void 0,Z?.abort(),Z=null,b?.dispose(),b=null,ve.close(),Pe(""),o.open&&o.close(),lt("error");let F=Je(v,r==="fetch"||r==="manifest"?"DATA":"RENDER",r);t=F.code==="HTTP_410",h.textContent=t?"Обновить страницу":"Повторить",q("#reason").textContent=e.fail(F),h.focus({preventScroll:!0})}function ur(v){_=0;let F=b?.current;if(!(!F||!Ct()))try{let N=Math.max(0,(v-V)/1e3);V=v;let G=F.world.pose,Y=nt.advance(F.world,N),$=Y.moving;Se&&($?(Se=void 0,$e(c,"")):(Se.advance(F.world,N)||(Se=void 0,lr("Теперь можно идти в любую сторону")),$=!0));let pe=F.world.pose;ot.walk(F,Math.hypot(pe.x-G.x,pe.z-G.z),Y.gait,Ve.active()),$&&(!y.hidden&&!T&&Pe(""),W=v,j=!0,k=!0),k&&(v-W>400||v-z>=2e3)&&Ke();let ee=j||v-W<(F.slow?620:190),te=!F.slow&&!ct.matches&&(F.world.pose.x>780||Ve.active());!ct.matches&&(!F.slow||ee)&&(C+=Math.min(.24,N)),I<v&&!c.hidden&&$e(c,""),oe||=$||ee!==H||te;let se=Ve.active()&&!F.slow,X=re.matches||!ee?30:60,ne=!se||!te||ee&&!H||v-_e>=1e3/X-1.6;oe&&ne&&!Ve.confirming()&&F.draw.available()&&(se&&(ee||te)&&ae.frame(v,X),_e=v,ut(F,ee||te),j=!1,H=ee,oe=!1),_=requestAnimationFrame(ur)}catch(N){Ze(N)}}function Ir(){if(!b||A!=="ready"&&A!=="paused"||o.open||ve.dialog.open)return;let v=A==="ready";nt.clear(),P=!1,Ke(),v&&U&&U===location.hash&&(history.replaceState(null,"",location.pathname+location.search),U=""),lt("walking"),Ao(),v&&!Se&&lr(matchMedia("(pointer:coarse)").matches?"Слева — движение, справа — обзор":"Щёлкните по сцене для обзора мышью")}function Nt(){ve.cancel();let v=b?.current;if(!(A!=="walking"||!v)){Ke(),lt("paused"),a.focus({preventScroll:!0});try{ut(v,!1)}catch(F){Ze(F)}}}function fr(v){if(!b||o.open||ve.dialog.open)return;Nt();let F=b?.current;if(F){if(q("#history").hidden=v,q("#district").hidden=!v,q("#dialogTitle").textContent=v?"Карта квартала":"О реконструкции",v){let N=Si(x,F.world.year),G=q("#mapStatus");$e(G,""),ac(q("#plan"),F.scene,F.cover,F.world.pose,N),ic(q("#stops"),N,F.world.year,Y=>{if(!(!o.open||!b||b.current!==F))try{let $=Vt(F.scene,Y);if(!b.reposition($.world)){$e(G,"Не удалось показать это место. Вы остались в прежней точке.");return}Se=void 0,o.close(),Ir(),Pe($.message)}catch($){Ze($)}})}o.showModal(),o.scrollTop=0}}async function ko(){if(Z||b)return;if(Q){q("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),r="capabilities";let v=new AbortController;Z=v,lt("loading"),i.value=0;let F=window.setTimeout(()=>v.abort(new DOMException("timeout","TimeoutError")),Qc),N=null;try{let G=Cc(n);r="manifest",e.stage(r);let Y=await Qs(v.signal);v.signal.throwIfAborted(),x=Y,ve.configure(Y),w=new jo(Y);let $=w.read();$e(q("#storage"),$.kind==="unavailable"?t0:"");let pe=location.hash===e0,ee=!pe&&$.kind==="candidate"?$.data:void 0,te=qc(G,Y);i.value=7;let se=ci(location.hash)??nc(Y,location.hash);U=se||pe?location.hash:"";let X=ge=>{Z===v&&(i.value=ge)};r="fetch",e.scene(se?.year??ee?.year??St,!se&&!!ee);let ne=se?await te.change(se.year,se.view,v.signal,X):await te.initial(ee,v.signal,X);N=ne.visit,v.signal.throwIfAborted(),R=!!ne.restored,P=!se&&!R,r="firstFrame",e.stage(r),ut(N,!1);let ft=mt(N.world.year);ft?Ve.prepare(N):N.draw.finish(),i.value=96,await document.fonts.ready;do await sr(v.signal),v.signal.throwIfAborted();while(!N.draw.available());if(ft&&N.draw.finish(),G.gl.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene(N.world.year,R),e.ready(N.world.year),r="ready",b=new hn(N,{prepare(ge,yt,Rt){if(!AbortSignal.timeout)throw new de("ABORT_TIMEOUT","capabilities");let Oi=AbortSignal.any([Rt,AbortSignal.timeout(Qc)]);return te.change(ge,yt,Oi,o0=>{Oi.aborted||ve.progress(ge,o0)})},nextFrame:sr,paint(ge){ut(ge,!1),ge.draw.finish()},release:Ci,commit(ge,yt){P=!1,H=!1,e.ready(ge.world.year),ve.update(ge.world.year),Fr(ge.world.year),Ke(),ve.close(),Pe(yt)},failed(ge,yt){ve.close();let Rt=Je(yt,"DATA","fetch");t=Rt.code==="HTTP_410",g.textContent=t?"Обновить страницу":"Повторить",Pe(`Не удалось открыть ${ge} год. ${e.fail(Rt,ge)}`,ge)}}),ve.update(N.world.year),N=null,se?Pe(ne.message||se.name):$.kind==="invalid"?Pe("Сохранение повреждено или устарело. Вы у начала маршрута."):Pe(ne.message),i.value=100,lt("ready"),Fr(b.current.world.year)}catch(G){N&&Ci(N),Z===v&&Ze(v.signal.aborted?Je(G,"TIMEOUT",r):G)}finally{clearTimeout(F),Z===v&&(Z=null)}}kt.addEventListener("click",()=>{if(!(!b||b.current.world.year!==1911||ve.dialog.open||o.open))try{let{world:v}=Vt(b.current.scene,qi(0)),F=C;if(C=0,!b.reposition(v)){C=F,Pe("Не удалось начать маршрут. Вы остались в прежней точке.");return}Se=new Ln,Pe(""),Ir(),lr("Начните идти или осмотритесь, чтобы взять управление")}catch(v){Ze(v)}}),document.addEventListener("keydown",v=>{!b||o.open||ve.dialog.open||v.repeat||v.ctrlKey||v.altKey||v.metaKey||v.shiftKey||(v.code==="KeyU"&&(v.preventDefault(),Ve.toggle()),v.code==="KeyV"&&(v.preventDefault(),ot.toggle()))}),a.addEventListener("click",Ir),h.addEventListener("click",()=>t?location.reload():void ko()),q("#pause").addEventListener("click",Nt),q("#map").addEventListener("click",()=>fr(!0)),q("#quickMap").addEventListener("click",()=>fr(!0)),q("#about").addEventListener("click",()=>fr(!1)),q("#close").addEventListener("click",()=>o.close()),Ri(o,()=>o.close()),q("#dismiss").addEventListener("click",()=>Pe("")),g.addEventListener("click",()=>{t?location.reload():T&&ve.select(T)}),s.hidden=!document.fullscreenEnabled,s.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{s.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let v=!!document.fullscreenElement,F=v?"Выйти из полноэкранного режима":"На весь экран";s.title=F,s.setAttribute("aria-label",F),q("#screen use").setAttribute("href",v?"#shrink":"#expand")}),n.addEventListener("webglcontextlost",v=>{v.preventDefault(),Q=!0,Ze(new de("CONTEXT_LOST","gpu"))}),n.addEventListener("webglcontextrestored",()=>{Q=!1,q("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let zr=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(zr),zr=requestAnimationFrame(()=>{let v=b?.current;if(v)try{if(A==="ready"&&P&&!ve.dialog.open){let F=Go(n.clientWidth/n.clientHeight),N=v.world.pose;v.world.look(F.yaw-N.yaw,F.pitch-N.pitch)}ut(v,H&&A==="walking")}catch(F){Ze(F)}})}),window.addEventListener("hashchange",()=>{location.hash!==e0&&!ci(location.hash)||(A==="walking"&&Ke(),location.reload())}),ko(),()=>b?.current.world}r0();
