var V={"ultra-surface.webp":{bytes:1647342,sha256:"75b1e76063816531a434e4c1ca20bfe6c094c740a67afafde760b88147201580"},"ultra-nrm.webp":{bytes:2269122,sha256:"2fff41568e3024b76e0ae1cafbf010a760ab042b128aa15315a697ba43fc730b"},"ultra-botany.webp":{bytes:338728,sha256:"cd4142e565f381a16e70e1817bb3207806a2b5e35f62703700c3646b44324f65"},"ultra-light.webp":{bytes:461830,sha256:"c6374fb127593b1e912d0ef074f2d2b8230649860dd5b6ad2b9f9803f0eedc23"},"ultra-sky.webp":{bytes:245658,sha256:"1a4a6394903b736ec2ba3fd20f53ae9eb5ee2e9ee0fb793395e88752f57cfc97"},"ultra-garden.bin.gz":{bytes:3643848,sha256:"1c0c0cad5bf4f12129064a5f7422a0c1edbba60db8f1930b99d6a26e5d1293b7"},"garden.mp3":{bytes:609009,sha256:"aa8e0a75e8ac276a70f0dbf9f9adfa49b4b219e0f7520978b59fe5ae2a38b3b6"}};var ya={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},Uu=Object.keys(ya),pe=class extends Error{code;phase;meta;constructor(t,r,n={},o=ya[t]){super(o),this.code=t,this.phase=r,this.meta=n}};function ot(e,t,r,n={}){return e instanceof pe?(e.meta={...n,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new pe("TIMEOUT",r,n):new pe(t,r,n)}function jo(e,t,r){let n=e.status,o={asset:t,status:n,expectedVersion:r.slice(0,16)};if(n!==200)throw new pe(n===410?"HTTP_410":n===404?"HTTP_404":"HTTP_OTHER","fetch",o);if(!e.body)throw new pe("FETCH","fetch",o);if(e.headers.get("content-type")?.includes("text/html"))throw new pe("MIME","fetch",o);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new pe("GZIP_STREAM","unpack",o);return e.body}function xa(e){let t=r=>{throw new pe(r,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function wa(e){let t=document.getElementById("launch-help"),r=t?.dataset.build??null,n=document.querySelectorAll("a[data-check]"),o=performance.now(),i=!1,a=null,s=null,l=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let f=t.querySelector("button");f&&(f.hidden=!0);let u=t.querySelector("span");u&&(u.textContent="Долго загружается?")}function c(f,u){let d=u?.meta,m={route:e,build:r,phase:f,code:u?.code??null,asset:d?.asset??null,expectedVersion:d?.expectedVersion??null,status:d?.status??null,elapsedMs:Math.round(performance.now()-o),bytes:d?.bytes??null,year:a,restored:s,firstFrame:i};for(let p of n)p.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return c("script"),{begin(f){o=performance.now(),i=!1,a=f??null,s=null,t&&(t.hidden=!1),c("capabilities")},stage(f){c(f)},scene(f,u=!1){a=f,s=u,c("fetch")},ready(f){i&&a===f&&!l||(l=!1,i=!0,a=f,t&&(t.hidden=!0),c("ready"))},fail(f,u){l=!0,u!==void 0&&(a=u),c(f.phase,f);let d=f.meta.asset;return f.message+" ["+f.code+(d?" · "+d:"")+"]"}}}var Ye=[1911,1962,2026],Vt=Ye[0];function Je(e){return Ye.some(t=>t===e)}function Jt(e,t){return typeof e=="number"&&Object.hasOwn(t.calendar,e)}var Zr=["masonry","land","grove","meadow","water","sky"],le=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Ta=["cover","reflection","landlight","walls"],Qt=e=>Ta.some(t=>t===e),Q0=[...le.filter(e=>!Qt(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],el=["mesh.bin.gz","scene.json",...Ta.map(e=>`${e}.webp`)],tl=["placements.json.gz","survey.json"];function Kr(e,t){return e===Vt?t:`${e}-${t}`}function Qn(e,t){return Qt(t)?Kr(e,`${t}.webp`):`${t}.webp`}var Ma=[...Q0,...Ye.flatMap(e=>el.map(t=>Kr(e,t)))],rl=[...Ma,...Ye.flatMap(e=>tl.map(t=>Kr(e,t)))];function ei(e,t){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&t==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var ti="cal-leaves.bin.gz";function ri(e){return[e.plan,e.ground,ti,...e.maps,...e.layers]}function va(e){return e===null||de(e)&&ze(e.id)&&yt(e.x)&&yt(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function ol(e,t){return de(e)&&ze(e.terrain,1010,t)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(r=>typeof r=="string"&&/^cal-paint-\d{4}\.webp$/.test(r))&&yt(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(r=>typeof r=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(r))&&new Set(e.layers).size===e.layers.length&&ze(e.objects,1,1e4)&&At(e.selection)&&va(e.landmark)&&va(e.belfry)&&typeof e.chambers=="boolean"}function D(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function de(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function ze(e,t=1,r=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=r}function yt(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function Pe(e,t){return Array.isArray(e)&&e.length===t&&e.every(yt)}function At(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function Ea(e){return Pe(e,4)&&e[0]<e[2]&&e[1]<e[3]}function ka(e,t="local"){let r=de(e)&&ei(e.world,e.catalogue);D(de(e)&&e.format===3&&At(e.baked)&&At(e.chronology)&&At(e.release)&&At(e.world)&&At(e.catalogue)&&Pe(e.years,r?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((l,c,f)=>Number.isInteger(l)&&(!c||l>f[c-1]))&&de(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&de(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&Ea(e.zone.bounds)&&de(e.editions)&&Object.keys(e.editions).length===Ye.length&&de(e.files),"манифест");let n=new Set(t==="web"?Ma:rl),o=e.sites;if(e.gardens!==void 0){D(!r&&de(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[l,c,f,u]=e.zone.bounds;for(let[d,m]of Object.entries(e.gardens))D(/^green-[a-z0-9-]{1,48}$/.test(d)&&de(m)&&typeof m.name=="string"&&m.name.trim()!==""&&m.name.length<=180&&ze(m.start,1010,2026)&&ze(m.end,m.start+1,2027)&&Pe(m.view,4)&&m.view[0]>=l&&m.view[0]<=f&&m.view[1]>=c&&m.view[1]<=u&&Math.abs(m.view[2])<=180&&Math.abs(m.view[3])<=60,"точка осмотра сада")}let i=new Set,a=new Set;if(r)D(o===void 0,"предыдущий каталог");else{D(de(o)&&Object.keys(o).length===9,"памятники Стрелки");for(let[l,c]of Object.entries(o))D(/^[a-z0-9-]{1,60}$/.test(l)&&de(c)&&ze(c.id)&&!i.has(c.id)&&typeof c.name=="string"&&c.name.trim().length>0&&c.name.length<=240,"запись каталога"),i.add(c.id)}for(let l of e.years){let c=e.calendar[l];if(D(ol(c,l),`календарь ${l}`),r)D(c.strelka===void 0,"предыдущий календарь");else{let f=c.strelka;D(Array.isArray(f)&&f.length<=i.size&&new Set(f).size===f.length&&f.every(u=>typeof u=="string"&&de(o)&&Object.hasOwn(o,u)&&c.layers.includes(`cal-model-${u}.bin.gz`)),`маршрут ${l}`);for(let u of f)a.add(u)}for(let f of ri(c))n.add(f)}D(a.size===i.size,"пропуски в маршруте");let s=new Set;for(let l of Ye){let c=e.editions[l],f=e.calendar[l];D(de(c)&&c.scene===Kr(l,"scene.json")&&c.geometry===Kr(l,"mesh.bin.gz")&&de(f)&&c.terrain===f.terrain&&At(c.light)&&!s.has(c.light),`эпоха ${l}`),s.add(c.light)}for(let l of n){let c=e.files[l];D(de(c)&&At(c.sha256)&&ze(c.bytes,1,16777216),l)}return D(Object.keys(e.files).length===n.size,"набор файлов"),e}function oi(e,t){return de(e)&&yt(e.x)&&yt(e.z)&&yt(e.pitch)&&e.pitch>0&&ze(e.width,2,2048)&&ze(e.depth,2,2048)&&e.x<=t[0]&&e.z<=t[1]&&e.x+(e.width-1)*e.pitch>t[2]&&e.z+(e.depth-1)*e.pitch>t[3]&&Pe(e.samples,e.width*e.depth)}function Jr(e){if(!de(e)||!ze(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&Pe(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let n of e.opaque)if(!Pe(n,6)||n[4]>=n[5]||Math.hypot(n[0]-n[2],n[1]-n[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,r=e.points;for(let n=0;n<r.length;n++){let o=r[n],i=r[(n+1)%r.length];if(!Pe(o,2)||!Pe(i,2)||o[0]===i[0]&&o[1]===i[1])return!1;t+=o[0]*i[1]-i[0]*o[1]}return t>1e-5}function Ar(e){if(!de(e)||"soot"in e&&(!yt(e.soot)||e.soot<0||e.soot>1)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!Zr.some(r=>e.pass===r)||!ze(e.start,0)||!ze(e.length)||e.start%3!==0||e.length%3!==0||!ze(e.offset,0)||!ze(e.count)||!Pe(e.box,6))return!1;let t=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||t[1]<=0)?!1:t[0]<=t[3]&&t[1]<=t[4]&&t[2]<=t[5]}function Wo(e,t=Vt){D(de(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===t&&(!("selection"in e)||At(e.selection))&&(!("probe"in e)||Pe(e.probe,3))&&Ea(e.bounds)&&ze(e.byteLength,16,64*1024*1024),"версия и границы"),D(oi(e.heights,e.bounds),"рельеф"),D(Pe(e.cover,5)&&e.cover[2]>0&&ze(e.cover[3],2,4096)&&ze(e.cover[4],2,4096)&&Pe(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&Pe(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),D(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(Jr),"препятствия"),D(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(Ar),"пакеты геометрии");let r=e.draws;return D(Zr.every(n=>r.some(o=>o.pass===n)),"слои квартала"),e}function Pr(e,t){D(e.byteLength===t.byteLength&&e.byteLength>=16,"размер геометрии");let r=new DataView(e);D(r.getUint32(0,!1)===1498886193,"YW01");let n=r.getUint32(4,!0),o=r.getUint32(8,!0),i=r.getUint32(12,!0);D(n>0&&o>0&&o%3===0&&i>0&&16+n*24+o*4+i*32===e.byteLength,"раскладка буферов");let a=new Float32Array(e,16,n*3),s=new Int8Array(e,16+n*12,n*4),l=new Uint8Array(e,16+n*16,n*4),c=new Uint16Array(e,16+n*20,n*2),f=new Uint32Array(e,16+n*24,o),u=new Float32Array(e,16+n*24+o*4,i*8);for(let d=0;d<a.length;d++)D(yt(a[d]),"координаты");for(let d=3;d<s.length;d+=4)D(s[d]>=0&&s[d]<=17,"материал");for(let d=0;d<f.length;d++)D(f[d]<n,"индексы");for(let d=0;d<u.length;d++)D(yt(u[d])&&(d%8<4||u[d]>0),"экземпляры");for(let d of t.draws)D(d.start+d.length<=o&&d.offset+d.count<=i,"диапазоны");return{xyz:a,normals:s,paint:l,uv:c,indices:f,instances:u}}var v={matte:0,iron:1,glass:2,blade:3,wood:4},Pt=10,ni=([e,t,r],[n,o,i])=>[e-n,t-o,r-i],ii=([e,t,r],[n,o,i])=>[t*i-r*o,r*n-e*i,e*o-t*n],ai=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function A(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var J=class{vertices=[];get count(){return this.vertices.length/Pt}get data(){return new Float32Array(this.vertices)}triangle(t,r,n,o,i=v.matte,a=o){let s=ai(ii(ni(r,t),ni(n,t)));this.vertices.push(...t,...s,...o,i,...r,...s,...o,i,...n,...s,...a,i)}quad(t,r,n,o,i,a){this.triangle(t,r,n,i,a),this.triangle(t,n,o,i,a)}box(t,r,n,o){let i=a=>[t[0]+((a&1)-.5)*r[0],t[1]+((a>>1&1)-.5)*r[1],t[2]+((a>>2&1)-.5)*r[2]];for(let[a,s,l,c]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(i(a),i(s),i(l),i(c),n,o)}tube(t,r,n,o,i,a=v.matte,s=8){let l=ai(ni(r,t)),c=ai(ii(Math.abs(l[2])>.94?[0,1,0]:[0,0,1],l)),f=ii(l,c),u=(d,m,p)=>{let h=(p+.5)*2*Math.PI/s,y=m*Math.cos(h),g=m*Math.sin(h);return[d[0]+y*c[0]+g*f[0],d[1]+y*c[1]+g*f[1],d[2]+y*c[2]+g*f[2]]};for(let d=0;d<s;d++){let m=u(t,n,d),p=u(t,n,d+1),h=u(r,o,d+1),y=u(r,o,d);n>0&&this.triangle(m,p,h,i,a),o>0&&this.triangle(m,h,y,i,a)}}turn(t,r,n,o=10){for(let i=1;i<n.length;i++){let[a,s]=n[i-1],[l,c,f,u]=n[i];this.tube([t,r,a],[t,r,l],s,c,f,u,o)}}};var M={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var Aa=[719,-282],Pa=14,er=[Aa[0]-Math.sqrt(M["T16.02"]**2-Pa**2),Aa[1]-Pa],Ra=M["T16.05"],si=[694,-309];function ge(e,t){let r=e(...t);if(r===null||!Number.isFinite(r)||r<=0)throw new Error("Нет опоры для объекта 1911 года.");return r}var xt={east:756.16,north:-316.54,angle:1.007404088974};function ve(e,t){let{east:r,north:n,angle:o}=xt;return[r+e*Math.cos(o)-t*Math.sin(o),n+e*Math.sin(o)+t*Math.cos(o)]}function Sa([e,t]){let{east:r,north:n,angle:o}=xt,i=Math.cos(o),a=Math.sin(o);return[(e-r)*i+(t-n)*a,(t-n)*i-(e-r)*a]}var La=ve(10.24,14.87);function _e([e,t],r){let n=Math.cos(r),o=Math.sin(r);return(i,a)=>[e+i*n-a*o,t+i*o+a*n]}function ye(e,t,r,n){let o=_e(e,t),i=r/2,a=n/2;return[o(-i,-a),o(i,-a),o(i,a),o(-i,a)]}var q={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function wt(e,[t,r,n],o,i,a,s){let l=o/2,c=i/2,f=n+a,u=[t-l,r-c,n],d=[t+l,r-c,n],m=[t+l,r+c,n],p=[t-l,r+c,n],h=Math.max(0,l-c*.81),y=[t-h,r,f],g=[t+h,r,f];e.quad(u,d,g,y,s,v.iron),e.triangle(d,m,g,A(s,.92),v.iron),e.quad(m,p,y,g,s,v.iron),e.triangle(p,u,y,A(s,.92),v.iron),e.box([t,r,n-.07],[o,i,.14],s,v.iron),e.box([t,r,f],[h*2+.09,.096,.073],A(s,1.08),v.iron)}var Ho={key:"house-w1185575013",source:[683.515,-327.275],triangles:84};function Fa(e){let t=M["T16.11"],r=M["T16.12"],n=Ho.source,o=-.59967,i=new J,{stone:a,chalk:s,plaster:l,tin:c,panes:f,wood:u}=q;i.box([0,0,-.116],[t,r,1.145],a),i.box([0,0,1.977],[t-.13,r-.13,3.05],A(l,.93)),i.box([0,0,3.47],[t+.08,r+.08,.22],s);for(let d of[-1,1]){for(let m=-2;m<=2;m++){let p=m*2.15,h=d*r/2;if(d===1&&m===0){i.box([p,h,1.29],[1.56,.19,2.38],s),i.box([p,h+.075,1.25],[1.34,.12,2.22],A(u,.69),v.wood),i.box([p,h+.162,.066],[1.63,.406,.229],a);continue}i.box([p,h,1.904],[1.17,.169,1.846],s),i.box([p,h+d*.087,1.898],[.961,.033,1.626],f),i.box([p,h+d*.106,1.898],[.044,.051,1.663],l),i.box([p,h+d*.105,2.149],[1.065,.044,.061],l),i.box([p,h+d*.105,1.022],[1.363,.171,.102],s)}for(let m of[-1,0,1]){let p=d*t/2;i.box([p,m*2.395,1.9],[.16,1.16,1.82],s),i.box([p+d*.08,m*2.395,1.9],[.029,.934,1.592],f),i.box([p+d*.107,m*2.395,1.9],[.035,.059,1.62],l)}}return wt(i,[0,0,3.693],t+.69,r+.69,1.757,c),i.box([1.98,.94,5.235],[.664,.68,1.923],a),i.box([1.98,.94,6.143],[.808,.82,.16],l),{...Ho,centre:n,angle:o,floor:ge(e,n),walls:[ye(n,o,t+.28,r+.28)],data:i.data}}var tr=[687.88291,-17.25411],rr=Math.atan2(10,21),Ia=Math.cos(rr),Da=Math.sin(rr),za=_e(tr,rr);function il(e,t){let r=e-tr[0],n=t-tr[1];return[r*Ia+n*Da,n*Ia-r*Da]}var me={start:-15.64,end:M["T26.01"]-15.64,top:M["T07.07"],edge:M["T26.02"]/2,clear:M["T26.04"]/2,opening:M["T26.05"]/2,rise:M["T26.06"],thickness:M["T26.10"],grade:M["T26.09"]/100},Qr={u:me.edge+M["T26.03"]+M["T25.01"]/2,v:13.77,width:M["T25.01"],depth:M["T25.02"],base:me.top-5.8},al=me.top-me.thickness-M["T26.08"];function sl(e){return al-(e+me.edge)*me.grade}function cl(e){let t=(e+me.edge)/(me.edge*2);return sl(e)+M["T26.08"]+t*(M["T26.07"]-M["T26.08"])}function ci(e,t){return Math.abs(t)>me.opening?-1/0:cl(e)-me.rise*(1-Math.sqrt(Math.max(0,1-(t/me.opening)**2)))}var Rr="deck/volga-stone";function _a(e,t,r,n,o,i){if(Math.abs(e-tr[0])>29||Math.abs(t-tr[1])>42)return"ground";let[a,s]=il(e,t),l=Math.abs(a),c=Math.min(s-me.start,me.end-s);if(l>=me.edge+n||c<=-n)return"ground";let f=l+n<=me.clear;if(c<0)return f?"ground":"wall";if(f&&(i!=="ground"||c<=.56&&Math.abs(r-me.top)<.16))return"deck";if(i==="deck")return"wall";let u=Math.abs(s)+n,d=ci(Math.max(-me.edge,a-n),u);return r+o+n*me.grade+.04<=d?"ground":"wall"}var eo=[436.2,.5],ro=Math.atan2(eo[1]-er[1],eo[0]-er[0])-Math.PI/2,Ba=Math.cos(ro),Va=Math.sin(ro),to=_e(er,ro)(0,M["T28.03"]),ue=_e(to,ro),Ie=ro;function li(e,t){let r=e-to[0],n=t-to[1];return[r*Ba+n*Va,n*Ba-r*Va]}var $o=M["T28.01"],oo=M["T28.02"]*.5,Sr=li(...eo)[1],ll=74,Ko=ue(0,ll),Ua=M["T28.05"],ui=M["T28.06"];function Xo(e){let t=Ua*.5+.08;return Array.from({length:14},(r,n)=>{let o=n/13*Math.PI/2;return ue(e*(t+(oo-t)*Math.sin(o)),12.5*(1-Math.cos(o)))})}function Yo(e){return Array.from({length:17},(t,r)=>{let n=r/16*Math.PI*.5;return ue(e*oo*Math.cos(n),$o-19*(1-Math.sin(n)))})}var ul=[...Xo(1),...Yo(1),...Yo(-1).toReversed().slice(1),...Xo(-1).toReversed()];var fl=[to,ue(0,-4),ue(15,-7),[549.7,-91.6]],dl=[-1,1].map(e=>[ue(e*32,-58),ue(e*31,-12),ue(e*32.1,18),ue(e*32.1,134),ue(e*32.1,238),ue(e*31,267)]);function ml(){let e=[];for(let t of[-1,1])for(let r of[0,1]){let n=1+r+ +(t>0)*2;for(let o=0;o<23;o++){let i=o%2===0,s=Math.floor(o/2)/(i?11:10),l=r?Sr+8.5:i?18:10,c=r?$o-(i?18:12):Sr-8.5,f=n*23+o,u=l+s*(c-l)+Math.cos(f*11.147)*1.75,d=(i?18.9:9.84)+Math.sin(f*7.1)*1.27,m=9.45+1.15*Math.sin(f*4.29);e.push({root:ue(d*t,u),width:m,height:13.6+1.85*Math.cos(f*5.52),angle:f*2.39%(2*Math.PI),group:n})}}return e}var fi=ml(),pl=M["T09.03"],hl=M["T09.02"],Ca=[[812,-315],[815,-333],[820,-349],[823,-365],[816,-378]],Zo=Ca.map((e,t)=>({root:t===0?[811.87,-313.17]:t===4?[821.1,-361.7]:[814.31+1.42*(t-1),-334.54-hl*(t-1)+.234*Math.sin(t*7)],width:pl*(1+.04*Math.sin(t*8)),height:M["T09.01"]*(1-.073*Math.sin(t*9)**2),angle:t*1.21,group:0}));function Na(e,t){if(!(e<810||e>825||t<-380||t>-310))return Zo[Ca.findIndex(([r,n])=>Math.abs(e-r)<.02&&Math.abs(t-n)<.02)]}function qa(e,t){if(e<295||e>569||t<-141||t>176)return!1;let[r,n]=li(e,t);return Math.abs(r)<35&&n>=-8&&n<=$o+8}var Be={from:1911,to:1912},$e=e=>Be.from<=e&&e<Be.to;var bl={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},Oa={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},no={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},gl={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},Ga={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},yl={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},Ut={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},xl={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function ke(e,t,r,n,o=0){return{id:e,cover:t,...Be,...r,priority:xl[t],points:n,width:o}}var io=ke("sobornaya","square",bl,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),di=[io,ke("west-yard","court",Oa,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),ke("school-yard","court",Oa,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),ke("volga","bank",Ga,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),ke("kotorosl","bank",Ga,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),ke("orchard","turf",no,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),ke("north-verge","turf",no,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),ke("west-verge","turf",no,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),ke("carriage-verge","worn",gl,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),ke("belfry-verge","turf",no,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),ke("lime-verge","turf",no,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),ke("through","foot",Ut,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),ke("cathedral","foot",Ut,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],M["T18.02"]),ke("carriage","cart",yl,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],M["T18.03"]),ke("crossing","sand",Ut,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),ke("close","foot",Ut,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),ke("school","sand",Ut,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),ke("south","foot",Ut,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),ke("bypass","foot",Ut,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),ke("riverside","foot",Ut,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],ja=M["T17.01"]*M["T17.02"],Wa=Math.atan2(-18.8,35.5),wl={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},Ha={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},mi=.16*.73,Xa=M["T14.07"]/2+mi,pi=[{id:"chain-road",...Be,...wl,a:[676.5-ja*Math.cos(Wa),-281.66-ja*Math.sin(Wa)],b:[676.5,-281.66],spans:M["T17.01"],linked:!0},{id:"portico-south",...Be,...Ha,a:[732.98,-322.05],b:ve(-Xa,16.65),spans:6,linked:!1},{id:"portico-north",...Be,...Ha,a:ve(Xa,16.65),b:[749.48,-295.8],spans:5,linked:!1}],hi={id:"pendant",...Be,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},Jo={id:"west-door",...Be,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},Ya=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],bf=[...new Set([...di,...pi,hi,Jo].flatMap(e=>e.sources))];var so=[620,-370,176,160],[ao,or,$a,bi]=so,Re=2.5,vl=Math.SQRT1_2/Re,Ce=$a*Re,Ke=bi*Re,Ct=Ce*Ke,gi=e=>Math.min(1,Math.max(0,e)),Lr=e=>{let t=gi(e);return t*t*(3-2*t)},Qo=e=>Math.round(255*gi(e));function co(e,t){let r=Math.floor((e-ao)*Re),n=Math.floor((t-or)*Re);return r<0||n<0||r>=Ce||n>=Ke?-1:r+n*Ce}function Oe(e,t,r,n=!1){let o=1/0,i=!1,a=e[n?e.length-1:0],s=a[0],l=a[1];for(let c=n?0:1;c<e.length;c++){let f=e[c][0],u=e[c][1],d=f-s,m=u-l,p=gi(((t-s)*d+(r-l)*m)/(d*d+m*m||1)),h=t-s-d*p,y=r-l-m*p;o=Math.min(o,h*h+y*y),n&&l>r!=u>r&&t<s+(r-l)*d/m&&(i=!i),s=f,l=u}return Math.sqrt(o)*(n&&!i?-1:1)}function en(e,t,r){let n=$a,o=0,i=bi,a=0;for(let[u,d]of e)n=Math.min(n,u-ao-t),o=Math.max(o,u-ao+t),i=Math.min(i,d-or-t),a=Math.max(a,d-or+t);let s=Math.max(0,Math.floor(n*Re)),l=Math.min(Ce,Math.ceil(o*Re)),c=Math.max(0,Math.floor(i*Re)),f=Math.min(Ke,Math.ceil(a*Re));for(let u=c;u<f;u++)for(let d=s;d<l;d++)r(d+u*Ce,ao+(d+.5)/Re,or+(u+.5)/Re)}function Tl(e){let t=new Float32Array(Ct).fill(10),r=[];for(let n of e){if(n.length<3)continue;let o=bi,i=0;for(let[,a]of n)o=Math.min(o,a-or),i=Math.max(i,a-or);for(let a=Math.max(0,Math.floor(o*Re));a<Math.min(Ke,Math.ceil(i*Re));a++){r.length=0;let s=or+(a+.5)/Re,[l,c]=n[n.length-1];for(let[f,u]of n)c>s!=u>s&&r.push((l+(f-l)*(s-c)/(u-c)-ao)*Re),l=f,c=u;r.sort((f,u)=>f-u);for(let f=1;f<r.length;f+=2){let u=Math.max(0,Math.floor(r[f-1])),d=Math.min(Ce,Math.ceil(r[f]));d>u&&t.fill(0,a*Ce+u,a*Ce+d)}}}for(let n of[1,-1]){let o=n*Ce;for(let i=1;i<Ke;i++){let a=n===1?i*Ce:Ct-1-i*Ce;for(let s=0;s<Ce;s++){let l=a+s*n,c=Math.min(t[l],t[l-o]+1/Re);s>0&&(c=Math.min(c,t[l-n]+1/Re,t[l-o-n]+Math.SQRT2/Re)),s+1<Ce&&(c=Math.min(c,t[l-o+n]+Math.SQRT2/Re)),t[l]=c}}}return t}var Nt=1,Ml=2;function Ka(e,t){let r=new Uint8Array(Ct*4),n=new Uint8Array(Ct),o=new Uint8Array(Ct),i=new Float32Array(Ct),a=Tl(e.walls);en(io.points,0,(u,d,m)=>{let p=Oe(io.points,d,m,!0);if(p<=0||(e.level(d,m)??0)<.35)return;let h=4*u;i[u]=.46*Math.sin(d*1.03-m*.69)+.32*Math.sin(m*1.7+d*.72)+.22*Math.cos(d*3.1+m*2.7),r[h+1]=Qo(.28+.047*i[u]),r[h+2]=255,r[h+3]=Math.round(128*Lr(p/8))});function s(u,d,m){r[u]=Math.round(r[u]+(d-r[u])*m)}function l(u){let{points:d,cover:m}=u;en(d,0,(p,h,y)=>{let g=p*4;if(!r[g+3])return;let b=Oe(d,h,y,!0),x=Lr((b+1.23*i[p])/(m==="bank"?6:3));m==="court"?s(g+1,110,x):s(g,Qo((m==="bank"?.94:m==="worn"?.58:.8)+.15*i[p]),x)})}function c({points:u,width:d},m){let p=d*.5;en(u,p+1.7,(h,y,g)=>{let b=h*4;if(!r[b+3])return;let x=Oe(u,y,g),w=p-x,E=Lr(.49+w*.71+.345*i[h]);if(m==="verge"){s(b,204,E);return}w>=-vl&&(o[h]=Nt),s(b,0,Math.max(E,Lr(.68+w*1.6)));let P=(m==="sand"?228:m==="foot"?189:158)+i[h]*13;s(b+1,P,E),m==="cart"&&(r[b+2]=Qo(x/2.5))})}for(let u of[...di].sort((d,m)=>d.priority-m.priority)){if(u===io)continue;let{cover:d}=u;d==="cart"||d==="foot"||d==="sand"?c(u,d):l(u)}for(let u of e.verge)c(u,"verge");for(let u of e.ways)c(u,"sand");function f([u,d,m],p){let h=p?3.5+m:1.05+m;en([[u,d]],h,(y,g,b)=>{let x=Math.hypot(u-g,d-b)-m,w=y*4;if(!(x>h||!r[w+3])){if(p){let E=Lr(1-x/3.5);n[y]=Math.max(n[y],Qo(E)),r[w]=Math.round(r[w]*(1-E*.68)),r[w+1]=Math.round(r[w+1]*(1-E*.67)),x<.62&&(o[y]|=Ml)}else x<.28&&(o[y]|=Nt);a[y]=Math.min(a[y],Math.max(0,x)*(p?.83:1.86))}})}for(let u=0;u<Ct;u++)a[u]<.51&&(o[u]=Nt);for(let u of e.stems)f(u,!0);for(let u of t)f(u,!1);for(let u=0;u<Ct;u++){let d=u*4;if(!r[d+3]){o[u]=Nt;continue}let m=a[u];m<2.1&&(r[d]=Math.round(r[d]*Lr(m/.93)),r[d+3]===128&&(r[d+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:r,shelter:n,blocked:o}}var nr={"Z12-V1":[[808.819,736.663],[996.718,509.583],[1120.911,348.581],[1238.255,177.422],[1333.353,-4.247],[1410.942,-118.776],[1495.753,-360.679],[1536.56,-500.965],[1560.211,-601.997],[1579.015,-741.385],[1630.514,-868.969],[1671.592,-1007.67],[1756.429,-1259.396]],"Z12-I2":[[1407.949,-535.496],[1420.073,-544.34],[1444.212,-622.555],[1470.866,-715.974],[1505.585,-842.014],[1525.636,-934.182],[1506.42,-946.903],[1469.558,-943.189],[1435.839,-881.158],[1418.006,-795.957],[1411.921,-681.891]],"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var Za={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var Ja=e=>e.map(([t,r])=>[t,r]),ir=e=>Ja(nr[e]),lo=[816.07,-323.04],Al=[869.8,-402.6],uo=[[lo,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],Al]],tn=e=>Ja(Za[e]),Qa=tn("R04"),es=tn("R06"),Pl=tn("R03"),ts=[575.548,-325.662],Sf=tn("R01");function rs(e,t){return t<-300&&t>-432&&e>680&&Oe(Pl,e,t)<1.9||e>671&&e<907&&t<-24&&t>-442&&(Oe(Qa,e,t)<M["T08.03"]/2+.53||e>795&&t<-301&&uo.some(r=>Oe(r,e,t)<(M["T09.03"]+M["T09.05"])/2))?!0:e>545&&e<813&&t<11&&t>-107&&Oe(es,e,t)<(e<721?4.7:1.75)}var Rl=nr["Z04-20"].map(([e,t])=>[e,t]),Sl=(e,t)=>e>448&&e<810&&t<-470&&t>-947&&Oe(Rl,e,t,!0)>-18;function yi(e,t,r){return r<=.18||Math.abs(e-793)<.03&&Math.abs(t+234)<.03||rs(e,t)||qa(e,t)||!!Na(e,t)||Sl(e,t)||e>684&&e<1060&&t<-497&&t>-960||e>706&&e-t*.38>794&&e<1010&&t>-510&&r<1.6}var Ll=M["T03.05"],Fl=M["T03.04"]*.01,os=`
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
  float width=mix(max(.04,slope)*${M["T36.01"].toFixed(2)},${(Ll*Fl).toFixed(4)},spit);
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
`;var Se=.32,ss=1.7,Il=1.86,ns=.0625,Fr=8,ar=.045,is=Array.from({length:12},(e,t)=>{let r=Se/Math.cos(Math.PI/12);return[r*Math.cos(t*Math.PI/6),r*Math.sin(t*Math.PI/6)]}),Dl=.0075;function he(e,t,r){let n=(t-e.x)/e.pitch,o=(r-e.z)/e.pitch,i=Math.floor(n),a=Math.floor(o);if(!Number.isFinite(n)||!Number.isFinite(o)||i<0||a<0||i+1>=e.width||a+1>=e.depth)return null;let s=n-i,l=o-a,c=a*e.width+i,f=e.samples;if(e.district){let d=1-l,m=f[c+e.width]*(1-Math.max(s,d))+f[c+1]*Math.min(s,d)+Math.abs(s-d)*f[c+(s>d?e.width+1:0)];return Number.isFinite(m)?m:null}let u=(1-Math.max(s,l))*f[c]+Math.min(s,l)*f[c+e.width+1]+Math.abs(s-l)*f[c+(s>l?1:e.width)];return Number.isFinite(u)?u:null}function zl(e,t,r){let n=!1,o=Number.POSITIVE_INFINITY,i=0,a=0,s=e.at(-1);for(let l of e){let c=l[0]-s[0],f=l[1]-s[1];s[1]>r!=l[1]>r&&t<s[0]+c*(r-s[1])/f&&(n=!n);let u=Math.max(0,Math.min(1,((t-s[0])*c+(r-s[1])*f)/(c*c+f*f))),d=t-(s[0]+u*c),m=r-(s[1]+u*f),p=d*d+m*m;p<o&&(o=p,i=d,a=m),s=l}return{inside:n,distance:Math.sqrt(o),dx:i,dz:a,needed:Se}}function xi(e,t,r){if("points"in e)return zl(e.points,t,r);let[n,o,i]=e.circle,a=t-n,s=r-o,l=Math.hypot(a,s);return{inside:l<i,distance:l,dx:a,dz:s,needed:Se+i}}function _l(e){if("circle"in e){let[n,o,i]=e.circle;return[n-i,o-i,n+i,o+i]}let t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function as(e,t){return`${e},${t}`}function rn(e,t,r){return Math.max(t,Math.min(e,r))}var qt=class{grid;area;#e=new Map;constructor(t,r,n){this.grid=t,this.area=r;for(let o of n){let[i,a,s,l]=_l(o);for(let c=Math.floor((i-Se)/Fr);c<=Math.floor((s+Se)/Fr);c++)for(let f=Math.floor((a-Se)/Fr);f<=Math.floor((l+Se)/Fr);f++){let u=as(c,f),d=this.#e.get(u)??[];d.push(o),this.#e.set(u,d)}}}#t(t,r){return this.#e.get(as(Math.floor(t/Fr),Math.floor(r/Fr)))??[]}distanceToEdge(t,r){let[n,o,i,a]=this.area;return Math.min(t-n,r-o,i-t,a-r)-Se}support(t,r,n="highest"){if(this.distanceToEdge(t,r)<-1e-8)return"edge";let o=he(this.grid,t,r);if(o===null)return"unknown";if(this.grid.district){let i=_a(t,-r,o,Se,Il,n);if(i==="wall")return"wall";if(i==="deck")return{x:t,z:r,level:me.top,deck:!0}}if(o<=ar)return"water";for(let[i,a]of is){let s=he(this.grid,t+i,r+a);if(s===null)return"unknown";if(s<=ar)return"water";if(Math.abs(s-o)>.347)return"slope"}return{x:t,z:r,level:o}}#r(t,r,n="highest"){let o=this.support(t,r,n);if(typeof o=="string")return o;for(let i of this.#t(t,r)){let a=xi(i,t,r);if(a.inside||a.distance<a.needed-1e-7)return"wall"}return o}safe(t,r,n="highest"){let o=this.#r(t,r,n);return typeof o=="string"?null:o}#o(){let{samples:t,width:r,pitch:n}=this.grid,o=0,i=0,a=-1/0;for(let s=0;s<t.length;s++){let l=t[s];if(!Number.isFinite(l))return null;a=Math.max(a,l),s%r>0&&(o=Math.max(o,Math.abs(l-t[s-1]))),s>=r&&(i=Math.max(i,Math.abs(l-t[s-r])))}return a>ar?Math.hypot(o,i)/n:null}#n(t,r,n,o){for(let s of this.#t(t,r)){let l=xi(s,t,r);if((l.inside&&"points"in s?-l.distance:l.distance)+n<l.needed-1e-7)return!0}let i=n*o,a=he(this.grid,t,r);if(a===null)return!1;if(a+i<=ar)return!0;for(let[s,l]of is){let c=he(this.grid,t+s,r+l);if(c!==null&&(c+i<=ar||Math.abs(c-a)>.347+2*i))return!0}return!1}landing(t,r,n="highest"){if(!Number.isFinite(t)||!Number.isFinite(r))return{kind:"blocked"};let o=this.#r(t,r,n);if(typeof o!="string")return{kind:"kept",foot:o};let i=this.#o(),[a,s,l,c]=this.area;if(i===null||l-a<2*Se||c-s<2*Se)return{kind:"blocked"};let f=null,u=1/0,d=(p,h)=>{let y=(p-t)**2+(h-r)**2;if(y>u+1e-10)return!1;let g=this.safe(p,h,n);return g?((!f||y<u-1e-10||Math.abs(y-u)<=1e-10&&(p<f.x||p===f.x&&h<f.z))&&(f=g,u=y),!0):!1},m=(p,h,y,g)=>{let b=rn(t,p,y),x=rn(r,h,g);if((b-t)**2+(x-r)**2>u+1e-10||d(b,x))return;let w=(p+y)*.5,E=(h+g)*.5,P=Math.hypot(y-p,g-h);if(!this.#n(w,E,P*.5,i)){if(d(w,E),P<=Dl){d(p,h),d(y,h),d(p,g),d(y,g),d(w,x),d(b,E);return}y-p>=g-h?(t<=w&&m(p,h,w,g),m(w,h,y,g),t>w&&m(p,h,w,g)):(r<=E&&m(p,h,y,E),m(p,E,y,g),r>E&&m(p,h,y,E))}};return m(a+Se,s+Se,l-Se,c-Se),f?{kind:"moved",foot:f,reason:o}:{kind:"blocked"}}#i(t,r,n){let[o,i,a,s]=this.area,l=rn(t.x+r,o+Se,a-Se),c=rn(t.z+n,i+Se,s-Se),f=l!==t.x+r||c!==t.z+n?"edge":null,u;for(let m=0;m<4;m++){let p=!1;for(let h of this.#t(l,c)){let y=xi(h,l,c);if(y.distance>=y.needed&&!y.inside)continue;if(u=h.id,f="wall",y.inside||y.distance<1e-9)return{...t,limit:f,object:u};let g=(y.needed-y.distance+1e-6)/y.distance;l+=y.dx*g,c+=y.dz*g,p=!0;break}if(!p)break}let d=this.#r(l,c,t.deck?"deck":"ground");return typeof d=="string"?{...t,limit:f??d,object:u}:Math.abs(d.level-t.level)>ns*1.04||Math.hypot(l-t.x,c-t.z)>Math.hypot(r,n)+1e-4?{...t,limit:"slope"}:{...d,limit:f,object:u}}move(t,r,n){let o=Math.hypot(r,n);if(!Number.isFinite(o)||o>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(o/ns)),a={...t,limit:null};for(let s=0;s<i;s++)a=this.#i(a,r/i,n/i);return a}};var fo={west:-490,south:-1400,pitch:3.5,width:637,height:681},Ge={west:196,south:-966,east:1043,north:245},Gf=M["T02.01"],mo=fo.width*fo.height;function cs(e){if(e.byteLength!==mo*2)throw new Error("Изменилась сетка рельефа Стрелки.");let t=new DataView(e),r=new Float32Array(mo),n=0;for(let o=0;o<r.length;o++)n=(o%fo.width?n:0)+t.getInt16(o*2,!0)<<16>>16,r[o]=n*.001;return r}var jf=[{id:"K1",origin:[846,-543],azimuth:75,width:M["T03.01"],rise:M["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:M["T03.02"],rise:M["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:M["T03.03"],rise:M["T03.08"]}],Wf=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:M["T07.01"],apron:M["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:M["T07.02"],apron:M["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:M["T07.03"],apron:M["T07.06"]}];var wi=[Ge.west,-Ge.north,Ge.east,-Ge.south],{west:po,south:Bl,width:vt,height:sr,pitch:ut}=fo,ho=Bl+(sr-1)*ut;function Vl(e){if(e.length!==vt*sr)throw new Error("Неполное покрытие Стрелки.");let t=new Float32Array(e.length);for(let r=0;r<sr;r++)t.set(e.subarray(r*vt,(r+1)*vt),(sr-1-r)*vt);return{x:po,z:-ho,width:vt,depth:sr,pitch:ut,samples:t,district:!0}}function ls(e,t,r,n){let o=[];for(let i=0;i<t;i++){let a=e+i*ut;(i===t-1||i%4===0||a>=r-21&&a<=n+21)&&o.push(i)}return o}function vi(e,t,r,n){let o=new Map;return e.filter(i=>{if(i.actor!==void 0||!i.offset&&n)return!0;let a=o.get(i.offset);if(!a){a={count:0,min:0,max:0},o.set(i.offset,a);for(let s=i.offset;s<i.offset+i.count;s++){let l=s*8,c=t[l],f=t[l+2];if(c>=92&&c<=1736&&f>=-467&&f<=1274){let d=he(r,c,f);if(d!==null){if(yi(c,-f,d))continue;let m=n&&he(n,c,f),p=t[l+1]-(m??d),h=d+Math.min(.48,Math.max(-.25,p))-t[l+1];t[l+1]+=h,a.min=Math.min(a.min,h),a.max=Math.max(a.max,h)}}let u=8*(i.offset+a.count++);u!==l&&t.copyWithin(u,l,l+8)}}return i.count=a.count,i.box[1]+=a.min,i.box[4]+=a.max,a.count>0})}function us(e,t,r){let n=Vl(r),o=e.heights;e.heights=n,e.bounds=[...wi],e.lightRect=[Ge.west-44,-Ge.north-44,Ge.east-Ge.west+88,Ge.north-Ge.south+88],e.draws=e.draws.filter(f=>f.pass!=="land");let i=ls(po,vt,Ge.west,Ge.east),a=ls(-ho,sr,-Ge.north,-Ge.south),s=i.length,l=n.samples;return e.draws=vi(e.draws,t,n,o),e.barriers=e.barriers.filter(f=>{if(!("circle"in f))return!0;let[u,d]=f.circle;return!yi(u,-d,he(n,u,d)??0)}),{vertices:s*a.length,indices:(s-1)*(a.length-1)*6,write({xyz:f,paint:u,normals:d,indices:m},p,h){for(let b=0;b<a.length;b++)for(let x=0;x<s;x++){let w=i[x],E=a[b],P=w+E*vt,S=p+x+b*s;f[3*S]=po+w*ut,f[3*S+1]=l[P],f[3*S+2]=-ho+E*ut;let R=l[P-+(w>0)]-l[P+ +(w<vt-1)],C=l[P-(E?vt:0)]-l[P+(E<sr-1?vt:0)],z=127/Math.hypot(R,2*ut,C);d[4*S]=Math.round(R*z),d[4*S+1]=Math.round(2*ut*z),d[4*S+2]=Math.round(C*z),u.fill(255,4*S,4*S+4)}let y=[],g=h;for(let b=0;b<a.length-1;b+=16)for(let x=0;x<s-1;x+=16){let w=Math.min(x+16,s-1),E=Math.min(b+16,a.length-1),P=1/0,S=-1/0,R=g;for(let C=b;C<E;C++)for(let z=x;z<w;z++){let k=p+z+C*s,F=f[3*k+1],I=f[3*(k+s)+1],_=f[3*(k+1)+1],G=f[3*(k+s+1)+1],B=Math.max(F,_,I,G);B<-.032||(S=Math.max(S,B),P=Math.min(P,F,_,I,G),m[g++]=k,m[g++]=k+s,m[g++]=k+1,m[g++]=k+1,m[g++]=k+s,m[g++]=k+s+1)}g!==R&&y.push({pass:"land",start:R,length:g-R,count:1,offset:0,box:[po+i[x]*ut,P,-ho+a[b]*ut,po+i[w]*ut,S,-ho+a[E]*ut]})}return y}}}var xe=Math.PI/180,Ir=.115,Dr=1500,zr=Math.tan(60*xe/2);function fs(e,t){let{x:r,y:n,z:o,yaw:i,pitch:a}=e,s=Math.cos(i),l=Math.sin(i),c=Math.cos(a),f=Math.sin(a),u=[l*c,f,-s*c],d=[s,0,l],m=[-l*f,c,s*f],p=new Float32Array(16);for(let h=0;h<3;h++)p[h*4]=d[h]/(zr*t),p[h*4+1]=m[h]/zr,p[h*4+2]=u[h]*(Dr+Ir)/(Dr-Ir),p[h*4+3]=u[h],d[h]*=zr*t,m[h]*=zr;return p[14]=-2*Ir*Dr/(Dr-Ir),{eye:[r,n,o],right:d,up:m,forward:u,clip:p}}function lr(e,t){let r=t.clip,n=t.eye;for(let o=0;o<3;o++)for(let i=-1;i<=1;i+=2){let a=r[3]+i*r[o],s=r[7]+i*r[4+o],l=r[11]+i*r[8+o];if((e[a>0?3:0]-n[0])*a+(e[s>0?4:1]-n[1])*s+(e[l>0?5:2]-n[2])*l+i*r[12+o]<-.05)return!1}return!0}function cr(e,t){let r=Math.max(e[0]-t[0],0,t[0]-e[3]),n=Math.max(e[2]-t[2],0,t[2]-e[5]);return r*r+n*n}function Ul(e,t,[r,n,o,i,a,s]){let l=o-r,c=i-n,f=l*l+c*c,u=(t[2]-n)*l-(t[0]-r)*c;if(u*u<.4**2*f)return!1;for(let d=0;d<4;d++){let m=e[d&1?3:0],p=e[d&2?5:2],h=(p-n)*l-(m-r)*c;if(u*h>=0)return!1;let y=u/(u-h),g=(t[0]+y*(m-t[0])-r)*l+(t[2]+y*(p-t[2])-n)*c;if(g<=0||g>=f||t[1]+y*(e[1]-t[1])<=a||t[1]+y*(e[4]-t[1])>=s)return!1}return!0}var ur={width:768,height:432};function ds(e,t,r=[]){let n={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let o of e){let[i,a,s,l,c,f]=o.box;o.pass==="masonry"&&a<0&&c>0&&lr([i,-c,s,l,0,f],t)&&n.mirror.push(o),!(o.pass==="meadow"&&cr(o.box,t.eye)>54**2)&&(o.pass==="sky"||lr(o.box,t)&&!r.some(u=>Ul(o.box,t.eye,u)))&&n[o.pass].push(o)}n.water.length||(n.mirror.length=0);for(let o of Object.values(n))o.sort((i,a)=>cr(i.box,t.eye)-cr(a.box,t.eye));return n}var nn={x:775,z:379,yaw:-52*xe,pitch:8.5*xe};function an(e){let t=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...nn,yaw:nn.yaw+t*18*xe,pitch:nn.pitch-t*4*xe}}var sn=2.16,Cl=5,Ti=.24,yo=.0021,bo=83*xe;function on(e,t,r,n,o){return Number(e.has(t)||n!==void 0&&e.has(n))-Number(e.has(r)||o!==void 0&&e.has(o))}function ps(e){return{straight:on(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:on(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:on(e,"KeyL","KeyJ"),tilt:on(e,"KeyI","KeyK")}}function ms(e){return Math.max(-bo,Math.min(bo,e))}var go=class{year;ground;#e;#t;#r;#o=null;#n;constructor(t,r=nn){this.ground=new qt(t.heights,t.bounds,t.barriers);let n=this.ground.safe(r.x,r.z,r.deck===!1?"ground":"highest");if(!n||!Number.isFinite(r.yaw)||!Number.isFinite(r.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=t.year,this.#e=n,this.#t=r.yaw,this.#r=ms(r.pitch)}get pose(){let{x:t,z:r,level:n}=this.#e;return{x:t,z:r,y:n+ss,yaw:this.#t,pitch:this.#r}}get onBridge(){return this.#e.deck===!0}get limit(){return this.#o}get obstacle(){return this.#n}get notice(){let{x:t,z:r}=this.#e;return this.ground.distanceToEdge(t,r)<2.1?"Здесь заканчивается доступный участок":this.#o==="water"?"Здесь начинается вода":this.#o==="unknown"?"Нет данных о рельефе":this.#o==="slope"?"Здесь слишком крутой склон":""}look(t,r){if(!Number.isFinite(t)||!Number.isFinite(r))return;let n=this.#t+t;this.#t=Math.atan2(Math.sin(n),Math.cos(n)),this.#r=ms(this.#r+r)}step(t,r,n="walk"){if(!Number.isFinite(r)||r<=0)return;let{side:o,straight:i,turn:a,tilt:s}=t,l=Math.min(r,Ti);if((a||s)&&this.look(a*l*1.52,s*l*1.28),!o&&!i)return;let c=l*(n==="run"?Cl:sn)/Math.max(1,Math.hypot(o,i)),f=Math.sin(this.#t),u=Math.cos(this.#t),d=this.ground.move(this.#e,(f*i+u*o)*c,(-u*i+f*o)*c);this.#e=d,this.#o=d.limit,this.#n=d.object}};function hs(e,t){let n=new qt(e.heights,e.bounds,e.barriers).landing(t.x,t.z,t.deck===!1?"ground":"highest");if(n.kind==="blocked")return n;let{x:o,z:i}=n.foot,a=new go(e,{x:o,z:i,yaw:t.yaw,pitch:t.pitch,deck:!!n.foot.deck});return{...n,world:a}}var bs="yaroslavl-walk:strelka";function gs(e,t){return`terrain/${e.calendar[t].terrain}`}function ys(e,t){if(!e||typeof e!="object"||Array.isArray(e))return!1;let r=e,n=ei(r.world,r.catalogue)&&!!t.sites,o=!!t.gardens&&r.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&r.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",i=!n&&!o&&Jt(r.year,t)&&$e(r.year),[a,s,l,c]=n?[628,205,944,382]:i?wi:t.zone.bounds,f=(u,d,m)=>typeof u=="number"&&Number.isFinite(u)&&u>=d&&u<=m;return Object.keys(r).length===13&&r.version===1&&(n||o||r.world===t.world&&r.catalogue===t.catalogue)&&r.zone===t.zone.name&&r.coordinates===1&&r.axes===t.zone.axes&&Jt(r.year,t)&&(!n||![1902,1919,2014].includes(r.year))&&(r.support===gs(t,r.year)||i&&r.support===Rr)&&f(r.x,a,l)&&f(r.z,s,c)&&f(r.level,-100,1e3)&&f(r.yaw,-Math.PI,Math.PI)&&f(r.pitch,-bo,bo)}function Nl(e,t){let{x:r,z:n,yaw:o,pitch:i}=e.pose,a=e.ground.safe(r,n,e.onBridge?"deck":"ground");if(!a)throw new Error("Позиция не подтверждена.");let s={version:1,world:t.world,catalogue:t.catalogue,zone:t.zone.name,coordinates:1,axes:t.zone.axes,year:e.year,x:r,z:n,support:a.deck?Rr:gs(t,e.year),level:a.level,yaw:o,pitch:i};if(!ys(s,t))throw new Error("Недопустимая позиция.");return s}function ln(e,t){if(t.year!==e.year)return!1;let r=e.support===Rr,n=t.ground.safe(e.x,e.z,r?"deck":"ground");return n!==null&&!!n.deck===r&&Math.abs(n.level-e.level)<1e-5}var cn=class{#e;#t;#r;#o=!1;constructor(t,r=()=>window.localStorage){this.#e=r,this.#t=t}read(){if(this.#o)return{kind:"unavailable"};let t;try{t=this.#e().getItem(bs)}catch{return this.#o=!0,{kind:"unavailable"}}if(t===null)return{kind:"empty"};if(!t||t.length>2048)return{kind:"invalid"};try{let r=JSON.parse(t);return ys(r,this.#t)?(this.#r=t,{kind:"candidate",data:r}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(t){if(this.#o)return!1;let r=JSON.stringify(Nl(t,this.#t));if(r===this.#r)return!0;try{return this.#e().setItem(bs,r),this.#r=r,!0}catch{return this.#o=!0,!1}}};function ql(e,t,r){let n=Math.hypot(e,t),o=Math.min(n,r),i=Math.max(0,(o/r-.13)/(1-.13)),a=n>0?1/n:0;return{x:o*e*a,y:o*t*a,side:i*e*a,straight:-i*t*a}}var Mi={x:0,y:0,side:0,straight:0},Ei=class{#e;#t;#r=1;#o=Mi;get ids(){return[this.#t,this.#e].flatMap(t=>t?[t.id]:[])}get steering(){return this.#o}get stick(){return this.#e}begin(t,r,n){if(this.ids.includes(t.id))return!1;if(t.x<r*.5){if(this.#e||n.radius<=0)return!1;let o=Math.hypot(t.x-n.x,t.y-n.y)<=n.radius*1.64;this.#e=o?{id:t.id,x:n.x,y:n.y}:t,this.#r=n.radius,this.move(t)}else{if(this.#t)return!1;this.#t=t}return!0}move(t){if(this.#e?.id===t.id&&(this.#o=ql(t.x-this.#e.x,t.y-this.#e.y,this.#r)),this.#t?.id!==t.id)return;let r=t.x-this.#t.x,n=t.y-this.#t.y;if(!(Math.hypot(r,n)<.45))return this.#t=t,{dx:r,dy:n}}end(t){this.#e?.id===t&&(this.#o=Mi,this.#e=void 0),this.#t?.id===t&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#o=Mi}};function xs(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function ws(e,t,r){let n=new Ei,o=t.querySelector(".thumb");if(!o)throw new Error("Не найден джойстик.");let i=()=>{let{x:f,y:u}=n.steering;o.style.transform=`translate(${f}px, ${u}px)`,t.toggleAttribute("data-held",!!n.stick),n.stick||t.style.removeProperty("transform")};function a(f){document.body.dataset.touch="true";let u=t.getBoundingClientRect(),d=u.x+u.width/2,m=u.y+u.height/2;if(n.begin(xs(f),e.clientWidth,{x:d,y:m,radius:u.width*.31})){if(n.stick?.id===f.pointerId){let p=n.stick;t.style.transform=`translate(${p.x-d}px,${p.y-m}px)`,i()}e.setPointerCapture(f.pointerId)}}function s(f){let u=n.move(xs(f));if(u){let d=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));r(u.dx*d,-u.dy*d*.82)}else n.stick?.id===f.pointerId&&i()}function l(f){let u=n.stick?.id===f.pointerId;n.end(f.pointerId),u&&i()}function c(){let f=n.ids;n.clear(),i();for(let u of f)e.hasPointerCapture(u)&&e.releasePointerCapture(u)}return{begin:a,move:s,end:l,clear:c,axes:()=>n.steering}}var Ol=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function vs(e,t,r,n){let o=new Set,i=new Set,a=!1,s=()=>a||i.size>0;function l(){r.setAttribute("aria-pressed",String(s()))}r.addEventListener("click",()=>{n.active()&&(a=!a,l())});let c=null,f=!1,u=!1,d=null,m=ws(e,t,(b,x)=>{let w=n.active();w&&(w.look(b,x),f=!0,n.hint(""))}),p=()=>{o.clear(),i.clear(),l(),m.clear(),c&&e.hasPointerCapture(c.id)&&e.releasePointerCapture(c.id),c=null,d=null,f=!1,u=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",b=>{if(!(!n.active()||b.metaKey||b.ctrlKey||b.altKey)){if(b.code==="Escape"||b.code==="KeyP"){b.preventDefault(),n.pause();return}if(b.code==="KeyM"&&!b.repeat){b.preventDefault(),n.map();return}if(b.code==="ShiftLeft"||b.code==="ShiftRight"){if(b.repeat)return;i.add(b.code),l()}else Ol.has(b.code)&&(b.preventDefault(),b.repeat||o.add(b.code))}}),document.addEventListener("keyup",b=>{o.delete(b.code),i.delete(b.code)&&l()}),window.addEventListener("blur",n.pause),screen.orientation?.addEventListener("change",p),matchMedia("(orientation: portrait)").addEventListener("change",p),window.addEventListener("pagehide",n.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&n.pause()}),e.addEventListener("touchstart",b=>{b.cancelable&&n.active()&&b.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",b=>{if(!(!n.active()||b.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),b.pointerType==="touch"){m.begin(b),n.hint("");return}e.setPointerCapture(b.pointerId),c={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!1}}});let h=()=>{n.active()&&n.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",b=>{if(b.pointerType==="touch"){m.end(b);return}if(!c||c.id!==b.pointerId)return;let x=!c.moved;if(c=null,!n.active()||!x||b.pointerType!=="mouse")return;if(!e.requestPointerLock){h();return}let w={x:b.clientX,y:b.clientY};d=w;let E=()=>{d===w&&(d=null,h())};try{e.requestPointerLock()?.catch(E)}catch{E()}});function y(b){b.pointerType==="touch"?m.end(b):c?.id===b.pointerId&&(c=null)}e.addEventListener("pointercancel",y),e.addEventListener("lostpointercapture",y),document.addEventListener("pointerlockerror",()=>{d&&(d=null,h())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!n.active()||!d){document.exitPointerLock();return}u=!0,c=null,n.hint("")}else u&&(u=!1,n.pause())}),document.addEventListener("mousemove",b=>{let x=n.active();if(x&&document.pointerLockElement===e&&u){if(!b.movementX&&!b.movementY)return;if(d){let{x:w,y:E}=d;if(d=null,b.movementX===-w&&b.movementY===-E)return}x.look(b.movementX*yo,-b.movementY*yo),f=!0}}),e.addEventListener("pointermove",b=>{let x=n.active();if(b.pointerType==="touch"){x&&m.move(b);return}if(!x||!c||c.id!==b.pointerId||document.pointerLockElement===e)return;let w=b.clientX-c.x,E=b.clientY-c.y;!c.moved&&Math.hypot(w,E)<3||(x.look(w*yo,-E*yo),c={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!0},f=!0,n.hint(""))});function g(b,x){let w=ps(o),{side:E,straight:P}=m.axes();w.side+=E,w.straight+=P;let S=(w.side||w.straight)&&s()?"run":"walk";b.step(w,x,S);let R=f||o.size>0||E!==0||P!==0;return f=!1,{moving:R,gait:S}}return{advance:g,clear:p}}var Ts="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",Gl={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},xo=[.125,.16,.17],un=[.718,.686,.621],Ms=[.71,.535,.248],ki=[.252,.145,.082];function jl(e){let t=[.861,.831,.736],r=14.866-.59;e.box([0,13.016,r],[18.2,.548,.928],t);for(let n of[r-.456,r+.456])e.box([0,13.291,n],[18.26,.105,.061],un);for(let[n,o]of[...Ts].entries()){if(o===" ")continue;let i=(Ts.length-1-2*n)*.302,a=s=>[i+(.5-Number(s[0])/5)*.352,13.329,r-.277+Number(s[1])*.083];for(let s of Gl[o].split("|")){let l=s.split(" ").map(a);for(let c=1;c<l.length;c++)e.tube(l[c-1],l[c],.033,.033,[.246,.188,.107],v.iron,5)}}}var nt={back:9.9,depth:1.36,halfWidth:1.46};function Ai(e){let t=new J,{back:r,depth:n,halfWidth:o}=nt,i=M["T14.05"],a=M["T14.06"];for(let l=0;l<i;l++){let c=n-l*.242,f=(l+1)*a,u=2*(o-.042*l);t.box([0,r+c/2-.035,f-.117],[u,c,.19],A(un,.84+.034*l)),t.box([0,r+c/2,f-.018],[u+.025,c,.036],un)}for(let l of[-1,1]){let c=l*.547;if(t.box([c,r+.04,1.52],[1.08,.12,1.91],ki,v.wood),t.box([l*1.14,r+.1,1.51],[.14,.2,2.025],un),!!e){for(let f of[1.01,1.91])t.box([c,r+.119,f],[.85,.052,.654],A(ki,1.58),v.wood),t.box([c,r+.146,f],[.74,.039,.546],A(ki,.75),v.wood);t.box([l*.102,r+.141,1.464],[.071,.048,.29],Ms,v.iron),t.tube([l*.102,r+.16,1.464],[l*.102,r+.26,1.464],.035,.059,Ms,v.iron)}}let s=r+M["T14.04"];for(let l of[-1,1]){let c=l*1.676;t.quad([0,r-.08,3.126],[c,r-.08,2.708],[c,s,2.708],[0,s,3.126],xo,v.iron),t.tube([c,r,2.718],[c,s,2.718],.073,.073,xo,v.iron),t.tube([c,s,2.718],[0,s,3.135],.056,.056,A(xo,1.52),v.iron),t.tube([l*1.369,r+.01,2.065],[l*1.369,s-.16,2.687],.04,.04,xo,v.iron)}return t.triangle([-1.66,s-.04,2.717],[0,s-.04,3.126],[1.66,s-.04,2.717],A(xo,1.31),v.iron),e&&jl(t),t}var be=[.135,.151,.143],Me=[.269,.246,.193],it=[.727,.687,.589],Es=[.804,.772,.673],fr=[.232,.155,.106],{wood:_r,glass:fn}=v,K=v.iron,dn=1.029,mn=.815,Br={reach:.92,level:5.15,angle:1.139};function Pi(e){let t=new J;if(!e)return t.turn(0,0,[[-.14,.161,it],[.9,.13,it],[dn,0,be]],6),t;t.turn(0,0,[[-.14,.175,it],[.085,.175,A(it,.6)],[.124,.16,it],[.16,.158,A(it,.86)],[.187,.142,Es],[.763,.137,it],[.773,.14,Me,K],[.86,.14,be,K],[.87,.137,Me,K],[.92,.137,Es],[.938,.149,be,K],[.971,.149,Me,K],[1.016,.057,be,K],[dn,0,Me,K]],8);for(let r of[-1,1])t.tube([r*.11,0,mn],[r*.175,0,mn],.029,.025,be,K,6);return t}function ks(){let e=new J,t=(r,n)=>{let o=r*Math.PI/6,i=n*Math.PI/2+.785,a=.0096*Math.cos(i);return[(.064+a)*Math.cos(o),.0096*Math.sin(i),(.03+a)*Math.sin(o)]};for(let r=0;r<12;r++)for(let n=0;n<4;n++)e.quad(t(r,n),t(r,n+1),t(r+1,n+1),t(r+1,n),be,K);return e}function As(){let e=new J;return e.tube([-.51,0,0],[.51,0,0],.017,.017,be,K,5),e}function Ps(){let e=new J;e.turn(0,0,[[-.18,.18,be],[.14,.18,be],[.21,.12,Me],[.65,.105,be],[.71,.077,Me],[2.95,.048,be],[3.22,.164,be]]),e.turn(0,0,[[3.19,.25,be],[3.25,.25,Me],[3.68,.301,[.695,.72,.69],fn],[3.692,.347,be],[3.742,.34,Me],[3.938,.076,be],[4.032,0,Me]],4);for(let t of[-1,1])for(let r of[-1,1])e.tube([.175*t,.175*r,3.239],[.217*t,.217*r,3.68],.022,.025,be,K,4);return e}function Ri(e){let t=new J;t.turn(0,0,[[-.19,.166,fr],[.13,.16,be,K],[.23,.116,Me,K],[5.7,.079,fr,_r],[5.82,.095,be,K],[5.85,0,Me,K]],e?10:6);let r=Br.reach,n=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[r,0,5.89],[r,0,5.49]],o=(a,s)=>{for(let l=1;l<a.length;l++)t.tube(a[l-1],a[l],s,s,be,K,6)};if(o(n,.029),e){o([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),o([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let a of[.48,.63,2.1,5.13,5.64])t.tube([0,0,a],[0,0,a+.073],.135-a*.007,.135-a*.007,be,K,10)}let i=[.71,.737,.69];return t.turn(r,0,[[4.91,0,be],[4.964,.088,Me,K],[5.044,.182,i,fn],[5.171,.206,i,fn],[5.271,.157,i,fn],[5.288,.237,be,K],[5.326,.24,Me,K],[5.379,.115,be,K],[5.485,.09,be,K],[5.516,0,Me,K]],e?12:6),t}function Wl(e,t){let i=[.74,.695,.566],a=[.225,.231,.229],s=(l,c)=>{let f=l/8,u=Math.max(0,1-f*f*13);return[c,1.527*f,4.12+.032+.39*(1-f*f)+.19*u-.08*(-1.128-c)]};e.box([-1.128,0,4.12],[.103,3.292,.102],i,K);for(let l=-8;l<8;l++){let c=s(l,-1.128),f=s(l+1,-1.128);e.quad(c,s(l,0),s(l+1,0),f,a,K),e.tube(c,f,.043,.043,i,K,6),t&&l%3===0&&e.tube(c,s(l,0),.015,.015,Me,K,4)}for(let l of[-1,1]){let c=l*1.29;if(e.box([-.55,c,4.12],[1.1,.106,.094],Me,K),e.box([-1.034,c,.633],[.214,.214,.59],it),e.tube([-1.034,c,.9],[-1.034,c,4.12],.07,.054,i,K,8),e.tube([-1.034,c,3.54],[-1.034,.66*c,4.12],.028,.028,i,K,6),e.tube([-1.034,c,3.54],[-.63,c,4.12],.028,.028,Me,K,6),!!t){for(let f of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,c,[[f-.058,.059,Me],[f,.112,Me,K],[f+.038,.106,i,K],[f+.075,.052,Me,K]],8);for(let[f,u,d]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=p=>{let h=p*Math.PI/6,y=d*(1.385-.069*p);return[-1.128,l*(f+y*Math.sin(h)),u-y*Math.cos(h)]};for(let p=0;p<15;p++)e.tube(m(p),m(p+1),.019,.019,i,K,4)}e.tube([-1.128,0,4.12],[-1.128,l*.398,4.47],.025,.025,i,K,5),e.tube([-1.128,l*.42,4.14],[-1.128,l*1.1,4.332],.02,.02,i,K,5)}}if(t){for(let l=-10;l<=10;l++)e.tube([-1.128,l*.115,4.084],[-1.128,l*.115,3.971],.043,.01,i,K,4);e.turn(-1.128,0,[[4.68,.061,Me],[4.776,.077,i,K],[4.887,0,i,K]],8)}}function Si(e){let t=new J;for(let r=0;r<5;r++){let n=M["T16.09"]-.245*r,o=3.37-.115*r,i=M["T16.08"]*(r+1)/5;t.box([-.5*n+.05,0,i-.13],[n,o,.2],A(it,.81+r*.04)),t.box([-.5*n,0,i-.017],[n,o+.04,.034],it)}t.box([-.194,0,1.786],[.298,2.2,2.82],A(fr,.57),_r),t.box([-.275,0,3.251],[.316,2.378,.201],A(it,.77));for(let r of[-1,1]){let n=r*1.134;t.box([-.237,n,1.785],[.346,.224,2.81],A(it,.9));let o=r*.508;if(t.box([-.371,o,1.765],[.055,.979,2.705],A(fr,1.31),_r),!e)continue;for(let[a,s]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,o,a],[.031,.779,s],A(fr,.79),_r),t.box([-.421,o,a],[.031,.715,s-.061],A(fr,1.6),_r),t.box([-.441,o,a],[.031,.602,s-.141],A(fr,1.23),_r);let i=[.689,.512,.266];for(let a of[1.374,1.588])t.tube([-.403,r*.092,a],[-.518,r*.092,a],.038,.033,i,K);t.tube([-.518,r*.092,1.35],[-.518,r*.092,1.613],.026,.026,i,K)}return Wl(t,e),t}var pn={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};function ft(e,t,r=[1,1,1],n=1,o=0){return{point:e,yaw:t,size:r,tint:n,pitch:o}}var Rs=M["T17.03"]/dn;function Xl(e,t,r,n){let o=t[0]-e[0],i=t[1]-e[1],a=Math.hypot(o,i),s=M["T17.04"]+.012*Math.sin(n*2.4),l=f=>[e[0]+f*o,e[1]+f*i,e[2]+mn*Rs+(t[2]-e[2])*f-4*s*f*(1-f)];function c(f,u){let d=[];for(let m=0;m<f;m++){let p=(m+.5)/f,h=(t[2]-e[2]+4*s*(2*p-1))/f,y=Math.atan2(h,a/f),g=Math.hypot(a/f,h),b=u?g/.102:g;d.push(ft(l(p),r,[b,1,1],u&&m%2?-1:1,y))}return d}return{centre:l(.5),links:c(Math.round(a/.102),!0),line:c(10,!1)}}function wo(e,[t,r]){let n=e(t,r);if(n===null||!Number.isFinite(n)||n<.35)throw new Error("Unsupported square fixture");return[t,r,n]}function Ss(e,t=!1){let r=[],n=[],o=[],i=[];for(let{a:I,b:_,spans:G,linked:B}of pi){let j=Math.atan2(_[1]-I[1],_[0]-I[0]),W;for(let ie=0;ie<=G;ie++){let Y=I[0]+(_[0]-I[0])*ie/G,U=I[1]+(_[1]-I[1])*ie/G,Z=wo(e,[Y,U]),ae=B?1:.73;o.push(ft(Z,j,[ae,ae,B?Rs:ae],.91+.12*(ie*7%11)/10)),B&&W&&i.push(Xl(W,Z,j,ie-1)),W=Z,n.push([Y,U,.17*ae]),B||r.push({host:"school",edge:[Y,U,Y,U,mi]})}B&&r.push({host:"cathedral",edge:[...I,..._,.16]})}let a=ft(wo(e,hi.at),Br.angle),[s,l,c]=a.point;r.push({host:"tower",edge:[s,l,s,l,.16]}),n.push([s,l,.18]);let f={type:"pendant",x:s+Br.reach*Math.cos(a.yaw),y:l+Br.reach*Math.sin(a.yaw),z:c+Br.level},u=ft(wo(e,Jo.at),Jo.angle),d=Math.cos(u.yaw),m=Math.sin(u.yaw),p=(I,_)=>[u.point[0]-_*d-I*m,u.point[1]-_*m+I*d],h=M["T16.09"],y=[p(-1.72,0),p(-1.72,h),p(1.72,h),p(1.72,0)],g=h/2;r.push({host:"cathedral",edge:[...p(-1.72+g,g),...p(1.72-g,g),g]});let[b,x]=pn.lamp;function w([I,_]){if(t)return n.push([I,_,.18]),r.push({host:"school",edge:[I,_,I,_,.15]}),ft(wo(e,[I,_]),.33,[1,1,M["T14.09"]/4.032])}let E=w([b,x]),P=w(La),S=wo(e,ve(0,nt.back)),R=ft([xt.east,xt.north,S[2]],xt.angle),C=nt.depth/2,z=nt.halfWidth-C,k=nt.back+C;r.push({host:"school",edge:[...ve(-z,k),...ve(z,k),C]});let F=[ve(-nt.halfWidth,nt.back),ve(nt.halfWidth,nt.back),ve(nt.halfWidth,k+C),ve(-nt.halfWidth,k+C)];return{posts:o,spans:i,pole:a,portal:u,steps:y,emitter:f,feet:n,barriers:r,lamp:E,opposite:P,door:R,treads:F}}function Li(e){if(e!=="#sobornaya-1911")return;let[,t,r,n,o,i]=Ya;return{name:t,year:Be.from,view:{x:r,z:-n,yaw:o*xe,pitch:-i*xe}}}function Yl(e,[t,r,n,o,i]){let a=Math.atan2(o-r,n-t),s=Math.cos(a)*i,l=Math.sin(a)*i;return{id:e,points:[[t-s-l,-r+l-s],[n+s-l,-o-l-s],[n+s+l,-o-l+s],[t-s+l,-r+l+s]]}}function Ls(e,t,r){let n=t.calendar[e.year],o=t.sites?.["demidov-law"];if(!$e(e.year)||!o||!n.strelka?.includes("demidov-law")||n.landmark?.key!=="usp-19"||n.belfry?.key!=="bell-19")return;let i={school:o.id,cathedral:n.landmark.id,tower:n.belfry.id};if(!Object.values(i).every(f=>e.barriers.some(u=>u.id===f)))return;let a=(f,u)=>he(e.heights,f,-u),s=Ss(a,!0),l={level:a,stems:[],walls:[s.steps,s.treads],ways:[],verge:[]};for(let f of e.barriers)if("circle"in f){let[u,d,m]=f.circle;l.stems.push([u,-d,m])}else l.walls.push(f.points.map(([u,d])=>[u,-d]));for(let f of pn.ways){let u={width:f.width,points:f.points.map(([d,m])=>[d,m])};(f.cover==="verge"?l.verge:l.ways).push(u)}let c=Ka(l,s.feet);return{fixtures:s,field:c,terrain:{level:a,stems:l.stems},surveyed:e.barriers,previous:r,barriers:s.barriers.map(({host:f,edge:u})=>Yl(i[f],u))}}var $l=new TextDecoder("utf-8",{fatal:!0});function Ot(e){try{return JSON.parse($l.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function Rt(e,t,r){let n={asset:r,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new pe("SIZE","integrity",n);let o=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new pe("CRYPTO","integrity",n)})):(void 0)(new Uint8Array(e));if(Array.from(o,a=>a.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new pe("HASH","integrity",n);return e}async function vo(e,t){let r=new Uint8Array(t),n=e.getReader(),o=0;try{for(;;){let i=await n.read();if(i.done)break;if(o+i.value.byteLength>t)throw await n.cancel(),new pe("SIZE","integrity",{bytes:o+i.value.byteLength});r.set(i.value,o),o+=i.value.byteLength}}finally{n.releaseLock()}return o===t?r.buffer:r.slice(0,o).buffer}async function Vr(e,t){return vo(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var{stone:hn,chalk:dr,plaster:mr,panes:Kl,iron:bn,wood:Ur}=q,Cr=[.88,.715,.504],je=[.847,.774,.629],Fi=[.81,.577,.455],Ve=[.349,.404,.421],dt=[.237,.419,.377],ne=(e,t,r=0)=>Array.from({length:e},(n,o)=>r+(o-(e-1)*.5)*t),ce=class{mesh;at;constructor(t,r,n=0){this.mesh=t;let o=Math.cos(n),i=Math.sin(n);this.at=(a,s,l)=>[r[0]+a*o+s*i,r[1]+a*i-s*o,l]}panel(t,r,n,o,i,a){let s=o/2,l=i/2,c=this.at;this.mesh.quad(c(t-s,r,n-l),c(t+s,r,n-l),c(t+s,r,n+l),c(t-s,r,n+l),a)}trim(t,r,n,o,i,a){let s=this.at,l=n/2,c=o/2,f=this.mesh,u=Math.ceil(n/4);for(let d=0;d<u;d++){let m=t-l+n*d/u,p=t-l+n*(d+1)/u;f.quad(s(m,i,r-c),s(p,i,r-c),s(p,i,r+c),s(m,i,r+c),a),f.quad(s(m,i,r+c),s(p,i,r+c),s(p,0,r+c),s(m,0,r+c),A(a,1.04)),f.quad(s(m,0,r-c),s(p,0,r-c),s(p,i,r-c),s(m,i,r-c),A(a,.74))}for(let d of[-1,1]){let m=t+d*l;f.quad(s(m,i,r-c*d),s(m,0,r-c*d),s(m,0,r+c*d),s(m,i,r+c*d),A(a,.9))}}window(t,r,n,o,i="square"){let a=i==="arched",s=i==="plain",l=a?n*.48:0,c=r+o*.5-l,f=r-o*.5,u=o-l,d=A(Kl,.92+.055*Math.sin(t*3+r)),m=s?mr:dr,p=s?.053:.098,h=this.at;if(s?this.panel(t,p,(c+f)/2,n+.185,u+.214,m):this.trim(t,(c+f)/2,n+.264,u+.22,p,m),this.panel(t,p+.014,(c+f)/2,n,u,d),a){for(let y=0;y<10;y++){let g=y*Math.PI/10,b=g+Math.PI/10,x=(w,E,P)=>h(t+n*E*Math.cos(w),P,c+l*2*E*Math.sin(w));this.mesh.quad(x(g,.48,p+.013),x(g,.619,p+.013),x(b,.619,p+.013),x(b,.48,p+.013),dr),this.mesh.triangle(h(t,p+.019,c),x(g,.5,p+.019),x(b,.5,p+.019),d),this.mesh.quad(x(g,.619,p+.013),x(g,.619,0),x(b,.619,0),x(b,.619,p+.013),mr)}this.trim(t,c+l+.09,.226,.255,.188,mr)}o>1.3&&(this.panel(t,p+.034,c-(a?0:u*.31),n,.056,mr),this.panel(t,p+.038,r,.053,o,A(mr,.9))),s||(this.trim(t,f-.118,n+.406,.122,.199,hn),a||this.trim(t,c+.161,n+.421,.124,.168,m))}door(t,r,n,o){this.trim(t,r+o*.5,n+.37,o+.29,.133,dr),this.panel(t,.158,r+o*.5,n,o,A(Ur,.63));for(let i of[-1,1]){for(let a=0;a<3;a++){let s=r+o*(a+.5)/3;this.panel(t+i*n*.25,.179,s,n*.38,o*.263,Ur),this.panel(t+i*n*.25,.191,s,n*.323,o*.224,A(Ur,.779))}this.panel(t+i*n*.084,.206,r+1.068,.064,.151,bn)}}pediment(t,r,n,o,i){let a=this.at,s=this.mesh;this.trim(t,r,n+.289,.223,.326,dr),s.triangle(a(t-n/2,.132,r),a(t+n/2,.132,r),a(t,.132,r+o),i);for(let l of[-1,1]){let c=a(t+n*.5*l,.196,r),f=a(t,.196,r+o);s.tube(c,f,.146,.146,dr,v.matte,6),s.tube(a(t+n*.5*l,.246,r+.108),a(t,.246,r+o+.108),.055,.055,bn,v.iron,5)}}},Ne=class{m=new J;walls=[];centre;angle;floor;world;registration;constructor(t,r,n,o=t.source){this.registration=t,this.centre=o,this.angle=n,this.floor=ge(r,o),this.world=_e(o,n)}finish(){return{...this.registration,centre:this.centre,angle:this.angle,floor:this.floor,walls:this.walls,data:this.m.data}}wall(t,r,n,o){this.walls.push(ye(this.world(t,r),this.angle,n,o))}body(t,r,n,o,i,a){this.wall(t,r,n+.222,o+.222);let s=this.m;return s.box([t,r,-.235],[n+.143,o+.143,1.65],hn),s.box([t,r,.602],[n+.221,o+.221,.182],A(hn,1.14)),s.box([t,r,i*.5+.207],[n,o,i-.563],a),s.box([t,r,i-.294],[n+.235,o+.235,.192],A(dr,.92)),s.box([t,r,i-.113],[n+.452,o+.452,.198],dr),s.box([t,r,i-.511],[n+.135,o+.135,.074],mr),new ce(s,[t,r-o/2])}ridge(t,r,n,o,i,a,s,l){if(wt(this.m,[t,r,i+.071],n+.764,o+.746,a-.071,s),l)for(let c of ne(l,Math.min(n/l,n*.52),t))this.chimney(c,r+o*.17,i+a)}chimney(t,r,n){this.m.box([t,r,n-.524],[.742,.638,2.489],A(hn,.91)),this.m.box([t,r,n+.695],[.871,.758,.154],mr),this.m.box([t,r,n+.827],[.813,.713,.136],bn,v.iron)}returns(t,r,n,o,i,a){for(let c of[-1,1]){let f=new ce(this.m,[t+c*n/2,r],c*Math.PI/2);for(let u of i)for(let d of ne(a,o/(a+.5)))f.window(d,u,1.044,1.648,"plain")}let s=new ce(this.m,[t,r+o/2],Math.PI),l=Math.floor(n/3.035);for(let c of i)for(let f of ne(l,n/(l+.33)))s.window(f,c,1.107,1.706,"plain")}gate(t,r,n,o,i=!1){let a=this.m,s=(f,u,d)=>i?[t+u,r+f,d]:[t+f,r+u,d],l=(f,u,d)=>i?[u,f,d]:[f,u,d];this.wall(t,r,i?.414:n,i?n:.414);let c=Math.ceil(n/.199);for(let f=0;f<c;f++)a.box(s(n*((f+.5)/c-.5),0,o*.5-.133),l(n/c-.008,.105,o+.27),A(Ur,.882+.067*Math.sin(f*1.832)),v.wood);for(let f of[-1,1]){let u=f*(n*.5-.103);a.box(s(u,0,o*.5-.055),l(.215,.273,o+.605),A(Ur,.65),v.wood),a.box(s(u,0,o+.197),l(.317,.375,.138),bn,v.iron),a.box(s(0,f*.081,o*.65),l(n,.066,.136),A(Ur,.73),v.wood)}}};var Ii=[687.5,-85.5],Nr=.5026548504829407,Ae=_e(Ii,Nr),Fs=Math.cos(Nr),Is=Math.sin(Nr);function Ds(e,t){let r=e-Ii[0],n=t-Ii[1];return[r*Fs+n*Is,n*Fs-r*Is]}var yn={south:-11.1,landing:3.06,x:-16.37,y:-.25,run:4.07,stairs:17},{stone:Zl,plaster:gn,chalk:Jl,iron:Ql}=q;function zs(e,t){let r=new J,{x:n,y:o,landing:i,run:a,stairs:s}=yn,l=n-a,c=M["T23.06"]/2,f=ge(e,Ae(l,o))-t,u=i-f,d=c*2,m=M["T23.07"];for(let g=0;g<s;g++){let b=l+(g+.5)*a/s,x=f+u*(g+1)/s;r.box([b,o,x/2],[a/s+.014,d+.73,x],A(Zl,1.21-.024*(g%2)));for(let w of[-1,1]){let E=o+w*(c+.235);r.box([b,E,(x+m)/2],[a/s+.012,.47,x+m],gn)}}for(let g of[-1,1])for(let b of[.068,.936]){let x=l+a*b,w=o+g*(c+.455),E=f+u*b+1.23;r.box([x,w,E/2],[.75,.75,E],gn),r.box([x,w,E+.081],[.91,.91,.174],Jl)}let p=new ce(r,[-13.286,o],-Math.PI/2);r.box([-13.179,o,4.994],[.218,3.126,4.023],gn),p.door(0,i,2.483,3.408);for(let g of[-1,1]){let b=g*4.76;r.box([-13.177,o-b,5.723],[.217,1.856,2.989],gn),p.window(b,5.72,1.332,2.533,"arched");for(let x=-2;x<=2;x++)r.tube(p.at(b+x*.218,.201,4.508),p.at(b+x*.218,.201,6.486),.024,.024,Ql,v.iron,4)}let h=(g,b,x,w)=>ye(Ae(g,b),Nr,x,w),y=[h(1.46,-.26,29.45,15.04),h(1.72,-.26,16.56,yn.south*-2-.52),h(-14.864,o,3.328,14.427),h((n+l)/2,o,a+.27,d+1.82)];return{data:r.data,walls:y,includesBase:!0}}var De=([e,t],[r,n])=>Math.hypot(r-e,n-t);function We([e,t],[r,n],o){return[e+(r-e)*o,t+(n-t)*o]}function Tt([e,t],[r,n],o){let i=o/Math.hypot(r-e,n-t);return[(t-n)*i,(r-e)*i]}var at=([e,t],[r,n])=>[e+r,t+n];function St(e,t,r){return ye(We(e,t,.5),Math.atan2(t[1]-e[1],t[0]-e[0]),De(e,t),r)}var Gt=class{mesh=new J;walls=[];centre;level;floor;constructor(t,r,n=0){this.level=r,this.centre=t,this.floor=n}point(t,r){return[t[0]-this.centre[0],t[1]-this.centre[1],r-this.floor]}at(t,r=0){return this.point(t,ge(this.level,t)+r)}cap(t,r,n){let o=t.map(([c,f,u])=>[c,f,u-r]),[i,a,s,l]=t;this.mesh.quad(i,a,s,l,n);for(let c=0;c<4;c++){let f=(c+1)%4;this.mesh.quad(o[c],o[f],t[f],t[c],A(n,.82))}}rod(t,r,n,o=q.iron,i=v.iron){this.mesh.tube(t,r,n,n,o,i,4)}post(t,r,n,o=q.iron){let[i,a,s]=this.at(t);this.mesh.box([i,a,s+r*.5-.045],[n,n,r+.09],o,v.iron)}};function pr(e,t){let r=[e[0]];for(let n=1;n<e.length;n++){let o=e[n-1],i=e[n],a=Math.max(1,Math.round(De(o,i)/t));for(let s=1;s<=a;s++)r.push(We(o,i,s/a))}return r}function To(e,t,r,n,o=q.iron,i=0,a=.11){let s=pr(t,n),l=A(o,.9);for(let[c,f]of s.entries()){if(c===0||c===s.length-1){let d=s[c===0?1:c-1],m=ye(f,Math.atan2(d[1]-f[1],d[0]-f[0]),a,a);e.cap(m.map(p=>e.at(p,r+.037)),r+.16,o),e.walls.push(m)}else e.post(f,r+.037,a,o);if(!c)continue;let u=s[c-1];for(let d of[.154,r-.031])e.rod(e.at(u,d),e.at(f,d),.044,l);for(let d=1;d<=i;d++){let m=We(u,f,d/(i+1)),[p,h,y]=e.at(m),g=.018;for(let[b,x]of[[g,0],[0,g]])e.mesh.quad([p-b,h-x,y+.15],[p+b,h+x,y+.15],[p+b,h+x,y+r-.02],[p-b,h-x,y+r-.02],o,v.iron)}}for(let[c,f]of t.entries())c&&e.walls.push(St(t[c-1],f,a))}function hr(e,t,r,n,o,i){let a=(c,f)=>[...We(t,r,c),n+(o-n)*c+f],s=Math.ceil(De(t,r)/.171);for(let c of[.258,i-.428,i-.234])e.tube(a(0,c),a(1,c),.045,.045,q.iron,v.iron,4);for(let c=1;c<s;c++){let f=c/s;e.tube(a(f,.185),a(f,i-.073),.026,.026,q.iron,v.iron,4),e.tube(a(f,i-.088),a(f,i+.035),.056,0,A(q.iron,1.161),v.iron,4)}let l=.183;e.tube(a(0,.067),a(1,.067),l,l,q.stone,v.matte,4)}var Vi={key:"tikhon-house",source:[703.77,-105.63],triangles:7188},He=M["T22.01"],Wt=M["T22.02"],Lt=M["T22.05"],_s=M["T22.04"],_i=M["T22.06"],Bi=M["T22.08"],Tn=Bi+M["T22.07"],e1=[-Tn,-Bi,0,Bi,Tn],Bs=M["T22.09"],xn=M["T22.03"]-Wt,Mn=7.35,t1=yn.south-M["T24.01"],mt=t1-He/2;var{plaster:En,stone:Ft,iron:wn,slate:Ui,chalk:r1,wood:vn}=q,qr=[.743,.405,.304];function o1(e,t){let r=t+.716,n=4.513;e.box([r,0,n],[1.618,6.259,.244],A(Ft,1.121)),e.box([r,0,n+.126],[1.68,6.308,.061],wn,v.iron);for(let i of ne(4,1.82))e.tube([t+.035,i,n-1.071],[r+.61,i,n-.084],.103,.091,wn,v.iron,5),e.tube([t+.055,i,n-.155],[r+.711,i,n-.155],.079,.077,wn,v.iron,4);let o=r+.762;hr(e,[o,-3.047],[o,3.047],n,n,1.143);for(let i of[-1,1]){let a=i*3.047;hr(e,[t,a],[o,a],n,n,1.143),e.box([o,a,n+.638],[.11,.107,1.118],wn,v.iron)}}function n1(e){let t=Wt/2,r=new ce(e,[t,0],Math.PI/2);for(let[n,o]of[[0,He],[0,6.721],[-Tn,2.664],[Tn,2.664]]){let i=o===He?.023:.044;for(let a=0;a<9;a++)r.trim(n,_i+.206+a*.378,o,.342,i,A(qr,1.11))}r.trim(0,4.35,He+.245,.239,.174,En),r.trim(0,4.173,He+.109,.099,.098,Ft);for(let n of e1)r.window(n,2.552,1.176,2.032,"arched"),n===0?r.door(n,4.672,1.359,2.775):r.window(n,6.439,1.223,2.102);for(let n of[-1,1]){for(let o of[3.39,He/2-.38])r.trim(n*o,6.394,.472,3.776,.182,En),r.trim(n*o,8.061,.638,.236,.245,r1),r.trim(n*o,4.819,.603,.217,.218,Ft);e.box([t,n*(He/2-.375),Lt+.341],[.575,.627,1.103],qr),e.box([t,n*(He/2-.375),Lt+.928],[.707,.714,.147],Ft)}hr(e,[t+.176,-He/2+.451],[t+.176,He/2-.451],Lt,Lt,.794),o1(e,t)}function i1(e){let t=e.m,r=-Wt/2;for(let a of[-1,1]){let s=new ce(t,[0,a*He/2],a>0?Math.PI:0);for(let l of ne(6,2.765,.21))s.window(l,2.447,1.118,1.739,"plain"),s.window(l,6.448,1.164,1.974);s.trim(0,4.337,Wt+.122,.212,.118,En),s.trim(r+.282,4.358,.462,7.953,.111,A(qr,1.107)),s.trim(-r-.282,4.358,.462,7.953,.111,A(qr,1.107))}let n=new ce(t,[r,0],-Math.PI/2);for(let a of[-5.87,-3.28,3.36,5.62])for(let s of[2.474,6.395])n.window(a,s,1.062,1.775,"plain");let o=r-xn*.5;e.body(o,0,xn,Bs,Lt-.52,A(qr,.948));let i=new ce(t,[r-xn,0],-Math.PI/2);i.door(0,.239,1.252,2.225),i.window(0,5.371,1.035,1.772),e.ridge(o,0,xn,Bs,Lt-.52,.964,Ui,0)}var Di=-16.328,jt=-16.947,zi=-36.739;function a1(e,t){let r=e.m,n=Di-Mn,o=u=>ge(t,Ae(Di,u))-e.floor,i=u=>[n,u-mt],a=[-7.704,-10.761,-13.804,jt];for(let[u,d]of a.entries()){let m=o(d);if(r.box([n,d-mt,m+.952],[.439,.439,2.351],En),r.box([n,d-mt,m+2.158],[.527,.527,.203],Ft),u){let p=a[u-1];hr(r,i(p),i(d),o(p),m,1.906)}}e.wall(n,(a[0]+jt)/2-mt,.444,a[0]-jt+.31);let s=jt-zi,l=Math.ceil(s/.213),c=M["T24.02"];r.box([n,jt-mt-s/2,o(jt)+c/2-.138],[.057,s,c+.171],A(vn,.51),v.wood);for(let u=0;u<l;u++){let d=zi+s*(u+.5)/l,m=o(d);r.box([n,d-mt,m+c/2-.117],[.113,s/l-.004,c+.234],A(vn,.852+.045*Math.sin(u*1.72)),v.wood),u%13===0&&r.box([n,d-mt,m+c/2],[.211,.222,c+.064],A(vn,.72),v.wood)}for(let u of[.298,2.672,c]){let d=m=>[n+(u===c?0:.078),m-mt,o(m)+u];r.tube(d(zi),d(jt),.093,.093,u===c?Ui:vn,u===c?v.iron:v.wood,4)}e.wall(n,jt-mt-s/2,.247,s);let f=Mn-Wt/2-Di;e.gate(n+f/2,He/2-.252,f,2.294)}var Vs=[Ae(-19.33,13.787),Ae(-19.89,6.067),Ae(-22.416,3.519),Ae(-22.337,-4.158),Ae(-18.531,-9.173),Ae(-18.695,-22.455),Ae(-18.521,-35.057)],Us=[Ae(20.185,-42.756),Ae(19.442,-34.117),Ae(19.273,-25.027),Ae(19.25,-14.079),Ae(18.868,-4.712),Ae(18.735,8.805),Ae(19.764,15.731)];function s1(e,t,r){let n=(a,s)=>{let l=r[a],c=a?Tt(r[a-1],l,-1):Tt(l,r[1],-1),f=a<r.length-1?Tt(l,r[a+1],-1):c,u=s/(1+c[0]*f[0]+c[1]*f[1]);return[l[0]+u*(c[0]+f[0]),l[1]+u*(c[1]+f[1])]},o=M["T24.03"]/2,i=r.map((a,s)=>[0,.5,1].map(l=>n(s,o+M["T24.05"]*l)));for(let a=1;a<i.length;a++){let s=Math.ceil(De(r[a-1],r[a])/.53),l=f=>i[a].map((u,d)=>{let m=We(i[a-1][d],u,f),[p,h]=Ds(...m);return[p-Mn,h-mt,ge(t,m)-e.floor+(d===1?.018:.059)]}),c=l(0);for(let f=1;f<=s;f++){let u=l(f/s),d=A(Ft,.51+.032*Math.sin(f*2.35));for(let p of[0,1])e.m.quad(c[p],c[p+1],u[p+1],u[p],d);let m=([p,h,y])=>[p,h,y-.162];e.m.quad(c[0],u[0],m(u[0]),m(c[0]),Ft),e.m.quad(u[2],c[2],m(c[2]),m(u[2]),Ft),c=u}}}function Cs(e){let t=new Ne(Vi,e,Nr,Ae(Mn,mt));t.body(0,0,Wt,He,Lt,qr),t.m.box([0,0,(_i+.633)/2],[Wt+.184,He+.184,_i-.633],Ft),t.ridge(0,0,Wt,He,Lt,_s-Lt-.0365,Ui,0);for(let n of[-4.117,3.796])t.chimney(n,.746,_s+.297);n1(t.m),i1(t);let r=t.m.count;a1(t,e);for(let n of[Vs,Us])s1(t,e,n);return{...t.finish(),portraitVertices:r}}var Ci=[245,-474,710,684],Mo=2,[c1,l1,u1,Ns]=Ci,br=u1*Mo,Eo=Ns*Mo+Ke,ko=4*br*(Eo-Ke),qs=(e,t)=>{let r=Math.floor((e-c1)*Mo),n=Math.floor((t-l1)*Mo);return r<0||r>=br||n<0||n>=Mo*Ns?-1:r+n*br},_2=[[729,-252],[740,-249],[756,-256],[766.28,-265.31],ve(50,4),[790.064,-271.28],[797.2,-270]],B2=ir("Z06-R3"),f1=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],V2=[[ve(36,-14),[794.8,-298.9],[802,-300.5]],[ve(21,-14),ve(22.47,-20.71),ve(22.34,-26.91),[798,-320]],[ve(0,-14),[780,-331.24],[790,-340]],[f1[2],[793,-396],[811.8,-409]]],Os=[...ir("Z04-R2")];Os[0]=[459.3,-291.1];Os[5]=ts;var Ni={resurrection:M["T33.01"],"proboi-19":M["T33.02"],elijah:M["T33.03"],rubleny:M["T10.03"],spas:null,chrysostom:null,"tikhon-19":M["T23.03"]};function Gs(e,t,r){let n=Object.keys(Ni);D(Array.isArray(e)&&e.length===n.length,"силуэты храмов");let o=[],i=new Set;for(let[a,s]of n.entries()){let l=e[a];D(l&&typeof l=="object"&&"key"in l&&l.key===s&&"id"in l&&"angle"in l&&"centre"in l&&"length"in l&&"floor"in l,"ориентир");let{id:c,centre:f,angle:u,floor:d,length:m}=l;D(typeof c=="number"&&Number.isSafeInteger(c)&&c>0&&c<1e5&&!i.has(c)&&Array.isArray(f)&&f.length===2&&f.every(Number.isFinite)&&f[0]>180&&f[0]<850&&Math.abs(f[1])<400&&typeof u=="number"&&Number.isFinite(u)&&Math.abs(u)<7&&typeof d=="number"&&d>1&&d<36&&typeof m=="number"&&Number.isSafeInteger(m)&&m>40&&m<=6e5&&r+m<=t.byteLength,"привязка ориентира"),i.add(c),o.push({key:s,id:c,centre:[f[0],f[1]],angle:u,floor:d,data:t.slice(r,r+m)}),r+=m}return D(r===t.byteLength,"окончание данных храмов"),o}function d1(e){let t=mo*2;D(e.byteLength>t+ko,"покрытия Стрелки");let r=new Uint8Array(e,t,ko),n=t+ko;D(e.byteLength>n+4,"длина описания Стрелки");let o=new DataView(e).getUint32(n,!0),i=n+4+o;D(o>0&&o<1024*1024&&i<e.byteLength,"описание Стрелки");let a=Ot(e.slice(n+4,i));D(a&&typeof a=="object"&&"version"in a&&a.version===8&&"skyline"in a&&"linden"in a&&"members"in a&&"retired"in a&&"barriers"in a,"план Стрелки");let s=new Map;D(a.members&&typeof a.members=="object"&&!Array.isArray(a.members),"ключи Стрелки");let l=new Set,c=p=>{D(Array.isArray(p)&&p.length===3&&p.every(Number.isSafeInteger),"интервал Стрелки");let[h,y,g]=p;return D(h>0&&h<1e5&&!l.has(h)&&y>=0&&g>y&&g<=16777216&&y%3===0&&g%3===0,"привязка Стрелки"),l.add(h),[h,y,g]};for(let[p,h]of Object.entries(a.members))D(/^[a-z][a-z0-9-]{0,85}$/.test(p),"ключ Стрелки"),s.set(p,c(h));D(Array.isArray(a.retired),"замены Стрелки");let f=a.retired.map(c),u=0;for(let[,p,h]of[...s.values(),...f].sort((y,g)=>y[1]-g[1]))D(p>=u,"пересечение интервалов Стрелки"),u=h;let{barriers:d,linden:m}=a;return D(Array.isArray(m)&&m.length===2&&m.every(p=>Number.isSafeInteger(p)&&p>=0&&p%3===0)&&m[0]!==m[1],"модель липы"),D(Array.isArray(d)&&d.length<8192&&d.every(Jr),"границы Стрелки"),{values:cs(e.slice(0,t)),paving:r,members:s,retired:f,barriers:d,linden:m,skyline:Gs(a.skyline,e,i)}}var kn="district.bin.gz";async function js(e){let r=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!r||Number(r[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let n={sha256:r[1],bytes:Number(r[2])},o={asset:kn,expectedVersion:n.sha256.slice(0,16)},i;try{let s=await fetch("/yaroslavl-walk/"+kn+"?v="+o.expectedVersion,{credentials:"omit",redirect:"error",signal:e});i=await vo(jo(s,kn,n.sha256),n.bytes)}catch(s){throw e.aborted&&e.reason?.name==="TimeoutError"?new pe("TIMEOUT","fetch",o):(e.throwIfAborted(),ot(s,"FETCH","fetch",o))}let a=await Rt(i,n,kn);e.throwIfAborted();try{let s=await Vr(a,mo*2+ko+3145728);return d1(s)}catch(s){throw ot(s,"GZIP_STREAM","unpack",o)}}function Ws(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let r=t.getUint32(4,!0),n=[8,12,16].map(l=>t.getFloat32(l,!0)),o=[20,24,28].map(l=>t.getFloat32(l,!0));if(![...n,...o].every(Number.isFinite)||Math.min(...o)<=0)throw new Error("Model dimensions");let i=(e.byteLength-32-8*r)/6;if(i<=0||i>12e5||i%3!==0||r<1||r>256)throw new Error("Model size");let a=[],s=32;for(let l=0;l<r;l++){let c=t.getUint32(s,!0);if(c===0||c%3!==0||s+8+c*6>e.byteLength)throw new Error("Material size");let f=t.getUint32(s+4,!0);a.push({rgbm:f,points:new Uint16Array(e,s+8,c*3)}),s+=8+c*6}if(s!==e.byteLength)throw new Error("Model length");return{count:i,origin:n,size:o,parts:a}}function Hs(e,t,r){if(!r.length)return;let n=t.xyz.length/3,o=t.indices.length,i=r.reduce((d,m)=>d+m.vertices,n),a=r.reduce((d,m)=>d+m.indices,o),s=new Float32Array(3*i),l=new Int8Array(4*i),c=new Uint8Array(4*i),f=new Uint16Array(2*i),u=new Uint32Array(a);s.set(t.xyz),l.set(t.normals),c.set(t.paint),f.set(t.uv),u.set(t.indices),Object.assign(t,{xyz:s,normals:l,paint:c,uv:f,indices:u});for(let d of r)e.draws.push(...d.write(t,n,o)),n+=d.vertices,o+=d.indices}function An({centre:e,angle:t,floor:r,data:n}){let o=n.length/Pt;return{vertices:o,indices:o,write({xyz:i,normals:a,paint:s,indices:l},c,f){let u=[1/0,1/0,1/0,-1/0,-1/0,-1/0],d=_e(e,t),m=_e([0,0],t);for(let p=0;p<o;p++){let h=c+p,y=p*Pt,[g,b]=d(n[y],n[y+1]),[x,w]=m(n[y+3],n[y+4]);i[h*3]=g,i[h*3+1]=r+n[y+2],i[h*3+2]=-b,a[h*4]=Math.round(127*x),a[h*4+1]=Math.round(127*n[y+5]),a[h*4+2]=Math.round(-127*w);let E=n[y+9];a[h*4+3]=E===v.iron?4:E===v.wood?7:E===v.glass?6:1;for(let P=0;P<3;P++)s[h*4+P]=Math.min(255,Math.round(255*n[y+6+P])),u[P]=Math.min(u[P],i[h*3+P]),u[P+3]=Math.max(u[P+3],i[h*3+P]);s[h*4+3]=151,l[f+p]=h}return[{pass:"masonry",start:f,length:o,box:u,offset:0,count:1}]}}}function Xs({centre:e,angle:t,floor:r,key:n,data:o}){let{origin:i,size:a,parts:s,count:l}=Ws(o),c=Math.cos(t),f=Math.sin(t),u=a[0]/65535,d=a[1]/65535,m=(Ni[n]??a[2])/65535;return{vertices:l,indices:l,write({xyz:p,normals:h,paint:y,indices:g},b,x){let w=[1/0,1/0,1/0,-1/0,-1/0,-1/0],E=b;for(let{points:P,rgbm:S}of s)for(let R=0;R<P.length;R+=9){let C=E*3;for(let Y=R;Y<R+9;Y+=3){let U=i[0]+P[Y]*u,Z=i[1]+P[Y+1]*d,ae=E*3;p[ae]=e[0]+U*c-Z*f,p[ae+1]=r+P[Y+2]*m,p[ae+2]=-e[1]-U*f-Z*c;for(let Q=0;Q<3;Q++)y[E*4+Q]=S>>>Q*8&255,w[Q]=Math.min(w[Q],p[ae+Q]),w[Q+3]=Math.max(w[Q+3],p[ae+Q]);y[E*4+3]=159,g[x+E-b]=E,E++}let z=p[C+3]-p[C],k=p[C+4]-p[C+1],F=p[C+5]-p[C+2],I=p[C+6]-p[C],_=p[C+7]-p[C+1],G=p[C+8]-p[C+2],B=k*G-F*_,j=F*I-z*G,W=z*_-k*I,ie=127/(Math.hypot(B,j,W)||1);for(let Y=E-3;Y<E;Y++)h[Y*4]=Math.round(B*ie),h[Y*4+1]=Math.round(j*ie),h[Y*4+2]=Math.round(W*ie),h[Y*4+3]=S>>>24>0?4:1}return[{pass:"masonry",start:x,length:l,box:w,offset:0,count:1}]}}}var m1=[[[704,-375.5],[716,-383.1],[736.3,-395.2]],[[754.2,-403.22],[766.2,-405.08],[783,-406.32],[799,-408.35]],[[805,-394],[805.1,-375.37],[802.28,-353.74],[798.57,-334.68]]];function Ys(e,t){let r=new Gt([0,0],(c,f)=>e(...ve(c,f)),t),n=M["T15.07"],o=2.949,{plaster:i,stone:a,chalk:s}=q;for(let c of m1){let f=c.map(Sa),u=pr(f,o);To(r,f,n-.037,o,A(q.iron,1.36),11,.108);for(let[d,m]of u.entries()){if(d%4!==0&&d!==u.length-1)continue;let[p,h,y]=r.at(m),g=r.mesh;g.box([p,h,y+n/2-.078],[.351,.366,n+.234],i),g.box([p,h,y+.145],[.423,.437,.39],a),g.box([p,h,y+n+.037],[.448,.454,.138],s),r.walls.push(ye(m,0,.423,.437)),d%8===0&&g.turn(p,h,[[y+n+.099,.112,a],[y+n+.135,.14,a],[y+n+.232,.072,i],[y+n+.359,.208,i],[y+n+.536,.18,s],[y+n+.558,.221,a],[y+n+.598,.216,a],[y+n+.6,0,i]],8)}}let l=r.walls.map(c=>c.map(f=>ve(...f)));return{data:r.mesh.data,walls:l}}var $s=32*Math.PI/180,Pn=_e([664,-155],$s),p1=[-3.863,-15.88],h1=M["T20.04"],It=M["T20.06"],{slate:gr,plaster:Ao,stone:b1,chalk:Po}=q;function g1(e){let n=[.924,.749,.358];e.turn(7.833,-7.824,[[5.017,.887,Ao],[5.782,.873,Ao],[5.813,.964,Po],[5.976,.968,Po],[6.058,.768,Ao],[7.144,.732,Ao],[7.165,.86,Po],[7.29,.89,Po],[7.315,.631,gr],[7.843,1.049,gr,v.iron],[8.194,1.074,gr,v.iron],[8.748,.799,gr,v.iron],[9.337,.158,gr,v.iron],[9.51,.062,gr,v.iron],[9.664,.152,n,v.iron],[9.771,.04,n,v.iron],[10.989,.034,n,v.iron]],12);for(let[o,i,a]of[[10.454,.399,0],[10.824,.22,0],[10.056,.241,.097]])e.tube([7.833-i,-7.824,o-a],[7.833+i,-7.824,o+a],.038,.036,n,v.iron,6)}function Ks(e,t){let r=new J,n=[],[o,i]=p1;g1(r);for(let a of[-1,1]){let s=o,l=0;for(let c=0;c<=(a===1?4:3);c++){let f=o+a*(h1*.5+c*3.351),u=ge(e,Pn(f,i))-t,d=u+M["T20.05"]+(c===0?.728:0);r.box([f,i,(u+d)*.5-.319],[It,It,d-u-.184],Ao),r.box([f,i,u+.102],[It,It+.079,.414],b1),r.box([f,i,d-.466],[It,It+.133,.176],Po),r.tube([f,i,d-.391],[f,i,d],It/Math.SQRT2,0,A(gr,1.073),v.iron,4),n.push(ye(Pn(f,i),$s,It,It+.08)),c&&(hr(r,[s,i],[f,i],l,u,1.941),n.push(St(Pn(s,i),Pn(f,i),.265))),s=f,l=u}}return{data:r.data,walls:n}}var y1=[497.3,-277],Lo=19*Math.PI/180,Or=_e(y1,Lo),Pm=Math.cos(Lo),Rm=Math.sin(Lo);var Js={x:-17.352-M["T10.04"]*.5,y:2.714,width:M["T10.04"],depth:13.21,grade:18.513},{plaster:Ro,chalk:qi,stone:Rn,iron:Zs,wood:x1}=q,So=[[-34.34,2.095]];for(let[e,t]of[[-1.533,3.8],[-1.496,3.975],[-.53,2.77],[-.421,2.622],[-.35,2.887],[-.226,M["T11.02"]],[-.144,2.726],[-.054,2.665]]){let[r,n]=So[So.length-1];So.push([r+t*Math.cos(e),n+t*Math.sin(e)])}function w1(e,t){let{x:r,y:n,width:o,depth:i}=Js,a=M["T10.05"],s=M["T10.06"];e.box([r,n,t-1.221],[o+.139,i+.151,3.333],Rn),e.box([r,n,t+a*.5+.132],[o,i,a-.425],je),e.box([r,n,t+a-.103],[o+.492,i+.499,.314],Ro);let l=new ce(e,[r,n-i/2]),c=new ce(e,[r-o/2,n],-Math.PI/2);for(let[p,h]of[[l,o],[c,i]]){p.trim(0,t+2.606,h+.12,.206,.143,qi);for(let y of ne(4,h/4.437))p.window(y,t+1.463,1.128,1.069,"plain"),p.window(y,t+4.998,1.257,2.244);for(let y of[-1,1])p.trim(y*(h*.5-.33),t+3.68,.413,6.372,.159,Ro)}let f=new ce(e,[r,n+i/2],Math.PI);f.door(0,t+.19,1.554,2.28);for(let p of ne(4,o/4.606))f.window(p,t+4.844,1.231,2.051,"plain");wt(e,[r,n,t+a+.032],o+.691,i+.726,s-a-.032,Ve);for(let p of[-1,1]){let h=r+p*o*.218;e.box([h,n+.474,t+s-.883],[.831,.733,4.125],Rn),e.box([h,n+.474,t+s+1.088],[.972,.862,.217],qi),e.box([h,n+.474,t+s+1.247],[1.06,.955,.13],Zs,v.iron)}let u=new ce(e,[r,n-3.85]);e.box([r,n-3.202,t+8.94],[1.47,1.441,1.217],Ro),u.panel(0,.086,t+9.059,.899,.719,Zs),u.pediment(0,t+9.569,1.628,.591,Ve);let d=r-o/2+.189,m=n-i/2-.223;e.tube([d,m,t+.371],[d,m,t+a],.091,.089,A(Ve,.711),v.iron),e.tube([d,m,t+.371],[d,m-.302,t+.171],.091,.091,Ve,v.iron)}function Qs(e,t){let r=new J,{x:n,y:o,width:i,depth:a,grade:s}=Js;w1(r,s-t);let l=[ye(Or(n,o),Lo,i+.31,a+.293)],c=([m,p],h)=>[m,p,ge(e,Or(m,p))+h-t],f=-8.149,u=ge(e,Or(-14,f-1.785))-t;r.box([-14.039,-6.123,-.584],[5.977,4.211,1.281],Rn);let d=Math.max(2,Math.ceil(-u/.178));for(let m=1;m<=d;m++){let p=-.033+u*(m-1)/d,h=1.881*m/d;r.box([-14.039,f-h*.5,p-1.041],[4.277,h,2.082],A(Rn,1-.031*(m%2)))}l.push(ye(Or(-14.039,-9.084),Lo,4.339,2.091));for(let[m,p]of So.entries()){let[h,y,g]=c(p,0);if(r.box([h,y,g+.384],[.159,.162,1.056],Ro),r.box([h,y,g+.891],[.208,.21,.122],qi),!m)continue;let b=So[m-1];r.tube(c(b,.783),c(p,.783),.08,.08,A(x1,1.29),v.wood,4),(m===3||m===4)&&r.tube(c(b,m===3?.051:.702),c(p,m===3?.702:.064),.052,.052,Ro,v.wood,4);let x=Or(...p),w=Or(...b);if(De(x,w)<.25)throw new Error("Сбились интервалы ограды у Николы.");l.push(St(x,w,.203))}return{data:r.data,walls:l}}var v1=[-12.14,4.528];function T1(){let e=new J,[t,r]=v1,{iron:n,chalk:o,stone:i}=q,a=[.762,.342,.235],s=[.226,.267,.277],l=[.955,.756,.356];e.box([t,r,11.876],[4.66,4.66,4.496],a);for(let c of[-1,1])for(let f of[-1,1])e.box([t+c*2.114,r+f*2.114,12.455],[.55,.55,2.966],A(o,.92));e.box([t,r,13.967],[4.95,4.95,.275],i),e.turn(t,r,[[14.083,2.55,a],[14.524,2.133,a],[15.011,2.067,a],[15.07,2.324,o],[15.248,2.32,i],[15.276,.001,n]],8);for(let c=0;c<8;c++){let f=Math.PI*(c+.5)/4,u=1.872*Math.cos(f),d=1.872*Math.sin(f);e.turn(t+u,r+d,[[15.2,.273,i],[15.47,.28,o],[15.57,.196,i],[17.511,.185,a],[17.531,.268,i],[17.778,.27,o],[18.142,.3,a]],6),e.tube([t+u,r+d,17.41],[t+u*.811-d*.343,r+d*.811+u*.343,18.085],.208,.239,a),e.tube([t+u,r+d,17.41],[t+u*.811+d*.343,r+d*.811-u*.343,18.085],.208,.239,a)}e.turn(t,r,[[17.36,0,n],[17.718,.625,n],[17.925,.353,n],[18.029,.111,n],[18.042,2.181,a],[18.232,2.274,a],[18.364,2.365,o],[18.534,2.392,i],[18.652,2.56,s,v.iron],[24.576,.346,A(s,.881),v.iron],[24.648,.448,o],[24.958,.347,i],[25.048,.355,o],[25.468,.566,s,v.iron],[25.741,.505,s,v.iron],[26.213,.064,s,v.iron],[26.303,.135,l,v.iron],[26.443,.051,l,v.iron],[27.696,.034,l,v.iron]],8);for(let[c,f,u]of[[27.068,.413,.001],[27.485,.19,.001],[26.675,.242,.088]])e.tube([t-f,r,c-u],[t+f,r,c+u],.036,.036,l,v.iron,6);return{walls:[],data:e.data}}function ec(e,t,r){if(e==="tikhon-19")return zs(t,r);if(e==="chrysostom")return Ks(t,r);if(e==="rubleny")return Qs(t,r);if(e==="resurrection")return T1()}var Wi={key:"house-r13085409",source:[432.45053,-108.48147],triangles:1220},ji=M["T32.01"],ic=M["T32.02"],M1=ue(-57.205,64.018),tc=ne(16,(ji-21.658)/32,(ji+20.824)/4),E1=ne(6,3.454),Fo=[2.725,6.707,10.664],k1=12.776,rc=[.87,.797,.676],{chalk:Oi,iron:A1,stone:oc,wood:Gi,plaster:nc}=q,yr=20.872,Sn=-ic*.5-2.014;function P1(e){let t=e.m,r=A(Gi,.79),n=(o,i,a)=>[o,Sn-i,a];for(let o of E1){let i=A(r,.919+.105*Math.sin(o*2.41));t.box(n(o,2.795,.162),[.362,5.114,.487],r,v.wood),t.tube(n(o,4.987,.234),n(o,.62,12.113),.197,.168,i,v.wood,4),t.tube(n(o,4.718,.198),n(o,.634,7.234),.164,.132,i,v.wood,4),t.box(n(o,.633,6.249),[.223,.247,12.052],i,v.wood);for(let a of[1.052,7.328,11.948])t.box(n(o,.771,a),[.244,.284,.184],A1,v.iron)}for(let o of[4.751,8.678,12.103])t.box(n(0,.655,o),[yr-.737,.376,.213],A(Gi,.7),v.wood),t.box(n(0,.282,o+.118),[yr-.737,.794,.119],A(Gi,.917),v.wood);e.wall(0,Sn-2.416,yr-.72,5.577)}function ac(e,t="work"){let r=new Ne(Wi,e,Ie+Math.PI*.5+.002,M1),n=ji,o=ic,i=k1,a=r.body(0,0,n,o,i,rc),s=tc[10];for(let y of[-1,1]){for(let[g,b]of tc.entries()){let x=y*b;for(let w of Fo)w===Fo[0]&&y>0&&x===s||a.window(x,w,1.241,w===Fo[1]?2.219:1.877,"plain");if(g%4===0){let w=y*(b-1.278);a.trim(w,6.536,.284,11.633,.107,nc),a.trim(w,12.017,.497,.298,.137,Oi)}}a.trim(y*(n/2-.315),6.473,.457,11.841,.18,Oi)}for(let y of[4.606,8.836])a.trim(0,y,n+.151,.183,.171,Oi),a.trim(0,y-.243,n+.044,.071,.104,oc);a.door(s,.536,1.841,3.243),a.pediment(s,3.99,3.597,.758,je);for(let y=0;y<4;y++)r.m.box([s,-o*.5-.872+.168*y,.116*y-.215],[3.143-.191*y,1.705-.336*y,.684],oc);r.wall(s,-o/2-.767,3.186,1.964),r.returns(0,0,n,o,Fo,5),r.ridge(0,0,n,o,i,3.171,dt,6);let l=t==="work"?A(je,.603):je,c=r.body(0,-o*.5-1.004,yr,2.02,i+.06,l);for(let y of ne(7,2.768))for(let g of Fo)c.window(y,g,1.291,2.093,t==="work"?"plain":"square");for(let y of[4.586,8.836])c.trim(0,y,yr,.193,.18,A(nc,t==="work"?.74:1));let f=r.m;c.pediment(0,i,yr+.418,3.239,A(rc,.932));for(let y of[-1,1]){let g=y*(yr/2+.24),b=[g,Sn-.211,i+.053],x=[g,.036,i+.053],w=[0,.036,i+3.316],E=[0,Sn-.211,i+3.316];y>0?f.quad(b,x,w,E,dt,v.iron):f.quad(E,w,x,b,dt,v.iron)}t==="work"&&P1(r);let u=14.175,d=20.478,m=-n*.5+u*.5+1.236,p=o*.5+d*.5;r.body(m,p,u,d,8.147,A(je,.967));let h=new ce(f,[m-u*.5,p],-Math.PI/2);for(let y of ne(7,2.773))for(let g of[2.242,5.98])h.window(y,g,1.193,1.919,"plain");return r.ridge(m,p,u,d,8.147,2.613,dt,1),r.finish()}var{chalk:sc,plaster:cc,stone:lc}=q,Hi={key:"chambers",source:[734.6,-184.6],triangles:13896},Io=M["T19.04"],Gr=Io+M["T19.05"],xr=Gr+M["T19.06"];var R1=[...ne(3,2.834,-8.084),...ne(2,2.822),...ne(3,2.834,8.084)];function Ln(e,t,r,n=!1,o=!1){for(let i of[Io,Gr])e.trim(0,i-.079,t+.216,.234,.155,cc),e.trim(0,i+.105,t+.33,.126,.222,sc);for(let i of r)o&&Math.abs(i)<.1?e.door(i,.186,1.573,2.095):e.window(i,Io*.55,1.07,1.034,"plain"),e.window(i,(Gr+Io)*.5+.027,1.288,2.238,n?"arched":"square"),e.window(i,(xr+Gr)*.5-.129,1.211,1.824);for(let i of[-1,1]){let a=[i*(t*.5-.386)];n&&a.push(i*3.376);for(let s of a){for(let l=0;l<5;l++)e.trim(s,.789+l*.367,.681,.329,.123,A(lc,1.176));for(let[l,c]of[[Io,Gr],[Gr,xr]])e.trim(s,(l+c)*.5,.53,c-l-.332,.129,cc),e.trim(s,c-.432,.683,.189,.172,sc)}}}function uc(e){let t=new Ne(Hi,e,.5375614),r=M["T19.01"],n=M["T19.02"],o=t.body(0,0,r,n,xr,je);t.m.box([0,0,-.897],[r+.139,n+.138,1.104],A(lc,.891)),Ln(o,r,ne(11,3.112),!1,!0),Ln(new ce(t.m,[r/2,0],Math.PI/2),n,R1,!0),Ln(new ce(t.m,[-r/2,0],-Math.PI/2),n,ne(7,3.287),!1,!0),t.ridge(0,0,r,n,xr,M["T19.07"]-xr-.0365,dt,0);for(let f of[-7.512,5.984])t.chimney(f,1.853,M["T19.07"]-.146);let i=2.58,a=16.171,s=3.588,l=new ce(t.m,[0,n*.5],Math.PI);for(let f of[-15.441,-12.075,7.752,10.743,13.754,16.372])l.window(f,1.55,1.102,1.046,"plain"),l.window(f,4.963,1.135,1.902),l.window(f,8.802,1.127,1.728,"plain");let c=n*.5+s*.5;t.body(i,c,a,s,xr-.223,A(je,.96)),Ln(new ce(t.m,[i,n*.5+s],Math.PI),a,ne(5,2.805),!1,!0);for(let f of[-1,1]){let u=new ce(t.m,[i+f*a*.5,c],f*Math.PI/2);for(let d of[4.813,8.626])u.window(0,d,1.095,1.724)}return t.ridge(i,c,a,s,xr-.223,1.473,dt,0),t.finish()}var{chalk:Ht,iron:Mt,plaster:Xt,wood:wr,stone:fc}=q,Ze={karpychev:{key:"house-w75391476",source:[615.0575,-307.3261],triangles:202},razumov:{key:"house-w150378420",source:[607.425,-256.055],triangles:300},tolga:{key:"house-w44900367",source:[556.84387,-208.57095],triangles:219},opposite:{key:"house-w141481175",source:[553.01355,-35.00261],triangles:254},post:{key:"house-w150378418",source:[311.96594,-155.28989],triangles:302},gymnasium:{key:"house-w140954750",source:[335.98712,-101.49194],triangles:268},smoliny:{key:"house-w140954751",source:[296.78543,-124.60674],triangles:204}};function S1(e){let t=M["T31.01"],r=10.67,n=8.118,o=new Ne(Ze.karpychev,e,Ie+.474,ue(-47.74,-217.11)),i=o.body(0,0,t,r,n,je),a=t*.2;i.trim(0,4.059,t+.073,.18,.18,Ht);for(let s of[a,-t*.5+.327,t*.5-.327])i.trim(s,4.15,.488,6.928,.143,Xt);for(let[s,l]of ne(10,t*.0978).entries())i.window(l,2.284,1.116,1.678,"plain"),i.window(l,5.896,1.198,2.084),s<7&&i.trim(l,7.201,1.468,.095,.135,Ht);return o.returns(0,0,t,r,[2.284,5.896],4),o.ridge(0,0,t,r,n,2.678,dt,3),o.gate(t/2+1.916,-r/2+.24,3.54,2.315),o.finish()}var L1=[-7.218-M["T31.05"],-7.218,-4.731,-2.36,0,2.36,4.731,7.218,7.218+M["T31.05"]],F1=ne(4,M["T31.06"]*.295);function I1(e,t,r,n){let o=e.m,i=M["T31.06"],a=M["T31.07"],s=r-a;o.box([t,r-a/2,n-.104],[i,a,.209],A(fc,1.07));for(let l of F1){let c=t+l;o.box([c,r-.115,n-.648],[.273,.234,.935],Mt,v.iron),o.tube([c,r-.187,n-1.026],[c,s+.181,n-.178],.093,.082,Mt,v.iron,6),o.tube([c,r-.183,n-.523],[c,s+.561,n-.167],.046,.043,Mt,v.iron,6)}for(let l of[.106,.858,1.016]){o.box([t,s+.05,n+l],[i,.08,.063],Mt,v.iron);for(let c of[-1,1])o.box([t+c*(i/2-.046),r-a/2,n+l],[.084,a,.063],Mt,v.iron)}for(let l=0;l<=36;l++){let c=t+(l/36-.5)*(i-.084),f=l%6===0?.067:.026;if(o.box([c,s+.05,n+.5],[f,.047,1.015],Mt,v.iron),l%2===1)for(let u of[-1,1])o.tube([c,s+.05,n+.218],[c+u*.186,s+.05,n+.485],.022,.021,Mt,v.iron,4),o.tube([c+u*.186,s+.05,n+.485],[c,s+.05,n+.736],.021,.022,Mt,v.iron,4)}for(let l of[-1,1])for(let c=1;c<=6;c++)o.box([t+l*(i/2-.046),s+a*c/7,n+.5],[.047,.041,1.014],Mt,v.iron)}function D1(e){let t=M["T31.02"],r=M["T31.03"],n=14.885,o=M["T31.04"],i=t-r,a=new Ne(Ze.razumov,e,Ie+Math.PI*.5+.147,ue(-24.251,-171.62)),s=-i*.5,l=-n/2,c=a.body(s,0,r,n,o,Cr);a.body(r/2,1.324,i,n-2.648,o-1.132,A(Cr,.917)).door(r/2,.095,1.347,2.616),a.ridge(r/2,1.324,i,n-2.648,o-1.132,.961,Ve,0),c.trim(s,4.737,r+.082,.246,.235,Ht),c.trim(s,8.981,r+.208,.162,.213,Ht);for(let f of[-r*.5+.26,-6.018,6.018,r*.5-.26]){c.trim(s+f,4.837,.411,7.915,.172,Xt);for(let u of[1.029,4.55,5.033,8.764])c.trim(s+f,u,.548,.224,.183,Ht)}for(let[f,u]of L1.entries()){let d=s+u;c.window(d,2.719,1.164,1.964,"plain"),c.window(d,6.957,1.324,f===4?3.415:2.516,f>=2&&f<=6?"arched":"square"),f!==4&&c.trim(d,5.293,1.289,.264,.058,A(Cr,.949))}return a.returns(s,0,r,n,[2.697,6.962],5),a.ridge(s,0,r,n,o,3.179,Ve,3),c.pediment(s,o-.118,8.62,1.676,A(Cr,.959)),I1(a,s,l,4.91),a.gate(t/2+1.862,l+3.173,3.529,2.27),a.finish()}function dc(e,t,r,n,o,i,a,s,l){let c=e.m,f=t-n/2,u=r-o/2,d=[[f,u]];for(let g=0;g<=s;g++){let b=(g/s-1)*Math.PI*.5;d.push([f+n-a+a*Math.cos(b),u+a+a*Math.sin(b)])}d.push([f+n,u+o],[f,u+o]),e.walls.push(d.map(([g,b])=>e.world(g,b)));for(let g=0;g<d.length;g++){let b=d[g],x=d[(g+1)%d.length],w=(E,P)=>[...E,P];for(let[E,P,S]of[[-.759,.537,fc],[.537,.692,Xt],[.692,i-.365,l],[i-.365,i-.209,Xt],[i-.209,i,Ht]])c.quad(w(b,E),w(x,E),w(x,P),w(b,P),S);c.triangle(w(b,i),w(x,i),[t,r,i],q.slate,v.iron)}let m=Math.min(2.846,o*.237),p=Math.max(0,n*.5-o*.468),h=[t-p,r,i+m],y=[t+p,r,i+m];for(let g=0;g<d.length;g++){let b=[...d[g],i],x=[...d[(g+1)%d.length],i];g===0?c.quad(b,x,y,h,Ve,v.iron):g===s+2?c.quad(b,x,h,y,Ve,v.iron):c.triangle(b,x,g===d.length-1?h:y,Ve,v.iron)}return new ce(c,[t,u])}function z1(e){let t=M["T31.08"],r=M["T31.09"],n=2.27,o=new Ne(Ze.tolga,e,Ie+Math.PI*.5+.187,ue(-34.05,-103.58)),i=dc(o,0,0,t+n,r,7.56,n,7,Fi);i.trim(-n/2,3.888,t,.176,.162,Xt);for(let l of ne(8,t/8.13,-n/2))i.window(l,2.299,1.091,1.633,"plain"),i.window(l,5.683,1.167,1.905);let a=new ce(o.m,[(t+n)*.5,n*.5],Math.PI*.5);for(let l of ne(2,2.849))for(let c of[2.28,5.68])a.window(l,c,1.22,1.769,"plain");let s=t*.5-2.27;return o.body(s,r*.5+2.768,6.574,5.536,6.715,je),o.ridge(s,r*.5+2.768,6.574,5.536,6.715,1.584,Ve,0),o.chimney(-4.68,.7,9.471),o.gate(-(t+n)*.5-2.127,-r*.5+.118,3.88,2.145),o.finish()}function _1(e){let t=M["T31.20"],r=M["T31.21"],n=M["T31.22"],o=new Ne(Ze.opposite,e,Ie-Math.PI/2,ue(66.08,36.742)),i=o.body(0,0,t,r,n,Xt);for(let g of ne(5,2.822))i.window(g,1.391,1.081,.935,"plain"),i.window(g,4.291,1.152,1.893),i.window(g,7.953,1.142,1.762);for(let g of[2.632,6.148])i.trim(0,g,t+.142,.218,.14,Ht);for(let g of[-1,1]){let b=new ce(o.m,[g*t*.5,0],g*Math.PI*.5);for(let x of ne(3,2.762))b.window(x,1.378,1.067,.925,"plain"),b.window(x,4.294,1.132,1.852,"plain"),b.window(x,7.965,1.132,1.803,"plain")}o.ridge(0,0,t,r,n,2.737,Ve,2);let a=M["T31.26"];o.gate(-t*.5+.164,r/2+a*.5,a,2.373,!0);let s=M["T31.23"],l=M["T31.24"],c=M["T31.25"],f=r*.5+a,u=(s-t)*.5,d=f+l*.5,m=-t*.5,p=m+s,h=o.m,y=c*.666;o.wall(u,d,s,l),h.box([u,d,y/2-.117],[s,l,y+.234],A(wr,.63),v.wood);for(let g of ne(7,s/7,u)){h.box([g,f-.04,1.12],[2.471,.104,2.537],A(wr,.426),v.wood);for(let b of ne(12,.192,g))h.box([b,f-.132,1.098],[.184,.084,2.43],A(wr,.795+.126*Math.sin(b*2.9)),v.wood);for(let b of[.378,1.862])h.box([g,f-.213,b],[2.395,.073,.135],A(wr,.71),v.wood);h.box([g,f-.218,1.114],[.049,.077,2.326],Mt,v.iron)}for(let[g,b]of[[m,-1],[p,1]]){h.triangle([g,d-b*l/2,y],[g,d+b*l/2,y],[g,d,c],wr,v.wood);for(let x of ne(23,l/23)){let w=c-Math.abs(x)*2*(c-y)/l;h.box([g+b*.021,d+x,w/2-.044],[.062,l/23-.01,w+.115],A(wr,.749+.066*Math.sin(13*x)),v.wood)}}for(let g of[-1,1]){let b=d+g*(l/2+.299),x=m-.245,w=p+.245,E=g<0?x:w,P=g<0?w:x;h.quad([E,b,y-.075],[P,b,y-.075],[P,d,c],[E,d,c],A(Ve,.81),v.iron),h.box([u,b,y-.102],[s+.49,.122,.151],A(wr,.575),v.wood)}return o.finish()}function B1(e){let t=M["T31.10"],r=22.538,n=7.943,o=new Ne(Ze.post,e,Ie-Math.PI/2-.116,ue(-192.58,89.48)),i=o.body(0,0,t,r,n,je);for(let a of ne(5,t/5.45))i.window(a,2.348,1.134,1.817,"plain"),i.window(a,5.876,1.193,1.962);return i.trim(0,4.058,t,.147,.175,Xt),o.returns(0,0,t,r,[2.307,5.874],6),o.ridge(0,0,t,r,n,2.171,Ve,2),o.finish()}var np=M["T31.14"],V1=M["T31.15"],mc=Ie+Math.PI-.091;function U1(e){let t=V1,r=12.035,n=9.237,o=new Ne(Ze.gymnasium,e,mc,ue(-131.314,131.895)),i=o.body(0,0,t,r,n,je);for(let a of ne(13,t/13.149))Math.abs(a)>t*.5-7.531||(i.window(a,1.017,1.165,.651,"plain"),i.window(a,3.546,1.413,2.073),i.window(a,7.118,1.427,2.209));i.trim(0,5.294,t,.174,.167,Ht);for(let a of[-1,1]){let s=a<0?7.77:8.03,l=a*(t-s)*.5,c=o.body(l,-r/2-1.144,s,2.304,n+.496,A(Cr,.983));for(let f of ne(3,s/3.15,l))c.window(f,3.513,1.387,2.121),c.window(f,7.307,1.373,2.594,"arched");o.ridge(l,-r/2-1.144,s,2.304,n+.496,.792,Ve,0)}return o.returns(0,0,t,r,[3.546,7.119],4),o.ridge(0,0,t,r,n,2.873,Ve,3),o.gate(-t/2-1.933,-r/2-.101,3.662,2.187),o.finish()}var C1=.974;function N1(e){let t=M["T31.16"],r=M["T31.17"],n=2.405,o=new Ne(Ze.smoliny,e,mc,ue(-191.04,142.54)),i=dc(o,0,0,t,r+n,9.592,n,1,Fi);for(let m of ne(6,(t-n)/6.223,-n/2))i.window(m,2.219,1.139,1.841,"plain"),i.window(m,5.799,1.149,1.977),i.window(m,8.231,1.124,.879,"plain");let a=new ce(o.m,[t*.5,n*.5],Math.PI*.5);for(let m of ne(5,r/5.258))for(let p of[2.219,5.799])a.window(m,p,1.201,1.883,"plain");let s=new ce(o.m,[t/2-n/2,-r/2],Math.PI*.25);s.door(0,.15,1.749,2.788),s.window(0,5.798,1.256,2.118);let l=M["T31.18"],c=M["T31.19"],f=-(t+l)*.5-C1,u=-(r+n-c)*.5,d=o.body(f,u,l,c,7.718,Xt);for(let m of ne(7,l/7.42,f))d.window(m,2.276,1.189,1.794,"plain"),d.window(m,5.737,1.232,1.947);return o.ridge(f,u,l,c,7.718,2.149,dt,2),o.finish()}var pc=new Map([[Ze.karpychev.key,S1],[Ze.razumov.key,D1],[Ze.tolga.key,z1],[Ze.opposite.key,_1],[Ze.post.key,B1],[Ze.gymnasium.key,U1],[Ze.smoliny.key,N1]]);var Te=[.204,.246,.226],Do=[.645,.513,.256],q1=[.925,.729,.293],hc=[.537,.367,.281],O1=[4.237,4.237+M["T28.04"]];function G1(e,t,r,n){for(let i=0;i<14;i++){let a=(i/14-.5)*Math.PI,s=((i+1)/14-.5)*Math.PI;e.tube([0,0,t+r*Math.sin(a)],[0,0,t+r*Math.sin(s)],i?r*Math.cos(a):0,i===13?0:r*Math.cos(s),n,v.iron,24)}}function gc(e,t,r,n){let o=r/2,i=n?q1:A(Te,1.56),a=(l,c,f)=>[t[0]+l*o,t[1]+c*o,t[2]+f*o],s=(l,c,f,u,d=1)=>e.tube(l,c,f*o,u*o,A(i,d),v.iron,7);for(let l of[-1,1]){s(a(l*.09,0,0),a(l*.07,0,.257),.019,.046,.83),s(a(l*.08,0,.3),a(l*.46,-.012,.539),.115,.163,.95);for(let c=0;c<9;c++){let f=c/8,u=1-.48*f*f,d=n?.96-.86*f:.7-.441*f;s(a(l*.37,0,.56-.22*f),a(l*u,0,d),.075,.012,.88+.19*(c%2))}n&&(s(a(l*.042,0,.27),a(l*.136,-.06,.665),.107,.046),s(a(l*.136,-.06,.657),a(l*.221,-.066,.686),.088,.068),s(a(l*.189,-.062,.671),a(l*.315,-.088,.62),.063,.004,.73),s(a(l*.176,-.068,.736),a(l*.176,-.068,.802),.032,.065,1.11),s(a(0,0,.23),a(l*.27,.018,.032),.084,.008,.94))}s(a(0,0,.139),a(0,0,.37),.055,.159,.88),s(a(0,0,.37),a(0,0,.543),.159,.062),n?(s(a(0,0,.759),a(0,0,.857),.047,.098),s(a(0,0,.819),a(0,0,.989),.014,.014),s(a(-.041,0,.94),a(.041,0,.94),.014,.014)):(s(a(0,-.018,.397),a(0,-.133,.65),.095,.055),s(a(0,-.131,.656),a(0,-.239,.668),.094,.068),s(a(0,-.205,.654),a(0,-.444,.586),.062,0,1.12))}function j1(e){for(let o=0;o<4;o++){let i=4.78-o*.54;e.box([0,0,o*.177-.183],[i,i,.724],o===0?q.stone:A(hc,1.27-o*.042))}for(let[o,i,a,s]of[[.897,2.77,.385,1.02],[1.146,2.54,.133,.92],[2.28,2.163,2.261,.94],[3.491,2.348,.22,.85],[3.694,2.681,.214,1.1],[3.837,2.445,.121,1.02]])e.box([0,0,o],[i,i,a],A(hc,s));for(let o of[-1,1])e.box([0,o*1.092,2.378],[1.427,.053,1.257],Te,v.iron),e.box([0,o*1.12,2.378],[1.312,.044,1.141],A(Te,1.24),v.iron);let[t,r]=O1;e.turn(0,0,[[3.89,.948,Te],[3.97,.948,Te],[4.024,.822,Do],[4.109,.827,Te],[t,.683,Te]],28);for(let o of[0,.5])e.tube([0,0,t+(r-t)*o],[0,0,t+(r-t)*(o+.5)],.675-o*.178,.675-(o+.5)*.178,A(Te,1.08-o*.085),v.iron,32);let n=(t+r)*.5;e.tube([0,0,n-.018],[0,0,n+.018],.599,.599,A(Te,.7),v.iron,32),e.turn(0,0,[[r,.494,Te],[r+.103,.58,Te],[r+.152,.576,Do],[r+.338,.777,Te],[r+.429,.79,Te],[r+.51,.674,Te],[r+.54,.135,Do]],28),G1(e,r+1.092,.58,A(Te,1.35)),gc(e,[0,0,r+1.663],2.239,!0)}function W1(e){let t=ui*.5+.09;return[[...Xo(e),ue(e*oo,Sr-t)],[ue(e*oo,Sr+t),...Yo(e)]]}function H1(e){let t=M["T29.06"],r=M["T29.07"];for(let n of[-1,1])for(let[o,i]of W1(n).entries()){let a=0,s=i.map((u,d)=>(d&&(a+=De(i[d-1],u)),a)),l=Math.round(a/r),c=1,f=i[0];for(let u=0;u<=l;u++){let d=a*u/l;for(;c<s.length-1&&s[c]<d;)c++;let m=We(i[c-1],i[c],(d-s[c-1])/(s[c]-s[c-1]));if(!(o===1&&u===l&&n===-1)){let p=u===0||u===l,h=p?.174:.128;e.post(m,t,h,q.plaster);let[y,g,b]=e.at(m,t);e.mesh.box([y,g,b],[h+.038,h+.038,.066],q.stone),p&&e.walls.push(ye(m,Ie,h,h))}if(u>0){for(let p of[.165,t-.174])e.rod(e.at(f,p),e.at(m,p),.038);for(let p=1;p<=5;p++){let h=We(f,m,p/6),[y,g,b]=e.at(h),x=[y,g,b+.158];e.mesh.tube(x,[y,g,b+t-.165],.026,.022,q.iron,v.iron,3)}e.walls.push(St(f,m,.123))}f=m}}}function yc(e){let t=eo,r=ge(e,t),n=new Gt(t,e,r),o=new J;j1(o);let i=Math.cos(Ie),a=Math.sin(Ie),s=(u,d,m)=>[u*i-d*a,d*i+u*a,m],l=o.data;for(let u=0;u<l.length;u+=Pt)l.set(s(l[u],l[u+1],l[u+2]),u),l.set(s(l[u+3],l[u+4],l[u+5]),u+3);H1(n);let c=n.mesh.data,f=new Float32Array(l.length+c.length);return f.set(l),f.set(c,l.length),{key:"pillar-1829",source:t,triangles:142,centre:t,angle:0,floor:r,walls:[ye(t,Ie,4.78,4.78),...n.walls],data:f}}var Dt=-6.827,bc=()=>[Ko[0]+Math.cos(Ie)*Dt,Ko[1]+Math.sin(Ie)*Dt];function xc(e){let t=new J,r=Ko,n=ge(e,r),{stone:o,plaster:i,iron:a,wood:s}=q,l=M["T29.05"]*.5;t.turn(0,0,[[-.27,l,o],[.197,l,o],[.257,l+.009,i],[.278,l-.157,o],[.081,l-.186,o],[.079,.001,o]],28),t.turn(0,0,[[.067,.431,Te],[.228,.438,Te],[.269,.278,Do],[.81,.151,Te],[.962,.481,Te],[1.064,.545,Te],[1.113,.404,Te],[1.193,.216,Do],[1.216,0,Te]],20),gc(t,[0,0,1.203],M["T29.04"],!1);let c=M["T29.02"],f=ge(e,bc())-n,u=f+M["T29.03"],d=f+M["T29.01"];for(let p of[-.375,.375]){let h=c*p;for(let y of[-.205,.203])t.tube([Dt+y*1.2,h,f-.112],[Dt+y,h,u],.043,.038,a,v.iron);t.box([Dt,h,u-.074],[.592,.06,.073],a),t.tube([Dt-.213,h,u-.104],[Dt-.315,h,d],.032,.029,a,v.iron)}for(let p=0;p<5;p++)t.box([Dt-.228+p*.114,0,u-.024],[.104,c,.048],A(s,1-.062*(p%2)),v.wood);for(let p=0;p<2;p++)t.box([Dt-.244-p*.042,0,d-.168+p*.115],[.042,c,.106],s,v.wood);let m=Array.from({length:24},(p,h)=>[r[0]+l*Math.cos(h*Math.PI/12),r[1]+l*Math.sin(h*Math.PI/12)]);return{key:"garden-basin",source:[463,-37],triangles:904,centre:r,floor:n,angle:Ie,walls:[m,ye(bc(),Ie,.647,c)],data:t.data}}var In=ir("Z03-B1"),Xi=.14,X1=M["T08.04"],[zo,_o]=In.slice(7,9),Fn=(X1+Xi)*.5/De(zo,_o),wc=[at(lo,[(zo[0]-_o[0])*Fn,(zo[1]-_o[1])*Fn]),at(lo,[(_o[0]-zo[0])*Fn,(_o[1]-zo[1])*Fn])],Y1=ir("Z03-O1"),Dn=Y1.map(e=>at(e,[5.33,-11.65]));function $1(e){let[t,r]=Dn,n=M["T08.01"],o=M["T08.02"],a=De(t,r)/6-o,s=pr(Dn,o+a),l=A(q.plaster,.94);for(let[c,f]of s.entries()){if(c%3===0){let[m,p,h]=e.at(f);e.mesh.box([m,p,h+.414],[a*2.7,a*2.95,n+.153],l),e.mesh.box([m,p,h+n+.033],[.422,.422,.116],q.stone),e.mesh.box([m,p,h+n+.115],[.329,.329,.054],l)}else e.post(f,n+.016,a);if(!c)continue;let u=s[c-1],d=.124;for(let m of[d,n-.053])e.rod(e.at(u,m),e.at(f,m),.052);for(let m=0;m<5;m++){let p=We(u,f,(m+.5)/5),h=y=>{let g=y*Math.PI/6,b=.192*Math.cos(g)/De(u,f);return e.at(at(p,[b*(f[0]-u[0]),b*(f[1]-u[1])]),n*.523+.212*Math.sin(g))};for(let y=0;y<12;y++)e.rod(h(y),h(y+1),.023);e.rod(e.at(p,d),e.at(p,n*.523-.21),.029),e.rod(e.at(p,n*.523+.21),e.at(p,n-.051),.029)}}e.walls.push(St(t,r,.282))}function K1(e,t){let r=M["T05.01"],n=[.689,.579,.443],o=pr(t,.544),i=o.map((a,s)=>{let l=o[Math.max(0,s-1)],c=o[Math.min(o.length-1,s+1)],f=s?Tt(l,a,1):Tt(a,c,1),u=s===o.length-1?f:Tt(a,c,1),[d,m]=at(f,u),p=r*.5/(d*f[0]+m*f[1]);return[at(a,[-d*p,-m*p]),at(a,[d*p,m*p])]});for(let a=1;a<o.length;a++){let[s,l]=i[a-1],[c,f]=i[a],u=a%6===0||t.length>2&&a<6?.021:.063;e.cap([e.at(s,.022),e.at(c,u),e.at(f,u),e.at(l,.022)],.134,A(n,1+.046*Math.sin(a*19))),u>.05&&e.rod(e.at(c,.058),e.at(f,.058),.033,A(q.wood,1.05),v.wood);for(let[d,m]of[[s,c],[l,f]])e.rod(e.at(d,.063),e.at(m,.063),.076,q.plaster,v.wood)}}function Z1(e){let t=ir("Z02-S2"),r=uo[1].at(-1),n=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...t.slice(1).map((i,a)=>[t[a],i]),[[875,-387],[873,-399]]];for(let i of n){let a=pr(i,1.37);for(let[s,l]of a.entries()){if(s%11>=7||De(l,r)<2.9)continue;let c=at(l,[2+Math.sin(s*7)*.78,Math.cos(s*3)*.65]),f=e.at(c,-.184),u=[f[0]+Math.cos(s)*.092,f[1]-.12,f[2]+.281+Math.sin(s*11)*.065],d=A(q.stone,.68+.23*Math.cos(s*7));e.mesh.tube(f,u,.87,.41,d,v.matte,6),e.mesh.tube(u,[u[0]+.12,u[1]-.09,u[2]+.087],.41,0,d,v.matte,6)}}let o=M["T09.04"];for(let[i,a]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let s=-4;s<=4;s++){let l=at(a,[Math.cos(i*11+s)*.654,s*.61]),c=e.at(l,-.094),f=[c[0]-.064,c[1]+.137,c[2]+o*(.84+.25*Math.cos(i*8+s))],u=[.275+.052*Math.sin(i+s),.364+.068*Math.cos(s),.143];e.mesh.tube(c,f,.51,.339,u,v.matte,5),e.mesh.tube(f,[f[0]+.17,f[1],f[2]+.18],.339,0,A(u,1.19),v.matte,5)}}function vc(e){let t=[790,-235],r=new Gt(t,e);$1(r);let n=M["T08.01"],o=We(Dn[1],In[1],.12);for(let a of[.154,n-.031])r.rod(r.at(Dn[1],a),r.at(o,a),.047);To(r,[o,...In.slice(1,8),wc[0]],n,2.38,q.iron,8,Xi),To(r,[wc[1],...In.slice(8)],n,2.38,q.iron,8,Xi);for(let a of uo)K1(r,a);let i=ye(uo[1].at(-1),0,M["T05.05"],M["T05.05"]);return r.cap(i.map(a=>r.at(a,.031)),.106,[.644,.563,.431]),Z1(r),{key:"volga-rail",source:t,triangles:60364,angle:0,centre:t,floor:0,walls:r.walls,data:r.mesh.data}}var st=[.725,.646,.516],jr=[.647,.565,.454],Qe=[.847,.783,.672],Tc=[.673,.417,.294],Mc=[.275,.326,.298];function J1(e){let{edge:t,top:r,opening:n}=me,o=36;function i(s,l,c=0,f=0){let u=Math.PI*(l/o-.5),d=Math.sin(u)*n;return[s*(t+f),d+c*Math.sin(u),ci(s*t,d)-r+c*Math.cos(u)]}let a=s=>[s[0],s[1],-.36];for(let s=1;s<=o;s++){let l=A(st,.876+.09*Math.sin(s*37));e.quad(i(1,s-1),i(-1,s-1),i(-1,s),i(1,s),l);for(let c of[-1,1]){let f=i(c,s-1),u=i(c,s);e.quad(f,u,a(u),a(f),jr);let d=i(c,s-1,0,.126),m=i(c,s,0,.126),p=i(c,s-1,.57,.126),h=i(c,s,.57,.126);e.quad(d,m,h,p,A(Qe,.92+.076*Math.sin(s*3.47))),e.quad(f,u,m,d,st),e.quad(p,h,i(c,s,.57),i(c,s-1,.57),jr)}}}function Q1(e,t){let{edge:r,clear:n,start:o,end:i}=me,a=r-n,s=t*(r+n)*.5,l=i-o,c=(o+i)/2;e.box([s,c,.096],[a*.939,l,.204],st);for(let f of[.323,.931,1.05])e.box([s,c,f],[.086,l,.072],q.iron,v.iron);for(let f=0;f<=16;f++){let u=o+.29+(l-.58)*f/16;if(f%4===0?(e.box([s,u,.552],[a*.89,.48,1.113],Qe),e.box([s,u,1.13],[a,.569,.105],st),e.box([s,u,1.204],[a*.8,.486,.072],Qe)):e.box([s,u,.656],[.121,.121,.986],q.iron,v.iron),f!==16)for(let d=1;d<=10;d++){let m=u+d*(l-.58)/176;e.box([s,m,.619],[.039,.039,.693],q.iron,v.iron)}}}function Ec(){let e=new J,{edge:t,start:r,end:n,opening:o}=me;e.box([0,(r+n)/2,-.216],[2*t,n-r,.44],st),e.box([0,(r+n)/2,-.497],[2*t+.332,n-r,.176],Qe);for(let i of[-1,1]){let a=i>0?n:r,s=Math.abs(a)-o,l=(a+i*o)/2;e.box([0,l,-6.2],[2*t,s,11.413],jr);for(let c of[-1,1]){let f=c*(t+.084);e.box([f,l,-1.03],[.265,s,.39],st),e.box([f,l,-.745],[.36,s,.213],Qe);for(let u=0;u<20;u++){let d=-1.426-u*.449;e.box([c*(t+.016),l,d],[.14,s-.025,.435],A(st,.94+.051*Math.sin(u*23+i)))}e.box([f,i*(o+.276),-8.67],[.29,.552,4.09],Qe),e.box([f,i*(o+.483),-6.64],[.46,.96,.287],st)}Q1(e,i)}return J1(e),{key:"volga-stone",source:[663.8,19.1],triangles:2512,centre:tr,angle:rr,floor:me.top,walls:[],data:e.data}}function eu(e,t,r){let n=M["T25.05"];for(let o of[-1,1]){e.box([t+o*.437,0,r+n*.404],[.095,.978,n*.81],q.chalk,v.wood);for(let i=0;i<5;i++){let a=r+.157+i*.326;e.tube([t+o*.49,-.466,a+.107],[t+o*.49,.466,a-.11],.069,.069,q.iron,v.wood,5)}e.triangle([t-.497,o*.49,r+n*.804],[t+.497,o*.49,r+n*.804],[t,o*.49,r+n-.042],q.chalk,v.wood),e.quad([t,-.584,r+n],[t,.584,r+n],[t+o*.595,.584,r+n*.799],[t+o*.595,-.584,r+n*.799],Mc,v.iron)}e.box([t,.466,r+n*.405],[.911,.07,n*.805],q.wood,v.wood),e.box([t,.418,r+.733],[.671,.05,1.388],A(q.wood,.32),v.wood)}function tu(e,t){let r=M["T26.03"],n=M["T25.06"],o=me.top-Qr.base,i=-t-r/2;e.box([i,0,o-.179],[r+.061,n,.356],A(q.wood,.82),v.wood);for(let a of[-1,1]){e.box([i,a*n*.478,o+.795],[r,.069,.11],q.iron,v.iron),e.tube([-t,-a*n*.358,o-3.61],[-t-r*.79,-a*n*.358,o-.19],.127,.127,q.wood,v.wood);for(let s=0;s<7;s++)e.box([-t-s*r/6,a*n*.478,o+.39],[.071,.071,.891],q.iron,v.iron)}eu(e,i-.725,o)}function ru(e,t,r){let o=me.top-Qr.base+2.69;e.box([t,0,o-1.355],[.22,2*1.77,2.77],Tc);for(let i=1;i<=20;i++){let a=(s,l,c)=>[c,Math.cos(s*Math.PI/20)*l,o+Math.sin(s*Math.PI/20)*l];e.triangle([t+.121,0,o],a(i,1.77,t+.121),a(i-1,1.77,t+.121),Tc),e.quad(a(i-1,1.77,t+.21),a(i,1.77,t+.21),a(i,1.77+.383,t+.21),a(i-1,1.77+.383,t+.21),A(Qe,i%2?.92:1))}for(let i of[-1,1])e.box([t,i*(1.77+.196),o-1.406],[.419,.387,2.842],Qe);for(let i=1;i<23;i++){let a=i*.186-2.706,s=a<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-a*a));s>0&&e.box([t+.136,0,o+a],[.033,s*2,.011],jr)}e.box([-t,0,o-1.27],[.319,1.639,2.656],A(q.wood,.58),v.wood);for(let i of[o-.37,o-2.13])e.box([-t-.177,0,i],[.09,1.64,.073],q.iron,v.iron);for(let i of[-1,1])e.box([-t-.08,i*.899,o-1.27],[.31,.182,2.793],st);e.box([-t,0,o+.147],[.531,2.239,.21],Qe);for(let i of[-1,1])for(let a of[-.57,0,.57])e.box([a*t,i*r,2.76],[.71,.196,1.014],jr),e.box([a*t,i*(r+.107),2.556],[.353,.04,.647],q.iron)}function kc(){let{width:e,depth:t,u:r,v:n}=Qr,o=za(r,n),i=new J,s=(Math.min(e,t)+.84)*.5*Math.tan(M["T25.03"]*Math.PI/180),l=M["T25.04"]-s,c=e*.5,f=t*.5;i.box([0,0,(l-1.55)/2],[e,t,l+1.55],A(Qe,.938)),i.box([0,0,-.094],[e+.491,t+.491,2.29],st);for(let[u,d,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[l-.52,.425,.416],[l-.178,.289,.714]])i.box([0,0,u],[e+m,t+m,d],u>4?Qe:st);for(let u of[-1,1]){for(let d of[-1,1]){i.box([u*(c-.461),d*(f-.461),l*.48],[1.227,1.227,l*.96],st);for(let m of[1.328,5.48,10.5,l-.691])i.box([u*(c-.461),d*(f-.461),m],[1.391,1.391,.304],Qe)}for(let d of[7.705,12.676])for(let m of[-1,0,1]){let p=d>11?1.179:1.689;for(let h of[0,1]){if(!h&&m===0&&d<10)continue;let y=u*(h?f:c),g=(b,x,w,E,P)=>{let S=h?[m*4.06,y+u*b,d+E]:[y+u*b,m*4.06,d+E];i.box(S,h?[w,x,p]:[x,w,p],P)};g(.016,.16,1.19,0,jr),g(.102,.039,.897,0,A(q.panes,.716));for(let b of[-.272,0,.272])i.box(h?[m*4.06+b,y+u*.142,d]:[y+u*.142,m*4.06+b,d],[.045,.045,p+.023],q.iron,v.iron);i.box(h?[m*4.06,y,d-p*.5]:[y,m*4.06,d-p*.5],h?[1.38,.331,.15]:[.331,1.38,.15],Qe)}}}return ru(i,c,f),tu(i,c),wt(i,[0,0,l],e+.84,t+.84,s,Mc),{key:"volga",source:[698,2.8],triangles:2716,centre:o,angle:rr,floor:Qr.base,walls:[ye(o,rr,e+.52,t+.52)],data:i.data}}var Ac=new Map([...pc,[Hi.key,uc],[Vi.key,Cs],[Wi.key,ac],[Ho.key,Fa],["volga-stone",Ec],["volga",kc],["volga-rail",vc],["pillar-1829",yc],["garden-basin",xc]]);function Pc(e,t,r){let n=r.linden.map(c=>{let f=e.draws.find(u=>u.start===c&&u.offset>0);if(!f)throw new Error("В выпуске не найдена ближняя модель липы.");return f}),o=0,i=0;for(let c of n){let f=1/0,u=-1/0;for(let d=c.start;d<c.start+c.length;d++){let m=t.indices[d]*3;o=Math.max(o,t.xyz[m+1]),f=Math.min(f,t.xyz[m]),u=Math.max(u,t.xyz[m])}i=Math.max(i,u-f)}if(!(i>0&&o>0))throw new Error("Пустая модель липы.");let a=t.instances.length/8,s=new Float32Array(t.instances.length+(fi.length+Zo.length)*8);s.set(t.instances);function l(c,f){let u=r.members.get(c)?.[0];if(!u)return;let d=new Map;for(let m of f){let[p,h]=m.root,y=Math.floor(p/36)+Math.floor(h/36)*128,g=d.get(y)??[];g.push(m),d.set(y,g)}for(let m of d.values()){let p=a,h=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let{root:[y,g],angle:b,width:x,height:w}of m){let E=he(e.heights,y,-g);if(!E||E<0)throw new Error("Посадка за границей суши.");let P=x/i;s.set([y,E,-g,b,P,w/o,P,.975+.052*Math.sin(y*11+g)],8*a++);let S=x*.65;h[0]=Math.min(h[0],y-S),h[1]=Math.min(h[1],E-1),h[2]=Math.min(h[2],-g-S),h[3]=Math.max(h[3],y+S),h[4]=Math.max(h[4],E+w+.14),h[5]=Math.max(h[5],-g+S),e.barriers.push({id:u,circle:[y,-g,.23*P]})}for(let y of n)e.draws.push({...y,box:[...h],offset:p,count:m.length})}}l("pillar-1829",fi),l("volga-rail",Zo),t.instances=s}function ou(e,[t,r],n,o,i){let a=e.filter(s=>s.pass==="masonry"&&s.offset===0&&s.box[0]>=t-n&&s.box[3]<=t+n&&s.box[2]>=-r-o&&s.box[5]<=-r+o);if(a.reduce((s,l)=>s+l.length,0)!==i*3)throw new Error("Изменилась геометрия базового выпуска. Проверьте привязку Стрелки.");return a}function Yi(e,[t,r,n],o=!1){let i=0;if(e.draws=e.draws.filter(a=>a.start<r||a.start>=n||a.pass!=="masonry"||a.offset!==0?!0:(i+=a.length,!1)),i!==n-r)throw new Error("Выпуски замены и геометрии не совпадают.");o||(e.barriers=e.barriers.filter(a=>a.id!==t))}function $i(e){let{landmark:t,belfry:r}=e.place??{};return $e(e.year)&&t?.key==="usp-19"&&r?.key==="bell-19"&&[t,r].every(n=>e.barriers.some(o=>o.id===n.id))}function Rc(e,t,r){let n=e.place;if(!$i(e)||!n?.belfry)return;let o=n.belfry,i=r?[us(e,t.instances,r.values)]:[];if(r){e.paving=r.paving,e.barriers=[...e.barriers,...r.barriers];for(let x of r.retired)Yi(e,x);let b=r.members.get("demidov-law");if(b){let x=[xt.east,xt.north],w=(R,C)=>he(e.heights,R,-C),E=ge(w,x),{walls:P,data:S}=Ys(w,E);i.push(An({centre:x,floor:E,data:S,angle:xt.angle}));for(let R of P)e.barriers.push({id:b[0],points:R.toReversed().map(([C,z])=>[C,-z])})}for(let x of r.skyline){let w=r.members.get(x.key),E=ec(x.key,(P,S)=>he(e.heights,P,-S),x.floor);if(w){if(w[0]!==x.id)throw new Error("В выпуске изменились церкви за садом.");Yi(e,w,!E?.includesBase)}if(i.push(Xs(x)),E){i.push(An({...x,data:E.data}));for(let P of E.walls)e.barriers.push({id:x.id,points:P.toReversed().map(([S,R])=>[S,-R])})}}}let[a,s]=er,[l,c]=si;if(Math.hypot(o.x-l,o.z+c)>.01)throw new Error("Изменилась привязка колокольни.");let f=ou(e.draws,si,9.33,9.33,13272),u=Math.min(...f.map(b=>b.box[1])),d=Math.max(...f.map(b=>b.box[4])),m=Ra/(d-u),p=ge((b,x)=>he(e.heights,b,-x),er),h=a-l,y=c-s,g=new Set;for(let b of f){for(let x=b.start;x<b.start+b.length;x++){let w=t.indices[x];if(g.has(w))continue;g.add(w);let E=3*w;t.xyz[E]+=h,t.xyz[E+1]=p+(t.xyz[E+1]-u)*m,t.xyz[E+2]+=y;let P=4*w,S=t.normals,R=127/(Math.hypot(S[P],S[P+1]/m,S[P+2])||127);S[P]=Math.round(S[P]*R),S[P+1]=Math.round(S[P+1]/m*R),S[P+2]=Math.round(S[P+2]*R)}for(let x of[0,3])b.box[x]+=h,b.box[x+1]=p+(b.box[x+1]-u)*m,b.box[x+2]+=y}if(e.barriers=e.barriers.map(b=>b.id===o.id&&"points"in b?{id:b.id,points:b.points.map(([x,w])=>[x+h,w+y])}:b),e.place={...n,belfry:{...o,x:a,z:-s}},e.probe=[a+14,p+4.5,-s],r)for(let[b,x]of Ac){let w=r.members.get(b);if(!w)continue;let[E,P,S]=w,R=x((C,z)=>he(e.heights,C,-z));if(S-P!==R.triangles*3)throw new Error("Изменилась модель "+b);Yi(e,w);for(let C of R.walls)e.barriers.push({id:E,points:C.toReversed().map(([z,k])=>[z,-k])});i.push(An(R))}r&&Pc(e,t,r),Hs(e,t,i)}var Sc=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],zn=Sc.length,Lc=/^[a-z0-9_-]{1,60}$/,Ki=[586,16,400,512];async function Fc(e,t,r,n){D(de(e)&&e.era===r.terrain&&Pe(e.bounds,4)&&e.bounds.every((u,d)=>u===n[d])&&oi(e.heights,n)&&Pe(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&Pe(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(Jr),"план местности");let o=[],i=new Set,a=e.growth;D(a===void 0||de(a),"посадки");let s=a&&Object.hasOwn(a,t)?a[t]:{};D(de(s),"посадки этого года");let l=new Map;for(let[u,d]of Object.entries(s))D(/^[1-9]\d{0,8}$/.test(u)&&typeof d=="number"&&d>=.45&&d<1,"размер посадки"),l.set(Number(u),d);let c=0;for(let u of e.entries){D(Array.isArray(u)&&u.length===6,"размещение");let[d,m,p,h,y,g]=u;if(D(Number.isInteger(d)&&d>c&&d<=4294967295&&typeof m=="string"&&Lc.test(m)&&Number.isInteger(p)&&Number.isInteger(h)&&p<h&&Pe(y,zn)&&y.slice(4,8).every(b=>b>0)&&(g===null||de(g)),"объект календаря"),c=d,!(t<p||t>=h)){if(g!==null){if(D(!l.has(d),"посадка не может перемещаться"),!Object.hasOwn(g,t))continue;let b=g[t];D(Pe(b,2),"положение на реке");let x=y.slice();x[0]=b[0],x[2]=b[1],o.push({id:d,key:m,transform:x})}else if(l.has(d)){D(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(m),"вид посадки");let b=y.slice(),x=l.get(d)??1;for(let w=4;w<=6;w++)b[w]*=x;o.push({id:d,key:m,transform:b})}else o.push({id:d,key:m,transform:y});i.add(d)}}D(o.length===r.objects,"число объектов");for(let u of l.keys())D(i.has(u),"посадка вне своего интервала");let f=new DataView(new ArrayBuffer(o.length*4));for(let[u,{id:d}]of o.entries())f.setUint32(u*4,d,!0);await Rt(f.buffer,{bytes:f.byteLength,sha256:r.selection},"состав квартала");for(let u of[r.landmark,r.belfry])u&&D(o.some(d=>d.id===u.id&&d.key===u.key&&d.transform[0]===u.x&&d.transform[2]===u.z),"ориентир");return D(r.chambers===o.some(u=>u.key==="chambers"),"палаты"),{active:o,heights:e.heights,bounds:n,barriers:e.barriers.filter(u=>i.has(u.id)).map(u=>{let d=l.get(u.id);if(d===void 0)return u;D("circle"in u,"ствол посадки");let[m,p,h]=u.circle;return{id:u.id,circle:[m,p,h*d]}}),sun:e.sun,cover:e.texture}}function Ic(e){D(e.byteLength>=20,"заголовок слоя");let t=new DataView(e).getUint32(0,!0);D(t>0&&t<=128*1024&&t+20<=e.byteLength,"описание слоя");let r=Ot(e.slice(4,4+t));D(de(r)&&de(r.entries)&&Array.isArray(r.draws)&&r.draws.every(Ar),"пакет моделей");let n=new Map,o=r.draws.slice();for(let[a,s]of Object.entries(r.entries)){let l=Array.isArray(s)?s:[s];D(Lc.test(a)&&l.length>0&&l.every(Ar),"шаблон объекта"),n.set(a,l),o.push(...l)}D(o.length>0&&o.every(a=>!a.cull&&!a.omitFromProbe&&a.count===1&&a.offset===0),"группы слоя");let i=e.slice(4+t);return{base:r.draws,prototypes:n,mesh:Pr(i,{draws:o,byteLength:i.byteLength})}}function nu(e,t,r){let[n,o,i,a,s,l,c]=r,f=Math.cos(a),u=Math.sin(a),d=r[11],m=(t[0]+t[3])*s*.5,p=(t[2]+t[5])*c*.5,h=(t[3]-t[0])*s*.5,y=(t[5]-t[2])*c*.5,g=n+f*m+u*p,b=i-u*m+f*p,x=Math.abs(f)*h+Math.abs(u)*y,w=Math.abs(u)*h+Math.abs(f)*y;e[0]=Math.min(e[0],g-x),e[1]=Math.min(e[1],o+t[1]*l+m*d-Math.abs(d)*h),e[2]=Math.min(e[2],b-w),e[3]=Math.max(e[3],g+x),e[4]=Math.max(e[4],o+t[4]*l+m*d+Math.abs(d)*h),e[5]=Math.max(e[5],b+w)}function iu(e,t,r,n){let o=new Map;function i(a){let{transform:s,key:l}=a,c=r.get(l);D(c,l);let f=a.id===0?24:l.endsWith("-far")?144:l.endsWith("-near")?36:64,u=a.id===t.landmark?.id,d=`${l}/${Math.floor(s[0]/f)}/${Math.floor(s[2]/f)}/${Number(u)}`,m=o.get(d);m||(m={parts:c,boxes:c.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:u},o.set(d,m)),m.rows.push(s);for(let p=0;p<c.length;p++)nu(m.boxes[p],c[p].box,s)}for(let a of e.active)i(a);for(let a of n)i(a);return o.values()}function Dc(e,t,r,n,o){let i=0,a=0;for(let{mesh:R}of n)i+=R.xyz.length/3,a+=R.indices.length;let s=1+r.active.length+o.length,l=i*24+a*4+s*zn*4;D(l<=64*1024*1024,"память сцены");let c={xyz:new Float32Array(i*3),normals:new Int8Array(i*4),paint:new Uint8Array(i*4),uv:new Uint16Array(i*2),indices:new Uint32Array(a),instances:new Float32Array(s*zn)},f=[],u=new Map,d=0,m=0;for(let{mesh:R,base:C,prototypes:z}of n){c.xyz.set(R.xyz,d*3),c.normals.set(R.normals,d*4),c.paint.set(R.paint,d*4),c.uv.set(R.uv,d*2);for(let F=0;F<R.indices.length;F++)c.indices[m+F]=R.indices[F]+d;let k=F=>({...F,start:F.start+m});f.push(...C.map(k));for(let[F,I]of z){D(!u.has(F),"дублирующаяся модель");let _=F==="demidov-fire"?1:F==="demidov-works"?.72:F==="demidov-remains"?.51:0;u.set(F,I.map(G=>{let B=k(G);return _&&B.pass==="masonry"&&(B.soot=_),B}))}d+=R.xyz.length/3,m+=R.indices.length}c.instances.set(Sc);let p=1;for(let R of iu(r,t,u,o)){let C=R.rows.length;for(let[z,k]of R.parts.entries()){let F={...k,box:R.boxes[z],offset:p,count:C};F.pass==="meadow"&&(F.box[1]-=.5),R.omit&&(F.omitFromProbe=!0),f.push(F)}for(let z of R.rows)c.instances.set(z,p++*zn)}D(p===s,"диапазоны экземпляров");let h=t.landmark?.x??719,y=t.landmark?.z??282,g=he(r.heights,h,y);D(g!==null,"опора для отражений");let{bounds:b,heights:x,barriers:w,sun:E,cover:P}=r,S=Wo({version:1,year:e,coordinates:"east,up,south/m",bounds:b,lightRect:Ki,sun:E,cover:P,byteLength:l,heights:x,barriers:w,draws:f,probe:[h,g+4.5,y],place:t},e);return{mesh:c,scene:S}}function zc(e,t){let r=document.createElement("canvas");r.width=e,r.height=t;let n=r.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!n)throw new Error("Браузер не поддерживает построение плана квартала.");return n}function _c(e,t,r){let[,,,n,o]=e.cover,i=zc(n,o);for(let l of t)D(l.width===n&&l.height===o,"размер покрытия");i.drawImage(t[0],0,0);let a=i.getImageData(0,0,n,o),s=a.data;if(t.length===2){i.drawImage(t[1],0,0);let l=i.getImageData(0,0,n,o).data;for(let c=0;c<s.length;c++)s[c]=Math.round(s[c]+(l[c]-s[c])*r)}return a}function Bc(e,t){let[r,n,o,i]=e.bounds,[a,s,l,c]=e.cover,f=83667;function u(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}let d=[],m=Math.floor((o-r+40)*(i-n+40)*1.24);for(let p=0;p<m;p++){let h=r-20+u()*(o-r+40),y=n-20+u()*(i-n+40),g=u(),b=u()+u()+u()-1.5,x=u()*Math.PI*2,w=u(),E=u(),P=4*(Math.round((y-s)/l)*c+Math.round((h-a)/l)),S=Math.min(1,(t[P+1]-t[P]-6)/19);if(!(S>0))continue;let R=Math.sin(h*.71+y*.48)+Math.cos(y*1.35+.6*Math.sin(h*.53))+Math.sin(y*.29+h*.37);if(S*(.52+.22*R)<=g)continue;let C=he(e.heights,h,y);if(C===null||C<=.19)continue;let z=Math.max(.39,Math.min(1.73,.88+.13*R+.54*b));d.push({id:0,key:E<.043?"flower":"blade",transform:[h,C-.017,y,x,z,z,z,.7+.38*w+.023*R,1,1,1,0,1,1,1,0]})}return d}function Zi(e,t=Ki){let[r,n,o,i]=t,a=e.heights.district?1:2,s=a*o,l=a*i,c=zc(s,l);c.fillStyle="#e9e9e9",c.fillRect(0,0,s,l);let f=h=>(h-r)*a,u=h=>(h-n)*a;for(let h of e.barriers){if(!("circle"in h))continue;let[y,g,b]=h.circle,x=(2+6.5*b)*a,w=c.createRadialGradient(f(y),u(g),0,f(y),u(g),x);w.addColorStop(0,"#0000008c"),w.addColorStop(1,"#00000000"),c.fillStyle=w,c.fillRect(f(y)-x,u(g)-x,x*2,x*2)}c.fillStyle="#5c5c5c",c.shadowColor="#000000cb",c.shadowBlur=3*a;for(let h of e.barriers)if("points"in h){c.beginPath();for(let[y,g]of h.points)c.lineTo(f(y),u(g));c.closePath(),c.fill()}let d=c.getImageData(0,0,s,l),m=d.data,p=e.heights;for(let h=0;h<l;h++){let y=(n+(h+.5)/a-p.z)/p.pitch,g=Math.floor(y);for(let b=0;b<s;b++){let x=(r+(b+.5)/a-p.x)/p.pitch,w=Math.floor(x),E=(h*s+b)*4;if(m[E]=255,m[E+2]=0,w<0||g<0||w>=p.width-1||g>=p.depth-1)continue;let P=g*p.width+w,S=p.samples,R=p.district?S[P+(x-w+y-g>1?p.width+1:0)]:S[P+(x-w>y-g?1:p.width)],C=Math.hypot(R-S[P+(p.district?p.width:0)],S[P+(p.district?1:p.width+1)]-R)/p.pitch;m[E+2]=230*C,m[E+1]*=1-.14*Math.min(C,1)}}return d}async function Bn(e,t,r,n){let o=document.getElementById(`file-${e}`);if(o){let l=o.textContent.trim();D(l.length<=Math.ceil(r/3)*4,e);let c=atob(l),f=new Uint8Array(c.length);for(let u=0;u<c.length;u++)f[u]=c.charCodeAt(u);return f.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let i=e==="manifest.json"?"walk.json":e,a={asset:i,expectedVersion:t.slice(0,16)},s;try{let l=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${t.slice(0,16)}`;s=await fetch(l,{signal:n,credentials:"omit",redirect:"error",cache:"default"});let c=jo(s,i,t);return await vo(c,r)}catch(l){throw n.aborted&&n.reason?.name==="TimeoutError"?new pe("TIMEOUT","fetch",a):(n.throwIfAborted(),ot(l,"FETCH","fetch",a))}}async function au(e,t,r){let n=0;async function o(){for(;n<e.length;)t.throwIfAborted(),await r(e[n++])}await Promise.all(Array.from({length:Math.min(4,e.length)},o))}function Vc({images:e,mesh:t,square:r}){if(r){let n=new Set(Object.values(t).map(o=>o.buffer));for(let o of n)"transfer"in o&&typeof o.transfer=="function"&&o.transfer(0)}for(let n of Object.values(e))n!==e.cover&&n.close();return e.cover}async function Uc(e){xa(!0);let t=await Bn("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return ka(Ot(await Rt(t,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:t.byteLength},"walk.json")),"web")}var _n=class{#e=new Map;#t;#r=0;constructor(t=6*1024*1024){this.#t=t}get bytes(){return this.#r}get(t){let r=this.#e.get(t);return r&&(this.#e.delete(t),this.#e.set(t,r)),r}keep(t,r){if(!(r.byteLength>this.#t||this.#e.has(t))){for(let[n,o]of this.#e){if(this.#r+r.byteLength<=this.#t)break;this.#e.delete(n),this.#r-=o.byteLength}this.#e.set(t,r),this.#r+=r.byteLength}}};async function Ji(e,t,r){try{D(e.byteLength>=18,"gzip");let n=new DataView(e).getUint32(e.byteLength-4,!0);D(n>0&&n<=t,"размер слоя");let o=await Vr(e,n);return D(o.byteLength===n,"распаковка"),o}catch(n){throw ot(n,"GZIP_STREAM","unpack",{asset:r,bytes:e.byteLength})}}async function Cc(e,t,r,n,o,i){let a=new AbortController,s=AbortSignal.any([r,a.signal]);s.throwIfAborted(),D(Jt(t,e),"нет даты в календаре");let l=e.calendar[t],c={},f=new Set;async function u(y){let g=e.files[y],b=y.startsWith("cal-")?i:void 0,x=b?.get(g.sha256);if(x)return x;let w=await Rt(await Bn(y,g.sha256,g.bytes,s),g,y);return s.throwIfAborted(),b?.keep(g.sha256,w),w}async function d(y){let g=typeof y=="string"?new Blob([await u(y)],{type:"image/webp"}):y;s.throwIfAborted();let b=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new pe("WEBP_DECODE","image",typeof y=="string"?{asset:y,expectedVersion:e.files[y].sha256.slice(0,16)}:{})});return s.aborted&&(b.close(),s.throwIfAborted()),f.add(b),D(b.width>0&&b.width<=4096&&b.height>0&&b.height<=4096,"размер материала"),b}let m=0;async function p(y,g){await au(y,s,async b=>{await g(b),s.aborted||n(14+Math.round(68*(++m/y.length)))}),s.throwIfAborted()}let h=le.filter(y=>!Qt(y)&&!o?.(y));try{if(Je(t)){let z=e.editions[t],k=Wo(Ot(await u(z.scene)),t);D(k.bounds.every((W,ie)=>W===e.zone.bounds[ie])&&(!e.sites||k.selection===l.selection),"контур и состав квартала"),k.place=l,s.throwIfAborted(),n(14);let F,I=$i(k),_=le.filter(W=>(Qt(W)||h.includes(W))&&!(I&&(W==="reflection"||W==="walls"||W==="landlight"))),G,B,j=["geometry"];if(I&&j.push("district"),j.push(..._),await p(j,async W=>{W==="geometry"?F=Pr(await Ji(await u(z.geometry),k.byteLength,z.geometry),k):W==="district"?B=await js(s):c[W]=await d(Qn(t,W))}),D(F&&_.every(W=>c[W])&&(!I||B),"комплект"),$e(t)){let{heights:W,bounds:ie,barriers:Y}=k;Rc(k,F,B),G=Ls(k,e,{heights:W,bounds:ie,barriers:Y}),I&&(c.landlight=await d(Zi(k,k.lightRect)))}return D(c.cover&&c.landlight&&c.cover.width===k.cover[3]&&c.cover.height===k.cover[4],"координаты земли"),{scene:G?{...k,barriers:[...k.barriers,...G.barriers]}:k,mesh:F,images:{...c,cover:c.cover,landlight:c.landlight},square:G}}let y=await Fc(Ot(await Ji(await u(l.plan),4*1024*1024,l.plan)),t,l,e.zone.bounds);s.throwIfAborted(),n(14);let g=[],b=new Map,x=[];for(let z of h)x.push(async()=>{c[z]=await d(Qn(Vt,z))});for(let[z,k]of l.maps.entries())x.push(async()=>{g[z]=await d(k)});let w=[l.ground,ti,...l.layers];for(let z of w)x.push(async()=>{let k=await Ji(await u(z),8388608,z);s.throwIfAborted(),b.set(z,Ic(k))});await p(x,z=>z()),D(1+x.length===h.length+ri(l).length,"опись слоёв");let E=_c(y,g,l.blend);for(let z of g)z.close(),f.delete(z);let P=w.map(z=>{let k=b.get(z);return D(k,z),k}),S=Dc(t,l,y,P,Bc(y,E.data)),R=await d(E),C=await d(Zi(y));return s.throwIfAborted(),n(84),{...S,images:{...c,cover:R,landlight:C}}}catch(y){a.abort();for(let g of f)g.close();throw y}}var Vn=class{#e;#t=null;#r;#o=!1;constructor(t,r){this.#e=t,this.#r=r}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let t=this.#t;this.#t=null,t?.controller.abort()}dispose(){this.#o||(this.#o=!0,this.cancel(),this.#r.release(this.#e))}reposition(t){if(this.#o||this.#t||t.year!==this.#e.world.year)return!1;let r={...this.#e,world:t};try{this.#r.paint(r)}catch{return this.#r.paint(this.#e),!1}return this.#e=r,!0}select(t){if(this.#o||t===this.pending||(this.cancel(),t===this.current.world.year))return;let r={year:t,controller:new AbortController};return this.#t=r,this.#n(r)}async#n(t){let r=this.#r,n=this.current,o=t.controller.signal,i;try{if(i=await r.prepare(t.year,n.world.pose,o),this.#t!==t)return;if(i.visit.world.year!==t.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await r.nextFrame(o),this.#t!==t)return;try{r.paint(i.visit)}catch(a){throw r.paint(n),a}}catch(a){this.#t===t&&(this.#t=null,t.controller.abort(),r.failed(t.year,a));return}finally{i&&this.#t!==t&&r.release(i.visit)}this.#e=i.visit,this.#t=null;try{r.commit(i.visit,i.message)}finally{r.release(n)}}};function vr(e){return new Promise((t,r)=>{e.throwIfAborted();let n=requestAnimationFrame(()=>{e.removeEventListener("abort",o),t()}),o=()=>{cancelAnimationFrame(n),r(e.reason)};e.addEventListener("abort",o,{once:!0})})}var Qi={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function Un(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function Cn(e,t){if(Je(t))return Qi[t];let r=e.calendar[t],n=Un(r),o=r.landmark?.name??n,i=c=>c.startsWith("Успенский")?c:c.replace(/^./u,f=>f.toLocaleLowerCase("ru")),a=r.belfry?` Рядом стоит ${i(r.belfry.name)}.`:"",s=r.landmark?`В центре участка — ${i(o)}.${a}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!r.landmark){let c=e.years.find(u=>u>t&&e.calendar[u].landmark);r.chambers&&(s="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let f=c&&e.calendar[c].landmark;f&&(s+=` В ${c} году в реконструкции появится ${i(f.name)}.`)}let l=r.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:o,landmark:n,story:s,route:l}}function Nc(e,t){let r=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:n,z:o,yaw:i}=t.pose,a=t.ground.safe(n,o,t.onBridge?"deck":"ground");if(!a)return r;let s=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[l,c]of s){let f=i+l*Math.PI/2,u=Math.sin(f)*1.6,d=-Math.cos(f)*1.6,m=t.ground.move(a,u,d);if(Math.hypot(m.x-n-u,m.z-o-d)<1e-6)return`${r} Можно пройти ${c}.`}return r}function qc(e,t){let r=k=>{let F=e.querySelector(`#${k}`);if(!F)throw new Error(`Нет элемента календаря ${k}`);return F},n=r("calendar"),o=r("highlights"),i=r("chronology"),a=r("dateGrid"),s=r("century"),l=r("older"),c=r("newer"),f=r("backToEras"),u=new Map,d=new Map,m=[],p=0,h,y=k=>Math.ceil(k/100),g=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function b(k){a.replaceChildren(),s.replaceChildren(),u.clear(),d.clear(),m=k.years,r("calendarLabel").textContent=`Все ${m.length} дат`,r("dateRange").textContent=`${m[0]}–${m.at(-1)}`;for(let[F,I]of m.entries()){let _=y(I),G=d.get(_);if(!G){let W=`${g[_-11]} век`,ie=m.filter(U=>y(U)===_),Y=`${W} · ${ie[0]}–${ie.at(-1)}`;s.add(new Option(Y,String(_))),G=document.createElement("div"),G.className="date-group",G.setAttribute("role","group"),G.setAttribute("aria-label",W),a.append(G),d.set(_,G)}let B=document.createElement("button"),j=Cn(k,I).title;B.type="button",B.className="calendar-year",B.dataset.date=String(I),B.tabIndex=-1,B.textContent=String(I),B.setAttribute("aria-label",`${I} год. ${j}`),B.title=j,B.addEventListener("click",()=>t(I)),B.addEventListener("keydown",W=>S(W,F)),B.addEventListener("focus",()=>w(B)),G.append(B),u.set(I,B)}}let x;function w(k){x&&(x.tabIndex=-1),x=k,x.tabIndex=0}function E(k,F,I=!1){let _=d.get(k);if(!_)return;for(let[j,W]of d)W.hidden=j!==k;s.value=String(k),l.disabled=s.selectedIndex<=0,c.disabled=s.selectedIndex>=s.length-1,a.scrollTop=0;let G=F??(y(p)===k?p:void 0),B=G!==void 0?u.get(G):_.querySelector("button");B&&(w(B),I&&B.focus({preventScroll:!0}),B.scrollIntoView({block:"nearest"}))}function P(k,F=!1){let I=s.options[s.selectedIndex+k];I&&E(Number(I.value),void 0,F)}function S(k,F){let I=d.get(y(m[F]));if(!I||k.ctrlKey||k.metaKey||k.altKey)return;let _=getComputedStyle(I).gridTemplateColumns.split(" ").length,G={ArrowDown:_,ArrowUp:-_,ArrowRight:1,ArrowLeft:-1,Home:-F,End:m.length-1-F};if(k.key==="PageUp"||k.key==="PageDown")k.preventDefault(),P(k.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(G,k.key)){k.preventDefault();let B=m[Math.min(m.length-1,Math.max(0,F+G[k.key]))];y(B)!==Number(s.value)?E(y(B),B,!0):u.get(B)?.focus()}}function R(k){i.hidden=!k,o.hidden=k,n.setAttribute("aria-expanded",String(k)),r("eraTitle").textContent=k?"Календарь":"Год прогулки",e.scrollTop=0,k&&E(y(p),p,!0)}function C(k){u.get(p)?.removeAttribute("aria-current"),p=k,u.get(k)?.setAttribute("aria-current","date")}function z(k){h!==k&&(h&&u.get(h)?.removeAttribute("data-pending"),h=k,k&&u.get(k)?.toggleAttribute("data-pending",!0))}return l.addEventListener("click",()=>P(-1)),c.addEventListener("click",()=>P(1)),s.addEventListener("change",()=>E(Number(s.value))),n.addEventListener("click",()=>R(!0)),f.addEventListener("click",()=>{R(!1),n.focus({preventScroll:!0})}),{configure:b,show:R,update:C,progress:z}}function O(e){let t=document.querySelector(e);if(!t)throw new Error(`Отсутствует элемент интерфейса ${e}`);return t}function ea(e,t){e.addEventListener("click",r=>{if(r.target!==e)return;let n=e.getBoundingClientRect();(r.clientX<n.left||r.clientX>n.right||r.clientY<n.top||r.clientY>n.bottom)&&t()})}function Oc(e){let t=O("#eras"),r=O("#stop"),n=O("#awaiting"),o=O("#yearMenu"),i=O("#badge"),a=Ye.map(g=>O(`.era[data-year="${g}"]`)),s=Ye[0],l=qc(t,y),c;function f(g){c=g,l.configure(g)}function u(g){s=g,l.update(g);let b=Cn(c,g);O(".date span").textContent=`${g} год`,O(".year").textContent=String(g),i.setAttribute("aria-label",`Стрелка, ${g} год. Сменить год`),O("#landmark").textContent=b.landmark,O("#chapter").textContent=b.story,O("#directions").textContent=b.route,O("#now").textContent=`Сейчас · ${g} год`,O("#detailsYear").textContent=`Ярославль · ${g} год`;for(let[x,w]of a.entries())w.setAttribute("aria-pressed",String(Ye[x]===g))}function d(g,b=0){l.progress(g),r.hidden=g===void 0;for(let[x,w]of a.entries())w.toggleAttribute("data-pending",Ye[x]===g);n.textContent=g?`Загружается ${g} год${b?` · ${b}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function m(){t.open||!e.available()||(e.freeze(),d(),t.showModal(),l.show(!Je(s)),Je(s)&&a[Ye.indexOf(s)].focus({preventScroll:!0}))}function p(){t.open&&(t.close(),d(),e.resume())}function h(){t.open&&(e.cancel(),p())}function y(g){t.open||m(),t.open&&(g===s?h():e.select(g))}for(let[g,b]of a.entries())b.addEventListener("click",()=>y(Ye[g])),b.addEventListener("keydown",x=>{let w=["ArrowLeft","ArrowUp"].includes(x.code)?-1:["ArrowRight","ArrowDown"].includes(x.code)?1:0;w&&(x.preventDefault(),a[(g+w+a.length)%a.length].focus())});return o.addEventListener("click",m),i.addEventListener("click",m),r.addEventListener("click",h),O("#eraClose").addEventListener("click",h),t.addEventListener("cancel",g=>{g.preventDefault(),h()}),ea(t,h),document.addEventListener("keydown",g=>{g.ctrlKey||g.metaKey||g.altKey||g.repeat||!e.available()||(g.code==="KeyT"?(g.preventDefault(),t.open?h():m()):/^Digit[123]$/.test(g.code)&&(g.preventDefault(),y(Ye[Number(g.code.slice(-1))-1])))}),{dialog:t,menu:o,configure:f,update:u,progress:d,select:y,close:p,cancel:h}}var Gc=[{key:"sandbank",model:null,name:"Нижняя коса",view:[961,-640,82,12]},{key:"riverside-stair",model:null,name:"Спуск к подножию мыса",view:[873,-404,-42,-7]},{key:"volga-rail",model:"volga-rail",name:"Волжский склон и ограда",view:[809,-309,14,0]},{key:"rubleny",model:"rubleny",name:"Которосль у Николы Рубленого",view:[459,-293,71,-9]},{key:"demidov-law",model:"demidov-law",name:"Демидовский лицей со стороны сада",view:[775,-371,-32,-7]},{key:"usp-19",model:"usp-19",name:"Соборная площадь",view:[721.78,-345.88,.08,-.75]},{key:"chambers",model:"chambers",name:"Соборный дом и Златоуст",view:[748,-210,-24,-10]},{key:"tikhon-house",model:"tikhon-house",name:"Дом причта на Волжской набережной",view:[733,-100,-109.92,-18]},{key:"volga-stone",model:"volga-stone",name:"Под аркой Волжского моста",view:[667,-27,64,-5]},{key:"pillar-1829",model:"pillar-1829",name:"Демидовский сад и столп",view:[510,-93,-38,-7]},{key:"real-school",model:"house-r13085409",name:"Реальное училище за садом",view:[452.96,-78.1,-127.85,-21]},{key:"opposite-bank",model:null,name:"Волга и Заволжская сторона",view:[922,-440,65,2]}];var ta=Gc;function jc(e,t="strelka"){if(e.getAll("year").length!==1||e.get("year")!==String(Be.from)||e.getAll(t).length!==1)return;let r=e.get(t),n=ta.find(u=>u.key===r&&(t!=="object"||u.model===r));if(!n)return;let o=e.getAll("look"),[i,a,s,l]=n.view;if(!o.length)return{sight:n,x:i,y:a,heading:s,tilt:l};if(o.length!==1||!/^-?\d{1,3}(?:\.\d{1,2})?,-?\d{1,2}(?:\.\d{1,2})?$/.test(o[0]))return;let[c,f]=o[0].split(",").map(Number);if(Math.abs(c)<=180&&f>=-77&&f<=74)return{sight:n,x:i,y:a,heading:c,tilt:f}}function cu(e,t){let[r,n,o,i]=e.view;if(!t||Math.hypot(t.x-r,t.y-n)>.025)return"";let a=Math.round(t.heading*100)/100,s=Math.round(Math.min(74,Math.max(-77,t.tilt))*100)/100;return!Number.isFinite(s)||!(Math.abs(a)<=180)||o===a&&i===s?"":"&look="+a+","+s}function lu(e,t,r){return"#"+t+"="+encodeURIComponent(e.key)+"&year="+Be.from+r}function Wc(e,t){return"/yaroslavl"+lu(e,e.model===e.key?"object":"strelka",cu(e,t))}function Hc(e,t){let r=[];for(let n of e.calendar[t].strelka??[]){let o=e.sites?.[n];if(!o)continue;let i=n.startsWith("demidov-")?[775,371,-32,7]:n.startsWith("tikhon-")?[730,117,-67,8]:n==="volga-rail"?[809,309,14,0]:n==="firewood-1910"?[880,477,45,0]:null;if(!i)continue;let[a,s,l,c]=i;r.push({key:n,name:o.name,view:{x:a,z:s,yaw:l*xe,pitch:c*xe}})}for(let[n,o]of Object.entries(e.gardens??{})){if(t<o.start||t>=o.end)continue;let[i,a,s,l]=o.view,c=$e(t)&&n==="green-lyceum"?i-.5:i;r.push({key:n,name:o.name,view:{x:c,z:a,yaw:s*xe,pitch:l*xe}})}return r}function Xc(e,t,r,n){return{x:e,z:-t,yaw:r*xe,pitch:-n*xe}}function ra(e){let t=new URLSearchParams(e.replace(/^#/,""));if([...t.keys()].some(n=>!["strelka","year","look"].includes(n)))return;let r=jc(t);if(r)return{year:Be.from,key:r.sight.key,name:r.sight.name,view:Xc(r.x,r.y,r.heading,r.tilt)}}function Yc(e,t){let r=Hc(e,t.year);if(!t.heights.district||!$e(t.year))return r;let n=ta.map(o=>{let{key:i,name:a,view:[s,l,c,f]}=o;return{key:i,name:a,view:Xc(s,l,c,f),sight:o}});return[...n,...r.filter(o=>!n.some(i=>i.key===o.key))]}function oa(e,t){let r=new URLSearchParams(t.replace(/^#/,"")),n=r.get("garden"),o=r.get("year");if(!n||!o||!/^\d{4}$/.test(o)||!n.startsWith("green-")||r.getAll("garden").length!==1||r.getAll("year").length!==1)return;let i=Number(o);if(!Jt(i,e))return;let a=Hc(e,i).find(s=>s.key===n);if(a)return{year:i,...a}}function $c(e,t,r,n,o){if(e.replaceChildren(),e.hidden=!t.length,!t.length)return;let i=document.createElement("h3");i.textContent=t[0].sight?"Стрелка летом 1911 года":"Перейти к объекту",e.append(i);for(let[a,{key:s,name:l,view:c,sight:f}]of t.entries()){if(!f&&t[a-1]?.sight){let y=document.createElement("h3");y.textContent="Сады и бульвар",e.append(y)}let u=document.createElement("div"),d=document.createElement("button");d.type="button",d.dataset.place=s;let m=document.createElement("b");m.textContent=String(a+1),m.setAttribute("aria-hidden","true"),d.append(m,l),d.addEventListener("click",()=>o(c));let p=document.createElement("a");p.textContent=f?"В атлас":"Источники",p.setAttribute("aria-label",p.textContent+" · "+l+", "+r+" год");let h=s.startsWith("green-")?"garden":"object";p.href=f?Wc(f,{x:n.x,y:-n.z,heading:n.yaw/xe,tilt:-n.pitch/xe}):`/yaroslavl#${h}=${s}&year=${r}`,p.target="_blank",p.rel="noopener noreferrer",u.append(d,p),e.append(u)}}function uu(e,t,r,n){let o=[t];return e.map(([i,a])=>{for(let s=0;s<Math.max(r,n);s+=14){let l=1+Math.ceil(s/4);for(let c=0;c<l;c++){let f=Math.PI*2*c/l,u=i+s*Math.cos(f),d=a+s*Math.sin(f);if(!(u<29||u>r-29||d<29||d>n-29)&&!o.some(([m,p])=>(m-u)**2+(p-d)**2<63**2))return o.push([u,d]),[u,d]}}return[i,a]})}function Kc(e,t,r,n,o){let i=e.getContext("2d");if(!i)throw new Error("Браузер не поддерживает карту.");let[a,s,l,c]=t.bounds,[f,u,d]=t.cover,m=e.width,p=e.height,h=Math.min((m-46)/(l-a),(p-46)/(c-s)),y=(m-h*(l-a))/2,g=(p-h*(c-s))/2,b=k=>(k-a)*h+y,x=k=>(k-s)*h+g;i.clearRect(0,0,m,p);let w=t.heights.district;w||i.drawImage(r,(a-f)/d+.5,(s-u)/d+.5,(l-a)/d,(c-s)/d,y,g,b(l)-y,x(c)-g);let E=i.getImageData(0,0,m,p),P=E.data;for(let k=0;k<p;k++)for(let F=0;F<m;F++){let I=(k*m+F)*4,_=F<y||m-F<y||k<g||p-k<g,G=a+(F-y)/h,B=s+(k-g)/h,j=he(t.heights,G,B),W=Math.max(0,Math.min(1,(P[I+1]-P[I]+5)/33));if(w&&t.paving){let Z=4*qs(G,-B),ae=j!==null&&j>.85?.68:0,Q=Z<0?0:Math.min(1,t.paving[Z+3]/128);W=Q?ae*(1-Q)+Q*t.paving[Z]/240:ae}let Y=j!==null&&j>3.1&&j<19.7&&j%3<.135?21:0,U=j!==null&&j<=ar;P[I]=_?239:U?143:241-44*W-Y,P[I+1]=_?231:U?182:221-17*W-Y,P[I+2]=_?208:U?192:179-25*W-Y,P[I+3]=255}i.putImageData(E,0,0),i.save(),i.beginPath(),i.rect(y,g,m-2*y,p-2*g),i.clip();for(let k of t.barriers){if(i.beginPath(),"circle"in k){let[F,I,_]=k.circle;i.arc(b(F),x(I),w?Math.min(5,2+3*_):7+9*_,0,2*Math.PI),i.fillStyle="#74895c87"}else{for(let[F,I]of k.points)i.lineTo(b(F),x(I));i.closePath(),i.fillStyle="#775034"}i.fill()}i.restore(),i.save(),i.setLineDash([14,9]),i.lineWidth=3,i.strokeStyle="#846537",i.strokeRect(y,g,m-2*y,p-2*g),i.restore();let S=(k,F,I,_="left")=>{i.font="520 26px Golos, sans-serif",i.textAlign=_,i.lineWidth=8,i.strokeStyle="#eee6ce",i.lineJoin="round",i.strokeText(k,b(F),x(I)),i.fillStyle="#2a362c",i.fillText(k,b(F),x(I))},R=t.place;if(w)S("Которосль",512,404,"center"),S("Волга",953,212,"center");else if(R){let k=R.landmark;k?S(Un(R),k.x+30,k.z-13):R.chambers&&S(Je(t.year)?Qi[t.year].landmark:Un(R),719,282,"center"),R.belfry&&S("Колокольня",R.belfry.x-9,R.belfry.z+16,"right"),R.chambers&&S("Палаты",740,220,"center")}w||S("Волга",940,219,"right"),i.fillStyle="#453d2f",i.beginPath(),i.moveTo(65,49),i.lineTo(52,97),i.lineTo(65,88),i.lineTo(78,97),i.closePath(),i.fill(),S("С",a+(65-y)/h,s+(128-g)/h,"center"),i.fillRect(b(a+12),x(c-12),h*50,4),S("50 м",a+37,c-16,"center");let C=o.map(({view:k})=>[b(k.x),x(k.z)]),z=w?uu(C,[b(n.x),x(n.z)],m,p):void 0;if(z)for(let[k,[F,I]]of z.entries()){let[_,G]=C[k];_===F&&G===I||(i.beginPath(),i.moveTo(_,G),i.lineTo(F,I),i.strokeStyle="#fff6e2",i.lineWidth=7,i.stroke(),i.strokeStyle="#215650",i.lineWidth=3.5,i.stroke(),i.beginPath(),i.arc(_,G,5,0,Math.PI*2),i.fillStyle="#215650",i.fill())}for(let[k,{view:F}]of o.entries()){let[I,_]=z?.[k]??[b(F.x),x(F.z)];if(!z&&Math.hypot(I-b(n.x),_-x(n.z))<60){let G=I>b(n.x)?63:-63;i.beginPath(),i.moveTo(I,_),I+=G,i.lineTo(I,_),i.strokeStyle="#215650",i.lineWidth=5,i.stroke()}i.beginPath(),i.arc(I,_,z?27:23,0,Math.PI*2),i.lineWidth=5,i.strokeStyle="#fff6e2",i.fillStyle="#215650",i.fill(),i.stroke(),i.fillStyle="#fff6e2",i.font="650 29px Golos, sans-serif",i.textAlign="center",i.fillText(String(k+1),I,_+10)}i.save(),i.translate(b(n.x),x(n.z)),i.rotate(n.yaw),i.beginPath(),i.moveTo(0,-29),i.lineTo(19,18),i.lineTo(0,11),i.lineTo(-19,18),i.closePath(),i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#fff6e2",i.stroke(),i.fillStyle="#a03e2a",i.fill(),i.restore()}function na(e,t,r,n){function o(i,a){let s=e.createShader(i);if(!s)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(s,`#version 300 es
${a}`),e.compileShader(s),e.attachShader(t,s)}finally{e.deleteShader(s)}}return o(e.VERTEX_SHADER,n.vertex),o(e.FRAGMENT_SHADER,n.fragment),e.linkProgram(t),()=>{if(!e.getProgramParameter(t,e.LINK_STATUS)){let i=e.getAttachedShaders(t)?.map(s=>e.getShaderInfoLog(s)).join(`
`),a=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${r}). ${i||a}`)}return t}}function zt(e,t,r){let n=e.createProgram();if(!n)throw new Error("Не удалось создать графическую программу.");try{return na(e,n,t,r)()}catch(o){throw e.deleteProgram(n),o}}var du=`
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,mu=`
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
}`;function Zc(e,t,r){let n=t(zt(e,"finish",{vertex:du,fragment:"#define AO_TAPS "+(r?6:14)+`
`+mu}),h=>e.deleteProgram(h)),o=t(e.createFramebuffer(),h=>e.deleteFramebuffer(h)),i=t(e.createVertexArray(),h=>e.deleteVertexArray(h)),a=h=>{let y=t(e.createTexture(),g=>e.deleteTexture(g));return e.bindTexture(e.TEXTURE_2D,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),y},s=a(e.LINEAR),l=a(e.NEAREST),c=h=>e.getUniformLocation(n,h);e.useProgram(n),e.uniform1i(c("source"),0),e.uniform1i(c("depth"),1),e.uniform2f(c("planes"),Ir,Dr);let f=c("sunlight"),u=c("pixel"),d=c("halfView"),m=0,p=0;return{prepare(){let h=e.drawingBufferWidth,y=e.drawingBufferHeight;if(h===m&&y===p)return o;let g=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,o),e.bindTexture(g,s),e.texImage2D(g,0,e.RGBA8,h,y,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,g,s,0),e.bindTexture(g,l),e.texImage2D(g,0,e.DEPTH_COMPONENT24,h,y,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,g,l,0);let b=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!b)throw new Error("Видеопамяти для режима «Ультра» недостаточно.");let x=Math.tan(60*Math.PI/360);return e.useProgram(n),e.uniform2f(d,x*h/y,x),e.uniform2f(u,1/h,1/y),m=h,p=y,o},draw(h,y){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(n);let g=h.clip,b=w=>g[w]*y[0]+g[w+4]*y[1]+g[w+8]*y[2],x=b(3);if(x>.27){let w=.5+.5*b(0)/x,E=.5+.5*b(1)/x,P=Math.max(0,Math.min(1,(.665-Math.max(Math.abs(w-.5),Math.abs(E-.5)))*5.5));e.uniform3f(f,w,E,P)}else e.uniform3f(f,0,0,0);e.bindVertexArray(i),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,s),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}}}var Nn=4;function Jc(e,t,r,n){let o=Math.PI*r,i=2*(t+o),a=(e%i+i)%i,s=r+n;if(a<t)return{u:t-a,v:-s,angle:Math.PI};if(a<t+o){let c=(a-t)/r;return{u:-s*Math.sin(c),v:-s*Math.cos(c),angle:Math.PI-c}}if(a<2*t+o)return{u:a-t-o,v:s,angle:0};let l=(a-2*t-o)/r;return{u:t+s*Math.sin(l),v:s*Math.cos(l),angle:-l}}function pu(e,t){if(e===3){let a=Jc(t*1.22+27,43,1.35,0);return{x:747+a.u,z:385.4+a.v,heading:Math.PI/2-a.angle}}let r=e===2,n=Jc(t*1.115+26.65,43,1.62,e===0?.493:-.493),o=r?7.46:n.u-5,i=r?1.64:5.03+n.v;return{x:746.37275+.53427*o+.845313*i,z:353.97836-.845313*o+.53427*i,heading:r?-.264:Math.atan2(.53427,-.845313)-n.angle}}function Qc(e,t,r){let n=e%1,o=.53,i=Math.max(0,(n-o)/(1-o)),a=Math.sin(i*Math.PI),s=r*(o*.5-n+i-Math.sin(i*2*Math.PI)/(2*Math.PI)),l=t-.087-.122*a*a,c=Math.min(.83,Math.hypot(s,l)),f=Math.atan2(s,l),u=Math.acos(Math.min(1,c/.833));return[f+u,f-u,.39*a*Math.cos(i*Math.PI),-.28*Math.cos(n*2*Math.PI)]}function e0(e,t,r){let{x:n,z:o,heading:i}=pu(e,t),a=he(r,n,o);if(a===null)throw new Error("Вне рельефа сада.");let s=[n,a,o,i],l=[.935,1.008,.985,1.038][e];if(e===2){let h=[-.006+.003*Math.sin(1.63*t),.006*Math.cos(t*.73),.061*Math.sin(t*.712),l];return{origin:s,motion:h,left:[.022,-.032,0,0],right:[-.042,-.067,0,0]}}let c=e===3?1.22:1.115,f=e===0?1.134:e===1?1.279:1.341,u=(t*c/f+e*.287)%1,d=-.048-.022*Math.cos(4*Math.PI*u),m=.023*Math.sin(u*2*Math.PI),p=(e===0?.21:e===1?-.22:0)+.129*Math.sin(.94*t+e*.33);return{origin:s,motion:[d,m,p,l],left:Qc(u,.92+d,f/l),right:Qc(u+.5,.92+d,f/l)}}var t0=`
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
`;var r0=`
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
`,o0=t0+`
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
}`,n0=`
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
}`;function i0(e,t,r){let n=e.createTexture();if(!n)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,br,Eo),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Ce,Ke,e.RGBA,e.UNSIGNED_BYTE,t.data),r&&e.texSubImage2D(e.TEXTURE_2D,0,0,Ke,br,Eo-Ke,e.RGBA,e.UNSIGNED_BYTE,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}var ia=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${so.join(",")});
const vec4 districtBounds=vec4(${Ci.join(",")});
const vec2 sheets=vec2(${br}.,${Eo}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${Ce}.,${Ke}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${Ke}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,a0=ia+`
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
`;var s0=M["T36.02"]/100,hu=M["T36.03"]/100,Bo=nr["Z12-V1"].slice(2,-1).map(([e,t])=>[e,t]),bu=nr["Z12-I2"].map(([e,t])=>[e,t]);function c0(e){let t=[],r=(s,l,c,f,u)=>{let d=e(...l);d!==null&&d>.25&&t.push({kind:s,placement:ft([...l,d],c,f,u)})},n=Bo.reduce((s,l,c)=>c?s+De(Bo[c-1],l):0,0),o=[.056,.171,.29,.348,.448,.605,.69,.851,.943],i=n*hu/o.length,a=0;for(let s=1;s<Bo.length;s++){let l=Bo[s-1],c=Bo[s],f=De(l,c),u=Math.ceil(f/12.3),d=Math.atan2(l[1]-c[1],l[0]-c[0]),m=(p,h)=>at(We(l,c,p),Tt(l,c,h));for(let p=0;p<u;p++){let h=(p+.5)/u,y=a+f*h,g=o.some(w=>Math.abs(w*n-y)<i/2+3.4),b=.88+.16*Math.cos(.034*y)+.118*Math.sin(.28*y),x=.95+.106*Math.sin(.135*y);r("canopy",m(h,38+11*Math.cos(y)),d+.251*Math.sin(p*1.03),[1.18,1.115,1.017*b],x),g||r("canopy",m(h,19+3.4*Math.sin(y)),d+.13*Math.cos(p),[1,.893,.84*b],x+.086)}for(let p of o){let h=p*n-a;h>=0&&h<f&&r("village",m(h/f,21.5),d+Math.PI*+(Math.cos(p*41)<0),[i/16,1,.98+.2*Math.sin(p*29.46)],.98+.042*Math.cos(p*31))}a+=f}for(let s=0;s<21;s++)for(let l=0;l<8;l++){let c=[1406+l*15.25+3*Math.sin(s),-927+s*17.84+3.95*Math.cos(l)];if(Oe(bu,...c,!0)<10)continue;let f=s*8+l;r("canopy",c,.5*f,[1.15,1.16,.52+.179*Math.sin(f*1.03)],.93+.131*Math.sin(f*.7))}return t}var Vo=[.354,.454,.249];function Uo(e,t,r,n,o,i){e.turn(t,r,[[-1.25,n*.406,A(i,.616)],[.19*o,n*.739,A(i,.738)],[.52*o,n,i],[.803*o,n*.841,A(i,1.081)],[.962*o,n*.433,A(i,1.202)],[o,0,A(i,1.23)]],7)}function l0(){let e=new J;return Uo(e,-4.73,.516,4.114,7.63,Vo),Uo(e,.219,-2.576,5.156,10.82,A(Vo,.83)),Uo(e,4.227,.909,4.991,8.851,A(Vo,1.077)),Uo(e,-1.34,2.426,3.717,6.83,A(Vo,1.126)),e}function u0(){let e=new J,t=[.904,.856,.744];return e.box([-3.785,0,1.919],[8.43,6.793,8.445],t),e.box([4.171,-1.063,1.351],[7.658,6.547,7.012],A(t,.938)),wt(e,[-3.785,0,6.135],8.94,7.27,2.675,[.362,.397,.318]),wt(e,[4.17,-1.063,4.833],7.997,6.943,2.661,[.487,.341,.246]),Uo(e,-.48,2.753,1.91,3.93,Vo),e}var Wr=[.157,.19,.075],aa=[.343,.415,.176],qn=[.644,.561,.307],Co=[.245,.175,.113];function On(e,t=!1){let r=new J;for(let n=0;n<(e?11:5);n++){let o=n*2.39996,i=Math.cos(o),a=Math.sin(o),s=.17+.072*(n%6),l=1.04-.105*(n%5),c=(n%3===0?.034:.02)*(e?1:1.66),f=(w,E,P)=>[i*w-a*P,a*w+i*P,E],u=f(.025,-.056,-c),d=f(.025,-.056,c),m=f(s,l,0),p=A(n%7===5?qn:aa,1+n%4*.105);if(!e){r.triangle(u,d,m,Wr,v.blade,p);continue}let h=l*(n%3===0?.74:.55),y=.77*c,g=f(s*.35,h,y),b=f(s*.35,h,-y),x=A(p,.8);r.triangle(u,d,g,Wr,v.blade,x),r.triangle(g,b,u,x,v.blade,Wr),r.triangle(b,g,m,x,v.blade,p);for(let w of[-1,1]){let E=w*.238+.056*Math.sin(n*12),P=[E,-.26,0],S=[E,.27,0],R=w<0?P:S;r.triangle([R[0]+i*c,R[1]+a*c,-.04],[R[0]-i*c,R[1]-a*c,-.04],[R[0]-a*.31,R[1]+i*.24,l*(.39+.22*(n%3))],Wr,v.blade,A(p,.93))}}if(t)for(let n of[-1,1]){let o=[n*.17,.07,1.12],i=[n*.22,.086,1.34];r.triangle([-.014,0,0],[.014,0,0],o,Wr,v.blade,qn),r.triangle([o[0]-.025,.07,1.07],[o[0]+.025,.07,1.07],i,qn,v.blade),r.triangle([o[0],.05,1.08],[o[0],.1,1.08],i,qn,v.blade)}return r}function f0(){let e=new J;for(let t=0;t<6;t++){let r=Math.sin(2.4*t),n=Math.cos(2.4*t),o=.56+.12*(t%4),i=[0,0,-.08],a=[.6*o*n,.6*o*r,.49],s=[o*n,o*r,.38+t*.095];for(let l of[-1,1]){let c=[a[0]+.138*r*l,a[1]-.138*n*l,.56];e.triangle(i,c,a,Wr,v.blade,aa),e.triangle(c,s,a,[.323,.43,.183],v.blade,aa)}}return e}function d0(){let e=new J,t=[.53,.357,.159],r=[-.55,0,.085],n=[-.14,0,.056],o=[.47,.05,.164];for(let i of[-1,1]){let a=[-.093,i*.236,.118+i*.044];e.triangle(r,n,a,Co,v.matte,t),e.triangle(n,a,o,t,v.matte,A(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],Co),e}function m0(){let e=new J;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,Co,v.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,Co,v.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,Co,v.wood,4),e}function p0(){let e=new J,t=[.354,.274,.197],r=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([n,o,i,a,s])=>Array.from({length:7},(l,c)=>{let f=Math.PI*c/6;return[n,o-a*Math.cos(f),i+s*Math.sin(f)]}));for(let n=1;n<r.length;n++)for(let o=1;o<r[n].length;o++){let i=r[n-1],a=r[n];e.quad(i[o-1],a[o-1],a[o],i[o],A(t,.83+.17*Math.sin(o*1.95+n*.48)),v.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,v.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,v.wood,6),e}function h0(){let e=new J,t=[.487,.436,.371],r=(n,o)=>{let i=n%6,a=Math.PI*i/3,s=o?.331:.524;return[Math.cos(a)*s+(o?.06:0),Math.sin(a)*s,o?.159+.063*(i%3):-.16]};for(let n=0;n<6;n++){let o=r(n,!1),i=r(n+1,!1),a=r(n+1,!0),s=r(n,!0),l=A(t,.92+.09*(n%3));e.triangle(o,i,a,A(t,.48),v.matte,l),e.triangle(a,s,o,l,v.matte,A(t,.48)),e.triangle(s,a,[.06,0,.294],l)}return e}var Xe=8,No={desktop:43,compact:29};function Gn(e,t,r){let n=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(r+Be.from,83492791);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function b0(e,t,r,n,o,i=0){let a=[],s=r*Xe,l=n*Xe,c=o?No.compact:No.desktop,{data:f,shelter:u,blocked:d}=t,m=i===21?3:i===14||o?10:21;for(let p=s;p<s+Xe;p++)for(let h=l;h<l+Xe;h++)for(let y=0;y<m;y++){let g=j=>Gn(p,h,y*16+j),b=p+g(1),x=h+g(2),w=co(b,x);if(w<0||d[w]||f[4*w+3]<65)continue;let E=f[w*4]/255,P=u[w]/255,S=f[4*w+1]/255,R=.51+.24*Math.sin(1.74*b-.58*x+Math.cos(x))+.15*Math.sin(3.13*x+b)+.1*Math.cos(4.7*b-2.6*x),C=g(3),z,k,F,I,_;if(C<E*(.08+1.54*R)*(1-.28*P)){let j=g(4)<.112+.44*P,W=g(5)<.084&&E>.47;z=j?"herb":W?"head":"grass",I=(.022+.267*E*(.28+.72*R)*(.27+1.08*g(6)))*(j?.45:W?1.23:1),k=j?.064+.114*g(7):.124+I*.78+g(7)*.144,F=k*(.6+.58*g(12)),_=j?12:y<3?c*(.75+.25*g(8)):y<10?13.5+7*g(8):8+6*g(8)}else if(y<7&&g(9)<P*(.64+.65*R))z=g(4)<.143?"twig":"leaf",k=z==="twig"?.12+.216*g(5):.055+.079*g(5),F=k*(.78+.21*g(6)),I=k,_=8+6*g(7);else if(y<6&&g(10)<(.104+S*.468)*(1-E*.85)*(.09+1.3*R))z="gravel",k=.023+.106*g(4)**2,F=k*(.48+.38*g(5)),I=k*(.49+.53*g(6)),_=8+5*g(7);else continue;if(_<=i)continue;let G=e.level(b,x);if(G===null||!(G>.35))continue;let B=(.76+g(0)*.435+.081*R)*(1-.21*P);a.push({kind:z,...ft([b,x,G],g(11)*Math.PI*2,[k,F,I],B),range:_})}if(i)return a;for(let[p,h,y]of e.stems){if(p<s||p>=s+Xe||h<l||h>=l+Xe)continue;let g=co(p,h),b=e.level(p,h);if(g<0||f[g*4+3]<65||d[g]&Nt||b===null||!(b>.35))continue;let x=Math.round(p*10),w=Math.round(h*10),E=Gn(x,w,0)*Math.PI*2,P=3+Math.floor(Gn(x,w,33)*3);for(let S=0;S<P;S++){let R=j=>Gn(x,w,S*8+j),C=E+S*2.39996+R(1)*.72,z=y+.24+R(2)*.78,k=p+z*Math.cos(C),F=h+z*Math.sin(C),I=co(k,F),_=e.level(k,F);if(I<0||d[I]&Nt||_===null||Math.abs(_-b)>.16)continue;let G=!0;for(let j=1;j<6;j++){let W=j/6,ie=p+(k-p)*W,Y=h+(F-h)*W,U=e.level(ie,Y);if(U===null||Math.abs(U-b-(_-b)*W)>.025||d[co(ie,Y)]&Nt){G=!1;break}}if(!G)continue;let B=Math.atan2(_-b,z);a.push({kind:"root",...ft([p,h,b],C,[z,.57+R(3)*.62,.65+R(4)*.39],.91+.28*R(5),B),range:14})}}return a}var gu={canopy:l0,village:u0,post:()=>Pi(!0),postFar:()=>Pi(!1),pole:()=>Ri(!0),poleFar:()=>Ri(!1),portal:()=>Si(!0),portalFar:()=>Si(!1),link:ks,cable:As,grass:()=>On(!0),head:()=>On(!0,!0),meadow:()=>On(!1),herb:f0,gravel:h0,leaf:d0,twig:m0,root:p0,lamp:Ps,lyceum:()=>Ai(!0),lyceumFar:()=>Ai(!1)},Hn=`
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
`,g0=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${v.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${v.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,y0=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
// Only the far shore samples live east of the river in this layer.
// Apply the photographic contrast to display values in both renderers.
vec3 distantTone(vec3 rgb,float metres){
  float t=mix(1.,${s0.toFixed(3)},smoothstep(220.,470.,metres));
  t*=1.-smoothstep(886.,1470.,metres);
  return mix(vec3(.78,.821,.831),rgb,t);
}
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${v.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${v.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,jn=11,sa=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(jn*16);allocated=0;cursor=0;constructor(t,r){this.gl=t;let n=t.createBuffer(),o=t.createBuffer(),i=t.createVertexArray();if(!n||!o||!i)throw t.deleteBuffer(n),t.deleteBuffer(o),t.deleteVertexArray(i),new Error("Unable to allocate square meshes");this.shape=n,this.copies=o,this.vao=i;let a=r.data;this.vertices=a.length/Pt,t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW);function s(l,c,f,u=!1){t.enableVertexAttribArray(l),t.vertexAttribPointer(l,c,t.FLOAT,!1,(u?jn:Pt)*4,f*4),u&&t.vertexAttribDivisor(l,1)}s(0,3,0),s(1,3,3),s(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,o),s(3,4,0,!0),s(4,4,4,!0),s(5,3,8,!0),t.bindVertexArray(null)}emit(t,r){if(this.cursor===this.buffer.length){let i=new Float32Array(this.cursor*2);i.set(this.buffer),this.buffer=i}let n=this.buffer,o=this.cursor;n[o]=t.point[0],n[o+1]=t.point[1],n[o+2]=t.point[2],n[o+3]=t.tint,n[o+4]=Math.cos(t.yaw),n[o+5]=Math.sin(t.yaw),n[o+6]=Math.cos(t.pitch),n[o+7]=Math.sin(t.pitch),n[o+8]=t.size[0]*r,n[o+9]=t.size[1]*r,n[o+10]=t.size[2]*r,this.cursor+=jn}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/jn),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},Wn=class{gl;site;field;fixtures;compact;horizon;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,r,n,o,i){this.gl=t,this.site={level:r.level,stems:r.stems},this.field=n,this.fixtures=o,this.compact=i,this.horizon=c0(r.level)}push(t,r,n=1){let o=this.streams.get(t);o||(o=new sa(this.gl,gu[t]()),this.streams.set(t,o)),o.emit(r,n)}detailed(t,r,n){let o=r<n*(this.near.has(t)?1.09:.93);return o?this.near.add(t):this.near.delete(t),o}ground(t){let[r,n,o]=t.eye,i=this.compact?No.compact:No.desktop,[a,s,l,c]=so;for(let[u,d]of this.tiles)((d.u-r)**2+(d.v-n)**2>(i+16)**2||o>i+30)&&this.tiles.delete(u);if(r<a-i||n<s-i||r>a+l+i||n>s+c+i||o>i+24)return;let f=Xe*.71;for(let u=Math.floor((r-i)/Xe);u<=Math.floor((r+i)/Xe);u++)for(let d=Math.floor((n-i)/Xe);d<=Math.floor((n+i)/Xe);d++){let m=(u+.5)*Xe,p=(d+.5)*Xe;if(m<a-f||p<s-f||m>a+l+f||p>s+c+f||(m-r)**2+(p-n)**2>(i+f)**2)continue;let h=this.site.level(m,p);if(h===null||!t.visible(m,p,h,f+2))continue;let y=u+d*1024,g=Math.hypot(m-r,p-n)-f,b=g>=21?21:g>=14?14:0,x=this.tiles.get(y);(!x||x.floor>b||x.floor<b&&g>b+Xe)&&(x={u:m,v:p,floor:b,items:b0(this.site,this.field,u,d,this.compact,b)},this.tiles.set(y,x));for(let w=0;w<x.items.length;w++){let E=x.items[w],P=E.point[0],S=E.point[1],R=E.point[2],C=(P-r)**2+(S-n)**2+(R-o)**2;if(C>=E.range*E.range)continue;let z=E.kind==="grass"||E.kind==="head",k=Math.sqrt(C),F=t.pixelsPerMetreAtOne*(z?E.size[2]:E.size[0])/k,I=Math.min(1,(1-k/E.range)*4.5,(F-2.25)*.5);if(I<.02||F*I<.66)continue;let _=E.kind==="root"?E.size[0]+.33:Math.max(E.size[0],E.size[1],1.4*E.size[2]);if(!t.visible(P,S,R,_))continue;let G=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*E.size[2]/10),B=z&&!this.detailed(E,k,G)?"meadow":E.kind;this.push(B,E,I)}}}cast(t=!0){let{posts:r,pole:n,portal:o,spans:i,lamp:a}=this.fixtures;this.push("poleFar",n),a&&this.push("lamp",a),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",o);for(let s of r)this.push("postFar",s);if(t)for(let s of i)for(let l of s.line)this.push("cable",l);return this.flush()}draw(t){let{posts:r,spans:n,pole:o,portal:i}=this.fixtures,[a,s,l]=t.eye,c=(p,h,y,g)=>{let[b,x,w]=p.point;if(!t.visible(b,x,w+g*.8,g))return;let E=Math.hypot(b-a,x-s,w-l);if(E>205)return;let P=Math.min(this.compact?31:48,g*t.pixelsPerMetreAtOne/10);this.push(this.detailed(p,E,P)?h:y,p)};c(o,"pole","poleFar",3.65),this.fixtures.lamp&&c(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&c(this.fixtures.opposite,"lamp","lamp",2.45);let f=this.fixtures.door,[u,d,m]=f.point;t.visible(u,d,m+7,19)&&Math.hypot(u-a,d-s)<148&&this.push(Math.hypot(u-a,d-s)<88?"lyceum":"lyceumFar",f),c(i,"portal","portalFar",3.2);for(let p of r)c(p,"post","postFar",.65);for(let p of n){let[h,y,g]=p.centre;if(!t.visible(h,y,g,2.4))continue;let b=Math.hypot(h-a,y-s,g-l);if(b>105)continue;let x=this.detailed(p,b,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let w of x?p.links:p.line)this.push(x?"link":"cable",w)}for(let{kind:p,placement:h}of this.horizon){let[y,g,b]=h.point;t.visible(y,g,b+5,18)&&this.push(p,h)}return this.ground(t),this.flush()}flush(){let t=0;for(let r of this.streams.values())t+=r.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};var v0={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},Et=`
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
`,Xn=`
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
`,Yn=`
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
`,T0=`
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
`,ca=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,yu=Yn+`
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
}`,xu=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,la=`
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
${T0}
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

${r0}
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
`,wu=`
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
}`,vu=`
#ifdef BAKED
${os}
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
}`,x0=`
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
}`,Tu=`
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
#ifdef BAKED
  water=mix(water,vec3(.039,.108,.125),.37);
  water+=vec3(.38,.327,.293)*pow(sat(dot(reflected,sun)),149.);
#else
  water+=vec3(2.9,2.36,1.77)*pow(sat(dot(reflected,sun)),299.);
#endif
  finalColour=vec4(finishColour(air(water,ray,d)),1.);
}`,w0={vertex:`${Et+Xn+Yn}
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
 }`,fragment:`${Et}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function M0(e){let t=`#define DETAIL
#define GARDEN
`+(e?`#define COARSE
`:"");return{vertex:t+Et+Xn+Yn+ca+o0,fragment:t+Et+la+n0}}function E0(e,t=!1){let r=(e?`#define DETAIL
`:"")+(t?`#define DATED
#define FIXTURE
#define BAKED
`:"");return{vertex:Et+Hn+g0+`
    void main(){
      prepareDetail();
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      gl_Position=clip*vec4(p-eye,1.);
    }`,fragment:r+Et+la+y0+`
    void main(){
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      vec3 normal=normalize(vec3(localNormal.x,localNormal.z,-localNormal.y));
      vec3 delta=p-eye;
      vec2 light=landLight(p.xz).rg;
#ifdef DATED
      light.x=visibility(p,normal);
#endif
      vec3 rgb=sq(substance())*naturalLight(normal,light);
      vec3 coat=localPosition.x>1060. ? distantTone(finishColour(rgb),length(delta)):
        finishColour(air(rgb,normalize(delta),length(delta)));
      finalColour=vec4(coat,1.);
    }`}}function k0(e,t,r=!1,n=!1,o=!1,i=!1,a=!1,s=!1){let l=a&&(e==="land"||e==="meadow"),c=(s?`#define BAKED
`:"")+(l?`#define SOBORNAYA
`:"")+(o?`#define DETAIL
`:"")+(i?`#define GARDEN
`:"")+(r?`#define DATED
`:"")+(n?`#define COARSE
`:"");if(e==="mirror")return{...w0,vertex:c+w0.vertex};let f={masonry:wu,land:vu,grove:x0,meadow:x0,water:Tu,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:c+Et+Xn+ca+(e==="sky"?xu:yu),fragment:c+Et+la+(l?e==="land"?a0:ia:"")+(t&&e==="land"?`
#define SHARED_MIP
`:"")+f[e]}}function A0(e,t=!1){return{vertex:`#define DATED
`+(t?`#define BAKED
`:"")+Et+Xn+Yn+ca+T0+`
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
`,fragment:Et+`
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
`}}var Mu=["surfaceMap","reliefMap","botanyMap","gardenMap"],ua=le.length+1;function fa(e,t){Mu.forEach((r,n)=>e.uniform1i(e.getUniformLocation(t,r),ua+n))}function P0(e,t,r,n,o){if(r.selection!==t.selection||t.year!==1911)throw new Error("Сад относится к другому выпуску.");let i=n(e.createVertexArray(),U=>e.deleteVertexArray(U));e.bindVertexArray(i);let a=(U,Z)=>{let ae=n(e.createBuffer(),Q=>e.deleteBuffer(Q));return e.bindBuffer(U,ae),e.bufferData(U,Z,e.STATIC_DRAW),ae},{mesh:s}=r;a(e.ELEMENT_ARRAY_BUFFER,s.indices);function l(U,Z,ae,Q,Ue){a(e.ARRAY_BUFFER,Z),e.enableVertexAttribArray(U),e.vertexAttribPointer(U,ae,Q,Ue,0,0)}l(0,s.xyz,3,e.FLOAT,!1),l(1,s.normals,4,e.BYTE,!1),l(2,s.paint,4,e.UNSIGNED_BYTE,!0),l(3,s.uv,2,e.UNSIGNED_SHORT,!0);let c=t.heights.district?s.instances.slice():s.instances,f=t.heights.district?vi(structuredClone(r.draws),c,t.heights):r.draws,u=a(e.ARRAY_BUFFER,c);for(let U of[4,5])e.enableVertexAttribArray(U),e.vertexAttribDivisor(U,1);let d=n(zt(e,"garden",M0(o)),U=>e.deleteProgram(U));e.useProgram(d);let m=U=>e.getUniformLocation(d,U);fa(e,d),e.uniform1i(m("mineralTex"),le.indexOf("mineral")),e.uniform3fv(m("sun"),t.sun);let p=m("clip"),h=m("eye"),y=m("time"),g=U=>f.filter(Z=>Z.pass===U&&Z.actor===void 0),b=f.filter(U=>U.actor!==void 0),x=[...g("masonry"),...g("grove"),...g("meadow")],w=m("actor"),E=m("visitorOrigin"),P=m("motion"),S=m("casting"),R=m("leftLeg"),C=m("rightLeg"),z=n(e.createFramebuffer(),U=>e.deleteFramebuffer(U)),k=n(e.createTexture(),U=>e.deleteTexture(U)),F=le.indexOf("reflection"),I=o?256:512,_=I/2;e.activeTexture(e.TEXTURE0+F),e.bindTexture(e.TEXTURE_2D,k),e.texStorage2D(e.TEXTURE_2D,1,e.R8,I,I);for(let U of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,U,e.LINEAR);for(let U of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,U,e.CLAMP_TO_EDGE);e.bindFramebuffer(e.FRAMEBUFFER,z),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0);let G=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!G)throw new Error("Не удалось подготовить тени прохожих.");let B=[],j=new Float32Array(Nn*4);function W(U,Z){e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,u),e.disable(e.CULL_FACE),e.useProgram(d),e.uniformMatrix4fv(p,!1,U.clip),e.uniform3fv(h,U.eye),e.uniform1f(y,Z)}function ie(U){e.vertexAttribPointer(4,4,e.FLOAT,!1,32,U.offset*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,U.offset*32+16),e.drawElementsInstanced(e.TRIANGLES,U.length,e.UNSIGNED_INT,U.start*4,U.count)}function Y(U,Z){e.uniform1i(w,U.actor),e.uniform4fv(E,Z.origin),e.uniform4fv(P,Z.motion),e.uniform4fv(R,Z.left),e.uniform4fv(C,Z.right),ie(U)}return{shadows(U,Z){B.length=0,j.fill(-1e4);for(let ae of b){let Q=ae.actor,Ue=e0(Q,Z,t.heights),[pt,_t,Le]=Ue.origin,ct=Math.hypot(U.eye[0]-pt,U.eye[2]-Le);ct>92||ct<.38||!lr([pt-1,_t-.2,Le-4.1,pt+1,_t+2,Le+.8],U)||(j.set([pt,Le,.5*(Q%2),.5*(Q>>1)],Q*4),B.push({draw:ae,pose:Ue}))}if(!B.length)return 0;W(U,Z),e.uniform1i(S,1),e.bindFramebuffer(e.FRAMEBUFFER,z),e.disable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.clearColor(0,0,0,0);for(let{draw:ae,pose:Q}of B){let Ue=ae.actor;e.viewport(_*(Ue%2),_*(Ue>>1),_,_),Y(ae,Q)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),B.length},land(U,Z){e.uniform4fv(U,j),e.uniform1i(Z,F),e.activeTexture(e.TEXTURE0+F),e.bindTexture(e.TEXTURE_2D,k)},render(U,Z){W(U,Z),e.uniform1i(S,0);for(let{draw:Q,pose:Ue}of B)Y(Q,Ue);let ae=B.length;for(let Q of x)lr(Q.box,U)&&(Q.fade&&cr(Q.box,U.eye)>Q.fade*Q.fade||(ie(Q),ae++));return ae}}}function R0(e,t,r,n,o){let i=zt(e,"тени на площади",{vertex:`precision highp float;
`+Hn+`
    uniform vec3 sun;
    uniform vec4 lightRect;
    void main(){
      vec3 p=mounted();
      float rise=max(0.,p.z-anchor.z);
      vec2 at=vec2(p.x,-p.y)-sun.xz*rise/max(.1,sun.y);
      gl_Position=vec4((at-lightRect.xy)*2./lightRect.zw-1.,0.,1.);
    }`,fragment:`precision highp float;
     out vec4 colour;
     void main(){colour=vec4(0.,0.,0.,.16);}`}),a=e.createFramebuffer();try{if(!a)throw new Error("Не хватило памяти для освещения.");if(e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить тени на площади.");e.viewport(0,0,n.width,n.height),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.colorMask(!1,!1,!1,!0),e.useProgram(i),e.uniform3fv(e.getUniformLocation(i,"sun"),t.sun),e.uniform4fv(e.getUniformLocation(i,"lightRect"),t.lightRect),o.cast(!1)}finally{e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(a),e.useProgram(null),e.deleteProgram(i)}e.activeTexture(e.TEXTURE0+le.indexOf("landlight")),e.bindTexture(e.TEXTURE_2D,r),e.generateMipmap(e.TEXTURE_2D)}function Eu(e,t,r){let n=r>>1,o=(n+1)%3,i=(n+2)%3,a=e.box;return(r%2?t[n]-a[n]:a[n+3]-t[n])>=Math.max(.09,a[o]-t[o],t[o]-a[o+3],a[i]-t[i],t[i]-a[i+3])}function S0(e,t,r,n,o,i){let a=t.probe;if(!a)return;let s=o?128:192,l=o?1536:2048,c=e.createFramebuffer(),f=e.createRenderbuffer(),u=[];function d(h){let y=zt(e,h?"солнечный свет":"отражения",A0(h,Je(t.year)));u.push(y),e.useProgram(y);let g=b=>e.getUniformLocation(y,b);for(let b of["herbs","grove","cover"]){let x=le.indexOf(b);e.activeTexture(e.TEXTURE0+x),e.bindTexture(e.TEXTURE_2D,r[x]),e.uniform1i(g(`${b}Tex`),x)}return e.uniform3fv(g("sun"),t.sun),e.uniform4fv(g("covering"),n),g}function m(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let p=t.draws.filter(h=>h.pass==="masonry"||h.pass==="land"||h.pass==="grove");try{if(!c||!f)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,c),d(!0);let h=e.TEXTURE_2D,y=r[le.indexOf("walls")];e.activeTexture(e.TEXTURE0+le.indexOf("walls")),e.bindTexture(h,y),e.texStorage2D(h,1,e.DEPTH_COMPONENT24,l,l),e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let S of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(h,S,e.CLAMP_TO_EDGE);for(let S of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(h,S,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,h,y,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),m(),e.viewport(0,0,l,l),e.clear(e.DEPTH_BUFFER_BIT);for(let S of p){let R=S.box;if(t.heights.district){if(S.pass==="land")continue;let[C,z,k,F]=t.bounds;if(R[3]<C-86||R[0]>k+86||R[5]<z-86||R[2]>F+86)continue}else if(R[3]<557||R[0]>1016||R[5]<0||R[2]>610)continue;i(S)}let g=d(!1);e.uniform3fv(g("eye"),a);let b=g("face"),x=g("terrain"),w=e.TEXTURE_CUBE_MAP,E=r[le.indexOf("reflection")];e.activeTexture(e.TEXTURE0+le.indexOf("reflection")),e.bindTexture(w,E),e.texStorage2D(w,1+Math.floor(Math.log2(s)),e.RGBA8,s,s),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let S of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(w,S,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,f),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,s,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,f),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,s,s);let P=p.filter(S=>!S.omitFromProbe&&cr(S.box,a)<240**2);for(let S=0;S<6;S++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,0),m(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(b,S);for(let R of P)Eu(R,a,S)&&(e.uniform1i(x,+(R.pass==="land")),i(R))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(w)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(c),e.deleteRenderbuffer(f);for(let h of u)e.deleteProgram(h)}}function da(e){let t=null,r=0;function n(){t&&e.deleteSync(t),t=null}function o(){if(n(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!t)throw new Error("Сбой синхронизации WebGL 2.");r=performance.now(),e.flush()}function i(){if(!t)return!0;let s=e.clientWaitSync(t,0,0);if(s===e.TIMEOUT_EXPIRED&&performance.now()-r<15e3)return!1;if(n(),s!==e.ALREADY_SIGNALED&&s!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}async function a(s){let l=t;for(;t===l&&!i();)await vr(s),s.throwIfAborted()}return{mark:o,clear:n,available:i,waitForFrame:a}}var $n=class{#e=0;#t=0;#r=0;#o=0;#n=0;#i=0;get factor(){return[1,.875,.75,.65625,.5625][this.#e]}reset(){this.#o=this.#t=this.#r=this.#i=0}frame(t,r){let n=1e3/r,o=t-this.#o;if((n!==this.#n||o<=0||o>500)&&this.reset(),this.#n=n,this.#o&&(this.#r+=Math.min(o,4*n),++this.#t>=Math.ceil(r*.65))){let i=this.#r/this.#t/n;i>1.31&&(this.#e=Math.min(4,this.#e+1)),this.#i=i<1.09?this.#i+1:0,this.#i>=6&&(this.#e=Math.max(0,this.#e-1),this.#i=0),this.#t=this.#r=0}this.#o=t}};function L0(e,{instances:t,indices:r,xyz:n,normals:o}){let i=[];if(![0,0,0,0,1,1,1].every((s,l)=>t[l]===s))return i;let a=e.barriers.flatMap(s=>"points"in s&&(s.id===e.place?.landmark?.id||s.id===e.place?.belfry?.id)?[s.points]:[]);for(let s of e.draws){if(s.cull!=="back")continue;let[l,c,f,u,d,m]=s.box;if(!(d-c<8||Math.hypot(u-l,m-f)<12||!a.some(p=>Oe(p,(l+u)/2,(f+m)/2,!0)>0)))for(let p=s.start;p+6<=s.start+s.length;p+=3){let h=3*r[p],y=3*r[p+1],g=n[h],b=n[h+2],x=n[h+1],w=n[y],E=n[y+2],P=n[y+1];if(x-P<8)continue;let S=Math.hypot(w-g,E-b);if(S<12)continue;let R=(F,I,_,G)=>{let B=r[p+F];return o[4*B+3]===1&&n[3*B]===I&&n[3*B+1]===_&&n[3*B+2]===G};if(!R(0,g,x,b)||!R(1,w,P,E)||!R(2,g,P,b)||!R(3,w,P,E)||!R(4,g,x,b)||!R(5,w,x,E))continue;let C=.1,z=(w-g)*C/S,k=(E-b)*C/S;i.push([g+z,b+k,w-z,E-k,P+C,x-C])}}return i}function F0(e,t,r){return r.length?t.concat(r.filter(([n,o,i,a])=>(e[0]-n)*(a-o)>(e[2]-o)*(i-n))):t}var ku={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function D0(e){let t={...ku};matchMedia("(pointer:coarse)").matches&&(t.powerPreference="low-power"),navigator.vendor?.startsWith("Apple")&&(t.preserveDrawingBuffer=!0);let r=e.getContext("webgl2",t);if(!r)throw new pe("WEBGL2","capabilities");if(r.getParameter(r.MAX_TEXTURE_SIZE)<4096)throw new pe("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);let n=r.getExtension("WEBGL_debug_renderer_info"),o=!!(n&&/swiftshader|llvmpipe|software rasterizer/i.test(r.getParameter(n.UNMASKED_RENDERER_WEBGL))),i=r.getExtension("WEBGL_multi_draw"),a=o?null:r.getExtension("EXT_texture_filter_anisotropic"),s=a&&{name:a.TEXTURE_MAX_ANISOTROPY_EXT,value:Math.min(4,r.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT))};return{canvas:e,gl:r,slow:o,multi:i,aniso:s}}function I0(e){let[t,r,n,o,i]=e;return[t-n/2,r-n/2,1/(o*n),1/(i*n)]}function z0(e,t,r=new Map,n){let{gl:o,canvas:i,slow:a,multi:s,aniso:l}=e,{mesh:c,images:f,scene:u,square:d}=t,m=!!u.probe,p=m&&Je(u.year),h=matchMedia("(pointer:coarse)").matches,y=[],g=da(o);y.push(g.clear);function b(){for(let B of y.splice(0).reverse())B()}function x(B,j,W=y){if(!B)throw new Error("Не хватило графической памяти для квартала.");return W.push(()=>j(B)),B}function w(B,j){let W=x(o.createBuffer(),ie=>o.deleteBuffer(ie));return o.bindBuffer(B,W),o.bufferData(B,j,o.STATIC_DRAW),W}try{let j=function(T,L,N,H,$){w(o.ARRAY_BUFFER,L),o.enableVertexAttribArray(T),o.vertexAttribPointer(T,N,H,$,0,0)},Z=function(T){if(T.offset!==U){U=T.offset;for(let L=0;L<ie;L++)o.vertexAttribPointer(L+4,4,o.FLOAT,!1,Y,U*Y+L*16)}},ae=function(T){Z(T),o.drawElementsInstanced(o.TRIANGLES,T.length,o.UNSIGNED_INT,4*T.start,T.count)},_t=function(T,L){let N=T[L],H=L+1;if(s){for(;H<T.length&&T[H].offset===N.offset&&T[H].cull===N.cull;)H++;if(H>L+1){Z(N);for(let $=L;$<H;$++){let ee=T[$];Q[$-L]=ee.length,Ue[$-L]=4*ee.start,pt[$-L]=ee.count}return s.multiDrawElementsInstancedWEBGL(o.TRIANGLES,Q,0,o.UNSIGNED_INT,Ue,0,pt,0,H-L),H}}return ae(N),H},Fe=function(T){if(!tt)return;let L=ee=>o.getUniformLocation(T,ee);o.useProgram(T),o.uniform3fv(L("sun"),u.sun),o.uniform4fv(L("lightRect"),u.lightRect),o.uniform1i(L("landlightTex"),le.indexOf("landlight")),o.uniform1i(L("wallsTex"),le.indexOf("walls"));let N=L("eye"),H=L("clip"),$=[0,0,0,0,0,0];return ee=>(o.useProgram(T),o.disable(o.CULL_FACE),o.uniform3fv(N,ee.eye),o.uniformMatrix4fv(H,!1,ee.clip),tt.draw({eye:[ee.eye[0],-ee.eye[2],ee.eye[1]],pixelsPerMetreAtOne:o.drawingBufferHeight/(2*zr),visible(fe,te,re,oe){return $[0]=fe-oe,$[1]=re-oe,$[2]=-te-oe,$[3]=fe+oe,$[4]=re+oe,$[5]=-te+oe,lr($,ee)}}))},Xr=function(T,L,N){let H=te=>o.deleteProgram(te),$=(te,re)=>{if(!N)return()=>x(zt(o,te,re),H);let oe=x(o.createProgram(),H,N);return na(o,oe,te,re)},ee=["mirror",...Zr].map(te=>({pass:te,ready:$(te,k0(te,a,m,h,T,L,!!Kt,p))})),fe=tt&&$("square",E0(T,m));return()=>({steps:ee.map(({pass:re,ready:oe})=>{let X=oe(),se=gt=>o.getUniformLocation(X,gt);return o.useProgram(X),le.forEach((gt,we)=>{o.uniform1i(se(`${gt}Tex`),we)}),o.uniform1i(se("mirrorTex"),le.length),Kt&&o.uniform1i(se("squareMap"),le.length),T&&fa(o,X),o.uniform3fv(se("sun"),u.sun),o.uniform4fv(se("lightRect"),u.lightRect),o.uniform4fv(se("covering"),I0(u.cover)),{pass:re,program:X,hasMirror:se("hasMirror"),clip:se("clip"),eye:se("eye"),forward:se("forwardAxis"),up:se("upAxis"),right:se("rightAxis"),time:se("time"),soot:se("soot"),regions:se("visitorTile[0]"),silhouettes:se("silhouettes")}}),drawSquare:fe&&Fe(fe())})},bt=function(T,L){let N=T.maps.map((ee,fe)=>{let te=fe===T.maps.length-1,re=te?le.indexOf("clouds"):ua+fe,oe=x(o.createTexture(),se=>o.deleteTexture(se),L);o.activeTexture(o.TEXTURE0+re);let X=o.TEXTURE_2D;return o.bindTexture(X,oe),o.texImage2D(X,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,ee),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(X,o.TEXTURE_WRAP_S,te?o.REPEAT:o.CLAMP_TO_EDGE),o.texParameteri(X,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.generateMipmap(X),l&&fe<2&&o.texParameterf(X,l.name,l.value),{unit:re,texture:oe}}),H=T.garden,$=Xr(!0,!!H,L);return()=>{let ee=H&&P0(o,u,H,x,h),fe=H?.skip,te=fe?u.draws.filter(re=>!fe.has(re.offset)||re.pass!=="masonry"&&re.pass!=="grove"):u.draws;return{textures:N,draws:te,drawGarden:ee,post:Zc(o,x,h),...$()}}},rt=function(){ht=!1,lt=void 0,o.bindFramebuffer(o.FRAMEBUFFER,null);for(let T of y.splice(Mr).reverse())T();o.getError()},Er=function(T){let L=T();Zt(),lt=L,ht=!0},Zt=function(){o.finish();let T=o.getError();if(T!==o.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${T}.`)},$r=function(T,L){let N=fs(T,i.width/i.height),H=ht?lt:void 0,$=H?.steps??Oo,ee=H?.post.prepare()??null,fe=ds(H?.draws??u.draws,N,F0(N.eye,kr,Go)),te=fe.mirror.length>0;o.disable(o.CULL_FACE);let re=!1;for(let[X,se]of Le.entries())o.activeTexture(o.TEXTURE0+X),o.bindTexture(m&&le[X]==="reflection"?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,se);o.activeTexture(o.TEXTURE0+le.length),o.bindTexture(o.TEXTURE_2D,qe),H?.textures.forEach(({texture:X,unit:se})=>{o.activeTexture(o.TEXTURE0+se),o.bindTexture(o.TEXTURE_2D,X)});let oe=H?.drawGarden?.shadows(N,L)??0;o.bindVertexArray(B),o.bindBuffer(o.ARRAY_BUFFER,W),U=-1;for(let X of $){X.pass==="mirror"&&te&&(o.bindFramebuffer(o.FRAMEBUFFER,ct),o.viewport(0,0,ur.width,ur.height),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT)),X.pass===Zr[0]&&(o.bindFramebuffer(o.FRAMEBUFFER,ee),o.viewport(0,0,o.drawingBufferWidth,o.drawingBufferHeight),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT));let se=fe[X.pass];if(!se.length)continue;Kt&&(X.pass==="land"||X.pass==="meadow"||X.pass==="water")&&(o.activeTexture(o.TEXTURE0+le.length),o.bindTexture(o.TEXTURE_2D,X.pass==="water"?qe:Kt)),o.useProgram(X.program),X.pass==="land"&&H?.drawGarden?.land(X.regions,X.silhouettes),X.hasMirror&&o.uniform1i(X.hasMirror,Number(te)),o.uniform3fv(X.eye,N.eye),o.uniformMatrix4fv(X.clip,!1,N.clip),o.uniform3fv(X.forward,N.forward),o.uniform3fv(X.up,N.up),o.uniform3fv(X.right,N.right),o.uniform1f(X.time,L);let gt=-1;for(let we=0;we<se.length;){let kt=se[we];X.soot&&gt!==(kt.soot??0)&&(gt=kt.soot??0,o.uniform1f(X.soot,gt));let Bt=kt.cull==="back";re!==Bt&&(Bt?o.enable(o.CULL_FACE):o.disable(o.CULL_FACE),re=Bt),we=_t(se,we),oe++}}return H?.drawGarden&&(oe+=H.drawGarden.render(N,L)),oe+=(H?.drawSquare??Ee)?.(N)??0,H&&(H.post.draw(N,u.sun),oe++),g.mark(),oe};var E=j,P=Z,S=ae,R=_t,C=Fe,z=Xr,k=bt,F=rt,I=Er,_=Zt,G=$r;let B=x(o.createVertexArray(),T=>o.deleteVertexArray(T));o.bindVertexArray(B),w(o.ELEMENT_ARRAY_BUFFER,c.indices),j(0,c.xyz,3,o.FLOAT,!1),j(1,c.normals,4,o.BYTE,!1),j(2,c.paint,4,o.UNSIGNED_BYTE,!0),j(3,c.uv,2,o.UNSIGNED_SHORT,!0);let W=w(o.ARRAY_BUFFER,c.instances),ie=m&&!p?4:2,Y=ie*16,U=-1;for(let T=4;T<4+ie;T++)o.enableVertexAttribArray(T),o.vertexAttribDivisor(T,1);o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.NONE),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1);let Q=new Int32Array(u.draws.length),Ue=new Int32Array(u.draws.length),pt=new Int32Array(u.draws.length),Le=le.map((T,L)=>{let N=v0[T],H=!Qt(T),$=H?r.get(T):void 0,ee=$?.texture??o.createTexture();if(!ee)throw new Error("Не хватило памяти для материалов квартала.");let fe=$??{texture:ee,users:0};if(H&&!$&&r.set(T,fe),fe.users++,y.push(()=>{--fe.users===0&&(H&&r.delete(T),o.deleteTexture(ee))}),$||m&&(T==="reflection"||T==="walls"))return ee;let te=f[T];if(!te)throw new Error("Пропущен материал квартала.");let re=o.TEXTURE_2D;return o.activeTexture(o.TEXTURE0+L),o.bindTexture(re,ee),T==="walls"?o.texImage2D(re,0,o.RG8,o.RG,o.UNSIGNED_BYTE,te):o.texImage2D(re,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,te),o.texParameteri(re,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(re,o.TEXTURE_MIN_FILTER,N.mips?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(re,o.TEXTURE_WRAP_S,N.repeat||T==="clouds"||T==="reflection"?o.REPEAT:o.CLAMP_TO_EDGE),o.texParameteri(re,o.TEXTURE_WRAP_T,N.repeat?o.REPEAT:o.CLAMP_TO_EDGE),N.mips&&!(d&&T==="landlight")&&o.generateMipmap(re),l&&(T==="soil"||T==="grass")&&o.texParameterf(re,l.name,l.value),ee}),ct=x(o.createFramebuffer(),T=>o.deleteFramebuffer(T)),qe=x(o.createTexture(),T=>o.deleteTexture(T)),Hr=x(o.createRenderbuffer(),T=>o.deleteRenderbuffer(T));o.bindFramebuffer(o.FRAMEBUFFER,ct),o.activeTexture(o.TEXTURE0+le.length),o.bindTexture(o.TEXTURE_2D,qe),o.texStorage2D(o.TEXTURE_2D,1,o.RGBA8,ur.width,ur.height);for(let T of[o.TEXTURE_WRAP_S,o.TEXTURE_WRAP_T])o.texParameteri(o.TEXTURE_2D,T,o.CLAMP_TO_EDGE);for(let T of[o.TEXTURE_MIN_FILTER,o.TEXTURE_MAG_FILTER])o.texParameteri(o.TEXTURE_2D,T,o.LINEAR);if(o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,qe,0),o.bindRenderbuffer(o.RENDERBUFFER,Hr),o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_COMPONENT24,ur.width,ur.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,Hr),o.bindRenderbuffer(o.RENDERBUFFER,null),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");o.bindFramebuffer(o.FRAMEBUFFER,null);let Kt=d&&x(i0(o,d.field,u.paving),T=>o.deleteTexture(T)),tt=d&&x(new Wn(o,d.terrain,d.field,d.fixtures,h),T=>T.dispose()),{steps:Oo,drawSquare:Ee}=Xr(!1,!1)();tt&&R0(o,u,Le[le.indexOf("landlight")],f.landlight,tt);let Mr=y.length,lt,ht=!1;async function Yr(T,L){if(lt)return;let N=[];try{let H=bt(T,L?N:void 0);if(L){let $=da(o);try{$.mark(),await $.waitForFrame(L),L.throwIfAborted()}finally{$.clear()}y.push(...N),N.length=0}Er(H)}catch(H){throw L?.aborted||rt(),H}finally{for(let H of N.reverse())H()}}o.enable(o.DEPTH_TEST),o.depthFunc(o.LEQUAL),o.disable(o.CULL_FACE),o.cullFace(o.BACK),o.frontFace(o.CCW),o.disable(o.BLEND),o.clearColor(0,0,0,0),m&&(o.bindVertexArray(B),o.bindBuffer(o.ARRAY_BUFFER,W),S0(o,u,Le,I0(u.cover),h,ae));let kr=u.barriers.flatMap(T=>"points"in T&&T.opaque?T.opaque:[]),Go=d?L0(u,c):[];return n&&Er(bt(n)),{render:$r,dispose:b,finish:Zt,available:g.available,waitForFrame:g.waitForFrame,install:Yr,detailed:()=>!!lt,discardDetail:rt,setQuality(T){ht=T&&!!lt}}}catch(B){throw b(),B}}function pa(e){e.draw.dispose(),e.cover.close()}function Yt(e,t){let r=hs(e,t);if(r.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:r.world,message:r.kind==="moved"?Nc(r.reason,r.world):""}}function Au(e,t,r,n,o){if(r&&r.world!==n.world)return{...Yt(e,r),restored:!0};let i=Yt(e,an(o)).world;if(r){if(ln(r,i))return{world:new go(e,{...r,deck:r.support===Rr}),message:"",restored:!0};if(t?.previous){let{heights:a,bounds:s,barriers:l}=t.previous;if(ln(r,{year:e.year,ground:new qt(a,s,l)}))return{...Yt(e,r),restored:!0}}if(t&&ln(r,{year:e.year,ground:new qt(e.heights,e.bounds,t.surveyed)}))return{...Yt(e,r),restored:!0}}return{world:i,message:r?"Сохранённая позиция недоступна. Вы у начала маршрута.":"",restored:!1}}function _0(e,t){let r=new Map,n=new _n,{canvas:o,slow:i}=e;async function a(s,l,c,f){let u=await Cc(t,s,l,c,m=>r.has(m),n),d;try{l.throwIfAborted();let{world:m,message:p,restored:h}=f(u.scene,u.square);c(87);try{d=z0(e,u,r)}catch(y){throw ot(y,"RENDER","gpu")}return{visit:{world:m,draw:d,scene:u.scene,cover:Vc(u),slow:i},message:p,restored:h}}catch(m){d?.dispose();for(let p of Object.values(u.images))p.close();throw m}}return{initial(s,l,c){return a(s?.year??Vt,l,c,(f,u)=>Au(f,u,s,t,o.clientWidth/o.clientHeight))},change(s,l,c,f){return a(s,c,f,u=>Yt(u,l))}}}var B0=["ultra-surface.webp","ultra-nrm.webp"],V0=["ultra-botany.webp","ultra-light.webp"],U0="ultra-garden.bin.gz",ha="garden.mp3",q4=[...B0,...V0,"ultra-sky.webp",U0,ha];function Pu(e){D(e.byteLength>=24,"длина файла сада");let t=4+new DataView(e).getUint32(0,!0);D(t>4&&t<256*1024&&t+16<e.byteLength,"таблица сада");let r=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t-4)));D(r&&Array.isArray(r.skip)&&r.skip.length<=128&&r.skip.every(i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0)&&typeof r.selection=="string"&&/^[a-f0-9]{64}$/.test(r.selection)&&Array.isArray(r.draws)&&r.draws.length>0&&r.draws.length<=2048&&r.draws.every(i=>Ar(i)&&(!("actor"in i)||typeof i.actor=="number"&&Number.isInteger(i.actor)&&i.actor>=0&&i.actor<Nn&&i.count===1)&&(!("fade"in i)||typeof i.fade=="number"&&i.fade>=1&&i.fade<=54)),"группы сада");let n=e.slice(t);return{mesh:Pr(n,{draws:r.draws,byteLength:n.byteLength}),skip:new Set(r.skip),draws:r.draws,selection:r.selection}}async function Kn(e,t){let r=V[e],n=await Bn(e,r.sha256,r.bytes,t);return Rt(n,r,e)}async function C0(e,t){let r=new AbortController,n=AbortSignal.any([t,r.signal]),o=[],i=[...B0,...e===1911?V0:[],"ultra-sky.webp"];async function a(c,f){let u=new Blob([await Kn(c,n)],{type:"image/webp"}),d=await createImageBitmap(u,{premultiplyAlpha:c==="ultra-botany.webp"?"premultiply":"none",colorSpaceConversion:"none"}),m=c==="ultra-sky.webp";if(n.aborted||d.width!==(m?4096:2048)||d.height!==(m?1024:2048))throw d.close(),n.throwIfAborted(),new Error("Неверный размер карты детализации.");o[f]=d}let s={maps:o};async function l(){if(e===1911){let c=await Kn(U0,n),f=await Vr(c,12*1024*1024);n.throwIfAborted(),s.garden=Pu(f)}}try{return await Promise.all([...i.map(a),l()]),n.throwIfAborted(),s}catch(c){throw r.abort(),o.forEach(f=>f.close()),c}}var N0="yaroslavl-walk.graphics.v1";function Ru(){let e=new URLSearchParams(location.search).get("quality");if(e==="ultra"||e==="standard")return e==="ultra";try{let t=localStorage.getItem(N0);if(t)return t==="ultra"}catch{}return!1}function q0(e,t){let r=Ru(),n=!1,o=null;function i(){e.setAttribute("aria-pressed",String(n)),e.setAttribute("aria-busy",String(!!o)),e.title=o?"Загружаем детальные материалы…":n?"Вернуть обычную графику (U)":"Включить улучшенную графику (U)"}function a(){o?.controller.abort(),o?.frameSettled?.(),o=null,i()}function s(u,d){u.draw.setQuality(d),t.paint(u)}function l(u){n=r=!1;try{u.draw.detailed()&&u.draw.discardDetail(),s(u,!1),u.draw.finish(),t.report("Не удалось включить «Ультра». Обычная графика доступна.")}catch(d){t.failed(d)}i()}async function c(u=t.current(),d=!1){if(a(),!u||!r&&!u.draw.detailed())return;let m={controller:new AbortController};try{if(r&&!u.draw.detailed()){o=m,i();let y=AbortSignal.any([m.controller.signal,AbortSignal.timeout(45e3)]),g=d?new Promise(x=>{m.frameSettled=x}):void 0,b=await C0(u.world.year,y).finally(()=>g);try{if(d&&await vr(y),y.throwIfAborted(),t.current()?.draw!==u.draw)return;await u.draw.install(b,d?y:void 0)}finally{b.maps.forEach(x=>x.close())}}let p=t.current();if(m.controller.signal.aborted||!p||p.draw!==u.draw)return;let h=r;if(s(p,h),d&&(m.confirming=!0,await p.draw.waitForFrame(m.controller.signal)),m.controller.signal.aborted||t.current()?.draw!==u.draw)return;p.draw.finish(),n=h}catch{let p=t.current();!m.controller.signal.aborted&&p&&p.draw===u.draw&&l(p)}finally{o===m&&(o=null),i()}}function f(){if(t.current()){r=!r;try{localStorage.setItem(N0,r?"ultra":"standard")}catch{}c()}}return e.addEventListener("click",f),{toggle:f,active:()=>n,confirming:()=>!!o?.confirming,recover(u){return!n&&!o?.confirming||!u.draw.detailed()||t.current()?.draw!==u.draw?!1:(a(),n=r=!1,u.draw.discardDetail(),i(),t.report("Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой."),!0)},reset(u=!1){a(),u&&(r=!1),n=!1,i()},prepare(u){r&&c(u,!0)},enter(){if(o?.frameSettled){o.frameSettled(),o.frameSettled=void 0;return}a(),n=!1,i(),r&&c()}}}var qo=[[775,379],[765,378],[766,366],[753.45,359.15]];var O0=32,Tr=128;function Zn(e){let t=1-e,r=n=>t*t*t*qo[0][n]+3*t*t*e*qo[1][n]+3*t*e*e*qo[2][n]+e*e*e*qo[3][n];return{x:r(0),z:r(1)}}var $t=[0];for(let e=1;e<=Tr;e++){let t=Zn((e-1)/Tr),r=Zn(e/Tr);$t.push($t[e-1]+Math.hypot(t.x-r.x,t.z-r.z))}var Lu=$t[Tr];function Fu(e,t,r){let n=Math.max(0,Math.min(1,(e-t)/(r-t)));return n*n*(3-2*n)}function Iu(e){let n=Math.max(0,Math.min(21.6,e-.7)),o=21.6-1.4,i=n<1.4?n*n/(2*1.4):n>o?o-(21.6-n)**2/(2*1.4):n-1.4*.5;return Lu*i/o}function ba(e){let t=Iu(e),r=1;for(;r<Tr&&$t[r]<t;)r++;let n=(t-$t[r-1])/($t[r]-$t[r-1]),o=(s,l)=>Fu(e,s,l),i=-52-47*o(.45,4.72)+50*o(4.72,9.3)+13*o(9.3,13.2)-18*o(13.2,21.8)-151*o(23.1,31.25),a=8.5+5*o(.25,2.1)-23*o(2.1,5.1)+24*o(5.1,9.8)-5*o(9.8,13.4)+27*o(13.4,22.7)-35*o(23,28.5);return{...Zn((r-1+n)/Tr),yaw:Math.atan2(Math.sin(i*xe),Math.cos(i*xe)),pitch:a*xe}}var Jn=class{#e=0;advance(t,r){let n=Math.max(0,Math.min(r,Ti));if(!n)return!0;this.#e=Math.min(O0,this.#e+n);let o=ba(this.#e),i=t.pose,a=(o.x-i.x)/(n*sn),s=(o.z-i.z)/(n*sn),l=Math.cos(i.yaw),c=Math.sin(i.yaw);t.step({side:a*l+s*c,straight:a*c-s*l,turn:0,tilt:0},n),t.look(o.yaw-i.yaw,o.pitch-i.pitch);let f=t.pose;return Math.hypot(f.x-o.x,f.z-o.z)<.025&&this.#e<O0}},Du=$t.map((e,t)=>Zn(t/Tr));function G0(e,t){return Du.some(r=>(r.x-e)**2+(r.z-t)**2<.46)}var j0=32,W0={walk:.755,run:1.45};function zu(e,t){if(t.duration<37.95||t.duration>38.1)throw new Error("Неверная длина звуковой дорожки.");let r=e.createGain();r.gain.value=0,r.connect(e.destination);let n=e.createBufferSource();n.buffer=t,n.loop=!0,n.loopEnd=j0,n.connect(r),n.start();let o=0;return{active(i,a=e.currentTime){r.gain.cancelScheduledValues(a),r.gain.setTargetAtTime(i?.82:0,a,i?.12:.025)},footstep(i,a=e.currentTime){let s=e.createBufferSource(),l=e.createBiquadFilter(),c=e.createGain(),f=e.createStereoPanner(),u=(o*7+1)%11;s.buffer=t,s.playbackRate.value=.93+.121*(o*23%17)/17,f.pan.value=o%2?.115:-.115,l.type="lowpass",l.frequency.value=i?1260:8900,l.Q.value=.36,c.gain.value=(i?.235:.39)*(.87+o*5%9*.026),s.connect(l).connect(f).connect(c).connect(r),s.start(a,j0+.5+u*.5,.435),o++}}}function _u(e,t,r){let{x:n,z:o}=t.world.pose;if(r&&t.world.year===1911&&G0(n,o))return!1;let[i,a,s]=t.scene.cover;e.drawImage(t.cover,Math.round((n-i)/s),Math.round((o-a)/s),1,1,0,0,1,1);let[l,c]=e.getImageData(0,0,1,1).data;return c>l+2}function H0(e,t){let r,n,o,i=null,a=!1,s=!1,l=0;function c(){e.setAttribute("aria-pressed",String(s)),e.setAttribute("aria-busy",String(!!o)),e.title=o?"Загружаем звуки сада…":s?"Выключить звук (V)":"Включить звуки прогулки (V)",n?.active(s&&a)}async function f(){if(o||s){o?.abort(),o=void 0,s=!1,c();return}let u=new AbortController;o=u,c();try{if(r??=new AudioContext,await r.resume(),u.signal.throwIfAborted(),!n){let d=AbortSignal.any([u.signal,AbortSignal.timeout(3e4)]),m=await Kn(ha,d),p=await r.decodeAudioData(m);d.throwIfAborted();let h=document.createElement("canvas");h.width=h.height=1,i=h.getContext("2d",{willReadFrequently:!0}),n=zu(r,p)}s=!0}catch{u.signal.aborted||t("Звук недоступен. Прогулку можно продолжить без звука.")}finally{o===u&&(o=void 0,c())}}return e.addEventListener("click",()=>{f()}),{toggle:f,play(u){a=u,l=0,n?.active(a&&s)},walk(u,d,m,p){!s||!a||!n||d<=0||d>W0[m]||(l+=d/W0[m],!(l<1)&&(l-=1,n.footstep(!!i&&_u(i,u,p))))}}}var X0=45e3,Y0="#lyceum-1911",$0="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function et(e,t){e.textContent!==t&&(e.textContent=t),e.hidden=t.length===0}function Bu(e,t,r,n){let o=e.clientWidth||1,i=e.clientHeight||1,a=matchMedia("(pointer:coarse)").matches,s=t?r?512*288:a?1280*720:1920*1080:r||a?1920*1080:2880*1620,l=Math.min(4096/Math.max(o,i),Math.sqrt(s/(o*i)),Math.max(1,devicePixelRatio)*(t?1:1.55)),c=Math.max(1,Math.round(o*l*n)),f=Math.max(1,Math.round(i*l*n));e.width!==c&&(e.width=c),e.height!==f&&(e.height=f)}function K0(){let e=wa("yaroslavl-walk"),t=!1,r="capabilities",n=O("#view"),o=O("#details"),i=O("#progress"),a=O("#begin"),s=O("#screen"),l=O("#hint"),c=O("#notice"),f=O("#needle"),u=O("#menu"),d=O("#top"),m=O("#commands"),p=O("#walk"),h=O("#retry"),y=O("#feedback"),g=O("#again"),b=null,x,w,E,P=!1,S=!0,R=!1,C=0,z=0,k="loading",F=0,I=0,_=0,G=-1e4,B=0,j=!1,W=!1,ie=!1,Y=null,U="",Z=!1,ae=new $n,Q=matchMedia("(pointer:coarse)"),Ue=0,pt=matchMedia("(prefers-reduced-motion: reduce)"),_t=O("#tour"),Le,ct=H0(O("#sound"),Fe),qe=q0(O("#quality"),{current:()=>b?.current,paint:T=>bt(T,j&&k==="walking"),failed:rt,report:Fe});function Hr(T){_t.hidden=T!==1911,Le=void 0,qe.enter()}function Kt(){return k==="walking"&&!o.open&&!Ee.dialog.open&&b?b.current.world:null}function tt(){!b||!w||(w.save(b.current.world)||et(O("#storage"),$0),R=!1,C=performance.now())}function Fe(T,L){clearTimeout(z),E=L,g.hidden=!L,O("#feedback-check").hidden=!L,y.hidden=!T,O("#message").textContent=T,T&&!L&&(z=window.setTimeout(()=>Fe(""),7600))}function Xr(){ct.play(!1),lt.clear(),cancelAnimationFrame(F),F=0,et(l,""),et(c,""),k==="walking"&&tt(),Fe("")}function Oo(){if(b){if(k!=="walking"){Ee.menu.focus({preventScroll:!0});return}ct.play(!0),n.focus({preventScroll:!0}),I=performance.now(),ae.reset(),Ue=0,G=-1e4,ie=j,W=!1,j=!1,et(c,b.current.world.notice),F=requestAnimationFrame(Er)}}let Ee=Oc({available:()=>!!b&&!o.open,freeze:Xr,select(T){b&&b.pending!==T&&(Ee.progress(T),b.select(T))},cancel:()=>b?.cancel(),resume:Oo});function Mr(T){et(l,T),B=performance.now()+4900}let lt=vs(n,O("#joystick"),O("#run"),{active:Kt,pause:Zt,map:()=>kr(!0),hint:Mr});function ht(T){let L=T==="walking";k=T,document.body.dataset.mode=T,u.hidden=d.hidden=m.hidden=L,p.hidden=!L,O("#actions").hidden=T!=="ready"&&T!=="paused",O("#failure").hidden=T!=="error",O("#loading").hidden=T!=="loading",O("#begin span").textContent=T==="paused"||P?"Продолжить":"Начать прогулку",Ee.menu.disabled=T==="loading"||T==="error",O("#about").hidden=T==="loading"||T==="error",n.tabIndex=L?0:-1,L||(ct.play(!1),lt.clear(),et(c,""),et(l,""),cancelAnimationFrame(F),F=0)}function bt(T,L){Bu(n,L,T.slow,L&&qe.active()&&!T.slow?ae.factor:1);let N=T.world.pose;try{T.draw.render(N,_)}catch(H){if(Z||!qe.recover(T))throw H;T.draw.render(N,_),T.draw.finish()}f.style.transform=`rotate(${-N.yaw}rad)`,k==="walking"&&et(c,T.world.notice)}function rt(T){qe.reset(Z),Le=void 0,Y?.abort(),Y=null,b?.dispose(),b=null,Ee.close(),Fe(""),o.open&&o.close(),ht("error");let L=ot(T,r==="fetch"||r==="manifest"?"DATA":"RENDER",r);t=L.code==="HTTP_410",h.textContent=t?"Обновить страницу":"Повторить",O("#reason").textContent=e.fail(L),h.focus({preventScroll:!0})}function Er(T){F=0;let L=b?.current;if(!(!L||!Kt()))try{let N=Math.max(0,(T-I)/1e3);I=T;let H=L.world.pose,$=lt.advance(L.world,N),ee=$.moving;Le&&(ee?(Le=void 0,et(l,"")):(Le.advance(L.world,N)||(Le=void 0,Mr("Теперь можно идти в любую сторону")),ee=!0));let fe=L.world.pose;ct.walk(L,Math.hypot(fe.x-H.x,fe.z-H.z),$.gait,qe.active()),ee&&(!y.hidden&&!E&&Fe(""),G=T,W=!0,R=!0),R&&(T-G>400||T-C>=2e3)&&tt();let te=W||T-G<(L.slow?620:190),re=!L.slow&&!pt.matches&&(L.world.pose.x>780||qe.active());!pt.matches&&(!L.slow||te)&&(_+=Math.min(.24,N)),B<T&&!l.hidden&&et(l,""),ie||=ee||te!==j||re;let oe=qe.active()&&!L.slow,X=Q.matches||!te?30:60,se=!oe||!re||te&&!j||T-Ue>=1e3/X-1.6;ie&&se&&!qe.confirming()&&L.draw.available()&&(oe&&(te||re)&&ae.frame(T,X),Ue=T,bt(L,te||re),W=!1,j=te,ie=!1),F=requestAnimationFrame(Er)}catch(N){rt(N)}}function Yr(){if(!b||k!=="ready"&&k!=="paused"||o.open||Ee.dialog.open)return;let T=k==="ready";lt.clear(),S=!1,tt(),T&&U&&U===location.hash&&(history.replaceState(null,"",location.pathname+location.search),U=""),ht("walking"),Oo(),T&&!Le&&Mr(matchMedia("(pointer:coarse)").matches?"Слева — движение, справа — обзор":"Щёлкните по сцене для обзора мышью")}function Zt(){Ee.cancel();let T=b?.current;if(!(k!=="walking"||!T)){tt(),ht("paused"),a.focus({preventScroll:!0});try{bt(T,!1)}catch(L){rt(L)}}}function kr(T){if(!b||o.open||Ee.dialog.open)return;Zt();let L=b?.current;if(L){if(O("#history").hidden=T,O("#district").hidden=!T,O("#dialogTitle").textContent=T?"Карта квартала":"О реконструкции",T){let N=Yc(x,L.scene),[H,$,ee,fe]=L.scene.bounds;O("#mapSize").textContent=ee-H+" × "+(fe-$)+" м";let te=O("#mapStatus");et(te,""),Kc(O("#plan"),L.scene,L.cover,L.world.pose,N),$c(O("#stops"),N,L.world.year,L.world.pose,re=>{if(!(!o.open||!b||b.current!==L))try{let oe=Yt(L.scene,re);if(!b.reposition(oe.world)){et(te,"Не удалось показать это место. Вы остались в прежней точке.");return}Le=void 0,o.close(),Yr(),Fe(oe.message)}catch(oe){rt(oe)}})}o.showModal(),o.scrollTop=0}}async function Go(){if(Y||b)return;if(Z){O("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),r="capabilities";let T=new AbortController;Y=T,ht("loading"),i.value=0;let L=window.setTimeout(()=>T.abort(new DOMException("timeout","TimeoutError")),X0),N=null;try{let H=D0(n);r="manifest",e.stage(r);let $=await Uc(T.signal);T.signal.throwIfAborted(),x=$,Ee.configure($),w=new cn($);let ee=w.read();et(O("#storage"),ee.kind==="unavailable"?$0:"");let fe=location.hash===Y0,te=!fe&&ee.kind==="candidate"?ee.data:void 0,re=_0(H,$);i.value=7;let oe=Li(location.hash)??ra(location.hash)??oa($,location.hash);U=oe||fe?location.hash:"";let X=we=>{Y===T&&(i.value=we)};r="fetch",e.scene(oe?.year??te?.year??Vt,!oe&&!!te);let se=oe?await re.change(oe.year,oe.view,T.signal,X):await re.initial(te,T.signal,X);N=se.visit,T.signal.throwIfAborted(),P=!!se.restored,S=!oe&&!P,r="firstFrame",e.stage(r),bt(N,!1);let gt=$e(N.world.year);gt?qe.prepare(N):N.draw.finish(),i.value=96,await document.fonts.ready;do await vr(T.signal),T.signal.throwIfAborted();while(!N.draw.available());if(gt&&N.draw.finish(),H.gl.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene(N.world.year,P),e.ready(N.world.year),r="ready",b=new Vn(N,{prepare(we,kt,Bt){if(!AbortSignal.timeout)throw new pe("ABORT_TIMEOUT","capabilities");let ga=AbortSignal.any([Bt,AbortSignal.timeout(X0)]);return re.change(we,kt,ga,Z0=>{ga.aborted||Ee.progress(we,Z0)})},nextFrame:vr,paint(we){bt(we,!1),we.draw.finish()},release:pa,commit(we,kt){S=!1,j=!1,e.ready(we.world.year),Ee.update(we.world.year),Hr(we.world.year),tt(),Ee.close(),Fe(kt)},failed(we,kt){Ee.close();let Bt=ot(kt,"DATA","fetch");t=Bt.code==="HTTP_410",g.textContent=t?"Обновить страницу":"Повторить",Fe(`Не удалось открыть ${we} год. ${e.fail(Bt,we)}`,we)}}),Ee.update(N.world.year),N=null,oe?Fe(se.message||oe.name):ee.kind==="invalid"?Fe("Сохранение повреждено или устарело. Вы у начала маршрута."):Fe(se.message),i.value=100,ht("ready"),Hr(b.current.world.year)}catch(H){N&&pa(N),Y===T&&rt(T.signal.aborted?ot(H,"TIMEOUT",r):H)}finally{clearTimeout(L),Y===T&&(Y=null)}}_t.addEventListener("click",()=>{if(!(!b||b.current.world.year!==1911||Ee.dialog.open||o.open))try{let{world:T}=Yt(b.current.scene,ba(0)),L=_;if(_=0,!b.reposition(T)){_=L,Fe("Не удалось начать маршрут. Вы остались в прежней точке.");return}Le=new Jn,Fe(""),Yr(),Mr("Начните идти или осмотритесь, чтобы взять управление")}catch(T){rt(T)}}),document.addEventListener("keydown",T=>{!b||o.open||Ee.dialog.open||T.repeat||T.ctrlKey||T.altKey||T.metaKey||T.shiftKey||(T.code==="KeyU"&&(T.preventDefault(),qe.toggle()),T.code==="KeyV"&&(T.preventDefault(),ct.toggle()))}),a.addEventListener("click",Yr),h.addEventListener("click",()=>t?location.reload():void Go()),O("#pause").addEventListener("click",Zt),O("#map").addEventListener("click",()=>kr(!0)),O("#quickMap").addEventListener("click",()=>kr(!0)),O("#about").addEventListener("click",()=>kr(!1)),O("#close").addEventListener("click",()=>o.close()),ea(o,()=>o.close()),O("#dismiss").addEventListener("click",()=>Fe("")),g.addEventListener("click",()=>{t?location.reload():E&&Ee.select(E)}),s.hidden=!document.fullscreenEnabled,s.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{s.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let T=!!document.fullscreenElement,L=T?"Выйти из полноэкранного режима":"На весь экран";s.title=L,s.setAttribute("aria-label",L),O("#screen use").setAttribute("href",T?"#shrink":"#expand")}),n.addEventListener("webglcontextlost",T=>{T.preventDefault(),Z=!0,rt(new pe("CONTEXT_LOST","gpu"))}),n.addEventListener("webglcontextrestored",()=>{Z=!1,O("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let $r=0;return window.addEventListener("resize",()=>{cancelAnimationFrame($r),$r=requestAnimationFrame(()=>{let T=b?.current;if(T)try{if(k==="ready"&&S&&!Ee.dialog.open){let L=an(n.clientWidth/n.clientHeight),N=T.world.pose;T.world.look(L.yaw-N.yaw,L.pitch-N.pitch)}bt(T,j&&k==="walking")}catch(L){rt(L)}})}),window.addEventListener("hashchange",()=>{location.hash!==Y0&&!Li(location.hash)&&!ra(location.hash)&&!(x&&oa(x,location.hash))||(k==="walking"&&tt(),location.reload())}),Go(),()=>b?.current.world}K0();
