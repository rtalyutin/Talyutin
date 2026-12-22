var C=[1911,1962,2026],me=C[0];function $e(e){return C.some(r=>r===e)}var pe=["masonry","land","grove","meadow","water","sky"],q=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Xe=["cover","reflection","landlight","walls"],ie=e=>Xe.some(r=>r===e),Ct=[...q.filter(e=>!ie(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Nt=["mesh.bin.gz","scene.json",...Xe.map(e=>`${e}.webp`)],Ut=["placements.json.gz","survey.json"];function fe(e,r){return e===me?r:`${e}-${r}`}function Ke(e,r){return ie(r)?fe(e,`${r}.webp`):`${r}.webp`}var qe=[...Ct,...C.flatMap(e=>Nt.map(r=>fe(e,r)))],Wt=[...qe,...C.flatMap(e=>Ut.map(r=>fe(e,r)))];function M(e,r){if(!e)throw new Error(`Повреждены данные участка (${r}).`)}function G(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Y(e,r=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=r&&e<=n}function oe(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function $(e,r){return Array.isArray(e)&&e.length===r&&e.every(oe)}function de(e){return typeof e=="string"&&/^[0-9a-f]{64}$/.test(e)}function je(e){return $(e,4)&&e[0]<e[2]&&e[1]<e[3]}function Je(e,r="local"){M(G(e)&&e.format===2&&de(e.release)&&de(e.world)&&de(e.catalogue)&&$(e.years,C.length)&&e.years.every((o,i)=>o===C[i])&&G(e.zone)&&e.zone.name==="strelka"&&e.zone.axes==="east,up,south/m"&&je(e.zone.bounds)&&G(e.editions)&&Object.keys(e.editions).length===C.length&&G(e.files),"манифест");let n=new Set;for(let o of C){let i=e.editions[o];M(G(i)&&i.scene===fe(o,"scene.json")&&i.geometry===fe(o,"mesh.bin.gz")&&Y(i.terrain,1,o)&&de(i.light)&&!n.has(i.light),`эпоха ${o}`),n.add(i.light)}let t=r==="web"?qe:Wt;for(let o of t){let i=e.files[o];M(G(i)&&de(i.sha256)&&Y(i.bytes,1,16777216),o)}return M(Object.keys(e.files).length===t.length,"набор файлов"),e}function Yt(e,r){return G(e)&&oe(e.x)&&oe(e.z)&&oe(e.pitch)&&e.pitch>0&&Y(e.width,2,2048)&&Y(e.depth,2,2048)&&e.x<=r[0]&&e.z<=r[1]&&e.x+(e.width-1)*e.pitch>r[2]&&e.z+(e.depth-1)*e.pitch>r[3]&&$(e.samples,e.width*e.depth)}function Vt(e){if(!G(e)||!Y(e.id))return!1;if("circle"in e)return!("points"in e)&&$(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let r=0,n=e.points;for(let t=0;t<n.length;t++){let o=n[t],i=n[(t+1)%n.length];if(!$(o,2)||!$(i,2)||o[0]===i[0]&&o[1]===i[1])return!1;r+=o[0]*i[1]-i[0]*o[1]}return r>1e-5}function Ot(e){if(!G(e)||!pe.some(n=>e.pass===n)||!Y(e.start,0)||!Y(e.length)||e.start%3!==0||e.length%3!==0||!Y(e.offset,0)||!Y(e.count)||!$(e.box,6))return!1;let r=e.box;return"cull"in e&&(e.cull!=="back"||e.pass!=="masonry"||e.count!==1||e.offset!==0||r[1]<=0)?!1:r[0]<=r[3]&&r[1]<=r[4]&&r[2]<=r[5]}function Ze(e,r=me){M(G(e)&&e.version===1&&e.coordinates==="east,up,south/m"&&e.year===r&&je(e.bounds)&&Y(e.byteLength,16,64*1024*1024),"версия и границы"),M(Yt(e.heights,e.bounds),"рельеф"),M($(e.cover,5)&&e.cover[2]>0&&Y(e.cover[3],2,4096)&&Y(e.cover[4],2,4096)&&$(e.lightRect,4)&&e.lightRect[2]>0&&e.lightRect[3]>0&&$(e.sun,3)&&Math.abs(Math.hypot(...e.sun)-1)<1e-5&&e.sun[1]>0,"покрытие и свет"),M(Array.isArray(e.barriers)&&e.barriers.length>0&&e.barriers.length<=1e4&&e.barriers.every(Vt),"препятствия"),M(Array.isArray(e.draws)&&e.draws.length<=1e4&&e.draws.every(Ot),"пакеты геометрии");let n=e.draws;return M(pe.every(t=>n.some(o=>o.pass===t)),"слои квартала"),e}function Qe(e,r){M(e.byteLength===r.byteLength&&e.byteLength>=16,"размер геометрии");let n=new DataView(e);M(n.getUint32(0,!1)===1498886193,"YW01");let t=n.getUint32(4,!0),o=n.getUint32(8,!0),i=n.getUint32(12,!0);M(t>0&&o>0&&o%3===0&&i>0&&16+t*24+o*4+i*32===e.byteLength,"раскладка буферов");let a=new Float32Array(e,16,t*3),l=new Int8Array(e,16+t*12,t*4),u=new Uint8Array(e,16+t*16,t*4),f=new Uint16Array(e,16+t*20,t*2),s=new Uint32Array(e,16+t*24,o),p=new Float32Array(e,16+t*24+o*4,i*8);for(let d=0;d<a.length;d++)M(oe(a[d]),"координаты");for(let d=3;d<l.length;d+=4)M(l[d]>=0&&l[d]<=17,"материал");for(let d=0;d<s.length;d++)M(s[d]<t,"индексы");for(let d=0;d<p.length;d++)M(oe(p[d])&&(d%8<4||p[d]>0),"экземпляры");for(let d of r.draws)M(d.start+d.length<=o&&d.offset+d.count<=i,"диапазоны");return{xyz:a,normals:l,paint:u,uv:f,indices:s,instances:p}}var Z=Math.PI/180,Ee=.115,Te=1500,Ae=Math.tan(60*Z/2);function tt(e,r){let{x:n,y:t,z:o,yaw:i,pitch:a}=e,l=Math.cos(i),u=Math.sin(i),f=Math.cos(a),s=Math.sin(a),p=[u*f,s,-l*f],d=[l,0,u],b=[-u*s,f,l*s],m=new Float32Array(16);for(let c=0;c<3;c++)m[c*4]=d[c]/(Ae*r),m[c*4+1]=b[c]/Ae,m[c*4+2]=p[c]*(Te+Ee)/(Te-Ee),m[c*4+3]=p[c],d[c]*=Ae*r,b[c]*=Ae;return m[14]=-2*Ee*Te/(Te-Ee),{eye:[n,t,o],right:d,up:b,forward:p,clip:m}}function et(e,r){let n=r.clip,t=r.eye;for(let o=0;o<3;o++)for(let i=-1;i<=1;i+=2){let a=n[3]+i*n[o],l=n[7]+i*n[4+o],u=n[11]+i*n[8+o];if((e[a>0?3:0]-t[0])*a+(e[l>0?4:1]-t[1])*l+(e[u>0?5:2]-t[2])*u+i*n[12+o]<-.05)return!1}return!0}function Ie(e,r){let n=Math.max(e[0]-r[0],0,r[0]-e[3]),t=Math.max(e[2]-r[2],0,r[2]-e[5]);return n*n+t*t}var Q={width:768,height:432};function rt(e,r){let n={masonry:[],land:[],grove:[],meadow:[],water:[],sky:[],mirror:[]};for(let t of e){let[o,i,a,l,u,f]=t.box;t.pass==="masonry"&&i<0&&u>0&&et([o,-u,a,l,0,f],r)&&n.mirror.push(t),!(t.pass==="meadow"&&Ie(t.box,r.eye)>54**2)&&(t.pass==="sky"||et(t.box,r))&&n[t.pass].push(t)}n.water.length||(n.mirror.length=0);for(let t of Object.values(n))t.sort((o,i)=>Ie(o.box,r.eye)-Ie(i.box,r.eye));return n}var nt=Array.from({length:12},(e,r)=>{let n=.32/Math.cos(Math.PI/12);return[n*Math.cos(r*Math.PI/6),n*Math.sin(r*Math.PI/6)]}),Ht=.0075;function ae(e,r,n){let t=(r-e.x)/e.pitch,o=(n-e.z)/e.pitch,i=Math.floor(t),a=Math.floor(o);if(!Number.isFinite(t)||!Number.isFinite(o)||i<0||a<0||i+1>=e.width||a+1>=e.depth)return null;let l=t-i,u=o-a,f=a*e.width+i,s=e.samples,p=(1-Math.max(l,u))*s[f]+Math.min(l,u)*s[f+e.width+1]+Math.abs(l-u)*s[f+(l>u?1:e.width)];return Number.isFinite(p)?p:null}function Gt(e,r,n){let t=!1,o=Number.POSITIVE_INFINITY,i=0,a=0,l=e.at(-1);for(let u of e){let f=u[0]-l[0],s=u[1]-l[1];l[1]>n!=u[1]>n&&r<l[0]+f*(n-l[1])/s&&(t=!t);let p=Math.max(0,Math.min(1,((r-l[0])*f+(n-l[1])*s)/(f*f+s*s))),d=r-(l[0]+p*f),b=n-(l[1]+p*s),m=d*d+b*b;m<o&&(o=m,i=d,a=b),l=u}return{inside:t,distance:Math.sqrt(o),dx:i,dz:a,needed:.32}}function ze(e,r,n){if("points"in e)return Gt(e.points,r,n);let[t,o,i]=e.circle,a=r-t,l=n-o,u=Math.hypot(a,l);return{inside:u<i,distance:u,dx:a,dz:l,needed:.32+i}}function $t(e){if("circle"in e){let[t,o,i]=e.circle;return[t-i,o-i,t+i,o+i]}let r=e.points.map(t=>t[0]),n=e.points.map(t=>t[1]);return[Math.min(...r),Math.min(...n),Math.max(...r),Math.max(...n)]}function ot(e,r){return`${e},${r}`}function Me(e,r,n){return Math.max(r,Math.min(e,n))}var he=class{grid;area;#t=new Map;constructor(r,n,t){this.grid=r,this.area=n;for(let o of t){let[i,a,l,u]=$t(o);for(let f=Math.floor((i-.32)/8);f<=Math.floor((l+.32)/8);f++)for(let s=Math.floor((a-.32)/8);s<=Math.floor((u+.32)/8);s++){let p=ot(f,s),d=this.#t.get(p)??[];d.push(o),this.#t.set(p,d)}}}#e(r,n){return this.#t.get(ot(Math.floor(r/8),Math.floor(n/8)))??[]}distanceToEdge(r,n){let[t,o,i,a]=this.area;return Math.min(r-t,n-o,i-r,a-n)-.32}support(r,n){if(this.distanceToEdge(r,n)<-1e-8)return"edge";let t=ae(this.grid,r,n);if(t===null)return"unknown";if(t<=.045)return"water";for(let[o,i]of nt){let a=ae(this.grid,r+o,n+i);if(a===null)return"unknown";if(a<=.045)return"water";if(Math.abs(a-t)>.347)return"slope"}return{x:r,z:n,level:t}}#r(r,n){let t=this.support(r,n);if(typeof t=="string")return t;for(let o of this.#e(r,n)){let i=ze(o,r,n);if(i.inside||i.distance<i.needed-1e-7)return"wall"}return t}safe(r,n){let t=this.#r(r,n);return typeof t=="string"?null:t}#n(){let{samples:r,width:n,pitch:t}=this.grid,o=0,i=0,a=-1/0;for(let l=0;l<r.length;l++){let u=r[l];if(!Number.isFinite(u))return null;a=Math.max(a,u),l%n>0&&(o=Math.max(o,Math.abs(u-r[l-1]))),l>=n&&(i=Math.max(i,Math.abs(u-r[l-n])))}return a>.045?Math.hypot(o,i)/t:null}#o(r,n,t,o){for(let l of this.#e(r,n)){let u=ze(l,r,n);if((u.inside&&"points"in l?-u.distance:u.distance)+t<u.needed-1e-7)return!0}let i=t*o,a=ae(this.grid,r,n);if(a===null)return!1;if(a+i<=.045)return!0;for(let[l,u]of nt){let f=ae(this.grid,r+l,n+u);if(f!==null&&(f+i<=.045||Math.abs(f-a)>.347+2*i))return!0}return!1}landing(r,n){if(!Number.isFinite(r)||!Number.isFinite(n))return{kind:"blocked"};let t=this.#r(r,n);if(typeof t!="string")return{kind:"kept",foot:t};let o=this.#n(),[i,a,l,u]=this.area;if(o===null||l-i<2*.32||u-a<2*.32)return{kind:"blocked"};let f=null,s=1/0,p=(b,m)=>{let c=(b-r)**2+(m-n)**2;if(c>s+1e-10)return!1;let g=this.safe(b,m);return g?((!f||c<s-1e-10||Math.abs(c-s)<=1e-10&&(b<f.x||b===f.x&&m<f.z))&&(f=g,s=c),!0):!1},d=(b,m,c,g)=>{let v=Me(r,b,c),_=Me(n,m,g);if((v-r)**2+(_-n)**2>s+1e-10||p(v,_))return;let F=(b+c)*.5,S=(m+g)*.5,z=Math.hypot(c-b,g-m);if(!this.#o(F,S,z*.5,o)){if(p(F,S),z<=Ht){p(b,m),p(c,m),p(b,g),p(c,g),p(F,_),p(v,S);return}c-b>=g-m?(r<=F&&d(b,m,F,g),d(F,m,c,g),r>F&&d(b,m,F,g)):(n<=S&&d(b,m,c,S),d(b,S,c,g),n>S&&d(b,m,c,S))}};return d(i+.32,a+.32,l-.32,u-.32),f?{kind:"moved",foot:f,reason:t}:{kind:"blocked"}}#i(r,n,t){let[o,i,a,l]=this.area,u=Me(r.x+n,o+.32,a-.32),f=Me(r.z+t,i+.32,l-.32),s=u!==r.x+n||f!==r.z+t?"edge":null,p;for(let b=0;b<4;b++){let m=!1;for(let c of this.#e(u,f)){let g=ze(c,u,f);if(g.distance>=g.needed&&!g.inside)continue;if(p=c.id,s="wall",g.inside||g.distance<1e-9)return{...r,limit:s,object:p};let v=(g.needed-g.distance+1e-6)/g.distance;u+=g.dx*v,f+=g.dz*v,m=!0;break}if(!m)break}let d=this.#r(u,f);return typeof d=="string"?{x:r.x,z:r.z,level:r.level,limit:s??d,object:p}:Math.abs(d.level-r.level)>.0625*1.04||Math.hypot(u-r.x,f-r.z)>Math.hypot(n,t)+1e-4?{x:r.x,z:r.z,level:r.level,limit:"slope"}:{...d,limit:s,object:p}}move(r,n,t){let o=Math.hypot(n,t);if(!Number.isFinite(o)||o>2)throw new RangeError("Недопустимый шаг");let i=Math.max(1,Math.ceil(o/.0625)),a={x:r.x,z:r.z,level:r.level,limit:null};for(let l=0;l<i;l++)a=this.#i(a,n/i,t/i);return a}};var Le={x:750,z:361,yaw:-46*Z,pitch:12.5*Z};function Re(e){let r=Math.max(0,Math.min(1,(1.59-e)/1.07));return{...Le,yaw:Le.yaw+r*24*Z,pitch:Le.pitch-r*8*Z}}var Kt=2.16,qt=.24,be=.0021,ge=83*Z;function ke(e,r,n,t,o){return Number(e.has(r)||t!==void 0&&e.has(t))-Number(e.has(n)||o!==void 0&&e.has(o))}function at(e){return{straight:ke(e,"KeyW","KeyS","ArrowUp","ArrowDown"),side:ke(e,"KeyD","KeyA","ArrowRight","ArrowLeft"),turn:ke(e,"KeyL","KeyJ"),tilt:ke(e,"KeyI","KeyK")}}function it(e){return Math.max(-ge,Math.min(ge,e))}var se=class{year;ground;#t;#e;#r;#n=null;#o;constructor(r,n=Le){this.ground=new he(r.heights,r.bounds,r.barriers);let t=this.ground.safe(n.x,n.z);if(!t||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch))throw new Error("Начальная точка недоступна. Проверьте комплект квартала.");this.year=r.year,this.#t=t,this.#e=n.yaw,this.#r=it(n.pitch)}get pose(){let{x:r,z:n,level:t}=this.#t;return{x:r,z:n,y:t+1.7,yaw:this.#e,pitch:this.#r}}get limit(){return this.#n}get obstacle(){return this.#o}get notice(){let{x:r,z:n}=this.#t;return this.ground.distanceToEdge(r,n)<2.1?"Здесь заканчивается доступный участок":this.#n==="water"?"Здесь начинается вода":this.#n==="unknown"?"Нет данных о рельефе":this.#n==="slope"?"Здесь слишком крутой склон":""}look(r,n){if(!Number.isFinite(r)||!Number.isFinite(n))return;let t=this.#e+r;this.#e=Math.atan2(Math.sin(t),Math.cos(t)),this.#r=it(this.#r+n)}step(r,n){if(!Number.isFinite(n)||n<=0)return;let{side:t,straight:o,turn:i,tilt:a}=r,l=Math.min(n,qt);if((i||a)&&this.look(i*l*1.52,a*l*1.28),!t&&!o)return;let u=l*Kt/Math.max(1,Math.hypot(t,o)),f=Math.sin(this.#e),s=Math.cos(this.#e),p=this.ground.move(this.#t,(f*o+s*t)*u,(-s*o+f*t)*u);this.#t=p,this.#n=p.limit,this.#o=p.object}};function st(e,r){let t=new he(e.heights,e.bounds,e.barriers).landing(r.x,r.z);if(t.kind==="blocked")return t;let{x:o,z:i}=t.foot,a=new se(e,{x:o,z:i,yaw:r.yaw,pitch:r.pitch});return{...t,world:a}}var lt="yaroslavl-walk:strelka";function ct(e,r){return`terrain/${e.editions[r].terrain}`}function ut(e,r){if(!e||typeof e!="object"||Array.isArray(e))return!1;let n=e,[t,o,i,a]=r.zone.bounds,l=(u,f,s)=>typeof u=="number"&&Number.isFinite(u)&&u>=f&&u<=s;return Object.keys(n).length===13&&n.version===1&&n.world===r.world&&n.catalogue===r.catalogue&&n.zone===r.zone.name&&n.coordinates===1&&n.axes===r.zone.axes&&$e(n.year)&&n.support===ct(r,n.year)&&l(n.x,t,i)&&l(n.z,o,a)&&l(n.level,-100,1e3)&&l(n.yaw,-Math.PI,Math.PI)&&l(n.pitch,-ge,ge)}function jt(e,r){let{x:n,z:t,yaw:o,pitch:i}=e.pose,a=e.ground.safe(n,t);if(!a)throw new Error("Позиция не подтверждена.");let l={version:1,world:r.world,catalogue:r.catalogue,zone:r.zone.name,coordinates:1,axes:r.zone.axes,year:e.year,x:n,z:t,support:ct(r,e.year),level:a.level,yaw:o,pitch:i};if(!ut(l,r))throw new Error("Недопустимая позиция.");return l}function dt(e,r){if(r.year!==e.year)return!1;let n=r.ground.safe(e.x,e.z);return n!==null&&Math.abs(n.level-e.level)<1e-5}var Se=class{#t;#e;#r;#n=!1;constructor(r,n=()=>window.localStorage){this.#t=n,this.#e=r}read(){if(this.#n)return{kind:"unavailable"};let r;try{r=this.#t().getItem(lt)}catch{return this.#n=!0,{kind:"unavailable"}}if(r===null)return{kind:"empty"};if(!r||r.length>2048)return{kind:"invalid"};try{let n=JSON.parse(r);return ut(n,this.#e)?(this.#r=r,{kind:"candidate",data:n}):{kind:"invalid"}}catch{return{kind:"invalid"}}}save(r){if(this.#n)return!1;let n=JSON.stringify(jt(r,this.#e));if(n===this.#r)return!0;try{return this.#t().setItem(lt,n),this.#r=n,!0}catch{return this.#n=!0,!1}}};var Jt=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyI","KeyJ","KeyK","KeyL"]);function ft(e,r){let n=new Set,t=null,o=!1,i=!1,a=null,l=()=>{n.clear(),t&&e.hasPointerCapture(t.id)&&e.releasePointerCapture(t.id),t=null,a=null,o=!1,i=!1,document.pointerLockElement===e&&document.exitPointerLock()};document.addEventListener("keydown",s=>{if(!(!r.active()||s.metaKey||s.ctrlKey||s.altKey)){if(s.code==="Escape"||s.code==="KeyP"){s.preventDefault(),r.pause();return}if(s.code==="KeyM"&&!s.repeat){s.preventDefault(),r.map();return}Jt.has(s.code)&&(s.preventDefault(),s.repeat||n.add(s.code))}}),document.addEventListener("keyup",s=>n.delete(s.code)),window.addEventListener("blur",r.pause),window.addEventListener("pagehide",r.pause),document.addEventListener("visibilitychange",()=>{document.hidden&&r.pause()}),e.addEventListener("touchstart",s=>{s.cancelable&&r.active()&&s.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",s=>{!r.active()||s.button!==0||document.pointerLockElement===e||(e.focus({preventScroll:!0}),e.setPointerCapture(s.pointerId),t={id:s.pointerId,x:s.clientX,y:s.clientY,moved:!1})});let u=()=>{r.active()&&r.hint("Для обзора ведите мышь с нажатой кнопкой или используйте I J K L")};e.addEventListener("pointerup",s=>{if(!t||t.id!==s.pointerId)return;let p=!t.moved;if(t=null,!r.active()||!p||s.pointerType!=="mouse")return;if(!e.requestPointerLock){u();return}let d={x:s.clientX,y:s.clientY};a=d;let b=()=>{a===d&&(a=null,u())};try{e.requestPointerLock()?.catch(b)}catch{b()}}),e.addEventListener("pointercancel",()=>{t=null}),e.addEventListener("lostpointercapture",()=>{t=null}),document.addEventListener("pointerlockerror",()=>{a&&(a=null,u())}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e){if(!r.active()||!a){document.exitPointerLock();return}i=!0,t=null,r.hint("")}else i&&(i=!1,r.pause())}),document.addEventListener("mousemove",s=>{let p=r.active();if(p&&document.pointerLockElement===e&&i){if(!s.movementX&&!s.movementY)return;if(a){let{x:d,y:b}=a;if(a=null,s.movementX===-d&&s.movementY===-b)return}p.look(s.movementX*be,-s.movementY*be),o=!0}}),e.addEventListener("pointermove",s=>{let p=r.active();if(!p||!t||t.id!==s.pointerId||document.pointerLockElement===e)return;let d=s.clientX-t.x,b=s.clientY-t.y;!t.moved&&Math.hypot(d,b)<3||(p.look(d*be,-b*be),t={id:s.pointerId,x:s.clientX,y:s.clientY,moved:!0},o=!0,r.hint(""))});function f(s,p){s.step(at(n),p);let d=o||n.size>0;return o=!1,d}return{advance:f,clear:l}}var Zt=new TextDecoder("utf-8",{fatal:!0});function mt(e){try{return JSON.parse(Zt.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function pt(e,r,n){M(e.byteLength===r.bytes,n);let t=new Uint8Array(await crypto.subtle.digest("SHA-256",e)),o=Array.from(t,i=>i.toString(16).padStart(2,"0")).join("");return M(o===r.sha256,n),e}async function ht(e,r){let n=new Uint8Array(r),t=e.getReader(),o=0;try{for(;;){let i=await t.read();if(i.done)break;if(o+i.value.byteLength>r)throw await t.cancel(),new Error("Размер данных превышает размер в манифесте.");n.set(i.value,o),o+=i.value.byteLength}}finally{t.releaseLock()}return o===r?n.buffer:n.slice(0,o).buffer}async function gt(e,r,n,t){let o=document.getElementById(`file-${e}`);if(o){let a=o.textContent.trim();M(a.length<=Math.ceil(n/3)*4,e);let l=atob(a),u=new Uint8Array(l.length);for(let f=0;f<l.length;f++)u[f]=l.charCodeAt(f);return u.buffer}if(location.protocol==="file:")throw new Error("Запустите start.py из папки приложения или откройте автономный файл прогулки.");let i;try{let a=`/yaroslavl-walk/${e==="manifest.json"?"walk.json":e}?v=${r.slice(0,16)}`;i=await fetch(a,{signal:t,credentials:"omit",redirect:"error",cache:"default"})}catch{throw t.throwIfAborted(),new Error("Связь прервалась. Проверьте подключение и повторите загрузку.")}if(i.status===410)throw new Error("Прогулка обновилась. Перезагрузите страницу, чтобы открыть новую версию.");if(!i.ok||!i.body)throw new Error(`Файл ${e} недоступен. Повторите загрузку.`);return ht(i.body,n)}async function Qt(e,r,n){let t=0;async function o(){for(;t<e.length;)r.throwIfAborted(),await n(e[t++])}await Promise.all(Array.from({length:Math.min(4,e.length)},o))}function bt(e){for(let r of Object.values(e))r!==e.cover&&r.close();return e.cover}async function xt(e){if(!globalThis.crypto?.subtle||!globalThis.DecompressionStream||!globalThis.createImageBitmap)throw new Error("Для прогулки нужен современный браузер с WebGL 2 и подключение по HTTPS.");let r=await gt("manifest.json","aa4d20fa9519974af5303bb5d16c906b4e5182a3bcd36ad918dd96b05c1ef5a5",16384,e);return Je(mt(await pt(r,{sha256:"aa4d20fa9519974af5303bb5d16c906b4e5182a3bcd36ad918dd96b05c1ef5a5",bytes:r.byteLength},"манифест")),"web")}async function yt(e,r,n,t,o){let i=new AbortController,a=AbortSignal.any([n,i.signal]);a.throwIfAborted();let l=e.editions[r],u=async c=>{let g=e.files[c];return pt(await gt(c,g.sha256,g.bytes,a),g,c)},f=Ze(mt(await u(l.scene)),r);M(f.bounds.every((c,g)=>c===e.zone.bounds[g]),"контур"),a.throwIfAborted(),t(14);let s=q.filter(c=>ie(c)||!o?.(c)),p={},d,b=0,m=!1;try{return await Qt(["geometry",...s],a,async c=>{if(c==="geometry"){let g=new Blob([await u(l.geometry)]).stream().pipeThrough(new DecompressionStream("gzip"));d=Qe(await ht(g,f.byteLength),f)}else{let g=await u(Ke(r,c));a.throwIfAborted();let v=await createImageBitmap(new Blob([g],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"});if(m||a.aborted){v.close();return}p[c]=v,M(v.width>0&&v.width<=4096&&v.height>0&&v.height<=4096,c),c==="cover"&&M(v.width===f.cover[3]&&v.height===f.cover[4],"координаты земли")}!m&&!a.aborted&&t(14+Math.round(70*(++b/(s.length+1))))}),a.throwIfAborted(),M(d&&s.every(c=>p[c]),"комплект"),{scene:f,mesh:d,images:p}}catch(c){m=!0,i.abort();for(let g of Object.values(p))g.close();throw c}}var _e=class{#t;#e=null;#r;#n=!1;constructor(r,n){this.#t=r,this.#r=n}get current(){return this.#t}get pending(){return this.#e?.year??null}cancel(){let r=this.#e;this.#e=null,r?.controller.abort()}dispose(){this.#n||(this.#n=!0,this.cancel(),this.#r.release(this.#t))}select(r){if(this.#n||r===this.pending||(this.cancel(),r===this.current.world.year))return;let n={year:r,controller:new AbortController};return this.#e=n,this.#o(n)}async#o(r){let n=this.#r,t=this.current,o=r.controller.signal,i;try{if(i=await n.prepare(r.year,t.world.pose,o),this.#e!==r)return;if(i.visit.world.year!==r.year)throw new Error("Получен другой год. Проверьте выпуск.");if(await n.nextFrame(o),this.#e!==r)return;try{n.paint(i.visit)}catch(a){throw n.paint(t),a}}catch(a){this.#e===r&&(this.#e=null,r.controller.abort(),n.failed(r.year,a));return}finally{i&&this.#e!==r&&n.release(i.visit)}this.#t=i.visit,this.#e=null;try{n.commit(i.visit,i.message)}finally{n.release(t)}}};function Be(e){return new Promise((r,n)=>{e.throwIfAborted();let t=requestAnimationFrame(()=>{e.removeEventListener("abort",o),r()}),o=()=>{cancelAnimationFrame(t),n(e.reason)};e.addEventListener("abort",o,{once:!0})})}var vt={1911:{title:"Старый собор и колокольня",landmark:"Успенский собор",story:"Две постройки отмечают Стрелку у слияния Волги и Которосли. Слева от старого Успенского собора стоит отдельная колокольня. Собор разрушили в 1937 году.",route:"От колокольни пройдите вдоль южной стены собора. За углом поверните на север, к Митрополичьим палатам. Справа, за склоном, видна Волга."},1962:{title:"Парк на месте собора",landmark:"Парк на Стрелке",story:"На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.",route:"Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги."},2026:{title:"Новый Успенский собор",landmark:"Новый собор",story:"Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.",route:"Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. На севере, у границы участка, стоят Митрополичьи палаты."}};function wt(e){let r=new Set(e.barriers.map(n=>n.id));return{old:r.has(41777),modern:r.has(41778),bell:r.has(7958)}}function Et(e,r){let n=e==="water"?"Берег изменился. Вы на ближайшем сухом месте.":e==="wall"?"На пути препятствие. Вы на ближайшем свободном месте.":"Рельеф изменился. Вы на ближайшем безопасном участке.",{x:t,z:o,yaw:i}=r.pose,a=r.ground.safe(t,o);if(!a)return n;let l=[[0,"вперёд (W)"],[1,"вправо (D)"],[-1,"влево (A)"],[2,"назад (S)"]];for(let[u,f]of l){let s=i+u*Math.PI/2,p=Math.sin(s)*1.6,d=-Math.cos(s)*1.6,b=r.ground.move(a,p,d);if(Math.hypot(b.x-t-p,b.z-o-d)<1e-6)return`${n} Можно пройти ${f}.`}return n}function x(e){let r=document.querySelector(e);if(!r)throw new Error(`Отсутствует элемент интерфейса ${e}`);return r}function Ce(e,r){e.addEventListener("click",n=>{if(n.target!==e)return;let t=e.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&r()})}function Tt(e){let r=x("#eras"),n=x("#stop"),t=x("#awaiting"),o=x("#yearMenu"),i=x("#badge"),a=C.map(m=>x(`.era[data-year="${m}"]`)),l=C[0];function u(m){l=m;let c=vt[m];x(".date span").textContent=`${m} год`,x(".year").textContent=String(m),i.setAttribute("aria-label",`Стрелка, ${m} год. Сменить год`),x("#landmark").textContent=c.landmark,x("#chapter").textContent=c.story,x("#directions").textContent=c.route,x("#now").textContent=`Сейчас · ${m} год`,x("#detailsYear").textContent=`Ярославль · ${m} год`;for(let[g,v]of a.entries())v.setAttribute("aria-pressed",String(C[g]===m))}function f(m,c=0){n.hidden=m===void 0;for(let[g,v]of a.entries())v.toggleAttribute("data-pending",C[g]===m);t.textContent=m?`Загружается ${m} год${c?` · ${c}%`:"…"}`:"Выберите год, чтобы увидеть, как изменилась Стрелка."}function s(){r.open||!e.available()||(e.freeze(),f(),r.showModal(),a[C.indexOf(l)].focus())}function p(){r.open&&(r.close(),f(),e.resume())}function d(){r.open&&(e.cancel(),p())}function b(m){r.open||s(),r.open&&(m===l?d():e.select(m))}for(let[m,c]of a.entries())c.addEventListener("click",()=>b(C[m])),c.addEventListener("keydown",g=>{let v=["ArrowLeft","ArrowUp"].includes(g.code)?-1:["ArrowRight","ArrowDown"].includes(g.code)?1:0;v&&(g.preventDefault(),a[(m+v+a.length)%a.length].focus())});return o.addEventListener("click",s),i.addEventListener("click",s),n.addEventListener("click",d),x("#eraClose").addEventListener("click",d),r.addEventListener("cancel",m=>{m.preventDefault(),d()}),Ce(r,d),document.addEventListener("keydown",m=>{m.ctrlKey||m.metaKey||m.altKey||m.repeat||!e.available()||(m.code==="KeyT"?(m.preventDefault(),r.open?d():s()):/^Digit[123]$/.test(m.code)&&(m.preventDefault(),b(C[Number(m.code.slice(-1))-1])))}),{dialog:r,menu:o,update:u,progress:f,select:b,close:p,cancel:d}}function At(e,r,n,t){let o=e.getContext("2d");if(!o)throw new Error("Браузер не поддерживает карту.");let[i,a,l,u]=r.bounds,[f,s,p]=r.cover,d=e.width,b=e.height,m=Math.min((d-46)/(l-i),(b-46)/(u-a)),c=(d-m*(l-i))/2,g=(b-m*(u-a))/2,v=A=>(A-i)*m+c,_=A=>(A-a)*m+g;o.drawImage(n,(i-f)/p+.5,(a-s)/p+.5,(l-i)/p,(u-a)/p,c,g,v(l)-c,_(u)-g);let F=o.getImageData(0,0,d,b),S=F.data;for(let A=0;A<b;A++)for(let L=0;L<d;L++){let P=(A*d+L)*4,N=L<c||d-L<c||A<g||b-A<g,y=ae(r.heights,i+(L-c)/m,a+(A-g)/m),B=Math.max(0,Math.min(1,(S[P+1]-S[P]+5)/33)),R=y!==null&&y>3.1&&y<19.7&&y%3<.135?21:0,k=y!==null&&y<=.045;S[P]=N?239:k?143:241-44*B-R,S[P+1]=N?231:k?182:221-17*B-R,S[P+2]=N?208:k?192:179-25*B-R,S[P+3]=255}o.putImageData(F,0,0),o.save(),o.beginPath(),o.rect(c,g,d-2*c,b-2*g),o.clip();for(let A of r.barriers){if(o.beginPath(),"circle"in A){let[L,P,N]=A.circle;o.arc(v(L),_(P),7+9*N,0,2*Math.PI),o.fillStyle="#74895c87"}else{for(let[L,P]of A.points)o.lineTo(v(L),_(P));o.closePath(),o.fillStyle="#775034"}o.fill()}o.restore(),o.save(),o.setLineDash([14,9]),o.lineWidth=3,o.strokeStyle="#846537",o.strokeRect(c,g,d-2*c,b-2*g),o.restore();let z=(A,L,P,N="left")=>{o.font="520 26px Golos, sans-serif",o.textAlign=N,o.lineWidth=8,o.strokeStyle="#eee6ce",o.lineJoin="round",o.strokeText(A,v(L),_(P)),o.fillStyle="#2a362c",o.fillText(A,v(L),_(P))},V=wt(r);V.old||V.modern?z("Успенский собор",V.modern?761:748,286):z("Парк",719,282,"center"),V.bell&&z("Колокольня",682,301,"right"),z("Палаты",740,220,"center"),z("Волга",940,219,"right"),o.fillStyle="#453d2f",o.beginPath(),o.moveTo(65,49),o.lineTo(52,97),o.lineTo(65,88),o.lineTo(78,97),o.closePath(),o.fill(),z("С",640,235,"center"),o.fillRect(v(637),_(372),m*50,4),z("50 м",662,369,"center"),o.save(),o.translate(v(t.x),_(t.z)),o.rotate(t.yaw),o.beginPath(),o.moveTo(0,-29),o.lineTo(19,18),o.lineTo(0,11),o.lineTo(-19,18),o.closePath(),o.lineJoin="round",o.lineWidth=8,o.strokeStyle="#fff6e2",o.stroke(),o.fillStyle="#a03e2a",o.fill(),o.restore()}function Mt(e){let r=null,n=0;function t(){r&&e.deleteSync(r),r=null}function o(){if(t(),r=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),!r)throw new Error("Сбой синхронизации WebGL 2.");n=performance.now(),e.flush()}function i(){if(!r)return!0;let a=e.clientWaitSync(r,0,0);if(a===e.TIMEOUT_EXPIRED&&performance.now()-n<15e3)return!1;if(t(),a!==e.ALREADY_SIGNALED&&a!==e.CONDITION_SATISFIED)throw new Error("Видеоустройство не завершило отрисовку кадра. Повторите запуск.");return!0}return{mark:o,clear:t,available:i}}var Lt={mineral:{repeat:!0,mips:!0},relief:{repeat:!0,mips:!0},cover:{repeat:!1,mips:!0},herbs:{repeat:!1,mips:!0},grove:{repeat:!1,mips:!0},clouds:{repeat:!1,mips:!0},reflection:{repeat:!1,mips:!0},soil:{repeat:!0,mips:!0},grass:{repeat:!0,mips:!0},walls:{repeat:!1,mips:!1},landlight:{repeat:!1,mips:!0}},Fe=`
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
`,Rt=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 normalCode;
layout(location=2) in vec4 tint;
layout(location=3) in vec2 st;
layout(location=4) in vec4 anchor;
layout(location=5) in vec4 stretch;
`,tr=`
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`,rr=`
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
}`,nr=`
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`,or=`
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
`,ir=`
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
}`,ar=`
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
}`,kt=`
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
}`,sr=`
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
}`,lr={vertex:`${Fe+Rt}
 out vec3 tintMirror;
 out float height;
 void main(){
   // Vessel coordinates are already in the world frame in YW01.
   vec3 norm=normalCode.xyz/127.;
   height=point.y;
   tintMirror=tint.rgb*tint.rgb*(.28+max(.0,dot(norm,sun))*.8);
   gl_Position=clip*vec4(point*vec3(1.,-1.,1.)-eye,1.);
 }`,fragment:`${Fe}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`};function St(e,r){if(e==="mirror")return lr;let n={masonry:ir,land:ar,grove:kt,meadow:kt,water:sr,sky:"void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}"};return{vertex:Fe+Rt+tr+(e==="sky"?nr:rr),fragment:Fe+or+(r&&e==="land"?`
#define SHARED_MIP
`:"")+n[e]}}var cr={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,premultipliedAlpha:!1};function xe(e){let r=e.getContext("webgl2",cr);if(!r)throw new Error("Для прогулки нужен WebGL 2. Проверьте аппаратное ускорение в настройках браузера или откройте приложение в свежей версии Chrome, Firefox или Edge.");if(r.getParameter(r.MAX_TEXTURE_SIZE)<4096)throw new Error("Для этого квартала нужна поддержка текстур 4096 × 4096 в WebGL 2.");return r}function Ne(e){let r=e.getExtension("WEBGL_debug_renderer_info");return!!(r&&/swiftshader|llvmpipe|software rasterizer/i.test(e.getParameter(r.UNMASKED_RENDERER_WEBGL)))}function ur(e,r,n){let t=St(r,n),o=e.createProgram();if(!o)throw new Error("Не удалось создать графическую программу.");function i(a,l){let u=e.createShader(a);if(!u)throw new Error("Не удалось создать шейдер.");try{e.shaderSource(u,`#version 300 es
${l}`),e.compileShader(u),e.attachShader(o,u)}finally{e.deleteShader(u)}}try{if(i(e.VERTEX_SHADER,t.vertex),i(e.FRAGMENT_SHADER,t.fragment),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){let a=e.getAttachedShaders(o)?.map(u=>e.getShaderInfoLog(u)).join(`
`),l=e.getProgramInfoLog(o);throw new Error(`Ошибка WebGL 2 (${r}). ${a||l}`)}return o}catch(a){throw e.deleteProgram(o),a}}function dr(e){let[r,n,t,o,i]=e;return[r-t/2,n-t/2,1/(o*t),1/(i*t)]}function _t(e,r,n=new Map){let t=xe(e),{mesh:o,images:i,scene:a}=r,l=[],u=Mt(t);l.push(u.clear);function f(){for(let c of l.splice(0).reverse())c()}function s(c,g){if(!c)throw new Error("Не хватило графической памяти для квартала.");return l.push(()=>g(c)),c}function p(c,g){let v=s(t.createBuffer(),_=>t.deleteBuffer(_));return t.bindBuffer(c,v),t.bufferData(c,g,t.STATIC_DRAW),v}try{let g=function(y,B,E,R,k){p(t.ARRAY_BUFFER,B),t.enableVertexAttribArray(y),t.vertexAttribPointer(y,E,R,k,0,0)},P=function(){t.finish();let y=t.getError();if(y!==t.NO_ERROR)throw new Error(`Сбой графики WebGL 2. Код ${y}.`)},N=function(y,B){let E=tt(y,e.width/e.height),R=rt(a.draws,E),k=R.mirror.length>0;t.disable(t.CULL_FACE);let U=!1;for(let[T,ee]of S.entries())t.activeTexture(t.TEXTURE0+T),t.bindTexture(t.TEXTURE_2D,ee);t.activeTexture(t.TEXTURE0+q.length),t.bindTexture(t.TEXTURE_2D,V),t.bindVertexArray(c),t.bindBuffer(t.ARRAY_BUFFER,v);let O=-1,H=0;for(let T of L){T.pass==="mirror"&&k&&(t.bindFramebuffer(t.FRAMEBUFFER,z),t.viewport(0,0,Q.width,Q.height),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT)),T.pass===pe[0]&&(t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT));let ee=R[T.pass];if(ee.length){t.useProgram(T.program),T.hasMirror&&t.uniform1i(T.hasMirror,Number(k)),t.uniform3fv(T.eye,E.eye),t.uniformMatrix4fv(T.clip,!1,E.clip),t.uniform3fv(T.forward,E.forward),t.uniform3fv(T.up,E.up),t.uniform3fv(T.right,E.right),t.uniform1f(T.time,B);for(let K of ee){let I=K.cull==="back";U!==I&&(I?t.enable(t.CULL_FACE):t.disable(t.CULL_FACE),U=I),K.offset!==O&&(O=K.offset,t.vertexAttribPointer(4,4,t.FLOAT,!1,32,O*32),t.vertexAttribPointer(5,4,t.FLOAT,!1,32,O*32+16)),t.drawElementsInstanced(t.TRIANGLES,K.length,t.UNSIGNED_INT,4*K.start,K.count),H++}}}return u.mark(),H};var d=g,b=P,m=N;let c=s(t.createVertexArray(),y=>t.deleteVertexArray(y));t.bindVertexArray(c),p(t.ELEMENT_ARRAY_BUFFER,o.indices),g(0,o.xyz,3,t.FLOAT,!1),g(1,o.normals,4,t.BYTE,!1),g(2,o.paint,4,t.UNSIGNED_BYTE,!0),g(3,o.uv,2,t.UNSIGNED_SHORT,!0);let v=p(t.ARRAY_BUFFER,o.instances);for(let y of[4,5])t.enableVertexAttribArray(y),t.vertexAttribDivisor(y,1);t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1);let _=Ne(t),F=_?null:t.getExtension("EXT_texture_filter_anisotropic"),S=q.map((y,B)=>{let E=Lt[y],R=!ie(y),k=R?n.get(y):void 0,U=k?.texture??t.createTexture();if(!U)throw new Error("Не хватило памяти для материалов квартала.");let O=k??{texture:U,users:0};if(R&&!k&&n.set(y,O),O.users++,l.push(()=>{--O.users===0&&(R&&n.delete(y),t.deleteTexture(U))}),k)return U;let H=i[y];if(!H)throw new Error("Пропущен материал квартала.");let T=t.TEXTURE_2D;return t.activeTexture(t.TEXTURE0+B),t.bindTexture(T,U),t.texImage2D(T,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,H),t.texParameteri(T,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(T,t.TEXTURE_MIN_FILTER,E.mips?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(T,t.TEXTURE_WRAP_S,E.repeat||y==="clouds"||y==="reflection"?t.REPEAT:t.CLAMP_TO_EDGE),t.texParameteri(T,t.TEXTURE_WRAP_T,E.repeat?t.REPEAT:t.CLAMP_TO_EDGE),E.mips&&t.generateMipmap(T),F&&(y==="soil"||y==="grass")&&t.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,t.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),U}),z=s(t.createFramebuffer(),y=>t.deleteFramebuffer(y)),V=s(t.createTexture(),y=>t.deleteTexture(y)),A=s(t.createRenderbuffer(),y=>t.deleteRenderbuffer(y));t.bindFramebuffer(t.FRAMEBUFFER,z),t.activeTexture(t.TEXTURE0+q.length),t.bindTexture(t.TEXTURE_2D,V),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,Q.width,Q.height);for(let y of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,y,t.CLAMP_TO_EDGE);for(let y of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,y,t.LINEAR);if(t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,V,0),t.bindRenderbuffer(t.RENDERBUFFER,A),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,Q.width,Q.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,A),t.bindRenderbuffer(t.RENDERBUFFER,null),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Не удалось подготовить отражения на воде.");t.bindFramebuffer(t.FRAMEBUFFER,null);let L=["mirror",...pe].map(y=>{let B=s(ur(t,y,_),R=>t.deleteProgram(R)),E=R=>t.getUniformLocation(B,R);return t.useProgram(B),q.forEach((R,k)=>{t.uniform1i(E(`${R}Tex`),k)}),t.uniform1i(E("mirrorTex"),q.length),t.uniform3fv(E("sun"),a.sun),t.uniform4fv(E("lightRect"),a.lightRect),t.uniform4fv(E("covering"),dr(a.cover)),{pass:y,program:B,hasMirror:E("hasMirror"),clip:E("clip"),eye:E("eye"),forward:E("forwardAxis"),up:E("upAxis"),right:E("rightAxis"),time:E("time")}});return t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.disable(t.CULL_FACE),t.cullFace(t.BACK),t.frontFace(t.CCW),t.disable(t.BLEND),t.clearColor(0,0,0,0),{render:N,dispose:f,finish:P,available:u.available}}catch(c){throw f(),c}}function Ue(e){e.draw.dispose(),e.cover.close()}function Ft(e,r){let n=new Map,t=Ne(xe(e));async function o(i,a,l,u){let f=await yt(r,i,a,l,s=>n.has(s));try{a.throwIfAborted();let{world:s,message:p}=u(f.scene);l(87);let d=_t(e,f,n);return{visit:{world:s,draw:d,scene:f.scene,cover:bt(f.images),slow:t},message:p}}catch(s){for(let p of Object.values(f.images))p.close();throw s}}return{initial(i,a,l){return o(i?.year??me,a,l,u=>{let f=new se(u,Re(e.clientWidth/e.clientHeight));return i&&dt(i,f)?{world:new se(u,i),message:""}:{world:f,message:i?"Сохранённая позиция недоступна. Вы у начала маршрута.":""}})},change(i,a,l,u){return o(i,l,u,f=>{let s=st(f,a);if(s.kind==="blocked")throw new Error("На участке нет безопасной опоры.");return{world:s.world,message:s.kind==="moved"?Et(s.reason,s.world):""}})}}}var Pt=45e3,Dt="Сохранение недоступно. Прогулка продолжится до закрытия страницы.";function X(e,r){e.textContent!==r&&(e.textContent=r),e.hidden=r.length===0}function fr(e,r,n){let t=e.clientWidth||1,o=e.clientHeight||1,i=r?n?512*288:1920*1080:n?1920*1080:2880*1620,a=Math.min(4096/Math.max(t,o),Math.sqrt(i/(t*o)),Math.max(1,devicePixelRatio)*(r?1:1.55)),l=Math.max(1,Math.round(t*a)),u=Math.max(1,Math.round(o*a));e.width!==l&&(e.width=l),e.height!==u&&(e.height=u)}function It(){let e=x("#view"),r=x("#details"),n=x("#progress"),t=x("#begin"),o=x("#screen"),i=x("#hint"),a=x("#notice"),l=x("#needle"),u=x("#menu"),f=x("#top"),s=x("#commands"),p=x("#walk"),d=x("#retry"),b=x("#feedback"),m=x("#again"),c=null,g,v,_=!1,F=!0,S=!1,z=0,V=0,A="loading",L=0,P=0,N=0,y=-1e4,B=0,E=!1,R=!1,k=null,U=!1;function O(){return A==="walking"&&!r.open&&!I.dialog.open&&c?c.current.world:null}function H(){!c||!g||(g.save(c.current.world)||X(x("#storage"),Dt),S=!1,z=performance.now())}function T(h,w){clearTimeout(V),v=w,m.hidden=!w,b.hidden=!h,x("#message").textContent=h,h&&!w&&(V=window.setTimeout(()=>T(""),7600))}function ee(){ye.clear(),cancelAnimationFrame(L),L=0,X(i,""),X(a,""),A==="walking"&&H(),T("")}function K(){if(c){if(A!=="walking"){I.menu.focus({preventScroll:!0});return}e.focus({preventScroll:!0}),P=performance.now(),y=-1e4,R=E,E=!1,X(a,c.current.world.notice),L=requestAnimationFrame(Ye)}}let I=Tt({available:()=>!!c&&!r.open,freeze:ee,select(h){c&&c.pending!==h&&(I.progress(h),c.select(h))},cancel:()=>c?.cancel(),resume:K});function We(h){X(i,h),B=performance.now()+4900}let ye=ft(e,{active:O,pause:Pe,map:()=>ve(!0),hint:We});function le(h){let w=h==="walking";A=h,document.body.dataset.mode=h,u.hidden=f.hidden=s.hidden=w,p.hidden=!w,x("#actions").hidden=h!=="ready"&&h!=="paused",x("#failure").hidden=h!=="error",x("#loading").hidden=h!=="loading",x("#begin span").textContent=h==="paused"||_?"Продолжить":"Начать прогулку",I.menu.disabled=h==="loading"||h==="error",x("#about").hidden=h==="loading"||h==="error",e.tabIndex=w?0:-1,w||(ye.clear(),X(a,""),X(i,""),cancelAnimationFrame(L),L=0)}function ce(h,w){fr(e,w,h.slow);let D=h.world.pose;h.draw.render(D,N),l.style.transform=`rotate(${-D.yaw}rad)`,A==="walking"&&X(a,h.world.notice)}function ue(h){k?.abort(),k=null,c?.dispose(),c=null,I.close(),T(""),r.open&&r.close(),le("error");let w=h instanceof Error?h.message:"";x("#reason").textContent=/[А-Яа-яЁё]/.test(w)?w:"Не удалось открыть данные квартала. Проверьте комплект прогулки.",d.focus({preventScroll:!0})}function Ye(h){L=0;let w=c?.current;if(!(!w||!O()))try{let D=Math.max(0,(h-P)/1e3);P=h;let te=ye.advance(w.world,D);te&&(!b.hidden&&!v&&T(""),y=h,S=!0),S&&(h-y>400||h-z>=2e3)&&H();let re=h-y<(w.slow?620:190),j=!w.slow&&w.world.pose.x>780;B<h&&!i.hidden&&X(i,""),R||=te||re!==E||j,R&&w.draw.available()&&(N+=Math.min(.1,D),ce(w,re||j),E=re,R=!1),L=requestAnimationFrame(Ye)}catch(D){ue(D)}}function zt(){if(!c||A!=="ready"&&A!=="paused"||r.open||I.dialog.open)return;let h=A==="ready";ye.clear(),F=!1,H(),le("walking"),K(),h&&We(matchMedia("(pointer:coarse)").matches?"Проведите пальцем по сцене для обзора":"Щёлкните по сцене для обзора мышью")}function Pe(){I.cancel();let h=c?.current;if(!(A!=="walking"||!h)){H(),le("paused"),t.focus({preventScroll:!0});try{ce(h,!1)}catch(w){ue(w)}}}function ve(h){if(!c||r.open||I.dialog.open)return;Pe();let w=c?.current;w&&(x("#history").hidden=h,x("#district").hidden=!h,x("#dialogTitle").textContent=h?"Карта квартала":"О реконструкции",h&&At(x("#plan"),w.scene,w.cover,w.world.pose),r.showModal(),r.scrollTop=0)}async function Ve(){if(k||c)return;if(U){x("#reason").textContent="Графический контекст ещё восстанавливается. Повторите запуск через несколько секунд.";return}let h=new AbortController;k=h,le("loading"),n.value=0;let w=window.setTimeout(()=>h.abort(),Pt),D=null;try{let te=xe(e),re=await xt(h.signal);h.signal.throwIfAborted(),g=new Se(re);let j=g.read();X(x("#storage"),j.kind==="unavailable"?Dt:"");let He=j.kind==="candidate"?j.data:void 0,Ge=Ft(e,re);n.value=7;let De=await Ge.initial(He,h.signal,W=>{k===h&&(n.value=W)});D=De.visit,h.signal.throwIfAborted(),_=!!He&&!De.message,F=!_,ce(D,!1),D.draw.finish(),n.value=96,await document.fonts.ready;do await Be(h.signal),h.signal.throwIfAborted();while(!D.draw.available());if(te.isContextLost())throw new Error("Сбой графики. Повторите запуск квартала.");c=new _e(D,{prepare(W,ne,J){let we=AbortSignal.any([J,AbortSignal.timeout(Pt)]);return Ge.change(W,ne,we,Bt=>{we.aborted||I.progress(W,Bt)})},nextFrame:Be,paint(W){ce(W,!1),W.draw.finish()},release:Ue,commit(W,ne){F=!1,E=!1,I.update(W.world.year),H(),I.close(),T(ne)},failed(W,ne){I.close();let J=ne instanceof Error?ne.message:"",we=J.startsWith("Прогулка обновилась")||J.startsWith("На участке нет")?J:J.includes("Повреждены данные")?"Файл не прошёл проверку.":J.includes("Связь")?"Проверьте подключение.":"Прежняя эпоха остаётся доступной.";T(`Не удалось открыть ${W} год. ${we}`,W)}}),I.update(D.world.year),D=null,j.kind==="invalid"?T("Сохранение повреждено или устарело. Вы у начала маршрута."):T(De.message),n.value=100,le("ready")}catch(te){D&&Ue(D),k===h&&ue(h.signal.aborted?new Error("Время загрузки вышло. Проверьте локальный сервер."):te)}finally{clearTimeout(w),k===h&&(k=null)}}t.addEventListener("click",zt),d.addEventListener("click",Ve),x("#pause").addEventListener("click",Pe),x("#map").addEventListener("click",()=>ve(!0)),x("#quickMap").addEventListener("click",()=>ve(!0)),x("#about").addEventListener("click",()=>ve(!1)),x("#close").addEventListener("click",()=>r.close()),Ce(r,()=>r.close()),x("#dismiss").addEventListener("click",()=>T("")),m.addEventListener("click",()=>{v&&I.select(v)}),o.hidden=!document.fullscreenEnabled,o.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{o.hidden=!0}}),document.addEventListener("fullscreenchange",()=>{let h=!!document.fullscreenElement,w=h?"Выйти из полноэкранного режима":"На весь экран";o.title=w,o.setAttribute("aria-label",w),x("#screen use").setAttribute("href",h?"#shrink":"#expand")}),e.addEventListener("webglcontextlost",h=>{h.preventDefault(),U=!0,ue(new Error("Браузер потерял графический контекст. Дождитесь восстановления и повторите запуск."))}),e.addEventListener("webglcontextrestored",()=>{U=!1,x("#reason").textContent="Графика восстановлена. Можно заново открыть квартал."});let Oe=0;return window.addEventListener("resize",()=>{cancelAnimationFrame(Oe),Oe=requestAnimationFrame(()=>{let h=c?.current;if(h)try{if(A==="ready"&&F&&!I.dialog.open){let w=Re(e.clientWidth/e.clientHeight),D=h.world.pose;h.world.look(w.yaw-D.yaw,w.pitch-D.pitch)}ce(h,E&&A==="walking")}catch(w){ue(w)}})}),Ve(),()=>c?.current.world}It();
