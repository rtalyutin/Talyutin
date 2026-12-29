"use strict";(()=>{var hs=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function io(e,t){let n=Math.imul(e+141,374761393)^Math.imul(t+735,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var er=(e,t,n)=>e+(t-e)*n,fs=e=>e-Math.floor(e),Zl=e=>Math.max(0,Math.min(1,e));function yo(e){let t=Zl(e);return t*t*(3-2*t)}function Ne(e,t,n,o=n){let s=e*n,i=t*o,c=Math.floor(s),l=Math.floor(i),h=c&n-1,u=l&o-1,d=c+1&n-1,f=l+1&o-1,p=yo(s-c),m=yo(i-l);return er(er(io(h,u),io(d,u),p),er(io(h,f),io(d,f),p),m)-.5}var Jl=Math.PI*2;function Ql(e,t,n){let o=Ne(t,n,4),s=Ne(t,n,32),i=Ne(t,n,128),c=Ne(t,n,256),l=Math.max(0,-i-.17)*3,h=.13*i+.12*c-.15*l,u=1+h+.1*s,d=7e-4*i+6e-4*c,f;if(e==="brick"||e==="paving"){let p=e==="paving",m=p?18:16,b=p?12:8,v=n*m+(p?.11:.026)*s,x=Math.floor(v),M=(x+m)%m,R=t*b+M%2*.5+(p?.47:.09)*io(M,0)+(p?.12:.025)*s,S=io((Math.floor(R)+b)%b,M),E=Math.abs(fs(R)-.5),F=Math.abs(fs(v)-.5),D=Math.min((.5-E)*(p?1.5:3.1),.5-F)-.054*l,L=yo((D-.014)/(p?.15:.083)),N=(.5-E*E-F*F)*L;d+=(p?.011:.0045)*L+(p?.014:.002)*N+.0017*s,u*=er(p?.61:1.26,.98+.32*(S-.5)+.1*o,L),f=er(.94,p?.59:.77,L)+.13*i}else if(e==="timber"){let p=Math.floor(n*8),m=fs(n*8),b=fs(t+io(p,8))-.5,v=m-.26-.48*io(p,2),x=Math.exp(-b*b*790-v*v*29),M=Ne(t,n,4,16)+x*v*2.7,R=n+.012*M,S=Ne(t,R,8,128),E=Math.sin(Jl*(R*64+.46*Ne(t,R,4,32))),F=yo((Ne(t,R,8,256)-.25)*6),D=yo(Math.min(m,1-m)*12);d+=.004*D+.009*Math.sin(Math.PI*m)+.0016*S-.001*F-.002*x,u=(.97+.25*(io(p,3)-.5)+.24*S+.054*E-.26*F-.19*x+.4*h)*(.56+.44*D),f=.73+.1*S+.16*F}else if(e==="plaster"){let p=Ne(t,n,8)+.53*s+.2*i,m=yo((-p-.31)*7);d+=.0013*s+.002*o-.0013*m,u=1+.63*h+.08*p+.065*o-.105*m,f=.82+.08*s+.09*m}else if(e==="stone"){let p=Ne(t+.043*s,n+.04*o,8,16),m=yo((.048-Math.abs(p+.12))*20);d+=.0023*s+.002*p-.0013*l,u+=.21*p+.12*o-.08*m-.09*l,f=.72+.21*s+.14*l}else{let p=Ne(t,n,64),m=yo((p+.27*i-.17)*5);d+=.006*s+.002*p+.005*m,u+=.25*s+.25*o+.21*p+.14*m-.11*l,f=.91-.24*m+.07*s}return[u,d,f]}async function Fc(e,t){let n=performance.now(),o=e*e,s=new Uint8ClampedArray(o*hs.length*4),i=new Float32Array(o);for(let[c,[l,h,u]]of hs.entries()){let d=c*o;for(let f=0;f<o;f++){(f&2047)===0&&(t?.throwIfAborted(),performance.now()-n>6&&(await(globalThis.scheduler?.yield?.()??new Promise(v=>setTimeout(v,0))),n=performance.now()));let[p,m,b]=Ql(l,(f%e+.5)/e,(Math.floor(f/e)+.5)/e);i[f]=m,s[4*(d+f)]=p*127.5,s[4*(d+f)+3]=b*255}for(let f=0;f<o;f++){let p=f%e,m=i[p+1===e?f+1-e:f+1]-i[p?f-1:f+e-1],b=i[(f+e)%o]-i[(f+o-e)%o];s[4*(d+f)+1]=128+m*e*63.5/h,s[4*(d+f)+2]=128+b*e*63.5/u}}return new Uint8Array(s.buffer)}function tf(e,t,n,o){let s=n?128:256,i=e.TEXTURE_2D_ARRAY;e.activeTexture(e.TEXTURE7),e.bindTexture(i,t),e.texImage3D(i,0,e.RGBA8,s,s,hs.length,0,e.RGBA,e.UNSIGNED_BYTE,o),e.generateMipmap(i),e.texParameteri(i,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(i,e.TEXTURE_MAG_FILTER,e.LINEAR);let c=e.getExtension("EXT_texture_filter_anisotropic");c&&!n&&e.texParameterf(i,c.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,e.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}function ef(e){function t(n){return Object.entries(e).filter(([,s])=>s===n).map(([s])=>"rgb=="+Number.parseInt(s.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${t("plaster")}))return 2;
 if(k==0&&(${t("stone")}))return 3;
 return -1;
}`}var Si=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${hs.map(([,e,t])=>"vec2("+e+","+t+")").join(",")});

// Height gradients are measured per metre. Project onto the real triangle
// using screen derivatives. No tangent stream or shared light changes.
void relief(int layer,vec2 metres,vec3 p,float amount,inout vec3 base,inout vec3 normal,out float rough){
 vec2 uv=metres/periods[layer];
 vec2 ux=dFdx(metres),uy=dFdy(metres);
 vec3 px=dFdx(p),py=dFdy(p);
 // Shift the grain at each timber joint, without changing its mip level.
 if(layer==1)uv.x+=hash(vec2(floor(uv.y*8.),.92));
 vec4 texel=textureGrad(finishes,vec3(uv,float(layer)),ux/periods[layer],uy/periods[layer]);
 float macro=noiseAt(metres*.57)-.5;
 float mottle=noiseAt(metres*2.15)-.5;
 float tone=texel.r*2.;
 float fade=amount*(1.-smoothstep(.06,.32,max(length(ux),length(uy))));
 vec2 slope=(texel.gb*255.-128.)/127.;
 vec3 tangent=cross(py,normal),bitangent=cross(normal,px);
 vec3 gradient=(dot(slope,ux)*tangent+dot(slope,uy)*bitangent)/max(1.e-10,dot(px,tangent));
 float profile=layer==2?.68:layer==4?.71:layer==3?.78:1.;
 normal=normalize(normal-gradient*(fade*profile));
 rough=mix(.85,texel.a,fade);
 base*=1.+profile*((tone-1.)*fade+amount*(.17*macro+.08*mottle));
 if(layer==2){
   float wash=noiseAt(metres*vec2(9.,.81)+.13*mottle);
   base*=1.-.065*fade*smoothstep(.57,.93,wash);
 }
 if(layer==0){
   // Lime joints lose saturation relative to the fired body.
   base=mix(base,vec3(.69,.61,.49),fade*.74*smoothstep(1.12,1.27,tone));
 }
 if(layer==1)base*=1.+vec3(.11,.055,-.04)*macro*amount;
}

float sheen(vec3 n,vec3 v,float rough){
 float h=max(0.,dot(n,normalize(sun+v)));
 return (.019+.065*(1.-rough))*pow(h,mix(65.,9.,rough));
}
`;function Ic(e,t,n,o,s){let{objectVertex:i,objectFragment:c,landVertex:l,landFragment:h}=n,u=M=>M.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),d=u(i).replace("// HISTORICAL_CLASSIFIER",ef(o)),f=[],p,m,b;function v(){b&&e.deleteTexture(b);for(let M of f)e.deleteProgram(M.program)}try{p=new t(e,d,u(c),f),m=new t(e,l,u(h),f),e.flush()}catch(M){throw v(),M}function x(M,R){e.uniform1i(M.at("moving"),Number(R)),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D_ARRAY,b),e.uniform1i(M.at("finishes"),7),e.uniform1f(M.at("detailRange"),s?45:100)}return{finish(M){for(let R of f)R.verify();if(b=e.createTexture(),!b)throw new Error("Material texture unavailable");return tf(e,b,s,M),{objects:p,land:m,bind:x,dispose:v}},dispose:v}}var or={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};var G={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var zc=[719,-282],_c=14,vo=[zc[0]-Math.sqrt(G["T16.02"]**2-_c**2),zc[1]-_c],Dc=G["T16.05"],Pi=[694,-309];function le(e,t){let n=e(...t);if(n===null||!Number.isFinite(n)||n<=0)throw new Error("Нет опоры для объекта 1911 года.");return n}var nr={east:756.16,north:-316.54,angle:1.007404088974};function Jt(e,t){let{east:n,north:o,angle:s}=nr;return[n+e*Math.cos(s)-t*Math.sin(s),o+e*Math.sin(s)+t*Math.cos(s)]}var us=Jt(10.24,14.87);var Ze={from:1911,to:1912},wo=e=>Ze.from<=e&&e<Ze.to;var rf={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},Lc={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},rr={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},sf={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},qc={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},af={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},xo={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},cf={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function Ht(e,t,n,o,s=0){return{id:e,cover:t,...Ze,...n,priority:cf[t],points:o,width:s}}var sr=Ht("sobornaya","square",rf,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),Fi=[sr,Ht("west-yard","court",Lc,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),Ht("school-yard","court",Lc,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),Ht("volga","bank",qc,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),Ht("kotorosl","bank",qc,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),Ht("orchard","turf",rr,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),Ht("north-verge","turf",rr,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),Ht("west-verge","turf",rr,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),Ht("carriage-verge","worn",sf,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),Ht("belfry-verge","turf",rr,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),Ht("lime-verge","turf",rr,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),Ht("through","foot",xo,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),Ht("cathedral","foot",xo,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],G["T18.02"]),Ht("carriage","cart",af,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],G["T18.03"]),Ht("crossing","sand",xo,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),Ht("close","foot",xo,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),Ht("school","sand",xo,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),Ht("south","foot",xo,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),Ht("bypass","foot",xo,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),Ht("riverside","foot",xo,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],jc=G["T17.01"]*G["T17.02"],Cc=Math.atan2(-18.8,35.5),lf={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},Vc={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},Ii=.16*.73,Bc=G["T14.07"]/2+Ii,zi=[{id:"chain-road",...Ze,...lf,a:[676.5-jc*Math.cos(Cc),-281.66-jc*Math.sin(Cc)],b:[676.5,-281.66],spans:G["T17.01"],linked:!0},{id:"portico-south",...Ze,...Vc,a:[732.98,-322.05],b:Jt(-Bc,16.65),spans:6,linked:!1},{id:"portico-north",...Ze,...Vc,a:Jt(Bc,16.65),b:[749.48,-295.8],spans:5,linked:!1}],_i={id:"pendant",...Ze,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},ds={id:"west-door",...Ze,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},Nc=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],Uc=[...new Set([...Fi,...zi,_i,ds].flatMap(e=>e.sources))];var gn={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},ff=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],hf=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function Di(e,t,n){let o=[],s=[],i={routes:o,posts:s};if(e>=1930)return i;function c(l,h,u,d,f=0){o.push({key:l,material:gn[h],width:u,points:d,taper:f})}for(let l of t)if(!(!hf.has(l)||wo(e)&&["green-garden","green-fountain","green-lyceum"].includes(l)))for(let[h,u,d]of n.gardens[l].ways)l==="green-ilyinsky"&&d!==n.gardens[l].ways[0][2]||c(l,l==="green-ruins"?"works":h,u,d);if(e>=1900&&(c("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),e>=1902&&c("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),e>=1905&&e<1918&&c("volga","promenade",6.8,[[374.7,480],[354,531]],3),e>=1902&&t.includes("green-lyceum")){for(let{id:l,cover:h,width:u,points:d,taper:f}of or.ways)c(l,h,u,d,f);s.push([...or.lamp,"lantern"]),wo(e)&&s.push([...us,"lantern"])}return e>=1909&&e<1918&&(s.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),e>=1910&&s.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),i}var Ue=64,de=2,Re=Ue*de+2,bn=Re*Re*4,Oc=(e,t)=>e+16+(t+16)*32,uf=e=>Math.min(1,Math.max(0,e)),Li=(e,t)=>4*(1+e+Re*(1+t));function df(e,t){let n=new Uint8Array(1024),o=1;function s(u,d){let f=Math.floor(u/Ue),p=Math.floor(d/Ue);if(Math.abs(f+.5)>=16||Math.abs(p+.5)>=16)throw new RangeError("street atlas bounds");let m=Oc(f,p);n[m]||(n[m]=o++)}let i=[];for(let u of e){let{points:d,width:f}=u,p=0;for(let m=1;m<d.length;m++){let[b,v]=d[m-1],[x,M]=d[m],R=x-b,S=M-v,E=Math.hypot(R,S);if(!E)continue;i.push({route:u,x:b,y:v,dx:R/E,dy:S/E,start:p,length:E});let F=f/2+2,D=Math.ceil(E/8);for(let L=0;L<=D;L++){let N=b+R*L/D,X=v+S*L/D;for(let J of[-F-4,F+4])for(let O of[-F-4,F+4])s(N+J,X+O)}p+=E}u.length=p}for(let{x:u,y:d}of t)for(let f of[-18,18])for(let p of[-18,18])s(u+f,d+p);if(o>255)throw new RangeError("street atlas capacity");let c=new Uint8Array(o*bn),l=[];for(let u=0;u<1024;u++){let d=n[u];if(!d)continue;let f=u%32,p=Math.floor(u/32);c[4*(f+p*Re)]=d,l.push({x:(f-16)*Ue,y:(p-16)*Ue,offset:d*bn,blocks:new Uint8Array(Re*Re)})}function h(u,d){let f=Math.floor(u/Ue),p=Math.floor(d/Ue);if(f<-16||f>=16||p<-16||p>=16)return 0;let m=n[Oc(f,p)];return m?m*bn+Li(Math.floor(de*(u-f*Ue)),Math.floor(de*(d-p*Ue))):0}return{data:c,pages:l,segments:i,locate:h,count:o}}function pf({data:e,pages:t,segments:n}){for(let{x:o,y:s,dx:i,dy:c,length:l,start:h,route:u}of n){let{width:d,taper:f,material:p}=u,m=d*.5+1;for(let b of t){let v=o-b.x,x=s-b.y,M=Math.max(-1,Math.floor((v+Math.min(0,i*l)-m)*de)),R=Math.max(-1,Math.floor((x+Math.min(0,c*l)-m)*de)),S=Math.min(Re-2,Math.ceil((v+Math.max(0,i*l)+m)*de)),E=Math.min(Re-2,Math.ceil((x+Math.max(0,c*l)+m)*de));if(!(S<M||E<R))for(let F=R;F<=E;F++)for(let D=M;D<=S;D++){let L=(D+.5)/de-v,N=(F+.5)/de-x,X=Math.min(l,Math.max(0,L*i+N*c)),J=Math.hypot(L-X*i,N-X*c);if(J>=m)continue;let O=f?uf(Math.min(h+X,u.length-h-X)/f):1,W=b.offset+Li(D,F);O*(m-J)<=e[W]*e[W+1]/7650||(e[W]=Math.round((m-J)*30),e[W+1]=Math.round(O*255),e[W+2]=Math.max(0,Math.round((p===gn.promenade?4+c*L-i*N:J)*28)),e[W+3]=p)}}}}function qi({data:e,bottom:t}){let n=1/0,o=-1/0,s=1/0,i=-1/0,c=Math.max(1,t+.65);for(let h=0;h<e.length;h+=4)e[h+2]>c||(n=Math.min(n,e[h]),o=Math.max(o,e[h]),s=Math.min(s,e[h+1]),i=Math.max(i,e[h+1]));if(n>o)return[];if(Math.max(o-n,i-s)<55||Math.min(o-n,i-s)<3)return[[n,s,o,i]];let l=[];for(let h=0;h<e.length;h+=12)Math.min(e[h+2],e[h+6],e[h+10])>c||l.push([Math.min(e[h],e[h+4],e[h+8]),Math.min(e[h+1],e[h+5],e[h+9]),Math.max(e[h],e[h+4],e[h+8]),Math.max(e[h+1],e[h+5],e[h+9])]);return l}function mf(e,t,n,o,s,i,c,l,h){for(let[u,d,f,p]of l){let m=(u+f)*.5*i,b=(d+p)*.5*c,v=t-e.x+o*m-s*b,x=n-e.y+s*m+o*b,M=(f-u)*.5*i+.21,R=(p-d)*.5*c+.21,S=Math.abs(o)*M+Math.abs(s)*R,E=Math.abs(s)*M+Math.abs(o)*R,F=Math.max(-1,Math.floor((v-S)*de)),D=Math.min(Re-2,Math.ceil((v+S)*de)),L=Math.max(-1,Math.floor((x-E)*de)),N=Math.min(Re-2,Math.ceil((x+E)*de));if(!(D<F||N<L))for(let X=L;X<=N;X++)for(let J=F;J<=D;J++){let O=(J+.5)/de-v,W=(X+.5)/de-x;if(Math.abs(O*o+W*s)>M||Math.abs(W*o-O*s)>R)continue;let V=Li(J,X)/4;e.blocks[V]=Math.max(e.blocks[V],h)}}}function bf({meta:e,forms:t},n,o,s,i,c){let l=n.positions,h=new Map;if(i.pages.length){for(let u=1;u<=e.count;u++){let d=u*16;if(o<l[d+11]||o>=l[d+15])continue;let f=l[d],p=l[d+1],m=s(u),b=m[0],v=t.get(b);if(!v||m[6]==="navigation"||b==="reed")continue;if(b==="park-light"&&f>=-300&&f<=-210&&p>=280&&p<=510){(o>=1909&&o<1918||o>=1924&&o<1930)&&c.push({x:f,y:p,z:l[d+2]+3.85*l[d+6],type:"existing",id:u});continue}let x=l[d+4],M=l[d+5],R=v.radius*Math.max(x,M)+1;if(!(f+R<-1024||f-R>1024||p+R<-1024||p-R>1024)){for(let S of i.pages)if(!(f+R<S.x||p+R<S.y||f-R>S.x+Ue||p-R>S.y+Ue)){if(!h.has(b)){let E=["tree","garden","grove","avenue"].includes(m[6])||["garden-lime","orchard-apple","garden-spruce"].includes(b);h.set(b,E?[[-.24,-.24,.24,.24]]:qi(v))}mf(S,f,p,Math.cos(l[d+3]),Math.sin(l[d+3]),x,M,h.get(b),v.top*l[d+6]>1.8?2:1)}}}for(let{offset:u,blocks:d}of i.pages)for(let f=0;f<d.length;f++)d[f]&&(i.data[u+4*f+1]=0)}}function gf(e,t){let n=[];for(let s of e.pages)n[s.offset/bn]=s.blocks;function o(s,i){let c=e.locate(s,i);return c&&n[Math.floor(c/bn)][c%bn/4]===2}for(let s=0;s<t.length;s++){let i=t[s],c=32+s;i.row=c;for(let l=-1;l<=128;l++){let h=(l+.5)*Math.PI/64,u=Math.cos(h),d=Math.sin(h),f=.25;for(;f<16&&!o(i.x+f*u,i.y+f*d);)f+=.25;e.data[4*(l+1+c*Re)]=Math.round(f*255/16)}}}function $c(e,t,n,o,s){let{routes:i,posts:c}=Di(n,t.gardens,e.plan),l=c.map(([b,v,x])=>({x:b,y:v,z:t.surface.level(b,v)+(x==="arc"?5.15:3.45),type:x}));s&&l.push(s);let h=df(i,l);pf(h),bf(e,t,n,o,h,l),gf(h,l);let{data:u,count:d,locate:f}=h;function p(b,v){let x=f(b,v);if(!(!x||u[x]<=17||u[x+1]<=35)){if(u[x+3]!==gn.verge||c.some(([M,R])=>(M-b)**2+(R-v)**2<.32**2))return"sealed";if(u[x]>32&&u[x+1]>94)return"yard"}}let m=ff.filter(([b])=>i.some(v=>v.key===b));return{data:u,count:d,side:Re,lights:l,habitat:p,locate:f,visits:m,routes:i}}function yf(e){let t=e*e,n=new Uint8ClampedArray(t*4),o=new Float32Array(t),s=7721,i=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),c=14,l=16,h=Array.from({length:c*l},()=>[.14+.72*i(),.14+.72*i(),i()]);for(let d=0;d<e;d++)for(let f=0;f<e;f++){let p=(f+.5)/e*c,m=(d+.5)/e*l,b=Math.floor(p),v=Math.floor(m),x=1/0,M=1/0,R=0;for(let J=v-1;J<=v+1;J++)for(let O=b-1;O<=b+1;O++){let[W,V,C]=h[(O+c)%c+(J+l)%l*c],U=(p-O-W)**2+(m-J-V)**2;U<x?(M=x,x=U,R=C):U<M&&(M=U)}let S=Math.sqrt(x),E=Math.sqrt(M)-S,F=.49+.19*R,D=Math.min(1,Math.max(0,Math.min(E*.61-.012,F-S)*5.15)),L=D*(2-D),N=i()-.5,X=d*e+f;o[X]=.0017*N+(.012+.012*R)*L*(1-.77*x),n[X*4]=128*(.69+L*(.205+.405*R-.113*x)+.18*N),n[X*4+3]=255*(.96-L*(.12+.21*R)+.054*N)}let u=127*e/(2*2.56);for(let d=0;d<e;d++)for(let f=0;f<e;f++){let p=d*e+f;n[p*4+1]=128+(o[d*e+(f+1)%e]-o[d*e+(f+e-1)%e])*u,n[p*4+2]=128+(o[(d+1)%e*e+f]-o[(d+e-1)%e*e+f])*u}return new Uint8Array(n.buffer)}function Gc(e,t){let n=e.createTexture(),o=t?128:256;e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,o,0,e.RGBA,e.UNSIGNED_BYTE,yf(o)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR);let s=e.getExtension("EXT_texture_filter_anisotropic");return s&&e.texParameterf(e.TEXTURE_2D,s.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t?2:4,e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),e.generateMipmap(e.TEXTURE_2D),n}var Hc=`
uniform sampler2D roundStone;
vec4 streetSection(vec2 p){
  vec2 cell=floor(p/64.);
  if(any(greaterThanEqual(abs(cell+.5),vec2(16.))))return vec4(0.);
  int page=int(round(texelFetch(blocks,ivec3(ivec2(cell)+16,0),0).r*255.));
  if(page==0)return vec4(0.);
  vec2 local=(p-cell*64.)*2.+1.;
  vec3 s=textureLod(blocks,vec3(local/130.,float(page)),0.).rgb;
  float kind=round(texelFetch(blocks,ivec3(ivec2(local),page),0).a*255.);
  return vec4(s.r*8.5-1.,s.g,s.b*(255./28.),kind);
}

void roundedStone(vec3 p,float detail,inout vec3 coat,inout vec3 normal,out float rough){
  vec2 xy=p.xy;
  vec2 warp=vec2(noiseAt(xy*.55),noiseAt(xy*.43+9.));
  vec2 uv=(xy+.218*warp)/2.56;
  vec4 s=textureGrad(roundStone,uv,dFdx(xy)/2.56,dFdy(xy)/2.56);
  vec2 slope=(s.gb*255.-128.)/127.;
  float value=2.*s.r-1.;
  float warmth=noiseAt(xy*.73)+s.a-.5;
  coat=mix(vec3(.413,.411,.398),vec3(.564,.488,.394),clamp(warmth,0.,1.));
  float dust=.23*smoothstep(.51,.85,noiseAt(xy*.28)+.14*(warp.x-.5));
  coat*=1.+detail*value+.16*(noiseAt(xy*2.33)-.5);
  coat=mix(coat,vec3(.625,.532,.397),dust);
  coat+=vec3(.068,.021,-.076)*(s.a-.77)*detail*2.;
  normal=normalize(normal-vec3(slope,0.)*detail*.94);
  rough=s.a;
}

void streetFinish(vec4 s,vec3 p,float amount,float fine,inout vec3 paint,inout vec3 n,out float rough){
  int kind=int(s.w);
  vec2 q=p.xy;
  float lateral=s.z;
  float variation=noiseAt(q*.88)-.5;
  float speckle=noiseAt(q*3.7)-.5;
  float footprint=max(length(dFdx(q)),length(dFdy(q)));
  vec3 coat;
  vec3 normal=n;
  rough=.86;
  if(kind==5||kind==6){
    roundedStone(p,fine,coat,normal,rough);
    // Darker drainage channel, narrow stone lip and a smoother, separately
    // surfaced pavement. Never coat the carriageway in asphalt.
    if(kind==5){
      float d=lateral-4.6+.032*variation;
      float aa=min(.48,.022+fwidth(d)*.65);
      float gutter=1.-smoothstep(.064,.19+aa,abs(d+.16));
      float kerb=1.-smoothstep(.044,.098+aa,abs(d-.045));
      float walk=smoothstep(.12-aa,.12+aa,d);
      vec3 path=vec3(.328,.315,.288)*(1.+.19*variation+.12*speckle+.14*noiseAt(q*.28));
      coat=mix(coat*(1.-.35*gutter),path,walk);
      coat=mix(coat,vec3(.55,.524,.47)*(.89+.17*variation),kerb);
      vec2 dxy=vec2(dFdx(d),dFdy(d));
      float bevel=.33*(smoothstep(-.11,.01,d)-smoothstep(.01,.15,d));
      vec2 outward=(dxy.x*dFdx(q)+dxy.y*dFdy(q))/max(1.e-6,dot(dxy,dxy));
      normal=normalize(mix(normal,n,walk*.91+kerb*.08)-vec3(clamp(outward,vec2(-1.),vec2(1.))*bevel*fine,0.));
      rough=mix(rough,.92,walk);
    }else{
      // Dust in a broad crossing blends into its unpaved surroundings.
      coat=mix(coat,vec3(.67,.576,.421),.15+.17*variation+.25*(1.-smoothstep(.3,2.4,s.x)));
    }
    float track=1.-smoothstep(.05,.215,abs(abs(lateral-1.86)-.72+.12*variation));
    coat*=1.-track*.061;
  }else if(kind==8){
    float grass=smoothstep(.09,.91,s.x+.71*variation+.56*speckle);
    coat=mix(vec3(.507,.435,.301),vec3(.341,.396,.208),.54+.46*grass);
    coat*=1.+variation*.29+speckle*.14;
    relief(4,q,p,fine*.36,coat,normal,rough);
  }else if(kind==7 && lateral>5.21){
    // The cross-grain axis points along the walk. PR4 timber has eight
    // courses per 1.76 m, so each plank advances by 22 cm.
    vec2 board=vec2(dot(q,vec2(.92658,.37608)),dot(q,vec2(-.37608,.92658)));
    float seam=1.-smoothstep(.042,.19,footprint);
    float boardTint=hash(vec2(3.7,floor(board.y/.22)))-.5;
    coat=vec3(.585,.513,.416)*(1.+.23*boardTint*seam+.085*variation);
    relief(1,board,p,fine,coat,normal,rough);
    // The worn walking line is lighter than the grain near the ends.
    float joint=min(lateral-5.3,7.37-lateral);
    coat*=.74+.26*smoothstep(0.,.07,joint)+.082*smoothstep(.17,.6,joint);
    float aa=clamp(footprint*.55,.012,.09);
    coat=mix(vec3(.682,.591,.451)*(1.+variation*.17),coat,smoothstep(-aa,aa,lateral-5.3));
  }else{
    // Packed earth, foot-worn sand, or exposed ground in the existing
    // clearance phase. Ruts belong to cart approaches only.
    bool sand=kind==3||kind==7;
    coat=sand?vec3(.703,.612,.462):kind==4?vec3(.480,.394,.308):vec3(.558,.449,.319);
    if(kind==1)coat=mix(coat,paint,.21);
    float worn=smoothstep(-.3,.86,s.x+.39*variation+.118*speckle);
    coat*=.85+.15*worn+.15*variation+.083*speckle;
    // Exposed aggregate at foot level. The centre is worn smooth and a
    // little compacted grit accumulates at the shoulders and on work sites.
    float small=1.-smoothstep(.013,.079,footprint);
    if(small>0.){
      vec4 grit=textureGrad(roundStone,q*1.89,dFdx(q)*1.89,dFdy(q)*1.89);
      float exposed=small*smoothstep(.43,.83,noiseAt(q*3.14)+.15*(1.-worn));
      coat*=1.+(grit.r*2.-1.)*exposed*.71;
      normal=normalize(normal-vec3((grit.gb-.5)*.69*exposed,0.));
    }
    if(kind==2||kind==4){
      float rut=abs(lateral-.69+.085*variation);
      coat*=1.-.155*(1.-smoothstep(.017,.147,rut))*smoothstep(.2,1.1,s.x+.51);
    }
    if(kind==4){
      float rubble=smoothstep(.65,.86,noiseAt(q*6.25)+.15*variation);
      coat=mix(coat,vec3(.57,.336,.206),rubble*.72*fine);
    }
    relief(4,q,p,fine*.92,coat,normal,rough);
  }
  paint=mix(paint,coat,amount);
  n=normalize(mix(n,normal,amount));
}
`;var ir=6,Wc=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,No=Wc+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${ir}];
uniform vec2 lampGainId[${ir}];

vec3 afterDark(vec3 p,vec3 n,vec3 base,float shadow,int objectId){
  vec3 light=vec3(.165,.206,.296)*(.75+.25*max(0.,n.z))*(.81+.19*shadow);
  vec3 emission=vec3(0.);
  for(int i=0;i<litCount;i++){
    vec3 toLamp=pools[i].xyz-p;
    float d2=dot(toLamp,toLamp);
    bool amber=pools[i].w<0.;
    float radius=amber?10.:16.;
    if(d2>=radius*radius)continue;
    vec3 hue=amber?vec3(1.,.659,.331):vec3(1.,.887,.692);
    if(objectId>0 && int(lampGainId[i].y)==objectId && abs(toLamp.z)<.208)
      emission=hue*lampGainId[i].x;
    float theta=atan(-toLamp.y,-toLamp.x+.000001)*.15915494;
    vec2 uv=vec2(fract(theta)*128.+1.,abs(pools[i].w)+.5)/130.;
    float wall=textureLod(blocks,vec3(uv,0.),0.).r*16.;
    float visible=1.-smoothstep(wall+.12,wall+.93,length(toLamp.xy));
    float fade=1.-smoothstep(.32*radius*radius,radius*radius,d2);
    float incidence=max(0.,dot(n,toLamp)*inversesqrt(max(.01,d2)));
    float hood=mix(.23,1.,smoothstep(-.56,1.6,toLamp.z));
    float foot=smoothstep(.13,.52,length(toLamp.xy));
    float gain=(amber?13.6:32.)/(d2+6.)*hood*mix(.46,1.,foot);
    light+=hue*(lampGainId[i].x*visible*fade*gain*(.13+.87*incidence));
  }
  vec3 rgb=base*light+emission;
  vec3 ray=p-eye;
  float fog=1.-exp(-length(ray)*.00042);
  return mix(rgb,nightAir(normalize(ray)),fog);
}
`;function vf(e){let t=[],n=0,o=(l,h,u)=>[Math.cos(l)*h,Math.sin(l)*h,u];function s(l,h,u,d){let f=h[0]-l[0],p=h[1]-l[1],m=h[2]-l[2],b=u[0]-l[0],v=u[1]-l[1],x=u[2]-l[2],M=p*x-m*v,R=m*b-f*x,S=f*v-p*b,E=Math.max(1e-8,Math.hypot(M,R,S));for(let F of[l,h,u])t.push(...F,M/E,R/E,S/E,d)}function i(l,h,u,d=0,f=10){for(let p=0;p<f;p++){let m=Math.PI*2*p/f+.33,b=Math.PI*2*(p+1)/f+.33,v=o(m,l,n),x=o(b,l,n),M=o(b,h,u),R=o(m,h,u);s(v,x,M,d),s(v,M,R,d)}n=u}n=-.24;let c=e?5.15:3.45;if(i(.178,.178,.12,1),i(.178,.122,.175),i(.122,.103,.55),i(.103,.117,.59,1),i(.117,.075,.66),i(.075,.049,c-.57),i(.052,.081,c-.52,1),i(.081,.071,c-.45),i(.071,.149,c-.27),e)i(.148,.173,c-.195,1),i(.173,.238,c-.073,2),i(.238,.21,c+.13,2),i(.21,.139,c+.216,2),i(.139,.337,c+.24),i(.337,.099,c+.37);else{i(.14,.221,c-.228,1,4),i(.221,.214,c-.2,0,4);let l=n;i(.207,.297,c+.218,2,4);for(let h=0;h<4;h++){let u=Math.PI*.5*h+.33,d=o(u-.075,.224,l),f=o(u+.075,.224,l),p=o(u+.058,.312,n),m=o(u-.058,.312,n);s(d,f,p,0),s(d,p,m,0)}i(.31,.323,c+.25,1,4),i(.323,.35,c+.272,0,4),i(.35,.073,c+.438,0,4)}return i(.082,.068,n+.068,1),i(.068,0,n+.103),new Float32Array(t)}var Yc=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,xf=Yc+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,wf=`
in vec3 p;
flat in float c, part;
uniform bool nocturne, electric;
out vec4 color;
void main(){
  vec3 metal=part<.5 ? vec3(.132,.157,.154):vec3(.243,.219,.168);
  vec3 albedo=part>1.5 ? vec3(.646,.661,.591) : metal;
  vec3 rgb=albedo*(vec3(.56,.63,.72)+max(0.,c)*illumination(p,c)*vec3(.94,.79,.58));
  if(nocturne){
    rgb=part>1.5 ? (electric?vec3(1.,.955,.78):vec3(1.,.819,.451)):metal*vec3(.335,.353,.41);
  }
  color=vec4(rgb,1.);
}
`,Mf=`
layout(location=3) in vec4 source;
out vec2 uv;
flat out float amber;
void main(){
  int i=gl_VertexID;
  uv=vec2(i==1 || i==2 || i==4 ? 1.:-1., i==2 || i==4 || i==5 ? 1.:-1.);
  amber=source.w;
  vec3 q=source.xyz;
  gl_Position=project(q+(rightAxis*uv.x+upAxis*uv.y)*mix(1.04,.71,amber));
}
`,Tf=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function Kc(e,t,n,{header:o,lens:s,skyVertex:i,shadowLight:c,depthFragment:l}){let h=new t(e,o+s+Yc+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",l),u=new t(e,o+s+xf,o+s+c+wf),d=new t(e,o+s+Mf,o+Tf),f=new t(e,i,o+Wc+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),p=Gc(e,n),m=new Map;function b(v){if(!m.has(v)){let x=vf(v==="arc"),M=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferData(e.ARRAY_BUFFER,x,e.STATIC_DRAW),m.set(v,{buffer:M,vertices:x.length/7})}return m.get(v)}return{compact:n,detailProgram(v,x){return new t(e,o+s+v,x?o+s+c+No+x:l)},mesh:b,paving:p,depth:h,posts:u,glow:d,sky:f,dispose(){e.deleteTexture(p);for(let{buffer:v}of m.values())e.deleteBuffer(v);for(let v of[h,u,d,f])e.deleteProgram(v.program)}}}function Xc(e,t,n){let o=e.createVertexArray(),s=e.createBuffer();if(e.bindVertexArray(o),t){e.bindBuffer(e.ARRAY_BUFFER,t.buffer);for(let i=0;i<3;i++)e.enableVertexAttribArray(i),e.vertexAttribPointer(i,i===2?1:3,e.FLOAT,!1,28,i*12)}return e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array(n),e.STATIC_DRAW),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,16,0),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),{draw(){e.bindVertexArray(o),e.drawArraysInstanced(e.TRIANGLES,0,t?.vertices??6,n.length/4),e.bindVertexArray(null)},dispose(){e.deleteVertexArray(o),e.deleteBuffer(s)}}}var ar=class{constructor(t,n,o,s,i){this.gl=t,this.programs=n,this.square=i;let{data:c,count:l,side:h,lights:u,habitat:d,visits:f}=s;this.visits=f,this.habitat=d,this.lights=u,this.barriers=u.filter(m=>!m.id&&m.type!=="pendant").map(({x:m,y:b})=>[m,b,m,b,.15]),this.field=t.createTexture();let p=t.TEXTURE_2D_ARRAY;t.bindTexture(p,this.field),t.texImage3D(p,0,t.RGBA8,h,h,l,0,t.RGBA,t.UNSIGNED_BYTE,c),t.texParameteri(p,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(p,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(p,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(p,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.groups=new Map;for(let m of["lantern","arc"]){let b=u.filter(v=>v.type===m).flatMap(({x:v,y:x})=>[v,x,o.surface.level(v,x),0]);b.length&&this.groups.set(m,Xc(t,n.mesh(m),b))}u.length&&(this.halo=Xc(t,null,u.flatMap(({x:m,y:b,z:v,type:x})=>[m,b,v,+(x==="lantern")])))}pools=new Float32Array(ir*4);gains=new Float32Array(ir*2);prepare(t,n){if(this.night=n,this.active=0,!n||!this.lights.length)return;let[o,s,i]=t.eye,c=this.programs.compact?70:120,l=this.lights.map(h=>({...h,d:Math.hypot(o-h.x,s-h.y,i-h.z)})).filter(h=>h.d<c).sort((h,u)=>h.d-u.d).slice(0,this.programs.compact?4:ir);for(let h of l){let u=this.active++;this.pools.set([h.x,h.y,h.z,h.type==="lantern"?-h.row:h.row],u*4),this.gains.set([Math.min(1,(c-h.d)/(c*.32)),h.id??0],u*2)}}bind(t,n=!1){let o=this.gl;o.uniform1i(t.at("nocturne"),Number(this.night)),o.uniform1i(t.at("litCount"),this.active),this.active&&(o.uniform4fv(t.at("pools[0]"),this.pools),o.uniform2fv(t.at("lampGainId[0]"),this.gains)),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D_ARRAY,this.field),o.uniform1i(t.at("blocks"),8),n&&(t.sampler("roundStone",9,this.programs.paving),o.uniform1i(t.at("sobornaya"),+!!this.square),t.sampler("squareMap",10,this.square?.texture??this.programs.paving))}draw(t,n,o=!1){if(this.square?.draw(t,n,o),!this.lights.length)return;let s=this.gl,i=o?this.programs.depth:this.programs.posts;i.use(t,n.centre,n.span),o||(s.uniform1i(i.at("nocturne"),Number(this.night)),i.sampler("shade",3,n.shadows.depth));for(let[c,l]of this.groups)o||s.uniform1i(i.at("electric"),+(c==="arc")),l.draw()}glow(t,n){if(!this.night||!this.halo)return;let o=this.gl;this.programs.glow.use(t,n.centre,n.span),o.depthMask(!1),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),this.halo.draw(),o.blendFunc(o.ONE,o.ZERO),o.disable(o.BLEND),o.depthMask(!0)}dispose(){this.square?.dispose(),this.gl.deleteTexture(this.field),this.halo?.dispose();for(let t of this.groups.values())t.dispose()}};var Uo=Math.PI,ms=2*Uo,ji=2.39996323,ao=3;function yn(e){let t=Math.imul(e^e>>>16,73244475);return t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function Oo(e){let t=e|0;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}var _t=(e,t)=>e.map((n,o)=>n+t[o]),Se=(e,t)=>e.map(n=>n*t),Ge=(e,t,n)=>e.map((o,s)=>o+(t[s]-o)*n),Oe=(e,t)=>e.map((n,o)=>n-t[o]),ps=([e,t,n],[o,s,i])=>[t*i-n*s,n*o-e*i,e*s-t*o],$e=e=>Se(e,1/Math.max(1e-4,Math.hypot(...e))),Lt=(e,t,n)=>[Math.cos(e)*t,Math.sin(e)*t,n],cr=[0,0,1],$o={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},Pe=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function vn(e,t){let[n,o,s,i,c]=$o[e],l=Oo(83409+t*2307+e.charCodeAt(0)*161),h=(V,C)=>V+(C-V)*l(),u=e==="hanging",d=e==="slender",f=e==="spire",p=e==="open",m=e==="fruit",b=e==="thicket",v=s*(.85+.13*t),x=i*(.94+.087*t),M=[],R=[];function S(V,C,U){M.push({points:V,radii:C,order:U})}function E(V,C,U,rt,tt){let st=[],ct=f?4:6;for(let Q=0;Q<ct;Q++){let ut=Q%2===0?1:-1,ft=Q===0?0:ut*h(.44,1.69)*(1+Q*.08),pt=rt+(Q===0?.1:h(-.89,.74)),xt=U*h(.66,1.14)*(Q>3?.78:1),bt=Lt(C+ft,Math.cos(pt)*xt,Math.sin(pt)*xt),zt=Lt(C+ft+Uo/2,1,0),St=Q===0?h(-.28,.28):ut*h(.15,1.12),Zt=_t(Se(zt,Math.cos(St)),Se($e(ps(bt,zt)),Math.sin(St)));st.push({forward:bt,across:Se(Zt,xt*h(.455,.689)),bend:xt*(tt+h(.08,.31)),tile:l()>.5?1:0,gain:h(.8,1.15)})}R.push({p:V,sprays:st})}let F=h(0,ms),D=h(.07,.22)*o*(f?.38:1),L=V=>{let C=Math.max(0,V/n);return _t(Lt(F,D*C,V),Lt(F+1.97,o*(m?.096:.057)*Math.sin(9*C+t)*Math.min(1,C*3.9),0))},N=V=>x*Math.pow(Math.max(.001,1-V),.76),X=f?.995:p?.891:e==="fruit"?.665:.823,J=[-.62,0,.11,Math.min(.44,.76*v*n),v*n];for(let V=1;V<=7;V++)J.push(n*(v+(X-v)*V/7));let O=J.map(L),W=V=>{let C=J.findIndex(U=>U>=V);return C<1?C<0?O.at(-1):O[0]:Ge(O[C-1],O[C],(V-J[C-1])/(J[C]-J[C-1]))};S(O,J.map((V,C)=>C<4?x*[1.39,1.57,1.3,1.065][C]:N(V/n/X)),0);for(let V=0;V<6;V++){let C=F+V*ji,U=x*h(1.8,2.45);S([_t(L(.23),Lt(C,x*.54,h(.04,.27))),Lt(C,U*.53,.09),Lt(C,U,-.1)],[x*.53,x*.43,.014],1)}if(f||p){for(let V=0;V<c;V++){let C=V/c,U=f?6:5;for(let rt=0;rt<U;rt++){let tt=n*(v+(X-v)*C)+h(-.023,.023)*n,st=F+ji*V+ms*rt/U+h(-.24,.24),ct=o*h(.61,.87)*(f?1-.89*C:.96-.42*C*C),Q=W(tt),ut=n*(f?-.006-.031*Math.min(1,C*5)+.055*C:h(.05,.115)),ft=_t(Q,Lt(st-.12,ct*.48,ut*.47-(f?.31:.12))),pt=_t(Q,Lt(st,ct,ut));S([Q,ft,pt],[.063*(1-.64*C),.031,.006],2);let xt=o*(f?.36:.426)*(1-.57*C);E(Ge(ft,pt,.43),st,xt,f?.14:.53,f?.23:.04),C<.87&&E(ft,st+h(-.6,.6),xt*.93,f?-.24:.24,.16)}}E(W(n*(X-.046)),F,o*.24,1.34,0)}else for(let V=0;V<c;V++){let C=V/(c-1),U=F+ji*V+h(-.37,.37),rt=n*(v+C*(X-v)*.94),tt=n*(v+(b?.24:.182)+C*(.896-v-(b?.24:.182))+h(-.057,.057)),st=o*h(.615,.8)*(1-(m?.61:.81)*Math.pow(C,m?2.85:3.45)),ct=W(rt),Q=_t(L(tt),Lt(U,st,0)),ut=h(-.184,.184)*st,ft=_t(Ge(ct,Q,.29),Lt(U+Uo/2,ut*.68,h(-.052,.168)*st)),pt=_t(Ge(ct,Q,.62),Lt(U+Uo/2,ut,h(-.12,.16)*st)),xt=Math.min(x*h(.46,.663)*(1-.57*C),.775*N(rt/n/X));S([ct,ft,pt,Q],[xt,xt*.77,xt*.46,.016],2);let bt=o*(d?.443:m?.371:.34)*h(.86,1.15),zt=u?-.81:d?-.18:C*.65-.02;E(Q,U,bt,zt,u?.39:.1);for(let St=0;St<4;St++){let Zt=St===0?ft:St===1?pt:Ge(pt,Q,St===2?.39:.74),gt=U+(St%2?1:-1)*h(.63,1.38),ae=n*(St<2?h(.069,.157):h(-.028,.086))*(1-.53*C),no=_t(Zt,Lt(gt,o*h(.17,.319)*(1-.46*C),ae)),oe=_t(Ge(Zt,no,.49),Lt(gt+.93,bt*.097,h(-.115,.116)));if(S([Zt,oe,no],[xt*(St<2?.47:.27),xt*.177,.008],3),E(no,gt,bt*h(.77,1.17),zt+h(-.51,.42),u?.47:.13),St%2===0||!b&&St===1){let he=_t(oe,Lt(U-.44,bt*.534,bt*.21));S([oe,he],[.022,.007],4),E(he,U-.44,bt*.84,zt+.39,.13)}}}return{name:e,h:n,r:o,branch:M,shoots:R,spruce:f,pine:p,narrow:d,droop:u,thicket:b}}function bs(e,t){let{h:n,r:o,narrow:s,spruce:i,pine:c,droop:l,branch:h,shoots:u}=e,d=[],f=[];function p(E,F,D,L,N,X,J){let O=d.length/11;return d.push(...E,...F,D,L,N,X,J),O}function m(E,F,D,L){f.push(E,F,D,F,L,D)}function b({points:E,radii:F,order:D}){let L=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][t][D];if(!L)return;if(t===0&&(D===0||D===2||D===3)){let V=[],C=[];for(let U=0;U<E.length;U++)if(U>0&&U+1<E.length&&(D!==0||U>2))for(let rt of[-.23,0,.23]){let tt=rt>0?U+1:U-1,st=Ge(E[U-1],E[U+1],.5),ct=Oe(st,E[U]),Q=Math.min(.139,.68*F[U]/Math.max(.001,Math.hypot(...ct)));V.push(rt===0?_t(E[U],Se(ct,Q)):Ge(E[U],E[tt],Math.abs(rt))),C.push(rt===0?F[U]*(D===0?1.029:1.103):F[U]*.77+F[tt]*.23)}else V.push(E[U]),C.push(F[U]),U===0&&D===2&&(V.push(Ge(E[0],E[1],.16)),C.push(F[0]*1.073));E=V,F=C}let N=E.map((V,C)=>C).filter(V=>t===0||V===0||V===E.length-1||(D===0?V===3||V>=4&&(V-4)%t===0:t===1&&V===2)),X,J,O=0,W=Math.max(1,Math.round(ms*F[0]/1.25));for(let[V,C]of N.entries()){let U=$e(Oe(E[N[Math.min(V+1,N.length-1)]],E[N[Math.max(0,V-1)]]));X||(X=Math.abs(U[2])>.85?[0,1,0]:cr);let rt=$e(ps(U,X));X=$e(ps(rt,U)),V&&(O+=Math.hypot(...Oe(E[C],E[N[V-1]])));let tt=d.length/11;for(let st=0;st<=L;st++){let ct=ms*st/L,Q=_t(Se(X,Math.cos(ct)),Se(rt,Math.sin(ct))),ut=D===0?1+(.036+.127*Math.max(0,1-Math.abs(E[C][2])*1.67))*Math.sin(ct*5+C*.27):1,ft=_t(E[C],Se(Q,F[C]*ut)),pt=Q;if(D===2&&O<F[0]*3.4){let xt=$e([ft[0]-E[0][0],ft[1]-E[0][1],0]),bt=Math.min(1,Math.max(0,(O/F[0]-.88)/2.52));pt=$e(Ge(xt,Q,.12+.88*bt*bt*(3-2*bt)))}p(ft,pt,W*st/L,O*.532,s?1:0,.79+.17*Math.min(1,Math.max(0,ft[2])),0),V&&st&&m(J+st-1,J+st,tt+st-1,tt+st)}J=tt}}function v(E,F,D,L,N,X,J){let O=_t(_t(E,F),[0,0,-L]),W=(st,ct,Q,ut)=>{st[2]<.45&&(st=[st[0],st[1],.05+.4*Math.exp((st[2]-.45)/.4)]);let ft=st[2]/n,pt=[st[0]/o,st[1]/o,(ft-.58)*2.43],xt=$e(_t(pt,[0,0,.19])),bt=Math.min(1,Math.max(0,.19+ft*.52+Math.hypot(...pt)*.36));return p(st,xt,ct,Q,N,X*(.46+.63*bt),ut)},V=Se(D,.78),C=W(Oe(E,V),0,0,0),U=W(_t(E,V),1,0,0),rt=W(Oe(O,D),0,1,1),tt=W(_t(O,D),1,1,1);if(J){let st=_t(Ge(E,O,.52),[0,0,L*.54]),ct=W(Oe(st,D),0,.52,.42),Q=W(_t(st,D),1,.52,.42);m(C,U,ct,Q),m(ct,Q,rt,tt)}else m(C,U,rt,tt)}let x=i||c?5:l?4:s?3:2;if(t===4){let E=i?.27:c?.72:.62;for(let D=0;D<2;D++){let L=Lt(D*Uo/2,o*1.32,0),N=[0,0,-.03*n],X=[0,0,n*1.13],J=(O,W,V)=>p(O,$e([O[0]/o,O[1]/o,V*1.5-.45]),W,V,7+Object.keys($o).indexOf(e.name),.91,0);m(J(Oe(N,L),0,0),J(_t(N,L),1,0),J(Oe(X,L),0,1),J(_t(X,L),1,1))}let F=(D,L)=>p([2*o*D,2*o*L,n*E],$e([D,L,.45]),D+.5,L+.5,6,.98,0);m(F(-.5,-.5),F(.5,-.5),F(-.5,.5),F(.5,.5))}if(t<4)for(let E of h){if(b(E),t===3&&E.order===2||t===2&&E.order===3){let X=E.points[0],J=E.points.at(-1),O=$e(Oe(J,X)),W=Se($e(ps(O,cr)),E.radii[0]),V=p(_t(X,W),cr,0,0,0,1,0);p(Oe(X,W),cr,1,0,0,1,0),p(J,cr,.5,1,0,1,0),p(_t(X,[0,0,E.radii[0]]),W,0,0,0,1,0),p(Oe(X,[0,0,E.radii[0]]),W,1,0,0,1,0),f.push(V,V+1,V+2,V+3,V+4,V+2)}if(t!==3||E.order!==2)continue;let F=E.points.at(-1),D=Math.atan2(F[1],F[0]),L=(i?.429:c?.53:.637)*o*(i?1-.62*F[2]/n:1),N=_t(F,Lt(D,-L*.485,-L*.65));v(N,Lt(D,L*.58,L*1.53),Lt(D+Uo/2,L,0),0,6,.94,!1),v(_t(N,Lt(D,-L*.5,L*.8)),Lt(D,L*1.81,L*.12),Lt(D+Uo/2,L*.91,L*.38),.14,6,.91,!1),!i&&!c&&(v(_t(N,Lt(D+1.1,L*.46,.31*L)),Lt(D+.41,L*.88,L*1.12),Lt(D-.46,L*.87,0),.22,6,1,!1),v(_t(N,Lt(D-.92,L*.54,L*.63)),Lt(D-1.4,.91*L,.57*L),Lt(D-.27,L*.83,-.3*L),0,6,.95,!1))}for(let E=0;t<3&&E<u.length;E++){let{p:F,sprays:D}=u[E],L=t===2?3:t===1?Math.min(5,D.length):D.length;for(let N=0;N<L;N++){let{forward:X,across:J,bend:O,gain:W,tile:V}=D[N],C=t===2?1.079:t===1?1.037:1;v(F,Se(X,C),Se(J,t===2?1.32:C),O,x===2?x+V:x,W,t===0&&N<4)}}let M=d.length/11;if(M>65535)throw new RangeError("Oversized tree mesh");let R=new Float32Array(M*7),S=new Int8Array(R.buffer);for(let E=0;E<M;E++){let F=E*11,D=E*28;for(let L=0;L<3;L++)R[7*E+L]=d[F+L],S[D+12+L]=Math.round(d[F+3+L]*127);S[D+15]=Math.round(d[F+10]*127),R[7*E+4]=d[F+6],R[7*E+5]=d[F+7],S[D+24]=d[F+8],S[D+25]=Math.min(255,Math.round(d[F+9]*192))}return{data:R,indices:new Uint16Array(f)}}var Zc=e=>"rgb("+e.map(Math.round).join(",")+")";function kf(e,t){let n=Oo(t?1729:914),o=e.canvas.width,s=e.createImageData(o,o),i=Float32Array.from({length:256*256},()=>n());function c(h,u,d,f){h*=d,u*=f;let p=Math.floor(h),m=Math.floor(u),b=(v,x)=>i[(v&d-1)+((x&f-1)<<8)];return((1-h+p)*b(p,m)+(h-p)*b(p+1,m))*(1-u+m)+((1-h+p)*b(p,m+1)+(h-p)*b(p+1,m+1))*(u-m)}let l=new Float32Array(o);for(let h=0;h<o;h++){for(let u=0;u<o;u++){let d=u/o,f=h/o,p=d+.044*c(d,f,8,4)+.013*c(d,f,32,16)+.003*c(d,f,128,32),m=f+.013*c(d,f,8,16),b=Math.abs(c(p,m,32,8)-.48),v=c(p,m,64,16),x=.5+.5*Math.tanh((v-.43)*11),M=c(p,m,128,32),R=c(d,m,16,128);l[u]=t?.81+.16*R-.52*Math.max(0,1-b*5)*Math.pow(M,2)-.51*Math.max(0,R-.74)*3.6:.22+.185*c(p,m,8,4)+.315*Math.min(1,b*7)+.167*x+.18*M+.129*(n()-.5)}for(let u=0;u<o;u++){let d=4*(u+h*o);s.data[d]=l[u]*255,s.data[d+1]=c(u/o,h/o,16,32)*255,s.data[d+2]=128+260*(l[(u+1)%o]-l[(u+o-1)%o]),s.data[d+3]=255}}e.putImageData(s,0,0)}function Af(e,t){let n=Oo(751*t+331),o=t===5,s=t===4,i=Math.PI*2,c=(u,d,f,p,m,b)=>{e.lineWidth=m,e.strokeStyle=b,e.beginPath(),e.moveTo(u,d),e.lineTo(f,p),e.stroke()},l="rgb(87,76,48)";function h(u,d,f,p,m){let b=p*Math.cos(f),v=p*Math.sin(f),x=o?.081:s?.125:.24+n()*.16,M=b*x,R=v*x,S=m*(.59+n()*.64);e.fillStyle=Zc([S*(.86+n()*.259),S,S*(.73+n()*.53)]),e.beginPath(),e.moveTo(u,d),e.quadraticCurveTo(u+b*.17-R*1.69,d+v*.17+M*1.69,u+b,d+v),e.quadraticCurveTo(u+b*.4+R*1.39,d+v*.4-M*1.39,u,d),e.fill(),!o&&p>9&&(c(u,d,u+b*.78,d+v*.78,.61,"rgba(248,251,147,.44)"),e.fillStyle="rgba(18,30,19,.21)",e.beginPath(),e.moveTo(u,d),e.lineTo(u+b,d+v),e.quadraticCurveTo(u+b*.4+R*1.39,d+v*.4-M*1.39,u,d),e.fill())}for(let u=0;u<16;u++){let d=u/16,f=128+Math.sin(d*6)*5,p=d*226,m=128+Math.sin((u+1)/16*6)*5,b=(u+1)/16*226;c(f,p,m,b,3.3-2.8*d,l);let x=(u%2===0?1:-1)*(o?.87:1)*Math.min(103,(u===15?13:59+45*n())*Math.sin(.4+d*2.37)),M=Math.min(220-p,o?49:32+35*n()),R=o?17:10;for(let S=0;S<R;S++){let E=S/R,F=f+x*E,D=p+M*E*E*.34+M*.66*E,L=f+x*(E+1/R),N=p+M*(E+1/R)*(.66+.34*(E+1/R));c(F,D,L,N,1.6-E,l);let X=S%2===0?1:-1,J=Math.atan2(N-D,L-F)+X*(.39+.74*n()),O=o?16+10*n():9+11*n(),W=L+Math.cos(J)*O*.7,V=N+Math.sin(J)*O*.7;o||c(L,N,W,V,.93,l);let C=165+n()*38+15*E;for(let U=0;U<(o?3:6);U++){let rt=U*.16,tt=U%2===0?1:-1;h(L+(W-L)*rt,N+(V-N)*rt,J+tt*n()*(o?.55:1.26),O*(.57+.46*n()),C)}}}for(let u=0;u<21;u++)h(125+n()*10,220+n()*8,i*n(),9+n()*9,201)}function Ef(e,t){let n=Oo(193885);function o(d,f,p,m){for(let b=0;b<48;b++){let v=n()*6.283,x=n()**.64*p,M=m*(.61+n()*.643)-Math.sin(v)*x*.86;e.fillStyle=Zc([M*.99,M,M*.98]),e.beginPath(),e.ellipse(d+Math.cos(v)*x,f+Math.sin(v)*x,p*(.09+n()*.21),p*(.102+n()*.206),v,0,6.2832),e.fill()}}if(!t){for(let d=0;d<46;d++){let f=d*2.39996,p=82*Math.sqrt(d/46)*(.8+.24*n());o(128+Math.cos(f)*p,128+Math.sin(f)*p,21+n()*12,169+n()*38)}return}let{branch:s,shoots:i,r:c,h:l}=t,h=d=>128+d[0]*96/c,u=d=>(d[2]/l+.03)*220;e.strokeStyle="rgb(129,88,81)";for(let{points:d,radii:f,order:p}of s)if(!(p===1||p>2)){e.beginPath();for(let m of d)e.lineTo(h(m),u(m));e.lineWidth=Math.max(1.6,f[0]*99/c),e.stroke()}for(let{p:d,sprays:f}of i){let p=f[0].forward,m=Math.hypot(...p)*92/c;o(h(d)+p[0]*38/c,u(d)+p[2]*90/l,m*.73,139+58*d[2]/l+n()*26)}}function Jc(e,t){let n=t?128:256,o=document.createElement("canvas");o.width=o.height=n;let s=o.getContext("2d",{willReadFrequently:!0}),i=e.createTexture(),c=e.TEXTURE_2D_ARRAY;e.bindTexture(c,i);let l=Object.keys($o);e.texStorage3D(c,1+Math.log2(n),e.RGBA8,n,n,l.length+7);for(let h=0;h<l.length+7;h++){s.setTransform(n/256,0,0,n/256,0,0),s.clearRect(0,0,256,256),h<2?kf(s,h===1):h<6?Af(s,h):Ef(s,h===6?null:vn(l[h-7],0));let u=s.getImageData(0,0,n,n).data;for(let d=0;d<u.length;d+=4){let f=u[d+3]/255;u[d]*=f,u[d+1]*=f,u[d+2]*=f}e.texSubImage3D(c,0,0,0,h,n,n,1,e.RGBA,e.UNSIGNED_BYTE,u)}return e.generateMipmap(c),e.texParameteri(c,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(c,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(c,null),i}var Vi=64,Mo=e=>Math.floor(e/Vi),e0=(e,t)=>Mo(e)+Mo(t)*1024,Bi=Object.keys($o),Go=13,gs=Bi.length*ao;function Rf(e,t,n){let o=new Map,s=Di(t,n,e).routes;for(let i of n)for(let[,c,l]of e.gardens[i].ways)s.push({width:c,points:l});for(let{width:i,points:c}of s){let l=i*.5+.21;for(let h=1;h<c.length;h++){let[u,d]=c[h-1],[f,p]=c[h],m=f-u,b=p-d,v={a:u,b:d,dx:m,dy:b,sq:Math.max(.01,m*m+b*b),margin:l*l};for(let x=Mo(Math.min(u,f)-l);x<=Mo(Math.max(u,f)+l);x++)for(let M=Mo(Math.min(d,p)-l);M<=Mo(Math.max(d,p)+l);M++){let R=x+1024*M;o.has(R)||o.set(R,[]),o.get(R).push(v)}}}return(i,c)=>{let l=o.get(e0(i,c));if(!l)return!1;for(let{a:h,b:u,dx:d,dy:f,sq:p,margin:m}of l){let b=Math.max(0,Math.min(1,((i-h)*d+(c-u)*f)/p));if((i-h-b*d)**2+(c-u-b*f)**2<m)return!0}return!1}}function o0(e,t,n,o,s,i,c){if(t>=2026)return;let l=Rf(e.plan,t,n),h=new Map,u=new Set;for(let{key:d,rows:f,form:p}of e.groups){let m=Pe.get(d);if(!m)continue;let[b,v,x,M,R]=m,[S,E]=$o[b],F=Bi.indexOf(b);for(let D of f){let L=16*D;if(t<o[L+11]||t>=o[L+15])continue;let N=o[L],X=o[L+1],J=o[L+2],O=!i(D)[6].startsWith("green-");if(s.level(N,X)<=.18||O&&(l(N,X)||!c.free(N,X,0))){u.add(D);continue}let W=yn(D),V=yn(D+8712)-.5,C=v*o[L+4],U=p.top*o[L+6],rt=o[L+3]+(W-.5)*.93,tt=F*ao+Math.floor(W*ao),st=C/E,ct=U/S,Q=[N,X,J,D,Math.cos(rt),Math.sin(rt),st,ct,x*Math.sqrt(o[L+8])*(1+.31*V),M*Math.sqrt(o[L+9])*(1+.17*V),R*Math.sqrt(o[L+10])*(1-.24*V),V],ut=e0(N,X),ft=h.get(ut);ft||(ft={x:(Mo(N)+.5)*Vi,y:(Mo(X)+.5)*Vi,low:J,high:J,rows:[]},h.set(ut,ft)),ft.low=Math.min(ft.low,J-1),ft.high=Math.max(ft.high,J+1.16*U),ft.rows.push({x:N,y:X,z:J+U*.52,radius:Math.hypot(U*.62,C*1.38),scale:(.88+.24*yn(D+201))*Math.min(1.21,.56+U*.036),batch:tt,data:Q})}}return{blocks:Array.from(h.values()),omitted:u}}var Ci=[22,50,87,195];function Sf(e,t,n){let o=e/(t*(n?.74:1));for(let s=0;s<Ci.length;s++){let i=o/Ci[s];if(i<=.946)return s;if(i<1.054)return s+(i-.946)/.108}return Ci.length}function Pf(e,t,n,o,s,i){let c=[],l=0;function h(x,M,R){let S=x*gs+(x===4?M.batch-M.batch%ao:M.batch);(c[S]??=[]).push(M.data,R),l++}let[u,d,f]=t.eye,p=i&&f<110;for(let x of e.blocks){let{x:M,y:R,low:S,high:E,rows:F}=x;if(s){let D=1.42*s.span+165;if(Math.abs(M-s.centre[0])>D||Math.abs(R-s.centre[1])>D)continue}else if(!Number.isFinite(n(t,M,R,(S+E)*.5,Math.hypot(65,(E-S)*.5))))continue;for(let D of F){if(!s&&!Number.isFinite(n(t,D.x,D.y,D.z,D.radius)))continue;let L=Math.sqrt((u-D.x)**2+(d-D.y)**2+(f-D.z)**2);if(!s&&p&&L>780)continue;let N=Sf(L,D.scale,o);if(s)h(Math.max(s.span>490?4:2,Math.round(N)),D,1);else{let X=Math.floor(N),J=1-(N-X);h(X,D,J),J<1&&h(X+1,D,-J)}}}let m=new Float32Array(l*Go),b=[],v=0;for(let x=0;x<c.length;x++){if(!c[x])continue;let M=c[x];b.push({index:x,first:v,count:M.length/2});for(let R=0;R<M.length;R+=2){let S=v++*Go;m.set(M[R],S),m[S+Go-1]=M[R+1]}}return{ranges:b,packed:m}}var Qc=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 direction;
layout(location=2) in vec2 mapping;
layout(location=3) in vec2 material;
layout(location=4) in vec4 base;
layout(location=5) in vec4 shape;
layout(location=6) in vec4 leaves;
uniform float clockTime;
out vec2 uv;
flat out int tile;
#ifndef SHADOW
layout(location=7) in float overlap;
flat out float coverage;
out vec3 world;
out vec3 normal;
out vec3 tint;
flat out int number;
#endif
void main() {
  tile=int(material.x);
  vec2 scale=shape.zw;
  mat2 turn=mat2(shape.x,shape.y,-shape.y,shape.x);
  vec3 p=point*scale.xxy;
  p.xy=turn*p.xy;
  // The circumferential repeat count must stay integral at the seam.
  uv=tile<2?mapping*vec2(1.,scale.y):mapping;
#ifdef SHADOW
  gl_Position=vec4(shadowClip(p+base.xyz),1.);
#else
  // Coherent gusts and a much smaller flutter at the end of each twig.
  // The root, forks and the bottom edge of every cutout are anchored.
  if(direction.w>0. && clockTime>0.){
    float gust=sin(clockTime*1.65+dot(base.xy+p.xy,vec2(.23,.12)));
    float flutter=sin(clockTime*3.7+leaves.w*24.+p.z*.8+p.x);
    p.xy+=vec2(.067,.031)*(gust+.27*flutter)*direction.w*scale.x;
  }
  world=p+base.xyz;
  coverage=overlap;
  normal=normalize(vec3(turn*direction.xy,direction.z*scale.x/scale.y));
  number=int(base.w);
  tint=leaves.rgb;
  if(tile<2){
    tint=tile==1?vec3(.774,.75,.688):vec3(.394,.334,.262);
    tint*=1.+.24*leaves.w;
  }
  tint*=material.y/192.;
  gl_Position=project(world);
#endif
}`,t0=`
uniform highp sampler2DArray sprays;
in vec2 uv;
flat in int tile;
vec3 surfaceColour(){
  vec4 sampleValue=texture(sprays,vec3(uv,float(tile)),-.32);
  float limit=tile>=7?.28:.39;
  // At grazing angles a whole spray could collapse into a single opaque
  // stripe of the coarsest mip. Reject only the compressed edge, in UV space.
  vec2 a=dFdx(uv),b=dFdy(uv);
  float aspect=abs(a.x*b.y-a.y*b.x)/max(.00000001,max(dot(a,a),dot(b,b)));
  if(tile>=2 && tile<7)limit+=.64*(1.-smoothstep(.06,.22,aspect));
  if(sampleValue.a<limit)discard;
  return sampleValue.rgb/sampleValue.a;
}
`,Ff=`
uniform bool picking;
uniform int selected;
uniform vec2 pickPixel;
flat in float coverage;
in vec3 world;
in vec3 normal;
in vec3 tint;
flat in int number;
out vec4 color;
void main(){
  vec3 detail=surfaceColour();
  if(coverage<1.){
    // Complementary screen-door masks retain depth ordering, including
    // picking into a one-pixel FBO. No alpha blend or per-leaf sorting.
    vec2 pixel=gl_FragCoord.xy+(picking?pickPixel:vec2(0.));
    float rank=fract(52.982*fract(dot(pixel,vec2(.06711056,.00583715))));
    if(coverage<0. ? rank < -coverage : rank >= coverage)discard;
  }
  if(picking){
    color=vec4(vec3(number&255,(number>>8)&255,(number>>16)&255)/255.,1.);
    return;
  }
  vec3 n=normalize(normal);
  vec3 base=tint;
  vec3 rgb;
  if(tile<2) {
    base*=detail.x*1.29+.048;
    base+=vec3(.027,.045,.025)*(detail.y-.5);
    n=normalize(n+vec3(-n.y,n.x,0.)*(detail.z-.5)*.89);
  } else base*=detail*vec3(1.188,1.197,1.33);
  float cosine=dot(n,sun);
  float light=illumination(world,max(0.,cosine));
  if(nocturne)rgb=afterDark(world,n,base,light,number);
  else {
    if(tile<2){
      rgb=base*(vec3(.56,.59,.64)+.17*n.z+vec3(.81,.685,.487)*max(0.,cosine)*light);
    } else {
      vec3 view=normalize(eye-world);
      float back=pow(max(0.,-dot(view,sun)),4.);
      float direct=max(0.,.32+.68*cosine);
      vec3 ambient=vec3(.57,.61,.66)+.116*n.z;
      vec3 sunlit=vec3(.624,.556,.378)*direct+vec3(.42,.397,.116)*back;
      rgb=base*(ambient+sunlit*(.185+.815*light));
    }
    rgb=mist(rgb,world);
  }
  if(number==selected)rgb=mix(rgb,vec3(1.,.63,.18),.32);
  color=vec4(rgb,1.);
}`,ys=class{constructor(t,n,o,s){let{header:i,lens:c,air:l,shadowLight:h}=s;this.gl=t,this.compact=o,this.meshes=new Map,this.stems=new Map;try{this.main=new n(t,i+c+Qc,i+c+l+h+No+t0+Ff),this.shadow=new n(t,i+`#define SHADOW
`+c+Qc,i+t0+"void main(){surfaceColour();}"),this.sprays=Jc(t,o),this.instances=t.createBuffer()}catch(u){throw this.dispose(),u}}mesh(t){if(this.meshes.has(t))return this.meshes.get(t);let n=this.gl,o=t%gs;this.stems.has(o)||this.stems.set(o,vn(Bi[Math.floor(o/ao)],o%ao));let s=this.stems.get(o),{data:i,indices:c}=bs(s,Math.floor(t/gs)),l=n.createVertexArray(),h=n.createBuffer(),u=n.createBuffer();n.bindVertexArray(l),n.bindBuffer(n.ARRAY_BUFFER,h),n.bufferData(n.ARRAY_BUFFER,i,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,u),n.bufferData(n.ELEMENT_ARRAY_BUFFER,c,n.STATIC_DRAW);for(let f=0;f<8;f++)n.enableVertexAttribArray(f);n.vertexAttribPointer(0,3,n.FLOAT,!1,28,0),n.vertexAttribPointer(1,4,n.BYTE,!0,28,12),n.vertexAttribPointer(2,2,n.FLOAT,!1,28,16),n.vertexAttribPointer(3,2,n.UNSIGNED_BYTE,!1,28,24);for(let f=4;f<8;f++)n.vertexAttribDivisor(f,1);let d={vao:l,points:h,elements:u,count:c.length};return this.meshes.set(t,d),d}draw(t,n,o,s,{shadow:i=!1,picking:c=!1,moving:l=!1,selected:h=0,pixel:u}={}){let d=this.gl,f=i?this.shadow:this.main,p=c?o.trees:Pf(t,n,s,this.compact,i?o:null,l);if(!i&&!c&&(o.trees=p,p.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!p?.packed.length)return!1;f.use(n,o.centre,o.span),i||(o.street.bind(f),f.sampler("shade",3,o.shadows.depth),d.uniform1i(f.at("picking"),Number(c)),d.uniform1i(f.at("selected"),h),c&&d.uniform2fv(f.at("pickPixel"),u),d.uniform1f(f.at("clockTime"),p.time)),d.activeTexture(d.TEXTURE10),d.bindTexture(d.TEXTURE_2D_ARRAY,this.sprays),d.uniform1i(f.at("sprays"),10),d.bindBuffer(d.ARRAY_BUFFER,this.instances),d.bufferData(d.ARRAY_BUFFER,p.packed,d.STREAM_DRAW);for(let{index:m,first:b,count:v}of p.ranges){let{vao:x,count:M}=this.mesh(m);d.bindVertexArray(x),d.bindBuffer(d.ARRAY_BUFFER,this.instances);for(let R=0;R<3;R++)d.vertexAttribPointer(4+R,4,d.FLOAT,!1,4*Go,b*Go*4+R*16);d.vertexAttribPointer(7,1,d.FLOAT,!1,4*Go,b*Go*4+48),d.drawElementsInstanced(d.TRIANGLES,M,d.UNSIGNED_SHORT,0,v)}return d.bindVertexArray(null),p.ranges[0].index<gs&&!!p.time}dispose(){let t=this.gl;for(let{vao:n,points:o,elements:s}of this.meshes.values())t.deleteVertexArray(n),t.deleteBuffer(o),t.deleteBuffer(s);this.meshes.clear(),this.stems.clear(),this.main&&t.deleteProgram(this.main.program),this.shadow&&t.deleteProgram(this.shadow.program),this.sprays&&t.deleteTexture(this.sprays),this.instances&&t.deleteBuffer(this.instances)}};function vs(e,t){let n=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0],s=e.length/7;for(let u=0;u<e.length;u+=7)for(let d=0;d<3;d++)n[d]=Math.min(n[d],e[u+d]),o[d]=Math.max(o[d],e[u+d]);let i=o.map((u,d)=>u-n[d]),c=Math.max(...i),l=new Float32Array(e.length+42);l.set(e);for(let u=0;u<e.length;u+=7)for(let d=0;d<3;d++)l[u+d]=(2*l[u+d]-n[d]-o[d])/c;let h=e.length;for(let[u,d]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])l.set([u,d,-i[2]/c-.002,0,0,0,-1],h),h+=7;return{vertices:l,count:s,angle:t}}function n0(e,t){let[n,,o,s,i]=Pe.get(e),c=vn(n,Math.floor(yn(t)*ao)),{data:l,indices:h}=bs(c,0),u=new Uint8Array(l.buffer),d=[],f=Oo(t+4127),p=c.narrow?[.77,.74,.69]:[.362,.299,.238];for(let v of h){if(u[28*v+24]>=2)continue;let x=7*v,M=Math.max(-.025,l[x+2]),R=u[28*v+25]/192;d.push(l[x],l[x+1],M,p[0]*R,p[1]*R,p[2]*R,.02)}let m=c.pine||c.spruce,b=m?6:5;for(let{p:v,sprays:x}of c.shoots)for(let{forward:M,across:R,bend:S,gain:E}of x){let F=(N,X,J=0)=>{let O=v.map((W,V)=>W+M[V]*N+R[V]*X);return O[2]=Math.max(.05,O[2]+J-S*N*N),O},D=(N,X)=>d.push(...N,o*X,s*X,i*X,.015),L=E*(.63+.49*v[2]/c.h+.17*Math.hypot(v[0],v[1])/c.r);D(F(0,-.021),.52),D(F(0,.021),.52),D(F(1,0),.81);for(let N=0;N<2*b;N++){let X=.08+N*.74/(2*b),O=(N%2===0?1:-1)*(m?.56:.78)*(.67+.46*f())*Math.sin(.66+2.42*X),W=m?.071:c.droop?.09:.123,V=X+(m?.074:.116),C=(f()-.53)*.23,U=F(X,0),rt=F(V-W,O*.52,C),tt=F(V+W,O*.52,C+.062),st=F(V+.126,O,C+.025),ct=L*(.68+.43*f());D(U,ct*.8),D(rt,ct),D(tt,ct*.96),D(rt,ct),D(tt,ct*.96),D(st,ct*1.24)}}return vs(d,24)}var B={matte:0,iron:1,glass:2,blade:3,wood:4},Je=10,Ni=([e,t,n],[o,s,i])=>[e-o,t-s,n-i],Ui=([e,t,n],[o,s,i])=>[t*i-n*s,n*o-e*i,e*s-t*o],Oi=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function nt(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var Rt=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,n,o,s,i=B.matte,c=s){let l=Oi(Ui(Ni(n,t),Ni(o,t)));this.vertices.push(...t,...l,...s,i,...n,...l,...s,i,...o,...l,...c,i)}quad(t,n,o,s,i,c){this.triangle(t,n,o,i,c),this.triangle(t,o,s,i,c)}box(t,n,o,s){let i=c=>[t[0]+((c&1)-.5)*n[0],t[1]+((c>>1&1)-.5)*n[1],t[2]+((c>>2&1)-.5)*n[2]];for(let[c,l,h,u]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(i(c),i(l),i(h),i(u),o,s)}tube(t,n,o,s,i,c=B.matte,l=8){let h=Oi(Ni(n,t)),u=Oi(Ui(Math.abs(h[2])>.94?[0,1,0]:[0,0,1],h)),d=Ui(h,u),f=(p,m,b)=>{let v=(b+.5)*2*Math.PI/l,x=m*Math.cos(v),M=m*Math.sin(v);return[p[0]+x*u[0]+M*d[0],p[1]+x*u[1]+M*d[1],p[2]+x*u[2]+M*d[2]]};for(let p=0;p<l;p++){let m=f(t,o,p),b=f(t,o,p+1),v=f(n,s,p+1),x=f(n,s,p);o>0&&this.triangle(m,b,v,i,c),s>0&&this.triangle(m,v,x,i,c)}}turn(t,n,o,s=10){for(let i=1;i<o.length;i++){let[c,l]=o[i-1],[h,u,d,f]=o[i];this.tube([t,n,c],[t,n,h],l,u,d,f,s)}}};function Qe([e,t],n){let o=Math.cos(n),s=Math.sin(n);return(i,c)=>[e+i*o-c*s,t+i*s+c*o]}function se(e,t,n,o){let s=Qe(e,t),i=n/2,c=o/2;return[s(-i,-c),s(i,-c),s(i,c),s(-i,c)]}var mt={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function Ho(e,[t,n,o],s,i,c,l){let h=s/2,u=i/2,d=o+c,f=[t-h,n-u,o],p=[t+h,n-u,o],m=[t+h,n+u,o],b=[t-h,n+u,o],v=Math.max(0,h-u*.81),x=[t-v,n,d],M=[t+v,n,d];e.quad(f,p,M,x,l,B.iron),e.triangle(p,m,M,nt(l,.92),B.iron),e.quad(m,b,x,M,l,B.iron),e.triangle(b,f,x,nt(l,.92),B.iron),e.box([t,n,o-.07],[s,i,.14],l,B.iron),e.box([t,n,d],[v*2+.09,.096,.073],nt(l,1.08),B.iron)}var xs={key:"house-w1185575013",source:[683.515,-327.275],triangles:84};function r0(e){let t=G["T16.11"],n=G["T16.12"],o=xs.source,s=-.59967,i=new Rt,{stone:c,chalk:l,plaster:h,tin:u,panes:d,wood:f}=mt;i.box([0,0,-.116],[t,n,1.145],c),i.box([0,0,1.977],[t-.13,n-.13,3.05],nt(h,.93)),i.box([0,0,3.47],[t+.08,n+.08,.22],l);for(let p of[-1,1]){for(let m=-2;m<=2;m++){let b=m*2.15,v=p*n/2;if(p===1&&m===0){i.box([b,v,1.29],[1.56,.19,2.38],l),i.box([b,v+.075,1.25],[1.34,.12,2.22],nt(f,.69),B.wood),i.box([b,v+.162,.066],[1.63,.406,.229],c);continue}i.box([b,v,1.904],[1.17,.169,1.846],l),i.box([b,v+p*.087,1.898],[.961,.033,1.626],d),i.box([b,v+p*.106,1.898],[.044,.051,1.663],h),i.box([b,v+p*.105,2.149],[1.065,.044,.061],h),i.box([b,v+p*.105,1.022],[1.363,.171,.102],l)}for(let m of[-1,0,1]){let b=p*t/2;i.box([b,m*2.395,1.9],[.16,1.16,1.82],l),i.box([b+p*.08,m*2.395,1.9],[.029,.934,1.592],d),i.box([b+p*.107,m*2.395,1.9],[.035,.059,1.62],h)}}return Ho(i,[0,0,3.693],t+.69,n+.69,1.757,u),i.box([1.98,.94,5.235],[.664,.68,1.923],c),i.box([1.98,.94,6.143],[.808,.82,.16],h),{...xs,centre:o,angle:s,floor:le(e,o),walls:[se(o,s,t+.28,n+.28)],data:i.data}}var Xo=[687.88291,-17.25411],Wo=Math.atan2(10,21),s0=Math.cos(Wo),i0=Math.sin(Wo),a0=Qe(Xo,Wo);function If(e,t){let n=e-Xo[0],o=t-Xo[1];return[n*s0+o*i0,o*s0-n*i0]}var Dt={start:-15.64,end:G["T26.01"]-15.64,top:G["T07.07"],edge:G["T26.02"]/2,clear:G["T26.04"]/2,opening:G["T26.05"]/2,rise:G["T26.06"],thickness:G["T26.10"],grade:G["T26.09"]/100},lr={u:Dt.edge+G["T26.03"]+G["T25.01"]/2,v:13.77,width:G["T25.01"],depth:G["T25.02"],base:Dt.top-5.8},zf=Dt.top-Dt.thickness-G["T26.08"];function _f(e){return zf-(e+Dt.edge)*Dt.grade}function Df(e){let t=(e+Dt.edge)/(Dt.edge*2);return _f(e)+G["T26.08"]+t*(G["T26.07"]-G["T26.08"])}function $i(e,t){return Math.abs(t)>Dt.opening?-1/0:Df(e)-Dt.rise*(1-Math.sqrt(Math.max(0,1-(t/Dt.opening)**2)))}function Gi(e,t,n,o,s,i){if(Math.abs(e-Xo[0])>29||Math.abs(t-Xo[1])>42)return"ground";let[c,l]=If(e,t),h=Math.abs(c),u=Math.min(l-Dt.start,Dt.end-l);if(h>=Dt.edge+o||u<=-o)return"ground";let d=h+o<=Dt.clear;if(u<0)return d?"ground":"wall";if(d&&(i!=="ground"||u<=.56&&Math.abs(n-Dt.top)<.16))return"deck";if(i==="deck")return"wall";let f=Math.abs(l)+o,p=$i(Math.max(-Dt.edge,c-o),f);return n+s+o*Dt.grade+.04<=p?"ground":"wall"}var{stone:ws,chalk:Yo,plaster:Ko,panes:Lf,iron:Ms,wood:xn}=mt,wn=[.88,.715,.504],Ie=[.847,.774,.629],Hi=[.81,.577,.455],ie=[.349,.404,.421],To=[.237,.419,.377],jt=(e,t,n=0)=>Array.from({length:e},(o,s)=>n+(s-(e-1)*.5)*t),Qt=class{mesh;at;constructor(t,n,o=0){this.mesh=t;let s=Math.cos(o),i=Math.sin(o);this.at=(c,l,h)=>[n[0]+c*s+l*i,n[1]+c*i-l*s,h]}panel(t,n,o,s,i,c){let l=s/2,h=i/2,u=this.at;this.mesh.quad(u(t-l,n,o-h),u(t+l,n,o-h),u(t+l,n,o+h),u(t-l,n,o+h),c)}trim(t,n,o,s,i,c){let l=this.at,h=o/2,u=s/2,d=this.mesh;this.panel(t,i,n,o,s,c),d.quad(l(t-h,i,n+u),l(t+h,i,n+u),l(t+h,0,n+u),l(t-h,0,n+u),nt(c,1.04)),d.quad(l(t-h,0,n-u),l(t+h,0,n-u),l(t+h,i,n-u),l(t-h,i,n-u),nt(c,.74));for(let f of[-1,1]){let p=t+f*h;d.quad(l(p,i,n-u*f),l(p,0,n-u*f),l(p,0,n+u*f),l(p,i,n+u*f),nt(c,.9))}}window(t,n,o,s,i="square"){let c=i==="arched",l=i==="plain",h=c?o*.48:0,u=n+s*.5-h,d=n-s*.5,f=s-h,p=nt(Lf,.92+.055*Math.sin(t*3+n)),m=l?Ko:Yo,b=l?.053:.098,v=this.at;if(l?this.panel(t,b,(u+d)/2,o+.185,f+.214,m):this.trim(t,(u+d)/2,o+.264,f+.22,b,m),this.panel(t,b+.014,(u+d)/2,o,f,p),c){for(let x=0;x<10;x++){let M=x*Math.PI/10,R=M+Math.PI/10,S=(E,F,D)=>v(t+o*F*Math.cos(E),D,u+h*2*F*Math.sin(E));this.mesh.quad(S(M,.48,b+.013),S(M,.619,b+.013),S(R,.619,b+.013),S(R,.48,b+.013),Yo),this.mesh.triangle(v(t,b+.019,u),S(M,.5,b+.019),S(R,.5,b+.019),p),this.mesh.quad(S(M,.619,b+.013),S(M,.619,0),S(R,.619,0),S(R,.619,b+.013),Ko)}this.trim(t,u+h+.09,.226,.255,.188,Ko)}s>1.3&&(this.panel(t,b+.034,u-(c?0:f*.31),o,.056,Ko),this.panel(t,b+.038,n,.053,s,nt(Ko,.9))),l||(this.trim(t,d-.118,o+.406,.122,.199,ws),c||this.trim(t,u+.161,o+.421,.124,.168,m))}door(t,n,o,s){this.trim(t,n+s*.5,o+.37,s+.29,.133,Yo),this.panel(t,.158,n+s*.5,o,s,nt(xn,.63));for(let i of[-1,1]){for(let c=0;c<3;c++){let l=n+s*(c+.5)/3;this.panel(t+i*o*.25,.179,l,o*.38,s*.263,xn),this.panel(t+i*o*.25,.191,l,o*.323,s*.224,nt(xn,.779))}this.panel(t+i*o*.084,.206,n+1.068,.064,.151,Ms)}}pediment(t,n,o,s,i){let c=this.at,l=this.mesh;this.trim(t,n,o+.289,.223,.326,Yo),l.triangle(c(t-o/2,.132,n),c(t+o/2,.132,n),c(t,.132,n+s),i);for(let h of[-1,1]){let u=c(t+o*.5*h,.196,n),d=c(t,.196,n+s);l.tube(u,d,.146,.146,Yo,B.matte,6),l.tube(c(t+o*.5*h,.246,n+.108),c(t,.246,n+s+.108),.055,.055,Ms,B.iron,5)}}},Fe=class{m=new Rt;walls=[];centre;angle;floor;world;registration;constructor(t,n,o,s=t.source){this.registration=t,this.centre=s,this.angle=o,this.floor=le(n,s),this.world=Qe(s,o)}finish(){return{...this.registration,centre:this.centre,angle:this.angle,floor:this.floor,walls:this.walls,data:this.m.data}}wall(t,n,o,s){this.walls.push(se(this.world(t,n),this.angle,o,s))}body(t,n,o,s,i,c){this.wall(t,n,o+.222,s+.222);let l=this.m;return l.box([t,n,-.235],[o+.143,s+.143,1.65],ws),l.box([t,n,.602],[o+.221,s+.221,.182],nt(ws,1.14)),l.box([t,n,i*.5+.207],[o,s,i-.563],c),l.box([t,n,i-.294],[o+.235,s+.235,.192],nt(Yo,.92)),l.box([t,n,i-.113],[o+.452,s+.452,.198],Yo),l.box([t,n,i-.511],[o+.135,s+.135,.074],Ko),new Qt(l,[t,n-s/2])}ridge(t,n,o,s,i,c,l,h){if(Ho(this.m,[t,n,i+.071],o+.764,s+.746,c-.071,l),h)for(let u of jt(h,Math.min(o/h,o*.52),t))this.chimney(u,n+s*.17,i+c)}chimney(t,n,o){this.m.box([t,n,o-.524],[.742,.638,2.489],nt(ws,.91)),this.m.box([t,n,o+.695],[.871,.758,.154],Ko),this.m.box([t,n,o+.827],[.813,.713,.136],Ms,B.iron)}returns(t,n,o,s,i,c){for(let u of[-1,1]){let d=new Qt(this.m,[t+u*o/2,n],u*Math.PI/2);for(let f of i)for(let p of jt(c,s/(c+.5)))d.window(p,f,1.044,1.648,"plain")}let l=new Qt(this.m,[t,n+s/2],Math.PI),h=Math.floor(o/3.035);for(let u of i)for(let d of jt(h,o/(h+.33)))l.window(d,u,1.107,1.706,"plain")}gate(t,n,o,s,i=!1){let c=this.m,l=(d,f,p)=>i?[t+f,n+d,p]:[t+d,n+f,p],h=(d,f,p)=>i?[f,d,p]:[d,f,p];this.wall(t,n,i?.414:o,i?o:.414);let u=Math.ceil(o/.199);for(let d=0;d<u;d++)c.box(l(o*((d+.5)/u-.5),0,s*.5-.133),h(o/u-.008,.105,s+.27),nt(xn,.882+.067*Math.sin(d*1.832)),B.wood);for(let d of[-1,1]){let f=d*(o*.5-.103);c.box(l(f,0,s*.5-.055),h(.215,.273,s+.605),nt(xn,.65),B.wood),c.box(l(f,0,s+.197),h(.317,.375,.138),Ms,B.iron),c.box(l(0,d*.081,s*.65),h(o,.066,.136),nt(xn,.73),B.wood)}}};var fr=[436.2,.5],ur=Math.atan2(fr[1]-vo[1],fr[0]-vo[0])-Math.PI/2,c0=Math.cos(ur),l0=Math.sin(ur),hr=Qe(vo,ur)(0,G["T28.03"]),qt=Qe(hr,ur),te=ur;function Xi(e,t){let n=e-hr[0],o=t-hr[1];return[n*c0+o*l0,o*c0-n*l0]}var As=G["T28.01"],dr=G["T28.02"]*.5,Mn=Xi(...fr)[1],qf=74,Es=qt(0,qf),f0=G["T28.05"],Wi=G["T28.06"];function Ts(e){let t=f0*.5+.08;return Array.from({length:14},(n,o)=>{let s=o/13*Math.PI/2;return qt(e*(t+(dr-t)*Math.sin(s)),12.5*(1-Math.cos(s)))})}function ks(e){return Array.from({length:17},(t,n)=>{let o=n/16*Math.PI*.5;return qt(e*dr*Math.cos(o),As-19*(1-Math.sin(o)))})}var jf=[...Ts(1),...ks(1),...ks(-1).toReversed().slice(1),...Ts(-1).toReversed()];var Cf=[hr,qt(0,-4),qt(15,-7),[549.7,-91.6]],Vf=[-1,1].map(e=>[qt(e*32,-58),qt(e*31,-12),qt(e*32.1,18),qt(e*32.1,134),qt(e*32.1,238),qt(e*31,267)]);var Ji={key:"house-r13085409",source:[432.45053,-108.48147],triangles:1220},Zi=G["T32.01"],m0=G["T32.02"],Bf=qt(-57.205,64.018),h0=jt(16,(Zi-21.658)/32,(Zi+20.824)/4),Nf=jt(6,3.454),pr=[2.725,6.707,10.664],Uf=12.776,u0=[.87,.797,.676],{chalk:Yi,iron:Of,stone:d0,wood:Ki,plaster:p0}=mt,Zo=20.872,Rs=-m0*.5-2.014;function $f(e){let t=e.m,n=nt(Ki,.79),o=(s,i,c)=>[s,Rs-i,c];for(let s of Nf){let i=nt(n,.919+.105*Math.sin(s*2.41));t.box(o(s,2.795,.162),[.362,5.114,.487],n,B.wood),t.tube(o(s,4.987,.234),o(s,.62,12.113),.197,.168,i,B.wood,4),t.tube(o(s,4.718,.198),o(s,.634,7.234),.164,.132,i,B.wood,4),t.box(o(s,.633,6.249),[.223,.247,12.052],i,B.wood);for(let c of[1.052,7.328,11.948])t.box(o(s,.771,c),[.244,.284,.184],Of,B.iron)}for(let s of[4.751,8.678,12.103])t.box(o(0,.655,s),[Zo-.737,.376,.213],nt(Ki,.7),B.wood),t.box(o(0,.282,s+.118),[Zo-.737,.794,.119],nt(Ki,.917),B.wood);e.wall(0,Rs-2.416,Zo-.72,5.577)}function b0(e,t="work"){let n=new Fe(Ji,e,te+Math.PI*.5+.002,Bf),o=Zi,s=m0,i=Uf,c=n.body(0,0,o,s,i,u0),l=h0[10];for(let x of[-1,1]){for(let[M,R]of h0.entries()){let S=x*R;for(let E of pr)E===pr[0]&&x>0&&S===l||c.window(S,E,1.241,E===pr[1]?2.219:1.877,"plain");if(M%4===0){let E=x*(R-1.278);c.trim(E,6.536,.284,11.633,.107,p0),c.trim(E,12.017,.497,.298,.137,Yi)}}c.trim(x*(o/2-.315),6.473,.457,11.841,.18,Yi)}for(let x of[4.606,8.836])c.trim(0,x,o+.151,.183,.171,Yi),c.trim(0,x-.243,o+.044,.071,.104,d0);c.door(l,.536,1.841,3.243),c.pediment(l,3.99,3.597,.758,Ie);for(let x=0;x<4;x++)n.m.box([l,-s*.5-.872+.168*x,.116*x-.215],[3.143-.191*x,1.705-.336*x,.684],d0);n.wall(l,-s/2-.767,3.186,1.964),n.returns(0,0,o,s,pr,5),n.ridge(0,0,o,s,i,3.171,To,6);let h=t==="work"?nt(Ie,.603):Ie,u=n.body(0,-s*.5-1.004,Zo,2.02,i+.06,h);for(let x of jt(7,2.768))for(let M of pr)u.window(x,M,1.291,2.093,t==="work"?"plain":"square");for(let x of[4.586,8.836])u.trim(0,x,Zo,.193,.18,nt(p0,t==="work"?.74:1));let d=n.m;u.pediment(0,i,Zo+.418,3.239,nt(u0,.932));for(let x of[-1,1]){let M=x*(Zo/2+.24),R=[M,Rs-.211,i+.053],S=[M,.036,i+.053],E=[0,.036,i+3.316],F=[0,Rs-.211,i+3.316];x>0?d.quad(R,S,E,F,To,B.iron):d.quad(F,E,S,R,To,B.iron)}t==="work"&&$f(n);let f=14.175,p=20.478,m=-o*.5+f*.5+1.236,b=s*.5+p*.5;n.body(m,b,f,p,8.147,nt(Ie,.967));let v=new Qt(d,[m-f*.5,b],-Math.PI/2);for(let x of jt(7,2.773))for(let M of[2.242,5.98])v.window(x,M,1.193,1.919,"plain");return n.ridge(m,b,f,p,8.147,2.613,To,1),n.finish()}var{chalk:ko,iron:to,plaster:Ao,wood:Jo,stone:g0}=mt,me={karpychev:{key:"house-w75391476",source:[615.0575,-307.3261],triangles:202},razumov:{key:"house-w150378420",source:[607.425,-256.055],triangles:300},tolga:{key:"house-w44900367",source:[556.84387,-208.57095],triangles:219},opposite:{key:"house-w141481175",source:[553.01355,-35.00261],triangles:254},post:{key:"house-w150378418",source:[311.96594,-155.28989],triangles:302},gymnasium:{key:"house-w140954750",source:[335.98712,-101.49194],triangles:268},smoliny:{key:"house-w140954751",source:[296.78543,-124.60674],triangles:204}};function Gf(e){let t=G["T31.01"],n=10.67,o=8.118,s=new Fe(me.karpychev,e,te+.474,qt(-47.74,-217.11)),i=s.body(0,0,t,n,o,Ie),c=t*.2;i.trim(0,4.059,t+.073,.18,.18,ko);for(let l of[c,-t*.5+.327,t*.5-.327])i.trim(l,4.15,.488,6.928,.143,Ao);for(let[l,h]of jt(10,t*.0978).entries())i.window(h,2.284,1.116,1.678,"plain"),i.window(h,5.896,1.198,2.084),l<7&&i.trim(h,7.201,1.468,.095,.135,ko);return s.returns(0,0,t,n,[2.284,5.896],4),s.ridge(0,0,t,n,o,2.678,To,3),s.gate(t/2+1.916,-n/2+.24,3.54,2.315),s.finish()}var Hf=[-7.218-G["T31.05"],-7.218,-4.731,-2.36,0,2.36,4.731,7.218,7.218+G["T31.05"]],Xf=jt(4,G["T31.06"]*.295);function Wf(e,t,n,o){let s=e.m,i=G["T31.06"],c=G["T31.07"],l=n-c;s.box([t,n-c/2,o-.104],[i,c,.209],nt(g0,1.07));for(let h of Xf){let u=t+h;s.box([u,n-.115,o-.648],[.273,.234,.935],to,B.iron),s.tube([u,n-.187,o-1.026],[u,l+.181,o-.178],.093,.082,to,B.iron,6),s.tube([u,n-.183,o-.523],[u,l+.561,o-.167],.046,.043,to,B.iron,6)}for(let h of[.106,.858,1.016]){s.box([t,l+.05,o+h],[i,.08,.063],to,B.iron);for(let u of[-1,1])s.box([t+u*(i/2-.046),n-c/2,o+h],[.084,c,.063],to,B.iron)}for(let h=0;h<=36;h++){let u=t+(h/36-.5)*(i-.084),d=h%6===0?.067:.026;if(s.box([u,l+.05,o+.5],[d,.047,1.015],to,B.iron),h%2===1)for(let f of[-1,1])s.tube([u,l+.05,o+.218],[u+f*.186,l+.05,o+.485],.022,.021,to,B.iron,4),s.tube([u+f*.186,l+.05,o+.485],[u,l+.05,o+.736],.021,.022,to,B.iron,4)}for(let h of[-1,1])for(let u=1;u<=6;u++)s.box([t+h*(i/2-.046),l+c*u/7,o+.5],[.047,.041,1.014],to,B.iron)}function Yf(e){let t=G["T31.02"],n=G["T31.03"],o=14.885,s=G["T31.04"],i=t-n,c=new Fe(me.razumov,e,te+Math.PI*.5+.147,qt(-24.251,-171.62)),l=-i*.5,h=-o/2,u=c.body(l,0,n,o,s,wn);c.body(n/2,1.324,i,o-2.648,s-1.132,nt(wn,.917)).door(n/2,.095,1.347,2.616),c.ridge(n/2,1.324,i,o-2.648,s-1.132,.961,ie,0),u.trim(l,4.737,n+.082,.246,.235,ko),u.trim(l,8.981,n+.208,.162,.213,ko);for(let d of[-n*.5+.26,-6.018,6.018,n*.5-.26]){u.trim(l+d,4.837,.411,7.915,.172,Ao);for(let f of[1.029,4.55,5.033,8.764])u.trim(l+d,f,.548,.224,.183,ko)}for(let[d,f]of Hf.entries()){let p=l+f;u.window(p,2.719,1.164,1.964,"plain"),u.window(p,6.957,1.324,d===4?3.415:2.516,d>=2&&d<=6?"arched":"square"),d!==4&&u.trim(p,5.293,1.289,.264,.058,nt(wn,.949))}return c.returns(l,0,n,o,[2.697,6.962],5),c.ridge(l,0,n,o,s,3.179,ie,3),u.pediment(l,s-.118,8.62,1.676,nt(wn,.959)),Wf(c,l,h,4.91),c.gate(t/2+1.862,h+3.173,3.529,2.27),c.finish()}function y0(e,t,n,o,s,i,c,l,h){let u=e.m,d=t-o/2,f=n-s/2,p=[[d,f]];for(let M=0;M<=l;M++){let R=(M/l-1)*Math.PI*.5;p.push([d+o-c+c*Math.cos(R),f+c+c*Math.sin(R)])}p.push([d+o,f+s],[d,f+s]),e.walls.push(p.map(([M,R])=>e.world(M,R)));for(let M=0;M<p.length;M++){let R=p[M],S=p[(M+1)%p.length],E=(F,D)=>[...F,D];for(let[F,D,L]of[[-.759,.537,g0],[.537,.692,Ao],[.692,i-.365,h],[i-.365,i-.209,Ao],[i-.209,i,ko]])u.quad(E(R,F),E(S,F),E(S,D),E(R,D),L);u.triangle(E(R,i),E(S,i),[t,n,i],mt.slate,B.iron)}let m=Math.min(2.846,s*.237),b=Math.max(0,o*.5-s*.468),v=[t-b,n,i+m],x=[t+b,n,i+m];for(let M=0;M<p.length;M++){let R=[...p[M],i],S=[...p[(M+1)%p.length],i];M===0?u.quad(R,S,x,v,ie,B.iron):M===l+2?u.quad(R,S,v,x,ie,B.iron):u.triangle(R,S,M===p.length-1?v:x,ie,B.iron)}return new Qt(u,[t,f])}function Kf(e){let t=G["T31.08"],n=G["T31.09"],o=2.27,s=new Fe(me.tolga,e,te+Math.PI*.5+.187,qt(-34.05,-103.58)),i=y0(s,0,0,t+o,n,7.56,o,7,Hi);i.trim(-o/2,3.888,t,.176,.162,Ao);for(let h of jt(8,t/8.13,-o/2))i.window(h,2.299,1.091,1.633,"plain"),i.window(h,5.683,1.167,1.905);let c=new Qt(s.m,[(t+o)*.5,o*.5],Math.PI*.5);for(let h of jt(2,2.849))for(let u of[2.28,5.68])c.window(h,u,1.22,1.769,"plain");let l=t*.5-2.27;return s.body(l,n*.5+2.768,6.574,5.536,6.715,Ie),s.ridge(l,n*.5+2.768,6.574,5.536,6.715,1.584,ie,0),s.chimney(-4.68,.7,9.471),s.gate(-(t+o)*.5-2.127,-n*.5+.118,3.88,2.145),s.finish()}function Zf(e){let t=G["T31.20"],n=G["T31.21"],o=G["T31.22"],s=new Fe(me.opposite,e,te-Math.PI/2,qt(66.08,36.742)),i=s.body(0,0,t,n,o,Ao);for(let M of jt(5,2.822))i.window(M,1.391,1.081,.935,"plain"),i.window(M,4.291,1.152,1.893),i.window(M,7.953,1.142,1.762);for(let M of[2.632,6.148])i.trim(0,M,t+.142,.218,.14,ko);for(let M of[-1,1]){let R=new Qt(s.m,[M*t*.5,0],M*Math.PI*.5);for(let S of jt(3,2.762))R.window(S,1.378,1.067,.925,"plain"),R.window(S,4.294,1.132,1.852,"plain"),R.window(S,7.965,1.132,1.803,"plain")}s.ridge(0,0,t,n,o,2.737,ie,2);let c=G["T31.26"];s.gate(-t*.5+.164,n/2+c*.5,c,2.373,!0);let l=G["T31.23"],h=G["T31.24"],u=G["T31.25"],d=n*.5+c,f=(l-t)*.5,p=d+h*.5,m=-t*.5,b=m+l,v=s.m,x=u*.666;s.wall(f,p,l,h),v.box([f,p,x/2-.117],[l,h,x+.234],nt(Jo,.63),B.wood);for(let M of jt(7,l/7,f)){v.box([M,d-.04,1.12],[2.471,.104,2.537],nt(Jo,.426),B.wood);for(let R of jt(12,.192,M))v.box([R,d-.132,1.098],[.184,.084,2.43],nt(Jo,.795+.126*Math.sin(R*2.9)),B.wood);for(let R of[.378,1.862])v.box([M,d-.213,R],[2.395,.073,.135],nt(Jo,.71),B.wood);v.box([M,d-.218,1.114],[.049,.077,2.326],to,B.iron)}for(let[M,R]of[[m,-1],[b,1]]){v.triangle([M,p-R*h/2,x],[M,p+R*h/2,x],[M,p,u],Jo,B.wood);for(let S of jt(23,h/23)){let E=u-Math.abs(S)*2*(u-x)/h;v.box([M+R*.021,p+S,E/2-.044],[.062,h/23-.01,E+.115],nt(Jo,.749+.066*Math.sin(13*S)),B.wood)}}for(let M of[-1,1]){let R=p+M*(h/2+.299),S=m-.245,E=b+.245,F=M<0?S:E,D=M<0?E:S;v.quad([F,R,x-.075],[D,R,x-.075],[D,p,u],[F,p,u],nt(ie,.81),B.iron),v.box([f,R,x-.102],[l+.49,.122,.151],nt(Jo,.575),B.wood)}return s.finish()}function Jf(e){let t=G["T31.10"],n=22.538,o=7.943,s=new Fe(me.post,e,te-Math.PI/2-.116,qt(-192.58,89.48)),i=s.body(0,0,t,n,o,Ie);for(let c of jt(5,t/5.45))i.window(c,2.348,1.134,1.817,"plain"),i.window(c,5.876,1.193,1.962);return i.trim(0,4.058,t,.147,.175,Ao),s.returns(0,0,t,n,[2.307,5.874],6),s.ridge(0,0,t,n,o,2.171,ie,2),s.finish()}var I2=G["T31.14"],Qf=G["T31.15"],v0=te+Math.PI-.091;function th(e){let t=Qf,n=12.035,o=9.237,s=new Fe(me.gymnasium,e,v0,qt(-131.314,131.895)),i=s.body(0,0,t,n,o,Ie);for(let c of jt(13,t/13.149))Math.abs(c)>t*.5-7.531||(i.window(c,1.017,1.165,.651,"plain"),i.window(c,3.546,1.413,2.073),i.window(c,7.118,1.427,2.209));i.trim(0,5.294,t,.174,.167,ko);for(let c of[-1,1]){let l=c<0?7.77:8.03,h=c*(t-l)*.5,u=s.body(h,-n/2-1.144,l,2.304,o+.496,nt(wn,.983));for(let d of jt(3,l/3.15,h))u.window(d,3.513,1.387,2.121),u.window(d,7.307,1.373,2.594,"arched");s.ridge(h,-n/2-1.144,l,2.304,o+.496,.792,ie,0)}return s.returns(0,0,t,n,[3.546,7.119],4),s.ridge(0,0,t,n,o,2.873,ie,3),s.gate(-t/2-1.933,-n/2-.101,3.662,2.187),s.finish()}var eh=.974;function oh(e){let t=G["T31.16"],n=G["T31.17"],o=2.405,s=new Fe(me.smoliny,e,v0,qt(-191.04,142.54)),i=y0(s,0,0,t,n+o,9.592,o,1,Hi);for(let m of jt(6,(t-o)/6.223,-o/2))i.window(m,2.219,1.139,1.841,"plain"),i.window(m,5.799,1.149,1.977),i.window(m,8.231,1.124,.879,"plain");let c=new Qt(s.m,[t*.5,o*.5],Math.PI*.5);for(let m of jt(5,n/5.258))for(let b of[2.219,5.799])c.window(m,b,1.201,1.883,"plain");let l=new Qt(s.m,[t/2-o/2,-n/2],Math.PI*.25);l.door(0,.15,1.749,2.788),l.window(0,5.798,1.256,2.118);let h=G["T31.18"],u=G["T31.19"],d=-(t+h)*.5-eh,f=-(n+o-u)*.5,p=s.body(d,f,h,u,7.718,Ao);for(let m of jt(7,h/7.42,d))p.window(m,2.276,1.189,1.794,"plain"),p.window(m,5.737,1.232,1.947);return s.ridge(d,f,h,u,7.718,2.149,To,2),s.finish()}var x0=new Map([[me.karpychev.key,Gf],[me.razumov.key,Yf],[me.tolga.key,Kf],[me.opposite.key,Zf],[me.post.key,Jf],[me.gymnasium.key,th],[me.smoliny.key,oh]]);var He=([e,t],[n,o])=>Math.hypot(n-e,o-t);function co([e,t],[n,o],s){return[e+(n-e)*s,t+(o-t)*s]}function Ss([e,t],[n,o],s){let i=s/Math.hypot(n-e,o-t);return[(t-o)*i,(n-e)*i]}var eo=([e,t],[n,o])=>[e+n,t+o];function Qo(e,t,n){return se(co(e,t,.5),Math.atan2(t[1]-e[1],t[0]-e[0]),He(e,t),n)}var Tn=class{mesh=new Rt;walls=[];centre;level;floor;constructor(t,n,o=0){this.level=n,this.centre=t,this.floor=o}point(t,n){return[t[0]-this.centre[0],t[1]-this.centre[1],n-this.floor]}at(t,n=0){return this.point(t,le(this.level,t)+n)}cap(t,n,o){let s=t.map(([u,d,f])=>[u,d,f-n]),[i,c,l,h]=t;this.mesh.quad(i,c,l,h,o);for(let u=0;u<4;u++){let d=(u+1)%4;this.mesh.quad(s[u],s[d],t[d],t[u],nt(o,.82))}}rod(t,n,o,s=mt.iron,i=B.iron){this.mesh.tube(t,n,o,o,s,i,4)}post(t,n,o,s=mt.iron){let[i,c,l]=this.at(t);this.mesh.box([i,c,l+n*.5-.045],[o,o,n+.09],s,B.iron)}};function mr(e,t){let n=[e[0]];for(let o=1;o<e.length;o++){let s=e[o-1],i=e[o],c=Math.max(1,Math.round(He(s,i)/t));for(let l=1;l<=c;l++)n.push(co(s,i,l/c))}return n}function Qi(e,t,n,o,s=mt.iron,i=0,c=.11){let l=mr(t,o),h=nt(s,.9);for(let[u,d]of l.entries()){if(u===0||u===l.length-1){let p=l[u===0?1:u-1],m=se(d,Math.atan2(p[1]-d[1],p[0]-d[0]),c,c);e.cap(m.map(b=>e.at(b,n+.037)),n+.16,s),e.walls.push(m)}else e.post(d,n+.037,c,s);if(!u)continue;let f=l[u-1];for(let p of[.154,n-.031])e.rod(e.at(f,p),e.at(d,p),.044,h);for(let p=1;p<=i;p++){let m=co(f,d,p/(i+1)),[b,v,x]=e.at(m),M=.018;for(let[R,S]of[[M,0],[0,M]])e.mesh.quad([b-R,v-S,x+.15],[b+R,v+S,x+.15],[b+R,v+S,x+n-.02],[b-R,v-S,x+n-.02],s,B.iron)}}for(let[u,d]of t.entries())u&&e.walls.push(Qo(t[u-1],d,c))}var $t=[.204,.246,.226],br=[.645,.513,.256],nh=[.925,.729,.293],w0=[.537,.367,.281],rh=[4.237,4.237+G["T28.04"]];function sh(e,t,n,o){for(let i=0;i<14;i++){let c=(i/14-.5)*Math.PI,l=((i+1)/14-.5)*Math.PI;e.tube([0,0,t+n*Math.sin(c)],[0,0,t+n*Math.sin(l)],i?n*Math.cos(c):0,i===13?0:n*Math.cos(l),o,B.iron,24)}}function T0(e,t,n,o){let s=n/2,i=o?nh:nt($t,1.56),c=(h,u,d)=>[t[0]+h*s,t[1]+u*s,t[2]+d*s],l=(h,u,d,f,p=1)=>e.tube(h,u,d*s,f*s,nt(i,p),B.iron,7);for(let h of[-1,1]){l(c(h*.09,0,0),c(h*.07,0,.257),.019,.046,.83),l(c(h*.08,0,.3),c(h*.46,-.012,.539),.115,.163,.95);for(let u=0;u<9;u++){let d=u/8,f=1-.48*d*d,p=o?.96-.86*d:.7-.441*d;l(c(h*.37,0,.56-.22*d),c(h*f,0,p),.075,.012,.88+.19*(u%2))}o&&(l(c(h*.042,0,.27),c(h*.136,-.06,.665),.107,.046),l(c(h*.136,-.06,.657),c(h*.221,-.066,.686),.088,.068),l(c(h*.189,-.062,.671),c(h*.315,-.088,.62),.063,.004,.73),l(c(h*.176,-.068,.736),c(h*.176,-.068,.802),.032,.065,1.11),l(c(0,0,.23),c(h*.27,.018,.032),.084,.008,.94))}l(c(0,0,.139),c(0,0,.37),.055,.159,.88),l(c(0,0,.37),c(0,0,.543),.159,.062),o?(l(c(0,0,.759),c(0,0,.857),.047,.098),l(c(0,0,.819),c(0,0,.989),.014,.014),l(c(-.041,0,.94),c(.041,0,.94),.014,.014)):(l(c(0,-.018,.397),c(0,-.133,.65),.095,.055),l(c(0,-.131,.656),c(0,-.239,.668),.094,.068),l(c(0,-.205,.654),c(0,-.444,.586),.062,0,1.12))}function ih(e){for(let s=0;s<4;s++){let i=4.78-s*.54;e.box([0,0,s*.177-.183],[i,i,.724],s===0?mt.stone:nt(w0,1.27-s*.042))}for(let[s,i,c,l]of[[.897,2.77,.385,1.02],[1.146,2.54,.133,.92],[2.28,2.163,2.261,.94],[3.491,2.348,.22,.85],[3.694,2.681,.214,1.1],[3.837,2.445,.121,1.02]])e.box([0,0,s],[i,i,c],nt(w0,l));for(let s of[-1,1])e.box([0,s*1.092,2.378],[1.427,.053,1.257],$t,B.iron),e.box([0,s*1.12,2.378],[1.312,.044,1.141],nt($t,1.24),B.iron);let[t,n]=rh;e.turn(0,0,[[3.89,.948,$t],[3.97,.948,$t],[4.024,.822,br],[4.109,.827,$t],[t,.683,$t]],28);for(let s of[0,.5])e.tube([0,0,t+(n-t)*s],[0,0,t+(n-t)*(s+.5)],.675-s*.178,.675-(s+.5)*.178,nt($t,1.08-s*.085),B.iron,32);let o=(t+n)*.5;e.tube([0,0,o-.018],[0,0,o+.018],.599,.599,nt($t,.7),B.iron,32),e.turn(0,0,[[n,.494,$t],[n+.103,.58,$t],[n+.152,.576,br],[n+.338,.777,$t],[n+.429,.79,$t],[n+.51,.674,$t],[n+.54,.135,br]],28),sh(e,n+1.092,.58,nt($t,1.35)),T0(e,[0,0,n+1.663],2.239,!0)}function ah(e){let t=Wi*.5+.09;return[[...Ts(e),qt(e*dr,Mn-t)],[qt(e*dr,Mn+t),...ks(e)]]}function ch(e){let t=G["T29.06"],n=G["T29.07"];for(let o of[-1,1])for(let[s,i]of ah(o).entries()){let c=0,l=i.map((f,p)=>(p&&(c+=He(i[p-1],f)),c)),h=Math.round(c/n),u=1,d=i[0];for(let f=0;f<=h;f++){let p=c*f/h;for(;u<l.length-1&&l[u]<p;)u++;let m=co(i[u-1],i[u],(p-l[u-1])/(l[u]-l[u-1]));if(!(s===1&&f===h&&o===-1)){let b=f===0||f===h,v=b?.174:.128;e.post(m,t,v,mt.plaster);let[x,M,R]=e.at(m,t);e.mesh.box([x,M,R],[v+.038,v+.038,.066],mt.stone),b&&e.walls.push(se(m,te,v,v))}if(f>0){for(let b of[.165,t-.174])e.rod(e.at(d,b),e.at(m,b),.038);for(let b=1;b<=5;b++){let v=co(d,m,b/6),[x,M,R]=e.at(v),S=[x,M,R+.158];e.mesh.tube(S,[x,M,R+t-.165],.026,.022,mt.iron,B.iron,3)}e.walls.push(Qo(d,m,.123))}d=m}}}function k0(e){let t=fr,n=le(e,t),o=new Tn(t,e,n),s=new Rt;ih(s);let i=Math.cos(te),c=Math.sin(te),l=(f,p,m)=>[f*i-p*c,p*i+f*c,m],h=s.data;for(let f=0;f<h.length;f+=Je)h.set(l(h[f],h[f+1],h[f+2]),f),h.set(l(h[f+3],h[f+4],h[f+5]),f+3);ch(o);let u=o.mesh.data,d=new Float32Array(h.length+u.length);return d.set(h),d.set(u,h.length),{key:"pillar-1829",source:t,triangles:142,centre:t,angle:0,floor:n,walls:[se(t,te,4.78,4.78),...o.walls],data:d}}var lo=-6.827,M0=()=>[Es[0]+Math.cos(te)*lo,Es[1]+Math.sin(te)*lo];function A0(e){let t=new Rt,n=Es,o=le(e,n),{stone:s,plaster:i,iron:c,wood:l}=mt,h=G["T29.05"]*.5;t.turn(0,0,[[-.27,h,s],[.197,h,s],[.257,h+.009,i],[.278,h-.157,s],[.081,h-.186,s],[.079,.001,s]],28),t.turn(0,0,[[.067,.431,$t],[.228,.438,$t],[.269,.278,br],[.81,.151,$t],[.962,.481,$t],[1.064,.545,$t],[1.113,.404,$t],[1.193,.216,br],[1.216,0,$t]],20),T0(t,[0,0,1.203],G["T29.04"],!1);let u=G["T29.02"],d=le(e,M0())-o,f=d+G["T29.03"],p=d+G["T29.01"];for(let b of[-.375,.375]){let v=u*b;for(let x of[-.205,.203])t.tube([lo+x*1.2,v,d-.112],[lo+x,v,f],.043,.038,c,B.iron);t.box([lo,v,f-.074],[.592,.06,.073],c),t.tube([lo-.213,v,f-.104],[lo-.315,v,p],.032,.029,c,B.iron)}for(let b=0;b<5;b++)t.box([lo-.228+b*.114,0,f-.024],[.104,u,.048],nt(l,1-.062*(b%2)),B.wood);for(let b=0;b<2;b++)t.box([lo-.244-b*.042,0,p-.168+b*.115],[.042,u,.106],l,B.wood);let m=Array.from({length:24},(b,v)=>[n[0]+h*Math.cos(v*Math.PI/12),n[1]+h*Math.sin(v*Math.PI/12)]);return{key:"garden-basin",source:[463,-37],triangles:904,centre:n,floor:o,angle:te,walls:[m,se(M0(),te,.647,u)],data:t.data}}var So=[620,-370,176,160],[gr,tn,E0,ta]=So,Kt=2.5,lh=Math.SQRT1_2/Kt,fe=E0*Kt,ge=ta*Kt,Eo=fe*ge,ea=e=>Math.min(1,Math.max(0,e)),kn=e=>{let t=ea(e);return t*t*(3-2*t)},Ps=e=>Math.round(255*ea(e));function en(e,t){let n=Math.floor((e-gr)*Kt),o=Math.floor((t-tn)*Kt);return n<0||o<0||n>=fe||o>=ge?-1:n+o*fe}function be(e,t,n,o=!1){let s=1/0,i=!1,c=e[o?e.length-1:0],l=c[0],h=c[1];for(let u=o?0:1;u<e.length;u++){let d=e[u][0],f=e[u][1],p=d-l,m=f-h,b=ea(((t-l)*p+(n-h)*m)/(p*p+m*m||1)),v=t-l-p*b,x=n-h-m*b;s=Math.min(s,v*v+x*x),o&&h>n!=f>n&&t<l+(n-h)*p/m&&(i=!i),l=d,h=f}return Math.sqrt(s)*(o&&!i?-1:1)}function Fs(e,t,n){let o=E0,s=0,i=ta,c=0;for(let[f,p]of e)o=Math.min(o,f-gr-t),s=Math.max(s,f-gr+t),i=Math.min(i,p-tn-t),c=Math.max(c,p-tn+t);let l=Math.max(0,Math.floor(o*Kt)),h=Math.min(fe,Math.ceil(s*Kt)),u=Math.max(0,Math.floor(i*Kt)),d=Math.min(ge,Math.ceil(c*Kt));for(let f=u;f<d;f++)for(let p=l;p<h;p++)n(p+f*fe,gr+(p+.5)/Kt,tn+(f+.5)/Kt)}function fh(e){let t=new Float32Array(Eo).fill(10),n=[];for(let o of e){if(o.length<3)continue;let s=ta,i=0;for(let[,c]of o)s=Math.min(s,c-tn),i=Math.max(i,c-tn);for(let c=Math.max(0,Math.floor(s*Kt));c<Math.min(ge,Math.ceil(i*Kt));c++){n.length=0;let l=tn+(c+.5)/Kt,[h,u]=o[o.length-1];for(let[d,f]of o)u>l!=f>l&&n.push((h+(d-h)*(l-u)/(f-u)-gr)*Kt),h=d,u=f;n.sort((d,f)=>d-f);for(let d=1;d<n.length;d+=2){let f=Math.max(0,Math.floor(n[d-1])),p=Math.min(fe,Math.ceil(n[d]));p>f&&t.fill(0,c*fe+f,c*fe+p)}}}for(let o of[1,-1]){let s=o*fe;for(let i=1;i<ge;i++){let c=o===1?i*fe:Eo-1-i*fe;for(let l=0;l<fe;l++){let h=c+l*o,u=Math.min(t[h],t[h-s]+1/Kt);l>0&&(u=Math.min(u,t[h-o]+1/Kt,t[h-s-o]+Math.SQRT2/Kt)),l+1<fe&&(u=Math.min(u,t[h-s+o]+Math.SQRT2/Kt)),t[h]=u}}}return t}var Ro=1,hh=2;function R0(e,t){let n=new Uint8Array(Eo*4),o=new Uint8Array(Eo),s=new Uint8Array(Eo),i=new Float32Array(Eo),c=fh(e.walls);Fs(sr.points,0,(f,p,m)=>{let b=be(sr.points,p,m,!0);if(b<=0||(e.level(p,m)??0)<.35)return;let v=4*f;i[f]=.46*Math.sin(p*1.03-m*.69)+.32*Math.sin(m*1.7+p*.72)+.22*Math.cos(p*3.1+m*2.7),n[v+1]=Ps(.28+.047*i[f]),n[v+2]=255,n[v+3]=Math.round(128*kn(b/8))});function l(f,p,m){n[f]=Math.round(n[f]+(p-n[f])*m)}function h(f){let{points:p,cover:m}=f;Fs(p,0,(b,v,x)=>{let M=b*4;if(!n[M+3])return;let R=be(p,v,x,!0),S=kn((R+1.23*i[b])/(m==="bank"?6:3));m==="court"?l(M+1,110,S):l(M,Ps((m==="bank"?.94:m==="worn"?.58:.8)+.15*i[b]),S)})}function u({points:f,width:p},m){let b=p*.5;Fs(f,b+1.7,(v,x,M)=>{let R=v*4;if(!n[R+3])return;let S=be(f,x,M),E=b-S,F=kn(.49+E*.71+.345*i[v]);if(m==="verge"){l(R,204,F);return}E>=-lh&&(s[v]=Ro),l(R,0,Math.max(F,kn(.68+E*1.6)));let D=(m==="sand"?228:m==="foot"?189:158)+i[v]*13;l(R+1,D,F),m==="cart"&&(n[R+2]=Ps(S/2.5))})}for(let f of[...Fi].sort((p,m)=>p.priority-m.priority)){if(f===sr)continue;let{cover:p}=f;p==="cart"||p==="foot"||p==="sand"?u(f,p):h(f)}for(let f of e.verge)u(f,"verge");for(let f of e.ways)u(f,"sand");function d([f,p,m],b){let v=b?3.5+m:1.05+m;Fs([[f,p]],v,(x,M,R)=>{let S=Math.hypot(f-M,p-R)-m,E=x*4;if(!(S>v||!n[E+3])){if(b){let F=kn(1-S/3.5);o[x]=Math.max(o[x],Ps(F)),n[E]=Math.round(n[E]*(1-F*.68)),n[E+1]=Math.round(n[E+1]*(1-F*.67)),S<.62&&(s[x]|=hh)}else S<.28&&(s[x]|=Ro);c[x]=Math.min(c[x],Math.max(0,S)*(b?.83:1.86))}})}for(let f=0;f<Eo;f++)c[f]<.51&&(s[f]=Ro);for(let f of e.stems)d(f,!0);for(let f of t)d(f,!1);for(let f=0;f<Eo;f++){let p=f*4;if(!n[p+3]){s[f]=Ro;continue}let m=c[f];m<2.1&&(n[p]=Math.round(n[p]*kn(m/.93)),n[p+3]===128&&(n[p+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:n,shelter:o,blocked:s}}var Is={"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var S0={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var P0=e=>e.map(([t,n])=>[t,n]),on=e=>P0(Is[e]),yr=[816.07,-323.04],ph=[869.8,-402.6],vr=[[yr,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],ph]],zs=e=>P0(S0[e]),F0=zs("R04"),I0=zs("R06"),mh=zs("R03"),Q2=zs("R01");function z0(e,t){return t<-300&&t>-432&&e>680&&be(mh,e,t)<1.9||e>671&&e<907&&t<-24&&t>-442&&(be(F0,e,t)<G["T08.03"]/2+.53||e>795&&t<-301&&vr.some(n=>be(n,e,t)<(G["T09.03"]+G["T09.05"])/2))?!0:e>545&&e<813&&t<11&&t>-107&&be(I0,e,t)<(e<721?4.7:1.75)}var Ds=on("Z03-B1"),oa=.14,bh=G["T08.04"],[xr,wr]=Ds.slice(7,9),_s=(bh+oa)*.5/He(xr,wr),_0=[eo(yr,[(xr[0]-wr[0])*_s,(xr[1]-wr[1])*_s]),eo(yr,[(wr[0]-xr[0])*_s,(wr[1]-xr[1])*_s])],gh=on("Z03-O1"),Ls=gh.map(e=>eo(e,[5.33,-11.65]));function yh(e){let[t,n]=Ls,o=G["T08.01"],s=G["T08.02"],c=He(t,n)/6-s,l=mr(Ls,s+c),h=nt(mt.plaster,.94);for(let[u,d]of l.entries()){if(u%3===0){let[m,b,v]=e.at(d);e.mesh.box([m,b,v+.414],[c*2.7,c*2.95,o+.153],h),e.mesh.box([m,b,v+o+.033],[.422,.422,.116],mt.stone),e.mesh.box([m,b,v+o+.115],[.329,.329,.054],h)}else e.post(d,o+.016,c);if(!u)continue;let f=l[u-1],p=.124;for(let m of[p,o-.053])e.rod(e.at(f,m),e.at(d,m),.052);for(let m=0;m<5;m++){let b=co(f,d,(m+.5)/5),v=x=>{let M=x*Math.PI/6,R=.192*Math.cos(M)/He(f,d);return e.at(eo(b,[R*(d[0]-f[0]),R*(d[1]-f[1])]),o*.523+.212*Math.sin(M))};for(let x=0;x<12;x++)e.rod(v(x),v(x+1),.023);e.rod(e.at(b,p),e.at(b,o*.523-.21),.029),e.rod(e.at(b,o*.523+.21),e.at(b,o-.051),.029)}}e.walls.push(Qo(t,n,.282))}function vh(e,t){let n=G["T05.01"],o=[.689,.579,.443],s=mr(t,.544),i=s.map((c,l)=>{let h=s[Math.max(0,l-1)],u=s[Math.min(s.length-1,l+1)],d=l?Ss(h,c,1):Ss(c,u,1),f=l===s.length-1?d:Ss(c,u,1),[p,m]=eo(d,f),b=n*.5/(p*d[0]+m*d[1]);return[eo(c,[-p*b,-m*b]),eo(c,[p*b,m*b])]});for(let c=1;c<s.length;c++){let[l,h]=i[c-1],[u,d]=i[c],f=c%6===0||t.length>2&&c<6?.021:.063;e.cap([e.at(l,.022),e.at(u,f),e.at(d,f),e.at(h,.022)],.134,nt(o,1+.046*Math.sin(c*19))),f>.05&&e.rod(e.at(u,.058),e.at(d,.058),.033,nt(mt.wood,1.05),B.wood);for(let[p,m]of[[l,u],[h,d]])e.rod(e.at(p,.063),e.at(m,.063),.076,mt.plaster,B.wood)}}function xh(e){let t=on("Z02-S2"),n=vr[1].at(-1),o=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...t.slice(1).map((i,c)=>[t[c],i]),[[875,-387],[873,-399]]];for(let i of o){let c=mr(i,1.37);for(let[l,h]of c.entries()){if(l%11>=7||He(h,n)<2.9)continue;let u=eo(h,[2+Math.sin(l*7)*.78,Math.cos(l*3)*.65]),d=e.at(u,-.184),f=[d[0]+Math.cos(l)*.092,d[1]-.12,d[2]+.281+Math.sin(l*11)*.065],p=nt(mt.stone,.68+.23*Math.cos(l*7));e.mesh.tube(d,f,.87,.41,p,B.matte,6),e.mesh.tube(f,[f[0]+.12,f[1]-.09,f[2]+.087],.41,0,p,B.matte,6)}}let s=G["T09.04"];for(let[i,c]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let l=-4;l<=4;l++){let h=eo(c,[Math.cos(i*11+l)*.654,l*.61]),u=e.at(h,-.094),d=[u[0]-.064,u[1]+.137,u[2]+s*(.84+.25*Math.cos(i*8+l))],f=[.275+.052*Math.sin(i+l),.364+.068*Math.cos(l),.143];e.mesh.tube(u,d,.51,.339,f,B.matte,5),e.mesh.tube(d,[d[0]+.17,d[1],d[2]+.18],.339,0,nt(f,1.19),B.matte,5)}}function D0(e){let t=[790,-235],n=new Tn(t,e);yh(n);let o=G["T08.01"],s=co(Ls[1],Ds[1],.12);for(let c of[.154,o-.031])n.rod(n.at(Ls[1],c),n.at(s,c),.047);Qi(n,[s,...Ds.slice(1,8),_0[0]],o,2.38,mt.iron,8,oa),Qi(n,[_0[1],...Ds.slice(8)],o,2.38,mt.iron,8,oa);for(let c of vr)vh(n,c);let i=se(vr[1].at(-1),0,G["T05.05"],G["T05.05"]);return n.cap(i.map(c=>n.at(c,.031)),.106,[.644,.563,.431]),xh(n),{key:"volga-rail",source:t,triangles:60364,angle:0,centre:t,floor:0,walls:n.walls,data:n.mesh.data}}var ze=[.725,.646,.516],An=[.647,.565,.454],Me=[.847,.783,.672],L0=[.673,.417,.294],q0=[.275,.326,.298];function wh(e){let{edge:t,top:n,opening:o}=Dt,s=36;function i(l,h,u=0,d=0){let f=Math.PI*(h/s-.5),p=Math.sin(f)*o;return[l*(t+d),p+u*Math.sin(f),$i(l*t,p)-n+u*Math.cos(f)]}let c=l=>[l[0],l[1],-.36];for(let l=1;l<=s;l++){let h=nt(ze,.876+.09*Math.sin(l*37));e.quad(i(1,l-1),i(-1,l-1),i(-1,l),i(1,l),h);for(let u of[-1,1]){let d=i(u,l-1),f=i(u,l);e.quad(d,f,c(f),c(d),An);let p=i(u,l-1,0,.126),m=i(u,l,0,.126),b=i(u,l-1,.57,.126),v=i(u,l,.57,.126);e.quad(p,m,v,b,nt(Me,.92+.076*Math.sin(l*3.47))),e.quad(d,f,m,p,ze),e.quad(b,v,i(u,l,.57),i(u,l-1,.57),An)}}}function Mh(e,t){let{edge:n,clear:o,start:s,end:i}=Dt,c=n-o,l=t*(n+o)*.5,h=i-s,u=(s+i)/2;e.box([l,u,.096],[c*.939,h,.204],ze);for(let d of[.323,.931,1.05])e.box([l,u,d],[.086,h,.072],mt.iron,B.iron);for(let d=0;d<=16;d++){let f=s+.29+(h-.58)*d/16;if(d%4===0?(e.box([l,f,.552],[c*.89,.48,1.113],Me),e.box([l,f,1.13],[c,.569,.105],ze),e.box([l,f,1.204],[c*.8,.486,.072],Me)):e.box([l,f,.656],[.121,.121,.986],mt.iron,B.iron),d!==16)for(let p=1;p<=10;p++){let m=f+p*(h-.58)/176;e.box([l,m,.619],[.039,.039,.693],mt.iron,B.iron)}}}function j0(){let e=new Rt,{edge:t,start:n,end:o,opening:s}=Dt;e.box([0,(n+o)/2,-.216],[2*t,o-n,.44],ze),e.box([0,(n+o)/2,-.497],[2*t+.332,o-n,.176],Me);for(let i of[-1,1]){let c=i>0?o:n,l=Math.abs(c)-s,h=(c+i*s)/2;e.box([0,h,-6.2],[2*t,l,11.413],An);for(let u of[-1,1]){let d=u*(t+.084);e.box([d,h,-1.03],[.265,l,.39],ze),e.box([d,h,-.745],[.36,l,.213],Me);for(let f=0;f<20;f++){let p=-1.426-f*.449;e.box([u*(t+.016),h,p],[.14,l-.025,.435],nt(ze,.94+.051*Math.sin(f*23+i)))}e.box([d,i*(s+.276),-8.67],[.29,.552,4.09],Me),e.box([d,i*(s+.483),-6.64],[.46,.96,.287],ze)}Mh(e,i)}return wh(e),{key:"volga-stone",source:[663.8,19.1],triangles:2512,centre:Xo,angle:Wo,floor:Dt.top,walls:[],data:e.data}}function Th(e,t,n){let o=G["T25.05"];for(let s of[-1,1]){e.box([t+s*.437,0,n+o*.404],[.095,.978,o*.81],mt.chalk,B.wood);for(let i=0;i<5;i++){let c=n+.157+i*.326;e.tube([t+s*.49,-.466,c+.107],[t+s*.49,.466,c-.11],.069,.069,mt.iron,B.wood,5)}e.triangle([t-.497,s*.49,n+o*.804],[t+.497,s*.49,n+o*.804],[t,s*.49,n+o-.042],mt.chalk,B.wood),e.quad([t,-.584,n+o],[t,.584,n+o],[t+s*.595,.584,n+o*.799],[t+s*.595,-.584,n+o*.799],q0,B.iron)}e.box([t,.466,n+o*.405],[.911,.07,o*.805],mt.wood,B.wood),e.box([t,.418,n+.733],[.671,.05,1.388],nt(mt.wood,.32),B.wood)}function kh(e,t){let n=G["T26.03"],o=G["T25.06"],s=Dt.top-lr.base,i=-t-n/2;e.box([i,0,s-.179],[n+.061,o,.356],nt(mt.wood,.82),B.wood);for(let c of[-1,1]){e.box([i,c*o*.478,s+.795],[n,.069,.11],mt.iron,B.iron),e.tube([-t,-c*o*.358,s-3.61],[-t-n*.79,-c*o*.358,s-.19],.127,.127,mt.wood,B.wood);for(let l=0;l<7;l++)e.box([-t-l*n/6,c*o*.478,s+.39],[.071,.071,.891],mt.iron,B.iron)}Th(e,i-.725,s)}function Ah(e,t,n){let s=Dt.top-lr.base+2.69;e.box([t,0,s-1.355],[.22,2*1.77,2.77],L0);for(let i=1;i<=20;i++){let c=(l,h,u)=>[u,Math.cos(l*Math.PI/20)*h,s+Math.sin(l*Math.PI/20)*h];e.triangle([t+.121,0,s],c(i,1.77,t+.121),c(i-1,1.77,t+.121),L0),e.quad(c(i-1,1.77,t+.21),c(i,1.77,t+.21),c(i,1.77+.383,t+.21),c(i-1,1.77+.383,t+.21),nt(Me,i%2?.92:1))}for(let i of[-1,1])e.box([t,i*(1.77+.196),s-1.406],[.419,.387,2.842],Me);for(let i=1;i<23;i++){let c=i*.186-2.706,l=c<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-c*c));l>0&&e.box([t+.136,0,s+c],[.033,l*2,.011],An)}e.box([-t,0,s-1.27],[.319,1.639,2.656],nt(mt.wood,.58),B.wood);for(let i of[s-.37,s-2.13])e.box([-t-.177,0,i],[.09,1.64,.073],mt.iron,B.iron);for(let i of[-1,1])e.box([-t-.08,i*.899,s-1.27],[.31,.182,2.793],ze);e.box([-t,0,s+.147],[.531,2.239,.21],Me);for(let i of[-1,1])for(let c of[-.57,0,.57])e.box([c*t,i*n,2.76],[.71,.196,1.014],An),e.box([c*t,i*(n+.107),2.556],[.353,.04,.647],mt.iron)}function C0(){let{width:e,depth:t,u:n,v:o}=lr,s=a0(n,o),i=new Rt,l=(Math.min(e,t)+.84)*.5*Math.tan(G["T25.03"]*Math.PI/180),h=G["T25.04"]-l,u=e*.5,d=t*.5;i.box([0,0,(h-1.55)/2],[e,t,h+1.55],nt(Me,.938)),i.box([0,0,-.094],[e+.491,t+.491,2.29],ze);for(let[f,p,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[h-.52,.425,.416],[h-.178,.289,.714]])i.box([0,0,f],[e+m,t+m,p],f>4?Me:ze);for(let f of[-1,1]){for(let p of[-1,1]){i.box([f*(u-.461),p*(d-.461),h*.48],[1.227,1.227,h*.96],ze);for(let m of[1.328,5.48,10.5,h-.691])i.box([f*(u-.461),p*(d-.461),m],[1.391,1.391,.304],Me)}for(let p of[7.705,12.676])for(let m of[-1,0,1]){let b=p>11?1.179:1.689;for(let v of[0,1]){if(!v&&m===0&&p<10)continue;let x=f*(v?d:u),M=(R,S,E,F,D)=>{let L=v?[m*4.06,x+f*R,p+F]:[x+f*R,m*4.06,p+F];i.box(L,v?[E,S,b]:[S,E,b],D)};M(.016,.16,1.19,0,An),M(.102,.039,.897,0,nt(mt.panes,.716));for(let R of[-.272,0,.272])i.box(v?[m*4.06+R,x+f*.142,p]:[x+f*.142,m*4.06+R,p],[.045,.045,b+.023],mt.iron,B.iron);i.box(v?[m*4.06,x,p-b*.5]:[x,m*4.06,p-b*.5],v?[1.38,.331,.15]:[.331,1.38,.15],Me)}}}return Ah(i,u,d),kh(i,u),Ho(i,[0,0,h],e+.84,t+.84,l,q0),{key:"volga",source:[698,2.8],triangles:2716,centre:s,angle:Wo,floor:lr.base,walls:[se(s,Wo,e+.52,t+.52)],data:i.data}}var Mr=new Map([...x0,[Ji.key,b0],[xs.key,r0],["volga-stone",j0],["volga",C0],["volga-rail",D0],["pillar-1829",k0],["garden-basin",A0]]);function nn(e){let t=atob(e),n=new Uint8Array(t.length);for(let o=0;o<t.length;o++)n[o]=t.charCodeAt(o);return n.buffer}function na(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let n=t.getUint32(4,!0),o=[8,12,16].map(h=>t.getFloat32(h,!0)),s=[20,24,28].map(h=>t.getFloat32(h,!0));if(![...o,...s].every(Number.isFinite)||Math.min(...s)<=0)throw new Error("Model dimensions");let i=(e.byteLength-32-8*n)/6;if(i<=0||i>12e5||i%3!==0||n<1||n>256)throw new Error("Model size");let c=[],l=32;for(let h=0;h<n;h++){let u=t.getUint32(l,!0);if(u===0||u%3!==0||l+8+u*6>e.byteLength)throw new Error("Material size");let d=t.getUint32(l+4,!0);c.push({rgbm:d,points:new Uint16Array(e,l+8,u*3)}),l+=8+u*6}if(l!==e.byteLength)throw new Error("Model length");return{count:i,origin:o,size:s,parts:c}}var ra=[1911,1962,2026],Eh=ra[0];var Rh=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],V0=["cover","reflection","landlight","walls"],Sh=e=>V0.some(t=>t===e),Ph=[...Rh.filter(e=>!Sh(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Fh=["mesh.bin.gz","scene.json",...V0.map(e=>`${e}.webp`)],Ih=["placements.json.gz","survey.json"];function B0(e,t){return e===Eh?t:`${e}-${t}`}var zh=[...Ph,...ra.flatMap(e=>Fh.map(t=>B0(e,t)))],wd=[...zh,...ra.flatMap(e=>Ih.map(t=>B0(e,t)))];function ee(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function _h(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Dh(e,t=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=n}function Lh(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function qs(e,t){return Array.isArray(e)&&e.length===t&&e.every(Lh)}function N0(e){if(!_h(e)||!Dh(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&qs(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let o of e.opaque)if(!qs(o,6)||o[4]>=o[5]||Math.hypot(o[0]-o[2],o[1]-o[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,n=e.points;for(let o=0;o<n.length;o++){let s=n[o],i=n[(o+1)%n.length];if(!qs(s,2)||!qs(i,2)||s[0]===i[0]&&s[1]===i[1])return!1;t+=s[0]*i[1]-i[0]*s[1]}return t>1e-5}var U0={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},Td=Object.keys(U0),Ct=class extends Error{code;phase;meta;constructor(t,n,o={},s=U0[t]){super(s),this.code=t,this.phase=n,this.meta=o}};function Po(e,t,n,o={}){return e instanceof Ct?(e.meta={...o,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new Ct("TIMEOUT",n,o):new Ct(t,n,o)}function js(e,t,n){let o=e.status,s={asset:t,status:o,expectedVersion:n.slice(0,16)};if(o!==200)throw new Ct(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",s);if(!e.body)throw new Ct("FETCH","fetch",s);if(e.headers.get("content-type")?.includes("text/html"))throw new Ct("MIME","fetch",s);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new Ct("GZIP_STREAM","unpack",s);return e.body}function O0(e){let t=n=>{throw new Ct(n,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function $0(e){let t=document.getElementById("launch-help"),n=t?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),s=performance.now(),i=!1,c=null,l=null,h=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let d=t.querySelector("button");d&&(d.hidden=!0);let f=t.querySelector("span");f&&(f.textContent="Долго загружается?")}function u(d,f){let p=f?.meta,m={route:e,build:n,phase:d,code:f?.code??null,asset:p?.asset??null,expectedVersion:p?.expectedVersion??null,status:p?.status??null,elapsedMs:Math.round(performance.now()-s),bytes:p?.bytes??null,year:c,restored:l,firstFrame:i};for(let b of o)b.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return u("script"),{begin(d){s=performance.now(),i=!1,c=d??null,l=null,t&&(t.hidden=!1),u("capabilities")},stage(d){u(d)},scene(d,f=!1){c=d,l=f,u("fetch")},ready(d){i&&c===d&&!h||(h=!1,i=!0,c=d,t&&(t.hidden=!0),u("ready"))},fail(d,f){h=!0,f!==void 0&&(c=f),u(d.phase,d);let p=d.meta.asset;return d.message+" ["+d.code+(p?" · "+p:"")+"]"}}}var qh=new TextDecoder("utf-8",{fatal:!0});function G0(e){try{return JSON.parse(qh.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function H0(e,t,n){let o={asset:n,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new Ct("SIZE","integrity",o);let s=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new Ct("CRYPTO","integrity",o)})):httpHash(new Uint8Array(e));if(Array.from(s,c=>c.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new Ct("HASH","integrity",o);return e}async function sa(e,t){let n=new Uint8Array(t),o=e.getReader(),s=0;try{for(;;){let i=await o.read();if(i.done)break;if(s+i.value.byteLength>t)throw await o.cancel(),new Ct("SIZE","integrity",{bytes:s+i.value.byteLength});n.set(i.value,s),s+=i.value.byteLength}}finally{o.releaseLock()}return s===t?n.buffer:n.slice(0,s).buffer}async function X0(e,t){return sa(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var ia=[245,-474,710,684],Tr=2,[jh,Ch,Vh,W0]=ia,rn=Vh*Tr,kr=W0*Tr+ge,Ar=4*rn*(kr-ge),Y0=(e,t)=>{let n=Math.floor((e-jh)*Tr),o=Math.floor((t-Ch)*Tr);return n<0||n>=rn||o<0||o>=Tr*W0?-1:n+o*rn},Dd=[[729,-252],[740,-249],[756,-256],Jt(50,19),Jt(50,4),[790,-269],[797.2,-270]],Ld=on("Z06-R3"),Bh=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],qd=[[Jt(36,-14),[794.8,-298.9],[802,-300.5]],[Jt(21,-14),[790,-313.4],[798,-320]],[Jt(0,-14),[780,-331.24],[790,-340]],[Bh[2],[793,-396],[811.8,-409]]],Nh=[...on("Z04-R2")];Nh[0]=[459.3,-291.1];var Uh={resurrection:G["T33.01"],"proboi-19":G["T33.02"],elijah:G["T33.03"],rubleny:G["T10.03"],spas:null,"tikhon-19":G["T23.03"]};function K0(e,t,n){let o=Object.keys(Uh);ee(Array.isArray(e)&&e.length===o.length,"силуэты храмов");let s=[],i=new Set;for(let[c,l]of o.entries()){let h=e[c];ee(h&&typeof h=="object"&&"key"in h&&h.key===l&&"id"in h&&"angle"in h&&"centre"in h&&"length"in h&&"floor"in h,"ориентир");let{id:u,centre:d,angle:f,floor:p,length:m}=h;ee(typeof u=="number"&&Number.isSafeInteger(u)&&u>0&&u<1e5&&!i.has(u)&&Array.isArray(d)&&d.length===2&&d.every(Number.isFinite)&&d[0]>180&&d[0]<850&&Math.abs(d[1])<400&&typeof f=="number"&&Number.isFinite(f)&&Math.abs(f)<7&&typeof p=="number"&&p>1&&p<36&&typeof m=="number"&&Number.isSafeInteger(m)&&m>40&&m<=6e5&&n+m<=t.byteLength,"привязка ориентира"),i.add(u),s.push({key:l,id:u,centre:[d[0],d[1]],angle:f,floor:p,data:t.slice(n,n+m)}),n+=m}return ee(n===t.byteLength,"окончание данных храмов"),s}var En={west:-490,south:-1400,pitch:3.5,width:637,height:681};var Ud=G["T02.01"],Er=En.width*En.height;function Z0(e){if(e.byteLength!==Er*2)throw new Error("Изменилась сетка рельефа Стрелки.");let t=new DataView(e),n=new Float32Array(Er),o=0;for(let s=0;s<n.length;s++)o=(s%En.width?o:0)+t.getInt16(s*2,!0)<<16>>16,n[s]=o*.001;return n}function J0(e,t,n){let{west:o,south:s,pitch:i,width:c,height:l}=En,h=(t-o)/i,u=(n-s)/i,d=Math.floor(h),f=Math.floor(u);if(!(d>=0&&f>=0&&d<c-1&&f<l-1))return null;let p=d+f*c,m=h-d,b=u-f;return(1-Math.max(m,b))*e[p]+Math.min(m,b)*e[p+c+1]+Math.abs(m-b)*e[p+(m>b?1:c)]}var Od=[{id:"K1",origin:[846,-543],azimuth:75,width:G["T03.01"],rise:G["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:G["T03.02"],rise:G["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:G["T03.03"],rise:G["T03.08"]}],$d=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:G["T07.01"],apron:G["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:G["T07.02"],apron:G["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:G["T07.03"],apron:G["T07.06"]}];function Oh(e){let t=Er*2;ee(e.byteLength>t+Ar,"покрытия Стрелки");let n=new Uint8Array(e,t,Ar),o=t+Ar;ee(e.byteLength>o+4,"длина описания Стрелки");let s=new DataView(e).getUint32(o,!0),i=o+4+s;ee(s>0&&s<1024*1024&&i<e.byteLength,"описание Стрелки");let c=G0(e.slice(o+4,i));ee(c&&typeof c=="object"&&"version"in c&&c.version===6&&"skyline"in c&&"linden"in c&&"members"in c&&"retired"in c&&"barriers"in c,"план Стрелки");let l=new Map;ee(c.members&&typeof c.members=="object"&&!Array.isArray(c.members),"ключи Стрелки");let h=new Set,u=b=>{ee(Array.isArray(b)&&b.length===3&&b.every(Number.isSafeInteger),"интервал Стрелки");let[v,x,M]=b;return ee(v>0&&v<1e5&&!h.has(v)&&x>=0&&M>x&&M<=16777216&&x%3===0&&M%3===0,"привязка Стрелки"),h.add(v),[v,x,M]};for(let[b,v]of Object.entries(c.members))ee(/^[a-z][a-z0-9-]{0,85}$/.test(b),"ключ Стрелки"),l.set(b,u(v));ee(Array.isArray(c.retired),"замены Стрелки");let d=c.retired.map(u),f=0;for(let[,b,v]of[...l.values(),...d].sort((x,M)=>x[1]-M[1]))ee(b>=f,"пересечение интервалов Стрелки"),f=v;let{barriers:p,linden:m}=c;return ee(Array.isArray(m)&&m.length===2&&m.every(b=>Number.isSafeInteger(b)&&b>=0&&b%3===0)&&m[0]!==m[1],"модель липы"),ee(Array.isArray(p)&&p.length<8192&&p.every(N0),"границы Стрелки"),{values:Z0(e.slice(0,t)),paving:n,members:l,retired:d,barriers:p,linden:m,skyline:K0(c.skyline,e,i)}}var Cs="district.bin.gz";async function Q0(e){let n=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!n||Number(n[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let o={sha256:n[1],bytes:Number(n[2])},s={asset:Cs,expectedVersion:o.sha256.slice(0,16)},i;try{let l=await fetch("/yaroslavl-walk/"+Cs+"?v="+s.expectedVersion,{credentials:"omit",redirect:"error",signal:e});i=await sa(js(l,Cs,o.sha256),o.bytes)}catch(l){throw e.aborted&&e.reason?.name==="TimeoutError"?new Ct("TIMEOUT","fetch",s):(e.throwIfAborted(),Po(l,"FETCH","fetch",s))}let c=await H0(i,o,Cs);e.throwIfAborted();try{let l=await X0(c,Er*2+Ar+3145728);return Oh(l)}catch(l){throw Po(l,"GZIP_STREAM","unpack",s)}}function $h(){let e=[];for(let t of[-1,1])for(let n of[0,1]){let o=1+n+ +(t>0)*2;for(let s=0;s<23;s++){let i=s%2===0,l=Math.floor(s/2)/(i?11:10),h=n?Mn+8.5:i?18:10,u=n?As-(i?18:12):Mn-8.5,d=o*23+s,f=h+l*(u-h)+Math.cos(d*11.147)*1.75,p=(i?18.9:9.84)+Math.sin(d*7.1)*1.27,m=9.45+1.15*Math.sin(d*4.29);e.push({root:qt(p*t,f),width:m,height:13.6+1.85*Math.cos(d*5.52),angle:d*2.39%(2*Math.PI),group:o})}}return e}var aa=$h(),Gh=G["T09.03"],Hh=G["T09.02"],t1=[[812,-315],[815,-333],[820,-349],[823,-365],[816,-378]],Xh=t1.map((e,t)=>({root:t===0?[811.87,-313.17]:t===4?[821.1,-361.7]:[814.31+1.42*(t-1),-334.54-Hh*(t-1)+.234*Math.sin(t*7)],width:Gh*(1+.04*Math.sin(t*8)),height:G["T09.01"]*(1-.073*Math.sin(t*9)**2),angle:t*1.21,group:0}));function Vs(e,t){if(!(e<810||e>825||t<-380||t>-310))return Xh[t1.findIndex(([n,o])=>Math.abs(e-n)<.02&&Math.abs(t-o)<.02)]}function e1(e,t){if(e<295||e>569||t<-141||t>176)return!1;let[n,o]=Xi(e,t);return Math.abs(n)<35&&o>=-8&&o<=As+8}var Wh=Is["Z04-20"].map(([e,t])=>[e,t]),o1=(e,t)=>e>448&&e<810&&t<-470&&t>-947&&be(Wh,e,t,!0)>-18;function Yh(e,t){return e>=380&&e<=1650&&t>=-1120&&t<=275}function n1(e,t,n,o){return o?Yh(t,n):o1(t,n)||e==="gallery-rail"&&t>=310&&t<550&&n>-120&&n<153?!0:e==="garden-bench"&&(t>710&&n<-116&&n>-420||t>400&&t<494&&Math.abs(n)<67)}function r1(e,t,n){return n<=.18||Math.abs(e-793)<.03&&Math.abs(t+234)<.03||z0(e,t)||e1(e,t)||!!Vs(e,t)||o1(e,t)||e>684&&e<1060&&t<-497&&t>-960||e>706&&e-t*.38>794&&e<1010&&t>-510&&n<1.6}var Kh=G["T03.05"],Zh=G["T03.04"]*.01,s1=`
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
  float width=mix(max(.04,slope)*${G["T36.01"].toFixed(2)},${(Kh*Zh).toFixed(4)},spit);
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
`;var Ns=[628,-492,316,440],Fo=2,i1=e=>Math.max(0,Math.min(1,e));function ca([e,t,n,o]){let s=document.createElement("canvas");s.width=n*Fo,s.height=o*Fo;let i=s.getContext("2d",{willReadFrequently:!0});return i.setTransform(Fo,0,0,Fo,-e*Fo,-t*Fo),i.lineJoin=i.lineCap="round",i}function a1(e,t,n){let o=ca(n);return o.drawImage(e,...t.origin,...t.grid.map(s=>(s-1)*t.cell)),o.getImageData(0,0,o.canvas.width,o.canvas.height).data}function c1(e,t,n,o,s,i,c){let[l,h,u,d]=i,f=ca(i),p=ca(i),{plan:m,forms:b,meta:v}=e,x=t.positions;function M(O){f.beginPath();for(let[W,V]of O)f.lineTo(W,V)}let R={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let O of t.gardens)for(let[W,V]of m.gardens[O].plots)M(V),f.fillStyle=R[W]?`rgb(${R[W]},0,0)`:"blue",f.fill();for(let O of t.gardens)for(let[,W,V]of m.gardens[O].ways)M(V),f.globalCompositeOperation="destination-over",f.strokeStyle="lime",f.lineWidth=W+2.6,f.stroke(),f.globalCompositeOperation="source-over",f.strokeStyle="blue",f.lineWidth=W+.5,f.stroke();let S=new Map;for(let O=1;O<=v.count;O++){let W=O*16;if(n<x[W+11]||n>=x[W+15])continue;let V=x[W],C=x[W+1],U=o(O),rt=U[0],tt=b.get(rt);if(!tt||U[6]==="navigation"||rt==="reed")continue;let st=tt.radius*Math.max(x[W+4],x[W+5])+6;if(V+st<l||V-st>l+u||C+st<h||C-st>h+d)continue;if(["tree","garden","grove","avenue"].includes(U[6])||["garden-lime","orchard-apple","garden-spruce"].includes(rt)){let bt=Math.max(.35,x[W+4]*.24);p.fillStyle="rgba(0,255,0,.62)",p.beginPath(),p.arc(V,C,3+bt,0,7),p.fill(),f.fillStyle="blue",f.beginPath(),f.arc(V,C,bt,0,7),f.fill();continue}if(!S.has(rt)){let bt=1/0,zt=1/0,St=-1/0,Zt=-1/0,gt=tt.data;for(let ae=0;ae<gt.length;ae+=4)bt=Math.min(bt,gt[ae]),zt=Math.min(zt,gt[ae+1]),St=Math.max(St,gt[ae]),Zt=Math.max(Zt,gt[ae+1]);S.set(rt,[bt,zt,St-bt,Zt-zt])}let[ct,Q,ut,ft]=S.get(rt);if(ut*x[W+4]>80||ft*x[W+5]>80){f.save(),f.translate(V,C),f.rotate(x[W+3]),f.fillStyle=f.strokeStyle="blue",f.lineWidth=.6;let bt=tt.data;for(let zt=0;zt<bt.length;zt+=12){f.beginPath();for(let St=zt;St<zt+12;St+=4)f.lineTo(bt[St]*x[W+4],bt[St+1]*x[W+5]);f.closePath(),f.fill(),f.stroke()}f.restore();continue}let pt=(bt,zt,St)=>{bt.save(),bt.translate(V,C),bt.rotate(x[W+3]),bt.fillStyle=St,bt.fillRect(ct*x[W+4]-zt,Q*x[W+5]-zt,ut*x[W+4]+2*zt,ft*x[W+5]+2*zt),bt.restore()};f.globalCompositeOperation="destination-over",pt(f,1.1,"lime"),f.globalCompositeOperation="source-over",pt(f,.28,"blue");let xt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[rt];xt&&pt(p,5,`rgb(${xt},0,0)`)}let E=f.canvas.width,F=f.canvas.height,D=f.getImageData(0,0,E,F).data,L=p.getImageData(0,0,E,F).data,[N,X]=t.covers.map(O=>s.get(O)),J=O=>N[O]+(X[O]-N[O])*t.blend;return(O,W)=>{let V=Math.floor((O-l)*Fo),C=Math.floor((W-h)*Fo);if(V<0||V>=E||C<0||C>=F)return;let U=4*(V+C*E);if(D[U+2])return;let rt=c?.(O,W);if(rt==="sealed")return;let tt=t.surface.level(O,W);if(tt<.28)return;let st=i1(1-tt/3),ct=L[U+1]/255,Q=L[U]/255,ut=rt==="yard"?R.yard:D[U],ft=D[U+1]/255,pt=J(U+1)-J(U);if(!ut&&(pt<4||J(U)>145))return;let xt=.5+.24*Math.sin(.63*O+.26*W+Math.sin(W))+.17*Math.sin(1.43*W-.76*O)+.09*Math.cos(3*O+W),zt=Q?"waste":ut===120?"lawn":ut===40||ut===80?"garden":ut||ft?"yard":st>.1?"bank":"meadow",[St,Zt,gt]=Jh[zt],ae=gt*(.18+.82*xt)*(1-.55*ct)*(1-.77*ft)*(1-.94*Q)*(ut?1:i1(pt/14));return{type:zt,density:ae,wet:st,wear:ft,shade:ct,disturbed:Q,low:St,high:Zt,patch:xt}}}var Jh={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function l1(e,t,n){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function la({grid:e,origin:t,cell:n},o,s,i){let c=(s-t[0])/n,l=(i-t[1])/n,h=Math.floor(c)+e[0]*Math.floor(l),u=c%1,d=l%1,f=p=>Math.max(0,o[h+p]);return f(0)*(1-Math.max(u,d))+f(e[0]+1)*Math.min(u,d)+f(u>d?1:e[0])*Math.abs(u-d)}var Qh=`
layout(location=0) in vec4 root;
layout(location=1) in vec4 traits;
uniform float time;
uniform vec2 ranges;
uniform bool card;
out vec3 tint;
out vec2 uv;
void main(){
 float d=distance(eye,root.xyz);
 float lod=smoothstep(ranges.x*.68,ranges.x,d);
 float farFade=1.-smoothstep(ranges.y*.57,ranges.y,d);
 float size=card?smoothstep(.35,.85,lod)*farFade:1.-smoothstep(.55,1.,lod);
 if(size<=0.){gl_Position=vec4(2.);return;}
 int id=gl_VertexID;
 int blade=id/18;
 int k=id%6;
 float side=k==0||k==3||k==5?-1.:1.;
 float t=float(k==2||k>=4);
 float seed=traits.x;
 int kind=int(traits.y);
 float h=root.w*size;
 float gust=sin(dot(root.xy,vec2(.34,.18))+time*1.6)+.45*sin(root.y*.81-time*2.1+seed);
 vec2 breeze=vec2(.081,.036)*gust;
 vec3 p=root.xyz;
 bool head=false;
 float a=seed*6.283+float(blade)*2.39996;
 vec2 dir=vec2(cos(a),sin(a));
 if(card){
   uv=vec2(.5+side*.5,1.-t);
   p.xy+=rightAxis.xy*side*h*(.13+.39*t);
 }else{
   uv=vec2(.5);
   t=(float((id%18)/6)+t)/3.;
   float r=fract(seed*13.+float(blade)*.618);
   bool stem=(kind==5||kind==6)&&blade==0;
   float reach=stem?.085:kind==3?.22:(.24+.54*r)*(kind==2?1.32:kind==7?.54:1.);
   float width=kind==1||kind==6?.053:kind==4||kind==7?.019:.039;
   if(stem)width=.011;
   float rise=stem?1.:.52+.47*fract(r*3.1);
   if(blade>=7){
     head=true;
     float f=float(blade-7);
     vec2 axis=vec2(cos(seed*6.283),sin(seed*6.283));
     vec2 offset=axis*.085;
     if(kind==6){
       offset+=dir*.088*t;
       t=.94+.06*t;
       width=.042;
     }else if(kind==5){
       offset+=dir*.036*t;
       t=.77+.055*f+t*.18;
       width=.016;
     }else {gl_Position=vec4(2.);return;}
     p.xy+=h*(offset+vec2(-dir.y,dir.x)*width*side);
   }else{
     p.xy+=h*(dir*(.035*r+reach*t*t)+vec2(-dir.y,dir.x)*width*side*(1.-.98*t));
     t*=rise;
   }
 }
 p+=h*vec3(breeze*t*t,t);
 gl_Position=project(p);
 vec3 leaf=mix(vec3(.26,.34,.15),vec3(.62,.65,.29),fract(seed*7.));
 leaf=mix(leaf,vec3(.17,.34,.21),traits.z*.7);
 if(kind==4||head)leaf=vec3(.81,.69,.41);
 if(head&&kind==6)leaf=seed>.5?vec3(.98,.93,.74):vec3(.69,.64,.92);
 leaf=mix(leaf,vec3(.16,.12,.08),traits.w);
 float light=illumination(root.xyz+vec3(0.,0.,root.w*.5),.5);
 float glow=max(0.,dot(normalize(root.xyz-eye),sun));
 if(card)leaf=mix(leaf,vec3(.39,.53,.27),.57);
 tint=leaf*(.58+.57*t)*(.75+.25*light+.21*glow*glow);
 if(nocturne)tint=afterDark(root.xyz,vec3(0.,0.,1.),leaf*(.58+.57*t),light,0);
}`,tu=`
in vec3 tint;
in vec2 uv;
uniform bool card;
uniform sampler2D blades;
out vec4 color;
void main(){
 if(card){
   // Sampling an averaged mip of a subpixel stalk can fill an entire
   // billboard. Keep the cutout and feather off individual tips.
   if(textureLod(blades,uv,0.).a<.55 || uv.y<.14*abs(2.*uv.x-1.))discard;
 }
 color=vec4(tint,1.);
}`;function eu(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");for(let n=0;n<11;n++){let o=4+n*5.5,s=l1(n,1,7)*29;t.beginPath(),t.moveTo(20+n*2,64),t.quadraticCurveTo(o,30,o,s),t.quadraticCurveTo(o+3,30,26+n*2,64),t.fill()}return e}var ye=8;function ou(e,t){let n=1/0,o=1/0,s=-1/0,i=-1/0;for(let c=0;c<t*8;c+=8)n=Math.min(n,e[c]),s=Math.max(s,e[c]),o=Math.min(o,e[c+1]),i=Math.max(i,e[c+1]);return[n,o,s,i]}function nu([e,t,n,o],s,i,c){let l=Math.max(0,e-s,s-n),h=Math.max(0,t-i,i-o);return l*l+h*h<=(c+.01)**2}var Bs=class{tiles=new Map;constructor(t,n,o,s,i,c){this.gl=t,this.program=n,this.habitat=s,this.meta=i,this.surface=c,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=o(t,eu())}tile(t,n){let o=t+","+n;if(this.tiles.has(o))return this.tiles.get(o);let s=this.gl,i=[],c=0,l=this.mobile?8:18;for(let p=0;p<l;p++){for(let m=0;m<ye*ye;m++){let b=t*ye+m%ye,v=n*ye+Math.floor(m/ye),x=X=>l1(b,v,p*7+X),M=b+x(1),R=v+x(2),S=this.habitat(M,R);if(!S||x(3)>=S.density)continue;let E=la(this.meta,this.surface.values,M,R);if(E<.22)continue;let F=S.type==="meadow"||S.type==="bank"||S.type==="waste",D=x(4),L=S.type==="bank"&&D<.55?7:F&&D<.018?6:F&&D<.16?5:D>.86?4:Math.floor(x(5)*4),N=S.low+(S.high-S.low)*(.54*S.patch+.46*x(6));i.push(M,R,E-.012,N,x(0),L,S.wet,S.disturbed)}p===(this.mobile?1:3)&&(c=i.length/8)}let h=s.createVertexArray(),u=s.createBuffer();s.bindVertexArray(h),s.bindBuffer(s.ARRAY_BUFFER,u),s.bufferData(s.ARRAY_BUFFER,new Float32Array(i),s.STATIC_DRAW);for(let p=0;p<2;p++)s.enableVertexAttribArray(p),s.vertexAttribPointer(p,4,s.FLOAT,!1,32,p*16),s.vertexAttribDivisor(p,1);let d=c?ou(i,c):null,f={vao:h,buffer:u,middle:c,bounds:d,count:i.length/8,tx:t,ty:n};return this.tiles.set(o,f),f}draw(t,n){let o=this.gl,s=this.program,[i,c]=this.ranges;s.use(t,n.centre,n.span),n.street.bind(s),s.sampler("shade",3,n.shadows.depth),s.sampler("blades",5,this.card),o.uniform1f(s.at("time"),performance.now()*.001),o.uniform2fv(s.at("ranges"),this.ranges);let[l,h]=t.eye,u=(f,p)=>Math.hypot((f+.5)*ye-l,(p+.5)*ye-h);for(let[f,p]of this.tiles)u(p.tx,p.ty)>c+18&&this.drop(f,p);let d=!1;for(let f=Math.floor((l-c)/ye);f<=Math.floor((l+c)/ye);f++)for(let p=Math.floor((h-c)/ye);p<=Math.floor((h+c)/ye);p++){let m=u(f,p);if(m>c+6)continue;let b=(f+.5)*ye-l,v=(p+.5)*ye-h,x=Math.abs(b*t.right[0]+v*t.right[1]),M=b*t.forward[0]+v*t.forward[1];if(Math.abs(t.forward[2])<.5&&x>t.horizontal*(M+12)+7)continue;let R=this.tile(f,p);R.count&&(o.bindVertexArray(R.vao),m<i+6&&(o.uniform1i(s.at("card"),0),o.drawArraysInstanced(o.TRIANGLES,0,this.mobile?108:180,R.count),d=!0),m>i*.68-6&&R.bounds&&nu(R.bounds,l,h,c)&&(o.uniform1i(s.at("card"),1),o.drawArraysInstanced(o.TRIANGLES,0,6,R.middle)))}return o.bindVertexArray(null),d}drop(t,n){this.gl.deleteBuffer(n.buffer),this.gl.deleteVertexArray(n.vao),this.tiles.delete(t)}dispose(){for(let[t,n]of this.tiles)this.drop(t,n);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function f1(e,t,n,o,s){return new e(t,n+o+s+Qh,n+tu)}var h1="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",ru={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},Rr=[.125,.16,.17],ve=[.718,.686,.621],u1=[.71,.535,.248],fa=[.252,.145,.082];function su(e){let t=[.861,.831,.736],n=14.866-.59;e.box([0,13.016,n],[18.2,.548,.928],t);for(let o of[n-.456,n+.456])e.box([0,13.291,o],[18.26,.105,.061],ve);for(let[o,s]of[...h1].entries()){if(s===" ")continue;let i=(h1.length-1-2*o)*.302,c=l=>[i+(.5-Number(l[0])/5)*.352,13.329,n-.277+Number(l[1])*.083];for(let l of ru[s].split("|")){let h=l.split(" ").map(c);for(let u=1;u<h.length;u++)e.tube(h[u-1],h[u],.033,.033,[.246,.188,.107],B.iron,5)}}}var _e={back:9.9,depth:1.36,halfWidth:1.46};function ha(e){let t=new Rt,{back:n,depth:o,halfWidth:s}=_e,i=G["T14.05"],c=G["T14.06"];for(let h=0;h<i;h++){let u=o-h*.242,d=(h+1)*c,f=2*(s-.042*h);t.box([0,n+u/2-.035,d-.117],[f,u,.19],nt(ve,.84+.034*h)),t.box([0,n+u/2,d-.018],[f+.025,u,.036],ve)}for(let h of[-1,1]){let u=h*.547;if(t.box([u,n+.04,1.52],[1.08,.12,1.91],fa,B.wood),t.box([h*1.14,n+.1,1.51],[.14,.2,2.025],ve),!!e){for(let d of[1.01,1.91])t.box([u,n+.119,d],[.85,.052,.654],nt(fa,1.58),B.wood),t.box([u,n+.146,d],[.74,.039,.546],nt(fa,.75),B.wood);t.box([h*.102,n+.141,1.464],[.071,.048,.29],u1,B.iron),t.tube([h*.102,n+.16,1.464],[h*.102,n+.26,1.464],.035,.059,u1,B.iron)}}let l=n+G["T14.04"];for(let h of[-1,1]){let u=h*1.676;t.quad([0,n-.08,3.126],[u,n-.08,2.708],[u,l,2.708],[0,l,3.126],Rr,B.iron),t.tube([u,n,2.718],[u,l,2.718],.073,.073,Rr,B.iron),t.tube([u,l,2.718],[0,l,3.135],.056,.056,nt(Rr,1.52),B.iron),t.tube([h*1.369,n+.01,2.065],[h*1.369,l-.16,2.687],.04,.04,Rr,B.iron)}return t.triangle([-1.66,l-.04,2.717],[0,l-.04,3.126],[1.66,l-.04,2.717],nt(Rr,1.31),B.iron),e&&su(t),t}var iu=2.02;function d1(){let e=new Rt,t=G["T14.01"];for(let n=0;n<t;n++){let o=(n-(t-1)/2)*iu;e.box([o,12.1,.476],[1.43,.88,.475],ve),e.turn(o,12.1,[[.68,.653,ve],[.82,.658,ve],[.93,.567,ve],[1.02,.593,ve],[1.11,.563,ve],[11.65,.43,ve],[11.824,.578,ve],[12.35,.67,ve]],12),e.box([o,12.1,12.515],[1.44,1.44,.36],ve)}return e}var au=[497.3,-277],Fr=19*Math.PI/180,Rn=Qe(au,Fr),yp=Math.cos(Fr),vp=Math.sin(Fr);var m1={x:-17.352-G["T10.04"]*.5,y:2.714,width:G["T10.04"],depth:13.21,grade:18.513},{plaster:Sr,chalk:ua,stone:Us,iron:p1,wood:cu}=mt,Pr=[[-34.34,2.095]];for(let[e,t]of[[-1.533,3.8],[-1.496,3.975],[-.53,2.77],[-.421,2.622],[-.35,2.887],[-.226,G["T11.02"]],[-.144,2.726],[-.054,2.665]]){let[n,o]=Pr[Pr.length-1];Pr.push([n+t*Math.cos(e),o+t*Math.sin(e)])}function lu(e,t){let{x:n,y:o,width:s,depth:i}=m1,c=G["T10.05"],l=G["T10.06"];e.box([n,o,t-1.221],[s+.139,i+.151,3.333],Us),e.box([n,o,t+c*.5+.132],[s,i,c-.425],Ie),e.box([n,o,t+c-.103],[s+.492,i+.499,.314],Sr);let h=new Qt(e,[n,o-i/2]),u=new Qt(e,[n-s/2,o],-Math.PI/2);for(let[b,v]of[[h,s],[u,i]]){b.trim(0,t+2.606,v+.12,.206,.143,ua);for(let x of jt(4,v/4.437))b.window(x,t+1.463,1.128,1.069,"plain"),b.window(x,t+4.998,1.257,2.244);for(let x of[-1,1])b.trim(x*(v*.5-.33),t+3.68,.413,6.372,.159,Sr)}let d=new Qt(e,[n,o+i/2],Math.PI);d.door(0,t+.19,1.554,2.28);for(let b of jt(4,s/4.606))d.window(b,t+4.844,1.231,2.051,"plain");Ho(e,[n,o,t+c+.032],s+.691,i+.726,l-c-.032,ie);for(let b of[-1,1]){let v=n+b*s*.218;e.box([v,o+.474,t+l-.883],[.831,.733,4.125],Us),e.box([v,o+.474,t+l+1.088],[.972,.862,.217],ua),e.box([v,o+.474,t+l+1.247],[1.06,.955,.13],p1,B.iron)}let f=new Qt(e,[n,o-3.85]);e.box([n,o-3.202,t+8.94],[1.47,1.441,1.217],Sr),f.panel(0,.086,t+9.059,.899,.719,p1),f.pediment(0,t+9.569,1.628,.591,ie);let p=n-s/2+.189,m=o-i/2-.223;e.tube([p,m,t+.371],[p,m,t+c],.091,.089,nt(ie,.711),B.iron),e.tube([p,m,t+.371],[p,m-.302,t+.171],.091,.091,ie,B.iron)}function b1(e,t){let n=new Rt,{x:o,y:s,width:i,depth:c,grade:l}=m1;lu(n,l-t);let h=[se(Rn(o,s),Fr,i+.31,c+.293)],u=([m,b],v)=>[m,b,le(e,Rn(m,b))+v-t],d=-8.149,f=le(e,Rn(-14,d-1.785))-t;n.box([-14.039,-6.123,-.584],[5.977,4.211,1.281],Us);let p=Math.max(2,Math.ceil(-f/.178));for(let m=1;m<=p;m++){let b=-.033+f*(m-1)/p,v=1.881*m/p;n.box([-14.039,d-v*.5,b-1.041],[4.277,v,2.082],nt(Us,1-.031*(m%2)))}h.push(se(Rn(-14.039,-9.084),Fr,4.339,2.091));for(let[m,b]of Pr.entries()){let[v,x,M]=u(b,0);if(n.box([v,x,M+.384],[.159,.162,1.056],Sr),n.box([v,x,M+.891],[.208,.21,.122],ua),!m)continue;let R=Pr[m-1];n.tube(u(R,.783),u(b,.783),.08,.08,nt(cu,1.29),B.wood,4),(m===3||m===4)&&n.tube(u(R,m===3?.051:.702),u(b,m===3?.702:.064),.052,.052,Sr,B.wood,4);let S=Rn(...b),E=Rn(...R);if(He(S,E)<.25)throw new Error("Сбились интервалы ограды у Николы.");h.push(Qo(S,E,.203))}return{data:n.data,walls:h}}var fu=[-12.14,4.528];function hu(){let e=new Rt,[t,n]=fu,{iron:o,chalk:s,stone:i}=mt,c=[.762,.342,.235],l=[.226,.267,.277],h=[.955,.756,.356];e.box([t,n,11.876],[4.66,4.66,4.496],c);for(let u of[-1,1])for(let d of[-1,1])e.box([t+u*2.114,n+d*2.114,12.455],[.55,.55,2.966],nt(s,.92));e.box([t,n,13.967],[4.95,4.95,.275],i),e.turn(t,n,[[14.083,2.55,c],[14.524,2.133,c],[15.011,2.067,c],[15.07,2.324,s],[15.248,2.32,i],[15.276,.001,o]],8);for(let u=0;u<8;u++){let d=Math.PI*(u+.5)/4,f=1.872*Math.cos(d),p=1.872*Math.sin(d);e.turn(t+f,n+p,[[15.2,.273,i],[15.47,.28,s],[15.57,.196,i],[17.511,.185,c],[17.531,.268,i],[17.778,.27,s],[18.142,.3,c]],6),e.tube([t+f,n+p,17.41],[t+f*.811-p*.343,n+p*.811+f*.343,18.085],.208,.239,c),e.tube([t+f,n+p,17.41],[t+f*.811+p*.343,n+p*.811-f*.343,18.085],.208,.239,c)}e.turn(t,n,[[17.36,0,o],[17.718,.625,o],[17.925,.353,o],[18.029,.111,o],[18.042,2.181,c],[18.232,2.274,c],[18.364,2.365,s],[18.534,2.392,i],[18.652,2.56,l,B.iron],[24.576,.346,nt(l,.881),B.iron],[24.648,.448,s],[24.958,.347,i],[25.048,.355,s],[25.468,.566,l,B.iron],[25.741,.505,l,B.iron],[26.213,.064,l,B.iron],[26.303,.135,h,B.iron],[26.443,.051,h,B.iron],[27.696,.034,h,B.iron]],8);for(let[u,d,f]of[[27.068,.413,.001],[27.485,.19,.001],[26.675,.242,.088]])e.tube([t-d,n,u-f],[t+d,n,u+f],.036,.036,h,B.iron,6);return{walls:[],data:e.data}}function g1(e,t,n){if(e==="rubleny")return b1(t,n);if(e==="resurrection")return hu()}function y1(e,t,n){let o=e.createTexture();if(!o)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,rn,kr),e.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,ge,e.RGBA,e.UNSIGNED_BYTE,t.data),n&&e.texSubImage2D(e.TEXTURE_2D,0,0,ge,rn,kr-ge,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o}var uu=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${So.join(",")});
const vec4 districtBounds=vec4(${ia.join(",")});
const vec2 sheets=vec2(${rn}.,${kr}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${fe}.,${ge}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${ge}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,v1=uu+`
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
`;var Ot=[.135,.151,.143],Gt=[.269,.246,.193],De=[.727,.687,.589],x1=[.804,.772,.673],sn=[.232,.155,.106],{wood:Sn,glass:Os}=B,vt=B.iron,$s=1.029,Gs=.815,Pn={reach:.92,level:5.15,angle:1.139};function da(e){let t=new Rt;if(!e)return t.turn(0,0,[[-.14,.161,De],[.9,.13,De],[$s,0,Ot]],6),t;t.turn(0,0,[[-.14,.175,De],[.085,.175,nt(De,.6)],[.124,.16,De],[.16,.158,nt(De,.86)],[.187,.142,x1],[.763,.137,De],[.773,.14,Gt,vt],[.86,.14,Ot,vt],[.87,.137,Gt,vt],[.92,.137,x1],[.938,.149,Ot,vt],[.971,.149,Gt,vt],[1.016,.057,Ot,vt],[$s,0,Gt,vt]],8);for(let n of[-1,1])t.tube([n*.11,0,Gs],[n*.175,0,Gs],.029,.025,Ot,vt,6);return t}function w1(){let e=new Rt,t=(n,o)=>{let s=n*Math.PI/6,i=o*Math.PI/2+.785,c=.0096*Math.cos(i);return[(.064+c)*Math.cos(s),.0096*Math.sin(i),(.03+c)*Math.sin(s)]};for(let n=0;n<12;n++)for(let o=0;o<4;o++)e.quad(t(n,o),t(n,o+1),t(n+1,o+1),t(n+1,o),Ot,vt);return e}function M1(){let e=new Rt;return e.tube([-.51,0,0],[.51,0,0],.017,.017,Ot,vt,5),e}function T1(){let e=new Rt;e.turn(0,0,[[-.18,.18,Ot],[.14,.18,Ot],[.21,.12,Gt],[.65,.105,Ot],[.71,.077,Gt],[2.95,.048,Ot],[3.22,.164,Ot]]),e.turn(0,0,[[3.19,.25,Ot],[3.25,.25,Gt],[3.68,.301,[.695,.72,.69],Os],[3.692,.347,Ot],[3.742,.34,Gt],[3.938,.076,Ot],[4.032,0,Gt]],4);for(let t of[-1,1])for(let n of[-1,1])e.tube([.175*t,.175*n,3.239],[.217*t,.217*n,3.68],.022,.025,Ot,vt,4);return e}function pa(e){let t=new Rt;t.turn(0,0,[[-.19,.166,sn],[.13,.16,Ot,vt],[.23,.116,Gt,vt],[5.7,.079,sn,Sn],[5.82,.095,Ot,vt],[5.85,0,Gt,vt]],e?10:6);let n=Pn.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[n,0,5.89],[n,0,5.49]],s=(c,l)=>{for(let h=1;h<c.length;h++)t.tube(c[h-1],c[h],l,l,Ot,vt,6)};if(s(o,.029),e){s([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),s([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let c of[.48,.63,2.1,5.13,5.64])t.tube([0,0,c],[0,0,c+.073],.135-c*.007,.135-c*.007,Ot,vt,10)}let i=[.71,.737,.69];return t.turn(n,0,[[4.91,0,Ot],[4.964,.088,Gt,vt],[5.044,.182,i,Os],[5.171,.206,i,Os],[5.271,.157,i,Os],[5.288,.237,Ot,vt],[5.326,.24,Gt,vt],[5.379,.115,Ot,vt],[5.485,.09,Ot,vt],[5.516,0,Gt,vt]],e?12:6),t}function du(e,t){let i=[.74,.695,.566],c=[.225,.231,.229],l=(h,u)=>{let d=h/8,f=Math.max(0,1-d*d*13);return[u,1.527*d,4.12+.032+.39*(1-d*d)+.19*f-.08*(-1.128-u)]};e.box([-1.128,0,4.12],[.103,3.292,.102],i,vt);for(let h=-8;h<8;h++){let u=l(h,-1.128),d=l(h+1,-1.128);e.quad(u,l(h,0),l(h+1,0),d,c,vt),e.tube(u,d,.043,.043,i,vt,6),t&&h%3===0&&e.tube(u,l(h,0),.015,.015,Gt,vt,4)}for(let h of[-1,1]){let u=h*1.29;if(e.box([-.55,u,4.12],[1.1,.106,.094],Gt,vt),e.box([-1.034,u,.633],[.214,.214,.59],De),e.tube([-1.034,u,.9],[-1.034,u,4.12],.07,.054,i,vt,8),e.tube([-1.034,u,3.54],[-1.034,.66*u,4.12],.028,.028,i,vt,6),e.tube([-1.034,u,3.54],[-.63,u,4.12],.028,.028,Gt,vt,6),!!t){for(let d of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,u,[[d-.058,.059,Gt],[d,.112,Gt,vt],[d+.038,.106,i,vt],[d+.075,.052,Gt,vt]],8);for(let[d,f,p]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=b=>{let v=b*Math.PI/6,x=p*(1.385-.069*b);return[-1.128,h*(d+x*Math.sin(v)),f-x*Math.cos(v)]};for(let b=0;b<15;b++)e.tube(m(b),m(b+1),.019,.019,i,vt,4)}e.tube([-1.128,0,4.12],[-1.128,h*.398,4.47],.025,.025,i,vt,5),e.tube([-1.128,h*.42,4.14],[-1.128,h*1.1,4.332],.02,.02,i,vt,5)}}if(t){for(let h=-10;h<=10;h++)e.tube([-1.128,h*.115,4.084],[-1.128,h*.115,3.971],.043,.01,i,vt,4);e.turn(-1.128,0,[[4.68,.061,Gt],[4.776,.077,i,vt],[4.887,0,i,vt]],8)}}function ma(e){let t=new Rt;for(let n=0;n<5;n++){let o=G["T16.09"]-.245*n,s=3.37-.115*n,i=G["T16.08"]*(n+1)/5;t.box([-.5*o+.05,0,i-.13],[o,s,.2],nt(De,.81+n*.04)),t.box([-.5*o,0,i-.017],[o,s+.04,.034],De)}t.box([-.194,0,1.786],[.298,2.2,2.82],nt(sn,.57),Sn),t.box([-.275,0,3.251],[.316,2.378,.201],nt(De,.77));for(let n of[-1,1]){let o=n*1.134;t.box([-.237,o,1.785],[.346,.224,2.81],nt(De,.9));let s=n*.508;if(t.box([-.371,s,1.765],[.055,.979,2.705],nt(sn,1.31),Sn),!e)continue;for(let[c,l]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,s,c],[.031,.779,l],nt(sn,.79),Sn),t.box([-.421,s,c],[.031,.715,l-.061],nt(sn,1.6),Sn),t.box([-.441,s,c],[.031,.602,l-.141],nt(sn,1.23),Sn);let i=[.689,.512,.266];for(let c of[1.374,1.588])t.tube([-.403,n*.092,c],[-.518,n*.092,c],.038,.033,i,vt);t.tube([-.518,n*.092,1.35],[-.518,n*.092,1.613],.026,.026,i,vt)}return du(t,e),t}function fo(e,t,n=[1,1,1],o=1,s=0){return{point:e,yaw:t,size:n,tint:o,pitch:s}}var k1=G["T17.03"]/$s;function pu(e,t,n,o){let s=t[0]-e[0],i=t[1]-e[1],c=Math.hypot(s,i),l=G["T17.04"]+.012*Math.sin(o*2.4),h=d=>[e[0]+d*s,e[1]+d*i,e[2]+Gs*k1+(t[2]-e[2])*d-4*l*d*(1-d)];function u(d,f){let p=[];for(let m=0;m<d;m++){let b=(m+.5)/d,v=(t[2]-e[2]+4*l*(2*b-1))/d,x=Math.atan2(v,c/d),M=Math.hypot(c/d,v),R=f?M/.102:M;p.push(fo(h(b),n,[R,1,1],f&&m%2?-1:1,x))}return p}return{centre:h(.5),links:u(Math.round(c/.102),!0),line:u(10,!1)}}function Ir(e,[t,n]){let o=e(t,n);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[t,n,o]}function A1(e,t=!1){let n=[],o=[],s=[],i=[];for(let{a:V,b:C,spans:U,linked:rt}of zi){let tt=Math.atan2(C[1]-V[1],C[0]-V[0]),st;for(let ct=0;ct<=U;ct++){let Q=V[0]+(C[0]-V[0])*ct/U,ut=V[1]+(C[1]-V[1])*ct/U,ft=Ir(e,[Q,ut]),pt=rt?1:.73;s.push(fo(ft,tt,[pt,pt,rt?k1:pt],.91+.12*(ct*7%11)/10)),rt&&st&&i.push(pu(st,ft,tt,ct-1)),st=ft,o.push([Q,ut,.17*pt]),rt||n.push({host:"school",edge:[Q,ut,Q,ut,Ii]})}rt&&n.push({host:"cathedral",edge:[...V,...C,.16]})}let c=fo(Ir(e,_i.at),Pn.angle),[l,h,u]=c.point;n.push({host:"tower",edge:[l,h,l,h,.16]}),o.push([l,h,.18]);let d={type:"pendant",x:l+Pn.reach*Math.cos(c.yaw),y:h+Pn.reach*Math.sin(c.yaw),z:u+Pn.level},f=fo(Ir(e,ds.at),ds.angle),p=Math.cos(f.yaw),m=Math.sin(f.yaw),b=(V,C)=>[f.point[0]-C*p-V*m,f.point[1]-C*m+V*p],v=G["T16.09"],x=[b(-1.72,0),b(-1.72,v),b(1.72,v),b(1.72,0)],M=v/2;n.push({host:"cathedral",edge:[...b(-1.72+M,M),...b(1.72-M,M),M]});let[R,S]=or.lamp;function E([V,C]){if(t)return o.push([V,C,.18]),n.push({host:"school",edge:[V,C,V,C,.15]}),fo(Ir(e,[V,C]),.33,[1,1,G["T14.09"]/4.032])}let F=E([R,S]),D=E(us),L=Ir(e,Jt(0,_e.back)),N=fo([nr.east,nr.north,L[2]],nr.angle),X=_e.depth/2,J=_e.halfWidth-X,O=_e.back+X;n.push({host:"school",edge:[...Jt(-J,O),...Jt(J,O),X]});let W=[Jt(-_e.halfWidth,_e.back),Jt(_e.halfWidth,_e.back),Jt(_e.halfWidth,O+X),Jt(-_e.halfWidth,O+X)];return{posts:s,spans:i,pole:c,portal:f,steps:x,emitter:d,feet:o,barriers:n,lamp:F,opposite:D,door:N,treads:W}}var Fn=[.157,.19,.075],ba=[.343,.415,.176],Hs=[.644,.561,.307],zr=[.245,.175,.113];function Xs(e,t=!1){let n=new Rt;for(let o=0;o<(e?11:5);o++){let s=o*2.39996,i=Math.cos(s),c=Math.sin(s),l=.17+.072*(o%6),h=1.04-.105*(o%5),u=(o%3===0?.034:.02)*(e?1:1.66),d=(E,F,D)=>[i*E-c*D,c*E+i*D,F],f=d(.025,-.056,-u),p=d(.025,-.056,u),m=d(l,h,0),b=nt(o%7===5?Hs:ba,1+o%4*.105);if(!e){n.triangle(f,p,m,Fn,B.blade,b);continue}let v=h*(o%3===0?.74:.55),x=.77*u,M=d(l*.35,v,x),R=d(l*.35,v,-x),S=nt(b,.8);n.triangle(f,p,M,Fn,B.blade,S),n.triangle(M,R,f,S,B.blade,Fn),n.triangle(R,M,m,S,B.blade,b);for(let E of[-1,1]){let F=E*.238+.056*Math.sin(o*12),D=[F,-.26,0],L=[F,.27,0],N=E<0?D:L;n.triangle([N[0]+i*u,N[1]+c*u,-.04],[N[0]-i*u,N[1]-c*u,-.04],[N[0]-c*.31,N[1]+i*.24,h*(.39+.22*(o%3))],Fn,B.blade,nt(b,.93))}}if(t)for(let o of[-1,1]){let s=[o*.17,.07,1.12],i=[o*.22,.086,1.34];n.triangle([-.014,0,0],[.014,0,0],s,Fn,B.blade,Hs),n.triangle([s[0]-.025,.07,1.07],[s[0]+.025,.07,1.07],i,Hs,B.blade),n.triangle([s[0],.05,1.08],[s[0],.1,1.08],i,Hs,B.blade)}return n}function E1(){let e=new Rt;for(let t=0;t<6;t++){let n=Math.sin(2.4*t),o=Math.cos(2.4*t),s=.56+.12*(t%4),i=[0,0,-.08],c=[.6*s*o,.6*s*n,.49],l=[s*o,s*n,.38+t*.095];for(let h of[-1,1]){let u=[c[0]+.138*n*h,c[1]-.138*o*h,.56];e.triangle(i,u,c,Fn,B.blade,ba),e.triangle(u,l,c,[.323,.43,.183],B.blade,ba)}}return e}function R1(){let e=new Rt,t=[.53,.357,.159],n=[-.55,0,.085],o=[-.14,0,.056],s=[.47,.05,.164];for(let i of[-1,1]){let c=[-.093,i*.236,.118+i*.044];e.triangle(n,o,c,zr,B.matte,t),e.triangle(o,c,s,t,B.matte,nt(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],zr),e}function S1(){let e=new Rt;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,zr,B.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,zr,B.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,zr,B.wood,4),e}function P1(){let e=new Rt,t=[.354,.274,.197],n=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,s,i,c,l])=>Array.from({length:7},(h,u)=>{let d=Math.PI*u/6;return[o,s-c*Math.cos(d),i+l*Math.sin(d)]}));for(let o=1;o<n.length;o++)for(let s=1;s<n[o].length;s++){let i=n[o-1],c=n[o];e.quad(i[s-1],c[s-1],c[s],i[s],nt(t,.83+.17*Math.sin(s*1.95+o*.48)),B.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,B.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,B.wood,6),e}function F1(){let e=new Rt,t=[.487,.436,.371],n=(o,s)=>{let i=o%6,c=Math.PI*i/3,l=s?.331:.524;return[Math.cos(c)*l+(s?.06:0),Math.sin(c)*l,s?.159+.063*(i%3):-.16]};for(let o=0;o<6;o++){let s=n(o,!1),i=n(o+1,!1),c=n(o+1,!0),l=n(o,!0),h=nt(t,.92+.09*(o%3));e.triangle(s,i,c,nt(t,.48),B.matte,h),e.triangle(c,l,s,h,B.matte,nt(t,.48)),e.triangle(l,c,[.06,0,.294],h)}return e}var pe=8,_r={desktop:43,compact:29};function Ws(e,t,n){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n+Ze.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function I1(e,t,n,o,s,i=0){let c=[],l=n*pe,h=o*pe,u=s?_r.compact:_r.desktop,{data:d,shelter:f,blocked:p}=t,m=i===21?3:i===14||s?10:21;for(let b=l;b<l+pe;b++)for(let v=h;v<h+pe;v++)for(let x=0;x<m;x++){let M=tt=>Ws(b,v,x*16+tt),R=b+M(1),S=v+M(2),E=en(R,S);if(E<0||p[E]||d[4*E+3]<65)continue;let F=d[E*4]/255,D=f[E]/255,L=d[4*E+1]/255,N=.51+.24*Math.sin(1.74*R-.58*S+Math.cos(S))+.15*Math.sin(3.13*S+R)+.1*Math.cos(4.7*R-2.6*S),X=M(3),J,O,W,V,C;if(X<F*(.08+1.54*N)*(1-.28*D)){let tt=M(4)<.112+.44*D,st=M(5)<.084&&F>.47;J=tt?"herb":st?"head":"grass",V=(.022+.267*F*(.28+.72*N)*(.27+1.08*M(6)))*(tt?.45:st?1.23:1),O=tt?.064+.114*M(7):.124+V*.78+M(7)*.144,W=O*(.6+.58*M(12)),C=tt?12:x<3?u*(.75+.25*M(8)):x<10?13.5+7*M(8):8+6*M(8)}else if(x<7&&M(9)<D*(.64+.65*N))J=M(4)<.143?"twig":"leaf",O=J==="twig"?.12+.216*M(5):.055+.079*M(5),W=O*(.78+.21*M(6)),V=O,C=8+6*M(7);else if(x<6&&M(10)<(.104+L*.468)*(1-F*.85)*(.09+1.3*N))J="gravel",O=.023+.106*M(4)**2,W=O*(.48+.38*M(5)),V=O*(.49+.53*M(6)),C=8+5*M(7);else continue;if(C<=i)continue;let U=e.level(R,S);if(U===null||!(U>.35))continue;let rt=(.76+M(0)*.435+.081*N)*(1-.21*D);c.push({kind:J,...fo([R,S,U],M(11)*Math.PI*2,[O,W,V],rt),range:C})}if(i)return c;for(let[b,v,x]of e.stems){if(b<l||b>=l+pe||v<h||v>=h+pe)continue;let M=en(b,v),R=e.level(b,v);if(M<0||d[M*4+3]<65||p[M]&Ro||R===null||!(R>.35))continue;let S=Math.round(b*10),E=Math.round(v*10),F=Ws(S,E,0)*Math.PI*2,D=3+Math.floor(Ws(S,E,33)*3);for(let L=0;L<D;L++){let N=tt=>Ws(S,E,L*8+tt),X=F+L*2.39996+N(1)*.72,J=x+.24+N(2)*.78,O=b+J*Math.cos(X),W=v+J*Math.sin(X),V=en(O,W),C=e.level(O,W);if(V<0||p[V]&Ro||C===null||Math.abs(C-R)>.16)continue;let U=!0;for(let tt=1;tt<6;tt++){let st=tt/6,ct=b+(O-b)*st,Q=v+(W-v)*st,ut=e.level(ct,Q);if(ut===null||Math.abs(ut-R-(C-R)*st)>.025||p[en(ct,Q)]&Ro){U=!1;break}}if(!U)continue;let rt=Math.atan2(C-R,J);c.push({kind:"root",...fo([b,v,R],X,[J,.57+N(3)*.62,.65+N(4)*.39],.91+.28*N(5),rt),range:14})}}return c}var mu={post:()=>da(!0),postFar:()=>da(!1),pole:()=>pa(!0),poleFar:()=>pa(!1),portal:()=>ma(!0),portalFar:()=>ma(!1),link:w1,cable:M1,grass:()=>Xs(!0),head:()=>Xs(!0,!0),meadow:()=>Xs(!1),herb:E1,gravel:F1,leaf:R1,twig:S1,root:P1,lamp:T1,lyceum:()=>ha(!0),lyceumFar:()=>ha(!1)},ya=`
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
`,z1=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${B.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${B.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,_1=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${B.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${B.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,Ys=11,ga=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(Ys*16);allocated=0;cursor=0;constructor(t,n){this.gl=t;let o=t.createBuffer(),s=t.createBuffer(),i=t.createVertexArray();if(!o||!s||!i)throw t.deleteBuffer(o),t.deleteBuffer(s),t.deleteVertexArray(i),new Error("Unable to allocate square meshes");this.shape=o,this.copies=s,this.vao=i;let c=n.data;this.vertices=c.length/Je,t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW);function l(h,u,d,f=!1){t.enableVertexAttribArray(h),t.vertexAttribPointer(h,u,t.FLOAT,!1,(f?Ys:Je)*4,d*4),f&&t.vertexAttribDivisor(h,1)}l(0,3,0),l(1,3,3),l(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,s),l(3,4,0,!0),l(4,4,4,!0),l(5,3,8,!0),t.bindVertexArray(null)}emit(t,n){if(this.cursor===this.buffer.length){let i=new Float32Array(this.cursor*2);i.set(this.buffer),this.buffer=i}let o=this.buffer,s=this.cursor;o[s]=t.point[0],o[s+1]=t.point[1],o[s+2]=t.point[2],o[s+3]=t.tint,o[s+4]=Math.cos(t.yaw),o[s+5]=Math.sin(t.yaw),o[s+6]=Math.cos(t.pitch),o[s+7]=Math.sin(t.pitch),o[s+8]=t.size[0]*n,o[s+9]=t.size[1]*n,o[s+10]=t.size[2]*n,this.cursor+=Ys}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/Ys),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},Ks=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,n,o,s,i){this.gl=t,this.site={level:n.level,stems:n.stems},this.field=o,this.fixtures=s,this.compact=i}push(t,n,o=1){let s=this.streams.get(t);s||(s=new ga(this.gl,mu[t]()),this.streams.set(t,s)),s.emit(n,o)}detailed(t,n,o){let s=n<o*(this.near.has(t)?1.09:.93);return s?this.near.add(t):this.near.delete(t),s}ground(t){let[n,o,s]=t.eye,i=this.compact?_r.compact:_r.desktop,[c,l,h,u]=So;for(let[f,p]of this.tiles)((p.u-n)**2+(p.v-o)**2>(i+16)**2||s>i+30)&&this.tiles.delete(f);if(n<c-i||o<l-i||n>c+h+i||o>l+u+i||s>i+24)return;let d=pe*.71;for(let f=Math.floor((n-i)/pe);f<=Math.floor((n+i)/pe);f++)for(let p=Math.floor((o-i)/pe);p<=Math.floor((o+i)/pe);p++){let m=(f+.5)*pe,b=(p+.5)*pe;if(m<c-d||b<l-d||m>c+h+d||b>l+u+d||(m-n)**2+(b-o)**2>(i+d)**2)continue;let v=this.site.level(m,b);if(v===null||!t.visible(m,b,v,d+2))continue;let x=f+p*1024,M=Math.hypot(m-n,b-o)-d,R=M>=21?21:M>=14?14:0,S=this.tiles.get(x);(!S||S.floor>R||S.floor<R&&M>R+pe)&&(S={u:m,v:b,floor:R,items:I1(this.site,this.field,f,p,this.compact,R)},this.tiles.set(x,S));for(let E=0;E<S.items.length;E++){let F=S.items[E],D=F.point[0],L=F.point[1],N=F.point[2],X=(D-n)**2+(L-o)**2+(N-s)**2;if(X>=F.range*F.range)continue;let J=F.kind==="grass"||F.kind==="head",O=Math.sqrt(X),W=t.pixelsPerMetreAtOne*(J?F.size[2]:F.size[0])/O,V=Math.min(1,(1-O/F.range)*4.5,(W-2.25)*.5);if(V<.02||W*V<.66)continue;let C=F.kind==="root"?F.size[0]+.33:Math.max(F.size[0],F.size[1],1.4*F.size[2]);if(!t.visible(D,L,N,C))continue;let U=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*F.size[2]/10),rt=J&&!this.detailed(F,O,U)?"meadow":F.kind;this.push(rt,F,V)}}}cast(t=!0){let{posts:n,pole:o,portal:s,spans:i,lamp:c}=this.fixtures;this.push("poleFar",o),c&&this.push("lamp",c),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",s);for(let l of n)this.push("postFar",l);if(t)for(let l of i)for(let h of l.line)this.push("cable",h);return this.flush()}draw(t){let{posts:n,spans:o,pole:s,portal:i}=this.fixtures,[c,l,h]=t.eye,u=(b,v,x,M)=>{let[R,S,E]=b.point;if(!t.visible(R,S,E+M*.8,M))return;let F=Math.hypot(R-c,S-l,E-h);if(F>205)return;let D=Math.min(this.compact?31:48,M*t.pixelsPerMetreAtOne/10);this.push(this.detailed(b,F,D)?v:x,b)};u(s,"pole","poleFar",3.65),this.fixtures.lamp&&u(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&u(this.fixtures.opposite,"lamp","lamp",2.45);let d=this.fixtures.door,[f,p,m]=d.point;t.visible(f,p,m+7,19)&&Math.hypot(f-c,p-l)<148&&this.push(Math.hypot(f-c,p-l)<88?"lyceum":"lyceumFar",d),u(i,"portal","portalFar",3.2);for(let b of n)u(b,"post","postFar",.65);for(let b of o){let[v,x,M]=b.centre;if(!t.visible(v,x,M,2.4))continue;let R=Math.hypot(v-c,x-l,M-h);if(R>105)continue;let S=this.detailed(b,R,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let E of S?b.links:b.line)this.push(S?"link":"cable",E)}return this.ground(t),this.flush()}flush(){let t=0;for(let n of this.streams.values())t+=n.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};function L1(e,t,n,o){let{grid:[s,i],origin:c,cell:l}=e,{west:h,south:u,width:d,height:f,pitch:p}=En,m=(h-c[0])/l,b=(u-c[1])/l;if(l!==p||!Number.isInteger(m)||!Number.isInteger(b)||m<0||b<0||m+d>s||b+f>i||n.length!==d*f)throw new Error("Выпуски рельефа не совпадают.");let v=t.values.slice();for(let M=0;M<f;M++)v.set(n.subarray(M*d,(M+1)*d),m+s*(M+b));let x=(M,R)=>J0(n,M,R)??t.level(M,R);return{era:t.era,source:t,values:v,level:x,paving:o}}function bu(e){let{data:t}=e,n=new Uint32Array(t.buffer,t.byteOffset,t.length),o=d1().data,s=new Float32Array(t.length+o.length/Je*4),i=new Uint32Array(s.buffer),c=0;for(let l=0;l<t.length;l+=12){let h=Math.min(t[l+1],t[l+5],t[l+9]),u=Math.max(Math.abs(t[l]),Math.abs(t[l+4]),Math.abs(t[l+8])),d=Math.max(t[l+2],t[l+6],t[l+10]);h>11.28&&u<12.5&&d<12.9||(i.set(n.subarray(l,l+12),c),c+=12)}for(let l=0;l<o.length;l+=Je)s[c++]=o[l],s[c++]=o[l+1],s[c++]=o[l+2],i[c++]=64678123;return{...e,data:s.subarray(0,c)}}function D1({data:e,walls:t}){let n=new Float32Array(e.length/Je*4),o=new Uint8ClampedArray(n.buffer),s=0,i=-1/0,c=1/0;for(let l=0,h=0;l<e.length;l+=Je,h+=4){let u=e[l],d=e[l+1],f=e[l+2];n[h]=u,n[h+1]=d,n[h+2]=f,s=Math.max(s,u*u+d*d+f*f),i=Math.max(f,i),c=Math.min(f,c);for(let m=0;m<3;m++)o[h*4+12+m]=e[l+6+m]*255;let p=e[l+9];o[h*4+15]=p===B.iron?2:p===B.wood?6:p===B.glass?5:3}return{data:n,walls:t,radius:Math.sqrt(s),top:i,bottom:c,complete:!0}}function q1(e,t,n,o,s,i){if(!wo(t))return;if(o.source){let p=0;for(let m=1;m<=e.meta.count;m++){let b=m*16,v=n[b],x=n[b+1];if(t<n[b+11]||t>=n[b+15]||v<92||v>1736||x<-1275||x>468)continue;let M=i(m),R=o.level(v,x),S=Pe.has(M[0])||M[0]==="reed",E=M[6]==="green-garden"&&M[0]==="garden-lime"?aa[p++]:M[0]==="quay-lime"?Vs(v,x):void 0;if(E){let{root:F,angle:D,width:L,height:N}=E,X=2*Pe.get(M[0])[1],J=e.forms.get(M[0]).top;n.set([...F,le(o.level,F),D,L/X,L/X,N/J],b);continue}if(S?r1(v,x,R):n1(M[0],v,x,M[6]==="navigation"))n[b+11]=n[b+15];else if(S){let F=o.source.level(v,x);n[b+2]=R+Math.max(-.21,Math.min(.16,n[b+2]-F))}}if(p!==aa.length)throw new Error("В выпуске изменились посадки Демидовского сада.")}for(let p of["usp-19","bell-19"]){let m=s[p]?.row,b=m*16;if(!m||i(m)[0]!==p||!(n[b+11]<=t&&t<n[b+15]))return}let c=s["bell-19"].row*16,l=e.forms.get("bell-19");if(!l||Math.hypot(n[c]-Pi[0],n[c+1]-Pi[1])>.01)throw new Error("Изменилась привязка колокольни.");let h=Dc/(l.top-l.bottom);n[c]=vo[0],n[c+1]=vo[1],n[c+2]=le(o.level,vo)-l.bottom*h,n[c+6]=h;let u="demidov-law",d=s[u]?.row*16,f=new Map;for(let[p,m]of o.churches??[]){let b=s[p]?.row;if(b&&i(b)[0]===p&&n[b*16+11]<=t&&t<n[b*16+15]){let v=g1(p,o.level,n[b*16+2]);if(!v)f.set(p,m);else{let x=D1(v);f.set(p,{...m,addition:x,radius:Math.max(m.radius,x.radius),top:Math.max(m.top,x.top)})}}}n[d+11]<=t&&t<n[d+15]&&e.forms.has(u)&&f.set(u,bu(e.forms.get(u)));for(let[p,m]of Mr){let b=e.summerRows?.get(p);if(!b)continue;let v=b*16;if(n[v+11]>t||n[v+15]<=t)continue;let x=m(o.level),[M,R]=x.source;if(Math.hypot(n[v]-M,n[v+1]-R)>.02)throw new Error("Изменилась привязка "+p);n.set([...x.centre,x.floor,x.angle,1,1,1,0,1,1,1],v),n.set([1,1,1],v+12),f.set(p,D1(x))}return f}function gu(e,t,n,o){if(!wo(n)||!t.gardens.includes("green-lyceum"))return;let{meta:s,forms:i}=e,[c,l,h,u]=So,d=new Set(["bell-19","usp-19","demidov-law"]),f=t.positions,p=[],m=[];for(let b=1;b<=s.count;b++){let v=b*16;if(n<f[v+11]||n>=f[v+15]||t.forest?.omitted.has(b))continue;let x=f[v],M=f[v+1],R=f[v+4],S=f[v+5],E=o(b),F=E[0],D=t.summer?.get(F)??i.get(F);if(!D||E[6]==="navigation"||F==="reed")continue;let L=D.radius*Math.max(R,S)+5;if(x+L<c||M+L<l||x-L>c+h||M-L>l+u)continue;if(d.delete(F),Pe.has(F)){p.push([x,M,Math.max(.32,R*.24)]);continue}if(D.walls){m.push(...D.walls);continue}let N=Math.cos(f[v+3]),X=Math.sin(f[v+3]),J=(O,W)=>[x+O*R*N-W*S*X,M+O*R*X+W*S*N];if(E[6]==="site"){let O=D.data;for(let W=0;W<O.length;W+=12){if(Math.min(O[W+2],O[W+6],O[W+10])>1.3)continue;let V=(O[W+4]-O[W])*(O[W+9]-O[W+1])-(O[W+8]-O[W])*(O[W+5]-O[W+1]);Math.abs(V)<.002||m.push([J(O[W],O[W+1]),J(O[W+4],O[W+5]),J(O[W+8],O[W+9])])}continue}for(let[O,W,V,C]of qi(D))m.push([J(O,W),J(V,W),J(V,C),J(O,C)])}if(!d.size)return{stems:p,walls:m,level:(b,v)=>la(s,t.surface.values,b,v)}}function j1(e,t,n,o,s,i){let c=gu(n,o,s,i);c&&e.flush();let l=c&&A1(c.level),h=$c(n,o,s,i,l?.emitter);if(!c)return new ar(e,t,o,h);c.walls.push(l.steps,l.treads);let u=h.routes.filter(({key:S})=>["portico","frontage","entrance","margin","green-lyceum","green-courtyard"].includes(S));c.ways=u.filter(S=>S.material!==gn.verge),c.verge=u.filter(S=>S.material===gn.verge);let d=h.lights.filter(S=>S.type!=="pendant").map(({x:S,y:E})=>[S,E,.18]),f=R0(c,[...d,...l.feet]),p=o.surface.paving,m=h.habitat;h.habitat=(S,E)=>{let F=en(S,E);if(F>=0&&f.data[4*F+3]>64)return"sealed";let D=Y0(S,E)*4;return p&&D>=0&&p[D+3]>55&&p[D]<84?"sealed":m(S,E)},h.visits.unshift(Nc);let b=new Ks(e,c,f,l,t.compact),v,x,M;function R(){b.dispose(),M&&e.deleteTexture(M),v&&e.deleteProgram(v.program),x&&e.deleteProgram(x.program)}try{v=t.detailProgram(ya+"void main(){gl_Position=vec4(shadowClip(mounted()),1.);}"),x=t.detailProgram(ya+z1+"void main(){prepareDetail();gl_Position=project(localPosition);}",_1+`
    out vec4 colour;
    void main(){
      vec3 n=normalize(localNormal);
      float incidence=dot(n,sun);
      float shadow=illumination(localPosition,incidence);
      vec3 base=substance();
      vec3 light=vec3(.597,.662,.727)+vec3(.905,.745,.521)*max(0.,incidence)*shadow;
      vec3 rgb=base*light;
      if(nocturne){
        rgb=afterDark(localPosition,n,base,shadow,0);
        if(abs(finish.a-2.)<.25)rgb=vec3(1.,.952,.797);
      }
      colour=vec4(rgb,1.);
    }
   `),M=y1(e,f,p);let S={texture:M,draw(F,D,L){if(L){let[C,U,rt,tt]=So,[st,ct]=D.centre;if(Math.hypot(st-C-rt/2,ct-U-tt/2)>Math.hypot(rt,tt)/2+D.span*3+145)return;v.use(F,D.centre,D.span),b.cast();return}x.use(F,D.centre,D.span),D.street.bind(x),x.sampler("shade",3,D.shadows.depth);let{eye:N,right:X,up:J,forward:O,horizontal:W,vertical:V}=F;b.draw({eye:N,pixelsPerMetreAtOne:e.drawingBufferHeight/(2*V),visible(C,U,rt,tt){let st=C-N[0],ct=U-N[1],Q=rt-N[2],ut=pt=>st*pt[0]+ct*pt[1]+Q*pt[2],ft=ut(O)+tt;return ft>0&&Math.abs(ut(X))<ft*W+tt&&Math.abs(ut(J))<ft*V+tt}})},dispose:R},E=new ar(e,t,o,h,S);E.barriers.push(...l.barriers.map(({edge:F})=>F));for(let F of[l.steps,l.treads])for(let[D,L]of F.entries())E.barriers.push([...L,...F.at(D-1),0]);return E}catch(S){throw R(),S}}function C1(e,t,n){let o=t.objects[n];if(!o||t.redirects[n])return;let s=o[0];if(e.sites[s]?.row===n||o[6]==="survey"&&/^[wr]\d+$/.test(o[8])&&s==="house-"+o[8])return s}function V1(e,t,n){let o=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(e),s=setTimeout(t,o?24e4:3e4),i;return o&&(i=setTimeout(t,6e4)),{received(c){!o||c<=0||(clearTimeout(i),i=setTimeout(t,3e4),n?.(c))},close(){clearTimeout(i),clearTimeout(s)}}}var N1=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function U1(e){return N1.has(e)}function O1(e,t,n){for(let o=1;o*16<e.length;o++){let s=o*16;if(e[s+11]>2026||e[s+15]<=2026)continue;let i=e[s],c=e[s+1];if(i<-300||i>400||c<-270||c>350)continue;let l=t(o)[0];if(!(l!=="auto"&&!N1.has(l)))for(let[h,u,d,f,p,m]of n){let b=i-h,v=c-u;if(Math.abs(b*d+v*f)<=p&&Math.abs(v*d-b*f)<=m){e[s+11]=e[s+15];break}}}}function Xe(e){if(!e)throw new Error("Invalid December 2026 geometry")}function $1(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t)));Xe(n.format==="YDW1"&&n.year===2026);for(let[c,l]of[[n.walks,6],[n.clearings,6],[n.barriers,5],[n.pools,5]])Xe(Array.isArray(c)&&c.length>0&&c.every(h=>h.length===l&&h.every(Number.isFinite)));Xe(n.walks.length===4&&n.walks.every(([,,c,l,h,u])=>Math.abs(c*c+l*l-1)<1e-4&&h>0&&u>0)),Xe(n.roads.length>0&&n.roads.every(c=>c.length===4&&c.every(Number.isFinite)));let o=4+Math.ceil(t/4)*4;function s(c){Xe(Number.isSafeInteger(c)&&c>=0&&o+c<=e.byteLength);let l=new Uint8Array(e,o,c);return o+=c,l}let i=n.models.map(([c,l,h,u,d])=>{Xe(l>0&&h>0&&h%3===0&&d>0&&[l,h,u,d].every(Number.isInteger));let f=s(l*16),p=s(h*4),m=s(u*20),b=s(d*24),v=new Uint32Array(e,p.byteOffset,h);return Xe(v.every(x=>x<l)),{name:c,vertices:f,indices:p,lights:m,poses:b,count:d}});return Xe(o===e.byteLength),{...n,models:i}}function G1(e,t,n){let{vertices:o,indices:s}=e.models.find(f=>f.name==="linden"),i=new Float32Array(o.buffer,o.byteOffset,o.length/4),c=new Uint32Array(s.buffer,s.byteOffset,s.length/4),l=new Float32Array(c.length*4),h=new Uint8Array(l.buffer),u=0;for(let f=2;f<i.length;f+=4)u=Math.max(u,i[f]);let d=0;for(let f=0;f<c.length;f+=3){let p=4*c[f],m=4*c[f+1],b=4*c[f+2];if(n){let v=i[m]-i[p],x=i[m+1]-i[p+1],M=i[m+2]-i[p+2],R=i[b]-i[p],S=i[b+1]-i[p+1],E=i[b+2]-i[p+2];if(Math.hypot(x*E-M*S,M*R-v*E,v*S-x*R)<.095)continue}for(let v of[p,m,b]){for(let x=0;x<3;x++)l[d+x]=i[v+x]*t/u;h.set([89,68,61,10],4*(d+3)),d+=4}}return l.subarray(0,d)}var Dr=[-320,-320,768,704],Lr=[-2560,-1728,4608,4608];function B1(e,t,n,o){let s=o?Dr:Lr,i=o?2:1/3,c=document.createElement("canvas");c.width=s[2]*i,c.height=s[3]*i;let l=c.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,c.width,c.height),l.setTransform(i,0,0,i,-s[0]*i,-s[1]*i),l.globalCompositeOperation="lighter";for(let[u,d,f,p,m]of t){let b=l.createRadialGradient(u,d,0,u,d,f),v=(p&16777215).toString(16).padStart(6,"0");for(let[x,M]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])b.addColorStop(x,"#"+v+Math.round(m*M*255).toString(16).padStart(2,"0"));l.fillStyle=b,l.fillRect(u-f,d-f,2*f,2*f)}if(o){l.globalCompositeOperation="destination-out";let u={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:d,poses:f}of o){let p=u[d];if(!p)continue;let m=new Float32Array(f.buffer,f.byteOffset,f.byteLength/4);for(let b=0;b<m.length;b+=6){let v=m[b+5]*p;l.save(),l.translate(m[b],m[b+1]),l.rotate(d==="digits"?Math.atan2(m[b+4],m[b+3])+Math.PI/2:-.43),d==="digits"?l.scale(3.9,.83):p<1.3&&(l.scale(1.7,.89),l.translate(v*.56,0));let x=v*1.52,M=l.createRadialGradient(0,0,0,0,0,x);M.addColorStop(0,"rgba(0,0,0,.68)"),M.addColorStop(.43,"rgba(0,0,0,.40)"),M.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=M,l.fillRect(-x,-x,x*2,x*2),l.restore()}}}let h=n(e,c);return c.width=c.height=1,h}var Js=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${Dr[0]}.,${Dr[1]}.))/vec2(${Dr[2]}.,${Dr[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${Lr[0]}.,${Lr[1]}.))/vec2(${Lr[2]}.,${Lr[3]}.);
  return texture(streets,clamp(uv,vec2(.004),vec2(.996))).rgb;
}
vec3 spill(vec2 p){
  return min(vec3(1.),localLight(p).rgb+roadLight(p)*.83);
}
uniform vec4 cinemaAxis, merchantAxis, walkExtents, musicAxis, laneAxis;
uniform vec2 musicExtent, laneExtent, globes[3];
vec2 walkSpace(vec2 p,vec4 axis){
  vec2 d=p-axis.xy;
  return vec2(dot(d,axis.zw),dot(d,vec2(-axis.w,axis.z)));
}
// A projected film strip follows the relief even on the sloping approach to
// the gate. There is no floating decal or geometry in the picking pass.
vec3 paving(vec3 rgb,vec2 p,vec2 extents,bool cinema,float dist){
  if(p.x<0.||p.x>extents.x||abs(p.y)>extents.y) return rgb;
  float fade=(1.-smoothstep(extents.y-.5,extents.y,abs(p.y))) *
    smoothstep(0.,6.,min(p.x,extents.x-p.x));
  float detail=1.-smoothstep(20.,88.,dist);
  if(detail>.001 && !moving){
    vec2 grid=p/vec2(.62,.44);
    grid.x+=.5*mod(floor(grid.y),2.);
    vec2 edge=abs(fract(grid)-.5);
    float joint=smoothstep(.462,.5,max(edge.x,edge.y));
    vec2 diagonals=abs(fract((p.x+vec2(-p.y,p.y))/6.4)-.5);
    float band=1.-smoothstep(.007,.023,min(diagonals.x,diagonals.y));
    float worn=1.-smoothstep(3.,6.,abs(p.y));
    rgb*=1.+fade*detail*(.108*(hash(floor(grid))-.5)-.091*joint+.116*band-.159*worn);
  }
  if(!cinema) return rgb;
  // Three lit frames with the two rows of sprocket holes left unlit.
  float k=floor((p.x-14.)/41.);
  float u=mod(p.x-14.,41.)-20.5;
  float v=p.y+1.16*cos(3.14159265*k);
  vec2 q=vec2(u+.135*v,v-.135*u);
  vec2 b=abs(q);
  if(b.x>6.||b.y>3.5) return rgb;
  float soft=clamp(.015+dist*.00075,.023,.14);
  float box=(1.-smoothstep(3.63-soft,3.63+soft,b.x))*(1.-smoothstep(1.69-soft,1.69+soft,b.y));
  float seam=smoothstep(1.087-soft,1.087+soft,abs(mod(q.x+1.21,2.42)-1.21));
  float frame=(1.-seam)*(1.-smoothstep(1.20-soft,1.20+soft,b.y));
  float hole=1.-smoothstep(.112-soft,.112+soft,abs(b.y-1.446));
  hole*=1.-smoothstep(.164-soft,.164+soft,abs(mod(q.x+.242,.484)-.242));
  float stripe=smoothstep(1.258-soft,1.258+soft,b.y)*(1.-hole);
  float lit=box*max(frame,stripe);
  vec2 d=max(vec2(0.),b-vec2(3.42,1.54));
  float bloom=exp(-dot(d,d)*1.95);
  vec3 glow=rgb+vec3(.153,.046,.006)*bloom;
  float dust=1.-.14*hash(floor(p*16.));
  return mix(glow,vec3(.889,.446,.016)*dust+rgb*vec3(.39,.331,.197),.93*lit);
}
// The narrow third walk has two linear drains, grey stone diamonds and
// a dark cleared path near the concert hall. Follow both bends at the ends.
vec3 musicPaving(vec3 rgb,vec2 q,float dist){
  if(q.x<0.||q.x>musicExtent.x||abs(q.y)>musicExtent.y+3.) return rgb;
  q.y-=2.64*(1.-smoothstep(0.,35.,q.x))+2.77*smoothstep(musicExtent.x-10.,musicExtent.x,q.x);
  float across=abs(q.y);
  float fade=(1.-smoothstep(musicExtent.y-.73,musicExtent.y,across))*
    smoothstep(0.,5.,min(q.x,musicExtent.x-q.x));
  float side=smoothstep(2.62,2.77,across);
  float track=1.-smoothstep(1.71,2.34,across);
  vec3 stone=rgb*mix(vec3(.717,.733,.753),vec3(.633,.655,.702),side);
  if(!moving&&dist<95.){
    float fall=1.-smoothstep(52.,95.,dist);
    vec2 grid=q/mix(vec2(.435,.422),vec2(.332,.157),side);
    grid.x+=mod(floor(grid.y),2.)*.5;
    vec2 f=abs(fract(grid)-.5);
    float joint=smoothstep(.45,.5,max(f.x,f.y));
    vec2 d=abs(fract((q.x+vec2(q.y,-q.y))/5.37)-.5);
    float bands=(1.-smoothstep(.012,.036,min(d.x,d.y)))*(1.-side);
    float drain=1.-smoothstep(.046,.1,abs(across-2.67));
    stone*=1.+fall*(.11*(hash(floor(grid))-.5)-.103*joint-.23*bands-
       (.51+.145*sin(q.x*111.))*drain);
    float speck=hash(floor(q*22.));
    float flurry=noiseAt(q*.874)+.39*speck;
    float edge=smoothstep(.74,1.05,flurry+.22*side-.2*track);
    stone+=fall*edge*vec3(.141,.143,.147);
  }
  return mix(rgb,stone,fade*(1.-smoothstep(82.,148.,dist)));
}
// Granite courses and snow caught in the joints of the lane and forecourt.
// The pattern from the cut-metal globes is projected from the actual lamps.
vec3 squareStone(vec3 rgb,vec2 p,vec2 q,float dist,bool lane){
  float across=abs(q.y);
  vec2 inside=lane ? vec2(min(q.x-3.,laneExtent.x-q.x),laneExtent.y-across) :
    vec2(27.6-abs(q.x-101.2),min(-8.1-q.y,q.y+70.));
  float amount=min(inside.x,inside.y);
  if(amount<=0.) return rgb;
  float side=lane?smoothstep(3.57,3.83,across):0.;
  float joint=lane?abs(across-3.74):abs(mod(q.x-82.6,9.3)-4.65);
  vec3 colour=rgb*mix(vec3(.641,.666,.689),vec3(.78,.771,.77),side);
  if(!moving&&dist<88.){
    float fall=1.-smoothstep(42.,88.,dist);
    vec2 grid=q/(lane?vec2(.55,.36):vec2(.84,.507));
    grid.x+=mod(floor(grid.y),2.)*.5;
    vec2 f=abs(fract(grid)-.5);
    float grain=hash(floor(grid))*.075-.037;
    float rime=noiseAt(p*.56)+.28*hash(floor(p*22.));
    colour+=fall*(grain-.101*smoothstep(.453,.5,max(f.x,f.y))
      +.151*smoothstep(.63,1.08,rime+.107*side));
    colour*=1.-fall*.45*(1.-smoothstep(.043,.069,joint));
    if(lane&&q.y<.46&&dist<30.){
      for(int i=0;i<3;i++){
        vec2 d=p-globes[i];
        float r=length(d);
        if(r<3.12&&r>.22){
          float a=atan(d.y,d.x);
          float lace=abs(sin(14.*atan(r)+sin(8.*a)*2.))+abs(cos(8.*a+sin(7.*r)));
          colour+=vec3(.37,.259,.095)*(1.-smoothstep(.68,1.45,lace))
            *(1.-smoothstep(1.13,3.12,r))*(1.-smoothstep(17.,30.,dist));
        }
      }
    }
  }
  return mix(rgb,colour,smoothstep(0.,2.8,amount)*(1.-smoothstep(94.,177.,dist)));
}
vec3 snow(vec3 p,vec3 paint,float shadow,float dist){
  vec4 station=localLight(p.xy);
  vec3 light=min(vec3(1.04),station.rgb+roadLight(p.xy));
  float patches=.0;
  if(!moving&&dist<210.){
    patches=(noiseAt(p.xy*.73)-.5)*.064+(noiseAt(p.xy*4.05)-.5)*.058+
      (hash(floor(p.xy*38.))-.5)*.085;
    patches*=1.-smoothstep(45.,210.,dist);
  }
  float road=clamp((paint.r-paint.g)*3.+.16,0.,1.);
  vec3 base=vec3(.116,.157,.223)+paint*.19+shadow*.078-road*.056;
  float paths=smoothstep(.04,.17,paint.g-paint.r);
  base*=1.-paths*.19;
  vec3 rgb=base+light*vec3(.751,.648,.529)+patches*(.43+.75*light.r);
  if(dist<200. && p.x<150. && p.x> -100. && p.y> -270. && p.y<235.){
    rgb=paving(rgb,walkSpace(p.xy,cinemaAxis),walkExtents.xy,true,dist);
    rgb=paving(rgb,walkSpace(p.xy,merchantAxis),walkExtents.zw,false,dist);
  }
  if(dist<148.&&p.x< -49.&&p.x> -255.&&p.y>119.&&p.y<227.)
    rgb=musicPaving(rgb,walkSpace(p.xy,musicAxis),dist);
  if(dist<177.&&p.x> -153.&&p.x< -46.&&p.y> -45.&&p.y<94.)
    rgb=squareStone(rgb,p.xy,walkSpace(p.xy,laneAxis),dist,true);
  if(dist<177.&&p.x>35.&&p.x<145.&&p.y>16.&&p.y<121.)
    rgb=squareStone(rgb,p.xy,walkSpace(p.xy,merchantAxis),dist,false);
  return rgb*station.a;
}
// Bay centres, pitch, cornice height and wall offset from the existing houses.
// The surveyed arcades of the old market are already modelled in relief.
vec4 shopBays(vec2 q,bool cinema){
  if(cinema){
    if(q.y<0.){
      if(q.x>25.75&&q.x<48.7) return vec4(27.665,3.83,5.62,-9.998);
      return vec4(0.);
    }
    if(q.x>=22.65&&q.x<57.3) return vec4(24.523,3.858,4.91,9.607);
    if(q.x>=115.7&&q.x<139.7) return vec4(117.717,3.994,6.01,9.588);
    if(q.x>=139.7&&q.x<197.65) return vec4(141.56,3.867,6.01,9.608);
    if(q.x>=197.65&&q.x<248.5) return vec4(199.655,3.905,6.01,9.663);
  }else if(q.y<0.&&q.x>=204.9&&q.x<296.2){
    return vec4(206.829,3.802,6.01,-11.51);
  }else if(q.y>0.&&q.x>=216.1&&q.x<252.1){
    return vec4(218.126,3.998,6.01,11.58);
  }
  return vec4(0.);
}
vec3 festiveFront(vec3 rgb,vec2 q,float z,float light,int kind,float dist,bool cinema,vec3 view){
  vec3 warm=vec3(1.,.762,.486);
  float soft=clamp(dist*.0016,.016,.105);
  vec4 bays=shopBays(q,cinema);
  float cornice=bays.z>0.?bays.z:6.01;
  float cove=abs(z-cornice+.245);
  float eaves=exp(-cove*2.83)+.65*(1.-smoothstep(.018,.021+soft,cove));
  bool arcade=bays.y>0.&&(cinema||q.y<0.);
  // The existing sills, surrounds and glass have a small separation. Project
  // all three back to the same wall plane before drawing the arched glazing.
  if(arcade&&z<cornice*.5){
    vec2 axis=cinema?cinemaAxis.zw:merchantAxis.zw;
    float slope=cinema?.0015:.00134;
    float dx=dot(view.xy,axis);
    float dy=dot(view.xy,vec2(-axis.y,axis.x))-slope*dx;
    if(abs(dy)>.045){
      float t=clamp((bays.w+slope*q.x-q.y)/dy,-.72,.72);
      q.x+=dx*t;
      z+=view.z*t;
    }
  }
  bool displayWall=kind==3||kind==0;
  if(displayWall){
    vec3 stucco=vec3(1.,.947,.872);
    if(cinema){
      if(q.y<0.&&q.x>25.75&&q.x<48.7) stucco=vec3(.951,.46,.32);
      if(q.y>0.&&q.x>115.7&&q.x<197.65) stucco=vec3(1.,.732,.692);
      if(q.y>0.&&q.x>197.65) stucco=vec3(1.,.81,.477);
      if(q.y>0.&&q.x>79.7&&q.x<104.3) stucco=vec3(.579,.906,.867);
    }else if(bays.y>0.) stucco=vec3(1.,.87,.61);
    if(kind==3) rgb*=stucco;
    rgb+=warm*((cinema?.125:.295)*eaves+(cinema?.078:.154)*(.5+.5*light));
  }
  if(bays.y==0.) return rgb;
  float x=abs(mod(q.x-bays.x+bays.y*.5,bays.y)-bays.y*.5);
  float divider=abs(z-cornice*.5-.05);
  if(displayWall){
    float rib=bays.y*.5-x;
    float edge=1.-smoothstep(.104,.129+soft,rib);
    rgb+=vec3(.18,.192,.208)*(edge+1.-smoothstep(.041,.062+soft,divider));
    rgb+=warm*(cinema?.099:.201)*exp(-divider*4.);
    if(!cinema){
      float strip=exp(-rib*3.)+.31*(1.-smoothstep(.012,.036+soft,rib));
      rgb+=warm*strip*(.12+.162*smoothstep(.7,3.4,z))*smoothstep(.42,.9,z);
    }
  }
  if(arcade&&z<cornice*.5&&z>.25&&(displayWall||kind==11)){
    // Glazing, fanlight and pale reveals across both the plaster and the panes.
    float head=cornice*.5-1.461;
    float r=length(vec2(x,max(0.,z-head)));
    float rail=abs(z-head);
    float glass=1.-smoothstep(1.194-soft,1.194+soft,r);
    float trim=1.-smoothstep(1.372-soft,1.372+soft,r);
    float mullion=min(min(x,abs(x-.808)),rail);
    float border=1.-smoothstep(.018,.039+soft,min(mullion,abs(r-1.13)));
    float t=hash(vec2(floor((q.x-bays.x)/bays.y+.5),bays.x));
    vec3 shop=mix(vec3(.066,.113,.154),warm*.49,smoothstep(.24,.91,t));
    shop+=warm*(.071+.058*light+.015*cos(26.*x))*(1.-smoothstep(1.,1.24,r));
    if(!moving&&dist<60.){
      vec2 bulbCoord=vec2(12.8*x,8.4*z);
      vec2 delta=fract(bulbCoord)-.5;
      float sparkle=hash(floor(bulbCoord)+bays.xx);
      shop+=warm*exp(-dot(delta,delta)*24.)*smoothstep(.81,1.,sparkle)*.68*(1.-smoothstep(26.,60.,dist));
    }
    shop=mix(shop,vec3(.101,.082,.062),border*.95);
    vec3 stone=vec3(.77,.745,.69)*(.54+.5*light);
    stone+=vec3(.178)*exp(-abs(r-1.311)*51.);
    rgb=mix(rgb,mix(stone,shop,glass),trim*smoothstep(.254,.371,z));
  }
  return rgb;
}
// Paired wall washers and the continuous lit cornice of the concert wing.
vec3 concertWing(vec3 rgb,vec2 q,float z,float light,int kind,float detail,vec2 pane){
  if(q.x<5.||q.x>musicExtent.x-10.||abs(q.y)>musicExtent.y+2.42||abs(q.y)<3.89) return rgb;
  float u=q.x-34.95;
  bool hall=q.y<0.&&u>=14.9&&u<=111.2;
  bool ochre=q.y>0.&&u>=24.9&&u<46.7;
  bool cream=q.y>0.&&u>61.&&u<92.3;
  bool candy=q.y>0.&&u>123.39&&u<145.3;
  float top=cream||candy?11.27:6.013;
  if(ochre) top=6.45;
  float soft=clamp(length(eye.xy-musicAxis.xy)*.00007,.019,.052);
  float lip=abs(z-top+.15);
  float strip=exp(-5.3*lip)+(1.-smoothstep(.033,.039+soft,lip));
  if(kind==5||kind==11){
    if(kind==11&&(hall||ochre)){
      vec2 inset=abs(pane-.5);
      float lip=max(inset.x-.314,inset.y-.396);
      vec3 stone=vec3(.69,.613,.50)*(.51+.34*light);
      vec3 recess=stone*(.76+.18*pane.x+.18*(1.-pane.y));
      recess+=.156*(1.-smoothstep(.007,.018,abs(lip-.034)));
      rgb=mix(rgb*(hall?.73:.97),recess,detail*smoothstep(-.006,.006,lip));
    }
    return rgb;
  }
  if(hall||ochre||cream||candy){
    vec3 stucco=candy?vec3(.941,.693,.592):cream?vec3(.95,.906,.827):vec3(.95,.722,.413);
    vec3 wash=stucco*(.32+.41*light);
    if(hall){
      float bay=u<66.185?3.662:3.745;
      float x=(fract((u-(u<66.185?14.91:66.181))/bay+.5)-.5)*bay;
      float h=abs(z-3.11);
      float width=.077+.227*h;
      float beam=exp(-x*x/(width*width))*(1.-smoothstep(.47,3.25,h));
      wash+=vec3(.59,.558,.481)*beam;
      float bar=abs(z-3.02);
      wash+=vec3(.29,.284,.227)*(1.-smoothstep(.012,.061,bar));
      wash=mix(wash,vec3(.254,.198,.181),1.-smoothstep(.24,.325,z));
    }
    if(kind==3||kind==0||kind==10)
      rgb=mix(rgb,wash,(ochre?.955:.80)*detail*(1.-smoothstep(top,top+.08,z)));
  }
  return rgb+detail*strip*(hall?vec3(.72,.74,.762):vec3(.317,.244,.191));
}
// Raking light under the eaves and individual bricks on the two red
// churches. The chapel's lamps illuminate the arches from below.
vec3 brickLighting(vec3 rgb,vec3 p,vec3 local,vec3 n,vec3 tint,int kind,float shadow,bool chapel){
  float z=local.z;
  float facing=clamp(.53+.37*dot(n,normalize(vec3(-.69,.34,.64)))+.15*shadow,.18,1.);
  float side=abs(n.z);
  float nearest=length(eye-p);
  float detail=1.-smoothstep(8.,47.,nearest);
  float lintel=chapel?min(abs(z-5.77),abs(z-9.73)):min(abs(z-10.15),abs(z-15.31));
  float pool=exp(-lintel*1.72)+.57*exp(-abs(z-2.46)*1.61);
  float wash=.38+.49*facing+.36*pool;
  if(kind==8){
    float u=local.x+local.y;
    float row=z/.087;
    float brick=u/.274+.5*mod(floor(row),2.);
    float mortar=min(.274*abs(fract(brick)-.5),.087*abs(fract(row)-.5));
    vec3 fired=vec3(.559,.273,.187)*wash*(chapel?1.14:.97);
    float up=exp(-abs(z-1.11)*.65)*smoothstep(.88,1.,cos(u*2.35));
    fired+=vec3(.28,.183,.095)*up;
    if(!moving&&detail>.001){
      fired*=1.+detail*(hash(floor(vec2(brick,row)))-.5)*.216;
      fired+=detail*vec3(.093,.116,.13)*(1.-smoothstep(.002,.012,mortar))*(1.-side);
    }
    return fired+vec3(.154,.091,.028)*pool;
  }
  if(kind==0&&tint.r>.79&&tint.b>.76)
    return vec3(.83,.773,.685)*(.36+.51*facing+.448*pool+.111*side);
  if(kind==4) return vec3(.925,.643,.213)*(.44+.42*facing+.34*max(0.,n.z));
  if(kind==2||kind==7) return mix(rgb,vec3(.263,.31,.327)*(.66+.72*facing),.48);
  if(kind==5||kind==11) return mix(rgb,vec3(.06,.099,.149),.73);
  return rgb*.82;
}
vec3 nightBuilding(vec3 p,vec3 local,vec3 n,vec3 v,vec3 base,int kind,int id,float shadow,vec2 pane,bool landmark){
  vec3 light=spill(p.xy);
  float height=max(local.z,0.);
  float groundFade=1.-smoothstep(4.,17.,height);
  float vertical=.6+.4*max(n.z,0.);
  vec3 bounce=vec3(.284,.343,.464)*(.72+.28*shadow)*vertical;
  vec3 lit=light*vec3(.69,.628,.59)*(.34+.66*groundFade);
  float cap=smoothstep(.57,.84,n.z);
  bool roof=kind==2||(kind==7&&cap>.5);
  vec3 rgb=base*(bounce+lit);
  if(roof){
    vec3 sheet=vec3(.26,.318,.424)+light*vec3(.38,.31,.25)*.59;
    sheet*=.94+.08*max(0.,dot(n,sun));
    rgb=mix(rgb,sheet*(.75+.25*shadow),cap*.92);
  }
  float detail=1.-smoothstep(68.,190.,length(eye-p));
  if(landmark){
    float facing=.48+.31*max(0.,dot(n,normalize(vec3(-.72,-.3,-.6))))+.21*max(0.,dot(n,v));
    rgb+=base*vec3(.82,.657,.49)*facing*(roof?.18:1.);
  }
  if(!moving&&kind==3&&detail>0.&&abs(n.z)<.28){
    float streak=noiseAt(p.xy*1.26);
    rgb*=.92+.135*streak+.052*hash(floor(p.xy*53.)+floor(p.z*41.));
    float ledge=1.-smoothstep(.032,.096,abs(mod(height+.27,3.54)-.54));
    rgb+=ledge*vec3(.108,.105,.115)*detail;
    rgb*=.70+.30*smoothstep(.28,.65,height);
    if(light.r>.125&&height>2.66&&height<3.84){
      float tangent=dot(p.xy,normalize(vec2(-n.y,n.x)));
      float scallop=3.31+.118*cos(tangent*2.);
      float stripe=abs(height-scallop);
      float y=abs(fract(tangent*4.5)-.5);
      float chain=exp(-stripe*12.)*.37+(1.-smoothstep(.02,.081,stripe))*(1.-smoothstep(.072,.39,y));
      rgb+=mix(vec3(.24,.59,1.),vec3(1.,.737,.342),step(.28,hash(vec2(float(id),.11))))*chain*detail;
    }
  }
  if(kind==5||kind==11){
    float on=hash(vec2(float(id)+floor(height*.305),floor((p.x+p.y)*.112)));
    vec3 warm=on>.89?vec3(.552,.731,.901):vec3(1.,.739,.461);
    vec3 glass=on>.49?warm*(.36+on*.58):vec3(.076,.124,.198);
    rgb=mix(glass,sky(reflect(-v,n)),.19);
    if(kind==11&&detail>0.){
      vec2 edge=min(pane,1.-pane);
      vec2 divider=abs(pane-vec2(.5,.67));
      float a=clamp(max(fwidth(pane.x),fwidth(pane.y)),.001,.10);
      float width=min(min(edge.x,edge.y)*.45,min(divider.x,divider.y));
      float frame=1.-smoothstep(.012-a*.5,.014+a*.5,width);
      float shade=.68+.28*pane.y+.04*sin(pane.x*13.);
      rgb=mix(rgb,mix(rgb*shade,vec3(.163,.19,.228)+light*.21,frame),detail);
      if(height<3.72){
        vec2 dotCoord=vec2(fract(14.*pane.x),fract(9.*pane.y))-.5;
        float border=1.-smoothstep(.043,.118,min(edge.x,edge.y));
        rgb+=vec3(1.,.827,.58)*border*(.14+.7*exp(-dot(dotCoord,dotCoord)*27.))*detail;
      }
    }
  }
  if(kind==4) rgb+=vec3(.54,.359,.104)*(.65+.35*n.z);
  if(kind==1) rgb*=.46;
  if(kind==10) rgb=rgb*.7+vec3(.034,.024,.021);
  if(kind==3&&detail>0.&&p.x> -124.&&p.x< -94.&&p.y>8.&&p.y<53.){
    // Keep the windows of w45014996. Only its street face has a pink
    // upper storey and a dark shopfront beneath the illuminated cornice.
    vec2 lane=walkSpace(p.xy,laneAxis);
    if(lane.x>45.42&&lane.x<81.81&&abs(lane.y+7.37)<.21&&abs(dot(n.xy,laneAxis.zw))<.08){
      float x=mod(lane.x-45.462,4.0336)-2.0168;
      float wash=.51+light.r*.49+.118*exp(-x*x*.77);
      vec3 rose=vec3(.82,.561,.519)*wash;
      vec3 stone=vec3(.257,.234,.235)*wash;
      vec3 wall=mix(stone,rose,smoothstep(3.,3.12,height));
      rgb=mix(rgb,wall,detail*.93);
    }
  }
  if(!landmark&&detail>0.&&abs(n.z)<.2&&height<12.&&p.x< -49.&&p.x> -255.&&p.y>119.&&p.y<227.){
    vec2 music=walkSpace(p.xy,musicAxis);
    if(abs(dot(n.xy,musicAxis.zw))<.2) rgb=concertWing(rgb,music,height,light.r,kind,detail,pane);
    // Brick gable behind the piano. Limit the wash to the two faces on the garden.
    vec2 brick=music-vec2(38.99,7.93);
    vec2 wall=vec2(dot(brick,vec2(.851,.525)),dot(brick,vec2(-.525,.851)));
    if((kind==3||kind==0)&&min(abs(wall.x),abs(wall.y))<.14&&
       min(wall.x,wall.y)>-.09&&wall.x<6.12&&wall.y<7.94){
      vec3 fired=vec3(.71,.313,.191)*(.34+.56*light.r);
      if(!moving){
        float row=height/.083;
        float along=(wall.x+wall.y)/.26+.5*mod(floor(row),2.);
        float mortar=min(abs(fract(along)-.5)*.26,abs(fract(row)-.5)*.083);
        fired+=.07*(1.-smoothstep(.002,.011,mortar))*(1.-smoothstep(6.,22.,length(eye-p)));
      }
      rgb=mix(rgb,fired,.85*detail);
    }
  }
  if(!landmark&&detail>0.&&abs(n.z)<.2&&height<12.&&p.x<160.&&p.x> -100.&&abs(p.y)<270.){
    vec2 a=walkSpace(p.xy,cinemaAxis);
    vec2 b=walkSpace(p.xy,merchantAxis);
    bool cinema=a.x>5.&&a.x<walkExtents.x&&abs(abs(a.y)-10.)<1.22&&abs(dot(n.xy,cinemaAxis.zw))<.2;
    bool merchants=b.x>5.&&b.x<walkExtents.z&&abs(abs(b.y)-11.66)<1.261&&abs(dot(n.xy,merchantAxis.zw))<.2;
    if(cinema||merchants){
      rgb=mix(rgb,festiveFront(rgb,cinema?a:b,height,light.r,kind,length(eye-p),cinema,v),detail);
    }
  }
  return rgb;
}
`,yu=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,vu=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,xu=`
flat in vec4 pigment;
in vec3 local;
in vec3 world;
uniform int finish;
uniform bool picking;
uniform int feature;
out vec4 color;
float line(float dist,float width){
  float a=max(.003,fwidth(dist));
  return 1.-smoothstep(width-a,width+a,abs(dist));
}
void main(){
  if(picking){
    color=vec4(vec3(feature&255,(feature>>8)&255,(feature>>16)&255)/255.,1.);
    return;
  }
  int kind=int(pigment.a);
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  vec3 v=normalize(eye-world);
  vec3 lampsHere=spill(world.xy);
  vec3 rgb=pigment.rgb/255.;
  if(kind==2){
    bool rink=finish==1;
    vec2 p=local.xy;
    vec2 q=abs(p);
    float grain=(noiseAt(world.xy*2.)-.5)*.025+(noiseAt(world.xy*.27)-.5)*.05;
    float rim=max(q.y-22.,q.x-7.);
    float edge=rink?1.-smoothstep(3.,8.,rim):.45;
    rgb=vec3(.688,.826,.869)+grain+edge*.06+.065*lampsHere;
    rgb+=.045*pow(max(0.,dot(v,normalize(vec3(-.2,.3,1.)))),12.);
    if(rink){
      float ring=line(length(p)-4.5,.074);
      float ends=line(length(q-vec2(6.7,20.)) - 3.9,.063);
      float red=max(max(ends,line(q.y-26.,.055)),line(p.y,.128));
      rgb=mix(rgb,vec3(.33,.56,.71),.30*max(ring,line(q.y-8.3,.14)));
      rgb=mix(rgb,vec3(.74,.37,.38),.28*red);
    }
  }else if(kind!=1){
    float direct=.63+.30*max(0.,dot(n,normalize(vec3(-.35,-.61,.71))));
    vec3 light=vec3(.405,.491,.631)+lampsHere*vec3(.795,.69,.50);
    rgb*=direct*light;
    if(finish==2&&kind==0){
      // The four projectors on the lintel spread up the central panel.
      float h=local.z-3.49;
      if(h>0.&&h<4.2&&abs(local.x)<3.403&&local.y>-.4){
        float offset=mod(local.x,1.68)-.84;
        float beam=offset/(.093+.186*h);
        rgb+=vec3(.49,.421,.299)*exp(-beam*beam)*exp(-.235*h);
      }
      rgb+=vec3(.157,.136,.11)*smoothstep(6.6,8.2,local.z);
    }
    if(finish==3){
      float grain=noiseAt(world.xy*10.)+.65*hash(floor(world.xy*66.))-.825;
      rgb*=vec3(1.,.943,.897)*(.87+.22*grain+.13*smoothstep(0.,.11,local.z));
    }
    if(kind==3){
      float glint=pow(max(0.,dot(reflect(-v,n),vec3(.37,-.43,.822))),12.);
      rgb+=vec3(.83,.71,.45)*glint+.06*pow(1.-abs(dot(n,v)),3.);
    }
  }
  color=vec4(mist(rgb,world),1.);
}
`,wu=`
layout(location=4) in float diameter;
uniform float height;
out vec4 glow;
void main(){
  vec3 p=vertex();
  vec3 delta = eye-p;
  float reach = length(delta);
  gl_Position=project(p+normalize(delta)*min(.18,diameter*.16));
  float width=abs(diameter)*height*transform.z/(2.*lens.y*max(gl_Position.w,.1));
  float brightness=min(1.,width*.94)*(1.-smoothstep(750.,2550.,reach));
  if(diameter<0.){
    brightness=smoothstep(52.,123.,eye.z)*(1.-smoothstep(1850.,3900.,reach));
    width=clamp(width,2.8,14.);
  }
  gl_PointSize=clamp(width,2.4,222.);
  glow=vec4(paint.rgb/255.,paint.a/255.*brightness);
}
`,Mu=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,In=16711680;function Tu(){let e=[];function t(n,o){let s=n*Math.PI/10,i=o*Math.PI/10,c=.926*Math.sin(i);return[c*Math.cos(s),c*Math.sin(s),1.014-.926*Math.cos(i),0]}for(let n=0;n<20;n++)for(let o=0;o<10;o++){let s=t(n,o),i=t(n+1,o),c=t(n+1,o+1),l=t(n,o+1);o&&e.push(...s,...i,...c),o<9&&e.push(...c,...l,...s)}return new Float32Array(e)}var Zs=class{buffers=[];arrays=[];batches=[];constructor(t,n,{Pipeline:o,header:s,lens:i,air:c,paint:l,winterModels:h=[]}){this.gl=t;let[u,d,f,p]=n.walks;this.laneAxis=p.slice(0,4),this.laneExtent=p.slice(4),this.globes=[];for(let{name:b,poses:v}of n.models){if(b!=="laceBird"&&b!=="rosette")continue;let x=new Float32Array(v.buffer,v.byteOffset,v.length/4);for(let M=0;M<x.length;M+=6)this.globes.push(x[M],x[M+1])}Xe(this.globes.length===6),this.musicAxis=f.slice(0,4),this.musicExtent=f.slice(4),this.cinemaAxis=u.slice(0,4),this.merchantAxis=d.slice(0,4),this.walkExtents=[...u.slice(4),...d.slice(4)];let m=s+i+yu;try{this.map=B1(t,n.pools,l,n.models);let b=new ArrayBuffer(n.roads.length*20),v=new Uint8Array(b),x=new Float32Array(b),M=n.roads.map(([R,S,E,F],D)=>{x.set([R,S,E+4.4,-8*F],D*5);let L=D%9===1;return v.set(L?[184,216,255,190]:[255,192,116,206],D*20+16),[R,S,18+F*13,L?12641023:16763796,.41*F]});this.roads=B1(t,M,l),this.roadPoints=this.array(v,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=n.roads.length,t.bindVertexArray(null),this.solid=new o(t,m+vu,s+i+c+Js+xu),this.stars=new o(t,m+wu,s+Mu);for(let R of n.models){let{name:S,count:E,vertices:F,indices:D,lights:L,poses:N}=R,X=this.buffer(N),J=this.array(F,X,!1);this.buffer(D,t.ELEMENT_ARRAY_BUFFER);let O=L.length?this.array(L,X,!0):null,W=S==="laceBird"||S==="rosette",V=W?Tu():null,C=new Float32Array(F.buffer,F.byteOffset,F.length/4),U=0;for(let rt=0;rt<C.length;rt+=4)U=Math.max(U,Math.hypot(C[rt],C[rt+1],C[rt+2]));this.batches.push({name:S,finish:S==="ice"?1:S==="hall"?2:S==="slope"?3:0,feature:In+1+h.indexOf(W?"laceBird":S),shell:V&&{mesh:this.array(V,X,!1),count:V.length/4},count:E,radius:U,instances:X,poses:new Float32Array(N.buffer,N.byteOffset,N.length/4),visible:new Float32Array(E*6),mesh:J,points:O,faces:D.length/4,bulbs:L.length/20}),t.bindVertexArray(null)}}catch(b){throw this.dispose(),b}}buffer(t,n=this.gl.ARRAY_BUFFER){let o=this.gl,s=o.createBuffer();return Xe(s),this.buffers.push(s),o.bindBuffer(n,s),o.bufferData(n,t,o.STATIC_DRAW),s}array(t,n,o){let s=this.gl,i=s.createVertexArray();Xe(i),this.arrays.push(i),s.bindVertexArray(i),this.buffer(t);let c=(l,h,u,d,f)=>{s.enableVertexAttribArray(l),s.vertexAttribPointer(l,h,u,!1,d,f)};return c(0,3,s.FLOAT,o?20:16,0),c(1,4,s.UNSIGNED_BYTE,o?20:16,o?16:12),o&&c(4,1,s.FLOAT,20,12),s.bindBuffer(s.ARRAY_BUFFER,n),c(2,3,s.FLOAT,24,0),c(3,3,s.FLOAT,24,12),s.vertexAttribDivisor(2,1),s.vertexAttribDivisor(3,1),i}cull(t,n,o){let s=this.gl,i=s.drawingBufferHeight/(2*t.vertical);for(let c of this.batches){let{poses:l,visible:h,radius:u}=c,d=0;for(let f=0;f<l.length;f+=6){let p=(u+1)*l[f+5],m=n(t,l[f],l[f+1],l[f+2],p);!Number.isFinite(m)||p*i/m<(o?2.2:.67)||(h.set(l.subarray(f,f+6),d),d+=6)}c.count=d/6,d&&(s.bindBuffer(s.ARRAY_BUFFER,c.instances),s.bufferSubData(s.ARRAY_BUFFER,0,h,0,d))}}draw(t,n,o,s){let{gl:i,solid:c,stars:l}=this;n||this.cull(t,o,s),c.use(t,[0,0,0],1),c.sampler("lamps",5,this.map),c.sampler("streets",6,this.roads),i.uniform1i(c.at("december"),1),i.uniform1i(c.at("picking"),Number(n));for(let h of this.batches)h.count&&(i.uniform1i(c.at("finish"),h.finish),i.uniform1i(c.at("feature"),h.feature),i.bindVertexArray(h.mesh),i.drawElementsInstanced(i.TRIANGLES,h.faces,i.UNSIGNED_INT,0,h.count),n&&h.shell&&(i.bindVertexArray(h.shell.mesh),i.drawArraysInstanced(i.TRIANGLES,0,h.shell.count,h.count)));if(!n){l.use(t,[0,0,0],1),i.uniform1f(l.at("height"),i.drawingBufferHeight),i.depthMask(!1),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE);for(let h of this.batches)h.count&&h.points&&(i.bindVertexArray(h.points),i.drawArraysInstanced(i.POINTS,0,h.bulbs,h.count));t.eye[2]>52&&(i.bindVertexArray(this.roadPoints),i.drawArraysInstanced(i.POINTS,0,this.roadCount,1)),i.disable(i.BLEND),i.depthMask(!0)}i.bindVertexArray(null)}dispose(){let t=this.gl;for(let n of this.arrays)t.deleteVertexArray(n);for(let n of this.buffers)t.deleteBuffer(n);this.map&&t.deleteTexture(this.map),this.roads&&t.deleteTexture(this.roads),this.solid&&t.deleteProgram(this.solid.program),this.stars&&t.deleteProgram(this.stars.program)}};var va="Собинова, 33";function W1(e){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(e)}function oi(){return xa(wa(uo),119)}function xa(e,t){let n=new Uint32Array(e.buffer),o=[];for(let s=0;s<e.length;s+=5){let i=n[s+3],c=i>>>24&15;o.push(e[s],e[s+1],Math.max(-.036,e[s+2]),(i&255)/255,(i>>>8&255)/255,(i>>>16&255)/255,c===5||c===15?.62:.064)}return vs(o,t)}var uo=15389,ni="house-w115478389",ku=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],We=19.31,ho=11.78,Io=[233,121,77,12],qr=[211,86,52,12],Qs=[247,150,102,12],Ye=[138,56,35,12],Au=[242,228,203,13],an=[74,48,43,14],ti=[59,60,66,14],Eu=[69,77,89,5],jr=[106,106,110,2],H1=[147,151,157,13],ei=[153,75,46,14],cn=[2.45,6,8.29,10.58,13.65,17.52],X1=3.35,Te=7.84;function wa(e,t=!1){let n=[];function o(S,E,F,D){let L=S/We,N=E/ho,[X,J,O,W]=ku,V=st=>(1-N)*(X[st]*(1-L)+J[st]*L)+N*(W[st]*(1-L)+O[st]*L),[C,U,rt,tt=8]=D;n.push(V(0),V(1),F,C|U<<8|rt<<16|tt<<24,e)}function s(S,E,F,D,L){for(let N of[S,E,F,F,D,S])o(...N,L)}function i(S,E,F,D){for(let L of[S,E,F])o(...L,D)}function c(S,E,F,D){let L=(C,U,rt,tt,st)=>s(S(...C),S(...U),S(...rt),S(...tt),st);function N(C,U,rt,tt,st,ct){U>C&&tt>rt&&L([C,st,rt],[U,st,rt],[U,st,tt],[C,st,tt],ct)}function X(C,U,rt,tt,st,ct,Q=.002){N(C,U,rt,tt,st,ct),L([C,st,tt],[U,st,tt],[U,Q,tt],[C,Q,tt],ct),L([C,Q,rt],[U,Q,rt],[U,st,rt],[C,st,rt],Ye);for(let ut of[C,U])L([ut,Q,rt],[ut,st,rt],[ut,st,tt],[ut,Q,tt],ct)}let J=E===We&&F===cn,O=cn.at(-1);function W(C,U){let rt=U?X1:-.87,tt=U?Te:X1,st=0;for(let ct of C){let Q=J&&!U&&ct===O,ut=Q?.765:.604,ft=ct-ut,pt=ct+ut,xt=Q?-.04:U?4.39:.72,bt=Q?2.76:U?6.47:2.38,zt=Q?an:Au,St=gt=>bt+(Q?0:.113*(1-gt*gt));N(st,ft,rt,tt,0,Io),N(ft,pt,rt,xt,0,qr),st=pt;for(let gt of[ft,pt])L([gt,0,xt],[gt,.19,xt],[gt,.19,bt],[gt,0,bt],ei),N(gt===ft?gt-.061:gt,gt===ft?gt:gt+.061,xt,bt,-.008,zt);let Zt=Q?1:6;for(let gt=0;gt<Zt;gt++){let ae=2*gt/Zt-1,no=2*(gt+1)/Zt-1,oe=ct+ae*ut,he=ct+no*ut,Xt=St(ae),Wt=St(no);L([oe,0,Xt],[he,0,Wt],[he,0,tt],[oe,0,tt],Io),L([oe,-.008,Xt],[he,-.008,Wt],[he+.061*no,-.008,Wt+.086],[oe+.061*ae,-.008,Xt+.086],zt),L([oe,0,Xt],[he,0,Wt],[he,.19,Wt],[oe,.19,Xt],an),L([oe,.19,xt],[he,.19,xt],[he,.19,Wt],[oe,.19,Xt],Q?ti:Eu),L([oe,.157,Xt-.085],[he,.157,Wt-.085],[he,.157,Wt],[oe,.157,Xt],an)}for(let gt of[ft,ct-.035,pt-.07])N(gt,gt+.07,xt,bt,.153,an);if(N(ft,pt,bt-.48,bt-.395,.149,an),N(ft,pt,xt,xt+.087,.147,an),Q){for(let gt of[ft+.085,ct+.06])N(gt,gt+.62,.2,2.2,.14,[106,74,56,14]),N(gt+.049,gt+.57,.95,2.15,.13,[61,71,78,15]);for(let gt of[ct-.12,ct+.085])N(gt,gt+.036,.86,1.37,.105,[198,157,87,13]);X(ft-.1,pt+.1,-.16,.042,-.21,H1,.2)}else if(X(ft-.105,pt+.105,xt-.084,xt,-.105,U?Qs:Ye,.2),U){for(let gt of[ft-.093,pt+.016])X(gt,gt+.078,xt-.45,xt-.085,-.061,qr);X(ft,pt,xt-.25,xt-.19,-.039,Qs)}}N(st,E,rt,tt,0,Io)}W(D,!1),W(F,!0);let V=J?O-1.3:E;if(J?(X(0,O-.85,.04,.22,-.052,Ye),X(O+.85,E,.04,.22,-.052,Ye)):X(0,E,.04,.22,-.052,Ye),!D.length)for(let C=0;C<6;C++){let U=.757+C*.409;N(0,E,U-.062,U+.21,-.014,Ye),X(0,E,U,U+.361,-.086,Io)}if(J){for(let C=0;C<6;C++){let U=.757+C*.409,rt=0;for(let tt of cn.slice(0,-1).concat([V+.724])){let st=tt-.724;N(rt,st,U-.059,U+.34,-.014,Ye);let ct=Math.max(1,Math.round((st-rt)/.8));for(let Q=0;Q<ct;Q++){let ut=rt+(st-rt)*Q/ct;X(ut+.019,rt+(st-rt)*(Q+1)/ct-.018,U,U+.366,-.089,Io)}rt=tt+.724}}for(let C of cn.slice(0,-1))N(C-.724,C+.724,2.591,3.151,-.014,Ye),X(C-.723,C+.723,2.644,3.166,-.072,Io),X(C-.124,C+.124,2.566,2.824,-.102,Qs);for(let C of[4.29,11.89,15.63]){X(C-.135,C+.135,3.66,7.41,-.07,Ye);for(let U=0;U<9;U++){let rt=3.69+U*.389,tt=U%2?.255:.454;X(C-tt,C+tt,rt,rt+.341,-.128,Io)}}}for(let C of[0,E])for(let U=0;U<9;U++){let rt=3.69+U*.389,tt=U%2?.55:.84;X(C===0?0:C-tt,C===0?tt:C,rt,rt+.344,-.081,qr)}for(let[C,U,rt,tt]of[[3.25,.1,-.073,Ye],[3.35,.16,-.12,Qs],[3.51,.078,-.18,qr],[3.59,.064,-.103,Io],[6.98,.075,-.075,qr],[7.37,.25,-.155,Ye],[7.62,.216,-.275,ei]])X(0,E,C,C+U,rt,tt);X(-.38,E+.38,Te-.1,Te,-.38,ei,-.29),L([0,0,Te-.096],[E,0,Te-.096],[E+.29,-.29,Te-.096],[-.29,-.29,Te-.096],ei)}c((S,E,F)=>[S,E,F],We,cn,cn),c((S,E,F)=>[We-E,S,F],ho,[1.84,5.92],[5.92]);let l=Array.from({length:5},(S,E)=>(E+.5)*We/5);c((S,E,F)=>[We-S,ho-E,F],We,l,l),c((S,E,F)=>[E,ho-S,F],ho,[2.22,5.94,9.62],[]);let h=5.17,u=9.96,d=[-.38,-.38,Te],f=[We+.38,-.38,Te],p=[We+.38,ho+.38,Te],m=[-.38,ho+.38,Te],b=[h,ho/2,u],v=[We-h,ho/2,u];s(d,f,v,b,jr),i(f,p,v,jr),s(p,m,b,v,jr),i(m,d,b,jr);let x=cn.at(-1);for(let S of[-1,1]){let E=x+1.11*S;s([x,-1.34,3.21],[E,-1.34,2.86],[E,0,2.86],[x,0,3.21],jr),s([x,-1.34,3.21],[E,-1.34,2.86],[E,-1.34,2.79],[x,-1.34,3.14],ti);for(let F of[E-.033,E+.033])s([F,-1.26,2.825],[F,0,2.825],[F,0,2.771],[F,-1.26,2.771],ti),s([F,-.99,2.799],[F,0,2.14],[F,0,2.06],[F,-.99,2.719],ti)}for(let S of[.108,We-.108])for(let E=0;E<6;E++){let F=(D,L)=>[S+.067*Math.cos(D*Math.PI/3),-.199+.067*Math.sin(D*Math.PI/3),L];s(F(E,.157),F(E+1,.157),F(E+1,Te),F(E,Te),H1)}if(t)for(let S of[.85,4.13,7.16,9.44,12.06,15.26]){let E=(F,D,L)=>[S+L*Math.cos(F*Math.PI/4),-.8+L*Math.sin(F*Math.PI/4),D];for(let F=0;F<8;F++)s(E(F,-.13,.19),E(F+1,-.13,.19),E(F+1,.77,.28),E(F,.77,.28),[125,86,62,14]),i(E(F,.77,.28),E(F+1,.77,.28),[S,-.8,.77],an);for(let F=0;F<31;F++){let D=F*2.4+S,L=.12+.32*Math.sin(D*2.27)**2,N=1.77-L+.21*Math.sin(S+F*4.71),X=(O,W)=>[S+O*L*Math.cos(D)+W*Math.sin(D),-.8+O*L*Math.sin(D)-W*Math.cos(D),.75+O*(N-.75)],J=F%3?[49,74,59,14]:[169,108,61,14];i(X(0,-.03),X(0,.03),X(1,0),J);for(let O of[-1,1])i(X(.13,0),X(.55,0),X(.82,O*.095),J)}}let M=new Float32Array(n),R=new Uint32Array(M.buffer);for(let S=3;S<R.length;S+=5)R[S]=n[S];return M}var Y1=`
vec3 parishFinish(vec3 rgb, vec3 p, vec3 n, vec3 v, int kind) {
  vec2 along=vec2(-.145,-.98943);
  vec2 across=vec2(.98943,-.145);
  bool longFace=abs(dot(n.xy,across))>abs(dot(n.xy,along));
  float x=dot(p.xy,longFace?along:across);
  float exposure=.68+.32*max(0.,dot(n,vec3(-.91,.09,.4)));
  if(kind==12) {
    vec2 st=vec2(x/.277,p.z/.081);
    vec2 footprint=max(fwidth(st),vec2(.002));
    st.x+=.5*mod(floor(st.y),2.);
    vec2 edge=.5-abs(fract(st)-.5);
    vec2 joint=1.-smoothstep(vec2(.006,.017),vec2(.025,.069)+footprint*.44,edge);
    float relief=1.-smoothstep(.41,1.13,footprint.y);
    float value=.918+.147*hash(floor(st))+.213*max(joint.x,joint.y);
    float wear=.96+.09*noiseAt(vec2(x*.84,p.z*1.7));
    rgb*=mix(1.,value,relief)*wear*(1.20+.89*exposure);
    rgb*=.75+.25*smoothstep(.04,.69,p.z);
    rgb*=1.-.18*smoothstep(6.6,7.66,p.z);
  }else if(kind==13) rgb*=1.60+1.15*exposure;
  else if(kind==14) rgb*=1.34+.42*exposure;
  else if(kind==15) rgb+=sky(reflect(-v,n))*.52;
  else if(kind==5) rgb=mix(rgb,rgb*vec3(.92,.815,.687),.72);
  else if(kind==2&&p.z>7.8){
    float u=x/.62,px=fwidth(u);
    float seam=1.-smoothstep(.008,.029+px*.5,abs(fract(u)-.5));
    rgb*=1.-.24*seam*(1.-smoothstep(.11,.42,px));
  }
  // A curtain of warm lights across the street front, stopping over the entrance.
  vec2 rel=p.xy-vec2(-4.42771,10.39903);
  float u=dot(rel,along),d=dot(rel,across);
  vec2 pixel=max(fwidth(vec2(u,p.z)),vec2(.0001));
  if(d<.23&&d>-.31&&u>.04&&u<19.27&&p.z>.29&&p.z<7.61&&
     (p.z>3.18||abs(u-17.52)>1.24)&&abs(dot(n.xy,across))>.63){
    float col=floor(u/.172);
    float phase=hash(vec2(col,.89));
    float z=(p.z+phase*.28)/(.168+.041*phase);
    vec2 bulb=vec2(col,floor(z));
    float power=hash(bulb+.391);
    float offset=.5+.21*sin(p.z*1.41+phase*25.)+.36*(phase-.5);
    vec2 q=vec2((fract(u/.172)-offset)*.172,(fract(z)-.5+.23*(power-.5))*.188);
    float width=max(pixel.x,pixel.y);
    float radius=.016+.01*power;
    float filterWidth=clamp(width,.004,.119);
    float fade=1.-smoothstep(.064,.196,width);
    float core=1.-smoothstep(max(.0,radius-.39*filterWidth),radius+.58*filterWidth,length(q));
    float glow=exp(-dot(q,q)*493.);
    float cable=1.-smoothstep(.0008,.003+.42*filterWidth,abs(q.x));
    rgb*=1.-.24*cable*fade;
    vec3 gold=vec3(1.,.616,.203);
    float lit=step(.16,power)*(.61+power*.69);
    rgb+=gold*(.114+.111*phase)*(.84+.16*fade);
    rgb+=fade*lit*(gold*.54*glow+vec3(1.23,1.04,.81)*core*min(1.,.041/width));
  }
  return rgb;
}
`;var oo=16271,ri="house-w336837167",Ma="Волков-Плаза";function K1(e){return/^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(e)}function Cr(){return xa(Ta(oo),205)}function Ta(e){let t=[],n=[67,72,78],o=[49,51,56],s=[118,112,104],i=[185,183,174],c=[132,138,139],l=[85,111,121,5],h=[149,139,113,15],u=[106,126,128,11],d=(v,x,M,R,S)=>{let[E,F,D,L=14]=S;for(let[N,X,J]of[v,x,M,M,R,v])t.push(N,X,J,E|F<<8|D<<16|64+L<<24,e)};function f(v,x,M,R,S,E,F,D=F){let L=[v,M,S],N=[x,M,S],X=[x,R,S],J=[v,R,S],O=[v,M,E],W=[x,M,E],V=[x,R,E],C=[v,R,E];d(L,N,W,O,F),d(N,X,V,W,F),d(X,J,C,V,F),d(J,L,O,C,F),d(O,W,V,C,D),d(L,J,X,N,o)}f(-32.8,19.86,-9.24,8.35,-.84,10.15,i,c),f(19.86,32.2,-2.36,8.35,-.84,9.78,n,c),f(-27,18,-7,7.85,10.15,12.76,n,c),f(-31.9,-22.3,-4.75,7.8,10.15,12.28,l,c),f(-33.05,32.4,8.36,8.85,-.8,.34,o),f(-24.4,-5.7,8.28,10.62,3.54,10.35,o,c);function p(v,x,M,R,S,E,F){let D=(x-v)/E;for(let L=0;L<E;L++){let N=v+L*D,X=N+D;d([X,M,R],[N,M,R],[N,M,S],[X,M,S],F),f(N-.034,N+.034,M-.04,M+.081,R,S,o)}for(let L of[R,S])f(v,x,M-.04,M+.106,L-.065,L+.065,o)}p(-32.86,32.24,8.49,.33,3.57,44,u),p(-32.86,-24.4,8.53,3.61,10.14,6,l),p(-23.99,-6.11,10.645,4.14,9.79,8,h),p(-5.69,32.25,8.52,3.63,9.76,25,l),p(-31.78,-22.46,7.84,10.2,12.23,7,l);for(let v of[2.67,6.85])f(-32.85,-24.42,8.5,8.62,v,v+.064,n),f(-5.65,32.25,8.5,8.62,v,v+.064,n);for(let v=0;v<=105;v++){let x=-32.7+v*.665;if(x>-24.5&&x<-5.58)continue;let M=x>-5.58&&x<18?3.55:.28,R=x<19.7?10.18:9.94,S=x>32.2?9.47:9.08;f(x-.036,x+.036,8.64,S,M,R,s)}f(32.16,37.04,-2.42,9.36,9.85,10.26,o,c),f(32.16,37.04,-2.49,-2.15,-.8,9.87,n),f(32.16,37.04,9.07,9.36,-.8,9.88,n),f(32.26,33.05,-2.12,9.02,-.8,9.85,l);for(let v=0;v<=7;v++){let x=-2.09+1.58*v;f(33.05,33.16,x-.044,x+.044,.1,9.85,s)}f(33.07,33.28,-2.15,9.04,2.7,2.92,o),f(33.21,33.28,1.71,5.25,.04,2.7,u);for(let v of[1.71,3.48,5.25])f(33.28,33.39,v-.058,v+.058,.02,2.7,o);for(let v of[3.26,3.7])f(33.39,33.46,v-.025,v+.025,.73,1.65,s);f(33.13,33.21,-2.15,9.04,6.72,6.81,n);for(let v of[3.65,9.87])f(-33.16,-32.8,-9.24,8.85,v,v+.26,o);f(-33.09,-32.84,-9.27,8.44,-.84,3.65,n),f(-33.04,-32.7,2.14,8.37,3.92,9.87,l);let m=new Float32Array(t),b=new Uint32Array(m.buffer);for(let v=3;v<m.length;v+=5)b[v]=t[v];return m}var Z1=`
vec3 plazaLight(vec3 tint,vec3 p,vec3 v,vec3 n,int kind,float c,float lit,bool dark){
  vec3 r=reflect(-v,n);
  float grazing=pow(max(0.,1.-abs(dot(n,v))),3.);
  vec3 base=tint*(.61+.62*c*lit);
  if(dark)base=tint*(.3+.16*max(0.,n.z));
  if(kind==14){
    if(december&&n.z>.8)base+=vec3(.22,.25,.29);
    return base+.085*grazing;
  }
  float u=abs(n.x)>.7?p.y:p.x;
  vec3 reflection=sky(r)*(.46+.54*grazing);
  float warmth=kind==15?1.:kind==11?.47:.19;
  float zone=.53+.47*hash(vec2(floor(u/3.6),floor(p.z/4.)));
  float band=exp(-abs(p.z-9.48)*4.)+.64*exp(-abs(p.z-3.18)*5.);
  float slats=1.-.24*smoothstep(.33,.51,abs(fract(u*.72)-.5));
  slats*=.71+.29*smoothstep(.0,.06,abs(p.z-6.64));
  vec3 inside=vec3(1.,.643,.302)*warmth*(.5+.54*zone+.43*band)*slats;
  if(dark)return reflection*(december?1.:.18)+inside*(1.-.48*grazing)+base*.42;
  // Approximate sky above the tree line, with slight pane-to-pane variation.
  float panel=hash(vec2(floor(u/1.49),step(3.62,p.z)));
  float horizon=.18+.06*noiseAt(vec2(u*.58,2.1))+.051*(panel-.5);
  float openSky=smoothstep(horizon-.064,horizon+.14,r.z);
  vec3 reflected=mix(vec3(.18,.255,.24),sky(r)*vec3(.69,.86,.97),openSky);
  reflected*=.91+.14*panel;
  return mix(base*.62+inside*.32,reflected,.56+.32*grazing);
}
`;var ka="green-vlas-new",Vr=[-409,162],Aa=[-415,162],Ea=[-477,165],J1={plots:[["paving",[[-391,110],[-379,110],[-378,129],[-391,129]]],["paving",[[-494,104],[-489,103],[-486,125],[-485,134],[-490,135]]],["lawn",[[-486,127],[-474,208],[-378,190],[-384,126],[-431,127],[-431,131],[-454,131],[-454,126]]],["paving",[[-398,156],[-382,156],[-380,177],[-398,176]]],["paving",Array.from({length:24},(e,t)=>[Vr[0]+7*Math.cos(t*Math.PI/12),Vr[1]+6*Math.sin(t*Math.PI/12)])],["paving",[[-458,124],[-384,124],[-383,129],[-429,130],[-430,135],[-456,135]]]],ways:[["paving",3.6,[[-486,167],Ea,[-448,164],Aa,Vr,[-394,166],[-378,166]]],["paving",2.8,[[-482,133],Ea,[-471,203],[-465,204],[-417,195],[-406,192],[-393,181],[-391,175]]],["paving",2.8,[[-475,210],[-471,203],Aa]],["paving",2.6,[[-471,203],[-434,186],[-398,171]]],["paving",2.8,[[-482,133],[-448,149],Aa]],["paving",2.6,[Ea,[-435,134]]],["paving",2.7,[[-462,129],[-422,142],[-399,151],[-387,158]]],["paving",2.6,[[-444,134],[-417,157],Vr]],["paving",3.1,[Vr,[-402,147],[-397,128]]],["paving",2.6,[[-383,130],[-394,145],[-394,156]]],["paving",2.7,[[-486,133],[-482,133],[-462,129],[-449,134],[-435,134],[-422,130],[-397,128],[-380,127]]],["paving",2.6,[[-398,170],[-384,188]]]]};function Ru(e,t){for(let[,n,o]of J1.ways)for(let s=1;s<o.length;s++){let[i,c]=o[s-1],l=o[s][0]-i,h=o[s][1]-c,u=Math.min(1,Math.max(0,((e-i)*l+(t-c)*h)/(l*l+h*h)));if(Math.hypot(e-i-l*u,t-c-h*u)<n/2+.68)return!1}return(e+409)**2+(t-162)**2>65&&!(e>=-399&&t>155&&t<177)}var Su=[[-469,174],[-461,172],[-450,169],[-437,169],[-425,169],[-465,193],[-455,193],[-443,193],[-432,191],[-420,188],[-411,187],[-398,182],[-387,185],[-469,182],[-458,183],[-447,180],[-437,179],[-426,176],[-414,176],[-405,176],[-481,145],[-469,145],[-463,151],[-453,155],[-441,158],[-428,159],[-461,137],[-451,139],[-440,140],[-429,140],[-418,137],[-409,136],[-400,134],[-392,134],[-433,151],[-422,150],[-412,148],[-405,141],[-389,145],[-387,151],[-474,157],[-464,159],[-456,160],[-445,146],[-401,153],[-422,181],[-385,179]].filter(([e,t])=>Ru(e,t));function Q1(e,t,n,o){if(e<2020||!t.includes(ka))return;let{plan:s,meta:i,groups:c}=n,l=[],h=[],u=new Map;function d(f,p){let m=c.find(x=>x.key===f);if(!m)return;let b=m.rows.filter(x=>o(x)[6]===ka);if(!b.length)return;let v=[];for(let[x,[M,R,S]]of p.entries()){let E=b[x%b.length],F=E;x>=b.length&&(F=i.count+l.push(E),v.push(F)),h.push({id:F,x:M,y:R,yaw:S,source:E})}v.length&&u.set(f,v)}d("garden-lime",Su),d("garden-spruce",[[-462,187],[-452,181],[-440,177]]),d("park-seat",[[-467,167.2,0],[-430,160.4,Math.PI],[-449,166.8,0],[-423,165,0],[-460,161.6,Math.PI]]),d("park-light",[[-470,162],[-434,166.1],[-453,161.7],[-433,159.7],[-406,169],[-449,137]]);for(let[f,p,m,b]of[[29838,"spruce",-477,140],[32975,"tilia",-396,134],[35146,"tilia",-402,167.5]])f<=i.count&&o(f)[0]===p&&h.push({id:f,source:f,x:m,y:b});return{count:i.count+l.length,publicId:f=>f>i.count?l[f-i.count-1]:f,plan:{...s,gardens:{...s.gardens,[ka]:J1}},groups:c.map(f=>u.has(f.key)?{...f,rows:f.rows.concat(u.get(f.key))}:f),apply(f,p){for(let{id:m,x:b,y:v,yaw:x,source:M}of h){let R=m*16;m!==M&&f.copyWithin(R,M*16,M*16+16),f[R]=b,f[R+1]=v,f[R+2]=p.level(b,v),x!==void 0?f[R+3]=x:m!==M&&(f[R+3]+=m*2.39996%(Math.PI*2))}}}}(()=>{let e=$0("yaroslavl");var t;function n(r){t=r}function o(r){let a=document.getElementById(r);if(!a)throw new Error(`Missing element ${r}`);return a}var s=r=>o(r),i=r=>o(r),c=r=>o(r),l=r=>o(r),h=document.documentElement,u=(r,a,g)=>Math.max(a,Math.min(r,g)),d=r=>r.toLocaleString("ru-RU",{maximumFractionDigits:1}),f=(r,a)=>r.setAttribute("aria-pressed",String(a)),p=(r,a)=>{r.setAttribute("aria-label",a),r.title=a},m=JSON.parse(o("edition").textContent??""),b=m.calendar,v=b.length-1;function x(r,a,g){let y=document.createElement(r);return a!==void 0&&(y.textContent=a),g&&(y.className=g),y}function M(r){let a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("aria-hidden","true");let g=document.createElementNS(a.namespaceURI,"use");return g.setAttribute("href",`#i-${r}`),a.append(g),a}function R(r,a,g){let y=x("a",a);y.href=g,y.target="_blank",y.rel="noopener noreferrer",r.append(y)}function S(r,a){r.replaceChildren();for(let g of new Set(a)){let[y,w]=m.sources[g];R(r,y,w)}}function E(r){let a=0;for(let g=1;g<b.length;g++)Math.abs(b[g]-r)<Math.abs(b[a]-r)&&(a=g);return a}function F(r,a){r.max=String(v),r.value=String(a),r.setAttribute("aria-valuetext",`${String(b[a])} год`),r.style.setProperty("--fill",`${100*a/v}%`)}function D(r,a){return`data:${a};base64,${o(`asset-${r}`).textContent}`}function L(r){if(!Object.hasOwn(m.assets,r))throw new Error("Unknown asset");return m.offline?D(r,r.endsWith(".webp")?"image/webp":r.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${m.path+r}?v=${m.assets[r].slice(0,16)}`}var N=r=>L(`model-${r}.webp`),X=1024*1024;function J(r){if(!r)throw new Error("Damaged or missing asset")}async function O(r,a,g,y){let w=r.getReader(),A=[],k=0;try{for(;;){g.throwIfAborted();let{value:z,done:P}=await w.read();if(P)break;if(k+=z.byteLength,k>a)throw new Ct("SIZE","integrity",{bytes:k});y?.(z.byteLength),A.push(z)}}finally{await w.cancel()}let T=new Uint8Array(k),I=0;for(let z of A)T.set(z,I),I+=z.byteLength;return T.buffer}async function W(r,a,g){a.throwIfAborted(),J(Object.hasOwn(m.assets,r));let y=8*X,w;if(m.offline){let T=o(`asset-${r}`).textContent;J(T&&T.length<=y*4/3),w=nn(T)}else{let T=await fetch(L(r),{signal:a});w=await O(js(T,r,m.assets[r]),y,a,g)}let A={asset:r,expectedVersion:m.assets[r].slice(0,16),bytes:w.byteLength,status:m.offline?void 0:200},k=await crypto.subtle.digest("SHA-256",w).catch(()=>{throw new Ct("CRYPTO","integrity",A)});if(Array.from(new Uint8Array(k),T=>T.toString(16).padStart(2,"0")).join("")!==m.assets[r])throw new Ct("HASH","integrity",A);if(a.throwIfAborted(),r.endsWith(".webp"))return w;try{let T=new Blob([w]).stream().pipeThrough(new DecompressionStream("gzip"));return await O(T,20*X,a)}catch(T){throw a.throwIfAborted(),Po(T,"GZIP_STREAM","unpack",A)}}async function V(r,a,g,y){g?.throwIfAborted();let w=new AbortController,A=()=>w.abort();g?.addEventListener("abort",A,{once:!0});let k=!1,T=0,I=V1(a&&!m.offline?r:"",()=>{k=!0,A()},z=>{T+=z,y?.(z)});try{if(a)return await W(r,w.signal,I.received);let z;if(m.offline)z=new Blob([nn(o(`asset-${r}`).textContent??"")]).stream();else{let P=await fetch(L(r),{signal:w.signal});if(!P.ok||!P.body)throw new Error("Unavailable resource");z=P.body}return await new Response(z.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(z){throw g?.throwIfAborted(),a?Po(z,k?"TIMEOUT":"FETCH","fetch",{asset:r,expectedVersion:m.assets[r]?.slice(0,16),bytes:T}):z}finally{I.close(),g?.removeEventListener("abort",A)}}function C(r,a){return V(r,!0,a)}function U(r,a,g){let y=r==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(r),w=!!(m.city&&y&&crypto.subtle);return V(r,w,a,g)}async function rt(r){let a=await U(r);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(a))}var tt,st;function ct(){return st||(st=rt("profiles.bin").then(r=>{if(r.objects.length!==m.count+1)throw new Error("Inconsistent index");for(let[a,g]of Object.entries(m.sites))if(r.objects[g.row]?.[0]!==a)throw new Error("Inconsistent object");for(let[a,g]of Object.entries(r.redirects))if(!r.objects[Number(a)]||!r.objects[g]||r.redirects[g])throw new Error("Inconsistent replacement");return tt=r,r}).catch(r=>{throw st=void 0,r})),st}function Q(r){let a=tt.objects[r];if(!a)throw new Error("Unknown object");return a}function ut(r){let a=Q(r)[7];return a?tt.groups[a]:[r]}function ft(r,a){let g=Q(r),y=tt.gaps[r];return g[1]<=a&&a<g[2]&&!(y&&y[0]<=a&&a<y[1])}function pt(r,a){if(!r)return;let g=b[a];return ut(tt.redirects[r]??r).find(y=>ft(y,g))}function xt(r,a){if(!m.city||m.count+r.length!==m.city.count)throw new Error("Unregistered city extension");if(tt.objects.length!==m.city.count+1){if(tt.objects.length!==m.count+1||Object.keys(a).some(g=>Object.hasOwn(tt.houses,g)))throw new Error("Conflicting city extension");tt={...tt,objects:tt.objects.concat(r),houses:{...tt.houses,...a}}}}function bt(r,a){let{count:g,size:y,parts:w}=na(r),A=Math.max(...y),k=new Float32Array(7*(g+6)),T=0;for(let{rgbm:I,points:z}of w)for(let P=0;P<z.length;P+=3){for(let _=0;_<3;_++)k[T++]=(z[P+_]/32767.5-1)*y[_]/A;for(let _=0;_<4;_++)k[T++]=(I>>>_*8&255)/255}for(let[I,z]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])k.set([I,z,-y[2]/A-.002,0,0,0,-1],T),T+=7;return{vertices:k,count:g,angle:a}}async function zt(r){if(Object.hasOwn(tt.houses,r)){let g=tt.houses[r][9],y=await rt(typeof g=="number"?`houses-${g}.bin`:g);if(!Object.hasOwn(y,r))throw new Error("Model missing from pack");return bt(nn(y[r]),-25)}let a=await U(`mesh-${r}.bin`);return bt(a,m.models[r].view)}function St(r){return[Math.sin(r.yaw),Math.cos(r.yaw),Math.sin(r.pitch),Math.cos(r.pitch)]}function Zt(r,a,g,y){let[w,A,k,T]=St(y),I=r.vertices,z=1/0,P=-1/0,_=-1/0,$=1/0;for(let q=0;q<r.count*7;q+=7){let Z=I[q],H=I[q+1],it=I[q+2],K=A*Z-w*H,ot=(w*Z+A*H)*k+it*T;z=Math.min(z,K),P=Math.max(P,K),_=Math.max(_,ot),$=Math.min($,ot)}let j=Math.min(.81*a/Math.max(.3,P-z),.78*g/Math.max(.38,_-$))*y.zoom;return[2*j/a,2*j/g,-(z+P)*j/a,-($+_)*j/g]}var gt=`#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec4 paint;
uniform vec4 basis;
uniform vec4 scale;
uniform bool shadowPass;
out vec3 local;
out vec3 projected;
out vec4 material;
const vec3 light=normalize(vec3(-.74,-.51,.92));
const vec3 lateral=normalize(vec3(.51,-.74,0.));
void main(){
 float right=position.x*basis.y-position.y*basis.x;
 float depth=position.x*basis.x+position.y*basis.y;
 local=vec3(right,depth,position.z);
 material=paint;
 projected=vec3(dot(lateral,local),dot(cross(light,lateral),local),-dot(light,local))*.52;
 vec2 plane=vec2(right,depth*basis.z+position.z*basis.w);
 gl_Position=shadowPass?vec4(projected,1.):vec4(plane*scale.xy+scale.zw,(depth*basis.w-position.z*basis.z)*.26,1.);
}`,ae=`#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 local;
in vec3 projected;
in vec4 material;
uniform vec4 basis;
uniform sampler2DShadow lightMap;
out vec4 finalColour;
void main(){
 vec3 n=normalize(cross(dFdx(local),dFdy(local)));
 vec3 eye=vec3(0.,-basis.w,basis.z);
 n=dot(n,eye)<0.?-n:n;
 vec3 light=normalize(vec3(-.74,-.51,.92));
 float diffuse=max(dot(n,light),0.);
 vec3 uv=projected*.5+.5;
 uv.z-=.0009+.0021*(1.-diffuse);
 float lit=0.;
 if(min(uv.x,uv.y)<.002||max(uv.x,uv.y)>.998||uv.z>=1.)lit=1.;
 else{
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     lit+=texture(lightMap,uv+vec3(float(i),float(j),0.)/1536.);
   }
   lit/=9.;
 }
 if(material.a<0.){
   finalColour=vec4(.265,.25,.19,.32*(1.-lit));
   return;
 }
 vec3 sky=mix(vec3(.31,.28,.21),vec3(.69,.78,.92),.5+.5*n.z);
 float shine=pow(max(0.,dot(n,normalize(eye+light))),mix(19.,44.,material.a));
 vec3 base=pow(material.rgb,vec3(2.2));
 vec3 colour=base*(sky*.83+vec3(1.13,.99,.8)*lit*diffuse)+
             (vec3(.04)+base*material.a)*lit*shine;
 colour*=.94+.08*local.z;
 finalColour=vec4(pow(max(colour,vec3(0.)),vec3(1./2.2)),1.);
}`;function no(r,a){function g(P){let _=a.createProgram();if(!_)throw new Error("Program");for(let[$,j]of[[a.VERTEX_SHADER,gt],[a.FRAGMENT_SHADER,P]]){let q=a.createShader($);if(!q)throw new Error("Shader");if(a.shaderSource(q,j),a.compileShader(q),!a.getShaderParameter(q,a.COMPILE_STATUS))throw new Error(a.getShaderInfoLog(q)??"Shader");a.attachShader(_,q),a.deleteShader(q)}if(a.linkProgram(_),!a.getProgramParameter(_,a.LINK_STATUS))throw new Error("Could not link shaders");return{prog:_,basis:a.getUniformLocation(_,"basis"),scale:a.getUniformLocation(_,"scale"),pass:a.getUniformLocation(_,"shadowPass")}}let y=g(`#version 300 es
precision highp float;
void main(){}`),w=g(ae),A=a.createFramebuffer(),k=a.createTexture(),T=a.createBuffer();if(!A||!k||!T)throw new Error("Graphics allocation");let I=Math.min(1536,a.getParameter(a.MAX_TEXTURE_SIZE));a.bindTexture(a.TEXTURE_2D,k),a.texImage2D(a.TEXTURE_2D,0,a.DEPTH_COMPONENT24,I,I,0,a.DEPTH_COMPONENT,a.UNSIGNED_INT,null);for(let P of[a.TEXTURE_MAG_FILTER,a.TEXTURE_MIN_FILTER])a.texParameteri(a.TEXTURE_2D,P,a.LINEAR);for(let P of[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T])a.texParameteri(a.TEXTURE_2D,P,a.CLAMP_TO_EDGE);if(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_COMPARE_FUNC,a.LEQUAL),a.bindFramebuffer(a.FRAMEBUFFER,A),a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,k,0),a.drawBuffers([a.NONE]),a.readBuffer(a.NONE),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");a.bindFramebuffer(a.FRAMEBUFFER,null),a.enable(a.DEPTH_TEST),a.bindBuffer(a.ARRAY_BUFFER,T);for(let[P,_,$]of[[0,3,0],[1,4,12]])a.enableVertexAttribArray(P),a.vertexAttribPointer(P,_,a.FLOAT,!1,28,$);let z;return{kind:"webgl2",upload(P){z=P,a.bufferData(a.ARRAY_BUFFER,P.vertices,a.STATIC_DRAW)},render(P){let{width:_,height:$}=r,j=St(P);a.bindTexture(a.TEXTURE_2D,null),a.useProgram(y.prog),a.uniform1i(y.pass,1),a.uniform4fv(y.basis,j),a.bindFramebuffer(a.FRAMEBUFFER,A),a.viewport(0,0,I,I),a.clear(a.DEPTH_BUFFER_BIT),a.drawArrays(a.TRIANGLES,0,z.count),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindTexture(a.TEXTURE_2D,k),a.useProgram(w.prog),a.uniform1i(w.pass,0),a.uniform4fv(w.basis,j),a.uniform4fv(w.scale,Zt(z,_,$,P)),a.viewport(0,0,_,$),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT);let q=P.pitch>0?z.count+6:z.count;a.drawArrays(a.TRIANGLES,0,q)}}}function oe(r){let a=r.getContext("2d");if(!a)throw new Error("Missing renderer");let g,y;return{kind:"canvas2d",upload(w){g=w,y=new Float32Array(3*w.count)},render(w){let[A,k,T,I]=St(w),{width:z,height:P}=r,_=a.createImageData(z,P),$=new Float32Array(z*P).fill(1/0),[j,q,Z,H]=Zt(g,z,P,w),it=g.vertices,K=y;for(let ot=0,et=0;ot<g.count*7;ot+=7,et+=3){let at=A*it[ot]+k*it[ot+1];K[et]=(1+Z+j*(k*it[ot]-A*it[ot+1]))*.5*z,K[et+1]=(1-H-q*(T*at+I*it[ot+2]))*.5*P,K[et+2]=I*at-T*it[ot+2]}for(let ot=0,et=3;ot<K.length;ot+=9,et+=21){let at=K[ot],lt=K[ot+1],Tt=K[ot+2],wt=K[ot+3]-at,re=K[ot+4]-lt,Vt=K[ot+5]-Tt,Y=K[ot+6]-at,ht=K[ot+7]-lt,yt=K[ot+8]-Tt,Et=wt*ht-re*Y;if(Math.abs(Et)<.01)continue;let Ft=Math.max(0,Math.floor(Math.min(at,K[ot+3],K[ot+6]))),kt=Math.min(z-1,Math.ceil(Math.max(at,K[ot+3],K[ot+6]))),Nt=Math.max(0,Math.floor(Math.min(lt,K[ot+4],K[ot+7]))),Ut=Math.min(P-1,Math.ceil(Math.max(lt,K[ot+4],K[ot+7]))),ce=(Vt*ht-re*yt)/Et*j*z/2,so=(wt*yt-Vt*Y)/Et*q*P/2,pn=255*(.66+.48*Math.max(0,(.59*ce+.61*so+.53)/Math.sqrt(ce*ce+so*so+1))),cs=it[et]*pn,Co=it[et+1]*pn,Vo=it[et+2]*pn;for(let go=Nt;go<=Ut;go++)for(let Bo=Ft;Bo<=kt;Bo++){let Rc=Bo+.5-at,Sc=go+.5-lt,ls=(Rc*ht-Sc*Y)/Et;if(ls<0||ls>1)continue;let Ri=(wt*Sc-re*Rc)/Et;if(Ri<0||Ri+ls>1)continue;let mn=z*go+Bo,Pc=Tt+Vt*ls+yt*Ri;$[mn]<=Pc||($[mn]=Pc,_.data[4*mn]=cs,_.data[4*mn+1]=Co,_.data[4*mn+2]=Vo,_.data[4*mn+3]=255)}}a.putImageData(_,0,0)}}}var he=class{surface=o("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=o("viewer");spin=o("spin");preview=c("still");chooser=o("viewer-choice");constructor(){s("closer").onclick=()=>this.scale(1.17),s("farther").onclick=()=>this.scale(1/1.17),s("initial").onclick=()=>this.reset(),s("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},s("district").onclick=()=>this.show(!0),s("places").onclick=()=>this.show(!0),o("place-note").textContent=m.places.caption,s("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(o("model-area")),this.bind()}bind(){let r=this.surface;r.onpointerdown=a=>{a.button===0&&(r.setPointerCapture(a.pointerId),this.pointers.set(a.pointerId,{x:a.clientX,y:a.clientY}))},r.onpointermove=a=>{let g=this.pointers.get(a.pointerId);if(!g)return;let y={x:a.clientX,y:a.clientY};if(this.pointers.size===1)this.view.yaw+=(y.x-g.x)*.011,this.view.pitch=u(this.view.pitch+(y.y-g.y)*.009,-.18,1.53),this.requestDraw();else{let w=[...this.pointers.values()].find(A=>A!==g);w&&this.scale(Math.hypot(y.x-w.x,y.y-w.y)/Math.max(1,Math.hypot(g.x-w.x,g.y-w.y)))}this.pointers.set(a.pointerId,y)},r.onpointercancel=r.onpointerup=r.onlostpointercapture=a=>{this.pointers.delete(a.pointerId)},r.onwheel=a=>{a.preventDefault(),this.scale(Math.exp(-u(a.deltaY,-150,150)*.002))},r.onkeydown=a=>{if(a.key==="ArrowLeft")this.view.yaw-=.22;else if(a.key==="ArrowRight")this.view.yaw+=.22;else if(a.key==="ArrowDown")this.view.pitch=u(this.view.pitch+.14,-.18,1.53);else if(a.key==="ArrowUp")this.view.pitch=u(this.view.pitch-.14,-.18,1.53);else if(a.key==="+"||a.key==="=")this.scale(1.17);else if(a.key==="-")this.scale(1/1.17);else if(a.key==="Home")this.reset();else return;a.preventDefault(),this.requestDraw()},r.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let r=this.surface.cloneNode(!1);this.surface.replaceWith(r),this.surface=r,this.bind(),this.engine=oe(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let r=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(r)try{this.engine=no(this.surface,r)}catch{this.fallback()}else this.engine=oe(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(r){this.view.zoom=u(this.view.zoom*r,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let r=this.surface,a=this.engine.kind==="webgl2"?28e5:134e4,g=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(a/(r.clientWidth*r.clientHeight))),y=Math.round(r.clientWidth*g),w=Math.round(r.clientHeight*g);r.width!==y&&(r.width=y),r.height!==w&&(r.height=w),this.engine.render(this.view),r.dataset.angle=this.view.yaw.toFixed(5),r.dataset.zoom=this.view.zoom.toFixed(3)}))}show(r){this.contextView=r;let a=r||!this.mesh;this.surface.hidden=a,o("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",a),this.preview.hidden=!a;let g=r&&m.places.entries.includes(this.key);this.container.classList.toggle("places",g),o("place-note").hidden=!g,g?(this.preview.src=L("landmarks.webp"),this.preview.alt=m.places.alt,this.spin.textContent=""):r?(this.preview.src=L(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(m.districts[this.key])} год`):(a&&(this.preview.alt="Модель на нейтральном фоне",m.models[this.key]?this.preview.src=N(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),f(s("district"),r&&!g),f(s("places"),g),f(s("rotate"),!r)}failed=!1;async set(r,a,g){this.study=a,this.row=g;let y=++this.revision;this.key=r,this.mesh=void 0;let w=Object.hasOwn(m.districts,r),A=m.places.entries.includes(r);this.failed=!1,s("district").hidden=!w,s("places").hidden=!A,this.chooser.hidden=!w&&!A,this.preview.onerror=()=>{y===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(w&&this.contextView&&!this.container.classList.contains("places"));try{let k=a?a(r,g):await zt(r);if(this.revision!==y)return;this.init().upload(k),this.mesh=k,this.surface.dataset.key=r,this.reset(),this.show(this.contextView)}catch{this.revision===y&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(r){this.container.classList.toggle("wide",r);for(let a of l("story").querySelectorAll(".top, .story-track, .locator, #story-text"))a.inert=r;p(s("screen"),r?"Свернуть модель":"Развернуть модель"),s("screen").replaceChildren(M(r?"close":"expand")),r&&s("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Xt=0,Wt=-1,ro=0,Br=0,ln="",fn=new he,Le=l("story"),zo=i("history"),zn=0;function Ra(r){let a=b.findIndex(y=>y>=r[1]&&y<r[2]),g=a;if(a>=0)for(;g<v&&b[g+1]<r[2];)g++;return[a,g]}function si(r,a){let[g,y]=Ra(r);return g<0?a:u(a,g,y)}function ii(){let r=Da();if(ln)r.set("object",ln);else if(Xt){let a=Q(Xt)[0];r.set("object",m.sites[a]?a:String(Xt)),r.set("year",String(b[Wt]))}return r}function Sa(r){let a=o("related"),g=o("related-links");a.hidden=r.length===0,g.replaceChildren();for(let y of r){let w=x("button",m.models[y].name);w.dataset.target=y,w.append(M("right")),w.onclick=()=>{Pa(y)},g.append(w)}}function Pa(r,a=At[Pt]){return Object.hasOwn(m.essays,r)?Ia(r):_n(m.sites[r].row,a,!0)}function Fa(){l("directory").open&&l("directory").close(),o("share-state").replaceChildren(),s("share").hidden=m.offline,p(s("share"),"Скопировать ссылку"),un("story"),o("notes").scrollTop=0,o("story-body").scrollTop=0}async function Ia(r){let a=m.essays[r],g=Dn();t?.stop();try{if(await ct(),Do!==g)return;++ro,clearTimeout(zn),Xt=0,Br=0,Wt=-1,ln=r,Le.classList.add("essay"),o("order-action").hidden=!0,s("city-focus").hidden=!0,o("story-type").textContent=a.category,o("story-title").textContent=m.models[r].name,o("duration").textContent="Иллюстрация вне карты",o("fact").textContent=a.lead,o("dimensions").textContent="",o("approximation").textContent=a.note,o("phases").hidden=!0,o("phases").replaceChildren();let y=o("essay-text");y.replaceChildren(),y.hidden=!1;for(let[w,A]of a.sections)y.append(x("h3",w),x("p",A));Sa(a.related),o("accuracy").open=!0,S(o("references"),[...a.sections.flatMap(([,,w])=>w),...m.places.entries.includes(r)?m.places.references:[]]),Fa(),Lo(ii()),fn.set(r)}catch{if(Do!==g)return;l("directory").open?o("count").textContent=hn:_a(hn)}}function Nr(r,a){if(b[a]>=2020&&r===oo&&Q(r)[0]===ri)return Cr;if(b[a]>=2020&&r===uo&&Q(r)[0]===ni)return oi;if(b[a]<2026&&Pe.has(Q(r)[0]))return n0}function za(r,a){ln="",s("city-focus").hidden=!m.city,Le.classList.remove("essay"),o("essay-text").hidden=!0,o("essay-text").replaceChildren();let g=Q(r),y=g[0],w=m.models[y],[A,k,T]=il(g),I=Nr(r,a),z=I===oi,P=m.sites[y]?"Архитектура и памятники":g[6]==="survey"?"По контуру карты":m.landscape[g[6]]?.[2]??ci[g[6]][0];o("story-type").textContent=`${P} · № ${r}`,o("story-title").textContent=z?va:I===Cr?Ma:qn(g),Sa(m.related[y]??[]),o("fact").textContent=A,o("approximation").textContent=k,o("duration").textContent=`В модели ${Ca(g)}`,o("dimensions").textContent=w?`Габариты модели ${w.size.map(d).join(" × ")} м.`:"";let _=o("references");if(S(_,T),g[8]){let K={n:"node",r:"relation",w:"way"}[g[8][0]];K&&R(_,`Место на OpenStreetMap · ${g[8]}`,`https://www.openstreetmap.org/${K}/${g[8].slice(1)}`)}z&&(o("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",o("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.",R(_,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),R(_,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/")),I===Cr&&(o("fact").textContent="Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.",o("approximation").textContent="Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.",o("duration").textContent="Современный облик в атласе с 2020 года.",R(_,"Архитектурное бюро ДК · фотографии и план","https://www.dainov-dk.ru/ru/projects/39"));let $=o("phases");$.replaceChildren();let j=ut(r);if($.hidden=j.length<2,!$.hidden)for(let K of j){let ot=Q(K),et=x("button",String(ot[1]));p(et,`${qn(ot)} · ${ot[1]}`),f(et,r===K),et.onclick=()=>{_n(K,E(ot[1]),!0)},$.append(et)}let q=s("first"),Z=s("last"),[H,it]=Ra(g);q.hidden=H<0,Z.hidden=it<0||it===H,q.hidden||(q.textContent=`Первый · ${b[H]}`),Z.hidden||(Z.textContent=`Последний · ${b[it]}`),q.onclick=()=>{_o(H)},Z.onclick=()=>{_o(it)},Br=r,fn.set(y,Nr(r,a),r)}function ai(r){F(zo,r),s("prior").disabled=r<=0,s("following").disabled=r>=v}async function _o(r,a=Xt){if(!a||!Le.open)return;clearTimeout(zn);let g=++ro,y=u(r,0,v),w=b[y];ai(y),o("order-action").hidden=!0;let A=pt(a,y),k=A??a;s("city-focus").disabled=!0,o("visibility").textContent=`Карта ${w} года…`;try{let T=await t.inspect(k,y);if(g!==ro||!Le.open)return;if(!T)throw new Error("Cannot display this date");s("city-focus").disabled=!1;let I=si(Q(k),y);if(o("city-focus-label").textContent=I===y?"Показать на 3D-карте":`Показать на 3D-карте · ${b[I]} год`,(Br!==k||fn.study!==Nr(k,y))&&za(k,y),o("order-action").hidden=!A||!C1(m,tt,k),Xt=k,Wt=y,p(s("share"),"Скопировать ссылку"),o("share-state").textContent="",Lo(ii()),A)o("visibility").textContent=`${w} год · объект на 3D-карте`;else{let z=ut(k),P=w<Q(z[0])[1],_=w>=Q(z[z.length-1])[2];o("visibility").textContent=P?`В ${w} году объекта ещё нет.`:_?`В ${w} году этого объекта уже нет.`:`В ${w} году на этом месте перерыв между постройками.`}}catch{if(g!==ro)return;o("visibility").textContent=hn,Wt>=0&&ai(Wt),s("city-focus").disabled=Wt<0}}async function _n(r,a,g=!1){let y=Dn();t?.stop();try{if(await ct(),Do!==y)return;r=tt.redirects[r]??r;let w=Q(r),A=a;if(A<0&&(A=At[Pt]),g&&(A=si(w,A)),Do!==y)return;(!Le.open||ln)&&(Xt=r,Wt=A,za(r,A)),Fa(),await _o(A,r)}catch{if(Do!==y)return;l("directory").open?o("count").textContent=hn:_a(hn)}}function el(r){s("city-focus").onclick=()=>{if(!Xt||Wt<0)return;let a=Xt,g=si(Q(a),Wt);Le.addEventListener("close",()=>r(a,g),{once:!0}),Le.close()},Le.addEventListener("cancel",a=>{fn.expanded()&&(a.preventDefault(),fn.expand(!1))}),Le.addEventListener("close",()=>{Le.open||(t?.stop(),ro++,Dn(),clearTimeout(zn),fn.close(),ln="",Le.classList.remove("essay"),Xt=0,Br=0,Wt=-1,Lo())}),zo.oninput=()=>{let a=zo.valueAsNumber;ro++,t?.stop(),s("city-focus").disabled=!0,ai(a),o("visibility").textContent=`Год ${b[a]}`,clearTimeout(zn),zn=window.setTimeout(()=>{_o(a)},90)},zo.onchange=()=>{_o(zo.valueAsNumber)},s("prior").onclick=()=>{_o(zo.valueAsNumber-1)},s("following").onclick=()=>{_o(zo.valueAsNumber+1)},s("share").onclick=async()=>{let a=ro,g=ii(),y=location.origin+location.pathname+"#"+g.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(y),a!==ro)return;o("share-state").textContent="Ссылка на этот объект скопирована.",p(s("share"),"Ссылка скопирована")}catch{if(a!==ro)return;let w=o("share-state"),A=x("input");A.value=y,A.readOnly=!0,A.setAttribute("aria-label","Ссылка на объект"),w.replaceChildren(A),A.focus(),A.select()}}}var At={a:0,b:v},Pt="b",Do=0;function Dn(){return++Do}function Ln(r,a,g){b.includes(r)&&b.includes(a)&&(At.a=E(r),At.b=E(a)),Pt=g}var hn="Не удалось загрузить данные. Попробуйте ещё раз.";function un(r){t?.stop(),Do++;let a=l(r);a.open||a.showModal()}function _a(r){Ee(r)}function Da(){let r=b[At.a],a=b[At.b],g=new URLSearchParams;return g.set("compare",`${r},${a}`),Pt==="a"&&g.set("active","a"),t?.save(g),g}function Lo(r=Da()){let a=`#${r.toString().replaceAll("%2C",",")}`;!m.offline&&location.hash!==a&&history.replaceState(null,"",a)}function La(r){let a=m.timeline[0];for(let g of m.timeline){if(g[0]>r)break;a=g}return a}function qa(r){return t.choose(u(r,0,v))}function ja(){o("dates-side").textContent=`3D-карта · ${b[At[Pt]]}`;let r=i("jump");r.value=String(b[At[Pt]]),o("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let a=o("event-list");a.replaceChildren();let g;for(let[y,w]of m.timeline){let A=x("button");A.append(x("b",String(y)),x("span",w)),A.onclick=()=>{l("events").close(),qa(E(y))},y<=b[At[Pt]]&&(g=A),a.append(A)}g?.setAttribute("aria-current","true"),un("events"),o("events").querySelector(".dialog-body")?.scrollTo(0,0)}function ol(){i("jump").oninput=()=>{let r=i("jump").valueAsNumber;o("nearest").textContent=Number.isFinite(r)&&r>=1010&&r<=2026?`Откроется карта ${b[E(r)]} года.`:"Выберите год с 1010 по 2026."},o("go").onsubmit=r=>{r.preventDefault();let a=E(i("jump").valueAsNumber);l("events").close(),qa(a)}}var ci={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},qn=r=>tt.houses[r[0]]?.[0]??(r[6]==="lyceum"?"Демидовский лицей":m.models[r[0]]?.name??"Объект"),Ca=r=>r[2]>2026?`с ${r[1]} года`:`${r[1]}–${r[2]-1}`,li=r=>r.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),nl=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),Va={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},rl={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function sl(){let r=new Map;return tt.objects.forEach((a,g)=>{!a||!Object.hasOwn(m.landscape,a[6])||(r.has(a[6])||r.set(a[6],[]),r.get(a[6]).push(g))}),r}function il(r){let a=r[0],g=tt.houses[a],y=m.landscape[r[6]];if(y)return[y[2],y[3],y[4]];if(m.stories[a])return m.stories[a];if(g){let[,T,I,z,P,_,$,j,q]=g,Z={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(P?j==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+I+($?" по данным карты":" по оценке")+". Высота стен "+d(T)+" м"+(_?" по данным карты":" по расчёту")+". Крыша "+(Z[z]??z)+(q?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",j]]}let[,w,A]=ci[r[6]],k=r[6]==="tree"||r[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[w,k,A]}var Ur="sites",Or=36,fi=0,Ba=new Map;function al(r,a){let g=Ba.get(r);if(g)return g;let y=li([qn(a),a[0],a[8],ci[a[6]]?.[0],m.landscape[a[6]]?.[2],Va[a[0]],rl[a[7]]].join(" "));return Ba.set(r,y),y}function Na(r,a,g,y){let w=x("button",void 0,"item");if(m.models[r]){let k=x("img");k.alt="",k.width=132,k.height=88,k.loading="lazy",k.src=N(r),w.append(k)}else w.append(x("span",`№ ${y}`,"overline"));let A=x("span",a,"name");return A.append(x("small",g)),w.append(A,M("right")),w}function cl(r,a){if(typeof r=="string"){let k=Na(r,m.models[r].name,m.essays[r].category);return k.dataset.essay=r,k.onclick=()=>{Pa(r)},k}let g=Q(r),y=Nr(r,a),w=y===oi?va:y===Cr?Ma:qn(g),A=Na(g[0],w,`${Ca(g)} · № ${r}`,r);return A.dataset.row=String(r),A.onclick=()=>{_n(r,a,!0)},A}async function $r(r=!0){let a=++fi,g=At[Pt],y=Ur,w=o("rows"),A=o("count");s("more").hidden=!0,r&&(Or=36,o("matches").scrollTop=0,w.replaceChildren());for(let k of document.querySelectorAll("[data-filter]"))f(k,k.dataset.filter===Ur);A.textContent="Открываем каталог…";try{await ct();let k=tt;if(a!==fi||!l("directory").open)return;let T=li(i("search").value),I=T&&/^\d+$/.test(T)?Number(T):0,z=T.split(" ").filter(Boolean).map(et=>nl.get(et)??et),P=et=>z.every(at=>et.includes(at)),_=[],$=b[g]<2020?null:W1(T)&&k.objects[uo]?.[0]===ni?uo:K1(T)&&k.objects[oo]?.[0]===ri?oo:null,j=et=>{if(k.redirects[et]){if(!I)return;et=k.redirects[et]}let at=k.objects[et];if(at&&!(y==="frame"&&!ft(et,b[g]))&&!(I&&et!==(k.redirects[I]??I))){if(!I&&z.length){let lt=al(et,at);if(!P(lt)&&et!==$)return}_.push(et)}},q=z.length>0&&!I,Z=(et,at)=>Q(et)[1]-Q(at)[1];if(y==="sites"&&!I){for(let{row:et}of Object.values(m.sites))j(et);if($&&j($),z.length){let et=new Set;for(let[at,lt]of sl())for(let Tt of lt){let wt=at+"/"+Q(Tt)[0];et.has(wt)||(et.add(wt),j(Tt))}}q&&_.sort(Z)}else if(I)j(I);else{for(let at=1;at<k.objects.length;at++)j(at);let et=at=>{let lt=Q(at);return m.sites[lt[0]]?0:lt[6]==="survey"?1:lt[6]==="grove"?3:2};_.sort((at,lt)=>{let Tt=et(at);return Tt-et(lt)||(q&&Tt===0?Z(at,lt):0)})}let H=y==="frame"||I?[]:Object.keys(m.essays).filter(et=>P(li([m.models[et].name,m.essays[et].category,Va[et]].join(" ")))),it=q&&y==="sites"?[..._,...H]:[...H,..._],K=it.length;A.textContent=K?`Найдено ${d(K)}${y==="frame"&&g>=0?` · ${b[g]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let ot=document.createDocumentFragment();for(let et of it.slice(0,Or))ot.append(cl(et,g));w.replaceChildren(ot),s("more").hidden=K<=Or}catch{a===fi&&(A.textContent=hn)}}function Ua(r=""){Ur="sites";let a=i("search");a.value=r,un("directory"),$r()}function ll(){s("locate").onclick=()=>Ua(),i("search").oninput=()=>{$r()},s("more").onclick=()=>{Or+=36,$r(!1)};for(let r of document.querySelectorAll("[data-filter]"))r.onclick=()=>{Ur=r.dataset.filter??"sites",$r()}}var hi=["map","walk","run","fly"],Oa=hi.slice(1),$a=6,Ga=1500;function ne(r){return r.mode==="walk"||r.mode==="run"}function Ha(r,a=!1){return r.mode==="run"||a?5:2.9}var jn={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function ui(r,a){return{...jn,tilt:r<a*.8?47:jn.tilt}}var Cn=Math.PI/180,Gr=r=>Math.sin(Cn*r),Hr=r=>Math.cos(Cn*r);function Vn(r,a){let[g,y]=a.origin,[w,A]=a.grid;return r.x=u(r.x,g+6,g+(w-1)*a.cell-6),r.y=u(r.y,y+6,y+(A-1)*a.cell-6),r.heading=(r.heading%360+540)%360-180,r.tilt=u(r.tilt,r.mode==="map"?12:-77,ne(r)?74:90),r.distance=r.mode==="fly"?u(r.distance,$a,Ga):u(r.distance,18,7200),r}function di(r,a,g=jn){let y=r?.split(",");if(!y||y.length!==6||!y.every(_=>/^-?\d{1,5}(\.\d{1,4})?$/.test(_)))return{...g};let[w,A,k,T,I,z]=y.map(Number),P=hi[z];return P?Vn({x:w,y:A,distance:k,heading:T,tilt:I,mode:P},a):{...g}}function Xr(r){return[r.x,r.y,r.distance,r.heading,r.tilt,hi.indexOf(r.mode)].map(a=>Math.round(a*100)/100).join(",")}function Wr(r,a,g){let y=Gr(r.heading),w=Hr(r.heading),A=Gr(r.tilt),k=Hr(r.tilt),T=[y*k,w*k,-A],I=[w,-y,0],z=[y*A,w*A,k],P=r.mode==="map",_=P?r.distance:0,$=r.x-_*T[0],j=r.y-_*T[1],q=ne(r)&&r.tier==="deck"?Math.max(Dt.top,a.level(r.x,r.y)):Math.max(0,a.level(r.x,r.y)),Z=P?Math.max(q+Math.min(11,_*.09)+_*A,a.level($,j)+2):q+(ne(r)?1.72:r.distance),H=(P?.41:.57)*Math.max(1,Math.min(1.7,.87/g));return{eye:[$,j,Z],right:I,up:z,forward:T,horizontal:H*g,vertical:H,near:P?Math.max(.35,_*.005):.14,far:15e3}}function fl(r,a,g,y){let w=a-r.eye[0],A=g-r.eye[1],k=y-r.eye[2],T=z=>z[0]*w+z[1]*A+z[2]*k,I=T(r.forward);return{x:.5+T(r.right)/(2*I*r.horizontal),y:.5-T(r.up)/(2*I*r.vertical),depth:I}}function pi(r,a,g,y){let w=(g*2-1)*r.horizontal,A=(1-y*2)*r.vertical,k=r.forward.map((_,$)=>_+w*r.right[$]+A*r.up[$]);if(k[2]>-.1)return;let[T,I,z]=r.eye,P=-z/k[2];for(let _=0;_<4;_++)P=(Math.max(0,a.level(T+P*k[0],I+P*k[1]))-z)/k[2];if(!(P<=0||P>r.far))return{x:T+P*k[0],y:I+P*k[1]}}function qo(r,a,g){let y=Gr(r.heading),w=Hr(r.heading);r.x+=a*w+g*y,r.y+=g*w-a*y}function hl(r,a,g,y,w=.5,A=.5){let k=pi(Wr(r,a,g),a,w,A);r.distance=u(r.distance*y,18,7200);let T=pi(Wr(r,a,g),a,w,A);k&&T&&(r.x+=k.x-T.x,r.y+=k.y-T.y)}var mi=new TextDecoder("utf-8",{fatal:!0});function Mt(r){if(!r)throw new Error("Повреждены данные 3D-карты")}function ul(r,a){let g=new DataView(a).getUint32(0,!0);Mt(g%4===0&&g+4+4*r.count*(13+r.eras.length)===a.byteLength);let y=JSON.parse(mi.decode(new Uint8Array(a,4,g))),w=new Float32Array(a,4+g);Mt(y.format===r.format&&w.every(Number.isFinite)&&y.binding.length===3&&y.binding[0]===m.world&&y.binding[1]===m.catalogue&&y.binding[2]===m.assets["profiles.bin"]&&y.dates.length===b.length&&y.extra.length+m.count===r.count&&Object.keys(y.houses).length+m.blocks===r.blocks);for(let[k,T,I,z,P]of y.dates){Mt(r.eras.includes(k)&&r.seasons.includes(T)&&r.seasons.includes(I)&&Number.isFinite(z)&&z>=0&&z<=1&&P.length<100);for(let[_,$,j]of P)Mt(Number.isInteger(_)&&_>0&&_<=m.count&&Q(_)[6]==="navigation"&&Number.isFinite($)&&Number.isFinite(j))}for(let k of y.extra){let[T,I,z]=k;Mt(k.length===11&&Number.isInteger(I)&&Number.isInteger(z)&&I>=1010&&I<z&&z<=2027&&(k[6]==="tree"&&T==="tilia"||k[6]==="survey"&&Object.hasOwn(y.houses,T)))}let A=new Set;for(let k of r.quarters){let T=y.quarters[k];Mt(T.length>0&&Object.hasOwn(m.assets,`city3d-tile-${k}.bin`));for(let I of T){Mt(Number.isInteger(I)&&I>0&&I<=r.count&&!A.has(I));let z=I<=m.count?Q(I)[0]:y.extra[I-m.count-1][0];Mt(Object.hasOwn(tt.houses,z)||Object.hasOwn(y.houses,z)&&y.houses[z][9]===`city3d-tile-${k}.bin`),A.add(I)}}return Mt(A.size===r.blocks),{plan:y,fields:w}}function Xa(r,a,g,y){let[w,A]=r.grid;Mt(g.byteLength===w*A*2);let k=new Int16Array(g),T=new Float32Array(k.length),I=0;for(let P=0;P<T.length;P++){I=(P%w===0?0:I)+k[P];let _=I*.01+(y?.values[P]??0);Mt(_>=-100&&_<=300),T[P]=_}return{era:a,values:T,level:(P,_)=>{let $=(P-r.origin[0])/r.cell,j=(_-r.origin[1])/r.cell;if($<0||$>=w-1||j<0||j>=A-1)return-20;let q=Math.floor($),Z=Math.floor(j),H=Z*w+q,it=$-q,K=j-Z;return(T[H]*(1-it)+T[H+1]*it)*(1-K)+(T[H+w]*(1-it)+T[H+w+1]*it)*K}}}var dl={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},pl=[0,1,3,3,2,0];function Bn(r,a,g=!1){let{count:y,origin:w,size:A,parts:k}=na(r),T=new Float32Array(y*4),I=new Uint32Array(T.buffer),z=0;for(let{points:_,rgbm:$}of k){let j=a.get($);Mt(j!==void 0);let q=g&&j===5;q&&Mt(_.length%18===0);let Z=$&16777215|(q?11:j)<<24;for(let H=0;H<_.length;H+=3)T[z++]=w[0]+A[0]*(_[H]/65535),T[z++]=w[1]+A[1]*(_[H+1]/65535),T[z++]=w[2]+A[2]*(_[H+2]/65535),I[z++]=q?Z|pl[H/3%6]<<28:Z}let P=Math.hypot(...w.map((_,$)=>Math.max(Math.abs(_),Math.abs(_+A[$]))));return Mt(P>0&&P<2e3),{data:T,radius:P,top:w[2]+A[2],bottom:w[2]}}function bi(r,a){let g=a.reduce((A,k)=>A+(r.get(Q(k)[0])?.data.length??0)/4,0),y=new Float32Array(g*5),w=0;for(let A of a){let k=Q(A)[0],T=r.get(k);Mt(T),(A===uo&&k===ni||A===oo&&k===ri||Mr.has(k))&&(y.facades??=[]).push({id:A,start:w/5,end:w/5+T.data.length/4});for(let I=0;I<T.data.length;I+=4)y[w++]=T.data[I],y[w++]=T.data[I+1],y[w++]=T.data[I+2],y[w++]=T.data[I+3],y[w++]=A}return y}var ml=class tl{constructor(a,g,y,w,A){this.meta=a,this.plan=g,this.fields=y,this.base=w;for(let[z,P]of Object.entries(g.palette)){Mt(/^[0-9a-f]{8}$/.test(z));let _=z.match(/../g)??[];this.palette.set(Number.parseInt(_.reverse().join(""),16),dl[P]??0)}let{base:k,overview:T}=JSON.parse(mi.decode(A)),I=new Map;for(let z=1;z<=a.count;z++){let P=z>m.count?g.extra[z-m.count-1][0]:Q(z)[0];if(Mr.has(P)&&(Mt(!this.summerRows.has(P)),this.summerRows.set(P,z)),this.forms.has(P)||(Mt(Object.hasOwn(k,P)),this.forms.set(P,Bn(nn(k[P]),this.palette))),tt.redirects[z]||Object.hasOwn(tt.houses,P)||Object.hasOwn(g.houses,P))continue;let _=I.get(P)??[];_.push(z),I.set(P,_)}for(let[z,P]of I){let _=this.forms.get(z);Mt(_&&Object.hasOwn(m.assets,`mesh-${z}.bin`)),this.groups.push({key:z,rows:P,form:_,coarse:Object.hasOwn(T,z)?Bn(nn(T[z]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(z)||["tree","garden","grove","avenue"].includes(Q(P[0])[6])})}this.tiles=new Map(a.quarters.map(z=>[z,g.quarters[z]])),Mt(Object.keys(k).length===this.forms.size&&Object.keys(T).every(z=>I.has(z))),xt(g.extra,g.houses)}meta;plan;fields;base;groups=[];summerRows=new Map;forms=new Map;tiles;palette=new Map;static async load(a,g){let y=m.city;Mt(y?.format==="Y3D1"&&y.grid.every(P=>Number.isInteger(P)&&P>1&&P<=4096)&&y.count>=m.count&&y.count<=1e5&&y.cell>0&&y.cell<=20);let w=y.eras[y.eras.length-1],[A,k,T]=await Promise.all([U("city3d-layout.bin",a,g),U("city3d-forms.bin",a,g),U(`city3d-land-${w}.bin`,a,g),ct()]);a.throwIfAborted();let{plan:I,fields:z}=ul(y,A);return new tl(y,I,z,Xa(y,w,T),k)}async detail(a,g){let y=await U(a,g);if(a.startsWith("mesh-"))return Bn(y,this.palette).data;let w=Number(a.slice(12,-4)),A=this.tiles.get(w),k=JSON.parse(mi.decode(y));Mt(A&&Object.keys(k).length===A.length);let T=new Map;for(let I of A){let z=Q(I)[0];Mt(Object.hasOwn(k,z)),T.set(z,Bn(nn(k[z]),this.palette,!0))}return bi(T,A)}epoch(a,g,y){let[w,A,k,T,I]=this.plan.dates[a];Mt(w===g.era);let z=this.meta.count,P=this.fields,_=this.meta.eras.indexOf(w)+13,$=Ka(b[a]),j=Q1(b[a],$,this,Q),q=new Float32Array(Math.ceil(((j?.count??z)+1)/256)*4096);for(let K=0;K<z;K++){let ot=K+1,et=Q(ot),at=ot*16;q[at]=P[K],q[at+1]=P[z+K],q[at+2]=P[_*z+K],q[at+3]=P[2*z+K];for(let lt=0;lt<3;lt++)q[at+4+lt]=P[(3+lt)*z+K],q[at+8+lt]=P[(6+lt)*z+K],q[at+12+lt]=P[(9+lt)*z+K];q[at+7]=P[12*z+K],q[at+11]=tt.redirects[ot]||!ft(ot,b[a])?et[2]:et[1],q[at+15]=et[2]}for(let[K,ot]of this.plan.growth){let et=ot[a];if(et)for(let at=4;at<=6;at++)q[K*16+at]*=et}for(let[K,ot,et]of I)q[K*16]=ot,q[K*16+1]=et;y&&O1(q,Q,y.clearings),j?.apply(q,g);let Z=q1(this,b[a],q,g,m.sites,Q),H=Z?$.filter(K=>!["green-garden","green-fountain","green-lyceum"].includes(K)):$,it;if(b[a]<2026){let K=new pc(this,{index:a,positions:q,surface:g,park:j,summer:Z},void 0,!0),ot=j?et=>Q(j.publicId(et)):Q;it=o0(j??this,b[a],H,q,g,ot,K)}return{forest:it,index:a,surface:g,covers:[A,k],blend:T,positions:q,gardens:$,summer:Z,park:j,plots:H,gardenKey:H.join("/")+(j?"/vlas-modern":""),december:y}}async prepare(a,g,y){let w=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let{surface:T}of g)w.set(T.era,Promise.resolve(T.source??T));let A=new Map;for(let T of new Set(a)){let I=g.find($=>$.index===T);if(I){A.set(T,Promise.resolve(I));continue}let z=this.plan.dates[T][0],P=w.get(z)??U(`city3d-land-${z}.bin`,y).then($=>Xa(this.meta,z,$,this.base));w.set(z,P);let _=b[T]===2026?U("city3d-december.bin",y).then($1):void 0;A.set(T,Promise.all([P,_,wo(b[T])?Q0(y):void 0]).then(([$,j,q])=>{if(y.throwIfAborted(),!q)return this.epoch(T,$,j);let Z=L1(this.meta,$,q.values,q.paving);return Z.churches=new Map(q.skyline.map(({key:H,data:it})=>[H,Bn(it,this.palette)])),this.epoch(T,Z,j)}))}let k=new Map(await Promise.all(Array.from(A,async([T,I])=>[T,await I])));return a.map(T=>{let I=k.get(T);return Mt(I),I})}};function Wa([r,a]){return{x:(r.x+a.x)/2,y:(r.y+a.y)/2,span:Math.max(3,Math.hypot(r.x-a.x,r.y-a.y)),angle:Math.atan2(a.y-r.y,a.x-r.x)}}function Nn(r){r.mode!=="map"&&(r.distance=r.mode==="fly"?Math.max(100,r.distance*1.6):Math.min(r.distance,260),r.mode="map",r.tilt=42)}function bl(r,a){let g=new Set,y=new Map,w=o("city-stick"),A=o("city-pins"),k=w.querySelector("span"),T={x:0,y:0},I=0,z=0,P,_=!1,$=0;function j(Y){let ht=a.current();if(!ht||!m.city)return;let yt=ht.display.view,Et=yt.mode;Y(yt),Et!=="map"&&yt.mode==="map"&&wt(),Vn(yt,m.city),a.move()}function q(Y,ht){let yt=a.current();if(!yt)return;let{display:Et,renderer:Ft}=yt;j(kt=>{if(kt.mode==="fly"){kt.distance/=Y;return}if(ne(kt)){Y>1?Nn(kt):yt.streets?.move(kt,0,.45*Ha(kt));return}let Nt=r.getBoundingClientRect(),Ut=Et.layout==="side"?2:1,ce=ht?(ht.x-Nt.left)/Nt.width*Ut:.5,so=ht?(ht.y-Nt.top)/Nt.height:.5;hl(kt,Ft.surface(),Nt.width/Nt.height/Ut,Y,ce-Math.floor(ce),so)})}function Z(Y,ht){let yt=a.current();if(!yt)return;let{renderer:Et,display:Ft}=yt,kt=r.getBoundingClientRect(),Nt=kt.width/(Ft.layout==="side"?2:1);j(Ut=>{let ce=ht.x-Y.x,so=ht.y-Y.y;if(Ut.mode!=="map"||_){Ut.heading+=ce*(Ut.mode==="map"?.28:-.25),Ut.tilt-=so*.2;return}let Ei=Et.surface(),pn=Wr(Ut,Ei,Nt/kt.height),cs=Bo=>pi(pn,Ei,(Bo.x-kt.left)/Nt-$,(Bo.y-kt.top)/kt.height),Co=cs(Y),Vo=cs(ht),go=2*pn.vertical*Ut.distance/kt.height;Co&&Vo&&Math.hypot(Co.x-Vo.x,Co.y-Vo.y)<Math.max(12,go*Math.hypot(ce,so)*9)?(Ut.x+=Co.x-Vo.x,Ut.y+=Co.y-Vo.y):qo(Ut,-ce*go,so*go/Math.max(.22,Math.sin(Cn*Ut.tilt)))})}r.oncontextmenu=A.oncontextmenu=Y=>Y.preventDefault(),r.onpointerdown=A.onpointerdown=Y=>{if(!a.current()||Y.button>2||y.size>=2)return;let ht=Y.target instanceof HTMLButtonElement?Y.target:void 0;if(ht&&Y.preventDefault(),r.focus({preventScroll:!0}),r.setPointerCapture(Y.pointerId),y.set(Y.pointerId,{x:Y.clientX,y:Y.clientY}),y.size>1){P=void 0;return}_=Y.button!==0||Y.shiftKey,$=a.current()?.display.layout==="side"&&Y.clientX-r.getBoundingClientRect().left>=r.clientWidth/2?1:0,P=_?void 0:{x:Y.clientX,y:Y.clientY,pin:ht}},r.onpointermove=Y=>{let ht=y.get(Y.pointerId);if(!ht)return;let yt={x:Y.clientX,y:Y.clientY};if(P&&Math.hypot(P.x-yt.x,P.y-yt.y)<5)return;P=void 0;let Et=y.size===2?Wa([...y.values()]):void 0;if(y.set(Y.pointerId,yt),!Et)return Z(ht,yt);let Ft=Wa([...y.values()]),kt=a.current();kt&&!ne(kt.display.view)&&q(Et.span/Ft.span,Ft),j(Nt=>{Nt.heading+=(Et.angle-Ft.angle)/Cn,Nt.tilt-=(Ft.y-Et.y)*.25})},r.onpointerup=Y=>{let ht=y.has(Y.pointerId)&&y.size===1?P:void 0;if(y.delete(Y.pointerId),P=void 0,ht){if(ht.pin)return ht.pin.click();let yt=r.getBoundingClientRect();a.pick((Y.clientX-yt.left)/yt.width,(Y.clientY-yt.top)/yt.height)}},r.onpointercancel=r.onlostpointercapture=Y=>{y.delete(Y.pointerId),P=void 0},r.onwheel=A.onwheel=Y=>{if(!a.current()||Y.ctrlKey&&Y.deltaMode!==0)return;Y.preventDefault();let ht=Y.deltaMode===0?1:Y.deltaMode===1?17:240;q(Math.exp(u(Y.deltaY*ht*.0017,-.54,.54)),{x:Y.clientX,y:Y.clientY})};let H=()=>j(Y=>{Nn(Y),Y.tilt=Y.tilt>=89.99?ui(r.clientWidth,r.clientHeight).tilt:90}),it=()=>j(Y=>{Y.heading=0}),K=()=>j(Y=>Object.assign(Y,ui(r.clientWidth,r.clientHeight)));s("city-in").onclick=()=>q(.7),s("city-out").onclick=()=>q(1/.7),s("city-plan").onclick=H,s("city-north").onclick=it,s("city-reset").onclick=K,s("city-left").onclick=()=>j(Y=>{Y.heading-=22.5}),s("city-right").onclick=()=>j(Y=>{Y.heading+=22.5}),s("city-up").onclick=()=>j(Y=>{Y.tilt-=12}),s("city-down").onclick=()=>j(Y=>{Y.tilt+=12});for(let Y of Oa)s(`city-${Y}`).onclick=()=>a.travel(Y);let ot=(...Y)=>Number(Y.some(ht=>g.has(ht)));function et(Y){let ht=a.current();if(!ht)return;let yt=T.x+ot("KeyD","ArrowRight")-ot("KeyA","ArrowLeft"),Et=T.y+ot("KeyW","ArrowUp")-ot("KeyS","ArrowDown"),Ft=Y/Math.max(1,Math.hypot(yt,Et));j(kt=>{if(kt.heading+=(ot("KeyE")-ot("KeyQ"))*68*Y,kt.tilt+=(ot("KeyF")-ot("KeyR"))*46*Y,ne(kt)){let Nt=Ha(kt,ot("ShiftLeft","ShiftRight"));ht.streets?.move(kt,yt*Ft*Nt,Et*Ft*Nt)}else if(kt.mode==="fly"){let Nt=ot("PageUp")-ot("PageDown");kt.distance*=Math.exp(Nt*Y);let Ut=u(kt.distance*.55,12,240);qo(kt,yt*Ft*Ut,Et*Ft*Ut)}else qo(kt,yt*kt.distance*.46*Ft,Et*kt.distance*.46*Ft)})}function at(Y){if(I=0,!a.current()||document.querySelector("dialog[open]"))return wt();!T.x&&!T.y&&!Vt.some(ht=>g.has(ht))||(et(u((Y-z)/1e3,0,.12)),z=Y,I=requestAnimationFrame(at))}function lt(){I||(z=performance.now(),et(.04),I=requestAnimationFrame(at))}function Tt(){T={x:0,y:0},k&&(k.style.transform="")}function wt(){g.clear(),y.clear(),P=void 0,Tt(),cancelAnimationFrame(I),I=0}function re(Y){if(!w.hasPointerCapture(Y.pointerId))return;let ht=w.getBoundingClientRect(),yt=Y.clientX-ht.x-ht.width*.5,Et=Y.clientY-ht.y-ht.height*.5,Ft=Math.max(26,Math.hypot(yt,Et));T={x:yt/Ft,y:-Et/Ft},k&&(k.style.transform=`translate(${T.x*26}px,${-T.y*26}px)`),lt()}w.onpointerdown=Y=>{w.setPointerCapture(Y.pointerId),re(Y)},w.onpointermove=re,w.onpointerup=w.onpointercancel=w.onlostpointercapture=Tt;let Vt=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",Y=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&o("atlas-sections").matches(":popover-open")||Y.defaultPrevented||Y.metaKey||Y.ctrlKey||Y.altKey||o("city").hidden)return;let ht=a.current()?.display.view;if(Y.key==="Escape")ht&&ht.mode!=="map"?a.travel("map"):a.exit();else{if(!ht||Y.target instanceof HTMLInputElement)return;if(Vt.includes(Y.code)){if((Y.code==="PageUp"||Y.code==="PageDown")&&ht.mode!=="fly")return;if(g.has(Y.code))return Y.preventDefault();g.add(Y.code),lt()}else if(Y.code==="ShiftLeft"||Y.code==="ShiftRight"){ne(ht)&&g.add(Y.code);return}else if(Y.code==="KeyN")it();else if(Y.code==="KeyT")H();else if(Y.code==="Digit0")K();else if(Y.key==="+"||Y.key==="="||Y.code==="NumpadAdd")q(.8);else if(Y.key==="-"||Y.code==="NumpadSubtract")q(1.25);else if(Y.key==="Enter"&&Y.target===r)a.pick(.5,.5);else return}Y.preventDefault()}),window.addEventListener("keyup",Y=>g.delete(Y.code)),window.addEventListener("blur",wt),wt}var Ya=["a","b"],gl=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function Ka(r){return Object.keys(m.landscape).filter(a=>{let[g,y]=m.landscape[a];return g<=r&&r<y})}let Za=Object.entries(m.december).filter(([,r])=>r.model),Ja=Za.map(([,r])=>r.model),yl=new Map(Object.entries(m.december).map(([r,a])=>[a.camera.join(","),r]));function gi(r,a){let g=di(m.december[r].camera.join(","),m.city),y=Bt.clientWidth/Math.max(1,Bt.clientHeight)/(a==="side"?2:1);if(r==="square"&&y<1.39){let w=.41*y*u(.87/y,1,1.7);g.distance=Math.max(g.distance,76/w),g.x+=6,g.y-=8}else if(r==="firebird"&&y<.47){let w=u(5.55/(.9689999999999999*y)-13,0,17);g.x-=w*Gr(g.heading),g.y-=w*Hr(g.heading),g.tilt=-Math.atan(1.55/(13+w))/Cn}return Vn(g,m.city)}function Qa(r,a){let g=Xr(r);return yl.get(g)??["square","firebird"].find(y=>Xr(gi(y,a))===g)}function yi(r){let a=o("winter-selection"),g=m.december[r];if(a.hidden=!g?.model,a.replaceChildren(),a.hidden)return;let y=x("button",g.title);p(y,"Подойти ближе · "+g.title),y.append(M("right")),y.onclick=()=>o("winter-stops").querySelector('[data-winter-look="'+r+'"]').click(),a.append(y,x("p",g.note))}function vl(r,a){let g=o("winter-tours"),y={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},w=P=>()=>{b[At[Pt]]===2026&&(Ve(),l("city-spots").close(),r(gi(P,dt.layout)),Bt.focus({preventScroll:!0}))};for(let[P,_]of Object.entries(m.december)){if(_.parent)continue;let $=x("button",y[P]);$.dataset.winter=P,p($,y[P]+" · "+_.title+" · декабрь 2026 года"),$.onclick=w(P),g.append($);let j=x("button",_.title);j.append(M("right")),j.onclick=w(P);let q=x("section");q.append(j,x("p",_.note));let Z=x("div");Z.className="winter-looks";for(let[H,it]of Object.entries(m.december)){if(it.parent!==P)continue;let K=x("button",it.title);K.prepend(M("place")),K.dataset.winterLook=H,K.title=it.note,p(K,it.title+" · "+it.note),K.onclick=w(H),Z.append(K)}Z.childElementCount&&q.append(Z),o("winter-stops").append(q)}S(o("winter-sources"),La(2026)[3]),S(o("sobornaya-sources"),Uc);for(let[P,_,$,j,q,Z]of gl){let H=x("button",P);H.prepend(M("place")),H.append(M("right")),H.onclick=()=>{l("city-spots").close(),r({...jn,x:_,y:$,distance:j,heading:q,tilt:Z})},o("city-stops").append(H)}s("city-places").onclick=()=>{let P=b[At[Pt]];o("winter-places").hidden=P!==2026,o("winter-notes").open=!1,yi(P===2026?Qa(dt.view,dt.layout):void 0);let _=o("street-places"),$=It?.epochs.find(H=>b[H.index]===P),j=It?.layers.get($)?.street?.visits??[];o("sobornaya-notes").hidden=!j.some(([H])=>H==="sobornaya"),_.hidden=!j.length,_.querySelector("details").open=!1,o("street-heading").textContent="Улицы на уровне глаз · "+P;let q=o("street-stops");q.replaceChildren();for(let[H,it,K,ot,et,at]of j){let lt=x("button",it);lt.dataset.street=H,lt.prepend(M("walk")),lt.append(M("right")),lt.onclick=()=>{Ve(),l("city-spots").close(),r({x:K,y:ot,distance:60,heading:et,tilt:at,mode:"walk"},!0),Bt.focus({preventScroll:!0})},q.append(lt)}o("garden-heading").textContent="Сады и улицы · "+P;let Z=o("garden-stops");Z.replaceChildren();for(let H of Ka(P)){let[,,it,K]=m.landscape[H],ot=x("button",it);ot.title=K,ot.dataset.garden=H,ot.append(M("right")),ot.onclick=()=>{l("city-spots").close(),r(di(m.gardenFocus[H].camera.join(","),m.city))};let et=x("section");et.dataset.area=H;let at=x("details");at.append(x("summary","История и источники"),x("p",K));let lt=x("div",void 0,"links");if(S(lt,m.landscape[H][4]),at.append(lt),m.gardenFocus[H].walk){let Tt=x("a","Прогулка по Стрелке · "+P);Tt.href="/yaroslavl-walk#garden="+H+"&year="+P,at.append(Tt)}et.append(ot,at),Z.append(et)}un("city-spots"),o("city-options").scrollTop=0};for(let P of[1010,1250,1500,1700,1800,1900,2026]){let _=x("span",String(P));_.style.left=`${100*E(P)/v}%`,o("city-ticks").append(_)}let A=o("city-seam"),k=P=>{let _=u(P,0,100);A.setAttribute("aria-valuenow",String(Math.round(_))),A.style.setProperty("--divide",`${_}%`),a(_)},T=()=>Number(A.getAttribute("aria-valuenow")),I=0,z=0;A.onpointerdown=P=>{A.setPointerCapture(P.pointerId),I=P.clientX,z=T()},A.onpointermove=P=>{A.hasPointerCapture(P.pointerId)&&k(z+100*(P.clientX-I)/o("city-map").clientWidth)},A.onkeydown=P=>{if(P.key==="ArrowLeft")k(T()-3);else if(P.key==="ArrowRight")k(T()+3);else if(P.key==="Home")k(0);else if(P.key==="End")k(100);else return;P.preventDefault(),P.stopPropagation()}}function Yr(r,a){let{layout:g,active:y}=r;o("city").dataset.layout=g;let w=s("city-night");w.hidden=g==="one"?b[At[y]]===2026:Ya.every(T=>b[At[T]]===2026),f(w,!!r.night);for(let T of["one","side","curtain"])f(s(`city-${T}`),g===T);for(let T of Ya){let I=s(`city-${T}`);I.hidden=g==="one"&&T!==y,f(I,T===y);let z=I.querySelector("span"),P=I.querySelector("strong");z&&(z.textContent=g==="one"?"Год":T==="a"?"Слева":"Справа");let _=T===y?a:At[T];P&&(P.textContent=String(b[_])),p(I,(g==="one"?"Выбрать дату":T==="a"?"Год слева":"Год справа")+" · "+b[_])}F(i("city-year"),a),s("city-prev").disabled=a<=0,s("city-next").disabled=a>=v;let[,A,k]=La(b[a]);o("winter-tours").hidden=b[a]!==2026||b[At[y]]!==2026,o("city-era").textContent=A,p(s("city-dates"),`Ключевые даты · ${A}. ${k}`)}function xl(r,a){let{view:g,layout:y,split:w}=r;if(!o("winter-tours").hidden){let j=Qa(g,y),q=m.december[j]?.parent??j;for(let Z of o("winter-tours").querySelectorAll("button"))Z.dataset.winter===q?Z.setAttribute("aria-current","location"):Z.removeAttribute("aria-current")}let A=s("city-north").querySelector("svg");A&&(A.style.transform=`rotate(${-g.heading}deg)`);let k=g.mode==="map",T=g.mode==="fly";f(s("city-plan"),k&&g.tilt===90);for(let j of Oa)f(s(`city-${j}`),g.mode===j);o("city-stick").hidden=k;let I=s("city-in"),z=s("city-out"),P=o("city-altitude");if(P.hidden===T&&(P.hidden=!T,I.replaceChildren(M(T?"altitude":"add")),z.replaceChildren(M(T?"altitude":"less")),p(I,T?"Подняться (+ или Page Up)":"Приблизить карту"),p(z,T?"Снизиться (− или Page Down)":"Отдалить карту")),T){let j=`${Math.round(g.distance)} м`;P.textContent!==j&&(P.textContent=j)}I.disabled=T?g.distance>=Ga:!k||g.distance<=18,z.disabled=T?g.distance<=$a:k&&g.distance>=7200;let _=o("city-metre");if(_.hidden=!k,k){let j=a.frame(r).vertical*2*g.distance/Math.max(1,a.canvas.clientHeight),q=10**Math.floor(Math.log10(j*90)),Z=q*([5,2,1].find(H=>H*q<=90*j)??1);_.style.width=`${Z/j}px`,_.textContent=Z>=1e3?`${d(Z/1e3)} км`:`${d(Z)} м`}let $=o("city-seam");$.hidden=y==="one",$.tabIndex=y==="curtain"?0:-1,$.setAttribute("aria-hidden",String(y!=="curtain")),$.setAttribute("aria-valuenow",String(Math.round(w))),$.setAttribute("aria-valuetext",`${Math.round(w)}% слева`),$.style.setProperty("--divide",`${y==="side"?50:w}%`)}var wl=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function Ml(r,a,g,y){let w=o("city-pins"),{layout:A,view:k,active:T,split:I}=r;if(w.hidden||k.mode!=="map"||k.tilt<24||k.distance<225){w.replaceChildren();return}let z=g.frame(r),P=g.canvas.clientWidth,_=g.canvas.clientHeight,$=s("city-names").getBoundingClientRect().right,j=P<600?3:6,q=[];for(let[H,it]of g.epochs.entries()){let K=b[it.index],ot=it.positions,et=A==="one"?T:H===0?"a":"b",at=A==="side"?P/2:P*I/100,lt=H===1?at:0,Tt=H===0&&A!=="one"?at:P,wt=pt(r.selected,it.index),re=wl.map(([Vt,Y])=>[m.sites[Vt]?.row,Y]);if(wt){let Vt=re.find(([Y])=>Y===wt)?.[1]??qn(Q(wt));re.unshift([wt,Vt.length>27?`${Vt.slice(0,26)}…`:Vt])}for(let[Vt,Y]of re){if(!Vt)continue;let ht=Q(Vt);if(K<ht[1]||K>=ht[2])continue;let yt=Vt*16;if(it.summer&&(K<ot[yt+11]||K>=ot[yt+15]))continue;let Et=(it.summer?.get(ht[0])?.top??a.forms.get(ht[0])?.top??0)*ot[yt+6],Ft=fl(z,ot[yt],ot[yt+1],ot[yt+2]+Et);if(Ft.depth<60)continue;let kt=Ft.x*(A==="side"?P*.5:P)+(A==="side"?lt:0),Nt=Ft.y*_,Ut=Y.length*3.9+15;if(!(kt-Ut<lt+10||kt+Ut>Math.min(P-76,Tt-10)||Nt<(kt-Ut<$+10?128:68)||Nt>_-(P<616?157:115))&&!q.some(ce=>Math.abs(ce.x-kt)<Ut+ce.half+15&&Math.abs(ce.y-Nt)<69)&&(q.push({id:Vt,selected:Vt===wt,index:it.index,side:et,title:Y,x:kt,y:Nt,half:Ut}),q.filter(ce=>ce.side===et).length>=j/(A==="one"?1:2)))break}}let Z=new Map(Array.from(w.querySelectorAll("button"),H=>[H.dataset.pin,H]));for(let{id:H,selected:it,index:K,side:ot,title:et,x:at,y:lt}of q){let Tt=`${ot}-${H}`,wt=Z.get(Tt)??x("button",et);wt.dataset.pin=Tt,wt.dataset.row=String(H),wt.style.left=`${Math.round(at)}px`,wt.style.top=`${Math.round(lt)}px`,wt.setAttribute("aria-current",String(it)),p(wt,`${et} · ${b[K]}`),wt.onclick=()=>y(H,K,ot),wt.isConnected||w.append(wt),Z.delete(Tt)}for(let H of Z.values())H.remove()}var jo=class{constructor(r,a,g,y){this.gl=r;let w=r.createProgram();Mt(w),this.program=w;try{for(let[A,k]of[[r.VERTEX_SHADER,a],[r.FRAGMENT_SHADER,g]]){let T=r.createShader(A);Mt(T);try{r.shaderSource(T,k),r.compileShader(T),r.attachShader(w,T)}finally{r.deleteShader(T)}}r.linkProgram(w),y?y.push(this):this.verify()}catch(A){throw r.deleteProgram(w),A}}gl;locations=new Map;program;verify(){let{gl:r,program:a}=this;if(r.getProgramParameter(a,r.LINK_STATUS))return;let g=(r.getAttachedShaders(a)??[]).filter(y=>!r.getShaderParameter(y,r.COMPILE_STATUS)).map(y=>r.getShaderInfoLog(y));throw new Error(g.join(`
`)||r.getProgramInfoLog(a)||"Pipeline")}at(r){return this.locations.has(r)||this.locations.set(r,this.gl.getUniformLocation(this.program,r)),this.locations.get(r)??null}use(r,a,g){let y=this.gl;y.useProgram(this.program),y.uniform3fv(this.at("eye"),r.eye),y.uniform3fv(this.at("rightAxis"),r.right),y.uniform3fv(this.at("upAxis"),r.up),y.uniform3fv(this.at("forwardAxis"),r.forward),y.uniform3fv(this.at("pivot"),a),y.uniform1f(this.at("span"),g);let{horizontal:w,vertical:A,near:k,far:T}=r;y.uniform4f(this.at("lens"),w,A,(T+k)/(T-k),-2*T*k/(T-k))}sampler(r,a,g){let y=this.gl;y.activeTexture(y.TEXTURE0+a),y.bindTexture(y.TEXTURE_2D,g),y.uniform1i(this.at(r),a)}};function Un(r,a=!1){let g=r.createTexture();Mt(g),r.bindTexture(r.TEXTURE_2D,g);for(let y of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,y,r.CLAMP_TO_EDGE);for(let y of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,y,a?r.LINEAR:r.NEAREST);return g}function Tl(r,a,g){let y=Un(r,!0);return r.texImage2D(r.TEXTURE_2D,0,r.R16F,a.grid[0],a.grid[1],0,r.RED,r.FLOAT,g.values),y}function kl(r,a,g){let y=Un(r),w=a.slice(),A=b[g];for(let k=0;k<a.length;k+=16){let T=a[k+11]<=A&&A<a[k+15];if(w[k+3]=0,T&&A===2026&&k/16<=m.city.count){let I=Q(k/16);w[k+3]=+(I[6]==="site")}w[k+11]=T?Math.cos(a[k+3]):2,w[k+15]=Math.sin(a[k+3]);for(let I=0;I<3;I++)w[k+8+I]=Math.sqrt(a[k+8+I]),w[k+12+I]=Math.sqrt(a[k+12+I])}return r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,1024,a.length/4096,0,r.RGBA,r.FLOAT,w),y}function Kr(r,a){let g=Un(r,!0);try{return r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,a),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),g}catch(y){throw r.deleteTexture(g),y}}var tc=class{constructor(r,a,g){this.gl=r,this.size=a;let y=r.createFramebuffer();Mt(y),this.buffer=y;try{r.bindFramebuffer(r.FRAMEBUFFER,y),this.attach(r,a,g)}catch(w){throw this.dispose(),w}finally{r.bindFramebuffer(r.FRAMEBUFFER,null)}}attach(r,a,g){this.depth=Un(r,g),r.texImage2D(r.TEXTURE_2D,0,r.DEPTH_COMPONENT24,a,a,0,r.DEPTH_COMPONENT,r.UNSIGNED_INT,null),r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,this.depth,0),g?(r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.drawBuffers([r.NONE]),r.readBuffer(r.NONE)):(this.color=Un(r),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,a,a,0,r.RGBA,r.UNSIGNED_BYTE,null),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,this.color,0)),Mt(r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE)}gl;size;buffer;depth;color;dispose(){this.depth&&this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function ec(r,a){let g=a?4:5,y=new Uint32Array(r.buffer,r.byteOffset,r.length),w=y.length/g;Mt(w>0&&Number.isInteger(w)&&w%3===0);let A=2**Math.ceil(Math.log2(2*w)),k=new Uint32Array(A),T=new Uint32Array(y.length),I=w<65535?new Uint16Array(w):new Uint32Array(w),z=0;for(let _=0;_<w;_++){let $=_*g,j=0;for(let Z=0;Z<g;Z++)j=Math.imul(j^y[$+Z],2654435761);let q=(j^j>>>16)&A-1;for(;k[q];){let Z=(k[q]-1)*g,H=0;for(;H<g&&T[Z+H]===y[$+H];)H++;if(H===g)break;q=q+1&A-1}if(!k[q]){for(let Z=0;Z<g;Z++)T[z*g+Z]=y[$+Z];k[q]=++z}I[_]=k[q]-1}let P=T.subarray(0,z*g);return{packed:P,indices:I,bytes:P.byteLength+I.byteLength,facades:r.facades}}var po=class{constructor(r,a,g){this.gl=r;let y=g?16:20,{packed:w,indices:A,bytes:k}=a instanceof Float32Array?ec(a,!!g):a;this.count=A.length,this.facades=a.facades;let T=r.createVertexArray(),I=r.createBuffer();Mt(T&&I),this.vao=T,this.buffer=I,this.elements=r.createBuffer(),this.bytes=k,this.indexType=A.BYTES_PER_ELEMENT===2?r.UNSIGNED_SHORT:r.UNSIGNED_INT,r.bindVertexArray(T),r.bindBuffer(r.ARRAY_BUFFER,I),r.bufferData(r.ARRAY_BUFFER,w,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,this.elements),r.bufferData(r.ELEMENT_ARRAY_BUFFER,A,r.STATIC_DRAW);for(let z=0;z<3;z++)r.enableVertexAttribArray(z);r.vertexAttribPointer(0,3,r.FLOAT,!1,y,0),r.vertexAttribPointer(1,4,r.UNSIGNED_BYTE,!1,y,12),g?(r.bindBuffer(r.ARRAY_BUFFER,g),r.vertexAttribPointer(2,1,r.FLOAT,!1,4,0),r.vertexAttribDivisor(2,1)):r.vertexAttribPointer(2,1,r.FLOAT,!1,y,16),r.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function oc(r,a,g,y){let w=[],A=Math.min(r-1,Math.max(0,Math.round(a))),k=T=>Math.max(1,Math.floor(Math.max(g*.43,Math.abs(T-A))/y));for(let T=A;T>0;T-=k(T))w.push(T);w.push(0),w.reverse();for(let T=A+k(A);T<r-1;T+=k(T))w.push(T);return A!==r-1&&w.push(r-1),w}function Al(r,a){let{forward:g,right:y,up:w,vertical:A,horizontal:k,eye:T}=r,z=[g,...[1,-1].flatMap(P=>[g.map((_,$)=>_*k+P*y[$]),g.map((_,$)=>_*A+P*w[$])])].map(([P,_,$])=>({nx:P,ny:_,bias:(P*(a.origin[0]-T[0])+_*(a.origin[1]-T[1])+$*(($>0?300:0)-T[2]))/a.cell}));return(P,_)=>{let $=0,j=a.grid[0]-1;for(let{nx:q,ny:Z,bias:H}of z){let it=-(H+Z*(Z>0?_:P));if(q>0)$=Math.max($,it/q);else if(q<0)j=Math.min(j,it/q);else if(it>0)return}if($<=j)return[$,j]}}var El=class{constructor(r){this.gl=r,this.vao=r.createVertexArray(),this.buffer=r.createBuffer(),r.bindVertexArray(this.vao),r.bindBuffer(r.ARRAY_BUFFER,this.buffer),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.UNSIGNED_SHORT,!1,4,0),r.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(r,a,g,y,w,A){let k=this.gl,T=A?15:36,I=oc(r.grid[0],(g-r.origin[0])/r.cell,w/r.cell,T),z=oc(r.grid[1],(y-r.origin[1])/r.cell,w/r.cell,T);this.count=(z.length-1)*(I.length*2+2);let P=new Uint16Array(this.count*2),_=0,$=Al(a,r);for(let j=1;j<z.length;j++){let q=$(z[j-1],z[j]);if(!q)continue;let Z=0,H=I.length-1;for(;Z+1<H&&I[Z+1]<q[0];)Z++;for(;H>Z+1&&I[H-1]>q[1];)H--;P[_++]=I[Z],P[_++]=z[j];for(let it=Z;it<=H;it++){let K=I[it];P[_++]=K,P[_++]=z[j],P[_++]=K,P[_++]=z[j-1]}P[_++]=I[H],P[_++]=z[j-1]}k.bindBuffer(k.ARRAY_BUFFER,this.buffer),this.count=_/2,k.bufferData(k.ARRAY_BUFFER,P.subarray(0,_),k.DYNAMIC_DRAW)}draw(){let r=this.gl;r.bindVertexArray(this.vao),r.drawArrays(r.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Zr(r,a,g,y,w){let A=a-r.eye[0],k=g-r.eye[1],T=y-r.eye[2],{right:I,up:z,forward:P,horizontal:_,vertical:$}=r,j=A*P[0]+k*P[1]+T*P[2];return j+w<r.near||Math.abs(A*I[0]+k*I[1])>j*_+w*(1+_)||Math.abs(A*z[0]+k*z[1]+T*z[2])>j*$+w*(1+$)?1/0:Math.max(j,.1)}var Rl=1024*1024,On=56*Rl,Sl=3,Pl=18,Fl=class{constructor(r,a,g,y){this.world=a,this.redraw=g,this.notice=y,this.gl=r,this.instances=r.createBuffer();for(let{key:w,form:A,coarse:k}of a.groups)this.base.set(w,new po(r,A.data,this.instances)),k&&this.overview.set(w,new po(r,k.data,this.instances));for(let[w,A]of a.tiles){let k=`city3d-tile-${w}.bin`;this.streets.push({rows:A,batch:new po(r,bi(a.forms,A)),name:k})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];facades=new Map;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(r,a){this.wanted.set(r,Math.max(a,this.wanted.get(r)??0));let g=this.detailed.get(r);return g&&(this.detailed.delete(r),this.detailed.set(r,g)),g}beginFrame(){if(this.staged.size){let r=new Set(this.ranked());for(let[a,g]of this.staged){if(!r.has(a))continue;for(let[w,A]of this.detailed){if(this.used+g.bytes<=On)break;r.has(w)||(this.used-=A.bytes,A.dispose(),this.detailed.delete(w))}Mt(this.used+g.bytes<=On);let y=new po(this.gl,g,a.startsWith("mesh-")?this.instances:void 0);this.detailed.set(a,y),this.used+=y.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let r=On,a=[];for(let[g]of Array.from(this.wanted).sort((y,w)=>w[1]-y[1])){let y=this.costs.get(g)??0;if(!(y>r)&&(r-=y,a.push(g),a.length===Pl))break}return a}schedule(r){let a=this.ranked();this.priorities=new Set(a);for(let[y,w]of this.running)this.priorities.has(y)||w.abort();let g=a.some(y=>this.blocked.has(y));this.failed!==g&&(this.failed=g,this.notice(g)),this.queue=a.filter(y=>!this.detailed.has(y)&&!this.blocked.has(y)&&!this.running.has(y)),r?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<Sl&&this.queue.length;){let r=this.queue.shift();if(!r)break;let a=new AbortController;this.running.set(r,a);let g=a.signal;this.world.detail(r,g).then(y=>{if(g.aborted||!this.priorities.has(r))return;Mt(y.byteLength<=On);let w=ec(y,r.startsWith("mesh-"));Mt(w.bytes<=On),this.costs.set(r,w.bytes),this.staged.set(r,w)}).catch(()=>{g.aborted||this.blocked.add(r)}).finally(()=>{this.running.delete(r),(!g.aborted||this.priorities.has(r))&&this.redraw(),this.drain()})}}list(r,a,g,y,w=!1){let{positions:A}=r,k=b[r.index],T=new Float32Array(r.park?.count??this.world.meta.count),I=0,z=[],P=g/(a.vertical*2),_=w&&a.eye[2]<110,$=(j,q)=>{let Z=j*16;if(k<A[Z+11]||k>=A[Z+15])return 1/0;let H=A[Z],it=A[Z+1],K=A[Z+2];if(y){let ot=1.42*y.span+q+90;return Math.abs(H-y.pivot[0])<ot&&Math.abs(it-y.pivot[1])<ot?y.span:1/0}return Zr(a,H,it,K,q)};for(let j of this.streets){let q=1/0;for(let K of j.rows){let ot=this.world.forms.get(Q(K)[0]);q=Math.min(q,$(K,ot?.radius??100))}if(!Number.isFinite(q)||_&&q>1400)continue;let H=(!y&&q<P*(w?.36:1.1)?this.ask(j.name,P*15/q):void 0)||j.batch,it=0;if((k>=2020||r.summer)&&H.facades)for(let{id:K,start:ot,end:et}of H.facades){let at=Q(K)[0],lt=r.summer?.get(at);if(!(lt||k>=2020&&(K===oo||K===uo))||!Number.isFinite($(K,lt?.radius??(K===oo?42:17))))continue;ot>it&&z.push({batch:H,start:it,length:ot-it});let Tt=K===uo&&!!r.december,wt=lt?at:Tt?"sobinova-winter":K;if(!this.facades.has(wt)){let re=lt?bi(r.summer,[K]):K===oo?Ta(K):wa(K,Tt);this.facades.set(wt,new po(this.gl,re))}z.push({batch:this.facades.get(wt)}),it=et}it<H.count&&z.push({batch:H,start:it,length:H.count-it})}for(let j of r.park?.groups??this.world.groups){let{key:q,form:Z,plant:H}=j;if(r.forest&&Pe.has(q))continue;let it=r.december&&U1(q);it&&!this.bare.has(q)&&this.bare.set(q,[!1,!0].map(Y=>new po(this.gl,G1(r.december,Z.top,Y),this.instances)));let K=r.summer?.get(q);K&&!this.facades.has(q)&&this.facades.set(q,new po(this.gl,K.data,this.instances));let ot=K?this.facades.get(q):it?this.bare.get(q)[0]:this.base.get(q),et=K?void 0:it?this.bare.get(q)[1]:this.overview.get(q);if(!ot)continue;let at=[],lt=[],Tt,wt=I,re=`mesh-${q}.bin`,Vt=Object.hasOwn(m.sites,q);for(let Y of j.rows){let ht=Y*16,yt=(K??Z).radius*Math.max(A[ht+4],A[ht+5],A[ht+6]),Et=$(Y,yt);if(!Number.isFinite(Et)||_&&!Vt&&Et>(H?780:1150))continue;let Ft=P*yt/Et;if(!(Ft<(w?H?2.4:1.7:.7))){if(!y&&!it&&!K?.complete&&(Vt?Ft>45:H?Et<29&&at.length<4:Ft>90&&Et<105)&&(Tt=this.ask(re,Vt?Ft*3:H?30/Et:Ft*.14),Tt&&!w)){at.push(Y);continue}et&&Ft>(it?52:H?18:Vt?12:9)*(w?2:1)?lt.push(Y):T[I++]=Y}}if(I>wt&&z.push({batch:et??ot,first:wt,count:I-wt}),lt.length&&(z.push({batch:ot,first:I,count:lt.length}),T.set(lt,I),I+=lt.length),at.length&&Tt&&(z.push({batch:Tt,first:I,count:at.length}),T.set(at,I),I+=at.length),K?.addition&&I>wt){let Y=q+"/1911";this.facades.has(Y)||this.facades.set(Y,new po(this.gl,K.addition.data,this.instances)),z.push({batch:this.facades.get(Y),first:wt,count:I-wt})}}return{objects:z,ids:T.subarray(0,I)}}draw({objects:r,ids:a}){let g=this.gl;g.bindBuffer(g.ARRAY_BUFFER,this.instances),g.bufferData(g.ARRAY_BUFFER,a,g.STREAM_DRAW);for(let{batch:y,first:w,count:A,start:k=0,length:T=y.count}of r)if(g.bindVertexArray(y.vao),A)g.vertexAttribPointer(2,1,g.FLOAT,!1,4,w*4),g.drawElementsInstanced(g.TRIANGLES,y.count,y.indexType,0,A);else{let I=y.indexType===g.UNSIGNED_SHORT?2:4;g.drawElements(g.TRIANGLES,T,y.indexType,k*I)}g.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let r of this.running.values())r.abort();for(let r of this.streets)r.batch.dispose();for(let r of this.facades.values())r.dispose();for(let r of this.base.values())r.dispose();for(let r of this.overview.values())r.dispose();for(let r of this.bare.values())for(let a of r)a.dispose();for(let r of this.detailed.values())r.dispose();this.gl.deleteBuffer(this.instances)}},Ae=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,qe=`
uniform vec3 eye, rightAxis, upAxis, forwardAxis;
uniform vec4 lens;
uniform vec3 pivot;
uniform float span;
const vec3 sun = vec3(-0.270, -0.830, 0.488);
const vec3 across = vec3(0.9511,-0.309,0.);
const vec3 rise = vec3(0.151,0.464,0.873);
vec4 project(vec3 p){
	vec3 d=p-eye;
	float depth=dot(d,forwardAxis);
	return vec4(dot(d,rightAxis)/lens.x, dot(d,upAxis)/lens.y,
		depth*lens.z+lens.w, depth);
}
vec3 shadowClip(vec3 p){
	vec3 d=p-pivot;
	return vec3(dot(d,across)/span,dot(d,rise)/(0.8*span),-dot(d,sun)/(2.*span+145.));
}
`;function Il(r){return r.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var $n=`
#ifdef HISTORICAL_FINISH
uniform bool moving;
#elif defined(NAVIGATION)
const bool moving=true;
#else
const bool moving=false;
#endif
float hash(vec2 p){
	vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
	p3+=dot(p3,p3.yzx+33.33);
	return fract((p3.x+p3.y)*p3.z);
}
float noiseAt(vec2 xy){
	vec2 p=floor(xy),t=fract(xy);
	t=t*t*(3.-2.*t);
	return mix(mix(hash(p),hash(p+vec2(1.,0.)),t.x),
		mix(hash(p+vec2(0.,1.)),hash(p+vec2(1.)),t.x),t.y);
}
uniform bool december;
vec3 sky(vec3 d){
  if(december){
    float t=clamp(d.z,0.,1.);
    return mix(vec3(.18,.235,.315),vec3(.035,.065,.134),smoothstep(.0,.48,t));
  }
	float a=clamp(d.z,0.,1.);
	vec3 zenith=mix(vec3(.888,.905,.882),vec3(.29,.57,.79),sqrt(a));
	float glow=max(0.,dot(d,sun));
	return zenith+vec3(.16,.105,.07)*pow(glow,7.);
}
vec3 mist(vec3 rgb,vec3 p){
	vec3 dir=p-eye;
	float distanceToEye=length(dir);
	float haze=1.-exp(-(december?.00028:.000079)*distanceToEye);
	haze+=.43*(1.-haze)*smoothstep(2200.,5400.,distanceToEye);
	return mix(rgb,sky(dir/distanceToEye),haze);
}
`,Jr=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,nc=Jr+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,rc=`${Ae+qe}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,zl=`${Ae+qe+$n}
in vec3 ray;
out vec4 color;
void main(){
	vec3 d=normalize(ray);
	vec3 air=sky(d);
	if(d.z>.005&&!moving){
		vec2 uv=d.xy/(d.z+.07)*vec2(1.55,2.1);
		float wisps=noiseAt(uv)*.56+noiseAt(uv*2.35)*.27+noiseAt(uv*5.7)*.12+noiseAt(uv*14.1)*.05;
		air=mix(air,december?vec3(.158,.201,.263):vec3(.997,.975,.921),smoothstep(.48,.8,wisps)*smoothstep(.005,.15,d.z)*.76);
	}
	color=vec4(air,1.);
}
`,sc=`${Ae+qe}
layout(location=0) in vec2 node;
uniform sampler2D elevation;
uniform vec3 grid;
out vec3 world;
out vec2 uv;
out float reliefHeight;
void main(){
	float h=texelFetch(elevation,ivec2(node),0).r;
    reliefHeight=h;
	uv=node/(vec2(textureSize(elevation,0))-1.);
	world=vec3(grid.xy+node*grid.z,max(0.,h));
	gl_Position=project(world);
}
`,ic=`${Ae+qe+$n+nc+Js}
#ifdef HISTORICAL_FINISH
${Si+No+Hc+v1}
uniform vec3 pavingRGB;
uniform bool sobornaya;
${s1}
#endif
in float reliefHeight;
uniform sampler2D firstCover,secondCover,elevation,gardenCover;
uniform vec4 gardenBounds;
uniform float blend;
uniform bool picking;
in vec3 world;
in vec2 uv;
out vec4 color;
void main(){
	if(picking){color=vec4(0.,0.,0.,1.);return;}
	vec3 n=normalOf(world);
	vec3 viewDir=normalize(eye-world);
	float c=max(0.,dot(n,sun));
	float shadow=illumination(world,c);
	vec2 samples=vec2(textureSize(elevation,0));
	float z=texture(elevation,(uv*(samples-1.)+.5)/samples).r;
	float dist=length(eye-world);
	vec3 paint=mix(texture(firstCover,uv).rgb,texture(secondCover,uv).rgb,blend);
    vec2 gardenUV=(world.xy-gardenBounds.xy)/gardenBounds.zw;
    vec4 garden=texture(gardenCover,gardenUV);
    paint=mix(paint,garden.rgb,garden.a);
    float shoreline=smoothstep(-.16,.13,z);
    float deep=smoothstep(.02,5.,-z);
#ifdef HISTORICAL_FINISH
    if(sobornaya&&world.x>150.&&world.x<1700.&&world.y<275.&&world.y> -1190.){
      z=reliefHeight;
      float aa=clamp(.5*fwidth(z),.0025,.052);
      shoreline=smoothstep(-aa,aa,z);
      deep=.67;
      if(z<2.4){
        vec3 bands=vec3(noiseAt(world.xy*.27),noiseAt(world.xy*1.41),noiseAt(world.xy*7.31))-.5;
        paint=exposedBank(paint,world.xy,z,length(n.xy)/max(.2,n.z),bands);
      }
    }
    float strength=1.-smoothstep(detailRange*.23,detailRange,dist);
    float road=0.;
    vec4 section=vec4(0.);
    vec3 natural=n;
    vec2 groundDx=dFdx(world.xy),groundDy=dFdy(world.xy);
    float footprint=max(length(groundDx),length(groundDy));
    if(z>.13 && dist<420. && n.z>.89){
      section=streetSection(world.xy);
      if(section.w>.5){
        float margin=section.w<5. || section.w==8. ? .34 : section.w==7. ? .055 : .12;
        float aa=margin+min(1.2,footprint*.45);
        float edge=section.x+margin*(1.36*(noiseAt(world.xy*1.35)-.5)+.73*(noiseAt(world.xy*4.5)-.5));
        road=section.y*smoothstep(-aa,aa,edge)*smoothstep(.13,.68,z);
        road*=smoothstep(.89,.975,n.z)*(1.-smoothstep(205.,420.,dist));
      }
    }
    if(sobornaya && z>.13){
      vec4 field=squareSample(world.xy);
      if(field.a>0. && (world.x<620.||world.x>796.||world.y< -370.||world.y> -210.))road*=1.-squareWeight(field);
      if(field.a>0.){
        vec2 p=world.xy;
        float detail=1.-smoothstep(.06,.32,footprint);
        vec3 bands=vec3(noiseAt(p*.28),noiseAt(p*1.41),noiseAt(p*7.31))-.5;
        squareFinish(p,field,bands,footprint,paint,n);
        float grit=detail*squareWeight(field)*smoothstep(.53,1.18,field.g+.76*bands.y+.65*bands.z);
        if(grit>0.){
          mat2 scale=mat2(1.91,2.38,-2.38,1.91);
          vec4 stone=textureGrad(roundStone,scale*p+.53*bands.xy,scale*groundDx,scale*groundDy);
          paint*=1.+(stone.r-.5)*grit*.95;
          n=normalize(n-vec3(stone.gb-.5,0.)*grit*.56);
        }
      }
    }
    if(z>.13 && strength>0. && road<.999){
      // Unlabelled terrain retains its own soil and garden finishes.
      bool paved=garden.a>.95 && distance(garden.rgb,pavingRGB)<.008;
      float grass=smoothstep(.005,.07,paint.g-paint.r);
      float reliefWeight=strength*mix(1.,.34,grass)*smoothstep(.13,.5,z);
      float rough;
      relief(paved?5:4,world.xy,world,reliefWeight,paint,n,rough);
      c=max(0.,dot(n,sun));
      if(!nocturne)paint+=sheen(n,viewDir,rough)*shadow*reliefWeight;
    }
    if(road>0.){
      float rough;
      float fine=strength*(1.-smoothstep(.09,.59,footprint));
      n=normalize(mix(n,natural,road));
      streetFinish(section,world,road,fine,paint,n,rough);
      c=max(0.,dot(n,sun));
      if(!nocturne)paint+=sheen(n,viewDir,rough)*shadow*fine*road;
    }
    if(nocturne){
      vec3 ground=afterDark(world,n,paint,shadow,0);
      vec3 water=vec3(.033,.074,.105)+.019*noiseAt(world.xy*.015);
      color=vec4(mix(water,ground,shoreline),1.);
      return;
    }
#endif
    if(december){
      vec3 ground=snow(world,paint,shadow,dist);
      vec3 river=vec3(.024,.048,.090)+.037*noiseAt(world.xy*.014);
      color=vec4(mist(mix(river,ground,smoothstep(-.16,.13,z)),world),1.);
      return;
    }
	if(moving){
		vec3 ground=paint*(vec3(.62,.699,.77)+vec3(.9,.705,.45)*c*shadow);
		vec3 water=mix(vec3(.34,.536,.54),vec3(.21,.41,.47),deep);
		color=vec4(mist(mix(water,ground,shoreline),world),1.);
		return;
	}
	float grain=0.;
	float verdant=smoothstep(.005,.07,paint.g-paint.r);
#ifdef HISTORICAL_FINISH
    paint*=mix(mix(vec3(1.05,1.015,.96),vec3(.92,1.,.98),verdant),vec3(1.),road);
#else
	paint*=mix(vec3(1.05,1.015,.96),vec3(.92,1.,.98),verdant);
#endif
	if(!moving&&dist<175.){
		float close=1.-smoothstep(5.,58.,dist);
		vec2 p=world.xy;
		grain=(hash(floor(p*47.))-.5)*close;
#ifdef HISTORICAL_FINISH
        grain*=1.-strength*.86;
#endif
		float mottling=(noiseAt(p*1.14)-.5)*.8+(noiseAt(p*4.93)-.5)*.52;
#ifdef HISTORICAL_FINISH
        grain*=1.-road;
        mottling*=1.-road;
#endif
		paint+=(grain*.85+mottling*(1.-smoothstep(38.,175.,dist)))*(.059+.097*verdant);
	}
	vec3 land=paint*(vec3(.62,.699,.77)+vec3(.9,.705,.45)*c*shadow);
	if(z>.13){color=vec4(mist(land,world),1.);return;}
	vec2 water=world.xy;
	float wave=sin(dot(water,vec2(.093,.5))+sin(water.x*.181)*.83)+
		.7*sin(dot(water,vec2(.24,-.63))+2.*sin(water.y*.079));
	float waves=wave*.018+grain*.051;
	vec3 ripple=normalize(vec3(waves*.36,waves,1.));
	float shine=pow(max(0.,dot(reflect(-sun,ripple),viewDir)),78.);
	float fresnel=.14+.74*pow(1.-clamp(dot(viewDir,ripple),0.,1.),3.);
	vec3 depth=mix(vec3(.34,.536,.54),vec3(.14,.343,.412),deep);
	vec3 river=mix(depth,sky(reflect(-viewDir,ripple)),fresnel)+vec3(1.,.86,.68)*shine*.5+waves*.42;
	river*=.72+.28*shadow;
	vec3 rgb=mix(river,land,shoreline);
	color=vec4(mist(rgb,world),1.);
}
`,ac=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in float row;
uniform sampler2D poses;
vec3 position(out vec3 finish){
	int id=int(row);
	ivec2 cell=ivec2((id&255)*4,id>>8);
	vec4 origin=texelFetch(poses,cell,0);
	vec4 size=texelFetch(poses,cell+ivec2(1,0),0);
	vec4 walls=texelFetch(poses,cell+ivec2(2,0),0);
	vec4 roof=texelFetch(poses,cell+ivec2(3,0),0);
	if(walls.w>1.) return vec3(0.,0.,-100000.);
	float c=walls.w,s=roof.w;
	vec3 local=point*size.xyz;
	local.z+=local.x*size.w;
	local.xy=mat2(c,s,-s,c)*local.xy;
	int kind=int(paint.w)&15;
	if(kind==1&&origin.w<0.) return vec3(0.,0.,-100000.);
  finish=paint.rgb/255.;
	if(kind==1||kind==3||kind==6) finish*=walls.rgb;
	if(kind==2) finish*=roof.rgb;
	return local+origin.xyz;
}
`,_l=`${Ae+qe+ac}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,cc=`${Ae}void main(){}`,lc=`${Ae+qe+ac}
#ifdef HISTORICAL_FINISH
// HISTORICAL_CLASSIFIER
flat out int surface;
out vec3 metres;
#endif
out vec3 world;
out vec3 local;
out vec2 pane;
flat out int kind;
flat out int landmark;
flat out vec3 tint;
flat out int number;
void main(){
	world=position(tint);
  landmark=int(texelFetch(poses,ivec2((int(row)&255)*4,int(row)>>8),0).w);
	local=point;
  if(int(row)==${oo}&&(int(paint.w)&64)!=0) landmark=-1;
	kind=int(paint.w)&15;
#ifdef HISTORICAL_FINISH
  surface=surfaceIndex(kind,paint.rgb);
  vec3 scale=texelFetch(poses,ivec2((int(row)&255)*4+1,int(row)>>8),0).xyz;
  metres=point*scale;
#endif
	pane=vec2((int(paint.w)>>4)&1,(int(paint.w)>>5)&1);
	number=int(row);
	gl_Position=project(world);
}
`,fc=`${Ae+qe+$n+nc+Js+Y1+Z1}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${Si+No}
flat in int surface;
in vec3 metres;
#endif
in vec3 world;
in vec3 local;
in vec2 pane;
flat in vec3 tint;
flat in int kind;
flat in int landmark;
flat in int number;
out vec4 color;
void main(){
	if(picking){
		color=vec4(vec3(number&255,(number>>8)&255,(number>>16)&255)/255.,1.);
		return;
	}
	vec3 n=normalOf(world);
	vec3 v=normalize(eye-world);
	float c=max(0.,dot(n,sun));
	float lit=illumination(world,c);
  if(landmark==-1){
    bool dark=december;
#ifdef HISTORICAL_FINISH
    dark=dark||nocturne;
#endif
    vec3 rgb=plazaLight(tint,local,v,n,kind,c,lit,dark);
    if(selected==number)rgb=mix(rgb,vec3(1.,.63,.18),.38);
    color=vec4(dark&&!december?rgb:mist(rgb,world),1.);
    return;
  }
#ifdef HISTORICAL_FINISH
  if(surface>=0){
    // Dominant local plane, stable under rotation, instancing and camera motion.
    vec3 axis=abs(cross(dFdx(metres),dFdy(metres)));
    vec2 plane=axis.z>max(axis.x,axis.y)?metres.xy:
               vec2(axis.x>axis.y?metres.y:metres.x,metres.z);
    float variation=hash(vec2(float(number),.41));
    plane.x+=variation*12.;
    float amount=1.-smoothstep(detailRange*.23,detailRange,length(eye-world));
    vec3 albedo=tint;
    float rough=.85;
    if(amount>0.){
      relief(surface,plane,world,amount,albedo,n,rough);
      float foot=1.-smoothstep(.04,.64+.35*noiseAt(plane*1.6),metres.z);
      albedo*=1.+amount*((variation-.5)*.064-.17*foot);
      c=max(0.,dot(n,sun));
    }
    vec3 ambient=mix(vec3(.28,.225,.161),vec3(.53,.604,.683),.5+.5*n.z);
    vec3 light=vec3(1.2,1.01,.75)*lit*c;
    vec3 rgb=albedo*sqrt(ambient+light)*(.77+.23*smoothstep(-.55,3.8,local.z));
    rgb+=sheen(n,v,rough)*lit*amount;
    if(nocturne)rgb=afterDark(world,n,albedo,lit,number);
    if(selected==number)rgb=mix(rgb,vec3(1.,.63,.18),.32);
    color=vec4(nocturne?rgb:mist(rgb,world),1.);
    return;
  }
  if(nocturne){
    vec3 rgb=afterDark(world,n,tint,lit,number);
    if(selected==number)rgb=mix(rgb,vec3(1.,.63,.18),.32);
    color=vec4(rgb,1.);
    return;
  }
#endif
  if(december){
    vec3 rgb=nightBuilding(world,local,n,v,tint,kind,number,lit,pane,landmark>0);
    if(number==${m.sites.nevsky.row}||number==${m.sites.sretenie.row})
      rgb=brickLighting(rgb,world,local,n,tint,kind,lit,number==${m.sites.nevsky.row});
    if(number==${uo})rgb=parishFinish(rgb,local,n,v,kind);
    if(number==${m.sites.elijah.row}){
      float glow=.51+.36*max(0.,dot(n,normalize(vec3(-.72,-.3,-.6))))+.13*lit;
      if(kind==4) rgb=vec3(1.,.79,.325)*glow;
      else if(kind==7||kind==2) rgb=tint*vec3(.58,.68,.67)*glow;
      else if(kind==5||kind==11) rgb*=.22;
      else rgb=tint*vec3(1.18,1.117,1.12)*glow;
    }
    if(selected==number)rgb=mix(rgb,vec3(1.,.63,.18),.45);
    color=vec4(mist(rgb,world),1.);
    return;
  }
	if(moving){
		vec3 base=tint;
		if(kind==1)c=.33+.67*c;
		vec3 light=mix(vec3(.28,.225,.161),vec3(.53,.604,.683),.5+.5*n.z)+vec3(1.2,1.01,.75)*lit*c;
		vec3 rgb=base*sqrt(light)*(.77+.23*smoothstep(-.55,3.8,local.z));
		if(kind==4)rgb+=vec3(.22,.15,.06);
		if(selected==number)rgb=mix(rgb,vec3(1.,.63,.18),.32);
		color=vec4(mist(rgb,world),1.);
		return;
	}
	float shine=clamp(dot(n,normalize(sun+v)),0.,1.);
	vec3 base=tint;
	float ao=smoothstep(-.55,3.8,local.z);
	float detail=moving?0.:1.-smoothstep(34.,175.,length(eye-world));
	vec2 st=abs(n.z)>.65?local.xy:vec2(dot(local.xy,normalize(vec2(-n.y,n.x)+.0001)),local.z);
	if(kind==1){
		float variety=hash(vec2(float(number),.7));
		base*=mix(vec3(.78,.89,.82),vec3(1.10,1.13,.97),variety);
		c=.33+.67*c;
		if(detail>.0)base*=1.+detail*.16*(noiseAt(local.xy*4.+local.z)-.5);
		ao=.63+.37*ao;
	}else if(kind==5||kind==11){
		float glazing=.12+.26*pow(1.-max(0.,dot(n,v)),3.);
		base=mix(base,sky(reflect(-v,n)),glazing);
		if(kind==11){
			vec2 edge=min(pane,1.-pane);
			vec2 bar=abs(pane-vec2(.5,.67));
			float width=min(min(edge.x,edge.y)*.65,min(bar.x,bar.y));
			float aa=clamp(max(fwidth(pane.x),fwidth(pane.y)),.001,.12);
			float border=1.-smoothstep(.017-aa*.5,.017+aa*.5,width);
			base+=.06*(pane.y-.5)+.07*(hash(vec2(float(number),.41))-.5);
			base=mix(base,vec3(.84,.80,.71),border*detail);
		}
	}else if(detail>.001){
		float grain=hash(floor(st*vec2(53.,63.)))-.5;
		base*=1.+grain*detail*.082;
		if(kind==6)base*=1.+detail*.10*sin(st.y*22.);
		if(kind==2||kind==7)base*=1.-detail*.11*step(.91,fract(st.x*1.72));
		if(kind==8){
			vec2 bricks=st*vec2(3.71,12.);
			bricks.x+=.5*mod(floor(bricks.y),2.);
			base*=1.+detail*.12*(hash(floor(bricks))-.5);
			if(length(eye-world)<22.)base=mix(base,vec3(.64,.54,.42),.31*(1.-smoothstep(0.,.07,min(fract(bricks.x),fract(bricks.y)))));
		}
	}
	vec3 ambient=mix(vec3(.28,.225,.161),vec3(.53,.604,.683),.5+.5*n.z);
	vec3 light=vec3(1.2,1.01,.75)*lit*c;
	vec3 rgb=base*sqrt(ambient+light)*(.77+.23*ao);
	float metal=kind==4?1.:kind==7?.30:kind==9?.27:.025;
	rgb+=mix(vec3(1.),base,metal)*pow(shine,kind==4?25.:46.)*(.06+metal*1.24)*lit;
	if(kind==4)rgb+=vec3(.16,.085,.015);
	if(selected==number)rgb=mix(rgb,vec3(1.,.63,.18),.32);
	color=vec4(mist(rgb,world),1.);
}`;function vi(r,a,g,y){let w=a==="one"?r:Math.round(r*(a==="side"?.5:g/100)),A=y===0?0:w,k=y===0?w:r;return a==="side"?{left:A,width:k-A,start:A,end:k}:{left:0,width:r,start:A,end:k}}function Dl(r){let a=[];function g(w){let A=(k,T)=>new jo(r,k,w?Il(T):T,a);return{sky:A(rc,zl),objects:A(lc,fc),land:A(sc,ic)}}let y=()=>{for(let w of a)r.deleteProgram(w.program)};try{let w=g(!1),A=g(!0),k=new jo(r,_l,cc,a);return r.flush(),{still:w,movement:A,depths:k,verify:()=>a.forEach(T=>T.verify()),dispose:y}}catch(w){throw y(),w}}let hc=[-512,-768,1408,1536];function Ll(r,a,g){let[y,w,A,k]=hc,T=x("canvas"),I=1.25;T.width=A*I,T.height=k*I;let z=T.getContext("2d");Mt(z),z.setTransform(I,0,0,I,-y*I,-w*I),z.lineJoin=z.lineCap="round";function P(j){z.beginPath();for(let[q,Z]of j)z.lineTo(q,Z)}let _=j=>"rgb("+a.surfaces[j].join(",")+")";for(let j of g)for(let[q,Z]of a.gardens[j].plots)P(Z),z.fillStyle=_(q),z.fill();for(let j of g)for(let[q,Z,H]of a.gardens[j].ways)P(H),z.lineWidth=Z,z.strokeStyle=_(q),z.stroke();let $=Kr(r,T);return T.width=T.height=1,$}var ql=class{constructor(r,a,g,y,w,A){this.canvas=r,this.world=g,this.gl=a,this.base=y,this.sample=new tc(a,1,!1),this.terrain=new El(a),this.houses=new Fl(a,g,w,A),a.disable(a.DITHER),a.enable(a.DEPTH_TEST),a.depthFunc(a.LEQUAL),this.check()}canvas;world;base;finishes;streetPrograms;trees;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;checkID=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.checkID!==null&&(cancelAnimationFrame(this.checkID),this.checkID=null),this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}checkAfterStop(r){let{gl:a,fence:g,submitted:y}=this;if(!g)return this.check();let w=()=>{if(!(this.fence!==g||this.checkID===null)){this.checkID=null;try{let A=a.clientWaitSync(g,0,0);if(A===a.TIMEOUT_EXPIRED&&performance.now()-y<15e3){this.checkID=requestAnimationFrame(w);return}if(A!==a.ALREADY_SIGNALED&&A!==a.CONDITION_SATISFIED)throw new Error("WebGL fence");this.check()}catch{r()}}};this.checkID=requestAnimationFrame(w)}async prepare(r,a,g){let y=!this.finishes&&r.some(T=>b[T]<2026),w=y&&matchMedia("(pointer: coarse)").matches,A=new Map,k;try{y&&(k=Ic(this.gl,jo,{objectVertex:lc,objectFragment:fc,landVertex:sc,landFragment:ic},this.world.plan.palette,w));let T=g?.compact===w?g.pixels:void 0,[I,z]=await Promise.all([this.world.prepare(r,this.epochs,a),y?T??wc(w,a):void 0]),P=new Set(I.flatMap(j=>j.covers)),_=Array.from(P).filter(j=>!this.covers.has(j)||!this.crops.has(j)&&I.some(q=>b[q.index]<2026&&q.covers.includes(j))),$=await Promise.all(_.map(j=>C(`city3d-cover-${j}.webp`,a)));for(let[j,q]of _.entries()){a.throwIfAborted();let Z=await createImageBitmap(new Blob([$[j]],{type:"image/webp"})).catch(()=>{let H=`city3d-cover-${q}.webp`;throw new Ct("WEBP_DECODE","image",{asset:H,expectedVersion:m.assets[H].slice(0,16),bytes:$[j].byteLength})});A.set(q,Z),Mt(Z.width===this.world.meta.paint[0]&&Z.height===this.world.meta.paint[1])}return a.throwIfAborted(),k&&(this.finishes=k.finish(z),k=void 0),this.stage(I,A,w),I}finally{k?.dispose();for(let T of A.values())T.close()}}stage(r,a,g){let y=this.gl;try{this.finishes&&!this.streetPrograms&&(this.streetPrograms=Kc(y,jo,g,{header:Ae,lens:qe,skyVertex:rc,shadowLight:Jr,depthFragment:cc})),this.finishes&&!this.trees&&(this.trees=new ys(y,jo,g,{header:Ae,lens:qe,air:$n,shadowLight:Jr}));for(let[w,A]of a)this.covers.has(w)||this.covers.set(w,Kr(y,A)),r.some(k=>b[k.index]<2026&&k.covers.includes(w))&&this.crops.set(w,a1(A,this.world.meta,Ns));for(let w of r){if(this.lands.has(w.surface)||this.lands.set(w.surface,Tl(y,this.world.meta,w.surface)),this.gardens.has(w.gardenKey)||this.gardens.set(w.gardenKey,Ll(y,w.park?.plan??this.world.plan,w.plots)),this.layers.has(w))continue;let A={centre:[0,0,0],span:0};this.layers.set(w,A),w.december&&(A.december=new Zs(y,w.december,{Pipeline:jo,header:Ae,lens:qe,air:$n,paint:Kr,winterModels:Ja})),b[w.index]<2026&&(A.street=j1(y,this.streetPrograms,this.world,w,b[w.index],Q)),A.poses=kl(y,w.positions,w.index),A.shadows=new tc(y,1536,!0)}this.check()}catch(w){throw this.release(this.epochs),w}this.epochs=r,this.lastFrame=void 0,this.lists.clear(),this.release(r)}release(r){r.some(a=>b[a.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[a,g]of this.layers)r.includes(a)||(g.december?.dispose(),g.poses&&this.gl.deleteTexture(g.poses),g.grass?.dispose(),g.street?.dispose(),g.shadows?.dispose(),this.layers.delete(a));for(let[a,g]of this.lands)r.some(y=>y.surface===a)||(this.gl.deleteTexture(g),this.lands.delete(a));for(let[a,g]of this.gardens)r.some(y=>y.gardenKey===a)||(this.gl.deleteTexture(g),this.gardens.delete(a));for(let a of this.crops.keys())r.some(g=>b[g.index]<2026&&g.covers.includes(a))||this.crops.delete(a);for(let[a,g]of this.covers)r.some(y=>y.covers.includes(a))||(this.gl.deleteTexture(g),this.covers.delete(a))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let r=this.gl,a=performance.now()-this.submitted;return r.clientWaitSync(this.fence,0,0)===r.TIMEOUT_EXPIRED?(a>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&a<33&&++this.fastFrames>=16&&(this.slow=!1),r.deleteSync(this.fence),this.fence=null,!1)}shadow(r,a,g,y,w){let A=this.gl,k=ne(y)?142:y.mode==="fly"?u(y.distance*3,142,3200):u(y.distance*.78,72,3200),T=ne(y)?52:y.mode==="fly"?k/3:0,I=g.forward[0]*T,z=g.forward[1]*T,P=[y.x+I,y.y+z,17];a.span>0&&(Math.abs(k-a.span)<k*.16&&Math.hypot(a.centre[0]-P[0],a.centre[1]-P[1])<k*.15||w)||(a.centre=P,a.span=k,A.bindFramebuffer(A.FRAMEBUFFER,a.shadows.buffer),A.disable(A.SCISSOR_TEST),A.viewport(0,0,a.shadows.size,a.shadows.size),A.clear(A.DEPTH_BUFFER_BIT),this.base.depths.use(g,P,k),this.base.depths.sampler("poses",0,a.poses),this.houses.draw(this.houses.list(r,g,a.shadows.size,{span:k,pivot:P})),r.forest&&this.trees.draw(r.forest,g,a,Zr,{shadow:!0}),a.street?.draw(g,a,!0))}render(r,a,g,y,w=!1,A){let k=this.gl,T=this.layers.get(r),I=this.lands.get(r.surface),z=this.covers.get(r.covers[0]),P=this.covers.get(r.covers[1]);Mt(T&&I&&z&&P);let{centre:_,span:$}=T,j=w?this.base.movement:this.base.still,{sky:q}=j,Z=!y&&b[r.index]<2026,{land:H,objects:it}=Z?this.finishes:j,K=et=>{et.use(a,_,$),k.uniform1i(et.at("december"),+!!T.december),et.sampler("lamps",5,T.december?.map??z),et.sampler("streets",6,T.december?.roads??z),T.december&&et!==q&&(k.uniform4fv(et.at("cinemaAxis"),T.december.cinemaAxis),k.uniform4fv(et.at("merchantAxis"),T.december.merchantAxis),k.uniform4fv(et.at("walkExtents"),T.december.walkExtents),k.uniform4fv(et.at("musicAxis"),T.december.musicAxis),k.uniform4fv(et.at("laneAxis"),T.december.laneAxis),k.uniform2fv(et.at("laneExtent"),T.december.laneExtent),k.uniform2fv(et.at("globes[0]"),T.december.globes),k.uniform2fv(et.at("musicExtent"),T.december.musicExtent))};K(H),Z&&(T.street.prepare(a,g.night),this.finishes.bind(H,w),T.street.bind(H,!0),k.uniform3fv(H.at("pavingRGB"),this.world.plan.surfaces.paving.map(et=>et/255))),H.sampler("elevation",0,I),H.sampler("firstCover",1,z),H.sampler("secondCover",2,P),H.sampler("shade",3,T.shadows.depth),H.sampler("gardenCover",4,this.gardens.get(r.gardenKey)),k.uniform4fv(H.at("gardenBounds"),hc),k.uniform1i(H.at("picking"),Number(y)),k.uniform3f(H.at("grid"),...this.world.meta.origin,this.world.meta.cell),k.uniform1f(H.at("blend"),r.blend),this.terrain.draw(),K(it),Z&&(this.finishes.bind(it,w),T.street.bind(it)),it.sampler("poses",0,T.poses),it.sampler("shade",3,T.shadows.depth),k.uniform1i(it.at("picking"),Number(y)),k.uniform1i(it.at("selected"),pt(g.selected,r.index)??0),!y&&!this.lists.has(r)&&this.lists.set(r,this.houses.list(r,a,this.canvas.height,void 0,w));let ot=this.lists.get(r);if(Mt(ot),this.houses.draw(ot),r.forest){let et=this.trees.draw(r.forest,a,T,Zr,{picking:y,pixel:A,moving:w,selected:pt(g.selected,r.index)??0});!y&&et&&!this.slow&&(this.windy=!0)}if(!y){let et=b[r.index];if(et<2026){T.street.draw(a,T);let[at,lt,Tt]=a.eye,[wt,re,Vt,Y]=Ns;if(at>wt-42&&at<wt+Vt+42&&lt>re-42&&lt<re+Y+42&&Tt-r.surface.level(at,lt)<52){if(!T.grass){T.street.square&&k.flush();let ht=c1(this.world,r,et,Q,this.crops,Ns,T.street.habitat),yt=f1(jo,k,Ae,qe,Jr+No);try{T.grass=new Bs(k,yt,Kr,ht,this.world.meta,r.surface)}catch(Et){throw k.deleteProgram(yt.program),Et}}T.grass.draw(a,T)&&(this.windy=!0)}}K(Z&&g.night?this.streetPrograms.sky:q),k.bindVertexArray(null),k.drawArrays(k.TRIANGLES,0,3),T.street?.glow(a,T)}T.december?.draw(a,y,Zr,w)}surface(){let r=this.epochs[0].surface,a=this.epochs[1]?.surface;return a&&a!==r?{...r,level:(g,y)=>Math.max(r.level(g,y),a.level(g,y))}:r}frame(r){let a=this.canvas,g=a.clientWidth/Math.max(a.clientHeight,1)/(r.layout==="side"?2:1);return Wr(r.view,this.surface(),g)}draw(r,a=!1,g){this.checkID!==null&&this.check(),clearTimeout(this.windTimer),this.windy=!1;let{canvas:y,gl:w}=this,A=y.clientWidth,k=y.clientHeight;if(!A||!k||!this.epochs.length)return;let T=Math.min(window.devicePixelRatio,2,Math.sqrt((a?this.slow?154e3:295e3:235e4)/(A*k))),I=Math.max(2,Math.round(A*T)),z=Math.max(2,Math.round(k*T));(y.width!==I||y.height!==z)&&(y.width=I,y.height=z),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let P=this.frame(r),{view:_}=r;this.terrain.arrange(this.world.meta,P,_.x,_.y,ne(_)?0:_.distance,a);for(let[$,j]of this.epochs.entries()){let q=vi(I,r.layout,r.split,$);if(q.start===q.end)continue;let Z=this.layers.get(j);Mt(Z),this.shadow(j,Z,P,_,a),w.bindFramebuffer(w.FRAMEBUFFER,null),w.enable(w.SCISSOR_TEST),w.scissor(q.start,0,q.end-q.start,z),w.viewport(q.left,0,q.width,z),w.clear(w.DEPTH_BUFFER_BIT),this.render(j,P,r,!1,a)}w.disable(w.SCISSOR_TEST),!a&&!g&&this.check(),this.lastFrame={frame:P,moving:a,display:{...r,view:{...r.view}}},this.houses.schedule(a),this.fence&&w.deleteSync(this.fence),this.submitted=performance.now(),this.fence=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0),w.flush(),g&&this.checkAfterStop(g),this.windy&&!a&&this.epochs.every($=>b[$.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Be,80))}pick(r,a){if(!this.lastFrame)return;let{display:g,frame:y}=this.lastFrame,{canvas:w,gl:A}=this,k=u(Math.floor(r*w.width),0,w.width-1),T=u(Math.floor((1-a)*w.height),0,w.height-1),I=k<vi(w.width,g.layout,g.split,0).end?0:1,z=vi(w.width,g.layout,g.split,I);A.bindFramebuffer(A.FRAMEBUFFER,this.sample.buffer),A.viewport(z.left-k,-T,z.width,w.height),A.clear(A.COLOR_BUFFER_BIT|A.DEPTH_BUFFER_BIT);let P=this.epochs[I];this.render(P,y,g,!0,!1,[k,T]);let _=new Uint8Array(4);A.readPixels(0,0,1,1,A.RGBA,A.UNSIGNED_BYTE,_),A.bindFramebuffer(A.FRAMEBUFFER,null),this.check();let $=_[0]+_[1]*256+_[2]*65536,j=g.layout==="one"?g.active:I===0?"a":"b";return{row:P.park?.publicId($)??$,index:P.index,side:j}}dispose(){this.checkID!==null&&cancelAnimationFrame(this.checkID),this.checkID=null,this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]),this.base.dispose(),this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},Ke=24,uc=(r,a)=>Math.floor(r/Ke)+1024*Math.floor(a/Ke),ue=.34,dc=9;function Qr(r,a,g,y,w=ue){let A=g-r,k=y-a,T=Math.min(1,Math.max(0,-(r*A+a*k)/Math.max(1e-6,A*A+k*k))),I=r+T*A,z=a+T*k;return I*I+z*z<w*w}function jl(r,a,g,y,w,A){if(r.addition?.walls.some(q=>be(q,y+a[g],w+a[g+1],!0)>-ue))return!0;if(r.walls){let q=y+a[g],Z=w+a[g+1];return r.walls.some(H=>be(H,q,Z,!0)>-ue)}let k=Math.cos(a[g+3]),T=Math.sin(a[g+3]),I=y*k+w*T,z=w*k-y*T,P=a[g+4],_=a[g+5],$=a[g+6],j=r.data;for(let q=0;q<j.length;q+=12){let Z=j[q]*P-I,H=j[q+4]*P-I,it=j[q+8]*P-I;if(Math.max(Z,H,it)<-ue||Math.min(Z,H,it)>ue)continue;let K=j[q+1]*_-z,ot=j[q+5]*_-z,et=j[q+9]*_-z;if(Math.max(K,ot,et)<-ue||Math.min(K,ot,et)>ue||Math.max(j[q+2],j[q+6],j[q+10])*$+I*a[g+7]<A+.22)continue;let at=Z*ot-H*K,lt=H*et-it*ot,Tt=it*K-Z*et;if(at>0&&lt>0&&Tt>0||at<0&&lt<0&&Tt<0||Qr(Z,K,H,ot)||Qr(H,ot,it,et)||Qr(it,et,Z,K))return!0}return!1}var pc=class{constructor(r,a,g,y=!1){this.world=r,this.epoch=a;for(let k of a.december?.barriers??g??[]){let[T,I,z,P,_]=k,$=ue+_;for(let j=Math.floor((Math.min(I,P)-$)/Ke);j<=Math.floor((Math.max(I,P)+$)/Ke);j++)for(let q=Math.floor((Math.min(T,z)-$)/Ke);q<=Math.floor((Math.max(T,z)+$)/Ke);q++){let Z=1024*j+q;this.fences.has(Z)||this.fences.set(Z,[]),this.fences.get(Z).push(k)}}let w=a.positions,A=b[a.index];for(let k=1;k<=(a.park?.count??r.meta.count);k++){let T=k*16;if(A<w[T+11]||A>=w[T+15])continue;let I=Q(a.park?.publicId(k)??k);if(I[6]==="navigation"||I[0]==="reed"||(y?Pe.has(I[0]):a.forest?.omitted.has(k))||I[0]==="volga-stone"&&a.summer?.has(I[0]))continue;let z=a.summer?.get(I[0])??r.forms.get(I[0]);if(!z)continue;let P=this.tree(I)?Math.max(dc,ue+.23*w[T+4]):z.radius*Math.max(w[T+4],w[T+5])+ue,_=w[T],$=w[T+1];for(let j=Math.floor(($-P)/Ke);j<=Math.floor(($+P)/Ke);j++)for(let q=Math.floor((_-P)/Ke);q<=Math.floor((_+P)/Ke);q++){let Z=1024*j+q,H=this.occupants.get(Z)??[];H.push(k),this.occupants.set(Z,H)}}}world;epoch;occupants=new Map;fences=new Map;tree(r){if(["garden-lime","orchard-apple","garden-spruce"].includes(r[0]))return!0;let a=r[6];return a==="tree"||a==="garden"||a==="grove"||a==="avenue"}free(r,a,g,y="highest"){let w=this.epoch.surface,A=w.level(r,a),k=this.epoch.summer?.has("volga-stone")?Gi(r,a,A,ue,1.86,y):"ground",T=k==="deck"?Dt.top:A;if(T<=.18||k==="wall"||w.source&&T<.6&&!Cl(w,r,a))return!1;for(let[z,P,_,$,j]of this.fences.get(uc(r,a))??[])if(Qr(z-r,P-a,_-r,$-a,ue+j))return!1;let I=this.epoch.positions;for(let z of this.occupants.get(uc(r,a))??[]){let P=z*16,_=Q(this.epoch.park?.publicId(z)??z),$=r-I[P],j=a-I[P+1];if(this.tree(_)){if($*$+j*j<Math.max(g,ue+.23*I[P+4])**2)return!1;continue}let q=this.epoch.summer?.get(_[0])??this.world.forms.get(_[0]);if(q&&jl(q,I,P,$,j,T-I[P+2]))return!1}return!0}};function Cl(r,a,g){for(let y=0;y<12;y++){let w=y*Math.PI/6,A=ue/Math.cos(Math.PI/12);if(r.level(a+Math.cos(w)*A,g+Math.sin(w)*A)<=.045)return!1}return!0}var Vl=class{constructor(r,a,g){this.epochs=a,this.obstacles=Array.from(new Set(a),y=>new pc(r,y,g.get(y)?.street?.barriers))}epochs;obstacles;walkable(r,a,g=0,y="highest"){return this.obstacles.every(w=>w.free(r,a,g,y))}tier(r,a,g="highest"){for(let y of this.epochs)if(y.summer?.has("volga-stone"))return Gi(r,a,y.surface.level(r,a),ue,1.86,g);return"ground"}floor(r,a,g,y){return y==="deck"&&r.summer?.has("volga-stone")?Dt.top:r.surface.level(a,g)}arrive(r){if(r.tier=void 0,this.walkable(r.x,r.y))return r.tier=this.tier(r.x,r.y),r.tilt=-6,!0;let a=u(r.distance*.4,18,78);for(let g of[Math.min(dc,a*.12),0])for(let y of[1,.68,1.35,.4]){let w=a*y;for(let A of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let k={...r,heading:r.heading+A};if(qo(k,0,-w),!this.walkable(k.x,k.y,g))continue;let T={...k},I=0;for(;I<w*.54&&(qo(T,0,1.5),!!this.walkable(T.x,T.y,g));)I+=1.5;if(!(I<w*.54))return Object.assign(r,k,{tilt:w>45?-15:-10,tier:this.tier(k.x,k.y)}),!0}}return this.find(r)?(r.tilt=-4,!0):!1}find(r){if(this.walkable(r.x,r.y,0,r.tier))return r.tier=this.tier(r.x,r.y,r.tier),!0;for(let a=1;a<=180;a+=a<22?1:3){let g=Math.min(96,Math.ceil(a*5));for(let y=0;y<g;y++){let w={...r},A=y*Math.PI*2/g;if(qo(w,a*Math.sin(A),-a*Math.cos(A)),this.walkable(w.x,w.y))return r.x=w.x,r.y=w.y,r.tier=this.tier(r.x,r.y),!0}}return!1}move(r,a,g){let y={...r};qo(y,a,g);let w=Math.ceil(Math.hypot(a,g)/.22);if(!w)return;let A=(y.x-r.x)/w,k=(y.y-r.y)/w;r.tier??=this.tier(r.x,r.y);let T=(I,z)=>{let P=this.tier(I,z,r.tier);return P==="wall"||!this.walkable(I,z,0,r.tier)||this.epochs.some(_=>Math.abs(this.floor(_,r.x,r.y,r.tier)-this.floor(_,I,z,P))>.25)?!1:(r.x=I,r.y=z,r.tier=P,!0)};for(let I=0;I<w&&!(!T(r.x+A,r.y+k)&&!(A&&T(r.x+A,r.y))&&(!k||!T(r.x,r.y+k)));I++);}},xe=o("city"),Bt=o("city-map"),mc=["one","side","curtain"],we,It,je,dt={view:{...jn},layout:"one",split:50,selected:0,active:"b"},xi,Ce,mo=0,ts=0,bc=0,Gn=0,wi=0,gc=0,es=!1,Hn=!1,Xn=!1,os=!1,Yt=!1,Wn,Yn=0;function Ee(r="",a,g=!1,y=!1){clearTimeout(gc);let w=o("city-status");w.hidden=!r,w.toggleAttribute("data-blocking",g),o("city-message").textContent=r;let A=s("city-retry");o("city-check").hidden=!a,A.textContent=y?"Обновить страницу":"Повторить",A.hidden=!a,A.onclick=a??null}function Kn(){os?Ee("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{os=!1,It?.retry(),Ee()}):Ee()}function dn(r){Ce||!Yt||(Ee(r),gc=window.setTimeout(Kn,2900))}function Bl(r){os=r,!Ce&&Yt&&Kn()}function Zn(){es=!1,clearTimeout(bc);let r=s("city-play");r.replaceChildren(M("play")),p(r,"Запустить смену лет")}function ns(){mo=At[Pt],Yr(dt,mo),document.querySelector("dialog[open]")||Lo()}function yc(r){r.set("mode","3d"),r.set("camera",Xr(dt.view));let{view:a}=dt;ne(a)&&je?.tier(a.x,a.y)==="deck"?r.set("level",a.tier==="ground"?"lower":"upper"):r.delete("level"),dt.selected&&r.set("selected",String(dt.selected)),dt.layout!=="one"?r.set("view",dt.layout):r.delete("view"),dt.layout==="curtain"&&r.set("split",String(Math.round(dt.split*10)/10)),o("city-pins").hidden&&r.set("labels","0"),dt.night&&!s("city-night").hidden&&r.set("night","1")}function rs(){clearTimeout(ts),ts=0,Ce&&(Ce.abort(),Ce=void 0,xe.setAttribute("aria-busy","false"),Kn())}function Ve(){Zn(),Yt&&(rs(),Wn(),Yr(dt,At[Pt]),mo=At[Pt])}function Mi(){Yt=!1,xi?.abort(),xi=void 0,rs(),Zn(),Wn(),cancelAnimationFrame(Gn),Gn=0,clearTimeout(wi),Hn=!1,Xn=!1,je=void 0,It?.dispose(),It=void 0,Bt.width=Bt.height=1;for(let r of["dates","renderer","view","selected"])delete Bt.dataset[r];o("city-pins").replaceChildren(),os=!1,Ee()}function Ti(r){for(let a of xe.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))a.inert=!r}function Jn(r){let a=typeof r=="string"?new Ct("RENDER","gpu",{},r):r,g=a.code==="HTTP_410",y=new URLSearchParams;yc(y),Mi(),Ti(!1),xe.setAttribute("aria-busy","false"),Ee(e.fail(a),g?()=>location.reload():()=>{as(y)},!0,g)}function Nl(){xe.hidden||(Yn++,Mi(),n(),xe.hidden=!0,delete h.dataset.city)}function Ul(){Ve()}function Be(){!Yt||Gn||document.hidden||(Gn=requestAnimationFrame(()=>{if(Gn=0,It?.busy())return Be();xc()}))}function vc(){Jn("Браузер прервал отрисовку карты. Повторите попытку.")}function xc(){if(!(!Yt||!It||!we||document.hidden))try{let r=!Hn&&It.lastFrame&&ne(dt.view)&&It.epochs.some(y=>It.layers.get(y)?.street?.square),a=Xn&&r,g=r&&!a&&It.lastFrame.moving;Xn=!1,It.draw(dt,Hn||a,g?vc:void 0),a&&Be(),xl(dt,It),Ml(dt,we,It,kc),Bt.dataset.renderer="WebGL2",Bt.dataset.dates||e.ready(b[At[Pt]]),Bt.dataset.gardens=It.epochs.map(y=>y.gardens.join(" ")).join(","),Bt.dataset.dates=It.epochs.map(y=>b[y.index]).join(","),Bt.dataset.view=Xr(dt.view),Bt.dataset.selected=String(dt.selected)}catch{vc()}}function ss(){Yt&&(Xn=ne(dt.view),Xn||(je=void 0),Hn=!0,Be(),clearTimeout(wi),wi=window.setTimeout(()=>{Hn=!1,Be(),document.querySelector("dialog[open]")||Lo()},145))}function ki(r,a=!1){return!we||!It?!1:(je=new Vl(we,It.epochs,It.layers),(a?je.arrive(dt.view):je.find(dt.view))?(dt.view.mode=r,Vn(dt.view,we.meta),!0):(je=void 0,!1))}function Ol(r){if(!Yt)return;let a=dt.view;if(Ce||Kn(),r==="map"||a.mode===r)Wn(),Nn(a);else if(r==="fly")a.distance=ne(a)?60:u(a.distance*.18,60,300),a.tilt=u(a.tilt,24,55),a.mode=r,dn("Меняйте высоту стрелками справа или клавишами + и −.");else if(ne(a))a.mode=r;else if(ki(r,!0))dn("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{dn("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}Bt.focus({preventScroll:!0}),ss()}function $l(r){if(!r||!we||!It)return;let a=It.epochs[dt.layout==="one"||Pt==="a"?0:1];r=pt(r,a.index)??r;let g=r*16,w=((a.summer?.get(Q(r)[0])??we.forms.get(Q(r)[0]))?.radius??25)*Math.max(...a.positions.subarray(g+4,g+7)),A=Bt.clientWidth/Math.max(1,Bt.clientHeight)/(dt.layout==="side"?2:1);dt.view=Vn({x:a.positions[g],y:a.positions[g+1],distance:u(w*3.25/Math.min(1,Math.max(.5,A)),55,1200),heading:-30,tilt:39,mode:"map"},we.meta),je=void 0}function is(r={}){return{dates:{...At},layout:dt.layout,active:Pt,selected:dt.selected,...r}}function Qn(r){return is({dates:{...At,[Pt]:r}})}function Gl(){if(es){if(At[Pt]===v)return Zn();bc=window.setTimeout(()=>{bo(Qn(At[Pt]+1))},725)}}function wc(r,a){return Fc(r?128:256,a)}function Mc({layout:r,dates:a,active:g}){return r==="one"?[a[g]]:[a.a,a.b]}async function bo(r,a){let g=It;if(!g)return!1;rs();let y=new AbortController;Ce=y;let{dates:w}=r,A=Mc(r),k=g.epochs.length===A.length&&g.epochs.every((T,I)=>T.index===A[I]);xe.setAttribute("aria-busy","true"),Yt&&!k&&Ee(`Загружаем ${A.map(T=>b[T]).join(" и ")}…`);try{k||await g.prepare(A,y.signal,a)}catch(T){if(Ce!==y||It!==g)return!1;y.abort(),Ce=void 0,Zn(),xe.setAttribute("aria-busy","false");let I=Po(T,"DATA","fetch");if(!Yt)throw I;ns();let z=I.code==="HTTP_410";return Ee(e.fail(I,b[A[0]])+" Сохранён предыдущий вид.",z?()=>location.reload():()=>{bo(r)},!1,z),!1}if(Ce!==y||It!==g)return!1;Ce=void 0;try{let T=!Yt;Ln(b[w.a],b[w.b],r.active),dt={...dt,active:r.active,layout:r.layout,selected:r.selected},r.focus?$l(r.selected):k||(je=void 0);let I=!1;return ne(dt.view)&&!je&&!ki(dt.view.mode)&&(Wn(),Nn(dt.view),I=!0),xe.setAttribute("aria-busy","false"),Yt=!0,T&&(Ti(!0),e.stage("firstFrame")),Kn(),ns(),xc(),Yt?(Bt.dataset.renderer&&e.ready(b[At[Pt]]),I&&dn("Берег изменился. Камера поднялась над городом."),Gl(),!0):!1}catch{return Jn("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function tr(r,a=!1){if(!Yt)return;Zn(),rs(),Dn(),mo=u(r,0,v),Yr(dt,mo);let g=()=>{bo(Qn(mo))};a?ts=window.setTimeout(g,90):g()}function Tc(r){Ve(),Ln(b[At.a],b[At.b],r),dt.active=r,ns()}function kc(r,a,g){!It||!Yt||(Tc(g),r>=In&&r<=In+Ja.length&&b[a]===2026?(s("city-places").click(),r===In?(yi(),o("winter-notes").open=!0,o("winter-notes").scrollIntoView({block:"start"})):(yi(Za[r-In-1][0]),o("winter-selection").querySelector("button").focus({preventScroll:!0}))):r>0&&we&&r<=we.meta.count?_n(r,a):(dt.selected=0,Lo(),Be(),dn("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function Hl(r,a){if(!(!It||!Yt))try{let g=It.pick(r,a);g&&kc(g.row,g.index,g.side)}catch{Jn("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function as(r){let a=m.city;if(!a)return!1;let g=++Yn;xe.hidden||Mi(),h.dataset.city="true",xe.hidden=!1,xe.setAttribute("aria-busy","true");let y=mc.find(_=>_===r.get("view"))??(r.has("compare")&&!r.has("mode")?"side":"one"),w=Number(r.get("split")??50),A=Number.isFinite(w)?u(w,0,100):50;dt={layout:y,active:Pt,split:A,night:r.get("night")==="1",selected:0,view:di(r.get("camera"),a,ui(Bt.clientWidth,Bt.clientHeight))},ne(dt.view)&&r.get("level")==="lower"&&(dt.view.tier="ground");let k=r.get("winter");b[At[Pt]]===2026&&!r.has("camera")&&Object.hasOwn(m.december,k)&&(dt.view=gi(k,y));let T=r.get("labels")!=="0";f(s("city-names"),T),o("city-pins").hidden=!T,o("city-seam").hidden=!0,o("city-stick").hidden=!0,Yr(dt,At[Pt]),Ti(!1),n({save:yc,stop:Ve,choose:tr,inspect:(_,$)=>bo({...Qn($),selected:_})}),Ee("Открываем 3D-карту Ярославля…",void 0,!0);let I=new AbortController;xi=I,e.begin(b[At[Pt]]);let z="capabilities",P;try{let _=Bt.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!_)throw new Ct("WEBGL2",z);if(_.getParameter(_.MAX_TEXTURE_SIZE)<Math.max(...a.paint))throw new Ct("TEXTURE_LIMIT",z,{},"Для карты нужны текстуры "+a.paint.join(" × ")+". Попробуйте другое устройство.");O0(!1),z="gpu",P=Dl(_),z="fetch",e.stage(z);let $=performance.now(),j=0,q=0,Z=lt=>{j+=lt;let Tt=Math.floor(j/1e6);g!==Yn||I.signal.aborted||Tt<=q||performance.now()-$<3500||(q=Tt,Ee(`Загружаем 3D-карту… Получено ${Tt} МБ`,void 0,!0))},H=Mc(is()).some(lt=>b[lt]<2026),it=H&&matchMedia("(pointer: coarse)").matches,[K,ot]=await Promise.all([we??ml.load(I.signal,Z),!we&&H?wc(it,I.signal):void 0]);if(I.signal.aborted||g!==Yn)return!1;we=K,z="gpu",e.stage(z),P.verify(),It=new ql(Bt,_,K,P,Be,Bl),P=void 0;let et=Number(r.get("focus")??r.get("selected")),at=Number.isSafeInteger(et)&&et>0&&et<=a.count?et:0;return await bo(is({selected:at,focus:r.has("focus")}),ot&&{compact:it,pixels:ot})}catch(_){return g===Yn&&!I.signal.aborted&&(I.abort(),Jn(Po(_,z==="gpu"?"RENDER":"DATA",z))),!1}finally{P?.dispose()}}function Xl(r,a){if(t){Ve(),bo({...Qn(a),selected:r,focus:!0});return}let g={...At,[Pt]:a};Ln(b[g.a],b[g.b],Pt),as(new URLSearchParams({focus:String(r)}))}function Wl(){if(!m.city)return;s("city-guide").onclick=()=>un("city-help"),s("city-search").onclick=()=>Ua(),s("city-dates").onclick=ja,s("city-prev").onclick=()=>tr(mo-1),s("city-next").onclick=()=>tr(mo+1),s("city-night").onclick=()=>{Yt&&(Ve(),dt.night=!dt.night,ns(),Be(),dt.night&&dn("Ночной вид условный. Фонари показаны на отдельных участках центра."))},s("city-names").onclick=()=>{let a=o("city-pins");a.hidden=!a.hidden,f(s("city-names"),!a.hidden),Lo(),Be()};for(let a of["a","b"])s(`city-${a}`).onclick=()=>{dt.layout==="one"?ja():Tc(a)};for(let a of mc)s(`city-${a}`).onclick=()=>{Ve(),bo(is({layout:a}))};let r=i("city-year");r.oninput=()=>tr(r.valueAsNumber,!0),r.onchange=()=>{ts&&tr(r.valueAsNumber)},s("city-play").onclick=()=>{if(es)return Ve();Ve(),es=!0;let a=s("city-play");a.replaceChildren(M("pause")),p(a,"Приостановить смену лет"),bo(Qn(At[Pt]===v?0:At[Pt]+1))},vl((a,g=!1)=>{dt.view=a,dt.selected=0,g&&!ki("walk")&&Nn(dt.view),ss()},a=>{dt.split=a,ss()}),Wn=bl(Bt,{current:()=>It&&Yt?{renderer:It,display:dt,streets:je}:void 0,move:ss,travel:Ol,exit:Ul,pick:Hl}),Bt.addEventListener("webglcontextlost",a=>{a.preventDefault(),xe.hidden||Jn(new Ct("CONTEXT_LOST","gpu"))}),Bt.addEventListener("webglcontextrestored",()=>{!xe.hidden&&!Yt&&Ee("Графика восстановлена. Сейчас можно открыть карту снова.",()=>{as(new URLSearchParams(location.hash.slice(1)))},!0)}),window.addEventListener("resize",Be),document.addEventListener("visibilitychange",()=>{t&&(document.hidden?Ve():Be())})}function Yl(){let r=o("download");r.download="yaroslavl-centre.json.gz",r.href=L("centre.json.gz"),S(o("bibliography"),Object.keys(m.sources));for(let a of document.querySelectorAll("dialog")){let g=a.querySelector(".close");g&&(g.onclick=()=>a.close()),a.addEventListener("click",y=>{if(y.target!==a)return;let w=a.getBoundingClientRect();(y.clientX<w.left||y.clientX>w.right||y.clientY<w.top||y.clientY>w.bottom)&&a.close()})}}var Ai=0,Ac=Promise.resolve();async function Ec(r){let a=++Ai;t?.stop(),Dn();let g=document.querySelectorAll("dialog[open]");if(g.length&&(Ac=Promise.all(Array.from(g,_=>new Promise($=>{_.addEventListener("close",()=>$(),{once:!0}),_.close()})))),await Ac,a!==Ai)return;let y=new URLSearchParams(r);Nl();let[w,A]=(y.get("compare")??"1010,2026").split(",").map(Number);Ln(w,A,y.get("active")==="a"?"a":"b");let k=y.get("garden"),T=Number(y.get("year"));if(!y.has("year")&&Object.hasOwn(m.december,y.get("winter"))&&(T=2026),k&&Object.hasOwn(m.landscape,k)){let[_,$]=m.landscape[k];(!b.includes(T)||T<_||T>=$)&&(T=b.find(j=>_<=j&&j<$)),y.set("camera",m.gardenFocus[k].camera.join(","))}b.includes(T)&&Ln(Pt==="a"?T:b[At.a],Pt==="b"?T:b[At.b],Pt);let I=as(y);if(r==="roadmap"){un("city-help");let _=o("roadmap");return _.open=!0,_.querySelector("summary").focus(),_.scrollIntoView(),I}if(!await I||a!==Ai)return;let z=y.get("object")??r,P=Object.hasOwn(m.sites,z)?m.sites[z].row:Number(z);Object.hasOwn(m.essays,z)?await Ia(z):Number.isInteger(P)&&P>0&&P<=m.city.count&&await _n(P,b.includes(T)?E(T):At[Pt],!b.includes(T))}function Kl(){ol(),ll(),el(Xl),Wl(),Yl(),window.addEventListener("hashchange",r=>{Ec(new URL(r.newURL).hash.slice(1))}),Ec(location.hash.slice(1))}Kl()})();})();
