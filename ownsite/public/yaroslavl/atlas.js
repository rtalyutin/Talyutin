"use strict";(()=>{var Vr=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function Ke(t,o){let r=Math.imul(t+141,374761393)^Math.imul(o+735,668265263);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}var jn=(t,o,r)=>t+(o-t)*r,Or=t=>t-Math.floor(t),a1=t=>Math.max(0,Math.min(1,t));function lo(t){let o=a1(t);return o*o*(3-2*o)}function _e(t,o,r,n=r){let i=t*r,a=o*n,c=Math.floor(i),f=Math.floor(a),u=c&r-1,d=f&n-1,h=c+1&r-1,l=f+1&n-1,b=lo(i-c),p=lo(a-f);return jn(jn(Ke(u,d),Ke(h,d),b),jn(Ke(u,l),Ke(h,l),b),p)-.5}var c1=Math.PI*2;function l1(t,o,r){let n=_e(o,r,4),i=_e(o,r,32),a=_e(o,r,128),c=_e(o,r,256),f=Math.max(0,-a-.17)*3,u=.13*a+.12*c-.15*f,d=1+u+.1*i,h=7e-4*a+6e-4*c,l;if(t==="brick"||t==="paving"){let b=t==="paving",p=b?18:16,y=b?12:8,x=r*p+(b?.11:.026)*i,w=Math.floor(x),A=(w+p)%p,I=o*y+A%2*.5+(b?.47:.09)*Ke(A,0)+(b?.12:.025)*i,z=Ke((Math.floor(I)+y)%y,A),R=Math.abs(Or(I)-.5),P=Math.abs(Or(x)-.5),D=Math.min((.5-R)*(b?1.5:3.1),.5-P)-.054*f,L=lo((D-.014)/(b?.15:.083)),N=(.5-R*R-P*P)*L;h+=(b?.011:.0045)*L+(b?.014:.002)*N+.0017*i,d*=jn(b?.61:1.26,.98+.32*(z-.5)+.1*n,L),l=jn(.94,b?.59:.77,L)+.13*a}else if(t==="timber"){let b=Math.floor(r*8),p=Or(r*8),y=Or(o+Ke(b,8))-.5,x=p-.26-.48*Ke(b,2),w=Math.exp(-y*y*790-x*x*29),A=_e(o,r,4,16)+w*x*2.7,I=r+.012*A,z=_e(o,I,8,128),R=Math.sin(c1*(I*64+.46*_e(o,I,4,32))),P=lo((_e(o,I,8,256)-.25)*6),D=lo(Math.min(p,1-p)*12);h+=.004*D+.009*Math.sin(Math.PI*p)+.0016*z-.001*P-.002*w,d=(.97+.25*(Ke(b,3)-.5)+.24*z+.054*R-.26*P-.19*w+.4*u)*(.56+.44*D),l=.73+.1*z+.16*P}else if(t==="plaster"){let b=_e(o,r,8)+.53*i+.2*a,p=lo((-b-.31)*7);h+=.0013*i+.002*n-.0013*p,d=1+.63*u+.08*b+.065*n-.105*p,l=.82+.08*i+.09*p}else if(t==="stone"){let b=_e(o+.043*i,r+.04*n,8,16),p=lo((.048-Math.abs(b+.12))*20);h+=.0023*i+.002*b-.0013*f,d+=.21*b+.12*n-.08*p-.09*f,l=.72+.21*i+.14*f}else{let b=_e(o,r,64),p=lo((b+.27*a-.17)*5);h+=.006*i+.002*b+.005*p,d+=.25*i+.25*n+.21*b+.14*p-.11*f,l=.91-.24*p+.07*i}return[d,h,l]}async function Qa(t,o){let r=performance.now(),n=t*t,i=new Uint8ClampedArray(n*Vr.length*4),a=new Float32Array(n);for(let[c,[f,u,d]]of Vr.entries()){let h=c*n;for(let l=0;l<n;l++){(l&2047)===0&&(o?.throwIfAborted(),performance.now()-r>6&&(await(globalThis.scheduler?.yield?.()??new Promise(x=>setTimeout(x,0))),r=performance.now()));let[b,p,y]=l1(f,(l%t+.5)/t,(Math.floor(l/t)+.5)/t);a[l]=p,i[4*(h+l)]=b*127.5,i[4*(h+l)+3]=y*255}for(let l=0;l<n;l++){let b=l%t,p=a[b+1===t?l+1-t:l+1]-a[b?l-1:l+t-1],y=a[(l+t)%n]-a[(l+n-t)%n];i[4*(h+l)+1]=128+p*t*63.5/u,i[4*(h+l)+2]=128+y*t*63.5/d}}return new Uint8Array(i.buffer)}function f1(t,o,r,n){let i=r?128:256,a=t.TEXTURE_2D_ARRAY;t.activeTexture(t.TEXTURE7),t.bindTexture(a,o),t.texImage3D(a,0,t.RGBA8,i,i,Vr.length,0,t.RGBA,t.UNSIGNED_BYTE,n),t.generateMipmap(a),t.texParameteri(a,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(a,t.TEXTURE_MAG_FILTER,t.LINEAR);let c=t.getExtension("EXT_texture_filter_anisotropic");c&&!r&&t.texParameterf(a,c.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,t.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}function h1(t){function o(r){return Object.entries(t).filter(([,i])=>i===r).map(([i])=>"rgb=="+Number.parseInt(i.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${o("plaster")}))return 2;
 if(k==0&&(${o("stone")}))return 3;
 return -1;
}`}var oi=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${Vr.map(([,t,o])=>"vec2("+t+","+o+")").join(",")});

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
`;function tc(t,o,r,n,i){let{objectVertex:a,objectFragment:c,landVertex:f,landFragment:u}=r,d=A=>A.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),h=d(a).replace("// HISTORICAL_CLASSIFIER",h1(n)),l=[],b,p,y;function x(){y&&t.deleteTexture(y);for(let A of l)t.deleteProgram(A.program)}try{b=new o(t,h,d(c),l),p=new o(t,f,d(u),l),t.flush()}catch(A){throw x(),A}function w(A,I){t.uniform1i(A.at("moving"),Number(I)),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D_ARRAY,y),t.uniform1i(A.at("finishes"),7),t.uniform1f(A.at("detailRange"),i?45:100)}return{finish(A){for(let I of l)I.verify();if(y=t.createTexture(),!y)throw new Error("Material texture unavailable");return f1(t,y,i,A),{objects:b,land:p,bind:w,dispose:x}},dispose:x}}var qn={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};var et={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var ec=[719,-282],oc=14,fo=[ec[0]-Math.sqrt(et["T16.02"]**2-oc**2),ec[1]-oc],nc=et["T16.05"],ni=[694,-309];function De(t,o){let r=t(...o);if(r===null||!Number.isFinite(r)||r<=0)throw new Error("Нет опоры для объекта 1911 года.");return r}var Cn={east:756.16,north:-316.54,angle:1.007404088974};function Kt(t,o){let{east:r,north:n,angle:i}=Cn;return[r+t*Math.cos(i)-o*Math.sin(i),n+t*Math.sin(i)+o*Math.cos(i)]}var $r=Kt(10.24,14.87);var Ve={from:1911,to:1912},uo=t=>Ve.from<=t&&t<Ve.to;var p1={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},rc={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},Bn={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},m1={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},sc={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},b1={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},ho={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},g1={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function $t(t,o,r,n,i=0){return{id:t,cover:o,...Ve,...r,priority:g1[o],points:n,width:i}}var Nn=$t("sobornaya","square",p1,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),ri=[Nn,$t("west-yard","court",rc,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),$t("school-yard","court",rc,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),$t("volga","bank",sc,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),$t("kotorosl","bank",sc,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),$t("orchard","turf",Bn,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),$t("north-verge","turf",Bn,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),$t("west-verge","turf",Bn,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),$t("carriage-verge","worn",m1,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),$t("belfry-verge","turf",Bn,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),$t("lime-verge","turf",Bn,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),$t("through","foot",ho,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),$t("cathedral","foot",ho,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],et["T18.02"]),$t("carriage","cart",b1,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],et["T18.03"]),$t("crossing","sand",ho,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),$t("close","foot",ho,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),$t("school","sand",ho,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),$t("south","foot",ho,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),$t("bypass","foot",ho,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),$t("riverside","foot",ho,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],ic=et["T17.01"]*et["T17.02"],ac=Math.atan2(-18.8,35.5),y1={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},cc={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},si=.16*.73,lc=et["T14.07"]/2+si,ii=[{id:"chain-road",...Ve,...y1,a:[676.5-ic*Math.cos(ac),-281.66-ic*Math.sin(ac)],b:[676.5,-281.66],spans:et["T17.01"],linked:!0},{id:"portico-south",...Ve,...cc,a:[732.98,-322.05],b:Kt(-lc,16.65),spans:6,linked:!1},{id:"portico-north",...Ve,...cc,a:Kt(lc,16.65),b:[749.48,-295.8],spans:5,linked:!1}],ai={id:"pendant",...Ve,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},Gr={id:"west-door",...Ve,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},fc=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],hc=[...new Set([...ri,...ii,ai,Gr].flatMap(t=>t.sources))];var Qo={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},v1=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],x1=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function ci(t,o,r){let n=[],i=[],a={routes:n,posts:i};if(t>=1930)return a;function c(f,u,d,h,l=0){n.push({key:f,material:Qo[u],width:d,points:h,taper:l})}for(let f of o)if(!(!x1.has(f)||uo(t)&&["green-garden","green-fountain","green-lyceum"].includes(f)))for(let[u,d,h]of r.gardens[f].ways)f==="green-ilyinsky"&&h!==r.gardens[f].ways[0][2]||c(f,f==="green-ruins"?"works":u,d,h);if(t>=1900&&(c("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),t>=1902&&c("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),t>=1905&&t<1918&&c("volga","promenade",6.8,[[374.7,480],[354,531]],3),t>=1902&&o.includes("green-lyceum")){for(let{id:f,cover:u,width:d,points:h,taper:l}of qn.ways)c(f,u,d,h,l);i.push([...qn.lamp,"lantern"]),uo(t)&&i.push([...$r,"lantern"])}return t>=1909&&t<1918&&(i.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),t>=1910&&i.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),a}var Le=64,ae=2,xe=Le*ae+2,Jo=xe*xe*4,uc=(t,o)=>t+16+(o+16)*32,w1=t=>Math.min(1,Math.max(0,t)),li=(t,o)=>4*(1+t+xe*(1+o));function M1(t,o){let r=new Uint8Array(1024),n=1;function i(d,h){let l=Math.floor(d/Le),b=Math.floor(h/Le);if(Math.abs(l+.5)>=16||Math.abs(b+.5)>=16)throw new RangeError("street atlas bounds");let p=uc(l,b);r[p]||(r[p]=n++)}let a=[];for(let d of t){let{points:h,width:l}=d,b=0;for(let p=1;p<h.length;p++){let[y,x]=h[p-1],[w,A]=h[p],I=w-y,z=A-x,R=Math.hypot(I,z);if(!R)continue;a.push({route:d,x:y,y:x,dx:I/R,dy:z/R,start:b,length:R});let P=l/2+2,D=Math.ceil(R/8);for(let L=0;L<=D;L++){let N=y+I*L/D,G=x+z*L/D;for(let K of[-P-4,P+4])for(let O of[-P-4,P+4])i(N+K,G+O)}b+=R}d.length=b}for(let{x:d,y:h}of o)for(let l of[-18,18])for(let b of[-18,18])i(d+l,h+b);if(n>255)throw new RangeError("street atlas capacity");let c=new Uint8Array(n*Jo),f=[];for(let d=0;d<1024;d++){let h=r[d];if(!h)continue;let l=d%32,b=Math.floor(d/32);c[4*(l+b*xe)]=h,f.push({x:(l-16)*Le,y:(b-16)*Le,offset:h*Jo,blocks:new Uint8Array(xe*xe)})}function u(d,h){let l=Math.floor(d/Le),b=Math.floor(h/Le);if(l<-16||l>=16||b<-16||b>=16)return 0;let p=r[uc(l,b)];return p?p*Jo+li(Math.floor(ae*(d-l*Le)),Math.floor(ae*(h-b*Le))):0}return{data:c,pages:f,segments:a,locate:u,count:n}}function T1({data:t,pages:o,segments:r}){for(let{x:n,y:i,dx:a,dy:c,length:f,start:u,route:d}of r){let{width:h,taper:l,material:b}=d,p=h*.5+1;for(let y of o){let x=n-y.x,w=i-y.y,A=Math.max(-1,Math.floor((x+Math.min(0,a*f)-p)*ae)),I=Math.max(-1,Math.floor((w+Math.min(0,c*f)-p)*ae)),z=Math.min(xe-2,Math.ceil((x+Math.max(0,a*f)+p)*ae)),R=Math.min(xe-2,Math.ceil((w+Math.max(0,c*f)+p)*ae));if(!(z<A||R<I))for(let P=I;P<=R;P++)for(let D=A;D<=z;D++){let L=(D+.5)/ae-x,N=(P+.5)/ae-w,G=Math.min(f,Math.max(0,L*a+N*c)),K=Math.hypot(L-G*a,N-G*c);if(K>=p)continue;let O=l?w1(Math.min(u+G,d.length-u-G)/l):1,H=y.offset+li(D,P);O*(p-K)<=t[H]*t[H+1]/7650||(t[H]=Math.round((p-K)*30),t[H+1]=Math.round(O*255),t[H+2]=Math.max(0,Math.round((b===Qo.promenade?4+c*L-a*N:K)*28)),t[H+3]=b)}}}}function fi({data:t,bottom:o}){let r=1/0,n=-1/0,i=1/0,a=-1/0,c=Math.max(1,o+.65);for(let u=0;u<t.length;u+=4)t[u+2]>c||(r=Math.min(r,t[u]),n=Math.max(n,t[u]),i=Math.min(i,t[u+1]),a=Math.max(a,t[u+1]));if(r>n)return[];if(Math.max(n-r,a-i)<55||Math.min(n-r,a-i)<3)return[[r,i,n,a]];let f=[];for(let u=0;u<t.length;u+=12)Math.min(t[u+2],t[u+6],t[u+10])>c||f.push([Math.min(t[u],t[u+4],t[u+8]),Math.min(t[u+1],t[u+5],t[u+9]),Math.max(t[u],t[u+4],t[u+8]),Math.max(t[u+1],t[u+5],t[u+9])]);return f}function k1(t,o,r,n,i,a,c,f,u){for(let[d,h,l,b]of f){let p=(d+l)*.5*a,y=(h+b)*.5*c,x=o-t.x+n*p-i*y,w=r-t.y+i*p+n*y,A=(l-d)*.5*a+.21,I=(b-h)*.5*c+.21,z=Math.abs(n)*A+Math.abs(i)*I,R=Math.abs(i)*A+Math.abs(n)*I,P=Math.max(-1,Math.floor((x-z)*ae)),D=Math.min(xe-2,Math.ceil((x+z)*ae)),L=Math.max(-1,Math.floor((w-R)*ae)),N=Math.min(xe-2,Math.ceil((w+R)*ae));if(!(D<P||N<L))for(let G=L;G<=N;G++)for(let K=P;K<=D;K++){let O=(K+.5)/ae-x,H=(G+.5)/ae-w;if(Math.abs(O*n+H*i)>A||Math.abs(H*n-O*i)>I)continue;let B=li(K,G)/4;t.blocks[B]=Math.max(t.blocks[B],u)}}}function A1({meta:t,forms:o},r,n,i,a,c){let f=r.positions,u=new Map;if(a.pages.length){for(let d=1;d<=t.count;d++){let h=d*16;if(n<f[h+11]||n>=f[h+15])continue;let l=f[h],b=f[h+1],p=i(d),y=p[0],x=o.get(y);if(!x||p[6]==="navigation"||y==="reed")continue;if(y==="park-light"&&l>=-300&&l<=-210&&b>=280&&b<=510){(n>=1909&&n<1918||n>=1924&&n<1930)&&c.push({x:l,y:b,z:f[h+2]+3.85*f[h+6],type:"existing",id:d});continue}let w=f[h+4],A=f[h+5],I=x.radius*Math.max(w,A)+1;if(!(l+I<-1024||l-I>1024||b+I<-1024||b-I>1024)){for(let z of a.pages)if(!(l+I<z.x||b+I<z.y||l-I>z.x+Le||b-I>z.y+Le)){if(!u.has(y)){let R=["tree","garden","grove","avenue"].includes(p[6])||["garden-lime","orchard-apple","garden-spruce"].includes(y);u.set(y,R?[[-.24,-.24,.24,.24]]:fi(x))}k1(z,l,b,Math.cos(f[h+3]),Math.sin(f[h+3]),w,A,u.get(y),x.top*f[h+6]>1.8?2:1)}}}for(let{offset:d,blocks:h}of a.pages)for(let l=0;l<h.length;l++)h[l]&&(a.data[d+4*l+1]=0)}}function E1(t,o){let r=[];for(let i of t.pages)r[i.offset/Jo]=i.blocks;function n(i,a){let c=t.locate(i,a);return c&&r[Math.floor(c/Jo)][c%Jo/4]===2}for(let i=0;i<o.length;i++){let a=o[i],c=32+i;a.row=c;for(let f=-1;f<=128;f++){let u=(f+.5)*Math.PI/64,d=Math.cos(u),h=Math.sin(u),l=.25;for(;l<16&&!n(a.x+l*d,a.y+l*h);)l+=.25;t.data[4*(f+1+c*xe)]=Math.round(l*255/16)}}}function dc(t,o,r,n,i){let{routes:a,posts:c}=ci(r,o.gardens,t.plan),f=c.map(([y,x,w])=>({x:y,y:x,z:o.surface.level(y,x)+(w==="arc"?5.15:3.45),type:w}));i&&f.push(i);let u=M1(a,f);T1(u),A1(t,o,r,n,u,f),E1(u,f);let{data:d,count:h,locate:l}=u;function b(y,x){let w=l(y,x);if(!(!w||d[w]<=17||d[w+1]<=35)){if(d[w+3]!==Qo.verge||c.some(([A,I])=>(A-y)**2+(I-x)**2<.32**2))return"sealed";if(d[w]>32&&d[w+1]>94)return"yard"}}let p=v1.filter(([y])=>a.some(x=>x.key===y));return{data:d,count:h,side:xe,lights:f,habitat:b,locate:l,visits:p,routes:a}}function R1(t){let o=t*t,r=new Uint8ClampedArray(o*4),n=new Float32Array(o),i=7721,a=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),c=14,f=16,u=Array.from({length:c*f},()=>[.14+.72*a(),.14+.72*a(),a()]);for(let h=0;h<t;h++)for(let l=0;l<t;l++){let b=(l+.5)/t*c,p=(h+.5)/t*f,y=Math.floor(b),x=Math.floor(p),w=1/0,A=1/0,I=0;for(let K=x-1;K<=x+1;K++)for(let O=y-1;O<=y+1;O++){let[H,B,C]=u[(O+c)%c+(K+f)%f*c],U=(b-O-H)**2+(p-K-B)**2;U<w?(A=w,w=U,I=C):U<A&&(A=U)}let z=Math.sqrt(w),R=Math.sqrt(A)-z,P=.49+.19*I,D=Math.min(1,Math.max(0,Math.min(R*.61-.012,P-z)*5.15)),L=D*(2-D),N=a()-.5,G=h*t+l;n[G]=.0017*N+(.012+.012*I)*L*(1-.77*w),r[G*4]=128*(.69+L*(.205+.405*I-.113*w)+.18*N),r[G*4+3]=255*(.96-L*(.12+.21*I)+.054*N)}let d=127*t/(2*2.56);for(let h=0;h<t;h++)for(let l=0;l<t;l++){let b=h*t+l;r[b*4+1]=128+(n[h*t+(l+1)%t]-n[h*t+(l+t-1)%t])*d,r[b*4+2]=128+(n[(h+1)%t*t+l]-n[(h+t-1)%t*t+l])*d}return new Uint8Array(r.buffer)}function pc(t,o){let r=t.createTexture(),n=o?128:256;t.bindTexture(t.TEXTURE_2D,r),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,n,n,0,t.RGBA,t.UNSIGNED_BYTE,R1(n)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR);let i=t.getExtension("EXT_texture_filter_anisotropic");return i&&t.texParameterf(t.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o?2:4,t.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D),r}var mc=`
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
`;var Un=6,gc=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,Po=gc+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${Un}];
uniform vec2 lampGainId[${Un}];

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
`;function S1(t){let o=[],r=0,n=(f,u,d)=>[Math.cos(f)*u,Math.sin(f)*u,d];function i(f,u,d,h){let l=u[0]-f[0],b=u[1]-f[1],p=u[2]-f[2],y=d[0]-f[0],x=d[1]-f[1],w=d[2]-f[2],A=b*w-p*x,I=p*y-l*w,z=l*x-b*y,R=Math.max(1e-8,Math.hypot(A,I,z));for(let P of[f,u,d])o.push(...P,A/R,I/R,z/R,h)}function a(f,u,d,h=0,l=10){for(let b=0;b<l;b++){let p=Math.PI*2*b/l+.33,y=Math.PI*2*(b+1)/l+.33,x=n(p,f,r),w=n(y,f,r),A=n(y,u,d),I=n(p,u,d);i(x,w,A,h),i(x,A,I,h)}r=d}r=-.24;let c=t?5.15:3.45;if(a(.178,.178,.12,1),a(.178,.122,.175),a(.122,.103,.55),a(.103,.117,.59,1),a(.117,.075,.66),a(.075,.049,c-.57),a(.052,.081,c-.52,1),a(.081,.071,c-.45),a(.071,.149,c-.27),t)a(.148,.173,c-.195,1),a(.173,.238,c-.073,2),a(.238,.21,c+.13,2),a(.21,.139,c+.216,2),a(.139,.337,c+.24),a(.337,.099,c+.37);else{a(.14,.221,c-.228,1,4),a(.221,.214,c-.2,0,4);let f=r;a(.207,.297,c+.218,2,4);for(let u=0;u<4;u++){let d=Math.PI*.5*u+.33,h=n(d-.075,.224,f),l=n(d+.075,.224,f),b=n(d+.058,.312,r),p=n(d-.058,.312,r);i(h,l,b,0),i(h,b,p,0)}a(.31,.323,c+.25,1,4),a(.323,.35,c+.272,0,4),a(.35,.073,c+.438,0,4)}return a(.082,.068,r+.068,1),a(.068,0,r+.103),new Float32Array(o)}var yc=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,F1=yc+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,P1=`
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
`,z1=`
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
`,I1=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function vc(t,o,r,{header:n,lens:i,skyVertex:a,shadowLight:c,depthFragment:f}){let u=new o(t,n+i+yc+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",f),d=new o(t,n+i+F1,n+i+c+P1),h=new o(t,n+i+z1,n+I1),l=new o(t,a,n+gc+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),b=pc(t,r),p=new Map;function y(x){if(!p.has(x)){let w=S1(x==="arc"),A=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,A),t.bufferData(t.ARRAY_BUFFER,w,t.STATIC_DRAW),p.set(x,{buffer:A,vertices:w.length/7})}return p.get(x)}return{compact:r,detailProgram(x,w){return new o(t,n+i+x,w?n+i+c+Po+w:f)},mesh:y,paving:b,depth:u,posts:d,glow:h,sky:l,dispose(){t.deleteTexture(b);for(let{buffer:x}of p.values())t.deleteBuffer(x);for(let x of[u,d,h,l])t.deleteProgram(x.program)}}}function bc(t,o,r){let n=t.createVertexArray(),i=t.createBuffer();if(t.bindVertexArray(n),o){t.bindBuffer(t.ARRAY_BUFFER,o.buffer);for(let a=0;a<3;a++)t.enableVertexAttribArray(a),t.vertexAttribPointer(a,a===2?1:3,t.FLOAT,!1,28,a*12)}return t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,new Float32Array(r),t.STATIC_DRAW),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,16,0),t.vertexAttribDivisor(3,1),t.bindVertexArray(null),{draw(){t.bindVertexArray(n),t.drawArraysInstanced(t.TRIANGLES,0,o?.vertices??6,r.length/4),t.bindVertexArray(null)},dispose(){t.deleteVertexArray(n),t.deleteBuffer(i)}}}var On=class{constructor(o,r,n,i,a){this.gl=o,this.programs=r,this.square=a;let{data:c,count:f,side:u,lights:d,habitat:h,visits:l}=i;this.visits=l,this.habitat=h,this.lights=d,this.barriers=d.filter(p=>!p.id&&p.type!=="pendant").map(({x:p,y})=>[p,y,p,y,.15]),this.field=o.createTexture();let b=o.TEXTURE_2D_ARRAY;o.bindTexture(b,this.field),o.texImage3D(b,0,o.RGBA8,u,u,f,0,o.RGBA,o.UNSIGNED_BYTE,c),o.texParameteri(b,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(b,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(b,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(b,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),this.groups=new Map;for(let p of["lantern","arc"]){let y=d.filter(x=>x.type===p).flatMap(({x,y:w})=>[x,w,n.surface.level(x,w),0]);y.length&&this.groups.set(p,bc(o,r.mesh(p),y))}d.length&&(this.halo=bc(o,null,d.flatMap(({x:p,y,z:x,type:w})=>[p,y,x,+(w==="lantern")])))}pools=new Float32Array(Un*4);gains=new Float32Array(Un*2);prepare(o,r){if(this.night=r,this.active=0,!r||!this.lights.length)return;let[n,i,a]=o.eye,c=this.programs.compact?70:120,f=this.lights.map(u=>({...u,d:Math.hypot(n-u.x,i-u.y,a-u.z)})).filter(u=>u.d<c).sort((u,d)=>u.d-d.d).slice(0,this.programs.compact?4:Un);for(let u of f){let d=this.active++;this.pools.set([u.x,u.y,u.z,u.type==="lantern"?-u.row:u.row],d*4),this.gains.set([Math.min(1,(c-u.d)/(c*.32)),u.id??0],d*2)}}bind(o,r=!1){let n=this.gl;n.uniform1i(o.at("nocturne"),Number(this.night)),n.uniform1i(o.at("litCount"),this.active),this.active&&(n.uniform4fv(o.at("pools[0]"),this.pools),n.uniform2fv(o.at("lampGainId[0]"),this.gains)),n.activeTexture(n.TEXTURE8),n.bindTexture(n.TEXTURE_2D_ARRAY,this.field),n.uniform1i(o.at("blocks"),8),r&&(o.sampler("roundStone",9,this.programs.paving),n.uniform1i(o.at("sobornaya"),+!!this.square),o.sampler("squareMap",10,this.square?.texture??this.programs.paving))}draw(o,r,n=!1){if(this.square?.draw(o,r,n),!this.lights.length)return;let i=this.gl,a=n?this.programs.depth:this.programs.posts;a.use(o,r.centre,r.span),n||(i.uniform1i(a.at("nocturne"),Number(this.night)),a.sampler("shade",3,r.shadows.depth));for(let[c,f]of this.groups)n||i.uniform1i(a.at("electric"),+(c==="arc")),f.draw()}glow(o,r){if(!this.night||!this.halo)return;let n=this.gl;this.programs.glow.use(o,r.centre,r.span),n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),this.halo.draw(),n.blendFunc(n.ONE,n.ZERO),n.disable(n.BLEND),n.depthMask(!0)}dispose(){this.square?.dispose(),this.gl.deleteTexture(this.field),this.halo?.dispose();for(let o of this.groups.values())o.dispose()}};var zo=Math.PI,Xr=2*zo,hi=2.39996323,Ze=3;function tn(t){let o=Math.imul(t^t>>>16,73244475);return o=Math.imul(o^o>>>16,73244475),((o^o>>>16)>>>0)/4294967296}function Io(t){let o=t|0;return()=>(o^=o<<13,o^=o>>>17,o^=o<<5,(o>>>0)/4294967296)}var _t=(t,o)=>t.map((r,n)=>r+o[n]),we=(t,o)=>t.map(r=>r*o),Ce=(t,o,r)=>t.map((n,i)=>n+(o[i]-n)*r),je=(t,o)=>t.map((r,n)=>r-o[n]),Hr=([t,o,r],[n,i,a])=>[o*a-r*i,r*n-t*a,t*i-o*n],qe=t=>we(t,1/Math.max(1e-4,Math.hypot(...t))),Lt=(t,o,r)=>[Math.cos(t)*o,Math.sin(t)*o,r],Vn=[0,0,1],_o={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},Me=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function en(t,o){let[r,n,i,a,c]=_o[t],f=Io(83409+o*2307+t.charCodeAt(0)*161),u=(B,C)=>B+(C-B)*f(),d=t==="hanging",h=t==="slender",l=t==="spire",b=t==="open",p=t==="fruit",y=t==="thicket",x=i*(.85+.13*o),w=a*(.94+.087*o),A=[],I=[];function z(B,C,U){A.push({points:B,radii:C,order:U})}function R(B,C,U,nt,J){let rt=[],at=l?4:6;for(let Z=0;Z<at;Z++){let ut=Z%2===0?1:-1,ft=Z===0?0:ut*u(.44,1.69)*(1+Z*.08),pt=nt+(Z===0?.1:u(-.89,.74)),vt=U*u(.66,1.14)*(Z>3?.78:1),mt=Lt(C+ft,Math.cos(pt)*vt,Math.sin(pt)*vt),It=Lt(C+ft+zo/2,1,0),Rt=Z===0?u(-.28,.28):ut*u(.15,1.12),Yt=_t(we(It,Math.cos(Rt)),we(qe(Hr(mt,It)),Math.sin(Rt)));rt.push({forward:mt,across:we(Yt,vt*u(.455,.689)),bend:vt*(J+u(.08,.31)),tile:f()>.5?1:0,gain:u(.8,1.15)})}I.push({p:B,sprays:rt})}let P=u(0,Xr),D=u(.07,.22)*n*(l?.38:1),L=B=>{let C=Math.max(0,B/r);return _t(Lt(P,D*C,B),Lt(P+1.97,n*(p?.096:.057)*Math.sin(9*C+o)*Math.min(1,C*3.9),0))},N=B=>w*Math.pow(Math.max(.001,1-B),.76),G=l?.995:b?.891:t==="fruit"?.665:.823,K=[-.62,0,.11,Math.min(.44,.76*x*r),x*r];for(let B=1;B<=7;B++)K.push(r*(x+(G-x)*B/7));let O=K.map(L),H=B=>{let C=K.findIndex(U=>U>=B);return C<1?C<0?O.at(-1):O[0]:Ce(O[C-1],O[C],(B-K[C-1])/(K[C]-K[C-1]))};z(O,K.map((B,C)=>C<4?w*[1.39,1.57,1.3,1.065][C]:N(B/r/G)),0);for(let B=0;B<6;B++){let C=P+B*hi,U=w*u(1.8,2.45);z([_t(L(.23),Lt(C,w*.54,u(.04,.27))),Lt(C,U*.53,.09),Lt(C,U,-.1)],[w*.53,w*.43,.014],1)}if(l||b){for(let B=0;B<c;B++){let C=B/c,U=l?6:5;for(let nt=0;nt<U;nt++){let J=r*(x+(G-x)*C)+u(-.023,.023)*r,rt=P+hi*B+Xr*nt/U+u(-.24,.24),at=n*u(.61,.87)*(l?1-.89*C:.96-.42*C*C),Z=H(J),ut=r*(l?-.006-.031*Math.min(1,C*5)+.055*C:u(.05,.115)),ft=_t(Z,Lt(rt-.12,at*.48,ut*.47-(l?.31:.12))),pt=_t(Z,Lt(rt,at,ut));z([Z,ft,pt],[.063*(1-.64*C),.031,.006],2);let vt=n*(l?.36:.426)*(1-.57*C);R(Ce(ft,pt,.43),rt,vt,l?.14:.53,l?.23:.04),C<.87&&R(ft,rt+u(-.6,.6),vt*.93,l?-.24:.24,.16)}}R(H(r*(G-.046)),P,n*.24,1.34,0)}else for(let B=0;B<c;B++){let C=B/(c-1),U=P+hi*B+u(-.37,.37),nt=r*(x+C*(G-x)*.94),J=r*(x+(y?.24:.182)+C*(.896-x-(y?.24:.182))+u(-.057,.057)),rt=n*u(.615,.8)*(1-(p?.61:.81)*Math.pow(C,p?2.85:3.45)),at=H(nt),Z=_t(L(J),Lt(U,rt,0)),ut=u(-.184,.184)*rt,ft=_t(Ce(at,Z,.29),Lt(U+zo/2,ut*.68,u(-.052,.168)*rt)),pt=_t(Ce(at,Z,.62),Lt(U+zo/2,ut,u(-.12,.16)*rt)),vt=Math.min(w*u(.46,.663)*(1-.57*C),.775*N(nt/r/G));z([at,ft,pt,Z],[vt,vt*.77,vt*.46,.016],2);let mt=n*(h?.443:p?.371:.34)*u(.86,1.15),It=d?-.81:h?-.18:C*.65-.02;R(Z,U,mt,It,d?.39:.1);for(let Rt=0;Rt<4;Rt++){let Yt=Rt===0?ft:Rt===1?pt:Ce(pt,Z,Rt===2?.39:.74),bt=U+(Rt%2?1:-1)*u(.63,1.38),oe=r*(Rt<2?u(.069,.157):u(-.028,.086))*(1-.53*C),Xe=_t(Yt,Lt(bt,n*u(.17,.319)*(1-.46*C),oe)),Qt=_t(Ce(Yt,Xe,.49),Lt(bt+.93,mt*.097,u(-.115,.116)));if(z([Yt,Qt,Xe],[vt*(Rt<2?.47:.27),vt*.177,.008],3),R(Xe,bt,mt*u(.77,1.17),It+u(-.51,.42),d?.47:.13),Rt%2===0||!y&&Rt===1){let se=_t(Qt,Lt(U-.44,mt*.534,mt*.21));z([Qt,se],[.022,.007],4),R(se,U-.44,mt*.84,It+.39,.13)}}}return{name:t,h:r,r:n,branch:A,shoots:I,spruce:l,pine:b,narrow:h,droop:d,thicket:y}}function Wr(t,o){let{h:r,r:n,narrow:i,spruce:a,pine:c,droop:f,branch:u,shoots:d}=t,h=[],l=[];function b(R,P,D,L,N,G,K){let O=h.length/11;return h.push(...R,...P,D,L,N,G,K),O}function p(R,P,D,L){l.push(R,P,D,P,L,D)}function y({points:R,radii:P,order:D}){let L=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][o][D];if(!L)return;if(o===0&&(D===0||D===2||D===3)){let B=[],C=[];for(let U=0;U<R.length;U++)if(U>0&&U+1<R.length&&(D!==0||U>2))for(let nt of[-.23,0,.23]){let J=nt>0?U+1:U-1,rt=Ce(R[U-1],R[U+1],.5),at=je(rt,R[U]),Z=Math.min(.139,.68*P[U]/Math.max(.001,Math.hypot(...at)));B.push(nt===0?_t(R[U],we(at,Z)):Ce(R[U],R[J],Math.abs(nt))),C.push(nt===0?P[U]*(D===0?1.029:1.103):P[U]*.77+P[J]*.23)}else B.push(R[U]),C.push(P[U]),U===0&&D===2&&(B.push(Ce(R[0],R[1],.16)),C.push(P[0]*1.073));R=B,P=C}let N=R.map((B,C)=>C).filter(B=>o===0||B===0||B===R.length-1||(D===0?B===3||B>=4&&(B-4)%o===0:o===1&&B===2)),G,K,O=0,H=Math.max(1,Math.round(Xr*P[0]/1.25));for(let[B,C]of N.entries()){let U=qe(je(R[N[Math.min(B+1,N.length-1)]],R[N[Math.max(0,B-1)]]));G||(G=Math.abs(U[2])>.85?[0,1,0]:Vn);let nt=qe(Hr(U,G));G=qe(Hr(nt,U)),B&&(O+=Math.hypot(...je(R[C],R[N[B-1]])));let J=h.length/11;for(let rt=0;rt<=L;rt++){let at=Xr*rt/L,Z=_t(we(G,Math.cos(at)),we(nt,Math.sin(at))),ut=D===0?1+(.036+.127*Math.max(0,1-Math.abs(R[C][2])*1.67))*Math.sin(at*5+C*.27):1,ft=_t(R[C],we(Z,P[C]*ut)),pt=Z;if(D===2&&O<P[0]*3.4){let vt=qe([ft[0]-R[0][0],ft[1]-R[0][1],0]),mt=Math.min(1,Math.max(0,(O/P[0]-.88)/2.52));pt=qe(Ce(vt,Z,.12+.88*mt*mt*(3-2*mt)))}b(ft,pt,H*rt/L,O*.532,i?1:0,.79+.17*Math.min(1,Math.max(0,ft[2])),0),B&&rt&&p(K+rt-1,K+rt,J+rt-1,J+rt)}K=J}}function x(R,P,D,L,N,G,K){let O=_t(_t(R,P),[0,0,-L]),H=(rt,at,Z,ut)=>{rt[2]<.45&&(rt=[rt[0],rt[1],.05+.4*Math.exp((rt[2]-.45)/.4)]);let ft=rt[2]/r,pt=[rt[0]/n,rt[1]/n,(ft-.58)*2.43],vt=qe(_t(pt,[0,0,.19])),mt=Math.min(1,Math.max(0,.19+ft*.52+Math.hypot(...pt)*.36));return b(rt,vt,at,Z,N,G*(.46+.63*mt),ut)},B=we(D,.78),C=H(je(R,B),0,0,0),U=H(_t(R,B),1,0,0),nt=H(je(O,D),0,1,1),J=H(_t(O,D),1,1,1);if(K){let rt=_t(Ce(R,O,.52),[0,0,L*.54]),at=H(je(rt,D),0,.52,.42),Z=H(_t(rt,D),1,.52,.42);p(C,U,at,Z),p(at,Z,nt,J)}else p(C,U,nt,J)}let w=a||c?5:f?4:i?3:2;if(o===4){let R=a?.27:c?.72:.62;for(let D=0;D<2;D++){let L=Lt(D*zo/2,n*1.32,0),N=[0,0,-.03*r],G=[0,0,r*1.13],K=(O,H,B)=>b(O,qe([O[0]/n,O[1]/n,B*1.5-.45]),H,B,7+Object.keys(_o).indexOf(t.name),.91,0);p(K(je(N,L),0,0),K(_t(N,L),1,0),K(je(G,L),0,1),K(_t(G,L),1,1))}let P=(D,L)=>b([2*n*D,2*n*L,r*R],qe([D,L,.45]),D+.5,L+.5,6,.98,0);p(P(-.5,-.5),P(.5,-.5),P(-.5,.5),P(.5,.5))}if(o<4)for(let R of u){if(y(R),o===3&&R.order===2||o===2&&R.order===3){let G=R.points[0],K=R.points.at(-1),O=qe(je(K,G)),H=we(qe(Hr(O,Vn)),R.radii[0]),B=b(_t(G,H),Vn,0,0,0,1,0);b(je(G,H),Vn,1,0,0,1,0),b(K,Vn,.5,1,0,1,0),b(_t(G,[0,0,R.radii[0]]),H,0,0,0,1,0),b(je(G,[0,0,R.radii[0]]),H,1,0,0,1,0),l.push(B,B+1,B+2,B+3,B+4,B+2)}if(o!==3||R.order!==2)continue;let P=R.points.at(-1),D=Math.atan2(P[1],P[0]),L=(a?.429:c?.53:.637)*n*(a?1-.62*P[2]/r:1),N=_t(P,Lt(D,-L*.485,-L*.65));x(N,Lt(D,L*.58,L*1.53),Lt(D+zo/2,L,0),0,6,.94,!1),x(_t(N,Lt(D,-L*.5,L*.8)),Lt(D,L*1.81,L*.12),Lt(D+zo/2,L*.91,L*.38),.14,6,.91,!1),!a&&!c&&(x(_t(N,Lt(D+1.1,L*.46,.31*L)),Lt(D+.41,L*.88,L*1.12),Lt(D-.46,L*.87,0),.22,6,1,!1),x(_t(N,Lt(D-.92,L*.54,L*.63)),Lt(D-1.4,.91*L,.57*L),Lt(D-.27,L*.83,-.3*L),0,6,.95,!1))}for(let R=0;o<3&&R<d.length;R++){let{p:P,sprays:D}=d[R],L=o===2?3:o===1?Math.min(5,D.length):D.length;for(let N=0;N<L;N++){let{forward:G,across:K,bend:O,gain:H,tile:B}=D[N],C=o===2?1.079:o===1?1.037:1;x(P,we(G,C),we(K,o===2?1.32:C),O,w===2?w+B:w,H,o===0&&N<4)}}let A=h.length/11;if(A>65535)throw new RangeError("Oversized tree mesh");let I=new Float32Array(A*7),z=new Int8Array(I.buffer);for(let R=0;R<A;R++){let P=R*11,D=R*28;for(let L=0;L<3;L++)I[7*R+L]=h[P+L],z[D+12+L]=Math.round(h[P+3+L]*127);z[D+15]=Math.round(h[P+10]*127),I[7*R+4]=h[P+6],I[7*R+5]=h[P+7],z[D+24]=h[P+8],z[D+25]=Math.min(255,Math.round(h[P+9]*192))}return{data:I,indices:new Uint16Array(l)}}var xc=t=>"rgb("+t.map(Math.round).join(",")+")";function _1(t,o){let r=Io(o?1729:914),n=t.canvas.width,i=t.createImageData(n,n),a=Float32Array.from({length:256*256},()=>r());function c(u,d,h,l){u*=h,d*=l;let b=Math.floor(u),p=Math.floor(d),y=(x,w)=>a[(x&h-1)+((w&l-1)<<8)];return((1-u+b)*y(b,p)+(u-b)*y(b+1,p))*(1-d+p)+((1-u+b)*y(b,p+1)+(u-b)*y(b+1,p+1))*(d-p)}let f=new Float32Array(n);for(let u=0;u<n;u++){for(let d=0;d<n;d++){let h=d/n,l=u/n,b=h+.044*c(h,l,8,4)+.013*c(h,l,32,16)+.003*c(h,l,128,32),p=l+.013*c(h,l,8,16),y=Math.abs(c(b,p,32,8)-.48),x=c(b,p,64,16),w=.5+.5*Math.tanh((x-.43)*11),A=c(b,p,128,32),I=c(h,p,16,128);f[d]=o?.81+.16*I-.52*Math.max(0,1-y*5)*Math.pow(A,2)-.51*Math.max(0,I-.74)*3.6:.22+.185*c(b,p,8,4)+.315*Math.min(1,y*7)+.167*w+.18*A+.129*(r()-.5)}for(let d=0;d<n;d++){let h=4*(d+u*n);i.data[h]=f[d]*255,i.data[h+1]=c(d/n,u/n,16,32)*255,i.data[h+2]=128+260*(f[(d+1)%n]-f[(d+n-1)%n]),i.data[h+3]=255}}t.putImageData(i,0,0)}function D1(t,o){let r=Io(751*o+331),n=o===5,i=o===4,a=Math.PI*2,c=(d,h,l,b,p,y)=>{t.lineWidth=p,t.strokeStyle=y,t.beginPath(),t.moveTo(d,h),t.lineTo(l,b),t.stroke()},f="rgb(87,76,48)";function u(d,h,l,b,p){let y=b*Math.cos(l),x=b*Math.sin(l),w=n?.081:i?.125:.24+r()*.16,A=y*w,I=x*w,z=p*(.59+r()*.64);t.fillStyle=xc([z*(.86+r()*.259),z,z*(.73+r()*.53)]),t.beginPath(),t.moveTo(d,h),t.quadraticCurveTo(d+y*.17-I*1.69,h+x*.17+A*1.69,d+y,h+x),t.quadraticCurveTo(d+y*.4+I*1.39,h+x*.4-A*1.39,d,h),t.fill(),!n&&b>9&&(c(d,h,d+y*.78,h+x*.78,.61,"rgba(248,251,147,.44)"),t.fillStyle="rgba(18,30,19,.21)",t.beginPath(),t.moveTo(d,h),t.lineTo(d+y,h+x),t.quadraticCurveTo(d+y*.4+I*1.39,h+x*.4-A*1.39,d,h),t.fill())}for(let d=0;d<16;d++){let h=d/16,l=128+Math.sin(h*6)*5,b=h*226,p=128+Math.sin((d+1)/16*6)*5,y=(d+1)/16*226;c(l,b,p,y,3.3-2.8*h,f);let w=(d%2===0?1:-1)*(n?.87:1)*Math.min(103,(d===15?13:59+45*r())*Math.sin(.4+h*2.37)),A=Math.min(220-b,n?49:32+35*r()),I=n?17:10;for(let z=0;z<I;z++){let R=z/I,P=l+w*R,D=b+A*R*R*.34+A*.66*R,L=l+w*(R+1/I),N=b+A*(R+1/I)*(.66+.34*(R+1/I));c(P,D,L,N,1.6-R,f);let G=z%2===0?1:-1,K=Math.atan2(N-D,L-P)+G*(.39+.74*r()),O=n?16+10*r():9+11*r(),H=L+Math.cos(K)*O*.7,B=N+Math.sin(K)*O*.7;n||c(L,N,H,B,.93,f);let C=165+r()*38+15*R;for(let U=0;U<(n?3:6);U++){let nt=U*.16,J=U%2===0?1:-1;u(L+(H-L)*nt,N+(B-N)*nt,K+J*r()*(n?.55:1.26),O*(.57+.46*r()),C)}}}for(let d=0;d<21;d++)u(125+r()*10,220+r()*8,a*r(),9+r()*9,201)}function L1(t,o){let r=Io(193885);function n(h,l,b,p){for(let y=0;y<48;y++){let x=r()*6.283,w=r()**.64*b,A=p*(.61+r()*.643)-Math.sin(x)*w*.86;t.fillStyle=xc([A*.99,A,A*.98]),t.beginPath(),t.ellipse(h+Math.cos(x)*w,l+Math.sin(x)*w,b*(.09+r()*.21),b*(.102+r()*.206),x,0,6.2832),t.fill()}}if(!o){for(let h=0;h<46;h++){let l=h*2.39996,b=82*Math.sqrt(h/46)*(.8+.24*r());n(128+Math.cos(l)*b,128+Math.sin(l)*b,21+r()*12,169+r()*38)}return}let{branch:i,shoots:a,r:c,h:f}=o,u=h=>128+h[0]*96/c,d=h=>(h[2]/f+.03)*220;t.strokeStyle="rgb(129,88,81)";for(let{points:h,radii:l,order:b}of i)if(!(b===1||b>2)){t.beginPath();for(let p of h)t.lineTo(u(p),d(p));t.lineWidth=Math.max(1.6,l[0]*99/c),t.stroke()}for(let{p:h,sprays:l}of a){let b=l[0].forward,p=Math.hypot(...b)*92/c;n(u(h)+b[0]*38/c,d(h)+b[2]*90/f,p*.73,139+58*h[2]/f+r()*26)}}function wc(t,o){let r=o?128:256,n=document.createElement("canvas");n.width=n.height=r;let i=n.getContext("2d",{willReadFrequently:!0}),a=t.createTexture(),c=t.TEXTURE_2D_ARRAY;t.bindTexture(c,a);let f=Object.keys(_o);t.texStorage3D(c,1+Math.log2(r),t.RGBA8,r,r,f.length+7);for(let u=0;u<f.length+7;u++){i.setTransform(r/256,0,0,r/256,0,0),i.clearRect(0,0,256,256),u<2?_1(i,u===1):u<6?D1(i,u):L1(i,u===6?null:en(f[u-7],0));let d=i.getImageData(0,0,r,r).data;for(let h=0;h<d.length;h+=4){let l=d[h+3]/255;d[h]*=l,d[h+1]*=l,d[h+2]*=l}t.texSubImage3D(c,0,0,0,u,r,r,1,t.RGBA,t.UNSIGNED_BYTE,d)}return t.generateMipmap(c),t.texParameteri(c,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(c,t.TEXTURE_MAG_FILTER,t.LINEAR),t.bindTexture(c,null),a}var di=64,po=t=>Math.floor(t/di),kc=(t,o)=>po(t)+po(o)*1024,pi=Object.keys(_o),Do=13,Yr=pi.length*Ze;function j1(t,o,r){let n=new Map,i=ci(o,r,t).routes;for(let a of r)for(let[,c,f]of t.gardens[a].ways)i.push({width:c,points:f});for(let{width:a,points:c}of i){let f=a*.5+.21;for(let u=1;u<c.length;u++){let[d,h]=c[u-1],[l,b]=c[u],p=l-d,y=b-h,x={a:d,b:h,dx:p,dy:y,sq:Math.max(.01,p*p+y*y),margin:f*f};for(let w=po(Math.min(d,l)-f);w<=po(Math.max(d,l)+f);w++)for(let A=po(Math.min(h,b)-f);A<=po(Math.max(h,b)+f);A++){let I=w+1024*A;n.has(I)||n.set(I,[]),n.get(I).push(x)}}}return(a,c)=>{let f=n.get(kc(a,c));if(!f)return!1;for(let{a:u,b:d,dx:h,dy:l,sq:b,margin:p}of f){let y=Math.max(0,Math.min(1,((a-u)*h+(c-d)*l)/b));if((a-u-y*h)**2+(c-d-y*l)**2<p)return!0}return!1}}function Ac(t,o,r,n,i,a,c){if(o>=2026)return;let f=j1(t.plan,o,r),u=new Map,d=new Set;for(let{key:h,rows:l,form:b}of t.groups){let p=Me.get(h);if(!p)continue;let[y,x,w,A,I]=p,[z,R]=_o[y],P=pi.indexOf(y);for(let D of l){let L=16*D;if(o<n[L+11]||o>=n[L+15])continue;let N=n[L],G=n[L+1],K=n[L+2],O=!a(D)[6].startsWith("green-");if(i.level(N,G)<=.18||O&&(f(N,G)||!c.free(N,G,0))){d.add(D);continue}let H=tn(D),B=tn(D+8712)-.5,C=x*n[L+4],U=b.top*n[L+6],nt=n[L+3]+(H-.5)*.93,J=P*Ze+Math.floor(H*Ze),rt=C/R,at=U/z,Z=[N,G,K,D,Math.cos(nt),Math.sin(nt),rt,at,w*Math.sqrt(n[L+8])*(1+.31*B),A*Math.sqrt(n[L+9])*(1+.17*B),I*Math.sqrt(n[L+10])*(1-.24*B),B],ut=kc(N,G),ft=u.get(ut);ft||(ft={x:(po(N)+.5)*di,y:(po(G)+.5)*di,low:K,high:K,rows:[]},u.set(ut,ft)),ft.low=Math.min(ft.low,K-1),ft.high=Math.max(ft.high,K+1.16*U),ft.rows.push({x:N,y:G,z:K+U*.52,radius:Math.hypot(U*.62,C*1.38),scale:(.88+.24*tn(D+201))*Math.min(1.21,.56+U*.036),batch:J,data:Z})}}return{blocks:Array.from(u.values()),omitted:d}}var ui=[22,50,87,195];function q1(t,o,r){let n=t/(o*(r?.74:1));for(let i=0;i<ui.length;i++){let a=n/ui[i];if(a<=.946)return i;if(a<1.054)return i+(a-.946)/.108}return ui.length}function C1(t,o,r,n,i,a){let c=[],f=0;function u(w,A,I){let z=w*Yr+(w===4?A.batch-A.batch%Ze:A.batch);(c[z]??=[]).push(A.data,I),f++}let[d,h,l]=o.eye,b=a&&l<110;for(let w of t.blocks){let{x:A,y:I,low:z,high:R,rows:P}=w;if(i){let D=1.42*i.span+165;if(Math.abs(A-i.centre[0])>D||Math.abs(I-i.centre[1])>D)continue}else if(!Number.isFinite(r(o,A,I,(z+R)*.5,Math.hypot(65,(R-z)*.5))))continue;for(let D of P){if(!i&&!Number.isFinite(r(o,D.x,D.y,D.z,D.radius)))continue;let L=Math.sqrt((d-D.x)**2+(h-D.y)**2+(l-D.z)**2);if(!i&&b&&L>780)continue;let N=q1(L,D.scale,n);if(i)u(Math.max(i.span>490?4:2,Math.round(N)),D,1);else{let G=Math.floor(N),K=1-(N-G);u(G,D,K),K<1&&u(G+1,D,-K)}}}let p=new Float32Array(f*Do),y=[],x=0;for(let w=0;w<c.length;w++){if(!c[w])continue;let A=c[w];y.push({index:w,first:x,count:A.length/2});for(let I=0;I<A.length;I+=2){let z=x++*Do;p.set(A[I],z),p[z+Do-1]=A[I+1]}}return{ranges:y,packed:p}}var Mc=`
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
}`,Tc=`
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
`,B1=`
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
}`,Kr=class{constructor(o,r,n,i){let{header:a,lens:c,air:f,shadowLight:u}=i;this.gl=o,this.compact=n,this.meshes=new Map,this.stems=new Map;try{this.main=new r(o,a+c+Mc,a+c+f+u+Po+Tc+B1),this.shadow=new r(o,a+`#define SHADOW
`+c+Mc,a+Tc+"void main(){surfaceColour();}"),this.sprays=wc(o,n),this.instances=o.createBuffer()}catch(d){throw this.dispose(),d}}mesh(o){if(this.meshes.has(o))return this.meshes.get(o);let r=this.gl,n=o%Yr;this.stems.has(n)||this.stems.set(n,en(pi[Math.floor(n/Ze)],n%Ze));let i=this.stems.get(n),{data:a,indices:c}=Wr(i,Math.floor(o/Yr)),f=r.createVertexArray(),u=r.createBuffer(),d=r.createBuffer();r.bindVertexArray(f),r.bindBuffer(r.ARRAY_BUFFER,u),r.bufferData(r.ARRAY_BUFFER,a,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,d),r.bufferData(r.ELEMENT_ARRAY_BUFFER,c,r.STATIC_DRAW);for(let l=0;l<8;l++)r.enableVertexAttribArray(l);r.vertexAttribPointer(0,3,r.FLOAT,!1,28,0),r.vertexAttribPointer(1,4,r.BYTE,!0,28,12),r.vertexAttribPointer(2,2,r.FLOAT,!1,28,16),r.vertexAttribPointer(3,2,r.UNSIGNED_BYTE,!1,28,24);for(let l=4;l<8;l++)r.vertexAttribDivisor(l,1);let h={vao:f,points:u,elements:d,count:c.length};return this.meshes.set(o,h),h}draw(o,r,n,i,{shadow:a=!1,picking:c=!1,moving:f=!1,selected:u=0,pixel:d}={}){let h=this.gl,l=a?this.shadow:this.main,b=c?n.trees:C1(o,r,i,this.compact,a?n:null,f);if(!a&&!c&&(n.trees=b,b.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!b?.packed.length)return!1;l.use(r,n.centre,n.span),a||(n.street.bind(l),l.sampler("shade",3,n.shadows.depth),h.uniform1i(l.at("picking"),Number(c)),h.uniform1i(l.at("selected"),u),c&&h.uniform2fv(l.at("pickPixel"),d),h.uniform1f(l.at("clockTime"),b.time)),h.activeTexture(h.TEXTURE10),h.bindTexture(h.TEXTURE_2D_ARRAY,this.sprays),h.uniform1i(l.at("sprays"),10),h.bindBuffer(h.ARRAY_BUFFER,this.instances),h.bufferData(h.ARRAY_BUFFER,b.packed,h.STREAM_DRAW);for(let{index:p,first:y,count:x}of b.ranges){let{vao:w,count:A}=this.mesh(p);h.bindVertexArray(w),h.bindBuffer(h.ARRAY_BUFFER,this.instances);for(let I=0;I<3;I++)h.vertexAttribPointer(4+I,4,h.FLOAT,!1,4*Do,y*Do*4+I*16);h.vertexAttribPointer(7,1,h.FLOAT,!1,4*Do,y*Do*4+48),h.drawElementsInstanced(h.TRIANGLES,A,h.UNSIGNED_SHORT,0,x)}return h.bindVertexArray(null),b.ranges[0].index<Yr&&!!b.time}dispose(){let o=this.gl;for(let{vao:r,points:n,elements:i}of this.meshes.values())o.deleteVertexArray(r),o.deleteBuffer(n),o.deleteBuffer(i);this.meshes.clear(),this.stems.clear(),this.main&&o.deleteProgram(this.main.program),this.shadow&&o.deleteProgram(this.shadow.program),this.sprays&&o.deleteTexture(this.sprays),this.instances&&o.deleteBuffer(this.instances)}};function Zr(t,o){let r=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],i=t.length/7;for(let d=0;d<t.length;d+=7)for(let h=0;h<3;h++)r[h]=Math.min(r[h],t[d+h]),n[h]=Math.max(n[h],t[d+h]);let a=n.map((d,h)=>d-r[h]),c=Math.max(...a),f=new Float32Array(t.length+42);f.set(t);for(let d=0;d<t.length;d+=7)for(let h=0;h<3;h++)f[d+h]=(2*f[d+h]-r[h]-n[h])/c;let u=t.length;for(let[d,h]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])f.set([d,h,-a[2]/c-.002,0,0,0,-1],u),u+=7;return{vertices:f,count:i,angle:o}}function Ec(t,o){let[r,,n,i,a]=Me.get(t),c=en(r,Math.floor(tn(o)*Ze)),{data:f,indices:u}=Wr(c,0),d=new Uint8Array(f.buffer),h=[],l=Io(o+4127),b=c.narrow?[.77,.74,.69]:[.362,.299,.238];for(let x of u){if(d[28*x+24]>=2)continue;let w=7*x,A=Math.max(-.025,f[w+2]),I=d[28*x+25]/192;h.push(f[w],f[w+1],A,b[0]*I,b[1]*I,b[2]*I,.02)}let p=c.pine||c.spruce,y=p?6:5;for(let{p:x,sprays:w}of c.shoots)for(let{forward:A,across:I,bend:z,gain:R}of w){let P=(N,G,K=0)=>{let O=x.map((H,B)=>H+A[B]*N+I[B]*G);return O[2]=Math.max(.05,O[2]+K-z*N*N),O},D=(N,G)=>h.push(...N,n*G,i*G,a*G,.015),L=R*(.63+.49*x[2]/c.h+.17*Math.hypot(x[0],x[1])/c.r);D(P(0,-.021),.52),D(P(0,.021),.52),D(P(1,0),.81);for(let N=0;N<2*y;N++){let G=.08+N*.74/(2*y),O=(N%2===0?1:-1)*(p?.56:.78)*(.67+.46*l())*Math.sin(.66+2.42*G),H=p?.071:c.droop?.09:.123,B=G+(p?.074:.116),C=(l()-.53)*.23,U=P(G,0),nt=P(B-H,O*.52,C),J=P(B+H,O*.52,C+.062),rt=P(B+.126,O,C+.025),at=L*(.68+.43*l());D(U,at*.8),D(nt,at),D(J,at*.96),D(nt,at),D(J,at*.96),D(rt,at*1.24)}}return Zr(h,24)}var ot={matte:0,iron:1,glass:2,blade:3,wood:4},$e=10,mi=([t,o,r],[n,i,a])=>[t-n,o-i,r-a],bi=([t,o,r],[n,i,a])=>[o*a-r*i,r*n-t*a,t*i-o*n],gi=t=>{let o=Math.hypot(...t)||1;return[t[0]/o,t[1]/o,t[2]/o]};function lt(t,o){return[t[0]*o,t[1]*o,t[2]*o]}var Pt=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(o,r,n,i,a=ot.matte,c=i){let f=gi(bi(mi(r,o),mi(n,o)));this.vertices.push(...o,...f,...i,a,...r,...f,...i,a,...n,...f,...c,a)}quad(o,r,n,i,a,c){this.triangle(o,r,n,a,c),this.triangle(o,n,i,a,c)}box(o,r,n,i){let a=c=>[o[0]+((c&1)-.5)*r[0],o[1]+((c>>1&1)-.5)*r[1],o[2]+((c>>2&1)-.5)*r[2]];for(let[c,f,u,d]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(a(c),a(f),a(u),a(d),n,i)}tube(o,r,n,i,a,c=ot.matte,f=8){let u=gi(mi(r,o)),d=gi(bi(Math.abs(u[2])>.94?[0,1,0]:[0,0,1],u)),h=bi(u,d),l=(b,p,y)=>{let x=(y+.5)*2*Math.PI/f,w=p*Math.cos(x),A=p*Math.sin(x);return[b[0]+w*d[0]+A*h[0],b[1]+w*d[1]+A*h[1],b[2]+w*d[2]+A*h[2]]};for(let b=0;b<f;b++){let p=l(o,n,b),y=l(o,n,b+1),x=l(r,i,b+1),w=l(r,i,b);n>0&&this.triangle(p,y,x,a,c),i>0&&this.triangle(p,x,w,a,c)}}turn(o,r,n,i=10){for(let a=1;a<n.length;a++){let[c,f]=n[a-1],[u,d,h,l]=n[a];this.tube([o,r,c],[o,r,u],f,d,h,l,i)}}};function on([t,o],r){let n=Math.cos(r),i=Math.sin(r);return(a,c)=>[t+a*n-c*i,o+a*i+c*n]}function Te(t,o,r,n){let i=on(t,o),a=r/2,c=n/2;return[i(-a,-c),i(a,-c),i(a,c),i(-a,c)]}var Mt={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function yi(t,[o,r,n],i,a,c,f){let u=i/2,d=a/2,h=n+c,l=[o-u,r-d,n],b=[o+u,r-d,n],p=[o+u,r+d,n],y=[o-u,r+d,n],x=Math.max(0,u-d*.81),w=[o-x,r,h],A=[o+x,r,h];t.quad(l,b,A,w,f,ot.iron),t.triangle(b,p,A,lt(f,.92),ot.iron),t.quad(p,y,w,A,f,ot.iron),t.triangle(y,l,w,lt(f,.92),ot.iron),t.box([o,r,n-.07],[i,a,.14],f,ot.iron),t.box([o,r,h],[x*2+.09,.096,.073],lt(f,1.08),ot.iron)}var Jr={key:"house-w1185575013",source:[683.515,-327.275],triangles:84};function Rc(t){let o=et["T16.11"],r=et["T16.12"],n=Jr.source,i=-.59967,a=new Pt,{stone:c,chalk:f,plaster:u,tin:d,panes:h,wood:l}=Mt;a.box([0,0,-.116],[o,r,1.145],c),a.box([0,0,1.977],[o-.13,r-.13,3.05],lt(u,.93)),a.box([0,0,3.47],[o+.08,r+.08,.22],f);for(let b of[-1,1]){for(let p=-2;p<=2;p++){let y=p*2.15,x=b*r/2;if(b===1&&p===0){a.box([y,x,1.29],[1.56,.19,2.38],f),a.box([y,x+.075,1.25],[1.34,.12,2.22],lt(l,.69),ot.wood),a.box([y,x+.162,.066],[1.63,.406,.229],c);continue}a.box([y,x,1.904],[1.17,.169,1.846],f),a.box([y,x+b*.087,1.898],[.961,.033,1.626],h),a.box([y,x+b*.106,1.898],[.044,.051,1.663],u),a.box([y,x+b*.105,2.149],[1.065,.044,.061],u),a.box([y,x+b*.105,1.022],[1.363,.171,.102],f)}for(let p of[-1,0,1]){let y=b*o/2;a.box([y,p*2.395,1.9],[.16,1.16,1.82],f),a.box([y+b*.08,p*2.395,1.9],[.029,.934,1.592],h),a.box([y+b*.107,p*2.395,1.9],[.035,.059,1.62],u)}}return yi(a,[0,0,3.693],o+.69,r+.69,1.757,d),a.box([1.98,.94,5.235],[.664,.68,1.923],c),a.box([1.98,.94,6.143],[.808,.82,.16],u),{...Jr,centre:n,angle:i,floor:De(t,n),walls:[Te(n,i,o+.28,r+.28)],data:a.data}}var Lo=[687.88291,-17.25411],jo=Math.atan2(10,21),Sc=Math.cos(jo),Fc=Math.sin(jo),Pc=on(Lo,jo);function N1(t,o){let r=t-Lo[0],n=o-Lo[1];return[r*Sc+n*Fc,n*Sc-r*Fc]}var Dt={start:-15.64,end:et["T26.01"]-15.64,top:et["T07.07"],edge:et["T26.02"]/2,clear:et["T26.04"]/2,opening:et["T26.05"]/2,rise:et["T26.06"],thickness:et["T26.10"],grade:et["T26.09"]/100},$n={u:Dt.edge+et["T26.03"]+et["T25.01"]/2,v:13.77,width:et["T25.01"],depth:et["T25.02"],base:Dt.top-5.8},U1=Dt.top-Dt.thickness-et["T26.08"];function O1(t){return U1-(t+Dt.edge)*Dt.grade}function V1(t){let o=(t+Dt.edge)/(Dt.edge*2);return O1(t)+et["T26.08"]+o*(et["T26.07"]-et["T26.08"])}function vi(t,o){return Math.abs(o)>Dt.opening?-1/0:V1(t)-Dt.rise*(1-Math.sqrt(Math.max(0,1-(o/Dt.opening)**2)))}function xi(t,o,r,n,i,a){if(Math.abs(t-Lo[0])>29||Math.abs(o-Lo[1])>42)return"ground";let[c,f]=N1(t,o),u=Math.abs(c),d=Math.min(f-Dt.start,Dt.end-f);if(u>=Dt.edge+n||d<=-n)return"ground";let h=u+n<=Dt.clear;if(d<0)return h?"ground":"wall";if(h&&(a!=="ground"||d<=.56&&Math.abs(r-Dt.top)<.16))return"deck";if(a==="deck")return"wall";let l=Math.abs(f)+n,b=vi(Math.max(-Dt.edge,c-n),l);return r+i+n*Dt.grade+.04<=b?"ground":"wall"}var Je=([t,o],[r,n])=>Math.hypot(r-t,n-o);function Qe([t,o],[r,n],i){return[t+(r-t)*i,o+(n-o)*i]}function Qr([t,o],[r,n],i){let a=i/Math.hypot(r-t,n-o);return[(o-n)*a,(r-t)*a]}var Ge=([t,o],[r,n])=>[t+r,o+n];function Gn(t,o,r){return Te(Qe(t,o,.5),Math.atan2(o[1]-t[1],o[0]-t[0]),Je(t,o),r)}var nn=class{mesh=new Pt;walls=[];centre;level;floor;constructor(o,r,n=0){this.level=r,this.centre=o,this.floor=n}point(o,r){return[o[0]-this.centre[0],o[1]-this.centre[1],r-this.floor]}at(o,r=0){return this.point(o,De(this.level,o)+r)}cap(o,r,n){let i=o.map(([d,h,l])=>[d,h,l-r]),[a,c,f,u]=o;this.mesh.quad(a,c,f,u,n);for(let d=0;d<4;d++){let h=(d+1)%4;this.mesh.quad(i[d],i[h],o[h],o[d],lt(n,.82))}}rod(o,r,n,i=Mt.iron,a=ot.iron){this.mesh.tube(o,r,n,n,i,a,4)}post(o,r,n,i=Mt.iron){let[a,c,f]=this.at(o);this.mesh.box([a,c,f+r*.5-.045],[n,n,r+.09],i,ot.iron)}};function Hn(t,o){let r=[t[0]];for(let n=1;n<t.length;n++){let i=t[n-1],a=t[n],c=Math.max(1,Math.round(Je(i,a)/o));for(let f=1;f<=c;f++)r.push(Qe(i,a,f/c))}return r}function wi(t,o,r,n,i=Mt.iron,a=0,c=.11){let f=Hn(o,n),u=lt(i,.9);for(let[d,h]of f.entries()){if(d===0||d===f.length-1){let b=f[d===0?1:d-1],p=Te(h,Math.atan2(b[1]-h[1],b[0]-h[0]),c,c);t.cap(p.map(y=>t.at(y,r+.037)),r+.16,i),t.walls.push(p)}else t.post(h,r+.037,c,i);if(!d)continue;let l=f[d-1];for(let b of[.154,r-.031])t.rod(t.at(l,b),t.at(h,b),.044,u);for(let b=1;b<=a;b++){let p=Qe(l,h,b/(a+1)),[y,x,w]=t.at(p),A=.018;for(let[I,z]of[[A,0],[0,A]])t.mesh.quad([y-I,x-z,w+.15],[y+I,x+z,w+.15],[y+I,x+z,w+r-.02],[y-I,x-z,w+r-.02],i,ot.iron)}}for(let[d,h]of o.entries())d&&t.walls.push(Gn(o[d-1],h,c))}var Xn=[436.2,.5],Yn=Math.atan2(Xn[1]-fo[1],Xn[0]-fo[0])-Math.PI/2,zc=Math.cos(Yn),Ic=Math.sin(Yn),Wn=on(fo,Yn)(0,et["T28.03"]),Zt=on(Wn,Yn),to=Yn;function Mi(t,o){let r=t-Wn[0],n=o-Wn[1];return[r*zc+n*Ic,n*zc-r*Ic]}var os=et["T28.01"],Kn=et["T28.02"]*.5,rn=Mi(...Xn)[1],$1=74,ns=Zt(0,$1),_c=et["T28.05"],Ti=et["T28.06"];function ts(t){let o=_c*.5+.08;return Array.from({length:14},(r,n)=>{let i=n/13*Math.PI/2;return Zt(t*(o+(Kn-o)*Math.sin(i)),12.5*(1-Math.cos(i)))})}function es(t){return Array.from({length:17},(o,r)=>{let n=r/16*Math.PI*.5;return Zt(t*Kn*Math.cos(n),os-19*(1-Math.sin(n)))})}var G1=[...ts(1),...es(1),...es(-1).toReversed().slice(1),...ts(-1).toReversed()];var H1=[Wn,Zt(0,-4),Zt(15,-7),[549.7,-91.6]],X1=[-1,1].map(t=>[Zt(t*32,-58),Zt(t*31,-12),Zt(t*32.1,18),Zt(t*32.1,134),Zt(t*32.1,238),Zt(t*31,267)]);var Ot=[.204,.246,.226],Zn=[.645,.513,.256],W1=[.925,.729,.293],Dc=[.537,.367,.281],Y1=[4.237,4.237+et["T28.04"]];function K1(t,o,r,n){for(let a=0;a<14;a++){let c=(a/14-.5)*Math.PI,f=((a+1)/14-.5)*Math.PI;t.tube([0,0,o+r*Math.sin(c)],[0,0,o+r*Math.sin(f)],a?r*Math.cos(c):0,a===13?0:r*Math.cos(f),n,ot.iron,24)}}function jc(t,o,r,n){let i=r/2,a=n?W1:lt(Ot,1.56),c=(u,d,h)=>[o[0]+u*i,o[1]+d*i,o[2]+h*i],f=(u,d,h,l,b=1)=>t.tube(u,d,h*i,l*i,lt(a,b),ot.iron,7);for(let u of[-1,1]){f(c(u*.09,0,0),c(u*.07,0,.257),.019,.046,.83),f(c(u*.08,0,.3),c(u*.46,-.012,.539),.115,.163,.95);for(let d=0;d<9;d++){let h=d/8,l=1-.48*h*h,b=n?.96-.86*h:.7-.441*h;f(c(u*.37,0,.56-.22*h),c(u*l,0,b),.075,.012,.88+.19*(d%2))}n&&(f(c(u*.042,0,.27),c(u*.136,-.06,.665),.107,.046),f(c(u*.136,-.06,.657),c(u*.221,-.066,.686),.088,.068),f(c(u*.189,-.062,.671),c(u*.315,-.088,.62),.063,.004,.73),f(c(u*.176,-.068,.736),c(u*.176,-.068,.802),.032,.065,1.11),f(c(0,0,.23),c(u*.27,.018,.032),.084,.008,.94))}f(c(0,0,.139),c(0,0,.37),.055,.159,.88),f(c(0,0,.37),c(0,0,.543),.159,.062),n?(f(c(0,0,.759),c(0,0,.857),.047,.098),f(c(0,0,.819),c(0,0,.989),.014,.014),f(c(-.041,0,.94),c(.041,0,.94),.014,.014)):(f(c(0,-.018,.397),c(0,-.133,.65),.095,.055),f(c(0,-.131,.656),c(0,-.239,.668),.094,.068),f(c(0,-.205,.654),c(0,-.444,.586),.062,0,1.12))}function Z1(t){for(let i=0;i<4;i++){let a=4.78-i*.54;t.box([0,0,i*.177-.183],[a,a,.724],i===0?Mt.stone:lt(Dc,1.27-i*.042))}for(let[i,a,c,f]of[[.897,2.77,.385,1.02],[1.146,2.54,.133,.92],[2.28,2.163,2.261,.94],[3.491,2.348,.22,.85],[3.694,2.681,.214,1.1],[3.837,2.445,.121,1.02]])t.box([0,0,i],[a,a,c],lt(Dc,f));for(let i of[-1,1])t.box([0,i*1.092,2.378],[1.427,.053,1.257],Ot,ot.iron),t.box([0,i*1.12,2.378],[1.312,.044,1.141],lt(Ot,1.24),ot.iron);let[o,r]=Y1;t.turn(0,0,[[3.89,.948,Ot],[3.97,.948,Ot],[4.024,.822,Zn],[4.109,.827,Ot],[o,.683,Ot]],28);for(let i of[0,.5])t.tube([0,0,o+(r-o)*i],[0,0,o+(r-o)*(i+.5)],.675-i*.178,.675-(i+.5)*.178,lt(Ot,1.08-i*.085),ot.iron,32);let n=(o+r)*.5;t.tube([0,0,n-.018],[0,0,n+.018],.599,.599,lt(Ot,.7),ot.iron,32),t.turn(0,0,[[r,.494,Ot],[r+.103,.58,Ot],[r+.152,.576,Zn],[r+.338,.777,Ot],[r+.429,.79,Ot],[r+.51,.674,Ot],[r+.54,.135,Zn]],28),K1(t,r+1.092,.58,lt(Ot,1.35)),jc(t,[0,0,r+1.663],2.239,!0)}function J1(t){let o=Ti*.5+.09;return[[...ts(t),Zt(t*Kn,rn-o)],[Zt(t*Kn,rn+o),...es(t)]]}function Q1(t){let o=et["T29.06"],r=et["T29.07"];for(let n of[-1,1])for(let[i,a]of J1(n).entries()){let c=0,f=a.map((l,b)=>(b&&(c+=Je(a[b-1],l)),c)),u=Math.round(c/r),d=1,h=a[0];for(let l=0;l<=u;l++){let b=c*l/u;for(;d<f.length-1&&f[d]<b;)d++;let p=Qe(a[d-1],a[d],(b-f[d-1])/(f[d]-f[d-1]));if(!(i===1&&l===u&&n===-1)){let y=l===0||l===u,x=y?.174:.128;t.post(p,o,x,Mt.plaster);let[w,A,I]=t.at(p,o);t.mesh.box([w,A,I],[x+.038,x+.038,.066],Mt.stone),y&&t.walls.push(Te(p,to,x,x))}if(l>0){for(let y of[.165,o-.174])t.rod(t.at(h,y),t.at(p,y),.038);for(let y=1;y<=5;y++){let x=Qe(h,p,y/6),[w,A,I]=t.at(x),z=[w,A,I+.158];t.mesh.tube(z,[w,A,I+o-.165],.026,.022,Mt.iron,ot.iron,3)}t.walls.push(Gn(h,p,.123))}h=p}}}function qc(t){let o=Xn,r=De(t,o),n=new nn(o,t,r),i=new Pt;Z1(i);let a=Math.cos(to),c=Math.sin(to),f=(l,b,p)=>[l*a-b*c,b*a+l*c,p],u=i.data;for(let l=0;l<u.length;l+=$e)u.set(f(u[l],u[l+1],u[l+2]),l),u.set(f(u[l+3],u[l+4],u[l+5]),l+3);Q1(n);let d=n.mesh.data,h=new Float32Array(u.length+d.length);return h.set(u),h.set(d,u.length),{key:"pillar-1829",source:o,triangles:142,centre:o,angle:0,floor:r,walls:[Te(o,to,4.78,4.78),...n.walls],data:h}}var eo=-6.827,Lc=()=>[ns[0]+Math.cos(to)*eo,ns[1]+Math.sin(to)*eo];function Cc(t){let o=new Pt,r=ns,n=De(t,r),{stone:i,plaster:a,iron:c,wood:f}=Mt,u=et["T29.05"]*.5;o.turn(0,0,[[-.27,u,i],[.197,u,i],[.257,u+.009,a],[.278,u-.157,i],[.081,u-.186,i],[.079,.001,i]],28),o.turn(0,0,[[.067,.431,Ot],[.228,.438,Ot],[.269,.278,Zn],[.81,.151,Ot],[.962,.481,Ot],[1.064,.545,Ot],[1.113,.404,Ot],[1.193,.216,Zn],[1.216,0,Ot]],20),jc(o,[0,0,1.203],et["T29.04"],!1);let d=et["T29.02"],h=De(t,Lc())-n,l=h+et["T29.03"],b=h+et["T29.01"];for(let y of[-.375,.375]){let x=d*y;for(let w of[-.205,.203])o.tube([eo+w*1.2,x,h-.112],[eo+w,x,l],.043,.038,c,ot.iron);o.box([eo,x,l-.074],[.592,.06,.073],c),o.tube([eo-.213,x,l-.104],[eo-.315,x,b],.032,.029,c,ot.iron)}for(let y=0;y<5;y++)o.box([eo-.228+y*.114,0,l-.024],[.104,d,.048],lt(f,1-.062*(y%2)),ot.wood);for(let y=0;y<2;y++)o.box([eo-.244-y*.042,0,b-.168+y*.115],[.042,d,.106],f,ot.wood);let p=Array.from({length:24},(y,x)=>[r[0]+u*Math.cos(x*Math.PI/12),r[1]+u*Math.sin(x*Math.PI/12)]);return{key:"garden-basin",source:[463,-37],triangles:904,centre:r,floor:n,angle:to,walls:[p,Te(Lc(),to,.647,d)],data:o.data}}var go=[620,-370,176,160],[Jn,qo,Bc,ki]=go,Wt=2.5,tf=Math.SQRT1_2/Wt,re=Bc*Wt,fe=ki*Wt,mo=re*fe,Ai=t=>Math.min(1,Math.max(0,t)),sn=t=>{let o=Ai(t);return o*o*(3-2*o)},rs=t=>Math.round(255*Ai(t));function Co(t,o){let r=Math.floor((t-Jn)*Wt),n=Math.floor((o-qo)*Wt);return r<0||n<0||r>=re||n>=fe?-1:r+n*re}function le(t,o,r,n=!1){let i=1/0,a=!1,c=t[n?t.length-1:0],f=c[0],u=c[1];for(let d=n?0:1;d<t.length;d++){let h=t[d][0],l=t[d][1],b=h-f,p=l-u,y=Ai(((o-f)*b+(r-u)*p)/(b*b+p*p||1)),x=o-f-b*y,w=r-u-p*y;i=Math.min(i,x*x+w*w),n&&u>r!=l>r&&o<f+(r-u)*b/p&&(a=!a),f=h,u=l}return Math.sqrt(i)*(n&&!a?-1:1)}function ss(t,o,r){let n=Bc,i=0,a=ki,c=0;for(let[l,b]of t)n=Math.min(n,l-Jn-o),i=Math.max(i,l-Jn+o),a=Math.min(a,b-qo-o),c=Math.max(c,b-qo+o);let f=Math.max(0,Math.floor(n*Wt)),u=Math.min(re,Math.ceil(i*Wt)),d=Math.max(0,Math.floor(a*Wt)),h=Math.min(fe,Math.ceil(c*Wt));for(let l=d;l<h;l++)for(let b=f;b<u;b++)r(b+l*re,Jn+(b+.5)/Wt,qo+(l+.5)/Wt)}function ef(t){let o=new Float32Array(mo).fill(10),r=[];for(let n of t){if(n.length<3)continue;let i=ki,a=0;for(let[,c]of n)i=Math.min(i,c-qo),a=Math.max(a,c-qo);for(let c=Math.max(0,Math.floor(i*Wt));c<Math.min(fe,Math.ceil(a*Wt));c++){r.length=0;let f=qo+(c+.5)/Wt,[u,d]=n[n.length-1];for(let[h,l]of n)d>f!=l>f&&r.push((u+(h-u)*(f-d)/(l-d)-Jn)*Wt),u=h,d=l;r.sort((h,l)=>h-l);for(let h=1;h<r.length;h+=2){let l=Math.max(0,Math.floor(r[h-1])),b=Math.min(re,Math.ceil(r[h]));b>l&&o.fill(0,c*re+l,c*re+b)}}}for(let n of[1,-1]){let i=n*re;for(let a=1;a<fe;a++){let c=n===1?a*re:mo-1-a*re;for(let f=0;f<re;f++){let u=c+f*n,d=Math.min(o[u],o[u-i]+1/Wt);f>0&&(d=Math.min(d,o[u-n]+1/Wt,o[u-i-n]+Math.SQRT2/Wt)),f+1<re&&(d=Math.min(d,o[u-i+n]+Math.SQRT2/Wt)),o[u]=d}}}return o}var bo=1,of=2;function Nc(t,o){let r=new Uint8Array(mo*4),n=new Uint8Array(mo),i=new Uint8Array(mo),a=new Float32Array(mo),c=ef(t.walls);ss(Nn.points,0,(l,b,p)=>{let y=le(Nn.points,b,p,!0);if(y<=0||(t.level(b,p)??0)<.35)return;let x=4*l;a[l]=.46*Math.sin(b*1.03-p*.69)+.32*Math.sin(p*1.7+b*.72)+.22*Math.cos(b*3.1+p*2.7),r[x+1]=rs(.28+.047*a[l]),r[x+2]=255,r[x+3]=Math.round(128*sn(y/8))});function f(l,b,p){r[l]=Math.round(r[l]+(b-r[l])*p)}function u(l){let{points:b,cover:p}=l;ss(b,0,(y,x,w)=>{let A=y*4;if(!r[A+3])return;let I=le(b,x,w,!0),z=sn((I+1.23*a[y])/(p==="bank"?6:3));p==="court"?f(A+1,110,z):f(A,rs((p==="bank"?.94:p==="worn"?.58:.8)+.15*a[y]),z)})}function d({points:l,width:b},p){let y=b*.5;ss(l,y+1.7,(x,w,A)=>{let I=x*4;if(!r[I+3])return;let z=le(l,w,A),R=y-z,P=sn(.49+R*.71+.345*a[x]);if(p==="verge"){f(I,204,P);return}R>=-tf&&(i[x]=bo),f(I,0,Math.max(P,sn(.68+R*1.6)));let D=(p==="sand"?228:p==="foot"?189:158)+a[x]*13;f(I+1,D,P),p==="cart"&&(r[I+2]=rs(z/2.5))})}for(let l of[...ri].sort((b,p)=>b.priority-p.priority)){if(l===Nn)continue;let{cover:b}=l;b==="cart"||b==="foot"||b==="sand"?d(l,b):u(l)}for(let l of t.verge)d(l,"verge");for(let l of t.ways)d(l,"sand");function h([l,b,p],y){let x=y?3.5+p:1.05+p;ss([[l,b]],x,(w,A,I)=>{let z=Math.hypot(l-A,b-I)-p,R=w*4;if(!(z>x||!r[R+3])){if(y){let P=sn(1-z/3.5);n[w]=Math.max(n[w],rs(P)),r[R]=Math.round(r[R]*(1-P*.68)),r[R+1]=Math.round(r[R+1]*(1-P*.67)),z<.62&&(i[w]|=of)}else z<.28&&(i[w]|=bo);c[w]=Math.min(c[w],Math.max(0,z)*(y?.83:1.86))}})}for(let l=0;l<mo;l++)c[l]<.51&&(i[l]=bo);for(let l of t.stems)h(l,!0);for(let l of o)h(l,!1);for(let l=0;l<mo;l++){let b=l*4;if(!r[b+3]){i[l]=bo;continue}let p=c[l];p<2.1&&(r[b]=Math.round(r[b]*sn(p/.93)),r[b+3]===128&&(r[b+3]+=Math.round(127*Math.exp(-p*1.97))))}return{data:r,shelter:n,blocked:i}}var is={"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var Uc={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var Oc=t=>t.map(([o,r])=>[o,r]),Bo=t=>Oc(is[t]),Qn=[816.07,-323.04],sf=[869.8,-402.6],tr=[[Qn,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],sf]],as=t=>Oc(Uc[t]),Vc=as("R04"),$c=as("R06"),af=as("R03"),Tu=as("R01");function Gc(t,o){return o<-300&&o>-432&&t>680&&le(af,t,o)<1.9||t>671&&t<907&&o<-24&&o>-442&&(le(Vc,t,o)<et["T08.03"]/2+.53||t>795&&o<-301&&tr.some(r=>le(r,t,o)<(et["T09.03"]+et["T09.05"])/2))?!0:t>545&&t<813&&o<11&&o>-107&&le($c,t,o)<(t<721?4.7:1.75)}var ls=Bo("Z03-B1"),Ei=.14,cf=et["T08.04"],[er,or]=ls.slice(7,9),cs=(cf+Ei)*.5/Je(er,or),Hc=[Ge(Qn,[(er[0]-or[0])*cs,(er[1]-or[1])*cs]),Ge(Qn,[(or[0]-er[0])*cs,(or[1]-er[1])*cs])],lf=Bo("Z03-O1"),fs=lf.map(t=>Ge(t,[5.33,-11.65]));function ff(t){let[o,r]=fs,n=et["T08.01"],i=et["T08.02"],c=Je(o,r)/6-i,f=Hn(fs,i+c),u=lt(Mt.plaster,.94);for(let[d,h]of f.entries()){if(d%3===0){let[p,y,x]=t.at(h);t.mesh.box([p,y,x+.414],[c*2.7,c*2.95,n+.153],u),t.mesh.box([p,y,x+n+.033],[.422,.422,.116],Mt.stone),t.mesh.box([p,y,x+n+.115],[.329,.329,.054],u)}else t.post(h,n+.016,c);if(!d)continue;let l=f[d-1],b=.124;for(let p of[b,n-.053])t.rod(t.at(l,p),t.at(h,p),.052);for(let p=0;p<5;p++){let y=Qe(l,h,(p+.5)/5),x=w=>{let A=w*Math.PI/6,I=.192*Math.cos(A)/Je(l,h);return t.at(Ge(y,[I*(h[0]-l[0]),I*(h[1]-l[1])]),n*.523+.212*Math.sin(A))};for(let w=0;w<12;w++)t.rod(x(w),x(w+1),.023);t.rod(t.at(y,b),t.at(y,n*.523-.21),.029),t.rod(t.at(y,n*.523+.21),t.at(y,n-.051),.029)}}t.walls.push(Gn(o,r,.282))}function hf(t,o){let r=et["T05.01"],n=[.689,.579,.443],i=Hn(o,.544),a=i.map((c,f)=>{let u=i[Math.max(0,f-1)],d=i[Math.min(i.length-1,f+1)],h=f?Qr(u,c,1):Qr(c,d,1),l=f===i.length-1?h:Qr(c,d,1),[b,p]=Ge(h,l),y=r*.5/(b*h[0]+p*h[1]);return[Ge(c,[-b*y,-p*y]),Ge(c,[b*y,p*y])]});for(let c=1;c<i.length;c++){let[f,u]=a[c-1],[d,h]=a[c],l=c%6===0||o.length>2&&c<6?.021:.063;t.cap([t.at(f,.022),t.at(d,l),t.at(h,l),t.at(u,.022)],.134,lt(n,1+.046*Math.sin(c*19))),l>.05&&t.rod(t.at(d,.058),t.at(h,.058),.033,lt(Mt.wood,1.05),ot.wood);for(let[b,p]of[[f,d],[u,h]])t.rod(t.at(b,.063),t.at(p,.063),.076,Mt.plaster,ot.wood)}}function uf(t){let o=Bo("Z02-S2"),r=tr[1].at(-1),n=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...o.slice(1).map((a,c)=>[o[c],a]),[[875,-387],[873,-399]]];for(let a of n){let c=Hn(a,1.37);for(let[f,u]of c.entries()){if(f%11>=7||Je(u,r)<2.9)continue;let d=Ge(u,[2+Math.sin(f*7)*.78,Math.cos(f*3)*.65]),h=t.at(d,-.184),l=[h[0]+Math.cos(f)*.092,h[1]-.12,h[2]+.281+Math.sin(f*11)*.065],b=lt(Mt.stone,.68+.23*Math.cos(f*7));t.mesh.tube(h,l,.87,.41,b,ot.matte,6),t.mesh.tube(l,[l[0]+.12,l[1]-.09,l[2]+.087],.41,0,b,ot.matte,6)}}let i=et["T09.04"];for(let[a,c]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let f=-4;f<=4;f++){let u=Ge(c,[Math.cos(a*11+f)*.654,f*.61]),d=t.at(u,-.094),h=[d[0]-.064,d[1]+.137,d[2]+i*(.84+.25*Math.cos(a*8+f))],l=[.275+.052*Math.sin(a+f),.364+.068*Math.cos(f),.143];t.mesh.tube(d,h,.51,.339,l,ot.matte,5),t.mesh.tube(h,[h[0]+.17,h[1],h[2]+.18],.339,0,lt(l,1.19),ot.matte,5)}}function Xc(t){let o=[790,-235],r=new nn(o,t);ff(r);let n=et["T08.01"],i=Qe(fs[1],ls[1],.12);for(let c of[.154,n-.031])r.rod(r.at(fs[1],c),r.at(i,c),.047);wi(r,[i,...ls.slice(1,8),Hc[0]],n,2.38,Mt.iron,8,Ei),wi(r,[Hc[1],...ls.slice(8)],n,2.38,Mt.iron,8,Ei);for(let c of tr)hf(r,c);let a=Te(tr[1].at(-1),0,et["T05.05"],et["T05.05"]);return r.cap(a.map(c=>r.at(c,.031)),.106,[.644,.563,.431]),uf(r),{key:"volga-rail",source:o,triangles:60364,angle:0,centre:o,floor:0,walls:r.walls,data:r.mesh.data}}var ke=[.725,.646,.516],an=[.647,.565,.454],me=[.847,.783,.672],Wc=[.673,.417,.294],Yc=[.275,.326,.298];function df(t){let{edge:o,top:r,opening:n}=Dt,i=36;function a(f,u,d=0,h=0){let l=Math.PI*(u/i-.5),b=Math.sin(l)*n;return[f*(o+h),b+d*Math.sin(l),vi(f*o,b)-r+d*Math.cos(l)]}let c=f=>[f[0],f[1],-.36];for(let f=1;f<=i;f++){let u=lt(ke,.876+.09*Math.sin(f*37));t.quad(a(1,f-1),a(-1,f-1),a(-1,f),a(1,f),u);for(let d of[-1,1]){let h=a(d,f-1),l=a(d,f);t.quad(h,l,c(l),c(h),an);let b=a(d,f-1,0,.126),p=a(d,f,0,.126),y=a(d,f-1,.57,.126),x=a(d,f,.57,.126);t.quad(b,p,x,y,lt(me,.92+.076*Math.sin(f*3.47))),t.quad(h,l,p,b,ke),t.quad(y,x,a(d,f,.57),a(d,f-1,.57),an)}}}function pf(t,o){let{edge:r,clear:n,start:i,end:a}=Dt,c=r-n,f=o*(r+n)*.5,u=a-i,d=(i+a)/2;t.box([f,d,.096],[c*.939,u,.204],ke);for(let h of[.323,.931,1.05])t.box([f,d,h],[.086,u,.072],Mt.iron,ot.iron);for(let h=0;h<=16;h++){let l=i+.29+(u-.58)*h/16;if(h%4===0?(t.box([f,l,.552],[c*.89,.48,1.113],me),t.box([f,l,1.13],[c,.569,.105],ke),t.box([f,l,1.204],[c*.8,.486,.072],me)):t.box([f,l,.656],[.121,.121,.986],Mt.iron,ot.iron),h!==16)for(let b=1;b<=10;b++){let p=l+b*(u-.58)/176;t.box([f,p,.619],[.039,.039,.693],Mt.iron,ot.iron)}}}function Kc(){let t=new Pt,{edge:o,start:r,end:n,opening:i}=Dt;t.box([0,(r+n)/2,-.216],[2*o,n-r,.44],ke),t.box([0,(r+n)/2,-.497],[2*o+.332,n-r,.176],me);for(let a of[-1,1]){let c=a>0?n:r,f=Math.abs(c)-i,u=(c+a*i)/2;t.box([0,u,-6.2],[2*o,f,11.413],an);for(let d of[-1,1]){let h=d*(o+.084);t.box([h,u,-1.03],[.265,f,.39],ke),t.box([h,u,-.745],[.36,f,.213],me);for(let l=0;l<20;l++){let b=-1.426-l*.449;t.box([d*(o+.016),u,b],[.14,f-.025,.435],lt(ke,.94+.051*Math.sin(l*23+a)))}t.box([h,a*(i+.276),-8.67],[.29,.552,4.09],me),t.box([h,a*(i+.483),-6.64],[.46,.96,.287],ke)}pf(t,a)}return df(t),{key:"volga-stone",source:[663.8,19.1],triangles:2512,centre:Lo,angle:jo,floor:Dt.top,walls:[],data:t.data}}function mf(t,o,r){let n=et["T25.05"];for(let i of[-1,1]){t.box([o+i*.437,0,r+n*.404],[.095,.978,n*.81],Mt.chalk,ot.wood);for(let a=0;a<5;a++){let c=r+.157+a*.326;t.tube([o+i*.49,-.466,c+.107],[o+i*.49,.466,c-.11],.069,.069,Mt.iron,ot.wood,5)}t.triangle([o-.497,i*.49,r+n*.804],[o+.497,i*.49,r+n*.804],[o,i*.49,r+n-.042],Mt.chalk,ot.wood),t.quad([o,-.584,r+n],[o,.584,r+n],[o+i*.595,.584,r+n*.799],[o+i*.595,-.584,r+n*.799],Yc,ot.iron)}t.box([o,.466,r+n*.405],[.911,.07,n*.805],Mt.wood,ot.wood),t.box([o,.418,r+.733],[.671,.05,1.388],lt(Mt.wood,.32),ot.wood)}function bf(t,o){let r=et["T26.03"],n=et["T25.06"],i=Dt.top-$n.base,a=-o-r/2;t.box([a,0,i-.179],[r+.061,n,.356],lt(Mt.wood,.82),ot.wood);for(let c of[-1,1]){t.box([a,c*n*.478,i+.795],[r,.069,.11],Mt.iron,ot.iron),t.tube([-o,-c*n*.358,i-3.61],[-o-r*.79,-c*n*.358,i-.19],.127,.127,Mt.wood,ot.wood);for(let f=0;f<7;f++)t.box([-o-f*r/6,c*n*.478,i+.39],[.071,.071,.891],Mt.iron,ot.iron)}mf(t,a-.725,i)}function gf(t,o,r){let i=Dt.top-$n.base+2.69;t.box([o,0,i-1.355],[.22,2*1.77,2.77],Wc);for(let a=1;a<=20;a++){let c=(f,u,d)=>[d,Math.cos(f*Math.PI/20)*u,i+Math.sin(f*Math.PI/20)*u];t.triangle([o+.121,0,i],c(a,1.77,o+.121),c(a-1,1.77,o+.121),Wc),t.quad(c(a-1,1.77,o+.21),c(a,1.77,o+.21),c(a,1.77+.383,o+.21),c(a-1,1.77+.383,o+.21),lt(me,a%2?.92:1))}for(let a of[-1,1])t.box([o,a*(1.77+.196),i-1.406],[.419,.387,2.842],me);for(let a=1;a<23;a++){let c=a*.186-2.706,f=c<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-c*c));f>0&&t.box([o+.136,0,i+c],[.033,f*2,.011],an)}t.box([-o,0,i-1.27],[.319,1.639,2.656],lt(Mt.wood,.58),ot.wood);for(let a of[i-.37,i-2.13])t.box([-o-.177,0,a],[.09,1.64,.073],Mt.iron,ot.iron);for(let a of[-1,1])t.box([-o-.08,a*.899,i-1.27],[.31,.182,2.793],ke);t.box([-o,0,i+.147],[.531,2.239,.21],me);for(let a of[-1,1])for(let c of[-.57,0,.57])t.box([c*o,a*r,2.76],[.71,.196,1.014],an),t.box([c*o,a*(r+.107),2.556],[.353,.04,.647],Mt.iron)}function Zc(){let{width:t,depth:o,u:r,v:n}=$n,i=Pc(r,n),a=new Pt,f=(Math.min(t,o)+.84)*.5*Math.tan(et["T25.03"]*Math.PI/180),u=et["T25.04"]-f,d=t*.5,h=o*.5;a.box([0,0,(u-1.55)/2],[t,o,u+1.55],lt(me,.938)),a.box([0,0,-.094],[t+.491,o+.491,2.29],ke);for(let[l,b,p]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[u-.52,.425,.416],[u-.178,.289,.714]])a.box([0,0,l],[t+p,o+p,b],l>4?me:ke);for(let l of[-1,1]){for(let b of[-1,1]){a.box([l*(d-.461),b*(h-.461),u*.48],[1.227,1.227,u*.96],ke);for(let p of[1.328,5.48,10.5,u-.691])a.box([l*(d-.461),b*(h-.461),p],[1.391,1.391,.304],me)}for(let b of[7.705,12.676])for(let p of[-1,0,1]){let y=b>11?1.179:1.689;for(let x of[0,1]){if(!x&&p===0&&b<10)continue;let w=l*(x?h:d),A=(I,z,R,P,D)=>{let L=x?[p*4.06,w+l*I,b+P]:[w+l*I,p*4.06,b+P];a.box(L,x?[R,z,y]:[z,R,y],D)};A(.016,.16,1.19,0,an),A(.102,.039,.897,0,lt(Mt.panes,.716));for(let I of[-.272,0,.272])a.box(x?[p*4.06+I,w+l*.142,b]:[w+l*.142,p*4.06+I,b],[.045,.045,y+.023],Mt.iron,ot.iron);a.box(x?[p*4.06,w,b-y*.5]:[w,p*4.06,b-y*.5],x?[1.38,.331,.15]:[.331,1.38,.15],me)}}}return gf(a,d,h),bf(a,d),yi(a,[0,0,u],t+.84,o+.84,f,Yc),{key:"volga",source:[698,2.8],triangles:2716,centre:i,angle:jo,floor:$n.base,walls:[Te(i,jo,t+.52,o+.52)],data:a.data}}var nr=new Map([[Jr.key,Rc],["volga-stone",Kc],["volga",Zc],["volga-rail",Xc],["pillar-1829",qc],["garden-basin",Cc]]);function No(t){let o=atob(t),r=new Uint8Array(o.length);for(let n=0;n<o.length;n++)r[n]=o.charCodeAt(n);return r.buffer}function Ri(t){let o=new DataView(t);if(o.byteLength<32||o.getUint32(0,!0)!==827474265)throw new Error("Model header");let r=o.getUint32(4,!0),n=[8,12,16].map(u=>o.getFloat32(u,!0)),i=[20,24,28].map(u=>o.getFloat32(u,!0));if(![...n,...i].every(Number.isFinite)||Math.min(...i)<=0)throw new Error("Model dimensions");let a=(t.byteLength-32-8*r)/6;if(a<=0||a>12e5||a%3!==0||r<1||r>256)throw new Error("Model size");let c=[],f=32;for(let u=0;u<r;u++){let d=o.getUint32(f,!0);if(d===0||d%3!==0||f+8+d*6>t.byteLength)throw new Error("Material size");let h=o.getUint32(f+4,!0);c.push({rgbm:h,points:new Uint16Array(t,f+8,d*3)}),f+=8+d*6}if(f!==t.byteLength)throw new Error("Model length");return{count:a,origin:n,size:i,parts:c}}var Si=[1911,1962,2026],yf=Si[0];var vf=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Jc=["cover","reflection","landlight","walls"],xf=t=>Jc.some(o=>o===t),wf=[...vf.filter(t=>!xf(t)).map(t=>`${t}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Mf=["mesh.bin.gz","scene.json",...Jc.map(t=>`${t}.webp`)],Tf=["placements.json.gz","survey.json"];function Qc(t,o){return t===yf?o:`${t}-${o}`}var kf=[...wf,...Si.flatMap(t=>Mf.map(o=>Qc(t,o)))],Vu=[...kf,...Si.flatMap(t=>Tf.map(o=>Qc(t,o)))];function Jt(t,o){if(!t)throw new Error(`Повреждены данные участка (${o}).`)}function Af(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function Ef(t,o=1,r=1e8){return typeof t=="number"&&Number.isSafeInteger(t)&&t>=o&&t<=r}function Rf(t){return typeof t=="number"&&Number.isFinite(t)&&Math.abs(t)<1e5}function hs(t,o){return Array.isArray(t)&&t.length===o&&t.every(Rf)}function t0(t){if(!Af(t)||!Ef(t.id))return!1;if("circle"in t)return!("points"in t)&&!("opaque"in t)&&hs(t.circle,3)&&t.circle[2]>0&&t.circle[2]<10;if("opaque"in t){if(!Array.isArray(t.opaque)||t.opaque.length<1||t.opaque.length>2)return!1;for(let n of t.opaque)if(!hs(n,6)||n[4]>=n[5]||Math.hypot(n[0]-n[2],n[1]-n[3])<1)return!1}if(!Array.isArray(t.points)||t.points.length<3||t.points.length>4096)return!1;let o=0,r=t.points;for(let n=0;n<r.length;n++){let i=r[n],a=r[(n+1)%r.length];if(!hs(i,2)||!hs(a,2)||i[0]===a[0]&&i[1]===a[1])return!1;o+=i[0]*a[1]-a[0]*i[1]}return o>1e-5}var e0={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},Gu=Object.keys(e0),jt=class extends Error{code;phase;meta;constructor(o,r,n={},i=e0[o]){super(i),this.code=o,this.phase=r,this.meta=n}};function yo(t,o,r,n={}){return t instanceof jt?(t.meta={...n,...t.meta},t):t instanceof Error&&t.name==="TimeoutError"?new jt("TIMEOUT",r,n):new jt(o,r,n)}function us(t,o,r){let n=t.status,i={asset:o,status:n,expectedVersion:r.slice(0,16)};if(n!==200)throw new jt(n===410?"HTTP_410":n===404?"HTTP_404":"HTTP_OTHER","fetch",i);if(!t.body)throw new jt("FETCH","fetch",i);if(t.headers.get("content-type")?.includes("text/html"))throw new jt("MIME","fetch",i);if(/\.(gz|bin)$/.test(o)&&t.headers.has("content-encoding"))throw new jt("GZIP_STREAM","unpack",i);return t.body}function o0(t){let o=r=>{throw new jt(r,"capabilities")};globalThis.isSecureContext||o("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||o("CRYPTO"),globalThis.DecompressionStream||o("GZIP_API"),globalThis.createImageBitmap||o("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&o("STREAM_API"),t&&!AbortSignal.any&&o("ABORT_ANY")}function n0(t){let o=document.getElementById("launch-help"),r=o?.dataset.build??null,n=document.querySelectorAll("a[data-check]"),i=performance.now(),a=!1,c=null,f=null,u=!1;if(document.documentElement.dataset.client="started",o){delete o.dataset.problem;let h=o.querySelector("button");h&&(h.hidden=!0);let l=o.querySelector("span");l&&(l.textContent="Долго загружается?")}function d(h,l){let b=l?.meta,p={route:t,build:r,phase:h,code:l?.code??null,asset:b?.asset??null,expectedVersion:b?.expectedVersion??null,status:b?.status??null,elapsedMs:Math.round(performance.now()-i),bytes:b?.bytes??null,year:c,restored:f,firstFrame:a};for(let y of n)y.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(p))}return d("script"),{begin(h){i=performance.now(),a=!1,c=h??null,f=null,o&&(o.hidden=!1),d("capabilities")},stage(h){d(h)},scene(h,l=!1){c=h,f=l,d("fetch")},ready(h){a&&c===h&&!u||(u=!1,a=!0,c=h,o&&(o.hidden=!0),d("ready"))},fail(h,l){u=!0,l!==void 0&&(c=l),d(h.phase,h);let b=h.meta.asset;return h.message+" ["+h.code+(b?" · "+b:"")+"]"}}}var Sf=new TextDecoder("utf-8",{fatal:!0});function r0(t){try{return JSON.parse(Sf.decode(t))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function s0(t,o,r){let n={asset:r,expectedVersion:o.sha256.slice(0,16),bytes:t.byteLength};if(t.byteLength!==o.bytes)throw new jt("SIZE","integrity",n);let i=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",t).catch(()=>{throw new jt("CRYPTO","integrity",n)})):httpHash(new Uint8Array(t));if(Array.from(i,c=>c.toString(16).padStart(2,"0")).join("")!==o.sha256)throw new jt("HASH","integrity",n);return t}async function Fi(t,o){let r=new Uint8Array(o),n=t.getReader(),i=0;try{for(;;){let a=await n.read();if(a.done)break;if(i+a.value.byteLength>o)throw await n.cancel(),new jt("SIZE","integrity",{bytes:i+a.value.byteLength});r.set(a.value,i),i+=a.value.byteLength}}finally{n.releaseLock()}return i===o?r.buffer:r.slice(0,i).buffer}async function i0(t,o){return Fi(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip")),o)}var Pi=[245,-474,710,684],rr=2,[Ff,Pf,zf,a0]=Pi,Uo=zf*rr,sr=a0*rr+fe,ir=4*Uo*(sr-fe),c0=(t,o)=>{let r=Math.floor((t-Ff)*rr),n=Math.floor((o-Pf)*rr);return r<0||r>=Uo||n<0||n>=rr*a0?-1:r+n*Uo},od=[[729,-252],[740,-249],[756,-256],Kt(50,19),Kt(50,4),[790,-269],[797.2,-270]],nd=Bo("Z06-R3"),If=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],rd=[[Kt(36,-14),[794.8,-298.9],[802,-300.5]],[Kt(21,-14),[790,-313.4],[798,-320]],[Kt(0,-14),[780,-331.24],[790,-340]],[If[2],[793,-396],[811.8,-409]]],_f=[...Bo("Z04-R2")];_f[0]=[459.3,-291.1];var Df={resurrection:et["T33.01"],"proboi-19":et["T33.02"],elijah:et["T33.03"],rubleny:et["T10.03"],spas:null,"tikhon-19":et["T23.03"]};function l0(t,o,r){let n=Object.keys(Df);Jt(Array.isArray(t)&&t.length===n.length,"силуэты храмов");let i=[],a=new Set;for(let[c,f]of n.entries()){let u=t[c];Jt(u&&typeof u=="object"&&"key"in u&&u.key===f&&"id"in u&&"angle"in u&&"centre"in u&&"length"in u&&"floor"in u,"ориентир");let{id:d,centre:h,angle:l,floor:b,length:p}=u;Jt(typeof d=="number"&&Number.isSafeInteger(d)&&d>0&&d<1e5&&!a.has(d)&&Array.isArray(h)&&h.length===2&&h.every(Number.isFinite)&&h[0]>180&&h[0]<850&&Math.abs(h[1])<400&&typeof l=="number"&&Number.isFinite(l)&&Math.abs(l)<7&&typeof b=="number"&&b>1&&b<36&&typeof p=="number"&&Number.isSafeInteger(p)&&p>40&&p<=6e5&&r+p<=o.byteLength,"привязка ориентира"),a.add(d),i.push({key:f,id:d,centre:[h[0],h[1]],angle:l,floor:b,data:o.slice(r,r+p)}),r+=p}return Jt(r===o.byteLength,"окончание данных храмов"),i}var cn={west:-490,south:-1400,pitch:3.5,width:637,height:681};var fd=et["T02.01"],ar=cn.width*cn.height;function f0(t){if(t.byteLength!==ar*2)throw new Error("Изменилась сетка рельефа Стрелки.");let o=new DataView(t),r=new Float32Array(ar),n=0;for(let i=0;i<r.length;i++)n=(i%cn.width?n:0)+o.getInt16(i*2,!0)<<16>>16,r[i]=n*.001;return r}function h0(t,o,r){let{west:n,south:i,pitch:a,width:c,height:f}=cn,u=(o-n)/a,d=(r-i)/a,h=Math.floor(u),l=Math.floor(d);if(!(h>=0&&l>=0&&h<c-1&&l<f-1))return null;let b=h+l*c,p=u-h,y=d-l;return(1-Math.max(p,y))*t[b]+Math.min(p,y)*t[b+c+1]+Math.abs(p-y)*t[b+(p>y?1:c)]}var hd=[{id:"K1",origin:[846,-543],azimuth:75,width:et["T03.01"],rise:et["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:et["T03.02"],rise:et["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:et["T03.03"],rise:et["T03.08"]}],ud=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:et["T07.01"],apron:et["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:et["T07.02"],apron:et["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:et["T07.03"],apron:et["T07.06"]}];function Lf(t){let o=ar*2;Jt(t.byteLength>o+ir,"покрытия Стрелки");let r=new Uint8Array(t,o,ir),n=o+ir;Jt(t.byteLength>n+4,"длина описания Стрелки");let i=new DataView(t).getUint32(n,!0),a=n+4+i;Jt(i>0&&i<1024*1024&&a<t.byteLength,"описание Стрелки");let c=r0(t.slice(n+4,a));Jt(c&&typeof c=="object"&&"version"in c&&c.version===6&&"skyline"in c&&"linden"in c&&"members"in c&&"retired"in c&&"barriers"in c,"план Стрелки");let f=new Map;Jt(c.members&&typeof c.members=="object"&&!Array.isArray(c.members),"ключи Стрелки");let u=new Set,d=y=>{Jt(Array.isArray(y)&&y.length===3&&y.every(Number.isSafeInteger),"интервал Стрелки");let[x,w,A]=y;return Jt(x>0&&x<1e5&&!u.has(x)&&w>=0&&A>w&&A<=16777216&&w%3===0&&A%3===0,"привязка Стрелки"),u.add(x),[x,w,A]};for(let[y,x]of Object.entries(c.members))Jt(/^[a-z][a-z0-9-]{0,85}$/.test(y),"ключ Стрелки"),f.set(y,d(x));Jt(Array.isArray(c.retired),"замены Стрелки");let h=c.retired.map(d),l=0;for(let[,y,x]of[...f.values(),...h].sort((w,A)=>w[1]-A[1]))Jt(y>=l,"пересечение интервалов Стрелки"),l=x;let{barriers:b,linden:p}=c;return Jt(Array.isArray(p)&&p.length===2&&p.every(y=>Number.isSafeInteger(y)&&y>=0&&y%3===0)&&p[0]!==p[1],"модель липы"),Jt(Array.isArray(b)&&b.length<8192&&b.every(t0),"границы Стрелки"),{values:f0(t.slice(0,o)),paving:r,members:f,retired:h,barriers:b,linden:p,skyline:l0(c.skyline,t,a)}}var ds="district.bin.gz";async function u0(t){let r=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!r||Number(r[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let n={sha256:r[1],bytes:Number(r[2])},i={asset:ds,expectedVersion:n.sha256.slice(0,16)},a;try{let f=await fetch("/yaroslavl-walk/"+ds+"?v="+i.expectedVersion,{credentials:"omit",redirect:"error",signal:t});a=await Fi(us(f,ds,n.sha256),n.bytes)}catch(f){throw t.aborted&&t.reason?.name==="TimeoutError"?new jt("TIMEOUT","fetch",i):(t.throwIfAborted(),yo(f,"FETCH","fetch",i))}let c=await s0(a,n,ds);t.throwIfAborted();try{let f=await i0(c,ar*2+ir+3145728);return Lf(f)}catch(f){throw yo(f,"GZIP_STREAM","unpack",i)}}function jf(){let t=[];for(let o of[-1,1])for(let r of[0,1]){let n=1+r+ +(o>0)*2;for(let i=0;i<23;i++){let a=i%2===0,f=Math.floor(i/2)/(a?11:10),u=r?rn+8.5:a?18:10,d=r?os-(a?18:12):rn-8.5,h=n*23+i,l=u+f*(d-u)+Math.cos(h*11.147)*1.75,b=(a?18.9:9.84)+Math.sin(h*7.1)*1.27,p=9.45+1.15*Math.sin(h*4.29);t.push({root:Zt(b*o,l),width:p,height:13.6+1.85*Math.cos(h*5.52),angle:h*2.39%(2*Math.PI),group:n})}}return t}var zi=jf(),qf=et["T09.03"],Cf=et["T09.02"],d0=[[812,-315],[815,-333],[820,-349],[823,-365],[816,-378]],Bf=d0.map((t,o)=>({root:o===0?[811.87,-313.17]:o===4?[821.1,-361.7]:[814.31+1.42*(o-1),-334.54-Cf*(o-1)+.234*Math.sin(o*7)],width:qf*(1+.04*Math.sin(o*8)),height:et["T09.01"]*(1-.073*Math.sin(o*9)**2),angle:o*1.21,group:0}));function ps(t,o){if(!(t<810||t>825||o<-380||o>-310))return Bf[d0.findIndex(([r,n])=>Math.abs(t-r)<.02&&Math.abs(o-n)<.02)]}function p0(t,o){if(t<295||t>569||o<-141||o>176)return!1;let[r,n]=Mi(t,o);return Math.abs(r)<35&&n>=-8&&n<=os+8}var Nf=is["Z04-20"].map(([t,o])=>[t,o]),m0=(t,o)=>t>448&&t<810&&o<-470&&o>-947&&le(Nf,t,o,!0)>-18;function Uf(t,o){return t>=380&&t<=1650&&o>=-1120&&o<=275}function b0(t,o,r,n){return n?Uf(o,r):m0(o,r)||t==="gallery-rail"&&o>=310&&o<550&&r>-120&&r<153?!0:t==="garden-bench"&&(o>710&&r<-116&&r>-420||o>400&&o<494&&Math.abs(r)<67)}function g0(t,o,r){return r<=.18||Gc(t,o)||p0(t,o)||!!ps(t,o)||m0(t,o)||t>684&&t<1060&&o<-497&&o>-960||t>706&&t-o*.38>794&&t<1010&&o>-510&&r<1.6}var Of=et["T03.05"],Vf=et["T03.04"]*.01,y0=`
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
  float width=mix(max(.04,slope)*${et["T36.01"].toFixed(2)},${(Of*Vf).toFixed(4)},spit);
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
`;var bs=[628,-492,316,440],vo=2,v0=t=>Math.max(0,Math.min(1,t));function Ii([t,o,r,n]){let i=document.createElement("canvas");i.width=r*vo,i.height=n*vo;let a=i.getContext("2d",{willReadFrequently:!0});return a.setTransform(vo,0,0,vo,-t*vo,-o*vo),a.lineJoin=a.lineCap="round",a}function x0(t,o,r){let n=Ii(r);return n.drawImage(t,...o.origin,...o.grid.map(i=>(i-1)*o.cell)),n.getImageData(0,0,n.canvas.width,n.canvas.height).data}function w0(t,o,r,n,i,a,c){let[f,u,d,h]=a,l=Ii(a),b=Ii(a),{plan:p,forms:y,meta:x}=t,w=o.positions;function A(O){l.beginPath();for(let[H,B]of O)l.lineTo(H,B)}let I={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let O of o.gardens)for(let[H,B]of p.gardens[O].plots)A(B),l.fillStyle=I[H]?`rgb(${I[H]},0,0)`:"blue",l.fill();for(let O of o.gardens)for(let[,H,B]of p.gardens[O].ways)A(B),l.globalCompositeOperation="destination-over",l.strokeStyle="lime",l.lineWidth=H+2.6,l.stroke(),l.globalCompositeOperation="source-over",l.strokeStyle="blue",l.lineWidth=H+.5,l.stroke();let z=new Map;for(let O=1;O<=x.count;O++){let H=O*16;if(r<w[H+11]||r>=w[H+15])continue;let B=w[H],C=w[H+1],U=n(O),nt=U[0],J=y.get(nt);if(!J||U[6]==="navigation"||nt==="reed")continue;let rt=J.radius*Math.max(w[H+4],w[H+5])+6;if(B+rt<f||B-rt>f+d||C+rt<u||C-rt>u+h)continue;if(["tree","garden","grove","avenue"].includes(U[6])||["garden-lime","orchard-apple","garden-spruce"].includes(nt)){let mt=Math.max(.35,w[H+4]*.24);b.fillStyle="rgba(0,255,0,.62)",b.beginPath(),b.arc(B,C,3+mt,0,7),b.fill(),l.fillStyle="blue",l.beginPath(),l.arc(B,C,mt,0,7),l.fill();continue}if(!z.has(nt)){let mt=1/0,It=1/0,Rt=-1/0,Yt=-1/0,bt=J.data;for(let oe=0;oe<bt.length;oe+=4)mt=Math.min(mt,bt[oe]),It=Math.min(It,bt[oe+1]),Rt=Math.max(Rt,bt[oe]),Yt=Math.max(Yt,bt[oe+1]);z.set(nt,[mt,It,Rt-mt,Yt-It])}let[at,Z,ut,ft]=z.get(nt);if(ut*w[H+4]>80||ft*w[H+5]>80){l.save(),l.translate(B,C),l.rotate(w[H+3]),l.fillStyle=l.strokeStyle="blue",l.lineWidth=.6;let mt=J.data;for(let It=0;It<mt.length;It+=12){l.beginPath();for(let Rt=It;Rt<It+12;Rt+=4)l.lineTo(mt[Rt]*w[H+4],mt[Rt+1]*w[H+5]);l.closePath(),l.fill(),l.stroke()}l.restore();continue}let pt=(mt,It,Rt)=>{mt.save(),mt.translate(B,C),mt.rotate(w[H+3]),mt.fillStyle=Rt,mt.fillRect(at*w[H+4]-It,Z*w[H+5]-It,ut*w[H+4]+2*It,ft*w[H+5]+2*It),mt.restore()};l.globalCompositeOperation="destination-over",pt(l,1.1,"lime"),l.globalCompositeOperation="source-over",pt(l,.28,"blue");let vt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[nt];vt&&pt(b,5,`rgb(${vt},0,0)`)}let R=l.canvas.width,P=l.canvas.height,D=l.getImageData(0,0,R,P).data,L=b.getImageData(0,0,R,P).data,[N,G]=o.covers.map(O=>i.get(O)),K=O=>N[O]+(G[O]-N[O])*o.blend;return(O,H)=>{let B=Math.floor((O-f)*vo),C=Math.floor((H-u)*vo);if(B<0||B>=R||C<0||C>=P)return;let U=4*(B+C*R);if(D[U+2])return;let nt=c?.(O,H);if(nt==="sealed")return;let J=o.surface.level(O,H);if(J<.28)return;let rt=v0(1-J/3),at=L[U+1]/255,Z=L[U]/255,ut=nt==="yard"?I.yard:D[U],ft=D[U+1]/255,pt=K(U+1)-K(U);if(!ut&&(pt<4||K(U)>145))return;let vt=.5+.24*Math.sin(.63*O+.26*H+Math.sin(H))+.17*Math.sin(1.43*H-.76*O)+.09*Math.cos(3*O+H),It=Z?"waste":ut===120?"lawn":ut===40||ut===80?"garden":ut||ft?"yard":rt>.1?"bank":"meadow",[Rt,Yt,bt]=$f[It],oe=bt*(.18+.82*vt)*(1-.55*at)*(1-.77*ft)*(1-.94*Z)*(ut?1:v0(pt/14));return{type:It,density:oe,wet:rt,wear:ft,shade:at,disturbed:Z,low:Rt,high:Yt,patch:vt}}}var $f={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function M0(t,o,r){let n=Math.imul(t,73856093)^Math.imul(o,19349663)^Math.imul(r,83492791);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function _i({grid:t,origin:o,cell:r},n,i,a){let c=(i-o[0])/r,f=(a-o[1])/r,u=Math.floor(c)+t[0]*Math.floor(f),d=c%1,h=f%1,l=b=>Math.max(0,n[u+b]);return l(0)*(1-Math.max(d,h))+l(t[0]+1)*Math.min(d,h)+l(d>h?1:t[0])*Math.abs(d-h)}var Gf=`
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
}`,Hf=`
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
}`;function Xf(){let t=document.createElement("canvas");t.width=t.height=64;let o=t.getContext("2d");for(let r=0;r<11;r++){let n=4+r*5.5,i=M0(r,1,7)*29;o.beginPath(),o.moveTo(20+r*2,64),o.quadraticCurveTo(n,30,n,i),o.quadraticCurveTo(n+3,30,26+r*2,64),o.fill()}return t}var he=8;function Wf(t,o){let r=1/0,n=1/0,i=-1/0,a=-1/0;for(let c=0;c<o*8;c+=8)r=Math.min(r,t[c]),i=Math.max(i,t[c]),n=Math.min(n,t[c+1]),a=Math.max(a,t[c+1]);return[r,n,i,a]}function Yf([t,o,r,n],i,a,c){let f=Math.max(0,t-i,i-r),u=Math.max(0,o-a,a-n);return f*f+u*u<=(c+.01)**2}var ms=class{tiles=new Map;constructor(o,r,n,i,a,c){this.gl=o,this.program=r,this.habitat=i,this.meta=a,this.surface=c,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=n(o,Xf())}tile(o,r){let n=o+","+r;if(this.tiles.has(n))return this.tiles.get(n);let i=this.gl,a=[],c=0,f=this.mobile?8:18;for(let b=0;b<f;b++){for(let p=0;p<he*he;p++){let y=o*he+p%he,x=r*he+Math.floor(p/he),w=G=>M0(y,x,b*7+G),A=y+w(1),I=x+w(2),z=this.habitat(A,I);if(!z||w(3)>=z.density)continue;let R=_i(this.meta,this.surface.values,A,I);if(R<.22)continue;let P=z.type==="meadow"||z.type==="bank"||z.type==="waste",D=w(4),L=z.type==="bank"&&D<.55?7:P&&D<.018?6:P&&D<.16?5:D>.86?4:Math.floor(w(5)*4),N=z.low+(z.high-z.low)*(.54*z.patch+.46*w(6));a.push(A,I,R-.012,N,w(0),L,z.wet,z.disturbed)}b===(this.mobile?1:3)&&(c=a.length/8)}let u=i.createVertexArray(),d=i.createBuffer();i.bindVertexArray(u),i.bindBuffer(i.ARRAY_BUFFER,d),i.bufferData(i.ARRAY_BUFFER,new Float32Array(a),i.STATIC_DRAW);for(let b=0;b<2;b++)i.enableVertexAttribArray(b),i.vertexAttribPointer(b,4,i.FLOAT,!1,32,b*16),i.vertexAttribDivisor(b,1);let h=c?Wf(a,c):null,l={vao:u,buffer:d,middle:c,bounds:h,count:a.length/8,tx:o,ty:r};return this.tiles.set(n,l),l}draw(o,r){let n=this.gl,i=this.program,[a,c]=this.ranges;i.use(o,r.centre,r.span),r.street.bind(i),i.sampler("shade",3,r.shadows.depth),i.sampler("blades",5,this.card),n.uniform1f(i.at("time"),performance.now()*.001),n.uniform2fv(i.at("ranges"),this.ranges);let[f,u]=o.eye,d=(l,b)=>Math.hypot((l+.5)*he-f,(b+.5)*he-u);for(let[l,b]of this.tiles)d(b.tx,b.ty)>c+18&&this.drop(l,b);let h=!1;for(let l=Math.floor((f-c)/he);l<=Math.floor((f+c)/he);l++)for(let b=Math.floor((u-c)/he);b<=Math.floor((u+c)/he);b++){let p=d(l,b);if(p>c+6)continue;let y=(l+.5)*he-f,x=(b+.5)*he-u,w=Math.abs(y*o.right[0]+x*o.right[1]),A=y*o.forward[0]+x*o.forward[1];if(Math.abs(o.forward[2])<.5&&w>o.horizontal*(A+12)+7)continue;let I=this.tile(l,b);I.count&&(n.bindVertexArray(I.vao),p<a+6&&(n.uniform1i(i.at("card"),0),n.drawArraysInstanced(n.TRIANGLES,0,this.mobile?108:180,I.count),h=!0),p>a*.68-6&&I.bounds&&Yf(I.bounds,f,u,c)&&(n.uniform1i(i.at("card"),1),n.drawArraysInstanced(n.TRIANGLES,0,6,I.middle)))}return n.bindVertexArray(null),h}drop(o,r){this.gl.deleteBuffer(r.buffer),this.gl.deleteVertexArray(r.vao),this.tiles.delete(o)}dispose(){for(let[o,r]of this.tiles)this.drop(o,r);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function T0(t,o,r,n,i){return new t(o,r+n+i+Gf,r+Hf)}var k0="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",Kf={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},cr=[.125,.16,.17],ue=[.718,.686,.621],A0=[.71,.535,.248],Di=[.252,.145,.082];function Zf(t){let o=[.861,.831,.736],r=14.866-.59;t.box([0,13.016,r],[18.2,.548,.928],o);for(let n of[r-.456,r+.456])t.box([0,13.291,n],[18.26,.105,.061],ue);for(let[n,i]of[...k0].entries()){if(i===" ")continue;let a=(k0.length-1-2*n)*.302,c=f=>[a+(.5-Number(f[0])/5)*.352,13.329,r-.277+Number(f[1])*.083];for(let f of Kf[i].split("|")){let u=f.split(" ").map(c);for(let d=1;d<u.length;d++)t.tube(u[d-1],u[d],.033,.033,[.246,.188,.107],ot.iron,5)}}}var Ae={back:9.9,depth:1.36,halfWidth:1.46};function Li(t){let o=new Pt,{back:r,depth:n,halfWidth:i}=Ae,a=et["T14.05"],c=et["T14.06"];for(let u=0;u<a;u++){let d=n-u*.242,h=(u+1)*c,l=2*(i-.042*u);o.box([0,r+d/2-.035,h-.117],[l,d,.19],lt(ue,.84+.034*u)),o.box([0,r+d/2,h-.018],[l+.025,d,.036],ue)}for(let u of[-1,1]){let d=u*.547;if(o.box([d,r+.04,1.52],[1.08,.12,1.91],Di,ot.wood),o.box([u*1.14,r+.1,1.51],[.14,.2,2.025],ue),!!t){for(let h of[1.01,1.91])o.box([d,r+.119,h],[.85,.052,.654],lt(Di,1.58),ot.wood),o.box([d,r+.146,h],[.74,.039,.546],lt(Di,.75),ot.wood);o.box([u*.102,r+.141,1.464],[.071,.048,.29],A0,ot.iron),o.tube([u*.102,r+.16,1.464],[u*.102,r+.26,1.464],.035,.059,A0,ot.iron)}}let f=r+et["T14.04"];for(let u of[-1,1]){let d=u*1.676;o.quad([0,r-.08,3.126],[d,r-.08,2.708],[d,f,2.708],[0,f,3.126],cr,ot.iron),o.tube([d,r,2.718],[d,f,2.718],.073,.073,cr,ot.iron),o.tube([d,f,2.718],[0,f,3.135],.056,.056,lt(cr,1.52),ot.iron),o.tube([u*1.369,r+.01,2.065],[u*1.369,f-.16,2.687],.04,.04,cr,ot.iron)}return o.triangle([-1.66,f-.04,2.717],[0,f-.04,3.126],[1.66,f-.04,2.717],lt(cr,1.31),ot.iron),t&&Zf(o),o}var Jf=2.02;function E0(){let t=new Pt,o=et["T14.01"];for(let r=0;r<o;r++){let n=(r-(o-1)/2)*Jf;t.box([n,12.1,.476],[1.43,.88,.475],ue),t.turn(n,12.1,[[.68,.653,ue],[.82,.658,ue],[.93,.567,ue],[1.02,.593,ue],[1.11,.563,ue],[11.65,.43,ue],[11.824,.578,ue],[12.35,.67,ue]],12),t.box([n,12.1,12.515],[1.44,1.44,.36],ue)}return t}var Qf=[-12.14,4.528];function th(){let t=new Pt,[o,r]=Qf,{iron:n,chalk:i,stone:a}=Mt,c=[.762,.342,.235],f=[.226,.267,.277],u=[.955,.756,.356];t.box([o,r,11.876],[4.66,4.66,4.496],c);for(let d of[-1,1])for(let h of[-1,1])t.box([o+d*2.114,r+h*2.114,12.455],[.55,.55,2.966],lt(i,.92));t.box([o,r,13.967],[4.95,4.95,.275],a),t.turn(o,r,[[14.083,2.55,c],[14.524,2.133,c],[15.011,2.067,c],[15.07,2.324,i],[15.248,2.32,a],[15.276,.001,n]],8);for(let d=0;d<8;d++){let h=Math.PI*(d+.5)/4,l=1.872*Math.cos(h),b=1.872*Math.sin(h);t.turn(o+l,r+b,[[15.2,.273,a],[15.47,.28,i],[15.57,.196,a],[17.511,.185,c],[17.531,.268,a],[17.778,.27,i],[18.142,.3,c]],6),t.tube([o+l,r+b,17.41],[o+l*.811-b*.343,r+b*.811+l*.343,18.085],.208,.239,c),t.tube([o+l,r+b,17.41],[o+l*.811+b*.343,r+b*.811-l*.343,18.085],.208,.239,c)}t.turn(o,r,[[17.36,0,n],[17.718,.625,n],[17.925,.353,n],[18.029,.111,n],[18.042,2.181,c],[18.232,2.274,c],[18.364,2.365,i],[18.534,2.392,a],[18.652,2.56,f,ot.iron],[24.576,.346,lt(f,.881),ot.iron],[24.648,.448,i],[24.958,.347,a],[25.048,.355,i],[25.468,.566,f,ot.iron],[25.741,.505,f,ot.iron],[26.213,.064,f,ot.iron],[26.303,.135,u,ot.iron],[26.443,.051,u,ot.iron],[27.696,.034,u,ot.iron]],8);for(let[d,h,l]of[[27.068,.413,.001],[27.485,.19,.001],[26.675,.242,.088]])t.tube([o-h,r,d-l],[o+h,r,d+l],.036,.036,u,ot.iron,6);return{walls:[],data:t.data}}function R0(t){if(t==="resurrection")return th()}function S0(t,o,r){let n=t.createTexture();if(!n)throw new Error("Surface texture unavailable");return t.bindTexture(t.TEXTURE_2D,n),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,Uo,sr),t.texSubImage2D(t.TEXTURE_2D,0,0,0,re,fe,t.RGBA,t.UNSIGNED_BYTE,o.data),r&&t.texSubImage2D(t.TEXTURE_2D,0,0,fe,Uo,sr-fe,t.RGBA,t.UNSIGNED_BYTE,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n}var eh=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${go.join(",")});
const vec4 districtBounds=vec4(${Pi.join(",")});
const vec2 sheets=vec2(${Uo}.,${sr}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${re}.,${fe}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${fe}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,F0=eh+`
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
`;var Ut=[.135,.151,.143],Vt=[.269,.246,.193],Ee=[.727,.687,.589],P0=[.804,.772,.673],Oo=[.232,.155,.106],{wood:ln,glass:gs}=ot,yt=ot.iron,ys=1.029,vs=.815,fn={reach:.92,level:5.15,angle:1.139};function ji(t){let o=new Pt;if(!t)return o.turn(0,0,[[-.14,.161,Ee],[.9,.13,Ee],[ys,0,Ut]],6),o;o.turn(0,0,[[-.14,.175,Ee],[.085,.175,lt(Ee,.6)],[.124,.16,Ee],[.16,.158,lt(Ee,.86)],[.187,.142,P0],[.763,.137,Ee],[.773,.14,Vt,yt],[.86,.14,Ut,yt],[.87,.137,Vt,yt],[.92,.137,P0],[.938,.149,Ut,yt],[.971,.149,Vt,yt],[1.016,.057,Ut,yt],[ys,0,Vt,yt]],8);for(let r of[-1,1])o.tube([r*.11,0,vs],[r*.175,0,vs],.029,.025,Ut,yt,6);return o}function z0(){let t=new Pt,o=(r,n)=>{let i=r*Math.PI/6,a=n*Math.PI/2+.785,c=.0096*Math.cos(a);return[(.064+c)*Math.cos(i),.0096*Math.sin(a),(.03+c)*Math.sin(i)]};for(let r=0;r<12;r++)for(let n=0;n<4;n++)t.quad(o(r,n),o(r,n+1),o(r+1,n+1),o(r+1,n),Ut,yt);return t}function I0(){let t=new Pt;return t.tube([-.51,0,0],[.51,0,0],.017,.017,Ut,yt,5),t}function _0(){let t=new Pt;t.turn(0,0,[[-.18,.18,Ut],[.14,.18,Ut],[.21,.12,Vt],[.65,.105,Ut],[.71,.077,Vt],[2.95,.048,Ut],[3.22,.164,Ut]]),t.turn(0,0,[[3.19,.25,Ut],[3.25,.25,Vt],[3.68,.301,[.695,.72,.69],gs],[3.692,.347,Ut],[3.742,.34,Vt],[3.938,.076,Ut],[4.032,0,Vt]],4);for(let o of[-1,1])for(let r of[-1,1])t.tube([.175*o,.175*r,3.239],[.217*o,.217*r,3.68],.022,.025,Ut,yt,4);return t}function qi(t){let o=new Pt;o.turn(0,0,[[-.19,.166,Oo],[.13,.16,Ut,yt],[.23,.116,Vt,yt],[5.7,.079,Oo,ln],[5.82,.095,Ut,yt],[5.85,0,Vt,yt]],t?10:6);let r=fn.reach,n=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[r,0,5.89],[r,0,5.49]],i=(c,f)=>{for(let u=1;u<c.length;u++)o.tube(c[u-1],c[u],f,f,Ut,yt,6)};if(i(n,.029),t){i([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),i([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let c of[.48,.63,2.1,5.13,5.64])o.tube([0,0,c],[0,0,c+.073],.135-c*.007,.135-c*.007,Ut,yt,10)}let a=[.71,.737,.69];return o.turn(r,0,[[4.91,0,Ut],[4.964,.088,Vt,yt],[5.044,.182,a,gs],[5.171,.206,a,gs],[5.271,.157,a,gs],[5.288,.237,Ut,yt],[5.326,.24,Vt,yt],[5.379,.115,Ut,yt],[5.485,.09,Ut,yt],[5.516,0,Vt,yt]],t?12:6),o}function oh(t,o){let a=[.74,.695,.566],c=[.225,.231,.229],f=(u,d)=>{let h=u/8,l=Math.max(0,1-h*h*13);return[d,1.527*h,4.12+.032+.39*(1-h*h)+.19*l-.08*(-1.128-d)]};t.box([-1.128,0,4.12],[.103,3.292,.102],a,yt);for(let u=-8;u<8;u++){let d=f(u,-1.128),h=f(u+1,-1.128);t.quad(d,f(u,0),f(u+1,0),h,c,yt),t.tube(d,h,.043,.043,a,yt,6),o&&u%3===0&&t.tube(d,f(u,0),.015,.015,Vt,yt,4)}for(let u of[-1,1]){let d=u*1.29;if(t.box([-.55,d,4.12],[1.1,.106,.094],Vt,yt),t.box([-1.034,d,.633],[.214,.214,.59],Ee),t.tube([-1.034,d,.9],[-1.034,d,4.12],.07,.054,a,yt,8),t.tube([-1.034,d,3.54],[-1.034,.66*d,4.12],.028,.028,a,yt,6),t.tube([-1.034,d,3.54],[-.63,d,4.12],.028,.028,Vt,yt,6),!!o){for(let h of[.95,1.121,1.669,1.837,3.661,4.039])t.turn(-1.034,d,[[h-.058,.059,Vt],[h,.112,Vt,yt],[h+.038,.106,a,yt],[h+.075,.052,Vt,yt]],8);for(let[h,l,b]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let p=y=>{let x=y*Math.PI/6,w=b*(1.385-.069*y);return[-1.128,u*(h+w*Math.sin(x)),l-w*Math.cos(x)]};for(let y=0;y<15;y++)t.tube(p(y),p(y+1),.019,.019,a,yt,4)}t.tube([-1.128,0,4.12],[-1.128,u*.398,4.47],.025,.025,a,yt,5),t.tube([-1.128,u*.42,4.14],[-1.128,u*1.1,4.332],.02,.02,a,yt,5)}}if(o){for(let u=-10;u<=10;u++)t.tube([-1.128,u*.115,4.084],[-1.128,u*.115,3.971],.043,.01,a,yt,4);t.turn(-1.128,0,[[4.68,.061,Vt],[4.776,.077,a,yt],[4.887,0,a,yt]],8)}}function Ci(t){let o=new Pt;for(let r=0;r<5;r++){let n=et["T16.09"]-.245*r,i=3.37-.115*r,a=et["T16.08"]*(r+1)/5;o.box([-.5*n+.05,0,a-.13],[n,i,.2],lt(Ee,.81+r*.04)),o.box([-.5*n,0,a-.017],[n,i+.04,.034],Ee)}o.box([-.194,0,1.786],[.298,2.2,2.82],lt(Oo,.57),ln),o.box([-.275,0,3.251],[.316,2.378,.201],lt(Ee,.77));for(let r of[-1,1]){let n=r*1.134;o.box([-.237,n,1.785],[.346,.224,2.81],lt(Ee,.9));let i=r*.508;if(o.box([-.371,i,1.765],[.055,.979,2.705],lt(Oo,1.31),ln),!t)continue;for(let[c,f]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])o.box([-.406,i,c],[.031,.779,f],lt(Oo,.79),ln),o.box([-.421,i,c],[.031,.715,f-.061],lt(Oo,1.6),ln),o.box([-.441,i,c],[.031,.602,f-.141],lt(Oo,1.23),ln);let a=[.689,.512,.266];for(let c of[1.374,1.588])o.tube([-.403,r*.092,c],[-.518,r*.092,c],.038,.033,a,yt);o.tube([-.518,r*.092,1.35],[-.518,r*.092,1.613],.026,.026,a,yt)}return oh(o,t),o}function oo(t,o,r=[1,1,1],n=1,i=0){return{point:t,yaw:o,size:r,tint:n,pitch:i}}var D0=et["T17.03"]/ys;function nh(t,o,r,n){let i=o[0]-t[0],a=o[1]-t[1],c=Math.hypot(i,a),f=et["T17.04"]+.012*Math.sin(n*2.4),u=h=>[t[0]+h*i,t[1]+h*a,t[2]+vs*D0+(o[2]-t[2])*h-4*f*h*(1-h)];function d(h,l){let b=[];for(let p=0;p<h;p++){let y=(p+.5)/h,x=(o[2]-t[2]+4*f*(2*y-1))/h,w=Math.atan2(x,c/h),A=Math.hypot(c/h,x),I=l?A/.102:A;b.push(oo(u(y),r,[I,1,1],l&&p%2?-1:1,w))}return b}return{centre:u(.5),links:d(Math.round(c/.102),!0),line:d(10,!1)}}function lr(t,[o,r]){let n=t(o,r);if(n===null||!Number.isFinite(n)||n<.35)throw new Error("Unsupported square fixture");return[o,r,n]}function L0(t,o=!1){let r=[],n=[],i=[],a=[];for(let{a:B,b:C,spans:U,linked:nt}of ii){let J=Math.atan2(C[1]-B[1],C[0]-B[0]),rt;for(let at=0;at<=U;at++){let Z=B[0]+(C[0]-B[0])*at/U,ut=B[1]+(C[1]-B[1])*at/U,ft=lr(t,[Z,ut]),pt=nt?1:.73;i.push(oo(ft,J,[pt,pt,nt?D0:pt],.91+.12*(at*7%11)/10)),nt&&rt&&a.push(nh(rt,ft,J,at-1)),rt=ft,n.push([Z,ut,.17*pt]),nt||r.push({host:"school",edge:[Z,ut,Z,ut,si]})}nt&&r.push({host:"cathedral",edge:[...B,...C,.16]})}let c=oo(lr(t,ai.at),fn.angle),[f,u,d]=c.point;r.push({host:"tower",edge:[f,u,f,u,.16]}),n.push([f,u,.18]);let h={type:"pendant",x:f+fn.reach*Math.cos(c.yaw),y:u+fn.reach*Math.sin(c.yaw),z:d+fn.level},l=oo(lr(t,Gr.at),Gr.angle),b=Math.cos(l.yaw),p=Math.sin(l.yaw),y=(B,C)=>[l.point[0]-C*b-B*p,l.point[1]-C*p+B*b],x=et["T16.09"],w=[y(-1.72,0),y(-1.72,x),y(1.72,x),y(1.72,0)],A=x/2;r.push({host:"cathedral",edge:[...y(-1.72+A,A),...y(1.72-A,A),A]});let[I,z]=qn.lamp;function R([B,C]){if(o)return n.push([B,C,.18]),r.push({host:"school",edge:[B,C,B,C,.15]}),oo(lr(t,[B,C]),.33,[1,1,et["T14.09"]/4.032])}let P=R([I,z]),D=R($r),L=lr(t,Kt(0,Ae.back)),N=oo([Cn.east,Cn.north,L[2]],Cn.angle),G=Ae.depth/2,K=Ae.halfWidth-G,O=Ae.back+G;r.push({host:"school",edge:[...Kt(-K,O),...Kt(K,O),G]});let H=[Kt(-Ae.halfWidth,Ae.back),Kt(Ae.halfWidth,Ae.back),Kt(Ae.halfWidth,O+G),Kt(-Ae.halfWidth,O+G)];return{posts:i,spans:a,pole:c,portal:l,steps:w,emitter:h,feet:n,barriers:r,lamp:P,opposite:D,door:N,treads:H}}var hn=[.157,.19,.075],Bi=[.343,.415,.176],xs=[.644,.561,.307],fr=[.245,.175,.113];function ws(t,o=!1){let r=new Pt;for(let n=0;n<(t?11:5);n++){let i=n*2.39996,a=Math.cos(i),c=Math.sin(i),f=.17+.072*(n%6),u=1.04-.105*(n%5),d=(n%3===0?.034:.02)*(t?1:1.66),h=(R,P,D)=>[a*R-c*D,c*R+a*D,P],l=h(.025,-.056,-d),b=h(.025,-.056,d),p=h(f,u,0),y=lt(n%7===5?xs:Bi,1+n%4*.105);if(!t){r.triangle(l,b,p,hn,ot.blade,y);continue}let x=u*(n%3===0?.74:.55),w=.77*d,A=h(f*.35,x,w),I=h(f*.35,x,-w),z=lt(y,.8);r.triangle(l,b,A,hn,ot.blade,z),r.triangle(A,I,l,z,ot.blade,hn),r.triangle(I,A,p,z,ot.blade,y);for(let R of[-1,1]){let P=R*.238+.056*Math.sin(n*12),D=[P,-.26,0],L=[P,.27,0],N=R<0?D:L;r.triangle([N[0]+a*d,N[1]+c*d,-.04],[N[0]-a*d,N[1]-c*d,-.04],[N[0]-c*.31,N[1]+a*.24,u*(.39+.22*(n%3))],hn,ot.blade,lt(y,.93))}}if(o)for(let n of[-1,1]){let i=[n*.17,.07,1.12],a=[n*.22,.086,1.34];r.triangle([-.014,0,0],[.014,0,0],i,hn,ot.blade,xs),r.triangle([i[0]-.025,.07,1.07],[i[0]+.025,.07,1.07],a,xs,ot.blade),r.triangle([i[0],.05,1.08],[i[0],.1,1.08],a,xs,ot.blade)}return r}function j0(){let t=new Pt;for(let o=0;o<6;o++){let r=Math.sin(2.4*o),n=Math.cos(2.4*o),i=.56+.12*(o%4),a=[0,0,-.08],c=[.6*i*n,.6*i*r,.49],f=[i*n,i*r,.38+o*.095];for(let u of[-1,1]){let d=[c[0]+.138*r*u,c[1]-.138*n*u,.56];t.triangle(a,d,c,hn,ot.blade,Bi),t.triangle(d,f,c,[.323,.43,.183],ot.blade,Bi)}}return t}function q0(){let t=new Pt,o=[.53,.357,.159],r=[-.55,0,.085],n=[-.14,0,.056],i=[.47,.05,.164];for(let a of[-1,1]){let c=[-.093,a*.236,.118+a*.044];t.triangle(r,n,c,fr,ot.matte,o),t.triangle(n,c,i,o,ot.matte,lt(o,.76))}return t.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],fr),t}function C0(){let t=new Pt;return t.tube([-.56,0,.015],[.09,0,.027],.037,.021,fr,ot.wood,4),t.tube([.09,0,.027],[.48,.088,.015],.021,.009,fr,ot.wood,4),t.tube([.07,0,.024],[.27,-.11,.018],.02,.007,fr,ot.wood,4),t}function B0(){let t=new Pt,o=[.354,.274,.197],r=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([n,i,a,c,f])=>Array.from({length:7},(u,d)=>{let h=Math.PI*d/6;return[n,i-c*Math.cos(h),a+f*Math.sin(h)]}));for(let n=1;n<r.length;n++)for(let i=1;i<r[n].length;i++){let a=r[n-1],c=r[n];t.quad(a[i-1],c[i-1],c[i],a[i],lt(o,.83+.17*Math.sin(i*1.95+n*.48)),ot.wood)}return t.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,o,ot.wood,6),t.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,o,ot.wood,6),t}function N0(){let t=new Pt,o=[.487,.436,.371],r=(n,i)=>{let a=n%6,c=Math.PI*a/3,f=i?.331:.524;return[Math.cos(c)*f+(i?.06:0),Math.sin(c)*f,i?.159+.063*(a%3):-.16]};for(let n=0;n<6;n++){let i=r(n,!1),a=r(n+1,!1),c=r(n+1,!0),f=r(n,!0),u=lt(o,.92+.09*(n%3));t.triangle(i,a,c,lt(o,.48),ot.matte,u),t.triangle(c,f,i,u,ot.matte,lt(o,.48)),t.triangle(f,c,[.06,0,.294],u)}return t}var ce=8,hr={desktop:43,compact:29};function Ms(t,o,r){let n=Math.imul(t,73856093)^Math.imul(o,19349663)^Math.imul(r+Ve.from,83492791);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function U0(t,o,r,n,i,a=0){let c=[],f=r*ce,u=n*ce,d=i?hr.compact:hr.desktop,{data:h,shelter:l,blocked:b}=o,p=a===21?3:a===14||i?10:21;for(let y=f;y<f+ce;y++)for(let x=u;x<u+ce;x++)for(let w=0;w<p;w++){let A=J=>Ms(y,x,w*16+J),I=y+A(1),z=x+A(2),R=Co(I,z);if(R<0||b[R]||h[4*R+3]<65)continue;let P=h[R*4]/255,D=l[R]/255,L=h[4*R+1]/255,N=.51+.24*Math.sin(1.74*I-.58*z+Math.cos(z))+.15*Math.sin(3.13*z+I)+.1*Math.cos(4.7*I-2.6*z),G=A(3),K,O,H,B,C;if(G<P*(.08+1.54*N)*(1-.28*D)){let J=A(4)<.112+.44*D,rt=A(5)<.084&&P>.47;K=J?"herb":rt?"head":"grass",B=(.022+.267*P*(.28+.72*N)*(.27+1.08*A(6)))*(J?.45:rt?1.23:1),O=J?.064+.114*A(7):.124+B*.78+A(7)*.144,H=O*(.6+.58*A(12)),C=J?12:w<3?d*(.75+.25*A(8)):w<10?13.5+7*A(8):8+6*A(8)}else if(w<7&&A(9)<D*(.64+.65*N))K=A(4)<.143?"twig":"leaf",O=K==="twig"?.12+.216*A(5):.055+.079*A(5),H=O*(.78+.21*A(6)),B=O,C=8+6*A(7);else if(w<6&&A(10)<(.104+L*.468)*(1-P*.85)*(.09+1.3*N))K="gravel",O=.023+.106*A(4)**2,H=O*(.48+.38*A(5)),B=O*(.49+.53*A(6)),C=8+5*A(7);else continue;if(C<=a)continue;let U=t.level(I,z);if(U===null||!(U>.35))continue;let nt=(.76+A(0)*.435+.081*N)*(1-.21*D);c.push({kind:K,...oo([I,z,U],A(11)*Math.PI*2,[O,H,B],nt),range:C})}if(a)return c;for(let[y,x,w]of t.stems){if(y<f||y>=f+ce||x<u||x>=u+ce)continue;let A=Co(y,x),I=t.level(y,x);if(A<0||h[A*4+3]<65||b[A]&bo||I===null||!(I>.35))continue;let z=Math.round(y*10),R=Math.round(x*10),P=Ms(z,R,0)*Math.PI*2,D=3+Math.floor(Ms(z,R,33)*3);for(let L=0;L<D;L++){let N=J=>Ms(z,R,L*8+J),G=P+L*2.39996+N(1)*.72,K=w+.24+N(2)*.78,O=y+K*Math.cos(G),H=x+K*Math.sin(G),B=Co(O,H),C=t.level(O,H);if(B<0||b[B]&bo||C===null||Math.abs(C-I)>.16)continue;let U=!0;for(let J=1;J<6;J++){let rt=J/6,at=y+(O-y)*rt,Z=x+(H-x)*rt,ut=t.level(at,Z);if(ut===null||Math.abs(ut-I-(C-I)*rt)>.025||b[Co(at,Z)]&bo){U=!1;break}}if(!U)continue;let nt=Math.atan2(C-I,K);c.push({kind:"root",...oo([y,x,I],G,[K,.57+N(3)*.62,.65+N(4)*.39],.91+.28*N(5),nt),range:14})}}return c}var rh={post:()=>ji(!0),postFar:()=>ji(!1),pole:()=>qi(!0),poleFar:()=>qi(!1),portal:()=>Ci(!0),portalFar:()=>Ci(!1),link:z0,cable:I0,grass:()=>ws(!0),head:()=>ws(!0,!0),meadow:()=>ws(!1),herb:j0,gravel:N0,leaf:q0,twig:C0,root:B0,lamp:_0,lyceum:()=>Li(!0),lyceumFar:()=>Li(!1)},Ui=`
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
`,O0=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${ot.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${ot.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,V0=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${ot.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${ot.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,Ts=11,Ni=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(Ts*16);allocated=0;cursor=0;constructor(o,r){this.gl=o;let n=o.createBuffer(),i=o.createBuffer(),a=o.createVertexArray();if(!n||!i||!a)throw o.deleteBuffer(n),o.deleteBuffer(i),o.deleteVertexArray(a),new Error("Unable to allocate square meshes");this.shape=n,this.copies=i,this.vao=a;let c=r.data;this.vertices=c.length/$e,o.bindVertexArray(a),o.bindBuffer(o.ARRAY_BUFFER,n),o.bufferData(o.ARRAY_BUFFER,c,o.STATIC_DRAW);function f(u,d,h,l=!1){o.enableVertexAttribArray(u),o.vertexAttribPointer(u,d,o.FLOAT,!1,(l?Ts:$e)*4,h*4),l&&o.vertexAttribDivisor(u,1)}f(0,3,0),f(1,3,3),f(2,4,6),o.bindBuffer(o.ARRAY_BUFFER,i),f(3,4,0,!0),f(4,4,4,!0),f(5,3,8,!0),o.bindVertexArray(null)}emit(o,r){if(this.cursor===this.buffer.length){let a=new Float32Array(this.cursor*2);a.set(this.buffer),this.buffer=a}let n=this.buffer,i=this.cursor;n[i]=o.point[0],n[i+1]=o.point[1],n[i+2]=o.point[2],n[i+3]=o.tint,n[i+4]=Math.cos(o.yaw),n[i+5]=Math.sin(o.yaw),n[i+6]=Math.cos(o.pitch),n[i+7]=Math.sin(o.pitch),n[i+8]=o.size[0]*r,n[i+9]=o.size[1]*r,n[i+10]=o.size[2]*r,this.cursor+=Ts}draw(){if(!this.cursor)return 0;let o=this.gl;return o.bindBuffer(o.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(o.bufferData(o.ARRAY_BUFFER,this.buffer.byteLength,o.DYNAMIC_DRAW),this.allocated=this.buffer.length),o.bufferSubData(o.ARRAY_BUFFER,0,this.buffer,0,this.cursor),o.bindVertexArray(this.vao),o.drawArraysInstanced(o.TRIANGLES,0,this.vertices,this.cursor/Ts),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},ks=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(o,r,n,i,a){this.gl=o,this.site={level:r.level,stems:r.stems},this.field=n,this.fixtures=i,this.compact=a}push(o,r,n=1){let i=this.streams.get(o);i||(i=new Ni(this.gl,rh[o]()),this.streams.set(o,i)),i.emit(r,n)}detailed(o,r,n){let i=r<n*(this.near.has(o)?1.09:.93);return i?this.near.add(o):this.near.delete(o),i}ground(o){let[r,n,i]=o.eye,a=this.compact?hr.compact:hr.desktop,[c,f,u,d]=go;for(let[l,b]of this.tiles)((b.u-r)**2+(b.v-n)**2>(a+16)**2||i>a+30)&&this.tiles.delete(l);if(r<c-a||n<f-a||r>c+u+a||n>f+d+a||i>a+24)return;let h=ce*.71;for(let l=Math.floor((r-a)/ce);l<=Math.floor((r+a)/ce);l++)for(let b=Math.floor((n-a)/ce);b<=Math.floor((n+a)/ce);b++){let p=(l+.5)*ce,y=(b+.5)*ce;if(p<c-h||y<f-h||p>c+u+h||y>f+d+h||(p-r)**2+(y-n)**2>(a+h)**2)continue;let x=this.site.level(p,y);if(x===null||!o.visible(p,y,x,h+2))continue;let w=l+b*1024,A=Math.hypot(p-r,y-n)-h,I=A>=21?21:A>=14?14:0,z=this.tiles.get(w);(!z||z.floor>I||z.floor<I&&A>I+ce)&&(z={u:p,v:y,floor:I,items:U0(this.site,this.field,l,b,this.compact,I)},this.tiles.set(w,z));for(let R=0;R<z.items.length;R++){let P=z.items[R],D=P.point[0],L=P.point[1],N=P.point[2],G=(D-r)**2+(L-n)**2+(N-i)**2;if(G>=P.range*P.range)continue;let K=P.kind==="grass"||P.kind==="head",O=Math.sqrt(G),H=o.pixelsPerMetreAtOne*(K?P.size[2]:P.size[0])/O,B=Math.min(1,(1-O/P.range)*4.5,(H-2.25)*.5);if(B<.02||H*B<.66)continue;let C=P.kind==="root"?P.size[0]+.33:Math.max(P.size[0],P.size[1],1.4*P.size[2]);if(!o.visible(D,L,N,C))continue;let U=Math.min(this.compact?7:12,o.pixelsPerMetreAtOne*P.size[2]/10),nt=K&&!this.detailed(P,O,U)?"meadow":P.kind;this.push(nt,P,B)}}}cast(o=!0){let{posts:r,pole:n,portal:i,spans:a,lamp:c}=this.fixtures;this.push("poleFar",n),c&&this.push("lamp",c),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",i);for(let f of r)this.push("postFar",f);if(o)for(let f of a)for(let u of f.line)this.push("cable",u);return this.flush()}draw(o){let{posts:r,spans:n,pole:i,portal:a}=this.fixtures,[c,f,u]=o.eye,d=(y,x,w,A)=>{let[I,z,R]=y.point;if(!o.visible(I,z,R+A*.8,A))return;let P=Math.hypot(I-c,z-f,R-u);if(P>205)return;let D=Math.min(this.compact?31:48,A*o.pixelsPerMetreAtOne/10);this.push(this.detailed(y,P,D)?x:w,y)};d(i,"pole","poleFar",3.65),this.fixtures.lamp&&d(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&d(this.fixtures.opposite,"lamp","lamp",2.45);let h=this.fixtures.door,[l,b,p]=h.point;o.visible(l,b,p+7,19)&&Math.hypot(l-c,b-f)<148&&this.push(Math.hypot(l-c,b-f)<88?"lyceum":"lyceumFar",h),d(a,"portal","portalFar",3.2);for(let y of r)d(y,"post","postFar",.65);for(let y of n){let[x,w,A]=y.centre;if(!o.visible(x,w,A,2.4))continue;let I=Math.hypot(x-c,w-f,A-u);if(I>105)continue;let z=this.detailed(y,I,Math.min(this.compact?7:12,.02*o.pixelsPerMetreAtOne));for(let R of z?y.links:y.line)this.push(z?"link":"cable",R)}return this.ground(o),this.flush()}flush(){let o=0;for(let r of this.streams.values())o+=r.draw();return this.gl.bindVertexArray(null),o}dispose(){for(let o of this.streams.values())o.dispose();this.streams.clear(),this.tiles.clear()}};function G0(t,o,r,n){let{grid:[i,a],origin:c,cell:f}=t,{west:u,south:d,width:h,height:l,pitch:b}=cn,p=(u-c[0])/f,y=(d-c[1])/f;if(f!==b||!Number.isInteger(p)||!Number.isInteger(y)||p<0||y<0||p+h>i||y+l>a||r.length!==h*l)throw new Error("Выпуски рельефа не совпадают.");let x=o.values.slice();for(let A=0;A<l;A++)x.set(r.subarray(A*h,(A+1)*h),p+i*(A+y));let w=(A,I)=>h0(r,A,I)??o.level(A,I);return{era:o.era,source:o,values:x,level:w,paving:n}}function sh(t){let{data:o}=t,r=new Uint32Array(o.buffer,o.byteOffset,o.length),n=E0().data,i=new Float32Array(o.length+n.length/$e*4),a=new Uint32Array(i.buffer),c=0;for(let f=0;f<o.length;f+=12){let u=Math.min(o[f+1],o[f+5],o[f+9]),d=Math.max(Math.abs(o[f]),Math.abs(o[f+4]),Math.abs(o[f+8])),h=Math.max(o[f+2],o[f+6],o[f+10]);u>11.28&&d<12.5&&h<12.9||(a.set(r.subarray(f,f+12),c),c+=12)}for(let f=0;f<n.length;f+=$e)i[c++]=n[f],i[c++]=n[f+1],i[c++]=n[f+2],a[c++]=64678123;return{...t,data:i.subarray(0,c)}}function $0({data:t,walls:o}){let r=new Float32Array(t.length/$e*4),n=new Uint8ClampedArray(r.buffer),i=0,a=-1/0,c=1/0;for(let f=0,u=0;f<t.length;f+=$e,u+=4){let d=t[f],h=t[f+1],l=t[f+2];r[u]=d,r[u+1]=h,r[u+2]=l,i=Math.max(i,d*d+h*h+l*l),a=Math.max(l,a),c=Math.min(l,c);for(let p=0;p<3;p++)n[u*4+12+p]=t[f+6+p]*255;let b=t[f+9];n[u*4+15]=b===ot.iron?2:b===ot.wood?6:b===ot.glass?5:3}return{data:r,walls:o,radius:Math.sqrt(i),top:a,bottom:c,complete:!0}}function H0(t,o,r,n,i,a){if(!uo(o))return;if(n.source){let b=0;for(let p=1;p<=t.meta.count;p++){let y=p*16,x=r[y],w=r[y+1];if(o<r[y+11]||o>=r[y+15]||x<92||x>1736||w<-1275||w>468)continue;let A=a(p),I=n.level(x,w),z=Me.has(A[0])||A[0]==="reed",R=A[6]==="green-garden"&&A[0]==="garden-lime"?zi[b++]:A[0]==="quay-lime"?ps(x,w):void 0;if(R){let{root:P,angle:D,width:L,height:N}=R,G=2*Me.get(A[0])[1],K=t.forms.get(A[0]).top;r.set([...P,De(n.level,P),D,L/G,L/G,N/K],y);continue}if(z?g0(x,w,I):b0(A[0],x,w,A[6]==="navigation"))r[y+11]=r[y+15];else if(z){let P=n.source.level(x,w);r[y+2]=I+Math.max(-.21,Math.min(.16,r[y+2]-P))}}if(b!==zi.length)throw new Error("В выпуске изменились посадки Демидовского сада.")}for(let b of["usp-19","bell-19"]){let p=i[b]?.row,y=p*16;if(!p||a(p)[0]!==b||!(r[y+11]<=o&&o<r[y+15]))return}let c=i["bell-19"].row*16,f=t.forms.get("bell-19");if(!f||Math.hypot(r[c]-ni[0],r[c+1]-ni[1])>.01)throw new Error("Изменилась привязка колокольни.");let u=nc/(f.top-f.bottom);r[c]=fo[0],r[c+1]=fo[1],r[c+2]=De(n.level,fo)-f.bottom*u,r[c+6]=u;let d="demidov-law",h=i[d]?.row*16,l=new Map;for(let[b,p]of n.churches??[]){let y=i[b]?.row;if(y&&a(y)[0]===b&&r[y*16+11]<=o&&o<r[y*16+15]){let x=R0(b);if(!x)l.set(b,p);else{let w=$0(x);l.set(b,{...p,addition:w,radius:Math.max(p.radius,w.radius),top:Math.max(p.top,w.top)})}}}r[h+11]<=o&&o<r[h+15]&&t.forms.has(d)&&l.set(d,sh(t.forms.get(d)));for(let[b,p]of nr){let y=t.summerRows?.get(b);if(!y)continue;let x=y*16;if(r[x+11]>o||r[x+15]<=o)continue;let w=p(n.level),[A,I]=w.source;if(Math.hypot(r[x]-A,r[x+1]-I)>.02)throw new Error("Изменилась привязка "+b);r.set([...w.centre,w.floor,w.angle,1,1,1,0,1,1,1],x),r.set([1,1,1],x+12),l.set(b,$0(w))}return l}function ih(t,o,r,n){if(!uo(r)||!o.gardens.includes("green-lyceum"))return;let{meta:i,forms:a}=t,[c,f,u,d]=go,h=new Set(["bell-19","usp-19","demidov-law"]),l=o.positions,b=[],p=[];for(let y=1;y<=i.count;y++){let x=y*16;if(r<l[x+11]||r>=l[x+15]||o.forest?.omitted.has(y))continue;let w=l[x],A=l[x+1],I=l[x+4],z=l[x+5],R=n(y),P=R[0],D=o.summer?.get(P)??a.get(P);if(!D||R[6]==="navigation"||P==="reed")continue;let L=D.radius*Math.max(I,z)+5;if(w+L<c||A+L<f||w-L>c+u||A-L>f+d)continue;if(h.delete(P),Me.has(P)){b.push([w,A,Math.max(.32,I*.24)]);continue}if(D.walls){p.push(...D.walls);continue}let N=Math.cos(l[x+3]),G=Math.sin(l[x+3]),K=(O,H)=>[w+O*I*N-H*z*G,A+O*I*G+H*z*N];if(R[6]==="site"){let O=D.data;for(let H=0;H<O.length;H+=12){if(Math.min(O[H+2],O[H+6],O[H+10])>1.3)continue;let B=(O[H+4]-O[H])*(O[H+9]-O[H+1])-(O[H+8]-O[H])*(O[H+5]-O[H+1]);Math.abs(B)<.002||p.push([K(O[H],O[H+1]),K(O[H+4],O[H+5]),K(O[H+8],O[H+9])])}continue}for(let[O,H,B,C]of fi(D))p.push([K(O,H),K(B,H),K(B,C),K(O,C)])}if(!h.size)return{stems:b,walls:p,level:(y,x)=>_i(i,o.surface.values,y,x)}}function X0(t,o,r,n,i,a){let c=ih(r,n,i,a);c&&t.flush();let f=c&&L0(c.level),u=dc(r,n,i,a,f?.emitter);if(!c)return new On(t,o,n,u);c.walls.push(f.steps,f.treads);let d=u.routes.filter(({key:z})=>["portico","frontage","entrance","margin","green-lyceum","green-courtyard"].includes(z));c.ways=d.filter(z=>z.material!==Qo.verge),c.verge=d.filter(z=>z.material===Qo.verge);let h=u.lights.filter(z=>z.type!=="pendant").map(({x:z,y:R})=>[z,R,.18]),l=Nc(c,[...h,...f.feet]),b=n.surface.paving,p=u.habitat;u.habitat=(z,R)=>{let P=Co(z,R);if(P>=0&&l.data[4*P+3]>64)return"sealed";let D=c0(z,R)*4;return b&&D>=0&&b[D+3]>55&&b[D]<84?"sealed":p(z,R)},u.visits.unshift(fc);let y=new ks(t,c,l,f,o.compact),x,w,A;function I(){y.dispose(),A&&t.deleteTexture(A),x&&t.deleteProgram(x.program),w&&t.deleteProgram(w.program)}try{x=o.detailProgram(Ui+"void main(){gl_Position=vec4(shadowClip(mounted()),1.);}"),w=o.detailProgram(Ui+O0+"void main(){prepareDetail();gl_Position=project(localPosition);}",V0+`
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
   `),A=S0(t,l,b);let z={texture:A,draw(P,D,L){if(L){let[C,U,nt,J]=go,[rt,at]=D.centre;if(Math.hypot(rt-C-nt/2,at-U-J/2)>Math.hypot(nt,J)/2+D.span*3+145)return;x.use(P,D.centre,D.span),y.cast();return}w.use(P,D.centre,D.span),D.street.bind(w),w.sampler("shade",3,D.shadows.depth);let{eye:N,right:G,up:K,forward:O,horizontal:H,vertical:B}=P;y.draw({eye:N,pixelsPerMetreAtOne:t.drawingBufferHeight/(2*B),visible(C,U,nt,J){let rt=C-N[0],at=U-N[1],Z=nt-N[2],ut=pt=>rt*pt[0]+at*pt[1]+Z*pt[2],ft=ut(O)+J;return ft>0&&Math.abs(ut(G))<ft*H+J&&Math.abs(ut(K))<ft*B+J}})},dispose:I},R=new On(t,o,n,u,z);R.barriers.push(...f.barriers.map(({edge:P})=>P));for(let P of[f.steps,f.treads])for(let[D,L]of P.entries())R.barriers.push([...L,...P.at(D-1),0]);return R}catch(z){throw I(),z}}function W0(t,o,r){let n=o.objects[r];if(!n||o.redirects[r])return;let i=n[0];if(t.sites[i]?.row===r||n[6]==="survey"&&/^[wr]\d+$/.test(n[8])&&i==="house-"+n[8])return i}function Y0(t,o,r){let n=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(t),i=setTimeout(o,n?24e4:3e4),a;return n&&(a=setTimeout(o,6e4)),{received(c){!n||c<=0||(clearTimeout(a),a=setTimeout(o,3e4),r?.(c))},close(){clearTimeout(a),clearTimeout(i)}}}var Z0=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function J0(t){return Z0.has(t)}function Q0(t,o,r){for(let n=1;n*16<t.length;n++){let i=n*16;if(t[i+11]>2026||t[i+15]<=2026)continue;let a=t[i],c=t[i+1];if(a<-300||a>400||c<-270||c>350)continue;let f=o(n)[0];if(!(f!=="auto"&&!Z0.has(f)))for(let[u,d,h,l,b,p]of r){let y=a-u,x=c-d;if(Math.abs(y*h+x*l)<=b&&Math.abs(x*h-y*l)<=p){t[i+11]=t[i+15];break}}}}function Be(t){if(!t)throw new Error("Invalid December 2026 geometry")}function tl(t){let o=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(t,4,o)));Be(r.format==="YDW1"&&r.year===2026);for(let[c,f]of[[r.walks,6],[r.clearings,6],[r.barriers,5],[r.pools,5]])Be(Array.isArray(c)&&c.length>0&&c.every(u=>u.length===f&&u.every(Number.isFinite)));Be(r.walks.length===4&&r.walks.every(([,,c,f,u,d])=>Math.abs(c*c+f*f-1)<1e-4&&u>0&&d>0)),Be(r.roads.length>0&&r.roads.every(c=>c.length===4&&c.every(Number.isFinite)));let n=4+Math.ceil(o/4)*4;function i(c){Be(Number.isSafeInteger(c)&&c>=0&&n+c<=t.byteLength);let f=new Uint8Array(t,n,c);return n+=c,f}let a=r.models.map(([c,f,u,d,h])=>{Be(f>0&&u>0&&u%3===0&&h>0&&[f,u,d,h].every(Number.isInteger));let l=i(f*16),b=i(u*4),p=i(d*20),y=i(h*24),x=new Uint32Array(t,b.byteOffset,u);return Be(x.every(w=>w<f)),{name:c,vertices:l,indices:b,lights:p,poses:y,count:h}});return Be(n===t.byteLength),{...r,models:a}}function el(t,o,r){let{vertices:n,indices:i}=t.models.find(l=>l.name==="linden"),a=new Float32Array(n.buffer,n.byteOffset,n.length/4),c=new Uint32Array(i.buffer,i.byteOffset,i.length/4),f=new Float32Array(c.length*4),u=new Uint8Array(f.buffer),d=0;for(let l=2;l<a.length;l+=4)d=Math.max(d,a[l]);let h=0;for(let l=0;l<c.length;l+=3){let b=4*c[l],p=4*c[l+1],y=4*c[l+2];if(r){let x=a[p]-a[b],w=a[p+1]-a[b+1],A=a[p+2]-a[b+2],I=a[y]-a[b],z=a[y+1]-a[b+1],R=a[y+2]-a[b+2];if(Math.hypot(w*R-A*z,A*I-x*R,x*z-w*I)<.095)continue}for(let x of[b,p,y]){for(let w=0;w<3;w++)f[h+w]=a[x+w]*o/d;u.set([89,68,61,10],4*(h+3)),h+=4}}return f.subarray(0,h)}var ur=[-320,-320,768,704],dr=[-2560,-1728,4608,4608];function K0(t,o,r,n){let i=n?ur:dr,a=n?2:1/3,c=document.createElement("canvas");c.width=i[2]*a,c.height=i[3]*a;let f=c.getContext("2d");f.fillStyle="#000",f.fillRect(0,0,c.width,c.height),f.setTransform(a,0,0,a,-i[0]*a,-i[1]*a),f.globalCompositeOperation="lighter";for(let[d,h,l,b,p]of o){let y=f.createRadialGradient(d,h,0,d,h,l),x=(b&16777215).toString(16).padStart(6,"0");for(let[w,A]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])y.addColorStop(w,"#"+x+Math.round(p*A*255).toString(16).padStart(2,"0"));f.fillStyle=y,f.fillRect(d-l,h-l,2*l,2*l)}if(n){f.globalCompositeOperation="destination-out";let d={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:h,poses:l}of n){let b=d[h];if(!b)continue;let p=new Float32Array(l.buffer,l.byteOffset,l.byteLength/4);for(let y=0;y<p.length;y+=6){let x=p[y+5]*b;f.save(),f.translate(p[y],p[y+1]),f.rotate(h==="digits"?Math.atan2(p[y+4],p[y+3])+Math.PI/2:-.43),h==="digits"?f.scale(3.9,.83):b<1.3&&(f.scale(1.7,.89),f.translate(x*.56,0));let w=x*1.52,A=f.createRadialGradient(0,0,0,0,0,w);A.addColorStop(0,"rgba(0,0,0,.68)"),A.addColorStop(.43,"rgba(0,0,0,.40)"),A.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=A,f.fillRect(-w,-w,w*2,w*2),f.restore()}}}let u=r(t,c);return c.width=c.height=1,u}var Es=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${ur[0]}.,${ur[1]}.))/vec2(${ur[2]}.,${ur[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${dr[0]}.,${dr[1]}.))/vec2(${dr[2]}.,${dr[3]}.);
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
`,ah=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,ch=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,lh=`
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
`,fh=`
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
`,hh=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,un=16711680;function uh(){let t=[];function o(r,n){let i=r*Math.PI/10,a=n*Math.PI/10,c=.926*Math.sin(a);return[c*Math.cos(i),c*Math.sin(i),1.014-.926*Math.cos(a),0]}for(let r=0;r<20;r++)for(let n=0;n<10;n++){let i=o(r,n),a=o(r+1,n),c=o(r+1,n+1),f=o(r,n+1);n&&t.push(...i,...a,...c),n<9&&t.push(...c,...f,...i)}return new Float32Array(t)}var As=class{buffers=[];arrays=[];batches=[];constructor(o,r,{Pipeline:n,header:i,lens:a,air:c,paint:f,winterModels:u=[]}){this.gl=o;let[d,h,l,b]=r.walks;this.laneAxis=b.slice(0,4),this.laneExtent=b.slice(4),this.globes=[];for(let{name:y,poses:x}of r.models){if(y!=="laceBird"&&y!=="rosette")continue;let w=new Float32Array(x.buffer,x.byteOffset,x.length/4);for(let A=0;A<w.length;A+=6)this.globes.push(w[A],w[A+1])}Be(this.globes.length===6),this.musicAxis=l.slice(0,4),this.musicExtent=l.slice(4),this.cinemaAxis=d.slice(0,4),this.merchantAxis=h.slice(0,4),this.walkExtents=[...d.slice(4),...h.slice(4)];let p=i+a+ah;try{this.map=K0(o,r.pools,f,r.models);let y=new ArrayBuffer(r.roads.length*20),x=new Uint8Array(y),w=new Float32Array(y),A=r.roads.map(([I,z,R,P],D)=>{w.set([I,z,R+4.4,-8*P],D*5);let L=D%9===1;return x.set(L?[184,216,255,190]:[255,192,116,206],D*20+16),[I,z,18+P*13,L?12641023:16763796,.41*P]});this.roads=K0(o,A,f),this.roadPoints=this.array(x,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=r.roads.length,o.bindVertexArray(null),this.solid=new n(o,p+ch,i+a+c+Es+lh),this.stars=new n(o,p+fh,i+hh);for(let I of r.models){let{name:z,count:R,vertices:P,indices:D,lights:L,poses:N}=I,G=this.buffer(N),K=this.array(P,G,!1);this.buffer(D,o.ELEMENT_ARRAY_BUFFER);let O=L.length?this.array(L,G,!0):null,H=z==="laceBird"||z==="rosette",B=H?uh():null,C=new Float32Array(P.buffer,P.byteOffset,P.length/4),U=0;for(let nt=0;nt<C.length;nt+=4)U=Math.max(U,Math.hypot(C[nt],C[nt+1],C[nt+2]));this.batches.push({name:z,finish:z==="ice"?1:z==="hall"?2:z==="slope"?3:0,feature:un+1+u.indexOf(H?"laceBird":z),shell:B&&{mesh:this.array(B,G,!1),count:B.length/4},count:R,radius:U,instances:G,poses:new Float32Array(N.buffer,N.byteOffset,N.length/4),visible:new Float32Array(R*6),mesh:K,points:O,faces:D.length/4,bulbs:L.length/20}),o.bindVertexArray(null)}}catch(y){throw this.dispose(),y}}buffer(o,r=this.gl.ARRAY_BUFFER){let n=this.gl,i=n.createBuffer();return Be(i),this.buffers.push(i),n.bindBuffer(r,i),n.bufferData(r,o,n.STATIC_DRAW),i}array(o,r,n){let i=this.gl,a=i.createVertexArray();Be(a),this.arrays.push(a),i.bindVertexArray(a),this.buffer(o);let c=(f,u,d,h,l)=>{i.enableVertexAttribArray(f),i.vertexAttribPointer(f,u,d,!1,h,l)};return c(0,3,i.FLOAT,n?20:16,0),c(1,4,i.UNSIGNED_BYTE,n?20:16,n?16:12),n&&c(4,1,i.FLOAT,20,12),i.bindBuffer(i.ARRAY_BUFFER,r),c(2,3,i.FLOAT,24,0),c(3,3,i.FLOAT,24,12),i.vertexAttribDivisor(2,1),i.vertexAttribDivisor(3,1),a}cull(o,r,n){let i=this.gl,a=i.drawingBufferHeight/(2*o.vertical);for(let c of this.batches){let{poses:f,visible:u,radius:d}=c,h=0;for(let l=0;l<f.length;l+=6){let b=(d+1)*f[l+5],p=r(o,f[l],f[l+1],f[l+2],b);!Number.isFinite(p)||b*a/p<(n?2.2:.67)||(u.set(f.subarray(l,l+6),h),h+=6)}c.count=h/6,h&&(i.bindBuffer(i.ARRAY_BUFFER,c.instances),i.bufferSubData(i.ARRAY_BUFFER,0,u,0,h))}}draw(o,r,n,i){let{gl:a,solid:c,stars:f}=this;r||this.cull(o,n,i),c.use(o,[0,0,0],1),c.sampler("lamps",5,this.map),c.sampler("streets",6,this.roads),a.uniform1i(c.at("december"),1),a.uniform1i(c.at("picking"),Number(r));for(let u of this.batches)u.count&&(a.uniform1i(c.at("finish"),u.finish),a.uniform1i(c.at("feature"),u.feature),a.bindVertexArray(u.mesh),a.drawElementsInstanced(a.TRIANGLES,u.faces,a.UNSIGNED_INT,0,u.count),r&&u.shell&&(a.bindVertexArray(u.shell.mesh),a.drawArraysInstanced(a.TRIANGLES,0,u.shell.count,u.count)));if(!r){f.use(o,[0,0,0],1),a.uniform1f(f.at("height"),a.drawingBufferHeight),a.depthMask(!1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);for(let u of this.batches)u.count&&u.points&&(a.bindVertexArray(u.points),a.drawArraysInstanced(a.POINTS,0,u.bulbs,u.count));o.eye[2]>52&&(a.bindVertexArray(this.roadPoints),a.drawArraysInstanced(a.POINTS,0,this.roadCount,1)),a.disable(a.BLEND),a.depthMask(!0)}a.bindVertexArray(null)}dispose(){let o=this.gl;for(let r of this.arrays)o.deleteVertexArray(r);for(let r of this.buffers)o.deleteBuffer(r);this.map&&o.deleteTexture(this.map),this.roads&&o.deleteTexture(this.roads),this.solid&&o.deleteProgram(this.solid.program),this.stars&&o.deleteProgram(this.stars.program)}};var Oi="Собинова, 33";function rl(t){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(t)}function Ps(){return Vi($i(ro),119)}function Vi(t,o){let r=new Uint32Array(t.buffer),n=[];for(let i=0;i<t.length;i+=5){let a=r[i+3],c=a>>>24&15;n.push(t[i],t[i+1],Math.max(-.036,t[i+2]),(a&255)/255,(a>>>8&255)/255,(a>>>16&255)/255,c===5||c===15?.62:.064)}return Zr(n,o)}var ro=15389,zs="house-w115478389",dh=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],Ne=19.31,no=11.78,xo=[233,121,77,12],pr=[211,86,52,12],Rs=[247,150,102,12],Ue=[138,56,35,12],ph=[242,228,203,13],Vo=[74,48,43,14],Ss=[59,60,66,14],mh=[69,77,89,5],mr=[106,106,110,2],ol=[147,151,157,13],Fs=[153,75,46,14],$o=[2.45,6,8.29,10.58,13.65,17.52],nl=3.35,be=7.84;function $i(t,o=!1){let r=[];function n(z,R,P,D){let L=z/Ne,N=R/no,[G,K,O,H]=dh,B=rt=>(1-N)*(G[rt]*(1-L)+K[rt]*L)+N*(H[rt]*(1-L)+O[rt]*L),[C,U,nt,J=8]=D;r.push(B(0),B(1),P,C|U<<8|nt<<16|J<<24,t)}function i(z,R,P,D,L){for(let N of[z,R,P,P,D,z])n(...N,L)}function a(z,R,P,D){for(let L of[z,R,P])n(...L,D)}function c(z,R,P,D){let L=(C,U,nt,J,rt)=>i(z(...C),z(...U),z(...nt),z(...J),rt);function N(C,U,nt,J,rt,at){U>C&&J>nt&&L([C,rt,nt],[U,rt,nt],[U,rt,J],[C,rt,J],at)}function G(C,U,nt,J,rt,at,Z=.002){N(C,U,nt,J,rt,at),L([C,rt,J],[U,rt,J],[U,Z,J],[C,Z,J],at),L([C,Z,nt],[U,Z,nt],[U,rt,nt],[C,rt,nt],Ue);for(let ut of[C,U])L([ut,Z,nt],[ut,rt,nt],[ut,rt,J],[ut,Z,J],at)}let K=R===Ne&&P===$o,O=$o.at(-1);function H(C,U){let nt=U?nl:-.87,J=U?be:nl,rt=0;for(let at of C){let Z=K&&!U&&at===O,ut=Z?.765:.604,ft=at-ut,pt=at+ut,vt=Z?-.04:U?4.39:.72,mt=Z?2.76:U?6.47:2.38,It=Z?Vo:ph,Rt=bt=>mt+(Z?0:.113*(1-bt*bt));N(rt,ft,nt,J,0,xo),N(ft,pt,nt,vt,0,pr),rt=pt;for(let bt of[ft,pt])L([bt,0,vt],[bt,.19,vt],[bt,.19,mt],[bt,0,mt],Fs),N(bt===ft?bt-.061:bt,bt===ft?bt:bt+.061,vt,mt,-.008,It);let Yt=Z?1:6;for(let bt=0;bt<Yt;bt++){let oe=2*bt/Yt-1,Xe=2*(bt+1)/Yt-1,Qt=at+oe*ut,se=at+Xe*ut,Gt=Rt(oe),Ht=Rt(Xe);L([Qt,0,Gt],[se,0,Ht],[se,0,J],[Qt,0,J],xo),L([Qt,-.008,Gt],[se,-.008,Ht],[se+.061*Xe,-.008,Ht+.086],[Qt+.061*oe,-.008,Gt+.086],It),L([Qt,0,Gt],[se,0,Ht],[se,.19,Ht],[Qt,.19,Gt],Vo),L([Qt,.19,vt],[se,.19,vt],[se,.19,Ht],[Qt,.19,Gt],Z?Ss:mh),L([Qt,.157,Gt-.085],[se,.157,Ht-.085],[se,.157,Ht],[Qt,.157,Gt],Vo)}for(let bt of[ft,at-.035,pt-.07])N(bt,bt+.07,vt,mt,.153,Vo);if(N(ft,pt,mt-.48,mt-.395,.149,Vo),N(ft,pt,vt,vt+.087,.147,Vo),Z){for(let bt of[ft+.085,at+.06])N(bt,bt+.62,.2,2.2,.14,[106,74,56,14]),N(bt+.049,bt+.57,.95,2.15,.13,[61,71,78,15]);for(let bt of[at-.12,at+.085])N(bt,bt+.036,.86,1.37,.105,[198,157,87,13]);G(ft-.1,pt+.1,-.16,.042,-.21,ol,.2)}else if(G(ft-.105,pt+.105,vt-.084,vt,-.105,U?Rs:Ue,.2),U){for(let bt of[ft-.093,pt+.016])G(bt,bt+.078,vt-.45,vt-.085,-.061,pr);G(ft,pt,vt-.25,vt-.19,-.039,Rs)}}N(rt,R,nt,J,0,xo)}H(D,!1),H(P,!0);let B=K?O-1.3:R;if(K?(G(0,O-.85,.04,.22,-.052,Ue),G(O+.85,R,.04,.22,-.052,Ue)):G(0,R,.04,.22,-.052,Ue),!D.length)for(let C=0;C<6;C++){let U=.757+C*.409;N(0,R,U-.062,U+.21,-.014,Ue),G(0,R,U,U+.361,-.086,xo)}if(K){for(let C=0;C<6;C++){let U=.757+C*.409,nt=0;for(let J of $o.slice(0,-1).concat([B+.724])){let rt=J-.724;N(nt,rt,U-.059,U+.34,-.014,Ue);let at=Math.max(1,Math.round((rt-nt)/.8));for(let Z=0;Z<at;Z++){let ut=nt+(rt-nt)*Z/at;G(ut+.019,nt+(rt-nt)*(Z+1)/at-.018,U,U+.366,-.089,xo)}nt=J+.724}}for(let C of $o.slice(0,-1))N(C-.724,C+.724,2.591,3.151,-.014,Ue),G(C-.723,C+.723,2.644,3.166,-.072,xo),G(C-.124,C+.124,2.566,2.824,-.102,Rs);for(let C of[4.29,11.89,15.63]){G(C-.135,C+.135,3.66,7.41,-.07,Ue);for(let U=0;U<9;U++){let nt=3.69+U*.389,J=U%2?.255:.454;G(C-J,C+J,nt,nt+.341,-.128,xo)}}}for(let C of[0,R])for(let U=0;U<9;U++){let nt=3.69+U*.389,J=U%2?.55:.84;G(C===0?0:C-J,C===0?J:C,nt,nt+.344,-.081,pr)}for(let[C,U,nt,J]of[[3.25,.1,-.073,Ue],[3.35,.16,-.12,Rs],[3.51,.078,-.18,pr],[3.59,.064,-.103,xo],[6.98,.075,-.075,pr],[7.37,.25,-.155,Ue],[7.62,.216,-.275,Fs]])G(0,R,C,C+U,nt,J);G(-.38,R+.38,be-.1,be,-.38,Fs,-.29),L([0,0,be-.096],[R,0,be-.096],[R+.29,-.29,be-.096],[-.29,-.29,be-.096],Fs)}c((z,R,P)=>[z,R,P],Ne,$o,$o),c((z,R,P)=>[Ne-R,z,P],no,[1.84,5.92],[5.92]);let f=Array.from({length:5},(z,R)=>(R+.5)*Ne/5);c((z,R,P)=>[Ne-z,no-R,P],Ne,f,f),c((z,R,P)=>[R,no-z,P],no,[2.22,5.94,9.62],[]);let u=5.17,d=9.96,h=[-.38,-.38,be],l=[Ne+.38,-.38,be],b=[Ne+.38,no+.38,be],p=[-.38,no+.38,be],y=[u,no/2,d],x=[Ne-u,no/2,d];i(h,l,x,y,mr),a(l,b,x,mr),i(b,p,y,x,mr),a(p,h,y,mr);let w=$o.at(-1);for(let z of[-1,1]){let R=w+1.11*z;i([w,-1.34,3.21],[R,-1.34,2.86],[R,0,2.86],[w,0,3.21],mr),i([w,-1.34,3.21],[R,-1.34,2.86],[R,-1.34,2.79],[w,-1.34,3.14],Ss);for(let P of[R-.033,R+.033])i([P,-1.26,2.825],[P,0,2.825],[P,0,2.771],[P,-1.26,2.771],Ss),i([P,-.99,2.799],[P,0,2.14],[P,0,2.06],[P,-.99,2.719],Ss)}for(let z of[.108,Ne-.108])for(let R=0;R<6;R++){let P=(D,L)=>[z+.067*Math.cos(D*Math.PI/3),-.199+.067*Math.sin(D*Math.PI/3),L];i(P(R,.157),P(R+1,.157),P(R+1,be),P(R,be),ol)}if(o)for(let z of[.85,4.13,7.16,9.44,12.06,15.26]){let R=(P,D,L)=>[z+L*Math.cos(P*Math.PI/4),-.8+L*Math.sin(P*Math.PI/4),D];for(let P=0;P<8;P++)i(R(P,-.13,.19),R(P+1,-.13,.19),R(P+1,.77,.28),R(P,.77,.28),[125,86,62,14]),a(R(P,.77,.28),R(P+1,.77,.28),[z,-.8,.77],Vo);for(let P=0;P<31;P++){let D=P*2.4+z,L=.12+.32*Math.sin(D*2.27)**2,N=1.77-L+.21*Math.sin(z+P*4.71),G=(O,H)=>[z+O*L*Math.cos(D)+H*Math.sin(D),-.8+O*L*Math.sin(D)-H*Math.cos(D),.75+O*(N-.75)],K=P%3?[49,74,59,14]:[169,108,61,14];a(G(0,-.03),G(0,.03),G(1,0),K);for(let O of[-1,1])a(G(.13,0),G(.55,0),G(.82,O*.095),K)}}let A=new Float32Array(r),I=new Uint32Array(A.buffer);for(let z=3;z<I.length;z+=5)I[z]=r[z];return A}var sl=`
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
`;var He=16271,Is="house-w336837167",Gi="Волков-Плаза";function il(t){return/^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(t)}function br(){return Vi(Hi(He),205)}function Hi(t){let o=[],r=[67,72,78],n=[49,51,56],i=[118,112,104],a=[185,183,174],c=[132,138,139],f=[85,111,121,5],u=[149,139,113,15],d=[106,126,128,11],h=(x,w,A,I,z)=>{let[R,P,D,L=14]=z;for(let[N,G,K]of[x,w,A,A,I,x])o.push(N,G,K,R|P<<8|D<<16|64+L<<24,t)};function l(x,w,A,I,z,R,P,D=P){let L=[x,A,z],N=[w,A,z],G=[w,I,z],K=[x,I,z],O=[x,A,R],H=[w,A,R],B=[w,I,R],C=[x,I,R];h(L,N,H,O,P),h(N,G,B,H,P),h(G,K,C,B,P),h(K,L,O,C,P),h(O,H,B,C,D),h(L,K,G,N,n)}l(-32.8,19.86,-9.24,8.35,-.84,10.15,a,c),l(19.86,32.2,-2.36,8.35,-.84,9.78,r,c),l(-27,18,-7,7.85,10.15,12.76,r,c),l(-31.9,-22.3,-4.75,7.8,10.15,12.28,f,c),l(-33.05,32.4,8.36,8.85,-.8,.34,n),l(-24.4,-5.7,8.28,10.62,3.54,10.35,n,c);function b(x,w,A,I,z,R,P){let D=(w-x)/R;for(let L=0;L<R;L++){let N=x+L*D,G=N+D;h([G,A,I],[N,A,I],[N,A,z],[G,A,z],P),l(N-.034,N+.034,A-.04,A+.081,I,z,n)}for(let L of[I,z])l(x,w,A-.04,A+.106,L-.065,L+.065,n)}b(-32.86,32.24,8.49,.33,3.57,44,d),b(-32.86,-24.4,8.53,3.61,10.14,6,f),b(-23.99,-6.11,10.645,4.14,9.79,8,u),b(-5.69,32.25,8.52,3.63,9.76,25,f),b(-31.78,-22.46,7.84,10.2,12.23,7,f);for(let x of[2.67,6.85])l(-32.85,-24.42,8.5,8.62,x,x+.064,r),l(-5.65,32.25,8.5,8.62,x,x+.064,r);for(let x=0;x<=105;x++){let w=-32.7+x*.665;if(w>-24.5&&w<-5.58)continue;let A=w>-5.58&&w<18?3.55:.28,I=w<19.7?10.18:9.94,z=w>32.2?9.47:9.08;l(w-.036,w+.036,8.64,z,A,I,i)}l(32.16,37.04,-2.42,9.36,9.85,10.26,n,c),l(32.16,37.04,-2.49,-2.15,-.8,9.87,r),l(32.16,37.04,9.07,9.36,-.8,9.88,r),l(32.26,33.05,-2.12,9.02,-.8,9.85,f);for(let x=0;x<=7;x++){let w=-2.09+1.58*x;l(33.05,33.16,w-.044,w+.044,.1,9.85,i)}l(33.07,33.28,-2.15,9.04,2.7,2.92,n),l(33.21,33.28,1.71,5.25,.04,2.7,d);for(let x of[1.71,3.48,5.25])l(33.28,33.39,x-.058,x+.058,.02,2.7,n);for(let x of[3.26,3.7])l(33.39,33.46,x-.025,x+.025,.73,1.65,i);l(33.13,33.21,-2.15,9.04,6.72,6.81,r);for(let x of[3.65,9.87])l(-33.16,-32.8,-9.24,8.85,x,x+.26,n);l(-33.09,-32.84,-9.27,8.44,-.84,3.65,r),l(-33.04,-32.7,2.14,8.37,3.92,9.87,f);let p=new Float32Array(o),y=new Uint32Array(p.buffer);for(let x=3;x<p.length;x+=5)y[x]=o[x];return p}var al=`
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
`;var Xi="green-vlas-new",gr=[-409,162],Wi=[-415,162],Yi=[-477,165],cl={plots:[["paving",[[-391,110],[-379,110],[-378,129],[-391,129]]],["paving",[[-494,104],[-489,103],[-486,125],[-485,134],[-490,135]]],["lawn",[[-486,127],[-474,208],[-378,190],[-384,126],[-431,127],[-431,131],[-454,131],[-454,126]]],["paving",[[-398,156],[-382,156],[-380,177],[-398,176]]],["paving",Array.from({length:24},(t,o)=>[gr[0]+7*Math.cos(o*Math.PI/12),gr[1]+6*Math.sin(o*Math.PI/12)])],["paving",[[-458,124],[-384,124],[-383,129],[-429,130],[-430,135],[-456,135]]]],ways:[["paving",3.6,[[-486,167],Yi,[-448,164],Wi,gr,[-394,166],[-378,166]]],["paving",2.8,[[-482,133],Yi,[-471,203],[-465,204],[-417,195],[-406,192],[-393,181],[-391,175]]],["paving",2.8,[[-475,210],[-471,203],Wi]],["paving",2.6,[[-471,203],[-434,186],[-398,171]]],["paving",2.8,[[-482,133],[-448,149],Wi]],["paving",2.6,[Yi,[-435,134]]],["paving",2.7,[[-462,129],[-422,142],[-399,151],[-387,158]]],["paving",2.6,[[-444,134],[-417,157],gr]],["paving",3.1,[gr,[-402,147],[-397,128]]],["paving",2.6,[[-383,130],[-394,145],[-394,156]]],["paving",2.7,[[-486,133],[-482,133],[-462,129],[-449,134],[-435,134],[-422,130],[-397,128],[-380,127]]],["paving",2.6,[[-398,170],[-384,188]]]]};function bh(t,o){for(let[,r,n]of cl.ways)for(let i=1;i<n.length;i++){let[a,c]=n[i-1],f=n[i][0]-a,u=n[i][1]-c,d=Math.min(1,Math.max(0,((t-a)*f+(o-c)*u)/(f*f+u*u)));if(Math.hypot(t-a-f*d,o-c-u*d)<r/2+.68)return!1}return(t+409)**2+(o-162)**2>65&&!(t>=-399&&o>155&&o<177)}var gh=[[-469,174],[-461,172],[-450,169],[-437,169],[-425,169],[-465,193],[-455,193],[-443,193],[-432,191],[-420,188],[-411,187],[-398,182],[-387,185],[-469,182],[-458,183],[-447,180],[-437,179],[-426,176],[-414,176],[-405,176],[-481,145],[-469,145],[-463,151],[-453,155],[-441,158],[-428,159],[-461,137],[-451,139],[-440,140],[-429,140],[-418,137],[-409,136],[-400,134],[-392,134],[-433,151],[-422,150],[-412,148],[-405,141],[-389,145],[-387,151],[-474,157],[-464,159],[-456,160],[-445,146],[-401,153],[-422,181],[-385,179]].filter(([t,o])=>bh(t,o));function ll(t,o,r,n){if(t<2020||!o.includes(Xi))return;let{plan:i,meta:a,groups:c}=r,f=[],u=[],d=new Map;function h(l,b){let p=c.find(w=>w.key===l);if(!p)return;let y=p.rows.filter(w=>n(w)[6]===Xi);if(!y.length)return;let x=[];for(let[w,[A,I,z]]of b.entries()){let R=y[w%y.length],P=R;w>=y.length&&(P=a.count+f.push(R),x.push(P)),u.push({id:P,x:A,y:I,yaw:z,source:R})}x.length&&d.set(l,x)}h("garden-lime",gh),h("garden-spruce",[[-462,187],[-452,181],[-440,177]]),h("park-seat",[[-467,167.2,0],[-430,160.4,Math.PI],[-449,166.8,0],[-423,165,0],[-460,161.6,Math.PI]]),h("park-light",[[-470,162],[-434,166.1],[-453,161.7],[-433,159.7],[-406,169],[-449,137]]);for(let[l,b,p,y]of[[29838,"spruce",-477,140],[32975,"tilia",-396,134],[35146,"tilia",-402,167.5]])l<=a.count&&n(l)[0]===b&&u.push({id:l,source:l,x:p,y});return{count:a.count+f.length,publicId:l=>l>a.count?f[l-a.count-1]:l,plan:{...i,gardens:{...i.gardens,[Xi]:cl}},groups:c.map(l=>d.has(l.key)?{...l,rows:l.rows.concat(d.get(l.key))}:l),apply(l,b){for(let{id:p,x:y,y:x,yaw:w,source:A}of u){let I=p*16;p!==A&&l.copyWithin(I,A*16,A*16+16),l[I]=y,l[I+1]=x,l[I+2]=b.level(y,x),w!==void 0?l[I+3]=w:p!==A&&(l[I+3]+=p*2.39996%(Math.PI*2))}}}}(()=>{let t=n0("yaroslavl");var o;function r(e){o=e}function n(e){let s=document.getElementById(e);if(!s)throw new Error(`Missing element ${e}`);return s}var i=e=>n(e),a=e=>n(e),c=e=>n(e),f=e=>n(e),u=document.documentElement,d=(e,s,m)=>Math.max(s,Math.min(e,m)),h=e=>e.toLocaleString("ru-RU",{maximumFractionDigits:1}),l=(e,s)=>e.setAttribute("aria-pressed",String(s)),b=(e,s)=>{e.setAttribute("aria-label",s),e.title=s},p=JSON.parse(n("edition").textContent??""),y=p.calendar,x=y.length-1;function w(e,s,m){let g=document.createElement(e);return s!==void 0&&(g.textContent=s),m&&(g.className=m),g}function A(e){let s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("aria-hidden","true");let m=document.createElementNS(s.namespaceURI,"use");return m.setAttribute("href",`#i-${e}`),s.append(m),s}function I(e,s,m){let g=w("a",s);g.href=m,g.target="_blank",g.rel="noopener noreferrer",e.append(g)}function z(e,s){e.replaceChildren();for(let m of new Set(s)){let[g,v]=p.sources[m];I(e,g,v)}}function R(e){let s=0;for(let m=1;m<y.length;m++)Math.abs(y[m]-e)<Math.abs(y[s]-e)&&(s=m);return s}function P(e,s){e.max=String(x),e.value=String(s),e.setAttribute("aria-valuetext",`${String(y[s])} год`),e.style.setProperty("--fill",`${100*s/x}%`)}function D(e,s){return`data:${s};base64,${n(`asset-${e}`).textContent}`}function L(e){if(!Object.hasOwn(p.assets,e))throw new Error("Unknown asset");return p.offline?D(e,e.endsWith(".webp")?"image/webp":e.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${p.path+e}?v=${p.assets[e].slice(0,16)}`}var N=e=>L(`model-${e}.webp`),G=1024*1024;function K(e){if(!e)throw new Error("Damaged or missing asset")}async function O(e,s,m,g){let v=e.getReader(),k=[],T=0;try{for(;;){m.throwIfAborted();let{value:F,done:E}=await v.read();if(E)break;if(T+=F.byteLength,T>s)throw new jt("SIZE","integrity",{bytes:T});g?.(F.byteLength),k.push(F)}}finally{await v.cancel()}let M=new Uint8Array(T),S=0;for(let F of k)M.set(F,S),S+=F.byteLength;return M.buffer}async function H(e,s,m){s.throwIfAborted(),K(Object.hasOwn(p.assets,e));let g=8*G,v;if(p.offline){let M=n(`asset-${e}`).textContent;K(M&&M.length<=g*4/3),v=No(M)}else{let M=await fetch(L(e),{signal:s});v=await O(us(M,e,p.assets[e]),g,s,m)}let k={asset:e,expectedVersion:p.assets[e].slice(0,16),bytes:v.byteLength,status:p.offline?void 0:200},T=await crypto.subtle.digest("SHA-256",v).catch(()=>{throw new jt("CRYPTO","integrity",k)});if(Array.from(new Uint8Array(T),M=>M.toString(16).padStart(2,"0")).join("")!==p.assets[e])throw new jt("HASH","integrity",k);if(s.throwIfAborted(),e.endsWith(".webp"))return v;try{let M=new Blob([v]).stream().pipeThrough(new DecompressionStream("gzip"));return await O(M,20*G,s)}catch(M){throw s.throwIfAborted(),yo(M,"GZIP_STREAM","unpack",k)}}async function B(e,s,m,g){m?.throwIfAborted();let v=new AbortController,k=()=>v.abort();m?.addEventListener("abort",k,{once:!0});let T=!1,M=0,S=Y0(s&&!p.offline?e:"",()=>{T=!0,k()},F=>{M+=F,g?.(F)});try{if(s)return await H(e,v.signal,S.received);let F;if(p.offline)F=new Blob([No(n(`asset-${e}`).textContent??"")]).stream();else{let E=await fetch(L(e),{signal:v.signal});if(!E.ok||!E.body)throw new Error("Unavailable resource");F=E.body}return await new Response(F.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(F){throw m?.throwIfAborted(),s?yo(F,T?"TIMEOUT":"FETCH","fetch",{asset:e,expectedVersion:p.assets[e]?.slice(0,16),bytes:M}):F}finally{S.close(),m?.removeEventListener("abort",k)}}function C(e,s){return B(e,!0,s)}function U(e,s,m){let g=e==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(e),v=!!(p.city&&g&&crypto.subtle);return B(e,v,s,m)}async function nt(e){let s=await U(e);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(s))}var J,rt;function at(){return rt||(rt=nt("profiles.bin").then(e=>{if(e.objects.length!==p.count+1)throw new Error("Inconsistent index");for(let[s,m]of Object.entries(p.sites))if(e.objects[m.row]?.[0]!==s)throw new Error("Inconsistent object");for(let[s,m]of Object.entries(e.redirects))if(!e.objects[Number(s)]||!e.objects[m]||e.redirects[m])throw new Error("Inconsistent replacement");return J=e,e}).catch(e=>{throw rt=void 0,e})),rt}function Z(e){let s=J.objects[e];if(!s)throw new Error("Unknown object");return s}function ut(e){let s=Z(e)[7];return s?J.groups[s]:[e]}function ft(e,s){let m=Z(e),g=J.gaps[e];return m[1]<=s&&s<m[2]&&!(g&&g[0]<=s&&s<g[1])}function pt(e,s){if(!e)return;let m=y[s];return ut(J.redirects[e]??e).find(g=>ft(g,m))}function vt(e,s){if(!p.city||p.count+e.length!==p.city.count)throw new Error("Unregistered city extension");if(J.objects.length!==p.city.count+1){if(J.objects.length!==p.count+1||Object.keys(s).some(m=>Object.hasOwn(J.houses,m)))throw new Error("Conflicting city extension");J={...J,objects:J.objects.concat(e),houses:{...J.houses,...s}}}}function mt(e,s){let{count:m,size:g,parts:v}=Ri(e),k=Math.max(...g),T=new Float32Array(7*(m+6)),M=0;for(let{rgbm:S,points:F}of v)for(let E=0;E<F.length;E+=3){for(let _=0;_<3;_++)T[M++]=(F[E+_]/32767.5-1)*g[_]/k;for(let _=0;_<4;_++)T[M++]=(S>>>_*8&255)/255}for(let[S,F]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])T.set([S,F,-g[2]/k-.002,0,0,0,-1],M),M+=7;return{vertices:T,count:m,angle:s}}async function It(e){if(Object.hasOwn(J.houses,e)){let m=J.houses[e][9],g=await nt(typeof m=="number"?`houses-${m}.bin`:m);if(!Object.hasOwn(g,e))throw new Error("Model missing from pack");return mt(No(g[e]),-25)}let s=await U(`mesh-${e}.bin`);return mt(s,p.models[e].view)}function Rt(e){return[Math.sin(e.yaw),Math.cos(e.yaw),Math.sin(e.pitch),Math.cos(e.pitch)]}function Yt(e,s,m,g){let[v,k,T,M]=Rt(g),S=e.vertices,F=1/0,E=-1/0,_=-1/0,V=1/0;for(let j=0;j<e.count*7;j+=7){let Y=S[j],$=S[j+1],st=S[j+2],W=k*Y-v*$,tt=(v*Y+k*$)*T+st*M;F=Math.min(F,W),E=Math.max(E,W),_=Math.max(_,tt),V=Math.min(V,tt)}let q=Math.min(.81*s/Math.max(.3,E-F),.78*m/Math.max(.38,_-V))*g.zoom;return[2*q/s,2*q/m,-(F+E)*q/s,-(V+_)*q/m]}var bt=`#version 300 es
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
}`,oe=`#version 300 es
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
}`;function Xe(e,s){function m(E){let _=s.createProgram();if(!_)throw new Error("Program");for(let[V,q]of[[s.VERTEX_SHADER,bt],[s.FRAGMENT_SHADER,E]]){let j=s.createShader(V);if(!j)throw new Error("Shader");if(s.shaderSource(j,q),s.compileShader(j),!s.getShaderParameter(j,s.COMPILE_STATUS))throw new Error(s.getShaderInfoLog(j)??"Shader");s.attachShader(_,j),s.deleteShader(j)}if(s.linkProgram(_),!s.getProgramParameter(_,s.LINK_STATUS))throw new Error("Could not link shaders");return{prog:_,basis:s.getUniformLocation(_,"basis"),scale:s.getUniformLocation(_,"scale"),pass:s.getUniformLocation(_,"shadowPass")}}let g=m(`#version 300 es
precision highp float;
void main(){}`),v=m(oe),k=s.createFramebuffer(),T=s.createTexture(),M=s.createBuffer();if(!k||!T||!M)throw new Error("Graphics allocation");let S=Math.min(1536,s.getParameter(s.MAX_TEXTURE_SIZE));s.bindTexture(s.TEXTURE_2D,T),s.texImage2D(s.TEXTURE_2D,0,s.DEPTH_COMPONENT24,S,S,0,s.DEPTH_COMPONENT,s.UNSIGNED_INT,null);for(let E of[s.TEXTURE_MAG_FILTER,s.TEXTURE_MIN_FILTER])s.texParameteri(s.TEXTURE_2D,E,s.LINEAR);for(let E of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T])s.texParameteri(s.TEXTURE_2D,E,s.CLAMP_TO_EDGE);if(s.texParameteri(s.TEXTURE_2D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_COMPARE_FUNC,s.LEQUAL),s.bindFramebuffer(s.FRAMEBUFFER,k),s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,T,0),s.drawBuffers([s.NONE]),s.readBuffer(s.NONE),s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");s.bindFramebuffer(s.FRAMEBUFFER,null),s.enable(s.DEPTH_TEST),s.bindBuffer(s.ARRAY_BUFFER,M);for(let[E,_,V]of[[0,3,0],[1,4,12]])s.enableVertexAttribArray(E),s.vertexAttribPointer(E,_,s.FLOAT,!1,28,V);let F;return{kind:"webgl2",upload(E){F=E,s.bufferData(s.ARRAY_BUFFER,E.vertices,s.STATIC_DRAW)},render(E){let{width:_,height:V}=e,q=Rt(E);s.bindTexture(s.TEXTURE_2D,null),s.useProgram(g.prog),s.uniform1i(g.pass,1),s.uniform4fv(g.basis,q),s.bindFramebuffer(s.FRAMEBUFFER,k),s.viewport(0,0,S,S),s.clear(s.DEPTH_BUFFER_BIT),s.drawArrays(s.TRIANGLES,0,F.count),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindTexture(s.TEXTURE_2D,T),s.useProgram(v.prog),s.uniform1i(v.pass,0),s.uniform4fv(v.basis,q),s.uniform4fv(v.scale,Yt(F,_,V,E)),s.viewport(0,0,_,V),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT);let j=E.pitch>0?F.count+6:F.count;s.drawArrays(s.TRIANGLES,0,j)}}}function Qt(e){let s=e.getContext("2d");if(!s)throw new Error("Missing renderer");let m,g;return{kind:"canvas2d",upload(v){m=v,g=new Float32Array(3*v.count)},render(v){let[k,T,M,S]=Rt(v),{width:F,height:E}=e,_=s.createImageData(F,E),V=new Float32Array(F*E).fill(1/0),[q,j,Y,$]=Yt(m,F,E,v),st=m.vertices,W=g;for(let tt=0,Q=0;tt<m.count*7;tt+=7,Q+=3){let it=k*st[tt]+T*st[tt+1];W[Q]=(1+Y+q*(T*st[tt]-k*st[tt+1]))*.5*F,W[Q+1]=(1-$-j*(M*it+S*st[tt+2]))*.5*E,W[Q+2]=S*it-M*st[tt+2]}for(let tt=0,Q=3;tt<W.length;tt+=9,Q+=21){let it=W[tt],ct=W[tt+1],Tt=W[tt+2],xt=W[tt+3]-it,ee=W[tt+4]-ct,qt=W[tt+5]-Tt,X=W[tt+6]-it,ht=W[tt+7]-ct,gt=W[tt+8]-Tt,Et=xt*ht-ee*X;if(Math.abs(Et)<.01)continue;let Ft=Math.max(0,Math.floor(Math.min(it,W[tt+3],W[tt+6]))),kt=Math.min(F-1,Math.ceil(Math.max(it,W[tt+3],W[tt+6]))),Bt=Math.max(0,Math.floor(Math.min(ct,W[tt+4],W[tt+7]))),Nt=Math.min(E-1,Math.ceil(Math.max(ct,W[tt+4],W[tt+7]))),ne=(qt*ht-ee*gt)/Et*q*F/2,Ye=(xt*gt-qt*X)/Et*j*E/2,Ko=255*(.66+.48*Math.max(0,(.59*ne+.61*Ye+.53)/Math.sqrt(ne*ne+Ye*Ye+1))),Nr=st[Q]*Ko,Ro=st[Q+1]*Ko,So=st[Q+2]*Ko;for(let co=Bt;co<=Nt;co++)for(let Fo=Ft;Fo<=kt;Fo++){let Ka=Fo+.5-it,Za=co+.5-ct,Ur=(Ka*ht-Za*X)/Et;if(Ur<0||Ur>1)continue;let ei=(xt*Za-ee*Ka)/Et;if(ei<0||ei+Ur>1)continue;let Zo=F*co+Fo,Ja=Tt+qt*Ur+gt*ei;V[Zo]<=Ja||(V[Zo]=Ja,_.data[4*Zo]=Nr,_.data[4*Zo+1]=Ro,_.data[4*Zo+2]=So,_.data[4*Zo+3]=255)}}s.putImageData(_,0,0)}}}var se=class{surface=n("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=n("viewer");spin=n("spin");preview=c("still");chooser=n("viewer-choice");constructor(){i("closer").onclick=()=>this.scale(1.17),i("farther").onclick=()=>this.scale(1/1.17),i("initial").onclick=()=>this.reset(),i("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},i("district").onclick=()=>this.show(!0),i("places").onclick=()=>this.show(!0),n("place-note").textContent=p.places.caption,i("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(n("model-area")),this.bind()}bind(){let e=this.surface;e.onpointerdown=s=>{s.button===0&&(e.setPointerCapture(s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}))},e.onpointermove=s=>{let m=this.pointers.get(s.pointerId);if(!m)return;let g={x:s.clientX,y:s.clientY};if(this.pointers.size===1)this.view.yaw+=(g.x-m.x)*.011,this.view.pitch=d(this.view.pitch+(g.y-m.y)*.009,-.18,1.53),this.requestDraw();else{let v=[...this.pointers.values()].find(k=>k!==m);v&&this.scale(Math.hypot(g.x-v.x,g.y-v.y)/Math.max(1,Math.hypot(m.x-v.x,m.y-v.y)))}this.pointers.set(s.pointerId,g)},e.onpointercancel=e.onpointerup=e.onlostpointercapture=s=>{this.pointers.delete(s.pointerId)},e.onwheel=s=>{s.preventDefault(),this.scale(Math.exp(-d(s.deltaY,-150,150)*.002))},e.onkeydown=s=>{if(s.key==="ArrowLeft")this.view.yaw-=.22;else if(s.key==="ArrowRight")this.view.yaw+=.22;else if(s.key==="ArrowDown")this.view.pitch=d(this.view.pitch+.14,-.18,1.53);else if(s.key==="ArrowUp")this.view.pitch=d(this.view.pitch-.14,-.18,1.53);else if(s.key==="+"||s.key==="=")this.scale(1.17);else if(s.key==="-")this.scale(1/1.17);else if(s.key==="Home")this.reset();else return;s.preventDefault(),this.requestDraw()},e.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let e=this.surface.cloneNode(!1);this.surface.replaceWith(e),this.surface=e,this.bind(),this.engine=Qt(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let e=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(e)try{this.engine=Xe(this.surface,e)}catch{this.fallback()}else this.engine=Qt(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(e){this.view.zoom=d(this.view.zoom*e,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let e=this.surface,s=this.engine.kind==="webgl2"?28e5:134e4,m=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(s/(e.clientWidth*e.clientHeight))),g=Math.round(e.clientWidth*m),v=Math.round(e.clientHeight*m);e.width!==g&&(e.width=g),e.height!==v&&(e.height=v),this.engine.render(this.view),e.dataset.angle=this.view.yaw.toFixed(5),e.dataset.zoom=this.view.zoom.toFixed(3)}))}show(e){this.contextView=e;let s=e||!this.mesh;this.surface.hidden=s,n("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",s),this.preview.hidden=!s;let m=e&&p.places.entries.includes(this.key);this.container.classList.toggle("places",m),n("place-note").hidden=!m,m?(this.preview.src=L("landmarks.webp"),this.preview.alt=p.places.alt,this.spin.textContent=""):e?(this.preview.src=L(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(p.districts[this.key])} год`):(s&&(this.preview.alt="Модель на нейтральном фоне",p.models[this.key]?this.preview.src=N(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),l(i("district"),e&&!m),l(i("places"),m),l(i("rotate"),!e)}failed=!1;async set(e,s,m){this.study=s,this.row=m;let g=++this.revision;this.key=e,this.mesh=void 0;let v=Object.hasOwn(p.districts,e),k=p.places.entries.includes(e);this.failed=!1,i("district").hidden=!v,i("places").hidden=!k,this.chooser.hidden=!v&&!k,this.preview.onerror=()=>{g===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(v&&this.contextView&&!this.container.classList.contains("places"));try{let T=s?s(e,m):await It(e);if(this.revision!==g)return;this.init().upload(T),this.mesh=T,this.surface.dataset.key=e,this.reset(),this.show(this.contextView)}catch{this.revision===g&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(e){this.container.classList.toggle("wide",e);for(let s of f("story").querySelectorAll(".top, .story-track, .locator, #story-text"))s.inert=e;b(i("screen"),e?"Свернуть модель":"Развернуть модель"),i("screen").replaceChildren(A(e?"close":"expand")),e&&i("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Gt=0,Ht=-1,We=0,yr=0,Go="",Ho=new se,Re=f("story"),wo=a("history"),dn=0;function Ki(e){let s=y.findIndex(g=>g>=e[1]&&g<e[2]),m=s;if(s>=0)for(;m<x&&y[m+1]<e[2];)m++;return[s,m]}function _s(e,s){let[m,g]=Ki(e);return m<0?s:d(s,m,g)}function Ds(){let e=na();if(Go)e.set("object",Go);else if(Gt){let s=Z(Gt)[0];e.set("object",p.sites[s]?s:String(Gt)),e.set("year",String(y[Ht]))}return e}function Zi(e){let s=n("related"),m=n("related-links");s.hidden=e.length===0,m.replaceChildren();for(let g of e){let v=w("button",p.models[g].name);v.dataset.target=g,v.append(A("right")),v.onclick=()=>{Ji(g)},m.append(v)}}function Ji(e,s=At[St]){return Object.hasOwn(p.essays,e)?ta(e):pn(p.sites[e].row,s,!0)}function Qi(){f("directory").open&&f("directory").close(),n("share-state").replaceChildren(),i("share").hidden=p.offline,b(i("share"),"Скопировать ссылку"),Wo("story"),n("notes").scrollTop=0,n("story-body").scrollTop=0}async function ta(e){let s=p.essays[e],m=mn();o?.stop();try{if(await at(),To!==m)return;++We,clearTimeout(dn),Gt=0,yr=0,Ht=-1,Go=e,Re.classList.add("essay"),n("order-action").hidden=!0,i("city-focus").hidden=!0,n("story-type").textContent=s.category,n("story-title").textContent=p.models[e].name,n("duration").textContent="Иллюстрация вне карты",n("fact").textContent=s.lead,n("dimensions").textContent="",n("approximation").textContent=s.note,n("phases").hidden=!0,n("phases").replaceChildren();let g=n("essay-text");g.replaceChildren(),g.hidden=!1;for(let[v,k]of s.sections)g.append(w("h3",v),w("p",k));Zi(s.related),n("accuracy").open=!0,z(n("references"),[...s.sections.flatMap(([,,v])=>v),...p.places.entries.includes(e)?p.places.references:[]]),Qi(),ko(Ds()),Ho.set(e)}catch{if(To!==m)return;f("directory").open?n("count").textContent=Xo:oa(Xo)}}function vr(e,s){if(y[s]>=2020&&e===He&&Z(e)[0]===Is)return br;if(y[s]>=2020&&e===ro&&Z(e)[0]===zs)return Ps;if(y[s]<2026&&Me.has(Z(e)[0]))return Ec}function ea(e,s){Go="",i("city-focus").hidden=!p.city,Re.classList.remove("essay"),n("essay-text").hidden=!0,n("essay-text").replaceChildren();let m=Z(e),g=m[0],v=p.models[g],[k,T,M]=bl(m),S=vr(e,s),F=S===Ps,E=p.sites[g]?"Архитектура и памятники":m[6]==="survey"?"По контуру карты":p.landscape[m[6]]?.[2]??js[m[6]][0];n("story-type").textContent=`${E} · № ${e}`,n("story-title").textContent=F?Oi:S===br?Gi:gn(m),Zi(p.related[g]??[]),n("fact").textContent=k,n("approximation").textContent=T,n("duration").textContent=`В модели ${aa(m)}`,n("dimensions").textContent=v?`Габариты модели ${v.size.map(h).join(" × ")} м.`:"";let _=n("references");if(z(_,M),m[8]){let W={n:"node",r:"relation",w:"way"}[m[8][0]];W&&I(_,`Место на OpenStreetMap · ${m[8]}`,`https://www.openstreetmap.org/${W}/${m[8].slice(1)}`)}F&&(n("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",n("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.",I(_,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),I(_,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/")),S===br&&(n("fact").textContent="Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.",n("approximation").textContent="Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.",n("duration").textContent="Современный облик в атласе с 2020 года.",I(_,"Архитектурное бюро ДК · фотографии и план","https://www.dainov-dk.ru/ru/projects/39"));let V=n("phases");V.replaceChildren();let q=ut(e);if(V.hidden=q.length<2,!V.hidden)for(let W of q){let tt=Z(W),Q=w("button",String(tt[1]));b(Q,`${gn(tt)} · ${tt[1]}`),l(Q,e===W),Q.onclick=()=>{pn(W,R(tt[1]),!0)},V.append(Q)}let j=i("first"),Y=i("last"),[$,st]=Ki(m);j.hidden=$<0,Y.hidden=st<0||st===$,j.hidden||(j.textContent=`Первый · ${y[$]}`),Y.hidden||(Y.textContent=`Последний · ${y[st]}`),j.onclick=()=>{Mo($)},Y.onclick=()=>{Mo(st)},yr=e,Ho.set(g,vr(e,s),e)}function Ls(e){P(wo,e),i("prior").disabled=e<=0,i("following").disabled=e>=x}async function Mo(e,s=Gt){if(!s||!Re.open)return;clearTimeout(dn);let m=++We,g=d(e,0,x),v=y[g];Ls(g),n("order-action").hidden=!0;let k=pt(s,g),T=k??s;i("city-focus").disabled=!0,n("visibility").textContent=`Карта ${v} года…`;try{let M=await o.inspect(T,g);if(m!==We||!Re.open)return;if(!M)throw new Error("Cannot display this date");i("city-focus").disabled=!1;let S=_s(Z(T),g);if(n("city-focus-label").textContent=S===g?"Показать на 3D-карте":`Показать на 3D-карте · ${y[S]} год`,(yr!==T||Ho.study!==vr(T,g))&&ea(T,g),n("order-action").hidden=!k||!W0(p,J,T),Gt=T,Ht=g,b(i("share"),"Скопировать ссылку"),n("share-state").textContent="",ko(Ds()),k)n("visibility").textContent=`${v} год · объект на 3D-карте`;else{let F=ut(T),E=v<Z(F[0])[1],_=v>=Z(F[F.length-1])[2];n("visibility").textContent=E?`В ${v} году объекта ещё нет.`:_?`В ${v} году этого объекта уже нет.`:`В ${v} году на этом месте перерыв между постройками.`}}catch{if(m!==We)return;n("visibility").textContent=Xo,Ht>=0&&Ls(Ht),i("city-focus").disabled=Ht<0}}async function pn(e,s,m=!1){let g=mn();o?.stop();try{if(await at(),To!==g)return;e=J.redirects[e]??e;let v=Z(e),k=s;if(k<0&&(k=At[St]),m&&(k=_s(v,k)),To!==g)return;(!Re.open||Go)&&(Gt=e,Ht=k,ea(e,k)),Qi(),await Mo(k,e)}catch{if(To!==g)return;f("directory").open?n("count").textContent=Xo:oa(Xo)}}function hl(e){i("city-focus").onclick=()=>{if(!Gt||Ht<0)return;let s=Gt,m=_s(Z(s),Ht);Re.addEventListener("close",()=>e(s,m),{once:!0}),Re.close()},Re.addEventListener("cancel",s=>{Ho.expanded()&&(s.preventDefault(),Ho.expand(!1))}),Re.addEventListener("close",()=>{Re.open||(o?.stop(),We++,mn(),clearTimeout(dn),Ho.close(),Go="",Re.classList.remove("essay"),Gt=0,yr=0,Ht=-1,ko())}),wo.oninput=()=>{let s=wo.valueAsNumber;We++,o?.stop(),i("city-focus").disabled=!0,Ls(s),n("visibility").textContent=`Год ${y[s]}`,clearTimeout(dn),dn=window.setTimeout(()=>{Mo(s)},90)},wo.onchange=()=>{Mo(wo.valueAsNumber)},i("prior").onclick=()=>{Mo(wo.valueAsNumber-1)},i("following").onclick=()=>{Mo(wo.valueAsNumber+1)},i("share").onclick=async()=>{let s=We,m=Ds(),g=location.origin+location.pathname+"#"+m.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(g),s!==We)return;n("share-state").textContent="Ссылка на этот объект скопирована.",b(i("share"),"Ссылка скопирована")}catch{if(s!==We)return;let v=n("share-state"),k=w("input");k.value=g,k.readOnly=!0,k.setAttribute("aria-label","Ссылка на объект"),v.replaceChildren(k),k.focus(),k.select()}}}var At={a:0,b:x},St="b",To=0;function mn(){return++To}function bn(e,s,m){y.includes(e)&&y.includes(s)&&(At.a=R(e),At.b=R(s)),St=m}var Xo="Не удалось загрузить данные. Попробуйте ещё раз.";function Wo(e){o?.stop(),To++;let s=f(e);s.open||s.showModal()}function oa(e){ve(e)}function na(){let e=y[At.a],s=y[At.b],m=new URLSearchParams;return m.set("compare",`${e},${s}`),St==="a"&&m.set("active","a"),o?.save(m),m}function ko(e=na()){let s=`#${e.toString().replaceAll("%2C",",")}`;!p.offline&&location.hash!==s&&history.replaceState(null,"",s)}function ra(e){let s=p.timeline[0];for(let m of p.timeline){if(m[0]>e)break;s=m}return s}function sa(e){return o.choose(d(e,0,x))}function ia(){n("dates-side").textContent=`3D-карта · ${y[At[St]]}`;let e=a("jump");e.value=String(y[At[St]]),n("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let s=n("event-list");s.replaceChildren();let m;for(let[g,v]of p.timeline){let k=w("button");k.append(w("b",String(g)),w("span",v)),k.onclick=()=>{f("events").close(),sa(R(g))},g<=y[At[St]]&&(m=k),s.append(k)}m?.setAttribute("aria-current","true"),Wo("events"),n("events").querySelector(".dialog-body")?.scrollTo(0,0)}function ul(){a("jump").oninput=()=>{let e=a("jump").valueAsNumber;n("nearest").textContent=Number.isFinite(e)&&e>=1010&&e<=2026?`Откроется карта ${y[R(e)]} года.`:"Выберите год с 1010 по 2026."},n("go").onsubmit=e=>{e.preventDefault();let s=R(a("jump").valueAsNumber);f("events").close(),sa(s)}}var js={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},gn=e=>J.houses[e[0]]?.[0]??(e[6]==="lyceum"?"Демидовский лицей":p.models[e[0]]?.name??"Объект"),aa=e=>e[2]>2026?`с ${e[1]} года`:`${e[1]}–${e[2]-1}`,qs=e=>e.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),dl=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),ca={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},pl={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function ml(){let e=new Map;return J.objects.forEach((s,m)=>{!s||!Object.hasOwn(p.landscape,s[6])||(e.has(s[6])||e.set(s[6],[]),e.get(s[6]).push(m))}),e}function bl(e){let s=e[0],m=J.houses[s],g=p.landscape[e[6]];if(g)return[g[2],g[3],g[4]];if(p.stories[s])return p.stories[s];if(m){let[,M,S,F,E,_,V,q,j]=m,Y={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(E?q==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+S+(V?" по данным карты":" по оценке")+". Высота стен "+h(M)+" м"+(_?" по данным карты":" по расчёту")+". Крыша "+(Y[F]??F)+(j?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",q]]}let[,v,k]=js[e[6]],T=e[6]==="tree"||e[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[v,T,k]}var xr="sites",wr=36,Cs=0,la=new Map;function gl(e,s){let m=la.get(e);if(m)return m;let g=qs([gn(s),s[0],s[8],js[s[6]]?.[0],p.landscape[s[6]]?.[2],ca[s[0]],pl[s[7]]].join(" "));return la.set(e,g),g}function fa(e,s,m,g){let v=w("button",void 0,"item");if(p.models[e]){let T=w("img");T.alt="",T.width=132,T.height=88,T.loading="lazy",T.src=N(e),v.append(T)}else v.append(w("span",`№ ${g}`,"overline"));let k=w("span",s,"name");return k.append(w("small",m)),v.append(k,A("right")),v}function yl(e,s){if(typeof e=="string"){let T=fa(e,p.models[e].name,p.essays[e].category);return T.dataset.essay=e,T.onclick=()=>{Ji(e)},T}let m=Z(e),g=vr(e,s),v=g===Ps?Oi:g===br?Gi:gn(m),k=fa(m[0],v,`${aa(m)} · № ${e}`,e);return k.dataset.row=String(e),k.onclick=()=>{pn(e,s,!0)},k}async function Mr(e=!0){let s=++Cs,m=At[St],g=xr,v=n("rows"),k=n("count");i("more").hidden=!0,e&&(wr=36,n("matches").scrollTop=0,v.replaceChildren());for(let T of document.querySelectorAll("[data-filter]"))l(T,T.dataset.filter===xr);k.textContent="Открываем каталог…";try{await at();let T=J;if(s!==Cs||!f("directory").open)return;let M=qs(a("search").value),S=M&&/^\d+$/.test(M)?Number(M):0,F=M.split(" ").filter(Boolean).map(Q=>dl.get(Q)??Q),E=Q=>F.every(it=>Q.includes(it)),_=[],V=y[m]<2020?null:rl(M)&&T.objects[ro]?.[0]===zs?ro:il(M)&&T.objects[He]?.[0]===Is?He:null,q=Q=>{if(T.redirects[Q]){if(!S)return;Q=T.redirects[Q]}let it=T.objects[Q];if(it&&!(g==="frame"&&!ft(Q,y[m]))&&!(S&&Q!==(T.redirects[S]??S))){if(!S&&F.length){let ct=gl(Q,it);if(!E(ct)&&Q!==V)return}_.push(Q)}},j=F.length>0&&!S,Y=(Q,it)=>Z(Q)[1]-Z(it)[1];if(g==="sites"&&!S){for(let{row:Q}of Object.values(p.sites))q(Q);if(V&&q(V),F.length){let Q=new Set;for(let[it,ct]of ml())for(let Tt of ct){let xt=it+"/"+Z(Tt)[0];Q.has(xt)||(Q.add(xt),q(Tt))}}j&&_.sort(Y)}else if(S)q(S);else{for(let it=1;it<T.objects.length;it++)q(it);let Q=it=>{let ct=Z(it);return p.sites[ct[0]]?0:ct[6]==="survey"?1:ct[6]==="grove"?3:2};_.sort((it,ct)=>{let Tt=Q(it);return Tt-Q(ct)||(j&&Tt===0?Y(it,ct):0)})}let $=g==="frame"||S?[]:Object.keys(p.essays).filter(Q=>E(qs([p.models[Q].name,p.essays[Q].category,ca[Q]].join(" ")))),st=j&&g==="sites"?[..._,...$]:[...$,..._],W=st.length;k.textContent=W?`Найдено ${h(W)}${g==="frame"&&m>=0?` · ${y[m]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let tt=document.createDocumentFragment();for(let Q of st.slice(0,wr))tt.append(yl(Q,m));v.replaceChildren(tt),i("more").hidden=W<=wr}catch{s===Cs&&(k.textContent=Xo)}}function ha(e=""){xr="sites";let s=a("search");s.value=e,Wo("directory"),Mr()}function vl(){i("locate").onclick=()=>ha(),a("search").oninput=()=>{Mr()},i("more").onclick=()=>{wr+=36,Mr(!1)};for(let e of document.querySelectorAll("[data-filter]"))e.onclick=()=>{xr=e.dataset.filter??"sites",Mr()}}var Bs=["map","walk","run","fly"],ua=Bs.slice(1),da=6,pa=1500;function te(e){return e.mode==="walk"||e.mode==="run"}function ma(e,s=!1){return e.mode==="run"||s?5:2.9}var yn={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Ns(e,s){return{...yn,tilt:e<s*.8?47:yn.tilt}}var vn=Math.PI/180,Tr=e=>Math.sin(vn*e),kr=e=>Math.cos(vn*e);function xn(e,s){let[m,g]=s.origin,[v,k]=s.grid;return e.x=d(e.x,m+6,m+(v-1)*s.cell-6),e.y=d(e.y,g+6,g+(k-1)*s.cell-6),e.heading=(e.heading%360+540)%360-180,e.tilt=d(e.tilt,e.mode==="map"?12:-77,te(e)?74:90),e.distance=e.mode==="fly"?d(e.distance,da,pa):d(e.distance,18,7200),e}function Us(e,s,m=yn){let g=e?.split(",");if(!g||g.length!==6||!g.every(_=>/^-?\d{1,5}(\.\d{1,4})?$/.test(_)))return{...m};let[v,k,T,M,S,F]=g.map(Number),E=Bs[F];return E?xn({x:v,y:k,distance:T,heading:M,tilt:S,mode:E},s):{...m}}function Ar(e){return[e.x,e.y,e.distance,e.heading,e.tilt,Bs.indexOf(e.mode)].map(s=>Math.round(s*100)/100).join(",")}function Er(e,s,m){let g=Tr(e.heading),v=kr(e.heading),k=Tr(e.tilt),T=kr(e.tilt),M=[g*T,v*T,-k],S=[v,-g,0],F=[g*k,v*k,T],E=e.mode==="map",_=E?e.distance:0,V=e.x-_*M[0],q=e.y-_*M[1],j=te(e)&&e.tier==="deck"?Math.max(Dt.top,s.level(e.x,e.y)):Math.max(0,s.level(e.x,e.y)),Y=E?Math.max(j+Math.min(11,_*.09)+_*k,s.level(V,q)+2):j+(te(e)?1.72:e.distance),$=(E?.41:.57)*Math.max(1,Math.min(1.7,.87/m));return{eye:[V,q,Y],right:S,up:F,forward:M,horizontal:$*m,vertical:$,near:E?Math.max(.35,_*.005):.14,far:15e3}}function xl(e,s,m,g){let v=s-e.eye[0],k=m-e.eye[1],T=g-e.eye[2],M=F=>F[0]*v+F[1]*k+F[2]*T,S=M(e.forward);return{x:.5+M(e.right)/(2*S*e.horizontal),y:.5-M(e.up)/(2*S*e.vertical),depth:S}}function Os(e,s,m,g){let v=(m*2-1)*e.horizontal,k=(1-g*2)*e.vertical,T=e.forward.map((_,V)=>_+v*e.right[V]+k*e.up[V]);if(T[2]>-.1)return;let[M,S,F]=e.eye,E=-F/T[2];for(let _=0;_<4;_++)E=(Math.max(0,s.level(M+E*T[0],S+E*T[1]))-F)/T[2];if(!(E<=0||E>e.far))return{x:M+E*T[0],y:S+E*T[1]}}function Ao(e,s,m){let g=Tr(e.heading),v=kr(e.heading);e.x+=s*v+m*g,e.y+=m*v-s*g}function wl(e,s,m,g,v=.5,k=.5){let T=Os(Er(e,s,m),s,v,k);e.distance=d(e.distance*g,18,7200);let M=Os(Er(e,s,m),s,v,k);T&&M&&(e.x+=T.x-M.x,e.y+=T.y-M.y)}var Vs=new TextDecoder("utf-8",{fatal:!0});function wt(e){if(!e)throw new Error("Повреждены данные 3D-карты")}function Ml(e,s){let m=new DataView(s).getUint32(0,!0);wt(m%4===0&&m+4+4*e.count*(13+e.eras.length)===s.byteLength);let g=JSON.parse(Vs.decode(new Uint8Array(s,4,m))),v=new Float32Array(s,4+m);wt(g.format===e.format&&v.every(Number.isFinite)&&g.binding.length===3&&g.binding[0]===p.world&&g.binding[1]===p.catalogue&&g.binding[2]===p.assets["profiles.bin"]&&g.dates.length===y.length&&g.extra.length+p.count===e.count&&Object.keys(g.houses).length+p.blocks===e.blocks);for(let[T,M,S,F,E]of g.dates){wt(e.eras.includes(T)&&e.seasons.includes(M)&&e.seasons.includes(S)&&Number.isFinite(F)&&F>=0&&F<=1&&E.length<100);for(let[_,V,q]of E)wt(Number.isInteger(_)&&_>0&&_<=p.count&&Z(_)[6]==="navigation"&&Number.isFinite(V)&&Number.isFinite(q))}for(let T of g.extra){let[M,S,F]=T;wt(T.length===11&&Number.isInteger(S)&&Number.isInteger(F)&&S>=1010&&S<F&&F<=2027&&(T[6]==="tree"&&M==="tilia"||T[6]==="survey"&&Object.hasOwn(g.houses,M)))}let k=new Set;for(let T of e.quarters){let M=g.quarters[T];wt(M.length>0&&Object.hasOwn(p.assets,`city3d-tile-${T}.bin`));for(let S of M){wt(Number.isInteger(S)&&S>0&&S<=e.count&&!k.has(S));let F=S<=p.count?Z(S)[0]:g.extra[S-p.count-1][0];wt(Object.hasOwn(J.houses,F)||Object.hasOwn(g.houses,F)&&g.houses[F][9]===`city3d-tile-${T}.bin`),k.add(S)}}return wt(k.size===e.blocks),{plan:g,fields:v}}function ba(e,s,m,g){let[v,k]=e.grid;wt(m.byteLength===v*k*2);let T=new Int16Array(m),M=new Float32Array(T.length),S=0;for(let E=0;E<M.length;E++){S=(E%v===0?0:S)+T[E];let _=S*.01+(g?.values[E]??0);wt(_>=-100&&_<=300),M[E]=_}return{era:s,values:M,level:(E,_)=>{let V=(E-e.origin[0])/e.cell,q=(_-e.origin[1])/e.cell;if(V<0||V>=v-1||q<0||q>=k-1)return-20;let j=Math.floor(V),Y=Math.floor(q),$=Y*v+j,st=V-j,W=q-Y;return(M[$]*(1-st)+M[$+1]*st)*(1-W)+(M[$+v]*(1-st)+M[$+v+1]*st)*W}}}var Tl={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},kl=[0,1,3,3,2,0];function wn(e,s,m=!1){let{count:g,origin:v,size:k,parts:T}=Ri(e),M=new Float32Array(g*4),S=new Uint32Array(M.buffer),F=0;for(let{points:_,rgbm:V}of T){let q=s.get(V);wt(q!==void 0);let j=m&&q===5;j&&wt(_.length%18===0);let Y=V&16777215|(j?11:q)<<24;for(let $=0;$<_.length;$+=3)M[F++]=v[0]+k[0]*(_[$]/65535),M[F++]=v[1]+k[1]*(_[$+1]/65535),M[F++]=v[2]+k[2]*(_[$+2]/65535),S[F++]=j?Y|kl[$/3%6]<<28:Y}let E=Math.hypot(...v.map((_,V)=>Math.max(Math.abs(_),Math.abs(_+k[V]))));return wt(E>0&&E<2e3),{data:M,radius:E,top:v[2]+k[2],bottom:v[2]}}function $s(e,s){let m=s.reduce((k,T)=>k+(e.get(Z(T)[0])?.data.length??0)/4,0),g=new Float32Array(m*5),v=0;for(let k of s){let T=Z(k)[0],M=e.get(T);wt(M),(k===ro&&T===zs||k===He&&T===Is||nr.has(T))&&(g.facades??=[]).push({id:k,start:v/5,end:v/5+M.data.length/4});for(let S=0;S<M.data.length;S+=4)g[v++]=M.data[S],g[v++]=M.data[S+1],g[v++]=M.data[S+2],g[v++]=M.data[S+3],g[v++]=k}return g}var Al=class fl{constructor(s,m,g,v,k){this.meta=s,this.plan=m,this.fields=g,this.base=v;for(let[F,E]of Object.entries(m.palette)){wt(/^[0-9a-f]{8}$/.test(F));let _=F.match(/../g)??[];this.palette.set(Number.parseInt(_.reverse().join(""),16),Tl[E]??0)}let{base:T,overview:M}=JSON.parse(Vs.decode(k)),S=new Map;for(let F=1;F<=s.count;F++){let E=F>p.count?m.extra[F-p.count-1][0]:Z(F)[0];if(nr.has(E)&&(wt(!this.summerRows.has(E)),this.summerRows.set(E,F)),this.forms.has(E)||(wt(Object.hasOwn(T,E)),this.forms.set(E,wn(No(T[E]),this.palette))),J.redirects[F]||Object.hasOwn(J.houses,E)||Object.hasOwn(m.houses,E))continue;let _=S.get(E)??[];_.push(F),S.set(E,_)}for(let[F,E]of S){let _=this.forms.get(F);wt(_&&Object.hasOwn(p.assets,`mesh-${F}.bin`)),this.groups.push({key:F,rows:E,form:_,coarse:Object.hasOwn(M,F)?wn(No(M[F]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(F)||["tree","garden","grove","avenue"].includes(Z(E[0])[6])})}this.tiles=new Map(s.quarters.map(F=>[F,m.quarters[F]])),wt(Object.keys(T).length===this.forms.size&&Object.keys(M).every(F=>S.has(F))),vt(m.extra,m.houses)}meta;plan;fields;base;groups=[];summerRows=new Map;forms=new Map;tiles;palette=new Map;static async load(s,m){let g=p.city;wt(g?.format==="Y3D1"&&g.grid.every(E=>Number.isInteger(E)&&E>1&&E<=4096)&&g.count>=p.count&&g.count<=1e5&&g.cell>0&&g.cell<=20);let v=g.eras[g.eras.length-1],[k,T,M]=await Promise.all([U("city3d-layout.bin",s,m),U("city3d-forms.bin",s,m),U(`city3d-land-${v}.bin`,s,m),at()]);s.throwIfAborted();let{plan:S,fields:F}=Ml(g,k);return new fl(g,S,F,ba(g,v,M),T)}async detail(s,m){let g=await U(s,m);if(s.startsWith("mesh-"))return wn(g,this.palette).data;let v=Number(s.slice(12,-4)),k=this.tiles.get(v),T=JSON.parse(Vs.decode(g));wt(k&&Object.keys(T).length===k.length);let M=new Map;for(let S of k){let F=Z(S)[0];wt(Object.hasOwn(T,F)),M.set(F,wn(No(T[F]),this.palette,!0))}return $s(M,k)}epoch(s,m,g){let[v,k,T,M,S]=this.plan.dates[s];wt(v===m.era);let F=this.meta.count,E=this.fields,_=this.meta.eras.indexOf(v)+13,V=va(y[s]),q=ll(y[s],V,this,Z),j=new Float32Array(Math.ceil(((q?.count??F)+1)/256)*4096);for(let W=0;W<F;W++){let tt=W+1,Q=Z(tt),it=tt*16;j[it]=E[W],j[it+1]=E[F+W],j[it+2]=E[_*F+W],j[it+3]=E[2*F+W];for(let ct=0;ct<3;ct++)j[it+4+ct]=E[(3+ct)*F+W],j[it+8+ct]=E[(6+ct)*F+W],j[it+12+ct]=E[(9+ct)*F+W];j[it+7]=E[12*F+W],j[it+11]=J.redirects[tt]||!ft(tt,y[s])?Q[2]:Q[1],j[it+15]=Q[2]}for(let[W,tt]of this.plan.growth){let Q=tt[s];if(Q)for(let it=4;it<=6;it++)j[W*16+it]*=Q}for(let[W,tt,Q]of S)j[W*16]=tt,j[W*16+1]=Q;g&&Q0(j,Z,g.clearings),q?.apply(j,m);let Y=H0(this,y[s],j,m,p.sites,Z),$=Y?V.filter(W=>!["green-garden","green-fountain","green-lyceum"].includes(W)):V,st;if(y[s]<2026){let W=new qa(this,{index:s,positions:j,surface:m,park:q,summer:Y},void 0,!0),tt=q?Q=>Z(q.publicId(Q)):Z;st=Ac(q??this,y[s],$,j,m,tt,W)}return{forest:st,index:s,surface:m,covers:[k,T],blend:M,positions:j,gardens:V,summer:Y,park:q,plots:$,gardenKey:$.join("/")+(q?"/vlas-modern":""),december:g}}async prepare(s,m,g){let v=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let{surface:M}of m)v.set(M.era,Promise.resolve(M.source??M));let k=new Map;for(let M of new Set(s)){let S=m.find(V=>V.index===M);if(S){k.set(M,Promise.resolve(S));continue}let F=this.plan.dates[M][0],E=v.get(F)??U(`city3d-land-${F}.bin`,g).then(V=>ba(this.meta,F,V,this.base));v.set(F,E);let _=y[M]===2026?U("city3d-december.bin",g).then(tl):void 0;k.set(M,Promise.all([E,_,uo(y[M])?u0(g):void 0]).then(([V,q,j])=>{if(g.throwIfAborted(),!j)return this.epoch(M,V,q);let Y=G0(this.meta,V,j.values,j.paving);return Y.churches=new Map(j.skyline.map(({key:$,data:st})=>[$,wn(st,this.palette)])),this.epoch(M,Y,q)}))}let T=new Map(await Promise.all(Array.from(k,async([M,S])=>[M,await S])));return s.map(M=>{let S=T.get(M);return wt(S),S})}};function ga([e,s]){return{x:(e.x+s.x)/2,y:(e.y+s.y)/2,span:Math.max(3,Math.hypot(e.x-s.x,e.y-s.y)),angle:Math.atan2(s.y-e.y,s.x-e.x)}}function Mn(e){e.mode!=="map"&&(e.distance=e.mode==="fly"?Math.max(100,e.distance*1.6):Math.min(e.distance,260),e.mode="map",e.tilt=42)}function El(e,s){let m=new Set,g=new Map,v=n("city-stick"),k=n("city-pins"),T=v.querySelector("span"),M={x:0,y:0},S=0,F=0,E,_=!1,V=0;function q(X){let ht=s.current();if(!ht||!p.city)return;let gt=ht.display.view,Et=gt.mode;X(gt),Et!=="map"&&gt.mode==="map"&&xt(),xn(gt,p.city),s.move()}function j(X,ht){let gt=s.current();if(!gt)return;let{display:Et,renderer:Ft}=gt;q(kt=>{if(kt.mode==="fly"){kt.distance/=X;return}if(te(kt)){X>1?Mn(kt):gt.streets?.move(kt,0,.45*ma(kt));return}let Bt=e.getBoundingClientRect(),Nt=Et.layout==="side"?2:1,ne=ht?(ht.x-Bt.left)/Bt.width*Nt:.5,Ye=ht?(ht.y-Bt.top)/Bt.height:.5;wl(kt,Ft.surface(),Bt.width/Bt.height/Nt,X,ne-Math.floor(ne),Ye)})}function Y(X,ht){let gt=s.current();if(!gt)return;let{renderer:Et,display:Ft}=gt,kt=e.getBoundingClientRect(),Bt=kt.width/(Ft.layout==="side"?2:1);q(Nt=>{let ne=ht.x-X.x,Ye=ht.y-X.y;if(Nt.mode!=="map"||_){Nt.heading+=ne*(Nt.mode==="map"?.28:-.25),Nt.tilt-=Ye*.2;return}let ti=Et.surface(),Ko=Er(Nt,ti,Bt/kt.height),Nr=Fo=>Os(Ko,ti,(Fo.x-kt.left)/Bt-V,(Fo.y-kt.top)/kt.height),Ro=Nr(X),So=Nr(ht),co=2*Ko.vertical*Nt.distance/kt.height;Ro&&So&&Math.hypot(Ro.x-So.x,Ro.y-So.y)<Math.max(12,co*Math.hypot(ne,Ye)*9)?(Nt.x+=Ro.x-So.x,Nt.y+=Ro.y-So.y):Ao(Nt,-ne*co,Ye*co/Math.max(.22,Math.sin(vn*Nt.tilt)))})}e.oncontextmenu=k.oncontextmenu=X=>X.preventDefault(),e.onpointerdown=k.onpointerdown=X=>{if(!s.current()||X.button>2||g.size>=2)return;let ht=X.target instanceof HTMLButtonElement?X.target:void 0;if(ht&&X.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(X.pointerId),g.set(X.pointerId,{x:X.clientX,y:X.clientY}),g.size>1){E=void 0;return}_=X.button!==0||X.shiftKey,V=s.current()?.display.layout==="side"&&X.clientX-e.getBoundingClientRect().left>=e.clientWidth/2?1:0,E=_?void 0:{x:X.clientX,y:X.clientY,pin:ht}},e.onpointermove=X=>{let ht=g.get(X.pointerId);if(!ht)return;let gt={x:X.clientX,y:X.clientY};if(E&&Math.hypot(E.x-gt.x,E.y-gt.y)<5)return;E=void 0;let Et=g.size===2?ga([...g.values()]):void 0;if(g.set(X.pointerId,gt),!Et)return Y(ht,gt);let Ft=ga([...g.values()]),kt=s.current();kt&&!te(kt.display.view)&&j(Et.span/Ft.span,Ft),q(Bt=>{Bt.heading+=(Et.angle-Ft.angle)/vn,Bt.tilt-=(Ft.y-Et.y)*.25})},e.onpointerup=X=>{let ht=g.has(X.pointerId)&&g.size===1?E:void 0;if(g.delete(X.pointerId),E=void 0,ht){if(ht.pin)return ht.pin.click();let gt=e.getBoundingClientRect();s.pick((X.clientX-gt.left)/gt.width,(X.clientY-gt.top)/gt.height)}},e.onpointercancel=e.onlostpointercapture=X=>{g.delete(X.pointerId),E=void 0},e.onwheel=k.onwheel=X=>{if(!s.current()||X.ctrlKey&&X.deltaMode!==0)return;X.preventDefault();let ht=X.deltaMode===0?1:X.deltaMode===1?17:240;j(Math.exp(d(X.deltaY*ht*.0017,-.54,.54)),{x:X.clientX,y:X.clientY})};let $=()=>q(X=>{Mn(X),X.tilt=X.tilt>=89.99?Ns(e.clientWidth,e.clientHeight).tilt:90}),st=()=>q(X=>{X.heading=0}),W=()=>q(X=>Object.assign(X,Ns(e.clientWidth,e.clientHeight)));i("city-in").onclick=()=>j(.7),i("city-out").onclick=()=>j(1/.7),i("city-plan").onclick=$,i("city-north").onclick=st,i("city-reset").onclick=W,i("city-left").onclick=()=>q(X=>{X.heading-=22.5}),i("city-right").onclick=()=>q(X=>{X.heading+=22.5}),i("city-up").onclick=()=>q(X=>{X.tilt-=12}),i("city-down").onclick=()=>q(X=>{X.tilt+=12});for(let X of ua)i(`city-${X}`).onclick=()=>s.travel(X);let tt=(...X)=>Number(X.some(ht=>m.has(ht)));function Q(X){let ht=s.current();if(!ht)return;let gt=M.x+tt("KeyD","ArrowRight")-tt("KeyA","ArrowLeft"),Et=M.y+tt("KeyW","ArrowUp")-tt("KeyS","ArrowDown"),Ft=X/Math.max(1,Math.hypot(gt,Et));q(kt=>{if(kt.heading+=(tt("KeyE")-tt("KeyQ"))*68*X,kt.tilt+=(tt("KeyF")-tt("KeyR"))*46*X,te(kt)){let Bt=ma(kt,tt("ShiftLeft","ShiftRight"));ht.streets?.move(kt,gt*Ft*Bt,Et*Ft*Bt)}else if(kt.mode==="fly"){let Bt=tt("PageUp")-tt("PageDown");kt.distance*=Math.exp(Bt*X);let Nt=d(kt.distance*.55,12,240);Ao(kt,gt*Ft*Nt,Et*Ft*Nt)}else Ao(kt,gt*kt.distance*.46*Ft,Et*kt.distance*.46*Ft)})}function it(X){if(S=0,!s.current()||document.querySelector("dialog[open]"))return xt();!M.x&&!M.y&&!qt.some(ht=>m.has(ht))||(Q(d((X-F)/1e3,0,.12)),F=X,S=requestAnimationFrame(it))}function ct(){S||(F=performance.now(),Q(.04),S=requestAnimationFrame(it))}function Tt(){M={x:0,y:0},T&&(T.style.transform="")}function xt(){m.clear(),g.clear(),E=void 0,Tt(),cancelAnimationFrame(S),S=0}function ee(X){if(!v.hasPointerCapture(X.pointerId))return;let ht=v.getBoundingClientRect(),gt=X.clientX-ht.x-ht.width*.5,Et=X.clientY-ht.y-ht.height*.5,Ft=Math.max(26,Math.hypot(gt,Et));M={x:gt/Ft,y:-Et/Ft},T&&(T.style.transform=`translate(${M.x*26}px,${-M.y*26}px)`),ct()}v.onpointerdown=X=>{v.setPointerCapture(X.pointerId),ee(X)},v.onpointermove=ee,v.onpointerup=v.onpointercancel=v.onlostpointercapture=Tt;let qt=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",X=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&n("atlas-sections").matches(":popover-open")||X.defaultPrevented||X.metaKey||X.ctrlKey||X.altKey||n("city").hidden)return;let ht=s.current()?.display.view;if(X.key==="Escape")ht&&ht.mode!=="map"?s.travel("map"):s.exit();else{if(!ht||X.target instanceof HTMLInputElement)return;if(qt.includes(X.code)){if((X.code==="PageUp"||X.code==="PageDown")&&ht.mode!=="fly")return;if(m.has(X.code))return X.preventDefault();m.add(X.code),ct()}else if(X.code==="ShiftLeft"||X.code==="ShiftRight"){te(ht)&&m.add(X.code);return}else if(X.code==="KeyN")st();else if(X.code==="KeyT")$();else if(X.code==="Digit0")W();else if(X.key==="+"||X.key==="="||X.code==="NumpadAdd")j(.8);else if(X.key==="-"||X.code==="NumpadSubtract")j(1.25);else if(X.key==="Enter"&&X.target===e)s.pick(.5,.5);else return}X.preventDefault()}),window.addEventListener("keyup",X=>m.delete(X.code)),window.addEventListener("blur",xt),xt}var ya=["a","b"],Rl=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function va(e){return Object.keys(p.landscape).filter(s=>{let[m,g]=p.landscape[s];return m<=e&&e<g})}let xa=Object.entries(p.december).filter(([,e])=>e.model),wa=xa.map(([,e])=>e.model),Sl=new Map(Object.entries(p.december).map(([e,s])=>[s.camera.join(","),e]));function Gs(e,s){let m=Us(p.december[e].camera.join(","),p.city),g=Ct.clientWidth/Math.max(1,Ct.clientHeight)/(s==="side"?2:1);if(e==="square"&&g<1.39){let v=.41*g*d(.87/g,1,1.7);m.distance=Math.max(m.distance,76/v),m.x+=6,m.y-=8}else if(e==="firebird"&&g<.47){let v=d(5.55/(.9689999999999999*g)-13,0,17);m.x-=v*Tr(m.heading),m.y-=v*kr(m.heading),m.tilt=-Math.atan(1.55/(13+v))/vn}return xn(m,p.city)}function Ma(e,s){let m=Ar(e);return Sl.get(m)??["square","firebird"].find(g=>Ar(Gs(g,s))===m)}function Hs(e){let s=n("winter-selection"),m=p.december[e];if(s.hidden=!m?.model,s.replaceChildren(),s.hidden)return;let g=w("button",m.title);b(g,"Подойти ближе · "+m.title),g.append(A("right")),g.onclick=()=>n("winter-stops").querySelector('[data-winter-look="'+e+'"]').click(),s.append(g,w("p",m.note))}function Fl(e,s){let m=n("winter-tours"),g={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},v=E=>()=>{y[At[St]]===2026&&(ze(),f("city-spots").close(),e(Gs(E,dt.layout)),Ct.focus({preventScroll:!0}))};for(let[E,_]of Object.entries(p.december)){if(_.parent)continue;let V=w("button",g[E]);V.dataset.winter=E,b(V,g[E]+" · "+_.title+" · декабрь 2026 года"),V.onclick=v(E),m.append(V);let q=w("button",_.title);q.append(A("right")),q.onclick=v(E);let j=w("section");j.append(q,w("p",_.note));let Y=w("div");Y.className="winter-looks";for(let[$,st]of Object.entries(p.december)){if(st.parent!==E)continue;let W=w("button",st.title);W.prepend(A("place")),W.dataset.winterLook=$,W.title=st.note,b(W,st.title+" · "+st.note),W.onclick=v($),Y.append(W)}Y.childElementCount&&j.append(Y),n("winter-stops").append(j)}z(n("winter-sources"),ra(2026)[3]),z(n("sobornaya-sources"),hc);for(let[E,_,V,q,j,Y]of Rl){let $=w("button",E);$.prepend(A("place")),$.append(A("right")),$.onclick=()=>{f("city-spots").close(),e({...yn,x:_,y:V,distance:q,heading:j,tilt:Y})},n("city-stops").append($)}i("city-places").onclick=()=>{let E=y[At[St]];n("winter-places").hidden=E!==2026,n("winter-notes").open=!1,Hs(E===2026?Ma(dt.view,dt.layout):void 0);let _=n("street-places"),V=zt?.epochs.find($=>y[$.index]===E),q=zt?.layers.get(V)?.street?.visits??[];n("sobornaya-notes").hidden=!q.some(([$])=>$==="sobornaya"),_.hidden=!q.length,_.querySelector("details").open=!1,n("street-heading").textContent="Улицы на уровне глаз · "+E;let j=n("street-stops");j.replaceChildren();for(let[$,st,W,tt,Q,it]of q){let ct=w("button",st);ct.dataset.street=$,ct.prepend(A("walk")),ct.append(A("right")),ct.onclick=()=>{ze(),f("city-spots").close(),e({x:W,y:tt,distance:60,heading:Q,tilt:it,mode:"walk"},!0),Ct.focus({preventScroll:!0})},j.append(ct)}n("garden-heading").textContent="Сады и улицы · "+E;let Y=n("garden-stops");Y.replaceChildren();for(let $ of va(E)){let[,,st,W]=p.landscape[$],tt=w("button",st);tt.title=W,tt.dataset.garden=$,tt.append(A("right")),tt.onclick=()=>{f("city-spots").close(),e(Us(p.gardenFocus[$].camera.join(","),p.city))};let Q=w("section");Q.dataset.area=$;let it=w("details");it.append(w("summary","История и источники"),w("p",W));let ct=w("div",void 0,"links");if(z(ct,p.landscape[$][4]),it.append(ct),p.gardenFocus[$].walk){let Tt=w("a","Прогулка по Стрелке · "+E);Tt.href="/yaroslavl-walk#garden="+$+"&year="+E,it.append(Tt)}Q.append(tt,it),Y.append(Q)}Wo("city-spots"),n("city-options").scrollTop=0};for(let E of[1010,1250,1500,1700,1800,1900,2026]){let _=w("span",String(E));_.style.left=`${100*R(E)/x}%`,n("city-ticks").append(_)}let k=n("city-seam"),T=E=>{let _=d(E,0,100);k.setAttribute("aria-valuenow",String(Math.round(_))),k.style.setProperty("--divide",`${_}%`),s(_)},M=()=>Number(k.getAttribute("aria-valuenow")),S=0,F=0;k.onpointerdown=E=>{k.setPointerCapture(E.pointerId),S=E.clientX,F=M()},k.onpointermove=E=>{k.hasPointerCapture(E.pointerId)&&T(F+100*(E.clientX-S)/n("city-map").clientWidth)},k.onkeydown=E=>{if(E.key==="ArrowLeft")T(M()-3);else if(E.key==="ArrowRight")T(M()+3);else if(E.key==="Home")T(0);else if(E.key==="End")T(100);else return;E.preventDefault(),E.stopPropagation()}}function Rr(e,s){let{layout:m,active:g}=e;n("city").dataset.layout=m;let v=i("city-night");v.hidden=m==="one"?y[At[g]]===2026:ya.every(M=>y[At[M]]===2026),l(v,!!e.night);for(let M of["one","side","curtain"])l(i(`city-${M}`),m===M);for(let M of ya){let S=i(`city-${M}`);S.hidden=m==="one"&&M!==g,l(S,M===g);let F=S.querySelector("span"),E=S.querySelector("strong");F&&(F.textContent=m==="one"?"Год":M==="a"?"Слева":"Справа");let _=M===g?s:At[M];E&&(E.textContent=String(y[_])),b(S,(m==="one"?"Выбрать дату":M==="a"?"Год слева":"Год справа")+" · "+y[_])}P(a("city-year"),s),i("city-prev").disabled=s<=0,i("city-next").disabled=s>=x;let[,k,T]=ra(y[s]);n("winter-tours").hidden=y[s]!==2026||y[At[g]]!==2026,n("city-era").textContent=k,b(i("city-dates"),`Ключевые даты · ${k}. ${T}`)}function Pl(e,s){let{view:m,layout:g,split:v}=e;if(!n("winter-tours").hidden){let q=Ma(m,g),j=p.december[q]?.parent??q;for(let Y of n("winter-tours").querySelectorAll("button"))Y.dataset.winter===j?Y.setAttribute("aria-current","location"):Y.removeAttribute("aria-current")}let k=i("city-north").querySelector("svg");k&&(k.style.transform=`rotate(${-m.heading}deg)`);let T=m.mode==="map",M=m.mode==="fly";l(i("city-plan"),T&&m.tilt===90);for(let q of ua)l(i(`city-${q}`),m.mode===q);n("city-stick").hidden=T;let S=i("city-in"),F=i("city-out"),E=n("city-altitude");if(E.hidden===M&&(E.hidden=!M,S.replaceChildren(A(M?"altitude":"add")),F.replaceChildren(A(M?"altitude":"less")),b(S,M?"Подняться (+ или Page Up)":"Приблизить карту"),b(F,M?"Снизиться (− или Page Down)":"Отдалить карту")),M){let q=`${Math.round(m.distance)} м`;E.textContent!==q&&(E.textContent=q)}S.disabled=M?m.distance>=pa:!T||m.distance<=18,F.disabled=M?m.distance<=da:T&&m.distance>=7200;let _=n("city-metre");if(_.hidden=!T,T){let q=s.frame(e).vertical*2*m.distance/Math.max(1,s.canvas.clientHeight),j=10**Math.floor(Math.log10(q*90)),Y=j*([5,2,1].find($=>$*j<=90*q)??1);_.style.width=`${Y/q}px`,_.textContent=Y>=1e3?`${h(Y/1e3)} км`:`${h(Y)} м`}let V=n("city-seam");V.hidden=g==="one",V.tabIndex=g==="curtain"?0:-1,V.setAttribute("aria-hidden",String(g!=="curtain")),V.setAttribute("aria-valuenow",String(Math.round(v))),V.setAttribute("aria-valuetext",`${Math.round(v)}% слева`),V.style.setProperty("--divide",`${g==="side"?50:v}%`)}var zl=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function Il(e,s,m,g){let v=n("city-pins"),{layout:k,view:T,active:M,split:S}=e;if(v.hidden||T.mode!=="map"||T.tilt<24||T.distance<225){v.replaceChildren();return}let F=m.frame(e),E=m.canvas.clientWidth,_=m.canvas.clientHeight,V=i("city-names").getBoundingClientRect().right,q=E<600?3:6,j=[];for(let[$,st]of m.epochs.entries()){let W=y[st.index],tt=st.positions,Q=k==="one"?M:$===0?"a":"b",it=k==="side"?E/2:E*S/100,ct=$===1?it:0,Tt=$===0&&k!=="one"?it:E,xt=pt(e.selected,st.index),ee=zl.map(([qt,X])=>[p.sites[qt]?.row,X]);if(xt){let qt=ee.find(([X])=>X===xt)?.[1]??gn(Z(xt));ee.unshift([xt,qt.length>27?`${qt.slice(0,26)}…`:qt])}for(let[qt,X]of ee){if(!qt)continue;let ht=Z(qt);if(W<ht[1]||W>=ht[2])continue;let gt=qt*16;if(st.summer&&(W<tt[gt+11]||W>=tt[gt+15]))continue;let Et=(st.summer?.get(ht[0])?.top??s.forms.get(ht[0])?.top??0)*tt[gt+6],Ft=xl(F,tt[gt],tt[gt+1],tt[gt+2]+Et);if(Ft.depth<60)continue;let kt=Ft.x*(k==="side"?E*.5:E)+(k==="side"?ct:0),Bt=Ft.y*_,Nt=X.length*3.9+15;if(!(kt-Nt<ct+10||kt+Nt>Math.min(E-76,Tt-10)||Bt<(kt-Nt<V+10?128:68)||Bt>_-(E<616?157:115))&&!j.some(ne=>Math.abs(ne.x-kt)<Nt+ne.half+15&&Math.abs(ne.y-Bt)<69)&&(j.push({id:qt,selected:qt===xt,index:st.index,side:Q,title:X,x:kt,y:Bt,half:Nt}),j.filter(ne=>ne.side===Q).length>=q/(k==="one"?1:2)))break}}let Y=new Map(Array.from(v.querySelectorAll("button"),$=>[$.dataset.pin,$]));for(let{id:$,selected:st,index:W,side:tt,title:Q,x:it,y:ct}of j){let Tt=`${tt}-${$}`,xt=Y.get(Tt)??w("button",Q);xt.dataset.pin=Tt,xt.dataset.row=String($),xt.style.left=`${Math.round(it)}px`,xt.style.top=`${Math.round(ct)}px`,xt.setAttribute("aria-current",String(st)),b(xt,`${Q} · ${y[W]}`),xt.onclick=()=>g($,W,tt),xt.isConnected||v.append(xt),Y.delete(Tt)}for(let $ of Y.values())$.remove()}var Eo=class{constructor(e,s,m,g){this.gl=e;let v=e.createProgram();wt(v),this.program=v;try{for(let[k,T]of[[e.VERTEX_SHADER,s],[e.FRAGMENT_SHADER,m]]){let M=e.createShader(k);wt(M);try{e.shaderSource(M,T),e.compileShader(M),e.attachShader(v,M)}finally{e.deleteShader(M)}}e.linkProgram(v),g?g.push(this):this.verify()}catch(k){throw e.deleteProgram(v),k}}gl;locations=new Map;program;verify(){let{gl:e,program:s}=this;if(e.getProgramParameter(s,e.LINK_STATUS))return;let m=(e.getAttachedShaders(s)??[]).filter(g=>!e.getShaderParameter(g,e.COMPILE_STATUS)).map(g=>e.getShaderInfoLog(g));throw new Error(m.join(`
`)||e.getProgramInfoLog(s)||"Pipeline")}at(e){return this.locations.has(e)||this.locations.set(e,this.gl.getUniformLocation(this.program,e)),this.locations.get(e)??null}use(e,s,m){let g=this.gl;g.useProgram(this.program),g.uniform3fv(this.at("eye"),e.eye),g.uniform3fv(this.at("rightAxis"),e.right),g.uniform3fv(this.at("upAxis"),e.up),g.uniform3fv(this.at("forwardAxis"),e.forward),g.uniform3fv(this.at("pivot"),s),g.uniform1f(this.at("span"),m);let{horizontal:v,vertical:k,near:T,far:M}=e;g.uniform4f(this.at("lens"),v,k,(M+T)/(M-T),-2*M*T/(M-T))}sampler(e,s,m){let g=this.gl;g.activeTexture(g.TEXTURE0+s),g.bindTexture(g.TEXTURE_2D,m),g.uniform1i(this.at(e),s)}};function Tn(e,s=!1){let m=e.createTexture();wt(m),e.bindTexture(e.TEXTURE_2D,m);for(let g of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,g,e.CLAMP_TO_EDGE);for(let g of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,g,s?e.LINEAR:e.NEAREST);return m}function _l(e,s,m){let g=Tn(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.R16F,s.grid[0],s.grid[1],0,e.RED,e.FLOAT,m.values),g}function Dl(e,s,m){let g=Tn(e),v=s.slice(),k=y[m];for(let T=0;T<s.length;T+=16){let M=s[T+11]<=k&&k<s[T+15];if(v[T+3]=0,M&&k===2026&&T/16<=p.city.count){let S=Z(T/16);v[T+3]=+(S[6]==="site")}v[T+11]=M?Math.cos(s[T+3]):2,v[T+15]=Math.sin(s[T+3]);for(let S=0;S<3;S++)v[T+8+S]=Math.sqrt(s[T+8+S]),v[T+12+S]=Math.sqrt(s[T+12+S])}return e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,1024,s.length/4096,0,e.RGBA,e.FLOAT,v),g}function Sr(e,s){let m=Tn(e,!0);try{return e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,s),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),m}catch(g){throw e.deleteTexture(m),g}}var Ta=class{constructor(e,s,m){this.gl=e,this.size=s;let g=e.createFramebuffer();wt(g),this.buffer=g;try{e.bindFramebuffer(e.FRAMEBUFFER,g),this.attach(e,s,m)}catch(v){throw this.dispose(),v}finally{e.bindFramebuffer(e.FRAMEBUFFER,null)}}attach(e,s,m){this.depth=Tn(e,m),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,s,s,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,this.depth,0),m?(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE)):(this.color=Tn(e),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,s,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.color,0)),wt(e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE)}gl;size;buffer;depth;color;dispose(){this.depth&&this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function ka(e,s){let m=s?4:5,g=new Uint32Array(e.buffer,e.byteOffset,e.length),v=g.length/m;wt(v>0&&Number.isInteger(v)&&v%3===0);let k=2**Math.ceil(Math.log2(2*v)),T=new Uint32Array(k),M=new Uint32Array(g.length),S=v<65535?new Uint16Array(v):new Uint32Array(v),F=0;for(let _=0;_<v;_++){let V=_*m,q=0;for(let Y=0;Y<m;Y++)q=Math.imul(q^g[V+Y],2654435761);let j=(q^q>>>16)&k-1;for(;T[j];){let Y=(T[j]-1)*m,$=0;for(;$<m&&M[Y+$]===g[V+$];)$++;if($===m)break;j=j+1&k-1}if(!T[j]){for(let Y=0;Y<m;Y++)M[F*m+Y]=g[V+Y];T[j]=++F}S[_]=T[j]-1}let E=M.subarray(0,F*m);return{packed:E,indices:S,bytes:E.byteLength+S.byteLength,facades:e.facades}}var so=class{constructor(e,s,m){this.gl=e;let g=m?16:20,{packed:v,indices:k,bytes:T}=s instanceof Float32Array?ka(s,!!m):s;this.count=k.length,this.facades=s.facades;let M=e.createVertexArray(),S=e.createBuffer();wt(M&&S),this.vao=M,this.buffer=S,this.elements=e.createBuffer(),this.bytes=T,this.indexType=k.BYTES_PER_ELEMENT===2?e.UNSIGNED_SHORT:e.UNSIGNED_INT,e.bindVertexArray(M),e.bindBuffer(e.ARRAY_BUFFER,S),e.bufferData(e.ARRAY_BUFFER,v,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.elements),e.bufferData(e.ELEMENT_ARRAY_BUFFER,k,e.STATIC_DRAW);for(let F=0;F<3;F++)e.enableVertexAttribArray(F);e.vertexAttribPointer(0,3,e.FLOAT,!1,g,0),e.vertexAttribPointer(1,4,e.UNSIGNED_BYTE,!1,g,12),m?(e.bindBuffer(e.ARRAY_BUFFER,m),e.vertexAttribPointer(2,1,e.FLOAT,!1,4,0),e.vertexAttribDivisor(2,1)):e.vertexAttribPointer(2,1,e.FLOAT,!1,g,16),e.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function Aa(e,s,m,g){let v=[],k=Math.min(e-1,Math.max(0,Math.round(s))),T=M=>Math.max(1,Math.floor(Math.max(m*.43,Math.abs(M-k))/g));for(let M=k;M>0;M-=T(M))v.push(M);v.push(0),v.reverse();for(let M=k+T(k);M<e-1;M+=T(M))v.push(M);return k!==e-1&&v.push(e-1),v}function Ll(e,s){let{forward:m,right:g,up:v,vertical:k,horizontal:T,eye:M}=e,F=[m,...[1,-1].flatMap(E=>[m.map((_,V)=>_*T+E*g[V]),m.map((_,V)=>_*k+E*v[V])])].map(([E,_,V])=>({nx:E,ny:_,bias:(E*(s.origin[0]-M[0])+_*(s.origin[1]-M[1])+V*((V>0?300:0)-M[2]))/s.cell}));return(E,_)=>{let V=0,q=s.grid[0]-1;for(let{nx:j,ny:Y,bias:$}of F){let st=-($+Y*(Y>0?_:E));if(j>0)V=Math.max(V,st/j);else if(j<0)q=Math.min(q,st/j);else if(st>0)return}if(V<=q)return[V,q]}}var jl=class{constructor(e){this.gl=e,this.vao=e.createVertexArray(),this.buffer=e.createBuffer(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.UNSIGNED_SHORT,!1,4,0),e.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(e,s,m,g,v,k){let T=this.gl,M=k?15:36,S=Aa(e.grid[0],(m-e.origin[0])/e.cell,v/e.cell,M),F=Aa(e.grid[1],(g-e.origin[1])/e.cell,v/e.cell,M);this.count=(F.length-1)*(S.length*2+2);let E=new Uint16Array(this.count*2),_=0,V=Ll(s,e);for(let q=1;q<F.length;q++){let j=V(F[q-1],F[q]);if(!j)continue;let Y=0,$=S.length-1;for(;Y+1<$&&S[Y+1]<j[0];)Y++;for(;$>Y+1&&S[$-1]>j[1];)$--;E[_++]=S[Y],E[_++]=F[q];for(let st=Y;st<=$;st++){let W=S[st];E[_++]=W,E[_++]=F[q],E[_++]=W,E[_++]=F[q-1]}E[_++]=S[$],E[_++]=F[q-1]}T.bindBuffer(T.ARRAY_BUFFER,this.buffer),this.count=_/2,T.bufferData(T.ARRAY_BUFFER,E.subarray(0,_),T.DYNAMIC_DRAW)}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawArrays(e.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Fr(e,s,m,g,v){let k=s-e.eye[0],T=m-e.eye[1],M=g-e.eye[2],{right:S,up:F,forward:E,horizontal:_,vertical:V}=e,q=k*E[0]+T*E[1]+M*E[2];return q+v<e.near||Math.abs(k*S[0]+T*S[1])>q*_+v*(1+_)||Math.abs(k*F[0]+T*F[1]+M*F[2])>q*V+v*(1+V)?1/0:Math.max(q,.1)}var ql=1024*1024,kn=56*ql,Cl=3,Bl=18,Nl=class{constructor(e,s,m,g){this.world=s,this.redraw=m,this.notice=g,this.gl=e,this.instances=e.createBuffer();for(let{key:v,form:k,coarse:T}of s.groups)this.base.set(v,new so(e,k.data,this.instances)),T&&this.overview.set(v,new so(e,T.data,this.instances));for(let[v,k]of s.tiles){let T=`city3d-tile-${v}.bin`;this.streets.push({rows:k,batch:new so(e,$s(s.forms,k)),name:T})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];facades=new Map;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(e,s){this.wanted.set(e,Math.max(s,this.wanted.get(e)??0));let m=this.detailed.get(e);return m&&(this.detailed.delete(e),this.detailed.set(e,m)),m}beginFrame(){if(this.staged.size){let e=new Set(this.ranked());for(let[s,m]of this.staged){if(!e.has(s))continue;for(let[v,k]of this.detailed){if(this.used+m.bytes<=kn)break;e.has(v)||(this.used-=k.bytes,k.dispose(),this.detailed.delete(v))}wt(this.used+m.bytes<=kn);let g=new so(this.gl,m,s.startsWith("mesh-")?this.instances:void 0);this.detailed.set(s,g),this.used+=g.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let e=kn,s=[];for(let[m]of Array.from(this.wanted).sort((g,v)=>v[1]-g[1])){let g=this.costs.get(m)??0;if(!(g>e)&&(e-=g,s.push(m),s.length===Bl))break}return s}schedule(e){let s=this.ranked();this.priorities=new Set(s);for(let[g,v]of this.running)this.priorities.has(g)||v.abort();let m=s.some(g=>this.blocked.has(g));this.failed!==m&&(this.failed=m,this.notice(m)),this.queue=s.filter(g=>!this.detailed.has(g)&&!this.blocked.has(g)&&!this.running.has(g)),e?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<Cl&&this.queue.length;){let e=this.queue.shift();if(!e)break;let s=new AbortController;this.running.set(e,s);let m=s.signal;this.world.detail(e,m).then(g=>{if(m.aborted||!this.priorities.has(e))return;wt(g.byteLength<=kn);let v=ka(g,e.startsWith("mesh-"));wt(v.bytes<=kn),this.costs.set(e,v.bytes),this.staged.set(e,v)}).catch(()=>{m.aborted||this.blocked.add(e)}).finally(()=>{this.running.delete(e),(!m.aborted||this.priorities.has(e))&&this.redraw(),this.drain()})}}list(e,s,m,g,v=!1){let{positions:k}=e,T=y[e.index],M=new Float32Array(e.park?.count??this.world.meta.count),S=0,F=[],E=m/(s.vertical*2),_=v&&s.eye[2]<110,V=(q,j)=>{let Y=q*16;if(T<k[Y+11]||T>=k[Y+15])return 1/0;let $=k[Y],st=k[Y+1],W=k[Y+2];if(g){let tt=1.42*g.span+j+90;return Math.abs($-g.pivot[0])<tt&&Math.abs(st-g.pivot[1])<tt?g.span:1/0}return Fr(s,$,st,W,j)};for(let q of this.streets){let j=1/0;for(let W of q.rows){let tt=this.world.forms.get(Z(W)[0]);j=Math.min(j,V(W,tt?.radius??100))}if(!Number.isFinite(j)||_&&j>1400)continue;let $=(!g&&j<E*(v?.36:1.1)?this.ask(q.name,E*15/j):void 0)||q.batch,st=0;if((T>=2020||e.summer)&&$.facades)for(let{id:W,start:tt,end:Q}of $.facades){let it=Z(W)[0],ct=e.summer?.get(it);if(!(ct||T>=2020&&(W===He||W===ro))||!Number.isFinite(V(W,ct?.radius??(W===He?42:17))))continue;tt>st&&F.push({batch:$,start:st,length:tt-st});let Tt=W===ro&&!!e.december,xt=ct?it:Tt?"sobinova-winter":W;if(!this.facades.has(xt)){let ee=ct?$s(e.summer,[W]):W===He?Hi(W):$i(W,Tt);this.facades.set(xt,new so(this.gl,ee))}F.push({batch:this.facades.get(xt)}),st=Q}st<$.count&&F.push({batch:$,start:st,length:$.count-st})}for(let q of e.park?.groups??this.world.groups){let{key:j,form:Y,plant:$}=q;if(e.forest&&Me.has(j))continue;let st=e.december&&J0(j);st&&!this.bare.has(j)&&this.bare.set(j,[!1,!0].map(X=>new so(this.gl,el(e.december,Y.top,X),this.instances)));let W=e.summer?.get(j);W&&!this.facades.has(j)&&this.facades.set(j,new so(this.gl,W.data,this.instances));let tt=W?this.facades.get(j):st?this.bare.get(j)[0]:this.base.get(j),Q=W?void 0:st?this.bare.get(j)[1]:this.overview.get(j);if(!tt)continue;let it=[],ct=[],Tt,xt=S,ee=`mesh-${j}.bin`,qt=Object.hasOwn(p.sites,j);for(let X of q.rows){let ht=X*16,gt=(W??Y).radius*Math.max(k[ht+4],k[ht+5],k[ht+6]),Et=V(X,gt);if(!Number.isFinite(Et)||_&&!qt&&Et>($?780:1150))continue;let Ft=E*gt/Et;if(!(Ft<(v?$?2.4:1.7:.7))){if(!g&&!st&&!W?.complete&&(qt?Ft>45:$?Et<29&&it.length<4:Ft>90&&Et<105)&&(Tt=this.ask(ee,qt?Ft*3:$?30/Et:Ft*.14),Tt&&!v)){it.push(X);continue}Q&&Ft>(st?52:$?18:qt?12:9)*(v?2:1)?ct.push(X):M[S++]=X}}if(S>xt&&F.push({batch:Q??tt,first:xt,count:S-xt}),ct.length&&(F.push({batch:tt,first:S,count:ct.length}),M.set(ct,S),S+=ct.length),it.length&&Tt&&(F.push({batch:Tt,first:S,count:it.length}),M.set(it,S),S+=it.length),W?.addition&&S>xt){let X=j+"/1911";this.facades.has(X)||this.facades.set(X,new so(this.gl,W.addition.data,this.instances)),F.push({batch:this.facades.get(X),first:xt,count:S-xt})}}return{objects:F,ids:M.subarray(0,S)}}draw({objects:e,ids:s}){let m=this.gl;m.bindBuffer(m.ARRAY_BUFFER,this.instances),m.bufferData(m.ARRAY_BUFFER,s,m.STREAM_DRAW);for(let{batch:g,first:v,count:k,start:T=0,length:M=g.count}of e)if(m.bindVertexArray(g.vao),k)m.vertexAttribPointer(2,1,m.FLOAT,!1,4,v*4),m.drawElementsInstanced(m.TRIANGLES,g.count,g.indexType,0,k);else{let S=g.indexType===m.UNSIGNED_SHORT?2:4;m.drawElements(m.TRIANGLES,M,g.indexType,T*S)}m.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let e of this.running.values())e.abort();for(let e of this.streets)e.batch.dispose();for(let e of this.facades.values())e.dispose();for(let e of this.base.values())e.dispose();for(let e of this.overview.values())e.dispose();for(let e of this.bare.values())for(let s of e)s.dispose();for(let e of this.detailed.values())e.dispose();this.gl.deleteBuffer(this.instances)}},ye=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Se=`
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
`;function Ul(e){return e.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var An=`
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
`,Pr=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,Ea=Pr+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,Ra=`${ye+Se}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,Ol=`${ye+Se+An}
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
`,Sa=`${ye+Se}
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
`,Fa=`${ye+Se+An+Ea+Es}
#ifdef HISTORICAL_FINISH
${oi+Po+mc+F0}
uniform vec3 pavingRGB;
uniform bool sobornaya;
${y0}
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
`,Pa=`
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
`,Vl=`${ye+Se+Pa}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,za=`${ye}void main(){}`,Ia=`${ye+Se+Pa}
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
  if(int(row)==${He}&&(int(paint.w)&64)!=0) landmark=-1;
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
`,_a=`${ye+Se+An+Ea+Es+sl+al}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${oi+Po}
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
    if(number==${p.sites.nevsky.row}||number==${p.sites.sretenie.row})
      rgb=brickLighting(rgb,world,local,n,tint,kind,lit,number==${p.sites.nevsky.row});
    if(number==${ro})rgb=parishFinish(rgb,local,n,v,kind);
    if(number==${p.sites.elijah.row}){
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
}`;function Xs(e,s,m,g){let v=s==="one"?e:Math.round(e*(s==="side"?.5:m/100)),k=g===0?0:v,T=g===0?v:e;return s==="side"?{left:k,width:T-k,start:k,end:T}:{left:0,width:e,start:k,end:T}}function $l(e){let s=[];function m(v){let k=(T,M)=>new Eo(e,T,v?Ul(M):M,s);return{sky:k(Ra,Ol),objects:k(Ia,_a),land:k(Sa,Fa)}}let g=()=>{for(let v of s)e.deleteProgram(v.program)};try{let v=m(!1),k=m(!0),T=new Eo(e,Vl,za,s);return e.flush(),{still:v,movement:k,depths:T,verify:()=>s.forEach(M=>M.verify()),dispose:g}}catch(v){throw g(),v}}let Da=[-512,-768,1408,1536];function Gl(e,s,m){let[g,v,k,T]=Da,M=w("canvas"),S=1.25;M.width=k*S,M.height=T*S;let F=M.getContext("2d");wt(F),F.setTransform(S,0,0,S,-g*S,-v*S),F.lineJoin=F.lineCap="round";function E(q){F.beginPath();for(let[j,Y]of q)F.lineTo(j,Y)}let _=q=>"rgb("+s.surfaces[q].join(",")+")";for(let q of m)for(let[j,Y]of s.gardens[q].plots)E(Y),F.fillStyle=_(j),F.fill();for(let q of m)for(let[j,Y,$]of s.gardens[q].ways)E($),F.lineWidth=Y,F.strokeStyle=_(j),F.stroke();let V=Sr(e,M);return M.width=M.height=1,V}var Hl=class{constructor(e,s,m,g,v,k){this.canvas=e,this.world=m,this.gl=s,this.base=g,this.sample=new Ta(s,1,!1),this.terrain=new jl(s),this.houses=new Nl(s,m,v,k),s.disable(s.DITHER),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),this.check()}canvas;world;base;finishes;streetPrograms;trees;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;checkID=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.checkID!==null&&(cancelAnimationFrame(this.checkID),this.checkID=null),this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}checkAfterStop(e){let{gl:s,fence:m,submitted:g}=this;if(!m)return this.check();let v=()=>{if(!(this.fence!==m||this.checkID===null)){this.checkID=null;try{let k=s.clientWaitSync(m,0,0);if(k===s.TIMEOUT_EXPIRED&&performance.now()-g<15e3){this.checkID=requestAnimationFrame(v);return}if(k!==s.ALREADY_SIGNALED&&k!==s.CONDITION_SATISFIED)throw new Error("WebGL fence");this.check()}catch{e()}}};this.checkID=requestAnimationFrame(v)}async prepare(e,s,m){let g=!this.finishes&&e.some(M=>y[M]<2026),v=g&&matchMedia("(pointer: coarse)").matches,k=new Map,T;try{g&&(T=tc(this.gl,Eo,{objectVertex:Ia,objectFragment:_a,landVertex:Sa,landFragment:Fa},this.world.plan.palette,v));let M=m?.compact===v?m.pixels:void 0,[S,F]=await Promise.all([this.world.prepare(e,this.epochs,s),g?M??$a(v,s):void 0]),E=new Set(S.flatMap(q=>q.covers)),_=Array.from(E).filter(q=>!this.covers.has(q)||!this.crops.has(q)&&S.some(j=>y[j.index]<2026&&j.covers.includes(q))),V=await Promise.all(_.map(q=>C(`city3d-cover-${q}.webp`,s)));for(let[q,j]of _.entries()){s.throwIfAborted();let Y=await createImageBitmap(new Blob([V[q]],{type:"image/webp"})).catch(()=>{let $=`city3d-cover-${j}.webp`;throw new jt("WEBP_DECODE","image",{asset:$,expectedVersion:p.assets[$].slice(0,16),bytes:V[q].byteLength})});k.set(j,Y),wt(Y.width===this.world.meta.paint[0]&&Y.height===this.world.meta.paint[1])}return s.throwIfAborted(),T&&(this.finishes=T.finish(F),T=void 0),this.stage(S,k,v),S}finally{T?.dispose();for(let M of k.values())M.close()}}stage(e,s,m){let g=this.gl;try{this.finishes&&!this.streetPrograms&&(this.streetPrograms=vc(g,Eo,m,{header:ye,lens:Se,skyVertex:Ra,shadowLight:Pr,depthFragment:za})),this.finishes&&!this.trees&&(this.trees=new Kr(g,Eo,m,{header:ye,lens:Se,air:An,shadowLight:Pr}));for(let[v,k]of s)this.covers.has(v)||this.covers.set(v,Sr(g,k)),e.some(T=>y[T.index]<2026&&T.covers.includes(v))&&this.crops.set(v,x0(k,this.world.meta,bs));for(let v of e){if(this.lands.has(v.surface)||this.lands.set(v.surface,_l(g,this.world.meta,v.surface)),this.gardens.has(v.gardenKey)||this.gardens.set(v.gardenKey,Gl(g,v.park?.plan??this.world.plan,v.plots)),this.layers.has(v))continue;let k={centre:[0,0,0],span:0};this.layers.set(v,k),v.december&&(k.december=new As(g,v.december,{Pipeline:Eo,header:ye,lens:Se,air:An,paint:Sr,winterModels:wa})),y[v.index]<2026&&(k.street=X0(g,this.streetPrograms,this.world,v,y[v.index],Z)),k.poses=Dl(g,v.positions,v.index),k.shadows=new Ta(g,1536,!0)}this.check()}catch(v){throw this.release(this.epochs),v}this.epochs=e,this.lastFrame=void 0,this.lists.clear(),this.release(e)}release(e){e.some(s=>y[s.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[s,m]of this.layers)e.includes(s)||(m.december?.dispose(),m.poses&&this.gl.deleteTexture(m.poses),m.grass?.dispose(),m.street?.dispose(),m.shadows?.dispose(),this.layers.delete(s));for(let[s,m]of this.lands)e.some(g=>g.surface===s)||(this.gl.deleteTexture(m),this.lands.delete(s));for(let[s,m]of this.gardens)e.some(g=>g.gardenKey===s)||(this.gl.deleteTexture(m),this.gardens.delete(s));for(let s of this.crops.keys())e.some(m=>y[m.index]<2026&&m.covers.includes(s))||this.crops.delete(s);for(let[s,m]of this.covers)e.some(g=>g.covers.includes(s))||(this.gl.deleteTexture(m),this.covers.delete(s))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let e=this.gl,s=performance.now()-this.submitted;return e.clientWaitSync(this.fence,0,0)===e.TIMEOUT_EXPIRED?(s>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&s<33&&++this.fastFrames>=16&&(this.slow=!1),e.deleteSync(this.fence),this.fence=null,!1)}shadow(e,s,m,g,v){let k=this.gl,T=te(g)?142:g.mode==="fly"?d(g.distance*3,142,3200):d(g.distance*.78,72,3200),M=te(g)?52:g.mode==="fly"?T/3:0,S=m.forward[0]*M,F=m.forward[1]*M,E=[g.x+S,g.y+F,17];s.span>0&&(Math.abs(T-s.span)<T*.16&&Math.hypot(s.centre[0]-E[0],s.centre[1]-E[1])<T*.15||v)||(s.centre=E,s.span=T,k.bindFramebuffer(k.FRAMEBUFFER,s.shadows.buffer),k.disable(k.SCISSOR_TEST),k.viewport(0,0,s.shadows.size,s.shadows.size),k.clear(k.DEPTH_BUFFER_BIT),this.base.depths.use(m,E,T),this.base.depths.sampler("poses",0,s.poses),this.houses.draw(this.houses.list(e,m,s.shadows.size,{span:T,pivot:E})),e.forest&&this.trees.draw(e.forest,m,s,Fr,{shadow:!0}),s.street?.draw(m,s,!0))}render(e,s,m,g,v=!1,k){let T=this.gl,M=this.layers.get(e),S=this.lands.get(e.surface),F=this.covers.get(e.covers[0]),E=this.covers.get(e.covers[1]);wt(M&&S&&F&&E);let{centre:_,span:V}=M,q=v?this.base.movement:this.base.still,{sky:j}=q,Y=!g&&y[e.index]<2026,{land:$,objects:st}=Y?this.finishes:q,W=Q=>{Q.use(s,_,V),T.uniform1i(Q.at("december"),+!!M.december),Q.sampler("lamps",5,M.december?.map??F),Q.sampler("streets",6,M.december?.roads??F),M.december&&Q!==j&&(T.uniform4fv(Q.at("cinemaAxis"),M.december.cinemaAxis),T.uniform4fv(Q.at("merchantAxis"),M.december.merchantAxis),T.uniform4fv(Q.at("walkExtents"),M.december.walkExtents),T.uniform4fv(Q.at("musicAxis"),M.december.musicAxis),T.uniform4fv(Q.at("laneAxis"),M.december.laneAxis),T.uniform2fv(Q.at("laneExtent"),M.december.laneExtent),T.uniform2fv(Q.at("globes[0]"),M.december.globes),T.uniform2fv(Q.at("musicExtent"),M.december.musicExtent))};W($),Y&&(M.street.prepare(s,m.night),this.finishes.bind($,v),M.street.bind($,!0),T.uniform3fv($.at("pavingRGB"),this.world.plan.surfaces.paving.map(Q=>Q/255))),$.sampler("elevation",0,S),$.sampler("firstCover",1,F),$.sampler("secondCover",2,E),$.sampler("shade",3,M.shadows.depth),$.sampler("gardenCover",4,this.gardens.get(e.gardenKey)),T.uniform4fv($.at("gardenBounds"),Da),T.uniform1i($.at("picking"),Number(g)),T.uniform3f($.at("grid"),...this.world.meta.origin,this.world.meta.cell),T.uniform1f($.at("blend"),e.blend),this.terrain.draw(),W(st),Y&&(this.finishes.bind(st,v),M.street.bind(st)),st.sampler("poses",0,M.poses),st.sampler("shade",3,M.shadows.depth),T.uniform1i(st.at("picking"),Number(g)),T.uniform1i(st.at("selected"),pt(m.selected,e.index)??0),!g&&!this.lists.has(e)&&this.lists.set(e,this.houses.list(e,s,this.canvas.height,void 0,v));let tt=this.lists.get(e);if(wt(tt),this.houses.draw(tt),e.forest){let Q=this.trees.draw(e.forest,s,M,Fr,{picking:g,pixel:k,moving:v,selected:pt(m.selected,e.index)??0});!g&&Q&&!this.slow&&(this.windy=!0)}if(!g){let Q=y[e.index];if(Q<2026){M.street.draw(s,M);let[it,ct,Tt]=s.eye,[xt,ee,qt,X]=bs;if(it>xt-42&&it<xt+qt+42&&ct>ee-42&&ct<ee+X+42&&Tt-e.surface.level(it,ct)<52){if(!M.grass){M.street.square&&T.flush();let ht=w0(this.world,e,Q,Z,this.crops,bs,M.street.habitat),gt=T0(Eo,T,ye,Se,Pr+Po);try{M.grass=new ms(T,gt,Sr,ht,this.world.meta,e.surface)}catch(Et){throw T.deleteProgram(gt.program),Et}}M.grass.draw(s,M)&&(this.windy=!0)}}W(Y&&m.night?this.streetPrograms.sky:j),T.bindVertexArray(null),T.drawArrays(T.TRIANGLES,0,3),M.street?.glow(s,M)}M.december?.draw(s,g,Fr,v)}surface(){let e=this.epochs[0].surface,s=this.epochs[1]?.surface;return s&&s!==e?{...e,level:(m,g)=>Math.max(e.level(m,g),s.level(m,g))}:e}frame(e){let s=this.canvas,m=s.clientWidth/Math.max(s.clientHeight,1)/(e.layout==="side"?2:1);return Er(e.view,this.surface(),m)}draw(e,s=!1,m){this.checkID!==null&&this.check(),clearTimeout(this.windTimer),this.windy=!1;let{canvas:g,gl:v}=this,k=g.clientWidth,T=g.clientHeight;if(!k||!T||!this.epochs.length)return;let M=Math.min(window.devicePixelRatio,2,Math.sqrt((s?this.slow?154e3:295e3:235e4)/(k*T))),S=Math.max(2,Math.round(k*M)),F=Math.max(2,Math.round(T*M));(g.width!==S||g.height!==F)&&(g.width=S,g.height=F),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let E=this.frame(e),{view:_}=e;this.terrain.arrange(this.world.meta,E,_.x,_.y,te(_)?0:_.distance,s);for(let[V,q]of this.epochs.entries()){let j=Xs(S,e.layout,e.split,V);if(j.start===j.end)continue;let Y=this.layers.get(q);wt(Y),this.shadow(q,Y,E,_,s),v.bindFramebuffer(v.FRAMEBUFFER,null),v.enable(v.SCISSOR_TEST),v.scissor(j.start,0,j.end-j.start,F),v.viewport(j.left,0,j.width,F),v.clear(v.DEPTH_BUFFER_BIT),this.render(q,E,e,!1,s)}v.disable(v.SCISSOR_TEST),!s&&!m&&this.check(),this.lastFrame={frame:E,moving:s,display:{...e,view:{...e.view}}},this.houses.schedule(s),this.fence&&v.deleteSync(this.fence),this.submitted=performance.now(),this.fence=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0),v.flush(),m&&this.checkAfterStop(m),this.windy&&!s&&this.epochs.every(V=>y[V.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Ie,80))}pick(e,s){if(!this.lastFrame)return;let{display:m,frame:g}=this.lastFrame,{canvas:v,gl:k}=this,T=d(Math.floor(e*v.width),0,v.width-1),M=d(Math.floor((1-s)*v.height),0,v.height-1),S=T<Xs(v.width,m.layout,m.split,0).end?0:1,F=Xs(v.width,m.layout,m.split,S);k.bindFramebuffer(k.FRAMEBUFFER,this.sample.buffer),k.viewport(F.left-T,-M,F.width,v.height),k.clear(k.COLOR_BUFFER_BIT|k.DEPTH_BUFFER_BIT);let E=this.epochs[S];this.render(E,g,m,!0,!1,[T,M]);let _=new Uint8Array(4);k.readPixels(0,0,1,1,k.RGBA,k.UNSIGNED_BYTE,_),k.bindFramebuffer(k.FRAMEBUFFER,null),this.check();let V=_[0]+_[1]*256+_[2]*65536,q=m.layout==="one"?m.active:S===0?"a":"b";return{row:E.park?.publicId(V)??V,index:E.index,side:q}}dispose(){this.checkID!==null&&cancelAnimationFrame(this.checkID),this.checkID=null,this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]),this.base.dispose(),this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},Oe=24,La=(e,s)=>Math.floor(e/Oe)+1024*Math.floor(s/Oe),ie=.34,ja=9;function zr(e,s,m,g,v=ie){let k=m-e,T=g-s,M=Math.min(1,Math.max(0,-(e*k+s*T)/Math.max(1e-6,k*k+T*T))),S=e+M*k,F=s+M*T;return S*S+F*F<v*v}function Xl(e,s,m,g,v,k){if(e.addition?.walls.some(j=>le(j,g+s[m],v+s[m+1],!0)>-ie))return!0;if(e.walls){let j=g+s[m],Y=v+s[m+1];return e.walls.some($=>le($,j,Y,!0)>-ie)}let T=Math.cos(s[m+3]),M=Math.sin(s[m+3]),S=g*T+v*M,F=v*T-g*M,E=s[m+4],_=s[m+5],V=s[m+6],q=e.data;for(let j=0;j<q.length;j+=12){let Y=q[j]*E-S,$=q[j+4]*E-S,st=q[j+8]*E-S;if(Math.max(Y,$,st)<-ie||Math.min(Y,$,st)>ie)continue;let W=q[j+1]*_-F,tt=q[j+5]*_-F,Q=q[j+9]*_-F;if(Math.max(W,tt,Q)<-ie||Math.min(W,tt,Q)>ie||Math.max(q[j+2],q[j+6],q[j+10])*V+S*s[m+7]<k+.22)continue;let it=Y*tt-$*W,ct=$*Q-st*tt,Tt=st*W-Y*Q;if(it>0&&ct>0&&Tt>0||it<0&&ct<0&&Tt<0||zr(Y,W,$,tt)||zr($,tt,st,Q)||zr(st,Q,Y,W))return!0}return!1}var qa=class{constructor(e,s,m,g=!1){this.world=e,this.epoch=s;for(let T of s.december?.barriers??m??[]){let[M,S,F,E,_]=T,V=ie+_;for(let q=Math.floor((Math.min(S,E)-V)/Oe);q<=Math.floor((Math.max(S,E)+V)/Oe);q++)for(let j=Math.floor((Math.min(M,F)-V)/Oe);j<=Math.floor((Math.max(M,F)+V)/Oe);j++){let Y=1024*q+j;this.fences.has(Y)||this.fences.set(Y,[]),this.fences.get(Y).push(T)}}let v=s.positions,k=y[s.index];for(let T=1;T<=(s.park?.count??e.meta.count);T++){let M=T*16;if(k<v[M+11]||k>=v[M+15])continue;let S=Z(s.park?.publicId(T)??T);if(S[6]==="navigation"||S[0]==="reed"||(g?Me.has(S[0]):s.forest?.omitted.has(T))||S[0]==="volga-stone"&&s.summer?.has(S[0]))continue;let F=s.summer?.get(S[0])??e.forms.get(S[0]);if(!F)continue;let E=this.tree(S)?Math.max(ja,ie+.23*v[M+4]):F.radius*Math.max(v[M+4],v[M+5])+ie,_=v[M],V=v[M+1];for(let q=Math.floor((V-E)/Oe);q<=Math.floor((V+E)/Oe);q++)for(let j=Math.floor((_-E)/Oe);j<=Math.floor((_+E)/Oe);j++){let Y=1024*q+j,$=this.occupants.get(Y)??[];$.push(T),this.occupants.set(Y,$)}}}world;epoch;occupants=new Map;fences=new Map;tree(e){if(["garden-lime","orchard-apple","garden-spruce"].includes(e[0]))return!0;let s=e[6];return s==="tree"||s==="garden"||s==="grove"||s==="avenue"}free(e,s,m,g="highest"){let v=this.epoch.surface,k=v.level(e,s),T=this.epoch.summer?.has("volga-stone")?xi(e,s,k,ie,1.86,g):"ground",M=T==="deck"?Dt.top:k;if(M<=.18||T==="wall"||v.source&&M<.6&&!Wl(v,e,s))return!1;for(let[F,E,_,V,q]of this.fences.get(La(e,s))??[])if(zr(F-e,E-s,_-e,V-s,ie+q))return!1;let S=this.epoch.positions;for(let F of this.occupants.get(La(e,s))??[]){let E=F*16,_=Z(this.epoch.park?.publicId(F)??F),V=e-S[E],q=s-S[E+1];if(this.tree(_)){if(V*V+q*q<Math.max(m,ie+.23*S[E+4])**2)return!1;continue}let j=this.epoch.summer?.get(_[0])??this.world.forms.get(_[0]);if(j&&Xl(j,S,E,V,q,M-S[E+2]))return!1}return!0}};function Wl(e,s,m){for(let g=0;g<12;g++){let v=g*Math.PI/6,k=ie/Math.cos(Math.PI/12);if(e.level(s+Math.cos(v)*k,m+Math.sin(v)*k)<=.045)return!1}return!0}var Yl=class{constructor(e,s,m){this.epochs=s,this.obstacles=Array.from(new Set(s),g=>new qa(e,g,m.get(g)?.street?.barriers))}epochs;obstacles;walkable(e,s,m=0,g="highest"){return this.obstacles.every(v=>v.free(e,s,m,g))}tier(e,s,m="highest"){for(let g of this.epochs)if(g.summer?.has("volga-stone"))return xi(e,s,g.surface.level(e,s),ie,1.86,m);return"ground"}floor(e,s,m,g){return g==="deck"&&e.summer?.has("volga-stone")?Dt.top:e.surface.level(s,m)}arrive(e){if(e.tier=void 0,this.walkable(e.x,e.y))return e.tier=this.tier(e.x,e.y),e.tilt=-6,!0;let s=d(e.distance*.4,18,78);for(let m of[Math.min(ja,s*.12),0])for(let g of[1,.68,1.35,.4]){let v=s*g;for(let k of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let T={...e,heading:e.heading+k};if(Ao(T,0,-v),!this.walkable(T.x,T.y,m))continue;let M={...T},S=0;for(;S<v*.54&&(Ao(M,0,1.5),!!this.walkable(M.x,M.y,m));)S+=1.5;if(!(S<v*.54))return Object.assign(e,T,{tilt:v>45?-15:-10,tier:this.tier(T.x,T.y)}),!0}}return this.find(e)?(e.tilt=-4,!0):!1}find(e){if(this.walkable(e.x,e.y,0,e.tier))return e.tier=this.tier(e.x,e.y,e.tier),!0;for(let s=1;s<=180;s+=s<22?1:3){let m=Math.min(96,Math.ceil(s*5));for(let g=0;g<m;g++){let v={...e},k=g*Math.PI*2/m;if(Ao(v,s*Math.sin(k),-s*Math.cos(k)),this.walkable(v.x,v.y))return e.x=v.x,e.y=v.y,e.tier=this.tier(e.x,e.y),!0}}return!1}move(e,s,m){let g={...e};Ao(g,s,m);let v=Math.ceil(Math.hypot(s,m)/.22);if(!v)return;let k=(g.x-e.x)/v,T=(g.y-e.y)/v;e.tier??=this.tier(e.x,e.y);let M=(S,F)=>{let E=this.tier(S,F,e.tier);return E==="wall"||!this.walkable(S,F,0,e.tier)||this.epochs.some(_=>Math.abs(this.floor(_,e.x,e.y,e.tier)-this.floor(_,S,F,E))>.25)?!1:(e.x=S,e.y=F,e.tier=E,!0)};for(let S=0;S<v&&!(!M(e.x+k,e.y+T)&&!(k&&M(e.x+k,e.y))&&(!T||!M(e.x,e.y+T)));S++);}},de=n("city"),Ct=n("city-map"),Ca=["one","side","curtain"],pe,zt,Fe,dt={view:{...yn},layout:"one",split:50,selected:0,active:"b"},Ws,Pe,io=0,Ir=0,Ba=0,En=0,Ys=0,Na=0,_r=!1,Rn=!1,Sn=!1,Dr=!1,Xt=!1,Fn,Pn=0;function ve(e="",s,m=!1,g=!1){clearTimeout(Na);let v=n("city-status");v.hidden=!e,v.toggleAttribute("data-blocking",m),n("city-message").textContent=e;let k=i("city-retry");n("city-check").hidden=!s,k.textContent=g?"Обновить страницу":"Повторить",k.hidden=!s,k.onclick=s??null}function zn(){Dr?ve("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{Dr=!1,zt?.retry(),ve()}):ve()}function Yo(e){Pe||!Xt||(ve(e),Na=window.setTimeout(zn,2900))}function Kl(e){Dr=e,!Pe&&Xt&&zn()}function In(){_r=!1,clearTimeout(Ba);let e=i("city-play");e.replaceChildren(A("play")),b(e,"Запустить смену лет")}function Lr(){io=At[St],Rr(dt,io),document.querySelector("dialog[open]")||ko()}function Ua(e){e.set("mode","3d"),e.set("camera",Ar(dt.view));let{view:s}=dt;te(s)&&Fe?.tier(s.x,s.y)==="deck"?e.set("level",s.tier==="ground"?"lower":"upper"):e.delete("level"),dt.selected&&e.set("selected",String(dt.selected)),dt.layout!=="one"?e.set("view",dt.layout):e.delete("view"),dt.layout==="curtain"&&e.set("split",String(Math.round(dt.split*10)/10)),n("city-pins").hidden&&e.set("labels","0"),dt.night&&!i("city-night").hidden&&e.set("night","1")}function jr(){clearTimeout(Ir),Ir=0,Pe&&(Pe.abort(),Pe=void 0,de.setAttribute("aria-busy","false"),zn())}function ze(){In(),Xt&&(jr(),Fn(),Rr(dt,At[St]),io=At[St])}function Ks(){Xt=!1,Ws?.abort(),Ws=void 0,jr(),In(),Fn(),cancelAnimationFrame(En),En=0,clearTimeout(Ys),Rn=!1,Sn=!1,Fe=void 0,zt?.dispose(),zt=void 0,Ct.width=Ct.height=1;for(let e of["dates","renderer","view","selected"])delete Ct.dataset[e];n("city-pins").replaceChildren(),Dr=!1,ve()}function Zs(e){for(let s of de.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))s.inert=!e}function _n(e){let s=typeof e=="string"?new jt("RENDER","gpu",{},e):e,m=s.code==="HTTP_410",g=new URLSearchParams;Ua(g),Ks(),Zs(!1),de.setAttribute("aria-busy","false"),ve(t.fail(s),m?()=>location.reload():()=>{Br(g)},!0,m)}function Zl(){de.hidden||(Pn++,Ks(),r(),de.hidden=!0,delete u.dataset.city)}function Jl(){ze()}function Ie(){!Xt||En||document.hidden||(En=requestAnimationFrame(()=>{if(En=0,zt?.busy())return Ie();Va()}))}function Oa(){_n("Браузер прервал отрисовку карты. Повторите попытку.")}function Va(){if(!(!Xt||!zt||!pe||document.hidden))try{let e=!Rn&&zt.lastFrame&&te(dt.view)&&zt.epochs.some(g=>zt.layers.get(g)?.street?.square),s=Sn&&e,m=e&&!s&&zt.lastFrame.moving;Sn=!1,zt.draw(dt,Rn||s,m?Oa:void 0),s&&Ie(),Pl(dt,zt),Il(dt,pe,zt,Xa),Ct.dataset.renderer="WebGL2",Ct.dataset.dates||t.ready(y[At[St]]),Ct.dataset.gardens=zt.epochs.map(g=>g.gardens.join(" ")).join(","),Ct.dataset.dates=zt.epochs.map(g=>y[g.index]).join(","),Ct.dataset.view=Ar(dt.view),Ct.dataset.selected=String(dt.selected)}catch{Oa()}}function qr(){Xt&&(Sn=te(dt.view),Sn||(Fe=void 0),Rn=!0,Ie(),clearTimeout(Ys),Ys=window.setTimeout(()=>{Rn=!1,Ie(),document.querySelector("dialog[open]")||ko()},145))}function Js(e,s=!1){return!pe||!zt?!1:(Fe=new Yl(pe,zt.epochs,zt.layers),(s?Fe.arrive(dt.view):Fe.find(dt.view))?(dt.view.mode=e,xn(dt.view,pe.meta),!0):(Fe=void 0,!1))}function Ql(e){if(!Xt)return;let s=dt.view;if(Pe||zn(),e==="map"||s.mode===e)Fn(),Mn(s);else if(e==="fly")s.distance=te(s)?60:d(s.distance*.18,60,300),s.tilt=d(s.tilt,24,55),s.mode=e,Yo("Меняйте высоту стрелками справа или клавишами + и −.");else if(te(s))s.mode=e;else if(Js(e,!0))Yo("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Yo("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}Ct.focus({preventScroll:!0}),qr()}function t1(e){if(!e||!pe||!zt)return;let s=zt.epochs[dt.layout==="one"||St==="a"?0:1];e=pt(e,s.index)??e;let m=e*16,v=((s.summer?.get(Z(e)[0])??pe.forms.get(Z(e)[0]))?.radius??25)*Math.max(...s.positions.subarray(m+4,m+7)),k=Ct.clientWidth/Math.max(1,Ct.clientHeight)/(dt.layout==="side"?2:1);dt.view=xn({x:s.positions[m],y:s.positions[m+1],distance:d(v*3.25/Math.min(1,Math.max(.5,k)),55,1200),heading:-30,tilt:39,mode:"map"},pe.meta),Fe=void 0}function Cr(e={}){return{dates:{...At},layout:dt.layout,active:St,selected:dt.selected,...e}}function Dn(e){return Cr({dates:{...At,[St]:e}})}function e1(){if(_r){if(At[St]===x)return In();Ba=window.setTimeout(()=>{ao(Dn(At[St]+1))},725)}}function $a(e,s){return Qa(e?128:256,s)}function Ga({layout:e,dates:s,active:m}){return e==="one"?[s[m]]:[s.a,s.b]}async function ao(e,s){let m=zt;if(!m)return!1;jr();let g=new AbortController;Pe=g;let{dates:v}=e,k=Ga(e),T=m.epochs.length===k.length&&m.epochs.every((M,S)=>M.index===k[S]);de.setAttribute("aria-busy","true"),Xt&&!T&&ve(`Загружаем ${k.map(M=>y[M]).join(" и ")}…`);try{T||await m.prepare(k,g.signal,s)}catch(M){if(Pe!==g||zt!==m)return!1;g.abort(),Pe=void 0,In(),de.setAttribute("aria-busy","false");let S=yo(M,"DATA","fetch");if(!Xt)throw S;Lr();let F=S.code==="HTTP_410";return ve(t.fail(S,y[k[0]])+" Сохранён предыдущий вид.",F?()=>location.reload():()=>{ao(e)},!1,F),!1}if(Pe!==g||zt!==m)return!1;Pe=void 0;try{let M=!Xt;bn(y[v.a],y[v.b],e.active),dt={...dt,active:e.active,layout:e.layout,selected:e.selected},e.focus?t1(e.selected):T||(Fe=void 0);let S=!1;return te(dt.view)&&!Fe&&!Js(dt.view.mode)&&(Fn(),Mn(dt.view),S=!0),de.setAttribute("aria-busy","false"),Xt=!0,M&&(Zs(!0),t.stage("firstFrame")),zn(),Lr(),Va(),Xt?(Ct.dataset.renderer&&t.ready(y[At[St]]),S&&Yo("Берег изменился. Камера поднялась над городом."),e1(),!0):!1}catch{return _n("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Ln(e,s=!1){if(!Xt)return;In(),jr(),mn(),io=d(e,0,x),Rr(dt,io);let m=()=>{ao(Dn(io))};s?Ir=window.setTimeout(m,90):m()}function Ha(e){ze(),bn(y[At.a],y[At.b],e),dt.active=e,Lr()}function Xa(e,s,m){!zt||!Xt||(Ha(m),e>=un&&e<=un+wa.length&&y[s]===2026?(i("city-places").click(),e===un?(Hs(),n("winter-notes").open=!0,n("winter-notes").scrollIntoView({block:"start"})):(Hs(xa[e-un-1][0]),n("winter-selection").querySelector("button").focus({preventScroll:!0}))):e>0&&pe&&e<=pe.meta.count?pn(e,s):(dt.selected=0,ko(),Ie(),Yo("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function o1(e,s){if(!(!zt||!Xt))try{let m=zt.pick(e,s);m&&Xa(m.row,m.index,m.side)}catch{_n("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Br(e){let s=p.city;if(!s)return!1;let m=++Pn;de.hidden||Ks(),u.dataset.city="true",de.hidden=!1,de.setAttribute("aria-busy","true");let g=Ca.find(_=>_===e.get("view"))??(e.has("compare")&&!e.has("mode")?"side":"one"),v=Number(e.get("split")??50),k=Number.isFinite(v)?d(v,0,100):50;dt={layout:g,active:St,split:k,night:e.get("night")==="1",selected:0,view:Us(e.get("camera"),s,Ns(Ct.clientWidth,Ct.clientHeight))},te(dt.view)&&e.get("level")==="lower"&&(dt.view.tier="ground");let T=e.get("winter");y[At[St]]===2026&&!e.has("camera")&&Object.hasOwn(p.december,T)&&(dt.view=Gs(T,g));let M=e.get("labels")!=="0";l(i("city-names"),M),n("city-pins").hidden=!M,n("city-seam").hidden=!0,n("city-stick").hidden=!0,Rr(dt,At[St]),Zs(!1),r({save:Ua,stop:ze,choose:Ln,inspect:(_,V)=>ao({...Dn(V),selected:_})}),ve("Открываем 3D-карту Ярославля…",void 0,!0);let S=new AbortController;Ws=S,t.begin(y[At[St]]);let F="capabilities",E;try{let _=Ct.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!_)throw new jt("WEBGL2",F);if(_.getParameter(_.MAX_TEXTURE_SIZE)<Math.max(...s.paint))throw new jt("TEXTURE_LIMIT",F,{},"Для карты нужны текстуры "+s.paint.join(" × ")+". Попробуйте другое устройство.");o0(!1),F="gpu",E=$l(_),F="fetch",t.stage(F);let V=performance.now(),q=0,j=0,Y=ct=>{q+=ct;let Tt=Math.floor(q/1e6);m!==Pn||S.signal.aborted||Tt<=j||performance.now()-V<3500||(j=Tt,ve(`Загружаем 3D-карту… Получено ${Tt} МБ`,void 0,!0))},$=Ga(Cr()).some(ct=>y[ct]<2026),st=$&&matchMedia("(pointer: coarse)").matches,[W,tt]=await Promise.all([pe??Al.load(S.signal,Y),!pe&&$?$a(st,S.signal):void 0]);if(S.signal.aborted||m!==Pn)return!1;pe=W,F="gpu",t.stage(F),E.verify(),zt=new Hl(Ct,_,W,E,Ie,Kl),E=void 0;let Q=Number(e.get("focus")??e.get("selected")),it=Number.isSafeInteger(Q)&&Q>0&&Q<=s.count?Q:0;return await ao(Cr({selected:it,focus:e.has("focus")}),tt&&{compact:st,pixels:tt})}catch(_){return m===Pn&&!S.signal.aborted&&(S.abort(),_n(yo(_,F==="gpu"?"RENDER":"DATA",F))),!1}finally{E?.dispose()}}function n1(e,s){if(o){ze(),ao({...Dn(s),selected:e,focus:!0});return}let m={...At,[St]:s};bn(y[m.a],y[m.b],St),Br(new URLSearchParams({focus:String(e)}))}function r1(){if(!p.city)return;i("city-guide").onclick=()=>Wo("city-help"),i("city-search").onclick=()=>ha(),i("city-dates").onclick=ia,i("city-prev").onclick=()=>Ln(io-1),i("city-next").onclick=()=>Ln(io+1),i("city-night").onclick=()=>{Xt&&(ze(),dt.night=!dt.night,Lr(),Ie(),dt.night&&Yo("Ночной вид условный. Фонари показаны на отдельных участках центра."))},i("city-names").onclick=()=>{let s=n("city-pins");s.hidden=!s.hidden,l(i("city-names"),!s.hidden),ko(),Ie()};for(let s of["a","b"])i(`city-${s}`).onclick=()=>{dt.layout==="one"?ia():Ha(s)};for(let s of Ca)i(`city-${s}`).onclick=()=>{ze(),ao(Cr({layout:s}))};let e=a("city-year");e.oninput=()=>Ln(e.valueAsNumber,!0),e.onchange=()=>{Ir&&Ln(e.valueAsNumber)},i("city-play").onclick=()=>{if(_r)return ze();ze(),_r=!0;let s=i("city-play");s.replaceChildren(A("pause")),b(s,"Приостановить смену лет"),ao(Dn(At[St]===x?0:At[St]+1))},Fl((s,m=!1)=>{dt.view=s,dt.selected=0,m&&!Js("walk")&&Mn(dt.view),qr()},s=>{dt.split=s,qr()}),Fn=El(Ct,{current:()=>zt&&Xt?{renderer:zt,display:dt,streets:Fe}:void 0,move:qr,travel:Ql,exit:Jl,pick:o1}),Ct.addEventListener("webglcontextlost",s=>{s.preventDefault(),de.hidden||_n(new jt("CONTEXT_LOST","gpu"))}),Ct.addEventListener("webglcontextrestored",()=>{!de.hidden&&!Xt&&ve("Графика восстановлена. Сейчас можно открыть карту снова.",()=>{Br(new URLSearchParams(location.hash.slice(1)))},!0)}),window.addEventListener("resize",Ie),document.addEventListener("visibilitychange",()=>{o&&(document.hidden?ze():Ie())})}function s1(){let e=n("download");e.download="yaroslavl-centre.json.gz",e.href=L("centre.json.gz"),z(n("bibliography"),Object.keys(p.sources));for(let s of document.querySelectorAll("dialog")){let m=s.querySelector(".close");m&&(m.onclick=()=>s.close()),s.addEventListener("click",g=>{if(g.target!==s)return;let v=s.getBoundingClientRect();(g.clientX<v.left||g.clientX>v.right||g.clientY<v.top||g.clientY>v.bottom)&&s.close()})}}var Qs=0,Wa=Promise.resolve();async function Ya(e){let s=++Qs;o?.stop(),mn();let m=document.querySelectorAll("dialog[open]");if(m.length&&(Wa=Promise.all(Array.from(m,_=>new Promise(V=>{_.addEventListener("close",()=>V(),{once:!0}),_.close()})))),await Wa,s!==Qs)return;let g=new URLSearchParams(e);Zl();let[v,k]=(g.get("compare")??"1010,2026").split(",").map(Number);bn(v,k,g.get("active")==="a"?"a":"b");let T=g.get("garden"),M=Number(g.get("year"));if(!g.has("year")&&Object.hasOwn(p.december,g.get("winter"))&&(M=2026),T&&Object.hasOwn(p.landscape,T)){let[_,V]=p.landscape[T];(!y.includes(M)||M<_||M>=V)&&(M=y.find(q=>_<=q&&q<V)),g.set("camera",p.gardenFocus[T].camera.join(","))}y.includes(M)&&bn(St==="a"?M:y[At.a],St==="b"?M:y[At.b],St);let S=Br(g);if(e==="roadmap"){Wo("city-help");let _=n("roadmap");return _.open=!0,_.querySelector("summary").focus(),_.scrollIntoView(),S}if(!await S||s!==Qs)return;let F=g.get("object")??e,E=Object.hasOwn(p.sites,F)?p.sites[F].row:Number(F);Object.hasOwn(p.essays,F)?await ta(F):Number.isInteger(E)&&E>0&&E<=p.city.count&&await pn(E,y.includes(M)?R(M):At[St],!y.includes(M))}function i1(){ul(),vl(),hl(n1),r1(),s1(),window.addEventListener("hashchange",e=>{Ya(new URL(e.newURL).hash.slice(1))}),Ya(location.hash.slice(1))}i1()})();})();
