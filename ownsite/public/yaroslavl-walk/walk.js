var V={"ultra-surface.webp":{bytes:1647342,sha256:"75b1e76063816531a434e4c1ca20bfe6c094c740a67afafde760b88147201580"},"ultra-nrm.webp":{bytes:2269122,sha256:"2fff41568e3024b76e0ae1cafbf010a760ab042b128aa15315a697ba43fc730b"},"ultra-botany.webp":{bytes:338728,sha256:"cd4142e565f381a16e70e1817bb3207806a2b5e35f62703700c3646b44324f65"},"ultra-light.webp":{bytes:461830,sha256:"c6374fb127593b1e912d0ef074f2d2b8230649860dd5b6ad2b9f9803f0eedc23"},"ultra-sky.webp":{bytes:245658,sha256:"1a4a6394903b736ec2ba3fd20f53ae9eb5ee2e9ee0fb793395e88752f57cfc97"},"ultra-garden.bin.gz":{bytes:3643848,sha256:"1c0c0cad5bf4f12129064a5f7422a0c1edbba60db8f1930b99d6a26e5d1293b7"},"garden.mp3":{bytes:609009,sha256:"aa8e0a75e8ac276a70f0dbf9f9adfa49b4b219e0f7520978b59fe5ae2a38b3b6"}};var Zo={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},Il=Object.keys(Zo),le=class extends Error{code;phase;meta;constructor(t,n,o={},r=Zo[t]){super(r),this.code=t,this.phase=n,this.meta=o}};function Oe(e,t,n,o={}){return e instanceof le?(e.meta={...o,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new le("TIMEOUT",n,o):new le(t,n,o)}function Zr(e,t,n){let o=e.status,r={asset:t,status:o,expectedVersion:n.slice(0,16)};if(o!==200)throw new le(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",r);if(!e.body)throw new le("FETCH","fetch",r);if(e.headers.get("content-type")?.includes("text/html"))throw new le("MIME","fetch",r);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new le("GZIP_STREAM","unpack",r);return e.body}function Jo(e){let t=n=>{throw new le(n,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function Qo(e){let t=document.getElementById("launch-help"),n=t?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),r=performance.now(),i=!1,s=null,a=null,l=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let f=t.querySelector("button");f&&(f.hidden=!0);let c=t.querySelector("span");c&&(c.textContent="Долго загружается?")}function u(f,c){let d=c?.meta,m={route:e,build:n,phase:f,code:c?.code??null,asset:d?.asset??null,expectedVersion:d?.expectedVersion??null,status:d?.status??null,elapsedMs:Math.round(performance.now()-r),bytes:d?.bytes??null,year:s,restored:a,firstFrame:i};for(let h of o)h.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return u("script"),{begin(f){r=performance.now(),i=!1,s=f??null,a=null,t&&(t.hidden=!1),u("capabilities")},stage(f){u(f)},scene(f,c=!1){s=f,a=c,u("fetch")},ready(f){i&&s===f&&!l||(l=!1,i=!0,s=f,t&&(t.hidden=!0),u("ready"))},fail(f,c){l=!0,c!==void 0&&(s=c),u(f.phase,f);let d=f.meta.asset;return f.message+" ["+f.code+(d?" · "+d:"")+"]"}}}var De=[1911,1962,2026],xt=De[0];function Ie(e){return De.some(t=>t===e)}function Pt(e,t){return typeof e=="number"&&Object.hasOwn(t.calendar,e)}var mr=["masonry","land","grove","meadow","water","sky"],ne=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],ti=["cover","reflection","landlight","walls"],Lt=e=>ti.some(t=>t===e),Gs=[...ne.filter(e=>!Lt(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],qs=["mesh.bin.gz","scene.json",...ti.map(e=>`${e}.webp`)],Ws=["placements.json.gz","survey.json"];function dr(e,t){return e===xt?t:`${e}-${t}`}function jn(e,t){return Lt(t)?dr(e,`${t}.webp`):`${t}.webp`}var ri=[...Gs,...De.flatMap(e=>qs.map(t=>dr(e,t)))],Hs=[...ri,...De.flatMap(e=>Ws.map(t=>dr(e,t)))];function Yn(e,t){return e==="a2860b6018c61989a85f56bb83bde930a6e99fe322f2091543cafb1c8cd962cc"&&t==="74cec68e3a5e3844cd5c8918d013bfa1e771de8bf283d332cae19461bdc702a9"}var $n="cal-leaves.bin.gz";function Kn(e){return[e.plan,e.ground,$n,...e.maps,...e.layers]}function ei(e){return e===null||ie(e)&&Re(e.id)&&et(e.x)&&et(e.z)&&typeof e.key=="string"&&/^[a-z0-9_-]{1,60}$/.test(e.key)&&typeof e.name=="string"&&e.name.length>0&&e.name.length<=240}function Xs(e,t){return ie(e)&&Re(e.terrain,1010,t)&&e.plan===`cal-plan-${e.terrain}.json.gz`&&e.ground===`cal-ground-${e.terrain}.bin.gz`&&Array.isArray(e.maps)&&(e.maps.length===1||e.maps.length===2)&&e.maps.every(n=>typeof n=="string"&&/^cal-paint-\d{4}\.webp$/.test(n))&&et(e.blend)&&e.blend>=0&&e.blend<=1&&(e.maps.length===1?e.blend===0:e.maps[0]<e.maps[1])&&Array.isArray(e.layers)&&e.layers.length>0&&e.layers.length<=60&&e.layers.every(n=>typeof n=="string"&&/^cal-(?:model|town)-[a-z0-9-]+\.bin\.gz$/.test(n))&&new Set(e.layers).size===e.layers.length&&Re(e.objects,1,1e4)&&st(e.selection)&&ei(e.landmark)&&ei(e.belfry)&&typeof e.chambers=="boolean"}function z(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function ie(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Re(e,t=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=n}function et(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function ye(e,t){return Array.isArray(e)&&e.length===t&&e.every(et)}function st(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function ni(e){return ye(e,4)&&e[0]<e[2]&&e[1]<e[3]}function oi(e,t="local"){let n=ie(e)&&Yn(e.world,e.catalogue);z(ie(e)&&e.format===3&&st(e.baked)&&st(e.chronology)&&st(e.release)&&st(e.world)&&st(e.catalogue)&&ye(e.years,n?309:312)&&e.years[0]===1010&&e.years.at(-1)===2026&&e.years.every((l,u,f)=>Number.isInteger(l)&&(!u||l>f[u-1]))&&ie(e.calendar)&&Object.keys(e.calendar).length===e.years.length&&ie(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&ni(e.zone.bounds)&&ie(e.editions)&&Object.keys(e.editions).length===De.length&&ie(e.files),"манифест");let o=new Set(t==="web"?ri:Hs),r=e.sites;if(e.gardens!==void 0){z(!n&&ie(e.gardens)&&Object.keys(e.gardens).length<=96,"сады на карте");let[l,u,f,c]=e.zone.bounds;for(let[d,m]of Object.entries(e.gardens))z(/^green-[a-z0-9-]{1,48}$/.test(d)&&ie(m)&&typeof m.name=="string"&&m.name.trim()!==""&&m.name.length<=180&&Re(m.start,1010,2026)&&Re(m.end,m.start+1,2027)&&ye(m.view,4)&&m.view[0]>=l&&m.view[0]<=f&&m.view[1]>=u&&m.view[1]<=c&&Math.abs(m.view[2])<=180&&Math.abs(m.view[3])<=60,"точка осмотра сада")}let i=new Set,s=new Set;if(n)z(r===void 0,"предыдущий каталог");else{z(ie(r)&&Object.keys(r).length===9,"памятники Стрелки");for(let[l,u]of Object.entries(r))z(/^[a-z0-9-]{1,60}$/.test(l)&&ie(u)&&Re(u.id)&&!i.has(u.id)&&typeof u.name=="string"&&u.name.trim().length>0&&u.name.length<=240,"запись каталога"),i.add(u.id)}for(let l of e.years){let u=e.calendar[l];if(z(Xs(u,l),`календарь ${l}`),n)z(u.strelka===void 0,"предыдущий календарь");else{let f=u.strelka;z(Array.isArray(f)&&f.length<=i.size&&new Set(f).size===f.length&&f.every(c=>typeof c=="string"&&ie(r)&&Object.hasOwn(r,c)&&u.layers.includes(`cal-model-${c}.bin.gz`)),`маршрут ${l}`);for(let c of f)s.add(c)}for(let f of Kn(u))o.add(f)}z(s.size===i.size,"пропуски в маршруте");let a=new Set;for(let l of De){let u=e.editions[l],f=e.calendar[l];z(ie(u)&&u.scene===dr(l,"scene.json")&&u.geometry===dr(l,"mesh.bin.gz")&&ie(f)&&u.terrain===f.terrain&&st(u.light)&&!a.has(u.light),`эпоха ${l}`),a.add(u.light)}for(let l of o){let u=e.files[l];z(ie(u)&&st(u.sha256)&&Re(u.bytes,1,16777216),l)}return z(Object.keys(e.files).length===o.size,"набор файлов"),e}function Zn(e,t){return ie(e)&&et(e.x)&&et(e.z)&&et(e.pitch)&&e.pitch>0&&Re(e.width,2,2048)&&Re(e.depth,2,2048)&&e.x<=t[0]&&e.z<=t[1]&&e.x+(e.width-1)*e.pitch>t[2]&&e.z+(e.depth-1)*e.pitch>t[3]&&ye(e.samples,e.width*e.depth)}function pr(e){if(!ie(e)||!Re(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&ye(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let o of e.opaque)if(!ye(o,6)||o[4]>=o[5]||Math.hypot(o[0]-o[2],o[1]-o[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,n=e.points;for(let o=0;o<n.length;o++){let r=n[o],i=n[(o+1)%n.length];if(!ye(r,2)||!ye(i,2)||r[0]===i[0]&&r[1]===i[1])return!1;t+=r[0]*i[1]-i[0]*r[1]}return t>1e-5}function jt(e){if(!ie(e)||"soot"in e&&(!et(e.soot)||e.soot<0||e.soot>1)||"omitFromProbe"in e&&e.omitFromProbe!==!0||!mr.some(n=>e.pass===n)||!Re(e.start,0)||!Re(e.length)||e.start%3!==0||e.length%3!==0||!Re(e.offset,0)||!Re(e.count)||!ye(e.box,6))return!1;let t=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||t[1]<=0)?!1:t[0]<=t[3]&&t[1]<=t[4]&&t[2]<=t[5]}function Jr(e,t=xt){z(ie(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===t&&(!("selection"in e)||st(e.selection))&&(!("probe"in e)||ye(e.probe,3))&&ni(e.bounds)&&Re(e.byteLength,16,64*1024*1024),"версия и границы"),z(Zn(e.heights,e.bounds),"рельеф"),z(ye(e.cover,5)&&e.cover[2]>0&&Re(e.cover[3],2,4096)&&Re(e.cover[4],2,4096)&&ye(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&ye(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),z(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(pr),"препятствия"),z(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(jt),"пакеты геометрии");let n=e.draws;return z(mr.every(o=>n.some(r=>r.pass===o)),"слои квартала"),e}function Yt(e,t){z(e.byteLength===t.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);z(n.getUint32(0,!1)===1498886193,"YW01");let o=n.getUint32(4,!0),r=n.getUint32(8,!0),i=n.getUint32(12,!0);z(o>0&&r>0&&r%3===0&&i>0&&16+o*24+r*4+i*32===e.byteLength,"раскладка буферов");let s=new Float32Array(e,16,o*3),a=new Int8Array(e,16+o*12,o*4),l=new Uint8Array(e,16+o*16,o*4),u=new Uint16Array(e,16+o*20,o*2),f=new Uint32Array(e,16+o*24,r),c=new Float32Array(e,16+o*24+r*4,i*8);for(let d=0;d<s.length;d++)z(et(s[d]),"координаты");for(let d=3;d<a.length;d+=4)z(a[d]>=0&&a[d]<=17,"материал");for(let d=0;d<f.length;d++)z(f[d]<o,"индексы");for(let d=0;d<c.length;d++)z(et(c[d])&&(d%8<4||c[d]>0),"экземпляры");for(let d of t.draws)z(d.start+d.length<=r&&d.offset+d.count<=i,"диапазоны");return{xyz:s,normals:a,paint:l,uv:u,indices:f,instances:c}}var P={matte:0,iron:1,glass:2,blade:3,wood:4},yt=10,Jn=([e,t,n],[o,r,i])=>[e-o,t-r,n-i],Qn=([e,t,n],[o,r,i])=>[t*i-n*r,n*o-e*i,e*r-t*o],eo=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function N(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var oe=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,n,o,r,i=P.matte,s=r){let a=eo(Qn(Jn(n,t),Jn(o,t)));this.vertices.push(...t,...a,...r,i,...n,...a,...r,i,...o,...a,...s,i)}quad(t,n,o,r,i,s){this.triangle(t,n,o,i,s),this.triangle(t,o,r,i,s)}box(t,n,o,r){let i=s=>[t[0]+((s&1)-.5)*n[0],t[1]+((s>>1&1)-.5)*n[1],t[2]+((s>>2&1)-.5)*n[2]];for(let[s,a,l,u]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(i(s),i(a),i(l),i(u),o,r)}tube(t,n,o,r,i,s=P.matte,a=8){let l=eo(Jn(n,t)),u=eo(Qn(Math.abs(l[2])>.94?[0,1,0]:[0,0,1],l)),f=Qn(l,u),c=(d,m,h)=>{let p=(h+.5)*2*Math.PI/a,x=m*Math.cos(p),g=m*Math.sin(p);return[d[0]+x*u[0]+g*f[0],d[1]+x*u[1]+g*f[1],d[2]+x*u[2]+g*f[2]]};for(let d=0;d<a;d++){let m=c(t,o,d),h=c(t,o,d+1),p=c(n,r,d+1),x=c(n,r,d);o>0&&this.triangle(m,h,p,i,s),r>0&&this.triangle(m,p,x,i,s)}}turn(t,n,o,r=10){for(let i=1;i<o.length;i++){let[s,a]=o[i-1],[l,u,f,c]=o[i];this.tube([t,n,s],[t,n,l],a,u,f,c,r)}}};var R={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var ii=[719,-282],ai=14,Ft=[ii[0]-Math.sqrt(R["T16.02"]**2-ai**2),ii[1]-ai],si=R["T16.05"],to=[694,-309];function tt(e,t){let n=e(...t);if(n===null||!Number.isFinite(n)||n<=0)throw new Error("Нет опоры для объекта 1911 года.");return n}var hr={east:756.16,north:-316.54,angle:1.007404088974};function Ae(e,t){let{east:n,north:o,angle:r}=hr;return[n+e*Math.cos(r)-t*Math.sin(r),o+e*Math.sin(r)+t*Math.cos(r)]}var ci=Ae(10.24,14.87);function ct([e,t],n){let o=Math.cos(n),r=Math.sin(n);return(i,s)=>[e+i*o-s*r,t+i*r+s*o]}function Ge(e,t,n,o){let r=ct(e,t),i=n/2,s=o/2;return[r(-i,-s),r(i,-s),r(i,s),r(-i,s)]}var K={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function ro(e,[t,n,o],r,i,s,a){let l=r/2,u=i/2,f=o+s,c=[t-l,n-u,o],d=[t+l,n-u,o],m=[t+l,n+u,o],h=[t-l,n+u,o],p=Math.max(0,l-u*.81),x=[t-p,n,f],g=[t+p,n,f];e.quad(c,d,g,x,a,P.iron),e.triangle(d,m,g,N(a,.92),P.iron),e.quad(m,h,x,g,a,P.iron),e.triangle(h,c,x,N(a,.92),P.iron),e.box([t,n,o-.07],[r,i,.14],a,P.iron),e.box([t,n,f],[p*2+.09,.096,.073],N(a,1.08),P.iron)}var Qr={key:"house-w1185575013",source:[683.515,-327.275],extent:[4.8,4.42],triangles:84};function li(e){let t=R["T16.11"],n=R["T16.12"],o=Qr.source,r=-.59967,i=new oe,{stone:s,chalk:a,plaster:l,tin:u,panes:f,wood:c}=K;i.box([0,0,-.116],[t,n,1.145],s),i.box([0,0,1.977],[t-.13,n-.13,3.05],N(l,.93)),i.box([0,0,3.47],[t+.08,n+.08,.22],a);for(let d of[-1,1]){for(let m=-2;m<=2;m++){let h=m*2.15,p=d*n/2;if(d===1&&m===0){i.box([h,p,1.29],[1.56,.19,2.38],a),i.box([h,p+.075,1.25],[1.34,.12,2.22],N(c,.69),P.wood),i.box([h,p+.162,.066],[1.63,.406,.229],s);continue}i.box([h,p,1.904],[1.17,.169,1.846],a),i.box([h,p+d*.087,1.898],[.961,.033,1.626],f),i.box([h,p+d*.106,1.898],[.044,.051,1.663],l),i.box([h,p+d*.105,2.149],[1.065,.044,.061],l),i.box([h,p+d*.105,1.022],[1.363,.171,.102],a)}for(let m of[-1,0,1]){let h=d*t/2;i.box([h,m*2.395,1.9],[.16,1.16,1.82],a),i.box([h+d*.08,m*2.395,1.9],[.029,.934,1.592],f),i.box([h+d*.107,m*2.395,1.9],[.035,.059,1.62],l)}}return ro(i,[0,0,3.693],t+.69,n+.69,1.757,u),i.box([1.98,.94,5.235],[.664,.68,1.923],s),i.box([1.98,.94,6.143],[.808,.82,.16],l),{...Qr,centre:o,angle:r,floor:tt(e,o),walls:[Ge(o,r,t+.28,n+.28)],data:i.data}}var zt=[687.88291,-17.25411],Dt=Math.atan2(10,21),ui=Math.cos(Dt),fi=Math.sin(Dt),di=ct(zt,Dt);function Ys(e,t){let n=e-zt[0],o=t-zt[1];return[n*ui+o*fi,o*ui-n*fi]}var ae={start:-15.64,end:R["T26.01"]-15.64,top:R["T07.07"],edge:R["T26.02"]/2,clear:R["T26.04"]/2,opening:R["T26.05"]/2,rise:R["T26.06"],thickness:R["T26.10"],grade:R["T26.09"]/100},br={u:ae.edge+R["T26.03"]+R["T25.01"]/2,v:13.77,width:R["T25.01"],depth:R["T25.02"],base:ae.top-5.8},$s=ae.top-ae.thickness-R["T26.08"];function Ks(e){return $s-(e+ae.edge)*ae.grade}function Zs(e){let t=(e+ae.edge)/(ae.edge*2);return Ks(e)+R["T26.08"]+t*(R["T26.07"]-R["T26.08"])}function no(e,t){return Math.abs(t)>ae.opening?-1/0:Zs(e)-ae.rise*(1-Math.sqrt(Math.max(0,1-(t/ae.opening)**2)))}var $t="deck/volga-stone";function mi(e,t,n,o,r,i){if(Math.abs(e-zt[0])>29||Math.abs(t-zt[1])>42)return"ground";let[s,a]=Ys(e,t),l=Math.abs(s),u=Math.min(a-ae.start,ae.end-a);if(l>=ae.edge+o||u<=-o)return"ground";let f=l+o<=ae.clear;if(u<0)return f?"ground":"wall";if(f&&(i!=="ground"||u<=.56&&Math.abs(n-ae.top)<.16))return"deck";if(i==="deck")return"wall";let c=Math.abs(a)+o,d=no(Math.max(-ae.edge,s-o),c);return n+r+o*ae.grade+.04<=d?"ground":"wall"}var gr=[436.2,.5],yr=Math.atan2(gr[1]-Ft[1],gr[0]-Ft[0])-Math.PI/2,pi=Math.cos(yr),hi=Math.sin(yr),xr=ct(Ft,yr)(0,R["T28.03"]),ke=ct(xr,yr),lt=yr;function oo(e,t){let n=e-xr[0],o=t-xr[1];return[n*pi+o*hi,o*pi-n*hi]}var rn=R["T28.01"],vr=R["T28.02"]*.5,Kt=oo(...gr)[1],Js=74,nn=ke(0,Js),bi=R["T28.05"],io=R["T28.06"];function en(e){let t=bi*.5+.08;return Array.from({length:14},(n,o)=>{let r=o/13*Math.PI/2;return ke(e*(t+(vr-t)*Math.sin(r)),12.5*(1-Math.cos(r)))})}function tn(e){return Array.from({length:17},(t,n)=>{let o=n/16*Math.PI*.5;return ke(e*vr*Math.cos(o),rn-19*(1-Math.sin(o)))})}var Qs=[...en(1),...tn(1),...tn(-1).toReversed().slice(1),...en(-1).toReversed()];var ec=[xr,ke(0,-4),ke(15,-7),[549.7,-91.6]],tc=[-1,1].map(e=>[ke(e*32,-58),ke(e*31,-12),ke(e*32.1,18),ke(e*32.1,134),ke(e*32.1,238),ke(e*31,267)]);function rc(){let e=[];for(let t of[-1,1])for(let n of[0,1]){let o=1+n+ +(t>0)*2;for(let r=0;r<23;r++){let i=r%2===0,a=Math.floor(r/2)/(i?11:10),l=n?Kt+8.5:i?18:10,u=n?rn-(i?18:12):Kt-8.5,f=o*23+r,c=l+a*(u-l)+Math.cos(f*11.147)*1.75,d=(i?18.9:9.84)+Math.sin(f*7.1)*1.27,m=9.45+1.15*Math.sin(f*4.29);e.push({root:ke(d*t,c),width:m,height:13.6+1.85*Math.cos(f*5.52),angle:f*2.39%(2*Math.PI),group:o})}}return e}var ao=rc(),nc=R["T09.03"],oc=R["T09.02"],gi=[[812,-315],[815,-333],[820,-349],[823,-365],[816,-378]],on=gi.map((e,t)=>({root:t===0?[811.87,-313.17]:t===4?[821.1,-361.7]:[814.31+1.42*(t-1),-334.54-oc*(t-1)+.234*Math.sin(t*7)],width:nc*(1+.04*Math.sin(t*8)),height:R["T09.01"]*(1-.073*Math.sin(t*9)**2),angle:t*1.21,group:0}));function xi(e,t){if(!(e<810||e>825||t<-380||t>-310))return on[gi.findIndex(([n,o])=>Math.abs(e-n)<.02&&Math.abs(t-o)<.02)]}function yi(e,t){if(e<295||e>569||t<-141||t>176)return!1;let[n,o]=oo(e,t);return Math.abs(n)<35&&o>=-8&&o<=rn+8}var qe={from:1911,to:1912},rt=e=>qe.from<=e&&e<qe.to;var ic={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},vi={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},wr={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},ac={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},wi={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},sc={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},vt={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},cc={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function xe(e,t,n,o,r=0){return{id:e,cover:t,...qe,...n,priority:cc[t],points:o,width:r}}var Tr=xe("sobornaya","square",ic,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),so=[Tr,xe("west-yard","court",vi,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),xe("school-yard","court",vi,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),xe("volga","bank",wi,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),xe("kotorosl","bank",wi,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),xe("orchard","turf",wr,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),xe("north-verge","turf",wr,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),xe("west-verge","turf",wr,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),xe("carriage-verge","worn",ac,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),xe("belfry-verge","turf",wr,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),xe("lime-verge","turf",wr,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),xe("through","foot",vt,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),xe("cathedral","foot",vt,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],R["T18.02"]),xe("carriage","cart",sc,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],R["T18.03"]),xe("crossing","sand",vt,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),xe("close","foot",vt,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),xe("school","sand",vt,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),xe("south","foot",vt,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),xe("bypass","foot",vt,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),xe("riverside","foot",vt,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],Ti=R["T17.01"]*R["T17.02"],Ei=Math.atan2(-18.8,35.5),lc={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},Mi={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},co=.16*.73,Ai=R["T14.07"]/2+co,lo=[{id:"chain-road",...qe,...lc,a:[676.5-Ti*Math.cos(Ei),-281.66-Ti*Math.sin(Ei)],b:[676.5,-281.66],spans:R["T17.01"],linked:!0},{id:"portico-south",...qe,...Mi,a:[732.98,-322.05],b:Ae(-Ai,16.65),spans:6,linked:!1},{id:"portico-north",...qe,...Mi,a:Ae(Ai,16.65),b:[749.48,-295.8],spans:5,linked:!1}],uo={id:"pendant",...qe,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},an={id:"west-door",...qe,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},ki=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],d0=[...new Set([...so,...lo,uo,an].flatMap(e=>e.sources))];var Mr=[620,-370,176,160],[Er,_t,Ri,fo]=Mr,ve=2.5,uc=Math.SQRT1_2/ve,Pe=Ri*ve,_e=fo*ve,wt=Pe*_e,mo=e=>Math.min(1,Math.max(0,e)),Zt=e=>{let t=mo(e);return t*t*(3-2*t)},sn=e=>Math.round(255*mo(e));function Ar(e,t){let n=Math.floor((e-Er)*ve),o=Math.floor((t-_t)*ve);return n<0||o<0||n>=Pe||o>=_e?-1:n+o*Pe}function Be(e,t,n,o=!1){let r=1/0,i=!1,s=e[o?e.length-1:0],a=s[0],l=s[1];for(let u=o?0:1;u<e.length;u++){let f=e[u][0],c=e[u][1],d=f-a,m=c-l,h=mo(((t-a)*d+(n-l)*m)/(d*d+m*m||1)),p=t-a-d*h,x=n-l-m*h;r=Math.min(r,p*p+x*x),o&&l>n!=c>n&&t<a+(n-l)*d/m&&(i=!i),a=f,l=c}return Math.sqrt(r)*(o&&!i?-1:1)}function cn(e,t,n){let o=Ri,r=0,i=fo,s=0;for(let[c,d]of e)o=Math.min(o,c-Er-t),r=Math.max(r,c-Er+t),i=Math.min(i,d-_t-t),s=Math.max(s,d-_t+t);let a=Math.max(0,Math.floor(o*ve)),l=Math.min(Pe,Math.ceil(r*ve)),u=Math.max(0,Math.floor(i*ve)),f=Math.min(_e,Math.ceil(s*ve));for(let c=u;c<f;c++)for(let d=a;d<l;d++)n(d+c*Pe,Er+(d+.5)/ve,_t+(c+.5)/ve)}function fc(e){let t=new Float32Array(wt).fill(10),n=[];for(let o of e){if(o.length<3)continue;let r=fo,i=0;for(let[,s]of o)r=Math.min(r,s-_t),i=Math.max(i,s-_t);for(let s=Math.max(0,Math.floor(r*ve));s<Math.min(_e,Math.ceil(i*ve));s++){n.length=0;let a=_t+(s+.5)/ve,[l,u]=o[o.length-1];for(let[f,c]of o)u>a!=c>a&&n.push((l+(f-l)*(a-u)/(c-u)-Er)*ve),l=f,u=c;n.sort((f,c)=>f-c);for(let f=1;f<n.length;f+=2){let c=Math.max(0,Math.floor(n[f-1])),d=Math.min(Pe,Math.ceil(n[f]));d>c&&t.fill(0,s*Pe+c,s*Pe+d)}}}for(let o of[1,-1]){let r=o*Pe;for(let i=1;i<_e;i++){let s=o===1?i*Pe:wt-1-i*Pe;for(let a=0;a<Pe;a++){let l=s+a*o,u=Math.min(t[l],t[l-r]+1/ve);a>0&&(u=Math.min(u,t[l-o]+1/ve,t[l-r-o]+Math.SQRT2/ve)),a+1<Pe&&(u=Math.min(u,t[l-r+o]+Math.SQRT2/ve)),t[l]=u}}}return t}var Tt=1,dc=2;function Si(e,t){let n=new Uint8Array(wt*4),o=new Uint8Array(wt),r=new Uint8Array(wt),i=new Float32Array(wt),s=fc(e.walls);cn(Tr.points,0,(c,d,m)=>{let h=Be(Tr.points,d,m,!0);if(h<=0||(e.level(d,m)??0)<.35)return;let p=4*c;i[c]=.46*Math.sin(d*1.03-m*.69)+.32*Math.sin(m*1.7+d*.72)+.22*Math.cos(d*3.1+m*2.7),n[p+1]=sn(.28+.047*i[c]),n[p+2]=255,n[p+3]=Math.round(128*Zt(h/8))});function a(c,d,m){n[c]=Math.round(n[c]+(d-n[c])*m)}function l(c){let{points:d,cover:m}=c;cn(d,0,(h,p,x)=>{let g=h*4;if(!n[g+3])return;let b=Be(d,p,x,!0),y=Zt((b+1.23*i[h])/(m==="bank"?6:3));m==="court"?a(g+1,110,y):a(g,sn((m==="bank"?.94:m==="worn"?.58:.8)+.15*i[h]),y)})}function u({points:c,width:d},m){let h=d*.5;cn(c,h+1.7,(p,x,g)=>{let b=p*4;if(!n[b+3])return;let y=Be(c,x,g),w=h-y,E=Zt(.49+w*.71+.345*i[p]);if(m==="verge"){a(b,204,E);return}w>=-uc&&(r[p]=Tt),a(b,0,Math.max(E,Zt(.68+w*1.6)));let A=(m==="sand"?228:m==="foot"?189:158)+i[p]*13;a(b+1,A,E),m==="cart"&&(n[b+2]=sn(y/2.5))})}for(let c of[...so].sort((d,m)=>d.priority-m.priority)){if(c===Tr)continue;let{cover:d}=c;d==="cart"||d==="foot"||d==="sand"?u(c,d):l(c)}for(let c of e.verge)u(c,"verge");for(let c of e.ways)u(c,"sand");function f([c,d,m],h){let p=h?3.5+m:1.05+m;cn([[c,d]],p,(x,g,b)=>{let y=Math.hypot(c-g,d-b)-m,w=x*4;if(!(y>p||!n[w+3])){if(h){let E=Zt(1-y/3.5);o[x]=Math.max(o[x],sn(E)),n[w]=Math.round(n[w]*(1-E*.68)),n[w+1]=Math.round(n[w+1]*(1-E*.67)),y<.62&&(r[x]|=dc)}else y<.28&&(r[x]|=Tt);s[x]=Math.min(s[x],Math.max(0,y)*(h?.83:1.86))}})}for(let c=0;c<wt;c++)s[c]<.51&&(r[c]=Tt);for(let c of e.stems)f(c,!0);for(let c of t)f(c,!1);for(let c=0;c<wt;c++){let d=c*4;if(!n[d+3]){r[c]=Tt;continue}let m=s[c];m<2.1&&(n[d]=Math.round(n[d]*Zt(m/.93)),n[d+3]===128&&(n[d+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:n,shelter:o,blocked:r}}var ln={"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var Pi={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var Li=e=>e.map(([t,n])=>[t,n]),It=e=>Li(ln[e]),kr=[816.07,-323.04],hc=[869.8,-402.6],Rr=[[kr,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],hc]],un=e=>Li(Pi[e]),Fi=un("R04"),zi=un("R06"),bc=un("R03"),A0=un("R01");function Di(e,t){return t<-300&&t>-432&&e>680&&Be(bc,e,t)<1.9||e>671&&e<907&&t<-24&&t>-442&&(Be(Fi,e,t)<R["T08.03"]/2+.53||e>795&&t<-301&&Rr.some(n=>Be(n,e,t)<(R["T09.03"]+R["T09.05"])/2))?!0:e>545&&e<813&&t<11&&t>-107&&Be(zi,e,t)<(e<721?4.7:1.75)}var gc=ln["Z04-20"].map(([e,t])=>[e,t]),xc=(e,t)=>e>448&&e<810&&t<-470&&t>-947&&Be(gc,e,t,!0)>-18;function po(e,t,n){return n<=.18||Di(e,t)||yi(e,t)||!!xi(e,t)||xc(e,t)||e>684&&e<1060&&t<-497&&t>-960||e>706&&e-t*.38>794&&e<1010&&t>-510&&n<1.6}var yc=R["T03.05"],vc=R["T03.04"]*.01,_i=`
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
  float width=mix(max(.04,slope)*${R["T36.01"].toFixed(2)},${(yc*vc).toFixed(4)},spit);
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
`;var we=.32,Vi=1.7,wc=1.86,Ii=.0625,Jt=8,Bt=.045,Bi=Array.from({length:12},(e,t)=>{let n=we/Math.cos(Math.PI/12);return[n*Math.cos(t*Math.PI/6),n*Math.sin(t*Math.PI/6)]}),Tc=.0075;function me(e,t,n){let o=(t-e.x)/e.pitch,r=(n-e.z)/e.pitch,i=Math.floor(o),s=Math.floor(r);if(!Number.isFinite(o)||!Number.isFinite(r)||i<0||s<0||i+1>=e.width||s+1>=e.depth)return null;let a=o-i,l=r-s,u=s*e.width+i,f=e.samples;if(e.district){let d=1-l,m=f[u+e.width]*(1-Math.max(a,d))+f[u+1]*Math.min(a,d)+Math.abs(a-d)*f[u+(a>d?e.width+1:0)];return Number.isFinite(m)?m:null}let c=(1-Math.max(a,l))*f[u]+Math.min(a,l)*f[u+e.width+1]+Math.abs(a-l)*f[u+(a>l?1:e.width)];return Number.isFinite(c)?c:null}function Ec(e,t,n){let o=!1,r=Number.POSITIVE_INFINITY,i=0,s=0,a=e.at(-1);for(let l of e){let u=l[0]-a[0],f=l[1]-a[1];a[1]>n!=l[1]>n&&t<a[0]+u*(n-a[1])/f&&(o=!o);let c=Math.max(0,Math.min(1,((t-a[0])*u+(n-a[1])*f)/(u*u+f*f))),d=t-(a[0]+c*u),m=n-(a[1]+c*f),h=d*d+m*m;h<r&&(r=h,i=d,s=m),a=l}return{inside:o,distance:Math.sqrt(r),dx:i,dz:s,needed:we}}function ho(e,t,n){if("points"in e)return Ec(e.points,t,n);let[o,r,i]=e.circle,s=t-o,a=n-r,l=Math.hypot(s,a);return{inside:l<i,distance:l,dx:s,dz:a,needed:we+i}}function Mc(e){if("circle"in e){let[o,r,i]=e.circle;return[o-i,r-i,o+i,r+i]}let t=e.points.map(o=>o[0]),n=e.points.map(o=>o[1]);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}function Ui(e,t){return`${e},${t}`}function fn(e,t,n){return Math.max(t,Math.min(e,n))}var Et=class{grid;area;#e=new Map;constructor(t,n,o){this.grid=t,this.area=n;for(let r of o){let[i,s,a,l]=Mc(r);for(let u=Math.floor((i-we)/Jt);u<=Math.floor((a+we)/Jt);u++)for(let f=Math.floor((s-we)/Jt);f<=Math.floor((l+we)/Jt);f++){let c=Ui(u,f),d=this.#e.get(c)??[];d.push(r),this.#e.set(c,d)}}}#t(t,n){return this.#e.get(Ui(Math.floor(t/Jt),Math.floor(n/Jt)))??[]}distanceToEdge(t,n){let[o,r,i,s]=this.area;return Math.min(t-o,n-r,i-t,s-n)-we}support(t,n,o="highest"){if(this.distanceToEdge(t,n)<-1e-8)return"edge";let r=me(this.grid,t,n);if(r===null)return"unknown";if(this.grid.district){let i=mi(t,-n,r,we,wc,o);if(i==="wall")return"wall";if(i==="deck")return{x:t,z:n,level:ae.top,deck:!0}}if(r<=Bt)return"water";for(let[i,s]of Bi){let a=me(this.grid,t+i,n+s);if(a===null)return"unknown";if(a<=Bt)return"water";if(Math.abs(a-r)>.347)return"slope"}return{x:t,z:n,level:r}}#r(t,n,o="highest"){let r=this.support(t,n,o);if(typeof r=="string")return r;for(let i of this.#t(t,n)){let s=ho(i,t,n);if(s.inside||s.distance<s.needed-1e-7)return"wall"}return r}safe(t,n,o="highest"){let r=this.#r(t,n,o);return typeof r=="string"?null:r}#n(){let{samples:t,width:n,pitch:o}=this.grid,r=0,i=0,s=-1/0;for(let a=0;a<t.length;a++){let l=t[a];if(!Number.isFinite(l))return null;s=Math.max(s,l),a%n>0&&(r=Math.max(r,Math.abs(l-t[a-1]))),a>=n&&(i=Math.max(i,Math.abs(l-t[a-n])))}return s>Bt?Math.hypot(r,i)/o:null}#o(t,n,o,r){for(let a of this.#t(t,n)){let l=ho(a,t,n);if((l.inside&&"points"in a?-l.distance:l.distance)+o<l.needed-1e-7)return!0}let i=o*r,s=me(this.grid,t,n);if(s===null)return!1;if(s+i<=Bt)return!0;for(let[a,l]of Bi){let u=me(this.grid,t+a,n+l);if(u!==null&&(u+i<=Bt||Math.abs(u-s)>.347+2*i))return!0}return!1}landing(t,n,o="highest"){if(!Number.isFinite(t)||!Number.isFinite(n))return{kind:"blocked"};let r=this.#r(t,n,o);if(typeof r!="string")return{kind:"kept",foot:r};let i=this.#n(),[s,a,l,u]=this.area;if(i===null||l-s<2*we||u-a<2*we)return{kind:"blocked"};let f=null,c=1/0,d=(h,p)=>{let x=(h-t)**2+(p-n)**2;if(x>c+1e-10)return!1;let g=this.safe(h,p,o);return g?((!f||x<c-1e-10||Math.abs(x-c)<=1e-10&&(h<f.x||h===f.x&&p<f.z))&&(f=g,c=x),!0):!1},m=(h,p,x,g)=>{let b=fn(t,h,x),y=fn(n,p,g);if((b-t)**2+(y-n)**2>c+1e-10||d(b,y))return;let w=(h+x)*.5,E=(p+g)*.5,A=Math.hypot(x-h,g-p);if(!this.#o(w,E,A*.5,i)){if(d(w,E),A<=Tc){d(h,p),d(x,p),d(h,g),d(x,g),d(w,y),d(b,E);return}x-h>=g-p?(t<=w&&m(h,p,w,g),m(w,p,x,g),t>w&&m(h,p,w,g)):(n<=E&&m(h,p,x,E),m(h,E,x,g),n>E&&m(h,p,x,E))}};return m(s+we,a+we,l-we,u-we),f?{kind:"moved",foot:f,reason:r}:{kind:"blocked"}}#i(t,n,o){let[r,i,s,a]=this.area,l=fn(t.x+n,r+we,s-we),u=fn(t.z+o,i+we,a-we),f=l!==t.x+n||u!==t.z+o?"edge":null,c;for(let m=0;m<4;m++){let h=!1;for(let p of this.#t(l,u)){let x=ho(p,l,u);if(x.distance>=x.needed&&!x.inside)continue;if(c=p.id,f="wall",x.inside||x.distance<1e-9)return{...t,limit:f,object:c};let g=(x.needed-x.distance+1e-6)/x.distance;l+=x.dx*g,u+=x.dz*g,h=!0;break}if(!h)break}let d=this.#r(l,u,t.deck?"deck":"ground");return typeof d=="string"?{...t,limit:f??d,object:c}:Math.abs(d.level-t.level)>Ii*1.04||Math.hypot(l-t.x,u-t.z)>Math.hypot(n,o)+1e-4?{...t,limit:"slope"}:{...d,limit:f,object:c}}move(t,n,o){let r=Math.hypot(n,o);if(!Number.isFinite(r)||r>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(r/Ii)),s={...t,limit:null};for(let a=0;a<i;a++)s=this.#i(s,n/i,o/i);return s}};var Sr={west:-490,south:-1400,pitch:3.5,width:637,height:681},Fe={west:196,south:-966,east:1043,north:245},C0=R["T02.01"],Pr=Sr.width*Sr.height;function Ci(e){if(e.byteLength!==Pr*2)throw new Error("Изменилась сетка рельефа Стрелки.");let t=new DataView(e),n=new Float32Array(Pr),o=0;for(let r=0;r<n.length;r++)o=(r%Sr.width?o:0)+t.getInt16(r*2,!0)<<16>>16,n[r]=o*.001;return n}var N0=[{id:"K1",origin:[846,-543],azimuth:75,width:R["T03.01"],rise:R["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:R["T03.02"],rise:R["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:R["T03.03"],rise:R["T03.08"]}],O0=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:R["T07.01"],apron:R["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:R["T07.02"],apron:R["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:R["T07.03"],apron:R["T07.06"]}];var bo=[Fe.west,-Fe.north,Fe.east,-Fe.south],{west:Lr,south:Ac,width:nt,height:Ut,pitch:$e}=Sr,Fr=Ac+(Ut-1)*$e;function kc(e){if(e.length!==nt*Ut)throw new Error("Неполное покрытие Стрелки.");let t=new Float32Array(e.length);for(let n=0;n<Ut;n++)t.set(e.subarray(n*nt,(n+1)*nt),(Ut-1-n)*nt);return{x:Lr,z:-Fr,width:nt,depth:Ut,pitch:$e,samples:t,district:!0}}function Ni(e,t,n,o){let r=[];for(let i=0;i<t;i++){let s=e+i*$e;(i===t-1||i%4===0||s>=n-21&&s<=o+21)&&r.push(i)}return r}function go(e,t,n,o){let r=new Map;return e.filter(i=>{if(i.actor!==void 0||!i.offset&&o)return!0;let s=r.get(i.offset);if(!s){s={count:0,min:0,max:0},r.set(i.offset,s);for(let a=i.offset;a<i.offset+i.count;a++){let l=a*8,u=t[l],f=t[l+2];if(u>=92&&u<=1736&&f>=-467&&f<=1274){let d=me(n,u,f);if(d!==null){if(po(u,-f,d))continue;let m=o&&me(o,u,f),h=t[l+1]-(m??d),p=d+Math.min(.48,Math.max(-.25,h))-t[l+1];t[l+1]+=p,s.min=Math.min(s.min,p),s.max=Math.max(s.max,p)}}let c=8*(i.offset+s.count++);c!==l&&t.copyWithin(c,l,l+8)}}return i.count=s.count,i.box[1]+=s.min,i.box[4]+=s.max,s.count>0})}function Oi(e,t,n){let o=kc(n),r=e.heights;e.heights=o,e.bounds=[...bo],e.lightRect=[Fe.west-44,-Fe.north-44,Fe.east-Fe.west+88,Fe.north-Fe.south+88],e.draws=e.draws.filter(f=>f.pass!=="land");let i=Ni(Lr,nt,Fe.west,Fe.east),s=Ni(-Fr,Ut,-Fe.north,-Fe.south),a=i.length,l=o.samples;return e.draws=go(e.draws,t,o,r),e.barriers=e.barriers.filter(f=>{if(!("circle"in f))return!0;let[c,d]=f.circle;return!po(c,-d,me(o,c,d)??0)}),{vertices:a*s.length,indices:(a-1)*(s.length-1)*6,write({xyz:f,paint:c,normals:d,indices:m},h,p){for(let b=0;b<s.length;b++)for(let y=0;y<a;y++){let w=i[y],E=s[b],A=w+E*nt,k=h+y+b*a;f[3*k]=Lr+w*$e,f[3*k+1]=l[A],f[3*k+2]=-Fr+E*$e;let M=l[A-+(w>0)]-l[A+ +(w<nt-1)],_=l[A-(E?nt:0)]-l[A+(E<Ut-1?nt:0)],S=127/Math.hypot(M,2*$e,_);d[4*k]=Math.round(M*S),d[4*k+1]=Math.round(2*$e*S),d[4*k+2]=Math.round(_*S),c.fill(255,4*k,4*k+4)}let x=[],g=p;for(let b=0;b<s.length-1;b+=16)for(let y=0;y<a-1;y+=16){let w=Math.min(y+16,a-1),E=Math.min(b+16,s.length-1),A=1/0,k=-1/0,M=g;for(let _=b;_<E;_++)for(let S=y;S<w;S++){let T=h+S+_*a,D=f[3*T+1],I=f[3*(T+a)+1],C=f[3*(T+1)+1],q=f[3*(T+a+1)+1],F=Math.max(D,C,I,q);F<-.032||(k=Math.max(k,F),A=Math.min(A,D,C,I,q),m[g++]=T,m[g++]=T+a,m[g++]=T+1,m[g++]=T+1,m[g++]=T+a,m[g++]=T+a+1)}g!==M&&x.push({pass:"land",start:M,length:g-M,count:1,offset:0,box:[Lr+i[y]*$e,A,-Fr+s[b]*$e,Lr+i[w]*$e,k,-Fr+s[E]*$e]})}return x}}}var Te=Math.PI/180,Qt=.115,er=1500,tr=Math.tan(60*Te/2);function Gi(e,t){let{x:n,y:o,z:r,yaw:i,pitch:s}=e,a=Math.cos(i),l=Math.sin(i),u=Math.cos(s),f=Math.sin(s),c=[l*u,f,-a*u],d=[a,0,l],m=[-l*f,u,a*f],h=new Float32Array(16);for(let p=0;p<3;p++)h[p*4]=d[p]/(tr*t),h[p*4+1]=m[p]/tr,h[p*4+2]=c[p]*(er+Qt)/(er-Qt),h[p*4+3]=c[p],d[p]*=tr*t,m[p]*=tr;return h[14]=-2*Qt*er/(er-Qt),{eye:[n,o,r],right:d,up:m,forward:c,clip:h}}function Ct(e,t){let n=t.clip,o=t.eye;for(let r=0;r<3;r++)for(let i=-1;i<=1;i+=2){let s=n[3]+i*n[r],a=n[7]+i*n[4+r],l=n[11]+i*n[8+r];if((e[s>0?3:0]-o[0])*s+(e[a>0?4:1]-o[1])*a+(e[l>0?5:2]-o[2])*l+i*n[12+r]<-.05)return!1}return!0}function Vt(e,t){let n=Math.max(e[0]-t[0],0,t[0]-e[3]),o=Math.max(e[2]-t[2],0,t[2]-e[5]);return n*n+o*o}function Rc(e,t,[n,o,r,i,s,a]){let l=r-n,u=i-o,f=l*l+u*u,c=(t[2]-o)*l-(t[0]-n)*u;if(c*c<.4**2*f)return!1;for(let d=0;d<4;d++){let m=e[d&1?3:0],h=e[d&2?5:2],p=(h-o)*l-(m-n)*u;if(c*p>=0)return!1;let x=c/(c-p),g=(t[0]+x*(m-t[0])-n)*l+(t[2]+x*(h-t[2])-o)*u;if(g<=0||g>=f||t[1]+x*(e[1]-t[1])<=s||t[1]+x*(e[4]-t[1])>=a)return!1}return!0}var Nt={width:768,height:432};function qi(e,t,n=[]){let o={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let r of e){let[i,s,a,l,u,f]=r.box;r.pass==="masonry"&&s<0&&u>0&&Ct([i,-u,a,l,0,f],t)&&o.mirror.push(r),!(r.pass==="meadow"&&Vt(r.box,t.eye)>54**2)&&(r.pass==="sky"||Ct(r.box,t)&&!n.some(c=>Rc(r.box,t.eye,c)))&&o[r.pass].push(r)}o.water.length||(o.mirror.length=0);for(let r of Object.values(o))r.sort((i,s)=>Vt(i.box,t.eye)-Vt(s.box,t.eye));return o}var mn={x:775,z:379,yaw:-52*Te,pitch:8.5*Te};function pn(e){let t=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...mn,yaw:mn.yaw+t*18*Te,pitch:mn.pitch-t*4*Te}}var hn=2.16,Sc=5,xo=.24,_r=.0021,zr=83*Te;function dn(e,t,n,o,r){return Number(e.has(t)||o!==void 0&&e.has(o))-Number(e.has(n)||r!==void 0&&e.has(r))}function Hi(e){return{straight:dn(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:dn(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:dn(e,"KeyL","KeyJ"),tilt:dn(e,"KeyI","KeyK")}}function Wi(e){return Math.max(-zr,Math.min(zr,e))}var Dr=class{year;ground;#e;#t;#r;#n=null;#o;constructor(t,n=mn){this.ground=new Et(t.heights,t.bounds,t.barriers);let o=this.ground.safe(n.x,n.z,n.deck===!1?"ground":"highest");if(!o||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=t.year,this.#e=o,this.#t=n.yaw,this.#r=Wi(n.pitch)}get pose(){let{x:t,z:n,level:o}=this.#e;return{x:t,z:n,y:o+Vi,yaw:this.#t,pitch:this.#r}}get onBridge(){return this.#e.deck===!0}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:t,z:n}=this.#e;return this.ground.distanceToEdge(t,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return;let o=this.#t+t;this.#t=Math.atan2(Math.sin(o),Math.cos(o)),this.#r=Wi(this.#r+n)}step(t,n,o="walk"){if(!Number.isFinite(n)||n<=0)return;let{side:r,straight:i,turn:s,tilt:a}=t,l=Math.min(n,xo);if((s||a)&&this.look(s*l*1.52,a*l*1.28),!r&&!i)return;let u=l*(o==="run"?Sc:hn)/Math.max(1,Math.hypot(r,i)),f=Math.sin(this.#t),c=Math.cos(this.#t),d=this.ground.move(this.#e,(f*i+c*r)*u,(-c*i+f*r)*u);this.#e=d,this.#n=d.limit,this.#o=d.object}};function Xi(e,t){let o=new Et(e.heights,e.bounds,e.barriers).landing(t.x,t.z,t.deck===!1?"ground":"highest");if(o.kind==="blocked")return o;let{x:r,z:i}=o.foot,s=new Dr(e,{x:r,z:i,yaw:t.yaw,pitch:t.pitch,deck:!!o.foot.deck});return{...o,world:s}}var ji="yaroslavl-walk:strelka";function Yi(e,t){return`terrain/${e.calendar[t].terrain}`}function $i(e,t){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,o=Yn(n.world,n.catalogue)&&!!t.sites,r=!!t.gardens&&n.world==="7cbca700123f99b68eaada91f52d831d28edc78fade10e74e9bb7b8202c2985f"&&n.catalogue==="bdb4bc51a238230ad466dcbfc220718ce493a3929e42c81e202886912ac6f53b",i=!o&&!r&&Pt(n.year,t)&&rt(n.year),[s,a,l,u]=o?[628,205,944,382]:i?bo:t.zone.bounds,f=(c,d,m)=>typeof c=="number"&&Number.isFinite(c)&&c>=d&&c<=m;return Object.keys(n).length===13&&n.version===1&&(o||r||n.world===t.world&&n.catalogue===t.catalogue)&&n.zone===t.zone.name&&n.coordinates===1&&n.axes===t.zone.axes&&Pt(n.year,t)&&(!o||![1902,1919,2014].includes(n.year))&&(n.support===Yi(t,n.year)||i&&n.support===$t)&&f(n.x,s,l)&&f(n.z,a,u)&&f(n.level,-100,1e3)&&f(n.yaw,-Math.PI,Math.PI)&&f(n.pitch,-zr,zr)}function Pc(e,t){let{x:n,z:o,yaw:r,pitch:i}=e.pose,s=e.ground.safe(n,o,e.onBridge?"deck":"ground");if(!s)throw new Error("Позиция не подтверждена.");let a={version:1,world:t.world,catalogue:t.catalogue,zone:t.zone.name,coordinates:1,axes:t.zone.axes,year:e.year,x:n,z:o,support:s.deck?$t:Yi(t,e.year),level:s.level,yaw:r,pitch:i};if(!$i(a,t))throw new Error("Недопустимая позиция.");return a}function gn(e,t){if(t.year!==e.year)return!1;let n=e.support===$t,o=t.ground.safe(e.x,e.z,n?"deck":"ground");return o!==null&&!!o.deck===n&&Math.abs(o.level-e.level)<1e-5}var bn=class{#e;#t;#r;#n=!1;constructor(t,n=()=>window.localStorage){this.#e=n,this.#t=t}read(){if(this.#n)return{kind:"unavailable"};let t;try{t=this.#e().getItem(ji)}catch{return this.#n=!0,{kind:"unavailable"}}if(t===null)return{kind:"empty"};if(!t||t.length>2048)return{kind:"invalid"};try{let n=JSON.parse(t);return $i(n,this.#t)?(this.#r=t,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(t){if(this.#n)return!1;let n=JSON.stringify(Pc(t,this.#t));if(n===this.#r)return!0;try{return this.#e().setItem(ji,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};function Lc(e,t,n){let o=Math.hypot(e,t),r=Math.min(o,n),i=Math.max(0,(r/n-.13)/(1-.13)),s=o>0?1/o:0;return{x:r*e*s,y:r*t*s,side:i*e*s,straight:-i*t*s}}var yo={x:0,y:0,side:0,straight:0},vo=class{#e;#t;#r=1;#n=yo;get ids(){return[this.#t,this.#e].flatMap(t=>t?[t.id]:[])}get steering(){return this.#n}get stick(){return this.#e}begin(t,n,o){if(this.ids.includes(t.id))return!1;if(t.x<n*.5){if(this.#e||o.radius<=0)return!1;let r=Math.hypot(t.x-o.x,t.y-o.y)<=o.radius*1.64;this.#e=r?{id:t.id,x:o.x,y:o.y}:t,this.#r=o.radius,this.move(t)}else{if(this.#t)return!1;this.#t=t}return!0}move(t){if(this.#e?.id===t.id&&(this.#n=Lc(t.x-this.#e.x,t.y-this.#e.y,this.#r)),this.#t?.id!==t.id)return;let n=t.x-this.#t.x,o=t.y-this.#t.y;if(!(Math.hypot(n,o)<.45))return this.#t=t,{dx:n,dy:o}}end(t){this.#e?.id===t&&(this.#n=yo,this.#e=void 0),this.#t?.id===t&&(this.#t=void 0)}clear(){this.#e=void 0,this.#t=void 0,this.#n=yo}};function Ki(e){return{id:e.pointerId,x:e.clientX,y:e.clientY}}function Zi(e,t,n){let o=new vo,r=t.querySelector(".thumb");if(!r)throw new Error("Не найден джойстик.");let i=()=>{let{x:f,y:c}=o.steering;r.style.transform=`translate(${f}px, ${c}px)`,t.toggleAttribute("data-held",!!o.stick),o.stick||t.style.removeProperty("transform")};function s(f){document.body.dataset.touch="true";let c=t.getBoundingClientRect(),d=c.x+c.width/2,m=c.y+c.height/2;if(o.begin(Ki(f),e.clientWidth,{x:d,y:m,radius:c.width*.31})){if(o.stick?.id===f.pointerId){let h=o.stick;t.style.transform=`translate(${h.x-d}px,${h.y-m}px)`,i()}e.setPointerCapture(f.pointerId)}}function a(f){let c=o.move(Ki(f));if(c){let d=Math.min(.007,2.1/Math.min(e.clientHeight,e.clientWidth));n(c.dx*d,-c.dy*d*.82)}else o.stick?.id===f.pointerId&&i()}function l(f){let c=o.stick?.id===f.pointerId;o.end(f.pointerId),c&&i()}function u(){let f=o.ids;o.clear(),i();for(let c of f)e.hasPointerCapture(c)&&e.releasePointerCapture(c)}return{begin:s,move:a,end:l,clear:u,axes:()=>o.steering}}var Fc=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function Ji(e,t,n,o){let r=new Set,i=new Set,s=!1,a=()=>s||i.size>0;function l(){n.setAttribute("aria-pressed",String(a()))}n.addEventListener("click",()=>{o.active()&&(s=!s,l())});let u=null,f=!1,c=!1,d=null,m=Zi(e,t,(b,y)=>{let w=o.active();w&&(w.look(b,y),f=!0,o.hint(""))}),h=()=>{r.clear(),i.clear(),l(),m.clear(),u&&e.hasPointerCapture(u.id)&&e.releasePointerCapture(u.id),u=null,d=null,f=!1,c=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",b=>{if(!(!o.active()||b.metaKey||b.ctrlKey||b.altKey)){if(b.code==="Escape"||b.code==="KeyP"){b.preventDefault(),o.pause();return}if(b.code==="KeyM"&&!b.repeat){b.preventDefault(),o.map();return}if(b.code==="ShiftLeft"||b.code==="ShiftRight"){if(b.repeat)return;i.add(b.code),l()}else Fc.has(b.code)&&(b.preventDefault(),b.repeat||r.add(b.code))}}),document.addEventListener("keyup",b=>{r.delete(b.code),i.delete(b.code)&&l()}),window.addEventListener("blur",o.pause),screen.orientation?.addEventListener("change",h),matchMedia("(orientation: portrait)").addEventListener("change",h),window.addEventListener("pagehide",o.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&o.pause()}),e.addEventListener("touchstart",b=>{b.cancelable&&o.active()&&b.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",b=>{if(!(!o.active()||b.button!==0||document.pointerLockElement===e)){if(e.focus({preventScroll:!0}),b.pointerType==="touch"){m.begin(b),o.hint("");return}e.setPointerCapture(b.pointerId),u={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!1}}});let p=()=>{o.active()&&o.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",b=>{if(b.pointerType==="touch"){m.end(b);return}if(!u||u.id!==b.pointerId)return;let y=!u.moved;if(u=null,!o.active()||!y||b.pointerType!=="mouse")return;if(!e.requestPointerLock){p();return}let w={x:b.clientX,y:b.clientY};d=w;let E=()=>{d===w&&(d=null,p())};try{e.requestPointerLock()?.catch(E)}catch{E()}});function x(b){b.pointerType==="touch"?m.end(b):u?.id===b.pointerId&&(u=null)}e.addEventListener("pointercancel",x),e.addEventListener("lostpointercapture",x),document.addEventListener("pointerlockerror",()=>{d&&(d=null,p())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!o.active()||!d){document.exitPointerLock();return}c=!0,u=null,o.hint("")}else c&&(c=!1,o.pause())}),document.addEventListener("mousemove",b=>{let y=o.active();if(y&&document.pointerLockElement===e&&c){if(!b.movementX&&!b.movementY)return;if(d){let{x:w,y:E}=d;if(d=null,b.movementX===-w&&b.movementY===-E)return}y.look(b.movementX*_r,-b.movementY*_r),f=!0}}),e.addEventListener("pointermove",b=>{let y=o.active();if(b.pointerType==="touch"){y&&m.move(b);return}if(!y||!u||u.id!==b.pointerId||document.pointerLockElement===e)return;let w=b.clientX-u.x,E=b.clientY-u.y;!u.moved&&Math.hypot(w,E)<3||(y.look(w*_r,-E*_r),u={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!0},f=!0,o.hint(""))});function g(b,y){let w=Hi(r),{side:E,straight:A}=m.axes();w.side+=E,w.straight+=A;let k=(w.side||w.straight)&&a()?"run":"walk";b.step(w,y,k);let M=f||r.size>0||E!==0||A!==0;return f=!1,{moving:M,gait:k}}return{advance:g,clear:h}}var Qi="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",zc={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},Ir=[.125,.16,.17],xn=[.718,.686,.621],ea=[.71,.535,.248],wo=[.252,.145,.082];function Dc(e){let t=[.861,.831,.736],n=14.866-.59;e.box([0,13.016,n],[18.2,.548,.928],t);for(let o of[n-.456,n+.456])e.box([0,13.291,o],[18.26,.105,.061],xn);for(let[o,r]of[...Qi].entries()){if(r===" ")continue;let i=(Qi.length-1-2*o)*.302,s=a=>[i+(.5-Number(a[0])/5)*.352,13.329,n-.277+Number(a[1])*.083];for(let a of zc[r].split("|")){let l=a.split(" ").map(s);for(let u=1;u<l.length;u++)e.tube(l[u-1],l[u],.033,.033,[.246,.188,.107],P.iron,5)}}}var We={back:9.9,depth:1.36,halfWidth:1.46};function To(e){let t=new oe,{back:n,depth:o,halfWidth:r}=We,i=R["T14.05"],s=R["T14.06"];for(let l=0;l<i;l++){let u=o-l*.242,f=(l+1)*s,c=2*(r-.042*l);t.box([0,n+u/2-.035,f-.117],[c,u,.19],N(xn,.84+.034*l)),t.box([0,n+u/2,f-.018],[c+.025,u,.036],xn)}for(let l of[-1,1]){let u=l*.547;if(t.box([u,n+.04,1.52],[1.08,.12,1.91],wo,P.wood),t.box([l*1.14,n+.1,1.51],[.14,.2,2.025],xn),!!e){for(let f of[1.01,1.91])t.box([u,n+.119,f],[.85,.052,.654],N(wo,1.58),P.wood),t.box([u,n+.146,f],[.74,.039,.546],N(wo,.75),P.wood);t.box([l*.102,n+.141,1.464],[.071,.048,.29],ea,P.iron),t.tube([l*.102,n+.16,1.464],[l*.102,n+.26,1.464],.035,.059,ea,P.iron)}}let a=n+R["T14.04"];for(let l of[-1,1]){let u=l*1.676;t.quad([0,n-.08,3.126],[u,n-.08,2.708],[u,a,2.708],[0,a,3.126],Ir,P.iron),t.tube([u,n,2.718],[u,a,2.718],.073,.073,Ir,P.iron),t.tube([u,a,2.718],[0,a,3.135],.056,.056,N(Ir,1.52),P.iron),t.tube([l*1.369,n+.01,2.065],[l*1.369,a-.16,2.687],.04,.04,Ir,P.iron)}return t.triangle([-1.66,a-.04,2.717],[0,a-.04,3.126],[1.66,a-.04,2.717],N(Ir,1.31),P.iron),e&&Dc(t),t}var de=[.135,.151,.143],be=[.269,.246,.193],He=[.727,.687,.589],ta=[.804,.772,.673],Ot=[.232,.155,.106],{wood:rr,glass:yn}=P,$=P.iron,vn=1.029,wn=.815,nr={reach:.92,level:5.15,angle:1.139};function Eo(e){let t=new oe;if(!e)return t.turn(0,0,[[-.14,.161,He],[.9,.13,He],[vn,0,de]],6),t;t.turn(0,0,[[-.14,.175,He],[.085,.175,N(He,.6)],[.124,.16,He],[.16,.158,N(He,.86)],[.187,.142,ta],[.763,.137,He],[.773,.14,be,$],[.86,.14,de,$],[.87,.137,be,$],[.92,.137,ta],[.938,.149,de,$],[.971,.149,be,$],[1.016,.057,de,$],[vn,0,be,$]],8);for(let n of[-1,1])t.tube([n*.11,0,wn],[n*.175,0,wn],.029,.025,de,$,6);return t}function ra(){let e=new oe,t=(n,o)=>{let r=n*Math.PI/6,i=o*Math.PI/2+.785,s=.0096*Math.cos(i);return[(.064+s)*Math.cos(r),.0096*Math.sin(i),(.03+s)*Math.sin(r)]};for(let n=0;n<12;n++)for(let o=0;o<4;o++)e.quad(t(n,o),t(n,o+1),t(n+1,o+1),t(n+1,o),de,$);return e}function na(){let e=new oe;return e.tube([-.51,0,0],[.51,0,0],.017,.017,de,$,5),e}function oa(){let e=new oe;e.turn(0,0,[[-.18,.18,de],[.14,.18,de],[.21,.12,be],[.65,.105,de],[.71,.077,be],[2.95,.048,de],[3.22,.164,de]]),e.turn(0,0,[[3.19,.25,de],[3.25,.25,be],[3.68,.301,[.695,.72,.69],yn],[3.692,.347,de],[3.742,.34,be],[3.938,.076,de],[4.032,0,be]],4);for(let t of[-1,1])for(let n of[-1,1])e.tube([.175*t,.175*n,3.239],[.217*t,.217*n,3.68],.022,.025,de,$,4);return e}function Mo(e){let t=new oe;t.turn(0,0,[[-.19,.166,Ot],[.13,.16,de,$],[.23,.116,be,$],[5.7,.079,Ot,rr],[5.82,.095,de,$],[5.85,0,be,$]],e?10:6);let n=nr.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[n,0,5.89],[n,0,5.49]],r=(s,a)=>{for(let l=1;l<s.length;l++)t.tube(s[l-1],s[l],a,a,de,$,6)};if(r(o,.029),e){r([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),r([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let s of[.48,.63,2.1,5.13,5.64])t.tube([0,0,s],[0,0,s+.073],.135-s*.007,.135-s*.007,de,$,10)}let i=[.71,.737,.69];return t.turn(n,0,[[4.91,0,de],[4.964,.088,be,$],[5.044,.182,i,yn],[5.171,.206,i,yn],[5.271,.157,i,yn],[5.288,.237,de,$],[5.326,.24,be,$],[5.379,.115,de,$],[5.485,.09,de,$],[5.516,0,be,$]],e?12:6),t}function _c(e,t){let i=[.74,.695,.566],s=[.225,.231,.229],a=(l,u)=>{let f=l/8,c=Math.max(0,1-f*f*13);return[u,1.527*f,4.12+.032+.39*(1-f*f)+.19*c-.08*(-1.128-u)]};e.box([-1.128,0,4.12],[.103,3.292,.102],i,$);for(let l=-8;l<8;l++){let u=a(l,-1.128),f=a(l+1,-1.128);e.quad(u,a(l,0),a(l+1,0),f,s,$),e.tube(u,f,.043,.043,i,$,6),t&&l%3===0&&e.tube(u,a(l,0),.015,.015,be,$,4)}for(let l of[-1,1]){let u=l*1.29;if(e.box([-.55,u,4.12],[1.1,.106,.094],be,$),e.box([-1.034,u,.633],[.214,.214,.59],He),e.tube([-1.034,u,.9],[-1.034,u,4.12],.07,.054,i,$,8),e.tube([-1.034,u,3.54],[-1.034,.66*u,4.12],.028,.028,i,$,6),e.tube([-1.034,u,3.54],[-.63,u,4.12],.028,.028,be,$,6),!!t){for(let f of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,u,[[f-.058,.059,be],[f,.112,be,$],[f+.038,.106,i,$],[f+.075,.052,be,$]],8);for(let[f,c,d]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=h=>{let p=h*Math.PI/6,x=d*(1.385-.069*h);return[-1.128,l*(f+x*Math.sin(p)),c-x*Math.cos(p)]};for(let h=0;h<15;h++)e.tube(m(h),m(h+1),.019,.019,i,$,4)}e.tube([-1.128,0,4.12],[-1.128,l*.398,4.47],.025,.025,i,$,5),e.tube([-1.128,l*.42,4.14],[-1.128,l*1.1,4.332],.02,.02,i,$,5)}}if(t){for(let l=-10;l<=10;l++)e.tube([-1.128,l*.115,4.084],[-1.128,l*.115,3.971],.043,.01,i,$,4);e.turn(-1.128,0,[[4.68,.061,be],[4.776,.077,i,$],[4.887,0,i,$]],8)}}function Ao(e){let t=new oe;for(let n=0;n<5;n++){let o=R["T16.09"]-.245*n,r=3.37-.115*n,i=R["T16.08"]*(n+1)/5;t.box([-.5*o+.05,0,i-.13],[o,r,.2],N(He,.81+n*.04)),t.box([-.5*o,0,i-.017],[o,r+.04,.034],He)}t.box([-.194,0,1.786],[.298,2.2,2.82],N(Ot,.57),rr),t.box([-.275,0,3.251],[.316,2.378,.201],N(He,.77));for(let n of[-1,1]){let o=n*1.134;t.box([-.237,o,1.785],[.346,.224,2.81],N(He,.9));let r=n*.508;if(t.box([-.371,r,1.765],[.055,.979,2.705],N(Ot,1.31),rr),!e)continue;for(let[s,a]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,r,s],[.031,.779,a],N(Ot,.79),rr),t.box([-.421,r,s],[.031,.715,a-.061],N(Ot,1.6),rr),t.box([-.441,r,s],[.031,.602,a-.141],N(Ot,1.23),rr);let i=[.689,.512,.266];for(let s of[1.374,1.588])t.tube([-.403,n*.092,s],[-.518,n*.092,s],.038,.033,i,$);t.tube([-.518,n*.092,1.35],[-.518,n*.092,1.613],.026,.026,i,$)}return _c(t,e),t}var Tn={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};function ut(e,t,n=[1,1,1],o=1,r=0){return{point:e,yaw:t,size:n,tint:o,pitch:r}}var ia=R["T17.03"]/vn;function Bc(e,t,n,o){let r=t[0]-e[0],i=t[1]-e[1],s=Math.hypot(r,i),a=R["T17.04"]+.012*Math.sin(o*2.4),l=f=>[e[0]+f*r,e[1]+f*i,e[2]+wn*ia+(t[2]-e[2])*f-4*a*f*(1-f)];function u(f,c){let d=[];for(let m=0;m<f;m++){let h=(m+.5)/f,p=(t[2]-e[2]+4*a*(2*h-1))/f,x=Math.atan2(p,s/f),g=Math.hypot(s/f,p),b=c?g/.102:g;d.push(ut(l(h),n,[b,1,1],c&&m%2?-1:1,x))}return d}return{centre:l(.5),links:u(Math.round(s/.102),!0),line:u(10,!1)}}function Br(e,[t,n]){let o=e(t,n);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[t,n,o]}function aa(e,t=!1){let n=[],o=[],r=[],i=[];for(let{a:I,b:C,spans:q,linked:F}of lo){let H=Math.atan2(C[1]-I[1],C[0]-I[0]),W;for(let re=0;re<=q;re++){let se=I[0]+(C[0]-I[0])*re/q,B=I[1]+(C[1]-I[1])*re/q,Q=Br(e,[se,B]),ce=F?1:.73;r.push(ut(Q,H,[ce,ce,F?ia:ce],.91+.12*(re*7%11)/10)),F&&W&&i.push(Bc(W,Q,H,re-1)),W=Q,o.push([se,B,.17*ce]),F||n.push({host:"school",edge:[se,B,se,B,co]})}F&&n.push({host:"cathedral",edge:[...I,...C,.16]})}let s=ut(Br(e,uo.at),nr.angle),[a,l,u]=s.point;n.push({host:"tower",edge:[a,l,a,l,.16]}),o.push([a,l,.18]);let f={type:"pendant",x:a+nr.reach*Math.cos(s.yaw),y:l+nr.reach*Math.sin(s.yaw),z:u+nr.level},c=ut(Br(e,an.at),an.angle),d=Math.cos(c.yaw),m=Math.sin(c.yaw),h=(I,C)=>[c.point[0]-C*d-I*m,c.point[1]-C*m+I*d],p=R["T16.09"],x=[h(-1.72,0),h(-1.72,p),h(1.72,p),h(1.72,0)],g=p/2;n.push({host:"cathedral",edge:[...h(-1.72+g,g),...h(1.72-g,g),g]});let[b,y]=Tn.lamp;function w([I,C]){if(t)return o.push([I,C,.18]),n.push({host:"school",edge:[I,C,I,C,.15]}),ut(Br(e,[I,C]),.33,[1,1,R["T14.09"]/4.032])}let E=w([b,y]),A=w(ci),k=Br(e,Ae(0,We.back)),M=ut([hr.east,hr.north,k[2]],hr.angle),_=We.depth/2,S=We.halfWidth-_,T=We.back+_;n.push({host:"school",edge:[...Ae(-S,T),...Ae(S,T),_]});let D=[Ae(-We.halfWidth,We.back),Ae(We.halfWidth,We.back),Ae(We.halfWidth,T+_),Ae(-We.halfWidth,T+_)];return{posts:r,spans:i,pole:s,portal:c,steps:x,emitter:f,feet:o,barriers:n,lamp:E,opposite:A,door:M,treads:D}}function ko(e){if(e!=="#sobornaya-1911")return;let[,t,n,o,r,i]=ki;return{name:t,year:qe.from,view:{x:n,z:-o,yaw:r*Te,pitch:-i*Te}}}function Uc(e,[t,n,o,r,i]){let s=Math.atan2(r-n,o-t),a=Math.cos(s)*i,l=Math.sin(s)*i;return{id:e,points:[[t-a-l,-n+l-a],[o+a-l,-r-l-a],[o+a+l,-r-l+a],[t-a+l,-n+l+a]]}}function sa(e,t,n){let o=t.calendar[e.year],r=t.sites?.["demidov-law"];if(!rt(e.year)||!r||!o.strelka?.includes("demidov-law")||o.landmark?.key!=="usp-19"||o.belfry?.key!=="bell-19")return;let i={school:r.id,cathedral:o.landmark.id,tower:o.belfry.id};if(!Object.values(i).every(f=>e.barriers.some(c=>c.id===f)))return;let s=(f,c)=>me(e.heights,f,-c),a=aa(s,!0),l={level:s,stems:[],walls:[a.steps,a.treads],ways:[],verge:[]};for(let f of e.barriers)if("circle"in f){let[c,d,m]=f.circle;l.stems.push([c,-d,m])}else l.walls.push(f.points.map(([c,d])=>[c,-d]));for(let f of Tn.ways){let c={width:f.width,points:f.points.map(([d,m])=>[d,m])};(f.cover==="verge"?l.verge:l.ways).push(c)}let u=Si(l,a.feet);return{fixtures:a,field:u,terrain:{level:s,stems:l.stems},surveyed:e.barriers,previous:n,barriers:a.barriers.map(({host:f,edge:c})=>Uc(i[f],c))}}var Vc=new TextDecoder("utf-8",{fatal:!0});function Mt(e){try{return JSON.parse(Vc.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function ft(e,t,n){let o={asset:n,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new le("SIZE","integrity",o);let r=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new le("CRYPTO","integrity",o)})):(void 0)(new Uint8Array(e));if(Array.from(r,s=>s.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new le("HASH","integrity",o);return e}async function Ur(e,t){let n=new Uint8Array(t),o=e.getReader(),r=0;try{for(;;){let i=await o.read();if(i.done)break;if(r+i.value.byteLength>t)throw await o.cancel(),new le("SIZE","integrity",{bytes:r+i.value.byteLength});n.set(i.value,r),r+=i.value.byteLength}}finally{o.releaseLock()}return r===t?n.buffer:n.slice(0,r).buffer}async function or(e,t){return Ur(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var Ro=[245,-474,710,684],ca=2,[$u,Ku,Cc,Nc]=Ro,Vr=Cc*ca,Cr=Nc*ca+_e,Nr=4*Vr*(Cr-_e);var Zu=[[729,-252],[740,-249],[756,-256],Ae(50,19),Ae(50,4),[790,-269],[797.2,-270]],Ju=It("Z06-R3"),Oc=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],Qu=[[Ae(36,-14),[794.8,-298.9],[802,-300.5]],[Ae(21,-14),[790,-313.4],[798,-320]],[Ae(0,-14),[780,-331.24],[790,-340]],[Oc[2],[793,-396],[811.8,-409]]],Gc=[...It("Z04-R2")];Gc[0]=[459.3,-291.1];function qc(e){let t=Pr*2;z(e.byteLength>t+Nr,"покрытия Стрелки");let n=new Uint8Array(e,t,Nr),o=Mt(e.slice(t+Nr));z(o&&typeof o=="object"&&"version"in o&&o.version===4&&"linden"in o&&"members"in o&&"retired"in o&&"barriers"in o,"план Стрелки");let r=new Map;z(o.members&&typeof o.members=="object"&&!Array.isArray(o.members),"ключи Стрелки");let i=new Set,s=c=>{z(Array.isArray(c)&&c.length===3&&c.every(Number.isSafeInteger),"интервал Стрелки");let[d,m,h]=c;return z(d>0&&d<1e5&&!i.has(d)&&m>=0&&h>m&&h<=16777216&&m%3===0&&h%3===0,"привязка Стрелки"),i.add(d),[d,m,h]};for(let[c,d]of Object.entries(o.members))z(/^[a-z][a-z0-9-]{0,85}$/.test(c),"ключ Стрелки"),r.set(c,s(d));z(Array.isArray(o.retired),"замены Стрелки");let a=o.retired.map(s),l=0;for(let[,c,d]of[...r.values(),...a].sort((m,h)=>m[1]-h[1]))z(c>=l,"пересечение интервалов Стрелки"),l=d;let{barriers:u,linden:f}=o;return z(Array.isArray(f)&&f.length===2&&f.every(c=>Number.isSafeInteger(c)&&c>=0&&c%3===0)&&f[0]!==f[1],"модель липы"),z(Array.isArray(u)&&u.length<8192&&u.every(pr),"границы Стрелки"),{values:Ci(e.slice(0,t)),paving:n,members:r,retired:a,barriers:u,linden:f}}var En="district.bin.gz";async function la(e){let n=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!n||Number(n[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let o={sha256:n[1],bytes:Number(n[2])},r={asset:En,expectedVersion:o.sha256.slice(0,16)},i;try{let a=await fetch("/yaroslavl-walk/"+En+"?v="+r.expectedVersion,{credentials:"omit",redirect:"error",signal:e});i=await Ur(Zr(a,En,o.sha256),o.bytes)}catch(a){throw e.aborted&&e.reason?.name==="TimeoutError"?new le("TIMEOUT","fetch",r):(e.throwIfAborted(),Oe(a,"FETCH","fetch",r))}let s=await ft(i,o,En);e.throwIfAborted();try{let a=await or(s,Pr*2+Nr+1048576);return qc(a)}catch(a){throw Oe(a,"GZIP_STREAM","unpack",r)}}function ua(e,t,n){if(!n.length)return;let o=t.xyz.length/3,r=t.indices.length,i=n.reduce((d,m)=>d+m.vertices,o),s=n.reduce((d,m)=>d+m.indices,r),a=new Float32Array(3*i),l=new Int8Array(4*i),u=new Uint8Array(4*i),f=new Uint16Array(2*i),c=new Uint32Array(s);a.set(t.xyz),l.set(t.normals),u.set(t.paint),f.set(t.uv),c.set(t.indices),Object.assign(t,{xyz:a,normals:l,paint:u,uv:f,indices:c});for(let d of n)e.draws.push(...d.write(t,o,r)),o+=d.vertices,r+=d.indices}function fa({centre:e,angle:t,floor:n,data:o}){let r=o.length/yt;return{vertices:r,indices:r,write({xyz:i,normals:s,paint:a,indices:l},u,f){let c=[1/0,1/0,1/0,-1/0,-1/0,-1/0],d=ct(e,t),m=ct([0,0],t);for(let h=0;h<r;h++){let p=u+h,x=h*yt,[g,b]=d(o[x],o[x+1]),[y,w]=m(o[x+3],o[x+4]);i[p*3]=g,i[p*3+1]=n+o[x+2],i[p*3+2]=-b,s[p*4]=Math.round(127*y),s[p*4+1]=Math.round(127*o[x+5]),s[p*4+2]=Math.round(-127*w);let E=o[x+9];s[p*4+3]=E===P.iron?4:E===P.wood?7:E===P.glass?6:1;for(let A=0;A<3;A++)a[p*4+A]=Math.min(255,Math.round(255*o[x+6+A])),c[A]=Math.min(c[A],i[p*3+A]),c[A+3]=Math.max(c[A+3],i[p*3+A]);a[p*4+3]=151,l[f+h]=p}return[{pass:"masonry",start:f,length:r,box:c,offset:0,count:1}]}}}var dt=([e,t],[n,o])=>Math.hypot(n-e,o-t);function mt([e,t],[n,o],r){return[e+(n-e)*r,t+(o-t)*r]}function Mn([e,t],[n,o],r){let i=r/Math.hypot(n-e,o-t);return[(t-o)*i,(n-e)*i]}var ot=([e,t],[n,o])=>[e+n,t+o];function Or(e,t,n){return Ge(mt(e,t,.5),Math.atan2(t[1]-e[1],t[0]-e[0]),dt(e,t),n)}var ir=class{mesh=new oe;walls=[];centre;level;floor;constructor(t,n,o=0){this.level=n,this.centre=t,this.floor=o}point(t,n){return[t[0]-this.centre[0],t[1]-this.centre[1],n-this.floor]}at(t,n=0){return this.point(t,tt(this.level,t)+n)}cap(t,n,o){let r=t.map(([u,f,c])=>[u,f,c-n]),[i,s,a,l]=t;this.mesh.quad(i,s,a,l,o);for(let u=0;u<4;u++){let f=(u+1)%4;this.mesh.quad(r[u],r[f],t[f],t[u],N(o,.82))}}rod(t,n,o,r=K.iron,i=P.iron){this.mesh.tube(t,n,o,o,r,i,4)}post(t,n,o,r=K.iron){let[i,s,a]=this.at(t);this.mesh.box([i,s,a+n*.5-.045],[o,o,n+.09],r,P.iron)}};function Gr(e,t){let n=[e[0]];for(let o=1;o<e.length;o++){let r=e[o-1],i=e[o],s=Math.max(1,Math.round(dt(r,i)/t));for(let a=1;a<=s;a++)n.push(mt(r,i,a/s))}return n}function So(e,t,n,o,r=K.iron,i=0,s=.11){let a=Gr(t,o),l=N(r,.9);for(let[u,f]of a.entries()){if(u===0||u===a.length-1){let d=a[u===0?1:u-1],m=Ge(f,Math.atan2(d[1]-f[1],d[0]-f[0]),s,s);e.cap(m.map(h=>e.at(h,n+.037)),n+.16,r),e.walls.push(m)}else e.post(f,n+.037,s,r);if(!u)continue;let c=a[u-1];for(let d of[.154,n-.031])e.rod(e.at(c,d),e.at(f,d),.044,l);for(let d=1;d<=i;d++){let m=mt(c,f,d/(i+1)),[h,p,x]=e.at(m),g=.018;for(let[b,y]of[[g,0],[0,g]])e.mesh.quad([h-b,p-y,x+.15],[h+b,p+y,x+.15],[h+b,p+y,x+n-.02],[h-b,p-y,x+n-.02],r,P.iron)}}for(let[u,f]of t.entries())u&&e.walls.push(Or(t[u-1],f,s))}var he=[.204,.246,.226],qr=[.645,.513,.256],Wc=[.925,.729,.293],da=[.537,.367,.281],Hc=[4.237,4.237+R["T28.04"]];function Xc(e,t,n,o){for(let i=0;i<14;i++){let s=(i/14-.5)*Math.PI,a=((i+1)/14-.5)*Math.PI;e.tube([0,0,t+n*Math.sin(s)],[0,0,t+n*Math.sin(a)],i?n*Math.cos(s):0,i===13?0:n*Math.cos(a),o,P.iron,24)}}function pa(e,t,n,o){let r=n/2,i=o?Wc:N(he,1.56),s=(l,u,f)=>[t[0]+l*r,t[1]+u*r,t[2]+f*r],a=(l,u,f,c,d=1)=>e.tube(l,u,f*r,c*r,N(i,d),P.iron,7);for(let l of[-1,1]){a(s(l*.09,0,0),s(l*.07,0,.257),.019,.046,.83),a(s(l*.08,0,.3),s(l*.46,-.012,.539),.115,.163,.95);for(let u=0;u<9;u++){let f=u/8,c=1-.48*f*f,d=o?.96-.86*f:.7-.441*f;a(s(l*.37,0,.56-.22*f),s(l*c,0,d),.075,.012,.88+.19*(u%2))}o&&(a(s(l*.042,0,.27),s(l*.136,-.06,.665),.107,.046),a(s(l*.136,-.06,.657),s(l*.221,-.066,.686),.088,.068),a(s(l*.189,-.062,.671),s(l*.315,-.088,.62),.063,.004,.73),a(s(l*.176,-.068,.736),s(l*.176,-.068,.802),.032,.065,1.11),a(s(0,0,.23),s(l*.27,.018,.032),.084,.008,.94))}a(s(0,0,.139),s(0,0,.37),.055,.159,.88),a(s(0,0,.37),s(0,0,.543),.159,.062),o?(a(s(0,0,.759),s(0,0,.857),.047,.098),a(s(0,0,.819),s(0,0,.989),.014,.014),a(s(-.041,0,.94),s(.041,0,.94),.014,.014)):(a(s(0,-.018,.397),s(0,-.133,.65),.095,.055),a(s(0,-.131,.656),s(0,-.239,.668),.094,.068),a(s(0,-.205,.654),s(0,-.444,.586),.062,0,1.12))}function jc(e){for(let r=0;r<4;r++){let i=4.78-r*.54;e.box([0,0,r*.177-.183],[i,i,.724],r===0?K.stone:N(da,1.27-r*.042))}for(let[r,i,s,a]of[[.897,2.77,.385,1.02],[1.146,2.54,.133,.92],[2.28,2.163,2.261,.94],[3.491,2.348,.22,.85],[3.694,2.681,.214,1.1],[3.837,2.445,.121,1.02]])e.box([0,0,r],[i,i,s],N(da,a));for(let r of[-1,1])e.box([0,r*1.092,2.378],[1.427,.053,1.257],he,P.iron),e.box([0,r*1.12,2.378],[1.312,.044,1.141],N(he,1.24),P.iron);let[t,n]=Hc;e.turn(0,0,[[3.89,.948,he],[3.97,.948,he],[4.024,.822,qr],[4.109,.827,he],[t,.683,he]],28);for(let r of[0,.5])e.tube([0,0,t+(n-t)*r],[0,0,t+(n-t)*(r+.5)],.675-r*.178,.675-(r+.5)*.178,N(he,1.08-r*.085),P.iron,32);let o=(t+n)*.5;e.tube([0,0,o-.018],[0,0,o+.018],.599,.599,N(he,.7),P.iron,32),e.turn(0,0,[[n,.494,he],[n+.103,.58,he],[n+.152,.576,qr],[n+.338,.777,he],[n+.429,.79,he],[n+.51,.674,he],[n+.54,.135,qr]],28),Xc(e,n+1.092,.58,N(he,1.35)),pa(e,[0,0,n+1.663],2.239,!0)}function Yc(e){let t=io*.5+.09;return[[...en(e),ke(e*vr,Kt-t)],[ke(e*vr,Kt+t),...tn(e)]]}function $c(e){let t=R["T29.06"],n=R["T29.07"];for(let o of[-1,1])for(let[r,i]of Yc(o).entries()){let s=0,a=i.map((c,d)=>(d&&(s+=dt(i[d-1],c)),s)),l=Math.round(s/n),u=1,f=i[0];for(let c=0;c<=l;c++){let d=s*c/l;for(;u<a.length-1&&a[u]<d;)u++;let m=mt(i[u-1],i[u],(d-a[u-1])/(a[u]-a[u-1]));if(!(r===1&&c===l&&o===-1)){let h=c===0||c===l,p=h?.174:.128;e.post(m,t,p,K.plaster);let[x,g,b]=e.at(m,t);e.mesh.box([x,g,b],[p+.038,p+.038,.066],K.stone),h&&e.walls.push(Ge(m,lt,p,p))}if(c>0){for(let h of[.165,t-.174])e.rod(e.at(f,h),e.at(m,h),.038);for(let h=1;h<=5;h++){let p=mt(f,m,h/6),[x,g,b]=e.at(p),y=[x,g,b+.158];e.mesh.tube(y,[x,g,b+t-.165],.026,.022,K.iron,P.iron,3)}e.walls.push(Or(f,m,.123))}f=m}}}function ha(e){let t=gr,n=tt(e,t),o=new ir(t,e,n),r=new oe;jc(r);let i=Math.cos(lt),s=Math.sin(lt),a=(c,d,m)=>[c*i-d*s,d*i+c*s,m],l=r.data;for(let c=0;c<l.length;c+=yt)l.set(a(l[c],l[c+1],l[c+2]),c),l.set(a(l[c+3],l[c+4],l[c+5]),c+3);$c(o);let u=o.mesh.data,f=new Float32Array(l.length+u.length);return f.set(l),f.set(u,l.length),{key:"pillar-1829",source:t,triangles:142,centre:t,angle:0,floor:n,extent:[3.4,3.4],walls:[Ge(t,lt,4.78,4.78),...o.walls],data:f}}var pt=-6.827,ma=()=>[nn[0]+Math.cos(lt)*pt,nn[1]+Math.sin(lt)*pt];function ba(e){let t=new oe,n=nn,o=tt(e,n),{stone:r,plaster:i,iron:s,wood:a}=K,l=R["T29.05"]*.5;t.turn(0,0,[[-.27,l,r],[.197,l,r],[.257,l+.009,i],[.278,l-.157,r],[.081,l-.186,r],[.079,.001,r]],28),t.turn(0,0,[[.067,.431,he],[.228,.438,he],[.269,.278,qr],[.81,.151,he],[.962,.481,he],[1.064,.545,he],[1.113,.404,he],[1.193,.216,qr],[1.216,0,he]],20),pa(t,[0,0,1.203],R["T29.04"],!1);let u=R["T29.02"],f=tt(e,ma())-o,c=f+R["T29.03"],d=f+R["T29.01"];for(let h of[-.375,.375]){let p=u*h;for(let x of[-.205,.203])t.tube([pt+x*1.2,p,f-.112],[pt+x,p,c],.043,.038,s,P.iron);t.box([pt,p,c-.074],[.592,.06,.073],s),t.tube([pt-.213,p,c-.104],[pt-.315,p,d],.032,.029,s,P.iron)}for(let h=0;h<5;h++)t.box([pt-.228+h*.114,0,c-.024],[.104,u,.048],N(a,1-.062*(h%2)),P.wood);for(let h=0;h<2;h++)t.box([pt-.244-h*.042,0,d-.168+h*.115],[.042,u,.106],a,P.wood);let m=Array.from({length:24},(h,p)=>[n[0]+l*Math.cos(p*Math.PI/12),n[1]+l*Math.sin(p*Math.PI/12)]);return{key:"garden-basin",source:[463,-37],triangles:904,extent:[2,2],centre:n,floor:o,angle:lt,walls:[m,Ge(ma(),lt,.647,u)],data:t.data}}var kn=It("Z03-B1"),Po=.14,Kc=R["T08.04"],[Wr,Hr]=kn.slice(7,9),An=(Kc+Po)*.5/dt(Wr,Hr),ga=[ot(kr,[(Wr[0]-Hr[0])*An,(Wr[1]-Hr[1])*An]),ot(kr,[(Hr[0]-Wr[0])*An,(Hr[1]-Wr[1])*An])],Zc=It("Z03-O1"),Rn=Zc.map(e=>ot(e,[5.33,-11.65]));function Jc(e){let[t,n]=Rn,o=R["T08.01"],r=R["T08.02"],s=dt(t,n)/6-r,a=Gr(Rn,r+s),l=N(K.plaster,.94);for(let[u,f]of a.entries()){if(u%3===0){let[m,h,p]=e.at(f);e.mesh.box([m,h,p+.414],[s*2.7,s*2.95,o+.153],l),e.mesh.box([m,h,p+o+.033],[.422,.422,.116],K.stone),e.mesh.box([m,h,p+o+.115],[.329,.329,.054],l)}else e.post(f,o+.016,s);if(!u)continue;let c=a[u-1],d=.124;for(let m of[d,o-.053])e.rod(e.at(c,m),e.at(f,m),.052);for(let m=0;m<5;m++){let h=mt(c,f,(m+.5)/5),p=x=>{let g=x*Math.PI/6,b=.192*Math.cos(g)/dt(c,f);return e.at(ot(h,[b*(f[0]-c[0]),b*(f[1]-c[1])]),o*.523+.212*Math.sin(g))};for(let x=0;x<12;x++)e.rod(p(x),p(x+1),.023);e.rod(e.at(h,d),e.at(h,o*.523-.21),.029),e.rod(e.at(h,o*.523+.21),e.at(h,o-.051),.029)}}e.walls.push(Or(t,n,.282))}function Qc(e,t){let n=R["T05.01"],o=[.689,.579,.443],r=Gr(t,.544),i=r.map((s,a)=>{let l=r[Math.max(0,a-1)],u=r[Math.min(r.length-1,a+1)],f=a?Mn(l,s,1):Mn(s,u,1),c=a===r.length-1?f:Mn(s,u,1),[d,m]=ot(f,c),h=n*.5/(d*f[0]+m*f[1]);return[ot(s,[-d*h,-m*h]),ot(s,[d*h,m*h])]});for(let s=1;s<r.length;s++){let[a,l]=i[s-1],[u,f]=i[s],c=s%6===0||t.length>2&&s<6?.021:.063;e.cap([e.at(a,.022),e.at(u,c),e.at(f,c),e.at(l,.022)],.134,N(o,1+.046*Math.sin(s*19))),c>.05&&e.rod(e.at(u,.058),e.at(f,.058),.033,N(K.wood,1.05),P.wood);for(let[d,m]of[[a,u],[l,f]])e.rod(e.at(d,.063),e.at(m,.063),.076,K.plaster,P.wood)}}function el(e){let t=It("Z02-S2"),n=Rr[1].at(-1),o=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...t.slice(1).map((i,s)=>[t[s],i]),[[875,-387],[873,-399]]];for(let i of o){let s=Gr(i,1.37);for(let[a,l]of s.entries()){if(a%11>=7||dt(l,n)<2.9)continue;let u=ot(l,[2+Math.sin(a*7)*.78,Math.cos(a*3)*.65]),f=e.at(u,-.184),c=[f[0]+Math.cos(a)*.092,f[1]-.12,f[2]+.281+Math.sin(a*11)*.065],d=N(K.stone,.68+.23*Math.cos(a*7));e.mesh.tube(f,c,.87,.41,d,P.matte,6),e.mesh.tube(c,[c[0]+.12,c[1]-.09,c[2]+.087],.41,0,d,P.matte,6)}}let r=R["T09.04"];for(let[i,s]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let a=-4;a<=4;a++){let l=ot(s,[Math.cos(i*11+a)*.654,a*.61]),u=e.at(l,-.094),f=[u[0]-.064,u[1]+.137,u[2]+r*(.84+.25*Math.cos(i*8+a))],c=[.275+.052*Math.sin(i+a),.364+.068*Math.cos(a),.143];e.mesh.tube(u,f,.51,.339,c,P.matte,5),e.mesh.tube(f,[f[0]+.17,f[1],f[2]+.18],.339,0,N(c,1.19),P.matte,5)}}function xa(e){let t=[790,-235],n=new ir(t,e);Jc(n);let o=R["T08.01"],r=mt(Rn[1],kn[1],.12);for(let s of[.154,o-.031])n.rod(n.at(Rn[1],s),n.at(r,s),.047);So(n,[r,...kn.slice(1,8),ga[0]],o,2.38,K.iron,8,Po),So(n,[ga[1],...kn.slice(8)],o,2.38,K.iron,8,Po);for(let s of Rr)Qc(n,s);let i=Ge(Rr[1].at(-1),0,R["T05.05"],R["T05.05"]);return n.cap(i.map(s=>n.at(s,.031)),.106,[.644,.563,.431]),el(n),{key:"volga-rail",source:t,triangles:60364,extent:[108,196],angle:0,centre:t,floor:0,walls:n.walls,data:n.mesh.data}}var Xe=[.725,.646,.516],ar=[.647,.565,.454],Ue=[.847,.783,.672],ya=[.673,.417,.294],va=[.275,.326,.298];function tl(e){let{edge:t,top:n,opening:o}=ae,r=36;function i(a,l,u=0,f=0){let c=Math.PI*(l/r-.5),d=Math.sin(c)*o;return[a*(t+f),d+u*Math.sin(c),no(a*t,d)-n+u*Math.cos(c)]}let s=a=>[a[0],a[1],-.36];for(let a=1;a<=r;a++){let l=N(Xe,.876+.09*Math.sin(a*37));e.quad(i(1,a-1),i(-1,a-1),i(-1,a),i(1,a),l);for(let u of[-1,1]){let f=i(u,a-1),c=i(u,a);e.quad(f,c,s(c),s(f),ar);let d=i(u,a-1,0,.126),m=i(u,a,0,.126),h=i(u,a-1,.57,.126),p=i(u,a,.57,.126);e.quad(d,m,p,h,N(Ue,.92+.076*Math.sin(a*3.47))),e.quad(f,c,m,d,Xe),e.quad(h,p,i(u,a,.57),i(u,a-1,.57),ar)}}}function rl(e,t){let{edge:n,clear:o,start:r,end:i}=ae,s=n-o,a=t*(n+o)*.5,l=i-r,u=(r+i)/2;e.box([a,u,.096],[s*.939,l,.204],Xe);for(let f of[.323,.931,1.05])e.box([a,u,f],[.086,l,.072],K.iron,P.iron);for(let f=0;f<=16;f++){let c=r+.29+(l-.58)*f/16;if(f%4===0?(e.box([a,c,.552],[s*.89,.48,1.113],Ue),e.box([a,c,1.13],[s,.569,.105],Xe),e.box([a,c,1.204],[s*.8,.486,.072],Ue)):e.box([a,c,.656],[.121,.121,.986],K.iron,P.iron),f!==16)for(let d=1;d<=10;d++){let m=c+d*(l-.58)/176;e.box([a,m,.619],[.039,.039,.693],K.iron,P.iron)}}}function wa(){let e=new oe,{edge:t,start:n,end:o,opening:r}=ae;e.box([0,(n+o)/2,-.216],[2*t,o-n,.44],Xe),e.box([0,(n+o)/2,-.497],[2*t+.332,o-n,.176],Ue);for(let i of[-1,1]){let s=i>0?o:n,a=Math.abs(s)-r,l=(s+i*r)/2;e.box([0,l,-6.2],[2*t,a,11.413],ar);for(let u of[-1,1]){let f=u*(t+.084);e.box([f,l,-1.03],[.265,a,.39],Xe),e.box([f,l,-.745],[.36,a,.213],Ue);for(let c=0;c<20;c++){let d=-1.426-c*.449;e.box([u*(t+.016),l,d],[.14,a-.025,.435],N(Xe,.94+.051*Math.sin(c*23+i)))}e.box([f,i*(r+.276),-8.67],[.29,.552,4.09],Ue),e.box([f,i*(r+.483),-6.64],[.46,.96,.287],Xe)}rl(e,i)}return tl(e),{key:"volga-stone",source:[663.8,19.1],extent:[20.55,26.9],triangles:2512,centre:zt,angle:Dt,floor:ae.top,walls:[],data:e.data}}function nl(e,t,n){let o=R["T25.05"];for(let r of[-1,1]){e.box([t+r*.437,0,n+o*.404],[.095,.978,o*.81],K.chalk,P.wood);for(let i=0;i<5;i++){let s=n+.157+i*.326;e.tube([t+r*.49,-.466,s+.107],[t+r*.49,.466,s-.11],.069,.069,K.iron,P.wood,5)}e.triangle([t-.497,r*.49,n+o*.804],[t+.497,r*.49,n+o*.804],[t,r*.49,n+o-.042],K.chalk,P.wood),e.quad([t,-.584,n+o],[t,.584,n+o],[t+r*.595,.584,n+o*.799],[t+r*.595,-.584,n+o*.799],va,P.iron)}e.box([t,.466,n+o*.405],[.911,.07,o*.805],K.wood,P.wood),e.box([t,.418,n+.733],[.671,.05,1.388],N(K.wood,.32),P.wood)}function ol(e,t){let n=R["T26.03"],o=R["T25.06"],r=ae.top-br.base,i=-t-n/2;e.box([i,0,r-.179],[n+.061,o,.356],N(K.wood,.82),P.wood);for(let s of[-1,1]){e.box([i,s*o*.478,r+.795],[n,.069,.11],K.iron,P.iron),e.tube([-t,-s*o*.358,r-3.61],[-t-n*.79,-s*o*.358,r-.19],.127,.127,K.wood,P.wood);for(let a=0;a<7;a++)e.box([-t-a*n/6,s*o*.478,r+.39],[.071,.071,.891],K.iron,P.iron)}nl(e,i-.725,r)}function il(e,t,n){let r=ae.top-br.base+2.69;e.box([t,0,r-1.355],[.22,2*1.77,2.77],ya);for(let i=1;i<=20;i++){let s=(a,l,u)=>[u,Math.cos(a*Math.PI/20)*l,r+Math.sin(a*Math.PI/20)*l];e.triangle([t+.121,0,r],s(i,1.77,t+.121),s(i-1,1.77,t+.121),ya),e.quad(s(i-1,1.77,t+.21),s(i,1.77,t+.21),s(i,1.77+.383,t+.21),s(i-1,1.77+.383,t+.21),N(Ue,i%2?.92:1))}for(let i of[-1,1])e.box([t,i*(1.77+.196),r-1.406],[.419,.387,2.842],Ue);for(let i=1;i<23;i++){let s=i*.186-2.706,a=s<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-s*s));a>0&&e.box([t+.136,0,r+s],[.033,a*2,.011],ar)}e.box([-t,0,r-1.27],[.319,1.639,2.656],N(K.wood,.58),P.wood);for(let i of[r-.37,r-2.13])e.box([-t-.177,0,i],[.09,1.64,.073],K.iron,P.iron);for(let i of[-1,1])e.box([-t-.08,i*.899,r-1.27],[.31,.182,2.793],Xe);e.box([-t,0,r+.147],[.531,2.239,.21],Ue);for(let i of[-1,1])for(let s of[-.57,0,.57])e.box([s*t,i*n,2.76],[.71,.196,1.014],ar),e.box([s*t,i*(n+.107),2.556],[.353,.04,.647],K.iron)}function Ta(){let{width:e,depth:t,u:n,v:o}=br,r=di(n,o),i=new oe,a=(Math.min(e,t)+.84)*.5*Math.tan(R["T25.03"]*Math.PI/180),l=R["T25.04"]-a,u=e*.5,f=t*.5;i.box([0,0,(l-1.55)/2],[e,t,l+1.55],N(Ue,.938)),i.box([0,0,-.094],[e+.491,t+.491,2.29],Xe);for(let[c,d,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[l-.52,.425,.416],[l-.178,.289,.714]])i.box([0,0,c],[e+m,t+m,d],c>4?Ue:Xe);for(let c of[-1,1]){for(let d of[-1,1]){i.box([c*(u-.461),d*(f-.461),l*.48],[1.227,1.227,l*.96],Xe);for(let m of[1.328,5.48,10.5,l-.691])i.box([c*(u-.461),d*(f-.461),m],[1.391,1.391,.304],Ue)}for(let d of[7.705,12.676])for(let m of[-1,0,1]){let h=d>11?1.179:1.689;for(let p of[0,1]){if(!p&&m===0&&d<10)continue;let x=c*(p?f:u),g=(b,y,w,E,A)=>{let k=p?[m*4.06,x+c*b,d+E]:[x+c*b,m*4.06,d+E];i.box(k,p?[w,y,h]:[y,w,h],A)};g(.016,.16,1.19,0,ar),g(.102,.039,.897,0,N(K.panes,.716));for(let b of[-.272,0,.272])i.box(p?[m*4.06+b,x+c*.142,d]:[x+c*.142,m*4.06+b,d],[.045,.045,h+.023],K.iron,P.iron);i.box(p?[m*4.06,x,d-h*.5]:[x,m*4.06,d-h*.5],p?[1.38,.331,.15]:[.331,1.38,.15],Ue)}}}return il(i,u,f),ol(i,u),ro(i,[0,0,l],e+.84,t+.84,a,va),{key:"volga",source:[698,2.8],extent:[13.88,13.46],triangles:2716,centre:r,angle:Dt,floor:br.base,walls:[Ge(r,Dt,e+.52,t+.52)],data:i.data}}var Ea=new Map([[Qr.key,li],["volga-stone",wa],["volga",Ta],["volga-rail",xa],["pillar-1829",ha],["garden-basin",ba]]);function Ma(e,t,n){let o=n.linden.map(u=>{let f=e.draws.find(c=>c.start===u&&c.offset>0);if(!f)throw new Error("В выпуске не найдена ближняя модель липы.");return f}),r=0,i=0;for(let u of o){let f=1/0,c=-1/0;for(let d=u.start;d<u.start+u.length;d++){let m=t.indices[d]*3;r=Math.max(r,t.xyz[m+1]),f=Math.min(f,t.xyz[m]),c=Math.max(c,t.xyz[m])}i=Math.max(i,c-f)}if(!(i>0&&r>0))throw new Error("Пустая модель липы.");let s=t.instances.length/8,a=new Float32Array(t.instances.length+(ao.length+on.length)*8);a.set(t.instances);function l(u,f){let c=n.members.get(u)?.[0];if(!c)return;let d=new Map;for(let m of f){let[h,p]=m.root,x=Math.floor(h/36)+Math.floor(p/36)*128,g=d.get(x)??[];g.push(m),d.set(x,g)}for(let m of d.values()){let h=s,p=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let{root:[x,g],angle:b,width:y,height:w}of m){let E=me(e.heights,x,-g);if(!E||E<0)throw new Error("Посадка за границей суши.");let A=y/i;a.set([x,E,-g,b,A,w/r,A,.975+.052*Math.sin(x*11+g)],8*s++);let k=y*.65;p[0]=Math.min(p[0],x-k),p[1]=Math.min(p[1],E-1),p[2]=Math.min(p[2],-g-k),p[3]=Math.max(p[3],x+k),p[4]=Math.max(p[4],E+w+.14),p[5]=Math.max(p[5],-g+k),e.barriers.push({id:c,circle:[x,-g,.23*A]})}for(let x of o)e.draws.push({...x,box:[...p],offset:h,count:m.length})}}l("pillar-1829",ao),l("volga-rail",on),t.instances=a}function al(e,[t,n],o,r,i){let s=e.filter(a=>a.pass==="masonry"&&a.offset===0&&a.box[0]>=t-o&&a.box[3]<=t+o&&a.box[2]>=-n-r&&a.box[5]<=-n+r);if(s.reduce((a,l)=>a+l.length,0)!==i*3)throw new Error("Изменилась геометрия базового выпуска. Проверьте привязку Стрелки.");return s}function Aa(e,[t,n,o]){let r=0;if(e.draws=e.draws.filter(i=>i.start<n||i.start>=o||i.pass!=="masonry"||i.offset!==0?!0:(r+=i.length,!1)),r!==o-n)throw new Error("Выпуски замены и геометрии не совпадают.");e.barriers=e.barriers.filter(i=>i.id!==t)}function Lo(e){let{landmark:t,belfry:n}=e.place??{};return rt(e.year)&&t?.key==="usp-19"&&n?.key==="bell-19"&&[t,n].every(o=>e.barriers.some(r=>r.id===o.id))}function ka(e,t,n){let o=e.place;if(!Lo(e)||!o?.belfry)return;let r=o.belfry,i=n?[Oi(e,t.instances,n.values)]:[];if(n){e.paving=n.paving,e.barriers=[...e.barriers,...n.barriers];for(let b of n.retired)Aa(e,b)}let[s,a]=Ft,[l,u]=to;if(Math.hypot(r.x-l,r.z+u)>.01)throw new Error("Изменилась привязка колокольни.");let f=al(e.draws,to,9.33,9.33,13272),c=Math.min(...f.map(b=>b.box[1])),d=Math.max(...f.map(b=>b.box[4])),m=si/(d-c),h=tt((b,y)=>me(e.heights,b,-y),Ft),p=s-l,x=u-a,g=new Set;for(let b of f){for(let y=b.start;y<b.start+b.length;y++){let w=t.indices[y];if(g.has(w))continue;g.add(w);let E=3*w;t.xyz[E]+=p,t.xyz[E+1]=h+(t.xyz[E+1]-c)*m,t.xyz[E+2]+=x;let A=4*w,k=t.normals,M=127/(Math.hypot(k[A],k[A+1]/m,k[A+2])||127);k[A]=Math.round(k[A]*M),k[A+1]=Math.round(k[A+1]/m*M),k[A+2]=Math.round(k[A+2]*M)}for(let y of[0,3])b.box[y]+=p,b.box[y+1]=h+(b.box[y+1]-c)*m,b.box[y+2]+=x}if(e.barriers=e.barriers.map(b=>b.id===r.id&&"points"in b?{id:b.id,points:b.points.map(([y,w])=>[y+p,w+x])}:b),e.place={...o,belfry:{...r,x:s,z:-a}},e.probe=[s+14,h+4.5,-a],n)for(let[b,y]of Ea){let w=n.members.get(b);if(!w)continue;let[E,A,k]=w,M=y((_,S)=>me(e.heights,_,-S));if(k-A!==M.triangles*3)throw new Error("Изменилась модель "+b);Aa(e,w);for(let _ of M.walls)e.barriers.push({id:E,points:_.toReversed().map(([S,T])=>[S,-T])});i.push(fa(M))}n&&Ma(e,t,n),ua(e,t,i)}var Ra=[0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,0],Sn=Ra.length,Sa=/^[a-z0-9_-]{1,60}$/,Fo=[586,16,400,512];async function Pa(e,t,n,o){z(ie(e)&&e.era===n.terrain&&ye(e.bounds,4)&&e.bounds.every((c,d)=>c===o[d])&&Zn(e.heights,o)&&ye(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&ye(e.texture,5)&&e.texture[2]>0&&e.texture[3]===800&&e.texture[4]===640&&Array.isArray(e.entries)&&e.entries.length<=1e4&&Array.isArray(e.barriers)&&e.barriers.length<=1e4&&e.barriers.every(pr),"план местности");let r=[],i=new Set,s=e.growth;z(s===void 0||ie(s),"посадки");let a=s&&Object.hasOwn(s,t)?s[t]:{};z(ie(a),"посадки этого года");let l=new Map;for(let[c,d]of Object.entries(a))z(/^[1-9]\d{0,8}$/.test(c)&&typeof d=="number"&&d>=.45&&d<1,"размер посадки"),l.set(Number(c),d);let u=0;for(let c of e.entries){z(Array.isArray(c)&&c.length===6,"размещение");let[d,m,h,p,x,g]=c;if(z(Number.isInteger(d)&&d>u&&d<=4294967295&&typeof m=="string"&&Sa.test(m)&&Number.isInteger(h)&&Number.isInteger(p)&&h<p&&ye(x,Sn)&&x.slice(4,8).every(b=>b>0)&&(g===null||ie(g)),"объект календаря"),u=d,!(t<h||t>=p)){if(g!==null){if(z(!l.has(d),"посадка не может перемещаться"),!Object.hasOwn(g,t))continue;let b=g[t];z(ye(b,2),"положение на реке");let y=x.slice();y[0]=b[0],y[2]=b[1],r.push({id:d,key:m,transform:y})}else if(l.has(d)){z(/^(apple|tilia|spruce|shrub)-(near|far)$/.test(m),"вид посадки");let b=x.slice(),y=l.get(d)??1;for(let w=4;w<=6;w++)b[w]*=y;r.push({id:d,key:m,transform:b})}else r.push({id:d,key:m,transform:x});i.add(d)}}z(r.length===n.objects,"число объектов");for(let c of l.keys())z(i.has(c),"посадка вне своего интервала");let f=new DataView(new ArrayBuffer(r.length*4));for(let[c,{id:d}]of r.entries())f.setUint32(c*4,d,!0);await ft(f.buffer,{bytes:f.byteLength,sha256:n.selection},"состав квартала");for(let c of[n.landmark,n.belfry])c&&z(r.some(d=>d.id===c.id&&d.key===c.key&&d.transform[0]===c.x&&d.transform[2]===c.z),"ориентир");return z(n.chambers===r.some(c=>c.key==="chambers"),"палаты"),{active:r,heights:e.heights,bounds:o,barriers:e.barriers.filter(c=>i.has(c.id)).map(c=>{let d=l.get(c.id);if(d===void 0)return c;z("circle"in c,"ствол посадки");let[m,h,p]=c.circle;return{id:c.id,circle:[m,h,p*d]}}),sun:e.sun,cover:e.texture}}function La(e){z(e.byteLength>=20,"заголовок слоя");let t=new DataView(e).getUint32(0,!0);z(t>0&&t<=128*1024&&t+20<=e.byteLength,"описание слоя");let n=Mt(e.slice(4,4+t));z(ie(n)&&ie(n.entries)&&Array.isArray(n.draws)&&n.draws.every(jt),"пакет моделей");let o=new Map,r=n.draws.slice();for(let[s,a]of Object.entries(n.entries)){let l=Array.isArray(a)?a:[a];z(Sa.test(s)&&l.length>0&&l.every(jt),"шаблон объекта"),o.set(s,l),r.push(...l)}z(r.length>0&&r.every(s=>!s.cull&&!s.omitFromProbe&&s.count===1&&s.offset===0),"группы слоя");let i=e.slice(4+t);return{base:n.draws,prototypes:o,mesh:Yt(i,{draws:r,byteLength:i.byteLength})}}function sl(e,t,n){let[o,r,i,s,a,l,u]=n,f=Math.cos(s),c=Math.sin(s),d=n[11],m=(t[0]+t[3])*a*.5,h=(t[2]+t[5])*u*.5,p=(t[3]-t[0])*a*.5,x=(t[5]-t[2])*u*.5,g=o+f*m+c*h,b=i-c*m+f*h,y=Math.abs(f)*p+Math.abs(c)*x,w=Math.abs(c)*p+Math.abs(f)*x;e[0]=Math.min(e[0],g-y),e[1]=Math.min(e[1],r+t[1]*l+m*d-Math.abs(d)*p),e[2]=Math.min(e[2],b-w),e[3]=Math.max(e[3],g+y),e[4]=Math.max(e[4],r+t[4]*l+m*d+Math.abs(d)*p),e[5]=Math.max(e[5],b+w)}function cl(e,t,n,o){let r=new Map;function i(s){let{transform:a,key:l}=s,u=n.get(l);z(u,l);let f=s.id===0?24:l.endsWith("-far")?144:l.endsWith("-near")?36:64,c=s.id===t.landmark?.id,d=`${l}/${Math.floor(a[0]/f)}/${Math.floor(a[2]/f)}/${Number(c)}`,m=r.get(d);m||(m={parts:u,boxes:u.map(()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]),rows:[],omit:c},r.set(d,m)),m.rows.push(a);for(let h=0;h<u.length;h++)sl(m.boxes[h],u[h].box,a)}for(let s of e.active)i(s);for(let s of o)i(s);return r.values()}function Fa(e,t,n,o,r){let i=0,s=0;for(let{mesh:M}of o)i+=M.xyz.length/3,s+=M.indices.length;let a=1+n.active.length+r.length,l=i*24+s*4+a*Sn*4;z(l<=64*1024*1024,"память сцены");let u={xyz:new Float32Array(i*3),normals:new Int8Array(i*4),paint:new Uint8Array(i*4),uv:new Uint16Array(i*2),indices:new Uint32Array(s),instances:new Float32Array(a*Sn)},f=[],c=new Map,d=0,m=0;for(let{mesh:M,base:_,prototypes:S}of o){u.xyz.set(M.xyz,d*3),u.normals.set(M.normals,d*4),u.paint.set(M.paint,d*4),u.uv.set(M.uv,d*2);for(let D=0;D<M.indices.length;D++)u.indices[m+D]=M.indices[D]+d;let T=D=>({...D,start:D.start+m});f.push(..._.map(T));for(let[D,I]of S){z(!c.has(D),"дублирующаяся модель");let C=D==="demidov-fire"?1:D==="demidov-works"?.72:D==="demidov-remains"?.51:0;c.set(D,I.map(q=>{let F=T(q);return C&&F.pass==="masonry"&&(F.soot=C),F}))}d+=M.xyz.length/3,m+=M.indices.length}u.instances.set(Ra);let h=1;for(let M of cl(n,t,c,r)){let _=M.rows.length;for(let[S,T]of M.parts.entries()){let D={...T,box:M.boxes[S],offset:h,count:_};D.pass==="meadow"&&(D.box[1]-=.5),M.omit&&(D.omitFromProbe=!0),f.push(D)}for(let S of M.rows)u.instances.set(S,h++*Sn)}z(h===a,"диапазоны экземпляров");let p=t.landmark?.x??719,x=t.landmark?.z??282,g=me(n.heights,p,x);z(g!==null,"опора для отражений");let{bounds:b,heights:y,barriers:w,sun:E,cover:A}=n,k=Jr({version:1,year:e,coordinates:"east,up,south/m",bounds:b,lightRect:Fo,sun:E,cover:A,byteLength:l,heights:y,barriers:w,draws:f,probe:[p,g+4.5,x],place:t},e);return{mesh:u,scene:k}}function za(e,t){let n=document.createElement("canvas");n.width=e,n.height=t;let o=n.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!o)throw new Error("Браузер не поддерживает построение плана квартала.");return o}function Da(e,t,n){let[,,,o,r]=e.cover,i=za(o,r);for(let l of t)z(l.width===o&&l.height===r,"размер покрытия");i.drawImage(t[0],0,0);let s=i.getImageData(0,0,o,r),a=s.data;if(t.length===2){i.drawImage(t[1],0,0);let l=i.getImageData(0,0,o,r).data;for(let u=0;u<a.length;u++)a[u]=Math.round(a[u]+(l[u]-a[u])*n)}return s}function _a(e,t){let[n,o,r,i]=e.bounds,[s,a,l,u]=e.cover,f=83667;function c(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}let d=[],m=Math.floor((r-n+40)*(i-o+40)*1.24);for(let h=0;h<m;h++){let p=n-20+c()*(r-n+40),x=o-20+c()*(i-o+40),g=c(),b=c()+c()+c()-1.5,y=c()*Math.PI*2,w=c(),E=c(),A=4*(Math.round((x-a)/l)*u+Math.round((p-s)/l)),k=Math.min(1,(t[A+1]-t[A]-6)/19);if(!(k>0))continue;let M=Math.sin(p*.71+x*.48)+Math.cos(x*1.35+.6*Math.sin(p*.53))+Math.sin(x*.29+p*.37);if(k*(.52+.22*M)<=g)continue;let _=me(e.heights,p,x);if(_===null||_<=.19)continue;let S=Math.max(.39,Math.min(1.73,.88+.13*M+.54*b));d.push({id:0,key:E<.043?"flower":"blade",transform:[p,_-.017,x,y,S,S,S,.7+.38*w+.023*M,1,1,1,0,1,1,1,0]})}return d}function zo(e,t=Fo){let[n,o,r,i]=t,s=e.heights.district?1:2,a=s*r,l=s*i,u=za(a,l);u.fillStyle="#e9e9e9",u.fillRect(0,0,a,l);let f=p=>(p-n)*s,c=p=>(p-o)*s;for(let p of e.barriers){if(!("circle"in p))continue;let[x,g,b]=p.circle,y=(2+6.5*b)*s,w=u.createRadialGradient(f(x),c(g),0,f(x),c(g),y);w.addColorStop(0,"#0000008c"),w.addColorStop(1,"#00000000"),u.fillStyle=w,u.fillRect(f(x)-y,c(g)-y,y*2,y*2)}u.fillStyle="#5c5c5c",u.shadowColor="#000000cb",u.shadowBlur=3*s;for(let p of e.barriers)if("points"in p){u.beginPath();for(let[x,g]of p.points)u.lineTo(f(x),c(g));u.closePath(),u.fill()}let d=u.getImageData(0,0,a,l),m=d.data,h=e.heights;for(let p=0;p<l;p++){let x=(o+(p+.5)/s-h.z)/h.pitch,g=Math.floor(x);for(let b=0;b<a;b++){let y=(n+(b+.5)/s-h.x)/h.pitch,w=Math.floor(y),E=(p*a+b)*4;if(m[E]=255,m[E+2]=0,w<0||g<0||w>=h.width-1||g>=h.depth-1)continue;let A=g*h.width+w,k=h.samples,M=h.district?k[A+(y-w+x-g>1?h.width+1:0)]:k[A+(y-w>x-g?1:h.width)],_=Math.hypot(M-k[A+(h.district?h.width:0)],k[A+(h.district?1:h.width+1)]-M)/h.pitch;m[E+2]=230*_,m[E+1]*=1-.14*Math.min(_,1)}}return d}async function Ln(e,t,n,o){let r=document.getElementById(`file-${e}`);if(r){let l=r.textContent.trim();z(l.length<=Math.ceil(n/3)*4,e);let u=atob(l),f=new Uint8Array(u.length);for(let c=0;c<u.length;c++)f[c]=u.charCodeAt(c);return f.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let i=e==="manifest.json"?"walk.json":e,s={asset:i,expectedVersion:t.slice(0,16)},a;try{let l=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${t.slice(0,16)}`;a=await fetch(l,{signal:o,credentials:"omit",redirect:"error",cache:"default"});let u=Zr(a,i,t);return await Ur(u,n)}catch(l){throw o.aborted&&o.reason?.name==="TimeoutError"?new le("TIMEOUT","fetch",s):(o.throwIfAborted(),Oe(l,"FETCH","fetch",s))}}async function ll(e,t,n){let o=0;async function r(){for(;o<e.length;)t.throwIfAborted(),await n(e[o++])}await Promise.all(Array.from({length:Math.min(4,e.length)},r))}function Ia({images:e,mesh:t,square:n}){let o=t.xyz.buffer;n&&"transfer"in o&&typeof o.transfer=="function"&&o.transfer(0);for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function Ba(e){Jo(!0);let t=await Ln("manifest.json","840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",512*1024,e);return oi(Mt(await ft(t,{sha256:"840603ed6618cfd27eacc43aeac181982fe7952728feb3829330f6580067182d",bytes:t.byteLength},"walk.json")),"web")}var Pn=class{#e=new Map;#t;#r=0;constructor(t=6*1024*1024){this.#t=t}get bytes(){return this.#r}get(t){let n=this.#e.get(t);return n&&(this.#e.delete(t),this.#e.set(t,n)),n}keep(t,n){if(!(n.byteLength>this.#t||this.#e.has(t))){for(let[o,r]of this.#e){if(this.#r+n.byteLength<=this.#t)break;this.#e.delete(o),this.#r-=r.byteLength}this.#e.set(t,n),this.#r+=n.byteLength}}};async function Do(e,t,n){try{z(e.byteLength>=18,"gzip");let o=new DataView(e).getUint32(e.byteLength-4,!0);z(o>0&&o<=t,"размер слоя");let r=await or(e,o);return z(r.byteLength===o,"распаковка"),r}catch(o){throw Oe(o,"GZIP_STREAM","unpack",{asset:n,bytes:e.byteLength})}}async function Ua(e,t,n,o,r,i){let s=new AbortController,a=AbortSignal.any([n,s.signal]);a.throwIfAborted(),z(Pt(t,e),"нет даты в календаре");let l=e.calendar[t],u={},f=new Set;async function c(x){let g=e.files[x],b=x.startsWith("cal-")?i:void 0,y=b?.get(g.sha256);if(y)return y;let w=await ft(await Ln(x,g.sha256,g.bytes,a),g,x);return a.throwIfAborted(),b?.keep(g.sha256,w),w}async function d(x){let g=typeof x=="string"?new Blob([await c(x)],{type:"image/webp"}):x;a.throwIfAborted();let b=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}).catch(()=>{throw new le("WEBP_DECODE","image",typeof x=="string"?{asset:x,expectedVersion:e.files[x].sha256.slice(0,16)}:{})});return a.aborted&&(b.close(),a.throwIfAborted()),f.add(b),z(b.width>0&&b.width<=4096&&b.height>0&&b.height<=4096,"размер материала"),b}let m=0;async function h(x,g){await ll(x,a,async b=>{await g(b),a.aborted||o(14+Math.round(68*(++m/x.length)))}),a.throwIfAborted()}let p=ne.filter(x=>!Lt(x)&&!r?.(x));try{if(Ie(t)){let S=e.editions[t],T=Jr(Mt(await c(S.scene)),t);z(T.bounds.every((W,re)=>W===e.zone.bounds[re])&&(!e.sites||T.selection===l.selection),"контур и состав квартала"),T.place=l,a.throwIfAborted(),o(14);let D,I=Lo(T),C=ne.filter(W=>(Lt(W)||p.includes(W))&&!(I&&(W==="reflection"||W==="walls"||W==="landlight"))),q,F,H=["geometry"];if(I&&H.push("district"),H.push(...C),await h(H,async W=>{W==="geometry"?D=Yt(await Do(await c(S.geometry),T.byteLength,S.geometry),T):W==="district"?F=await la(a):u[W]=await d(jn(t,W))}),z(D&&C.every(W=>u[W])&&(!I||F),"комплект"),rt(t)){let{heights:W,bounds:re,barriers:se}=T;ka(T,D,F),q=sa(T,e,{heights:W,bounds:re,barriers:se}),I&&(u.landlight=await d(zo(T,T.lightRect)))}return z(u.cover&&u.landlight&&u.cover.width===T.cover[3]&&u.cover.height===T.cover[4],"координаты земли"),{scene:q?{...T,barriers:[...T.barriers,...q.barriers]}:T,mesh:D,images:{...u,cover:u.cover,landlight:u.landlight},square:q}}let x=await Pa(Mt(await Do(await c(l.plan),4*1024*1024,l.plan)),t,l,e.zone.bounds);a.throwIfAborted(),o(14);let g=[],b=new Map,y=[];for(let S of p)y.push(async()=>{u[S]=await d(jn(xt,S))});for(let[S,T]of l.maps.entries())y.push(async()=>{g[S]=await d(T)});let w=[l.ground,$n,...l.layers];for(let S of w)y.push(async()=>{let T=await Do(await c(S),8388608,S);a.throwIfAborted(),b.set(S,La(T))});await h(y,S=>S()),z(1+y.length===p.length+Kn(l).length,"опись слоёв");let E=Da(x,g,l.blend);for(let S of g)S.close(),f.delete(S);let A=w.map(S=>{let T=b.get(S);return z(T,S),T}),k=Fa(t,l,x,A,_a(x,E.data)),M=await d(E),_=await d(zo(x));return a.throwIfAborted(),o(84),{...k,images:{...u,cover:M,landlight:_}}}catch(x){s.abort();for(let g of f)g.close();throw x}}var Fn=class{#e;#t=null;#r;#n=!1;constructor(t,n){this.#e=t,this.#r=n}get current(){return this.#e}get pending(){return this.#t?.year??null}cancel(){let t=this.#t;this.#t=null,t?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#e))}reposition(t){if(this.#n||this.#t||t.year!==this.#e.world.year)return!1;let n={...this.#e,world:t};try{this.#r.paint(n)}catch{return this.#r.paint(this.#e),!1}return this.#e=n,!0}select(t){if(this.#n||t===this.pending||(this.cancel(),t===this.current.world.year))return;let n={year:t,controller:new AbortController};return this.#t=n,this.#o(n)}async#o(t){let n=this.#r,o=this.current,r=t.controller.signal,i;try{if(i=await n.prepare(t.year,o.world.pose,r),this.#t!==t)return;if(i.visit.world.year!==t.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(r),this.#t!==t)return;try{n.paint(i.visit)}catch(s){throw n.paint(o),s}}catch(s){this.#t===t&&(this.#t=null,t.controller.abort(),n.failed(t.year,s));return}finally{i&&this.#t!==t&&n.release(i.visit)}this.#e=i.visit,this.#t=null;try{n.commit(i.visit,i.message)}finally{n.release(o)}}};function Gt(e){return new Promise((t,n)=>{e.throwIfAborted();let o=requestAnimationFrame(()=>{e.removeEventListener("abort",r),t()}),r=()=>{cancelAnimationFrame(o),n(e.reason)};e.addEventListener("abort",r,{once:!0})})}var _o={1911:{title:"Старый собор и лицей",landmark:"Демидовский лицей",story:"У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.",route:"Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты."}};function zn(e){return e.landmark?.key==="foundation"?"Стройплощадка":e.landmark?"Успенский собор":e.chambers?"Место собора":"Рубленый город"}function Dn(e,t){if(Ie(t))return _o[t];let n=e.calendar[t],o=zn(n),r=n.landmark?.name??o,i=u=>u.startsWith("Успенский")?u:u.replace(/^./u,f=>f.toLocaleLowerCase("ru")),s=n.belfry?` Рядом стоит ${i(n.belfry.name)}.`:"",a=n.landmark?`В центре участка — ${i(r)}.${s}`:"Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.";if(!n.landmark){let u=e.years.find(c=>c>t&&e.calendar[c].landmark);n.chambers&&(a="На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.");let f=u&&e.calendar[u].landmark;f&&(a+=` В ${u} году в реконструкции появится ${i(f.name)}.`)}let l=n.chambers?"Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.":"Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.";return{title:r,landmark:o,story:a,route:l}}function Va(e,t){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:o,z:r,yaw:i}=t.pose,s=t.ground.safe(o,r,t.onBridge?"deck":"ground");if(!s)return n;let a=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[l,u]of a){let f=i+l*Math.PI/2,c=Math.sin(f)*1.6,d=-Math.cos(f)*1.6,m=t.ground.move(s,c,d);if(Math.hypot(m.x-o-c,m.z-r-d)<1e-6)return`${n} Можно пройти ${u}.`}return n}function Ca(e,t){let n=T=>{let D=e.querySelector(`#${T}`);if(!D)throw new Error(`Нет элемента календаря ${T}`);return D},o=n("calendar"),r=n("highlights"),i=n("chronology"),s=n("dateGrid"),a=n("century"),l=n("older"),u=n("newer"),f=n("backToEras"),c=new Map,d=new Map,m=[],h=0,p,x=T=>Math.ceil(T/100),g=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];function b(T){s.replaceChildren(),a.replaceChildren(),c.clear(),d.clear(),m=T.years,n("calendarLabel").textContent=`Все ${m.length} дат`,n("dateRange").textContent=`${m[0]}–${m.at(-1)}`;for(let[D,I]of m.entries()){let C=x(I),q=d.get(C);if(!q){let W=`${g[C-11]} век`,re=m.filter(B=>x(B)===C),se=`${W} · ${re[0]}–${re.at(-1)}`;a.add(new Option(se,String(C))),q=document.createElement("div"),q.className="date-group",q.setAttribute("role","group"),q.setAttribute("aria-label",W),s.append(q),d.set(C,q)}let F=document.createElement("button"),H=Dn(T,I).title;F.type="button",F.className="calendar-year",F.dataset.date=String(I),F.tabIndex=-1,F.textContent=String(I),F.setAttribute("aria-label",`${I} год. ${H}`),F.title=H,F.addEventListener("click",()=>t(I)),F.addEventListener("keydown",W=>k(W,D)),F.addEventListener("focus",()=>w(F)),q.append(F),c.set(I,F)}}let y;function w(T){y&&(y.tabIndex=-1),y=T,y.tabIndex=0}function E(T,D,I=!1){let C=d.get(T);if(!C)return;for(let[H,W]of d)W.hidden=H!==T;a.value=String(T),l.disabled=a.selectedIndex<=0,u.disabled=a.selectedIndex>=a.length-1,s.scrollTop=0;let q=D??(x(h)===T?h:void 0),F=q!==void 0?c.get(q):C.querySelector("button");F&&(w(F),I&&F.focus({preventScroll:!0}),F.scrollIntoView({block:"nearest"}))}function A(T,D=!1){let I=a.options[a.selectedIndex+T];I&&E(Number(I.value),void 0,D)}function k(T,D){let I=d.get(x(m[D]));if(!I||T.ctrlKey||T.metaKey||T.altKey)return;let C=getComputedStyle(I).gridTemplateColumns.split(" ").length,q={ArrowDown:C,ArrowUp:-C,ArrowRight:1,ArrowLeft:-1,Home:-D,End:m.length-1-D};if(T.key==="PageUp"||T.key==="PageDown")T.preventDefault(),A(T.key==="PageUp"?-1:1,!0);else if(Object.hasOwn(q,T.key)){T.preventDefault();let F=m[Math.min(m.length-1,Math.max(0,D+q[T.key]))];x(F)!==Number(a.value)?E(x(F),F,!0):c.get(F)?.focus()}}function M(T){i.hidden=!T,r.hidden=T,o.setAttribute("aria-expanded",String(T)),n("eraTitle").textContent=T?"Календарь":"Год прогулки",e.scrollTop=0,T&&E(x(h),h,!0)}function _(T){c.get(h)?.removeAttribute("aria-current"),h=T,c.get(T)?.setAttribute("aria-current","date")}function S(T){p!==T&&(p&&c.get(p)?.removeAttribute("data-pending"),p=T,T&&c.get(T)?.toggleAttribute("data-pending",!0))}return l.addEventListener("click",()=>A(-1)),u.addEventListener("click",()=>A(1)),a.addEventListener("change",()=>E(Number(a.value))),o.addEventListener("click",()=>M(!0)),f.addEventListener("click",()=>{M(!1),o.focus({preventScroll:!0})}),{configure:b,show:M,update:_,progress:S}}function O(e){let t=document.querySelector(e);if(!t)throw new Error(`Отсутствует элемент интерфейса ${e}`);return t}function Io(e,t){e.addEventListener("click",n=>{if(n.target!==e)return;let o=e.getBoundingClientRect();(n.clientX<o.left||n.clientX>o.right||n.clientY<o.top||n.clientY>o.bottom)&&t()})}function Na(e){let t=O("#eras"),n=O("#stop"),o=O("#awaiting"),r=O("#yearMenu"),i=O("#badge"),s=De.map(g=>O(`.era[data-year="${g}"]`)),a=De[0],l=Ca(t,x),u;function f(g){u=g,l.configure(g)}function c(g){a=g,l.update(g);let b=Dn(u,g);O(".date span").textContent=`${g} год`,O(".year").textContent=String(g),i.setAttribute("aria-label",`Стрелка, ${g} год. Сменить год`),O("#landmark").textContent=b.landmark,O("#chapter").textContent=b.story,O("#directions").textContent=b.route,O("#now").textContent=`Сейчас · ${g} год`,O("#detailsYear").textContent=`Ярославль · ${g} год`;for(let[y,w]of s.entries())w.setAttribute("aria-pressed",String(De[y]===g))}function d(g,b=0){l.progress(g),n.hidden=g===void 0;for(let[y,w]of s.entries())w.toggleAttribute("data-pending",De[y]===g);o.textContent=g?`Загружается ${g} год${b?` · ${b}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function m(){t.open||!e.available()||(e.freeze(),d(),t.showModal(),l.show(!Ie(a)),Ie(a)&&s[De.indexOf(a)].focus({preventScroll:!0}))}function h(){t.open&&(t.close(),d(),e.resume())}function p(){t.open&&(e.cancel(),h())}function x(g){t.open||m(),t.open&&(g===a?p():e.select(g))}for(let[g,b]of s.entries())b.addEventListener("click",()=>x(De[g])),b.addEventListener("keydown",y=>{let w=["ArrowLeft","ArrowUp"].includes(y.code)?-1:["ArrowRight","ArrowDown"].includes(y.code)?1:0;w&&(y.preventDefault(),s[(g+w+s.length)%s.length].focus())});return r.addEventListener("click",m),i.addEventListener("click",m),n.addEventListener("click",p),O("#eraClose").addEventListener("click",p),t.addEventListener("cancel",g=>{g.preventDefault(),p()}),Io(t,p),document.addEventListener("keydown",g=>{g.ctrlKey||g.metaKey||g.altKey||g.repeat||!e.available()||(g.code==="KeyT"?(g.preventDefault(),t.open?p():m()):/^Digit[123]$/.test(g.code)&&(g.preventDefault(),x(De[Number(g.code.slice(-1))-1])))}),{dialog:t,menu:r,configure:f,update:c,progress:d,select:x,close:h,cancel:p}}function Bo(e,t){let n=[];for(let o of e.calendar[t].strelka??[]){let r=e.sites?.[o];if(!r)continue;let i=o.startsWith("demidov-")?[775,371,-32,7]:o.startsWith("tikhon-")?[730,117,-67,8]:o==="volga-rail"?[809,309,14,0]:o==="firewood-1910"?[880,477,45,0]:null;if(!i)continue;let[s,a,l,u]=i;n.push({key:o,name:r.name,view:{x:s,z:a,yaw:l*Te,pitch:u*Te}})}for(let[o,r]of Object.entries(e.gardens??{})){if(t<r.start||t>=r.end)continue;let[i,s,a,l]=r.view;n.push({key:o,name:r.name,view:{x:i,z:s,yaw:a*Te,pitch:l*Te}})}return n}function Oa(e,t){let n=new URLSearchParams(t.replace(/^#/,"")),o=n.get("garden"),r=n.get("year");if(!o||!r||!/^\d{4}$/.test(r)||!o.startsWith("green-")||n.getAll("garden").length!==1||n.getAll("year").length!==1)return;let i=Number(r);if(!Pt(i,e))return;let s=Bo(e,i).find(a=>a.key===o);if(s)return{year:i,...s}}function Ga(e,t,n,o){if(e.replaceChildren(),e.hidden=!t.length,!t.length)return;let r=document.createElement("h3");r.textContent="Перейти к объекту",e.append(r);for(let[i,{key:s,name:a,view:l}]of t.entries()){let u=document.createElement("div"),f=document.createElement("button");f.type="button",f.dataset.place=s;let c=document.createElement("b");c.textContent=String(i+1),c.setAttribute("aria-hidden","true"),f.append(c,a),f.addEventListener("click",()=>o(l));let d=document.createElement("a");d.textContent="Источники",d.setAttribute("aria-label",`Источники · ${a}, ${n} год`);let m=s.startsWith("green-")?"garden":"object";d.href=`/yaroslavl#${m}=${s}&year=${n}`,d.target="_blank",d.rel="noopener noreferrer",u.append(f,d),e.append(u)}}function qa(e,t,n,o,r){let i=e.getContext("2d");if(!i)throw new Error("Браузер не поддерживает карту.");let[s,a,l,u]=t.bounds,[f,c,d]=t.cover,m=e.width,h=e.height,p=Math.min((m-46)/(l-s),(h-46)/(u-a)),x=(m-p*(l-s))/2,g=(h-p*(u-a))/2,b=M=>(M-s)*p+x,y=M=>(M-a)*p+g;i.drawImage(n,(s-f)/d+.5,(a-c)/d+.5,(l-s)/d,(u-a)/d,x,g,b(l)-x,y(u)-g);let w=i.getImageData(0,0,m,h),E=w.data;for(let M=0;M<h;M++)for(let _=0;_<m;_++){let S=(M*m+_)*4,T=_<x||m-_<x||M<g||h-M<g,D=me(t.heights,s+(_-x)/p,a+(M-g)/p),I=Math.max(0,Math.min(1,(E[S+1]-E[S]+5)/33)),q=D!==null&&D>3.1&&D<19.7&&D%3<.135?21:0,F=D!==null&&D<=Bt;E[S]=T?239:F?143:241-44*I-q,E[S+1]=T?231:F?182:221-17*I-q,E[S+2]=T?208:F?192:179-25*I-q,E[S+3]=255}i.putImageData(w,0,0),i.save(),i.beginPath(),i.rect(x,g,m-2*x,h-2*g),i.clip();for(let M of t.barriers){if(i.beginPath(),"circle"in M){let[_,S,T]=M.circle;i.arc(b(_),y(S),7+9*T,0,2*Math.PI),i.fillStyle="#74895c87"}else{for(let[_,S]of M.points)i.lineTo(b(_),y(S));i.closePath(),i.fillStyle="#775034"}i.fill()}i.restore(),i.save(),i.setLineDash([14,9]),i.lineWidth=3,i.strokeStyle="#846537",i.strokeRect(x,g,m-2*x,h-2*g),i.restore();let A=(M,_,S,T="left")=>{i.font="520 26px Golos, sans-serif",i.textAlign=T,i.lineWidth=8,i.strokeStyle="#eee6ce",i.lineJoin="round",i.strokeText(M,b(_),y(S)),i.fillStyle="#2a362c",i.fillText(M,b(_),y(S))},k=t.place;if(k){let M=k.landmark;M?A(zn(k),M.x+30,M.z-13):k.chambers&&A(Ie(t.year)?_o[t.year].landmark:zn(k),719,282,"center"),k.belfry&&A("Колокольня",k.belfry.x-9,k.belfry.z+16,"right"),k.chambers&&A("Палаты",740,220,"center")}A("Волга",940,219,"right"),i.fillStyle="#453d2f",i.beginPath(),i.moveTo(65,49),i.lineTo(52,97),i.lineTo(65,88),i.lineTo(78,97),i.closePath(),i.fill(),A("С",s+(65-x)/p,a+(128-g)/p,"center"),i.fillRect(b(s+12),y(u-12),p*50,4),A("50 м",s+37,u-16,"center");for(let[M,{view:_}]of r.entries()){let S=b(_.x),T=y(_.z);if(Math.hypot(S-b(o.x),T-y(o.z))<60){let D=S>b(o.x)?63:-63;i.beginPath(),i.moveTo(S,T),S+=D,i.lineTo(S,T),i.strokeStyle="#215650",i.lineWidth=5,i.stroke()}i.beginPath(),i.arc(S,T,23,0,Math.PI*2),i.lineWidth=5,i.strokeStyle="#fff6e2",i.fillStyle="#215650",i.fill(),i.stroke(),i.fillStyle="#fff6e2",i.font="650 29px Golos, sans-serif",i.textAlign="center",i.fillText(String(M+1),S,T+10)}i.save(),i.translate(b(o.x),y(o.z)),i.rotate(o.yaw),i.beginPath(),i.moveTo(0,-29),i.lineTo(19,18),i.lineTo(0,11),i.lineTo(-19,18),i.closePath(),i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#fff6e2",i.stroke(),i.fillStyle="#a03e2a",i.fill(),i.restore()}function Uo(e,t,n,o){function r(i,s){let a=e.createShader(i);if(!a)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(a,`#version 300 es
${s}`),e.compileShader(a),e.attachShader(t,a)}finally{e.deleteShader(a)}}return r(e.VERTEX_SHADER,o.vertex),r(e.FRAGMENT_SHADER,o.fragment),e.linkProgram(t),()=>{if(!e.getProgramParameter(t,e.LINK_STATUS)){let i=e.getAttachedShaders(t)?.map(a=>e.getShaderInfoLog(a)).join(`
`),s=e.getProgramInfoLog(t);throw new Error(`Ошибка WebGL 2 (${n}). ${i||s}`)}return t}}function ht(e,t,n){let o=e.createProgram();if(!o)throw new Error("Не удалось создать графическую программу.");try{return Uo(e,o,t,n)()}catch(r){throw e.deleteProgram(o),r}}var fl=`
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`,dl=`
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
}`;function Wa(e,t,n){let o=t(ht(e,"finish",{vertex:fl,fragment:"#define AO_TAPS "+(n?6:14)+`
`+dl}),p=>e.deleteProgram(p)),r=t(e.createFramebuffer(),p=>e.deleteFramebuffer(p)),i=t(e.createVertexArray(),p=>e.deleteVertexArray(p)),s=p=>{let x=t(e.createTexture(),g=>e.deleteTexture(g));return e.bindTexture(e.TEXTURE_2D,x),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),x},a=s(e.LINEAR),l=s(e.NEAREST),u=p=>e.getUniformLocation(o,p);e.useProgram(o),e.uniform1i(u("source"),0),e.uniform1i(u("depth"),1),e.uniform2f(u("planes"),Qt,er);let f=u("sunlight"),c=u("pixel"),d=u("halfView"),m=0,h=0;return{prepare(){let p=e.drawingBufferWidth,x=e.drawingBufferHeight;if(p===m&&x===h)return r;let g=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,r),e.bindTexture(g,a),e.texImage2D(g,0,e.RGBA8,p,x,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,g,a,0),e.bindTexture(g,l),e.texImage2D(g,0,e.DEPTH_COMPONENT24,p,x,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,g,l,0);let b=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!b)throw new Error("Видеопамяти для режима «Ультра» недостаточно.");let y=Math.tan(60*Math.PI/360);return e.useProgram(o),e.uniform2f(d,y*p/x,y),e.uniform2f(c,1/p,1/x),m=p,h=x,r},draw(p,x){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(o);let g=p.clip,b=w=>g[w]*x[0]+g[w+4]*x[1]+g[w+8]*x[2],y=b(3);if(y>.27){let w=.5+.5*b(0)/y,E=.5+.5*b(1)/y,A=Math.max(0,Math.min(1,(.665-Math.max(Math.abs(w-.5),Math.abs(E-.5)))*5.5));e.uniform3f(f,w,E,A)}else e.uniform3f(f,0,0,0);e.bindVertexArray(i),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}}}var _n=4;function Ha(e,t,n,o){let r=Math.PI*n,i=2*(t+r),s=(e%i+i)%i,a=n+o;if(s<t)return{u:t-s,v:-a,angle:Math.PI};if(s<t+r){let u=(s-t)/n;return{u:-a*Math.sin(u),v:-a*Math.cos(u),angle:Math.PI-u}}if(s<2*t+r)return{u:s-t-r,v:a,angle:0};let l=(s-2*t-r)/n;return{u:t+a*Math.sin(l),v:a*Math.cos(l),angle:-l}}function ml(e,t){if(e===3){let s=Ha(t*1.22+27,43,1.35,0);return{x:747+s.u,z:385.4+s.v,heading:Math.PI/2-s.angle}}let n=e===2,o=Ha(t*1.115+26.65,43,1.62,e===0?.493:-.493),r=n?7.46:o.u-5,i=n?1.64:5.03+o.v;return{x:746.37275+.53427*r+.845313*i,z:353.97836-.845313*r+.53427*i,heading:n?-.264:Math.atan2(.53427,-.845313)-o.angle}}function Xa(e,t,n){let o=e%1,r=.53,i=Math.max(0,(o-r)/(1-r)),s=Math.sin(i*Math.PI),a=n*(r*.5-o+i-Math.sin(i*2*Math.PI)/(2*Math.PI)),l=t-.087-.122*s*s,u=Math.min(.83,Math.hypot(a,l)),f=Math.atan2(a,l),c=Math.acos(Math.min(1,u/.833));return[f+c,f-c,.39*s*Math.cos(i*Math.PI),-.28*Math.cos(o*2*Math.PI)]}function ja(e,t,n){let{x:o,z:r,heading:i}=ml(e,t),s=me(n,o,r);if(s===null)throw new Error("Вне рельефа сада.");let a=[o,s,r,i],l=[.935,1.008,.985,1.038][e];if(e===2){let p=[-.006+.003*Math.sin(1.63*t),.006*Math.cos(t*.73),.061*Math.sin(t*.712),l];return{origin:a,motion:p,left:[.022,-.032,0,0],right:[-.042,-.067,0,0]}}let u=e===3?1.22:1.115,f=e===0?1.134:e===1?1.279:1.341,c=(t*u/f+e*.287)%1,d=-.048-.022*Math.cos(4*Math.PI*c),m=.023*Math.sin(c*2*Math.PI),h=(e===0?.21:e===1?-.22:0)+.129*Math.sin(.94*t+e*.33);return{origin:a,motion:[d,m,h,l],left:Xa(c,.92+d,f/l),right:Xa(c+.5,.92+d,f/l)}}var Ya=`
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
`;var $a=`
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
`,Ka=Ya+`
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
}`,Za=`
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
}`;function Ja(e,t,n){let o=e.createTexture();if(!o)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,Vr,Cr),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Pe,_e,e.RGBA,e.UNSIGNED_BYTE,t.data),n&&e.texSubImage2D(e.TEXTURE_2D,0,0,_e,Vr,Cr-_e,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o}var Vo=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${Mr.join(",")});
const vec4 districtBounds=vec4(${Ro.join(",")});
const vec2 sheets=vec2(${Vr}.,${Cr}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${Pe}.,${_e}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${_e}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,Qa=Vo+`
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
`;var sr=[.157,.19,.075],Co=[.343,.415,.176],In=[.644,.561,.307],Xr=[.245,.175,.113];function Bn(e,t=!1){let n=new oe;for(let o=0;o<(e?11:5);o++){let r=o*2.39996,i=Math.cos(r),s=Math.sin(r),a=.17+.072*(o%6),l=1.04-.105*(o%5),u=(o%3===0?.034:.02)*(e?1:1.66),f=(w,E,A)=>[i*w-s*A,s*w+i*A,E],c=f(.025,-.056,-u),d=f(.025,-.056,u),m=f(a,l,0),h=N(o%7===5?In:Co,1+o%4*.105);if(!e){n.triangle(c,d,m,sr,P.blade,h);continue}let p=l*(o%3===0?.74:.55),x=.77*u,g=f(a*.35,p,x),b=f(a*.35,p,-x),y=N(h,.8);n.triangle(c,d,g,sr,P.blade,y),n.triangle(g,b,c,y,P.blade,sr),n.triangle(b,g,m,y,P.blade,h);for(let w of[-1,1]){let E=w*.238+.056*Math.sin(o*12),A=[E,-.26,0],k=[E,.27,0],M=w<0?A:k;n.triangle([M[0]+i*u,M[1]+s*u,-.04],[M[0]-i*u,M[1]-s*u,-.04],[M[0]-s*.31,M[1]+i*.24,l*(.39+.22*(o%3))],sr,P.blade,N(h,.93))}}if(t)for(let o of[-1,1]){let r=[o*.17,.07,1.12],i=[o*.22,.086,1.34];n.triangle([-.014,0,0],[.014,0,0],r,sr,P.blade,In),n.triangle([r[0]-.025,.07,1.07],[r[0]+.025,.07,1.07],i,In,P.blade),n.triangle([r[0],.05,1.08],[r[0],.1,1.08],i,In,P.blade)}return n}function es(){let e=new oe;for(let t=0;t<6;t++){let n=Math.sin(2.4*t),o=Math.cos(2.4*t),r=.56+.12*(t%4),i=[0,0,-.08],s=[.6*r*o,.6*r*n,.49],a=[r*o,r*n,.38+t*.095];for(let l of[-1,1]){let u=[s[0]+.138*n*l,s[1]-.138*o*l,.56];e.triangle(i,u,s,sr,P.blade,Co),e.triangle(u,a,s,[.323,.43,.183],P.blade,Co)}}return e}function ts(){let e=new oe,t=[.53,.357,.159],n=[-.55,0,.085],o=[-.14,0,.056],r=[.47,.05,.164];for(let i of[-1,1]){let s=[-.093,i*.236,.118+i*.044];e.triangle(n,o,s,Xr,P.matte,t),e.triangle(o,s,r,t,P.matte,N(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],Xr),e}function rs(){let e=new oe;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,Xr,P.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,Xr,P.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,Xr,P.wood,4),e}function ns(){let e=new oe,t=[.354,.274,.197],n=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,r,i,s,a])=>Array.from({length:7},(l,u)=>{let f=Math.PI*u/6;return[o,r-s*Math.cos(f),i+a*Math.sin(f)]}));for(let o=1;o<n.length;o++)for(let r=1;r<n[o].length;r++){let i=n[o-1],s=n[o];e.quad(i[r-1],s[r-1],s[r],i[r],N(t,.83+.17*Math.sin(r*1.95+o*.48)),P.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,P.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,P.wood,6),e}function os(){let e=new oe,t=[.487,.436,.371],n=(o,r)=>{let i=o%6,s=Math.PI*i/3,a=r?.331:.524;return[Math.cos(s)*a+(r?.06:0),Math.sin(s)*a,r?.159+.063*(i%3):-.16]};for(let o=0;o<6;o++){let r=n(o,!1),i=n(o+1,!1),s=n(o+1,!0),a=n(o,!0),l=N(t,.92+.09*(o%3));e.triangle(r,i,s,N(t,.48),P.matte,l),e.triangle(s,a,r,l,P.matte,N(t,.48)),e.triangle(a,s,[.06,0,.294],l)}return e}var ze=8,jr={desktop:43,compact:29};function Un(e,t,n){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n+qe.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function is(e,t,n,o,r,i=0){let s=[],a=n*ze,l=o*ze,u=r?jr.compact:jr.desktop,{data:f,shelter:c,blocked:d}=t,m=i===21?3:i===14||r?10:21;for(let h=a;h<a+ze;h++)for(let p=l;p<l+ze;p++)for(let x=0;x<m;x++){let g=H=>Un(h,p,x*16+H),b=h+g(1),y=p+g(2),w=Ar(b,y);if(w<0||d[w]||f[4*w+3]<65)continue;let E=f[w*4]/255,A=c[w]/255,k=f[4*w+1]/255,M=.51+.24*Math.sin(1.74*b-.58*y+Math.cos(y))+.15*Math.sin(3.13*y+b)+.1*Math.cos(4.7*b-2.6*y),_=g(3),S,T,D,I,C;if(_<E*(.08+1.54*M)*(1-.28*A)){let H=g(4)<.112+.44*A,W=g(5)<.084&&E>.47;S=H?"herb":W?"head":"grass",I=(.022+.267*E*(.28+.72*M)*(.27+1.08*g(6)))*(H?.45:W?1.23:1),T=H?.064+.114*g(7):.124+I*.78+g(7)*.144,D=T*(.6+.58*g(12)),C=H?12:x<3?u*(.75+.25*g(8)):x<10?13.5+7*g(8):8+6*g(8)}else if(x<7&&g(9)<A*(.64+.65*M))S=g(4)<.143?"twig":"leaf",T=S==="twig"?.12+.216*g(5):.055+.079*g(5),D=T*(.78+.21*g(6)),I=T,C=8+6*g(7);else if(x<6&&g(10)<(.104+k*.468)*(1-E*.85)*(.09+1.3*M))S="gravel",T=.023+.106*g(4)**2,D=T*(.48+.38*g(5)),I=T*(.49+.53*g(6)),C=8+5*g(7);else continue;if(C<=i)continue;let q=e.level(b,y);if(q===null||!(q>.35))continue;let F=(.76+g(0)*.435+.081*M)*(1-.21*A);s.push({kind:S,...ut([b,y,q],g(11)*Math.PI*2,[T,D,I],F),range:C})}if(i)return s;for(let[h,p,x]of e.stems){if(h<a||h>=a+ze||p<l||p>=l+ze)continue;let g=Ar(h,p),b=e.level(h,p);if(g<0||f[g*4+3]<65||d[g]&Tt||b===null||!(b>.35))continue;let y=Math.round(h*10),w=Math.round(p*10),E=Un(y,w,0)*Math.PI*2,A=3+Math.floor(Un(y,w,33)*3);for(let k=0;k<A;k++){let M=H=>Un(y,w,k*8+H),_=E+k*2.39996+M(1)*.72,S=x+.24+M(2)*.78,T=h+S*Math.cos(_),D=p+S*Math.sin(_),I=Ar(T,D),C=e.level(T,D);if(I<0||d[I]&Tt||C===null||Math.abs(C-b)>.16)continue;let q=!0;for(let H=1;H<6;H++){let W=H/6,re=h+(T-h)*W,se=p+(D-p)*W,B=e.level(re,se);if(B===null||Math.abs(B-b-(C-b)*W)>.025||d[Ar(re,se)]&Tt){q=!1;break}}if(!q)continue;let F=Math.atan2(C-b,S);s.push({kind:"root",...ut([h,p,b],_,[S,.57+M(3)*.62,.65+M(4)*.39],.91+.28*M(5),F),range:14})}}return s}var pl={post:()=>Eo(!0),postFar:()=>Eo(!1),pole:()=>Mo(!0),poleFar:()=>Mo(!1),portal:()=>Ao(!0),portalFar:()=>Ao(!1),link:ra,cable:na,grass:()=>Bn(!0),head:()=>Bn(!0,!0),meadow:()=>Bn(!1),herb:es,gravel:os,leaf:ts,twig:rs,root:ns,lamp:oa,lyceum:()=>To(!0),lyceumFar:()=>To(!1)},Nn=`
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
`,as=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${P.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${P.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,ss=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${P.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${P.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,Vn=11,No=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(Vn*16);allocated=0;cursor=0;constructor(t,n){this.gl=t;let o=t.createBuffer(),r=t.createBuffer(),i=t.createVertexArray();if(!o||!r||!i)throw t.deleteBuffer(o),t.deleteBuffer(r),t.deleteVertexArray(i),new Error("Unable to allocate square meshes");this.shape=o,this.copies=r,this.vao=i;let s=n.data;this.vertices=s.length/yt,t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW);function a(l,u,f,c=!1){t.enableVertexAttribArray(l),t.vertexAttribPointer(l,u,t.FLOAT,!1,(c?Vn:yt)*4,f*4),c&&t.vertexAttribDivisor(l,1)}a(0,3,0),a(1,3,3),a(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,r),a(3,4,0,!0),a(4,4,4,!0),a(5,3,8,!0),t.bindVertexArray(null)}emit(t,n){if(this.cursor===this.buffer.length){let i=new Float32Array(this.cursor*2);i.set(this.buffer),this.buffer=i}let o=this.buffer,r=this.cursor;o[r]=t.point[0],o[r+1]=t.point[1],o[r+2]=t.point[2],o[r+3]=t.tint,o[r+4]=Math.cos(t.yaw),o[r+5]=Math.sin(t.yaw),o[r+6]=Math.cos(t.pitch),o[r+7]=Math.sin(t.pitch),o[r+8]=t.size[0]*n,o[r+9]=t.size[1]*n,o[r+10]=t.size[2]*n,this.cursor+=Vn}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/Vn),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},Cn=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,n,o,r,i){this.gl=t,this.site={level:n.level,stems:n.stems},this.field=o,this.fixtures=r,this.compact=i}push(t,n,o=1){let r=this.streams.get(t);r||(r=new No(this.gl,pl[t]()),this.streams.set(t,r)),r.emit(n,o)}detailed(t,n,o){let r=n<o*(this.near.has(t)?1.09:.93);return r?this.near.add(t):this.near.delete(t),r}ground(t){let[n,o,r]=t.eye,i=this.compact?jr.compact:jr.desktop,[s,a,l,u]=Mr;for(let[c,d]of this.tiles)((d.u-n)**2+(d.v-o)**2>(i+16)**2||r>i+30)&&this.tiles.delete(c);if(n<s-i||o<a-i||n>s+l+i||o>a+u+i||r>i+24)return;let f=ze*.71;for(let c=Math.floor((n-i)/ze);c<=Math.floor((n+i)/ze);c++)for(let d=Math.floor((o-i)/ze);d<=Math.floor((o+i)/ze);d++){let m=(c+.5)*ze,h=(d+.5)*ze;if(m<s-f||h<a-f||m>s+l+f||h>a+u+f||(m-n)**2+(h-o)**2>(i+f)**2)continue;let p=this.site.level(m,h);if(p===null||!t.visible(m,h,p,f+2))continue;let x=c+d*1024,g=Math.hypot(m-n,h-o)-f,b=g>=21?21:g>=14?14:0,y=this.tiles.get(x);(!y||y.floor>b||y.floor<b&&g>b+ze)&&(y={u:m,v:h,floor:b,items:is(this.site,this.field,c,d,this.compact,b)},this.tiles.set(x,y));for(let w=0;w<y.items.length;w++){let E=y.items[w],A=E.point[0],k=E.point[1],M=E.point[2],_=(A-n)**2+(k-o)**2+(M-r)**2;if(_>=E.range*E.range)continue;let S=E.kind==="grass"||E.kind==="head",T=Math.sqrt(_),D=t.pixelsPerMetreAtOne*(S?E.size[2]:E.size[0])/T,I=Math.min(1,(1-T/E.range)*4.5,(D-2.25)*.5);if(I<.02||D*I<.66)continue;let C=E.kind==="root"?E.size[0]+.33:Math.max(E.size[0],E.size[1],1.4*E.size[2]);if(!t.visible(A,k,M,C))continue;let q=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*E.size[2]/10),F=S&&!this.detailed(E,T,q)?"meadow":E.kind;this.push(F,E,I)}}}cast(t=!0){let{posts:n,pole:o,portal:r,spans:i,lamp:s}=this.fixtures;this.push("poleFar",o),s&&this.push("lamp",s),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",r);for(let a of n)this.push("postFar",a);if(t)for(let a of i)for(let l of a.line)this.push("cable",l);return this.flush()}draw(t){let{posts:n,spans:o,pole:r,portal:i}=this.fixtures,[s,a,l]=t.eye,u=(h,p,x,g)=>{let[b,y,w]=h.point;if(!t.visible(b,y,w+g*.8,g))return;let E=Math.hypot(b-s,y-a,w-l);if(E>205)return;let A=Math.min(this.compact?31:48,g*t.pixelsPerMetreAtOne/10);this.push(this.detailed(h,E,A)?p:x,h)};u(r,"pole","poleFar",3.65),this.fixtures.lamp&&u(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&u(this.fixtures.opposite,"lamp","lamp",2.45);let f=this.fixtures.door,[c,d,m]=f.point;t.visible(c,d,m+7,19)&&Math.hypot(c-s,d-a)<148&&this.push(Math.hypot(c-s,d-a)<88?"lyceum":"lyceumFar",f),u(i,"portal","portalFar",3.2);for(let h of n)u(h,"post","postFar",.65);for(let h of o){let[p,x,g]=h.centre;if(!t.visible(p,x,g,2.4))continue;let b=Math.hypot(p-s,x-a,g-l);if(b>105)continue;let y=this.detailed(h,b,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let w of y?h.links:h.line)this.push(y?"link":"cable",w)}return this.ground(t),this.flush()}flush(){let t=0;for(let n of this.streams.values())t+=n.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};var us={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},it=`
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
`,Gn=`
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
`,fs=`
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
`,Oo=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,hl=Gn+`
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
}`,bl=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,Go=`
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
${fs}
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

${$a}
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
`,gl=`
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
}`,xl=`
#ifdef BAKED
${_i}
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
}`,cs=`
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
}`,yl=`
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
}`,ls={vertex:`${it+On+Gn}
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
 }`};function ds(e){let t=`#define DETAIL
