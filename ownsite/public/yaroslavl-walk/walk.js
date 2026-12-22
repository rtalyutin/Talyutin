var X=Math.PI/180,Q=.115,ee=1500,te=Math.tan(60*X/2);function be(t,r){let{x:e,y:o,z:n,yaw:i,pitch:s}=t,l=Math.cos(i),d=Math.sin(i),a=Math.cos(s),m=Math.sin(s),f=[d*a,m,-l*a],u=[l,0,d],h=[-d*m,a,l*m],p=new Float32Array(16);for(let b=0;b<3;b++)p[b*4]=u[b]/(te*r),p[b*4+1]=h[b]/te,p[b*4+2]=f[b]*(ee+Q)/(ee-Q),p[b*4+3]=f[b],u[b]*=te*r,h[b]*=te;return p[14]=-2*Q*ee/(ee-Q),{eye:[e,o,n],right:u,up:h,forward:f,clip:p}}function ge(t,r){let e=r.clip,o=r.eye;for(let n=0;n<3;n++)for(let i=-1;i<=1;i+=2){let s=e[3]+i*e[n],l=e[7]+i*e[4+n],d=e[11]+i*e[8+n];if((t[s>0?3:0]-o[0])*s+(t[l>0?4:1]-o[1])*l+(t[d>0?5:2]-o[2])*d+i*e[12+n]<-.05)return!1}return!0}function me(t,r){let e=Math.max(t[0]-r[0],0,r[0]-t[3]),o=Math.max(t[2]-r[2],0,r[2]-t[5]);return e*e+o*o}var q={width:768,height:432};function ve(t,r){let e={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let o of t){let[n,i,s,l,d,a]=o.box;o.pass==="masonry"&&i<0&&d>0&&ge([n,-d,s,l,0,a],r)&&e.mirror.push(o),!(o.pass==="meadow"&&me(o.box,r.eye)>54**2)&&(o.pass==="sky"||ge(o.box,r))&&e[o.pass].push(o)}e.water.length||(e.mirror.length=0);for(let o of Object.values(e))o.sort((n,i)=>me(n.box,r.eye)-me(i.box,r.eye));return e}var qe=Array.from({length:12},(t,r)=>{let e=.32/Math.cos(Math.PI/12);return[e*Math.cos(r*Math.PI/6),e*Math.sin(r*Math.PI/6)]});function re(t,r,e){let o=(r-t.x)/t.pitch,n=(e-t.z)/t.pitch,i=Math.floor(o),s=Math.floor(n);if(!Number.isFinite(o)||!Number.isFinite(n)||i<0||s<0||i+1>=t.width||s+1>=t.depth)return null;let l=o-i,d=n-s,a=s*t.width+i,m=t.samples,f=(1-Math.max(l,d))*m[a]+Math.min(l,d)*m[a+t.width+1]+Math.abs(l-d)*m[a+(l>d?1:t.width)];return Number.isFinite(f)?f:null}function Ke(t,r,e){let o=!1,n=Number.POSITIVE_INFINITY,i=0,s=0,l=t.at(-1);for(let d of t){let a=d[0]-l[0],m=d[1]-l[1];l[1]>e!=d[1]>e&&r<l[0]+a*(e-l[1])/m&&(o=!o);let f=Math.max(0,Math.min(1,((r-l[0])*a+(e-l[1])*m)/(a*a+m*m))),u=r-(l[0]+f*a),h=e-(l[1]+f*m),p=u*u+h*h;p<n&&(n=p,i=u,s=h),l=d}return{inside:o,distance:Math.sqrt(n),dx:i,dz:s,needed:.32}}function xe(t,r,e){if("points"in t)return Ke(t.points,r,e);let[o,n,i]=t.circle,s=r-o,l=e-n,d=Math.hypot(s,l);return{inside:d<i,distance:d,dx:s,dz:l,needed:.32+i}}function je(t){if("circle"in t){let[o,n,i]=t.circle;return[o-i,n-i,o+i,n+i]}let r=t.points.map(o=>o[0]),e=t.points.map(o=>o[1]);return[Math.min(...r),Math.min(...e),Math.max(...r),Math.max(...e)]}function ye(t,r){return`${t},${r}`}function we(t,r,e){return Math.max(r,Math.min(t,e))}var ne=class{grid;area;#e=new Map;constructor(r,e,o){this.grid=r,this.area=e;for(let n of o){let[i,s,l,d]=je(n);for(let a=Math.floor((i-.32)/8);a<=Math.floor((l+.32)/8);a++)for(let m=Math.floor((s-.32)/8);m<=Math.floor((d+.32)/8);m++){let f=ye(a,m),u=this.#e.get(f)??[];u.push(n),this.#e.set(f,u)}}}#t(r,e){return this.#e.get(ye(Math.floor(r/8),Math.floor(e/8)))??[]}distanceToEdge(r,e){let[o,n,i,s]=this.area;return Math.min(r-o,e-n,i-r,s-e)-.32}support(r,e){if(this.distanceToEdge(r,e)<-1e-8)return"edge";let o=re(this.grid,r,e);if(o===null)return"unknown";if(o<=.045)return"water";for(let[n,i]of qe){let s=re(this.grid,r+n,e+i);if(s===null)return"unknown";if(s<=.045)return"water";if(Math.abs(s-o)>.347)return"slope"}return{x:r,z:e,level:o}}#r(r,e){let o=this.support(r,e);if(typeof o=="string")return o;for(let n of this.#t(r,e)){let i=xe(n,r,e);if(i.inside||i.distance<i.needed-1e-7)return"wall"}return o}safe(r,e){let o=this.#r(r,e);return typeof o=="string"?null:o}#n(r,e,o){let[n,i,s,l]=this.area,d=we(r.x+e,n+.32,s-.32),a=we(r.z+o,i+.32,l-.32),m=d!==r.x+e||a!==r.z+o?"edge":null,f;for(let h=0;h<4;h++){let p=!1;for(let b of this.#t(d,a)){let y=xe(b,d,a);if(y.distance>=y.needed&&!y.inside)continue;if(f=b.id,m="wall",y.inside||y.distance<1e-9)return{...r,limit:m,object:f};let F=(y.needed-y.distance+1e-6)/y.distance;d+=y.dx*F,a+=y.dz*F,p=!0;break}if(!p)break}let u=this.#r(d,a);return typeof u=="string"?{x:r.x,z:r.z,level:r.level,limit:m??u,object:f}:Math.abs(u.level-r.level)>.0625*1.04||Math.hypot(d-r.x,a-r.z)>Math.hypot(e,o)+1e-4?{x:r.x,z:r.z,level:r.level,limit:"slope"}:{...u,limit:m,object:f}}move(r,e,o){let n=Math.hypot(e,o);if(!Number.isFinite(n)||n>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(n/.0625)),s={x:r.x,z:r.z,level:r.level,limit:null};for(let l=0;l<i;l++)s=this.#n(s,e/i,o/i);return s}};var ie={x:750,z:361,yaw:-46*X,pitch:12.5*X};function de(t){let r=Math.max(0,Math.min(1,(1.59-t)/1.07));return{...ie,yaw:ie.yaw+r*24*X,pitch:ie.pitch-r*8*X}}var $e=2.16,Je=.24,J=.0021,Ee=83*X;function oe(t,r,e,o,n){return Number(t.has(r)||o!==void 0&&t.has(o))-Number(t.has(e)||n!==void 0&&t.has(n))}function Ae(t){return{straight:oe(t,"KeyW","KeyS","ArrowUp","ArrowDown"),side:oe(t,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:oe(t,"KeyL","KeyJ"),tilt:oe(t,"KeyI","KeyK")}}function Te(t){return Math.max(-Ee,Math.min(Ee,t))}var ae=class{year;ground;#e;#t;#r;#n=null;#o;constructor(r,e=ie){this.ground=new ne(r.heights,r.bounds,r.barriers);let o=this.ground.safe(e.x,e.z);if(!o||!Number.isFinite(e.yaw)||!Number.isFinite(e.pitch))throw new Error("Начальная точка недоступна. Попробуйте обновить страницу.");this.year=r.year,this.#e=o,this.#t=e.yaw,this.#r=Te(e.pitch)}get pose(){let{x:r,z:e,level:o}=this.#e;return{x:r,z:e,y:o+1.7,yaw:this.#t,pitch:this.#r}}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:r,z:e}=this.#e;return this.ground.distanceToEdge(r,e)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(r,e){if(!Number.isFinite(r)||!Number.isFinite(e))return;let o=this.#t+r;this.#t=Math.atan2(Math.sin(o),Math.cos(o)),this.#r=Te(this.#r+e)}step(r,e){if(!Number.isFinite(e)||e<=0)return;let{side:o,straight:n,turn:i,tilt:s}=r,l=Math.min(e,Je);if((i||s)&&this.look(i*l*1.52,s*l*1.28),!o&&!n)return;let d=l*$e/Math.max(1,Math.hypot(o,n)),a=Math.sin(this.#t),m=Math.cos(this.#t),f=this.ground.move(this.#e,(a*n+m*o)*d,(-m*n+a*o)*d);this.#e=f,this.#n=f.limit,this.#o=f.object}};var Ze=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function Me(t,r){let e=new Set,o=null,n=!1,i=!1,s=()=>{e.clear(),o=null,n=!1,i=!1,document.pointerLockElement===t&&document.exitPointerLock()};document.addEventListener("keydown",a=>{if(!(!r.active()||a.metaKey||a.ctrlKey||a.altKey)){if(a.code==="Escape"||a.code==="KeyP"){a.preventDefault(),r.pause();return}if(a.code==="KeyM"&&!a.repeat){a.preventDefault(),r.map();return}Ze.has(a.code)&&(a.preventDefault(),a.repeat||e.add(a.code))}}),document.addEventListener("keyup",a=>e.delete(a.code)),window.addEventListener("blur",r.pause),window.addEventListener("pagehide",r.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&r.pause()}),t.addEventListener("pointerdown",a=>{!r.active()||a.button!==0||document.pointerLockElement===t||(t.focus({preventScroll:!0}),t.setPointerCapture(a.pointerId),o={id:a.pointerId,x:a.clientX,y:a.clientY,moved:!1})});let l=()=>{r.active()&&r.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};t.addEventListener("pointerup",a=>{if(!o||o.id!==a.pointerId)return;let m=!o.moved;if(o=null,!(!r.active()||!m||a.pointerType!=="mouse")){if(!t.requestPointerLock){l();return}try{t.requestPointerLock()?.catch(l)}catch{l()}}}),t.addEventListener("pointercancel",()=>{o=null}),t.addEventListener("lostpointercapture",()=>{o=null}),document.addEventListener("pointerlockerror",l),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===t){if(!r.active()){document.exitPointerLock();return}i=!0,o=null,r.hint("")}else i&&(i=!1,r.pause())}),document.addEventListener("mousemove",a=>{let m=r.active();m&&document.pointerLockElement===t&&(m.look(a.movementX*J,-a.movementY*J),n=!0)}),t.addEventListener("pointermove",a=>{let m=r.active();if(!m||!o||o.id!==a.pointerId||document.pointerLockElement===t)return;let f=a.clientX-o.x,u=a.clientY-o.y;!o.moved&&Math.hypot(f,u)<3||(m.look(f*J,-u*J),o={id:a.pointerId,x:a.clientX,y:a.clientY,moved:!0},n=!0,r.hint(""))});function d(a,m){a.step(Ae(e),m);let f=n||e.size>0;return n=!1,f}return{advance:d,clear:s}}var Z=["masonry","land","grove","meadow","water","sky"],U=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Re=["mesh.bin.gz","scene.json",...U.map(t=>`${t}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"];function T(t,r){if(!t)throw new Error(`Повреждены данные участка (${r}).`)}function H(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function C(t,r=1,e=1e8){return typeof t=="number"&&Number.isSafeInteger(t)&&t>=r&&t<=e}function j(t){return typeof t=="number"&&Number.isFinite(t)&&Math.abs(t)<1e5}function N(t,r){return Array.isArray(t)&&t.length===r&&t.every(j)}function se(t){return typeof t=="string"&&/^[0-9a-f]{64}$/.test(t)}function Le(t){return N(t,4)&&t[0]<t[2]&&t[1]<t[3]}function ke(t){T(H(t)&&t.format===1&&se(t.release)&&se(t.world)&&se(t.catalogue)&&N(t.years,1)&&t.years[0]===1911&&H(t.zone)&&t.zone.name==="strelka"&&t.zone.axes==="east,up,south/m"&&Le(t.zone.bounds)&&H(t.files),"манифест");for(let r of Re){let e=t.files[r];T(H(e)&&se(e.sha256)&&C(e.bytes,1,16777216),r)}return T(Object.keys(t.files).length===Re.length,"набор файлов"),t}function Qe(t,r){return H(t)&&j(t.x)&&j(t.z)&&j(t.pitch)&&t.pitch>0&&C(t.width,2,2048)&&C(t.depth,2,2048)&&t.x<=r[0]&&t.z<=r[1]&&t.x+(t.width-1)*t.pitch>r[2]&&t.z+(t.depth-1)*t.pitch>r[3]&&N(t.samples,t.width*t.depth)}function et(t){if(!H(t)||!C(t.id))return!1;if("circle"in t)return!("points"in t)&&N(t.circle,3)&&t.circle[2]>0&&t.circle[2]<10;if(!Array.isArray(t.points)||t.points.length<3||t.points.length>4096)return!1;let r=0,e=t.points;for(let o=0;o<e.length;o++){let n=e[o],i=e[(o+1)%e.length];if(!N(n,2)||!N(i,2)||n[0]===i[0]&&n[1]===i[1])return!1;r+=n[0]*i[1]-i[0]*n[1]}return r>1e-5}function tt(t){if(!H(t)||!Z.some(e=>t.pass===e)||!C(t.start,0)||!C(t.length)||t.start%3!==0||t.length%3!==0||!C(t.offset,0)||!C(t.count)||!N(t.box,6))return!1;let r=t.box;return"cull"in t&&(t.cull!=="back"||t.pass!=="masonry"||t.count!==1||t.offset!==0||r[1]<=0)?!1:r[0]<=r[3]&&r[1]<=r[4]&&r[2]<=r[5]}function Fe(t){T(H(t)&&t.version===1&&t.coordinates==="east,up,south/m"&&t.year===1911&&Le(t.bounds)&&C(t.byteLength,16,64*1024*1024),"версия и границы"),T(Qe(t.heights,t.bounds),"рельеф"),T(N(t.cover,5)&&t.cover[2]>0&&C(t.cover[3],2,4096)&&C(t.cover[4],2,4096)&&N(t.lightRect,4)&&t.lightRect[2]>0&&t.lightRect[3]>0&&N(t.sun,3)&&Math.abs(Math.hypot(...t.sun)-1)<1e-5&&t.sun[1]>0,"покрытие и свет"),T(Array.isArray(t.barriers)&&t.barriers.length>0&&t.barriers.length<=1e4&&t.barriers.every(et),"препятствия"),T(Array.isArray(t.draws)&&t.draws.length<=1e4&&t.draws.every(tt),"пакеты геометрии");let r=t.draws;return T(Z.every(e=>r.some(o=>o.pass===e)),"слои квартала"),t}function Se(t,r){T(t.byteLength===r.byteLength&&t.byteLength>=16,"размер геометрии");let e=new DataView(t);T(e.getUint32(0,!1)===1498886193,"YW01");let o=e.getUint32(4,!0),n=e.getUint32(8,!0),i=e.getUint32(12,!0);T(o>0&&n>0&&n%3===0&&i>0&&16+o*24+n*4+i*32===t.byteLength,"раскладка буферов");let s=new Float32Array(t,16,o*3),l=new Int8Array(t,16+o*12,o*4),d=new Uint8Array(t,16+o*16,o*4),a=new Uint16Array(t,16+o*20,o*2),m=new Uint32Array(t,16+o*24,n),f=new Float32Array(t,16+o*24+n*4,i*8);for(let u=0;u<s.length;u++)T(j(s[u]),"координаты");for(let u=3;u<l.length;u+=4)T(l[u]>=0&&l[u]<=17,"материал");for(let u=0;u<m.length;u++)T(m[u]<o,"индексы");for(let u=0;u<f.length;u++)T(j(f[u])&&(u%8<4||f[u]>0),"экземпляры");for(let u of r.draws)T(u.start+u.length<=n&&u.offset+u.count<=i,"диапазоны");return{xyz:s,normals:l,paint:d,uv:a,indices:m,instances:f}}var rt=new TextDecoder("utf-8",{fatal:!0});function _e(t){try{return JSON.parse(rt.decode(t))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function Pe(t,r,e){T(t.byteLength===r.bytes,e);let o=new Uint8Array(await crypto.subtle.digest("SHA-256",t)),n=Array.from(o,i=>i.toString(16).padStart(2,"0")).join("");return T(n===r.sha256,e),t}async function ze(t,r){let e=new Uint8Array(r),o=t.getReader(),n=0;try{for(;;){let i=await o.read();if(i.done)break;if(n+i.value.byteLength>r)throw await o.cancel(),new Error("Размер данных превышает размер в манифесте.");e.set(i.value,n),n+=i.value.byteLength}}finally{o.releaseLock()}return n===r?e.buffer:e.slice(0,n).buffer}async function Ie(t,r,e,o){let n=new URL(t,import.meta.url);n.searchParams.set("v",r.slice(0,16));let i;try{i=await fetch(n,{signal:o,credentials:"omit",redirect:"error"})}catch{throw new Error("Связь прервалась. Проверьте подключение и повторите загрузку.")}if(i.status===410)throw new Error("Прогулка обновилась. Перезагрузите страницу, чтобы открыть новую версию.");if(!i.ok||!i.body)throw new Error("Не удалось загрузить квартал. Попробуйте ещё раз.");return ze(i.body,e)}async function nt(t,r,e){let o=0;async function n(){for(;o<t.length;)r.throwIfAborted(),await e(t[o++])}await Promise.all(Array.from({length:Math.min(4,t.length)},n))}function De(t){for(let r of Object.values(t))r!==t.cover&&r.close();return t.cover}async function Be(t,r){if(!globalThis.crypto?.subtle||!globalThis.DecompressionStream||!globalThis.createImageBitmap)throw new Error("Откройте ссылку в актуальной версии браузера с поддержкой WebGL 2 по HTTPS.");let e=await Ie("walk.json","3d95e5eeb4041c74fcf0f6055fde9f119156d602c0c16b7d236cd5ab3be63ce7",16384,t),o=ke(_e(await Pe(e,{sha256:"3d95e5eeb4041c74fcf0f6055fde9f119156d602c0c16b7d236cd5ab3be63ce7",bytes:e.byteLength},"манифест")));r(7);let n=async m=>{let f=o.files[m];return Pe(await Ie(m,f.sha256,f.bytes,t),f,m)},i=Fe(_e(await n("scene.json")));T(i.bounds.every((m,f)=>m===o.zone.bounds[f]),"контур"),r(14);let s={},l,d=0,a=!1;try{return await nt(["geometry",...U],t,async m=>{if(m==="geometry"){let f=new Blob([await n("mesh.bin.gz")]).stream().pipeThrough(new DecompressionStream("gzip"));l=Se(await ze(f,i.byteLength),i)}else{let f=await n(`${m}.webp`),u=await createImageBitmap(new Blob([f],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"});if(a||t.aborted){u.close();return}s[m]=u,T(u.width>0&&u.width<=4096&&u.height>0&&u.height<=4096,m),m==="cover"&&T(u.width===i.cover[3]&&u.height===i.cover[4],"координаты земли")}!a&&!t.aborted&&r(14+Math.round(70*(++d/(U.length+1))))}),t.throwIfAborted(),T(l&&U.every(m=>s[m]),"комплект"),{scene:i,mesh:l,images:s}}catch(m){a=!0;for(let f of Object.values(s))f.close();throw m}}function Ce(t,r,e,o){let n=t.getContext("2d");if(!n)throw new Error("Браузер не поддерживает карту.");let[i,s,l,d]=r.bounds,[a,m,f]=r.cover,u=t.width,h=t.height,p=Math.min((u-46)/(l-i),(h-46)/(d-s)),b=(u-p*(l-i))/2,y=(h-p*(d-s))/2,F=w=>(w-i)*p+b,_=w=>(w-s)*p+y;n.drawImage(e,(i-a)/f+.5,(s-m)/f+.5,(l-i)/f,(d-s)/f,b,y,F(l)-b,_(d)-y);let G=n.getImageData(0,0,u,h),P=G.data;for(let w=0;w<h;w++)for(let R=0;R<u;R++){let L=(w*u+R)*4,D=R<b||u-R<b||w<y||h-w<y,g=re(r.heights,i+(R-b)/p,s+(w-y)/p),k=Math.max(0,Math.min(1,(P[L+1]-P[L]+5)/33)),A=g!==null&&g>3.1&&g<19.7&&g%3<.135?21:0,M=g!==null&&g<=.045;P[L]=D?239:M?143:241-44*k-A,P[L+1]=D?231:M?182:221-17*k-A,P[L+2]=D?208:M?192:179-25*k-A,P[L+3]=255}n.putImageData(G,0,0),n.save(),n.beginPath(),n.rect(b,y,u-2*b,h-2*y),n.clip();for(let w of r.barriers){if(n.beginPath(),"circle"in w){let[R,L,D]=w.circle;n.arc(F(R),_(L),7+9*D,0,2*Math.PI),n.fillStyle="#74895c87"}else{for(let[R,L]of w.points)n.lineTo(F(R),_(L));n.closePath(),n.fillStyle="#775034"}n.fill()}n.restore(),n.save(),n.setLineDash([14,9]),n.lineWidth=3,n.strokeStyle="#846537",n.strokeRect(b,y,u-2*b,h-2*y),n.restore();let I=(w,R,L,D="left")=>{n.font="520 26px Golos, sans-serif",n.textAlign=D,n.lineWidth=8,n.strokeStyle="#eee6ce",n.lineJoin="round",n.strokeText(w,F(R),_(L)),n.fillStyle="#2a362c",n.fillText(w,F(R),_(L))};I("Успенский собор",748,286),I("Колокольня",682,301,"right"),I("Палаты",740,220,"center"),I("Волга",940,219,"right"),n.fillStyle="#453d2f",n.beginPath(),n.moveTo(65,49),n.lineTo(52,97),n.lineTo(65,88),n.lineTo(78,97),n.closePath(),n.fill(),I("С",640,235,"center"),n.fillRect(F(637),_(372),p*50,4),I("50 м",662,369,"center"),n.save(),n.translate(F(o.x),_(o.z)),n.rotate(o.yaw),n.beginPath(),n.moveTo(0,-29),n.lineTo(19,18),n.lineTo(0,11),n.lineTo(-19,18),n.closePath(),n.lineJoin="round",n.lineWidth=8,n.strokeStyle="#fff6e2",n.stroke(),n.fillStyle="#a03e2a",n.fill(),n.restore()}function Ne(t){let r=null,e=0;function o(){r&&t.deleteSync(r),r=null}function n(){if(o(),r=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),!r)throw new Error("Сбой синхронизации WebGL 2.");e=performance.now(),t.flush()}function i(){if(!r)return!0;let s=t.clientWaitSync(r,0,0);if(s===t.TIMEOUT_EXPIRED&&performance.now()-e<15e3)return!1;if(o(),s!==t.ALREADY_SIGNALED&&s!==t.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}return{mark:n,clear:o,available:i}}var We={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},le=`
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
`,Ge=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 normalCode;
layout(location=2) in vec4 tint;
layout(location=3) in vec2 st;
layout(location=4) in vec4 anchor;
layout(location=5) in vec4 stretch;
`,it=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,at=`
void main(){
  float a=anchor.w;
  float c=cos(a),s=sin(a);
  mat2 rotate=mat2(c,-s,s,c);
  vec3 p=point*stretch.xyz;
  p.xz=rotate*p.xz;
  kind=int(normalCode.w);
  n=normalCode.xyz/127.;
  n.xz=rotate*n.xz;
  uv=st;
  paint=vec4(tint.rgb*stretch.w,tint.a);
  if(kind==12){
    float d=distance(eye.xz,anchor.xz);
    p.y-=.50*smoothstep(29.,53.,d);
  }
  local=p+anchor.xyz;
  gl_Position=clip*vec4(local-eye,1.);
}`,st=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,lt=`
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
uniform sampler2D wallsTex;
uniform sampler2D cloudsTex;
uniform sampler2D soilTex;
uniform sampler2D grassTex;
uniform sampler2D reflectionTex;

const vec3 warmth=vec3(1.15,.975,.742);
float sat(float v){return clamp(v,0.,1.);}
vec3 sq(vec3 v){return v*v;}
vec3 finishColour(vec3 linearRGB){
  // Shoulder preserves bright limestone details. All effects above it are in linear light.
  vec3 base=max(vec3(.0),linearRGB);
  vec3 excess=max(base-vec3(.69),vec3(.0));
  base=base-excess+excess/(1.+excess*2.99);
  return clamp(sqrt(base)*1.046-.037,0.,1.);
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
}
vec3 naturalLight(vec3 norm,vec2 light){
  float halfSky=.5+.5*norm.y;
  vec3 diffuse=mix(vec3(.346,.265,.182),vec3(.267,.419,.638),halfSky);
  float contact=.095+.92*light.y;
  return diffuse*contact+warmth*1.12*max(0.,dot(norm,sun))*light.x;
}
vec3 landLight(vec2 xz){
  vec2 v=(xz-lightRect.xy)/lightRect.zw;
  vec3 sampleLight=texture(landlightTex,v).rgb;
  vec2 margin=min(v,vec2(1.)-v)*lightRect.zw;
  return mix(vec3(1.,.865,.0),sampleLight,smoothstep(.0,10.,min(margin.x,margin.y)));
}
`,ct=`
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
  vec2 light=uv.x>0.?texture(wallsTex,uv).rg:vec2(uv.y,paint.w);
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
  if(kind==3||kind==7||kind==8){
    float wood=texture(mineralTex,coord*vec2(2.42,.19)).r-.5;
    pigment*=1.+(wood*.33+grain*.29+pat.r*.16)*detail;
  }
  vec3 halfVector=normalize(sun-ray);
  float shine=max(dot(norm,halfVector),0.);
  vec3 reflection=reflect(ray,norm);
  float fresnel=pow(1.-sat(dot(-ray,norm)),4.);
  vec3 base=sq(pigment);
  vec3 color=base*naturalLight(norm,light)+.025*warmth*light.r*pow(shine,13.);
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
    vec2 sampleAt=vec2(atan(r.z,r.x)*.15915494+.5,asin(clamp(r.y,-1.,1.))*.31830989+.5);
    vec4 probe=textureLod(reflectionTex,sampleAt,clamp(log2(d*.066),1.25,4.1));
    vec3 mirrored=mix(sky(r),sq(probe.rgb),probe.a);
    float mask=smoothstep(-.32,.19,r.y)*.65+.35;
    color=base*.52+mirrored*vec3(.77,.87,1.)*(.25+.49*fresnel)*(.34+.68*light.y)*mask+warmth*light.x*pow(shine,113.);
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
}`,ut=`
// Blend translated patches across a triangular lattice. Use gradients from
// the unbroken coordinates so mip selection stays stable at each cell edge.
vec2 phase(vec2 id){
  vec3 v=fract(id.xyx*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.xx+v.yz)*v.zy);
}
vec3 fieldSample(sampler2D tile,vec2 p,vec3 average){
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
  float meadow=smoothstep(-.035,.10,source.g-source.r+.077*mid.r+.11*grit.b);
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
  vec3 leaf=fieldSample(grassTex,groundUV*.252,vec3(.384,.451,.247));
  leaf=mix(leaf,vec3(.384,.451,.247),.66*smoothstep(29.,90.,d));
  leaf*=mix(vec3(.692,.74,.72),vec3(1.284,1.235,1.18),sat(.40+broad.r+drift.x*.9+.67*mid.r));
  leaf*=1.+.104*grit.r+.125*mid.b+.118*grit.b+.107*bump.z;
  vec3 pigment=mix(soil,leaf,meadow*(1.-shore));
  pigment=mix(pigment,source,smoothstep(23.,165.,d)*.84);
  pigment*=.73+.27*dry;
  vec3 result=sq(pigment)*naturalLight(norm,flux.xy);
  result*=1.-.21*meadow*smoothstep(36.,280.,d);
  result+=vec3(.022,.016,.009)*flux.y*meadow;
  result*=1.-.38*smoothstep(390.,655.,d)*meadow;
  result*=1.+(.63*drift.y-.40*drift.x)*meadow*smoothstep(15.,70.,d);
  finalColour=vec4(finishColour(air(result,here/d,d)),1.);
}`,Ue=`
void main(){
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
}`,mt=`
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
  vec3 water=mix(vec3(.037,.125,.150),incoming,.115+.53*f);
  water*=.98+.11*swell.x+.14*wind.x;
  water+=vec3(2.9,2.36,1.77)*pow(sat(dot(reflected,sun)),299.);
  finalColour=vec4(finishColour(air(water,ray,d)),1.);
}`,dt={vertex:`${le+Ge}
 out vec3 tintMirror;
 out float height;
 void main(){
   // Vessel coordinates are already in the world frame in YW01.
   vec3 norm=normalCode.xyz/127.;
   height=point.y;
   tintMirror=tint.rgb*tint.rgb*(.28+max(.0,dot(norm,sun))*.8);
   gl_Position=clip*vec4(point*vec3(1.,-1.,1.)-eye,1.);
 }`,fragment:`${le}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function Ve(t,r){if(t==="mirror")return dt;let e={masonry:ct,land:ut,grove:Ue,meadow:Ue,water:mt,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:le+Ge+it+(t==="sky"?st:at),fragment:le+lt+(r&&t==="land"?`
#define SHARED_MIP
`:"")+e[t]}}var ft={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function fe(t){let r=t.getContext("webgl2",ft);if(!r)throw new Error("Для прогулки нужен WebGL 2. Проверьте аппаратное ускорение в настройках браузера или откройте приложение в свежей версии Chrome, Firefox или Edge.");if(r.getParameter(r.MAX_TEXTURE_SIZE)<4096)throw new Error("Для этого квартала нужна поддержка текстур 4096 × 4096 в WebGL 2.");return r}function he(t){let r=t.getExtension("WEBGL_debug_renderer_info");return!!(r&&/swiftshader|llvmpipe|software rasterizer/i.test(t.getParameter(r.UNMASKED_RENDERER_WEBGL)))}function ht(t,r,e){let o=Ve(r,e),n=t.createProgram();if(!n)throw new Error("Не удалось создать графическую программу.");function i(s,l){let d=t.createShader(s);if(!d)throw new Error("Не удалось создать шейдер.");t.shaderSource(d,`#version 300 es
${l}`),t.compileShader(d),t.attachShader(n,d),t.deleteShader(d)}if(i(t.VERTEX_SHADER,o.vertex),i(t.FRAGMENT_SHADER,o.fragment),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS)){let s=t.getAttachedShaders(n)?.map(d=>t.getShaderInfoLog(d)).join(`
`),l=t.getProgramInfoLog(n);throw t.deleteProgram(n),new Error(`Ошибка WebGL 2 (${r}). ${s||l}`)}return n}function pt(t){let[r,e,o,n,i]=t;return[r-o/2,e-o/2,1/(n*o),1/(i*o)]}function He(t,r){let e=fe(t),{mesh:o,images:n,scene:i}=r,s=[],l=Ne(e);s.push(l.clear);function d(){for(let p of s.splice(0).reverse())p()}function a(p,b){if(!p)throw new Error("Не хватило графической памяти для квартала.");return s.push(()=>b(p)),p}function m(p,b){let y=a(e.createBuffer(),F=>e.deleteBuffer(F));return e.bindBuffer(p,y),e.bufferData(p,b,e.STATIC_DRAW),y}try{let b=function(g,k,v,A,M){m(e.ARRAY_BUFFER,k),e.enableVertexAttribArray(g),e.vertexAttribPointer(g,v,A,M,0,0)},L=function(){e.finish();let g=e.getError();if(g!==e.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${g}.`)},D=function(g,k){let v=be(g,t.width/t.height),A=ve(i.draws,v),M=A.mirror.length>0;e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,y);let V=-1,K=0;for(let S of w){S.pass==="mirror"&&M&&(e.bindFramebuffer(e.FRAMEBUFFER,G),e.viewport(0,0,q.width,q.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)),S.pass===Z[0]&&(e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT));let $=A[S.pass];if($.length){e.useProgram(S.program),S.hasMirror&&e.uniform1i(S.hasMirror,Number(M)),e.uniform3fv(S.eye,v.eye),e.uniformMatrix4fv(S.clip,!1,v.clip),e.uniform3fv(S.forward,v.forward),e.uniform3fv(S.up,v.up),e.uniform3fv(S.right,v.right),e.uniform1f(S.time,k);for(let W of $){let c=W.cull==="back";R!==c&&(c?e.enable(e.CULL_FACE):e.disable(e.CULL_FACE),R=c),W.offset!==V&&(V=W.offset,e.vertexAttribPointer(4,4,e.FLOAT,!1,32,V*32),e.vertexAttribPointer(5,4,e.FLOAT,!1,32,V*32+16)),e.drawElementsInstanced(e.TRIANGLES,W.length,e.UNSIGNED_INT,4*W.start,W.count),K++}}}return l.mark(),K};var f=b,u=L,h=D;let p=a(e.createVertexArray(),g=>e.deleteVertexArray(g));e.bindVertexArray(p),m(e.ELEMENT_ARRAY_BUFFER,o.indices),b(0,o.xyz,3,e.FLOAT,!1),b(1,o.normals,4,e.BYTE,!1),b(2,o.paint,4,e.UNSIGNED_BYTE,!0),b(3,o.uv,2,e.UNSIGNED_SHORT,!0);let y=m(e.ARRAY_BUFFER,o.instances);for(let g of[4,5])e.enableVertexAttribArray(g),e.vertexAttribDivisor(g,1);e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.NONE),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);let F=he(e),_=F?null:e.getExtension("EXT_texture_filter_anisotropic");U.forEach((g,k)=>{let v=We[g],A=a(e.createTexture(),V=>e.deleteTexture(V)),M=e.TEXTURE_2D;e.activeTexture(e.TEXTURE0+k),e.bindTexture(M,A),e.texImage2D(M,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n[g]),e.texParameteri(M,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(M,e.TEXTURE_MIN_FILTER,v.mips?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(M,e.TEXTURE_WRAP_S,v.repeat||g==="clouds"||g==="reflection"?e.REPEAT:e.CLAMP_TO_EDGE),e.texParameteri(M,e.TEXTURE_WRAP_T,v.repeat?e.REPEAT:e.CLAMP_TO_EDGE),v.mips&&e.generateMipmap(M),_&&(g==="soil"||g==="grass")&&e.texParameterf(M,_.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))});let G=a(e.createFramebuffer(),g=>e.deleteFramebuffer(g)),P=a(e.createTexture(),g=>e.deleteTexture(g)),I=a(e.createRenderbuffer(),g=>e.deleteRenderbuffer(g));e.bindFramebuffer(e.FRAMEBUFFER,G),e.activeTexture(e.TEXTURE0+U.length),e.bindTexture(e.TEXTURE_2D,P),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,q.width,q.height);for(let g of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,g,e.CLAMP_TO_EDGE);for(let g of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,g,e.LINEAR);if(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,P,0),e.bindRenderbuffer(e.RENDERBUFFER,I),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,q.width,q.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,I),e.bindRenderbuffer(e.RENDERBUFFER,null),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");e.bindFramebuffer(e.FRAMEBUFFER,null);let w=["mirror",...Z].map(g=>{let k=a(ht(e,g,F),A=>e.deleteProgram(A)),v=A=>e.getUniformLocation(k,A);return e.useProgram(k),U.forEach((A,M)=>{e.uniform1i(v(`${A}Tex`),M)}),e.uniform1i(v("mirrorTex"),U.length),e.uniform3fv(v("sun"),i.sun),e.uniform4fv(v("lightRect"),i.lightRect),e.uniform4fv(v("covering"),pt(i.cover)),{pass:g,program:k,hasMirror:v("hasMirror"),clip:v("clip"),eye:v("eye"),forward:v("forwardAxis"),up:v("upAxis"),right:v("rightAxis"),time:v("time")}});e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.disable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(e.CCW);let R=!1;return e.disable(e.BLEND),e.clearColor(0,0,0,0),{render:D,dispose:d,finish:L,available:l.available}}catch(p){throw d(),p}}function Y(t,r){t.textContent!==r&&(t.textContent=r),t.hidden=r.length===0}function x(t){let r=document.querySelector(t);if(!r)throw new Error(`Отсутствует элемент интерфейса ${t}`);return r}function gt(t,r,e){let o=t.clientWidth||1,n=t.clientHeight||1,i=r?e?512*288:1920*1080:e?1920*1080:2880*1620,s=Math.min(4096/Math.max(o,n),Math.sqrt(i/(o*n)),Math.max(1,devicePixelRatio)*(r?1:1.55)),l=Math.max(1,Math.round(o*s)),d=Math.max(1,Math.round(n*s));t.width!==l&&(t.width=l),t.height!==d&&(t.height=d)}function Oe(t){t&&(t.draw.dispose(),t.cover.close())}function Xe(){let t=x("#view"),r=x("#details"),e=x("#progress"),o=x("#begin"),n=x("#screen"),i=x("#hint"),s=x("#notice"),l=x("#needle"),d=x("#menu"),a=x("#top"),m=x("#commands"),f=x("#walk"),u=x("#retry"),h=null,p="loading",b=0,y=0,F=0,_=-1e4,G=0,P=!1,I=!1,w=null,R=!1;function L(){return p==="walking"&&!r.open&&h?h.world:null}function D(c){Y(i,c),G=performance.now()+4900}let g=Me(t,{active:L,pause:K,map:()=>S(!0),hint:D});function k(c){let E=c==="walking";p=c,document.body.dataset.mode=c,d.hidden=a.hidden=m.hidden=E,f.hidden=!E,x("#actions").hidden=c!=="ready"&&c!=="paused",x("#failure").hidden=c!=="error",x("#loading").hidden=c!=="loading",x("#begin span").textContent=c==="paused"?"Продолжить":"Начать прогулку",x("#about").hidden=c==="loading"||c==="error",t.tabIndex=E?0:-1,E||(g.clear(),Y(s,""),Y(i,""),cancelAnimationFrame(b),b=0)}function v(c,E){gt(t,E,c.slow);let z=c.world.pose;c.draw.render(z,F),l.style.transform=`rotate(${-z.yaw}rad)`,p==="walking"&&Y(s,c.world.notice)}function A(c){w?.abort(),w=null,Oe(h),h=null,r.open&&r.close(),k("error");let E=c instanceof Error?c.message:"";x("#reason").textContent=/[А-Яа-яЁё]/.test(E)?E:"Не удалось открыть квартал. Обновите страницу и попробуйте ещё раз.",u.focus({preventScroll:!0})}function M(c){if(b=0,!(!h||!L()))try{let E=Math.max(0,(c-y)/1e3);y=c;let z=g.advance(h.world,E);z&&(_=c);let B=c-_<(h.slow?620:190),O=!h.slow&&h.world.pose.x>780;G<c&&!i.hidden&&Y(i,""),I||=z||B!==P||O,I&&h.draw.available()&&(F+=Math.min(.1,E),v(h,B||O),P=B,I=!1),b=requestAnimationFrame(M)}catch(E){A(E)}}function V(){if(!h||p!=="ready"&&p!=="paused"||r.open)return;let c=p==="ready";g.clear(),k("walking"),t.focus({preventScroll:!0}),c&&D(matchMedia("(pointer: coarse)").matches?"Проведите пальцем, чтобы осмотреться":"Щёлкните по сцене для обзора мышью"),Y(s,h.world.notice),y=performance.now(),_=-1e4,P=!1,I=!1,b=requestAnimationFrame(M)}function K(){if(!(p!=="walking"||!h)){k("paused"),o.focus({preventScroll:!0});try{v(h,!1)}catch(c){A(c)}}}function S(c){!h||r.open||(K(),h&&(x("#history").hidden=c,x("#district").hidden=!c,x("#dialogTitle").textContent=c?"Карта квартала":"О реконструкции",c&&Ce(x("#plan"),h.scene,h.cover,h.world.pose),r.showModal(),r.scrollTop=0))}async function $(){if(w||h)return;if(R){x("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}let c=new AbortController;w=c,k("loading"),e.value=0;let E=window.setTimeout(()=>c.abort(),45e3),z=null,B;try{let O=fe(t),ce=he(O);B=await Be(c.signal,ue=>{w===c&&(e.value=ue)});let pe=new ae(B.scene,de(t.clientWidth/t.clientHeight));e.value=87,z={world:pe,draw:He(t,B),scene:B.scene,cover:De(B.images),slow:ce},v(z,!1),z.draw.finish(),e.value=96,await document.fonts.ready;do await new Promise(ue=>requestAnimationFrame(()=>ue())),c.signal.throwIfAborted();while(!z.draw.available());if(c.signal.throwIfAborted(),O.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");h=z,z=null,x(".year").textContent=String(pe.year),e.value=100,k("ready")}catch(O){if(z)Oe(z);else if(B)for(let ce of Object.values(B.images))ce.close();w===c&&A(c.signal.aborted?new Error("Время загрузки вышло. Проверьте подключение и попробуйте ещё раз."):O)}finally{clearTimeout(E),w===c&&(w=null)}}o.addEventListener("click",V),u.addEventListener("click",$),x("#pause").addEventListener("click",K),x("#map").addEventListener("click",()=>S(!0)),x("#quickMap").addEventListener("click",()=>S(!0)),x("#about").addEventListener("click",()=>S(!1)),x("#close").addEventListener("click",()=>r.close()),r.addEventListener("click",c=>{if(c.target!==r)return;let E=r.getBoundingClientRect();(c.clientX<E.left||c.clientX>E.right||c.clientY<E.top||c.clientY>E.bottom)&&r.close()}),n.hidden=!document.fullscreenEnabled,n.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{n.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let c=!!document.fullscreenElement,E=c?"Выйти из полноэкранного режима":"На весь экран";n.title=E,n.setAttribute("aria-label",E),x("#screen use").setAttribute("href",c?"#shrink":"#expand")}),t.addEventListener("webglcontextlost",c=>{c.preventDefault(),R=!0,A(new Error("Браузер потерял графический контекст. Дождитесь восстановления и повторите запуск."))}),t.addEventListener("webglcontextrestored",()=>{R=!1,x("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let W=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(W),W=requestAnimationFrame(()=>{if(h)try{if(p==="ready"){let c=de(t.clientWidth/t.clientHeight),E=h.world.pose;h.world.look(c.yaw-E.yaw,c.pitch-E.pitch)}v(h,P&&p==="walking")}catch(c){A(c)}})}),$(),()=>h?.world}Xe();
