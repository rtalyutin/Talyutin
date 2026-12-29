"use strict";(()=>{var as=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function ro(e,t){let r=Math.imul(e+141,374761393)^Math.imul(t+735,668265263);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}var Jn=(e,t,r)=>e+(t-e)*r,is=e=>e-Math.floor(e),U1=e=>Math.max(0,Math.min(1,e));function go(e){let t=U1(e);return t*t*(3-2*t)}function Be(e,t,r,o=r){let s=e*r,a=t*o,c=Math.floor(s),l=Math.floor(a),h=c&r-1,u=l&o-1,d=c+1&r-1,f=l+1&o-1,p=go(s-c),m=go(a-l);return Jn(Jn(ro(h,u),ro(d,u),p),Jn(ro(h,f),ro(d,f),p),m)-.5}var O1=Math.PI*2;function $1(e,t,r){let o=Be(t,r,4),s=Be(t,r,32),a=Be(t,r,128),c=Be(t,r,256),l=Math.max(0,-a-.17)*3,h=.13*a+.12*c-.15*l,u=1+h+.1*s,d=7e-4*a+6e-4*c,f;if(e==="brick"||e==="paving"){let p=e==="paving",m=p?18:16,g=p?12:8,x=r*m+(p?.11:.026)*s,v=Math.floor(x),M=(v+m)%m,R=t*g+M%2*.5+(p?.47:.09)*ro(M,0)+(p?.12:.025)*s,S=ro((Math.floor(R)+g)%g,M),E=Math.abs(is(R)-.5),F=Math.abs(is(x)-.5),D=Math.min((.5-E)*(p?1.5:3.1),.5-F)-.054*l,L=go((D-.014)/(p?.15:.083)),B=(.5-E*E-F*F)*L;d+=(p?.011:.0045)*L+(p?.014:.002)*B+.0017*s,u*=Jn(p?.61:1.26,.98+.32*(S-.5)+.1*o,L),f=Jn(.94,p?.59:.77,L)+.13*a}else if(e==="timber"){let p=Math.floor(r*8),m=is(r*8),g=is(t+ro(p,8))-.5,x=m-.26-.48*ro(p,2),v=Math.exp(-g*g*790-x*x*29),M=Be(t,r,4,16)+v*x*2.7,R=r+.012*M,S=Be(t,R,8,128),E=Math.sin(O1*(R*64+.46*Be(t,R,4,32))),F=go((Be(t,R,8,256)-.25)*6),D=go(Math.min(m,1-m)*12);d+=.004*D+.009*Math.sin(Math.PI*m)+.0016*S-.001*F-.002*v,u=(.97+.25*(ro(p,3)-.5)+.24*S+.054*E-.26*F-.19*v+.4*h)*(.56+.44*D),f=.73+.1*S+.16*F}else if(e==="plaster"){let p=Be(t,r,8)+.53*s+.2*a,m=go((-p-.31)*7);d+=.0013*s+.002*o-.0013*m,u=1+.63*h+.08*p+.065*o-.105*m,f=.82+.08*s+.09*m}else if(e==="stone"){let p=Be(t+.043*s,r+.04*o,8,16),m=go((.048-Math.abs(p+.12))*20);d+=.0023*s+.002*p-.0013*l,u+=.21*p+.12*o-.08*m-.09*l,f=.72+.21*s+.14*l}else{let p=Be(t,r,64),m=go((p+.27*a-.17)*5);d+=.006*s+.002*p+.005*m,u+=.25*s+.25*o+.21*p+.14*m-.11*l,f=.91-.24*m+.07*s}return[u,d,f]}async function kc(e,t){let r=performance.now(),o=e*e,s=new Uint8ClampedArray(o*as.length*4),a=new Float32Array(o);for(let[c,[l,h,u]]of as.entries()){let d=c*o;for(let f=0;f<o;f++){(f&2047)===0&&(t?.throwIfAborted(),performance.now()-r>6&&(await(globalThis.scheduler?.yield?.()??new Promise(x=>setTimeout(x,0))),r=performance.now()));let[p,m,g]=$1(l,(f%e+.5)/e,(Math.floor(f/e)+.5)/e);a[f]=m,s[4*(d+f)]=p*127.5,s[4*(d+f)+3]=g*255}for(let f=0;f<o;f++){let p=f%e,m=a[p+1===e?f+1-e:f+1]-a[p?f-1:f+e-1],g=a[(f+e)%o]-a[(f+o-e)%o];s[4*(d+f)+1]=128+m*e*63.5/h,s[4*(d+f)+2]=128+g*e*63.5/u}}return new Uint8Array(s.buffer)}function G1(e,t,r,o){let s=r?128:256,a=e.TEXTURE_2D_ARRAY;e.activeTexture(e.TEXTURE7),e.bindTexture(a,t),e.texImage3D(a,0,e.RGBA8,s,s,as.length,0,e.RGBA,e.UNSIGNED_BYTE,o),e.generateMipmap(a),e.texParameteri(a,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(a,e.TEXTURE_MAG_FILTER,e.LINEAR);let c=e.getExtension("EXT_texture_filter_anisotropic");c&&!r&&e.texParameterf(a,c.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,e.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}function H1(e){function t(r){return Object.entries(e).filter(([,s])=>s===r).map(([s])=>"rgb=="+Number.parseInt(s.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${t("plaster")}))return 2;
 if(k==0&&(${t("stone")}))return 3;
 return -1;
}`}var Ti=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${as.map(([,e,t])=>"vec2("+e+","+t+")").join(",")});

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
`;function Ac(e,t,r,o,s){let{objectVertex:a,objectFragment:c,landVertex:l,landFragment:h}=r,u=M=>M.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),d=u(a).replace("// HISTORICAL_CLASSIFIER",H1(o)),f=[],p,m,g;function x(){g&&e.deleteTexture(g);for(let M of f)e.deleteProgram(M.program)}try{p=new t(e,d,u(c),f),m=new t(e,l,u(h),f),e.flush()}catch(M){throw x(),M}function v(M,R){e.uniform1i(M.at("moving"),Number(R)),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D_ARRAY,g),e.uniform1i(M.at("finishes"),7),e.uniform1f(M.at("detailRange"),s?45:100)}return{finish(M){for(let R of f)R.verify();if(g=e.createTexture(),!g)throw new Error("Material texture unavailable");return G1(e,g,s,M),{objects:p,land:m,bind:v,dispose:x}},dispose:x}}var Qn={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};var Y={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var Ec=[719,-282],Rc=14,yo=[Ec[0]-Math.sqrt(Y["T16.02"]**2-Rc**2),Ec[1]-Rc],Sc=Y["T16.05"],ki=[694,-309];function ve(e,t){let r=e(...t);if(r===null||!Number.isFinite(r)||r<=0)throw new Error("Нет опоры для объекта 1911 года.");return r}var tr={east:756.16,north:-316.54,angle:1.007404088974};function Jt(e,t){let{east:r,north:o,angle:s}=tr;return[r+e*Math.cos(s)-t*Math.sin(s),o+e*Math.sin(s)+t*Math.cos(s)]}var cs=Jt(10.24,14.87);var Ye={from:1911,to:1912},xo=e=>Ye.from<=e&&e<Ye.to;var Y1={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},Pc={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},er={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},K1={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},Fc={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},Z1={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},vo={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},J1={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function Ht(e,t,r,o,s=0){return{id:e,cover:t,...Ye,...r,priority:J1[t],points:o,width:s}}var or=Ht("sobornaya","square",Y1,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),Ai=[or,Ht("west-yard","court",Pc,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),Ht("school-yard","court",Pc,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),Ht("volga","bank",Fc,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),Ht("kotorosl","bank",Fc,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),Ht("orchard","turf",er,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),Ht("north-verge","turf",er,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),Ht("west-verge","turf",er,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),Ht("carriage-verge","worn",K1,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),Ht("belfry-verge","turf",er,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),Ht("lime-verge","turf",er,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),Ht("through","foot",vo,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),Ht("cathedral","foot",vo,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],Y["T18.02"]),Ht("carriage","cart",Z1,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],Y["T18.03"]),Ht("crossing","sand",vo,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),Ht("close","foot",vo,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),Ht("school","sand",vo,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),Ht("south","foot",vo,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),Ht("bypass","foot",vo,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),Ht("riverside","foot",vo,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],Ic=Y["T17.01"]*Y["T17.02"],zc=Math.atan2(-18.8,35.5),Q1={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},_c={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},Ei=.16*.73,Dc=Y["T14.07"]/2+Ei,Ri=[{id:"chain-road",...Ye,...Q1,a:[676.5-Ic*Math.cos(zc),-281.66-Ic*Math.sin(zc)],b:[676.5,-281.66],spans:Y["T17.01"],linked:!0},{id:"portico-south",...Ye,..._c,a:[732.98,-322.05],b:Jt(-Dc,16.65),spans:6,linked:!1},{id:"portico-north",...Ye,..._c,a:Jt(Dc,16.65),b:[749.48,-295.8],spans:5,linked:!1}],Si={id:"pendant",...Ye,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},ls={id:"west-door",...Ye,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},Lc=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],qc=[...new Set([...Ai,...Ri,Si,ls].flatMap(e=>e.sources))];var mn={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},tf=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],ef=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function Pi(e,t,r){let o=[],s=[],a={routes:o,posts:s};if(e>=1930)return a;function c(l,h,u,d,f=0){o.push({key:l,material:mn[h],width:u,points:d,taper:f})}for(let l of t)if(!(!ef.has(l)||xo(e)&&["green-garden","green-fountain","green-lyceum"].includes(l)))for(let[h,u,d]of r.gardens[l].ways)l==="green-ilyinsky"&&d!==r.gardens[l].ways[0][2]||c(l,l==="green-ruins"?"works":h,u,d);if(e>=1900&&(c("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),e>=1902&&c("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),e>=1905&&e<1918&&c("volga","promenade",6.8,[[374.7,480],[354,531]],3),e>=1902&&t.includes("green-lyceum")){for(let{id:l,cover:h,width:u,points:d,taper:f}of Qn.ways)c(l,h,u,d,f);s.push([...Qn.lamp,"lantern"]),xo(e)&&s.push([...cs,"lantern"])}return e>=1909&&e<1918&&(s.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),e>=1910&&s.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),a}var Ne=64,le=2,Ee=Ne*le+2,pn=Ee*Ee*4,jc=(e,t)=>e+16+(t+16)*32,of=e=>Math.min(1,Math.max(0,e)),Fi=(e,t)=>4*(1+e+Ee*(1+t));function nf(e,t){let r=new Uint8Array(1024),o=1;function s(u,d){let f=Math.floor(u/Ne),p=Math.floor(d/Ne);if(Math.abs(f+.5)>=16||Math.abs(p+.5)>=16)throw new RangeError("street atlas bounds");let m=jc(f,p);r[m]||(r[m]=o++)}let a=[];for(let u of e){let{points:d,width:f}=u,p=0;for(let m=1;m<d.length;m++){let[g,x]=d[m-1],[v,M]=d[m],R=v-g,S=M-x,E=Math.hypot(R,S);if(!E)continue;a.push({route:u,x:g,y:x,dx:R/E,dy:S/E,start:p,length:E});let F=f/2+2,D=Math.ceil(E/8);for(let L=0;L<=D;L++){let B=g+R*L/D,H=x+S*L/D;for(let J of[-F-4,F+4])for(let U of[-F-4,F+4])s(B+J,H+U)}p+=E}u.length=p}for(let{x:u,y:d}of t)for(let f of[-18,18])for(let p of[-18,18])s(u+f,d+p);if(o>255)throw new RangeError("street atlas capacity");let c=new Uint8Array(o*pn),l=[];for(let u=0;u<1024;u++){let d=r[u];if(!d)continue;let f=u%32,p=Math.floor(u/32);c[4*(f+p*Ee)]=d,l.push({x:(f-16)*Ne,y:(p-16)*Ne,offset:d*pn,blocks:new Uint8Array(Ee*Ee)})}function h(u,d){let f=Math.floor(u/Ne),p=Math.floor(d/Ne);if(f<-16||f>=16||p<-16||p>=16)return 0;let m=r[jc(f,p)];return m?m*pn+Fi(Math.floor(le*(u-f*Ne)),Math.floor(le*(d-p*Ne))):0}return{data:c,pages:l,segments:a,locate:h,count:o}}function rf({data:e,pages:t,segments:r}){for(let{x:o,y:s,dx:a,dy:c,length:l,start:h,route:u}of r){let{width:d,taper:f,material:p}=u,m=d*.5+1;for(let g of t){let x=o-g.x,v=s-g.y,M=Math.max(-1,Math.floor((x+Math.min(0,a*l)-m)*le)),R=Math.max(-1,Math.floor((v+Math.min(0,c*l)-m)*le)),S=Math.min(Ee-2,Math.ceil((x+Math.max(0,a*l)+m)*le)),E=Math.min(Ee-2,Math.ceil((v+Math.max(0,c*l)+m)*le));if(!(S<M||E<R))for(let F=R;F<=E;F++)for(let D=M;D<=S;D++){let L=(D+.5)/le-x,B=(F+.5)/le-v,H=Math.min(l,Math.max(0,L*a+B*c)),J=Math.hypot(L-H*a,B-H*c);if(J>=m)continue;let U=f?of(Math.min(h+H,u.length-h-H)/f):1,X=g.offset+Fi(D,F);U*(m-J)<=e[X]*e[X+1]/7650||(e[X]=Math.round((m-J)*30),e[X+1]=Math.round(U*255),e[X+2]=Math.max(0,Math.round((p===mn.promenade?4+c*L-a*B:J)*28)),e[X+3]=p)}}}}function Ii({data:e,bottom:t}){let r=1/0,o=-1/0,s=1/0,a=-1/0,c=Math.max(1,t+.65);for(let h=0;h<e.length;h+=4)e[h+2]>c||(r=Math.min(r,e[h]),o=Math.max(o,e[h]),s=Math.min(s,e[h+1]),a=Math.max(a,e[h+1]));if(r>o)return[];if(Math.max(o-r,a-s)<55||Math.min(o-r,a-s)<3)return[[r,s,o,a]];let l=[];for(let h=0;h<e.length;h+=12)Math.min(e[h+2],e[h+6],e[h+10])>c||l.push([Math.min(e[h],e[h+4],e[h+8]),Math.min(e[h+1],e[h+5],e[h+9]),Math.max(e[h],e[h+4],e[h+8]),Math.max(e[h+1],e[h+5],e[h+9])]);return l}function sf(e,t,r,o,s,a,c,l,h){for(let[u,d,f,p]of l){let m=(u+f)*.5*a,g=(d+p)*.5*c,x=t-e.x+o*m-s*g,v=r-e.y+s*m+o*g,M=(f-u)*.5*a+.21,R=(p-d)*.5*c+.21,S=Math.abs(o)*M+Math.abs(s)*R,E=Math.abs(s)*M+Math.abs(o)*R,F=Math.max(-1,Math.floor((x-S)*le)),D=Math.min(Ee-2,Math.ceil((x+S)*le)),L=Math.max(-1,Math.floor((v-E)*le)),B=Math.min(Ee-2,Math.ceil((v+E)*le));if(!(D<F||B<L))for(let H=L;H<=B;H++)for(let J=F;J<=D;J++){let U=(J+.5)/le-x,X=(H+.5)/le-v;if(Math.abs(U*o+X*s)>M||Math.abs(X*o-U*s)>R)continue;let V=Fi(J,H)/4;e.blocks[V]=Math.max(e.blocks[V],h)}}}function af({meta:e,forms:t},r,o,s,a,c){let l=r.positions,h=new Map;if(a.pages.length){for(let u=1;u<=e.count;u++){let d=u*16;if(o<l[d+11]||o>=l[d+15])continue;let f=l[d],p=l[d+1],m=s(u),g=m[0],x=t.get(g);if(!x||m[6]==="navigation"||g==="reed")continue;if(g==="park-light"&&f>=-300&&f<=-210&&p>=280&&p<=510){(o>=1909&&o<1918||o>=1924&&o<1930)&&c.push({x:f,y:p,z:l[d+2]+3.85*l[d+6],type:"existing",id:u});continue}let v=l[d+4],M=l[d+5],R=x.radius*Math.max(v,M)+1;if(!(f+R<-1024||f-R>1024||p+R<-1024||p-R>1024)){for(let S of a.pages)if(!(f+R<S.x||p+R<S.y||f-R>S.x+Ne||p-R>S.y+Ne)){if(!h.has(g)){let E=["tree","garden","grove","avenue"].includes(m[6])||["garden-lime","orchard-apple","garden-spruce"].includes(g);h.set(g,E?[[-.24,-.24,.24,.24]]:Ii(x))}sf(S,f,p,Math.cos(l[d+3]),Math.sin(l[d+3]),v,M,h.get(g),x.top*l[d+6]>1.8?2:1)}}}for(let{offset:u,blocks:d}of a.pages)for(let f=0;f<d.length;f++)d[f]&&(a.data[u+4*f+1]=0)}}function cf(e,t){let r=[];for(let s of e.pages)r[s.offset/pn]=s.blocks;function o(s,a){let c=e.locate(s,a);return c&&r[Math.floor(c/pn)][c%pn/4]===2}for(let s=0;s<t.length;s++){let a=t[s],c=32+s;a.row=c;for(let l=-1;l<=128;l++){let h=(l+.5)*Math.PI/64,u=Math.cos(h),d=Math.sin(h),f=.25;for(;f<16&&!o(a.x+f*u,a.y+f*d);)f+=.25;e.data[4*(l+1+c*Ee)]=Math.round(f*255/16)}}}function Cc(e,t,r,o,s){let{routes:a,posts:c}=Pi(r,t.gardens,e.plan),l=c.map(([g,x,v])=>({x:g,y:x,z:t.surface.level(g,x)+(v==="arc"?5.15:3.45),type:v}));s&&l.push(s);let h=nf(a,l);rf(h),af(e,t,r,o,h,l),cf(h,l);let{data:u,count:d,locate:f}=h;function p(g,x){let v=f(g,x);if(!(!v||u[v]<=17||u[v+1]<=35)){if(u[v+3]!==mn.verge||c.some(([M,R])=>(M-g)**2+(R-x)**2<.32**2))return"sealed";if(u[v]>32&&u[v+1]>94)return"yard"}}let m=tf.filter(([g])=>a.some(x=>x.key===g));return{data:u,count:d,side:Ee,lights:l,habitat:p,locate:f,visits:m,routes:a}}function lf(e){let t=e*e,r=new Uint8ClampedArray(t*4),o=new Float32Array(t),s=7721,a=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),c=14,l=16,h=Array.from({length:c*l},()=>[.14+.72*a(),.14+.72*a(),a()]);for(let d=0;d<e;d++)for(let f=0;f<e;f++){let p=(f+.5)/e*c,m=(d+.5)/e*l,g=Math.floor(p),x=Math.floor(m),v=1/0,M=1/0,R=0;for(let J=x-1;J<=x+1;J++)for(let U=g-1;U<=g+1;U++){let[X,V,C]=h[(U+c)%c+(J+l)%l*c],N=(p-U-X)**2+(m-J-V)**2;N<v?(M=v,v=N,R=C):N<M&&(M=N)}let S=Math.sqrt(v),E=Math.sqrt(M)-S,F=.49+.19*R,D=Math.min(1,Math.max(0,Math.min(E*.61-.012,F-S)*5.15)),L=D*(2-D),B=a()-.5,H=d*e+f;o[H]=.0017*B+(.012+.012*R)*L*(1-.77*v),r[H*4]=128*(.69+L*(.205+.405*R-.113*v)+.18*B),r[H*4+3]=255*(.96-L*(.12+.21*R)+.054*B)}let u=127*e/(2*2.56);for(let d=0;d<e;d++)for(let f=0;f<e;f++){let p=d*e+f;r[p*4+1]=128+(o[d*e+(f+1)%e]-o[d*e+(f+e-1)%e])*u,r[p*4+2]=128+(o[(d+1)%e*e+f]-o[(d+e-1)%e*e+f])*u}return new Uint8Array(r.buffer)}function Vc(e,t){let r=e.createTexture(),o=t?128:256;e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,o,0,e.RGBA,e.UNSIGNED_BYTE,lf(o)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR);let s=e.getExtension("EXT_texture_filter_anisotropic");return s&&e.texParameterf(e.TEXTURE_2D,s.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t?2:4,e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),e.generateMipmap(e.TEXTURE_2D),r}var Bc=`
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
`;var nr=6,Uc=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,No=Uc+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${nr}];
uniform vec2 lampGainId[${nr}];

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
`;function ff(e){let t=[],r=0,o=(l,h,u)=>[Math.cos(l)*h,Math.sin(l)*h,u];function s(l,h,u,d){let f=h[0]-l[0],p=h[1]-l[1],m=h[2]-l[2],g=u[0]-l[0],x=u[1]-l[1],v=u[2]-l[2],M=p*v-m*x,R=m*g-f*v,S=f*x-p*g,E=Math.max(1e-8,Math.hypot(M,R,S));for(let F of[l,h,u])t.push(...F,M/E,R/E,S/E,d)}function a(l,h,u,d=0,f=10){for(let p=0;p<f;p++){let m=Math.PI*2*p/f+.33,g=Math.PI*2*(p+1)/f+.33,x=o(m,l,r),v=o(g,l,r),M=o(g,h,u),R=o(m,h,u);s(x,v,M,d),s(x,M,R,d)}r=u}r=-.24;let c=e?5.15:3.45;if(a(.178,.178,.12,1),a(.178,.122,.175),a(.122,.103,.55),a(.103,.117,.59,1),a(.117,.075,.66),a(.075,.049,c-.57),a(.052,.081,c-.52,1),a(.081,.071,c-.45),a(.071,.149,c-.27),e)a(.148,.173,c-.195,1),a(.173,.238,c-.073,2),a(.238,.21,c+.13,2),a(.21,.139,c+.216,2),a(.139,.337,c+.24),a(.337,.099,c+.37);else{a(.14,.221,c-.228,1,4),a(.221,.214,c-.2,0,4);let l=r;a(.207,.297,c+.218,2,4);for(let h=0;h<4;h++){let u=Math.PI*.5*h+.33,d=o(u-.075,.224,l),f=o(u+.075,.224,l),p=o(u+.058,.312,r),m=o(u-.058,.312,r);s(d,f,p,0),s(d,p,m,0)}a(.31,.323,c+.25,1,4),a(.323,.35,c+.272,0,4),a(.35,.073,c+.438,0,4)}return a(.082,.068,r+.068,1),a(.068,0,r+.103),new Float32Array(t)}var Oc=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,hf=Oc+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,uf=`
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
`,df=`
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
`,pf=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function $c(e,t,r,{header:o,lens:s,skyVertex:a,shadowLight:c,depthFragment:l}){let h=new t(e,o+s+Oc+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",l),u=new t(e,o+s+hf,o+s+c+uf),d=new t(e,o+s+df,o+pf),f=new t(e,a,o+Uc+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),p=Vc(e,r),m=new Map;function g(x){if(!m.has(x)){let v=ff(x==="arc"),M=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferData(e.ARRAY_BUFFER,v,e.STATIC_DRAW),m.set(x,{buffer:M,vertices:v.length/7})}return m.get(x)}return{compact:r,detailProgram(x,v){return new t(e,o+s+x,v?o+s+c+No+v:l)},mesh:g,paving:p,depth:h,posts:u,glow:d,sky:f,dispose(){e.deleteTexture(p);for(let{buffer:x}of m.values())e.deleteBuffer(x);for(let x of[h,u,d,f])e.deleteProgram(x.program)}}}function Nc(e,t,r){let o=e.createVertexArray(),s=e.createBuffer();if(e.bindVertexArray(o),t){e.bindBuffer(e.ARRAY_BUFFER,t.buffer);for(let a=0;a<3;a++)e.enableVertexAttribArray(a),e.vertexAttribPointer(a,a===2?1:3,e.FLOAT,!1,28,a*12)}return e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array(r),e.STATIC_DRAW),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,16,0),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),{draw(){e.bindVertexArray(o),e.drawArraysInstanced(e.TRIANGLES,0,t?.vertices??6,r.length/4),e.bindVertexArray(null)},dispose(){e.deleteVertexArray(o),e.deleteBuffer(s)}}}var rr=class{constructor(t,r,o,s,a){this.gl=t,this.programs=r,this.square=a;let{data:c,count:l,side:h,lights:u,habitat:d,visits:f}=s;this.visits=f,this.habitat=d,this.lights=u,this.barriers=u.filter(m=>!m.id&&m.type!=="pendant").map(({x:m,y:g})=>[m,g,m,g,.15]),this.field=t.createTexture();let p=t.TEXTURE_2D_ARRAY;t.bindTexture(p,this.field),t.texImage3D(p,0,t.RGBA8,h,h,l,0,t.RGBA,t.UNSIGNED_BYTE,c),t.texParameteri(p,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(p,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(p,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(p,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.groups=new Map;for(let m of["lantern","arc"]){let g=u.filter(x=>x.type===m).flatMap(({x,y:v})=>[x,v,o.surface.level(x,v),0]);g.length&&this.groups.set(m,Nc(t,r.mesh(m),g))}u.length&&(this.halo=Nc(t,null,u.flatMap(({x:m,y:g,z:x,type:v})=>[m,g,x,+(v==="lantern")])))}pools=new Float32Array(nr*4);gains=new Float32Array(nr*2);prepare(t,r){if(this.night=r,this.active=0,!r||!this.lights.length)return;let[o,s,a]=t.eye,c=this.programs.compact?70:120,l=this.lights.map(h=>({...h,d:Math.hypot(o-h.x,s-h.y,a-h.z)})).filter(h=>h.d<c).sort((h,u)=>h.d-u.d).slice(0,this.programs.compact?4:nr);for(let h of l){let u=this.active++;this.pools.set([h.x,h.y,h.z,h.type==="lantern"?-h.row:h.row],u*4),this.gains.set([Math.min(1,(c-h.d)/(c*.32)),h.id??0],u*2)}}bind(t,r=!1){let o=this.gl;o.uniform1i(t.at("nocturne"),Number(this.night)),o.uniform1i(t.at("litCount"),this.active),this.active&&(o.uniform4fv(t.at("pools[0]"),this.pools),o.uniform2fv(t.at("lampGainId[0]"),this.gains)),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D_ARRAY,this.field),o.uniform1i(t.at("blocks"),8),r&&(t.sampler("roundStone",9,this.programs.paving),o.uniform1i(t.at("sobornaya"),+!!this.square),t.sampler("squareMap",10,this.square?.texture??this.programs.paving))}draw(t,r,o=!1){if(this.square?.draw(t,r,o),!this.lights.length)return;let s=this.gl,a=o?this.programs.depth:this.programs.posts;a.use(t,r.centre,r.span),o||(s.uniform1i(a.at("nocturne"),Number(this.night)),a.sampler("shade",3,r.shadows.depth));for(let[c,l]of this.groups)o||s.uniform1i(a.at("electric"),+(c==="arc")),l.draw()}glow(t,r){if(!this.night||!this.halo)return;let o=this.gl;this.programs.glow.use(t,r.centre,r.span),o.depthMask(!1),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),this.halo.draw(),o.blendFunc(o.ONE,o.ZERO),o.disable(o.BLEND),o.depthMask(!0)}dispose(){this.square?.dispose(),this.gl.deleteTexture(this.field),this.halo?.dispose();for(let t of this.groups.values())t.dispose()}};var Uo=Math.PI,hs=2*Uo,zi=2.39996323,so=3;function bn(e){let t=Math.imul(e^e>>>16,73244475);return t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function Oo(e){let t=e|0;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}var _t=(e,t)=>e.map((r,o)=>r+t[o]),Re=(e,t)=>e.map(r=>r*t),$e=(e,t,r)=>e.map((o,s)=>o+(t[s]-o)*r),Ue=(e,t)=>e.map((r,o)=>r-t[o]),fs=([e,t,r],[o,s,a])=>[t*a-r*s,r*o-e*a,e*s-t*o],Oe=e=>Re(e,1/Math.max(1e-4,Math.hypot(...e))),Lt=(e,t,r)=>[Math.cos(e)*t,Math.sin(e)*t,r],sr=[0,0,1],$o={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},Se=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function gn(e,t){let[r,o,s,a,c]=$o[e],l=Oo(83409+t*2307+e.charCodeAt(0)*161),h=(V,C)=>V+(C-V)*l(),u=e==="hanging",d=e==="slender",f=e==="spire",p=e==="open",m=e==="fruit",g=e==="thicket",x=s*(.85+.13*t),v=a*(.94+.087*t),M=[],R=[];function S(V,C,N){M.push({points:V,radii:C,order:N})}function E(V,C,N,nt,tt){let st=[],ct=f?4:6;for(let Q=0;Q<ct;Q++){let ut=Q%2===0?1:-1,ft=Q===0?0:ut*h(.44,1.69)*(1+Q*.08),pt=nt+(Q===0?.1:h(-.89,.74)),xt=N*h(.66,1.14)*(Q>3?.78:1),mt=Lt(C+ft,Math.cos(pt)*xt,Math.sin(pt)*xt),zt=Lt(C+ft+Uo/2,1,0),Rt=Q===0?h(-.28,.28):ut*h(.15,1.12),Zt=_t(Re(zt,Math.cos(Rt)),Re(Oe(fs(mt,zt)),Math.sin(Rt)));st.push({forward:mt,across:Re(Zt,xt*h(.455,.689)),bend:xt*(tt+h(.08,.31)),tile:l()>.5?1:0,gain:h(.8,1.15)})}R.push({p:V,sprays:st})}let F=h(0,hs),D=h(.07,.22)*o*(f?.38:1),L=V=>{let C=Math.max(0,V/r);return _t(Lt(F,D*C,V),Lt(F+1.97,o*(m?.096:.057)*Math.sin(9*C+t)*Math.min(1,C*3.9),0))},B=V=>v*Math.pow(Math.max(.001,1-V),.76),H=f?.995:p?.891:e==="fruit"?.665:.823,J=[-.62,0,.11,Math.min(.44,.76*x*r),x*r];for(let V=1;V<=7;V++)J.push(r*(x+(H-x)*V/7));let U=J.map(L),X=V=>{let C=J.findIndex(N=>N>=V);return C<1?C<0?U.at(-1):U[0]:$e(U[C-1],U[C],(V-J[C-1])/(J[C]-J[C-1]))};S(U,J.map((V,C)=>C<4?v*[1.39,1.57,1.3,1.065][C]:B(V/r/H)),0);for(let V=0;V<6;V++){let C=F+V*zi,N=v*h(1.8,2.45);S([_t(L(.23),Lt(C,v*.54,h(.04,.27))),Lt(C,N*.53,.09),Lt(C,N,-.1)],[v*.53,v*.43,.014],1)}if(f||p){for(let V=0;V<c;V++){let C=V/c,N=f?6:5;for(let nt=0;nt<N;nt++){let tt=r*(x+(H-x)*C)+h(-.023,.023)*r,st=F+zi*V+hs*nt/N+h(-.24,.24),ct=o*h(.61,.87)*(f?1-.89*C:.96-.42*C*C),Q=X(tt),ut=r*(f?-.006-.031*Math.min(1,C*5)+.055*C:h(.05,.115)),ft=_t(Q,Lt(st-.12,ct*.48,ut*.47-(f?.31:.12))),pt=_t(Q,Lt(st,ct,ut));S([Q,ft,pt],[.063*(1-.64*C),.031,.006],2);let xt=o*(f?.36:.426)*(1-.57*C);E($e(ft,pt,.43),st,xt,f?.14:.53,f?.23:.04),C<.87&&E(ft,st+h(-.6,.6),xt*.93,f?-.24:.24,.16)}}E(X(r*(H-.046)),F,o*.24,1.34,0)}else for(let V=0;V<c;V++){let C=V/(c-1),N=F+zi*V+h(-.37,.37),nt=r*(x+C*(H-x)*.94),tt=r*(x+(g?.24:.182)+C*(.896-x-(g?.24:.182))+h(-.057,.057)),st=o*h(.615,.8)*(1-(m?.61:.81)*Math.pow(C,m?2.85:3.45)),ct=X(nt),Q=_t(L(tt),Lt(N,st,0)),ut=h(-.184,.184)*st,ft=_t($e(ct,Q,.29),Lt(N+Uo/2,ut*.68,h(-.052,.168)*st)),pt=_t($e(ct,Q,.62),Lt(N+Uo/2,ut,h(-.12,.16)*st)),xt=Math.min(v*h(.46,.663)*(1-.57*C),.775*B(nt/r/H));S([ct,ft,pt,Q],[xt,xt*.77,xt*.46,.016],2);let mt=o*(d?.443:m?.371:.34)*h(.86,1.15),zt=u?-.81:d?-.18:C*.65-.02;E(Q,N,mt,zt,u?.39:.1);for(let Rt=0;Rt<4;Rt++){let Zt=Rt===0?ft:Rt===1?pt:$e(pt,Q,Rt===2?.39:.74),bt=N+(Rt%2?1:-1)*h(.63,1.38),re=r*(Rt<2?h(.069,.157):h(-.028,.086))*(1-.53*C),eo=_t(Zt,Lt(bt,o*h(.17,.319)*(1-.46*C),re)),ee=_t($e(Zt,eo,.49),Lt(bt+.93,mt*.097,h(-.115,.116)));if(S([Zt,ee,eo],[xt*(Rt<2?.47:.27),xt*.177,.008],3),E(eo,bt,mt*h(.77,1.17),zt+h(-.51,.42),u?.47:.13),Rt%2===0||!g&&Rt===1){let ae=_t(ee,Lt(N-.44,mt*.534,mt*.21));S([ee,ae],[.022,.007],4),E(ae,N-.44,mt*.84,zt+.39,.13)}}}return{name:e,h:r,r:o,branch:M,shoots:R,spruce:f,pine:p,narrow:d,droop:u,thicket:g}}function us(e,t){let{h:r,r:o,narrow:s,spruce:a,pine:c,droop:l,branch:h,shoots:u}=e,d=[],f=[];function p(E,F,D,L,B,H,J){let U=d.length/11;return d.push(...E,...F,D,L,B,H,J),U}function m(E,F,D,L){f.push(E,F,D,F,L,D)}function g({points:E,radii:F,order:D}){let L=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][t][D];if(!L)return;if(t===0&&(D===0||D===2||D===3)){let V=[],C=[];for(let N=0;N<E.length;N++)if(N>0&&N+1<E.length&&(D!==0||N>2))for(let nt of[-.23,0,.23]){let tt=nt>0?N+1:N-1,st=$e(E[N-1],E[N+1],.5),ct=Ue(st,E[N]),Q=Math.min(.139,.68*F[N]/Math.max(.001,Math.hypot(...ct)));V.push(nt===0?_t(E[N],Re(ct,Q)):$e(E[N],E[tt],Math.abs(nt))),C.push(nt===0?F[N]*(D===0?1.029:1.103):F[N]*.77+F[tt]*.23)}else V.push(E[N]),C.push(F[N]),N===0&&D===2&&(V.push($e(E[0],E[1],.16)),C.push(F[0]*1.073));E=V,F=C}let B=E.map((V,C)=>C).filter(V=>t===0||V===0||V===E.length-1||(D===0?V===3||V>=4&&(V-4)%t===0:t===1&&V===2)),H,J,U=0,X=Math.max(1,Math.round(hs*F[0]/1.25));for(let[V,C]of B.entries()){let N=Oe(Ue(E[B[Math.min(V+1,B.length-1)]],E[B[Math.max(0,V-1)]]));H||(H=Math.abs(N[2])>.85?[0,1,0]:sr);let nt=Oe(fs(N,H));H=Oe(fs(nt,N)),V&&(U+=Math.hypot(...Ue(E[C],E[B[V-1]])));let tt=d.length/11;for(let st=0;st<=L;st++){let ct=hs*st/L,Q=_t(Re(H,Math.cos(ct)),Re(nt,Math.sin(ct))),ut=D===0?1+(.036+.127*Math.max(0,1-Math.abs(E[C][2])*1.67))*Math.sin(ct*5+C*.27):1,ft=_t(E[C],Re(Q,F[C]*ut)),pt=Q;if(D===2&&U<F[0]*3.4){let xt=Oe([ft[0]-E[0][0],ft[1]-E[0][1],0]),mt=Math.min(1,Math.max(0,(U/F[0]-.88)/2.52));pt=Oe($e(xt,Q,.12+.88*mt*mt*(3-2*mt)))}p(ft,pt,X*st/L,U*.532,s?1:0,.79+.17*Math.min(1,Math.max(0,ft[2])),0),V&&st&&m(J+st-1,J+st,tt+st-1,tt+st)}J=tt}}function x(E,F,D,L,B,H,J){let U=_t(_t(E,F),[0,0,-L]),X=(st,ct,Q,ut)=>{st[2]<.45&&(st=[st[0],st[1],.05+.4*Math.exp((st[2]-.45)/.4)]);let ft=st[2]/r,pt=[st[0]/o,st[1]/o,(ft-.58)*2.43],xt=Oe(_t(pt,[0,0,.19])),mt=Math.min(1,Math.max(0,.19+ft*.52+Math.hypot(...pt)*.36));return p(st,xt,ct,Q,B,H*(.46+.63*mt),ut)},V=Re(D,.78),C=X(Ue(E,V),0,0,0),N=X(_t(E,V),1,0,0),nt=X(Ue(U,D),0,1,1),tt=X(_t(U,D),1,1,1);if(J){let st=_t($e(E,U,.52),[0,0,L*.54]),ct=X(Ue(st,D),0,.52,.42),Q=X(_t(st,D),1,.52,.42);m(C,N,ct,Q),m(ct,Q,nt,tt)}else m(C,N,nt,tt)}let v=a||c?5:l?4:s?3:2;if(t===4){let E=a?.27:c?.72:.62;for(let D=0;D<2;D++){let L=Lt(D*Uo/2,o*1.32,0),B=[0,0,-.03*r],H=[0,0,r*1.13],J=(U,X,V)=>p(U,Oe([U[0]/o,U[1]/o,V*1.5-.45]),X,V,7+Object.keys($o).indexOf(e.name),.91,0);m(J(Ue(B,L),0,0),J(_t(B,L),1,0),J(Ue(H,L),0,1),J(_t(H,L),1,1))}let F=(D,L)=>p([2*o*D,2*o*L,r*E],Oe([D,L,.45]),D+.5,L+.5,6,.98,0);m(F(-.5,-.5),F(.5,-.5),F(-.5,.5),F(.5,.5))}if(t<4)for(let E of h){if(g(E),t===3&&E.order===2||t===2&&E.order===3){let H=E.points[0],J=E.points.at(-1),U=Oe(Ue(J,H)),X=Re(Oe(fs(U,sr)),E.radii[0]),V=p(_t(H,X),sr,0,0,0,1,0);p(Ue(H,X),sr,1,0,0,1,0),p(J,sr,.5,1,0,1,0),p(_t(H,[0,0,E.radii[0]]),X,0,0,0,1,0),p(Ue(H,[0,0,E.radii[0]]),X,1,0,0,1,0),f.push(V,V+1,V+2,V+3,V+4,V+2)}if(t!==3||E.order!==2)continue;let F=E.points.at(-1),D=Math.atan2(F[1],F[0]),L=(a?.429:c?.53:.637)*o*(a?1-.62*F[2]/r:1),B=_t(F,Lt(D,-L*.485,-L*.65));x(B,Lt(D,L*.58,L*1.53),Lt(D+Uo/2,L,0),0,6,.94,!1),x(_t(B,Lt(D,-L*.5,L*.8)),Lt(D,L*1.81,L*.12),Lt(D+Uo/2,L*.91,L*.38),.14,6,.91,!1),!a&&!c&&(x(_t(B,Lt(D+1.1,L*.46,.31*L)),Lt(D+.41,L*.88,L*1.12),Lt(D-.46,L*.87,0),.22,6,1,!1),x(_t(B,Lt(D-.92,L*.54,L*.63)),Lt(D-1.4,.91*L,.57*L),Lt(D-.27,L*.83,-.3*L),0,6,.95,!1))}for(let E=0;t<3&&E<u.length;E++){let{p:F,sprays:D}=u[E],L=t===2?3:t===1?Math.min(5,D.length):D.length;for(let B=0;B<L;B++){let{forward:H,across:J,bend:U,gain:X,tile:V}=D[B],C=t===2?1.079:t===1?1.037:1;x(F,Re(H,C),Re(J,t===2?1.32:C),U,v===2?v+V:v,X,t===0&&B<4)}}let M=d.length/11;if(M>65535)throw new RangeError("Oversized tree mesh");let R=new Float32Array(M*7),S=new Int8Array(R.buffer);for(let E=0;E<M;E++){let F=E*11,D=E*28;for(let L=0;L<3;L++)R[7*E+L]=d[F+L],S[D+12+L]=Math.round(d[F+3+L]*127);S[D+15]=Math.round(d[F+10]*127),R[7*E+4]=d[F+6],R[7*E+5]=d[F+7],S[D+24]=d[F+8],S[D+25]=Math.min(255,Math.round(d[F+9]*192))}return{data:R,indices:new Uint16Array(f)}}var Gc=e=>"rgb("+e.map(Math.round).join(",")+")";function mf(e,t){let r=Oo(t?1729:914),o=e.canvas.width,s=e.createImageData(o,o),a=Float32Array.from({length:256*256},()=>r());function c(h,u,d,f){h*=d,u*=f;let p=Math.floor(h),m=Math.floor(u),g=(x,v)=>a[(x&d-1)+((v&f-1)<<8)];return((1-h+p)*g(p,m)+(h-p)*g(p+1,m))*(1-u+m)+((1-h+p)*g(p,m+1)+(h-p)*g(p+1,m+1))*(u-m)}let l=new Float32Array(o);for(let h=0;h<o;h++){for(let u=0;u<o;u++){let d=u/o,f=h/o,p=d+.044*c(d,f,8,4)+.013*c(d,f,32,16)+.003*c(d,f,128,32),m=f+.013*c(d,f,8,16),g=Math.abs(c(p,m,32,8)-.48),x=c(p,m,64,16),v=.5+.5*Math.tanh((x-.43)*11),M=c(p,m,128,32),R=c(d,m,16,128);l[u]=t?.81+.16*R-.52*Math.max(0,1-g*5)*Math.pow(M,2)-.51*Math.max(0,R-.74)*3.6:.22+.185*c(p,m,8,4)+.315*Math.min(1,g*7)+.167*v+.18*M+.129*(r()-.5)}for(let u=0;u<o;u++){let d=4*(u+h*o);s.data[d]=l[u]*255,s.data[d+1]=c(u/o,h/o,16,32)*255,s.data[d+2]=128+260*(l[(u+1)%o]-l[(u+o-1)%o]),s.data[d+3]=255}}e.putImageData(s,0,0)}function bf(e,t){let r=Oo(751*t+331),o=t===5,s=t===4,a=Math.PI*2,c=(u,d,f,p,m,g)=>{e.lineWidth=m,e.strokeStyle=g,e.beginPath(),e.moveTo(u,d),e.lineTo(f,p),e.stroke()},l="rgb(87,76,48)";function h(u,d,f,p,m){let g=p*Math.cos(f),x=p*Math.sin(f),v=o?.081:s?.125:.24+r()*.16,M=g*v,R=x*v,S=m*(.59+r()*.64);e.fillStyle=Gc([S*(.86+r()*.259),S,S*(.73+r()*.53)]),e.beginPath(),e.moveTo(u,d),e.quadraticCurveTo(u+g*.17-R*1.69,d+x*.17+M*1.69,u+g,d+x),e.quadraticCurveTo(u+g*.4+R*1.39,d+x*.4-M*1.39,u,d),e.fill(),!o&&p>9&&(c(u,d,u+g*.78,d+x*.78,.61,"rgba(248,251,147,.44)"),e.fillStyle="rgba(18,30,19,.21)",e.beginPath(),e.moveTo(u,d),e.lineTo(u+g,d+x),e.quadraticCurveTo(u+g*.4+R*1.39,d+x*.4-M*1.39,u,d),e.fill())}for(let u=0;u<16;u++){let d=u/16,f=128+Math.sin(d*6)*5,p=d*226,m=128+Math.sin((u+1)/16*6)*5,g=(u+1)/16*226;c(f,p,m,g,3.3-2.8*d,l);let v=(u%2===0?1:-1)*(o?.87:1)*Math.min(103,(u===15?13:59+45*r())*Math.sin(.4+d*2.37)),M=Math.min(220-p,o?49:32+35*r()),R=o?17:10;for(let S=0;S<R;S++){let E=S/R,F=f+v*E,D=p+M*E*E*.34+M*.66*E,L=f+v*(E+1/R),B=p+M*(E+1/R)*(.66+.34*(E+1/R));c(F,D,L,B,1.6-E,l);let H=S%2===0?1:-1,J=Math.atan2(B-D,L-F)+H*(.39+.74*r()),U=o?16+10*r():9+11*r(),X=L+Math.cos(J)*U*.7,V=B+Math.sin(J)*U*.7;o||c(L,B,X,V,.93,l);let C=165+r()*38+15*E;for(let N=0;N<(o?3:6);N++){let nt=N*.16,tt=N%2===0?1:-1;h(L+(X-L)*nt,B+(V-B)*nt,J+tt*r()*(o?.55:1.26),U*(.57+.46*r()),C)}}}for(let u=0;u<21;u++)h(125+r()*10,220+r()*8,a*r(),9+r()*9,201)}function gf(e,t){let r=Oo(193885);function o(d,f,p,m){for(let g=0;g<48;g++){let x=r()*6.283,v=r()**.64*p,M=m*(.61+r()*.643)-Math.sin(x)*v*.86;e.fillStyle=Gc([M*.99,M,M*.98]),e.beginPath(),e.ellipse(d+Math.cos(x)*v,f+Math.sin(x)*v,p*(.09+r()*.21),p*(.102+r()*.206),x,0,6.2832),e.fill()}}if(!t){for(let d=0;d<46;d++){let f=d*2.39996,p=82*Math.sqrt(d/46)*(.8+.24*r());o(128+Math.cos(f)*p,128+Math.sin(f)*p,21+r()*12,169+r()*38)}return}let{branch:s,shoots:a,r:c,h:l}=t,h=d=>128+d[0]*96/c,u=d=>(d[2]/l+.03)*220;e.strokeStyle="rgb(129,88,81)";for(let{points:d,radii:f,order:p}of s)if(!(p===1||p>2)){e.beginPath();for(let m of d)e.lineTo(h(m),u(m));e.lineWidth=Math.max(1.6,f[0]*99/c),e.stroke()}for(let{p:d,sprays:f}of a){let p=f[0].forward,m=Math.hypot(...p)*92/c;o(h(d)+p[0]*38/c,u(d)+p[2]*90/l,m*.73,139+58*d[2]/l+r()*26)}}function Hc(e,t){let r=t?128:256,o=document.createElement("canvas");o.width=o.height=r;let s=o.getContext("2d",{willReadFrequently:!0}),a=e.createTexture(),c=e.TEXTURE_2D_ARRAY;e.bindTexture(c,a);let l=Object.keys($o);e.texStorage3D(c,1+Math.log2(r),e.RGBA8,r,r,l.length+7);for(let h=0;h<l.length+7;h++){s.setTransform(r/256,0,0,r/256,0,0),s.clearRect(0,0,256,256),h<2?mf(s,h===1):h<6?bf(s,h):gf(s,h===6?null:gn(l[h-7],0));let u=s.getImageData(0,0,r,r).data;for(let d=0;d<u.length;d+=4){let f=u[d+3]/255;u[d]*=f,u[d+1]*=f,u[d+2]*=f}e.texSubImage3D(c,0,0,0,h,r,r,1,e.RGBA,e.UNSIGNED_BYTE,u)}return e.generateMipmap(c),e.texParameteri(c,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(c,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(c,null),a}var Di=64,wo=e=>Math.floor(e/Di),Yc=(e,t)=>wo(e)+wo(t)*1024,Li=Object.keys($o),Go=13,ds=Li.length*so;function yf(e,t,r){let o=new Map,s=Pi(t,r,e).routes;for(let a of r)for(let[,c,l]of e.gardens[a].ways)s.push({width:c,points:l});for(let{width:a,points:c}of s){let l=a*.5+.21;for(let h=1;h<c.length;h++){let[u,d]=c[h-1],[f,p]=c[h],m=f-u,g=p-d,x={a:u,b:d,dx:m,dy:g,sq:Math.max(.01,m*m+g*g),margin:l*l};for(let v=wo(Math.min(u,f)-l);v<=wo(Math.max(u,f)+l);v++)for(let M=wo(Math.min(d,p)-l);M<=wo(Math.max(d,p)+l);M++){let R=v+1024*M;o.has(R)||o.set(R,[]),o.get(R).push(x)}}}return(a,c)=>{let l=o.get(Yc(a,c));if(!l)return!1;for(let{a:h,b:u,dx:d,dy:f,sq:p,margin:m}of l){let g=Math.max(0,Math.min(1,((a-h)*d+(c-u)*f)/p));if((a-h-g*d)**2+(c-u-g*f)**2<m)return!0}return!1}}function Kc(e,t,r,o,s,a,c){if(t>=2026)return;let l=yf(e.plan,t,r),h=new Map,u=new Set;for(let{key:d,rows:f,form:p}of e.groups){let m=Se.get(d);if(!m)continue;let[g,x,v,M,R]=m,[S,E]=$o[g],F=Li.indexOf(g);for(let D of f){let L=16*D;if(t<o[L+11]||t>=o[L+15])continue;let B=o[L],H=o[L+1],J=o[L+2],U=!a(D)[6].startsWith("green-");if(s.level(B,H)<=.18||U&&(l(B,H)||!c.free(B,H,0))){u.add(D);continue}let X=bn(D),V=bn(D+8712)-.5,C=x*o[L+4],N=p.top*o[L+6],nt=o[L+3]+(X-.5)*.93,tt=F*so+Math.floor(X*so),st=C/E,ct=N/S,Q=[B,H,J,D,Math.cos(nt),Math.sin(nt),st,ct,v*Math.sqrt(o[L+8])*(1+.31*V),M*Math.sqrt(o[L+9])*(1+.17*V),R*Math.sqrt(o[L+10])*(1-.24*V),V],ut=Yc(B,H),ft=h.get(ut);ft||(ft={x:(wo(B)+.5)*Di,y:(wo(H)+.5)*Di,low:J,high:J,rows:[]},h.set(ut,ft)),ft.low=Math.min(ft.low,J-1),ft.high=Math.max(ft.high,J+1.16*N),ft.rows.push({x:B,y:H,z:J+N*.52,radius:Math.hypot(N*.62,C*1.38),scale:(.88+.24*bn(D+201))*Math.min(1.21,.56+N*.036),batch:tt,data:Q})}}return{blocks:Array.from(h.values()),omitted:u}}var _i=[22,50,87,195];function vf(e,t,r){let o=e/(t*(r?.74:1));for(let s=0;s<_i.length;s++){let a=o/_i[s];if(a<=.946)return s;if(a<1.054)return s+(a-.946)/.108}return _i.length}function xf(e,t,r,o,s,a){let c=[],l=0;function h(v,M,R){let S=v*ds+(v===4?M.batch-M.batch%so:M.batch);(c[S]??=[]).push(M.data,R),l++}let[u,d,f]=t.eye,p=a&&f<110;for(let v of e.blocks){let{x:M,y:R,low:S,high:E,rows:F}=v;if(s){let D=1.42*s.span+165;if(Math.abs(M-s.centre[0])>D||Math.abs(R-s.centre[1])>D)continue}else if(!Number.isFinite(r(t,M,R,(S+E)*.5,Math.hypot(65,(E-S)*.5))))continue;for(let D of F){if(!s&&!Number.isFinite(r(t,D.x,D.y,D.z,D.radius)))continue;let L=Math.sqrt((u-D.x)**2+(d-D.y)**2+(f-D.z)**2);if(!s&&p&&L>780)continue;let B=vf(L,D.scale,o);if(s)h(Math.max(s.span>490?4:2,Math.round(B)),D,1);else{let H=Math.floor(B),J=1-(B-H);h(H,D,J),J<1&&h(H+1,D,-J)}}}let m=new Float32Array(l*Go),g=[],x=0;for(let v=0;v<c.length;v++){if(!c[v])continue;let M=c[v];g.push({index:v,first:x,count:M.length/2});for(let R=0;R<M.length;R+=2){let S=x++*Go;m.set(M[R],S),m[S+Go-1]=M[R+1]}}return{ranges:g,packed:m}}var Xc=`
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
}`,Wc=`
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
`,wf=`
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
}`,ps=class{constructor(t,r,o,s){let{header:a,lens:c,air:l,shadowLight:h}=s;this.gl=t,this.compact=o,this.meshes=new Map,this.stems=new Map;try{this.main=new r(t,a+c+Xc,a+c+l+h+No+Wc+wf),this.shadow=new r(t,a+`#define SHADOW
`+c+Xc,a+Wc+"void main(){surfaceColour();}"),this.sprays=Hc(t,o),this.instances=t.createBuffer()}catch(u){throw this.dispose(),u}}mesh(t){if(this.meshes.has(t))return this.meshes.get(t);let r=this.gl,o=t%ds;this.stems.has(o)||this.stems.set(o,gn(Li[Math.floor(o/so)],o%so));let s=this.stems.get(o),{data:a,indices:c}=us(s,Math.floor(t/ds)),l=r.createVertexArray(),h=r.createBuffer(),u=r.createBuffer();r.bindVertexArray(l),r.bindBuffer(r.ARRAY_BUFFER,h),r.bufferData(r.ARRAY_BUFFER,a,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,u),r.bufferData(r.ELEMENT_ARRAY_BUFFER,c,r.STATIC_DRAW);for(let f=0;f<8;f++)r.enableVertexAttribArray(f);r.vertexAttribPointer(0,3,r.FLOAT,!1,28,0),r.vertexAttribPointer(1,4,r.BYTE,!0,28,12),r.vertexAttribPointer(2,2,r.FLOAT,!1,28,16),r.vertexAttribPointer(3,2,r.UNSIGNED_BYTE,!1,28,24);for(let f=4;f<8;f++)r.vertexAttribDivisor(f,1);let d={vao:l,points:h,elements:u,count:c.length};return this.meshes.set(t,d),d}draw(t,r,o,s,{shadow:a=!1,picking:c=!1,moving:l=!1,selected:h=0,pixel:u}={}){let d=this.gl,f=a?this.shadow:this.main,p=c?o.trees:xf(t,r,s,this.compact,a?o:null,l);if(!a&&!c&&(o.trees=p,p.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!p?.packed.length)return!1;f.use(r,o.centre,o.span),a||(o.street.bind(f),f.sampler("shade",3,o.shadows.depth),d.uniform1i(f.at("picking"),Number(c)),d.uniform1i(f.at("selected"),h),c&&d.uniform2fv(f.at("pickPixel"),u),d.uniform1f(f.at("clockTime"),p.time)),d.activeTexture(d.TEXTURE10),d.bindTexture(d.TEXTURE_2D_ARRAY,this.sprays),d.uniform1i(f.at("sprays"),10),d.bindBuffer(d.ARRAY_BUFFER,this.instances),d.bufferData(d.ARRAY_BUFFER,p.packed,d.STREAM_DRAW);for(let{index:m,first:g,count:x}of p.ranges){let{vao:v,count:M}=this.mesh(m);d.bindVertexArray(v),d.bindBuffer(d.ARRAY_BUFFER,this.instances);for(let R=0;R<3;R++)d.vertexAttribPointer(4+R,4,d.FLOAT,!1,4*Go,g*Go*4+R*16);d.vertexAttribPointer(7,1,d.FLOAT,!1,4*Go,g*Go*4+48),d.drawElementsInstanced(d.TRIANGLES,M,d.UNSIGNED_SHORT,0,x)}return d.bindVertexArray(null),p.ranges[0].index<ds&&!!p.time}dispose(){let t=this.gl;for(let{vao:r,points:o,elements:s}of this.meshes.values())t.deleteVertexArray(r),t.deleteBuffer(o),t.deleteBuffer(s);this.meshes.clear(),this.stems.clear(),this.main&&t.deleteProgram(this.main.program),this.shadow&&t.deleteProgram(this.shadow.program),this.sprays&&t.deleteTexture(this.sprays),this.instances&&t.deleteBuffer(this.instances)}};function ms(e,t){let r=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0],s=e.length/7;for(let u=0;u<e.length;u+=7)for(let d=0;d<3;d++)r[d]=Math.min(r[d],e[u+d]),o[d]=Math.max(o[d],e[u+d]);let a=o.map((u,d)=>u-r[d]),c=Math.max(...a),l=new Float32Array(e.length+42);l.set(e);for(let u=0;u<e.length;u+=7)for(let d=0;d<3;d++)l[u+d]=(2*l[u+d]-r[d]-o[d])/c;let h=e.length;for(let[u,d]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])l.set([u,d,-a[2]/c-.002,0,0,0,-1],h),h+=7;return{vertices:l,count:s,angle:t}}function Zc(e,t){let[r,,o,s,a]=Se.get(e),c=gn(r,Math.floor(bn(t)*so)),{data:l,indices:h}=us(c,0),u=new Uint8Array(l.buffer),d=[],f=Oo(t+4127),p=c.narrow?[.77,.74,.69]:[.362,.299,.238];for(let x of h){if(u[28*x+24]>=2)continue;let v=7*x,M=Math.max(-.025,l[v+2]),R=u[28*x+25]/192;d.push(l[v],l[v+1],M,p[0]*R,p[1]*R,p[2]*R,.02)}let m=c.pine||c.spruce,g=m?6:5;for(let{p:x,sprays:v}of c.shoots)for(let{forward:M,across:R,bend:S,gain:E}of v){let F=(B,H,J=0)=>{let U=x.map((X,V)=>X+M[V]*B+R[V]*H);return U[2]=Math.max(.05,U[2]+J-S*B*B),U},D=(B,H)=>d.push(...B,o*H,s*H,a*H,.015),L=E*(.63+.49*x[2]/c.h+.17*Math.hypot(x[0],x[1])/c.r);D(F(0,-.021),.52),D(F(0,.021),.52),D(F(1,0),.81);for(let B=0;B<2*g;B++){let H=.08+B*.74/(2*g),U=(B%2===0?1:-1)*(m?.56:.78)*(.67+.46*f())*Math.sin(.66+2.42*H),X=m?.071:c.droop?.09:.123,V=H+(m?.074:.116),C=(f()-.53)*.23,N=F(H,0),nt=F(V-X,U*.52,C),tt=F(V+X,U*.52,C+.062),st=F(V+.126,U,C+.025),ct=L*(.68+.43*f());D(N,ct*.8),D(nt,ct),D(tt,ct*.96),D(nt,ct),D(tt,ct*.96),D(st,ct*1.24)}}return ms(d,24)}var O={matte:0,iron:1,glass:2,blade:3,wood:4},Ke=10,qi=([e,t,r],[o,s,a])=>[e-o,t-s,r-a],ji=([e,t,r],[o,s,a])=>[t*a-r*s,r*o-e*a,e*s-t*o],Ci=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function rt(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var St=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,r,o,s,a=O.matte,c=s){let l=Ci(ji(qi(r,t),qi(o,t)));this.vertices.push(...t,...l,...s,a,...r,...l,...s,a,...o,...l,...c,a)}quad(t,r,o,s,a,c){this.triangle(t,r,o,a,c),this.triangle(t,o,s,a,c)}box(t,r,o,s){let a=c=>[t[0]+((c&1)-.5)*r[0],t[1]+((c>>1&1)-.5)*r[1],t[2]+((c>>2&1)-.5)*r[2]];for(let[c,l,h,u]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(a(c),a(l),a(h),a(u),o,s)}tube(t,r,o,s,a,c=O.matte,l=8){let h=Ci(qi(r,t)),u=Ci(ji(Math.abs(h[2])>.94?[0,1,0]:[0,0,1],h)),d=ji(h,u),f=(p,m,g)=>{let x=(g+.5)*2*Math.PI/l,v=m*Math.cos(x),M=m*Math.sin(x);return[p[0]+v*u[0]+M*d[0],p[1]+v*u[1]+M*d[1],p[2]+v*u[2]+M*d[2]]};for(let p=0;p<l;p++){let m=f(t,o,p),g=f(t,o,p+1),x=f(r,s,p+1),v=f(r,s,p);o>0&&this.triangle(m,g,x,a,c),s>0&&this.triangle(m,x,v,a,c)}}turn(t,r,o,s=10){for(let a=1;a<o.length;a++){let[c,l]=o[a-1],[h,u,d,f]=o[a];this.tube([t,r,c],[t,r,h],l,u,d,f,s)}}};function Mo([e,t],r){let o=Math.cos(r),s=Math.sin(r);return(a,c)=>[e+a*o-c*s,t+a*s+c*o]}function he(e,t,r,o){let s=Mo(e,t),a=r/2,c=o/2;return[s(-a,-c),s(a,-c),s(a,c),s(-a,c)]}var yt={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function ir(e,[t,r,o],s,a,c,l){let h=s/2,u=a/2,d=o+c,f=[t-h,r-u,o],p=[t+h,r-u,o],m=[t+h,r+u,o],g=[t-h,r+u,o],x=Math.max(0,h-u*.81),v=[t-x,r,d],M=[t+x,r,d];e.quad(f,p,M,v,l,O.iron),e.triangle(p,m,M,rt(l,.92),O.iron),e.quad(m,g,v,M,l,O.iron),e.triangle(g,f,v,rt(l,.92),O.iron),e.box([t,r,o-.07],[s,a,.14],l,O.iron),e.box([t,r,d],[x*2+.09,.096,.073],rt(l,1.08),O.iron)}var bs={key:"house-w1185575013",source:[683.515,-327.275],triangles:84};function Jc(e){let t=Y["T16.11"],r=Y["T16.12"],o=bs.source,s=-.59967,a=new St,{stone:c,chalk:l,plaster:h,tin:u,panes:d,wood:f}=yt;a.box([0,0,-.116],[t,r,1.145],c),a.box([0,0,1.977],[t-.13,r-.13,3.05],rt(h,.93)),a.box([0,0,3.47],[t+.08,r+.08,.22],l);for(let p of[-1,1]){for(let m=-2;m<=2;m++){let g=m*2.15,x=p*r/2;if(p===1&&m===0){a.box([g,x,1.29],[1.56,.19,2.38],l),a.box([g,x+.075,1.25],[1.34,.12,2.22],rt(f,.69),O.wood),a.box([g,x+.162,.066],[1.63,.406,.229],c);continue}a.box([g,x,1.904],[1.17,.169,1.846],l),a.box([g,x+p*.087,1.898],[.961,.033,1.626],d),a.box([g,x+p*.106,1.898],[.044,.051,1.663],h),a.box([g,x+p*.105,2.149],[1.065,.044,.061],h),a.box([g,x+p*.105,1.022],[1.363,.171,.102],l)}for(let m of[-1,0,1]){let g=p*t/2;a.box([g,m*2.395,1.9],[.16,1.16,1.82],l),a.box([g+p*.08,m*2.395,1.9],[.029,.934,1.592],d),a.box([g+p*.107,m*2.395,1.9],[.035,.059,1.62],h)}}return ir(a,[0,0,3.693],t+.69,r+.69,1.757,u),a.box([1.98,.94,5.235],[.664,.68,1.923],c),a.box([1.98,.94,6.143],[.808,.82,.16],h),{...bs,centre:o,angle:s,floor:ve(e,o),walls:[he(o,s,t+.28,r+.28)],data:a.data}}var Ho=[687.88291,-17.25411],Xo=Math.atan2(10,21),Qc=Math.cos(Xo),t0=Math.sin(Xo),e0=Mo(Ho,Xo);function Mf(e,t){let r=e-Ho[0],o=t-Ho[1];return[r*Qc+o*t0,o*Qc-r*t0]}var Dt={start:-15.64,end:Y["T26.01"]-15.64,top:Y["T07.07"],edge:Y["T26.02"]/2,clear:Y["T26.04"]/2,opening:Y["T26.05"]/2,rise:Y["T26.06"],thickness:Y["T26.10"],grade:Y["T26.09"]/100},ar={u:Dt.edge+Y["T26.03"]+Y["T25.01"]/2,v:13.77,width:Y["T25.01"],depth:Y["T25.02"],base:Dt.top-5.8},Tf=Dt.top-Dt.thickness-Y["T26.08"];function kf(e){return Tf-(e+Dt.edge)*Dt.grade}function Af(e){let t=(e+Dt.edge)/(Dt.edge*2);return kf(e)+Y["T26.08"]+t*(Y["T26.07"]-Y["T26.08"])}function Vi(e,t){return Math.abs(t)>Dt.opening?-1/0:Af(e)-Dt.rise*(1-Math.sqrt(Math.max(0,1-(t/Dt.opening)**2)))}function Bi(e,t,r,o,s,a){if(Math.abs(e-Ho[0])>29||Math.abs(t-Ho[1])>42)return"ground";let[c,l]=Mf(e,t),h=Math.abs(c),u=Math.min(l-Dt.start,Dt.end-l);if(h>=Dt.edge+o||u<=-o)return"ground";let d=h+o<=Dt.clear;if(u<0)return d?"ground":"wall";if(d&&(a!=="ground"||u<=.56&&Math.abs(r-Dt.top)<.16))return"deck";if(a==="deck")return"wall";let f=Math.abs(l)+o,p=Vi(Math.max(-Dt.edge,c-o),f);return r+s+o*Dt.grade+.04<=p?"ground":"wall"}var{stone:gs,chalk:Wo,plaster:Yo,panes:Ef,iron:ys,wood:yn}=yt,vn=[.88,.715,.504],Ze=[.847,.774,.629],Ni=[.81,.577,.455],Fe=[.349,.404,.421],To=[.237,.419,.377],Ut=(e,t,r=0)=>Array.from({length:e},(o,s)=>r+(s-(e-1)*.5)*t),xe=class{mesh;at;constructor(t,r,o=0){this.mesh=t;let s=Math.cos(o),a=Math.sin(o);this.at=(c,l,h)=>[r[0]+c*s+l*a,r[1]+c*a-l*s,h]}panel(t,r,o,s,a,c){let l=s/2,h=a/2,u=this.at;this.mesh.quad(u(t-l,r,o-h),u(t+l,r,o-h),u(t+l,r,o+h),u(t-l,r,o+h),c)}trim(t,r,o,s,a,c){let l=this.at,h=o/2,u=s/2,d=this.mesh;this.panel(t,a,r,o,s,c),d.quad(l(t-h,a,r+u),l(t+h,a,r+u),l(t+h,0,r+u),l(t-h,0,r+u),rt(c,1.04)),d.quad(l(t-h,0,r-u),l(t+h,0,r-u),l(t+h,a,r-u),l(t-h,a,r-u),rt(c,.74));for(let f of[-1,1]){let p=t+f*h;d.quad(l(p,a,r-u*f),l(p,0,r-u*f),l(p,0,r+u*f),l(p,a,r+u*f),rt(c,.9))}}window(t,r,o,s,a="square"){let c=a==="arched",l=a==="plain",h=c?o*.48:0,u=r+s*.5-h,d=r-s*.5,f=s-h,p=rt(Ef,.92+.055*Math.sin(t*3+r)),m=l?Yo:Wo,g=l?.053:.098,x=this.at;if(l?this.panel(t,g,(u+d)/2,o+.185,f+.214,m):this.trim(t,(u+d)/2,o+.264,f+.22,g,m),this.panel(t,g+.014,(u+d)/2,o,f,p),c){for(let v=0;v<10;v++){let M=v*Math.PI/10,R=M+Math.PI/10,S=(E,F,D)=>x(t+o*F*Math.cos(E),D,u+h*2*F*Math.sin(E));this.mesh.quad(S(M,.48,g+.013),S(M,.619,g+.013),S(R,.619,g+.013),S(R,.48,g+.013),Wo),this.mesh.triangle(x(t,g+.019,u),S(M,.5,g+.019),S(R,.5,g+.019),p),this.mesh.quad(S(M,.619,g+.013),S(M,.619,0),S(R,.619,0),S(R,.619,g+.013),Yo)}this.trim(t,u+h+.09,.226,.255,.188,Yo)}s>1.3&&(this.panel(t,g+.034,u-(c?0:f*.31),o,.056,Yo),this.panel(t,g+.038,r,.053,s,rt(Yo,.9))),l||(this.trim(t,d-.118,o+.406,.122,.199,gs),c||this.trim(t,u+.161,o+.421,.124,.168,m))}door(t,r,o,s){this.trim(t,r+s*.5,o+.37,s+.29,.133,Wo),this.panel(t,.158,r+s*.5,o,s,rt(yn,.63));for(let a of[-1,1]){for(let c=0;c<3;c++){let l=r+s*(c+.5)/3;this.panel(t+a*o*.25,.179,l,o*.38,s*.263,yn),this.panel(t+a*o*.25,.191,l,o*.323,s*.224,rt(yn,.779))}this.panel(t+a*o*.084,.206,r+1.068,.064,.151,ys)}}pediment(t,r,o,s,a){let c=this.at,l=this.mesh;this.trim(t,r,o+.289,.223,.326,Wo),l.triangle(c(t-o/2,.132,r),c(t+o/2,.132,r),c(t,.132,r+s),a);for(let h of[-1,1]){let u=c(t+o*.5*h,.196,r),d=c(t,.196,r+s);l.tube(u,d,.146,.146,Wo,O.matte,6),l.tube(c(t+o*.5*h,.246,r+.108),c(t,.246,r+s+.108),.055,.055,ys,O.iron,5)}}},Pe=class{m=new St;walls=[];centre;angle;floor;world;registration;constructor(t,r,o,s=t.source){this.registration=t,this.centre=s,this.angle=o,this.floor=ve(r,s),this.world=Mo(s,o)}finish(){return{...this.registration,centre:this.centre,angle:this.angle,floor:this.floor,walls:this.walls,data:this.m.data}}wall(t,r,o,s){this.walls.push(he(this.world(t,r),this.angle,o,s))}body(t,r,o,s,a,c){this.wall(t,r,o+.222,s+.222);let l=this.m;return l.box([t,r,-.235],[o+.143,s+.143,1.65],gs),l.box([t,r,.602],[o+.221,s+.221,.182],rt(gs,1.14)),l.box([t,r,a*.5+.207],[o,s,a-.563],c),l.box([t,r,a-.294],[o+.235,s+.235,.192],rt(Wo,.92)),l.box([t,r,a-.113],[o+.452,s+.452,.198],Wo),l.box([t,r,a-.511],[o+.135,s+.135,.074],Yo),new xe(l,[t,r-s/2])}ridge(t,r,o,s,a,c,l,h){if(ir(this.m,[t,r,a+.071],o+.764,s+.746,c-.071,l),h)for(let u of Ut(h,Math.min(o/h,o*.52),t))this.chimney(u,r+s*.17,a+c)}chimney(t,r,o){this.m.box([t,r,o-.524],[.742,.638,2.489],rt(gs,.91)),this.m.box([t,r,o+.695],[.871,.758,.154],Yo),this.m.box([t,r,o+.827],[.813,.713,.136],ys,O.iron)}returns(t,r,o,s,a,c){for(let u of[-1,1]){let d=new xe(this.m,[t+u*o/2,r],u*Math.PI/2);for(let f of a)for(let p of Ut(c,s/(c+.5)))d.window(p,f,1.044,1.648,"plain")}let l=new xe(this.m,[t,r+s/2],Math.PI),h=Math.floor(o/3.035);for(let u of a)for(let d of Ut(h,o/(h+.33)))l.window(d,u,1.107,1.706,"plain")}gate(t,r,o,s,a=!1){let c=this.m,l=(d,f,p)=>a?[t+f,r+d,p]:[t+d,r+f,p],h=(d,f,p)=>a?[f,d,p]:[d,f,p];this.wall(t,r,a?.414:o,a?o:.414);let u=Math.ceil(o/.199);for(let d=0;d<u;d++)c.box(l(o*((d+.5)/u-.5),0,s*.5-.133),h(o/u-.008,.105,s+.27),rt(yn,.882+.067*Math.sin(d*1.832)),O.wood);for(let d of[-1,1]){let f=d*(o*.5-.103);c.box(l(f,0,s*.5-.055),h(.215,.273,s+.605),rt(yn,.65),O.wood),c.box(l(f,0,s+.197),h(.317,.375,.138),ys,O.iron),c.box(l(0,d*.081,s*.65),h(o,.066,.136),rt(yn,.73),O.wood)}}};var cr=[436.2,.5],fr=Math.atan2(cr[1]-yo[1],cr[0]-yo[0])-Math.PI/2,o0=Math.cos(fr),n0=Math.sin(fr),lr=Mo(yo,fr)(0,Y["T28.03"]),qt=Mo(lr,fr),Qt=fr;function Ui(e,t){let r=e-lr[0],o=t-lr[1];return[r*o0+o*n0,o*o0-r*n0]}var ws=Y["T28.01"],hr=Y["T28.02"]*.5,xn=Ui(...cr)[1],Rf=74,Ms=qt(0,Rf),r0=Y["T28.05"],Oi=Y["T28.06"];function vs(e){let t=r0*.5+.08;return Array.from({length:14},(r,o)=>{let s=o/13*Math.PI/2;return qt(e*(t+(hr-t)*Math.sin(s)),12.5*(1-Math.cos(s)))})}function xs(e){return Array.from({length:17},(t,r)=>{let o=r/16*Math.PI*.5;return qt(e*hr*Math.cos(o),ws-19*(1-Math.sin(o)))})}var Sf=[...vs(1),...xs(1),...xs(-1).toReversed().slice(1),...vs(-1).toReversed()];var Pf=[lr,qt(0,-4),qt(15,-7),[549.7,-91.6]],Ff=[-1,1].map(e=>[qt(e*32,-58),qt(e*31,-12),qt(e*32.1,18),qt(e*32.1,134),qt(e*32.1,238),qt(e*31,267)]);var Xi={key:"house-r13085409",source:[432.45053,-108.48147],triangles:1220},Hi=Y["T32.01"],l0=Y["T32.02"],If=qt(-57.205,64.018),s0=Ut(16,(Hi-21.658)/32,(Hi+20.824)/4),zf=Ut(6,3.454),ur=[2.725,6.707,10.664],_f=12.776,i0=[.87,.797,.676],{chalk:$i,iron:Df,stone:a0,wood:Gi,plaster:c0}=yt,Ko=20.872,Ts=-l0*.5-2.014;function Lf(e){let t=e.m,r=rt(Gi,.79),o=(s,a,c)=>[s,Ts-a,c];for(let s of zf){let a=rt(r,.919+.105*Math.sin(s*2.41));t.box(o(s,2.795,.162),[.362,5.114,.487],r,O.wood),t.tube(o(s,4.987,.234),o(s,.62,12.113),.197,.168,a,O.wood,4),t.tube(o(s,4.718,.198),o(s,.634,7.234),.164,.132,a,O.wood,4),t.box(o(s,.633,6.249),[.223,.247,12.052],a,O.wood);for(let c of[1.052,7.328,11.948])t.box(o(s,.771,c),[.244,.284,.184],Df,O.iron)}for(let s of[4.751,8.678,12.103])t.box(o(0,.655,s),[Ko-.737,.376,.213],rt(Gi,.7),O.wood),t.box(o(0,.282,s+.118),[Ko-.737,.794,.119],rt(Gi,.917),O.wood);e.wall(0,Ts-2.416,Ko-.72,5.577)}function f0(e,t="work"){let r=new Pe(Xi,e,Qt+Math.PI*.5+.002,If),o=Hi,s=l0,a=_f,c=r.body(0,0,o,s,a,i0),l=s0[10];for(let v of[-1,1]){for(let[M,R]of s0.entries()){let S=v*R;for(let E of ur)E===ur[0]&&v>0&&S===l||c.window(S,E,1.241,E===ur[1]?2.219:1.877,"plain");if(M%4===0){let E=v*(R-1.278);c.trim(E,6.536,.284,11.633,.107,c0),c.trim(E,12.017,.497,.298,.137,$i)}}c.trim(v*(o/2-.315),6.473,.457,11.841,.18,$i)}for(let v of[4.606,8.836])c.trim(0,v,o+.151,.183,.171,$i),c.trim(0,v-.243,o+.044,.071,.104,a0);c.door(l,.536,1.841,3.243),c.pediment(l,3.99,3.597,.758,Ze);for(let v=0;v<4;v++)r.m.box([l,-s*.5-.872+.168*v,.116*v-.215],[3.143-.191*v,1.705-.336*v,.684],a0);r.wall(l,-s/2-.767,3.186,1.964),r.returns(0,0,o,s,ur,5),r.ridge(0,0,o,s,a,3.171,To,6);let h=t==="work"?rt(Ze,.603):Ze,u=r.body(0,-s*.5-1.004,Ko,2.02,a+.06,h);for(let v of Ut(7,2.768))for(let M of ur)u.window(v,M,1.291,2.093,t==="work"?"plain":"square");for(let v of[4.586,8.836])u.trim(0,v,Ko,.193,.18,rt(c0,t==="work"?.74:1));let d=r.m;u.pediment(0,a,Ko+.418,3.239,rt(i0,.932));for(let v of[-1,1]){let M=v*(Ko/2+.24),R=[M,Ts-.211,a+.053],S=[M,.036,a+.053],E=[0,.036,a+3.316],F=[0,Ts-.211,a+3.316];v>0?d.quad(R,S,E,F,To,O.iron):d.quad(F,E,S,R,To,O.iron)}t==="work"&&Lf(r);let f=14.175,p=20.478,m=-o*.5+f*.5+1.236,g=s*.5+p*.5;r.body(m,g,f,p,8.147,rt(Ze,.967));let x=new xe(d,[m-f*.5,g],-Math.PI/2);for(let v of Ut(7,2.773))for(let M of[2.242,5.98])x.window(v,M,1.193,1.919,"plain");return r.ridge(m,g,f,p,8.147,2.613,To,1),r.finish()}var{chalk:ko,iron:Je,plaster:Ao,wood:Zo,stone:h0}=yt,ue={karpychev:{key:"house-w75391476",source:[615.0575,-307.3261],triangles:202},razumov:{key:"house-w150378420",source:[607.425,-256.055],triangles:300},tolga:{key:"house-w44900367",source:[556.84387,-208.57095],triangles:219},opposite:{key:"house-w141481175",source:[553.01355,-35.00261],triangles:254},post:{key:"house-w150378418",source:[311.96594,-155.28989],triangles:302},gymnasium:{key:"house-w140954750",source:[335.98712,-101.49194],triangles:268},smoliny:{key:"house-w140954751",source:[296.78543,-124.60674],triangles:204}};function qf(e){let t=Y["T31.01"],r=10.67,o=8.118,s=new Pe(ue.karpychev,e,Qt+.474,qt(-47.74,-217.11)),a=s.body(0,0,t,r,o,Ze),c=t*.2;a.trim(0,4.059,t+.073,.18,.18,ko);for(let l of[c,-t*.5+.327,t*.5-.327])a.trim(l,4.15,.488,6.928,.143,Ao);for(let[l,h]of Ut(10,t*.0978).entries())a.window(h,2.284,1.116,1.678,"plain"),a.window(h,5.896,1.198,2.084),l<7&&a.trim(h,7.201,1.468,.095,.135,ko);return s.returns(0,0,t,r,[2.284,5.896],4),s.ridge(0,0,t,r,o,2.678,To,3),s.gate(t/2+1.916,-r/2+.24,3.54,2.315),s.finish()}var jf=[-7.218-Y["T31.05"],-7.218,-4.731,-2.36,0,2.36,4.731,7.218,7.218+Y["T31.05"]],Cf=Ut(4,Y["T31.06"]*.295);function Vf(e,t,r,o){let s=e.m,a=Y["T31.06"],c=Y["T31.07"],l=r-c;s.box([t,r-c/2,o-.104],[a,c,.209],rt(h0,1.07));for(let h of Cf){let u=t+h;s.box([u,r-.115,o-.648],[.273,.234,.935],Je,O.iron),s.tube([u,r-.187,o-1.026],[u,l+.181,o-.178],.093,.082,Je,O.iron,6),s.tube([u,r-.183,o-.523],[u,l+.561,o-.167],.046,.043,Je,O.iron,6)}for(let h of[.106,.858,1.016]){s.box([t,l+.05,o+h],[a,.08,.063],Je,O.iron);for(let u of[-1,1])s.box([t+u*(a/2-.046),r-c/2,o+h],[.084,c,.063],Je,O.iron)}for(let h=0;h<=36;h++){let u=t+(h/36-.5)*(a-.084),d=h%6===0?.067:.026;if(s.box([u,l+.05,o+.5],[d,.047,1.015],Je,O.iron),h%2===1)for(let f of[-1,1])s.tube([u,l+.05,o+.218],[u+f*.186,l+.05,o+.485],.022,.021,Je,O.iron,4),s.tube([u+f*.186,l+.05,o+.485],[u,l+.05,o+.736],.021,.022,Je,O.iron,4)}for(let h of[-1,1])for(let u=1;u<=6;u++)s.box([t+h*(a/2-.046),l+c*u/7,o+.5],[.047,.041,1.014],Je,O.iron)}function Bf(e){let t=Y["T31.02"],r=Y["T31.03"],o=14.885,s=Y["T31.04"],a=t-r,c=new Pe(ue.razumov,e,Qt+Math.PI*.5+.147,qt(-24.251,-171.62)),l=-a*.5,h=-o/2,u=c.body(l,0,r,o,s,vn);c.body(r/2,1.324,a,o-2.648,s-1.132,rt(vn,.917)).door(r/2,.095,1.347,2.616),c.ridge(r/2,1.324,a,o-2.648,s-1.132,.961,Fe,0),u.trim(l,4.737,r+.082,.246,.235,ko),u.trim(l,8.981,r+.208,.162,.213,ko);for(let d of[-r*.5+.26,-6.018,6.018,r*.5-.26]){u.trim(l+d,4.837,.411,7.915,.172,Ao);for(let f of[1.029,4.55,5.033,8.764])u.trim(l+d,f,.548,.224,.183,ko)}for(let[d,f]of jf.entries()){let p=l+f;u.window(p,2.719,1.164,1.964,"plain"),u.window(p,6.957,1.324,d===4?3.415:2.516,d>=2&&d<=6?"arched":"square"),d!==4&&u.trim(p,5.293,1.289,.264,.058,rt(vn,.949))}return c.returns(l,0,r,o,[2.697,6.962],5),c.ridge(l,0,r,o,s,3.179,Fe,3),u.pediment(l,s-.118,8.62,1.676,rt(vn,.959)),Vf(c,l,h,4.91),c.gate(t/2+1.862,h+3.173,3.529,2.27),c.finish()}function u0(e,t,r,o,s,a,c,l,h){let u=e.m,d=t-o/2,f=r-s/2,p=[[d,f]];for(let M=0;M<=l;M++){let R=(M/l-1)*Math.PI*.5;p.push([d+o-c+c*Math.cos(R),f+c+c*Math.sin(R)])}p.push([d+o,f+s],[d,f+s]),e.walls.push(p.map(([M,R])=>e.world(M,R)));for(let M=0;M<p.length;M++){let R=p[M],S=p[(M+1)%p.length],E=(F,D)=>[...F,D];for(let[F,D,L]of[[-.759,.537,h0],[.537,.692,Ao],[.692,a-.365,h],[a-.365,a-.209,Ao],[a-.209,a,ko]])u.quad(E(R,F),E(S,F),E(S,D),E(R,D),L);u.triangle(E(R,a),E(S,a),[t,r,a],yt.slate,O.iron)}let m=Math.min(2.846,s*.237),g=Math.max(0,o*.5-s*.468),x=[t-g,r,a+m],v=[t+g,r,a+m];for(let M=0;M<p.length;M++){let R=[...p[M],a],S=[...p[(M+1)%p.length],a];M===0?u.quad(R,S,v,x,Fe,O.iron):M===l+2?u.quad(R,S,x,v,Fe,O.iron):u.triangle(R,S,M===p.length-1?x:v,Fe,O.iron)}return new xe(u,[t,f])}function Nf(e){let t=Y["T31.08"],r=Y["T31.09"],o=2.27,s=new Pe(ue.tolga,e,Qt+Math.PI*.5+.187,qt(-34.05,-103.58)),a=u0(s,0,0,t+o,r,7.56,o,7,Ni);a.trim(-o/2,3.888,t,.176,.162,Ao);for(let h of Ut(8,t/8.13,-o/2))a.window(h,2.299,1.091,1.633,"plain"),a.window(h,5.683,1.167,1.905);let c=new xe(s.m,[(t+o)*.5,o*.5],Math.PI*.5);for(let h of Ut(2,2.849))for(let u of[2.28,5.68])c.window(h,u,1.22,1.769,"plain");let l=t*.5-2.27;return s.body(l,r*.5+2.768,6.574,5.536,6.715,Ze),s.ridge(l,r*.5+2.768,6.574,5.536,6.715,1.584,Fe,0),s.chimney(-4.68,.7,9.471),s.gate(-(t+o)*.5-2.127,-r*.5+.118,3.88,2.145),s.finish()}function Uf(e){let t=Y["T31.20"],r=Y["T31.21"],o=Y["T31.22"],s=new Pe(ue.opposite,e,Qt-Math.PI/2,qt(66.08,36.742)),a=s.body(0,0,t,r,o,Ao);for(let M of Ut(5,2.822))a.window(M,1.391,1.081,.935,"plain"),a.window(M,4.291,1.152,1.893),a.window(M,7.953,1.142,1.762);for(let M of[2.632,6.148])a.trim(0,M,t+.142,.218,.14,ko);for(let M of[-1,1]){let R=new xe(s.m,[M*t*.5,0],M*Math.PI*.5);for(let S of Ut(3,2.762))R.window(S,1.378,1.067,.925,"plain"),R.window(S,4.294,1.132,1.852,"plain"),R.window(S,7.965,1.132,1.803,"plain")}s.ridge(0,0,t,r,o,2.737,Fe,2);let c=Y["T31.26"];s.gate(-t*.5+.164,r/2+c*.5,c,2.373,!0);let l=Y["T31.23"],h=Y["T31.24"],u=Y["T31.25"],d=r*.5+c,f=(l-t)*.5,p=d+h*.5,m=-t*.5,g=m+l,x=s.m,v=u*.666;s.wall(f,p,l,h),x.box([f,p,v/2-.117],[l,h,v+.234],rt(Zo,.63),O.wood);for(let M of Ut(7,l/7,f)){x.box([M,d-.04,1.12],[2.471,.104,2.537],rt(Zo,.426),O.wood);for(let R of Ut(12,.192,M))x.box([R,d-.132,1.098],[.184,.084,2.43],rt(Zo,.795+.126*Math.sin(R*2.9)),O.wood);for(let R of[.378,1.862])x.box([M,d-.213,R],[2.395,.073,.135],rt(Zo,.71),O.wood);x.box([M,d-.218,1.114],[.049,.077,2.326],Je,O.iron)}for(let[M,R]of[[m,-1],[g,1]]){x.triangle([M,p-R*h/2,v],[M,p+R*h/2,v],[M,p,u],Zo,O.wood);for(let S of Ut(23,h/23)){let E=u-Math.abs(S)*2*(u-v)/h;x.box([M+R*.021,p+S,E/2-.044],[.062,h/23-.01,E+.115],rt(Zo,.749+.066*Math.sin(13*S)),O.wood)}}for(let M of[-1,1]){let R=p+M*(h/2+.299),S=m-.245,E=g+.245,F=M<0?S:E,D=M<0?E:S;x.quad([F,R,v-.075],[D,R,v-.075],[D,p,u],[F,p,u],rt(Fe,.81),O.iron),x.box([f,R,v-.102],[l+.49,.122,.151],rt(Zo,.575),O.wood)}return s.finish()}function Of(e){let t=Y["T31.10"],r=22.538,o=7.943,s=new Pe(ue.post,e,Qt-Math.PI/2-.116,qt(-192.58,89.48)),a=s.body(0,0,t,r,o,Ze);for(let c of Ut(5,t/5.45))a.window(c,2.348,1.134,1.817,"plain"),a.window(c,5.876,1.193,1.962);return a.trim(0,4.058,t,.147,.175,Ao),s.returns(0,0,t,r,[2.307,5.874],6),s.ridge(0,0,t,r,o,2.171,Fe,2),s.finish()}var vd=Y["T31.14"],$f=Y["T31.15"],d0=Qt+Math.PI-.091;function Gf(e){let t=$f,r=12.035,o=9.237,s=new Pe(ue.gymnasium,e,d0,qt(-131.314,131.895)),a=s.body(0,0,t,r,o,Ze);for(let c of Ut(13,t/13.149))Math.abs(c)>t*.5-7.531||(a.window(c,1.017,1.165,.651,"plain"),a.window(c,3.546,1.413,2.073),a.window(c,7.118,1.427,2.209));a.trim(0,5.294,t,.174,.167,ko);for(let c of[-1,1]){let l=c<0?7.77:8.03,h=c*(t-l)*.5,u=s.body(h,-r/2-1.144,l,2.304,o+.496,rt(vn,.983));for(let d of Ut(3,l/3.15,h))u.window(d,3.513,1.387,2.121),u.window(d,7.307,1.373,2.594,"arched");s.ridge(h,-r/2-1.144,l,2.304,o+.496,.792,Fe,0)}return s.returns(0,0,t,r,[3.546,7.119],4),s.ridge(0,0,t,r,o,2.873,Fe,3),s.gate(-t/2-1.933,-r/2-.101,3.662,2.187),s.finish()}var Hf=.974;function Xf(e){let t=Y["T31.16"],r=Y["T31.17"],o=2.405,s=new Pe(ue.smoliny,e,d0,qt(-191.04,142.54)),a=u0(s,0,0,t,r+o,9.592,o,1,Ni);for(let m of Ut(6,(t-o)/6.223,-o/2))a.window(m,2.219,1.139,1.841,"plain"),a.window(m,5.799,1.149,1.977),a.window(m,8.231,1.124,.879,"plain");let c=new xe(s.m,[t*.5,o*.5],Math.PI*.5);for(let m of Ut(5,r/5.258))for(let g of[2.219,5.799])c.window(m,g,1.201,1.883,"plain");let l=new xe(s.m,[t/2-o/2,-r/2],Math.PI*.25);l.door(0,.15,1.749,2.788),l.window(0,5.798,1.256,2.118);let h=Y["T31.18"],u=Y["T31.19"],d=-(t+h)*.5-Hf,f=-(r+o-u)*.5,p=s.body(d,f,h,u,7.718,Ao);for(let m of Ut(7,h/7.42,d))p.window(m,2.276,1.189,1.794,"plain"),p.window(m,5.737,1.232,1.947);return s.ridge(d,f,h,u,7.718,2.149,To,2),s.finish()}var p0=new Map([[ue.karpychev.key,qf],[ue.razumov.key,Bf],[ue.tolga.key,Nf],[ue.opposite.key,Uf],[ue.post.key,Of],[ue.gymnasium.key,Gf],[ue.smoliny.key,Xf]]);var io=([e,t],[r,o])=>Math.hypot(r-e,o-t);function ao([e,t],[r,o],s){return[e+(r-e)*s,t+(o-t)*s]}function ks([e,t],[r,o],s){let a=s/Math.hypot(r-e,o-t);return[(t-o)*a,(r-e)*a]}var Qe=([e,t],[r,o])=>[e+r,t+o];function dr(e,t,r){return he(ao(e,t,.5),Math.atan2(t[1]-e[1],t[0]-e[0]),io(e,t),r)}var wn=class{mesh=new St;walls=[];centre;level;floor;constructor(t,r,o=0){this.level=r,this.centre=t,this.floor=o}point(t,r){return[t[0]-this.centre[0],t[1]-this.centre[1],r-this.floor]}at(t,r=0){return this.point(t,ve(this.level,t)+r)}cap(t,r,o){let s=t.map(([u,d,f])=>[u,d,f-r]),[a,c,l,h]=t;this.mesh.quad(a,c,l,h,o);for(let u=0;u<4;u++){let d=(u+1)%4;this.mesh.quad(s[u],s[d],t[d],t[u],rt(o,.82))}}rod(t,r,o,s=yt.iron,a=O.iron){this.mesh.tube(t,r,o,o,s,a,4)}post(t,r,o,s=yt.iron){let[a,c,l]=this.at(t);this.mesh.box([a,c,l+r*.5-.045],[o,o,r+.09],s,O.iron)}};function pr(e,t){let r=[e[0]];for(let o=1;o<e.length;o++){let s=e[o-1],a=e[o],c=Math.max(1,Math.round(io(s,a)/t));for(let l=1;l<=c;l++)r.push(ao(s,a,l/c))}return r}function Wi(e,t,r,o,s=yt.iron,a=0,c=.11){let l=pr(t,o),h=rt(s,.9);for(let[u,d]of l.entries()){if(u===0||u===l.length-1){let p=l[u===0?1:u-1],m=he(d,Math.atan2(p[1]-d[1],p[0]-d[0]),c,c);e.cap(m.map(g=>e.at(g,r+.037)),r+.16,s),e.walls.push(m)}else e.post(d,r+.037,c,s);if(!u)continue;let f=l[u-1];for(let p of[.154,r-.031])e.rod(e.at(f,p),e.at(d,p),.044,h);for(let p=1;p<=a;p++){let m=ao(f,d,p/(a+1)),[g,x,v]=e.at(m),M=.018;for(let[R,S]of[[M,0],[0,M]])e.mesh.quad([g-R,x-S,v+.15],[g+R,x+S,v+.15],[g+R,x+S,v+r-.02],[g-R,x-S,v+r-.02],s,O.iron)}}for(let[u,d]of t.entries())u&&e.walls.push(dr(t[u-1],d,c))}var $t=[.204,.246,.226],mr=[.645,.513,.256],Wf=[.925,.729,.293],m0=[.537,.367,.281],Yf=[4.237,4.237+Y["T28.04"]];function Kf(e,t,r,o){for(let a=0;a<14;a++){let c=(a/14-.5)*Math.PI,l=((a+1)/14-.5)*Math.PI;e.tube([0,0,t+r*Math.sin(c)],[0,0,t+r*Math.sin(l)],a?r*Math.cos(c):0,a===13?0:r*Math.cos(l),o,O.iron,24)}}function g0(e,t,r,o){let s=r/2,a=o?Wf:rt($t,1.56),c=(h,u,d)=>[t[0]+h*s,t[1]+u*s,t[2]+d*s],l=(h,u,d,f,p=1)=>e.tube(h,u,d*s,f*s,rt(a,p),O.iron,7);for(let h of[-1,1]){l(c(h*.09,0,0),c(h*.07,0,.257),.019,.046,.83),l(c(h*.08,0,.3),c(h*.46,-.012,.539),.115,.163,.95);for(let u=0;u<9;u++){let d=u/8,f=1-.48*d*d,p=o?.96-.86*d:.7-.441*d;l(c(h*.37,0,.56-.22*d),c(h*f,0,p),.075,.012,.88+.19*(u%2))}o&&(l(c(h*.042,0,.27),c(h*.136,-.06,.665),.107,.046),l(c(h*.136,-.06,.657),c(h*.221,-.066,.686),.088,.068),l(c(h*.189,-.062,.671),c(h*.315,-.088,.62),.063,.004,.73),l(c(h*.176,-.068,.736),c(h*.176,-.068,.802),.032,.065,1.11),l(c(0,0,.23),c(h*.27,.018,.032),.084,.008,.94))}l(c(0,0,.139),c(0,0,.37),.055,.159,.88),l(c(0,0,.37),c(0,0,.543),.159,.062),o?(l(c(0,0,.759),c(0,0,.857),.047,.098),l(c(0,0,.819),c(0,0,.989),.014,.014),l(c(-.041,0,.94),c(.041,0,.94),.014,.014)):(l(c(0,-.018,.397),c(0,-.133,.65),.095,.055),l(c(0,-.131,.656),c(0,-.239,.668),.094,.068),l(c(0,-.205,.654),c(0,-.444,.586),.062,0,1.12))}function Zf(e){for(let s=0;s<4;s++){let a=4.78-s*.54;e.box([0,0,s*.177-.183],[a,a,.724],s===0?yt.stone:rt(m0,1.27-s*.042))}for(let[s,a,c,l]of[[.897,2.77,.385,1.02],[1.146,2.54,.133,.92],[2.28,2.163,2.261,.94],[3.491,2.348,.22,.85],[3.694,2.681,.214,1.1],[3.837,2.445,.121,1.02]])e.box([0,0,s],[a,a,c],rt(m0,l));for(let s of[-1,1])e.box([0,s*1.092,2.378],[1.427,.053,1.257],$t,O.iron),e.box([0,s*1.12,2.378],[1.312,.044,1.141],rt($t,1.24),O.iron);let[t,r]=Yf;e.turn(0,0,[[3.89,.948,$t],[3.97,.948,$t],[4.024,.822,mr],[4.109,.827,$t],[t,.683,$t]],28);for(let s of[0,.5])e.tube([0,0,t+(r-t)*s],[0,0,t+(r-t)*(s+.5)],.675-s*.178,.675-(s+.5)*.178,rt($t,1.08-s*.085),O.iron,32);let o=(t+r)*.5;e.tube([0,0,o-.018],[0,0,o+.018],.599,.599,rt($t,.7),O.iron,32),e.turn(0,0,[[r,.494,$t],[r+.103,.58,$t],[r+.152,.576,mr],[r+.338,.777,$t],[r+.429,.79,$t],[r+.51,.674,$t],[r+.54,.135,mr]],28),Kf(e,r+1.092,.58,rt($t,1.35)),g0(e,[0,0,r+1.663],2.239,!0)}function Jf(e){let t=Oi*.5+.09;return[[...vs(e),qt(e*hr,xn-t)],[qt(e*hr,xn+t),...xs(e)]]}function Qf(e){let t=Y["T29.06"],r=Y["T29.07"];for(let o of[-1,1])for(let[s,a]of Jf(o).entries()){let c=0,l=a.map((f,p)=>(p&&(c+=io(a[p-1],f)),c)),h=Math.round(c/r),u=1,d=a[0];for(let f=0;f<=h;f++){let p=c*f/h;for(;u<l.length-1&&l[u]<p;)u++;let m=ao(a[u-1],a[u],(p-l[u-1])/(l[u]-l[u-1]));if(!(s===1&&f===h&&o===-1)){let g=f===0||f===h,x=g?.174:.128;e.post(m,t,x,yt.plaster);let[v,M,R]=e.at(m,t);e.mesh.box([v,M,R],[x+.038,x+.038,.066],yt.stone),g&&e.walls.push(he(m,Qt,x,x))}if(f>0){for(let g of[.165,t-.174])e.rod(e.at(d,g),e.at(m,g),.038);for(let g=1;g<=5;g++){let x=ao(d,m,g/6),[v,M,R]=e.at(x),S=[v,M,R+.158];e.mesh.tube(S,[v,M,R+t-.165],.026,.022,yt.iron,O.iron,3)}e.walls.push(dr(d,m,.123))}d=m}}}function y0(e){let t=cr,r=ve(e,t),o=new wn(t,e,r),s=new St;Zf(s);let a=Math.cos(Qt),c=Math.sin(Qt),l=(f,p,m)=>[f*a-p*c,p*a+f*c,m],h=s.data;for(let f=0;f<h.length;f+=Ke)h.set(l(h[f],h[f+1],h[f+2]),f),h.set(l(h[f+3],h[f+4],h[f+5]),f+3);Qf(o);let u=o.mesh.data,d=new Float32Array(h.length+u.length);return d.set(h),d.set(u,h.length),{key:"pillar-1829",source:t,triangles:142,centre:t,angle:0,floor:r,walls:[he(t,Qt,4.78,4.78),...o.walls],data:d}}var co=-6.827,b0=()=>[Ms[0]+Math.cos(Qt)*co,Ms[1]+Math.sin(Qt)*co];function v0(e){let t=new St,r=Ms,o=ve(e,r),{stone:s,plaster:a,iron:c,wood:l}=yt,h=Y["T29.05"]*.5;t.turn(0,0,[[-.27,h,s],[.197,h,s],[.257,h+.009,a],[.278,h-.157,s],[.081,h-.186,s],[.079,.001,s]],28),t.turn(0,0,[[.067,.431,$t],[.228,.438,$t],[.269,.278,mr],[.81,.151,$t],[.962,.481,$t],[1.064,.545,$t],[1.113,.404,$t],[1.193,.216,mr],[1.216,0,$t]],20),g0(t,[0,0,1.203],Y["T29.04"],!1);let u=Y["T29.02"],d=ve(e,b0())-o,f=d+Y["T29.03"],p=d+Y["T29.01"];for(let g of[-.375,.375]){let x=u*g;for(let v of[-.205,.203])t.tube([co+v*1.2,x,d-.112],[co+v,x,f],.043,.038,c,O.iron);t.box([co,x,f-.074],[.592,.06,.073],c),t.tube([co-.213,x,f-.104],[co-.315,x,p],.032,.029,c,O.iron)}for(let g=0;g<5;g++)t.box([co-.228+g*.114,0,f-.024],[.104,u,.048],rt(l,1-.062*(g%2)),O.wood);for(let g=0;g<2;g++)t.box([co-.244-g*.042,0,p-.168+g*.115],[.042,u,.106],l,O.wood);let m=Array.from({length:24},(g,x)=>[r[0]+h*Math.cos(x*Math.PI/12),r[1]+h*Math.sin(x*Math.PI/12)]);return{key:"garden-basin",source:[463,-37],triangles:904,centre:r,floor:o,angle:Qt,walls:[m,he(b0(),Qt,.647,u)],data:t.data}}var So=[620,-370,176,160],[br,Jo,x0,Yi]=So,Kt=2.5,th=Math.SQRT1_2/Kt,ie=x0*Kt,pe=Yi*Kt,Eo=ie*pe,Ki=e=>Math.min(1,Math.max(0,e)),Mn=e=>{let t=Ki(e);return t*t*(3-2*t)},As=e=>Math.round(255*Ki(e));function Qo(e,t){let r=Math.floor((e-br)*Kt),o=Math.floor((t-Jo)*Kt);return r<0||o<0||r>=ie||o>=pe?-1:r+o*ie}function de(e,t,r,o=!1){let s=1/0,a=!1,c=e[o?e.length-1:0],l=c[0],h=c[1];for(let u=o?0:1;u<e.length;u++){let d=e[u][0],f=e[u][1],p=d-l,m=f-h,g=Ki(((t-l)*p+(r-h)*m)/(p*p+m*m||1)),x=t-l-p*g,v=r-h-m*g;s=Math.min(s,x*x+v*v),o&&h>r!=f>r&&t<l+(r-h)*p/m&&(a=!a),l=d,h=f}return Math.sqrt(s)*(o&&!a?-1:1)}function Es(e,t,r){let o=x0,s=0,a=Yi,c=0;for(let[f,p]of e)o=Math.min(o,f-br-t),s=Math.max(s,f-br+t),a=Math.min(a,p-Jo-t),c=Math.max(c,p-Jo+t);let l=Math.max(0,Math.floor(o*Kt)),h=Math.min(ie,Math.ceil(s*Kt)),u=Math.max(0,Math.floor(a*Kt)),d=Math.min(pe,Math.ceil(c*Kt));for(let f=u;f<d;f++)for(let p=l;p<h;p++)r(p+f*ie,br+(p+.5)/Kt,Jo+(f+.5)/Kt)}function eh(e){let t=new Float32Array(Eo).fill(10),r=[];for(let o of e){if(o.length<3)continue;let s=Yi,a=0;for(let[,c]of o)s=Math.min(s,c-Jo),a=Math.max(a,c-Jo);for(let c=Math.max(0,Math.floor(s*Kt));c<Math.min(pe,Math.ceil(a*Kt));c++){r.length=0;let l=Jo+(c+.5)/Kt,[h,u]=o[o.length-1];for(let[d,f]of o)u>l!=f>l&&r.push((h+(d-h)*(l-u)/(f-u)-br)*Kt),h=d,u=f;r.sort((d,f)=>d-f);for(let d=1;d<r.length;d+=2){let f=Math.max(0,Math.floor(r[d-1])),p=Math.min(ie,Math.ceil(r[d]));p>f&&t.fill(0,c*ie+f,c*ie+p)}}}for(let o of[1,-1]){let s=o*ie;for(let a=1;a<pe;a++){let c=o===1?a*ie:Eo-1-a*ie;for(let l=0;l<ie;l++){let h=c+l*o,u=Math.min(t[h],t[h-s]+1/Kt);l>0&&(u=Math.min(u,t[h-o]+1/Kt,t[h-s-o]+Math.SQRT2/Kt)),l+1<ie&&(u=Math.min(u,t[h-s+o]+Math.SQRT2/Kt)),t[h]=u}}}return t}var Ro=1,oh=2;function w0(e,t){let r=new Uint8Array(Eo*4),o=new Uint8Array(Eo),s=new Uint8Array(Eo),a=new Float32Array(Eo),c=eh(e.walls);Es(or.points,0,(f,p,m)=>{let g=de(or.points,p,m,!0);if(g<=0||(e.level(p,m)??0)<.35)return;let x=4*f;a[f]=.46*Math.sin(p*1.03-m*.69)+.32*Math.sin(m*1.7+p*.72)+.22*Math.cos(p*3.1+m*2.7),r[x+1]=As(.28+.047*a[f]),r[x+2]=255,r[x+3]=Math.round(128*Mn(g/8))});function l(f,p,m){r[f]=Math.round(r[f]+(p-r[f])*m)}function h(f){let{points:p,cover:m}=f;Es(p,0,(g,x,v)=>{let M=g*4;if(!r[M+3])return;let R=de(p,x,v,!0),S=Mn((R+1.23*a[g])/(m==="bank"?6:3));m==="court"?l(M+1,110,S):l(M,As((m==="bank"?.94:m==="worn"?.58:.8)+.15*a[g]),S)})}function u({points:f,width:p},m){let g=p*.5;Es(f,g+1.7,(x,v,M)=>{let R=x*4;if(!r[R+3])return;let S=de(f,v,M),E=g-S,F=Mn(.49+E*.71+.345*a[x]);if(m==="verge"){l(R,204,F);return}E>=-th&&(s[x]=Ro),l(R,0,Math.max(F,Mn(.68+E*1.6)));let D=(m==="sand"?228:m==="foot"?189:158)+a[x]*13;l(R+1,D,F),m==="cart"&&(r[R+2]=As(S/2.5))})}for(let f of[...Ai].sort((p,m)=>p.priority-m.priority)){if(f===or)continue;let{cover:p}=f;p==="cart"||p==="foot"||p==="sand"?u(f,p):h(f)}for(let f of e.verge)u(f,"verge");for(let f of e.ways)u(f,"sand");function d([f,p,m],g){let x=g?3.5+m:1.05+m;Es([[f,p]],x,(v,M,R)=>{let S=Math.hypot(f-M,p-R)-m,E=v*4;if(!(S>x||!r[E+3])){if(g){let F=Mn(1-S/3.5);o[v]=Math.max(o[v],As(F)),r[E]=Math.round(r[E]*(1-F*.68)),r[E+1]=Math.round(r[E+1]*(1-F*.67)),S<.62&&(s[v]|=oh)}else S<.28&&(s[v]|=Ro);c[v]=Math.min(c[v],Math.max(0,S)*(g?.83:1.86))}})}for(let f=0;f<Eo;f++)c[f]<.51&&(s[f]=Ro);for(let f of e.stems)d(f,!0);for(let f of t)d(f,!1);for(let f=0;f<Eo;f++){let p=f*4;if(!r[p+3]){s[f]=Ro;continue}let m=c[f];m<2.1&&(r[p]=Math.round(r[p]*Mn(m/.93)),r[p+3]===128&&(r[p+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:r,shelter:o,blocked:s}}var Rs={"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var M0={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var T0=e=>e.map(([t,r])=>[t,r]),tn=e=>T0(Rs[e]),gr=[816.07,-323.04],sh=[869.8,-402.6],yr=[[gr,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],sh]],Ss=e=>T0(M0[e]),k0=Ss("R04"),A0=Ss("R06"),ih=Ss("R03"),Nd=Ss("R01");function E0(e,t){return t<-300&&t>-432&&e>680&&de(ih,e,t)<1.9||e>671&&e<907&&t<-24&&t>-442&&(de(k0,e,t)<Y["T08.03"]/2+.53||e>795&&t<-301&&yr.some(r=>de(r,e,t)<(Y["T09.03"]+Y["T09.05"])/2))?!0:e>545&&e<813&&t<11&&t>-107&&de(A0,e,t)<(e<721?4.7:1.75)}var Fs=tn("Z03-B1"),Zi=.14,ah=Y["T08.04"],[vr,xr]=Fs.slice(7,9),Ps=(ah+Zi)*.5/io(vr,xr),R0=[Qe(gr,[(vr[0]-xr[0])*Ps,(vr[1]-xr[1])*Ps]),Qe(gr,[(xr[0]-vr[0])*Ps,(xr[1]-vr[1])*Ps])],ch=tn("Z03-O1"),Is=ch.map(e=>Qe(e,[5.33,-11.65]));function lh(e){let[t,r]=Is,o=Y["T08.01"],s=Y["T08.02"],c=io(t,r)/6-s,l=pr(Is,s+c),h=rt(yt.plaster,.94);for(let[u,d]of l.entries()){if(u%3===0){let[m,g,x]=e.at(d);e.mesh.box([m,g,x+.414],[c*2.7,c*2.95,o+.153],h),e.mesh.box([m,g,x+o+.033],[.422,.422,.116],yt.stone),e.mesh.box([m,g,x+o+.115],[.329,.329,.054],h)}else e.post(d,o+.016,c);if(!u)continue;let f=l[u-1],p=.124;for(let m of[p,o-.053])e.rod(e.at(f,m),e.at(d,m),.052);for(let m=0;m<5;m++){let g=ao(f,d,(m+.5)/5),x=v=>{let M=v*Math.PI/6,R=.192*Math.cos(M)/io(f,d);return e.at(Qe(g,[R*(d[0]-f[0]),R*(d[1]-f[1])]),o*.523+.212*Math.sin(M))};for(let v=0;v<12;v++)e.rod(x(v),x(v+1),.023);e.rod(e.at(g,p),e.at(g,o*.523-.21),.029),e.rod(e.at(g,o*.523+.21),e.at(g,o-.051),.029)}}e.walls.push(dr(t,r,.282))}function fh(e,t){let r=Y["T05.01"],o=[.689,.579,.443],s=pr(t,.544),a=s.map((c,l)=>{let h=s[Math.max(0,l-1)],u=s[Math.min(s.length-1,l+1)],d=l?ks(h,c,1):ks(c,u,1),f=l===s.length-1?d:ks(c,u,1),[p,m]=Qe(d,f),g=r*.5/(p*d[0]+m*d[1]);return[Qe(c,[-p*g,-m*g]),Qe(c,[p*g,m*g])]});for(let c=1;c<s.length;c++){let[l,h]=a[c-1],[u,d]=a[c],f=c%6===0||t.length>2&&c<6?.021:.063;e.cap([e.at(l,.022),e.at(u,f),e.at(d,f),e.at(h,.022)],.134,rt(o,1+.046*Math.sin(c*19))),f>.05&&e.rod(e.at(u,.058),e.at(d,.058),.033,rt(yt.wood,1.05),O.wood);for(let[p,m]of[[l,u],[h,d]])e.rod(e.at(p,.063),e.at(m,.063),.076,yt.plaster,O.wood)}}function hh(e){let t=tn("Z02-S2"),r=yr[1].at(-1),o=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...t.slice(1).map((a,c)=>[t[c],a]),[[875,-387],[873,-399]]];for(let a of o){let c=pr(a,1.37);for(let[l,h]of c.entries()){if(l%11>=7||io(h,r)<2.9)continue;let u=Qe(h,[2+Math.sin(l*7)*.78,Math.cos(l*3)*.65]),d=e.at(u,-.184),f=[d[0]+Math.cos(l)*.092,d[1]-.12,d[2]+.281+Math.sin(l*11)*.065],p=rt(yt.stone,.68+.23*Math.cos(l*7));e.mesh.tube(d,f,.87,.41,p,O.matte,6),e.mesh.tube(f,[f[0]+.12,f[1]-.09,f[2]+.087],.41,0,p,O.matte,6)}}let s=Y["T09.04"];for(let[a,c]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let l=-4;l<=4;l++){let h=Qe(c,[Math.cos(a*11+l)*.654,l*.61]),u=e.at(h,-.094),d=[u[0]-.064,u[1]+.137,u[2]+s*(.84+.25*Math.cos(a*8+l))],f=[.275+.052*Math.sin(a+l),.364+.068*Math.cos(l),.143];e.mesh.tube(u,d,.51,.339,f,O.matte,5),e.mesh.tube(d,[d[0]+.17,d[1],d[2]+.18],.339,0,rt(f,1.19),O.matte,5)}}function S0(e){let t=[790,-235],r=new wn(t,e);lh(r);let o=Y["T08.01"],s=ao(Is[1],Fs[1],.12);for(let c of[.154,o-.031])r.rod(r.at(Is[1],c),r.at(s,c),.047);Wi(r,[s,...Fs.slice(1,8),R0[0]],o,2.38,yt.iron,8,Zi),Wi(r,[R0[1],...Fs.slice(8)],o,2.38,yt.iron,8,Zi);for(let c of yr)fh(r,c);let a=he(yr[1].at(-1),0,Y["T05.05"],Y["T05.05"]);return r.cap(a.map(c=>r.at(c,.031)),.106,[.644,.563,.431]),hh(r),{key:"volga-rail",source:t,triangles:60364,angle:0,centre:t,floor:0,walls:r.walls,data:r.mesh.data}}var Ie=[.725,.646,.516],Tn=[.647,.565,.454],we=[.847,.783,.672],P0=[.673,.417,.294],F0=[.275,.326,.298];function uh(e){let{edge:t,top:r,opening:o}=Dt,s=36;function a(l,h,u=0,d=0){let f=Math.PI*(h/s-.5),p=Math.sin(f)*o;return[l*(t+d),p+u*Math.sin(f),Vi(l*t,p)-r+u*Math.cos(f)]}let c=l=>[l[0],l[1],-.36];for(let l=1;l<=s;l++){let h=rt(Ie,.876+.09*Math.sin(l*37));e.quad(a(1,l-1),a(-1,l-1),a(-1,l),a(1,l),h);for(let u of[-1,1]){let d=a(u,l-1),f=a(u,l);e.quad(d,f,c(f),c(d),Tn);let p=a(u,l-1,0,.126),m=a(u,l,0,.126),g=a(u,l-1,.57,.126),x=a(u,l,.57,.126);e.quad(p,m,x,g,rt(we,.92+.076*Math.sin(l*3.47))),e.quad(d,f,m,p,Ie),e.quad(g,x,a(u,l,.57),a(u,l-1,.57),Tn)}}}function dh(e,t){let{edge:r,clear:o,start:s,end:a}=Dt,c=r-o,l=t*(r+o)*.5,h=a-s,u=(s+a)/2;e.box([l,u,.096],[c*.939,h,.204],Ie);for(let d of[.323,.931,1.05])e.box([l,u,d],[.086,h,.072],yt.iron,O.iron);for(let d=0;d<=16;d++){let f=s+.29+(h-.58)*d/16;if(d%4===0?(e.box([l,f,.552],[c*.89,.48,1.113],we),e.box([l,f,1.13],[c,.569,.105],Ie),e.box([l,f,1.204],[c*.8,.486,.072],we)):e.box([l,f,.656],[.121,.121,.986],yt.iron,O.iron),d!==16)for(let p=1;p<=10;p++){let m=f+p*(h-.58)/176;e.box([l,m,.619],[.039,.039,.693],yt.iron,O.iron)}}}function I0(){let e=new St,{edge:t,start:r,end:o,opening:s}=Dt;e.box([0,(r+o)/2,-.216],[2*t,o-r,.44],Ie),e.box([0,(r+o)/2,-.497],[2*t+.332,o-r,.176],we);for(let a of[-1,1]){let c=a>0?o:r,l=Math.abs(c)-s,h=(c+a*s)/2;e.box([0,h,-6.2],[2*t,l,11.413],Tn);for(let u of[-1,1]){let d=u*(t+.084);e.box([d,h,-1.03],[.265,l,.39],Ie),e.box([d,h,-.745],[.36,l,.213],we);for(let f=0;f<20;f++){let p=-1.426-f*.449;e.box([u*(t+.016),h,p],[.14,l-.025,.435],rt(Ie,.94+.051*Math.sin(f*23+a)))}e.box([d,a*(s+.276),-8.67],[.29,.552,4.09],we),e.box([d,a*(s+.483),-6.64],[.46,.96,.287],Ie)}dh(e,a)}return uh(e),{key:"volga-stone",source:[663.8,19.1],triangles:2512,centre:Ho,angle:Xo,floor:Dt.top,walls:[],data:e.data}}function ph(e,t,r){let o=Y["T25.05"];for(let s of[-1,1]){e.box([t+s*.437,0,r+o*.404],[.095,.978,o*.81],yt.chalk,O.wood);for(let a=0;a<5;a++){let c=r+.157+a*.326;e.tube([t+s*.49,-.466,c+.107],[t+s*.49,.466,c-.11],.069,.069,yt.iron,O.wood,5)}e.triangle([t-.497,s*.49,r+o*.804],[t+.497,s*.49,r+o*.804],[t,s*.49,r+o-.042],yt.chalk,O.wood),e.quad([t,-.584,r+o],[t,.584,r+o],[t+s*.595,.584,r+o*.799],[t+s*.595,-.584,r+o*.799],F0,O.iron)}e.box([t,.466,r+o*.405],[.911,.07,o*.805],yt.wood,O.wood),e.box([t,.418,r+.733],[.671,.05,1.388],rt(yt.wood,.32),O.wood)}function mh(e,t){let r=Y["T26.03"],o=Y["T25.06"],s=Dt.top-ar.base,a=-t-r/2;e.box([a,0,s-.179],[r+.061,o,.356],rt(yt.wood,.82),O.wood);for(let c of[-1,1]){e.box([a,c*o*.478,s+.795],[r,.069,.11],yt.iron,O.iron),e.tube([-t,-c*o*.358,s-3.61],[-t-r*.79,-c*o*.358,s-.19],.127,.127,yt.wood,O.wood);for(let l=0;l<7;l++)e.box([-t-l*r/6,c*o*.478,s+.39],[.071,.071,.891],yt.iron,O.iron)}ph(e,a-.725,s)}function bh(e,t,r){let s=Dt.top-ar.base+2.69;e.box([t,0,s-1.355],[.22,2*1.77,2.77],P0);for(let a=1;a<=20;a++){let c=(l,h,u)=>[u,Math.cos(l*Math.PI/20)*h,s+Math.sin(l*Math.PI/20)*h];e.triangle([t+.121,0,s],c(a,1.77,t+.121),c(a-1,1.77,t+.121),P0),e.quad(c(a-1,1.77,t+.21),c(a,1.77,t+.21),c(a,1.77+.383,t+.21),c(a-1,1.77+.383,t+.21),rt(we,a%2?.92:1))}for(let a of[-1,1])e.box([t,a*(1.77+.196),s-1.406],[.419,.387,2.842],we);for(let a=1;a<23;a++){let c=a*.186-2.706,l=c<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-c*c));l>0&&e.box([t+.136,0,s+c],[.033,l*2,.011],Tn)}e.box([-t,0,s-1.27],[.319,1.639,2.656],rt(yt.wood,.58),O.wood);for(let a of[s-.37,s-2.13])e.box([-t-.177,0,a],[.09,1.64,.073],yt.iron,O.iron);for(let a of[-1,1])e.box([-t-.08,a*.899,s-1.27],[.31,.182,2.793],Ie);e.box([-t,0,s+.147],[.531,2.239,.21],we);for(let a of[-1,1])for(let c of[-.57,0,.57])e.box([c*t,a*r,2.76],[.71,.196,1.014],Tn),e.box([c*t,a*(r+.107),2.556],[.353,.04,.647],yt.iron)}function z0(){let{width:e,depth:t,u:r,v:o}=ar,s=e0(r,o),a=new St,l=(Math.min(e,t)+.84)*.5*Math.tan(Y["T25.03"]*Math.PI/180),h=Y["T25.04"]-l,u=e*.5,d=t*.5;a.box([0,0,(h-1.55)/2],[e,t,h+1.55],rt(we,.938)),a.box([0,0,-.094],[e+.491,t+.491,2.29],Ie);for(let[f,p,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[h-.52,.425,.416],[h-.178,.289,.714]])a.box([0,0,f],[e+m,t+m,p],f>4?we:Ie);for(let f of[-1,1]){for(let p of[-1,1]){a.box([f*(u-.461),p*(d-.461),h*.48],[1.227,1.227,h*.96],Ie);for(let m of[1.328,5.48,10.5,h-.691])a.box([f*(u-.461),p*(d-.461),m],[1.391,1.391,.304],we)}for(let p of[7.705,12.676])for(let m of[-1,0,1]){let g=p>11?1.179:1.689;for(let x of[0,1]){if(!x&&m===0&&p<10)continue;let v=f*(x?d:u),M=(R,S,E,F,D)=>{let L=x?[m*4.06,v+f*R,p+F]:[v+f*R,m*4.06,p+F];a.box(L,x?[E,S,g]:[S,E,g],D)};M(.016,.16,1.19,0,Tn),M(.102,.039,.897,0,rt(yt.panes,.716));for(let R of[-.272,0,.272])a.box(x?[m*4.06+R,v+f*.142,p]:[v+f*.142,m*4.06+R,p],[.045,.045,g+.023],yt.iron,O.iron);a.box(x?[m*4.06,v,p-g*.5]:[v,m*4.06,p-g*.5],x?[1.38,.331,.15]:[.331,1.38,.15],we)}}}return bh(a,u,d),mh(a,u),ir(a,[0,0,h],e+.84,t+.84,l,F0),{key:"volga",source:[698,2.8],triangles:2716,centre:s,angle:Xo,floor:ar.base,walls:[he(s,Xo,e+.52,t+.52)],data:a.data}}var wr=new Map([...p0,[Xi.key,f0],[bs.key,Jc],["volga-stone",I0],["volga",z0],["volga-rail",S0],["pillar-1829",y0],["garden-basin",v0]]);function en(e){let t=atob(e),r=new Uint8Array(t.length);for(let o=0;o<t.length;o++)r[o]=t.charCodeAt(o);return r.buffer}function Ji(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let r=t.getUint32(4,!0),o=[8,12,16].map(h=>t.getFloat32(h,!0)),s=[20,24,28].map(h=>t.getFloat32(h,!0));if(![...o,...s].every(Number.isFinite)||Math.min(...s)<=0)throw new Error("Model dimensions");let a=(e.byteLength-32-8*r)/6;if(a<=0||a>12e5||a%3!==0||r<1||r>256)throw new Error("Model size");let c=[],l=32;for(let h=0;h<r;h++){let u=t.getUint32(l,!0);if(u===0||u%3!==0||l+8+u*6>e.byteLength)throw new Error("Material size");let d=t.getUint32(l+4,!0);c.push({rgbm:d,points:new Uint16Array(e,l+8,u*3)}),l+=8+u*6}if(l!==e.byteLength)throw new Error("Model length");return{count:a,origin:o,size:s,parts:c}}var Qi=[1911,1962,2026],gh=Qi[0];var yh=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],_0=["cover","reflection","landlight","walls"],vh=e=>_0.some(t=>t===e),xh=[...yh.filter(e=>!vh(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],wh=["mesh.bin.gz","scene.json",..._0.map(e=>`${e}.webp`)],Mh=["placements.json.gz","survey.json"];function D0(e,t){return e===gh?t:`${e}-${t}`}var Th=[...xh,...Qi.flatMap(e=>wh.map(t=>D0(e,t)))],l2=[...Th,...Qi.flatMap(e=>Mh.map(t=>D0(e,t)))];function te(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function kh(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Ah(e,t=1,r=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=r}function Eh(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function zs(e,t){return Array.isArray(e)&&e.length===t&&e.every(Eh)}function L0(e){if(!kh(e)||!Ah(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&zs(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let o of e.opaque)if(!zs(o,6)||o[4]>=o[5]||Math.hypot(o[0]-o[2],o[1]-o[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,r=e.points;for(let o=0;o<r.length;o++){let s=r[o],a=r[(o+1)%r.length];if(!zs(s,2)||!zs(a,2)||s[0]===a[0]&&s[1]===a[1])return!1;t+=s[0]*a[1]-a[0]*s[1]}return t>1e-5}var q0={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},h2=Object.keys(q0),jt=class extends Error{code;phase;meta;constructor(t,r,o={},s=q0[t]){super(s),this.code=t,this.phase=r,this.meta=o}};function Po(e,t,r,o={}){return e instanceof jt?(e.meta={...o,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new jt("TIMEOUT",r,o):new jt(t,r,o)}function _s(e,t,r){let o=e.status,s={asset:t,status:o,expectedVersion:r.slice(0,16)};if(o!==200)throw new jt(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",s);if(!e.body)throw new jt("FETCH","fetch",s);if(e.headers.get("content-type")?.includes("text/html"))throw new jt("MIME","fetch",s);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new jt("GZIP_STREAM","unpack",s);return e.body}function j0(e){let t=r=>{throw new jt(r,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function C0(e){let t=document.getElementById("launch-help"),r=t?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),s=performance.now(),a=!1,c=null,l=null,h=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let d=t.querySelector("button");d&&(d.hidden=!0);let f=t.querySelector("span");f&&(f.textContent="Долго загружается?")}function u(d,f){let p=f?.meta,m={route:e,build:r,phase:d,code:f?.code??null,asset:p?.asset??null,expectedVersion:p?.expectedVersion??null,status:p?.status??null,elapsedMs:Math.round(performance.now()-s),bytes:p?.bytes??null,year:c,restored:l,firstFrame:a};for(let g of o)g.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return u("script"),{begin(d){s=performance.now(),a=!1,c=d??null,l=null,t&&(t.hidden=!1),u("capabilities")},stage(d){u(d)},scene(d,f=!1){c=d,l=f,u("fetch")},ready(d){a&&c===d&&!h||(h=!1,a=!0,c=d,t&&(t.hidden=!0),u("ready"))},fail(d,f){h=!0,f!==void 0&&(c=f),u(d.phase,d);let p=d.meta.asset;return d.message+" ["+d.code+(p?" · "+p:"")+"]"}}}var Rh=new TextDecoder("utf-8",{fatal:!0});function V0(e){try{return JSON.parse(Rh.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function B0(e,t,r){let o={asset:r,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new jt("SIZE","integrity",o);let s=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new jt("CRYPTO","integrity",o)})):httpHash(new Uint8Array(e));if(Array.from(s,c=>c.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new jt("HASH","integrity",o);return e}async function ta(e,t){let r=new Uint8Array(t),o=e.getReader(),s=0;try{for(;;){let a=await o.read();if(a.done)break;if(s+a.value.byteLength>t)throw await o.cancel(),new jt("SIZE","integrity",{bytes:s+a.value.byteLength});r.set(a.value,s),s+=a.value.byteLength}}finally{o.releaseLock()}return s===t?r.buffer:r.slice(0,s).buffer}async function N0(e,t){return ta(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var ea=[245,-474,710,684],Mr=2,[Sh,Ph,Fh,U0]=ea,on=Fh*Mr,Tr=U0*Mr+pe,kr=4*on*(Tr-pe),O0=(e,t)=>{let r=Math.floor((e-Sh)*Mr),o=Math.floor((t-Ph)*Mr);return r<0||r>=on||o<0||o>=Mr*U0?-1:r+o*on},M2=[[729,-252],[740,-249],[756,-256],Jt(50,19),Jt(50,4),[790,-269],[797.2,-270]],T2=tn("Z06-R3"),Ih=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],k2=[[Jt(36,-14),[794.8,-298.9],[802,-300.5]],[Jt(21,-14),[790,-313.4],[798,-320]],[Jt(0,-14),[780,-331.24],[790,-340]],[Ih[2],[793,-396],[811.8,-409]]],zh=[...tn("Z04-R2")];zh[0]=[459.3,-291.1];var _h={resurrection:Y["T33.01"],"proboi-19":Y["T33.02"],elijah:Y["T33.03"],rubleny:Y["T10.03"],spas:null,"tikhon-19":Y["T23.03"]};function $0(e,t,r){let o=Object.keys(_h);te(Array.isArray(e)&&e.length===o.length,"силуэты храмов");let s=[],a=new Set;for(let[c,l]of o.entries()){let h=e[c];te(h&&typeof h=="object"&&"key"in h&&h.key===l&&"id"in h&&"angle"in h&&"centre"in h&&"length"in h&&"floor"in h,"ориентир");let{id:u,centre:d,angle:f,floor:p,length:m}=h;te(typeof u=="number"&&Number.isSafeInteger(u)&&u>0&&u<1e5&&!a.has(u)&&Array.isArray(d)&&d.length===2&&d.every(Number.isFinite)&&d[0]>180&&d[0]<850&&Math.abs(d[1])<400&&typeof f=="number"&&Number.isFinite(f)&&Math.abs(f)<7&&typeof p=="number"&&p>1&&p<36&&typeof m=="number"&&Number.isSafeInteger(m)&&m>40&&m<=6e5&&r+m<=t.byteLength,"привязка ориентира"),a.add(u),s.push({key:l,id:u,centre:[d[0],d[1]],angle:f,floor:p,data:t.slice(r,r+m)}),r+=m}return te(r===t.byteLength,"окончание данных храмов"),s}var kn={west:-490,south:-1400,pitch:3.5,width:637,height:681};var F2=Y["T02.01"],Ar=kn.width*kn.height;function G0(e){if(e.byteLength!==Ar*2)throw new Error("Изменилась сетка рельефа Стрелки.");let t=new DataView(e),r=new Float32Array(Ar),o=0;for(let s=0;s<r.length;s++)o=(s%kn.width?o:0)+t.getInt16(s*2,!0)<<16>>16,r[s]=o*.001;return r}function H0(e,t,r){let{west:o,south:s,pitch:a,width:c,height:l}=kn,h=(t-o)/a,u=(r-s)/a,d=Math.floor(h),f=Math.floor(u);if(!(d>=0&&f>=0&&d<c-1&&f<l-1))return null;let p=d+f*c,m=h-d,g=u-f;return(1-Math.max(m,g))*e[p]+Math.min(m,g)*e[p+c+1]+Math.abs(m-g)*e[p+(m>g?1:c)]}var I2=[{id:"K1",origin:[846,-543],azimuth:75,width:Y["T03.01"],rise:Y["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:Y["T03.02"],rise:Y["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:Y["T03.03"],rise:Y["T03.08"]}],z2=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:Y["T07.01"],apron:Y["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:Y["T07.02"],apron:Y["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:Y["T07.03"],apron:Y["T07.06"]}];function Dh(e){let t=Ar*2;te(e.byteLength>t+kr,"покрытия Стрелки");let r=new Uint8Array(e,t,kr),o=t+kr;te(e.byteLength>o+4,"длина описания Стрелки");let s=new DataView(e).getUint32(o,!0),a=o+4+s;te(s>0&&s<1024*1024&&a<e.byteLength,"описание Стрелки");let c=V0(e.slice(o+4,a));te(c&&typeof c=="object"&&"version"in c&&c.version===6&&"skyline"in c&&"linden"in c&&"members"in c&&"retired"in c&&"barriers"in c,"план Стрелки");let l=new Map;te(c.members&&typeof c.members=="object"&&!Array.isArray(c.members),"ключи Стрелки");let h=new Set,u=g=>{te(Array.isArray(g)&&g.length===3&&g.every(Number.isSafeInteger),"интервал Стрелки");let[x,v,M]=g;return te(x>0&&x<1e5&&!h.has(x)&&v>=0&&M>v&&M<=16777216&&v%3===0&&M%3===0,"привязка Стрелки"),h.add(x),[x,v,M]};for(let[g,x]of Object.entries(c.members))te(/^[a-z][a-z0-9-]{0,85}$/.test(g),"ключ Стрелки"),l.set(g,u(x));te(Array.isArray(c.retired),"замены Стрелки");let d=c.retired.map(u),f=0;for(let[,g,x]of[...l.values(),...d].sort((v,M)=>v[1]-M[1]))te(g>=f,"пересечение интервалов Стрелки"),f=x;let{barriers:p,linden:m}=c;return te(Array.isArray(m)&&m.length===2&&m.every(g=>Number.isSafeInteger(g)&&g>=0&&g%3===0)&&m[0]!==m[1],"модель липы"),te(Array.isArray(p)&&p.length<8192&&p.every(L0),"границы Стрелки"),{values:G0(e.slice(0,t)),paving:r,members:l,retired:d,barriers:p,linden:m,skyline:$0(c.skyline,e,a)}}var Ds="district.bin.gz";async function X0(e){let r=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!r||Number(r[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let o={sha256:r[1],bytes:Number(r[2])},s={asset:Ds,expectedVersion:o.sha256.slice(0,16)},a;try{let l=await fetch("/yaroslavl-walk/"+Ds+"?v="+s.expectedVersion,{credentials:"omit",redirect:"error",signal:e});a=await ta(_s(l,Ds,o.sha256),o.bytes)}catch(l){throw e.aborted&&e.reason?.name==="TimeoutError"?new jt("TIMEOUT","fetch",s):(e.throwIfAborted(),Po(l,"FETCH","fetch",s))}let c=await B0(a,o,Ds);e.throwIfAborted();try{let l=await N0(c,Ar*2+kr+3145728);return Dh(l)}catch(l){throw Po(l,"GZIP_STREAM","unpack",s)}}function Lh(){let e=[];for(let t of[-1,1])for(let r of[0,1]){let o=1+r+ +(t>0)*2;for(let s=0;s<23;s++){let a=s%2===0,l=Math.floor(s/2)/(a?11:10),h=r?xn+8.5:a?18:10,u=r?ws-(a?18:12):xn-8.5,d=o*23+s,f=h+l*(u-h)+Math.cos(d*11.147)*1.75,p=(a?18.9:9.84)+Math.sin(d*7.1)*1.27,m=9.45+1.15*Math.sin(d*4.29);e.push({root:qt(p*t,f),width:m,height:13.6+1.85*Math.cos(d*5.52),angle:d*2.39%(2*Math.PI),group:o})}}return e}var oa=Lh(),qh=Y["T09.03"],jh=Y["T09.02"],W0=[[812,-315],[815,-333],[820,-349],[823,-365],[816,-378]],Ch=W0.map((e,t)=>({root:t===0?[811.87,-313.17]:t===4?[821.1,-361.7]:[814.31+1.42*(t-1),-334.54-jh*(t-1)+.234*Math.sin(t*7)],width:qh*(1+.04*Math.sin(t*8)),height:Y["T09.01"]*(1-.073*Math.sin(t*9)**2),angle:t*1.21,group:0}));function Ls(e,t){if(!(e<810||e>825||t<-380||t>-310))return Ch[W0.findIndex(([r,o])=>Math.abs(e-r)<.02&&Math.abs(t-o)<.02)]}function Y0(e,t){if(e<295||e>569||t<-141||t>176)return!1;let[r,o]=Ui(e,t);return Math.abs(r)<35&&o>=-8&&o<=ws+8}var Vh=Rs["Z04-20"].map(([e,t])=>[e,t]),K0=(e,t)=>e>448&&e<810&&t<-470&&t>-947&&de(Vh,e,t,!0)>-18;function Bh(e,t){return e>=380&&e<=1650&&t>=-1120&&t<=275}function Z0(e,t,r,o){return o?Bh(t,r):K0(t,r)||e==="gallery-rail"&&t>=310&&t<550&&r>-120&&r<153?!0:e==="garden-bench"&&(t>710&&r<-116&&r>-420||t>400&&t<494&&Math.abs(r)<67)}function J0(e,t,r){return r<=.18||Math.abs(e-793)<.03&&Math.abs(t+234)<.03||E0(e,t)||Y0(e,t)||!!Ls(e,t)||K0(e,t)||e>684&&e<1060&&t<-497&&t>-960||e>706&&e-t*.38>794&&e<1010&&t>-510&&r<1.6}var Nh=Y["T03.05"],Uh=Y["T03.04"]*.01,Q0=`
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
  float width=mix(max(.04,slope)*${Y["T36.01"].toFixed(2)},${(Nh*Uh).toFixed(4)},spit);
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
`;var js=[628,-492,316,440],Fo=2,tl=e=>Math.max(0,Math.min(1,e));function na([e,t,r,o]){let s=document.createElement("canvas");s.width=r*Fo,s.height=o*Fo;let a=s.getContext("2d",{willReadFrequently:!0});return a.setTransform(Fo,0,0,Fo,-e*Fo,-t*Fo),a.lineJoin=a.lineCap="round",a}function el(e,t,r){let o=na(r);return o.drawImage(e,...t.origin,...t.grid.map(s=>(s-1)*t.cell)),o.getImageData(0,0,o.canvas.width,o.canvas.height).data}function ol(e,t,r,o,s,a,c){let[l,h,u,d]=a,f=na(a),p=na(a),{plan:m,forms:g,meta:x}=e,v=t.positions;function M(U){f.beginPath();for(let[X,V]of U)f.lineTo(X,V)}let R={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let U of t.gardens)for(let[X,V]of m.gardens[U].plots)M(V),f.fillStyle=R[X]?`rgb(${R[X]},0,0)`:"blue",f.fill();for(let U of t.gardens)for(let[,X,V]of m.gardens[U].ways)M(V),f.globalCompositeOperation="destination-over",f.strokeStyle="lime",f.lineWidth=X+2.6,f.stroke(),f.globalCompositeOperation="source-over",f.strokeStyle="blue",f.lineWidth=X+.5,f.stroke();let S=new Map;for(let U=1;U<=x.count;U++){let X=U*16;if(r<v[X+11]||r>=v[X+15])continue;let V=v[X],C=v[X+1],N=o(U),nt=N[0],tt=g.get(nt);if(!tt||N[6]==="navigation"||nt==="reed")continue;let st=tt.radius*Math.max(v[X+4],v[X+5])+6;if(V+st<l||V-st>l+u||C+st<h||C-st>h+d)continue;if(["tree","garden","grove","avenue"].includes(N[6])||["garden-lime","orchard-apple","garden-spruce"].includes(nt)){let mt=Math.max(.35,v[X+4]*.24);p.fillStyle="rgba(0,255,0,.62)",p.beginPath(),p.arc(V,C,3+mt,0,7),p.fill(),f.fillStyle="blue",f.beginPath(),f.arc(V,C,mt,0,7),f.fill();continue}if(!S.has(nt)){let mt=1/0,zt=1/0,Rt=-1/0,Zt=-1/0,bt=tt.data;for(let re=0;re<bt.length;re+=4)mt=Math.min(mt,bt[re]),zt=Math.min(zt,bt[re+1]),Rt=Math.max(Rt,bt[re]),Zt=Math.max(Zt,bt[re+1]);S.set(nt,[mt,zt,Rt-mt,Zt-zt])}let[ct,Q,ut,ft]=S.get(nt);if(ut*v[X+4]>80||ft*v[X+5]>80){f.save(),f.translate(V,C),f.rotate(v[X+3]),f.fillStyle=f.strokeStyle="blue",f.lineWidth=.6;let mt=tt.data;for(let zt=0;zt<mt.length;zt+=12){f.beginPath();for(let Rt=zt;Rt<zt+12;Rt+=4)f.lineTo(mt[Rt]*v[X+4],mt[Rt+1]*v[X+5]);f.closePath(),f.fill(),f.stroke()}f.restore();continue}let pt=(mt,zt,Rt)=>{mt.save(),mt.translate(V,C),mt.rotate(v[X+3]),mt.fillStyle=Rt,mt.fillRect(ct*v[X+4]-zt,Q*v[X+5]-zt,ut*v[X+4]+2*zt,ft*v[X+5]+2*zt),mt.restore()};f.globalCompositeOperation="destination-over",pt(f,1.1,"lime"),f.globalCompositeOperation="source-over",pt(f,.28,"blue");let xt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[nt];xt&&pt(p,5,`rgb(${xt},0,0)`)}let E=f.canvas.width,F=f.canvas.height,D=f.getImageData(0,0,E,F).data,L=p.getImageData(0,0,E,F).data,[B,H]=t.covers.map(U=>s.get(U)),J=U=>B[U]+(H[U]-B[U])*t.blend;return(U,X)=>{let V=Math.floor((U-l)*Fo),C=Math.floor((X-h)*Fo);if(V<0||V>=E||C<0||C>=F)return;let N=4*(V+C*E);if(D[N+2])return;let nt=c?.(U,X);if(nt==="sealed")return;let tt=t.surface.level(U,X);if(tt<.28)return;let st=tl(1-tt/3),ct=L[N+1]/255,Q=L[N]/255,ut=nt==="yard"?R.yard:D[N],ft=D[N+1]/255,pt=J(N+1)-J(N);if(!ut&&(pt<4||J(N)>145))return;let xt=.5+.24*Math.sin(.63*U+.26*X+Math.sin(X))+.17*Math.sin(1.43*X-.76*U)+.09*Math.cos(3*U+X),zt=Q?"waste":ut===120?"lawn":ut===40||ut===80?"garden":ut||ft?"yard":st>.1?"bank":"meadow",[Rt,Zt,bt]=Oh[zt],re=bt*(.18+.82*xt)*(1-.55*ct)*(1-.77*ft)*(1-.94*Q)*(ut?1:tl(pt/14));return{type:zt,density:re,wet:st,wear:ft,shade:ct,disturbed:Q,low:Rt,high:Zt,patch:xt}}}var Oh={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function nl(e,t,r){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(r,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function ra({grid:e,origin:t,cell:r},o,s,a){let c=(s-t[0])/r,l=(a-t[1])/r,h=Math.floor(c)+e[0]*Math.floor(l),u=c%1,d=l%1,f=p=>Math.max(0,o[h+p]);return f(0)*(1-Math.max(u,d))+f(e[0]+1)*Math.min(u,d)+f(u>d?1:e[0])*Math.abs(u-d)}var $h=`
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
}`,Gh=`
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
}`;function Hh(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");for(let r=0;r<11;r++){let o=4+r*5.5,s=nl(r,1,7)*29;t.beginPath(),t.moveTo(20+r*2,64),t.quadraticCurveTo(o,30,o,s),t.quadraticCurveTo(o+3,30,26+r*2,64),t.fill()}return e}var me=8;function Xh(e,t){let r=1/0,o=1/0,s=-1/0,a=-1/0;for(let c=0;c<t*8;c+=8)r=Math.min(r,e[c]),s=Math.max(s,e[c]),o=Math.min(o,e[c+1]),a=Math.max(a,e[c+1]);return[r,o,s,a]}function Wh([e,t,r,o],s,a,c){let l=Math.max(0,e-s,s-r),h=Math.max(0,t-a,a-o);return l*l+h*h<=(c+.01)**2}var qs=class{tiles=new Map;constructor(t,r,o,s,a,c){this.gl=t,this.program=r,this.habitat=s,this.meta=a,this.surface=c,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=o(t,Hh())}tile(t,r){let o=t+","+r;if(this.tiles.has(o))return this.tiles.get(o);let s=this.gl,a=[],c=0,l=this.mobile?8:18;for(let p=0;p<l;p++){for(let m=0;m<me*me;m++){let g=t*me+m%me,x=r*me+Math.floor(m/me),v=H=>nl(g,x,p*7+H),M=g+v(1),R=x+v(2),S=this.habitat(M,R);if(!S||v(3)>=S.density)continue;let E=ra(this.meta,this.surface.values,M,R);if(E<.22)continue;let F=S.type==="meadow"||S.type==="bank"||S.type==="waste",D=v(4),L=S.type==="bank"&&D<.55?7:F&&D<.018?6:F&&D<.16?5:D>.86?4:Math.floor(v(5)*4),B=S.low+(S.high-S.low)*(.54*S.patch+.46*v(6));a.push(M,R,E-.012,B,v(0),L,S.wet,S.disturbed)}p===(this.mobile?1:3)&&(c=a.length/8)}let h=s.createVertexArray(),u=s.createBuffer();s.bindVertexArray(h),s.bindBuffer(s.ARRAY_BUFFER,u),s.bufferData(s.ARRAY_BUFFER,new Float32Array(a),s.STATIC_DRAW);for(let p=0;p<2;p++)s.enableVertexAttribArray(p),s.vertexAttribPointer(p,4,s.FLOAT,!1,32,p*16),s.vertexAttribDivisor(p,1);let d=c?Xh(a,c):null,f={vao:h,buffer:u,middle:c,bounds:d,count:a.length/8,tx:t,ty:r};return this.tiles.set(o,f),f}draw(t,r){let o=this.gl,s=this.program,[a,c]=this.ranges;s.use(t,r.centre,r.span),r.street.bind(s),s.sampler("shade",3,r.shadows.depth),s.sampler("blades",5,this.card),o.uniform1f(s.at("time"),performance.now()*.001),o.uniform2fv(s.at("ranges"),this.ranges);let[l,h]=t.eye,u=(f,p)=>Math.hypot((f+.5)*me-l,(p+.5)*me-h);for(let[f,p]of this.tiles)u(p.tx,p.ty)>c+18&&this.drop(f,p);let d=!1;for(let f=Math.floor((l-c)/me);f<=Math.floor((l+c)/me);f++)for(let p=Math.floor((h-c)/me);p<=Math.floor((h+c)/me);p++){let m=u(f,p);if(m>c+6)continue;let g=(f+.5)*me-l,x=(p+.5)*me-h,v=Math.abs(g*t.right[0]+x*t.right[1]),M=g*t.forward[0]+x*t.forward[1];if(Math.abs(t.forward[2])<.5&&v>t.horizontal*(M+12)+7)continue;let R=this.tile(f,p);R.count&&(o.bindVertexArray(R.vao),m<a+6&&(o.uniform1i(s.at("card"),0),o.drawArraysInstanced(o.TRIANGLES,0,this.mobile?108:180,R.count),d=!0),m>a*.68-6&&R.bounds&&Wh(R.bounds,l,h,c)&&(o.uniform1i(s.at("card"),1),o.drawArraysInstanced(o.TRIANGLES,0,6,R.middle)))}return o.bindVertexArray(null),d}drop(t,r){this.gl.deleteBuffer(r.buffer),this.gl.deleteVertexArray(r.vao),this.tiles.delete(t)}dispose(){for(let[t,r]of this.tiles)this.drop(t,r);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function rl(e,t,r,o,s){return new e(t,r+o+s+$h,r+Gh)}var sl="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",Yh={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},Er=[.125,.16,.17],be=[.718,.686,.621],il=[.71,.535,.248],sa=[.252,.145,.082];function Kh(e){let t=[.861,.831,.736],r=14.866-.59;e.box([0,13.016,r],[18.2,.548,.928],t);for(let o of[r-.456,r+.456])e.box([0,13.291,o],[18.26,.105,.061],be);for(let[o,s]of[...sl].entries()){if(s===" ")continue;let a=(sl.length-1-2*o)*.302,c=l=>[a+(.5-Number(l[0])/5)*.352,13.329,r-.277+Number(l[1])*.083];for(let l of Yh[s].split("|")){let h=l.split(" ").map(c);for(let u=1;u<h.length;u++)e.tube(h[u-1],h[u],.033,.033,[.246,.188,.107],O.iron,5)}}}var ze={back:9.9,depth:1.36,halfWidth:1.46};function ia(e){let t=new St,{back:r,depth:o,halfWidth:s}=ze,a=Y["T14.05"],c=Y["T14.06"];for(let h=0;h<a;h++){let u=o-h*.242,d=(h+1)*c,f=2*(s-.042*h);t.box([0,r+u/2-.035,d-.117],[f,u,.19],rt(be,.84+.034*h)),t.box([0,r+u/2,d-.018],[f+.025,u,.036],be)}for(let h of[-1,1]){let u=h*.547;if(t.box([u,r+.04,1.52],[1.08,.12,1.91],sa,O.wood),t.box([h*1.14,r+.1,1.51],[.14,.2,2.025],be),!!e){for(let d of[1.01,1.91])t.box([u,r+.119,d],[.85,.052,.654],rt(sa,1.58),O.wood),t.box([u,r+.146,d],[.74,.039,.546],rt(sa,.75),O.wood);t.box([h*.102,r+.141,1.464],[.071,.048,.29],il,O.iron),t.tube([h*.102,r+.16,1.464],[h*.102,r+.26,1.464],.035,.059,il,O.iron)}}let l=r+Y["T14.04"];for(let h of[-1,1]){let u=h*1.676;t.quad([0,r-.08,3.126],[u,r-.08,2.708],[u,l,2.708],[0,l,3.126],Er,O.iron),t.tube([u,r,2.718],[u,l,2.718],.073,.073,Er,O.iron),t.tube([u,l,2.718],[0,l,3.135],.056,.056,rt(Er,1.52),O.iron),t.tube([h*1.369,r+.01,2.065],[h*1.369,l-.16,2.687],.04,.04,Er,O.iron)}return t.triangle([-1.66,l-.04,2.717],[0,l-.04,3.126],[1.66,l-.04,2.717],rt(Er,1.31),O.iron),e&&Kh(t),t}var Zh=2.02;function al(){let e=new St,t=Y["T14.01"];for(let r=0;r<t;r++){let o=(r-(t-1)/2)*Zh;e.box([o,12.1,.476],[1.43,.88,.475],be),e.turn(o,12.1,[[.68,.653,be],[.82,.658,be],[.93,.567,be],[1.02,.593,be],[1.11,.563,be],[11.65,.43,be],[11.824,.578,be],[12.35,.67,be]],12),e.box([o,12.1,12.515],[1.44,1.44,.36],be)}return e}var Jh=[-12.14,4.528];function Qh(){let e=new St,[t,r]=Jh,{iron:o,chalk:s,stone:a}=yt,c=[.762,.342,.235],l=[.226,.267,.277],h=[.955,.756,.356];e.box([t,r,11.876],[4.66,4.66,4.496],c);for(let u of[-1,1])for(let d of[-1,1])e.box([t+u*2.114,r+d*2.114,12.455],[.55,.55,2.966],rt(s,.92));e.box([t,r,13.967],[4.95,4.95,.275],a),e.turn(t,r,[[14.083,2.55,c],[14.524,2.133,c],[15.011,2.067,c],[15.07,2.324,s],[15.248,2.32,a],[15.276,.001,o]],8);for(let u=0;u<8;u++){let d=Math.PI*(u+.5)/4,f=1.872*Math.cos(d),p=1.872*Math.sin(d);e.turn(t+f,r+p,[[15.2,.273,a],[15.47,.28,s],[15.57,.196,a],[17.511,.185,c],[17.531,.268,a],[17.778,.27,s],[18.142,.3,c]],6),e.tube([t+f,r+p,17.41],[t+f*.811-p*.343,r+p*.811+f*.343,18.085],.208,.239,c),e.tube([t+f,r+p,17.41],[t+f*.811+p*.343,r+p*.811-f*.343,18.085],.208,.239,c)}e.turn(t,r,[[17.36,0,o],[17.718,.625,o],[17.925,.353,o],[18.029,.111,o],[18.042,2.181,c],[18.232,2.274,c],[18.364,2.365,s],[18.534,2.392,a],[18.652,2.56,l,O.iron],[24.576,.346,rt(l,.881),O.iron],[24.648,.448,s],[24.958,.347,a],[25.048,.355,s],[25.468,.566,l,O.iron],[25.741,.505,l,O.iron],[26.213,.064,l,O.iron],[26.303,.135,h,O.iron],[26.443,.051,h,O.iron],[27.696,.034,h,O.iron]],8);for(let[u,d,f]of[[27.068,.413,.001],[27.485,.19,.001],[26.675,.242,.088]])e.tube([t-d,r,u-f],[t+d,r,u+f],.036,.036,h,O.iron,6);return{walls:[],data:e.data}}function cl(e){if(e==="resurrection")return Qh()}function ll(e,t,r){let o=e.createTexture();if(!o)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,on,Tr),e.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,pe,e.RGBA,e.UNSIGNED_BYTE,t.data),r&&e.texSubImage2D(e.TEXTURE_2D,0,0,pe,on,Tr-pe,e.RGBA,e.UNSIGNED_BYTE,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o}var tu=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${So.join(",")});
const vec4 districtBounds=vec4(${ea.join(",")});
const vec2 sheets=vec2(${on}.,${Tr}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${ie}.,${pe}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${pe}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,fl=tu+`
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
`;var Ot=[.135,.151,.143],Gt=[.269,.246,.193],_e=[.727,.687,.589],hl=[.804,.772,.673],nn=[.232,.155,.106],{wood:An,glass:Cs}=O,vt=O.iron,Vs=1.029,Bs=.815,En={reach:.92,level:5.15,angle:1.139};function aa(e){let t=new St;if(!e)return t.turn(0,0,[[-.14,.161,_e],[.9,.13,_e],[Vs,0,Ot]],6),t;t.turn(0,0,[[-.14,.175,_e],[.085,.175,rt(_e,.6)],[.124,.16,_e],[.16,.158,rt(_e,.86)],[.187,.142,hl],[.763,.137,_e],[.773,.14,Gt,vt],[.86,.14,Ot,vt],[.87,.137,Gt,vt],[.92,.137,hl],[.938,.149,Ot,vt],[.971,.149,Gt,vt],[1.016,.057,Ot,vt],[Vs,0,Gt,vt]],8);for(let r of[-1,1])t.tube([r*.11,0,Bs],[r*.175,0,Bs],.029,.025,Ot,vt,6);return t}function ul(){let e=new St,t=(r,o)=>{let s=r*Math.PI/6,a=o*Math.PI/2+.785,c=.0096*Math.cos(a);return[(.064+c)*Math.cos(s),.0096*Math.sin(a),(.03+c)*Math.sin(s)]};for(let r=0;r<12;r++)for(let o=0;o<4;o++)e.quad(t(r,o),t(r,o+1),t(r+1,o+1),t(r+1,o),Ot,vt);return e}function dl(){let e=new St;return e.tube([-.51,0,0],[.51,0,0],.017,.017,Ot,vt,5),e}function pl(){let e=new St;e.turn(0,0,[[-.18,.18,Ot],[.14,.18,Ot],[.21,.12,Gt],[.65,.105,Ot],[.71,.077,Gt],[2.95,.048,Ot],[3.22,.164,Ot]]),e.turn(0,0,[[3.19,.25,Ot],[3.25,.25,Gt],[3.68,.301,[.695,.72,.69],Cs],[3.692,.347,Ot],[3.742,.34,Gt],[3.938,.076,Ot],[4.032,0,Gt]],4);for(let t of[-1,1])for(let r of[-1,1])e.tube([.175*t,.175*r,3.239],[.217*t,.217*r,3.68],.022,.025,Ot,vt,4);return e}function ca(e){let t=new St;t.turn(0,0,[[-.19,.166,nn],[.13,.16,Ot,vt],[.23,.116,Gt,vt],[5.7,.079,nn,An],[5.82,.095,Ot,vt],[5.85,0,Gt,vt]],e?10:6);let r=En.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[r,0,5.89],[r,0,5.49]],s=(c,l)=>{for(let h=1;h<c.length;h++)t.tube(c[h-1],c[h],l,l,Ot,vt,6)};if(s(o,.029),e){s([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),s([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let c of[.48,.63,2.1,5.13,5.64])t.tube([0,0,c],[0,0,c+.073],.135-c*.007,.135-c*.007,Ot,vt,10)}let a=[.71,.737,.69];return t.turn(r,0,[[4.91,0,Ot],[4.964,.088,Gt,vt],[5.044,.182,a,Cs],[5.171,.206,a,Cs],[5.271,.157,a,Cs],[5.288,.237,Ot,vt],[5.326,.24,Gt,vt],[5.379,.115,Ot,vt],[5.485,.09,Ot,vt],[5.516,0,Gt,vt]],e?12:6),t}function eu(e,t){let a=[.74,.695,.566],c=[.225,.231,.229],l=(h,u)=>{let d=h/8,f=Math.max(0,1-d*d*13);return[u,1.527*d,4.12+.032+.39*(1-d*d)+.19*f-.08*(-1.128-u)]};e.box([-1.128,0,4.12],[.103,3.292,.102],a,vt);for(let h=-8;h<8;h++){let u=l(h,-1.128),d=l(h+1,-1.128);e.quad(u,l(h,0),l(h+1,0),d,c,vt),e.tube(u,d,.043,.043,a,vt,6),t&&h%3===0&&e.tube(u,l(h,0),.015,.015,Gt,vt,4)}for(let h of[-1,1]){let u=h*1.29;if(e.box([-.55,u,4.12],[1.1,.106,.094],Gt,vt),e.box([-1.034,u,.633],[.214,.214,.59],_e),e.tube([-1.034,u,.9],[-1.034,u,4.12],.07,.054,a,vt,8),e.tube([-1.034,u,3.54],[-1.034,.66*u,4.12],.028,.028,a,vt,6),e.tube([-1.034,u,3.54],[-.63,u,4.12],.028,.028,Gt,vt,6),!!t){for(let d of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,u,[[d-.058,.059,Gt],[d,.112,Gt,vt],[d+.038,.106,a,vt],[d+.075,.052,Gt,vt]],8);for(let[d,f,p]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=g=>{let x=g*Math.PI/6,v=p*(1.385-.069*g);return[-1.128,h*(d+v*Math.sin(x)),f-v*Math.cos(x)]};for(let g=0;g<15;g++)e.tube(m(g),m(g+1),.019,.019,a,vt,4)}e.tube([-1.128,0,4.12],[-1.128,h*.398,4.47],.025,.025,a,vt,5),e.tube([-1.128,h*.42,4.14],[-1.128,h*1.1,4.332],.02,.02,a,vt,5)}}if(t){for(let h=-10;h<=10;h++)e.tube([-1.128,h*.115,4.084],[-1.128,h*.115,3.971],.043,.01,a,vt,4);e.turn(-1.128,0,[[4.68,.061,Gt],[4.776,.077,a,vt],[4.887,0,a,vt]],8)}}function la(e){let t=new St;for(let r=0;r<5;r++){let o=Y["T16.09"]-.245*r,s=3.37-.115*r,a=Y["T16.08"]*(r+1)/5;t.box([-.5*o+.05,0,a-.13],[o,s,.2],rt(_e,.81+r*.04)),t.box([-.5*o,0,a-.017],[o,s+.04,.034],_e)}t.box([-.194,0,1.786],[.298,2.2,2.82],rt(nn,.57),An),t.box([-.275,0,3.251],[.316,2.378,.201],rt(_e,.77));for(let r of[-1,1]){let o=r*1.134;t.box([-.237,o,1.785],[.346,.224,2.81],rt(_e,.9));let s=r*.508;if(t.box([-.371,s,1.765],[.055,.979,2.705],rt(nn,1.31),An),!e)continue;for(let[c,l]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,s,c],[.031,.779,l],rt(nn,.79),An),t.box([-.421,s,c],[.031,.715,l-.061],rt(nn,1.6),An),t.box([-.441,s,c],[.031,.602,l-.141],rt(nn,1.23),An);let a=[.689,.512,.266];for(let c of[1.374,1.588])t.tube([-.403,r*.092,c],[-.518,r*.092,c],.038,.033,a,vt);t.tube([-.518,r*.092,1.35],[-.518,r*.092,1.613],.026,.026,a,vt)}return eu(t,e),t}function lo(e,t,r=[1,1,1],o=1,s=0){return{point:e,yaw:t,size:r,tint:o,pitch:s}}var ml=Y["T17.03"]/Vs;function ou(e,t,r,o){let s=t[0]-e[0],a=t[1]-e[1],c=Math.hypot(s,a),l=Y["T17.04"]+.012*Math.sin(o*2.4),h=d=>[e[0]+d*s,e[1]+d*a,e[2]+Bs*ml+(t[2]-e[2])*d-4*l*d*(1-d)];function u(d,f){let p=[];for(let m=0;m<d;m++){let g=(m+.5)/d,x=(t[2]-e[2]+4*l*(2*g-1))/d,v=Math.atan2(x,c/d),M=Math.hypot(c/d,x),R=f?M/.102:M;p.push(lo(h(g),r,[R,1,1],f&&m%2?-1:1,v))}return p}return{centre:h(.5),links:u(Math.round(c/.102),!0),line:u(10,!1)}}function Rr(e,[t,r]){let o=e(t,r);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[t,r,o]}function bl(e,t=!1){let r=[],o=[],s=[],a=[];for(let{a:V,b:C,spans:N,linked:nt}of Ri){let tt=Math.atan2(C[1]-V[1],C[0]-V[0]),st;for(let ct=0;ct<=N;ct++){let Q=V[0]+(C[0]-V[0])*ct/N,ut=V[1]+(C[1]-V[1])*ct/N,ft=Rr(e,[Q,ut]),pt=nt?1:.73;s.push(lo(ft,tt,[pt,pt,nt?ml:pt],.91+.12*(ct*7%11)/10)),nt&&st&&a.push(ou(st,ft,tt,ct-1)),st=ft,o.push([Q,ut,.17*pt]),nt||r.push({host:"school",edge:[Q,ut,Q,ut,Ei]})}nt&&r.push({host:"cathedral",edge:[...V,...C,.16]})}let c=lo(Rr(e,Si.at),En.angle),[l,h,u]=c.point;r.push({host:"tower",edge:[l,h,l,h,.16]}),o.push([l,h,.18]);let d={type:"pendant",x:l+En.reach*Math.cos(c.yaw),y:h+En.reach*Math.sin(c.yaw),z:u+En.level},f=lo(Rr(e,ls.at),ls.angle),p=Math.cos(f.yaw),m=Math.sin(f.yaw),g=(V,C)=>[f.point[0]-C*p-V*m,f.point[1]-C*m+V*p],x=Y["T16.09"],v=[g(-1.72,0),g(-1.72,x),g(1.72,x),g(1.72,0)],M=x/2;r.push({host:"cathedral",edge:[...g(-1.72+M,M),...g(1.72-M,M),M]});let[R,S]=Qn.lamp;function E([V,C]){if(t)return o.push([V,C,.18]),r.push({host:"school",edge:[V,C,V,C,.15]}),lo(Rr(e,[V,C]),.33,[1,1,Y["T14.09"]/4.032])}let F=E([R,S]),D=E(cs),L=Rr(e,Jt(0,ze.back)),B=lo([tr.east,tr.north,L[2]],tr.angle),H=ze.depth/2,J=ze.halfWidth-H,U=ze.back+H;r.push({host:"school",edge:[...Jt(-J,U),...Jt(J,U),H]});let X=[Jt(-ze.halfWidth,ze.back),Jt(ze.halfWidth,ze.back),Jt(ze.halfWidth,U+H),Jt(-ze.halfWidth,U+H)];return{posts:s,spans:a,pole:c,portal:f,steps:v,emitter:d,feet:o,barriers:r,lamp:F,opposite:D,door:B,treads:X}}var Rn=[.157,.19,.075],fa=[.343,.415,.176],Ns=[.644,.561,.307],Sr=[.245,.175,.113];function Us(e,t=!1){let r=new St;for(let o=0;o<(e?11:5);o++){let s=o*2.39996,a=Math.cos(s),c=Math.sin(s),l=.17+.072*(o%6),h=1.04-.105*(o%5),u=(o%3===0?.034:.02)*(e?1:1.66),d=(E,F,D)=>[a*E-c*D,c*E+a*D,F],f=d(.025,-.056,-u),p=d(.025,-.056,u),m=d(l,h,0),g=rt(o%7===5?Ns:fa,1+o%4*.105);if(!e){r.triangle(f,p,m,Rn,O.blade,g);continue}let x=h*(o%3===0?.74:.55),v=.77*u,M=d(l*.35,x,v),R=d(l*.35,x,-v),S=rt(g,.8);r.triangle(f,p,M,Rn,O.blade,S),r.triangle(M,R,f,S,O.blade,Rn),r.triangle(R,M,m,S,O.blade,g);for(let E of[-1,1]){let F=E*.238+.056*Math.sin(o*12),D=[F,-.26,0],L=[F,.27,0],B=E<0?D:L;r.triangle([B[0]+a*u,B[1]+c*u,-.04],[B[0]-a*u,B[1]-c*u,-.04],[B[0]-c*.31,B[1]+a*.24,h*(.39+.22*(o%3))],Rn,O.blade,rt(g,.93))}}if(t)for(let o of[-1,1]){let s=[o*.17,.07,1.12],a=[o*.22,.086,1.34];r.triangle([-.014,0,0],[.014,0,0],s,Rn,O.blade,Ns),r.triangle([s[0]-.025,.07,1.07],[s[0]+.025,.07,1.07],a,Ns,O.blade),r.triangle([s[0],.05,1.08],[s[0],.1,1.08],a,Ns,O.blade)}return r}function gl(){let e=new St;for(let t=0;t<6;t++){let r=Math.sin(2.4*t),o=Math.cos(2.4*t),s=.56+.12*(t%4),a=[0,0,-.08],c=[.6*s*o,.6*s*r,.49],l=[s*o,s*r,.38+t*.095];for(let h of[-1,1]){let u=[c[0]+.138*r*h,c[1]-.138*o*h,.56];e.triangle(a,u,c,Rn,O.blade,fa),e.triangle(u,l,c,[.323,.43,.183],O.blade,fa)}}return e}function yl(){let e=new St,t=[.53,.357,.159],r=[-.55,0,.085],o=[-.14,0,.056],s=[.47,.05,.164];for(let a of[-1,1]){let c=[-.093,a*.236,.118+a*.044];e.triangle(r,o,c,Sr,O.matte,t),e.triangle(o,c,s,t,O.matte,rt(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],Sr),e}function vl(){let e=new St;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,Sr,O.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,Sr,O.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,Sr,O.wood,4),e}function xl(){let e=new St,t=[.354,.274,.197],r=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,s,a,c,l])=>Array.from({length:7},(h,u)=>{let d=Math.PI*u/6;return[o,s-c*Math.cos(d),a+l*Math.sin(d)]}));for(let o=1;o<r.length;o++)for(let s=1;s<r[o].length;s++){let a=r[o-1],c=r[o];e.quad(a[s-1],c[s-1],c[s],a[s],rt(t,.83+.17*Math.sin(s*1.95+o*.48)),O.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,O.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,O.wood,6),e}function wl(){let e=new St,t=[.487,.436,.371],r=(o,s)=>{let a=o%6,c=Math.PI*a/3,l=s?.331:.524;return[Math.cos(c)*l+(s?.06:0),Math.sin(c)*l,s?.159+.063*(a%3):-.16]};for(let o=0;o<6;o++){let s=r(o,!1),a=r(o+1,!1),c=r(o+1,!0),l=r(o,!0),h=rt(t,.92+.09*(o%3));e.triangle(s,a,c,rt(t,.48),O.matte,h),e.triangle(c,l,s,h,O.matte,rt(t,.48)),e.triangle(l,c,[.06,0,.294],h)}return e}var fe=8,Pr={desktop:43,compact:29};function Os(e,t,r){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(r+Ye.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function Ml(e,t,r,o,s,a=0){let c=[],l=r*fe,h=o*fe,u=s?Pr.compact:Pr.desktop,{data:d,shelter:f,blocked:p}=t,m=a===21?3:a===14||s?10:21;for(let g=l;g<l+fe;g++)for(let x=h;x<h+fe;x++)for(let v=0;v<m;v++){let M=tt=>Os(g,x,v*16+tt),R=g+M(1),S=x+M(2),E=Qo(R,S);if(E<0||p[E]||d[4*E+3]<65)continue;let F=d[E*4]/255,D=f[E]/255,L=d[4*E+1]/255,B=.51+.24*Math.sin(1.74*R-.58*S+Math.cos(S))+.15*Math.sin(3.13*S+R)+.1*Math.cos(4.7*R-2.6*S),H=M(3),J,U,X,V,C;if(H<F*(.08+1.54*B)*(1-.28*D)){let tt=M(4)<.112+.44*D,st=M(5)<.084&&F>.47;J=tt?"herb":st?"head":"grass",V=(.022+.267*F*(.28+.72*B)*(.27+1.08*M(6)))*(tt?.45:st?1.23:1),U=tt?.064+.114*M(7):.124+V*.78+M(7)*.144,X=U*(.6+.58*M(12)),C=tt?12:v<3?u*(.75+.25*M(8)):v<10?13.5+7*M(8):8+6*M(8)}else if(v<7&&M(9)<D*(.64+.65*B))J=M(4)<.143?"twig":"leaf",U=J==="twig"?.12+.216*M(5):.055+.079*M(5),X=U*(.78+.21*M(6)),V=U,C=8+6*M(7);else if(v<6&&M(10)<(.104+L*.468)*(1-F*.85)*(.09+1.3*B))J="gravel",U=.023+.106*M(4)**2,X=U*(.48+.38*M(5)),V=U*(.49+.53*M(6)),C=8+5*M(7);else continue;if(C<=a)continue;let N=e.level(R,S);if(N===null||!(N>.35))continue;let nt=(.76+M(0)*.435+.081*B)*(1-.21*D);c.push({kind:J,...lo([R,S,N],M(11)*Math.PI*2,[U,X,V],nt),range:C})}if(a)return c;for(let[g,x,v]of e.stems){if(g<l||g>=l+fe||x<h||x>=h+fe)continue;let M=Qo(g,x),R=e.level(g,x);if(M<0||d[M*4+3]<65||p[M]&Ro||R===null||!(R>.35))continue;let S=Math.round(g*10),E=Math.round(x*10),F=Os(S,E,0)*Math.PI*2,D=3+Math.floor(Os(S,E,33)*3);for(let L=0;L<D;L++){let B=tt=>Os(S,E,L*8+tt),H=F+L*2.39996+B(1)*.72,J=v+.24+B(2)*.78,U=g+J*Math.cos(H),X=x+J*Math.sin(H),V=Qo(U,X),C=e.level(U,X);if(V<0||p[V]&Ro||C===null||Math.abs(C-R)>.16)continue;let N=!0;for(let tt=1;tt<6;tt++){let st=tt/6,ct=g+(U-g)*st,Q=x+(X-x)*st,ut=e.level(ct,Q);if(ut===null||Math.abs(ut-R-(C-R)*st)>.025||p[Qo(ct,Q)]&Ro){N=!1;break}}if(!N)continue;let nt=Math.atan2(C-R,J);c.push({kind:"root",...lo([g,x,R],H,[J,.57+B(3)*.62,.65+B(4)*.39],.91+.28*B(5),nt),range:14})}}return c}var nu={post:()=>aa(!0),postFar:()=>aa(!1),pole:()=>ca(!0),poleFar:()=>ca(!1),portal:()=>la(!0),portalFar:()=>la(!1),link:ul,cable:dl,grass:()=>Us(!0),head:()=>Us(!0,!0),meadow:()=>Us(!1),herb:gl,gravel:wl,leaf:yl,twig:vl,root:xl,lamp:pl,lyceum:()=>ia(!0),lyceumFar:()=>ia(!1)},ua=`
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
`,Tl=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${O.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${O.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,kl=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${O.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${O.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,$s=11,ha=class{gl;shape;copies;vao;vertices;buffer=new Float32Array($s*16);allocated=0;cursor=0;constructor(t,r){this.gl=t;let o=t.createBuffer(),s=t.createBuffer(),a=t.createVertexArray();if(!o||!s||!a)throw t.deleteBuffer(o),t.deleteBuffer(s),t.deleteVertexArray(a),new Error("Unable to allocate square meshes");this.shape=o,this.copies=s,this.vao=a;let c=r.data;this.vertices=c.length/Ke,t.bindVertexArray(a),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW);function l(h,u,d,f=!1){t.enableVertexAttribArray(h),t.vertexAttribPointer(h,u,t.FLOAT,!1,(f?$s:Ke)*4,d*4),f&&t.vertexAttribDivisor(h,1)}l(0,3,0),l(1,3,3),l(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,s),l(3,4,0,!0),l(4,4,4,!0),l(5,3,8,!0),t.bindVertexArray(null)}emit(t,r){if(this.cursor===this.buffer.length){let a=new Float32Array(this.cursor*2);a.set(this.buffer),this.buffer=a}let o=this.buffer,s=this.cursor;o[s]=t.point[0],o[s+1]=t.point[1],o[s+2]=t.point[2],o[s+3]=t.tint,o[s+4]=Math.cos(t.yaw),o[s+5]=Math.sin(t.yaw),o[s+6]=Math.cos(t.pitch),o[s+7]=Math.sin(t.pitch),o[s+8]=t.size[0]*r,o[s+9]=t.size[1]*r,o[s+10]=t.size[2]*r,this.cursor+=$s}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/$s),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},Gs=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,r,o,s,a){this.gl=t,this.site={level:r.level,stems:r.stems},this.field=o,this.fixtures=s,this.compact=a}push(t,r,o=1){let s=this.streams.get(t);s||(s=new ha(this.gl,nu[t]()),this.streams.set(t,s)),s.emit(r,o)}detailed(t,r,o){let s=r<o*(this.near.has(t)?1.09:.93);return s?this.near.add(t):this.near.delete(t),s}ground(t){let[r,o,s]=t.eye,a=this.compact?Pr.compact:Pr.desktop,[c,l,h,u]=So;for(let[f,p]of this.tiles)((p.u-r)**2+(p.v-o)**2>(a+16)**2||s>a+30)&&this.tiles.delete(f);if(r<c-a||o<l-a||r>c+h+a||o>l+u+a||s>a+24)return;let d=fe*.71;for(let f=Math.floor((r-a)/fe);f<=Math.floor((r+a)/fe);f++)for(let p=Math.floor((o-a)/fe);p<=Math.floor((o+a)/fe);p++){let m=(f+.5)*fe,g=(p+.5)*fe;if(m<c-d||g<l-d||m>c+h+d||g>l+u+d||(m-r)**2+(g-o)**2>(a+d)**2)continue;let x=this.site.level(m,g);if(x===null||!t.visible(m,g,x,d+2))continue;let v=f+p*1024,M=Math.hypot(m-r,g-o)-d,R=M>=21?21:M>=14?14:0,S=this.tiles.get(v);(!S||S.floor>R||S.floor<R&&M>R+fe)&&(S={u:m,v:g,floor:R,items:Ml(this.site,this.field,f,p,this.compact,R)},this.tiles.set(v,S));for(let E=0;E<S.items.length;E++){let F=S.items[E],D=F.point[0],L=F.point[1],B=F.point[2],H=(D-r)**2+(L-o)**2+(B-s)**2;if(H>=F.range*F.range)continue;let J=F.kind==="grass"||F.kind==="head",U=Math.sqrt(H),X=t.pixelsPerMetreAtOne*(J?F.size[2]:F.size[0])/U,V=Math.min(1,(1-U/F.range)*4.5,(X-2.25)*.5);if(V<.02||X*V<.66)continue;let C=F.kind==="root"?F.size[0]+.33:Math.max(F.size[0],F.size[1],1.4*F.size[2]);if(!t.visible(D,L,B,C))continue;let N=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*F.size[2]/10),nt=J&&!this.detailed(F,U,N)?"meadow":F.kind;this.push(nt,F,V)}}}cast(t=!0){let{posts:r,pole:o,portal:s,spans:a,lamp:c}=this.fixtures;this.push("poleFar",o),c&&this.push("lamp",c),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",s);for(let l of r)this.push("postFar",l);if(t)for(let l of a)for(let h of l.line)this.push("cable",h);return this.flush()}draw(t){let{posts:r,spans:o,pole:s,portal:a}=this.fixtures,[c,l,h]=t.eye,u=(g,x,v,M)=>{let[R,S,E]=g.point;if(!t.visible(R,S,E+M*.8,M))return;let F=Math.hypot(R-c,S-l,E-h);if(F>205)return;let D=Math.min(this.compact?31:48,M*t.pixelsPerMetreAtOne/10);this.push(this.detailed(g,F,D)?x:v,g)};u(s,"pole","poleFar",3.65),this.fixtures.lamp&&u(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&u(this.fixtures.opposite,"lamp","lamp",2.45);let d=this.fixtures.door,[f,p,m]=d.point;t.visible(f,p,m+7,19)&&Math.hypot(f-c,p-l)<148&&this.push(Math.hypot(f-c,p-l)<88?"lyceum":"lyceumFar",d),u(a,"portal","portalFar",3.2);for(let g of r)u(g,"post","postFar",.65);for(let g of o){let[x,v,M]=g.centre;if(!t.visible(x,v,M,2.4))continue;let R=Math.hypot(x-c,v-l,M-h);if(R>105)continue;let S=this.detailed(g,R,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let E of S?g.links:g.line)this.push(S?"link":"cable",E)}return this.ground(t),this.flush()}flush(){let t=0;for(let r of this.streams.values())t+=r.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};function El(e,t,r,o){let{grid:[s,a],origin:c,cell:l}=e,{west:h,south:u,width:d,height:f,pitch:p}=kn,m=(h-c[0])/l,g=(u-c[1])/l;if(l!==p||!Number.isInteger(m)||!Number.isInteger(g)||m<0||g<0||m+d>s||g+f>a||r.length!==d*f)throw new Error("Выпуски рельефа не совпадают.");let x=t.values.slice();for(let M=0;M<f;M++)x.set(r.subarray(M*d,(M+1)*d),m+s*(M+g));let v=(M,R)=>H0(r,M,R)??t.level(M,R);return{era:t.era,source:t,values:x,level:v,paving:o}}function ru(e){let{data:t}=e,r=new Uint32Array(t.buffer,t.byteOffset,t.length),o=al().data,s=new Float32Array(t.length+o.length/Ke*4),a=new Uint32Array(s.buffer),c=0;for(let l=0;l<t.length;l+=12){let h=Math.min(t[l+1],t[l+5],t[l+9]),u=Math.max(Math.abs(t[l]),Math.abs(t[l+4]),Math.abs(t[l+8])),d=Math.max(t[l+2],t[l+6],t[l+10]);h>11.28&&u<12.5&&d<12.9||(a.set(r.subarray(l,l+12),c),c+=12)}for(let l=0;l<o.length;l+=Ke)s[c++]=o[l],s[c++]=o[l+1],s[c++]=o[l+2],a[c++]=64678123;return{...e,data:s.subarray(0,c)}}function Al({data:e,walls:t}){let r=new Float32Array(e.length/Ke*4),o=new Uint8ClampedArray(r.buffer),s=0,a=-1/0,c=1/0;for(let l=0,h=0;l<e.length;l+=Ke,h+=4){let u=e[l],d=e[l+1],f=e[l+2];r[h]=u,r[h+1]=d,r[h+2]=f,s=Math.max(s,u*u+d*d+f*f),a=Math.max(f,a),c=Math.min(f,c);for(let m=0;m<3;m++)o[h*4+12+m]=e[l+6+m]*255;let p=e[l+9];o[h*4+15]=p===O.iron?2:p===O.wood?6:p===O.glass?5:3}return{data:r,walls:t,radius:Math.sqrt(s),top:a,bottom:c,complete:!0}}function Rl(e,t,r,o,s,a){if(!xo(t))return;if(o.source){let p=0;for(let m=1;m<=e.meta.count;m++){let g=m*16,x=r[g],v=r[g+1];if(t<r[g+11]||t>=r[g+15]||x<92||x>1736||v<-1275||v>468)continue;let M=a(m),R=o.level(x,v),S=Se.has(M[0])||M[0]==="reed",E=M[6]==="green-garden"&&M[0]==="garden-lime"?oa[p++]:M[0]==="quay-lime"?Ls(x,v):void 0;if(E){let{root:F,angle:D,width:L,height:B}=E,H=2*Se.get(M[0])[1],J=e.forms.get(M[0]).top;r.set([...F,ve(o.level,F),D,L/H,L/H,B/J],g);continue}if(S?J0(x,v,R):Z0(M[0],x,v,M[6]==="navigation"))r[g+11]=r[g+15];else if(S){let F=o.source.level(x,v);r[g+2]=R+Math.max(-.21,Math.min(.16,r[g+2]-F))}}if(p!==oa.length)throw new Error("В выпуске изменились посадки Демидовского сада.")}for(let p of["usp-19","bell-19"]){let m=s[p]?.row,g=m*16;if(!m||a(m)[0]!==p||!(r[g+11]<=t&&t<r[g+15]))return}let c=s["bell-19"].row*16,l=e.forms.get("bell-19");if(!l||Math.hypot(r[c]-ki[0],r[c+1]-ki[1])>.01)throw new Error("Изменилась привязка колокольни.");let h=Sc/(l.top-l.bottom);r[c]=yo[0],r[c+1]=yo[1],r[c+2]=ve(o.level,yo)-l.bottom*h,r[c+6]=h;let u="demidov-law",d=s[u]?.row*16,f=new Map;for(let[p,m]of o.churches??[]){let g=s[p]?.row;if(g&&a(g)[0]===p&&r[g*16+11]<=t&&t<r[g*16+15]){let x=cl(p);if(!x)f.set(p,m);else{let v=Al(x);f.set(p,{...m,addition:v,radius:Math.max(m.radius,v.radius),top:Math.max(m.top,v.top)})}}}r[d+11]<=t&&t<r[d+15]&&e.forms.has(u)&&f.set(u,ru(e.forms.get(u)));for(let[p,m]of wr){let g=e.summerRows?.get(p);if(!g)continue;let x=g*16;if(r[x+11]>t||r[x+15]<=t)continue;let v=m(o.level),[M,R]=v.source;if(Math.hypot(r[x]-M,r[x+1]-R)>.02)throw new Error("Изменилась привязка "+p);r.set([...v.centre,v.floor,v.angle,1,1,1,0,1,1,1],x),r.set([1,1,1],x+12),f.set(p,Al(v))}return f}function su(e,t,r,o){if(!xo(r)||!t.gardens.includes("green-lyceum"))return;let{meta:s,forms:a}=e,[c,l,h,u]=So,d=new Set(["bell-19","usp-19","demidov-law"]),f=t.positions,p=[],m=[];for(let g=1;g<=s.count;g++){let x=g*16;if(r<f[x+11]||r>=f[x+15]||t.forest?.omitted.has(g))continue;let v=f[x],M=f[x+1],R=f[x+4],S=f[x+5],E=o(g),F=E[0],D=t.summer?.get(F)??a.get(F);if(!D||E[6]==="navigation"||F==="reed")continue;let L=D.radius*Math.max(R,S)+5;if(v+L<c||M+L<l||v-L>c+h||M-L>l+u)continue;if(d.delete(F),Se.has(F)){p.push([v,M,Math.max(.32,R*.24)]);continue}if(D.walls){m.push(...D.walls);continue}let B=Math.cos(f[x+3]),H=Math.sin(f[x+3]),J=(U,X)=>[v+U*R*B-X*S*H,M+U*R*H+X*S*B];if(E[6]==="site"){let U=D.data;for(let X=0;X<U.length;X+=12){if(Math.min(U[X+2],U[X+6],U[X+10])>1.3)continue;let V=(U[X+4]-U[X])*(U[X+9]-U[X+1])-(U[X+8]-U[X])*(U[X+5]-U[X+1]);Math.abs(V)<.002||m.push([J(U[X],U[X+1]),J(U[X+4],U[X+5]),J(U[X+8],U[X+9])])}continue}for(let[U,X,V,C]of Ii(D))m.push([J(U,X),J(V,X),J(V,C),J(U,C)])}if(!d.size)return{stems:p,walls:m,level:(g,x)=>ra(s,t.surface.values,g,x)}}function Sl(e,t,r,o,s,a){let c=su(r,o,s,a);c&&e.flush();let l=c&&bl(c.level),h=Cc(r,o,s,a,l?.emitter);if(!c)return new rr(e,t,o,h);c.walls.push(l.steps,l.treads);let u=h.routes.filter(({key:S})=>["portico","frontage","entrance","margin","green-lyceum","green-courtyard"].includes(S));c.ways=u.filter(S=>S.material!==mn.verge),c.verge=u.filter(S=>S.material===mn.verge);let d=h.lights.filter(S=>S.type!=="pendant").map(({x:S,y:E})=>[S,E,.18]),f=w0(c,[...d,...l.feet]),p=o.surface.paving,m=h.habitat;h.habitat=(S,E)=>{let F=Qo(S,E);if(F>=0&&f.data[4*F+3]>64)return"sealed";let D=O0(S,E)*4;return p&&D>=0&&p[D+3]>55&&p[D]<84?"sealed":m(S,E)},h.visits.unshift(Lc);let g=new Gs(e,c,f,l,t.compact),x,v,M;function R(){g.dispose(),M&&e.deleteTexture(M),x&&e.deleteProgram(x.program),v&&e.deleteProgram(v.program)}try{x=t.detailProgram(ua+"void main(){gl_Position=vec4(shadowClip(mounted()),1.);}"),v=t.detailProgram(ua+Tl+"void main(){prepareDetail();gl_Position=project(localPosition);}",kl+`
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
   `),M=ll(e,f,p);let S={texture:M,draw(F,D,L){if(L){let[C,N,nt,tt]=So,[st,ct]=D.centre;if(Math.hypot(st-C-nt/2,ct-N-tt/2)>Math.hypot(nt,tt)/2+D.span*3+145)return;x.use(F,D.centre,D.span),g.cast();return}v.use(F,D.centre,D.span),D.street.bind(v),v.sampler("shade",3,D.shadows.depth);let{eye:B,right:H,up:J,forward:U,horizontal:X,vertical:V}=F;g.draw({eye:B,pixelsPerMetreAtOne:e.drawingBufferHeight/(2*V),visible(C,N,nt,tt){let st=C-B[0],ct=N-B[1],Q=nt-B[2],ut=pt=>st*pt[0]+ct*pt[1]+Q*pt[2],ft=ut(U)+tt;return ft>0&&Math.abs(ut(H))<ft*X+tt&&Math.abs(ut(J))<ft*V+tt}})},dispose:R},E=new rr(e,t,o,h,S);E.barriers.push(...l.barriers.map(({edge:F})=>F));for(let F of[l.steps,l.treads])for(let[D,L]of F.entries())E.barriers.push([...L,...F.at(D-1),0]);return E}catch(S){throw R(),S}}function Pl(e,t,r){let o=t.objects[r];if(!o||t.redirects[r])return;let s=o[0];if(e.sites[s]?.row===r||o[6]==="survey"&&/^[wr]\d+$/.test(o[8])&&s==="house-"+o[8])return s}function Fl(e,t,r){let o=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(e),s=setTimeout(t,o?24e4:3e4),a;return o&&(a=setTimeout(t,6e4)),{received(c){!o||c<=0||(clearTimeout(a),a=setTimeout(t,3e4),r?.(c))},close(){clearTimeout(a),clearTimeout(s)}}}var zl=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function _l(e){return zl.has(e)}function Dl(e,t,r){for(let o=1;o*16<e.length;o++){let s=o*16;if(e[s+11]>2026||e[s+15]<=2026)continue;let a=e[s],c=e[s+1];if(a<-300||a>400||c<-270||c>350)continue;let l=t(o)[0];if(!(l!=="auto"&&!zl.has(l)))for(let[h,u,d,f,p,m]of r){let g=a-h,x=c-u;if(Math.abs(g*d+x*f)<=p&&Math.abs(x*d-g*f)<=m){e[s+11]=e[s+15];break}}}}function Ge(e){if(!e)throw new Error("Invalid December 2026 geometry")}function Ll(e){let t=new DataView(e).getUint32(0,!0),r=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t)));Ge(r.format==="YDW1"&&r.year===2026);for(let[c,l]of[[r.walks,6],[r.clearings,6],[r.barriers,5],[r.pools,5]])Ge(Array.isArray(c)&&c.length>0&&c.every(h=>h.length===l&&h.every(Number.isFinite)));Ge(r.walks.length===4&&r.walks.every(([,,c,l,h,u])=>Math.abs(c*c+l*l-1)<1e-4&&h>0&&u>0)),Ge(r.roads.length>0&&r.roads.every(c=>c.length===4&&c.every(Number.isFinite)));let o=4+Math.ceil(t/4)*4;function s(c){Ge(Number.isSafeInteger(c)&&c>=0&&o+c<=e.byteLength);let l=new Uint8Array(e,o,c);return o+=c,l}let a=r.models.map(([c,l,h,u,d])=>{Ge(l>0&&h>0&&h%3===0&&d>0&&[l,h,u,d].every(Number.isInteger));let f=s(l*16),p=s(h*4),m=s(u*20),g=s(d*24),x=new Uint32Array(e,p.byteOffset,h);return Ge(x.every(v=>v<l)),{name:c,vertices:f,indices:p,lights:m,poses:g,count:d}});return Ge(o===e.byteLength),{...r,models:a}}function ql(e,t,r){let{vertices:o,indices:s}=e.models.find(f=>f.name==="linden"),a=new Float32Array(o.buffer,o.byteOffset,o.length/4),c=new Uint32Array(s.buffer,s.byteOffset,s.length/4),l=new Float32Array(c.length*4),h=new Uint8Array(l.buffer),u=0;for(let f=2;f<a.length;f+=4)u=Math.max(u,a[f]);let d=0;for(let f=0;f<c.length;f+=3){let p=4*c[f],m=4*c[f+1],g=4*c[f+2];if(r){let x=a[m]-a[p],v=a[m+1]-a[p+1],M=a[m+2]-a[p+2],R=a[g]-a[p],S=a[g+1]-a[p+1],E=a[g+2]-a[p+2];if(Math.hypot(v*E-M*S,M*R-x*E,x*S-v*R)<.095)continue}for(let x of[p,m,g]){for(let v=0;v<3;v++)l[d+v]=a[x+v]*t/u;h.set([89,68,61,10],4*(d+3)),d+=4}}return l.subarray(0,d)}var Fr=[-320,-320,768,704],Ir=[-2560,-1728,4608,4608];function Il(e,t,r,o){let s=o?Fr:Ir,a=o?2:1/3,c=document.createElement("canvas");c.width=s[2]*a,c.height=s[3]*a;let l=c.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,c.width,c.height),l.setTransform(a,0,0,a,-s[0]*a,-s[1]*a),l.globalCompositeOperation="lighter";for(let[u,d,f,p,m]of t){let g=l.createRadialGradient(u,d,0,u,d,f),x=(p&16777215).toString(16).padStart(6,"0");for(let[v,M]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])g.addColorStop(v,"#"+x+Math.round(m*M*255).toString(16).padStart(2,"0"));l.fillStyle=g,l.fillRect(u-f,d-f,2*f,2*f)}if(o){l.globalCompositeOperation="destination-out";let u={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:d,poses:f}of o){let p=u[d];if(!p)continue;let m=new Float32Array(f.buffer,f.byteOffset,f.byteLength/4);for(let g=0;g<m.length;g+=6){let x=m[g+5]*p;l.save(),l.translate(m[g],m[g+1]),l.rotate(d==="digits"?Math.atan2(m[g+4],m[g+3])+Math.PI/2:-.43),d==="digits"?l.scale(3.9,.83):p<1.3&&(l.scale(1.7,.89),l.translate(x*.56,0));let v=x*1.52,M=l.createRadialGradient(0,0,0,0,0,v);M.addColorStop(0,"rgba(0,0,0,.68)"),M.addColorStop(.43,"rgba(0,0,0,.40)"),M.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=M,l.fillRect(-v,-v,v*2,v*2),l.restore()}}}let h=r(e,c);return c.width=c.height=1,h}var Xs=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${Fr[0]}.,${Fr[1]}.))/vec2(${Fr[2]}.,${Fr[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${Ir[0]}.,${Ir[1]}.))/vec2(${Ir[2]}.,${Ir[3]}.);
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
`,iu=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,au=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,cu=`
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
`,lu=`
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
`,fu=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,Sn=16711680;function hu(){let e=[];function t(r,o){let s=r*Math.PI/10,a=o*Math.PI/10,c=.926*Math.sin(a);return[c*Math.cos(s),c*Math.sin(s),1.014-.926*Math.cos(a),0]}for(let r=0;r<20;r++)for(let o=0;o<10;o++){let s=t(r,o),a=t(r+1,o),c=t(r+1,o+1),l=t(r,o+1);o&&e.push(...s,...a,...c),o<9&&e.push(...c,...l,...s)}return new Float32Array(e)}var Hs=class{buffers=[];arrays=[];batches=[];constructor(t,r,{Pipeline:o,header:s,lens:a,air:c,paint:l,winterModels:h=[]}){this.gl=t;let[u,d,f,p]=r.walks;this.laneAxis=p.slice(0,4),this.laneExtent=p.slice(4),this.globes=[];for(let{name:g,poses:x}of r.models){if(g!=="laceBird"&&g!=="rosette")continue;let v=new Float32Array(x.buffer,x.byteOffset,x.length/4);for(let M=0;M<v.length;M+=6)this.globes.push(v[M],v[M+1])}Ge(this.globes.length===6),this.musicAxis=f.slice(0,4),this.musicExtent=f.slice(4),this.cinemaAxis=u.slice(0,4),this.merchantAxis=d.slice(0,4),this.walkExtents=[...u.slice(4),...d.slice(4)];let m=s+a+iu;try{this.map=Il(t,r.pools,l,r.models);let g=new ArrayBuffer(r.roads.length*20),x=new Uint8Array(g),v=new Float32Array(g),M=r.roads.map(([R,S,E,F],D)=>{v.set([R,S,E+4.4,-8*F],D*5);let L=D%9===1;return x.set(L?[184,216,255,190]:[255,192,116,206],D*20+16),[R,S,18+F*13,L?12641023:16763796,.41*F]});this.roads=Il(t,M,l),this.roadPoints=this.array(x,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=r.roads.length,t.bindVertexArray(null),this.solid=new o(t,m+au,s+a+c+Xs+cu),this.stars=new o(t,m+lu,s+fu);for(let R of r.models){let{name:S,count:E,vertices:F,indices:D,lights:L,poses:B}=R,H=this.buffer(B),J=this.array(F,H,!1);this.buffer(D,t.ELEMENT_ARRAY_BUFFER);let U=L.length?this.array(L,H,!0):null,X=S==="laceBird"||S==="rosette",V=X?hu():null,C=new Float32Array(F.buffer,F.byteOffset,F.length/4),N=0;for(let nt=0;nt<C.length;nt+=4)N=Math.max(N,Math.hypot(C[nt],C[nt+1],C[nt+2]));this.batches.push({name:S,finish:S==="ice"?1:S==="hall"?2:S==="slope"?3:0,feature:Sn+1+h.indexOf(X?"laceBird":S),shell:V&&{mesh:this.array(V,H,!1),count:V.length/4},count:E,radius:N,instances:H,poses:new Float32Array(B.buffer,B.byteOffset,B.length/4),visible:new Float32Array(E*6),mesh:J,points:U,faces:D.length/4,bulbs:L.length/20}),t.bindVertexArray(null)}}catch(g){throw this.dispose(),g}}buffer(t,r=this.gl.ARRAY_BUFFER){let o=this.gl,s=o.createBuffer();return Ge(s),this.buffers.push(s),o.bindBuffer(r,s),o.bufferData(r,t,o.STATIC_DRAW),s}array(t,r,o){let s=this.gl,a=s.createVertexArray();Ge(a),this.arrays.push(a),s.bindVertexArray(a),this.buffer(t);let c=(l,h,u,d,f)=>{s.enableVertexAttribArray(l),s.vertexAttribPointer(l,h,u,!1,d,f)};return c(0,3,s.FLOAT,o?20:16,0),c(1,4,s.UNSIGNED_BYTE,o?20:16,o?16:12),o&&c(4,1,s.FLOAT,20,12),s.bindBuffer(s.ARRAY_BUFFER,r),c(2,3,s.FLOAT,24,0),c(3,3,s.FLOAT,24,12),s.vertexAttribDivisor(2,1),s.vertexAttribDivisor(3,1),a}cull(t,r,o){let s=this.gl,a=s.drawingBufferHeight/(2*t.vertical);for(let c of this.batches){let{poses:l,visible:h,radius:u}=c,d=0;for(let f=0;f<l.length;f+=6){let p=(u+1)*l[f+5],m=r(t,l[f],l[f+1],l[f+2],p);!Number.isFinite(m)||p*a/m<(o?2.2:.67)||(h.set(l.subarray(f,f+6),d),d+=6)}c.count=d/6,d&&(s.bindBuffer(s.ARRAY_BUFFER,c.instances),s.bufferSubData(s.ARRAY_BUFFER,0,h,0,d))}}draw(t,r,o,s){let{gl:a,solid:c,stars:l}=this;r||this.cull(t,o,s),c.use(t,[0,0,0],1),c.sampler("lamps",5,this.map),c.sampler("streets",6,this.roads),a.uniform1i(c.at("december"),1),a.uniform1i(c.at("picking"),Number(r));for(let h of this.batches)h.count&&(a.uniform1i(c.at("finish"),h.finish),a.uniform1i(c.at("feature"),h.feature),a.bindVertexArray(h.mesh),a.drawElementsInstanced(a.TRIANGLES,h.faces,a.UNSIGNED_INT,0,h.count),r&&h.shell&&(a.bindVertexArray(h.shell.mesh),a.drawArraysInstanced(a.TRIANGLES,0,h.shell.count,h.count)));if(!r){l.use(t,[0,0,0],1),a.uniform1f(l.at("height"),a.drawingBufferHeight),a.depthMask(!1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);for(let h of this.batches)h.count&&h.points&&(a.bindVertexArray(h.points),a.drawArraysInstanced(a.POINTS,0,h.bulbs,h.count));t.eye[2]>52&&(a.bindVertexArray(this.roadPoints),a.drawArraysInstanced(a.POINTS,0,this.roadCount,1)),a.disable(a.BLEND),a.depthMask(!0)}a.bindVertexArray(null)}dispose(){let t=this.gl;for(let r of this.arrays)t.deleteVertexArray(r);for(let r of this.buffers)t.deleteBuffer(r);this.map&&t.deleteTexture(this.map),this.roads&&t.deleteTexture(this.roads),this.solid&&t.deleteProgram(this.solid.program),this.stars&&t.deleteProgram(this.stars.program)}};var da="Собинова, 33";function Vl(e){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(e)}function Zs(){return pa(ma(ho),119)}function pa(e,t){let r=new Uint32Array(e.buffer),o=[];for(let s=0;s<e.length;s+=5){let a=r[s+3],c=a>>>24&15;o.push(e[s],e[s+1],Math.max(-.036,e[s+2]),(a&255)/255,(a>>>8&255)/255,(a>>>16&255)/255,c===5||c===15?.62:.064)}return ms(o,t)}var ho=15389,Js="house-w115478389",uu=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],He=19.31,fo=11.78,Io=[233,121,77,12],zr=[211,86,52,12],Ws=[247,150,102,12],Xe=[138,56,35,12],du=[242,228,203,13],rn=[74,48,43,14],Ys=[59,60,66,14],pu=[69,77,89,5],_r=[106,106,110,2],jl=[147,151,157,13],Ks=[153,75,46,14],sn=[2.45,6,8.29,10.58,13.65,17.52],Cl=3.35,Me=7.84;function ma(e,t=!1){let r=[];function o(S,E,F,D){let L=S/He,B=E/fo,[H,J,U,X]=uu,V=st=>(1-B)*(H[st]*(1-L)+J[st]*L)+B*(X[st]*(1-L)+U[st]*L),[C,N,nt,tt=8]=D;r.push(V(0),V(1),F,C|N<<8|nt<<16|tt<<24,e)}function s(S,E,F,D,L){for(let B of[S,E,F,F,D,S])o(...B,L)}function a(S,E,F,D){for(let L of[S,E,F])o(...L,D)}function c(S,E,F,D){let L=(C,N,nt,tt,st)=>s(S(...C),S(...N),S(...nt),S(...tt),st);function B(C,N,nt,tt,st,ct){N>C&&tt>nt&&L([C,st,nt],[N,st,nt],[N,st,tt],[C,st,tt],ct)}function H(C,N,nt,tt,st,ct,Q=.002){B(C,N,nt,tt,st,ct),L([C,st,tt],[N,st,tt],[N,Q,tt],[C,Q,tt],ct),L([C,Q,nt],[N,Q,nt],[N,st,nt],[C,st,nt],Xe);for(let ut of[C,N])L([ut,Q,nt],[ut,st,nt],[ut,st,tt],[ut,Q,tt],ct)}let J=E===He&&F===sn,U=sn.at(-1);function X(C,N){let nt=N?Cl:-.87,tt=N?Me:Cl,st=0;for(let ct of C){let Q=J&&!N&&ct===U,ut=Q?.765:.604,ft=ct-ut,pt=ct+ut,xt=Q?-.04:N?4.39:.72,mt=Q?2.76:N?6.47:2.38,zt=Q?rn:du,Rt=bt=>mt+(Q?0:.113*(1-bt*bt));B(st,ft,nt,tt,0,Io),B(ft,pt,nt,xt,0,zr),st=pt;for(let bt of[ft,pt])L([bt,0,xt],[bt,.19,xt],[bt,.19,mt],[bt,0,mt],Ks),B(bt===ft?bt-.061:bt,bt===ft?bt:bt+.061,xt,mt,-.008,zt);let Zt=Q?1:6;for(let bt=0;bt<Zt;bt++){let re=2*bt/Zt-1,eo=2*(bt+1)/Zt-1,ee=ct+re*ut,ae=ct+eo*ut,Xt=Rt(re),Wt=Rt(eo);L([ee,0,Xt],[ae,0,Wt],[ae,0,tt],[ee,0,tt],Io),L([ee,-.008,Xt],[ae,-.008,Wt],[ae+.061*eo,-.008,Wt+.086],[ee+.061*re,-.008,Xt+.086],zt),L([ee,0,Xt],[ae,0,Wt],[ae,.19,Wt],[ee,.19,Xt],rn),L([ee,.19,xt],[ae,.19,xt],[ae,.19,Wt],[ee,.19,Xt],Q?Ys:pu),L([ee,.157,Xt-.085],[ae,.157,Wt-.085],[ae,.157,Wt],[ee,.157,Xt],rn)}for(let bt of[ft,ct-.035,pt-.07])B(bt,bt+.07,xt,mt,.153,rn);if(B(ft,pt,mt-.48,mt-.395,.149,rn),B(ft,pt,xt,xt+.087,.147,rn),Q){for(let bt of[ft+.085,ct+.06])B(bt,bt+.62,.2,2.2,.14,[106,74,56,14]),B(bt+.049,bt+.57,.95,2.15,.13,[61,71,78,15]);for(let bt of[ct-.12,ct+.085])B(bt,bt+.036,.86,1.37,.105,[198,157,87,13]);H(ft-.1,pt+.1,-.16,.042,-.21,jl,.2)}else if(H(ft-.105,pt+.105,xt-.084,xt,-.105,N?Ws:Xe,.2),N){for(let bt of[ft-.093,pt+.016])H(bt,bt+.078,xt-.45,xt-.085,-.061,zr);H(ft,pt,xt-.25,xt-.19,-.039,Ws)}}B(st,E,nt,tt,0,Io)}X(D,!1),X(F,!0);let V=J?U-1.3:E;if(J?(H(0,U-.85,.04,.22,-.052,Xe),H(U+.85,E,.04,.22,-.052,Xe)):H(0,E,.04,.22,-.052,Xe),!D.length)for(let C=0;C<6;C++){let N=.757+C*.409;B(0,E,N-.062,N+.21,-.014,Xe),H(0,E,N,N+.361,-.086,Io)}if(J){for(let C=0;C<6;C++){let N=.757+C*.409,nt=0;for(let tt of sn.slice(0,-1).concat([V+.724])){let st=tt-.724;B(nt,st,N-.059,N+.34,-.014,Xe);let ct=Math.max(1,Math.round((st-nt)/.8));for(let Q=0;Q<ct;Q++){let ut=nt+(st-nt)*Q/ct;H(ut+.019,nt+(st-nt)*(Q+1)/ct-.018,N,N+.366,-.089,Io)}nt=tt+.724}}for(let C of sn.slice(0,-1))B(C-.724,C+.724,2.591,3.151,-.014,Xe),H(C-.723,C+.723,2.644,3.166,-.072,Io),H(C-.124,C+.124,2.566,2.824,-.102,Ws);for(let C of[4.29,11.89,15.63]){H(C-.135,C+.135,3.66,7.41,-.07,Xe);for(let N=0;N<9;N++){let nt=3.69+N*.389,tt=N%2?.255:.454;H(C-tt,C+tt,nt,nt+.341,-.128,Io)}}}for(let C of[0,E])for(let N=0;N<9;N++){let nt=3.69+N*.389,tt=N%2?.55:.84;H(C===0?0:C-tt,C===0?tt:C,nt,nt+.344,-.081,zr)}for(let[C,N,nt,tt]of[[3.25,.1,-.073,Xe],[3.35,.16,-.12,Ws],[3.51,.078,-.18,zr],[3.59,.064,-.103,Io],[6.98,.075,-.075,zr],[7.37,.25,-.155,Xe],[7.62,.216,-.275,Ks]])H(0,E,C,C+N,nt,tt);H(-.38,E+.38,Me-.1,Me,-.38,Ks,-.29),L([0,0,Me-.096],[E,0,Me-.096],[E+.29,-.29,Me-.096],[-.29,-.29,Me-.096],Ks)}c((S,E,F)=>[S,E,F],He,sn,sn),c((S,E,F)=>[He-E,S,F],fo,[1.84,5.92],[5.92]);let l=Array.from({length:5},(S,E)=>(E+.5)*He/5);c((S,E,F)=>[He-S,fo-E,F],He,l,l),c((S,E,F)=>[E,fo-S,F],fo,[2.22,5.94,9.62],[]);let h=5.17,u=9.96,d=[-.38,-.38,Me],f=[He+.38,-.38,Me],p=[He+.38,fo+.38,Me],m=[-.38,fo+.38,Me],g=[h,fo/2,u],x=[He-h,fo/2,u];s(d,f,x,g,_r),a(f,p,x,_r),s(p,m,g,x,_r),a(m,d,g,_r);let v=sn.at(-1);for(let S of[-1,1]){let E=v+1.11*S;s([v,-1.34,3.21],[E,-1.34,2.86],[E,0,2.86],[v,0,3.21],_r),s([v,-1.34,3.21],[E,-1.34,2.86],[E,-1.34,2.79],[v,-1.34,3.14],Ys);for(let F of[E-.033,E+.033])s([F,-1.26,2.825],[F,0,2.825],[F,0,2.771],[F,-1.26,2.771],Ys),s([F,-.99,2.799],[F,0,2.14],[F,0,2.06],[F,-.99,2.719],Ys)}for(let S of[.108,He-.108])for(let E=0;E<6;E++){let F=(D,L)=>[S+.067*Math.cos(D*Math.PI/3),-.199+.067*Math.sin(D*Math.PI/3),L];s(F(E,.157),F(E+1,.157),F(E+1,Me),F(E,Me),jl)}if(t)for(let S of[.85,4.13,7.16,9.44,12.06,15.26]){let E=(F,D,L)=>[S+L*Math.cos(F*Math.PI/4),-.8+L*Math.sin(F*Math.PI/4),D];for(let F=0;F<8;F++)s(E(F,-.13,.19),E(F+1,-.13,.19),E(F+1,.77,.28),E(F,.77,.28),[125,86,62,14]),a(E(F,.77,.28),E(F+1,.77,.28),[S,-.8,.77],rn);for(let F=0;F<31;F++){let D=F*2.4+S,L=.12+.32*Math.sin(D*2.27)**2,B=1.77-L+.21*Math.sin(S+F*4.71),H=(U,X)=>[S+U*L*Math.cos(D)+X*Math.sin(D),-.8+U*L*Math.sin(D)-X*Math.cos(D),.75+U*(B-.75)],J=F%3?[49,74,59,14]:[169,108,61,14];a(H(0,-.03),H(0,.03),H(1,0),J);for(let U of[-1,1])a(H(.13,0),H(.55,0),H(.82,U*.095),J)}}let M=new Float32Array(r),R=new Uint32Array(M.buffer);for(let S=3;S<R.length;S+=5)R[S]=r[S];return M}var Bl=`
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
`;var to=16271,Qs="house-w336837167",ba="Волков-Плаза";function Nl(e){return/^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(e)}function Dr(){return pa(ga(to),205)}function ga(e){let t=[],r=[67,72,78],o=[49,51,56],s=[118,112,104],a=[185,183,174],c=[132,138,139],l=[85,111,121,5],h=[149,139,113,15],u=[106,126,128,11],d=(x,v,M,R,S)=>{let[E,F,D,L=14]=S;for(let[B,H,J]of[x,v,M,M,R,x])t.push(B,H,J,E|F<<8|D<<16|64+L<<24,e)};function f(x,v,M,R,S,E,F,D=F){let L=[x,M,S],B=[v,M,S],H=[v,R,S],J=[x,R,S],U=[x,M,E],X=[v,M,E],V=[v,R,E],C=[x,R,E];d(L,B,X,U,F),d(B,H,V,X,F),d(H,J,C,V,F),d(J,L,U,C,F),d(U,X,V,C,D),d(L,J,H,B,o)}f(-32.8,19.86,-9.24,8.35,-.84,10.15,a,c),f(19.86,32.2,-2.36,8.35,-.84,9.78,r,c),f(-27,18,-7,7.85,10.15,12.76,r,c),f(-31.9,-22.3,-4.75,7.8,10.15,12.28,l,c),f(-33.05,32.4,8.36,8.85,-.8,.34,o),f(-24.4,-5.7,8.28,10.62,3.54,10.35,o,c);function p(x,v,M,R,S,E,F){let D=(v-x)/E;for(let L=0;L<E;L++){let B=x+L*D,H=B+D;d([H,M,R],[B,M,R],[B,M,S],[H,M,S],F),f(B-.034,B+.034,M-.04,M+.081,R,S,o)}for(let L of[R,S])f(x,v,M-.04,M+.106,L-.065,L+.065,o)}p(-32.86,32.24,8.49,.33,3.57,44,u),p(-32.86,-24.4,8.53,3.61,10.14,6,l),p(-23.99,-6.11,10.645,4.14,9.79,8,h),p(-5.69,32.25,8.52,3.63,9.76,25,l),p(-31.78,-22.46,7.84,10.2,12.23,7,l);for(let x of[2.67,6.85])f(-32.85,-24.42,8.5,8.62,x,x+.064,r),f(-5.65,32.25,8.5,8.62,x,x+.064,r);for(let x=0;x<=105;x++){let v=-32.7+x*.665;if(v>-24.5&&v<-5.58)continue;let M=v>-5.58&&v<18?3.55:.28,R=v<19.7?10.18:9.94,S=v>32.2?9.47:9.08;f(v-.036,v+.036,8.64,S,M,R,s)}f(32.16,37.04,-2.42,9.36,9.85,10.26,o,c),f(32.16,37.04,-2.49,-2.15,-.8,9.87,r),f(32.16,37.04,9.07,9.36,-.8,9.88,r),f(32.26,33.05,-2.12,9.02,-.8,9.85,l);for(let x=0;x<=7;x++){let v=-2.09+1.58*x;f(33.05,33.16,v-.044,v+.044,.1,9.85,s)}f(33.07,33.28,-2.15,9.04,2.7,2.92,o),f(33.21,33.28,1.71,5.25,.04,2.7,u);for(let x of[1.71,3.48,5.25])f(33.28,33.39,x-.058,x+.058,.02,2.7,o);for(let x of[3.26,3.7])f(33.39,33.46,x-.025,x+.025,.73,1.65,s);f(33.13,33.21,-2.15,9.04,6.72,6.81,r);for(let x of[3.65,9.87])f(-33.16,-32.8,-9.24,8.85,x,x+.26,o);f(-33.09,-32.84,-9.27,8.44,-.84,3.65,r),f(-33.04,-32.7,2.14,8.37,3.92,9.87,l);let m=new Float32Array(t),g=new Uint32Array(m.buffer);for(let x=3;x<m.length;x+=5)g[x]=t[x];return m}var Ul=`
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
`;var ya="green-vlas-new",Lr=[-409,162],va=[-415,162],xa=[-477,165],Ol={plots:[["paving",[[-391,110],[-379,110],[-378,129],[-391,129]]],["paving",[[-494,104],[-489,103],[-486,125],[-485,134],[-490,135]]],["lawn",[[-486,127],[-474,208],[-378,190],[-384,126],[-431,127],[-431,131],[-454,131],[-454,126]]],["paving",[[-398,156],[-382,156],[-380,177],[-398,176]]],["paving",Array.from({length:24},(e,t)=>[Lr[0]+7*Math.cos(t*Math.PI/12),Lr[1]+6*Math.sin(t*Math.PI/12)])],["paving",[[-458,124],[-384,124],[-383,129],[-429,130],[-430,135],[-456,135]]]],ways:[["paving",3.6,[[-486,167],xa,[-448,164],va,Lr,[-394,166],[-378,166]]],["paving",2.8,[[-482,133],xa,[-471,203],[-465,204],[-417,195],[-406,192],[-393,181],[-391,175]]],["paving",2.8,[[-475,210],[-471,203],va]],["paving",2.6,[[-471,203],[-434,186],[-398,171]]],["paving",2.8,[[-482,133],[-448,149],va]],["paving",2.6,[xa,[-435,134]]],["paving",2.7,[[-462,129],[-422,142],[-399,151],[-387,158]]],["paving",2.6,[[-444,134],[-417,157],Lr]],["paving",3.1,[Lr,[-402,147],[-397,128]]],["paving",2.6,[[-383,130],[-394,145],[-394,156]]],["paving",2.7,[[-486,133],[-482,133],[-462,129],[-449,134],[-435,134],[-422,130],[-397,128],[-380,127]]],["paving",2.6,[[-398,170],[-384,188]]]]};function mu(e,t){for(let[,r,o]of Ol.ways)for(let s=1;s<o.length;s++){let[a,c]=o[s-1],l=o[s][0]-a,h=o[s][1]-c,u=Math.min(1,Math.max(0,((e-a)*l+(t-c)*h)/(l*l+h*h)));if(Math.hypot(e-a-l*u,t-c-h*u)<r/2+.68)return!1}return(e+409)**2+(t-162)**2>65&&!(e>=-399&&t>155&&t<177)}var bu=[[-469,174],[-461,172],[-450,169],[-437,169],[-425,169],[-465,193],[-455,193],[-443,193],[-432,191],[-420,188],[-411,187],[-398,182],[-387,185],[-469,182],[-458,183],[-447,180],[-437,179],[-426,176],[-414,176],[-405,176],[-481,145],[-469,145],[-463,151],[-453,155],[-441,158],[-428,159],[-461,137],[-451,139],[-440,140],[-429,140],[-418,137],[-409,136],[-400,134],[-392,134],[-433,151],[-422,150],[-412,148],[-405,141],[-389,145],[-387,151],[-474,157],[-464,159],[-456,160],[-445,146],[-401,153],[-422,181],[-385,179]].filter(([e,t])=>mu(e,t));function $l(e,t,r,o){if(e<2020||!t.includes(ya))return;let{plan:s,meta:a,groups:c}=r,l=[],h=[],u=new Map;function d(f,p){let m=c.find(v=>v.key===f);if(!m)return;let g=m.rows.filter(v=>o(v)[6]===ya);if(!g.length)return;let x=[];for(let[v,[M,R,S]]of p.entries()){let E=g[v%g.length],F=E;v>=g.length&&(F=a.count+l.push(E),x.push(F)),h.push({id:F,x:M,y:R,yaw:S,source:E})}x.length&&u.set(f,x)}d("garden-lime",bu),d("garden-spruce",[[-462,187],[-452,181],[-440,177]]),d("park-seat",[[-467,167.2,0],[-430,160.4,Math.PI],[-449,166.8,0],[-423,165,0],[-460,161.6,Math.PI]]),d("park-light",[[-470,162],[-434,166.1],[-453,161.7],[-433,159.7],[-406,169],[-449,137]]);for(let[f,p,m,g]of[[29838,"spruce",-477,140],[32975,"tilia",-396,134],[35146,"tilia",-402,167.5]])f<=a.count&&o(f)[0]===p&&h.push({id:f,source:f,x:m,y:g});return{count:a.count+l.length,publicId:f=>f>a.count?l[f-a.count-1]:f,plan:{...s,gardens:{...s.gardens,[ya]:Ol}},groups:c.map(f=>u.has(f.key)?{...f,rows:f.rows.concat(u.get(f.key))}:f),apply(f,p){for(let{id:m,x:g,y:x,yaw:v,source:M}of h){let R=m*16;m!==M&&f.copyWithin(R,M*16,M*16+16),f[R]=g,f[R+1]=x,f[R+2]=p.level(g,x),v!==void 0?f[R+3]=v:m!==M&&(f[R+3]+=m*2.39996%(Math.PI*2))}}}}(()=>{let e=C0("yaroslavl");var t;function r(n){t=n}function o(n){let i=document.getElementById(n);if(!i)throw new Error(`Missing element ${n}`);return i}var s=n=>o(n),a=n=>o(n),c=n=>o(n),l=n=>o(n),h=document.documentElement,u=(n,i,b)=>Math.max(i,Math.min(n,b)),d=n=>n.toLocaleString("ru-RU",{maximumFractionDigits:1}),f=(n,i)=>n.setAttribute("aria-pressed",String(i)),p=(n,i)=>{n.setAttribute("aria-label",i),n.title=i},m=JSON.parse(o("edition").textContent??""),g=m.calendar,x=g.length-1;function v(n,i,b){let y=document.createElement(n);return i!==void 0&&(y.textContent=i),b&&(y.className=b),y}function M(n){let i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("aria-hidden","true");let b=document.createElementNS(i.namespaceURI,"use");return b.setAttribute("href",`#i-${n}`),i.append(b),i}function R(n,i,b){let y=v("a",i);y.href=b,y.target="_blank",y.rel="noopener noreferrer",n.append(y)}function S(n,i){n.replaceChildren();for(let b of new Set(i)){let[y,w]=m.sources[b];R(n,y,w)}}function E(n){let i=0;for(let b=1;b<g.length;b++)Math.abs(g[b]-n)<Math.abs(g[i]-n)&&(i=b);return i}function F(n,i){n.max=String(x),n.value=String(i),n.setAttribute("aria-valuetext",`${String(g[i])} год`),n.style.setProperty("--fill",`${100*i/x}%`)}function D(n,i){return`data:${i};base64,${o(`asset-${n}`).textContent}`}function L(n){if(!Object.hasOwn(m.assets,n))throw new Error("Unknown asset");return m.offline?D(n,n.endsWith(".webp")?"image/webp":n.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${m.path+n}?v=${m.assets[n].slice(0,16)}`}var B=n=>L(`model-${n}.webp`),H=1024*1024;function J(n){if(!n)throw new Error("Damaged or missing asset")}async function U(n,i,b,y){let w=n.getReader(),A=[],k=0;try{for(;;){b.throwIfAborted();let{value:z,done:P}=await w.read();if(P)break;if(k+=z.byteLength,k>i)throw new jt("SIZE","integrity",{bytes:k});y?.(z.byteLength),A.push(z)}}finally{await w.cancel()}let T=new Uint8Array(k),I=0;for(let z of A)T.set(z,I),I+=z.byteLength;return T.buffer}async function X(n,i,b){i.throwIfAborted(),J(Object.hasOwn(m.assets,n));let y=8*H,w;if(m.offline){let T=o(`asset-${n}`).textContent;J(T&&T.length<=y*4/3),w=en(T)}else{let T=await fetch(L(n),{signal:i});w=await U(_s(T,n,m.assets[n]),y,i,b)}let A={asset:n,expectedVersion:m.assets[n].slice(0,16),bytes:w.byteLength,status:m.offline?void 0:200},k=await crypto.subtle.digest("SHA-256",w).catch(()=>{throw new jt("CRYPTO","integrity",A)});if(Array.from(new Uint8Array(k),T=>T.toString(16).padStart(2,"0")).join("")!==m.assets[n])throw new jt("HASH","integrity",A);if(i.throwIfAborted(),n.endsWith(".webp"))return w;try{let T=new Blob([w]).stream().pipeThrough(new DecompressionStream("gzip"));return await U(T,20*H,i)}catch(T){throw i.throwIfAborted(),Po(T,"GZIP_STREAM","unpack",A)}}async function V(n,i,b,y){b?.throwIfAborted();let w=new AbortController,A=()=>w.abort();b?.addEventListener("abort",A,{once:!0});let k=!1,T=0,I=Fl(i&&!m.offline?n:"",()=>{k=!0,A()},z=>{T+=z,y?.(z)});try{if(i)return await X(n,w.signal,I.received);let z;if(m.offline)z=new Blob([en(o(`asset-${n}`).textContent??"")]).stream();else{let P=await fetch(L(n),{signal:w.signal});if(!P.ok||!P.body)throw new Error("Unavailable resource");z=P.body}return await new Response(z.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(z){throw b?.throwIfAborted(),i?Po(z,k?"TIMEOUT":"FETCH","fetch",{asset:n,expectedVersion:m.assets[n]?.slice(0,16),bytes:T}):z}finally{I.close(),b?.removeEventListener("abort",A)}}function C(n,i){return V(n,!0,i)}function N(n,i,b){let y=n==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(n),w=!!(m.city&&y&&crypto.subtle);return V(n,w,i,b)}async function nt(n){let i=await N(n);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(i))}var tt,st;function ct(){return st||(st=nt("profiles.bin").then(n=>{if(n.objects.length!==m.count+1)throw new Error("Inconsistent index");for(let[i,b]of Object.entries(m.sites))if(n.objects[b.row]?.[0]!==i)throw new Error("Inconsistent object");for(let[i,b]of Object.entries(n.redirects))if(!n.objects[Number(i)]||!n.objects[b]||n.redirects[b])throw new Error("Inconsistent replacement");return tt=n,n}).catch(n=>{throw st=void 0,n})),st}function Q(n){let i=tt.objects[n];if(!i)throw new Error("Unknown object");return i}function ut(n){let i=Q(n)[7];return i?tt.groups[i]:[n]}function ft(n,i){let b=Q(n),y=tt.gaps[n];return b[1]<=i&&i<b[2]&&!(y&&y[0]<=i&&i<y[1])}function pt(n,i){if(!n)return;let b=g[i];return ut(tt.redirects[n]??n).find(y=>ft(y,b))}function xt(n,i){if(!m.city||m.count+n.length!==m.city.count)throw new Error("Unregistered city extension");if(tt.objects.length!==m.city.count+1){if(tt.objects.length!==m.count+1||Object.keys(i).some(b=>Object.hasOwn(tt.houses,b)))throw new Error("Conflicting city extension");tt={...tt,objects:tt.objects.concat(n),houses:{...tt.houses,...i}}}}function mt(n,i){let{count:b,size:y,parts:w}=Ji(n),A=Math.max(...y),k=new Float32Array(7*(b+6)),T=0;for(let{rgbm:I,points:z}of w)for(let P=0;P<z.length;P+=3){for(let _=0;_<3;_++)k[T++]=(z[P+_]/32767.5-1)*y[_]/A;for(let _=0;_<4;_++)k[T++]=(I>>>_*8&255)/255}for(let[I,z]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])k.set([I,z,-y[2]/A-.002,0,0,0,-1],T),T+=7;return{vertices:k,count:b,angle:i}}async function zt(n){if(Object.hasOwn(tt.houses,n)){let b=tt.houses[n][9],y=await nt(typeof b=="number"?`houses-${b}.bin`:b);if(!Object.hasOwn(y,n))throw new Error("Model missing from pack");return mt(en(y[n]),-25)}let i=await N(`mesh-${n}.bin`);return mt(i,m.models[n].view)}function Rt(n){return[Math.sin(n.yaw),Math.cos(n.yaw),Math.sin(n.pitch),Math.cos(n.pitch)]}function Zt(n,i,b,y){let[w,A,k,T]=Rt(y),I=n.vertices,z=1/0,P=-1/0,_=-1/0,$=1/0;for(let q=0;q<n.count*7;q+=7){let Z=I[q],G=I[q+1],it=I[q+2],K=A*Z-w*G,ot=(w*Z+A*G)*k+it*T;z=Math.min(z,K),P=Math.max(P,K),_=Math.max(_,ot),$=Math.min($,ot)}let j=Math.min(.81*i/Math.max(.3,P-z),.78*b/Math.max(.38,_-$))*y.zoom;return[2*j/i,2*j/b,-(z+P)*j/i,-($+_)*j/b]}var bt=`#version 300 es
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
}`,re=`#version 300 es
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
}`;function eo(n,i){function b(P){let _=i.createProgram();if(!_)throw new Error("Program");for(let[$,j]of[[i.VERTEX_SHADER,bt],[i.FRAGMENT_SHADER,P]]){let q=i.createShader($);if(!q)throw new Error("Shader");if(i.shaderSource(q,j),i.compileShader(q),!i.getShaderParameter(q,i.COMPILE_STATUS))throw new Error(i.getShaderInfoLog(q)??"Shader");i.attachShader(_,q),i.deleteShader(q)}if(i.linkProgram(_),!i.getProgramParameter(_,i.LINK_STATUS))throw new Error("Could not link shaders");return{prog:_,basis:i.getUniformLocation(_,"basis"),scale:i.getUniformLocation(_,"scale"),pass:i.getUniformLocation(_,"shadowPass")}}let y=b(`#version 300 es
precision highp float;
void main(){}`),w=b(re),A=i.createFramebuffer(),k=i.createTexture(),T=i.createBuffer();if(!A||!k||!T)throw new Error("Graphics allocation");let I=Math.min(1536,i.getParameter(i.MAX_TEXTURE_SIZE));i.bindTexture(i.TEXTURE_2D,k),i.texImage2D(i.TEXTURE_2D,0,i.DEPTH_COMPONENT24,I,I,0,i.DEPTH_COMPONENT,i.UNSIGNED_INT,null);for(let P of[i.TEXTURE_MAG_FILTER,i.TEXTURE_MIN_FILTER])i.texParameteri(i.TEXTURE_2D,P,i.LINEAR);for(let P of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(i.TEXTURE_2D,P,i.CLAMP_TO_EDGE);if(i.texParameteri(i.TEXTURE_2D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_COMPARE_FUNC,i.LEQUAL),i.bindFramebuffer(i.FRAMEBUFFER,A),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");i.bindFramebuffer(i.FRAMEBUFFER,null),i.enable(i.DEPTH_TEST),i.bindBuffer(i.ARRAY_BUFFER,T);for(let[P,_,$]of[[0,3,0],[1,4,12]])i.enableVertexAttribArray(P),i.vertexAttribPointer(P,_,i.FLOAT,!1,28,$);let z;return{kind:"webgl2",upload(P){z=P,i.bufferData(i.ARRAY_BUFFER,P.vertices,i.STATIC_DRAW)},render(P){let{width:_,height:$}=n,j=Rt(P);i.bindTexture(i.TEXTURE_2D,null),i.useProgram(y.prog),i.uniform1i(y.pass,1),i.uniform4fv(y.basis,j),i.bindFramebuffer(i.FRAMEBUFFER,A),i.viewport(0,0,I,I),i.clear(i.DEPTH_BUFFER_BIT),i.drawArrays(i.TRIANGLES,0,z.count),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindTexture(i.TEXTURE_2D,k),i.useProgram(w.prog),i.uniform1i(w.pass,0),i.uniform4fv(w.basis,j),i.uniform4fv(w.scale,Zt(z,_,$,P)),i.viewport(0,0,_,$),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT);let q=P.pitch>0?z.count+6:z.count;i.drawArrays(i.TRIANGLES,0,q)}}}function ee(n){let i=n.getContext("2d");if(!i)throw new Error("Missing renderer");let b,y;return{kind:"canvas2d",upload(w){b=w,y=new Float32Array(3*w.count)},render(w){let[A,k,T,I]=Rt(w),{width:z,height:P}=n,_=i.createImageData(z,P),$=new Float32Array(z*P).fill(1/0),[j,q,Z,G]=Zt(b,z,P,w),it=b.vertices,K=y;for(let ot=0,et=0;ot<b.count*7;ot+=7,et+=3){let at=A*it[ot]+k*it[ot+1];K[et]=(1+Z+j*(k*it[ot]-A*it[ot+1]))*.5*z,K[et+1]=(1-G-q*(T*at+I*it[ot+2]))*.5*P,K[et+2]=I*at-T*it[ot+2]}for(let ot=0,et=3;ot<K.length;ot+=9,et+=21){let at=K[ot],lt=K[ot+1],Tt=K[ot+2],wt=K[ot+3]-at,ne=K[ot+4]-lt,Ct=K[ot+5]-Tt,W=K[ot+6]-at,ht=K[ot+7]-lt,gt=K[ot+8]-Tt,Et=wt*ht-ne*W;if(Math.abs(Et)<.01)continue;let Ft=Math.max(0,Math.floor(Math.min(at,K[ot+3],K[ot+6]))),kt=Math.min(z-1,Math.ceil(Math.max(at,K[ot+3],K[ot+6]))),Bt=Math.max(0,Math.floor(Math.min(lt,K[ot+4],K[ot+7]))),Nt=Math.min(P-1,Math.ceil(Math.max(lt,K[ot+4],K[ot+7]))),se=(Ct*ht-ne*gt)/Et*j*z/2,no=(wt*gt-Ct*W)/Et*q*P/2,un=255*(.66+.48*Math.max(0,(.59*se+.61*no+.53)/Math.sqrt(se*se+no*no+1))),rs=it[et]*un,Co=it[et+1]*un,Vo=it[et+2]*un;for(let bo=Bt;bo<=Nt;bo++)for(let Bo=Ft;Bo<=kt;Bo++){let wc=Bo+.5-at,Mc=bo+.5-lt,ss=(wc*ht-Mc*W)/Et;if(ss<0||ss>1)continue;let Mi=(wt*Mc-ne*wc)/Et;if(Mi<0||Mi+ss>1)continue;let dn=z*bo+Bo,Tc=Tt+Ct*ss+gt*Mi;$[dn]<=Tc||($[dn]=Tc,_.data[4*dn]=rs,_.data[4*dn+1]=Co,_.data[4*dn+2]=Vo,_.data[4*dn+3]=255)}}i.putImageData(_,0,0)}}}var ae=class{surface=o("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=o("viewer");spin=o("spin");preview=c("still");chooser=o("viewer-choice");constructor(){s("closer").onclick=()=>this.scale(1.17),s("farther").onclick=()=>this.scale(1/1.17),s("initial").onclick=()=>this.reset(),s("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},s("district").onclick=()=>this.show(!0),s("places").onclick=()=>this.show(!0),o("place-note").textContent=m.places.caption,s("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(o("model-area")),this.bind()}bind(){let n=this.surface;n.onpointerdown=i=>{i.button===0&&(n.setPointerCapture(i.pointerId),this.pointers.set(i.pointerId,{x:i.clientX,y:i.clientY}))},n.onpointermove=i=>{let b=this.pointers.get(i.pointerId);if(!b)return;let y={x:i.clientX,y:i.clientY};if(this.pointers.size===1)this.view.yaw+=(y.x-b.x)*.011,this.view.pitch=u(this.view.pitch+(y.y-b.y)*.009,-.18,1.53),this.requestDraw();else{let w=[...this.pointers.values()].find(A=>A!==b);w&&this.scale(Math.hypot(y.x-w.x,y.y-w.y)/Math.max(1,Math.hypot(b.x-w.x,b.y-w.y)))}this.pointers.set(i.pointerId,y)},n.onpointercancel=n.onpointerup=n.onlostpointercapture=i=>{this.pointers.delete(i.pointerId)},n.onwheel=i=>{i.preventDefault(),this.scale(Math.exp(-u(i.deltaY,-150,150)*.002))},n.onkeydown=i=>{if(i.key==="ArrowLeft")this.view.yaw-=.22;else if(i.key==="ArrowRight")this.view.yaw+=.22;else if(i.key==="ArrowDown")this.view.pitch=u(this.view.pitch+.14,-.18,1.53);else if(i.key==="ArrowUp")this.view.pitch=u(this.view.pitch-.14,-.18,1.53);else if(i.key==="+"||i.key==="=")this.scale(1.17);else if(i.key==="-")this.scale(1/1.17);else if(i.key==="Home")this.reset();else return;i.preventDefault(),this.requestDraw()},n.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let n=this.surface.cloneNode(!1);this.surface.replaceWith(n),this.surface=n,this.bind(),this.engine=ee(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let n=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(n)try{this.engine=eo(this.surface,n)}catch{this.fallback()}else this.engine=ee(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(n){this.view.zoom=u(this.view.zoom*n,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let n=this.surface,i=this.engine.kind==="webgl2"?28e5:134e4,b=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(i/(n.clientWidth*n.clientHeight))),y=Math.round(n.clientWidth*b),w=Math.round(n.clientHeight*b);n.width!==y&&(n.width=y),n.height!==w&&(n.height=w),this.engine.render(this.view),n.dataset.angle=this.view.yaw.toFixed(5),n.dataset.zoom=this.view.zoom.toFixed(3)}))}show(n){this.contextView=n;let i=n||!this.mesh;this.surface.hidden=i,o("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",i),this.preview.hidden=!i;let b=n&&m.places.entries.includes(this.key);this.container.classList.toggle("places",b),o("place-note").hidden=!b,b?(this.preview.src=L("landmarks.webp"),this.preview.alt=m.places.alt,this.spin.textContent=""):n?(this.preview.src=L(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(m.districts[this.key])} год`):(i&&(this.preview.alt="Модель на нейтральном фоне",m.models[this.key]?this.preview.src=B(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),f(s("district"),n&&!b),f(s("places"),b),f(s("rotate"),!n)}failed=!1;async set(n,i,b){this.study=i,this.row=b;let y=++this.revision;this.key=n,this.mesh=void 0;let w=Object.hasOwn(m.districts,n),A=m.places.entries.includes(n);this.failed=!1,s("district").hidden=!w,s("places").hidden=!A,this.chooser.hidden=!w&&!A,this.preview.onerror=()=>{y===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(w&&this.contextView&&!this.container.classList.contains("places"));try{let k=i?i(n,b):await zt(n);if(this.revision!==y)return;this.init().upload(k),this.mesh=k,this.surface.dataset.key=n,this.reset(),this.show(this.contextView)}catch{this.revision===y&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(n){this.container.classList.toggle("wide",n);for(let i of l("story").querySelectorAll(".top, .story-track, .locator, #story-text"))i.inert=n;p(s("screen"),n?"Свернуть модель":"Развернуть модель"),s("screen").replaceChildren(M(n?"close":"expand")),n&&s("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Xt=0,Wt=-1,oo=0,qr=0,an="",cn=new ae,De=l("story"),zo=a("history"),Pn=0;function wa(n){let i=g.findIndex(y=>y>=n[1]&&y<n[2]),b=i;if(i>=0)for(;b<x&&g[b+1]<n[2];)b++;return[i,b]}function ti(n,i){let[b,y]=wa(n);return b<0?i:u(i,b,y)}function ei(){let n=Sa();if(an)n.set("object",an);else if(Xt){let i=Q(Xt)[0];n.set("object",m.sites[i]?i:String(Xt)),n.set("year",String(g[Wt]))}return n}function Ma(n){let i=o("related"),b=o("related-links");i.hidden=n.length===0,b.replaceChildren();for(let y of n){let w=v("button",m.models[y].name);w.dataset.target=y,w.append(M("right")),w.onclick=()=>{Ta(y)},b.append(w)}}function Ta(n,i=At[Pt]){return Object.hasOwn(m.essays,n)?Aa(n):Fn(m.sites[n].row,i,!0)}function ka(){l("directory").open&&l("directory").close(),o("share-state").replaceChildren(),s("share").hidden=m.offline,p(s("share"),"Скопировать ссылку"),fn("story"),o("notes").scrollTop=0,o("story-body").scrollTop=0}async function Aa(n){let i=m.essays[n],b=In();t?.stop();try{if(await ct(),Do!==b)return;++oo,clearTimeout(Pn),Xt=0,qr=0,Wt=-1,an=n,De.classList.add("essay"),o("order-action").hidden=!0,s("city-focus").hidden=!0,o("story-type").textContent=i.category,o("story-title").textContent=m.models[n].name,o("duration").textContent="Иллюстрация вне карты",o("fact").textContent=i.lead,o("dimensions").textContent="",o("approximation").textContent=i.note,o("phases").hidden=!0,o("phases").replaceChildren();let y=o("essay-text");y.replaceChildren(),y.hidden=!1;for(let[w,A]of i.sections)y.append(v("h3",w),v("p",A));Ma(i.related),o("accuracy").open=!0,S(o("references"),[...i.sections.flatMap(([,,w])=>w),...m.places.entries.includes(n)?m.places.references:[]]),ka(),Lo(ei()),cn.set(n)}catch{if(Do!==b)return;l("directory").open?o("count").textContent=ln:Ra(ln)}}function jr(n,i){if(g[i]>=2020&&n===to&&Q(n)[0]===Qs)return Dr;if(g[i]>=2020&&n===ho&&Q(n)[0]===Js)return Zs;if(g[i]<2026&&Se.has(Q(n)[0]))return Zc}function Ea(n,i){an="",s("city-focus").hidden=!m.city,De.classList.remove("essay"),o("essay-text").hidden=!0,o("essay-text").replaceChildren();let b=Q(n),y=b[0],w=m.models[y],[A,k,T]=Zl(b),I=jr(n,i),z=I===Zs,P=m.sites[y]?"Архитектура и памятники":b[6]==="survey"?"По контуру карты":m.landscape[b[6]]?.[2]??ni[b[6]][0];o("story-type").textContent=`${P} · № ${n}`,o("story-title").textContent=z?da:I===Dr?ba:_n(b),Ma(m.related[y]??[]),o("fact").textContent=A,o("approximation").textContent=k,o("duration").textContent=`В модели ${za(b)}`,o("dimensions").textContent=w?`Габариты модели ${w.size.map(d).join(" × ")} м.`:"";let _=o("references");if(S(_,T),b[8]){let K={n:"node",r:"relation",w:"way"}[b[8][0]];K&&R(_,`Место на OpenStreetMap · ${b[8]}`,`https://www.openstreetmap.org/${K}/${b[8].slice(1)}`)}z&&(o("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",o("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.",R(_,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),R(_,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/")),I===Dr&&(o("fact").textContent="Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.",o("approximation").textContent="Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.",o("duration").textContent="Современный облик в атласе с 2020 года.",R(_,"Архитектурное бюро ДК · фотографии и план","https://www.dainov-dk.ru/ru/projects/39"));let $=o("phases");$.replaceChildren();let j=ut(n);if($.hidden=j.length<2,!$.hidden)for(let K of j){let ot=Q(K),et=v("button",String(ot[1]));p(et,`${_n(ot)} · ${ot[1]}`),f(et,n===K),et.onclick=()=>{Fn(K,E(ot[1]),!0)},$.append(et)}let q=s("first"),Z=s("last"),[G,it]=wa(b);q.hidden=G<0,Z.hidden=it<0||it===G,q.hidden||(q.textContent=`Первый · ${g[G]}`),Z.hidden||(Z.textContent=`Последний · ${g[it]}`),q.onclick=()=>{_o(G)},Z.onclick=()=>{_o(it)},qr=n,cn.set(y,jr(n,i),n)}function oi(n){F(zo,n),s("prior").disabled=n<=0,s("following").disabled=n>=x}async function _o(n,i=Xt){if(!i||!De.open)return;clearTimeout(Pn);let b=++oo,y=u(n,0,x),w=g[y];oi(y),o("order-action").hidden=!0;let A=pt(i,y),k=A??i;s("city-focus").disabled=!0,o("visibility").textContent=`Карта ${w} года…`;try{let T=await t.inspect(k,y);if(b!==oo||!De.open)return;if(!T)throw new Error("Cannot display this date");s("city-focus").disabled=!1;let I=ti(Q(k),y);if(o("city-focus-label").textContent=I===y?"Показать на 3D-карте":`Показать на 3D-карте · ${g[I]} год`,(qr!==k||cn.study!==jr(k,y))&&Ea(k,y),o("order-action").hidden=!A||!Pl(m,tt,k),Xt=k,Wt=y,p(s("share"),"Скопировать ссылку"),o("share-state").textContent="",Lo(ei()),A)o("visibility").textContent=`${w} год · объект на 3D-карте`;else{let z=ut(k),P=w<Q(z[0])[1],_=w>=Q(z[z.length-1])[2];o("visibility").textContent=P?`В ${w} году объекта ещё нет.`:_?`В ${w} году этого объекта уже нет.`:`В ${w} году на этом месте перерыв между постройками.`}}catch{if(b!==oo)return;o("visibility").textContent=ln,Wt>=0&&oi(Wt),s("city-focus").disabled=Wt<0}}async function Fn(n,i,b=!1){let y=In();t?.stop();try{if(await ct(),Do!==y)return;n=tt.redirects[n]??n;let w=Q(n),A=i;if(A<0&&(A=At[Pt]),b&&(A=ti(w,A)),Do!==y)return;(!De.open||an)&&(Xt=n,Wt=A,Ea(n,A)),ka(),await _o(A,n)}catch{if(Do!==y)return;l("directory").open?o("count").textContent=ln:Ra(ln)}}function Hl(n){s("city-focus").onclick=()=>{if(!Xt||Wt<0)return;let i=Xt,b=ti(Q(i),Wt);De.addEventListener("close",()=>n(i,b),{once:!0}),De.close()},De.addEventListener("cancel",i=>{cn.expanded()&&(i.preventDefault(),cn.expand(!1))}),De.addEventListener("close",()=>{De.open||(t?.stop(),oo++,In(),clearTimeout(Pn),cn.close(),an="",De.classList.remove("essay"),Xt=0,qr=0,Wt=-1,Lo())}),zo.oninput=()=>{let i=zo.valueAsNumber;oo++,t?.stop(),s("city-focus").disabled=!0,oi(i),o("visibility").textContent=`Год ${g[i]}`,clearTimeout(Pn),Pn=window.setTimeout(()=>{_o(i)},90)},zo.onchange=()=>{_o(zo.valueAsNumber)},s("prior").onclick=()=>{_o(zo.valueAsNumber-1)},s("following").onclick=()=>{_o(zo.valueAsNumber+1)},s("share").onclick=async()=>{let i=oo,b=ei(),y=location.origin+location.pathname+"#"+b.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(y),i!==oo)return;o("share-state").textContent="Ссылка на этот объект скопирована.",p(s("share"),"Ссылка скопирована")}catch{if(i!==oo)return;let w=o("share-state"),A=v("input");A.value=y,A.readOnly=!0,A.setAttribute("aria-label","Ссылка на объект"),w.replaceChildren(A),A.focus(),A.select()}}}var At={a:0,b:x},Pt="b",Do=0;function In(){return++Do}function zn(n,i,b){g.includes(n)&&g.includes(i)&&(At.a=E(n),At.b=E(i)),Pt=b}var ln="Не удалось загрузить данные. Попробуйте ещё раз.";function fn(n){t?.stop(),Do++;let i=l(n);i.open||i.showModal()}function Ra(n){Ae(n)}function Sa(){let n=g[At.a],i=g[At.b],b=new URLSearchParams;return b.set("compare",`${n},${i}`),Pt==="a"&&b.set("active","a"),t?.save(b),b}function Lo(n=Sa()){let i=`#${n.toString().replaceAll("%2C",",")}`;!m.offline&&location.hash!==i&&history.replaceState(null,"",i)}function Pa(n){let i=m.timeline[0];for(let b of m.timeline){if(b[0]>n)break;i=b}return i}function Fa(n){return t.choose(u(n,0,x))}function Ia(){o("dates-side").textContent=`3D-карта · ${g[At[Pt]]}`;let n=a("jump");n.value=String(g[At[Pt]]),o("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let i=o("event-list");i.replaceChildren();let b;for(let[y,w]of m.timeline){let A=v("button");A.append(v("b",String(y)),v("span",w)),A.onclick=()=>{l("events").close(),Fa(E(y))},y<=g[At[Pt]]&&(b=A),i.append(A)}b?.setAttribute("aria-current","true"),fn("events"),o("events").querySelector(".dialog-body")?.scrollTo(0,0)}function Xl(){a("jump").oninput=()=>{let n=a("jump").valueAsNumber;o("nearest").textContent=Number.isFinite(n)&&n>=1010&&n<=2026?`Откроется карта ${g[E(n)]} года.`:"Выберите год с 1010 по 2026."},o("go").onsubmit=n=>{n.preventDefault();let i=E(a("jump").valueAsNumber);l("events").close(),Fa(i)}}var ni={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},_n=n=>tt.houses[n[0]]?.[0]??(n[6]==="lyceum"?"Демидовский лицей":m.models[n[0]]?.name??"Объект"),za=n=>n[2]>2026?`с ${n[1]} года`:`${n[1]}–${n[2]-1}`,ri=n=>n.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),Wl=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),_a={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},Yl={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function Kl(){let n=new Map;return tt.objects.forEach((i,b)=>{!i||!Object.hasOwn(m.landscape,i[6])||(n.has(i[6])||n.set(i[6],[]),n.get(i[6]).push(b))}),n}function Zl(n){let i=n[0],b=tt.houses[i],y=m.landscape[n[6]];if(y)return[y[2],y[3],y[4]];if(m.stories[i])return m.stories[i];if(b){let[,T,I,z,P,_,$,j,q]=b,Z={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(P?j==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+I+($?" по данным карты":" по оценке")+". Высота стен "+d(T)+" м"+(_?" по данным карты":" по расчёту")+". Крыша "+(Z[z]??z)+(q?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",j]]}let[,w,A]=ni[n[6]],k=n[6]==="tree"||n[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[w,k,A]}var Cr="sites",Vr=36,si=0,Da=new Map;function Jl(n,i){let b=Da.get(n);if(b)return b;let y=ri([_n(i),i[0],i[8],ni[i[6]]?.[0],m.landscape[i[6]]?.[2],_a[i[0]],Yl[i[7]]].join(" "));return Da.set(n,y),y}function La(n,i,b,y){let w=v("button",void 0,"item");if(m.models[n]){let k=v("img");k.alt="",k.width=132,k.height=88,k.loading="lazy",k.src=B(n),w.append(k)}else w.append(v("span",`№ ${y}`,"overline"));let A=v("span",i,"name");return A.append(v("small",b)),w.append(A,M("right")),w}function Ql(n,i){if(typeof n=="string"){let k=La(n,m.models[n].name,m.essays[n].category);return k.dataset.essay=n,k.onclick=()=>{Ta(n)},k}let b=Q(n),y=jr(n,i),w=y===Zs?da:y===Dr?ba:_n(b),A=La(b[0],w,`${za(b)} · № ${n}`,n);return A.dataset.row=String(n),A.onclick=()=>{Fn(n,i,!0)},A}async function Br(n=!0){let i=++si,b=At[Pt],y=Cr,w=o("rows"),A=o("count");s("more").hidden=!0,n&&(Vr=36,o("matches").scrollTop=0,w.replaceChildren());for(let k of document.querySelectorAll("[data-filter]"))f(k,k.dataset.filter===Cr);A.textContent="Открываем каталог…";try{await ct();let k=tt;if(i!==si||!l("directory").open)return;let T=ri(a("search").value),I=T&&/^\d+$/.test(T)?Number(T):0,z=T.split(" ").filter(Boolean).map(et=>Wl.get(et)??et),P=et=>z.every(at=>et.includes(at)),_=[],$=g[b]<2020?null:Vl(T)&&k.objects[ho]?.[0]===Js?ho:Nl(T)&&k.objects[to]?.[0]===Qs?to:null,j=et=>{if(k.redirects[et]){if(!I)return;et=k.redirects[et]}let at=k.objects[et];if(at&&!(y==="frame"&&!ft(et,g[b]))&&!(I&&et!==(k.redirects[I]??I))){if(!I&&z.length){let lt=Jl(et,at);if(!P(lt)&&et!==$)return}_.push(et)}},q=z.length>0&&!I,Z=(et,at)=>Q(et)[1]-Q(at)[1];if(y==="sites"&&!I){for(let{row:et}of Object.values(m.sites))j(et);if($&&j($),z.length){let et=new Set;for(let[at,lt]of Kl())for(let Tt of lt){let wt=at+"/"+Q(Tt)[0];et.has(wt)||(et.add(wt),j(Tt))}}q&&_.sort(Z)}else if(I)j(I);else{for(let at=1;at<k.objects.length;at++)j(at);let et=at=>{let lt=Q(at);return m.sites[lt[0]]?0:lt[6]==="survey"?1:lt[6]==="grove"?3:2};_.sort((at,lt)=>{let Tt=et(at);return Tt-et(lt)||(q&&Tt===0?Z(at,lt):0)})}let G=y==="frame"||I?[]:Object.keys(m.essays).filter(et=>P(ri([m.models[et].name,m.essays[et].category,_a[et]].join(" ")))),it=q&&y==="sites"?[..._,...G]:[...G,..._],K=it.length;A.textContent=K?`Найдено ${d(K)}${y==="frame"&&b>=0?` · ${g[b]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let ot=document.createDocumentFragment();for(let et of it.slice(0,Vr))ot.append(Ql(et,b));w.replaceChildren(ot),s("more").hidden=K<=Vr}catch{i===si&&(A.textContent=ln)}}function qa(n=""){Cr="sites";let i=a("search");i.value=n,fn("directory"),Br()}function t1(){s("locate").onclick=()=>qa(),a("search").oninput=()=>{Br()},s("more").onclick=()=>{Vr+=36,Br(!1)};for(let n of document.querySelectorAll("[data-filter]"))n.onclick=()=>{Cr=n.dataset.filter??"sites",Br()}}var ii=["map","walk","run","fly"],ja=ii.slice(1),Ca=6,Va=1500;function oe(n){return n.mode==="walk"||n.mode==="run"}function Ba(n,i=!1){return n.mode==="run"||i?5:2.9}var Dn={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function ai(n,i){return{...Dn,tilt:n<i*.8?47:Dn.tilt}}var Ln=Math.PI/180,Nr=n=>Math.sin(Ln*n),Ur=n=>Math.cos(Ln*n);function qn(n,i){let[b,y]=i.origin,[w,A]=i.grid;return n.x=u(n.x,b+6,b+(w-1)*i.cell-6),n.y=u(n.y,y+6,y+(A-1)*i.cell-6),n.heading=(n.heading%360+540)%360-180,n.tilt=u(n.tilt,n.mode==="map"?12:-77,oe(n)?74:90),n.distance=n.mode==="fly"?u(n.distance,Ca,Va):u(n.distance,18,7200),n}function ci(n,i,b=Dn){let y=n?.split(",");if(!y||y.length!==6||!y.every(_=>/^-?\d{1,5}(\.\d{1,4})?$/.test(_)))return{...b};let[w,A,k,T,I,z]=y.map(Number),P=ii[z];return P?qn({x:w,y:A,distance:k,heading:T,tilt:I,mode:P},i):{...b}}function Or(n){return[n.x,n.y,n.distance,n.heading,n.tilt,ii.indexOf(n.mode)].map(i=>Math.round(i*100)/100).join(",")}function $r(n,i,b){let y=Nr(n.heading),w=Ur(n.heading),A=Nr(n.tilt),k=Ur(n.tilt),T=[y*k,w*k,-A],I=[w,-y,0],z=[y*A,w*A,k],P=n.mode==="map",_=P?n.distance:0,$=n.x-_*T[0],j=n.y-_*T[1],q=oe(n)&&n.tier==="deck"?Math.max(Dt.top,i.level(n.x,n.y)):Math.max(0,i.level(n.x,n.y)),Z=P?Math.max(q+Math.min(11,_*.09)+_*A,i.level($,j)+2):q+(oe(n)?1.72:n.distance),G=(P?.41:.57)*Math.max(1,Math.min(1.7,.87/b));return{eye:[$,j,Z],right:I,up:z,forward:T,horizontal:G*b,vertical:G,near:P?Math.max(.35,_*.005):.14,far:15e3}}function e1(n,i,b,y){let w=i-n.eye[0],A=b-n.eye[1],k=y-n.eye[2],T=z=>z[0]*w+z[1]*A+z[2]*k,I=T(n.forward);return{x:.5+T(n.right)/(2*I*n.horizontal),y:.5-T(n.up)/(2*I*n.vertical),depth:I}}function li(n,i,b,y){let w=(b*2-1)*n.horizontal,A=(1-y*2)*n.vertical,k=n.forward.map((_,$)=>_+w*n.right[$]+A*n.up[$]);if(k[2]>-.1)return;let[T,I,z]=n.eye,P=-z/k[2];for(let _=0;_<4;_++)P=(Math.max(0,i.level(T+P*k[0],I+P*k[1]))-z)/k[2];if(!(P<=0||P>n.far))return{x:T+P*k[0],y:I+P*k[1]}}function qo(n,i,b){let y=Nr(n.heading),w=Ur(n.heading);n.x+=i*w+b*y,n.y+=b*w-i*y}function o1(n,i,b,y,w=.5,A=.5){let k=li($r(n,i,b),i,w,A);n.distance=u(n.distance*y,18,7200);let T=li($r(n,i,b),i,w,A);k&&T&&(n.x+=k.x-T.x,n.y+=k.y-T.y)}var fi=new TextDecoder("utf-8",{fatal:!0});function Mt(n){if(!n)throw new Error("Повреждены данные 3D-карты")}function n1(n,i){let b=new DataView(i).getUint32(0,!0);Mt(b%4===0&&b+4+4*n.count*(13+n.eras.length)===i.byteLength);let y=JSON.parse(fi.decode(new Uint8Array(i,4,b))),w=new Float32Array(i,4+b);Mt(y.format===n.format&&w.every(Number.isFinite)&&y.binding.length===3&&y.binding[0]===m.world&&y.binding[1]===m.catalogue&&y.binding[2]===m.assets["profiles.bin"]&&y.dates.length===g.length&&y.extra.length+m.count===n.count&&Object.keys(y.houses).length+m.blocks===n.blocks);for(let[k,T,I,z,P]of y.dates){Mt(n.eras.includes(k)&&n.seasons.includes(T)&&n.seasons.includes(I)&&Number.isFinite(z)&&z>=0&&z<=1&&P.length<100);for(let[_,$,j]of P)Mt(Number.isInteger(_)&&_>0&&_<=m.count&&Q(_)[6]==="navigation"&&Number.isFinite($)&&Number.isFinite(j))}for(let k of y.extra){let[T,I,z]=k;Mt(k.length===11&&Number.isInteger(I)&&Number.isInteger(z)&&I>=1010&&I<z&&z<=2027&&(k[6]==="tree"&&T==="tilia"||k[6]==="survey"&&Object.hasOwn(y.houses,T)))}let A=new Set;for(let k of n.quarters){let T=y.quarters[k];Mt(T.length>0&&Object.hasOwn(m.assets,`city3d-tile-${k}.bin`));for(let I of T){Mt(Number.isInteger(I)&&I>0&&I<=n.count&&!A.has(I));let z=I<=m.count?Q(I)[0]:y.extra[I-m.count-1][0];Mt(Object.hasOwn(tt.houses,z)||Object.hasOwn(y.houses,z)&&y.houses[z][9]===`city3d-tile-${k}.bin`),A.add(I)}}return Mt(A.size===n.blocks),{plan:y,fields:w}}function Na(n,i,b,y){let[w,A]=n.grid;Mt(b.byteLength===w*A*2);let k=new Int16Array(b),T=new Float32Array(k.length),I=0;for(let P=0;P<T.length;P++){I=(P%w===0?0:I)+k[P];let _=I*.01+(y?.values[P]??0);Mt(_>=-100&&_<=300),T[P]=_}return{era:i,values:T,level:(P,_)=>{let $=(P-n.origin[0])/n.cell,j=(_-n.origin[1])/n.cell;if($<0||$>=w-1||j<0||j>=A-1)return-20;let q=Math.floor($),Z=Math.floor(j),G=Z*w+q,it=$-q,K=j-Z;return(T[G]*(1-it)+T[G+1]*it)*(1-K)+(T[G+w]*(1-it)+T[G+w+1]*it)*K}}}var r1={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},s1=[0,1,3,3,2,0];function jn(n,i,b=!1){let{count:y,origin:w,size:A,parts:k}=Ji(n),T=new Float32Array(y*4),I=new Uint32Array(T.buffer),z=0;for(let{points:_,rgbm:$}of k){let j=i.get($);Mt(j!==void 0);let q=b&&j===5;q&&Mt(_.length%18===0);let Z=$&16777215|(q?11:j)<<24;for(let G=0;G<_.length;G+=3)T[z++]=w[0]+A[0]*(_[G]/65535),T[z++]=w[1]+A[1]*(_[G+1]/65535),T[z++]=w[2]+A[2]*(_[G+2]/65535),I[z++]=q?Z|s1[G/3%6]<<28:Z}let P=Math.hypot(...w.map((_,$)=>Math.max(Math.abs(_),Math.abs(_+A[$]))));return Mt(P>0&&P<2e3),{data:T,radius:P,top:w[2]+A[2],bottom:w[2]}}function hi(n,i){let b=i.reduce((A,k)=>A+(n.get(Q(k)[0])?.data.length??0)/4,0),y=new Float32Array(b*5),w=0;for(let A of i){let k=Q(A)[0],T=n.get(k);Mt(T),(A===ho&&k===Js||A===to&&k===Qs||wr.has(k))&&(y.facades??=[]).push({id:A,start:w/5,end:w/5+T.data.length/4});for(let I=0;I<T.data.length;I+=4)y[w++]=T.data[I],y[w++]=T.data[I+1],y[w++]=T.data[I+2],y[w++]=T.data[I+3],y[w++]=A}return y}var i1=class Gl{constructor(i,b,y,w,A){this.meta=i,this.plan=b,this.fields=y,this.base=w;for(let[z,P]of Object.entries(b.palette)){Mt(/^[0-9a-f]{8}$/.test(z));let _=z.match(/../g)??[];this.palette.set(Number.parseInt(_.reverse().join(""),16),r1[P]??0)}let{base:k,overview:T}=JSON.parse(fi.decode(A)),I=new Map;for(let z=1;z<=i.count;z++){let P=z>m.count?b.extra[z-m.count-1][0]:Q(z)[0];if(wr.has(P)&&(Mt(!this.summerRows.has(P)),this.summerRows.set(P,z)),this.forms.has(P)||(Mt(Object.hasOwn(k,P)),this.forms.set(P,jn(en(k[P]),this.palette))),tt.redirects[z]||Object.hasOwn(tt.houses,P)||Object.hasOwn(b.houses,P))continue;let _=I.get(P)??[];_.push(z),I.set(P,_)}for(let[z,P]of I){let _=this.forms.get(z);Mt(_&&Object.hasOwn(m.assets,`mesh-${z}.bin`)),this.groups.push({key:z,rows:P,form:_,coarse:Object.hasOwn(T,z)?jn(en(T[z]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(z)||["tree","garden","grove","avenue"].includes(Q(P[0])[6])})}this.tiles=new Map(i.quarters.map(z=>[z,b.quarters[z]])),Mt(Object.keys(k).length===this.forms.size&&Object.keys(T).every(z=>I.has(z))),xt(b.extra,b.houses)}meta;plan;fields;base;groups=[];summerRows=new Map;forms=new Map;tiles;palette=new Map;static async load(i,b){let y=m.city;Mt(y?.format==="Y3D1"&&y.grid.every(P=>Number.isInteger(P)&&P>1&&P<=4096)&&y.count>=m.count&&y.count<=1e5&&y.cell>0&&y.cell<=20);let w=y.eras[y.eras.length-1],[A,k,T]=await Promise.all([N("city3d-layout.bin",i,b),N("city3d-forms.bin",i,b),N(`city3d-land-${w}.bin`,i,b),ct()]);i.throwIfAborted();let{plan:I,fields:z}=n1(y,A);return new Gl(y,I,z,Na(y,w,T),k)}async detail(i,b){let y=await N(i,b);if(i.startsWith("mesh-"))return jn(y,this.palette).data;let w=Number(i.slice(12,-4)),A=this.tiles.get(w),k=JSON.parse(fi.decode(y));Mt(A&&Object.keys(k).length===A.length);let T=new Map;for(let I of A){let z=Q(I)[0];Mt(Object.hasOwn(k,z)),T.set(z,jn(en(k[z]),this.palette,!0))}return hi(T,A)}epoch(i,b,y){let[w,A,k,T,I]=this.plan.dates[i];Mt(w===b.era);let z=this.meta.count,P=this.fields,_=this.meta.eras.indexOf(w)+13,$=$a(g[i]),j=$l(g[i],$,this,Q),q=new Float32Array(Math.ceil(((j?.count??z)+1)/256)*4096);for(let K=0;K<z;K++){let ot=K+1,et=Q(ot),at=ot*16;q[at]=P[K],q[at+1]=P[z+K],q[at+2]=P[_*z+K],q[at+3]=P[2*z+K];for(let lt=0;lt<3;lt++)q[at+4+lt]=P[(3+lt)*z+K],q[at+8+lt]=P[(6+lt)*z+K],q[at+12+lt]=P[(9+lt)*z+K];q[at+7]=P[12*z+K],q[at+11]=tt.redirects[ot]||!ft(ot,g[i])?et[2]:et[1],q[at+15]=et[2]}for(let[K,ot]of this.plan.growth){let et=ot[i];if(et)for(let at=4;at<=6;at++)q[K*16+at]*=et}for(let[K,ot,et]of I)q[K*16]=ot,q[K*16+1]=et;y&&Dl(q,Q,y.clearings),j?.apply(q,b);let Z=Rl(this,g[i],q,b,m.sites,Q),G=Z?$.filter(K=>!["green-garden","green-fountain","green-lyceum"].includes(K)):$,it;if(g[i]<2026){let K=new cc(this,{index:i,positions:q,surface:b,park:j,summer:Z},void 0,!0),ot=j?et=>Q(j.publicId(et)):Q;it=Kc(j??this,g[i],G,q,b,ot,K)}return{forest:it,index:i,surface:b,covers:[A,k],blend:T,positions:q,gardens:$,summer:Z,park:j,plots:G,gardenKey:G.join("/")+(j?"/vlas-modern":""),december:y}}async prepare(i,b,y){let w=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let{surface:T}of b)w.set(T.era,Promise.resolve(T.source??T));let A=new Map;for(let T of new Set(i)){let I=b.find($=>$.index===T);if(I){A.set(T,Promise.resolve(I));continue}let z=this.plan.dates[T][0],P=w.get(z)??N(`city3d-land-${z}.bin`,y).then($=>Na(this.meta,z,$,this.base));w.set(z,P);let _=g[T]===2026?N("city3d-december.bin",y).then(Ll):void 0;A.set(T,Promise.all([P,_,xo(g[T])?X0(y):void 0]).then(([$,j,q])=>{if(y.throwIfAborted(),!q)return this.epoch(T,$,j);let Z=El(this.meta,$,q.values,q.paving);return Z.churches=new Map(q.skyline.map(({key:G,data:it})=>[G,jn(it,this.palette)])),this.epoch(T,Z,j)}))}let k=new Map(await Promise.all(Array.from(A,async([T,I])=>[T,await I])));return i.map(T=>{let I=k.get(T);return Mt(I),I})}};function Ua([n,i]){return{x:(n.x+i.x)/2,y:(n.y+i.y)/2,span:Math.max(3,Math.hypot(n.x-i.x,n.y-i.y)),angle:Math.atan2(i.y-n.y,i.x-n.x)}}function Cn(n){n.mode!=="map"&&(n.distance=n.mode==="fly"?Math.max(100,n.distance*1.6):Math.min(n.distance,260),n.mode="map",n.tilt=42)}function a1(n,i){let b=new Set,y=new Map,w=o("city-stick"),A=o("city-pins"),k=w.querySelector("span"),T={x:0,y:0},I=0,z=0,P,_=!1,$=0;function j(W){let ht=i.current();if(!ht||!m.city)return;let gt=ht.display.view,Et=gt.mode;W(gt),Et!=="map"&&gt.mode==="map"&&wt(),qn(gt,m.city),i.move()}function q(W,ht){let gt=i.current();if(!gt)return;let{display:Et,renderer:Ft}=gt;j(kt=>{if(kt.mode==="fly"){kt.distance/=W;return}if(oe(kt)){W>1?Cn(kt):gt.streets?.move(kt,0,.45*Ba(kt));return}let Bt=n.getBoundingClientRect(),Nt=Et.layout==="side"?2:1,se=ht?(ht.x-Bt.left)/Bt.width*Nt:.5,no=ht?(ht.y-Bt.top)/Bt.height:.5;o1(kt,Ft.surface(),Bt.width/Bt.height/Nt,W,se-Math.floor(se),no)})}function Z(W,ht){let gt=i.current();if(!gt)return;let{renderer:Et,display:Ft}=gt,kt=n.getBoundingClientRect(),Bt=kt.width/(Ft.layout==="side"?2:1);j(Nt=>{let se=ht.x-W.x,no=ht.y-W.y;if(Nt.mode!=="map"||_){Nt.heading+=se*(Nt.mode==="map"?.28:-.25),Nt.tilt-=no*.2;return}let wi=Et.surface(),un=$r(Nt,wi,Bt/kt.height),rs=Bo=>li(un,wi,(Bo.x-kt.left)/Bt-$,(Bo.y-kt.top)/kt.height),Co=rs(W),Vo=rs(ht),bo=2*un.vertical*Nt.distance/kt.height;Co&&Vo&&Math.hypot(Co.x-Vo.x,Co.y-Vo.y)<Math.max(12,bo*Math.hypot(se,no)*9)?(Nt.x+=Co.x-Vo.x,Nt.y+=Co.y-Vo.y):qo(Nt,-se*bo,no*bo/Math.max(.22,Math.sin(Ln*Nt.tilt)))})}n.oncontextmenu=A.oncontextmenu=W=>W.preventDefault(),n.onpointerdown=A.onpointerdown=W=>{if(!i.current()||W.button>2||y.size>=2)return;let ht=W.target instanceof HTMLButtonElement?W.target:void 0;if(ht&&W.preventDefault(),n.focus({preventScroll:!0}),n.setPointerCapture(W.pointerId),y.set(W.pointerId,{x:W.clientX,y:W.clientY}),y.size>1){P=void 0;return}_=W.button!==0||W.shiftKey,$=i.current()?.display.layout==="side"&&W.clientX-n.getBoundingClientRect().left>=n.clientWidth/2?1:0,P=_?void 0:{x:W.clientX,y:W.clientY,pin:ht}},n.onpointermove=W=>{let ht=y.get(W.pointerId);if(!ht)return;let gt={x:W.clientX,y:W.clientY};if(P&&Math.hypot(P.x-gt.x,P.y-gt.y)<5)return;P=void 0;let Et=y.size===2?Ua([...y.values()]):void 0;if(y.set(W.pointerId,gt),!Et)return Z(ht,gt);let Ft=Ua([...y.values()]),kt=i.current();kt&&!oe(kt.display.view)&&q(Et.span/Ft.span,Ft),j(Bt=>{Bt.heading+=(Et.angle-Ft.angle)/Ln,Bt.tilt-=(Ft.y-Et.y)*.25})},n.onpointerup=W=>{let ht=y.has(W.pointerId)&&y.size===1?P:void 0;if(y.delete(W.pointerId),P=void 0,ht){if(ht.pin)return ht.pin.click();let gt=n.getBoundingClientRect();i.pick((W.clientX-gt.left)/gt.width,(W.clientY-gt.top)/gt.height)}},n.onpointercancel=n.onlostpointercapture=W=>{y.delete(W.pointerId),P=void 0},n.onwheel=A.onwheel=W=>{if(!i.current()||W.ctrlKey&&W.deltaMode!==0)return;W.preventDefault();let ht=W.deltaMode===0?1:W.deltaMode===1?17:240;q(Math.exp(u(W.deltaY*ht*.0017,-.54,.54)),{x:W.clientX,y:W.clientY})};let G=()=>j(W=>{Cn(W),W.tilt=W.tilt>=89.99?ai(n.clientWidth,n.clientHeight).tilt:90}),it=()=>j(W=>{W.heading=0}),K=()=>j(W=>Object.assign(W,ai(n.clientWidth,n.clientHeight)));s("city-in").onclick=()=>q(.7),s("city-out").onclick=()=>q(1/.7),s("city-plan").onclick=G,s("city-north").onclick=it,s("city-reset").onclick=K,s("city-left").onclick=()=>j(W=>{W.heading-=22.5}),s("city-right").onclick=()=>j(W=>{W.heading+=22.5}),s("city-up").onclick=()=>j(W=>{W.tilt-=12}),s("city-down").onclick=()=>j(W=>{W.tilt+=12});for(let W of ja)s(`city-${W}`).onclick=()=>i.travel(W);let ot=(...W)=>Number(W.some(ht=>b.has(ht)));function et(W){let ht=i.current();if(!ht)return;let gt=T.x+ot("KeyD","ArrowRight")-ot("KeyA","ArrowLeft"),Et=T.y+ot("KeyW","ArrowUp")-ot("KeyS","ArrowDown"),Ft=W/Math.max(1,Math.hypot(gt,Et));j(kt=>{if(kt.heading+=(ot("KeyE")-ot("KeyQ"))*68*W,kt.tilt+=(ot("KeyF")-ot("KeyR"))*46*W,oe(kt)){let Bt=Ba(kt,ot("ShiftLeft","ShiftRight"));ht.streets?.move(kt,gt*Ft*Bt,Et*Ft*Bt)}else if(kt.mode==="fly"){let Bt=ot("PageUp")-ot("PageDown");kt.distance*=Math.exp(Bt*W);let Nt=u(kt.distance*.55,12,240);qo(kt,gt*Ft*Nt,Et*Ft*Nt)}else qo(kt,gt*kt.distance*.46*Ft,Et*kt.distance*.46*Ft)})}function at(W){if(I=0,!i.current()||document.querySelector("dialog[open]"))return wt();!T.x&&!T.y&&!Ct.some(ht=>b.has(ht))||(et(u((W-z)/1e3,0,.12)),z=W,I=requestAnimationFrame(at))}function lt(){I||(z=performance.now(),et(.04),I=requestAnimationFrame(at))}function Tt(){T={x:0,y:0},k&&(k.style.transform="")}function wt(){b.clear(),y.clear(),P=void 0,Tt(),cancelAnimationFrame(I),I=0}function ne(W){if(!w.hasPointerCapture(W.pointerId))return;let ht=w.getBoundingClientRect(),gt=W.clientX-ht.x-ht.width*.5,Et=W.clientY-ht.y-ht.height*.5,Ft=Math.max(26,Math.hypot(gt,Et));T={x:gt/Ft,y:-Et/Ft},k&&(k.style.transform=`translate(${T.x*26}px,${-T.y*26}px)`),lt()}w.onpointerdown=W=>{w.setPointerCapture(W.pointerId),ne(W)},w.onpointermove=ne,w.onpointerup=w.onpointercancel=w.onlostpointercapture=Tt;let Ct=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",W=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&o("atlas-sections").matches(":popover-open")||W.defaultPrevented||W.metaKey||W.ctrlKey||W.altKey||o("city").hidden)return;let ht=i.current()?.display.view;if(W.key==="Escape")ht&&ht.mode!=="map"?i.travel("map"):i.exit();else{if(!ht||W.target instanceof HTMLInputElement)return;if(Ct.includes(W.code)){if((W.code==="PageUp"||W.code==="PageDown")&&ht.mode!=="fly")return;if(b.has(W.code))return W.preventDefault();b.add(W.code),lt()}else if(W.code==="ShiftLeft"||W.code==="ShiftRight"){oe(ht)&&b.add(W.code);return}else if(W.code==="KeyN")it();else if(W.code==="KeyT")G();else if(W.code==="Digit0")K();else if(W.key==="+"||W.key==="="||W.code==="NumpadAdd")q(.8);else if(W.key==="-"||W.code==="NumpadSubtract")q(1.25);else if(W.key==="Enter"&&W.target===n)i.pick(.5,.5);else return}W.preventDefault()}),window.addEventListener("keyup",W=>b.delete(W.code)),window.addEventListener("blur",wt),wt}var Oa=["a","b"],c1=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function $a(n){return Object.keys(m.landscape).filter(i=>{let[b,y]=m.landscape[i];return b<=n&&n<y})}let Ga=Object.entries(m.december).filter(([,n])=>n.model),Ha=Ga.map(([,n])=>n.model),l1=new Map(Object.entries(m.december).map(([n,i])=>[i.camera.join(","),n]));function ui(n,i){let b=ci(m.december[n].camera.join(","),m.city),y=Vt.clientWidth/Math.max(1,Vt.clientHeight)/(i==="side"?2:1);if(n==="square"&&y<1.39){let w=.41*y*u(.87/y,1,1.7);b.distance=Math.max(b.distance,76/w),b.x+=6,b.y-=8}else if(n==="firebird"&&y<.47){let w=u(5.55/(.9689999999999999*y)-13,0,17);b.x-=w*Nr(b.heading),b.y-=w*Ur(b.heading),b.tilt=-Math.atan(1.55/(13+w))/Ln}return qn(b,m.city)}function Xa(n,i){let b=Or(n);return l1.get(b)??["square","firebird"].find(y=>Or(ui(y,i))===b)}function di(n){let i=o("winter-selection"),b=m.december[n];if(i.hidden=!b?.model,i.replaceChildren(),i.hidden)return;let y=v("button",b.title);p(y,"Подойти ближе · "+b.title),y.append(M("right")),y.onclick=()=>o("winter-stops").querySelector('[data-winter-look="'+n+'"]').click(),i.append(y,v("p",b.note))}function f1(n,i){let b=o("winter-tours"),y={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},w=P=>()=>{g[At[Pt]]===2026&&(Ce(),l("city-spots").close(),n(ui(P,dt.layout)),Vt.focus({preventScroll:!0}))};for(let[P,_]of Object.entries(m.december)){if(_.parent)continue;let $=v("button",y[P]);$.dataset.winter=P,p($,y[P]+" · "+_.title+" · декабрь 2026 года"),$.onclick=w(P),b.append($);let j=v("button",_.title);j.append(M("right")),j.onclick=w(P);let q=v("section");q.append(j,v("p",_.note));let Z=v("div");Z.className="winter-looks";for(let[G,it]of Object.entries(m.december)){if(it.parent!==P)continue;let K=v("button",it.title);K.prepend(M("place")),K.dataset.winterLook=G,K.title=it.note,p(K,it.title+" · "+it.note),K.onclick=w(G),Z.append(K)}Z.childElementCount&&q.append(Z),o("winter-stops").append(q)}S(o("winter-sources"),Pa(2026)[3]),S(o("sobornaya-sources"),qc);for(let[P,_,$,j,q,Z]of c1){let G=v("button",P);G.prepend(M("place")),G.append(M("right")),G.onclick=()=>{l("city-spots").close(),n({...Dn,x:_,y:$,distance:j,heading:q,tilt:Z})},o("city-stops").append(G)}s("city-places").onclick=()=>{let P=g[At[Pt]];o("winter-places").hidden=P!==2026,o("winter-notes").open=!1,di(P===2026?Xa(dt.view,dt.layout):void 0);let _=o("street-places"),$=It?.epochs.find(G=>g[G.index]===P),j=It?.layers.get($)?.street?.visits??[];o("sobornaya-notes").hidden=!j.some(([G])=>G==="sobornaya"),_.hidden=!j.length,_.querySelector("details").open=!1,o("street-heading").textContent="Улицы на уровне глаз · "+P;let q=o("street-stops");q.replaceChildren();for(let[G,it,K,ot,et,at]of j){let lt=v("button",it);lt.dataset.street=G,lt.prepend(M("walk")),lt.append(M("right")),lt.onclick=()=>{Ce(),l("city-spots").close(),n({x:K,y:ot,distance:60,heading:et,tilt:at,mode:"walk"},!0),Vt.focus({preventScroll:!0})},q.append(lt)}o("garden-heading").textContent="Сады и улицы · "+P;let Z=o("garden-stops");Z.replaceChildren();for(let G of $a(P)){let[,,it,K]=m.landscape[G],ot=v("button",it);ot.title=K,ot.dataset.garden=G,ot.append(M("right")),ot.onclick=()=>{l("city-spots").close(),n(ci(m.gardenFocus[G].camera.join(","),m.city))};let et=v("section");et.dataset.area=G;let at=v("details");at.append(v("summary","История и источники"),v("p",K));let lt=v("div",void 0,"links");if(S(lt,m.landscape[G][4]),at.append(lt),m.gardenFocus[G].walk){let Tt=v("a","Прогулка по Стрелке · "+P);Tt.href="/yaroslavl-walk#garden="+G+"&year="+P,at.append(Tt)}et.append(ot,at),Z.append(et)}fn("city-spots"),o("city-options").scrollTop=0};for(let P of[1010,1250,1500,1700,1800,1900,2026]){let _=v("span",String(P));_.style.left=`${100*E(P)/x}%`,o("city-ticks").append(_)}let A=o("city-seam"),k=P=>{let _=u(P,0,100);A.setAttribute("aria-valuenow",String(Math.round(_))),A.style.setProperty("--divide",`${_}%`),i(_)},T=()=>Number(A.getAttribute("aria-valuenow")),I=0,z=0;A.onpointerdown=P=>{A.setPointerCapture(P.pointerId),I=P.clientX,z=T()},A.onpointermove=P=>{A.hasPointerCapture(P.pointerId)&&k(z+100*(P.clientX-I)/o("city-map").clientWidth)},A.onkeydown=P=>{if(P.key==="ArrowLeft")k(T()-3);else if(P.key==="ArrowRight")k(T()+3);else if(P.key==="Home")k(0);else if(P.key==="End")k(100);else return;P.preventDefault(),P.stopPropagation()}}function Gr(n,i){let{layout:b,active:y}=n;o("city").dataset.layout=b;let w=s("city-night");w.hidden=b==="one"?g[At[y]]===2026:Oa.every(T=>g[At[T]]===2026),f(w,!!n.night);for(let T of["one","side","curtain"])f(s(`city-${T}`),b===T);for(let T of Oa){let I=s(`city-${T}`);I.hidden=b==="one"&&T!==y,f(I,T===y);let z=I.querySelector("span"),P=I.querySelector("strong");z&&(z.textContent=b==="one"?"Год":T==="a"?"Слева":"Справа");let _=T===y?i:At[T];P&&(P.textContent=String(g[_])),p(I,(b==="one"?"Выбрать дату":T==="a"?"Год слева":"Год справа")+" · "+g[_])}F(a("city-year"),i),s("city-prev").disabled=i<=0,s("city-next").disabled=i>=x;let[,A,k]=Pa(g[i]);o("winter-tours").hidden=g[i]!==2026||g[At[y]]!==2026,o("city-era").textContent=A,p(s("city-dates"),`Ключевые даты · ${A}. ${k}`)}function h1(n,i){let{view:b,layout:y,split:w}=n;if(!o("winter-tours").hidden){let j=Xa(b,y),q=m.december[j]?.parent??j;for(let Z of o("winter-tours").querySelectorAll("button"))Z.dataset.winter===q?Z.setAttribute("aria-current","location"):Z.removeAttribute("aria-current")}let A=s("city-north").querySelector("svg");A&&(A.style.transform=`rotate(${-b.heading}deg)`);let k=b.mode==="map",T=b.mode==="fly";f(s("city-plan"),k&&b.tilt===90);for(let j of ja)f(s(`city-${j}`),b.mode===j);o("city-stick").hidden=k;let I=s("city-in"),z=s("city-out"),P=o("city-altitude");if(P.hidden===T&&(P.hidden=!T,I.replaceChildren(M(T?"altitude":"add")),z.replaceChildren(M(T?"altitude":"less")),p(I,T?"Подняться (+ или Page Up)":"Приблизить карту"),p(z,T?"Снизиться (− или Page Down)":"Отдалить карту")),T){let j=`${Math.round(b.distance)} м`;P.textContent!==j&&(P.textContent=j)}I.disabled=T?b.distance>=Va:!k||b.distance<=18,z.disabled=T?b.distance<=Ca:k&&b.distance>=7200;let _=o("city-metre");if(_.hidden=!k,k){let j=i.frame(n).vertical*2*b.distance/Math.max(1,i.canvas.clientHeight),q=10**Math.floor(Math.log10(j*90)),Z=q*([5,2,1].find(G=>G*q<=90*j)??1);_.style.width=`${Z/j}px`,_.textContent=Z>=1e3?`${d(Z/1e3)} км`:`${d(Z)} м`}let $=o("city-seam");$.hidden=y==="one",$.tabIndex=y==="curtain"?0:-1,$.setAttribute("aria-hidden",String(y!=="curtain")),$.setAttribute("aria-valuenow",String(Math.round(w))),$.setAttribute("aria-valuetext",`${Math.round(w)}% слева`),$.style.setProperty("--divide",`${y==="side"?50:w}%`)}var u1=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function d1(n,i,b,y){let w=o("city-pins"),{layout:A,view:k,active:T,split:I}=n;if(w.hidden||k.mode!=="map"||k.tilt<24||k.distance<225){w.replaceChildren();return}let z=b.frame(n),P=b.canvas.clientWidth,_=b.canvas.clientHeight,$=s("city-names").getBoundingClientRect().right,j=P<600?3:6,q=[];for(let[G,it]of b.epochs.entries()){let K=g[it.index],ot=it.positions,et=A==="one"?T:G===0?"a":"b",at=A==="side"?P/2:P*I/100,lt=G===1?at:0,Tt=G===0&&A!=="one"?at:P,wt=pt(n.selected,it.index),ne=u1.map(([Ct,W])=>[m.sites[Ct]?.row,W]);if(wt){let Ct=ne.find(([W])=>W===wt)?.[1]??_n(Q(wt));ne.unshift([wt,Ct.length>27?`${Ct.slice(0,26)}…`:Ct])}for(let[Ct,W]of ne){if(!Ct)continue;let ht=Q(Ct);if(K<ht[1]||K>=ht[2])continue;let gt=Ct*16;if(it.summer&&(K<ot[gt+11]||K>=ot[gt+15]))continue;let Et=(it.summer?.get(ht[0])?.top??i.forms.get(ht[0])?.top??0)*ot[gt+6],Ft=e1(z,ot[gt],ot[gt+1],ot[gt+2]+Et);if(Ft.depth<60)continue;let kt=Ft.x*(A==="side"?P*.5:P)+(A==="side"?lt:0),Bt=Ft.y*_,Nt=W.length*3.9+15;if(!(kt-Nt<lt+10||kt+Nt>Math.min(P-76,Tt-10)||Bt<(kt-Nt<$+10?128:68)||Bt>_-(P<616?157:115))&&!q.some(se=>Math.abs(se.x-kt)<Nt+se.half+15&&Math.abs(se.y-Bt)<69)&&(q.push({id:Ct,selected:Ct===wt,index:it.index,side:et,title:W,x:kt,y:Bt,half:Nt}),q.filter(se=>se.side===et).length>=j/(A==="one"?1:2)))break}}let Z=new Map(Array.from(w.querySelectorAll("button"),G=>[G.dataset.pin,G]));for(let{id:G,selected:it,index:K,side:ot,title:et,x:at,y:lt}of q){let Tt=`${ot}-${G}`,wt=Z.get(Tt)??v("button",et);wt.dataset.pin=Tt,wt.dataset.row=String(G),wt.style.left=`${Math.round(at)}px`,wt.style.top=`${Math.round(lt)}px`,wt.setAttribute("aria-current",String(it)),p(wt,`${et} · ${g[K]}`),wt.onclick=()=>y(G,K,ot),wt.isConnected||w.append(wt),Z.delete(Tt)}for(let G of Z.values())G.remove()}var jo=class{constructor(n,i,b,y){this.gl=n;let w=n.createProgram();Mt(w),this.program=w;try{for(let[A,k]of[[n.VERTEX_SHADER,i],[n.FRAGMENT_SHADER,b]]){let T=n.createShader(A);Mt(T);try{n.shaderSource(T,k),n.compileShader(T),n.attachShader(w,T)}finally{n.deleteShader(T)}}n.linkProgram(w),y?y.push(this):this.verify()}catch(A){throw n.deleteProgram(w),A}}gl;locations=new Map;program;verify(){let{gl:n,program:i}=this;if(n.getProgramParameter(i,n.LINK_STATUS))return;let b=(n.getAttachedShaders(i)??[]).filter(y=>!n.getShaderParameter(y,n.COMPILE_STATUS)).map(y=>n.getShaderInfoLog(y));throw new Error(b.join(`
`)||n.getProgramInfoLog(i)||"Pipeline")}at(n){return this.locations.has(n)||this.locations.set(n,this.gl.getUniformLocation(this.program,n)),this.locations.get(n)??null}use(n,i,b){let y=this.gl;y.useProgram(this.program),y.uniform3fv(this.at("eye"),n.eye),y.uniform3fv(this.at("rightAxis"),n.right),y.uniform3fv(this.at("upAxis"),n.up),y.uniform3fv(this.at("forwardAxis"),n.forward),y.uniform3fv(this.at("pivot"),i),y.uniform1f(this.at("span"),b);let{horizontal:w,vertical:A,near:k,far:T}=n;y.uniform4f(this.at("lens"),w,A,(T+k)/(T-k),-2*T*k/(T-k))}sampler(n,i,b){let y=this.gl;y.activeTexture(y.TEXTURE0+i),y.bindTexture(y.TEXTURE_2D,b),y.uniform1i(this.at(n),i)}};function Vn(n,i=!1){let b=n.createTexture();Mt(b),n.bindTexture(n.TEXTURE_2D,b);for(let y of[n.TEXTURE_WRAP_S,n.TEXTURE_WRAP_T])n.texParameteri(n.TEXTURE_2D,y,n.CLAMP_TO_EDGE);for(let y of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_2D,y,i?n.LINEAR:n.NEAREST);return b}function p1(n,i,b){let y=Vn(n,!0);return n.texImage2D(n.TEXTURE_2D,0,n.R16F,i.grid[0],i.grid[1],0,n.RED,n.FLOAT,b.values),y}function m1(n,i,b){let y=Vn(n),w=i.slice(),A=g[b];for(let k=0;k<i.length;k+=16){let T=i[k+11]<=A&&A<i[k+15];if(w[k+3]=0,T&&A===2026&&k/16<=m.city.count){let I=Q(k/16);w[k+3]=+(I[6]==="site")}w[k+11]=T?Math.cos(i[k+3]):2,w[k+15]=Math.sin(i[k+3]);for(let I=0;I<3;I++)w[k+8+I]=Math.sqrt(i[k+8+I]),w[k+12+I]=Math.sqrt(i[k+12+I])}return n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,1024,i.length/4096,0,n.RGBA,n.FLOAT,w),y}function Hr(n,i){let b=Vn(n,!0);try{return n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),b}catch(y){throw n.deleteTexture(b),y}}var Wa=class{constructor(n,i,b){this.gl=n,this.size=i;let y=n.createFramebuffer();Mt(y),this.buffer=y;try{n.bindFramebuffer(n.FRAMEBUFFER,y),this.attach(n,i,b)}catch(w){throw this.dispose(),w}finally{n.bindFramebuffer(n.FRAMEBUFFER,null)}}attach(n,i,b){this.depth=Vn(n,b),n.texImage2D(n.TEXTURE_2D,0,n.DEPTH_COMPONENT24,i,i,0,n.DEPTH_COMPONENT,n.UNSIGNED_INT,null),n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,this.depth,0),b?(n.texParameteri(n.TEXTURE_2D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.drawBuffers([n.NONE]),n.readBuffer(n.NONE)):(this.color=Vn(n),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,i,i,0,n.RGBA,n.UNSIGNED_BYTE,null),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.color,0)),Mt(n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE)}gl;size;buffer;depth;color;dispose(){this.depth&&this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function Ya(n,i){let b=i?4:5,y=new Uint32Array(n.buffer,n.byteOffset,n.length),w=y.length/b;Mt(w>0&&Number.isInteger(w)&&w%3===0);let A=2**Math.ceil(Math.log2(2*w)),k=new Uint32Array(A),T=new Uint32Array(y.length),I=w<65535?new Uint16Array(w):new Uint32Array(w),z=0;for(let _=0;_<w;_++){let $=_*b,j=0;for(let Z=0;Z<b;Z++)j=Math.imul(j^y[$+Z],2654435761);let q=(j^j>>>16)&A-1;for(;k[q];){let Z=(k[q]-1)*b,G=0;for(;G<b&&T[Z+G]===y[$+G];)G++;if(G===b)break;q=q+1&A-1}if(!k[q]){for(let Z=0;Z<b;Z++)T[z*b+Z]=y[$+Z];k[q]=++z}I[_]=k[q]-1}let P=T.subarray(0,z*b);return{packed:P,indices:I,bytes:P.byteLength+I.byteLength,facades:n.facades}}var uo=class{constructor(n,i,b){this.gl=n;let y=b?16:20,{packed:w,indices:A,bytes:k}=i instanceof Float32Array?Ya(i,!!b):i;this.count=A.length,this.facades=i.facades;let T=n.createVertexArray(),I=n.createBuffer();Mt(T&&I),this.vao=T,this.buffer=I,this.elements=n.createBuffer(),this.bytes=k,this.indexType=A.BYTES_PER_ELEMENT===2?n.UNSIGNED_SHORT:n.UNSIGNED_INT,n.bindVertexArray(T),n.bindBuffer(n.ARRAY_BUFFER,I),n.bufferData(n.ARRAY_BUFFER,w,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,this.elements),n.bufferData(n.ELEMENT_ARRAY_BUFFER,A,n.STATIC_DRAW);for(let z=0;z<3;z++)n.enableVertexAttribArray(z);n.vertexAttribPointer(0,3,n.FLOAT,!1,y,0),n.vertexAttribPointer(1,4,n.UNSIGNED_BYTE,!1,y,12),b?(n.bindBuffer(n.ARRAY_BUFFER,b),n.vertexAttribPointer(2,1,n.FLOAT,!1,4,0),n.vertexAttribDivisor(2,1)):n.vertexAttribPointer(2,1,n.FLOAT,!1,y,16),n.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function Ka(n,i,b,y){let w=[],A=Math.min(n-1,Math.max(0,Math.round(i))),k=T=>Math.max(1,Math.floor(Math.max(b*.43,Math.abs(T-A))/y));for(let T=A;T>0;T-=k(T))w.push(T);w.push(0),w.reverse();for(let T=A+k(A);T<n-1;T+=k(T))w.push(T);return A!==n-1&&w.push(n-1),w}function b1(n,i){let{forward:b,right:y,up:w,vertical:A,horizontal:k,eye:T}=n,z=[b,...[1,-1].flatMap(P=>[b.map((_,$)=>_*k+P*y[$]),b.map((_,$)=>_*A+P*w[$])])].map(([P,_,$])=>({nx:P,ny:_,bias:(P*(i.origin[0]-T[0])+_*(i.origin[1]-T[1])+$*(($>0?300:0)-T[2]))/i.cell}));return(P,_)=>{let $=0,j=i.grid[0]-1;for(let{nx:q,ny:Z,bias:G}of z){let it=-(G+Z*(Z>0?_:P));if(q>0)$=Math.max($,it/q);else if(q<0)j=Math.min(j,it/q);else if(it>0)return}if($<=j)return[$,j]}}var g1=class{constructor(n){this.gl=n,this.vao=n.createVertexArray(),this.buffer=n.createBuffer(),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.buffer),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.UNSIGNED_SHORT,!1,4,0),n.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(n,i,b,y,w,A){let k=this.gl,T=A?15:36,I=Ka(n.grid[0],(b-n.origin[0])/n.cell,w/n.cell,T),z=Ka(n.grid[1],(y-n.origin[1])/n.cell,w/n.cell,T);this.count=(z.length-1)*(I.length*2+2);let P=new Uint16Array(this.count*2),_=0,$=b1(i,n);for(let j=1;j<z.length;j++){let q=$(z[j-1],z[j]);if(!q)continue;let Z=0,G=I.length-1;for(;Z+1<G&&I[Z+1]<q[0];)Z++;for(;G>Z+1&&I[G-1]>q[1];)G--;P[_++]=I[Z],P[_++]=z[j];for(let it=Z;it<=G;it++){let K=I[it];P[_++]=K,P[_++]=z[j],P[_++]=K,P[_++]=z[j-1]}P[_++]=I[G],P[_++]=z[j-1]}k.bindBuffer(k.ARRAY_BUFFER,this.buffer),this.count=_/2,k.bufferData(k.ARRAY_BUFFER,P.subarray(0,_),k.DYNAMIC_DRAW)}draw(){let n=this.gl;n.bindVertexArray(this.vao),n.drawArrays(n.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Xr(n,i,b,y,w){let A=i-n.eye[0],k=b-n.eye[1],T=y-n.eye[2],{right:I,up:z,forward:P,horizontal:_,vertical:$}=n,j=A*P[0]+k*P[1]+T*P[2];return j+w<n.near||Math.abs(A*I[0]+k*I[1])>j*_+w*(1+_)||Math.abs(A*z[0]+k*z[1]+T*z[2])>j*$+w*(1+$)?1/0:Math.max(j,.1)}var y1=1024*1024,Bn=56*y1,v1=3,x1=18,w1=class{constructor(n,i,b,y){this.world=i,this.redraw=b,this.notice=y,this.gl=n,this.instances=n.createBuffer();for(let{key:w,form:A,coarse:k}of i.groups)this.base.set(w,new uo(n,A.data,this.instances)),k&&this.overview.set(w,new uo(n,k.data,this.instances));for(let[w,A]of i.tiles){let k=`city3d-tile-${w}.bin`;this.streets.push({rows:A,batch:new uo(n,hi(i.forms,A)),name:k})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];facades=new Map;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(n,i){this.wanted.set(n,Math.max(i,this.wanted.get(n)??0));let b=this.detailed.get(n);return b&&(this.detailed.delete(n),this.detailed.set(n,b)),b}beginFrame(){if(this.staged.size){let n=new Set(this.ranked());for(let[i,b]of this.staged){if(!n.has(i))continue;for(let[w,A]of this.detailed){if(this.used+b.bytes<=Bn)break;n.has(w)||(this.used-=A.bytes,A.dispose(),this.detailed.delete(w))}Mt(this.used+b.bytes<=Bn);let y=new uo(this.gl,b,i.startsWith("mesh-")?this.instances:void 0);this.detailed.set(i,y),this.used+=y.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let n=Bn,i=[];for(let[b]of Array.from(this.wanted).sort((y,w)=>w[1]-y[1])){let y=this.costs.get(b)??0;if(!(y>n)&&(n-=y,i.push(b),i.length===x1))break}return i}schedule(n){let i=this.ranked();this.priorities=new Set(i);for(let[y,w]of this.running)this.priorities.has(y)||w.abort();let b=i.some(y=>this.blocked.has(y));this.failed!==b&&(this.failed=b,this.notice(b)),this.queue=i.filter(y=>!this.detailed.has(y)&&!this.blocked.has(y)&&!this.running.has(y)),n?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<v1&&this.queue.length;){let n=this.queue.shift();if(!n)break;let i=new AbortController;this.running.set(n,i);let b=i.signal;this.world.detail(n,b).then(y=>{if(b.aborted||!this.priorities.has(n))return;Mt(y.byteLength<=Bn);let w=Ya(y,n.startsWith("mesh-"));Mt(w.bytes<=Bn),this.costs.set(n,w.bytes),this.staged.set(n,w)}).catch(()=>{b.aborted||this.blocked.add(n)}).finally(()=>{this.running.delete(n),(!b.aborted||this.priorities.has(n))&&this.redraw(),this.drain()})}}list(n,i,b,y,w=!1){let{positions:A}=n,k=g[n.index],T=new Float32Array(n.park?.count??this.world.meta.count),I=0,z=[],P=b/(i.vertical*2),_=w&&i.eye[2]<110,$=(j,q)=>{let Z=j*16;if(k<A[Z+11]||k>=A[Z+15])return 1/0;let G=A[Z],it=A[Z+1],K=A[Z+2];if(y){let ot=1.42*y.span+q+90;return Math.abs(G-y.pivot[0])<ot&&Math.abs(it-y.pivot[1])<ot?y.span:1/0}return Xr(i,G,it,K,q)};for(let j of this.streets){let q=1/0;for(let K of j.rows){let ot=this.world.forms.get(Q(K)[0]);q=Math.min(q,$(K,ot?.radius??100))}if(!Number.isFinite(q)||_&&q>1400)continue;let G=(!y&&q<P*(w?.36:1.1)?this.ask(j.name,P*15/q):void 0)||j.batch,it=0;if((k>=2020||n.summer)&&G.facades)for(let{id:K,start:ot,end:et}of G.facades){let at=Q(K)[0],lt=n.summer?.get(at);if(!(lt||k>=2020&&(K===to||K===ho))||!Number.isFinite($(K,lt?.radius??(K===to?42:17))))continue;ot>it&&z.push({batch:G,start:it,length:ot-it});let Tt=K===ho&&!!n.december,wt=lt?at:Tt?"sobinova-winter":K;if(!this.facades.has(wt)){let ne=lt?hi(n.summer,[K]):K===to?ga(K):ma(K,Tt);this.facades.set(wt,new uo(this.gl,ne))}z.push({batch:this.facades.get(wt)}),it=et}it<G.count&&z.push({batch:G,start:it,length:G.count-it})}for(let j of n.park?.groups??this.world.groups){let{key:q,form:Z,plant:G}=j;if(n.forest&&Se.has(q))continue;let it=n.december&&_l(q);it&&!this.bare.has(q)&&this.bare.set(q,[!1,!0].map(W=>new uo(this.gl,ql(n.december,Z.top,W),this.instances)));let K=n.summer?.get(q);K&&!this.facades.has(q)&&this.facades.set(q,new uo(this.gl,K.data,this.instances));let ot=K?this.facades.get(q):it?this.bare.get(q)[0]:this.base.get(q),et=K?void 0:it?this.bare.get(q)[1]:this.overview.get(q);if(!ot)continue;let at=[],lt=[],Tt,wt=I,ne=`mesh-${q}.bin`,Ct=Object.hasOwn(m.sites,q);for(let W of j.rows){let ht=W*16,gt=(K??Z).radius*Math.max(A[ht+4],A[ht+5],A[ht+6]),Et=$(W,gt);if(!Number.isFinite(Et)||_&&!Ct&&Et>(G?780:1150))continue;let Ft=P*gt/Et;if(!(Ft<(w?G?2.4:1.7:.7))){if(!y&&!it&&!K?.complete&&(Ct?Ft>45:G?Et<29&&at.length<4:Ft>90&&Et<105)&&(Tt=this.ask(ne,Ct?Ft*3:G?30/Et:Ft*.14),Tt&&!w)){at.push(W);continue}et&&Ft>(it?52:G?18:Ct?12:9)*(w?2:1)?lt.push(W):T[I++]=W}}if(I>wt&&z.push({batch:et??ot,first:wt,count:I-wt}),lt.length&&(z.push({batch:ot,first:I,count:lt.length}),T.set(lt,I),I+=lt.length),at.length&&Tt&&(z.push({batch:Tt,first:I,count:at.length}),T.set(at,I),I+=at.length),K?.addition&&I>wt){let W=q+"/1911";this.facades.has(W)||this.facades.set(W,new uo(this.gl,K.addition.data,this.instances)),z.push({batch:this.facades.get(W),first:wt,count:I-wt})}}return{objects:z,ids:T.subarray(0,I)}}draw({objects:n,ids:i}){let b=this.gl;b.bindBuffer(b.ARRAY_BUFFER,this.instances),b.bufferData(b.ARRAY_BUFFER,i,b.STREAM_DRAW);for(let{batch:y,first:w,count:A,start:k=0,length:T=y.count}of n)if(b.bindVertexArray(y.vao),A)b.vertexAttribPointer(2,1,b.FLOAT,!1,4,w*4),b.drawElementsInstanced(b.TRIANGLES,y.count,y.indexType,0,A);else{let I=y.indexType===b.UNSIGNED_SHORT?2:4;b.drawElements(b.TRIANGLES,T,y.indexType,k*I)}b.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let n of this.running.values())n.abort();for(let n of this.streets)n.batch.dispose();for(let n of this.facades.values())n.dispose();for(let n of this.base.values())n.dispose();for(let n of this.overview.values())n.dispose();for(let n of this.bare.values())for(let i of n)i.dispose();for(let n of this.detailed.values())n.dispose();this.gl.deleteBuffer(this.instances)}},ke=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Le=`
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
`;function M1(n){return n.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var Nn=`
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
`,Wr=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,Za=Wr+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,Ja=`${ke+Le}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,T1=`${ke+Le+Nn}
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
`,Qa=`${ke+Le}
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
`,tc=`${ke+Le+Nn+Za+Xs}
#ifdef HISTORICAL_FINISH
${Ti+No+Bc+fl}
uniform vec3 pavingRGB;
uniform bool sobornaya;
${Q0}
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
`,ec=`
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
`,k1=`${ke+Le+ec}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,oc=`${ke}void main(){}`,nc=`${ke+Le+ec}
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
  if(int(row)==${to}&&(int(paint.w)&64)!=0) landmark=-1;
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
`,rc=`${ke+Le+Nn+Za+Xs+Bl+Ul}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${Ti+No}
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
    if(number==${ho})rgb=parishFinish(rgb,local,n,v,kind);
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
}`;function pi(n,i,b,y){let w=i==="one"?n:Math.round(n*(i==="side"?.5:b/100)),A=y===0?0:w,k=y===0?w:n;return i==="side"?{left:A,width:k-A,start:A,end:k}:{left:0,width:n,start:A,end:k}}function A1(n){let i=[];function b(w){let A=(k,T)=>new jo(n,k,w?M1(T):T,i);return{sky:A(Ja,T1),objects:A(nc,rc),land:A(Qa,tc)}}let y=()=>{for(let w of i)n.deleteProgram(w.program)};try{let w=b(!1),A=b(!0),k=new jo(n,k1,oc,i);return n.flush(),{still:w,movement:A,depths:k,verify:()=>i.forEach(T=>T.verify()),dispose:y}}catch(w){throw y(),w}}let sc=[-512,-768,1408,1536];function E1(n,i,b){let[y,w,A,k]=sc,T=v("canvas"),I=1.25;T.width=A*I,T.height=k*I;let z=T.getContext("2d");Mt(z),z.setTransform(I,0,0,I,-y*I,-w*I),z.lineJoin=z.lineCap="round";function P(j){z.beginPath();for(let[q,Z]of j)z.lineTo(q,Z)}let _=j=>"rgb("+i.surfaces[j].join(",")+")";for(let j of b)for(let[q,Z]of i.gardens[j].plots)P(Z),z.fillStyle=_(q),z.fill();for(let j of b)for(let[q,Z,G]of i.gardens[j].ways)P(G),z.lineWidth=Z,z.strokeStyle=_(q),z.stroke();let $=Hr(n,T);return T.width=T.height=1,$}var R1=class{constructor(n,i,b,y,w,A){this.canvas=n,this.world=b,this.gl=i,this.base=y,this.sample=new Wa(i,1,!1),this.terrain=new g1(i),this.houses=new w1(i,b,w,A),i.disable(i.DITHER),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),this.check()}canvas;world;base;finishes;streetPrograms;trees;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;checkID=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.checkID!==null&&(cancelAnimationFrame(this.checkID),this.checkID=null),this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}checkAfterStop(n){let{gl:i,fence:b,submitted:y}=this;if(!b)return this.check();let w=()=>{if(!(this.fence!==b||this.checkID===null)){this.checkID=null;try{let A=i.clientWaitSync(b,0,0);if(A===i.TIMEOUT_EXPIRED&&performance.now()-y<15e3){this.checkID=requestAnimationFrame(w);return}if(A!==i.ALREADY_SIGNALED&&A!==i.CONDITION_SATISFIED)throw new Error("WebGL fence");this.check()}catch{n()}}};this.checkID=requestAnimationFrame(w)}async prepare(n,i,b){let y=!this.finishes&&n.some(T=>g[T]<2026),w=y&&matchMedia("(pointer: coarse)").matches,A=new Map,k;try{y&&(k=Ac(this.gl,jo,{objectVertex:nc,objectFragment:rc,landVertex:Qa,landFragment:tc},this.world.plan.palette,w));let T=b?.compact===w?b.pixels:void 0,[I,z]=await Promise.all([this.world.prepare(n,this.epochs,i),y?T??mc(w,i):void 0]),P=new Set(I.flatMap(j=>j.covers)),_=Array.from(P).filter(j=>!this.covers.has(j)||!this.crops.has(j)&&I.some(q=>g[q.index]<2026&&q.covers.includes(j))),$=await Promise.all(_.map(j=>C(`city3d-cover-${j}.webp`,i)));for(let[j,q]of _.entries()){i.throwIfAborted();let Z=await createImageBitmap(new Blob([$[j]],{type:"image/webp"})).catch(()=>{let G=`city3d-cover-${q}.webp`;throw new jt("WEBP_DECODE","image",{asset:G,expectedVersion:m.assets[G].slice(0,16),bytes:$[j].byteLength})});A.set(q,Z),Mt(Z.width===this.world.meta.paint[0]&&Z.height===this.world.meta.paint[1])}return i.throwIfAborted(),k&&(this.finishes=k.finish(z),k=void 0),this.stage(I,A,w),I}finally{k?.dispose();for(let T of A.values())T.close()}}stage(n,i,b){let y=this.gl;try{this.finishes&&!this.streetPrograms&&(this.streetPrograms=$c(y,jo,b,{header:ke,lens:Le,skyVertex:Ja,shadowLight:Wr,depthFragment:oc})),this.finishes&&!this.trees&&(this.trees=new ps(y,jo,b,{header:ke,lens:Le,air:Nn,shadowLight:Wr}));for(let[w,A]of i)this.covers.has(w)||this.covers.set(w,Hr(y,A)),n.some(k=>g[k.index]<2026&&k.covers.includes(w))&&this.crops.set(w,el(A,this.world.meta,js));for(let w of n){if(this.lands.has(w.surface)||this.lands.set(w.surface,p1(y,this.world.meta,w.surface)),this.gardens.has(w.gardenKey)||this.gardens.set(w.gardenKey,E1(y,w.park?.plan??this.world.plan,w.plots)),this.layers.has(w))continue;let A={centre:[0,0,0],span:0};this.layers.set(w,A),w.december&&(A.december=new Hs(y,w.december,{Pipeline:jo,header:ke,lens:Le,air:Nn,paint:Hr,winterModels:Ha})),g[w.index]<2026&&(A.street=Sl(y,this.streetPrograms,this.world,w,g[w.index],Q)),A.poses=m1(y,w.positions,w.index),A.shadows=new Wa(y,1536,!0)}this.check()}catch(w){throw this.release(this.epochs),w}this.epochs=n,this.lastFrame=void 0,this.lists.clear(),this.release(n)}release(n){n.some(i=>g[i.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[i,b]of this.layers)n.includes(i)||(b.december?.dispose(),b.poses&&this.gl.deleteTexture(b.poses),b.grass?.dispose(),b.street?.dispose(),b.shadows?.dispose(),this.layers.delete(i));for(let[i,b]of this.lands)n.some(y=>y.surface===i)||(this.gl.deleteTexture(b),this.lands.delete(i));for(let[i,b]of this.gardens)n.some(y=>y.gardenKey===i)||(this.gl.deleteTexture(b),this.gardens.delete(i));for(let i of this.crops.keys())n.some(b=>g[b.index]<2026&&b.covers.includes(i))||this.crops.delete(i);for(let[i,b]of this.covers)n.some(y=>y.covers.includes(i))||(this.gl.deleteTexture(b),this.covers.delete(i))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let n=this.gl,i=performance.now()-this.submitted;return n.clientWaitSync(this.fence,0,0)===n.TIMEOUT_EXPIRED?(i>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&i<33&&++this.fastFrames>=16&&(this.slow=!1),n.deleteSync(this.fence),this.fence=null,!1)}shadow(n,i,b,y,w){let A=this.gl,k=oe(y)?142:y.mode==="fly"?u(y.distance*3,142,3200):u(y.distance*.78,72,3200),T=oe(y)?52:y.mode==="fly"?k/3:0,I=b.forward[0]*T,z=b.forward[1]*T,P=[y.x+I,y.y+z,17];i.span>0&&(Math.abs(k-i.span)<k*.16&&Math.hypot(i.centre[0]-P[0],i.centre[1]-P[1])<k*.15||w)||(i.centre=P,i.span=k,A.bindFramebuffer(A.FRAMEBUFFER,i.shadows.buffer),A.disable(A.SCISSOR_TEST),A.viewport(0,0,i.shadows.size,i.shadows.size),A.clear(A.DEPTH_BUFFER_BIT),this.base.depths.use(b,P,k),this.base.depths.sampler("poses",0,i.poses),this.houses.draw(this.houses.list(n,b,i.shadows.size,{span:k,pivot:P})),n.forest&&this.trees.draw(n.forest,b,i,Xr,{shadow:!0}),i.street?.draw(b,i,!0))}render(n,i,b,y,w=!1,A){let k=this.gl,T=this.layers.get(n),I=this.lands.get(n.surface),z=this.covers.get(n.covers[0]),P=this.covers.get(n.covers[1]);Mt(T&&I&&z&&P);let{centre:_,span:$}=T,j=w?this.base.movement:this.base.still,{sky:q}=j,Z=!y&&g[n.index]<2026,{land:G,objects:it}=Z?this.finishes:j,K=et=>{et.use(i,_,$),k.uniform1i(et.at("december"),+!!T.december),et.sampler("lamps",5,T.december?.map??z),et.sampler("streets",6,T.december?.roads??z),T.december&&et!==q&&(k.uniform4fv(et.at("cinemaAxis"),T.december.cinemaAxis),k.uniform4fv(et.at("merchantAxis"),T.december.merchantAxis),k.uniform4fv(et.at("walkExtents"),T.december.walkExtents),k.uniform4fv(et.at("musicAxis"),T.december.musicAxis),k.uniform4fv(et.at("laneAxis"),T.december.laneAxis),k.uniform2fv(et.at("laneExtent"),T.december.laneExtent),k.uniform2fv(et.at("globes[0]"),T.december.globes),k.uniform2fv(et.at("musicExtent"),T.december.musicExtent))};K(G),Z&&(T.street.prepare(i,b.night),this.finishes.bind(G,w),T.street.bind(G,!0),k.uniform3fv(G.at("pavingRGB"),this.world.plan.surfaces.paving.map(et=>et/255))),G.sampler("elevation",0,I),G.sampler("firstCover",1,z),G.sampler("secondCover",2,P),G.sampler("shade",3,T.shadows.depth),G.sampler("gardenCover",4,this.gardens.get(n.gardenKey)),k.uniform4fv(G.at("gardenBounds"),sc),k.uniform1i(G.at("picking"),Number(y)),k.uniform3f(G.at("grid"),...this.world.meta.origin,this.world.meta.cell),k.uniform1f(G.at("blend"),n.blend),this.terrain.draw(),K(it),Z&&(this.finishes.bind(it,w),T.street.bind(it)),it.sampler("poses",0,T.poses),it.sampler("shade",3,T.shadows.depth),k.uniform1i(it.at("picking"),Number(y)),k.uniform1i(it.at("selected"),pt(b.selected,n.index)??0),!y&&!this.lists.has(n)&&this.lists.set(n,this.houses.list(n,i,this.canvas.height,void 0,w));let ot=this.lists.get(n);if(Mt(ot),this.houses.draw(ot),n.forest){let et=this.trees.draw(n.forest,i,T,Xr,{picking:y,pixel:A,moving:w,selected:pt(b.selected,n.index)??0});!y&&et&&!this.slow&&(this.windy=!0)}if(!y){let et=g[n.index];if(et<2026){T.street.draw(i,T);let[at,lt,Tt]=i.eye,[wt,ne,Ct,W]=js;if(at>wt-42&&at<wt+Ct+42&&lt>ne-42&&lt<ne+W+42&&Tt-n.surface.level(at,lt)<52){if(!T.grass){T.street.square&&k.flush();let ht=ol(this.world,n,et,Q,this.crops,js,T.street.habitat),gt=rl(jo,k,ke,Le,Wr+No);try{T.grass=new qs(k,gt,Hr,ht,this.world.meta,n.surface)}catch(Et){throw k.deleteProgram(gt.program),Et}}T.grass.draw(i,T)&&(this.windy=!0)}}K(Z&&b.night?this.streetPrograms.sky:q),k.bindVertexArray(null),k.drawArrays(k.TRIANGLES,0,3),T.street?.glow(i,T)}T.december?.draw(i,y,Xr,w)}surface(){let n=this.epochs[0].surface,i=this.epochs[1]?.surface;return i&&i!==n?{...n,level:(b,y)=>Math.max(n.level(b,y),i.level(b,y))}:n}frame(n){let i=this.canvas,b=i.clientWidth/Math.max(i.clientHeight,1)/(n.layout==="side"?2:1);return $r(n.view,this.surface(),b)}draw(n,i=!1,b){this.checkID!==null&&this.check(),clearTimeout(this.windTimer),this.windy=!1;let{canvas:y,gl:w}=this,A=y.clientWidth,k=y.clientHeight;if(!A||!k||!this.epochs.length)return;let T=Math.min(window.devicePixelRatio,2,Math.sqrt((i?this.slow?154e3:295e3:235e4)/(A*k))),I=Math.max(2,Math.round(A*T)),z=Math.max(2,Math.round(k*T));(y.width!==I||y.height!==z)&&(y.width=I,y.height=z),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let P=this.frame(n),{view:_}=n;this.terrain.arrange(this.world.meta,P,_.x,_.y,oe(_)?0:_.distance,i);for(let[$,j]of this.epochs.entries()){let q=pi(I,n.layout,n.split,$);if(q.start===q.end)continue;let Z=this.layers.get(j);Mt(Z),this.shadow(j,Z,P,_,i),w.bindFramebuffer(w.FRAMEBUFFER,null),w.enable(w.SCISSOR_TEST),w.scissor(q.start,0,q.end-q.start,z),w.viewport(q.left,0,q.width,z),w.clear(w.DEPTH_BUFFER_BIT),this.render(j,P,n,!1,i)}w.disable(w.SCISSOR_TEST),!i&&!b&&this.check(),this.lastFrame={frame:P,moving:i,display:{...n,view:{...n.view}}},this.houses.schedule(i),this.fence&&w.deleteSync(this.fence),this.submitted=performance.now(),this.fence=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0),w.flush(),b&&this.checkAfterStop(b),this.windy&&!i&&this.epochs.every($=>g[$.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Ve,80))}pick(n,i){if(!this.lastFrame)return;let{display:b,frame:y}=this.lastFrame,{canvas:w,gl:A}=this,k=u(Math.floor(n*w.width),0,w.width-1),T=u(Math.floor((1-i)*w.height),0,w.height-1),I=k<pi(w.width,b.layout,b.split,0).end?0:1,z=pi(w.width,b.layout,b.split,I);A.bindFramebuffer(A.FRAMEBUFFER,this.sample.buffer),A.viewport(z.left-k,-T,z.width,w.height),A.clear(A.COLOR_BUFFER_BIT|A.DEPTH_BUFFER_BIT);let P=this.epochs[I];this.render(P,y,b,!0,!1,[k,T]);let _=new Uint8Array(4);A.readPixels(0,0,1,1,A.RGBA,A.UNSIGNED_BYTE,_),A.bindFramebuffer(A.FRAMEBUFFER,null),this.check();let $=_[0]+_[1]*256+_[2]*65536,j=b.layout==="one"?b.active:I===0?"a":"b";return{row:P.park?.publicId($)??$,index:P.index,side:j}}dispose(){this.checkID!==null&&cancelAnimationFrame(this.checkID),this.checkID=null,this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]),this.base.dispose(),this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},We=24,ic=(n,i)=>Math.floor(n/We)+1024*Math.floor(i/We),ce=.34,ac=9;function Yr(n,i,b,y,w=ce){let A=b-n,k=y-i,T=Math.min(1,Math.max(0,-(n*A+i*k)/Math.max(1e-6,A*A+k*k))),I=n+T*A,z=i+T*k;return I*I+z*z<w*w}function S1(n,i,b,y,w,A){if(n.addition?.walls.some(q=>de(q,y+i[b],w+i[b+1],!0)>-ce))return!0;if(n.walls){let q=y+i[b],Z=w+i[b+1];return n.walls.some(G=>de(G,q,Z,!0)>-ce)}let k=Math.cos(i[b+3]),T=Math.sin(i[b+3]),I=y*k+w*T,z=w*k-y*T,P=i[b+4],_=i[b+5],$=i[b+6],j=n.data;for(let q=0;q<j.length;q+=12){let Z=j[q]*P-I,G=j[q+4]*P-I,it=j[q+8]*P-I;if(Math.max(Z,G,it)<-ce||Math.min(Z,G,it)>ce)continue;let K=j[q+1]*_-z,ot=j[q+5]*_-z,et=j[q+9]*_-z;if(Math.max(K,ot,et)<-ce||Math.min(K,ot,et)>ce||Math.max(j[q+2],j[q+6],j[q+10])*$+I*i[b+7]<A+.22)continue;let at=Z*ot-G*K,lt=G*et-it*ot,Tt=it*K-Z*et;if(at>0&&lt>0&&Tt>0||at<0&&lt<0&&Tt<0||Yr(Z,K,G,ot)||Yr(G,ot,it,et)||Yr(it,et,Z,K))return!0}return!1}var cc=class{constructor(n,i,b,y=!1){this.world=n,this.epoch=i;for(let k of i.december?.barriers??b??[]){let[T,I,z,P,_]=k,$=ce+_;for(let j=Math.floor((Math.min(I,P)-$)/We);j<=Math.floor((Math.max(I,P)+$)/We);j++)for(let q=Math.floor((Math.min(T,z)-$)/We);q<=Math.floor((Math.max(T,z)+$)/We);q++){let Z=1024*j+q;this.fences.has(Z)||this.fences.set(Z,[]),this.fences.get(Z).push(k)}}let w=i.positions,A=g[i.index];for(let k=1;k<=(i.park?.count??n.meta.count);k++){let T=k*16;if(A<w[T+11]||A>=w[T+15])continue;let I=Q(i.park?.publicId(k)??k);if(I[6]==="navigation"||I[0]==="reed"||(y?Se.has(I[0]):i.forest?.omitted.has(k))||I[0]==="volga-stone"&&i.summer?.has(I[0]))continue;let z=i.summer?.get(I[0])??n.forms.get(I[0]);if(!z)continue;let P=this.tree(I)?Math.max(ac,ce+.23*w[T+4]):z.radius*Math.max(w[T+4],w[T+5])+ce,_=w[T],$=w[T+1];for(let j=Math.floor(($-P)/We);j<=Math.floor(($+P)/We);j++)for(let q=Math.floor((_-P)/We);q<=Math.floor((_+P)/We);q++){let Z=1024*j+q,G=this.occupants.get(Z)??[];G.push(k),this.occupants.set(Z,G)}}}world;epoch;occupants=new Map;fences=new Map;tree(n){if(["garden-lime","orchard-apple","garden-spruce"].includes(n[0]))return!0;let i=n[6];return i==="tree"||i==="garden"||i==="grove"||i==="avenue"}free(n,i,b,y="highest"){let w=this.epoch.surface,A=w.level(n,i),k=this.epoch.summer?.has("volga-stone")?Bi(n,i,A,ce,1.86,y):"ground",T=k==="deck"?Dt.top:A;if(T<=.18||k==="wall"||w.source&&T<.6&&!P1(w,n,i))return!1;for(let[z,P,_,$,j]of this.fences.get(ic(n,i))??[])if(Yr(z-n,P-i,_-n,$-i,ce+j))return!1;let I=this.epoch.positions;for(let z of this.occupants.get(ic(n,i))??[]){let P=z*16,_=Q(this.epoch.park?.publicId(z)??z),$=n-I[P],j=i-I[P+1];if(this.tree(_)){if($*$+j*j<Math.max(b,ce+.23*I[P+4])**2)return!1;continue}let q=this.epoch.summer?.get(_[0])??this.world.forms.get(_[0]);if(q&&S1(q,I,P,$,j,T-I[P+2]))return!1}return!0}};function P1(n,i,b){for(let y=0;y<12;y++){let w=y*Math.PI/6,A=ce/Math.cos(Math.PI/12);if(n.level(i+Math.cos(w)*A,b+Math.sin(w)*A)<=.045)return!1}return!0}var F1=class{constructor(n,i,b){this.epochs=i,this.obstacles=Array.from(new Set(i),y=>new cc(n,y,b.get(y)?.street?.barriers))}epochs;obstacles;walkable(n,i,b=0,y="highest"){return this.obstacles.every(w=>w.free(n,i,b,y))}tier(n,i,b="highest"){for(let y of this.epochs)if(y.summer?.has("volga-stone"))return Bi(n,i,y.surface.level(n,i),ce,1.86,b);return"ground"}floor(n,i,b,y){return y==="deck"&&n.summer?.has("volga-stone")?Dt.top:n.surface.level(i,b)}arrive(n){if(n.tier=void 0,this.walkable(n.x,n.y))return n.tier=this.tier(n.x,n.y),n.tilt=-6,!0;let i=u(n.distance*.4,18,78);for(let b of[Math.min(ac,i*.12),0])for(let y of[1,.68,1.35,.4]){let w=i*y;for(let A of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let k={...n,heading:n.heading+A};if(qo(k,0,-w),!this.walkable(k.x,k.y,b))continue;let T={...k},I=0;for(;I<w*.54&&(qo(T,0,1.5),!!this.walkable(T.x,T.y,b));)I+=1.5;if(!(I<w*.54))return Object.assign(n,k,{tilt:w>45?-15:-10,tier:this.tier(k.x,k.y)}),!0}}return this.find(n)?(n.tilt=-4,!0):!1}find(n){if(this.walkable(n.x,n.y,0,n.tier))return n.tier=this.tier(n.x,n.y,n.tier),!0;for(let i=1;i<=180;i+=i<22?1:3){let b=Math.min(96,Math.ceil(i*5));for(let y=0;y<b;y++){let w={...n},A=y*Math.PI*2/b;if(qo(w,i*Math.sin(A),-i*Math.cos(A)),this.walkable(w.x,w.y))return n.x=w.x,n.y=w.y,n.tier=this.tier(n.x,n.y),!0}}return!1}move(n,i,b){let y={...n};qo(y,i,b);let w=Math.ceil(Math.hypot(i,b)/.22);if(!w)return;let A=(y.x-n.x)/w,k=(y.y-n.y)/w;n.tier??=this.tier(n.x,n.y);let T=(I,z)=>{let P=this.tier(I,z,n.tier);return P==="wall"||!this.walkable(I,z,0,n.tier)||this.epochs.some(_=>Math.abs(this.floor(_,n.x,n.y,n.tier)-this.floor(_,I,z,P))>.25)?!1:(n.x=I,n.y=z,n.tier=P,!0)};for(let I=0;I<w&&!(!T(n.x+A,n.y+k)&&!(A&&T(n.x+A,n.y))&&(!k||!T(n.x,n.y+k)));I++);}},ge=o("city"),Vt=o("city-map"),lc=["one","side","curtain"],ye,It,qe,dt={view:{...Dn},layout:"one",split:50,selected:0,active:"b"},mi,je,po=0,Kr=0,fc=0,Un=0,bi=0,hc=0,Zr=!1,On=!1,$n=!1,Jr=!1,Yt=!1,Gn,Hn=0;function Ae(n="",i,b=!1,y=!1){clearTimeout(hc);let w=o("city-status");w.hidden=!n,w.toggleAttribute("data-blocking",b),o("city-message").textContent=n;let A=s("city-retry");o("city-check").hidden=!i,A.textContent=y?"Обновить страницу":"Повторить",A.hidden=!i,A.onclick=i??null}function Xn(){Jr?Ae("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{Jr=!1,It?.retry(),Ae()}):Ae()}function hn(n){je||!Yt||(Ae(n),hc=window.setTimeout(Xn,2900))}function I1(n){Jr=n,!je&&Yt&&Xn()}function Wn(){Zr=!1,clearTimeout(fc);let n=s("city-play");n.replaceChildren(M("play")),p(n,"Запустить смену лет")}function Qr(){po=At[Pt],Gr(dt,po),document.querySelector("dialog[open]")||Lo()}function uc(n){n.set("mode","3d"),n.set("camera",Or(dt.view));let{view:i}=dt;oe(i)&&qe?.tier(i.x,i.y)==="deck"?n.set("level",i.tier==="ground"?"lower":"upper"):n.delete("level"),dt.selected&&n.set("selected",String(dt.selected)),dt.layout!=="one"?n.set("view",dt.layout):n.delete("view"),dt.layout==="curtain"&&n.set("split",String(Math.round(dt.split*10)/10)),o("city-pins").hidden&&n.set("labels","0"),dt.night&&!s("city-night").hidden&&n.set("night","1")}function ts(){clearTimeout(Kr),Kr=0,je&&(je.abort(),je=void 0,ge.setAttribute("aria-busy","false"),Xn())}function Ce(){Wn(),Yt&&(ts(),Gn(),Gr(dt,At[Pt]),po=At[Pt])}function gi(){Yt=!1,mi?.abort(),mi=void 0,ts(),Wn(),Gn(),cancelAnimationFrame(Un),Un=0,clearTimeout(bi),On=!1,$n=!1,qe=void 0,It?.dispose(),It=void 0,Vt.width=Vt.height=1;for(let n of["dates","renderer","view","selected"])delete Vt.dataset[n];o("city-pins").replaceChildren(),Jr=!1,Ae()}function yi(n){for(let i of ge.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))i.inert=!n}function Yn(n){let i=typeof n=="string"?new jt("RENDER","gpu",{},n):n,b=i.code==="HTTP_410",y=new URLSearchParams;uc(y),gi(),yi(!1),ge.setAttribute("aria-busy","false"),Ae(e.fail(i),b?()=>location.reload():()=>{ns(y)},!0,b)}function z1(){ge.hidden||(Hn++,gi(),r(),ge.hidden=!0,delete h.dataset.city)}function _1(){Ce()}function Ve(){!Yt||Un||document.hidden||(Un=requestAnimationFrame(()=>{if(Un=0,It?.busy())return Ve();pc()}))}function dc(){Yn("Браузер прервал отрисовку карты. Повторите попытку.")}function pc(){if(!(!Yt||!It||!ye||document.hidden))try{let n=!On&&It.lastFrame&&oe(dt.view)&&It.epochs.some(y=>It.layers.get(y)?.street?.square),i=$n&&n,b=n&&!i&&It.lastFrame.moving;$n=!1,It.draw(dt,On||i,b?dc:void 0),i&&Ve(),h1(dt,It),d1(dt,ye,It,yc),Vt.dataset.renderer="WebGL2",Vt.dataset.dates||e.ready(g[At[Pt]]),Vt.dataset.gardens=It.epochs.map(y=>y.gardens.join(" ")).join(","),Vt.dataset.dates=It.epochs.map(y=>g[y.index]).join(","),Vt.dataset.view=Or(dt.view),Vt.dataset.selected=String(dt.selected)}catch{dc()}}function es(){Yt&&($n=oe(dt.view),$n||(qe=void 0),On=!0,Ve(),clearTimeout(bi),bi=window.setTimeout(()=>{On=!1,Ve(),document.querySelector("dialog[open]")||Lo()},145))}function vi(n,i=!1){return!ye||!It?!1:(qe=new F1(ye,It.epochs,It.layers),(i?qe.arrive(dt.view):qe.find(dt.view))?(dt.view.mode=n,qn(dt.view,ye.meta),!0):(qe=void 0,!1))}function D1(n){if(!Yt)return;let i=dt.view;if(je||Xn(),n==="map"||i.mode===n)Gn(),Cn(i);else if(n==="fly")i.distance=oe(i)?60:u(i.distance*.18,60,300),i.tilt=u(i.tilt,24,55),i.mode=n,hn("Меняйте высоту стрелками справа или клавишами + и −.");else if(oe(i))i.mode=n;else if(vi(n,!0))hn("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{hn("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}Vt.focus({preventScroll:!0}),es()}function L1(n){if(!n||!ye||!It)return;let i=It.epochs[dt.layout==="one"||Pt==="a"?0:1];n=pt(n,i.index)??n;let b=n*16,w=((i.summer?.get(Q(n)[0])??ye.forms.get(Q(n)[0]))?.radius??25)*Math.max(...i.positions.subarray(b+4,b+7)),A=Vt.clientWidth/Math.max(1,Vt.clientHeight)/(dt.layout==="side"?2:1);dt.view=qn({x:i.positions[b],y:i.positions[b+1],distance:u(w*3.25/Math.min(1,Math.max(.5,A)),55,1200),heading:-30,tilt:39,mode:"map"},ye.meta),qe=void 0}function os(n={}){return{dates:{...At},layout:dt.layout,active:Pt,selected:dt.selected,...n}}function Kn(n){return os({dates:{...At,[Pt]:n}})}function q1(){if(Zr){if(At[Pt]===x)return Wn();fc=window.setTimeout(()=>{mo(Kn(At[Pt]+1))},725)}}function mc(n,i){return kc(n?128:256,i)}function bc({layout:n,dates:i,active:b}){return n==="one"?[i[b]]:[i.a,i.b]}async function mo(n,i){let b=It;if(!b)return!1;ts();let y=new AbortController;je=y;let{dates:w}=n,A=bc(n),k=b.epochs.length===A.length&&b.epochs.every((T,I)=>T.index===A[I]);ge.setAttribute("aria-busy","true"),Yt&&!k&&Ae(`Загружаем ${A.map(T=>g[T]).join(" и ")}…`);try{k||await b.prepare(A,y.signal,i)}catch(T){if(je!==y||It!==b)return!1;y.abort(),je=void 0,Wn(),ge.setAttribute("aria-busy","false");let I=Po(T,"DATA","fetch");if(!Yt)throw I;Qr();let z=I.code==="HTTP_410";return Ae(e.fail(I,g[A[0]])+" Сохранён предыдущий вид.",z?()=>location.reload():()=>{mo(n)},!1,z),!1}if(je!==y||It!==b)return!1;je=void 0;try{let T=!Yt;zn(g[w.a],g[w.b],n.active),dt={...dt,active:n.active,layout:n.layout,selected:n.selected},n.focus?L1(n.selected):k||(qe=void 0);let I=!1;return oe(dt.view)&&!qe&&!vi(dt.view.mode)&&(Gn(),Cn(dt.view),I=!0),ge.setAttribute("aria-busy","false"),Yt=!0,T&&(yi(!0),e.stage("firstFrame")),Xn(),Qr(),pc(),Yt?(Vt.dataset.renderer&&e.ready(g[At[Pt]]),I&&hn("Берег изменился. Камера поднялась над городом."),q1(),!0):!1}catch{return Yn("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Zn(n,i=!1){if(!Yt)return;Wn(),ts(),In(),po=u(n,0,x),Gr(dt,po);let b=()=>{mo(Kn(po))};i?Kr=window.setTimeout(b,90):b()}function gc(n){Ce(),zn(g[At.a],g[At.b],n),dt.active=n,Qr()}function yc(n,i,b){!It||!Yt||(gc(b),n>=Sn&&n<=Sn+Ha.length&&g[i]===2026?(s("city-places").click(),n===Sn?(di(),o("winter-notes").open=!0,o("winter-notes").scrollIntoView({block:"start"})):(di(Ga[n-Sn-1][0]),o("winter-selection").querySelector("button").focus({preventScroll:!0}))):n>0&&ye&&n<=ye.meta.count?Fn(n,i):(dt.selected=0,Lo(),Ve(),hn("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function j1(n,i){if(!(!It||!Yt))try{let b=It.pick(n,i);b&&yc(b.row,b.index,b.side)}catch{Yn("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function ns(n){let i=m.city;if(!i)return!1;let b=++Hn;ge.hidden||gi(),h.dataset.city="true",ge.hidden=!1,ge.setAttribute("aria-busy","true");let y=lc.find(_=>_===n.get("view"))??(n.has("compare")&&!n.has("mode")?"side":"one"),w=Number(n.get("split")??50),A=Number.isFinite(w)?u(w,0,100):50;dt={layout:y,active:Pt,split:A,night:n.get("night")==="1",selected:0,view:ci(n.get("camera"),i,ai(Vt.clientWidth,Vt.clientHeight))},oe(dt.view)&&n.get("level")==="lower"&&(dt.view.tier="ground");let k=n.get("winter");g[At[Pt]]===2026&&!n.has("camera")&&Object.hasOwn(m.december,k)&&(dt.view=ui(k,y));let T=n.get("labels")!=="0";f(s("city-names"),T),o("city-pins").hidden=!T,o("city-seam").hidden=!0,o("city-stick").hidden=!0,Gr(dt,At[Pt]),yi(!1),r({save:uc,stop:Ce,choose:Zn,inspect:(_,$)=>mo({...Kn($),selected:_})}),Ae("Открываем 3D-карту Ярославля…",void 0,!0);let I=new AbortController;mi=I,e.begin(g[At[Pt]]);let z="capabilities",P;try{let _=Vt.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!_)throw new jt("WEBGL2",z);if(_.getParameter(_.MAX_TEXTURE_SIZE)<Math.max(...i.paint))throw new jt("TEXTURE_LIMIT",z,{},"Для карты нужны текстуры "+i.paint.join(" × ")+". Попробуйте другое устройство.");j0(!1),z="gpu",P=A1(_),z="fetch",e.stage(z);let $=performance.now(),j=0,q=0,Z=lt=>{j+=lt;let Tt=Math.floor(j/1e6);b!==Hn||I.signal.aborted||Tt<=q||performance.now()-$<3500||(q=Tt,Ae(`Загружаем 3D-карту… Получено ${Tt} МБ`,void 0,!0))},G=bc(os()).some(lt=>g[lt]<2026),it=G&&matchMedia("(pointer: coarse)").matches,[K,ot]=await Promise.all([ye??i1.load(I.signal,Z),!ye&&G?mc(it,I.signal):void 0]);if(I.signal.aborted||b!==Hn)return!1;ye=K,z="gpu",e.stage(z),P.verify(),It=new R1(Vt,_,K,P,Ve,I1),P=void 0;let et=Number(n.get("focus")??n.get("selected")),at=Number.isSafeInteger(et)&&et>0&&et<=i.count?et:0;return await mo(os({selected:at,focus:n.has("focus")}),ot&&{compact:it,pixels:ot})}catch(_){return b===Hn&&!I.signal.aborted&&(I.abort(),Yn(Po(_,z==="gpu"?"RENDER":"DATA",z))),!1}finally{P?.dispose()}}function C1(n,i){if(t){Ce(),mo({...Kn(i),selected:n,focus:!0});return}let b={...At,[Pt]:i};zn(g[b.a],g[b.b],Pt),ns(new URLSearchParams({focus:String(n)}))}function V1(){if(!m.city)return;s("city-guide").onclick=()=>fn("city-help"),s("city-search").onclick=()=>qa(),s("city-dates").onclick=Ia,s("city-prev").onclick=()=>Zn(po-1),s("city-next").onclick=()=>Zn(po+1),s("city-night").onclick=()=>{Yt&&(Ce(),dt.night=!dt.night,Qr(),Ve(),dt.night&&hn("Ночной вид условный. Фонари показаны на отдельных участках центра."))},s("city-names").onclick=()=>{let i=o("city-pins");i.hidden=!i.hidden,f(s("city-names"),!i.hidden),Lo(),Ve()};for(let i of["a","b"])s(`city-${i}`).onclick=()=>{dt.layout==="one"?Ia():gc(i)};for(let i of lc)s(`city-${i}`).onclick=()=>{Ce(),mo(os({layout:i}))};let n=a("city-year");n.oninput=()=>Zn(n.valueAsNumber,!0),n.onchange=()=>{Kr&&Zn(n.valueAsNumber)},s("city-play").onclick=()=>{if(Zr)return Ce();Ce(),Zr=!0;let i=s("city-play");i.replaceChildren(M("pause")),p(i,"Приостановить смену лет"),mo(Kn(At[Pt]===x?0:At[Pt]+1))},f1((i,b=!1)=>{dt.view=i,dt.selected=0,b&&!vi("walk")&&Cn(dt.view),es()},i=>{dt.split=i,es()}),Gn=a1(Vt,{current:()=>It&&Yt?{renderer:It,display:dt,streets:qe}:void 0,move:es,travel:D1,exit:_1,pick:j1}),Vt.addEventListener("webglcontextlost",i=>{i.preventDefault(),ge.hidden||Yn(new jt("CONTEXT_LOST","gpu"))}),Vt.addEventListener("webglcontextrestored",()=>{!ge.hidden&&!Yt&&Ae("Графика восстановлена. Сейчас можно открыть карту снова.",()=>{ns(new URLSearchParams(location.hash.slice(1)))},!0)}),window.addEventListener("resize",Ve),document.addEventListener("visibilitychange",()=>{t&&(document.hidden?Ce():Ve())})}function B1(){let n=o("download");n.download="yaroslavl-centre.json.gz",n.href=L("centre.json.gz"),S(o("bibliography"),Object.keys(m.sources));for(let i of document.querySelectorAll("dialog")){let b=i.querySelector(".close");b&&(b.onclick=()=>i.close()),i.addEventListener("click",y=>{if(y.target!==i)return;let w=i.getBoundingClientRect();(y.clientX<w.left||y.clientX>w.right||y.clientY<w.top||y.clientY>w.bottom)&&i.close()})}}var xi=0,vc=Promise.resolve();async function xc(n){let i=++xi;t?.stop(),In();let b=document.querySelectorAll("dialog[open]");if(b.length&&(vc=Promise.all(Array.from(b,_=>new Promise($=>{_.addEventListener("close",()=>$(),{once:!0}),_.close()})))),await vc,i!==xi)return;let y=new URLSearchParams(n);z1();let[w,A]=(y.get("compare")??"1010,2026").split(",").map(Number);zn(w,A,y.get("active")==="a"?"a":"b");let k=y.get("garden"),T=Number(y.get("year"));if(!y.has("year")&&Object.hasOwn(m.december,y.get("winter"))&&(T=2026),k&&Object.hasOwn(m.landscape,k)){let[_,$]=m.landscape[k];(!g.includes(T)||T<_||T>=$)&&(T=g.find(j=>_<=j&&j<$)),y.set("camera",m.gardenFocus[k].camera.join(","))}g.includes(T)&&zn(Pt==="a"?T:g[At.a],Pt==="b"?T:g[At.b],Pt);let I=ns(y);if(n==="roadmap"){fn("city-help");let _=o("roadmap");return _.open=!0,_.querySelector("summary").focus(),_.scrollIntoView(),I}if(!await I||i!==xi)return;let z=y.get("object")??n,P=Object.hasOwn(m.sites,z)?m.sites[z].row:Number(z);Object.hasOwn(m.essays,z)?await Aa(z):Number.isInteger(P)&&P>0&&P<=m.city.count&&await Fn(P,g.includes(T)?E(T):At[Pt],!g.includes(T))}function N1(){Xl(),t1(),Hl(C1),V1(),B1(),window.addEventListener("hashchange",n=>{xc(new URL(n.newURL).hash.slice(1))}),xc(location.hash.slice(1))}N1()})();})();
