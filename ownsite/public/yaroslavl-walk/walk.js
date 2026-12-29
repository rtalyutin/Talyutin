var U={"ultra-surface.webp":{bytes:1647342,sha256:"75b1e76063816531a434e4c1ca20bfe6c094c740a67afafde760b88147201580"},"ultra-nrm.webp":{bytes:2269122,sha256:"2fff41568e3024b76e0ae1cafbf010a760ab042b128aa15315a697ba43fc730b"},"ultra-botany.webp":{bytes:338728,sha256:"cd4142e565f381a16e70e1817bb3207806a2b5e35f62703700c3646b44324f65"},"ultra-light.webp":{bytes:461830,sha256:"c6374fb127593b1e912d0ef074f2d2b8230649860dd5b6ad2b9f9803f0eedc23"},"ultra-sky.webp":{bytes:245658,sha256:"1a4a6394903b736ec2ba3fd20f53ae9eb5ee2e9ee0fb793395e88752f57cfc97"},"ultra-garden.bin.gz":{bytes:3643848,sha256:"1c0c0cad5bf4f12129064a5f7422a0c1edbba60db8f1930b99d6a26e5d1293b7"},"garden.mp3":{bytes:609009,sha256:"aa8e0a75e8ac276a70f0dbf9f9adfa49b4b219e0f7520978b59fe5ae2a38b3b6"}};var Ai={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},ql=Object.keys(Ai),fe=class extends Error{code;phase;meta;constructor(t,o,n={},r=Ai[t]){super(r),this.code=t,this.phase=o,this.meta=n}};function He(e,t,o,n={}){return e instanceof fe?(e.meta={...n,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new fe("TIMEOUT",o,n):new fe(t,o,n)}function bo(e,t,o){let n=e.status,r={asset:t,status:n,expectedVersion:o.slice(0,16)};if(n!==200)throw new fe(n===410?"HTTP_410":n===404?"HTTP_404":"HTTP_OTHER","fetch",r);if(!e.body)throw new fe("FETCH","fetch",r);if(e.headers.get("content-type")?.includes("text/html"))throw new fe("MIME","fetch",r);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new fe("GZIP_STREAM","unpack",r);return e.body}function ki(e){let t=o=>{throw new fe(o,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function Ri(e){let t=document.getElementById("launch-help"),o=t?.dataset.build??null,n=document.querySelectorAll("a[data-check]"),r=performance.now(),i=!1,a=null,s=null,c=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let f=t.querySelector("button");f&&(f.hidden=!0);let u=t.querySelector("span");u&&(u.textContent="Долго загружается?")}function l(f,u){let d=u?.meta,m={route:e,build:o,phase:f,code:u?.code??null,asset:d?.asset??null,expectedVersion:d?.expectedVersion??null,status:d?.status??null,elapsedMs:Math.round(performance.now()-r),bytes:d?.bytes??null,year:a,restored:s,firstFrame:i};for(let p of n)p.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return l("script"),{begin(f){r=performance.now(),i=!1,a=f??null,s=null,t&&(t.hidden=!1),l("capabilities")},stage(f){l(f)},scene(f,u=!1){a=f,s=u,l("fetch")},ready(f){i&&a===f&&!c||(c=!1,i=!0,a=f,t&&(t.hidden=!0),l("ready"))},fail(f,u){c=!0,u!==void 0&&(a=u),l(f.phase,f);let d=f.meta.asset;return f.message+" ["+f.code+(d?" · "+d:"")+"]"}}}var _e=[1911,1962,2026],At=_e[0];function Ce(e){return _e.some(t=>t===e)}function Ct(e,t){return typeof e=="number"&&Object.hasOwn(t.calendar,e)}var Pr=["masonry","land","grove","meadow","water","sky"],se=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Pi=["cover","reflection","landlight","walls"],Nt=e=>Pi.some(t=>t===e),Sc=[...se.filter(e=>!Nt(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Pc=["mesh.bin.gz","scene.json",...Pi.map(e=>`${e}.webp`)],Lc=["placements.json.gz","survey.json"];function Sr(e,t){return e===At?t:`${e}-${t}`}function hn(e,t){return Nt(t)?Sr(e,`${t}.webp`):`${t}.webp`}var Li=[...Sc,..._e.flatMap(e=>Pc.map(t=>Sr(e,t)))],Fc=[...Li,..._e.flatMap(e=>Lc.map(t=>Sr(e,t)))];function bn(e,t){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&t==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var gn="cal-leaves.bin.gz";function yn(e){return[e.plan,e.ground,gn,...e.maps,...e.layers]}function Si(e){return e===null||le(e)&&Pe(e.id)&&ct(e.x)&&ct(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function Dc(e,t){return le(e)&&Pe(e.terrain,1010,t)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(o=>typeof o=="string"&&/^cal-paint-\d{4}\.webp$/.test(o))&&ct(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(o=>typeof o=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(o))&&new Set(e.layers).size===e.layers.length&&Pe(e.objects,1,1e4)&&bt(e.selection)&&Si(e.landmark)&&Si(e.belfry)&&typeof e.chambers=="boolean"}function D(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function le(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Pe(e,t=1,o=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=o}function ct(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function ve(e,t){return Array.isArray(e)&&e.length===t&&e.every(ct)}function bt(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function Fi(e){return ve(e,4)&&e[0]<e[2]&&e[1]<e[3]}function Di(e,t="local"){let o=le(e)&&bn(e.world,e.catalogue);D(le(e)&&e.format===3&&bt(e.baked)&&bt(e.chronology)&&bt(e.release)&&bt(e.world)&&bt(e.catalogue)&&ve(e.years,o?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((c,l,f)=>Number.isInteger(c)&&(!l||c>f[l-1]))&&le(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&le(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&Fi(e.zone.bounds)&&le(e.editions)&&Object.keys(e.editions).length===_e.length&&le(e.files),"манифест");let n=new Set(t==="web"?Li:Fc),r=e.sites;if(e.gardens!==void 0){D(!o&&le(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[c,l,f,u]=e.zone.bounds;for(let[d,m]of Object.entries(e.gardens))D(/^green-[a-z0-9-]{1,48}$/.test(d)&&le(m)&&typeof m.name=="string"&&m.name.trim()!==""&&m.name.length<=180&&Pe(m.start,1010,2026)&&Pe(m.end,m.start+1,2027)&&ve(m.view,4)&&m.view[0]>=c&&m.view[0]<=f&&m.view[1]>=l&&m.view[1]<=u&&Math.abs(m.view[2])<=180&&Math.abs(m.view[3])<=60,"точка осмотра сада")}let i=new Set,a=new Set;if(o)D(r===void 0,"предыдущий каталог");else{D(le(r)&&Object.keys(r).length===9,"памятники Стрелки");for(let[c,l]of Object.entries(r))D(/^[a-z0-9-]{1,60}$/.test(c)&&le(l)&&Pe(l.id)&&!i.has(l.id)&&typeof l.name=="string"&&l.name.trim().length>0&&l.name.length<=240,"запись каталога"),i.add(l.id)}for(let c of e.years){let l=e.calendar[c];if(D(Dc(l,c),`календарь ${c}`),o)D(l.strelka===void 0,"предыдущий календарь");else{let f=l.strelka;D(Array.isArray(f)&&f.length<=i.size&&new Set(f).size===f.length&&f.every(u=>typeof u=="string"&&le(r)&&Object.hasOwn(r,u)&&l.layers.includes(`cal-model-${u}.bin.gz`)),`маршрут ${c}`);for(let u of f)a.add(u)}for(let f of yn(l))n.add(f)}D(a.size===i.size,"пропуски в маршруте");let s=new Set;for(let c of _e){let l=e.editions[c],f=e.calendar[c];D(le(l)&&l.scene===Sr(c,"scene.json")&&l.geometry===Sr(c,"mesh.bin.gz")&&le(f)&&l.terrain===f.terrain&&bt(l.light)&&!s.has(l.light),`эпоха ${c}`),s.add(l.light)}for(let c of n){let l=e.files[c];D(le(l)&&bt(l.sha256)&&Pe(l.bytes,1,16777216),c)}return D(Object.keys(e.files).length===n.size,"набор файлов"),e}function xn(e,t){return le(e)&&ct(e.x)&&ct(e.z)&&ct(e.pitch)&&e.pitch>0&&Pe(e.width,2,2048)&&Pe(e.depth,2,2048)&&e.x<=t[0]&&e.z<=t[1]&&e.x+(e.width-1)*e.pitch>t[2]&&e.z+(e.depth-1)*e.pitch>t[3]&&ve(e.samples,e.width*e.depth)}function Lr(e){if(!le(e)||!Pe(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&ve(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let n of e.opaque)if(!ve(n,6)||n[4]>=n[5]||Math.hypot(n[0]-n[2],n[1]-n[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,o=e.points;for(let n=0;n<o.length;n++){let r=o[n],i=o[(n+1)%o.length];if(!ve(r,2)||!ve(i,2)||r[0]===i[0]&&r[1]===i[1])return!1;t+=r[0]*i[1]-i[0]*r[1]}return t>1e-5}function sr(e){if(!le(e)||"soot"in e&&(!ct(e.soot)||e.soot<0||e.soot>1)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!Pr.some(o=>e.pass===o)||!Pe(e.start,0)||!Pe(e.length)||e.start%3!==0||e.length%3!==0||!Pe(e.offset,0)||!Pe(e.count)||!ve(e.box,6))return!1;let t=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||t[1]<=0)?!1:t[0]<=t[3]&&t[1]<=t[4]&&t[2]<=t[5]}function go(e,t=At){D(le(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===t&&(!("selection"in e)||bt(e.selection))&&(!("probe"in e)||ve(e.probe,3))&&Fi(e.bounds)&&Pe(e.byteLength,16,64*1024*1024),"версия и границы"),D(xn(e.heights,e.bounds),"рельеф"),D(ve(e.cover,5)&&e.cover[2]>0&&Pe(e.cover[3],2,4096)&&Pe(e.cover[4],2,4096)&&ve(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&ve(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),D(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(Lr),"препятствия"),D(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(sr),"пакеты геометрии");let o=e.draws;return D(Pr.every(n=>o.some(r=>r.pass===n)),"слои квартала"),e}function cr(e,t){D(e.byteLength===t.byteLength&&e.byteLength>=16,"размер геометрии");let o=new DataView(e);D(o.getUint32(0,!1)===1498886193,"YW01");let n=o.getUint32(4,!0),r=o.getUint32(8,!0),i=o.getUint32(12,!0);D(n>0&&r>0&&r%3===0&&i>0&&16+n*24+r*4+i*32===e.byteLength,"раскладка буферов");let a=new Float32Array(e,16,n*3),s=new Int8Array(e,16+n*12,n*4),c=new Uint8Array(e,16+n*16,n*4),l=new Uint16Array(e,16+n*20,n*2),f=new Uint32Array(e,16+n*24,r),u=new Float32Array(e,16+n*24+r*4,i*8);for(let d=0;d<a.length;d++)D(ct(a[d]),"координаты");for(let d=3;d<s.length;d+=4)D(s[d]>=0&&s[d]<=17,"материал");for(let d=0;d<f.length;d++)D(f[d]<n,"индексы");for(let d=0;d<u.length;d++)D(ct(u[d])&&(d%8<4||u[d]>0),"экземпляры");for(let d of t.draws)D(d.start+d.length<=r&&d.offset+d.count<=i,"диапазоны");return{xyz:a,normals:s,paint:c,uv:l,indices:f,instances:u}}var E={matte:0,iron:1,glass:2,blade:3,wood:4},kt=10,wn=([e,t,o],[n,r,i])=>[e-n,t-r,o-i],vn=([e,t,o],[n,r,i])=>[t*i-o*r,o*n-e*i,e*r-t*n],Tn=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function P(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var ae=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,o,n,r,i=E.matte,a=r){let s=Tn(vn(wn(o,t),wn(n,t)));this.vertices.push(...t,...s,...r,i,...o,...s,...r,i,...n,...s,...a,i)}quad(t,o,n,r,i,a){this.triangle(t,o,n,i,a),this.triangle(t,n,r,i,a)}box(t,o,n,r){let i=a=>[t[0]+((a&1)-.5)*o[0],t[1]+((a>>1&1)-.5)*o[1],t[2]+((a>>2&1)-.5)*o[2]];for(let[a,s,c,l]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(i(a),i(s),i(c),i(l),n,r)}tube(t,o,n,r,i,a=E.matte,s=8){let c=Tn(wn(o,t)),l=Tn(vn(Math.abs(c[2])>.94?[0,1,0]:[0,0,1],c)),f=vn(c,l),u=(d,m,p)=>{let h=(p+.5)*2*Math.PI/s,y=m*Math.cos(h),g=m*Math.sin(h);return[d[0]+y*l[0]+g*f[0],d[1]+y*l[1]+g*f[1],d[2]+y*l[2]+g*f[2]]};for(let d=0;d<s;d++){let m=u(t,n,d),p=u(t,n,d+1),h=u(o,r,d+1),y=u(o,r,d);n>0&&this.triangle(m,p,h,i,a),r>0&&this.triangle(m,h,y,i,a)}}turn(t,o,n,r=10){for(let i=1;i<n.length;i++){let[a,s]=n[i-1],[c,l,f,u]=n[i];this.tube([t,o,a],[t,o,c],s,l,f,u,r)}}};var A={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var zi=[719,-282],Ii=14,qt=[zi[0]-Math.sqrt(A["T16.02"]**2-Ii**2),zi[1]-Ii],_i=A["T16.05"],Mn=[694,-309];function Xe(e,t){let o=e(...t);if(o===null||!Number.isFinite(o)||o<=0)throw new Error("Нет опоры для объекта 1911 года.");return o}var Fr={east:756.16,north:-316.54,angle:1.007404088974};function Re(e,t){let{east:o,north:n,angle:r}=Fr;return[o+e*Math.cos(r)-t*Math.sin(r),n+e*Math.sin(r)+t*Math.cos(r)]}var Bi=Re(10.24,14.87);function rt([e,t],o){let n=Math.cos(o),r=Math.sin(o);return(i,a)=>[e+i*n-a*r,t+i*r+a*n]}function Be(e,t,o,n){let r=rt(e,t),i=o/2,a=n/2;return[r(-i,-a),r(i,-a),r(i,a),r(-i,a)]}var X={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function Dr(e,[t,o,n],r,i,a,s){let c=r/2,l=i/2,f=n+a,u=[t-c,o-l,n],d=[t+c,o-l,n],m=[t+c,o+l,n],p=[t-c,o+l,n],h=Math.max(0,c-l*.81),y=[t-h,o,f],g=[t+h,o,f];e.quad(u,d,g,y,s,E.iron),e.triangle(d,m,g,P(s,.92),E.iron),e.quad(m,p,y,g,s,E.iron),e.triangle(p,u,y,P(s,.92),E.iron),e.box([t,o,n-.07],[r,i,.14],s,E.iron),e.box([t,o,f],[h*2+.09,.096,.073],P(s,1.08),E.iron)}var yo={key:"house-w1185575013",source:[683.515,-327.275],triangles:84};function Vi(e){let t=A["T16.11"],o=A["T16.12"],n=yo.source,r=-.59967,i=new ae,{stone:a,chalk:s,plaster:c,tin:l,panes:f,wood:u}=X;i.box([0,0,-.116],[t,o,1.145],a),i.box([0,0,1.977],[t-.13,o-.13,3.05],P(c,.93)),i.box([0,0,3.47],[t+.08,o+.08,.22],s);for(let d of[-1,1]){for(let m=-2;m<=2;m++){let p=m*2.15,h=d*o/2;if(d===1&&m===0){i.box([p,h,1.29],[1.56,.19,2.38],s),i.box([p,h+.075,1.25],[1.34,.12,2.22],P(u,.69),E.wood),i.box([p,h+.162,.066],[1.63,.406,.229],a);continue}i.box([p,h,1.904],[1.17,.169,1.846],s),i.box([p,h+d*.087,1.898],[.961,.033,1.626],f),i.box([p,h+d*.106,1.898],[.044,.051,1.663],c),i.box([p,h+d*.105,2.149],[1.065,.044,.061],c),i.box([p,h+d*.105,1.022],[1.363,.171,.102],s)}for(let m of[-1,0,1]){let p=d*t/2;i.box([p,m*2.395,1.9],[.16,1.16,1.82],s),i.box([p+d*.08,m*2.395,1.9],[.029,.934,1.592],f),i.box([p+d*.107,m*2.395,1.9],[.035,.059,1.62],c)}}return Dr(i,[0,0,3.693],t+.69,o+.69,1.757,l),i.box([1.98,.94,5.235],[.664,.68,1.923],a),i.box([1.98,.94,6.143],[.808,.82,.16],c),{...yo,centre:n,angle:r,floor:Xe(e,n),walls:[Be(n,r,t+.28,o+.28)],data:i.data}}var Ot=[687.88291,-17.25411],Gt=Math.atan2(10,21),Ui=Math.cos(Gt),Ci=Math.sin(Gt),Ni=rt(Ot,Gt);function Ic(e,t){let o=e-Ot[0],n=t-Ot[1];return[o*Ui+n*Ci,n*Ui-o*Ci]}var ue={start:-15.64,end:A["T26.01"]-15.64,top:A["T07.07"],edge:A["T26.02"]/2,clear:A["T26.04"]/2,opening:A["T26.05"]/2,rise:A["T26.06"],thickness:A["T26.10"],grade:A["T26.09"]/100},zr={u:ue.edge+A["T26.03"]+A["T25.01"]/2,v:13.77,width:A["T25.01"],depth:A["T25.02"],base:ue.top-5.8},_c=ue.top-ue.thickness-A["T26.08"];function Bc(e){return _c-(e+ue.edge)*ue.grade}function Vc(e){let t=(e+ue.edge)/(ue.edge*2);return Bc(e)+A["T26.08"]+t*(A["T26.07"]-A["T26.08"])}function En(e,t){return Math.abs(t)>ue.opening?-1/0:Vc(e)-ue.rise*(1-Math.sqrt(Math.max(0,1-(t/ue.opening)**2)))}var lr="deck/volga-stone";function qi(e,t,o,n,r,i){if(Math.abs(e-Ot[0])>29||Math.abs(t-Ot[1])>42)return"ground";let[a,s]=Ic(e,t),c=Math.abs(a),l=Math.min(s-ue.start,ue.end-s);if(c>=ue.edge+n||l<=-n)return"ground";let f=c+n<=ue.clear;if(l<0)return f?"ground":"wall";if(f&&(i!=="ground"||l<=.56&&Math.abs(o-ue.top)<.16))return"deck";if(i==="deck")return"wall";let u=Math.abs(s)+n,d=En(Math.max(-ue.edge,a-n),u);return o+r+n*ue.grade+.04<=d?"ground":"wall"}var Ir=[436.2,.5],Br=Math.atan2(Ir[1]-qt[1],Ir[0]-qt[0])-Math.PI/2,Oi=Math.cos(Br),Gi=Math.sin(Br),_r=rt(qt,Br)(0,A["T28.03"]),ce=rt(_r,Br),Se=Br;function An(e,t){let o=e-_r[0],n=t-_r[1];return[o*Oi+n*Gi,n*Oi-o*Gi]}var vo=A["T28.01"],Vr=A["T28.02"]*.5,ur=An(...Ir)[1],Uc=74,To=ce(0,Uc),Wi=A["T28.05"],kn=A["T28.06"];function xo(e){let t=Wi*.5+.08;return Array.from({length:14},(o,n)=>{let r=n/13*Math.PI/2;return ce(e*(t+(Vr-t)*Math.sin(r)),12.5*(1-Math.cos(r)))})}function wo(e){return Array.from({length:17},(t,o)=>{let n=o/16*Math.PI*.5;return ce(e*Vr*Math.cos(n),vo-19*(1-Math.sin(n)))})}var Cc=[...xo(1),...wo(1),...wo(-1).toReversed().slice(1),...xo(-1).toReversed()];var Nc=[_r,ce(0,-4),ce(15,-7),[549.7,-91.6]],qc=[-1,1].map(e=>[ce(e*32,-58),ce(e*31,-12),ce(e*32.1,18),ce(e*32.1,134),ce(e*32.1,238),ce(e*31,267)]);function Oc(){let e=[];for(let t of[-1,1])for(let o of[0,1]){let n=1+o+ +(t>0)*2;for(let r=0;r<23;r++){let i=r%2===0,s=Math.floor(r/2)/(i?11:10),c=o?ur+8.5:i?18:10,l=o?vo-(i?18:12):ur-8.5,f=n*23+r,u=c+s*(l-c)+Math.cos(f*11.147)*1.75,d=(i?18.9:9.84)+Math.sin(f*7.1)*1.27,m=9.45+1.15*Math.sin(f*4.29);e.push({root:ce(d*t,u),width:m,height:13.6+1.85*Math.cos(f*5.52),angle:f*2.39%(2*Math.PI),group:n})}}return e}var Rn=Oc(),Gc=A["T09.03"],Wc=A["T09.02"],ji=[[812,-315],[815,-333],[820,-349],[823,-365],[816,-378]],Mo=ji.map((e,t)=>({root:t===0?[811.87,-313.17]:t===4?[821.1,-361.7]:[814.31+1.42*(t-1),-334.54-Wc*(t-1)+.234*Math.sin(t*7)],width:Gc*(1+.04*Math.sin(t*8)),height:A["T09.01"]*(1-.073*Math.sin(t*9)**2),angle:t*1.21,group:0}));function Hi(e,t){if(!(e<810||e>825||t<-380||t>-310))return Mo[ji.findIndex(([o,n])=>Math.abs(e-o)<.02&&Math.abs(t-n)<.02)]}function Xi(e,t){if(e<295||e>569||t<-141||t>176)return!1;let[o,n]=An(e,t);return Math.abs(o)<35&&n>=-8&&n<=vo+8}var Ye={from:1911,to:1912},lt=e=>Ye.from<=e&&e<Ye.to;var jc={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},Yi={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},Ur={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},Hc={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},$i={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},Xc={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},Rt={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},Yc={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function we(e,t,o,n,r=0){return{id:e,cover:t,...Ye,...o,priority:Yc[t],points:n,width:r}}var Cr=we("sobornaya","square",jc,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),Sn=[Cr,we("west-yard","court",Yi,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),we("school-yard","court",Yi,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),we("volga","bank",$i,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),we("kotorosl","bank",$i,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),we("orchard","turf",Ur,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),we("north-verge","turf",Ur,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),we("west-verge","turf",Ur,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),we("carriage-verge","worn",Hc,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),we("belfry-verge","turf",Ur,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),we("lime-verge","turf",Ur,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),we("through","foot",Rt,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),we("cathedral","foot",Rt,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],A["T18.02"]),we("carriage","cart",Xc,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],A["T18.03"]),we("crossing","sand",Rt,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),we("close","foot",Rt,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),we("school","sand",Rt,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),we("south","foot",Rt,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),we("bypass","foot",Rt,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),we("riverside","foot",Rt,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],Ki=A["T17.01"]*A["T17.02"],Zi=Math.atan2(-18.8,35.5),$c={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},Ji={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},Pn=.16*.73,Qi=A["T14.07"]/2+Pn,Ln=[{id:"chain-road",...Ye,...$c,a:[676.5-Ki*Math.cos(Zi),-281.66-Ki*Math.sin(Zi)],b:[676.5,-281.66],spans:A["T17.01"],linked:!0},{id:"portico-south",...Ye,...Ji,a:[732.98,-322.05],b:Re(-Qi,16.65),spans:6,linked:!1},{id:"portico-north",...Ye,...Ji,a:Re(Qi,16.65),b:[749.48,-295.8],spans:5,linked:!1}],Fn={id:"pendant",...Ye,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},Eo={id:"west-door",...Ye,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},ea=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],yu=[...new Set([...Sn,...Ln,Fn,Eo].flatMap(e=>e.sources))];var qr=[620,-370,176,160],[Nr,Wt,ta,Dn]=qr,Te=2.5,Kc=Math.SQRT1_2/Te,Fe=ta*Te,Ve=Dn*Te,St=Fe*Ve,zn=e=>Math.min(1,Math.max(0,e)),fr=e=>{let t=zn(e);return t*t*(3-2*t)},Ao=e=>Math.round(255*zn(e));function Or(e,t){let o=Math.floor((e-Nr)*Te),n=Math.floor((t-Wt)*Te);return o<0||n<0||o>=Fe||n>=Ve?-1:o+n*Fe}function Ne(e,t,o,n=!1){let r=1/0,i=!1,a=e[n?e.length-1:0],s=a[0],c=a[1];for(let l=n?0:1;l<e.length;l++){let f=e[l][0],u=e[l][1],d=f-s,m=u-c,p=zn(((t-s)*d+(o-c)*m)/(d*d+m*m||1)),h=t-s-d*p,y=o-c-m*p;r=Math.min(r,h*h+y*y),n&&c>o!=u>o&&t<s+(o-c)*d/m&&(i=!i),s=f,c=u}return Math.sqrt(r)*(n&&!i?-1:1)}function ko(e,t,o){let n=ta,r=0,i=Dn,a=0;for(let[u,d]of e)n=Math.min(n,u-Nr-t),r=Math.max(r,u-Nr+t),i=Math.min(i,d-Wt-t),a=Math.max(a,d-Wt+t);let s=Math.max(0,Math.floor(n*Te)),c=Math.min(Fe,Math.ceil(r*Te)),l=Math.max(0,Math.floor(i*Te)),f=Math.min(Ve,Math.ceil(a*Te));for(let u=l;u<f;u++)for(let d=s;d<c;d++)o(d+u*Fe,Nr+(d+.5)/Te,Wt+(u+.5)/Te)}function Zc(e){let t=new Float32Array(St).fill(10),o=[];for(let n of e){if(n.length<3)continue;let r=Dn,i=0;for(let[,a]of n)r=Math.min(r,a-Wt),i=Math.max(i,a-Wt);for(let a=Math.max(0,Math.floor(r*Te));a<Math.min(Ve,Math.ceil(i*Te));a++){o.length=0;let s=Wt+(a+.5)/Te,[c,l]=n[n.length-1];for(let[f,u]of n)l>s!=u>s&&o.push((c+(f-c)*(s-l)/(u-l)-Nr)*Te),c=f,l=u;o.sort((f,u)=>f-u);for(let f=1;f<o.length;f+=2){let u=Math.max(0,Math.floor(o[f-1])),d=Math.min(Fe,Math.ceil(o[f]));d>u&&t.fill(0,a*Fe+u,a*Fe+d)}}}for(let n of[1,-1]){let r=n*Fe;for(let i=1;i<Ve;i++){let a=n===1?i*Fe:St-1-i*Fe;for(let s=0;s<Fe;s++){let c=a+s*n,l=Math.min(t[c],t[c-r]+1/Te);s>0&&(l=Math.min(l,t[c-n]+1/Te,t[c-r-n]+Math.SQRT2/Te)),s+1<Fe&&(l=Math.min(l,t[c-r+n]+Math.SQRT2/Te)),t[c]=l}}}return t}var Pt=1,Jc=2;function ra(e,t){let o=new Uint8Array(St*4),n=new Uint8Array(St),r=new Uint8Array(St),i=new Float32Array(St),a=Zc(e.walls);ko(Cr.points,0,(u,d,m)=>{let p=Ne(Cr.points,d,m,!0);if(p<=0||(e.level(d,m)??0)<.35)return;let h=4*u;i[u]=.46*Math.sin(d*1.03-m*.69)+.32*Math.sin(m*1.7+d*.72)+.22*Math.cos(d*3.1+m*2.7),o[h+1]=Ao(.28+.047*i[u]),o[h+2]=255,o[h+3]=Math.round(128*fr(p/8))});function s(u,d,m){o[u]=Math.round(o[u]+(d-o[u])*m)}function c(u){let{points:d,cover:m}=u;ko(d,0,(p,h,y)=>{let g=p*4;if(!o[g+3])return;let b=Ne(d,h,y,!0),x=fr((b+1.23*i[p])/(m==="bank"?6:3));m==="court"?s(g+1,110,x):s(g,Ao((m==="bank"?.94:m==="worn"?.58:.8)+.15*i[p]),x)})}function l({points:u,width:d},m){let p=d*.5;ko(u,p+1.7,(h,y,g)=>{let b=h*4;if(!o[b+3])return;let x=Ne(u,y,g),w=p-x,T=fr(.49+w*.71+.345*i[h]);if(m==="verge"){s(b,204,T);return}w>=-Kc&&(r[h]=Pt),s(b,0,Math.max(T,fr(.68+w*1.6)));let R=(m==="sand"?228:m==="foot"?189:158)+i[h]*13;s(b+1,R,T),m==="cart"&&(o[b+2]=Ao(x/2.5))})}for(let u of[...Sn].sort((d,m)=>d.priority-m.priority)){if(u===Cr)continue;let{cover:d}=u;d==="cart"||d==="foot"||d==="sand"?l(u,d):c(u)}for(let u of e.verge)l(u,"verge");for(let u of e.ways)l(u,"sand");function f([u,d,m],p){let h=p?3.5+m:1.05+m;ko([[u,d]],h,(y,g,b)=>{let x=Math.hypot(u-g,d-b)-m,w=y*4;if(!(x>h||!o[w+3])){if(p){let T=fr(1-x/3.5);n[y]=Math.max(n[y],Ao(T)),o[w]=Math.round(o[w]*(1-T*.68)),o[w+1]=Math.round(o[w+1]*(1-T*.67)),x<.62&&(r[y]|=Jc)}else x<.28&&(r[y]|=Pt);a[y]=Math.min(a[y],Math.max(0,x)*(p?.83:1.86))}})}for(let u=0;u<St;u++)a[u]<.51&&(r[u]=Pt);for(let u of e.stems)f(u,!0);for(let u of t)f(u,!1);for(let u=0;u<St;u++){let d=u*4;if(!o[d+3]){r[u]=Pt;continue}let m=a[u];m<2.1&&(o[d]=Math.round(o[d]*fr(m/.93)),o[d+3]===128&&(o[d+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:o,shelter:n,blocked:r}}var Ro={"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var oa={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var na=e=>e.map(([t,o])=>[t,o]),jt=e=>na(Ro[e]),Gr=[816.07,-323.04],t0=[869.8,-402.6],Wr=[[Gr,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],t0]],So=e=>na(oa[e]),ia=So("R04"),aa=So("R06"),r0=So("R03"),Fu=So("R01");function sa(e,t){return t<-300&&t>-432&&e>680&&Ne(r0,e,t)<1.9||e>671&&e<907&&t<-24&&t>-442&&(Ne(ia,e,t)<A["T08.03"]/2+.53||e>795&&t<-301&&Wr.some(o=>Ne(o,e,t)<(A["T09.03"]+A["T09.05"])/2))?!0:e>545&&e<813&&t<11&&t>-107&&Ne(aa,e,t)<(e<721?4.7:1.75)}var o0=Ro["Z04-20"].map(([e,t])=>[e,t]),n0=(e,t)=>e>448&&e<810&&t<-470&&t>-947&&Ne(o0,e,t,!0)>-18;function In(e,t,o){return o<=.18||Math.abs(e-793)<.03&&Math.abs(t+234)<.03||sa(e,t)||Xi(e,t)||!!Hi(e,t)||n0(e,t)||e>684&&e<1060&&t<-497&&t>-960||e>706&&e-t*.38>794&&e<1010&&t>-510&&o<1.6}var i0=A["T03.05"],a0=A["T03.04"]*.01,ca=`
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
  float width=mix(max(.04,slope)*${A["T36.01"].toFixed(2)},${(i0*a0).toFixed(4)},spit);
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
`;var Me=.32,da=1.7,s0=1.86,la=.0625,dr=8,Ht=.045,ua=Array.from({length:12},(e,t)=>{let o=Me/Math.cos(Math.PI/12);return[o*Math.cos(t*Math.PI/6),o*Math.sin(t*Math.PI/6)]}),c0=.0075;function he(e,t,o){let n=(t-e.x)/e.pitch,r=(o-e.z)/e.pitch,i=Math.floor(n),a=Math.floor(r);if(!Number.isFinite(n)||!Number.isFinite(r)||i<0||a<0||i+1>=e.width||a+1>=e.depth)return null;let s=n-i,c=r-a,l=a*e.width+i,f=e.samples;if(e.district){let d=1-c,m=f[l+e.width]*(1-Math.max(s,d))+f[l+1]*Math.min(s,d)+Math.abs(s-d)*f[l+(s>d?e.width+1:0)];return Number.isFinite(m)?m:null}let u=(1-Math.max(s,c))*f[l]+Math.min(s,c)*f[l+e.width+1]+Math.abs(s-c)*f[l+(s>c?1:e.width)];return Number.isFinite(u)?u:null}function l0(e,t,o){let n=!1,r=Number.POSITIVE_INFINITY,i=0,a=0,s=e.at(-1);for(let c of e){let l=c[0]-s[0],f=c[1]-s[1];s[1]>o!=c[1]>o&&t<s[0]+l*(o-s[1])/f&&(n=!n);let u=Math.max(0,Math.min(1,((t-s[0])*l+(o-s[1])*f)/(l*l+f*f))),d=t-(s[0]+u*l),m=o-(s[1]+u*f),p=d*d+m*m;p<r&&(r=p,i=d,a=m),s=c}return{inside:n,distance:Math.sqrt(r),dx:i,dz:a,needed:Me}}function _n(e,t,o){if("points"in e)return l0(e.points,t,o);let[n,r,i]=e.circle,a=t-n,s=o-r,c=Math.hypot(a,s);return{inside:c<i,distance:c,dx:a,dz:s,needed:Me+i}}function u0(e){if("circle"in e){let[n,r,i]=e.circle;return[n-i,r-i,n+i,r+i]}let t=e.points.map(n=>n[0]),o=e.points.map(n=>n[1]);return[Math.min(...t),Math.min(...o),Math.max(...t),Math.max(...o)]}function fa(e,t){return`${e},${t}`}function Po(e,t,o){return Math.max(t,Math.min(e,o))}var Lt=class{grid;area;#e=new Map;constructor(t,o,n){this.grid=t,this.area=o;for(let r of n){let[i,a,s,c]=u0(r);for(let l=Math.floor((i-Me)/dr);l<=Math.floor((s+Me)/dr);l++)for(let f=Math.floor((a-Me)/dr);f<=Math.floor((c+Me)/dr);f++){let u=fa(l,f),d=this.#e.get(u)??[];d.push(r),this.#e.set(u,d)}}}#t(t,o){return this.#e.get(fa(Math.floor(t/dr),Math.floor(o/dr)))??[]}distanceToEdge(t,o){let[n,r,i,a]=this.area;return Math.min(t-n,o-r,i-t,a-o)-Me}support(t,o,n="highest"){if(this.distanceToEdge(t,o)<-1e-8)return"edge";let r=he(this.grid,t,o);if(r===null)return"unknown";if(this.grid.district){let i=qi(t,-o,r,Me,s0,n);if(i==="wall")return"wall";if(i==="deck")return{x:t,z:o,level:ue.top,deck:!0}}if(r<=Ht)return"water";for(let[i,a]of ua){let s=he(this.grid,t+i,o+a);if(s===null)return"unknown";if(s<=Ht)return"water";if(Math.abs(s-r)>.347)return"slope"}return{x:t,z:o,level:r}}#r(t,o,n="highest"){let r=this.support(t,o,n);if(typeof r=="string")return r;for(let i of this.#t(t,o)){let a=_n(i,t,o);if(a.inside||a.distance<a.needed-1e-7)return"wall"}return r}safe(t,o,n="highest"){let r=this.#r(t,o,n);return typeof r=="string"?null:r}#o(){let{samples:t,width:o,pitch:n}=this.grid,r=0,i=0,a=-1/0;for(let s=0;s<t.length;s++){let c=t[s];if(!Number.isFinite(c))return null;a=Math.max(a,c),s%o>0&&(r=Math.max(r,Math.abs(c-t[s-1]))),s>=o&&(i=Math.max(i,Math.abs(c-t[s-o])))}return a>Ht?Math.hypot(r,i)/n:null}#n(t,o,n,r){for(let s of this.#t(t,o)){let c=_n(s,t,o);if((c.inside&&"points"in s?-c.distance:c.distance)+n<c.needed-1e-7)return!0}let i=n*r,a=he(this.grid,t,o);if(a===null)return!1;if(a+i<=Ht)return!0;for(let[s,c]of ua){let l=he(this.grid,t+s,o+c);if(l!==null&&(l+i<=Ht||Math.abs(l-a)>.347+2*i))return!0}return!1}landing(t,o,n="highest"){if(!Number.isFinite(t)||!Number.isFinite(o))return{kind:"blocked"};let r=this.#r(t,o,n);if(typeof r!="string")return{kind:"kept",foot:r};let i=this.#o(),[a,s,c,l]=this.area;if(i===null||c-a<2*Me||l-s<2*Me)return{kind:"blocked"};let f=null,u=1/0,d=(p,h)=>{let y=(p-t)**2+(h-o)**2;if(y>u+1e-10)return!1;let g=this.safe(p,h,n);return g?((!f||y<u-1e-10||Math.abs(y-u)<=1e-10&&(p<f.x||p===f.x&&h<f.z))&&(f=g,u=y),!0):!1},m=(p,h,y,g)=>{let b=Po(t,p,y),x=Po(o,h,g);if((b-t)**2+(x-o)**2>u+1e-10||d(b,x))return;let w=(p+y)*.5,T=(h+g)*.5,R=Math.hypot(y-p,g-h);if(!this.#n(w,T,R*.5,i)){if(d(w,T),R<=c0){d(p,h),d(y,h),d(p,g),d(y,g),d(w,x),d(b,T);return}y-p>=g-h?(t<=w&&m(p,h,w,g),m(w,h,y,g),t>w&&m(p,h,w,g)):(o<=T&&m(p,h,y,T),m(p,T,y,g),o>T&&m(p,h,y,T))}};return m(a+Me,s+Me,c-Me,l-Me),f?{kind:"moved",foot:f,reason:r}:{kind:"blocked"}}#i(t,o,n){let[r,i,a,s]=this.area,c=Po(t.x+o,r+Me,a-Me),l=Po(t.z+n,i+Me,s-Me),f=c!==t.x+o||l!==t.z+n?"edge":null,u;for(let m=0;m<4;m++){let p=!1;for(let h of this.#t(c,l)){let y=_n(h,c,l);if(y.distance>=y.needed&&!y.inside)continue;if(u=h.id,f="wall",y.inside||y.distance<1e-9)return{...t,limit:f,object:u};let g=(y.needed-y.distance+1e-6)/y.distance;c+=y.dx*g,l+=y.dz*g,p=!0;break}if(!p)break}let d=this.#r(c,l,t.deck?"deck":"ground");return typeof d=="string"?{...t,limit:f??d,object:u}:Math.abs(d.level-t.level)>la*1.04||Math.hypot(c-t.x,l-t.z)>Math.hypot(o,n)+1e-4?{...t,limit:"slope"}:{...d,limit:f,object:u}}move(t,o,n){let r=Math.hypot(o,n);if(!Number.isFinite(r)||r>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(r/la)),a={...t,limit:null};for(let s=0;s<i;s++)a=this.#i(a,o/i,n/i);return a}};var jr={west:-490,south:-1400,pitch:3.5,width:637,height:681},ze={west:196,south:-966,east:1043,north:245},ju=A["T02.01"],Hr=jr.width*jr.height;function ma(e){if(e.byteLength!==Hr*2)throw new Error("Изменилась сетка рельефа Стрелки.");let t=new DataView(e),o=new Float32Array(Hr),n=0;for(let r=0;r<o.length;r++)n=(r%jr.width?n:0)+t.getInt16(r*2,!0)<<16>>16,o[r]=n*.001;return o}var Hu=[{id:"K1",origin:[846,-543],azimuth:75,width:A["T03.01"],rise:A["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:A["T03.02"],rise:A["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:A["T03.03"],rise:A["T03.08"]}],Xu=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:A["T07.01"],apron:A["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:A["T07.02"],apron:A["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:A["T07.03"],apron:A["T07.06"]}];var Bn=[ze.west,-ze.north,ze.east,-ze.south],{west:Xr,south:f0,width:ut,height:Xt,pitch:ot}=jr,Yr=f0+(Xt-1)*ot;function d0(e){if(e.length!==ut*Xt)throw new Error("Неполное покрытие Стрелки.");let t=new Float32Array(e.length);for(let o=0;o<Xt;o++)t.set(e.subarray(o*ut,(o+1)*ut),(Xt-1-o)*ut);return{x:Xr,z:-Yr,width:ut,depth:Xt,pitch:ot,samples:t,district:!0}}function pa(e,t,o,n){let r=[];for(let i=0;i<t;i++){let a=e+i*ot;(i===t-1||i%4===0||a>=o-21&&a<=n+21)&&r.push(i)}return r}function Vn(e,t,o,n){let r=new Map;return e.filter(i=>{if(i.actor!==void 0||!i.offset&&n)return!0;let a=r.get(i.offset);if(!a){a={count:0,min:0,max:0},r.set(i.offset,a);for(let s=i.offset;s<i.offset+i.count;s++){let c=s*8,l=t[c],f=t[c+2];if(l>=92&&l<=1736&&f>=-467&&f<=1274){let d=he(o,l,f);if(d!==null){if(In(l,-f,d))continue;let m=n&&he(n,l,f),p=t[c+1]-(m??d),h=d+Math.min(.48,Math.max(-.25,p))-t[c+1];t[c+1]+=h,a.min=Math.min(a.min,h),a.max=Math.max(a.max,h)}}let u=8*(i.offset+a.count++);u!==c&&t.copyWithin(u,c,c+8)}}return i.count=a.count,i.box[1]+=a.min,i.box[4]+=a.max,a.count>0})}function ha(e,t,o){let n=d0(o),r=e.heights;e.heights=n,e.bounds=[...Bn],e.lightRect=[ze.west-44,-ze.north-44,ze.east-ze.west+88,ze.north-ze.south+88],e.draws=e.draws.filter(f=>f.pass!=="land");let i=pa(Xr,ut,ze.west,ze.east),a=pa(-Yr,Xt,-ze.north,-ze.south),s=i.length,c=n.samples;return e.draws=Vn(e.draws,t,n,r),e.barriers=e.barriers.filter(f=>{if(!("circle"in f))return!0;let[u,d]=f.circle;return!In(u,-d,he(n,u,d)??0)}),{vertices:s*a.length,indices:(s-1)*(a.length-1)*6,write({xyz:f,paint:u,normals:d,indices:m},p,h){for(let b=0;b<a.length;b++)for(let x=0;x<s;x++){let w=i[x],T=a[b],R=w+T*ut,S=p+x+b*s;f[3*S]=Xr+w*ot,f[3*S+1]=c[R],f[3*S+2]=-Yr+T*ot;let k=c[R-+(w>0)]-c[R+ +(w<ut-1)],I=c[R-(T?ut:0)]-c[R+(T<Xt-1?ut:0)],L=127/Math.hypot(k,2*ot,I);d[4*S]=Math.round(k*L),d[4*S+1]=Math.round(2*ot*L),d[4*S+2]=Math.round(I*L),u.fill(255,4*S,4*S+4)}let y=[],g=h;for(let b=0;b<a.length-1;b+=16)for(let x=0;x<s-1;x+=16){let w=Math.min(x+16,s-1),T=Math.min(b+16,a.length-1),R=1/0,S=-1/0,k=g;for(let I=b;I<T;I++)for(let L=x;L<w;L++){let M=p+L+I*s,_=f[3*M+1],B=f[3*(M+s)+1],C=f[3*(M+1)+1],G=f[3*(M+s+1)+1],z=Math.max(_,C,B,G);z<-.032||(S=Math.max(S,z),R=Math.min(R,_,C,B,G),m[g++]=M,m[g++]=M+s,m[g++]=M+1,m[g++]=M+1,m[g++]=M+s,m[g++]=M+s+1)}g!==k&&y.push({pass:"land",start:k,length:g-k,count:1,offset:0,box:[Xr+i[x]*ot,R,-Yr+a[b]*ot,Xr+i[w]*ot,S,-Yr+a[T]*ot]})}return y}}}var Ee=Math.PI/180,mr=.115,pr=1500,hr=Math.tan(60*Ee/2);function ba(e,t){let{x:o,y:n,z:r,yaw:i,pitch:a}=e,s=Math.cos(i),c=Math.sin(i),l=Math.cos(a),f=Math.sin(a),u=[c*l,f,-s*l],d=[s,0,c],m=[-c*f,l,s*f],p=new Float32Array(16);for(let h=0;h<3;h++)p[h*4]=d[h]/(hr*t),p[h*4+1]=m[h]/hr,p[h*4+2]=u[h]*(pr+mr)/(pr-mr),p[h*4+3]=u[h],d[h]*=hr*t,m[h]*=hr;return p[14]=-2*mr*pr/(pr-mr),{eye:[o,n,r],right:d,up:m,forward:u,clip:p}}function $t(e,t){let o=t.clip,n=t.eye;for(let r=0;r<3;r++)for(let i=-1;i<=1;i+=2){let a=o[3]+i*o[r],s=o[7]+i*o[4+r],c=o[11]+i*o[8+r];if((e[a>0?3:0]-n[0])*a+(e[s>0?4:1]-n[1])*s+(e[c>0?5:2]-n[2])*c+i*o[12+r]<-.05)return!1}return!0}function Yt(e,t){let o=Math.max(e[0]-t[0],0,t[0]-e[3]),n=Math.max(e[2]-t[2],0,t[2]-e[5]);return o*o+n*n}function m0(e,t,[o,n,r,i,a,s]){let c=r-o,l=i-n,f=c*c+l*l,u=(t[2]-n)*c-(t[0]-o)*l;if(u*u<.4**2*f)return!1;for(let d=0;d<4;d++){let m=e[d&1?3:0],p=e[d&2?5:2],h=(p-n)*c-(m-o)*l;if(u*h>=0)return!1;let y=u/(u-h),g=(t[0]+y*(m-t[0])-o)*c+(t[2]+y*(p-t[2])-n)*l;if(g<=0||g>=f||t[1]+y*(e[1]-t[1])<=a||t[1]+y*(e[4]-t[1])>=s)return!1}return!0}var Kt={width:768,height:432};function ga(e,t,o=[]){let n={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let r of e){let[i,a,s,c,l,f]=r.box;r.pass==="masonry"&&a<0&&l>0&&$t([i,-l,s,c,0,f],t)&&n.mirror.push(r),!(r.pass==="meadow"&&Yt(r.box,t.eye)>54**2)&&(r.pass==="sky"||$t(r.box,t)&&!o.some(u=>m0(r.box,t.eye,u)))&&n[r.pass].push(r)}n.water.length||(n.mirror.length=0);for(let r of Object.values(n))r.sort((i,a)=>Yt(i.box,t.eye)-Yt(a.box,t.eye));return n}var Fo={x:775,z:379,yaw:-52*Ee,pitch:8.5*Ee};function Do(e){let t=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...Fo,yaw:Fo.yaw+t*18*Ee,pitch:Fo.pitch-t*4*Ee}}var zo=2.16,p0=5,Un=.24,Zr=.0021,$r=83*Ee;function Lo(e,t,o,n,r){return Number(e.has(t)||n!==void 0&&e.has(n))-Number(e.has(o)||r!==void 0&&e.has(r))}function xa(e){return{straight:Lo(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:Lo(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:Lo(e,"KeyL","KeyJ"),tilt:Lo(e,"KeyI","KeyK")}}function ya(e){return Math.max(-$r,Math.min($r,e))}var Kr=class{year;ground;#e;#t;#r;#o=null;#n;constructor(t,o=Fo){this.ground=new Lt(t.heights,t.bounds,t.barriers);let n=this.ground.safe(o.x,o.z,o.deck===!1?"ground":"highest");if(!n||!Number.isFinite(o.yaw)||!Number.isFinite(o.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=t.year,this.#e=n,this.#t=o.yaw,this.#r=ya(o.pitch)}get pose(){let{x:t,z:o,level:n}=this.#e;return{x:t,z:o,y:n+da,yaw:this.#t,pitch:this.#r}}get onBridge(){return this.#e.deck===!0}get limit(){return this.#o}get obstacle(){return this.#n}get notice(){let{x:t,z:o}=this.#e;return this.ground.distanceToEdge(t,o)<2.1?"Здесь заканчивается доступный участок":this.#o==="water"?"Здесь начинается вода":this.#o==="unknown"?"Нет данных о рельефе":this.#o==="slope"?"Здесь слишком крутой склон":""}look(t,o){if(!Number.isFinite(t)||!Number.isFinite(o))return;let n=this.#t+t;this.#t=Math.atan2(Math.sin(n),Math.cos(n)),this.#r=ya(this.#r+o)}step(t,o,n="walk"){if(!Number.isFinite(o)||o<=0)return;let{side:r,straight:i,turn:a,tilt:s}=t,c=Math.min(o,Un);if((a||s)&&this.look(a*c*1.52,s*c*1.28),!r&&!i)return;let l=c*(n==="run"?p0:zo)/Math.max(1,Math.hypot(r,i)),f=Math.sin(this.#t),u=Math.cos(this.#t),d=this.ground.move(this.#e,(f*i+u*r)*l,(-u*i+f*r)*l);this.#e=d,this.#o=d.limit,this.#n=d.object}};function wa(e,t){let n=new Lt(e.heights,e.bounds,e.barriers).landing(t.x,t.z,t.deck===!1?"ground":"highest");if(n.kind==="blocked")return n;let{x:r,z:i}=n.foot,a=new Kr(e,{x:r,z:i,yaw:t.yaw,pitch:t.pitch,deck:!!n.foot.deck});return{...n,world:a}}var va="yaroslavl-walk:strelka";function Ta(e,t){return`terrain/${e.calendar[t].terrain}`}function Ma(e,t){if(!e||typeof e!="object"||Array.isArray(e))return!1;let o=e,n=bn(o.world,o.catalogue)&&!!t.sites,r=!!t.gardens&&o.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&o.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",i=!n&&!r&&Ct(o.year,t)&&lt(o.year),[a,s,c,l]=n?[628,205,944,382]:i?Bn:t.zone.bounds,f=(u,d,m)=>typeof u=="number"&&Number.isFinite(u)&&u>=d&&u<=m;return Object.keys(o).length===13&&o.version===1&&(n||r||o.world===t.world&&o.catalogue===t.catalogue)&&o.zone===t.zone.name&&o.coordinates===1&&o.axes===t.zone.axes&&Ct(o.year,t)&&(!n||![1902,1919,2014].includes(o.year))&&(o.support===Ta(t,o.year)||i&&o.support===lr)&&f(o.x,a,c)&&f(o.z,s,l)&&f(o.level,-100,1e3)&&f(o.yaw,-Math.PI,Math.PI)&&f(o.pitch,-$r,$r)}function h0(e,t){let{x:o,z:n,yaw:r,pitch:i}=e.pose,a=e.ground.safe(o,n,e.onBridge?"deck":"ground");if(!a)throw new Error("Позиция не подтверждена.");let s={version:1,world:t.world,catalogue:t.catalogue,zone:t.zone.name,coordinates:1,axes:t.zone.axes,year:e.year,x:o,z:n,support:a.deck?lr:Ta(t,e.year),level:a.level,yaw:r,pitch:i};if(!Ma(s,t))throw new Error("Недопустимая позиция.");return s}function _o(e,t){if(t.year!==e.year)return!1;let o=e.support===lr,n=t.ground.safe(e.x,e.z,o?"deck":"ground");return n!==null&&!!n.deck===o&&Math.abs(n.level-e.level)<1e-5}var Io=class{#e;#t;#r;#o=!1;constructor(t,o=()=>window.localStorage){this.#e=o,this.#t=t}read(){if(this.#o)return{kind:"unavailable"};let t;try{t=this.#e().getItem(va)}catch{return this.#o=!0,{kind:"unavailable"}}if(t===null)return{kind:"empty"};if(!t||t.length>2048)return{kind:"invalid"};try{let o=JSON.parse(t);return Ma(o,this.#t)?(this.#r=t,{kind:"candidate",data:o}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(t){if(this.#o)return!1;let o=JSON.stringify(h0(t,this.#t));if(o===this.#r)return!0;try{return this.#e().setItem(va,o),this.#r=o,!0}catch{return this.#o=!0,!1}}};function b0(e,t,o){let n=Math.hypot(e,t),r=Math.min(n,o),i=Math.max(0,(r/o-.13)/(1-.13)),a=n>0?1/n:0;return{x:r*e*a,y:r*t*a,side:i*e*a,straight:-i*t*a}}var Cn={x:0,y:0,side:0,straight:0},Nn=class{#e;#t;#r=1;#o=Cn;get ids(){return[this.#t,this.#e].flatMap(t=>t?[t.id]:[])}get steering(){return this.#o}get stick(){return this.#e}begin(t,o,n){if(this.ids.includes(t.id))return!1;if(t.x<o*.5){if(this.#e||n.radius<=0)return!1;let r=Math.hypot(t.x-n.x,t.y-n.y)<=n.radius*1.64;this.#e=r?{id:t.id,x:n.x,y:n.y}:t,this.#r=n.radius,this.move(t)}else{if(this.#t)return!1;this.#t=t}return!0}move(t){if(this.#e?.id===t.id&&(this.#o=b0(t.x-this.#e.x,t.y-this.#e.y,this.#r)),this.#t?.id!==t.id)return;let o=t.x-this.#t.x,n=t.y-this.#t.y;if(!(Math.hypot(o,n)<.45))return this.#t=t,{dx:o,dy:n}}end(t){this.#e?.id===t&&(this.#o=Cn,this.#e=void 0),this.#t?.id===t&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#o=Cn}};function Ea(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function Aa(e,t,o){let n=new Nn,r=t.querySelector(".thumb");if(!r)throw new Error("Не найден джойстик.");let i=()=>{let{x:f,y:u}=n.steering;r.style.transform=`translate(${f}px, ${u}px)`,t.toggleAttribute("data-held",!!n.stick),n.stick||t.style.removeProperty("transform")};function a(f){document.body.dataset.touch="true";let u=t.getBoundingClientRect(),d=u.x+u.width/2,m=u.y+u.height/2;if(n.begin(Ea(f),e.clientWidth,{x:d,y:m,radius:u.width*.31})){if(n.stick?.id===f.pointerId){let p=n.stick;t.style.transform=`translate(${p.x-d}px,${p.y-m}px)`,i()}e.setPointerCapture(f.pointerId)}}function s(f){let u=n.move(Ea(f));if(u){let d=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));o(u.dx*d,-u.dy*d*.82)}else n.stick?.id===f.pointerId&&i()}function c(f){let u=n.stick?.id===f.pointerId;n.end(f.pointerId),u&&i()}function l(){let f=n.ids;n.clear(),i();for(let u of f)e.hasPointerCapture(u)&&e.releasePointerCapture(u)}return{begin:a,move:s,end:c,clear:l,axes:()=>n.steering}}var g0=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function ka(e,t,o,n){let r=new Set,i=new Set,a=!1,s=()=>a||i.size>0;function c(){o.setAttribute("aria-pressed",String(s()))}o.addEventListener("click",()=>{n.active()&&(a=!a,c())});let l=null,f=!1,u=!1,d=null,m=Aa(e,t,(b,x)=>{let w=n.active();w&&(w.look(b,x),f=!0,n.hint(""))}),p=()=>{r.clear(),i.clear(),c(),m.clear(),l&&e.hasPointerCapture(l.id)&&e.releasePointerCapture(l.id),l=null,d=null,f=!1,u=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",b=>{if(!(!n.active()||b.metaKey||b.ctrlKey||b.altKey)){if(b.code==="Escape"||b.code==="KeyP"){b.preventDefault(),n.pause();return}if(b.code==="KeyM"&&!b.repeat){b.preventDefault(),n.map();return}if(b.code==="ShiftLeft"||b.code==="ShiftRight"){if(b.repeat)return;i.add(b.code),c()}else g0.has(b.code)&&(b.preventDefault(),b.repeat||r.add(b.code))}}),document.addEventListener("keyup",b=>{r.delete(b.code),i.delete(b.code)&&c()}),window.addEventListener("blur",n.pause),screen.orientation?.addEventListener("change",p),matchMedia("(orientation: portrait)").addEventListener("change",p),window.addEventListener("pagehide",n.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&n.pause()}),e.addEventListener("touchstart",b=>{b.cancelable&&n.active()&&b.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",b=>{if(!(!n.active()||b.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),b.pointerType==="touch"){m.begin(b),n.hint("");return}e.setPointerCapture(b.pointerId),l={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!1}}});let h=()=>{n.active()&&n.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",b=>{if(b.pointerType==="touch"){m.end(b);return}if(!l||l.id!==b.pointerId)return;let x=!l.moved;if(l=null,!n.active()||!x||b.pointerType!=="mouse")return;if(!e.requestPointerLock){h();return}let w={x:b.clientX,y:b.clientY};d=w;let T=()=>{d===w&&(d=null,h())};try{e.requestPointerLock()?.catch(T)}catch{T()}});function y(b){b.pointerType==="touch"?m.end(b):l?.id===b.pointerId&&(l=null)}e.addEventListener("pointercancel",y),e.addEventListener("lostpointercapture",y),document.addEventListener("pointerlockerror",()=>{d&&(d=null,h())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!n.active()||!d){document.exitPointerLock();return}u=!0,l=null,n.hint("")}else u&&(u=!1,n.pause())}),document.addEventListener("mousemove",b=>{let x=n.active();if(x&&document.pointerLockElement===e&&u){if(!b.movementX&&!b.movementY)return;if(d){let{x:w,y:T}=d;if(d=null,b.movementX===-w&&b.movementY===-T)return}x.look(b.movementX*Zr,-b.movementY*Zr),f=!0}}),e.addEventListener("pointermove",b=>{let x=n.active();if(b.pointerType==="touch"){x&&m.move(b);return}if(!x||!l||l.id!==b.pointerId||document.pointerLockElement===e)return;let w=b.clientX-l.x,T=b.clientY-l.y;!l.moved&&Math.hypot(w,T)<3||(x.look(w*Zr,-T*Zr),l={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!0},f=!0,n.hint(""))});function g(b,x){let w=xa(r),{side:T,straight:R}=m.axes();w.side+=T,w.straight+=R;let S=(w.side||w.straight)&&s()?"run":"walk";b.step(w,x,S);let k=f||r.size>0||T!==0||R!==0;return f=!1,{moving:k,gait:S}}return{advance:g,clear:p}}var Ra="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",y0={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},Jr=[.125,.16,.17],Bo=[.718,.686,.621],Sa=[.71,.535,.248],qn=[.252,.145,.082];function x0(e){let t=[.861,.831,.736],o=14.866-.59;e.box([0,13.016,o],[18.2,.548,.928],t);for(let n of[o-.456,o+.456])e.box([0,13.291,n],[18.26,.105,.061],Bo);for(let[n,r]of[...Ra].entries()){if(r===" ")continue;let i=(Ra.length-1-2*n)*.302,a=s=>[i+(.5-Number(s[0])/5)*.352,13.329,o-.277+Number(s[1])*.083];for(let s of y0[r].split("|")){let c=s.split(" ").map(a);for(let l=1;l<c.length;l++)e.tube(c[l-1],c[l],.033,.033,[.246,.188,.107],E.iron,5)}}}var $e={back:9.9,depth:1.36,halfWidth:1.46};function On(e){let t=new ae,{back:o,depth:n,halfWidth:r}=$e,i=A["T14.05"],a=A["T14.06"];for(let c=0;c<i;c++){let l=n-c*.242,f=(c+1)*a,u=2*(r-.042*c);t.box([0,o+l/2-.035,f-.117],[u,l,.19],P(Bo,.84+.034*c)),t.box([0,o+l/2,f-.018],[u+.025,l,.036],Bo)}for(let c of[-1,1]){let l=c*.547;if(t.box([l,o+.04,1.52],[1.08,.12,1.91],qn,E.wood),t.box([c*1.14,o+.1,1.51],[.14,.2,2.025],Bo),!!e){for(let f of[1.01,1.91])t.box([l,o+.119,f],[.85,.052,.654],P(qn,1.58),E.wood),t.box([l,o+.146,f],[.74,.039,.546],P(qn,.75),E.wood);t.box([c*.102,o+.141,1.464],[.071,.048,.29],Sa,E.iron),t.tube([c*.102,o+.16,1.464],[c*.102,o+.26,1.464],.035,.059,Sa,E.iron)}}let s=o+A["T14.04"];for(let c of[-1,1]){let l=c*1.676;t.quad([0,o-.08,3.126],[l,o-.08,2.708],[l,s,2.708],[0,s,3.126],Jr,E.iron),t.tube([l,o,2.718],[l,s,2.718],.073,.073,Jr,E.iron),t.tube([l,s,2.718],[0,s,3.135],.056,.056,P(Jr,1.52),E.iron),t.tube([c*1.369,o+.01,2.065],[c*1.369,s-.16,2.687],.04,.04,Jr,E.iron)}return t.triangle([-1.66,s-.04,2.717],[0,s-.04,3.126],[1.66,s-.04,2.717],P(Jr,1.31),E.iron),e&&x0(t),t}var me=[.135,.151,.143],ye=[.269,.246,.193],Ke=[.727,.687,.589],Pa=[.804,.772,.673],Zt=[.232,.155,.106],{wood:br,glass:Vo}=E,K=E.iron,Uo=1.029,Co=.815,gr={reach:.92,level:5.15,angle:1.139};function Gn(e){let t=new ae;if(!e)return t.turn(0,0,[[-.14,.161,Ke],[.9,.13,Ke],[Uo,0,me]],6),t;t.turn(0,0,[[-.14,.175,Ke],[.085,.175,P(Ke,.6)],[.124,.16,Ke],[.16,.158,P(Ke,.86)],[.187,.142,Pa],[.763,.137,Ke],[.773,.14,ye,K],[.86,.14,me,K],[.87,.137,ye,K],[.92,.137,Pa],[.938,.149,me,K],[.971,.149,ye,K],[1.016,.057,me,K],[Uo,0,ye,K]],8);for(let o of[-1,1])t.tube([o*.11,0,Co],[o*.175,0,Co],.029,.025,me,K,6);return t}function La(){let e=new ae,t=(o,n)=>{let r=o*Math.PI/6,i=n*Math.PI/2+.785,a=.0096*Math.cos(i);return[(.064+a)*Math.cos(r),.0096*Math.sin(i),(.03+a)*Math.sin(r)]};for(let o=0;o<12;o++)for(let n=0;n<4;n++)e.quad(t(o,n),t(o,n+1),t(o+1,n+1),t(o+1,n),me,K);return e}function Fa(){let e=new ae;return e.tube([-.51,0,0],[.51,0,0],.017,.017,me,K,5),e}function Da(){let e=new ae;e.turn(0,0,[[-.18,.18,me],[.14,.18,me],[.21,.12,ye],[.65,.105,me],[.71,.077,ye],[2.95,.048,me],[3.22,.164,me]]),e.turn(0,0,[[3.19,.25,me],[3.25,.25,ye],[3.68,.301,[.695,.72,.69],Vo],[3.692,.347,me],[3.742,.34,ye],[3.938,.076,me],[4.032,0,ye]],4);for(let t of[-1,1])for(let o of[-1,1])e.tube([.175*t,.175*o,3.239],[.217*t,.217*o,3.68],.022,.025,me,K,4);return e}function Wn(e){let t=new ae;t.turn(0,0,[[-.19,.166,Zt],[.13,.16,me,K],[.23,.116,ye,K],[5.7,.079,Zt,br],[5.82,.095,me,K],[5.85,0,ye,K]],e?10:6);let o=gr.reach,n=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[o,0,5.89],[o,0,5.49]],r=(a,s)=>{for(let c=1;c<a.length;c++)t.tube(a[c-1],a[c],s,s,me,K,6)};if(r(n,.029),e){r([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),r([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let a of[.48,.63,2.1,5.13,5.64])t.tube([0,0,a],[0,0,a+.073],.135-a*.007,.135-a*.007,me,K,10)}let i=[.71,.737,.69];return t.turn(o,0,[[4.91,0,me],[4.964,.088,ye,K],[5.044,.182,i,Vo],[5.171,.206,i,Vo],[5.271,.157,i,Vo],[5.288,.237,me,K],[5.326,.24,ye,K],[5.379,.115,me,K],[5.485,.09,me,K],[5.516,0,ye,K]],e?12:6),t}function w0(e,t){let i=[.74,.695,.566],a=[.225,.231,.229],s=(c,l)=>{let f=c/8,u=Math.max(0,1-f*f*13);return[l,1.527*f,4.12+.032+.39*(1-f*f)+.19*u-.08*(-1.128-l)]};e.box([-1.128,0,4.12],[.103,3.292,.102],i,K);for(let c=-8;c<8;c++){let l=s(c,-1.128),f=s(c+1,-1.128);e.quad(l,s(c,0),s(c+1,0),f,a,K),e.tube(l,f,.043,.043,i,K,6),t&&c%3===0&&e.tube(l,s(c,0),.015,.015,ye,K,4)}for(let c of[-1,1]){let l=c*1.29;if(e.box([-.55,l,4.12],[1.1,.106,.094],ye,K),e.box([-1.034,l,.633],[.214,.214,.59],Ke),e.tube([-1.034,l,.9],[-1.034,l,4.12],.07,.054,i,K,8),e.tube([-1.034,l,3.54],[-1.034,.66*l,4.12],.028,.028,i,K,6),e.tube([-1.034,l,3.54],[-.63,l,4.12],.028,.028,ye,K,6),!!t){for(let f of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,l,[[f-.058,.059,ye],[f,.112,ye,K],[f+.038,.106,i,K],[f+.075,.052,ye,K]],8);for(let[f,u,d]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=p=>{let h=p*Math.PI/6,y=d*(1.385-.069*p);return[-1.128,c*(f+y*Math.sin(h)),u-y*Math.cos(h)]};for(let p=0;p<15;p++)e.tube(m(p),m(p+1),.019,.019,i,K,4)}e.tube([-1.128,0,4.12],[-1.128,c*.398,4.47],.025,.025,i,K,5),e.tube([-1.128,c*.42,4.14],[-1.128,c*1.1,4.332],.02,.02,i,K,5)}}if(t){for(let c=-10;c<=10;c++)e.tube([-1.128,c*.115,4.084],[-1.128,c*.115,3.971],.043,.01,i,K,4);e.turn(-1.128,0,[[4.68,.061,ye],[4.776,.077,i,K],[4.887,0,i,K]],8)}}function jn(e){let t=new ae;for(let o=0;o<5;o++){let n=A["T16.09"]-.245*o,r=3.37-.115*o,i=A["T16.08"]*(o+1)/5;t.box([-.5*n+.05,0,i-.13],[n,r,.2],P(Ke,.81+o*.04)),t.box([-.5*n,0,i-.017],[n,r+.04,.034],Ke)}t.box([-.194,0,1.786],[.298,2.2,2.82],P(Zt,.57),br),t.box([-.275,0,3.251],[.316,2.378,.201],P(Ke,.77));for(let o of[-1,1]){let n=o*1.134;t.box([-.237,n,1.785],[.346,.224,2.81],P(Ke,.9));let r=o*.508;if(t.box([-.371,r,1.765],[.055,.979,2.705],P(Zt,1.31),br),!e)continue;for(let[a,s]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,r,a],[.031,.779,s],P(Zt,.79),br),t.box([-.421,r,a],[.031,.715,s-.061],P(Zt,1.6),br),t.box([-.441,r,a],[.031,.602,s-.141],P(Zt,1.23),br);let i=[.689,.512,.266];for(let a of[1.374,1.588])t.tube([-.403,o*.092,a],[-.518,o*.092,a],.038,.033,i,K);t.tube([-.518,o*.092,1.35],[-.518,o*.092,1.613],.026,.026,i,K)}return w0(t,e),t}var No={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};function gt(e,t,o=[1,1,1],n=1,r=0){return{point:e,yaw:t,size:o,tint:n,pitch:r}}var za=A["T17.03"]/Uo;function T0(e,t,o,n){let r=t[0]-e[0],i=t[1]-e[1],a=Math.hypot(r,i),s=A["T17.04"]+.012*Math.sin(n*2.4),c=f=>[e[0]+f*r,e[1]+f*i,e[2]+Co*za+(t[2]-e[2])*f-4*s*f*(1-f)];function l(f,u){let d=[];for(let m=0;m<f;m++){let p=(m+.5)/f,h=(t[2]-e[2]+4*s*(2*p-1))/f,y=Math.atan2(h,a/f),g=Math.hypot(a/f,h),b=u?g/.102:g;d.push(gt(c(p),o,[b,1,1],u&&m%2?-1:1,y))}return d}return{centre:c(.5),links:l(Math.round(a/.102),!0),line:l(10,!1)}}function Qr(e,[t,o]){let n=e(t,o);if(n===null||!Number.isFinite(n)||n<.35)throw new Error("Unsupported square fixture");return[t,o,n]}function Ia(e,t=!1){let o=[],n=[],r=[],i=[];for(let{a:B,b:C,spans:G,linked:z}of Ln){let j=Math.atan2(C[1]-B[1],C[0]-B[0]),W;for(let re=0;re<=G;re++){let Z=B[0]+(C[0]-B[0])*re/G,V=B[1]+(C[1]-B[1])*re/G,J=Qr(e,[Z,V]),ne=z?1:.73;r.push(gt(J,j,[ne,ne,z?za:ne],.91+.12*(re*7%11)/10)),z&&W&&i.push(T0(W,J,j,re-1)),W=J,n.push([Z,V,.17*ne]),z||o.push({host:"school",edge:[Z,V,Z,V,Pn]})}z&&o.push({host:"cathedral",edge:[...B,...C,.16]})}let a=gt(Qr(e,Fn.at),gr.angle),[s,c,l]=a.point;o.push({host:"tower",edge:[s,c,s,c,.16]}),n.push([s,c,.18]);let f={type:"pendant",x:s+gr.reach*Math.cos(a.yaw),y:c+gr.reach*Math.sin(a.yaw),z:l+gr.level},u=gt(Qr(e,Eo.at),Eo.angle),d=Math.cos(u.yaw),m=Math.sin(u.yaw),p=(B,C)=>[u.point[0]-C*d-B*m,u.point[1]-C*m+B*d],h=A["T16.09"],y=[p(-1.72,0),p(-1.72,h),p(1.72,h),p(1.72,0)],g=h/2;o.push({host:"cathedral",edge:[...p(-1.72+g,g),...p(1.72-g,g),g]});let[b,x]=No.lamp;function w([B,C]){if(t)return n.push([B,C,.18]),o.push({host:"school",edge:[B,C,B,C,.15]}),gt(Qr(e,[B,C]),.33,[1,1,A["T14.09"]/4.032])}let T=w([b,x]),R=w(Bi),S=Qr(e,Re(0,$e.back)),k=gt([Fr.east,Fr.north,S[2]],Fr.angle),I=$e.depth/2,L=$e.halfWidth-I,M=$e.back+I;o.push({host:"school",edge:[...Re(-L,M),...Re(L,M),I]});let _=[Re(-$e.halfWidth,$e.back),Re($e.halfWidth,$e.back),Re($e.halfWidth,M+I),Re(-$e.halfWidth,M+I)];return{posts:r,spans:i,pole:a,portal:u,steps:y,emitter:f,feet:n,barriers:o,lamp:T,opposite:R,door:k,treads:_}}function Hn(e){if(e!=="#sobornaya-1911")return;let[,t,o,n,r,i]=ea;return{name:t,year:Ye.from,view:{x:o,z:-n,yaw:r*Ee,pitch:-i*Ee}}}function M0(e,[t,o,n,r,i]){let a=Math.atan2(r-o,n-t),s=Math.cos(a)*i,c=Math.sin(a)*i;return{id:e,points:[[t-s-c,-o+c-s],[n+s-c,-r-c-s],[n+s+c,-r-c+s],[t-s+c,-o+c+s]]}}function _a(e,t,o){let n=t.calendar[e.year],r=t.sites?.["demidov-law"];if(!lt(e.year)||!r||!n.strelka?.includes("demidov-law")||n.landmark?.key!=="usp-19"||n.belfry?.key!=="bell-19")return;let i={school:r.id,cathedral:n.landmark.id,tower:n.belfry.id};if(!Object.values(i).every(f=>e.barriers.some(u=>u.id===f)))return;let a=(f,u)=>he(e.heights,f,-u),s=Ia(a,!0),c={level:a,stems:[],walls:[s.steps,s.treads],ways:[],verge:[]};for(let f of e.barriers)if("circle"in f){let[u,d,m]=f.circle;c.stems.push([u,-d,m])}else c.walls.push(f.points.map(([u,d])=>[u,-d]));for(let f of No.ways){let u={width:f.width,points:f.points.map(([d,m])=>[d,m])};(f.cover==="verge"?c.verge:c.ways).push(u)}let l=ra(c,s.feet);return{fixtures:s,field:l,terrain:{level:a,stems:c.stems},surveyed:e.barriers,previous:o,barriers:s.barriers.map(({host:f,edge:u})=>M0(i[f],u))}}var E0=new TextDecoder("utf-8",{fatal:!0});function Ft(e){try{return JSON.parse(E0.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function yt(e,t,o){let n={asset:o,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new fe("SIZE","integrity",n);let r=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new fe("CRYPTO","integrity",n)})):(void 0)(new Uint8Array(e));if(Array.from(r,a=>a.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new fe("HASH","integrity",n);return e}async function eo(e,t){let o=new Uint8Array(t),n=e.getReader(),r=0;try{for(;;){let i=await n.read();if(i.done)break;if(r+i.value.byteLength>t)throw await n.cancel(),new fe("SIZE","integrity",{bytes:r+i.value.byteLength});o.set(i.value,r),r+=i.value.byteLength}}finally{n.releaseLock()}return r===t?o.buffer:o.slice(0,r).buffer}async function yr(e,t){return eo(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var Xn=[245,-474,710,684],Ba=2,[r1,o1,A0,k0]=Xn,to=A0*Ba,ro=k0*Ba+Ve,oo=4*to*(ro-Ve);var n1=[[729,-252],[740,-249],[756,-256],Re(50,19),Re(50,4),[790,-269],[797.2,-270]],i1=jt("Z06-R3"),R0=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],a1=[[Re(36,-14),[794.8,-298.9],[802,-300.5]],[Re(21,-14),[790,-313.4],[798,-320]],[Re(0,-14),[780,-331.24],[790,-340]],[R0[2],[793,-396],[811.8,-409]]],S0=[...jt("Z04-R2")];S0[0]=[459.3,-291.1];var Yn={resurrection:A["T33.01"],"proboi-19":A["T33.02"],elijah:A["T33.03"],rubleny:A["T10.03"],spas:null,"tikhon-19":A["T23.03"]};function Va(e,t,o){let n=Object.keys(Yn);D(Array.isArray(e)&&e.length===n.length,"силуэты храмов");let r=[],i=new Set;for(let[a,s]of n.entries()){let c=e[a];D(c&&typeof c=="object"&&"key"in c&&c.key===s&&"id"in c&&"angle"in c&&"centre"in c&&"length"in c&&"floor"in c,"ориентир");let{id:l,centre:f,angle:u,floor:d,length:m}=c;D(typeof l=="number"&&Number.isSafeInteger(l)&&l>0&&l<1e5&&!i.has(l)&&Array.isArray(f)&&f.length===2&&f.every(Number.isFinite)&&f[0]>180&&f[0]<850&&Math.abs(f[1])<400&&typeof u=="number"&&Number.isFinite(u)&&Math.abs(u)<7&&typeof d=="number"&&d>1&&d<36&&typeof m=="number"&&Number.isSafeInteger(m)&&m>40&&m<=6e5&&o+m<=t.byteLength,"привязка ориентира"),i.add(l),r.push({key:s,id:l,centre:[f[0],f[1]],angle:u,floor:d,data:t.slice(o,o+m)}),o+=m}return D(o===t.byteLength,"окончание данных храмов"),r}function P0(e){let t=Hr*2;D(e.byteLength>t+oo,"покрытия Стрелки");let o=new Uint8Array(e,t,oo),n=t+oo;D(e.byteLength>n+4,"длина описания Стрелки");let r=new DataView(e).getUint32(n,!0),i=n+4+r;D(r>0&&r<1024*1024&&i<e.byteLength,"описание Стрелки");let a=Ft(e.slice(n+4,i));D(a&&typeof a=="object"&&"version"in a&&a.version===6&&"skyline"in a&&"linden"in a&&"members"in a&&"retired"in a&&"barriers"in a,"план Стрелки");let s=new Map;D(a.members&&typeof a.members=="object"&&!Array.isArray(a.members),"ключи Стрелки");let c=new Set,l=p=>{D(Array.isArray(p)&&p.length===3&&p.every(Number.isSafeInteger),"интервал Стрелки");let[h,y,g]=p;return D(h>0&&h<1e5&&!c.has(h)&&y>=0&&g>y&&g<=16777216&&y%3===0&&g%3===0,"привязка Стрелки"),c.add(h),[h,y,g]};for(let[p,h]of Object.entries(a.members))D(/^[a-z][a-z0-9-]{0,85}$/.test(p),"ключ Стрелки"),s.set(p,l(h));D(Array.isArray(a.retired),"замены Стрелки");let f=a.retired.map(l),u=0;for(let[,p,h]of[...s.values(),...f].sort((y,g)=>y[1]-g[1]))D(p>=u,"пересечение интервалов Стрелки"),u=h;let{barriers:d,linden:m}=a;return D(Array.isArray(m)&&m.length===2&&m.every(p=>Number.isSafeInteger(p)&&p>=0&&p%3===0)&&m[0]!==m[1],"модель липы"),D(Array.isArray(d)&&d.length<8192&&d.every(Lr),"границы Стрелки"),{values:ma(e.slice(0,t)),paving:o,members:s,retired:f,barriers:d,linden:m,skyline:Va(a.skyline,e,i)}}var qo="district.bin.gz";async function Ua(e){let o=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!o||Number(o[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let n={sha256:o[1],bytes:Number(o[2])},r={asset:qo,expectedVersion:n.sha256.slice(0,16)},i;try{let s=await fetch("/yaroslavl-walk/"+qo+"?v="+r.expectedVersion,{credentials:"omit",redirect:"error",signal:e});i=await eo(bo(s,qo,n.sha256),n.bytes)}catch(s){throw e.aborted&&e.reason?.name==="TimeoutError"?new fe("TIMEOUT","fetch",r):(e.throwIfAborted(),He(s,"FETCH","fetch",r))}let a=await yt(i,n,qo);e.throwIfAborted();try{let s=await yr(a,Hr*2+oo+3145728);return P0(s)}catch(s){throw He(s,"GZIP_STREAM","unpack",r)}}function Ca(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let o=t.getUint32(4,!0),n=[8,12,16].map(c=>t.getFloat32(c,!0)),r=[20,24,28].map(c=>t.getFloat32(c,!0));if(![...n,...r].every(Number.isFinite)||Math.min(...r)<=0)throw new Error("Model dimensions");let i=(e.byteLength-32-8*o)/6;if(i<=0||i>12e5||i%3!==0||o<1||o>256)throw new Error("Model size");let a=[],s=32;for(let c=0;c<o;c++){let l=t.getUint32(s,!0);if(l===0||l%3!==0||s+8+l*6>e.byteLength)throw new Error("Material size");let f=t.getUint32(s+4,!0);a.push({rgbm:f,points:new Uint16Array(e,s+8,l*3)}),s+=8+l*6}if(s!==e.byteLength)throw new Error("Model length");return{count:i,origin:n,size:r,parts:a}}function Na(e,t,o){if(!o.length)return;let n=t.xyz.length/3,r=t.indices.length,i=o.reduce((d,m)=>d+m.vertices,n),a=o.reduce((d,m)=>d+m.indices,r),s=new Float32Array(3*i),c=new Int8Array(4*i),l=new Uint8Array(4*i),f=new Uint16Array(2*i),u=new Uint32Array(a);s.set(t.xyz),c.set(t.normals),l.set(t.paint),f.set(t.uv),u.set(t.indices),Object.assign(t,{xyz:s,normals:c,paint:l,uv:f,indices:u});for(let d of o)e.draws.push(...d.write(t,n,r)),n+=d.vertices,r+=d.indices}function $n({centre:e,angle:t,floor:o,data:n}){let r=n.length/kt;return{vertices:r,indices:r,write({xyz:i,normals:a,paint:s,indices:c},l,f){let u=[1/0,1/0,1/0,-1/0,-1/0,-1/0],d=rt(e,t),m=rt([0,0],t);for(let p=0;p<r;p++){let h=l+p,y=p*kt,[g,b]=d(n[y],n[y+1]),[x,w]=m(n[y+3],n[y+4]);i[h*3]=g,i[h*3+1]=o+n[y+2],i[h*3+2]=-b,a[h*4]=Math.round(127*x),a[h*4+1]=Math.round(127*n[y+5]),a[h*4+2]=Math.round(-127*w);let T=n[y+9];a[h*4+3]=T===E.iron?4:T===E.wood?7:T===E.glass?6:1;for(let R=0;R<3;R++)s[h*4+R]=Math.min(255,Math.round(255*n[y+6+R])),u[R]=Math.min(u[R],i[h*3+R]),u[R+3]=Math.max(u[R+3],i[h*3+R]);s[h*4+3]=151,c[f+p]=h}return[{pass:"masonry",start:f,length:r,box:u,offset:0,count:1}]}}}function qa({centre:e,angle:t,floor:o,key:n,data:r}){let{origin:i,size:a,parts:s,count:c}=Ca(r),l=Math.cos(t),f=Math.sin(t),u=a[0]/65535,d=a[1]/65535,m=(Yn[n]??a[2])/65535;return{vertices:c,indices:c,write({xyz:p,normals:h,paint:y,indices:g},b,x){let w=[1/0,1/0,1/0,-1/0,-1/0,-1/0],T=b;for(let{points:R,rgbm:S}of s)for(let k=0;k<R.length;k+=9){let I=T*3;for(let Z=k;Z<k+9;Z+=3){let V=i[0]+R[Z]*u,J=i[1]+R[Z+1]*d,ne=T*3;p[ne]=e[0]+V*l-J*f,p[ne+1]=o+R[Z+2]*m,p[ne+2]=-e[1]-V*f-J*l;for(let te=0;te<3;te++)y[T*4+te]=S>>>te*8&255,w[te]=Math.min(w[te],p[ne+te]),w[te+3]=Math.max(w[te+3],p[ne+te]);y[T*4+3]=159,g[x+T-b]=T,T++}let L=p[I+3]-p[I],M=p[I+4]-p[I+1],_=p[I+5]-p[I+2],B=p[I+6]-p[I],C=p[I+7]-p[I+1],G=p[I+8]-p[I+2],z=M*G-_*C,j=_*B-L*G,W=L*C-M*B,re=127/(Math.hypot(z,j,W)||1);for(let Z=T-3;Z<T;Z++)h[Z*4]=Math.round(z*re),h[Z*4+1]=Math.round(j*re),h[Z*4+2]=Math.round(W*re),h[Z*4+3]=S>>>24>0?4:1}return[{pass:"masonry",start:x,length:c,box:w,offset:0,count:1}]}}}var L0=[-12.14,4.528];function F0(){let e=new ae,[t,o]=L0,{iron:n,chalk:r,stone:i}=X,a=[.762,.342,.235],s=[.226,.267,.277],c=[.955,.756,.356];e.box([t,o,11.876],[4.66,4.66,4.496],a);for(let l of[-1,1])for(let f of[-1,1])e.box([t+l*2.114,o+f*2.114,12.455],[.55,.55,2.966],P(r,.92));e.box([t,o,13.967],[4.95,4.95,.275],i),e.turn(t,o,[[14.083,2.55,a],[14.524,2.133,a],[15.011,2.067,a],[15.07,2.324,r],[15.248,2.32,i],[15.276,.001,n]],8);for(let l=0;l<8;l++){let f=Math.PI*(l+.5)/4,u=1.872*Math.cos(f),d=1.872*Math.sin(f);e.turn(t+u,o+d,[[15.2,.273,i],[15.47,.28,r],[15.57,.196,i],[17.511,.185,a],[17.531,.268,i],[17.778,.27,r],[18.142,.3,a]],6),e.tube([t+u,o+d,17.41],[t+u*.811-d*.343,o+d*.811+u*.343,18.085],.208,.239,a),e.tube([t+u,o+d,17.41],[t+u*.811+d*.343,o+d*.811-u*.343,18.085],.208,.239,a)}e.turn(t,o,[[17.36,0,n],[17.718,.625,n],[17.925,.353,n],[18.029,.111,n],[18.042,2.181,a],[18.232,2.274,a],[18.364,2.365,r],[18.534,2.392,i],[18.652,2.56,s,E.iron],[24.576,.346,P(s,.881),E.iron],[24.648,.448,r],[24.958,.347,i],[25.048,.355,r],[25.468,.566,s,E.iron],[25.741,.505,s,E.iron],[26.213,.064,s,E.iron],[26.303,.135,c,E.iron],[26.443,.051,c,E.iron],[27.696,.034,c,E.iron]],8);for(let[l,f,u]of[[27.068,.413,.001],[27.485,.19,.001],[26.675,.242,.088]])e.tube([t-f,o,l-u],[t+f,o,l+u],.036,.036,c,E.iron,6);return{walls:[],data:e.data}}function Oa(e){if(e==="resurrection")return F0()}var{stone:Oo,chalk:Jt,plaster:Qt,panes:D0,iron:Go,wood:xr}=X,wr=[.88,.715,.504],ft=[.847,.774,.629],Kn=[.81,.577,.455],Je=[.349,.404,.421],Dt=[.237,.419,.377],pe=(e,t,o=0)=>Array.from({length:e},(n,r)=>o+(r-(e-1)*.5)*t),qe=class{mesh;at;constructor(t,o,n=0){this.mesh=t;let r=Math.cos(n),i=Math.sin(n);this.at=(a,s,c)=>[o[0]+a*r+s*i,o[1]+a*i-s*r,c]}panel(t,o,n,r,i,a){let s=r/2,c=i/2,l=this.at;this.mesh.quad(l(t-s,o,n-c),l(t+s,o,n-c),l(t+s,o,n+c),l(t-s,o,n+c),a)}trim(t,o,n,r,i,a){let s=this.at,c=n/2,l=r/2,f=this.mesh;this.panel(t,i,o,n,r,a),f.quad(s(t-c,i,o+l),s(t+c,i,o+l),s(t+c,0,o+l),s(t-c,0,o+l),P(a,1.04)),f.quad(s(t-c,0,o-l),s(t+c,0,o-l),s(t+c,i,o-l),s(t-c,i,o-l),P(a,.74));for(let u of[-1,1]){let d=t+u*c;f.quad(s(d,i,o-l*u),s(d,0,o-l*u),s(d,0,o+l*u),s(d,i,o+l*u),P(a,.9))}}window(t,o,n,r,i="square"){let a=i==="arched",s=i==="plain",c=a?n*.48:0,l=o+r*.5-c,f=o-r*.5,u=r-c,d=P(D0,.92+.055*Math.sin(t*3+o)),m=s?Qt:Jt,p=s?.053:.098,h=this.at;if(s?this.panel(t,p,(l+f)/2,n+.185,u+.214,m):this.trim(t,(l+f)/2,n+.264,u+.22,p,m),this.panel(t,p+.014,(l+f)/2,n,u,d),a){for(let y=0;y<10;y++){let g=y*Math.PI/10,b=g+Math.PI/10,x=(w,T,R)=>h(t+n*T*Math.cos(w),R,l+c*2*T*Math.sin(w));this.mesh.quad(x(g,.48,p+.013),x(g,.619,p+.013),x(b,.619,p+.013),x(b,.48,p+.013),Jt),this.mesh.triangle(h(t,p+.019,l),x(g,.5,p+.019),x(b,.5,p+.019),d),this.mesh.quad(x(g,.619,p+.013),x(g,.619,0),x(b,.619,0),x(b,.619,p+.013),Qt)}this.trim(t,l+c+.09,.226,.255,.188,Qt)}r>1.3&&(this.panel(t,p+.034,l-(a?0:u*.31),n,.056,Qt),this.panel(t,p+.038,o,.053,r,P(Qt,.9))),s||(this.trim(t,f-.118,n+.406,.122,.199,Oo),a||this.trim(t,l+.161,n+.421,.124,.168,m))}door(t,o,n,r){this.trim(t,o+r*.5,n+.37,r+.29,.133,Jt),this.panel(t,.158,o+r*.5,n,r,P(xr,.63));for(let i of[-1,1]){for(let a=0;a<3;a++){let s=o+r*(a+.5)/3;this.panel(t+i*n*.25,.179,s,n*.38,r*.263,xr),this.panel(t+i*n*.25,.191,s,n*.323,r*.224,P(xr,.779))}this.panel(t+i*n*.084,.206,o+1.068,.064,.151,Go)}}pediment(t,o,n,r,i){let a=this.at,s=this.mesh;this.trim(t,o,n+.289,.223,.326,Jt),s.triangle(a(t-n/2,.132,o),a(t+n/2,.132,o),a(t,.132,o+r),i);for(let c of[-1,1]){let l=a(t+n*.5*c,.196,o),f=a(t,.196,o+r);s.tube(l,f,.146,.146,Jt,E.matte,6),s.tube(a(t+n*.5*c,.246,o+.108),a(t,.246,o+r+.108),.055,.055,Go,E.iron,5)}}},Ze=class{m=new ae;walls=[];centre;angle;floor;world;registration;constructor(t,o,n,r=t.source){this.registration=t,this.centre=r,this.angle=n,this.floor=Xe(o,r),this.world=rt(r,n)}finish(){return{...this.registration,centre:this.centre,angle:this.angle,floor:this.floor,walls:this.walls,data:this.m.data}}wall(t,o,n,r){this.walls.push(Be(this.world(t,o),this.angle,n,r))}body(t,o,n,r,i,a){this.wall(t,o,n+.222,r+.222);let s=this.m;return s.box([t,o,-.235],[n+.143,r+.143,1.65],Oo),s.box([t,o,.602],[n+.221,r+.221,.182],P(Oo,1.14)),s.box([t,o,i*.5+.207],[n,r,i-.563],a),s.box([t,o,i-.294],[n+.235,r+.235,.192],P(Jt,.92)),s.box([t,o,i-.113],[n+.452,r+.452,.198],Jt),s.box([t,o,i-.511],[n+.135,r+.135,.074],Qt),new qe(s,[t,o-r/2])}ridge(t,o,n,r,i,a,s,c){if(Dr(this.m,[t,o,i+.071],n+.764,r+.746,a-.071,s),c)for(let l of pe(c,Math.min(n/c,n*.52),t))this.chimney(l,o+r*.17,i+a)}chimney(t,o,n){this.m.box([t,o,n-.524],[.742,.638,2.489],P(Oo,.91)),this.m.box([t,o,n+.695],[.871,.758,.154],Qt),this.m.box([t,o,n+.827],[.813,.713,.136],Go,E.iron)}returns(t,o,n,r,i,a){for(let l of[-1,1]){let f=new qe(this.m,[t+l*n/2,o],l*Math.PI/2);for(let u of i)for(let d of pe(a,r/(a+.5)))f.window(d,u,1.044,1.648,"plain")}let s=new qe(this.m,[t,o+r/2],Math.PI),c=Math.floor(n/3.035);for(let l of i)for(let f of pe(c,n/(c+.33)))s.window(f,l,1.107,1.706,"plain")}gate(t,o,n,r,i=!1){let a=this.m,s=(f,u,d)=>i?[t+u,o+f,d]:[t+f,o+u,d],c=(f,u,d)=>i?[u,f,d]:[f,u,d];this.wall(t,o,i?.414:n,i?n:.414);let l=Math.ceil(n/.199);for(let f=0;f<l;f++)a.box(s(n*((f+.5)/l-.5),0,r*.5-.133),c(n/l-.008,.105,r+.27),P(xr,.882+.067*Math.sin(f*1.832)),E.wood);for(let f of[-1,1]){let u=f*(n*.5-.103);a.box(s(u,0,r*.5-.055),c(.215,.273,r+.605),P(xr,.65),E.wood),a.box(s(u,0,r+.197),c(.317,.375,.138),Go,E.iron),a.box(s(0,f*.081,r*.65),c(n,.066,.136),P(xr,.73),E.wood)}}};var ei={key:"house-r13085409",source:[432.45053,-108.48147],triangles:1220},Qn=A["T32.01"],Xa=A["T32.02"],z0=ce(-57.205,64.018),Ga=pe(16,(Qn-21.658)/32,(Qn+20.824)/4),I0=pe(6,3.454),no=[2.725,6.707,10.664],_0=12.776,Wa=[.87,.797,.676],{chalk:Zn,iron:B0,stone:ja,wood:Jn,plaster:Ha}=X,er=20.872,Wo=-Xa*.5-2.014;function V0(e){let t=e.m,o=P(Jn,.79),n=(r,i,a)=>[r,Wo-i,a];for(let r of I0){let i=P(o,.919+.105*Math.sin(r*2.41));t.box(n(r,2.795,.162),[.362,5.114,.487],o,E.wood),t.tube(n(r,4.987,.234),n(r,.62,12.113),.197,.168,i,E.wood,4),t.tube(n(r,4.718,.198),n(r,.634,7.234),.164,.132,i,E.wood,4),t.box(n(r,.633,6.249),[.223,.247,12.052],i,E.wood);for(let a of[1.052,7.328,11.948])t.box(n(r,.771,a),[.244,.284,.184],B0,E.iron)}for(let r of[4.751,8.678,12.103])t.box(n(0,.655,r),[er-.737,.376,.213],P(Jn,.7),E.wood),t.box(n(0,.282,r+.118),[er-.737,.794,.119],P(Jn,.917),E.wood);e.wall(0,Wo-2.416,er-.72,5.577)}function Ya(e,t="work"){let o=new Ze(ei,e,Se+Math.PI*.5+.002,z0),n=Qn,r=Xa,i=_0,a=o.body(0,0,n,r,i,Wa),s=Ga[10];for(let y of[-1,1]){for(let[g,b]of Ga.entries()){let x=y*b;for(let w of no)w===no[0]&&y>0&&x===s||a.window(x,w,1.241,w===no[1]?2.219:1.877,"plain");if(g%4===0){let w=y*(b-1.278);a.trim(w,6.536,.284,11.633,.107,Ha),a.trim(w,12.017,.497,.298,.137,Zn)}}a.trim(y*(n/2-.315),6.473,.457,11.841,.18,Zn)}for(let y of[4.606,8.836])a.trim(0,y,n+.151,.183,.171,Zn),a.trim(0,y-.243,n+.044,.071,.104,ja);a.door(s,.536,1.841,3.243),a.pediment(s,3.99,3.597,.758,ft);for(let y=0;y<4;y++)o.m.box([s,-r*.5-.872+.168*y,.116*y-.215],[3.143-.191*y,1.705-.336*y,.684],ja);o.wall(s,-r/2-.767,3.186,1.964),o.returns(0,0,n,r,no,5),o.ridge(0,0,n,r,i,3.171,Dt,6);let c=t==="work"?P(ft,.603):ft,l=o.body(0,-r*.5-1.004,er,2.02,i+.06,c);for(let y of pe(7,2.768))for(let g of no)l.window(y,g,1.291,2.093,t==="work"?"plain":"square");for(let y of[4.586,8.836])l.trim(0,y,er,.193,.18,P(Ha,t==="work"?.74:1));let f=o.m;l.pediment(0,i,er+.418,3.239,P(Wa,.932));for(let y of[-1,1]){let g=y*(er/2+.24),b=[g,Wo-.211,i+.053],x=[g,.036,i+.053],w=[0,.036,i+3.316],T=[0,Wo-.211,i+3.316];y>0?f.quad(b,x,w,T,Dt,E.iron):f.quad(T,w,x,b,Dt,E.iron)}t==="work"&&V0(o);let u=14.175,d=20.478,m=-n*.5+u*.5+1.236,p=r*.5+d*.5;o.body(m,p,u,d,8.147,P(ft,.967));let h=new qe(f,[m-u*.5,p],-Math.PI/2);for(let y of pe(7,2.773))for(let g of[2.242,5.98])h.window(y,g,1.193,1.919,"plain");return o.ridge(m,p,u,d,8.147,2.613,Dt,1),o.finish()}var{chalk:zt,iron:dt,plaster:It,wood:tr,stone:$a}=X,Ue={karpychev:{key:"house-w75391476",source:[615.0575,-307.3261],triangles:202},razumov:{key:"house-w150378420",source:[607.425,-256.055],triangles:300},tolga:{key:"house-w44900367",source:[556.84387,-208.57095],triangles:219},opposite:{key:"house-w141481175",source:[553.01355,-35.00261],triangles:254},post:{key:"house-w150378418",source:[311.96594,-155.28989],triangles:302},gymnasium:{key:"house-w140954750",source:[335.98712,-101.49194],triangles:268},smoliny:{key:"house-w140954751",source:[296.78543,-124.60674],triangles:204}};function U0(e){let t=A["T31.01"],o=10.67,n=8.118,r=new Ze(Ue.karpychev,e,Se+.474,ce(-47.74,-217.11)),i=r.body(0,0,t,o,n,ft),a=t*.2;i.trim(0,4.059,t+.073,.18,.18,zt);for(let s of[a,-t*.5+.327,t*.5-.327])i.trim(s,4.15,.488,6.928,.143,It);for(let[s,c]of pe(10,t*.0978).entries())i.window(c,2.284,1.116,1.678,"plain"),i.window(c,5.896,1.198,2.084),s<7&&i.trim(c,7.201,1.468,.095,.135,zt);return r.returns(0,0,t,o,[2.284,5.896],4),r.ridge(0,0,t,o,n,2.678,Dt,3),r.gate(t/2+1.916,-o/2+.24,3.54,2.315),r.finish()}var C0=[-7.218-A["T31.05"],-7.218,-4.731,-2.36,0,2.36,4.731,7.218,7.218+A["T31.05"]],N0=pe(4,A["T31.06"]*.295);function q0(e,t,o,n){let r=e.m,i=A["T31.06"],a=A["T31.07"],s=o-a;r.box([t,o-a/2,n-.104],[i,a,.209],P($a,1.07));for(let c of N0){let l=t+c;r.box([l,o-.115,n-.648],[.273,.234,.935],dt,E.iron),r.tube([l,o-.187,n-1.026],[l,s+.181,n-.178],.093,.082,dt,E.iron,6),r.tube([l,o-.183,n-.523],[l,s+.561,n-.167],.046,.043,dt,E.iron,6)}for(let c of[.106,.858,1.016]){r.box([t,s+.05,n+c],[i,.08,.063],dt,E.iron);for(let l of[-1,1])r.box([t+l*(i/2-.046),o-a/2,n+c],[.084,a,.063],dt,E.iron)}for(let c=0;c<=36;c++){let l=t+(c/36-.5)*(i-.084),f=c%6===0?.067:.026;if(r.box([l,s+.05,n+.5],[f,.047,1.015],dt,E.iron),c%2===1)for(let u of[-1,1])r.tube([l,s+.05,n+.218],[l+u*.186,s+.05,n+.485],.022,.021,dt,E.iron,4),r.tube([l+u*.186,s+.05,n+.485],[l,s+.05,n+.736],.021,.022,dt,E.iron,4)}for(let c of[-1,1])for(let l=1;l<=6;l++)r.box([t+c*(i/2-.046),s+a*l/7,n+.5],[.047,.041,1.014],dt,E.iron)}function O0(e){let t=A["T31.02"],o=A["T31.03"],n=14.885,r=A["T31.04"],i=t-o,a=new Ze(Ue.razumov,e,Se+Math.PI*.5+.147,ce(-24.251,-171.62)),s=-i*.5,c=-n/2,l=a.body(s,0,o,n,r,wr);a.body(o/2,1.324,i,n-2.648,r-1.132,P(wr,.917)).door(o/2,.095,1.347,2.616),a.ridge(o/2,1.324,i,n-2.648,r-1.132,.961,Je,0),l.trim(s,4.737,o+.082,.246,.235,zt),l.trim(s,8.981,o+.208,.162,.213,zt);for(let f of[-o*.5+.26,-6.018,6.018,o*.5-.26]){l.trim(s+f,4.837,.411,7.915,.172,It);for(let u of[1.029,4.55,5.033,8.764])l.trim(s+f,u,.548,.224,.183,zt)}for(let[f,u]of C0.entries()){let d=s+u;l.window(d,2.719,1.164,1.964,"plain"),l.window(d,6.957,1.324,f===4?3.415:2.516,f>=2&&f<=6?"arched":"square"),f!==4&&l.trim(d,5.293,1.289,.264,.058,P(wr,.949))}return a.returns(s,0,o,n,[2.697,6.962],5),a.ridge(s,0,o,n,r,3.179,Je,3),l.pediment(s,r-.118,8.62,1.676,P(wr,.959)),q0(a,s,c,4.91),a.gate(t/2+1.862,c+3.173,3.529,2.27),a.finish()}function Ka(e,t,o,n,r,i,a,s,c){let l=e.m,f=t-n/2,u=o-r/2,d=[[f,u]];for(let g=0;g<=s;g++){let b=(g/s-1)*Math.PI*.5;d.push([f+n-a+a*Math.cos(b),u+a+a*Math.sin(b)])}d.push([f+n,u+r],[f,u+r]),e.walls.push(d.map(([g,b])=>e.world(g,b)));for(let g=0;g<d.length;g++){let b=d[g],x=d[(g+1)%d.length],w=(T,R)=>[...T,R];for(let[T,R,S]of[[-.759,.537,$a],[.537,.692,It],[.692,i-.365,c],[i-.365,i-.209,It],[i-.209,i,zt]])l.quad(w(b,T),w(x,T),w(x,R),w(b,R),S);l.triangle(w(b,i),w(x,i),[t,o,i],X.slate,E.iron)}let m=Math.min(2.846,r*.237),p=Math.max(0,n*.5-r*.468),h=[t-p,o,i+m],y=[t+p,o,i+m];for(let g=0;g<d.length;g++){let b=[...d[g],i],x=[...d[(g+1)%d.length],i];g===0?l.quad(b,x,y,h,Je,E.iron):g===s+2?l.quad(b,x,h,y,Je,E.iron):l.triangle(b,x,g===d.length-1?h:y,Je,E.iron)}return new qe(l,[t,u])}function G0(e){let t=A["T31.08"],o=A["T31.09"],n=2.27,r=new Ze(Ue.tolga,e,Se+Math.PI*.5+.187,ce(-34.05,-103.58)),i=Ka(r,0,0,t+n,o,7.56,n,7,Kn);i.trim(-n/2,3.888,t,.176,.162,It);for(let c of pe(8,t/8.13,-n/2))i.window(c,2.299,1.091,1.633,"plain"),i.window(c,5.683,1.167,1.905);let a=new qe(r.m,[(t+n)*.5,n*.5],Math.PI*.5);for(let c of pe(2,2.849))for(let l of[2.28,5.68])a.window(c,l,1.22,1.769,"plain");let s=t*.5-2.27;return r.body(s,o*.5+2.768,6.574,5.536,6.715,ft),r.ridge(s,o*.5+2.768,6.574,5.536,6.715,1.584,Je,0),r.chimney(-4.68,.7,9.471),r.gate(-(t+n)*.5-2.127,-o*.5+.118,3.88,2.145),r.finish()}function W0(e){let t=A["T31.20"],o=A["T31.21"],n=A["T31.22"],r=new Ze(Ue.opposite,e,Se-Math.PI/2,ce(66.08,36.742)),i=r.body(0,0,t,o,n,It);for(let g of pe(5,2.822))i.window(g,1.391,1.081,.935,"plain"),i.window(g,4.291,1.152,1.893),i.window(g,7.953,1.142,1.762);for(let g of[2.632,6.148])i.trim(0,g,t+.142,.218,.14,zt);for(let g of[-1,1]){let b=new qe(r.m,[g*t*.5,0],g*Math.PI*.5);for(let x of pe(3,2.762))b.window(x,1.378,1.067,.925,"plain"),b.window(x,4.294,1.132,1.852,"plain"),b.window(x,7.965,1.132,1.803,"plain")}r.ridge(0,0,t,o,n,2.737,Je,2);let a=A["T31.26"];r.gate(-t*.5+.164,o/2+a*.5,a,2.373,!0);let s=A["T31.23"],c=A["T31.24"],l=A["T31.25"],f=o*.5+a,u=(s-t)*.5,d=f+c*.5,m=-t*.5,p=m+s,h=r.m,y=l*.666;r.wall(u,d,s,c),h.box([u,d,y/2-.117],[s,c,y+.234],P(tr,.63),E.wood);for(let g of pe(7,s/7,u)){h.box([g,f-.04,1.12],[2.471,.104,2.537],P(tr,.426),E.wood);for(let b of pe(12,.192,g))h.box([b,f-.132,1.098],[.184,.084,2.43],P(tr,.795+.126*Math.sin(b*2.9)),E.wood);for(let b of[.378,1.862])h.box([g,f-.213,b],[2.395,.073,.135],P(tr,.71),E.wood);h.box([g,f-.218,1.114],[.049,.077,2.326],dt,E.iron)}for(let[g,b]of[[m,-1],[p,1]]){h.triangle([g,d-b*c/2,y],[g,d+b*c/2,y],[g,d,l],tr,E.wood);for(let x of pe(23,c/23)){let w=l-Math.abs(x)*2*(l-y)/c;h.box([g+b*.021,d+x,w/2-.044],[.062,c/23-.01,w+.115],P(tr,.749+.066*Math.sin(13*x)),E.wood)}}for(let g of[-1,1]){let b=d+g*(c/2+.299),x=m-.245,w=p+.245,T=g<0?x:w,R=g<0?w:x;h.quad([T,b,y-.075],[R,b,y-.075],[R,d,l],[T,d,l],P(Je,.81),E.iron),h.box([u,b,y-.102],[s+.49,.122,.151],P(tr,.575),E.wood)}return r.finish()}function j0(e){let t=A["T31.10"],o=22.538,n=7.943,r=new Ze(Ue.post,e,Se-Math.PI/2-.116,ce(-192.58,89.48)),i=r.body(0,0,t,o,n,ft);for(let a of pe(5,t/5.45))i.window(a,2.348,1.134,1.817,"plain"),i.window(a,5.876,1.193,1.962);return i.trim(0,4.058,t,.147,.175,It),r.returns(0,0,t,o,[2.307,5.874],6),r.ridge(0,0,t,o,n,2.171,Je,2),r.finish()}var J1=A["T31.14"],H0=A["T31.15"],Za=Se+Math.PI-.091;function X0(e){let t=H0,o=12.035,n=9.237,r=new Ze(Ue.gymnasium,e,Za,ce(-131.314,131.895)),i=r.body(0,0,t,o,n,ft);for(let a of pe(13,t/13.149))Math.abs(a)>t*.5-7.531||(i.window(a,1.017,1.165,.651,"plain"),i.window(a,3.546,1.413,2.073),i.window(a,7.118,1.427,2.209));i.trim(0,5.294,t,.174,.167,zt);for(let a of[-1,1]){let s=a<0?7.77:8.03,c=a*(t-s)*.5,l=r.body(c,-o/2-1.144,s,2.304,n+.496,P(wr,.983));for(let f of pe(3,s/3.15,c))l.window(f,3.513,1.387,2.121),l.window(f,7.307,1.373,2.594,"arched");r.ridge(c,-o/2-1.144,s,2.304,n+.496,.792,Je,0)}return r.returns(0,0,t,o,[3.546,7.119],4),r.ridge(0,0,t,o,n,2.873,Je,3),r.gate(-t/2-1.933,-o/2-.101,3.662,2.187),r.finish()}var Y0=.974;function $0(e){let t=A["T31.16"],o=A["T31.17"],n=2.405,r=new Ze(Ue.smoliny,e,Za,ce(-191.04,142.54)),i=Ka(r,0,0,t,o+n,9.592,n,1,Kn);for(let m of pe(6,(t-n)/6.223,-n/2))i.window(m,2.219,1.139,1.841,"plain"),i.window(m,5.799,1.149,1.977),i.window(m,8.231,1.124,.879,"plain");let a=new qe(r.m,[t*.5,n*.5],Math.PI*.5);for(let m of pe(5,o/5.258))for(let p of[2.219,5.799])a.window(m,p,1.201,1.883,"plain");let s=new qe(r.m,[t/2-n/2,-o/2],Math.PI*.25);s.door(0,.15,1.749,2.788),s.window(0,5.798,1.256,2.118);let c=A["T31.18"],l=A["T31.19"],f=-(t+c)*.5-Y0,u=-(o+n-l)*.5,d=r.body(f,u,c,l,7.718,It);for(let m of pe(7,c/7.42,f))d.window(m,2.276,1.189,1.794,"plain"),d.window(m,5.737,1.232,1.947);return r.ridge(f,u,c,l,7.718,2.149,Dt,2),r.finish()}var Ja=new Map([[Ue.karpychev.key,U0],[Ue.razumov.key,O0],[Ue.tolga.key,G0],[Ue.opposite.key,W0],[Ue.post.key,j0],[Ue.gymnasium.key,X0],[Ue.smoliny.key,$0]]);var xt=([e,t],[o,n])=>Math.hypot(o-e,n-t);function wt([e,t],[o,n],r){return[e+(o-e)*r,t+(n-t)*r]}function jo([e,t],[o,n],r){let i=r/Math.hypot(o-e,n-t);return[(t-n)*i,(o-e)*i]}var mt=([e,t],[o,n])=>[e+o,t+n];function io(e,t,o){return Be(wt(e,t,.5),Math.atan2(t[1]-e[1],t[0]-e[0]),xt(e,t),o)}var vr=class{mesh=new ae;walls=[];centre;level;floor;constructor(t,o,n=0){this.level=o,this.centre=t,this.floor=n}point(t,o){return[t[0]-this.centre[0],t[1]-this.centre[1],o-this.floor]}at(t,o=0){return this.point(t,Xe(this.level,t)+o)}cap(t,o,n){let r=t.map(([l,f,u])=>[l,f,u-o]),[i,a,s,c]=t;this.mesh.quad(i,a,s,c,n);for(let l=0;l<4;l++){let f=(l+1)%4;this.mesh.quad(r[l],r[f],t[f],t[l],P(n,.82))}}rod(t,o,n,r=X.iron,i=E.iron){this.mesh.tube(t,o,n,n,r,i,4)}post(t,o,n,r=X.iron){let[i,a,s]=this.at(t);this.mesh.box([i,a,s+o*.5-.045],[n,n,o+.09],r,E.iron)}};function ao(e,t){let o=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.max(1,Math.round(xt(r,i)/t));for(let s=1;s<=a;s++)o.push(wt(r,i,s/a))}return o}function ti(e,t,o,n,r=X.iron,i=0,a=.11){let s=ao(t,n),c=P(r,.9);for(let[l,f]of s.entries()){if(l===0||l===s.length-1){let d=s[l===0?1:l-1],m=Be(f,Math.atan2(d[1]-f[1],d[0]-f[0]),a,a);e.cap(m.map(p=>e.at(p,o+.037)),o+.16,r),e.walls.push(m)}else e.post(f,o+.037,a,r);if(!l)continue;let u=s[l-1];for(let d of[.154,o-.031])e.rod(e.at(u,d),e.at(f,d),.044,c);for(let d=1;d<=i;d++){let m=wt(u,f,d/(i+1)),[p,h,y]=e.at(m),g=.018;for(let[b,x]of[[g,0],[0,g]])e.mesh.quad([p-b,h-x,y+.15],[p+b,h+x,y+.15],[p+b,h+x,y+o-.02],[p-b,h-x,y+o-.02],r,E.iron)}}for(let[l,f]of t.entries())l&&e.walls.push(io(t[l-1],f,a))}var ge=[.204,.246,.226],so=[.645,.513,.256],K0=[.925,.729,.293],Qa=[.537,.367,.281],Z0=[4.237,4.237+A["T28.04"]];function J0(e,t,o,n){for(let i=0;i<14;i++){let a=(i/14-.5)*Math.PI,s=((i+1)/14-.5)*Math.PI;e.tube([0,0,t+o*Math.sin(a)],[0,0,t+o*Math.sin(s)],i?o*Math.cos(a):0,i===13?0:o*Math.cos(s),n,E.iron,24)}}function ts(e,t,o,n){let r=o/2,i=n?K0:P(ge,1.56),a=(c,l,f)=>[t[0]+c*r,t[1]+l*r,t[2]+f*r],s=(c,l,f,u,d=1)=>e.tube(c,l,f*r,u*r,P(i,d),E.iron,7);for(let c of[-1,1]){s(a(c*.09,0,0),a(c*.07,0,.257),.019,.046,.83),s(a(c*.08,0,.3),a(c*.46,-.012,.539),.115,.163,.95);for(let l=0;l<9;l++){let f=l/8,u=1-.48*f*f,d=n?.96-.86*f:.7-.441*f;s(a(c*.37,0,.56-.22*f),a(c*u,0,d),.075,.012,.88+.19*(l%2))}n&&(s(a(c*.042,0,.27),a(c*.136,-.06,.665),.107,.046),s(a(c*.136,-.06,.657),a(c*.221,-.066,.686),.088,.068),s(a(c*.189,-.062,.671),a(c*.315,-.088,.62),.063,.004,.73),s(a(c*.176,-.068,.736),a(c*.176,-.068,.802),.032,.065,1.11),s(a(0,0,.23),a(c*.27,.018,.032),.084,.008,.94))}s(a(0,0,.139),a(0,0,.37),.055,.159,.88),s(a(0,0,.37),a(0,0,.543),.159,.062),n?(s(a(0,0,.759),a(0,0,.857),.047,.098),s(a(0,0,.819),a(0,0,.989),.014,.014),s(a(-.041,0,.94),a(.041,0,.94),.014,.014)):(s(a(0,-.018,.397),a(0,-.133,.65),.095,.055),s(a(0,-.131,.656),a(0,-.239,.668),.094,.068),s(a(0,-.205,.654),a(0,-.444,.586),.062,0,1.12))}function Q0(e){for(let r=0;r<4;r++){let i=4.78-r*.54;e.box([0,0,r*.177-.183],[i,i,.724],r===0?X.stone:P(Qa,1.27-r*.042))}for(let[r,i,a,s]of[[.897,2.77,.385,1.02],[1.146,2.54,.133,.92],[2.28,2.163,2.261,.94],[3.491,2.348,.22,.85],[3.694,2.681,.214,1.1],[3.837,2.445,.121,1.02]])e.box([0,0,r],[i,i,a],P(Qa,s));for(let r of[-1,1])e.box([0,r*1.092,2.378],[1.427,.053,1.257],ge,E.iron),e.box([0,r*1.12,2.378],[1.312,.044,1.141],P(ge,1.24),E.iron);let[t,o]=Z0;e.turn(0,0,[[3.89,.948,ge],[3.97,.948,ge],[4.024,.822,so],[4.109,.827,ge],[t,.683,ge]],28);for(let r of[0,.5])e.tube([0,0,t+(o-t)*r],[0,0,t+(o-t)*(r+.5)],.675-r*.178,.675-(r+.5)*.178,P(ge,1.08-r*.085),E.iron,32);let n=(t+o)*.5;e.tube([0,0,n-.018],[0,0,n+.018],.599,.599,P(ge,.7),E.iron,32),e.turn(0,0,[[o,.494,ge],[o+.103,.58,ge],[o+.152,.576,so],[o+.338,.777,ge],[o+.429,.79,ge],[o+.51,.674,ge],[o+.54,.135,so]],28),J0(e,o+1.092,.58,P(ge,1.35)),ts(e,[0,0,o+1.663],2.239,!0)}function el(e){let t=kn*.5+.09;return[[...xo(e),ce(e*Vr,ur-t)],[ce(e*Vr,ur+t),...wo(e)]]}function tl(e){let t=A["T29.06"],o=A["T29.07"];for(let n of[-1,1])for(let[r,i]of el(n).entries()){let a=0,s=i.map((u,d)=>(d&&(a+=xt(i[d-1],u)),a)),c=Math.round(a/o),l=1,f=i[0];for(let u=0;u<=c;u++){let d=a*u/c;for(;l<s.length-1&&s[l]<d;)l++;let m=wt(i[l-1],i[l],(d-s[l-1])/(s[l]-s[l-1]));if(!(r===1&&u===c&&n===-1)){let p=u===0||u===c,h=p?.174:.128;e.post(m,t,h,X.plaster);let[y,g,b]=e.at(m,t);e.mesh.box([y,g,b],[h+.038,h+.038,.066],X.stone),p&&e.walls.push(Be(m,Se,h,h))}if(u>0){for(let p of[.165,t-.174])e.rod(e.at(f,p),e.at(m,p),.038);for(let p=1;p<=5;p++){let h=wt(f,m,p/6),[y,g,b]=e.at(h),x=[y,g,b+.158];e.mesh.tube(x,[y,g,b+t-.165],.026,.022,X.iron,E.iron,3)}e.walls.push(io(f,m,.123))}f=m}}}function rs(e){let t=Ir,o=Xe(e,t),n=new vr(t,e,o),r=new ae;Q0(r);let i=Math.cos(Se),a=Math.sin(Se),s=(u,d,m)=>[u*i-d*a,d*i+u*a,m],c=r.data;for(let u=0;u<c.length;u+=kt)c.set(s(c[u],c[u+1],c[u+2]),u),c.set(s(c[u+3],c[u+4],c[u+5]),u+3);tl(n);let l=n.mesh.data,f=new Float32Array(c.length+l.length);return f.set(c),f.set(l,c.length),{key:"pillar-1829",source:t,triangles:142,centre:t,angle:0,floor:o,walls:[Be(t,Se,4.78,4.78),...n.walls],data:f}}var vt=-6.827,es=()=>[To[0]+Math.cos(Se)*vt,To[1]+Math.sin(Se)*vt];function os(e){let t=new ae,o=To,n=Xe(e,o),{stone:r,plaster:i,iron:a,wood:s}=X,c=A["T29.05"]*.5;t.turn(0,0,[[-.27,c,r],[.197,c,r],[.257,c+.009,i],[.278,c-.157,r],[.081,c-.186,r],[.079,.001,r]],28),t.turn(0,0,[[.067,.431,ge],[.228,.438,ge],[.269,.278,so],[.81,.151,ge],[.962,.481,ge],[1.064,.545,ge],[1.113,.404,ge],[1.193,.216,so],[1.216,0,ge]],20),ts(t,[0,0,1.203],A["T29.04"],!1);let l=A["T29.02"],f=Xe(e,es())-n,u=f+A["T29.03"],d=f+A["T29.01"];for(let p of[-.375,.375]){let h=l*p;for(let y of[-.205,.203])t.tube([vt+y*1.2,h,f-.112],[vt+y,h,u],.043,.038,a,E.iron);t.box([vt,h,u-.074],[.592,.06,.073],a),t.tube([vt-.213,h,u-.104],[vt-.315,h,d],.032,.029,a,E.iron)}for(let p=0;p<5;p++)t.box([vt-.228+p*.114,0,u-.024],[.104,l,.048],P(s,1-.062*(p%2)),E.wood);for(let p=0;p<2;p++)t.box([vt-.244-p*.042,0,d-.168+p*.115],[.042,l,.106],s,E.wood);let m=Array.from({length:24},(p,h)=>[o[0]+c*Math.cos(h*Math.PI/12),o[1]+c*Math.sin(h*Math.PI/12)]);return{key:"garden-basin",source:[463,-37],triangles:904,centre:o,floor:n,angle:Se,walls:[m,Be(es(),Se,.647,l)],data:t.data}}var Xo=jt("Z03-B1"),ri=.14,rl=A["T08.04"],[co,lo]=Xo.slice(7,9),Ho=(rl+ri)*.5/xt(co,lo),ns=[mt(Gr,[(co[0]-lo[0])*Ho,(co[1]-lo[1])*Ho]),mt(Gr,[(lo[0]-co[0])*Ho,(lo[1]-co[1])*Ho])],ol=jt("Z03-O1"),Yo=ol.map(e=>mt(e,[5.33,-11.65]));function nl(e){let[t,o]=Yo,n=A["T08.01"],r=A["T08.02"],a=xt(t,o)/6-r,s=ao(Yo,r+a),c=P(X.plaster,.94);for(let[l,f]of s.entries()){if(l%3===0){let[m,p,h]=e.at(f);e.mesh.box([m,p,h+.414],[a*2.7,a*2.95,n+.153],c),e.mesh.box([m,p,h+n+.033],[.422,.422,.116],X.stone),e.mesh.box([m,p,h+n+.115],[.329,.329,.054],c)}else e.post(f,n+.016,a);if(!l)continue;let u=s[l-1],d=.124;for(let m of[d,n-.053])e.rod(e.at(u,m),e.at(f,m),.052);for(let m=0;m<5;m++){let p=wt(u,f,(m+.5)/5),h=y=>{let g=y*Math.PI/6,b=.192*Math.cos(g)/xt(u,f);return e.at(mt(p,[b*(f[0]-u[0]),b*(f[1]-u[1])]),n*.523+.212*Math.sin(g))};for(let y=0;y<12;y++)e.rod(h(y),h(y+1),.023);e.rod(e.at(p,d),e.at(p,n*.523-.21),.029),e.rod(e.at(p,n*.523+.21),e.at(p,n-.051),.029)}}e.walls.push(io(t,o,.282))}function il(e,t){let o=A["T05.01"],n=[.689,.579,.443],r=ao(t,.544),i=r.map((a,s)=>{let c=r[Math.max(0,s-1)],l=r[Math.min(r.length-1,s+1)],f=s?jo(c,a,1):jo(a,l,1),u=s===r.length-1?f:jo(a,l,1),[d,m]=mt(f,u),p=o*.5/(d*f[0]+m*f[1]);return[mt(a,[-d*p,-m*p]),mt(a,[d*p,m*p])]});for(let a=1;a<r.length;a++){let[s,c]=i[a-1],[l,f]=i[a],u=a%6===0||t.length>2&&a<6?.021:.063;e.cap([e.at(s,.022),e.at(l,u),e.at(f,u),e.at(c,.022)],.134,P(n,1+.046*Math.sin(a*19))),u>.05&&e.rod(e.at(l,.058),e.at(f,.058),.033,P(X.wood,1.05),E.wood);for(let[d,m]of[[s,l],[c,f]])e.rod(e.at(d,.063),e.at(m,.063),.076,X.plaster,E.wood)}}function al(e){let t=jt("Z02-S2"),o=Wr[1].at(-1),n=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...t.slice(1).map((i,a)=>[t[a],i]),[[875,-387],[873,-399]]];for(let i of n){let a=ao(i,1.37);for(let[s,c]of a.entries()){if(s%11>=7||xt(c,o)<2.9)continue;let l=mt(c,[2+Math.sin(s*7)*.78,Math.cos(s*3)*.65]),f=e.at(l,-.184),u=[f[0]+Math.cos(s)*.092,f[1]-.12,f[2]+.281+Math.sin(s*11)*.065],d=P(X.stone,.68+.23*Math.cos(s*7));e.mesh.tube(f,u,.87,.41,d,E.matte,6),e.mesh.tube(u,[u[0]+.12,u[1]-.09,u[2]+.087],.41,0,d,E.matte,6)}}let r=A["T09.04"];for(let[i,a]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let s=-4;s<=4;s++){let c=mt(a,[Math.cos(i*11+s)*.654,s*.61]),l=e.at(c,-.094),f=[l[0]-.064,l[1]+.137,l[2]+r*(.84+.25*Math.cos(i*8+s))],u=[.275+.052*Math.sin(i+s),.364+.068*Math.cos(s),.143];e.mesh.tube(l,f,.51,.339,u,E.matte,5),e.mesh.tube(f,[f[0]+.17,f[1],f[2]+.18],.339,0,P(u,1.19),E.matte,5)}}function is(e){let t=[790,-235],o=new vr(t,e);nl(o);let n=A["T08.01"],r=wt(Yo[1],Xo[1],.12);for(let a of[.154,n-.031])o.rod(o.at(Yo[1],a),o.at(r,a),.047);ti(o,[r,...Xo.slice(1,8),ns[0]],n,2.38,X.iron,8,ri),ti(o,[ns[1],...Xo.slice(8)],n,2.38,X.iron,8,ri);for(let a of Wr)il(o,a);let i=Be(Wr[1].at(-1),0,A["T05.05"],A["T05.05"]);return o.cap(i.map(a=>o.at(a,.031)),.106,[.644,.563,.431]),al(o),{key:"volga-rail",source:t,triangles:60364,angle:0,centre:t,floor:0,walls:o.walls,data:o.mesh.data}}var Qe=[.725,.646,.516],Tr=[.647,.565,.454],Oe=[.847,.783,.672],as=[.673,.417,.294],ss=[.275,.326,.298];function sl(e){let{edge:t,top:o,opening:n}=ue,r=36;function i(s,c,l=0,f=0){let u=Math.PI*(c/r-.5),d=Math.sin(u)*n;return[s*(t+f),d+l*Math.sin(u),En(s*t,d)-o+l*Math.cos(u)]}let a=s=>[s[0],s[1],-.36];for(let s=1;s<=r;s++){let c=P(Qe,.876+.09*Math.sin(s*37));e.quad(i(1,s-1),i(-1,s-1),i(-1,s),i(1,s),c);for(let l of[-1,1]){let f=i(l,s-1),u=i(l,s);e.quad(f,u,a(u),a(f),Tr);let d=i(l,s-1,0,.126),m=i(l,s,0,.126),p=i(l,s-1,.57,.126),h=i(l,s,.57,.126);e.quad(d,m,h,p,P(Oe,.92+.076*Math.sin(s*3.47))),e.quad(f,u,m,d,Qe),e.quad(p,h,i(l,s,.57),i(l,s-1,.57),Tr)}}}function cl(e,t){let{edge:o,clear:n,start:r,end:i}=ue,a=o-n,s=t*(o+n)*.5,c=i-r,l=(r+i)/2;e.box([s,l,.096],[a*.939,c,.204],Qe);for(let f of[.323,.931,1.05])e.box([s,l,f],[.086,c,.072],X.iron,E.iron);for(let f=0;f<=16;f++){let u=r+.29+(c-.58)*f/16;if(f%4===0?(e.box([s,u,.552],[a*.89,.48,1.113],Oe),e.box([s,u,1.13],[a,.569,.105],Qe),e.box([s,u,1.204],[a*.8,.486,.072],Oe)):e.box([s,u,.656],[.121,.121,.986],X.iron,E.iron),f!==16)for(let d=1;d<=10;d++){let m=u+d*(c-.58)/176;e.box([s,m,.619],[.039,.039,.693],X.iron,E.iron)}}}function cs(){let e=new ae,{edge:t,start:o,end:n,opening:r}=ue;e.box([0,(o+n)/2,-.216],[2*t,n-o,.44],Qe),e.box([0,(o+n)/2,-.497],[2*t+.332,n-o,.176],Oe);for(let i of[-1,1]){let a=i>0?n:o,s=Math.abs(a)-r,c=(a+i*r)/2;e.box([0,c,-6.2],[2*t,s,11.413],Tr);for(let l of[-1,1]){let f=l*(t+.084);e.box([f,c,-1.03],[.265,s,.39],Qe),e.box([f,c,-.745],[.36,s,.213],Oe);for(let u=0;u<20;u++){let d=-1.426-u*.449;e.box([l*(t+.016),c,d],[.14,s-.025,.435],P(Qe,.94+.051*Math.sin(u*23+i)))}e.box([f,i*(r+.276),-8.67],[.29,.552,4.09],Oe),e.box([f,i*(r+.483),-6.64],[.46,.96,.287],Qe)}cl(e,i)}return sl(e),{key:"volga-stone",source:[663.8,19.1],triangles:2512,centre:Ot,angle:Gt,floor:ue.top,walls:[],data:e.data}}function ll(e,t,o){let n=A["T25.05"];for(let r of[-1,1]){e.box([t+r*.437,0,o+n*.404],[.095,.978,n*.81],X.chalk,E.wood);for(let i=0;i<5;i++){let a=o+.157+i*.326;e.tube([t+r*.49,-.466,a+.107],[t+r*.49,.466,a-.11],.069,.069,X.iron,E.wood,5)}e.triangle([t-.497,r*.49,o+n*.804],[t+.497,r*.49,o+n*.804],[t,r*.49,o+n-.042],X.chalk,E.wood),e.quad([t,-.584,o+n],[t,.584,o+n],[t+r*.595,.584,o+n*.799],[t+r*.595,-.584,o+n*.799],ss,E.iron)}e.box([t,.466,o+n*.405],[.911,.07,n*.805],X.wood,E.wood),e.box([t,.418,o+.733],[.671,.05,1.388],P(X.wood,.32),E.wood)}function ul(e,t){let o=A["T26.03"],n=A["T25.06"],r=ue.top-zr.base,i=-t-o/2;e.box([i,0,r-.179],[o+.061,n,.356],P(X.wood,.82),E.wood);for(let a of[-1,1]){e.box([i,a*n*.478,r+.795],[o,.069,.11],X.iron,E.iron),e.tube([-t,-a*n*.358,r-3.61],[-t-o*.79,-a*n*.358,r-.19],.127,.127,X.wood,E.wood);for(let s=0;s<7;s++)e.box([-t-s*o/6,a*n*.478,r+.39],[.071,.071,.891],X.iron,E.iron)}ll(e,i-.725,r)}function fl(e,t,o){let r=ue.top-zr.base+2.69;e.box([t,0,r-1.355],[.22,2*1.77,2.77],as);for(let i=1;i<=20;i++){let a=(s,c,l)=>[l,Math.cos(s*Math.PI/20)*c,r+Math.sin(s*Math.PI/20)*c];e.triangle([t+.121,0,r],a(i,1.77,t+.121),a(i-1,1.77,t+.121),as),e.quad(a(i-1,1.77,t+.21),a(i,1.77,t+.21),a(i,1.77+.383,t+.21),a(i-1,1.77+.383,t+.21),P(Oe,i%2?.92:1))}for(let i of[-1,1])e.box([t,i*(1.77+.196),r-1.406],[.419,.387,2.842],Oe);for(let i=1;i<23;i++){let a=i*.186-2.706,s=a<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-a*a));s>0&&e.box([t+.136,0,r+a],[.033,s*2,.011],Tr)}e.box([-t,0,r-1.27],[.319,1.639,2.656],P(X.wood,.58),E.wood);for(let i of[r-.37,r-2.13])e.box([-t-.177,0,i],[.09,1.64,.073],X.iron,E.iron);for(let i of[-1,1])e.box([-t-.08,i*.899,r-1.27],[.31,.182,2.793],Qe);e.box([-t,0,r+.147],[.531,2.239,.21],Oe);for(let i of[-1,1])for(let a of[-.57,0,.57])e.box([a*t,i*o,2.76],[.71,.196,1.014],Tr),e.box([a*t,i*(o+.107),2.556],[.353,.04,.647],X.iron)}function ls(){let{width:e,depth:t,u:o,v:n}=zr,r=Ni(o,n),i=new ae,s=(Math.min(e,t)+.84)*.5*Math.tan(A["T25.03"]*Math.PI/180),c=A["T25.04"]-s,l=e*.5,f=t*.5;i.box([0,0,(c-1.55)/2],[e,t,c+1.55],P(Oe,.938)),i.box([0,0,-.094],[e+.491,t+.491,2.29],Qe);for(let[u,d,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[c-.52,.425,.416],[c-.178,.289,.714]])i.box([0,0,u],[e+m,t+m,d],u>4?Oe:Qe);for(let u of[-1,1]){for(let d of[-1,1]){i.box([u*(l-.461),d*(f-.461),c*.48],[1.227,1.227,c*.96],Qe);for(let m of[1.328,5.48,10.5,c-.691])i.box([u*(l-.461),d*(f-.461),m],[1.391,1.391,.304],Oe)}for(let d of[7.705,12.676])for(let m of[-1,0,1]){let p=d>11?1.179:1.689;for(let h of[0,1]){if(!h&&m===0&&d<10)continue;let y=u*(h?f:l),g=(b,x,w,T,R)=>{let S=h?[m*4.06,y+u*b,d+T]:[y+u*b,m*4.06,d+T];i.box(S,h?[w,x,p]:[x,w,p],R)};g(.016,.16,1.19,0,Tr),g(.102,.039,.897,0,P(X.panes,.716));for(let b of[-.272,0,.272])i.box(h?[m*4.06+b,y+u*.142,d]:[y+u*.142,m*4.06+b,d],[.045,.045,p+.023],X.iron,E.iron);i.box(h?[m*4.06,y,d-p*.5]:[y,m*4.06,d-p*.5],h?[1.38,.331,.15]:[.331,1.38,.15],Oe)}}}return fl(i,l,f),ul(i,l),Dr(i,[0,0,c],e+.84,t+.84,s,ss),{key:"volga",source:[698,2.8],triangles:2716,centre:r,angle:Gt,floor:zr.base,walls:[Be(r,Gt,e+.52,t+.52)],data:i.data}}var us=new Map([...Ja,[ei.key,Ya],[yo.key,Vi],["volga-stone",cs],["volga",ls],["volga-rail",is],["pillar-1829",rs],["garden-basin",os]]);function fs(e,t,o){let n=o.linden.map(l=>{let f=e.draws.find(u=>u.start===l&&u.offset>0);if(!f)throw new Error("В выпуске не найдена ближняя модель липы.");return f}),r=0,i=0;for(let l of n){let f=1/0,u=-1/0;for(let d=l.start;d<l.start+l.length;d++){let m=t.indices[d]*3;r=Math.max(r,t.xyz[m+1]),f=Math.min(f,t.xyz[m]),u=Math.max(u,t.xyz[m])}i=Math.max(i,u-f)}if(!(i>0&&r>0))throw new Error("Пустая модель липы.");let a=t.instances.length/8,s=new Float32Array(t.instances.length+(Rn.length+Mo.length)*8);s.set(t.instances);function c(l,f){let u=o.members.get(l)?.[0];if(!u)return;let d=new Map;for(let m of f){let[p,h]=m.root,y=Math.floor(p/36)+Math.floor(h/36)*128,g=d.get(y)??[];g.push(m),d.set(y,g)}for(let m of d.values()){let p=a,h=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let{root:[y,g],angle:b,width:x,height:w}of m){let T=he(e.heights,y,-g);if(!T||T<0)throw new Error("Посадка за границей суши.");let R=x/i;s.set([y,T,-g,b,R,w/r,R,.975+.052*Math.sin(y*11+g)],8*a++);let S=x*.65;h[0]=Math.min(h[0],y-S),h[1]=Math.min(h[1],T-1),h[2]=Math.min(h[2],-g-S),h[3]=Math.max(h[3],y+S),h[4]=Math.max(h[4],T+w+.14),h[5]=Math.max(h[5],-g+S),e.barriers.push({id:u,circle:[y,-g,.23*R]})}for(let y of n)e.draws.push({...y,box:[...h],offset:p,count:m.length})}}c("pillar-1829",Rn),c("volga-rail",Mo),t.instances=s}function dl(e,[t,o],n,r,i){let a=e.filter(s=>s.pass==="masonry"&&s.offset===0&&s.box[0]>=t-n&&s.box[3]<=t+n&&s.box[2]>=-o-r&&s.box[5]<=-o+r);if(a.reduce((s,c)=>s+c.length,0)!==i*3)throw new Error("Изменилась геометрия базового выпуска. Проверьте привязку Стрелки.");return a}function oi(e,[t,o,n],r=!1){let i=0;if(e.draws=e.draws.filter(a=>a.start<o||a.start>=n||a.pass!=="masonry"||a.offset!==0?!0:(i+=a.length,!1)),i!==n-o)throw new Error("Выпуски замены и геометрии не совпадают.");r||(e.barriers=e.barriers.filter(a=>a.id!==t))}function ni(e){let{landmark:t,belfry:o}=e.place??{};return lt(e.year)&&t?.key==="usp-19"&&o?.key==="bell-19"&&[t,o].every(n=>e.barriers.some(r=>r.id===n.id))}function ds(e,t,o){let n=e.place;if(!ni(e)||!n?.belfry)return;let r=n.belfry,i=o?[ha(e,t.instances,o.values)]:[];if(o){e.paving=o.paving,e.barriers=[...e.barriers,...o.barriers];for(let b of o.retired)oi(e,b);for(let b of o.skyline){let x=o.members.get(b.key);if(x){if(x[0]!==b.id)throw new Error("В выпуске изменились церкви за садом.");oi(e,x,!0)}i.push(qa(b));let w=Oa(b.key);if(w){i.push($n({...b,data:w.data}));for(let T of w.walls)e.barriers.push({id:b.id,points:T.toReversed().map(([R,S])=>[R,-S])})}}}let[a,s]=qt,[c,l]=Mn;if(Math.hypot(r.x-c,r.z+l)>.01)throw new Error("Изменилась привязка колокольни.");let f=dl(e.draws,Mn,9.33,9.33,13272),u=Math.min(...f.map(b=>b.box[1])),d=Math.max(...f.map(b=>b.box[4])),m=_i/(d-u),p=Xe((b,x)=>he(e.heights,b,-x),qt),h=a-c,y=l-s,g=new Set;for(let b of f){for(let x=b.start;x<b.start+b.length;x++){let w=t.indices[x];if(g.has(w))continue;g.add(w);let T=3*w;t.xyz[T]+=h,t.xyz[T+1]=p+(t.xyz[T+1]-u)*m,t.xyz[T+2]+=y;let R=4*w,S=t.normals,k=127/(Math.hypot(S[R],S[R+1]/m,S[R+2])||127);S[R]=Math.round(S[R]*k),S[R+1]=Math.round(S[R+1]/m*k),S[R+2]=Math.round(S[R+2]*k)}for(let x of[0,3])b.box[x]+=h,b.box[x+1]=p+(b.box[x+1]-u)*m,b.box[x+2]+=y}if(e.barriers=e.barriers.map(b=>b.id===r.id&&"points"in b?{id:b.id,points:b.points.map(([x,w])=>[x+h,w+y])}:b),e.place={...n,belfry:{...r,x:a,z:-s}},e.probe=[a+14,p+4.5,-s],o)for(let[b,x]of us){let w=o.members.get(b);if(!w)continue;let[T,R,S]=w,k=x((I,L)=>he(e.heights,I,-L));if(S-R!==k.triangles*3)throw new Error("Изменилась модель "+b);oi(e,w);for(let I of k.walls)e.barriers.push({id:T,points:I.toReversed().map(([L,M])=>[L,-M])});i.push($n(k))}o&&fs(e,t,o),Na(e,t,i)}var ms=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],$o=ms.length,ps=/^[a-z0-9_-]{1,60}$/,ii=[586,16,400,512];async function hs(e,t,o,n){D(le(e)&&e.era===o.terrain&&ve(e.bounds,4)&&e.bounds.every((u,d)=>u===n[d])&&xn(e.heights,n)&&ve(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&ve(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(Lr),"план местности");let r=[],i=new Set,a=e.growth;D(a===void 0||le(a),"посадки");let s=a&&Object.hasOwn(a,t)?a[t]:{};D(le(s),"посадки этого года");let c=new Map;for(let[u,d]of Object.entries(s))D(/^[1-9]\d{0,8}$/.test(u)&&typeof d=="number"&&d>=.45&&d<1,"размер посадки"),c.set(Number(u),d);let l=0;for(let u of e.entries){D(Array.isArray(u)&&u.length===6,"размещение");let[d,m,p,h,y,g]=u;if(D(Number.isInteger(d)&&d>l&&d<=4294967295&&typeof m=="string"&&ps.test(m)&&Number.isInteger(p)&&Number.isInteger(h)&&p<h&&ve(y,$o)&&y.slice(4,8).every(b=>b>0)&&(g===null||le(g)),"объект календаря"),l=d,!(t<p||t>=h)){if(g!==null){if(D(!c.has(d),"посадка не может перемещаться"),!Object.hasOwn(g,t))continue;let b=g[t];D(ve(b,2),"положение на реке");let x=y.slice();x[0]=b[0],x[2]=b[1],r.push({id:d,key:m,transform:x})}else if(c.has(d)){D(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(m),"вид посадки");let b=y.slice(),x=c.get(d)??1;for(let w=4;w<=6;w++)b[w]*=x;r.push({id:d,key:m,transform:b})}else r.push({id:d,key:m,transform:y});i.add(d)}}D(r.length===o.objects,"число объектов");for(let u of c.keys())D(i.has(u),"посадка вне своего интервала");let f=new DataView(new ArrayBuffer(r.length*4));for(let[u,{id:d}]of r.entries())f.setUint32(u*4,d,!0);await yt(f.buffer,{bytes:f.byteLength,sha256:o.selection},"состав квартала");for(let u of[o.landmark,o.belfry])u&&D(r.some(d=>d.id===u.id&&d.key===u.key&&d.transform[0]===u.x&&d.transform[2]===u.z),"ориентир");return D(o.chambers===r.some(u=>u.key==="chambers"),"палаты"),{active:r,heights:e.heights,bounds:n,barriers:e.barriers.filter(u=>i.has(u.id)).map(u=>{let d=c.get(u.id);if(d===void 0)return u;D("circle"in u,"ствол посадки");let[m,p,h]=u.circle;return{id:u.id,circle:[m,p,h*d]}}),sun:e.sun,cover:e.texture}}function bs(e){D(e.byteLength>=20,"заголовок слоя");let t=new DataView(e).getUint32(0,!0);D(t>0&&t<=128*1024&&t+20<=e.byteLength,"описание слоя");let o=Ft(e.slice(4,4+t));D(le(o)&&le(o.entries)&&Array.isArray(o.draws)&&o.draws.every(sr),"пакет моделей");let n=new Map,r=o.draws.slice();for(let[a,s]of Object.entries(o.entries)){let c=Array.isArray(s)?s:[s];D(ps.test(a)&&c.length>0&&c.every(sr),"шаблон объекта"),n.set(a,c),r.push(...c)}D(r.length>0&&r.every(a=>!a.cull&&!a.omitFromProbe&&a.count===1&&a.offset===0),"группы слоя");let i=e.slice(4+t);return{base:o.draws,prototypes:n,mesh:cr(i,{draws:r,byteLength:i.byteLength})}}function ml(e,t,o){let[n,r,i,a,s,c,l]=o,f=Math.cos(a),u=Math.sin(a),d=o[11],m=(t[0]+t[3])*s*.5,p=(t[2]+t[5])*l*.5,h=(t[3]-t[0])*s*.5,y=(t[5]-t[2])*l*.5,g=n+f*m+u*p,b=i-u*m+f*p,x=Math.abs(f)*h+Math.abs(u)*y,w=Math.abs(u)*h+Math.abs(f)*y;e[0]=Math.min(e[0],g-x),e[1]=Math.min(e[1],r+t[1]*c+m*d-Math.abs(d)*h),e[2]=Math.min(e[2],b-w),e[3]=Math.max(e[3],g+x),e[4]=Math.max(e[4],r+t[4]*c+m*d+Math.abs(d)*h),e[5]=Math.max(e[5],b+w)}function pl(e,t,o,n){let r=new Map;function i(a){let{transform:s,key:c}=a,l=o.get(c);D(l,c);let f=a.id===0?24:c.endsWith("-far")?144:c.endsWith("-near")?36:64,u=a.id===t.landmark?.id,d=`${c}/${Math.floor(s[0]/f)}/${Math.floor(s[2]/f)}/${Number(u)}`,m=r.get(d);m||(m={parts:l,boxes:l.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:u},r.set(d,m)),m.rows.push(s);for(let p=0;p<l.length;p++)ml(m.boxes[p],l[p].box,s)}for(let a of e.active)i(a);for(let a of n)i(a);return r.values()}function gs(e,t,o,n,r){let i=0,a=0;for(let{mesh:k}of n)i+=k.xyz.length/3,a+=k.indices.length;let s=1+o.active.length+r.length,c=i*24+a*4+s*$o*4;D(c<=64*1024*1024,"память сцены");let l={xyz:new Float32Array(i*3),normals:new Int8Array(i*4),paint:new Uint8Array(i*4),uv:new Uint16Array(i*2),indices:new Uint32Array(a),instances:new Float32Array(s*$o)},f=[],u=new Map,d=0,m=0;for(let{mesh:k,base:I,prototypes:L}of n){l.xyz.set(k.xyz,d*3),l.normals.set(k.normals,d*4),l.paint.set(k.paint,d*4),l.uv.set(k.uv,d*2);for(let _=0;_<k.indices.length;_++)l.indices[m+_]=k.indices[_]+d;let M=_=>({..._,start:_.start+m});f.push(...I.map(M));for(let[_,B]of L){D(!u.has(_),"дублирующаяся модель");let C=_==="demidov-fire"?1:_==="demidov-works"?.72:_==="demidov-remains"?.51:0;u.set(_,B.map(G=>{let z=M(G);return C&&z.pass==="masonry"&&(z.soot=C),z}))}d+=k.xyz.length/3,m+=k.indices.length}l.instances.set(ms);let p=1;for(let k of pl(o,t,u,r)){let I=k.rows.length;for(let[L,M]of k.parts.entries()){let _={...M,box:k.boxes[L],offset:p,count:I};_.pass==="meadow"&&(_.box[1]-=.5),k.omit&&(_.omitFromProbe=!0),f.push(_)}for(let L of k.rows)l.instances.set(L,p++*$o)}D(p===s,"диапазоны экземпляров");let h=t.landmark?.x??719,y=t.landmark?.z??282,g=he(o.heights,h,y);D(g!==null,"опора для отражений");let{bounds:b,heights:x,barriers:w,sun:T,cover:R}=o,S=go({version:1,year:e,coordinates:"east,up,south/m",bounds:b,lightRect:ii,sun:T,cover:R,byteLength:c,heights:x,barriers:w,draws:f,probe:[h,g+4.5,y],place:t},e);return{mesh:l,scene:S}}function ys(e,t){let o=document.createElement("canvas");o.width=e,o.height=t;let n=o.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!n)throw new Error("Браузер не поддерживает построение плана квартала.");return n}function xs(e,t,o){let[,,,n,r]=e.cover,i=ys(n,r);for(let c of t)D(c.width===n&&c.height===r,"размер покрытия");i.drawImage(t[0],0,0);let a=i.getImageData(0,0,n,r),s=a.data;if(t.length===2){i.drawImage(t[1],0,0);let c=i.getImageData(0,0,n,r).data;for(let l=0;l<s.length;l++)s[l]=Math.round(s[l]+(c[l]-s[l])*o)}return a}function ws(e,t){let[o,n,r,i]=e.bounds,[a,s,c,l]=e.cover,f=83667;function u(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}let d=[],m=Math.floor((r-o+40)*(i-n+40)*1.24);for(let p=0;p<m;p++){let h=o-20+u()*(r-o+40),y=n-20+u()*(i-n+40),g=u(),b=u()+u()+u()-1.5,x=u()*Math.PI*2,w=u(),T=u(),R=4*(Math.round((y-s)/c)*l+Math.round((h-a)/c)),S=Math.min(1,(t[R+1]-t[R]-6)/19);if(!(S>0))continue;let k=Math.sin(h*.71+y*.48)+Math.cos(y*1.35+.6*Math.sin(h*.53))+Math.sin(y*.29+h*.37);if(S*(.52+.22*k)<=g)continue;let I=he(e.heights,h,y);if(I===null||I<=.19)continue;let L=Math.max(.39,Math.min(1.73,.88+.13*k+.54*b));d.push({id:0,key:T<.043?"flower":"blade",transform:[h,I-.017,y,x,L,L,L,.7+.38*w+.023*k,1,1,1,0,1,1,1,0]})}return d}function ai(e,t=ii){let[o,n,r,i]=t,a=e.heights.district?1:2,s=a*r,c=a*i,l=ys(s,c);l.fillStyle="#e9e9e9",l.fillRect(0,0,s,c);let f=h=>(h-o)*a,u=h=>(h-n)*a;for(let h of e.barriers){if(!("circle"in h))continue;let[y,g,b]=h.circle,x=(2+6.5*b)*a,w=l.createRadialGradient(f(y),u(g),0,f(y),u(g),x);w.addColorStop(0,"#0000008c"),w.addColorStop(1,"#00000000"),l.fillStyle=w,l.fillRect(f(y)-x,u(g)-x,x*2,x*2)}l.fillStyle="#5c5c5c",l.shadowColor="#000000cb",l.shadowBlur=3*a;for(let h of e.barriers)if("points"in h){l.beginPath();for(let[y,g]of h.points)l.lineTo(f(y),u(g));l.closePath(),l.fill()}let d=l.getImageData(0,0,s,c),m=d.data,p=e.heights;for(let h=0;h<c;h++){let y=(n+(h+.5)/a-p.z)/p.pitch,g=Math.floor(y);for(let b=0;b<s;b++){let x=(o+(b+.5)/a-p.x)/p.pitch,w=Math.floor(x),T=(h*s+b)*4;if(m[T]=255,m[T+2]=0,w<0||g<0||w>=p.width-1||g>=p.depth-1)continue;let R=g*p.width+w,S=p.samples,k=p.district?S[R+(x-w+y-g>1?p.width+1:0)]:S[R+(x-w>y-g?1:p.width)],I=Math.hypot(k-S[R+(p.district?p.width:0)],S[R+(p.district?1:p.width+1)]-k)/p.pitch;m[T+2]=230*I,m[T+1]*=1-.14*Math.min(I,1)}}return d}async function Zo(e,t,o,n){let r=document.getElementById(`file-${e}`);if(r){let c=r.textContent.trim();D(c.length<=Math.ceil(o/3)*4,e);let l=atob(c),f=new Uint8Array(l.length);for(let u=0;u<l.length;u++)f[u]=l.charCodeAt(u);return f.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let i=e==="manifest.json"?"walk.json":e,a={asset:i,expectedVersion:t.slice(0,16)},s;try{let c=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${t.slice(0,16)}`;s=await fetch(c,{signal:n,credentials:"omit",redirect:"error",cache:"default"});let l=bo(s,i,t);return await eo(l,o)}catch(c){throw n.aborted&&n.reason?.name==="TimeoutError"?new fe("TIMEOUT","fetch",a):(n.throwIfAborted(),He(c,"FETCH","fetch",a))}}async function hl(e,t,o){let n=0;async function r(){for(;n<e.length;)t.throwIfAborted(),await o(e[n++])}await Promise.all(Array.from({length:Math.min(4,e.length)},r))}function vs({images:e,mesh:t,square:o}){let n=t.xyz.buffer;o&&"transfer"in n&&typeof n.transfer=="function"&&n.transfer(0);for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function Ts(e){ki(!0);let t=await Zo("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return Di(Ft(await yt(t,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:t.byteLength},"walk.json")),"web")}var Ko=class{#e=new Map;#t;#r=0;constructor(t=6*1024*1024){this.#t=t}get bytes(){return this.#r}get(t){let o=this.#e.get(t);return o&&(this.#e.delete(t),this.#e.set(t,o)),o}keep(t,o){if(!(o.byteLength>this.#t||this.#e.has(t))){for(let[n,r]of this.#e){if(this.#r+o.byteLength<=this.#t)break;this.#e.delete(n),this.#r-=r.byteLength}this.#e.set(t,o),this.#r+=o.byteLength}}};async function si(e,t,o){try{D(e.byteLength>=18,"gzip");let n=new DataView(e).getUint32(e.byteLength-4,!0);D(n>0&&n<=t,"размер слоя");let r=await yr(e,n);return D(r.byteLength===n,"распаковка"),r}catch(n){throw He(n,"GZIP_STREAM","unpack",{asset:o,bytes:e.byteLength})}}async function Ms(e,t,o,n,r,i){let a=new AbortController,s=AbortSignal.any([o,a.signal]);s.throwIfAborted(),D(Ct(t,e),"нет даты в календаре");let c=e.calendar[t],l={},f=new Set;async function u(y){let g=e.files[y],b=y.startsWith("cal-")?i:void 0,x=b?.get(g.sha256);if(x)return x;let w=await yt(await Zo(y,g.sha256,g.bytes,s),g,y);return s.throwIfAborted(),b?.keep(g.sha256,w),w}async function d(y){let g=typeof y=="string"?new Blob([await u(y)],{type:"image/webp"}):y;s.throwIfAborted();let b=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new fe("WEBP_DECODE","image",typeof y=="string"?{asset:y,expectedVersion:e.files[y].sha256.slice(0,16)}:{})});return s.aborted&&(b.close(),s.throwIfAborted()),f.add(b),D(b.width>0&&b.width<=4096&&b.height>0&&b.height<=4096,"размер материала"),b}let m=0;async function p(y,g){await hl(y,s,async b=>{await g(b),s.aborted||n(14+Math.round(68*(++m/y.length)))}),s.throwIfAborted()}let h=se.filter(y=>!Nt(y)&&!r?.(y));try{if(Ce(t)){let L=e.editions[t],M=go(Ft(await u(L.scene)),t);D(M.bounds.every((W,re)=>W===e.zone.bounds[re])&&(!e.sites||M.selection===c.selection),"контур и состав квартала"),M.place=c,s.throwIfAborted(),n(14);let _,B=ni(M),C=se.filter(W=>(Nt(W)||h.includes(W))&&!(B&&(W==="reflection"||W==="walls"||W==="landlight"))),G,z,j=["geometry"];if(B&&j.push("district"),j.push(...C),await p(j,async W=>{W==="geometry"?_=cr(await si(await u(L.geometry),M.byteLength,L.geometry),M):W==="district"?z=await Ua(s):l[W]=await d(hn(t,W))}),D(_&&C.every(W=>l[W])&&(!B||z),"комплект"),lt(t)){let{heights:W,bounds:re,barriers:Z}=M;ds(M,_,z),G=_a(M,e,{heights:W,bounds:re,barriers:Z}),B&&(l.landlight=await d(ai(M,M.lightRect)))}return D(l.cover&&l.landlight&&l.cover.width===M.cover[3]&&l.cover.height===M.cover[4],"координаты земли"),{scene:G?{...M,barriers:[...M.barriers,...G.barriers]}:M,mesh:_,images:{...l,cover:l.cover,landlight:l.landlight},square:G}}let y=await hs(Ft(await si(await u(c.plan),4*1024*1024,c.plan)),t,c,e.zone.bounds);s.throwIfAborted(),n(14);let g=[],b=new Map,x=[];for(let L of h)x.push(async()=>{l[L]=await d(hn(At,L))});for(let[L,M]of c.maps.entries())x.push(async()=>{g[L]=await d(M)});let w=[c.ground,gn,...c.layers];for(let L of w)x.push(async()=>{let M=await si(await u(L),8388608,L);s.throwIfAborted(),b.set(L,bs(M))});await p(x,L=>L()),D(1+x.length===h.length+yn(c).length,"опись слоёв");let T=xs(y,g,c.blend);for(let L of g)L.close(),f.delete(L);let R=w.map(L=>{let M=b.get(L);return D(M,L),M}),S=gs(t,c,y,R,ws(y,T.data)),k=await d(T),I=await d(ai(y));return s.throwIfAborted(),n(84),{...S,images:{...l,cover:k,landlight:I}}}catch(y){a.abort();for(let g of f)g.close();throw y}}var Jo=class{#e;#t=null;#r;#o=!1;constructor(t,o){this.#e=t,this.#r=o}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let t=this.#t;this.#t=null,t?.controller.abort()}dispose(){this.#o||(this.#o=!0,this.cancel(),this.#r.release(this.#e))}reposition(t){if(this.#o||this.#t||t.year!==this.#e.world.year)return!1;let o={...this.#e,world:t};try{this.#r.paint(o)}catch{return this.#r.paint(this.#e),!1}return this.#e=o,!0}select(t){if(this.#o||t===this.pending||(this.cancel(),t===this.current.world.year))return;let o={year:t,controller:new AbortController};return this.#t=o,this.#n(o)}async#n(t){let o=this.#r,n=this.current,r=t.controller.signal,i;try{if(i=await o.prepare(t.year,n.world.pose,r),this.#t!==t)return;if(i.visit.world.year!==t.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await o.nextFrame(r),this.#t!==t)return;try{o.paint(i.visit)}catch(a){throw o.paint(n),a}}catch(a){this.#t===t&&(this.#t=null,t.controller.abort(),o.failed(t.year,a));return}finally{i&&this.#t!==t&&o.release(i.visit)}this.#e=i.visit,this.#t=null;try{o.commit(i.visit,i.message)}finally{o.release(n)}}};function rr(e){return new Promise((t,o)=>{e.throwIfAborted();let n=requestAnimationFrame(()=>{e.removeEventListener("abort",r),t()}),r=()=>{cancelAnimationFrame(n),o(e.reason)};e.addEventListener("abort",r,{once:!0})})}var ci={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function Qo(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function en(e,t){if(Ce(t))return ci[t];let o=e.calendar[t],n=Qo(o),r=o.landmark?.name??n,i=l=>l.startsWith("Успенский")?l:l.replace(/^./u,f=>f.toLocaleLowerCase("ru")),a=o.belfry?` Рядом стоит ${i(o.belfry.name)}.`:"",s=o.landmark?`В центре участка — ${i(r)}.${a}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!o.landmark){let l=e.years.find(u=>u>t&&e.calendar[u].landmark);o.chambers&&(s="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let f=l&&e.calendar[l].landmark;f&&(s+=` В ${l} году в реконструкции появится ${i(f.name)}.`)}let c=o.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:r,landmark:n,story:s,route:c}}function Es(e,t){let o=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:n,z:r,yaw:i}=t.pose,a=t.ground.safe(n,r,t.onBridge?"deck":"ground");if(!a)return o;let s=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[c,l]of s){let f=i+c*Math.PI/2,u=Math.sin(f)*1.6,d=-Math.cos(f)*1.6,m=t.ground.move(a,u,d);if(Math.hypot(m.x-n-u,m.z-r-d)<1e-6)return`${o} Можно пройти ${l}.`}return o}function As(e,t){let o=M=>{let _=e.querySelector(`#${M}`);if(!_)throw new Error(`Нет элемента календаря ${M}`);return _},n=o("calendar"),r=o("highlights"),i=o("chronology"),a=o("dateGrid"),s=o("century"),c=o("older"),l=o("newer"),f=o("backToEras"),u=new Map,d=new Map,m=[],p=0,h,y=M=>Math.ceil(M/100),g=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function b(M){a.replaceChildren(),s.replaceChildren(),u.clear(),d.clear(),m=M.years,o("calendarLabel").textContent=`Все ${m.length} дат`,o("dateRange").textContent=`${m[0]}–${m.at(-1)}`;for(let[_,B]of m.entries()){let C=y(B),G=d.get(C);if(!G){let W=`${g[C-11]} век`,re=m.filter(V=>y(V)===C),Z=`${W} · ${re[0]}–${re.at(-1)}`;s.add(new Option(Z,String(C))),G=document.createElement("div"),G.className="date-group",G.setAttribute("role","group"),G.setAttribute("aria-label",W),a.append(G),d.set(C,G)}let z=document.createElement("button"),j=en(M,B).title;z.type="button",z.className="calendar-year",z.dataset.date=String(B),z.tabIndex=-1,z.textContent=String(B),z.setAttribute("aria-label",`${B} год. ${j}`),z.title=j,z.addEventListener("click",()=>t(B)),z.addEventListener("keydown",W=>S(W,_)),z.addEventListener("focus",()=>w(z)),G.append(z),u.set(B,z)}}let x;function w(M){x&&(x.tabIndex=-1),x=M,x.tabIndex=0}function T(M,_,B=!1){let C=d.get(M);if(!C)return;for(let[j,W]of d)W.hidden=j!==M;s.value=String(M),c.disabled=s.selectedIndex<=0,l.disabled=s.selectedIndex>=s.length-1,a.scrollTop=0;let G=_??(y(p)===M?p:void 0),z=G!==void 0?u.get(G):C.querySelector("button");z&&(w(z),B&&z.focus({preventScroll:!0}),z.scrollIntoView({block:"nearest"}))}function R(M,_=!1){let B=s.options[s.selectedIndex+M];B&&T(Number(B.value),void 0,_)}function S(M,_){let B=d.get(y(m[_]));if(!B||M.ctrlKey||M.metaKey||M.altKey)return;let C=getComputedStyle(B).gridTemplateColumns.split(" ").length,G={ArrowDown:C,ArrowUp:-C,ArrowRight:1,ArrowLeft:-1,Home:-_,End:m.length-1-_};if(M.key==="PageUp"||M.key==="PageDown")M.preventDefault(),R(M.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(G,M.key)){M.preventDefault();let z=m[Math.min(m.length-1,Math.max(0,_+G[M.key]))];y(z)!==Number(s.value)?T(y(z),z,!0):u.get(z)?.focus()}}function k(M){i.hidden=!M,r.hidden=M,n.setAttribute("aria-expanded",String(M)),o("eraTitle").textContent=M?"Календарь":"Год прогулки",e.scrollTop=0,M&&T(y(p),p,!0)}function I(M){u.get(p)?.removeAttribute("aria-current"),p=M,u.get(M)?.setAttribute("aria-current","date")}function L(M){h!==M&&(h&&u.get(h)?.removeAttribute("data-pending"),h=M,M&&u.get(M)?.toggleAttribute("data-pending",!0))}return c.addEventListener("click",()=>R(-1)),l.addEventListener("click",()=>R(1)),s.addEventListener("change",()=>T(Number(s.value))),n.addEventListener("click",()=>k(!0)),f.addEventListener("click",()=>{k(!1),n.focus({preventScroll:!0})}),{configure:b,show:k,update:I,progress:L}}function q(e){let t=document.querySelector(e);if(!t)throw new Error(`Отсутствует элемент интерфейса ${e}`);return t}function li(e,t){e.addEventListener("click",o=>{if(o.target!==e)return;let n=e.getBoundingClientRect();(o.clientX<n.left||o.clientX>n.right||o.clientY<n.top||o.clientY>n.bottom)&&t()})}function ks(e){let t=q("#eras"),o=q("#stop"),n=q("#awaiting"),r=q("#yearMenu"),i=q("#badge"),a=_e.map(g=>q(`.era[data-year="${g}"]`)),s=_e[0],c=As(t,y),l;function f(g){l=g,c.configure(g)}function u(g){s=g,c.update(g);let b=en(l,g);q(".date span").textContent=`${g} год`,q(".year").textContent=String(g),i.setAttribute("aria-label",`Стрелка, ${g} год. Сменить год`),q("#landmark").textContent=b.landmark,q("#chapter").textContent=b.story,q("#directions").textContent=b.route,q("#now").textContent=`Сейчас · ${g} год`,q("#detailsYear").textContent=`Ярославль · ${g} год`;for(let[x,w]of a.entries())w.setAttribute("aria-pressed",String(_e[x]===g))}function d(g,b=0){c.progress(g),o.hidden=g===void 0;for(let[x,w]of a.entries())w.toggleAttribute("data-pending",_e[x]===g);n.textContent=g?`Загружается ${g} год${b?` · ${b}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function m(){t.open||!e.available()||(e.freeze(),d(),t.showModal(),c.show(!Ce(s)),Ce(s)&&a[_e.indexOf(s)].focus({preventScroll:!0}))}function p(){t.open&&(t.close(),d(),e.resume())}function h(){t.open&&(e.cancel(),p())}function y(g){t.open||m(),t.open&&(g===s?h():e.select(g))}for(let[g,b]of a.entries())b.addEventListener("click",()=>y(_e[g])),b.addEventListener("keydown",x=>{let w=["ArrowLeft","ArrowUp"].includes(x.code)?-1:["ArrowRight","ArrowDown"].includes(x.code)?1:0;w&&(x.preventDefault(),a[(g+w+a.length)%a.length].focus())});return r.addEventListener("click",m),i.addEventListener("click",m),o.addEventListener("click",h),q("#eraClose").addEventListener("click",h),t.addEventListener("cancel",g=>{g.preventDefault(),h()}),li(t,h),document.addEventListener("keydown",g=>{g.ctrlKey||g.metaKey||g.altKey||g.repeat||!e.available()||(g.code==="KeyT"?(g.preventDefault(),t.open?h():m()):/^Digit[123]$/.test(g.code)&&(g.preventDefault(),y(_e[Number(g.code.slice(-1))-1])))}),{dialog:t,menu:r,configure:f,update:u,progress:d,select:y,close:p,cancel:h}}function ui(e,t){let o=[];for(let n of e.calendar[t].strelka??[]){let r=e.sites?.[n];if(!r)continue;let i=n.startsWith("demidov-")?[775,371,-32,7]:n.startsWith("tikhon-")?[730,117,-67,8]:n==="volga-rail"?[809,309,14,0]:n==="firewood-1910"?[880,477,45,0]:null;if(!i)continue;let[a,s,c,l]=i;o.push({key:n,name:r.name,view:{x:a,z:s,yaw:c*Ee,pitch:l*Ee}})}for(let[n,r]of Object.entries(e.gardens??{})){if(t<r.start||t>=r.end)continue;let[i,a,s,c]=r.view;o.push({key:n,name:r.name,view:{x:i,z:a,yaw:s*Ee,pitch:c*Ee}})}return o}function Rs(e,t){let o=new URLSearchParams(t.replace(/^#/,"")),n=o.get("garden"),r=o.get("year");if(!n||!r||!/^\d{4}$/.test(r)||!n.startsWith("green-")||o.getAll("garden").length!==1||o.getAll("year").length!==1)return;let i=Number(r);if(!Ct(i,e))return;let a=ui(e,i).find(s=>s.key===n);if(a)return{year:i,...a}}function Ss(e,t,o,n){if(e.replaceChildren(),e.hidden=!t.length,!t.length)return;let r=document.createElement("h3");r.textContent="Перейти к объекту",e.append(r);for(let[i,{key:a,name:s,view:c}]of t.entries()){let l=document.createElement("div"),f=document.createElement("button");f.type="button",f.dataset.place=a;let u=document.createElement("b");u.textContent=String(i+1),u.setAttribute("aria-hidden","true"),f.append(u,s),f.addEventListener("click",()=>n(c));let d=document.createElement("a");d.textContent="Источники",d.setAttribute("aria-label",`Источники · ${s}, ${o} год`);let m=a.startsWith("green-")?"garden":"object";d.href=`/yaroslavl#${m}=${a}&year=${o}`,d.target="_blank",d.rel="noopener noreferrer",l.append(f,d),e.append(l)}}function Ps(e,t,o,n,r){let i=e.getContext("2d");if(!i)throw new Error("Браузер не поддерживает карту.");let[a,s,c,l]=t.bounds,[f,u,d]=t.cover,m=e.width,p=e.height,h=Math.min((m-46)/(c-a),(p-46)/(l-s)),y=(m-h*(c-a))/2,g=(p-h*(l-s))/2,b=k=>(k-a)*h+y,x=k=>(k-s)*h+g;i.drawImage(o,(a-f)/d+.5,(s-u)/d+.5,(c-a)/d,(l-s)/d,y,g,b(c)-y,x(l)-g);let w=i.getImageData(0,0,m,p),T=w.data;for(let k=0;k<p;k++)for(let I=0;I<m;I++){let L=(k*m+I)*4,M=I<y||m-I<y||k<g||p-k<g,_=he(t.heights,a+(I-y)/h,s+(k-g)/h),B=Math.max(0,Math.min(1,(T[L+1]-T[L]+5)/33)),G=_!==null&&_>3.1&&_<19.7&&_%3<.135?21:0,z=_!==null&&_<=Ht;T[L]=M?239:z?143:241-44*B-G,T[L+1]=M?231:z?182:221-17*B-G,T[L+2]=M?208:z?192:179-25*B-G,T[L+3]=255}i.putImageData(w,0,0),i.save(),i.beginPath(),i.rect(y,g,m-2*y,p-2*g),i.clip();for(let k of t.barriers){if(i.beginPath(),"circle"in k){let[I,L,M]=k.circle;i.arc(b(I),x(L),7+9*M,0,2*Math.PI),i.fillStyle="#74895c87"}else{for(let[I,L]of k.points)i.lineTo(b(I),x(L));i.closePath(),i.fillStyle="#775034"}i.fill()}i.restore(),i.save(),i.setLineDash([14,9]),i.lineWidth=3,i.strokeStyle="#846537",i.strokeRect(y,g,m-2*y,p-2*g),i.restore();let R=(k,I,L,M="left")=>{i.font="520 26px Golos, sans-serif",i.textAlign=M,i.lineWidth=8,i.strokeStyle="#eee6ce",i.lineJoin="round",i.strokeText(k,b(I),x(L)),i.fillStyle="#2a362c",i.fillText(k,b(I),x(L))},S=t.place;if(S){let k=S.landmark;k?R(Qo(S),k.x+30,k.z-13):S.chambers&&R(Ce(t.year)?ci[t.year].landmark:Qo(S),719,282,"center"),S.belfry&&R("Колокольня",S.belfry.x-9,S.belfry.z+16,"right"),S.chambers&&R("Палаты",740,220,"center")}R("Волга",940,219,"right"),i.fillStyle="#453d2f",i.beginPath(),i.moveTo(65,49),i.lineTo(52,97),i.lineTo(65,88),i.lineTo(78,97),i.closePath(),i.fill(),R("С",a+(65-y)/h,s+(128-g)/h,"center"),i.fillRect(b(a+12),x(l-12),h*50,4),R("50 м",a+37,l-16,"center");for(let[k,{view:I}]of r.entries()){let L=b(I.x),M=x(I.z);if(Math.hypot(L-b(n.x),M-x(n.z))<60){let _=L>b(n.x)?63:-63;i.beginPath(),i.moveTo(L,M),L+=_,i.lineTo(L,M),i.strokeStyle="#215650",i.lineWidth=5,i.stroke()}i.beginPath(),i.arc(L,M,23,0,Math.PI*2),i.lineWidth=5,i.strokeStyle="#fff6e2",i.fillStyle="#215650",i.fill(),i.stroke(),i.fillStyle="#fff6e2",i.font="650 29px Golos, sans-serif",i.textAlign="center",i.fillText(String(k+1),L,M+10)}i.save(),i.translate(b(n.x),x(n.z)),i.rotate(n.yaw),i.beginPath(),i.moveTo(0,-29),i.lineTo(19,18),i.lineTo(0,11),i.lineTo(-19,18),i.closePath(),i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#fff6e2",i.stroke(),i.fillStyle="#a03e2a",i.fill(),i.restore()}function fi(e,t,o,n){function r(i,a){let s=e.createShader(i);if(!s)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(s,`#version 300 es
${a}`),e.compileShader(s),e.attachShader(t,s)}finally{e.deleteShader(s)}}return r(e.VERTEX_SHADER,n.vertex),r(e.FRAGMENT_SHADER,n.fragment),e.linkProgram(t),()=>{if(!e.getProgramParameter(t,e.LINK_STATUS)){let i=e.getAttachedShaders(t)?.map(s=>e.getShaderInfoLog(s)).join(`
`),a=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${o}). ${i||a}`)}return t}}function Tt(e,t,o){let n=e.createProgram();if(!n)throw new Error("Не удалось создать графическую программу.");try{return fi(e,n,t,o)()}catch(r){throw e.deleteProgram(n),r}}var gl=`
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,yl=`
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
}`;function Ls(e,t,o){let n=t(Tt(e,"finish",{vertex:gl,fragment:"#define AO_TAPS "+(o?6:14)+`
`+yl}),h=>e.deleteProgram(h)),r=t(e.createFramebuffer(),h=>e.deleteFramebuffer(h)),i=t(e.createVertexArray(),h=>e.deleteVertexArray(h)),a=h=>{let y=t(e.createTexture(),g=>e.deleteTexture(g));return e.bindTexture(e.TEXTURE_2D,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),y},s=a(e.LINEAR),c=a(e.NEAREST),l=h=>e.getUniformLocation(n,h);e.useProgram(n),e.uniform1i(l("source"),0),e.uniform1i(l("depth"),1),e.uniform2f(l("planes"),mr,pr);let f=l("sunlight"),u=l("pixel"),d=l("halfView"),m=0,p=0;return{prepare(){let h=e.drawingBufferWidth,y=e.drawingBufferHeight;if(h===m&&y===p)return r;let g=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,r),e.bindTexture(g,s),e.texImage2D(g,0,e.RGBA8,h,y,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,g,s,0),e.bindTexture(g,c),e.texImage2D(g,0,e.DEPTH_COMPONENT24,h,y,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,g,c,0);let b=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!b)throw new Error("Видеопамяти для режима «Ультра» недостаточно.");let x=Math.tan(60*Math.PI/360);return e.useProgram(n),e.uniform2f(d,x*h/y,x),e.uniform2f(u,1/h,1/y),m=h,p=y,r},draw(h,y){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(n);let g=h.clip,b=w=>g[w]*y[0]+g[w+4]*y[1]+g[w+8]*y[2],x=b(3);if(x>.27){let w=.5+.5*b(0)/x,T=.5+.5*b(1)/x,R=Math.max(0,Math.min(1,(.665-Math.max(Math.abs(w-.5),Math.abs(T-.5)))*5.5));e.uniform3f(f,w,T,R)}else e.uniform3f(f,0,0,0);e.bindVertexArray(i),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,s),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,c),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}}}var tn=4;function Fs(e,t,o,n){let r=Math.PI*o,i=2*(t+r),a=(e%i+i)%i,s=o+n;if(a<t)return{u:t-a,v:-s,angle:Math.PI};if(a<t+r){let l=(a-t)/o;return{u:-s*Math.sin(l),v:-s*Math.cos(l),angle:Math.PI-l}}if(a<2*t+r)return{u:a-t-r,v:s,angle:0};let c=(a-2*t-r)/o;return{u:t+s*Math.sin(c),v:s*Math.cos(c),angle:-c}}function xl(e,t){if(e===3){let a=Fs(t*1.22+27,43,1.35,0);return{x:747+a.u,z:385.4+a.v,heading:Math.PI/2-a.angle}}let o=e===2,n=Fs(t*1.115+26.65,43,1.62,e===0?.493:-.493),r=o?7.46:n.u-5,i=o?1.64:5.03+n.v;return{x:746.37275+.53427*r+.845313*i,z:353.97836-.845313*r+.53427*i,heading:o?-.264:Math.atan2(.53427,-.845313)-n.angle}}function Ds(e,t,o){let n=e%1,r=.53,i=Math.max(0,(n-r)/(1-r)),a=Math.sin(i*Math.PI),s=o*(r*.5-n+i-Math.sin(i*2*Math.PI)/(2*Math.PI)),c=t-.087-.122*a*a,l=Math.min(.83,Math.hypot(s,c)),f=Math.atan2(s,c),u=Math.acos(Math.min(1,l/.833));return[f+u,f-u,.39*a*Math.cos(i*Math.PI),-.28*Math.cos(n*2*Math.PI)]}function zs(e,t,o){let{x:n,z:r,heading:i}=xl(e,t),a=he(o,n,r);if(a===null)throw new Error("Вне рельефа сада.");let s=[n,a,r,i],c=[.935,1.008,.985,1.038][e];if(e===2){let h=[-.006+.003*Math.sin(1.63*t),.006*Math.cos(t*.73),.061*Math.sin(t*.712),c];return{origin:s,motion:h,left:[.022,-.032,0,0],right:[-.042,-.067,0,0]}}let l=e===3?1.22:1.115,f=e===0?1.134:e===1?1.279:1.341,u=(t*l/f+e*.287)%1,d=-.048-.022*Math.cos(4*Math.PI*u),m=.023*Math.sin(u*2*Math.PI),p=(e===0?.21:e===1?-.22:0)+.129*Math.sin(.94*t+e*.33);return{origin:s,motion:[d,m,p,c],left:Ds(u,.92+d,f/c),right:Ds(u+.5,.92+d,f/c)}}var Is=`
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
`;var _s=`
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
`,Bs=Is+`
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
}`,Vs=`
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
}`;function Us(e,t,o){let n=e.createTexture();if(!n)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,to,ro),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Fe,Ve,e.RGBA,e.UNSIGNED_BYTE,t.data),o&&e.texSubImage2D(e.TEXTURE_2D,0,0,Ve,to,ro-Ve,e.RGBA,e.UNSIGNED_BYTE,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}var di=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${qr.join(",")});
const vec4 districtBounds=vec4(${Xn.join(",")});
const vec2 sheets=vec2(${to}.,${ro}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${Fe}.,${Ve}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${Ve}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,Cs=di+`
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
`;var Mr=[.157,.19,.075],mi=[.343,.415,.176],rn=[.644,.561,.307],uo=[.245,.175,.113];function on(e,t=!1){let o=new ae;for(let n=0;n<(e?11:5);n++){let r=n*2.39996,i=Math.cos(r),a=Math.sin(r),s=.17+.072*(n%6),c=1.04-.105*(n%5),l=(n%3===0?.034:.02)*(e?1:1.66),f=(w,T,R)=>[i*w-a*R,a*w+i*R,T],u=f(.025,-.056,-l),d=f(.025,-.056,l),m=f(s,c,0),p=P(n%7===5?rn:mi,1+n%4*.105);if(!e){o.triangle(u,d,m,Mr,E.blade,p);continue}let h=c*(n%3===0?.74:.55),y=.77*l,g=f(s*.35,h,y),b=f(s*.35,h,-y),x=P(p,.8);o.triangle(u,d,g,Mr,E.blade,x),o.triangle(g,b,u,x,E.blade,Mr),o.triangle(b,g,m,x,E.blade,p);for(let w of[-1,1]){let T=w*.238+.056*Math.sin(n*12),R=[T,-.26,0],S=[T,.27,0],k=w<0?R:S;o.triangle([k[0]+i*l,k[1]+a*l,-.04],[k[0]-i*l,k[1]-a*l,-.04],[k[0]-a*.31,k[1]+i*.24,c*(.39+.22*(n%3))],Mr,E.blade,P(p,.93))}}if(t)for(let n of[-1,1]){let r=[n*.17,.07,1.12],i=[n*.22,.086,1.34];o.triangle([-.014,0,0],[.014,0,0],r,Mr,E.blade,rn),o.triangle([r[0]-.025,.07,1.07],[r[0]+.025,.07,1.07],i,rn,E.blade),o.triangle([r[0],.05,1.08],[r[0],.1,1.08],i,rn,E.blade)}return o}function Ns(){let e=new ae;for(let t=0;t<6;t++){let o=Math.sin(2.4*t),n=Math.cos(2.4*t),r=.56+.12*(t%4),i=[0,0,-.08],a=[.6*r*n,.6*r*o,.49],s=[r*n,r*o,.38+t*.095];for(let c of[-1,1]){let l=[a[0]+.138*o*c,a[1]-.138*n*c,.56];e.triangle(i,l,a,Mr,E.blade,mi),e.triangle(l,s,a,[.323,.43,.183],E.blade,mi)}}return e}function qs(){let e=new ae,t=[.53,.357,.159],o=[-.55,0,.085],n=[-.14,0,.056],r=[.47,.05,.164];for(let i of[-1,1]){let a=[-.093,i*.236,.118+i*.044];e.triangle(o,n,a,uo,E.matte,t),e.triangle(n,a,r,t,E.matte,P(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],uo),e}function Os(){let e=new ae;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,uo,E.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,uo,E.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,uo,E.wood,4),e}function Gs(){let e=new ae,t=[.354,.274,.197],o=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([n,r,i,a,s])=>Array.from({length:7},(c,l)=>{let f=Math.PI*l/6;return[n,r-a*Math.cos(f),i+s*Math.sin(f)]}));for(let n=1;n<o.length;n++)for(let r=1;r<o[n].length;r++){let i=o[n-1],a=o[n];e.quad(i[r-1],a[r-1],a[r],i[r],P(t,.83+.17*Math.sin(r*1.95+n*.48)),E.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,E.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,E.wood,6),e}function Ws(){let e=new ae,t=[.487,.436,.371],o=(n,r)=>{let i=n%6,a=Math.PI*i/3,s=r?.331:.524;return[Math.cos(a)*s+(r?.06:0),Math.sin(a)*s,r?.159+.063*(i%3):-.16]};for(let n=0;n<6;n++){let r=o(n,!1),i=o(n+1,!1),a=o(n+1,!0),s=o(n,!0),c=P(t,.92+.09*(n%3));e.triangle(r,i,a,P(t,.48),E.matte,c),e.triangle(a,s,r,c,E.matte,P(t,.48)),e.triangle(s,a,[.06,0,.294],c)}return e}var Ie=8,fo={desktop:43,compact:29};function nn(e,t,o){let n=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(o+Ye.from,83492791);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function js(e,t,o,n,r,i=0){let a=[],s=o*Ie,c=n*Ie,l=r?fo.compact:fo.desktop,{data:f,shelter:u,blocked:d}=t,m=i===21?3:i===14||r?10:21;for(let p=s;p<s+Ie;p++)for(let h=c;h<c+Ie;h++)for(let y=0;y<m;y++){let g=j=>nn(p,h,y*16+j),b=p+g(1),x=h+g(2),w=Or(b,x);if(w<0||d[w]||f[4*w+3]<65)continue;let T=f[w*4]/255,R=u[w]/255,S=f[4*w+1]/255,k=.51+.24*Math.sin(1.74*b-.58*x+Math.cos(x))+.15*Math.sin(3.13*x+b)+.1*Math.cos(4.7*b-2.6*x),I=g(3),L,M,_,B,C;if(I<T*(.08+1.54*k)*(1-.28*R)){let j=g(4)<.112+.44*R,W=g(5)<.084&&T>.47;L=j?"herb":W?"head":"grass",B=(.022+.267*T*(.28+.72*k)*(.27+1.08*g(6)))*(j?.45:W?1.23:1),M=j?.064+.114*g(7):.124+B*.78+g(7)*.144,_=M*(.6+.58*g(12)),C=j?12:y<3?l*(.75+.25*g(8)):y<10?13.5+7*g(8):8+6*g(8)}else if(y<7&&g(9)<R*(.64+.65*k))L=g(4)<.143?"twig":"leaf",M=L==="twig"?.12+.216*g(5):.055+.079*g(5),_=M*(.78+.21*g(6)),B=M,C=8+6*g(7);else if(y<6&&g(10)<(.104+S*.468)*(1-T*.85)*(.09+1.3*k))L="gravel",M=.023+.106*g(4)**2,_=M*(.48+.38*g(5)),B=M*(.49+.53*g(6)),C=8+5*g(7);else continue;if(C<=i)continue;let G=e.level(b,x);if(G===null||!(G>.35))continue;let z=(.76+g(0)*.435+.081*k)*(1-.21*R);a.push({kind:L,...gt([b,x,G],g(11)*Math.PI*2,[M,_,B],z),range:C})}if(i)return a;for(let[p,h,y]of e.stems){if(p<s||p>=s+Ie||h<c||h>=c+Ie)continue;let g=Or(p,h),b=e.level(p,h);if(g<0||f[g*4+3]<65||d[g]&Pt||b===null||!(b>.35))continue;let x=Math.round(p*10),w=Math.round(h*10),T=nn(x,w,0)*Math.PI*2,R=3+Math.floor(nn(x,w,33)*3);for(let S=0;S<R;S++){let k=j=>nn(x,w,S*8+j),I=T+S*2.39996+k(1)*.72,L=y+.24+k(2)*.78,M=p+L*Math.cos(I),_=h+L*Math.sin(I),B=Or(M,_),C=e.level(M,_);if(B<0||d[B]&Pt||C===null||Math.abs(C-b)>.16)continue;let G=!0;for(let j=1;j<6;j++){let W=j/6,re=p+(M-p)*W,Z=h+(_-h)*W,V=e.level(re,Z);if(V===null||Math.abs(V-b-(C-b)*W)>.025||d[Or(re,Z)]&Pt){G=!1;break}}if(!G)continue;let z=Math.atan2(C-b,L);a.push({kind:"root",...gt([p,h,b],I,[L,.57+k(3)*.62,.65+k(4)*.39],.91+.28*k(5),z),range:14})}}return a}var wl={post:()=>Gn(!0),postFar:()=>Gn(!1),pole:()=>Wn(!0),poleFar:()=>Wn(!1),portal:()=>jn(!0),portalFar:()=>jn(!1),link:La,cable:Fa,grass:()=>on(!0),head:()=>on(!0,!0),meadow:()=>on(!1),herb:Ns,gravel:Ws,leaf:qs,twig:Os,root:Gs,lamp:Da,lyceum:()=>On(!0),lyceumFar:()=>On(!1)},cn=`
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
`,Hs=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${E.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${E.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,Xs=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${E.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${E.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,an=11,pi=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(an*16);allocated=0;cursor=0;constructor(t,o){this.gl=t;let n=t.createBuffer(),r=t.createBuffer(),i=t.createVertexArray();if(!n||!r||!i)throw t.deleteBuffer(n),t.deleteBuffer(r),t.deleteVertexArray(i),new Error("Unable to allocate square meshes");this.shape=n,this.copies=r,this.vao=i;let a=o.data;this.vertices=a.length/kt,t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW);function s(c,l,f,u=!1){t.enableVertexAttribArray(c),t.vertexAttribPointer(c,l,t.FLOAT,!1,(u?an:kt)*4,f*4),u&&t.vertexAttribDivisor(c,1)}s(0,3,0),s(1,3,3),s(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,r),s(3,4,0,!0),s(4,4,4,!0),s(5,3,8,!0),t.bindVertexArray(null)}emit(t,o){if(this.cursor===this.buffer.length){let i=new Float32Array(this.cursor*2);i.set(this.buffer),this.buffer=i}let n=this.buffer,r=this.cursor;n[r]=t.point[0],n[r+1]=t.point[1],n[r+2]=t.point[2],n[r+3]=t.tint,n[r+4]=Math.cos(t.yaw),n[r+5]=Math.sin(t.yaw),n[r+6]=Math.cos(t.pitch),n[r+7]=Math.sin(t.pitch),n[r+8]=t.size[0]*o,n[r+9]=t.size[1]*o,n[r+10]=t.size[2]*o,this.cursor+=an}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/an),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},sn=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,o,n,r,i){this.gl=t,this.site={level:o.level,stems:o.stems},this.field=n,this.fixtures=r,this.compact=i}push(t,o,n=1){let r=this.streams.get(t);r||(r=new pi(this.gl,wl[t]()),this.streams.set(t,r)),r.emit(o,n)}detailed(t,o,n){let r=o<n*(this.near.has(t)?1.09:.93);return r?this.near.add(t):this.near.delete(t),r}ground(t){let[o,n,r]=t.eye,i=this.compact?fo.compact:fo.desktop,[a,s,c,l]=qr;for(let[u,d]of this.tiles)((d.u-o)**2+(d.v-n)**2>(i+16)**2||r>i+30)&&this.tiles.delete(u);if(o<a-i||n<s-i||o>a+c+i||n>s+l+i||r>i+24)return;let f=Ie*.71;for(let u=Math.floor((o-i)/Ie);u<=Math.floor((o+i)/Ie);u++)for(let d=Math.floor((n-i)/Ie);d<=Math.floor((n+i)/Ie);d++){let m=(u+.5)*Ie,p=(d+.5)*Ie;if(m<a-f||p<s-f||m>a+c+f||p>s+l+f||(m-o)**2+(p-n)**2>(i+f)**2)continue;let h=this.site.level(m,p);if(h===null||!t.visible(m,p,h,f+2))continue;let y=u+d*1024,g=Math.hypot(m-o,p-n)-f,b=g>=21?21:g>=14?14:0,x=this.tiles.get(y);(!x||x.floor>b||x.floor<b&&g>b+Ie)&&(x={u:m,v:p,floor:b,items:js(this.site,this.field,u,d,this.compact,b)},this.tiles.set(y,x));for(let w=0;w<x.items.length;w++){let T=x.items[w],R=T.point[0],S=T.point[1],k=T.point[2],I=(R-o)**2+(S-n)**2+(k-r)**2;if(I>=T.range*T.range)continue;let L=T.kind==="grass"||T.kind==="head",M=Math.sqrt(I),_=t.pixelsPerMetreAtOne*(L?T.size[2]:T.size[0])/M,B=Math.min(1,(1-M/T.range)*4.5,(_-2.25)*.5);if(B<.02||_*B<.66)continue;let C=T.kind==="root"?T.size[0]+.33:Math.max(T.size[0],T.size[1],1.4*T.size[2]);if(!t.visible(R,S,k,C))continue;let G=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*T.size[2]/10),z=L&&!this.detailed(T,M,G)?"meadow":T.kind;this.push(z,T,B)}}}cast(t=!0){let{posts:o,pole:n,portal:r,spans:i,lamp:a}=this.fixtures;this.push("poleFar",n),a&&this.push("lamp",a),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",r);for(let s of o)this.push("postFar",s);if(t)for(let s of i)for(let c of s.line)this.push("cable",c);return this.flush()}draw(t){let{posts:o,spans:n,pole:r,portal:i}=this.fixtures,[a,s,c]=t.eye,l=(p,h,y,g)=>{let[b,x,w]=p.point;if(!t.visible(b,x,w+g*.8,g))return;let T=Math.hypot(b-a,x-s,w-c);if(T>205)return;let R=Math.min(this.compact?31:48,g*t.pixelsPerMetreAtOne/10);this.push(this.detailed(p,T,R)?h:y,p)};l(r,"pole","poleFar",3.65),this.fixtures.lamp&&l(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&l(this.fixtures.opposite,"lamp","lamp",2.45);let f=this.fixtures.door,[u,d,m]=f.point;t.visible(u,d,m+7,19)&&Math.hypot(u-a,d-s)<148&&this.push(Math.hypot(u-a,d-s)<88?"lyceum":"lyceumFar",f),l(i,"portal","portalFar",3.2);for(let p of o)l(p,"post","postFar",.65);for(let p of n){let[h,y,g]=p.centre;if(!t.visible(h,y,g,2.4))continue;let b=Math.hypot(h-a,y-s,g-c);if(b>105)continue;let x=this.detailed(p,b,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let w of x?p.links:p.line)this.push(x?"link":"cable",w)}return this.ground(t),this.flush()}flush(){let t=0;for(let o of this.streams.values())t+=o.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};var Ks={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},pt=`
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
`,ln=`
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
`,un=`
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
`,Zs=`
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
`,hi=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,vl=un+`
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
}`,Tl=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,bi=`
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
${Zs}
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

${_s}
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
`,Ml=`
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
}`,El=`
#ifdef BAKED
${ca}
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
}`,Ys=`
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
}`,Al=`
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
}`,$s={vertex:`${pt+ln+un}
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
 }`,fragment:`${pt}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function Js(e){let t=`#define DETAIL
#define GARDEN
`+(e?`#define COARSE
`:"");return{vertex:t+pt+ln+un+hi+Bs,fragment:t+pt+bi+Vs}}function Qs(e,t=!1){let o=(e?`#define DETAIL
`:"")+(t?`#define DATED
#define FIXTURE
#define BAKED
`:"");return{vertex:pt+cn+Hs+`
    void main(){
      prepareDetail();
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      gl_Position=clip*vec4(p-eye,1.);
    }`,fragment:o+pt+bi+Xs+`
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
    }`}}function ec(e,t,o=!1,n=!1,r=!1,i=!1,a=!1,s=!1){let c=a&&(e==="land"||e==="meadow"),l=(s?`#define BAKED
`:"")+(c?`#define SOBORNAYA
`:"")+(r?`#define DETAIL
`:"")+(i?`#define GARDEN
`:"")+(o?`#define DATED
`:"")+(n?`#define COARSE
`:"");if(e==="mirror")return{...$s,vertex:l+$s.vertex};let f={masonry:Ml,land:El,grove:Ys,meadow:Ys,water:Al,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:l+pt+ln+hi+(e==="sky"?Tl:vl),fragment:l+pt+bi+(c?e==="land"?Cs:di:"")+(t&&e==="land"?`
#define SHARED_MIP
`:"")+f[e]}}function tc(e,t=!1){return{vertex:`#define DATED
`+(t?`#define BAKED
`:"")+pt+ln+un+hi+Zs+`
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
`,fragment:pt+`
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
`}}var kl=["surfaceMap","reliefMap","botanyMap","gardenMap"],gi=se.length+1;function yi(e,t){kl.forEach((o,n)=>e.uniform1i(e.getUniformLocation(t,o),gi+n))}function rc(e,t,o,n,r){if(o.selection!==t.selection||t.year!==1911)throw new Error("Сад относится к другому выпуску.");let i=n(e.createVertexArray(),V=>e.deleteVertexArray(V));e.bindVertexArray(i);let a=(V,J)=>{let ne=n(e.createBuffer(),te=>e.deleteBuffer(te));return e.bindBuffer(V,ne),e.bufferData(V,J,e.STATIC_DRAW),ne},{mesh:s}=o;a(e.ELEMENT_ARRAY_BUFFER,s.indices);function c(V,J,ne,te,Le){a(e.ARRAY_BUFFER,J),e.enableVertexAttribArray(V),e.vertexAttribPointer(V,ne,te,Le,0,0)}c(0,s.xyz,3,e.FLOAT,!1),c(1,s.normals,4,e.BYTE,!1),c(2,s.paint,4,e.UNSIGNED_BYTE,!0),c(3,s.uv,2,e.UNSIGNED_SHORT,!0);let l=t.heights.district?s.instances.slice():s.instances,f=t.heights.district?Vn(structuredClone(o.draws),l,t.heights):o.draws,u=a(e.ARRAY_BUFFER,l);for(let V of[4,5])e.enableVertexAttribArray(V),e.vertexAttribDivisor(V,1);let d=n(Tt(e,"garden",Js(r)),V=>e.deleteProgram(V));e.useProgram(d);let m=V=>e.getUniformLocation(d,V);yi(e,d),e.uniform1i(m("mineralTex"),se.indexOf("mineral")),e.uniform3fv(m("sun"),t.sun);let p=m("clip"),h=m("eye"),y=m("time"),g=V=>f.filter(J=>J.pass===V&&J.actor===void 0),b=f.filter(V=>V.actor!==void 0),x=[...g("masonry"),...g("grove"),...g("meadow")],w=m("actor"),T=m("visitorOrigin"),R=m("motion"),S=m("casting"),k=m("leftLeg"),I=m("rightLeg"),L=n(e.createFramebuffer(),V=>e.deleteFramebuffer(V)),M=n(e.createTexture(),V=>e.deleteTexture(V)),_=se.indexOf("reflection"),B=r?256:512,C=B/2;e.activeTexture(e.TEXTURE0+_),e.bindTexture(e.TEXTURE_2D,M),e.texStorage2D(e.TEXTURE_2D,1,e.R8,B,B);for(let V of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,V,e.LINEAR);for(let V of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,V,e.CLAMP_TO_EDGE);e.bindFramebuffer(e.FRAMEBUFFER,L),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,M,0);let G=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!G)throw new Error("Не удалось подготовить тени прохожих.");let z=[],j=new Float32Array(tn*4);function W(V,J){e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,u),e.disable(e.CULL_FACE),e.useProgram(d),e.uniformMatrix4fv(p,!1,V.clip),e.uniform3fv(h,V.eye),e.uniform1f(y,J)}function re(V){e.vertexAttribPointer(4,4,e.FLOAT,!1,32,V.offset*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,V.offset*32+16),e.drawElementsInstanced(e.TRIANGLES,V.length,e.UNSIGNED_INT,V.start*4,V.count)}function Z(V,J){e.uniform1i(w,V.actor),e.uniform4fv(T,J.origin),e.uniform4fv(R,J.motion),e.uniform4fv(k,J.left),e.uniform4fv(I,J.right),re(V)}return{shadows(V,J){z.length=0,j.fill(-1e4);for(let ne of b){let te=ne.actor,Le=zs(te,J,t.heights),[nt,Mt,Ae]=Le.origin,et=Math.hypot(V.eye[0]-nt,V.eye[2]-Ae);et>92||et<.38||!$t([nt-1,Mt-.2,Ae-4.1,nt+1,Mt+2,Ae+.8],V)||(j.set([nt,Ae,.5*(te%2),.5*(te>>1)],te*4),z.push({draw:ne,pose:Le}))}if(!z.length)return 0;W(V,J),e.uniform1i(S,1),e.bindFramebuffer(e.FRAMEBUFFER,L),e.disable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.clearColor(0,0,0,0);for(let{draw:ne,pose:te}of z){let Le=ne.actor;e.viewport(C*(Le%2),C*(Le>>1),C,C),Z(ne,te)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),z.length},land(V,J){e.uniform4fv(V,j),e.uniform1i(J,_),e.activeTexture(e.TEXTURE0+_),e.bindTexture(e.TEXTURE_2D,M)},render(V,J){W(V,J),e.uniform1i(S,0);for(let{draw:te,pose:Le}of z)Z(te,Le);let ne=z.length;for(let te of x)$t(te.box,V)&&(te.fade&&Yt(te.box,V.eye)>te.fade*te.fade||(re(te),ne++));return ne}}}function oc(e,t,o,n,r){let i=Tt(e,"тени на площади",{vertex:`precision highp float;
`+cn+`
    uniform vec3 sun;
    uniform vec4 lightRect;
    void main(){
      vec3 p=mounted();
      float rise=max(0.,p.z-anchor.z);
      vec2 at=vec2(p.x,-p.y)-sun.xz*rise/max(.1,sun.y);
      gl_Position=vec4((at-lightRect.xy)*2./lightRect.zw-1.,0.,1.);
    }`,fragment:`precision highp float;
     out vec4 colour;
     void main(){colour=vec4(0.,0.,0.,.16);}`}),a=e.createFramebuffer();try{if(!a)throw new Error("Не хватило памяти для освещения.");if(e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить тени на площади.");e.viewport(0,0,n.width,n.height),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.colorMask(!1,!1,!1,!0),e.useProgram(i),e.uniform3fv(e.getUniformLocation(i,"sun"),t.sun),e.uniform4fv(e.getUniformLocation(i,"lightRect"),t.lightRect),r.cast(!1)}finally{e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(a),e.useProgram(null),e.deleteProgram(i)}e.activeTexture(e.TEXTURE0+se.indexOf("landlight")),e.bindTexture(e.TEXTURE_2D,o),e.generateMipmap(e.TEXTURE_2D)}function Rl(e,t,o){let n=o>>1,r=(n+1)%3,i=(n+2)%3,a=e.box;return(o%2?t[n]-a[n]:a[n+3]-t[n])>=Math.max(.09,a[r]-t[r],t[r]-a[r+3],a[i]-t[i],t[i]-a[i+3])}function nc(e,t,o,n,r,i){let a=t.probe;if(!a)return;let s=r?128:192,c=r?1536:2048,l=e.createFramebuffer(),f=e.createRenderbuffer(),u=[];function d(h){let y=Tt(e,h?"солнечный свет":"отражения",tc(h,Ce(t.year)));u.push(y),e.useProgram(y);let g=b=>e.getUniformLocation(y,b);for(let b of["herbs","grove","cover"]){let x=se.indexOf(b);e.activeTexture(e.TEXTURE0+x),e.bindTexture(e.TEXTURE_2D,o[x]),e.uniform1i(g(`${b}Tex`),x)}return e.uniform3fv(g("sun"),t.sun),e.uniform4fv(g("covering"),n),g}function m(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let p=t.draws.filter(h=>h.pass==="masonry"||h.pass==="land"||h.pass==="grove");try{if(!l||!f)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,l),d(!0);let h=e.TEXTURE_2D,y=o[se.indexOf("walls")];e.activeTexture(e.TEXTURE0+se.indexOf("walls")),e.bindTexture(h,y),e.texStorage2D(h,1,e.DEPTH_COMPONENT24,c,c),e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let S of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(h,S,e.CLAMP_TO_EDGE);for(let S of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(h,S,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,h,y,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),m(),e.viewport(0,0,c,c),e.clear(e.DEPTH_BUFFER_BIT);for(let S of p){let k=S.box;if(t.heights.district){if(S.pass==="land")continue;let[I,L,M,_]=t.bounds;if(k[3]<I-86||k[0]>M+86||k[5]<L-86||k[2]>_+86)continue}else if(k[3]<557||k[0]>1016||k[5]<0||k[2]>610)continue;i(S)}let g=d(!1);e.uniform3fv(g("eye"),a);let b=g("face"),x=g("terrain"),w=e.TEXTURE_CUBE_MAP,T=o[se.indexOf("reflection")];e.activeTexture(e.TEXTURE0+se.indexOf("reflection")),e.bindTexture(w,T),e.texStorage2D(w,1+Math.floor(Math.log2(s)),e.RGBA8,s,s),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let S of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(w,S,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,f),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,s,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,f),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,s,s);let R=p.filter(S=>!S.omitFromProbe&&Yt(S.box,a)<240**2);for(let S=0;S<6;S++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+S,T,0),m(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(b,S);for(let k of R)Rl(k,a,S)&&(e.uniform1i(x,+(k.pass==="land")),i(k))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(w)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(l),e.deleteRenderbuffer(f);for(let h of u)e.deleteProgram(h)}}function xi(e){let t=null,o=0;function n(){t&&e.deleteSync(t),t=null}function r(){if(n(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!t)throw new Error("Сбой синхронизации WebGL 2.");o=performance.now(),e.flush()}function i(){if(!t)return!0;let s=e.clientWaitSync(t,0,0);if(s===e.TIMEOUT_EXPIRED&&performance.now()-o<15e3)return!1;if(n(),s!==e.ALREADY_SIGNALED&&s!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}async function a(s){let c=t;for(;t===c&&!i();)await rr(s),s.throwIfAborted()}return{mark:r,clear:n,available:i,waitForFrame:a}}var fn=class{#e=0;#t=0;#r=0;#o=0;#n=0;#i=0;get factor(){return[1,.875,.75,.65625,.5625][this.#e]}reset(){this.#o=this.#t=this.#r=this.#i=0}frame(t,o){let n=1e3/o,r=t-this.#o;if((n!==this.#n||r<=0||r>500)&&this.reset(),this.#n=n,this.#o&&(this.#r+=Math.min(r,4*n),++this.#t>=Math.ceil(o*.65))){let i=this.#r/this.#t/n;i>1.31&&(this.#e=Math.min(4,this.#e+1)),this.#i=i<1.09?this.#i+1:0,this.#i>=6&&(this.#e=Math.max(0,this.#e-1),this.#i=0),this.#t=this.#r=0}this.#o=t}};function ic(e,{instances:t,indices:o,xyz:n,normals:r}){let i=[];if(![0,0,0,0,1,1,1].every((s,c)=>t[c]===s))return i;let a=e.barriers.flatMap(s=>"points"in s&&(s.id===e.place?.landmark?.id||s.id===e.place?.belfry?.id)?[s.points]:[]);for(let s of e.draws){if(s.cull!=="back")continue;let[c,l,f,u,d,m]=s.box;if(!(d-l<8||Math.hypot(u-c,m-f)<12||!a.some(p=>Ne(p,(c+u)/2,(f+m)/2,!0)>0)))for(let p=s.start;p+6<=s.start+s.length;p+=3){let h=3*o[p],y=3*o[p+1],g=n[h],b=n[h+2],x=n[h+1],w=n[y],T=n[y+2],R=n[y+1];if(x-R<8)continue;let S=Math.hypot(w-g,T-b);if(S<12)continue;let k=(_,B,C,G)=>{let z=o[p+_];return r[4*z+3]===1&&n[3*z]===B&&n[3*z+1]===C&&n[3*z+2]===G};if(!k(0,g,x,b)||!k(1,w,R,T)||!k(2,g,R,b)||!k(3,w,R,T)||!k(4,g,x,b)||!k(5,w,x,T))continue;let I=.1,L=(w-g)*I/S,M=(T-b)*I/S;i.push([g+L,b+M,w-L,T-M,R+I,x-I])}}return i}function ac(e,t,o){return o.length?t.concat(o.filter(([n,r,i,a])=>(e[0]-n)*(a-r)>(e[2]-r)*(i-n))):t}var Sl={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function cc(e){let t={...Sl};matchMedia("(pointer:coarse)").matches&&(t.powerPreference="low-power"),navigator.vendor?.startsWith("Apple")&&(t.preserveDrawingBuffer=!0);let o=e.getContext("webgl2",t);if(!o)throw new fe("WEBGL2","capabilities");if(o.getParameter(o.MAX_TEXTURE_SIZE)<4096)throw new fe("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);let n=o.getExtension("WEBGL_debug_renderer_info"),r=!!(n&&/swiftshader|llvmpipe|software rasterizer/i.test(o.getParameter(n.UNMASKED_RENDERER_WEBGL))),i=o.getExtension("WEBGL_multi_draw"),a=r?null:o.getExtension("EXT_texture_filter_anisotropic"),s=a&&{name:a.TEXTURE_MAX_ANISOTROPY_EXT,value:Math.min(4,o.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT))};return{canvas:e,gl:o,slow:r,multi:i,aniso:s}}function sc(e){let[t,o,n,r,i]=e;return[t-n/2,o-n/2,1/(r*n),1/(i*n)]}function lc(e,t,o=new Map,n){let{gl:r,canvas:i,slow:a,multi:s,aniso:c}=e,{mesh:l,images:f,scene:u,square:d}=t,m=!!u.probe,p=m&&Ce(u.year),h=matchMedia("(pointer:coarse)").matches,y=[],g=xi(r);y.push(g.clear);function b(){for(let z of y.splice(0).reverse())z()}function x(z,j,W=y){if(!z)throw new Error("Не хватило графической памяти для квартала.");return W.push(()=>j(z)),z}function w(z,j){let W=x(r.createBuffer(),re=>r.deleteBuffer(re));return r.bindBuffer(z,W),r.bufferData(z,j,r.STATIC_DRAW),W}try{let j=function(v,F,N,O,Y){w(r.ARRAY_BUFFER,F),r.enableVertexAttribArray(v),r.vertexAttribPointer(v,N,O,Y,0,0)},J=function(v){if(v.offset!==V){V=v.offset;for(let F=0;F<re;F++)r.vertexAttribPointer(F+4,4,r.FLOAT,!1,Z,V*Z+F*16)}},ne=function(v){J(v),r.drawElementsInstanced(r.TRIANGLES,v.length,r.UNSIGNED_INT,4*v.start,v.count)},Mt=function(v,F){let N=v[F],O=F+1;if(s){for(;O<v.length&&v[O].offset===N.offset&&v[O].cull===N.cull;)O++;if(O>F+1){J(N);for(let Y=F;Y<O;Y++){let $=v[Y];te[Y-F]=$.length,Le[Y-F]=4*$.start,nt[Y-F]=$.count}return s.multiDrawElementsInstancedWEBGL(r.TRIANGLES,te,0,r.UNSIGNED_INT,Le,0,nt,0,O-F),O}}return ne(N),O},ke=function(v){if(!We)return;let F=$=>r.getUniformLocation(v,$);r.useProgram(v),r.uniform3fv(F("sun"),u.sun),r.uniform4fv(F("lightRect"),u.lightRect),r.uniform1i(F("landlightTex"),se.indexOf("landlight")),r.uniform1i(F("wallsTex"),se.indexOf("walls"));let N=F("eye"),O=F("clip"),Y=[0,0,0,0,0,0];return $=>(r.useProgram(v),r.disable(r.CULL_FACE),r.uniform3fv(N,$.eye),r.uniformMatrix4fv(O,!1,$.clip),We.draw({eye:[$.eye[0],-$.eye[2],$.eye[1]],pixelsPerMetreAtOne:r.drawingBufferHeight/(2*hr),visible(de,Q,ee,ie){return Y[0]=de-ie,Y[1]=ee-ie,Y[2]=-Q-ie,Y[3]=de+ie,Y[4]=ee+ie,Y[5]=-Q+ie,$t(Y,$)}}))},Ar=function(v,F,N){let O=Q=>r.deleteProgram(Q),Y=(Q,ee)=>{if(!N)return()=>x(Tt(r,Q,ee),O);let ie=x(r.createProgram(),O,N);return fi(r,ie,Q,ee)},$=["mirror",...Pr].map(Q=>({pass:Q,ready:Y(Q,ec(Q,a,m,h,v,F,!!Vt,p))})),de=We&&Y("square",Qs(v,m));return()=>({steps:$.map(({pass:ee,ready:ie})=>{let H=ie(),oe=st=>r.getUniformLocation(H,st);return r.useProgram(H),se.forEach((st,be)=>{r.uniform1i(oe(`${st}Tex`),be)}),r.uniform1i(oe("mirrorTex"),se.length),Vt&&r.uniform1i(oe("squareMap"),se.length),v&&yi(r,H),r.uniform3fv(oe("sun"),u.sun),r.uniform4fv(oe("lightRect"),u.lightRect),r.uniform4fv(oe("covering"),sc(u.cover)),{pass:ee,program:H,hasMirror:oe("hasMirror"),clip:oe("clip"),eye:oe("eye"),forward:oe("forwardAxis"),up:oe("upAxis"),right:oe("rightAxis"),time:oe("time"),soot:oe("soot"),regions:oe("visitorTile[0]"),silhouettes:oe("silhouettes")}}),drawSquare:de&&ke(de())})},at=function(v,F){let N=v.maps.map(($,de)=>{let Q=de===v.maps.length-1,ee=Q?se.indexOf("clouds"):gi+de,ie=x(r.createTexture(),oe=>r.deleteTexture(oe),F);r.activeTexture(r.TEXTURE0+ee);let H=r.TEXTURE_2D;return r.bindTexture(H,ie),r.texImage2D(H,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,$),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(H,r.TEXTURE_WRAP_S,Q?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(H,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.generateMipmap(H),c&&de<2&&r.texParameterf(H,c.name,c.value),{unit:ee,texture:ie}}),O=v.garden,Y=Ar(!0,!!O,F);return()=>{let $=O&&rc(r,u,O,x,h),de=O?.skip,Q=de?u.draws.filter(ee=>!de.has(ee.offset)||ee.pass!=="masonry"&&ee.pass!=="grove"):u.draws;return{textures:N,draws:Q,drawGarden:$,post:Ls(r,x,h),...Y()}}},je=function(){it=!1,tt=void 0,r.bindFramebuffer(r.FRAMEBUFFER,null);for(let v of y.splice(nr).reverse())v();r.getError()},ir=function(v){let F=v();Ut(),tt=F,it=!0},Ut=function(){r.finish();let v=r.getError();if(v!==r.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${v}.`)},Rr=function(v,F){let N=ba(v,i.width/i.height),O=it?tt:void 0,Y=O?.steps??po,$=O?.post.prepare()??null,de=ga(O?.draws??u.draws,N,ac(N.eye,ar,ho)),Q=de.mirror.length>0;r.disable(r.CULL_FACE);let ee=!1;for(let[H,oe]of Ae.entries())r.activeTexture(r.TEXTURE0+H),r.bindTexture(m&&se[H]==="reflection"?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,oe);r.activeTexture(r.TEXTURE0+se.length),r.bindTexture(r.TEXTURE_2D,De),O?.textures.forEach(({texture:H,unit:oe})=>{r.activeTexture(r.TEXTURE0+oe),r.bindTexture(r.TEXTURE_2D,H)});let ie=O?.drawGarden?.shadows(N,F)??0;r.bindVertexArray(z),r.bindBuffer(r.ARRAY_BUFFER,W),V=-1;for(let H of Y){H.pass==="mirror"&&Q&&(r.bindFramebuffer(r.FRAMEBUFFER,et),r.viewport(0,0,Kt.width,Kt.height),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT)),H.pass===Pr[0]&&(r.bindFramebuffer(r.FRAMEBUFFER,$),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT));let oe=de[H.pass];if(!oe.length)continue;Vt&&(H.pass==="land"||H.pass==="meadow"||H.pass==="water")&&(r.activeTexture(r.TEXTURE0+se.length),r.bindTexture(r.TEXTURE_2D,H.pass==="water"?De:Vt)),r.useProgram(H.program),H.pass==="land"&&O?.drawGarden?.land(H.regions,H.silhouettes),H.hasMirror&&r.uniform1i(H.hasMirror,Number(Q)),r.uniform3fv(H.eye,N.eye),r.uniformMatrix4fv(H.clip,!1,N.clip),r.uniform3fv(H.forward,N.forward),r.uniform3fv(H.up,N.up),r.uniform3fv(H.right,N.right),r.uniform1f(H.time,F);let st=-1;for(let be=0;be<oe.length;){let ht=oe[be];H.soot&&st!==(ht.soot??0)&&(st=ht.soot??0,r.uniform1f(H.soot,st));let Et=ht.cull==="back";ee!==Et&&(Et?r.enable(r.CULL_FACE):r.disable(r.CULL_FACE),ee=Et),be=Mt(oe,be),ie++}}return O?.drawGarden&&(ie+=O.drawGarden.render(N,F)),ie+=(O?.drawSquare??xe)?.(N)??0,O&&(O.post.draw(N,u.sun),ie++),g.mark(),ie};var T=j,R=J,S=ne,k=Mt,I=ke,L=Ar,M=at,_=je,B=ir,C=Ut,G=Rr;let z=x(r.createVertexArray(),v=>r.deleteVertexArray(v));r.bindVertexArray(z),w(r.ELEMENT_ARRAY_BUFFER,l.indices),j(0,l.xyz,3,r.FLOAT,!1),j(1,l.normals,4,r.BYTE,!1),j(2,l.paint,4,r.UNSIGNED_BYTE,!0),j(3,l.uv,2,r.UNSIGNED_SHORT,!0);let W=w(r.ARRAY_BUFFER,l.instances),re=m&&!p?4:2,Z=re*16,V=-1;for(let v=4;v<4+re;v++)r.enableVertexAttribArray(v),r.vertexAttribDivisor(v,1);r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1);let te=new Int32Array(u.draws.length),Le=new Int32Array(u.draws.length),nt=new Int32Array(u.draws.length),Ae=se.map((v,F)=>{let N=Ks[v],O=!Nt(v),Y=O?o.get(v):void 0,$=Y?.texture??r.createTexture();if(!$)throw new Error("Не хватило памяти для материалов квартала.");let de=Y??{texture:$,users:0};if(O&&!Y&&o.set(v,de),de.users++,y.push(()=>{--de.users===0&&(O&&o.delete(v),r.deleteTexture($))}),Y||m&&(v==="reflection"||v==="walls"))return $;let Q=f[v];if(!Q)throw new Error("Пропущен материал квартала.");let ee=r.TEXTURE_2D;return r.activeTexture(r.TEXTURE0+F),r.bindTexture(ee,$),v==="walls"?r.texImage2D(ee,0,r.RG8,r.RG,r.UNSIGNED_BYTE,Q):r.texImage2D(ee,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,Q),r.texParameteri(ee,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(ee,r.TEXTURE_MIN_FILTER,N.mips?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(ee,r.TEXTURE_WRAP_S,N.repeat||v==="clouds"||v==="reflection"?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(ee,r.TEXTURE_WRAP_T,N.repeat?r.REPEAT:r.CLAMP_TO_EDGE),N.mips&&!(d&&v==="landlight")&&r.generateMipmap(ee),c&&(v==="soil"||v==="grass")&&r.texParameterf(ee,c.name,c.value),$}),et=x(r.createFramebuffer(),v=>r.deleteFramebuffer(v)),De=x(r.createTexture(),v=>r.deleteTexture(v)),Er=x(r.createRenderbuffer(),v=>r.deleteRenderbuffer(v));r.bindFramebuffer(r.FRAMEBUFFER,et),r.activeTexture(r.TEXTURE0+se.length),r.bindTexture(r.TEXTURE_2D,De),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,Kt.width,Kt.height);for(let v of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,v,r.CLAMP_TO_EDGE);for(let v of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,v,r.LINEAR);if(r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,De,0),r.bindRenderbuffer(r.RENDERBUFFER,Er),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,Kt.width,Kt.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,Er),r.bindRenderbuffer(r.RENDERBUFFER,null),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");r.bindFramebuffer(r.FRAMEBUFFER,null);let Vt=d&&x(Us(r,d.field,u.paving),v=>r.deleteTexture(v)),We=d&&x(new sn(r,d.terrain,d.field,d.fixtures,h),v=>v.dispose()),{steps:po,drawSquare:xe}=Ar(!1,!1)();We&&oc(r,u,Ae[se.indexOf("landlight")],f.landlight,We);let nr=y.length,tt,it=!1;async function kr(v,F){if(tt)return;let N=[];try{let O=at(v,F?N:void 0);if(F){let Y=xi(r);try{Y.mark(),await Y.waitForFrame(F),F.throwIfAborted()}finally{Y.clear()}y.push(...N),N.length=0}ir(O)}catch(O){throw F?.aborted||je(),O}finally{for(let O of N.reverse())O()}}r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.disable(r.CULL_FACE),r.cullFace(r.BACK),r.frontFace(r.CCW),r.disable(r.BLEND),r.clearColor(0,0,0,0),m&&(r.bindVertexArray(z),r.bindBuffer(r.ARRAY_BUFFER,W),nc(r,u,Ae,sc(u.cover),h,ne));let ar=u.barriers.flatMap(v=>"points"in v&&v.opaque?v.opaque:[]),ho=d?ic(u,l):[];return n&&ir(at(n)),{render:Rr,dispose:b,finish:Ut,available:g.available,waitForFrame:g.waitForFrame,install:kr,detailed:()=>!!tt,discardDetail:je,setQuality(v){it=v&&!!tt}}}catch(z){throw b(),z}}function vi(e){e.draw.dispose(),e.cover.close()}function _t(e,t){let o=wa(e,t);if(o.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:o.world,message:o.kind==="moved"?Es(o.reason,o.world):""}}function Pl(e,t,o,n,r){if(o&&o.world!==n.world)return{..._t(e,o),restored:!0};let i=_t(e,Do(r)).world;if(o){if(_o(o,i))return{world:new Kr(e,{...o,deck:o.support===lr}),message:"",restored:!0};if(t?.previous){let{heights:a,bounds:s,barriers:c}=t.previous;if(_o(o,{year:e.year,ground:new Lt(a,s,c)}))return{..._t(e,o),restored:!0}}if(t&&_o(o,{year:e.year,ground:new Lt(e.heights,e.bounds,t.surveyed)}))return{..._t(e,o),restored:!0}}return{world:i,message:o?"Сохранённая позиция недоступна. Вы у начала маршрута.":"",restored:!1}}function uc(e,t){let o=new Map,n=new Ko,{canvas:r,slow:i}=e;async function a(s,c,l,f){let u=await Ms(t,s,c,l,m=>o.has(m),n),d;try{c.throwIfAborted();let{world:m,message:p,restored:h}=f(u.scene,u.square);l(87);try{d=lc(e,u,o)}catch(y){throw He(y,"RENDER","gpu")}return{visit:{world:m,draw:d,scene:u.scene,cover:vs(u),slow:i},message:p,restored:h}}catch(m){d?.dispose();for(let p of Object.values(u.images))p.close();throw m}}return{initial(s,c,l){return a(s?.year??At,c,l,(f,u)=>Pl(f,u,s,t,r.clientWidth/r.clientHeight))},change(s,c,l,f){return a(s,l,f,u=>_t(u,c))}}}var fc=["ultra-surface.webp","ultra-nrm.webp"],dc=["ultra-botany.webp","ultra-light.webp"],mc="ultra-garden.bin.gz",Ti="garden.mp3",y2=[...fc,...dc,"ultra-sky.webp",mc,Ti];function Ll(e){D(e.byteLength>=24,"длина файла сада");let t=4+new DataView(e).getUint32(0,!0);D(t>4&&t<256*1024&&t+16<e.byteLength,"таблица сада");let o=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t-4)));D(o&&Array.isArray(o.skip)&&o.skip.length<=128&&o.skip.every(i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0)&&typeof o.selection=="string"&&/^[a-f0-9]{64}$/.test(o.selection)&&Array.isArray(o.draws)&&o.draws.length>0&&o.draws.length<=2048&&o.draws.every(i=>sr(i)&&(!("actor"in i)||typeof i.actor=="number"&&Number.isInteger(i.actor)&&i.actor>=0&&i.actor<tn&&i.count===1)&&(!("fade"in i)||typeof i.fade=="number"&&i.fade>=1&&i.fade<=54)),"группы сада");let n=e.slice(t);return{mesh:cr(n,{draws:o.draws,byteLength:n.byteLength}),skip:new Set(o.skip),draws:o.draws,selection:o.selection}}async function dn(e,t){let o=U[e],n=await Zo(e,o.sha256,o.bytes,t);return yt(n,o,e)}async function pc(e,t){let o=new AbortController,n=AbortSignal.any([t,o.signal]),r=[],i=[...fc,...e===1911?dc:[],"ultra-sky.webp"];async function a(l,f){let u=new Blob([await dn(l,n)],{type:"image/webp"}),d=await createImageBitmap(u,{premultiplyAlpha:l==="ultra-botany.webp"?"premultiply":"none",colorSpaceConversion:"none"}),m=l==="ultra-sky.webp";if(n.aborted||d.width!==(m?4096:2048)||d.height!==(m?1024:2048))throw d.close(),n.throwIfAborted(),new Error("Неверный размер карты детализации.");r[f]=d}let s={maps:r};async function c(){if(e===1911){let l=await dn(mc,n),f=await yr(l,12*1024*1024);n.throwIfAborted(),s.garden=Ll(f)}}try{return await Promise.all([...i.map(a),c()]),n.throwIfAborted(),s}catch(l){throw o.abort(),r.forEach(f=>f.close()),l}}var hc="yaroslavl-walk.graphics.v1";function Fl(){let e=new URLSearchParams(location.search).get("quality");if(e==="ultra"||e==="standard")return e==="ultra";try{let t=localStorage.getItem(hc);if(t)return t==="ultra"}catch{}return!1}function bc(e,t){let o=Fl(),n=!1,r=null;function i(){e.setAttribute("aria-pressed",String(n)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем детальные материалы…":n?"Вернуть обычную графику (U)":"Включить улучшенную графику (U)"}function a(){r?.controller.abort(),r?.frameSettled?.(),r=null,i()}function s(u,d){u.draw.setQuality(d),t.paint(u)}function c(u){n=o=!1;try{u.draw.detailed()&&u.draw.discardDetail(),s(u,!1),u.draw.finish(),t.report("Не удалось включить «Ультра». Обычная графика доступна.")}catch(d){t.failed(d)}i()}async function l(u=t.current(),d=!1){if(a(),!u||!o&&!u.draw.detailed())return;let m={controller:new AbortController};try{if(o&&!u.draw.detailed()){r=m,i();let y=AbortSignal.any([m.controller.signal,AbortSignal.timeout(45e3)]),g=d?new Promise(x=>{m.frameSettled=x}):void 0,b=await pc(u.world.year,y).finally(()=>g);try{if(d&&await rr(y),y.throwIfAborted(),t.current()?.draw!==u.draw)return;await u.draw.install(b,d?y:void 0)}finally{b.maps.forEach(x=>x.close())}}let p=t.current();if(m.controller.signal.aborted||!p||p.draw!==u.draw)return;let h=o;if(s(p,h),d&&(m.confirming=!0,await p.draw.waitForFrame(m.controller.signal)),m.controller.signal.aborted||t.current()?.draw!==u.draw)return;p.draw.finish(),n=h}catch{let p=t.current();!m.controller.signal.aborted&&p&&p.draw===u.draw&&c(p)}finally{r===m&&(r=null),i()}}function f(){if(t.current()){o=!o;try{localStorage.setItem(hc,o?"ultra":"standard")}catch{}l()}}return e.addEventListener("click",f),{toggle:f,active:()=>n,confirming:()=>!!r?.confirming,recover(u){return!n&&!r?.confirming||!u.draw.detailed()||t.current()?.draw!==u.draw?!1:(a(),n=o=!1,u.draw.discardDetail(),i(),t.report("Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой."),!0)},reset(u=!1){a(),u&&(o=!1),n=!1,i()},prepare(u){o&&l(u,!0)},enter(){if(r?.frameSettled){r.frameSettled(),r.frameSettled=void 0;return}a(),n=!1,i(),o&&l()}}}var mo=[[775,379],[765,378],[766,366],[753.45,359.15]];var gc=32,or=128;function mn(e){let t=1-e,o=n=>t*t*t*mo[0][n]+3*t*t*e*mo[1][n]+3*t*e*e*mo[2][n]+e*e*e*mo[3][n];return{x:o(0),z:o(1)}}var Bt=[0];for(let e=1;e<=or;e++){let t=mn((e-1)/or),o=mn(e/or);Bt.push(Bt[e-1]+Math.hypot(t.x-o.x,t.z-o.z))}var zl=Bt[or];function Il(e,t,o){let n=Math.max(0,Math.min(1,(e-t)/(o-t)));return n*n*(3-2*n)}function _l(e){let n=Math.max(0,Math.min(21.6,e-.7)),r=21.6-1.4,i=n<1.4?n*n/(2*1.4):n>r?r-(21.6-n)**2/(2*1.4):n-1.4*.5;return zl*i/r}function Mi(e){let t=_l(e),o=1;for(;o<or&&Bt[o]<t;)o++;let n=(t-Bt[o-1])/(Bt[o]-Bt[o-1]),r=(s,c)=>Il(e,s,c),i=-52-47*r(.45,4.72)+50*r(4.72,9.3)+13*r(9.3,13.2)-18*r(13.2,21.8)-151*r(23.1,31.25),a=8.5+5*r(.25,2.1)-23*r(2.1,5.1)+24*r(5.1,9.8)-5*r(9.8,13.4)+27*r(13.4,22.7)-35*r(23,28.5);return{...mn((o-1+n)/or),yaw:Math.atan2(Math.sin(i*Ee),Math.cos(i*Ee)),pitch:a*Ee}}var pn=class{#e=0;advance(t,o){let n=Math.max(0,Math.min(o,Un));if(!n)return!0;this.#e=Math.min(gc,this.#e+n);let r=Mi(this.#e),i=t.pose,a=(r.x-i.x)/(n*zo),s=(r.z-i.z)/(n*zo),c=Math.cos(i.yaw),l=Math.sin(i.yaw);t.step({side:a*c+s*l,straight:a*l-s*c,turn:0,tilt:0},n),t.look(r.yaw-i.yaw,r.pitch-i.pitch);let f=t.pose;return Math.hypot(f.x-r.x,f.z-r.z)<.025&&this.#e<gc}},Bl=Bt.map((e,t)=>mn(t/or));function yc(e,t){return Bl.some(o=>(o.x-e)**2+(o.z-t)**2<.46)}var xc=32,wc={walk:.755,run:1.45};function Vl(e,t){if(t.duration<37.95||t.duration>38.1)throw new Error("Неверная длина звуковой дорожки.");let o=e.createGain();o.gain.value=0,o.connect(e.destination);let n=e.createBufferSource();n.buffer=t,n.loop=!0,n.loopEnd=xc,n.connect(o),n.start();let r=0;return{active(i,a=e.currentTime){o.gain.cancelScheduledValues(a),o.gain.setTargetAtTime(i?.82:0,a,i?.12:.025)},footstep(i,a=e.currentTime){let s=e.createBufferSource(),c=e.createBiquadFilter(),l=e.createGain(),f=e.createStereoPanner(),u=(r*7+1)%11;s.buffer=t,s.playbackRate.value=.93+.121*(r*23%17)/17,f.pan.value=r%2?.115:-.115,c.type="lowpass",c.frequency.value=i?1260:8900,c.Q.value=.36,l.gain.value=(i?.235:.39)*(.87+r*5%9*.026),s.connect(c).connect(f).connect(l).connect(o),s.start(a,xc+.5+u*.5,.435),r++}}}function Ul(e,t,o){let{x:n,z:r}=t.world.pose;if(o&&t.world.year===1911&&yc(n,r))return!1;let[i,a,s]=t.scene.cover;e.drawImage(t.cover,Math.round((n-i)/s),Math.round((r-a)/s),1,1,0,0,1,1);let[c,l]=e.getImageData(0,0,1,1).data;return l>c+2}function vc(e,t){let o,n,r,i=null,a=!1,s=!1,c=0;function l(){e.setAttribute("aria-pressed",String(s)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем звуки сада…":s?"Выключить звук (V)":"Включить звуки прогулки (V)",n?.active(s&&a)}async function f(){if(r||s){r?.abort(),r=void 0,s=!1,l();return}let u=new AbortController;r=u,l();try{if(o??=new AudioContext,await o.resume(),u.signal.throwIfAborted(),!n){let d=AbortSignal.any([u.signal,AbortSignal.timeout(3e4)]),m=await dn(Ti,d),p=await o.decodeAudioData(m);d.throwIfAborted();let h=document.createElement("canvas");h.width=h.height=1,i=h.getContext("2d",{willReadFrequently:!0}),n=Vl(o,p)}s=!0}catch{u.signal.aborted||t("Звук недоступен. Прогулку можно продолжить без звука.")}finally{r===u&&(r=void 0,l())}}return e.addEventListener("click",()=>{f()}),{toggle:f,play(u){a=u,c=0,n?.active(a&&s)},walk(u,d,m,p){!s||!a||!n||d<=0||d>wc[m]||(c+=d/wc[m],!(c<1)&&(c-=1,n.footstep(!!i&&Ul(i,u,p))))}}}var Tc=45e3,Mc="#lyceum-1911",Ec="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function Ge(e,t){e.textContent!==t&&(e.textContent=t),e.hidden=t.length===0}function Cl(e,t,o,n){let r=e.clientWidth||1,i=e.clientHeight||1,a=matchMedia("(pointer:coarse)").matches,s=t?o?512*288:a?1280*720:1920*1080:o||a?1920*1080:2880*1620,c=Math.min(4096/Math.max(r,i),Math.sqrt(s/(r*i)),Math.max(1,devicePixelRatio)*(t?1:1.55)),l=Math.max(1,Math.round(r*c*n)),f=Math.max(1,Math.round(i*c*n));e.width!==l&&(e.width=l),e.height!==f&&(e.height=f)}function Ac(){let e=Ri("yaroslavl-walk"),t=!1,o="capabilities",n=q("#view"),r=q("#details"),i=q("#progress"),a=q("#begin"),s=q("#screen"),c=q("#hint"),l=q("#notice"),f=q("#needle"),u=q("#menu"),d=q("#top"),m=q("#commands"),p=q("#walk"),h=q("#retry"),y=q("#feedback"),g=q("#again"),b=null,x,w,T,R=!1,S=!0,k=!1,I=0,L=0,M="loading",_=0,B=0,C=0,G=-1e4,z=0,j=!1,W=!1,re=!1,Z=null,V="",J=!1,ne=new fn,te=matchMedia("(pointer:coarse)"),Le=0,nt=matchMedia("(prefers-reduced-motion: reduce)"),Mt=q("#tour"),Ae,et=vc(q("#sound"),ke),De=bc(q("#quality"),{current:()=>b?.current,paint:v=>at(v,j&&M==="walking"),failed:je,report:ke});function Er(v){Mt.hidden=v!==1911,Ae=void 0,De.enter()}function Vt(){return M==="walking"&&!r.open&&!xe.dialog.open&&b?b.current.world:null}function We(){!b||!w||(w.save(b.current.world)||Ge(q("#storage"),Ec),k=!1,I=performance.now())}function ke(v,F){clearTimeout(L),T=F,g.hidden=!F,q("#feedback-check").hidden=!F,y.hidden=!v,q("#message").textContent=v,v&&!F&&(L=window.setTimeout(()=>ke(""),7600))}function Ar(){et.play(!1),tt.clear(),cancelAnimationFrame(_),_=0,Ge(c,""),Ge(l,""),M==="walking"&&We(),ke("")}function po(){if(b){if(M!=="walking"){xe.menu.focus({preventScroll:!0});return}et.play(!0),n.focus({preventScroll:!0}),B=performance.now(),ne.reset(),Le=0,G=-1e4,re=j,W=!1,j=!1,Ge(l,b.current.world.notice),_=requestAnimationFrame(ir)}}let xe=ks({available:()=>!!b&&!r.open,freeze:Ar,select(v){b&&b.pending!==v&&(xe.progress(v),b.select(v))},cancel:()=>b?.cancel(),resume:po});function nr(v){Ge(c,v),z=performance.now()+4900}let tt=ka(n,q("#joystick"),q("#run"),{active:Vt,pause:Ut,map:()=>ar(!0),hint:nr});function it(v){let F=v==="walking";M=v,document.body.dataset.mode=v,u.hidden=d.hidden=m.hidden=F,p.hidden=!F,q("#actions").hidden=v!=="ready"&&v!=="paused",q("#failure").hidden=v!=="error",q("#loading").hidden=v!=="loading",q("#begin span").textContent=v==="paused"||R?"Продолжить":"Начать прогулку",xe.menu.disabled=v==="loading"||v==="error",q("#about").hidden=v==="loading"||v==="error",n.tabIndex=F?0:-1,F||(et.play(!1),tt.clear(),Ge(l,""),Ge(c,""),cancelAnimationFrame(_),_=0)}function at(v,F){Cl(n,F,v.slow,F&&De.active()&&!v.slow?ne.factor:1);let N=v.world.pose;try{v.draw.render(N,C)}catch(O){if(J||!De.recover(v))throw O;v.draw.render(N,C),v.draw.finish()}f.style.transform=`rotate(${-N.yaw}rad)`,M==="walking"&&Ge(l,v.world.notice)}function je(v){De.reset(J),Ae=void 0,Z?.abort(),Z=null,b?.dispose(),b=null,xe.close(),ke(""),r.open&&r.close(),it("error");let F=He(v,o==="fetch"||o==="manifest"?"DATA":"RENDER",o);t=F.code==="HTTP_410",h.textContent=t?"Обновить страницу":"Повторить",q("#reason").textContent=e.fail(F),h.focus({preventScroll:!0})}function ir(v){_=0;let F=b?.current;if(!(!F||!Vt()))try{let N=Math.max(0,(v-B)/1e3);B=v;let O=F.world.pose,Y=tt.advance(F.world,N),$=Y.moving;Ae&&($?(Ae=void 0,Ge(c,"")):(Ae.advance(F.world,N)||(Ae=void 0,nr("Теперь можно идти в любую сторону")),$=!0));let de=F.world.pose;et.walk(F,Math.hypot(de.x-O.x,de.z-O.z),Y.gait,De.active()),$&&(!y.hidden&&!T&&ke(""),G=v,W=!0,k=!0),k&&(v-G>400||v-I>=2e3)&&We();let Q=W||v-G<(F.slow?620:190),ee=!F.slow&&!nt.matches&&(F.world.pose.x>780||De.active());!nt.matches&&(!F.slow||Q)&&(C+=Math.min(.24,N)),z<v&&!c.hidden&&Ge(c,""),re||=$||Q!==j||ee;let ie=De.active()&&!F.slow,H=te.matches||!Q?30:60,oe=!ie||!ee||Q&&!j||v-Le>=1e3/H-1.6;re&&oe&&!De.confirming()&&F.draw.available()&&(ie&&(Q||ee)&&ne.frame(v,H),Le=v,at(F,Q||ee),W=!1,j=Q,re=!1),_=requestAnimationFrame(ir)}catch(N){je(N)}}function kr(){if(!b||M!=="ready"&&M!=="paused"||r.open||xe.dialog.open)return;let v=M==="ready";tt.clear(),S=!1,We(),v&&V&&V===location.hash&&(history.replaceState(null,"",location.pathname+location.search),V=""),it("walking"),po(),v&&!Ae&&nr(matchMedia("(pointer:coarse)").matches?"Слева — движение, справа — обзор":"Щёлкните по сцене для обзора мышью")}function Ut(){xe.cancel();let v=b?.current;if(!(M!=="walking"||!v)){We(),it("paused"),a.focus({preventScroll:!0});try{at(v,!1)}catch(F){je(F)}}}function ar(v){if(!b||r.open||xe.dialog.open)return;Ut();let F=b?.current;if(F){if(q("#history").hidden=v,q("#district").hidden=!v,q("#dialogTitle").textContent=v?"Карта квартала":"О реконструкции",v){let N=ui(x,F.world.year),O=q("#mapStatus");Ge(O,""),Ps(q("#plan"),F.scene,F.cover,F.world.pose,N),Ss(q("#stops"),N,F.world.year,Y=>{if(!(!r.open||!b||b.current!==F))try{let $=_t(F.scene,Y);if(!b.reposition($.world)){Ge(O,"Не удалось показать это место. Вы остались в прежней точке.");return}Ae=void 0,r.close(),kr(),ke($.message)}catch($){je($)}})}r.showModal(),r.scrollTop=0}}async function ho(){if(Z||b)return;if(J){q("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),o="capabilities";let v=new AbortController;Z=v,it("loading"),i.value=0;let F=window.setTimeout(()=>v.abort(new DOMException("timeout","TimeoutError")),Tc),N=null;try{let O=cc(n);o="manifest",e.stage(o);let Y=await Ts(v.signal);v.signal.throwIfAborted(),x=Y,xe.configure(Y),w=new Io(Y);let $=w.read();Ge(q("#storage"),$.kind==="unavailable"?Ec:"");let de=location.hash===Mc,Q=!de&&$.kind==="candidate"?$.data:void 0,ee=uc(O,Y);i.value=7;let ie=Hn(location.hash)??Rs(Y,location.hash);V=ie||de?location.hash:"";let H=be=>{Z===v&&(i.value=be)};o="fetch",e.scene(ie?.year??Q?.year??At,!ie&&!!Q);let oe=ie?await ee.change(ie.year,ie.view,v.signal,H):await ee.initial(Q,v.signal,H);N=oe.visit,v.signal.throwIfAborted(),R=!!oe.restored,S=!ie&&!R,o="firstFrame",e.stage(o),at(N,!1);let st=lt(N.world.year);st?De.prepare(N):N.draw.finish(),i.value=96,await document.fonts.ready;do await rr(v.signal),v.signal.throwIfAborted();while(!N.draw.available());if(st&&N.draw.finish(),O.gl.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene(N.world.year,R),e.ready(N.world.year),o="ready",b=new Jo(N,{prepare(be,ht,Et){if(!AbortSignal.timeout)throw new fe("ABORT_TIMEOUT","capabilities");let Ei=AbortSignal.any([Et,AbortSignal.timeout(Tc)]);return ee.change(be,ht,Ei,kc=>{Ei.aborted||xe.progress(be,kc)})},nextFrame:rr,paint(be){at(be,!1),be.draw.finish()},release:vi,commit(be,ht){S=!1,j=!1,e.ready(be.world.year),xe.update(be.world.year),Er(be.world.year),We(),xe.close(),ke(ht)},failed(be,ht){xe.close();let Et=He(ht,"DATA","fetch");t=Et.code==="HTTP_410",g.textContent=t?"Обновить страницу":"Повторить",ke(`Не удалось открыть ${be} год. ${e.fail(Et,be)}`,be)}}),xe.update(N.world.year),N=null,ie?ke(oe.message||ie.name):$.kind==="invalid"?ke("Сохранение повреждено или устарело. Вы у начала маршрута."):ke(oe.message),i.value=100,it("ready"),Er(b.current.world.year)}catch(O){N&&vi(N),Z===v&&je(v.signal.aborted?He(O,"TIMEOUT",o):O)}finally{clearTimeout(F),Z===v&&(Z=null)}}Mt.addEventListener("click",()=>{if(!(!b||b.current.world.year!==1911||xe.dialog.open||r.open))try{let{world:v}=_t(b.current.scene,Mi(0)),F=C;if(C=0,!b.reposition(v)){C=F,ke("Не удалось начать маршрут. Вы остались в прежней точке.");return}Ae=new pn,ke(""),kr(),nr("Начните идти или осмотритесь, чтобы взять управление")}catch(v){je(v)}}),document.addEventListener("keydown",v=>{!b||r.open||xe.dialog.open||v.repeat||v.ctrlKey||v.altKey||v.metaKey||v.shiftKey||(v.code==="KeyU"&&(v.preventDefault(),De.toggle()),v.code==="KeyV"&&(v.preventDefault(),et.toggle()))}),a.addEventListener("click",kr),h.addEventListener("click",()=>t?location.reload():void ho()),q("#pause").addEventListener("click",Ut),q("#map").addEventListener("click",()=>ar(!0)),q("#quickMap").addEventListener("click",()=>ar(!0)),q("#about").addEventListener("click",()=>ar(!1)),q("#close").addEventListener("click",()=>r.close()),li(r,()=>r.close()),q("#dismiss").addEventListener("click",()=>ke("")),g.addEventListener("click",()=>{t?location.reload():T&&xe.select(T)}),s.hidden=!document.fullscreenEnabled,s.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{s.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let v=!!document.fullscreenElement,F=v?"Выйти из полноэкранного режима":"На весь экран";s.title=F,s.setAttribute("aria-label",F),q("#screen use").setAttribute("href",v?"#shrink":"#expand")}),n.addEventListener("webglcontextlost",v=>{v.preventDefault(),J=!0,je(new fe("CONTEXT_LOST","gpu"))}),n.addEventListener("webglcontextrestored",()=>{J=!1,q("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let Rr=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(Rr),Rr=requestAnimationFrame(()=>{let v=b?.current;if(v)try{if(M==="ready"&&S&&!xe.dialog.open){let F=Do(n.clientWidth/n.clientHeight),N=v.world.pose;v.world.look(F.yaw-N.yaw,F.pitch-N.pitch)}at(v,j&&M==="walking")}catch(F){je(F)}})}),window.addEventListener("hashchange",()=>{location.hash!==Mc&&!Hn(location.hash)||(M==="walking"&&We(),location.reload())}),ho(),()=>b?.current.world}Ac();