#define GARDEN
`+(e?`#define COARSE
`:"");return{vertex:t+it+On+Gn+Oo+Ka,fragment:t+it+Go+Za}}function ms(e,t=!1){let n=(e?`#define DETAIL
`:"")+(t?`#define DATED
#define FIXTURE
#define BAKED
`:"");return{vertex:it+Nn+as+`
    void main(){
      prepareDetail();
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      gl_Position=clip*vec4(p-eye,1.);
    }`,fragment:n+it+Go+ss+`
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
    }`}}function ps(e,t,n=!1,o=!1,r=!1,i=!1,s=!1,a=!1){let l=s&&(e==="land"||e==="meadow"),u=(a?`#define BAKED
`:"")+(l?`#define SOBORNAYA
`:"")+(r?`#define DETAIL
`:"")+(i?`#define GARDEN
`:"")+(n?`#define DATED
`:"")+(o?`#define COARSE
`:"");if(e==="mirror")return{...ls,vertex:u+ls.vertex};let f={masonry:gl,land:xl,grove:cs,meadow:cs,water:yl,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:u+it+On+Oo+(e==="sky"?bl:hl),fragment:u+it+Go+(l?e==="land"?Qa:Vo:"")+(t&&e==="land"?`
#define SHARED_MIP
`:"")+f[e]}}function hs(e,t=!1){return{vertex:`#define DATED
`+(t?`#define BAKED
`:"")+it+On+Gn+Oo+fs+`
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
`}}var vl=["surfaceMap","reliefMap","botanyMap","gardenMap"],qo=ne.length+1;function Wo(e,t){vl.forEach((n,o)=>e.uniform1i(e.getUniformLocation(t,n),qo+o))}function bs(e,t,n,o,r){if(n.selection!==t.selection||t.year!==1911)throw new Error("Сад относится к другому выпуску.");let i=o(e.createVertexArray(),B=>e.deleteVertexArray(B));e.bindVertexArray(i);let s=(B,Q)=>{let ce=o(e.createBuffer(),fe=>e.deleteBuffer(fe));return e.bindBuffer(B,ce),e.bufferData(B,Q,e.STATIC_DRAW),ce},{mesh:a}=n;s(e.ELEMENT_ARRAY_BUFFER,a.indices);function l(B,Q,ce,fe,Se){s(e.ARRAY_BUFFER,Q),e.enableVertexAttribArray(B),e.vertexAttribPointer(B,ce,fe,Se,0,0)}l(0,a.xyz,3,e.FLOAT,!1),l(1,a.normals,4,e.BYTE,!1),l(2,a.paint,4,e.UNSIGNED_BYTE,!0),l(3,a.uv,2,e.UNSIGNED_SHORT,!0);let u=t.heights.district?a.instances.slice():a.instances,f=t.heights.district?go(structuredClone(n.draws),u,t.heights):n.draws,c=s(e.ARRAY_BUFFER,u);for(let B of[4,5])e.enableVertexAttribArray(B),e.vertexAttribDivisor(B,1);let d=o(ht(e,"garden",ds(r)),B=>e.deleteProgram(B));e.useProgram(d);let m=B=>e.getUniformLocation(d,B);Wo(e,d),e.uniform1i(m("mineralTex"),ne.indexOf("mineral")),e.uniform3fv(m("sun"),t.sun);let h=m("clip"),p=m("eye"),x=m("time"),g=B=>f.filter(Q=>Q.pass===B&&Q.actor===void 0),b=f.filter(B=>B.actor!==void 0),y=[...g("masonry"),...g("grove"),...g("meadow")],w=m("actor"),E=m("visitorOrigin"),A=m("motion"),k=m("casting"),M=m("leftLeg"),_=m("rightLeg"),S=o(e.createFramebuffer(),B=>e.deleteFramebuffer(B)),T=o(e.createTexture(),B=>e.deleteTexture(B)),D=ne.indexOf("reflection"),I=r?256:512,C=I/2;e.activeTexture(e.TEXTURE0+D),e.bindTexture(e.TEXTURE_2D,T),e.texStorage2D(e.TEXTURE_2D,1,e.R8,I,I);for(let B of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,B,e.LINEAR);for(let B of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,B,e.CLAMP_TO_EDGE);e.bindFramebuffer(e.FRAMEBUFFER,S),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,T,0);let q=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!q)throw new Error("Не удалось подготовить тени прохожих.");let F=[],H=new Float32Array(_n*4);function W(B,Q){e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,c),e.disable(e.CULL_FACE),e.useProgram(d),e.uniformMatrix4fv(h,!1,B.clip),e.uniform3fv(p,B.eye),e.uniform1f(x,Q)}function re(B){e.vertexAttribPointer(4,4,e.FLOAT,!1,32,B.offset*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,B.offset*32+16),e.drawElementsInstanced(e.TRIANGLES,B.length,e.UNSIGNED_INT,B.start*4,B.count)}function se(B,Q){e.uniform1i(w,B.actor),e.uniform4fv(E,Q.origin),e.uniform4fv(A,Q.motion),e.uniform4fv(M,Q.left),e.uniform4fv(_,Q.right),re(B)}return{shadows(B,Q){F.length=0,H.fill(-1e4);for(let ce of b){let fe=ce.actor,Se=ja(fe,Q,t.heights),[Ke,bt,Ee]=Se.origin,je=Math.hypot(B.eye[0]-Ke,B.eye[2]-Ee);je>92||je<.38||!Ct([Ke-1,bt-.2,Ee-4.1,Ke+1,bt+2,Ee+.8],B)||(H.set([Ke,Ee,.5*(fe%2),.5*(fe>>1)],fe*4),F.push({draw:ce,pose:Se}))}if(!F.length)return 0;W(B,Q),e.uniform1i(k,1),e.bindFramebuffer(e.FRAMEBUFFER,S),e.disable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.clearColor(0,0,0,0);for(let{draw:ce,pose:fe}of F){let Se=ce.actor;e.viewport(C*(Se%2),C*(Se>>1),C,C),se(ce,fe)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),F.length},land(B,Q){e.uniform4fv(B,H),e.uniform1i(Q,D),e.activeTexture(e.TEXTURE0+D),e.bindTexture(e.TEXTURE_2D,T)},render(B,Q){W(B,Q),e.uniform1i(k,0);for(let{draw:fe,pose:Se}of F)se(fe,Se);let ce=F.length;for(let fe of y)Ct(fe.box,B)&&(fe.fade&&Vt(fe.box,B.eye)>fe.fade*fe.fade||(re(fe),ce++));return ce}}}function gs(e,t,n,o,r){let i=ht(e,"тени на площади",{vertex:`precision highp float;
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
     void main(){colour=vec4(0.,0.,0.,.16);}`}),s=e.createFramebuffer();try{if(!s)throw new Error("Не хватило памяти для освещения.");if(e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить тени на площади.");e.viewport(0,0,o.width,o.height),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.colorMask(!1,!1,!1,!0),e.useProgram(i),e.uniform3fv(e.getUniformLocation(i,"sun"),t.sun),e.uniform4fv(e.getUniformLocation(i,"lightRect"),t.lightRect),r.cast(!1)}finally{e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(s),e.useProgram(null),e.deleteProgram(i)}e.activeTexture(e.TEXTURE0+ne.indexOf("landlight")),e.bindTexture(e.TEXTURE_2D,n),e.generateMipmap(e.TEXTURE_2D)}function wl(e,t,n){let o=n>>1,r=(o+1)%3,i=(o+2)%3,s=e.box;return(n%2?t[o]-s[o]:s[o+3]-t[o])>=Math.max(.09,s[r]-t[r],t[r]-s[r+3],s[i]-t[i],t[i]-s[i+3])}function xs(e,t,n,o,r,i){let s=t.probe;if(!s)return;let a=r?128:192,l=r?1536:2048,u=e.createFramebuffer(),f=e.createRenderbuffer(),c=[];function d(p){let x=ht(e,p?"солнечный свет":"отражения",hs(p,Ie(t.year)));c.push(x),e.useProgram(x);let g=b=>e.getUniformLocation(x,b);for(let b of["herbs","grove","cover"]){let y=ne.indexOf(b);e.activeTexture(e.TEXTURE0+y),e.bindTexture(e.TEXTURE_2D,n[y]),e.uniform1i(g(`${b}Tex`),y)}return e.uniform3fv(g("sun"),t.sun),e.uniform4fv(g("covering"),o),g}function m(){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось построить карту освещения.")}let h=t.draws.filter(p=>p.pass==="masonry"||p.pass==="land"||p.pass==="grove");try{if(!u||!f)throw new Error("Не хватило памяти для освещения.");e.bindFramebuffer(e.FRAMEBUFFER,u),d(!0);let p=e.TEXTURE_2D,x=n[ne.indexOf("walls")];e.activeTexture(e.TEXTURE0+ne.indexOf("walls")),e.bindTexture(p,x),e.texStorage2D(p,1,e.DEPTH_COMPONENT24,l,l),e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(let k of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(p,k,e.CLAMP_TO_EDGE);for(let k of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(p,k,e.LINEAR);e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,p,x,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),m(),e.viewport(0,0,l,l),e.clear(e.DEPTH_BUFFER_BIT);for(let k of h){let M=k.box;if(t.heights.district){if(k.pass==="land")continue;let[_,S,T,D]=t.bounds;if(M[3]<_-86||M[0]>T+86||M[5]<S-86||M[2]>D+86)continue}else if(M[3]<557||M[0]>1016||M[5]<0||M[2]>610)continue;i(k)}let g=d(!1);e.uniform3fv(g("eye"),s);let b=g("face"),y=g("terrain"),w=e.TEXTURE_CUBE_MAP,E=n[ne.indexOf("reflection")];e.activeTexture(e.TEXTURE0+ne.indexOf("reflection")),e.bindTexture(w,E),e.texStorage2D(w,1+Math.floor(Math.log2(a)),e.RGBA8,a,a),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let k of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(w,k,e.CLAMP_TO_EDGE);e.bindRenderbuffer(e.RENDERBUFFER,f),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,a,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,f),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.readBuffer(e.COLOR_ATTACHMENT0),e.viewport(0,0,a,a);let A=h.filter(k=>!k.omitFromProbe&&Vt(k.box,s)<240**2);for(let k=0;k<6;k++){e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,E,0),m(),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(b,k);for(let M of A)wl(M,s,k)&&(e.uniform1i(y,+(M.pass==="land")),i(M))}e.bindFramebuffer(e.FRAMEBUFFER,null),e.generateMipmap(w)}finally{e.useProgram(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.deleteFramebuffer(u),e.deleteRenderbuffer(f);for(let p of c)e.deleteProgram(p)}}function Ho(e){let t=null,n=0;function o(){t&&e.deleteSync(t),t=null}function r(){if(o(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!t)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function i(){if(!t)return!0;let a=e.clientWaitSync(t,0,0);if(a===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(o(),a!==e.ALREADY_SIGNALED&&a!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}async function s(a){let l=t;for(;t===l&&!i();)await Gt(a),a.throwIfAborted()}return{mark:r,clear:o,available:i,waitForFrame:s}}var qn=class{#e=0;#t=0;#r=0;#n=0;#o=0;#i=0;get factor(){return[1,.875,.75,.65625,.5625][this.#e]}reset(){this.#n=this.#t=this.#r=this.#i=0}frame(t,n){let o=1e3/n,r=t-this.#n;if((o!==this.#o||r<=0||r>500)&&this.reset(),this.#o=o,this.#n&&(this.#r+=Math.min(r,4*o),++this.#t>=Math.ceil(n*.65))){let i=this.#r/this.#t/o;i>1.31&&(this.#e=Math.min(4,this.#e+1)),this.#i=i<1.09?this.#i+1:0,this.#i>=6&&(this.#e=Math.max(0,this.#e-1),this.#i=0),this.#t=this.#r=0}this.#n=t}};function ys(e,{instances:t,indices:n,xyz:o,normals:r}){let i=[];if(![0,0,0,0,1,1,1].every((a,l)=>t[l]===a))return i;let s=e.barriers.flatMap(a=>"points"in a&&(a.id===e.place?.landmark?.id||a.id===e.place?.belfry?.id)?[a.points]:[]);for(let a of e.draws){if(a.cull!=="back")continue;let[l,u,f,c,d,m]=a.box;if(!(d-u<8||Math.hypot(c-l,m-f)<12||!s.some(h=>Be(h,(l+c)/2,(f+m)/2,!0)>0)))for(let h=a.start;h+6<=a.start+a.length;h+=3){let p=3*n[h],x=3*n[h+1],g=o[p],b=o[p+2],y=o[p+1],w=o[x],E=o[x+2],A=o[x+1];if(y-A<8)continue;let k=Math.hypot(w-g,E-b);if(k<12)continue;let M=(D,I,C,q)=>{let F=n[h+D];return r[4*F+3]===1&&o[3*F]===I&&o[3*F+1]===C&&o[3*F+2]===q};if(!M(0,g,y,b)||!M(1,w,A,E)||!M(2,g,A,b)||!M(3,w,A,E)||!M(4,g,y,b)||!M(5,w,y,E))continue;let _=.1,S=(w-g)*_/k,T=(E-b)*_/k;i.push([g+S,b+T,w-S,E-T,A+_,y-_])}}return i}function vs(e,t,n){return n.length?t.concat(n.filter(([o,r,i,s])=>(e[0]-o)*(s-r)>(e[2]-r)*(i-o))):t}var Tl={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function Ts(e){let t={...Tl};matchMedia("(pointer:coarse)").matches&&(t.powerPreference="low-power"),navigator.vendor?.startsWith("Apple")&&(t.preserveDrawingBuffer=!0);let n=e.getContext("webgl2",t);if(!n)throw new le("WEBGL2","capabilities");if(n.getParameter(n.MAX_TEXTURE_SIZE)<4096)throw new le("TEXTURE_LIMIT","capabilities",{},`Для прогулки нужны текстуры ${4096} × ${4096}. Попробуйте другое устройство.`);let o=n.getExtension("WEBGL_debug_renderer_info"),r=!!(o&&/swiftshader|llvmpipe|software rasterizer/i.test(n.getParameter(o.UNMASKED_RENDERER_WEBGL))),i=n.getExtension("WEBGL_multi_draw"),s=r?null:n.getExtension("EXT_texture_filter_anisotropic"),a=s&&{name:s.TEXTURE_MAX_ANISOTROPY_EXT,value:Math.min(4,n.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT))};return{canvas:e,gl:n,slow:r,multi:i,aniso:a}}function ws(e){let[t,n,o,r,i]=e;return[t-o/2,n-o/2,1/(r*o),1/(i*o)]}function Es(e,t,n=new Map,o){let{gl:r,canvas:i,slow:s,multi:a,aniso:l}=e,{mesh:u,images:f,scene:c,square:d}=t,m=!!c.probe,h=m&&Ie(c.year),p=matchMedia("(pointer:coarse)").matches,x=[],g=Ho(r);x.push(g.clear);function b(){for(let F of x.splice(0).reverse())F()}function y(F,H,W=x){if(!F)throw new Error("Не хватило графической памяти для квартала.");return W.push(()=>H(F)),F}function w(F,H){let W=y(r.createBuffer(),re=>r.deleteBuffer(re));return r.bindBuffer(F,W),r.bufferData(F,H,r.STATIC_DRAW),W}try{let H=function(v,L,U,G,j){w(r.ARRAY_BUFFER,L),r.enableVertexAttribArray(v),r.vertexAttribPointer(v,U,G,j,0,0)},Q=function(v){if(v.offset!==B){B=v.offset;for(let L=0;L<re;L++)r.vertexAttribPointer(L+4,4,r.FLOAT,!1,se,B*se+L*16)}},ce=function(v){Q(v),r.drawElementsInstanced(r.TRIANGLES,v.length,r.UNSIGNED_INT,4*v.start,v.count)},bt=function(v,L){let U=v[L],G=L+1;if(a){for(;G<v.length&&v[G].offset===U.offset&&v[G].cull===U.cull;)G++;if(G>L+1){Q(U);for(let j=L;j<G;j++){let Y=v[j];fe[j-L]=Y.length,Se[j-L]=4*Y.start,Ke[j-L]=Y.count}return a.multiDrawElementsInstancedWEBGL(r.TRIANGLES,fe,0,r.UNSIGNED_INT,Se,0,Ke,0,G-L),G}}return ce(U),G},Me=function(v){if(!Ce)return;let L=Y=>r.getUniformLocation(v,Y);r.useProgram(v),r.uniform3fv(L("sun"),c.sun),r.uniform4fv(L("lightRect"),c.lightRect),r.uniform1i(L("landlightTex"),ne.indexOf("landlight")),r.uniform1i(L("wallsTex"),ne.indexOf("walls"));let U=L("eye"),G=L("clip"),j=[0,0,0,0,0,0];return Y=>(r.useProgram(v),r.disable(r.CULL_FACE),r.uniform3fv(U,Y.eye),r.uniformMatrix4fv(G,!1,Y.clip),Ce.draw({eye:[Y.eye[0],-Y.eye[2],Y.eye[1]],pixelsPerMetreAtOne:r.drawingBufferHeight/(2*tr),visible(ue,Z,J,te){return j[0]=ue-te,j[1]=J-te,j[2]=-Z-te,j[3]=ue+te,j[4]=J+te,j[5]=-Z+te,Ct(j,Y)}}))},lr=function(v,L,U){let G=Z=>r.deleteProgram(Z),j=(Z,J)=>{if(!U)return()=>y(ht(r,Z,J),G);let te=y(r.createProgram(),G,U);return Uo(r,te,Z,J)},Y=["mirror",...mr].map(Z=>({pass:Z,ready:j(Z,ps(Z,s,m,p,v,L,!!Rt,h))})),ue=Ce&&j("square",ms(v,m));return()=>({steps:Y.map(({pass:J,ready:te})=>{let X=te(),ee=Qe=>r.getUniformLocation(X,Qe);return r.useProgram(X),ne.forEach((Qe,pe)=>{r.uniform1i(ee(`${Qe}Tex`),pe)}),r.uniform1i(ee("mirrorTex"),ne.length),Rt&&r.uniform1i(ee("squareMap"),ne.length),v&&Wo(r,X),r.uniform3fv(ee("sun"),c.sun),r.uniform4fv(ee("lightRect"),c.lightRect),r.uniform4fv(ee("covering"),ws(c.cover)),{pass:J,program:X,hasMirror:ee("hasMirror"),clip:ee("clip"),eye:ee("eye"),forward:ee("forwardAxis"),up:ee("upAxis"),right:ee("rightAxis"),time:ee("time"),soot:ee("soot"),regions:ee("visitorTile[0]"),silhouettes:ee("silhouettes")}}),drawSquare:ue&&Me(ue())})},Je=function(v,L){let U=v.maps.map((Y,ue)=>{let Z=ue===v.maps.length-1,J=Z?ne.indexOf("clouds"):qo+ue,te=y(r.createTexture(),ee=>r.deleteTexture(ee),L);r.activeTexture(r.TEXTURE0+J);let X=r.TEXTURE_2D;return r.bindTexture(X,te),r.texImage2D(X,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,Y),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(X,r.TEXTURE_WRAP_S,Z?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(X,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.generateMipmap(X),l&&ue<2&&r.texParameterf(X,l.name,l.value),{unit:J,texture:te}}),G=v.garden,j=lr(!0,!!G,L);return()=>{let Y=G&&bs(r,c,G,y,p),ue=G?.skip,Z=ue?c.draws.filter(J=>!ue.has(J.offset)||J.pass!=="masonry"&&J.pass!=="grove"):c.draws;return{textures:U,draws:Z,drawGarden:Y,post:Wa(r,y,p),...j()}}},Ne=function(){Ze=!1,Ye=void 0,r.bindFramebuffer(r.FRAMEBUFFER,null);for(let v of x.splice(Wt).reverse())v();r.getError()},Ht=function(v){let L=v();St(),Ye=L,Ze=!0},St=function(){r.finish();let v=r.getError();if(v!==r.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${v}.`)},fr=function(v,L){let U=Gi(v,i.width/i.height),G=Ze?Ye:void 0,j=G?.steps??$r,Y=G?.post.prepare()??null,ue=qi(G?.draws??c.draws,U,vs(U.eye,Xt,Kr)),Z=ue.mirror.length>0;r.disable(r.CULL_FACE);let J=!1;for(let[X,ee]of Ee.entries())r.activeTexture(r.TEXTURE0+X),r.bindTexture(m&&ne[X]==="reflection"?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,ee);r.activeTexture(r.TEXTURE0+ne.length),r.bindTexture(r.TEXTURE_2D,Le),G?.textures.forEach(({texture:X,unit:ee})=>{r.activeTexture(r.TEXTURE0+ee),r.bindTexture(r.TEXTURE_2D,X)});let te=G?.drawGarden?.shadows(U,L)??0;r.bindVertexArray(F),r.bindBuffer(r.ARRAY_BUFFER,W),B=-1;for(let X of j){X.pass==="mirror"&&Z&&(r.bindFramebuffer(r.FRAMEBUFFER,je),r.viewport(0,0,Nt.width,Nt.height),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT)),X.pass===mr[0]&&(r.bindFramebuffer(r.FRAMEBUFFER,Y),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT));let ee=ue[X.pass];if(!ee.length)continue;Rt&&(X.pass==="land"||X.pass==="meadow"||X.pass==="water")&&(r.activeTexture(r.TEXTURE0+ne.length),r.bindTexture(r.TEXTURE_2D,X.pass==="water"?Le:Rt)),r.useProgram(X.program),X.pass==="land"&&G?.drawGarden?.land(X.regions,X.silhouettes),X.hasMirror&&r.uniform1i(X.hasMirror,Number(Z)),r.uniform3fv(X.eye,U.eye),r.uniformMatrix4fv(X.clip,!1,U.clip),r.uniform3fv(X.forward,U.forward),r.uniform3fv(X.up,U.up),r.uniform3fv(X.right,U.right),r.uniform1f(X.time,L);let Qe=-1;for(let pe=0;pe<ee.length;){let at=ee[pe];X.soot&&Qe!==(at.soot??0)&&(Qe=at.soot??0,r.uniform1f(X.soot,Qe));let gt=at.cull==="back";J!==gt&&(gt?r.enable(r.CULL_FACE):r.disable(r.CULL_FACE),J=gt),pe=bt(ee,pe),te++}}return G?.drawGarden&&(te+=G.drawGarden.render(U,L)),te+=(G?.drawSquare??ge)?.(U)??0,G&&(G.post.draw(U,c.sun),te++),g.mark(),te};var E=H,A=Q,k=ce,M=bt,_=Me,S=lr,T=Je,D=Ne,I=Ht,C=St,q=fr;let F=y(r.createVertexArray(),v=>r.deleteVertexArray(v));r.bindVertexArray(F),w(r.ELEMENT_ARRAY_BUFFER,u.indices),H(0,u.xyz,3,r.FLOAT,!1),H(1,u.normals,4,r.BYTE,!1),H(2,u.paint,4,r.UNSIGNED_BYTE,!0),H(3,u.uv,2,r.UNSIGNED_SHORT,!0);let W=w(r.ARRAY_BUFFER,u.instances),re=m&&!h?4:2,se=re*16,B=-1;for(let v=4;v<4+re;v++)r.enableVertexAttribArray(v),r.vertexAttribDivisor(v,1);r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1);let fe=new Int32Array(c.draws.length),Se=new Int32Array(c.draws.length),Ke=new Int32Array(c.draws.length),Ee=ne.map((v,L)=>{let U=us[v],G=!Lt(v),j=G?n.get(v):void 0,Y=j?.texture??r.createTexture();if(!Y)throw new Error("Не хватило памяти для материалов квартала.");let ue=j??{texture:Y,users:0};if(G&&!j&&n.set(v,ue),ue.users++,x.push(()=>{--ue.users===0&&(G&&n.delete(v),r.deleteTexture(Y))}),j||m&&(v==="reflection"||v==="walls"))return Y;let Z=f[v];if(!Z)throw new Error("Пропущен материал квартала.");let J=r.TEXTURE_2D;return r.activeTexture(r.TEXTURE0+L),r.bindTexture(J,Y),v==="walls"?r.texImage2D(J,0,r.RG8,r.RG,r.UNSIGNED_BYTE,Z):r.texImage2D(J,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,Z),r.texParameteri(J,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(J,r.TEXTURE_MIN_FILTER,U.mips?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(J,r.TEXTURE_WRAP_S,U.repeat||v==="clouds"||v==="reflection"?r.REPEAT:r.CLAMP_TO_EDGE),r.texParameteri(J,r.TEXTURE_WRAP_T,U.repeat?r.REPEAT:r.CLAMP_TO_EDGE),U.mips&&!(d&&v==="landlight")&&r.generateMipmap(J),l&&(v==="soil"||v==="grass")&&r.texParameterf(J,l.name,l.value),Y}),je=y(r.createFramebuffer(),v=>r.deleteFramebuffer(v)),Le=y(r.createTexture(),v=>r.deleteTexture(v)),cr=y(r.createRenderbuffer(),v=>r.deleteRenderbuffer(v));r.bindFramebuffer(r.FRAMEBUFFER,je),r.activeTexture(r.TEXTURE0+ne.length),r.bindTexture(r.TEXTURE_2D,Le),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,Nt.width,Nt.height);for(let v of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,v,r.CLAMP_TO_EDGE);for(let v of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,v,r.LINEAR);if(r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Le,0),r.bindRenderbuffer(r.RENDERBUFFER,cr),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,Nt.width,Nt.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,cr),r.bindRenderbuffer(r.RENDERBUFFER,null),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");r.bindFramebuffer(r.FRAMEBUFFER,null);let Rt=d&&y(Ja(r,d.field,c.paving),v=>r.deleteTexture(v)),Ce=d&&y(new Cn(r,d.terrain,d.field,d.fixtures,p),v=>v.dispose()),{steps:$r,drawSquare:ge}=lr(!1,!1)();Ce&&gs(r,c,Ee[ne.indexOf("landlight")],f.landlight,Ce);let Wt=x.length,Ye,Ze=!1;async function ur(v,L){if(Ye)return;let U=[];try{let G=Je(v,L?U:void 0);if(L){let j=Ho(r);try{j.mark(),await j.waitForFrame(L),L.throwIfAborted()}finally{j.clear()}x.push(...U),U.length=0}Ht(G)}catch(G){throw L?.aborted||Ne(),G}finally{for(let G of U.reverse())G()}}r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.disable(r.CULL_FACE),r.cullFace(r.BACK),r.frontFace(r.CCW),r.disable(r.BLEND),r.clearColor(0,0,0,0),m&&(r.bindVertexArray(F),r.bindBuffer(r.ARRAY_BUFFER,W),xs(r,c,Ee,ws(c.cover),p,ce));let Xt=c.barriers.flatMap(v=>"points"in v&&v.opaque?v.opaque:[]),Kr=d?ys(c,u):[];return o&&Ht(Je(o)),{render:fr,dispose:b,finish:St,available:g.available,waitForFrame:g.waitForFrame,install:ur,detailed:()=>!!Ye,discardDetail:Ne,setQuality(v){Ze=v&&!!Ye}}}catch(F){throw b(),F}}function jo(e){e.draw.dispose(),e.cover.close()}function At(e,t){let n=Xi(e,t);if(n.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:n.world,message:n.kind==="moved"?Va(n.reason,n.world):""}}function El(e,t,n,o,r){if(n&&n.world!==o.world)return{...At(e,n),restored:!0};let i=At(e,pn(r)).world;if(n){if(gn(n,i))return{world:new Dr(e,{...n,deck:n.support===$t}),message:"",restored:!0};if(t?.previous){let{heights:s,bounds:a,barriers:l}=t.previous;if(gn(n,{year:e.year,ground:new Et(s,a,l)}))return{...At(e,n),restored:!0}}if(t&&gn(n,{year:e.year,ground:new Et(e.heights,e.bounds,t.surveyed)}))return{...At(e,n),restored:!0}}return{world:i,message:n?"Сохранённая позиция недоступна. Вы у начала маршрута.":"",restored:!1}}function Ms(e,t){let n=new Map,o=new Pn,{canvas:r,slow:i}=e;async function s(a,l,u,f){let c=await Ua(t,a,l,u,m=>n.has(m),o),d;try{l.throwIfAborted();let{world:m,message:h,restored:p}=f(c.scene,c.square);u(87);try{d=Es(e,c,n)}catch(x){throw Oe(x,"RENDER","gpu")}return{visit:{world:m,draw:d,scene:c.scene,cover:Ia(c),slow:i},message:h,restored:p}}catch(m){d?.dispose();for(let h of Object.values(c.images))h.close();throw m}}return{initial(a,l,u){return s(a?.year??xt,l,u,(f,c)=>El(f,c,a,t,r.clientWidth/r.clientHeight))},change(a,l,u,f){return s(a,u,f,c=>At(c,l))}}}var As=["ultra-surface.webp","ultra-nrm.webp"],ks=["ultra-botany.webp","ultra-light.webp"],Rs="ultra-garden.bin.gz",Yo="garden.mp3",Sm=[...As,...ks,"ultra-sky.webp",Rs,Yo];function Ml(e){z(e.byteLength>=24,"длина файла сада");let t=4+new DataView(e).getUint32(0,!0);z(t>4&&t<256*1024&&t+16<e.byteLength,"таблица сада");let n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t-4)));z(n&&Array.isArray(n.skip)&&n.skip.length<=128&&n.skip.every(i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0)&&typeof n.selection=="string"&&/^[a-f0-9]{64}$/.test(n.selection)&&Array.isArray(n.draws)&&n.draws.length>0&&n.draws.length<=2048&&n.draws.every(i=>jt(i)&&(!("actor"in i)||typeof i.actor=="number"&&Number.isInteger(i.actor)&&i.actor>=0&&i.actor<_n&&i.count===1)&&(!("fade"in i)||typeof i.fade=="number"&&i.fade>=1&&i.fade<=54)),"группы сада");let o=e.slice(t);return{mesh:Yt(o,{draws:n.draws,byteLength:o.byteLength}),skip:new Set(n.skip),draws:n.draws,selection:n.selection}}async function Wn(e,t){let n=V[e],o=await Ln(e,n.sha256,n.bytes,t);return ft(o,n,e)}async function Ss(e,t){let n=new AbortController,o=AbortSignal.any([t,n.signal]),r=[],i=[...As,...e===1911?ks:[],"ultra-sky.webp"];async function s(u,f){let c=new Blob([await Wn(u,o)],{type:"image/webp"}),d=await createImageBitmap(c,{premultiplyAlpha:u==="ultra-botany.webp"?"premultiply":"none",colorSpaceConversion:"none"}),m=u==="ultra-sky.webp";if(o.aborted||d.width!==(m?4096:2048)||d.height!==(m?1024:2048))throw d.close(),o.throwIfAborted(),new Error("Неверный размер карты детализации.");r[f]=d}let a={maps:r};async function l(){if(e===1911){let u=await Wn(Rs,o),f=await or(u,12*1024*1024);o.throwIfAborted(),a.garden=Ml(f)}}try{return await Promise.all([...i.map(s),l()]),o.throwIfAborted(),a}catch(u){throw n.abort(),r.forEach(f=>f.close()),u}}var Ps="yaroslavl-walk.graphics.v1";function Al(){let e=new URLSearchParams(location.search).get("quality");if(e==="ultra"||e==="standard")return e==="ultra";try{let t=localStorage.getItem(Ps);if(t)return t==="ultra"}catch{}return!1}function Ls(e,t){let n=Al(),o=!1,r=null;function i(){e.setAttribute("aria-pressed",String(o)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем детальные материалы…":o?"Вернуть обычную графику (U)":"Включить улучшенную графику (U)"}function s(){r?.controller.abort(),r?.frameSettled?.(),r=null,i()}function a(c,d){c.draw.setQuality(d),t.paint(c)}function l(c){o=n=!1;try{c.draw.detailed()&&c.draw.discardDetail(),a(c,!1),c.draw.finish(),t.report("Не удалось включить «Ультра». Обычная графика доступна.")}catch(d){t.failed(d)}i()}async function u(c=t.current(),d=!1){if(s(),!c||!n&&!c.draw.detailed())return;let m={controller:new AbortController};try{if(n&&!c.draw.detailed()){r=m,i();let x=AbortSignal.any([m.controller.signal,AbortSignal.timeout(45e3)]),g=d?new Promise(y=>{m.frameSettled=y}):void 0,b=await Ss(c.world.year,x).finally(()=>g);try{if(d&&await Gt(x),x.throwIfAborted(),t.current()?.draw!==c.draw)return;await c.draw.install(b,d?x:void 0)}finally{b.maps.forEach(y=>y.close())}}let h=t.current();if(m.controller.signal.aborted||!h||h.draw!==c.draw)return;let p=n;if(a(h,p),d&&(m.confirming=!0,await h.draw.waitForFrame(m.controller.signal)),m.controller.signal.aborted||t.current()?.draw!==c.draw)return;h.draw.finish(),o=p}catch{let h=t.current();!m.controller.signal.aborted&&h&&h.draw===c.draw&&l(h)}finally{r===m&&(r=null),i()}}function f(){if(t.current()){n=!n;try{localStorage.setItem(Ps,n?"ultra":"standard")}catch{}u()}}return e.addEventListener("click",f),{toggle:f,active:()=>o,confirming:()=>!!r?.confirming,recover(c){return!o&&!r?.confirming||!c.draw.detailed()||t.current()?.draw!==c.draw?!1:(s(),o=n=!1,c.draw.discardDetail(),i(),t.report("Не хватило ресурсов для «Ультра». Прогулка продолжится с обычной графикой."),!0)},reset(c=!1){s(),c&&(n=!1),o=!1,i()},prepare(c){n&&u(c,!0)},enter(){if(r?.frameSettled){r.frameSettled(),r.frameSettled=void 0;return}s(),o=!1,i(),n&&u()}}}var Yr=[[775,379],[765,378],[766,366],[753.45,359.15]];var Fs=32,qt=128;function Hn(e){let t=1-e,n=o=>t*t*t*Yr[0][o]+3*t*t*e*Yr[1][o]+3*t*e*e*Yr[2][o]+e*e*e*Yr[3][o];return{x:n(0),z:n(1)}}var kt=[0];for(let e=1;e<=qt;e++){let t=Hn((e-1)/qt),n=Hn(e/qt);kt.push(kt[e-1]+Math.hypot(t.x-n.x,t.z-n.z))}var Rl=kt[qt];function Sl(e,t,n){let o=Math.max(0,Math.min(1,(e-t)/(n-t)));return o*o*(3-2*o)}function Pl(e){let o=Math.max(0,Math.min(21.6,e-.7)),r=21.6-1.4,i=o<1.4?o*o/(2*1.4):o>r?r-(21.6-o)**2/(2*1.4):o-1.4*.5;return Rl*i/r}function $o(e){let t=Pl(e),n=1;for(;n<qt&&kt[n]<t;)n++;let o=(t-kt[n-1])/(kt[n]-kt[n-1]),r=(a,l)=>Sl(e,a,l),i=-52-47*r(.45,4.72)+50*r(4.72,9.3)+13*r(9.3,13.2)-18*r(13.2,21.8)-151*r(23.1,31.25),s=8.5+5*r(.25,2.1)-23*r(2.1,5.1)+24*r(5.1,9.8)-5*r(9.8,13.4)+27*r(13.4,22.7)-35*r(23,28.5);return{...Hn((n-1+o)/qt),yaw:Math.atan2(Math.sin(i*Te),Math.cos(i*Te)),pitch:s*Te}}var Xn=class{#e=0;advance(t,n){let o=Math.max(0,Math.min(n,xo));if(!o)return!0;this.#e=Math.min(Fs,this.#e+o);let r=$o(this.#e),i=t.pose,s=(r.x-i.x)/(o*hn),a=(r.z-i.z)/(o*hn),l=Math.cos(i.yaw),u=Math.sin(i.yaw);t.step({side:s*l+a*u,straight:s*u-a*l,turn:0,tilt:0},o),t.look(r.yaw-i.yaw,r.pitch-i.pitch);let f=t.pose;return Math.hypot(f.x-r.x,f.z-r.z)<.025&&this.#e<Fs}},Ll=kt.map((e,t)=>Hn(t/qt));function zs(e,t){return Ll.some(n=>(n.x-e)**2+(n.z-t)**2<.46)}var Ds=32,_s={walk:.755,run:1.45};function Fl(e,t){if(t.duration<37.95||t.duration>38.1)throw new Error("Неверная длина звуковой дорожки.");let n=e.createGain();n.gain.value=0,n.connect(e.destination);let o=e.createBufferSource();o.buffer=t,o.loop=!0,o.loopEnd=Ds,o.connect(n),o.start();let r=0;return{active(i,s=e.currentTime){n.gain.cancelScheduledValues(s),n.gain.setTargetAtTime(i?.82:0,s,i?.12:.025)},footstep(i,s=e.currentTime){let a=e.createBufferSource(),l=e.createBiquadFilter(),u=e.createGain(),f=e.createStereoPanner(),c=(r*7+1)%11;a.buffer=t,a.playbackRate.value=.93+.121*(r*23%17)/17,f.pan.value=r%2?.115:-.115,l.type="lowpass",l.frequency.value=i?1260:8900,l.Q.value=.36,u.gain.value=(i?.235:.39)*(.87+r*5%9*.026),a.connect(l).connect(f).connect(u).connect(n),a.start(s,Ds+.5+c*.5,.435),r++}}}function zl(e,t,n){let{x:o,z:r}=t.world.pose;if(n&&t.world.year===1911&&zs(o,r))return!1;let[i,s,a]=t.scene.cover;e.drawImage(t.cover,Math.round((o-i)/a),Math.round((r-s)/a),1,1,0,0,1,1);let[l,u]=e.getImageData(0,0,1,1).data;return u>l+2}function Is(e,t){let n,o,r,i=null,s=!1,a=!1,l=0;function u(){e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-busy",String(!!r)),e.title=r?"Загружаем звуки сада…":a?"Выключить звук (V)":"Включить звуки прогулки (V)",o?.active(a&&s)}async function f(){if(r||a){r?.abort(),r=void 0,a=!1,u();return}let c=new AbortController;r=c,u();try{if(n??=new AudioContext,await n.resume(),c.signal.throwIfAborted(),!o){let d=AbortSignal.any([c.signal,AbortSignal.timeout(3e4)]),m=await Wn(Yo,d),h=await n.decodeAudioData(m);d.throwIfAborted();let p=document.createElement("canvas");p.width=p.height=1,i=p.getContext("2d",{willReadFrequently:!0}),o=Fl(n,h)}a=!0}catch{c.signal.aborted||t("Звук недоступен. Прогулку можно продолжить без звука.")}finally{r===c&&(r=void 0,u())}}return e.addEventListener("click",()=>{f()}),{toggle:f,play(c){s=c,l=0,o?.active(s&&a)},walk(c,d,m,h){!a||!s||!o||d<=0||d>_s[m]||(l+=d/_s[m],!(l<1)&&(l-=1,o.footstep(!!i&&zl(i,c,h))))}}}var Bs=45e3,Us="#lyceum-1911",Vs="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function Ve(e,t){e.textContent!==t&&(e.textContent=t),e.hidden=t.length===0}function Dl(e,t,n,o){let r=e.clientWidth||1,i=e.clientHeight||1,s=matchMedia("(pointer:coarse)").matches,a=t?n?512*288:s?1280*720:1920*1080:n||s?1920*1080:2880*1620,l=Math.min(4096/Math.max(r,i),Math.sqrt(a/(r*i)),Math.max(1,devicePixelRatio)*(t?1:1.55)),u=Math.max(1,Math.round(r*l*o)),f=Math.max(1,Math.round(i*l*o));e.width!==u&&(e.width=u),e.height!==f&&(e.height=f)}function Cs(){let e=Qo("yaroslavl-walk"),t=!1,n="capabilities",o=O("#view"),r=O("#details"),i=O("#progress"),s=O("#begin"),a=O("#screen"),l=O("#hint"),u=O("#notice"),f=O("#needle"),c=O("#menu"),d=O("#top"),m=O("#commands"),h=O("#walk"),p=O("#retry"),x=O("#feedback"),g=O("#again"),b=null,y,w,E,A=!1,k=!0,M=!1,_=0,S=0,T="loading",D=0,I=0,C=0,q=-1e4,F=0,H=!1,W=!1,re=!1,se=null,B="",Q=!1,ce=new qn,fe=matchMedia("(pointer:coarse)"),Se=0,Ke=matchMedia("(prefers-reduced-motion: reduce)"),bt=O("#tour"),Ee,je=Is(O("#sound"),Me),Le=Ls(O("#quality"),{current:()=>b?.current,paint:v=>Je(v,H&&T==="walking"),failed:Ne,report:Me});function cr(v){bt.hidden=v!==1911,Ee=void 0,Le.enter()}function Rt(){return T==="walking"&&!r.open&&!ge.dialog.open&&b?b.current.world:null}function Ce(){!b||!w||(w.save(b.current.world)||Ve(O("#storage"),Vs),M=!1,_=performance.now())}function Me(v,L){clearTimeout(S),E=L,g.hidden=!L,O("#feedback-check").hidden=!L,x.hidden=!v,O("#message").textContent=v,v&&!L&&(S=window.setTimeout(()=>Me(""),7600))}function lr(){je.play(!1),Ye.clear(),cancelAnimationFrame(D),D=0,Ve(l,""),Ve(u,""),T==="walking"&&Ce(),Me("")}function $r(){if(b){if(T!=="walking"){ge.menu.focus({preventScroll:!0});return}je.play(!0),o.focus({preventScroll:!0}),I=performance.now(),ce.reset(),Se=0,q=-1e4,re=H,W=!1,H=!1,Ve(u,b.current.world.notice),D=requestAnimationFrame(Ht)}}let ge=Na({available:()=>!!b&&!r.open,freeze:lr,select(v){b&&b.pending!==v&&(ge.progress(v),b.select(v))},cancel:()=>b?.cancel(),resume:$r});function Wt(v){Ve(l,v),F=performance.now()+4900}let Ye=Ji(o,O("#joystick"),O("#run"),{active:Rt,pause:St,map:()=>Xt(!0),hint:Wt});function Ze(v){let L=v==="walking";T=v,document.body.dataset.mode=v,c.hidden=d.hidden=m.hidden=L,h.hidden=!L,O("#actions").hidden=v!=="ready"&&v!=="paused",O("#failure").hidden=v!=="error",O("#loading").hidden=v!=="loading",O("#begin span").textContent=v==="paused"||A?"Продолжить":"Начать прогулку",ge.menu.disabled=v==="loading"||v==="error",O("#about").hidden=v==="loading"||v==="error",o.tabIndex=L?0:-1,L||(je.play(!1),Ye.clear(),Ve(u,""),Ve(l,""),cancelAnimationFrame(D),D=0)}function Je(v,L){Dl(o,L,v.slow,L&&Le.active()&&!v.slow?ce.factor:1);let U=v.world.pose;try{v.draw.render(U,C)}catch(G){if(Q||!Le.recover(v))throw G;v.draw.render(U,C),v.draw.finish()}f.style.transform=`rotate(${-U.yaw}rad)`,T==="walking"&&Ve(u,v.world.notice)}function Ne(v){Le.reset(Q),Ee=void 0,se?.abort(),se=null,b?.dispose(),b=null,ge.close(),Me(""),r.open&&r.close(),Ze("error");let L=Oe(v,n==="fetch"||n==="manifest"?"DATA":"RENDER",n);t=L.code==="HTTP_410",p.textContent=t?"Обновить страницу":"Повторить",O("#reason").textContent=e.fail(L),p.focus({preventScroll:!0})}function Ht(v){D=0;let L=b?.current;if(!(!L||!Rt()))try{let U=Math.max(0,(v-I)/1e3);I=v;let G=L.world.pose,j=Ye.advance(L.world,U),Y=j.moving;Ee&&(Y?(Ee=void 0,Ve(l,"")):(Ee.advance(L.world,U)||(Ee=void 0,Wt("Теперь можно идти в любую сторону")),Y=!0));let ue=L.world.pose;je.walk(L,Math.hypot(ue.x-G.x,ue.z-G.z),j.gait,Le.active()),Y&&(!x.hidden&&!E&&Me(""),q=v,W=!0,M=!0),M&&(v-q>400||v-_>=2e3)&&Ce();let Z=W||v-q<(L.slow?620:190),J=!L.slow&&!Ke.matches&&(L.world.pose.x>780||Le.active());!Ke.matches&&(!L.slow||Z)&&(C+=Math.min(.24,U)),F<v&&!l.hidden&&Ve(l,""),re||=Y||Z!==H||J;let te=Le.active()&&!L.slow,X=fe.matches||!Z?30:60,ee=!te||!J||Z&&!H||v-Se>=1e3/X-1.6;re&&ee&&!Le.confirming()&&L.draw.available()&&(te&&(Z||J)&&ce.frame(v,X),Se=v,Je(L,Z||J),W=!1,H=Z,re=!1),D=requestAnimationFrame(Ht)}catch(U){Ne(U)}}function ur(){if(!b||T!=="ready"&&T!=="paused"||r.open||ge.dialog.open)return;let v=T==="ready";Ye.clear(),k=!1,Ce(),v&&B&&B===location.hash&&(history.replaceState(null,"",location.pathname+location.search),B=""),Ze("walking"),$r(),v&&!Ee&&Wt(matchMedia("(pointer:coarse)").matches?"Слева — движение, справа — обзор":"Щёлкните по сцене для обзора мышью")}function St(){ge.cancel();let v=b?.current;if(!(T!=="walking"||!v)){Ce(),Ze("paused"),s.focus({preventScroll:!0});try{Je(v,!1)}catch(L){Ne(L)}}}function Xt(v){if(!b||r.open||ge.dialog.open)return;St();let L=b?.current;if(L){if(O("#history").hidden=v,O("#district").hidden=!v,O("#dialogTitle").textContent=v?"Карта квартала":"О реконструкции",v){let U=Bo(y,L.world.year),G=O("#mapStatus");Ve(G,""),qa(O("#plan"),L.scene,L.cover,L.world.pose,U),Ga(O("#stops"),U,L.world.year,j=>{if(!(!r.open||!b||b.current!==L))try{let Y=At(L.scene,j);if(!b.reposition(Y.world)){Ve(G,"Не удалось показать это место. Вы остались в прежней точке.");return}Ee=void 0,r.close(),ur(),Me(Y.message)}catch(Y){Ne(Y)}})}r.showModal(),r.scrollTop=0}}async function Kr(){if(se||b)return;if(Q){O("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}e.begin(),n="capabilities";let v=new AbortController;se=v,Ze("loading"),i.value=0;let L=window.setTimeout(()=>v.abort(new DOMException("timeout","TimeoutError")),Bs),U=null;try{let G=Ts(o);n="manifest",e.stage(n);let j=await Ba(v.signal);v.signal.throwIfAborted(),y=j,ge.configure(j),w=new bn(j);let Y=w.read();Ve(O("#storage"),Y.kind==="unavailable"?Vs:"");let ue=location.hash===Us,Z=!ue&&Y.kind==="candidate"?Y.data:void 0,J=Ms(G,j);i.value=7;let te=ko(location.hash)??Oa(j,location.hash);B=te||ue?location.hash:"";let X=pe=>{se===v&&(i.value=pe)};n="fetch",e.scene(te?.year??Z?.year??xt,!te&&!!Z);let ee=te?await J.change(te.year,te.view,v.signal,X):await J.initial(Z,v.signal,X);U=ee.visit,v.signal.throwIfAborted(),A=!!ee.restored,k=!te&&!A,n="firstFrame",e.stage(n),Je(U,!1);let Qe=rt(U.world.year);Qe?Le.prepare(U):U.draw.finish(),i.value=96,await document.fonts.ready;do await Gt(v.signal),v.signal.throwIfAborted();while(!U.draw.available());if(Qe&&U.draw.finish(),G.gl.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");e.scene(U.world.year,A),e.ready(U.world.year),n="ready",b=new Fn(U,{prepare(pe,at,gt){if(!AbortSignal.timeout)throw new le("ABORT_TIMEOUT","capabilities");let Ko=AbortSignal.any([gt,AbortSignal.timeout(Bs)]);return J.change(pe,at,Ko,Ns=>{Ko.aborted||ge.progress(pe,Ns)})},nextFrame:Gt,paint(pe){Je(pe,!1),pe.draw.finish()},release:jo,commit(pe,at){k=!1,H=!1,e.ready(pe.world.year),ge.update(pe.world.year),cr(pe.world.year),Ce(),ge.close(),Me(at)},failed(pe,at){ge.close();let gt=Oe(at,"DATA","fetch");t=gt.code==="HTTP_410",g.textContent=t?"Обновить страницу":"Повторить",Me(`Не удалось открыть ${pe} год. ${e.fail(gt,pe)}`,pe)}}),ge.update(U.world.year),U=null,te?Me(ee.message||te.name):Y.kind==="invalid"?Me("Сохранение повреждено или устарело. Вы у начала маршрута."):Me(ee.message),i.value=100,Ze("ready"),cr(b.current.world.year)}catch(G){U&&jo(U),se===v&&Ne(v.signal.aborted?Oe(G,"TIMEOUT",n):G)}finally{clearTimeout(L),se===v&&(se=null)}}bt.addEventListener("click",()=>{if(!(!b||b.current.world.year!==1911||ge.dialog.open||r.open))try{let{world:v}=At(b.current.scene,$o(0)),L=C;if(C=0,!b.reposition(v)){C=L,Me("Не удалось начать маршрут. Вы остались в прежней точке.");return}Ee=new Xn,Me(""),ur(),Wt("Начните идти или осмотритесь, чтобы взять управление")}catch(v){Ne(v)}}),document.addEventListener("keydown",v=>{!b||r.open||ge.dialog.open||v.repeat||v.ctrlKey||v.altKey||v.metaKey||v.shiftKey||(v.code==="KeyU"&&(v.preventDefault(),Le.toggle()),v.code==="KeyV"&&(v.preventDefault(),je.toggle()))}),s.addEventListener("click",ur),p.addEventListener("click",()=>t?location.reload():void Kr()),O("#pause").addEventListener("click",St),O("#map").addEventListener("click",()=>Xt(!0)),O("#quickMap").addEventListener("click",()=>Xt(!0)),O("#about").addEventListener("click",()=>Xt(!1)),O("#close").addEventListener("click",()=>r.close()),Io(r,()=>r.close()),O("#dismiss").addEventListener("click",()=>Me("")),g.addEventListener("click",()=>{t?location.reload():E&&ge.select(E)}),a.hidden=!document.fullscreenEnabled,a.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{a.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let v=!!document.fullscreenElement,L=v?"Выйти из полноэкранного режима":"На весь экран";a.title=L,a.setAttribute("aria-label",L),O("#screen use").setAttribute("href",v?"#shrink":"#expand")}),o.addEventListener("webglcontextlost",v=>{v.preventDefault(),Q=!0,Ne(new le("CONTEXT_LOST","gpu"))}),o.addEventListener("webglcontextrestored",()=>{Q=!1,O("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let fr=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(fr),fr=requestAnimationFrame(()=>{let v=b?.current;if(v)try{if(T==="ready"&&k&&!ge.dialog.open){let L=pn(o.clientWidth/o.clientHeight),U=v.world.pose;v.world.look(L.yaw-U.yaw,L.pitch-U.pitch)}Je(v,H&&T==="walking")}catch(L){Ne(L)}})}),window.addEventListener("hashchange",()=>{location.hash!==Us&&!ko(location.hash)||(T==="walking"&&Ce(),location.reload())}),Kr(),()=>b?.current.world}Cs();
