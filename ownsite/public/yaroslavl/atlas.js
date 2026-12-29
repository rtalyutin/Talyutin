"use strict";(()=>{var $r=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function Je(e,o){let r=Math.imul(e+141,374761393)^Math.imul(o+735,668265263);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}var qn=(e,o,r)=>e+(o-e)*r,Vr=e=>e-Math.floor(e),r1=e=>Math.max(0,Math.min(1,e));function fo(e){let o=r1(e);return o*o*(3-2*o)}function ze(e,o,r,n=r){let i=e*r,a=o*n,l=Math.floor(i),f=Math.floor(a),u=l&r-1,d=f&n-1,h=l+1&r-1,c=f+1&n-1,b=fo(i-l),m=fo(a-f);return qn(qn(Je(u,d),Je(h,d),b),qn(Je(u,c),Je(h,c),b),m)-.5}var s1=Math.PI*2;function i1(e,o,r){let n=ze(o,r,4),i=ze(o,r,32),a=ze(o,r,128),l=ze(o,r,256),f=Math.max(0,-a-.17)*3,u=.13*a+.12*l-.15*f,d=1+u+.1*i,h=7e-4*a+6e-4*l,c;if(e==="brick"||e==="paving"){let b=e==="paving",m=b?18:16,y=b?12:8,x=r*m+(b?.11:.026)*i,w=Math.floor(x),A=(w+m)%m,I=o*y+A%2*.5+(b?.47:.09)*Je(A,0)+(b?.12:.025)*i,z=Je((Math.floor(I)+y)%y,A),R=Math.abs(Vr(I)-.5),P=Math.abs(Vr(x)-.5),D=Math.min((.5-R)*(b?1.5:3.1),.5-P)-.054*f,L=fo((D-.014)/(b?.15:.083)),U=(.5-R*R-P*P)*L;h+=(b?.011:.0045)*L+(b?.014:.002)*U+.0017*i,d*=qn(b?.61:1.26,.98+.32*(z-.5)+.1*n,L),c=qn(.94,b?.59:.77,L)+.13*a}else if(e==="timber"){let b=Math.floor(r*8),m=Vr(r*8),y=Vr(o+Je(b,8))-.5,x=m-.26-.48*Je(b,2),w=Math.exp(-y*y*790-x*x*29),A=ze(o,r,4,16)+w*x*2.7,I=r+.012*A,z=ze(o,I,8,128),R=Math.sin(s1*(I*64+.46*ze(o,I,4,32))),P=fo((ze(o,I,8,256)-.25)*6),D=fo(Math.min(m,1-m)*12);h+=.004*D+.009*Math.sin(Math.PI*m)+.0016*z-.001*P-.002*w,d=(.97+.25*(Je(b,3)-.5)+.24*z+.054*R-.26*P-.19*w+.4*u)*(.56+.44*D),c=.73+.1*z+.16*P}else if(e==="plaster"){let b=ze(o,r,8)+.53*i+.2*a,m=fo((-b-.31)*7);h+=.0013*i+.002*n-.0013*m,d=1+.63*u+.08*b+.065*n-.105*m,c=.82+.08*i+.09*m}else if(e==="stone"){let b=ze(o+.043*i,r+.04*n,8,16),m=fo((.048-Math.abs(b+.12))*20);h+=.0023*i+.002*b-.0013*f,d+=.21*b+.12*n-.08*m-.09*f,c=.72+.21*i+.14*f}else{let b=ze(o,r,64),m=fo((b+.27*a-.17)*5);h+=.006*i+.002*b+.005*m,d+=.25*i+.25*n+.21*b+.14*m-.11*f,c=.91-.24*m+.07*i}return[d,h,c]}async function Qa(e,o){let r=performance.now(),n=e*e,i=new Uint8ClampedArray(n*$r.length*4),a=new Float32Array(n);for(let[l,[f,u,d]]of $r.entries()){let h=l*n;for(let c=0;c<n;c++){(c&2047)===0&&(o?.throwIfAborted(),performance.now()-r>6&&(await(globalThis.scheduler?.yield?.()??new Promise(x=>setTimeout(x,0))),r=performance.now()));let[b,m,y]=i1(f,(c%e+.5)/e,(Math.floor(c/e)+.5)/e);a[c]=m,i[4*(h+c)]=b*127.5,i[4*(h+c)+3]=y*255}for(let c=0;c<n;c++){let b=c%e,m=a[b+1===e?c+1-e:c+1]-a[b?c-1:c+e-1],y=a[(c+e)%n]-a[(c+n-e)%n];i[4*(h+c)+1]=128+m*e*63.5/u,i[4*(h+c)+2]=128+y*e*63.5/d}}return new Uint8Array(i.buffer)}function a1(e,o,r,n){let i=r?128:256,a=e.TEXTURE_2D_ARRAY;e.activeTexture(e.TEXTURE7),e.bindTexture(a,o),e.texImage3D(a,0,e.RGBA8,i,i,$r.length,0,e.RGBA,e.UNSIGNED_BYTE,n),e.generateMipmap(a),e.texParameteri(a,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(a,e.TEXTURE_MAG_FILTER,e.LINEAR);let l=e.getExtension("EXT_texture_filter_anisotropic");l&&!r&&e.texParameterf(a,l.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,e.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}function c1(e){function o(r){return Object.entries(e).filter(([,i])=>i===r).map(([i])=>"rgb=="+Number.parseInt(i.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${o("plaster")}))return 2;
 if(k==0&&(${o("stone")}))return 3;
 return -1;
}`}var ni=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${$r.map(([,e,o])=>"vec2("+e+","+o+")").join(",")});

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
`;function tc(e,o,r,n,i){let{objectVertex:a,objectFragment:l,landVertex:f,landFragment:u}=r,d=A=>A.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),h=d(a).replace("// HISTORICAL_CLASSIFIER",c1(n)),c=[],b,m,y;function x(){y&&e.deleteTexture(y);for(let A of c)e.deleteProgram(A.program)}try{b=new o(e,h,d(l),c),m=new o(e,f,d(u),c),e.flush()}catch(A){throw x(),A}function w(A,I){e.uniform1i(A.at("moving"),Number(I)),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D_ARRAY,y),e.uniform1i(A.at("finishes"),7),e.uniform1f(A.at("detailRange"),i?45:100)}return{finish(A){for(let I of c)I.verify();if(y=e.createTexture(),!y)throw new Error("Material texture unavailable");return a1(e,y,i,A),{objects:b,land:m,bind:w,dispose:x}},dispose:x}}var jn={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};var et={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var ec=[719,-282],oc=14,ho=[ec[0]-Math.sqrt(et["T16.02"]**2-oc**2),ec[1]-oc],nc=et["T16.05"],ri=[694,-309];function Ie(e,o){let r=e(...o);if(r===null||!Number.isFinite(r)||r<=0)throw new Error("Нет опоры для объекта 1911 года.");return r}var Cn={east:756.16,north:-316.54,angle:1.007404088974};function Xt(e,o){let{east:r,north:n,angle:i}=Cn;return[r+e*Math.cos(i)-o*Math.sin(i),n+e*Math.sin(i)+o*Math.cos(i)]}var Gr=Xt(10.24,14.87);var Ge={from:1911,to:1912},po=e=>Ge.from<=e&&e<Ge.to;var h1={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},rc={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},Bn={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},u1={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},sc={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},d1={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},uo={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},p1={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function $t(e,o,r,n,i=0){return{id:e,cover:o,...Ge,...r,priority:p1[o],points:n,width:i}}var Un=$t("sobornaya","square",h1,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),si=[Un,$t("west-yard","court",rc,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),$t("school-yard","court",rc,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),$t("volga","bank",sc,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),$t("kotorosl","bank",sc,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),$t("orchard","turf",Bn,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),$t("north-verge","turf",Bn,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),$t("west-verge","turf",Bn,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),$t("carriage-verge","worn",u1,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),$t("belfry-verge","turf",Bn,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),$t("lime-verge","turf",Bn,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),$t("through","foot",uo,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),$t("cathedral","foot",uo,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],et["T18.02"]),$t("carriage","cart",d1,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],et["T18.03"]),$t("crossing","sand",uo,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),$t("close","foot",uo,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),$t("school","sand",uo,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),$t("south","foot",uo,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),$t("bypass","foot",uo,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),$t("riverside","foot",uo,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],ic=et["T17.01"]*et["T17.02"],ac=Math.atan2(-18.8,35.5),m1={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},cc={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},ii=.16*.73,lc=et["T14.07"]/2+ii,ai=[{id:"chain-road",...Ge,...m1,a:[676.5-ic*Math.cos(ac),-281.66-ic*Math.sin(ac)],b:[676.5,-281.66],spans:et["T17.01"],linked:!0},{id:"portico-south",...Ge,...cc,a:[732.98,-322.05],b:Xt(-lc,16.65),spans:6,linked:!1},{id:"portico-north",...Ge,...cc,a:Xt(lc,16.65),b:[749.48,-295.8],spans:5,linked:!1}],ci={id:"pendant",...Ge,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},Hr={id:"west-door",...Ge,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},fc=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],hc=[...new Set([...si,...ai,ci,Hr].flatMap(e=>e.sources))];var tn={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},b1=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],g1=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function li(e,o,r){let n=[],i=[],a={routes:n,posts:i};if(e>=1930)return a;function l(f,u,d,h,c=0){n.push({key:f,material:tn[u],width:d,points:h,taper:c})}for(let f of o)if(!(!g1.has(f)||po(e)&&["green-garden","green-fountain","green-lyceum"].includes(f)))for(let[u,d,h]of r.gardens[f].ways)f==="green-ilyinsky"&&h!==r.gardens[f].ways[0][2]||l(f,f==="green-ruins"?"works":u,d,h);if(e>=1900&&(l("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),e>=1902&&l("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),e>=1905&&e<1918&&l("volga","promenade",6.8,[[374.7,480],[354,531]],3),e>=1902&&o.includes("green-lyceum")){for(let{id:f,cover:u,width:d,points:h,taper:c}of jn.ways)l(f,u,d,h,c);i.push([...jn.lamp,"lantern"]),po(e)&&i.push([...Gr,"lantern"])}return e>=1909&&e<1918&&(i.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),e>=1910&&i.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),a}var _e=64,ne=2,ge=_e*ne+2,Qo=ge*ge*4,uc=(e,o)=>e+16+(o+16)*32,y1=e=>Math.min(1,Math.max(0,e)),fi=(e,o)=>4*(1+e+ge*(1+o));function v1(e,o){let r=new Uint8Array(1024),n=1;function i(d,h){let c=Math.floor(d/_e),b=Math.floor(h/_e);if(Math.abs(c+.5)>=16||Math.abs(b+.5)>=16)throw new RangeError("street atlas bounds");let m=uc(c,b);r[m]||(r[m]=n++)}let a=[];for(let d of e){let{points:h,width:c}=d,b=0;for(let m=1;m<h.length;m++){let[y,x]=h[m-1],[w,A]=h[m],I=w-y,z=A-x,R=Math.hypot(I,z);if(!R)continue;a.push({route:d,x:y,y:x,dx:I/R,dy:z/R,start:b,length:R});let P=c/2+2,D=Math.ceil(R/8);for(let L=0;L<=D;L++){let U=y+I*L/D,V=x+z*L/D;for(let Z of[-P-4,P+4])for(let N of[-P-4,P+4])i(U+Z,V+N)}b+=R}d.length=b}for(let{x:d,y:h}of o)for(let c of[-18,18])for(let b of[-18,18])i(d+c,h+b);if(n>255)throw new RangeError("street atlas capacity");let l=new Uint8Array(n*Qo),f=[];for(let d=0;d<1024;d++){let h=r[d];if(!h)continue;let c=d%32,b=Math.floor(d/32);l[4*(c+b*ge)]=h,f.push({x:(c-16)*_e,y:(b-16)*_e,offset:h*Qo,blocks:new Uint8Array(ge*ge)})}function u(d,h){let c=Math.floor(d/_e),b=Math.floor(h/_e);if(c<-16||c>=16||b<-16||b>=16)return 0;let m=r[uc(c,b)];return m?m*Qo+fi(Math.floor(ne*(d-c*_e)),Math.floor(ne*(h-b*_e))):0}return{data:l,pages:f,segments:a,locate:u,count:n}}function x1({data:e,pages:o,segments:r}){for(let{x:n,y:i,dx:a,dy:l,length:f,start:u,route:d}of r){let{width:h,taper:c,material:b}=d,m=h*.5+1;for(let y of o){let x=n-y.x,w=i-y.y,A=Math.max(-1,Math.floor((x+Math.min(0,a*f)-m)*ne)),I=Math.max(-1,Math.floor((w+Math.min(0,l*f)-m)*ne)),z=Math.min(ge-2,Math.ceil((x+Math.max(0,a*f)+m)*ne)),R=Math.min(ge-2,Math.ceil((w+Math.max(0,l*f)+m)*ne));if(!(z<A||R<I))for(let P=I;P<=R;P++)for(let D=A;D<=z;D++){let L=(D+.5)/ne-x,U=(P+.5)/ne-w,V=Math.min(f,Math.max(0,L*a+U*l)),Z=Math.hypot(L-V*a,U-V*l);if(Z>=m)continue;let N=c?y1(Math.min(u+V,d.length-u-V)/c):1,G=y.offset+fi(D,P);N*(m-Z)<=e[G]*e[G+1]/7650||(e[G]=Math.round((m-Z)*30),e[G+1]=Math.round(N*255),e[G+2]=Math.max(0,Math.round((b===tn.promenade?4+l*L-a*U:Z)*28)),e[G+3]=b)}}}}function hi({data:e,bottom:o}){let r=1/0,n=-1/0,i=1/0,a=-1/0,l=Math.max(1,o+.65);for(let u=0;u<e.length;u+=4)e[u+2]>l||(r=Math.min(r,e[u]),n=Math.max(n,e[u]),i=Math.min(i,e[u+1]),a=Math.max(a,e[u+1]));if(r>n)return[];if(Math.max(n-r,a-i)<55||Math.min(n-r,a-i)<3)return[[r,i,n,a]];let f=[];for(let u=0;u<e.length;u+=12)Math.min(e[u+2],e[u+6],e[u+10])>l||f.push([Math.min(e[u],e[u+4],e[u+8]),Math.min(e[u+1],e[u+5],e[u+9]),Math.max(e[u],e[u+4],e[u+8]),Math.max(e[u+1],e[u+5],e[u+9])]);return f}function w1(e,o,r,n,i,a,l,f,u){for(let[d,h,c,b]of f){let m=(d+c)*.5*a,y=(h+b)*.5*l,x=o-e.x+n*m-i*y,w=r-e.y+i*m+n*y,A=(c-d)*.5*a+.21,I=(b-h)*.5*l+.21,z=Math.abs(n)*A+Math.abs(i)*I,R=Math.abs(i)*A+Math.abs(n)*I,P=Math.max(-1,Math.floor((x-z)*ne)),D=Math.min(ge-2,Math.ceil((x+z)*ne)),L=Math.max(-1,Math.floor((w-R)*ne)),U=Math.min(ge-2,Math.ceil((w+R)*ne));if(!(D<P||U<L))for(let V=L;V<=U;V++)for(let Z=P;Z<=D;Z++){let N=(Z+.5)/ne-x,G=(V+.5)/ne-w;if(Math.abs(N*n+G*i)>A||Math.abs(G*n-N*i)>I)continue;let B=fi(Z,V)/4;e.blocks[B]=Math.max(e.blocks[B],u)}}}function M1({meta:e,forms:o},r,n,i,a,l){let f=r.positions,u=new Map;if(a.pages.length){for(let d=1;d<=e.count;d++){let h=d*16;if(n<f[h+11]||n>=f[h+15])continue;let c=f[h],b=f[h+1],m=i(d),y=m[0],x=o.get(y);if(!x||m[6]==="navigation"||y==="reed")continue;if(y==="park-light"&&c>=-300&&c<=-210&&b>=280&&b<=510){(n>=1909&&n<1918||n>=1924&&n<1930)&&l.push({x:c,y:b,z:f[h+2]+3.85*f[h+6],type:"existing",id:d});continue}let w=f[h+4],A=f[h+5],I=x.radius*Math.max(w,A)+1;if(!(c+I<-1024||c-I>1024||b+I<-1024||b-I>1024)){for(let z of a.pages)if(!(c+I<z.x||b+I<z.y||c-I>z.x+_e||b-I>z.y+_e)){if(!u.has(y)){let R=["tree","garden","grove","avenue"].includes(m[6])||["garden-lime","orchard-apple","garden-spruce"].includes(y);u.set(y,R?[[-.24,-.24,.24,.24]]:hi(x))}w1(z,c,b,Math.cos(f[h+3]),Math.sin(f[h+3]),w,A,u.get(y),x.top*f[h+6]>1.8?2:1)}}}for(let{offset:d,blocks:h}of a.pages)for(let c=0;c<h.length;c++)h[c]&&(a.data[d+4*c+1]=0)}}function T1(e,o){let r=[];for(let i of e.pages)r[i.offset/Qo]=i.blocks;function n(i,a){let l=e.locate(i,a);return l&&r[Math.floor(l/Qo)][l%Qo/4]===2}for(let i=0;i<o.length;i++){let a=o[i],l=32+i;a.row=l;for(let f=-1;f<=128;f++){let u=(f+.5)*Math.PI/64,d=Math.cos(u),h=Math.sin(u),c=.25;for(;c<16&&!n(a.x+c*d,a.y+c*h);)c+=.25;e.data[4*(f+1+l*ge)]=Math.round(c*255/16)}}}function dc(e,o,r,n,i){let{routes:a,posts:l}=li(r,o.gardens,e.plan),f=l.map(([y,x,w])=>({x:y,y:x,z:o.surface.level(y,x)+(w==="arc"?5.15:3.45),type:w}));i&&f.push(i);let u=v1(a,f);x1(u),M1(e,o,r,n,u,f),T1(u,f);let{data:d,count:h,locate:c}=u;function b(y,x){let w=c(y,x);if(!(!w||d[w]<=17||d[w+1]<=35)){if(d[w+3]!==tn.verge||l.some(([A,I])=>(A-y)**2+(I-x)**2<.32**2))return"sealed";if(d[w]>32&&d[w+1]>94)return"yard"}}let m=b1.filter(([y])=>a.some(x=>x.key===y));return{data:d,count:h,side:ge,lights:f,habitat:b,locate:c,visits:m,routes:a}}function k1(e){let o=e*e,r=new Uint8ClampedArray(o*4),n=new Float32Array(o),i=7721,a=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),l=14,f=16,u=Array.from({length:l*f},()=>[.14+.72*a(),.14+.72*a(),a()]);for(let h=0;h<e;h++)for(let c=0;c<e;c++){let b=(c+.5)/e*l,m=(h+.5)/e*f,y=Math.floor(b),x=Math.floor(m),w=1/0,A=1/0,I=0;for(let Z=x-1;Z<=x+1;Z++)for(let N=y-1;N<=y+1;N++){let[G,B,C]=u[(N+l)%l+(Z+f)%f*l],O=(b-N-G)**2+(m-Z-B)**2;O<w?(A=w,w=O,I=C):O<A&&(A=O)}let z=Math.sqrt(w),R=Math.sqrt(A)-z,P=.49+.19*I,D=Math.min(1,Math.max(0,Math.min(R*.61-.012,P-z)*5.15)),L=D*(2-D),U=a()-.5,V=h*e+c;n[V]=.0017*U+(.012+.012*I)*L*(1-.77*w),r[V*4]=128*(.69+L*(.205+.405*I-.113*w)+.18*U),r[V*4+3]=255*(.96-L*(.12+.21*I)+.054*U)}let d=127*e/(2*2.56);for(let h=0;h<e;h++)for(let c=0;c<e;c++){let b=h*e+c;r[b*4+1]=128+(n[h*e+(c+1)%e]-n[h*e+(c+e-1)%e])*d,r[b*4+2]=128+(n[(h+1)%e*e+c]-n[(h+e-1)%e*e+c])*d}return new Uint8Array(r.buffer)}function pc(e,o){let r=e.createTexture(),n=o?128:256;e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,n,n,0,e.RGBA,e.UNSIGNED_BYTE,k1(n)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR);let i=e.getExtension("EXT_texture_filter_anisotropic");return i&&e.texParameterf(e.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o?2:4,e.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),e.generateMipmap(e.TEXTURE_2D),r}var mc=`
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
`;var Nn=6,gc=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,Io=gc+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${Nn}];
uniform vec2 lampGainId[${Nn}];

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
`;function A1(e){let o=[],r=0,n=(f,u,d)=>[Math.cos(f)*u,Math.sin(f)*u,d];function i(f,u,d,h){let c=u[0]-f[0],b=u[1]-f[1],m=u[2]-f[2],y=d[0]-f[0],x=d[1]-f[1],w=d[2]-f[2],A=b*w-m*x,I=m*y-c*w,z=c*x-b*y,R=Math.max(1e-8,Math.hypot(A,I,z));for(let P of[f,u,d])o.push(...P,A/R,I/R,z/R,h)}function a(f,u,d,h=0,c=10){for(let b=0;b<c;b++){let m=Math.PI*2*b/c+.33,y=Math.PI*2*(b+1)/c+.33,x=n(m,f,r),w=n(y,f,r),A=n(y,u,d),I=n(m,u,d);i(x,w,A,h),i(x,A,I,h)}r=d}r=-.24;let l=e?5.15:3.45;if(a(.178,.178,.12,1),a(.178,.122,.175),a(.122,.103,.55),a(.103,.117,.59,1),a(.117,.075,.66),a(.075,.049,l-.57),a(.052,.081,l-.52,1),a(.081,.071,l-.45),a(.071,.149,l-.27),e)a(.148,.173,l-.195,1),a(.173,.238,l-.073,2),a(.238,.21,l+.13,2),a(.21,.139,l+.216,2),a(.139,.337,l+.24),a(.337,.099,l+.37);else{a(.14,.221,l-.228,1,4),a(.221,.214,l-.2,0,4);let f=r;a(.207,.297,l+.218,2,4);for(let u=0;u<4;u++){let d=Math.PI*.5*u+.33,h=n(d-.075,.224,f),c=n(d+.075,.224,f),b=n(d+.058,.312,r),m=n(d-.058,.312,r);i(h,c,b,0),i(h,b,m,0)}a(.31,.323,l+.25,1,4),a(.323,.35,l+.272,0,4),a(.35,.073,l+.438,0,4)}return a(.082,.068,r+.068,1),a(.068,0,r+.103),new Float32Array(o)}var yc=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,E1=yc+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,R1=`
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
`,S1=`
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
`,F1=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function vc(e,o,r,{header:n,lens:i,skyVertex:a,shadowLight:l,depthFragment:f}){let u=new o(e,n+i+yc+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",f),d=new o(e,n+i+E1,n+i+l+R1),h=new o(e,n+i+S1,n+F1),c=new o(e,a,n+gc+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),b=pc(e,r),m=new Map;function y(x){if(!m.has(x)){let w=A1(x==="arc"),A=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,w,e.STATIC_DRAW),m.set(x,{buffer:A,vertices:w.length/7})}return m.get(x)}return{compact:r,detailProgram(x,w){return new o(e,n+i+x,w?n+i+l+Io+w:f)},mesh:y,paving:b,depth:u,posts:d,glow:h,sky:c,dispose(){e.deleteTexture(b);for(let{buffer:x}of m.values())e.deleteBuffer(x);for(let x of[u,d,h,c])e.deleteProgram(x.program)}}}function bc(e,o,r){let n=e.createVertexArray(),i=e.createBuffer();if(e.bindVertexArray(n),o){e.bindBuffer(e.ARRAY_BUFFER,o.buffer);for(let a=0;a<3;a++)e.enableVertexAttribArray(a),e.vertexAttribPointer(a,a===2?1:3,e.FLOAT,!1,28,a*12)}return e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array(r),e.STATIC_DRAW),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,16,0),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),{draw(){e.bindVertexArray(n),e.drawArraysInstanced(e.TRIANGLES,0,o?.vertices??6,r.length/4),e.bindVertexArray(null)},dispose(){e.deleteVertexArray(n),e.deleteBuffer(i)}}}var On=class{constructor(o,r,n,i,a){this.gl=o,this.programs=r,this.square=a;let{data:l,count:f,side:u,lights:d,habitat:h,visits:c}=i;this.visits=c,this.habitat=h,this.lights=d,this.barriers=d.filter(m=>!m.id&&m.type!=="pendant").map(({x:m,y})=>[m,y,m,y,.15]),this.field=o.createTexture();let b=o.TEXTURE_2D_ARRAY;o.bindTexture(b,this.field),o.texImage3D(b,0,o.RGBA8,u,u,f,0,o.RGBA,o.UNSIGNED_BYTE,l),o.texParameteri(b,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(b,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(b,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(b,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),this.groups=new Map;for(let m of["lantern","arc"]){let y=d.filter(x=>x.type===m).flatMap(({x,y:w})=>[x,w,n.surface.level(x,w),0]);y.length&&this.groups.set(m,bc(o,r.mesh(m),y))}d.length&&(this.halo=bc(o,null,d.flatMap(({x:m,y,z:x,type:w})=>[m,y,x,+(w==="lantern")])))}pools=new Float32Array(Nn*4);gains=new Float32Array(Nn*2);prepare(o,r){if(this.night=r,this.active=0,!r||!this.lights.length)return;let[n,i,a]=o.eye,l=this.programs.compact?70:120,f=this.lights.map(u=>({...u,d:Math.hypot(n-u.x,i-u.y,a-u.z)})).filter(u=>u.d<l).sort((u,d)=>u.d-d.d).slice(0,this.programs.compact?4:Nn);for(let u of f){let d=this.active++;this.pools.set([u.x,u.y,u.z,u.type==="lantern"?-u.row:u.row],d*4),this.gains.set([Math.min(1,(l-u.d)/(l*.32)),u.id??0],d*2)}}bind(o,r=!1){let n=this.gl;n.uniform1i(o.at("nocturne"),Number(this.night)),n.uniform1i(o.at("litCount"),this.active),this.active&&(n.uniform4fv(o.at("pools[0]"),this.pools),n.uniform2fv(o.at("lampGainId[0]"),this.gains)),n.activeTexture(n.TEXTURE8),n.bindTexture(n.TEXTURE_2D_ARRAY,this.field),n.uniform1i(o.at("blocks"),8),r&&(o.sampler("roundStone",9,this.programs.paving),n.uniform1i(o.at("sobornaya"),+!!this.square),o.sampler("squareMap",10,this.square?.texture??this.programs.paving))}draw(o,r,n=!1){if(this.square?.draw(o,r,n),!this.lights.length)return;let i=this.gl,a=n?this.programs.depth:this.programs.posts;a.use(o,r.centre,r.span),n||(i.uniform1i(a.at("nocturne"),Number(this.night)),a.sampler("shade",3,r.shadows.depth));for(let[l,f]of this.groups)n||i.uniform1i(a.at("electric"),+(l==="arc")),f.draw()}glow(o,r){if(!this.night||!this.halo)return;let n=this.gl;this.programs.glow.use(o,r.centre,r.span),n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),this.halo.draw(),n.blendFunc(n.ONE,n.ZERO),n.disable(n.BLEND),n.depthMask(!0)}dispose(){this.square?.dispose(),this.gl.deleteTexture(this.field),this.halo?.dispose();for(let o of this.groups.values())o.dispose()}};var _o=Math.PI,Wr=2*_o,ui=2.39996323,Qe=3;function en(e){let o=Math.imul(e^e>>>16,73244475);return o=Math.imul(o^o>>>16,73244475),((o^o>>>16)>>>0)/4294967296}function Do(e){let o=e|0;return()=>(o^=o<<13,o^=o>>>17,o^=o<<5,(o>>>0)/4294967296)}var It=(e,o)=>e.map((r,n)=>r+o[n]),ye=(e,o)=>e.map(r=>r*o),qe=(e,o,r)=>e.map((n,i)=>n+(o[i]-n)*r),De=(e,o)=>e.map((r,n)=>r-o[n]),Xr=([e,o,r],[n,i,a])=>[o*a-r*i,r*n-e*a,e*i-o*n],Le=e=>ye(e,1/Math.max(1e-4,Math.hypot(...e))),Lt=(e,o,r)=>[Math.cos(e)*o,Math.sin(e)*o,r],Vn=[0,0,1],Lo={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},ve=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function on(e,o){let[r,n,i,a,l]=Lo[e],f=Do(83409+o*2307+e.charCodeAt(0)*161),u=(B,C)=>B+(C-B)*f(),d=e==="hanging",h=e==="slender",c=e==="spire",b=e==="open",m=e==="fruit",y=e==="thicket",x=i*(.85+.13*o),w=a*(.94+.087*o),A=[],I=[];function z(B,C,O){A.push({points:B,radii:C,order:O})}function R(B,C,O,Q,st){let Y=[],at=c?4:6;for(let ct=0;ct<at;ct++){let nt=ct%2===0?1:-1,ht=ct===0?0:nt*u(.44,1.69)*(1+ct*.08),mt=Q+(ct===0?.1:u(-.89,.74)),gt=O*u(.66,1.14)*(ct>3?.78:1),yt=Lt(C+ht,Math.cos(mt)*gt,Math.sin(mt)*gt),Pt=Lt(C+ht+_o/2,1,0),Rt=ct===0?u(-.28,.28):nt*u(.15,1.12),Yt=It(ye(Pt,Math.cos(Rt)),ye(Le(Xr(yt,Pt)),Math.sin(Rt)));Y.push({forward:yt,across:ye(Yt,gt*u(.455,.689)),bend:gt*(st+u(.08,.31)),tile:f()>.5?1:0,gain:u(.8,1.15)})}I.push({p:B,sprays:Y})}let P=u(0,Wr),D=u(.07,.22)*n*(c?.38:1),L=B=>{let C=Math.max(0,B/r);return It(Lt(P,D*C,B),Lt(P+1.97,n*(m?.096:.057)*Math.sin(9*C+o)*Math.min(1,C*3.9),0))},U=B=>w*Math.pow(Math.max(.001,1-B),.76),V=c?.995:b?.891:e==="fruit"?.665:.823,Z=[-.62,0,.11,Math.min(.44,.76*x*r),x*r];for(let B=1;B<=7;B++)Z.push(r*(x+(V-x)*B/7));let N=Z.map(L),G=B=>{let C=Z.findIndex(O=>O>=B);return C<1?C<0?N.at(-1):N[0]:qe(N[C-1],N[C],(B-Z[C-1])/(Z[C]-Z[C-1]))};z(N,Z.map((B,C)=>C<4?w*[1.39,1.57,1.3,1.065][C]:U(B/r/V)),0);for(let B=0;B<6;B++){let C=P+B*ui,O=w*u(1.8,2.45);z([It(L(.23),Lt(C,w*.54,u(.04,.27))),Lt(C,O*.53,.09),Lt(C,O,-.1)],[w*.53,w*.43,.014],1)}if(c||b){for(let B=0;B<l;B++){let C=B/l,O=c?6:5;for(let Q=0;Q<O;Q++){let st=r*(x+(V-x)*C)+u(-.023,.023)*r,Y=P+ui*B+Wr*Q/O+u(-.24,.24),at=n*u(.61,.87)*(c?1-.89*C:.96-.42*C*C),ct=G(st),nt=r*(c?-.006-.031*Math.min(1,C*5)+.055*C:u(.05,.115)),ht=It(ct,Lt(Y-.12,at*.48,nt*.47-(c?.31:.12))),mt=It(ct,Lt(Y,at,nt));z([ct,ht,mt],[.063*(1-.64*C),.031,.006],2);let gt=n*(c?.36:.426)*(1-.57*C);R(qe(ht,mt,.43),Y,gt,c?.14:.53,c?.23:.04),C<.87&&R(ht,Y+u(-.6,.6),gt*.93,c?-.24:.24,.16)}}R(G(r*(V-.046)),P,n*.24,1.34,0)}else for(let B=0;B<l;B++){let C=B/(l-1),O=P+ui*B+u(-.37,.37),Q=r*(x+C*(V-x)*.94),st=r*(x+(y?.24:.182)+C*(.896-x-(y?.24:.182))+u(-.057,.057)),Y=n*u(.615,.8)*(1-(m?.61:.81)*Math.pow(C,m?2.85:3.45)),at=G(Q),ct=It(L(st),Lt(O,Y,0)),nt=u(-.184,.184)*Y,ht=It(qe(at,ct,.29),Lt(O+_o/2,nt*.68,u(-.052,.168)*Y)),mt=It(qe(at,ct,.62),Lt(O+_o/2,nt,u(-.12,.16)*Y)),gt=Math.min(w*u(.46,.663)*(1-.57*C),.775*U(Q/r/V));z([at,ht,mt,ct],[gt,gt*.77,gt*.46,.016],2);let yt=n*(h?.443:m?.371:.34)*u(.86,1.15),Pt=d?-.81:h?-.18:C*.65-.02;R(ct,O,yt,Pt,d?.39:.1);for(let Rt=0;Rt<4;Rt++){let Yt=Rt===0?ht:Rt===1?mt:qe(mt,ct,Rt===2?.39:.74),pt=O+(Rt%2?1:-1)*u(.63,1.38),Kt=r*(Rt<2?u(.069,.157):u(-.028,.086))*(1-.53*C),Ye=It(Yt,Lt(pt,n*u(.17,.319)*(1-.46*C),Kt)),Qt=It(qe(Yt,Ye,.49),Lt(pt+.93,yt*.097,u(-.115,.116)));if(z([Yt,Qt,Ye],[gt*(Rt<2?.47:.27),gt*.177,.008],3),R(Ye,pt,yt*u(.77,1.17),Pt+u(-.51,.42),d?.47:.13),Rt%2===0||!y&&Rt===1){let oe=It(Qt,Lt(O-.44,yt*.534,yt*.21));z([Qt,oe],[.022,.007],4),R(oe,O-.44,yt*.84,Pt+.39,.13)}}}return{name:e,h:r,r:n,branch:A,shoots:I,spruce:c,pine:b,narrow:h,droop:d,thicket:y}}function Yr(e,o){let{h:r,r:n,narrow:i,spruce:a,pine:l,droop:f,branch:u,shoots:d}=e,h=[],c=[];function b(R,P,D,L,U,V,Z){let N=h.length/11;return h.push(...R,...P,D,L,U,V,Z),N}function m(R,P,D,L){c.push(R,P,D,P,L,D)}function y({points:R,radii:P,order:D}){let L=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][o][D];if(!L)return;if(o===0&&(D===0||D===2||D===3)){let B=[],C=[];for(let O=0;O<R.length;O++)if(O>0&&O+1<R.length&&(D!==0||O>2))for(let Q of[-.23,0,.23]){let st=Q>0?O+1:O-1,Y=qe(R[O-1],R[O+1],.5),at=De(Y,R[O]),ct=Math.min(.139,.68*P[O]/Math.max(.001,Math.hypot(...at)));B.push(Q===0?It(R[O],ye(at,ct)):qe(R[O],R[st],Math.abs(Q))),C.push(Q===0?P[O]*(D===0?1.029:1.103):P[O]*.77+P[st]*.23)}else B.push(R[O]),C.push(P[O]),O===0&&D===2&&(B.push(qe(R[0],R[1],.16)),C.push(P[0]*1.073));R=B,P=C}let U=R.map((B,C)=>C).filter(B=>o===0||B===0||B===R.length-1||(D===0?B===3||B>=4&&(B-4)%o===0:o===1&&B===2)),V,Z,N=0,G=Math.max(1,Math.round(Wr*P[0]/1.25));for(let[B,C]of U.entries()){let O=Le(De(R[U[Math.min(B+1,U.length-1)]],R[U[Math.max(0,B-1)]]));V||(V=Math.abs(O[2])>.85?[0,1,0]:Vn);let Q=Le(Xr(O,V));V=Le(Xr(Q,O)),B&&(N+=Math.hypot(...De(R[C],R[U[B-1]])));let st=h.length/11;for(let Y=0;Y<=L;Y++){let at=Wr*Y/L,ct=It(ye(V,Math.cos(at)),ye(Q,Math.sin(at))),nt=D===0?1+(.036+.127*Math.max(0,1-Math.abs(R[C][2])*1.67))*Math.sin(at*5+C*.27):1,ht=It(R[C],ye(ct,P[C]*nt)),mt=ct;if(D===2&&N<P[0]*3.4){let gt=Le([ht[0]-R[0][0],ht[1]-R[0][1],0]),yt=Math.min(1,Math.max(0,(N/P[0]-.88)/2.52));mt=Le(qe(gt,ct,.12+.88*yt*yt*(3-2*yt)))}b(ht,mt,G*Y/L,N*.532,i?1:0,.79+.17*Math.min(1,Math.max(0,ht[2])),0),B&&Y&&m(Z+Y-1,Z+Y,st+Y-1,st+Y)}Z=st}}function x(R,P,D,L,U,V,Z){let N=It(It(R,P),[0,0,-L]),G=(Y,at,ct,nt)=>{Y[2]<.45&&(Y=[Y[0],Y[1],.05+.4*Math.exp((Y[2]-.45)/.4)]);let ht=Y[2]/r,mt=[Y[0]/n,Y[1]/n,(ht-.58)*2.43],gt=Le(It(mt,[0,0,.19])),yt=Math.min(1,Math.max(0,.19+ht*.52+Math.hypot(...mt)*.36));return b(Y,gt,at,ct,U,V*(.46+.63*yt),nt)},B=ye(D,.78),C=G(De(R,B),0,0,0),O=G(It(R,B),1,0,0),Q=G(De(N,D),0,1,1),st=G(It(N,D),1,1,1);if(Z){let Y=It(qe(R,N,.52),[0,0,L*.54]),at=G(De(Y,D),0,.52,.42),ct=G(It(Y,D),1,.52,.42);m(C,O,at,ct),m(at,ct,Q,st)}else m(C,O,Q,st)}let w=a||l?5:f?4:i?3:2;if(o===4){let R=a?.27:l?.72:.62;for(let D=0;D<2;D++){let L=Lt(D*_o/2,n*1.32,0),U=[0,0,-.03*r],V=[0,0,r*1.13],Z=(N,G,B)=>b(N,Le([N[0]/n,N[1]/n,B*1.5-.45]),G,B,7+Object.keys(Lo).indexOf(e.name),.91,0);m(Z(De(U,L),0,0),Z(It(U,L),1,0),Z(De(V,L),0,1),Z(It(V,L),1,1))}let P=(D,L)=>b([2*n*D,2*n*L,r*R],Le([D,L,.45]),D+.5,L+.5,6,.98,0);m(P(-.5,-.5),P(.5,-.5),P(-.5,.5),P(.5,.5))}if(o<4)for(let R of u){if(y(R),o===3&&R.order===2||o===2&&R.order===3){let V=R.points[0],Z=R.points.at(-1),N=Le(De(Z,V)),G=ye(Le(Xr(N,Vn)),R.radii[0]),B=b(It(V,G),Vn,0,0,0,1,0);b(De(V,G),Vn,1,0,0,1,0),b(Z,Vn,.5,1,0,1,0),b(It(V,[0,0,R.radii[0]]),G,0,0,0,1,0),b(De(V,[0,0,R.radii[0]]),G,1,0,0,1,0),c.push(B,B+1,B+2,B+3,B+4,B+2)}if(o!==3||R.order!==2)continue;let P=R.points.at(-1),D=Math.atan2(P[1],P[0]),L=(a?.429:l?.53:.637)*n*(a?1-.62*P[2]/r:1),U=It(P,Lt(D,-L*.485,-L*.65));x(U,Lt(D,L*.58,L*1.53),Lt(D+_o/2,L,0),0,6,.94,!1),x(It(U,Lt(D,-L*.5,L*.8)),Lt(D,L*1.81,L*.12),Lt(D+_o/2,L*.91,L*.38),.14,6,.91,!1),!a&&!l&&(x(It(U,Lt(D+1.1,L*.46,.31*L)),Lt(D+.41,L*.88,L*1.12),Lt(D-.46,L*.87,0),.22,6,1,!1),x(It(U,Lt(D-.92,L*.54,L*.63)),Lt(D-1.4,.91*L,.57*L),Lt(D-.27,L*.83,-.3*L),0,6,.95,!1))}for(let R=0;o<3&&R<d.length;R++){let{p:P,sprays:D}=d[R],L=o===2?3:o===1?Math.min(5,D.length):D.length;for(let U=0;U<L;U++){let{forward:V,across:Z,bend:N,gain:G,tile:B}=D[U],C=o===2?1.079:o===1?1.037:1;x(P,ye(V,C),ye(Z,o===2?1.32:C),N,w===2?w+B:w,G,o===0&&U<4)}}let A=h.length/11;if(A>65535)throw new RangeError("Oversized tree mesh");let I=new Float32Array(A*7),z=new Int8Array(I.buffer);for(let R=0;R<A;R++){let P=R*11,D=R*28;for(let L=0;L<3;L++)I[7*R+L]=h[P+L],z[D+12+L]=Math.round(h[P+3+L]*127);z[D+15]=Math.round(h[P+10]*127),I[7*R+4]=h[P+6],I[7*R+5]=h[P+7],z[D+24]=h[P+8],z[D+25]=Math.min(255,Math.round(h[P+9]*192))}return{data:I,indices:new Uint16Array(c)}}var xc=e=>"rgb("+e.map(Math.round).join(",")+")";function P1(e,o){let r=Do(o?1729:914),n=e.canvas.width,i=e.createImageData(n,n),a=Float32Array.from({length:256*256},()=>r());function l(u,d,h,c){u*=h,d*=c;let b=Math.floor(u),m=Math.floor(d),y=(x,w)=>a[(x&h-1)+((w&c-1)<<8)];return((1-u+b)*y(b,m)+(u-b)*y(b+1,m))*(1-d+m)+((1-u+b)*y(b,m+1)+(u-b)*y(b+1,m+1))*(d-m)}let f=new Float32Array(n);for(let u=0;u<n;u++){for(let d=0;d<n;d++){let h=d/n,c=u/n,b=h+.044*l(h,c,8,4)+.013*l(h,c,32,16)+.003*l(h,c,128,32),m=c+.013*l(h,c,8,16),y=Math.abs(l(b,m,32,8)-.48),x=l(b,m,64,16),w=.5+.5*Math.tanh((x-.43)*11),A=l(b,m,128,32),I=l(h,m,16,128);f[d]=o?.81+.16*I-.52*Math.max(0,1-y*5)*Math.pow(A,2)-.51*Math.max(0,I-.74)*3.6:.22+.185*l(b,m,8,4)+.315*Math.min(1,y*7)+.167*w+.18*A+.129*(r()-.5)}for(let d=0;d<n;d++){let h=4*(d+u*n);i.data[h]=f[d]*255,i.data[h+1]=l(d/n,u/n,16,32)*255,i.data[h+2]=128+260*(f[(d+1)%n]-f[(d+n-1)%n]),i.data[h+3]=255}}e.putImageData(i,0,0)}function z1(e,o){let r=Do(751*o+331),n=o===5,i=o===4,a=Math.PI*2,l=(d,h,c,b,m,y)=>{e.lineWidth=m,e.strokeStyle=y,e.beginPath(),e.moveTo(d,h),e.lineTo(c,b),e.stroke()},f="rgb(87,76,48)";function u(d,h,c,b,m){let y=b*Math.cos(c),x=b*Math.sin(c),w=n?.081:i?.125:.24+r()*.16,A=y*w,I=x*w,z=m*(.59+r()*.64);e.fillStyle=xc([z*(.86+r()*.259),z,z*(.73+r()*.53)]),e.beginPath(),e.moveTo(d,h),e.quadraticCurveTo(d+y*.17-I*1.69,h+x*.17+A*1.69,d+y,h+x),e.quadraticCurveTo(d+y*.4+I*1.39,h+x*.4-A*1.39,d,h),e.fill(),!n&&b>9&&(l(d,h,d+y*.78,h+x*.78,.61,"rgba(248,251,147,.44)"),e.fillStyle="rgba(18,30,19,.21)",e.beginPath(),e.moveTo(d,h),e.lineTo(d+y,h+x),e.quadraticCurveTo(d+y*.4+I*1.39,h+x*.4-A*1.39,d,h),e.fill())}for(let d=0;d<16;d++){let h=d/16,c=128+Math.sin(h*6)*5,b=h*226,m=128+Math.sin((d+1)/16*6)*5,y=(d+1)/16*226;l(c,b,m,y,3.3-2.8*h,f);let w=(d%2===0?1:-1)*(n?.87:1)*Math.min(103,(d===15?13:59+45*r())*Math.sin(.4+h*2.37)),A=Math.min(220-b,n?49:32+35*r()),I=n?17:10;for(let z=0;z<I;z++){let R=z/I,P=c+w*R,D=b+A*R*R*.34+A*.66*R,L=c+w*(R+1/I),U=b+A*(R+1/I)*(.66+.34*(R+1/I));l(P,D,L,U,1.6-R,f);let V=z%2===0?1:-1,Z=Math.atan2(U-D,L-P)+V*(.39+.74*r()),N=n?16+10*r():9+11*r(),G=L+Math.cos(Z)*N*.7,B=U+Math.sin(Z)*N*.7;n||l(L,U,G,B,.93,f);let C=165+r()*38+15*R;for(let O=0;O<(n?3:6);O++){let Q=O*.16,st=O%2===0?1:-1;u(L+(G-L)*Q,U+(B-U)*Q,Z+st*r()*(n?.55:1.26),N*(.57+.46*r()),C)}}}for(let d=0;d<21;d++)u(125+r()*10,220+r()*8,a*r(),9+r()*9,201)}function I1(e,o){let r=Do(193885);function n(h,c,b,m){for(let y=0;y<48;y++){let x=r()*6.283,w=r()**.64*b,A=m*(.61+r()*.643)-Math.sin(x)*w*.86;e.fillStyle=xc([A*.99,A,A*.98]),e.beginPath(),e.ellipse(h+Math.cos(x)*w,c+Math.sin(x)*w,b*(.09+r()*.21),b*(.102+r()*.206),x,0,6.2832),e.fill()}}if(!o){for(let h=0;h<46;h++){let c=h*2.39996,b=82*Math.sqrt(h/46)*(.8+.24*r());n(128+Math.cos(c)*b,128+Math.sin(c)*b,21+r()*12,169+r()*38)}return}let{branch:i,shoots:a,r:l,h:f}=o,u=h=>128+h[0]*96/l,d=h=>(h[2]/f+.03)*220;e.strokeStyle="rgb(129,88,81)";for(let{points:h,radii:c,order:b}of i)if(!(b===1||b>2)){e.beginPath();for(let m of h)e.lineTo(u(m),d(m));e.lineWidth=Math.max(1.6,c[0]*99/l),e.stroke()}for(let{p:h,sprays:c}of a){let b=c[0].forward,m=Math.hypot(...b)*92/l;n(u(h)+b[0]*38/l,d(h)+b[2]*90/f,m*.73,139+58*h[2]/f+r()*26)}}function wc(e,o){let r=o?128:256,n=document.createElement("canvas");n.width=n.height=r;let i=n.getContext("2d",{willReadFrequently:!0}),a=e.createTexture(),l=e.TEXTURE_2D_ARRAY;e.bindTexture(l,a);let f=Object.keys(Lo);e.texStorage3D(l,1+Math.log2(r),e.RGBA8,r,r,f.length+7);for(let u=0;u<f.length+7;u++){i.setTransform(r/256,0,0,r/256,0,0),i.clearRect(0,0,256,256),u<2?P1(i,u===1):u<6?z1(i,u):I1(i,u===6?null:on(f[u-7],0));let d=i.getImageData(0,0,r,r).data;for(let h=0;h<d.length;h+=4){let c=d[h+3]/255;d[h]*=c,d[h+1]*=c,d[h+2]*=c}e.texSubImage3D(l,0,0,0,u,r,r,1,e.RGBA,e.UNSIGNED_BYTE,d)}return e.generateMipmap(l),e.texParameteri(l,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(l,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(l,null),a}var pi=64,mo=e=>Math.floor(e/pi),kc=(e,o)=>mo(e)+mo(o)*1024,mi=Object.keys(Lo),qo=13,Kr=mi.length*Qe;function _1(e,o,r){let n=new Map,i=li(o,r,e).routes;for(let a of r)for(let[,l,f]of e.gardens[a].ways)i.push({width:l,points:f});for(let{width:a,points:l}of i){let f=a*.5+.21;for(let u=1;u<l.length;u++){let[d,h]=l[u-1],[c,b]=l[u],m=c-d,y=b-h,x={a:d,b:h,dx:m,dy:y,sq:Math.max(.01,m*m+y*y),margin:f*f};for(let w=mo(Math.min(d,c)-f);w<=mo(Math.max(d,c)+f);w++)for(let A=mo(Math.min(h,b)-f);A<=mo(Math.max(h,b)+f);A++){let I=w+1024*A;n.has(I)||n.set(I,[]),n.get(I).push(x)}}}return(a,l)=>{let f=n.get(kc(a,l));if(!f)return!1;for(let{a:u,b:d,dx:h,dy:c,sq:b,margin:m}of f){let y=Math.max(0,Math.min(1,((a-u)*h+(l-d)*c)/b));if((a-u-y*h)**2+(l-d-y*c)**2<m)return!0}return!1}}function Ac(e,o,r,n,i,a,l){if(o>=2026)return;let f=_1(e.plan,o,r),u=new Map,d=new Set;for(let{key:h,rows:c,form:b}of e.groups){let m=ve.get(h);if(!m)continue;let[y,x,w,A,I]=m,[z,R]=Lo[y],P=mi.indexOf(y);for(let D of c){let L=16*D;if(o<n[L+11]||o>=n[L+15])continue;let U=n[L],V=n[L+1],Z=n[L+2],N=!a(D)[6].startsWith("green-");if(i.level(U,V)<=.18||N&&(f(U,V)||!l.free(U,V,0))){d.add(D);continue}let G=en(D),B=en(D+8712)-.5,C=x*n[L+4],O=b.top*n[L+6],Q=n[L+3]+(G-.5)*.93,st=P*Qe+Math.floor(G*Qe),Y=C/R,at=O/z,ct=[U,V,Z,D,Math.cos(Q),Math.sin(Q),Y,at,w*Math.sqrt(n[L+8])*(1+.31*B),A*Math.sqrt(n[L+9])*(1+.17*B),I*Math.sqrt(n[L+10])*(1-.24*B),B],nt=kc(U,V),ht=u.get(nt);ht||(ht={x:(mo(U)+.5)*pi,y:(mo(V)+.5)*pi,low:Z,high:Z,rows:[]},u.set(nt,ht)),ht.low=Math.min(ht.low,Z-1),ht.high=Math.max(ht.high,Z+1.16*O),ht.rows.push({x:U,y:V,z:Z+O*.52,radius:Math.hypot(O*.62,C*1.38),scale:(.88+.24*en(D+201))*Math.min(1.21,.56+O*.036),batch:st,data:ct})}}return{blocks:Array.from(u.values()),omitted:d}}var di=[22,50,87,195];function D1(e,o,r){let n=e/(o*(r?.74:1));for(let i=0;i<di.length;i++){let a=n/di[i];if(a<=.946)return i;if(a<1.054)return i+(a-.946)/.108}return di.length}function L1(e,o,r,n,i,a){let l=[],f=0;function u(w,A,I){let z=w*Kr+(w===4?A.batch-A.batch%Qe:A.batch);(l[z]??=[]).push(A.data,I),f++}let[d,h,c]=o.eye,b=a&&c<110;for(let w of e.blocks){let{x:A,y:I,low:z,high:R,rows:P}=w;if(i){let D=1.42*i.span+165;if(Math.abs(A-i.centre[0])>D||Math.abs(I-i.centre[1])>D)continue}else if(!Number.isFinite(r(o,A,I,(z+R)*.5,Math.hypot(65,(R-z)*.5))))continue;for(let D of P){if(!i&&!Number.isFinite(r(o,D.x,D.y,D.z,D.radius)))continue;let L=Math.sqrt((d-D.x)**2+(h-D.y)**2+(c-D.z)**2);if(!i&&b&&L>780)continue;let U=D1(L,D.scale,n);if(i)u(Math.max(i.span>490?4:2,Math.round(U)),D,1);else{let V=Math.floor(U),Z=1-(U-V);u(V,D,Z),Z<1&&u(V+1,D,-Z)}}}let m=new Float32Array(f*qo),y=[],x=0;for(let w=0;w<l.length;w++){if(!l[w])continue;let A=l[w];y.push({index:w,first:x,count:A.length/2});for(let I=0;I<A.length;I+=2){let z=x++*qo;m.set(A[I],z),m[z+qo-1]=A[I+1]}}return{ranges:y,packed:m}}var Mc=`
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
`,q1=`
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
}`,Zr=class{constructor(o,r,n,i){let{header:a,lens:l,air:f,shadowLight:u}=i;this.gl=o,this.compact=n,this.meshes=new Map,this.stems=new Map;try{this.main=new r(o,a+l+Mc,a+l+f+u+Io+Tc+q1),this.shadow=new r(o,a+`#define SHADOW
`+l+Mc,a+Tc+"void main(){surfaceColour();}"),this.sprays=wc(o,n),this.instances=o.createBuffer()}catch(d){throw this.dispose(),d}}mesh(o){if(this.meshes.has(o))return this.meshes.get(o);let r=this.gl,n=o%Kr;this.stems.has(n)||this.stems.set(n,on(mi[Math.floor(n/Qe)],n%Qe));let i=this.stems.get(n),{data:a,indices:l}=Yr(i,Math.floor(o/Kr)),f=r.createVertexArray(),u=r.createBuffer(),d=r.createBuffer();r.bindVertexArray(f),r.bindBuffer(r.ARRAY_BUFFER,u),r.bufferData(r.ARRAY_BUFFER,a,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,d),r.bufferData(r.ELEMENT_ARRAY_BUFFER,l,r.STATIC_DRAW);for(let c=0;c<8;c++)r.enableVertexAttribArray(c);r.vertexAttribPointer(0,3,r.FLOAT,!1,28,0),r.vertexAttribPointer(1,4,r.BYTE,!0,28,12),r.vertexAttribPointer(2,2,r.FLOAT,!1,28,16),r.vertexAttribPointer(3,2,r.UNSIGNED_BYTE,!1,28,24);for(let c=4;c<8;c++)r.vertexAttribDivisor(c,1);let h={vao:f,points:u,elements:d,count:l.length};return this.meshes.set(o,h),h}draw(o,r,n,i,{shadow:a=!1,picking:l=!1,moving:f=!1,selected:u=0,pixel:d}={}){let h=this.gl,c=a?this.shadow:this.main,b=l?n.trees:L1(o,r,i,this.compact,a?n:null,f);if(!a&&!l&&(n.trees=b,b.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!b?.packed.length)return!1;c.use(r,n.centre,n.span),a||(n.street.bind(c),c.sampler("shade",3,n.shadows.depth),h.uniform1i(c.at("picking"),Number(l)),h.uniform1i(c.at("selected"),u),l&&h.uniform2fv(c.at("pickPixel"),d),h.uniform1f(c.at("clockTime"),b.time)),h.activeTexture(h.TEXTURE10),h.bindTexture(h.TEXTURE_2D_ARRAY,this.sprays),h.uniform1i(c.at("sprays"),10),h.bindBuffer(h.ARRAY_BUFFER,this.instances),h.bufferData(h.ARRAY_BUFFER,b.packed,h.STREAM_DRAW);for(let{index:m,first:y,count:x}of b.ranges){let{vao:w,count:A}=this.mesh(m);h.bindVertexArray(w),h.bindBuffer(h.ARRAY_BUFFER,this.instances);for(let I=0;I<3;I++)h.vertexAttribPointer(4+I,4,h.FLOAT,!1,4*qo,y*qo*4+I*16);h.vertexAttribPointer(7,1,h.FLOAT,!1,4*qo,y*qo*4+48),h.drawElementsInstanced(h.TRIANGLES,A,h.UNSIGNED_SHORT,0,x)}return h.bindVertexArray(null),b.ranges[0].index<Kr&&!!b.time}dispose(){let o=this.gl;for(let{vao:r,points:n,elements:i}of this.meshes.values())o.deleteVertexArray(r),o.deleteBuffer(n),o.deleteBuffer(i);this.meshes.clear(),this.stems.clear(),this.main&&o.deleteProgram(this.main.program),this.shadow&&o.deleteProgram(this.shadow.program),this.sprays&&o.deleteTexture(this.sprays),this.instances&&o.deleteBuffer(this.instances)}};function Jr(e,o){let r=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],i=e.length/7;for(let d=0;d<e.length;d+=7)for(let h=0;h<3;h++)r[h]=Math.min(r[h],e[d+h]),n[h]=Math.max(n[h],e[d+h]);let a=n.map((d,h)=>d-r[h]),l=Math.max(...a),f=new Float32Array(e.length+42);f.set(e);for(let d=0;d<e.length;d+=7)for(let h=0;h<3;h++)f[d+h]=(2*f[d+h]-r[h]-n[h])/l;let u=e.length;for(let[d,h]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])f.set([d,h,-a[2]/l-.002,0,0,0,-1],u),u+=7;return{vertices:f,count:i,angle:o}}function Ec(e,o){let[r,,n,i,a]=ve.get(e),l=on(r,Math.floor(en(o)*Qe)),{data:f,indices:u}=Yr(l,0),d=new Uint8Array(f.buffer),h=[],c=Do(o+4127),b=l.narrow?[.77,.74,.69]:[.362,.299,.238];for(let x of u){if(d[28*x+24]>=2)continue;let w=7*x,A=Math.max(-.025,f[w+2]),I=d[28*x+25]/192;h.push(f[w],f[w+1],A,b[0]*I,b[1]*I,b[2]*I,.02)}let m=l.pine||l.spruce,y=m?6:5;for(let{p:x,sprays:w}of l.shoots)for(let{forward:A,across:I,bend:z,gain:R}of w){let P=(U,V,Z=0)=>{let N=x.map((G,B)=>G+A[B]*U+I[B]*V);return N[2]=Math.max(.05,N[2]+Z-z*U*U),N},D=(U,V)=>h.push(...U,n*V,i*V,a*V,.015),L=R*(.63+.49*x[2]/l.h+.17*Math.hypot(x[0],x[1])/l.r);D(P(0,-.021),.52),D(P(0,.021),.52),D(P(1,0),.81);for(let U=0;U<2*y;U++){let V=.08+U*.74/(2*y),N=(U%2===0?1:-1)*(m?.56:.78)*(.67+.46*c())*Math.sin(.66+2.42*V),G=m?.071:l.droop?.09:.123,B=V+(m?.074:.116),C=(c()-.53)*.23,O=P(V,0),Q=P(B-G,N*.52,C),st=P(B+G,N*.52,C+.062),Y=P(B+.126,N,C+.025),at=L*(.68+.43*c());D(O,at*.8),D(Q,at),D(st,at*.96),D(Q,at),D(st,at*.96),D(Y,at*1.24)}}return Jr(h,24)}var ot={matte:0,iron:1,glass:2,blade:3,wood:4},He=10,bi=([e,o,r],[n,i,a])=>[e-n,o-i,r-a],gi=([e,o,r],[n,i,a])=>[o*a-r*i,r*n-e*a,e*i-o*n],yi=e=>{let o=Math.hypot(...e)||1;return[e[0]/o,e[1]/o,e[2]/o]};function ft(e,o){return[e[0]*o,e[1]*o,e[2]*o]}var _t=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(o,r,n,i,a=ot.matte,l=i){let f=yi(gi(bi(r,o),bi(n,o)));this.vertices.push(...o,...f,...i,a,...r,...f,...i,a,...n,...f,...l,a)}quad(o,r,n,i,a,l){this.triangle(o,r,n,a,l),this.triangle(o,n,i,a,l)}box(o,r,n,i){let a=l=>[o[0]+((l&1)-.5)*r[0],o[1]+((l>>1&1)-.5)*r[1],o[2]+((l>>2&1)-.5)*r[2]];for(let[l,f,u,d]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(a(l),a(f),a(u),a(d),n,i)}tube(o,r,n,i,a,l=ot.matte,f=8){let u=yi(bi(r,o)),d=yi(gi(Math.abs(u[2])>.94?[0,1,0]:[0,0,1],u)),h=gi(u,d),c=(b,m,y)=>{let x=(y+.5)*2*Math.PI/f,w=m*Math.cos(x),A=m*Math.sin(x);return[b[0]+w*d[0]+A*h[0],b[1]+w*d[1]+A*h[1],b[2]+w*d[2]+A*h[2]]};for(let b=0;b<f;b++){let m=c(o,n,b),y=c(o,n,b+1),x=c(r,i,b+1),w=c(r,i,b);n>0&&this.triangle(m,y,x,a,l),i>0&&this.triangle(m,x,w,a,l)}}turn(o,r,n,i=10){for(let a=1;a<n.length;a++){let[l,f]=n[a-1],[u,d,h,c]=n[a];this.tube([o,r,l],[o,r,u],f,d,h,c,i)}}};function nn([e,o],r){let n=Math.cos(r),i=Math.sin(r);return(a,l)=>[e+a*n-l*i,o+a*i+l*n]}function xe(e,o,r,n){let i=nn(e,o),a=r/2,l=n/2;return[i(-a,-l),i(a,-l),i(a,l),i(-a,l)]}var kt={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function vi(e,[o,r,n],i,a,l,f){let u=i/2,d=a/2,h=n+l,c=[o-u,r-d,n],b=[o+u,r-d,n],m=[o+u,r+d,n],y=[o-u,r+d,n],x=Math.max(0,u-d*.81),w=[o-x,r,h],A=[o+x,r,h];e.quad(c,b,A,w,f,ot.iron),e.triangle(b,m,A,ft(f,.92),ot.iron),e.quad(m,y,w,A,f,ot.iron),e.triangle(y,c,w,ft(f,.92),ot.iron),e.box([o,r,n-.07],[i,a,.14],f,ot.iron),e.box([o,r,h],[x*2+.09,.096,.073],ft(f,1.08),ot.iron)}var Qr={key:"house-w1185575013",source:[683.515,-327.275],extent:[4.8,4.42],triangles:84};function Rc(e){let o=et["T16.11"],r=et["T16.12"],n=Qr.source,i=-.59967,a=new _t,{stone:l,chalk:f,plaster:u,tin:d,panes:h,wood:c}=kt;a.box([0,0,-.116],[o,r,1.145],l),a.box([0,0,1.977],[o-.13,r-.13,3.05],ft(u,.93)),a.box([0,0,3.47],[o+.08,r+.08,.22],f);for(let b of[-1,1]){for(let m=-2;m<=2;m++){let y=m*2.15,x=b*r/2;if(b===1&&m===0){a.box([y,x,1.29],[1.56,.19,2.38],f),a.box([y,x+.075,1.25],[1.34,.12,2.22],ft(c,.69),ot.wood),a.box([y,x+.162,.066],[1.63,.406,.229],l);continue}a.box([y,x,1.904],[1.17,.169,1.846],f),a.box([y,x+b*.087,1.898],[.961,.033,1.626],h),a.box([y,x+b*.106,1.898],[.044,.051,1.663],u),a.box([y,x+b*.105,2.149],[1.065,.044,.061],u),a.box([y,x+b*.105,1.022],[1.363,.171,.102],f)}for(let m of[-1,0,1]){let y=b*o/2;a.box([y,m*2.395,1.9],[.16,1.16,1.82],f),a.box([y+b*.08,m*2.395,1.9],[.029,.934,1.592],h),a.box([y+b*.107,m*2.395,1.9],[.035,.059,1.62],u)}}return vi(a,[0,0,3.693],o+.69,r+.69,1.757,d),a.box([1.98,.94,5.235],[.664,.68,1.923],l),a.box([1.98,.94,6.143],[.808,.82,.16],u),{...Qr,centre:n,angle:i,floor:Ie(e,n),walls:[xe(n,i,o+.28,r+.28)],data:a.data}}var jo=[687.88291,-17.25411],Co=Math.atan2(10,21),Sc=Math.cos(Co),Fc=Math.sin(Co),Pc=nn(jo,Co);function j1(e,o){let r=e-jo[0],n=o-jo[1];return[r*Sc+n*Fc,n*Sc-r*Fc]}var Dt={start:-15.64,end:et["T26.01"]-15.64,top:et["T07.07"],edge:et["T26.02"]/2,clear:et["T26.04"]/2,opening:et["T26.05"]/2,rise:et["T26.06"],thickness:et["T26.10"],grade:et["T26.09"]/100},$n={u:Dt.edge+et["T26.03"]+et["T25.01"]/2,v:13.77,width:et["T25.01"],depth:et["T25.02"],base:Dt.top-5.8},C1=Dt.top-Dt.thickness-et["T26.08"];function B1(e){return C1-(e+Dt.edge)*Dt.grade}function U1(e){let o=(e+Dt.edge)/(Dt.edge*2);return B1(e)+et["T26.08"]+o*(et["T26.07"]-et["T26.08"])}function xi(e,o){return Math.abs(o)>Dt.opening?-1/0:U1(e)-Dt.rise*(1-Math.sqrt(Math.max(0,1-(o/Dt.opening)**2)))}function wi(e,o,r,n,i,a){if(Math.abs(e-jo[0])>29||Math.abs(o-jo[1])>42)return"ground";let[l,f]=j1(e,o),u=Math.abs(l),d=Math.min(f-Dt.start,Dt.end-f);if(u>=Dt.edge+n||d<=-n)return"ground";let h=u+n<=Dt.clear;if(d<0)return h?"ground":"wall";if(h&&(a!=="ground"||d<=.56&&Math.abs(r-Dt.top)<.16))return"deck";if(a==="deck")return"wall";let c=Math.abs(f)+n,b=xi(Math.max(-Dt.edge,l-n),c);return r+i+n*Dt.grade+.04<=b?"ground":"wall"}var to=([e,o],[r,n])=>Math.hypot(r-e,n-o);function eo([e,o],[r,n],i){return[e+(r-e)*i,o+(n-o)*i]}function ts([e,o],[r,n],i){let a=i/Math.hypot(r-e,n-o);return[(o-n)*a,(r-e)*a]}var Xe=([e,o],[r,n])=>[e+r,o+n];function Gn(e,o,r){return xe(eo(e,o,.5),Math.atan2(o[1]-e[1],o[0]-e[0]),to(e,o),r)}var rn=class{mesh=new _t;walls=[];centre;level;floor;constructor(o,r,n=0){this.level=r,this.centre=o,this.floor=n}point(o,r){return[o[0]-this.centre[0],o[1]-this.centre[1],r-this.floor]}at(o,r=0){return this.point(o,Ie(this.level,o)+r)}cap(o,r,n){let i=o.map(([d,h,c])=>[d,h,c-r]),[a,l,f,u]=o;this.mesh.quad(a,l,f,u,n);for(let d=0;d<4;d++){let h=(d+1)%4;this.mesh.quad(i[d],i[h],o[h],o[d],ft(n,.82))}}rod(o,r,n,i=kt.iron,a=ot.iron){this.mesh.tube(o,r,n,n,i,a,4)}post(o,r,n,i=kt.iron){let[a,l,f]=this.at(o);this.mesh.box([a,l,f+r*.5-.045],[n,n,r+.09],i,ot.iron)}};function Hn(e,o){let r=[e[0]];for(let n=1;n<e.length;n++){let i=e[n-1],a=e[n],l=Math.max(1,Math.round(to(i,a)/o));for(let f=1;f<=l;f++)r.push(eo(i,a,f/l))}return r}function Mi(e,o,r,n,i=kt.iron,a=0,l=.11){let f=Hn(o,n),u=ft(i,.9);for(let[d,h]of f.entries()){if(d===0||d===f.length-1){let b=f[d===0?1:d-1],m=xe(h,Math.atan2(b[1]-h[1],b[0]-h[0]),l,l);e.cap(m.map(y=>e.at(y,r+.037)),r+.16,i),e.walls.push(m)}else e.post(h,r+.037,l,i);if(!d)continue;let c=f[d-1];for(let b of[.154,r-.031])e.rod(e.at(c,b),e.at(h,b),.044,u);for(let b=1;b<=a;b++){let m=eo(c,h,b/(a+1)),[y,x,w]=e.at(m),A=.018;for(let[I,z]of[[A,0],[0,A]])e.mesh.quad([y-I,x-z,w+.15],[y+I,x+z,w+.15],[y+I,x+z,w+r-.02],[y-I,x-z,w+r-.02],i,ot.iron)}}for(let[d,h]of o.entries())d&&e.walls.push(Gn(o[d-1],h,l))}var Xn=[436.2,.5],Yn=Math.atan2(Xn[1]-ho[1],Xn[0]-ho[0])-Math.PI/2,zc=Math.cos(Yn),Ic=Math.sin(Yn),Wn=nn(ho,Yn)(0,et["T28.03"]),Wt=nn(Wn,Yn),oo=Yn;function Ti(e,o){let r=e-Wn[0],n=o-Wn[1];return[r*zc+n*Ic,n*zc-r*Ic]}var ns=et["T28.01"],Kn=et["T28.02"]*.5,sn=Ti(...Xn)[1],N1=74,rs=Wt(0,N1),_c=et["T28.05"],ki=et["T28.06"];function es(e){let o=_c*.5+.08;return Array.from({length:14},(r,n)=>{let i=n/13*Math.PI/2;return Wt(e*(o+(Kn-o)*Math.sin(i)),12.5*(1-Math.cos(i)))})}function os(e){return Array.from({length:17},(o,r)=>{let n=r/16*Math.PI*.5;return Wt(e*Kn*Math.cos(n),ns-19*(1-Math.sin(n)))})}var O1=[...es(1),...os(1),...os(-1).toReversed().slice(1),...es(-1).toReversed()];var V1=[Wn,Wt(0,-4),Wt(15,-7),[549.7,-91.6]],$1=[-1,1].map(e=>[Wt(e*32,-58),Wt(e*31,-12),Wt(e*32.1,18),Wt(e*32.1,134),Wt(e*32.1,238),Wt(e*31,267)]);var Ot=[.204,.246,.226],Zn=[.645,.513,.256],G1=[.925,.729,.293],Dc=[.537,.367,.281],H1=[4.237,4.237+et["T28.04"]];function X1(e,o,r,n){for(let a=0;a<14;a++){let l=(a/14-.5)*Math.PI,f=((a+1)/14-.5)*Math.PI;e.tube([0,0,o+r*Math.sin(l)],[0,0,o+r*Math.sin(f)],a?r*Math.cos(l):0,a===13?0:r*Math.cos(f),n,ot.iron,24)}}function qc(e,o,r,n){let i=r/2,a=n?G1:ft(Ot,1.56),l=(u,d,h)=>[o[0]+u*i,o[1]+d*i,o[2]+h*i],f=(u,d,h,c,b=1)=>e.tube(u,d,h*i,c*i,ft(a,b),ot.iron,7);for(let u of[-1,1]){f(l(u*.09,0,0),l(u*.07,0,.257),.019,.046,.83),f(l(u*.08,0,.3),l(u*.46,-.012,.539),.115,.163,.95);for(let d=0;d<9;d++){let h=d/8,c=1-.48*h*h,b=n?.96-.86*h:.7-.441*h;f(l(u*.37,0,.56-.22*h),l(u*c,0,b),.075,.012,.88+.19*(d%2))}n&&(f(l(u*.042,0,.27),l(u*.136,-.06,.665),.107,.046),f(l(u*.136,-.06,.657),l(u*.221,-.066,.686),.088,.068),f(l(u*.189,-.062,.671),l(u*.315,-.088,.62),.063,.004,.73),f(l(u*.176,-.068,.736),l(u*.176,-.068,.802),.032,.065,1.11),f(l(0,0,.23),l(u*.27,.018,.032),.084,.008,.94))}f(l(0,0,.139),l(0,0,.37),.055,.159,.88),f(l(0,0,.37),l(0,0,.543),.159,.062),n?(f(l(0,0,.759),l(0,0,.857),.047,.098),f(l(0,0,.819),l(0,0,.989),.014,.014),f(l(-.041,0,.94),l(.041,0,.94),.014,.014)):(f(l(0,-.018,.397),l(0,-.133,.65),.095,.055),f(l(0,-.131,.656),l(0,-.239,.668),.094,.068),f(l(0,-.205,.654),l(0,-.444,.586),.062,0,1.12))}function W1(e){for(let i=0;i<4;i++){let a=4.78-i*.54;e.box([0,0,i*.177-.183],[a,a,.724],i===0?kt.stone:ft(Dc,1.27-i*.042))}for(let[i,a,l,f]of[[.897,2.77,.385,1.02],[1.146,2.54,.133,.92],[2.28,2.163,2.261,.94],[3.491,2.348,.22,.85],[3.694,2.681,.214,1.1],[3.837,2.445,.121,1.02]])e.box([0,0,i],[a,a,l],ft(Dc,f));for(let i of[-1,1])e.box([0,i*1.092,2.378],[1.427,.053,1.257],Ot,ot.iron),e.box([0,i*1.12,2.378],[1.312,.044,1.141],ft(Ot,1.24),ot.iron);let[o,r]=H1;e.turn(0,0,[[3.89,.948,Ot],[3.97,.948,Ot],[4.024,.822,Zn],[4.109,.827,Ot],[o,.683,Ot]],28);for(let i of[0,.5])e.tube([0,0,o+(r-o)*i],[0,0,o+(r-o)*(i+.5)],.675-i*.178,.675-(i+.5)*.178,ft(Ot,1.08-i*.085),ot.iron,32);let n=(o+r)*.5;e.tube([0,0,n-.018],[0,0,n+.018],.599,.599,ft(Ot,.7),ot.iron,32),e.turn(0,0,[[r,.494,Ot],[r+.103,.58,Ot],[r+.152,.576,Zn],[r+.338,.777,Ot],[r+.429,.79,Ot],[r+.51,.674,Ot],[r+.54,.135,Zn]],28),X1(e,r+1.092,.58,ft(Ot,1.35)),qc(e,[0,0,r+1.663],2.239,!0)}function Y1(e){let o=ki*.5+.09;return[[...es(e),Wt(e*Kn,sn-o)],[Wt(e*Kn,sn+o),...os(e)]]}function K1(e){let o=et["T29.06"],r=et["T29.07"];for(let n of[-1,1])for(let[i,a]of Y1(n).entries()){let l=0,f=a.map((c,b)=>(b&&(l+=to(a[b-1],c)),l)),u=Math.round(l/r),d=1,h=a[0];for(let c=0;c<=u;c++){let b=l*c/u;for(;d<f.length-1&&f[d]<b;)d++;let m=eo(a[d-1],a[d],(b-f[d-1])/(f[d]-f[d-1]));if(!(i===1&&c===u&&n===-1)){let y=c===0||c===u,x=y?.174:.128;e.post(m,o,x,kt.plaster);let[w,A,I]=e.at(m,o);e.mesh.box([w,A,I],[x+.038,x+.038,.066],kt.stone),y&&e.walls.push(xe(m,oo,x,x))}if(c>0){for(let y of[.165,o-.174])e.rod(e.at(h,y),e.at(m,y),.038);for(let y=1;y<=5;y++){let x=eo(h,m,y/6),[w,A,I]=e.at(x),z=[w,A,I+.158];e.mesh.tube(z,[w,A,I+o-.165],.026,.022,kt.iron,ot.iron,3)}e.walls.push(Gn(h,m,.123))}h=m}}}function jc(e){let o=Xn,r=Ie(e,o),n=new rn(o,e,r),i=new _t;W1(i);let a=Math.cos(oo),l=Math.sin(oo),f=(c,b,m)=>[c*a-b*l,b*a+c*l,m],u=i.data;for(let c=0;c<u.length;c+=He)u.set(f(u[c],u[c+1],u[c+2]),c),u.set(f(u[c+3],u[c+4],u[c+5]),c+3);K1(n);let d=n.mesh.data,h=new Float32Array(u.length+d.length);return h.set(u),h.set(d,u.length),{key:"pillar-1829",source:o,triangles:142,centre:o,angle:0,floor:r,extent:[3.4,3.4],walls:[xe(o,oo,4.78,4.78),...n.walls],data:h}}var no=-6.827,Lc=()=>[rs[0]+Math.cos(oo)*no,rs[1]+Math.sin(oo)*no];function Cc(e){let o=new _t,r=rs,n=Ie(e,r),{stone:i,plaster:a,iron:l,wood:f}=kt,u=et["T29.05"]*.5;o.turn(0,0,[[-.27,u,i],[.197,u,i],[.257,u+.009,a],[.278,u-.157,i],[.081,u-.186,i],[.079,.001,i]],28),o.turn(0,0,[[.067,.431,Ot],[.228,.438,Ot],[.269,.278,Zn],[.81,.151,Ot],[.962,.481,Ot],[1.064,.545,Ot],[1.113,.404,Ot],[1.193,.216,Zn],[1.216,0,Ot]],20),qc(o,[0,0,1.203],et["T29.04"],!1);let d=et["T29.02"],h=Ie(e,Lc())-n,c=h+et["T29.03"],b=h+et["T29.01"];for(let y of[-.375,.375]){let x=d*y;for(let w of[-.205,.203])o.tube([no+w*1.2,x,h-.112],[no+w,x,c],.043,.038,l,ot.iron);o.box([no,x,c-.074],[.592,.06,.073],l),o.tube([no-.213,x,c-.104],[no-.315,x,b],.032,.029,l,ot.iron)}for(let y=0;y<5;y++)o.box([no-.228+y*.114,0,c-.024],[.104,d,.048],ft(f,1-.062*(y%2)),ot.wood);for(let y=0;y<2;y++)o.box([no-.244-y*.042,0,b-.168+y*.115],[.042,d,.106],f,ot.wood);let m=Array.from({length:24},(y,x)=>[r[0]+u*Math.cos(x*Math.PI/12),r[1]+u*Math.sin(x*Math.PI/12)]);return{key:"garden-basin",source:[463,-37],triangles:904,extent:[2,2],centre:r,floor:n,angle:oo,walls:[m,xe(Lc(),oo,.647,d)],data:o.data}}var yo=[620,-370,176,160],[Jn,Bo,Bc,Ai]=yo,Ht=2.5,Z1=Math.SQRT1_2/Ht,ee=Bc*Ht,ie=Ai*Ht,bo=ee*ie,Ei=e=>Math.min(1,Math.max(0,e)),an=e=>{let o=Ei(e);return o*o*(3-2*o)},ss=e=>Math.round(255*Ei(e));function Uo(e,o){let r=Math.floor((e-Jn)*Ht),n=Math.floor((o-Bo)*Ht);return r<0||n<0||r>=ee||n>=ie?-1:r+n*ee}function he(e,o,r,n=!1){let i=1/0,a=!1,l=e[n?e.length-1:0],f=l[0],u=l[1];for(let d=n?0:1;d<e.length;d++){let h=e[d][0],c=e[d][1],b=h-f,m=c-u,y=Ei(((o-f)*b+(r-u)*m)/(b*b+m*m||1)),x=o-f-b*y,w=r-u-m*y;i=Math.min(i,x*x+w*w),n&&u>r!=c>r&&o<f+(r-u)*b/m&&(a=!a),f=h,u=c}return Math.sqrt(i)*(n&&!a?-1:1)}function is(e,o,r){let n=Bc,i=0,a=Ai,l=0;for(let[c,b]of e)n=Math.min(n,c-Jn-o),i=Math.max(i,c-Jn+o),a=Math.min(a,b-Bo-o),l=Math.max(l,b-Bo+o);let f=Math.max(0,Math.floor(n*Ht)),u=Math.min(ee,Math.ceil(i*Ht)),d=Math.max(0,Math.floor(a*Ht)),h=Math.min(ie,Math.ceil(l*Ht));for(let c=d;c<h;c++)for(let b=f;b<u;b++)r(b+c*ee,Jn+(b+.5)/Ht,Bo+(c+.5)/Ht)}function J1(e){let o=new Float32Array(bo).fill(10),r=[];for(let n of e){if(n.length<3)continue;let i=Ai,a=0;for(let[,l]of n)i=Math.min(i,l-Bo),a=Math.max(a,l-Bo);for(let l=Math.max(0,Math.floor(i*Ht));l<Math.min(ie,Math.ceil(a*Ht));l++){r.length=0;let f=Bo+(l+.5)/Ht,[u,d]=n[n.length-1];for(let[h,c]of n)d>f!=c>f&&r.push((u+(h-u)*(f-d)/(c-d)-Jn)*Ht),u=h,d=c;r.sort((h,c)=>h-c);for(let h=1;h<r.length;h+=2){let c=Math.max(0,Math.floor(r[h-1])),b=Math.min(ee,Math.ceil(r[h]));b>c&&o.fill(0,l*ee+c,l*ee+b)}}}for(let n of[1,-1]){let i=n*ee;for(let a=1;a<ie;a++){let l=n===1?a*ee:bo-1-a*ee;for(let f=0;f<ee;f++){let u=l+f*n,d=Math.min(o[u],o[u-i]+1/Ht);f>0&&(d=Math.min(d,o[u-n]+1/Ht,o[u-i-n]+Math.SQRT2/Ht)),f+1<ee&&(d=Math.min(d,o[u-i+n]+Math.SQRT2/Ht)),o[u]=d}}}return o}var go=1,Q1=2;function Uc(e,o){let r=new Uint8Array(bo*4),n=new Uint8Array(bo),i=new Uint8Array(bo),a=new Float32Array(bo),l=J1(e.walls);is(Un.points,0,(c,b,m)=>{let y=he(Un.points,b,m,!0);if(y<=0||(e.level(b,m)??0)<.35)return;let x=4*c;a[c]=.46*Math.sin(b*1.03-m*.69)+.32*Math.sin(m*1.7+b*.72)+.22*Math.cos(b*3.1+m*2.7),r[x+1]=ss(.28+.047*a[c]),r[x+2]=255,r[x+3]=Math.round(128*an(y/8))});function f(c,b,m){r[c]=Math.round(r[c]+(b-r[c])*m)}function u(c){let{points:b,cover:m}=c;is(b,0,(y,x,w)=>{let A=y*4;if(!r[A+3])return;let I=he(b,x,w,!0),z=an((I+1.23*a[y])/(m==="bank"?6:3));m==="court"?f(A+1,110,z):f(A,ss((m==="bank"?.94:m==="worn"?.58:.8)+.15*a[y]),z)})}function d({points:c,width:b},m){let y=b*.5;is(c,y+1.7,(x,w,A)=>{let I=x*4;if(!r[I+3])return;let z=he(c,w,A),R=y-z,P=an(.49+R*.71+.345*a[x]);if(m==="verge"){f(I,204,P);return}R>=-Z1&&(i[x]=go),f(I,0,Math.max(P,an(.68+R*1.6)));let D=(m==="sand"?228:m==="foot"?189:158)+a[x]*13;f(I+1,D,P),m==="cart"&&(r[I+2]=ss(z/2.5))})}for(let c of[...si].sort((b,m)=>b.priority-m.priority)){if(c===Un)continue;let{cover:b}=c;b==="cart"||b==="foot"||b==="sand"?d(c,b):u(c)}for(let c of e.verge)d(c,"verge");for(let c of e.ways)d(c,"sand");function h([c,b,m],y){let x=y?3.5+m:1.05+m;is([[c,b]],x,(w,A,I)=>{let z=Math.hypot(c-A,b-I)-m,R=w*4;if(!(z>x||!r[R+3])){if(y){let P=an(1-z/3.5);n[w]=Math.max(n[w],ss(P)),r[R]=Math.round(r[R]*(1-P*.68)),r[R+1]=Math.round(r[R+1]*(1-P*.67)),z<.62&&(i[w]|=Q1)}else z<.28&&(i[w]|=go);l[w]=Math.min(l[w],Math.max(0,z)*(y?.83:1.86))}})}for(let c=0;c<bo;c++)l[c]<.51&&(i[c]=go);for(let c of e.stems)h(c,!0);for(let c of o)h(c,!1);for(let c=0;c<bo;c++){let b=c*4;if(!r[b+3]){i[c]=go;continue}let m=l[c];m<2.1&&(r[b]=Math.round(r[b]*an(m/.93)),r[b+3]===128&&(r[b+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:r,shelter:n,blocked:i}}var as={"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var Nc={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var Oc=e=>e.map(([o,r])=>[o,r]),No=e=>Oc(as[e]),Qn=[816.07,-323.04],of=[869.8,-402.6],tr=[[Qn,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],of]],cs=e=>Oc(Nc[e]),Vc=cs("R04"),$c=cs("R06"),nf=cs("R03"),yu=cs("R01");function Gc(e,o){return o<-300&&o>-432&&e>680&&he(nf,e,o)<1.9||e>671&&e<907&&o<-24&&o>-442&&(he(Vc,e,o)<et["T08.03"]/2+.53||e>795&&o<-301&&tr.some(r=>he(r,e,o)<(et["T09.03"]+et["T09.05"])/2))?!0:e>545&&e<813&&o<11&&o>-107&&he($c,e,o)<(e<721?4.7:1.75)}var fs=No("Z03-B1"),Ri=.14,rf=et["T08.04"],[er,or]=fs.slice(7,9),ls=(rf+Ri)*.5/to(er,or),Hc=[Xe(Qn,[(er[0]-or[0])*ls,(er[1]-or[1])*ls]),Xe(Qn,[(or[0]-er[0])*ls,(or[1]-er[1])*ls])],sf=No("Z03-O1"),hs=sf.map(e=>Xe(e,[5.33,-11.65]));function af(e){let[o,r]=hs,n=et["T08.01"],i=et["T08.02"],l=to(o,r)/6-i,f=Hn(hs,i+l),u=ft(kt.plaster,.94);for(let[d,h]of f.entries()){if(d%3===0){let[m,y,x]=e.at(h);e.mesh.box([m,y,x+.414],[l*2.7,l*2.95,n+.153],u),e.mesh.box([m,y,x+n+.033],[.422,.422,.116],kt.stone),e.mesh.box([m,y,x+n+.115],[.329,.329,.054],u)}else e.post(h,n+.016,l);if(!d)continue;let c=f[d-1],b=.124;for(let m of[b,n-.053])e.rod(e.at(c,m),e.at(h,m),.052);for(let m=0;m<5;m++){let y=eo(c,h,(m+.5)/5),x=w=>{let A=w*Math.PI/6,I=.192*Math.cos(A)/to(c,h);return e.at(Xe(y,[I*(h[0]-c[0]),I*(h[1]-c[1])]),n*.523+.212*Math.sin(A))};for(let w=0;w<12;w++)e.rod(x(w),x(w+1),.023);e.rod(e.at(y,b),e.at(y,n*.523-.21),.029),e.rod(e.at(y,n*.523+.21),e.at(y,n-.051),.029)}}e.walls.push(Gn(o,r,.282))}function cf(e,o){let r=et["T05.01"],n=[.689,.579,.443],i=Hn(o,.544),a=i.map((l,f)=>{let u=i[Math.max(0,f-1)],d=i[Math.min(i.length-1,f+1)],h=f?ts(u,l,1):ts(l,d,1),c=f===i.length-1?h:ts(l,d,1),[b,m]=Xe(h,c),y=r*.5/(b*h[0]+m*h[1]);return[Xe(l,[-b*y,-m*y]),Xe(l,[b*y,m*y])]});for(let l=1;l<i.length;l++){let[f,u]=a[l-1],[d,h]=a[l],c=l%6===0||o.length>2&&l<6?.021:.063;e.cap([e.at(f,.022),e.at(d,c),e.at(h,c),e.at(u,.022)],.134,ft(n,1+.046*Math.sin(l*19))),c>.05&&e.rod(e.at(d,.058),e.at(h,.058),.033,ft(kt.wood,1.05),ot.wood);for(let[b,m]of[[f,d],[u,h]])e.rod(e.at(b,.063),e.at(m,.063),.076,kt.plaster,ot.wood)}}function lf(e){let o=No("Z02-S2"),r=tr[1].at(-1),n=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...o.slice(1).map((a,l)=>[o[l],a]),[[875,-387],[873,-399]]];for(let a of n){let l=Hn(a,1.37);for(let[f,u]of l.entries()){if(f%11>=7||to(u,r)<2.9)continue;let d=Xe(u,[2+Math.sin(f*7)*.78,Math.cos(f*3)*.65]),h=e.at(d,-.184),c=[h[0]+Math.cos(f)*.092,h[1]-.12,h[2]+.281+Math.sin(f*11)*.065],b=ft(kt.stone,.68+.23*Math.cos(f*7));e.mesh.tube(h,c,.87,.41,b,ot.matte,6),e.mesh.tube(c,[c[0]+.12,c[1]-.09,c[2]+.087],.41,0,b,ot.matte,6)}}let i=et["T09.04"];for(let[a,l]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let f=-4;f<=4;f++){let u=Xe(l,[Math.cos(a*11+f)*.654,f*.61]),d=e.at(u,-.094),h=[d[0]-.064,d[1]+.137,d[2]+i*(.84+.25*Math.cos(a*8+f))],c=[.275+.052*Math.sin(a+f),.364+.068*Math.cos(f),.143];e.mesh.tube(d,h,.51,.339,c,ot.matte,5),e.mesh.tube(h,[h[0]+.17,h[1],h[2]+.18],.339,0,ft(c,1.19),ot.matte,5)}}function Xc(e){let o=[790,-235],r=new rn(o,e);af(r);let n=et["T08.01"],i=eo(hs[1],fs[1],.12);for(let l of[.154,n-.031])r.rod(r.at(hs[1],l),r.at(i,l),.047);Mi(r,[i,...fs.slice(1,8),Hc[0]],n,2.38,kt.iron,8,Ri),Mi(r,[Hc[1],...fs.slice(8)],n,2.38,kt.iron,8,Ri);for(let l of tr)cf(r,l);let a=xe(tr[1].at(-1),0,et["T05.05"],et["T05.05"]);return r.cap(a.map(l=>r.at(l,.031)),.106,[.644,.563,.431]),lf(r),{key:"volga-rail",source:o,triangles:60364,extent:[108,196],angle:0,centre:o,floor:0,walls:r.walls,data:r.mesh.data}}var we=[.725,.646,.516],cn=[.647,.565,.454],ue=[.847,.783,.672],Wc=[.673,.417,.294],Yc=[.275,.326,.298];function ff(e){let{edge:o,top:r,opening:n}=Dt,i=36;function a(f,u,d=0,h=0){let c=Math.PI*(u/i-.5),b=Math.sin(c)*n;return[f*(o+h),b+d*Math.sin(c),xi(f*o,b)-r+d*Math.cos(c)]}let l=f=>[f[0],f[1],-.36];for(let f=1;f<=i;f++){let u=ft(we,.876+.09*Math.sin(f*37));e.quad(a(1,f-1),a(-1,f-1),a(-1,f),a(1,f),u);for(let d of[-1,1]){let h=a(d,f-1),c=a(d,f);e.quad(h,c,l(c),l(h),cn);let b=a(d,f-1,0,.126),m=a(d,f,0,.126),y=a(d,f-1,.57,.126),x=a(d,f,.57,.126);e.quad(b,m,x,y,ft(ue,.92+.076*Math.sin(f*3.47))),e.quad(h,c,m,b,we),e.quad(y,x,a(d,f,.57),a(d,f-1,.57),cn)}}}function hf(e,o){let{edge:r,clear:n,start:i,end:a}=Dt,l=r-n,f=o*(r+n)*.5,u=a-i,d=(i+a)/2;e.box([f,d,.096],[l*.939,u,.204],we);for(let h of[.323,.931,1.05])e.box([f,d,h],[.086,u,.072],kt.iron,ot.iron);for(let h=0;h<=16;h++){let c=i+.29+(u-.58)*h/16;if(h%4===0?(e.box([f,c,.552],[l*.89,.48,1.113],ue),e.box([f,c,1.13],[l,.569,.105],we),e.box([f,c,1.204],[l*.8,.486,.072],ue)):e.box([f,c,.656],[.121,.121,.986],kt.iron,ot.iron),h!==16)for(let b=1;b<=10;b++){let m=c+b*(u-.58)/176;e.box([f,m,.619],[.039,.039,.693],kt.iron,ot.iron)}}}function Kc(){let e=new _t,{edge:o,start:r,end:n,opening:i}=Dt;e.box([0,(r+n)/2,-.216],[2*o,n-r,.44],we),e.box([0,(r+n)/2,-.497],[2*o+.332,n-r,.176],ue);for(let a of[-1,1]){let l=a>0?n:r,f=Math.abs(l)-i,u=(l+a*i)/2;e.box([0,u,-6.2],[2*o,f,11.413],cn);for(let d of[-1,1]){let h=d*(o+.084);e.box([h,u,-1.03],[.265,f,.39],we),e.box([h,u,-.745],[.36,f,.213],ue);for(let c=0;c<20;c++){let b=-1.426-c*.449;e.box([d*(o+.016),u,b],[.14,f-.025,.435],ft(we,.94+.051*Math.sin(c*23+a)))}e.box([h,a*(i+.276),-8.67],[.29,.552,4.09],ue),e.box([h,a*(i+.483),-6.64],[.46,.96,.287],we)}hf(e,a)}return ff(e),{key:"volga-stone",source:[663.8,19.1],extent:[20.55,26.9],triangles:2512,centre:jo,angle:Co,floor:Dt.top,walls:[],data:e.data}}function uf(e,o,r){let n=et["T25.05"];for(let i of[-1,1]){e.box([o+i*.437,0,r+n*.404],[.095,.978,n*.81],kt.chalk,ot.wood);for(let a=0;a<5;a++){let l=r+.157+a*.326;e.tube([o+i*.49,-.466,l+.107],[o+i*.49,.466,l-.11],.069,.069,kt.iron,ot.wood,5)}e.triangle([o-.497,i*.49,r+n*.804],[o+.497,i*.49,r+n*.804],[o,i*.49,r+n-.042],kt.chalk,ot.wood),e.quad([o,-.584,r+n],[o,.584,r+n],[o+i*.595,.584,r+n*.799],[o+i*.595,-.584,r+n*.799],Yc,ot.iron)}e.box([o,.466,r+n*.405],[.911,.07,n*.805],kt.wood,ot.wood),e.box([o,.418,r+.733],[.671,.05,1.388],ft(kt.wood,.32),ot.wood)}function df(e,o){let r=et["T26.03"],n=et["T25.06"],i=Dt.top-$n.base,a=-o-r/2;e.box([a,0,i-.179],[r+.061,n,.356],ft(kt.wood,.82),ot.wood);for(let l of[-1,1]){e.box([a,l*n*.478,i+.795],[r,.069,.11],kt.iron,ot.iron),e.tube([-o,-l*n*.358,i-3.61],[-o-r*.79,-l*n*.358,i-.19],.127,.127,kt.wood,ot.wood);for(let f=0;f<7;f++)e.box([-o-f*r/6,l*n*.478,i+.39],[.071,.071,.891],kt.iron,ot.iron)}uf(e,a-.725,i)}function pf(e,o,r){let i=Dt.top-$n.base+2.69;e.box([o,0,i-1.355],[.22,2*1.77,2.77],Wc);for(let a=1;a<=20;a++){let l=(f,u,d)=>[d,Math.cos(f*Math.PI/20)*u,i+Math.sin(f*Math.PI/20)*u];e.triangle([o+.121,0,i],l(a,1.77,o+.121),l(a-1,1.77,o+.121),Wc),e.quad(l(a-1,1.77,o+.21),l(a,1.77,o+.21),l(a,1.77+.383,o+.21),l(a-1,1.77+.383,o+.21),ft(ue,a%2?.92:1))}for(let a of[-1,1])e.box([o,a*(1.77+.196),i-1.406],[.419,.387,2.842],ue);for(let a=1;a<23;a++){let l=a*.186-2.706,f=l<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-l*l));f>0&&e.box([o+.136,0,i+l],[.033,f*2,.011],cn)}e.box([-o,0,i-1.27],[.319,1.639,2.656],ft(kt.wood,.58),ot.wood);for(let a of[i-.37,i-2.13])e.box([-o-.177,0,a],[.09,1.64,.073],kt.iron,ot.iron);for(let a of[-1,1])e.box([-o-.08,a*.899,i-1.27],[.31,.182,2.793],we);e.box([-o,0,i+.147],[.531,2.239,.21],ue);for(let a of[-1,1])for(let l of[-.57,0,.57])e.box([l*o,a*r,2.76],[.71,.196,1.014],cn),e.box([l*o,a*(r+.107),2.556],[.353,.04,.647],kt.iron)}function Zc(){let{width:e,depth:o,u:r,v:n}=$n,i=Pc(r,n),a=new _t,f=(Math.min(e,o)+.84)*.5*Math.tan(et["T25.03"]*Math.PI/180),u=et["T25.04"]-f,d=e*.5,h=o*.5;a.box([0,0,(u-1.55)/2],[e,o,u+1.55],ft(ue,.938)),a.box([0,0,-.094],[e+.491,o+.491,2.29],we);for(let[c,b,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[u-.52,.425,.416],[u-.178,.289,.714]])a.box([0,0,c],[e+m,o+m,b],c>4?ue:we);for(let c of[-1,1]){for(let b of[-1,1]){a.box([c*(d-.461),b*(h-.461),u*.48],[1.227,1.227,u*.96],we);for(let m of[1.328,5.48,10.5,u-.691])a.box([c*(d-.461),b*(h-.461),m],[1.391,1.391,.304],ue)}for(let b of[7.705,12.676])for(let m of[-1,0,1]){let y=b>11?1.179:1.689;for(let x of[0,1]){if(!x&&m===0&&b<10)continue;let w=c*(x?h:d),A=(I,z,R,P,D)=>{let L=x?[m*4.06,w+c*I,b+P]:[w+c*I,m*4.06,b+P];a.box(L,x?[R,z,y]:[z,R,y],D)};A(.016,.16,1.19,0,cn),A(.102,.039,.897,0,ft(kt.panes,.716));for(let I of[-.272,0,.272])a.box(x?[m*4.06+I,w+c*.142,b]:[w+c*.142,m*4.06+I,b],[.045,.045,y+.023],kt.iron,ot.iron);a.box(x?[m*4.06,w,b-y*.5]:[w,m*4.06,b-y*.5],x?[1.38,.331,.15]:[.331,1.38,.15],ue)}}}return pf(a,d,h),df(a,d),vi(a,[0,0,u],e+.84,o+.84,f,Yc),{key:"volga",source:[698,2.8],extent:[13.88,13.46],triangles:2716,centre:i,angle:Co,floor:$n.base,walls:[xe(i,Co,e+.52,o+.52)],data:a.data}}var nr=new Map([[Qr.key,Rc],["volga-stone",Kc],["volga",Zc],["volga-rail",Xc],["pillar-1829",jc],["garden-basin",Cc]]);var Si=[1911,1962,2026],mf=Si[0];var bf=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],Jc=["cover","reflection","landlight","walls"],gf=e=>Jc.some(o=>o===e),yf=[...bf.filter(e=>!gf(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],vf=["mesh.bin.gz","scene.json",...Jc.map(e=>`${e}.webp`)],xf=["placements.json.gz","survey.json"];function Qc(e,o){return e===mf?o:`${e}-${o}`}var wf=[...yf,...Si.flatMap(e=>vf.map(o=>Qc(e,o)))],ju=[...wf,...Si.flatMap(e=>xf.map(o=>Qc(e,o)))];function je(e,o){if(!e)throw new Error(`Повреждены данные участка (${o}).`)}function Mf(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Tf(e,o=1,r=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=o&&e<=r}function kf(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function us(e,o){return Array.isArray(e)&&e.length===o&&e.every(kf)}function t0(e){if(!Mf(e)||!Tf(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&us(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let n of e.opaque)if(!us(n,6)||n[4]>=n[5]||Math.hypot(n[0]-n[2],n[1]-n[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let o=0,r=e.points;for(let n=0;n<r.length;n++){let i=r[n],a=r[(n+1)%r.length];if(!us(i,2)||!us(a,2)||i[0]===a[0]&&i[1]===a[1])return!1;o+=i[0]*a[1]-a[0]*i[1]}return o>1e-5}var e0={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},Bu=Object.keys(e0),qt=class extends Error{code;phase;meta;constructor(o,r,n={},i=e0[o]){super(i),this.code=o,this.phase=r,this.meta=n}};function vo(e,o,r,n={}){return e instanceof qt?(e.meta={...n,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new qt("TIMEOUT",r,n):new qt(o,r,n)}function ds(e,o,r){let n=e.status,i={asset:o,status:n,expectedVersion:r.slice(0,16)};if(n!==200)throw new qt(n===410?"HTTP_410":n===404?"HTTP_404":"HTTP_OTHER","fetch",i);if(!e.body)throw new qt("FETCH","fetch",i);if(e.headers.get("content-type")?.includes("text/html"))throw new qt("MIME","fetch",i);if(/\.(gz|bin)$/.test(o)&&e.headers.has("content-encoding"))throw new qt("GZIP_STREAM","unpack",i);return e.body}function o0(e){let o=r=>{throw new qt(r,"capabilities")};globalThis.isSecureContext||o("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||o("CRYPTO"),globalThis.DecompressionStream||o("GZIP_API"),globalThis.createImageBitmap||o("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&o("STREAM_API"),e&&!AbortSignal.any&&o("ABORT_ANY")}function n0(e){let o=document.getElementById("launch-help"),r=o?.dataset.build??null,n=document.querySelectorAll("a[data-check]"),i=performance.now(),a=!1,l=null,f=null,u=!1;if(document.documentElement.dataset.client="started",o){delete o.dataset.problem;let h=o.querySelector("button");h&&(h.hidden=!0);let c=o.querySelector("span");c&&(c.textContent="Долго загружается?")}function d(h,c){let b=c?.meta,m={route:e,build:r,phase:h,code:c?.code??null,asset:b?.asset??null,expectedVersion:b?.expectedVersion??null,status:b?.status??null,elapsedMs:Math.round(performance.now()-i),bytes:b?.bytes??null,year:l,restored:f,firstFrame:a};for(let y of n)y.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return d("script"),{begin(h){i=performance.now(),a=!1,l=h??null,f=null,o&&(o.hidden=!1),d("capabilities")},stage(h){d(h)},scene(h,c=!1){l=h,f=c,d("fetch")},ready(h){a&&l===h&&!u||(u=!1,a=!0,l=h,o&&(o.hidden=!0),d("ready"))},fail(h,c){u=!0,c!==void 0&&(l=c),d(h.phase,h);let b=h.meta.asset;return h.message+" ["+h.code+(b?" · "+b:"")+"]"}}}var Af=new TextDecoder("utf-8",{fatal:!0});function r0(e){try{return JSON.parse(Af.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function s0(e,o,r){let n={asset:r,expectedVersion:o.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==o.bytes)throw new qt("SIZE","integrity",n);let i=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new qt("CRYPTO","integrity",n)})):httpHash(new Uint8Array(e));if(Array.from(i,l=>l.toString(16).padStart(2,"0")).join("")!==o.sha256)throw new qt("HASH","integrity",n);return e}async function Fi(e,o){let r=new Uint8Array(o),n=e.getReader(),i=0;try{for(;;){let a=await n.read();if(a.done)break;if(i+a.value.byteLength>o)throw await n.cancel(),new qt("SIZE","integrity",{bytes:i+a.value.byteLength});r.set(a.value,i),i+=a.value.byteLength}}finally{n.releaseLock()}return i===o?r.buffer:r.slice(0,i).buffer}async function i0(e,o){return Fi(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),o)}var Pi=[245,-474,710,684],rr=2,[Ef,Rf,Sf,a0]=Pi,Oo=Sf*rr,sr=a0*rr+ie,ir=4*Oo*(sr-ie),c0=(e,o)=>{let r=Math.floor((e-Ef)*rr),n=Math.floor((o-Rf)*rr);return r<0||r>=Oo||n<0||n>=rr*a0?-1:r+n*Oo},Ku=[[729,-252],[740,-249],[756,-256],Xt(50,19),Xt(50,4),[790,-269],[797.2,-270]],Zu=No("Z06-R3"),Ff=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],Ju=[[Xt(36,-14),[794.8,-298.9],[802,-300.5]],[Xt(21,-14),[790,-313.4],[798,-320]],[Xt(0,-14),[780,-331.24],[790,-340]],[Ff[2],[793,-396],[811.8,-409]]],Pf=[...No("Z04-R2")];Pf[0]=[459.3,-291.1];var ln={west:-490,south:-1400,pitch:3.5,width:637,height:681};var ed=et["T02.01"],ar=ln.width*ln.height;function l0(e){if(e.byteLength!==ar*2)throw new Error("Изменилась сетка рельефа Стрелки.");let o=new DataView(e),r=new Float32Array(ar),n=0;for(let i=0;i<r.length;i++)n=(i%ln.width?n:0)+o.getInt16(i*2,!0)<<16>>16,r[i]=n*.001;return r}function f0(e,o,r){let{west:n,south:i,pitch:a,width:l,height:f}=ln,u=(o-n)/a,d=(r-i)/a,h=Math.floor(u),c=Math.floor(d);if(!(h>=0&&c>=0&&h<l-1&&c<f-1))return null;let b=h+c*l,m=u-h,y=d-c;return(1-Math.max(m,y))*e[b]+Math.min(m,y)*e[b+l+1]+Math.abs(m-y)*e[b+(m>y?1:l)]}var od=[{id:"K1",origin:[846,-543],azimuth:75,width:et["T03.01"],rise:et["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:et["T03.02"],rise:et["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:et["T03.03"],rise:et["T03.08"]}],nd=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:et["T07.01"],apron:et["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:et["T07.02"],apron:et["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:et["T07.03"],apron:et["T07.06"]}];function zf(e){let o=ar*2;je(e.byteLength>o+ir,"покрытия Стрелки");let r=new Uint8Array(e,o,ir),n=r0(e.slice(o+ir));je(n&&typeof n=="object"&&"version"in n&&n.version===4&&"linden"in n&&"members"in n&&"retired"in n&&"barriers"in n,"план Стрелки");let i=new Map;je(n.members&&typeof n.members=="object"&&!Array.isArray(n.members),"ключи Стрелки");let a=new Set,l=c=>{je(Array.isArray(c)&&c.length===3&&c.every(Number.isSafeInteger),"интервал Стрелки");let[b,m,y]=c;return je(b>0&&b<1e5&&!a.has(b)&&m>=0&&y>m&&y<=16777216&&m%3===0&&y%3===0,"привязка Стрелки"),a.add(b),[b,m,y]};for(let[c,b]of Object.entries(n.members))je(/^[a-z][a-z0-9-]{0,85}$/.test(c),"ключ Стрелки"),i.set(c,l(b));je(Array.isArray(n.retired),"замены Стрелки");let f=n.retired.map(l),u=0;for(let[,c,b]of[...i.values(),...f].sort((m,y)=>m[1]-y[1]))je(c>=u,"пересечение интервалов Стрелки"),u=b;let{barriers:d,linden:h}=n;return je(Array.isArray(h)&&h.length===2&&h.every(c=>Number.isSafeInteger(c)&&c>=0&&c%3===0)&&h[0]!==h[1],"модель липы"),je(Array.isArray(d)&&d.length<8192&&d.every(t0),"границы Стрелки"),{values:l0(e.slice(0,o)),paving:r,members:i,retired:f,barriers:d,linden:h}}var ps="district.bin.gz";async function h0(e){let r=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!r||Number(r[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let n={sha256:r[1],bytes:Number(r[2])},i={asset:ps,expectedVersion:n.sha256.slice(0,16)},a;try{let f=await fetch("/yaroslavl-walk/"+ps+"?v="+i.expectedVersion,{credentials:"omit",redirect:"error",signal:e});a=await Fi(ds(f,ps,n.sha256),n.bytes)}catch(f){throw e.aborted&&e.reason?.name==="TimeoutError"?new qt("TIMEOUT","fetch",i):(e.throwIfAborted(),vo(f,"FETCH","fetch",i))}let l=await s0(a,n,ps);e.throwIfAborted();try{let f=await i0(l,ar*2+ir+1048576);return zf(f)}catch(f){throw vo(f,"GZIP_STREAM","unpack",i)}}function If(){let e=[];for(let o of[-1,1])for(let r of[0,1]){let n=1+r+ +(o>0)*2;for(let i=0;i<23;i++){let a=i%2===0,f=Math.floor(i/2)/(a?11:10),u=r?sn+8.5:a?18:10,d=r?ns-(a?18:12):sn-8.5,h=n*23+i,c=u+f*(d-u)+Math.cos(h*11.147)*1.75,b=(a?18.9:9.84)+Math.sin(h*7.1)*1.27,m=9.45+1.15*Math.sin(h*4.29);e.push({root:Wt(b*o,c),width:m,height:13.6+1.85*Math.cos(h*5.52),angle:h*2.39%(2*Math.PI),group:n})}}return e}var zi=If(),_f=et["T09.03"],Df=et["T09.02"],u0=[[812,-315],[815,-333],[820,-349],[823,-365],[816,-378]],Lf=u0.map((e,o)=>({root:o===0?[811.87,-313.17]:o===4?[821.1,-361.7]:[814.31+1.42*(o-1),-334.54-Df*(o-1)+.234*Math.sin(o*7)],width:_f*(1+.04*Math.sin(o*8)),height:et["T09.01"]*(1-.073*Math.sin(o*9)**2),angle:o*1.21,group:0}));function ms(e,o){if(!(e<810||e>825||o<-380||o>-310))return Lf[u0.findIndex(([r,n])=>Math.abs(e-r)<.02&&Math.abs(o-n)<.02)]}function d0(e,o){if(e<295||e>569||o<-141||o>176)return!1;let[r,n]=Ti(e,o);return Math.abs(r)<35&&n>=-8&&n<=ns+8}var qf=as["Z04-20"].map(([e,o])=>[e,o]),p0=(e,o)=>e>448&&e<810&&o<-470&&o>-947&&he(qf,e,o,!0)>-18;function jf(e,o){return e>=380&&e<=1650&&o>=-1120&&o<=275}function m0(e,o,r,n){return n?jf(o,r):p0(o,r)||e==="gallery-rail"&&o>=310&&o<550&&r>-120&&r<153?!0:e==="garden-bench"&&(o>710&&r<-116&&r>-420||o>400&&o<494&&Math.abs(r)<67)}function b0(e,o,r){return r<=.18||Gc(e,o)||d0(e,o)||!!ms(e,o)||p0(e,o)||e>684&&e<1060&&o<-497&&o>-960||e>706&&e-o*.38>794&&e<1010&&o>-510&&r<1.6}var Cf=et["T03.05"],Bf=et["T03.04"]*.01,g0=`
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
  float width=mix(max(.04,slope)*${et["T36.01"].toFixed(2)},${(Cf*Bf).toFixed(4)},spit);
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
`;var gs=[628,-492,316,440],xo=2,y0=e=>Math.max(0,Math.min(1,e));function Ii([e,o,r,n]){let i=document.createElement("canvas");i.width=r*xo,i.height=n*xo;let a=i.getContext("2d",{willReadFrequently:!0});return a.setTransform(xo,0,0,xo,-e*xo,-o*xo),a.lineJoin=a.lineCap="round",a}function v0(e,o,r){let n=Ii(r);return n.drawImage(e,...o.origin,...o.grid.map(i=>(i-1)*o.cell)),n.getImageData(0,0,n.canvas.width,n.canvas.height).data}function x0(e,o,r,n,i,a,l){let[f,u,d,h]=a,c=Ii(a),b=Ii(a),{plan:m,forms:y,meta:x}=e,w=o.positions;function A(N){c.beginPath();for(let[G,B]of N)c.lineTo(G,B)}let I={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let N of o.gardens)for(let[G,B]of m.gardens[N].plots)A(B),c.fillStyle=I[G]?`rgb(${I[G]},0,0)`:"blue",c.fill();for(let N of o.gardens)for(let[,G,B]of m.gardens[N].ways)A(B),c.globalCompositeOperation="destination-over",c.strokeStyle="lime",c.lineWidth=G+2.6,c.stroke(),c.globalCompositeOperation="source-over",c.strokeStyle="blue",c.lineWidth=G+.5,c.stroke();let z=new Map;for(let N=1;N<=x.count;N++){let G=N*16;if(r<w[G+11]||r>=w[G+15])continue;let B=w[G],C=w[G+1],O=n(N),Q=O[0],st=y.get(Q);if(!st||O[6]==="navigation"||Q==="reed")continue;let Y=st.radius*Math.max(w[G+4],w[G+5])+6;if(B+Y<f||B-Y>f+d||C+Y<u||C-Y>u+h)continue;if(["tree","garden","grove","avenue"].includes(O[6])||["garden-lime","orchard-apple","garden-spruce"].includes(Q)){let yt=Math.max(.35,w[G+4]*.24);b.fillStyle="rgba(0,255,0,.62)",b.beginPath(),b.arc(B,C,3+yt,0,7),b.fill(),c.fillStyle="blue",c.beginPath(),c.arc(B,C,yt,0,7),c.fill();continue}if(!z.has(Q)){let yt=1/0,Pt=1/0,Rt=-1/0,Yt=-1/0,pt=st.data;for(let Kt=0;Kt<pt.length;Kt+=4)yt=Math.min(yt,pt[Kt]),Pt=Math.min(Pt,pt[Kt+1]),Rt=Math.max(Rt,pt[Kt]),Yt=Math.max(Yt,pt[Kt+1]);z.set(Q,[yt,Pt,Rt-yt,Yt-Pt])}let[at,ct,nt,ht]=z.get(Q);if(nt*w[G+4]>80||ht*w[G+5]>80){c.save(),c.translate(B,C),c.rotate(w[G+3]),c.fillStyle=c.strokeStyle="blue",c.lineWidth=.6;let yt=st.data;for(let Pt=0;Pt<yt.length;Pt+=12){c.beginPath();for(let Rt=Pt;Rt<Pt+12;Rt+=4)c.lineTo(yt[Rt]*w[G+4],yt[Rt+1]*w[G+5]);c.closePath(),c.fill(),c.stroke()}c.restore();continue}let mt=(yt,Pt,Rt)=>{yt.save(),yt.translate(B,C),yt.rotate(w[G+3]),yt.fillStyle=Rt,yt.fillRect(at*w[G+4]-Pt,ct*w[G+5]-Pt,nt*w[G+4]+2*Pt,ht*w[G+5]+2*Pt),yt.restore()};c.globalCompositeOperation="destination-over",mt(c,1.1,"lime"),c.globalCompositeOperation="source-over",mt(c,.28,"blue");let gt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[Q];gt&&mt(b,5,`rgb(${gt},0,0)`)}let R=c.canvas.width,P=c.canvas.height,D=c.getImageData(0,0,R,P).data,L=b.getImageData(0,0,R,P).data,[U,V]=o.covers.map(N=>i.get(N)),Z=N=>U[N]+(V[N]-U[N])*o.blend;return(N,G)=>{let B=Math.floor((N-f)*xo),C=Math.floor((G-u)*xo);if(B<0||B>=R||C<0||C>=P)return;let O=4*(B+C*R);if(D[O+2])return;let Q=l?.(N,G);if(Q==="sealed")return;let st=o.surface.level(N,G);if(st<.28)return;let Y=y0(1-st/3),at=L[O+1]/255,ct=L[O]/255,nt=Q==="yard"?I.yard:D[O],ht=D[O+1]/255,mt=Z(O+1)-Z(O);if(!nt&&(mt<4||Z(O)>145))return;let gt=.5+.24*Math.sin(.63*N+.26*G+Math.sin(G))+.17*Math.sin(1.43*G-.76*N)+.09*Math.cos(3*N+G),Pt=ct?"waste":nt===120?"lawn":nt===40||nt===80?"garden":nt||ht?"yard":Y>.1?"bank":"meadow",[Rt,Yt,pt]=Uf[Pt],Kt=pt*(.18+.82*gt)*(1-.55*at)*(1-.77*ht)*(1-.94*ct)*(nt?1:y0(mt/14));return{type:Pt,density:Kt,wet:Y,wear:ht,shade:at,disturbed:ct,low:Rt,high:Yt,patch:gt}}}var Uf={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function w0(e,o,r){let n=Math.imul(e,73856093)^Math.imul(o,19349663)^Math.imul(r,83492791);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function _i({grid:e,origin:o,cell:r},n,i,a){let l=(i-o[0])/r,f=(a-o[1])/r,u=Math.floor(l)+e[0]*Math.floor(f),d=l%1,h=f%1,c=b=>Math.max(0,n[u+b]);return c(0)*(1-Math.max(d,h))+c(e[0]+1)*Math.min(d,h)+c(d>h?1:e[0])*Math.abs(d-h)}var Nf=`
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
}`,Of=`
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
}`;function Vf(){let e=document.createElement("canvas");e.width=e.height=64;let o=e.getContext("2d");for(let r=0;r<11;r++){let n=4+r*5.5,i=w0(r,1,7)*29;o.beginPath(),o.moveTo(20+r*2,64),o.quadraticCurveTo(n,30,n,i),o.quadraticCurveTo(n+3,30,26+r*2,64),o.fill()}return e}var ae=8;function $f(e,o){let r=1/0,n=1/0,i=-1/0,a=-1/0;for(let l=0;l<o*8;l+=8)r=Math.min(r,e[l]),i=Math.max(i,e[l]),n=Math.min(n,e[l+1]),a=Math.max(a,e[l+1]);return[r,n,i,a]}function Gf([e,o,r,n],i,a,l){let f=Math.max(0,e-i,i-r),u=Math.max(0,o-a,a-n);return f*f+u*u<=(l+.01)**2}var bs=class{tiles=new Map;constructor(o,r,n,i,a,l){this.gl=o,this.program=r,this.habitat=i,this.meta=a,this.surface=l,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=n(o,Vf())}tile(o,r){let n=o+","+r;if(this.tiles.has(n))return this.tiles.get(n);let i=this.gl,a=[],l=0,f=this.mobile?8:18;for(let b=0;b<f;b++){for(let m=0;m<ae*ae;m++){let y=o*ae+m%ae,x=r*ae+Math.floor(m/ae),w=V=>w0(y,x,b*7+V),A=y+w(1),I=x+w(2),z=this.habitat(A,I);if(!z||w(3)>=z.density)continue;let R=_i(this.meta,this.surface.values,A,I);if(R<.22)continue;let P=z.type==="meadow"||z.type==="bank"||z.type==="waste",D=w(4),L=z.type==="bank"&&D<.55?7:P&&D<.018?6:P&&D<.16?5:D>.86?4:Math.floor(w(5)*4),U=z.low+(z.high-z.low)*(.54*z.patch+.46*w(6));a.push(A,I,R-.012,U,w(0),L,z.wet,z.disturbed)}b===(this.mobile?1:3)&&(l=a.length/8)}let u=i.createVertexArray(),d=i.createBuffer();i.bindVertexArray(u),i.bindBuffer(i.ARRAY_BUFFER,d),i.bufferData(i.ARRAY_BUFFER,new Float32Array(a),i.STATIC_DRAW);for(let b=0;b<2;b++)i.enableVertexAttribArray(b),i.vertexAttribPointer(b,4,i.FLOAT,!1,32,b*16),i.vertexAttribDivisor(b,1);let h=l?$f(a,l):null,c={vao:u,buffer:d,middle:l,bounds:h,count:a.length/8,tx:o,ty:r};return this.tiles.set(n,c),c}draw(o,r){let n=this.gl,i=this.program,[a,l]=this.ranges;i.use(o,r.centre,r.span),r.street.bind(i),i.sampler("shade",3,r.shadows.depth),i.sampler("blades",5,this.card),n.uniform1f(i.at("time"),performance.now()*.001),n.uniform2fv(i.at("ranges"),this.ranges);let[f,u]=o.eye,d=(c,b)=>Math.hypot((c+.5)*ae-f,(b+.5)*ae-u);for(let[c,b]of this.tiles)d(b.tx,b.ty)>l+18&&this.drop(c,b);let h=!1;for(let c=Math.floor((f-l)/ae);c<=Math.floor((f+l)/ae);c++)for(let b=Math.floor((u-l)/ae);b<=Math.floor((u+l)/ae);b++){let m=d(c,b);if(m>l+6)continue;let y=(c+.5)*ae-f,x=(b+.5)*ae-u,w=Math.abs(y*o.right[0]+x*o.right[1]),A=y*o.forward[0]+x*o.forward[1];if(Math.abs(o.forward[2])<.5&&w>o.horizontal*(A+12)+7)continue;let I=this.tile(c,b);I.count&&(n.bindVertexArray(I.vao),m<a+6&&(n.uniform1i(i.at("card"),0),n.drawArraysInstanced(n.TRIANGLES,0,this.mobile?108:180,I.count),h=!0),m>a*.68-6&&I.bounds&&Gf(I.bounds,f,u,l)&&(n.uniform1i(i.at("card"),1),n.drawArraysInstanced(n.TRIANGLES,0,6,I.middle)))}return n.bindVertexArray(null),h}drop(o,r){this.gl.deleteBuffer(r.buffer),this.gl.deleteVertexArray(r.vao),this.tiles.delete(o)}dispose(){for(let[o,r]of this.tiles)this.drop(o,r);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function M0(e,o,r,n,i){return new e(o,r+n+i+Nf,r+Of)}var T0="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",Hf={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},cr=[.125,.16,.17],ce=[.718,.686,.621],k0=[.71,.535,.248],Di=[.252,.145,.082];function Xf(e){let o=[.861,.831,.736],r=14.866-.59;e.box([0,13.016,r],[18.2,.548,.928],o);for(let n of[r-.456,r+.456])e.box([0,13.291,n],[18.26,.105,.061],ce);for(let[n,i]of[...T0].entries()){if(i===" ")continue;let a=(T0.length-1-2*n)*.302,l=f=>[a+(.5-Number(f[0])/5)*.352,13.329,r-.277+Number(f[1])*.083];for(let f of Hf[i].split("|")){let u=f.split(" ").map(l);for(let d=1;d<u.length;d++)e.tube(u[d-1],u[d],.033,.033,[.246,.188,.107],ot.iron,5)}}}var Me={back:9.9,depth:1.36,halfWidth:1.46};function Li(e){let o=new _t,{back:r,depth:n,halfWidth:i}=Me,a=et["T14.05"],l=et["T14.06"];for(let u=0;u<a;u++){let d=n-u*.242,h=(u+1)*l,c=2*(i-.042*u);o.box([0,r+d/2-.035,h-.117],[c,d,.19],ft(ce,.84+.034*u)),o.box([0,r+d/2,h-.018],[c+.025,d,.036],ce)}for(let u of[-1,1]){let d=u*.547;if(o.box([d,r+.04,1.52],[1.08,.12,1.91],Di,ot.wood),o.box([u*1.14,r+.1,1.51],[.14,.2,2.025],ce),!!e){for(let h of[1.01,1.91])o.box([d,r+.119,h],[.85,.052,.654],ft(Di,1.58),ot.wood),o.box([d,r+.146,h],[.74,.039,.546],ft(Di,.75),ot.wood);o.box([u*.102,r+.141,1.464],[.071,.048,.29],k0,ot.iron),o.tube([u*.102,r+.16,1.464],[u*.102,r+.26,1.464],.035,.059,k0,ot.iron)}}let f=r+et["T14.04"];for(let u of[-1,1]){let d=u*1.676;o.quad([0,r-.08,3.126],[d,r-.08,2.708],[d,f,2.708],[0,f,3.126],cr,ot.iron),o.tube([d,r,2.718],[d,f,2.718],.073,.073,cr,ot.iron),o.tube([d,f,2.718],[0,f,3.135],.056,.056,ft(cr,1.52),ot.iron),o.tube([u*1.369,r+.01,2.065],[u*1.369,f-.16,2.687],.04,.04,cr,ot.iron)}return o.triangle([-1.66,f-.04,2.717],[0,f-.04,3.126],[1.66,f-.04,2.717],ft(cr,1.31),ot.iron),e&&Xf(o),o}var Wf=2.02;function A0(){let e=new _t,o=et["T14.01"];for(let r=0;r<o;r++){let n=(r-(o-1)/2)*Wf;e.box([n,12.1,.476],[1.43,.88,.475],ce),e.turn(n,12.1,[[.68,.653,ce],[.82,.658,ce],[.93,.567,ce],[1.02,.593,ce],[1.11,.563,ce],[11.65,.43,ce],[11.824,.578,ce],[12.35,.67,ce]],12),e.box([n,12.1,12.515],[1.44,1.44,.36],ce)}return e}function E0(e,o,r){let n=e.createTexture();if(!n)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,Oo,sr),e.texSubImage2D(e.TEXTURE_2D,0,0,0,ee,ie,e.RGBA,e.UNSIGNED_BYTE,o.data),r&&e.texSubImage2D(e.TEXTURE_2D,0,0,ie,Oo,sr-ie,e.RGBA,e.UNSIGNED_BYTE,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}var Yf=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${yo.join(",")});
const vec4 districtBounds=vec4(${Pi.join(",")});
const vec2 sheets=vec2(${Oo}.,${sr}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${ee}.,${ie}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${ie}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,R0=Yf+`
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
`;var Nt=[.135,.151,.143],Vt=[.269,.246,.193],Te=[.727,.687,.589],S0=[.804,.772,.673],Vo=[.232,.155,.106],{wood:fn,glass:ys}=ot,vt=ot.iron,vs=1.029,xs=.815,hn={reach:.92,level:5.15,angle:1.139};function qi(e){let o=new _t;if(!e)return o.turn(0,0,[[-.14,.161,Te],[.9,.13,Te],[vs,0,Nt]],6),o;o.turn(0,0,[[-.14,.175,Te],[.085,.175,ft(Te,.6)],[.124,.16,Te],[.16,.158,ft(Te,.86)],[.187,.142,S0],[.763,.137,Te],[.773,.14,Vt,vt],[.86,.14,Nt,vt],[.87,.137,Vt,vt],[.92,.137,S0],[.938,.149,Nt,vt],[.971,.149,Vt,vt],[1.016,.057,Nt,vt],[vs,0,Vt,vt]],8);for(let r of[-1,1])o.tube([r*.11,0,xs],[r*.175,0,xs],.029,.025,Nt,vt,6);return o}function F0(){let e=new _t,o=(r,n)=>{let i=r*Math.PI/6,a=n*Math.PI/2+.785,l=.0096*Math.cos(a);return[(.064+l)*Math.cos(i),.0096*Math.sin(a),(.03+l)*Math.sin(i)]};for(let r=0;r<12;r++)for(let n=0;n<4;n++)e.quad(o(r,n),o(r,n+1),o(r+1,n+1),o(r+1,n),Nt,vt);return e}function P0(){let e=new _t;return e.tube([-.51,0,0],[.51,0,0],.017,.017,Nt,vt,5),e}function z0(){let e=new _t;e.turn(0,0,[[-.18,.18,Nt],[.14,.18,Nt],[.21,.12,Vt],[.65,.105,Nt],[.71,.077,Vt],[2.95,.048,Nt],[3.22,.164,Nt]]),e.turn(0,0,[[3.19,.25,Nt],[3.25,.25,Vt],[3.68,.301,[.695,.72,.69],ys],[3.692,.347,Nt],[3.742,.34,Vt],[3.938,.076,Nt],[4.032,0,Vt]],4);for(let o of[-1,1])for(let r of[-1,1])e.tube([.175*o,.175*r,3.239],[.217*o,.217*r,3.68],.022,.025,Nt,vt,4);return e}function ji(e){let o=new _t;o.turn(0,0,[[-.19,.166,Vo],[.13,.16,Nt,vt],[.23,.116,Vt,vt],[5.7,.079,Vo,fn],[5.82,.095,Nt,vt],[5.85,0,Vt,vt]],e?10:6);let r=hn.reach,n=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[r,0,5.89],[r,0,5.49]],i=(l,f)=>{for(let u=1;u<l.length;u++)o.tube(l[u-1],l[u],f,f,Nt,vt,6)};if(i(n,.029),e){i([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),i([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let l of[.48,.63,2.1,5.13,5.64])o.tube([0,0,l],[0,0,l+.073],.135-l*.007,.135-l*.007,Nt,vt,10)}let a=[.71,.737,.69];return o.turn(r,0,[[4.91,0,Nt],[4.964,.088,Vt,vt],[5.044,.182,a,ys],[5.171,.206,a,ys],[5.271,.157,a,ys],[5.288,.237,Nt,vt],[5.326,.24,Vt,vt],[5.379,.115,Nt,vt],[5.485,.09,Nt,vt],[5.516,0,Vt,vt]],e?12:6),o}function Kf(e,o){let a=[.74,.695,.566],l=[.225,.231,.229],f=(u,d)=>{let h=u/8,c=Math.max(0,1-h*h*13);return[d,1.527*h,4.12+.032+.39*(1-h*h)+.19*c-.08*(-1.128-d)]};e.box([-1.128,0,4.12],[.103,3.292,.102],a,vt);for(let u=-8;u<8;u++){let d=f(u,-1.128),h=f(u+1,-1.128);e.quad(d,f(u,0),f(u+1,0),h,l,vt),e.tube(d,h,.043,.043,a,vt,6),o&&u%3===0&&e.tube(d,f(u,0),.015,.015,Vt,vt,4)}for(let u of[-1,1]){let d=u*1.29;if(e.box([-.55,d,4.12],[1.1,.106,.094],Vt,vt),e.box([-1.034,d,.633],[.214,.214,.59],Te),e.tube([-1.034,d,.9],[-1.034,d,4.12],.07,.054,a,vt,8),e.tube([-1.034,d,3.54],[-1.034,.66*d,4.12],.028,.028,a,vt,6),e.tube([-1.034,d,3.54],[-.63,d,4.12],.028,.028,Vt,vt,6),!!o){for(let h of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,d,[[h-.058,.059,Vt],[h,.112,Vt,vt],[h+.038,.106,a,vt],[h+.075,.052,Vt,vt]],8);for(let[h,c,b]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=y=>{let x=y*Math.PI/6,w=b*(1.385-.069*y);return[-1.128,u*(h+w*Math.sin(x)),c-w*Math.cos(x)]};for(let y=0;y<15;y++)e.tube(m(y),m(y+1),.019,.019,a,vt,4)}e.tube([-1.128,0,4.12],[-1.128,u*.398,4.47],.025,.025,a,vt,5),e.tube([-1.128,u*.42,4.14],[-1.128,u*1.1,4.332],.02,.02,a,vt,5)}}if(o){for(let u=-10;u<=10;u++)e.tube([-1.128,u*.115,4.084],[-1.128,u*.115,3.971],.043,.01,a,vt,4);e.turn(-1.128,0,[[4.68,.061,Vt],[4.776,.077,a,vt],[4.887,0,a,vt]],8)}}function Ci(e){let o=new _t;for(let r=0;r<5;r++){let n=et["T16.09"]-.245*r,i=3.37-.115*r,a=et["T16.08"]*(r+1)/5;o.box([-.5*n+.05,0,a-.13],[n,i,.2],ft(Te,.81+r*.04)),o.box([-.5*n,0,a-.017],[n,i+.04,.034],Te)}o.box([-.194,0,1.786],[.298,2.2,2.82],ft(Vo,.57),fn),o.box([-.275,0,3.251],[.316,2.378,.201],ft(Te,.77));for(let r of[-1,1]){let n=r*1.134;o.box([-.237,n,1.785],[.346,.224,2.81],ft(Te,.9));let i=r*.508;if(o.box([-.371,i,1.765],[.055,.979,2.705],ft(Vo,1.31),fn),!e)continue;for(let[l,f]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])o.box([-.406,i,l],[.031,.779,f],ft(Vo,.79),fn),o.box([-.421,i,l],[.031,.715,f-.061],ft(Vo,1.6),fn),o.box([-.441,i,l],[.031,.602,f-.141],ft(Vo,1.23),fn);let a=[.689,.512,.266];for(let l of[1.374,1.588])o.tube([-.403,r*.092,l],[-.518,r*.092,l],.038,.033,a,vt);o.tube([-.518,r*.092,1.35],[-.518,r*.092,1.613],.026,.026,a,vt)}return Kf(o,e),o}function ro(e,o,r=[1,1,1],n=1,i=0){return{point:e,yaw:o,size:r,tint:n,pitch:i}}var I0=et["T17.03"]/vs;function Zf(e,o,r,n){let i=o[0]-e[0],a=o[1]-e[1],l=Math.hypot(i,a),f=et["T17.04"]+.012*Math.sin(n*2.4),u=h=>[e[0]+h*i,e[1]+h*a,e[2]+xs*I0+(o[2]-e[2])*h-4*f*h*(1-h)];function d(h,c){let b=[];for(let m=0;m<h;m++){let y=(m+.5)/h,x=(o[2]-e[2]+4*f*(2*y-1))/h,w=Math.atan2(x,l/h),A=Math.hypot(l/h,x),I=c?A/.102:A;b.push(ro(u(y),r,[I,1,1],c&&m%2?-1:1,w))}return b}return{centre:u(.5),links:d(Math.round(l/.102),!0),line:d(10,!1)}}function lr(e,[o,r]){let n=e(o,r);if(n===null||!Number.isFinite(n)||n<.35)throw new Error("Unsupported square fixture");return[o,r,n]}function _0(e,o=!1){let r=[],n=[],i=[],a=[];for(let{a:B,b:C,spans:O,linked:Q}of ai){let st=Math.atan2(C[1]-B[1],C[0]-B[0]),Y;for(let at=0;at<=O;at++){let ct=B[0]+(C[0]-B[0])*at/O,nt=B[1]+(C[1]-B[1])*at/O,ht=lr(e,[ct,nt]),mt=Q?1:.73;i.push(ro(ht,st,[mt,mt,Q?I0:mt],.91+.12*(at*7%11)/10)),Q&&Y&&a.push(Zf(Y,ht,st,at-1)),Y=ht,n.push([ct,nt,.17*mt]),Q||r.push({host:"school",edge:[ct,nt,ct,nt,ii]})}Q&&r.push({host:"cathedral",edge:[...B,...C,.16]})}let l=ro(lr(e,ci.at),hn.angle),[f,u,d]=l.point;r.push({host:"tower",edge:[f,u,f,u,.16]}),n.push([f,u,.18]);let h={type:"pendant",x:f+hn.reach*Math.cos(l.yaw),y:u+hn.reach*Math.sin(l.yaw),z:d+hn.level},c=ro(lr(e,Hr.at),Hr.angle),b=Math.cos(c.yaw),m=Math.sin(c.yaw),y=(B,C)=>[c.point[0]-C*b-B*m,c.point[1]-C*m+B*b],x=et["T16.09"],w=[y(-1.72,0),y(-1.72,x),y(1.72,x),y(1.72,0)],A=x/2;r.push({host:"cathedral",edge:[...y(-1.72+A,A),...y(1.72-A,A),A]});let[I,z]=jn.lamp;function R([B,C]){if(o)return n.push([B,C,.18]),r.push({host:"school",edge:[B,C,B,C,.15]}),ro(lr(e,[B,C]),.33,[1,1,et["T14.09"]/4.032])}let P=R([I,z]),D=R(Gr),L=lr(e,Xt(0,Me.back)),U=ro([Cn.east,Cn.north,L[2]],Cn.angle),V=Me.depth/2,Z=Me.halfWidth-V,N=Me.back+V;r.push({host:"school",edge:[...Xt(-Z,N),...Xt(Z,N),V]});let G=[Xt(-Me.halfWidth,Me.back),Xt(Me.halfWidth,Me.back),Xt(Me.halfWidth,N+V),Xt(-Me.halfWidth,N+V)];return{posts:i,spans:a,pole:l,portal:c,steps:w,emitter:h,feet:n,barriers:r,lamp:P,opposite:D,door:U,treads:G}}var un=[.157,.19,.075],Bi=[.343,.415,.176],ws=[.644,.561,.307],fr=[.245,.175,.113];function Ms(e,o=!1){let r=new _t;for(let n=0;n<(e?11:5);n++){let i=n*2.39996,a=Math.cos(i),l=Math.sin(i),f=.17+.072*(n%6),u=1.04-.105*(n%5),d=(n%3===0?.034:.02)*(e?1:1.66),h=(R,P,D)=>[a*R-l*D,l*R+a*D,P],c=h(.025,-.056,-d),b=h(.025,-.056,d),m=h(f,u,0),y=ft(n%7===5?ws:Bi,1+n%4*.105);if(!e){r.triangle(c,b,m,un,ot.blade,y);continue}let x=u*(n%3===0?.74:.55),w=.77*d,A=h(f*.35,x,w),I=h(f*.35,x,-w),z=ft(y,.8);r.triangle(c,b,A,un,ot.blade,z),r.triangle(A,I,c,z,ot.blade,un),r.triangle(I,A,m,z,ot.blade,y);for(let R of[-1,1]){let P=R*.238+.056*Math.sin(n*12),D=[P,-.26,0],L=[P,.27,0],U=R<0?D:L;r.triangle([U[0]+a*d,U[1]+l*d,-.04],[U[0]-a*d,U[1]-l*d,-.04],[U[0]-l*.31,U[1]+a*.24,u*(.39+.22*(n%3))],un,ot.blade,ft(y,.93))}}if(o)for(let n of[-1,1]){let i=[n*.17,.07,1.12],a=[n*.22,.086,1.34];r.triangle([-.014,0,0],[.014,0,0],i,un,ot.blade,ws),r.triangle([i[0]-.025,.07,1.07],[i[0]+.025,.07,1.07],a,ws,ot.blade),r.triangle([i[0],.05,1.08],[i[0],.1,1.08],a,ws,ot.blade)}return r}function D0(){let e=new _t;for(let o=0;o<6;o++){let r=Math.sin(2.4*o),n=Math.cos(2.4*o),i=.56+.12*(o%4),a=[0,0,-.08],l=[.6*i*n,.6*i*r,.49],f=[i*n,i*r,.38+o*.095];for(let u of[-1,1]){let d=[l[0]+.138*r*u,l[1]-.138*n*u,.56];e.triangle(a,d,l,un,ot.blade,Bi),e.triangle(d,f,l,[.323,.43,.183],ot.blade,Bi)}}return e}function L0(){let e=new _t,o=[.53,.357,.159],r=[-.55,0,.085],n=[-.14,0,.056],i=[.47,.05,.164];for(let a of[-1,1]){let l=[-.093,a*.236,.118+a*.044];e.triangle(r,n,l,fr,ot.matte,o),e.triangle(n,l,i,o,ot.matte,ft(o,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],fr),e}function q0(){let e=new _t;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,fr,ot.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,fr,ot.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,fr,ot.wood,4),e}function j0(){let e=new _t,o=[.354,.274,.197],r=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([n,i,a,l,f])=>Array.from({length:7},(u,d)=>{let h=Math.PI*d/6;return[n,i-l*Math.cos(h),a+f*Math.sin(h)]}));for(let n=1;n<r.length;n++)for(let i=1;i<r[n].length;i++){let a=r[n-1],l=r[n];e.quad(a[i-1],l[i-1],l[i],a[i],ft(o,.83+.17*Math.sin(i*1.95+n*.48)),ot.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,o,ot.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,o,ot.wood,6),e}function C0(){let e=new _t,o=[.487,.436,.371],r=(n,i)=>{let a=n%6,l=Math.PI*a/3,f=i?.331:.524;return[Math.cos(l)*f+(i?.06:0),Math.sin(l)*f,i?.159+.063*(a%3):-.16]};for(let n=0;n<6;n++){let i=r(n,!1),a=r(n+1,!1),l=r(n+1,!0),f=r(n,!0),u=ft(o,.92+.09*(n%3));e.triangle(i,a,l,ft(o,.48),ot.matte,u),e.triangle(l,f,i,u,ot.matte,ft(o,.48)),e.triangle(f,l,[.06,0,.294],u)}return e}var re=8,hr={desktop:43,compact:29};function Ts(e,o,r){let n=Math.imul(e,73856093)^Math.imul(o,19349663)^Math.imul(r+Ge.from,83492791);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function B0(e,o,r,n,i,a=0){let l=[],f=r*re,u=n*re,d=i?hr.compact:hr.desktop,{data:h,shelter:c,blocked:b}=o,m=a===21?3:a===14||i?10:21;for(let y=f;y<f+re;y++)for(let x=u;x<u+re;x++)for(let w=0;w<m;w++){let A=st=>Ts(y,x,w*16+st),I=y+A(1),z=x+A(2),R=Uo(I,z);if(R<0||b[R]||h[4*R+3]<65)continue;let P=h[R*4]/255,D=c[R]/255,L=h[4*R+1]/255,U=.51+.24*Math.sin(1.74*I-.58*z+Math.cos(z))+.15*Math.sin(3.13*z+I)+.1*Math.cos(4.7*I-2.6*z),V=A(3),Z,N,G,B,C;if(V<P*(.08+1.54*U)*(1-.28*D)){let st=A(4)<.112+.44*D,Y=A(5)<.084&&P>.47;Z=st?"herb":Y?"head":"grass",B=(.022+.267*P*(.28+.72*U)*(.27+1.08*A(6)))*(st?.45:Y?1.23:1),N=st?.064+.114*A(7):.124+B*.78+A(7)*.144,G=N*(.6+.58*A(12)),C=st?12:w<3?d*(.75+.25*A(8)):w<10?13.5+7*A(8):8+6*A(8)}else if(w<7&&A(9)<D*(.64+.65*U))Z=A(4)<.143?"twig":"leaf",N=Z==="twig"?.12+.216*A(5):.055+.079*A(5),G=N*(.78+.21*A(6)),B=N,C=8+6*A(7);else if(w<6&&A(10)<(.104+L*.468)*(1-P*.85)*(.09+1.3*U))Z="gravel",N=.023+.106*A(4)**2,G=N*(.48+.38*A(5)),B=N*(.49+.53*A(6)),C=8+5*A(7);else continue;if(C<=a)continue;let O=e.level(I,z);if(O===null||!(O>.35))continue;let Q=(.76+A(0)*.435+.081*U)*(1-.21*D);l.push({kind:Z,...ro([I,z,O],A(11)*Math.PI*2,[N,G,B],Q),range:C})}if(a)return l;for(let[y,x,w]of e.stems){if(y<f||y>=f+re||x<u||x>=u+re)continue;let A=Uo(y,x),I=e.level(y,x);if(A<0||h[A*4+3]<65||b[A]&go||I===null||!(I>.35))continue;let z=Math.round(y*10),R=Math.round(x*10),P=Ts(z,R,0)*Math.PI*2,D=3+Math.floor(Ts(z,R,33)*3);for(let L=0;L<D;L++){let U=st=>Ts(z,R,L*8+st),V=P+L*2.39996+U(1)*.72,Z=w+.24+U(2)*.78,N=y+Z*Math.cos(V),G=x+Z*Math.sin(V),B=Uo(N,G),C=e.level(N,G);if(B<0||b[B]&go||C===null||Math.abs(C-I)>.16)continue;let O=!0;for(let st=1;st<6;st++){let Y=st/6,at=y+(N-y)*Y,ct=x+(G-x)*Y,nt=e.level(at,ct);if(nt===null||Math.abs(nt-I-(C-I)*Y)>.025||b[Uo(at,ct)]&go){O=!1;break}}if(!O)continue;let Q=Math.atan2(C-I,Z);l.push({kind:"root",...ro([y,x,I],V,[Z,.57+U(3)*.62,.65+U(4)*.39],.91+.28*U(5),Q),range:14})}}return l}var Jf={post:()=>qi(!0),postFar:()=>qi(!1),pole:()=>ji(!0),poleFar:()=>ji(!1),portal:()=>Ci(!0),portalFar:()=>Ci(!1),link:F0,cable:P0,grass:()=>Ms(!0),head:()=>Ms(!0,!0),meadow:()=>Ms(!1),herb:D0,gravel:C0,leaf:L0,twig:q0,root:j0,lamp:z0,lyceum:()=>Li(!0),lyceumFar:()=>Li(!1)},Ni=`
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
`,U0=`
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
`,N0=`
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
`,ks=11,Ui=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(ks*16);allocated=0;cursor=0;constructor(o,r){this.gl=o;let n=o.createBuffer(),i=o.createBuffer(),a=o.createVertexArray();if(!n||!i||!a)throw o.deleteBuffer(n),o.deleteBuffer(i),o.deleteVertexArray(a),new Error("Unable to allocate square meshes");this.shape=n,this.copies=i,this.vao=a;let l=r.data;this.vertices=l.length/He,o.bindVertexArray(a),o.bindBuffer(o.ARRAY_BUFFER,n),o.bufferData(o.ARRAY_BUFFER,l,o.STATIC_DRAW);function f(u,d,h,c=!1){o.enableVertexAttribArray(u),o.vertexAttribPointer(u,d,o.FLOAT,!1,(c?ks:He)*4,h*4),c&&o.vertexAttribDivisor(u,1)}f(0,3,0),f(1,3,3),f(2,4,6),o.bindBuffer(o.ARRAY_BUFFER,i),f(3,4,0,!0),f(4,4,4,!0),f(5,3,8,!0),o.bindVertexArray(null)}emit(o,r){if(this.cursor===this.buffer.length){let a=new Float32Array(this.cursor*2);a.set(this.buffer),this.buffer=a}let n=this.buffer,i=this.cursor;n[i]=o.point[0],n[i+1]=o.point[1],n[i+2]=o.point[2],n[i+3]=o.tint,n[i+4]=Math.cos(o.yaw),n[i+5]=Math.sin(o.yaw),n[i+6]=Math.cos(o.pitch),n[i+7]=Math.sin(o.pitch),n[i+8]=o.size[0]*r,n[i+9]=o.size[1]*r,n[i+10]=o.size[2]*r,this.cursor+=ks}draw(){if(!this.cursor)return 0;let o=this.gl;return o.bindBuffer(o.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(o.bufferData(o.ARRAY_BUFFER,this.buffer.byteLength,o.DYNAMIC_DRAW),this.allocated=this.buffer.length),o.bufferSubData(o.ARRAY_BUFFER,0,this.buffer,0,this.cursor),o.bindVertexArray(this.vao),o.drawArraysInstanced(o.TRIANGLES,0,this.vertices,this.cursor/ks),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},As=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(o,r,n,i,a){this.gl=o,this.site={level:r.level,stems:r.stems},this.field=n,this.fixtures=i,this.compact=a}push(o,r,n=1){let i=this.streams.get(o);i||(i=new Ui(this.gl,Jf[o]()),this.streams.set(o,i)),i.emit(r,n)}detailed(o,r,n){let i=r<n*(this.near.has(o)?1.09:.93);return i?this.near.add(o):this.near.delete(o),i}ground(o){let[r,n,i]=o.eye,a=this.compact?hr.compact:hr.desktop,[l,f,u,d]=yo;for(let[c,b]of this.tiles)((b.u-r)**2+(b.v-n)**2>(a+16)**2||i>a+30)&&this.tiles.delete(c);if(r<l-a||n<f-a||r>l+u+a||n>f+d+a||i>a+24)return;let h=re*.71;for(let c=Math.floor((r-a)/re);c<=Math.floor((r+a)/re);c++)for(let b=Math.floor((n-a)/re);b<=Math.floor((n+a)/re);b++){let m=(c+.5)*re,y=(b+.5)*re;if(m<l-h||y<f-h||m>l+u+h||y>f+d+h||(m-r)**2+(y-n)**2>(a+h)**2)continue;let x=this.site.level(m,y);if(x===null||!o.visible(m,y,x,h+2))continue;let w=c+b*1024,A=Math.hypot(m-r,y-n)-h,I=A>=21?21:A>=14?14:0,z=this.tiles.get(w);(!z||z.floor>I||z.floor<I&&A>I+re)&&(z={u:m,v:y,floor:I,items:B0(this.site,this.field,c,b,this.compact,I)},this.tiles.set(w,z));for(let R=0;R<z.items.length;R++){let P=z.items[R],D=P.point[0],L=P.point[1],U=P.point[2],V=(D-r)**2+(L-n)**2+(U-i)**2;if(V>=P.range*P.range)continue;let Z=P.kind==="grass"||P.kind==="head",N=Math.sqrt(V),G=o.pixelsPerMetreAtOne*(Z?P.size[2]:P.size[0])/N,B=Math.min(1,(1-N/P.range)*4.5,(G-2.25)*.5);if(B<.02||G*B<.66)continue;let C=P.kind==="root"?P.size[0]+.33:Math.max(P.size[0],P.size[1],1.4*P.size[2]);if(!o.visible(D,L,U,C))continue;let O=Math.min(this.compact?7:12,o.pixelsPerMetreAtOne*P.size[2]/10),Q=Z&&!this.detailed(P,N,O)?"meadow":P.kind;this.push(Q,P,B)}}}cast(o=!0){let{posts:r,pole:n,portal:i,spans:a,lamp:l}=this.fixtures;this.push("poleFar",n),l&&this.push("lamp",l),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",i);for(let f of r)this.push("postFar",f);if(o)for(let f of a)for(let u of f.line)this.push("cable",u);return this.flush()}draw(o){let{posts:r,spans:n,pole:i,portal:a}=this.fixtures,[l,f,u]=o.eye,d=(y,x,w,A)=>{let[I,z,R]=y.point;if(!o.visible(I,z,R+A*.8,A))return;let P=Math.hypot(I-l,z-f,R-u);if(P>205)return;let D=Math.min(this.compact?31:48,A*o.pixelsPerMetreAtOne/10);this.push(this.detailed(y,P,D)?x:w,y)};d(i,"pole","poleFar",3.65),this.fixtures.lamp&&d(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&d(this.fixtures.opposite,"lamp","lamp",2.45);let h=this.fixtures.door,[c,b,m]=h.point;o.visible(c,b,m+7,19)&&Math.hypot(c-l,b-f)<148&&this.push(Math.hypot(c-l,b-f)<88?"lyceum":"lyceumFar",h),d(a,"portal","portalFar",3.2);for(let y of r)d(y,"post","postFar",.65);for(let y of n){let[x,w,A]=y.centre;if(!o.visible(x,w,A,2.4))continue;let I=Math.hypot(x-l,w-f,A-u);if(I>105)continue;let z=this.detailed(y,I,Math.min(this.compact?7:12,.02*o.pixelsPerMetreAtOne));for(let R of z?y.links:y.line)this.push(z?"link":"cable",R)}return this.ground(o),this.flush()}flush(){let o=0;for(let r of this.streams.values())o+=r.draw();return this.gl.bindVertexArray(null),o}dispose(){for(let o of this.streams.values())o.dispose();this.streams.clear(),this.tiles.clear()}};function O0(e,o,r,n){let{grid:[i,a],origin:l,cell:f}=e,{west:u,south:d,width:h,height:c,pitch:b}=ln,m=(u-l[0])/f,y=(d-l[1])/f;if(f!==b||!Number.isInteger(m)||!Number.isInteger(y)||m<0||y<0||m+h>i||y+c>a||r.length!==h*c)throw new Error("Выпуски рельефа не совпадают.");let x=o.values.slice();for(let A=0;A<c;A++)x.set(r.subarray(A*h,(A+1)*h),m+i*(A+y));let w=(A,I)=>f0(r,A,I)??o.level(A,I);return{era:o.era,source:o,values:x,level:w,paving:n}}function Qf(e){let{data:o}=e,r=new Uint32Array(o.buffer,o.byteOffset,o.length),n=A0().data,i=new Float32Array(o.length+n.length/He*4),a=new Uint32Array(i.buffer),l=0;for(let f=0;f<o.length;f+=12){let u=Math.min(o[f+1],o[f+5],o[f+9]),d=Math.max(Math.abs(o[f]),Math.abs(o[f+4]),Math.abs(o[f+8])),h=Math.max(o[f+2],o[f+6],o[f+10]);u>11.28&&d<12.5&&h<12.9||(a.set(r.subarray(f,f+12),l),l+=12)}for(let f=0;f<n.length;f+=He)i[l++]=n[f],i[l++]=n[f+1],i[l++]=n[f+2],a[l++]=64678123;return{...e,data:i.subarray(0,l)}}function th({data:e,walls:o}){let r=new Float32Array(e.length/He*4),n=new Uint8ClampedArray(r.buffer),i=0,a=-1/0,l=1/0;for(let f=0,u=0;f<e.length;f+=He,u+=4){let d=e[f],h=e[f+1],c=e[f+2];r[u]=d,r[u+1]=h,r[u+2]=c,i=Math.max(i,d*d+h*h+c*c),a=Math.max(c,a),l=Math.min(c,l);for(let m=0;m<3;m++)n[u*4+12+m]=e[f+6+m]*255;let b=e[f+9];n[u*4+15]=b===ot.iron?2:b===ot.wood?6:b===ot.glass?5:3}return{data:r,walls:o,radius:Math.sqrt(i),top:a,bottom:l,complete:!0}}function V0(e,o,r,n,i,a){if(!po(o))return;if(n.source){let b=0;for(let m=1;m<=e.meta.count;m++){let y=m*16,x=r[y],w=r[y+1];if(o<r[y+11]||o>=r[y+15]||x<92||x>1736||w<-1275||w>468)continue;let A=a(m),I=n.level(x,w),z=ve.has(A[0])||A[0]==="reed",R=A[6]==="green-garden"&&A[0]==="garden-lime"?zi[b++]:A[0]==="quay-lime"?ms(x,w):void 0;if(R){let{root:P,angle:D,width:L,height:U}=R,V=2*ve.get(A[0])[1],Z=e.forms.get(A[0]).top;r.set([...P,Ie(n.level,P),D,L/V,L/V,U/Z],y);continue}if(z?b0(x,w,I):m0(A[0],x,w,A[6]==="navigation"))r[y+11]=r[y+15];else if(z){let P=n.source.level(x,w);r[y+2]=I+Math.max(-.21,Math.min(.16,r[y+2]-P))}}if(b!==zi.length)throw new Error("В выпуске изменились посадки Демидовского сада.")}for(let b of["usp-19","bell-19"]){let m=i[b]?.row,y=m*16;if(!m||a(m)[0]!==b||!(r[y+11]<=o&&o<r[y+15]))return}let l=i["bell-19"].row*16,f=e.forms.get("bell-19");if(!f||Math.hypot(r[l]-ri[0],r[l+1]-ri[1])>.01)throw new Error("Изменилась привязка колокольни.");let u=nc/(f.top-f.bottom);r[l]=ho[0],r[l+1]=ho[1],r[l+2]=Ie(n.level,ho)-f.bottom*u,r[l+6]=u;let d="demidov-law",h=i[d]?.row*16,c=new Map;r[h+11]<=o&&o<r[h+15]&&e.forms.has(d)&&c.set(d,Qf(e.forms.get(d)));for(let[b,m]of nr){let y=e.summerRows?.get(b);if(!y)continue;let x=y*16;if(r[x+11]>o||r[x+15]<=o)continue;let w=m(n.level),[A,I]=w.source;if(Math.hypot(r[x]-A,r[x+1]-I)>.02)throw new Error("Изменилась привязка "+b);r.set([...w.centre,w.floor,w.angle,1,1,1,0,1,1,1],x),r.set([1,1,1],x+12),c.set(b,th(w))}return c}function eh(e,o,r,n){if(!po(r)||!o.gardens.includes("green-lyceum"))return;let{meta:i,forms:a}=e,[l,f,u,d]=yo,h=new Set(["bell-19","usp-19","demidov-law"]),c=o.positions,b=[],m=[];for(let y=1;y<=i.count;y++){let x=y*16;if(r<c[x+11]||r>=c[x+15]||o.forest?.omitted.has(y))continue;let w=c[x],A=c[x+1],I=c[x+4],z=c[x+5],R=n(y),P=R[0],D=o.summer?.get(P)??a.get(P);if(!D||R[6]==="navigation"||P==="reed")continue;let L=D.radius*Math.max(I,z)+5;if(w+L<l||A+L<f||w-L>l+u||A-L>f+d)continue;if(h.delete(P),ve.has(P)){b.push([w,A,Math.max(.32,I*.24)]);continue}if(D.walls){m.push(...D.walls);continue}let U=Math.cos(c[x+3]),V=Math.sin(c[x+3]),Z=(N,G)=>[w+N*I*U-G*z*V,A+N*I*V+G*z*U];if(R[6]==="site"){let N=D.data;for(let G=0;G<N.length;G+=12){if(Math.min(N[G+2],N[G+6],N[G+10])>1.3)continue;let B=(N[G+4]-N[G])*(N[G+9]-N[G+1])-(N[G+8]-N[G])*(N[G+5]-N[G+1]);Math.abs(B)<.002||m.push([Z(N[G],N[G+1]),Z(N[G+4],N[G+5]),Z(N[G+8],N[G+9])])}continue}for(let[N,G,B,C]of hi(D))m.push([Z(N,G),Z(B,G),Z(B,C),Z(N,C)])}if(!h.size)return{stems:b,walls:m,level:(y,x)=>_i(i,o.surface.values,y,x)}}function $0(e,o,r,n,i,a){let l=eh(r,n,i,a);l&&e.flush();let f=l&&_0(l.level),u=dc(r,n,i,a,f?.emitter);if(!l)return new On(e,o,n,u);l.walls.push(f.steps,f.treads);let d=u.routes.filter(({key:z})=>["portico","frontage","entrance","margin","green-lyceum","green-courtyard"].includes(z));l.ways=d.filter(z=>z.material!==tn.verge),l.verge=d.filter(z=>z.material===tn.verge);let h=u.lights.filter(z=>z.type!=="pendant").map(({x:z,y:R})=>[z,R,.18]),c=Uc(l,[...h,...f.feet]),b=n.surface.paving,m=u.habitat;u.habitat=(z,R)=>{let P=Uo(z,R);if(P>=0&&c.data[4*P+3]>64)return"sealed";let D=c0(z,R)*4;return b&&D>=0&&b[D+3]>55&&b[D]<84?"sealed":m(z,R)},u.visits.unshift(fc);let y=new As(e,l,c,f,o.compact),x,w,A;function I(){y.dispose(),A&&e.deleteTexture(A),x&&e.deleteProgram(x.program),w&&e.deleteProgram(w.program)}try{x=o.detailProgram(Ni+"void main(){gl_Position=vec4(shadowClip(mounted()),1.);}"),w=o.detailProgram(Ni+U0+"void main(){prepareDetail();gl_Position=project(localPosition);}",N0+`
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
   `),A=E0(e,c,b);let z={texture:A,draw(P,D,L){if(L){let[C,O,Q,st]=yo,[Y,at]=D.centre;if(Math.hypot(Y-C-Q/2,at-O-st/2)>Math.hypot(Q,st)/2+D.span*3+145)return;x.use(P,D.centre,D.span),y.cast();return}w.use(P,D.centre,D.span),D.street.bind(w),w.sampler("shade",3,D.shadows.depth);let{eye:U,right:V,up:Z,forward:N,horizontal:G,vertical:B}=P;y.draw({eye:U,pixelsPerMetreAtOne:e.drawingBufferHeight/(2*B),visible(C,O,Q,st){let Y=C-U[0],at=O-U[1],ct=Q-U[2],nt=mt=>Y*mt[0]+at*mt[1]+ct*mt[2],ht=nt(N)+st;return ht>0&&Math.abs(nt(V))<ht*G+st&&Math.abs(nt(Z))<ht*B+st}})},dispose:I},R=new On(e,o,n,u,z);R.barriers.push(...f.barriers.map(({edge:P})=>P));for(let P of[f.steps,f.treads])for(let[D,L]of P.entries())R.barriers.push([...L,...P.at(D-1),0]);return R}catch(z){throw I(),z}}function G0(e,o,r){let n=o.objects[r];if(!n||o.redirects[r])return;let i=n[0];if(e.sites[i]?.row===r||n[6]==="survey"&&/^[wr]\d+$/.test(n[8])&&i==="house-"+n[8])return i}function H0(e,o,r){let n=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(e),i=setTimeout(o,n?24e4:3e4),a;return n&&(a=setTimeout(o,6e4)),{received(l){!n||l<=0||(clearTimeout(a),a=setTimeout(o,3e4),r?.(l))},close(){clearTimeout(a),clearTimeout(i)}}}var W0=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function Y0(e){return W0.has(e)}function K0(e,o,r){for(let n=1;n*16<e.length;n++){let i=n*16;if(e[i+11]>2026||e[i+15]<=2026)continue;let a=e[i],l=e[i+1];if(a<-300||a>400||l<-270||l>350)continue;let f=o(n)[0];if(!(f!=="auto"&&!W0.has(f)))for(let[u,d,h,c,b,m]of r){let y=a-u,x=l-d;if(Math.abs(y*h+x*c)<=b&&Math.abs(x*h-y*c)<=m){e[i+11]=e[i+15];break}}}}function Ce(e){if(!e)throw new Error("Invalid December 2026 geometry")}function Z0(e){let o=new DataView(e).getUint32(0,!0),r=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,o)));Ce(r.format==="YDW1"&&r.year===2026);for(let[l,f]of[[r.walks,6],[r.clearings,6],[r.barriers,5],[r.pools,5]])Ce(Array.isArray(l)&&l.length>0&&l.every(u=>u.length===f&&u.every(Number.isFinite)));Ce(r.walks.length===4&&r.walks.every(([,,l,f,u,d])=>Math.abs(l*l+f*f-1)<1e-4&&u>0&&d>0)),Ce(r.roads.length>0&&r.roads.every(l=>l.length===4&&l.every(Number.isFinite)));let n=4+Math.ceil(o/4)*4;function i(l){Ce(Number.isSafeInteger(l)&&l>=0&&n+l<=e.byteLength);let f=new Uint8Array(e,n,l);return n+=l,f}let a=r.models.map(([l,f,u,d,h])=>{Ce(f>0&&u>0&&u%3===0&&h>0&&[f,u,d,h].every(Number.isInteger));let c=i(f*16),b=i(u*4),m=i(d*20),y=i(h*24),x=new Uint32Array(e,b.byteOffset,u);return Ce(x.every(w=>w<f)),{name:l,vertices:c,indices:b,lights:m,poses:y,count:h}});return Ce(n===e.byteLength),{...r,models:a}}function J0(e,o,r){let{vertices:n,indices:i}=e.models.find(c=>c.name==="linden"),a=new Float32Array(n.buffer,n.byteOffset,n.length/4),l=new Uint32Array(i.buffer,i.byteOffset,i.length/4),f=new Float32Array(l.length*4),u=new Uint8Array(f.buffer),d=0;for(let c=2;c<a.length;c+=4)d=Math.max(d,a[c]);let h=0;for(let c=0;c<l.length;c+=3){let b=4*l[c],m=4*l[c+1],y=4*l[c+2];if(r){let x=a[m]-a[b],w=a[m+1]-a[b+1],A=a[m+2]-a[b+2],I=a[y]-a[b],z=a[y+1]-a[b+1],R=a[y+2]-a[b+2];if(Math.hypot(w*R-A*z,A*I-x*R,x*z-w*I)<.095)continue}for(let x of[b,m,y]){for(let w=0;w<3;w++)f[h+w]=a[x+w]*o/d;u.set([89,68,61,10],4*(h+3)),h+=4}}return f.subarray(0,h)}var ur=[-320,-320,768,704],dr=[-2560,-1728,4608,4608];function X0(e,o,r,n){let i=n?ur:dr,a=n?2:1/3,l=document.createElement("canvas");l.width=i[2]*a,l.height=i[3]*a;let f=l.getContext("2d");f.fillStyle="#000",f.fillRect(0,0,l.width,l.height),f.setTransform(a,0,0,a,-i[0]*a,-i[1]*a),f.globalCompositeOperation="lighter";for(let[d,h,c,b,m]of o){let y=f.createRadialGradient(d,h,0,d,h,c),x=(b&16777215).toString(16).padStart(6,"0");for(let[w,A]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])y.addColorStop(w,"#"+x+Math.round(m*A*255).toString(16).padStart(2,"0"));f.fillStyle=y,f.fillRect(d-c,h-c,2*c,2*c)}if(n){f.globalCompositeOperation="destination-out";let d={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:h,poses:c}of n){let b=d[h];if(!b)continue;let m=new Float32Array(c.buffer,c.byteOffset,c.byteLength/4);for(let y=0;y<m.length;y+=6){let x=m[y+5]*b;f.save(),f.translate(m[y],m[y+1]),f.rotate(h==="digits"?Math.atan2(m[y+4],m[y+3])+Math.PI/2:-.43),h==="digits"?f.scale(3.9,.83):b<1.3&&(f.scale(1.7,.89),f.translate(x*.56,0));let w=x*1.52,A=f.createRadialGradient(0,0,0,0,0,w);A.addColorStop(0,"rgba(0,0,0,.68)"),A.addColorStop(.43,"rgba(0,0,0,.40)"),A.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=A,f.fillRect(-w,-w,w*2,w*2),f.restore()}}}let u=r(e,l);return l.width=l.height=1,u}var Rs=`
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
`,oh=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,nh=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,rh=`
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
`,sh=`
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
`,ih=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,dn=16711680;function ah(){let e=[];function o(r,n){let i=r*Math.PI/10,a=n*Math.PI/10,l=.926*Math.sin(a);return[l*Math.cos(i),l*Math.sin(i),1.014-.926*Math.cos(a),0]}for(let r=0;r<20;r++)for(let n=0;n<10;n++){let i=o(r,n),a=o(r+1,n),l=o(r+1,n+1),f=o(r,n+1);n&&e.push(...i,...a,...l),n<9&&e.push(...l,...f,...i)}return new Float32Array(e)}var Es=class{buffers=[];arrays=[];batches=[];constructor(o,r,{Pipeline:n,header:i,lens:a,air:l,paint:f,winterModels:u=[]}){this.gl=o;let[d,h,c,b]=r.walks;this.laneAxis=b.slice(0,4),this.laneExtent=b.slice(4),this.globes=[];for(let{name:y,poses:x}of r.models){if(y!=="laceBird"&&y!=="rosette")continue;let w=new Float32Array(x.buffer,x.byteOffset,x.length/4);for(let A=0;A<w.length;A+=6)this.globes.push(w[A],w[A+1])}Ce(this.globes.length===6),this.musicAxis=c.slice(0,4),this.musicExtent=c.slice(4),this.cinemaAxis=d.slice(0,4),this.merchantAxis=h.slice(0,4),this.walkExtents=[...d.slice(4),...h.slice(4)];let m=i+a+oh;try{this.map=X0(o,r.pools,f,r.models);let y=new ArrayBuffer(r.roads.length*20),x=new Uint8Array(y),w=new Float32Array(y),A=r.roads.map(([I,z,R,P],D)=>{w.set([I,z,R+4.4,-8*P],D*5);let L=D%9===1;return x.set(L?[184,216,255,190]:[255,192,116,206],D*20+16),[I,z,18+P*13,L?12641023:16763796,.41*P]});this.roads=X0(o,A,f),this.roadPoints=this.array(x,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=r.roads.length,o.bindVertexArray(null),this.solid=new n(o,m+nh,i+a+l+Rs+rh),this.stars=new n(o,m+sh,i+ih);for(let I of r.models){let{name:z,count:R,vertices:P,indices:D,lights:L,poses:U}=I,V=this.buffer(U),Z=this.array(P,V,!1);this.buffer(D,o.ELEMENT_ARRAY_BUFFER);let N=L.length?this.array(L,V,!0):null,G=z==="laceBird"||z==="rosette",B=G?ah():null,C=new Float32Array(P.buffer,P.byteOffset,P.length/4),O=0;for(let Q=0;Q<C.length;Q+=4)O=Math.max(O,Math.hypot(C[Q],C[Q+1],C[Q+2]));this.batches.push({name:z,finish:z==="ice"?1:z==="hall"?2:z==="slope"?3:0,feature:dn+1+u.indexOf(G?"laceBird":z),shell:B&&{mesh:this.array(B,V,!1),count:B.length/4},count:R,radius:O,instances:V,poses:new Float32Array(U.buffer,U.byteOffset,U.length/4),visible:new Float32Array(R*6),mesh:Z,points:N,faces:D.length/4,bulbs:L.length/20}),o.bindVertexArray(null)}}catch(y){throw this.dispose(),y}}buffer(o,r=this.gl.ARRAY_BUFFER){let n=this.gl,i=n.createBuffer();return Ce(i),this.buffers.push(i),n.bindBuffer(r,i),n.bufferData(r,o,n.STATIC_DRAW),i}array(o,r,n){let i=this.gl,a=i.createVertexArray();Ce(a),this.arrays.push(a),i.bindVertexArray(a),this.buffer(o);let l=(f,u,d,h,c)=>{i.enableVertexAttribArray(f),i.vertexAttribPointer(f,u,d,!1,h,c)};return l(0,3,i.FLOAT,n?20:16,0),l(1,4,i.UNSIGNED_BYTE,n?20:16,n?16:12),n&&l(4,1,i.FLOAT,20,12),i.bindBuffer(i.ARRAY_BUFFER,r),l(2,3,i.FLOAT,24,0),l(3,3,i.FLOAT,24,12),i.vertexAttribDivisor(2,1),i.vertexAttribDivisor(3,1),a}cull(o,r,n){let i=this.gl,a=i.drawingBufferHeight/(2*o.vertical);for(let l of this.batches){let{poses:f,visible:u,radius:d}=l,h=0;for(let c=0;c<f.length;c+=6){let b=(d+1)*f[c+5],m=r(o,f[c],f[c+1],f[c+2],b);!Number.isFinite(m)||b*a/m<(n?2.2:.67)||(u.set(f.subarray(c,c+6),h),h+=6)}l.count=h/6,h&&(i.bindBuffer(i.ARRAY_BUFFER,l.instances),i.bufferSubData(i.ARRAY_BUFFER,0,u,0,h))}}draw(o,r,n,i){let{gl:a,solid:l,stars:f}=this;r||this.cull(o,n,i),l.use(o,[0,0,0],1),l.sampler("lamps",5,this.map),l.sampler("streets",6,this.roads),a.uniform1i(l.at("december"),1),a.uniform1i(l.at("picking"),Number(r));for(let u of this.batches)u.count&&(a.uniform1i(l.at("finish"),u.finish),a.uniform1i(l.at("feature"),u.feature),a.bindVertexArray(u.mesh),a.drawElementsInstanced(a.TRIANGLES,u.faces,a.UNSIGNED_INT,0,u.count),r&&u.shell&&(a.bindVertexArray(u.shell.mesh),a.drawArraysInstanced(a.TRIANGLES,0,u.shell.count,u.count)));if(!r){f.use(o,[0,0,0],1),a.uniform1f(f.at("height"),a.drawingBufferHeight),a.depthMask(!1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);for(let u of this.batches)u.count&&u.points&&(a.bindVertexArray(u.points),a.drawArraysInstanced(a.POINTS,0,u.bulbs,u.count));o.eye[2]>52&&(a.bindVertexArray(this.roadPoints),a.drawArraysInstanced(a.POINTS,0,this.roadCount,1)),a.disable(a.BLEND),a.depthMask(!0)}a.bindVertexArray(null)}dispose(){let o=this.gl;for(let r of this.arrays)o.deleteVertexArray(r);for(let r of this.buffers)o.deleteBuffer(r);this.map&&o.deleteTexture(this.map),this.roads&&o.deleteTexture(this.roads),this.solid&&o.deleteProgram(this.solid.program),this.stars&&o.deleteProgram(this.stars.program)}};var Oi="Собинова, 33";function el(e){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(e)}function zs(){return Vi($i(io),119)}function Vi(e,o){let r=new Uint32Array(e.buffer),n=[];for(let i=0;i<e.length;i+=5){let a=r[i+3],l=a>>>24&15;n.push(e[i],e[i+1],Math.max(-.036,e[i+2]),(a&255)/255,(a>>>8&255)/255,(a>>>16&255)/255,l===5||l===15?.62:.064)}return Jr(n,o)}var io=15389,Is="house-w115478389",ch=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],Be=19.31,so=11.78,wo=[233,121,77,12],pr=[211,86,52,12],Ss=[247,150,102,12],Ue=[138,56,35,12],lh=[242,228,203,13],$o=[74,48,43,14],Fs=[59,60,66,14],fh=[69,77,89,5],mr=[106,106,110,2],Q0=[147,151,157,13],Ps=[153,75,46,14],Go=[2.45,6,8.29,10.58,13.65,17.52],tl=3.35,de=7.84;function $i(e,o=!1){let r=[];function n(z,R,P,D){let L=z/Be,U=R/so,[V,Z,N,G]=ch,B=Y=>(1-U)*(V[Y]*(1-L)+Z[Y]*L)+U*(G[Y]*(1-L)+N[Y]*L),[C,O,Q,st=8]=D;r.push(B(0),B(1),P,C|O<<8|Q<<16|st<<24,e)}function i(z,R,P,D,L){for(let U of[z,R,P,P,D,z])n(...U,L)}function a(z,R,P,D){for(let L of[z,R,P])n(...L,D)}function l(z,R,P,D){let L=(C,O,Q,st,Y)=>i(z(...C),z(...O),z(...Q),z(...st),Y);function U(C,O,Q,st,Y,at){O>C&&st>Q&&L([C,Y,Q],[O,Y,Q],[O,Y,st],[C,Y,st],at)}function V(C,O,Q,st,Y,at,ct=.002){U(C,O,Q,st,Y,at),L([C,Y,st],[O,Y,st],[O,ct,st],[C,ct,st],at),L([C,ct,Q],[O,ct,Q],[O,Y,Q],[C,Y,Q],Ue);for(let nt of[C,O])L([nt,ct,Q],[nt,Y,Q],[nt,Y,st],[nt,ct,st],at)}let Z=R===Be&&P===Go,N=Go.at(-1);function G(C,O){let Q=O?tl:-.87,st=O?de:tl,Y=0;for(let at of C){let ct=Z&&!O&&at===N,nt=ct?.765:.604,ht=at-nt,mt=at+nt,gt=ct?-.04:O?4.39:.72,yt=ct?2.76:O?6.47:2.38,Pt=ct?$o:lh,Rt=pt=>yt+(ct?0:.113*(1-pt*pt));U(Y,ht,Q,st,0,wo),U(ht,mt,Q,gt,0,pr),Y=mt;for(let pt of[ht,mt])L([pt,0,gt],[pt,.19,gt],[pt,.19,yt],[pt,0,yt],Ps),U(pt===ht?pt-.061:pt,pt===ht?pt:pt+.061,gt,yt,-.008,Pt);let Yt=ct?1:6;for(let pt=0;pt<Yt;pt++){let Kt=2*pt/Yt-1,Ye=2*(pt+1)/Yt-1,Qt=at+Kt*nt,oe=at+Ye*nt,ke=Rt(Kt),Ne=Rt(Ye);L([Qt,0,ke],[oe,0,Ne],[oe,0,st],[Qt,0,st],wo),L([Qt,-.008,ke],[oe,-.008,Ne],[oe+.061*Ye,-.008,Ne+.086],[Qt+.061*Kt,-.008,ke+.086],Pt),L([Qt,0,ke],[oe,0,Ne],[oe,.19,Ne],[Qt,.19,ke],$o),L([Qt,.19,gt],[oe,.19,gt],[oe,.19,Ne],[Qt,.19,ke],ct?Fs:fh),L([Qt,.157,ke-.085],[oe,.157,Ne-.085],[oe,.157,Ne],[Qt,.157,ke],$o)}for(let pt of[ht,at-.035,mt-.07])U(pt,pt+.07,gt,yt,.153,$o);if(U(ht,mt,yt-.48,yt-.395,.149,$o),U(ht,mt,gt,gt+.087,.147,$o),ct){for(let pt of[ht+.085,at+.06])U(pt,pt+.62,.2,2.2,.14,[106,74,56,14]),U(pt+.049,pt+.57,.95,2.15,.13,[61,71,78,15]);for(let pt of[at-.12,at+.085])U(pt,pt+.036,.86,1.37,.105,[198,157,87,13]);V(ht-.1,mt+.1,-.16,.042,-.21,Q0,.2)}else if(V(ht-.105,mt+.105,gt-.084,gt,-.105,O?Ss:Ue,.2),O){for(let pt of[ht-.093,mt+.016])V(pt,pt+.078,gt-.45,gt-.085,-.061,pr);V(ht,mt,gt-.25,gt-.19,-.039,Ss)}}U(Y,R,Q,st,0,wo)}G(D,!1),G(P,!0);let B=Z?N-1.3:R;if(Z?(V(0,N-.85,.04,.22,-.052,Ue),V(N+.85,R,.04,.22,-.052,Ue)):V(0,R,.04,.22,-.052,Ue),!D.length)for(let C=0;C<6;C++){let O=.757+C*.409;U(0,R,O-.062,O+.21,-.014,Ue),V(0,R,O,O+.361,-.086,wo)}if(Z){for(let C=0;C<6;C++){let O=.757+C*.409,Q=0;for(let st of Go.slice(0,-1).concat([B+.724])){let Y=st-.724;U(Q,Y,O-.059,O+.34,-.014,Ue);let at=Math.max(1,Math.round((Y-Q)/.8));for(let ct=0;ct<at;ct++){let nt=Q+(Y-Q)*ct/at;V(nt+.019,Q+(Y-Q)*(ct+1)/at-.018,O,O+.366,-.089,wo)}Q=st+.724}}for(let C of Go.slice(0,-1))U(C-.724,C+.724,2.591,3.151,-.014,Ue),V(C-.723,C+.723,2.644,3.166,-.072,wo),V(C-.124,C+.124,2.566,2.824,-.102,Ss);for(let C of[4.29,11.89,15.63]){V(C-.135,C+.135,3.66,7.41,-.07,Ue);for(let O=0;O<9;O++){let Q=3.69+O*.389,st=O%2?.255:.454;V(C-st,C+st,Q,Q+.341,-.128,wo)}}}for(let C of[0,R])for(let O=0;O<9;O++){let Q=3.69+O*.389,st=O%2?.55:.84;V(C===0?0:C-st,C===0?st:C,Q,Q+.344,-.081,pr)}for(let[C,O,Q,st]of[[3.25,.1,-.073,Ue],[3.35,.16,-.12,Ss],[3.51,.078,-.18,pr],[3.59,.064,-.103,wo],[6.98,.075,-.075,pr],[7.37,.25,-.155,Ue],[7.62,.216,-.275,Ps]])V(0,R,C,C+O,Q,st);V(-.38,R+.38,de-.1,de,-.38,Ps,-.29),L([0,0,de-.096],[R,0,de-.096],[R+.29,-.29,de-.096],[-.29,-.29,de-.096],Ps)}l((z,R,P)=>[z,R,P],Be,Go,Go),l((z,R,P)=>[Be-R,z,P],so,[1.84,5.92],[5.92]);let f=Array.from({length:5},(z,R)=>(R+.5)*Be/5);l((z,R,P)=>[Be-z,so-R,P],Be,f,f),l((z,R,P)=>[R,so-z,P],so,[2.22,5.94,9.62],[]);let u=5.17,d=9.96,h=[-.38,-.38,de],c=[Be+.38,-.38,de],b=[Be+.38,so+.38,de],m=[-.38,so+.38,de],y=[u,so/2,d],x=[Be-u,so/2,d];i(h,c,x,y,mr),a(c,b,x,mr),i(b,m,y,x,mr),a(m,h,y,mr);let w=Go.at(-1);for(let z of[-1,1]){let R=w+1.11*z;i([w,-1.34,3.21],[R,-1.34,2.86],[R,0,2.86],[w,0,3.21],mr),i([w,-1.34,3.21],[R,-1.34,2.86],[R,-1.34,2.79],[w,-1.34,3.14],Fs);for(let P of[R-.033,R+.033])i([P,-1.26,2.825],[P,0,2.825],[P,0,2.771],[P,-1.26,2.771],Fs),i([P,-.99,2.799],[P,0,2.14],[P,0,2.06],[P,-.99,2.719],Fs)}for(let z of[.108,Be-.108])for(let R=0;R<6;R++){let P=(D,L)=>[z+.067*Math.cos(D*Math.PI/3),-.199+.067*Math.sin(D*Math.PI/3),L];i(P(R,.157),P(R+1,.157),P(R+1,de),P(R,de),Q0)}if(o)for(let z of[.85,4.13,7.16,9.44,12.06,15.26]){let R=(P,D,L)=>[z+L*Math.cos(P*Math.PI/4),-.8+L*Math.sin(P*Math.PI/4),D];for(let P=0;P<8;P++)i(R(P,-.13,.19),R(P+1,-.13,.19),R(P+1,.77,.28),R(P,.77,.28),[125,86,62,14]),a(R(P,.77,.28),R(P+1,.77,.28),[z,-.8,.77],$o);for(let P=0;P<31;P++){let D=P*2.4+z,L=.12+.32*Math.sin(D*2.27)**2,U=1.77-L+.21*Math.sin(z+P*4.71),V=(N,G)=>[z+N*L*Math.cos(D)+G*Math.sin(D),-.8+N*L*Math.sin(D)-G*Math.cos(D),.75+N*(U-.75)],Z=P%3?[49,74,59,14]:[169,108,61,14];a(V(0,-.03),V(0,.03),V(1,0),Z);for(let N of[-1,1])a(V(.13,0),V(.55,0),V(.82,N*.095),Z)}}let A=new Float32Array(r),I=new Uint32Array(A.buffer);for(let z=3;z<I.length;z+=5)I[z]=r[z];return A}var ol=`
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
`;var We=16271,_s="house-w336837167",Gi="Волков-Плаза";function nl(e){return/^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(e)}function br(){return Vi(Hi(We),205)}function Hi(e){let o=[],r=[67,72,78],n=[49,51,56],i=[118,112,104],a=[185,183,174],l=[132,138,139],f=[85,111,121,5],u=[149,139,113,15],d=[106,126,128,11],h=(x,w,A,I,z)=>{let[R,P,D,L=14]=z;for(let[U,V,Z]of[x,w,A,A,I,x])o.push(U,V,Z,R|P<<8|D<<16|64+L<<24,e)};function c(x,w,A,I,z,R,P,D=P){let L=[x,A,z],U=[w,A,z],V=[w,I,z],Z=[x,I,z],N=[x,A,R],G=[w,A,R],B=[w,I,R],C=[x,I,R];h(L,U,G,N,P),h(U,V,B,G,P),h(V,Z,C,B,P),h(Z,L,N,C,P),h(N,G,B,C,D),h(L,Z,V,U,n)}c(-32.8,19.86,-9.24,8.35,-.84,10.15,a,l),c(19.86,32.2,-2.36,8.35,-.84,9.78,r,l),c(-27,18,-7,7.85,10.15,12.76,r,l),c(-31.9,-22.3,-4.75,7.8,10.15,12.28,f,l),c(-33.05,32.4,8.36,8.85,-.8,.34,n),c(-24.4,-5.7,8.28,10.62,3.54,10.35,n,l);function b(x,w,A,I,z,R,P){let D=(w-x)/R;for(let L=0;L<R;L++){let U=x+L*D,V=U+D;h([V,A,I],[U,A,I],[U,A,z],[V,A,z],P),c(U-.034,U+.034,A-.04,A+.081,I,z,n)}for(let L of[I,z])c(x,w,A-.04,A+.106,L-.065,L+.065,n)}b(-32.86,32.24,8.49,.33,3.57,44,d),b(-32.86,-24.4,8.53,3.61,10.14,6,f),b(-23.99,-6.11,10.645,4.14,9.79,8,u),b(-5.69,32.25,8.52,3.63,9.76,25,f),b(-31.78,-22.46,7.84,10.2,12.23,7,f);for(let x of[2.67,6.85])c(-32.85,-24.42,8.5,8.62,x,x+.064,r),c(-5.65,32.25,8.5,8.62,x,x+.064,r);for(let x=0;x<=105;x++){let w=-32.7+x*.665;if(w>-24.5&&w<-5.58)continue;let A=w>-5.58&&w<18?3.55:.28,I=w<19.7?10.18:9.94,z=w>32.2?9.47:9.08;c(w-.036,w+.036,8.64,z,A,I,i)}c(32.16,37.04,-2.42,9.36,9.85,10.26,n,l),c(32.16,37.04,-2.49,-2.15,-.8,9.87,r),c(32.16,37.04,9.07,9.36,-.8,9.88,r),c(32.26,33.05,-2.12,9.02,-.8,9.85,f);for(let x=0;x<=7;x++){let w=-2.09+1.58*x;c(33.05,33.16,w-.044,w+.044,.1,9.85,i)}c(33.07,33.28,-2.15,9.04,2.7,2.92,n),c(33.21,33.28,1.71,5.25,.04,2.7,d);for(let x of[1.71,3.48,5.25])c(33.28,33.39,x-.058,x+.058,.02,2.7,n);for(let x of[3.26,3.7])c(33.39,33.46,x-.025,x+.025,.73,1.65,i);c(33.13,33.21,-2.15,9.04,6.72,6.81,r);for(let x of[3.65,9.87])c(-33.16,-32.8,-9.24,8.85,x,x+.26,n);c(-33.09,-32.84,-9.27,8.44,-.84,3.65,r),c(-33.04,-32.7,2.14,8.37,3.92,9.87,f);let m=new Float32Array(o),y=new Uint32Array(m.buffer);for(let x=3;x<m.length;x+=5)y[x]=o[x];return m}var rl=`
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
`;var Xi="green-vlas-new",gr=[-409,162],Wi=[-415,162],Yi=[-477,165],sl={plots:[["paving",[[-391,110],[-379,110],[-378,129],[-391,129]]],["paving",[[-494,104],[-489,103],[-486,125],[-485,134],[-490,135]]],["lawn",[[-486,127],[-474,208],[-378,190],[-384,126],[-431,127],[-431,131],[-454,131],[-454,126]]],["paving",[[-398,156],[-382,156],[-380,177],[-398,176]]],["paving",Array.from({length:24},(e,o)=>[gr[0]+7*Math.cos(o*Math.PI/12),gr[1]+6*Math.sin(o*Math.PI/12)])],["paving",[[-458,124],[-384,124],[-383,129],[-429,130],[-430,135],[-456,135]]]],ways:[["paving",3.6,[[-486,167],Yi,[-448,164],Wi,gr,[-394,166],[-378,166]]],["paving",2.8,[[-482,133],Yi,[-471,203],[-465,204],[-417,195],[-406,192],[-393,181],[-391,175]]],["paving",2.8,[[-475,210],[-471,203],Wi]],["paving",2.6,[[-471,203],[-434,186],[-398,171]]],["paving",2.8,[[-482,133],[-448,149],Wi]],["paving",2.6,[Yi,[-435,134]]],["paving",2.7,[[-462,129],[-422,142],[-399,151],[-387,158]]],["paving",2.6,[[-444,134],[-417,157],gr]],["paving",3.1,[gr,[-402,147],[-397,128]]],["paving",2.6,[[-383,130],[-394,145],[-394,156]]],["paving",2.7,[[-486,133],[-482,133],[-462,129],[-449,134],[-435,134],[-422,130],[-397,128],[-380,127]]],["paving",2.6,[[-398,170],[-384,188]]]]};function hh(e,o){for(let[,r,n]of sl.ways)for(let i=1;i<n.length;i++){let[a,l]=n[i-1],f=n[i][0]-a,u=n[i][1]-l,d=Math.min(1,Math.max(0,((e-a)*f+(o-l)*u)/(f*f+u*u)));if(Math.hypot(e-a-f*d,o-l-u*d)<r/2+.68)return!1}return(e+409)**2+(o-162)**2>65&&!(e>=-399&&o>155&&o<177)}var uh=[[-469,174],[-461,172],[-450,169],[-437,169],[-425,169],[-465,193],[-455,193],[-443,193],[-432,191],[-420,188],[-411,187],[-398,182],[-387,185],[-469,182],[-458,183],[-447,180],[-437,179],[-426,176],[-414,176],[-405,176],[-481,145],[-469,145],[-463,151],[-453,155],[-441,158],[-428,159],[-461,137],[-451,139],[-440,140],[-429,140],[-418,137],[-409,136],[-400,134],[-392,134],[-433,151],[-422,150],[-412,148],[-405,141],[-389,145],[-387,151],[-474,157],[-464,159],[-456,160],[-445,146],[-401,153],[-422,181],[-385,179]].filter(([e,o])=>hh(e,o));function il(e,o,r,n){if(e<2020||!o.includes(Xi))return;let{plan:i,meta:a,groups:l}=r,f=[],u=[],d=new Map;function h(c,b){let m=l.find(w=>w.key===c);if(!m)return;let y=m.rows.filter(w=>n(w)[6]===Xi);if(!y.length)return;let x=[];for(let[w,[A,I,z]]of b.entries()){let R=y[w%y.length],P=R;w>=y.length&&(P=a.count+f.push(R),x.push(P)),u.push({id:P,x:A,y:I,yaw:z,source:R})}x.length&&d.set(c,x)}h("garden-lime",uh),h("garden-spruce",[[-462,187],[-452,181],[-440,177]]),h("park-seat",[[-467,167.2,0],[-430,160.4,Math.PI],[-449,166.8,0],[-423,165,0],[-460,161.6,Math.PI]]),h("park-light",[[-470,162],[-434,166.1],[-453,161.7],[-433,159.7],[-406,169],[-449,137]]);for(let[c,b,m,y]of[[29838,"spruce",-477,140],[32975,"tilia",-396,134],[35146,"tilia",-402,167.5]])c<=a.count&&n(c)[0]===b&&u.push({id:c,source:c,x:m,y});return{count:a.count+f.length,publicId:c=>c>a.count?f[c-a.count-1]:c,plan:{...i,gardens:{...i.gardens,[Xi]:sl}},groups:l.map(c=>d.has(c.key)?{...c,rows:c.rows.concat(d.get(c.key))}:c),apply(c,b){for(let{id:m,x:y,y:x,yaw:w,source:A}of u){let I=m*16;m!==A&&c.copyWithin(I,A*16,A*16+16),c[I]=y,c[I+1]=x,c[I+2]=b.level(y,x),w!==void 0?c[I+3]=w:m!==A&&(c[I+3]+=m*2.39996%(Math.PI*2))}}}}(()=>{let e=n0("yaroslavl");var o;function r(t){o=t}function n(t){let s=document.getElementById(t);if(!s)throw new Error(`Missing element ${t}`);return s}var i=t=>n(t),a=t=>n(t),l=t=>n(t),f=t=>n(t),u=document.documentElement,d=(t,s,p)=>Math.max(s,Math.min(t,p)),h=t=>t.toLocaleString("ru-RU",{maximumFractionDigits:1}),c=(t,s)=>t.setAttribute("aria-pressed",String(s)),b=(t,s)=>{t.setAttribute("aria-label",s),t.title=s},m=JSON.parse(n("edition").textContent??""),y=m.calendar,x=y.length-1;function w(t,s,p){let g=document.createElement(t);return s!==void 0&&(g.textContent=s),p&&(g.className=p),g}function A(t){let s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("aria-hidden","true");let p=document.createElementNS(s.namespaceURI,"use");return p.setAttribute("href",`#i-${t}`),s.append(p),s}function I(t,s,p){let g=w("a",s);g.href=p,g.target="_blank",g.rel="noopener noreferrer",t.append(g)}function z(t,s){t.replaceChildren();for(let p of new Set(s)){let[g,v]=m.sources[p];I(t,g,v)}}function R(t){let s=0;for(let p=1;p<y.length;p++)Math.abs(y[p]-t)<Math.abs(y[s]-t)&&(s=p);return s}function P(t,s){t.max=String(x),t.value=String(s),t.setAttribute("aria-valuetext",`${String(y[s])} год`),t.style.setProperty("--fill",`${100*s/x}%`)}function D(t,s){return`data:${s};base64,${n(`asset-${t}`).textContent}`}function L(t){if(!Object.hasOwn(m.assets,t))throw new Error("Unknown asset");return m.offline?D(t,t.endsWith(".webp")?"image/webp":t.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${m.path+t}?v=${m.assets[t].slice(0,16)}`}var U=t=>L(`model-${t}.webp`);function V(t){let s=atob(t),p=new Uint8Array(s.length);for(let g=0;g<s.length;g++)p[g]=s.charCodeAt(g);return p.buffer}var Z=1024*1024;function N(t){if(!t)throw new Error("Damaged or missing asset")}async function G(t,s,p,g){let v=t.getReader(),k=[],T=0;try{for(;;){p.throwIfAborted();let{value:F,done:E}=await v.read();if(E)break;if(T+=F.byteLength,T>s)throw new qt("SIZE","integrity",{bytes:T});g?.(F.byteLength),k.push(F)}}finally{await v.cancel()}let M=new Uint8Array(T),S=0;for(let F of k)M.set(F,S),S+=F.byteLength;return M.buffer}async function B(t,s,p){s.throwIfAborted(),N(Object.hasOwn(m.assets,t));let g=8*Z,v;if(m.offline){let M=n(`asset-${t}`).textContent;N(M&&M.length<=g*4/3),v=V(M)}else{let M=await fetch(L(t),{signal:s});v=await G(ds(M,t,m.assets[t]),g,s,p)}let k={asset:t,expectedVersion:m.assets[t].slice(0,16),bytes:v.byteLength,status:m.offline?void 0:200},T=await crypto.subtle.digest("SHA-256",v).catch(()=>{throw new qt("CRYPTO","integrity",k)});if(Array.from(new Uint8Array(T),M=>M.toString(16).padStart(2,"0")).join("")!==m.assets[t])throw new qt("HASH","integrity",k);if(s.throwIfAborted(),t.endsWith(".webp"))return v;try{let M=new Blob([v]).stream().pipeThrough(new DecompressionStream("gzip"));return await G(M,20*Z,s)}catch(M){throw s.throwIfAborted(),vo(M,"GZIP_STREAM","unpack",k)}}async function C(t,s,p,g){p?.throwIfAborted();let v=new AbortController,k=()=>v.abort();p?.addEventListener("abort",k,{once:!0});let T=!1,M=0,S=H0(s&&!m.offline?t:"",()=>{T=!0,k()},F=>{M+=F,g?.(F)});try{if(s)return await B(t,v.signal,S.received);let F;if(m.offline)F=new Blob([V(n(`asset-${t}`).textContent??"")]).stream();else{let E=await fetch(L(t),{signal:v.signal});if(!E.ok||!E.body)throw new Error("Unavailable resource");F=E.body}return await new Response(F.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(F){throw p?.throwIfAborted(),s?vo(F,T?"TIMEOUT":"FETCH","fetch",{asset:t,expectedVersion:m.assets[t]?.slice(0,16),bytes:M}):F}finally{S.close(),p?.removeEventListener("abort",k)}}function O(t,s){return C(t,!0,s)}function Q(t,s,p){let g=t==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(t),v=!!(m.city&&g&&crypto.subtle);return C(t,v,s,p)}async function st(t){let s=await Q(t);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(s))}var Y,at;function ct(){return at||(at=st("profiles.bin").then(t=>{if(t.objects.length!==m.count+1)throw new Error("Inconsistent index");for(let[s,p]of Object.entries(m.sites))if(t.objects[p.row]?.[0]!==s)throw new Error("Inconsistent object");for(let[s,p]of Object.entries(t.redirects))if(!t.objects[Number(s)]||!t.objects[p]||t.redirects[p])throw new Error("Inconsistent replacement");return Y=t,t}).catch(t=>{throw at=void 0,t})),at}function nt(t){let s=Y.objects[t];if(!s)throw new Error("Unknown object");return s}function ht(t){let s=nt(t)[7];return s?Y.groups[s]:[t]}function mt(t,s){let p=nt(t),g=Y.gaps[t];return p[1]<=s&&s<p[2]&&!(g&&g[0]<=s&&s<g[1])}function gt(t,s){if(!t)return;let p=y[s];return ht(Y.redirects[t]??t).find(g=>mt(g,p))}function yt(t,s){if(!m.city||m.count+t.length!==m.city.count)throw new Error("Unregistered city extension");if(Y.objects.length!==m.city.count+1){if(Y.objects.length!==m.count+1||Object.keys(s).some(p=>Object.hasOwn(Y.houses,p)))throw new Error("Conflicting city extension");Y={...Y,objects:Y.objects.concat(t),houses:{...Y.houses,...s}}}}function Pt(t){let s=new DataView(t);if(s.byteLength<32||s.getUint32(0,!0)!==827474265)throw new Error("Model header");let p=s.getUint32(4,!0),g=[8,12,16].map(S=>s.getFloat32(S,!0)),v=[20,24,28].map(S=>s.getFloat32(S,!0));if(![...g,...v].every(Number.isFinite)||Math.min(...v)<=0)throw new Error("Model dimensions");let k=(t.byteLength-32-8*p)/6;if(k<=0||k>12e5||k%3!==0||p<1||p>256)throw new Error("Model size");let T=[],M=32;for(let S=0;S<p;S++){let F=s.getUint32(M,!0);if(F===0||F%3!==0||M+8+F*6>t.byteLength)throw new Error("Material size");let E=s.getUint32(M+4,!0);T.push({rgbm:E,points:new Uint16Array(t,M+8,F*3)}),M+=8+F*6}if(M!==t.byteLength)throw new Error("Model length");return{count:k,origin:g,size:v,parts:T}}function Rt(t,s){let{count:p,size:g,parts:v}=Pt(t),k=Math.max(...g),T=new Float32Array(7*(p+6)),M=0;for(let{rgbm:S,points:F}of v)for(let E=0;E<F.length;E+=3){for(let _=0;_<3;_++)T[M++]=(F[E+_]/32767.5-1)*g[_]/k;for(let _=0;_<4;_++)T[M++]=(S>>>_*8&255)/255}for(let[S,F]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])T.set([S,F,-g[2]/k-.002,0,0,0,-1],M),M+=7;return{vertices:T,count:p,angle:s}}async function Yt(t){if(Object.hasOwn(Y.houses,t)){let p=Y.houses[t][9],g=await st(typeof p=="number"?`houses-${p}.bin`:p);if(!Object.hasOwn(g,t))throw new Error("Model missing from pack");return Rt(V(g[t]),-25)}let s=await Q(`mesh-${t}.bin`);return Rt(s,m.models[t].view)}function pt(t){return[Math.sin(t.yaw),Math.cos(t.yaw),Math.sin(t.pitch),Math.cos(t.pitch)]}function Kt(t,s,p,g){let[v,k,T,M]=pt(g),S=t.vertices,F=1/0,E=-1/0,_=-1/0,$=1/0;for(let q=0;q<t.count*7;q+=7){let K=S[q],H=S[q+1],rt=S[q+2],W=k*K-v*H,tt=(v*K+k*H)*T+rt*M;F=Math.min(F,W),E=Math.max(E,W),_=Math.max(_,tt),$=Math.min($,tt)}let j=Math.min(.81*s/Math.max(.3,E-F),.78*p/Math.max(.38,_-$))*g.zoom;return[2*j/s,2*j/p,-(F+E)*j/s,-($+_)*j/p]}var Ye=`#version 300 es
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
}`,Qt=`#version 300 es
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
}`;function oe(t,s){function p(E){let _=s.createProgram();if(!_)throw new Error("Program");for(let[$,j]of[[s.VERTEX_SHADER,Ye],[s.FRAGMENT_SHADER,E]]){let q=s.createShader($);if(!q)throw new Error("Shader");if(s.shaderSource(q,j),s.compileShader(q),!s.getShaderParameter(q,s.COMPILE_STATUS))throw new Error(s.getShaderInfoLog(q)??"Shader");s.attachShader(_,q),s.deleteShader(q)}if(s.linkProgram(_),!s.getProgramParameter(_,s.LINK_STATUS))throw new Error("Could not link shaders");return{prog:_,basis:s.getUniformLocation(_,"basis"),scale:s.getUniformLocation(_,"scale"),pass:s.getUniformLocation(_,"shadowPass")}}let g=p(`#version 300 es
precision highp float;
void main(){}`),v=p(Qt),k=s.createFramebuffer(),T=s.createTexture(),M=s.createBuffer();if(!k||!T||!M)throw new Error("Graphics allocation");let S=Math.min(1536,s.getParameter(s.MAX_TEXTURE_SIZE));s.bindTexture(s.TEXTURE_2D,T),s.texImage2D(s.TEXTURE_2D,0,s.DEPTH_COMPONENT24,S,S,0,s.DEPTH_COMPONENT,s.UNSIGNED_INT,null);for(let E of[s.TEXTURE_MAG_FILTER,s.TEXTURE_MIN_FILTER])s.texParameteri(s.TEXTURE_2D,E,s.LINEAR);for(let E of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T])s.texParameteri(s.TEXTURE_2D,E,s.CLAMP_TO_EDGE);if(s.texParameteri(s.TEXTURE_2D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_COMPARE_FUNC,s.LEQUAL),s.bindFramebuffer(s.FRAMEBUFFER,k),s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,T,0),s.drawBuffers([s.NONE]),s.readBuffer(s.NONE),s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");s.bindFramebuffer(s.FRAMEBUFFER,null),s.enable(s.DEPTH_TEST),s.bindBuffer(s.ARRAY_BUFFER,M);for(let[E,_,$]of[[0,3,0],[1,4,12]])s.enableVertexAttribArray(E),s.vertexAttribPointer(E,_,s.FLOAT,!1,28,$);let F;return{kind:"webgl2",upload(E){F=E,s.bufferData(s.ARRAY_BUFFER,E.vertices,s.STATIC_DRAW)},render(E){let{width:_,height:$}=t,j=pt(E);s.bindTexture(s.TEXTURE_2D,null),s.useProgram(g.prog),s.uniform1i(g.pass,1),s.uniform4fv(g.basis,j),s.bindFramebuffer(s.FRAMEBUFFER,k),s.viewport(0,0,S,S),s.clear(s.DEPTH_BUFFER_BIT),s.drawArrays(s.TRIANGLES,0,F.count),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindTexture(s.TEXTURE_2D,T),s.useProgram(v.prog),s.uniform1i(v.pass,0),s.uniform4fv(v.basis,j),s.uniform4fv(v.scale,Kt(F,_,$,E)),s.viewport(0,0,_,$),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT);let q=E.pitch>0?F.count+6:F.count;s.drawArrays(s.TRIANGLES,0,q)}}}function ke(t){let s=t.getContext("2d");if(!s)throw new Error("Missing renderer");let p,g;return{kind:"canvas2d",upload(v){p=v,g=new Float32Array(3*v.count)},render(v){let[k,T,M,S]=pt(v),{width:F,height:E}=t,_=s.createImageData(F,E),$=new Float32Array(F*E).fill(1/0),[j,q,K,H]=Kt(p,F,E,v),rt=p.vertices,W=g;for(let tt=0,J=0;tt<p.count*7;tt+=7,J+=3){let it=k*rt[tt]+T*rt[tt+1];W[J]=(1+K+j*(T*rt[tt]-k*rt[tt+1]))*.5*F,W[J+1]=(1-H-q*(M*it+S*rt[tt+2]))*.5*E,W[J+2]=S*it-M*rt[tt+2]}for(let tt=0,J=3;tt<W.length;tt+=9,J+=21){let it=W[tt],lt=W[tt+1],wt=W[tt+2],Mt=W[tt+3]-it,Jt=W[tt+4]-lt,jt=W[tt+5]-wt,X=W[tt+6]-it,ut=W[tt+7]-lt,bt=W[tt+8]-wt,Et=Mt*ut-Jt*X;if(Math.abs(Et)<.01)continue;let Ft=Math.max(0,Math.floor(Math.min(it,W[tt+3],W[tt+6]))),Tt=Math.min(F-1,Math.ceil(Math.max(it,W[tt+3],W[tt+6]))),Bt=Math.max(0,Math.floor(Math.min(lt,W[tt+4],W[tt+7]))),Ut=Math.min(E-1,Math.ceil(Math.max(lt,W[tt+4],W[tt+7]))),te=(jt*ut-Jt*bt)/Et*j*F/2,Ze=(Mt*bt-jt*X)/Et*q*E/2,Zo=255*(.66+.48*Math.max(0,(.59*te+.61*Ze+.53)/Math.sqrt(te*te+Ze*Ze+1))),Nr=rt[J]*Zo,Fo=rt[J+1]*Zo,Po=rt[J+2]*Zo;for(let lo=Bt;lo<=Ut;lo++)for(let zo=Ft;zo<=Tt;zo++){let Ka=zo+.5-it,Za=lo+.5-lt,Or=(Ka*ut-Za*X)/Et;if(Or<0||Or>1)continue;let oi=(Mt*Za-Jt*Ka)/Et;if(oi<0||oi+Or>1)continue;let Jo=F*lo+zo,Ja=wt+jt*Or+bt*oi;$[Jo]<=Ja||($[Jo]=Ja,_.data[4*Jo]=Nr,_.data[4*Jo+1]=Fo,_.data[4*Jo+2]=Po,_.data[4*Jo+3]=255)}}s.putImageData(_,0,0)}}}var Ne=class{surface=n("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=n("viewer");spin=n("spin");preview=l("still");chooser=n("viewer-choice");constructor(){i("closer").onclick=()=>this.scale(1.17),i("farther").onclick=()=>this.scale(1/1.17),i("initial").onclick=()=>this.reset(),i("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},i("district").onclick=()=>this.show(!0),i("places").onclick=()=>this.show(!0),n("place-note").textContent=m.places.caption,i("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(n("model-area")),this.bind()}bind(){let t=this.surface;t.onpointerdown=s=>{s.button===0&&(t.setPointerCapture(s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}))},t.onpointermove=s=>{let p=this.pointers.get(s.pointerId);if(!p)return;let g={x:s.clientX,y:s.clientY};if(this.pointers.size===1)this.view.yaw+=(g.x-p.x)*.011,this.view.pitch=d(this.view.pitch+(g.y-p.y)*.009,-.18,1.53),this.requestDraw();else{let v=[...this.pointers.values()].find(k=>k!==p);v&&this.scale(Math.hypot(g.x-v.x,g.y-v.y)/Math.max(1,Math.hypot(p.x-v.x,p.y-v.y)))}this.pointers.set(s.pointerId,g)},t.onpointercancel=t.onpointerup=t.onlostpointercapture=s=>{this.pointers.delete(s.pointerId)},t.onwheel=s=>{s.preventDefault(),this.scale(Math.exp(-d(s.deltaY,-150,150)*.002))},t.onkeydown=s=>{if(s.key==="ArrowLeft")this.view.yaw-=.22;else if(s.key==="ArrowRight")this.view.yaw+=.22;else if(s.key==="ArrowDown")this.view.pitch=d(this.view.pitch+.14,-.18,1.53);else if(s.key==="ArrowUp")this.view.pitch=d(this.view.pitch-.14,-.18,1.53);else if(s.key==="+"||s.key==="=")this.scale(1.17);else if(s.key==="-")this.scale(1/1.17);else if(s.key==="Home")this.reset();else return;s.preventDefault(),this.requestDraw()},t.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let t=this.surface.cloneNode(!1);this.surface.replaceWith(t),this.surface=t,this.bind(),this.engine=ke(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let t=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(t)try{this.engine=oe(this.surface,t)}catch{this.fallback()}else this.engine=ke(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(t){this.view.zoom=d(this.view.zoom*t,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let t=this.surface,s=this.engine.kind==="webgl2"?28e5:134e4,p=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(s/(t.clientWidth*t.clientHeight))),g=Math.round(t.clientWidth*p),v=Math.round(t.clientHeight*p);t.width!==g&&(t.width=g),t.height!==v&&(t.height=v),this.engine.render(this.view),t.dataset.angle=this.view.yaw.toFixed(5),t.dataset.zoom=this.view.zoom.toFixed(3)}))}show(t){this.contextView=t;let s=t||!this.mesh;this.surface.hidden=s,n("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",s),this.preview.hidden=!s;let p=t&&m.places.entries.includes(this.key);this.container.classList.toggle("places",p),n("place-note").hidden=!p,p?(this.preview.src=L("landmarks.webp"),this.preview.alt=m.places.alt,this.spin.textContent=""):t?(this.preview.src=L(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(m.districts[this.key])} год`):(s&&(this.preview.alt="Модель на нейтральном фоне",m.models[this.key]?this.preview.src=U(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),c(i("district"),t&&!p),c(i("places"),p),c(i("rotate"),!t)}failed=!1;async set(t,s,p){this.study=s,this.row=p;let g=++this.revision;this.key=t,this.mesh=void 0;let v=Object.hasOwn(m.districts,t),k=m.places.entries.includes(t);this.failed=!1,i("district").hidden=!v,i("places").hidden=!k,this.chooser.hidden=!v&&!k,this.preview.onerror=()=>{g===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(v&&this.contextView&&!this.container.classList.contains("places"));try{let T=s?s(t,p):await Yt(t);if(this.revision!==g)return;this.init().upload(T),this.mesh=T,this.surface.dataset.key=t,this.reset(),this.show(this.contextView)}catch{this.revision===g&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(t){this.container.classList.toggle("wide",t);for(let s of f("story").querySelectorAll(".top, .story-track, .locator, #story-text"))s.inert=t;b(i("screen"),t?"Свернуть модель":"Развернуть модель"),i("screen").replaceChildren(A(t?"close":"expand")),t&&i("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Oe=0,Ve=-1,Ke=0,yr=0,Ho="",Xo=new Ne,Ae=f("story"),Mo=a("history"),pn=0;function Ki(t){let s=y.findIndex(g=>g>=t[1]&&g<t[2]),p=s;if(s>=0)for(;p<x&&y[p+1]<t[2];)p++;return[s,p]}function Ds(t,s){let[p,g]=Ki(t);return p<0?s:d(s,p,g)}function Ls(){let t=na();if(Ho)t.set("object",Ho);else if(Oe){let s=nt(Oe)[0];t.set("object",m.sites[s]?s:String(Oe)),t.set("year",String(y[Ve]))}return t}function Zi(t){let s=n("related"),p=n("related-links");s.hidden=t.length===0,p.replaceChildren();for(let g of t){let v=w("button",m.models[g].name);v.dataset.target=g,v.append(A("right")),v.onclick=()=>{Ji(g)},p.append(v)}}function Ji(t,s=At[St]){return Object.hasOwn(m.essays,t)?ta(t):mn(m.sites[t].row,s,!0)}function Qi(){f("directory").open&&f("directory").close(),n("share-state").replaceChildren(),i("share").hidden=m.offline,b(i("share"),"Скопировать ссылку"),Yo("story"),n("notes").scrollTop=0,n("story-body").scrollTop=0}async function ta(t){let s=m.essays[t],p=bn();o?.stop();try{if(await ct(),ko!==p)return;++Ke,clearTimeout(pn),Oe=0,yr=0,Ve=-1,Ho=t,Ae.classList.add("essay"),n("order-action").hidden=!0,i("city-focus").hidden=!0,n("story-type").textContent=s.category,n("story-title").textContent=m.models[t].name,n("duration").textContent="Иллюстрация вне карты",n("fact").textContent=s.lead,n("dimensions").textContent="",n("approximation").textContent=s.note,n("phases").hidden=!0,n("phases").replaceChildren();let g=n("essay-text");g.replaceChildren(),g.hidden=!1;for(let[v,k]of s.sections)g.append(w("h3",v),w("p",k));Zi(s.related),n("accuracy").open=!0,z(n("references"),[...s.sections.flatMap(([,,v])=>v),...m.places.entries.includes(t)?m.places.references:[]]),Qi(),Ao(Ls()),Xo.set(t)}catch{if(ko!==p)return;f("directory").open?n("count").textContent=Wo:oa(Wo)}}function vr(t,s){if(y[s]>=2020&&t===We&&nt(t)[0]===_s)return br;if(y[s]>=2020&&t===io&&nt(t)[0]===Is)return zs;if(y[s]<2026&&ve.has(nt(t)[0]))return Ec}function ea(t,s){Ho="",i("city-focus").hidden=!m.city,Ae.classList.remove("essay"),n("essay-text").hidden=!0,n("essay-text").replaceChildren();let p=nt(t),g=p[0],v=m.models[g],[k,T,M]=dl(p),S=vr(t,s),F=S===zs,E=m.sites[g]?"Архитектура и памятники":p[6]==="survey"?"По контуру карты":m.landscape[p[6]]?.[2]??js[p[6]][0];n("story-type").textContent=`${E} · № ${t}`,n("story-title").textContent=F?Oi:S===br?Gi:yn(p),Zi(m.related[g]??[]),n("fact").textContent=k,n("approximation").textContent=T,n("duration").textContent=`В модели ${aa(p)}`,n("dimensions").textContent=v?`Габариты модели ${v.size.map(h).join(" × ")} м.`:"";let _=n("references");if(z(_,M),p[8]){let W={n:"node",r:"relation",w:"way"}[p[8][0]];W&&I(_,`Место на OpenStreetMap · ${p[8]}`,`https://www.openstreetmap.org/${W}/${p[8].slice(1)}`)}F&&(n("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",n("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.",I(_,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),I(_,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/")),S===br&&(n("fact").textContent="Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.",n("approximation").textContent="Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.",n("duration").textContent="Современный облик в атласе с 2020 года.",I(_,"Архитектурное бюро ДК · фотографии и план","https://www.dainov-dk.ru/ru/projects/39"));let $=n("phases");$.replaceChildren();let j=ht(t);if($.hidden=j.length<2,!$.hidden)for(let W of j){let tt=nt(W),J=w("button",String(tt[1]));b(J,`${yn(tt)} · ${tt[1]}`),c(J,t===W),J.onclick=()=>{mn(W,R(tt[1]),!0)},$.append(J)}let q=i("first"),K=i("last"),[H,rt]=Ki(p);q.hidden=H<0,K.hidden=rt<0||rt===H,q.hidden||(q.textContent=`Первый · ${y[H]}`),K.hidden||(K.textContent=`Последний · ${y[rt]}`),q.onclick=()=>{To(H)},K.onclick=()=>{To(rt)},yr=t,Xo.set(g,vr(t,s),t)}function qs(t){P(Mo,t),i("prior").disabled=t<=0,i("following").disabled=t>=x}async function To(t,s=Oe){if(!s||!Ae.open)return;clearTimeout(pn);let p=++Ke,g=d(t,0,x),v=y[g];qs(g),n("order-action").hidden=!0;let k=gt(s,g),T=k??s;i("city-focus").disabled=!0,n("visibility").textContent=`Карта ${v} года…`;try{let M=await o.inspect(T,g);if(p!==Ke||!Ae.open)return;if(!M)throw new Error("Cannot display this date");i("city-focus").disabled=!1;let S=Ds(nt(T),g);if(n("city-focus-label").textContent=S===g?"Показать на 3D-карте":`Показать на 3D-карте · ${y[S]} год`,(yr!==T||Xo.study!==vr(T,g))&&ea(T,g),n("order-action").hidden=!k||!G0(m,Y,T),Oe=T,Ve=g,b(i("share"),"Скопировать ссылку"),n("share-state").textContent="",Ao(Ls()),k)n("visibility").textContent=`${v} год · объект на 3D-карте`;else{let F=ht(T),E=v<nt(F[0])[1],_=v>=nt(F[F.length-1])[2];n("visibility").textContent=E?`В ${v} году объекта ещё нет.`:_?`В ${v} году этого объекта уже нет.`:`В ${v} году на этом месте перерыв между постройками.`}}catch{if(p!==Ke)return;n("visibility").textContent=Wo,Ve>=0&&qs(Ve),i("city-focus").disabled=Ve<0}}async function mn(t,s,p=!1){let g=bn();o?.stop();try{if(await ct(),ko!==g)return;t=Y.redirects[t]??t;let v=nt(t),k=s;if(k<0&&(k=At[St]),p&&(k=Ds(v,k)),ko!==g)return;(!Ae.open||Ho)&&(Oe=t,Ve=k,ea(t,k)),Qi(),await To(k,t)}catch{if(ko!==g)return;f("directory").open?n("count").textContent=Wo:oa(Wo)}}function cl(t){i("city-focus").onclick=()=>{if(!Oe||Ve<0)return;let s=Oe,p=Ds(nt(s),Ve);Ae.addEventListener("close",()=>t(s,p),{once:!0}),Ae.close()},Ae.addEventListener("cancel",s=>{Xo.expanded()&&(s.preventDefault(),Xo.expand(!1))}),Ae.addEventListener("close",()=>{Ae.open||(o?.stop(),Ke++,bn(),clearTimeout(pn),Xo.close(),Ho="",Ae.classList.remove("essay"),Oe=0,yr=0,Ve=-1,Ao())}),Mo.oninput=()=>{let s=Mo.valueAsNumber;Ke++,o?.stop(),i("city-focus").disabled=!0,qs(s),n("visibility").textContent=`Год ${y[s]}`,clearTimeout(pn),pn=window.setTimeout(()=>{To(s)},90)},Mo.onchange=()=>{To(Mo.valueAsNumber)},i("prior").onclick=()=>{To(Mo.valueAsNumber-1)},i("following").onclick=()=>{To(Mo.valueAsNumber+1)},i("share").onclick=async()=>{let s=Ke,p=Ls(),g=location.origin+location.pathname+"#"+p.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(g),s!==Ke)return;n("share-state").textContent="Ссылка на этот объект скопирована.",b(i("share"),"Ссылка скопирована")}catch{if(s!==Ke)return;let v=n("share-state"),k=w("input");k.value=g,k.readOnly=!0,k.setAttribute("aria-label","Ссылка на объект"),v.replaceChildren(k),k.focus(),k.select()}}}var At={a:0,b:x},St="b",ko=0;function bn(){return++ko}function gn(t,s,p){y.includes(t)&&y.includes(s)&&(At.a=R(t),At.b=R(s)),St=p}var Wo="Не удалось загрузить данные. Попробуйте ещё раз.";function Yo(t){o?.stop(),ko++;let s=f(t);s.open||s.showModal()}function oa(t){be(t)}function na(){let t=y[At.a],s=y[At.b],p=new URLSearchParams;return p.set("compare",`${t},${s}`),St==="a"&&p.set("active","a"),o?.save(p),p}function Ao(t=na()){let s=`#${t.toString().replaceAll("%2C",",")}`;!m.offline&&location.hash!==s&&history.replaceState(null,"",s)}function ra(t){let s=m.timeline[0];for(let p of m.timeline){if(p[0]>t)break;s=p}return s}function sa(t){return o.choose(d(t,0,x))}function ia(){n("dates-side").textContent=`3D-карта · ${y[At[St]]}`;let t=a("jump");t.value=String(y[At[St]]),n("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let s=n("event-list");s.replaceChildren();let p;for(let[g,v]of m.timeline){let k=w("button");k.append(w("b",String(g)),w("span",v)),k.onclick=()=>{f("events").close(),sa(R(g))},g<=y[At[St]]&&(p=k),s.append(k)}p?.setAttribute("aria-current","true"),Yo("events"),n("events").querySelector(".dialog-body")?.scrollTo(0,0)}function ll(){a("jump").oninput=()=>{let t=a("jump").valueAsNumber;n("nearest").textContent=Number.isFinite(t)&&t>=1010&&t<=2026?`Откроется карта ${y[R(t)]} года.`:"Выберите год с 1010 по 2026."},n("go").onsubmit=t=>{t.preventDefault();let s=R(a("jump").valueAsNumber);f("events").close(),sa(s)}}var js={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},yn=t=>Y.houses[t[0]]?.[0]??(t[6]==="lyceum"?"Демидовский лицей":m.models[t[0]]?.name??"Объект"),aa=t=>t[2]>2026?`с ${t[1]} года`:`${t[1]}–${t[2]-1}`,Cs=t=>t.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),fl=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),ca={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},hl={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function ul(){let t=new Map;return Y.objects.forEach((s,p)=>{!s||!Object.hasOwn(m.landscape,s[6])||(t.has(s[6])||t.set(s[6],[]),t.get(s[6]).push(p))}),t}function dl(t){let s=t[0],p=Y.houses[s],g=m.landscape[t[6]];if(g)return[g[2],g[3],g[4]];if(m.stories[s])return m.stories[s];if(p){let[,M,S,F,E,_,$,j,q]=p,K={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(E?j==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+S+($?" по данным карты":" по оценке")+". Высота стен "+h(M)+" м"+(_?" по данным карты":" по расчёту")+". Крыша "+(K[F]??F)+(q?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",j]]}let[,v,k]=js[t[6]],T=t[6]==="tree"||t[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[v,T,k]}var xr="sites",wr=36,Bs=0,la=new Map;function pl(t,s){let p=la.get(t);if(p)return p;let g=Cs([yn(s),s[0],s[8],js[s[6]]?.[0],m.landscape[s[6]]?.[2],ca[s[0]],hl[s[7]]].join(" "));return la.set(t,g),g}function fa(t,s,p,g){let v=w("button",void 0,"item");if(m.models[t]){let T=w("img");T.alt="",T.width=132,T.height=88,T.loading="lazy",T.src=U(t),v.append(T)}else v.append(w("span",`№ ${g}`,"overline"));let k=w("span",s,"name");return k.append(w("small",p)),v.append(k,A("right")),v}function ml(t,s){if(typeof t=="string"){let T=fa(t,m.models[t].name,m.essays[t].category);return T.dataset.essay=t,T.onclick=()=>{Ji(t)},T}let p=nt(t),g=vr(t,s),v=g===zs?Oi:g===br?Gi:yn(p),k=fa(p[0],v,`${aa(p)} · № ${t}`,t);return k.dataset.row=String(t),k.onclick=()=>{mn(t,s,!0)},k}async function Mr(t=!0){let s=++Bs,p=At[St],g=xr,v=n("rows"),k=n("count");i("more").hidden=!0,t&&(wr=36,n("matches").scrollTop=0,v.replaceChildren());for(let T of document.querySelectorAll("[data-filter]"))c(T,T.dataset.filter===xr);k.textContent="Открываем каталог…";try{await ct();let T=Y;if(s!==Bs||!f("directory").open)return;let M=Cs(a("search").value),S=M&&/^\d+$/.test(M)?Number(M):0,F=M.split(" ").filter(Boolean).map(J=>fl.get(J)??J),E=J=>F.every(it=>J.includes(it)),_=[],$=y[p]<2020?null:el(M)&&T.objects[io]?.[0]===Is?io:nl(M)&&T.objects[We]?.[0]===_s?We:null,j=J=>{if(T.redirects[J]){if(!S)return;J=T.redirects[J]}let it=T.objects[J];if(it&&!(g==="frame"&&!mt(J,y[p]))&&!(S&&J!==(T.redirects[S]??S))){if(!S&&F.length){let lt=pl(J,it);if(!E(lt)&&J!==$)return}_.push(J)}},q=F.length>0&&!S,K=(J,it)=>nt(J)[1]-nt(it)[1];if(g==="sites"&&!S){for(let{row:J}of Object.values(m.sites))j(J);if($&&j($),F.length){let J=new Set;for(let[it,lt]of ul())for(let wt of lt){let Mt=it+"/"+nt(wt)[0];J.has(Mt)||(J.add(Mt),j(wt))}}q&&_.sort(K)}else if(S)j(S);else{for(let it=1;it<T.objects.length;it++)j(it);let J=it=>{let lt=nt(it);return m.sites[lt[0]]?0:lt[6]==="survey"?1:lt[6]==="grove"?3:2};_.sort((it,lt)=>{let wt=J(it);return wt-J(lt)||(q&&wt===0?K(it,lt):0)})}let H=g==="frame"||S?[]:Object.keys(m.essays).filter(J=>E(Cs([m.models[J].name,m.essays[J].category,ca[J]].join(" ")))),rt=q&&g==="sites"?[..._,...H]:[...H,..._],W=rt.length;k.textContent=W?`Найдено ${h(W)}${g==="frame"&&p>=0?` · ${y[p]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let tt=document.createDocumentFragment();for(let J of rt.slice(0,wr))tt.append(ml(J,p));v.replaceChildren(tt),i("more").hidden=W<=wr}catch{s===Bs&&(k.textContent=Wo)}}function ha(t=""){xr="sites";let s=a("search");s.value=t,Yo("directory"),Mr()}function bl(){i("locate").onclick=()=>ha(),a("search").oninput=()=>{Mr()},i("more").onclick=()=>{wr+=36,Mr(!1)};for(let t of document.querySelectorAll("[data-filter]"))t.onclick=()=>{xr=t.dataset.filter??"sites",Mr()}}var Us=["map","walk","run","fly"],ua=Us.slice(1),da=6,pa=1500;function Zt(t){return t.mode==="walk"||t.mode==="run"}function ma(t,s=!1){return t.mode==="run"||s?5:2.9}var vn={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Ns(t,s){return{...vn,tilt:t<s*.8?47:vn.tilt}}var xn=Math.PI/180,Tr=t=>Math.sin(xn*t),kr=t=>Math.cos(xn*t);function wn(t,s){let[p,g]=s.origin,[v,k]=s.grid;return t.x=d(t.x,p+6,p+(v-1)*s.cell-6),t.y=d(t.y,g+6,g+(k-1)*s.cell-6),t.heading=(t.heading%360+540)%360-180,t.tilt=d(t.tilt,t.mode==="map"?12:-77,Zt(t)?74:90),t.distance=t.mode==="fly"?d(t.distance,da,pa):d(t.distance,18,7200),t}function Os(t,s,p=vn){let g=t?.split(",");if(!g||g.length!==6||!g.every(_=>/^-?\d{1,5}(\.\d{1,4})?$/.test(_)))return{...p};let[v,k,T,M,S,F]=g.map(Number),E=Us[F];return E?wn({x:v,y:k,distance:T,heading:M,tilt:S,mode:E},s):{...p}}function Ar(t){return[t.x,t.y,t.distance,t.heading,t.tilt,Us.indexOf(t.mode)].map(s=>Math.round(s*100)/100).join(",")}function Er(t,s,p){let g=Tr(t.heading),v=kr(t.heading),k=Tr(t.tilt),T=kr(t.tilt),M=[g*T,v*T,-k],S=[v,-g,0],F=[g*k,v*k,T],E=t.mode==="map",_=E?t.distance:0,$=t.x-_*M[0],j=t.y-_*M[1],q=Zt(t)&&t.tier==="deck"?Math.max(Dt.top,s.level(t.x,t.y)):Math.max(0,s.level(t.x,t.y)),K=E?Math.max(q+Math.min(11,_*.09)+_*k,s.level($,j)+2):q+(Zt(t)?1.72:t.distance),H=(E?.41:.57)*Math.max(1,Math.min(1.7,.87/p));return{eye:[$,j,K],right:S,up:F,forward:M,horizontal:H*p,vertical:H,near:E?Math.max(.35,_*.005):.14,far:15e3}}function gl(t,s,p,g){let v=s-t.eye[0],k=p-t.eye[1],T=g-t.eye[2],M=F=>F[0]*v+F[1]*k+F[2]*T,S=M(t.forward);return{x:.5+M(t.right)/(2*S*t.horizontal),y:.5-M(t.up)/(2*S*t.vertical),depth:S}}function Vs(t,s,p,g){let v=(p*2-1)*t.horizontal,k=(1-g*2)*t.vertical,T=t.forward.map((_,$)=>_+v*t.right[$]+k*t.up[$]);if(T[2]>-.1)return;let[M,S,F]=t.eye,E=-F/T[2];for(let _=0;_<4;_++)E=(Math.max(0,s.level(M+E*T[0],S+E*T[1]))-F)/T[2];if(!(E<=0||E>t.far))return{x:M+E*T[0],y:S+E*T[1]}}function Eo(t,s,p){let g=Tr(t.heading),v=kr(t.heading);t.x+=s*v+p*g,t.y+=p*v-s*g}function yl(t,s,p,g,v=.5,k=.5){let T=Vs(Er(t,s,p),s,v,k);t.distance=d(t.distance*g,18,7200);let M=Vs(Er(t,s,p),s,v,k);T&&M&&(t.x+=T.x-M.x,t.y+=T.y-M.y)}var $s=new TextDecoder("utf-8",{fatal:!0});function xt(t){if(!t)throw new Error("Повреждены данные 3D-карты")}function vl(t,s){let p=new DataView(s).getUint32(0,!0);xt(p%4===0&&p+4+4*t.count*(13+t.eras.length)===s.byteLength);let g=JSON.parse($s.decode(new Uint8Array(s,4,p))),v=new Float32Array(s,4+p);xt(g.format===t.format&&v.every(Number.isFinite)&&g.binding.length===3&&g.binding[0]===m.world&&g.binding[1]===m.catalogue&&g.binding[2]===m.assets["profiles.bin"]&&g.dates.length===y.length&&g.extra.length+m.count===t.count&&Object.keys(g.houses).length+m.blocks===t.blocks);for(let[T,M,S,F,E]of g.dates){xt(t.eras.includes(T)&&t.seasons.includes(M)&&t.seasons.includes(S)&&Number.isFinite(F)&&F>=0&&F<=1&&E.length<100);for(let[_,$,j]of E)xt(Number.isInteger(_)&&_>0&&_<=m.count&&nt(_)[6]==="navigation"&&Number.isFinite($)&&Number.isFinite(j))}for(let T of g.extra){let[M,S,F]=T;xt(T.length===11&&Number.isInteger(S)&&Number.isInteger(F)&&S>=1010&&S<F&&F<=2027&&(T[6]==="tree"&&M==="tilia"||T[6]==="survey"&&Object.hasOwn(g.houses,M)))}let k=new Set;for(let T of t.quarters){let M=g.quarters[T];xt(M.length>0&&Object.hasOwn(m.assets,`city3d-tile-${T}.bin`));for(let S of M){xt(Number.isInteger(S)&&S>0&&S<=t.count&&!k.has(S));let F=S<=m.count?nt(S)[0]:g.extra[S-m.count-1][0];xt(Object.hasOwn(Y.houses,F)||Object.hasOwn(g.houses,F)&&g.houses[F][9]===`city3d-tile-${T}.bin`),k.add(S)}}return xt(k.size===t.blocks),{plan:g,fields:v}}function ba(t,s,p,g){let[v,k]=t.grid;xt(p.byteLength===v*k*2);let T=new Int16Array(p),M=new Float32Array(T.length),S=0;for(let E=0;E<M.length;E++){S=(E%v===0?0:S)+T[E];let _=S*.01+(g?.values[E]??0);xt(_>=-100&&_<=300),M[E]=_}return{era:s,values:M,level:(E,_)=>{let $=(E-t.origin[0])/t.cell,j=(_-t.origin[1])/t.cell;if($<0||$>=v-1||j<0||j>=k-1)return-20;let q=Math.floor($),K=Math.floor(j),H=K*v+q,rt=$-q,W=j-K;return(M[H]*(1-rt)+M[H+1]*rt)*(1-W)+(M[H+v]*(1-rt)+M[H+v+1]*rt)*W}}}var xl={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},wl=[0,1,3,3,2,0];function Rr(t,s,p=!1){let{count:g,origin:v,size:k,parts:T}=Pt(t),M=new Float32Array(g*4),S=new Uint32Array(M.buffer),F=0;for(let{points:_,rgbm:$}of T){let j=s.get($);xt(j!==void 0);let q=p&&j===5;q&&xt(_.length%18===0);let K=$&16777215|(q?11:j)<<24;for(let H=0;H<_.length;H+=3)M[F++]=v[0]+k[0]*(_[H]/65535),M[F++]=v[1]+k[1]*(_[H+1]/65535),M[F++]=v[2]+k[2]*(_[H+2]/65535),S[F++]=q?K|wl[H/3%6]<<28:K}let E=Math.hypot(...v.map((_,$)=>Math.max(Math.abs(_),Math.abs(_+k[$]))));return xt(E>0&&E<2e3),{data:M,radius:E,top:v[2]+k[2],bottom:v[2]}}function Gs(t,s){let p=s.reduce((k,T)=>k+(t.get(nt(T)[0])?.data.length??0)/4,0),g=new Float32Array(p*5),v=0;for(let k of s){let T=nt(k)[0],M=t.get(T);xt(M),(k===io&&T===Is||k===We&&T===_s||nr.has(T))&&(g.facades??=[]).push({id:k,start:v/5,end:v/5+M.data.length/4});for(let S=0;S<M.data.length;S+=4)g[v++]=M.data[S],g[v++]=M.data[S+1],g[v++]=M.data[S+2],g[v++]=M.data[S+3],g[v++]=k}return g}var Ml=class al{constructor(s,p,g,v,k){this.meta=s,this.plan=p,this.fields=g,this.base=v;for(let[F,E]of Object.entries(p.palette)){xt(/^[0-9a-f]{8}$/.test(F));let _=F.match(/../g)??[];this.palette.set(Number.parseInt(_.reverse().join(""),16),xl[E]??0)}let{base:T,overview:M}=JSON.parse($s.decode(k)),S=new Map;for(let F=1;F<=s.count;F++){let E=F>m.count?p.extra[F-m.count-1][0]:nt(F)[0];if(nr.has(E)&&(xt(!this.summerRows.has(E)),this.summerRows.set(E,F)),this.forms.has(E)||(xt(Object.hasOwn(T,E)),this.forms.set(E,Rr(V(T[E]),this.palette))),Y.redirects[F]||Object.hasOwn(Y.houses,E)||Object.hasOwn(p.houses,E))continue;let _=S.get(E)??[];_.push(F),S.set(E,_)}for(let[F,E]of S){let _=this.forms.get(F);xt(_&&Object.hasOwn(m.assets,`mesh-${F}.bin`)),this.groups.push({key:F,rows:E,form:_,coarse:Object.hasOwn(M,F)?Rr(V(M[F]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(F)||["tree","garden","grove","avenue"].includes(nt(E[0])[6])})}this.tiles=new Map(s.quarters.map(F=>[F,p.quarters[F]])),xt(Object.keys(T).length===this.forms.size&&Object.keys(M).every(F=>S.has(F))),yt(p.extra,p.houses)}meta;plan;fields;base;groups=[];summerRows=new Map;forms=new Map;tiles;palette=new Map;static async load(s,p){let g=m.city;xt(g?.format==="Y3D1"&&g.grid.every(E=>Number.isInteger(E)&&E>1&&E<=4096)&&g.count>=m.count&&g.count<=1e5&&g.cell>0&&g.cell<=20);let v=g.eras[g.eras.length-1],[k,T,M]=await Promise.all([Q("city3d-layout.bin",s,p),Q("city3d-forms.bin",s,p),Q(`city3d-land-${v}.bin`,s,p),ct()]);s.throwIfAborted();let{plan:S,fields:F}=vl(g,k);return new al(g,S,F,ba(g,v,M),T)}async detail(s,p){let g=await Q(s,p);if(s.startsWith("mesh-"))return Rr(g,this.palette).data;let v=Number(s.slice(12,-4)),k=this.tiles.get(v),T=JSON.parse($s.decode(g));xt(k&&Object.keys(T).length===k.length);let M=new Map;for(let S of k){let F=nt(S)[0];xt(Object.hasOwn(T,F)),M.set(F,Rr(V(T[F]),this.palette,!0))}return Gs(M,k)}epoch(s,p,g){let[v,k,T,M,S]=this.plan.dates[s];xt(v===p.era);let F=this.meta.count,E=this.fields,_=this.meta.eras.indexOf(v)+13,$=va(y[s]),j=il(y[s],$,this,nt),q=new Float32Array(Math.ceil(((j?.count??F)+1)/256)*4096);for(let W=0;W<F;W++){let tt=W+1,J=nt(tt),it=tt*16;q[it]=E[W],q[it+1]=E[F+W],q[it+2]=E[_*F+W],q[it+3]=E[2*F+W];for(let lt=0;lt<3;lt++)q[it+4+lt]=E[(3+lt)*F+W],q[it+8+lt]=E[(6+lt)*F+W],q[it+12+lt]=E[(9+lt)*F+W];q[it+7]=E[12*F+W],q[it+11]=Y.redirects[tt]||!mt(tt,y[s])?J[2]:J[1],q[it+15]=J[2]}for(let[W,tt]of this.plan.growth){let J=tt[s];if(J)for(let it=4;it<=6;it++)q[W*16+it]*=J}for(let[W,tt,J]of S)q[W*16]=tt,q[W*16+1]=J;g&&K0(q,nt,g.clearings),j?.apply(q,p);let K=V0(this,y[s],q,p,m.sites,nt),H=K?$.filter(W=>!["green-garden","green-fountain","green-lyceum"].includes(W)):$,rt;if(y[s]<2026){let W=new ja(this,{index:s,positions:q,surface:p,park:j,summer:K},void 0,!0),tt=j?J=>nt(j.publicId(J)):nt;rt=Ac(j??this,y[s],H,q,p,tt,W)}return{forest:rt,index:s,surface:p,covers:[k,T],blend:M,positions:q,gardens:$,summer:K,park:j,plots:H,gardenKey:H.join("/")+(j?"/vlas-modern":""),december:g}}async prepare(s,p,g){let v=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let{surface:M}of p)v.set(M.era,Promise.resolve(M.source??M));let k=new Map;for(let M of new Set(s)){let S=p.find($=>$.index===M);if(S){k.set(M,Promise.resolve(S));continue}let F=this.plan.dates[M][0],E=v.get(F)??Q(`city3d-land-${F}.bin`,g).then($=>ba(this.meta,F,$,this.base));v.set(F,E);let _=y[M]===2026?Q("city3d-december.bin",g).then(Z0):void 0;k.set(M,Promise.all([E,_,po(y[M])?h0(g):void 0]).then(([$,j,q])=>(g.throwIfAborted(),this.epoch(M,q?O0(this.meta,$,q.values,q.paving):$,j))))}let T=new Map(await Promise.all(Array.from(k,async([M,S])=>[M,await S])));return s.map(M=>{let S=T.get(M);return xt(S),S})}};function ga([t,s]){return{x:(t.x+s.x)/2,y:(t.y+s.y)/2,span:Math.max(3,Math.hypot(t.x-s.x,t.y-s.y)),angle:Math.atan2(s.y-t.y,s.x-t.x)}}function Mn(t){t.mode!=="map"&&(t.distance=t.mode==="fly"?Math.max(100,t.distance*1.6):Math.min(t.distance,260),t.mode="map",t.tilt=42)}function Tl(t,s){let p=new Set,g=new Map,v=n("city-stick"),k=n("city-pins"),T=v.querySelector("span"),M={x:0,y:0},S=0,F=0,E,_=!1,$=0;function j(X){let ut=s.current();if(!ut||!m.city)return;let bt=ut.display.view,Et=bt.mode;X(bt),Et!=="map"&&bt.mode==="map"&&Mt(),wn(bt,m.city),s.move()}function q(X,ut){let bt=s.current();if(!bt)return;let{display:Et,renderer:Ft}=bt;j(Tt=>{if(Tt.mode==="fly"){Tt.distance/=X;return}if(Zt(Tt)){X>1?Mn(Tt):bt.streets?.move(Tt,0,.45*ma(Tt));return}let Bt=t.getBoundingClientRect(),Ut=Et.layout==="side"?2:1,te=ut?(ut.x-Bt.left)/Bt.width*Ut:.5,Ze=ut?(ut.y-Bt.top)/Bt.height:.5;yl(Tt,Ft.surface(),Bt.width/Bt.height/Ut,X,te-Math.floor(te),Ze)})}function K(X,ut){let bt=s.current();if(!bt)return;let{renderer:Et,display:Ft}=bt,Tt=t.getBoundingClientRect(),Bt=Tt.width/(Ft.layout==="side"?2:1);j(Ut=>{let te=ut.x-X.x,Ze=ut.y-X.y;if(Ut.mode!=="map"||_){Ut.heading+=te*(Ut.mode==="map"?.28:-.25),Ut.tilt-=Ze*.2;return}let ei=Et.surface(),Zo=Er(Ut,ei,Bt/Tt.height),Nr=zo=>Vs(Zo,ei,(zo.x-Tt.left)/Bt-$,(zo.y-Tt.top)/Tt.height),Fo=Nr(X),Po=Nr(ut),lo=2*Zo.vertical*Ut.distance/Tt.height;Fo&&Po&&Math.hypot(Fo.x-Po.x,Fo.y-Po.y)<Math.max(12,lo*Math.hypot(te,Ze)*9)?(Ut.x+=Fo.x-Po.x,Ut.y+=Fo.y-Po.y):Eo(Ut,-te*lo,Ze*lo/Math.max(.22,Math.sin(xn*Ut.tilt)))})}t.oncontextmenu=k.oncontextmenu=X=>X.preventDefault(),t.onpointerdown=k.onpointerdown=X=>{if(!s.current()||X.button>2||g.size>=2)return;let ut=X.target instanceof HTMLButtonElement?X.target:void 0;if(ut&&X.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(X.pointerId),g.set(X.pointerId,{x:X.clientX,y:X.clientY}),g.size>1){E=void 0;return}_=X.button!==0||X.shiftKey,$=s.current()?.display.layout==="side"&&X.clientX-t.getBoundingClientRect().left>=t.clientWidth/2?1:0,E=_?void 0:{x:X.clientX,y:X.clientY,pin:ut}},t.onpointermove=X=>{let ut=g.get(X.pointerId);if(!ut)return;let bt={x:X.clientX,y:X.clientY};if(E&&Math.hypot(E.x-bt.x,E.y-bt.y)<5)return;E=void 0;let Et=g.size===2?ga([...g.values()]):void 0;if(g.set(X.pointerId,bt),!Et)return K(ut,bt);let Ft=ga([...g.values()]),Tt=s.current();Tt&&!Zt(Tt.display.view)&&q(Et.span/Ft.span,Ft),j(Bt=>{Bt.heading+=(Et.angle-Ft.angle)/xn,Bt.tilt-=(Ft.y-Et.y)*.25})},t.onpointerup=X=>{let ut=g.has(X.pointerId)&&g.size===1?E:void 0;if(g.delete(X.pointerId),E=void 0,ut){if(ut.pin)return ut.pin.click();let bt=t.getBoundingClientRect();s.pick((X.clientX-bt.left)/bt.width,(X.clientY-bt.top)/bt.height)}},t.onpointercancel=t.onlostpointercapture=X=>{g.delete(X.pointerId),E=void 0},t.onwheel=k.onwheel=X=>{if(!s.current()||X.ctrlKey&&X.deltaMode!==0)return;X.preventDefault();let ut=X.deltaMode===0?1:X.deltaMode===1?17:240;q(Math.exp(d(X.deltaY*ut*.0017,-.54,.54)),{x:X.clientX,y:X.clientY})};let H=()=>j(X=>{Mn(X),X.tilt=X.tilt>=89.99?Ns(t.clientWidth,t.clientHeight).tilt:90}),rt=()=>j(X=>{X.heading=0}),W=()=>j(X=>Object.assign(X,Ns(t.clientWidth,t.clientHeight)));i("city-in").onclick=()=>q(.7),i("city-out").onclick=()=>q(1/.7),i("city-plan").onclick=H,i("city-north").onclick=rt,i("city-reset").onclick=W,i("city-left").onclick=()=>j(X=>{X.heading-=22.5}),i("city-right").onclick=()=>j(X=>{X.heading+=22.5}),i("city-up").onclick=()=>j(X=>{X.tilt-=12}),i("city-down").onclick=()=>j(X=>{X.tilt+=12});for(let X of ua)i(`city-${X}`).onclick=()=>s.travel(X);let tt=(...X)=>Number(X.some(ut=>p.has(ut)));function J(X){let ut=s.current();if(!ut)return;let bt=M.x+tt("KeyD","ArrowRight")-tt("KeyA","ArrowLeft"),Et=M.y+tt("KeyW","ArrowUp")-tt("KeyS","ArrowDown"),Ft=X/Math.max(1,Math.hypot(bt,Et));j(Tt=>{if(Tt.heading+=(tt("KeyE")-tt("KeyQ"))*68*X,Tt.tilt+=(tt("KeyF")-tt("KeyR"))*46*X,Zt(Tt)){let Bt=ma(Tt,tt("ShiftLeft","ShiftRight"));ut.streets?.move(Tt,bt*Ft*Bt,Et*Ft*Bt)}else if(Tt.mode==="fly"){let Bt=tt("PageUp")-tt("PageDown");Tt.distance*=Math.exp(Bt*X);let Ut=d(Tt.distance*.55,12,240);Eo(Tt,bt*Ft*Ut,Et*Ft*Ut)}else Eo(Tt,bt*Tt.distance*.46*Ft,Et*Tt.distance*.46*Ft)})}function it(X){if(S=0,!s.current()||document.querySelector("dialog[open]"))return Mt();!M.x&&!M.y&&!jt.some(ut=>p.has(ut))||(J(d((X-F)/1e3,0,.12)),F=X,S=requestAnimationFrame(it))}function lt(){S||(F=performance.now(),J(.04),S=requestAnimationFrame(it))}function wt(){M={x:0,y:0},T&&(T.style.transform="")}function Mt(){p.clear(),g.clear(),E=void 0,wt(),cancelAnimationFrame(S),S=0}function Jt(X){if(!v.hasPointerCapture(X.pointerId))return;let ut=v.getBoundingClientRect(),bt=X.clientX-ut.x-ut.width*.5,Et=X.clientY-ut.y-ut.height*.5,Ft=Math.max(26,Math.hypot(bt,Et));M={x:bt/Ft,y:-Et/Ft},T&&(T.style.transform=`translate(${M.x*26}px,${-M.y*26}px)`),lt()}v.onpointerdown=X=>{v.setPointerCapture(X.pointerId),Jt(X)},v.onpointermove=Jt,v.onpointerup=v.onpointercancel=v.onlostpointercapture=wt;let jt=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",X=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&n("atlas-sections").matches(":popover-open")||X.defaultPrevented||X.metaKey||X.ctrlKey||X.altKey||n("city").hidden)return;let ut=s.current()?.display.view;if(X.key==="Escape")ut&&ut.mode!=="map"?s.travel("map"):s.exit();else{if(!ut||X.target instanceof HTMLInputElement)return;if(jt.includes(X.code)){if((X.code==="PageUp"||X.code==="PageDown")&&ut.mode!=="fly")return;if(p.has(X.code))return X.preventDefault();p.add(X.code),lt()}else if(X.code==="ShiftLeft"||X.code==="ShiftRight"){Zt(ut)&&p.add(X.code);return}else if(X.code==="KeyN")rt();else if(X.code==="KeyT")H();else if(X.code==="Digit0")W();else if(X.key==="+"||X.key==="="||X.code==="NumpadAdd")q(.8);else if(X.key==="-"||X.code==="NumpadSubtract")q(1.25);else if(X.key==="Enter"&&X.target===t)s.pick(.5,.5);else return}X.preventDefault()}),window.addEventListener("keyup",X=>p.delete(X.code)),window.addEventListener("blur",Mt),Mt}var ya=["a","b"],kl=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function va(t){return Object.keys(m.landscape).filter(s=>{let[p,g]=m.landscape[s];return p<=t&&t<g})}let xa=Object.entries(m.december).filter(([,t])=>t.model),wa=xa.map(([,t])=>t.model),Al=new Map(Object.entries(m.december).map(([t,s])=>[s.camera.join(","),t]));function Hs(t,s){let p=Os(m.december[t].camera.join(","),m.city),g=Ct.clientWidth/Math.max(1,Ct.clientHeight)/(s==="side"?2:1);if(t==="square"&&g<1.39){let v=.41*g*d(.87/g,1,1.7);p.distance=Math.max(p.distance,76/v),p.x+=6,p.y-=8}else if(t==="firebird"&&g<.47){let v=d(5.55/(.9689999999999999*g)-13,0,17);p.x-=v*Tr(p.heading),p.y-=v*kr(p.heading),p.tilt=-Math.atan(1.55/(13+v))/xn}return wn(p,m.city)}function Ma(t,s){let p=Ar(t);return Al.get(p)??["square","firebird"].find(g=>Ar(Hs(g,s))===p)}function Xs(t){let s=n("winter-selection"),p=m.december[t];if(s.hidden=!p?.model,s.replaceChildren(),s.hidden)return;let g=w("button",p.title);b(g,"Подойти ближе · "+p.title),g.append(A("right")),g.onclick=()=>n("winter-stops").querySelector('[data-winter-look="'+t+'"]').click(),s.append(g,w("p",p.note))}function El(t,s){let p=n("winter-tours"),g={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},v=E=>()=>{y[At[St]]===2026&&(Fe(),f("city-spots").close(),t(Hs(E,dt.layout)),Ct.focus({preventScroll:!0}))};for(let[E,_]of Object.entries(m.december)){if(_.parent)continue;let $=w("button",g[E]);$.dataset.winter=E,b($,g[E]+" · "+_.title+" · декабрь 2026 года"),$.onclick=v(E),p.append($);let j=w("button",_.title);j.append(A("right")),j.onclick=v(E);let q=w("section");q.append(j,w("p",_.note));let K=w("div");K.className="winter-looks";for(let[H,rt]of Object.entries(m.december)){if(rt.parent!==E)continue;let W=w("button",rt.title);W.prepend(A("place")),W.dataset.winterLook=H,W.title=rt.note,b(W,rt.title+" · "+rt.note),W.onclick=v(H),K.append(W)}K.childElementCount&&q.append(K),n("winter-stops").append(q)}z(n("winter-sources"),ra(2026)[3]),z(n("sobornaya-sources"),hc);for(let[E,_,$,j,q,K]of kl){let H=w("button",E);H.prepend(A("place")),H.append(A("right")),H.onclick=()=>{f("city-spots").close(),t({...vn,x:_,y:$,distance:j,heading:q,tilt:K})},n("city-stops").append(H)}i("city-places").onclick=()=>{let E=y[At[St]];n("winter-places").hidden=E!==2026,n("winter-notes").open=!1,Xs(E===2026?Ma(dt.view,dt.layout):void 0);let _=n("street-places"),$=zt?.epochs.find(H=>y[H.index]===E),j=zt?.layers.get($)?.street?.visits??[];n("sobornaya-notes").hidden=!j.some(([H])=>H==="sobornaya"),_.hidden=!j.length,_.querySelector("details").open=!1,n("street-heading").textContent="Улицы на уровне глаз · "+E;let q=n("street-stops");q.replaceChildren();for(let[H,rt,W,tt,J,it]of j){let lt=w("button",rt);lt.dataset.street=H,lt.prepend(A("walk")),lt.append(A("right")),lt.onclick=()=>{Fe(),f("city-spots").close(),t({x:W,y:tt,distance:60,heading:J,tilt:it,mode:"walk"},!0),Ct.focus({preventScroll:!0})},q.append(lt)}n("garden-heading").textContent="Сады и улицы · "+E;let K=n("garden-stops");K.replaceChildren();for(let H of va(E)){let[,,rt,W]=m.landscape[H],tt=w("button",rt);tt.title=W,tt.dataset.garden=H,tt.append(A("right")),tt.onclick=()=>{f("city-spots").close(),t(Os(m.gardenFocus[H].camera.join(","),m.city))};let J=w("section");J.dataset.area=H;let it=w("details");it.append(w("summary","История и источники"),w("p",W));let lt=w("div",void 0,"links");if(z(lt,m.landscape[H][4]),it.append(lt),m.gardenFocus[H].walk){let wt=w("a","Прогулка по Стрелке · "+E);wt.href="/yaroslavl-walk#garden="+H+"&year="+E,it.append(wt)}J.append(tt,it),K.append(J)}Yo("city-spots"),n("city-options").scrollTop=0};for(let E of[1010,1250,1500,1700,1800,1900,2026]){let _=w("span",String(E));_.style.left=`${100*R(E)/x}%`,n("city-ticks").append(_)}let k=n("city-seam"),T=E=>{let _=d(E,0,100);k.setAttribute("aria-valuenow",String(Math.round(_))),k.style.setProperty("--divide",`${_}%`),s(_)},M=()=>Number(k.getAttribute("aria-valuenow")),S=0,F=0;k.onpointerdown=E=>{k.setPointerCapture(E.pointerId),S=E.clientX,F=M()},k.onpointermove=E=>{k.hasPointerCapture(E.pointerId)&&T(F+100*(E.clientX-S)/n("city-map").clientWidth)},k.onkeydown=E=>{if(E.key==="ArrowLeft")T(M()-3);else if(E.key==="ArrowRight")T(M()+3);else if(E.key==="Home")T(0);else if(E.key==="End")T(100);else return;E.preventDefault(),E.stopPropagation()}}function Sr(t,s){let{layout:p,active:g}=t;n("city").dataset.layout=p;let v=i("city-night");v.hidden=p==="one"?y[At[g]]===2026:ya.every(M=>y[At[M]]===2026),c(v,!!t.night);for(let M of["one","side","curtain"])c(i(`city-${M}`),p===M);for(let M of ya){let S=i(`city-${M}`);S.hidden=p==="one"&&M!==g,c(S,M===g);let F=S.querySelector("span"),E=S.querySelector("strong");F&&(F.textContent=p==="one"?"Год":M==="a"?"Слева":"Справа");let _=M===g?s:At[M];E&&(E.textContent=String(y[_])),b(S,(p==="one"?"Выбрать дату":M==="a"?"Год слева":"Год справа")+" · "+y[_])}P(a("city-year"),s),i("city-prev").disabled=s<=0,i("city-next").disabled=s>=x;let[,k,T]=ra(y[s]);n("winter-tours").hidden=y[s]!==2026||y[At[g]]!==2026,n("city-era").textContent=k,b(i("city-dates"),`Ключевые даты · ${k}. ${T}`)}function Rl(t,s){let{view:p,layout:g,split:v}=t;if(!n("winter-tours").hidden){let j=Ma(p,g),q=m.december[j]?.parent??j;for(let K of n("winter-tours").querySelectorAll("button"))K.dataset.winter===q?K.setAttribute("aria-current","location"):K.removeAttribute("aria-current")}let k=i("city-north").querySelector("svg");k&&(k.style.transform=`rotate(${-p.heading}deg)`);let T=p.mode==="map",M=p.mode==="fly";c(i("city-plan"),T&&p.tilt===90);for(let j of ua)c(i(`city-${j}`),p.mode===j);n("city-stick").hidden=T;let S=i("city-in"),F=i("city-out"),E=n("city-altitude");if(E.hidden===M&&(E.hidden=!M,S.replaceChildren(A(M?"altitude":"add")),F.replaceChildren(A(M?"altitude":"less")),b(S,M?"Подняться (+ или Page Up)":"Приблизить карту"),b(F,M?"Снизиться (− или Page Down)":"Отдалить карту")),M){let j=`${Math.round(p.distance)} м`;E.textContent!==j&&(E.textContent=j)}S.disabled=M?p.distance>=pa:!T||p.distance<=18,F.disabled=M?p.distance<=da:T&&p.distance>=7200;let _=n("city-metre");if(_.hidden=!T,T){let j=s.frame(t).vertical*2*p.distance/Math.max(1,s.canvas.clientHeight),q=10**Math.floor(Math.log10(j*90)),K=q*([5,2,1].find(H=>H*q<=90*j)??1);_.style.width=`${K/j}px`,_.textContent=K>=1e3?`${h(K/1e3)} км`:`${h(K)} м`}let $=n("city-seam");$.hidden=g==="one",$.tabIndex=g==="curtain"?0:-1,$.setAttribute("aria-hidden",String(g!=="curtain")),$.setAttribute("aria-valuenow",String(Math.round(v))),$.setAttribute("aria-valuetext",`${Math.round(v)}% слева`),$.style.setProperty("--divide",`${g==="side"?50:v}%`)}var Sl=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function Fl(t,s,p,g){let v=n("city-pins"),{layout:k,view:T,active:M,split:S}=t;if(v.hidden||T.mode!=="map"||T.tilt<24||T.distance<225){v.replaceChildren();return}let F=p.frame(t),E=p.canvas.clientWidth,_=p.canvas.clientHeight,$=i("city-names").getBoundingClientRect().right,j=E<600?3:6,q=[];for(let[H,rt]of p.epochs.entries()){let W=y[rt.index],tt=rt.positions,J=k==="one"?M:H===0?"a":"b",it=k==="side"?E/2:E*S/100,lt=H===1?it:0,wt=H===0&&k!=="one"?it:E,Mt=gt(t.selected,rt.index),Jt=Sl.map(([jt,X])=>[m.sites[jt]?.row,X]);if(Mt){let jt=Jt.find(([X])=>X===Mt)?.[1]??yn(nt(Mt));Jt.unshift([Mt,jt.length>27?`${jt.slice(0,26)}…`:jt])}for(let[jt,X]of Jt){if(!jt)continue;let ut=nt(jt);if(W<ut[1]||W>=ut[2])continue;let bt=jt*16;if(rt.summer&&(W<tt[bt+11]||W>=tt[bt+15]))continue;let Et=(rt.summer?.get(ut[0])?.top??s.forms.get(ut[0])?.top??0)*tt[bt+6],Ft=gl(F,tt[bt],tt[bt+1],tt[bt+2]+Et);if(Ft.depth<60)continue;let Tt=Ft.x*(k==="side"?E*.5:E)+(k==="side"?lt:0),Bt=Ft.y*_,Ut=X.length*3.9+15;if(!(Tt-Ut<lt+10||Tt+Ut>Math.min(E-76,wt-10)||Bt<(Tt-Ut<$+10?128:68)||Bt>_-(E<616?157:115))&&!q.some(te=>Math.abs(te.x-Tt)<Ut+te.half+15&&Math.abs(te.y-Bt)<69)&&(q.push({id:jt,selected:jt===Mt,index:rt.index,side:J,title:X,x:Tt,y:Bt,half:Ut}),q.filter(te=>te.side===J).length>=j/(k==="one"?1:2)))break}}let K=new Map(Array.from(v.querySelectorAll("button"),H=>[H.dataset.pin,H]));for(let{id:H,selected:rt,index:W,side:tt,title:J,x:it,y:lt}of q){let wt=`${tt}-${H}`,Mt=K.get(wt)??w("button",J);Mt.dataset.pin=wt,Mt.dataset.row=String(H),Mt.style.left=`${Math.round(it)}px`,Mt.style.top=`${Math.round(lt)}px`,Mt.setAttribute("aria-current",String(rt)),b(Mt,`${J} · ${y[W]}`),Mt.onclick=()=>g(H,W,tt),Mt.isConnected||v.append(Mt),K.delete(wt)}for(let H of K.values())H.remove()}var Ro=class{constructor(t,s,p,g){this.gl=t;let v=t.createProgram();xt(v),this.program=v;try{for(let[k,T]of[[t.VERTEX_SHADER,s],[t.FRAGMENT_SHADER,p]]){let M=t.createShader(k);xt(M);try{t.shaderSource(M,T),t.compileShader(M),t.attachShader(v,M)}finally{t.deleteShader(M)}}t.linkProgram(v),g?g.push(this):this.verify()}catch(k){throw t.deleteProgram(v),k}}gl;locations=new Map;program;verify(){let{gl:t,program:s}=this;if(t.getProgramParameter(s,t.LINK_STATUS))return;let p=(t.getAttachedShaders(s)??[]).filter(g=>!t.getShaderParameter(g,t.COMPILE_STATUS)).map(g=>t.getShaderInfoLog(g));throw new Error(p.join(`
`)||t.getProgramInfoLog(s)||"Pipeline")}at(t){return this.locations.has(t)||this.locations.set(t,this.gl.getUniformLocation(this.program,t)),this.locations.get(t)??null}use(t,s,p){let g=this.gl;g.useProgram(this.program),g.uniform3fv(this.at("eye"),t.eye),g.uniform3fv(this.at("rightAxis"),t.right),g.uniform3fv(this.at("upAxis"),t.up),g.uniform3fv(this.at("forwardAxis"),t.forward),g.uniform3fv(this.at("pivot"),s),g.uniform1f(this.at("span"),p);let{horizontal:v,vertical:k,near:T,far:M}=t;g.uniform4f(this.at("lens"),v,k,(M+T)/(M-T),-2*M*T/(M-T))}sampler(t,s,p){let g=this.gl;g.activeTexture(g.TEXTURE0+s),g.bindTexture(g.TEXTURE_2D,p),g.uniform1i(this.at(t),s)}};function Tn(t,s=!1){let p=t.createTexture();xt(p),t.bindTexture(t.TEXTURE_2D,p);for(let g of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,g,t.CLAMP_TO_EDGE);for(let g of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,g,s?t.LINEAR:t.NEAREST);return p}function Pl(t,s,p){let g=Tn(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.R16F,s.grid[0],s.grid[1],0,t.RED,t.FLOAT,p.values),g}function zl(t,s,p){let g=Tn(t),v=s.slice(),k=y[p];for(let T=0;T<s.length;T+=16){let M=s[T+11]<=k&&k<s[T+15];if(v[T+3]=0,M&&k===2026&&T/16<=m.city.count){let S=nt(T/16);v[T+3]=+(S[6]==="site")}v[T+11]=M?Math.cos(s[T+3]):2,v[T+15]=Math.sin(s[T+3]);for(let S=0;S<3;S++)v[T+8+S]=Math.sqrt(s[T+8+S]),v[T+12+S]=Math.sqrt(s[T+12+S])}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,1024,s.length/4096,0,t.RGBA,t.FLOAT,v),g}function Fr(t,s){let p=Tn(t,!0);try{return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,s),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),p}catch(g){throw t.deleteTexture(p),g}}var Ta=class{constructor(t,s,p){this.gl=t,this.size=s;let g=t.createFramebuffer();xt(g),this.buffer=g;try{t.bindFramebuffer(t.FRAMEBUFFER,g),this.attach(t,s,p)}catch(v){throw this.dispose(),v}finally{t.bindFramebuffer(t.FRAMEBUFFER,null)}}attach(t,s,p){this.depth=Tn(t,p),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,s,s,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.depth,0),p?(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)):(this.color=Tn(t),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,s,s,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.color,0)),xt(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE)}gl;size;buffer;depth;color;dispose(){this.depth&&this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function ka(t,s){let p=s?4:5,g=new Uint32Array(t.buffer,t.byteOffset,t.length),v=g.length/p;xt(v>0&&Number.isInteger(v)&&v%3===0);let k=2**Math.ceil(Math.log2(2*v)),T=new Uint32Array(k),M=new Uint32Array(g.length),S=v<65535?new Uint16Array(v):new Uint32Array(v),F=0;for(let _=0;_<v;_++){let $=_*p,j=0;for(let K=0;K<p;K++)j=Math.imul(j^g[$+K],2654435761);let q=(j^j>>>16)&k-1;for(;T[q];){let K=(T[q]-1)*p,H=0;for(;H<p&&M[K+H]===g[$+H];)H++;if(H===p)break;q=q+1&k-1}if(!T[q]){for(let K=0;K<p;K++)M[F*p+K]=g[$+K];T[q]=++F}S[_]=T[q]-1}let E=M.subarray(0,F*p);return{packed:E,indices:S,bytes:E.byteLength+S.byteLength,facades:t.facades}}var So=class{constructor(t,s,p){this.gl=t;let g=p?16:20,{packed:v,indices:k,bytes:T}=s instanceof Float32Array?ka(s,!!p):s;this.count=k.length,this.facades=s.facades;let M=t.createVertexArray(),S=t.createBuffer();xt(M&&S),this.vao=M,this.buffer=S,this.elements=t.createBuffer(),this.bytes=T,this.indexType=k.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,t.bindVertexArray(M),t.bindBuffer(t.ARRAY_BUFFER,S),t.bufferData(t.ARRAY_BUFFER,v,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.elements),t.bufferData(t.ELEMENT_ARRAY_BUFFER,k,t.STATIC_DRAW);for(let F=0;F<3;F++)t.enableVertexAttribArray(F);t.vertexAttribPointer(0,3,t.FLOAT,!1,g,0),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!1,g,12),p?(t.bindBuffer(t.ARRAY_BUFFER,p),t.vertexAttribPointer(2,1,t.FLOAT,!1,4,0),t.vertexAttribDivisor(2,1)):t.vertexAttribPointer(2,1,t.FLOAT,!1,g,16),t.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function Aa(t,s,p,g){let v=[],k=Math.min(t-1,Math.max(0,Math.round(s))),T=M=>Math.max(1,Math.floor(Math.max(p*.43,Math.abs(M-k))/g));for(let M=k;M>0;M-=T(M))v.push(M);v.push(0),v.reverse();for(let M=k+T(k);M<t-1;M+=T(M))v.push(M);return k!==t-1&&v.push(t-1),v}function Il(t,s){let{forward:p,right:g,up:v,vertical:k,horizontal:T,eye:M}=t,F=[p,...[1,-1].flatMap(E=>[p.map((_,$)=>_*T+E*g[$]),p.map((_,$)=>_*k+E*v[$])])].map(([E,_,$])=>({nx:E,ny:_,bias:(E*(s.origin[0]-M[0])+_*(s.origin[1]-M[1])+$*(($>0?300:0)-M[2]))/s.cell}));return(E,_)=>{let $=0,j=s.grid[0]-1;for(let{nx:q,ny:K,bias:H}of F){let rt=-(H+K*(K>0?_:E));if(q>0)$=Math.max($,rt/q);else if(q<0)j=Math.min(j,rt/q);else if(rt>0)return}if($<=j)return[$,j]}}var _l=class{constructor(t){this.gl=t,this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.UNSIGNED_SHORT,!1,4,0),t.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(t,s,p,g,v,k){let T=this.gl,M=k?15:36,S=Aa(t.grid[0],(p-t.origin[0])/t.cell,v/t.cell,M),F=Aa(t.grid[1],(g-t.origin[1])/t.cell,v/t.cell,M);this.count=(F.length-1)*(S.length*2+2);let E=new Uint16Array(this.count*2),_=0,$=Il(s,t);for(let j=1;j<F.length;j++){let q=$(F[j-1],F[j]);if(!q)continue;let K=0,H=S.length-1;for(;K+1<H&&S[K+1]<q[0];)K++;for(;H>K+1&&S[H-1]>q[1];)H--;E[_++]=S[K],E[_++]=F[j];for(let rt=K;rt<=H;rt++){let W=S[rt];E[_++]=W,E[_++]=F[j],E[_++]=W,E[_++]=F[j-1]}E[_++]=S[H],E[_++]=F[j-1]}T.bindBuffer(T.ARRAY_BUFFER,this.buffer),this.count=_/2,T.bufferData(T.ARRAY_BUFFER,E.subarray(0,_),T.DYNAMIC_DRAW)}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Pr(t,s,p,g,v){let k=s-t.eye[0],T=p-t.eye[1],M=g-t.eye[2],{right:S,up:F,forward:E,horizontal:_,vertical:$}=t,j=k*E[0]+T*E[1]+M*E[2];return j+v<t.near||Math.abs(k*S[0]+T*S[1])>j*_+v*(1+_)||Math.abs(k*F[0]+T*F[1]+M*F[2])>j*$+v*(1+$)?1/0:Math.max(j,.1)}var Dl=1024*1024,kn=56*Dl,Ll=3,ql=18,jl=class{constructor(t,s,p,g){this.world=s,this.redraw=p,this.notice=g,this.gl=t,this.instances=t.createBuffer();for(let{key:v,form:k,coarse:T}of s.groups)this.base.set(v,new So(t,k.data,this.instances)),T&&this.overview.set(v,new So(t,T.data,this.instances));for(let[v,k]of s.tiles){let T=`city3d-tile-${v}.bin`;this.streets.push({rows:k,batch:new So(t,Gs(s.forms,k)),name:T})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];facades=new Map;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(t,s){this.wanted.set(t,Math.max(s,this.wanted.get(t)??0));let p=this.detailed.get(t);return p&&(this.detailed.delete(t),this.detailed.set(t,p)),p}beginFrame(){if(this.staged.size){let t=new Set(this.ranked());for(let[s,p]of this.staged){if(!t.has(s))continue;for(let[v,k]of this.detailed){if(this.used+p.bytes<=kn)break;t.has(v)||(this.used-=k.bytes,k.dispose(),this.detailed.delete(v))}xt(this.used+p.bytes<=kn);let g=new So(this.gl,p,s.startsWith("mesh-")?this.instances:void 0);this.detailed.set(s,g),this.used+=g.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let t=kn,s=[];for(let[p]of Array.from(this.wanted).sort((g,v)=>v[1]-g[1])){let g=this.costs.get(p)??0;if(!(g>t)&&(t-=g,s.push(p),s.length===ql))break}return s}schedule(t){let s=this.ranked();this.priorities=new Set(s);for(let[g,v]of this.running)this.priorities.has(g)||v.abort();let p=s.some(g=>this.blocked.has(g));this.failed!==p&&(this.failed=p,this.notice(p)),this.queue=s.filter(g=>!this.detailed.has(g)&&!this.blocked.has(g)&&!this.running.has(g)),t?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<Ll&&this.queue.length;){let t=this.queue.shift();if(!t)break;let s=new AbortController;this.running.set(t,s);let p=s.signal;this.world.detail(t,p).then(g=>{if(p.aborted||!this.priorities.has(t))return;xt(g.byteLength<=kn);let v=ka(g,t.startsWith("mesh-"));xt(v.bytes<=kn),this.costs.set(t,v.bytes),this.staged.set(t,v)}).catch(()=>{p.aborted||this.blocked.add(t)}).finally(()=>{this.running.delete(t),(!p.aborted||this.priorities.has(t))&&this.redraw(),this.drain()})}}list(t,s,p,g,v=!1){let{positions:k}=t,T=y[t.index],M=new Float32Array(t.park?.count??this.world.meta.count),S=0,F=[],E=p/(s.vertical*2),_=v&&s.eye[2]<110,$=(j,q)=>{let K=j*16;if(T<k[K+11]||T>=k[K+15])return 1/0;let H=k[K],rt=k[K+1],W=k[K+2];if(g){let tt=1.42*g.span+q+90;return Math.abs(H-g.pivot[0])<tt&&Math.abs(rt-g.pivot[1])<tt?g.span:1/0}return Pr(s,H,rt,W,q)};for(let j of this.streets){let q=1/0;for(let W of j.rows){let tt=this.world.forms.get(nt(W)[0]);q=Math.min(q,$(W,tt?.radius??100))}if(!Number.isFinite(q)||_&&q>1400)continue;let H=(!g&&q<E*(v?.36:1.1)?this.ask(j.name,E*15/q):void 0)||j.batch,rt=0;if((T>=2020||t.summer)&&H.facades)for(let{id:W,start:tt,end:J}of H.facades){let it=nt(W)[0],lt=t.summer?.get(it);if(!(lt||T>=2020&&(W===We||W===io))||!Number.isFinite($(W,lt?.radius??(W===We?42:17))))continue;tt>rt&&F.push({batch:H,start:rt,length:tt-rt});let wt=W===io&&!!t.december,Mt=lt?it:wt?"sobinova-winter":W;if(!this.facades.has(Mt)){let Jt=lt?Gs(t.summer,[W]):W===We?Hi(W):$i(W,wt);this.facades.set(Mt,new So(this.gl,Jt))}F.push({batch:this.facades.get(Mt)}),rt=J}rt<H.count&&F.push({batch:H,start:rt,length:H.count-rt})}for(let j of t.park?.groups??this.world.groups){let{key:q,form:K,plant:H}=j;if(t.forest&&ve.has(q))continue;let rt=t.december&&Y0(q);rt&&!this.bare.has(q)&&this.bare.set(q,[!1,!0].map(X=>new So(this.gl,J0(t.december,K.top,X),this.instances)));let W=t.summer?.get(q);W&&!this.facades.has(q)&&this.facades.set(q,new So(this.gl,W.data,this.instances));let tt=W?this.facades.get(q):rt?this.bare.get(q)[0]:this.base.get(q),J=W?void 0:rt?this.bare.get(q)[1]:this.overview.get(q);if(!tt)continue;let it=[],lt=[],wt,Mt=S,Jt=`mesh-${q}.bin`,jt=Object.hasOwn(m.sites,q);for(let X of j.rows){let ut=X*16,bt=(W??K).radius*Math.max(k[ut+4],k[ut+5],k[ut+6]),Et=$(X,bt);if(!Number.isFinite(Et)||_&&!jt&&Et>(H?780:1150))continue;let Ft=E*bt/Et;if(!(Ft<(v?H?2.4:1.7:.7))){if(!g&&!rt&&!W?.complete&&(jt?Ft>45:H?Et<29&&it.length<4:Ft>90&&Et<105)&&(wt=this.ask(Jt,jt?Ft*3:H?30/Et:Ft*.14),wt&&!v)){it.push(X);continue}J&&Ft>(rt?52:H?18:jt?12:9)*(v?2:1)?lt.push(X):M[S++]=X}}S>Mt&&F.push({batch:J??tt,first:Mt,count:S-Mt}),lt.length&&(F.push({batch:tt,first:S,count:lt.length}),M.set(lt,S),S+=lt.length),it.length&&wt&&(F.push({batch:wt,first:S,count:it.length}),M.set(it,S),S+=it.length)}return{objects:F,ids:M.subarray(0,S)}}draw({objects:t,ids:s}){let p=this.gl;p.bindBuffer(p.ARRAY_BUFFER,this.instances),p.bufferData(p.ARRAY_BUFFER,s,p.STREAM_DRAW);for(let{batch:g,first:v,count:k,start:T=0,length:M=g.count}of t)if(p.bindVertexArray(g.vao),k)p.vertexAttribPointer(2,1,p.FLOAT,!1,4,v*4),p.drawElementsInstanced(p.TRIANGLES,g.count,g.indexType,0,k);else{let S=g.indexType===p.UNSIGNED_SHORT?2:4;p.drawElements(p.TRIANGLES,M,g.indexType,T*S)}p.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let t of this.running.values())t.abort();for(let t of this.streets)t.batch.dispose();for(let t of this.facades.values())t.dispose();for(let t of this.base.values())t.dispose();for(let t of this.overview.values())t.dispose();for(let t of this.bare.values())for(let s of t)s.dispose();for(let t of this.detailed.values())t.dispose();this.gl.deleteBuffer(this.instances)}},me=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Ee=`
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
`;function Cl(t){return t.replace(`#version 300 es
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
`,zr=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,Ea=zr+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,Ra=`${me+Ee}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,Bl=`${me+Ee+An}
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
`,Sa=`${me+Ee}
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
`,Fa=`${me+Ee+An+Ea+Rs}
#ifdef HISTORICAL_FINISH
${ni+Io+mc+R0}
uniform vec3 pavingRGB;
uniform bool sobornaya;
${g0}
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
`,Ul=`${me+Ee+Pa}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,za=`${me}void main(){}`,Ia=`${me+Ee+Pa}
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
  if(int(row)==${We}&&(int(paint.w)&64)!=0) landmark=-1;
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
`,_a=`${me+Ee+An+Ea+Rs+ol+rl}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${ni+Io}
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
    if(number==${io})rgb=parishFinish(rgb,local,n,v,kind);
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
}`;function Ws(t,s,p,g){let v=s==="one"?t:Math.round(t*(s==="side"?.5:p/100)),k=g===0?0:v,T=g===0?v:t;return s==="side"?{left:k,width:T-k,start:k,end:T}:{left:0,width:t,start:k,end:T}}function Nl(t){let s=[];function p(v){let k=(T,M)=>new Ro(t,T,v?Cl(M):M,s);return{sky:k(Ra,Bl),objects:k(Ia,_a),land:k(Sa,Fa)}}let g=()=>{for(let v of s)t.deleteProgram(v.program)};try{let v=p(!1),k=p(!0),T=new Ro(t,Ul,za,s);return t.flush(),{still:v,movement:k,depths:T,verify:()=>s.forEach(M=>M.verify()),dispose:g}}catch(v){throw g(),v}}let Da=[-512,-768,1408,1536];function Ol(t,s,p){let[g,v,k,T]=Da,M=w("canvas"),S=1.25;M.width=k*S,M.height=T*S;let F=M.getContext("2d");xt(F),F.setTransform(S,0,0,S,-g*S,-v*S),F.lineJoin=F.lineCap="round";function E(j){F.beginPath();for(let[q,K]of j)F.lineTo(q,K)}let _=j=>"rgb("+s.surfaces[j].join(",")+")";for(let j of p)for(let[q,K]of s.gardens[j].plots)E(K),F.fillStyle=_(q),F.fill();for(let j of p)for(let[q,K,H]of s.gardens[j].ways)E(H),F.lineWidth=K,F.strokeStyle=_(q),F.stroke();let $=Fr(t,M);return M.width=M.height=1,$}var Vl=class{constructor(t,s,p,g,v,k){this.canvas=t,this.world=p,this.gl=s,this.base=g,this.sample=new Ta(s,1,!1),this.terrain=new _l(s),this.houses=new jl(s,p,v,k),s.disable(s.DITHER),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),this.check()}canvas;world;base;finishes;streetPrograms;trees;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;checkID=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.checkID!==null&&(cancelAnimationFrame(this.checkID),this.checkID=null),this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}checkAfterStop(t){let{gl:s,fence:p,submitted:g}=this;if(!p)return this.check();let v=()=>{if(!(this.fence!==p||this.checkID===null)){this.checkID=null;try{let k=s.clientWaitSync(p,0,0);if(k===s.TIMEOUT_EXPIRED&&performance.now()-g<15e3){this.checkID=requestAnimationFrame(v);return}if(k!==s.ALREADY_SIGNALED&&k!==s.CONDITION_SATISFIED)throw new Error("WebGL fence");this.check()}catch{t()}}};this.checkID=requestAnimationFrame(v)}async prepare(t,s,p){let g=!this.finishes&&t.some(M=>y[M]<2026),v=g&&matchMedia("(pointer: coarse)").matches,k=new Map,T;try{g&&(T=tc(this.gl,Ro,{objectVertex:Ia,objectFragment:_a,landVertex:Sa,landFragment:Fa},this.world.plan.palette,v));let M=p?.compact===v?p.pixels:void 0,[S,F]=await Promise.all([this.world.prepare(t,this.epochs,s),g?M??$a(v,s):void 0]),E=new Set(S.flatMap(j=>j.covers)),_=Array.from(E).filter(j=>!this.covers.has(j)||!this.crops.has(j)&&S.some(q=>y[q.index]<2026&&q.covers.includes(j))),$=await Promise.all(_.map(j=>O(`city3d-cover-${j}.webp`,s)));for(let[j,q]of _.entries()){s.throwIfAborted();let K=await createImageBitmap(new Blob([$[j]],{type:"image/webp"})).catch(()=>{let H=`city3d-cover-${q}.webp`;throw new qt("WEBP_DECODE","image",{asset:H,expectedVersion:m.assets[H].slice(0,16),bytes:$[j].byteLength})});k.set(q,K),xt(K.width===this.world.meta.paint[0]&&K.height===this.world.meta.paint[1])}return s.throwIfAborted(),T&&(this.finishes=T.finish(F),T=void 0),this.stage(S,k,v),S}finally{T?.dispose();for(let M of k.values())M.close()}}stage(t,s,p){let g=this.gl;try{this.finishes&&!this.streetPrograms&&(this.streetPrograms=vc(g,Ro,p,{header:me,lens:Ee,skyVertex:Ra,shadowLight:zr,depthFragment:za})),this.finishes&&!this.trees&&(this.trees=new Zr(g,Ro,p,{header:me,lens:Ee,air:An,shadowLight:zr}));for(let[v,k]of s)this.covers.has(v)||this.covers.set(v,Fr(g,k)),t.some(T=>y[T.index]<2026&&T.covers.includes(v))&&this.crops.set(v,v0(k,this.world.meta,gs));for(let v of t){if(this.lands.has(v.surface)||this.lands.set(v.surface,Pl(g,this.world.meta,v.surface)),this.gardens.has(v.gardenKey)||this.gardens.set(v.gardenKey,Ol(g,v.park?.plan??this.world.plan,v.plots)),this.layers.has(v))continue;let k={centre:[0,0,0],span:0};this.layers.set(v,k),v.december&&(k.december=new Es(g,v.december,{Pipeline:Ro,header:me,lens:Ee,air:An,paint:Fr,winterModels:wa})),y[v.index]<2026&&(k.street=$0(g,this.streetPrograms,this.world,v,y[v.index],nt)),k.poses=zl(g,v.positions,v.index),k.shadows=new Ta(g,1536,!0)}this.check()}catch(v){throw this.release(this.epochs),v}this.epochs=t,this.lastFrame=void 0,this.lists.clear(),this.release(t)}release(t){t.some(s=>y[s.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[s,p]of this.layers)t.includes(s)||(p.december?.dispose(),p.poses&&this.gl.deleteTexture(p.poses),p.grass?.dispose(),p.street?.dispose(),p.shadows?.dispose(),this.layers.delete(s));for(let[s,p]of this.lands)t.some(g=>g.surface===s)||(this.gl.deleteTexture(p),this.lands.delete(s));for(let[s,p]of this.gardens)t.some(g=>g.gardenKey===s)||(this.gl.deleteTexture(p),this.gardens.delete(s));for(let s of this.crops.keys())t.some(p=>y[p.index]<2026&&p.covers.includes(s))||this.crops.delete(s);for(let[s,p]of this.covers)t.some(g=>g.covers.includes(s))||(this.gl.deleteTexture(p),this.covers.delete(s))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let t=this.gl,s=performance.now()-this.submitted;return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?(s>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&s<33&&++this.fastFrames>=16&&(this.slow=!1),t.deleteSync(this.fence),this.fence=null,!1)}shadow(t,s,p,g,v){let k=this.gl,T=Zt(g)?142:g.mode==="fly"?d(g.distance*3,142,3200):d(g.distance*.78,72,3200),M=Zt(g)?52:g.mode==="fly"?T/3:0,S=p.forward[0]*M,F=p.forward[1]*M,E=[g.x+S,g.y+F,17];s.span>0&&(Math.abs(T-s.span)<T*.16&&Math.hypot(s.centre[0]-E[0],s.centre[1]-E[1])<T*.15||v)||(s.centre=E,s.span=T,k.bindFramebuffer(k.FRAMEBUFFER,s.shadows.buffer),k.disable(k.SCISSOR_TEST),k.viewport(0,0,s.shadows.size,s.shadows.size),k.clear(k.DEPTH_BUFFER_BIT),this.base.depths.use(p,E,T),this.base.depths.sampler("poses",0,s.poses),this.houses.draw(this.houses.list(t,p,s.shadows.size,{span:T,pivot:E})),t.forest&&this.trees.draw(t.forest,p,s,Pr,{shadow:!0}),s.street?.draw(p,s,!0))}render(t,s,p,g,v=!1,k){let T=this.gl,M=this.layers.get(t),S=this.lands.get(t.surface),F=this.covers.get(t.covers[0]),E=this.covers.get(t.covers[1]);xt(M&&S&&F&&E);let{centre:_,span:$}=M,j=v?this.base.movement:this.base.still,{sky:q}=j,K=!g&&y[t.index]<2026,{land:H,objects:rt}=K?this.finishes:j,W=J=>{J.use(s,_,$),T.uniform1i(J.at("december"),+!!M.december),J.sampler("lamps",5,M.december?.map??F),J.sampler("streets",6,M.december?.roads??F),M.december&&J!==q&&(T.uniform4fv(J.at("cinemaAxis"),M.december.cinemaAxis),T.uniform4fv(J.at("merchantAxis"),M.december.merchantAxis),T.uniform4fv(J.at("walkExtents"),M.december.walkExtents),T.uniform4fv(J.at("musicAxis"),M.december.musicAxis),T.uniform4fv(J.at("laneAxis"),M.december.laneAxis),T.uniform2fv(J.at("laneExtent"),M.december.laneExtent),T.uniform2fv(J.at("globes[0]"),M.december.globes),T.uniform2fv(J.at("musicExtent"),M.december.musicExtent))};W(H),K&&(M.street.prepare(s,p.night),this.finishes.bind(H,v),M.street.bind(H,!0),T.uniform3fv(H.at("pavingRGB"),this.world.plan.surfaces.paving.map(J=>J/255))),H.sampler("elevation",0,S),H.sampler("firstCover",1,F),H.sampler("secondCover",2,E),H.sampler("shade",3,M.shadows.depth),H.sampler("gardenCover",4,this.gardens.get(t.gardenKey)),T.uniform4fv(H.at("gardenBounds"),Da),T.uniform1i(H.at("picking"),Number(g)),T.uniform3f(H.at("grid"),...this.world.meta.origin,this.world.meta.cell),T.uniform1f(H.at("blend"),t.blend),this.terrain.draw(),W(rt),K&&(this.finishes.bind(rt,v),M.street.bind(rt)),rt.sampler("poses",0,M.poses),rt.sampler("shade",3,M.shadows.depth),T.uniform1i(rt.at("picking"),Number(g)),T.uniform1i(rt.at("selected"),gt(p.selected,t.index)??0),!g&&!this.lists.has(t)&&this.lists.set(t,this.houses.list(t,s,this.canvas.height,void 0,v));let tt=this.lists.get(t);if(xt(tt),this.houses.draw(tt),t.forest){let J=this.trees.draw(t.forest,s,M,Pr,{picking:g,pixel:k,moving:v,selected:gt(p.selected,t.index)??0});!g&&J&&!this.slow&&(this.windy=!0)}if(!g){let J=y[t.index];if(J<2026){M.street.draw(s,M);let[it,lt,wt]=s.eye,[Mt,Jt,jt,X]=gs;if(it>Mt-42&&it<Mt+jt+42&&lt>Jt-42&&lt<Jt+X+42&&wt-t.surface.level(it,lt)<52){if(!M.grass){M.street.square&&T.flush();let ut=x0(this.world,t,J,nt,this.crops,gs,M.street.habitat),bt=M0(Ro,T,me,Ee,zr+Io);try{M.grass=new bs(T,bt,Fr,ut,this.world.meta,t.surface)}catch(Et){throw T.deleteProgram(bt.program),Et}}M.grass.draw(s,M)&&(this.windy=!0)}}W(K&&p.night?this.streetPrograms.sky:q),T.bindVertexArray(null),T.drawArrays(T.TRIANGLES,0,3),M.street?.glow(s,M)}M.december?.draw(s,g,Pr,v)}surface(){let t=this.epochs[0].surface,s=this.epochs[1]?.surface;return s&&s!==t?{...t,level:(p,g)=>Math.max(t.level(p,g),s.level(p,g))}:t}frame(t){let s=this.canvas,p=s.clientWidth/Math.max(s.clientHeight,1)/(t.layout==="side"?2:1);return Er(t.view,this.surface(),p)}draw(t,s=!1,p){this.checkID!==null&&this.check(),clearTimeout(this.windTimer),this.windy=!1;let{canvas:g,gl:v}=this,k=g.clientWidth,T=g.clientHeight;if(!k||!T||!this.epochs.length)return;let M=Math.min(window.devicePixelRatio,2,Math.sqrt((s?this.slow?154e3:295e3:235e4)/(k*T))),S=Math.max(2,Math.round(k*M)),F=Math.max(2,Math.round(T*M));(g.width!==S||g.height!==F)&&(g.width=S,g.height=F),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let E=this.frame(t),{view:_}=t;this.terrain.arrange(this.world.meta,E,_.x,_.y,Zt(_)?0:_.distance,s);for(let[$,j]of this.epochs.entries()){let q=Ws(S,t.layout,t.split,$);if(q.start===q.end)continue;let K=this.layers.get(j);xt(K),this.shadow(j,K,E,_,s),v.bindFramebuffer(v.FRAMEBUFFER,null),v.enable(v.SCISSOR_TEST),v.scissor(q.start,0,q.end-q.start,F),v.viewport(q.left,0,q.width,F),v.clear(v.DEPTH_BUFFER_BIT),this.render(j,E,t,!1,s)}v.disable(v.SCISSOR_TEST),!s&&!p&&this.check(),this.lastFrame={frame:E,moving:s,display:{...t,view:{...t.view}}},this.houses.schedule(s),this.fence&&v.deleteSync(this.fence),this.submitted=performance.now(),this.fence=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0),v.flush(),p&&this.checkAfterStop(p),this.windy&&!s&&this.epochs.every($=>y[$.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Pe,80))}pick(t,s){if(!this.lastFrame)return;let{display:p,frame:g}=this.lastFrame,{canvas:v,gl:k}=this,T=d(Math.floor(t*v.width),0,v.width-1),M=d(Math.floor((1-s)*v.height),0,v.height-1),S=T<Ws(v.width,p.layout,p.split,0).end?0:1,F=Ws(v.width,p.layout,p.split,S);k.bindFramebuffer(k.FRAMEBUFFER,this.sample.buffer),k.viewport(F.left-T,-M,F.width,v.height),k.clear(k.COLOR_BUFFER_BIT|k.DEPTH_BUFFER_BIT);let E=this.epochs[S];this.render(E,g,p,!0,!1,[T,M]);let _=new Uint8Array(4);k.readPixels(0,0,1,1,k.RGBA,k.UNSIGNED_BYTE,_),k.bindFramebuffer(k.FRAMEBUFFER,null),this.check();let $=_[0]+_[1]*256+_[2]*65536,j=p.layout==="one"?p.active:S===0?"a":"b";return{row:E.park?.publicId($)??$,index:E.index,side:j}}dispose(){this.checkID!==null&&cancelAnimationFrame(this.checkID),this.checkID=null,this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]),this.base.dispose(),this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},$e=24,La=(t,s)=>Math.floor(t/$e)+1024*Math.floor(s/$e),se=.34,qa=9;function Ir(t,s,p,g,v=se){let k=p-t,T=g-s,M=Math.min(1,Math.max(0,-(t*k+s*T)/Math.max(1e-6,k*k+T*T))),S=t+M*k,F=s+M*T;return S*S+F*F<v*v}function $l(t,s,p,g,v,k){if(t.walls){let q=g+s[p],K=v+s[p+1];return t.walls.some(H=>he(H,q,K,!0)>-se)}let T=Math.cos(s[p+3]),M=Math.sin(s[p+3]),S=g*T+v*M,F=v*T-g*M,E=s[p+4],_=s[p+5],$=s[p+6],j=t.data;for(let q=0;q<j.length;q+=12){let K=j[q]*E-S,H=j[q+4]*E-S,rt=j[q+8]*E-S;if(Math.max(K,H,rt)<-se||Math.min(K,H,rt)>se)continue;let W=j[q+1]*_-F,tt=j[q+5]*_-F,J=j[q+9]*_-F;if(Math.max(W,tt,J)<-se||Math.min(W,tt,J)>se||Math.max(j[q+2],j[q+6],j[q+10])*$+S*s[p+7]<k+.22)continue;let it=K*tt-H*W,lt=H*J-rt*tt,wt=rt*W-K*J;if(it>0&&lt>0&&wt>0||it<0&&lt<0&&wt<0||Ir(K,W,H,tt)||Ir(H,tt,rt,J)||Ir(rt,J,K,W))return!0}return!1}var ja=class{constructor(t,s,p,g=!1){this.world=t,this.epoch=s;for(let T of s.december?.barriers??p??[]){let[M,S,F,E,_]=T,$=se+_;for(let j=Math.floor((Math.min(S,E)-$)/$e);j<=Math.floor((Math.max(S,E)+$)/$e);j++)for(let q=Math.floor((Math.min(M,F)-$)/$e);q<=Math.floor((Math.max(M,F)+$)/$e);q++){let K=1024*j+q;this.fences.has(K)||this.fences.set(K,[]),this.fences.get(K).push(T)}}let v=s.positions,k=y[s.index];for(let T=1;T<=(s.park?.count??t.meta.count);T++){let M=T*16;if(k<v[M+11]||k>=v[M+15])continue;let S=nt(s.park?.publicId(T)??T);if(S[6]==="navigation"||S[0]==="reed"||(g?ve.has(S[0]):s.forest?.omitted.has(T))||S[0]==="volga-stone"&&s.summer?.has(S[0]))continue;let F=s.summer?.get(S[0])??t.forms.get(S[0]);if(!F)continue;let E=this.tree(S)?Math.max(qa,se+.23*v[M+4]):F.radius*Math.max(v[M+4],v[M+5])+se,_=v[M],$=v[M+1];for(let j=Math.floor(($-E)/$e);j<=Math.floor(($+E)/$e);j++)for(let q=Math.floor((_-E)/$e);q<=Math.floor((_+E)/$e);q++){let K=1024*j+q,H=this.occupants.get(K)??[];H.push(T),this.occupants.set(K,H)}}}world;epoch;occupants=new Map;fences=new Map;tree(t){if(["garden-lime","orchard-apple","garden-spruce"].includes(t[0]))return!0;let s=t[6];return s==="tree"||s==="garden"||s==="grove"||s==="avenue"}free(t,s,p,g="highest"){let v=this.epoch.surface,k=v.level(t,s),T=this.epoch.summer?.has("volga-stone")?wi(t,s,k,se,1.86,g):"ground",M=T==="deck"?Dt.top:k;if(M<=.18||T==="wall"||v.source&&M<.6&&!Gl(v,t,s))return!1;for(let[F,E,_,$,j]of this.fences.get(La(t,s))??[])if(Ir(F-t,E-s,_-t,$-s,se+j))return!1;let S=this.epoch.positions;for(let F of this.occupants.get(La(t,s))??[]){let E=F*16,_=nt(this.epoch.park?.publicId(F)??F),$=t-S[E],j=s-S[E+1];if(this.tree(_)){if($*$+j*j<Math.max(p,se+.23*S[E+4])**2)return!1;continue}let q=this.epoch.summer?.get(_[0])??this.world.forms.get(_[0]);if(q&&$l(q,S,E,$,j,M-S[E+2]))return!1}return!0}};function Gl(t,s,p){for(let g=0;g<12;g++){let v=g*Math.PI/6,k=se/Math.cos(Math.PI/12);if(t.level(s+Math.cos(v)*k,p+Math.sin(v)*k)<=.045)return!1}return!0}var Hl=class{constructor(t,s,p){this.epochs=s,this.obstacles=Array.from(new Set(s),g=>new ja(t,g,p.get(g)?.street?.barriers))}epochs;obstacles;walkable(t,s,p=0,g="highest"){return this.obstacles.every(v=>v.free(t,s,p,g))}tier(t,s,p="highest"){for(let g of this.epochs)if(g.summer?.has("volga-stone"))return wi(t,s,g.surface.level(t,s),se,1.86,p);return"ground"}floor(t,s,p,g){return g==="deck"&&t.summer?.has("volga-stone")?Dt.top:t.surface.level(s,p)}arrive(t){if(t.tier=void 0,this.walkable(t.x,t.y))return t.tier=this.tier(t.x,t.y),t.tilt=-6,!0;let s=d(t.distance*.4,18,78);for(let p of[Math.min(qa,s*.12),0])for(let g of[1,.68,1.35,.4]){let v=s*g;for(let k of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let T={...t,heading:t.heading+k};if(Eo(T,0,-v),!this.walkable(T.x,T.y,p))continue;let M={...T},S=0;for(;S<v*.54&&(Eo(M,0,1.5),!!this.walkable(M.x,M.y,p));)S+=1.5;if(!(S<v*.54))return Object.assign(t,T,{tilt:v>45?-15:-10,tier:this.tier(T.x,T.y)}),!0}}return this.find(t)?(t.tilt=-4,!0):!1}find(t){if(this.walkable(t.x,t.y,0,t.tier))return t.tier=this.tier(t.x,t.y,t.tier),!0;for(let s=1;s<=180;s+=s<22?1:3){let p=Math.min(96,Math.ceil(s*5));for(let g=0;g<p;g++){let v={...t},k=g*Math.PI*2/p;if(Eo(v,s*Math.sin(k),-s*Math.cos(k)),this.walkable(v.x,v.y))return t.x=v.x,t.y=v.y,t.tier=this.tier(t.x,t.y),!0}}return!1}move(t,s,p){let g={...t};Eo(g,s,p);let v=Math.ceil(Math.hypot(s,p)/.22);if(!v)return;let k=(g.x-t.x)/v,T=(g.y-t.y)/v;t.tier??=this.tier(t.x,t.y);let M=(S,F)=>{let E=this.tier(S,F,t.tier);return E==="wall"||!this.walkable(S,F,0,t.tier)||this.epochs.some(_=>Math.abs(this.floor(_,t.x,t.y,t.tier)-this.floor(_,S,F,E))>.25)?!1:(t.x=S,t.y=F,t.tier=E,!0)};for(let S=0;S<v&&!(!M(t.x+k,t.y+T)&&!(k&&M(t.x+k,t.y))&&(!T||!M(t.x,t.y+T)));S++);}},le=n("city"),Ct=n("city-map"),Ca=["one","side","curtain"],fe,zt,Re,dt={view:{...vn},layout:"one",split:50,selected:0,active:"b"},Ys,Se,ao=0,_r=0,Ba=0,En=0,Ks=0,Ua=0,Dr=!1,Rn=!1,Sn=!1,Lr=!1,Gt=!1,Fn,Pn=0;function be(t="",s,p=!1,g=!1){clearTimeout(Ua);let v=n("city-status");v.hidden=!t,v.toggleAttribute("data-blocking",p),n("city-message").textContent=t;let k=i("city-retry");n("city-check").hidden=!s,k.textContent=g?"Обновить страницу":"Повторить",k.hidden=!s,k.onclick=s??null}function zn(){Lr?be("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{Lr=!1,zt?.retry(),be()}):be()}function Ko(t){Se||!Gt||(be(t),Ua=window.setTimeout(zn,2900))}function Xl(t){Lr=t,!Se&&Gt&&zn()}function In(){Dr=!1,clearTimeout(Ba);let t=i("city-play");t.replaceChildren(A("play")),b(t,"Запустить смену лет")}function qr(){ao=At[St],Sr(dt,ao),document.querySelector("dialog[open]")||Ao()}function Na(t){t.set("mode","3d"),t.set("camera",Ar(dt.view));let{view:s}=dt;Zt(s)&&Re?.tier(s.x,s.y)==="deck"?t.set("level",s.tier==="ground"?"lower":"upper"):t.delete("level"),dt.selected&&t.set("selected",String(dt.selected)),dt.layout!=="one"?t.set("view",dt.layout):t.delete("view"),dt.layout==="curtain"&&t.set("split",String(Math.round(dt.split*10)/10)),n("city-pins").hidden&&t.set("labels","0"),dt.night&&!i("city-night").hidden&&t.set("night","1")}function jr(){clearTimeout(_r),_r=0,Se&&(Se.abort(),Se=void 0,le.setAttribute("aria-busy","false"),zn())}function Fe(){In(),Gt&&(jr(),Fn(),Sr(dt,At[St]),ao=At[St])}function Zs(){Gt=!1,Ys?.abort(),Ys=void 0,jr(),In(),Fn(),cancelAnimationFrame(En),En=0,clearTimeout(Ks),Rn=!1,Sn=!1,Re=void 0,zt?.dispose(),zt=void 0,Ct.width=Ct.height=1;for(let t of["dates","renderer","view","selected"])delete Ct.dataset[t];n("city-pins").replaceChildren(),Lr=!1,be()}function Js(t){for(let s of le.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))s.inert=!t}function _n(t){let s=typeof t=="string"?new qt("RENDER","gpu",{},t):t,p=s.code==="HTTP_410",g=new URLSearchParams;Na(g),Zs(),Js(!1),le.setAttribute("aria-busy","false"),be(e.fail(s),p?()=>location.reload():()=>{Ur(g)},!0,p)}function Wl(){le.hidden||(Pn++,Zs(),r(),le.hidden=!0,delete u.dataset.city)}function Yl(){Fe()}function Pe(){!Gt||En||document.hidden||(En=requestAnimationFrame(()=>{if(En=0,zt?.busy())return Pe();Va()}))}function Oa(){_n("Браузер прервал отрисовку карты. Повторите попытку.")}function Va(){if(!(!Gt||!zt||!fe||document.hidden))try{let t=!Rn&&zt.lastFrame&&Zt(dt.view)&&zt.epochs.some(g=>zt.layers.get(g)?.street?.square),s=Sn&&t,p=t&&!s&&zt.lastFrame.moving;Sn=!1,zt.draw(dt,Rn||s,p?Oa:void 0),s&&Pe(),Rl(dt,zt),Fl(dt,fe,zt,Xa),Ct.dataset.renderer="WebGL2",Ct.dataset.dates||e.ready(y[At[St]]),Ct.dataset.gardens=zt.epochs.map(g=>g.gardens.join(" ")).join(","),Ct.dataset.dates=zt.epochs.map(g=>y[g.index]).join(","),Ct.dataset.view=Ar(dt.view),Ct.dataset.selected=String(dt.selected)}catch{Oa()}}function Cr(){Gt&&(Sn=Zt(dt.view),Sn||(Re=void 0),Rn=!0,Pe(),clearTimeout(Ks),Ks=window.setTimeout(()=>{Rn=!1,Pe(),document.querySelector("dialog[open]")||Ao()},145))}function Qs(t,s=!1){return!fe||!zt?!1:(Re=new Hl(fe,zt.epochs,zt.layers),(s?Re.arrive(dt.view):Re.find(dt.view))?(dt.view.mode=t,wn(dt.view,fe.meta),!0):(Re=void 0,!1))}function Kl(t){if(!Gt)return;let s=dt.view;if(Se||zn(),t==="map"||s.mode===t)Fn(),Mn(s);else if(t==="fly")s.distance=Zt(s)?60:d(s.distance*.18,60,300),s.tilt=d(s.tilt,24,55),s.mode=t,Ko("Меняйте высоту стрелками справа или клавишами + и −.");else if(Zt(s))s.mode=t;else if(Qs(t,!0))Ko("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Ko("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}Ct.focus({preventScroll:!0}),Cr()}function Zl(t){if(!t||!fe||!zt)return;let s=zt.epochs[dt.layout==="one"||St==="a"?0:1];t=gt(t,s.index)??t;let p=t*16,v=((s.summer?.get(nt(t)[0])??fe.forms.get(nt(t)[0]))?.radius??25)*Math.max(...s.positions.subarray(p+4,p+7)),k=Ct.clientWidth/Math.max(1,Ct.clientHeight)/(dt.layout==="side"?2:1);dt.view=wn({x:s.positions[p],y:s.positions[p+1],distance:d(v*3.25/Math.min(1,Math.max(.5,k)),55,1200),heading:-30,tilt:39,mode:"map"},fe.meta),Re=void 0}function Br(t={}){return{dates:{...At},layout:dt.layout,active:St,selected:dt.selected,...t}}function Dn(t){return Br({dates:{...At,[St]:t}})}function Jl(){if(Dr){if(At[St]===x)return In();Ba=window.setTimeout(()=>{co(Dn(At[St]+1))},725)}}function $a(t,s){return Qa(t?128:256,s)}function Ga({layout:t,dates:s,active:p}){return t==="one"?[s[p]]:[s.a,s.b]}async function co(t,s){let p=zt;if(!p)return!1;jr();let g=new AbortController;Se=g;let{dates:v}=t,k=Ga(t),T=p.epochs.length===k.length&&p.epochs.every((M,S)=>M.index===k[S]);le.setAttribute("aria-busy","true"),Gt&&!T&&be(`Загружаем ${k.map(M=>y[M]).join(" и ")}…`);try{T||await p.prepare(k,g.signal,s)}catch(M){if(Se!==g||zt!==p)return!1;g.abort(),Se=void 0,In(),le.setAttribute("aria-busy","false");let S=vo(M,"DATA","fetch");if(!Gt)throw S;qr();let F=S.code==="HTTP_410";return be(e.fail(S,y[k[0]])+" Сохранён предыдущий вид.",F?()=>location.reload():()=>{co(t)},!1,F),!1}if(Se!==g||zt!==p)return!1;Se=void 0;try{let M=!Gt;gn(y[v.a],y[v.b],t.active),dt={...dt,active:t.active,layout:t.layout,selected:t.selected},t.focus?Zl(t.selected):T||(Re=void 0);let S=!1;return Zt(dt.view)&&!Re&&!Qs(dt.view.mode)&&(Fn(),Mn(dt.view),S=!0),le.setAttribute("aria-busy","false"),Gt=!0,M&&(Js(!0),e.stage("firstFrame")),zn(),qr(),Va(),Gt?(Ct.dataset.renderer&&e.ready(y[At[St]]),S&&Ko("Берег изменился. Камера поднялась над городом."),Jl(),!0):!1}catch{return _n("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Ln(t,s=!1){if(!Gt)return;In(),jr(),bn(),ao=d(t,0,x),Sr(dt,ao);let p=()=>{co(Dn(ao))};s?_r=window.setTimeout(p,90):p()}function Ha(t){Fe(),gn(y[At.a],y[At.b],t),dt.active=t,qr()}function Xa(t,s,p){!zt||!Gt||(Ha(p),t>=dn&&t<=dn+wa.length&&y[s]===2026?(i("city-places").click(),t===dn?(Xs(),n("winter-notes").open=!0,n("winter-notes").scrollIntoView({block:"start"})):(Xs(xa[t-dn-1][0]),n("winter-selection").querySelector("button").focus({preventScroll:!0}))):t>0&&fe&&t<=fe.meta.count?mn(t,s):(dt.selected=0,Ao(),Pe(),Ko("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function Ql(t,s){if(!(!zt||!Gt))try{let p=zt.pick(t,s);p&&Xa(p.row,p.index,p.side)}catch{_n("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Ur(t){let s=m.city;if(!s)return!1;let p=++Pn;le.hidden||Zs(),u.dataset.city="true",le.hidden=!1,le.setAttribute("aria-busy","true");let g=Ca.find(_=>_===t.get("view"))??(t.has("compare")&&!t.has("mode")?"side":"one"),v=Number(t.get("split")??50),k=Number.isFinite(v)?d(v,0,100):50;dt={layout:g,active:St,split:k,night:t.get("night")==="1",selected:0,view:Os(t.get("camera"),s,Ns(Ct.clientWidth,Ct.clientHeight))},Zt(dt.view)&&t.get("level")==="lower"&&(dt.view.tier="ground");let T=t.get("winter");y[At[St]]===2026&&!t.has("camera")&&Object.hasOwn(m.december,T)&&(dt.view=Hs(T,g));let M=t.get("labels")!=="0";c(i("city-names"),M),n("city-pins").hidden=!M,n("city-seam").hidden=!0,n("city-stick").hidden=!0,Sr(dt,At[St]),Js(!1),r({save:Na,stop:Fe,choose:Ln,inspect:(_,$)=>co({...Dn($),selected:_})}),be("Открываем 3D-карту Ярославля…",void 0,!0);let S=new AbortController;Ys=S,e.begin(y[At[St]]);let F="capabilities",E;try{let _=Ct.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!_)throw new qt("WEBGL2",F);if(_.getParameter(_.MAX_TEXTURE_SIZE)<Math.max(...s.paint))throw new qt("TEXTURE_LIMIT",F,{},"Для карты нужны текстуры "+s.paint.join(" × ")+". Попробуйте другое устройство.");o0(!1),F="gpu",E=Nl(_),F="fetch",e.stage(F);let $=performance.now(),j=0,q=0,K=lt=>{j+=lt;let wt=Math.floor(j/1e6);p!==Pn||S.signal.aborted||wt<=q||performance.now()-$<3500||(q=wt,be(`Загружаем 3D-карту… Получено ${wt} МБ`,void 0,!0))},H=Ga(Br()).some(lt=>y[lt]<2026),rt=H&&matchMedia("(pointer: coarse)").matches,[W,tt]=await Promise.all([fe??Ml.load(S.signal,K),!fe&&H?$a(rt,S.signal):void 0]);if(S.signal.aborted||p!==Pn)return!1;fe=W,F="gpu",e.stage(F),E.verify(),zt=new Vl(Ct,_,W,E,Pe,Xl),E=void 0;let J=Number(t.get("focus")??t.get("selected")),it=Number.isSafeInteger(J)&&J>0&&J<=s.count?J:0;return await co(Br({selected:it,focus:t.has("focus")}),tt&&{compact:rt,pixels:tt})}catch(_){return p===Pn&&!S.signal.aborted&&(S.abort(),_n(vo(_,F==="gpu"?"RENDER":"DATA",F))),!1}finally{E?.dispose()}}function t1(t,s){if(o){Fe(),co({...Dn(s),selected:t,focus:!0});return}let p={...At,[St]:s};gn(y[p.a],y[p.b],St),Ur(new URLSearchParams({focus:String(t)}))}function e1(){if(!m.city)return;i("city-guide").onclick=()=>Yo("city-help"),i("city-search").onclick=()=>ha(),i("city-dates").onclick=ia,i("city-prev").onclick=()=>Ln(ao-1),i("city-next").onclick=()=>Ln(ao+1),i("city-night").onclick=()=>{Gt&&(Fe(),dt.night=!dt.night,qr(),Pe(),dt.night&&Ko("Ночной вид условный. Фонари показаны на отдельных участках центра."))},i("city-names").onclick=()=>{let s=n("city-pins");s.hidden=!s.hidden,c(i("city-names"),!s.hidden),Ao(),Pe()};for(let s of["a","b"])i(`city-${s}`).onclick=()=>{dt.layout==="one"?ia():Ha(s)};for(let s of Ca)i(`city-${s}`).onclick=()=>{Fe(),co(Br({layout:s}))};let t=a("city-year");t.oninput=()=>Ln(t.valueAsNumber,!0),t.onchange=()=>{_r&&Ln(t.valueAsNumber)},i("city-play").onclick=()=>{if(Dr)return Fe();Fe(),Dr=!0;let s=i("city-play");s.replaceChildren(A("pause")),b(s,"Приостановить смену лет"),co(Dn(At[St]===x?0:At[St]+1))},El((s,p=!1)=>{dt.view=s,dt.selected=0,p&&!Qs("walk")&&Mn(dt.view),Cr()},s=>{dt.split=s,Cr()}),Fn=Tl(Ct,{current:()=>zt&&Gt?{renderer:zt,display:dt,streets:Re}:void 0,move:Cr,travel:Kl,exit:Yl,pick:Ql}),Ct.addEventListener("webglcontextlost",s=>{s.preventDefault(),le.hidden||_n(new qt("CONTEXT_LOST","gpu"))}),Ct.addEventListener("webglcontextrestored",()=>{!le.hidden&&!Gt&&be("Графика восстановлена. Сейчас можно открыть карту снова.",()=>{Ur(new URLSearchParams(location.hash.slice(1)))},!0)}),window.addEventListener("resize",Pe),document.addEventListener("visibilitychange",()=>{o&&(document.hidden?Fe():Pe())})}function o1(){let t=n("download");t.download="yaroslavl-centre.json.gz",t.href=L("centre.json.gz"),z(n("bibliography"),Object.keys(m.sources));for(let s of document.querySelectorAll("dialog")){let p=s.querySelector(".close");p&&(p.onclick=()=>s.close()),s.addEventListener("click",g=>{if(g.target!==s)return;let v=s.getBoundingClientRect();(g.clientX<v.left||g.clientX>v.right||g.clientY<v.top||g.clientY>v.bottom)&&s.close()})}}var ti=0,Wa=Promise.resolve();async function Ya(t){let s=++ti;o?.stop(),bn();let p=document.querySelectorAll("dialog[open]");if(p.length&&(Wa=Promise.all(Array.from(p,_=>new Promise($=>{_.addEventListener("close",()=>$(),{once:!0}),_.close()})))),await Wa,s!==ti)return;let g=new URLSearchParams(t);Wl();let[v,k]=(g.get("compare")??"1010,2026").split(",").map(Number);gn(v,k,g.get("active")==="a"?"a":"b");let T=g.get("garden"),M=Number(g.get("year"));if(!g.has("year")&&Object.hasOwn(m.december,g.get("winter"))&&(M=2026),T&&Object.hasOwn(m.landscape,T)){let[_,$]=m.landscape[T];(!y.includes(M)||M<_||M>=$)&&(M=y.find(j=>_<=j&&j<$)),g.set("camera",m.gardenFocus[T].camera.join(","))}y.includes(M)&&gn(St==="a"?M:y[At.a],St==="b"?M:y[At.b],St);let S=Ur(g);if(t==="roadmap"){Yo("city-help");let _=n("roadmap");return _.open=!0,_.querySelector("summary").focus(),_.scrollIntoView(),S}if(!await S||s!==ti)return;let F=g.get("object")??t,E=Object.hasOwn(m.sites,F)?m.sites[F].row:Number(F);Object.hasOwn(m.essays,F)?await ta(F):Number.isInteger(E)&&E>0&&E<=m.city.count&&await mn(E,y.includes(M)?R(M):At[St],!y.includes(M))}function n1(){ll(),bl(),cl(t1),e1(),o1(),window.addEventListener("hashchange",t=>{Ya(new URL(t.newURL).hash.slice(1))}),Ya(location.hash.slice(1))}n1()})();})();
