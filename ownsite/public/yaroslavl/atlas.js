"use strict";(()=>{var ns=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function Ne(s,n){let r=Math.imul(s+141,374761393)^Math.imul(n+735,668265263);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}var ln=(s,n,r)=>s+(n-s)*r,os=s=>s-Math.floor(s),c0=s=>Math.max(0,Math.min(1,s));function He(s){let n=c0(s);return n*n*(3-2*n)}function ge(s,n,r,o=r){let i=s*r,c=n*o,f=Math.floor(i),d=Math.floor(c),p=f&r-1,b=d&o-1,u=f+1&r-1,a=d+1&o-1,v=He(i-f),m=He(c-d);return ln(ln(Ne(p,b),Ne(u,b),v),ln(Ne(p,a),Ne(u,a),v),m)-.5}var l0=Math.PI*2;function f0(s,n,r){let o=ge(n,r,4),i=ge(n,r,32),c=ge(n,r,128),f=ge(n,r,256),d=Math.max(0,-c-.17)*3,p=.13*c+.12*f-.15*d,b=1+p+.1*i,u=7e-4*c+6e-4*f,a;if(s==="brick"||s==="paving"){let v=s==="paving",m=v?18:16,g=v?12:8,M=r*m+(v?.11:.026)*i,k=Math.floor(M),S=(k+m)%m,z=n*g+S%2*.5+(v?.47:.09)*Ne(S,0)+(v?.12:.025)*i,_=Ne((Math.floor(z)+g)%g,S),R=Math.abs(os(z)-.5),I=Math.abs(os(M)-.5),C=Math.min((.5-R)*(v?1.5:3.1),.5-I)-.054*d,D=He((C-.014)/(v?.15:.083)),j=(.5-R*R-I*I)*D;u+=(v?.011:.0045)*D+(v?.014:.002)*j+.0017*i,b*=ln(v?.61:1.26,.98+.32*(_-.5)+.1*o,D),a=ln(.94,v?.59:.77,D)+.13*c}else if(s==="timber"){let v=Math.floor(r*8),m=os(r*8),g=os(n+Ne(v,8))-.5,M=m-.26-.48*Ne(v,2),k=Math.exp(-g*g*790-M*M*29),S=ge(n,r,4,16)+k*M*2.7,z=r+.012*S,_=ge(n,z,8,128),R=Math.sin(l0*(z*64+.46*ge(n,z,4,32))),I=He((ge(n,z,8,256)-.25)*6),C=He(Math.min(m,1-m)*12);u+=.004*C+.009*Math.sin(Math.PI*m)+.0016*_-.001*I-.002*k,b=(.97+.25*(Ne(v,3)-.5)+.24*_+.054*R-.26*I-.19*k+.4*p)*(.56+.44*C),a=.73+.1*_+.16*I}else if(s==="plaster"){let v=ge(n,r,8)+.53*i+.2*c,m=He((-v-.31)*7);u+=.0013*i+.002*o-.0013*m,b=1+.63*p+.08*v+.065*o-.105*m,a=.82+.08*i+.09*m}else if(s==="stone"){let v=ge(n+.043*i,r+.04*o,8,16),m=He((.048-Math.abs(v+.12))*20);u+=.0023*i+.002*v-.0013*d,b+=.21*v+.12*o-.08*m-.09*d,a=.72+.21*i+.14*d}else{let v=ge(n,r,64),m=He((v+.27*c-.17)*5);u+=.006*i+.002*v+.005*m,b+=.25*i+.25*o+.21*v+.14*m-.11*d,a=.91-.24*m+.07*i}return[b,u,a]}async function $i(s,n){let r=performance.now(),o=s*s,i=new Uint8ClampedArray(o*ns.length*4),c=new Float32Array(o);for(let[f,[d,p,b]]of ns.entries()){let u=f*o;for(let a=0;a<o;a++){(a&2047)===0&&(n?.throwIfAborted(),performance.now()-r>6&&(await(globalThis.scheduler?.yield?.()??new Promise(M=>setTimeout(M,0))),r=performance.now()));let[v,m,g]=f0(d,(a%s+.5)/s,(Math.floor(a/s)+.5)/s);c[a]=m,i[4*(u+a)]=v*127.5,i[4*(u+a)+3]=g*255}for(let a=0;a<o;a++){let v=a%s,m=c[v+1===s?a+1-s:a+1]-c[v?a-1:a+s-1],g=c[(a+s)%o]-c[(a+o-s)%o];i[4*(u+a)+1]=128+m*s*63.5/p,i[4*(u+a)+2]=128+g*s*63.5/b}}return new Uint8Array(i.buffer)}function h0(s,n,r,o){let i=r?128:256,c=s.TEXTURE_2D_ARRAY;s.activeTexture(s.TEXTURE7),s.bindTexture(c,n),s.texImage3D(c,0,s.RGBA8,i,i,ns.length,0,s.RGBA,s.UNSIGNED_BYTE,o),s.generateMipmap(c),s.texParameteri(c,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(c,s.TEXTURE_MAG_FILTER,s.LINEAR);let f=s.getExtension("EXT_texture_filter_anisotropic");f&&!r&&s.texParameterf(c,f.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,s.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}function d0(s){function n(r){return Object.entries(s).filter(([,i])=>i===r).map(([i])=>"rgb=="+Number.parseInt(i.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${n("plaster")}))return 2;
 if(k==0&&(${n("stone")}))return 3;
 return -1;
}`}var nr=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${ns.map(([,s,n])=>"vec2("+s+","+n+")").join(",")});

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
`;function Gi(s,n,r,o,i){let{objectVertex:c,objectFragment:f,landVertex:d,landFragment:p}=r,b=S=>S.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),u=b(c).replace("// HISTORICAL_CLASSIFIER",d0(o)),a=[],v,m,g;function M(){g&&s.deleteTexture(g);for(let S of a)s.deleteProgram(S.program)}try{v=new n(s,u,b(f),a),m=new n(s,d,b(p),a),s.flush()}catch(S){throw M(),S}function k(S,z){s.uniform1i(S.at("moving"),Number(z)),s.activeTexture(s.TEXTURE7),s.bindTexture(s.TEXTURE_2D_ARRAY,g),s.uniform1i(S.at("finishes"),7),s.uniform1f(S.at("detailRange"),i?45:100)}return{finish(S){for(let z of a)z.verify();if(g=s.createTexture(),!g)throw new Error("Material texture unavailable");return h0(s,g,i,S),{objects:v,land:m,bind:k,dispose:M}},dispose:M}}var fn={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};var Pt={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var Xi=[719,-282],Hi=14,ss=[Xi[0]-Math.sqrt(Pt["T16.02"]**2-Hi**2),Xi[1]-Hi],Wi=Pt["T16.05"],sr=[694,-309];function rs(s,n){let r=s(...n);if(r===null||!Number.isFinite(r)||r<=0)throw new Error("Нет опоры для объекта 1911 года.");return r}var hn={east:756.16,north:-316.54,angle:1.007404088974};function ce(s,n){let{east:r,north:o,angle:i}=hn;return[r+s*Math.cos(i)-n*Math.sin(i),o+s*Math.sin(i)+n*Math.cos(i)]}var is=ce(10.24,14.87);var _e={from:1911,to:1912},un=s=>_e.from<=s&&s<_e.to;var m0={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},Yi={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},dn={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},b0={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},Ki={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},v0={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},We={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},y0={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function Ot(s,n,r,o,i=0){return{id:s,cover:n,..._e,...r,priority:y0[n],points:o,width:i}}var pn=Ot("sobornaya","square",m0,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),rr=[pn,Ot("west-yard","court",Yi,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),Ot("school-yard","court",Yi,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),Ot("volga","bank",Ki,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),Ot("kotorosl","bank",Ki,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),Ot("orchard","turf",dn,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),Ot("north-verge","turf",dn,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),Ot("west-verge","turf",dn,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),Ot("carriage-verge","worn",b0,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),Ot("belfry-verge","turf",dn,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),Ot("lime-verge","turf",dn,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),Ot("through","foot",We,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),Ot("cathedral","foot",We,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],Pt["T18.02"]),Ot("carriage","cart",v0,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],Pt["T18.03"]),Ot("crossing","sand",We,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),Ot("close","foot",We,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),Ot("school","sand",We,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),Ot("south","foot",We,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),Ot("bypass","foot",We,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),Ot("riverside","foot",We,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],Zi=Pt["T17.01"]*Pt["T17.02"],Ji=Math.atan2(-18.8,35.5),g0={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},Qi={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},ir=.16*.73,ta=Pt["T14.07"]/2+ir,ar=[{id:"chain-road",..._e,...g0,a:[676.5-Zi*Math.cos(Ji),-281.66-Zi*Math.sin(Ji)],b:[676.5,-281.66],spans:Pt["T17.01"],linked:!0},{id:"portico-south",..._e,...Qi,a:[732.98,-322.05],b:ce(-ta,16.65),spans:6,linked:!1},{id:"portico-north",..._e,...Qi,a:ce(ta,16.65),b:[749.48,-295.8],spans:5,linked:!1}],cr={id:"pendant",..._e,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},as={id:"west-door",..._e,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},ea=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],oa=[...new Set([...rr,...ar,cr,as].flatMap(s=>s.sources))];var Po={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},x0=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],w0=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function lr(s,n,r){let o=[],i=[],c={routes:o,posts:i};if(s>=1930)return c;function f(d,p,b,u,a=0){o.push({key:d,material:Po[p],width:b,points:u,taper:a})}for(let d of n)if(w0.has(d))for(let[p,b,u]of r.gardens[d].ways)d==="green-ilyinsky"&&u!==r.gardens[d].ways[0][2]||f(d,d==="green-ruins"?"works":p,b,u);if(s>=1900&&(f("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),s>=1902&&f("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),s>=1905&&s<1918&&f("volga","promenade",6.8,[[374.7,480],[354,531]],3),s>=1902&&n.includes("green-lyceum")){for(let{id:d,cover:p,width:b,points:u,taper:a}of fn.ways)f(d,p,b,u,a);i.push([...fn.lamp,"lantern"]),un(s)&&i.push([...is,"lantern"])}return s>=1909&&s<1918&&(i.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),s>=1910&&i.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),c}var xe=64,Kt=2,le=xe*Kt+2,zo=le*le*4,na=(s,n)=>s+16+(n+16)*32,M0=s=>Math.min(1,Math.max(0,s)),fr=(s,n)=>4*(1+s+le*(1+n));function T0(s,n){let r=new Uint8Array(1024),o=1;function i(b,u){let a=Math.floor(b/xe),v=Math.floor(u/xe);if(Math.abs(a+.5)>=16||Math.abs(v+.5)>=16)throw new RangeError("street atlas bounds");let m=na(a,v);r[m]||(r[m]=o++)}let c=[];for(let b of s){let{points:u,width:a}=b,v=0;for(let m=1;m<u.length;m++){let[g,M]=u[m-1],[k,S]=u[m],z=k-g,_=S-M,R=Math.hypot(z,_);if(!R)continue;c.push({route:b,x:g,y:M,dx:z/R,dy:_/R,start:v,length:R});let I=a/2+2,C=Math.ceil(R/8);for(let D=0;D<=C;D++){let j=g+z*D/C,$=M+_*D/C;for(let Z of[-I-4,I+4])for(let O of[-I-4,I+4])i(j+Z,$+O)}v+=R}b.length=v}for(let{x:b,y:u}of n)for(let a of[-18,18])for(let v of[-18,18])i(b+a,u+v);if(o>255)throw new RangeError("street atlas capacity");let f=new Uint8Array(o*zo),d=[];for(let b=0;b<1024;b++){let u=r[b];if(!u)continue;let a=b%32,v=Math.floor(b/32);f[4*(a+v*le)]=u,d.push({x:(a-16)*xe,y:(v-16)*xe,offset:u*zo,blocks:new Uint8Array(le*le)})}function p(b,u){let a=Math.floor(b/xe),v=Math.floor(u/xe);if(a<-16||a>=16||v<-16||v>=16)return 0;let m=r[na(a,v)];return m?m*zo+fr(Math.floor(Kt*(b-a*xe)),Math.floor(Kt*(u-v*xe))):0}return{data:f,pages:d,segments:c,locate:p,count:o}}function k0({data:s,pages:n,segments:r}){for(let{x:o,y:i,dx:c,dy:f,length:d,start:p,route:b}of r){let{width:u,taper:a,material:v}=b,m=u*.5+1;for(let g of n){let M=o-g.x,k=i-g.y,S=Math.max(-1,Math.floor((M+Math.min(0,c*d)-m)*Kt)),z=Math.max(-1,Math.floor((k+Math.min(0,f*d)-m)*Kt)),_=Math.min(le-2,Math.ceil((M+Math.max(0,c*d)+m)*Kt)),R=Math.min(le-2,Math.ceil((k+Math.max(0,f*d)+m)*Kt));if(!(_<S||R<z))for(let I=z;I<=R;I++)for(let C=S;C<=_;C++){let D=(C+.5)/Kt-M,j=(I+.5)/Kt-k,$=Math.min(d,Math.max(0,D*c+j*f)),Z=Math.hypot(D-$*c,j-$*f);if(Z>=m)continue;let O=a?M0(Math.min(p+$,b.length-p-$)/a):1,V=g.offset+fr(C,I);O*(m-Z)<=s[V]*s[V+1]/7650||(s[V]=Math.round((m-Z)*30),s[V+1]=Math.round(O*255),s[V+2]=Math.max(0,Math.round((v===Po.promenade?4+f*D-c*j:Z)*28)),s[V+3]=v)}}}}function hr({data:s,bottom:n}){let r=1/0,o=-1/0,i=1/0,c=-1/0,f=Math.max(1,n+.65);for(let p=0;p<s.length;p+=4)s[p+2]>f||(r=Math.min(r,s[p]),o=Math.max(o,s[p]),i=Math.min(i,s[p+1]),c=Math.max(c,s[p+1]));if(r>o)return[];if(Math.max(o-r,c-i)<55||Math.min(o-r,c-i)<3)return[[r,i,o,c]];let d=[];for(let p=0;p<s.length;p+=12)Math.min(s[p+2],s[p+6],s[p+10])>f||d.push([Math.min(s[p],s[p+4],s[p+8]),Math.min(s[p+1],s[p+5],s[p+9]),Math.max(s[p],s[p+4],s[p+8]),Math.max(s[p+1],s[p+5],s[p+9])]);return d}function A0(s,n,r,o,i,c,f,d,p){for(let[b,u,a,v]of d){let m=(b+a)*.5*c,g=(u+v)*.5*f,M=n-s.x+o*m-i*g,k=r-s.y+i*m+o*g,S=(a-b)*.5*c+.21,z=(v-u)*.5*f+.21,_=Math.abs(o)*S+Math.abs(i)*z,R=Math.abs(i)*S+Math.abs(o)*z,I=Math.max(-1,Math.floor((M-_)*Kt)),C=Math.min(le-2,Math.ceil((M+_)*Kt)),D=Math.max(-1,Math.floor((k-R)*Kt)),j=Math.min(le-2,Math.ceil((k+R)*Kt));if(!(C<I||j<D))for(let $=D;$<=j;$++)for(let Z=I;Z<=C;Z++){let O=(Z+.5)/Kt-M,V=($+.5)/Kt-k;if(Math.abs(O*o+V*i)>S||Math.abs(V*o-O*i)>z)continue;let N=fr(Z,$)/4;s.blocks[N]=Math.max(s.blocks[N],p)}}}function E0({meta:s,forms:n},r,o,i,c,f){let d=r.positions,p=new Map;if(c.pages.length){for(let b=1;b<=s.count;b++){let u=b*16;if(o<d[u+11]||o>=d[u+15])continue;let a=d[u],v=d[u+1],m=i(b),g=m[0],M=n.get(g);if(!M||m[6]==="navigation"||g==="reed")continue;if(g==="park-light"&&a>=-300&&a<=-210&&v>=280&&v<=510){(o>=1909&&o<1918||o>=1924&&o<1930)&&f.push({x:a,y:v,z:d[u+2]+3.85*d[u+6],type:"existing",id:b});continue}let k=d[u+4],S=d[u+5],z=M.radius*Math.max(k,S)+1;if(!(a+z<-1024||a-z>1024||v+z<-1024||v-z>1024)){for(let _ of c.pages)if(!(a+z<_.x||v+z<_.y||a-z>_.x+xe||v-z>_.y+xe)){if(!p.has(g)){let R=["tree","garden","grove","avenue"].includes(m[6])||["garden-lime","orchard-apple","garden-spruce"].includes(g);p.set(g,R?[[-.24,-.24,.24,.24]]:hr(M))}A0(_,a,v,Math.cos(d[u+3]),Math.sin(d[u+3]),k,S,p.get(g),M.top*d[u+6]>1.8?2:1)}}}for(let{offset:b,blocks:u}of c.pages)for(let a=0;a<u.length;a++)u[a]&&(c.data[b+4*a+1]=0)}}function R0(s,n){let r=[];for(let i of s.pages)r[i.offset/zo]=i.blocks;function o(i,c){let f=s.locate(i,c);return f&&r[Math.floor(f/zo)][f%zo/4]===2}for(let i=0;i<n.length;i++){let c=n[i],f=32+i;c.row=f;for(let d=-1;d<=128;d++){let p=(d+.5)*Math.PI/64,b=Math.cos(p),u=Math.sin(p),a=.25;for(;a<16&&!o(c.x+a*b,c.y+a*u);)a+=.25;s.data[4*(d+1+f*le)]=Math.round(a*255/16)}}}function sa(s,n,r,o,i){let{routes:c,posts:f}=lr(r,n.gardens,s.plan),d=f.map(([g,M,k])=>({x:g,y:M,z:n.surface.level(g,M)+(k==="arc"?5.15:3.45),type:k}));i&&d.push(i);let p=T0(c,d);k0(p),E0(s,n,r,o,p,d),R0(p,d);let{data:b,count:u,locate:a}=p;function v(g,M){let k=a(g,M);if(!(!k||b[k]<=17||b[k+1]<=35)){if(b[k+3]!==Po.verge||f.some(([S,z])=>(S-g)**2+(z-M)**2<.32**2))return"sealed";if(b[k]>32&&b[k+1]>94)return"yard"}}let m=x0.filter(([g])=>c.some(M=>M.key===g));return{data:b,count:u,side:le,lights:d,habitat:v,locate:a,visits:m,routes:c}}function F0(s){let n=s*s,r=new Uint8ClampedArray(n*4),o=new Float32Array(n),i=7721,c=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),f=14,d=16,p=Array.from({length:f*d},()=>[.14+.72*c(),.14+.72*c(),c()]);for(let u=0;u<s;u++)for(let a=0;a<s;a++){let v=(a+.5)/s*f,m=(u+.5)/s*d,g=Math.floor(v),M=Math.floor(m),k=1/0,S=1/0,z=0;for(let Z=M-1;Z<=M+1;Z++)for(let O=g-1;O<=g+1;O++){let[V,N,L]=p[(O+f)%f+(Z+d)%d*f],B=(v-O-V)**2+(m-Z-N)**2;B<k?(S=k,k=B,z=L):B<S&&(S=B)}let _=Math.sqrt(k),R=Math.sqrt(S)-_,I=.49+.19*z,C=Math.min(1,Math.max(0,Math.min(R*.61-.012,I-_)*5.15)),D=C*(2-C),j=c()-.5,$=u*s+a;o[$]=.0017*j+(.012+.012*z)*D*(1-.77*k),r[$*4]=128*(.69+D*(.205+.405*z-.113*k)+.18*j),r[$*4+3]=255*(.96-D*(.12+.21*z)+.054*j)}let b=127*s/(2*2.56);for(let u=0;u<s;u++)for(let a=0;a<s;a++){let v=u*s+a;r[v*4+1]=128+(o[u*s+(a+1)%s]-o[u*s+(a+s-1)%s])*b,r[v*4+2]=128+(o[(u+1)%s*s+a]-o[(u+s-1)%s*s+a])*b}return new Uint8Array(r.buffer)}function ra(s,n){let r=s.createTexture(),o=n?128:256;s.bindTexture(s.TEXTURE_2D,r),s.texImage2D(s.TEXTURE_2D,0,s.RGBA8,o,o,0,s.RGBA,s.UNSIGNED_BYTE,F0(o)),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR);let i=s.getExtension("EXT_texture_filter_anisotropic");return i&&s.texParameterf(s.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n?2:4,s.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),s.generateMipmap(s.TEXTURE_2D),r}var ia=`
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
`;var mn=6,ca=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,uo=ca+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${mn}];
uniform vec2 lampGainId[${mn}];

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
`;function S0(s){let n=[],r=0,o=(d,p,b)=>[Math.cos(d)*p,Math.sin(d)*p,b];function i(d,p,b,u){let a=p[0]-d[0],v=p[1]-d[1],m=p[2]-d[2],g=b[0]-d[0],M=b[1]-d[1],k=b[2]-d[2],S=v*k-m*M,z=m*g-a*k,_=a*M-v*g,R=Math.max(1e-8,Math.hypot(S,z,_));for(let I of[d,p,b])n.push(...I,S/R,z/R,_/R,u)}function c(d,p,b,u=0,a=10){for(let v=0;v<a;v++){let m=Math.PI*2*v/a+.33,g=Math.PI*2*(v+1)/a+.33,M=o(m,d,r),k=o(g,d,r),S=o(g,p,b),z=o(m,p,b);i(M,k,S,u),i(M,S,z,u)}r=b}r=-.24;let f=s?5.15:3.45;if(c(.178,.178,.12,1),c(.178,.122,.175),c(.122,.103,.55),c(.103,.117,.59,1),c(.117,.075,.66),c(.075,.049,f-.57),c(.052,.081,f-.52,1),c(.081,.071,f-.45),c(.071,.149,f-.27),s)c(.148,.173,f-.195,1),c(.173,.238,f-.073,2),c(.238,.21,f+.13,2),c(.21,.139,f+.216,2),c(.139,.337,f+.24),c(.337,.099,f+.37);else{c(.14,.221,f-.228,1,4),c(.221,.214,f-.2,0,4);let d=r;c(.207,.297,f+.218,2,4);for(let p=0;p<4;p++){let b=Math.PI*.5*p+.33,u=o(b-.075,.224,d),a=o(b+.075,.224,d),v=o(b+.058,.312,r),m=o(b-.058,.312,r);i(u,a,v,0),i(u,v,m,0)}c(.31,.323,f+.25,1,4),c(.323,.35,f+.272,0,4),c(.35,.073,f+.438,0,4)}return c(.082,.068,r+.068,1),c(.068,0,r+.103),new Float32Array(n)}var la=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,I0=la+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,z0=`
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
`,P0=`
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
`,_0=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function fa(s,n,r,{header:o,lens:i,skyVertex:c,shadowLight:f,depthFragment:d}){let p=new n(s,o+i+la+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",d),b=new n(s,o+i+I0,o+i+f+z0),u=new n(s,o+i+P0,o+_0),a=new n(s,c,o+ca+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),v=ra(s,r),m=new Map;function g(M){if(!m.has(M)){let k=S0(M==="arc"),S=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,S),s.bufferData(s.ARRAY_BUFFER,k,s.STATIC_DRAW),m.set(M,{buffer:S,vertices:k.length/7})}return m.get(M)}return{compact:r,detailProgram(M,k){return new n(s,o+i+M,k?o+i+f+uo+k:d)},mesh:g,paving:v,depth:p,posts:b,glow:u,sky:a,dispose(){s.deleteTexture(v);for(let{buffer:M}of m.values())s.deleteBuffer(M);for(let M of[p,b,u,a])s.deleteProgram(M.program)}}}function aa(s,n,r){let o=s.createVertexArray(),i=s.createBuffer();if(s.bindVertexArray(o),n){s.bindBuffer(s.ARRAY_BUFFER,n.buffer);for(let c=0;c<3;c++)s.enableVertexAttribArray(c),s.vertexAttribPointer(c,c===2?1:3,s.FLOAT,!1,28,c*12)}return s.bindBuffer(s.ARRAY_BUFFER,i),s.bufferData(s.ARRAY_BUFFER,new Float32Array(r),s.STATIC_DRAW),s.enableVertexAttribArray(3),s.vertexAttribPointer(3,4,s.FLOAT,!1,16,0),s.vertexAttribDivisor(3,1),s.bindVertexArray(null),{draw(){s.bindVertexArray(o),s.drawArraysInstanced(s.TRIANGLES,0,n?.vertices??6,r.length/4),s.bindVertexArray(null)},dispose(){s.deleteVertexArray(o),s.deleteBuffer(i)}}}var bn=class{constructor(n,r,o,i,c){this.gl=n,this.programs=r,this.square=c;let{data:f,count:d,side:p,lights:b,habitat:u,visits:a}=i;this.visits=a,this.habitat=u,this.lights=b,this.barriers=b.filter(m=>!m.id&&m.type!=="pendant").map(({x:m,y:g})=>[m,g,m,g,.15]),this.field=n.createTexture();let v=n.TEXTURE_2D_ARRAY;n.bindTexture(v,this.field),n.texImage3D(v,0,n.RGBA8,p,p,d,0,n.RGBA,n.UNSIGNED_BYTE,f),n.texParameteri(v,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(v,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(v,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(v,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),this.groups=new Map;for(let m of["lantern","arc"]){let g=b.filter(M=>M.type===m).flatMap(({x:M,y:k})=>[M,k,o.surface.level(M,k),0]);g.length&&this.groups.set(m,aa(n,r.mesh(m),g))}b.length&&(this.halo=aa(n,null,b.flatMap(({x:m,y:g,z:M,type:k})=>[m,g,M,+(k==="lantern")])))}pools=new Float32Array(mn*4);gains=new Float32Array(mn*2);prepare(n,r){if(this.night=r,this.active=0,!r||!this.lights.length)return;let[o,i,c]=n.eye,f=this.programs.compact?70:120,d=this.lights.map(p=>({...p,d:Math.hypot(o-p.x,i-p.y,c-p.z)})).filter(p=>p.d<f).sort((p,b)=>p.d-b.d).slice(0,this.programs.compact?4:mn);for(let p of d){let b=this.active++;this.pools.set([p.x,p.y,p.z,p.type==="lantern"?-p.row:p.row],b*4),this.gains.set([Math.min(1,(f-p.d)/(f*.32)),p.id??0],b*2)}}bind(n,r=!1){let o=this.gl;o.uniform1i(n.at("nocturne"),Number(this.night)),o.uniform1i(n.at("litCount"),this.active),this.active&&(o.uniform4fv(n.at("pools[0]"),this.pools),o.uniform2fv(n.at("lampGainId[0]"),this.gains)),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D_ARRAY,this.field),o.uniform1i(n.at("blocks"),8),r&&(n.sampler("roundStone",9,this.programs.paving),o.uniform1i(n.at("sobornaya"),+!!this.square),n.sampler("squareMap",10,this.square?.texture??this.programs.paving))}draw(n,r,o=!1){if(this.square?.draw(n,r,o),!this.lights.length)return;let i=this.gl,c=o?this.programs.depth:this.programs.posts;c.use(n,r.centre,r.span),o||(i.uniform1i(c.at("nocturne"),Number(this.night)),c.sampler("shade",3,r.shadows.depth));for(let[f,d]of this.groups)o||i.uniform1i(c.at("electric"),+(f==="arc")),d.draw()}glow(n,r){if(!this.night||!this.halo)return;let o=this.gl;this.programs.glow.use(n,r.centre,r.span),o.depthMask(!1),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),this.halo.draw(),o.blendFunc(o.ONE,o.ZERO),o.disable(o.BLEND),o.depthMask(!0)}dispose(){this.square?.dispose(),this.gl.deleteTexture(this.field),this.halo?.dispose();for(let n of this.groups.values())n.dispose()}};var po=Math.PI,ls=2*po,dr=2.39996323,Oe=3;function _o(s){let n=Math.imul(s^s>>>16,73244475);return n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function mo(s){let n=s|0;return()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)/4294967296)}var It=(s,n)=>s.map((r,o)=>r+n[o]),fe=(s,n)=>s.map(r=>r*n),Te=(s,n,r)=>s.map((o,i)=>o+(n[i]-o)*r),we=(s,n)=>s.map((r,o)=>r-n[o]),cs=([s,n,r],[o,i,c])=>[n*c-r*i,r*o-s*c,s*i-n*o],Me=s=>fe(s,1/Math.max(1e-4,Math.hypot(...s))),zt=(s,n,r)=>[Math.cos(s)*n,Math.sin(s)*n,r],vn=[0,0,1],bo={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},De=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function Do(s,n){let[r,o,i,c,f]=bo[s],d=mo(83409+n*2307+s.charCodeAt(0)*161),p=(N,L)=>N+(L-N)*d(),b=s==="hanging",u=s==="slender",a=s==="spire",v=s==="open",m=s==="fruit",g=s==="thicket",M=i*(.85+.13*n),k=c*(.94+.087*n),S=[],z=[];function _(N,L,B){S.push({points:N,radii:L,order:B})}function R(N,L,B,Q,nt){let W=[],rt=a?4:6;for(let st=0;st<rt;st++){let ot=st%2===0?1:-1,at=st===0?0:ot*p(.44,1.69)*(1+st*.08),bt=Q+(st===0?.1:p(-.89,.74)),ut=B*p(.66,1.14)*(st>3?.78:1),pt=zt(L+at,Math.cos(bt)*ut,Math.sin(bt)*ut),Ft=zt(L+at+po/2,1,0),kt=st===0?p(-.28,.28):ot*p(.15,1.12),$t=It(fe(Ft,Math.cos(kt)),fe(Me(cs(pt,Ft)),Math.sin(kt)));W.push({forward:pt,across:fe($t,ut*p(.455,.689)),bend:ut*(nt+p(.08,.31)),tile:d()>.5?1:0,gain:p(.8,1.15)})}z.push({p:N,sprays:W})}let I=p(0,ls),C=p(.07,.22)*o*(a?.38:1),D=N=>{let L=Math.max(0,N/r);return It(zt(I,C*L,N),zt(I+1.97,o*(m?.096:.057)*Math.sin(9*L+n)*Math.min(1,L*3.9),0))},j=N=>k*Math.pow(Math.max(.001,1-N),.76),$=a?.995:v?.891:s==="fruit"?.665:.823,Z=[-.62,0,.11,Math.min(.44,.76*M*r),M*r];for(let N=1;N<=7;N++)Z.push(r*(M+($-M)*N/7));let O=Z.map(D),V=N=>{let L=Z.findIndex(B=>B>=N);return L<1?L<0?O.at(-1):O[0]:Te(O[L-1],O[L],(N-Z[L-1])/(Z[L]-Z[L-1]))};_(O,Z.map((N,L)=>L<4?k*[1.39,1.57,1.3,1.065][L]:j(N/r/$)),0);for(let N=0;N<6;N++){let L=I+N*dr,B=k*p(1.8,2.45);_([It(D(.23),zt(L,k*.54,p(.04,.27))),zt(L,B*.53,.09),zt(L,B,-.1)],[k*.53,k*.43,.014],1)}if(a||v){for(let N=0;N<f;N++){let L=N/f,B=a?6:5;for(let Q=0;Q<B;Q++){let nt=r*(M+($-M)*L)+p(-.023,.023)*r,W=I+dr*N+ls*Q/B+p(-.24,.24),rt=o*p(.61,.87)*(a?1-.89*L:.96-.42*L*L),st=V(nt),ot=r*(a?-.006-.031*Math.min(1,L*5)+.055*L:p(.05,.115)),at=It(st,zt(W-.12,rt*.48,ot*.47-(a?.31:.12))),bt=It(st,zt(W,rt,ot));_([st,at,bt],[.063*(1-.64*L),.031,.006],2);let ut=o*(a?.36:.426)*(1-.57*L);R(Te(at,bt,.43),W,ut,a?.14:.53,a?.23:.04),L<.87&&R(at,W+p(-.6,.6),ut*.93,a?-.24:.24,.16)}}R(V(r*($-.046)),I,o*.24,1.34,0)}else for(let N=0;N<f;N++){let L=N/(f-1),B=I+dr*N+p(-.37,.37),Q=r*(M+L*($-M)*.94),nt=r*(M+(g?.24:.182)+L*(.896-M-(g?.24:.182))+p(-.057,.057)),W=o*p(.615,.8)*(1-(m?.61:.81)*Math.pow(L,m?2.85:3.45)),rt=V(Q),st=It(D(nt),zt(B,W,0)),ot=p(-.184,.184)*W,at=It(Te(rt,st,.29),zt(B+po/2,ot*.68,p(-.052,.168)*W)),bt=It(Te(rt,st,.62),zt(B+po/2,ot,p(-.12,.16)*W)),ut=Math.min(k*p(.46,.663)*(1-.57*L),.775*j(Q/r/$));_([rt,at,bt,st],[ut,ut*.77,ut*.46,.016],2);let pt=o*(u?.443:m?.371:.34)*p(.86,1.15),Ft=b?-.81:u?-.18:L*.65-.02;R(st,B,pt,Ft,b?.39:.1);for(let kt=0;kt<4;kt++){let $t=kt===0?at:kt===1?bt:Te(bt,st,kt===2?.39:.74),dt=B+(kt%2?1:-1)*p(.63,1.38),Gt=r*(kt<2?p(.069,.157):p(-.028,.086))*(1-.53*L),Le=It($t,zt(dt,o*p(.17,.319)*(1-.46*L),Gt)),Ht=It(Te($t,Le,.49),zt(dt+.93,pt*.097,p(-.115,.116)));if(_([$t,Ht,Le],[ut*(kt<2?.47:.27),ut*.177,.008],3),R(Le,dt,pt*p(.77,1.17),Ft+p(-.51,.42),b?.47:.13),kt%2===0||!g&&kt===1){let Yt=It(Ht,zt(B-.44,pt*.534,pt*.21));_([Ht,Yt],[.022,.007],4),R(Yt,B-.44,pt*.84,Ft+.39,.13)}}}return{name:s,h:r,r:o,branch:S,shoots:z,spruce:a,pine:v,narrow:u,droop:b,thicket:g}}function fs(s,n){let{h:r,r:o,narrow:i,spruce:c,pine:f,droop:d,branch:p,shoots:b}=s,u=[],a=[];function v(R,I,C,D,j,$,Z){let O=u.length/11;return u.push(...R,...I,C,D,j,$,Z),O}function m(R,I,C,D){a.push(R,I,C,I,D,C)}function g({points:R,radii:I,order:C}){let D=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][n][C];if(!D)return;if(n===0&&(C===0||C===2||C===3)){let N=[],L=[];for(let B=0;B<R.length;B++)if(B>0&&B+1<R.length&&(C!==0||B>2))for(let Q of[-.23,0,.23]){let nt=Q>0?B+1:B-1,W=Te(R[B-1],R[B+1],.5),rt=we(W,R[B]),st=Math.min(.139,.68*I[B]/Math.max(.001,Math.hypot(...rt)));N.push(Q===0?It(R[B],fe(rt,st)):Te(R[B],R[nt],Math.abs(Q))),L.push(Q===0?I[B]*(C===0?1.029:1.103):I[B]*.77+I[nt]*.23)}else N.push(R[B]),L.push(I[B]),B===0&&C===2&&(N.push(Te(R[0],R[1],.16)),L.push(I[0]*1.073));R=N,I=L}let j=R.map((N,L)=>L).filter(N=>n===0||N===0||N===R.length-1||(C===0?N===3||N>=4&&(N-4)%n===0:n===1&&N===2)),$,Z,O=0,V=Math.max(1,Math.round(ls*I[0]/1.25));for(let[N,L]of j.entries()){let B=Me(we(R[j[Math.min(N+1,j.length-1)]],R[j[Math.max(0,N-1)]]));$||($=Math.abs(B[2])>.85?[0,1,0]:vn);let Q=Me(cs(B,$));$=Me(cs(Q,B)),N&&(O+=Math.hypot(...we(R[L],R[j[N-1]])));let nt=u.length/11;for(let W=0;W<=D;W++){let rt=ls*W/D,st=It(fe($,Math.cos(rt)),fe(Q,Math.sin(rt))),ot=C===0?1+(.036+.127*Math.max(0,1-Math.abs(R[L][2])*1.67))*Math.sin(rt*5+L*.27):1,at=It(R[L],fe(st,I[L]*ot)),bt=st;if(C===2&&O<I[0]*3.4){let ut=Me([at[0]-R[0][0],at[1]-R[0][1],0]),pt=Math.min(1,Math.max(0,(O/I[0]-.88)/2.52));bt=Me(Te(ut,st,.12+.88*pt*pt*(3-2*pt)))}v(at,bt,V*W/D,O*.532,i?1:0,.79+.17*Math.min(1,Math.max(0,at[2])),0),N&&W&&m(Z+W-1,Z+W,nt+W-1,nt+W)}Z=nt}}function M(R,I,C,D,j,$,Z){let O=It(It(R,I),[0,0,-D]),V=(W,rt,st,ot)=>{W[2]<.45&&(W=[W[0],W[1],.05+.4*Math.exp((W[2]-.45)/.4)]);let at=W[2]/r,bt=[W[0]/o,W[1]/o,(at-.58)*2.43],ut=Me(It(bt,[0,0,.19])),pt=Math.min(1,Math.max(0,.19+at*.52+Math.hypot(...bt)*.36));return v(W,ut,rt,st,j,$*(.46+.63*pt),ot)},N=fe(C,.78),L=V(we(R,N),0,0,0),B=V(It(R,N),1,0,0),Q=V(we(O,C),0,1,1),nt=V(It(O,C),1,1,1);if(Z){let W=It(Te(R,O,.52),[0,0,D*.54]),rt=V(we(W,C),0,.52,.42),st=V(It(W,C),1,.52,.42);m(L,B,rt,st),m(rt,st,Q,nt)}else m(L,B,Q,nt)}let k=c||f?5:d?4:i?3:2;if(n===4){let R=c?.27:f?.72:.62;for(let C=0;C<2;C++){let D=zt(C*po/2,o*1.32,0),j=[0,0,-.03*r],$=[0,0,r*1.13],Z=(O,V,N)=>v(O,Me([O[0]/o,O[1]/o,N*1.5-.45]),V,N,7+Object.keys(bo).indexOf(s.name),.91,0);m(Z(we(j,D),0,0),Z(It(j,D),1,0),Z(we($,D),0,1),Z(It($,D),1,1))}let I=(C,D)=>v([2*o*C,2*o*D,r*R],Me([C,D,.45]),C+.5,D+.5,6,.98,0);m(I(-.5,-.5),I(.5,-.5),I(-.5,.5),I(.5,.5))}if(n<4)for(let R of p){if(g(R),n===3&&R.order===2||n===2&&R.order===3){let $=R.points[0],Z=R.points.at(-1),O=Me(we(Z,$)),V=fe(Me(cs(O,vn)),R.radii[0]),N=v(It($,V),vn,0,0,0,1,0);v(we($,V),vn,1,0,0,1,0),v(Z,vn,.5,1,0,1,0),v(It($,[0,0,R.radii[0]]),V,0,0,0,1,0),v(we($,[0,0,R.radii[0]]),V,1,0,0,1,0),a.push(N,N+1,N+2,N+3,N+4,N+2)}if(n!==3||R.order!==2)continue;let I=R.points.at(-1),C=Math.atan2(I[1],I[0]),D=(c?.429:f?.53:.637)*o*(c?1-.62*I[2]/r:1),j=It(I,zt(C,-D*.485,-D*.65));M(j,zt(C,D*.58,D*1.53),zt(C+po/2,D,0),0,6,.94,!1),M(It(j,zt(C,-D*.5,D*.8)),zt(C,D*1.81,D*.12),zt(C+po/2,D*.91,D*.38),.14,6,.91,!1),!c&&!f&&(M(It(j,zt(C+1.1,D*.46,.31*D)),zt(C+.41,D*.88,D*1.12),zt(C-.46,D*.87,0),.22,6,1,!1),M(It(j,zt(C-.92,D*.54,D*.63)),zt(C-1.4,.91*D,.57*D),zt(C-.27,D*.83,-.3*D),0,6,.95,!1))}for(let R=0;n<3&&R<b.length;R++){let{p:I,sprays:C}=b[R],D=n===2?3:n===1?Math.min(5,C.length):C.length;for(let j=0;j<D;j++){let{forward:$,across:Z,bend:O,gain:V,tile:N}=C[j],L=n===2?1.079:n===1?1.037:1;M(I,fe($,L),fe(Z,n===2?1.32:L),O,k===2?k+N:k,V,n===0&&j<4)}}let S=u.length/11;if(S>65535)throw new RangeError("Oversized tree mesh");let z=new Float32Array(S*7),_=new Int8Array(z.buffer);for(let R=0;R<S;R++){let I=R*11,C=R*28;for(let D=0;D<3;D++)z[7*R+D]=u[I+D],_[C+12+D]=Math.round(u[I+3+D]*127);_[C+15]=Math.round(u[I+10]*127),z[7*R+4]=u[I+6],z[7*R+5]=u[I+7],_[C+24]=u[I+8],_[C+25]=Math.min(255,Math.round(u[I+9]*192))}return{data:z,indices:new Uint16Array(a)}}var ha=s=>"rgb("+s.map(Math.round).join(",")+")";function D0(s,n){let r=mo(n?1729:914),o=s.canvas.width,i=s.createImageData(o,o),c=Float32Array.from({length:256*256},()=>r());function f(p,b,u,a){p*=u,b*=a;let v=Math.floor(p),m=Math.floor(b),g=(M,k)=>c[(M&u-1)+((k&a-1)<<8)];return((1-p+v)*g(v,m)+(p-v)*g(v+1,m))*(1-b+m)+((1-p+v)*g(v,m+1)+(p-v)*g(v+1,m+1))*(b-m)}let d=new Float32Array(o);for(let p=0;p<o;p++){for(let b=0;b<o;b++){let u=b/o,a=p/o,v=u+.044*f(u,a,8,4)+.013*f(u,a,32,16)+.003*f(u,a,128,32),m=a+.013*f(u,a,8,16),g=Math.abs(f(v,m,32,8)-.48),M=f(v,m,64,16),k=.5+.5*Math.tanh((M-.43)*11),S=f(v,m,128,32),z=f(u,m,16,128);d[b]=n?.81+.16*z-.52*Math.max(0,1-g*5)*Math.pow(S,2)-.51*Math.max(0,z-.74)*3.6:.22+.185*f(v,m,8,4)+.315*Math.min(1,g*7)+.167*k+.18*S+.129*(r()-.5)}for(let b=0;b<o;b++){let u=4*(b+p*o);i.data[u]=d[b]*255,i.data[u+1]=f(b/o,p/o,16,32)*255,i.data[u+2]=128+260*(d[(b+1)%o]-d[(b+o-1)%o]),i.data[u+3]=255}}s.putImageData(i,0,0)}function C0(s,n){let r=mo(751*n+331),o=n===5,i=n===4,c=Math.PI*2,f=(b,u,a,v,m,g)=>{s.lineWidth=m,s.strokeStyle=g,s.beginPath(),s.moveTo(b,u),s.lineTo(a,v),s.stroke()},d="rgb(87,76,48)";function p(b,u,a,v,m){let g=v*Math.cos(a),M=v*Math.sin(a),k=o?.081:i?.125:.24+r()*.16,S=g*k,z=M*k,_=m*(.59+r()*.64);s.fillStyle=ha([_*(.86+r()*.259),_,_*(.73+r()*.53)]),s.beginPath(),s.moveTo(b,u),s.quadraticCurveTo(b+g*.17-z*1.69,u+M*.17+S*1.69,b+g,u+M),s.quadraticCurveTo(b+g*.4+z*1.39,u+M*.4-S*1.39,b,u),s.fill(),!o&&v>9&&(f(b,u,b+g*.78,u+M*.78,.61,"rgba(248,251,147,.44)"),s.fillStyle="rgba(18,30,19,.21)",s.beginPath(),s.moveTo(b,u),s.lineTo(b+g,u+M),s.quadraticCurveTo(b+g*.4+z*1.39,u+M*.4-S*1.39,b,u),s.fill())}for(let b=0;b<16;b++){let u=b/16,a=128+Math.sin(u*6)*5,v=u*226,m=128+Math.sin((b+1)/16*6)*5,g=(b+1)/16*226;f(a,v,m,g,3.3-2.8*u,d);let k=(b%2===0?1:-1)*(o?.87:1)*Math.min(103,(b===15?13:59+45*r())*Math.sin(.4+u*2.37)),S=Math.min(220-v,o?49:32+35*r()),z=o?17:10;for(let _=0;_<z;_++){let R=_/z,I=a+k*R,C=v+S*R*R*.34+S*.66*R,D=a+k*(R+1/z),j=v+S*(R+1/z)*(.66+.34*(R+1/z));f(I,C,D,j,1.6-R,d);let $=_%2===0?1:-1,Z=Math.atan2(j-C,D-I)+$*(.39+.74*r()),O=o?16+10*r():9+11*r(),V=D+Math.cos(Z)*O*.7,N=j+Math.sin(Z)*O*.7;o||f(D,j,V,N,.93,d);let L=165+r()*38+15*R;for(let B=0;B<(o?3:6);B++){let Q=B*.16,nt=B%2===0?1:-1;p(D+(V-D)*Q,j+(N-j)*Q,Z+nt*r()*(o?.55:1.26),O*(.57+.46*r()),L)}}}for(let b=0;b<21;b++)p(125+r()*10,220+r()*8,c*r(),9+r()*9,201)}function L0(s,n){let r=mo(193885);function o(u,a,v,m){for(let g=0;g<48;g++){let M=r()*6.283,k=r()**.64*v,S=m*(.61+r()*.643)-Math.sin(M)*k*.86;s.fillStyle=ha([S*.99,S,S*.98]),s.beginPath(),s.ellipse(u+Math.cos(M)*k,a+Math.sin(M)*k,v*(.09+r()*.21),v*(.102+r()*.206),M,0,6.2832),s.fill()}}if(!n){for(let u=0;u<46;u++){let a=u*2.39996,v=82*Math.sqrt(u/46)*(.8+.24*r());o(128+Math.cos(a)*v,128+Math.sin(a)*v,21+r()*12,169+r()*38)}return}let{branch:i,shoots:c,r:f,h:d}=n,p=u=>128+u[0]*96/f,b=u=>(u[2]/d+.03)*220;s.strokeStyle="rgb(129,88,81)";for(let{points:u,radii:a,order:v}of i)if(!(v===1||v>2)){s.beginPath();for(let m of u)s.lineTo(p(m),b(m));s.lineWidth=Math.max(1.6,a[0]*99/f),s.stroke()}for(let{p:u,sprays:a}of c){let v=a[0].forward,m=Math.hypot(...v)*92/f;o(p(u)+v[0]*38/f,b(u)+v[2]*90/d,m*.73,139+58*u[2]/d+r()*26)}}function da(s,n){let r=n?128:256,o=document.createElement("canvas");o.width=o.height=r;let i=o.getContext("2d",{willReadFrequently:!0}),c=s.createTexture(),f=s.TEXTURE_2D_ARRAY;s.bindTexture(f,c);let d=Object.keys(bo);s.texStorage3D(f,1+Math.log2(r),s.RGBA8,r,r,d.length+7);for(let p=0;p<d.length+7;p++){i.setTransform(r/256,0,0,r/256,0,0),i.clearRect(0,0,256,256),p<2?D0(i,p===1):p<6?C0(i,p):L0(i,p===6?null:Do(d[p-7],0));let b=i.getImageData(0,0,r,r).data;for(let u=0;u<b.length;u+=4){let a=b[u+3]/255;b[u]*=a,b[u+1]*=a,b[u+2]*=a}s.texSubImage3D(f,0,0,0,p,r,r,1,s.RGBA,s.UNSIGNED_BYTE,b)}return s.generateMipmap(f),s.texParameteri(f,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(f,s.TEXTURE_MAG_FILTER,s.LINEAR),s.bindTexture(f,null),c}var pr=64,Ye=s=>Math.floor(s/pr),ma=(s,n)=>Ye(s)+Ye(n)*1024,mr=Object.keys(bo),vo=13,hs=mr.length*Oe;function q0(s,n,r){let o=new Map,i=lr(n,r,s).routes;for(let c of r)for(let[,f,d]of s.gardens[c].ways)i.push({width:f,points:d});for(let{width:c,points:f}of i){let d=c*.5+.21;for(let p=1;p<f.length;p++){let[b,u]=f[p-1],[a,v]=f[p],m=a-b,g=v-u,M={a:b,b:u,dx:m,dy:g,sq:Math.max(.01,m*m+g*g),margin:d*d};for(let k=Ye(Math.min(b,a)-d);k<=Ye(Math.max(b,a)+d);k++)for(let S=Ye(Math.min(u,v)-d);S<=Ye(Math.max(u,v)+d);S++){let z=k+1024*S;o.has(z)||o.set(z,[]),o.get(z).push(M)}}}return(c,f)=>{let d=o.get(ma(c,f));if(!d)return!1;for(let{a:p,b,dx:u,dy:a,sq:v,margin:m}of d){let g=Math.max(0,Math.min(1,((c-p)*u+(f-b)*a)/v));if((c-p-g*u)**2+(f-b-g*a)**2<m)return!0}return!1}}function ba(s,n,r,o,i,c,f){if(n>=2026)return;let d=q0(s.plan,n,r),p=new Map,b=new Set;for(let{key:u,rows:a,form:v}of s.groups){let m=De.get(u);if(!m)continue;let[g,M,k,S,z]=m,[_,R]=bo[g],I=mr.indexOf(g);for(let C of a){let D=16*C;if(n<o[D+11]||n>=o[D+15])continue;let j=o[D],$=o[D+1],Z=o[D+2],O=!c(C)[6].startsWith("green-");if(i.level(j,$)<=.18||O&&(d(j,$)||!f.free(j,$,0))){b.add(C);continue}let V=_o(C),N=_o(C+8712)-.5,L=M*o[D+4],B=v.top*o[D+6],Q=o[D+3]+(V-.5)*.93,nt=I*Oe+Math.floor(V*Oe),W=L/R,rt=B/_,st=[j,$,Z,C,Math.cos(Q),Math.sin(Q),W,rt,k*Math.sqrt(o[D+8])*(1+.31*N),S*Math.sqrt(o[D+9])*(1+.17*N),z*Math.sqrt(o[D+10])*(1-.24*N),N],ot=ma(j,$),at=p.get(ot);at||(at={x:(Ye(j)+.5)*pr,y:(Ye($)+.5)*pr,low:Z,high:Z,rows:[]},p.set(ot,at)),at.low=Math.min(at.low,Z-1),at.high=Math.max(at.high,Z+1.16*B),at.rows.push({x:j,y:$,z:Z+B*.52,radius:Math.hypot(B*.62,L*1.38),scale:(.88+.24*_o(C+201))*Math.min(1.21,.56+B*.036),batch:nt,data:st})}}return{blocks:Array.from(p.values()),omitted:b}}var ur=[22,50,87,195];function U0(s,n,r){let o=s/(n*(r?.74:1));for(let i=0;i<ur.length;i++){let c=o/ur[i];if(c<=.946)return i;if(c<1.054)return i+(c-.946)/.108}return ur.length}function N0(s,n,r,o,i,c){let f=[],d=0;function p(k,S,z){let _=k*hs+(k===4?S.batch-S.batch%Oe:S.batch);(f[_]??=[]).push(S.data,z),d++}let[b,u,a]=n.eye,v=c&&a<110;for(let k of s.blocks){let{x:S,y:z,low:_,high:R,rows:I}=k;if(i){let C=1.42*i.span+165;if(Math.abs(S-i.centre[0])>C||Math.abs(z-i.centre[1])>C)continue}else if(!Number.isFinite(r(n,S,z,(_+R)*.5,Math.hypot(65,(R-_)*.5))))continue;for(let C of I){if(!i&&!Number.isFinite(r(n,C.x,C.y,C.z,C.radius)))continue;let D=Math.sqrt((b-C.x)**2+(u-C.y)**2+(a-C.z)**2);if(!i&&v&&D>780)continue;let j=U0(D,C.scale,o);if(i)p(Math.max(i.span>490?4:2,Math.round(j)),C,1);else{let $=Math.floor(j),Z=1-(j-$);p($,C,Z),Z<1&&p($+1,C,-Z)}}}let m=new Float32Array(d*vo),g=[],M=0;for(let k=0;k<f.length;k++){if(!f[k])continue;let S=f[k];g.push({index:k,first:M,count:S.length/2});for(let z=0;z<S.length;z+=2){let _=M++*vo;m.set(S[z],_),m[_+vo-1]=S[z+1]}}return{ranges:g,packed:m}}var ua=`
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
}`,pa=`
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
`,O0=`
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
}`,ds=class{constructor(n,r,o,i){let{header:c,lens:f,air:d,shadowLight:p}=i;this.gl=n,this.compact=o,this.meshes=new Map,this.stems=new Map;try{this.main=new r(n,c+f+ua,c+f+d+p+uo+pa+O0),this.shadow=new r(n,c+`#define SHADOW
`+f+ua,c+pa+"void main(){surfaceColour();}"),this.sprays=da(n,o),this.instances=n.createBuffer()}catch(b){throw this.dispose(),b}}mesh(n){if(this.meshes.has(n))return this.meshes.get(n);let r=this.gl,o=n%hs;this.stems.has(o)||this.stems.set(o,Do(mr[Math.floor(o/Oe)],o%Oe));let i=this.stems.get(o),{data:c,indices:f}=fs(i,Math.floor(n/hs)),d=r.createVertexArray(),p=r.createBuffer(),b=r.createBuffer();r.bindVertexArray(d),r.bindBuffer(r.ARRAY_BUFFER,p),r.bufferData(r.ARRAY_BUFFER,c,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,b),r.bufferData(r.ELEMENT_ARRAY_BUFFER,f,r.STATIC_DRAW);for(let a=0;a<8;a++)r.enableVertexAttribArray(a);r.vertexAttribPointer(0,3,r.FLOAT,!1,28,0),r.vertexAttribPointer(1,4,r.BYTE,!0,28,12),r.vertexAttribPointer(2,2,r.FLOAT,!1,28,16),r.vertexAttribPointer(3,2,r.UNSIGNED_BYTE,!1,28,24);for(let a=4;a<8;a++)r.vertexAttribDivisor(a,1);let u={vao:d,points:p,elements:b,count:f.length};return this.meshes.set(n,u),u}draw(n,r,o,i,{shadow:c=!1,picking:f=!1,moving:d=!1,selected:p=0,pixel:b}={}){let u=this.gl,a=c?this.shadow:this.main,v=f?o.trees:N0(n,r,i,this.compact,c?o:null,d);if(!c&&!f&&(o.trees=v,v.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!v?.packed.length)return!1;a.use(r,o.centre,o.span),c||(o.street.bind(a),a.sampler("shade",3,o.shadows.depth),u.uniform1i(a.at("picking"),Number(f)),u.uniform1i(a.at("selected"),p),f&&u.uniform2fv(a.at("pickPixel"),b),u.uniform1f(a.at("clockTime"),v.time)),u.activeTexture(u.TEXTURE10),u.bindTexture(u.TEXTURE_2D_ARRAY,this.sprays),u.uniform1i(a.at("sprays"),10),u.bindBuffer(u.ARRAY_BUFFER,this.instances),u.bufferData(u.ARRAY_BUFFER,v.packed,u.STREAM_DRAW);for(let{index:m,first:g,count:M}of v.ranges){let{vao:k,count:S}=this.mesh(m);u.bindVertexArray(k),u.bindBuffer(u.ARRAY_BUFFER,this.instances);for(let z=0;z<3;z++)u.vertexAttribPointer(4+z,4,u.FLOAT,!1,4*vo,g*vo*4+z*16);u.vertexAttribPointer(7,1,u.FLOAT,!1,4*vo,g*vo*4+48),u.drawElementsInstanced(u.TRIANGLES,S,u.UNSIGNED_SHORT,0,M)}return u.bindVertexArray(null),v.ranges[0].index<hs&&!!v.time}dispose(){let n=this.gl;for(let{vao:r,points:o,elements:i}of this.meshes.values())n.deleteVertexArray(r),n.deleteBuffer(o),n.deleteBuffer(i);this.meshes.clear(),this.stems.clear(),this.main&&n.deleteProgram(this.main.program),this.shadow&&n.deleteProgram(this.shadow.program),this.sprays&&n.deleteTexture(this.sprays),this.instances&&n.deleteBuffer(this.instances)}};function us(s,n){let r=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0],i=s.length/7;for(let b=0;b<s.length;b+=7)for(let u=0;u<3;u++)r[u]=Math.min(r[u],s[b+u]),o[u]=Math.max(o[u],s[b+u]);let c=o.map((b,u)=>b-r[u]),f=Math.max(...c),d=new Float32Array(s.length+42);d.set(s);for(let b=0;b<s.length;b+=7)for(let u=0;u<3;u++)d[b+u]=(2*d[b+u]-r[u]-o[u])/f;let p=s.length;for(let[b,u]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])d.set([b,u,-c[2]/f-.002,0,0,0,-1],p),p+=7;return{vertices:d,count:i,angle:n}}function va(s,n){let[r,,o,i,c]=De.get(s),f=Do(r,Math.floor(_o(n)*Oe)),{data:d,indices:p}=fs(f,0),b=new Uint8Array(d.buffer),u=[],a=mo(n+4127),v=f.narrow?[.77,.74,.69]:[.362,.299,.238];for(let M of p){if(b[28*M+24]>=2)continue;let k=7*M,S=Math.max(-.025,d[k+2]),z=b[28*M+25]/192;u.push(d[k],d[k+1],S,v[0]*z,v[1]*z,v[2]*z,.02)}let m=f.pine||f.spruce,g=m?6:5;for(let{p:M,sprays:k}of f.shoots)for(let{forward:S,across:z,bend:_,gain:R}of k){let I=(j,$,Z=0)=>{let O=M.map((V,N)=>V+S[N]*j+z[N]*$);return O[2]=Math.max(.05,O[2]+Z-_*j*j),O},C=(j,$)=>u.push(...j,o*$,i*$,c*$,.015),D=R*(.63+.49*M[2]/f.h+.17*Math.hypot(M[0],M[1])/f.r);C(I(0,-.021),.52),C(I(0,.021),.52),C(I(1,0),.81);for(let j=0;j<2*g;j++){let $=.08+j*.74/(2*g),O=(j%2===0?1:-1)*(m?.56:.78)*(.67+.46*a())*Math.sin(.66+2.42*$),V=m?.071:f.droop?.09:.123,N=$+(m?.074:.116),L=(a()-.53)*.23,B=I($,0),Q=I(N-V,O*.52,L),nt=I(N+V,O*.52,L+.062),W=I(N+.126,O,L+.025),rt=D*(.68+.43*a());C(B,rt*.8),C(Q,rt),C(nt,rt*.96),C(Q,rt),C(nt,rt*.96),C(W,rt*1.24)}}return us(u,24)}var ft={matte:0,iron:1,glass:2,blade:3,wood:4},Ke=10,br=([s,n,r],[o,i,c])=>[s-o,n-i,r-c],vr=([s,n,r],[o,i,c])=>[n*c-r*i,r*o-s*c,s*i-n*o],yr=s=>{let n=Math.hypot(...s)||1;return[s[0]/n,s[1]/n,s[2]/n]};function Et(s,n){return[s[0]*n,s[1]*n,s[2]*n]}var Ut=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(n,r,o,i,c=ft.matte,f=i){let d=yr(vr(br(r,n),br(o,n)));this.vertices.push(...n,...d,...i,c,...r,...d,...i,c,...o,...d,...f,c)}quad(n,r,o,i,c,f){this.triangle(n,r,o,c,f),this.triangle(n,o,i,c,f)}box(n,r,o,i){let c=f=>[n[0]+((f&1)-.5)*r[0],n[1]+((f>>1&1)-.5)*r[1],n[2]+((f>>2&1)-.5)*r[2]];for(let[f,d,p,b]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(c(f),c(d),c(p),c(b),o,i)}tube(n,r,o,i,c,f=ft.matte,d=8){let p=yr(br(r,n)),b=yr(vr(Math.abs(p[2])>.94?[0,1,0]:[0,0,1],p)),u=vr(p,b),a=(v,m,g)=>{let M=(g+.5)*2*Math.PI/d,k=m*Math.cos(M),S=m*Math.sin(M);return[v[0]+k*b[0]+S*u[0],v[1]+k*b[1]+S*u[1],v[2]+k*b[2]+S*u[2]]};for(let v=0;v<d;v++){let m=a(n,o,v),g=a(n,o,v+1),M=a(r,i,v+1),k=a(r,i,v);o>0&&this.triangle(m,g,M,c,f),i>0&&this.triangle(m,M,k,c,f)}}turn(n,r,o,i=10){for(let c=1;c<o.length;c++){let[f,d]=o[c-1],[p,b,u,a]=o[c];this.tube([n,r,f],[n,r,p],d,b,u,a,i)}}};function j0([s,n],r){let o=Math.cos(r),i=Math.sin(r);return(c,f)=>[s+c*o-f*i,n+c*i+f*o]}function B0(s,n,r,o){let i=j0(s,n),c=r/2,f=o/2;return[i(-c,-f),i(c,-f),i(c,f),i(-c,f)]}var V0={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function $0(s,[n,r,o],i,c,f,d){let p=i/2,b=c/2,u=o+f,a=[n-p,r-b,o],v=[n+p,r-b,o],m=[n+p,r+b,o],g=[n-p,r+b,o],M=Math.max(0,p-b*.81),k=[n-M,r,u],S=[n+M,r,u];s.quad(a,v,S,k,d,ft.iron),s.triangle(v,m,S,Et(d,.92),ft.iron),s.quad(m,g,k,S,d,ft.iron),s.triangle(g,a,k,Et(d,.92),ft.iron),s.box([n,r,o-.07],[i,c,.14],d,ft.iron),s.box([n,r,u],[M*2+.09,.096,.073],Et(d,1.08),ft.iron)}var gr={key:"house-w1185575013",source:[683.515,-327.275],extent:[4.8,4.42],triangles:84};function G0(s){let n=Pt["T16.11"],r=Pt["T16.12"],o=gr.source,i=-.59967,c=new Ut,{stone:f,chalk:d,plaster:p,tin:b,panes:u,wood:a}=V0;c.box([0,0,-.116],[n,r,1.145],f),c.box([0,0,1.977],[n-.13,r-.13,3.05],Et(p,.93)),c.box([0,0,3.47],[n+.08,r+.08,.22],d);for(let v of[-1,1]){for(let m=-2;m<=2;m++){let g=m*2.15,M=v*r/2;if(v===1&&m===0){c.box([g,M,1.29],[1.56,.19,2.38],d),c.box([g,M+.075,1.25],[1.34,.12,2.22],Et(a,.69),ft.wood),c.box([g,M+.162,.066],[1.63,.406,.229],f);continue}c.box([g,M,1.904],[1.17,.169,1.846],d),c.box([g,M+v*.087,1.898],[.961,.033,1.626],u),c.box([g,M+v*.106,1.898],[.044,.051,1.663],p),c.box([g,M+v*.105,2.149],[1.065,.044,.061],p),c.box([g,M+v*.105,1.022],[1.363,.171,.102],d)}for(let m of[-1,0,1]){let g=v*n/2;c.box([g,m*2.395,1.9],[.16,1.16,1.82],d),c.box([g+v*.08,m*2.395,1.9],[.029,.934,1.592],u),c.box([g+v*.107,m*2.395,1.9],[.035,.059,1.62],p)}}return $0(c,[0,0,3.693],n+.69,r+.69,1.757,b),c.box([1.98,.94,5.235],[.664,.68,1.923],f),c.box([1.98,.94,6.143],[.808,.82,.16],p),{...gr,centre:o,angle:i,floor:rs(s,o),walls:[B0(o,i,n+.28,r+.28)],data:c.data}}var yn=new Map([[gr.key,G0]]);var ms=[628,-492,316,440],Ze=2,ya=s=>Math.max(0,Math.min(1,s));function xr([s,n,r,o]){let i=document.createElement("canvas");i.width=r*Ze,i.height=o*Ze;let c=i.getContext("2d",{willReadFrequently:!0});return c.setTransform(Ze,0,0,Ze,-s*Ze,-n*Ze),c.lineJoin=c.lineCap="round",c}function ga(s,n,r){let o=xr(r);return o.drawImage(s,...n.origin,...n.grid.map(i=>(i-1)*n.cell)),o.getImageData(0,0,o.canvas.width,o.canvas.height).data}function xa(s,n,r,o,i,c,f){let[d,p,b,u]=c,a=xr(c),v=xr(c),{plan:m,forms:g,meta:M}=s,k=n.positions;function S(O){a.beginPath();for(let[V,N]of O)a.lineTo(V,N)}let z={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let O of n.gardens)for(let[V,N]of m.gardens[O].plots)S(N),a.fillStyle=z[V]?`rgb(${z[V]},0,0)`:"blue",a.fill();for(let O of n.gardens)for(let[,V,N]of m.gardens[O].ways)S(N),a.globalCompositeOperation="destination-over",a.strokeStyle="lime",a.lineWidth=V+2.6,a.stroke(),a.globalCompositeOperation="source-over",a.strokeStyle="blue",a.lineWidth=V+.5,a.stroke();let _=new Map;for(let O=1;O<=M.count;O++){let V=O*16;if(r<k[V+11]||r>=k[V+15])continue;let N=k[V],L=k[V+1],B=o(O),Q=B[0],nt=g.get(Q);if(!nt||B[6]==="navigation"||Q==="reed")continue;let W=nt.radius*Math.max(k[V+4],k[V+5])+6;if(N+W<d||N-W>d+b||L+W<p||L-W>p+u)continue;if(["tree","garden","grove","avenue"].includes(B[6])||["garden-lime","orchard-apple","garden-spruce"].includes(Q)){let pt=Math.max(.35,k[V+4]*.24);v.fillStyle="rgba(0,255,0,.62)",v.beginPath(),v.arc(N,L,3+pt,0,7),v.fill(),a.fillStyle="blue",a.beginPath(),a.arc(N,L,pt,0,7),a.fill();continue}if(!_.has(Q)){let pt=1/0,Ft=1/0,kt=-1/0,$t=-1/0,dt=nt.data;for(let Gt=0;Gt<dt.length;Gt+=4)pt=Math.min(pt,dt[Gt]),Ft=Math.min(Ft,dt[Gt+1]),kt=Math.max(kt,dt[Gt]),$t=Math.max($t,dt[Gt+1]);_.set(Q,[pt,Ft,kt-pt,$t-Ft])}let[rt,st,ot,at]=_.get(Q);if(ot*k[V+4]>80||at*k[V+5]>80){a.save(),a.translate(N,L),a.rotate(k[V+3]),a.fillStyle=a.strokeStyle="blue",a.lineWidth=.6;let pt=nt.data;for(let Ft=0;Ft<pt.length;Ft+=12){a.beginPath();for(let kt=Ft;kt<Ft+12;kt+=4)a.lineTo(pt[kt]*k[V+4],pt[kt+1]*k[V+5]);a.closePath(),a.fill(),a.stroke()}a.restore();continue}let bt=(pt,Ft,kt)=>{pt.save(),pt.translate(N,L),pt.rotate(k[V+3]),pt.fillStyle=kt,pt.fillRect(rt*k[V+4]-Ft,st*k[V+5]-Ft,ot*k[V+4]+2*Ft,at*k[V+5]+2*Ft),pt.restore()};a.globalCompositeOperation="destination-over",bt(a,1.1,"lime"),a.globalCompositeOperation="source-over",bt(a,.28,"blue");let ut={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[Q];ut&&bt(v,5,`rgb(${ut},0,0)`)}let R=a.canvas.width,I=a.canvas.height,C=a.getImageData(0,0,R,I).data,D=v.getImageData(0,0,R,I).data,[j,$]=n.covers.map(O=>i.get(O)),Z=O=>j[O]+($[O]-j[O])*n.blend;return(O,V)=>{let N=Math.floor((O-d)*Ze),L=Math.floor((V-p)*Ze);if(N<0||N>=R||L<0||L>=I)return;let B=4*(N+L*R);if(C[B+2])return;let Q=f?.(O,V);if(Q==="sealed")return;let nt=n.surface.level(O,V);if(nt<.28)return;let W=ya(1-nt/3),rt=D[B+1]/255,st=D[B]/255,ot=Q==="yard"?z.yard:C[B],at=C[B+1]/255,bt=Z(B+1)-Z(B);if(!ot&&(bt<4||Z(B)>145))return;let ut=.5+.24*Math.sin(.63*O+.26*V+Math.sin(V))+.17*Math.sin(1.43*V-.76*O)+.09*Math.cos(3*O+V),Ft=st?"waste":ot===120?"lawn":ot===40||ot===80?"garden":ot||at?"yard":W>.1?"bank":"meadow",[kt,$t,dt]=X0[Ft],Gt=dt*(.18+.82*ut)*(1-.55*rt)*(1-.77*at)*(1-.94*st)*(ot?1:ya(bt/14));return{type:Ft,density:Gt,wet:W,wear:at,shade:rt,disturbed:st,low:kt,high:$t,patch:ut}}}var X0={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function wa(s,n,r){let o=Math.imul(s,73856093)^Math.imul(n,19349663)^Math.imul(r,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function wr({grid:s,origin:n,cell:r},o,i,c){let f=(i-n[0])/r,d=(c-n[1])/r,p=Math.floor(f)+s[0]*Math.floor(d),b=f%1,u=d%1,a=v=>Math.max(0,o[p+v]);return a(0)*(1-Math.max(b,u))+a(s[0]+1)*Math.min(b,u)+a(b>u?1:s[0])*Math.abs(b-u)}var H0=`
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
}`,W0=`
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
}`;function Y0(){let s=document.createElement("canvas");s.width=s.height=64;let n=s.getContext("2d");for(let r=0;r<11;r++){let o=4+r*5.5,i=wa(r,1,7)*29;n.beginPath(),n.moveTo(20+r*2,64),n.quadraticCurveTo(o,30,o,i),n.quadraticCurveTo(o+3,30,26+r*2,64),n.fill()}return s}var te=8;function K0(s,n){let r=1/0,o=1/0,i=-1/0,c=-1/0;for(let f=0;f<n*8;f+=8)r=Math.min(r,s[f]),i=Math.max(i,s[f]),o=Math.min(o,s[f+1]),c=Math.max(c,s[f+1]);return[r,o,i,c]}function Z0([s,n,r,o],i,c,f){let d=Math.max(0,s-i,i-r),p=Math.max(0,n-c,c-o);return d*d+p*p<=(f+.01)**2}var ps=class{tiles=new Map;constructor(n,r,o,i,c,f){this.gl=n,this.program=r,this.habitat=i,this.meta=c,this.surface=f,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=o(n,Y0())}tile(n,r){let o=n+","+r;if(this.tiles.has(o))return this.tiles.get(o);let i=this.gl,c=[],f=0,d=this.mobile?8:18;for(let v=0;v<d;v++){for(let m=0;m<te*te;m++){let g=n*te+m%te,M=r*te+Math.floor(m/te),k=$=>wa(g,M,v*7+$),S=g+k(1),z=M+k(2),_=this.habitat(S,z);if(!_||k(3)>=_.density)continue;let R=wr(this.meta,this.surface.values,S,z);if(R<.22)continue;let I=_.type==="meadow"||_.type==="bank"||_.type==="waste",C=k(4),D=_.type==="bank"&&C<.55?7:I&&C<.018?6:I&&C<.16?5:C>.86?4:Math.floor(k(5)*4),j=_.low+(_.high-_.low)*(.54*_.patch+.46*k(6));c.push(S,z,R-.012,j,k(0),D,_.wet,_.disturbed)}v===(this.mobile?1:3)&&(f=c.length/8)}let p=i.createVertexArray(),b=i.createBuffer();i.bindVertexArray(p),i.bindBuffer(i.ARRAY_BUFFER,b),i.bufferData(i.ARRAY_BUFFER,new Float32Array(c),i.STATIC_DRAW);for(let v=0;v<2;v++)i.enableVertexAttribArray(v),i.vertexAttribPointer(v,4,i.FLOAT,!1,32,v*16),i.vertexAttribDivisor(v,1);let u=f?K0(c,f):null,a={vao:p,buffer:b,middle:f,bounds:u,count:c.length/8,tx:n,ty:r};return this.tiles.set(o,a),a}draw(n,r){let o=this.gl,i=this.program,[c,f]=this.ranges;i.use(n,r.centre,r.span),r.street.bind(i),i.sampler("shade",3,r.shadows.depth),i.sampler("blades",5,this.card),o.uniform1f(i.at("time"),performance.now()*.001),o.uniform2fv(i.at("ranges"),this.ranges);let[d,p]=n.eye,b=(a,v)=>Math.hypot((a+.5)*te-d,(v+.5)*te-p);for(let[a,v]of this.tiles)b(v.tx,v.ty)>f+18&&this.drop(a,v);let u=!1;for(let a=Math.floor((d-f)/te);a<=Math.floor((d+f)/te);a++)for(let v=Math.floor((p-f)/te);v<=Math.floor((p+f)/te);v++){let m=b(a,v);if(m>f+6)continue;let g=(a+.5)*te-d,M=(v+.5)*te-p,k=Math.abs(g*n.right[0]+M*n.right[1]),S=g*n.forward[0]+M*n.forward[1];if(Math.abs(n.forward[2])<.5&&k>n.horizontal*(S+12)+7)continue;let z=this.tile(a,v);z.count&&(o.bindVertexArray(z.vao),m<c+6&&(o.uniform1i(i.at("card"),0),o.drawArraysInstanced(o.TRIANGLES,0,this.mobile?108:180,z.count),u=!0),m>c*.68-6&&z.bounds&&Z0(z.bounds,d,p,f)&&(o.uniform1i(i.at("card"),1),o.drawArraysInstanced(o.TRIANGLES,0,6,z.middle)))}return o.bindVertexArray(null),u}drop(n,r){this.gl.deleteBuffer(r.buffer),this.gl.deleteVertexArray(r.vao),this.tiles.delete(n)}dispose(){for(let[n,r]of this.tiles)this.drop(n,r);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function Ma(s,n,r,o,i){return new s(n,r+o+i+H0,r+W0)}var Ta="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",J0={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},gn=[.125,.16,.17],ee=[.718,.686,.621],ka=[.71,.535,.248],Mr=[.252,.145,.082];function Q0(s){let n=[.861,.831,.736],r=14.866-.59;s.box([0,13.016,r],[18.2,.548,.928],n);for(let o of[r-.456,r+.456])s.box([0,13.291,o],[18.26,.105,.061],ee);for(let[o,i]of[...Ta].entries()){if(i===" ")continue;let c=(Ta.length-1-2*o)*.302,f=d=>[c+(.5-Number(d[0])/5)*.352,13.329,r-.277+Number(d[1])*.083];for(let d of J0[i].split("|")){let p=d.split(" ").map(f);for(let b=1;b<p.length;b++)s.tube(p[b-1],p[b],.033,.033,[.246,.188,.107],ft.iron,5)}}}var he={back:9.9,depth:1.36,halfWidth:1.46};function Tr(s){let n=new Ut,{back:r,depth:o,halfWidth:i}=he,c=Pt["T14.05"],f=Pt["T14.06"];for(let p=0;p<c;p++){let b=o-p*.242,u=(p+1)*f,a=2*(i-.042*p);n.box([0,r+b/2-.035,u-.117],[a,b,.19],Et(ee,.84+.034*p)),n.box([0,r+b/2,u-.018],[a+.025,b,.036],ee)}for(let p of[-1,1]){let b=p*.547;if(n.box([b,r+.04,1.52],[1.08,.12,1.91],Mr,ft.wood),n.box([p*1.14,r+.1,1.51],[.14,.2,2.025],ee),!!s){for(let u of[1.01,1.91])n.box([b,r+.119,u],[.85,.052,.654],Et(Mr,1.58),ft.wood),n.box([b,r+.146,u],[.74,.039,.546],Et(Mr,.75),ft.wood);n.box([p*.102,r+.141,1.464],[.071,.048,.29],ka,ft.iron),n.tube([p*.102,r+.16,1.464],[p*.102,r+.26,1.464],.035,.059,ka,ft.iron)}}let d=r+Pt["T14.04"];for(let p of[-1,1]){let b=p*1.676;n.quad([0,r-.08,3.126],[b,r-.08,2.708],[b,d,2.708],[0,d,3.126],gn,ft.iron),n.tube([b,r,2.718],[b,d,2.718],.073,.073,gn,ft.iron),n.tube([b,d,2.718],[0,d,3.135],.056,.056,Et(gn,1.52),ft.iron),n.tube([p*1.369,r+.01,2.065],[p*1.369,d-.16,2.687],.04,.04,gn,ft.iron)}return n.triangle([-1.66,d-.04,2.717],[0,d-.04,3.126],[1.66,d-.04,2.717],Et(gn,1.31),ft.iron),s&&Q0(n),n}var tl=2.02;function Aa(){let s=new Ut,n=Pt["T14.01"];for(let r=0;r<n;r++){let o=(r-(n-1)/2)*tl;s.box([o,12.1,.476],[1.43,.88,.475],ee),s.turn(o,12.1,[[.68,.653,ee],[.82,.658,ee],[.93,.567,ee],[1.02,.593,ee],[1.11,.563,ee],[11.65,.43,ee],[11.824,.578,ee],[12.35,.67,ee]],12),s.box([o,12.1,12.515],[1.44,1.44,.36],ee)}return s}var to=[620,-370,176,160],[xn,yo,Ea,Ar]=to,Bt=2.5,el=Math.SQRT1_2/Bt,Zt=Ea*Bt,go=Ar*Bt,Je=Zt*go,Er=s=>Math.min(1,Math.max(0,s)),Co=s=>{let n=Er(s);return n*n*(3-2*n)},bs=s=>Math.round(255*Er(s));function xo(s,n){let r=Math.floor((s-xn)*Bt),o=Math.floor((n-yo)*Bt);return r<0||o<0||r>=Zt||o>=go?-1:r+o*Zt}function kr(s,n,r,o=!1){let i=1/0,c=!1,f=s[o?s.length-1:0],d=f[0],p=f[1];for(let b=o?0:1;b<s.length;b++){let u=s[b][0],a=s[b][1],v=u-d,m=a-p,g=Er(((n-d)*v+(r-p)*m)/(v*v+m*m||1)),M=n-d-v*g,k=r-p-m*g;i=Math.min(i,M*M+k*k),o&&p>r!=a>r&&n<d+(r-p)*v/m&&(c=!c),d=u,p=a}return Math.sqrt(i)*(o&&!c?-1:1)}function vs(s,n,r){let o=Ea,i=0,c=Ar,f=0;for(let[a,v]of s)o=Math.min(o,a-xn-n),i=Math.max(i,a-xn+n),c=Math.min(c,v-yo-n),f=Math.max(f,v-yo+n);let d=Math.max(0,Math.floor(o*Bt)),p=Math.min(Zt,Math.ceil(i*Bt)),b=Math.max(0,Math.floor(c*Bt)),u=Math.min(go,Math.ceil(f*Bt));for(let a=b;a<u;a++)for(let v=d;v<p;v++)r(v+a*Zt,xn+(v+.5)/Bt,yo+(a+.5)/Bt)}function ol(s){let n=new Float32Array(Je).fill(10),r=[];for(let o of s){if(o.length<3)continue;let i=Ar,c=0;for(let[,f]of o)i=Math.min(i,f-yo),c=Math.max(c,f-yo);for(let f=Math.max(0,Math.floor(i*Bt));f<Math.min(go,Math.ceil(c*Bt));f++){r.length=0;let d=yo+(f+.5)/Bt,[p,b]=o[o.length-1];for(let[u,a]of o)b>d!=a>d&&r.push((p+(u-p)*(d-b)/(a-b)-xn)*Bt),p=u,b=a;r.sort((u,a)=>u-a);for(let u=1;u<r.length;u+=2){let a=Math.max(0,Math.floor(r[u-1])),v=Math.min(Zt,Math.ceil(r[u]));v>a&&n.fill(0,f*Zt+a,f*Zt+v)}}}for(let o of[1,-1]){let i=o*Zt;for(let c=1;c<go;c++){let f=o===1?c*Zt:Je-1-c*Zt;for(let d=0;d<Zt;d++){let p=f+d*o,b=Math.min(n[p],n[p-i]+1/Bt);d>0&&(b=Math.min(b,n[p-o]+1/Bt,n[p-i-o]+Math.SQRT2/Bt)),d+1<Zt&&(b=Math.min(b,n[p-i+o]+Math.SQRT2/Bt)),n[p]=b}}}return n}var Qe=1,nl=2;function Ra(s,n){let r=new Uint8Array(Je*4),o=new Uint8Array(Je),i=new Uint8Array(Je),c=new Float32Array(Je),f=ol(s.walls);vs(pn.points,0,(a,v,m)=>{let g=kr(pn.points,v,m,!0);if(g<=0||(s.level(v,m)??0)<.35)return;let M=4*a;c[a]=.46*Math.sin(v*1.03-m*.69)+.32*Math.sin(m*1.7+v*.72)+.22*Math.cos(v*3.1+m*2.7),r[M+1]=bs(.28+.047*c[a]),r[M+2]=255,r[M+3]=Math.round(128*Co(g/8))});function d(a,v,m){r[a]=Math.round(r[a]+(v-r[a])*m)}function p(a){let{points:v,cover:m}=a;vs(v,0,(g,M,k)=>{let S=g*4;if(!r[S+3])return;let z=kr(v,M,k,!0),_=Co((z+1.23*c[g])/(m==="bank"?6:3));m==="court"?d(S+1,110,_):d(S,bs((m==="bank"?.94:m==="worn"?.58:.8)+.15*c[g]),_)})}function b({points:a,width:v},m){let g=v*.5;vs(a,g+1.7,(M,k,S)=>{let z=M*4;if(!r[z+3])return;let _=kr(a,k,S),R=g-_,I=Co(.49+R*.71+.345*c[M]);if(m==="verge"){d(z,204,I);return}R>=-el&&(i[M]=Qe),d(z,0,Math.max(I,Co(.68+R*1.6)));let C=(m==="sand"?228:m==="foot"?189:158)+c[M]*13;d(z+1,C,I),m==="cart"&&(r[z+2]=bs(_/2.5))})}for(let a of[...rr].sort((v,m)=>v.priority-m.priority)){if(a===pn)continue;let{cover:v}=a;v==="cart"||v==="foot"||v==="sand"?b(a,v):p(a)}for(let a of s.verge)b(a,"verge");for(let a of s.ways)b(a,"sand");function u([a,v,m],g){let M=g?3.5+m:1.05+m;vs([[a,v]],M,(k,S,z)=>{let _=Math.hypot(a-S,v-z)-m,R=k*4;if(!(_>M||!r[R+3])){if(g){let I=Co(1-_/3.5);o[k]=Math.max(o[k],bs(I)),r[R]=Math.round(r[R]*(1-I*.68)),r[R+1]=Math.round(r[R+1]*(1-I*.67)),_<.62&&(i[k]|=nl)}else _<.28&&(i[k]|=Qe);f[k]=Math.min(f[k],Math.max(0,_)*(g?.83:1.86))}})}for(let a=0;a<Je;a++)f[a]<.51&&(i[a]=Qe);for(let a of s.stems)u(a,!0);for(let a of n)u(a,!1);for(let a=0;a<Je;a++){let v=a*4;if(!r[v+3]){i[a]=Qe;continue}let m=f[a];m<2.1&&(r[v]=Math.round(r[v]*Co(m/.93)),r[v+3]===128&&(r[v+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:r,shelter:o,blocked:i}}function Fa(s,n){let r=s.createTexture();if(!r)throw new Error("Surface texture unavailable");return s.bindTexture(s.TEXTURE_2D,r),s.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Zt,go,0,s.RGBA,s.UNSIGNED_BYTE,n.data),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),r}var sl=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${to.join(",")});
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))return vec4(0.);
  return textureLod(squareMap,q,0.);
}
`,Sa=sl+`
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
`;var qt=[.135,.151,.143],Nt=[.269,.246,.193],de=[.727,.687,.589],Ia=[.804,.772,.673],wo=[.232,.155,.106],{wood:Lo,glass:ys}=ft,vt=ft.iron,gs=1.029,xs=.815,qo={reach:.92,level:5.15,angle:1.139};function Rr(s){let n=new Ut;if(!s)return n.turn(0,0,[[-.14,.161,de],[.9,.13,de],[gs,0,qt]],6),n;n.turn(0,0,[[-.14,.175,de],[.085,.175,Et(de,.6)],[.124,.16,de],[.16,.158,Et(de,.86)],[.187,.142,Ia],[.763,.137,de],[.773,.14,Nt,vt],[.86,.14,qt,vt],[.87,.137,Nt,vt],[.92,.137,Ia],[.938,.149,qt,vt],[.971,.149,Nt,vt],[1.016,.057,qt,vt],[gs,0,Nt,vt]],8);for(let r of[-1,1])n.tube([r*.11,0,xs],[r*.175,0,xs],.029,.025,qt,vt,6);return n}function za(){let s=new Ut,n=(r,o)=>{let i=r*Math.PI/6,c=o*Math.PI/2+.785,f=.0096*Math.cos(c);return[(.064+f)*Math.cos(i),.0096*Math.sin(c),(.03+f)*Math.sin(i)]};for(let r=0;r<12;r++)for(let o=0;o<4;o++)s.quad(n(r,o),n(r,o+1),n(r+1,o+1),n(r+1,o),qt,vt);return s}function Pa(){let s=new Ut;return s.tube([-.51,0,0],[.51,0,0],.017,.017,qt,vt,5),s}function _a(){let s=new Ut;s.turn(0,0,[[-.18,.18,qt],[.14,.18,qt],[.21,.12,Nt],[.65,.105,qt],[.71,.077,Nt],[2.95,.048,qt],[3.22,.164,qt]]),s.turn(0,0,[[3.19,.25,qt],[3.25,.25,Nt],[3.68,.301,[.695,.72,.69],ys],[3.692,.347,qt],[3.742,.34,Nt],[3.938,.076,qt],[4.032,0,Nt]],4);for(let n of[-1,1])for(let r of[-1,1])s.tube([.175*n,.175*r,3.239],[.217*n,.217*r,3.68],.022,.025,qt,vt,4);return s}function Fr(s){let n=new Ut;n.turn(0,0,[[-.19,.166,wo],[.13,.16,qt,vt],[.23,.116,Nt,vt],[5.7,.079,wo,Lo],[5.82,.095,qt,vt],[5.85,0,Nt,vt]],s?10:6);let r=qo.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[r,0,5.89],[r,0,5.49]],i=(f,d)=>{for(let p=1;p<f.length;p++)n.tube(f[p-1],f[p],d,d,qt,vt,6)};if(i(o,.029),s){i([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),i([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let f of[.48,.63,2.1,5.13,5.64])n.tube([0,0,f],[0,0,f+.073],.135-f*.007,.135-f*.007,qt,vt,10)}let c=[.71,.737,.69];return n.turn(r,0,[[4.91,0,qt],[4.964,.088,Nt,vt],[5.044,.182,c,ys],[5.171,.206,c,ys],[5.271,.157,c,ys],[5.288,.237,qt,vt],[5.326,.24,Nt,vt],[5.379,.115,qt,vt],[5.485,.09,qt,vt],[5.516,0,Nt,vt]],s?12:6),n}function rl(s,n){let c=[.74,.695,.566],f=[.225,.231,.229],d=(p,b)=>{let u=p/8,a=Math.max(0,1-u*u*13);return[b,1.527*u,4.12+.032+.39*(1-u*u)+.19*a-.08*(-1.128-b)]};s.box([-1.128,0,4.12],[.103,3.292,.102],c,vt);for(let p=-8;p<8;p++){let b=d(p,-1.128),u=d(p+1,-1.128);s.quad(b,d(p,0),d(p+1,0),u,f,vt),s.tube(b,u,.043,.043,c,vt,6),n&&p%3===0&&s.tube(b,d(p,0),.015,.015,Nt,vt,4)}for(let p of[-1,1]){let b=p*1.29;if(s.box([-.55,b,4.12],[1.1,.106,.094],Nt,vt),s.box([-1.034,b,.633],[.214,.214,.59],de),s.tube([-1.034,b,.9],[-1.034,b,4.12],.07,.054,c,vt,8),s.tube([-1.034,b,3.54],[-1.034,.66*b,4.12],.028,.028,c,vt,6),s.tube([-1.034,b,3.54],[-.63,b,4.12],.028,.028,Nt,vt,6),!!n){for(let u of[.95,1.121,1.669,1.837,3.661,4.039])s.turn(-1.034,b,[[u-.058,.059,Nt],[u,.112,Nt,vt],[u+.038,.106,c,vt],[u+.075,.052,Nt,vt]],8);for(let[u,a,v]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=g=>{let M=g*Math.PI/6,k=v*(1.385-.069*g);return[-1.128,p*(u+k*Math.sin(M)),a-k*Math.cos(M)]};for(let g=0;g<15;g++)s.tube(m(g),m(g+1),.019,.019,c,vt,4)}s.tube([-1.128,0,4.12],[-1.128,p*.398,4.47],.025,.025,c,vt,5),s.tube([-1.128,p*.42,4.14],[-1.128,p*1.1,4.332],.02,.02,c,vt,5)}}if(n){for(let p=-10;p<=10;p++)s.tube([-1.128,p*.115,4.084],[-1.128,p*.115,3.971],.043,.01,c,vt,4);s.turn(-1.128,0,[[4.68,.061,Nt],[4.776,.077,c,vt],[4.887,0,c,vt]],8)}}function Sr(s){let n=new Ut;for(let r=0;r<5;r++){let o=Pt["T16.09"]-.245*r,i=3.37-.115*r,c=Pt["T16.08"]*(r+1)/5;n.box([-.5*o+.05,0,c-.13],[o,i,.2],Et(de,.81+r*.04)),n.box([-.5*o,0,c-.017],[o,i+.04,.034],de)}n.box([-.194,0,1.786],[.298,2.2,2.82],Et(wo,.57),Lo),n.box([-.275,0,3.251],[.316,2.378,.201],Et(de,.77));for(let r of[-1,1]){let o=r*1.134;n.box([-.237,o,1.785],[.346,.224,2.81],Et(de,.9));let i=r*.508;if(n.box([-.371,i,1.765],[.055,.979,2.705],Et(wo,1.31),Lo),!s)continue;for(let[f,d]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])n.box([-.406,i,f],[.031,.779,d],Et(wo,.79),Lo),n.box([-.421,i,f],[.031,.715,d-.061],Et(wo,1.6),Lo),n.box([-.441,i,f],[.031,.602,d-.141],Et(wo,1.23),Lo);let c=[.689,.512,.266];for(let f of[1.374,1.588])n.tube([-.403,r*.092,f],[-.518,r*.092,f],.038,.033,c,vt);n.tube([-.518,r*.092,1.35],[-.518,r*.092,1.613],.026,.026,c,vt)}return rl(n,s),n}function je(s,n,r=[1,1,1],o=1,i=0){return{point:s,yaw:n,size:r,tint:o,pitch:i}}var Da=Pt["T17.03"]/gs;function il(s,n,r,o){let i=n[0]-s[0],c=n[1]-s[1],f=Math.hypot(i,c),d=Pt["T17.04"]+.012*Math.sin(o*2.4),p=u=>[s[0]+u*i,s[1]+u*c,s[2]+xs*Da+(n[2]-s[2])*u-4*d*u*(1-u)];function b(u,a){let v=[];for(let m=0;m<u;m++){let g=(m+.5)/u,M=(n[2]-s[2]+4*d*(2*g-1))/u,k=Math.atan2(M,f/u),S=Math.hypot(f/u,M),z=a?S/.102:S;v.push(je(p(g),r,[z,1,1],a&&m%2?-1:1,k))}return v}return{centre:p(.5),links:b(Math.round(f/.102),!0),line:b(10,!1)}}function wn(s,[n,r]){let o=s(n,r);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[n,r,o]}function Ca(s,n=!1){let r=[],o=[],i=[],c=[];for(let{a:N,b:L,spans:B,linked:Q}of ar){let nt=Math.atan2(L[1]-N[1],L[0]-N[0]),W;for(let rt=0;rt<=B;rt++){let st=N[0]+(L[0]-N[0])*rt/B,ot=N[1]+(L[1]-N[1])*rt/B,at=wn(s,[st,ot]),bt=Q?1:.73;i.push(je(at,nt,[bt,bt,Q?Da:bt],.91+.12*(rt*7%11)/10)),Q&&W&&c.push(il(W,at,nt,rt-1)),W=at,o.push([st,ot,.17*bt]),Q||r.push({host:"school",edge:[st,ot,st,ot,ir]})}Q&&r.push({host:"cathedral",edge:[...N,...L,.16]})}let f=je(wn(s,cr.at),qo.angle),[d,p,b]=f.point;r.push({host:"tower",edge:[d,p,d,p,.16]}),o.push([d,p,.18]);let u={type:"pendant",x:d+qo.reach*Math.cos(f.yaw),y:p+qo.reach*Math.sin(f.yaw),z:b+qo.level},a=je(wn(s,as.at),as.angle),v=Math.cos(a.yaw),m=Math.sin(a.yaw),g=(N,L)=>[a.point[0]-L*v-N*m,a.point[1]-L*m+N*v],M=Pt["T16.09"],k=[g(-1.72,0),g(-1.72,M),g(1.72,M),g(1.72,0)],S=M/2;r.push({host:"cathedral",edge:[...g(-1.72+S,S),...g(1.72-S,S),S]});let[z,_]=fn.lamp;function R([N,L]){if(n)return o.push([N,L,.18]),r.push({host:"school",edge:[N,L,N,L,.15]}),je(wn(s,[N,L]),.33,[1,1,Pt["T14.09"]/4.032])}let I=R([z,_]),C=R(is),D=wn(s,ce(0,he.back)),j=je([hn.east,hn.north,D[2]],hn.angle),$=he.depth/2,Z=he.halfWidth-$,O=he.back+$;r.push({host:"school",edge:[...ce(-Z,O),...ce(Z,O),$]});let V=[ce(-he.halfWidth,he.back),ce(he.halfWidth,he.back),ce(he.halfWidth,O+$),ce(-he.halfWidth,O+$)];return{posts:i,spans:c,pole:f,portal:a,steps:k,emitter:u,feet:o,barriers:r,lamp:I,opposite:C,door:j,treads:V}}var Uo=[.157,.19,.075],Ir=[.343,.415,.176],ws=[.644,.561,.307],Mn=[.245,.175,.113];function Ms(s,n=!1){let r=new Ut;for(let o=0;o<(s?11:5);o++){let i=o*2.39996,c=Math.cos(i),f=Math.sin(i),d=.17+.072*(o%6),p=1.04-.105*(o%5),b=(o%3===0?.034:.02)*(s?1:1.66),u=(R,I,C)=>[c*R-f*C,f*R+c*C,I],a=u(.025,-.056,-b),v=u(.025,-.056,b),m=u(d,p,0),g=Et(o%7===5?ws:Ir,1+o%4*.105);if(!s){r.triangle(a,v,m,Uo,ft.blade,g);continue}let M=p*(o%3===0?.74:.55),k=.77*b,S=u(d*.35,M,k),z=u(d*.35,M,-k),_=Et(g,.8);r.triangle(a,v,S,Uo,ft.blade,_),r.triangle(S,z,a,_,ft.blade,Uo),r.triangle(z,S,m,_,ft.blade,g);for(let R of[-1,1]){let I=R*.238+.056*Math.sin(o*12),C=[I,-.26,0],D=[I,.27,0],j=R<0?C:D;r.triangle([j[0]+c*b,j[1]+f*b,-.04],[j[0]-c*b,j[1]-f*b,-.04],[j[0]-f*.31,j[1]+c*.24,p*(.39+.22*(o%3))],Uo,ft.blade,Et(g,.93))}}if(n)for(let o of[-1,1]){let i=[o*.17,.07,1.12],c=[o*.22,.086,1.34];r.triangle([-.014,0,0],[.014,0,0],i,Uo,ft.blade,ws),r.triangle([i[0]-.025,.07,1.07],[i[0]+.025,.07,1.07],c,ws,ft.blade),r.triangle([i[0],.05,1.08],[i[0],.1,1.08],c,ws,ft.blade)}return r}function La(){let s=new Ut;for(let n=0;n<6;n++){let r=Math.sin(2.4*n),o=Math.cos(2.4*n),i=.56+.12*(n%4),c=[0,0,-.08],f=[.6*i*o,.6*i*r,.49],d=[i*o,i*r,.38+n*.095];for(let p of[-1,1]){let b=[f[0]+.138*r*p,f[1]-.138*o*p,.56];s.triangle(c,b,f,Uo,ft.blade,Ir),s.triangle(b,d,f,[.323,.43,.183],ft.blade,Ir)}}return s}function qa(){let s=new Ut,n=[.53,.357,.159],r=[-.55,0,.085],o=[-.14,0,.056],i=[.47,.05,.164];for(let c of[-1,1]){let f=[-.093,c*.236,.118+c*.044];s.triangle(r,o,f,Mn,ft.matte,n),s.triangle(o,f,i,n,ft.matte,Et(n,.76))}return s.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],Mn),s}function Ua(){let s=new Ut;return s.tube([-.56,0,.015],[.09,0,.027],.037,.021,Mn,ft.wood,4),s.tube([.09,0,.027],[.48,.088,.015],.021,.009,Mn,ft.wood,4),s.tube([.07,0,.024],[.27,-.11,.018],.02,.007,Mn,ft.wood,4),s}function Na(){let s=new Ut,n=[.354,.274,.197],r=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,i,c,f,d])=>Array.from({length:7},(p,b)=>{let u=Math.PI*b/6;return[o,i-f*Math.cos(u),c+d*Math.sin(u)]}));for(let o=1;o<r.length;o++)for(let i=1;i<r[o].length;i++){let c=r[o-1],f=r[o];s.quad(c[i-1],f[i-1],f[i],c[i],Et(n,.83+.17*Math.sin(i*1.95+o*.48)),ft.wood)}return s.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,n,ft.wood,6),s.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,n,ft.wood,6),s}function Oa(){let s=new Ut,n=[.487,.436,.371],r=(o,i)=>{let c=o%6,f=Math.PI*c/3,d=i?.331:.524;return[Math.cos(f)*d+(i?.06:0),Math.sin(f)*d,i?.159+.063*(c%3):-.16]};for(let o=0;o<6;o++){let i=r(o,!1),c=r(o+1,!1),f=r(o+1,!0),d=r(o,!0),p=Et(n,.92+.09*(o%3));s.triangle(i,c,f,Et(n,.48),ft.matte,p),s.triangle(f,d,i,p,ft.matte,Et(n,.48)),s.triangle(d,f,[.06,0,.294],p)}return s}var Jt=8,Tn={desktop:43,compact:29};function Ts(s,n,r){let o=Math.imul(s,73856093)^Math.imul(n,19349663)^Math.imul(r+_e.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function ja(s,n,r,o,i,c=0){let f=[],d=r*Jt,p=o*Jt,b=i?Tn.compact:Tn.desktop,{data:u,shelter:a,blocked:v}=n,m=c===21?3:c===14||i?10:21;for(let g=d;g<d+Jt;g++)for(let M=p;M<p+Jt;M++)for(let k=0;k<m;k++){let S=nt=>Ts(g,M,k*16+nt),z=g+S(1),_=M+S(2),R=xo(z,_);if(R<0||v[R]||u[4*R+3]<65)continue;let I=u[R*4]/255,C=a[R]/255,D=u[4*R+1]/255,j=.51+.24*Math.sin(1.74*z-.58*_+Math.cos(_))+.15*Math.sin(3.13*_+z)+.1*Math.cos(4.7*z-2.6*_),$=S(3),Z,O,V,N,L;if($<I*(.08+1.54*j)*(1-.28*C)){let nt=S(4)<.112+.44*C,W=S(5)<.084&&I>.47;Z=nt?"herb":W?"head":"grass",N=(.022+.267*I*(.28+.72*j)*(.27+1.08*S(6)))*(nt?.45:W?1.23:1),O=nt?.064+.114*S(7):.124+N*.78+S(7)*.144,V=O*(.6+.58*S(12)),L=nt?12:k<3?b*(.75+.25*S(8)):k<10?13.5+7*S(8):8+6*S(8)}else if(k<7&&S(9)<C*(.64+.65*j))Z=S(4)<.143?"twig":"leaf",O=Z==="twig"?.12+.216*S(5):.055+.079*S(5),V=O*(.78+.21*S(6)),N=O,L=8+6*S(7);else if(k<6&&S(10)<(.104+D*.468)*(1-I*.85)*(.09+1.3*j))Z="gravel",O=.023+.106*S(4)**2,V=O*(.48+.38*S(5)),N=O*(.49+.53*S(6)),L=8+5*S(7);else continue;if(L<=c)continue;let B=s.level(z,_);if(B===null||!(B>.35))continue;let Q=(.76+S(0)*.435+.081*j)*(1-.21*C);f.push({kind:Z,...je([z,_,B],S(11)*Math.PI*2,[O,V,N],Q),range:L})}if(c)return f;for(let[g,M,k]of s.stems){if(g<d||g>=d+Jt||M<p||M>=p+Jt)continue;let S=xo(g,M),z=s.level(g,M);if(S<0||u[S*4+3]<65||v[S]&Qe||z===null||!(z>.35))continue;let _=Math.round(g*10),R=Math.round(M*10),I=Ts(_,R,0)*Math.PI*2,C=3+Math.floor(Ts(_,R,33)*3);for(let D=0;D<C;D++){let j=nt=>Ts(_,R,D*8+nt),$=I+D*2.39996+j(1)*.72,Z=k+.24+j(2)*.78,O=g+Z*Math.cos($),V=M+Z*Math.sin($),N=xo(O,V),L=s.level(O,V);if(N<0||v[N]&Qe||L===null||Math.abs(L-z)>.16)continue;let B=!0;for(let nt=1;nt<6;nt++){let W=nt/6,rt=g+(O-g)*W,st=M+(V-M)*W,ot=s.level(rt,st);if(ot===null||Math.abs(ot-z-(L-z)*W)>.025||v[xo(rt,st)]&Qe){B=!1;break}}if(!B)continue;let Q=Math.atan2(L-z,Z);f.push({kind:"root",...je([g,M,z],$,[Z,.57+j(3)*.62,.65+j(4)*.39],.91+.28*j(5),Q),range:14})}}return f}var al={post:()=>Rr(!0),postFar:()=>Rr(!1),pole:()=>Fr(!0),poleFar:()=>Fr(!1),portal:()=>Sr(!0),portalFar:()=>Sr(!1),link:za,cable:Pa,grass:()=>Ms(!0),head:()=>Ms(!0,!0),meadow:()=>Ms(!1),herb:La,gravel:Oa,leaf:qa,twig:Ua,root:Na,lamp:_a,lyceum:()=>Tr(!0),lyceumFar:()=>Tr(!1)},Pr=`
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
`,Ba=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${ft.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${ft.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,Va=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${ft.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${ft.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,ks=11,zr=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(ks*16);allocated=0;cursor=0;constructor(n,r){this.gl=n;let o=n.createBuffer(),i=n.createBuffer(),c=n.createVertexArray();if(!o||!i||!c)throw n.deleteBuffer(o),n.deleteBuffer(i),n.deleteVertexArray(c),new Error("Unable to allocate square meshes");this.shape=o,this.copies=i,this.vao=c;let f=r.data;this.vertices=f.length/Ke,n.bindVertexArray(c),n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,f,n.STATIC_DRAW);function d(p,b,u,a=!1){n.enableVertexAttribArray(p),n.vertexAttribPointer(p,b,n.FLOAT,!1,(a?ks:Ke)*4,u*4),a&&n.vertexAttribDivisor(p,1)}d(0,3,0),d(1,3,3),d(2,4,6),n.bindBuffer(n.ARRAY_BUFFER,i),d(3,4,0,!0),d(4,4,4,!0),d(5,3,8,!0),n.bindVertexArray(null)}emit(n,r){if(this.cursor===this.buffer.length){let c=new Float32Array(this.cursor*2);c.set(this.buffer),this.buffer=c}let o=this.buffer,i=this.cursor;o[i]=n.point[0],o[i+1]=n.point[1],o[i+2]=n.point[2],o[i+3]=n.tint,o[i+4]=Math.cos(n.yaw),o[i+5]=Math.sin(n.yaw),o[i+6]=Math.cos(n.pitch),o[i+7]=Math.sin(n.pitch),o[i+8]=n.size[0]*r,o[i+9]=n.size[1]*r,o[i+10]=n.size[2]*r,this.cursor+=ks}draw(){if(!this.cursor)return 0;let n=this.gl;return n.bindBuffer(n.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(n.bufferData(n.ARRAY_BUFFER,this.buffer.byteLength,n.DYNAMIC_DRAW),this.allocated=this.buffer.length),n.bufferSubData(n.ARRAY_BUFFER,0,this.buffer,0,this.cursor),n.bindVertexArray(this.vao),n.drawArraysInstanced(n.TRIANGLES,0,this.vertices,this.cursor/ks),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},As=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(n,r,o,i,c){this.gl=n,this.site={level:r.level,stems:r.stems},this.field=o,this.fixtures=i,this.compact=c}push(n,r,o=1){let i=this.streams.get(n);i||(i=new zr(this.gl,al[n]()),this.streams.set(n,i)),i.emit(r,o)}detailed(n,r,o){let i=r<o*(this.near.has(n)?1.09:.93);return i?this.near.add(n):this.near.delete(n),i}ground(n){let[r,o,i]=n.eye,c=this.compact?Tn.compact:Tn.desktop,[f,d,p,b]=to;for(let[a,v]of this.tiles)((v.u-r)**2+(v.v-o)**2>(c+16)**2||i>c+30)&&this.tiles.delete(a);if(r<f-c||o<d-c||r>f+p+c||o>d+b+c||i>c+24)return;let u=Jt*.71;for(let a=Math.floor((r-c)/Jt);a<=Math.floor((r+c)/Jt);a++)for(let v=Math.floor((o-c)/Jt);v<=Math.floor((o+c)/Jt);v++){let m=(a+.5)*Jt,g=(v+.5)*Jt;if(m<f-u||g<d-u||m>f+p+u||g>d+b+u||(m-r)**2+(g-o)**2>(c+u)**2)continue;let M=this.site.level(m,g);if(M===null||!n.visible(m,g,M,u+2))continue;let k=a+v*1024,S=Math.hypot(m-r,g-o)-u,z=S>=21?21:S>=14?14:0,_=this.tiles.get(k);(!_||_.floor>z||_.floor<z&&S>z+Jt)&&(_={u:m,v:g,floor:z,items:ja(this.site,this.field,a,v,this.compact,z)},this.tiles.set(k,_));for(let R=0;R<_.items.length;R++){let I=_.items[R],C=I.point[0],D=I.point[1],j=I.point[2],$=(C-r)**2+(D-o)**2+(j-i)**2;if($>=I.range*I.range)continue;let Z=I.kind==="grass"||I.kind==="head",O=Math.sqrt($),V=n.pixelsPerMetreAtOne*(Z?I.size[2]:I.size[0])/O,N=Math.min(1,(1-O/I.range)*4.5,(V-2.25)*.5);if(N<.02||V*N<.66)continue;let L=I.kind==="root"?I.size[0]+.33:Math.max(I.size[0],I.size[1],1.4*I.size[2]);if(!n.visible(C,D,j,L))continue;let B=Math.min(this.compact?7:12,n.pixelsPerMetreAtOne*I.size[2]/10),Q=Z&&!this.detailed(I,O,B)?"meadow":I.kind;this.push(Q,I,N)}}}cast(n=!0){let{posts:r,pole:o,portal:i,spans:c,lamp:f}=this.fixtures;this.push("poleFar",o),f&&this.push("lamp",f),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",i);for(let d of r)this.push("postFar",d);if(n)for(let d of c)for(let p of d.line)this.push("cable",p);return this.flush()}draw(n){let{posts:r,spans:o,pole:i,portal:c}=this.fixtures,[f,d,p]=n.eye,b=(g,M,k,S)=>{let[z,_,R]=g.point;if(!n.visible(z,_,R+S*.8,S))return;let I=Math.hypot(z-f,_-d,R-p);if(I>205)return;let C=Math.min(this.compact?31:48,S*n.pixelsPerMetreAtOne/10);this.push(this.detailed(g,I,C)?M:k,g)};b(i,"pole","poleFar",3.65),this.fixtures.lamp&&b(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&b(this.fixtures.opposite,"lamp","lamp",2.45);let u=this.fixtures.door,[a,v,m]=u.point;n.visible(a,v,m+7,19)&&Math.hypot(a-f,v-d)<148&&this.push(Math.hypot(a-f,v-d)<88?"lyceum":"lyceumFar",u),b(c,"portal","portalFar",3.2);for(let g of r)b(g,"post","postFar",.65);for(let g of o){let[M,k,S]=g.centre;if(!n.visible(M,k,S,2.4))continue;let z=Math.hypot(M-f,k-d,S-p);if(z>105)continue;let _=this.detailed(g,z,Math.min(this.compact?7:12,.02*n.pixelsPerMetreAtOne));for(let R of _?g.links:g.line)this.push(_?"link":"cable",R)}return this.ground(n),this.flush()}flush(){let n=0;for(let r of this.streams.values())n+=r.draw();return this.gl.bindVertexArray(null),n}dispose(){for(let n of this.streams.values())n.dispose();this.streams.clear(),this.tiles.clear()}};function cl(s){let{data:n}=s,r=new Uint32Array(n.buffer,n.byteOffset,n.length),o=Aa().data,i=new Float32Array(n.length+o.length/Ke*4),c=new Uint32Array(i.buffer),f=0;for(let d=0;d<n.length;d+=12){let p=Math.min(n[d+1],n[d+5],n[d+9]),b=Math.max(Math.abs(n[d]),Math.abs(n[d+4]),Math.abs(n[d+8])),u=Math.max(n[d+2],n[d+6],n[d+10]);p>11.28&&b<12.5&&u<12.9||(c.set(r.subarray(d,d+12),f),f+=12)}for(let d=0;d<o.length;d+=Ke)i[f++]=o[d],i[f++]=o[d+1],i[f++]=o[d+2],c[f++]=64678123;return{...s,data:i.subarray(0,f)}}function ll({data:s}){let n=new Float32Array(s.length/Ke*4),r=new Uint8ClampedArray(n.buffer),o=0,i=-1/0,c=1/0;for(let f=0,d=0;f<s.length;f+=Ke,d+=4){let p=s[f],b=s[f+1],u=s[f+2];n[d]=p,n[d+1]=b,n[d+2]=u,o=Math.max(o,p*p+b*b+u*u),i=Math.max(u,i),c=Math.min(u,c);for(let v=0;v<3;v++)r[d*4+12+v]=s[f+6+v]*255;let a=s[f+9];r[d*4+15]=a===ft.iron?2:a===ft.wood?3:a===ft.glass?5:1}return{data:n,radius:Math.sqrt(o),top:i,bottom:c,complete:!0}}function $a(s,n,r,o,i,c){if(!un(n))return;for(let v of["usp-19","bell-19"]){let m=i[v]?.row,g=m*16;if(!m||c(m)[0]!==v||!(r[g+11]<=n&&n<r[g+15]))return}let f=i["bell-19"].row*16,d=s.forms.get("bell-19");if(!d||Math.hypot(r[f]-sr[0],r[f+1]-sr[1])>.01)throw new Error("Изменилась привязка колокольни.");let p=Wi/(d.top-d.bottom);r[f]=ss[0],r[f+1]=ss[1],r[f+2]=rs(o.level,ss)-d.bottom*p,r[f+6]=p;let b="demidov-law",u=i[b]?.row*16,a=new Map;r[u+11]<=n&&n<r[u+15]&&s.forms.has(b)&&a.set(b,cl(s.forms.get(b)));for(let[v,m]of yn){let g=s.summerRows?.get(v);if(!g)continue;let M=g*16;if(r[M+11]>n||r[M+15]<=n)continue;let k=m(o.level),[S,z]=k.source;if(Math.hypot(r[M]-S,r[M+1]-z)>.02)throw new Error("Изменилась привязка "+v);r.set([...k.centre,k.floor,k.angle,1,1,1,0,1,1,1],M),r.set([1,1,1],M+12),a.set(v,ll(k))}return a}function fl(s,n,r,o){if(!un(r)||!n.gardens.includes("green-lyceum"))return;let{meta:i,forms:c}=s,[f,d,p,b]=to,u=new Set(["bell-19","usp-19","demidov-law"]),a=n.positions,v=[],m=[];for(let g=1;g<=i.count;g++){let M=g*16;if(r<a[M+11]||r>=a[M+15]||n.forest?.omitted.has(g))continue;let k=a[M],S=a[M+1],z=a[M+4],_=a[M+5],R=o(g),I=R[0],C=n.summer?.get(I)??c.get(I);if(!C||R[6]==="navigation"||I==="reed")continue;let D=C.radius*Math.max(z,_)+5;if(k+D<f||S+D<d||k-D>f+p||S-D>d+b)continue;if(u.delete(I),De.has(I)){v.push([k,S,Math.max(.32,z*.24)]);continue}let j=Math.cos(a[M+3]),$=Math.sin(a[M+3]),Z=(O,V)=>[k+O*z*j-V*_*$,S+O*z*$+V*_*j];if(R[6]==="site"){let O=C.data;for(let V=0;V<O.length;V+=12){if(Math.min(O[V+2],O[V+6],O[V+10])>1.3)continue;let N=(O[V+4]-O[V])*(O[V+9]-O[V+1])-(O[V+8]-O[V])*(O[V+5]-O[V+1]);Math.abs(N)<.002||m.push([Z(O[V],O[V+1]),Z(O[V+4],O[V+5]),Z(O[V+8],O[V+9])])}continue}for(let[O,V,N,L]of hr(C))m.push([Z(O,V),Z(N,V),Z(N,L),Z(O,L)])}if(!u.size)return{stems:v,walls:m,level:(g,M)=>wr(i,n.surface.values,g,M)}}function Ga(s,n,r,o,i,c){let f=fl(r,o,i,c);f&&s.flush();let d=f&&Ca(f.level),p=sa(r,o,i,c,d?.emitter);if(!f)return new bn(s,n,o,p);f.walls.push(d.steps,d.treads);let b=p.routes.filter(({key:z})=>["portico","frontage","entrance","margin","green-lyceum","green-courtyard"].includes(z));f.ways=b.filter(z=>z.material!==Po.verge),f.verge=b.filter(z=>z.material===Po.verge);let u=p.lights.filter(z=>z.type!=="pendant").map(({x:z,y:_})=>[z,_,.18]),a=Ra(f,[...u,...d.feet]),v=p.habitat;p.habitat=(z,_)=>{let R=xo(z,_);return R>=0&&a.data[4*R+3]>64?"sealed":v(z,_)},p.visits.unshift(ea);let m=new As(s,f,a,d,n.compact),g,M,k;function S(){m.dispose(),k&&s.deleteTexture(k),g&&s.deleteProgram(g.program),M&&s.deleteProgram(M.program)}try{g=n.detailProgram(Pr+"void main(){gl_Position=vec4(shadowClip(mounted()),1.);}"),M=n.detailProgram(Pr+Ba+"void main(){prepareDetail();gl_Position=project(localPosition);}",Va+`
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
   `),k=Fa(s,a);let z={texture:k,draw(R,I,C){if(C){let[N,L,B,Q]=to,[nt,W]=I.centre;if(Math.hypot(nt-N-B/2,W-L-Q/2)>Math.hypot(B,Q)/2+I.span*3+145)return;g.use(R,I.centre,I.span),m.cast();return}M.use(R,I.centre,I.span),I.street.bind(M),M.sampler("shade",3,I.shadows.depth);let{eye:D,right:j,up:$,forward:Z,horizontal:O,vertical:V}=R;m.draw({eye:D,pixelsPerMetreAtOne:s.drawingBufferHeight/(2*V),visible(N,L,B,Q){let nt=N-D[0],W=L-D[1],rt=B-D[2],st=at=>nt*at[0]+W*at[1]+rt*at[2],ot=st(Z)+Q;return ot>0&&Math.abs(st(j))<ot*O+Q&&Math.abs(st($))<ot*V+Q}})},dispose:S},_=new bn(s,n,o,p,z);_.barriers.push(...d.barriers.map(({edge:R})=>R));for(let R of[d.steps,d.treads])for(let[I,C]of R.entries())_.barriers.push([...C,...R.at(I-1),0]);return _}catch(z){throw S(),z}}function Xa(s,n,r){let o=n.objects[r];if(!o||n.redirects[r])return;let i=o[0];if(s.sites[i]?.row===r||o[6]==="survey"&&/^[wr]\d+$/.test(o[8])&&i==="house-"+o[8])return i}var Ha={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},Wf=Object.keys(Ha),Vt=class extends Error{code;phase;meta;constructor(n,r,o={},i=Ha[n]){super(i),this.code=n,this.phase=r,this.meta=o}};function kn(s,n,r,o={}){return s instanceof Vt?(s.meta={...o,...s.meta},s):s instanceof Error&&s.name==="TimeoutError"?new Vt("TIMEOUT",r,o):new Vt(n,r,o)}function Wa(s,n,r){let o=s.status,i={asset:n,status:o,expectedVersion:r.slice(0,16)};if(o!==200)throw new Vt(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",i);if(!s.body)throw new Vt("FETCH","fetch",i);if(s.headers.get("content-type")?.includes("text/html"))throw new Vt("MIME","fetch",i);if(/\.(gz|bin)$/.test(n)&&s.headers.has("content-encoding"))throw new Vt("GZIP_STREAM","unpack",i);return s.body}function Ya(s){let n=r=>{throw new Vt(r,"capabilities")};globalThis.isSecureContext||n("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||n("CRYPTO"),globalThis.DecompressionStream||n("GZIP_API"),globalThis.createImageBitmap||n("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&n("STREAM_API"),s&&!AbortSignal.any&&n("ABORT_ANY")}function Ka(s){let n=document.getElementById("launch-help"),r=n?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),i=performance.now(),c=!1,f=null,d=null,p=!1;if(document.documentElement.dataset.client="started",n){delete n.dataset.problem;let u=n.querySelector("button");u&&(u.hidden=!0);let a=n.querySelector("span");a&&(a.textContent="Долго загружается?")}function b(u,a){let v=a?.meta,m={route:s,build:r,phase:u,code:a?.code??null,asset:v?.asset??null,expectedVersion:v?.expectedVersion??null,status:v?.status??null,elapsedMs:Math.round(performance.now()-i),bytes:v?.bytes??null,year:f,restored:d,firstFrame:c};for(let g of o)g.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return b("script"),{begin(u){i=performance.now(),c=!1,f=u??null,d=null,n&&(n.hidden=!1),b("capabilities")},stage(u){b(u)},scene(u,a=!1){f=u,d=a,b("fetch")},ready(u){c&&f===u&&!p||(p=!1,c=!0,f=u,n&&(n.hidden=!0),b("ready"))},fail(u,a){p=!0,a!==void 0&&(f=a),b(u.phase,u);let v=u.meta.asset;return u.message+" ["+u.code+(v?" · "+v:"")+"]"}}}function Za(s,n,r){let o=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(s),i=setTimeout(n,o?24e4:3e4),c;return o&&(c=setTimeout(n,6e4)),{received(f){!o||f<=0||(clearTimeout(c),c=setTimeout(n,3e4),r?.(f))},close(){clearTimeout(c),clearTimeout(i)}}}var Qa=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function tc(s){return Qa.has(s)}function ec(s,n,r){for(let o=1;o*16<s.length;o++){let i=o*16;if(s[i+11]>2026||s[i+15]<=2026)continue;let c=s[i],f=s[i+1];if(c<-300||c>400||f<-270||f>350)continue;let d=n(o)[0];if(!(d!=="auto"&&!Qa.has(d)))for(let[p,b,u,a,v,m]of r){let g=c-p,M=f-b;if(Math.abs(g*u+M*a)<=v&&Math.abs(M*u-g*a)<=m){s[i+11]=s[i+15];break}}}}function ke(s){if(!s)throw new Error("Invalid December 2026 geometry")}function oc(s){let n=new DataView(s).getUint32(0,!0),r=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(s,4,n)));ke(r.format==="YDW1"&&r.year===2026);for(let[f,d]of[[r.walks,6],[r.clearings,6],[r.barriers,5],[r.pools,5]])ke(Array.isArray(f)&&f.length>0&&f.every(p=>p.length===d&&p.every(Number.isFinite)));ke(r.walks.length===4&&r.walks.every(([,,f,d,p,b])=>Math.abs(f*f+d*d-1)<1e-4&&p>0&&b>0)),ke(r.roads.length>0&&r.roads.every(f=>f.length===4&&f.every(Number.isFinite)));let o=4+Math.ceil(n/4)*4;function i(f){ke(Number.isSafeInteger(f)&&f>=0&&o+f<=s.byteLength);let d=new Uint8Array(s,o,f);return o+=f,d}let c=r.models.map(([f,d,p,b,u])=>{ke(d>0&&p>0&&p%3===0&&u>0&&[d,p,b,u].every(Number.isInteger));let a=i(d*16),v=i(p*4),m=i(b*20),g=i(u*24),M=new Uint32Array(s,v.byteOffset,p);return ke(M.every(k=>k<d)),{name:f,vertices:a,indices:v,lights:m,poses:g,count:u}});return ke(o===s.byteLength),{...r,models:c}}function nc(s,n,r){let{vertices:o,indices:i}=s.models.find(a=>a.name==="linden"),c=new Float32Array(o.buffer,o.byteOffset,o.length/4),f=new Uint32Array(i.buffer,i.byteOffset,i.length/4),d=new Float32Array(f.length*4),p=new Uint8Array(d.buffer),b=0;for(let a=2;a<c.length;a+=4)b=Math.max(b,c[a]);let u=0;for(let a=0;a<f.length;a+=3){let v=4*f[a],m=4*f[a+1],g=4*f[a+2];if(r){let M=c[m]-c[v],k=c[m+1]-c[v+1],S=c[m+2]-c[v+2],z=c[g]-c[v],_=c[g+1]-c[v+1],R=c[g+2]-c[v+2];if(Math.hypot(k*R-S*_,S*z-M*R,M*_-k*z)<.095)continue}for(let M of[v,m,g]){for(let k=0;k<3;k++)d[u+k]=c[M+k]*n/b;p.set([89,68,61,10],4*(u+3)),u+=4}}return d.subarray(0,u)}var An=[-320,-320,768,704],En=[-2560,-1728,4608,4608];function Ja(s,n,r,o){let i=o?An:En,c=o?2:1/3,f=document.createElement("canvas");f.width=i[2]*c,f.height=i[3]*c;let d=f.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,f.width,f.height),d.setTransform(c,0,0,c,-i[0]*c,-i[1]*c),d.globalCompositeOperation="lighter";for(let[b,u,a,v,m]of n){let g=d.createRadialGradient(b,u,0,b,u,a),M=(v&16777215).toString(16).padStart(6,"0");for(let[k,S]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])g.addColorStop(k,"#"+M+Math.round(m*S*255).toString(16).padStart(2,"0"));d.fillStyle=g,d.fillRect(b-a,u-a,2*a,2*a)}if(o){d.globalCompositeOperation="destination-out";let b={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:u,poses:a}of o){let v=b[u];if(!v)continue;let m=new Float32Array(a.buffer,a.byteOffset,a.byteLength/4);for(let g=0;g<m.length;g+=6){let M=m[g+5]*v;d.save(),d.translate(m[g],m[g+1]),d.rotate(u==="digits"?Math.atan2(m[g+4],m[g+3])+Math.PI/2:-.43),u==="digits"?d.scale(3.9,.83):v<1.3&&(d.scale(1.7,.89),d.translate(M*.56,0));let k=M*1.52,S=d.createRadialGradient(0,0,0,0,0,k);S.addColorStop(0,"rgba(0,0,0,.68)"),S.addColorStop(.43,"rgba(0,0,0,.40)"),S.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=S,d.fillRect(-k,-k,k*2,k*2),d.restore()}}}let p=r(s,f);return f.width=f.height=1,p}var Rs=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${An[0]}.,${An[1]}.))/vec2(${An[2]}.,${An[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${En[0]}.,${En[1]}.))/vec2(${En[2]}.,${En[3]}.);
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
`,hl=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,dl=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,ul=`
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
`,pl=`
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
`,ml=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,No=16711680;function bl(){let s=[];function n(r,o){let i=r*Math.PI/10,c=o*Math.PI/10,f=.926*Math.sin(c);return[f*Math.cos(i),f*Math.sin(i),1.014-.926*Math.cos(c),0]}for(let r=0;r<20;r++)for(let o=0;o<10;o++){let i=n(r,o),c=n(r+1,o),f=n(r+1,o+1),d=n(r,o+1);o&&s.push(...i,...c,...f),o<9&&s.push(...f,...d,...i)}return new Float32Array(s)}var Es=class{buffers=[];arrays=[];batches=[];constructor(n,r,{Pipeline:o,header:i,lens:c,air:f,paint:d,winterModels:p=[]}){this.gl=n;let[b,u,a,v]=r.walks;this.laneAxis=v.slice(0,4),this.laneExtent=v.slice(4),this.globes=[];for(let{name:g,poses:M}of r.models){if(g!=="laceBird"&&g!=="rosette")continue;let k=new Float32Array(M.buffer,M.byteOffset,M.length/4);for(let S=0;S<k.length;S+=6)this.globes.push(k[S],k[S+1])}ke(this.globes.length===6),this.musicAxis=a.slice(0,4),this.musicExtent=a.slice(4),this.cinemaAxis=b.slice(0,4),this.merchantAxis=u.slice(0,4),this.walkExtents=[...b.slice(4),...u.slice(4)];let m=i+c+hl;try{this.map=Ja(n,r.pools,d,r.models);let g=new ArrayBuffer(r.roads.length*20),M=new Uint8Array(g),k=new Float32Array(g),S=r.roads.map(([z,_,R,I],C)=>{k.set([z,_,R+4.4,-8*I],C*5);let D=C%9===1;return M.set(D?[184,216,255,190]:[255,192,116,206],C*20+16),[z,_,18+I*13,D?12641023:16763796,.41*I]});this.roads=Ja(n,S,d),this.roadPoints=this.array(M,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=r.roads.length,n.bindVertexArray(null),this.solid=new o(n,m+dl,i+c+f+Rs+ul),this.stars=new o(n,m+pl,i+ml);for(let z of r.models){let{name:_,count:R,vertices:I,indices:C,lights:D,poses:j}=z,$=this.buffer(j),Z=this.array(I,$,!1);this.buffer(C,n.ELEMENT_ARRAY_BUFFER);let O=D.length?this.array(D,$,!0):null,V=_==="laceBird"||_==="rosette",N=V?bl():null,L=new Float32Array(I.buffer,I.byteOffset,I.length/4),B=0;for(let Q=0;Q<L.length;Q+=4)B=Math.max(B,Math.hypot(L[Q],L[Q+1],L[Q+2]));this.batches.push({name:_,finish:_==="ice"?1:_==="hall"?2:_==="slope"?3:0,feature:No+1+p.indexOf(V?"laceBird":_),shell:N&&{mesh:this.array(N,$,!1),count:N.length/4},count:R,radius:B,instances:$,poses:new Float32Array(j.buffer,j.byteOffset,j.length/4),visible:new Float32Array(R*6),mesh:Z,points:O,faces:C.length/4,bulbs:D.length/20}),n.bindVertexArray(null)}}catch(g){throw this.dispose(),g}}buffer(n,r=this.gl.ARRAY_BUFFER){let o=this.gl,i=o.createBuffer();return ke(i),this.buffers.push(i),o.bindBuffer(r,i),o.bufferData(r,n,o.STATIC_DRAW),i}array(n,r,o){let i=this.gl,c=i.createVertexArray();ke(c),this.arrays.push(c),i.bindVertexArray(c),this.buffer(n);let f=(d,p,b,u,a)=>{i.enableVertexAttribArray(d),i.vertexAttribPointer(d,p,b,!1,u,a)};return f(0,3,i.FLOAT,o?20:16,0),f(1,4,i.UNSIGNED_BYTE,o?20:16,o?16:12),o&&f(4,1,i.FLOAT,20,12),i.bindBuffer(i.ARRAY_BUFFER,r),f(2,3,i.FLOAT,24,0),f(3,3,i.FLOAT,24,12),i.vertexAttribDivisor(2,1),i.vertexAttribDivisor(3,1),c}cull(n,r,o){let i=this.gl,c=i.drawingBufferHeight/(2*n.vertical);for(let f of this.batches){let{poses:d,visible:p,radius:b}=f,u=0;for(let a=0;a<d.length;a+=6){let v=(b+1)*d[a+5],m=r(n,d[a],d[a+1],d[a+2],v);!Number.isFinite(m)||v*c/m<(o?2.2:.67)||(p.set(d.subarray(a,a+6),u),u+=6)}f.count=u/6,u&&(i.bindBuffer(i.ARRAY_BUFFER,f.instances),i.bufferSubData(i.ARRAY_BUFFER,0,p,0,u))}}draw(n,r,o,i){let{gl:c,solid:f,stars:d}=this;r||this.cull(n,o,i),f.use(n,[0,0,0],1),f.sampler("lamps",5,this.map),f.sampler("streets",6,this.roads),c.uniform1i(f.at("december"),1),c.uniform1i(f.at("picking"),Number(r));for(let p of this.batches)p.count&&(c.uniform1i(f.at("finish"),p.finish),c.uniform1i(f.at("feature"),p.feature),c.bindVertexArray(p.mesh),c.drawElementsInstanced(c.TRIANGLES,p.faces,c.UNSIGNED_INT,0,p.count),r&&p.shell&&(c.bindVertexArray(p.shell.mesh),c.drawArraysInstanced(c.TRIANGLES,0,p.shell.count,p.count)));if(!r){d.use(n,[0,0,0],1),c.uniform1f(d.at("height"),c.drawingBufferHeight),c.depthMask(!1),c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE);for(let p of this.batches)p.count&&p.points&&(c.bindVertexArray(p.points),c.drawArraysInstanced(c.POINTS,0,p.bulbs,p.count));n.eye[2]>52&&(c.bindVertexArray(this.roadPoints),c.drawArraysInstanced(c.POINTS,0,this.roadCount,1)),c.disable(c.BLEND),c.depthMask(!0)}c.bindVertexArray(null)}dispose(){let n=this.gl;for(let r of this.arrays)n.deleteVertexArray(r);for(let r of this.buffers)n.deleteBuffer(r);this.map&&n.deleteTexture(this.map),this.roads&&n.deleteTexture(this.roads),this.solid&&n.deleteProgram(this.solid.program),this.stars&&n.deleteProgram(this.stars.program)}};var _r="Собинова, 33";function ic(s){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(s)}function zs(){return Dr(Cr(Ve),119)}function Dr(s,n){let r=new Uint32Array(s.buffer),o=[];for(let i=0;i<s.length;i+=5){let c=r[i+3],f=c>>>24&15;o.push(s[i],s[i+1],Math.max(-.036,s[i+2]),(c&255)/255,(c>>>8&255)/255,(c>>>16&255)/255,f===5||f===15?.62:.064)}return us(o,n)}var Ve=15389,Ps="house-w115478389",vl=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],Ae=19.31,Be=11.78,eo=[233,121,77,12],Rn=[211,86,52,12],Fs=[247,150,102,12],Ee=[138,56,35,12],yl=[242,228,203,13],Mo=[74,48,43,14],Ss=[59,60,66,14],gl=[69,77,89,5],Fn=[106,106,110,2],sc=[147,151,157,13],Is=[153,75,46,14],To=[2.45,6,8.29,10.58,13.65,17.52],rc=3.35,se=7.84;function Cr(s,n=!1){let r=[];function o(_,R,I,C){let D=_/Ae,j=R/Be,[$,Z,O,V]=vl,N=W=>(1-j)*($[W]*(1-D)+Z[W]*D)+j*(V[W]*(1-D)+O[W]*D),[L,B,Q,nt=8]=C;r.push(N(0),N(1),I,L|B<<8|Q<<16|nt<<24,s)}function i(_,R,I,C,D){for(let j of[_,R,I,I,C,_])o(...j,D)}function c(_,R,I,C){for(let D of[_,R,I])o(...D,C)}function f(_,R,I,C){let D=(L,B,Q,nt,W)=>i(_(...L),_(...B),_(...Q),_(...nt),W);function j(L,B,Q,nt,W,rt){B>L&&nt>Q&&D([L,W,Q],[B,W,Q],[B,W,nt],[L,W,nt],rt)}function $(L,B,Q,nt,W,rt,st=.002){j(L,B,Q,nt,W,rt),D([L,W,nt],[B,W,nt],[B,st,nt],[L,st,nt],rt),D([L,st,Q],[B,st,Q],[B,W,Q],[L,W,Q],Ee);for(let ot of[L,B])D([ot,st,Q],[ot,W,Q],[ot,W,nt],[ot,st,nt],rt)}let Z=R===Ae&&I===To,O=To.at(-1);function V(L,B){let Q=B?rc:-.87,nt=B?se:rc,W=0;for(let rt of L){let st=Z&&!B&&rt===O,ot=st?.765:.604,at=rt-ot,bt=rt+ot,ut=st?-.04:B?4.39:.72,pt=st?2.76:B?6.47:2.38,Ft=st?Mo:yl,kt=dt=>pt+(st?0:.113*(1-dt*dt));j(W,at,Q,nt,0,eo),j(at,bt,Q,ut,0,Rn),W=bt;for(let dt of[at,bt])D([dt,0,ut],[dt,.19,ut],[dt,.19,pt],[dt,0,pt],Is),j(dt===at?dt-.061:dt,dt===at?dt:dt+.061,ut,pt,-.008,Ft);let $t=st?1:6;for(let dt=0;dt<$t;dt++){let Gt=2*dt/$t-1,Le=2*(dt+1)/$t-1,Ht=rt+Gt*ot,Yt=rt+Le*ot,ue=kt(Gt),Re=kt(Le);D([Ht,0,ue],[Yt,0,Re],[Yt,0,nt],[Ht,0,nt],eo),D([Ht,-.008,ue],[Yt,-.008,Re],[Yt+.061*Le,-.008,Re+.086],[Ht+.061*Gt,-.008,ue+.086],Ft),D([Ht,0,ue],[Yt,0,Re],[Yt,.19,Re],[Ht,.19,ue],Mo),D([Ht,.19,ut],[Yt,.19,ut],[Yt,.19,Re],[Ht,.19,ue],st?Ss:gl),D([Ht,.157,ue-.085],[Yt,.157,Re-.085],[Yt,.157,Re],[Ht,.157,ue],Mo)}for(let dt of[at,rt-.035,bt-.07])j(dt,dt+.07,ut,pt,.153,Mo);if(j(at,bt,pt-.48,pt-.395,.149,Mo),j(at,bt,ut,ut+.087,.147,Mo),st){for(let dt of[at+.085,rt+.06])j(dt,dt+.62,.2,2.2,.14,[106,74,56,14]),j(dt+.049,dt+.57,.95,2.15,.13,[61,71,78,15]);for(let dt of[rt-.12,rt+.085])j(dt,dt+.036,.86,1.37,.105,[198,157,87,13]);$(at-.1,bt+.1,-.16,.042,-.21,sc,.2)}else if($(at-.105,bt+.105,ut-.084,ut,-.105,B?Fs:Ee,.2),B){for(let dt of[at-.093,bt+.016])$(dt,dt+.078,ut-.45,ut-.085,-.061,Rn);$(at,bt,ut-.25,ut-.19,-.039,Fs)}}j(W,R,Q,nt,0,eo)}V(C,!1),V(I,!0);let N=Z?O-1.3:R;if(Z?($(0,O-.85,.04,.22,-.052,Ee),$(O+.85,R,.04,.22,-.052,Ee)):$(0,R,.04,.22,-.052,Ee),!C.length)for(let L=0;L<6;L++){let B=.757+L*.409;j(0,R,B-.062,B+.21,-.014,Ee),$(0,R,B,B+.361,-.086,eo)}if(Z){for(let L=0;L<6;L++){let B=.757+L*.409,Q=0;for(let nt of To.slice(0,-1).concat([N+.724])){let W=nt-.724;j(Q,W,B-.059,B+.34,-.014,Ee);let rt=Math.max(1,Math.round((W-Q)/.8));for(let st=0;st<rt;st++){let ot=Q+(W-Q)*st/rt;$(ot+.019,Q+(W-Q)*(st+1)/rt-.018,B,B+.366,-.089,eo)}Q=nt+.724}}for(let L of To.slice(0,-1))j(L-.724,L+.724,2.591,3.151,-.014,Ee),$(L-.723,L+.723,2.644,3.166,-.072,eo),$(L-.124,L+.124,2.566,2.824,-.102,Fs);for(let L of[4.29,11.89,15.63]){$(L-.135,L+.135,3.66,7.41,-.07,Ee);for(let B=0;B<9;B++){let Q=3.69+B*.389,nt=B%2?.255:.454;$(L-nt,L+nt,Q,Q+.341,-.128,eo)}}}for(let L of[0,R])for(let B=0;B<9;B++){let Q=3.69+B*.389,nt=B%2?.55:.84;$(L===0?0:L-nt,L===0?nt:L,Q,Q+.344,-.081,Rn)}for(let[L,B,Q,nt]of[[3.25,.1,-.073,Ee],[3.35,.16,-.12,Fs],[3.51,.078,-.18,Rn],[3.59,.064,-.103,eo],[6.98,.075,-.075,Rn],[7.37,.25,-.155,Ee],[7.62,.216,-.275,Is]])$(0,R,L,L+B,Q,nt);$(-.38,R+.38,se-.1,se,-.38,Is,-.29),D([0,0,se-.096],[R,0,se-.096],[R+.29,-.29,se-.096],[-.29,-.29,se-.096],Is)}f((_,R,I)=>[_,R,I],Ae,To,To),f((_,R,I)=>[Ae-R,_,I],Be,[1.84,5.92],[5.92]);let d=Array.from({length:5},(_,R)=>(R+.5)*Ae/5);f((_,R,I)=>[Ae-_,Be-R,I],Ae,d,d),f((_,R,I)=>[R,Be-_,I],Be,[2.22,5.94,9.62],[]);let p=5.17,b=9.96,u=[-.38,-.38,se],a=[Ae+.38,-.38,se],v=[Ae+.38,Be+.38,se],m=[-.38,Be+.38,se],g=[p,Be/2,b],M=[Ae-p,Be/2,b];i(u,a,M,g,Fn),c(a,v,M,Fn),i(v,m,g,M,Fn),c(m,u,g,Fn);let k=To.at(-1);for(let _ of[-1,1]){let R=k+1.11*_;i([k,-1.34,3.21],[R,-1.34,2.86],[R,0,2.86],[k,0,3.21],Fn),i([k,-1.34,3.21],[R,-1.34,2.86],[R,-1.34,2.79],[k,-1.34,3.14],Ss);for(let I of[R-.033,R+.033])i([I,-1.26,2.825],[I,0,2.825],[I,0,2.771],[I,-1.26,2.771],Ss),i([I,-.99,2.799],[I,0,2.14],[I,0,2.06],[I,-.99,2.719],Ss)}for(let _ of[.108,Ae-.108])for(let R=0;R<6;R++){let I=(C,D)=>[_+.067*Math.cos(C*Math.PI/3),-.199+.067*Math.sin(C*Math.PI/3),D];i(I(R,.157),I(R+1,.157),I(R+1,se),I(R,se),sc)}if(n)for(let _ of[.85,4.13,7.16,9.44,12.06,15.26]){let R=(I,C,D)=>[_+D*Math.cos(I*Math.PI/4),-.8+D*Math.sin(I*Math.PI/4),C];for(let I=0;I<8;I++)i(R(I,-.13,.19),R(I+1,-.13,.19),R(I+1,.77,.28),R(I,.77,.28),[125,86,62,14]),c(R(I,.77,.28),R(I+1,.77,.28),[_,-.8,.77],Mo);for(let I=0;I<31;I++){let C=I*2.4+_,D=.12+.32*Math.sin(C*2.27)**2,j=1.77-D+.21*Math.sin(_+I*4.71),$=(O,V)=>[_+O*D*Math.cos(C)+V*Math.sin(C),-.8+O*D*Math.sin(C)-V*Math.cos(C),.75+O*(j-.75)],Z=I%3?[49,74,59,14]:[169,108,61,14];c($(0,-.03),$(0,.03),$(1,0),Z);for(let O of[-1,1])c($(.13,0),$(.55,0),$(.82,O*.095),Z)}}let S=new Float32Array(r),z=new Uint32Array(S.buffer);for(let _=3;_<z.length;_+=5)z[_]=r[_];return S}var ac=`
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
`;var Ce=16271,_s="house-w336837167",Lr="Волков-Плаза";function cc(s){return/^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(s)}function Sn(){return Dr(qr(Ce),205)}function qr(s){let n=[],r=[67,72,78],o=[49,51,56],i=[118,112,104],c=[185,183,174],f=[132,138,139],d=[85,111,121,5],p=[149,139,113,15],b=[106,126,128,11],u=(M,k,S,z,_)=>{let[R,I,C,D=14]=_;for(let[j,$,Z]of[M,k,S,S,z,M])n.push(j,$,Z,R|I<<8|C<<16|64+D<<24,s)};function a(M,k,S,z,_,R,I,C=I){let D=[M,S,_],j=[k,S,_],$=[k,z,_],Z=[M,z,_],O=[M,S,R],V=[k,S,R],N=[k,z,R],L=[M,z,R];u(D,j,V,O,I),u(j,$,N,V,I),u($,Z,L,N,I),u(Z,D,O,L,I),u(O,V,N,L,C),u(D,Z,$,j,o)}a(-32.8,19.86,-9.24,8.35,-.84,10.15,c,f),a(19.86,32.2,-2.36,8.35,-.84,9.78,r,f),a(-27,18,-7,7.85,10.15,12.76,r,f),a(-31.9,-22.3,-4.75,7.8,10.15,12.28,d,f),a(-33.05,32.4,8.36,8.85,-.8,.34,o),a(-24.4,-5.7,8.28,10.62,3.54,10.35,o,f);function v(M,k,S,z,_,R,I){let C=(k-M)/R;for(let D=0;D<R;D++){let j=M+D*C,$=j+C;u([$,S,z],[j,S,z],[j,S,_],[$,S,_],I),a(j-.034,j+.034,S-.04,S+.081,z,_,o)}for(let D of[z,_])a(M,k,S-.04,S+.106,D-.065,D+.065,o)}v(-32.86,32.24,8.49,.33,3.57,44,b),v(-32.86,-24.4,8.53,3.61,10.14,6,d),v(-23.99,-6.11,10.645,4.14,9.79,8,p),v(-5.69,32.25,8.52,3.63,9.76,25,d),v(-31.78,-22.46,7.84,10.2,12.23,7,d);for(let M of[2.67,6.85])a(-32.85,-24.42,8.5,8.62,M,M+.064,r),a(-5.65,32.25,8.5,8.62,M,M+.064,r);for(let M=0;M<=105;M++){let k=-32.7+M*.665;if(k>-24.5&&k<-5.58)continue;let S=k>-5.58&&k<18?3.55:.28,z=k<19.7?10.18:9.94,_=k>32.2?9.47:9.08;a(k-.036,k+.036,8.64,_,S,z,i)}a(32.16,37.04,-2.42,9.36,9.85,10.26,o,f),a(32.16,37.04,-2.49,-2.15,-.8,9.87,r),a(32.16,37.04,9.07,9.36,-.8,9.88,r),a(32.26,33.05,-2.12,9.02,-.8,9.85,d);for(let M=0;M<=7;M++){let k=-2.09+1.58*M;a(33.05,33.16,k-.044,k+.044,.1,9.85,i)}a(33.07,33.28,-2.15,9.04,2.7,2.92,o),a(33.21,33.28,1.71,5.25,.04,2.7,b);for(let M of[1.71,3.48,5.25])a(33.28,33.39,M-.058,M+.058,.02,2.7,o);for(let M of[3.26,3.7])a(33.39,33.46,M-.025,M+.025,.73,1.65,i);a(33.13,33.21,-2.15,9.04,6.72,6.81,r);for(let M of[3.65,9.87])a(-33.16,-32.8,-9.24,8.85,M,M+.26,o);a(-33.09,-32.84,-9.27,8.44,-.84,3.65,r),a(-33.04,-32.7,2.14,8.37,3.92,9.87,d);let m=new Float32Array(n),g=new Uint32Array(m.buffer);for(let M=3;M<m.length;M+=5)g[M]=n[M];return m}var lc=`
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
`;var Ur="green-vlas-new",In=[-409,162],Nr=[-415,162],Or=[-477,165],fc={plots:[["paving",[[-391,110],[-379,110],[-378,129],[-391,129]]],["paving",[[-494,104],[-489,103],[-486,125],[-485,134],[-490,135]]],["lawn",[[-486,127],[-474,208],[-378,190],[-384,126],[-431,127],[-431,131],[-454,131],[-454,126]]],["paving",[[-398,156],[-382,156],[-380,177],[-398,176]]],["paving",Array.from({length:24},(s,n)=>[In[0]+7*Math.cos(n*Math.PI/12),In[1]+6*Math.sin(n*Math.PI/12)])],["paving",[[-458,124],[-384,124],[-383,129],[-429,130],[-430,135],[-456,135]]]],ways:[["paving",3.6,[[-486,167],Or,[-448,164],Nr,In,[-394,166],[-378,166]]],["paving",2.8,[[-482,133],Or,[-471,203],[-465,204],[-417,195],[-406,192],[-393,181],[-391,175]]],["paving",2.8,[[-475,210],[-471,203],Nr]],["paving",2.6,[[-471,203],[-434,186],[-398,171]]],["paving",2.8,[[-482,133],[-448,149],Nr]],["paving",2.6,[Or,[-435,134]]],["paving",2.7,[[-462,129],[-422,142],[-399,151],[-387,158]]],["paving",2.6,[[-444,134],[-417,157],In]],["paving",3.1,[In,[-402,147],[-397,128]]],["paving",2.6,[[-383,130],[-394,145],[-394,156]]],["paving",2.7,[[-486,133],[-482,133],[-462,129],[-449,134],[-435,134],[-422,130],[-397,128],[-380,127]]],["paving",2.6,[[-398,170],[-384,188]]]]};function xl(s,n){for(let[,r,o]of fc.ways)for(let i=1;i<o.length;i++){let[c,f]=o[i-1],d=o[i][0]-c,p=o[i][1]-f,b=Math.min(1,Math.max(0,((s-c)*d+(n-f)*p)/(d*d+p*p)));if(Math.hypot(s-c-d*b,n-f-p*b)<r/2+.68)return!1}return(s+409)**2+(n-162)**2>65&&!(s>=-399&&n>155&&n<177)}var wl=[[-469,174],[-461,172],[-450,169],[-437,169],[-425,169],[-465,193],[-455,193],[-443,193],[-432,191],[-420,188],[-411,187],[-398,182],[-387,185],[-469,182],[-458,183],[-447,180],[-437,179],[-426,176],[-414,176],[-405,176],[-481,145],[-469,145],[-463,151],[-453,155],[-441,158],[-428,159],[-461,137],[-451,139],[-440,140],[-429,140],[-418,137],[-409,136],[-400,134],[-392,134],[-433,151],[-422,150],[-412,148],[-405,141],[-389,145],[-387,151],[-474,157],[-464,159],[-456,160],[-445,146],[-401,153],[-422,181],[-385,179]].filter(([s,n])=>xl(s,n));function hc(s,n,r,o){if(s<2020||!n.includes(Ur))return;let{plan:i,meta:c,groups:f}=r,d=[],p=[],b=new Map;function u(a,v){let m=f.find(k=>k.key===a);if(!m)return;let g=m.rows.filter(k=>o(k)[6]===Ur);if(!g.length)return;let M=[];for(let[k,[S,z,_]]of v.entries()){let R=g[k%g.length],I=R;k>=g.length&&(I=c.count+d.push(R),M.push(I)),p.push({id:I,x:S,y:z,yaw:_,source:R})}M.length&&b.set(a,M)}u("garden-lime",wl),u("garden-spruce",[[-462,187],[-452,181],[-440,177]]),u("park-seat",[[-467,167.2,0],[-430,160.4,Math.PI],[-449,166.8,0],[-423,165,0],[-460,161.6,Math.PI]]),u("park-light",[[-470,162],[-434,166.1],[-453,161.7],[-433,159.7],[-406,169],[-449,137]]);for(let[a,v,m,g]of[[29838,"spruce",-477,140],[32975,"tilia",-396,134],[35146,"tilia",-402,167.5]])a<=c.count&&o(a)[0]===v&&p.push({id:a,source:a,x:m,y:g});return{count:c.count+d.length,publicId:a=>a>c.count?d[a-c.count-1]:a,plan:{...i,gardens:{...i.gardens,[Ur]:fc}},groups:f.map(a=>b.has(a.key)?{...a,rows:a.rows.concat(b.get(a.key))}:a),apply(a,v){for(let{id:m,x:g,y:M,yaw:k,source:S}of p){let z=m*16;m!==S&&a.copyWithin(z,S*16,S*16+16),a[z]=g,a[z+1]=M,a[z+2]=v.level(g,M),k!==void 0?a[z+3]=k:m!==S&&(a[z+3]+=m*2.39996%(Math.PI*2))}}}}(()=>{let s=Ka("yaroslavl");var n;function r(t){n=t}function o(t){let e=document.getElementById(t);if(!e)throw new Error(`Missing element ${t}`);return e}var i=t=>o(t),c=t=>o(t),f=t=>o(t),d=t=>o(t),p=document.documentElement,b=(t,e,l)=>Math.max(e,Math.min(t,l)),u=t=>t.toLocaleString("ru-RU",{maximumFractionDigits:1}),a=(t,e)=>t.setAttribute("aria-pressed",String(e)),v=(t,e)=>{t.setAttribute("aria-label",e),t.title=e},m=JSON.parse(o("edition").textContent??""),g=m.calendar,M=g.length-1;function k(t,e,l){let h=document.createElement(t);return e!==void 0&&(h.textContent=e),l&&(h.className=l),h}function S(t){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("aria-hidden","true");let l=document.createElementNS(e.namespaceURI,"use");return l.setAttribute("href",`#i-${t}`),e.append(l),e}function z(t,e,l){let h=k("a",e);h.href=l,h.target="_blank",h.rel="noopener noreferrer",t.append(h)}function _(t,e){t.replaceChildren();for(let l of new Set(e)){let[h,y]=m.sources[l];z(t,h,y)}}function R(t){let e=0;for(let l=1;l<g.length;l++)Math.abs(g[l]-t)<Math.abs(g[e]-t)&&(e=l);return e}function I(t,e){t.max=String(M),t.value=String(e),t.setAttribute("aria-valuetext",`${String(g[e])} год`),t.style.setProperty("--fill",`${100*e/M}%`)}function C(t,e){return`data:${e};base64,${o(`asset-${t}`).textContent}`}function D(t){if(!Object.hasOwn(m.assets,t))throw new Error("Unknown asset");return m.offline?C(t,t.endsWith(".webp")?"image/webp":t.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${m.path+t}?v=${m.assets[t].slice(0,16)}`}var j=t=>D(`model-${t}.webp`);function $(t){let e=atob(t),l=new Uint8Array(e.length);for(let h=0;h<e.length;h++)l[h]=e.charCodeAt(h);return l.buffer}var Z=1024*1024;function O(t){if(!t)throw new Error("Damaged or missing asset")}async function V(t,e,l,h){let y=t.getReader(),T=[],w=0;try{for(;;){l.throwIfAborted();let{value:E,done:A}=await y.read();if(A)break;if(w+=E.byteLength,w>e)throw new Vt("SIZE","integrity",{bytes:w});h?.(E.byteLength),T.push(E)}}finally{await y.cancel()}let x=new Uint8Array(w),F=0;for(let E of T)x.set(E,F),F+=E.byteLength;return x.buffer}async function N(t,e,l){e.throwIfAborted(),O(Object.hasOwn(m.assets,t));let h=8*Z,y;if(m.offline){let x=o(`asset-${t}`).textContent;O(x&&x.length<=h*4/3),y=$(x)}else{let x=await fetch(D(t),{signal:e});y=await V(Wa(x,t,m.assets[t]),h,e,l)}let T={asset:t,expectedVersion:m.assets[t].slice(0,16),bytes:y.byteLength,status:m.offline?void 0:200},w=await crypto.subtle.digest("SHA-256",y).catch(()=>{throw new Vt("CRYPTO","integrity",T)});if(Array.from(new Uint8Array(w),x=>x.toString(16).padStart(2,"0")).join("")!==m.assets[t])throw new Vt("HASH","integrity",T);if(e.throwIfAborted(),t.endsWith(".webp"))return y;try{let x=new Blob([y]).stream().pipeThrough(new DecompressionStream("gzip"));return await V(x,20*Z,e)}catch(x){throw e.throwIfAborted(),kn(x,"GZIP_STREAM","unpack",T)}}async function L(t,e,l,h){l?.throwIfAborted();let y=new AbortController,T=()=>y.abort();l?.addEventListener("abort",T,{once:!0});let w=!1,x=0,F=Za(e&&!m.offline?t:"",()=>{w=!0,T()},E=>{x+=E,h?.(E)});try{if(e)return await N(t,y.signal,F.received);let E;if(m.offline)E=new Blob([$(o(`asset-${t}`).textContent??"")]).stream();else{let A=await fetch(D(t),{signal:y.signal});if(!A.ok||!A.body)throw new Error("Unavailable resource");E=A.body}return await new Response(E.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(E){throw l?.throwIfAborted(),e?kn(E,w?"TIMEOUT":"FETCH","fetch",{asset:t,expectedVersion:m.assets[t]?.slice(0,16),bytes:x}):E}finally{F.close(),l?.removeEventListener("abort",T)}}function B(t,e){return L(t,!0,e)}function Q(t,e,l){let h=t==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(t),y=!!(m.city&&h&&crypto.subtle);return L(t,y,e,l)}async function nt(t){let e=await Q(t);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))}var W,rt;function st(){return rt||(rt=nt("profiles.bin").then(t=>{if(t.objects.length!==m.count+1)throw new Error("Inconsistent index");for(let[e,l]of Object.entries(m.sites))if(t.objects[l.row]?.[0]!==e)throw new Error("Inconsistent object");for(let[e,l]of Object.entries(t.redirects))if(!t.objects[Number(e)]||!t.objects[l]||t.redirects[l])throw new Error("Inconsistent replacement");return W=t,t}).catch(t=>{throw rt=void 0,t})),rt}function ot(t){let e=W.objects[t];if(!e)throw new Error("Unknown object");return e}function at(t){let e=ot(t)[7];return e?W.groups[e]:[t]}function bt(t,e){let l=ot(t),h=W.gaps[t];return l[1]<=e&&e<l[2]&&!(h&&h[0]<=e&&e<h[1])}function ut(t,e){if(!t)return;let l=g[e];return at(W.redirects[t]??t).find(h=>bt(h,l))}function pt(t,e){if(!m.city||m.count+t.length!==m.city.count)throw new Error("Unregistered city extension");if(W.objects.length!==m.city.count+1){if(W.objects.length!==m.count+1||Object.keys(e).some(l=>Object.hasOwn(W.houses,l)))throw new Error("Conflicting city extension");W={...W,objects:W.objects.concat(t),houses:{...W.houses,...e}}}}function Ft(t){let e=new DataView(t);if(e.byteLength<32||e.getUint32(0,!0)!==827474265)throw new Error("Model header");let l=e.getUint32(4,!0),h=[8,12,16].map(F=>e.getFloat32(F,!0)),y=[20,24,28].map(F=>e.getFloat32(F,!0));if(![...h,...y].every(Number.isFinite)||Math.min(...y)<=0)throw new Error("Model dimensions");let T=(t.byteLength-32-8*l)/6;if(T<=0||T>12e5||T%3!==0||l<1||l>256)throw new Error("Model size");let w=[],x=32;for(let F=0;F<l;F++){let E=e.getUint32(x,!0);if(E===0||E%3!==0||x+8+E*6>t.byteLength)throw new Error("Material size");let A=e.getUint32(x+4,!0);w.push({rgbm:A,points:new Uint16Array(t,x+8,E*3)}),x+=8+E*6}if(x!==t.byteLength)throw new Error("Model length");return{count:T,origin:h,size:y,parts:w}}function kt(t,e){let{count:l,size:h,parts:y}=Ft(t),T=Math.max(...h),w=new Float32Array(7*(l+6)),x=0;for(let{rgbm:F,points:E}of y)for(let A=0;A<E.length;A+=3){for(let P=0;P<3;P++)w[x++]=(E[A+P]/32767.5-1)*h[P]/T;for(let P=0;P<4;P++)w[x++]=(F>>>P*8&255)/255}for(let[F,E]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])w.set([F,E,-h[2]/T-.002,0,0,0,-1],x),x+=7;return{vertices:w,count:l,angle:e}}async function $t(t){if(Object.hasOwn(W.houses,t)){let l=W.houses[t][9],h=await nt(typeof l=="number"?`houses-${l}.bin`:l);if(!Object.hasOwn(h,t))throw new Error("Model missing from pack");return kt($(h[t]),-25)}let e=await Q(`mesh-${t}.bin`);return kt(e,m.models[t].view)}function dt(t){return[Math.sin(t.yaw),Math.cos(t.yaw),Math.sin(t.pitch),Math.cos(t.pitch)]}function Gt(t,e,l,h){let[y,T,w,x]=dt(h),F=t.vertices,E=1/0,A=-1/0,P=-1/0,G=1/0;for(let q=0;q<t.count*7;q+=7){let Y=F[q],X=F[q+1],tt=F[q+2],J=T*Y-y*X,et=(y*Y+T*X)*w+tt*x;E=Math.min(E,J),A=Math.max(A,J),P=Math.max(P,et),G=Math.min(G,et)}let U=Math.min(.81*e/Math.max(.3,A-E),.78*l/Math.max(.38,P-G))*h.zoom;return[2*U/e,2*U/l,-(E+A)*U/e,-(G+P)*U/l]}var Le=`#version 300 es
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
}`,Ht=`#version 300 es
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
}`;function Yt(t,e){function l(A){let P=e.createProgram();if(!P)throw new Error("Program");for(let[G,U]of[[e.VERTEX_SHADER,Le],[e.FRAGMENT_SHADER,A]]){let q=e.createShader(G);if(!q)throw new Error("Shader");if(e.shaderSource(q,U),e.compileShader(q),!e.getShaderParameter(q,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(q)??"Shader");e.attachShader(P,q),e.deleteShader(q)}if(e.linkProgram(P),!e.getProgramParameter(P,e.LINK_STATUS))throw new Error("Could not link shaders");return{prog:P,basis:e.getUniformLocation(P,"basis"),scale:e.getUniformLocation(P,"scale"),pass:e.getUniformLocation(P,"shadowPass")}}let h=l(`#version 300 es
precision highp float;
void main(){}`),y=l(Ht),T=e.createFramebuffer(),w=e.createTexture(),x=e.createBuffer();if(!T||!w||!x)throw new Error("Graphics allocation");let F=Math.min(1536,e.getParameter(e.MAX_TEXTURE_SIZE));e.bindTexture(e.TEXTURE_2D,w),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,F,F,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null);for(let A of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(e.TEXTURE_2D,A,e.LINEAR);for(let A of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,A,e.CLAMP_TO_EDGE);if(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,T),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,w,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.bindBuffer(e.ARRAY_BUFFER,x);for(let[A,P,G]of[[0,3,0],[1,4,12]])e.enableVertexAttribArray(A),e.vertexAttribPointer(A,P,e.FLOAT,!1,28,G);let E;return{kind:"webgl2",upload(A){E=A,e.bufferData(e.ARRAY_BUFFER,A.vertices,e.STATIC_DRAW)},render(A){let{width:P,height:G}=t,U=dt(A);e.bindTexture(e.TEXTURE_2D,null),e.useProgram(h.prog),e.uniform1i(h.pass,1),e.uniform4fv(h.basis,U),e.bindFramebuffer(e.FRAMEBUFFER,T),e.viewport(0,0,F,F),e.clear(e.DEPTH_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,E.count),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,w),e.useProgram(y.prog),e.uniform1i(y.pass,0),e.uniform4fv(y.basis,U),e.uniform4fv(y.scale,Gt(E,P,G,A)),e.viewport(0,0,P,G),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let q=A.pitch>0?E.count+6:E.count;e.drawArrays(e.TRIANGLES,0,q)}}}function ue(t){let e=t.getContext("2d");if(!e)throw new Error("Missing renderer");let l,h;return{kind:"canvas2d",upload(y){l=y,h=new Float32Array(3*y.count)},render(y){let[T,w,x,F]=dt(y),{width:E,height:A}=t,P=e.createImageData(E,A),G=new Float32Array(E*A).fill(1/0),[U,q,Y,X]=Gt(l,E,A,y),tt=l.vertices,J=h;for(let et=0,K=0;et<l.count*7;et+=7,K+=3){let it=T*tt[et]+w*tt[et+1];J[K]=(1+Y+U*(w*tt[et]-T*tt[et+1]))*.5*E,J[K+1]=(1-X-q*(x*it+F*tt[et+2]))*.5*A,J[K+2]=F*it-x*tt[et+2]}for(let et=0,K=3;et<J.length;et+=9,K+=21){let it=J[et],ct=J[et+1],gt=J[et+2],xt=J[et+3]-it,Xt=J[et+4]-ct,_t=J[et+5]-gt,H=J[et+6]-it,lt=J[et+7]-ct,mt=J[et+8]-gt,Tt=xt*lt-Xt*H;if(Math.abs(Tt)<.01)continue;let Rt=Math.max(0,Math.floor(Math.min(it,J[et+3],J[et+6]))),wt=Math.min(E-1,Math.ceil(Math.max(it,J[et+3],J[et+6]))),Ct=Math.max(0,Math.floor(Math.min(ct,J[et+4],J[et+7]))),Lt=Math.min(A-1,Math.ceil(Math.max(ct,J[et+4],J[et+7]))),Wt=(_t*lt-Xt*mt)/Tt*U*E/2,Ue=(xt*mt-_t*H)/Tt*q*A/2,So=255*(.66+.48*Math.max(0,(.59*Wt+.61*Ue+.53)/Math.sqrt(Wt*Wt+Ue*Ue+1))),ts=tt[K]*So,lo=tt[K+1]*So,fo=tt[K+2]*So;for(let Xe=Ct;Xe<=Lt;Xe++)for(let ho=Rt;ho<=wt;ho++){let ji=ho+.5-it,Bi=Xe+.5-ct,es=(ji*lt-Bi*H)/Tt;if(es<0||es>1)continue;let or=(xt*Bi-Xt*ji)/Tt;if(or<0||or+es>1)continue;let Io=E*Xe+ho,Vi=gt+_t*es+mt*or;G[Io]<=Vi||(G[Io]=Vi,P.data[4*Io]=ts,P.data[4*Io+1]=lo,P.data[4*Io+2]=fo,P.data[4*Io+3]=255)}}e.putImageData(P,0,0)}}}var Re=class{surface=o("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=o("viewer");spin=o("spin");preview=f("still");chooser=o("viewer-choice");constructor(){i("closer").onclick=()=>this.scale(1.17),i("farther").onclick=()=>this.scale(1/1.17),i("initial").onclick=()=>this.reset(),i("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},i("district").onclick=()=>this.show(!0),i("places").onclick=()=>this.show(!0),o("place-note").textContent=m.places.caption,i("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(o("model-area")),this.bind()}bind(){let t=this.surface;t.onpointerdown=e=>{e.button===0&&(t.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}))},t.onpointermove=e=>{let l=this.pointers.get(e.pointerId);if(!l)return;let h={x:e.clientX,y:e.clientY};if(this.pointers.size===1)this.view.yaw+=(h.x-l.x)*.011,this.view.pitch=b(this.view.pitch+(h.y-l.y)*.009,-.18,1.53),this.requestDraw();else{let y=[...this.pointers.values()].find(T=>T!==l);y&&this.scale(Math.hypot(h.x-y.x,h.y-y.y)/Math.max(1,Math.hypot(l.x-y.x,l.y-y.y)))}this.pointers.set(e.pointerId,h)},t.onpointercancel=t.onpointerup=t.onlostpointercapture=e=>{this.pointers.delete(e.pointerId)},t.onwheel=e=>{e.preventDefault(),this.scale(Math.exp(-b(e.deltaY,-150,150)*.002))},t.onkeydown=e=>{if(e.key==="ArrowLeft")this.view.yaw-=.22;else if(e.key==="ArrowRight")this.view.yaw+=.22;else if(e.key==="ArrowDown")this.view.pitch=b(this.view.pitch+.14,-.18,1.53);else if(e.key==="ArrowUp")this.view.pitch=b(this.view.pitch-.14,-.18,1.53);else if(e.key==="+"||e.key==="=")this.scale(1.17);else if(e.key==="-")this.scale(1/1.17);else if(e.key==="Home")this.reset();else return;e.preventDefault(),this.requestDraw()},t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let t=this.surface.cloneNode(!1);this.surface.replaceWith(t),this.surface=t,this.bind(),this.engine=ue(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let t=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(t)try{this.engine=Yt(this.surface,t)}catch{this.fallback()}else this.engine=ue(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(t){this.view.zoom=b(this.view.zoom*t,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let t=this.surface,e=this.engine.kind==="webgl2"?28e5:134e4,l=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(e/(t.clientWidth*t.clientHeight))),h=Math.round(t.clientWidth*l),y=Math.round(t.clientHeight*l);t.width!==h&&(t.width=h),t.height!==y&&(t.height=y),this.engine.render(this.view),t.dataset.angle=this.view.yaw.toFixed(5),t.dataset.zoom=this.view.zoom.toFixed(3)}))}show(t){this.contextView=t;let e=t||!this.mesh;this.surface.hidden=e,o("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",e),this.preview.hidden=!e;let l=t&&m.places.entries.includes(this.key);this.container.classList.toggle("places",l),o("place-note").hidden=!l,l?(this.preview.src=D("landmarks.webp"),this.preview.alt=m.places.alt,this.spin.textContent=""):t?(this.preview.src=D(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(m.districts[this.key])} год`):(e&&(this.preview.alt="Модель на нейтральном фоне",m.models[this.key]?this.preview.src=j(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),a(i("district"),t&&!l),a(i("places"),l),a(i("rotate"),!t)}failed=!1;async set(t,e,l){this.study=e,this.row=l;let h=++this.revision;this.key=t,this.mesh=void 0;let y=Object.hasOwn(m.districts,t),T=m.places.entries.includes(t);this.failed=!1,i("district").hidden=!y,i("places").hidden=!T,this.chooser.hidden=!y&&!T,this.preview.onerror=()=>{h===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(y&&this.contextView&&!this.container.classList.contains("places"));try{let w=e?e(t,l):await $t(t);if(this.revision!==h)return;this.init().upload(w),this.mesh=w,this.surface.dataset.key=t,this.reset(),this.show(this.contextView)}catch{this.revision===h&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(t){this.container.classList.toggle("wide",t);for(let e of d("story").querySelectorAll(".top, .story-track, .locator, #story-text"))e.inert=t;v(i("screen"),t?"Свернуть модель":"Развернуть модель"),i("screen").replaceChildren(S(t?"close":"expand")),t&&i("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Fe=0,Se=-1,qe=0,zn=0,ko="",Ao=new Re,pe=d("story"),oo=c("history"),Oo=0;function jr(t){let e=g.findIndex(h=>h>=t[1]&&h<t[2]),l=e;if(e>=0)for(;l<M&&g[l+1]<t[2];)l++;return[e,l]}function Ds(t,e){let[l,h]=jr(t);return l<0?e:b(e,l,h)}function Cs(){let t=Wr();if(ko)t.set("object",ko);else if(Fe){let e=ot(Fe)[0];t.set("object",m.sites[e]?e:String(Fe)),t.set("year",String(g[Se]))}return t}function Br(t){let e=o("related"),l=o("related-links");e.hidden=t.length===0,l.replaceChildren();for(let h of t){let y=k("button",m.models[h].name);y.dataset.target=h,y.append(S("right")),y.onclick=()=>{Vr(h)},l.append(y)}}function Vr(t,e=Mt[At]){return Object.hasOwn(m.essays,t)?Gr(t):jo(m.sites[t].row,e,!0)}function $r(){d("directory").open&&d("directory").close(),o("share-state").replaceChildren(),i("share").hidden=m.offline,v(i("share"),"Скопировать ссылку"),Ro("story"),o("notes").scrollTop=0,o("story-body").scrollTop=0}async function Gr(t){let e=m.essays[t],l=Bo();n?.stop();try{if(await st(),so!==l)return;++qe,clearTimeout(Oo),Fe=0,zn=0,Se=-1,ko=t,pe.classList.add("essay"),o("order-action").hidden=!0,i("city-focus").hidden=!0,o("story-type").textContent=e.category,o("story-title").textContent=m.models[t].name,o("duration").textContent="Иллюстрация вне карты",o("fact").textContent=e.lead,o("dimensions").textContent="",o("approximation").textContent=e.note,o("phases").hidden=!0,o("phases").replaceChildren();let h=o("essay-text");h.replaceChildren(),h.hidden=!1;for(let[y,T]of e.sections)h.append(k("h3",y),k("p",T));Br(e.related),o("accuracy").open=!0,_(o("references"),[...e.sections.flatMap(([,,y])=>y),...m.places.entries.includes(t)?m.places.references:[]]),$r(),ro(Cs()),Ao.set(t)}catch{if(so!==l)return;d("directory").open?o("count").textContent=Eo:Hr(Eo)}}function Pn(t,e){if(g[e]>=2020&&t===Ce&&ot(t)[0]===_s)return Sn;if(g[e]>=2020&&t===Ve&&ot(t)[0]===Ps)return zs;if(g[e]<2026&&De.has(ot(t)[0]))return va}function Xr(t,e){ko="",i("city-focus").hidden=!m.city,pe.classList.remove("essay"),o("essay-text").hidden=!0,o("essay-text").replaceChildren();let l=ot(t),h=l[0],y=m.models[h],[T,w,x]=yc(l),F=Pn(t,e),E=F===zs,A=m.sites[h]?"Архитектура и памятники":l[6]==="survey"?"По контуру карты":m.landscape[l[6]]?.[2]??qs[l[6]][0];o("story-type").textContent=`${A} · № ${t}`,o("story-title").textContent=E?_r:F===Sn?Lr:$o(l),Br(m.related[h]??[]),o("fact").textContent=T,o("approximation").textContent=w,o("duration").textContent=`В модели ${Jr(l)}`,o("dimensions").textContent=y?`Габариты модели ${y.size.map(u).join(" × ")} м.`:"";let P=o("references");if(_(P,x),l[8]){let J={n:"node",r:"relation",w:"way"}[l[8][0]];J&&z(P,`Место на OpenStreetMap · ${l[8]}`,`https://www.openstreetmap.org/${J}/${l[8].slice(1)}`)}E&&(o("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",o("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.",z(P,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),z(P,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/")),F===Sn&&(o("fact").textContent="Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.",o("approximation").textContent="Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.",o("duration").textContent="Современный облик в атласе с 2020 года.",z(P,"Архитектурное бюро ДК · фотографии и план","https://www.dainov-dk.ru/ru/projects/39"));let G=o("phases");G.replaceChildren();let U=at(t);if(G.hidden=U.length<2,!G.hidden)for(let J of U){let et=ot(J),K=k("button",String(et[1]));v(K,`${$o(et)} · ${et[1]}`),a(K,t===J),K.onclick=()=>{jo(J,R(et[1]),!0)},G.append(K)}let q=i("first"),Y=i("last"),[X,tt]=jr(l);q.hidden=X<0,Y.hidden=tt<0||tt===X,q.hidden||(q.textContent=`Первый · ${g[X]}`),Y.hidden||(Y.textContent=`Последний · ${g[tt]}`),q.onclick=()=>{no(X)},Y.onclick=()=>{no(tt)},zn=t,Ao.set(h,Pn(t,e),t)}function Ls(t){I(oo,t),i("prior").disabled=t<=0,i("following").disabled=t>=M}async function no(t,e=Fe){if(!e||!pe.open)return;clearTimeout(Oo);let l=++qe,h=b(t,0,M),y=g[h];Ls(h),o("order-action").hidden=!0;let T=ut(e,h),w=T??e;i("city-focus").disabled=!0,o("visibility").textContent=`Карта ${y} года…`;try{let x=await n.inspect(w,h);if(l!==qe||!pe.open)return;if(!x)throw new Error("Cannot display this date");i("city-focus").disabled=!1;let F=Ds(ot(w),h);if(o("city-focus-label").textContent=F===h?"Показать на 3D-карте":`Показать на 3D-карте · ${g[F]} год`,(zn!==w||Ao.study!==Pn(w,h))&&Xr(w,h),o("order-action").hidden=!T||!Xa(m,W,w),Fe=w,Se=h,v(i("share"),"Скопировать ссылку"),o("share-state").textContent="",ro(Cs()),T)o("visibility").textContent=`${y} год · объект на 3D-карте`;else{let E=at(w),A=y<ot(E[0])[1],P=y>=ot(E[E.length-1])[2];o("visibility").textContent=A?`В ${y} году объекта ещё нет.`:P?`В ${y} году этого объекта уже нет.`:`В ${y} году на этом месте перерыв между постройками.`}}catch{if(l!==qe)return;o("visibility").textContent=Eo,Se>=0&&Ls(Se),i("city-focus").disabled=Se<0}}async function jo(t,e,l=!1){let h=Bo();n?.stop();try{if(await st(),so!==h)return;t=W.redirects[t]??t;let y=ot(t),T=e;if(T<0&&(T=Mt[At]),l&&(T=Ds(y,T)),so!==h)return;(!pe.open||ko)&&(Fe=t,Se=T,Xr(t,T)),$r(),await no(T,t)}catch{if(so!==h)return;d("directory").open?o("count").textContent=Eo:Hr(Eo)}}function uc(t){i("city-focus").onclick=()=>{if(!Fe||Se<0)return;let e=Fe,l=Ds(ot(e),Se);pe.addEventListener("close",()=>t(e,l),{once:!0}),pe.close()},pe.addEventListener("cancel",e=>{Ao.expanded()&&(e.preventDefault(),Ao.expand(!1))}),pe.addEventListener("close",()=>{pe.open||(n?.stop(),qe++,Bo(),clearTimeout(Oo),Ao.close(),ko="",pe.classList.remove("essay"),Fe=0,zn=0,Se=-1,ro())}),oo.oninput=()=>{let e=oo.valueAsNumber;qe++,n?.stop(),i("city-focus").disabled=!0,Ls(e),o("visibility").textContent=`Год ${g[e]}`,clearTimeout(Oo),Oo=window.setTimeout(()=>{no(e)},90)},oo.onchange=()=>{no(oo.valueAsNumber)},i("prior").onclick=()=>{no(oo.valueAsNumber-1)},i("following").onclick=()=>{no(oo.valueAsNumber+1)},i("share").onclick=async()=>{let e=qe,l=Cs(),h=location.origin+location.pathname+"#"+l.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(h),e!==qe)return;o("share-state").textContent="Ссылка на этот объект скопирована.",v(i("share"),"Ссылка скопирована")}catch{if(e!==qe)return;let y=o("share-state"),T=k("input");T.value=h,T.readOnly=!0,T.setAttribute("aria-label","Ссылка на объект"),y.replaceChildren(T),T.focus(),T.select()}}}var Mt={a:0,b:M},At="b",so=0;function Bo(){return++so}function Vo(t,e,l){g.includes(t)&&g.includes(e)&&(Mt.a=R(t),Mt.b=R(e)),At=l}var Eo="Не удалось загрузить данные. Попробуйте ещё раз.";function Ro(t){n?.stop(),so++;let e=d(t);e.open||e.showModal()}function Hr(t){ae(t)}function Wr(){let t=g[Mt.a],e=g[Mt.b],l=new URLSearchParams;return l.set("compare",`${t},${e}`),At==="a"&&l.set("active","a"),n?.save(l),l}function ro(t=Wr()){let e=`#${t.toString().replaceAll("%2C",",")}`;!m.offline&&location.hash!==e&&history.replaceState(null,"",e)}function Yr(t){let e=m.timeline[0];for(let l of m.timeline){if(l[0]>t)break;e=l}return e}function Kr(t){return n.choose(b(t,0,M))}function Zr(){o("dates-side").textContent=`3D-карта · ${g[Mt[At]]}`;let t=c("jump");t.value=String(g[Mt[At]]),o("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let e=o("event-list");e.replaceChildren();let l;for(let[h,y]of m.timeline){let T=k("button");T.append(k("b",String(h)),k("span",y)),T.onclick=()=>{d("events").close(),Kr(R(h))},h<=g[Mt[At]]&&(l=T),e.append(T)}l?.setAttribute("aria-current","true"),Ro("events"),o("events").querySelector(".dialog-body")?.scrollTo(0,0)}function pc(){c("jump").oninput=()=>{let t=c("jump").valueAsNumber;o("nearest").textContent=Number.isFinite(t)&&t>=1010&&t<=2026?`Откроется карта ${g[R(t)]} года.`:"Выберите год с 1010 по 2026."},o("go").onsubmit=t=>{t.preventDefault();let e=R(c("jump").valueAsNumber);d("events").close(),Kr(e)}}var qs={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},$o=t=>W.houses[t[0]]?.[0]??(t[6]==="lyceum"?"Демидовский лицей":m.models[t[0]]?.name??"Объект"),Jr=t=>t[2]>2026?`с ${t[1]} года`:`${t[1]}–${t[2]-1}`,Us=t=>t.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),mc=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),Qr={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},bc={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function vc(){let t=new Map;return W.objects.forEach((e,l)=>{!e||!Object.hasOwn(m.landscape,e[6])||(t.has(e[6])||t.set(e[6],[]),t.get(e[6]).push(l))}),t}function yc(t){let e=t[0],l=W.houses[e],h=m.landscape[t[6]];if(h)return[h[2],h[3],h[4]];if(m.stories[e])return m.stories[e];if(l){let[,x,F,E,A,P,G,U,q]=l,Y={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(A?U==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+F+(G?" по данным карты":" по оценке")+". Высота стен "+u(x)+" м"+(P?" по данным карты":" по расчёту")+". Крыша "+(Y[E]??E)+(q?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",U]]}let[,y,T]=qs[t[6]],w=t[6]==="tree"||t[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[y,w,T]}var _n="sites",Dn=36,Ns=0,ti=new Map;function gc(t,e){let l=ti.get(t);if(l)return l;let h=Us([$o(e),e[0],e[8],qs[e[6]]?.[0],m.landscape[e[6]]?.[2],Qr[e[0]],bc[e[7]]].join(" "));return ti.set(t,h),h}function ei(t,e,l,h){let y=k("button",void 0,"item");if(m.models[t]){let w=k("img");w.alt="",w.width=132,w.height=88,w.loading="lazy",w.src=j(t),y.append(w)}else y.append(k("span",`№ ${h}`,"overline"));let T=k("span",e,"name");return T.append(k("small",l)),y.append(T,S("right")),y}function xc(t,e){if(typeof t=="string"){let w=ei(t,m.models[t].name,m.essays[t].category);return w.dataset.essay=t,w.onclick=()=>{Vr(t)},w}let l=ot(t),h=Pn(t,e),y=h===zs?_r:h===Sn?Lr:$o(l),T=ei(l[0],y,`${Jr(l)} · № ${t}`,t);return T.dataset.row=String(t),T.onclick=()=>{jo(t,e,!0)},T}async function Cn(t=!0){let e=++Ns,l=Mt[At],h=_n,y=o("rows"),T=o("count");i("more").hidden=!0,t&&(Dn=36,o("matches").scrollTop=0,y.replaceChildren());for(let w of document.querySelectorAll("[data-filter]"))a(w,w.dataset.filter===_n);T.textContent="Открываем каталог…";try{await st();let w=W;if(e!==Ns||!d("directory").open)return;let x=Us(c("search").value),F=x&&/^\d+$/.test(x)?Number(x):0,E=x.split(" ").filter(Boolean).map(K=>mc.get(K)??K),A=K=>E.every(it=>K.includes(it)),P=[],G=g[l]<2020?null:ic(x)&&w.objects[Ve]?.[0]===Ps?Ve:cc(x)&&w.objects[Ce]?.[0]===_s?Ce:null,U=K=>{if(w.redirects[K]){if(!F)return;K=w.redirects[K]}let it=w.objects[K];if(it&&!(h==="frame"&&!bt(K,g[l]))&&!(F&&K!==(w.redirects[F]??F))){if(!F&&E.length){let ct=gc(K,it);if(!A(ct)&&K!==G)return}P.push(K)}},q=E.length>0&&!F,Y=(K,it)=>ot(K)[1]-ot(it)[1];if(h==="sites"&&!F){for(let{row:K}of Object.values(m.sites))U(K);if(G&&U(G),E.length){let K=new Set;for(let[it,ct]of vc())for(let gt of ct){let xt=it+"/"+ot(gt)[0];K.has(xt)||(K.add(xt),U(gt))}}q&&P.sort(Y)}else if(F)U(F);else{for(let it=1;it<w.objects.length;it++)U(it);let K=it=>{let ct=ot(it);return m.sites[ct[0]]?0:ct[6]==="survey"?1:ct[6]==="grove"?3:2};P.sort((it,ct)=>{let gt=K(it);return gt-K(ct)||(q&&gt===0?Y(it,ct):0)})}let X=h==="frame"||F?[]:Object.keys(m.essays).filter(K=>A(Us([m.models[K].name,m.essays[K].category,Qr[K]].join(" ")))),tt=q&&h==="sites"?[...P,...X]:[...X,...P],J=tt.length;T.textContent=J?`Найдено ${u(J)}${h==="frame"&&l>=0?` · ${g[l]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let et=document.createDocumentFragment();for(let K of tt.slice(0,Dn))et.append(xc(K,l));y.replaceChildren(et),i("more").hidden=J<=Dn}catch{e===Ns&&(T.textContent=Eo)}}function oi(t=""){_n="sites";let e=c("search");e.value=t,Ro("directory"),Cn()}function wc(){i("locate").onclick=()=>oi(),c("search").oninput=()=>{Cn()},i("more").onclick=()=>{Dn+=36,Cn(!1)};for(let t of document.querySelectorAll("[data-filter]"))t.onclick=()=>{_n=t.dataset.filter??"sites",Cn()}}var Os=["map","walk","run","fly"],ni=Os.slice(1),si=6,ri=1500;function Qt(t){return t.mode==="walk"||t.mode==="run"}function ii(t,e=!1){return t.mode==="run"||e?5:2.9}var Go={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function js(t,e){return{...Go,tilt:t<e*.8?47:Go.tilt}}var Xo=Math.PI/180,Ln=t=>Math.sin(Xo*t),qn=t=>Math.cos(Xo*t);function Ho(t,e){let[l,h]=e.origin,[y,T]=e.grid;return t.x=b(t.x,l+6,l+(y-1)*e.cell-6),t.y=b(t.y,h+6,h+(T-1)*e.cell-6),t.heading=(t.heading%360+540)%360-180,t.tilt=b(t.tilt,t.mode==="map"?12:-77,Qt(t)?74:90),t.distance=t.mode==="fly"?b(t.distance,si,ri):b(t.distance,18,7200),t}function Bs(t,e,l=Go){let h=t?.split(",");if(!h||h.length!==6||!h.every(P=>/^-?\d{1,5}(\.\d{1,4})?$/.test(P)))return{...l};let[y,T,w,x,F,E]=h.map(Number),A=Os[E];return A?Ho({x:y,y:T,distance:w,heading:x,tilt:F,mode:A},e):{...l}}function Un(t){return[t.x,t.y,t.distance,t.heading,t.tilt,Os.indexOf(t.mode)].map(e=>Math.round(e*100)/100).join(",")}function Nn(t,e,l){let h=Ln(t.heading),y=qn(t.heading),T=Ln(t.tilt),w=qn(t.tilt),x=[h*w,y*w,-T],F=[y,-h,0],E=[h*T,y*T,w],A=t.mode==="map",P=A?t.distance:0,G=t.x-P*x[0],U=t.y-P*x[1],q=Math.max(0,e.level(t.x,t.y)),Y=A?Math.max(q+Math.min(11,P*.09)+P*T,e.level(G,U)+2):q+(Qt(t)?1.72:t.distance),X=(A?.41:.57)*Math.max(1,Math.min(1.7,.87/l));return{eye:[G,U,Y],right:F,up:E,forward:x,horizontal:X*l,vertical:X,near:A?Math.max(.35,P*.005):.14,far:15e3}}function Mc(t,e,l,h){let y=e-t.eye[0],T=l-t.eye[1],w=h-t.eye[2],x=E=>E[0]*y+E[1]*T+E[2]*w,F=x(t.forward);return{x:.5+x(t.right)/(2*F*t.horizontal),y:.5-x(t.up)/(2*F*t.vertical),depth:F}}function Vs(t,e,l,h){let y=(l*2-1)*t.horizontal,T=(1-h*2)*t.vertical,w=t.forward.map((P,G)=>P+y*t.right[G]+T*t.up[G]);if(w[2]>-.1)return;let[x,F,E]=t.eye,A=-E/w[2];for(let P=0;P<4;P++)A=(Math.max(0,e.level(x+A*w[0],F+A*w[1]))-E)/w[2];if(!(A<=0||A>t.far))return{x:x+A*w[0],y:F+A*w[1]}}function io(t,e,l){let h=Ln(t.heading),y=qn(t.heading);t.x+=e*y+l*h,t.y+=l*y-e*h}function Tc(t,e,l,h,y=.5,T=.5){let w=Vs(Nn(t,e,l),e,y,T);t.distance=b(t.distance*h,18,7200);let x=Vs(Nn(t,e,l),e,y,T);w&&x&&(t.x+=w.x-x.x,t.y+=w.y-x.y)}var $s=new TextDecoder("utf-8",{fatal:!0});function yt(t){if(!t)throw new Error("Повреждены данные 3D-карты")}function kc(t,e){let l=new DataView(e).getUint32(0,!0);yt(l%4===0&&l+4+4*t.count*(13+t.eras.length)===e.byteLength);let h=JSON.parse($s.decode(new Uint8Array(e,4,l))),y=new Float32Array(e,4+l);yt(h.format===t.format&&y.every(Number.isFinite)&&h.binding.length===3&&h.binding[0]===m.world&&h.binding[1]===m.catalogue&&h.binding[2]===m.assets["profiles.bin"]&&h.dates.length===g.length&&h.extra.length+m.count===t.count&&Object.keys(h.houses).length+m.blocks===t.blocks);for(let[w,x,F,E,A]of h.dates){yt(t.eras.includes(w)&&t.seasons.includes(x)&&t.seasons.includes(F)&&Number.isFinite(E)&&E>=0&&E<=1&&A.length<100);for(let[P,G,U]of A)yt(Number.isInteger(P)&&P>0&&P<=m.count&&ot(P)[6]==="navigation"&&Number.isFinite(G)&&Number.isFinite(U))}for(let w of h.extra){let[x,F,E]=w;yt(w.length===11&&Number.isInteger(F)&&Number.isInteger(E)&&F>=1010&&F<E&&E<=2027&&(w[6]==="tree"&&x==="tilia"||w[6]==="survey"&&Object.hasOwn(h.houses,x)))}let T=new Set;for(let w of t.quarters){let x=h.quarters[w];yt(x.length>0&&Object.hasOwn(m.assets,`city3d-tile-${w}.bin`));for(let F of x){yt(Number.isInteger(F)&&F>0&&F<=t.count&&!T.has(F));let E=F<=m.count?ot(F)[0]:h.extra[F-m.count-1][0];yt(Object.hasOwn(W.houses,E)||Object.hasOwn(h.houses,E)&&h.houses[E][9]===`city3d-tile-${w}.bin`),T.add(F)}}return yt(T.size===t.blocks),{plan:h,fields:y}}function ai(t,e,l,h){let[y,T]=t.grid;yt(l.byteLength===y*T*2);let w=new Int16Array(l),x=new Float32Array(w.length),F=0;for(let A=0;A<x.length;A++){F=(A%y===0?0:F)+w[A];let P=F*.01+(h?.values[A]??0);yt(P>=-100&&P<=300),x[A]=P}return{era:e,values:x,level:(A,P)=>{let G=(A-t.origin[0])/t.cell,U=(P-t.origin[1])/t.cell;if(G<0||G>=y-1||U<0||U>=T-1)return-20;let q=Math.floor(G),Y=Math.floor(U),X=Y*y+q,tt=G-q,J=U-Y;return(x[X]*(1-tt)+x[X+1]*tt)*(1-J)+(x[X+y]*(1-tt)+x[X+y+1]*tt)*J}}}var Ac={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},Ec=[0,1,3,3,2,0];function On(t,e,l=!1){let{count:h,origin:y,size:T,parts:w}=Ft(t),x=new Float32Array(h*4),F=new Uint32Array(x.buffer),E=0;for(let{points:P,rgbm:G}of w){let U=e.get(G);yt(U!==void 0);let q=l&&U===5;q&&yt(P.length%18===0);let Y=G&16777215|(q?11:U)<<24;for(let X=0;X<P.length;X+=3)x[E++]=y[0]+T[0]*(P[X]/65535),x[E++]=y[1]+T[1]*(P[X+1]/65535),x[E++]=y[2]+T[2]*(P[X+2]/65535),F[E++]=q?Y|Ec[X/3%6]<<28:Y}let A=Math.hypot(...y.map((P,G)=>Math.max(Math.abs(P),Math.abs(P+T[G]))));return yt(A>0&&A<2e3),{data:x,radius:A,top:y[2]+T[2],bottom:y[2]}}function Gs(t,e){let l=e.reduce((T,w)=>T+(t.get(ot(w)[0])?.data.length??0)/4,0),h=new Float32Array(l*5),y=0;for(let T of e){let w=ot(T)[0],x=t.get(w);yt(x),(T===Ve&&w===Ps||T===Ce&&w===_s||yn.has(w))&&(h.facades??=[]).push({id:T,start:y/5,end:y/5+x.data.length/4});for(let F=0;F<x.data.length;F+=4)h[y++]=x.data[F],h[y++]=x.data[F+1],h[y++]=x.data[F+2],h[y++]=x.data[F+3],h[y++]=T}return h}var Rc=class dc{constructor(e,l,h,y,T){this.meta=e,this.plan=l,this.fields=h,this.base=y;for(let[E,A]of Object.entries(l.palette)){yt(/^[0-9a-f]{8}$/.test(E));let P=E.match(/../g)??[];this.palette.set(Number.parseInt(P.reverse().join(""),16),Ac[A]??0)}let{base:w,overview:x}=JSON.parse($s.decode(T)),F=new Map;for(let E=1;E<=e.count;E++){let A=E>m.count?l.extra[E-m.count-1][0]:ot(E)[0];if(yn.has(A)&&(yt(!this.summerRows.has(A)),this.summerRows.set(A,E)),this.forms.has(A)||(yt(Object.hasOwn(w,A)),this.forms.set(A,On($(w[A]),this.palette))),W.redirects[E]||Object.hasOwn(W.houses,A)||Object.hasOwn(l.houses,A))continue;let P=F.get(A)??[];P.push(E),F.set(A,P)}for(let[E,A]of F){let P=this.forms.get(E);yt(P&&Object.hasOwn(m.assets,`mesh-${E}.bin`)),this.groups.push({key:E,rows:A,form:P,coarse:Object.hasOwn(x,E)?On($(x[E]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(E)||["tree","garden","grove","avenue"].includes(ot(A[0])[6])})}this.tiles=new Map(e.quarters.map(E=>[E,l.quarters[E]])),yt(Object.keys(w).length===this.forms.size&&Object.keys(x).every(E=>F.has(E))),pt(l.extra,l.houses)}meta;plan;fields;base;groups=[];summerRows=new Map;forms=new Map;tiles;palette=new Map;static async load(e,l){let h=m.city;yt(h?.format==="Y3D1"&&h.grid.every(A=>Number.isInteger(A)&&A>1&&A<=4096)&&h.count>=m.count&&h.count<=1e5&&h.cell>0&&h.cell<=20);let y=h.eras[h.eras.length-1],[T,w,x]=await Promise.all([Q("city3d-layout.bin",e,l),Q("city3d-forms.bin",e,l),Q(`city3d-land-${y}.bin`,e,l),st()]);e.throwIfAborted();let{plan:F,fields:E}=kc(h,T);return new dc(h,F,E,ai(h,y,x),w)}async detail(e,l){let h=await Q(e,l);if(e.startsWith("mesh-"))return On(h,this.palette).data;let y=Number(e.slice(12,-4)),T=this.tiles.get(y),w=JSON.parse($s.decode(h));yt(T&&Object.keys(w).length===T.length);let x=new Map;for(let F of T){let E=ot(F)[0];yt(Object.hasOwn(w,E)),x.set(E,On($(w[E]),this.palette,!0))}return Gs(x,T)}epoch(e,l,h){let[y,T,w,x,F]=this.plan.dates[e];yt(y===l.era);let E=this.meta.count,A=this.fields,P=this.meta.eras.indexOf(y)+13,G=fi(g[e]),U=hc(g[e],G,this,ot),q=new Float32Array(Math.ceil(((U?.count??E)+1)/256)*4096);for(let tt=0;tt<E;tt++){let J=tt+1,et=ot(J),K=J*16;q[K]=A[tt],q[K+1]=A[E+tt],q[K+2]=A[P*E+tt],q[K+3]=A[2*E+tt];for(let it=0;it<3;it++)q[K+4+it]=A[(3+it)*E+tt],q[K+8+it]=A[(6+it)*E+tt],q[K+12+it]=A[(9+it)*E+tt];q[K+7]=A[12*E+tt],q[K+11]=W.redirects[J]||!bt(J,g[e])?et[2]:et[1],q[K+15]=et[2]}for(let[tt,J]of this.plan.growth){let et=J[e];if(et)for(let K=4;K<=6;K++)q[tt*16+K]*=et}for(let[tt,J,et]of F)q[tt*16]=J,q[tt*16+1]=et;h&&ec(q,ot,h.clearings),U?.apply(q,l);let Y=$a(this,g[e],q,l,m.sites,ot),X;if(g[e]<2026){let tt=new Fi(this,{index:e,positions:q,surface:l,park:U,summer:Y},void 0,!0),J=U?et=>ot(U.publicId(et)):ot;X=ba(U??this,g[e],G,q,l,J,tt)}return{forest:X,index:e,surface:l,covers:[T,w],blend:x,positions:q,gardens:G,summer:Y,park:U,gardenKey:G.join("/")+(U?"/vlas-modern":""),december:h}}async prepare(e,l,h){let y=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let x of l)y.set(x.surface.era,Promise.resolve(x.surface));let T=new Map;for(let x of new Set(e)){let F=l.find(G=>G.index===x);if(F){T.set(x,Promise.resolve(F));continue}let E=this.plan.dates[x][0],A=y.get(E)??Q(`city3d-land-${E}.bin`,h).then(G=>ai(this.meta,E,G,this.base));y.set(E,A);let P=g[x]===2026?Q("city3d-december.bin",h).then(oc):void 0;T.set(x,Promise.all([A,P]).then(([G,U])=>this.epoch(x,G,U)))}let w=new Map(await Promise.all(Array.from(T,async([x,F])=>[x,await F])));return e.map(x=>{let F=w.get(x);return yt(F),F})}};function ci([t,e]){return{x:(t.x+e.x)/2,y:(t.y+e.y)/2,span:Math.max(3,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x)}}function Wo(t){t.mode!=="map"&&(t.distance=t.mode==="fly"?Math.max(100,t.distance*1.6):Math.min(t.distance,260),t.mode="map",t.tilt=42)}function Fc(t,e){let l=new Set,h=new Map,y=o("city-stick"),T=o("city-pins"),w=y.querySelector("span"),x={x:0,y:0},F=0,E=0,A,P=!1,G=0;function U(H){let lt=e.current();if(!lt||!m.city)return;let mt=lt.display.view,Tt=mt.mode;H(mt),Tt!=="map"&&mt.mode==="map"&&xt(),Ho(mt,m.city),e.move()}function q(H,lt){let mt=e.current();if(!mt)return;let{display:Tt,renderer:Rt}=mt;U(wt=>{if(wt.mode==="fly"){wt.distance/=H;return}if(Qt(wt)){H>1?Wo(wt):mt.streets?.move(wt,0,.45*ii(wt));return}let Ct=t.getBoundingClientRect(),Lt=Tt.layout==="side"?2:1,Wt=lt?(lt.x-Ct.left)/Ct.width*Lt:.5,Ue=lt?(lt.y-Ct.top)/Ct.height:.5;Tc(wt,Rt.surface(),Ct.width/Ct.height/Lt,H,Wt-Math.floor(Wt),Ue)})}function Y(H,lt){let mt=e.current();if(!mt)return;let{renderer:Tt,display:Rt}=mt,wt=t.getBoundingClientRect(),Ct=wt.width/(Rt.layout==="side"?2:1);U(Lt=>{let Wt=lt.x-H.x,Ue=lt.y-H.y;if(Lt.mode!=="map"||P){Lt.heading+=Wt*(Lt.mode==="map"?.28:-.25),Lt.tilt-=Ue*.2;return}let er=Tt.surface(),So=Nn(Lt,er,Ct/wt.height),ts=ho=>Vs(So,er,(ho.x-wt.left)/Ct-G,(ho.y-wt.top)/wt.height),lo=ts(H),fo=ts(lt),Xe=2*So.vertical*Lt.distance/wt.height;lo&&fo&&Math.hypot(lo.x-fo.x,lo.y-fo.y)<Math.max(12,Xe*Math.hypot(Wt,Ue)*9)?(Lt.x+=lo.x-fo.x,Lt.y+=lo.y-fo.y):io(Lt,-Wt*Xe,Ue*Xe/Math.max(.22,Math.sin(Xo*Lt.tilt)))})}t.oncontextmenu=T.oncontextmenu=H=>H.preventDefault(),t.onpointerdown=T.onpointerdown=H=>{if(!e.current()||H.button>2||h.size>=2)return;let lt=H.target instanceof HTMLButtonElement?H.target:void 0;if(lt&&H.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(H.pointerId),h.set(H.pointerId,{x:H.clientX,y:H.clientY}),h.size>1){A=void 0;return}P=H.button!==0||H.shiftKey,G=e.current()?.display.layout==="side"&&H.clientX-t.getBoundingClientRect().left>=t.clientWidth/2?1:0,A=P?void 0:{x:H.clientX,y:H.clientY,pin:lt}},t.onpointermove=H=>{let lt=h.get(H.pointerId);if(!lt)return;let mt={x:H.clientX,y:H.clientY};if(A&&Math.hypot(A.x-mt.x,A.y-mt.y)<5)return;A=void 0;let Tt=h.size===2?ci([...h.values()]):void 0;if(h.set(H.pointerId,mt),!Tt)return Y(lt,mt);let Rt=ci([...h.values()]),wt=e.current();wt&&!Qt(wt.display.view)&&q(Tt.span/Rt.span,Rt),U(Ct=>{Ct.heading+=(Tt.angle-Rt.angle)/Xo,Ct.tilt-=(Rt.y-Tt.y)*.25})},t.onpointerup=H=>{let lt=h.has(H.pointerId)&&h.size===1?A:void 0;if(h.delete(H.pointerId),A=void 0,lt){if(lt.pin)return lt.pin.click();let mt=t.getBoundingClientRect();e.pick((H.clientX-mt.left)/mt.width,(H.clientY-mt.top)/mt.height)}},t.onpointercancel=t.onlostpointercapture=H=>{h.delete(H.pointerId),A=void 0},t.onwheel=T.onwheel=H=>{if(!e.current()||H.ctrlKey&&H.deltaMode!==0)return;H.preventDefault();let lt=H.deltaMode===0?1:H.deltaMode===1?17:240;q(Math.exp(b(H.deltaY*lt*.0017,-.54,.54)),{x:H.clientX,y:H.clientY})};let X=()=>U(H=>{Wo(H),H.tilt=H.tilt>=89.99?js(t.clientWidth,t.clientHeight).tilt:90}),tt=()=>U(H=>{H.heading=0}),J=()=>U(H=>Object.assign(H,js(t.clientWidth,t.clientHeight)));i("city-in").onclick=()=>q(.7),i("city-out").onclick=()=>q(1/.7),i("city-plan").onclick=X,i("city-north").onclick=tt,i("city-reset").onclick=J,i("city-left").onclick=()=>U(H=>{H.heading-=22.5}),i("city-right").onclick=()=>U(H=>{H.heading+=22.5}),i("city-up").onclick=()=>U(H=>{H.tilt-=12}),i("city-down").onclick=()=>U(H=>{H.tilt+=12});for(let H of ni)i(`city-${H}`).onclick=()=>e.travel(H);let et=(...H)=>Number(H.some(lt=>l.has(lt)));function K(H){let lt=e.current();if(!lt)return;let mt=x.x+et("KeyD","ArrowRight")-et("KeyA","ArrowLeft"),Tt=x.y+et("KeyW","ArrowUp")-et("KeyS","ArrowDown"),Rt=H/Math.max(1,Math.hypot(mt,Tt));U(wt=>{if(wt.heading+=(et("KeyE")-et("KeyQ"))*68*H,wt.tilt+=(et("KeyF")-et("KeyR"))*46*H,Qt(wt)){let Ct=ii(wt,et("ShiftLeft","ShiftRight"));lt.streets?.move(wt,mt*Rt*Ct,Tt*Rt*Ct)}else if(wt.mode==="fly"){let Ct=et("PageUp")-et("PageDown");wt.distance*=Math.exp(Ct*H);let Lt=b(wt.distance*.55,12,240);io(wt,mt*Rt*Lt,Tt*Rt*Lt)}else io(wt,mt*wt.distance*.46*Rt,Tt*wt.distance*.46*Rt)})}function it(H){if(F=0,!e.current()||document.querySelector("dialog[open]"))return xt();!x.x&&!x.y&&!_t.some(lt=>l.has(lt))||(K(b((H-E)/1e3,0,.12)),E=H,F=requestAnimationFrame(it))}function ct(){F||(E=performance.now(),K(.04),F=requestAnimationFrame(it))}function gt(){x={x:0,y:0},w&&(w.style.transform="")}function xt(){l.clear(),h.clear(),A=void 0,gt(),cancelAnimationFrame(F),F=0}function Xt(H){if(!y.hasPointerCapture(H.pointerId))return;let lt=y.getBoundingClientRect(),mt=H.clientX-lt.x-lt.width*.5,Tt=H.clientY-lt.y-lt.height*.5,Rt=Math.max(26,Math.hypot(mt,Tt));x={x:mt/Rt,y:-Tt/Rt},w&&(w.style.transform=`translate(${x.x*26}px,${-x.y*26}px)`),ct()}y.onpointerdown=H=>{y.setPointerCapture(H.pointerId),Xt(H)},y.onpointermove=Xt,y.onpointerup=y.onpointercancel=y.onlostpointercapture=gt;let _t=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",H=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&o("atlas-sections").matches(":popover-open")||H.defaultPrevented||H.metaKey||H.ctrlKey||H.altKey||o("city").hidden)return;let lt=e.current()?.display.view;if(H.key==="Escape")lt&&lt.mode!=="map"?e.travel("map"):e.exit();else{if(!lt||H.target instanceof HTMLInputElement)return;if(_t.includes(H.code)){if((H.code==="PageUp"||H.code==="PageDown")&&lt.mode!=="fly")return;if(l.has(H.code))return H.preventDefault();l.add(H.code),ct()}else if(H.code==="ShiftLeft"||H.code==="ShiftRight"){Qt(lt)&&l.add(H.code);return}else if(H.code==="KeyN")tt();else if(H.code==="KeyT")X();else if(H.code==="Digit0")J();else if(H.key==="+"||H.key==="="||H.code==="NumpadAdd")q(.8);else if(H.key==="-"||H.code==="NumpadSubtract")q(1.25);else if(H.key==="Enter"&&H.target===t)e.pick(.5,.5);else return}H.preventDefault()}),window.addEventListener("keyup",H=>l.delete(H.code)),window.addEventListener("blur",xt),xt}var li=["a","b"],Sc=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function fi(t){return Object.keys(m.landscape).filter(e=>{let[l,h]=m.landscape[e];return l<=t&&t<h})}let hi=Object.entries(m.december).filter(([,t])=>t.model),di=hi.map(([,t])=>t.model),Ic=new Map(Object.entries(m.december).map(([t,e])=>[e.camera.join(","),t]));function Xs(t,e){let l=Bs(m.december[t].camera.join(","),m.city),h=Dt.clientWidth/Math.max(1,Dt.clientHeight)/(e==="side"?2:1);if(t==="square"&&h<1.39){let y=.41*h*b(.87/h,1,1.7);l.distance=Math.max(l.distance,76/y),l.x+=6,l.y-=8}else if(t==="firebird"&&h<.47){let y=b(5.55/(.9689999999999999*h)-13,0,17);l.x-=y*Ln(l.heading),l.y-=y*qn(l.heading),l.tilt=-Math.atan(1.55/(13+y))/Xo}return Ho(l,m.city)}function ui(t,e){let l=Un(t);return Ic.get(l)??["square","firebird"].find(h=>Un(Xs(h,e))===l)}function Hs(t){let e=o("winter-selection"),l=m.december[t];if(e.hidden=!l?.model,e.replaceChildren(),e.hidden)return;let h=k("button",l.title);v(h,"Подойти ближе · "+l.title),h.append(S("right")),h.onclick=()=>o("winter-stops").querySelector('[data-winter-look="'+t+'"]').click(),e.append(h,k("p",l.note))}function zc(t,e){let l=o("winter-tours"),h={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},y=A=>()=>{g[Mt[At]]===2026&&(ve(),d("city-spots").close(),t(Xs(A,ht.layout)),Dt.focus({preventScroll:!0}))};for(let[A,P]of Object.entries(m.december)){if(P.parent)continue;let G=k("button",h[A]);G.dataset.winter=A,v(G,h[A]+" · "+P.title+" · декабрь 2026 года"),G.onclick=y(A),l.append(G);let U=k("button",P.title);U.append(S("right")),U.onclick=y(A);let q=k("section");q.append(U,k("p",P.note));let Y=k("div");Y.className="winter-looks";for(let[X,tt]of Object.entries(m.december)){if(tt.parent!==A)continue;let J=k("button",tt.title);J.prepend(S("place")),J.dataset.winterLook=X,J.title=tt.note,v(J,tt.title+" · "+tt.note),J.onclick=y(X),Y.append(J)}Y.childElementCount&&q.append(Y),o("winter-stops").append(q)}_(o("winter-sources"),Yr(2026)[3]),_(o("sobornaya-sources"),oa);for(let[A,P,G,U,q,Y]of Sc){let X=k("button",A);X.prepend(S("place")),X.append(S("right")),X.onclick=()=>{d("city-spots").close(),t({...Go,x:P,y:G,distance:U,heading:q,tilt:Y})},o("city-stops").append(X)}i("city-places").onclick=()=>{let A=g[Mt[At]];o("winter-places").hidden=A!==2026,o("winter-notes").open=!1,Hs(A===2026?ui(ht.view,ht.layout):void 0);let P=o("street-places"),G=St?.epochs.find(X=>g[X.index]===A),U=St?.layers.get(G)?.street?.visits??[];o("sobornaya-notes").hidden=!U.some(([X])=>X==="sobornaya"),P.hidden=!U.length,P.querySelector("details").open=!1,o("street-heading").textContent="Улицы на уровне глаз · "+A;let q=o("street-stops");q.replaceChildren();for(let[X,tt,J,et,K,it]of U){let ct=k("button",tt);ct.dataset.street=X,ct.prepend(S("walk")),ct.append(S("right")),ct.onclick=()=>{ve(),d("city-spots").close(),t({x:J,y:et,distance:60,heading:K,tilt:it,mode:"walk"},!0),Dt.focus({preventScroll:!0})},q.append(ct)}o("garden-heading").textContent="Сады и улицы · "+A;let Y=o("garden-stops");Y.replaceChildren();for(let X of fi(A)){let[,,tt,J]=m.landscape[X],et=k("button",tt);et.title=J,et.dataset.garden=X,et.append(S("right")),et.onclick=()=>{d("city-spots").close(),t(Bs(m.gardenFocus[X].camera.join(","),m.city))};let K=k("section");K.dataset.area=X;let it=k("details");it.append(k("summary","История и источники"),k("p",J));let ct=k("div",void 0,"links");if(_(ct,m.landscape[X][4]),it.append(ct),m.gardenFocus[X].walk){let gt=k("a","Прогулка по Стрелке · "+A);gt.href="/yaroslavl-walk#garden="+X+"&year="+A,it.append(gt)}K.append(et,it),Y.append(K)}Ro("city-spots"),o("city-options").scrollTop=0};for(let A of[1010,1250,1500,1700,1800,1900,2026]){let P=k("span",String(A));P.style.left=`${100*R(A)/M}%`,o("city-ticks").append(P)}let T=o("city-seam"),w=A=>{let P=b(A,0,100);T.setAttribute("aria-valuenow",String(Math.round(P))),T.style.setProperty("--divide",`${P}%`),e(P)},x=()=>Number(T.getAttribute("aria-valuenow")),F=0,E=0;T.onpointerdown=A=>{T.setPointerCapture(A.pointerId),F=A.clientX,E=x()},T.onpointermove=A=>{T.hasPointerCapture(A.pointerId)&&w(E+100*(A.clientX-F)/o("city-map").clientWidth)},T.onkeydown=A=>{if(A.key==="ArrowLeft")w(x()-3);else if(A.key==="ArrowRight")w(x()+3);else if(A.key==="Home")w(0);else if(A.key==="End")w(100);else return;A.preventDefault(),A.stopPropagation()}}function jn(t,e){let{layout:l,active:h}=t;o("city").dataset.layout=l;let y=i("city-night");y.hidden=l==="one"?g[Mt[h]]===2026:li.every(x=>g[Mt[x]]===2026),a(y,!!t.night);for(let x of["one","side","curtain"])a(i(`city-${x}`),l===x);for(let x of li){let F=i(`city-${x}`);F.hidden=l==="one"&&x!==h,a(F,x===h);let E=F.querySelector("span"),A=F.querySelector("strong");E&&(E.textContent=l==="one"?"Год":x==="a"?"Слева":"Справа");let P=x===h?e:Mt[x];A&&(A.textContent=String(g[P])),v(F,(l==="one"?"Выбрать дату":x==="a"?"Год слева":"Год справа")+" · "+g[P])}I(c("city-year"),e),i("city-prev").disabled=e<=0,i("city-next").disabled=e>=M;let[,T,w]=Yr(g[e]);o("winter-tours").hidden=g[e]!==2026||g[Mt[h]]!==2026,o("city-era").textContent=T,v(i("city-dates"),`Ключевые даты · ${T}. ${w}`)}function Pc(t,e){let{view:l,layout:h,split:y}=t;if(!o("winter-tours").hidden){let U=ui(l,h),q=m.december[U]?.parent??U;for(let Y of o("winter-tours").querySelectorAll("button"))Y.dataset.winter===q?Y.setAttribute("aria-current","location"):Y.removeAttribute("aria-current")}let T=i("city-north").querySelector("svg");T&&(T.style.transform=`rotate(${-l.heading}deg)`);let w=l.mode==="map",x=l.mode==="fly";a(i("city-plan"),w&&l.tilt===90);for(let U of ni)a(i(`city-${U}`),l.mode===U);o("city-stick").hidden=w;let F=i("city-in"),E=i("city-out"),A=o("city-altitude");if(A.hidden===x&&(A.hidden=!x,F.replaceChildren(S(x?"altitude":"add")),E.replaceChildren(S(x?"altitude":"less")),v(F,x?"Подняться (+ или Page Up)":"Приблизить карту"),v(E,x?"Снизиться (− или Page Down)":"Отдалить карту")),x){let U=`${Math.round(l.distance)} м`;A.textContent!==U&&(A.textContent=U)}F.disabled=x?l.distance>=ri:!w||l.distance<=18,E.disabled=x?l.distance<=si:w&&l.distance>=7200;let P=o("city-metre");if(P.hidden=!w,w){let U=e.frame(t).vertical*2*l.distance/Math.max(1,e.canvas.clientHeight),q=10**Math.floor(Math.log10(U*90)),Y=q*([5,2,1].find(X=>X*q<=90*U)??1);P.style.width=`${Y/U}px`,P.textContent=Y>=1e3?`${u(Y/1e3)} км`:`${u(Y)} м`}let G=o("city-seam");G.hidden=h==="one",G.tabIndex=h==="curtain"?0:-1,G.setAttribute("aria-hidden",String(h!=="curtain")),G.setAttribute("aria-valuenow",String(Math.round(y))),G.setAttribute("aria-valuetext",`${Math.round(y)}% слева`),G.style.setProperty("--divide",`${h==="side"?50:y}%`)}var _c=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function Dc(t,e,l,h){let y=o("city-pins"),{layout:T,view:w,active:x,split:F}=t;if(y.hidden||w.mode!=="map"||w.tilt<24||w.distance<225){y.replaceChildren();return}let E=l.frame(t),A=l.canvas.clientWidth,P=l.canvas.clientHeight,G=i("city-names").getBoundingClientRect().right,U=A<600?3:6,q=[];for(let[X,tt]of l.epochs.entries()){let J=g[tt.index],et=tt.positions,K=T==="one"?x:X===0?"a":"b",it=T==="side"?A/2:A*F/100,ct=X===1?it:0,gt=X===0&&T!=="one"?it:A,xt=ut(t.selected,tt.index),Xt=_c.map(([_t,H])=>[m.sites[_t]?.row,H]);if(xt){let _t=Xt.find(([H])=>H===xt)?.[1]??$o(ot(xt));Xt.unshift([xt,_t.length>27?`${_t.slice(0,26)}…`:_t])}for(let[_t,H]of Xt){if(!_t)continue;let lt=ot(_t);if(J<lt[1]||J>=lt[2])continue;let mt=_t*16,Tt=(e.forms.get(lt[0])?.top??0)*et[mt+6],Rt=Mc(E,et[mt],et[mt+1],et[mt+2]+Tt);if(Rt.depth<60)continue;let wt=Rt.x*(T==="side"?A*.5:A)+(T==="side"?ct:0),Ct=Rt.y*P,Lt=H.length*3.9+15;if(!(wt-Lt<ct+10||wt+Lt>Math.min(A-76,gt-10)||Ct<(wt-Lt<G+10?128:68)||Ct>P-(A<616?157:115))&&!q.some(Wt=>Math.abs(Wt.x-wt)<Lt+Wt.half+15&&Math.abs(Wt.y-Ct)<69)&&(q.push({id:_t,selected:_t===xt,index:tt.index,side:K,title:H,x:wt,y:Ct,half:Lt}),q.filter(Wt=>Wt.side===K).length>=U/(T==="one"?1:2)))break}}let Y=new Map(Array.from(y.querySelectorAll("button"),X=>[X.dataset.pin,X]));for(let{id:X,selected:tt,index:J,side:et,title:K,x:it,y:ct}of q){let gt=`${et}-${X}`,xt=Y.get(gt)??k("button",K);xt.dataset.pin=gt,xt.dataset.row=String(X),xt.style.left=`${Math.round(it)}px`,xt.style.top=`${Math.round(ct)}px`,xt.setAttribute("aria-current",String(tt)),v(xt,`${K} · ${g[J]}`),xt.onclick=()=>h(X,J,et),xt.isConnected||y.append(xt),Y.delete(gt)}for(let X of Y.values())X.remove()}var ao=class{constructor(t,e,l,h){this.gl=t;let y=t.createProgram();yt(y),this.program=y;try{for(let[T,w]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,l]]){let x=t.createShader(T);yt(x);try{t.shaderSource(x,w),t.compileShader(x),t.attachShader(y,x)}finally{t.deleteShader(x)}}t.linkProgram(y),h?h.push(this):this.verify()}catch(T){throw t.deleteProgram(y),T}}gl;locations=new Map;program;verify(){let{gl:t,program:e}=this;if(t.getProgramParameter(e,t.LINK_STATUS))return;let l=(t.getAttachedShaders(e)??[]).filter(h=>!t.getShaderParameter(h,t.COMPILE_STATUS)).map(h=>t.getShaderInfoLog(h));throw new Error(l.join(`
`)||t.getProgramInfoLog(e)||"Pipeline")}at(t){return this.locations.has(t)||this.locations.set(t,this.gl.getUniformLocation(this.program,t)),this.locations.get(t)??null}use(t,e,l){let h=this.gl;h.useProgram(this.program),h.uniform3fv(this.at("eye"),t.eye),h.uniform3fv(this.at("rightAxis"),t.right),h.uniform3fv(this.at("upAxis"),t.up),h.uniform3fv(this.at("forwardAxis"),t.forward),h.uniform3fv(this.at("pivot"),e),h.uniform1f(this.at("span"),l);let{horizontal:y,vertical:T,near:w,far:x}=t;h.uniform4f(this.at("lens"),y,T,(x+w)/(x-w),-2*x*w/(x-w))}sampler(t,e,l){let h=this.gl;h.activeTexture(h.TEXTURE0+e),h.bindTexture(h.TEXTURE_2D,l),h.uniform1i(this.at(t),e)}};function Yo(t,e=!1){let l=t.createTexture();yt(l),t.bindTexture(t.TEXTURE_2D,l);for(let h of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,h,t.CLAMP_TO_EDGE);for(let h of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,h,e?t.LINEAR:t.NEAREST);return l}function Cc(t,e,l){let h=Yo(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.R16F,e.grid[0],e.grid[1],0,t.RED,t.FLOAT,l.values),h}function Lc(t,e,l){let h=Yo(t),y=e.slice(),T=g[l];for(let w=0;w<e.length;w+=16){let x=e[w+11]<=T&&T<e[w+15];if(y[w+3]=0,x&&T===2026&&w/16<=m.city.count){let F=ot(w/16);y[w+3]=+(F[6]==="site")}y[w+11]=x?Math.cos(e[w+3]):2,y[w+15]=Math.sin(e[w+3]);for(let F=0;F<3;F++)y[w+8+F]=Math.sqrt(e[w+8+F]),y[w+12+F]=Math.sqrt(e[w+12+F])}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,1024,e.length/4096,0,t.RGBA,t.FLOAT,y),h}function Bn(t,e){let l=Yo(t,!0);try{return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),l}catch(h){throw t.deleteTexture(l),h}}var pi=class{constructor(t,e,l){this.gl=t,this.size=e;let h=t.createFramebuffer();yt(h),this.buffer=h;try{t.bindFramebuffer(t.FRAMEBUFFER,h),this.attach(t,e,l)}catch(y){throw this.dispose(),y}finally{t.bindFramebuffer(t.FRAMEBUFFER,null)}}attach(t,e,l){this.depth=Yo(t,l),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,e,e,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.depth,0),l?(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)):(this.color=Yo(t),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e,e,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.color,0)),yt(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE)}gl;size;buffer;depth;color;dispose(){this.depth&&this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function mi(t,e){let l=e?4:5,h=new Uint32Array(t.buffer,t.byteOffset,t.length),y=h.length/l;yt(y>0&&Number.isInteger(y)&&y%3===0);let T=2**Math.ceil(Math.log2(2*y)),w=new Uint32Array(T),x=new Uint32Array(h.length),F=y<65535?new Uint16Array(y):new Uint32Array(y),E=0;for(let P=0;P<y;P++){let G=P*l,U=0;for(let Y=0;Y<l;Y++)U=Math.imul(U^h[G+Y],2654435761);let q=(U^U>>>16)&T-1;for(;w[q];){let Y=(w[q]-1)*l,X=0;for(;X<l&&x[Y+X]===h[G+X];)X++;if(X===l)break;q=q+1&T-1}if(!w[q]){for(let Y=0;Y<l;Y++)x[E*l+Y]=h[G+Y];w[q]=++E}F[P]=w[q]-1}let A=x.subarray(0,E*l);return{packed:A,indices:F,bytes:A.byteLength+F.byteLength,facades:t.facades}}var co=class{constructor(t,e,l){this.gl=t;let h=l?16:20,{packed:y,indices:T,bytes:w}=e instanceof Float32Array?mi(e,!!l):e;this.count=T.length,this.facades=e.facades;let x=t.createVertexArray(),F=t.createBuffer();yt(x&&F),this.vao=x,this.buffer=F,this.elements=t.createBuffer(),this.bytes=w,this.indexType=T.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,t.bindVertexArray(x),t.bindBuffer(t.ARRAY_BUFFER,F),t.bufferData(t.ARRAY_BUFFER,y,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.elements),t.bufferData(t.ELEMENT_ARRAY_BUFFER,T,t.STATIC_DRAW);for(let E=0;E<3;E++)t.enableVertexAttribArray(E);t.vertexAttribPointer(0,3,t.FLOAT,!1,h,0),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!1,h,12),l?(t.bindBuffer(t.ARRAY_BUFFER,l),t.vertexAttribPointer(2,1,t.FLOAT,!1,4,0),t.vertexAttribDivisor(2,1)):t.vertexAttribPointer(2,1,t.FLOAT,!1,h,16),t.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function bi(t,e,l,h){let y=[],T=Math.min(t-1,Math.max(0,Math.round(e))),w=x=>Math.max(1,Math.floor(Math.max(l*.43,Math.abs(x-T))/h));for(let x=T;x>0;x-=w(x))y.push(x);y.push(0),y.reverse();for(let x=T+w(T);x<t-1;x+=w(x))y.push(x);return T!==t-1&&y.push(t-1),y}function qc(t,e){let{forward:l,right:h,up:y,vertical:T,horizontal:w,eye:x}=t,E=[l,...[1,-1].flatMap(A=>[l.map((P,G)=>P*w+A*h[G]),l.map((P,G)=>P*T+A*y[G])])].map(([A,P,G])=>({nx:A,ny:P,bias:(A*(e.origin[0]-x[0])+P*(e.origin[1]-x[1])+G*((G>0?300:0)-x[2]))/e.cell}));return(A,P)=>{let G=0,U=e.grid[0]-1;for(let{nx:q,ny:Y,bias:X}of E){let tt=-(X+Y*(Y>0?P:A));if(q>0)G=Math.max(G,tt/q);else if(q<0)U=Math.min(U,tt/q);else if(tt>0)return}if(G<=U)return[G,U]}}var Uc=class{constructor(t){this.gl=t,this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.UNSIGNED_SHORT,!1,4,0),t.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(t,e,l,h,y,T){let w=this.gl,x=T?15:36,F=bi(t.grid[0],(l-t.origin[0])/t.cell,y/t.cell,x),E=bi(t.grid[1],(h-t.origin[1])/t.cell,y/t.cell,x);this.count=(E.length-1)*(F.length*2+2);let A=new Uint16Array(this.count*2),P=0,G=qc(e,t);for(let U=1;U<E.length;U++){let q=G(E[U-1],E[U]);if(!q)continue;let Y=0,X=F.length-1;for(;Y+1<X&&F[Y+1]<q[0];)Y++;for(;X>Y+1&&F[X-1]>q[1];)X--;A[P++]=F[Y],A[P++]=E[U];for(let tt=Y;tt<=X;tt++){let J=F[tt];A[P++]=J,A[P++]=E[U],A[P++]=J,A[P++]=E[U-1]}A[P++]=F[X],A[P++]=E[U-1]}w.bindBuffer(w.ARRAY_BUFFER,this.buffer),this.count=P/2,w.bufferData(w.ARRAY_BUFFER,A.subarray(0,P),w.DYNAMIC_DRAW)}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Vn(t,e,l,h,y){let T=e-t.eye[0],w=l-t.eye[1],x=h-t.eye[2],{right:F,up:E,forward:A,horizontal:P,vertical:G}=t,U=T*A[0]+w*A[1]+x*A[2];return U+y<t.near||Math.abs(T*F[0]+w*F[1])>U*P+y*(1+P)||Math.abs(T*E[0]+w*E[1]+x*E[2])>U*G+y*(1+G)?1/0:Math.max(U,.1)}var Nc=1024*1024,Ko=56*Nc,Oc=3,jc=18,Bc=class{constructor(t,e,l,h){this.world=e,this.redraw=l,this.notice=h,this.gl=t,this.instances=t.createBuffer();for(let{key:y,form:T,coarse:w}of e.groups)this.base.set(y,new co(t,T.data,this.instances)),w&&this.overview.set(y,new co(t,w.data,this.instances));for(let[y,T]of e.tiles){let w=`city3d-tile-${y}.bin`;this.streets.push({rows:T,batch:new co(t,Gs(e.forms,T)),name:w})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];facades=new Map;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(t,e){this.wanted.set(t,Math.max(e,this.wanted.get(t)??0));let l=this.detailed.get(t);return l&&(this.detailed.delete(t),this.detailed.set(t,l)),l}beginFrame(){if(this.staged.size){let t=new Set(this.ranked());for(let[e,l]of this.staged){if(!t.has(e))continue;for(let[y,T]of this.detailed){if(this.used+l.bytes<=Ko)break;t.has(y)||(this.used-=T.bytes,T.dispose(),this.detailed.delete(y))}yt(this.used+l.bytes<=Ko);let h=new co(this.gl,l,e.startsWith("mesh-")?this.instances:void 0);this.detailed.set(e,h),this.used+=h.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let t=Ko,e=[];for(let[l]of Array.from(this.wanted).sort((h,y)=>y[1]-h[1])){let h=this.costs.get(l)??0;if(!(h>t)&&(t-=h,e.push(l),e.length===jc))break}return e}schedule(t){let e=this.ranked();this.priorities=new Set(e);for(let[h,y]of this.running)this.priorities.has(h)||y.abort();let l=e.some(h=>this.blocked.has(h));this.failed!==l&&(this.failed=l,this.notice(l)),this.queue=e.filter(h=>!this.detailed.has(h)&&!this.blocked.has(h)&&!this.running.has(h)),t?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<Oc&&this.queue.length;){let t=this.queue.shift();if(!t)break;let e=new AbortController;this.running.set(t,e);let l=e.signal;this.world.detail(t,l).then(h=>{if(l.aborted||!this.priorities.has(t))return;yt(h.byteLength<=Ko);let y=mi(h,t.startsWith("mesh-"));yt(y.bytes<=Ko),this.costs.set(t,y.bytes),this.staged.set(t,y)}).catch(()=>{l.aborted||this.blocked.add(t)}).finally(()=>{this.running.delete(t),(!l.aborted||this.priorities.has(t))&&this.redraw(),this.drain()})}}list(t,e,l,h,y=!1){let{positions:T}=t,w=g[t.index],x=new Float32Array(t.park?.count??this.world.meta.count),F=0,E=[],A=l/(e.vertical*2),P=y&&e.eye[2]<110,G=(U,q)=>{let Y=U*16;if(w<T[Y+11]||w>=T[Y+15])return 1/0;let X=T[Y],tt=T[Y+1],J=T[Y+2];if(h){let et=1.42*h.span+q+90;return Math.abs(X-h.pivot[0])<et&&Math.abs(tt-h.pivot[1])<et?h.span:1/0}return Vn(e,X,tt,J,q)};for(let U of this.streets){let q=1/0;for(let J of U.rows){let et=this.world.forms.get(ot(J)[0]);q=Math.min(q,G(J,et?.radius??100))}if(!Number.isFinite(q)||P&&q>1400)continue;let X=(!h&&q<A*(y?.36:1.1)?this.ask(U.name,A*15/q):void 0)||U.batch,tt=0;if((w>=2020||t.summer)&&X.facades)for(let{id:J,start:et,end:K}of X.facades){let it=ot(J)[0],ct=t.summer?.get(it);if(!(ct||w>=2020&&(J===Ce||J===Ve))||!Number.isFinite(G(J,ct?.radius??(J===Ce?42:17))))continue;et>tt&&E.push({batch:X,start:tt,length:et-tt});let gt=J===Ve&&!!t.december,xt=ct?it:gt?"sobinova-winter":J;if(!this.facades.has(xt)){let Xt=ct?Gs(t.summer,[J]):J===Ce?qr(J):Cr(J,gt);this.facades.set(xt,new co(this.gl,Xt))}E.push({batch:this.facades.get(xt)}),tt=K}tt<X.count&&E.push({batch:X,start:tt,length:X.count-tt})}for(let U of t.park?.groups??this.world.groups){let{key:q,form:Y,plant:X}=U;if(t.forest&&De.has(q))continue;let tt=t.december&&tc(q);tt&&!this.bare.has(q)&&this.bare.set(q,[!1,!0].map(H=>new co(this.gl,nc(t.december,Y.top,H),this.instances)));let J=t.summer?.get(q);J&&!this.facades.has(q)&&this.facades.set(q,new co(this.gl,J.data,this.instances));let et=J?this.facades.get(q):tt?this.bare.get(q)[0]:this.base.get(q),K=J?void 0:tt?this.bare.get(q)[1]:this.overview.get(q);if(!et)continue;let it=[],ct=[],gt,xt=F,Xt=`mesh-${q}.bin`,_t=Object.hasOwn(m.sites,q);for(let H of U.rows){let lt=H*16,mt=(J??Y).radius*Math.max(T[lt+4],T[lt+5],T[lt+6]),Tt=G(H,mt);if(!Number.isFinite(Tt)||P&&!_t&&Tt>(X?780:1150))continue;let Rt=A*mt/Tt;if(!(Rt<(y?X?2.4:1.7:.7))){if(!h&&!tt&&!J?.complete&&(_t?Rt>45:X?Tt<29&&it.length<4:Rt>90&&Tt<105)&&(gt=this.ask(Xt,_t?Rt*3:X?30/Tt:Rt*.14),gt&&!y)){it.push(H);continue}K&&Rt>(tt?52:X?18:_t?12:9)*(y?2:1)?ct.push(H):x[F++]=H}}F>xt&&E.push({batch:K??et,first:xt,count:F-xt}),ct.length&&(E.push({batch:et,first:F,count:ct.length}),x.set(ct,F),F+=ct.length),it.length&&gt&&(E.push({batch:gt,first:F,count:it.length}),x.set(it,F),F+=it.length)}return{objects:E,ids:x.subarray(0,F)}}draw({objects:t,ids:e}){let l=this.gl;l.bindBuffer(l.ARRAY_BUFFER,this.instances),l.bufferData(l.ARRAY_BUFFER,e,l.STREAM_DRAW);for(let{batch:h,first:y,count:T,start:w=0,length:x=h.count}of t)if(l.bindVertexArray(h.vao),T)l.vertexAttribPointer(2,1,l.FLOAT,!1,4,y*4),l.drawElementsInstanced(l.TRIANGLES,h.count,h.indexType,0,T);else{let F=h.indexType===l.UNSIGNED_SHORT?2:4;l.drawElements(l.TRIANGLES,x,h.indexType,w*F)}l.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let t of this.running.values())t.abort();for(let t of this.streets)t.batch.dispose();for(let t of this.facades.values())t.dispose();for(let t of this.base.values())t.dispose();for(let t of this.overview.values())t.dispose();for(let t of this.bare.values())for(let e of t)e.dispose();for(let t of this.detailed.values())t.dispose();this.gl.deleteBuffer(this.instances)}},ie=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,me=`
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
`;function Vc(t){return t.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var Zo=`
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
`,$n=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,vi=$n+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,yi=`${ie+me}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,$c=`${ie+me+Zo}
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
`,gi=`${ie+me}
layout(location=0) in vec2 node;
uniform sampler2D elevation;
uniform vec3 grid;
out vec3 world;
out vec2 uv;
void main(){
	float h=texelFetch(elevation,ivec2(node),0).r;
	uv=node/(vec2(textureSize(elevation,0))-1.);
	world=vec3(grid.xy+node*grid.z,max(0.,h));
	gl_Position=project(world);
}
`,xi=`${ie+me+Zo+vi+Rs}
#ifdef HISTORICAL_FINISH
${nr+uo+ia+Sa}
uniform vec3 pavingRGB;
uniform bool sobornaya;
#endif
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
#ifdef HISTORICAL_FINISH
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
    if(sobornaya && z>.13 && road<.999){
      vec4 field=squareSample(world.xy);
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
      color=vec4(mix(water,ground,smoothstep(-.16,.13,z)),1.);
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
		vec3 water=mix(vec3(.34,.536,.54),vec3(.21,.41,.47),smoothstep(.02,5.,-z));
		color=vec4(mist(mix(water,ground,smoothstep(-.16,.13,z)),world),1.);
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
	vec3 depth=mix(vec3(.34,.536,.54),vec3(.14,.343,.412),smoothstep(.02,5.,-z));
	vec3 river=mix(depth,sky(reflect(-viewDir,ripple)),fresnel)+vec3(1.,.86,.68)*shine*.5+waves*.42;
	river*=.72+.28*shadow;
	float shore=smoothstep(-.16,.13,z);
	vec3 rgb=mix(river,land,shore);
	color=vec4(mist(rgb,world),1.);
}
`,wi=`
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
`,Gc=`${ie+me+wi}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,Mi=`${ie}void main(){}`,Ti=`${ie+me+wi}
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
  if(int(row)==${Ce}&&(int(paint.w)&64)!=0) landmark=-1;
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
`,ki=`${ie+me+Zo+vi+Rs+ac+lc}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${nr+uo}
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
    if(number==${Ve})rgb=parishFinish(rgb,local,n,v,kind);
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
}`;function Ws(t,e,l,h){let y=e==="one"?t:Math.round(t*(e==="side"?.5:l/100)),T=h===0?0:y,w=h===0?y:t;return e==="side"?{left:T,width:w-T,start:T,end:w}:{left:0,width:t,start:T,end:w}}function Xc(t){let e=[];function l(y){let T=(w,x)=>new ao(t,w,y?Vc(x):x,e);return{sky:T(yi,$c),objects:T(Ti,ki),land:T(gi,xi)}}let h=()=>{for(let y of e)t.deleteProgram(y.program)};try{let y=l(!1),T=l(!0),w=new ao(t,Gc,Mi,e);return t.flush(),{still:y,movement:T,depths:w,verify:()=>e.forEach(x=>x.verify()),dispose:h}}catch(y){throw h(),y}}let Ai=[-512,-768,1408,1536];function Hc(t,e,l){let[h,y,T,w]=Ai,x=k("canvas"),F=1.25;x.width=T*F,x.height=w*F;let E=x.getContext("2d");yt(E),E.setTransform(F,0,0,F,-h*F,-y*F),E.lineJoin=E.lineCap="round";function A(U){E.beginPath();for(let[q,Y]of U)E.lineTo(q,Y)}let P=U=>"rgb("+e.surfaces[U].join(",")+")";for(let U of l)for(let[q,Y]of e.gardens[U].plots)A(Y),E.fillStyle=P(q),E.fill();for(let U of l)for(let[q,Y,X]of e.gardens[U].ways)A(X),E.lineWidth=Y,E.strokeStyle=P(q),E.stroke();let G=Bn(t,x);return x.width=x.height=1,G}var Wc=class{constructor(t,e,l,h,y,T){this.canvas=t,this.world=l,this.gl=e,this.base=h,this.sample=new pi(e,1,!1),this.terrain=new Uc(e),this.houses=new Bc(e,l,y,T),e.disable(e.DITHER),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),this.check()}canvas;world;base;finishes;streetPrograms;trees;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;checkID=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.checkID!==null&&(cancelAnimationFrame(this.checkID),this.checkID=null),this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}checkAfterStop(t){let{gl:e,fence:l,submitted:h}=this;if(!l)return this.check();let y=()=>{if(!(this.fence!==l||this.checkID===null)){this.checkID=null;try{let T=e.clientWaitSync(l,0,0);if(T===e.TIMEOUT_EXPIRED&&performance.now()-h<15e3){this.checkID=requestAnimationFrame(y);return}if(T!==e.ALREADY_SIGNALED&&T!==e.CONDITION_SATISFIED)throw new Error("WebGL fence");this.check()}catch{t()}}};this.checkID=requestAnimationFrame(y)}async prepare(t,e,l){let h=!this.finishes&&t.some(x=>g[x]<2026),y=h&&matchMedia("(pointer: coarse)").matches,T=new Map,w;try{h&&(w=Gi(this.gl,ao,{objectVertex:Ti,objectFragment:ki,landVertex:gi,landFragment:xi},this.world.plan.palette,y));let x=l?.compact===y?l.pixels:void 0,[F,E]=await Promise.all([this.world.prepare(t,this.epochs,e),h?x??Ci(y,e):void 0]),A=new Set(F.flatMap(U=>U.covers)),P=Array.from(A).filter(U=>!this.covers.has(U)||!this.crops.has(U)&&F.some(q=>g[q.index]<2026&&q.covers.includes(U))),G=await Promise.all(P.map(U=>B(`city3d-cover-${U}.webp`,e)));for(let[U,q]of P.entries()){e.throwIfAborted();let Y=await createImageBitmap(new Blob([G[U]],{type:"image/webp"})).catch(()=>{let X=`city3d-cover-${q}.webp`;throw new Vt("WEBP_DECODE","image",{asset:X,expectedVersion:m.assets[X].slice(0,16),bytes:G[U].byteLength})});T.set(q,Y),yt(Y.width===this.world.meta.paint[0]&&Y.height===this.world.meta.paint[1])}return e.throwIfAborted(),w&&(this.finishes=w.finish(E),w=void 0),this.stage(F,T,y),F}finally{w?.dispose();for(let x of T.values())x.close()}}stage(t,e,l){let h=this.gl;try{this.finishes&&!this.streetPrograms&&(this.streetPrograms=fa(h,ao,l,{header:ie,lens:me,skyVertex:yi,shadowLight:$n,depthFragment:Mi})),this.finishes&&!this.trees&&(this.trees=new ds(h,ao,l,{header:ie,lens:me,air:Zo,shadowLight:$n}));for(let[y,T]of e)this.covers.has(y)||this.covers.set(y,Bn(h,T)),t.some(w=>g[w.index]<2026&&w.covers.includes(y))&&this.crops.set(y,ga(T,this.world.meta,ms));for(let y of t){if(this.lands.has(y.surface.era)||this.lands.set(y.surface.era,Cc(h,this.world.meta,y.surface)),this.gardens.has(y.gardenKey)||this.gardens.set(y.gardenKey,Hc(h,y.park?.plan??this.world.plan,y.gardens)),this.layers.has(y))continue;let T={centre:[0,0,0],span:0};this.layers.set(y,T),y.december&&(T.december=new Es(h,y.december,{Pipeline:ao,header:ie,lens:me,air:Zo,paint:Bn,winterModels:di})),g[y.index]<2026&&(T.street=Ga(h,this.streetPrograms,this.world,y,g[y.index],ot)),T.poses=Lc(h,y.positions,y.index),T.shadows=new pi(h,1536,!0)}this.check()}catch(y){throw this.release(this.epochs),y}this.epochs=t,this.lastFrame=void 0,this.lists.clear(),this.release(t)}release(t){t.some(e=>g[e.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[e,l]of this.layers)t.includes(e)||(l.december?.dispose(),l.poses&&this.gl.deleteTexture(l.poses),l.grass?.dispose(),l.street?.dispose(),l.shadows?.dispose(),this.layers.delete(e));for(let[e,l]of this.lands)t.some(h=>h.surface.era===e)||(this.gl.deleteTexture(l),this.lands.delete(e));for(let[e,l]of this.gardens)t.some(h=>h.gardenKey===e)||(this.gl.deleteTexture(l),this.gardens.delete(e));for(let e of this.crops.keys())t.some(l=>g[l.index]<2026&&l.covers.includes(e))||this.crops.delete(e);for(let[e,l]of this.covers)t.some(h=>h.covers.includes(e))||(this.gl.deleteTexture(l),this.covers.delete(e))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let t=this.gl,e=performance.now()-this.submitted;return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?(e>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&e<33&&++this.fastFrames>=16&&(this.slow=!1),t.deleteSync(this.fence),this.fence=null,!1)}shadow(t,e,l,h,y){let T=this.gl,w=Qt(h)?142:h.mode==="fly"?b(h.distance*3,142,3200):b(h.distance*.78,72,3200),x=Qt(h)?52:h.mode==="fly"?w/3:0,F=l.forward[0]*x,E=l.forward[1]*x,A=[h.x+F,h.y+E,17];e.span>0&&(Math.abs(w-e.span)<w*.16&&Math.hypot(e.centre[0]-A[0],e.centre[1]-A[1])<w*.15||y)||(e.centre=A,e.span=w,T.bindFramebuffer(T.FRAMEBUFFER,e.shadows.buffer),T.disable(T.SCISSOR_TEST),T.viewport(0,0,e.shadows.size,e.shadows.size),T.clear(T.DEPTH_BUFFER_BIT),this.base.depths.use(l,A,w),this.base.depths.sampler("poses",0,e.poses),this.houses.draw(this.houses.list(t,l,e.shadows.size,{span:w,pivot:A})),t.forest&&this.trees.draw(t.forest,l,e,Vn,{shadow:!0}),e.street?.draw(l,e,!0))}render(t,e,l,h,y=!1,T){let w=this.gl,x=this.layers.get(t),F=this.lands.get(t.surface.era),E=this.covers.get(t.covers[0]),A=this.covers.get(t.covers[1]);yt(x&&F&&E&&A);let{centre:P,span:G}=x,U=y?this.base.movement:this.base.still,{sky:q}=U,Y=!h&&g[t.index]<2026,{land:X,objects:tt}=Y?this.finishes:U,J=K=>{K.use(e,P,G),w.uniform1i(K.at("december"),+!!x.december),K.sampler("lamps",5,x.december?.map??E),K.sampler("streets",6,x.december?.roads??E),x.december&&K!==q&&(w.uniform4fv(K.at("cinemaAxis"),x.december.cinemaAxis),w.uniform4fv(K.at("merchantAxis"),x.december.merchantAxis),w.uniform4fv(K.at("walkExtents"),x.december.walkExtents),w.uniform4fv(K.at("musicAxis"),x.december.musicAxis),w.uniform4fv(K.at("laneAxis"),x.december.laneAxis),w.uniform2fv(K.at("laneExtent"),x.december.laneExtent),w.uniform2fv(K.at("globes[0]"),x.december.globes),w.uniform2fv(K.at("musicExtent"),x.december.musicExtent))};J(X),Y&&(x.street.prepare(e,l.night),this.finishes.bind(X,y),x.street.bind(X,!0),w.uniform3fv(X.at("pavingRGB"),this.world.plan.surfaces.paving.map(K=>K/255))),X.sampler("elevation",0,F),X.sampler("firstCover",1,E),X.sampler("secondCover",2,A),X.sampler("shade",3,x.shadows.depth),X.sampler("gardenCover",4,this.gardens.get(t.gardenKey)),w.uniform4fv(X.at("gardenBounds"),Ai),w.uniform1i(X.at("picking"),Number(h)),w.uniform3f(X.at("grid"),...this.world.meta.origin,this.world.meta.cell),w.uniform1f(X.at("blend"),t.blend),this.terrain.draw(),J(tt),Y&&(this.finishes.bind(tt,y),x.street.bind(tt)),tt.sampler("poses",0,x.poses),tt.sampler("shade",3,x.shadows.depth),w.uniform1i(tt.at("picking"),Number(h)),w.uniform1i(tt.at("selected"),ut(l.selected,t.index)??0),!h&&!this.lists.has(t)&&this.lists.set(t,this.houses.list(t,e,this.canvas.height,void 0,y));let et=this.lists.get(t);if(yt(et),this.houses.draw(et),t.forest){let K=this.trees.draw(t.forest,e,x,Vn,{picking:h,pixel:T,moving:y,selected:ut(l.selected,t.index)??0});!h&&K&&!this.slow&&(this.windy=!0)}if(!h){let K=g[t.index];if(K<2026){x.street.draw(e,x);let[it,ct,gt]=e.eye,[xt,Xt,_t,H]=ms;if(it>xt-42&&it<xt+_t+42&&ct>Xt-42&&ct<Xt+H+42&&gt-t.surface.level(it,ct)<52){if(!x.grass){x.street.square&&w.flush();let lt=xa(this.world,t,K,ot,this.crops,ms,x.street.habitat),mt=Ma(ao,w,ie,me,$n+uo);try{x.grass=new ps(w,mt,Bn,lt,this.world.meta,t.surface)}catch(Tt){throw w.deleteProgram(mt.program),Tt}}x.grass.draw(e,x)&&(this.windy=!0)}}J(Y&&l.night?this.streetPrograms.sky:q),w.bindVertexArray(null),w.drawArrays(w.TRIANGLES,0,3),x.street?.glow(e,x)}x.december?.draw(e,h,Vn,y)}surface(){let t=this.epochs[0].surface,e=this.epochs[1]?.surface;return e&&e!==t?{...t,level:(l,h)=>Math.max(t.level(l,h),e.level(l,h))}:t}frame(t){let e=this.canvas,l=e.clientWidth/Math.max(e.clientHeight,1)/(t.layout==="side"?2:1);return Nn(t.view,this.surface(),l)}draw(t,e=!1,l){this.checkID!==null&&this.check(),clearTimeout(this.windTimer),this.windy=!1;let{canvas:h,gl:y}=this,T=h.clientWidth,w=h.clientHeight;if(!T||!w||!this.epochs.length)return;let x=Math.min(window.devicePixelRatio,2,Math.sqrt((e?this.slow?154e3:295e3:235e4)/(T*w))),F=Math.max(2,Math.round(T*x)),E=Math.max(2,Math.round(w*x));(h.width!==F||h.height!==E)&&(h.width=F,h.height=E),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let A=this.frame(t),{view:P}=t;this.terrain.arrange(this.world.meta,A,P.x,P.y,Qt(P)?0:P.distance,e);for(let[G,U]of this.epochs.entries()){let q=Ws(F,t.layout,t.split,G);if(q.start===q.end)continue;let Y=this.layers.get(U);yt(Y),this.shadow(U,Y,A,P,e),y.bindFramebuffer(y.FRAMEBUFFER,null),y.enable(y.SCISSOR_TEST),y.scissor(q.start,0,q.end-q.start,E),y.viewport(q.left,0,q.width,E),y.clear(y.DEPTH_BUFFER_BIT),this.render(U,A,t,!1,e)}y.disable(y.SCISSOR_TEST),!e&&!l&&this.check(),this.lastFrame={frame:A,moving:e,display:{...t,view:{...t.view}}},this.houses.schedule(e),this.fence&&y.deleteSync(this.fence),this.submitted=performance.now(),this.fence=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0),y.flush(),l&&this.checkAfterStop(l),this.windy&&!e&&this.epochs.every(G=>g[G.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(ye,80))}pick(t,e){if(!this.lastFrame)return;let{display:l,frame:h}=this.lastFrame,{canvas:y,gl:T}=this,w=b(Math.floor(t*y.width),0,y.width-1),x=b(Math.floor((1-e)*y.height),0,y.height-1),F=w<Ws(y.width,l.layout,l.split,0).end?0:1,E=Ws(y.width,l.layout,l.split,F);T.bindFramebuffer(T.FRAMEBUFFER,this.sample.buffer),T.viewport(E.left-w,-x,E.width,y.height),T.clear(T.COLOR_BUFFER_BIT|T.DEPTH_BUFFER_BIT);let A=this.epochs[F];this.render(A,h,l,!0,!1,[w,x]);let P=new Uint8Array(4);T.readPixels(0,0,1,1,T.RGBA,T.UNSIGNED_BYTE,P),T.bindFramebuffer(T.FRAMEBUFFER,null),this.check();let G=P[0]+P[1]*256+P[2]*65536,U=l.layout==="one"?l.active:F===0?"a":"b";return{row:A.park?.publicId(G)??G,index:A.index,side:U}}dispose(){this.checkID!==null&&cancelAnimationFrame(this.checkID),this.checkID=null,this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]),this.base.dispose(),this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},Ie=24,Ei=(t,e)=>Math.floor(t/Ie)+1024*Math.floor(e/Ie),ze=.34,Ri=9;function Gn(t,e,l,h,y=ze){let T=l-t,w=h-e,x=Math.min(1,Math.max(0,-(t*T+e*w)/Math.max(1e-6,T*T+w*w))),F=t+x*T,E=e+x*w;return F*F+E*E<y*y}function Yc(t,e,l,h,y,T){let w=Math.cos(e[l+3]),x=Math.sin(e[l+3]),F=h*w+y*x,E=y*w-h*x,A=e[l+4],P=e[l+5],G=e[l+6],U=t.data;for(let q=0;q<U.length;q+=12){let Y=U[q]*A-F,X=U[q+4]*A-F,tt=U[q+8]*A-F;if(Math.max(Y,X,tt)<-ze||Math.min(Y,X,tt)>ze)continue;let J=U[q+1]*P-E,et=U[q+5]*P-E,K=U[q+9]*P-E;if(Math.max(J,et,K)<-ze||Math.min(J,et,K)>ze||Math.max(U[q+2],U[q+6],U[q+10])*G+F*e[l+7]<T+.22)continue;let it=Y*et-X*J,ct=X*K-tt*et,gt=tt*J-Y*K;if(it>0&&ct>0&&gt>0||it<0&&ct<0&&gt<0||Gn(Y,J,X,et)||Gn(X,et,tt,K)||Gn(tt,K,Y,J))return!0}return!1}var Fi=class{constructor(t,e,l,h=!1){this.world=t,this.epoch=e;for(let w of e.december?.barriers??l??[]){let[x,F,E,A,P]=w,G=ze+P;for(let U=Math.floor((Math.min(F,A)-G)/Ie);U<=Math.floor((Math.max(F,A)+G)/Ie);U++)for(let q=Math.floor((Math.min(x,E)-G)/Ie);q<=Math.floor((Math.max(x,E)+G)/Ie);q++){let Y=1024*U+q;this.fences.has(Y)||this.fences.set(Y,[]),this.fences.get(Y).push(w)}}let y=e.positions,T=g[e.index];for(let w=1;w<=(e.park?.count??t.meta.count);w++){let x=w*16;if(T<y[x+11]||T>=y[x+15])continue;let F=ot(e.park?.publicId(w)??w);if(F[6]==="navigation"||F[0]==="reed"||(h?De.has(F[0]):e.forest?.omitted.has(w)))continue;let E=e.summer?.get(F[0])??t.forms.get(F[0]);if(!E)continue;let A=this.tree(F)?Math.max(Ri,ze+.23*y[x+4]):E.radius*Math.max(y[x+4],y[x+5])+ze,P=y[x],G=y[x+1];for(let U=Math.floor((G-A)/Ie);U<=Math.floor((G+A)/Ie);U++)for(let q=Math.floor((P-A)/Ie);q<=Math.floor((P+A)/Ie);q++){let Y=1024*U+q,X=this.occupants.get(Y)??[];X.push(w),this.occupants.set(Y,X)}}}world;epoch;occupants=new Map;fences=new Map;tree(t){if(["garden-lime","orchard-apple","garden-spruce"].includes(t[0]))return!0;let e=t[6];return e==="tree"||e==="garden"||e==="grove"||e==="avenue"}free(t,e,l){let y=this.epoch.surface.level(t,e);if(y<=.18)return!1;for(let[w,x,F,E,A]of this.fences.get(Ei(t,e))??[])if(Gn(w-t,x-e,F-t,E-e,ze+A))return!1;let T=this.epoch.positions;for(let w of this.occupants.get(Ei(t,e))??[]){let x=w*16,F=ot(this.epoch.park?.publicId(w)??w),E=t-T[x],A=e-T[x+1];if(this.tree(F)){if(E*E+A*A<Math.max(l,ze+.23*T[x+4])**2)return!1;continue}let P=this.epoch.summer?.get(F[0])??this.world.forms.get(F[0]);if(P&&Yc(P,T,x,E,A,y-T[x+2]))return!1}return!0}},Kc=class{constructor(t,e,l){this.epochs=e,this.obstacles=Array.from(new Set(e),h=>new Fi(t,h,l.get(h)?.street?.barriers))}epochs;obstacles;walkable(t,e,l=0){return this.obstacles.every(h=>h.free(t,e,l))}arrive(t){if(this.walkable(t.x,t.y))return t.tilt=-6,!0;let e=b(t.distance*.4,18,78);for(let l of[Math.min(Ri,e*.12),0])for(let h of[1,.68,1.35,.4]){let y=e*h;for(let T of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let w={...t,heading:t.heading+T};if(io(w,0,-y),!this.walkable(w.x,w.y,l))continue;let x={...w},F=0;for(;F<y*.54&&(io(x,0,1.5),!!this.walkable(x.x,x.y,l));)F+=1.5;if(!(F<y*.54))return Object.assign(t,w,{tilt:y>45?-15:-10}),!0}}return this.find(t)?(t.tilt=-4,!0):!1}find(t){if(this.walkable(t.x,t.y))return!0;for(let e=1;e<=180;e+=e<22?1:3){let l=Math.min(96,Math.ceil(e*5));for(let h=0;h<l;h++){let y={...t},T=h*Math.PI*2/l;if(io(y,e*Math.sin(T),-e*Math.cos(T)),this.walkable(y.x,y.y))return t.x=y.x,t.y=y.y,!0}}return!1}move(t,e,l){let h={...t};io(h,e,l);let y=Math.ceil(Math.hypot(e,l)/.22);if(!y)return;let T=(h.x-t.x)/y,w=(h.y-t.y)/y,x=(F,E)=>!this.walkable(F,E)||this.epochs.some(({surface:A})=>Math.abs(A.level(t.x,t.y)-A.level(F,E))>.25)?!1:(t.x=F,t.y=E,!0);for(let F=0;F<y&&!(!x(t.x+T,t.y+w)&&!(T&&x(t.x+T,t.y))&&(!w||!x(t.x,t.y+w)));F++);}},oe=o("city"),Dt=o("city-map"),Si=["one","side","curtain"],ne,St,Pe,ht={view:{...Go},layout:"one",split:50,selected:0,active:"b"},Ys,be,$e=0,Xn=0,Ii=0,Jo=0,Ks=0,zi=0,Hn=!1,Qo=!1,tn=!1,Wn=!1,jt=!1,en,on=0;function ae(t="",e,l=!1,h=!1){clearTimeout(zi);let y=o("city-status");y.hidden=!t,y.toggleAttribute("data-blocking",l),o("city-message").textContent=t;let T=i("city-retry");o("city-check").hidden=!e,T.textContent=h?"Обновить страницу":"Повторить",T.hidden=!e,T.onclick=e??null}function nn(){Wn?ae("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{Wn=!1,St?.retry(),ae()}):ae()}function Fo(t){be||!jt||(ae(t),zi=window.setTimeout(nn,2900))}function Zc(t){Wn=t,!be&&jt&&nn()}function sn(){Hn=!1,clearTimeout(Ii);let t=i("city-play");t.replaceChildren(S("play")),v(t,"Запустить смену лет")}function Yn(){$e=Mt[At],jn(ht,$e),document.querySelector("dialog[open]")||ro()}function Pi(t){t.set("mode","3d"),t.set("camera",Un(ht.view)),ht.selected&&t.set("selected",String(ht.selected)),ht.layout!=="one"?t.set("view",ht.layout):t.delete("view"),ht.layout==="curtain"&&t.set("split",String(Math.round(ht.split*10)/10)),o("city-pins").hidden&&t.set("labels","0"),ht.night&&!i("city-night").hidden&&t.set("night","1")}function Kn(){clearTimeout(Xn),Xn=0,be&&(be.abort(),be=void 0,oe.setAttribute("aria-busy","false"),nn())}function ve(){sn(),jt&&(Kn(),en(),jn(ht,Mt[At]),$e=Mt[At])}function Zs(){jt=!1,Ys?.abort(),Ys=void 0,Kn(),sn(),en(),cancelAnimationFrame(Jo),Jo=0,clearTimeout(Ks),Qo=!1,tn=!1,Pe=void 0,St?.dispose(),St=void 0,Dt.width=Dt.height=1;for(let t of["dates","renderer","view","selected"])delete Dt.dataset[t];o("city-pins").replaceChildren(),Wn=!1,ae()}function Js(t){for(let e of oe.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))e.inert=!t}function rn(t){let e=typeof t=="string"?new Vt("RENDER","gpu",{},t):t,l=e.code==="HTTP_410",h=new URLSearchParams;Pi(h),Zs(),Js(!1),oe.setAttribute("aria-busy","false"),ae(s.fail(e),l?()=>location.reload():()=>{Qn(h)},!0,l)}function Jc(){oe.hidden||(on++,Zs(),r(),oe.hidden=!0,delete p.dataset.city)}function Qc(){ve()}function ye(){!jt||Jo||document.hidden||(Jo=requestAnimationFrame(()=>{if(Jo=0,St?.busy())return ye();Di()}))}function _i(){rn("Браузер прервал отрисовку карты. Повторите попытку.")}function Di(){if(!(!jt||!St||!ne||document.hidden))try{let t=!Qo&&St.lastFrame&&Qt(ht.view)&&St.epochs.some(h=>St.layers.get(h)?.street?.square),e=tn&&t,l=t&&!e&&St.lastFrame.moving;tn=!1,St.draw(ht,Qo||e,l?_i:void 0),e&&ye(),Pc(ht,St),Dc(ht,ne,St,Ui),Dt.dataset.renderer="WebGL2",Dt.dataset.dates||s.ready(g[Mt[At]]),Dt.dataset.gardens=St.epochs.map(h=>h.gardens.join(" ")).join(","),Dt.dataset.dates=St.epochs.map(h=>g[h.index]).join(","),Dt.dataset.view=Un(ht.view),Dt.dataset.selected=String(ht.selected)}catch{_i()}}function Zn(){jt&&(tn=Qt(ht.view),tn||(Pe=void 0),Qo=!0,ye(),clearTimeout(Ks),Ks=window.setTimeout(()=>{Qo=!1,ye(),document.querySelector("dialog[open]")||ro()},145))}function Qs(t,e=!1){return!ne||!St?!1:(Pe=new Kc(ne,St.epochs,St.layers),(e?Pe.arrive(ht.view):Pe.find(ht.view))?(ht.view.mode=t,Ho(ht.view,ne.meta),!0):(Pe=void 0,!1))}function t0(t){if(!jt)return;let e=ht.view;if(be||nn(),t==="map"||e.mode===t)en(),Wo(e);else if(t==="fly")e.distance=Qt(e)?60:b(e.distance*.18,60,300),e.tilt=b(e.tilt,24,55),e.mode=t,Fo("Меняйте высоту стрелками справа или клавишами + и −.");else if(Qt(e))e.mode=t;else if(Qs(t,!0))Fo("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Fo("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}Dt.focus({preventScroll:!0}),Zn()}function e0(t){if(!t||!ne||!St)return;let e=St.epochs[ht.layout==="one"||At==="a"?0:1];t=ut(t,e.index)??t;let l=t*16,y=(ne.forms.get(ot(t)[0])?.radius??25)*Math.max(...e.positions.subarray(l+4,l+7)),T=Dt.clientWidth/Math.max(1,Dt.clientHeight)/(ht.layout==="side"?2:1);ht.view=Ho({x:e.positions[l],y:e.positions[l+1],distance:b(y*3.25/Math.min(1,Math.max(.5,T)),55,1200),heading:-30,tilt:39,mode:"map"},ne.meta),Pe=void 0}function Jn(t={}){return{dates:{...Mt},layout:ht.layout,active:At,selected:ht.selected,...t}}function an(t){return Jn({dates:{...Mt,[At]:t}})}function o0(){if(Hn){if(Mt[At]===M)return sn();Ii=window.setTimeout(()=>{Ge(an(Mt[At]+1))},725)}}function Ci(t,e){return $i(t?128:256,e)}function Li({layout:t,dates:e,active:l}){return t==="one"?[e[l]]:[e.a,e.b]}async function Ge(t,e){let l=St;if(!l)return!1;Kn();let h=new AbortController;be=h;let{dates:y}=t,T=Li(t),w=l.epochs.length===T.length&&l.epochs.every((x,F)=>x.index===T[F]);oe.setAttribute("aria-busy","true"),jt&&!w&&ae(`Загружаем ${T.map(x=>g[x]).join(" и ")}…`);try{w||await l.prepare(T,h.signal,e)}catch(x){if(be!==h||St!==l)return!1;h.abort(),be=void 0,sn(),oe.setAttribute("aria-busy","false");let F=kn(x,"DATA","fetch");if(!jt)throw F;Yn();let E=F.code==="HTTP_410";return ae(s.fail(F,g[T[0]])+" Сохранён предыдущий вид.",E?()=>location.reload():()=>{Ge(t)},!1,E),!1}if(be!==h||St!==l)return!1;be=void 0;try{let x=!jt;Vo(g[y.a],g[y.b],t.active),ht={...ht,active:t.active,layout:t.layout,selected:t.selected},t.focus?e0(t.selected):w||(Pe=void 0);let F=!1;return Qt(ht.view)&&!Pe&&!Qs(ht.view.mode)&&(en(),Wo(ht.view),F=!0),oe.setAttribute("aria-busy","false"),jt=!0,x&&(Js(!0),s.stage("firstFrame")),nn(),Yn(),Di(),jt?(Dt.dataset.renderer&&s.ready(g[Mt[At]]),F&&Fo("Берег изменился. Камера поднялась над городом."),o0(),!0):!1}catch{return rn("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function cn(t,e=!1){if(!jt)return;sn(),Kn(),Bo(),$e=b(t,0,M),jn(ht,$e);let l=()=>{Ge(an($e))};e?Xn=window.setTimeout(l,90):l()}function qi(t){ve(),Vo(g[Mt.a],g[Mt.b],t),ht.active=t,Yn()}function Ui(t,e,l){!St||!jt||(qi(l),t>=No&&t<=No+di.length&&g[e]===2026?(i("city-places").click(),t===No?(Hs(),o("winter-notes").open=!0,o("winter-notes").scrollIntoView({block:"start"})):(Hs(hi[t-No-1][0]),o("winter-selection").querySelector("button").focus({preventScroll:!0}))):t>0&&ne&&t<=ne.meta.count?jo(t,e):(ht.selected=0,ro(),ye(),Fo("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function n0(t,e){if(!(!St||!jt))try{let l=St.pick(t,e);l&&Ui(l.row,l.index,l.side)}catch{rn("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Qn(t){let e=m.city;if(!e)return!1;let l=++on;oe.hidden||Zs(),p.dataset.city="true",oe.hidden=!1,oe.setAttribute("aria-busy","true");let h=Si.find(P=>P===t.get("view"))??(t.has("compare")&&!t.has("mode")?"side":"one"),y=Number(t.get("split")??50),T=Number.isFinite(y)?b(y,0,100):50;ht={layout:h,active:At,split:T,night:t.get("night")==="1",selected:0,view:Bs(t.get("camera"),e,js(Dt.clientWidth,Dt.clientHeight))};let w=t.get("winter");g[Mt[At]]===2026&&!t.has("camera")&&Object.hasOwn(m.december,w)&&(ht.view=Xs(w,h));let x=t.get("labels")!=="0";a(i("city-names"),x),o("city-pins").hidden=!x,o("city-seam").hidden=!0,o("city-stick").hidden=!0,jn(ht,Mt[At]),Js(!1),r({save:Pi,stop:ve,choose:cn,inspect:(P,G)=>Ge({...an(G),selected:P})}),ae("Открываем 3D-карту Ярославля…",void 0,!0);let F=new AbortController;Ys=F,s.begin(g[Mt[At]]);let E="capabilities",A;try{let P=Dt.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!P)throw new Vt("WEBGL2",E);if(P.getParameter(P.MAX_TEXTURE_SIZE)<Math.max(...e.paint))throw new Vt("TEXTURE_LIMIT",E,{},"Для карты нужны текстуры "+e.paint.join(" × ")+". Попробуйте другое устройство.");Ya(!1),E="gpu",A=Xc(P),E="fetch",s.stage(E);let G=performance.now(),U=0,q=0,Y=ct=>{U+=ct;let gt=Math.floor(U/1e6);l!==on||F.signal.aborted||gt<=q||performance.now()-G<3500||(q=gt,ae(`Загружаем 3D-карту… Получено ${gt} МБ`,void 0,!0))},X=Li(Jn()).some(ct=>g[ct]<2026),tt=X&&matchMedia("(pointer: coarse)").matches,[J,et]=await Promise.all([ne??Rc.load(F.signal,Y),!ne&&X?Ci(tt,F.signal):void 0]);if(F.signal.aborted||l!==on)return!1;ne=J,E="gpu",s.stage(E),A.verify(),St=new Wc(Dt,P,J,A,ye,Zc),A=void 0;let K=Number(t.get("focus")??t.get("selected")),it=Number.isSafeInteger(K)&&K>0&&K<=e.count?K:0;return await Ge(Jn({selected:it,focus:t.has("focus")}),et&&{compact:tt,pixels:et})}catch(P){return l===on&&!F.signal.aborted&&(F.abort(),rn(kn(P,E==="gpu"?"RENDER":"DATA",E))),!1}finally{A?.dispose()}}function s0(t,e){if(n){ve(),Ge({...an(e),selected:t,focus:!0});return}let l={...Mt,[At]:e};Vo(g[l.a],g[l.b],At),Qn(new URLSearchParams({focus:String(t)}))}function r0(){if(!m.city)return;i("city-guide").onclick=()=>Ro("city-help"),i("city-search").onclick=()=>oi(),i("city-dates").onclick=Zr,i("city-prev").onclick=()=>cn($e-1),i("city-next").onclick=()=>cn($e+1),i("city-night").onclick=()=>{jt&&(ve(),ht.night=!ht.night,Yn(),ye(),ht.night&&Fo("Ночной вид условный. Фонари показаны на отдельных участках центра."))},i("city-names").onclick=()=>{let e=o("city-pins");e.hidden=!e.hidden,a(i("city-names"),!e.hidden),ro(),ye()};for(let e of["a","b"])i(`city-${e}`).onclick=()=>{ht.layout==="one"?Zr():qi(e)};for(let e of Si)i(`city-${e}`).onclick=()=>{ve(),Ge(Jn({layout:e}))};let t=c("city-year");t.oninput=()=>cn(t.valueAsNumber,!0),t.onchange=()=>{Xn&&cn(t.valueAsNumber)},i("city-play").onclick=()=>{if(Hn)return ve();ve(),Hn=!0;let e=i("city-play");e.replaceChildren(S("pause")),v(e,"Приостановить смену лет"),Ge(an(Mt[At]===M?0:Mt[At]+1))},zc((e,l=!1)=>{ht.view=e,ht.selected=0,l&&!Qs("walk")&&Wo(ht.view),Zn()},e=>{ht.split=e,Zn()}),en=Fc(Dt,{current:()=>St&&jt?{renderer:St,display:ht,streets:Pe}:void 0,move:Zn,travel:t0,exit:Qc,pick:n0}),Dt.addEventListener("webglcontextlost",e=>{e.preventDefault(),oe.hidden||rn(new Vt("CONTEXT_LOST","gpu"))}),Dt.addEventListener("webglcontextrestored",()=>{!oe.hidden&&!jt&&ae("Графика восстановлена. Сейчас можно открыть карту снова.",()=>{Qn(new URLSearchParams(location.hash.slice(1)))},!0)}),window.addEventListener("resize",ye),document.addEventListener("visibilitychange",()=>{n&&(document.hidden?ve():ye())})}function i0(){let t=o("download");t.download="yaroslavl-centre.json.gz",t.href=D("centre.json.gz"),_(o("bibliography"),Object.keys(m.sources));for(let e of document.querySelectorAll("dialog")){let l=e.querySelector(".close");l&&(l.onclick=()=>e.close()),e.addEventListener("click",h=>{if(h.target!==e)return;let y=e.getBoundingClientRect();(h.clientX<y.left||h.clientX>y.right||h.clientY<y.top||h.clientY>y.bottom)&&e.close()})}}var tr=0,Ni=Promise.resolve();async function Oi(t){let e=++tr;n?.stop(),Bo();let l=document.querySelectorAll("dialog[open]");if(l.length&&(Ni=Promise.all(Array.from(l,P=>new Promise(G=>{P.addEventListener("close",()=>G(),{once:!0}),P.close()})))),await Ni,e!==tr)return;let h=new URLSearchParams(t);Jc();let[y,T]=(h.get("compare")??"1010,2026").split(",").map(Number);Vo(y,T,h.get("active")==="a"?"a":"b");let w=h.get("garden"),x=Number(h.get("year"));if(!h.has("year")&&Object.hasOwn(m.december,h.get("winter"))&&(x=2026),w&&Object.hasOwn(m.landscape,w)){let[P,G]=m.landscape[w];(!g.includes(x)||x<P||x>=G)&&(x=g.find(U=>P<=U&&U<G)),h.set("camera",m.gardenFocus[w].camera.join(","))}g.includes(x)&&Vo(At==="a"?x:g[Mt.a],At==="b"?x:g[Mt.b],At);let F=Qn(h);if(t==="roadmap"){Ro("city-help");let P=o("roadmap");return P.open=!0,P.querySelector("summary").focus(),P.scrollIntoView(),F}if(!await F||e!==tr)return;let E=h.get("object")??t,A=Object.hasOwn(m.sites,E)?m.sites[E].row:Number(E);Object.hasOwn(m.essays,E)?await Gr(E):Number.isInteger(A)&&A>0&&A<=m.city.count&&await jo(A,g.includes(x)?R(x):Mt[At],!g.includes(x))}function a0(){pc(),wc(),uc(s0),r0(),i0(),window.addEventListener("hashchange",t=>{Oi(new URL(t.newURL).hash.slice(1))}),Oi(location.hash.slice(1))}a0()})();})();
