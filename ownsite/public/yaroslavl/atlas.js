"use strict";(()=>{var Dr=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function We(e,o){let s=Math.imul(e+141,374761393)^Math.imul(o+735,668265263);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}var zn=(e,o,s)=>e+(o-e)*s,_r=e=>e-Math.floor(e),Ul=e=>Math.max(0,Math.min(1,e));function oo(e){let o=Ul(e);return o*o*(3-2*o)}function Se(e,o,s,n=s){let i=e*s,a=o*n,l=Math.floor(i),f=Math.floor(a),p=l&s-1,u=f&n-1,h=l+1&s-1,c=f+1&n-1,g=oo(i-l),m=oo(a-f);return zn(zn(We(p,u),We(h,u),g),zn(We(p,c),We(h,c),g),m)-.5}var Nl=Math.PI*2;function Ol(e,o,s){let n=Se(o,s,4),i=Se(o,s,32),a=Se(o,s,128),l=Se(o,s,256),f=Math.max(0,-a-.17)*3,p=.13*a+.12*l-.15*f,u=1+p+.1*i,h=7e-4*a+6e-4*l,c;if(e==="brick"||e==="paving"){let g=e==="paving",m=g?18:16,y=g?12:8,x=s*m+(g?.11:.026)*i,w=Math.floor(x),A=(w+m)%m,I=o*y+A%2*.5+(g?.47:.09)*We(A,0)+(g?.12:.025)*i,z=We((Math.floor(I)+y)%y,A),F=Math.abs(_r(I)-.5),P=Math.abs(_r(x)-.5),D=Math.min((.5-F)*(g?1.5:3.1),.5-P)-.054*f,L=oo((D-.014)/(g?.15:.083)),U=(.5-F*F-P*P)*L;h+=(g?.011:.0045)*L+(g?.014:.002)*U+.0017*i,u*=zn(g?.61:1.26,.98+.32*(z-.5)+.1*n,L),c=zn(.94,g?.59:.77,L)+.13*a}else if(e==="timber"){let g=Math.floor(s*8),m=_r(s*8),y=_r(o+We(g,8))-.5,x=m-.26-.48*We(g,2),w=Math.exp(-y*y*790-x*x*29),A=Se(o,s,4,16)+w*x*2.7,I=s+.012*A,z=Se(o,I,8,128),F=Math.sin(Nl*(I*64+.46*Se(o,I,4,32))),P=oo((Se(o,I,8,256)-.25)*6),D=oo(Math.min(m,1-m)*12);h+=.004*D+.009*Math.sin(Math.PI*m)+.0016*z-.001*P-.002*w,u=(.97+.25*(We(g,3)-.5)+.24*z+.054*F-.26*P-.19*w+.4*p)*(.56+.44*D),c=.73+.1*z+.16*P}else if(e==="plaster"){let g=Se(o,s,8)+.53*i+.2*a,m=oo((-g-.31)*7);h+=.0013*i+.002*n-.0013*m,u=1+.63*p+.08*g+.065*n-.105*m,c=.82+.08*i+.09*m}else if(e==="stone"){let g=Se(o+.043*i,s+.04*n,8,16),m=oo((.048-Math.abs(g+.12))*20);h+=.0023*i+.002*g-.0013*f,u+=.21*g+.12*n-.08*m-.09*f,c=.72+.21*i+.14*f}else{let g=Se(o,s,64),m=oo((g+.27*a-.17)*5);h+=.006*i+.002*g+.005*m,u+=.25*i+.25*n+.21*g+.14*m-.11*f,c=.91-.24*m+.07*i}return[u,h,c]}async function Ba(e,o){let s=performance.now(),n=e*e,i=new Uint8ClampedArray(n*Dr.length*4),a=new Float32Array(n);for(let[l,[f,p,u]]of Dr.entries()){let h=l*n;for(let c=0;c<n;c++){(c&2047)===0&&(o?.throwIfAborted(),performance.now()-s>6&&(await(globalThis.scheduler?.yield?.()??new Promise(x=>setTimeout(x,0))),s=performance.now()));let[g,m,y]=Ol(f,(c%e+.5)/e,(Math.floor(c/e)+.5)/e);a[c]=m,i[4*(h+c)]=g*127.5,i[4*(h+c)+3]=y*255}for(let c=0;c<n;c++){let g=c%e,m=a[g+1===e?c+1-e:c+1]-a[g?c-1:c+e-1],y=a[(c+e)%n]-a[(c+n-e)%n];i[4*(h+c)+1]=128+m*e*63.5/p,i[4*(h+c)+2]=128+y*e*63.5/u}}return new Uint8Array(i.buffer)}function Vl(e,o,s,n){let i=s?128:256,a=e.TEXTURE_2D_ARRAY;e.activeTexture(e.TEXTURE7),e.bindTexture(a,o),e.texImage3D(a,0,e.RGBA8,i,i,Dr.length,0,e.RGBA,e.UNSIGNED_BYTE,n),e.generateMipmap(a),e.texParameteri(a,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(a,e.TEXTURE_MAG_FILTER,e.LINEAR);let l=e.getExtension("EXT_texture_filter_anisotropic");l&&!s&&e.texParameterf(a,l.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,e.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}function $l(e){function o(s){return Object.entries(e).filter(([,i])=>i===s).map(([i])=>"rgb=="+Number.parseInt(i.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${o("plaster")}))return 2;
 if(k==0&&(${o("stone")}))return 3;
 return -1;
}`}var $s=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${Dr.map(([,e,o])=>"vec2("+e+","+o+")").join(",")});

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
`;function Ua(e,o,s,n,i){let{objectVertex:a,objectFragment:l,landVertex:f,landFragment:p}=s,u=A=>A.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),h=u(a).replace("// HISTORICAL_CLASSIFIER",$l(n)),c=[],g,m,y;function x(){y&&e.deleteTexture(y);for(let A of c)e.deleteProgram(A.program)}try{g=new o(e,h,u(l),c),m=new o(e,f,u(p),c),e.flush()}catch(A){throw x(),A}function w(A,I){e.uniform1i(A.at("moving"),Number(I)),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D_ARRAY,y),e.uniform1i(A.at("finishes"),7),e.uniform1f(A.at("detailRange"),i?45:100)}return{finish(A){for(let I of c)I.verify();if(y=e.createTexture(),!y)throw new Error("Material texture unavailable");return Vl(e,y,i,A),{objects:g,land:m,bind:w,dispose:x}},dispose:x}}var In={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};var rt={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var Na=[719,-282],Oa=14,no=[Na[0]-Math.sqrt(rt["T16.02"]**2-Oa**2),Na[1]-Oa],Va=rt["T16.05"],Gs=[694,-309];function Wo(e,o){let s=e(...o);if(s===null||!Number.isFinite(s)||s<=0)throw new Error("Нет опоры для объекта 1911 года.");return s}var _n={east:756.16,north:-316.54,angle:1.007404088974};function Ht(e,o){let{east:s,north:n,angle:i}=_n;return[s+e*Math.cos(i)-o*Math.sin(i),n+e*Math.sin(i)+o*Math.cos(i)]}var Lr=Ht(10.24,14.87);var Ne={from:1911,to:1912},Ao=e=>Ne.from<=e&&e<Ne.to;var Xl={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},$a={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},Dn={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},Wl={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},Ga={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},Yl={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},ro={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},Kl={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function Vt(e,o,s,n,i=0){return{id:e,cover:o,...Ne,...s,priority:Kl[o],points:n,width:i}}var Ln=Vt("sobornaya","square",Xl,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),Hs=[Ln,Vt("west-yard","court",$a,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),Vt("school-yard","court",$a,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),Vt("volga","bank",Ga,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),Vt("kotorosl","bank",Ga,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),Vt("orchard","turf",Dn,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),Vt("north-verge","turf",Dn,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),Vt("west-verge","turf",Dn,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),Vt("carriage-verge","worn",Wl,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),Vt("belfry-verge","turf",Dn,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),Vt("lime-verge","turf",Dn,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),Vt("through","foot",ro,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),Vt("cathedral","foot",ro,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],rt["T18.02"]),Vt("carriage","cart",Yl,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],rt["T18.03"]),Vt("crossing","sand",ro,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),Vt("close","foot",ro,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),Vt("school","sand",ro,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),Vt("south","foot",ro,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),Vt("bypass","foot",ro,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),Vt("riverside","foot",ro,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],Ha=rt["T17.01"]*rt["T17.02"],Xa=Math.atan2(-18.8,35.5),Zl={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},Wa={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},Xs=.16*.73,Ya=rt["T14.07"]/2+Xs,Ws=[{id:"chain-road",...Ne,...Zl,a:[676.5-Ha*Math.cos(Xa),-281.66-Ha*Math.sin(Xa)],b:[676.5,-281.66],spans:rt["T17.01"],linked:!0},{id:"portico-south",...Ne,...Wa,a:[732.98,-322.05],b:Ht(-Ya,16.65),spans:6,linked:!1},{id:"portico-north",...Ne,...Wa,a:Ht(Ya,16.65),b:[749.48,-295.8],spans:5,linked:!1}],Ys={id:"pendant",...Ne,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},qr={id:"west-door",...Ne,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},Ka=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],Za=[...new Set([...Hs,...Ws,Ys,qr].flatMap(e=>e.sources))];var Ko={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},Jl=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],Ql=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function Ks(e,o,s){let n=[],i=[],a={routes:n,posts:i};if(e>=1930)return a;function l(f,p,u,h,c=0){n.push({key:f,material:Ko[p],width:u,points:h,taper:c})}for(let f of o)if(Ql.has(f))for(let[p,u,h]of s.gardens[f].ways)f==="green-ilyinsky"&&h!==s.gardens[f].ways[0][2]||l(f,f==="green-ruins"?"works":p,u,h);if(e>=1900&&(l("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),e>=1902&&l("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),e>=1905&&e<1918&&l("volga","promenade",6.8,[[374.7,480],[354,531]],3),e>=1902&&o.includes("green-lyceum")){for(let{id:f,cover:p,width:u,points:h,taper:c}of In.ways)l(f,p,u,h,c);i.push([...In.lamp,"lantern"]),Ao(e)&&i.push([...Lr,"lantern"])}return e>=1909&&e<1918&&(i.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),e>=1910&&i.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),a}var Fe=64,ee=2,be=Fe*ee+2,Yo=be*be*4,Ja=(e,o)=>e+16+(o+16)*32,t1=e=>Math.min(1,Math.max(0,e)),Zs=(e,o)=>4*(1+e+be*(1+o));function e1(e,o){let s=new Uint8Array(1024),n=1;function i(u,h){let c=Math.floor(u/Fe),g=Math.floor(h/Fe);if(Math.abs(c+.5)>=16||Math.abs(g+.5)>=16)throw new RangeError("street atlas bounds");let m=Ja(c,g);s[m]||(s[m]=n++)}let a=[];for(let u of e){let{points:h,width:c}=u,g=0;for(let m=1;m<h.length;m++){let[y,x]=h[m-1],[w,A]=h[m],I=w-y,z=A-x,F=Math.hypot(I,z);if(!F)continue;a.push({route:u,x:y,y:x,dx:I/F,dy:z/F,start:g,length:F});let P=c/2+2,D=Math.ceil(F/8);for(let L=0;L<=D;L++){let U=y+I*L/D,$=x+z*L/D;for(let J of[-P-4,P+4])for(let N of[-P-4,P+4])i(U+J,$+N)}g+=F}u.length=g}for(let{x:u,y:h}of o)for(let c of[-18,18])for(let g of[-18,18])i(u+c,h+g);if(n>255)throw new RangeError("street atlas capacity");let l=new Uint8Array(n*Yo),f=[];for(let u=0;u<1024;u++){let h=s[u];if(!h)continue;let c=u%32,g=Math.floor(u/32);l[4*(c+g*be)]=h,f.push({x:(c-16)*Fe,y:(g-16)*Fe,offset:h*Yo,blocks:new Uint8Array(be*be)})}function p(u,h){let c=Math.floor(u/Fe),g=Math.floor(h/Fe);if(c<-16||c>=16||g<-16||g>=16)return 0;let m=s[Ja(c,g)];return m?m*Yo+Zs(Math.floor(ee*(u-c*Fe)),Math.floor(ee*(h-g*Fe))):0}return{data:l,pages:f,segments:a,locate:p,count:n}}function o1({data:e,pages:o,segments:s}){for(let{x:n,y:i,dx:a,dy:l,length:f,start:p,route:u}of s){let{width:h,taper:c,material:g}=u,m=h*.5+1;for(let y of o){let x=n-y.x,w=i-y.y,A=Math.max(-1,Math.floor((x+Math.min(0,a*f)-m)*ee)),I=Math.max(-1,Math.floor((w+Math.min(0,l*f)-m)*ee)),z=Math.min(be-2,Math.ceil((x+Math.max(0,a*f)+m)*ee)),F=Math.min(be-2,Math.ceil((w+Math.max(0,l*f)+m)*ee));if(!(z<A||F<I))for(let P=I;P<=F;P++)for(let D=A;D<=z;D++){let L=(D+.5)/ee-x,U=(P+.5)/ee-w,$=Math.min(f,Math.max(0,L*a+U*l)),J=Math.hypot(L-$*a,U-$*l);if(J>=m)continue;let N=c?t1(Math.min(p+$,u.length-p-$)/c):1,G=y.offset+Zs(D,P);N*(m-J)<=e[G]*e[G+1]/7650||(e[G]=Math.round((m-J)*30),e[G+1]=Math.round(N*255),e[G+2]=Math.max(0,Math.round((g===Ko.promenade?4+l*L-a*U:J)*28)),e[G+3]=g)}}}}function Js({data:e,bottom:o}){let s=1/0,n=-1/0,i=1/0,a=-1/0,l=Math.max(1,o+.65);for(let p=0;p<e.length;p+=4)e[p+2]>l||(s=Math.min(s,e[p]),n=Math.max(n,e[p]),i=Math.min(i,e[p+1]),a=Math.max(a,e[p+1]));if(s>n)return[];if(Math.max(n-s,a-i)<55||Math.min(n-s,a-i)<3)return[[s,i,n,a]];let f=[];for(let p=0;p<e.length;p+=12)Math.min(e[p+2],e[p+6],e[p+10])>l||f.push([Math.min(e[p],e[p+4],e[p+8]),Math.min(e[p+1],e[p+5],e[p+9]),Math.max(e[p],e[p+4],e[p+8]),Math.max(e[p+1],e[p+5],e[p+9])]);return f}function n1(e,o,s,n,i,a,l,f,p){for(let[u,h,c,g]of f){let m=(u+c)*.5*a,y=(h+g)*.5*l,x=o-e.x+n*m-i*y,w=s-e.y+i*m+n*y,A=(c-u)*.5*a+.21,I=(g-h)*.5*l+.21,z=Math.abs(n)*A+Math.abs(i)*I,F=Math.abs(i)*A+Math.abs(n)*I,P=Math.max(-1,Math.floor((x-z)*ee)),D=Math.min(be-2,Math.ceil((x+z)*ee)),L=Math.max(-1,Math.floor((w-F)*ee)),U=Math.min(be-2,Math.ceil((w+F)*ee));if(!(D<P||U<L))for(let $=L;$<=U;$++)for(let J=P;J<=D;J++){let N=(J+.5)/ee-x,G=($+.5)/ee-w;if(Math.abs(N*n+G*i)>A||Math.abs(G*n-N*i)>I)continue;let B=Zs(J,$)/4;e.blocks[B]=Math.max(e.blocks[B],p)}}}function r1({meta:e,forms:o},s,n,i,a,l){let f=s.positions,p=new Map;if(a.pages.length){for(let u=1;u<=e.count;u++){let h=u*16;if(n<f[h+11]||n>=f[h+15])continue;let c=f[h],g=f[h+1],m=i(u),y=m[0],x=o.get(y);if(!x||m[6]==="navigation"||y==="reed")continue;if(y==="park-light"&&c>=-300&&c<=-210&&g>=280&&g<=510){(n>=1909&&n<1918||n>=1924&&n<1930)&&l.push({x:c,y:g,z:f[h+2]+3.85*f[h+6],type:"existing",id:u});continue}let w=f[h+4],A=f[h+5],I=x.radius*Math.max(w,A)+1;if(!(c+I<-1024||c-I>1024||g+I<-1024||g-I>1024)){for(let z of a.pages)if(!(c+I<z.x||g+I<z.y||c-I>z.x+Fe||g-I>z.y+Fe)){if(!p.has(y)){let F=["tree","garden","grove","avenue"].includes(m[6])||["garden-lime","orchard-apple","garden-spruce"].includes(y);p.set(y,F?[[-.24,-.24,.24,.24]]:Js(x))}n1(z,c,g,Math.cos(f[h+3]),Math.sin(f[h+3]),w,A,p.get(y),x.top*f[h+6]>1.8?2:1)}}}for(let{offset:u,blocks:h}of a.pages)for(let c=0;c<h.length;c++)h[c]&&(a.data[u+4*c+1]=0)}}function s1(e,o){let s=[];for(let i of e.pages)s[i.offset/Yo]=i.blocks;function n(i,a){let l=e.locate(i,a);return l&&s[Math.floor(l/Yo)][l%Yo/4]===2}for(let i=0;i<o.length;i++){let a=o[i],l=32+i;a.row=l;for(let f=-1;f<=128;f++){let p=(f+.5)*Math.PI/64,u=Math.cos(p),h=Math.sin(p),c=.25;for(;c<16&&!n(a.x+c*u,a.y+c*h);)c+=.25;e.data[4*(f+1+l*be)]=Math.round(c*255/16)}}}function Qa(e,o,s,n,i){let{routes:a,posts:l}=Ks(s,o.gardens,e.plan),f=l.map(([y,x,w])=>({x:y,y:x,z:o.surface.level(y,x)+(w==="arc"?5.15:3.45),type:w}));i&&f.push(i);let p=e1(a,f);o1(p),r1(e,o,s,n,p,f),s1(p,f);let{data:u,count:h,locate:c}=p;function g(y,x){let w=c(y,x);if(!(!w||u[w]<=17||u[w+1]<=35)){if(u[w+3]!==Ko.verge||l.some(([A,I])=>(A-y)**2+(I-x)**2<.32**2))return"sealed";if(u[w]>32&&u[w+1]>94)return"yard"}}let m=Jl.filter(([y])=>a.some(x=>x.key===y));return{data:u,count:h,side:be,lights:f,habitat:g,locate:c,visits:m,routes:a}}function i1(e){let o=e*e,s=new Uint8ClampedArray(o*4),n=new Float32Array(o),i=7721,a=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),l=14,f=16,p=Array.from({length:l*f},()=>[.14+.72*a(),.14+.72*a(),a()]);for(let h=0;h<e;h++)for(let c=0;c<e;c++){let g=(c+.5)/e*l,m=(h+.5)/e*f,y=Math.floor(g),x=Math.floor(m),w=1/0,A=1/0,I=0;for(let J=x-1;J<=x+1;J++)for(let N=y-1;N<=y+1;N++){let[G,B,C]=p[(N+l)%l+(J+f)%f*l],O=(g-N-G)**2+(m-J-B)**2;O<w?(A=w,w=O,I=C):O<A&&(A=O)}let z=Math.sqrt(w),F=Math.sqrt(A)-z,P=.49+.19*I,D=Math.min(1,Math.max(0,Math.min(F*.61-.012,P-z)*5.15)),L=D*(2-D),U=a()-.5,$=h*e+c;n[$]=.0017*U+(.012+.012*I)*L*(1-.77*w),s[$*4]=128*(.69+L*(.205+.405*I-.113*w)+.18*U),s[$*4+3]=255*(.96-L*(.12+.21*I)+.054*U)}let u=127*e/(2*2.56);for(let h=0;h<e;h++)for(let c=0;c<e;c++){let g=h*e+c;s[g*4+1]=128+(n[h*e+(c+1)%e]-n[h*e+(c+e-1)%e])*u,s[g*4+2]=128+(n[(h+1)%e*e+c]-n[(h+e-1)%e*e+c])*u}return new Uint8Array(s.buffer)}function tc(e,o){let s=e.createTexture(),n=o?128:256;e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,n,n,0,e.RGBA,e.UNSIGNED_BYTE,i1(n)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR);let i=e.getExtension("EXT_texture_filter_anisotropic");return i&&e.texParameterf(e.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o?2:4,e.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),e.generateMipmap(e.TEXTURE_2D),s}var ec=`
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
`;var qn=6,nc=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,Eo=nc+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${qn}];
uniform vec2 lampGainId[${qn}];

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
`;function a1(e){let o=[],s=0,n=(f,p,u)=>[Math.cos(f)*p,Math.sin(f)*p,u];function i(f,p,u,h){let c=p[0]-f[0],g=p[1]-f[1],m=p[2]-f[2],y=u[0]-f[0],x=u[1]-f[1],w=u[2]-f[2],A=g*w-m*x,I=m*y-c*w,z=c*x-g*y,F=Math.max(1e-8,Math.hypot(A,I,z));for(let P of[f,p,u])o.push(...P,A/F,I/F,z/F,h)}function a(f,p,u,h=0,c=10){for(let g=0;g<c;g++){let m=Math.PI*2*g/c+.33,y=Math.PI*2*(g+1)/c+.33,x=n(m,f,s),w=n(y,f,s),A=n(y,p,u),I=n(m,p,u);i(x,w,A,h),i(x,A,I,h)}s=u}s=-.24;let l=e?5.15:3.45;if(a(.178,.178,.12,1),a(.178,.122,.175),a(.122,.103,.55),a(.103,.117,.59,1),a(.117,.075,.66),a(.075,.049,l-.57),a(.052,.081,l-.52,1),a(.081,.071,l-.45),a(.071,.149,l-.27),e)a(.148,.173,l-.195,1),a(.173,.238,l-.073,2),a(.238,.21,l+.13,2),a(.21,.139,l+.216,2),a(.139,.337,l+.24),a(.337,.099,l+.37);else{a(.14,.221,l-.228,1,4),a(.221,.214,l-.2,0,4);let f=s;a(.207,.297,l+.218,2,4);for(let p=0;p<4;p++){let u=Math.PI*.5*p+.33,h=n(u-.075,.224,f),c=n(u+.075,.224,f),g=n(u+.058,.312,s),m=n(u-.058,.312,s);i(h,c,g,0),i(h,g,m,0)}a(.31,.323,l+.25,1,4),a(.323,.35,l+.272,0,4),a(.35,.073,l+.438,0,4)}return a(.082,.068,s+.068,1),a(.068,0,s+.103),new Float32Array(o)}var rc=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,c1=rc+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,l1=`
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
`,f1=`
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
`,h1=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function sc(e,o,s,{header:n,lens:i,skyVertex:a,shadowLight:l,depthFragment:f}){let p=new o(e,n+i+rc+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",f),u=new o(e,n+i+c1,n+i+l+l1),h=new o(e,n+i+f1,n+h1),c=new o(e,a,n+nc+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),g=tc(e,s),m=new Map;function y(x){if(!m.has(x)){let w=a1(x==="arc"),A=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,w,e.STATIC_DRAW),m.set(x,{buffer:A,vertices:w.length/7})}return m.get(x)}return{compact:s,detailProgram(x,w){return new o(e,n+i+x,w?n+i+l+Eo+w:f)},mesh:y,paving:g,depth:p,posts:u,glow:h,sky:c,dispose(){e.deleteTexture(g);for(let{buffer:x}of m.values())e.deleteBuffer(x);for(let x of[p,u,h,c])e.deleteProgram(x.program)}}}function oc(e,o,s){let n=e.createVertexArray(),i=e.createBuffer();if(e.bindVertexArray(n),o){e.bindBuffer(e.ARRAY_BUFFER,o.buffer);for(let a=0;a<3;a++)e.enableVertexAttribArray(a),e.vertexAttribPointer(a,a===2?1:3,e.FLOAT,!1,28,a*12)}return e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array(s),e.STATIC_DRAW),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,16,0),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),{draw(){e.bindVertexArray(n),e.drawArraysInstanced(e.TRIANGLES,0,o?.vertices??6,s.length/4),e.bindVertexArray(null)},dispose(){e.deleteVertexArray(n),e.deleteBuffer(i)}}}var jn=class{constructor(o,s,n,i,a){this.gl=o,this.programs=s,this.square=a;let{data:l,count:f,side:p,lights:u,habitat:h,visits:c}=i;this.visits=c,this.habitat=h,this.lights=u,this.barriers=u.filter(m=>!m.id&&m.type!=="pendant").map(({x:m,y})=>[m,y,m,y,.15]),this.field=o.createTexture();let g=o.TEXTURE_2D_ARRAY;o.bindTexture(g,this.field),o.texImage3D(g,0,o.RGBA8,p,p,f,0,o.RGBA,o.UNSIGNED_BYTE,l),o.texParameteri(g,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(g,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(g,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(g,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),this.groups=new Map;for(let m of["lantern","arc"]){let y=u.filter(x=>x.type===m).flatMap(({x,y:w})=>[x,w,n.surface.level(x,w),0]);y.length&&this.groups.set(m,oc(o,s.mesh(m),y))}u.length&&(this.halo=oc(o,null,u.flatMap(({x:m,y,z:x,type:w})=>[m,y,x,+(w==="lantern")])))}pools=new Float32Array(qn*4);gains=new Float32Array(qn*2);prepare(o,s){if(this.night=s,this.active=0,!s||!this.lights.length)return;let[n,i,a]=o.eye,l=this.programs.compact?70:120,f=this.lights.map(p=>({...p,d:Math.hypot(n-p.x,i-p.y,a-p.z)})).filter(p=>p.d<l).sort((p,u)=>p.d-u.d).slice(0,this.programs.compact?4:qn);for(let p of f){let u=this.active++;this.pools.set([p.x,p.y,p.z,p.type==="lantern"?-p.row:p.row],u*4),this.gains.set([Math.min(1,(l-p.d)/(l*.32)),p.id??0],u*2)}}bind(o,s=!1){let n=this.gl;n.uniform1i(o.at("nocturne"),Number(this.night)),n.uniform1i(o.at("litCount"),this.active),this.active&&(n.uniform4fv(o.at("pools[0]"),this.pools),n.uniform2fv(o.at("lampGainId[0]"),this.gains)),n.activeTexture(n.TEXTURE8),n.bindTexture(n.TEXTURE_2D_ARRAY,this.field),n.uniform1i(o.at("blocks"),8),s&&(o.sampler("roundStone",9,this.programs.paving),n.uniform1i(o.at("sobornaya"),+!!this.square),o.sampler("squareMap",10,this.square?.texture??this.programs.paving))}draw(o,s,n=!1){if(this.square?.draw(o,s,n),!this.lights.length)return;let i=this.gl,a=n?this.programs.depth:this.programs.posts;a.use(o,s.centre,s.span),n||(i.uniform1i(a.at("nocturne"),Number(this.night)),a.sampler("shade",3,s.shadows.depth));for(let[l,f]of this.groups)n||i.uniform1i(a.at("electric"),+(l==="arc")),f.draw()}glow(o,s){if(!this.night||!this.halo)return;let n=this.gl;this.programs.glow.use(o,s.centre,s.span),n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),this.halo.draw(),n.blendFunc(n.ONE,n.ZERO),n.disable(n.BLEND),n.depthMask(!0)}dispose(){this.square?.dispose(),this.gl.deleteTexture(this.field),this.halo?.dispose();for(let o of this.groups.values())o.dispose()}};var Ro=Math.PI,Cr=2*Ro,Qs=2.39996323,Ye=3;function Zo(e){let o=Math.imul(e^e>>>16,73244475);return o=Math.imul(o^o>>>16,73244475),((o^o>>>16)>>>0)/4294967296}function So(e){let o=e|0;return()=>(o^=o<<13,o^=o>>>17,o^=o<<5,(o>>>0)/4294967296)}var It=(e,o)=>e.map((s,n)=>s+o[n]),ge=(e,o)=>e.map(s=>s*o),Ie=(e,o,s)=>e.map((n,i)=>n+(o[i]-n)*s),Pe=(e,o)=>e.map((s,n)=>s-o[n]),jr=([e,o,s],[n,i,a])=>[o*a-s*i,s*n-e*a,e*i-o*n],ze=e=>ge(e,1/Math.max(1e-4,Math.hypot(...e))),Dt=(e,o,s)=>[Math.cos(e)*o,Math.sin(e)*o,s],Cn=[0,0,1],Fo={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},_e=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function Jo(e,o){let[s,n,i,a,l]=Fo[e],f=So(83409+o*2307+e.charCodeAt(0)*161),p=(B,C)=>B+(C-B)*f(),u=e==="hanging",h=e==="slender",c=e==="spire",g=e==="open",m=e==="fruit",y=e==="thicket",x=i*(.85+.13*o),w=a*(.94+.087*o),A=[],I=[];function z(B,C,O){A.push({points:B,radii:C,order:O})}function F(B,C,O,tt,nt){let W=[],it=c?4:6;for(let at=0;at<it;at++){let ot=at%2===0?1:-1,lt=at===0?0:ot*p(.44,1.69)*(1+at*.08),mt=tt+(at===0?.1:p(-.89,.74)),gt=O*p(.66,1.14)*(at>3?.78:1),yt=Dt(C+lt,Math.cos(mt)*gt,Math.sin(mt)*gt),Pt=Dt(C+lt+Ro/2,1,0),Et=at===0?p(-.28,.28):ot*p(.15,1.12),Xt=It(ge(Pt,Math.cos(Et)),ge(ze(jr(yt,Pt)),Math.sin(Et)));W.push({forward:yt,across:ge(Xt,gt*p(.455,.689)),bend:gt*(nt+p(.08,.31)),tile:f()>.5?1:0,gain:p(.8,1.15)})}I.push({p:B,sprays:W})}let P=p(0,Cr),D=p(.07,.22)*n*(c?.38:1),L=B=>{let C=Math.max(0,B/s);return It(Dt(P,D*C,B),Dt(P+1.97,n*(m?.096:.057)*Math.sin(9*C+o)*Math.min(1,C*3.9),0))},U=B=>w*Math.pow(Math.max(.001,1-B),.76),$=c?.995:g?.891:e==="fruit"?.665:.823,J=[-.62,0,.11,Math.min(.44,.76*x*s),x*s];for(let B=1;B<=7;B++)J.push(s*(x+($-x)*B/7));let N=J.map(L),G=B=>{let C=J.findIndex(O=>O>=B);return C<1?C<0?N.at(-1):N[0]:Ie(N[C-1],N[C],(B-J[C-1])/(J[C]-J[C-1]))};z(N,J.map((B,C)=>C<4?w*[1.39,1.57,1.3,1.065][C]:U(B/s/$)),0);for(let B=0;B<6;B++){let C=P+B*Qs,O=w*p(1.8,2.45);z([It(L(.23),Dt(C,w*.54,p(.04,.27))),Dt(C,O*.53,.09),Dt(C,O,-.1)],[w*.53,w*.43,.014],1)}if(c||g){for(let B=0;B<l;B++){let C=B/l,O=c?6:5;for(let tt=0;tt<O;tt++){let nt=s*(x+($-x)*C)+p(-.023,.023)*s,W=P+Qs*B+Cr*tt/O+p(-.24,.24),it=n*p(.61,.87)*(c?1-.89*C:.96-.42*C*C),at=G(nt),ot=s*(c?-.006-.031*Math.min(1,C*5)+.055*C:p(.05,.115)),lt=It(at,Dt(W-.12,it*.48,ot*.47-(c?.31:.12))),mt=It(at,Dt(W,it,ot));z([at,lt,mt],[.063*(1-.64*C),.031,.006],2);let gt=n*(c?.36:.426)*(1-.57*C);F(Ie(lt,mt,.43),W,gt,c?.14:.53,c?.23:.04),C<.87&&F(lt,W+p(-.6,.6),gt*.93,c?-.24:.24,.16)}}F(G(s*($-.046)),P,n*.24,1.34,0)}else for(let B=0;B<l;B++){let C=B/(l-1),O=P+Qs*B+p(-.37,.37),tt=s*(x+C*($-x)*.94),nt=s*(x+(y?.24:.182)+C*(.896-x-(y?.24:.182))+p(-.057,.057)),W=n*p(.615,.8)*(1-(m?.61:.81)*Math.pow(C,m?2.85:3.45)),it=G(tt),at=It(L(nt),Dt(O,W,0)),ot=p(-.184,.184)*W,lt=It(Ie(it,at,.29),Dt(O+Ro/2,ot*.68,p(-.052,.168)*W)),mt=It(Ie(it,at,.62),Dt(O+Ro/2,ot,p(-.12,.16)*W)),gt=Math.min(w*p(.46,.663)*(1-.57*C),.775*U(tt/s/$));z([it,lt,mt,at],[gt,gt*.77,gt*.46,.016],2);let yt=n*(h?.443:m?.371:.34)*p(.86,1.15),Pt=u?-.81:h?-.18:C*.65-.02;F(at,O,yt,Pt,u?.39:.1);for(let Et=0;Et<4;Et++){let Xt=Et===0?lt:Et===1?mt:Ie(mt,at,Et===2?.39:.74),pt=O+(Et%2?1:-1)*p(.63,1.38),Wt=s*(Et<2?p(.069,.157):p(-.028,.086))*(1-.53*C),Ge=It(Xt,Dt(pt,n*p(.17,.319)*(1-.46*C),Wt)),Zt=It(Ie(Xt,Ge,.49),Dt(pt+.93,yt*.097,p(-.115,.116)));if(z([Xt,Zt,Ge],[gt*(Et<2?.47:.27),gt*.177,.008],3),F(Ge,pt,yt*p(.77,1.17),Pt+p(-.51,.42),u?.47:.13),Et%2===0||!y&&Et===1){let te=It(Zt,Dt(O-.44,yt*.534,yt*.21));z([Zt,te],[.022,.007],4),F(te,O-.44,yt*.84,Pt+.39,.13)}}}return{name:e,h:s,r:n,branch:A,shoots:I,spruce:c,pine:g,narrow:h,droop:u,thicket:y}}function Br(e,o){let{h:s,r:n,narrow:i,spruce:a,pine:l,droop:f,branch:p,shoots:u}=e,h=[],c=[];function g(F,P,D,L,U,$,J){let N=h.length/11;return h.push(...F,...P,D,L,U,$,J),N}function m(F,P,D,L){c.push(F,P,D,P,L,D)}function y({points:F,radii:P,order:D}){let L=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][o][D];if(!L)return;if(o===0&&(D===0||D===2||D===3)){let B=[],C=[];for(let O=0;O<F.length;O++)if(O>0&&O+1<F.length&&(D!==0||O>2))for(let tt of[-.23,0,.23]){let nt=tt>0?O+1:O-1,W=Ie(F[O-1],F[O+1],.5),it=Pe(W,F[O]),at=Math.min(.139,.68*P[O]/Math.max(.001,Math.hypot(...it)));B.push(tt===0?It(F[O],ge(it,at)):Ie(F[O],F[nt],Math.abs(tt))),C.push(tt===0?P[O]*(D===0?1.029:1.103):P[O]*.77+P[nt]*.23)}else B.push(F[O]),C.push(P[O]),O===0&&D===2&&(B.push(Ie(F[0],F[1],.16)),C.push(P[0]*1.073));F=B,P=C}let U=F.map((B,C)=>C).filter(B=>o===0||B===0||B===F.length-1||(D===0?B===3||B>=4&&(B-4)%o===0:o===1&&B===2)),$,J,N=0,G=Math.max(1,Math.round(Cr*P[0]/1.25));for(let[B,C]of U.entries()){let O=ze(Pe(F[U[Math.min(B+1,U.length-1)]],F[U[Math.max(0,B-1)]]));$||($=Math.abs(O[2])>.85?[0,1,0]:Cn);let tt=ze(jr(O,$));$=ze(jr(tt,O)),B&&(N+=Math.hypot(...Pe(F[C],F[U[B-1]])));let nt=h.length/11;for(let W=0;W<=L;W++){let it=Cr*W/L,at=It(ge($,Math.cos(it)),ge(tt,Math.sin(it))),ot=D===0?1+(.036+.127*Math.max(0,1-Math.abs(F[C][2])*1.67))*Math.sin(it*5+C*.27):1,lt=It(F[C],ge(at,P[C]*ot)),mt=at;if(D===2&&N<P[0]*3.4){let gt=ze([lt[0]-F[0][0],lt[1]-F[0][1],0]),yt=Math.min(1,Math.max(0,(N/P[0]-.88)/2.52));mt=ze(Ie(gt,at,.12+.88*yt*yt*(3-2*yt)))}g(lt,mt,G*W/L,N*.532,i?1:0,.79+.17*Math.min(1,Math.max(0,lt[2])),0),B&&W&&m(J+W-1,J+W,nt+W-1,nt+W)}J=nt}}function x(F,P,D,L,U,$,J){let N=It(It(F,P),[0,0,-L]),G=(W,it,at,ot)=>{W[2]<.45&&(W=[W[0],W[1],.05+.4*Math.exp((W[2]-.45)/.4)]);let lt=W[2]/s,mt=[W[0]/n,W[1]/n,(lt-.58)*2.43],gt=ze(It(mt,[0,0,.19])),yt=Math.min(1,Math.max(0,.19+lt*.52+Math.hypot(...mt)*.36));return g(W,gt,it,at,U,$*(.46+.63*yt),ot)},B=ge(D,.78),C=G(Pe(F,B),0,0,0),O=G(It(F,B),1,0,0),tt=G(Pe(N,D),0,1,1),nt=G(It(N,D),1,1,1);if(J){let W=It(Ie(F,N,.52),[0,0,L*.54]),it=G(Pe(W,D),0,.52,.42),at=G(It(W,D),1,.52,.42);m(C,O,it,at),m(it,at,tt,nt)}else m(C,O,tt,nt)}let w=a||l?5:f?4:i?3:2;if(o===4){let F=a?.27:l?.72:.62;for(let D=0;D<2;D++){let L=Dt(D*Ro/2,n*1.32,0),U=[0,0,-.03*s],$=[0,0,s*1.13],J=(N,G,B)=>g(N,ze([N[0]/n,N[1]/n,B*1.5-.45]),G,B,7+Object.keys(Fo).indexOf(e.name),.91,0);m(J(Pe(U,L),0,0),J(It(U,L),1,0),J(Pe($,L),0,1),J(It($,L),1,1))}let P=(D,L)=>g([2*n*D,2*n*L,s*F],ze([D,L,.45]),D+.5,L+.5,6,.98,0);m(P(-.5,-.5),P(.5,-.5),P(-.5,.5),P(.5,.5))}if(o<4)for(let F of p){if(y(F),o===3&&F.order===2||o===2&&F.order===3){let $=F.points[0],J=F.points.at(-1),N=ze(Pe(J,$)),G=ge(ze(jr(N,Cn)),F.radii[0]),B=g(It($,G),Cn,0,0,0,1,0);g(Pe($,G),Cn,1,0,0,1,0),g(J,Cn,.5,1,0,1,0),g(It($,[0,0,F.radii[0]]),G,0,0,0,1,0),g(Pe($,[0,0,F.radii[0]]),G,1,0,0,1,0),c.push(B,B+1,B+2,B+3,B+4,B+2)}if(o!==3||F.order!==2)continue;let P=F.points.at(-1),D=Math.atan2(P[1],P[0]),L=(a?.429:l?.53:.637)*n*(a?1-.62*P[2]/s:1),U=It(P,Dt(D,-L*.485,-L*.65));x(U,Dt(D,L*.58,L*1.53),Dt(D+Ro/2,L,0),0,6,.94,!1),x(It(U,Dt(D,-L*.5,L*.8)),Dt(D,L*1.81,L*.12),Dt(D+Ro/2,L*.91,L*.38),.14,6,.91,!1),!a&&!l&&(x(It(U,Dt(D+1.1,L*.46,.31*L)),Dt(D+.41,L*.88,L*1.12),Dt(D-.46,L*.87,0),.22,6,1,!1),x(It(U,Dt(D-.92,L*.54,L*.63)),Dt(D-1.4,.91*L,.57*L),Dt(D-.27,L*.83,-.3*L),0,6,.95,!1))}for(let F=0;o<3&&F<u.length;F++){let{p:P,sprays:D}=u[F],L=o===2?3:o===1?Math.min(5,D.length):D.length;for(let U=0;U<L;U++){let{forward:$,across:J,bend:N,gain:G,tile:B}=D[U],C=o===2?1.079:o===1?1.037:1;x(P,ge($,C),ge(J,o===2?1.32:C),N,w===2?w+B:w,G,o===0&&U<4)}}let A=h.length/11;if(A>65535)throw new RangeError("Oversized tree mesh");let I=new Float32Array(A*7),z=new Int8Array(I.buffer);for(let F=0;F<A;F++){let P=F*11,D=F*28;for(let L=0;L<3;L++)I[7*F+L]=h[P+L],z[D+12+L]=Math.round(h[P+3+L]*127);z[D+15]=Math.round(h[P+10]*127),I[7*F+4]=h[P+6],I[7*F+5]=h[P+7],z[D+24]=h[P+8],z[D+25]=Math.min(255,Math.round(h[P+9]*192))}return{data:I,indices:new Uint16Array(c)}}var ic=e=>"rgb("+e.map(Math.round).join(",")+")";function d1(e,o){let s=So(o?1729:914),n=e.canvas.width,i=e.createImageData(n,n),a=Float32Array.from({length:256*256},()=>s());function l(p,u,h,c){p*=h,u*=c;let g=Math.floor(p),m=Math.floor(u),y=(x,w)=>a[(x&h-1)+((w&c-1)<<8)];return((1-p+g)*y(g,m)+(p-g)*y(g+1,m))*(1-u+m)+((1-p+g)*y(g,m+1)+(p-g)*y(g+1,m+1))*(u-m)}let f=new Float32Array(n);for(let p=0;p<n;p++){for(let u=0;u<n;u++){let h=u/n,c=p/n,g=h+.044*l(h,c,8,4)+.013*l(h,c,32,16)+.003*l(h,c,128,32),m=c+.013*l(h,c,8,16),y=Math.abs(l(g,m,32,8)-.48),x=l(g,m,64,16),w=.5+.5*Math.tanh((x-.43)*11),A=l(g,m,128,32),I=l(h,m,16,128);f[u]=o?.81+.16*I-.52*Math.max(0,1-y*5)*Math.pow(A,2)-.51*Math.max(0,I-.74)*3.6:.22+.185*l(g,m,8,4)+.315*Math.min(1,y*7)+.167*w+.18*A+.129*(s()-.5)}for(let u=0;u<n;u++){let h=4*(u+p*n);i.data[h]=f[u]*255,i.data[h+1]=l(u/n,p/n,16,32)*255,i.data[h+2]=128+260*(f[(u+1)%n]-f[(u+n-1)%n]),i.data[h+3]=255}}e.putImageData(i,0,0)}function u1(e,o){let s=So(751*o+331),n=o===5,i=o===4,a=Math.PI*2,l=(u,h,c,g,m,y)=>{e.lineWidth=m,e.strokeStyle=y,e.beginPath(),e.moveTo(u,h),e.lineTo(c,g),e.stroke()},f="rgb(87,76,48)";function p(u,h,c,g,m){let y=g*Math.cos(c),x=g*Math.sin(c),w=n?.081:i?.125:.24+s()*.16,A=y*w,I=x*w,z=m*(.59+s()*.64);e.fillStyle=ic([z*(.86+s()*.259),z,z*(.73+s()*.53)]),e.beginPath(),e.moveTo(u,h),e.quadraticCurveTo(u+y*.17-I*1.69,h+x*.17+A*1.69,u+y,h+x),e.quadraticCurveTo(u+y*.4+I*1.39,h+x*.4-A*1.39,u,h),e.fill(),!n&&g>9&&(l(u,h,u+y*.78,h+x*.78,.61,"rgba(248,251,147,.44)"),e.fillStyle="rgba(18,30,19,.21)",e.beginPath(),e.moveTo(u,h),e.lineTo(u+y,h+x),e.quadraticCurveTo(u+y*.4+I*1.39,h+x*.4-A*1.39,u,h),e.fill())}for(let u=0;u<16;u++){let h=u/16,c=128+Math.sin(h*6)*5,g=h*226,m=128+Math.sin((u+1)/16*6)*5,y=(u+1)/16*226;l(c,g,m,y,3.3-2.8*h,f);let w=(u%2===0?1:-1)*(n?.87:1)*Math.min(103,(u===15?13:59+45*s())*Math.sin(.4+h*2.37)),A=Math.min(220-g,n?49:32+35*s()),I=n?17:10;for(let z=0;z<I;z++){let F=z/I,P=c+w*F,D=g+A*F*F*.34+A*.66*F,L=c+w*(F+1/I),U=g+A*(F+1/I)*(.66+.34*(F+1/I));l(P,D,L,U,1.6-F,f);let $=z%2===0?1:-1,J=Math.atan2(U-D,L-P)+$*(.39+.74*s()),N=n?16+10*s():9+11*s(),G=L+Math.cos(J)*N*.7,B=U+Math.sin(J)*N*.7;n||l(L,U,G,B,.93,f);let C=165+s()*38+15*F;for(let O=0;O<(n?3:6);O++){let tt=O*.16,nt=O%2===0?1:-1;p(L+(G-L)*tt,U+(B-U)*tt,J+nt*s()*(n?.55:1.26),N*(.57+.46*s()),C)}}}for(let u=0;u<21;u++)p(125+s()*10,220+s()*8,a*s(),9+s()*9,201)}function p1(e,o){let s=So(193885);function n(h,c,g,m){for(let y=0;y<48;y++){let x=s()*6.283,w=s()**.64*g,A=m*(.61+s()*.643)-Math.sin(x)*w*.86;e.fillStyle=ic([A*.99,A,A*.98]),e.beginPath(),e.ellipse(h+Math.cos(x)*w,c+Math.sin(x)*w,g*(.09+s()*.21),g*(.102+s()*.206),x,0,6.2832),e.fill()}}if(!o){for(let h=0;h<46;h++){let c=h*2.39996,g=82*Math.sqrt(h/46)*(.8+.24*s());n(128+Math.cos(c)*g,128+Math.sin(c)*g,21+s()*12,169+s()*38)}return}let{branch:i,shoots:a,r:l,h:f}=o,p=h=>128+h[0]*96/l,u=h=>(h[2]/f+.03)*220;e.strokeStyle="rgb(129,88,81)";for(let{points:h,radii:c,order:g}of i)if(!(g===1||g>2)){e.beginPath();for(let m of h)e.lineTo(p(m),u(m));e.lineWidth=Math.max(1.6,c[0]*99/l),e.stroke()}for(let{p:h,sprays:c}of a){let g=c[0].forward,m=Math.hypot(...g)*92/l;n(p(h)+g[0]*38/l,u(h)+g[2]*90/f,m*.73,139+58*h[2]/f+s()*26)}}function ac(e,o){let s=o?128:256,n=document.createElement("canvas");n.width=n.height=s;let i=n.getContext("2d",{willReadFrequently:!0}),a=e.createTexture(),l=e.TEXTURE_2D_ARRAY;e.bindTexture(l,a);let f=Object.keys(Fo);e.texStorage3D(l,1+Math.log2(s),e.RGBA8,s,s,f.length+7);for(let p=0;p<f.length+7;p++){i.setTransform(s/256,0,0,s/256,0,0),i.clearRect(0,0,256,256),p<2?d1(i,p===1):p<6?u1(i,p):p1(i,p===6?null:Jo(f[p-7],0));let u=i.getImageData(0,0,s,s).data;for(let h=0;h<u.length;h+=4){let c=u[h+3]/255;u[h]*=c,u[h+1]*=c,u[h+2]*=c}e.texSubImage3D(l,0,0,0,p,s,s,1,e.RGBA,e.UNSIGNED_BYTE,u)}return e.generateMipmap(l),e.texParameteri(l,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(l,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(l,null),a}var ei=64,so=e=>Math.floor(e/ei),fc=(e,o)=>so(e)+so(o)*1024,oi=Object.keys(Fo),Po=13,Ur=oi.length*Ye;function m1(e,o,s){let n=new Map,i=Ks(o,s,e).routes;for(let a of s)for(let[,l,f]of e.gardens[a].ways)i.push({width:l,points:f});for(let{width:a,points:l}of i){let f=a*.5+.21;for(let p=1;p<l.length;p++){let[u,h]=l[p-1],[c,g]=l[p],m=c-u,y=g-h,x={a:u,b:h,dx:m,dy:y,sq:Math.max(.01,m*m+y*y),margin:f*f};for(let w=so(Math.min(u,c)-f);w<=so(Math.max(u,c)+f);w++)for(let A=so(Math.min(h,g)-f);A<=so(Math.max(h,g)+f);A++){let I=w+1024*A;n.has(I)||n.set(I,[]),n.get(I).push(x)}}}return(a,l)=>{let f=n.get(fc(a,l));if(!f)return!1;for(let{a:p,b:u,dx:h,dy:c,sq:g,margin:m}of f){let y=Math.max(0,Math.min(1,((a-p)*h+(l-u)*c)/g));if((a-p-y*h)**2+(l-u-y*c)**2<m)return!0}return!1}}function hc(e,o,s,n,i,a,l){if(o>=2026)return;let f=m1(e.plan,o,s),p=new Map,u=new Set;for(let{key:h,rows:c,form:g}of e.groups){let m=_e.get(h);if(!m)continue;let[y,x,w,A,I]=m,[z,F]=Fo[y],P=oi.indexOf(y);for(let D of c){let L=16*D;if(o<n[L+11]||o>=n[L+15])continue;let U=n[L],$=n[L+1],J=n[L+2],N=!a(D)[6].startsWith("green-");if(i.level(U,$)<=.18||N&&(f(U,$)||!l.free(U,$,0))){u.add(D);continue}let G=Zo(D),B=Zo(D+8712)-.5,C=x*n[L+4],O=g.top*n[L+6],tt=n[L+3]+(G-.5)*.93,nt=P*Ye+Math.floor(G*Ye),W=C/F,it=O/z,at=[U,$,J,D,Math.cos(tt),Math.sin(tt),W,it,w*Math.sqrt(n[L+8])*(1+.31*B),A*Math.sqrt(n[L+9])*(1+.17*B),I*Math.sqrt(n[L+10])*(1-.24*B),B],ot=fc(U,$),lt=p.get(ot);lt||(lt={x:(so(U)+.5)*ei,y:(so($)+.5)*ei,low:J,high:J,rows:[]},p.set(ot,lt)),lt.low=Math.min(lt.low,J-1),lt.high=Math.max(lt.high,J+1.16*O),lt.rows.push({x:U,y:$,z:J+O*.52,radius:Math.hypot(O*.62,C*1.38),scale:(.88+.24*Zo(D+201))*Math.min(1.21,.56+O*.036),batch:nt,data:at})}}return{blocks:Array.from(p.values()),omitted:u}}var ti=[22,50,87,195];function b1(e,o,s){let n=e/(o*(s?.74:1));for(let i=0;i<ti.length;i++){let a=n/ti[i];if(a<=.946)return i;if(a<1.054)return i+(a-.946)/.108}return ti.length}function g1(e,o,s,n,i,a){let l=[],f=0;function p(w,A,I){let z=w*Ur+(w===4?A.batch-A.batch%Ye:A.batch);(l[z]??=[]).push(A.data,I),f++}let[u,h,c]=o.eye,g=a&&c<110;for(let w of e.blocks){let{x:A,y:I,low:z,high:F,rows:P}=w;if(i){let D=1.42*i.span+165;if(Math.abs(A-i.centre[0])>D||Math.abs(I-i.centre[1])>D)continue}else if(!Number.isFinite(s(o,A,I,(z+F)*.5,Math.hypot(65,(F-z)*.5))))continue;for(let D of P){if(!i&&!Number.isFinite(s(o,D.x,D.y,D.z,D.radius)))continue;let L=Math.sqrt((u-D.x)**2+(h-D.y)**2+(c-D.z)**2);if(!i&&g&&L>780)continue;let U=b1(L,D.scale,n);if(i)p(Math.max(i.span>490?4:2,Math.round(U)),D,1);else{let $=Math.floor(U),J=1-(U-$);p($,D,J),J<1&&p($+1,D,-J)}}}let m=new Float32Array(f*Po),y=[],x=0;for(let w=0;w<l.length;w++){if(!l[w])continue;let A=l[w];y.push({index:w,first:x,count:A.length/2});for(let I=0;I<A.length;I+=2){let z=x++*Po;m.set(A[I],z),m[z+Po-1]=A[I+1]}}return{ranges:y,packed:m}}var cc=`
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
}`,lc=`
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
`,y1=`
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
}`,Nr=class{constructor(o,s,n,i){let{header:a,lens:l,air:f,shadowLight:p}=i;this.gl=o,this.compact=n,this.meshes=new Map,this.stems=new Map;try{this.main=new s(o,a+l+cc,a+l+f+p+Eo+lc+y1),this.shadow=new s(o,a+`#define SHADOW
`+l+cc,a+lc+"void main(){surfaceColour();}"),this.sprays=ac(o,n),this.instances=o.createBuffer()}catch(u){throw this.dispose(),u}}mesh(o){if(this.meshes.has(o))return this.meshes.get(o);let s=this.gl,n=o%Ur;this.stems.has(n)||this.stems.set(n,Jo(oi[Math.floor(n/Ye)],n%Ye));let i=this.stems.get(n),{data:a,indices:l}=Br(i,Math.floor(o/Ur)),f=s.createVertexArray(),p=s.createBuffer(),u=s.createBuffer();s.bindVertexArray(f),s.bindBuffer(s.ARRAY_BUFFER,p),s.bufferData(s.ARRAY_BUFFER,a,s.STATIC_DRAW),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,u),s.bufferData(s.ELEMENT_ARRAY_BUFFER,l,s.STATIC_DRAW);for(let c=0;c<8;c++)s.enableVertexAttribArray(c);s.vertexAttribPointer(0,3,s.FLOAT,!1,28,0),s.vertexAttribPointer(1,4,s.BYTE,!0,28,12),s.vertexAttribPointer(2,2,s.FLOAT,!1,28,16),s.vertexAttribPointer(3,2,s.UNSIGNED_BYTE,!1,28,24);for(let c=4;c<8;c++)s.vertexAttribDivisor(c,1);let h={vao:f,points:p,elements:u,count:l.length};return this.meshes.set(o,h),h}draw(o,s,n,i,{shadow:a=!1,picking:l=!1,moving:f=!1,selected:p=0,pixel:u}={}){let h=this.gl,c=a?this.shadow:this.main,g=l?n.trees:g1(o,s,i,this.compact,a?n:null,f);if(!a&&!l&&(n.trees=g,g.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!g?.packed.length)return!1;c.use(s,n.centre,n.span),a||(n.street.bind(c),c.sampler("shade",3,n.shadows.depth),h.uniform1i(c.at("picking"),Number(l)),h.uniform1i(c.at("selected"),p),l&&h.uniform2fv(c.at("pickPixel"),u),h.uniform1f(c.at("clockTime"),g.time)),h.activeTexture(h.TEXTURE10),h.bindTexture(h.TEXTURE_2D_ARRAY,this.sprays),h.uniform1i(c.at("sprays"),10),h.bindBuffer(h.ARRAY_BUFFER,this.instances),h.bufferData(h.ARRAY_BUFFER,g.packed,h.STREAM_DRAW);for(let{index:m,first:y,count:x}of g.ranges){let{vao:w,count:A}=this.mesh(m);h.bindVertexArray(w),h.bindBuffer(h.ARRAY_BUFFER,this.instances);for(let I=0;I<3;I++)h.vertexAttribPointer(4+I,4,h.FLOAT,!1,4*Po,y*Po*4+I*16);h.vertexAttribPointer(7,1,h.FLOAT,!1,4*Po,y*Po*4+48),h.drawElementsInstanced(h.TRIANGLES,A,h.UNSIGNED_SHORT,0,x)}return h.bindVertexArray(null),g.ranges[0].index<Ur&&!!g.time}dispose(){let o=this.gl;for(let{vao:s,points:n,elements:i}of this.meshes.values())o.deleteVertexArray(s),o.deleteBuffer(n),o.deleteBuffer(i);this.meshes.clear(),this.stems.clear(),this.main&&o.deleteProgram(this.main.program),this.shadow&&o.deleteProgram(this.shadow.program),this.sprays&&o.deleteTexture(this.sprays),this.instances&&o.deleteBuffer(this.instances)}};function Or(e,o){let s=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],i=e.length/7;for(let u=0;u<e.length;u+=7)for(let h=0;h<3;h++)s[h]=Math.min(s[h],e[u+h]),n[h]=Math.max(n[h],e[u+h]);let a=n.map((u,h)=>u-s[h]),l=Math.max(...a),f=new Float32Array(e.length+42);f.set(e);for(let u=0;u<e.length;u+=7)for(let h=0;h<3;h++)f[u+h]=(2*f[u+h]-s[h]-n[h])/l;let p=e.length;for(let[u,h]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])f.set([u,h,-a[2]/l-.002,0,0,0,-1],p),p+=7;return{vertices:f,count:i,angle:o}}function dc(e,o){let[s,,n,i,a]=_e.get(e),l=Jo(s,Math.floor(Zo(o)*Ye)),{data:f,indices:p}=Br(l,0),u=new Uint8Array(f.buffer),h=[],c=So(o+4127),g=l.narrow?[.77,.74,.69]:[.362,.299,.238];for(let x of p){if(u[28*x+24]>=2)continue;let w=7*x,A=Math.max(-.025,f[w+2]),I=u[28*x+25]/192;h.push(f[w],f[w+1],A,g[0]*I,g[1]*I,g[2]*I,.02)}let m=l.pine||l.spruce,y=m?6:5;for(let{p:x,sprays:w}of l.shoots)for(let{forward:A,across:I,bend:z,gain:F}of w){let P=(U,$,J=0)=>{let N=x.map((G,B)=>G+A[B]*U+I[B]*$);return N[2]=Math.max(.05,N[2]+J-z*U*U),N},D=(U,$)=>h.push(...U,n*$,i*$,a*$,.015),L=F*(.63+.49*x[2]/l.h+.17*Math.hypot(x[0],x[1])/l.r);D(P(0,-.021),.52),D(P(0,.021),.52),D(P(1,0),.81);for(let U=0;U<2*y;U++){let $=.08+U*.74/(2*y),N=(U%2===0?1:-1)*(m?.56:.78)*(.67+.46*c())*Math.sin(.66+2.42*$),G=m?.071:l.droop?.09:.123,B=$+(m?.074:.116),C=(c()-.53)*.23,O=P($,0),tt=P(B-G,N*.52,C),nt=P(B+G,N*.52,C+.062),W=P(B+.126,N,C+.025),it=L*(.68+.43*c());D(O,it*.8),D(tt,it),D(nt,it*.96),D(tt,it),D(nt,it*.96),D(W,it*1.24)}}return Or(h,24)}var st={matte:0,iron:1,glass:2,blade:3,wood:4},io=10,ni=([e,o,s],[n,i,a])=>[e-n,o-i,s-a],ri=([e,o,s],[n,i,a])=>[o*a-s*i,s*n-e*a,e*i-o*n],si=e=>{let o=Math.hypot(...e)||1;return[e[0]/o,e[1]/o,e[2]/o]};function ut(e,o){return[e[0]*o,e[1]*o,e[2]*o]}var Lt=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(o,s,n,i,a=st.matte,l=i){let f=si(ri(ni(s,o),ni(n,o)));this.vertices.push(...o,...f,...i,a,...s,...f,...i,a,...n,...f,...l,a)}quad(o,s,n,i,a,l){this.triangle(o,s,n,a,l),this.triangle(o,n,i,a,l)}box(o,s,n,i){let a=l=>[o[0]+((l&1)-.5)*s[0],o[1]+((l>>1&1)-.5)*s[1],o[2]+((l>>2&1)-.5)*s[2]];for(let[l,f,p,u]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(a(l),a(f),a(p),a(u),n,i)}tube(o,s,n,i,a,l=st.matte,f=8){let p=si(ni(s,o)),u=si(ri(Math.abs(p[2])>.94?[0,1,0]:[0,0,1],p)),h=ri(p,u),c=(g,m,y)=>{let x=(y+.5)*2*Math.PI/f,w=m*Math.cos(x),A=m*Math.sin(x);return[g[0]+w*u[0]+A*h[0],g[1]+w*u[1]+A*h[1],g[2]+w*u[2]+A*h[2]]};for(let g=0;g<f;g++){let m=c(o,n,g),y=c(o,n,g+1),x=c(s,i,g+1),w=c(s,i,g);n>0&&this.triangle(m,y,x,a,l),i>0&&this.triangle(m,x,w,a,l)}}turn(o,s,n,i=10){for(let a=1;a<n.length;a++){let[l,f]=n[a-1],[p,u,h,c]=n[a];this.tube([o,s,l],[o,s,p],f,u,h,c,i)}}};function Qo([e,o],s){let n=Math.cos(s),i=Math.sin(s);return(a,l)=>[e+a*n-l*i,o+a*i+l*n]}function ao(e,o,s,n){let i=Qo(e,o),a=s/2,l=n/2;return[i(-a,-l),i(a,-l),i(a,l),i(-a,l)]}var Ft={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function ii(e,[o,s,n],i,a,l,f){let p=i/2,u=a/2,h=n+l,c=[o-p,s-u,n],g=[o+p,s-u,n],m=[o+p,s+u,n],y=[o-p,s+u,n],x=Math.max(0,p-u*.81),w=[o-x,s,h],A=[o+x,s,h];e.quad(c,g,A,w,f,st.iron),e.triangle(g,m,A,ut(f,.92),st.iron),e.quad(m,y,w,A,f,st.iron),e.triangle(y,c,w,ut(f,.92),st.iron),e.box([o,s,n-.07],[i,a,.14],f,st.iron),e.box([o,s,h],[x*2+.09,.096,.073],ut(f,1.08),st.iron)}var Vr={key:"house-w1185575013",source:[683.515,-327.275],extent:[4.8,4.42],triangles:84};function uc(e){let o=rt["T16.11"],s=rt["T16.12"],n=Vr.source,i=-.59967,a=new Lt,{stone:l,chalk:f,plaster:p,tin:u,panes:h,wood:c}=Ft;a.box([0,0,-.116],[o,s,1.145],l),a.box([0,0,1.977],[o-.13,s-.13,3.05],ut(p,.93)),a.box([0,0,3.47],[o+.08,s+.08,.22],f);for(let g of[-1,1]){for(let m=-2;m<=2;m++){let y=m*2.15,x=g*s/2;if(g===1&&m===0){a.box([y,x,1.29],[1.56,.19,2.38],f),a.box([y,x+.075,1.25],[1.34,.12,2.22],ut(c,.69),st.wood),a.box([y,x+.162,.066],[1.63,.406,.229],l);continue}a.box([y,x,1.904],[1.17,.169,1.846],f),a.box([y,x+g*.087,1.898],[.961,.033,1.626],h),a.box([y,x+g*.106,1.898],[.044,.051,1.663],p),a.box([y,x+g*.105,2.149],[1.065,.044,.061],p),a.box([y,x+g*.105,1.022],[1.363,.171,.102],f)}for(let m of[-1,0,1]){let y=g*o/2;a.box([y,m*2.395,1.9],[.16,1.16,1.82],f),a.box([y+g*.08,m*2.395,1.9],[.029,.934,1.592],h),a.box([y+g*.107,m*2.395,1.9],[.035,.059,1.62],p)}}return ii(a,[0,0,3.693],o+.69,s+.69,1.757,u),a.box([1.98,.94,5.235],[.664,.68,1.923],l),a.box([1.98,.94,6.143],[.808,.82,.16],p),{...Vr,centre:n,angle:i,floor:Wo(e,n),walls:[ao(n,i,o+.28,s+.28)],data:a.data}}var zo=[687.88291,-17.25411],Io=Math.atan2(10,21),pc=Math.cos(Io),mc=Math.sin(Io),bc=Qo(zo,Io);function v1(e,o){let s=e-zo[0],n=o-zo[1];return[s*pc+n*mc,n*pc-s*mc]}var _t={start:-15.64,end:rt["T26.01"]-15.64,top:rt["T07.07"],edge:rt["T26.02"]/2,clear:rt["T26.04"]/2,opening:rt["T26.05"]/2,rise:rt["T26.06"],thickness:rt["T26.10"],grade:rt["T26.09"]/100},Bn={u:_t.edge+rt["T26.03"]+rt["T25.01"]/2,v:13.77,width:rt["T25.01"],depth:rt["T25.02"],base:_t.top-5.8},x1=_t.top-_t.thickness-rt["T26.08"];function w1(e){return x1-(e+_t.edge)*_t.grade}function M1(e){let o=(e+_t.edge)/(_t.edge*2);return w1(e)+rt["T26.08"]+o*(rt["T26.07"]-rt["T26.08"])}function ai(e,o){return Math.abs(o)>_t.opening?-1/0:M1(e)-_t.rise*(1-Math.sqrt(Math.max(0,1-(o/_t.opening)**2)))}function ci(e,o,s,n,i,a){if(Math.abs(e-zo[0])>29||Math.abs(o-zo[1])>42)return"ground";let[l,f]=v1(e,o),p=Math.abs(l),u=Math.min(f-_t.start,_t.end-f);if(p>=_t.edge+n||u<=-n)return"ground";let h=p+n<=_t.clear;if(u<0)return h?"ground":"wall";if(h&&(a!=="ground"||u<=.56&&Math.abs(s-_t.top)<.16))return"deck";if(a==="deck")return"wall";let c=Math.abs(f)+n,g=ai(Math.max(-_t.edge,l-n),c);return s+i+n*_t.grade+.04<=g?"ground":"wall"}var _o=([e,o],[s,n])=>Math.hypot(s-e,n-o);function tn([e,o],[s,n],i){return[e+(s-e)*i,o+(n-o)*i]}function Gr([e,o],[s,n],i){let a=i/Math.hypot(s-e,n-o);return[(o-n)*a,(s-e)*a]}var Oe=([e,o],[s,n])=>[e+s,o+n];function li(e,o,s){return ao(tn(e,o,.5),Math.atan2(o[1]-e[1],o[0]-e[0]),_o(e,o),s)}var $r=class{mesh=new Lt;walls=[];centre;level;floor;constructor(o,s,n=0){this.level=s,this.centre=o,this.floor=n}point(o,s){return[o[0]-this.centre[0],o[1]-this.centre[1],s-this.floor]}at(o,s=0){return this.point(o,Wo(this.level,o)+s)}cap(o,s,n){let i=o.map(([u,h,c])=>[u,h,c-s]),[a,l,f,p]=o;this.mesh.quad(a,l,f,p,n);for(let u=0;u<4;u++){let h=(u+1)%4;this.mesh.quad(i[u],i[h],o[h],o[u],ut(n,.82))}}rod(o,s,n,i=Ft.iron,a=st.iron){this.mesh.tube(o,s,n,n,i,a,4)}post(o,s,n,i=Ft.iron){let[a,l,f]=this.at(o);this.mesh.box([a,l,f+s*.5-.045],[n,n,s+.09],i,st.iron)}};function Un(e,o){let s=[e[0]];for(let n=1;n<e.length;n++){let i=e[n-1],a=e[n],l=Math.max(1,Math.round(_o(i,a)/o));for(let f=1;f<=l;f++)s.push(tn(i,a,f/l))}return s}function fi(e,o,s,n,i=Ft.iron,a=0,l=.11){let f=Un(o,n),p=ut(i,.9);for(let[u,h]of f.entries()){if(u===0||u===f.length-1){let g=f[u===0?1:u-1],m=ao(h,Math.atan2(g[1]-h[1],g[0]-h[0]),l,l);e.cap(m.map(y=>e.at(y,s+.037)),s+.16,i),e.walls.push(m)}else e.post(h,s+.037,l,i);if(!u)continue;let c=f[u-1];for(let g of[.154,s-.031])e.rod(e.at(c,g),e.at(h,g),.044,p);for(let g=1;g<=a;g++){let m=tn(c,h,g/(a+1)),[y,x,w]=e.at(m),A=.018;for(let[I,z]of[[A,0],[0,A]])e.mesh.quad([y-I,x-z,w+.15],[y+I,x+z,w+.15],[y+I,x+z,w+s-.02],[y-I,x-z,w+s-.02],i,st.iron)}}for(let[u,h]of o.entries())u&&e.walls.push(li(o[u-1],h,l))}var hi=[436.2,.5],Hr=Math.atan2(hi[1]-no[1],hi[0]-no[0])-Math.PI/2,gc=Math.cos(Hr),yc=Math.sin(Hr),Nn=Qo(no,Hr)(0,rt["T28.03"]),le=Qo(Nn,Hr);function T1(e,o){let s=e-Nn[0],n=o-Nn[1];return[s*gc+n*yc,n*gc-s*yc]}var k1=rt["T28.01"],wc=rt["T28.02"]*.5,Ph=T1(...hi)[1],A1=74,zh=le(0,A1),Mc=rt["T28.05"],E1=rt["T28.06"];function vc(e){let o=Mc*.5+.08;return Array.from({length:14},(s,n)=>{let i=n/13*Math.PI/2;return le(e*(o+(wc-o)*Math.sin(i)),12.5*(1-Math.cos(i)))})}function xc(e){return Array.from({length:17},(o,s)=>{let n=s/16*Math.PI*.5;return le(e*wc*Math.cos(n),k1-19*(1-Math.sin(n)))})}var R1=[...vc(1),...xc(1),...xc(-1).toReversed().slice(1),...vc(-1).toReversed()];var S1=[Nn,le(0,-4),le(15,-7),[549.7,-91.6]],F1=[-1,1].map(e=>[le(e*32,-58),le(e*31,-12),le(e*32.1,18),le(e*32.1,134),le(e*32.1,238),le(e*31,267)]);var fo=[620,-370,176,160],[On,Do,Tc,di]=fo,Gt=2.5,P1=Math.SQRT1_2/Gt,Qt=Tc*Gt,re=di*Gt,co=Qt*re,ui=e=>Math.min(1,Math.max(0,e)),en=e=>{let o=ui(e);return o*o*(3-2*o)},Xr=e=>Math.round(255*ui(e));function Lo(e,o){let s=Math.floor((e-On)*Gt),n=Math.floor((o-Do)*Gt);return s<0||n<0||s>=Qt||n>=re?-1:s+n*Qt}function fe(e,o,s,n=!1){let i=1/0,a=!1,l=e[n?e.length-1:0],f=l[0],p=l[1];for(let u=n?0:1;u<e.length;u++){let h=e[u][0],c=e[u][1],g=h-f,m=c-p,y=ui(((o-f)*g+(s-p)*m)/(g*g+m*m||1)),x=o-f-g*y,w=s-p-m*y;i=Math.min(i,x*x+w*w),n&&p>s!=c>s&&o<f+(s-p)*g/m&&(a=!a),f=h,p=c}return Math.sqrt(i)*(n&&!a?-1:1)}function Wr(e,o,s){let n=Tc,i=0,a=di,l=0;for(let[c,g]of e)n=Math.min(n,c-On-o),i=Math.max(i,c-On+o),a=Math.min(a,g-Do-o),l=Math.max(l,g-Do+o);let f=Math.max(0,Math.floor(n*Gt)),p=Math.min(Qt,Math.ceil(i*Gt)),u=Math.max(0,Math.floor(a*Gt)),h=Math.min(re,Math.ceil(l*Gt));for(let c=u;c<h;c++)for(let g=f;g<p;g++)s(g+c*Qt,On+(g+.5)/Gt,Do+(c+.5)/Gt)}function z1(e){let o=new Float32Array(co).fill(10),s=[];for(let n of e){if(n.length<3)continue;let i=di,a=0;for(let[,l]of n)i=Math.min(i,l-Do),a=Math.max(a,l-Do);for(let l=Math.max(0,Math.floor(i*Gt));l<Math.min(re,Math.ceil(a*Gt));l++){s.length=0;let f=Do+(l+.5)/Gt,[p,u]=n[n.length-1];for(let[h,c]of n)u>f!=c>f&&s.push((p+(h-p)*(f-u)/(c-u)-On)*Gt),p=h,u=c;s.sort((h,c)=>h-c);for(let h=1;h<s.length;h+=2){let c=Math.max(0,Math.floor(s[h-1])),g=Math.min(Qt,Math.ceil(s[h]));g>c&&o.fill(0,l*Qt+c,l*Qt+g)}}}for(let n of[1,-1]){let i=n*Qt;for(let a=1;a<re;a++){let l=n===1?a*Qt:co-1-a*Qt;for(let f=0;f<Qt;f++){let p=l+f*n,u=Math.min(o[p],o[p-i]+1/Gt);f>0&&(u=Math.min(u,o[p-n]+1/Gt,o[p-i-n]+Math.SQRT2/Gt)),f+1<Qt&&(u=Math.min(u,o[p-i+n]+Math.SQRT2/Gt)),o[p]=u}}}return o}var lo=1,I1=2;function kc(e,o){let s=new Uint8Array(co*4),n=new Uint8Array(co),i=new Uint8Array(co),a=new Float32Array(co),l=z1(e.walls);Wr(Ln.points,0,(c,g,m)=>{let y=fe(Ln.points,g,m,!0);if(y<=0||(e.level(g,m)??0)<.35)return;let x=4*c;a[c]=.46*Math.sin(g*1.03-m*.69)+.32*Math.sin(m*1.7+g*.72)+.22*Math.cos(g*3.1+m*2.7),s[x+1]=Xr(.28+.047*a[c]),s[x+2]=255,s[x+3]=Math.round(128*en(y/8))});function f(c,g,m){s[c]=Math.round(s[c]+(g-s[c])*m)}function p(c){let{points:g,cover:m}=c;Wr(g,0,(y,x,w)=>{let A=y*4;if(!s[A+3])return;let I=fe(g,x,w,!0),z=en((I+1.23*a[y])/(m==="bank"?6:3));m==="court"?f(A+1,110,z):f(A,Xr((m==="bank"?.94:m==="worn"?.58:.8)+.15*a[y]),z)})}function u({points:c,width:g},m){let y=g*.5;Wr(c,y+1.7,(x,w,A)=>{let I=x*4;if(!s[I+3])return;let z=fe(c,w,A),F=y-z,P=en(.49+F*.71+.345*a[x]);if(m==="verge"){f(I,204,P);return}F>=-P1&&(i[x]=lo),f(I,0,Math.max(P,en(.68+F*1.6)));let D=(m==="sand"?228:m==="foot"?189:158)+a[x]*13;f(I+1,D,P),m==="cart"&&(s[I+2]=Xr(z/2.5))})}for(let c of[...Hs].sort((g,m)=>g.priority-m.priority)){if(c===Ln)continue;let{cover:g}=c;g==="cart"||g==="foot"||g==="sand"?u(c,g):p(c)}for(let c of e.verge)u(c,"verge");for(let c of e.ways)u(c,"sand");function h([c,g,m],y){let x=y?3.5+m:1.05+m;Wr([[c,g]],x,(w,A,I)=>{let z=Math.hypot(c-A,g-I)-m,F=w*4;if(!(z>x||!s[F+3])){if(y){let P=en(1-z/3.5);n[w]=Math.max(n[w],Xr(P)),s[F]=Math.round(s[F]*(1-P*.68)),s[F+1]=Math.round(s[F+1]*(1-P*.67)),z<.62&&(i[w]|=I1)}else z<.28&&(i[w]|=lo);l[w]=Math.min(l[w],Math.max(0,z)*(y?.83:1.86))}})}for(let c=0;c<co;c++)l[c]<.51&&(i[c]=lo);for(let c of e.stems)h(c,!0);for(let c of o)h(c,!1);for(let c=0;c<co;c++){let g=c*4;if(!s[g+3]){i[c]=lo;continue}let m=l[c];m<2.1&&(s[g]=Math.round(s[g]*en(m/.93)),s[g+3]===128&&(s[g+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:s,shelter:n,blocked:i}}var Yr={"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var Ac={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var Ec=e=>e.map(([o,s])=>[o,s]),qo=e=>Ec(Yr[e]),Vn=[816.07,-323.04],L1=[869.8,-402.6],$n=[[Vn,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],L1]],Kr=e=>Ec(Ac[e]),Rc=Kr("R04"),Sc=Kr("R06"),q1=Kr("R03"),Oh=Kr("R01");function Fc(e,o){return o<-300&&o>-432&&e>680&&fe(q1,e,o)<1.9||e>671&&e<907&&o<-24&&o>-442&&(fe(Rc,e,o)<rt["T08.03"]/2+.53||e>795&&o<-301&&$n.some(s=>fe(s,e,o)<(rt["T09.03"]+rt["T09.05"])/2))?!0:e>545&&e<813&&o<11&&o>-107&&fe(Sc,e,o)<(e<721?4.7:1.75)}var Jr=qo("Z03-B1"),pi=.14,j1=rt["T08.04"],[Gn,Hn]=Jr.slice(7,9),Zr=(j1+pi)*.5/_o(Gn,Hn),Pc=[Oe(Vn,[(Gn[0]-Hn[0])*Zr,(Gn[1]-Hn[1])*Zr]),Oe(Vn,[(Hn[0]-Gn[0])*Zr,(Hn[1]-Gn[1])*Zr])],C1=qo("Z03-O1"),Qr=C1.map(e=>Oe(e,[5.33,-11.65]));function B1(e){let[o,s]=Qr,n=rt["T08.01"],i=rt["T08.02"],l=_o(o,s)/6-i,f=Un(Qr,i+l),p=ut(Ft.plaster,.94);for(let[u,h]of f.entries()){if(u%3===0){let[m,y,x]=e.at(h);e.mesh.box([m,y,x+.414],[l*2.7,l*2.95,n+.153],p),e.mesh.box([m,y,x+n+.033],[.422,.422,.116],Ft.stone),e.mesh.box([m,y,x+n+.115],[.329,.329,.054],p)}else e.post(h,n+.016,l);if(!u)continue;let c=f[u-1],g=.124;for(let m of[g,n-.053])e.rod(e.at(c,m),e.at(h,m),.052);for(let m=0;m<5;m++){let y=tn(c,h,(m+.5)/5),x=w=>{let A=w*Math.PI/6,I=.192*Math.cos(A)/_o(c,h);return e.at(Oe(y,[I*(h[0]-c[0]),I*(h[1]-c[1])]),n*.523+.212*Math.sin(A))};for(let w=0;w<12;w++)e.rod(x(w),x(w+1),.023);e.rod(e.at(y,g),e.at(y,n*.523-.21),.029),e.rod(e.at(y,n*.523+.21),e.at(y,n-.051),.029)}}e.walls.push(li(o,s,.282))}function U1(e,o){let s=rt["T05.01"],n=[.689,.579,.443],i=Un(o,.544),a=i.map((l,f)=>{let p=i[Math.max(0,f-1)],u=i[Math.min(i.length-1,f+1)],h=f?Gr(p,l,1):Gr(l,u,1),c=f===i.length-1?h:Gr(l,u,1),[g,m]=Oe(h,c),y=s*.5/(g*h[0]+m*h[1]);return[Oe(l,[-g*y,-m*y]),Oe(l,[g*y,m*y])]});for(let l=1;l<i.length;l++){let[f,p]=a[l-1],[u,h]=a[l],c=l%6===0||o.length>2&&l<6?.021:.063;e.cap([e.at(f,.022),e.at(u,c),e.at(h,c),e.at(p,.022)],.134,ut(n,1+.046*Math.sin(l*19))),c>.05&&e.rod(e.at(u,.058),e.at(h,.058),.033,ut(Ft.wood,1.05),st.wood);for(let[g,m]of[[f,u],[p,h]])e.rod(e.at(g,.063),e.at(m,.063),.076,Ft.plaster,st.wood)}}function N1(e){let o=qo("Z02-S2"),s=$n[1].at(-1),n=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...o.slice(1).map((a,l)=>[o[l],a]),[[875,-387],[873,-399]]];for(let a of n){let l=Un(a,1.37);for(let[f,p]of l.entries()){if(f%11>=7||_o(p,s)<2.9)continue;let u=Oe(p,[2+Math.sin(f*7)*.78,Math.cos(f*3)*.65]),h=e.at(u,-.184),c=[h[0]+Math.cos(f)*.092,h[1]-.12,h[2]+.281+Math.sin(f*11)*.065],g=ut(Ft.stone,.68+.23*Math.cos(f*7));e.mesh.tube(h,c,.87,.41,g,st.matte,6),e.mesh.tube(c,[c[0]+.12,c[1]-.09,c[2]+.087],.41,0,g,st.matte,6)}}let i=rt["T09.04"];for(let[a,l]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let f=-4;f<=4;f++){let p=Oe(l,[Math.cos(a*11+f)*.654,f*.61]),u=e.at(p,-.094),h=[u[0]-.064,u[1]+.137,u[2]+i*(.84+.25*Math.cos(a*8+f))],c=[.275+.052*Math.sin(a+f),.364+.068*Math.cos(f),.143];e.mesh.tube(u,h,.51,.339,c,st.matte,5),e.mesh.tube(h,[h[0]+.17,h[1],h[2]+.18],.339,0,ut(c,1.19),st.matte,5)}}function zc(e){let o=[790,-235],s=new $r(o,e);B1(s);let n=rt["T08.01"],i=tn(Qr[1],Jr[1],.12);for(let l of[.154,n-.031])s.rod(s.at(Qr[1],l),s.at(i,l),.047);fi(s,[i,...Jr.slice(1,8),Pc[0]],n,2.38,Ft.iron,8,pi),fi(s,[Pc[1],...Jr.slice(8)],n,2.38,Ft.iron,8,pi);for(let l of $n)U1(s,l);let a=ao($n[1].at(-1),0,rt["T05.05"],rt["T05.05"]);return s.cap(a.map(l=>s.at(l,.031)),.106,[.644,.563,.431]),N1(s),{key:"volga-rail",source:o,triangles:60364,extent:[108,196],angle:0,centre:o,floor:0,walls:s.walls,data:s.mesh.data}}var ye=[.725,.646,.516],on=[.647,.565,.454],he=[.847,.783,.672],Ic=[.673,.417,.294],_c=[.275,.326,.298];function O1(e){let{edge:o,top:s,opening:n}=_t,i=36;function a(f,p,u=0,h=0){let c=Math.PI*(p/i-.5),g=Math.sin(c)*n;return[f*(o+h),g+u*Math.sin(c),ai(f*o,g)-s+u*Math.cos(c)]}let l=f=>[f[0],f[1],-.36];for(let f=1;f<=i;f++){let p=ut(ye,.876+.09*Math.sin(f*37));e.quad(a(1,f-1),a(-1,f-1),a(-1,f),a(1,f),p);for(let u of[-1,1]){let h=a(u,f-1),c=a(u,f);e.quad(h,c,l(c),l(h),on);let g=a(u,f-1,0,.126),m=a(u,f,0,.126),y=a(u,f-1,.57,.126),x=a(u,f,.57,.126);e.quad(g,m,x,y,ut(he,.92+.076*Math.sin(f*3.47))),e.quad(h,c,m,g,ye),e.quad(y,x,a(u,f,.57),a(u,f-1,.57),on)}}}function V1(e,o){let{edge:s,clear:n,start:i,end:a}=_t,l=s-n,f=o*(s+n)*.5,p=a-i,u=(i+a)/2;e.box([f,u,.096],[l*.939,p,.204],ye);for(let h of[.323,.931,1.05])e.box([f,u,h],[.086,p,.072],Ft.iron,st.iron);for(let h=0;h<=16;h++){let c=i+.29+(p-.58)*h/16;if(h%4===0?(e.box([f,c,.552],[l*.89,.48,1.113],he),e.box([f,c,1.13],[l,.569,.105],ye),e.box([f,c,1.204],[l*.8,.486,.072],he)):e.box([f,c,.656],[.121,.121,.986],Ft.iron,st.iron),h!==16)for(let g=1;g<=10;g++){let m=c+g*(p-.58)/176;e.box([f,m,.619],[.039,.039,.693],Ft.iron,st.iron)}}}function Dc(){let e=new Lt,{edge:o,start:s,end:n,opening:i}=_t;e.box([0,(s+n)/2,-.216],[2*o,n-s,.44],ye),e.box([0,(s+n)/2,-.497],[2*o+.332,n-s,.176],he);for(let a of[-1,1]){let l=a>0?n:s,f=Math.abs(l)-i,p=(l+a*i)/2;e.box([0,p,-6.2],[2*o,f,11.413],on);for(let u of[-1,1]){let h=u*(o+.084);e.box([h,p,-1.03],[.265,f,.39],ye),e.box([h,p,-.745],[.36,f,.213],he);for(let c=0;c<20;c++){let g=-1.426-c*.449;e.box([u*(o+.016),p,g],[.14,f-.025,.435],ut(ye,.94+.051*Math.sin(c*23+a)))}e.box([h,a*(i+.276),-8.67],[.29,.552,4.09],he),e.box([h,a*(i+.483),-6.64],[.46,.96,.287],ye)}V1(e,a)}return O1(e),{key:"volga-stone",source:[663.8,19.1],extent:[20.55,26.9],triangles:2512,centre:zo,angle:Io,floor:_t.top,walls:[],data:e.data}}function $1(e,o,s){let n=rt["T25.05"];for(let i of[-1,1]){e.box([o+i*.437,0,s+n*.404],[.095,.978,n*.81],Ft.chalk,st.wood);for(let a=0;a<5;a++){let l=s+.157+a*.326;e.tube([o+i*.49,-.466,l+.107],[o+i*.49,.466,l-.11],.069,.069,Ft.iron,st.wood,5)}e.triangle([o-.497,i*.49,s+n*.804],[o+.497,i*.49,s+n*.804],[o,i*.49,s+n-.042],Ft.chalk,st.wood),e.quad([o,-.584,s+n],[o,.584,s+n],[o+i*.595,.584,s+n*.799],[o+i*.595,-.584,s+n*.799],_c,st.iron)}e.box([o,.466,s+n*.405],[.911,.07,n*.805],Ft.wood,st.wood),e.box([o,.418,s+.733],[.671,.05,1.388],ut(Ft.wood,.32),st.wood)}function G1(e,o){let s=rt["T26.03"],n=rt["T25.06"],i=_t.top-Bn.base,a=-o-s/2;e.box([a,0,i-.179],[s+.061,n,.356],ut(Ft.wood,.82),st.wood);for(let l of[-1,1]){e.box([a,l*n*.478,i+.795],[s,.069,.11],Ft.iron,st.iron),e.tube([-o,-l*n*.358,i-3.61],[-o-s*.79,-l*n*.358,i-.19],.127,.127,Ft.wood,st.wood);for(let f=0;f<7;f++)e.box([-o-f*s/6,l*n*.478,i+.39],[.071,.071,.891],Ft.iron,st.iron)}$1(e,a-.725,i)}function H1(e,o,s){let i=_t.top-Bn.base+2.69;e.box([o,0,i-1.355],[.22,2*1.77,2.77],Ic);for(let a=1;a<=20;a++){let l=(f,p,u)=>[u,Math.cos(f*Math.PI/20)*p,i+Math.sin(f*Math.PI/20)*p];e.triangle([o+.121,0,i],l(a,1.77,o+.121),l(a-1,1.77,o+.121),Ic),e.quad(l(a-1,1.77,o+.21),l(a,1.77,o+.21),l(a,1.77+.383,o+.21),l(a-1,1.77+.383,o+.21),ut(he,a%2?.92:1))}for(let a of[-1,1])e.box([o,a*(1.77+.196),i-1.406],[.419,.387,2.842],he);for(let a=1;a<23;a++){let l=a*.186-2.706,f=l<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-l*l));f>0&&e.box([o+.136,0,i+l],[.033,f*2,.011],on)}e.box([-o,0,i-1.27],[.319,1.639,2.656],ut(Ft.wood,.58),st.wood);for(let a of[i-.37,i-2.13])e.box([-o-.177,0,a],[.09,1.64,.073],Ft.iron,st.iron);for(let a of[-1,1])e.box([-o-.08,a*.899,i-1.27],[.31,.182,2.793],ye);e.box([-o,0,i+.147],[.531,2.239,.21],he);for(let a of[-1,1])for(let l of[-.57,0,.57])e.box([l*o,a*s,2.76],[.71,.196,1.014],on),e.box([l*o,a*(s+.107),2.556],[.353,.04,.647],Ft.iron)}function Lc(){let{width:e,depth:o,u:s,v:n}=Bn,i=bc(s,n),a=new Lt,f=(Math.min(e,o)+.84)*.5*Math.tan(rt["T25.03"]*Math.PI/180),p=rt["T25.04"]-f,u=e*.5,h=o*.5;a.box([0,0,(p-1.55)/2],[e,o,p+1.55],ut(he,.938)),a.box([0,0,-.094],[e+.491,o+.491,2.29],ye);for(let[c,g,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[p-.52,.425,.416],[p-.178,.289,.714]])a.box([0,0,c],[e+m,o+m,g],c>4?he:ye);for(let c of[-1,1]){for(let g of[-1,1]){a.box([c*(u-.461),g*(h-.461),p*.48],[1.227,1.227,p*.96],ye);for(let m of[1.328,5.48,10.5,p-.691])a.box([c*(u-.461),g*(h-.461),m],[1.391,1.391,.304],he)}for(let g of[7.705,12.676])for(let m of[-1,0,1]){let y=g>11?1.179:1.689;for(let x of[0,1]){if(!x&&m===0&&g<10)continue;let w=c*(x?h:u),A=(I,z,F,P,D)=>{let L=x?[m*4.06,w+c*I,g+P]:[w+c*I,m*4.06,g+P];a.box(L,x?[F,z,y]:[z,F,y],D)};A(.016,.16,1.19,0,on),A(.102,.039,.897,0,ut(Ft.panes,.716));for(let I of[-.272,0,.272])a.box(x?[m*4.06+I,w+c*.142,g]:[w+c*.142,m*4.06+I,g],[.045,.045,y+.023],Ft.iron,st.iron);a.box(x?[m*4.06,w,g-y*.5]:[w,m*4.06,g-y*.5],x?[1.38,.331,.15]:[.331,1.38,.15],he)}}}return H1(a,u,h),G1(a,u),ii(a,[0,0,p],e+.84,o+.84,f,_c),{key:"volga",source:[698,2.8],extent:[13.88,13.46],triangles:2716,centre:i,angle:Io,floor:Bn.base,walls:[ao(i,Io,e+.52,o+.52)],data:a.data}}var Xn=new Map([[Vr.key,uc],["volga-stone",Dc],["volga",Lc],["volga-rail",zc]]);var mi=[1911,1962,2026],X1=mi[0];var W1=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],qc=["cover","reflection","landlight","walls"],Y1=e=>qc.some(o=>o===e),K1=[...W1.filter(e=>!Y1(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Z1=["mesh.bin.gz","scene.json",...qc.map(e=>`${e}.webp`)],J1=["placements.json.gz","survey.json"];function jc(e,o){return e===X1?o:`${e}-${o}`}var Q1=[...K1,...mi.flatMap(e=>Z1.map(o=>jc(e,o)))],id=[...Q1,...mi.flatMap(e=>J1.map(o=>jc(e,o)))];function Ve(e,o){if(!e)throw new Error(`Повреждены данные участка (${o}).`)}function tf(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function ef(e,o=1,s=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=o&&e<=s}function of(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function ts(e,o){return Array.isArray(e)&&e.length===o&&e.every(of)}function Cc(e){if(!tf(e)||!ef(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&ts(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let n of e.opaque)if(!ts(n,6)||n[4]>=n[5]||Math.hypot(n[0]-n[2],n[1]-n[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let o=0,s=e.points;for(let n=0;n<s.length;n++){let i=s[n],a=s[(n+1)%s.length];if(!ts(i,2)||!ts(a,2)||i[0]===a[0]&&i[1]===a[1])return!1;o+=i[0]*a[1]-a[0]*i[1]}return o>1e-5}var Bc={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},cd=Object.keys(Bc),qt=class extends Error{code;phase;meta;constructor(o,s,n={},i=Bc[o]){super(i),this.code=o,this.phase=s,this.meta=n}};function ho(e,o,s,n={}){return e instanceof qt?(e.meta={...n,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new qt("TIMEOUT",s,n):new qt(o,s,n)}function es(e,o,s){let n=e.status,i={asset:o,status:n,expectedVersion:s.slice(0,16)};if(n!==200)throw new qt(n===410?"HTTP_410":n===404?"HTTP_404":"HTTP_OTHER","fetch",i);if(!e.body)throw new qt("FETCH","fetch",i);if(e.headers.get("content-type")?.includes("text/html"))throw new qt("MIME","fetch",i);if(/\.(gz|bin)$/.test(o)&&e.headers.has("content-encoding"))throw new qt("GZIP_STREAM","unpack",i);return e.body}function Uc(e){let o=s=>{throw new qt(s,"capabilities")};globalThis.isSecureContext||o("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||o("CRYPTO"),globalThis.DecompressionStream||o("GZIP_API"),globalThis.createImageBitmap||o("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&o("STREAM_API"),e&&!AbortSignal.any&&o("ABORT_ANY")}function Nc(e){let o=document.getElementById("launch-help"),s=o?.dataset.build??null,n=document.querySelectorAll("a[data-check]"),i=performance.now(),a=!1,l=null,f=null,p=!1;if(document.documentElement.dataset.client="started",o){delete o.dataset.problem;let h=o.querySelector("button");h&&(h.hidden=!0);let c=o.querySelector("span");c&&(c.textContent="Долго загружается?")}function u(h,c){let g=c?.meta,m={route:e,build:s,phase:h,code:c?.code??null,asset:g?.asset??null,expectedVersion:g?.expectedVersion??null,status:g?.status??null,elapsedMs:Math.round(performance.now()-i),bytes:g?.bytes??null,year:l,restored:f,firstFrame:a};for(let y of n)y.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return u("script"),{begin(h){i=performance.now(),a=!1,l=h??null,f=null,o&&(o.hidden=!1),u("capabilities")},stage(h){u(h)},scene(h,c=!1){l=h,f=c,u("fetch")},ready(h){a&&l===h&&!p||(p=!1,a=!0,l=h,o&&(o.hidden=!0),u("ready"))},fail(h,c){p=!0,c!==void 0&&(l=c),u(h.phase,h);let g=h.meta.asset;return h.message+" ["+h.code+(g?" · "+g:"")+"]"}}}var nf=new TextDecoder("utf-8",{fatal:!0});function Oc(e){try{return JSON.parse(nf.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function Vc(e,o,s){let n={asset:s,expectedVersion:o.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==o.bytes)throw new qt("SIZE","integrity",n);let i=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new qt("CRYPTO","integrity",n)})):httpHash(new Uint8Array(e));if(Array.from(i,l=>l.toString(16).padStart(2,"0")).join("")!==o.sha256)throw new qt("HASH","integrity",n);return e}async function bi(e,o){let s=new Uint8Array(o),n=e.getReader(),i=0;try{for(;;){let a=await n.read();if(a.done)break;if(i+a.value.byteLength>o)throw await n.cancel(),new qt("SIZE","integrity",{bytes:i+a.value.byteLength});s.set(a.value,i),i+=a.value.byteLength}}finally{n.releaseLock()}return i===o?s.buffer:s.slice(0,i).buffer}async function $c(e,o){return bi(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),o)}var gi=[245,-474,710,684],Wn=2,[rf,sf,af,Gc]=gi,jo=af*Wn,Yn=Gc*Wn+re,Kn=4*jo*(Yn-re),Hc=(e,o)=>{let s=Math.floor((e-rf)*Wn),n=Math.floor((o-sf)*Wn);return s<0||s>=jo||n<0||n>=Wn*Gc?-1:s+n*jo},vd=[[729,-252],[740,-249],[756,-256],Ht(50,19),Ht(50,4),[790,-269],[797.2,-270]],xd=qo("Z06-R3"),cf=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],wd=[[Ht(36,-14),[794.8,-298.9],[802,-300.5]],[Ht(21,-14),[790,-313.4],[798,-320]],[Ht(0,-14),[780,-331.24],[790,-340]],[cf[2],[793,-396],[811.8,-409]]],lf=[...qo("Z04-R2")];lf[0]=[459.3,-291.1];var nn={west:-490,south:-1400,pitch:3.5,width:637,height:681};var kd=rt["T02.01"],Zn=nn.width*nn.height;function Xc(e){if(e.byteLength!==Zn*2)throw new Error("Изменилась сетка рельефа Стрелки.");let o=new DataView(e),s=new Float32Array(Zn),n=0;for(let i=0;i<s.length;i++)n=(i%nn.width?n:0)+o.getInt16(i*2,!0)<<16>>16,s[i]=n*.001;return s}function Wc(e,o,s){let{west:n,south:i,pitch:a,width:l,height:f}=nn,p=(o-n)/a,u=(s-i)/a,h=Math.floor(p),c=Math.floor(u);if(!(h>=0&&c>=0&&h<l-1&&c<f-1))return null;let g=h+c*l,m=p-h,y=u-c;return(1-Math.max(m,y))*e[g]+Math.min(m,y)*e[g+l+1]+Math.abs(m-y)*e[g+(m>y?1:l)]}var Ad=[{id:"K1",origin:[846,-543],azimuth:75,width:rt["T03.01"],rise:rt["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:rt["T03.02"],rise:rt["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:rt["T03.03"],rise:rt["T03.08"]}],Ed=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:rt["T07.01"],apron:rt["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:rt["T07.02"],apron:rt["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:rt["T07.03"],apron:rt["T07.06"]}];function ff(e){let o=Zn*2;Ve(e.byteLength>o+Kn,"покрытия Стрелки");let s=new Uint8Array(e,o,Kn),n=Oc(e.slice(o+Kn));Ve(n&&typeof n=="object"&&"version"in n&&n.version===3&&"members"in n&&"retired"in n&&"barriers"in n,"план Стрелки");let i=new Map;Ve(n.members&&typeof n.members=="object"&&!Array.isArray(n.members),"ключи Стрелки");let a=new Set,l=h=>{Ve(Array.isArray(h)&&h.length===3&&h.every(Number.isSafeInteger),"интервал Стрелки");let[c,g,m]=h;return Ve(c>0&&c<1e5&&!a.has(c)&&g>=0&&m>g&&m<=16777216&&g%3===0&&m%3===0,"привязка Стрелки"),a.add(c),[c,g,m]};for(let[h,c]of Object.entries(n.members))Ve(/^[a-z][a-z0-9-]{0,85}$/.test(h),"ключ Стрелки"),i.set(h,l(c));Ve(Array.isArray(n.retired),"замены Стрелки");let f=n.retired.map(l),p=0;for(let[,h,c]of[...i.values(),...f].sort((g,m)=>g[1]-m[1]))Ve(h>=p,"пересечение интервалов Стрелки"),p=c;let{barriers:u}=n;return Ve(Array.isArray(u)&&u.length<8192&&u.every(Cc),"границы Стрелки"),{values:Xc(e.slice(0,o)),paving:s,members:i,retired:f,barriers:u}}var os="district.bin.gz";async function Yc(e){let s=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!s||Number(s[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let n={sha256:s[1],bytes:Number(s[2])},i={asset:os,expectedVersion:n.sha256.slice(0,16)},a;try{let f=await fetch("/yaroslavl-walk/"+os+"?v="+i.expectedVersion,{credentials:"omit",redirect:"error",signal:e});a=await bi(es(f,os,n.sha256),n.bytes)}catch(f){throw e.aborted&&e.reason?.name==="TimeoutError"?new qt("TIMEOUT","fetch",i):(e.throwIfAborted(),ho(f,"FETCH","fetch",i))}let l=await Vc(a,n,os);e.throwIfAborted();try{let f=await $c(l,Zn*2+Kn+1048576);return ff(f)}catch(f){throw ho(f,"GZIP_STREAM","unpack",i)}}var hf=Yr["Z04-20"].map(([e,o])=>[e,o]),Kc=(e,o)=>e>448&&e<810&&o<-470&&o>-947&&fe(hf,e,o,!0)>-18;function df(e,o){return e>=380&&e<=1650&&o>=-1120&&o<=275}function Zc(e,o,s,n){return n?df(o,s):Kc(o,s)?!0:e==="garden-bench"&&o>710&&s<-116&&s>-420}function Jc(e,o,s){return s<=.18||Fc(e,o)||Kc(e,o)||e>684&&e<1060&&o<-497&&o>-960||e>706&&e-o*.38>794&&e<1010&&o>-510&&s<1.6}var uf=rt["T03.05"],pf=rt["T03.04"]*.01,Qc=`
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
  float width=mix(max(.04,slope)*${rt["T36.01"].toFixed(2)},${(uf*pf).toFixed(4)},spit);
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
`;var rs=[628,-492,316,440],uo=2,t0=e=>Math.max(0,Math.min(1,e));function yi([e,o,s,n]){let i=document.createElement("canvas");i.width=s*uo,i.height=n*uo;let a=i.getContext("2d",{willReadFrequently:!0});return a.setTransform(uo,0,0,uo,-e*uo,-o*uo),a.lineJoin=a.lineCap="round",a}function e0(e,o,s){let n=yi(s);return n.drawImage(e,...o.origin,...o.grid.map(i=>(i-1)*o.cell)),n.getImageData(0,0,n.canvas.width,n.canvas.height).data}function o0(e,o,s,n,i,a,l){let[f,p,u,h]=a,c=yi(a),g=yi(a),{plan:m,forms:y,meta:x}=e,w=o.positions;function A(N){c.beginPath();for(let[G,B]of N)c.lineTo(G,B)}let I={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let N of o.gardens)for(let[G,B]of m.gardens[N].plots)A(B),c.fillStyle=I[G]?`rgb(${I[G]},0,0)`:"blue",c.fill();for(let N of o.gardens)for(let[,G,B]of m.gardens[N].ways)A(B),c.globalCompositeOperation="destination-over",c.strokeStyle="lime",c.lineWidth=G+2.6,c.stroke(),c.globalCompositeOperation="source-over",c.strokeStyle="blue",c.lineWidth=G+.5,c.stroke();let z=new Map;for(let N=1;N<=x.count;N++){let G=N*16;if(s<w[G+11]||s>=w[G+15])continue;let B=w[G],C=w[G+1],O=n(N),tt=O[0],nt=y.get(tt);if(!nt||O[6]==="navigation"||tt==="reed")continue;let W=nt.radius*Math.max(w[G+4],w[G+5])+6;if(B+W<f||B-W>f+u||C+W<p||C-W>p+h)continue;if(["tree","garden","grove","avenue"].includes(O[6])||["garden-lime","orchard-apple","garden-spruce"].includes(tt)){let yt=Math.max(.35,w[G+4]*.24);g.fillStyle="rgba(0,255,0,.62)",g.beginPath(),g.arc(B,C,3+yt,0,7),g.fill(),c.fillStyle="blue",c.beginPath(),c.arc(B,C,yt,0,7),c.fill();continue}if(!z.has(tt)){let yt=1/0,Pt=1/0,Et=-1/0,Xt=-1/0,pt=nt.data;for(let Wt=0;Wt<pt.length;Wt+=4)yt=Math.min(yt,pt[Wt]),Pt=Math.min(Pt,pt[Wt+1]),Et=Math.max(Et,pt[Wt]),Xt=Math.max(Xt,pt[Wt+1]);z.set(tt,[yt,Pt,Et-yt,Xt-Pt])}let[it,at,ot,lt]=z.get(tt);if(ot*w[G+4]>80||lt*w[G+5]>80){c.save(),c.translate(B,C),c.rotate(w[G+3]),c.fillStyle=c.strokeStyle="blue",c.lineWidth=.6;let yt=nt.data;for(let Pt=0;Pt<yt.length;Pt+=12){c.beginPath();for(let Et=Pt;Et<Pt+12;Et+=4)c.lineTo(yt[Et]*w[G+4],yt[Et+1]*w[G+5]);c.closePath(),c.fill(),c.stroke()}c.restore();continue}let mt=(yt,Pt,Et)=>{yt.save(),yt.translate(B,C),yt.rotate(w[G+3]),yt.fillStyle=Et,yt.fillRect(it*w[G+4]-Pt,at*w[G+5]-Pt,ot*w[G+4]+2*Pt,lt*w[G+5]+2*Pt),yt.restore()};c.globalCompositeOperation="destination-over",mt(c,1.1,"lime"),c.globalCompositeOperation="source-over",mt(c,.28,"blue");let gt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[tt];gt&&mt(g,5,`rgb(${gt},0,0)`)}let F=c.canvas.width,P=c.canvas.height,D=c.getImageData(0,0,F,P).data,L=g.getImageData(0,0,F,P).data,[U,$]=o.covers.map(N=>i.get(N)),J=N=>U[N]+($[N]-U[N])*o.blend;return(N,G)=>{let B=Math.floor((N-f)*uo),C=Math.floor((G-p)*uo);if(B<0||B>=F||C<0||C>=P)return;let O=4*(B+C*F);if(D[O+2])return;let tt=l?.(N,G);if(tt==="sealed")return;let nt=o.surface.level(N,G);if(nt<.28)return;let W=t0(1-nt/3),it=L[O+1]/255,at=L[O]/255,ot=tt==="yard"?I.yard:D[O],lt=D[O+1]/255,mt=J(O+1)-J(O);if(!ot&&(mt<4||J(O)>145))return;let gt=.5+.24*Math.sin(.63*N+.26*G+Math.sin(G))+.17*Math.sin(1.43*G-.76*N)+.09*Math.cos(3*N+G),Pt=at?"waste":ot===120?"lawn":ot===40||ot===80?"garden":ot||lt?"yard":W>.1?"bank":"meadow",[Et,Xt,pt]=mf[Pt],Wt=pt*(.18+.82*gt)*(1-.55*it)*(1-.77*lt)*(1-.94*at)*(ot?1:t0(mt/14));return{type:Pt,density:Wt,wet:W,wear:lt,shade:it,disturbed:at,low:Et,high:Xt,patch:gt}}}var mf={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function n0(e,o,s){let n=Math.imul(e,73856093)^Math.imul(o,19349663)^Math.imul(s,83492791);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function vi({grid:e,origin:o,cell:s},n,i,a){let l=(i-o[0])/s,f=(a-o[1])/s,p=Math.floor(l)+e[0]*Math.floor(f),u=l%1,h=f%1,c=g=>Math.max(0,n[p+g]);return c(0)*(1-Math.max(u,h))+c(e[0]+1)*Math.min(u,h)+c(u>h?1:e[0])*Math.abs(u-h)}var bf=`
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
}`,gf=`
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
}`;function yf(){let e=document.createElement("canvas");e.width=e.height=64;let o=e.getContext("2d");for(let s=0;s<11;s++){let n=4+s*5.5,i=n0(s,1,7)*29;o.beginPath(),o.moveTo(20+s*2,64),o.quadraticCurveTo(n,30,n,i),o.quadraticCurveTo(n+3,30,26+s*2,64),o.fill()}return e}var se=8;function vf(e,o){let s=1/0,n=1/0,i=-1/0,a=-1/0;for(let l=0;l<o*8;l+=8)s=Math.min(s,e[l]),i=Math.max(i,e[l]),n=Math.min(n,e[l+1]),a=Math.max(a,e[l+1]);return[s,n,i,a]}function xf([e,o,s,n],i,a,l){let f=Math.max(0,e-i,i-s),p=Math.max(0,o-a,a-n);return f*f+p*p<=(l+.01)**2}var ns=class{tiles=new Map;constructor(o,s,n,i,a,l){this.gl=o,this.program=s,this.habitat=i,this.meta=a,this.surface=l,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=n(o,yf())}tile(o,s){let n=o+","+s;if(this.tiles.has(n))return this.tiles.get(n);let i=this.gl,a=[],l=0,f=this.mobile?8:18;for(let g=0;g<f;g++){for(let m=0;m<se*se;m++){let y=o*se+m%se,x=s*se+Math.floor(m/se),w=$=>n0(y,x,g*7+$),A=y+w(1),I=x+w(2),z=this.habitat(A,I);if(!z||w(3)>=z.density)continue;let F=vi(this.meta,this.surface.values,A,I);if(F<.22)continue;let P=z.type==="meadow"||z.type==="bank"||z.type==="waste",D=w(4),L=z.type==="bank"&&D<.55?7:P&&D<.018?6:P&&D<.16?5:D>.86?4:Math.floor(w(5)*4),U=z.low+(z.high-z.low)*(.54*z.patch+.46*w(6));a.push(A,I,F-.012,U,w(0),L,z.wet,z.disturbed)}g===(this.mobile?1:3)&&(l=a.length/8)}let p=i.createVertexArray(),u=i.createBuffer();i.bindVertexArray(p),i.bindBuffer(i.ARRAY_BUFFER,u),i.bufferData(i.ARRAY_BUFFER,new Float32Array(a),i.STATIC_DRAW);for(let g=0;g<2;g++)i.enableVertexAttribArray(g),i.vertexAttribPointer(g,4,i.FLOAT,!1,32,g*16),i.vertexAttribDivisor(g,1);let h=l?vf(a,l):null,c={vao:p,buffer:u,middle:l,bounds:h,count:a.length/8,tx:o,ty:s};return this.tiles.set(n,c),c}draw(o,s){let n=this.gl,i=this.program,[a,l]=this.ranges;i.use(o,s.centre,s.span),s.street.bind(i),i.sampler("shade",3,s.shadows.depth),i.sampler("blades",5,this.card),n.uniform1f(i.at("time"),performance.now()*.001),n.uniform2fv(i.at("ranges"),this.ranges);let[f,p]=o.eye,u=(c,g)=>Math.hypot((c+.5)*se-f,(g+.5)*se-p);for(let[c,g]of this.tiles)u(g.tx,g.ty)>l+18&&this.drop(c,g);let h=!1;for(let c=Math.floor((f-l)/se);c<=Math.floor((f+l)/se);c++)for(let g=Math.floor((p-l)/se);g<=Math.floor((p+l)/se);g++){let m=u(c,g);if(m>l+6)continue;let y=(c+.5)*se-f,x=(g+.5)*se-p,w=Math.abs(y*o.right[0]+x*o.right[1]),A=y*o.forward[0]+x*o.forward[1];if(Math.abs(o.forward[2])<.5&&w>o.horizontal*(A+12)+7)continue;let I=this.tile(c,g);I.count&&(n.bindVertexArray(I.vao),m<a+6&&(n.uniform1i(i.at("card"),0),n.drawArraysInstanced(n.TRIANGLES,0,this.mobile?108:180,I.count),h=!0),m>a*.68-6&&I.bounds&&xf(I.bounds,f,p,l)&&(n.uniform1i(i.at("card"),1),n.drawArraysInstanced(n.TRIANGLES,0,6,I.middle)))}return n.bindVertexArray(null),h}drop(o,s){this.gl.deleteBuffer(s.buffer),this.gl.deleteVertexArray(s.vao),this.tiles.delete(o)}dispose(){for(let[o,s]of this.tiles)this.drop(o,s);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function r0(e,o,s,n,i){return new e(o,s+n+i+bf,s+gf)}var s0="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",wf={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},Jn=[.125,.16,.17],ie=[.718,.686,.621],i0=[.71,.535,.248],xi=[.252,.145,.082];function Mf(e){let o=[.861,.831,.736],s=14.866-.59;e.box([0,13.016,s],[18.2,.548,.928],o);for(let n of[s-.456,s+.456])e.box([0,13.291,n],[18.26,.105,.061],ie);for(let[n,i]of[...s0].entries()){if(i===" ")continue;let a=(s0.length-1-2*n)*.302,l=f=>[a+(.5-Number(f[0])/5)*.352,13.329,s-.277+Number(f[1])*.083];for(let f of wf[i].split("|")){let p=f.split(" ").map(l);for(let u=1;u<p.length;u++)e.tube(p[u-1],p[u],.033,.033,[.246,.188,.107],st.iron,5)}}}var ve={back:9.9,depth:1.36,halfWidth:1.46};function wi(e){let o=new Lt,{back:s,depth:n,halfWidth:i}=ve,a=rt["T14.05"],l=rt["T14.06"];for(let p=0;p<a;p++){let u=n-p*.242,h=(p+1)*l,c=2*(i-.042*p);o.box([0,s+u/2-.035,h-.117],[c,u,.19],ut(ie,.84+.034*p)),o.box([0,s+u/2,h-.018],[c+.025,u,.036],ie)}for(let p of[-1,1]){let u=p*.547;if(o.box([u,s+.04,1.52],[1.08,.12,1.91],xi,st.wood),o.box([p*1.14,s+.1,1.51],[.14,.2,2.025],ie),!!e){for(let h of[1.01,1.91])o.box([u,s+.119,h],[.85,.052,.654],ut(xi,1.58),st.wood),o.box([u,s+.146,h],[.74,.039,.546],ut(xi,.75),st.wood);o.box([p*.102,s+.141,1.464],[.071,.048,.29],i0,st.iron),o.tube([p*.102,s+.16,1.464],[p*.102,s+.26,1.464],.035,.059,i0,st.iron)}}let f=s+rt["T14.04"];for(let p of[-1,1]){let u=p*1.676;o.quad([0,s-.08,3.126],[u,s-.08,2.708],[u,f,2.708],[0,f,3.126],Jn,st.iron),o.tube([u,s,2.718],[u,f,2.718],.073,.073,Jn,st.iron),o.tube([u,f,2.718],[0,f,3.135],.056,.056,ut(Jn,1.52),st.iron),o.tube([p*1.369,s+.01,2.065],[p*1.369,f-.16,2.687],.04,.04,Jn,st.iron)}return o.triangle([-1.66,f-.04,2.717],[0,f-.04,3.126],[1.66,f-.04,2.717],ut(Jn,1.31),st.iron),e&&Mf(o),o}var Tf=2.02;function a0(){let e=new Lt,o=rt["T14.01"];for(let s=0;s<o;s++){let n=(s-(o-1)/2)*Tf;e.box([n,12.1,.476],[1.43,.88,.475],ie),e.turn(n,12.1,[[.68,.653,ie],[.82,.658,ie],[.93,.567,ie],[1.02,.593,ie],[1.11,.563,ie],[11.65,.43,ie],[11.824,.578,ie],[12.35,.67,ie]],12),e.box([n,12.1,12.515],[1.44,1.44,.36],ie)}return e}function c0(e,o,s){let n=e.createTexture();if(!n)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,jo,Yn),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Qt,re,e.RGBA,e.UNSIGNED_BYTE,o.data),s&&e.texSubImage2D(e.TEXTURE_2D,0,0,re,jo,Yn-re,e.RGBA,e.UNSIGNED_BYTE,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}var kf=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${fo.join(",")});
const vec4 districtBounds=vec4(${gi.join(",")});
const vec2 sheets=vec2(${jo}.,${Yn}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${Qt}.,${re}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${re}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,l0=kf+`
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
`;var Nt=[.135,.151,.143],Ot=[.269,.246,.193],xe=[.727,.687,.589],f0=[.804,.772,.673],Co=[.232,.155,.106],{wood:rn,glass:ss}=st,vt=st.iron,is=1.029,as=.815,sn={reach:.92,level:5.15,angle:1.139};function Mi(e){let o=new Lt;if(!e)return o.turn(0,0,[[-.14,.161,xe],[.9,.13,xe],[is,0,Nt]],6),o;o.turn(0,0,[[-.14,.175,xe],[.085,.175,ut(xe,.6)],[.124,.16,xe],[.16,.158,ut(xe,.86)],[.187,.142,f0],[.763,.137,xe],[.773,.14,Ot,vt],[.86,.14,Nt,vt],[.87,.137,Ot,vt],[.92,.137,f0],[.938,.149,Nt,vt],[.971,.149,Ot,vt],[1.016,.057,Nt,vt],[is,0,Ot,vt]],8);for(let s of[-1,1])o.tube([s*.11,0,as],[s*.175,0,as],.029,.025,Nt,vt,6);return o}function h0(){let e=new Lt,o=(s,n)=>{let i=s*Math.PI/6,a=n*Math.PI/2+.785,l=.0096*Math.cos(a);return[(.064+l)*Math.cos(i),.0096*Math.sin(a),(.03+l)*Math.sin(i)]};for(let s=0;s<12;s++)for(let n=0;n<4;n++)e.quad(o(s,n),o(s,n+1),o(s+1,n+1),o(s+1,n),Nt,vt);return e}function d0(){let e=new Lt;return e.tube([-.51,0,0],[.51,0,0],.017,.017,Nt,vt,5),e}function u0(){let e=new Lt;e.turn(0,0,[[-.18,.18,Nt],[.14,.18,Nt],[.21,.12,Ot],[.65,.105,Nt],[.71,.077,Ot],[2.95,.048,Nt],[3.22,.164,Nt]]),e.turn(0,0,[[3.19,.25,Nt],[3.25,.25,Ot],[3.68,.301,[.695,.72,.69],ss],[3.692,.347,Nt],[3.742,.34,Ot],[3.938,.076,Nt],[4.032,0,Ot]],4);for(let o of[-1,1])for(let s of[-1,1])e.tube([.175*o,.175*s,3.239],[.217*o,.217*s,3.68],.022,.025,Nt,vt,4);return e}function Ti(e){let o=new Lt;o.turn(0,0,[[-.19,.166,Co],[.13,.16,Nt,vt],[.23,.116,Ot,vt],[5.7,.079,Co,rn],[5.82,.095,Nt,vt],[5.85,0,Ot,vt]],e?10:6);let s=sn.reach,n=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[s,0,5.89],[s,0,5.49]],i=(l,f)=>{for(let p=1;p<l.length;p++)o.tube(l[p-1],l[p],f,f,Nt,vt,6)};if(i(n,.029),e){i([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),i([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let l of[.48,.63,2.1,5.13,5.64])o.tube([0,0,l],[0,0,l+.073],.135-l*.007,.135-l*.007,Nt,vt,10)}let a=[.71,.737,.69];return o.turn(s,0,[[4.91,0,Nt],[4.964,.088,Ot,vt],[5.044,.182,a,ss],[5.171,.206,a,ss],[5.271,.157,a,ss],[5.288,.237,Nt,vt],[5.326,.24,Ot,vt],[5.379,.115,Nt,vt],[5.485,.09,Nt,vt],[5.516,0,Ot,vt]],e?12:6),o}function Af(e,o){let a=[.74,.695,.566],l=[.225,.231,.229],f=(p,u)=>{let h=p/8,c=Math.max(0,1-h*h*13);return[u,1.527*h,4.12+.032+.39*(1-h*h)+.19*c-.08*(-1.128-u)]};e.box([-1.128,0,4.12],[.103,3.292,.102],a,vt);for(let p=-8;p<8;p++){let u=f(p,-1.128),h=f(p+1,-1.128);e.quad(u,f(p,0),f(p+1,0),h,l,vt),e.tube(u,h,.043,.043,a,vt,6),o&&p%3===0&&e.tube(u,f(p,0),.015,.015,Ot,vt,4)}for(let p of[-1,1]){let u=p*1.29;if(e.box([-.55,u,4.12],[1.1,.106,.094],Ot,vt),e.box([-1.034,u,.633],[.214,.214,.59],xe),e.tube([-1.034,u,.9],[-1.034,u,4.12],.07,.054,a,vt,8),e.tube([-1.034,u,3.54],[-1.034,.66*u,4.12],.028,.028,a,vt,6),e.tube([-1.034,u,3.54],[-.63,u,4.12],.028,.028,Ot,vt,6),!!o){for(let h of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,u,[[h-.058,.059,Ot],[h,.112,Ot,vt],[h+.038,.106,a,vt],[h+.075,.052,Ot,vt]],8);for(let[h,c,g]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=y=>{let x=y*Math.PI/6,w=g*(1.385-.069*y);return[-1.128,p*(h+w*Math.sin(x)),c-w*Math.cos(x)]};for(let y=0;y<15;y++)e.tube(m(y),m(y+1),.019,.019,a,vt,4)}e.tube([-1.128,0,4.12],[-1.128,p*.398,4.47],.025,.025,a,vt,5),e.tube([-1.128,p*.42,4.14],[-1.128,p*1.1,4.332],.02,.02,a,vt,5)}}if(o){for(let p=-10;p<=10;p++)e.tube([-1.128,p*.115,4.084],[-1.128,p*.115,3.971],.043,.01,a,vt,4);e.turn(-1.128,0,[[4.68,.061,Ot],[4.776,.077,a,vt],[4.887,0,a,vt]],8)}}function ki(e){let o=new Lt;for(let s=0;s<5;s++){let n=rt["T16.09"]-.245*s,i=3.37-.115*s,a=rt["T16.08"]*(s+1)/5;o.box([-.5*n+.05,0,a-.13],[n,i,.2],ut(xe,.81+s*.04)),o.box([-.5*n,0,a-.017],[n,i+.04,.034],xe)}o.box([-.194,0,1.786],[.298,2.2,2.82],ut(Co,.57),rn),o.box([-.275,0,3.251],[.316,2.378,.201],ut(xe,.77));for(let s of[-1,1]){let n=s*1.134;o.box([-.237,n,1.785],[.346,.224,2.81],ut(xe,.9));let i=s*.508;if(o.box([-.371,i,1.765],[.055,.979,2.705],ut(Co,1.31),rn),!e)continue;for(let[l,f]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])o.box([-.406,i,l],[.031,.779,f],ut(Co,.79),rn),o.box([-.421,i,l],[.031,.715,f-.061],ut(Co,1.6),rn),o.box([-.441,i,l],[.031,.602,f-.141],ut(Co,1.23),rn);let a=[.689,.512,.266];for(let l of[1.374,1.588])o.tube([-.403,s*.092,l],[-.518,s*.092,l],.038,.033,a,vt);o.tube([-.518,s*.092,1.35],[-.518,s*.092,1.613],.026,.026,a,vt)}return Af(o,e),o}function Ke(e,o,s=[1,1,1],n=1,i=0){return{point:e,yaw:o,size:s,tint:n,pitch:i}}var p0=rt["T17.03"]/is;function Ef(e,o,s,n){let i=o[0]-e[0],a=o[1]-e[1],l=Math.hypot(i,a),f=rt["T17.04"]+.012*Math.sin(n*2.4),p=h=>[e[0]+h*i,e[1]+h*a,e[2]+as*p0+(o[2]-e[2])*h-4*f*h*(1-h)];function u(h,c){let g=[];for(let m=0;m<h;m++){let y=(m+.5)/h,x=(o[2]-e[2]+4*f*(2*y-1))/h,w=Math.atan2(x,l/h),A=Math.hypot(l/h,x),I=c?A/.102:A;g.push(Ke(p(y),s,[I,1,1],c&&m%2?-1:1,w))}return g}return{centre:p(.5),links:u(Math.round(l/.102),!0),line:u(10,!1)}}function Qn(e,[o,s]){let n=e(o,s);if(n===null||!Number.isFinite(n)||n<.35)throw new Error("Unsupported square fixture");return[o,s,n]}function m0(e,o=!1){let s=[],n=[],i=[],a=[];for(let{a:B,b:C,spans:O,linked:tt}of Ws){let nt=Math.atan2(C[1]-B[1],C[0]-B[0]),W;for(let it=0;it<=O;it++){let at=B[0]+(C[0]-B[0])*it/O,ot=B[1]+(C[1]-B[1])*it/O,lt=Qn(e,[at,ot]),mt=tt?1:.73;i.push(Ke(lt,nt,[mt,mt,tt?p0:mt],.91+.12*(it*7%11)/10)),tt&&W&&a.push(Ef(W,lt,nt,it-1)),W=lt,n.push([at,ot,.17*mt]),tt||s.push({host:"school",edge:[at,ot,at,ot,Xs]})}tt&&s.push({host:"cathedral",edge:[...B,...C,.16]})}let l=Ke(Qn(e,Ys.at),sn.angle),[f,p,u]=l.point;s.push({host:"tower",edge:[f,p,f,p,.16]}),n.push([f,p,.18]);let h={type:"pendant",x:f+sn.reach*Math.cos(l.yaw),y:p+sn.reach*Math.sin(l.yaw),z:u+sn.level},c=Ke(Qn(e,qr.at),qr.angle),g=Math.cos(c.yaw),m=Math.sin(c.yaw),y=(B,C)=>[c.point[0]-C*g-B*m,c.point[1]-C*m+B*g],x=rt["T16.09"],w=[y(-1.72,0),y(-1.72,x),y(1.72,x),y(1.72,0)],A=x/2;s.push({host:"cathedral",edge:[...y(-1.72+A,A),...y(1.72-A,A),A]});let[I,z]=In.lamp;function F([B,C]){if(o)return n.push([B,C,.18]),s.push({host:"school",edge:[B,C,B,C,.15]}),Ke(Qn(e,[B,C]),.33,[1,1,rt["T14.09"]/4.032])}let P=F([I,z]),D=F(Lr),L=Qn(e,Ht(0,ve.back)),U=Ke([_n.east,_n.north,L[2]],_n.angle),$=ve.depth/2,J=ve.halfWidth-$,N=ve.back+$;s.push({host:"school",edge:[...Ht(-J,N),...Ht(J,N),$]});let G=[Ht(-ve.halfWidth,ve.back),Ht(ve.halfWidth,ve.back),Ht(ve.halfWidth,N+$),Ht(-ve.halfWidth,N+$)];return{posts:i,spans:a,pole:l,portal:c,steps:w,emitter:h,feet:n,barriers:s,lamp:P,opposite:D,door:U,treads:G}}var an=[.157,.19,.075],Ai=[.343,.415,.176],cs=[.644,.561,.307],tr=[.245,.175,.113];function ls(e,o=!1){let s=new Lt;for(let n=0;n<(e?11:5);n++){let i=n*2.39996,a=Math.cos(i),l=Math.sin(i),f=.17+.072*(n%6),p=1.04-.105*(n%5),u=(n%3===0?.034:.02)*(e?1:1.66),h=(F,P,D)=>[a*F-l*D,l*F+a*D,P],c=h(.025,-.056,-u),g=h(.025,-.056,u),m=h(f,p,0),y=ut(n%7===5?cs:Ai,1+n%4*.105);if(!e){s.triangle(c,g,m,an,st.blade,y);continue}let x=p*(n%3===0?.74:.55),w=.77*u,A=h(f*.35,x,w),I=h(f*.35,x,-w),z=ut(y,.8);s.triangle(c,g,A,an,st.blade,z),s.triangle(A,I,c,z,st.blade,an),s.triangle(I,A,m,z,st.blade,y);for(let F of[-1,1]){let P=F*.238+.056*Math.sin(n*12),D=[P,-.26,0],L=[P,.27,0],U=F<0?D:L;s.triangle([U[0]+a*u,U[1]+l*u,-.04],[U[0]-a*u,U[1]-l*u,-.04],[U[0]-l*.31,U[1]+a*.24,p*(.39+.22*(n%3))],an,st.blade,ut(y,.93))}}if(o)for(let n of[-1,1]){let i=[n*.17,.07,1.12],a=[n*.22,.086,1.34];s.triangle([-.014,0,0],[.014,0,0],i,an,st.blade,cs),s.triangle([i[0]-.025,.07,1.07],[i[0]+.025,.07,1.07],a,cs,st.blade),s.triangle([i[0],.05,1.08],[i[0],.1,1.08],a,cs,st.blade)}return s}function b0(){let e=new Lt;for(let o=0;o<6;o++){let s=Math.sin(2.4*o),n=Math.cos(2.4*o),i=.56+.12*(o%4),a=[0,0,-.08],l=[.6*i*n,.6*i*s,.49],f=[i*n,i*s,.38+o*.095];for(let p of[-1,1]){let u=[l[0]+.138*s*p,l[1]-.138*n*p,.56];e.triangle(a,u,l,an,st.blade,Ai),e.triangle(u,f,l,[.323,.43,.183],st.blade,Ai)}}return e}function g0(){let e=new Lt,o=[.53,.357,.159],s=[-.55,0,.085],n=[-.14,0,.056],i=[.47,.05,.164];for(let a of[-1,1]){let l=[-.093,a*.236,.118+a*.044];e.triangle(s,n,l,tr,st.matte,o),e.triangle(n,l,i,o,st.matte,ut(o,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],tr),e}function y0(){let e=new Lt;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,tr,st.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,tr,st.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,tr,st.wood,4),e}function v0(){let e=new Lt,o=[.354,.274,.197],s=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([n,i,a,l,f])=>Array.from({length:7},(p,u)=>{let h=Math.PI*u/6;return[n,i-l*Math.cos(h),a+f*Math.sin(h)]}));for(let n=1;n<s.length;n++)for(let i=1;i<s[n].length;i++){let a=s[n-1],l=s[n];e.quad(a[i-1],l[i-1],l[i],a[i],ut(o,.83+.17*Math.sin(i*1.95+n*.48)),st.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,o,st.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,o,st.wood,6),e}function x0(){let e=new Lt,o=[.487,.436,.371],s=(n,i)=>{let a=n%6,l=Math.PI*a/3,f=i?.331:.524;return[Math.cos(l)*f+(i?.06:0),Math.sin(l)*f,i?.159+.063*(a%3):-.16]};for(let n=0;n<6;n++){let i=s(n,!1),a=s(n+1,!1),l=s(n+1,!0),f=s(n,!0),p=ut(o,.92+.09*(n%3));e.triangle(i,a,l,ut(o,.48),st.matte,p),e.triangle(l,f,i,p,st.matte,ut(o,.48)),e.triangle(f,l,[.06,0,.294],p)}return e}var oe=8,er={desktop:43,compact:29};function fs(e,o,s){let n=Math.imul(e,73856093)^Math.imul(o,19349663)^Math.imul(s+Ne.from,83492791);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function w0(e,o,s,n,i,a=0){let l=[],f=s*oe,p=n*oe,u=i?er.compact:er.desktop,{data:h,shelter:c,blocked:g}=o,m=a===21?3:a===14||i?10:21;for(let y=f;y<f+oe;y++)for(let x=p;x<p+oe;x++)for(let w=0;w<m;w++){let A=nt=>fs(y,x,w*16+nt),I=y+A(1),z=x+A(2),F=Lo(I,z);if(F<0||g[F]||h[4*F+3]<65)continue;let P=h[F*4]/255,D=c[F]/255,L=h[4*F+1]/255,U=.51+.24*Math.sin(1.74*I-.58*z+Math.cos(z))+.15*Math.sin(3.13*z+I)+.1*Math.cos(4.7*I-2.6*z),$=A(3),J,N,G,B,C;if($<P*(.08+1.54*U)*(1-.28*D)){let nt=A(4)<.112+.44*D,W=A(5)<.084&&P>.47;J=nt?"herb":W?"head":"grass",B=(.022+.267*P*(.28+.72*U)*(.27+1.08*A(6)))*(nt?.45:W?1.23:1),N=nt?.064+.114*A(7):.124+B*.78+A(7)*.144,G=N*(.6+.58*A(12)),C=nt?12:w<3?u*(.75+.25*A(8)):w<10?13.5+7*A(8):8+6*A(8)}else if(w<7&&A(9)<D*(.64+.65*U))J=A(4)<.143?"twig":"leaf",N=J==="twig"?.12+.216*A(5):.055+.079*A(5),G=N*(.78+.21*A(6)),B=N,C=8+6*A(7);else if(w<6&&A(10)<(.104+L*.468)*(1-P*.85)*(.09+1.3*U))J="gravel",N=.023+.106*A(4)**2,G=N*(.48+.38*A(5)),B=N*(.49+.53*A(6)),C=8+5*A(7);else continue;if(C<=a)continue;let O=e.level(I,z);if(O===null||!(O>.35))continue;let tt=(.76+A(0)*.435+.081*U)*(1-.21*D);l.push({kind:J,...Ke([I,z,O],A(11)*Math.PI*2,[N,G,B],tt),range:C})}if(a)return l;for(let[y,x,w]of e.stems){if(y<f||y>=f+oe||x<p||x>=p+oe)continue;let A=Lo(y,x),I=e.level(y,x);if(A<0||h[A*4+3]<65||g[A]&lo||I===null||!(I>.35))continue;let z=Math.round(y*10),F=Math.round(x*10),P=fs(z,F,0)*Math.PI*2,D=3+Math.floor(fs(z,F,33)*3);for(let L=0;L<D;L++){let U=nt=>fs(z,F,L*8+nt),$=P+L*2.39996+U(1)*.72,J=w+.24+U(2)*.78,N=y+J*Math.cos($),G=x+J*Math.sin($),B=Lo(N,G),C=e.level(N,G);if(B<0||g[B]&lo||C===null||Math.abs(C-I)>.16)continue;let O=!0;for(let nt=1;nt<6;nt++){let W=nt/6,it=y+(N-y)*W,at=x+(G-x)*W,ot=e.level(it,at);if(ot===null||Math.abs(ot-I-(C-I)*W)>.025||g[Lo(it,at)]&lo){O=!1;break}}if(!O)continue;let tt=Math.atan2(C-I,J);l.push({kind:"root",...Ke([y,x,I],$,[J,.57+U(3)*.62,.65+U(4)*.39],.91+.28*U(5),tt),range:14})}}return l}var Rf={post:()=>Mi(!0),postFar:()=>Mi(!1),pole:()=>Ti(!0),poleFar:()=>Ti(!1),portal:()=>ki(!0),portalFar:()=>ki(!1),link:h0,cable:d0,grass:()=>ls(!0),head:()=>ls(!0,!0),meadow:()=>ls(!1),herb:b0,gravel:x0,leaf:g0,twig:y0,root:v0,lamp:u0,lyceum:()=>wi(!0),lyceumFar:()=>wi(!1)},Ri=`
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
`,M0=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${st.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${st.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,T0=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${st.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${st.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,hs=11,Ei=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(hs*16);allocated=0;cursor=0;constructor(o,s){this.gl=o;let n=o.createBuffer(),i=o.createBuffer(),a=o.createVertexArray();if(!n||!i||!a)throw o.deleteBuffer(n),o.deleteBuffer(i),o.deleteVertexArray(a),new Error("Unable to allocate square meshes");this.shape=n,this.copies=i,this.vao=a;let l=s.data;this.vertices=l.length/io,o.bindVertexArray(a),o.bindBuffer(o.ARRAY_BUFFER,n),o.bufferData(o.ARRAY_BUFFER,l,o.STATIC_DRAW);function f(p,u,h,c=!1){o.enableVertexAttribArray(p),o.vertexAttribPointer(p,u,o.FLOAT,!1,(c?hs:io)*4,h*4),c&&o.vertexAttribDivisor(p,1)}f(0,3,0),f(1,3,3),f(2,4,6),o.bindBuffer(o.ARRAY_BUFFER,i),f(3,4,0,!0),f(4,4,4,!0),f(5,3,8,!0),o.bindVertexArray(null)}emit(o,s){if(this.cursor===this.buffer.length){let a=new Float32Array(this.cursor*2);a.set(this.buffer),this.buffer=a}let n=this.buffer,i=this.cursor;n[i]=o.point[0],n[i+1]=o.point[1],n[i+2]=o.point[2],n[i+3]=o.tint,n[i+4]=Math.cos(o.yaw),n[i+5]=Math.sin(o.yaw),n[i+6]=Math.cos(o.pitch),n[i+7]=Math.sin(o.pitch),n[i+8]=o.size[0]*s,n[i+9]=o.size[1]*s,n[i+10]=o.size[2]*s,this.cursor+=hs}draw(){if(!this.cursor)return 0;let o=this.gl;return o.bindBuffer(o.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(o.bufferData(o.ARRAY_BUFFER,this.buffer.byteLength,o.DYNAMIC_DRAW),this.allocated=this.buffer.length),o.bufferSubData(o.ARRAY_BUFFER,0,this.buffer,0,this.cursor),o.bindVertexArray(this.vao),o.drawArraysInstanced(o.TRIANGLES,0,this.vertices,this.cursor/hs),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},ds=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(o,s,n,i,a){this.gl=o,this.site={level:s.level,stems:s.stems},this.field=n,this.fixtures=i,this.compact=a}push(o,s,n=1){let i=this.streams.get(o);i||(i=new Ei(this.gl,Rf[o]()),this.streams.set(o,i)),i.emit(s,n)}detailed(o,s,n){let i=s<n*(this.near.has(o)?1.09:.93);return i?this.near.add(o):this.near.delete(o),i}ground(o){let[s,n,i]=o.eye,a=this.compact?er.compact:er.desktop,[l,f,p,u]=fo;for(let[c,g]of this.tiles)((g.u-s)**2+(g.v-n)**2>(a+16)**2||i>a+30)&&this.tiles.delete(c);if(s<l-a||n<f-a||s>l+p+a||n>f+u+a||i>a+24)return;let h=oe*.71;for(let c=Math.floor((s-a)/oe);c<=Math.floor((s+a)/oe);c++)for(let g=Math.floor((n-a)/oe);g<=Math.floor((n+a)/oe);g++){let m=(c+.5)*oe,y=(g+.5)*oe;if(m<l-h||y<f-h||m>l+p+h||y>f+u+h||(m-s)**2+(y-n)**2>(a+h)**2)continue;let x=this.site.level(m,y);if(x===null||!o.visible(m,y,x,h+2))continue;let w=c+g*1024,A=Math.hypot(m-s,y-n)-h,I=A>=21?21:A>=14?14:0,z=this.tiles.get(w);(!z||z.floor>I||z.floor<I&&A>I+oe)&&(z={u:m,v:y,floor:I,items:w0(this.site,this.field,c,g,this.compact,I)},this.tiles.set(w,z));for(let F=0;F<z.items.length;F++){let P=z.items[F],D=P.point[0],L=P.point[1],U=P.point[2],$=(D-s)**2+(L-n)**2+(U-i)**2;if($>=P.range*P.range)continue;let J=P.kind==="grass"||P.kind==="head",N=Math.sqrt($),G=o.pixelsPerMetreAtOne*(J?P.size[2]:P.size[0])/N,B=Math.min(1,(1-N/P.range)*4.5,(G-2.25)*.5);if(B<.02||G*B<.66)continue;let C=P.kind==="root"?P.size[0]+.33:Math.max(P.size[0],P.size[1],1.4*P.size[2]);if(!o.visible(D,L,U,C))continue;let O=Math.min(this.compact?7:12,o.pixelsPerMetreAtOne*P.size[2]/10),tt=J&&!this.detailed(P,N,O)?"meadow":P.kind;this.push(tt,P,B)}}}cast(o=!0){let{posts:s,pole:n,portal:i,spans:a,lamp:l}=this.fixtures;this.push("poleFar",n),l&&this.push("lamp",l),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",i);for(let f of s)this.push("postFar",f);if(o)for(let f of a)for(let p of f.line)this.push("cable",p);return this.flush()}draw(o){let{posts:s,spans:n,pole:i,portal:a}=this.fixtures,[l,f,p]=o.eye,u=(y,x,w,A)=>{let[I,z,F]=y.point;if(!o.visible(I,z,F+A*.8,A))return;let P=Math.hypot(I-l,z-f,F-p);if(P>205)return;let D=Math.min(this.compact?31:48,A*o.pixelsPerMetreAtOne/10);this.push(this.detailed(y,P,D)?x:w,y)};u(i,"pole","poleFar",3.65),this.fixtures.lamp&&u(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&u(this.fixtures.opposite,"lamp","lamp",2.45);let h=this.fixtures.door,[c,g,m]=h.point;o.visible(c,g,m+7,19)&&Math.hypot(c-l,g-f)<148&&this.push(Math.hypot(c-l,g-f)<88?"lyceum":"lyceumFar",h),u(a,"portal","portalFar",3.2);for(let y of s)u(y,"post","postFar",.65);for(let y of n){let[x,w,A]=y.centre;if(!o.visible(x,w,A,2.4))continue;let I=Math.hypot(x-l,w-f,A-p);if(I>105)continue;let z=this.detailed(y,I,Math.min(this.compact?7:12,.02*o.pixelsPerMetreAtOne));for(let F of z?y.links:y.line)this.push(z?"link":"cable",F)}return this.ground(o),this.flush()}flush(){let o=0;for(let s of this.streams.values())o+=s.draw();return this.gl.bindVertexArray(null),o}dispose(){for(let o of this.streams.values())o.dispose();this.streams.clear(),this.tiles.clear()}};function k0(e,o,s,n){let{grid:[i,a],origin:l,cell:f}=e,{west:p,south:u,width:h,height:c,pitch:g}=nn,m=(p-l[0])/f,y=(u-l[1])/f;if(f!==g||!Number.isInteger(m)||!Number.isInteger(y)||m<0||y<0||m+h>i||y+c>a||s.length!==h*c)throw new Error("Выпуски рельефа не совпадают.");let x=o.values.slice();for(let A=0;A<c;A++)x.set(s.subarray(A*h,(A+1)*h),m+i*(A+y));let w=(A,I)=>Wc(s,A,I)??o.level(A,I);return{era:o.era,source:o,values:x,level:w,paving:n}}function Sf(e){let{data:o}=e,s=new Uint32Array(o.buffer,o.byteOffset,o.length),n=a0().data,i=new Float32Array(o.length+n.length/io*4),a=new Uint32Array(i.buffer),l=0;for(let f=0;f<o.length;f+=12){let p=Math.min(o[f+1],o[f+5],o[f+9]),u=Math.max(Math.abs(o[f]),Math.abs(o[f+4]),Math.abs(o[f+8])),h=Math.max(o[f+2],o[f+6],o[f+10]);p>11.28&&u<12.5&&h<12.9||(a.set(s.subarray(f,f+12),l),l+=12)}for(let f=0;f<n.length;f+=io)i[l++]=n[f],i[l++]=n[f+1],i[l++]=n[f+2],a[l++]=64678123;return{...e,data:i.subarray(0,l)}}function Ff({data:e,walls:o}){let s=new Float32Array(e.length/io*4),n=new Uint8ClampedArray(s.buffer),i=0,a=-1/0,l=1/0;for(let f=0,p=0;f<e.length;f+=io,p+=4){let u=e[f],h=e[f+1],c=e[f+2];s[p]=u,s[p+1]=h,s[p+2]=c,i=Math.max(i,u*u+h*h+c*c),a=Math.max(c,a),l=Math.min(c,l);for(let m=0;m<3;m++)n[p*4+12+m]=e[f+6+m]*255;let g=e[f+9];n[p*4+15]=g===st.iron?2:g===st.wood?6:g===st.glass?5:3}return{data:s,walls:o,radius:Math.sqrt(i),top:a,bottom:l,complete:!0}}function A0(e,o,s,n,i,a){if(!Ao(o))return;if(n.source)for(let g=1;g<=e.meta.count;g++){let m=g*16,y=s[m],x=s[m+1];if(o<s[m+11]||o>=s[m+15]||y<92||y>1736||x<-1275||x>468)continue;let w=a(g),A=n.level(y,x),I=_e.has(w[0])||w[0]==="reed";if(I?Jc(y,x,A):Zc(w[0],y,x,w[6]==="navigation"))s[m+11]=s[m+15];else if(I){let z=n.source.level(y,x);s[m+2]=A+Math.max(-.21,Math.min(.16,s[m+2]-z))}}for(let g of["usp-19","bell-19"]){let m=i[g]?.row,y=m*16;if(!m||a(m)[0]!==g||!(s[y+11]<=o&&o<s[y+15]))return}let l=i["bell-19"].row*16,f=e.forms.get("bell-19");if(!f||Math.hypot(s[l]-Gs[0],s[l+1]-Gs[1])>.01)throw new Error("Изменилась привязка колокольни.");let p=Va/(f.top-f.bottom);s[l]=no[0],s[l+1]=no[1],s[l+2]=Wo(n.level,no)-f.bottom*p,s[l+6]=p;let u="demidov-law",h=i[u]?.row*16,c=new Map;s[h+11]<=o&&o<s[h+15]&&e.forms.has(u)&&c.set(u,Sf(e.forms.get(u)));for(let[g,m]of Xn){let y=e.summerRows?.get(g);if(!y)continue;let x=y*16;if(s[x+11]>o||s[x+15]<=o)continue;let w=m(n.level),[A,I]=w.source;if(Math.hypot(s[x]-A,s[x+1]-I)>.02)throw new Error("Изменилась привязка "+g);s.set([...w.centre,w.floor,w.angle,1,1,1,0,1,1,1],x),s.set([1,1,1],x+12),c.set(g,Ff(w))}return c}function Pf(e,o,s,n){if(!Ao(s)||!o.gardens.includes("green-lyceum"))return;let{meta:i,forms:a}=e,[l,f,p,u]=fo,h=new Set(["bell-19","usp-19","demidov-law"]),c=o.positions,g=[],m=[];for(let y=1;y<=i.count;y++){let x=y*16;if(s<c[x+11]||s>=c[x+15]||o.forest?.omitted.has(y))continue;let w=c[x],A=c[x+1],I=c[x+4],z=c[x+5],F=n(y),P=F[0],D=o.summer?.get(P)??a.get(P);if(!D||F[6]==="navigation"||P==="reed")continue;let L=D.radius*Math.max(I,z)+5;if(w+L<l||A+L<f||w-L>l+p||A-L>f+u)continue;if(h.delete(P),_e.has(P)){g.push([w,A,Math.max(.32,I*.24)]);continue}if(D.walls){m.push(...D.walls);continue}let U=Math.cos(c[x+3]),$=Math.sin(c[x+3]),J=(N,G)=>[w+N*I*U-G*z*$,A+N*I*$+G*z*U];if(F[6]==="site"){let N=D.data;for(let G=0;G<N.length;G+=12){if(Math.min(N[G+2],N[G+6],N[G+10])>1.3)continue;let B=(N[G+4]-N[G])*(N[G+9]-N[G+1])-(N[G+8]-N[G])*(N[G+5]-N[G+1]);Math.abs(B)<.002||m.push([J(N[G],N[G+1]),J(N[G+4],N[G+5]),J(N[G+8],N[G+9])])}continue}for(let[N,G,B,C]of Js(D))m.push([J(N,G),J(B,G),J(B,C),J(N,C)])}if(!h.size)return{stems:g,walls:m,level:(y,x)=>vi(i,o.surface.values,y,x)}}function E0(e,o,s,n,i,a){let l=Pf(s,n,i,a);l&&e.flush();let f=l&&m0(l.level),p=Qa(s,n,i,a,f?.emitter);if(!l)return new jn(e,o,n,p);l.walls.push(f.steps,f.treads);let u=p.routes.filter(({key:z})=>["portico","frontage","entrance","margin","green-lyceum","green-courtyard"].includes(z));l.ways=u.filter(z=>z.material!==Ko.verge),l.verge=u.filter(z=>z.material===Ko.verge);let h=p.lights.filter(z=>z.type!=="pendant").map(({x:z,y:F})=>[z,F,.18]),c=kc(l,[...h,...f.feet]),g=n.surface.paving,m=p.habitat;p.habitat=(z,F)=>{let P=Lo(z,F);if(P>=0&&c.data[4*P+3]>64)return"sealed";let D=Hc(z,F)*4;return g&&D>=0&&g[D+3]>55&&g[D]<84?"sealed":m(z,F)},p.visits.unshift(Ka);let y=new ds(e,l,c,f,o.compact),x,w,A;function I(){y.dispose(),A&&e.deleteTexture(A),x&&e.deleteProgram(x.program),w&&e.deleteProgram(w.program)}try{x=o.detailProgram(Ri+"void main(){gl_Position=vec4(shadowClip(mounted()),1.);}"),w=o.detailProgram(Ri+M0+"void main(){prepareDetail();gl_Position=project(localPosition);}",T0+`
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
   `),A=c0(e,c,g);let z={texture:A,draw(P,D,L){if(L){let[C,O,tt,nt]=fo,[W,it]=D.centre;if(Math.hypot(W-C-tt/2,it-O-nt/2)>Math.hypot(tt,nt)/2+D.span*3+145)return;x.use(P,D.centre,D.span),y.cast();return}w.use(P,D.centre,D.span),D.street.bind(w),w.sampler("shade",3,D.shadows.depth);let{eye:U,right:$,up:J,forward:N,horizontal:G,vertical:B}=P;y.draw({eye:U,pixelsPerMetreAtOne:e.drawingBufferHeight/(2*B),visible(C,O,tt,nt){let W=C-U[0],it=O-U[1],at=tt-U[2],ot=mt=>W*mt[0]+it*mt[1]+at*mt[2],lt=ot(N)+nt;return lt>0&&Math.abs(ot($))<lt*G+nt&&Math.abs(ot(J))<lt*B+nt}})},dispose:I},F=new jn(e,o,n,p,z);F.barriers.push(...f.barriers.map(({edge:P})=>P));for(let P of[f.steps,f.treads])for(let[D,L]of P.entries())F.barriers.push([...L,...P.at(D-1),0]);return F}catch(z){throw I(),z}}function R0(e,o,s){let n=o.objects[s];if(!n||o.redirects[s])return;let i=n[0];if(e.sites[i]?.row===s||n[6]==="survey"&&/^[wr]\d+$/.test(n[8])&&i==="house-"+n[8])return i}function S0(e,o,s){let n=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(e),i=setTimeout(o,n?24e4:3e4),a;return n&&(a=setTimeout(o,6e4)),{received(l){!n||l<=0||(clearTimeout(a),a=setTimeout(o,3e4),s?.(l))},close(){clearTimeout(a),clearTimeout(i)}}}var P0=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function z0(e){return P0.has(e)}function I0(e,o,s){for(let n=1;n*16<e.length;n++){let i=n*16;if(e[i+11]>2026||e[i+15]<=2026)continue;let a=e[i],l=e[i+1];if(a<-300||a>400||l<-270||l>350)continue;let f=o(n)[0];if(!(f!=="auto"&&!P0.has(f)))for(let[p,u,h,c,g,m]of s){let y=a-p,x=l-u;if(Math.abs(y*h+x*c)<=g&&Math.abs(x*h-y*c)<=m){e[i+11]=e[i+15];break}}}}function De(e){if(!e)throw new Error("Invalid December 2026 geometry")}function _0(e){let o=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,o)));De(s.format==="YDW1"&&s.year===2026);for(let[l,f]of[[s.walks,6],[s.clearings,6],[s.barriers,5],[s.pools,5]])De(Array.isArray(l)&&l.length>0&&l.every(p=>p.length===f&&p.every(Number.isFinite)));De(s.walks.length===4&&s.walks.every(([,,l,f,p,u])=>Math.abs(l*l+f*f-1)<1e-4&&p>0&&u>0)),De(s.roads.length>0&&s.roads.every(l=>l.length===4&&l.every(Number.isFinite)));let n=4+Math.ceil(o/4)*4;function i(l){De(Number.isSafeInteger(l)&&l>=0&&n+l<=e.byteLength);let f=new Uint8Array(e,n,l);return n+=l,f}let a=s.models.map(([l,f,p,u,h])=>{De(f>0&&p>0&&p%3===0&&h>0&&[f,p,u,h].every(Number.isInteger));let c=i(f*16),g=i(p*4),m=i(u*20),y=i(h*24),x=new Uint32Array(e,g.byteOffset,p);return De(x.every(w=>w<f)),{name:l,vertices:c,indices:g,lights:m,poses:y,count:h}});return De(n===e.byteLength),{...s,models:a}}function D0(e,o,s){let{vertices:n,indices:i}=e.models.find(c=>c.name==="linden"),a=new Float32Array(n.buffer,n.byteOffset,n.length/4),l=new Uint32Array(i.buffer,i.byteOffset,i.length/4),f=new Float32Array(l.length*4),p=new Uint8Array(f.buffer),u=0;for(let c=2;c<a.length;c+=4)u=Math.max(u,a[c]);let h=0;for(let c=0;c<l.length;c+=3){let g=4*l[c],m=4*l[c+1],y=4*l[c+2];if(s){let x=a[m]-a[g],w=a[m+1]-a[g+1],A=a[m+2]-a[g+2],I=a[y]-a[g],z=a[y+1]-a[g+1],F=a[y+2]-a[g+2];if(Math.hypot(w*F-A*z,A*I-x*F,x*z-w*I)<.095)continue}for(let x of[g,m,y]){for(let w=0;w<3;w++)f[h+w]=a[x+w]*o/u;p.set([89,68,61,10],4*(h+3)),h+=4}}return f.subarray(0,h)}var or=[-320,-320,768,704],nr=[-2560,-1728,4608,4608];function F0(e,o,s,n){let i=n?or:nr,a=n?2:1/3,l=document.createElement("canvas");l.width=i[2]*a,l.height=i[3]*a;let f=l.getContext("2d");f.fillStyle="#000",f.fillRect(0,0,l.width,l.height),f.setTransform(a,0,0,a,-i[0]*a,-i[1]*a),f.globalCompositeOperation="lighter";for(let[u,h,c,g,m]of o){let y=f.createRadialGradient(u,h,0,u,h,c),x=(g&16777215).toString(16).padStart(6,"0");for(let[w,A]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])y.addColorStop(w,"#"+x+Math.round(m*A*255).toString(16).padStart(2,"0"));f.fillStyle=y,f.fillRect(u-c,h-c,2*c,2*c)}if(n){f.globalCompositeOperation="destination-out";let u={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:h,poses:c}of n){let g=u[h];if(!g)continue;let m=new Float32Array(c.buffer,c.byteOffset,c.byteLength/4);for(let y=0;y<m.length;y+=6){let x=m[y+5]*g;f.save(),f.translate(m[y],m[y+1]),f.rotate(h==="digits"?Math.atan2(m[y+4],m[y+3])+Math.PI/2:-.43),h==="digits"?f.scale(3.9,.83):g<1.3&&(f.scale(1.7,.89),f.translate(x*.56,0));let w=x*1.52,A=f.createRadialGradient(0,0,0,0,0,w);A.addColorStop(0,"rgba(0,0,0,.68)"),A.addColorStop(.43,"rgba(0,0,0,.40)"),A.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=A,f.fillRect(-w,-w,w*2,w*2),f.restore()}}}let p=s(e,l);return l.width=l.height=1,p}var ps=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${or[0]}.,${or[1]}.))/vec2(${or[2]}.,${or[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${nr[0]}.,${nr[1]}.))/vec2(${nr[2]}.,${nr[3]}.);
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
`,zf=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,If=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,_f=`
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
`,Df=`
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
`,Lf=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,cn=16711680;function qf(){let e=[];function o(s,n){let i=s*Math.PI/10,a=n*Math.PI/10,l=.926*Math.sin(a);return[l*Math.cos(i),l*Math.sin(i),1.014-.926*Math.cos(a),0]}for(let s=0;s<20;s++)for(let n=0;n<10;n++){let i=o(s,n),a=o(s+1,n),l=o(s+1,n+1),f=o(s,n+1);n&&e.push(...i,...a,...l),n<9&&e.push(...l,...f,...i)}return new Float32Array(e)}var us=class{buffers=[];arrays=[];batches=[];constructor(o,s,{Pipeline:n,header:i,lens:a,air:l,paint:f,winterModels:p=[]}){this.gl=o;let[u,h,c,g]=s.walks;this.laneAxis=g.slice(0,4),this.laneExtent=g.slice(4),this.globes=[];for(let{name:y,poses:x}of s.models){if(y!=="laceBird"&&y!=="rosette")continue;let w=new Float32Array(x.buffer,x.byteOffset,x.length/4);for(let A=0;A<w.length;A+=6)this.globes.push(w[A],w[A+1])}De(this.globes.length===6),this.musicAxis=c.slice(0,4),this.musicExtent=c.slice(4),this.cinemaAxis=u.slice(0,4),this.merchantAxis=h.slice(0,4),this.walkExtents=[...u.slice(4),...h.slice(4)];let m=i+a+zf;try{this.map=F0(o,s.pools,f,s.models);let y=new ArrayBuffer(s.roads.length*20),x=new Uint8Array(y),w=new Float32Array(y),A=s.roads.map(([I,z,F,P],D)=>{w.set([I,z,F+4.4,-8*P],D*5);let L=D%9===1;return x.set(L?[184,216,255,190]:[255,192,116,206],D*20+16),[I,z,18+P*13,L?12641023:16763796,.41*P]});this.roads=F0(o,A,f),this.roadPoints=this.array(x,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=s.roads.length,o.bindVertexArray(null),this.solid=new n(o,m+If,i+a+l+ps+_f),this.stars=new n(o,m+Df,i+Lf);for(let I of s.models){let{name:z,count:F,vertices:P,indices:D,lights:L,poses:U}=I,$=this.buffer(U),J=this.array(P,$,!1);this.buffer(D,o.ELEMENT_ARRAY_BUFFER);let N=L.length?this.array(L,$,!0):null,G=z==="laceBird"||z==="rosette",B=G?qf():null,C=new Float32Array(P.buffer,P.byteOffset,P.length/4),O=0;for(let tt=0;tt<C.length;tt+=4)O=Math.max(O,Math.hypot(C[tt],C[tt+1],C[tt+2]));this.batches.push({name:z,finish:z==="ice"?1:z==="hall"?2:z==="slope"?3:0,feature:cn+1+p.indexOf(G?"laceBird":z),shell:B&&{mesh:this.array(B,$,!1),count:B.length/4},count:F,radius:O,instances:$,poses:new Float32Array(U.buffer,U.byteOffset,U.length/4),visible:new Float32Array(F*6),mesh:J,points:N,faces:D.length/4,bulbs:L.length/20}),o.bindVertexArray(null)}}catch(y){throw this.dispose(),y}}buffer(o,s=this.gl.ARRAY_BUFFER){let n=this.gl,i=n.createBuffer();return De(i),this.buffers.push(i),n.bindBuffer(s,i),n.bufferData(s,o,n.STATIC_DRAW),i}array(o,s,n){let i=this.gl,a=i.createVertexArray();De(a),this.arrays.push(a),i.bindVertexArray(a),this.buffer(o);let l=(f,p,u,h,c)=>{i.enableVertexAttribArray(f),i.vertexAttribPointer(f,p,u,!1,h,c)};return l(0,3,i.FLOAT,n?20:16,0),l(1,4,i.UNSIGNED_BYTE,n?20:16,n?16:12),n&&l(4,1,i.FLOAT,20,12),i.bindBuffer(i.ARRAY_BUFFER,s),l(2,3,i.FLOAT,24,0),l(3,3,i.FLOAT,24,12),i.vertexAttribDivisor(2,1),i.vertexAttribDivisor(3,1),a}cull(o,s,n){let i=this.gl,a=i.drawingBufferHeight/(2*o.vertical);for(let l of this.batches){let{poses:f,visible:p,radius:u}=l,h=0;for(let c=0;c<f.length;c+=6){let g=(u+1)*f[c+5],m=s(o,f[c],f[c+1],f[c+2],g);!Number.isFinite(m)||g*a/m<(n?2.2:.67)||(p.set(f.subarray(c,c+6),h),h+=6)}l.count=h/6,h&&(i.bindBuffer(i.ARRAY_BUFFER,l.instances),i.bufferSubData(i.ARRAY_BUFFER,0,p,0,h))}}draw(o,s,n,i){let{gl:a,solid:l,stars:f}=this;s||this.cull(o,n,i),l.use(o,[0,0,0],1),l.sampler("lamps",5,this.map),l.sampler("streets",6,this.roads),a.uniform1i(l.at("december"),1),a.uniform1i(l.at("picking"),Number(s));for(let p of this.batches)p.count&&(a.uniform1i(l.at("finish"),p.finish),a.uniform1i(l.at("feature"),p.feature),a.bindVertexArray(p.mesh),a.drawElementsInstanced(a.TRIANGLES,p.faces,a.UNSIGNED_INT,0,p.count),s&&p.shell&&(a.bindVertexArray(p.shell.mesh),a.drawArraysInstanced(a.TRIANGLES,0,p.shell.count,p.count)));if(!s){f.use(o,[0,0,0],1),a.uniform1f(f.at("height"),a.drawingBufferHeight),a.depthMask(!1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);for(let p of this.batches)p.count&&p.points&&(a.bindVertexArray(p.points),a.drawArraysInstanced(a.POINTS,0,p.bulbs,p.count));o.eye[2]>52&&(a.bindVertexArray(this.roadPoints),a.drawArraysInstanced(a.POINTS,0,this.roadCount,1)),a.disable(a.BLEND),a.depthMask(!0)}a.bindVertexArray(null)}dispose(){let o=this.gl;for(let s of this.arrays)o.deleteVertexArray(s);for(let s of this.buffers)o.deleteBuffer(s);this.map&&o.deleteTexture(this.map),this.roads&&o.deleteTexture(this.roads),this.solid&&o.deleteProgram(this.solid.program),this.stars&&o.deleteProgram(this.stars.program)}};var Si="Собинова, 33";function j0(e){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(e)}function ys(){return Fi(Pi(Je),119)}function Fi(e,o){let s=new Uint32Array(e.buffer),n=[];for(let i=0;i<e.length;i+=5){let a=s[i+3],l=a>>>24&15;n.push(e[i],e[i+1],Math.max(-.036,e[i+2]),(a&255)/255,(a>>>8&255)/255,(a>>>16&255)/255,l===5||l===15?.62:.064)}return Or(n,o)}var Je=15389,vs="house-w115478389",jf=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],Le=19.31,Ze=11.78,po=[233,121,77,12],rr=[211,86,52,12],ms=[247,150,102,12],qe=[138,56,35,12],Cf=[242,228,203,13],Bo=[74,48,43,14],bs=[59,60,66,14],Bf=[69,77,89,5],sr=[106,106,110,2],L0=[147,151,157,13],gs=[153,75,46,14],Uo=[2.45,6,8.29,10.58,13.65,17.52],q0=3.35,de=7.84;function Pi(e,o=!1){let s=[];function n(z,F,P,D){let L=z/Le,U=F/Ze,[$,J,N,G]=jf,B=W=>(1-U)*($[W]*(1-L)+J[W]*L)+U*(G[W]*(1-L)+N[W]*L),[C,O,tt,nt=8]=D;s.push(B(0),B(1),P,C|O<<8|tt<<16|nt<<24,e)}function i(z,F,P,D,L){for(let U of[z,F,P,P,D,z])n(...U,L)}function a(z,F,P,D){for(let L of[z,F,P])n(...L,D)}function l(z,F,P,D){let L=(C,O,tt,nt,W)=>i(z(...C),z(...O),z(...tt),z(...nt),W);function U(C,O,tt,nt,W,it){O>C&&nt>tt&&L([C,W,tt],[O,W,tt],[O,W,nt],[C,W,nt],it)}function $(C,O,tt,nt,W,it,at=.002){U(C,O,tt,nt,W,it),L([C,W,nt],[O,W,nt],[O,at,nt],[C,at,nt],it),L([C,at,tt],[O,at,tt],[O,W,tt],[C,W,tt],qe);for(let ot of[C,O])L([ot,at,tt],[ot,W,tt],[ot,W,nt],[ot,at,nt],it)}let J=F===Le&&P===Uo,N=Uo.at(-1);function G(C,O){let tt=O?q0:-.87,nt=O?de:q0,W=0;for(let it of C){let at=J&&!O&&it===N,ot=at?.765:.604,lt=it-ot,mt=it+ot,gt=at?-.04:O?4.39:.72,yt=at?2.76:O?6.47:2.38,Pt=at?Bo:Cf,Et=pt=>yt+(at?0:.113*(1-pt*pt));U(W,lt,tt,nt,0,po),U(lt,mt,tt,gt,0,rr),W=mt;for(let pt of[lt,mt])L([pt,0,gt],[pt,.19,gt],[pt,.19,yt],[pt,0,yt],gs),U(pt===lt?pt-.061:pt,pt===lt?pt:pt+.061,gt,yt,-.008,Pt);let Xt=at?1:6;for(let pt=0;pt<Xt;pt++){let Wt=2*pt/Xt-1,Ge=2*(pt+1)/Xt-1,Zt=it+Wt*ot,te=it+Ge*ot,we=Et(Wt),je=Et(Ge);L([Zt,0,we],[te,0,je],[te,0,nt],[Zt,0,nt],po),L([Zt,-.008,we],[te,-.008,je],[te+.061*Ge,-.008,je+.086],[Zt+.061*Wt,-.008,we+.086],Pt),L([Zt,0,we],[te,0,je],[te,.19,je],[Zt,.19,we],Bo),L([Zt,.19,gt],[te,.19,gt],[te,.19,je],[Zt,.19,we],at?bs:Bf),L([Zt,.157,we-.085],[te,.157,je-.085],[te,.157,je],[Zt,.157,we],Bo)}for(let pt of[lt,it-.035,mt-.07])U(pt,pt+.07,gt,yt,.153,Bo);if(U(lt,mt,yt-.48,yt-.395,.149,Bo),U(lt,mt,gt,gt+.087,.147,Bo),at){for(let pt of[lt+.085,it+.06])U(pt,pt+.62,.2,2.2,.14,[106,74,56,14]),U(pt+.049,pt+.57,.95,2.15,.13,[61,71,78,15]);for(let pt of[it-.12,it+.085])U(pt,pt+.036,.86,1.37,.105,[198,157,87,13]);$(lt-.1,mt+.1,-.16,.042,-.21,L0,.2)}else if($(lt-.105,mt+.105,gt-.084,gt,-.105,O?ms:qe,.2),O){for(let pt of[lt-.093,mt+.016])$(pt,pt+.078,gt-.45,gt-.085,-.061,rr);$(lt,mt,gt-.25,gt-.19,-.039,ms)}}U(W,F,tt,nt,0,po)}G(D,!1),G(P,!0);let B=J?N-1.3:F;if(J?($(0,N-.85,.04,.22,-.052,qe),$(N+.85,F,.04,.22,-.052,qe)):$(0,F,.04,.22,-.052,qe),!D.length)for(let C=0;C<6;C++){let O=.757+C*.409;U(0,F,O-.062,O+.21,-.014,qe),$(0,F,O,O+.361,-.086,po)}if(J){for(let C=0;C<6;C++){let O=.757+C*.409,tt=0;for(let nt of Uo.slice(0,-1).concat([B+.724])){let W=nt-.724;U(tt,W,O-.059,O+.34,-.014,qe);let it=Math.max(1,Math.round((W-tt)/.8));for(let at=0;at<it;at++){let ot=tt+(W-tt)*at/it;$(ot+.019,tt+(W-tt)*(at+1)/it-.018,O,O+.366,-.089,po)}tt=nt+.724}}for(let C of Uo.slice(0,-1))U(C-.724,C+.724,2.591,3.151,-.014,qe),$(C-.723,C+.723,2.644,3.166,-.072,po),$(C-.124,C+.124,2.566,2.824,-.102,ms);for(let C of[4.29,11.89,15.63]){$(C-.135,C+.135,3.66,7.41,-.07,qe);for(let O=0;O<9;O++){let tt=3.69+O*.389,nt=O%2?.255:.454;$(C-nt,C+nt,tt,tt+.341,-.128,po)}}}for(let C of[0,F])for(let O=0;O<9;O++){let tt=3.69+O*.389,nt=O%2?.55:.84;$(C===0?0:C-nt,C===0?nt:C,tt,tt+.344,-.081,rr)}for(let[C,O,tt,nt]of[[3.25,.1,-.073,qe],[3.35,.16,-.12,ms],[3.51,.078,-.18,rr],[3.59,.064,-.103,po],[6.98,.075,-.075,rr],[7.37,.25,-.155,qe],[7.62,.216,-.275,gs]])$(0,F,C,C+O,tt,nt);$(-.38,F+.38,de-.1,de,-.38,gs,-.29),L([0,0,de-.096],[F,0,de-.096],[F+.29,-.29,de-.096],[-.29,-.29,de-.096],gs)}l((z,F,P)=>[z,F,P],Le,Uo,Uo),l((z,F,P)=>[Le-F,z,P],Ze,[1.84,5.92],[5.92]);let f=Array.from({length:5},(z,F)=>(F+.5)*Le/5);l((z,F,P)=>[Le-z,Ze-F,P],Le,f,f),l((z,F,P)=>[F,Ze-z,P],Ze,[2.22,5.94,9.62],[]);let p=5.17,u=9.96,h=[-.38,-.38,de],c=[Le+.38,-.38,de],g=[Le+.38,Ze+.38,de],m=[-.38,Ze+.38,de],y=[p,Ze/2,u],x=[Le-p,Ze/2,u];i(h,c,x,y,sr),a(c,g,x,sr),i(g,m,y,x,sr),a(m,h,y,sr);let w=Uo.at(-1);for(let z of[-1,1]){let F=w+1.11*z;i([w,-1.34,3.21],[F,-1.34,2.86],[F,0,2.86],[w,0,3.21],sr),i([w,-1.34,3.21],[F,-1.34,2.86],[F,-1.34,2.79],[w,-1.34,3.14],bs);for(let P of[F-.033,F+.033])i([P,-1.26,2.825],[P,0,2.825],[P,0,2.771],[P,-1.26,2.771],bs),i([P,-.99,2.799],[P,0,2.14],[P,0,2.06],[P,-.99,2.719],bs)}for(let z of[.108,Le-.108])for(let F=0;F<6;F++){let P=(D,L)=>[z+.067*Math.cos(D*Math.PI/3),-.199+.067*Math.sin(D*Math.PI/3),L];i(P(F,.157),P(F+1,.157),P(F+1,de),P(F,de),L0)}if(o)for(let z of[.85,4.13,7.16,9.44,12.06,15.26]){let F=(P,D,L)=>[z+L*Math.cos(P*Math.PI/4),-.8+L*Math.sin(P*Math.PI/4),D];for(let P=0;P<8;P++)i(F(P,-.13,.19),F(P+1,-.13,.19),F(P+1,.77,.28),F(P,.77,.28),[125,86,62,14]),a(F(P,.77,.28),F(P+1,.77,.28),[z,-.8,.77],Bo);for(let P=0;P<31;P++){let D=P*2.4+z,L=.12+.32*Math.sin(D*2.27)**2,U=1.77-L+.21*Math.sin(z+P*4.71),$=(N,G)=>[z+N*L*Math.cos(D)+G*Math.sin(D),-.8+N*L*Math.sin(D)-G*Math.cos(D),.75+N*(U-.75)],J=P%3?[49,74,59,14]:[169,108,61,14];a($(0,-.03),$(0,.03),$(1,0),J);for(let N of[-1,1])a($(.13,0),$(.55,0),$(.82,N*.095),J)}}let A=new Float32Array(s),I=new Uint32Array(A.buffer);for(let z=3;z<I.length;z+=5)I[z]=s[z];return A}var C0=`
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
`;var $e=16271,xs="house-w336837167",zi="Волков-Плаза";function B0(e){return/^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(e)}function ir(){return Fi(Ii($e),205)}function Ii(e){let o=[],s=[67,72,78],n=[49,51,56],i=[118,112,104],a=[185,183,174],l=[132,138,139],f=[85,111,121,5],p=[149,139,113,15],u=[106,126,128,11],h=(x,w,A,I,z)=>{let[F,P,D,L=14]=z;for(let[U,$,J]of[x,w,A,A,I,x])o.push(U,$,J,F|P<<8|D<<16|64+L<<24,e)};function c(x,w,A,I,z,F,P,D=P){let L=[x,A,z],U=[w,A,z],$=[w,I,z],J=[x,I,z],N=[x,A,F],G=[w,A,F],B=[w,I,F],C=[x,I,F];h(L,U,G,N,P),h(U,$,B,G,P),h($,J,C,B,P),h(J,L,N,C,P),h(N,G,B,C,D),h(L,J,$,U,n)}c(-32.8,19.86,-9.24,8.35,-.84,10.15,a,l),c(19.86,32.2,-2.36,8.35,-.84,9.78,s,l),c(-27,18,-7,7.85,10.15,12.76,s,l),c(-31.9,-22.3,-4.75,7.8,10.15,12.28,f,l),c(-33.05,32.4,8.36,8.85,-.8,.34,n),c(-24.4,-5.7,8.28,10.62,3.54,10.35,n,l);function g(x,w,A,I,z,F,P){let D=(w-x)/F;for(let L=0;L<F;L++){let U=x+L*D,$=U+D;h([$,A,I],[U,A,I],[U,A,z],[$,A,z],P),c(U-.034,U+.034,A-.04,A+.081,I,z,n)}for(let L of[I,z])c(x,w,A-.04,A+.106,L-.065,L+.065,n)}g(-32.86,32.24,8.49,.33,3.57,44,u),g(-32.86,-24.4,8.53,3.61,10.14,6,f),g(-23.99,-6.11,10.645,4.14,9.79,8,p),g(-5.69,32.25,8.52,3.63,9.76,25,f),g(-31.78,-22.46,7.84,10.2,12.23,7,f);for(let x of[2.67,6.85])c(-32.85,-24.42,8.5,8.62,x,x+.064,s),c(-5.65,32.25,8.5,8.62,x,x+.064,s);for(let x=0;x<=105;x++){let w=-32.7+x*.665;if(w>-24.5&&w<-5.58)continue;let A=w>-5.58&&w<18?3.55:.28,I=w<19.7?10.18:9.94,z=w>32.2?9.47:9.08;c(w-.036,w+.036,8.64,z,A,I,i)}c(32.16,37.04,-2.42,9.36,9.85,10.26,n,l),c(32.16,37.04,-2.49,-2.15,-.8,9.87,s),c(32.16,37.04,9.07,9.36,-.8,9.88,s),c(32.26,33.05,-2.12,9.02,-.8,9.85,f);for(let x=0;x<=7;x++){let w=-2.09+1.58*x;c(33.05,33.16,w-.044,w+.044,.1,9.85,i)}c(33.07,33.28,-2.15,9.04,2.7,2.92,n),c(33.21,33.28,1.71,5.25,.04,2.7,u);for(let x of[1.71,3.48,5.25])c(33.28,33.39,x-.058,x+.058,.02,2.7,n);for(let x of[3.26,3.7])c(33.39,33.46,x-.025,x+.025,.73,1.65,i);c(33.13,33.21,-2.15,9.04,6.72,6.81,s);for(let x of[3.65,9.87])c(-33.16,-32.8,-9.24,8.85,x,x+.26,n);c(-33.09,-32.84,-9.27,8.44,-.84,3.65,s),c(-33.04,-32.7,2.14,8.37,3.92,9.87,f);let m=new Float32Array(o),y=new Uint32Array(m.buffer);for(let x=3;x<m.length;x+=5)y[x]=o[x];return m}var U0=`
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
`;var _i="green-vlas-new",ar=[-409,162],Di=[-415,162],Li=[-477,165],N0={plots:[["paving",[[-391,110],[-379,110],[-378,129],[-391,129]]],["paving",[[-494,104],[-489,103],[-486,125],[-485,134],[-490,135]]],["lawn",[[-486,127],[-474,208],[-378,190],[-384,126],[-431,127],[-431,131],[-454,131],[-454,126]]],["paving",[[-398,156],[-382,156],[-380,177],[-398,176]]],["paving",Array.from({length:24},(e,o)=>[ar[0]+7*Math.cos(o*Math.PI/12),ar[1]+6*Math.sin(o*Math.PI/12)])],["paving",[[-458,124],[-384,124],[-383,129],[-429,130],[-430,135],[-456,135]]]],ways:[["paving",3.6,[[-486,167],Li,[-448,164],Di,ar,[-394,166],[-378,166]]],["paving",2.8,[[-482,133],Li,[-471,203],[-465,204],[-417,195],[-406,192],[-393,181],[-391,175]]],["paving",2.8,[[-475,210],[-471,203],Di]],["paving",2.6,[[-471,203],[-434,186],[-398,171]]],["paving",2.8,[[-482,133],[-448,149],Di]],["paving",2.6,[Li,[-435,134]]],["paving",2.7,[[-462,129],[-422,142],[-399,151],[-387,158]]],["paving",2.6,[[-444,134],[-417,157],ar]],["paving",3.1,[ar,[-402,147],[-397,128]]],["paving",2.6,[[-383,130],[-394,145],[-394,156]]],["paving",2.7,[[-486,133],[-482,133],[-462,129],[-449,134],[-435,134],[-422,130],[-397,128],[-380,127]]],["paving",2.6,[[-398,170],[-384,188]]]]};function Uf(e,o){for(let[,s,n]of N0.ways)for(let i=1;i<n.length;i++){let[a,l]=n[i-1],f=n[i][0]-a,p=n[i][1]-l,u=Math.min(1,Math.max(0,((e-a)*f+(o-l)*p)/(f*f+p*p)));if(Math.hypot(e-a-f*u,o-l-p*u)<s/2+.68)return!1}return(e+409)**2+(o-162)**2>65&&!(e>=-399&&o>155&&o<177)}var Nf=[[-469,174],[-461,172],[-450,169],[-437,169],[-425,169],[-465,193],[-455,193],[-443,193],[-432,191],[-420,188],[-411,187],[-398,182],[-387,185],[-469,182],[-458,183],[-447,180],[-437,179],[-426,176],[-414,176],[-405,176],[-481,145],[-469,145],[-463,151],[-453,155],[-441,158],[-428,159],[-461,137],[-451,139],[-440,140],[-429,140],[-418,137],[-409,136],[-400,134],[-392,134],[-433,151],[-422,150],[-412,148],[-405,141],[-389,145],[-387,151],[-474,157],[-464,159],[-456,160],[-445,146],[-401,153],[-422,181],[-385,179]].filter(([e,o])=>Uf(e,o));function O0(e,o,s,n){if(e<2020||!o.includes(_i))return;let{plan:i,meta:a,groups:l}=s,f=[],p=[],u=new Map;function h(c,g){let m=l.find(w=>w.key===c);if(!m)return;let y=m.rows.filter(w=>n(w)[6]===_i);if(!y.length)return;let x=[];for(let[w,[A,I,z]]of g.entries()){let F=y[w%y.length],P=F;w>=y.length&&(P=a.count+f.push(F),x.push(P)),p.push({id:P,x:A,y:I,yaw:z,source:F})}x.length&&u.set(c,x)}h("garden-lime",Nf),h("garden-spruce",[[-462,187],[-452,181],[-440,177]]),h("park-seat",[[-467,167.2,0],[-430,160.4,Math.PI],[-449,166.8,0],[-423,165,0],[-460,161.6,Math.PI]]),h("park-light",[[-470,162],[-434,166.1],[-453,161.7],[-433,159.7],[-406,169],[-449,137]]);for(let[c,g,m,y]of[[29838,"spruce",-477,140],[32975,"tilia",-396,134],[35146,"tilia",-402,167.5]])c<=a.count&&n(c)[0]===g&&p.push({id:c,source:c,x:m,y});return{count:a.count+f.length,publicId:c=>c>a.count?f[c-a.count-1]:c,plan:{...i,gardens:{...i.gardens,[_i]:N0}},groups:l.map(c=>u.has(c.key)?{...c,rows:c.rows.concat(u.get(c.key))}:c),apply(c,g){for(let{id:m,x:y,y:x,yaw:w,source:A}of p){let I=m*16;m!==A&&c.copyWithin(I,A*16,A*16+16),c[I]=y,c[I+1]=x,c[I+2]=g.level(y,x),w!==void 0?c[I+3]=w:m!==A&&(c[I+3]+=m*2.39996%(Math.PI*2))}}}}(()=>{let e=Nc("yaroslavl");var o;function s(t){o=t}function n(t){let r=document.getElementById(t);if(!r)throw new Error(`Missing element ${t}`);return r}var i=t=>n(t),a=t=>n(t),l=t=>n(t),f=t=>n(t),p=document.documentElement,u=(t,r,d)=>Math.max(r,Math.min(t,d)),h=t=>t.toLocaleString("ru-RU",{maximumFractionDigits:1}),c=(t,r)=>t.setAttribute("aria-pressed",String(r)),g=(t,r)=>{t.setAttribute("aria-label",r),t.title=r},m=JSON.parse(n("edition").textContent??""),y=m.calendar,x=y.length-1;function w(t,r,d){let b=document.createElement(t);return r!==void 0&&(b.textContent=r),d&&(b.className=d),b}function A(t){let r=document.createElementNS("http://www.w3.org/2000/svg","svg");r.setAttribute("aria-hidden","true");let d=document.createElementNS(r.namespaceURI,"use");return d.setAttribute("href",`#i-${t}`),r.append(d),r}function I(t,r,d){let b=w("a",r);b.href=d,b.target="_blank",b.rel="noopener noreferrer",t.append(b)}function z(t,r){t.replaceChildren();for(let d of new Set(r)){let[b,v]=m.sources[d];I(t,b,v)}}function F(t){let r=0;for(let d=1;d<y.length;d++)Math.abs(y[d]-t)<Math.abs(y[r]-t)&&(r=d);return r}function P(t,r){t.max=String(x),t.value=String(r),t.setAttribute("aria-valuetext",`${String(y[r])} год`),t.style.setProperty("--fill",`${100*r/x}%`)}function D(t,r){return`data:${r};base64,${n(`asset-${t}`).textContent}`}function L(t){if(!Object.hasOwn(m.assets,t))throw new Error("Unknown asset");return m.offline?D(t,t.endsWith(".webp")?"image/webp":t.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${m.path+t}?v=${m.assets[t].slice(0,16)}`}var U=t=>L(`model-${t}.webp`);function $(t){let r=atob(t),d=new Uint8Array(r.length);for(let b=0;b<r.length;b++)d[b]=r.charCodeAt(b);return d.buffer}var J=1024*1024;function N(t){if(!t)throw new Error("Damaged or missing asset")}async function G(t,r,d,b){let v=t.getReader(),k=[],T=0;try{for(;;){d.throwIfAborted();let{value:S,done:E}=await v.read();if(E)break;if(T+=S.byteLength,T>r)throw new qt("SIZE","integrity",{bytes:T});b?.(S.byteLength),k.push(S)}}finally{await v.cancel()}let M=new Uint8Array(T),R=0;for(let S of k)M.set(S,R),R+=S.byteLength;return M.buffer}async function B(t,r,d){r.throwIfAborted(),N(Object.hasOwn(m.assets,t));let b=8*J,v;if(m.offline){let M=n(`asset-${t}`).textContent;N(M&&M.length<=b*4/3),v=$(M)}else{let M=await fetch(L(t),{signal:r});v=await G(es(M,t,m.assets[t]),b,r,d)}let k={asset:t,expectedVersion:m.assets[t].slice(0,16),bytes:v.byteLength,status:m.offline?void 0:200},T=await crypto.subtle.digest("SHA-256",v).catch(()=>{throw new qt("CRYPTO","integrity",k)});if(Array.from(new Uint8Array(T),M=>M.toString(16).padStart(2,"0")).join("")!==m.assets[t])throw new qt("HASH","integrity",k);if(r.throwIfAborted(),t.endsWith(".webp"))return v;try{let M=new Blob([v]).stream().pipeThrough(new DecompressionStream("gzip"));return await G(M,20*J,r)}catch(M){throw r.throwIfAborted(),ho(M,"GZIP_STREAM","unpack",k)}}async function C(t,r,d,b){d?.throwIfAborted();let v=new AbortController,k=()=>v.abort();d?.addEventListener("abort",k,{once:!0});let T=!1,M=0,R=S0(r&&!m.offline?t:"",()=>{T=!0,k()},S=>{M+=S,b?.(S)});try{if(r)return await B(t,v.signal,R.received);let S;if(m.offline)S=new Blob([$(n(`asset-${t}`).textContent??"")]).stream();else{let E=await fetch(L(t),{signal:v.signal});if(!E.ok||!E.body)throw new Error("Unavailable resource");S=E.body}return await new Response(S.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(S){throw d?.throwIfAborted(),r?ho(S,T?"TIMEOUT":"FETCH","fetch",{asset:t,expectedVersion:m.assets[t]?.slice(0,16),bytes:M}):S}finally{R.close(),d?.removeEventListener("abort",k)}}function O(t,r){return C(t,!0,r)}function tt(t,r,d){let b=t==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(t),v=!!(m.city&&b&&crypto.subtle);return C(t,v,r,d)}async function nt(t){let r=await tt(t);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(r))}var W,it;function at(){return it||(it=nt("profiles.bin").then(t=>{if(t.objects.length!==m.count+1)throw new Error("Inconsistent index");for(let[r,d]of Object.entries(m.sites))if(t.objects[d.row]?.[0]!==r)throw new Error("Inconsistent object");for(let[r,d]of Object.entries(t.redirects))if(!t.objects[Number(r)]||!t.objects[d]||t.redirects[d])throw new Error("Inconsistent replacement");return W=t,t}).catch(t=>{throw it=void 0,t})),it}function ot(t){let r=W.objects[t];if(!r)throw new Error("Unknown object");return r}function lt(t){let r=ot(t)[7];return r?W.groups[r]:[t]}function mt(t,r){let d=ot(t),b=W.gaps[t];return d[1]<=r&&r<d[2]&&!(b&&b[0]<=r&&r<b[1])}function gt(t,r){if(!t)return;let d=y[r];return lt(W.redirects[t]??t).find(b=>mt(b,d))}function yt(t,r){if(!m.city||m.count+t.length!==m.city.count)throw new Error("Unregistered city extension");if(W.objects.length!==m.city.count+1){if(W.objects.length!==m.count+1||Object.keys(r).some(d=>Object.hasOwn(W.houses,d)))throw new Error("Conflicting city extension");W={...W,objects:W.objects.concat(t),houses:{...W.houses,...r}}}}function Pt(t){let r=new DataView(t);if(r.byteLength<32||r.getUint32(0,!0)!==827474265)throw new Error("Model header");let d=r.getUint32(4,!0),b=[8,12,16].map(R=>r.getFloat32(R,!0)),v=[20,24,28].map(R=>r.getFloat32(R,!0));if(![...b,...v].every(Number.isFinite)||Math.min(...v)<=0)throw new Error("Model dimensions");let k=(t.byteLength-32-8*d)/6;if(k<=0||k>12e5||k%3!==0||d<1||d>256)throw new Error("Model size");let T=[],M=32;for(let R=0;R<d;R++){let S=r.getUint32(M,!0);if(S===0||S%3!==0||M+8+S*6>t.byteLength)throw new Error("Material size");let E=r.getUint32(M+4,!0);T.push({rgbm:E,points:new Uint16Array(t,M+8,S*3)}),M+=8+S*6}if(M!==t.byteLength)throw new Error("Model length");return{count:k,origin:b,size:v,parts:T}}function Et(t,r){let{count:d,size:b,parts:v}=Pt(t),k=Math.max(...b),T=new Float32Array(7*(d+6)),M=0;for(let{rgbm:R,points:S}of v)for(let E=0;E<S.length;E+=3){for(let _=0;_<3;_++)T[M++]=(S[E+_]/32767.5-1)*b[_]/k;for(let _=0;_<4;_++)T[M++]=(R>>>_*8&255)/255}for(let[R,S]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])T.set([R,S,-b[2]/k-.002,0,0,0,-1],M),M+=7;return{vertices:T,count:d,angle:r}}async function Xt(t){if(Object.hasOwn(W.houses,t)){let d=W.houses[t][9],b=await nt(typeof d=="number"?`houses-${d}.bin`:d);if(!Object.hasOwn(b,t))throw new Error("Model missing from pack");return Et($(b[t]),-25)}let r=await tt(`mesh-${t}.bin`);return Et(r,m.models[t].view)}function pt(t){return[Math.sin(t.yaw),Math.cos(t.yaw),Math.sin(t.pitch),Math.cos(t.pitch)]}function Wt(t,r,d,b){let[v,k,T,M]=pt(b),R=t.vertices,S=1/0,E=-1/0,_=-1/0,V=1/0;for(let q=0;q<t.count*7;q+=7){let Y=R[q],H=R[q+1],Q=R[q+2],K=k*Y-v*H,et=(v*Y+k*H)*T+Q*M;S=Math.min(S,K),E=Math.max(E,K),_=Math.max(_,et),V=Math.min(V,et)}let j=Math.min(.81*r/Math.max(.3,E-S),.78*d/Math.max(.38,_-V))*b.zoom;return[2*j/r,2*j/d,-(S+E)*j/r,-(V+_)*j/d]}var Ge=`#version 300 es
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
}`,Zt=`#version 300 es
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
}`;function te(t,r){function d(E){let _=r.createProgram();if(!_)throw new Error("Program");for(let[V,j]of[[r.VERTEX_SHADER,Ge],[r.FRAGMENT_SHADER,E]]){let q=r.createShader(V);if(!q)throw new Error("Shader");if(r.shaderSource(q,j),r.compileShader(q),!r.getShaderParameter(q,r.COMPILE_STATUS))throw new Error(r.getShaderInfoLog(q)??"Shader");r.attachShader(_,q),r.deleteShader(q)}if(r.linkProgram(_),!r.getProgramParameter(_,r.LINK_STATUS))throw new Error("Could not link shaders");return{prog:_,basis:r.getUniformLocation(_,"basis"),scale:r.getUniformLocation(_,"scale"),pass:r.getUniformLocation(_,"shadowPass")}}let b=d(`#version 300 es
precision highp float;
void main(){}`),v=d(Zt),k=r.createFramebuffer(),T=r.createTexture(),M=r.createBuffer();if(!k||!T||!M)throw new Error("Graphics allocation");let R=Math.min(1536,r.getParameter(r.MAX_TEXTURE_SIZE));r.bindTexture(r.TEXTURE_2D,T),r.texImage2D(r.TEXTURE_2D,0,r.DEPTH_COMPONENT24,R,R,0,r.DEPTH_COMPONENT,r.UNSIGNED_INT,null);for(let E of[r.TEXTURE_MAG_FILTER,r.TEXTURE_MIN_FILTER])r.texParameteri(r.TEXTURE_2D,E,r.LINEAR);for(let E of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,E,r.CLAMP_TO_EDGE);if(r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_FUNC,r.LEQUAL),r.bindFramebuffer(r.FRAMEBUFFER,k),r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,T,0),r.drawBuffers([r.NONE]),r.readBuffer(r.NONE),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");r.bindFramebuffer(r.FRAMEBUFFER,null),r.enable(r.DEPTH_TEST),r.bindBuffer(r.ARRAY_BUFFER,M);for(let[E,_,V]of[[0,3,0],[1,4,12]])r.enableVertexAttribArray(E),r.vertexAttribPointer(E,_,r.FLOAT,!1,28,V);let S;return{kind:"webgl2",upload(E){S=E,r.bufferData(r.ARRAY_BUFFER,E.vertices,r.STATIC_DRAW)},render(E){let{width:_,height:V}=t,j=pt(E);r.bindTexture(r.TEXTURE_2D,null),r.useProgram(b.prog),r.uniform1i(b.pass,1),r.uniform4fv(b.basis,j),r.bindFramebuffer(r.FRAMEBUFFER,k),r.viewport(0,0,R,R),r.clear(r.DEPTH_BUFFER_BIT),r.drawArrays(r.TRIANGLES,0,S.count),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindTexture(r.TEXTURE_2D,T),r.useProgram(v.prog),r.uniform1i(v.pass,0),r.uniform4fv(v.basis,j),r.uniform4fv(v.scale,Wt(S,_,V,E)),r.viewport(0,0,_,V),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT);let q=E.pitch>0?S.count+6:S.count;r.drawArrays(r.TRIANGLES,0,q)}}}function we(t){let r=t.getContext("2d");if(!r)throw new Error("Missing renderer");let d,b;return{kind:"canvas2d",upload(v){d=v,b=new Float32Array(3*v.count)},render(v){let[k,T,M,R]=pt(v),{width:S,height:E}=t,_=r.createImageData(S,E),V=new Float32Array(S*E).fill(1/0),[j,q,Y,H]=Wt(d,S,E,v),Q=d.vertices,K=b;for(let et=0,Z=0;et<d.count*7;et+=7,Z+=3){let ct=k*Q[et]+T*Q[et+1];K[Z]=(1+Y+j*(T*Q[et]-k*Q[et+1]))*.5*S,K[Z+1]=(1-H-q*(M*ct+R*Q[et+2]))*.5*E,K[Z+2]=R*ct-M*Q[et+2]}for(let et=0,Z=3;et<K.length;et+=9,Z+=21){let ct=K[et],ht=K[et+1],wt=K[et+2],Mt=K[et+3]-ct,Kt=K[et+4]-ht,jt=K[et+5]-wt,X=K[et+6]-ct,ft=K[et+7]-ht,bt=K[et+8]-wt,At=Mt*ft-Kt*X;if(Math.abs(At)<.01)continue;let St=Math.max(0,Math.floor(Math.min(ct,K[et+3],K[et+6]))),Tt=Math.min(S-1,Math.ceil(Math.max(ct,K[et+3],K[et+6]))),Bt=Math.max(0,Math.floor(Math.min(ht,K[et+4],K[et+7]))),Ut=Math.min(E-1,Math.ceil(Math.max(ht,K[et+4],K[et+7]))),Jt=(jt*ft-Kt*bt)/At*j*S/2,Xe=(Mt*bt-jt*X)/At*q*E/2,Ho=255*(.66+.48*Math.max(0,(.59*Jt+.61*Xe+.53)/Math.sqrt(Jt*Jt+Xe*Xe+1))),zr=Q[Z]*Ho,Mo=Q[Z+1]*Ho,To=Q[Z+2]*Ho;for(let eo=Bt;eo<=Ut;eo++)for(let ko=St;ko<=Tt;ko++){let qa=ko+.5-ct,ja=eo+.5-ht,Ir=(qa*ft-ja*X)/At;if(Ir<0||Ir>1)continue;let Vs=(Mt*ja-Kt*qa)/At;if(Vs<0||Vs+Ir>1)continue;let Xo=S*eo+ko,Ca=wt+jt*Ir+bt*Vs;V[Xo]<=Ca||(V[Xo]=Ca,_.data[4*Xo]=zr,_.data[4*Xo+1]=Mo,_.data[4*Xo+2]=To,_.data[4*Xo+3]=255)}}r.putImageData(_,0,0)}}}var je=class{surface=n("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=n("viewer");spin=n("spin");preview=l("still");chooser=n("viewer-choice");constructor(){i("closer").onclick=()=>this.scale(1.17),i("farther").onclick=()=>this.scale(1/1.17),i("initial").onclick=()=>this.reset(),i("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},i("district").onclick=()=>this.show(!0),i("places").onclick=()=>this.show(!0),n("place-note").textContent=m.places.caption,i("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(n("model-area")),this.bind()}bind(){let t=this.surface;t.onpointerdown=r=>{r.button===0&&(t.setPointerCapture(r.pointerId),this.pointers.set(r.pointerId,{x:r.clientX,y:r.clientY}))},t.onpointermove=r=>{let d=this.pointers.get(r.pointerId);if(!d)return;let b={x:r.clientX,y:r.clientY};if(this.pointers.size===1)this.view.yaw+=(b.x-d.x)*.011,this.view.pitch=u(this.view.pitch+(b.y-d.y)*.009,-.18,1.53),this.requestDraw();else{let v=[...this.pointers.values()].find(k=>k!==d);v&&this.scale(Math.hypot(b.x-v.x,b.y-v.y)/Math.max(1,Math.hypot(d.x-v.x,d.y-v.y)))}this.pointers.set(r.pointerId,b)},t.onpointercancel=t.onpointerup=t.onlostpointercapture=r=>{this.pointers.delete(r.pointerId)},t.onwheel=r=>{r.preventDefault(),this.scale(Math.exp(-u(r.deltaY,-150,150)*.002))},t.onkeydown=r=>{if(r.key==="ArrowLeft")this.view.yaw-=.22;else if(r.key==="ArrowRight")this.view.yaw+=.22;else if(r.key==="ArrowDown")this.view.pitch=u(this.view.pitch+.14,-.18,1.53);else if(r.key==="ArrowUp")this.view.pitch=u(this.view.pitch-.14,-.18,1.53);else if(r.key==="+"||r.key==="=")this.scale(1.17);else if(r.key==="-")this.scale(1/1.17);else if(r.key==="Home")this.reset();else return;r.preventDefault(),this.requestDraw()},t.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let t=this.surface.cloneNode(!1);this.surface.replaceWith(t),this.surface=t,this.bind(),this.engine=we(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let t=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(t)try{this.engine=te(this.surface,t)}catch{this.fallback()}else this.engine=we(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(t){this.view.zoom=u(this.view.zoom*t,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let t=this.surface,r=this.engine.kind==="webgl2"?28e5:134e4,d=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(r/(t.clientWidth*t.clientHeight))),b=Math.round(t.clientWidth*d),v=Math.round(t.clientHeight*d);t.width!==b&&(t.width=b),t.height!==v&&(t.height=v),this.engine.render(this.view),t.dataset.angle=this.view.yaw.toFixed(5),t.dataset.zoom=this.view.zoom.toFixed(3)}))}show(t){this.contextView=t;let r=t||!this.mesh;this.surface.hidden=r,n("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",r),this.preview.hidden=!r;let d=t&&m.places.entries.includes(this.key);this.container.classList.toggle("places",d),n("place-note").hidden=!d,d?(this.preview.src=L("landmarks.webp"),this.preview.alt=m.places.alt,this.spin.textContent=""):t?(this.preview.src=L(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(m.districts[this.key])} год`):(r&&(this.preview.alt="Модель на нейтральном фоне",m.models[this.key]?this.preview.src=U(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),c(i("district"),t&&!d),c(i("places"),d),c(i("rotate"),!t)}failed=!1;async set(t,r,d){this.study=r,this.row=d;let b=++this.revision;this.key=t,this.mesh=void 0;let v=Object.hasOwn(m.districts,t),k=m.places.entries.includes(t);this.failed=!1,i("district").hidden=!v,i("places").hidden=!k,this.chooser.hidden=!v&&!k,this.preview.onerror=()=>{b===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(v&&this.contextView&&!this.container.classList.contains("places"));try{let T=r?r(t,d):await Xt(t);if(this.revision!==b)return;this.init().upload(T),this.mesh=T,this.surface.dataset.key=t,this.reset(),this.show(this.contextView)}catch{this.revision===b&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(t){this.container.classList.toggle("wide",t);for(let r of f("story").querySelectorAll(".top, .story-track, .locator, #story-text"))r.inert=t;g(i("screen"),t?"Свернуть модель":"Развернуть модель"),i("screen").replaceChildren(A(t?"close":"expand")),t&&i("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Ce=0,Be=-1,He=0,cr=0,No="",Oo=new je,Me=f("story"),mo=a("history"),ln=0;function qi(t){let r=y.findIndex(b=>b>=t[1]&&b<t[2]),d=r;if(r>=0)for(;d<x&&y[d+1]<t[2];)d++;return[r,d]}function ws(t,r){let[d,b]=qi(t);return d<0?r:u(r,d,b)}function Ms(){let t=Vi();if(No)t.set("object",No);else if(Ce){let r=ot(Ce)[0];t.set("object",m.sites[r]?r:String(Ce)),t.set("year",String(y[Be]))}return t}function ji(t){let r=n("related"),d=n("related-links");r.hidden=t.length===0,d.replaceChildren();for(let b of t){let v=w("button",m.models[b].name);v.dataset.target=b,v.append(A("right")),v.onclick=()=>{Ci(b)},d.append(v)}}function Ci(t,r=kt[Rt]){return Object.hasOwn(m.essays,t)?Ui(t):fn(m.sites[t].row,r,!0)}function Bi(){f("directory").open&&f("directory").close(),n("share-state").replaceChildren(),i("share").hidden=m.offline,g(i("share"),"Скопировать ссылку"),$o("story"),n("notes").scrollTop=0,n("story-body").scrollTop=0}async function Ui(t){let r=m.essays[t],d=hn();o?.stop();try{if(await at(),go!==d)return;++He,clearTimeout(ln),Ce=0,cr=0,Be=-1,No=t,Me.classList.add("essay"),n("order-action").hidden=!0,i("city-focus").hidden=!0,n("story-type").textContent=r.category,n("story-title").textContent=m.models[t].name,n("duration").textContent="Иллюстрация вне карты",n("fact").textContent=r.lead,n("dimensions").textContent="",n("approximation").textContent=r.note,n("phases").hidden=!0,n("phases").replaceChildren();let b=n("essay-text");b.replaceChildren(),b.hidden=!1;for(let[v,k]of r.sections)b.append(w("h3",v),w("p",k));ji(r.related),n("accuracy").open=!0,z(n("references"),[...r.sections.flatMap(([,,v])=>v),...m.places.entries.includes(t)?m.places.references:[]]),Bi(),yo(Ms()),Oo.set(t)}catch{if(go!==d)return;f("directory").open?n("count").textContent=Vo:Oi(Vo)}}function lr(t,r){if(y[r]>=2020&&t===$e&&ot(t)[0]===xs)return ir;if(y[r]>=2020&&t===Je&&ot(t)[0]===vs)return ys;if(y[r]<2026&&_e.has(ot(t)[0]))return dc}function Ni(t,r){No="",i("city-focus").hidden=!m.city,Me.classList.remove("essay"),n("essay-text").hidden=!0,n("essay-text").replaceChildren();let d=ot(t),b=d[0],v=m.models[b],[k,T,M]=Y0(d),R=lr(t,r),S=R===ys,E=m.sites[b]?"Архитектура и памятники":d[6]==="survey"?"По контуру карты":m.landscape[d[6]]?.[2]??ks[d[6]][0];n("story-type").textContent=`${E} · № ${t}`,n("story-title").textContent=S?Si:R===ir?zi:un(d),ji(m.related[b]??[]),n("fact").textContent=k,n("approximation").textContent=T,n("duration").textContent=`В модели ${Xi(d)}`,n("dimensions").textContent=v?`Габариты модели ${v.size.map(h).join(" × ")} м.`:"";let _=n("references");if(z(_,M),d[8]){let K={n:"node",r:"relation",w:"way"}[d[8][0]];K&&I(_,`Место на OpenStreetMap · ${d[8]}`,`https://www.openstreetmap.org/${K}/${d[8].slice(1)}`)}S&&(n("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",n("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.",I(_,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),I(_,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/")),R===ir&&(n("fact").textContent="Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.",n("approximation").textContent="Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.",n("duration").textContent="Современный облик в атласе с 2020 года.",I(_,"Архитектурное бюро ДК · фотографии и план","https://www.dainov-dk.ru/ru/projects/39"));let V=n("phases");V.replaceChildren();let j=lt(t);if(V.hidden=j.length<2,!V.hidden)for(let K of j){let et=ot(K),Z=w("button",String(et[1]));g(Z,`${un(et)} · ${et[1]}`),c(Z,t===K),Z.onclick=()=>{fn(K,F(et[1]),!0)},V.append(Z)}let q=i("first"),Y=i("last"),[H,Q]=qi(d);q.hidden=H<0,Y.hidden=Q<0||Q===H,q.hidden||(q.textContent=`Первый · ${y[H]}`),Y.hidden||(Y.textContent=`Последний · ${y[Q]}`),q.onclick=()=>{bo(H)},Y.onclick=()=>{bo(Q)},cr=t,Oo.set(b,lr(t,r),t)}function Ts(t){P(mo,t),i("prior").disabled=t<=0,i("following").disabled=t>=x}async function bo(t,r=Ce){if(!r||!Me.open)return;clearTimeout(ln);let d=++He,b=u(t,0,x),v=y[b];Ts(b),n("order-action").hidden=!0;let k=gt(r,b),T=k??r;i("city-focus").disabled=!0,n("visibility").textContent=`Карта ${v} года…`;try{let M=await o.inspect(T,b);if(d!==He||!Me.open)return;if(!M)throw new Error("Cannot display this date");i("city-focus").disabled=!1;let R=ws(ot(T),b);if(n("city-focus-label").textContent=R===b?"Показать на 3D-карте":`Показать на 3D-карте · ${y[R]} год`,(cr!==T||Oo.study!==lr(T,b))&&Ni(T,b),n("order-action").hidden=!k||!R0(m,W,T),Ce=T,Be=b,g(i("share"),"Скопировать ссылку"),n("share-state").textContent="",yo(Ms()),k)n("visibility").textContent=`${v} год · объект на 3D-карте`;else{let S=lt(T),E=v<ot(S[0])[1],_=v>=ot(S[S.length-1])[2];n("visibility").textContent=E?`В ${v} году объекта ещё нет.`:_?`В ${v} году этого объекта уже нет.`:`В ${v} году на этом месте перерыв между постройками.`}}catch{if(d!==He)return;n("visibility").textContent=Vo,Be>=0&&Ts(Be),i("city-focus").disabled=Be<0}}async function fn(t,r,d=!1){let b=hn();o?.stop();try{if(await at(),go!==b)return;t=W.redirects[t]??t;let v=ot(t),k=r;if(k<0&&(k=kt[Rt]),d&&(k=ws(v,k)),go!==b)return;(!Me.open||No)&&(Ce=t,Be=k,Ni(t,k)),Bi(),await bo(k,t)}catch{if(go!==b)return;f("directory").open?n("count").textContent=Vo:Oi(Vo)}}function $0(t){i("city-focus").onclick=()=>{if(!Ce||Be<0)return;let r=Ce,d=ws(ot(r),Be);Me.addEventListener("close",()=>t(r,d),{once:!0}),Me.close()},Me.addEventListener("cancel",r=>{Oo.expanded()&&(r.preventDefault(),Oo.expand(!1))}),Me.addEventListener("close",()=>{Me.open||(o?.stop(),He++,hn(),clearTimeout(ln),Oo.close(),No="",Me.classList.remove("essay"),Ce=0,cr=0,Be=-1,yo())}),mo.oninput=()=>{let r=mo.valueAsNumber;He++,o?.stop(),i("city-focus").disabled=!0,Ts(r),n("visibility").textContent=`Год ${y[r]}`,clearTimeout(ln),ln=window.setTimeout(()=>{bo(r)},90)},mo.onchange=()=>{bo(mo.valueAsNumber)},i("prior").onclick=()=>{bo(mo.valueAsNumber-1)},i("following").onclick=()=>{bo(mo.valueAsNumber+1)},i("share").onclick=async()=>{let r=He,d=Ms(),b=location.origin+location.pathname+"#"+d.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(b),r!==He)return;n("share-state").textContent="Ссылка на этот объект скопирована.",g(i("share"),"Ссылка скопирована")}catch{if(r!==He)return;let v=n("share-state"),k=w("input");k.value=b,k.readOnly=!0,k.setAttribute("aria-label","Ссылка на объект"),v.replaceChildren(k),k.focus(),k.select()}}}var kt={a:0,b:x},Rt="b",go=0;function hn(){return++go}function dn(t,r,d){y.includes(t)&&y.includes(r)&&(kt.a=F(t),kt.b=F(r)),Rt=d}var Vo="Не удалось загрузить данные. Попробуйте ещё раз.";function $o(t){o?.stop(),go++;let r=f(t);r.open||r.showModal()}function Oi(t){me(t)}function Vi(){let t=y[kt.a],r=y[kt.b],d=new URLSearchParams;return d.set("compare",`${t},${r}`),Rt==="a"&&d.set("active","a"),o?.save(d),d}function yo(t=Vi()){let r=`#${t.toString().replaceAll("%2C",",")}`;!m.offline&&location.hash!==r&&history.replaceState(null,"",r)}function $i(t){let r=m.timeline[0];for(let d of m.timeline){if(d[0]>t)break;r=d}return r}function Gi(t){return o.choose(u(t,0,x))}function Hi(){n("dates-side").textContent=`3D-карта · ${y[kt[Rt]]}`;let t=a("jump");t.value=String(y[kt[Rt]]),n("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let r=n("event-list");r.replaceChildren();let d;for(let[b,v]of m.timeline){let k=w("button");k.append(w("b",String(b)),w("span",v)),k.onclick=()=>{f("events").close(),Gi(F(b))},b<=y[kt[Rt]]&&(d=k),r.append(k)}d?.setAttribute("aria-current","true"),$o("events"),n("events").querySelector(".dialog-body")?.scrollTo(0,0)}function G0(){a("jump").oninput=()=>{let t=a("jump").valueAsNumber;n("nearest").textContent=Number.isFinite(t)&&t>=1010&&t<=2026?`Откроется карта ${y[F(t)]} года.`:"Выберите год с 1010 по 2026."},n("go").onsubmit=t=>{t.preventDefault();let r=F(a("jump").valueAsNumber);f("events").close(),Gi(r)}}var ks={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},un=t=>W.houses[t[0]]?.[0]??(t[6]==="lyceum"?"Демидовский лицей":m.models[t[0]]?.name??"Объект"),Xi=t=>t[2]>2026?`с ${t[1]} года`:`${t[1]}–${t[2]-1}`,As=t=>t.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),H0=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),Wi={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},X0={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function W0(){let t=new Map;return W.objects.forEach((r,d)=>{!r||!Object.hasOwn(m.landscape,r[6])||(t.has(r[6])||t.set(r[6],[]),t.get(r[6]).push(d))}),t}function Y0(t){let r=t[0],d=W.houses[r],b=m.landscape[t[6]];if(b)return[b[2],b[3],b[4]];if(m.stories[r])return m.stories[r];if(d){let[,M,R,S,E,_,V,j,q]=d,Y={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(E?j==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+R+(V?" по данным карты":" по оценке")+". Высота стен "+h(M)+" м"+(_?" по данным карты":" по расчёту")+". Крыша "+(Y[S]??S)+(q?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",j]]}let[,v,k]=ks[t[6]],T=t[6]==="tree"||t[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[v,T,k]}var fr="sites",hr=36,Es=0,Yi=new Map;function K0(t,r){let d=Yi.get(t);if(d)return d;let b=As([un(r),r[0],r[8],ks[r[6]]?.[0],m.landscape[r[6]]?.[2],Wi[r[0]],X0[r[7]]].join(" "));return Yi.set(t,b),b}function Ki(t,r,d,b){let v=w("button",void 0,"item");if(m.models[t]){let T=w("img");T.alt="",T.width=132,T.height=88,T.loading="lazy",T.src=U(t),v.append(T)}else v.append(w("span",`№ ${b}`,"overline"));let k=w("span",r,"name");return k.append(w("small",d)),v.append(k,A("right")),v}function Z0(t,r){if(typeof t=="string"){let T=Ki(t,m.models[t].name,m.essays[t].category);return T.dataset.essay=t,T.onclick=()=>{Ci(t)},T}let d=ot(t),b=lr(t,r),v=b===ys?Si:b===ir?zi:un(d),k=Ki(d[0],v,`${Xi(d)} · № ${t}`,t);return k.dataset.row=String(t),k.onclick=()=>{fn(t,r,!0)},k}async function dr(t=!0){let r=++Es,d=kt[Rt],b=fr,v=n("rows"),k=n("count");i("more").hidden=!0,t&&(hr=36,n("matches").scrollTop=0,v.replaceChildren());for(let T of document.querySelectorAll("[data-filter]"))c(T,T.dataset.filter===fr);k.textContent="Открываем каталог…";try{await at();let T=W;if(r!==Es||!f("directory").open)return;let M=As(a("search").value),R=M&&/^\d+$/.test(M)?Number(M):0,S=M.split(" ").filter(Boolean).map(Z=>H0.get(Z)??Z),E=Z=>S.every(ct=>Z.includes(ct)),_=[],V=y[d]<2020?null:j0(M)&&T.objects[Je]?.[0]===vs?Je:B0(M)&&T.objects[$e]?.[0]===xs?$e:null,j=Z=>{if(T.redirects[Z]){if(!R)return;Z=T.redirects[Z]}let ct=T.objects[Z];if(ct&&!(b==="frame"&&!mt(Z,y[d]))&&!(R&&Z!==(T.redirects[R]??R))){if(!R&&S.length){let ht=K0(Z,ct);if(!E(ht)&&Z!==V)return}_.push(Z)}},q=S.length>0&&!R,Y=(Z,ct)=>ot(Z)[1]-ot(ct)[1];if(b==="sites"&&!R){for(let{row:Z}of Object.values(m.sites))j(Z);if(V&&j(V),S.length){let Z=new Set;for(let[ct,ht]of W0())for(let wt of ht){let Mt=ct+"/"+ot(wt)[0];Z.has(Mt)||(Z.add(Mt),j(wt))}}q&&_.sort(Y)}else if(R)j(R);else{for(let ct=1;ct<T.objects.length;ct++)j(ct);let Z=ct=>{let ht=ot(ct);return m.sites[ht[0]]?0:ht[6]==="survey"?1:ht[6]==="grove"?3:2};_.sort((ct,ht)=>{let wt=Z(ct);return wt-Z(ht)||(q&&wt===0?Y(ct,ht):0)})}let H=b==="frame"||R?[]:Object.keys(m.essays).filter(Z=>E(As([m.models[Z].name,m.essays[Z].category,Wi[Z]].join(" ")))),Q=q&&b==="sites"?[..._,...H]:[...H,..._],K=Q.length;k.textContent=K?`Найдено ${h(K)}${b==="frame"&&d>=0?` · ${y[d]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let et=document.createDocumentFragment();for(let Z of Q.slice(0,hr))et.append(Z0(Z,d));v.replaceChildren(et),i("more").hidden=K<=hr}catch{r===Es&&(k.textContent=Vo)}}function Zi(t=""){fr="sites";let r=a("search");r.value=t,$o("directory"),dr()}function J0(){i("locate").onclick=()=>Zi(),a("search").oninput=()=>{dr()},i("more").onclick=()=>{hr+=36,dr(!1)};for(let t of document.querySelectorAll("[data-filter]"))t.onclick=()=>{fr=t.dataset.filter??"sites",dr()}}var Rs=["map","walk","run","fly"],Ji=Rs.slice(1),Qi=6,ta=1500;function Yt(t){return t.mode==="walk"||t.mode==="run"}function ea(t,r=!1){return t.mode==="run"||r?5:2.9}var pn={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Ss(t,r){return{...pn,tilt:t<r*.8?47:pn.tilt}}var mn=Math.PI/180,ur=t=>Math.sin(mn*t),pr=t=>Math.cos(mn*t);function bn(t,r){let[d,b]=r.origin,[v,k]=r.grid;return t.x=u(t.x,d+6,d+(v-1)*r.cell-6),t.y=u(t.y,b+6,b+(k-1)*r.cell-6),t.heading=(t.heading%360+540)%360-180,t.tilt=u(t.tilt,t.mode==="map"?12:-77,Yt(t)?74:90),t.distance=t.mode==="fly"?u(t.distance,Qi,ta):u(t.distance,18,7200),t}function Fs(t,r,d=pn){let b=t?.split(",");if(!b||b.length!==6||!b.every(_=>/^-?\d{1,5}(\.\d{1,4})?$/.test(_)))return{...d};let[v,k,T,M,R,S]=b.map(Number),E=Rs[S];return E?bn({x:v,y:k,distance:T,heading:M,tilt:R,mode:E},r):{...d}}function mr(t){return[t.x,t.y,t.distance,t.heading,t.tilt,Rs.indexOf(t.mode)].map(r=>Math.round(r*100)/100).join(",")}function br(t,r,d){let b=ur(t.heading),v=pr(t.heading),k=ur(t.tilt),T=pr(t.tilt),M=[b*T,v*T,-k],R=[v,-b,0],S=[b*k,v*k,T],E=t.mode==="map",_=E?t.distance:0,V=t.x-_*M[0],j=t.y-_*M[1],q=Yt(t)&&t.tier==="deck"?Math.max(_t.top,r.level(t.x,t.y)):Math.max(0,r.level(t.x,t.y)),Y=E?Math.max(q+Math.min(11,_*.09)+_*k,r.level(V,j)+2):q+(Yt(t)?1.72:t.distance),H=(E?.41:.57)*Math.max(1,Math.min(1.7,.87/d));return{eye:[V,j,Y],right:R,up:S,forward:M,horizontal:H*d,vertical:H,near:E?Math.max(.35,_*.005):.14,far:15e3}}function Q0(t,r,d,b){let v=r-t.eye[0],k=d-t.eye[1],T=b-t.eye[2],M=S=>S[0]*v+S[1]*k+S[2]*T,R=M(t.forward);return{x:.5+M(t.right)/(2*R*t.horizontal),y:.5-M(t.up)/(2*R*t.vertical),depth:R}}function Ps(t,r,d,b){let v=(d*2-1)*t.horizontal,k=(1-b*2)*t.vertical,T=t.forward.map((_,V)=>_+v*t.right[V]+k*t.up[V]);if(T[2]>-.1)return;let[M,R,S]=t.eye,E=-S/T[2];for(let _=0;_<4;_++)E=(Math.max(0,r.level(M+E*T[0],R+E*T[1]))-S)/T[2];if(!(E<=0||E>t.far))return{x:M+E*T[0],y:R+E*T[1]}}function vo(t,r,d){let b=ur(t.heading),v=pr(t.heading);t.x+=r*v+d*b,t.y+=d*v-r*b}function tl(t,r,d,b,v=.5,k=.5){let T=Ps(br(t,r,d),r,v,k);t.distance=u(t.distance*b,18,7200);let M=Ps(br(t,r,d),r,v,k);T&&M&&(t.x+=T.x-M.x,t.y+=T.y-M.y)}var zs=new TextDecoder("utf-8",{fatal:!0});function xt(t){if(!t)throw new Error("Повреждены данные 3D-карты")}function el(t,r){let d=new DataView(r).getUint32(0,!0);xt(d%4===0&&d+4+4*t.count*(13+t.eras.length)===r.byteLength);let b=JSON.parse(zs.decode(new Uint8Array(r,4,d))),v=new Float32Array(r,4+d);xt(b.format===t.format&&v.every(Number.isFinite)&&b.binding.length===3&&b.binding[0]===m.world&&b.binding[1]===m.catalogue&&b.binding[2]===m.assets["profiles.bin"]&&b.dates.length===y.length&&b.extra.length+m.count===t.count&&Object.keys(b.houses).length+m.blocks===t.blocks);for(let[T,M,R,S,E]of b.dates){xt(t.eras.includes(T)&&t.seasons.includes(M)&&t.seasons.includes(R)&&Number.isFinite(S)&&S>=0&&S<=1&&E.length<100);for(let[_,V,j]of E)xt(Number.isInteger(_)&&_>0&&_<=m.count&&ot(_)[6]==="navigation"&&Number.isFinite(V)&&Number.isFinite(j))}for(let T of b.extra){let[M,R,S]=T;xt(T.length===11&&Number.isInteger(R)&&Number.isInteger(S)&&R>=1010&&R<S&&S<=2027&&(T[6]==="tree"&&M==="tilia"||T[6]==="survey"&&Object.hasOwn(b.houses,M)))}let k=new Set;for(let T of t.quarters){let M=b.quarters[T];xt(M.length>0&&Object.hasOwn(m.assets,`city3d-tile-${T}.bin`));for(let R of M){xt(Number.isInteger(R)&&R>0&&R<=t.count&&!k.has(R));let S=R<=m.count?ot(R)[0]:b.extra[R-m.count-1][0];xt(Object.hasOwn(W.houses,S)||Object.hasOwn(b.houses,S)&&b.houses[S][9]===`city3d-tile-${T}.bin`),k.add(R)}}return xt(k.size===t.blocks),{plan:b,fields:v}}function oa(t,r,d,b){let[v,k]=t.grid;xt(d.byteLength===v*k*2);let T=new Int16Array(d),M=new Float32Array(T.length),R=0;for(let E=0;E<M.length;E++){R=(E%v===0?0:R)+T[E];let _=R*.01+(b?.values[E]??0);xt(_>=-100&&_<=300),M[E]=_}return{era:r,values:M,level:(E,_)=>{let V=(E-t.origin[0])/t.cell,j=(_-t.origin[1])/t.cell;if(V<0||V>=v-1||j<0||j>=k-1)return-20;let q=Math.floor(V),Y=Math.floor(j),H=Y*v+q,Q=V-q,K=j-Y;return(M[H]*(1-Q)+M[H+1]*Q)*(1-K)+(M[H+v]*(1-Q)+M[H+v+1]*Q)*K}}}var ol={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},nl=[0,1,3,3,2,0];function gr(t,r,d=!1){let{count:b,origin:v,size:k,parts:T}=Pt(t),M=new Float32Array(b*4),R=new Uint32Array(M.buffer),S=0;for(let{points:_,rgbm:V}of T){let j=r.get(V);xt(j!==void 0);let q=d&&j===5;q&&xt(_.length%18===0);let Y=V&16777215|(q?11:j)<<24;for(let H=0;H<_.length;H+=3)M[S++]=v[0]+k[0]*(_[H]/65535),M[S++]=v[1]+k[1]*(_[H+1]/65535),M[S++]=v[2]+k[2]*(_[H+2]/65535),R[S++]=q?Y|nl[H/3%6]<<28:Y}let E=Math.hypot(...v.map((_,V)=>Math.max(Math.abs(_),Math.abs(_+k[V]))));return xt(E>0&&E<2e3),{data:M,radius:E,top:v[2]+k[2],bottom:v[2]}}function Is(t,r){let d=r.reduce((k,T)=>k+(t.get(ot(T)[0])?.data.length??0)/4,0),b=new Float32Array(d*5),v=0;for(let k of r){let T=ot(k)[0],M=t.get(T);xt(M),(k===Je&&T===vs||k===$e&&T===xs||Xn.has(T))&&(b.facades??=[]).push({id:k,start:v/5,end:v/5+M.data.length/4});for(let R=0;R<M.data.length;R+=4)b[v++]=M.data[R],b[v++]=M.data[R+1],b[v++]=M.data[R+2],b[v++]=M.data[R+3],b[v++]=k}return b}var rl=class V0{constructor(r,d,b,v,k){this.meta=r,this.plan=d,this.fields=b,this.base=v;for(let[S,E]of Object.entries(d.palette)){xt(/^[0-9a-f]{8}$/.test(S));let _=S.match(/../g)??[];this.palette.set(Number.parseInt(_.reverse().join(""),16),ol[E]??0)}let{base:T,overview:M}=JSON.parse(zs.decode(k)),R=new Map;for(let S=1;S<=r.count;S++){let E=S>m.count?d.extra[S-m.count-1][0]:ot(S)[0];if(Xn.has(E)&&(xt(!this.summerRows.has(E)),this.summerRows.set(E,S)),this.forms.has(E)||(xt(Object.hasOwn(T,E)),this.forms.set(E,gr($(T[E]),this.palette))),W.redirects[S]||Object.hasOwn(W.houses,E)||Object.hasOwn(d.houses,E))continue;let _=R.get(E)??[];_.push(S),R.set(E,_)}for(let[S,E]of R){let _=this.forms.get(S);xt(_&&Object.hasOwn(m.assets,`mesh-${S}.bin`)),this.groups.push({key:S,rows:E,form:_,coarse:Object.hasOwn(M,S)?gr($(M[S]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(S)||["tree","garden","grove","avenue"].includes(ot(E[0])[6])})}this.tiles=new Map(r.quarters.map(S=>[S,d.quarters[S]])),xt(Object.keys(T).length===this.forms.size&&Object.keys(M).every(S=>R.has(S))),yt(d.extra,d.houses)}meta;plan;fields;base;groups=[];summerRows=new Map;forms=new Map;tiles;palette=new Map;static async load(r,d){let b=m.city;xt(b?.format==="Y3D1"&&b.grid.every(E=>Number.isInteger(E)&&E>1&&E<=4096)&&b.count>=m.count&&b.count<=1e5&&b.cell>0&&b.cell<=20);let v=b.eras[b.eras.length-1],[k,T,M]=await Promise.all([tt("city3d-layout.bin",r,d),tt("city3d-forms.bin",r,d),tt(`city3d-land-${v}.bin`,r,d),at()]);r.throwIfAborted();let{plan:R,fields:S}=el(b,k);return new V0(b,R,S,oa(b,v,M),T)}async detail(r,d){let b=await tt(r,d);if(r.startsWith("mesh-"))return gr(b,this.palette).data;let v=Number(r.slice(12,-4)),k=this.tiles.get(v),T=JSON.parse(zs.decode(b));xt(k&&Object.keys(T).length===k.length);let M=new Map;for(let R of k){let S=ot(R)[0];xt(Object.hasOwn(T,S)),M.set(S,gr($(T[S]),this.palette,!0))}return Is(M,k)}epoch(r,d,b){let[v,k,T,M,R]=this.plan.dates[r];xt(v===d.era);let S=this.meta.count,E=this.fields,_=this.meta.eras.indexOf(v)+13,V=sa(y[r]),j=O0(y[r],V,this,ot),q=new Float32Array(Math.ceil(((j?.count??S)+1)/256)*4096);for(let Q=0;Q<S;Q++){let K=Q+1,et=ot(K),Z=K*16;q[Z]=E[Q],q[Z+1]=E[S+Q],q[Z+2]=E[_*S+Q],q[Z+3]=E[2*S+Q];for(let ct=0;ct<3;ct++)q[Z+4+ct]=E[(3+ct)*S+Q],q[Z+8+ct]=E[(6+ct)*S+Q],q[Z+12+ct]=E[(9+ct)*S+Q];q[Z+7]=E[12*S+Q],q[Z+11]=W.redirects[K]||!mt(K,y[r])?et[2]:et[1],q[Z+15]=et[2]}for(let[Q,K]of this.plan.growth){let et=K[r];if(et)for(let Z=4;Z<=6;Z++)q[Q*16+Z]*=et}for(let[Q,K,et]of R)q[Q*16]=K,q[Q*16+1]=et;b&&I0(q,ot,b.clearings),j?.apply(q,d);let Y=A0(this,y[r],q,d,m.sites,ot),H;if(y[r]<2026){let Q=new Ta(this,{index:r,positions:q,surface:d,park:j,summer:Y},void 0,!0),K=j?et=>ot(j.publicId(et)):ot;H=hc(j??this,y[r],V,q,d,K,Q)}return{forest:H,index:r,surface:d,covers:[k,T],blend:M,positions:q,gardens:V,summer:Y,park:j,gardenKey:V.join("/")+(j?"/vlas-modern":""),december:b}}async prepare(r,d,b){let v=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let{surface:M}of d)v.set(M.era,Promise.resolve(M.source??M));let k=new Map;for(let M of new Set(r)){let R=d.find(V=>V.index===M);if(R){k.set(M,Promise.resolve(R));continue}let S=this.plan.dates[M][0],E=v.get(S)??tt(`city3d-land-${S}.bin`,b).then(V=>oa(this.meta,S,V,this.base));v.set(S,E);let _=y[M]===2026?tt("city3d-december.bin",b).then(_0):void 0;k.set(M,Promise.all([E,_,Ao(y[M])?Yc(b):void 0]).then(([V,j,q])=>(b.throwIfAborted(),this.epoch(M,q?k0(this.meta,V,q.values,q.paving):V,j))))}let T=new Map(await Promise.all(Array.from(k,async([M,R])=>[M,await R])));return r.map(M=>{let R=T.get(M);return xt(R),R})}};function na([t,r]){return{x:(t.x+r.x)/2,y:(t.y+r.y)/2,span:Math.max(3,Math.hypot(t.x-r.x,t.y-r.y)),angle:Math.atan2(r.y-t.y,r.x-t.x)}}function gn(t){t.mode!=="map"&&(t.distance=t.mode==="fly"?Math.max(100,t.distance*1.6):Math.min(t.distance,260),t.mode="map",t.tilt=42)}function sl(t,r){let d=new Set,b=new Map,v=n("city-stick"),k=n("city-pins"),T=v.querySelector("span"),M={x:0,y:0},R=0,S=0,E,_=!1,V=0;function j(X){let ft=r.current();if(!ft||!m.city)return;let bt=ft.display.view,At=bt.mode;X(bt),At!=="map"&&bt.mode==="map"&&Mt(),bn(bt,m.city),r.move()}function q(X,ft){let bt=r.current();if(!bt)return;let{display:At,renderer:St}=bt;j(Tt=>{if(Tt.mode==="fly"){Tt.distance/=X;return}if(Yt(Tt)){X>1?gn(Tt):bt.streets?.move(Tt,0,.45*ea(Tt));return}let Bt=t.getBoundingClientRect(),Ut=At.layout==="side"?2:1,Jt=ft?(ft.x-Bt.left)/Bt.width*Ut:.5,Xe=ft?(ft.y-Bt.top)/Bt.height:.5;tl(Tt,St.surface(),Bt.width/Bt.height/Ut,X,Jt-Math.floor(Jt),Xe)})}function Y(X,ft){let bt=r.current();if(!bt)return;let{renderer:At,display:St}=bt,Tt=t.getBoundingClientRect(),Bt=Tt.width/(St.layout==="side"?2:1);j(Ut=>{let Jt=ft.x-X.x,Xe=ft.y-X.y;if(Ut.mode!=="map"||_){Ut.heading+=Jt*(Ut.mode==="map"?.28:-.25),Ut.tilt-=Xe*.2;return}let Os=At.surface(),Ho=br(Ut,Os,Bt/Tt.height),zr=ko=>Ps(Ho,Os,(ko.x-Tt.left)/Bt-V,(ko.y-Tt.top)/Tt.height),Mo=zr(X),To=zr(ft),eo=2*Ho.vertical*Ut.distance/Tt.height;Mo&&To&&Math.hypot(Mo.x-To.x,Mo.y-To.y)<Math.max(12,eo*Math.hypot(Jt,Xe)*9)?(Ut.x+=Mo.x-To.x,Ut.y+=Mo.y-To.y):vo(Ut,-Jt*eo,Xe*eo/Math.max(.22,Math.sin(mn*Ut.tilt)))})}t.oncontextmenu=k.oncontextmenu=X=>X.preventDefault(),t.onpointerdown=k.onpointerdown=X=>{if(!r.current()||X.button>2||b.size>=2)return;let ft=X.target instanceof HTMLButtonElement?X.target:void 0;if(ft&&X.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(X.pointerId),b.set(X.pointerId,{x:X.clientX,y:X.clientY}),b.size>1){E=void 0;return}_=X.button!==0||X.shiftKey,V=r.current()?.display.layout==="side"&&X.clientX-t.getBoundingClientRect().left>=t.clientWidth/2?1:0,E=_?void 0:{x:X.clientX,y:X.clientY,pin:ft}},t.onpointermove=X=>{let ft=b.get(X.pointerId);if(!ft)return;let bt={x:X.clientX,y:X.clientY};if(E&&Math.hypot(E.x-bt.x,E.y-bt.y)<5)return;E=void 0;let At=b.size===2?na([...b.values()]):void 0;if(b.set(X.pointerId,bt),!At)return Y(ft,bt);let St=na([...b.values()]),Tt=r.current();Tt&&!Yt(Tt.display.view)&&q(At.span/St.span,St),j(Bt=>{Bt.heading+=(At.angle-St.angle)/mn,Bt.tilt-=(St.y-At.y)*.25})},t.onpointerup=X=>{let ft=b.has(X.pointerId)&&b.size===1?E:void 0;if(b.delete(X.pointerId),E=void 0,ft){if(ft.pin)return ft.pin.click();let bt=t.getBoundingClientRect();r.pick((X.clientX-bt.left)/bt.width,(X.clientY-bt.top)/bt.height)}},t.onpointercancel=t.onlostpointercapture=X=>{b.delete(X.pointerId),E=void 0},t.onwheel=k.onwheel=X=>{if(!r.current()||X.ctrlKey&&X.deltaMode!==0)return;X.preventDefault();let ft=X.deltaMode===0?1:X.deltaMode===1?17:240;q(Math.exp(u(X.deltaY*ft*.0017,-.54,.54)),{x:X.clientX,y:X.clientY})};let H=()=>j(X=>{gn(X),X.tilt=X.tilt>=89.99?Ss(t.clientWidth,t.clientHeight).tilt:90}),Q=()=>j(X=>{X.heading=0}),K=()=>j(X=>Object.assign(X,Ss(t.clientWidth,t.clientHeight)));i("city-in").onclick=()=>q(.7),i("city-out").onclick=()=>q(1/.7),i("city-plan").onclick=H,i("city-north").onclick=Q,i("city-reset").onclick=K,i("city-left").onclick=()=>j(X=>{X.heading-=22.5}),i("city-right").onclick=()=>j(X=>{X.heading+=22.5}),i("city-up").onclick=()=>j(X=>{X.tilt-=12}),i("city-down").onclick=()=>j(X=>{X.tilt+=12});for(let X of Ji)i(`city-${X}`).onclick=()=>r.travel(X);let et=(...X)=>Number(X.some(ft=>d.has(ft)));function Z(X){let ft=r.current();if(!ft)return;let bt=M.x+et("KeyD","ArrowRight")-et("KeyA","ArrowLeft"),At=M.y+et("KeyW","ArrowUp")-et("KeyS","ArrowDown"),St=X/Math.max(1,Math.hypot(bt,At));j(Tt=>{if(Tt.heading+=(et("KeyE")-et("KeyQ"))*68*X,Tt.tilt+=(et("KeyF")-et("KeyR"))*46*X,Yt(Tt)){let Bt=ea(Tt,et("ShiftLeft","ShiftRight"));ft.streets?.move(Tt,bt*St*Bt,At*St*Bt)}else if(Tt.mode==="fly"){let Bt=et("PageUp")-et("PageDown");Tt.distance*=Math.exp(Bt*X);let Ut=u(Tt.distance*.55,12,240);vo(Tt,bt*St*Ut,At*St*Ut)}else vo(Tt,bt*Tt.distance*.46*St,At*Tt.distance*.46*St)})}function ct(X){if(R=0,!r.current()||document.querySelector("dialog[open]"))return Mt();!M.x&&!M.y&&!jt.some(ft=>d.has(ft))||(Z(u((X-S)/1e3,0,.12)),S=X,R=requestAnimationFrame(ct))}function ht(){R||(S=performance.now(),Z(.04),R=requestAnimationFrame(ct))}function wt(){M={x:0,y:0},T&&(T.style.transform="")}function Mt(){d.clear(),b.clear(),E=void 0,wt(),cancelAnimationFrame(R),R=0}function Kt(X){if(!v.hasPointerCapture(X.pointerId))return;let ft=v.getBoundingClientRect(),bt=X.clientX-ft.x-ft.width*.5,At=X.clientY-ft.y-ft.height*.5,St=Math.max(26,Math.hypot(bt,At));M={x:bt/St,y:-At/St},T&&(T.style.transform=`translate(${M.x*26}px,${-M.y*26}px)`),ht()}v.onpointerdown=X=>{v.setPointerCapture(X.pointerId),Kt(X)},v.onpointermove=Kt,v.onpointerup=v.onpointercancel=v.onlostpointercapture=wt;let jt=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",X=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&n("atlas-sections").matches(":popover-open")||X.defaultPrevented||X.metaKey||X.ctrlKey||X.altKey||n("city").hidden)return;let ft=r.current()?.display.view;if(X.key==="Escape")ft&&ft.mode!=="map"?r.travel("map"):r.exit();else{if(!ft||X.target instanceof HTMLInputElement)return;if(jt.includes(X.code)){if((X.code==="PageUp"||X.code==="PageDown")&&ft.mode!=="fly")return;if(d.has(X.code))return X.preventDefault();d.add(X.code),ht()}else if(X.code==="ShiftLeft"||X.code==="ShiftRight"){Yt(ft)&&d.add(X.code);return}else if(X.code==="KeyN")Q();else if(X.code==="KeyT")H();else if(X.code==="Digit0")K();else if(X.key==="+"||X.key==="="||X.code==="NumpadAdd")q(.8);else if(X.key==="-"||X.code==="NumpadSubtract")q(1.25);else if(X.key==="Enter"&&X.target===t)r.pick(.5,.5);else return}X.preventDefault()}),window.addEventListener("keyup",X=>d.delete(X.code)),window.addEventListener("blur",Mt),Mt}var ra=["a","b"],il=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function sa(t){return Object.keys(m.landscape).filter(r=>{let[d,b]=m.landscape[r];return d<=t&&t<b})}let ia=Object.entries(m.december).filter(([,t])=>t.model),aa=ia.map(([,t])=>t.model),al=new Map(Object.entries(m.december).map(([t,r])=>[r.camera.join(","),t]));function _s(t,r){let d=Fs(m.december[t].camera.join(","),m.city),b=Ct.clientWidth/Math.max(1,Ct.clientHeight)/(r==="side"?2:1);if(t==="square"&&b<1.39){let v=.41*b*u(.87/b,1,1.7);d.distance=Math.max(d.distance,76/v),d.x+=6,d.y-=8}else if(t==="firebird"&&b<.47){let v=u(5.55/(.9689999999999999*b)-13,0,17);d.x-=v*ur(d.heading),d.y-=v*pr(d.heading),d.tilt=-Math.atan(1.55/(13+v))/mn}return bn(d,m.city)}function ca(t,r){let d=mr(t);return al.get(d)??["square","firebird"].find(b=>mr(_s(b,r))===d)}function Ds(t){let r=n("winter-selection"),d=m.december[t];if(r.hidden=!d?.model,r.replaceChildren(),r.hidden)return;let b=w("button",d.title);g(b,"Подойти ближе · "+d.title),b.append(A("right")),b.onclick=()=>n("winter-stops").querySelector('[data-winter-look="'+t+'"]').click(),r.append(b,w("p",d.note))}function cl(t,r){let d=n("winter-tours"),b={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},v=E=>()=>{y[kt[Rt]]===2026&&(Ee(),f("city-spots").close(),t(_s(E,dt.layout)),Ct.focus({preventScroll:!0}))};for(let[E,_]of Object.entries(m.december)){if(_.parent)continue;let V=w("button",b[E]);V.dataset.winter=E,g(V,b[E]+" · "+_.title+" · декабрь 2026 года"),V.onclick=v(E),d.append(V);let j=w("button",_.title);j.append(A("right")),j.onclick=v(E);let q=w("section");q.append(j,w("p",_.note));let Y=w("div");Y.className="winter-looks";for(let[H,Q]of Object.entries(m.december)){if(Q.parent!==E)continue;let K=w("button",Q.title);K.prepend(A("place")),K.dataset.winterLook=H,K.title=Q.note,g(K,Q.title+" · "+Q.note),K.onclick=v(H),Y.append(K)}Y.childElementCount&&q.append(Y),n("winter-stops").append(q)}z(n("winter-sources"),$i(2026)[3]),z(n("sobornaya-sources"),Za);for(let[E,_,V,j,q,Y]of il){let H=w("button",E);H.prepend(A("place")),H.append(A("right")),H.onclick=()=>{f("city-spots").close(),t({...pn,x:_,y:V,distance:j,heading:q,tilt:Y})},n("city-stops").append(H)}i("city-places").onclick=()=>{let E=y[kt[Rt]];n("winter-places").hidden=E!==2026,n("winter-notes").open=!1,Ds(E===2026?ca(dt.view,dt.layout):void 0);let _=n("street-places"),V=zt?.epochs.find(H=>y[H.index]===E),j=zt?.layers.get(V)?.street?.visits??[];n("sobornaya-notes").hidden=!j.some(([H])=>H==="sobornaya"),_.hidden=!j.length,_.querySelector("details").open=!1,n("street-heading").textContent="Улицы на уровне глаз · "+E;let q=n("street-stops");q.replaceChildren();for(let[H,Q,K,et,Z,ct]of j){let ht=w("button",Q);ht.dataset.street=H,ht.prepend(A("walk")),ht.append(A("right")),ht.onclick=()=>{Ee(),f("city-spots").close(),t({x:K,y:et,distance:60,heading:Z,tilt:ct,mode:"walk"},!0),Ct.focus({preventScroll:!0})},q.append(ht)}n("garden-heading").textContent="Сады и улицы · "+E;let Y=n("garden-stops");Y.replaceChildren();for(let H of sa(E)){let[,,Q,K]=m.landscape[H],et=w("button",Q);et.title=K,et.dataset.garden=H,et.append(A("right")),et.onclick=()=>{f("city-spots").close(),t(Fs(m.gardenFocus[H].camera.join(","),m.city))};let Z=w("section");Z.dataset.area=H;let ct=w("details");ct.append(w("summary","История и источники"),w("p",K));let ht=w("div",void 0,"links");if(z(ht,m.landscape[H][4]),ct.append(ht),m.gardenFocus[H].walk){let wt=w("a","Прогулка по Стрелке · "+E);wt.href="/yaroslavl-walk#garden="+H+"&year="+E,ct.append(wt)}Z.append(et,ct),Y.append(Z)}$o("city-spots"),n("city-options").scrollTop=0};for(let E of[1010,1250,1500,1700,1800,1900,2026]){let _=w("span",String(E));_.style.left=`${100*F(E)/x}%`,n("city-ticks").append(_)}let k=n("city-seam"),T=E=>{let _=u(E,0,100);k.setAttribute("aria-valuenow",String(Math.round(_))),k.style.setProperty("--divide",`${_}%`),r(_)},M=()=>Number(k.getAttribute("aria-valuenow")),R=0,S=0;k.onpointerdown=E=>{k.setPointerCapture(E.pointerId),R=E.clientX,S=M()},k.onpointermove=E=>{k.hasPointerCapture(E.pointerId)&&T(S+100*(E.clientX-R)/n("city-map").clientWidth)},k.onkeydown=E=>{if(E.key==="ArrowLeft")T(M()-3);else if(E.key==="ArrowRight")T(M()+3);else if(E.key==="Home")T(0);else if(E.key==="End")T(100);else return;E.preventDefault(),E.stopPropagation()}}function yr(t,r){let{layout:d,active:b}=t;n("city").dataset.layout=d;let v=i("city-night");v.hidden=d==="one"?y[kt[b]]===2026:ra.every(M=>y[kt[M]]===2026),c(v,!!t.night);for(let M of["one","side","curtain"])c(i(`city-${M}`),d===M);for(let M of ra){let R=i(`city-${M}`);R.hidden=d==="one"&&M!==b,c(R,M===b);let S=R.querySelector("span"),E=R.querySelector("strong");S&&(S.textContent=d==="one"?"Год":M==="a"?"Слева":"Справа");let _=M===b?r:kt[M];E&&(E.textContent=String(y[_])),g(R,(d==="one"?"Выбрать дату":M==="a"?"Год слева":"Год справа")+" · "+y[_])}P(a("city-year"),r),i("city-prev").disabled=r<=0,i("city-next").disabled=r>=x;let[,k,T]=$i(y[r]);n("winter-tours").hidden=y[r]!==2026||y[kt[b]]!==2026,n("city-era").textContent=k,g(i("city-dates"),`Ключевые даты · ${k}. ${T}`)}function ll(t,r){let{view:d,layout:b,split:v}=t;if(!n("winter-tours").hidden){let j=ca(d,b),q=m.december[j]?.parent??j;for(let Y of n("winter-tours").querySelectorAll("button"))Y.dataset.winter===q?Y.setAttribute("aria-current","location"):Y.removeAttribute("aria-current")}let k=i("city-north").querySelector("svg");k&&(k.style.transform=`rotate(${-d.heading}deg)`);let T=d.mode==="map",M=d.mode==="fly";c(i("city-plan"),T&&d.tilt===90);for(let j of Ji)c(i(`city-${j}`),d.mode===j);n("city-stick").hidden=T;let R=i("city-in"),S=i("city-out"),E=n("city-altitude");if(E.hidden===M&&(E.hidden=!M,R.replaceChildren(A(M?"altitude":"add")),S.replaceChildren(A(M?"altitude":"less")),g(R,M?"Подняться (+ или Page Up)":"Приблизить карту"),g(S,M?"Снизиться (− или Page Down)":"Отдалить карту")),M){let j=`${Math.round(d.distance)} м`;E.textContent!==j&&(E.textContent=j)}R.disabled=M?d.distance>=ta:!T||d.distance<=18,S.disabled=M?d.distance<=Qi:T&&d.distance>=7200;let _=n("city-metre");if(_.hidden=!T,T){let j=r.frame(t).vertical*2*d.distance/Math.max(1,r.canvas.clientHeight),q=10**Math.floor(Math.log10(j*90)),Y=q*([5,2,1].find(H=>H*q<=90*j)??1);_.style.width=`${Y/j}px`,_.textContent=Y>=1e3?`${h(Y/1e3)} км`:`${h(Y)} м`}let V=n("city-seam");V.hidden=b==="one",V.tabIndex=b==="curtain"?0:-1,V.setAttribute("aria-hidden",String(b!=="curtain")),V.setAttribute("aria-valuenow",String(Math.round(v))),V.setAttribute("aria-valuetext",`${Math.round(v)}% слева`),V.style.setProperty("--divide",`${b==="side"?50:v}%`)}var fl=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function hl(t,r,d,b){let v=n("city-pins"),{layout:k,view:T,active:M,split:R}=t;if(v.hidden||T.mode!=="map"||T.tilt<24||T.distance<225){v.replaceChildren();return}let S=d.frame(t),E=d.canvas.clientWidth,_=d.canvas.clientHeight,V=i("city-names").getBoundingClientRect().right,j=E<600?3:6,q=[];for(let[H,Q]of d.epochs.entries()){let K=y[Q.index],et=Q.positions,Z=k==="one"?M:H===0?"a":"b",ct=k==="side"?E/2:E*R/100,ht=H===1?ct:0,wt=H===0&&k!=="one"?ct:E,Mt=gt(t.selected,Q.index),Kt=fl.map(([jt,X])=>[m.sites[jt]?.row,X]);if(Mt){let jt=Kt.find(([X])=>X===Mt)?.[1]??un(ot(Mt));Kt.unshift([Mt,jt.length>27?`${jt.slice(0,26)}…`:jt])}for(let[jt,X]of Kt){if(!jt)continue;let ft=ot(jt);if(K<ft[1]||K>=ft[2])continue;let bt=jt*16;if(Q.summer&&(K<et[bt+11]||K>=et[bt+15]))continue;let At=(Q.summer?.get(ft[0])?.top??r.forms.get(ft[0])?.top??0)*et[bt+6],St=Q0(S,et[bt],et[bt+1],et[bt+2]+At);if(St.depth<60)continue;let Tt=St.x*(k==="side"?E*.5:E)+(k==="side"?ht:0),Bt=St.y*_,Ut=X.length*3.9+15;if(!(Tt-Ut<ht+10||Tt+Ut>Math.min(E-76,wt-10)||Bt<(Tt-Ut<V+10?128:68)||Bt>_-(E<616?157:115))&&!q.some(Jt=>Math.abs(Jt.x-Tt)<Ut+Jt.half+15&&Math.abs(Jt.y-Bt)<69)&&(q.push({id:jt,selected:jt===Mt,index:Q.index,side:Z,title:X,x:Tt,y:Bt,half:Ut}),q.filter(Jt=>Jt.side===Z).length>=j/(k==="one"?1:2)))break}}let Y=new Map(Array.from(v.querySelectorAll("button"),H=>[H.dataset.pin,H]));for(let{id:H,selected:Q,index:K,side:et,title:Z,x:ct,y:ht}of q){let wt=`${et}-${H}`,Mt=Y.get(wt)??w("button",Z);Mt.dataset.pin=wt,Mt.dataset.row=String(H),Mt.style.left=`${Math.round(ct)}px`,Mt.style.top=`${Math.round(ht)}px`,Mt.setAttribute("aria-current",String(Q)),g(Mt,`${Z} · ${y[K]}`),Mt.onclick=()=>b(H,K,et),Mt.isConnected||v.append(Mt),Y.delete(wt)}for(let H of Y.values())H.remove()}var xo=class{constructor(t,r,d,b){this.gl=t;let v=t.createProgram();xt(v),this.program=v;try{for(let[k,T]of[[t.VERTEX_SHADER,r],[t.FRAGMENT_SHADER,d]]){let M=t.createShader(k);xt(M);try{t.shaderSource(M,T),t.compileShader(M),t.attachShader(v,M)}finally{t.deleteShader(M)}}t.linkProgram(v),b?b.push(this):this.verify()}catch(k){throw t.deleteProgram(v),k}}gl;locations=new Map;program;verify(){let{gl:t,program:r}=this;if(t.getProgramParameter(r,t.LINK_STATUS))return;let d=(t.getAttachedShaders(r)??[]).filter(b=>!t.getShaderParameter(b,t.COMPILE_STATUS)).map(b=>t.getShaderInfoLog(b));throw new Error(d.join(`
`)||t.getProgramInfoLog(r)||"Pipeline")}at(t){return this.locations.has(t)||this.locations.set(t,this.gl.getUniformLocation(this.program,t)),this.locations.get(t)??null}use(t,r,d){let b=this.gl;b.useProgram(this.program),b.uniform3fv(this.at("eye"),t.eye),b.uniform3fv(this.at("rightAxis"),t.right),b.uniform3fv(this.at("upAxis"),t.up),b.uniform3fv(this.at("forwardAxis"),t.forward),b.uniform3fv(this.at("pivot"),r),b.uniform1f(this.at("span"),d);let{horizontal:v,vertical:k,near:T,far:M}=t;b.uniform4f(this.at("lens"),v,k,(M+T)/(M-T),-2*M*T/(M-T))}sampler(t,r,d){let b=this.gl;b.activeTexture(b.TEXTURE0+r),b.bindTexture(b.TEXTURE_2D,d),b.uniform1i(this.at(t),r)}};function yn(t,r=!1){let d=t.createTexture();xt(d),t.bindTexture(t.TEXTURE_2D,d);for(let b of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,b,t.CLAMP_TO_EDGE);for(let b of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,b,r?t.LINEAR:t.NEAREST);return d}function dl(t,r,d){let b=yn(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.R16F,r.grid[0],r.grid[1],0,t.RED,t.FLOAT,d.values),b}function ul(t,r,d){let b=yn(t),v=r.slice(),k=y[d];for(let T=0;T<r.length;T+=16){let M=r[T+11]<=k&&k<r[T+15];if(v[T+3]=0,M&&k===2026&&T/16<=m.city.count){let R=ot(T/16);v[T+3]=+(R[6]==="site")}v[T+11]=M?Math.cos(r[T+3]):2,v[T+15]=Math.sin(r[T+3]);for(let R=0;R<3;R++)v[T+8+R]=Math.sqrt(r[T+8+R]),v[T+12+R]=Math.sqrt(r[T+12+R])}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,1024,r.length/4096,0,t.RGBA,t.FLOAT,v),b}function vr(t,r){let d=yn(t,!0);try{return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,r),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),d}catch(b){throw t.deleteTexture(d),b}}var la=class{constructor(t,r,d){this.gl=t,this.size=r;let b=t.createFramebuffer();xt(b),this.buffer=b;try{t.bindFramebuffer(t.FRAMEBUFFER,b),this.attach(t,r,d)}catch(v){throw this.dispose(),v}finally{t.bindFramebuffer(t.FRAMEBUFFER,null)}}attach(t,r,d){this.depth=yn(t,d),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,r,r,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.depth,0),d?(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)):(this.color=yn(t),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,r,r,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.color,0)),xt(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE)}gl;size;buffer;depth;color;dispose(){this.depth&&this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function fa(t,r){let d=r?4:5,b=new Uint32Array(t.buffer,t.byteOffset,t.length),v=b.length/d;xt(v>0&&Number.isInteger(v)&&v%3===0);let k=2**Math.ceil(Math.log2(2*v)),T=new Uint32Array(k),M=new Uint32Array(b.length),R=v<65535?new Uint16Array(v):new Uint32Array(v),S=0;for(let _=0;_<v;_++){let V=_*d,j=0;for(let Y=0;Y<d;Y++)j=Math.imul(j^b[V+Y],2654435761);let q=(j^j>>>16)&k-1;for(;T[q];){let Y=(T[q]-1)*d,H=0;for(;H<d&&M[Y+H]===b[V+H];)H++;if(H===d)break;q=q+1&k-1}if(!T[q]){for(let Y=0;Y<d;Y++)M[S*d+Y]=b[V+Y];T[q]=++S}R[_]=T[q]-1}let E=M.subarray(0,S*d);return{packed:E,indices:R,bytes:E.byteLength+R.byteLength,facades:t.facades}}var wo=class{constructor(t,r,d){this.gl=t;let b=d?16:20,{packed:v,indices:k,bytes:T}=r instanceof Float32Array?fa(r,!!d):r;this.count=k.length,this.facades=r.facades;let M=t.createVertexArray(),R=t.createBuffer();xt(M&&R),this.vao=M,this.buffer=R,this.elements=t.createBuffer(),this.bytes=T,this.indexType=k.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,t.bindVertexArray(M),t.bindBuffer(t.ARRAY_BUFFER,R),t.bufferData(t.ARRAY_BUFFER,v,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.elements),t.bufferData(t.ELEMENT_ARRAY_BUFFER,k,t.STATIC_DRAW);for(let S=0;S<3;S++)t.enableVertexAttribArray(S);t.vertexAttribPointer(0,3,t.FLOAT,!1,b,0),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!1,b,12),d?(t.bindBuffer(t.ARRAY_BUFFER,d),t.vertexAttribPointer(2,1,t.FLOAT,!1,4,0),t.vertexAttribDivisor(2,1)):t.vertexAttribPointer(2,1,t.FLOAT,!1,b,16),t.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function ha(t,r,d,b){let v=[],k=Math.min(t-1,Math.max(0,Math.round(r))),T=M=>Math.max(1,Math.floor(Math.max(d*.43,Math.abs(M-k))/b));for(let M=k;M>0;M-=T(M))v.push(M);v.push(0),v.reverse();for(let M=k+T(k);M<t-1;M+=T(M))v.push(M);return k!==t-1&&v.push(t-1),v}function pl(t,r){let{forward:d,right:b,up:v,vertical:k,horizontal:T,eye:M}=t,S=[d,...[1,-1].flatMap(E=>[d.map((_,V)=>_*T+E*b[V]),d.map((_,V)=>_*k+E*v[V])])].map(([E,_,V])=>({nx:E,ny:_,bias:(E*(r.origin[0]-M[0])+_*(r.origin[1]-M[1])+V*((V>0?300:0)-M[2]))/r.cell}));return(E,_)=>{let V=0,j=r.grid[0]-1;for(let{nx:q,ny:Y,bias:H}of S){let Q=-(H+Y*(Y>0?_:E));if(q>0)V=Math.max(V,Q/q);else if(q<0)j=Math.min(j,Q/q);else if(Q>0)return}if(V<=j)return[V,j]}}var ml=class{constructor(t){this.gl=t,this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.UNSIGNED_SHORT,!1,4,0),t.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(t,r,d,b,v,k){let T=this.gl,M=k?15:36,R=ha(t.grid[0],(d-t.origin[0])/t.cell,v/t.cell,M),S=ha(t.grid[1],(b-t.origin[1])/t.cell,v/t.cell,M);this.count=(S.length-1)*(R.length*2+2);let E=new Uint16Array(this.count*2),_=0,V=pl(r,t);for(let j=1;j<S.length;j++){let q=V(S[j-1],S[j]);if(!q)continue;let Y=0,H=R.length-1;for(;Y+1<H&&R[Y+1]<q[0];)Y++;for(;H>Y+1&&R[H-1]>q[1];)H--;E[_++]=R[Y],E[_++]=S[j];for(let Q=Y;Q<=H;Q++){let K=R[Q];E[_++]=K,E[_++]=S[j],E[_++]=K,E[_++]=S[j-1]}E[_++]=R[H],E[_++]=S[j-1]}T.bindBuffer(T.ARRAY_BUFFER,this.buffer),this.count=_/2,T.bufferData(T.ARRAY_BUFFER,E.subarray(0,_),T.DYNAMIC_DRAW)}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function xr(t,r,d,b,v){let k=r-t.eye[0],T=d-t.eye[1],M=b-t.eye[2],{right:R,up:S,forward:E,horizontal:_,vertical:V}=t,j=k*E[0]+T*E[1]+M*E[2];return j+v<t.near||Math.abs(k*R[0]+T*R[1])>j*_+v*(1+_)||Math.abs(k*S[0]+T*S[1]+M*S[2])>j*V+v*(1+V)?1/0:Math.max(j,.1)}var bl=1024*1024,vn=56*bl,gl=3,yl=18,vl=class{constructor(t,r,d,b){this.world=r,this.redraw=d,this.notice=b,this.gl=t,this.instances=t.createBuffer();for(let{key:v,form:k,coarse:T}of r.groups)this.base.set(v,new wo(t,k.data,this.instances)),T&&this.overview.set(v,new wo(t,T.data,this.instances));for(let[v,k]of r.tiles){let T=`city3d-tile-${v}.bin`;this.streets.push({rows:k,batch:new wo(t,Is(r.forms,k)),name:T})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];facades=new Map;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(t,r){this.wanted.set(t,Math.max(r,this.wanted.get(t)??0));let d=this.detailed.get(t);return d&&(this.detailed.delete(t),this.detailed.set(t,d)),d}beginFrame(){if(this.staged.size){let t=new Set(this.ranked());for(let[r,d]of this.staged){if(!t.has(r))continue;for(let[v,k]of this.detailed){if(this.used+d.bytes<=vn)break;t.has(v)||(this.used-=k.bytes,k.dispose(),this.detailed.delete(v))}xt(this.used+d.bytes<=vn);let b=new wo(this.gl,d,r.startsWith("mesh-")?this.instances:void 0);this.detailed.set(r,b),this.used+=b.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let t=vn,r=[];for(let[d]of Array.from(this.wanted).sort((b,v)=>v[1]-b[1])){let b=this.costs.get(d)??0;if(!(b>t)&&(t-=b,r.push(d),r.length===yl))break}return r}schedule(t){let r=this.ranked();this.priorities=new Set(r);for(let[b,v]of this.running)this.priorities.has(b)||v.abort();let d=r.some(b=>this.blocked.has(b));this.failed!==d&&(this.failed=d,this.notice(d)),this.queue=r.filter(b=>!this.detailed.has(b)&&!this.blocked.has(b)&&!this.running.has(b)),t?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<gl&&this.queue.length;){let t=this.queue.shift();if(!t)break;let r=new AbortController;this.running.set(t,r);let d=r.signal;this.world.detail(t,d).then(b=>{if(d.aborted||!this.priorities.has(t))return;xt(b.byteLength<=vn);let v=fa(b,t.startsWith("mesh-"));xt(v.bytes<=vn),this.costs.set(t,v.bytes),this.staged.set(t,v)}).catch(()=>{d.aborted||this.blocked.add(t)}).finally(()=>{this.running.delete(t),(!d.aborted||this.priorities.has(t))&&this.redraw(),this.drain()})}}list(t,r,d,b,v=!1){let{positions:k}=t,T=y[t.index],M=new Float32Array(t.park?.count??this.world.meta.count),R=0,S=[],E=d/(r.vertical*2),_=v&&r.eye[2]<110,V=(j,q)=>{let Y=j*16;if(T<k[Y+11]||T>=k[Y+15])return 1/0;let H=k[Y],Q=k[Y+1],K=k[Y+2];if(b){let et=1.42*b.span+q+90;return Math.abs(H-b.pivot[0])<et&&Math.abs(Q-b.pivot[1])<et?b.span:1/0}return xr(r,H,Q,K,q)};for(let j of this.streets){let q=1/0;for(let K of j.rows){let et=this.world.forms.get(ot(K)[0]);q=Math.min(q,V(K,et?.radius??100))}if(!Number.isFinite(q)||_&&q>1400)continue;let H=(!b&&q<E*(v?.36:1.1)?this.ask(j.name,E*15/q):void 0)||j.batch,Q=0;if((T>=2020||t.summer)&&H.facades)for(let{id:K,start:et,end:Z}of H.facades){let ct=ot(K)[0],ht=t.summer?.get(ct);if(!(ht||T>=2020&&(K===$e||K===Je))||!Number.isFinite(V(K,ht?.radius??(K===$e?42:17))))continue;et>Q&&S.push({batch:H,start:Q,length:et-Q});let wt=K===Je&&!!t.december,Mt=ht?ct:wt?"sobinova-winter":K;if(!this.facades.has(Mt)){let Kt=ht?Is(t.summer,[K]):K===$e?Ii(K):Pi(K,wt);this.facades.set(Mt,new wo(this.gl,Kt))}S.push({batch:this.facades.get(Mt)}),Q=Z}Q<H.count&&S.push({batch:H,start:Q,length:H.count-Q})}for(let j of t.park?.groups??this.world.groups){let{key:q,form:Y,plant:H}=j;if(t.forest&&_e.has(q))continue;let Q=t.december&&z0(q);Q&&!this.bare.has(q)&&this.bare.set(q,[!1,!0].map(X=>new wo(this.gl,D0(t.december,Y.top,X),this.instances)));let K=t.summer?.get(q);K&&!this.facades.has(q)&&this.facades.set(q,new wo(this.gl,K.data,this.instances));let et=K?this.facades.get(q):Q?this.bare.get(q)[0]:this.base.get(q),Z=K?void 0:Q?this.bare.get(q)[1]:this.overview.get(q);if(!et)continue;let ct=[],ht=[],wt,Mt=R,Kt=`mesh-${q}.bin`,jt=Object.hasOwn(m.sites,q);for(let X of j.rows){let ft=X*16,bt=(K??Y).radius*Math.max(k[ft+4],k[ft+5],k[ft+6]),At=V(X,bt);if(!Number.isFinite(At)||_&&!jt&&At>(H?780:1150))continue;let St=E*bt/At;if(!(St<(v?H?2.4:1.7:.7))){if(!b&&!Q&&!K?.complete&&(jt?St>45:H?At<29&&ct.length<4:St>90&&At<105)&&(wt=this.ask(Kt,jt?St*3:H?30/At:St*.14),wt&&!v)){ct.push(X);continue}Z&&St>(Q?52:H?18:jt?12:9)*(v?2:1)?ht.push(X):M[R++]=X}}R>Mt&&S.push({batch:Z??et,first:Mt,count:R-Mt}),ht.length&&(S.push({batch:et,first:R,count:ht.length}),M.set(ht,R),R+=ht.length),ct.length&&wt&&(S.push({batch:wt,first:R,count:ct.length}),M.set(ct,R),R+=ct.length)}return{objects:S,ids:M.subarray(0,R)}}draw({objects:t,ids:r}){let d=this.gl;d.bindBuffer(d.ARRAY_BUFFER,this.instances),d.bufferData(d.ARRAY_BUFFER,r,d.STREAM_DRAW);for(let{batch:b,first:v,count:k,start:T=0,length:M=b.count}of t)if(d.bindVertexArray(b.vao),k)d.vertexAttribPointer(2,1,d.FLOAT,!1,4,v*4),d.drawElementsInstanced(d.TRIANGLES,b.count,b.indexType,0,k);else{let R=b.indexType===d.UNSIGNED_SHORT?2:4;d.drawElements(d.TRIANGLES,M,b.indexType,T*R)}d.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let t of this.running.values())t.abort();for(let t of this.streets)t.batch.dispose();for(let t of this.facades.values())t.dispose();for(let t of this.base.values())t.dispose();for(let t of this.overview.values())t.dispose();for(let t of this.bare.values())for(let r of t)r.dispose();for(let t of this.detailed.values())t.dispose();this.gl.deleteBuffer(this.instances)}},pe=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Te=`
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
`;function xl(t){return t.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var xn=`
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
`,wr=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,da=wr+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,ua=`${pe+Te}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,wl=`${pe+Te+xn}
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
`,pa=`${pe+Te}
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
`,ma=`${pe+Te+xn+da+ps}
#ifdef HISTORICAL_FINISH
${$s+Eo+ec+l0}
uniform vec3 pavingRGB;
uniform bool sobornaya;
${Qc}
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
`,ba=`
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
`,Ml=`${pe+Te+ba}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,ga=`${pe}void main(){}`,ya=`${pe+Te+ba}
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
  if(int(row)==${$e}&&(int(paint.w)&64)!=0) landmark=-1;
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
`,va=`${pe+Te+xn+da+ps+C0+U0}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${$s+Eo}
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
    if(number==${Je})rgb=parishFinish(rgb,local,n,v,kind);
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
}`;function Ls(t,r,d,b){let v=r==="one"?t:Math.round(t*(r==="side"?.5:d/100)),k=b===0?0:v,T=b===0?v:t;return r==="side"?{left:k,width:T-k,start:k,end:T}:{left:0,width:t,start:k,end:T}}function Tl(t){let r=[];function d(v){let k=(T,M)=>new xo(t,T,v?xl(M):M,r);return{sky:k(ua,wl),objects:k(ya,va),land:k(pa,ma)}}let b=()=>{for(let v of r)t.deleteProgram(v.program)};try{let v=d(!1),k=d(!0),T=new xo(t,Ml,ga,r);return t.flush(),{still:v,movement:k,depths:T,verify:()=>r.forEach(M=>M.verify()),dispose:b}}catch(v){throw b(),v}}let xa=[-512,-768,1408,1536];function kl(t,r,d){let[b,v,k,T]=xa,M=w("canvas"),R=1.25;M.width=k*R,M.height=T*R;let S=M.getContext("2d");xt(S),S.setTransform(R,0,0,R,-b*R,-v*R),S.lineJoin=S.lineCap="round";function E(j){S.beginPath();for(let[q,Y]of j)S.lineTo(q,Y)}let _=j=>"rgb("+r.surfaces[j].join(",")+")";for(let j of d)for(let[q,Y]of r.gardens[j].plots)E(Y),S.fillStyle=_(q),S.fill();for(let j of d)for(let[q,Y,H]of r.gardens[j].ways)E(H),S.lineWidth=Y,S.strokeStyle=_(q),S.stroke();let V=vr(t,M);return M.width=M.height=1,V}var Al=class{constructor(t,r,d,b,v,k){this.canvas=t,this.world=d,this.gl=r,this.base=b,this.sample=new la(r,1,!1),this.terrain=new ml(r),this.houses=new vl(r,d,v,k),r.disable(r.DITHER),r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),this.check()}canvas;world;base;finishes;streetPrograms;trees;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;checkID=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.checkID!==null&&(cancelAnimationFrame(this.checkID),this.checkID=null),this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}checkAfterStop(t){let{gl:r,fence:d,submitted:b}=this;if(!d)return this.check();let v=()=>{if(!(this.fence!==d||this.checkID===null)){this.checkID=null;try{let k=r.clientWaitSync(d,0,0);if(k===r.TIMEOUT_EXPIRED&&performance.now()-b<15e3){this.checkID=requestAnimationFrame(v);return}if(k!==r.ALREADY_SIGNALED&&k!==r.CONDITION_SATISFIED)throw new Error("WebGL fence");this.check()}catch{t()}}};this.checkID=requestAnimationFrame(v)}async prepare(t,r,d){let b=!this.finishes&&t.some(M=>y[M]<2026),v=b&&matchMedia("(pointer: coarse)").matches,k=new Map,T;try{b&&(T=Ua(this.gl,xo,{objectVertex:ya,objectFragment:va,landVertex:pa,landFragment:ma},this.world.plan.palette,v));let M=d?.compact===v?d.pixels:void 0,[R,S]=await Promise.all([this.world.prepare(t,this.epochs,r),b?M??Pa(v,r):void 0]),E=new Set(R.flatMap(j=>j.covers)),_=Array.from(E).filter(j=>!this.covers.has(j)||!this.crops.has(j)&&R.some(q=>y[q.index]<2026&&q.covers.includes(j))),V=await Promise.all(_.map(j=>O(`city3d-cover-${j}.webp`,r)));for(let[j,q]of _.entries()){r.throwIfAborted();let Y=await createImageBitmap(new Blob([V[j]],{type:"image/webp"})).catch(()=>{let H=`city3d-cover-${q}.webp`;throw new qt("WEBP_DECODE","image",{asset:H,expectedVersion:m.assets[H].slice(0,16),bytes:V[j].byteLength})});k.set(q,Y),xt(Y.width===this.world.meta.paint[0]&&Y.height===this.world.meta.paint[1])}return r.throwIfAborted(),T&&(this.finishes=T.finish(S),T=void 0),this.stage(R,k,v),R}finally{T?.dispose();for(let M of k.values())M.close()}}stage(t,r,d){let b=this.gl;try{this.finishes&&!this.streetPrograms&&(this.streetPrograms=sc(b,xo,d,{header:pe,lens:Te,skyVertex:ua,shadowLight:wr,depthFragment:ga})),this.finishes&&!this.trees&&(this.trees=new Nr(b,xo,d,{header:pe,lens:Te,air:xn,shadowLight:wr}));for(let[v,k]of r)this.covers.has(v)||this.covers.set(v,vr(b,k)),t.some(T=>y[T.index]<2026&&T.covers.includes(v))&&this.crops.set(v,e0(k,this.world.meta,rs));for(let v of t){if(this.lands.has(v.surface)||this.lands.set(v.surface,dl(b,this.world.meta,v.surface)),this.gardens.has(v.gardenKey)||this.gardens.set(v.gardenKey,kl(b,v.park?.plan??this.world.plan,v.gardens)),this.layers.has(v))continue;let k={centre:[0,0,0],span:0};this.layers.set(v,k),v.december&&(k.december=new us(b,v.december,{Pipeline:xo,header:pe,lens:Te,air:xn,paint:vr,winterModels:aa})),y[v.index]<2026&&(k.street=E0(b,this.streetPrograms,this.world,v,y[v.index],ot)),k.poses=ul(b,v.positions,v.index),k.shadows=new la(b,1536,!0)}this.check()}catch(v){throw this.release(this.epochs),v}this.epochs=t,this.lastFrame=void 0,this.lists.clear(),this.release(t)}release(t){t.some(r=>y[r.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[r,d]of this.layers)t.includes(r)||(d.december?.dispose(),d.poses&&this.gl.deleteTexture(d.poses),d.grass?.dispose(),d.street?.dispose(),d.shadows?.dispose(),this.layers.delete(r));for(let[r,d]of this.lands)t.some(b=>b.surface===r)||(this.gl.deleteTexture(d),this.lands.delete(r));for(let[r,d]of this.gardens)t.some(b=>b.gardenKey===r)||(this.gl.deleteTexture(d),this.gardens.delete(r));for(let r of this.crops.keys())t.some(d=>y[d.index]<2026&&d.covers.includes(r))||this.crops.delete(r);for(let[r,d]of this.covers)t.some(b=>b.covers.includes(r))||(this.gl.deleteTexture(d),this.covers.delete(r))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let t=this.gl,r=performance.now()-this.submitted;return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?(r>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&r<33&&++this.fastFrames>=16&&(this.slow=!1),t.deleteSync(this.fence),this.fence=null,!1)}shadow(t,r,d,b,v){let k=this.gl,T=Yt(b)?142:b.mode==="fly"?u(b.distance*3,142,3200):u(b.distance*.78,72,3200),M=Yt(b)?52:b.mode==="fly"?T/3:0,R=d.forward[0]*M,S=d.forward[1]*M,E=[b.x+R,b.y+S,17];r.span>0&&(Math.abs(T-r.span)<T*.16&&Math.hypot(r.centre[0]-E[0],r.centre[1]-E[1])<T*.15||v)||(r.centre=E,r.span=T,k.bindFramebuffer(k.FRAMEBUFFER,r.shadows.buffer),k.disable(k.SCISSOR_TEST),k.viewport(0,0,r.shadows.size,r.shadows.size),k.clear(k.DEPTH_BUFFER_BIT),this.base.depths.use(d,E,T),this.base.depths.sampler("poses",0,r.poses),this.houses.draw(this.houses.list(t,d,r.shadows.size,{span:T,pivot:E})),t.forest&&this.trees.draw(t.forest,d,r,xr,{shadow:!0}),r.street?.draw(d,r,!0))}render(t,r,d,b,v=!1,k){let T=this.gl,M=this.layers.get(t),R=this.lands.get(t.surface),S=this.covers.get(t.covers[0]),E=this.covers.get(t.covers[1]);xt(M&&R&&S&&E);let{centre:_,span:V}=M,j=v?this.base.movement:this.base.still,{sky:q}=j,Y=!b&&y[t.index]<2026,{land:H,objects:Q}=Y?this.finishes:j,K=Z=>{Z.use(r,_,V),T.uniform1i(Z.at("december"),+!!M.december),Z.sampler("lamps",5,M.december?.map??S),Z.sampler("streets",6,M.december?.roads??S),M.december&&Z!==q&&(T.uniform4fv(Z.at("cinemaAxis"),M.december.cinemaAxis),T.uniform4fv(Z.at("merchantAxis"),M.december.merchantAxis),T.uniform4fv(Z.at("walkExtents"),M.december.walkExtents),T.uniform4fv(Z.at("musicAxis"),M.december.musicAxis),T.uniform4fv(Z.at("laneAxis"),M.december.laneAxis),T.uniform2fv(Z.at("laneExtent"),M.december.laneExtent),T.uniform2fv(Z.at("globes[0]"),M.december.globes),T.uniform2fv(Z.at("musicExtent"),M.december.musicExtent))};K(H),Y&&(M.street.prepare(r,d.night),this.finishes.bind(H,v),M.street.bind(H,!0),T.uniform3fv(H.at("pavingRGB"),this.world.plan.surfaces.paving.map(Z=>Z/255))),H.sampler("elevation",0,R),H.sampler("firstCover",1,S),H.sampler("secondCover",2,E),H.sampler("shade",3,M.shadows.depth),H.sampler("gardenCover",4,this.gardens.get(t.gardenKey)),T.uniform4fv(H.at("gardenBounds"),xa),T.uniform1i(H.at("picking"),Number(b)),T.uniform3f(H.at("grid"),...this.world.meta.origin,this.world.meta.cell),T.uniform1f(H.at("blend"),t.blend),this.terrain.draw(),K(Q),Y&&(this.finishes.bind(Q,v),M.street.bind(Q)),Q.sampler("poses",0,M.poses),Q.sampler("shade",3,M.shadows.depth),T.uniform1i(Q.at("picking"),Number(b)),T.uniform1i(Q.at("selected"),gt(d.selected,t.index)??0),!b&&!this.lists.has(t)&&this.lists.set(t,this.houses.list(t,r,this.canvas.height,void 0,v));let et=this.lists.get(t);if(xt(et),this.houses.draw(et),t.forest){let Z=this.trees.draw(t.forest,r,M,xr,{picking:b,pixel:k,moving:v,selected:gt(d.selected,t.index)??0});!b&&Z&&!this.slow&&(this.windy=!0)}if(!b){let Z=y[t.index];if(Z<2026){M.street.draw(r,M);let[ct,ht,wt]=r.eye,[Mt,Kt,jt,X]=rs;if(ct>Mt-42&&ct<Mt+jt+42&&ht>Kt-42&&ht<Kt+X+42&&wt-t.surface.level(ct,ht)<52){if(!M.grass){M.street.square&&T.flush();let ft=o0(this.world,t,Z,ot,this.crops,rs,M.street.habitat),bt=r0(xo,T,pe,Te,wr+Eo);try{M.grass=new ns(T,bt,vr,ft,this.world.meta,t.surface)}catch(At){throw T.deleteProgram(bt.program),At}}M.grass.draw(r,M)&&(this.windy=!0)}}K(Y&&d.night?this.streetPrograms.sky:q),T.bindVertexArray(null),T.drawArrays(T.TRIANGLES,0,3),M.street?.glow(r,M)}M.december?.draw(r,b,xr,v)}surface(){let t=this.epochs[0].surface,r=this.epochs[1]?.surface;return r&&r!==t?{...t,level:(d,b)=>Math.max(t.level(d,b),r.level(d,b))}:t}frame(t){let r=this.canvas,d=r.clientWidth/Math.max(r.clientHeight,1)/(t.layout==="side"?2:1);return br(t.view,this.surface(),d)}draw(t,r=!1,d){this.checkID!==null&&this.check(),clearTimeout(this.windTimer),this.windy=!1;let{canvas:b,gl:v}=this,k=b.clientWidth,T=b.clientHeight;if(!k||!T||!this.epochs.length)return;let M=Math.min(window.devicePixelRatio,2,Math.sqrt((r?this.slow?154e3:295e3:235e4)/(k*T))),R=Math.max(2,Math.round(k*M)),S=Math.max(2,Math.round(T*M));(b.width!==R||b.height!==S)&&(b.width=R,b.height=S),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let E=this.frame(t),{view:_}=t;this.terrain.arrange(this.world.meta,E,_.x,_.y,Yt(_)?0:_.distance,r);for(let[V,j]of this.epochs.entries()){let q=Ls(R,t.layout,t.split,V);if(q.start===q.end)continue;let Y=this.layers.get(j);xt(Y),this.shadow(j,Y,E,_,r),v.bindFramebuffer(v.FRAMEBUFFER,null),v.enable(v.SCISSOR_TEST),v.scissor(q.start,0,q.end-q.start,S),v.viewport(q.left,0,q.width,S),v.clear(v.DEPTH_BUFFER_BIT),this.render(j,E,t,!1,r)}v.disable(v.SCISSOR_TEST),!r&&!d&&this.check(),this.lastFrame={frame:E,moving:r,display:{...t,view:{...t.view}}},this.houses.schedule(r),this.fence&&v.deleteSync(this.fence),this.submitted=performance.now(),this.fence=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0),v.flush(),d&&this.checkAfterStop(d),this.windy&&!r&&this.epochs.every(V=>y[V.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Re,80))}pick(t,r){if(!this.lastFrame)return;let{display:d,frame:b}=this.lastFrame,{canvas:v,gl:k}=this,T=u(Math.floor(t*v.width),0,v.width-1),M=u(Math.floor((1-r)*v.height),0,v.height-1),R=T<Ls(v.width,d.layout,d.split,0).end?0:1,S=Ls(v.width,d.layout,d.split,R);k.bindFramebuffer(k.FRAMEBUFFER,this.sample.buffer),k.viewport(S.left-T,-M,S.width,v.height),k.clear(k.COLOR_BUFFER_BIT|k.DEPTH_BUFFER_BIT);let E=this.epochs[R];this.render(E,b,d,!0,!1,[T,M]);let _=new Uint8Array(4);k.readPixels(0,0,1,1,k.RGBA,k.UNSIGNED_BYTE,_),k.bindFramebuffer(k.FRAMEBUFFER,null),this.check();let V=_[0]+_[1]*256+_[2]*65536,j=d.layout==="one"?d.active:R===0?"a":"b";return{row:E.park?.publicId(V)??V,index:E.index,side:j}}dispose(){this.checkID!==null&&cancelAnimationFrame(this.checkID),this.checkID=null,this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]),this.base.dispose(),this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},Ue=24,wa=(t,r)=>Math.floor(t/Ue)+1024*Math.floor(r/Ue),ne=.34,Ma=9;function Mr(t,r,d,b,v=ne){let k=d-t,T=b-r,M=Math.min(1,Math.max(0,-(t*k+r*T)/Math.max(1e-6,k*k+T*T))),R=t+M*k,S=r+M*T;return R*R+S*S<v*v}function El(t,r,d,b,v,k){if(t.walls){let q=b+r[d],Y=v+r[d+1];return t.walls.some(H=>fe(H,q,Y,!0)>-ne)}let T=Math.cos(r[d+3]),M=Math.sin(r[d+3]),R=b*T+v*M,S=v*T-b*M,E=r[d+4],_=r[d+5],V=r[d+6],j=t.data;for(let q=0;q<j.length;q+=12){let Y=j[q]*E-R,H=j[q+4]*E-R,Q=j[q+8]*E-R;if(Math.max(Y,H,Q)<-ne||Math.min(Y,H,Q)>ne)continue;let K=j[q+1]*_-S,et=j[q+5]*_-S,Z=j[q+9]*_-S;if(Math.max(K,et,Z)<-ne||Math.min(K,et,Z)>ne||Math.max(j[q+2],j[q+6],j[q+10])*V+R*r[d+7]<k+.22)continue;let ct=Y*et-H*K,ht=H*Z-Q*et,wt=Q*K-Y*Z;if(ct>0&&ht>0&&wt>0||ct<0&&ht<0&&wt<0||Mr(Y,K,H,et)||Mr(H,et,Q,Z)||Mr(Q,Z,Y,K))return!0}return!1}var Ta=class{constructor(t,r,d,b=!1){this.world=t,this.epoch=r;for(let T of r.december?.barriers??d??[]){let[M,R,S,E,_]=T,V=ne+_;for(let j=Math.floor((Math.min(R,E)-V)/Ue);j<=Math.floor((Math.max(R,E)+V)/Ue);j++)for(let q=Math.floor((Math.min(M,S)-V)/Ue);q<=Math.floor((Math.max(M,S)+V)/Ue);q++){let Y=1024*j+q;this.fences.has(Y)||this.fences.set(Y,[]),this.fences.get(Y).push(T)}}let v=r.positions,k=y[r.index];for(let T=1;T<=(r.park?.count??t.meta.count);T++){let M=T*16;if(k<v[M+11]||k>=v[M+15])continue;let R=ot(r.park?.publicId(T)??T);if(R[6]==="navigation"||R[0]==="reed"||(b?_e.has(R[0]):r.forest?.omitted.has(T))||R[0]==="volga-stone"&&r.summer?.has(R[0]))continue;let S=r.summer?.get(R[0])??t.forms.get(R[0]);if(!S)continue;let E=this.tree(R)?Math.max(Ma,ne+.23*v[M+4]):S.radius*Math.max(v[M+4],v[M+5])+ne,_=v[M],V=v[M+1];for(let j=Math.floor((V-E)/Ue);j<=Math.floor((V+E)/Ue);j++)for(let q=Math.floor((_-E)/Ue);q<=Math.floor((_+E)/Ue);q++){let Y=1024*j+q,H=this.occupants.get(Y)??[];H.push(T),this.occupants.set(Y,H)}}}world;epoch;occupants=new Map;fences=new Map;tree(t){if(["garden-lime","orchard-apple","garden-spruce"].includes(t[0]))return!0;let r=t[6];return r==="tree"||r==="garden"||r==="grove"||r==="avenue"}free(t,r,d,b="highest"){let v=this.epoch.surface,k=v.level(t,r),T=this.epoch.summer?.has("volga-stone")?ci(t,r,k,ne,1.86,b):"ground",M=T==="deck"?_t.top:k;if(M<=.18||T==="wall"||v.source&&M<.6&&!Rl(v,t,r))return!1;for(let[S,E,_,V,j]of this.fences.get(wa(t,r))??[])if(Mr(S-t,E-r,_-t,V-r,ne+j))return!1;let R=this.epoch.positions;for(let S of this.occupants.get(wa(t,r))??[]){let E=S*16,_=ot(this.epoch.park?.publicId(S)??S),V=t-R[E],j=r-R[E+1];if(this.tree(_)){if(V*V+j*j<Math.max(d,ne+.23*R[E+4])**2)return!1;continue}let q=this.epoch.summer?.get(_[0])??this.world.forms.get(_[0]);if(q&&El(q,R,E,V,j,M-R[E+2]))return!1}return!0}};function Rl(t,r,d){for(let b=0;b<12;b++){let v=b*Math.PI/6,k=ne/Math.cos(Math.PI/12);if(t.level(r+Math.cos(v)*k,d+Math.sin(v)*k)<=.045)return!1}return!0}var Sl=class{constructor(t,r,d){this.epochs=r,this.obstacles=Array.from(new Set(r),b=>new Ta(t,b,d.get(b)?.street?.barriers))}epochs;obstacles;walkable(t,r,d=0,b="highest"){return this.obstacles.every(v=>v.free(t,r,d,b))}tier(t,r,d="highest"){for(let b of this.epochs)if(b.summer?.has("volga-stone"))return ci(t,r,b.surface.level(t,r),ne,1.86,d);return"ground"}floor(t,r,d,b){return b==="deck"&&t.summer?.has("volga-stone")?_t.top:t.surface.level(r,d)}arrive(t){if(t.tier=void 0,this.walkable(t.x,t.y))return t.tier=this.tier(t.x,t.y),t.tilt=-6,!0;let r=u(t.distance*.4,18,78);for(let d of[Math.min(Ma,r*.12),0])for(let b of[1,.68,1.35,.4]){let v=r*b;for(let k of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let T={...t,heading:t.heading+k};if(vo(T,0,-v),!this.walkable(T.x,T.y,d))continue;let M={...T},R=0;for(;R<v*.54&&(vo(M,0,1.5),!!this.walkable(M.x,M.y,d));)R+=1.5;if(!(R<v*.54))return Object.assign(t,T,{tilt:v>45?-15:-10,tier:this.tier(T.x,T.y)}),!0}}return this.find(t)?(t.tilt=-4,!0):!1}find(t){if(this.walkable(t.x,t.y,0,t.tier))return t.tier=this.tier(t.x,t.y,t.tier),!0;for(let r=1;r<=180;r+=r<22?1:3){let d=Math.min(96,Math.ceil(r*5));for(let b=0;b<d;b++){let v={...t},k=b*Math.PI*2/d;if(vo(v,r*Math.sin(k),-r*Math.cos(k)),this.walkable(v.x,v.y))return t.x=v.x,t.y=v.y,t.tier=this.tier(t.x,t.y),!0}}return!1}move(t,r,d){let b={...t};vo(b,r,d);let v=Math.ceil(Math.hypot(r,d)/.22);if(!v)return;let k=(b.x-t.x)/v,T=(b.y-t.y)/v;t.tier??=this.tier(t.x,t.y);let M=(R,S)=>{let E=this.tier(R,S,t.tier);return E==="wall"||!this.walkable(R,S,0,t.tier)||this.epochs.some(_=>Math.abs(this.floor(_,t.x,t.y,t.tier)-this.floor(_,R,S,E))>.25)?!1:(t.x=R,t.y=S,t.tier=E,!0)};for(let R=0;R<v&&!(!M(t.x+k,t.y+T)&&!(k&&M(t.x+k,t.y))&&(!T||!M(t.x,t.y+T)));R++);}},ae=n("city"),Ct=n("city-map"),ka=["one","side","curtain"],ce,zt,ke,dt={view:{...pn},layout:"one",split:50,selected:0,active:"b"},qs,Ae,Qe=0,Tr=0,Aa=0,wn=0,js=0,Ea=0,kr=!1,Mn=!1,Tn=!1,Ar=!1,$t=!1,kn,An=0;function me(t="",r,d=!1,b=!1){clearTimeout(Ea);let v=n("city-status");v.hidden=!t,v.toggleAttribute("data-blocking",d),n("city-message").textContent=t;let k=i("city-retry");n("city-check").hidden=!r,k.textContent=b?"Обновить страницу":"Повторить",k.hidden=!r,k.onclick=r??null}function En(){Ar?me("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{Ar=!1,zt?.retry(),me()}):me()}function Go(t){Ae||!$t||(me(t),Ea=window.setTimeout(En,2900))}function Fl(t){Ar=t,!Ae&&$t&&En()}function Rn(){kr=!1,clearTimeout(Aa);let t=i("city-play");t.replaceChildren(A("play")),g(t,"Запустить смену лет")}function Er(){Qe=kt[Rt],yr(dt,Qe),document.querySelector("dialog[open]")||yo()}function Ra(t){t.set("mode","3d"),t.set("camera",mr(dt.view));let{view:r}=dt;Yt(r)&&ke?.tier(r.x,r.y)==="deck"?t.set("level",r.tier==="ground"?"lower":"upper"):t.delete("level"),dt.selected&&t.set("selected",String(dt.selected)),dt.layout!=="one"?t.set("view",dt.layout):t.delete("view"),dt.layout==="curtain"&&t.set("split",String(Math.round(dt.split*10)/10)),n("city-pins").hidden&&t.set("labels","0"),dt.night&&!i("city-night").hidden&&t.set("night","1")}function Rr(){clearTimeout(Tr),Tr=0,Ae&&(Ae.abort(),Ae=void 0,ae.setAttribute("aria-busy","false"),En())}function Ee(){Rn(),$t&&(Rr(),kn(),yr(dt,kt[Rt]),Qe=kt[Rt])}function Cs(){$t=!1,qs?.abort(),qs=void 0,Rr(),Rn(),kn(),cancelAnimationFrame(wn),wn=0,clearTimeout(js),Mn=!1,Tn=!1,ke=void 0,zt?.dispose(),zt=void 0,Ct.width=Ct.height=1;for(let t of["dates","renderer","view","selected"])delete Ct.dataset[t];n("city-pins").replaceChildren(),Ar=!1,me()}function Bs(t){for(let r of ae.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))r.inert=!t}function Sn(t){let r=typeof t=="string"?new qt("RENDER","gpu",{},t):t,d=r.code==="HTTP_410",b=new URLSearchParams;Ra(b),Cs(),Bs(!1),ae.setAttribute("aria-busy","false"),me(e.fail(r),d?()=>location.reload():()=>{Pr(b)},!0,d)}function Pl(){ae.hidden||(An++,Cs(),s(),ae.hidden=!0,delete p.dataset.city)}function zl(){Ee()}function Re(){!$t||wn||document.hidden||(wn=requestAnimationFrame(()=>{if(wn=0,zt?.busy())return Re();Fa()}))}function Sa(){Sn("Браузер прервал отрисовку карты. Повторите попытку.")}function Fa(){if(!(!$t||!zt||!ce||document.hidden))try{let t=!Mn&&zt.lastFrame&&Yt(dt.view)&&zt.epochs.some(b=>zt.layers.get(b)?.street?.square),r=Tn&&t,d=t&&!r&&zt.lastFrame.moving;Tn=!1,zt.draw(dt,Mn||r,d?Sa:void 0),r&&Re(),ll(dt,zt),hl(dt,ce,zt,_a),Ct.dataset.renderer="WebGL2",Ct.dataset.dates||e.ready(y[kt[Rt]]),Ct.dataset.gardens=zt.epochs.map(b=>b.gardens.join(" ")).join(","),Ct.dataset.dates=zt.epochs.map(b=>y[b.index]).join(","),Ct.dataset.view=mr(dt.view),Ct.dataset.selected=String(dt.selected)}catch{Sa()}}function Sr(){$t&&(Tn=Yt(dt.view),Tn||(ke=void 0),Mn=!0,Re(),clearTimeout(js),js=window.setTimeout(()=>{Mn=!1,Re(),document.querySelector("dialog[open]")||yo()},145))}function Us(t,r=!1){return!ce||!zt?!1:(ke=new Sl(ce,zt.epochs,zt.layers),(r?ke.arrive(dt.view):ke.find(dt.view))?(dt.view.mode=t,bn(dt.view,ce.meta),!0):(ke=void 0,!1))}function Il(t){if(!$t)return;let r=dt.view;if(Ae||En(),t==="map"||r.mode===t)kn(),gn(r);else if(t==="fly")r.distance=Yt(r)?60:u(r.distance*.18,60,300),r.tilt=u(r.tilt,24,55),r.mode=t,Go("Меняйте высоту стрелками справа или клавишами + и −.");else if(Yt(r))r.mode=t;else if(Us(t,!0))Go("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Go("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}Ct.focus({preventScroll:!0}),Sr()}function _l(t){if(!t||!ce||!zt)return;let r=zt.epochs[dt.layout==="one"||Rt==="a"?0:1];t=gt(t,r.index)??t;let d=t*16,v=((r.summer?.get(ot(t)[0])??ce.forms.get(ot(t)[0]))?.radius??25)*Math.max(...r.positions.subarray(d+4,d+7)),k=Ct.clientWidth/Math.max(1,Ct.clientHeight)/(dt.layout==="side"?2:1);dt.view=bn({x:r.positions[d],y:r.positions[d+1],distance:u(v*3.25/Math.min(1,Math.max(.5,k)),55,1200),heading:-30,tilt:39,mode:"map"},ce.meta),ke=void 0}function Fr(t={}){return{dates:{...kt},layout:dt.layout,active:Rt,selected:dt.selected,...t}}function Fn(t){return Fr({dates:{...kt,[Rt]:t}})}function Dl(){if(kr){if(kt[Rt]===x)return Rn();Aa=window.setTimeout(()=>{to(Fn(kt[Rt]+1))},725)}}function Pa(t,r){return Ba(t?128:256,r)}function za({layout:t,dates:r,active:d}){return t==="one"?[r[d]]:[r.a,r.b]}async function to(t,r){let d=zt;if(!d)return!1;Rr();let b=new AbortController;Ae=b;let{dates:v}=t,k=za(t),T=d.epochs.length===k.length&&d.epochs.every((M,R)=>M.index===k[R]);ae.setAttribute("aria-busy","true"),$t&&!T&&me(`Загружаем ${k.map(M=>y[M]).join(" и ")}…`);try{T||await d.prepare(k,b.signal,r)}catch(M){if(Ae!==b||zt!==d)return!1;b.abort(),Ae=void 0,Rn(),ae.setAttribute("aria-busy","false");let R=ho(M,"DATA","fetch");if(!$t)throw R;Er();let S=R.code==="HTTP_410";return me(e.fail(R,y[k[0]])+" Сохранён предыдущий вид.",S?()=>location.reload():()=>{to(t)},!1,S),!1}if(Ae!==b||zt!==d)return!1;Ae=void 0;try{let M=!$t;dn(y[v.a],y[v.b],t.active),dt={...dt,active:t.active,layout:t.layout,selected:t.selected},t.focus?_l(t.selected):T||(ke=void 0);let R=!1;return Yt(dt.view)&&!ke&&!Us(dt.view.mode)&&(kn(),gn(dt.view),R=!0),ae.setAttribute("aria-busy","false"),$t=!0,M&&(Bs(!0),e.stage("firstFrame")),En(),Er(),Fa(),$t?(Ct.dataset.renderer&&e.ready(y[kt[Rt]]),R&&Go("Берег изменился. Камера поднялась над городом."),Dl(),!0):!1}catch{return Sn("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Pn(t,r=!1){if(!$t)return;Rn(),Rr(),hn(),Qe=u(t,0,x),yr(dt,Qe);let d=()=>{to(Fn(Qe))};r?Tr=window.setTimeout(d,90):d()}function Ia(t){Ee(),dn(y[kt.a],y[kt.b],t),dt.active=t,Er()}function _a(t,r,d){!zt||!$t||(Ia(d),t>=cn&&t<=cn+aa.length&&y[r]===2026?(i("city-places").click(),t===cn?(Ds(),n("winter-notes").open=!0,n("winter-notes").scrollIntoView({block:"start"})):(Ds(ia[t-cn-1][0]),n("winter-selection").querySelector("button").focus({preventScroll:!0}))):t>0&&ce&&t<=ce.meta.count?fn(t,r):(dt.selected=0,yo(),Re(),Go("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function Ll(t,r){if(!(!zt||!$t))try{let d=zt.pick(t,r);d&&_a(d.row,d.index,d.side)}catch{Sn("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Pr(t){let r=m.city;if(!r)return!1;let d=++An;ae.hidden||Cs(),p.dataset.city="true",ae.hidden=!1,ae.setAttribute("aria-busy","true");let b=ka.find(_=>_===t.get("view"))??(t.has("compare")&&!t.has("mode")?"side":"one"),v=Number(t.get("split")??50),k=Number.isFinite(v)?u(v,0,100):50;dt={layout:b,active:Rt,split:k,night:t.get("night")==="1",selected:0,view:Fs(t.get("camera"),r,Ss(Ct.clientWidth,Ct.clientHeight))},Yt(dt.view)&&t.get("level")==="lower"&&(dt.view.tier="ground");let T=t.get("winter");y[kt[Rt]]===2026&&!t.has("camera")&&Object.hasOwn(m.december,T)&&(dt.view=_s(T,b));let M=t.get("labels")!=="0";c(i("city-names"),M),n("city-pins").hidden=!M,n("city-seam").hidden=!0,n("city-stick").hidden=!0,yr(dt,kt[Rt]),Bs(!1),s({save:Ra,stop:Ee,choose:Pn,inspect:(_,V)=>to({...Fn(V),selected:_})}),me("Открываем 3D-карту Ярославля…",void 0,!0);let R=new AbortController;qs=R,e.begin(y[kt[Rt]]);let S="capabilities",E;try{let _=Ct.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!_)throw new qt("WEBGL2",S);if(_.getParameter(_.MAX_TEXTURE_SIZE)<Math.max(...r.paint))throw new qt("TEXTURE_LIMIT",S,{},"Для карты нужны текстуры "+r.paint.join(" × ")+". Попробуйте другое устройство.");Uc(!1),S="gpu",E=Tl(_),S="fetch",e.stage(S);let V=performance.now(),j=0,q=0,Y=ht=>{j+=ht;let wt=Math.floor(j/1e6);d!==An||R.signal.aborted||wt<=q||performance.now()-V<3500||(q=wt,me(`Загружаем 3D-карту… Получено ${wt} МБ`,void 0,!0))},H=za(Fr()).some(ht=>y[ht]<2026),Q=H&&matchMedia("(pointer: coarse)").matches,[K,et]=await Promise.all([ce??rl.load(R.signal,Y),!ce&&H?Pa(Q,R.signal):void 0]);if(R.signal.aborted||d!==An)return!1;ce=K,S="gpu",e.stage(S),E.verify(),zt=new Al(Ct,_,K,E,Re,Fl),E=void 0;let Z=Number(t.get("focus")??t.get("selected")),ct=Number.isSafeInteger(Z)&&Z>0&&Z<=r.count?Z:0;return await to(Fr({selected:ct,focus:t.has("focus")}),et&&{compact:Q,pixels:et})}catch(_){return d===An&&!R.signal.aborted&&(R.abort(),Sn(ho(_,S==="gpu"?"RENDER":"DATA",S))),!1}finally{E?.dispose()}}function ql(t,r){if(o){Ee(),to({...Fn(r),selected:t,focus:!0});return}let d={...kt,[Rt]:r};dn(y[d.a],y[d.b],Rt),Pr(new URLSearchParams({focus:String(t)}))}function jl(){if(!m.city)return;i("city-guide").onclick=()=>$o("city-help"),i("city-search").onclick=()=>Zi(),i("city-dates").onclick=Hi,i("city-prev").onclick=()=>Pn(Qe-1),i("city-next").onclick=()=>Pn(Qe+1),i("city-night").onclick=()=>{$t&&(Ee(),dt.night=!dt.night,Er(),Re(),dt.night&&Go("Ночной вид условный. Фонари показаны на отдельных участках центра."))},i("city-names").onclick=()=>{let r=n("city-pins");r.hidden=!r.hidden,c(i("city-names"),!r.hidden),yo(),Re()};for(let r of["a","b"])i(`city-${r}`).onclick=()=>{dt.layout==="one"?Hi():Ia(r)};for(let r of ka)i(`city-${r}`).onclick=()=>{Ee(),to(Fr({layout:r}))};let t=a("city-year");t.oninput=()=>Pn(t.valueAsNumber,!0),t.onchange=()=>{Tr&&Pn(t.valueAsNumber)},i("city-play").onclick=()=>{if(kr)return Ee();Ee(),kr=!0;let r=i("city-play");r.replaceChildren(A("pause")),g(r,"Приостановить смену лет"),to(Fn(kt[Rt]===x?0:kt[Rt]+1))},cl((r,d=!1)=>{dt.view=r,dt.selected=0,d&&!Us("walk")&&gn(dt.view),Sr()},r=>{dt.split=r,Sr()}),kn=sl(Ct,{current:()=>zt&&$t?{renderer:zt,display:dt,streets:ke}:void 0,move:Sr,travel:Il,exit:zl,pick:Ll}),Ct.addEventListener("webglcontextlost",r=>{r.preventDefault(),ae.hidden||Sn(new qt("CONTEXT_LOST","gpu"))}),Ct.addEventListener("webglcontextrestored",()=>{!ae.hidden&&!$t&&me("Графика восстановлена. Сейчас можно открыть карту снова.",()=>{Pr(new URLSearchParams(location.hash.slice(1)))},!0)}),window.addEventListener("resize",Re),document.addEventListener("visibilitychange",()=>{o&&(document.hidden?Ee():Re())})}function Cl(){let t=n("download");t.download="yaroslavl-centre.json.gz",t.href=L("centre.json.gz"),z(n("bibliography"),Object.keys(m.sources));for(let r of document.querySelectorAll("dialog")){let d=r.querySelector(".close");d&&(d.onclick=()=>r.close()),r.addEventListener("click",b=>{if(b.target!==r)return;let v=r.getBoundingClientRect();(b.clientX<v.left||b.clientX>v.right||b.clientY<v.top||b.clientY>v.bottom)&&r.close()})}}var Ns=0,Da=Promise.resolve();async function La(t){let r=++Ns;o?.stop(),hn();let d=document.querySelectorAll("dialog[open]");if(d.length&&(Da=Promise.all(Array.from(d,_=>new Promise(V=>{_.addEventListener("close",()=>V(),{once:!0}),_.close()})))),await Da,r!==Ns)return;let b=new URLSearchParams(t);Pl();let[v,k]=(b.get("compare")??"1010,2026").split(",").map(Number);dn(v,k,b.get("active")==="a"?"a":"b");let T=b.get("garden"),M=Number(b.get("year"));if(!b.has("year")&&Object.hasOwn(m.december,b.get("winter"))&&(M=2026),T&&Object.hasOwn(m.landscape,T)){let[_,V]=m.landscape[T];(!y.includes(M)||M<_||M>=V)&&(M=y.find(j=>_<=j&&j<V)),b.set("camera",m.gardenFocus[T].camera.join(","))}y.includes(M)&&dn(Rt==="a"?M:y[kt.a],Rt==="b"?M:y[kt.b],Rt);let R=Pr(b);if(t==="roadmap"){$o("city-help");let _=n("roadmap");return _.open=!0,_.querySelector("summary").focus(),_.scrollIntoView(),R}if(!await R||r!==Ns)return;let S=b.get("object")??t,E=Object.hasOwn(m.sites,S)?m.sites[S].row:Number(S);Object.hasOwn(m.essays,S)?await Ui(S):Number.isInteger(E)&&E>0&&E<=m.city.count&&await fn(E,y.includes(M)?F(M):kt[Rt],!y.includes(M))}function Bl(){G0(),J0(),$0(ql),jl(),Cl(),window.addEventListener("hashchange",t=>{La(new URL(t.newURL).hash.slice(1))}),La(location.hash.slice(1))}Bl()})();})();
