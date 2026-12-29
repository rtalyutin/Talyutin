"use strict";(()=>{var Ds=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function mo(e,t){let n=Math.imul(e+141,374761393)^Math.imul(t+735,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var xr=(e,t,n)=>e+(t-e)*n,_s=e=>e-Math.floor(e),s2=e=>Math.max(0,Math.min(1,e));function Po(e){let t=s2(e);return t*t*(3-2*t)}function Xe(e,t,n,o=n){let s=e*n,i=t*o,a=Math.floor(s),c=Math.floor(i),u=a&n-1,h=c&o-1,d=a+1&n-1,f=c+1&o-1,p=Po(s-a),m=Po(i-c);return xr(xr(mo(u,h),mo(d,h),p),xr(mo(u,f),mo(d,f),p),m)-.5}var i2=Math.PI*2;function a2(e,t,n){let o=Xe(t,n,4),s=Xe(t,n,32),i=Xe(t,n,128),a=Xe(t,n,256),c=Math.max(0,-i-.17)*3,u=.13*i+.12*a-.15*c,h=1+u+.1*s,d=7e-4*i+6e-4*a,f;if(e==="brick"||e==="paving"){let p=e==="paving",m=p?18:16,b=p?12:8,x=n*m+(p?.11:.026)*s,v=Math.floor(x),M=(v+m)%m,R=t*b+M%2*.5+(p?.47:.09)*mo(M,0)+(p?.12:.025)*s,P=mo((Math.floor(R)+b)%b,M),E=Math.abs(_s(R)-.5),F=Math.abs(_s(x)-.5),D=Math.min((.5-E)*(p?1.5:3.1),.5-F)-.054*c,L=Po((D-.014)/(p?.15:.083)),U=(.5-E*E-F*F)*L;d+=(p?.011:.0045)*L+(p?.014:.002)*U+.0017*s,h*=xr(p?.61:1.26,.98+.32*(P-.5)+.1*o,L),f=xr(.94,p?.59:.77,L)+.13*i}else if(e==="timber"){let p=Math.floor(n*8),m=_s(n*8),b=_s(t+mo(p,8))-.5,x=m-.26-.48*mo(p,2),v=Math.exp(-b*b*790-x*x*29),M=Xe(t,n,4,16)+v*x*2.7,R=n+.012*M,P=Xe(t,R,8,128),E=Math.sin(i2*(R*64+.46*Xe(t,R,4,32))),F=Po((Xe(t,R,8,256)-.25)*6),D=Po(Math.min(m,1-m)*12);d+=.004*D+.009*Math.sin(Math.PI*m)+.0016*P-.001*F-.002*v,h=(.97+.25*(mo(p,3)-.5)+.24*P+.054*E-.26*F-.19*v+.4*u)*(.56+.44*D),f=.73+.1*P+.16*F}else if(e==="plaster"){let p=Xe(t,n,8)+.53*s+.2*i,m=Po((-p-.31)*7);d+=.0013*s+.002*o-.0013*m,h=1+.63*u+.08*p+.065*o-.105*m,f=.82+.08*s+.09*m}else if(e==="stone"){let p=Xe(t+.043*s,n+.04*o,8,16),m=Po((.048-Math.abs(p+.12))*20);d+=.0023*s+.002*p-.0013*c,h+=.21*p+.12*o-.08*m-.09*c,f=.72+.21*s+.14*c}else{let p=Xe(t,n,64),m=Po((p+.27*i-.17)*5);d+=.006*s+.002*p+.005*m,h+=.25*s+.25*o+.21*p+.14*m-.11*c,f=.91-.24*m+.07*s}return[h,d,f]}async function mc(e,t){let n=performance.now(),o=e*e,s=new Uint8ClampedArray(o*Ds.length*4),i=new Float32Array(o);for(let[a,[c,u,h]]of Ds.entries()){let d=a*o;for(let f=0;f<o;f++){(f&2047)===0&&(t?.throwIfAborted(),performance.now()-n>6&&(await(globalThis.scheduler?.yield?.()??new Promise(x=>setTimeout(x,0))),n=performance.now()));let[p,m,b]=a2(c,(f%e+.5)/e,(Math.floor(f/e)+.5)/e);i[f]=m,s[4*(d+f)]=p*127.5,s[4*(d+f)+3]=b*255}for(let f=0;f<o;f++){let p=f%e,m=i[p+1===e?f+1-e:f+1]-i[p?f-1:f+e-1],b=i[(f+e)%o]-i[(f+o-e)%o];s[4*(d+f)+1]=128+m*e*63.5/u,s[4*(d+f)+2]=128+b*e*63.5/h}}return new Uint8Array(s.buffer)}function c2(e,t,n,o){let s=n?128:256,i=e.TEXTURE_2D_ARRAY;e.activeTexture(e.TEXTURE7),e.bindTexture(i,t),e.texImage3D(i,0,e.RGBA8,s,s,Ds.length,0,e.RGBA,e.UNSIGNED_BYTE,o),e.generateMipmap(i),e.texParameteri(i,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(i,e.TEXTURE_MAG_FILTER,e.LINEAR);let a=e.getExtension("EXT_texture_filter_anisotropic");a&&!n&&e.texParameterf(i,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,e.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}function l2(e){function t(n){return Object.entries(e).filter(([,s])=>s===n).map(([s])=>"rgb=="+Number.parseInt(s.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${t("plaster")}))return 2;
 if(k==0&&(${t("stone")}))return 3;
 return -1;
}`}var sa=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${Ds.map(([,e,t])=>"vec2("+e+","+t+")").join(",")});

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
`;function bc(e,t,n,o,s){let{objectVertex:i,objectFragment:a,landVertex:c,landFragment:u}=n,h=M=>M.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),d=h(i).replace("// HISTORICAL_CLASSIFIER",l2(o)),f=[],p,m,b;function x(){b&&e.deleteTexture(b);for(let M of f)e.deleteProgram(M.program)}try{p=new t(e,d,h(a),f),m=new t(e,c,h(u),f),e.flush()}catch(M){throw x(),M}function v(M,R){e.uniform1i(M.at("moving"),Number(R)),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D_ARRAY,b),e.uniform1i(M.at("finishes"),7),e.uniform1f(M.at("detailRange"),s?45:100)}return{finish(M){for(let R of f)R.verify();if(b=e.createTexture(),!b)throw new Error("Material texture unavailable");return c2(e,b,s,M),{objects:p,land:m,bind:v,dispose:x}},dispose:x}}var vr={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};var B={"T01.01":400.933,"T01.02":960.965,"T01.03":-907.325,"T01.04":2,"T02.01":0,"T03.01":207.7,"T03.02":196.92,"T03.03":127.82,"T03.04":1.5,"T03.05":2,"T03.06":1.55775,"T03.07":1.4769,"T03.08":.95865,"T05.01":1.4,"T05.03":11,"T05.04":5,"T05.05":2.2,"T07.01":42.65,"T07.02":39.61,"T07.03":41.51,"T07.04":46,"T07.05":39.05,"T07.06":40.44,"T07.07":16,"T07.08":5,"T07.09":2.2,"T08.01":.909,"T08.02":2.15,"T08.03":3,"T08.04":1.4,"T09.01":9.9,"T09.02":7,"T09.03":7.5,"T09.04":.7,"T09.05":5,"T10.01":35.41,"T10.02":15.293,"T10.03":26.346,"T10.04":15.293,"T10.05":7.235,"T10.06":12,"T10.07":30.889,"T10.08":16,"T11.01":4.95,"T11.02":3.94,"T11.04":.45,"T11.05":1.5,"T12.01":66.49,"T12.02":3,"T12.03":.4,"T13.01":92.253,"T13.02":18.581,"T13.03":24.111,"T13.04":24.673,"T13.05":14,"T13.06":18.23,"T14.01":12,"T14.02":23.38,"T14.03":2.12545,"T14.04":1.8,"T14.05":4,"T14.06":.15,"T14.07":3.25,"T14.08":5,"T14.09":4,"T15.01":17.2,"T15.02":2.6,"T15.03":1.5,"T15.05":24,"T15.06":1.2,"T15.07":1.5,"T16.01":33.237,"T16.02":54.206,"T16.03":12.462,"T16.04":15.699,"T16.05":49.0728,"T16.07":40.2,"T16.08":.75,"T16.09":2.2,"T16.10":.65,"T16.11":11.712,"T16.12":10.703,"T17.01":5,"T17.02":4.017,"T17.03":.75,"T17.04":.25,"T18.02":3.25,"T18.03":4.95,"T18.04":1.6,"T18.05":1.8,"T19.01":36.609,"T19.02":26.412,"T19.03":3,"T19.04":2.7,"T19.05":4.2,"T19.06":3.9,"T19.07":17.07,"T20.01":24.923,"T20.02":21.651,"T20.03":23.4696,"T20.04":4.264,"T20.05":2.487,"T20.06":.65,"T20.07":3.614,"T22.01":14.838,"T22.02":19.527,"T22.03":22.804,"T22.04":11.834,"T22.05":8.785,"T22.06":.819,"T22.07":3.641,"T22.08":2.094,"T22.09":3.277,"T23.01":39.451,"T23.02":18.471,"T23.03":24.381,"T23.04":6,"T23.05":3.884,"T23.06":4.5,"T23.07":.9,"T24.01":12.119,"T24.02":3.04,"T24.03":1.8,"T24.05":.3,"T25.01":14.864,"T25.02":14.796,"T25.03":16,"T25.04":17.76734,"T25.05":2.056,"T25.06":1.7,"T26.01":46.686,"T26.02":9.582,"T26.03":5.815,"T26.04":8.411,"T26.05":8.77,"T26.06":3.937,"T26.07":5.9,"T26.08":4.97,"T26.09":9.4,"T26.10":2.791,"T27.01":1.8,"T27.02":11.78,"T27.04":1,"T28.01":280.619,"T28.02":50.7,"T28.03":239.173,"T28.04":12.0904,"T28.05":4.5,"T28.06":3,"T29.01":.848,"T29.02":2,"T29.03":.44,"T29.04":1.415,"T29.05":2.4,"T29.06":1.1,"T29.07":2.3,"T30.01":2,"T30.02":4.95,"T30.03":1.4,"T30.04":.16,"T30.05":.35,"T31.01":25.411,"T31.02":24.599,"T31.03":22.452,"T31.04":9.816,"T31.05":2.368,"T31.06":7.89432,"T31.07":1.49352,"T31.08":20.968,"T31.09":8.649,"T31.10":14.862,"T31.14":68.765,"T31.15":37.751,"T31.16":19.213,"T31.17":16.015,"T31.18":21.512,"T31.19":8.605,"T31.20":15.34826,"T31.21":9.21825,"T31.22":10,"T31.23":20,"T31.24":5.5,"T31.25":4,"T31.26":3.2,"T32.01":107.43,"T32.02":13.645,"T33.01":28.609,"T33.02":32.692,"T33.03":38.285,"T34.01":477.211,"T34.02":87.377,"T35.01":0,"T36.01":2,"T36.02":45,"T36.03":8};var gc=[719,-282],yc=14,So=[gc[0]-Math.sqrt(B["T16.02"]**2-yc**2),gc[1]-yc],xc=B["T16.05"],ia=[694,-309];function Gt(e,t){let n=e(...t);if(n===null||!Number.isFinite(n)||n<=0)throw new Error("Нет опоры для объекта 1911 года.");return n}var In={east:756.16,north:-316.54,angle:1.007404088974};function Xt(e,t){let{east:n,north:o,angle:s}=In;return[n+e*Math.cos(s)-t*Math.sin(s),o+e*Math.sin(s)+t*Math.cos(s)]}function vc([e,t]){let{east:n,north:o,angle:s}=In,i=Math.cos(s),a=Math.sin(s);return[(e-n)*i+(t-o)*a,(t-o)*i-(e-n)*a]}var Ls=Xt(10.24,14.87);var so={from:1911,to:1912},Io=e=>so.from<=e&&e<so.to;var u2={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},wc={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},wr={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},d2={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},Mc={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},p2={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},Fo={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},m2={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function Kt(e,t,n,o,s=0){return{id:e,cover:t,...so,...n,priority:m2[t],points:o,width:s}}var Mr=Kt("sobornaya","square",u2,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),aa=[Mr,Kt("west-yard","court",wc,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),Kt("school-yard","court",wc,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),Kt("volga","bank",Mc,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),Kt("kotorosl","bank",Mc,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),Kt("orchard","turf",wr,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),Kt("north-verge","turf",wr,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),Kt("west-verge","turf",wr,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),Kt("carriage-verge","worn",d2,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),Kt("belfry-verge","turf",wr,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),Kt("lime-verge","turf",wr,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),Kt("through","foot",Fo,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),Kt("cathedral","foot",Fo,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[701.54,-273.94]],B["T18.02"]),Kt("carriage","cart",p2,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],B["T18.03"]),Kt("crossing","sand",Fo,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),Kt("close","foot",Fo,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),Kt("school","sand",Fo,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),Kt("south","foot",Fo,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),Kt("bypass","foot",Fo,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),Kt("riverside","foot",Fo,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],Tc=B["T17.01"]*B["T17.02"],kc=Math.atan2(-18.8,35.5),b2={confidence:"A",sources:["sobor67","sobor68","yw165"],note:"Видны пять провисов между шестью опорами. Положение концов, высота и величина провиса приблизительны."},Ac={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},ca=.16*.73,Ec=B["T14.07"]/2+ca,la=[{id:"chain-road",...so,...b2,a:[676.5-Tc*Math.cos(kc),-281.66-Tc*Math.sin(kc)],b:[676.5,-281.66],spans:B["T17.01"],linked:!0},{id:"portico-south",...so,...Ac,a:[732.98,-322.05],b:Xt(-Ec,16.65),spans:6,linked:!1},{id:"portico-north",...so,...Ac,a:Xt(Ec,16.65),b:[749.48,-295.8],spans:5,linked:!1}],fa={id:"pendant",...so,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},js={id:"west-door",...so,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},Rc=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],Pc=[...new Set([...aa,...la,fa,js].flatMap(e=>e.sources))];var _n={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},g2=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],y2=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function ha(e,t,n){let o=[],s=[],i={routes:o,posts:s};if(e>=1930)return i;function a(c,u,h,d,f=0){o.push({key:c,material:_n[u],width:h,points:d,taper:f})}for(let c of t)if(!(!y2.has(c)||Io(e)&&["green-garden","green-fountain","green-lyceum"].includes(c)))for(let[u,h,d]of n.gardens[c].ways)c==="green-ilyinsky"&&d!==n.gardens[c].ways[0][2]||a(c,c==="green-ruins"?"works":u,h,d);if(e>=1900&&(a("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),e>=1902&&a("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),e>=1905&&e<1918&&a("volga","promenade",6.8,[[374.7,480],[354,531]],3),e>=1902&&t.includes("green-lyceum")){for(let{id:c,cover:u,width:h,points:d,taper:f}of vr.ways)a(c,u,h,d,f);s.push([...vr.lamp,"lantern"]),Io(e)&&s.push([...Ls,"lantern"])}return e>=1909&&e<1918&&(s.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),e>=1910&&s.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),i}var We=64,ge=2,De=We*ge+2,zn=De*De*4,Sc=(e,t)=>e+16+(t+16)*32,x2=e=>Math.min(1,Math.max(0,e)),ua=(e,t)=>4*(1+e+De*(1+t));function v2(e,t){let n=new Uint8Array(1024),o=1;function s(h,d){let f=Math.floor(h/We),p=Math.floor(d/We);if(Math.abs(f+.5)>=16||Math.abs(p+.5)>=16)throw new RangeError("street atlas bounds");let m=Sc(f,p);n[m]||(n[m]=o++)}let i=[];for(let h of e){let{points:d,width:f}=h,p=0;for(let m=1;m<d.length;m++){let[b,x]=d[m-1],[v,M]=d[m],R=v-b,P=M-x,E=Math.hypot(R,P);if(!E)continue;i.push({route:h,x:b,y:x,dx:R/E,dy:P/E,start:p,length:E});let F=f/2+2,D=Math.ceil(E/8);for(let L=0;L<=D;L++){let U=b+R*L/D,X=x+P*L/D;for(let Q of[-F-4,F+4])for(let $ of[-F-4,F+4])s(U+Q,X+$)}p+=E}h.length=p}for(let{x:h,y:d}of t)for(let f of[-18,18])for(let p of[-18,18])s(h+f,d+p);if(o>255)throw new RangeError("street atlas capacity");let a=new Uint8Array(o*zn),c=[];for(let h=0;h<1024;h++){let d=n[h];if(!d)continue;let f=h%32,p=Math.floor(h/32);a[4*(f+p*De)]=d,c.push({x:(f-16)*We,y:(p-16)*We,offset:d*zn,blocks:new Uint8Array(De*De)})}function u(h,d){let f=Math.floor(h/We),p=Math.floor(d/We);if(f<-16||f>=16||p<-16||p>=16)return 0;let m=n[Sc(f,p)];return m?m*zn+ua(Math.floor(ge*(h-f*We)),Math.floor(ge*(d-p*We))):0}return{data:a,pages:c,segments:i,locate:u,count:o}}function w2({data:e,pages:t,segments:n}){for(let{x:o,y:s,dx:i,dy:a,length:c,start:u,route:h}of n){let{width:d,taper:f,material:p}=h,m=d*.5+1;for(let b of t){let x=o-b.x,v=s-b.y,M=Math.max(-1,Math.floor((x+Math.min(0,i*c)-m)*ge)),R=Math.max(-1,Math.floor((v+Math.min(0,a*c)-m)*ge)),P=Math.min(De-2,Math.ceil((x+Math.max(0,i*c)+m)*ge)),E=Math.min(De-2,Math.ceil((v+Math.max(0,a*c)+m)*ge));if(!(P<M||E<R))for(let F=R;F<=E;F++)for(let D=M;D<=P;D++){let L=(D+.5)/ge-x,U=(F+.5)/ge-v,X=Math.min(c,Math.max(0,L*i+U*a)),Q=Math.hypot(L-X*i,U-X*a);if(Q>=m)continue;let $=f?x2(Math.min(u+X,h.length-u-X)/f):1,W=b.offset+ua(D,F);$*(m-Q)<=e[W]*e[W+1]/7650||(e[W]=Math.round((m-Q)*30),e[W+1]=Math.round($*255),e[W+2]=Math.max(0,Math.round((p===_n.promenade?4+a*L-i*U:Q)*28)),e[W+3]=p)}}}}function da({data:e,bottom:t}){let n=1/0,o=-1/0,s=1/0,i=-1/0,a=Math.max(1,t+.65);for(let u=0;u<e.length;u+=4)e[u+2]>a||(n=Math.min(n,e[u]),o=Math.max(o,e[u]),s=Math.min(s,e[u+1]),i=Math.max(i,e[u+1]));if(n>o)return[];if(Math.max(o-n,i-s)<55||Math.min(o-n,i-s)<3)return[[n,s,o,i]];let c=[];for(let u=0;u<e.length;u+=12)Math.min(e[u+2],e[u+6],e[u+10])>a||c.push([Math.min(e[u],e[u+4],e[u+8]),Math.min(e[u+1],e[u+5],e[u+9]),Math.max(e[u],e[u+4],e[u+8]),Math.max(e[u+1],e[u+5],e[u+9])]);return c}function M2(e,t,n,o,s,i,a,c,u){for(let[h,d,f,p]of c){let m=(h+f)*.5*i,b=(d+p)*.5*a,x=t-e.x+o*m-s*b,v=n-e.y+s*m+o*b,M=(f-h)*.5*i+.21,R=(p-d)*.5*a+.21,P=Math.abs(o)*M+Math.abs(s)*R,E=Math.abs(s)*M+Math.abs(o)*R,F=Math.max(-1,Math.floor((x-P)*ge)),D=Math.min(De-2,Math.ceil((x+P)*ge)),L=Math.max(-1,Math.floor((v-E)*ge)),U=Math.min(De-2,Math.ceil((v+E)*ge));if(!(D<F||U<L))for(let X=L;X<=U;X++)for(let Q=F;Q<=D;Q++){let $=(Q+.5)/ge-x,W=(X+.5)/ge-v;if(Math.abs($*o+W*s)>M||Math.abs(W*o-$*s)>R)continue;let N=ua(Q,X)/4;e.blocks[N]=Math.max(e.blocks[N],u)}}}function T2({meta:e,forms:t},n,o,s,i,a){let c=n.positions,u=new Map;if(i.pages.length){for(let h=1;h<=e.count;h++){let d=h*16;if(o<c[d+11]||o>=c[d+15])continue;let f=c[d],p=c[d+1],m=s(h),b=m[0],x=t.get(b);if(!x||m[6]==="navigation"||b==="reed")continue;if(b==="park-light"&&f>=-300&&f<=-210&&p>=280&&p<=510){(o>=1909&&o<1918||o>=1924&&o<1930)&&a.push({x:f,y:p,z:c[d+2]+3.85*c[d+6],type:"existing",id:h});continue}let v=c[d+4],M=c[d+5],R=x.radius*Math.max(v,M)+1;if(!(f+R<-1024||f-R>1024||p+R<-1024||p-R>1024)){for(let P of i.pages)if(!(f+R<P.x||p+R<P.y||f-R>P.x+We||p-R>P.y+We)){if(!u.has(b)){let E=["tree","garden","grove","avenue"].includes(m[6])||["garden-lime","orchard-apple","garden-spruce"].includes(b);u.set(b,E?[[-.24,-.24,.24,.24]]:da(x))}M2(P,f,p,Math.cos(c[d+3]),Math.sin(c[d+3]),v,M,u.get(b),x.top*c[d+6]>1.8?2:1)}}}for(let{offset:h,blocks:d}of i.pages)for(let f=0;f<d.length;f++)d[f]&&(i.data[h+4*f+1]=0)}}function k2(e,t){let n=[];for(let s of e.pages)n[s.offset/zn]=s.blocks;function o(s,i){let a=e.locate(s,i);return a&&n[Math.floor(a/zn)][a%zn/4]===2}for(let s=0;s<t.length;s++){let i=t[s],a=32+s;i.row=a;for(let c=-1;c<=128;c++){let u=(c+.5)*Math.PI/64,h=Math.cos(u),d=Math.sin(u),f=.25;for(;f<16&&!o(i.x+f*h,i.y+f*d);)f+=.25;e.data[4*(c+1+a*De)]=Math.round(f*255/16)}}}function Fc(e,t,n,o,s){let{routes:i,posts:a}=ha(n,t.gardens,e.plan),c=a.map(([b,x,v])=>({x:b,y:x,z:t.surface.level(b,x)+(v==="arc"?5.15:3.45),type:v}));s&&c.push(s);let u=v2(i,c);w2(u),T2(e,t,n,o,u,c),k2(u,c);let{data:h,count:d,locate:f}=u;function p(b,x){let v=f(b,x);if(!(!v||h[v]<=17||h[v+1]<=35)){if(h[v+3]!==_n.verge||a.some(([M,R])=>(M-b)**2+(R-x)**2<.32**2))return"sealed";if(h[v]>32&&h[v+1]>94)return"yard"}}let m=g2.filter(([b])=>i.some(x=>x.key===b));return{data:h,count:d,side:De,lights:c,habitat:p,locate:f,visits:m,routes:i}}function A2(e){let t=e*e,n=new Uint8ClampedArray(t*4),o=new Float32Array(t),s=7721,i=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),a=14,c=16,u=Array.from({length:a*c},()=>[.14+.72*i(),.14+.72*i(),i()]);for(let d=0;d<e;d++)for(let f=0;f<e;f++){let p=(f+.5)/e*a,m=(d+.5)/e*c,b=Math.floor(p),x=Math.floor(m),v=1/0,M=1/0,R=0;for(let Q=x-1;Q<=x+1;Q++)for(let $=b-1;$<=b+1;$++){let[W,N,C]=u[($+a)%a+(Q+c)%c*a],O=(p-$-W)**2+(m-Q-N)**2;O<v?(M=v,v=O,R=C):O<M&&(M=O)}let P=Math.sqrt(v),E=Math.sqrt(M)-P,F=.49+.19*R,D=Math.min(1,Math.max(0,Math.min(E*.61-.012,F-P)*5.15)),L=D*(2-D),U=i()-.5,X=d*e+f;o[X]=.0017*U+(.012+.012*R)*L*(1-.77*v),n[X*4]=128*(.69+L*(.205+.405*R-.113*v)+.18*U),n[X*4+3]=255*(.96-L*(.12+.21*R)+.054*U)}let h=127*e/(2*2.56);for(let d=0;d<e;d++)for(let f=0;f<e;f++){let p=d*e+f;n[p*4+1]=128+(o[d*e+(f+1)%e]-o[d*e+(f+e-1)%e])*h,n[p*4+2]=128+(o[(d+1)%e*e+f]-o[(d+e-1)%e*e+f])*h}return new Uint8Array(n.buffer)}function Ic(e,t){let n=e.createTexture(),o=t?128:256;e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,o,0,e.RGBA,e.UNSIGNED_BYTE,A2(o)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR);let s=e.getExtension("EXT_texture_filter_anisotropic");return s&&e.texParameterf(e.TEXTURE_2D,s.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t?2:4,e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),e.generateMipmap(e.TEXTURE_2D),n}var zc=`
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
`;var Tr=6,Dc=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,Qo=Dc+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${Tr}];
uniform vec2 lampGainId[${Tr}];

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
`;function E2(e){let t=[],n=0,o=(c,u,h)=>[Math.cos(c)*u,Math.sin(c)*u,h];function s(c,u,h,d){let f=u[0]-c[0],p=u[1]-c[1],m=u[2]-c[2],b=h[0]-c[0],x=h[1]-c[1],v=h[2]-c[2],M=p*v-m*x,R=m*b-f*v,P=f*x-p*b,E=Math.max(1e-8,Math.hypot(M,R,P));for(let F of[c,u,h])t.push(...F,M/E,R/E,P/E,d)}function i(c,u,h,d=0,f=10){for(let p=0;p<f;p++){let m=Math.PI*2*p/f+.33,b=Math.PI*2*(p+1)/f+.33,x=o(m,c,n),v=o(b,c,n),M=o(b,u,h),R=o(m,u,h);s(x,v,M,d),s(x,M,R,d)}n=h}n=-.24;let a=e?5.15:3.45;if(i(.178,.178,.12,1),i(.178,.122,.175),i(.122,.103,.55),i(.103,.117,.59,1),i(.117,.075,.66),i(.075,.049,a-.57),i(.052,.081,a-.52,1),i(.081,.071,a-.45),i(.071,.149,a-.27),e)i(.148,.173,a-.195,1),i(.173,.238,a-.073,2),i(.238,.21,a+.13,2),i(.21,.139,a+.216,2),i(.139,.337,a+.24),i(.337,.099,a+.37);else{i(.14,.221,a-.228,1,4),i(.221,.214,a-.2,0,4);let c=n;i(.207,.297,a+.218,2,4);for(let u=0;u<4;u++){let h=Math.PI*.5*u+.33,d=o(h-.075,.224,c),f=o(h+.075,.224,c),p=o(h+.058,.312,n),m=o(h-.058,.312,n);s(d,f,p,0),s(d,p,m,0)}i(.31,.323,a+.25,1,4),i(.323,.35,a+.272,0,4),i(.35,.073,a+.438,0,4)}return i(.082,.068,n+.068,1),i(.068,0,n+.103),new Float32Array(t)}var Lc=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,R2=Lc+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,P2=`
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
`,S2=`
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
`,F2=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function jc(e,t,n,{header:o,lens:s,skyVertex:i,shadowLight:a,depthFragment:c}){let u=new t(e,o+s+Lc+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",c),h=new t(e,o+s+R2,o+s+a+P2),d=new t(e,o+s+S2,o+F2),f=new t(e,i,o+Dc+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),p=Ic(e,n),m=new Map;function b(x){if(!m.has(x)){let v=E2(x==="arc"),M=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferData(e.ARRAY_BUFFER,v,e.STATIC_DRAW),m.set(x,{buffer:M,vertices:v.length/7})}return m.get(x)}return{compact:n,detailProgram(x,v){return new t(e,o+s+x,v?o+s+a+Qo+v:c)},mesh:b,paving:p,depth:u,posts:h,glow:d,sky:f,dispose(){e.deleteTexture(p);for(let{buffer:x}of m.values())e.deleteBuffer(x);for(let x of[u,h,d,f])e.deleteProgram(x.program)}}}function _c(e,t,n){let o=e.createVertexArray(),s=e.createBuffer();if(e.bindVertexArray(o),t){e.bindBuffer(e.ARRAY_BUFFER,t.buffer);for(let i=0;i<3;i++)e.enableVertexAttribArray(i),e.vertexAttribPointer(i,i===2?1:3,e.FLOAT,!1,28,i*12)}return e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array(n),e.STATIC_DRAW),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,16,0),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),{draw(){e.bindVertexArray(o),e.drawArraysInstanced(e.TRIANGLES,0,t?.vertices??6,n.length/4),e.bindVertexArray(null)},dispose(){e.deleteVertexArray(o),e.deleteBuffer(s)}}}var kr=class{constructor(t,n,o,s,i){this.gl=t,this.programs=n,this.square=i;let{data:a,count:c,side:u,lights:h,habitat:d,visits:f}=s;this.visits=f,this.habitat=d,this.lights=h,this.barriers=h.filter(m=>!m.id&&m.type!=="pendant").map(({x:m,y:b})=>[m,b,m,b,.15]),this.field=t.createTexture();let p=t.TEXTURE_2D_ARRAY;t.bindTexture(p,this.field),t.texImage3D(p,0,t.RGBA8,u,u,c,0,t.RGBA,t.UNSIGNED_BYTE,a),t.texParameteri(p,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(p,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(p,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(p,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.groups=new Map;for(let m of["lantern","arc"]){let b=h.filter(x=>x.type===m).flatMap(({x,y:v})=>[x,v,o.surface.level(x,v),0]);b.length&&this.groups.set(m,_c(t,n.mesh(m),b))}h.length&&(this.halo=_c(t,null,h.flatMap(({x:m,y:b,z:x,type:v})=>[m,b,x,+(v==="lantern")])))}pools=new Float32Array(Tr*4);gains=new Float32Array(Tr*2);prepare(t,n){if(this.night=n,this.active=0,!n||!this.lights.length)return;let[o,s,i]=t.eye,a=this.programs.compact?70:120,c=this.lights.map(u=>({...u,d:Math.hypot(o-u.x,s-u.y,i-u.z)})).filter(u=>u.d<a).sort((u,h)=>u.d-h.d).slice(0,this.programs.compact?4:Tr);for(let u of c){let h=this.active++;this.pools.set([u.x,u.y,u.z,u.type==="lantern"?-u.row:u.row],h*4),this.gains.set([Math.min(1,(a-u.d)/(a*.32)),u.id??0],h*2)}}bind(t,n=!1){let o=this.gl;o.uniform1i(t.at("nocturne"),Number(this.night)),o.uniform1i(t.at("litCount"),this.active),this.active&&(o.uniform4fv(t.at("pools[0]"),this.pools),o.uniform2fv(t.at("lampGainId[0]"),this.gains)),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D_ARRAY,this.field),o.uniform1i(t.at("blocks"),8),n&&(t.sampler("roundStone",9,this.programs.paving),o.uniform1i(t.at("sobornaya"),+!!this.square),t.sampler("squareMap",10,this.square?.texture??this.programs.paving))}draw(t,n,o=!1){if(this.square?.draw(t,n,o),!this.lights.length)return;let s=this.gl,i=o?this.programs.depth:this.programs.posts;i.use(t,n.centre,n.span),o||(s.uniform1i(i.at("nocturne"),Number(this.night)),i.sampler("shade",3,n.shadows.depth));for(let[a,c]of this.groups)o||s.uniform1i(i.at("electric"),+(a==="arc")),c.draw()}glow(t,n){if(!this.night||!this.halo)return;let o=this.gl;this.programs.glow.use(t,n.centre,n.span),o.depthMask(!1),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),this.halo.draw(),o.blendFunc(o.ONE,o.ZERO),o.disable(o.BLEND),o.depthMask(!0)}dispose(){this.square?.dispose(),this.gl.deleteTexture(this.field),this.halo?.dispose();for(let t of this.groups.values())t.dispose()}};var tn=Math.PI,Vs=2*tn,pa=2.39996323,bo=3;function Dn(e){let t=Math.imul(e^e>>>16,73244475);return t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function en(e){let t=e|0;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}var Lt=(e,t)=>e.map((n,o)=>n+t[o]),Le=(e,t)=>e.map(n=>n*t),Ze=(e,t,n)=>e.map((o,s)=>o+(t[s]-o)*n),Ye=(e,t)=>e.map((n,o)=>n-t[o]),qs=([e,t,n],[o,s,i])=>[t*i-n*s,n*o-e*i,e*s-t*o],Ke=e=>Le(e,1/Math.max(1e-4,Math.hypot(...e))),qt=(e,t,n)=>[Math.cos(e)*t,Math.sin(e)*t,n],Ar=[0,0,1],on={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},je=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function Ln(e,t){let[n,o,s,i,a]=on[e],c=en(83409+t*2307+e.charCodeAt(0)*161),u=(N,C)=>N+(C-N)*c(),h=e==="hanging",d=e==="slender",f=e==="spire",p=e==="open",m=e==="fruit",b=e==="thicket",x=s*(.85+.13*t),v=i*(.94+.087*t),M=[],R=[];function P(N,C,O){M.push({points:N,radii:C,order:O})}function E(N,C,O,rt,et){let st=[],ct=f?4:6;for(let tt=0;tt<ct;tt++){let dt=tt%2===0?1:-1,ht=tt===0?0:dt*u(.44,1.69)*(1+tt*.08),mt=rt+(tt===0?.1:u(-.89,.74)),wt=O*u(.66,1.14)*(tt>3?.78:1),bt=qt(C+ht,Math.cos(mt)*wt,Math.sin(mt)*wt),Dt=qt(C+ht+tn/2,1,0),St=tt===0?u(-.28,.28):dt*u(.15,1.12),oe=Lt(Le(Dt,Math.cos(St)),Le(Ke(qs(bt,Dt)),Math.sin(St)));st.push({forward:bt,across:Le(oe,wt*u(.455,.689)),bend:wt*(et+u(.08,.31)),tile:c()>.5?1:0,gain:u(.8,1.15)})}R.push({p:N,sprays:st})}let F=u(0,Vs),D=u(.07,.22)*o*(f?.38:1),L=N=>{let C=Math.max(0,N/n);return Lt(qt(F,D*C,N),qt(F+1.97,o*(m?.096:.057)*Math.sin(9*C+t)*Math.min(1,C*3.9),0))},U=N=>v*Math.pow(Math.max(.001,1-N),.76),X=f?.995:p?.891:e==="fruit"?.665:.823,Q=[-.62,0,.11,Math.min(.44,.76*x*n),x*n];for(let N=1;N<=7;N++)Q.push(n*(x+(X-x)*N/7));let $=Q.map(L),W=N=>{let C=Q.findIndex(O=>O>=N);return C<1?C<0?$.at(-1):$[0]:Ze($[C-1],$[C],(N-Q[C-1])/(Q[C]-Q[C-1]))};P($,Q.map((N,C)=>C<4?v*[1.39,1.57,1.3,1.065][C]:U(N/n/X)),0);for(let N=0;N<6;N++){let C=F+N*pa,O=v*u(1.8,2.45);P([Lt(L(.23),qt(C,v*.54,u(.04,.27))),qt(C,O*.53,.09),qt(C,O,-.1)],[v*.53,v*.43,.014],1)}if(f||p){for(let N=0;N<a;N++){let C=N/a,O=f?6:5;for(let rt=0;rt<O;rt++){let et=n*(x+(X-x)*C)+u(-.023,.023)*n,st=F+pa*N+Vs*rt/O+u(-.24,.24),ct=o*u(.61,.87)*(f?1-.89*C:.96-.42*C*C),tt=W(et),dt=n*(f?-.006-.031*Math.min(1,C*5)+.055*C:u(.05,.115)),ht=Lt(tt,qt(st-.12,ct*.48,dt*.47-(f?.31:.12))),mt=Lt(tt,qt(st,ct,dt));P([tt,ht,mt],[.063*(1-.64*C),.031,.006],2);let wt=o*(f?.36:.426)*(1-.57*C);E(Ze(ht,mt,.43),st,wt,f?.14:.53,f?.23:.04),C<.87&&E(ht,st+u(-.6,.6),wt*.93,f?-.24:.24,.16)}}E(W(n*(X-.046)),F,o*.24,1.34,0)}else for(let N=0;N<a;N++){let C=N/(a-1),O=F+pa*N+u(-.37,.37),rt=n*(x+C*(X-x)*.94),et=n*(x+(b?.24:.182)+C*(.896-x-(b?.24:.182))+u(-.057,.057)),st=o*u(.615,.8)*(1-(m?.61:.81)*Math.pow(C,m?2.85:3.45)),ct=W(rt),tt=Lt(L(et),qt(O,st,0)),dt=u(-.184,.184)*st,ht=Lt(Ze(ct,tt,.29),qt(O+tn/2,dt*.68,u(-.052,.168)*st)),mt=Lt(Ze(ct,tt,.62),qt(O+tn/2,dt,u(-.12,.16)*st)),wt=Math.min(v*u(.46,.663)*(1-.57*C),.775*U(rt/n/X));P([ct,ht,mt,tt],[wt,wt*.77,wt*.46,.016],2);let bt=o*(d?.443:m?.371:.34)*u(.86,1.15),Dt=h?-.81:d?-.18:C*.65-.02;E(tt,O,bt,Dt,h?.39:.1);for(let St=0;St<4;St++){let oe=St===0?ht:St===1?mt:Ze(mt,tt,St===2?.39:.74),gt=O+(St%2?1:-1)*u(.63,1.38),fe=n*(St<2?u(.069,.157):u(-.028,.086))*(1-.53*C),ho=Lt(oe,qt(gt,o*u(.17,.319)*(1-.46*C),fe)),ie=Lt(Ze(oe,ho,.49),qt(gt+.93,bt*.097,u(-.115,.116)));if(P([oe,ie,ho],[wt*(St<2?.47:.27),wt*.177,.008],3),E(ho,gt,bt*u(.77,1.17),Dt+u(-.51,.42),h?.47:.13),St%2===0||!b&&St===1){let me=Lt(ie,qt(O-.44,bt*.534,bt*.21));P([ie,me],[.022,.007],4),E(me,O-.44,bt*.84,Dt+.39,.13)}}}return{name:e,h:n,r:o,branch:M,shoots:R,spruce:f,pine:p,narrow:d,droop:h,thicket:b}}function Cs(e,t){let{h:n,r:o,narrow:s,spruce:i,pine:a,droop:c,branch:u,shoots:h}=e,d=[],f=[];function p(E,F,D,L,U,X,Q){let $=d.length/11;return d.push(...E,...F,D,L,U,X,Q),$}function m(E,F,D,L){f.push(E,F,D,F,L,D)}function b({points:E,radii:F,order:D}){let L=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][t][D];if(!L)return;if(t===0&&(D===0||D===2||D===3)){let N=[],C=[];for(let O=0;O<E.length;O++)if(O>0&&O+1<E.length&&(D!==0||O>2))for(let rt of[-.23,0,.23]){let et=rt>0?O+1:O-1,st=Ze(E[O-1],E[O+1],.5),ct=Ye(st,E[O]),tt=Math.min(.139,.68*F[O]/Math.max(.001,Math.hypot(...ct)));N.push(rt===0?Lt(E[O],Le(ct,tt)):Ze(E[O],E[et],Math.abs(rt))),C.push(rt===0?F[O]*(D===0?1.029:1.103):F[O]*.77+F[et]*.23)}else N.push(E[O]),C.push(F[O]),O===0&&D===2&&(N.push(Ze(E[0],E[1],.16)),C.push(F[0]*1.073));E=N,F=C}let U=E.map((N,C)=>C).filter(N=>t===0||N===0||N===E.length-1||(D===0?N===3||N>=4&&(N-4)%t===0:t===1&&N===2)),X,Q,$=0,W=Math.max(1,Math.round(Vs*F[0]/1.25));for(let[N,C]of U.entries()){let O=Ke(Ye(E[U[Math.min(N+1,U.length-1)]],E[U[Math.max(0,N-1)]]));X||(X=Math.abs(O[2])>.85?[0,1,0]:Ar);let rt=Ke(qs(O,X));X=Ke(qs(rt,O)),N&&($+=Math.hypot(...Ye(E[C],E[U[N-1]])));let et=d.length/11;for(let st=0;st<=L;st++){let ct=Vs*st/L,tt=Lt(Le(X,Math.cos(ct)),Le(rt,Math.sin(ct))),dt=D===0?1+(.036+.127*Math.max(0,1-Math.abs(E[C][2])*1.67))*Math.sin(ct*5+C*.27):1,ht=Lt(E[C],Le(tt,F[C]*dt)),mt=tt;if(D===2&&$<F[0]*3.4){let wt=Ke([ht[0]-E[0][0],ht[1]-E[0][1],0]),bt=Math.min(1,Math.max(0,($/F[0]-.88)/2.52));mt=Ke(Ze(wt,tt,.12+.88*bt*bt*(3-2*bt)))}p(ht,mt,W*st/L,$*.532,s?1:0,.79+.17*Math.min(1,Math.max(0,ht[2])),0),N&&st&&m(Q+st-1,Q+st,et+st-1,et+st)}Q=et}}function x(E,F,D,L,U,X,Q){let $=Lt(Lt(E,F),[0,0,-L]),W=(st,ct,tt,dt)=>{st[2]<.45&&(st=[st[0],st[1],.05+.4*Math.exp((st[2]-.45)/.4)]);let ht=st[2]/n,mt=[st[0]/o,st[1]/o,(ht-.58)*2.43],wt=Ke(Lt(mt,[0,0,.19])),bt=Math.min(1,Math.max(0,.19+ht*.52+Math.hypot(...mt)*.36));return p(st,wt,ct,tt,U,X*(.46+.63*bt),dt)},N=Le(D,.78),C=W(Ye(E,N),0,0,0),O=W(Lt(E,N),1,0,0),rt=W(Ye($,D),0,1,1),et=W(Lt($,D),1,1,1);if(Q){let st=Lt(Ze(E,$,.52),[0,0,L*.54]),ct=W(Ye(st,D),0,.52,.42),tt=W(Lt(st,D),1,.52,.42);m(C,O,ct,tt),m(ct,tt,rt,et)}else m(C,O,rt,et)}let v=i||a?5:c?4:s?3:2;if(t===4){let E=i?.27:a?.72:.62;for(let D=0;D<2;D++){let L=qt(D*tn/2,o*1.32,0),U=[0,0,-.03*n],X=[0,0,n*1.13],Q=($,W,N)=>p($,Ke([$[0]/o,$[1]/o,N*1.5-.45]),W,N,7+Object.keys(on).indexOf(e.name),.91,0);m(Q(Ye(U,L),0,0),Q(Lt(U,L),1,0),Q(Ye(X,L),0,1),Q(Lt(X,L),1,1))}let F=(D,L)=>p([2*o*D,2*o*L,n*E],Ke([D,L,.45]),D+.5,L+.5,6,.98,0);m(F(-.5,-.5),F(.5,-.5),F(-.5,.5),F(.5,.5))}if(t<4)for(let E of u){if(b(E),t===3&&E.order===2||t===2&&E.order===3){let X=E.points[0],Q=E.points.at(-1),$=Ke(Ye(Q,X)),W=Le(Ke(qs($,Ar)),E.radii[0]),N=p(Lt(X,W),Ar,0,0,0,1,0);p(Ye(X,W),Ar,1,0,0,1,0),p(Q,Ar,.5,1,0,1,0),p(Lt(X,[0,0,E.radii[0]]),W,0,0,0,1,0),p(Ye(X,[0,0,E.radii[0]]),W,1,0,0,1,0),f.push(N,N+1,N+2,N+3,N+4,N+2)}if(t!==3||E.order!==2)continue;let F=E.points.at(-1),D=Math.atan2(F[1],F[0]),L=(i?.429:a?.53:.637)*o*(i?1-.62*F[2]/n:1),U=Lt(F,qt(D,-L*.485,-L*.65));x(U,qt(D,L*.58,L*1.53),qt(D+tn/2,L,0),0,6,.94,!1),x(Lt(U,qt(D,-L*.5,L*.8)),qt(D,L*1.81,L*.12),qt(D+tn/2,L*.91,L*.38),.14,6,.91,!1),!i&&!a&&(x(Lt(U,qt(D+1.1,L*.46,.31*L)),qt(D+.41,L*.88,L*1.12),qt(D-.46,L*.87,0),.22,6,1,!1),x(Lt(U,qt(D-.92,L*.54,L*.63)),qt(D-1.4,.91*L,.57*L),qt(D-.27,L*.83,-.3*L),0,6,.95,!1))}for(let E=0;t<3&&E<h.length;E++){let{p:F,sprays:D}=h[E],L=t===2?3:t===1?Math.min(5,D.length):D.length;for(let U=0;U<L;U++){let{forward:X,across:Q,bend:$,gain:W,tile:N}=D[U],C=t===2?1.079:t===1?1.037:1;x(F,Le(X,C),Le(Q,t===2?1.32:C),$,v===2?v+N:v,W,t===0&&U<4)}}let M=d.length/11;if(M>65535)throw new RangeError("Oversized tree mesh");let R=new Float32Array(M*7),P=new Int8Array(R.buffer);for(let E=0;E<M;E++){let F=E*11,D=E*28;for(let L=0;L<3;L++)R[7*E+L]=d[F+L],P[D+12+L]=Math.round(d[F+3+L]*127);P[D+15]=Math.round(d[F+10]*127),R[7*E+4]=d[F+6],R[7*E+5]=d[F+7],P[D+24]=d[F+8],P[D+25]=Math.min(255,Math.round(d[F+9]*192))}return{data:R,indices:new Uint16Array(f)}}var qc=e=>"rgb("+e.map(Math.round).join(",")+")";function I2(e,t){let n=en(t?1729:914),o=e.canvas.width,s=e.createImageData(o,o),i=Float32Array.from({length:256*256},()=>n());function a(u,h,d,f){u*=d,h*=f;let p=Math.floor(u),m=Math.floor(h),b=(x,v)=>i[(x&d-1)+((v&f-1)<<8)];return((1-u+p)*b(p,m)+(u-p)*b(p+1,m))*(1-h+m)+((1-u+p)*b(p,m+1)+(u-p)*b(p+1,m+1))*(h-m)}let c=new Float32Array(o);for(let u=0;u<o;u++){for(let h=0;h<o;h++){let d=h/o,f=u/o,p=d+.044*a(d,f,8,4)+.013*a(d,f,32,16)+.003*a(d,f,128,32),m=f+.013*a(d,f,8,16),b=Math.abs(a(p,m,32,8)-.48),x=a(p,m,64,16),v=.5+.5*Math.tanh((x-.43)*11),M=a(p,m,128,32),R=a(d,m,16,128);c[h]=t?.81+.16*R-.52*Math.max(0,1-b*5)*Math.pow(M,2)-.51*Math.max(0,R-.74)*3.6:.22+.185*a(p,m,8,4)+.315*Math.min(1,b*7)+.167*v+.18*M+.129*(n()-.5)}for(let h=0;h<o;h++){let d=4*(h+u*o);s.data[d]=c[h]*255,s.data[d+1]=a(h/o,u/o,16,32)*255,s.data[d+2]=128+260*(c[(h+1)%o]-c[(h+o-1)%o]),s.data[d+3]=255}}e.putImageData(s,0,0)}function z2(e,t){let n=en(751*t+331),o=t===5,s=t===4,i=Math.PI*2,a=(h,d,f,p,m,b)=>{e.lineWidth=m,e.strokeStyle=b,e.beginPath(),e.moveTo(h,d),e.lineTo(f,p),e.stroke()},c="rgb(87,76,48)";function u(h,d,f,p,m){let b=p*Math.cos(f),x=p*Math.sin(f),v=o?.081:s?.125:.24+n()*.16,M=b*v,R=x*v,P=m*(.59+n()*.64);e.fillStyle=qc([P*(.86+n()*.259),P,P*(.73+n()*.53)]),e.beginPath(),e.moveTo(h,d),e.quadraticCurveTo(h+b*.17-R*1.69,d+x*.17+M*1.69,h+b,d+x),e.quadraticCurveTo(h+b*.4+R*1.39,d+x*.4-M*1.39,h,d),e.fill(),!o&&p>9&&(a(h,d,h+b*.78,d+x*.78,.61,"rgba(248,251,147,.44)"),e.fillStyle="rgba(18,30,19,.21)",e.beginPath(),e.moveTo(h,d),e.lineTo(h+b,d+x),e.quadraticCurveTo(h+b*.4+R*1.39,d+x*.4-M*1.39,h,d),e.fill())}for(let h=0;h<16;h++){let d=h/16,f=128+Math.sin(d*6)*5,p=d*226,m=128+Math.sin((h+1)/16*6)*5,b=(h+1)/16*226;a(f,p,m,b,3.3-2.8*d,c);let v=(h%2===0?1:-1)*(o?.87:1)*Math.min(103,(h===15?13:59+45*n())*Math.sin(.4+d*2.37)),M=Math.min(220-p,o?49:32+35*n()),R=o?17:10;for(let P=0;P<R;P++){let E=P/R,F=f+v*E,D=p+M*E*E*.34+M*.66*E,L=f+v*(E+1/R),U=p+M*(E+1/R)*(.66+.34*(E+1/R));a(F,D,L,U,1.6-E,c);let X=P%2===0?1:-1,Q=Math.atan2(U-D,L-F)+X*(.39+.74*n()),$=o?16+10*n():9+11*n(),W=L+Math.cos(Q)*$*.7,N=U+Math.sin(Q)*$*.7;o||a(L,U,W,N,.93,c);let C=165+n()*38+15*E;for(let O=0;O<(o?3:6);O++){let rt=O*.16,et=O%2===0?1:-1;u(L+(W-L)*rt,U+(N-U)*rt,Q+et*n()*(o?.55:1.26),$*(.57+.46*n()),C)}}}for(let h=0;h<21;h++)u(125+n()*10,220+n()*8,i*n(),9+n()*9,201)}function _2(e,t){let n=en(193885);function o(d,f,p,m){for(let b=0;b<48;b++){let x=n()*6.283,v=n()**.64*p,M=m*(.61+n()*.643)-Math.sin(x)*v*.86;e.fillStyle=qc([M*.99,M,M*.98]),e.beginPath(),e.ellipse(d+Math.cos(x)*v,f+Math.sin(x)*v,p*(.09+n()*.21),p*(.102+n()*.206),x,0,6.2832),e.fill()}}if(!t){for(let d=0;d<46;d++){let f=d*2.39996,p=82*Math.sqrt(d/46)*(.8+.24*n());o(128+Math.cos(f)*p,128+Math.sin(f)*p,21+n()*12,169+n()*38)}return}let{branch:s,shoots:i,r:a,h:c}=t,u=d=>128+d[0]*96/a,h=d=>(d[2]/c+.03)*220;e.strokeStyle="rgb(129,88,81)";for(let{points:d,radii:f,order:p}of s)if(!(p===1||p>2)){e.beginPath();for(let m of d)e.lineTo(u(m),h(m));e.lineWidth=Math.max(1.6,f[0]*99/a),e.stroke()}for(let{p:d,sprays:f}of i){let p=f[0].forward,m=Math.hypot(...p)*92/a;o(u(d)+p[0]*38/a,h(d)+p[2]*90/c,m*.73,139+58*d[2]/c+n()*26)}}function Vc(e,t){let n=t?128:256,o=document.createElement("canvas");o.width=o.height=n;let s=o.getContext("2d",{willReadFrequently:!0}),i=e.createTexture(),a=e.TEXTURE_2D_ARRAY;e.bindTexture(a,i);let c=Object.keys(on);e.texStorage3D(a,1+Math.log2(n),e.RGBA8,n,n,c.length+7);for(let u=0;u<c.length+7;u++){s.setTransform(n/256,0,0,n/256,0,0),s.clearRect(0,0,256,256),u<2?I2(s,u===1):u<6?z2(s,u):_2(s,u===6?null:Ln(c[u-7],0));let h=s.getImageData(0,0,n,n).data;for(let d=0;d<h.length;d+=4){let f=h[d+3]/255;h[d]*=f,h[d+1]*=f,h[d+2]*=f}e.texSubImage3D(a,0,0,0,u,n,n,1,e.RGBA,e.UNSIGNED_BYTE,h)}return e.generateMipmap(a),e.texParameteri(a,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(a,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(a,null),i}var ba=64,zo=e=>Math.floor(e/ba),Nc=(e,t)=>zo(e)+zo(t)*1024,ga=Object.keys(on),nn=13,Bs=ga.length*bo;function D2(e,t,n){let o=new Map,s=ha(t,n,e).routes;for(let i of n)for(let[,a,c]of e.gardens[i].ways)s.push({width:a,points:c});for(let{width:i,points:a}of s){let c=i*.5+.21;for(let u=1;u<a.length;u++){let[h,d]=a[u-1],[f,p]=a[u],m=f-h,b=p-d,x={a:h,b:d,dx:m,dy:b,sq:Math.max(.01,m*m+b*b),margin:c*c};for(let v=zo(Math.min(h,f)-c);v<=zo(Math.max(h,f)+c);v++)for(let M=zo(Math.min(d,p)-c);M<=zo(Math.max(d,p)+c);M++){let R=v+1024*M;o.has(R)||o.set(R,[]),o.get(R).push(x)}}}return(i,a)=>{let c=o.get(Nc(i,a));if(!c)return!1;for(let{a:u,b:h,dx:d,dy:f,sq:p,margin:m}of c){let b=Math.max(0,Math.min(1,((i-u)*d+(a-h)*f)/p));if((i-u-b*d)**2+(a-h-b*f)**2<m)return!0}return!1}}function Uc(e,t,n,o,s,i,a){if(t>=2026)return;let c=D2(e.plan,t,n),u=new Map,h=new Set;for(let{key:d,rows:f,form:p}of e.groups){let m=je.get(d);if(!m)continue;let[b,x,v,M,R]=m,[P,E]=on[b],F=ga.indexOf(b);for(let D of f){let L=16*D;if(t<o[L+11]||t>=o[L+15])continue;let U=o[L],X=o[L+1],Q=o[L+2],$=!i(D)[6].startsWith("green-");if(s.level(U,X)<=.18||$&&(c(U,X)||!a.free(U,X,0))){h.add(D);continue}let W=Dn(D),N=Dn(D+8712)-.5,C=x*o[L+4],O=p.top*o[L+6],rt=o[L+3]+(W-.5)*.93,et=F*bo+Math.floor(W*bo),st=C/E,ct=O/P,tt=[U,X,Q,D,Math.cos(rt),Math.sin(rt),st,ct,v*Math.sqrt(o[L+8])*(1+.31*N),M*Math.sqrt(o[L+9])*(1+.17*N),R*Math.sqrt(o[L+10])*(1-.24*N),N],dt=Nc(U,X),ht=u.get(dt);ht||(ht={x:(zo(U)+.5)*ba,y:(zo(X)+.5)*ba,low:Q,high:Q,rows:[]},u.set(dt,ht)),ht.low=Math.min(ht.low,Q-1),ht.high=Math.max(ht.high,Q+1.16*O),ht.rows.push({x:U,y:X,z:Q+O*.52,radius:Math.hypot(O*.62,C*1.38),scale:(.88+.24*Dn(D+201))*Math.min(1.21,.56+O*.036),batch:et,data:tt})}}return{blocks:Array.from(u.values()),omitted:h}}var ma=[22,50,87,195];function L2(e,t,n){let o=e/(t*(n?.74:1));for(let s=0;s<ma.length;s++){let i=o/ma[s];if(i<=.946)return s;if(i<1.054)return s+(i-.946)/.108}return ma.length}function j2(e,t,n,o,s,i){let a=[],c=0;function u(v,M,R){let P=v*Bs+(v===4?M.batch-M.batch%bo:M.batch);(a[P]??=[]).push(M.data,R),c++}let[h,d,f]=t.eye,p=i&&f<110;for(let v of e.blocks){let{x:M,y:R,low:P,high:E,rows:F}=v;if(s){let D=1.42*s.span+165;if(Math.abs(M-s.centre[0])>D||Math.abs(R-s.centre[1])>D)continue}else if(!Number.isFinite(n(t,M,R,(P+E)*.5,Math.hypot(65,(E-P)*.5))))continue;for(let D of F){if(!s&&!Number.isFinite(n(t,D.x,D.y,D.z,D.radius)))continue;let L=Math.sqrt((h-D.x)**2+(d-D.y)**2+(f-D.z)**2);if(!s&&p&&L>780)continue;let U=L2(L,D.scale,o);if(s)u(Math.max(s.span>490?4:2,Math.round(U)),D,1);else{let X=Math.floor(U),Q=1-(U-X);u(X,D,Q),Q<1&&u(X+1,D,-Q)}}}let m=new Float32Array(c*nn),b=[],x=0;for(let v=0;v<a.length;v++){if(!a[v])continue;let M=a[v];b.push({index:v,first:x,count:M.length/2});for(let R=0;R<M.length;R+=2){let P=x++*nn;m.set(M[R],P),m[P+nn-1]=M[R+1]}}return{ranges:b,packed:m}}var Cc=`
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
}`,Bc=`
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
`,q2=`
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
}`,Ns=class{constructor(t,n,o,s){let{header:i,lens:a,air:c,shadowLight:u}=s;this.gl=t,this.compact=o,this.meshes=new Map,this.stems=new Map;try{this.main=new n(t,i+a+Cc,i+a+c+u+Qo+Bc+q2),this.shadow=new n(t,i+`#define SHADOW
`+a+Cc,i+Bc+"void main(){surfaceColour();}"),this.sprays=Vc(t,o),this.instances=t.createBuffer()}catch(h){throw this.dispose(),h}}mesh(t){if(this.meshes.has(t))return this.meshes.get(t);let n=this.gl,o=t%Bs;this.stems.has(o)||this.stems.set(o,Ln(ga[Math.floor(o/bo)],o%bo));let s=this.stems.get(o),{data:i,indices:a}=Cs(s,Math.floor(t/Bs)),c=n.createVertexArray(),u=n.createBuffer(),h=n.createBuffer();n.bindVertexArray(c),n.bindBuffer(n.ARRAY_BUFFER,u),n.bufferData(n.ARRAY_BUFFER,i,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,h),n.bufferData(n.ELEMENT_ARRAY_BUFFER,a,n.STATIC_DRAW);for(let f=0;f<8;f++)n.enableVertexAttribArray(f);n.vertexAttribPointer(0,3,n.FLOAT,!1,28,0),n.vertexAttribPointer(1,4,n.BYTE,!0,28,12),n.vertexAttribPointer(2,2,n.FLOAT,!1,28,16),n.vertexAttribPointer(3,2,n.UNSIGNED_BYTE,!1,28,24);for(let f=4;f<8;f++)n.vertexAttribDivisor(f,1);let d={vao:c,points:u,elements:h,count:a.length};return this.meshes.set(t,d),d}draw(t,n,o,s,{shadow:i=!1,picking:a=!1,moving:c=!1,selected:u=0,pixel:h}={}){let d=this.gl,f=i?this.shadow:this.main,p=a?o.trees:j2(t,n,s,this.compact,i?o:null,c);if(!i&&!a&&(o.trees=p,p.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!p?.packed.length)return!1;f.use(n,o.centre,o.span),i||(o.street.bind(f),f.sampler("shade",3,o.shadows.depth),d.uniform1i(f.at("picking"),Number(a)),d.uniform1i(f.at("selected"),u),a&&d.uniform2fv(f.at("pickPixel"),h),d.uniform1f(f.at("clockTime"),p.time)),d.activeTexture(d.TEXTURE10),d.bindTexture(d.TEXTURE_2D_ARRAY,this.sprays),d.uniform1i(f.at("sprays"),10),d.bindBuffer(d.ARRAY_BUFFER,this.instances),d.bufferData(d.ARRAY_BUFFER,p.packed,d.STREAM_DRAW);for(let{index:m,first:b,count:x}of p.ranges){let{vao:v,count:M}=this.mesh(m);d.bindVertexArray(v),d.bindBuffer(d.ARRAY_BUFFER,this.instances);for(let R=0;R<3;R++)d.vertexAttribPointer(4+R,4,d.FLOAT,!1,4*nn,b*nn*4+R*16);d.vertexAttribPointer(7,1,d.FLOAT,!1,4*nn,b*nn*4+48),d.drawElementsInstanced(d.TRIANGLES,M,d.UNSIGNED_SHORT,0,x)}return d.bindVertexArray(null),p.ranges[0].index<Bs&&!!p.time}dispose(){let t=this.gl;for(let{vao:n,points:o,elements:s}of this.meshes.values())t.deleteVertexArray(n),t.deleteBuffer(o),t.deleteBuffer(s);this.meshes.clear(),this.stems.clear(),this.main&&t.deleteProgram(this.main.program),this.shadow&&t.deleteProgram(this.shadow.program),this.sprays&&t.deleteTexture(this.sprays),this.instances&&t.deleteBuffer(this.instances)}};function Us(e,t){let n=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0],s=e.length/7;for(let h=0;h<e.length;h+=7)for(let d=0;d<3;d++)n[d]=Math.min(n[d],e[h+d]),o[d]=Math.max(o[d],e[h+d]);let i=o.map((h,d)=>h-n[d]),a=Math.max(...i),c=new Float32Array(e.length+42);c.set(e);for(let h=0;h<e.length;h+=7)for(let d=0;d<3;d++)c[h+d]=(2*c[h+d]-n[d]-o[d])/a;let u=e.length;for(let[h,d]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])c.set([h,d,-i[2]/a-.002,0,0,0,-1],u),u+=7;return{vertices:c,count:s,angle:t}}function Oc(e,t){let[n,,o,s,i]=je.get(e),a=Ln(n,Math.floor(Dn(t)*bo)),{data:c,indices:u}=Cs(a,0),h=new Uint8Array(c.buffer),d=[],f=en(t+4127),p=a.narrow?[.77,.74,.69]:[.362,.299,.238];for(let x of u){if(h[28*x+24]>=2)continue;let v=7*x,M=Math.max(-.025,c[v+2]),R=h[28*x+25]/192;d.push(c[v],c[v+1],M,p[0]*R,p[1]*R,p[2]*R,.02)}let m=a.pine||a.spruce,b=m?6:5;for(let{p:x,sprays:v}of a.shoots)for(let{forward:M,across:R,bend:P,gain:E}of v){let F=(U,X,Q=0)=>{let $=x.map((W,N)=>W+M[N]*U+R[N]*X);return $[2]=Math.max(.05,$[2]+Q-P*U*U),$},D=(U,X)=>d.push(...U,o*X,s*X,i*X,.015),L=E*(.63+.49*x[2]/a.h+.17*Math.hypot(x[0],x[1])/a.r);D(F(0,-.021),.52),D(F(0,.021),.52),D(F(1,0),.81);for(let U=0;U<2*b;U++){let X=.08+U*.74/(2*b),$=(U%2===0?1:-1)*(m?.56:.78)*(.67+.46*f())*Math.sin(.66+2.42*X),W=m?.071:a.droop?.09:.123,N=X+(m?.074:.116),C=(f()-.53)*.23,O=F(X,0),rt=F(N-W,$*.52,C),et=F(N+W,$*.52,C+.062),st=F(N+.126,$,C+.025),ct=L*(.68+.43*f());D(O,ct*.8),D(rt,ct),D(et,ct*.96),D(rt,ct),D(et,ct*.96),D(st,ct*1.24)}}return Us(d,24)}var q={matte:0,iron:1,glass:2,blade:3,wood:4},io=10,ya=([e,t,n],[o,s,i])=>[e-o,t-s,n-i],xa=([e,t,n],[o,s,i])=>[t*i-n*s,n*o-e*i,e*s-t*o],va=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function K(e,t){return[e[0]*t,e[1]*t,e[2]*t]}var xt=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(t,n,o,s,i=q.matte,a=s){let c=va(xa(ya(n,t),ya(o,t)));this.vertices.push(...t,...c,...s,i,...n,...c,...s,i,...o,...c,...a,i)}quad(t,n,o,s,i,a){this.triangle(t,n,o,i,a),this.triangle(t,o,s,i,a)}box(t,n,o,s){let i=a=>[t[0]+((a&1)-.5)*n[0],t[1]+((a>>1&1)-.5)*n[1],t[2]+((a>>2&1)-.5)*n[2]];for(let[a,c,u,h]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(i(a),i(c),i(u),i(h),o,s)}tube(t,n,o,s,i,a=q.matte,c=8){let u=va(ya(n,t)),h=va(xa(Math.abs(u[2])>.94?[0,1,0]:[0,0,1],u)),d=xa(u,h),f=(p,m,b)=>{let x=(b+.5)*2*Math.PI/c,v=m*Math.cos(x),M=m*Math.sin(x);return[p[0]+v*h[0]+M*d[0],p[1]+v*h[1]+M*d[1],p[2]+v*h[2]+M*d[2]]};for(let p=0;p<c;p++){let m=f(t,o,p),b=f(t,o,p+1),x=f(n,s,p+1),v=f(n,s,p);o>0&&this.triangle(m,b,x,i,a),s>0&&this.triangle(m,x,v,i,a)}}turn(t,n,o,s=10){for(let i=1;i<o.length;i++){let[a,c]=o[i-1],[u,h,d,f]=o[i];this.tube([t,n,a],[t,n,u],c,h,d,f,s)}}};function Me([e,t],n){let o=Math.cos(n),s=Math.sin(n);return(i,a)=>[e+i*o-a*s,t+i*s+a*o]}function Ht(e,t,n,o){let s=Me(e,t),i=n/2,a=o/2;return[s(-i,-a),s(i,-a),s(i,a),s(-i,a)]}var ft={stone:[.71,.66,.55],plaster:[.915,.867,.753],chalk:[.97,.944,.865],slate:[.256,.308,.32],tin:[.319,.389,.373],panes:[.216,.268,.286],wood:[.529,.373,.24],iron:[.139,.165,.172]};function ao(e,[t,n,o],s,i,a,c){let u=s/2,h=i/2,d=o+a,f=[t-u,n-h,o],p=[t+u,n-h,o],m=[t+u,n+h,o],b=[t-u,n+h,o],x=Math.max(0,u-h*.81),v=[t-x,n,d],M=[t+x,n,d];e.quad(f,p,M,v,c,q.iron),e.triangle(p,m,M,K(c,.92),q.iron),e.quad(m,b,v,M,c,q.iron),e.triangle(b,f,v,K(c,.92),q.iron),e.box([t,n,o-.07],[s,i,.14],c,q.iron),e.box([t,n,d],[x*2+.09,.096,.073],K(c,1.08),q.iron)}var Os={key:"house-w1185575013",source:[683.515,-327.275],triangles:84};function $c(e){let t=B["T16.11"],n=B["T16.12"],o=Os.source,s=-.59967,i=new xt,{stone:a,chalk:c,plaster:u,tin:h,panes:d,wood:f}=ft;i.box([0,0,-.116],[t,n,1.145],a),i.box([0,0,1.977],[t-.13,n-.13,3.05],K(u,.93)),i.box([0,0,3.47],[t+.08,n+.08,.22],c);for(let p of[-1,1]){for(let m=-2;m<=2;m++){let b=m*2.15,x=p*n/2;if(p===1&&m===0){i.box([b,x,1.29],[1.56,.19,2.38],c),i.box([b,x+.075,1.25],[1.34,.12,2.22],K(f,.69),q.wood),i.box([b,x+.162,.066],[1.63,.406,.229],a);continue}i.box([b,x,1.904],[1.17,.169,1.846],c),i.box([b,x+p*.087,1.898],[.961,.033,1.626],d),i.box([b,x+p*.106,1.898],[.044,.051,1.663],u),i.box([b,x+p*.105,2.149],[1.065,.044,.061],u),i.box([b,x+p*.105,1.022],[1.363,.171,.102],c)}for(let m of[-1,0,1]){let b=p*t/2;i.box([b,m*2.395,1.9],[.16,1.16,1.82],c),i.box([b+p*.08,m*2.395,1.9],[.029,.934,1.592],d),i.box([b+p*.107,m*2.395,1.9],[.035,.059,1.62],u)}}return ao(i,[0,0,3.693],t+.69,n+.69,1.757,h),i.box([1.98,.94,5.235],[.664,.68,1.923],a),i.box([1.98,.94,6.143],[.808,.82,.16],u),{...Os,centre:o,angle:s,floor:Gt(e,o),walls:[Ht(o,s,t+.28,n+.28)],data:i.data}}var rn=[687.88291,-17.25411],sn=Math.atan2(10,21),Gc=Math.cos(sn),Hc=Math.sin(sn),Xc=Me(rn,sn);function V2(e,t){let n=e-rn[0],o=t-rn[1];return[n*Gc+o*Hc,o*Gc-n*Hc]}var jt={start:-15.64,end:B["T26.01"]-15.64,top:B["T07.07"],edge:B["T26.02"]/2,clear:B["T26.04"]/2,opening:B["T26.05"]/2,rise:B["T26.06"],thickness:B["T26.10"],grade:B["T26.09"]/100},Er={u:jt.edge+B["T26.03"]+B["T25.01"]/2,v:13.77,width:B["T25.01"],depth:B["T25.02"],base:jt.top-5.8},C2=jt.top-jt.thickness-B["T26.08"];function B2(e){return C2-(e+jt.edge)*jt.grade}function N2(e){let t=(e+jt.edge)/(jt.edge*2);return B2(e)+B["T26.08"]+t*(B["T26.07"]-B["T26.08"])}function wa(e,t){return Math.abs(t)>jt.opening?-1/0:N2(e)-jt.rise*(1-Math.sqrt(Math.max(0,1-(t/jt.opening)**2)))}function Ma(e,t,n,o,s,i){if(Math.abs(e-rn[0])>29||Math.abs(t-rn[1])>42)return"ground";let[a,c]=V2(e,t),u=Math.abs(a),h=Math.min(c-jt.start,jt.end-c);if(u>=jt.edge+o||h<=-o)return"ground";let d=u+o<=jt.clear;if(h<0)return d?"ground":"wall";if(d&&(i!=="ground"||h<=.56&&Math.abs(n-jt.top)<.16))return"deck";if(i==="deck")return"wall";let f=Math.abs(c)+o,p=wa(Math.max(-jt.edge,a-o),f);return n+s+o*jt.grade+.04<=p?"ground":"wall"}var{stone:$s,chalk:an,plaster:cn,panes:U2,iron:Gs,wood:jn}=ft,qn=[.88,.715,.504],ye=[.847,.774,.629],Ta=[.81,.577,.455],le=[.349,.404,.421],Je=[.237,.419,.377],Et=(e,t,n=0)=>Array.from({length:e},(o,s)=>n+(s-(e-1)*.5)*t),zt=class{mesh;at;constructor(t,n,o=0){this.mesh=t;let s=Math.cos(o),i=Math.sin(o);this.at=(a,c,u)=>[n[0]+a*s+c*i,n[1]+a*i-c*s,u]}panel(t,n,o,s,i,a){let c=s/2,u=i/2,h=this.at;this.mesh.quad(h(t-c,n,o-u),h(t+c,n,o-u),h(t+c,n,o+u),h(t-c,n,o+u),a)}trim(t,n,o,s,i,a){let c=this.at,u=o/2,h=s/2,d=this.mesh;this.panel(t,i,n,o,s,a),d.quad(c(t-u,i,n+h),c(t+u,i,n+h),c(t+u,0,n+h),c(t-u,0,n+h),K(a,1.04)),d.quad(c(t-u,0,n-h),c(t+u,0,n-h),c(t+u,i,n-h),c(t-u,i,n-h),K(a,.74));for(let f of[-1,1]){let p=t+f*u;d.quad(c(p,i,n-h*f),c(p,0,n-h*f),c(p,0,n+h*f),c(p,i,n+h*f),K(a,.9))}}window(t,n,o,s,i="square"){let a=i==="arched",c=i==="plain",u=a?o*.48:0,h=n+s*.5-u,d=n-s*.5,f=s-u,p=K(U2,.92+.055*Math.sin(t*3+n)),m=c?cn:an,b=c?.053:.098,x=this.at;if(c?this.panel(t,b,(h+d)/2,o+.185,f+.214,m):this.trim(t,(h+d)/2,o+.264,f+.22,b,m),this.panel(t,b+.014,(h+d)/2,o,f,p),a){for(let v=0;v<10;v++){let M=v*Math.PI/10,R=M+Math.PI/10,P=(E,F,D)=>x(t+o*F*Math.cos(E),D,h+u*2*F*Math.sin(E));this.mesh.quad(P(M,.48,b+.013),P(M,.619,b+.013),P(R,.619,b+.013),P(R,.48,b+.013),an),this.mesh.triangle(x(t,b+.019,h),P(M,.5,b+.019),P(R,.5,b+.019),p),this.mesh.quad(P(M,.619,b+.013),P(M,.619,0),P(R,.619,0),P(R,.619,b+.013),cn)}this.trim(t,h+u+.09,.226,.255,.188,cn)}s>1.3&&(this.panel(t,b+.034,h-(a?0:f*.31),o,.056,cn),this.panel(t,b+.038,n,.053,s,K(cn,.9))),c||(this.trim(t,d-.118,o+.406,.122,.199,$s),a||this.trim(t,h+.161,o+.421,.124,.168,m))}door(t,n,o,s){this.trim(t,n+s*.5,o+.37,s+.29,.133,an),this.panel(t,.158,n+s*.5,o,s,K(jn,.63));for(let i of[-1,1]){for(let a=0;a<3;a++){let c=n+s*(a+.5)/3;this.panel(t+i*o*.25,.179,c,o*.38,s*.263,jn),this.panel(t+i*o*.25,.191,c,o*.323,s*.224,K(jn,.779))}this.panel(t+i*o*.084,.206,n+1.068,.064,.151,Gs)}}pediment(t,n,o,s,i){let a=this.at,c=this.mesh;this.trim(t,n,o+.289,.223,.326,an),c.triangle(a(t-o/2,.132,n),a(t+o/2,.132,n),a(t,.132,n+s),i);for(let u of[-1,1]){let h=a(t+o*.5*u,.196,n),d=a(t,.196,n+s);c.tube(h,d,.146,.146,an,q.matte,6),c.tube(a(t+o*.5*u,.246,n+.108),a(t,.246,n+s+.108),.055,.055,Gs,q.iron,5)}}},ue=class{m=new xt;walls=[];centre;angle;floor;world;registration;constructor(t,n,o,s=t.source){this.registration=t,this.centre=s,this.angle=o,this.floor=Gt(n,s),this.world=Me(s,o)}finish(){return{...this.registration,centre:this.centre,angle:this.angle,floor:this.floor,walls:this.walls,data:this.m.data}}wall(t,n,o,s){this.walls.push(Ht(this.world(t,n),this.angle,o,s))}body(t,n,o,s,i,a){this.wall(t,n,o+.222,s+.222);let c=this.m;return c.box([t,n,-.235],[o+.143,s+.143,1.65],$s),c.box([t,n,.602],[o+.221,s+.221,.182],K($s,1.14)),c.box([t,n,i*.5+.207],[o,s,i-.563],a),c.box([t,n,i-.294],[o+.235,s+.235,.192],K(an,.92)),c.box([t,n,i-.113],[o+.452,s+.452,.198],an),c.box([t,n,i-.511],[o+.135,s+.135,.074],cn),new zt(c,[t,n-s/2])}ridge(t,n,o,s,i,a,c,u){if(ao(this.m,[t,n,i+.071],o+.764,s+.746,a-.071,c),u)for(let h of Et(u,Math.min(o/u,o*.52),t))this.chimney(h,n+s*.17,i+a)}chimney(t,n,o){this.m.box([t,n,o-.524],[.742,.638,2.489],K($s,.91)),this.m.box([t,n,o+.695],[.871,.758,.154],cn),this.m.box([t,n,o+.827],[.813,.713,.136],Gs,q.iron)}returns(t,n,o,s,i,a){for(let h of[-1,1]){let d=new zt(this.m,[t+h*o/2,n],h*Math.PI/2);for(let f of i)for(let p of Et(a,s/(a+.5)))d.window(p,f,1.044,1.648,"plain")}let c=new zt(this.m,[t,n+s/2],Math.PI),u=Math.floor(o/3.035);for(let h of i)for(let d of Et(u,o/(u+.33)))c.window(d,h,1.107,1.706,"plain")}gate(t,n,o,s,i=!1){let a=this.m,c=(d,f,p)=>i?[t+f,n+d,p]:[t+d,n+f,p],u=(d,f,p)=>i?[f,d,p]:[d,f,p];this.wall(t,n,i?.414:o,i?o:.414);let h=Math.ceil(o/.199);for(let d=0;d<h;d++)a.box(c(o*((d+.5)/h-.5),0,s*.5-.133),u(o/h-.008,.105,s+.27),K(jn,.882+.067*Math.sin(d*1.832)),q.wood);for(let d of[-1,1]){let f=d*(o*.5-.103);a.box(c(f,0,s*.5-.055),u(.215,.273,s+.605),K(jn,.65),q.wood),a.box(c(f,0,s+.197),u(.317,.375,.138),Gs,q.iron),a.box(c(0,d*.081,s*.65),u(o,.066,.136),K(jn,.73),q.wood)}}};var Rr=[436.2,.5],Sr=Math.atan2(Rr[1]-So[1],Rr[0]-So[0])-Math.PI/2,Wc=Math.cos(Sr),Yc=Math.sin(Sr),Pr=Me(So,Sr)(0,B["T28.03"]),Vt=Me(Pr,Sr),ne=Sr;function ka(e,t){let n=e-Pr[0],o=t-Pr[1];return[n*Wc+o*Yc,o*Wc-n*Yc]}var Ws=B["T28.01"],Fr=B["T28.02"]*.5,Vn=ka(...Rr)[1],O2=74,Ys=Vt(0,O2),Kc=B["T28.05"],Aa=B["T28.06"];function Hs(e){let t=Kc*.5+.08;return Array.from({length:14},(n,o)=>{let s=o/13*Math.PI/2;return Vt(e*(t+(Fr-t)*Math.sin(s)),12.5*(1-Math.cos(s)))})}function Xs(e){return Array.from({length:17},(t,n)=>{let o=n/16*Math.PI*.5;return Vt(e*Fr*Math.cos(o),Ws-19*(1-Math.sin(o)))})}var $2=[...Hs(1),...Xs(1),...Xs(-1).toReversed().slice(1),...Hs(-1).toReversed()];var G2=[Pr,Vt(0,-4),Vt(15,-7),[549.7,-91.6]],H2=[-1,1].map(e=>[Vt(e*32,-58),Vt(e*31,-12),Vt(e*32.1,18),Vt(e*32.1,134),Vt(e*32.1,238),Vt(e*31,267)]);var Sa={key:"house-r13085409",source:[432.45053,-108.48147],triangles:1220},Pa=B["T32.01"],e1=B["T32.02"],X2=Vt(-57.205,64.018),Zc=Et(16,(Pa-21.658)/32,(Pa+20.824)/4),W2=Et(6,3.454),Ir=[2.725,6.707,10.664],Y2=12.776,Jc=[.87,.797,.676],{chalk:Ea,iron:K2,stone:Qc,wood:Ra,plaster:t1}=ft,ln=20.872,Ks=-e1*.5-2.014;function Z2(e){let t=e.m,n=K(Ra,.79),o=(s,i,a)=>[s,Ks-i,a];for(let s of W2){let i=K(n,.919+.105*Math.sin(s*2.41));t.box(o(s,2.795,.162),[.362,5.114,.487],n,q.wood),t.tube(o(s,4.987,.234),o(s,.62,12.113),.197,.168,i,q.wood,4),t.tube(o(s,4.718,.198),o(s,.634,7.234),.164,.132,i,q.wood,4),t.box(o(s,.633,6.249),[.223,.247,12.052],i,q.wood);for(let a of[1.052,7.328,11.948])t.box(o(s,.771,a),[.244,.284,.184],K2,q.iron)}for(let s of[4.751,8.678,12.103])t.box(o(0,.655,s),[ln-.737,.376,.213],K(Ra,.7),q.wood),t.box(o(0,.282,s+.118),[ln-.737,.794,.119],K(Ra,.917),q.wood);e.wall(0,Ks-2.416,ln-.72,5.577)}function o1(e,t="work"){let n=new ue(Sa,e,ne+Math.PI*.5+.002,X2),o=Pa,s=e1,i=Y2,a=n.body(0,0,o,s,i,Jc),c=Zc[10];for(let v of[-1,1]){for(let[M,R]of Zc.entries()){let P=v*R;for(let E of Ir)E===Ir[0]&&v>0&&P===c||a.window(P,E,1.241,E===Ir[1]?2.219:1.877,"plain");if(M%4===0){let E=v*(R-1.278);a.trim(E,6.536,.284,11.633,.107,t1),a.trim(E,12.017,.497,.298,.137,Ea)}}a.trim(v*(o/2-.315),6.473,.457,11.841,.18,Ea)}for(let v of[4.606,8.836])a.trim(0,v,o+.151,.183,.171,Ea),a.trim(0,v-.243,o+.044,.071,.104,Qc);a.door(c,.536,1.841,3.243),a.pediment(c,3.99,3.597,.758,ye);for(let v=0;v<4;v++)n.m.box([c,-s*.5-.872+.168*v,.116*v-.215],[3.143-.191*v,1.705-.336*v,.684],Qc);n.wall(c,-s/2-.767,3.186,1.964),n.returns(0,0,o,s,Ir,5),n.ridge(0,0,o,s,i,3.171,Je,6);let u=t==="work"?K(ye,.603):ye,h=n.body(0,-s*.5-1.004,ln,2.02,i+.06,u);for(let v of Et(7,2.768))for(let M of Ir)h.window(v,M,1.291,2.093,t==="work"?"plain":"square");for(let v of[4.586,8.836])h.trim(0,v,ln,.193,.18,K(t1,t==="work"?.74:1));let d=n.m;h.pediment(0,i,ln+.418,3.239,K(Jc,.932));for(let v of[-1,1]){let M=v*(ln/2+.24),R=[M,Ks-.211,i+.053],P=[M,.036,i+.053],E=[0,.036,i+3.316],F=[0,Ks-.211,i+3.316];v>0?d.quad(R,P,E,F,Je,q.iron):d.quad(F,E,P,R,Je,q.iron)}t==="work"&&Z2(n);let f=14.175,p=20.478,m=-o*.5+f*.5+1.236,b=s*.5+p*.5;n.body(m,b,f,p,8.147,K(ye,.967));let x=new zt(d,[m-f*.5,b],-Math.PI/2);for(let v of Et(7,2.773))for(let M of[2.242,5.98])x.window(v,M,1.193,1.919,"plain");return n.ridge(m,b,f,p,8.147,2.613,Je,1),n.finish()}var re=([e,t],[n,o])=>Math.hypot(n-e,o-t);function xe([e,t],[n,o],s){return[e+(n-e)*s,t+(o-t)*s]}function co([e,t],[n,o],s){let i=s/Math.hypot(n-e,o-t);return[(t-o)*i,(n-e)*i]}var qe=([e,t],[n,o])=>[e+n,t+o];function go(e,t,n){return Ht(xe(e,t,.5),Math.atan2(t[1]-e[1],t[0]-e[0]),re(e,t),n)}var _o=class{mesh=new xt;walls=[];centre;level;floor;constructor(t,n,o=0){this.level=n,this.centre=t,this.floor=o}point(t,n){return[t[0]-this.centre[0],t[1]-this.centre[1],n-this.floor]}at(t,n=0){return this.point(t,Gt(this.level,t)+n)}cap(t,n,o){let s=t.map(([h,d,f])=>[h,d,f-n]),[i,a,c,u]=t;this.mesh.quad(i,a,c,u,o);for(let h=0;h<4;h++){let d=(h+1)%4;this.mesh.quad(s[h],s[d],t[d],t[h],K(o,.82))}}rod(t,n,o,s=ft.iron,i=q.iron){this.mesh.tube(t,n,o,o,s,i,4)}post(t,n,o,s=ft.iron){let[i,a,c]=this.at(t);this.mesh.box([i,a,c+n*.5-.045],[o,o,n+.09],s,q.iron)}};function fn(e,t){let n=[e[0]];for(let o=1;o<e.length;o++){let s=e[o-1],i=e[o],a=Math.max(1,Math.round(re(s,i)/t));for(let c=1;c<=a;c++)n.push(xe(s,i,c/a))}return n}function zr(e,t,n,o,s=ft.iron,i=0,a=.11){let c=fn(t,o),u=K(s,.9);for(let[h,d]of c.entries()){if(h===0||h===c.length-1){let p=c[h===0?1:h-1],m=Ht(d,Math.atan2(p[1]-d[1],p[0]-d[0]),a,a);e.cap(m.map(b=>e.at(b,n+.037)),n+.16,s),e.walls.push(m)}else e.post(d,n+.037,a,s);if(!h)continue;let f=c[h-1];for(let p of[.154,n-.031])e.rod(e.at(f,p),e.at(d,p),.044,u);for(let p=1;p<=i;p++){let m=xe(f,d,p/(i+1)),[b,x,v]=e.at(m),M=.018;for(let[R,P]of[[M,0],[0,M]])e.mesh.quad([b-R,x-P,v+.15],[b+R,x+P,v+.15],[b+R,x+P,v+n-.02],[b-R,x-P,v+n-.02],s,q.iron)}}for(let[h,d]of t.entries())h&&e.walls.push(go(t[h-1],d,a))}function hn(e,t,n,o,s,i){let a=(h,d)=>[...xe(t,n,h),o+(s-o)*h+d],c=Math.ceil(re(t,n)/.171);for(let h of[.258,i-.428,i-.234])e.tube(a(0,h),a(1,h),.045,.045,ft.iron,q.iron,4);for(let h=1;h<c;h++){let d=h/c;e.tube(a(d,.185),a(d,i-.073),.026,.026,ft.iron,q.iron,4),e.tube(a(d,i-.088),a(d,i+.035),.056,0,K(ft.iron,1.161),q.iron,4)}let u=.183;e.tube(a(0,.067),a(1,.067),u,u,ft.stone,q.matte,4)}var Fa=[687.5,-85.5],Cn=.5026548504829407,Zt=Me(Fa,Cn),n1=Math.cos(Cn),r1=Math.sin(Cn);function s1(e,t){let n=e-Fa[0],o=t-Fa[1];return[n*n1+o*r1,o*n1-n*r1]}var Js={south:-11.1,landing:3.06,x:-16.37,y:-.25,run:4.07,stairs:17},{stone:J2,plaster:Zs,chalk:Q2,iron:th}=ft;function i1(e,t){let n=new xt,{x:o,y:s,landing:i,run:a,stairs:c}=Js,u=o-a,h=B["T23.06"]/2,d=Gt(e,Zt(u,s))-t,f=i-d,p=h*2,m=B["T23.07"];for(let M=0;M<c;M++){let R=u+(M+.5)*a/c,P=d+f*(M+1)/c;n.box([R,s,P/2],[a/c+.014,p+.73,P],K(J2,1.21-.024*(M%2)));for(let E of[-1,1]){let F=s+E*(h+.235);n.box([R,F,(P+m)/2],[a/c+.012,.47,P+m],Zs)}}for(let M of[-1,1])for(let R of[.068,.936]){let P=u+a*R,E=s+M*(h+.455),F=d+f*R+1.23;n.box([P,E,F/2],[.75,.75,F],Zs),n.box([P,E,F+.081],[.91,.91,.174],Q2)}let b=new zt(n,[-13.286,s],-Math.PI/2);n.box([-13.179,s,4.994],[.218,3.126,4.023],Zs),b.door(0,i,2.483,3.408);for(let M of[-1,1]){let R=M*4.76;n.box([-13.177,s-R,5.723],[.217,1.856,2.989],Zs),b.window(R,5.72,1.332,2.533,"arched");for(let P=-2;P<=2;P++)n.tube(b.at(R+P*.218,.201,4.508),b.at(R+P*.218,.201,6.486),.024,.024,th,q.iron,4)}let x=(M,R,P,E)=>Ht(Zt(M,R),Cn,P,E),v=[x(1.46,-.26,29.45,15.04),x(1.72,-.26,16.56,Js.south*-2-.52),x(-14.864,s,3.328,14.427),x((o+u)/2,s,a+.27,p+1.82)];return{data:n.data,walls:v,includesBase:!0}}var La={key:"tikhon-house",source:[703.77,-105.63],triangles:7188},ve=B["T22.01"],Lo=B["T22.02"],yo=B["T22.05"],a1=B["T22.04"],_a=B["T22.06"],Da=B["T22.08"],oi=Da+B["T22.07"],eh=[-oi,-Da,0,Da,oi],c1=B["T22.09"],Qs=B["T22.03"]-Lo,ni=7.35,oh=Js.south-B["T24.01"],Qe=oh-ve/2;var{plaster:ri,stone:xo,iron:ti,slate:ja,chalk:nh,wood:ei}=ft,Bn=[.743,.405,.304];function rh(e,t){let n=t+.716,o=4.513;e.box([n,0,o],[1.618,6.259,.244],K(xo,1.121)),e.box([n,0,o+.126],[1.68,6.308,.061],ti,q.iron);for(let i of Et(4,1.82))e.tube([t+.035,i,o-1.071],[n+.61,i,o-.084],.103,.091,ti,q.iron,5),e.tube([t+.055,i,o-.155],[n+.711,i,o-.155],.079,.077,ti,q.iron,4);let s=n+.762;hn(e,[s,-3.047],[s,3.047],o,o,1.143);for(let i of[-1,1]){let a=i*3.047;hn(e,[t,a],[s,a],o,o,1.143),e.box([s,a,o+.638],[.11,.107,1.118],ti,q.iron)}}function sh(e){let t=Lo/2,n=new zt(e,[t,0],Math.PI/2);for(let[o,s]of[[0,ve],[0,6.721],[-oi,2.664],[oi,2.664]]){let i=s===ve?.023:.044;for(let a=0;a<9;a++)n.trim(o,_a+.206+a*.378,s,.342,i,K(Bn,1.11))}n.trim(0,4.35,ve+.245,.239,.174,ri),n.trim(0,4.173,ve+.109,.099,.098,xo);for(let o of eh)n.window(o,2.552,1.176,2.032,"arched"),o===0?n.door(o,4.672,1.359,2.775):n.window(o,6.439,1.223,2.102);for(let o of[-1,1]){for(let s of[3.39,ve/2-.38])n.trim(o*s,6.394,.472,3.776,.182,ri),n.trim(o*s,8.061,.638,.236,.245,nh),n.trim(o*s,4.819,.603,.217,.218,xo);e.box([t,o*(ve/2-.375),yo+.341],[.575,.627,1.103],Bn),e.box([t,o*(ve/2-.375),yo+.928],[.707,.714,.147],xo)}hn(e,[t+.176,-ve/2+.451],[t+.176,ve/2-.451],yo,yo,.794),rh(e,t)}function ih(e){let t=e.m,n=-Lo/2;for(let a of[-1,1]){let c=new zt(t,[0,a*ve/2],a>0?Math.PI:0);for(let u of Et(6,2.765,.21))c.window(u,2.447,1.118,1.739,"plain"),c.window(u,6.448,1.164,1.974);c.trim(0,4.337,Lo+.122,.212,.118,ri),c.trim(n+.282,4.358,.462,7.953,.111,K(Bn,1.107)),c.trim(-n-.282,4.358,.462,7.953,.111,K(Bn,1.107))}let o=new zt(t,[n,0],-Math.PI/2);for(let a of[-5.87,-3.28,3.36,5.62])for(let c of[2.474,6.395])o.window(a,c,1.062,1.775,"plain");let s=n-Qs*.5;e.body(s,0,Qs,c1,yo-.52,K(Bn,.948));let i=new zt(t,[n-Qs,0],-Math.PI/2);i.door(0,.239,1.252,2.225),i.window(0,5.371,1.035,1.772),e.ridge(s,0,Qs,c1,yo-.52,.964,ja,0)}var Ia=-16.328,Do=-16.947,za=-36.739;function ah(e,t){let n=e.m,o=Ia-ni,s=f=>Gt(t,Zt(Ia,f))-e.floor,i=f=>[o,f-Qe],a=[-7.704,-10.761,-13.804,Do];for(let[f,p]of a.entries()){let m=s(p);if(n.box([o,p-Qe,m+.952],[.439,.439,2.351],ri),n.box([o,p-Qe,m+2.158],[.527,.527,.203],xo),f){let b=a[f-1];hn(n,i(b),i(p),s(b),m,1.906)}}e.wall(o,(a[0]+Do)/2-Qe,.444,a[0]-Do+.31);let c=Do-za,u=Math.ceil(c/.213),h=B["T24.02"];n.box([o,Do-Qe-c/2,s(Do)+h/2-.138],[.057,c,h+.171],K(ei,.51),q.wood);for(let f=0;f<u;f++){let p=za+c*(f+.5)/u,m=s(p);n.box([o,p-Qe,m+h/2-.117],[.113,c/u-.004,h+.234],K(ei,.852+.045*Math.sin(f*1.72)),q.wood),f%13===0&&n.box([o,p-Qe,m+h/2],[.211,.222,h+.064],K(ei,.72),q.wood)}for(let f of[.298,2.672,h]){let p=m=>[o+(f===h?0:.078),m-Qe,s(m)+f];n.tube(p(za),p(Do),.093,.093,f===h?ja:ei,f===h?q.iron:q.wood,4)}e.wall(o,Do-Qe-c/2,.247,c);let d=ni-Lo/2-Ia;e.gate(o+d/2,ve/2-.252,d,2.294)}var l1=[Zt(-19.33,13.787),Zt(-19.89,6.067),Zt(-22.416,3.519),Zt(-22.337,-4.158),Zt(-18.531,-9.173),Zt(-18.695,-22.455),Zt(-18.521,-35.057)],f1=[Zt(20.185,-42.756),Zt(19.442,-34.117),Zt(19.273,-25.027),Zt(19.25,-14.079),Zt(18.868,-4.712),Zt(18.735,8.805),Zt(19.764,15.731)];function ch(e,t,n){let o=(a,c)=>{let u=n[a],h=a?co(n[a-1],u,-1):co(u,n[1],-1),d=a<n.length-1?co(u,n[a+1],-1):h,f=c/(1+h[0]*d[0]+h[1]*d[1]);return[u[0]+f*(h[0]+d[0]),u[1]+f*(h[1]+d[1])]},s=B["T24.03"]/2,i=n.map((a,c)=>[0,.5,1].map(u=>o(c,s+B["T24.05"]*u)));for(let a=1;a<i.length;a++){let c=Math.ceil(re(n[a-1],n[a])/.53),u=d=>i[a].map((f,p)=>{let m=xe(i[a-1][p],f,d),[b,x]=s1(...m);return[b-ni,x-Qe,Gt(t,m)-e.floor+(p===1?.018:.059)]}),h=u(0);for(let d=1;d<=c;d++){let f=u(d/c),p=K(xo,.51+.032*Math.sin(d*2.35));for(let b of[0,1])e.m.quad(h[b],h[b+1],f[b+1],f[b],p);let m=([b,x,v])=>[b,x,v-.162];e.m.quad(h[0],f[0],m(f[0]),m(h[0]),xo),e.m.quad(f[2],h[2],m(h[2]),m(f[2]),xo),h=f}}}function h1(e){let t=new ue(La,e,Cn,Zt(ni,Qe));t.body(0,0,Lo,ve,yo,Bn),t.m.box([0,0,(_a+.633)/2],[Lo+.184,ve+.184,_a-.633],xo),t.ridge(0,0,Lo,ve,yo,a1-yo-.0365,ja,0);for(let n of[-4.117,3.796])t.chimney(n,.746,a1+.297);sh(t.m),ih(t),ah(t,e);for(let n of[l1,f1])ch(t,e,n);return t.finish()}var{chalk:u1,plaster:d1,stone:p1}=ft,qa={key:"chambers",source:[734.6,-184.6],triangles:13896},_r=B["T19.04"],Nn=_r+B["T19.05"],un=Nn+B["T19.06"];var lh=[...Et(3,2.834,-8.084),...Et(2,2.822),...Et(3,2.834,8.084)];function si(e,t,n,o=!1,s=!1){for(let i of[_r,Nn])e.trim(0,i-.079,t+.216,.234,.155,d1),e.trim(0,i+.105,t+.33,.126,.222,u1);for(let i of n)s&&Math.abs(i)<.1?e.door(i,.186,1.573,2.095):e.window(i,_r*.55,1.07,1.034,"plain"),e.window(i,(Nn+_r)*.5+.027,1.288,2.238,o?"arched":"square"),e.window(i,(un+Nn)*.5-.129,1.211,1.824);for(let i of[-1,1]){let a=[i*(t*.5-.386)];o&&a.push(i*3.376);for(let c of a){for(let u=0;u<5;u++)e.trim(c,.789+u*.367,.681,.329,.123,K(p1,1.176));for(let[u,h]of[[_r,Nn],[Nn,un]])e.trim(c,(u+h)*.5,.53,h-u-.332,.129,d1),e.trim(c,h-.432,.683,.189,.172,u1)}}}function m1(e){let t=new ue(qa,e,.5375614),n=B["T19.01"],o=B["T19.02"],s=t.body(0,0,n,o,un,ye);t.m.box([0,0,-.897],[n+.139,o+.138,1.104],K(p1,.891)),si(s,n,Et(11,3.112),!1,!0),si(new zt(t.m,[n/2,0],Math.PI/2),o,lh,!0),si(new zt(t.m,[-n/2,0],-Math.PI/2),o,Et(7,3.287),!1,!0),t.ridge(0,0,n,o,un,B["T19.07"]-un-.0365,Je,0);for(let d of[-7.512,5.984])t.chimney(d,1.853,B["T19.07"]-.146);let i=2.58,a=16.171,c=3.588,u=new zt(t.m,[0,o*.5],Math.PI);for(let d of[-15.441,-12.075,7.752,10.743,13.754,16.372])u.window(d,1.55,1.102,1.046,"plain"),u.window(d,4.963,1.135,1.902),u.window(d,8.802,1.127,1.728,"plain");let h=o*.5+c*.5;t.body(i,h,a,c,un-.223,K(ye,.96)),si(new zt(t.m,[i,o*.5+c],Math.PI),a,Et(5,2.805),!1,!0);for(let d of[-1,1]){let f=new zt(t.m,[i+d*a*.5,h],d*Math.PI/2);for(let p of[4.813,8.626])f.window(0,p,1.095,1.724)}return t.ridge(i,h,a,c,un-.223,1.473,Je,0),t.finish()}var{chalk:jo,iron:lo,plaster:qo,wood:dn,stone:b1}=ft,Te={karpychev:{key:"house-w75391476",source:[615.0575,-307.3261],triangles:202},razumov:{key:"house-w150378420",source:[607.425,-256.055],triangles:300},tolga:{key:"house-w44900367",source:[556.84387,-208.57095],triangles:219},opposite:{key:"house-w141481175",source:[553.01355,-35.00261],triangles:254},post:{key:"house-w150378418",source:[311.96594,-155.28989],triangles:302},gymnasium:{key:"house-w140954750",source:[335.98712,-101.49194],triangles:268},smoliny:{key:"house-w140954751",source:[296.78543,-124.60674],triangles:204}};function fh(e){let t=B["T31.01"],n=10.67,o=8.118,s=new ue(Te.karpychev,e,ne+.474,Vt(-47.74,-217.11)),i=s.body(0,0,t,n,o,ye),a=t*.2;i.trim(0,4.059,t+.073,.18,.18,jo);for(let c of[a,-t*.5+.327,t*.5-.327])i.trim(c,4.15,.488,6.928,.143,qo);for(let[c,u]of Et(10,t*.0978).entries())i.window(u,2.284,1.116,1.678,"plain"),i.window(u,5.896,1.198,2.084),c<7&&i.trim(u,7.201,1.468,.095,.135,jo);return s.returns(0,0,t,n,[2.284,5.896],4),s.ridge(0,0,t,n,o,2.678,Je,3),s.gate(t/2+1.916,-n/2+.24,3.54,2.315),s.finish()}var hh=[-7.218-B["T31.05"],-7.218,-4.731,-2.36,0,2.36,4.731,7.218,7.218+B["T31.05"]],uh=Et(4,B["T31.06"]*.295);function dh(e,t,n,o){let s=e.m,i=B["T31.06"],a=B["T31.07"],c=n-a;s.box([t,n-a/2,o-.104],[i,a,.209],K(b1,1.07));for(let u of uh){let h=t+u;s.box([h,n-.115,o-.648],[.273,.234,.935],lo,q.iron),s.tube([h,n-.187,o-1.026],[h,c+.181,o-.178],.093,.082,lo,q.iron,6),s.tube([h,n-.183,o-.523],[h,c+.561,o-.167],.046,.043,lo,q.iron,6)}for(let u of[.106,.858,1.016]){s.box([t,c+.05,o+u],[i,.08,.063],lo,q.iron);for(let h of[-1,1])s.box([t+h*(i/2-.046),n-a/2,o+u],[.084,a,.063],lo,q.iron)}for(let u=0;u<=36;u++){let h=t+(u/36-.5)*(i-.084),d=u%6===0?.067:.026;if(s.box([h,c+.05,o+.5],[d,.047,1.015],lo,q.iron),u%2===1)for(let f of[-1,1])s.tube([h,c+.05,o+.218],[h+f*.186,c+.05,o+.485],.022,.021,lo,q.iron,4),s.tube([h+f*.186,c+.05,o+.485],[h,c+.05,o+.736],.021,.022,lo,q.iron,4)}for(let u of[-1,1])for(let h=1;h<=6;h++)s.box([t+u*(i/2-.046),c+a*h/7,o+.5],[.047,.041,1.014],lo,q.iron)}function ph(e){let t=B["T31.02"],n=B["T31.03"],o=14.885,s=B["T31.04"],i=t-n,a=new ue(Te.razumov,e,ne+Math.PI*.5+.147,Vt(-24.251,-171.62)),c=-i*.5,u=-o/2,h=a.body(c,0,n,o,s,qn);a.body(n/2,1.324,i,o-2.648,s-1.132,K(qn,.917)).door(n/2,.095,1.347,2.616),a.ridge(n/2,1.324,i,o-2.648,s-1.132,.961,le,0),h.trim(c,4.737,n+.082,.246,.235,jo),h.trim(c,8.981,n+.208,.162,.213,jo);for(let d of[-n*.5+.26,-6.018,6.018,n*.5-.26]){h.trim(c+d,4.837,.411,7.915,.172,qo);for(let f of[1.029,4.55,5.033,8.764])h.trim(c+d,f,.548,.224,.183,jo)}for(let[d,f]of hh.entries()){let p=c+f;h.window(p,2.719,1.164,1.964,"plain"),h.window(p,6.957,1.324,d===4?3.415:2.516,d>=2&&d<=6?"arched":"square"),d!==4&&h.trim(p,5.293,1.289,.264,.058,K(qn,.949))}return a.returns(c,0,n,o,[2.697,6.962],5),a.ridge(c,0,n,o,s,3.179,le,3),h.pediment(c,s-.118,8.62,1.676,K(qn,.959)),dh(a,c,u,4.91),a.gate(t/2+1.862,u+3.173,3.529,2.27),a.finish()}function g1(e,t,n,o,s,i,a,c,u){let h=e.m,d=t-o/2,f=n-s/2,p=[[d,f]];for(let M=0;M<=c;M++){let R=(M/c-1)*Math.PI*.5;p.push([d+o-a+a*Math.cos(R),f+a+a*Math.sin(R)])}p.push([d+o,f+s],[d,f+s]),e.walls.push(p.map(([M,R])=>e.world(M,R)));for(let M=0;M<p.length;M++){let R=p[M],P=p[(M+1)%p.length],E=(F,D)=>[...F,D];for(let[F,D,L]of[[-.759,.537,b1],[.537,.692,qo],[.692,i-.365,u],[i-.365,i-.209,qo],[i-.209,i,jo]])h.quad(E(R,F),E(P,F),E(P,D),E(R,D),L);h.triangle(E(R,i),E(P,i),[t,n,i],ft.slate,q.iron)}let m=Math.min(2.846,s*.237),b=Math.max(0,o*.5-s*.468),x=[t-b,n,i+m],v=[t+b,n,i+m];for(let M=0;M<p.length;M++){let R=[...p[M],i],P=[...p[(M+1)%p.length],i];M===0?h.quad(R,P,v,x,le,q.iron):M===c+2?h.quad(R,P,x,v,le,q.iron):h.triangle(R,P,M===p.length-1?x:v,le,q.iron)}return new zt(h,[t,f])}function mh(e){let t=B["T31.08"],n=B["T31.09"],o=2.27,s=new ue(Te.tolga,e,ne+Math.PI*.5+.187,Vt(-34.05,-103.58)),i=g1(s,0,0,t+o,n,7.56,o,7,Ta);i.trim(-o/2,3.888,t,.176,.162,qo);for(let u of Et(8,t/8.13,-o/2))i.window(u,2.299,1.091,1.633,"plain"),i.window(u,5.683,1.167,1.905);let a=new zt(s.m,[(t+o)*.5,o*.5],Math.PI*.5);for(let u of Et(2,2.849))for(let h of[2.28,5.68])a.window(u,h,1.22,1.769,"plain");let c=t*.5-2.27;return s.body(c,n*.5+2.768,6.574,5.536,6.715,ye),s.ridge(c,n*.5+2.768,6.574,5.536,6.715,1.584,le,0),s.chimney(-4.68,.7,9.471),s.gate(-(t+o)*.5-2.127,-n*.5+.118,3.88,2.145),s.finish()}function bh(e){let t=B["T31.20"],n=B["T31.21"],o=B["T31.22"],s=new ue(Te.opposite,e,ne-Math.PI/2,Vt(66.08,36.742)),i=s.body(0,0,t,n,o,qo);for(let M of Et(5,2.822))i.window(M,1.391,1.081,.935,"plain"),i.window(M,4.291,1.152,1.893),i.window(M,7.953,1.142,1.762);for(let M of[2.632,6.148])i.trim(0,M,t+.142,.218,.14,jo);for(let M of[-1,1]){let R=new zt(s.m,[M*t*.5,0],M*Math.PI*.5);for(let P of Et(3,2.762))R.window(P,1.378,1.067,.925,"plain"),R.window(P,4.294,1.132,1.852,"plain"),R.window(P,7.965,1.132,1.803,"plain")}s.ridge(0,0,t,n,o,2.737,le,2);let a=B["T31.26"];s.gate(-t*.5+.164,n/2+a*.5,a,2.373,!0);let c=B["T31.23"],u=B["T31.24"],h=B["T31.25"],d=n*.5+a,f=(c-t)*.5,p=d+u*.5,m=-t*.5,b=m+c,x=s.m,v=h*.666;s.wall(f,p,c,u),x.box([f,p,v/2-.117],[c,u,v+.234],K(dn,.63),q.wood);for(let M of Et(7,c/7,f)){x.box([M,d-.04,1.12],[2.471,.104,2.537],K(dn,.426),q.wood);for(let R of Et(12,.192,M))x.box([R,d-.132,1.098],[.184,.084,2.43],K(dn,.795+.126*Math.sin(R*2.9)),q.wood);for(let R of[.378,1.862])x.box([M,d-.213,R],[2.395,.073,.135],K(dn,.71),q.wood);x.box([M,d-.218,1.114],[.049,.077,2.326],lo,q.iron)}for(let[M,R]of[[m,-1],[b,1]]){x.triangle([M,p-R*u/2,v],[M,p+R*u/2,v],[M,p,h],dn,q.wood);for(let P of Et(23,u/23)){let E=h-Math.abs(P)*2*(h-v)/u;x.box([M+R*.021,p+P,E/2-.044],[.062,u/23-.01,E+.115],K(dn,.749+.066*Math.sin(13*P)),q.wood)}}for(let M of[-1,1]){let R=p+M*(u/2+.299),P=m-.245,E=b+.245,F=M<0?P:E,D=M<0?E:P;x.quad([F,R,v-.075],[D,R,v-.075],[D,p,h],[F,p,h],K(le,.81),q.iron),x.box([f,R,v-.102],[c+.49,.122,.151],K(dn,.575),q.wood)}return s.finish()}function gh(e){let t=B["T31.10"],n=22.538,o=7.943,s=new ue(Te.post,e,ne-Math.PI/2-.116,Vt(-192.58,89.48)),i=s.body(0,0,t,n,o,ye);for(let a of Et(5,t/5.45))i.window(a,2.348,1.134,1.817,"plain"),i.window(a,5.876,1.193,1.962);return i.trim(0,4.058,t,.147,.175,qo),s.returns(0,0,t,n,[2.307,5.874],6),s.ridge(0,0,t,n,o,2.171,le,2),s.finish()}var zp=B["T31.14"],yh=B["T31.15"],y1=ne+Math.PI-.091;function xh(e){let t=yh,n=12.035,o=9.237,s=new ue(Te.gymnasium,e,y1,Vt(-131.314,131.895)),i=s.body(0,0,t,n,o,ye);for(let a of Et(13,t/13.149))Math.abs(a)>t*.5-7.531||(i.window(a,1.017,1.165,.651,"plain"),i.window(a,3.546,1.413,2.073),i.window(a,7.118,1.427,2.209));i.trim(0,5.294,t,.174,.167,jo);for(let a of[-1,1]){let c=a<0?7.77:8.03,u=a*(t-c)*.5,h=s.body(u,-n/2-1.144,c,2.304,o+.496,K(qn,.983));for(let d of Et(3,c/3.15,u))h.window(d,3.513,1.387,2.121),h.window(d,7.307,1.373,2.594,"arched");s.ridge(u,-n/2-1.144,c,2.304,o+.496,.792,le,0)}return s.returns(0,0,t,n,[3.546,7.119],4),s.ridge(0,0,t,n,o,2.873,le,3),s.gate(-t/2-1.933,-n/2-.101,3.662,2.187),s.finish()}var vh=.974;function wh(e){let t=B["T31.16"],n=B["T31.17"],o=2.405,s=new ue(Te.smoliny,e,y1,Vt(-191.04,142.54)),i=g1(s,0,0,t,n+o,9.592,o,1,Ta);for(let m of Et(6,(t-o)/6.223,-o/2))i.window(m,2.219,1.139,1.841,"plain"),i.window(m,5.799,1.149,1.977),i.window(m,8.231,1.124,.879,"plain");let a=new zt(s.m,[t*.5,o*.5],Math.PI*.5);for(let m of Et(5,n/5.258))for(let b of[2.219,5.799])a.window(m,b,1.201,1.883,"plain");let c=new zt(s.m,[t/2-o/2,-n/2],Math.PI*.25);c.door(0,.15,1.749,2.788),c.window(0,5.798,1.256,2.118);let u=B["T31.18"],h=B["T31.19"],d=-(t+u)*.5-vh,f=-(n+o-h)*.5,p=s.body(d,f,u,h,7.718,qo);for(let m of Et(7,u/7.42,d))p.window(m,2.276,1.189,1.794,"plain"),p.window(m,5.737,1.232,1.947);return s.ridge(d,f,u,h,7.718,2.149,Je,2),s.finish()}var x1=new Map([[Te.karpychev.key,fh],[Te.razumov.key,ph],[Te.tolga.key,mh],[Te.opposite.key,bh],[Te.post.key,gh],[Te.gymnasium.key,xh],[Te.smoliny.key,wh]]);var Wt=[.204,.246,.226],Dr=[.645,.513,.256],Mh=[.925,.729,.293],v1=[.537,.367,.281],Th=[4.237,4.237+B["T28.04"]];function kh(e,t,n,o){for(let i=0;i<14;i++){let a=(i/14-.5)*Math.PI,c=((i+1)/14-.5)*Math.PI;e.tube([0,0,t+n*Math.sin(a)],[0,0,t+n*Math.sin(c)],i?n*Math.cos(a):0,i===13?0:n*Math.cos(c),o,q.iron,24)}}function M1(e,t,n,o){let s=n/2,i=o?Mh:K(Wt,1.56),a=(u,h,d)=>[t[0]+u*s,t[1]+h*s,t[2]+d*s],c=(u,h,d,f,p=1)=>e.tube(u,h,d*s,f*s,K(i,p),q.iron,7);for(let u of[-1,1]){c(a(u*.09,0,0),a(u*.07,0,.257),.019,.046,.83),c(a(u*.08,0,.3),a(u*.46,-.012,.539),.115,.163,.95);for(let h=0;h<9;h++){let d=h/8,f=1-.48*d*d,p=o?.96-.86*d:.7-.441*d;c(a(u*.37,0,.56-.22*d),a(u*f,0,p),.075,.012,.88+.19*(h%2))}o&&(c(a(u*.042,0,.27),a(u*.136,-.06,.665),.107,.046),c(a(u*.136,-.06,.657),a(u*.221,-.066,.686),.088,.068),c(a(u*.189,-.062,.671),a(u*.315,-.088,.62),.063,.004,.73),c(a(u*.176,-.068,.736),a(u*.176,-.068,.802),.032,.065,1.11),c(a(0,0,.23),a(u*.27,.018,.032),.084,.008,.94))}c(a(0,0,.139),a(0,0,.37),.055,.159,.88),c(a(0,0,.37),a(0,0,.543),.159,.062),o?(c(a(0,0,.759),a(0,0,.857),.047,.098),c(a(0,0,.819),a(0,0,.989),.014,.014),c(a(-.041,0,.94),a(.041,0,.94),.014,.014)):(c(a(0,-.018,.397),a(0,-.133,.65),.095,.055),c(a(0,-.131,.656),a(0,-.239,.668),.094,.068),c(a(0,-.205,.654),a(0,-.444,.586),.062,0,1.12))}function Ah(e){for(let s=0;s<4;s++){let i=4.78-s*.54;e.box([0,0,s*.177-.183],[i,i,.724],s===0?ft.stone:K(v1,1.27-s*.042))}for(let[s,i,a,c]of[[.897,2.77,.385,1.02],[1.146,2.54,.133,.92],[2.28,2.163,2.261,.94],[3.491,2.348,.22,.85],[3.694,2.681,.214,1.1],[3.837,2.445,.121,1.02]])e.box([0,0,s],[i,i,a],K(v1,c));for(let s of[-1,1])e.box([0,s*1.092,2.378],[1.427,.053,1.257],Wt,q.iron),e.box([0,s*1.12,2.378],[1.312,.044,1.141],K(Wt,1.24),q.iron);let[t,n]=Th;e.turn(0,0,[[3.89,.948,Wt],[3.97,.948,Wt],[4.024,.822,Dr],[4.109,.827,Wt],[t,.683,Wt]],28);for(let s of[0,.5])e.tube([0,0,t+(n-t)*s],[0,0,t+(n-t)*(s+.5)],.675-s*.178,.675-(s+.5)*.178,K(Wt,1.08-s*.085),q.iron,32);let o=(t+n)*.5;e.tube([0,0,o-.018],[0,0,o+.018],.599,.599,K(Wt,.7),q.iron,32),e.turn(0,0,[[n,.494,Wt],[n+.103,.58,Wt],[n+.152,.576,Dr],[n+.338,.777,Wt],[n+.429,.79,Wt],[n+.51,.674,Wt],[n+.54,.135,Dr]],28),kh(e,n+1.092,.58,K(Wt,1.35)),M1(e,[0,0,n+1.663],2.239,!0)}function Eh(e){let t=Aa*.5+.09;return[[...Hs(e),Vt(e*Fr,Vn-t)],[Vt(e*Fr,Vn+t),...Xs(e)]]}function Rh(e){let t=B["T29.06"],n=B["T29.07"];for(let o of[-1,1])for(let[s,i]of Eh(o).entries()){let a=0,c=i.map((f,p)=>(p&&(a+=re(i[p-1],f)),a)),u=Math.round(a/n),h=1,d=i[0];for(let f=0;f<=u;f++){let p=a*f/u;for(;h<c.length-1&&c[h]<p;)h++;let m=xe(i[h-1],i[h],(p-c[h-1])/(c[h]-c[h-1]));if(!(s===1&&f===u&&o===-1)){let b=f===0||f===u,x=b?.174:.128;e.post(m,t,x,ft.plaster);let[v,M,R]=e.at(m,t);e.mesh.box([v,M,R],[x+.038,x+.038,.066],ft.stone),b&&e.walls.push(Ht(m,ne,x,x))}if(f>0){for(let b of[.165,t-.174])e.rod(e.at(d,b),e.at(m,b),.038);for(let b=1;b<=5;b++){let x=xe(d,m,b/6),[v,M,R]=e.at(x),P=[v,M,R+.158];e.mesh.tube(P,[v,M,R+t-.165],.026,.022,ft.iron,q.iron,3)}e.walls.push(go(d,m,.123))}d=m}}}function T1(e){let t=Rr,n=Gt(e,t),o=new _o(t,e,n),s=new xt;Ah(s);let i=Math.cos(ne),a=Math.sin(ne),c=(f,p,m)=>[f*i-p*a,p*i+f*a,m],u=s.data;for(let f=0;f<u.length;f+=io)u.set(c(u[f],u[f+1],u[f+2]),f),u.set(c(u[f+3],u[f+4],u[f+5]),f+3);Rh(o);let h=o.mesh.data,d=new Float32Array(u.length+h.length);return d.set(u),d.set(h,u.length),{key:"pillar-1829",source:t,triangles:142,centre:t,angle:0,floor:n,walls:[Ht(t,ne,4.78,4.78),...o.walls],data:d}}var vo=-6.827,w1=()=>[Ys[0]+Math.cos(ne)*vo,Ys[1]+Math.sin(ne)*vo];function k1(e){let t=new xt,n=Ys,o=Gt(e,n),{stone:s,plaster:i,iron:a,wood:c}=ft,u=B["T29.05"]*.5;t.turn(0,0,[[-.27,u,s],[.197,u,s],[.257,u+.009,i],[.278,u-.157,s],[.081,u-.186,s],[.079,.001,s]],28),t.turn(0,0,[[.067,.431,Wt],[.228,.438,Wt],[.269,.278,Dr],[.81,.151,Wt],[.962,.481,Wt],[1.064,.545,Wt],[1.113,.404,Wt],[1.193,.216,Dr],[1.216,0,Wt]],20),M1(t,[0,0,1.203],B["T29.04"],!1);let h=B["T29.02"],d=Gt(e,w1())-o,f=d+B["T29.03"],p=d+B["T29.01"];for(let b of[-.375,.375]){let x=h*b;for(let v of[-.205,.203])t.tube([vo+v*1.2,x,d-.112],[vo+v,x,f],.043,.038,a,q.iron);t.box([vo,x,f-.074],[.592,.06,.073],a),t.tube([vo-.213,x,f-.104],[vo-.315,x,p],.032,.029,a,q.iron)}for(let b=0;b<5;b++)t.box([vo-.228+b*.114,0,f-.024],[.104,h,.048],K(c,1-.062*(b%2)),q.wood);for(let b=0;b<2;b++)t.box([vo-.244-b*.042,0,p-.168+b*.115],[.042,h,.106],c,q.wood);let m=Array.from({length:24},(b,x)=>[n[0]+u*Math.cos(x*Math.PI/12),n[1]+u*Math.sin(x*Math.PI/12)]);return{key:"garden-basin",source:[463,-37],triangles:904,centre:n,floor:o,angle:ne,walls:[m,Ht(w1(),ne,.647,h)],data:t.data}}var Bo=[620,-370,176,160],[Lr,pn,A1,Va]=Bo,ee=2.5,Ph=Math.SQRT1_2/ee,de=A1*ee,ke=Va*ee,Vo=de*ke,Ca=e=>Math.min(1,Math.max(0,e)),Un=e=>{let t=Ca(e);return t*t*(3-2*t)},ii=e=>Math.round(255*Ca(e));function mn(e,t){let n=Math.floor((e-Lr)*ee),o=Math.floor((t-pn)*ee);return n<0||o<0||n>=de||o>=ke?-1:n+o*de}function pe(e,t,n,o=!1){let s=1/0,i=!1,a=e[o?e.length-1:0],c=a[0],u=a[1];for(let h=o?0:1;h<e.length;h++){let d=e[h][0],f=e[h][1],p=d-c,m=f-u,b=Ca(((t-c)*p+(n-u)*m)/(p*p+m*m||1)),x=t-c-p*b,v=n-u-m*b;s=Math.min(s,x*x+v*v),o&&u>n!=f>n&&t<c+(n-u)*p/m&&(i=!i),c=d,u=f}return Math.sqrt(s)*(o&&!i?-1:1)}function ai(e,t,n){let o=A1,s=0,i=Va,a=0;for(let[f,p]of e)o=Math.min(o,f-Lr-t),s=Math.max(s,f-Lr+t),i=Math.min(i,p-pn-t),a=Math.max(a,p-pn+t);let c=Math.max(0,Math.floor(o*ee)),u=Math.min(de,Math.ceil(s*ee)),h=Math.max(0,Math.floor(i*ee)),d=Math.min(ke,Math.ceil(a*ee));for(let f=h;f<d;f++)for(let p=c;p<u;p++)n(p+f*de,Lr+(p+.5)/ee,pn+(f+.5)/ee)}function Sh(e){let t=new Float32Array(Vo).fill(10),n=[];for(let o of e){if(o.length<3)continue;let s=Va,i=0;for(let[,a]of o)s=Math.min(s,a-pn),i=Math.max(i,a-pn);for(let a=Math.max(0,Math.floor(s*ee));a<Math.min(ke,Math.ceil(i*ee));a++){n.length=0;let c=pn+(a+.5)/ee,[u,h]=o[o.length-1];for(let[d,f]of o)h>c!=f>c&&n.push((u+(d-u)*(c-h)/(f-h)-Lr)*ee),u=d,h=f;n.sort((d,f)=>d-f);for(let d=1;d<n.length;d+=2){let f=Math.max(0,Math.floor(n[d-1])),p=Math.min(de,Math.ceil(n[d]));p>f&&t.fill(0,a*de+f,a*de+p)}}}for(let o of[1,-1]){let s=o*de;for(let i=1;i<ke;i++){let a=o===1?i*de:Vo-1-i*de;for(let c=0;c<de;c++){let u=a+c*o,h=Math.min(t[u],t[u-s]+1/ee);c>0&&(h=Math.min(h,t[u-o]+1/ee,t[u-s-o]+Math.SQRT2/ee)),c+1<de&&(h=Math.min(h,t[u-s+o]+Math.SQRT2/ee)),t[u]=h}}}return t}var Co=1,Fh=2;function E1(e,t){let n=new Uint8Array(Vo*4),o=new Uint8Array(Vo),s=new Uint8Array(Vo),i=new Float32Array(Vo),a=Sh(e.walls);ai(Mr.points,0,(f,p,m)=>{let b=pe(Mr.points,p,m,!0);if(b<=0||(e.level(p,m)??0)<.35)return;let x=4*f;i[f]=.46*Math.sin(p*1.03-m*.69)+.32*Math.sin(m*1.7+p*.72)+.22*Math.cos(p*3.1+m*2.7),n[x+1]=ii(.28+.047*i[f]),n[x+2]=255,n[x+3]=Math.round(128*Un(b/8))});function c(f,p,m){n[f]=Math.round(n[f]+(p-n[f])*m)}function u(f){let{points:p,cover:m}=f;ai(p,0,(b,x,v)=>{let M=b*4;if(!n[M+3])return;let R=pe(p,x,v,!0),P=Un((R+1.23*i[b])/(m==="bank"?6:3));m==="court"?c(M+1,110,P):c(M,ii((m==="bank"?.94:m==="worn"?.58:.8)+.15*i[b]),P)})}function h({points:f,width:p},m){let b=p*.5;ai(f,b+1.7,(x,v,M)=>{let R=x*4;if(!n[R+3])return;let P=pe(f,v,M),E=b-P,F=Un(.49+E*.71+.345*i[x]);if(m==="verge"){c(R,204,F);return}E>=-Ph&&(s[x]=Co),c(R,0,Math.max(F,Un(.68+E*1.6)));let D=(m==="sand"?228:m==="foot"?189:158)+i[x]*13;c(R+1,D,F),m==="cart"&&(n[R+2]=ii(P/2.5))})}for(let f of[...aa].sort((p,m)=>p.priority-m.priority)){if(f===Mr)continue;let{cover:p}=f;p==="cart"||p==="foot"||p==="sand"?h(f,p):u(f)}for(let f of e.verge)h(f,"verge");for(let f of e.ways)h(f,"sand");function d([f,p,m],b){let x=b?3.5+m:1.05+m;ai([[f,p]],x,(v,M,R)=>{let P=Math.hypot(f-M,p-R)-m,E=v*4;if(!(P>x||!n[E+3])){if(b){let F=Un(1-P/3.5);o[v]=Math.max(o[v],ii(F)),n[E]=Math.round(n[E]*(1-F*.68)),n[E+1]=Math.round(n[E+1]*(1-F*.67)),P<.62&&(s[v]|=Fh)}else P<.28&&(s[v]|=Co);a[v]=Math.min(a[v],Math.max(0,P)*(b?.83:1.86))}})}for(let f=0;f<Vo;f++)a[f]<.51&&(s[f]=Co);for(let f of e.stems)d(f,!0);for(let f of t)d(f,!1);for(let f=0;f<Vo;f++){let p=f*4;if(!n[p+3]){s[f]=Co;continue}let m=a[f];m<2.1&&(n[p]=Math.round(n[p]*Un(m/.93)),n[p+3]===128&&(n[p+3]+=Math.round(127*Math.exp(-m*1.97))))}return{data:n,shelter:o,blocked:s}}var bn={"Z12-V1":[[808.819,736.663],[996.718,509.583],[1120.911,348.581],[1238.255,177.422],[1333.353,-4.247],[1410.942,-118.776],[1495.753,-360.679],[1536.56,-500.965],[1560.211,-601.997],[1579.015,-741.385],[1630.514,-868.969],[1671.592,-1007.67],[1756.429,-1259.396]],"Z12-I2":[[1407.949,-535.496],[1420.073,-544.34],[1444.212,-622.555],[1470.866,-715.974],[1505.585,-842.014],[1525.636,-934.182],[1506.42,-946.903],[1469.558,-943.189],[1435.839,-881.158],[1418.006,-795.957],[1411.921,-681.891]],"Z04-20":[[477.497,-604.579],[522.941,-528.1],[598.777,-503.202],[644.488,-524.958],[682.943,-609.16],[715.008,-770.698],[784.126,-904.895],[639.604,-852.953],[543.53,-716.918]],"Z03-B1":[[701.534,-18.811],[714.675,-46.924],[736.854,-102.522],[754.206,-141.159],[771.98,-180.585],[791.215,-228.029],[803.055,-264.281],[812.329,-306.303],[823.139,-354.724],[838.497,-418.705]],"Z03-B2":[[728.893,16.338],[755.547,-34.417],[773.726,-79.887],[793.787,-134.164],[815.292,-179.689],[831.048,-230.317],[846.576,-285.804],[860.855,-333.668],[880.872,-401.08]],"Z04-B1":[[367.985,-288.071],[431.605,-287.292],[462.279,-298.874],[496.499,-308.279],[526.261,-317.274],[552.276,-325.424],[578.291,-333.574],[618.207,-353.639],[682.179,-396.689],[733.465,-423.932],[817.732,-428.307]],"Z04-K1":[[-199.708,-558.027],[-100.084,-583.457],[-25.145,-633.664],[57.668,-747.548],[116.422,-812.688],[167.952,-850.275],[290.066,-853.786],[358.269,-853.624],[411.479,-801.526],[424.012,-758.082],[428.263,-703.25],[446.805,-644.581],[451.083,-599.572],[469.109,-553.897],[500.614,-509.14],[539.344,-491.935],[609.739,-488.915],[647.736,-505.937],[680.049,-556.246],[700.291,-617.357],[708.653,-658.216],[724.754,-713.634],[734.522,-766.215],[766.076,-840.926],[804.722,-894.072],[878.876,-958.858],[961.502,-1003.976],[1073.357,-1077.545],[1122.747,-1137.637],[1176.545,-1301.658]],"Z01-V1":[[438.57,564.658],[538.674,362.403],[633.42,208.62],[729.52,62.762],[793.254,-13.14],[837.474,-93.525],[861.99,-209.449],[901.04,-310.127],[934.596,-413.037],[952.726,-506.477],[966.04,-548.275],[974.401,-589.134],[973.776,-662.654],[972.014,-722.868],[994.528,-810.593],[998.044,-889.808],[990.384,-904.72],[960.965,-907.325]],"Z01-K1":[[960.965,-907.325],[906.999,-884.004],[873.386,-861.268],[835.064,-826.184],[797.23,-768.283],[783.051,-711.594],[781.834,-668.816],[763.785,-604.847],[746.548,-536.123],[710.635,-476.95],[669.85,-446.308],[602.975,-428.722],[559.51,-423.755],[505.083,-433.075],[440.857,-479.811],[400.663,-565.468],[396.682,-618.715],[365.12,-743.646],[345.145,-780.77],[284.656,-785.667],[203.57,-801.389],[159.808,-788.183],[107.684,-734.119],[73.098,-657.197],[20.921,-583.486],[-31.177,-539.245],[-97.781,-520.074],[-189.691,-499.378]],"Z02-L1":[[821.679,-346.706]],"Z03-O1":[[701.601,-19.818],[707.222,-32.098]],"Z02-S2":[[851.133,-298.737],[861.555,-335.859],[869.47,-382.387]],"Z04-R2":[[459.317,-295.974],[466.745,-296.657],[491.916,-303.227],[525.637,-313.463],[550.808,-320.033],[576.535,-329.408],[600.634,-339.258],[615.346,-341.237],[656.555,-355.79],[683.464,-371.781]],"Z05-O1":[[685.218,-397.97],[737.213,-424.778],[819.707,-430.24],[834.808,-421.494],[821.814,-348.721]],"Z05-A1":[[737.289,-423.158],[756.14,-393.233],[773.867,-382.351],[776.409,-362.438],[792.271,-337.494],[810.421,-305.377]],"Z05-A2":[[774.221,-382.133],[826.612,-417.611]],"Z06-R2":[[737.329,-324.555],[746.936,-308.171],[755.277,-289.417],[766.783,-276.586],[798.015,-268.948]],"Z06-R3":[[637.955,-287.507],[630.112,-305.431],[622.548,-324.756],[615.642,-337.385]],"Z10-06":[[511.294,-87.331],[531.429,-109.149],[543.607,-137.64],[567.044,-160.084]],"Z10-07":[[520.09,-85.726],[546.451,-71.086],[580.957,-118.538],[549.345,-124]],"Z10-P1":[[488.776,-99.427],[553.84,-57.759],[586.695,-104.898],[623.175,-170.724],[549.235,-184.527],[512.697,-198.874],[473.456,-129.251],[515.217,-114.258]],"Z10-R3":[[308.319,121.333],[373.73,35.294],[410.725,-17.538],[475.027,-100.094],[522.766,-159.872]],"Z10-R4":[[377.741,178.539],[434.871,103.889],[492.272,30.824],[550.512,-47.31],[574.788,-74.821]]};var R1={R01:[[504.4,-77.8],[530,-112],[551,-143],[587,-181],[614,-219],[635,-250],[639,-270],[641,-285]],R02:[[701,-318],[713,-327],[719,-329],[726,-328],[731,-326],[736,-327]],R03:[[433,-275],[460,-291],[491.9,-303.2],[525.6,-313.5],[550.8,-320],[576.5,-329.4],[600.6,-339.3],[615.3,-341.2],[657,-356],[684,-372],[709,-388],[747,-411],[814,-419]],R04:[[814,-419],[812,-370],[807,-333],[798,-275],[786,-230],[771,-191],[747,-136],[729,-96],[707,-44],[693,-28]],R05:[[693,-28],[683,-7],[673,14],[668,22]],R06:[[549.7,-91.6],[575.4,-63.8],[600.3,-45.3],[627.5,-38],[647.6,-34.1],[663.3,-29.2],[687.6,-17.4],[703.5,-9.2],[717.9,-7.2],[732.6,-9.2],[755,-9],[778,-9]],R07:[[641,-285],[643,-301],[659,-307],[683,-311],[701,-318]],R08:[[504.4,-77.8],[521,-92],[549.7,-91.6]]};var P1=e=>e.map(([t,n])=>[t,n]),gn=e=>P1(bn[e]),jr=[816.07,-323.04],_h=[869.8,-402.6],qr=[[jr,[818.075,-322.592],[818.944,-322.899],[819.488,-323.69],[823.82,-338.14]],[[864.13,-389.6],_h]],ci=e=>P1(R1[e]),S1=ci("R04"),F1=ci("R06"),Dh=ci("R03"),I1=[575.548,-325.662],Kp=ci("R01");function z1(e,t){return t<-300&&t>-432&&e>680&&pe(Dh,e,t)<1.9||e>671&&e<907&&t<-24&&t>-442&&(pe(S1,e,t)<B["T08.03"]/2+.53||e>795&&t<-301&&qr.some(n=>pe(n,e,t)<(B["T09.03"]+B["T09.05"])/2))?!0:e>545&&e<813&&t<11&&t>-107&&pe(F1,e,t)<(e<721?4.7:1.75)}var fi=gn("Z03-B1"),Ba=.14,Lh=B["T08.04"],[Vr,Cr]=fi.slice(7,9),li=(Lh+Ba)*.5/re(Vr,Cr),_1=[qe(jr,[(Vr[0]-Cr[0])*li,(Vr[1]-Cr[1])*li]),qe(jr,[(Cr[0]-Vr[0])*li,(Cr[1]-Vr[1])*li])],jh=gn("Z03-O1"),hi=jh.map(e=>qe(e,[5.33,-11.65]));function qh(e){let[t,n]=hi,o=B["T08.01"],s=B["T08.02"],a=re(t,n)/6-s,c=fn(hi,s+a),u=K(ft.plaster,.94);for(let[h,d]of c.entries()){if(h%3===0){let[m,b,x]=e.at(d);e.mesh.box([m,b,x+.414],[a*2.7,a*2.95,o+.153],u),e.mesh.box([m,b,x+o+.033],[.422,.422,.116],ft.stone),e.mesh.box([m,b,x+o+.115],[.329,.329,.054],u)}else e.post(d,o+.016,a);if(!h)continue;let f=c[h-1],p=.124;for(let m of[p,o-.053])e.rod(e.at(f,m),e.at(d,m),.052);for(let m=0;m<5;m++){let b=xe(f,d,(m+.5)/5),x=v=>{let M=v*Math.PI/6,R=.192*Math.cos(M)/re(f,d);return e.at(qe(b,[R*(d[0]-f[0]),R*(d[1]-f[1])]),o*.523+.212*Math.sin(M))};for(let v=0;v<12;v++)e.rod(x(v),x(v+1),.023);e.rod(e.at(b,p),e.at(b,o*.523-.21),.029),e.rod(e.at(b,o*.523+.21),e.at(b,o-.051),.029)}}e.walls.push(go(t,n,.282))}function Vh(e,t){let n=B["T05.01"],o=[.689,.579,.443],s=fn(t,.544),i=s.map((a,c)=>{let u=s[Math.max(0,c-1)],h=s[Math.min(s.length-1,c+1)],d=c?co(u,a,1):co(a,h,1),f=c===s.length-1?d:co(a,h,1),[p,m]=qe(d,f),b=n*.5/(p*d[0]+m*d[1]);return[qe(a,[-p*b,-m*b]),qe(a,[p*b,m*b])]});for(let a=1;a<s.length;a++){let[c,u]=i[a-1],[h,d]=i[a],f=a%6===0||t.length>2&&a<6?.021:.063;e.cap([e.at(c,.022),e.at(h,f),e.at(d,f),e.at(u,.022)],.134,K(o,1+.046*Math.sin(a*19))),f>.05&&e.rod(e.at(h,.058),e.at(d,.058),.033,K(ft.wood,1.05),q.wood);for(let[p,m]of[[c,h],[u,d]])e.rod(e.at(p,.063),e.at(m,.063),.076,ft.plaster,q.wood)}}function Ch(e){let t=gn("Z02-S2"),n=qr[1].at(-1),o=[[[789,-109],[799,-141]],[[834,-231],[842,-264]],...t.slice(1).map((i,a)=>[t[a],i]),[[875,-387],[873,-399]]];for(let i of o){let a=fn(i,1.37);for(let[c,u]of a.entries()){if(c%11>=7||re(u,n)<2.9)continue;let h=qe(u,[2+Math.sin(c*7)*.78,Math.cos(c*3)*.65]),d=e.at(h,-.184),f=[d[0]+Math.cos(c)*.092,d[1]-.12,d[2]+.281+Math.sin(c*11)*.065],p=K(ft.stone,.68+.23*Math.cos(c*7));e.mesh.tube(d,f,.87,.41,p,q.matte,6),e.mesh.tube(f,[f[0]+.12,f[1]-.09,f[2]+.087],.41,0,p,q.matte,6)}}let s=B["T09.04"];for(let[i,a]of[[778,-148],[804,-215],[818,-267],[844,-297],[851,-314],[872,-373],[856,-363],[863,-415]].entries())for(let c=-4;c<=4;c++){let u=qe(a,[Math.cos(i*11+c)*.654,c*.61]),h=e.at(u,-.094),d=[h[0]-.064,h[1]+.137,h[2]+s*(.84+.25*Math.cos(i*8+c))],f=[.275+.052*Math.sin(i+c),.364+.068*Math.cos(c),.143];e.mesh.tube(h,d,.51,.339,f,q.matte,5),e.mesh.tube(d,[d[0]+.17,d[1],d[2]+.18],.339,0,K(f,1.19),q.matte,5)}}function D1(e){let t=[790,-235],n=new _o(t,e);qh(n);let o=B["T08.01"],s=xe(hi[1],fi[1],.12);for(let a of[.154,o-.031])n.rod(n.at(hi[1],a),n.at(s,a),.047);zr(n,[s,...fi.slice(1,8),_1[0]],o,2.38,ft.iron,8,Ba),zr(n,[_1[1],...fi.slice(8)],o,2.38,ft.iron,8,Ba);for(let a of qr)Vh(n,a);let i=Ht(qr[1].at(-1),0,B["T05.05"],B["T05.05"]);return n.cap(i.map(a=>n.at(a,.031)),.106,[.644,.563,.431]),Ch(n),{key:"volga-rail",source:t,triangles:60364,angle:0,centre:t,floor:0,walls:n.walls,data:n.mesh.data}}var Ve=[.725,.646,.516],On=[.647,.565,.454],Se=[.847,.783,.672],L1=[.673,.417,.294],j1=[.275,.326,.298];function Bh(e){let{edge:t,top:n,opening:o}=jt,s=36;function i(c,u,h=0,d=0){let f=Math.PI*(u/s-.5),p=Math.sin(f)*o;return[c*(t+d),p+h*Math.sin(f),wa(c*t,p)-n+h*Math.cos(f)]}let a=c=>[c[0],c[1],-.36];for(let c=1;c<=s;c++){let u=K(Ve,.876+.09*Math.sin(c*37));e.quad(i(1,c-1),i(-1,c-1),i(-1,c),i(1,c),u);for(let h of[-1,1]){let d=i(h,c-1),f=i(h,c);e.quad(d,f,a(f),a(d),On);let p=i(h,c-1,0,.126),m=i(h,c,0,.126),b=i(h,c-1,.57,.126),x=i(h,c,.57,.126);e.quad(p,m,x,b,K(Se,.92+.076*Math.sin(c*3.47))),e.quad(d,f,m,p,Ve),e.quad(b,x,i(h,c,.57),i(h,c-1,.57),On)}}}function Nh(e,t){let{edge:n,clear:o,start:s,end:i}=jt,a=n-o,c=t*(n+o)*.5,u=i-s,h=(s+i)/2;e.box([c,h,.096],[a*.939,u,.204],Ve);for(let d of[.323,.931,1.05])e.box([c,h,d],[.086,u,.072],ft.iron,q.iron);for(let d=0;d<=16;d++){let f=s+.29+(u-.58)*d/16;if(d%4===0?(e.box([c,f,.552],[a*.89,.48,1.113],Se),e.box([c,f,1.13],[a,.569,.105],Ve),e.box([c,f,1.204],[a*.8,.486,.072],Se)):e.box([c,f,.656],[.121,.121,.986],ft.iron,q.iron),d!==16)for(let p=1;p<=10;p++){let m=f+p*(u-.58)/176;e.box([c,m,.619],[.039,.039,.693],ft.iron,q.iron)}}}function q1(){let e=new xt,{edge:t,start:n,end:o,opening:s}=jt;e.box([0,(n+o)/2,-.216],[2*t,o-n,.44],Ve),e.box([0,(n+o)/2,-.497],[2*t+.332,o-n,.176],Se);for(let i of[-1,1]){let a=i>0?o:n,c=Math.abs(a)-s,u=(a+i*s)/2;e.box([0,u,-6.2],[2*t,c,11.413],On);for(let h of[-1,1]){let d=h*(t+.084);e.box([d,u,-1.03],[.265,c,.39],Ve),e.box([d,u,-.745],[.36,c,.213],Se);for(let f=0;f<20;f++){let p=-1.426-f*.449;e.box([h*(t+.016),u,p],[.14,c-.025,.435],K(Ve,.94+.051*Math.sin(f*23+i)))}e.box([d,i*(s+.276),-8.67],[.29,.552,4.09],Se),e.box([d,i*(s+.483),-6.64],[.46,.96,.287],Ve)}Nh(e,i)}return Bh(e),{key:"volga-stone",source:[663.8,19.1],triangles:2512,centre:rn,angle:sn,floor:jt.top,walls:[],data:e.data}}function Uh(e,t,n){let o=B["T25.05"];for(let s of[-1,1]){e.box([t+s*.437,0,n+o*.404],[.095,.978,o*.81],ft.chalk,q.wood);for(let i=0;i<5;i++){let a=n+.157+i*.326;e.tube([t+s*.49,-.466,a+.107],[t+s*.49,.466,a-.11],.069,.069,ft.iron,q.wood,5)}e.triangle([t-.497,s*.49,n+o*.804],[t+.497,s*.49,n+o*.804],[t,s*.49,n+o-.042],ft.chalk,q.wood),e.quad([t,-.584,n+o],[t,.584,n+o],[t+s*.595,.584,n+o*.799],[t+s*.595,-.584,n+o*.799],j1,q.iron)}e.box([t,.466,n+o*.405],[.911,.07,o*.805],ft.wood,q.wood),e.box([t,.418,n+.733],[.671,.05,1.388],K(ft.wood,.32),q.wood)}function Oh(e,t){let n=B["T26.03"],o=B["T25.06"],s=jt.top-Er.base,i=-t-n/2;e.box([i,0,s-.179],[n+.061,o,.356],K(ft.wood,.82),q.wood);for(let a of[-1,1]){e.box([i,a*o*.478,s+.795],[n,.069,.11],ft.iron,q.iron),e.tube([-t,-a*o*.358,s-3.61],[-t-n*.79,-a*o*.358,s-.19],.127,.127,ft.wood,q.wood);for(let c=0;c<7;c++)e.box([-t-c*n/6,a*o*.478,s+.39],[.071,.071,.891],ft.iron,q.iron)}Uh(e,i-.725,s)}function $h(e,t,n){let s=jt.top-Er.base+2.69;e.box([t,0,s-1.355],[.22,2*1.77,2.77],L1);for(let i=1;i<=20;i++){let a=(c,u,h)=>[h,Math.cos(c*Math.PI/20)*u,s+Math.sin(c*Math.PI/20)*u];e.triangle([t+.121,0,s],a(i,1.77,t+.121),a(i-1,1.77,t+.121),L1),e.quad(a(i-1,1.77,t+.21),a(i,1.77,t+.21),a(i,1.77+.383,t+.21),a(i-1,1.77+.383,t+.21),K(Se,i%2?.92:1))}for(let i of[-1,1])e.box([t,i*(1.77+.196),s-1.406],[.419,.387,2.842],Se);for(let i=1;i<23;i++){let a=i*.186-2.706,c=a<=0?1.77:Math.sqrt(Math.max(0,1.77*1.77-a*a));c>0&&e.box([t+.136,0,s+a],[.033,c*2,.011],On)}e.box([-t,0,s-1.27],[.319,1.639,2.656],K(ft.wood,.58),q.wood);for(let i of[s-.37,s-2.13])e.box([-t-.177,0,i],[.09,1.64,.073],ft.iron,q.iron);for(let i of[-1,1])e.box([-t-.08,i*.899,s-1.27],[.31,.182,2.793],Ve);e.box([-t,0,s+.147],[.531,2.239,.21],Se);for(let i of[-1,1])for(let a of[-.57,0,.57])e.box([a*t,i*n,2.76],[.71,.196,1.014],On),e.box([a*t,i*(n+.107),2.556],[.353,.04,.647],ft.iron)}function V1(){let{width:e,depth:t,u:n,v:o}=Er,s=Xc(n,o),i=new xt,c=(Math.min(e,t)+.84)*.5*Math.tan(B["T25.03"]*Math.PI/180),u=B["T25.04"]-c,h=e*.5,d=t*.5;i.box([0,0,(u-1.55)/2],[e,t,u+1.55],K(Se,.938)),i.box([0,0,-.094],[e+.491,t+.491,2.29],Ve);for(let[f,p,m]of[[1.168,.171,.419],[5.42,.211,.292],[10.509,.238,.282],[u-.52,.425,.416],[u-.178,.289,.714]])i.box([0,0,f],[e+m,t+m,p],f>4?Se:Ve);for(let f of[-1,1]){for(let p of[-1,1]){i.box([f*(h-.461),p*(d-.461),u*.48],[1.227,1.227,u*.96],Ve);for(let m of[1.328,5.48,10.5,u-.691])i.box([f*(h-.461),p*(d-.461),m],[1.391,1.391,.304],Se)}for(let p of[7.705,12.676])for(let m of[-1,0,1]){let b=p>11?1.179:1.689;for(let x of[0,1]){if(!x&&m===0&&p<10)continue;let v=f*(x?d:h),M=(R,P,E,F,D)=>{let L=x?[m*4.06,v+f*R,p+F]:[v+f*R,m*4.06,p+F];i.box(L,x?[E,P,b]:[P,E,b],D)};M(.016,.16,1.19,0,On),M(.102,.039,.897,0,K(ft.panes,.716));for(let R of[-.272,0,.272])i.box(x?[m*4.06+R,v+f*.142,p]:[v+f*.142,m*4.06+R,p],[.045,.045,b+.023],ft.iron,q.iron);i.box(x?[m*4.06,v,p-b*.5]:[v,m*4.06,p-b*.5],x?[1.38,.331,.15]:[.331,1.38,.15],Se)}}}return $h(i,h,d),Oh(i,h),ao(i,[0,0,u],e+.84,t+.84,c,j1),{key:"volga",source:[698,2.8],triangles:2716,centre:s,angle:sn,floor:Er.base,walls:[Ht(s,sn,e+.52,t+.52)],data:i.data}}var Br=new Map([...x1,[qa.key,m1],[La.key,h1],[Sa.key,o1],[Os.key,$c],["volga-stone",q1],["volga",V1],["volga-rail",D1],["pillar-1829",T1],["garden-basin",k1]]);function yn(e){let t=atob(e),n=new Uint8Array(t.length);for(let o=0;o<t.length;o++)n[o]=t.charCodeAt(o);return n.buffer}function Na(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let n=t.getUint32(4,!0),o=[8,12,16].map(u=>t.getFloat32(u,!0)),s=[20,24,28].map(u=>t.getFloat32(u,!0));if(![...o,...s].every(Number.isFinite)||Math.min(...s)<=0)throw new Error("Model dimensions");let i=(e.byteLength-32-8*n)/6;if(i<=0||i>12e5||i%3!==0||n<1||n>256)throw new Error("Model size");let a=[],c=32;for(let u=0;u<n;u++){let h=t.getUint32(c,!0);if(h===0||h%3!==0||c+8+h*6>e.byteLength)throw new Error("Material size");let d=t.getUint32(c+4,!0);a.push({rgbm:d,points:new Uint16Array(e,c+8,h*3)}),c+=8+h*6}if(c!==e.byteLength)throw new Error("Model length");return{count:i,origin:o,size:s,parts:a}}var Ua=[1911,1962,2026],Gh=Ua[0];var Hh=["cover","mineral","relief","herbs","grove","clouds","soil","grass","reflection","landlight","walls"],C1=["cover","reflection","landlight","walls"],Xh=e=>C1.some(t=>t===e),Wh=[...Hh.filter(e=>!Xh(e)).map(e=>`${e}.webp`),"GolosText.ttf","Prata-Regular.ttf","OFL-golostext.txt","OFL-prata.txt"],Yh=["mesh.bin.gz","scene.json",...C1.map(e=>`${e}.webp`)],Kh=["placements.json.gz","survey.json"];function B1(e,t){return e===Gh?t:`${e}-${t}`}var Zh=[...Wh,...Ua.flatMap(e=>Yh.map(t=>B1(e,t)))],v3=[...Zh,...Ua.flatMap(e=>Kh.map(t=>B1(e,t)))];function se(e,t){if(!e)throw new Error(`Повреждены данные участка (${t}).`)}function Jh(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Qh(e,t=1,n=1e8){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=t&&e<=n}function tu(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<1e5}function ui(e,t){return Array.isArray(e)&&e.length===t&&e.every(tu)}function N1(e){if(!Jh(e)||!Qh(e.id))return!1;if("circle"in e)return!("points"in e)&&!("opaque"in e)&&ui(e.circle,3)&&e.circle[2]>0&&e.circle[2]<10;if("opaque"in e){if(!Array.isArray(e.opaque)||e.opaque.length<1||e.opaque.length>2)return!1;for(let o of e.opaque)if(!ui(o,6)||o[4]>=o[5]||Math.hypot(o[0]-o[2],o[1]-o[3])<1)return!1}if(!Array.isArray(e.points)||e.points.length<3||e.points.length>4096)return!1;let t=0,n=e.points;for(let o=0;o<n.length;o++){let s=n[o],i=n[(o+1)%n.length];if(!ui(s,2)||!ui(i,2)||s[0]===i[0]&&s[1]===i[1])return!1;t+=s[0]*i[1]-i[0]*s[1]}return t>1e-5}var U1={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},M3=Object.keys(U1),Ct=class extends Error{code;phase;meta;constructor(t,n,o={},s=U1[t]){super(s),this.code=t,this.phase=n,this.meta=o}};function No(e,t,n,o={}){return e instanceof Ct?(e.meta={...o,...e.meta},e):e instanceof Error&&e.name==="TimeoutError"?new Ct("TIMEOUT",n,o):new Ct(t,n,o)}function di(e,t,n){let o=e.status,s={asset:t,status:o,expectedVersion:n.slice(0,16)};if(o!==200)throw new Ct(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",s);if(!e.body)throw new Ct("FETCH","fetch",s);if(e.headers.get("content-type")?.includes("text/html"))throw new Ct("MIME","fetch",s);if(/\.(gz|bin)$/.test(t)&&e.headers.has("content-encoding"))throw new Ct("GZIP_STREAM","unpack",s);return e.body}function O1(e){let t=n=>{throw new Ct(n,"capabilities")};globalThis.isSecureContext||t("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||t("CRYPTO"),globalThis.DecompressionStream||t("GZIP_API"),globalThis.createImageBitmap||t("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&t("STREAM_API"),e&&!AbortSignal.any&&t("ABORT_ANY")}function $1(e){let t=document.getElementById("launch-help"),n=t?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),s=performance.now(),i=!1,a=null,c=null,u=!1;if(document.documentElement.dataset.client="started",t){delete t.dataset.problem;let d=t.querySelector("button");d&&(d.hidden=!0);let f=t.querySelector("span");f&&(f.textContent="Долго загружается?")}function h(d,f){let p=f?.meta,m={route:e,build:n,phase:d,code:f?.code??null,asset:p?.asset??null,expectedVersion:p?.expectedVersion??null,status:p?.status??null,elapsedMs:Math.round(performance.now()-s),bytes:p?.bytes??null,year:a,restored:c,firstFrame:i};for(let b of o)b.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(m))}return h("script"),{begin(d){s=performance.now(),i=!1,a=d??null,c=null,t&&(t.hidden=!1),h("capabilities")},stage(d){h(d)},scene(d,f=!1){a=d,c=f,h("fetch")},ready(d){i&&a===d&&!u||(u=!1,i=!0,a=d,t&&(t.hidden=!0),h("ready"))},fail(d,f){u=!0,f!==void 0&&(a=f),h(d.phase,d);let p=d.meta.asset;return d.message+" ["+d.code+(p?" · "+p:"")+"]"}}}var eu=new TextDecoder("utf-8",{fatal:!0});function G1(e){try{return JSON.parse(eu.decode(e))}catch{throw new Error("Не удалось прочитать описание квартала.")}}async function H1(e,t,n){let o={asset:n,expectedVersion:t.sha256.slice(0,16),bytes:e.byteLength};if(e.byteLength!==t.bytes)throw new Ct("SIZE","integrity",o);let s=globalThis.crypto?.subtle?new Uint8Array(await crypto.subtle.digest("SHA-256",e).catch(()=>{throw new Ct("CRYPTO","integrity",o)})):httpHash(new Uint8Array(e));if(Array.from(s,a=>a.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new Ct("HASH","integrity",o);return e}async function Oa(e,t){let n=new Uint8Array(t),o=e.getReader(),s=0;try{for(;;){let i=await o.read();if(i.done)break;if(s+i.value.byteLength>t)throw await o.cancel(),new Ct("SIZE","integrity",{bytes:s+i.value.byteLength});n.set(i.value,s),s+=i.value.byteLength}}finally{o.releaseLock()}return s===t?n.buffer:n.slice(0,s).buffer}async function X1(e,t){return Oa(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),t)}var $a=[245,-474,710,684],Nr=2,[ou,nu,ru,W1]=$a,xn=ru*Nr,Ur=W1*Nr+ke,Or=4*xn*(Ur-ke),Y1=(e,t)=>{let n=Math.floor((e-ou)*Nr),o=Math.floor((t-nu)*Nr);return n<0||n>=xn||o<0||o>=Nr*W1?-1:n+o*xn},L3=[[729,-252],[740,-249],[756,-256],[766.28,-265.31],Xt(50,4),[790.064,-271.28],[797.2,-270]],j3=gn("Z06-R3"),su=[[744,-410],[756.14,-393.23],[773.867,-382.35],[776.4,-362.44],[790,-340],[798,-320],[802,-300.5]],q3=[[Xt(36,-14),[794.8,-298.9],[802,-300.5]],[Xt(21,-14),Xt(22.47,-20.71),Xt(22.34,-26.91),[798,-320]],[Xt(0,-14),[780,-331.24],[790,-340]],[su[2],[793,-396],[811.8,-409]]],K1=[...gn("Z04-R2")];K1[0]=[459.3,-291.1];K1[5]=I1;var iu={resurrection:B["T33.01"],"proboi-19":B["T33.02"],elijah:B["T33.03"],rubleny:B["T10.03"],spas:null,chrysostom:null,"tikhon-19":B["T23.03"]};function Z1(e,t,n){let o=Object.keys(iu);se(Array.isArray(e)&&e.length===o.length,"силуэты храмов");let s=[],i=new Set;for(let[a,c]of o.entries()){let u=e[a];se(u&&typeof u=="object"&&"key"in u&&u.key===c&&"id"in u&&"angle"in u&&"centre"in u&&"length"in u&&"floor"in u,"ориентир");let{id:h,centre:d,angle:f,floor:p,length:m}=u;se(typeof h=="number"&&Number.isSafeInteger(h)&&h>0&&h<1e5&&!i.has(h)&&Array.isArray(d)&&d.length===2&&d.every(Number.isFinite)&&d[0]>180&&d[0]<850&&Math.abs(d[1])<400&&typeof f=="number"&&Number.isFinite(f)&&Math.abs(f)<7&&typeof p=="number"&&p>1&&p<36&&typeof m=="number"&&Number.isSafeInteger(m)&&m>40&&m<=6e5&&n+m<=t.byteLength,"привязка ориентира"),i.add(h),s.push({key:c,id:h,centre:[d[0],d[1]],angle:f,floor:p,data:t.slice(n,n+m)}),n+=m}return se(n===t.byteLength,"окончание данных храмов"),s}var $n={west:-490,south:-1400,pitch:3.5,width:637,height:681};var O3=B["T02.01"],$r=$n.width*$n.height;function J1(e){if(e.byteLength!==$r*2)throw new Error("Изменилась сетка рельефа Стрелки.");let t=new DataView(e),n=new Float32Array($r),o=0;for(let s=0;s<n.length;s++)o=(s%$n.width?o:0)+t.getInt16(s*2,!0)<<16>>16,n[s]=o*.001;return n}function Q1(e,t,n){let{west:o,south:s,pitch:i,width:a,height:c}=$n,u=(t-o)/i,h=(n-s)/i,d=Math.floor(u),f=Math.floor(h);if(!(d>=0&&f>=0&&d<a-1&&f<c-1))return null;let p=d+f*a,m=u-d,b=h-f;return(1-Math.max(m,b))*e[p]+Math.min(m,b)*e[p+a+1]+Math.abs(m-b)*e[p+(m>b?1:a)]}var $3=[{id:"K1",origin:[846,-543],azimuth:75,width:B["T03.01"],rise:B["T03.06"]},{id:"K2",origin:[883,-687],azimuth:75,width:B["T03.02"],rise:B["T03.07"]},{id:"K3",origin:[927,-845],azimuth:75,width:B["T03.03"],rise:B["T03.08"]}],G3=[{id:"V1",origin:[825,-364],azimuth:73,crest:.36,slope:B["T07.01"],apron:B["T07.04"]},{id:"V2",origin:[781,-204],azimuth:69,crest:.44,slope:B["T07.02"],apron:B["T07.05"]},{id:"V3",origin:[710,-34],azimuth:67,crest:-1.24,slope:B["T07.03"],apron:B["T07.06"]}];function au(e){let t=$r*2;se(e.byteLength>t+Or,"покрытия Стрелки");let n=new Uint8Array(e,t,Or),o=t+Or;se(e.byteLength>o+4,"длина описания Стрелки");let s=new DataView(e).getUint32(o,!0),i=o+4+s;se(s>0&&s<1024*1024&&i<e.byteLength,"описание Стрелки");let a=G1(e.slice(o+4,i));se(a&&typeof a=="object"&&"version"in a&&a.version===8&&"skyline"in a&&"linden"in a&&"members"in a&&"retired"in a&&"barriers"in a,"план Стрелки");let c=new Map;se(a.members&&typeof a.members=="object"&&!Array.isArray(a.members),"ключи Стрелки");let u=new Set,h=b=>{se(Array.isArray(b)&&b.length===3&&b.every(Number.isSafeInteger),"интервал Стрелки");let[x,v,M]=b;return se(x>0&&x<1e5&&!u.has(x)&&v>=0&&M>v&&M<=16777216&&v%3===0&&M%3===0,"привязка Стрелки"),u.add(x),[x,v,M]};for(let[b,x]of Object.entries(a.members))se(/^[a-z][a-z0-9-]{0,85}$/.test(b),"ключ Стрелки"),c.set(b,h(x));se(Array.isArray(a.retired),"замены Стрелки");let d=a.retired.map(h),f=0;for(let[,b,x]of[...c.values(),...d].sort((v,M)=>v[1]-M[1]))se(b>=f,"пересечение интервалов Стрелки"),f=x;let{barriers:p,linden:m}=a;return se(Array.isArray(m)&&m.length===2&&m.every(b=>Number.isSafeInteger(b)&&b>=0&&b%3===0)&&m[0]!==m[1],"модель липы"),se(Array.isArray(p)&&p.length<8192&&p.every(N1),"границы Стрелки"),{values:J1(e.slice(0,t)),paving:n,members:c,retired:d,barriers:p,linden:m,skyline:Z1(a.skyline,e,i)}}var pi="district.bin.gz";async function tl(e){let n=document.querySelector('meta[name="strelka-1911"]')?.content?.match(/^([a-f0-9]{64})\.([1-9][0-9]{0,6})$/);if(!n||Number(n[2])>1024*1024)throw new Error("Не найдена версия рельефа Стрелки.");let o={sha256:n[1],bytes:Number(n[2])},s={asset:pi,expectedVersion:o.sha256.slice(0,16)},i;try{let c=await fetch("/yaroslavl-walk/"+pi+"?v="+s.expectedVersion,{credentials:"omit",redirect:"error",signal:e});i=await Oa(di(c,pi,o.sha256),o.bytes)}catch(c){throw e.aborted&&e.reason?.name==="TimeoutError"?new Ct("TIMEOUT","fetch",s):(e.throwIfAborted(),No(c,"FETCH","fetch",s))}let a=await H1(i,o,pi);e.throwIfAborted();try{let c=await X1(a,$r*2+Or+3145728);return au(c)}catch(c){throw No(c,"GZIP_STREAM","unpack",s)}}function cu(){let e=[];for(let t of[-1,1])for(let n of[0,1]){let o=1+n+ +(t>0)*2;for(let s=0;s<23;s++){let i=s%2===0,c=Math.floor(s/2)/(i?11:10),u=n?Vn+8.5:i?18:10,h=n?Ws-(i?18:12):Vn-8.5,d=o*23+s,f=u+c*(h-u)+Math.cos(d*11.147)*1.75,p=(i?18.9:9.84)+Math.sin(d*7.1)*1.27,m=9.45+1.15*Math.sin(d*4.29);e.push({root:Vt(p*t,f),width:m,height:13.6+1.85*Math.cos(d*5.52),angle:d*2.39%(2*Math.PI),group:o})}}return e}var Ga=cu(),lu=B["T09.03"],fu=B["T09.02"],el=[[812,-315],[815,-333],[820,-349],[823,-365],[816,-378]],hu=el.map((e,t)=>({root:t===0?[811.87,-313.17]:t===4?[821.1,-361.7]:[814.31+1.42*(t-1),-334.54-fu*(t-1)+.234*Math.sin(t*7)],width:lu*(1+.04*Math.sin(t*8)),height:B["T09.01"]*(1-.073*Math.sin(t*9)**2),angle:t*1.21,group:0}));function mi(e,t){if(!(e<810||e>825||t<-380||t>-310))return hu[el.findIndex(([n,o])=>Math.abs(e-n)<.02&&Math.abs(t-o)<.02)]}function ol(e,t){if(e<295||e>569||t<-141||t>176)return!1;let[n,o]=ka(e,t);return Math.abs(n)<35&&o>=-8&&o<=Ws+8}var uu=bn["Z04-20"].map(([e,t])=>[e,t]),nl=(e,t)=>e>448&&e<810&&t<-470&&t>-947&&pe(uu,e,t,!0)>-18;function du(e,t){return e>=380&&e<=1650&&t>=-1120&&t<=275}function rl(e,t,n,o){return o?du(t,n):nl(t,n)||e==="gallery-rail"&&t>=310&&t<550&&n>-120&&n<153?!0:e==="garden-bench"&&(t>710&&n<-116&&n>-420||t>400&&t<494&&Math.abs(n)<67)}function sl(e,t,n){return n<=.18||Math.abs(e-793)<.03&&Math.abs(t+234)<.03||z1(e,t)||ol(e,t)||!!mi(e,t)||nl(e,t)||e>684&&e<1060&&t<-497&&t>-960||e>706&&e-t*.38>794&&e<1010&&t>-510&&n<1.6}var pu=B["T03.05"],mu=B["T03.04"]*.01,il=`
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
  float width=mix(max(.04,slope)*${B["T36.01"].toFixed(2)},${(pu*mu).toFixed(4)},spit);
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
`;var gi=[628,-492,316,440],Uo=2,al=e=>Math.max(0,Math.min(1,e));function Ha([e,t,n,o]){let s=document.createElement("canvas");s.width=n*Uo,s.height=o*Uo;let i=s.getContext("2d",{willReadFrequently:!0});return i.setTransform(Uo,0,0,Uo,-e*Uo,-t*Uo),i.lineJoin=i.lineCap="round",i}function cl(e,t,n){let o=Ha(n);return o.drawImage(e,...t.origin,...t.grid.map(s=>(s-1)*t.cell)),o.getImageData(0,0,o.canvas.width,o.canvas.height).data}function ll(e,t,n,o,s,i,a){let[c,u,h,d]=i,f=Ha(i),p=Ha(i),{plan:m,forms:b,meta:x}=e,v=t.positions;function M($){f.beginPath();for(let[W,N]of $)f.lineTo(W,N)}let R={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let $ of t.gardens)for(let[W,N]of m.gardens[$].plots)M(N),f.fillStyle=R[W]?`rgb(${R[W]},0,0)`:"blue",f.fill();for(let $ of t.gardens)for(let[,W,N]of m.gardens[$].ways)M(N),f.globalCompositeOperation="destination-over",f.strokeStyle="lime",f.lineWidth=W+2.6,f.stroke(),f.globalCompositeOperation="source-over",f.strokeStyle="blue",f.lineWidth=W+.5,f.stroke();let P=new Map;for(let $=1;$<=x.count;$++){let W=$*16;if(n<v[W+11]||n>=v[W+15])continue;let N=v[W],C=v[W+1],O=o($),rt=O[0],et=b.get(rt);if(!et||O[6]==="navigation"||rt==="reed")continue;let st=et.radius*Math.max(v[W+4],v[W+5])+6;if(N+st<c||N-st>c+h||C+st<u||C-st>u+d)continue;if(["tree","garden","grove","avenue"].includes(O[6])||["garden-lime","orchard-apple","garden-spruce"].includes(rt)){let bt=Math.max(.35,v[W+4]*.24);p.fillStyle="rgba(0,255,0,.62)",p.beginPath(),p.arc(N,C,3+bt,0,7),p.fill(),f.fillStyle="blue",f.beginPath(),f.arc(N,C,bt,0,7),f.fill();continue}if(!P.has(rt)){let bt=1/0,Dt=1/0,St=-1/0,oe=-1/0,gt=et.data;for(let fe=0;fe<gt.length;fe+=4)bt=Math.min(bt,gt[fe]),Dt=Math.min(Dt,gt[fe+1]),St=Math.max(St,gt[fe]),oe=Math.max(oe,gt[fe+1]);P.set(rt,[bt,Dt,St-bt,oe-Dt])}let[ct,tt,dt,ht]=P.get(rt);if(dt*v[W+4]>80||ht*v[W+5]>80){f.save(),f.translate(N,C),f.rotate(v[W+3]),f.fillStyle=f.strokeStyle="blue",f.lineWidth=.6;let bt=et.data;for(let Dt=0;Dt<bt.length;Dt+=12){f.beginPath();for(let St=Dt;St<Dt+12;St+=4)f.lineTo(bt[St]*v[W+4],bt[St+1]*v[W+5]);f.closePath(),f.fill(),f.stroke()}f.restore();continue}let mt=(bt,Dt,St)=>{bt.save(),bt.translate(N,C),bt.rotate(v[W+3]),bt.fillStyle=St,bt.fillRect(ct*v[W+4]-Dt,tt*v[W+5]-Dt,dt*v[W+4]+2*Dt,ht*v[W+5]+2*Dt),bt.restore()};f.globalCompositeOperation="destination-over",mt(f,1.1,"lime"),f.globalCompositeOperation="source-over",mt(f,.28,"blue");let wt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[rt];wt&&mt(p,5,`rgb(${wt},0,0)`)}let E=f.canvas.width,F=f.canvas.height,D=f.getImageData(0,0,E,F).data,L=p.getImageData(0,0,E,F).data,[U,X]=t.covers.map($=>s.get($)),Q=$=>U[$]+(X[$]-U[$])*t.blend;return($,W)=>{let N=Math.floor(($-c)*Uo),C=Math.floor((W-u)*Uo);if(N<0||N>=E||C<0||C>=F)return;let O=4*(N+C*E);if(D[O+2])return;let rt=a?.($,W);if(rt==="sealed")return;let et=t.surface.level($,W);if(et<.28)return;let st=al(1-et/3),ct=L[O+1]/255,tt=L[O]/255,dt=rt==="yard"?R.yard:D[O],ht=D[O+1]/255,mt=Q(O+1)-Q(O);if(!dt&&(mt<4||Q(O)>145))return;let wt=.5+.24*Math.sin(.63*$+.26*W+Math.sin(W))+.17*Math.sin(1.43*W-.76*$)+.09*Math.cos(3*$+W),Dt=tt?"waste":dt===120?"lawn":dt===40||dt===80?"garden":dt||ht?"yard":st>.1?"bank":"meadow",[St,oe,gt]=bu[Dt],fe=gt*(.18+.82*wt)*(1-.55*ct)*(1-.77*ht)*(1-.94*tt)*(dt?1:al(mt/14));return{type:Dt,density:fe,wet:st,wear:ht,shade:ct,disturbed:tt,low:St,high:oe,patch:wt}}}var bu={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function fl(e,t,n){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function Xa({grid:e,origin:t,cell:n},o,s,i){let a=(s-t[0])/n,c=(i-t[1])/n,u=Math.floor(a)+e[0]*Math.floor(c),h=a%1,d=c%1,f=p=>Math.max(0,o[u+p]);return f(0)*(1-Math.max(h,d))+f(e[0]+1)*Math.min(h,d)+f(h>d?1:e[0])*Math.abs(h-d)}var gu=`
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
}`,yu=`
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
}`;function xu(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");for(let n=0;n<11;n++){let o=4+n*5.5,s=fl(n,1,7)*29;t.beginPath(),t.moveTo(20+n*2,64),t.quadraticCurveTo(o,30,o,s),t.quadraticCurveTo(o+3,30,26+n*2,64),t.fill()}return e}var Ae=8;function vu(e,t){let n=1/0,o=1/0,s=-1/0,i=-1/0;for(let a=0;a<t*8;a+=8)n=Math.min(n,e[a]),s=Math.max(s,e[a]),o=Math.min(o,e[a+1]),i=Math.max(i,e[a+1]);return[n,o,s,i]}function wu([e,t,n,o],s,i,a){let c=Math.max(0,e-s,s-n),u=Math.max(0,t-i,i-o);return c*c+u*u<=(a+.01)**2}var bi=class{tiles=new Map;constructor(t,n,o,s,i,a){this.gl=t,this.program=n,this.habitat=s,this.meta=i,this.surface=a,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=o(t,xu())}tile(t,n){let o=t+","+n;if(this.tiles.has(o))return this.tiles.get(o);let s=this.gl,i=[],a=0,c=this.mobile?8:18;for(let p=0;p<c;p++){for(let m=0;m<Ae*Ae;m++){let b=t*Ae+m%Ae,x=n*Ae+Math.floor(m/Ae),v=X=>fl(b,x,p*7+X),M=b+v(1),R=x+v(2),P=this.habitat(M,R);if(!P||v(3)>=P.density)continue;let E=Xa(this.meta,this.surface.values,M,R);if(E<.22)continue;let F=P.type==="meadow"||P.type==="bank"||P.type==="waste",D=v(4),L=P.type==="bank"&&D<.55?7:F&&D<.018?6:F&&D<.16?5:D>.86?4:Math.floor(v(5)*4),U=P.low+(P.high-P.low)*(.54*P.patch+.46*v(6));i.push(M,R,E-.012,U,v(0),L,P.wet,P.disturbed)}p===(this.mobile?1:3)&&(a=i.length/8)}let u=s.createVertexArray(),h=s.createBuffer();s.bindVertexArray(u),s.bindBuffer(s.ARRAY_BUFFER,h),s.bufferData(s.ARRAY_BUFFER,new Float32Array(i),s.STATIC_DRAW);for(let p=0;p<2;p++)s.enableVertexAttribArray(p),s.vertexAttribPointer(p,4,s.FLOAT,!1,32,p*16),s.vertexAttribDivisor(p,1);let d=a?vu(i,a):null,f={vao:u,buffer:h,middle:a,bounds:d,count:i.length/8,tx:t,ty:n};return this.tiles.set(o,f),f}draw(t,n){let o=this.gl,s=this.program,[i,a]=this.ranges;s.use(t,n.centre,n.span),n.street.bind(s),s.sampler("shade",3,n.shadows.depth),s.sampler("blades",5,this.card),o.uniform1f(s.at("time"),performance.now()*.001),o.uniform2fv(s.at("ranges"),this.ranges);let[c,u]=t.eye,h=(f,p)=>Math.hypot((f+.5)*Ae-c,(p+.5)*Ae-u);for(let[f,p]of this.tiles)h(p.tx,p.ty)>a+18&&this.drop(f,p);let d=!1;for(let f=Math.floor((c-a)/Ae);f<=Math.floor((c+a)/Ae);f++)for(let p=Math.floor((u-a)/Ae);p<=Math.floor((u+a)/Ae);p++){let m=h(f,p);if(m>a+6)continue;let b=(f+.5)*Ae-c,x=(p+.5)*Ae-u,v=Math.abs(b*t.right[0]+x*t.right[1]),M=b*t.forward[0]+x*t.forward[1];if(Math.abs(t.forward[2])<.5&&v>t.horizontal*(M+12)+7)continue;let R=this.tile(f,p);R.count&&(o.bindVertexArray(R.vao),m<i+6&&(o.uniform1i(s.at("card"),0),o.drawArraysInstanced(o.TRIANGLES,0,this.mobile?108:180,R.count),d=!0),m>i*.68-6&&R.bounds&&wu(R.bounds,c,u,a)&&(o.uniform1i(s.at("card"),1),o.drawArraysInstanced(o.TRIANGLES,0,6,R.middle)))}return o.bindVertexArray(null),d}drop(t,n){this.gl.deleteBuffer(n.buffer),this.gl.deleteVertexArray(n.vao),this.tiles.delete(t)}dispose(){for(let[t,n]of this.tiles)this.drop(t,n);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function hl(e,t,n,o,s){return new e(t,n+o+s+gu,n+yu)}var Mu=[[[704,-375.5],[716,-383.1],[736.3,-395.2]],[[754.2,-403.22],[766.2,-405.08],[783,-406.32],[799,-408.35]],[[805,-394],[805.1,-375.37],[802.28,-353.74],[798.57,-334.68]]];function ul(e,t){let n=new _o([0,0],(h,d)=>e(...Xt(h,d)),t),o=B["T15.07"],s=2.949,{plaster:i,stone:a,chalk:c}=ft;for(let h of Mu){let d=h.map(vc),f=fn(d,s);zr(n,d,o-.037,s,K(ft.iron,1.36),11,.108);for(let[p,m]of f.entries()){if(p%4!==0&&p!==f.length-1)continue;let[b,x,v]=n.at(m),M=n.mesh;M.box([b,x,v+o/2-.078],[.351,.366,o+.234],i),M.box([b,x,v+.145],[.423,.437,.39],a),M.box([b,x,v+o+.037],[.448,.454,.138],c),n.walls.push(Ht(m,0,.423,.437)),p%8===0&&M.turn(b,x,[[v+o+.099,.112,a],[v+o+.135,.14,a],[v+o+.232,.072,i],[v+o+.359,.208,i],[v+o+.536,.18,c],[v+o+.558,.221,a],[v+o+.598,.216,a],[v+o+.6,0,i]],8)}}let u=n.walls.map(h=>h.map(d=>Xt(...d)));return{data:n.mesh.data,walls:u}}var dl="ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ",Tu={Д:"00 01 61 60|11 26 56 51",Е:"56 06 00 50|03 43",М:"00 06 32 66 60",И:"06 00 56 50",Й:"06 00 56 50|18 27 37 48",О:"10 01 05 16 46 55 51 40 10",В:"00 06 46 55 54 43 03|43 52 51 40 00",С:"55 46 16 05 01 10 40 51",К:"00 06|03 13 56|13 50",І:"16 46|26 20|10 40",Ю:"00 06|03 23|30 21 25 36 56 65 61 50 30",Р:"00 06 46 55 54 43 03",Ч:"06 04 13 53|56 50",Л:"00 10 26 56 50",Ц:"06 01 51 56|51 61 60"},Gr=[.125,.16,.17],Ee=[.718,.686,.621],pl=[.71,.535,.248],Wa=[.252,.145,.082];function ku(e){let t=[.861,.831,.736],n=14.866-.59;e.box([0,13.016,n],[18.2,.548,.928],t);for(let o of[n-.456,n+.456])e.box([0,13.291,o],[18.26,.105,.061],Ee);for(let[o,s]of[...dl].entries()){if(s===" ")continue;let i=(dl.length-1-2*o)*.302,a=c=>[i+(.5-Number(c[0])/5)*.352,13.329,n-.277+Number(c[1])*.083];for(let c of Tu[s].split("|")){let u=c.split(" ").map(a);for(let h=1;h<u.length;h++)e.tube(u[h-1],u[h],.033,.033,[.246,.188,.107],q.iron,5)}}}var Ce={back:9.9,depth:1.36,halfWidth:1.46};function Ya(e){let t=new xt,{back:n,depth:o,halfWidth:s}=Ce,i=B["T14.05"],a=B["T14.06"];for(let u=0;u<i;u++){let h=o-u*.242,d=(u+1)*a,f=2*(s-.042*u);t.box([0,n+h/2-.035,d-.117],[f,h,.19],K(Ee,.84+.034*u)),t.box([0,n+h/2,d-.018],[f+.025,h,.036],Ee)}for(let u of[-1,1]){let h=u*.547;if(t.box([h,n+.04,1.52],[1.08,.12,1.91],Wa,q.wood),t.box([u*1.14,n+.1,1.51],[.14,.2,2.025],Ee),!!e){for(let d of[1.01,1.91])t.box([h,n+.119,d],[.85,.052,.654],K(Wa,1.58),q.wood),t.box([h,n+.146,d],[.74,.039,.546],K(Wa,.75),q.wood);t.box([u*.102,n+.141,1.464],[.071,.048,.29],pl,q.iron),t.tube([u*.102,n+.16,1.464],[u*.102,n+.26,1.464],.035,.059,pl,q.iron)}}let c=n+B["T14.04"];for(let u of[-1,1]){let h=u*1.676;t.quad([0,n-.08,3.126],[h,n-.08,2.708],[h,c,2.708],[0,c,3.126],Gr,q.iron),t.tube([h,n,2.718],[h,c,2.718],.073,.073,Gr,q.iron),t.tube([h,c,2.718],[0,c,3.135],.056,.056,K(Gr,1.52),q.iron),t.tube([u*1.369,n+.01,2.065],[u*1.369,c-.16,2.687],.04,.04,Gr,q.iron)}return t.triangle([-1.66,c-.04,2.717],[0,c-.04,3.126],[1.66,c-.04,2.717],K(Gr,1.31),q.iron),e&&ku(t),t}var Au=2.02;function ml(){let e=new xt;function t(n,o,s,i){for(let a=0;a<n;a++){let c=o+(a-(n-1)/2)*i,u=s>0?.238:-.6;e.box([c,s,(.714+u)/2],[1.43,s>0?.88:1.433,.714-u],Ee),e.turn(c,s,[[.68,.653,Ee],[.82,.658,Ee],[.93,.567,Ee],[1.02,.593,Ee],[1.11,.563,Ee],[11.65,.43,Ee],[11.824,.578,Ee],[12.35,.67,Ee]],12),e.box([c,s,12.515],[1.44,1.44,.36],Ee)}}t(B["T14.01"],0,12.1,Au),t(12,0,-9.43,1.8);for(let n of[-1,1])t(6,n*36.88,-11.72,1.74);return e}var bl=32*Math.PI/180,yi=Me([664,-155],bl),Eu=[-3.863,-15.88],Ru=B["T20.04"],wo=B["T20.06"],{slate:vn,plaster:Hr,stone:Pu,chalk:Xr}=ft;function Su(e){let o=[.924,.749,.358];e.turn(7.833,-7.824,[[5.017,.887,Hr],[5.782,.873,Hr],[5.813,.964,Xr],[5.976,.968,Xr],[6.058,.768,Hr],[7.144,.732,Hr],[7.165,.86,Xr],[7.29,.89,Xr],[7.315,.631,vn],[7.843,1.049,vn,q.iron],[8.194,1.074,vn,q.iron],[8.748,.799,vn,q.iron],[9.337,.158,vn,q.iron],[9.51,.062,vn,q.iron],[9.664,.152,o,q.iron],[9.771,.04,o,q.iron],[10.989,.034,o,q.iron]],12);for(let[s,i,a]of[[10.454,.399,0],[10.824,.22,0],[10.056,.241,.097]])e.tube([7.833-i,-7.824,s-a],[7.833+i,-7.824,s+a],.038,.036,o,q.iron,6)}function gl(e,t){let n=new xt,o=[],[s,i]=Eu;Su(n);for(let a of[-1,1]){let c=s,u=0;for(let h=0;h<=(a===1?4:3);h++){let d=s+a*(Ru*.5+h*3.351),f=Gt(e,yi(d,i))-t,p=f+B["T20.05"]+(h===0?.728:0);n.box([d,i,(f+p)*.5-.319],[wo,wo,p-f-.184],Hr),n.box([d,i,f+.102],[wo,wo+.079,.414],Pu),n.box([d,i,p-.466],[wo,wo+.133,.176],Xr),n.tube([d,i,p-.391],[d,i,p],wo/Math.SQRT2,0,K(vn,1.073),q.iron,4),o.push(Ht(yi(d,i),bl,wo,wo+.08)),h&&(hn(n,[c,i],[d,i],u,f,1.941),o.push(go(yi(c,i),yi(d,i),.265))),c=d,u=f}}return{data:n.data,walls:o}}var Fu=[497.3,-277],Kr=19*Math.PI/180,Gn=Me(Fu,Kr),zm=Math.cos(Kr),_m=Math.sin(Kr);var xl={x:-17.352-B["T10.04"]*.5,y:2.714,width:B["T10.04"],depth:13.21,grade:18.513},{plaster:Wr,chalk:Ka,stone:xi,iron:yl,wood:Iu}=ft,Yr=[[-34.34,2.095]];for(let[e,t]of[[-1.533,3.8],[-1.496,3.975],[-.53,2.77],[-.421,2.622],[-.35,2.887],[-.226,B["T11.02"]],[-.144,2.726],[-.054,2.665]]){let[n,o]=Yr[Yr.length-1];Yr.push([n+t*Math.cos(e),o+t*Math.sin(e)])}function zu(e,t){let{x:n,y:o,width:s,depth:i}=xl,a=B["T10.05"],c=B["T10.06"];e.box([n,o,t-1.221],[s+.139,i+.151,3.333],xi),e.box([n,o,t+a*.5+.132],[s,i,a-.425],ye),e.box([n,o,t+a-.103],[s+.492,i+.499,.314],Wr);let u=new zt(e,[n,o-i/2]),h=new zt(e,[n-s/2,o],-Math.PI/2);for(let[b,x]of[[u,s],[h,i]]){b.trim(0,t+2.606,x+.12,.206,.143,Ka);for(let v of Et(4,x/4.437))b.window(v,t+1.463,1.128,1.069,"plain"),b.window(v,t+4.998,1.257,2.244);for(let v of[-1,1])b.trim(v*(x*.5-.33),t+3.68,.413,6.372,.159,Wr)}let d=new zt(e,[n,o+i/2],Math.PI);d.door(0,t+.19,1.554,2.28);for(let b of Et(4,s/4.606))d.window(b,t+4.844,1.231,2.051,"plain");ao(e,[n,o,t+a+.032],s+.691,i+.726,c-a-.032,le);for(let b of[-1,1]){let x=n+b*s*.218;e.box([x,o+.474,t+c-.883],[.831,.733,4.125],xi),e.box([x,o+.474,t+c+1.088],[.972,.862,.217],Ka),e.box([x,o+.474,t+c+1.247],[1.06,.955,.13],yl,q.iron)}let f=new zt(e,[n,o-3.85]);e.box([n,o-3.202,t+8.94],[1.47,1.441,1.217],Wr),f.panel(0,.086,t+9.059,.899,.719,yl),f.pediment(0,t+9.569,1.628,.591,le);let p=n-s/2+.189,m=o-i/2-.223;e.tube([p,m,t+.371],[p,m,t+a],.091,.089,K(le,.711),q.iron),e.tube([p,m,t+.371],[p,m-.302,t+.171],.091,.091,le,q.iron)}function vl(e,t){let n=new xt,{x:o,y:s,width:i,depth:a,grade:c}=xl;zu(n,c-t);let u=[Ht(Gn(o,s),Kr,i+.31,a+.293)],h=([m,b],x)=>[m,b,Gt(e,Gn(m,b))+x-t],d=-8.149,f=Gt(e,Gn(-14,d-1.785))-t;n.box([-14.039,-6.123,-.584],[5.977,4.211,1.281],xi);let p=Math.max(2,Math.ceil(-f/.178));for(let m=1;m<=p;m++){let b=-.033+f*(m-1)/p,x=1.881*m/p;n.box([-14.039,d-x*.5,b-1.041],[4.277,x,2.082],K(xi,1-.031*(m%2)))}u.push(Ht(Gn(-14.039,-9.084),Kr,4.339,2.091));for(let[m,b]of Yr.entries()){let[x,v,M]=h(b,0);if(n.box([x,v,M+.384],[.159,.162,1.056],Wr),n.box([x,v,M+.891],[.208,.21,.122],Ka),!m)continue;let R=Yr[m-1];n.tube(h(R,.783),h(b,.783),.08,.08,K(Iu,1.29),q.wood,4),(m===3||m===4)&&n.tube(h(R,m===3?.051:.702),h(b,m===3?.702:.064),.052,.052,Wr,q.wood,4);let P=Gn(...b),E=Gn(...R);if(re(P,E)<.25)throw new Error("Сбились интервалы ограды у Николы.");u.push(go(P,E,.203))}return{data:n.data,walls:u}}var _u=[-12.14,4.528];function Du(){let e=new xt,[t,n]=_u,{iron:o,chalk:s,stone:i}=ft,a=[.762,.342,.235],c=[.226,.267,.277],u=[.955,.756,.356];e.box([t,n,11.876],[4.66,4.66,4.496],a);for(let h of[-1,1])for(let d of[-1,1])e.box([t+h*2.114,n+d*2.114,12.455],[.55,.55,2.966],K(s,.92));e.box([t,n,13.967],[4.95,4.95,.275],i),e.turn(t,n,[[14.083,2.55,a],[14.524,2.133,a],[15.011,2.067,a],[15.07,2.324,s],[15.248,2.32,i],[15.276,.001,o]],8);for(let h=0;h<8;h++){let d=Math.PI*(h+.5)/4,f=1.872*Math.cos(d),p=1.872*Math.sin(d);e.turn(t+f,n+p,[[15.2,.273,i],[15.47,.28,s],[15.57,.196,i],[17.511,.185,a],[17.531,.268,i],[17.778,.27,s],[18.142,.3,a]],6),e.tube([t+f,n+p,17.41],[t+f*.811-p*.343,n+p*.811+f*.343,18.085],.208,.239,a),e.tube([t+f,n+p,17.41],[t+f*.811+p*.343,n+p*.811-f*.343,18.085],.208,.239,a)}e.turn(t,n,[[17.36,0,o],[17.718,.625,o],[17.925,.353,o],[18.029,.111,o],[18.042,2.181,a],[18.232,2.274,a],[18.364,2.365,s],[18.534,2.392,i],[18.652,2.56,c,q.iron],[24.576,.346,K(c,.881),q.iron],[24.648,.448,s],[24.958,.347,i],[25.048,.355,s],[25.468,.566,c,q.iron],[25.741,.505,c,q.iron],[26.213,.064,c,q.iron],[26.303,.135,u,q.iron],[26.443,.051,u,q.iron],[27.696,.034,u,q.iron]],8);for(let[h,d,f]of[[27.068,.413,.001],[27.485,.19,.001],[26.675,.242,.088]])e.tube([t-d,n,h-f],[t+d,n,h+f],.036,.036,u,q.iron,6);return{walls:[],data:e.data}}function wl(e,t,n){if(e==="tikhon-19")return i1(t,n);if(e==="chrysostom")return gl(t,n);if(e==="rubleny")return vl(t,n);if(e==="resurrection")return Du()}function Ml(e,t,n){let o=e.createTexture();if(!o)throw new Error("Surface texture unavailable");return e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,xn,Ur),e.texSubImage2D(e.TEXTURE_2D,0,0,0,de,ke,e.RGBA,e.UNSIGNED_BYTE,t.data),n&&e.texSubImage2D(e.TEXTURE_2D,0,0,ke,xn,Ur-ke,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o}var Lu=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${Bo.join(",")});
const vec4 districtBounds=vec4(${$a.join(",")});
const vec2 sheets=vec2(${xn}.,${Ur}.);
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  vec4 square=vec4(0.);
  if(all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    square=textureLod(squareMap,q*vec2(${de}.,${ke}.)/sheets,0.);
    if(square.a>.499)return square;
  }
  vec2 t=p-districtBounds.xy;
  if(any(lessThan(t,vec2(0.)))||any(greaterThan(t,districtBounds.zw)))return square;
  vec4 district=textureLod(squareMap,(t*2.+vec2(0.,${ke}.))/sheets,0.);
  if(district.a<=0.)return square;
  return mix(district,square,min(1.,square.a*1.9921875));
}
`,Tl=Lu+`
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
`;var $t=[.135,.151,.143],Yt=[.269,.246,.193],Be=[.727,.687,.589],kl=[.804,.772,.673],wn=[.232,.155,.106],{wood:Hn,glass:vi}=q,vt=q.iron,wi=1.029,Mi=.815,Xn={reach:.92,level:5.15,angle:1.139};function Za(e){let t=new xt;if(!e)return t.turn(0,0,[[-.14,.161,Be],[.9,.13,Be],[wi,0,$t]],6),t;t.turn(0,0,[[-.14,.175,Be],[.085,.175,K(Be,.6)],[.124,.16,Be],[.16,.158,K(Be,.86)],[.187,.142,kl],[.763,.137,Be],[.773,.14,Yt,vt],[.86,.14,$t,vt],[.87,.137,Yt,vt],[.92,.137,kl],[.938,.149,$t,vt],[.971,.149,Yt,vt],[1.016,.057,$t,vt],[wi,0,Yt,vt]],8);for(let n of[-1,1])t.tube([n*.11,0,Mi],[n*.175,0,Mi],.029,.025,$t,vt,6);return t}function Al(){let e=new xt,t=(n,o)=>{let s=n*Math.PI/6,i=o*Math.PI/2+.785,a=.0096*Math.cos(i);return[(.064+a)*Math.cos(s),.0096*Math.sin(i),(.03+a)*Math.sin(s)]};for(let n=0;n<12;n++)for(let o=0;o<4;o++)e.quad(t(n,o),t(n,o+1),t(n+1,o+1),t(n+1,o),$t,vt);return e}function El(){let e=new xt;return e.tube([-.51,0,0],[.51,0,0],.017,.017,$t,vt,5),e}function Rl(){let e=new xt;e.turn(0,0,[[-.18,.18,$t],[.14,.18,$t],[.21,.12,Yt],[.65,.105,$t],[.71,.077,Yt],[2.95,.048,$t],[3.22,.164,$t]]),e.turn(0,0,[[3.19,.25,$t],[3.25,.25,Yt],[3.68,.301,[.695,.72,.69],vi],[3.692,.347,$t],[3.742,.34,Yt],[3.938,.076,$t],[4.032,0,Yt]],4);for(let t of[-1,1])for(let n of[-1,1])e.tube([.175*t,.175*n,3.239],[.217*t,.217*n,3.68],.022,.025,$t,vt,4);return e}function Ja(e){let t=new xt;t.turn(0,0,[[-.19,.166,wn],[.13,.16,$t,vt],[.23,.116,Yt,vt],[5.7,.079,wn,Hn],[5.82,.095,$t,vt],[5.85,0,Yt,vt]],e?10:6);let n=Xn.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[n,0,5.89],[n,0,5.49]],s=(a,c)=>{for(let u=1;u<a.length;u++)t.tube(a[u-1],a[u],c,c,$t,vt,6)};if(s(o,.029),e){s([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),s([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let a of[.48,.63,2.1,5.13,5.64])t.tube([0,0,a],[0,0,a+.073],.135-a*.007,.135-a*.007,$t,vt,10)}let i=[.71,.737,.69];return t.turn(n,0,[[4.91,0,$t],[4.964,.088,Yt,vt],[5.044,.182,i,vi],[5.171,.206,i,vi],[5.271,.157,i,vi],[5.288,.237,$t,vt],[5.326,.24,Yt,vt],[5.379,.115,$t,vt],[5.485,.09,$t,vt],[5.516,0,Yt,vt]],e?12:6),t}function ju(e,t){let i=[.74,.695,.566],a=[.225,.231,.229],c=(u,h)=>{let d=u/8,f=Math.max(0,1-d*d*13);return[h,1.527*d,4.12+.032+.39*(1-d*d)+.19*f-.08*(-1.128-h)]};e.box([-1.128,0,4.12],[.103,3.292,.102],i,vt);for(let u=-8;u<8;u++){let h=c(u,-1.128),d=c(u+1,-1.128);e.quad(h,c(u,0),c(u+1,0),d,a,vt),e.tube(h,d,.043,.043,i,vt,6),t&&u%3===0&&e.tube(h,c(u,0),.015,.015,Yt,vt,4)}for(let u of[-1,1]){let h=u*1.29;if(e.box([-.55,h,4.12],[1.1,.106,.094],Yt,vt),e.box([-1.034,h,.633],[.214,.214,.59],Be),e.tube([-1.034,h,.9],[-1.034,h,4.12],.07,.054,i,vt,8),e.tube([-1.034,h,3.54],[-1.034,.66*h,4.12],.028,.028,i,vt,6),e.tube([-1.034,h,3.54],[-.63,h,4.12],.028,.028,Yt,vt,6),!!t){for(let d of[.95,1.121,1.669,1.837,3.661,4.039])e.turn(-1.034,h,[[d-.058,.059,Yt],[d,.112,Yt,vt],[d+.038,.106,i,vt],[d+.075,.052,Yt,vt]],8);for(let[d,f,p]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let m=b=>{let x=b*Math.PI/6,v=p*(1.385-.069*b);return[-1.128,u*(d+v*Math.sin(x)),f-v*Math.cos(x)]};for(let b=0;b<15;b++)e.tube(m(b),m(b+1),.019,.019,i,vt,4)}e.tube([-1.128,0,4.12],[-1.128,u*.398,4.47],.025,.025,i,vt,5),e.tube([-1.128,u*.42,4.14],[-1.128,u*1.1,4.332],.02,.02,i,vt,5)}}if(t){for(let u=-10;u<=10;u++)e.tube([-1.128,u*.115,4.084],[-1.128,u*.115,3.971],.043,.01,i,vt,4);e.turn(-1.128,0,[[4.68,.061,Yt],[4.776,.077,i,vt],[4.887,0,i,vt]],8)}}function Qa(e){let t=new xt;for(let n=0;n<5;n++){let o=B["T16.09"]-.245*n,s=3.37-.115*n,i=B["T16.08"]*(n+1)/5;t.box([-.5*o+.05,0,i-.13],[o,s,.2],K(Be,.81+n*.04)),t.box([-.5*o,0,i-.017],[o,s+.04,.034],Be)}t.box([-.194,0,1.786],[.298,2.2,2.82],K(wn,.57),Hn),t.box([-.275,0,3.251],[.316,2.378,.201],K(Be,.77));for(let n of[-1,1]){let o=n*1.134;t.box([-.237,o,1.785],[.346,.224,2.81],K(Be,.9));let s=n*.508;if(t.box([-.371,s,1.765],[.055,.979,2.705],K(wn,1.31),Hn),!e)continue;for(let[a,c]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])t.box([-.406,s,a],[.031,.779,c],K(wn,.79),Hn),t.box([-.421,s,a],[.031,.715,c-.061],K(wn,1.6),Hn),t.box([-.441,s,a],[.031,.602,c-.141],K(wn,1.23),Hn);let i=[.689,.512,.266];for(let a of[1.374,1.588])t.tube([-.403,n*.092,a],[-.518,n*.092,a],.038,.033,i,vt);t.tube([-.518,n*.092,1.35],[-.518,n*.092,1.613],.026,.026,i,vt)}return ju(t,e),t}function to(e,t,n=[1,1,1],o=1,s=0){return{point:e,yaw:t,size:n,tint:o,pitch:s}}var Pl=B["T17.03"]/wi;function qu(e,t,n,o){let s=t[0]-e[0],i=t[1]-e[1],a=Math.hypot(s,i),c=B["T17.04"]+.012*Math.sin(o*2.4),u=d=>[e[0]+d*s,e[1]+d*i,e[2]+Mi*Pl+(t[2]-e[2])*d-4*c*d*(1-d)];function h(d,f){let p=[];for(let m=0;m<d;m++){let b=(m+.5)/d,x=(t[2]-e[2]+4*c*(2*b-1))/d,v=Math.atan2(x,a/d),M=Math.hypot(a/d,x),R=f?M/.102:M;p.push(to(u(b),n,[R,1,1],f&&m%2?-1:1,v))}return p}return{centre:u(.5),links:h(Math.round(a/.102),!0),line:h(10,!1)}}function Zr(e,[t,n]){let o=e(t,n);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[t,n,o]}function Sl(e,t=!1){let n=[],o=[],s=[],i=[];for(let{a:N,b:C,spans:O,linked:rt}of la){let et=Math.atan2(C[1]-N[1],C[0]-N[0]),st;for(let ct=0;ct<=O;ct++){let tt=N[0]+(C[0]-N[0])*ct/O,dt=N[1]+(C[1]-N[1])*ct/O,ht=Zr(e,[tt,dt]),mt=rt?1:.73;s.push(to(ht,et,[mt,mt,rt?Pl:mt],.91+.12*(ct*7%11)/10)),rt&&st&&i.push(qu(st,ht,et,ct-1)),st=ht,o.push([tt,dt,.17*mt]),rt||n.push({host:"school",edge:[tt,dt,tt,dt,ca]})}rt&&n.push({host:"cathedral",edge:[...N,...C,.16]})}let a=to(Zr(e,fa.at),Xn.angle),[c,u,h]=a.point;n.push({host:"tower",edge:[c,u,c,u,.16]}),o.push([c,u,.18]);let d={type:"pendant",x:c+Xn.reach*Math.cos(a.yaw),y:u+Xn.reach*Math.sin(a.yaw),z:h+Xn.level},f=to(Zr(e,js.at),js.angle),p=Math.cos(f.yaw),m=Math.sin(f.yaw),b=(N,C)=>[f.point[0]-C*p-N*m,f.point[1]-C*m+N*p],x=B["T16.09"],v=[b(-1.72,0),b(-1.72,x),b(1.72,x),b(1.72,0)],M=x/2;n.push({host:"cathedral",edge:[...b(-1.72+M,M),...b(1.72-M,M),M]});let[R,P]=vr.lamp;function E([N,C]){if(t)return o.push([N,C,.18]),n.push({host:"school",edge:[N,C,N,C,.15]}),to(Zr(e,[N,C]),.33,[1,1,B["T14.09"]/4.032])}let F=E([R,P]),D=E(Ls),L=Zr(e,Xt(0,Ce.back)),U=to([In.east,In.north,L[2]],In.angle),X=Ce.depth/2,Q=Ce.halfWidth-X,$=Ce.back+X;n.push({host:"school",edge:[...Xt(-Q,$),...Xt(Q,$),X]});let W=[Xt(-Ce.halfWidth,Ce.back),Xt(Ce.halfWidth,Ce.back),Xt(Ce.halfWidth,$+X),Xt(-Ce.halfWidth,$+X)];return{posts:s,spans:i,pole:a,portal:f,steps:v,emitter:d,feet:o,barriers:n,lamp:F,opposite:D,door:U,treads:W}}var Fl=B["T36.02"]/100,Vu=B["T36.03"]/100,Jr=bn["Z12-V1"].slice(2,-1).map(([e,t])=>[e,t]),Cu=bn["Z12-I2"].map(([e,t])=>[e,t]);function Il(e){let t=[],n=(c,u,h,d,f)=>{let p=e(...u);p!==null&&p>.25&&t.push({kind:c,placement:to([...u,p],h,d,f)})},o=Jr.reduce((c,u,h)=>h?c+re(Jr[h-1],u):0,0),s=[.056,.171,.29,.348,.448,.605,.69,.851,.943],i=o*Vu/s.length,a=0;for(let c=1;c<Jr.length;c++){let u=Jr[c-1],h=Jr[c],d=re(u,h),f=Math.ceil(d/12.3),p=Math.atan2(u[1]-h[1],u[0]-h[0]),m=(b,x)=>qe(xe(u,h,b),co(u,h,x));for(let b=0;b<f;b++){let x=(b+.5)/f,v=a+d*x,M=s.some(E=>Math.abs(E*o-v)<i/2+3.4),R=.88+.16*Math.cos(.034*v)+.118*Math.sin(.28*v),P=.95+.106*Math.sin(.135*v);n("canopy",m(x,38+11*Math.cos(v)),p+.251*Math.sin(b*1.03),[1.18,1.115,1.017*R],P),M||n("canopy",m(x,19+3.4*Math.sin(v)),p+.13*Math.cos(b),[1,.893,.84*R],P+.086)}for(let b of s){let x=b*o-a;x>=0&&x<d&&n("village",m(x/d,21.5),p+Math.PI*+(Math.cos(b*41)<0),[i/16,1,.98+.2*Math.sin(b*29.46)],.98+.042*Math.cos(b*31))}a+=d}for(let c=0;c<21;c++)for(let u=0;u<8;u++){let h=[1406+u*15.25+3*Math.sin(c),-927+c*17.84+3.95*Math.cos(u)];if(pe(Cu,...h,!0)<10)continue;let d=c*8+u;n("canopy",h,.5*d,[1.15,1.16,.52+.179*Math.sin(d*1.03)],.93+.131*Math.sin(d*.7))}return t}var Qr=[.354,.454,.249];function ts(e,t,n,o,s,i){e.turn(t,n,[[-1.25,o*.406,K(i,.616)],[.19*s,o*.739,K(i,.738)],[.52*s,o,i],[.803*s,o*.841,K(i,1.081)],[.962*s,o*.433,K(i,1.202)],[s,0,K(i,1.23)]],7)}function zl(){let e=new xt;return ts(e,-4.73,.516,4.114,7.63,Qr),ts(e,.219,-2.576,5.156,10.82,K(Qr,.83)),ts(e,4.227,.909,4.991,8.851,K(Qr,1.077)),ts(e,-1.34,2.426,3.717,6.83,K(Qr,1.126)),e}function _l(){let e=new xt,t=[.904,.856,.744];return e.box([-3.785,0,1.919],[8.43,6.793,8.445],t),e.box([4.171,-1.063,1.351],[7.658,6.547,7.012],K(t,.938)),ao(e,[-3.785,0,6.135],8.94,7.27,2.675,[.362,.397,.318]),ao(e,[4.17,-1.063,4.833],7.997,6.943,2.661,[.487,.341,.246]),ts(e,-.48,2.753,1.91,3.93,Qr),e}var Wn=[.157,.19,.075],t0=[.343,.415,.176],Ti=[.644,.561,.307],es=[.245,.175,.113];function ki(e,t=!1){let n=new xt;for(let o=0;o<(e?11:5);o++){let s=o*2.39996,i=Math.cos(s),a=Math.sin(s),c=.17+.072*(o%6),u=1.04-.105*(o%5),h=(o%3===0?.034:.02)*(e?1:1.66),d=(E,F,D)=>[i*E-a*D,a*E+i*D,F],f=d(.025,-.056,-h),p=d(.025,-.056,h),m=d(c,u,0),b=K(o%7===5?Ti:t0,1+o%4*.105);if(!e){n.triangle(f,p,m,Wn,q.blade,b);continue}let x=u*(o%3===0?.74:.55),v=.77*h,M=d(c*.35,x,v),R=d(c*.35,x,-v),P=K(b,.8);n.triangle(f,p,M,Wn,q.blade,P),n.triangle(M,R,f,P,q.blade,Wn),n.triangle(R,M,m,P,q.blade,b);for(let E of[-1,1]){let F=E*.238+.056*Math.sin(o*12),D=[F,-.26,0],L=[F,.27,0],U=E<0?D:L;n.triangle([U[0]+i*h,U[1]+a*h,-.04],[U[0]-i*h,U[1]-a*h,-.04],[U[0]-a*.31,U[1]+i*.24,u*(.39+.22*(o%3))],Wn,q.blade,K(b,.93))}}if(t)for(let o of[-1,1]){let s=[o*.17,.07,1.12],i=[o*.22,.086,1.34];n.triangle([-.014,0,0],[.014,0,0],s,Wn,q.blade,Ti),n.triangle([s[0]-.025,.07,1.07],[s[0]+.025,.07,1.07],i,Ti,q.blade),n.triangle([s[0],.05,1.08],[s[0],.1,1.08],i,Ti,q.blade)}return n}function Dl(){let e=new xt;for(let t=0;t<6;t++){let n=Math.sin(2.4*t),o=Math.cos(2.4*t),s=.56+.12*(t%4),i=[0,0,-.08],a=[.6*s*o,.6*s*n,.49],c=[s*o,s*n,.38+t*.095];for(let u of[-1,1]){let h=[a[0]+.138*n*u,a[1]-.138*o*u,.56];e.triangle(i,h,a,Wn,q.blade,t0),e.triangle(h,c,a,[.323,.43,.183],q.blade,t0)}}return e}function Ll(){let e=new xt,t=[.53,.357,.159],n=[-.55,0,.085],o=[-.14,0,.056],s=[.47,.05,.164];for(let i of[-1,1]){let a=[-.093,i*.236,.118+i*.044];e.triangle(n,o,a,es,q.matte,t),e.triangle(o,a,s,t,q.matte,K(t,.76))}return e.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],es),e}function jl(){let e=new xt;return e.tube([-.56,0,.015],[.09,0,.027],.037,.021,es,q.wood,4),e.tube([.09,0,.027],[.48,.088,.015],.021,.009,es,q.wood,4),e.tube([.07,0,.024],[.27,-.11,.018],.02,.007,es,q.wood,4),e}function ql(){let e=new xt,t=[.354,.274,.197],n=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,s,i,a,c])=>Array.from({length:7},(u,h)=>{let d=Math.PI*h/6;return[o,s-a*Math.cos(d),i+c*Math.sin(d)]}));for(let o=1;o<n.length;o++)for(let s=1;s<n[o].length;s++){let i=n[o-1],a=n[o];e.quad(i[s-1],a[s-1],a[s],i[s],K(t,.83+.17*Math.sin(s*1.95+o*.48)),q.wood)}return e.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,t,q.wood,6),e.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,t,q.wood,6),e}function Vl(){let e=new xt,t=[.487,.436,.371],n=(o,s)=>{let i=o%6,a=Math.PI*i/3,c=s?.331:.524;return[Math.cos(a)*c+(s?.06:0),Math.sin(a)*c,s?.159+.063*(i%3):-.16]};for(let o=0;o<6;o++){let s=n(o,!1),i=n(o+1,!1),a=n(o+1,!0),c=n(o,!0),u=K(t,.92+.09*(o%3));e.triangle(s,i,a,K(t,.48),q.matte,u),e.triangle(a,c,s,u,q.matte,K(t,.48)),e.triangle(c,a,[.06,0,.294],u)}return e}var we=8,os={desktop:43,compact:29};function Ai(e,t,n){let o=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n+so.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function Cl(e,t,n,o,s,i=0){let a=[],c=n*we,u=o*we,h=s?os.compact:os.desktop,{data:d,shelter:f,blocked:p}=t,m=i===21?3:i===14||s?10:21;for(let b=c;b<c+we;b++)for(let x=u;x<u+we;x++)for(let v=0;v<m;v++){let M=et=>Ai(b,x,v*16+et),R=b+M(1),P=x+M(2),E=mn(R,P);if(E<0||p[E]||d[4*E+3]<65)continue;let F=d[E*4]/255,D=f[E]/255,L=d[4*E+1]/255,U=.51+.24*Math.sin(1.74*R-.58*P+Math.cos(P))+.15*Math.sin(3.13*P+R)+.1*Math.cos(4.7*R-2.6*P),X=M(3),Q,$,W,N,C;if(X<F*(.08+1.54*U)*(1-.28*D)){let et=M(4)<.112+.44*D,st=M(5)<.084&&F>.47;Q=et?"herb":st?"head":"grass",N=(.022+.267*F*(.28+.72*U)*(.27+1.08*M(6)))*(et?.45:st?1.23:1),$=et?.064+.114*M(7):.124+N*.78+M(7)*.144,W=$*(.6+.58*M(12)),C=et?12:v<3?h*(.75+.25*M(8)):v<10?13.5+7*M(8):8+6*M(8)}else if(v<7&&M(9)<D*(.64+.65*U))Q=M(4)<.143?"twig":"leaf",$=Q==="twig"?.12+.216*M(5):.055+.079*M(5),W=$*(.78+.21*M(6)),N=$,C=8+6*M(7);else if(v<6&&M(10)<(.104+L*.468)*(1-F*.85)*(.09+1.3*U))Q="gravel",$=.023+.106*M(4)**2,W=$*(.48+.38*M(5)),N=$*(.49+.53*M(6)),C=8+5*M(7);else continue;if(C<=i)continue;let O=e.level(R,P);if(O===null||!(O>.35))continue;let rt=(.76+M(0)*.435+.081*U)*(1-.21*D);a.push({kind:Q,...to([R,P,O],M(11)*Math.PI*2,[$,W,N],rt),range:C})}if(i)return a;for(let[b,x,v]of e.stems){if(b<c||b>=c+we||x<u||x>=u+we)continue;let M=mn(b,x),R=e.level(b,x);if(M<0||d[M*4+3]<65||p[M]&Co||R===null||!(R>.35))continue;let P=Math.round(b*10),E=Math.round(x*10),F=Ai(P,E,0)*Math.PI*2,D=3+Math.floor(Ai(P,E,33)*3);for(let L=0;L<D;L++){let U=et=>Ai(P,E,L*8+et),X=F+L*2.39996+U(1)*.72,Q=v+.24+U(2)*.78,$=b+Q*Math.cos(X),W=x+Q*Math.sin(X),N=mn($,W),C=e.level($,W);if(N<0||p[N]&Co||C===null||Math.abs(C-R)>.16)continue;let O=!0;for(let et=1;et<6;et++){let st=et/6,ct=b+($-b)*st,tt=x+(W-x)*st,dt=e.level(ct,tt);if(dt===null||Math.abs(dt-R-(C-R)*st)>.025||p[mn(ct,tt)]&Co){O=!1;break}}if(!O)continue;let rt=Math.atan2(C-R,Q);a.push({kind:"root",...to([b,x,R],X,[Q,.57+U(3)*.62,.65+U(4)*.39],.91+.28*U(5),rt),range:14})}}return a}var Bu={canopy:zl,village:_l,post:()=>Za(!0),postFar:()=>Za(!1),pole:()=>Ja(!0),poleFar:()=>Ja(!1),portal:()=>Qa(!0),portalFar:()=>Qa(!1),link:Al,cable:El,grass:()=>ki(!0),head:()=>ki(!0,!0),meadow:()=>ki(!1),herb:Dl,gravel:Vl,leaf:Ll,twig:jl,root:ql,lamp:Rl,lyceum:()=>Ya(!0),lyceumFar:()=>Ya(!1)},o0=`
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
`,Bl=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${q.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${q.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,Nl=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
// Only the far shore samples live east of the river in this layer.
// Apply the photographic contrast to display values in both renderers.
vec3 distantTone(vec3 rgb,float metres){
  float t=mix(1.,${Fl.toFixed(3)},smoothstep(220.,470.,metres));
  t*=1.-smoothstep(886.,1470.,metres);
  return mix(vec3(.78,.821,.831),rgb,t);
}
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${q.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${q.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,Ei=11,e0=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(Ei*16);allocated=0;cursor=0;constructor(t,n){this.gl=t;let o=t.createBuffer(),s=t.createBuffer(),i=t.createVertexArray();if(!o||!s||!i)throw t.deleteBuffer(o),t.deleteBuffer(s),t.deleteVertexArray(i),new Error("Unable to allocate square meshes");this.shape=o,this.copies=s,this.vao=i;let a=n.data;this.vertices=a.length/io,t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW);function c(u,h,d,f=!1){t.enableVertexAttribArray(u),t.vertexAttribPointer(u,h,t.FLOAT,!1,(f?Ei:io)*4,d*4),f&&t.vertexAttribDivisor(u,1)}c(0,3,0),c(1,3,3),c(2,4,6),t.bindBuffer(t.ARRAY_BUFFER,s),c(3,4,0,!0),c(4,4,4,!0),c(5,3,8,!0),t.bindVertexArray(null)}emit(t,n){if(this.cursor===this.buffer.length){let i=new Float32Array(this.cursor*2);i.set(this.buffer),this.buffer=i}let o=this.buffer,s=this.cursor;o[s]=t.point[0],o[s+1]=t.point[1],o[s+2]=t.point[2],o[s+3]=t.tint,o[s+4]=Math.cos(t.yaw),o[s+5]=Math.sin(t.yaw),o[s+6]=Math.cos(t.pitch),o[s+7]=Math.sin(t.pitch),o[s+8]=t.size[0]*n,o[s+9]=t.size[1]*n,o[s+10]=t.size[2]*n,this.cursor+=Ei}draw(){if(!this.cursor)return 0;let t=this.gl;return t.bindBuffer(t.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(t.bufferData(t.ARRAY_BUFFER,this.buffer.byteLength,t.DYNAMIC_DRAW),this.allocated=this.buffer.length),t.bufferSubData(t.ARRAY_BUFFER,0,this.buffer,0,this.cursor),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,this.vertices,this.cursor/Ei),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},Ri=class{gl;site;field;fixtures;compact;horizon;streams=new Map;tiles=new Map;near=new WeakSet;constructor(t,n,o,s,i){this.gl=t,this.site={level:n.level,stems:n.stems},this.field=o,this.fixtures=s,this.compact=i,this.horizon=Il(n.level)}push(t,n,o=1){let s=this.streams.get(t);s||(s=new e0(this.gl,Bu[t]()),this.streams.set(t,s)),s.emit(n,o)}detailed(t,n,o){let s=n<o*(this.near.has(t)?1.09:.93);return s?this.near.add(t):this.near.delete(t),s}ground(t){let[n,o,s]=t.eye,i=this.compact?os.compact:os.desktop,[a,c,u,h]=Bo;for(let[f,p]of this.tiles)((p.u-n)**2+(p.v-o)**2>(i+16)**2||s>i+30)&&this.tiles.delete(f);if(n<a-i||o<c-i||n>a+u+i||o>c+h+i||s>i+24)return;let d=we*.71;for(let f=Math.floor((n-i)/we);f<=Math.floor((n+i)/we);f++)for(let p=Math.floor((o-i)/we);p<=Math.floor((o+i)/we);p++){let m=(f+.5)*we,b=(p+.5)*we;if(m<a-d||b<c-d||m>a+u+d||b>c+h+d||(m-n)**2+(b-o)**2>(i+d)**2)continue;let x=this.site.level(m,b);if(x===null||!t.visible(m,b,x,d+2))continue;let v=f+p*1024,M=Math.hypot(m-n,b-o)-d,R=M>=21?21:M>=14?14:0,P=this.tiles.get(v);(!P||P.floor>R||P.floor<R&&M>R+we)&&(P={u:m,v:b,floor:R,items:Cl(this.site,this.field,f,p,this.compact,R)},this.tiles.set(v,P));for(let E=0;E<P.items.length;E++){let F=P.items[E],D=F.point[0],L=F.point[1],U=F.point[2],X=(D-n)**2+(L-o)**2+(U-s)**2;if(X>=F.range*F.range)continue;let Q=F.kind==="grass"||F.kind==="head",$=Math.sqrt(X),W=t.pixelsPerMetreAtOne*(Q?F.size[2]:F.size[0])/$,N=Math.min(1,(1-$/F.range)*4.5,(W-2.25)*.5);if(N<.02||W*N<.66)continue;let C=F.kind==="root"?F.size[0]+.33:Math.max(F.size[0],F.size[1],1.4*F.size[2]);if(!t.visible(D,L,U,C))continue;let O=Math.min(this.compact?7:12,t.pixelsPerMetreAtOne*F.size[2]/10),rt=Q&&!this.detailed(F,$,O)?"meadow":F.kind;this.push(rt,F,N)}}}cast(t=!0){let{posts:n,pole:o,portal:s,spans:i,lamp:a}=this.fixtures;this.push("poleFar",o),a&&this.push("lamp",a),this.fixtures.opposite&&this.push("lamp",this.fixtures.opposite),this.push("lyceumFar",this.fixtures.door),this.push("portalFar",s);for(let c of n)this.push("postFar",c);if(t)for(let c of i)for(let u of c.line)this.push("cable",u);return this.flush()}draw(t){let{posts:n,spans:o,pole:s,portal:i}=this.fixtures,[a,c,u]=t.eye,h=(b,x,v,M)=>{let[R,P,E]=b.point;if(!t.visible(R,P,E+M*.8,M))return;let F=Math.hypot(R-a,P-c,E-u);if(F>205)return;let D=Math.min(this.compact?31:48,M*t.pixelsPerMetreAtOne/10);this.push(this.detailed(b,F,D)?x:v,b)};h(s,"pole","poleFar",3.65),this.fixtures.lamp&&h(this.fixtures.lamp,"lamp","lamp",2.45),this.fixtures.opposite&&h(this.fixtures.opposite,"lamp","lamp",2.45);let d=this.fixtures.door,[f,p,m]=d.point;t.visible(f,p,m+7,19)&&Math.hypot(f-a,p-c)<148&&this.push(Math.hypot(f-a,p-c)<88?"lyceum":"lyceumFar",d),h(i,"portal","portalFar",3.2);for(let b of n)h(b,"post","postFar",.65);for(let b of o){let[x,v,M]=b.centre;if(!t.visible(x,v,M,2.4))continue;let R=Math.hypot(x-a,v-c,M-u);if(R>105)continue;let P=this.detailed(b,R,Math.min(this.compact?7:12,.02*t.pixelsPerMetreAtOne));for(let E of P?b.links:b.line)this.push(P?"link":"cable",E)}for(let{kind:b,placement:x}of this.horizon){let[v,M,R]=x.point;t.visible(v,M,R+5,18)&&this.push(b,x)}return this.ground(t),this.flush()}flush(){let t=0;for(let n of this.streams.values())t+=n.draw();return this.gl.bindVertexArray(null),t}dispose(){for(let t of this.streams.values())t.dispose();this.streams.clear(),this.tiles.clear()}};function Ul(e,t,n,o){let{grid:[s,i],origin:a,cell:c}=e,{west:u,south:h,width:d,height:f,pitch:p}=$n,m=(u-a[0])/c,b=(h-a[1])/c;if(c!==p||!Number.isInteger(m)||!Number.isInteger(b)||m<0||b<0||m+d>s||b+f>i||n.length!==d*f)throw new Error("Выпуски рельефа не совпадают.");let x=t.values.slice();for(let M=0;M<f;M++)x.set(n.subarray(M*d,(M+1)*d),m+s*(M+b));let v=(M,R)=>Q1(n,M,R)??t.level(M,R);return{era:t.era,source:t,values:x,level:v,paving:o}}function Nu(e){let{data:t}=e,n=new Uint32Array(t.buffer,t.byteOffset,t.length),o=ml().data,s=new Float32Array(t.length+o.length/io*4),i=new Uint32Array(s.buffer),a=0;for(let c=0;c<t.length;c+=12){let u=Math.min(t[c+1],t[c+5],t[c+9]),h=Math.max(Math.abs(t[c]),Math.abs(t[c+4]),Math.abs(t[c+8])),d=Math.max(t[c+2],t[c+6],t[c+10]);if(u>11.28&&h<12.5&&d<12.9)continue;let f=Math.max(t[c+1],t[c+5],t[c+9]),p=Math.min(Math.abs(t[c]),Math.abs(t[c+4]),Math.abs(t[c+8]));d<12.93&&(h<11.55&&f<-8.13||p>30&&h<43.7&&f<-10.26)||(i.set(n.subarray(c,c+12),a),a+=12)}for(let c=0;c<o.length;c+=io)s[a++]=o[c],s[a++]=o[c+1],s[a++]=o[c+2],i[a++]=64678123;return{...e,data:s.subarray(0,a)}}function n0({data:e,walls:t}){let n=new Float32Array(e.length/io*4),o=new Uint8ClampedArray(n.buffer),s=0,i=-1/0,a=1/0;for(let c=0,u=0;c<e.length;c+=io,u+=4){let h=e[c],d=e[c+1],f=e[c+2];n[u]=h,n[u+1]=d,n[u+2]=f,s=Math.max(s,h*h+d*d+f*f),i=Math.max(f,i),a=Math.min(f,a);for(let m=0;m<3;m++)o[u*4+12+m]=e[c+6+m]*255;let p=e[c+9];o[u*4+15]=p===q.iron?9:p===q.wood?6:p===q.glass?5:3}return{data:n,walls:t,radius:Math.sqrt(s),top:i,bottom:a,complete:!0}}function Ol(e,t,n,o,s,i){if(!Io(t))return;if(o.source){let p=0;for(let m=1;m<=e.meta.count;m++){let b=m*16,x=n[b],v=n[b+1];if(t<n[b+11]||t>=n[b+15]||x<92||x>1736||v<-1275||v>468)continue;let M=i(m),R=o.level(x,v),P=je.has(M[0])||M[0]==="reed",E=M[6]==="green-garden"&&M[0]==="garden-lime"?Ga[p++]:M[0]==="quay-lime"?mi(x,v):void 0;if(E){let{root:F,angle:D,width:L,height:U}=E,X=2*je.get(M[0])[1],Q=e.forms.get(M[0]).top;n.set([...F,Gt(o.level,F),D,L/X,L/X,U/Q],b);continue}if(P?sl(x,v,R):rl(M[0],x,v,M[6]==="navigation"))n[b+11]=n[b+15];else if(P){let F=o.source.level(x,v);n[b+2]=R+Math.max(-.21,Math.min(.16,n[b+2]-F))}}if(p!==Ga.length)throw new Error("В выпуске изменились посадки Демидовского сада.")}for(let p of["usp-19","bell-19"]){let m=s[p]?.row,b=m*16;if(!m||i(m)[0]!==p||!(n[b+11]<=t&&t<n[b+15]))return}let a=s["bell-19"].row*16,c=e.forms.get("bell-19");if(!c||Math.hypot(n[a]-ia[0],n[a+1]-ia[1])>.01)throw new Error("Изменилась привязка колокольни.");let u=xc/(c.top-c.bottom);n[a]=So[0],n[a+1]=So[1],n[a+2]=Gt(o.level,So)-c.bottom*u,n[a+6]=u;let h="demidov-law",d=s[h]?.row*16,f=new Map;for(let[p,m]of o.churches??[]){let b=s[p]?.row;if(b&&i(b)[0]===p&&n[b*16+11]<=t&&t<n[b*16+15]){let x=wl(p,o.level,n[b*16+2]);if(!x)f.set(p,m);else{let v=n0(x);f.set(p,{...m,...x.includesBase?{complete:!0,walls:x.walls}:{},addition:v,radius:Math.max(m.radius,v.radius),top:Math.max(m.top,v.top)})}}}if(n[d+11]<=t&&t<n[d+15]&&e.forms.has(h)){let p=Nu(e.forms.get(h));if(o.source){let m=n0(ul(o.level,n[d+2]));p.addition=m,p.radius=Math.max(p.radius,m.radius)}f.set(h,p)}for(let[p,m]of Br){let b=e.summerRows?.get(p);if(!b)continue;let x=b*16;if(n[x+11]>t||n[x+15]<=t)continue;let v=m(o.level),[M,R]=v.source;if(Math.hypot(n[x]-M,n[x+1]-R)>.02)throw new Error("Изменилась привязка "+p);n.set([...v.centre,v.floor,v.angle,1,1,1,0,1,1,1],x),n.set([1,1,1],x+12),f.set(p,n0(v))}return f}function Uu(e,t,n,o){if(!Io(n)||!t.gardens.includes("green-lyceum"))return;let{meta:s,forms:i}=e,[a,c,u,h]=Bo,d=new Set(["bell-19","usp-19","demidov-law"]),f=t.positions,p=[],m=[];for(let b=1;b<=s.count;b++){let x=b*16;if(n<f[x+11]||n>=f[x+15]||t.forest?.omitted.has(b))continue;let v=f[x],M=f[x+1],R=f[x+4],P=f[x+5],E=o(b),F=E[0],D=t.summer?.get(F)??i.get(F);if(!D||E[6]==="navigation"||F==="reed")continue;let L=D.radius*Math.max(R,P)+5;if(v+L<a||M+L<c||v-L>a+u||M-L>c+h)continue;if(d.delete(F),je.has(F)){p.push([v,M,Math.max(.32,R*.24)]);continue}if(D.walls){m.push(...D.walls);continue}let U=Math.cos(f[x+3]),X=Math.sin(f[x+3]),Q=($,W)=>[v+$*R*U-W*P*X,M+$*R*X+W*P*U];if(E[6]==="site"){let $=D.data;for(let W=0;W<$.length;W+=12){if(Math.min($[W+2],$[W+6],$[W+10])>1.3)continue;let N=($[W+4]-$[W])*($[W+9]-$[W+1])-($[W+8]-$[W])*($[W+5]-$[W+1]);Math.abs(N)<.002||m.push([Q($[W],$[W+1]),Q($[W+4],$[W+5]),Q($[W+8],$[W+9])])}continue}for(let[$,W,N,C]of da(D))m.push([Q($,W),Q(N,W),Q(N,C),Q($,C)])}if(!d.size)return{stems:p,walls:m,level:(b,x)=>Xa(s,t.surface.values,b,x)}}function $l(e,t,n,o,s,i){let a=Uu(n,o,s,i);a&&e.flush();let c=a&&Sl(a.level),u=Fc(n,o,s,i,c?.emitter);if(!a)return new kr(e,t,o,u);a.walls.push(c.steps,c.treads);let h=u.routes.filter(({key:P})=>["portico","frontage","entrance","margin","green-lyceum","green-courtyard"].includes(P));a.ways=h.filter(P=>P.material!==_n.verge),a.verge=h.filter(P=>P.material===_n.verge);let d=u.lights.filter(P=>P.type!=="pendant").map(({x:P,y:E})=>[P,E,.18]),f=E1(a,[...d,...c.feet]),p=o.surface.paving,m=u.habitat;u.habitat=(P,E)=>{let F=mn(P,E);if(F>=0&&f.data[4*F+3]>64||p&&P>708&&o.surface.level(P,E)<1.6)return"sealed";let D=Y1(P,E)*4;return p&&D>=0&&p[D+3]>55&&p[D]<84?"sealed":m(P,E)},u.visits.unshift(Rc);let b=new Ri(e,a,f,c,t.compact),x,v,M;function R(){b.dispose(),M&&e.deleteTexture(M),x&&e.deleteProgram(x.program),v&&e.deleteProgram(v.program)}try{x=t.detailProgram(o0+"void main(){gl_Position=vec4(shadowClip(mounted()),1.);}"),v=t.detailProgram(o0+Bl+"void main(){prepareDetail();gl_Position=project(localPosition);}",Nl+`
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
      if(localPosition.x>1060.&&!nocturne)rgb=distantTone(rgb,distance(localPosition,eye));
      colour=vec4(rgb,1.);
    }
   `),M=Ml(e,f,p);let P={texture:M,draw(F,D,L){if(L){let[C,O,rt,et]=Bo,[st,ct]=D.centre;if(Math.hypot(st-C-rt/2,ct-O-et/2)>Math.hypot(rt,et)/2+D.span*3+145)return;x.use(F,D.centre,D.span),b.cast();return}v.use(F,D.centre,D.span),D.street.bind(v),v.sampler("shade",3,D.shadows.depth);let{eye:U,right:X,up:Q,forward:$,horizontal:W,vertical:N}=F;b.draw({eye:U,pixelsPerMetreAtOne:e.drawingBufferHeight/(2*N),visible(C,O,rt,et){let st=C-U[0],ct=O-U[1],tt=rt-U[2],dt=mt=>st*mt[0]+ct*mt[1]+tt*mt[2],ht=dt($)+et;return ht>0&&Math.abs(dt(X))<ht*W+et&&Math.abs(dt(Q))<ht*N+et}})},dispose:R},E=new kr(e,t,o,u,P);E.barriers.push(...c.barriers.map(({edge:F})=>F));for(let F of[c.steps,c.treads])for(let[D,L]of F.entries())E.barriers.push([...L,...F.at(D-1),0]);return E}catch(P){throw R(),P}}function Gl(e,t,n){let o=t.objects[n];if(!o||t.redirects[n])return;let s=o[0];if(e.sites[s]?.row===n||o[6]==="survey"&&/^[wr]\d+$/.test(o[8])&&s==="house-"+o[8])return s}function Hl(e,t,n){let o=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(e),s=setTimeout(t,o?24e4:3e4),i;return o&&(i=setTimeout(t,6e4)),{received(a){!o||a<=0||(clearTimeout(i),i=setTimeout(t,3e4),n?.(a))},close(){clearTimeout(i),clearTimeout(s)}}}var Wl=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function Yl(e){return Wl.has(e)}function Kl(e,t,n){for(let o=1;o*16<e.length;o++){let s=o*16;if(e[s+11]>2026||e[s+15]<=2026)continue;let i=e[s],a=e[s+1];if(i<-300||i>400||a<-270||a>350)continue;let c=t(o)[0];if(!(c!=="auto"&&!Wl.has(c)))for(let[u,h,d,f,p,m]of n){let b=i-u,x=a-h;if(Math.abs(b*d+x*f)<=p&&Math.abs(x*d-b*f)<=m){e[s+11]=e[s+15];break}}}}function eo(e){if(!e)throw new Error("Invalid December 2026 geometry")}function Zl(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(e,4,t)));eo(n.format==="YDW1"&&n.year===2026);for(let[a,c]of[[n.walks,6],[n.clearings,6],[n.barriers,5],[n.pools,5]])eo(Array.isArray(a)&&a.length>0&&a.every(u=>u.length===c&&u.every(Number.isFinite)));eo(n.walks.length===4&&n.walks.every(([,,a,c,u,h])=>Math.abs(a*a+c*c-1)<1e-4&&u>0&&h>0)),eo(n.roads.length>0&&n.roads.every(a=>a.length===4&&a.every(Number.isFinite)));let o=4+Math.ceil(t/4)*4;function s(a){eo(Number.isSafeInteger(a)&&a>=0&&o+a<=e.byteLength);let c=new Uint8Array(e,o,a);return o+=a,c}let i=n.models.map(([a,c,u,h,d])=>{eo(c>0&&u>0&&u%3===0&&d>0&&[c,u,h,d].every(Number.isInteger));let f=s(c*16),p=s(u*4),m=s(h*20),b=s(d*24),x=new Uint32Array(e,p.byteOffset,u);return eo(x.every(v=>v<c)),{name:a,vertices:f,indices:p,lights:m,poses:b,count:d}});return eo(o===e.byteLength),{...n,models:i}}function Jl(e,t,n){let{vertices:o,indices:s}=e.models.find(f=>f.name==="linden"),i=new Float32Array(o.buffer,o.byteOffset,o.length/4),a=new Uint32Array(s.buffer,s.byteOffset,s.length/4),c=new Float32Array(a.length*4),u=new Uint8Array(c.buffer),h=0;for(let f=2;f<i.length;f+=4)h=Math.max(h,i[f]);let d=0;for(let f=0;f<a.length;f+=3){let p=4*a[f],m=4*a[f+1],b=4*a[f+2];if(n){let x=i[m]-i[p],v=i[m+1]-i[p+1],M=i[m+2]-i[p+2],R=i[b]-i[p],P=i[b+1]-i[p+1],E=i[b+2]-i[p+2];if(Math.hypot(v*E-M*P,M*R-x*E,x*P-v*R)<.095)continue}for(let x of[p,m,b]){for(let v=0;v<3;v++)c[d+v]=i[x+v]*t/h;u.set([89,68,61,10],4*(d+3)),d+=4}}return c.subarray(0,d)}var ns=[-320,-320,768,704],rs=[-2560,-1728,4608,4608];function Xl(e,t,n,o){let s=o?ns:rs,i=o?2:1/3,a=document.createElement("canvas");a.width=s[2]*i,a.height=s[3]*i;let c=a.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,a.width,a.height),c.setTransform(i,0,0,i,-s[0]*i,-s[1]*i),c.globalCompositeOperation="lighter";for(let[h,d,f,p,m]of t){let b=c.createRadialGradient(h,d,0,h,d,f),x=(p&16777215).toString(16).padStart(6,"0");for(let[v,M]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])b.addColorStop(v,"#"+x+Math.round(m*M*255).toString(16).padStart(2,"0"));c.fillStyle=b,c.fillRect(h-f,d-f,2*f,2*f)}if(o){c.globalCompositeOperation="destination-out";let h={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:d,poses:f}of o){let p=h[d];if(!p)continue;let m=new Float32Array(f.buffer,f.byteOffset,f.byteLength/4);for(let b=0;b<m.length;b+=6){let x=m[b+5]*p;c.save(),c.translate(m[b],m[b+1]),c.rotate(d==="digits"?Math.atan2(m[b+4],m[b+3])+Math.PI/2:-.43),d==="digits"?c.scale(3.9,.83):p<1.3&&(c.scale(1.7,.89),c.translate(x*.56,0));let v=x*1.52,M=c.createRadialGradient(0,0,0,0,0,v);M.addColorStop(0,"rgba(0,0,0,.68)"),M.addColorStop(.43,"rgba(0,0,0,.40)"),M.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=M,c.fillRect(-v,-v,v*2,v*2),c.restore()}}}let u=n(e,a);return a.width=a.height=1,u}var Si=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${ns[0]}.,${ns[1]}.))/vec2(${ns[2]}.,${ns[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${rs[0]}.,${rs[1]}.))/vec2(${rs[2]}.,${rs[3]}.);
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
`,Ou=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,$u=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,Gu=`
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
`,Hu=`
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
`,Xu=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,Yn=16711680;function Wu(){let e=[];function t(n,o){let s=n*Math.PI/10,i=o*Math.PI/10,a=.926*Math.sin(i);return[a*Math.cos(s),a*Math.sin(s),1.014-.926*Math.cos(i),0]}for(let n=0;n<20;n++)for(let o=0;o<10;o++){let s=t(n,o),i=t(n+1,o),a=t(n+1,o+1),c=t(n,o+1);o&&e.push(...s,...i,...a),o<9&&e.push(...a,...c,...s)}return new Float32Array(e)}var Pi=class{buffers=[];arrays=[];batches=[];constructor(t,n,{Pipeline:o,header:s,lens:i,air:a,paint:c,winterModels:u=[]}){this.gl=t;let[h,d,f,p]=n.walks;this.laneAxis=p.slice(0,4),this.laneExtent=p.slice(4),this.globes=[];for(let{name:b,poses:x}of n.models){if(b!=="laceBird"&&b!=="rosette")continue;let v=new Float32Array(x.buffer,x.byteOffset,x.length/4);for(let M=0;M<v.length;M+=6)this.globes.push(v[M],v[M+1])}eo(this.globes.length===6),this.musicAxis=f.slice(0,4),this.musicExtent=f.slice(4),this.cinemaAxis=h.slice(0,4),this.merchantAxis=d.slice(0,4),this.walkExtents=[...h.slice(4),...d.slice(4)];let m=s+i+Ou;try{this.map=Xl(t,n.pools,c,n.models);let b=new ArrayBuffer(n.roads.length*20),x=new Uint8Array(b),v=new Float32Array(b),M=n.roads.map(([R,P,E,F],D)=>{v.set([R,P,E+4.4,-8*F],D*5);let L=D%9===1;return x.set(L?[184,216,255,190]:[255,192,116,206],D*20+16),[R,P,18+F*13,L?12641023:16763796,.41*F]});this.roads=Xl(t,M,c),this.roadPoints=this.array(x,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=n.roads.length,t.bindVertexArray(null),this.solid=new o(t,m+$u,s+i+a+Si+Gu),this.stars=new o(t,m+Hu,s+Xu);for(let R of n.models){let{name:P,count:E,vertices:F,indices:D,lights:L,poses:U}=R,X=this.buffer(U),Q=this.array(F,X,!1);this.buffer(D,t.ELEMENT_ARRAY_BUFFER);let $=L.length?this.array(L,X,!0):null,W=P==="laceBird"||P==="rosette",N=W?Wu():null,C=new Float32Array(F.buffer,F.byteOffset,F.length/4),O=0;for(let rt=0;rt<C.length;rt+=4)O=Math.max(O,Math.hypot(C[rt],C[rt+1],C[rt+2]));this.batches.push({name:P,finish:P==="ice"?1:P==="hall"?2:P==="slope"?3:0,feature:Yn+1+u.indexOf(W?"laceBird":P),shell:N&&{mesh:this.array(N,X,!1),count:N.length/4},count:E,radius:O,instances:X,poses:new Float32Array(U.buffer,U.byteOffset,U.length/4),visible:new Float32Array(E*6),mesh:Q,points:$,faces:D.length/4,bulbs:L.length/20}),t.bindVertexArray(null)}}catch(b){throw this.dispose(),b}}buffer(t,n=this.gl.ARRAY_BUFFER){let o=this.gl,s=o.createBuffer();return eo(s),this.buffers.push(s),o.bindBuffer(n,s),o.bufferData(n,t,o.STATIC_DRAW),s}array(t,n,o){let s=this.gl,i=s.createVertexArray();eo(i),this.arrays.push(i),s.bindVertexArray(i),this.buffer(t);let a=(c,u,h,d,f)=>{s.enableVertexAttribArray(c),s.vertexAttribPointer(c,u,h,!1,d,f)};return a(0,3,s.FLOAT,o?20:16,0),a(1,4,s.UNSIGNED_BYTE,o?20:16,o?16:12),o&&a(4,1,s.FLOAT,20,12),s.bindBuffer(s.ARRAY_BUFFER,n),a(2,3,s.FLOAT,24,0),a(3,3,s.FLOAT,24,12),s.vertexAttribDivisor(2,1),s.vertexAttribDivisor(3,1),i}cull(t,n,o){let s=this.gl,i=s.drawingBufferHeight/(2*t.vertical);for(let a of this.batches){let{poses:c,visible:u,radius:h}=a,d=0;for(let f=0;f<c.length;f+=6){let p=(h+1)*c[f+5],m=n(t,c[f],c[f+1],c[f+2],p);!Number.isFinite(m)||p*i/m<(o?2.2:.67)||(u.set(c.subarray(f,f+6),d),d+=6)}a.count=d/6,d&&(s.bindBuffer(s.ARRAY_BUFFER,a.instances),s.bufferSubData(s.ARRAY_BUFFER,0,u,0,d))}}draw(t,n,o,s){let{gl:i,solid:a,stars:c}=this;n||this.cull(t,o,s),a.use(t,[0,0,0],1),a.sampler("lamps",5,this.map),a.sampler("streets",6,this.roads),i.uniform1i(a.at("december"),1),i.uniform1i(a.at("picking"),Number(n));for(let u of this.batches)u.count&&(i.uniform1i(a.at("finish"),u.finish),i.uniform1i(a.at("feature"),u.feature),i.bindVertexArray(u.mesh),i.drawElementsInstanced(i.TRIANGLES,u.faces,i.UNSIGNED_INT,0,u.count),n&&u.shell&&(i.bindVertexArray(u.shell.mesh),i.drawArraysInstanced(i.TRIANGLES,0,u.shell.count,u.count)));if(!n){c.use(t,[0,0,0],1),i.uniform1f(c.at("height"),i.drawingBufferHeight),i.depthMask(!1),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE);for(let u of this.batches)u.count&&u.points&&(i.bindVertexArray(u.points),i.drawArraysInstanced(i.POINTS,0,u.bulbs,u.count));t.eye[2]>52&&(i.bindVertexArray(this.roadPoints),i.drawArraysInstanced(i.POINTS,0,this.roadCount,1)),i.disable(i.BLEND),i.depthMask(!0)}i.bindVertexArray(null)}dispose(){let t=this.gl;for(let n of this.arrays)t.deleteVertexArray(n);for(let n of this.buffers)t.deleteBuffer(n);this.map&&t.deleteTexture(this.map),this.roads&&t.deleteTexture(this.roads),this.solid&&t.deleteProgram(this.solid.program),this.stars&&t.deleteProgram(this.stars.program)}};var r0="Собинова, 33";function ef(e){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(e)}function _i(){return s0(i0(To),119)}function s0(e,t){let n=new Uint32Array(e.buffer),o=[];for(let s=0;s<e.length;s+=5){let i=n[s+3],a=i>>>24&15;o.push(e[s],e[s+1],Math.max(-.036,e[s+2]),(i&255)/255,(i>>>8&255)/255,(i>>>16&255)/255,a===5||a===15?.62:.064)}return Us(o,t)}var To=15389,Di="house-w115478389",Yu=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],oo=19.31,Mo=11.78,Oo=[233,121,77,12],ss=[211,86,52,12],Fi=[247,150,102,12],no=[138,56,35,12],Ku=[242,228,203,13],Mn=[74,48,43,14],Ii=[59,60,66,14],Zu=[69,77,89,5],is=[106,106,110,2],Ql=[147,151,157,13],zi=[153,75,46,14],Tn=[2.45,6,8.29,10.58,13.65,17.52],tf=3.35,Fe=7.84;function i0(e,t=!1){let n=[];function o(P,E,F,D){let L=P/oo,U=E/Mo,[X,Q,$,W]=Yu,N=st=>(1-U)*(X[st]*(1-L)+Q[st]*L)+U*(W[st]*(1-L)+$[st]*L),[C,O,rt,et=8]=D;n.push(N(0),N(1),F,C|O<<8|rt<<16|et<<24,e)}function s(P,E,F,D,L){for(let U of[P,E,F,F,D,P])o(...U,L)}function i(P,E,F,D){for(let L of[P,E,F])o(...L,D)}function a(P,E,F,D){let L=(C,O,rt,et,st)=>s(P(...C),P(...O),P(...rt),P(...et),st);function U(C,O,rt,et,st,ct){O>C&&et>rt&&L([C,st,rt],[O,st,rt],[O,st,et],[C,st,et],ct)}function X(C,O,rt,et,st,ct,tt=.002){U(C,O,rt,et,st,ct),L([C,st,et],[O,st,et],[O,tt,et],[C,tt,et],ct),L([C,tt,rt],[O,tt,rt],[O,st,rt],[C,st,rt],no);for(let dt of[C,O])L([dt,tt,rt],[dt,st,rt],[dt,st,et],[dt,tt,et],ct)}let Q=E===oo&&F===Tn,$=Tn.at(-1);function W(C,O){let rt=O?tf:-.87,et=O?Fe:tf,st=0;for(let ct of C){let tt=Q&&!O&&ct===$,dt=tt?.765:.604,ht=ct-dt,mt=ct+dt,wt=tt?-.04:O?4.39:.72,bt=tt?2.76:O?6.47:2.38,Dt=tt?Mn:Ku,St=gt=>bt+(tt?0:.113*(1-gt*gt));U(st,ht,rt,et,0,Oo),U(ht,mt,rt,wt,0,ss),st=mt;for(let gt of[ht,mt])L([gt,0,wt],[gt,.19,wt],[gt,.19,bt],[gt,0,bt],zi),U(gt===ht?gt-.061:gt,gt===ht?gt:gt+.061,wt,bt,-.008,Dt);let oe=tt?1:6;for(let gt=0;gt<oe;gt++){let fe=2*gt/oe-1,ho=2*(gt+1)/oe-1,ie=ct+fe*dt,me=ct+ho*dt,Jt=St(fe),Qt=St(ho);L([ie,0,Jt],[me,0,Qt],[me,0,et],[ie,0,et],Oo),L([ie,-.008,Jt],[me,-.008,Qt],[me+.061*ho,-.008,Qt+.086],[ie+.061*fe,-.008,Jt+.086],Dt),L([ie,0,Jt],[me,0,Qt],[me,.19,Qt],[ie,.19,Jt],Mn),L([ie,.19,wt],[me,.19,wt],[me,.19,Qt],[ie,.19,Jt],tt?Ii:Zu),L([ie,.157,Jt-.085],[me,.157,Qt-.085],[me,.157,Qt],[ie,.157,Jt],Mn)}for(let gt of[ht,ct-.035,mt-.07])U(gt,gt+.07,wt,bt,.153,Mn);if(U(ht,mt,bt-.48,bt-.395,.149,Mn),U(ht,mt,wt,wt+.087,.147,Mn),tt){for(let gt of[ht+.085,ct+.06])U(gt,gt+.62,.2,2.2,.14,[106,74,56,14]),U(gt+.049,gt+.57,.95,2.15,.13,[61,71,78,15]);for(let gt of[ct-.12,ct+.085])U(gt,gt+.036,.86,1.37,.105,[198,157,87,13]);X(ht-.1,mt+.1,-.16,.042,-.21,Ql,.2)}else if(X(ht-.105,mt+.105,wt-.084,wt,-.105,O?Fi:no,.2),O){for(let gt of[ht-.093,mt+.016])X(gt,gt+.078,wt-.45,wt-.085,-.061,ss);X(ht,mt,wt-.25,wt-.19,-.039,Fi)}}U(st,E,rt,et,0,Oo)}W(D,!1),W(F,!0);let N=Q?$-1.3:E;if(Q?(X(0,$-.85,.04,.22,-.052,no),X($+.85,E,.04,.22,-.052,no)):X(0,E,.04,.22,-.052,no),!D.length)for(let C=0;C<6;C++){let O=.757+C*.409;U(0,E,O-.062,O+.21,-.014,no),X(0,E,O,O+.361,-.086,Oo)}if(Q){for(let C=0;C<6;C++){let O=.757+C*.409,rt=0;for(let et of Tn.slice(0,-1).concat([N+.724])){let st=et-.724;U(rt,st,O-.059,O+.34,-.014,no);let ct=Math.max(1,Math.round((st-rt)/.8));for(let tt=0;tt<ct;tt++){let dt=rt+(st-rt)*tt/ct;X(dt+.019,rt+(st-rt)*(tt+1)/ct-.018,O,O+.366,-.089,Oo)}rt=et+.724}}for(let C of Tn.slice(0,-1))U(C-.724,C+.724,2.591,3.151,-.014,no),X(C-.723,C+.723,2.644,3.166,-.072,Oo),X(C-.124,C+.124,2.566,2.824,-.102,Fi);for(let C of[4.29,11.89,15.63]){X(C-.135,C+.135,3.66,7.41,-.07,no);for(let O=0;O<9;O++){let rt=3.69+O*.389,et=O%2?.255:.454;X(C-et,C+et,rt,rt+.341,-.128,Oo)}}}for(let C of[0,E])for(let O=0;O<9;O++){let rt=3.69+O*.389,et=O%2?.55:.84;X(C===0?0:C-et,C===0?et:C,rt,rt+.344,-.081,ss)}for(let[C,O,rt,et]of[[3.25,.1,-.073,no],[3.35,.16,-.12,Fi],[3.51,.078,-.18,ss],[3.59,.064,-.103,Oo],[6.98,.075,-.075,ss],[7.37,.25,-.155,no],[7.62,.216,-.275,zi]])X(0,E,C,C+O,rt,et);X(-.38,E+.38,Fe-.1,Fe,-.38,zi,-.29),L([0,0,Fe-.096],[E,0,Fe-.096],[E+.29,-.29,Fe-.096],[-.29,-.29,Fe-.096],zi)}a((P,E,F)=>[P,E,F],oo,Tn,Tn),a((P,E,F)=>[oo-E,P,F],Mo,[1.84,5.92],[5.92]);let c=Array.from({length:5},(P,E)=>(E+.5)*oo/5);a((P,E,F)=>[oo-P,Mo-E,F],oo,c,c),a((P,E,F)=>[E,Mo-P,F],Mo,[2.22,5.94,9.62],[]);let u=5.17,h=9.96,d=[-.38,-.38,Fe],f=[oo+.38,-.38,Fe],p=[oo+.38,Mo+.38,Fe],m=[-.38,Mo+.38,Fe],b=[u,Mo/2,h],x=[oo-u,Mo/2,h];s(d,f,x,b,is),i(f,p,x,is),s(p,m,b,x,is),i(m,d,b,is);let v=Tn.at(-1);for(let P of[-1,1]){let E=v+1.11*P;s([v,-1.34,3.21],[E,-1.34,2.86],[E,0,2.86],[v,0,3.21],is),s([v,-1.34,3.21],[E,-1.34,2.86],[E,-1.34,2.79],[v,-1.34,3.14],Ii);for(let F of[E-.033,E+.033])s([F,-1.26,2.825],[F,0,2.825],[F,0,2.771],[F,-1.26,2.771],Ii),s([F,-.99,2.799],[F,0,2.14],[F,0,2.06],[F,-.99,2.719],Ii)}for(let P of[.108,oo-.108])for(let E=0;E<6;E++){let F=(D,L)=>[P+.067*Math.cos(D*Math.PI/3),-.199+.067*Math.sin(D*Math.PI/3),L];s(F(E,.157),F(E+1,.157),F(E+1,Fe),F(E,Fe),Ql)}if(t)for(let P of[.85,4.13,7.16,9.44,12.06,15.26]){let E=(F,D,L)=>[P+L*Math.cos(F*Math.PI/4),-.8+L*Math.sin(F*Math.PI/4),D];for(let F=0;F<8;F++)s(E(F,-.13,.19),E(F+1,-.13,.19),E(F+1,.77,.28),E(F,.77,.28),[125,86,62,14]),i(E(F,.77,.28),E(F+1,.77,.28),[P,-.8,.77],Mn);for(let F=0;F<31;F++){let D=F*2.4+P,L=.12+.32*Math.sin(D*2.27)**2,U=1.77-L+.21*Math.sin(P+F*4.71),X=($,W)=>[P+$*L*Math.cos(D)+W*Math.sin(D),-.8+$*L*Math.sin(D)-W*Math.cos(D),.75+$*(U-.75)],Q=F%3?[49,74,59,14]:[169,108,61,14];i(X(0,-.03),X(0,.03),X(1,0),Q);for(let $ of[-1,1])i(X(.13,0),X(.55,0),X(.82,$*.095),Q)}}let M=new Float32Array(n),R=new Uint32Array(M.buffer);for(let P=3;P<R.length;P+=5)R[P]=n[P];return M}var of=`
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
`;var fo=16271,Li="house-w336837167",a0="Волков-Плаза";function nf(e){return/^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(e)}function as(){return s0(c0(fo),205)}function c0(e){let t=[],n=[67,72,78],o=[49,51,56],s=[118,112,104],i=[185,183,174],a=[132,138,139],c=[85,111,121,5],u=[149,139,113,15],h=[106,126,128,11],d=(x,v,M,R,P)=>{let[E,F,D,L=14]=P;for(let[U,X,Q]of[x,v,M,M,R,x])t.push(U,X,Q,E|F<<8|D<<16|64+L<<24,e)};function f(x,v,M,R,P,E,F,D=F){let L=[x,M,P],U=[v,M,P],X=[v,R,P],Q=[x,R,P],$=[x,M,E],W=[v,M,E],N=[v,R,E],C=[x,R,E];d(L,U,W,$,F),d(U,X,N,W,F),d(X,Q,C,N,F),d(Q,L,$,C,F),d($,W,N,C,D),d(L,Q,X,U,o)}f(-32.8,19.86,-9.24,8.35,-.84,10.15,i,a),f(19.86,32.2,-2.36,8.35,-.84,9.78,n,a),f(-27,18,-7,7.85,10.15,12.76,n,a),f(-31.9,-22.3,-4.75,7.8,10.15,12.28,c,a),f(-33.05,32.4,8.36,8.85,-.8,.34,o),f(-24.4,-5.7,8.28,10.62,3.54,10.35,o,a);function p(x,v,M,R,P,E,F){let D=(v-x)/E;for(let L=0;L<E;L++){let U=x+L*D,X=U+D;d([X,M,R],[U,M,R],[U,M,P],[X,M,P],F),f(U-.034,U+.034,M-.04,M+.081,R,P,o)}for(let L of[R,P])f(x,v,M-.04,M+.106,L-.065,L+.065,o)}p(-32.86,32.24,8.49,.33,3.57,44,h),p(-32.86,-24.4,8.53,3.61,10.14,6,c),p(-23.99,-6.11,10.645,4.14,9.79,8,u),p(-5.69,32.25,8.52,3.63,9.76,25,c),p(-31.78,-22.46,7.84,10.2,12.23,7,c);for(let x of[2.67,6.85])f(-32.85,-24.42,8.5,8.62,x,x+.064,n),f(-5.65,32.25,8.5,8.62,x,x+.064,n);for(let x=0;x<=105;x++){let v=-32.7+x*.665;if(v>-24.5&&v<-5.58)continue;let M=v>-5.58&&v<18?3.55:.28,R=v<19.7?10.18:9.94,P=v>32.2?9.47:9.08;f(v-.036,v+.036,8.64,P,M,R,s)}f(32.16,37.04,-2.42,9.36,9.85,10.26,o,a),f(32.16,37.04,-2.49,-2.15,-.8,9.87,n),f(32.16,37.04,9.07,9.36,-.8,9.88,n),f(32.26,33.05,-2.12,9.02,-.8,9.85,c);for(let x=0;x<=7;x++){let v=-2.09+1.58*x;f(33.05,33.16,v-.044,v+.044,.1,9.85,s)}f(33.07,33.28,-2.15,9.04,2.7,2.92,o),f(33.21,33.28,1.71,5.25,.04,2.7,h);for(let x of[1.71,3.48,5.25])f(33.28,33.39,x-.058,x+.058,.02,2.7,o);for(let x of[3.26,3.7])f(33.39,33.46,x-.025,x+.025,.73,1.65,s);f(33.13,33.21,-2.15,9.04,6.72,6.81,n);for(let x of[3.65,9.87])f(-33.16,-32.8,-9.24,8.85,x,x+.26,o);f(-33.09,-32.84,-9.27,8.44,-.84,3.65,n),f(-33.04,-32.7,2.14,8.37,3.92,9.87,c);let m=new Float32Array(t),b=new Uint32Array(m.buffer);for(let x=3;x<m.length;x+=5)b[x]=t[x];return m}var rf=`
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
`;var l0="green-vlas-new",cs=[-409,162],f0=[-415,162],h0=[-477,165],sf={plots:[["paving",[[-391,110],[-379,110],[-378,129],[-391,129]]],["paving",[[-494,104],[-489,103],[-486,125],[-485,134],[-490,135]]],["lawn",[[-486,127],[-474,208],[-378,190],[-384,126],[-431,127],[-431,131],[-454,131],[-454,126]]],["paving",[[-398,156],[-382,156],[-380,177],[-398,176]]],["paving",Array.from({length:24},(e,t)=>[cs[0]+7*Math.cos(t*Math.PI/12),cs[1]+6*Math.sin(t*Math.PI/12)])],["paving",[[-458,124],[-384,124],[-383,129],[-429,130],[-430,135],[-456,135]]]],ways:[["paving",3.6,[[-486,167],h0,[-448,164],f0,cs,[-394,166],[-378,166]]],["paving",2.8,[[-482,133],h0,[-471,203],[-465,204],[-417,195],[-406,192],[-393,181],[-391,175]]],["paving",2.8,[[-475,210],[-471,203],f0]],["paving",2.6,[[-471,203],[-434,186],[-398,171]]],["paving",2.8,[[-482,133],[-448,149],f0]],["paving",2.6,[h0,[-435,134]]],["paving",2.7,[[-462,129],[-422,142],[-399,151],[-387,158]]],["paving",2.6,[[-444,134],[-417,157],cs]],["paving",3.1,[cs,[-402,147],[-397,128]]],["paving",2.6,[[-383,130],[-394,145],[-394,156]]],["paving",2.7,[[-486,133],[-482,133],[-462,129],[-449,134],[-435,134],[-422,130],[-397,128],[-380,127]]],["paving",2.6,[[-398,170],[-384,188]]]]};function Ju(e,t){for(let[,n,o]of sf.ways)for(let s=1;s<o.length;s++){let[i,a]=o[s-1],c=o[s][0]-i,u=o[s][1]-a,h=Math.min(1,Math.max(0,((e-i)*c+(t-a)*u)/(c*c+u*u)));if(Math.hypot(e-i-c*h,t-a-u*h)<n/2+.68)return!1}return(e+409)**2+(t-162)**2>65&&!(e>=-399&&t>155&&t<177)}var Qu=[[-469,174],[-461,172],[-450,169],[-437,169],[-425,169],[-465,193],[-455,193],[-443,193],[-432,191],[-420,188],[-411,187],[-398,182],[-387,185],[-469,182],[-458,183],[-447,180],[-437,179],[-426,176],[-414,176],[-405,176],[-481,145],[-469,145],[-463,151],[-453,155],[-441,158],[-428,159],[-461,137],[-451,139],[-440,140],[-429,140],[-418,137],[-409,136],[-400,134],[-392,134],[-433,151],[-422,150],[-412,148],[-405,141],[-389,145],[-387,151],[-474,157],[-464,159],[-456,160],[-445,146],[-401,153],[-422,181],[-385,179]].filter(([e,t])=>Ju(e,t));function af(e,t,n,o){if(e<2020||!t.includes(l0))return;let{plan:s,meta:i,groups:a}=n,c=[],u=[],h=new Map;function d(f,p){let m=a.find(v=>v.key===f);if(!m)return;let b=m.rows.filter(v=>o(v)[6]===l0);if(!b.length)return;let x=[];for(let[v,[M,R,P]]of p.entries()){let E=b[v%b.length],F=E;v>=b.length&&(F=i.count+c.push(E),x.push(F)),u.push({id:F,x:M,y:R,yaw:P,source:E})}x.length&&h.set(f,x)}d("garden-lime",Qu),d("garden-spruce",[[-462,187],[-452,181],[-440,177]]),d("park-seat",[[-467,167.2,0],[-430,160.4,Math.PI],[-449,166.8,0],[-423,165,0],[-460,161.6,Math.PI]]),d("park-light",[[-470,162],[-434,166.1],[-453,161.7],[-433,159.7],[-406,169],[-449,137]]);for(let[f,p,m,b]of[[29838,"spruce",-477,140],[32975,"tilia",-396,134],[35146,"tilia",-402,167.5]])f<=i.count&&o(f)[0]===p&&u.push({id:f,source:f,x:m,y:b});return{count:i.count+c.length,publicId:f=>f>i.count?c[f-i.count-1]:f,plan:{...s,gardens:{...s.gardens,[l0]:sf}},groups:a.map(f=>h.has(f.key)?{...f,rows:f.rows.concat(h.get(f.key))}:f),apply(f,p){for(let{id:m,x:b,y:x,yaw:v,source:M}of u){let R=m*16;m!==M&&f.copyWithin(R,M*16,M*16+16),f[R]=b,f[R+1]=x,f[R+2]=p.level(b,x),v!==void 0?f[R+3]=v:m!==M&&(f[R+3]+=m*2.39996%(Math.PI*2))}}}}(()=>{let e=$1("yaroslavl");var t;function n(r){t=r}function o(r){let l=document.getElementById(r);if(!l)throw new Error(`Missing element ${r}`);return l}var s=r=>o(r),i=r=>o(r),a=r=>o(r),c=r=>o(r),u=document.documentElement,h=(r,l,g)=>Math.max(l,Math.min(r,g)),d=r=>r.toLocaleString("ru-RU",{maximumFractionDigits:1}),f=(r,l)=>r.setAttribute("aria-pressed",String(l)),p=(r,l)=>{r.setAttribute("aria-label",l),r.title=l},m=JSON.parse(o("edition").textContent??""),b=m.calendar,x=b.length-1;function v(r,l,g){let y=document.createElement(r);return l!==void 0&&(y.textContent=l),g&&(y.className=g),y}function M(r){let l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.setAttribute("aria-hidden","true");let g=document.createElementNS(l.namespaceURI,"use");return g.setAttribute("href",`#i-${r}`),l.append(g),l}function R(r,l,g){let y=v("a",l);y.href=g,y.target="_blank",y.rel="noopener noreferrer",r.append(y)}function P(r,l){r.replaceChildren();for(let g of new Set(l)){let[y,w]=m.sources[g];R(r,y,w)}}function E(r){let l=0;for(let g=1;g<b.length;g++)Math.abs(b[g]-r)<Math.abs(b[l]-r)&&(l=g);return l}function F(r,l){r.max=String(x),r.value=String(l),r.setAttribute("aria-valuetext",`${String(b[l])} год`),r.style.setProperty("--fill",`${100*l/x}%`)}function D(r,l){return`data:${l};base64,${o(`asset-${r}`).textContent}`}function L(r){if(!Object.hasOwn(m.assets,r))throw new Error("Unknown asset");return m.offline?D(r,r.endsWith(".webp")?"image/webp":r.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${m.path+r}?v=${m.assets[r].slice(0,16)}`}var U=r=>L(`model-${r}.webp`),X=1024*1024;function Q(r){if(!r)throw new Error("Damaged or missing asset")}async function $(r,l,g,y){let w=r.getReader(),A=[],k=0;try{for(;;){g.throwIfAborted();let{value:z,done:S}=await w.read();if(S)break;if(k+=z.byteLength,k>l)throw new Ct("SIZE","integrity",{bytes:k});y?.(z.byteLength),A.push(z)}}finally{await w.cancel()}let T=new Uint8Array(k),I=0;for(let z of A)T.set(z,I),I+=z.byteLength;return T.buffer}async function W(r,l,g){l.throwIfAborted(),Q(Object.hasOwn(m.assets,r));let y=8*X,w;if(m.offline){let T=o(`asset-${r}`).textContent;Q(T&&T.length<=y*4/3),w=yn(T)}else{let T=await fetch(L(r),{signal:l});w=await $(di(T,r,m.assets[r]),y,l,g)}let A={asset:r,expectedVersion:m.assets[r].slice(0,16),bytes:w.byteLength,status:m.offline?void 0:200},k=await crypto.subtle.digest("SHA-256",w).catch(()=>{throw new Ct("CRYPTO","integrity",A)});if(Array.from(new Uint8Array(k),T=>T.toString(16).padStart(2,"0")).join("")!==m.assets[r])throw new Ct("HASH","integrity",A);if(l.throwIfAborted(),r.endsWith(".webp"))return w;try{let T=new Blob([w]).stream().pipeThrough(new DecompressionStream("gzip"));return await $(T,20*X,l)}catch(T){throw l.throwIfAborted(),No(T,"GZIP_STREAM","unpack",A)}}async function N(r,l,g,y){g?.throwIfAborted();let w=new AbortController,A=()=>w.abort();g?.addEventListener("abort",A,{once:!0});let k=!1,T=0,I=Hl(l&&!m.offline?r:"",()=>{k=!0,A()},z=>{T+=z,y?.(z)});try{if(l)return await W(r,w.signal,I.received);let z;if(m.offline)z=new Blob([yn(o(`asset-${r}`).textContent??"")]).stream();else{let S=await fetch(L(r),{signal:w.signal});if(!S.ok||!S.body)throw new Error("Unavailable resource");z=S.body}return await new Response(z.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(z){throw g?.throwIfAborted(),l?No(z,k?"TIMEOUT":"FETCH","fetch",{asset:r,expectedVersion:m.assets[r]?.slice(0,16),bytes:T}):z}finally{I.close(),g?.removeEventListener("abort",A)}}function C(r,l){return N(r,!0,l)}function O(r,l,g){let y=r==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(r),w=!!(m.city&&y&&crypto.subtle);return N(r,w,l,g)}async function rt(r){let l=await O(r);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(l))}var et,st;function ct(){return st||(st=rt("profiles.bin").then(r=>{if(r.objects.length!==m.count+1)throw new Error("Inconsistent index");for(let[l,g]of Object.entries(m.sites))if(r.objects[g.row]?.[0]!==l)throw new Error("Inconsistent object");for(let[l,g]of Object.entries(r.redirects))if(!r.objects[Number(l)]||!r.objects[g]||r.redirects[g])throw new Error("Inconsistent replacement");return et=r,r}).catch(r=>{throw st=void 0,r})),st}function tt(r){let l=et.objects[r];if(!l)throw new Error("Unknown object");return l}function dt(r){let l=tt(r)[7];return l?et.groups[l]:[r]}function ht(r,l){let g=tt(r),y=et.gaps[r];return g[1]<=l&&l<g[2]&&!(y&&y[0]<=l&&l<y[1])}function mt(r,l){if(!r)return;let g=b[l];return dt(et.redirects[r]??r).find(y=>ht(y,g))}function wt(r,l){if(!m.city||m.count+r.length!==m.city.count)throw new Error("Unregistered city extension");if(et.objects.length!==m.city.count+1){if(et.objects.length!==m.count+1||Object.keys(l).some(g=>Object.hasOwn(et.houses,g)))throw new Error("Conflicting city extension");et={...et,objects:et.objects.concat(r),houses:{...et.houses,...l}}}}function bt(r,l){let{count:g,size:y,parts:w}=Na(r),A=Math.max(...y),k=new Float32Array(7*(g+6)),T=0;for(let{rgbm:I,points:z}of w)for(let S=0;S<z.length;S+=3){for(let _=0;_<3;_++)k[T++]=(z[S+_]/32767.5-1)*y[_]/A;for(let _=0;_<4;_++)k[T++]=(I>>>_*8&255)/255}for(let[I,z]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])k.set([I,z,-y[2]/A-.002,0,0,0,-1],T),T+=7;return{vertices:k,count:g,angle:l}}async function Dt(r){if(Object.hasOwn(et.houses,r)){let g=et.houses[r][9],y=await rt(typeof g=="number"?`houses-${g}.bin`:g);if(!Object.hasOwn(y,r))throw new Error("Model missing from pack");return bt(yn(y[r]),-25)}let l=await O(`mesh-${r}.bin`);return bt(l,m.models[r].view)}function St(r){return[Math.sin(r.yaw),Math.cos(r.yaw),Math.sin(r.pitch),Math.cos(r.pitch)]}function oe(r,l,g,y){let[w,A,k,T]=St(y),I=r.vertices,z=1/0,S=-1/0,_=-1/0,G=1/0;for(let j=0;j<r.count*7;j+=7){let J=I[j],H=I[j+1],it=I[j+2],Z=A*J-w*H,nt=(w*J+A*H)*k+it*T;z=Math.min(z,Z),S=Math.max(S,Z),_=Math.max(_,nt),G=Math.min(G,nt)}let V=Math.min(.81*l/Math.max(.3,S-z),.78*g/Math.max(.38,_-G))*y.zoom;return[2*V/l,2*V/g,-(z+S)*V/l,-(G+_)*V/g]}var gt=`#version 300 es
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
}`,fe=`#version 300 es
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
}`;function ho(r,l){function g(S){let _=l.createProgram();if(!_)throw new Error("Program");for(let[G,V]of[[l.VERTEX_SHADER,gt],[l.FRAGMENT_SHADER,S]]){let j=l.createShader(G);if(!j)throw new Error("Shader");if(l.shaderSource(j,V),l.compileShader(j),!l.getShaderParameter(j,l.COMPILE_STATUS))throw new Error(l.getShaderInfoLog(j)??"Shader");l.attachShader(_,j),l.deleteShader(j)}if(l.linkProgram(_),!l.getProgramParameter(_,l.LINK_STATUS))throw new Error("Could not link shaders");return{prog:_,basis:l.getUniformLocation(_,"basis"),scale:l.getUniformLocation(_,"scale"),pass:l.getUniformLocation(_,"shadowPass")}}let y=g(`#version 300 es
precision highp float;
void main(){}`),w=g(fe),A=l.createFramebuffer(),k=l.createTexture(),T=l.createBuffer();if(!A||!k||!T)throw new Error("Graphics allocation");let I=Math.min(1536,l.getParameter(l.MAX_TEXTURE_SIZE));l.bindTexture(l.TEXTURE_2D,k),l.texImage2D(l.TEXTURE_2D,0,l.DEPTH_COMPONENT24,I,I,0,l.DEPTH_COMPONENT,l.UNSIGNED_INT,null);for(let S of[l.TEXTURE_MAG_FILTER,l.TEXTURE_MIN_FILTER])l.texParameteri(l.TEXTURE_2D,S,l.LINEAR);for(let S of[l.TEXTURE_WRAP_S,l.TEXTURE_WRAP_T])l.texParameteri(l.TEXTURE_2D,S,l.CLAMP_TO_EDGE);if(l.texParameteri(l.TEXTURE_2D,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_COMPARE_FUNC,l.LEQUAL),l.bindFramebuffer(l.FRAMEBUFFER,A),l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,k,0),l.drawBuffers([l.NONE]),l.readBuffer(l.NONE),l.checkFramebufferStatus(l.FRAMEBUFFER)!==l.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");l.bindFramebuffer(l.FRAMEBUFFER,null),l.enable(l.DEPTH_TEST),l.bindBuffer(l.ARRAY_BUFFER,T);for(let[S,_,G]of[[0,3,0],[1,4,12]])l.enableVertexAttribArray(S),l.vertexAttribPointer(S,_,l.FLOAT,!1,28,G);let z;return{kind:"webgl2",upload(S){z=S,l.bufferData(l.ARRAY_BUFFER,S.vertices,l.STATIC_DRAW)},render(S){let{width:_,height:G}=r,V=St(S);l.bindTexture(l.TEXTURE_2D,null),l.useProgram(y.prog),l.uniform1i(y.pass,1),l.uniform4fv(y.basis,V),l.bindFramebuffer(l.FRAMEBUFFER,A),l.viewport(0,0,I,I),l.clear(l.DEPTH_BUFFER_BIT),l.drawArrays(l.TRIANGLES,0,z.count),l.bindFramebuffer(l.FRAMEBUFFER,null),l.bindTexture(l.TEXTURE_2D,k),l.useProgram(w.prog),l.uniform1i(w.pass,0),l.uniform4fv(w.basis,V),l.uniform4fv(w.scale,oe(z,_,G,S)),l.viewport(0,0,_,G),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT|l.DEPTH_BUFFER_BIT);let j=S.pitch>0?z.count+6:z.count;l.drawArrays(l.TRIANGLES,0,j)}}}function ie(r){let l=r.getContext("2d");if(!l)throw new Error("Missing renderer");let g,y;return{kind:"canvas2d",upload(w){g=w,y=new Float32Array(3*w.count)},render(w){let[A,k,T,I]=St(w),{width:z,height:S}=r,_=l.createImageData(z,S),G=new Float32Array(z*S).fill(1/0),[V,j,J,H]=oe(g,z,S,w),it=g.vertices,Z=y;for(let nt=0,ot=0;nt<g.count*7;nt+=7,ot+=3){let at=A*it[nt]+k*it[nt+1];Z[ot]=(1+J+V*(k*it[nt]-A*it[nt+1]))*.5*z,Z[ot+1]=(1-H-j*(T*at+I*it[nt+2]))*.5*S,Z[ot+2]=I*at-T*it[nt+2]}for(let nt=0,ot=3;nt<Z.length;nt+=9,ot+=21){let at=Z[nt],lt=Z[nt+1],kt=Z[nt+2],Mt=Z[nt+3]-at,ce=Z[nt+4]-lt,Bt=Z[nt+5]-kt,Y=Z[nt+6]-at,ut=Z[nt+7]-lt,yt=Z[nt+8]-kt,Pt=Mt*ut-ce*Y;if(Math.abs(Pt)<.01)continue;let It=Math.max(0,Math.floor(Math.min(at,Z[nt+3],Z[nt+6]))),At=Math.min(z-1,Math.ceil(Math.max(at,Z[nt+3],Z[nt+6]))),Ut=Math.max(0,Math.floor(Math.min(lt,Z[nt+4],Z[nt+7]))),Ot=Math.min(S-1,Math.ceil(Math.max(lt,Z[nt+4],Z[nt+7]))),he=(Bt*ut-ce*yt)/Pt*V*z/2,po=(Mt*yt-Bt*Y)/Pt*j*S/2,Sn=255*(.66+.48*Math.max(0,(.59*he+.61*po+.53)/Math.sqrt(he*he+po*po+1))),Is=it[ot]*Sn,Ko=it[ot+1]*Sn,Zo=it[ot+2]*Sn;for(let Ro=Ut;Ro<=Ot;Ro++)for(let Jo=It;Jo<=At;Jo++){let uc=Jo+.5-at,dc=Ro+.5-lt,zs=(uc*ut-dc*Y)/Pt;if(zs<0||zs>1)continue;let ra=(Mt*dc-ce*uc)/Pt;if(ra<0||ra+zs>1)continue;let Fn=z*Ro+Jo,pc=kt+Bt*zs+yt*ra;G[Fn]<=pc||(G[Fn]=pc,_.data[4*Fn]=Is,_.data[4*Fn+1]=Ko,_.data[4*Fn+2]=Zo,_.data[4*Fn+3]=255)}}l.putImageData(_,0,0)}}}var me=class{surface=o("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=o("viewer");spin=o("spin");preview=a("still");chooser=o("viewer-choice");constructor(){s("closer").onclick=()=>this.scale(1.17),s("farther").onclick=()=>this.scale(1/1.17),s("initial").onclick=()=>this.reset(),s("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},s("district").onclick=()=>this.show(!0),s("places").onclick=()=>this.show(!0),o("place-note").textContent=m.places.caption,s("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(o("model-area")),this.bind()}bind(){let r=this.surface;r.onpointerdown=l=>{l.button===0&&(r.setPointerCapture(l.pointerId),this.pointers.set(l.pointerId,{x:l.clientX,y:l.clientY}))},r.onpointermove=l=>{let g=this.pointers.get(l.pointerId);if(!g)return;let y={x:l.clientX,y:l.clientY};if(this.pointers.size===1)this.view.yaw+=(y.x-g.x)*.011,this.view.pitch=h(this.view.pitch+(y.y-g.y)*.009,-.18,1.53),this.requestDraw();else{let w=[...this.pointers.values()].find(A=>A!==g);w&&this.scale(Math.hypot(y.x-w.x,y.y-w.y)/Math.max(1,Math.hypot(g.x-w.x,g.y-w.y)))}this.pointers.set(l.pointerId,y)},r.onpointercancel=r.onpointerup=r.onlostpointercapture=l=>{this.pointers.delete(l.pointerId)},r.onwheel=l=>{l.preventDefault(),this.scale(Math.exp(-h(l.deltaY,-150,150)*.002))},r.onkeydown=l=>{if(l.key==="ArrowLeft")this.view.yaw-=.22;else if(l.key==="ArrowRight")this.view.yaw+=.22;else if(l.key==="ArrowDown")this.view.pitch=h(this.view.pitch+.14,-.18,1.53);else if(l.key==="ArrowUp")this.view.pitch=h(this.view.pitch-.14,-.18,1.53);else if(l.key==="+"||l.key==="=")this.scale(1.17);else if(l.key==="-")this.scale(1/1.17);else if(l.key==="Home")this.reset();else return;l.preventDefault(),this.requestDraw()},r.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let r=this.surface.cloneNode(!1);this.surface.replaceWith(r),this.surface=r,this.bind(),this.engine=ie(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let r=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(r)try{this.engine=ho(this.surface,r)}catch{this.fallback()}else this.engine=ie(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(r){this.view.zoom=h(this.view.zoom*r,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let r=this.surface,l=this.engine.kind==="webgl2"?28e5:134e4,g=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(l/(r.clientWidth*r.clientHeight))),y=Math.round(r.clientWidth*g),w=Math.round(r.clientHeight*g);r.width!==y&&(r.width=y),r.height!==w&&(r.height=w),this.engine.render(this.view),r.dataset.angle=this.view.yaw.toFixed(5),r.dataset.zoom=this.view.zoom.toFixed(3)}))}show(r){this.contextView=r;let l=r||!this.mesh;this.surface.hidden=l,o("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",l),this.preview.hidden=!l;let g=r&&m.places.entries.includes(this.key);this.container.classList.toggle("places",g),o("place-note").hidden=!g,g?(this.preview.src=L("landmarks.webp"),this.preview.alt=m.places.alt,this.spin.textContent=""):r?(this.preview.src=L(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(m.districts[this.key])} год`):(l&&(this.preview.alt="Модель на нейтральном фоне",m.models[this.key]?this.preview.src=U(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),f(s("district"),r&&!g),f(s("places"),g),f(s("rotate"),!r)}failed=!1;async set(r,l,g){this.study=l,this.row=g;let y=++this.revision;this.key=r,this.mesh=void 0;let w=Object.hasOwn(m.districts,r),A=m.places.entries.includes(r);this.failed=!1,s("district").hidden=!w,s("places").hidden=!A,this.chooser.hidden=!w&&!A,this.preview.onerror=()=>{y===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(w&&this.contextView&&!this.container.classList.contains("places"));try{let k=l?l(r,g):await Dt(r);if(this.revision!==y)return;this.init().upload(k),this.mesh=k,this.surface.dataset.key=r,this.reset(),this.show(this.contextView)}catch{this.revision===y&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(r){this.container.classList.toggle("wide",r);for(let l of c("story").querySelectorAll(".top, .story-track, .locator, #story-text"))l.inert=r;p(s("screen"),r?"Свернуть модель":"Развернуть модель"),s("screen").replaceChildren(M(r?"close":"expand")),r&&s("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Jt=0,Qt=-1,uo=0,ls=0,kn="",An=new me,Ne=c("story"),$o=i("history"),Kn=0;function u0(r){let l=b.findIndex(y=>y>=r[1]&&y<r[2]),g=l;if(l>=0)for(;g<x&&b[g+1]<r[2];)g++;return[l,g]}function ji(r,l){let[g,y]=u0(r);return g<0?l:h(l,g,y)}function qi(){let r=x0();if(kn)r.set("object",kn);else if(Jt){let l=tt(Jt)[0];r.set("object",m.sites[l]?l:String(Jt)),r.set("year",String(b[Qt]))}return r}function d0(r){let l=o("related"),g=o("related-links");l.hidden=r.length===0,g.replaceChildren();for(let y of r){let w=v("button",m.models[y].name);w.dataset.target=y,w.append(M("right")),w.onclick=()=>{p0(y)},g.append(w)}}function p0(r,l=Rt[Ft]){return Object.hasOwn(m.essays,r)?b0(r):Zn(m.sites[r].row,l,!0)}function m0(){c("directory").open&&c("directory").close(),o("share-state").replaceChildren(),s("share").hidden=m.offline,p(s("share"),"Скопировать ссылку"),Rn("story"),o("notes").scrollTop=0,o("story-body").scrollTop=0}async function b0(r){let l=m.essays[r],g=Jn();t?.stop();try{if(await ct(),Ho!==g)return;++uo,clearTimeout(Kn),Jt=0,ls=0,Qt=-1,kn=r,Ne.classList.add("essay"),o("order-action").hidden=!0,s("city-focus").hidden=!0,o("story-type").textContent=l.category,o("story-title").textContent=m.models[r].name,o("duration").textContent="Иллюстрация вне карты",o("fact").textContent=l.lead,o("dimensions").textContent="",o("approximation").textContent=l.note,o("phases").hidden=!0,o("phases").replaceChildren();let y=o("essay-text");y.replaceChildren(),y.hidden=!1;for(let[w,A]of l.sections)y.append(v("h3",w),v("p",A));d0(l.related),o("accuracy").open=!0,P(o("references"),[...l.sections.flatMap(([,,w])=>w),...m.places.entries.includes(r)?m.places.references:[]]),m0(),Xo(qi()),An.set(r)}catch{if(Ho!==g)return;c("directory").open?o("count").textContent=En:y0(En)}}function fs(r,l){if(b[l]>=2020&&r===fo&&tt(r)[0]===Li)return as;if(b[l]>=2020&&r===To&&tt(r)[0]===Di)return _i;if(b[l]<2026&&je.has(tt(r)[0]))return Oc}function g0(r,l){kn="",s("city-focus").hidden=!m.city,Ne.classList.remove("essay"),o("essay-text").hidden=!0,o("essay-text").replaceChildren();let g=tt(r),y=g[0],w=m.models[y],[A,k,T]=pf(g),I=fs(r,l),z=I===_i,S=m.sites[y]?"Архитектура и памятники":g[6]==="survey"?"По контуру карты":m.landscape[g[6]]?.[2]??Ci[g[6]][0];o("story-type").textContent=`${S} · № ${r}`,o("story-title").textContent=z?r0:I===as?a0:tr(g),d0(m.related[y]??[]),o("fact").textContent=A,o("approximation").textContent=k,o("duration").textContent=`В модели ${T0(g)}`,o("dimensions").textContent=w?`Габариты модели ${w.size.map(d).join(" × ")} м.`:"";let _=o("references");if(P(_,T),g[8]){let Z={n:"node",r:"relation",w:"way"}[g[8][0]];Z&&R(_,`Место на OpenStreetMap · ${g[8]}`,`https://www.openstreetmap.org/${Z}/${g[8].slice(1)}`)}z&&(o("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",o("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.",R(_,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),R(_,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/")),I===as&&(o("fact").textContent="Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.",o("approximation").textContent="Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.",o("duration").textContent="Современный облик в атласе с 2020 года.",R(_,"Архитектурное бюро ДК · фотографии и план","https://www.dainov-dk.ru/ru/projects/39"));let G=o("phases");G.replaceChildren();let V=dt(r);if(G.hidden=V.length<2,!G.hidden)for(let Z of V){let nt=tt(Z),ot=v("button",String(nt[1]));p(ot,`${tr(nt)} · ${nt[1]}`),f(ot,r===Z),ot.onclick=()=>{Zn(Z,E(nt[1]),!0)},G.append(ot)}let j=s("first"),J=s("last"),[H,it]=u0(g);j.hidden=H<0,J.hidden=it<0||it===H,j.hidden||(j.textContent=`Первый · ${b[H]}`),J.hidden||(J.textContent=`Последний · ${b[it]}`),j.onclick=()=>{Go(H)},J.onclick=()=>{Go(it)},ls=r,An.set(y,fs(r,l),r)}function Vi(r){F($o,r),s("prior").disabled=r<=0,s("following").disabled=r>=x}async function Go(r,l=Jt){if(!l||!Ne.open)return;clearTimeout(Kn);let g=++uo,y=h(r,0,x),w=b[y];Vi(y),o("order-action").hidden=!0;let A=mt(l,y),k=A??l;s("city-focus").disabled=!0,o("visibility").textContent=`Карта ${w} года…`;try{let T=await t.inspect(k,y);if(g!==uo||!Ne.open)return;if(!T)throw new Error("Cannot display this date");s("city-focus").disabled=!1;let I=ji(tt(k),y);if(o("city-focus-label").textContent=I===y?"Показать на 3D-карте":`Показать на 3D-карте · ${b[I]} год`,(ls!==k||An.study!==fs(k,y))&&g0(k,y),o("order-action").hidden=!A||!Gl(m,et,k),Jt=k,Qt=y,p(s("share"),"Скопировать ссылку"),o("share-state").textContent="",Xo(qi()),A)o("visibility").textContent=`${w} год · объект на 3D-карте`;else{let z=dt(k),S=w<tt(z[0])[1],_=w>=tt(z[z.length-1])[2];o("visibility").textContent=S?`В ${w} году объекта ещё нет.`:_?`В ${w} году этого объекта уже нет.`:`В ${w} году на этом месте перерыв между постройками.`}}catch{if(g!==uo)return;o("visibility").textContent=En,Qt>=0&&Vi(Qt),s("city-focus").disabled=Qt<0}}async function Zn(r,l,g=!1){let y=Jn();t?.stop();try{if(await ct(),Ho!==y)return;r=et.redirects[r]??r;let w=tt(r),A=l;if(A<0&&(A=Rt[Ft]),g&&(A=ji(w,A)),Ho!==y)return;(!Ne.open||kn)&&(Jt=r,Qt=A,g0(r,A)),m0(),await Go(A,r)}catch{if(Ho!==y)return;c("directory").open?o("count").textContent=En:y0(En)}}function lf(r){s("city-focus").onclick=()=>{if(!Jt||Qt<0)return;let l=Jt,g=ji(tt(l),Qt);Ne.addEventListener("close",()=>r(l,g),{once:!0}),Ne.close()},Ne.addEventListener("cancel",l=>{An.expanded()&&(l.preventDefault(),An.expand(!1))}),Ne.addEventListener("close",()=>{Ne.open||(t?.stop(),uo++,Jn(),clearTimeout(Kn),An.close(),kn="",Ne.classList.remove("essay"),Jt=0,ls=0,Qt=-1,Xo())}),$o.oninput=()=>{let l=$o.valueAsNumber;uo++,t?.stop(),s("city-focus").disabled=!0,Vi(l),o("visibility").textContent=`Год ${b[l]}`,clearTimeout(Kn),Kn=window.setTimeout(()=>{Go(l)},90)},$o.onchange=()=>{Go($o.valueAsNumber)},s("prior").onclick=()=>{Go($o.valueAsNumber-1)},s("following").onclick=()=>{Go($o.valueAsNumber+1)},s("share").onclick=async()=>{let l=uo,g=qi(),y=location.origin+location.pathname+"#"+g.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(y),l!==uo)return;o("share-state").textContent="Ссылка на этот объект скопирована.",p(s("share"),"Ссылка скопирована")}catch{if(l!==uo)return;let w=o("share-state"),A=v("input");A.value=y,A.readOnly=!0,A.setAttribute("aria-label","Ссылка на объект"),w.replaceChildren(A),A.focus(),A.select()}}}var Rt={a:0,b:x},Ft="b",Ho=0;function Jn(){return++Ho}function Qn(r,l,g){b.includes(r)&&b.includes(l)&&(Rt.a=E(r),Rt.b=E(l)),Ft=g}var En="Не удалось загрузить данные. Попробуйте ещё раз.";function Rn(r){t?.stop(),Ho++;let l=c(r);l.open||l.showModal()}function y0(r){_e(r)}function x0(){let r=b[Rt.a],l=b[Rt.b],g=new URLSearchParams;return g.set("compare",`${r},${l}`),Ft==="a"&&g.set("active","a"),t?.save(g),g}function Xo(r=x0()){let l=`#${r.toString().replaceAll("%2C",",")}`;!m.offline&&location.hash!==l&&history.replaceState(null,"",l)}function v0(r){let l=m.timeline[0];for(let g of m.timeline){if(g[0]>r)break;l=g}return l}function w0(r){return t.choose(h(r,0,x))}function M0(){o("dates-side").textContent=`3D-карта · ${b[Rt[Ft]]}`;let r=i("jump");r.value=String(b[Rt[Ft]]),o("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let l=o("event-list");l.replaceChildren();let g;for(let[y,w]of m.timeline){let A=v("button");A.append(v("b",String(y)),v("span",w)),A.onclick=()=>{c("events").close(),w0(E(y))},y<=b[Rt[Ft]]&&(g=A),l.append(A)}g?.setAttribute("aria-current","true"),Rn("events"),o("events").querySelector(".dialog-body")?.scrollTo(0,0)}function ff(){i("jump").oninput=()=>{let r=i("jump").valueAsNumber;o("nearest").textContent=Number.isFinite(r)&&r>=1010&&r<=2026?`Откроется карта ${b[E(r)]} года.`:"Выберите год с 1010 по 2026."},o("go").onsubmit=r=>{r.preventDefault();let l=E(i("jump").valueAsNumber);c("events").close(),w0(l)}}var Ci={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},tr=r=>et.houses[r[0]]?.[0]??(r[6]==="lyceum"?"Демидовский лицей":m.models[r[0]]?.name??"Объект"),T0=r=>r[2]>2026?`с ${r[1]} года`:`${r[1]}–${r[2]-1}`,Bi=r=>r.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),hf=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),k0={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},uf={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function df(){let r=new Map;return et.objects.forEach((l,g)=>{!l||!Object.hasOwn(m.landscape,l[6])||(r.has(l[6])||r.set(l[6],[]),r.get(l[6]).push(g))}),r}function pf(r){let l=r[0],g=et.houses[l],y=m.landscape[r[6]];if(y)return[y[2],y[3],y[4]];if(m.stories[l])return m.stories[l];if(g){let[,T,I,z,S,_,G,V,j]=g,J={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(S?V==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+I+(G?" по данным карты":" по оценке")+". Высота стен "+d(T)+" м"+(_?" по данным карты":" по расчёту")+". Крыша "+(J[z]??z)+(j?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",V]]}let[,w,A]=Ci[r[6]],k=r[6]==="tree"||r[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[w,k,A]}var hs="sites",us=36,Ni=0,A0=new Map;function mf(r,l){let g=A0.get(r);if(g)return g;let y=Bi([tr(l),l[0],l[8],Ci[l[6]]?.[0],m.landscape[l[6]]?.[2],k0[l[0]],uf[l[7]]].join(" "));return A0.set(r,y),y}function E0(r,l,g,y){let w=v("button",void 0,"item");if(m.models[r]){let k=v("img");k.alt="",k.width=132,k.height=88,k.loading="lazy",k.src=U(r),w.append(k)}else w.append(v("span",`№ ${y}`,"overline"));let A=v("span",l,"name");return A.append(v("small",g)),w.append(A,M("right")),w}function bf(r,l){if(typeof r=="string"){let k=E0(r,m.models[r].name,m.essays[r].category);return k.dataset.essay=r,k.onclick=()=>{p0(r)},k}let g=tt(r),y=fs(r,l),w=y===_i?r0:y===as?a0:tr(g),A=E0(g[0],w,`${T0(g)} · № ${r}`,r);return A.dataset.row=String(r),A.onclick=()=>{Zn(r,l,!0)},A}async function ds(r=!0){let l=++Ni,g=Rt[Ft],y=hs,w=o("rows"),A=o("count");s("more").hidden=!0,r&&(us=36,o("matches").scrollTop=0,w.replaceChildren());for(let k of document.querySelectorAll("[data-filter]"))f(k,k.dataset.filter===hs);A.textContent="Открываем каталог…";try{await ct();let k=et;if(l!==Ni||!c("directory").open)return;let T=Bi(i("search").value),I=T&&/^\d+$/.test(T)?Number(T):0,z=T.split(" ").filter(Boolean).map(ot=>hf.get(ot)??ot),S=ot=>z.every(at=>ot.includes(at)),_=[],G=b[g]<2020?null:ef(T)&&k.objects[To]?.[0]===Di?To:nf(T)&&k.objects[fo]?.[0]===Li?fo:null,V=ot=>{if(k.redirects[ot]){if(!I)return;ot=k.redirects[ot]}let at=k.objects[ot];if(at&&!(y==="frame"&&!ht(ot,b[g]))&&!(I&&ot!==(k.redirects[I]??I))){if(!I&&z.length){let lt=mf(ot,at);if(!S(lt)&&ot!==G)return}_.push(ot)}},j=z.length>0&&!I,J=(ot,at)=>tt(ot)[1]-tt(at)[1];if(y==="sites"&&!I){for(let{row:ot}of Object.values(m.sites))V(ot);if(G&&V(G),z.length){let ot=new Set;for(let[at,lt]of df())for(let kt of lt){let Mt=at+"/"+tt(kt)[0];ot.has(Mt)||(ot.add(Mt),V(kt))}}j&&_.sort(J)}else if(I)V(I);else{for(let at=1;at<k.objects.length;at++)V(at);let ot=at=>{let lt=tt(at);return m.sites[lt[0]]?0:lt[6]==="survey"?1:lt[6]==="grove"?3:2};_.sort((at,lt)=>{let kt=ot(at);return kt-ot(lt)||(j&&kt===0?J(at,lt):0)})}let H=y==="frame"||I?[]:Object.keys(m.essays).filter(ot=>S(Bi([m.models[ot].name,m.essays[ot].category,k0[ot]].join(" ")))),it=j&&y==="sites"?[..._,...H]:[...H,..._],Z=it.length;A.textContent=Z?`Найдено ${d(Z)}${y==="frame"&&g>=0?` · ${b[g]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let nt=document.createDocumentFragment();for(let ot of it.slice(0,us))nt.append(bf(ot,g));w.replaceChildren(nt),s("more").hidden=Z<=us}catch{l===Ni&&(A.textContent=En)}}function R0(r=""){hs="sites";let l=i("search");l.value=r,Rn("directory"),ds()}function gf(){s("locate").onclick=()=>R0(),i("search").oninput=()=>{ds()},s("more").onclick=()=>{us+=36,ds(!1)};for(let r of document.querySelectorAll("[data-filter]"))r.onclick=()=>{hs=r.dataset.filter??"sites",ds()}}var Ui=["map","walk","run","fly"],P0=Ui.slice(1),S0=6,F0=1500;function ae(r){return r.mode==="walk"||r.mode==="run"}function I0(r,l=!1){return r.mode==="run"||l?5:2.9}var er={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Oi(r,l){return{...er,tilt:r<l*.8?47:er.tilt}}var or=Math.PI/180,ps=r=>Math.sin(or*r),ms=r=>Math.cos(or*r);function nr(r,l){let[g,y]=l.origin,[w,A]=l.grid;return r.x=h(r.x,g+6,g+(w-1)*l.cell-6),r.y=h(r.y,y+6,y+(A-1)*l.cell-6),r.heading=(r.heading%360+540)%360-180,r.tilt=h(r.tilt,r.mode==="map"?12:-77,ae(r)?74:90),r.distance=r.mode==="fly"?h(r.distance,S0,F0):h(r.distance,18,7200),r}function $i(r,l,g=er){let y=r?.split(",");if(!y||y.length!==6||!y.every(_=>/^-?\d{1,5}(\.\d{1,4})?$/.test(_)))return{...g};let[w,A,k,T,I,z]=y.map(Number),S=Ui[z];return S?nr({x:w,y:A,distance:k,heading:T,tilt:I,mode:S},l):{...g}}function bs(r){return[r.x,r.y,r.distance,r.heading,r.tilt,Ui.indexOf(r.mode)].map(l=>Math.round(l*100)/100).join(",")}function gs(r,l,g){let y=ps(r.heading),w=ms(r.heading),A=ps(r.tilt),k=ms(r.tilt),T=[y*k,w*k,-A],I=[w,-y,0],z=[y*A,w*A,k],S=r.mode==="map",_=S?r.distance:0,G=r.x-_*T[0],V=r.y-_*T[1],j=ae(r)&&r.tier==="deck"?Math.max(jt.top,l.level(r.x,r.y)):Math.max(0,l.level(r.x,r.y)),J=S?Math.max(j+Math.min(11,_*.09)+_*A,l.level(G,V)+2):j+(ae(r)?1.72:r.distance),H=(S?.41:.57)*Math.max(1,Math.min(1.7,.87/g));return{eye:[G,V,J],right:I,up:z,forward:T,horizontal:H*g,vertical:H,near:S?Math.max(.35,_*.005):.14,far:15e3}}function yf(r,l,g,y){let w=l-r.eye[0],A=g-r.eye[1],k=y-r.eye[2],T=z=>z[0]*w+z[1]*A+z[2]*k,I=T(r.forward);return{x:.5+T(r.right)/(2*I*r.horizontal),y:.5-T(r.up)/(2*I*r.vertical),depth:I}}function Gi(r,l,g,y){let w=(g*2-1)*r.horizontal,A=(1-y*2)*r.vertical,k=r.forward.map((_,G)=>_+w*r.right[G]+A*r.up[G]);if(k[2]>-.1)return;let[T,I,z]=r.eye,S=-z/k[2];for(let _=0;_<4;_++)S=(Math.max(0,l.level(T+S*k[0],I+S*k[1]))-z)/k[2];if(!(S<=0||S>r.far))return{x:T+S*k[0],y:I+S*k[1]}}function Wo(r,l,g){let y=ps(r.heading),w=ms(r.heading);r.x+=l*w+g*y,r.y+=g*w-l*y}function xf(r,l,g,y,w=.5,A=.5){let k=Gi(gs(r,l,g),l,w,A);r.distance=h(r.distance*y,18,7200);let T=Gi(gs(r,l,g),l,w,A);k&&T&&(r.x+=k.x-T.x,r.y+=k.y-T.y)}var Hi=new TextDecoder("utf-8",{fatal:!0});function Tt(r){if(!r)throw new Error("Повреждены данные 3D-карты")}function vf(r,l){let g=new DataView(l).getUint32(0,!0);Tt(g%4===0&&g+4+4*r.count*(13+r.eras.length)===l.byteLength);let y=JSON.parse(Hi.decode(new Uint8Array(l,4,g))),w=new Float32Array(l,4+g);Tt(y.format===r.format&&w.every(Number.isFinite)&&y.binding.length===3&&y.binding[0]===m.world&&y.binding[1]===m.catalogue&&y.binding[2]===m.assets["profiles.bin"]&&y.dates.length===b.length&&y.extra.length+m.count===r.count&&Object.keys(y.houses).length+m.blocks===r.blocks);for(let[k,T,I,z,S]of y.dates){Tt(r.eras.includes(k)&&r.seasons.includes(T)&&r.seasons.includes(I)&&Number.isFinite(z)&&z>=0&&z<=1&&S.length<100);for(let[_,G,V]of S)Tt(Number.isInteger(_)&&_>0&&_<=m.count&&tt(_)[6]==="navigation"&&Number.isFinite(G)&&Number.isFinite(V))}for(let k of y.extra){let[T,I,z]=k;Tt(k.length===11&&Number.isInteger(I)&&Number.isInteger(z)&&I>=1010&&I<z&&z<=2027&&(k[6]==="tree"&&T==="tilia"||k[6]==="survey"&&Object.hasOwn(y.houses,T)))}let A=new Set;for(let k of r.quarters){let T=y.quarters[k];Tt(T.length>0&&Object.hasOwn(m.assets,`city3d-tile-${k}.bin`));for(let I of T){Tt(Number.isInteger(I)&&I>0&&I<=r.count&&!A.has(I));let z=I<=m.count?tt(I)[0]:y.extra[I-m.count-1][0];Tt(Object.hasOwn(et.houses,z)||Object.hasOwn(y.houses,z)&&y.houses[z][9]===`city3d-tile-${k}.bin`),A.add(I)}}return Tt(A.size===r.blocks),{plan:y,fields:w}}function z0(r,l,g,y){let[w,A]=r.grid;Tt(g.byteLength===w*A*2);let k=new Int16Array(g),T=new Float32Array(k.length),I=0;for(let S=0;S<T.length;S++){I=(S%w===0?0:I)+k[S];let _=I*.01+(y?.values[S]??0);Tt(_>=-100&&_<=300),T[S]=_}return{era:l,values:T,level:(S,_)=>{let G=(S-r.origin[0])/r.cell,V=(_-r.origin[1])/r.cell;if(G<0||G>=w-1||V<0||V>=A-1)return-20;let j=Math.floor(G),J=Math.floor(V),H=J*w+j,it=G-j,Z=V-J;return(T[H]*(1-it)+T[H+1]*it)*(1-Z)+(T[H+w]*(1-it)+T[H+w+1]*it)*Z}}}var wf={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},Mf=[0,1,3,3,2,0];function rr(r,l,g=!1){let{count:y,origin:w,size:A,parts:k}=Na(r),T=new Float32Array(y*4),I=new Uint32Array(T.buffer),z=0;for(let{points:_,rgbm:G}of k){let V=l.get(G);Tt(V!==void 0);let j=g&&V===5;j&&Tt(_.length%18===0);let J=G&16777215|(j?11:V)<<24;for(let H=0;H<_.length;H+=3)T[z++]=w[0]+A[0]*(_[H]/65535),T[z++]=w[1]+A[1]*(_[H+1]/65535),T[z++]=w[2]+A[2]*(_[H+2]/65535),I[z++]=j?J|Mf[H/3%6]<<28:J}let S=Math.hypot(...w.map((_,G)=>Math.max(Math.abs(_),Math.abs(_+A[G]))));return Tt(S>0&&S<2e3),{data:T,radius:S,top:w[2]+A[2],bottom:w[2]}}function Xi(r,l){let g=l.reduce((A,k)=>A+(r.get(tt(k)[0])?.data.length??0)/4,0),y=new Float32Array(g*5),w=0;for(let A of l){let k=tt(A)[0],T=r.get(k);Tt(T),(A===To&&k===Di||A===fo&&k===Li||Br.has(k))&&(y.facades??=[]).push({id:A,start:w/5,end:w/5+T.data.length/4});for(let I=0;I<T.data.length;I+=4)y[w++]=T.data[I],y[w++]=T.data[I+1],y[w++]=T.data[I+2],y[w++]=T.data[I+3],y[w++]=A}return y}var Tf=class cf{constructor(l,g,y,w,A){this.meta=l,this.plan=g,this.fields=y,this.base=w;for(let[z,S]of Object.entries(g.palette)){Tt(/^[0-9a-f]{8}$/.test(z));let _=z.match(/../g)??[];this.palette.set(Number.parseInt(_.reverse().join(""),16),wf[S]??0)}let{base:k,overview:T}=JSON.parse(Hi.decode(A)),I=new Map;for(let z=1;z<=l.count;z++){let S=z>m.count?g.extra[z-m.count-1][0]:tt(z)[0];if(Br.has(S)&&(Tt(!this.summerRows.has(S)),this.summerRows.set(S,z)),this.forms.has(S)||(Tt(Object.hasOwn(k,S)),this.forms.set(S,rr(yn(k[S]),this.palette))),et.redirects[z]||Object.hasOwn(et.houses,S)||Object.hasOwn(g.houses,S))continue;let _=I.get(S)??[];_.push(z),I.set(S,_)}for(let[z,S]of I){let _=this.forms.get(z);Tt(_&&Object.hasOwn(m.assets,`mesh-${z}.bin`)),this.groups.push({key:z,rows:S,form:_,coarse:Object.hasOwn(T,z)?rr(yn(T[z]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(z)||["tree","garden","grove","avenue"].includes(tt(S[0])[6])})}this.tiles=new Map(l.quarters.map(z=>[z,g.quarters[z]])),Tt(Object.keys(k).length===this.forms.size&&Object.keys(T).every(z=>I.has(z))),wt(g.extra,g.houses)}meta;plan;fields;base;groups=[];summerRows=new Map;forms=new Map;tiles;palette=new Map;static async load(l,g){let y=m.city;Tt(y?.format==="Y3D1"&&y.grid.every(S=>Number.isInteger(S)&&S>1&&S<=4096)&&y.count>=m.count&&y.count<=1e5&&y.cell>0&&y.cell<=20);let w=y.eras[y.eras.length-1],[A,k,T]=await Promise.all([O("city3d-layout.bin",l,g),O("city3d-forms.bin",l,g),O(`city3d-land-${w}.bin`,l,g),ct()]);l.throwIfAborted();let{plan:I,fields:z}=vf(y,A);return new cf(y,I,z,z0(y,w,T),k)}async detail(l,g){let y=await O(l,g);if(l.startsWith("mesh-"))return rr(y,this.palette).data;let w=Number(l.slice(12,-4)),A=this.tiles.get(w),k=JSON.parse(Hi.decode(y));Tt(A&&Object.keys(k).length===A.length);let T=new Map;for(let I of A){let z=tt(I)[0];Tt(Object.hasOwn(k,z)),T.set(z,rr(yn(k[z]),this.palette,!0))}return Xi(T,A)}epoch(l,g,y){let[w,A,k,T,I]=this.plan.dates[l];Tt(w===g.era);let z=this.meta.count,S=this.fields,_=this.meta.eras.indexOf(w)+13,G=L0(b[l]),V=af(b[l],G,this,tt),j=new Float32Array(Math.ceil(((V?.count??z)+1)/256)*4096);for(let Z=0;Z<z;Z++){let nt=Z+1,ot=tt(nt),at=nt*16;j[at]=S[Z],j[at+1]=S[z+Z],j[at+2]=S[_*z+Z],j[at+3]=S[2*z+Z];for(let lt=0;lt<3;lt++)j[at+4+lt]=S[(3+lt)*z+Z],j[at+8+lt]=S[(6+lt)*z+Z],j[at+12+lt]=S[(9+lt)*z+Z];j[at+7]=S[12*z+Z],j[at+11]=et.redirects[nt]||!ht(nt,b[l])?ot[2]:ot[1],j[at+15]=ot[2]}for(let[Z,nt]of this.plan.growth){let ot=nt[l];if(ot)for(let at=4;at<=6;at++)j[Z*16+at]*=ot}for(let[Z,nt,ot]of I)j[Z*16]=nt,j[Z*16+1]=ot;y&&Kl(j,tt,y.clearings),V?.apply(j,g);let J=Ol(this,b[l],j,g,m.sites,tt),H=J?G.filter(Z=>!["green-garden","green-fountain","green-lyceum"].includes(Z)):G,it;if(b[l]<2026){let Z=new Q0(this,{index:l,positions:j,surface:g,park:V,summer:J},void 0,!0),nt=V?ot=>tt(V.publicId(ot)):tt;it=Uc(V??this,b[l],H,j,g,nt,Z)}return{forest:it,index:l,surface:g,covers:[A,k],blend:T,positions:j,gardens:G,summer:J,park:V,plots:H,gardenKey:H.join("/")+(V?"/vlas-modern":""),december:y}}async prepare(l,g,y){let w=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let{surface:T}of g)w.set(T.era,Promise.resolve(T.source??T));let A=new Map;for(let T of new Set(l)){let I=g.find(G=>G.index===T);if(I){A.set(T,Promise.resolve(I));continue}let z=this.plan.dates[T][0],S=w.get(z)??O(`city3d-land-${z}.bin`,y).then(G=>z0(this.meta,z,G,this.base));w.set(z,S);let _=b[T]===2026?O("city3d-december.bin",y).then(Zl):void 0;A.set(T,Promise.all([S,_,Io(b[T])?tl(y):void 0]).then(([G,V,j])=>{if(y.throwIfAborted(),!j)return this.epoch(T,G,V);let J=Ul(this.meta,G,j.values,j.paving);return J.churches=new Map(j.skyline.map(({key:H,data:it})=>[H,rr(it,this.palette)])),this.epoch(T,J,V)}))}let k=new Map(await Promise.all(Array.from(A,async([T,I])=>[T,await I])));return l.map(T=>{let I=k.get(T);return Tt(I),I})}};function _0([r,l]){return{x:(r.x+l.x)/2,y:(r.y+l.y)/2,span:Math.max(3,Math.hypot(r.x-l.x,r.y-l.y)),angle:Math.atan2(l.y-r.y,l.x-r.x)}}function sr(r){r.mode!=="map"&&(r.distance=r.mode==="fly"?Math.max(100,r.distance*1.6):Math.min(r.distance,260),r.mode="map",r.tilt=42)}function kf(r,l){let g=new Set,y=new Map,w=o("city-stick"),A=o("city-pins"),k=w.querySelector("span"),T={x:0,y:0},I=0,z=0,S,_=!1,G=0;function V(Y){let ut=l.current();if(!ut||!m.city)return;let yt=ut.display.view,Pt=yt.mode;Y(yt),Pt!=="map"&&yt.mode==="map"&&Mt(),nr(yt,m.city),l.move()}function j(Y,ut){let yt=l.current();if(!yt)return;let{display:Pt,renderer:It}=yt;V(At=>{if(At.mode==="fly"){At.distance/=Y;return}if(ae(At)){Y>1?sr(At):yt.streets?.move(At,0,.45*I0(At));return}let Ut=r.getBoundingClientRect(),Ot=Pt.layout==="side"?2:1,he=ut?(ut.x-Ut.left)/Ut.width*Ot:.5,po=ut?(ut.y-Ut.top)/Ut.height:.5;xf(At,It.surface(),Ut.width/Ut.height/Ot,Y,he-Math.floor(he),po)})}function J(Y,ut){let yt=l.current();if(!yt)return;let{renderer:Pt,display:It}=yt,At=r.getBoundingClientRect(),Ut=At.width/(It.layout==="side"?2:1);V(Ot=>{let he=ut.x-Y.x,po=ut.y-Y.y;if(Ot.mode!=="map"||_){Ot.heading+=he*(Ot.mode==="map"?.28:-.25),Ot.tilt-=po*.2;return}let na=Pt.surface(),Sn=gs(Ot,na,Ut/At.height),Is=Jo=>Gi(Sn,na,(Jo.x-At.left)/Ut-G,(Jo.y-At.top)/At.height),Ko=Is(Y),Zo=Is(ut),Ro=2*Sn.vertical*Ot.distance/At.height;Ko&&Zo&&Math.hypot(Ko.x-Zo.x,Ko.y-Zo.y)<Math.max(12,Ro*Math.hypot(he,po)*9)?(Ot.x+=Ko.x-Zo.x,Ot.y+=Ko.y-Zo.y):Wo(Ot,-he*Ro,po*Ro/Math.max(.22,Math.sin(or*Ot.tilt)))})}r.oncontextmenu=A.oncontextmenu=Y=>Y.preventDefault(),r.onpointerdown=A.onpointerdown=Y=>{if(!l.current()||Y.button>2||y.size>=2)return;let ut=Y.target instanceof HTMLButtonElement?Y.target:void 0;if(ut&&Y.preventDefault(),r.focus({preventScroll:!0}),r.setPointerCapture(Y.pointerId),y.set(Y.pointerId,{x:Y.clientX,y:Y.clientY}),y.size>1){S=void 0;return}_=Y.button!==0||Y.shiftKey,G=l.current()?.display.layout==="side"&&Y.clientX-r.getBoundingClientRect().left>=r.clientWidth/2?1:0,S=_?void 0:{x:Y.clientX,y:Y.clientY,pin:ut}},r.onpointermove=Y=>{let ut=y.get(Y.pointerId);if(!ut)return;let yt={x:Y.clientX,y:Y.clientY};if(S&&Math.hypot(S.x-yt.x,S.y-yt.y)<5)return;S=void 0;let Pt=y.size===2?_0([...y.values()]):void 0;if(y.set(Y.pointerId,yt),!Pt)return J(ut,yt);let It=_0([...y.values()]),At=l.current();At&&!ae(At.display.view)&&j(Pt.span/It.span,It),V(Ut=>{Ut.heading+=(Pt.angle-It.angle)/or,Ut.tilt-=(It.y-Pt.y)*.25})},r.onpointerup=Y=>{let ut=y.has(Y.pointerId)&&y.size===1?S:void 0;if(y.delete(Y.pointerId),S=void 0,ut){if(ut.pin)return ut.pin.click();let yt=r.getBoundingClientRect();l.pick((Y.clientX-yt.left)/yt.width,(Y.clientY-yt.top)/yt.height)}},r.onpointercancel=r.onlostpointercapture=Y=>{y.delete(Y.pointerId),S=void 0},r.onwheel=A.onwheel=Y=>{if(!l.current()||Y.ctrlKey&&Y.deltaMode!==0)return;Y.preventDefault();let ut=Y.deltaMode===0?1:Y.deltaMode===1?17:240;j(Math.exp(h(Y.deltaY*ut*.0017,-.54,.54)),{x:Y.clientX,y:Y.clientY})};let H=()=>V(Y=>{sr(Y),Y.tilt=Y.tilt>=89.99?Oi(r.clientWidth,r.clientHeight).tilt:90}),it=()=>V(Y=>{Y.heading=0}),Z=()=>V(Y=>Object.assign(Y,Oi(r.clientWidth,r.clientHeight)));s("city-in").onclick=()=>j(.7),s("city-out").onclick=()=>j(1/.7),s("city-plan").onclick=H,s("city-north").onclick=it,s("city-reset").onclick=Z,s("city-left").onclick=()=>V(Y=>{Y.heading-=22.5}),s("city-right").onclick=()=>V(Y=>{Y.heading+=22.5}),s("city-up").onclick=()=>V(Y=>{Y.tilt-=12}),s("city-down").onclick=()=>V(Y=>{Y.tilt+=12});for(let Y of P0)s(`city-${Y}`).onclick=()=>l.travel(Y);let nt=(...Y)=>Number(Y.some(ut=>g.has(ut)));function ot(Y){let ut=l.current();if(!ut)return;let yt=T.x+nt("KeyD","ArrowRight")-nt("KeyA","ArrowLeft"),Pt=T.y+nt("KeyW","ArrowUp")-nt("KeyS","ArrowDown"),It=Y/Math.max(1,Math.hypot(yt,Pt));V(At=>{if(At.heading+=(nt("KeyE")-nt("KeyQ"))*68*Y,At.tilt+=(nt("KeyF")-nt("KeyR"))*46*Y,ae(At)){let Ut=I0(At,nt("ShiftLeft","ShiftRight"));ut.streets?.move(At,yt*It*Ut,Pt*It*Ut)}else if(At.mode==="fly"){let Ut=nt("PageUp")-nt("PageDown");At.distance*=Math.exp(Ut*Y);let Ot=h(At.distance*.55,12,240);Wo(At,yt*It*Ot,Pt*It*Ot)}else Wo(At,yt*At.distance*.46*It,Pt*At.distance*.46*It)})}function at(Y){if(I=0,!l.current()||document.querySelector("dialog[open]"))return Mt();!T.x&&!T.y&&!Bt.some(ut=>g.has(ut))||(ot(h((Y-z)/1e3,0,.12)),z=Y,I=requestAnimationFrame(at))}function lt(){I||(z=performance.now(),ot(.04),I=requestAnimationFrame(at))}function kt(){T={x:0,y:0},k&&(k.style.transform="")}function Mt(){g.clear(),y.clear(),S=void 0,kt(),cancelAnimationFrame(I),I=0}function ce(Y){if(!w.hasPointerCapture(Y.pointerId))return;let ut=w.getBoundingClientRect(),yt=Y.clientX-ut.x-ut.width*.5,Pt=Y.clientY-ut.y-ut.height*.5,It=Math.max(26,Math.hypot(yt,Pt));T={x:yt/It,y:-Pt/It},k&&(k.style.transform=`translate(${T.x*26}px,${-T.y*26}px)`),lt()}w.onpointerdown=Y=>{w.setPointerCapture(Y.pointerId),ce(Y)},w.onpointermove=ce,w.onpointerup=w.onpointercancel=w.onlostpointercapture=kt;let Bt=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",Y=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&o("atlas-sections").matches(":popover-open")||Y.defaultPrevented||Y.metaKey||Y.ctrlKey||Y.altKey||o("city").hidden)return;let ut=l.current()?.display.view;if(Y.key==="Escape")ut&&ut.mode!=="map"?l.travel("map"):l.exit();else{if(!ut||Y.target instanceof HTMLInputElement)return;if(Bt.includes(Y.code)){if((Y.code==="PageUp"||Y.code==="PageDown")&&ut.mode!=="fly")return;if(g.has(Y.code))return Y.preventDefault();g.add(Y.code),lt()}else if(Y.code==="ShiftLeft"||Y.code==="ShiftRight"){ae(ut)&&g.add(Y.code);return}else if(Y.code==="KeyN")it();else if(Y.code==="KeyT")H();else if(Y.code==="Digit0")Z();else if(Y.key==="+"||Y.key==="="||Y.code==="NumpadAdd")j(.8);else if(Y.key==="-"||Y.code==="NumpadSubtract")j(1.25);else if(Y.key==="Enter"&&Y.target===r)l.pick(.5,.5);else return}Y.preventDefault()}),window.addEventListener("keyup",Y=>g.delete(Y.code)),window.addEventListener("blur",Mt),Mt}var D0=["a","b"],Af=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function L0(r){return Object.keys(m.landscape).filter(l=>{let[g,y]=m.landscape[l];return g<=r&&r<y})}let j0=Object.entries(m.december).filter(([,r])=>r.model),q0=j0.map(([,r])=>r.model),Ef=new Map(Object.entries(m.december).map(([r,l])=>[l.camera.join(","),r]));function Wi(r,l){let g=$i(m.december[r].camera.join(","),m.city),y=Nt.clientWidth/Math.max(1,Nt.clientHeight)/(l==="side"?2:1);if(r==="square"&&y<1.39){let w=.41*y*h(.87/y,1,1.7);g.distance=Math.max(g.distance,76/w),g.x+=6,g.y-=8}else if(r==="firebird"&&y<.47){let w=h(5.55/(.9689999999999999*y)-13,0,17);g.x-=w*ps(g.heading),g.y-=w*ms(g.heading),g.tilt=-Math.atan(1.55/(13+w))/or}return nr(g,m.city)}function V0(r,l){let g=bs(r);return Ef.get(g)??["square","firebird"].find(y=>bs(Wi(y,l))===g)}function Yi(r){let l=o("winter-selection"),g=m.december[r];if(l.hidden=!g?.model,l.replaceChildren(),l.hidden)return;let y=v("button",g.title);p(y,"Подойти ближе · "+g.title),y.append(M("right")),y.onclick=()=>o("winter-stops").querySelector('[data-winter-look="'+r+'"]').click(),l.append(y,v("p",g.note))}function Rf(r,l){let g=o("winter-tours"),y={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},w=S=>()=>{b[Rt[Ft]]===2026&&(Ge(),c("city-spots").close(),r(Wi(S,pt.layout)),Nt.focus({preventScroll:!0}))};for(let[S,_]of Object.entries(m.december)){if(_.parent)continue;let G=v("button",y[S]);G.dataset.winter=S,p(G,y[S]+" · "+_.title+" · декабрь 2026 года"),G.onclick=w(S),g.append(G);let V=v("button",_.title);V.append(M("right")),V.onclick=w(S);let j=v("section");j.append(V,v("p",_.note));let J=v("div");J.className="winter-looks";for(let[H,it]of Object.entries(m.december)){if(it.parent!==S)continue;let Z=v("button",it.title);Z.prepend(M("place")),Z.dataset.winterLook=H,Z.title=it.note,p(Z,it.title+" · "+it.note),Z.onclick=w(H),J.append(Z)}J.childElementCount&&j.append(J),o("winter-stops").append(j)}P(o("winter-sources"),v0(2026)[3]),P(o("sobornaya-sources"),Pc);for(let[S,_,G,V,j,J]of Af){let H=v("button",S);H.prepend(M("place")),H.append(M("right")),H.onclick=()=>{c("city-spots").close(),r({...er,x:_,y:G,distance:V,heading:j,tilt:J})},o("city-stops").append(H)}s("city-places").onclick=()=>{let S=b[Rt[Ft]];o("winter-places").hidden=S!==2026,o("winter-notes").open=!1,Yi(S===2026?V0(pt.view,pt.layout):void 0);let _=o("street-places"),G=_t?.epochs.find(H=>b[H.index]===S),V=_t?.layers.get(G)?.street?.visits??[];o("sobornaya-notes").hidden=!V.some(([H])=>H==="sobornaya"),_.hidden=!V.length,_.querySelector("details").open=!1,o("street-heading").textContent="Улицы на уровне глаз · "+S;let j=o("street-stops");j.replaceChildren();for(let[H,it,Z,nt,ot,at]of V){let lt=v("button",it);lt.dataset.street=H,lt.prepend(M("walk")),lt.append(M("right")),lt.onclick=()=>{Ge(),c("city-spots").close(),r({x:Z,y:nt,distance:60,heading:ot,tilt:at,mode:"walk"},!0),Nt.focus({preventScroll:!0})},j.append(lt)}o("garden-heading").textContent="Сады и улицы · "+S;let J=o("garden-stops");J.replaceChildren();for(let H of L0(S)){let[,,it,Z]=m.landscape[H],nt=v("button",it);nt.title=Z,nt.dataset.garden=H,nt.append(M("right")),nt.onclick=()=>{c("city-spots").close(),r($i(m.gardenFocus[H].camera.join(","),m.city))};let ot=v("section");ot.dataset.area=H;let at=v("details");at.append(v("summary","История и источники"),v("p",Z));let lt=v("div",void 0,"links");if(P(lt,m.landscape[H][4]),at.append(lt),m.gardenFocus[H].walk){let kt=v("a","Прогулка по Стрелке · "+S);kt.href="/yaroslavl-walk#garden="+H+"&year="+S,at.append(kt)}ot.append(nt,at),J.append(ot)}Rn("city-spots"),o("city-options").scrollTop=0};for(let S of[1010,1250,1500,1700,1800,1900,2026]){let _=v("span",String(S));_.style.left=`${100*E(S)/x}%`,o("city-ticks").append(_)}let A=o("city-seam"),k=S=>{let _=h(S,0,100);A.setAttribute("aria-valuenow",String(Math.round(_))),A.style.setProperty("--divide",`${_}%`),l(_)},T=()=>Number(A.getAttribute("aria-valuenow")),I=0,z=0;A.onpointerdown=S=>{A.setPointerCapture(S.pointerId),I=S.clientX,z=T()},A.onpointermove=S=>{A.hasPointerCapture(S.pointerId)&&k(z+100*(S.clientX-I)/o("city-map").clientWidth)},A.onkeydown=S=>{if(S.key==="ArrowLeft")k(T()-3);else if(S.key==="ArrowRight")k(T()+3);else if(S.key==="Home")k(0);else if(S.key==="End")k(100);else return;S.preventDefault(),S.stopPropagation()}}function ys(r,l){let{layout:g,active:y}=r;o("city").dataset.layout=g;let w=s("city-night");w.hidden=g==="one"?b[Rt[y]]===2026:D0.every(T=>b[Rt[T]]===2026),f(w,!!r.night);for(let T of["one","side","curtain"])f(s(`city-${T}`),g===T);for(let T of D0){let I=s(`city-${T}`);I.hidden=g==="one"&&T!==y,f(I,T===y);let z=I.querySelector("span"),S=I.querySelector("strong");z&&(z.textContent=g==="one"?"Год":T==="a"?"Слева":"Справа");let _=T===y?l:Rt[T];S&&(S.textContent=String(b[_])),p(I,(g==="one"?"Выбрать дату":T==="a"?"Год слева":"Год справа")+" · "+b[_])}F(i("city-year"),l),s("city-prev").disabled=l<=0,s("city-next").disabled=l>=x;let[,A,k]=v0(b[l]);o("winter-tours").hidden=b[l]!==2026||b[Rt[y]]!==2026,o("city-era").textContent=A,p(s("city-dates"),`Ключевые даты · ${A}. ${k}`)}function Pf(r,l){let{view:g,layout:y,split:w}=r;if(!o("winter-tours").hidden){let V=V0(g,y),j=m.december[V]?.parent??V;for(let J of o("winter-tours").querySelectorAll("button"))J.dataset.winter===j?J.setAttribute("aria-current","location"):J.removeAttribute("aria-current")}let A=s("city-north").querySelector("svg");A&&(A.style.transform=`rotate(${-g.heading}deg)`);let k=g.mode==="map",T=g.mode==="fly";f(s("city-plan"),k&&g.tilt===90);for(let V of P0)f(s(`city-${V}`),g.mode===V);o("city-stick").hidden=k;let I=s("city-in"),z=s("city-out"),S=o("city-altitude");if(S.hidden===T&&(S.hidden=!T,I.replaceChildren(M(T?"altitude":"add")),z.replaceChildren(M(T?"altitude":"less")),p(I,T?"Подняться (+ или Page Up)":"Приблизить карту"),p(z,T?"Снизиться (− или Page Down)":"Отдалить карту")),T){let V=`${Math.round(g.distance)} м`;S.textContent!==V&&(S.textContent=V)}I.disabled=T?g.distance>=F0:!k||g.distance<=18,z.disabled=T?g.distance<=S0:k&&g.distance>=7200;let _=o("city-metre");if(_.hidden=!k,k){let V=l.frame(r).vertical*2*g.distance/Math.max(1,l.canvas.clientHeight),j=10**Math.floor(Math.log10(V*90)),J=j*([5,2,1].find(H=>H*j<=90*V)??1);_.style.width=`${J/V}px`,_.textContent=J>=1e3?`${d(J/1e3)} км`:`${d(J)} м`}let G=o("city-seam");G.hidden=y==="one",G.tabIndex=y==="curtain"?0:-1,G.setAttribute("aria-hidden",String(y!=="curtain")),G.setAttribute("aria-valuenow",String(Math.round(w))),G.setAttribute("aria-valuetext",`${Math.round(w)}% слева`),G.style.setProperty("--divide",`${y==="side"?50:w}%`)}var Sf=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function Ff(r,l,g,y){let w=o("city-pins"),{layout:A,view:k,active:T,split:I}=r;if(w.hidden||k.mode!=="map"||k.tilt<24||k.distance<225){w.replaceChildren();return}let z=g.frame(r),S=g.canvas.clientWidth,_=g.canvas.clientHeight,G=s("city-names").getBoundingClientRect().right,V=S<600?3:6,j=[];for(let[H,it]of g.epochs.entries()){let Z=b[it.index],nt=it.positions,ot=A==="one"?T:H===0?"a":"b",at=A==="side"?S/2:S*I/100,lt=H===1?at:0,kt=H===0&&A!=="one"?at:S,Mt=mt(r.selected,it.index),ce=Sf.map(([Bt,Y])=>[m.sites[Bt]?.row,Y]);if(Mt){let Bt=ce.find(([Y])=>Y===Mt)?.[1]??tr(tt(Mt));ce.unshift([Mt,Bt.length>27?`${Bt.slice(0,26)}…`:Bt])}for(let[Bt,Y]of ce){if(!Bt)continue;let ut=tt(Bt);if(Z<ut[1]||Z>=ut[2])continue;let yt=Bt*16;if(it.summer&&(Z<nt[yt+11]||Z>=nt[yt+15]))continue;let Pt=(it.summer?.get(ut[0])?.top??l.forms.get(ut[0])?.top??0)*nt[yt+6],It=yf(z,nt[yt],nt[yt+1],nt[yt+2]+Pt);if(It.depth<60)continue;let At=It.x*(A==="side"?S*.5:S)+(A==="side"?lt:0),Ut=It.y*_,Ot=Y.length*3.9+15;if(!(At-Ot<lt+10||At+Ot>Math.min(S-76,kt-10)||Ut<(At-Ot<G+10?128:68)||Ut>_-(S<616?157:115))&&!j.some(he=>Math.abs(he.x-At)<Ot+he.half+15&&Math.abs(he.y-Ut)<69)&&(j.push({id:Bt,selected:Bt===Mt,index:it.index,side:ot,title:Y,x:At,y:Ut,half:Ot}),j.filter(he=>he.side===ot).length>=V/(A==="one"?1:2)))break}}let J=new Map(Array.from(w.querySelectorAll("button"),H=>[H.dataset.pin,H]));for(let{id:H,selected:it,index:Z,side:nt,title:ot,x:at,y:lt}of j){let kt=`${nt}-${H}`,Mt=J.get(kt)??v("button",ot);Mt.dataset.pin=kt,Mt.dataset.row=String(H),Mt.style.left=`${Math.round(at)}px`,Mt.style.top=`${Math.round(lt)}px`,Mt.setAttribute("aria-current",String(it)),p(Mt,`${ot} · ${b[Z]}`),Mt.onclick=()=>y(H,Z,nt),Mt.isConnected||w.append(Mt),J.delete(kt)}for(let H of J.values())H.remove()}var Yo=class{constructor(r,l,g,y){this.gl=r;let w=r.createProgram();Tt(w),this.program=w;try{for(let[A,k]of[[r.VERTEX_SHADER,l],[r.FRAGMENT_SHADER,g]]){let T=r.createShader(A);Tt(T);try{r.shaderSource(T,k),r.compileShader(T),r.attachShader(w,T)}finally{r.deleteShader(T)}}r.linkProgram(w),y?y.push(this):this.verify()}catch(A){throw r.deleteProgram(w),A}}gl;locations=new Map;program;verify(){let{gl:r,program:l}=this;if(r.getProgramParameter(l,r.LINK_STATUS))return;let g=(r.getAttachedShaders(l)??[]).filter(y=>!r.getShaderParameter(y,r.COMPILE_STATUS)).map(y=>r.getShaderInfoLog(y));throw new Error(g.join(`
`)||r.getProgramInfoLog(l)||"Pipeline")}at(r){return this.locations.has(r)||this.locations.set(r,this.gl.getUniformLocation(this.program,r)),this.locations.get(r)??null}use(r,l,g){let y=this.gl;y.useProgram(this.program),y.uniform3fv(this.at("eye"),r.eye),y.uniform3fv(this.at("rightAxis"),r.right),y.uniform3fv(this.at("upAxis"),r.up),y.uniform3fv(this.at("forwardAxis"),r.forward),y.uniform3fv(this.at("pivot"),l),y.uniform1f(this.at("span"),g);let{horizontal:w,vertical:A,near:k,far:T}=r;y.uniform4f(this.at("lens"),w,A,(T+k)/(T-k),-2*T*k/(T-k))}sampler(r,l,g){let y=this.gl;y.activeTexture(y.TEXTURE0+l),y.bindTexture(y.TEXTURE_2D,g),y.uniform1i(this.at(r),l)}};function ir(r,l=!1){let g=r.createTexture();Tt(g),r.bindTexture(r.TEXTURE_2D,g);for(let y of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,y,r.CLAMP_TO_EDGE);for(let y of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,y,l?r.LINEAR:r.NEAREST);return g}function If(r,l,g){let y=ir(r,!0);return r.texImage2D(r.TEXTURE_2D,0,r.R16F,l.grid[0],l.grid[1],0,r.RED,r.FLOAT,g.values),y}function zf(r,l,g){let y=ir(r),w=l.slice(),A=b[g];for(let k=0;k<l.length;k+=16){let T=l[k+11]<=A&&A<l[k+15];if(w[k+3]=0,T&&A===2026&&k/16<=m.city.count){let I=tt(k/16);w[k+3]=+(I[6]==="site")}w[k+11]=T?Math.cos(l[k+3]):2,w[k+15]=Math.sin(l[k+3]);for(let I=0;I<3;I++)w[k+8+I]=Math.sqrt(l[k+8+I]),w[k+12+I]=Math.sqrt(l[k+12+I])}return r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,1024,l.length/4096,0,r.RGBA,r.FLOAT,w),y}function xs(r,l){let g=ir(r,!0);try{return r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,l),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),g}catch(y){throw r.deleteTexture(g),y}}var C0=class{constructor(r,l,g){this.gl=r,this.size=l;let y=r.createFramebuffer();Tt(y),this.buffer=y;try{r.bindFramebuffer(r.FRAMEBUFFER,y),this.attach(r,l,g)}catch(w){throw this.dispose(),w}finally{r.bindFramebuffer(r.FRAMEBUFFER,null)}}attach(r,l,g){this.depth=ir(r,g),r.texImage2D(r.TEXTURE_2D,0,r.DEPTH_COMPONENT24,l,l,0,r.DEPTH_COMPONENT,r.UNSIGNED_INT,null),r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,this.depth,0),g?(r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.drawBuffers([r.NONE]),r.readBuffer(r.NONE)):(this.color=ir(r),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,l,l,0,r.RGBA,r.UNSIGNED_BYTE,null),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,this.color,0)),Tt(r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE)}gl;size;buffer;depth;color;dispose(){this.depth&&this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function B0(r,l){let g=l?4:5,y=new Uint32Array(r.buffer,r.byteOffset,r.length),w=y.length/g;Tt(w>0&&Number.isInteger(w)&&w%3===0);let A=2**Math.ceil(Math.log2(2*w)),k=new Uint32Array(A),T=new Uint32Array(y.length),I=w<65535?new Uint16Array(w):new Uint32Array(w),z=0;for(let _=0;_<w;_++){let G=_*g,V=0;for(let J=0;J<g;J++)V=Math.imul(V^y[G+J],2654435761);let j=(V^V>>>16)&A-1;for(;k[j];){let J=(k[j]-1)*g,H=0;for(;H<g&&T[J+H]===y[G+H];)H++;if(H===g)break;j=j+1&A-1}if(!k[j]){for(let J=0;J<g;J++)T[z*g+J]=y[G+J];k[j]=++z}I[_]=k[j]-1}let S=T.subarray(0,z*g);return{packed:S,indices:I,bytes:S.byteLength+I.byteLength,facades:r.facades}}var ko=class{constructor(r,l,g){this.gl=r;let y=g?16:20,{packed:w,indices:A,bytes:k}=l instanceof Float32Array?B0(l,!!g):l;this.count=A.length,this.facades=l.facades;let T=r.createVertexArray(),I=r.createBuffer();Tt(T&&I),this.vao=T,this.buffer=I,this.elements=r.createBuffer(),this.bytes=k,this.indexType=A.BYTES_PER_ELEMENT===2?r.UNSIGNED_SHORT:r.UNSIGNED_INT,r.bindVertexArray(T),r.bindBuffer(r.ARRAY_BUFFER,I),r.bufferData(r.ARRAY_BUFFER,w,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,this.elements),r.bufferData(r.ELEMENT_ARRAY_BUFFER,A,r.STATIC_DRAW);for(let z=0;z<3;z++)r.enableVertexAttribArray(z);r.vertexAttribPointer(0,3,r.FLOAT,!1,y,0),r.vertexAttribPointer(1,4,r.UNSIGNED_BYTE,!1,y,12),g?(r.bindBuffer(r.ARRAY_BUFFER,g),r.vertexAttribPointer(2,1,r.FLOAT,!1,4,0),r.vertexAttribDivisor(2,1)):r.vertexAttribPointer(2,1,r.FLOAT,!1,y,16),r.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function N0(r,l,g,y){let w=[],A=Math.min(r-1,Math.max(0,Math.round(l))),k=T=>Math.max(1,Math.floor(Math.max(g*.43,Math.abs(T-A))/y));for(let T=A;T>0;T-=k(T))w.push(T);w.push(0),w.reverse();for(let T=A+k(A);T<r-1;T+=k(T))w.push(T);return A!==r-1&&w.push(r-1),w}function _f(r,l){let{forward:g,right:y,up:w,vertical:A,horizontal:k,eye:T}=r,z=[g,...[1,-1].flatMap(S=>[g.map((_,G)=>_*k+S*y[G]),g.map((_,G)=>_*A+S*w[G])])].map(([S,_,G])=>({nx:S,ny:_,bias:(S*(l.origin[0]-T[0])+_*(l.origin[1]-T[1])+G*((G>0?300:0)-T[2]))/l.cell}));return(S,_)=>{let G=0,V=l.grid[0]-1;for(let{nx:j,ny:J,bias:H}of z){let it=-(H+J*(J>0?_:S));if(j>0)G=Math.max(G,it/j);else if(j<0)V=Math.min(V,it/j);else if(it>0)return}if(G<=V)return[G,V]}}var Df=class{constructor(r){this.gl=r,this.vao=r.createVertexArray(),this.buffer=r.createBuffer(),r.bindVertexArray(this.vao),r.bindBuffer(r.ARRAY_BUFFER,this.buffer),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.UNSIGNED_SHORT,!1,4,0),r.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(r,l,g,y,w,A){let k=this.gl,T=A?15:36,I=N0(r.grid[0],(g-r.origin[0])/r.cell,w/r.cell,T),z=N0(r.grid[1],(y-r.origin[1])/r.cell,w/r.cell,T);this.count=(z.length-1)*(I.length*2+2);let S=new Uint16Array(this.count*2),_=0,G=_f(l,r);for(let V=1;V<z.length;V++){let j=G(z[V-1],z[V]);if(!j)continue;let J=0,H=I.length-1;for(;J+1<H&&I[J+1]<j[0];)J++;for(;H>J+1&&I[H-1]>j[1];)H--;S[_++]=I[J],S[_++]=z[V];for(let it=J;it<=H;it++){let Z=I[it];S[_++]=Z,S[_++]=z[V],S[_++]=Z,S[_++]=z[V-1]}S[_++]=I[H],S[_++]=z[V-1]}k.bindBuffer(k.ARRAY_BUFFER,this.buffer),this.count=_/2,k.bufferData(k.ARRAY_BUFFER,S.subarray(0,_),k.DYNAMIC_DRAW)}draw(){let r=this.gl;r.bindVertexArray(this.vao),r.drawArrays(r.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function vs(r,l,g,y,w){let A=l-r.eye[0],k=g-r.eye[1],T=y-r.eye[2],{right:I,up:z,forward:S,horizontal:_,vertical:G}=r,V=A*S[0]+k*S[1]+T*S[2];return V+w<r.near||Math.abs(A*I[0]+k*I[1])>V*_+w*(1+_)||Math.abs(A*z[0]+k*z[1]+T*z[2])>V*G+w*(1+G)?1/0:Math.max(V,.1)}var Lf=1024*1024,ar=56*Lf,jf=3,qf=18,Vf=class{constructor(r,l,g,y){this.world=l,this.redraw=g,this.notice=y,this.gl=r,this.instances=r.createBuffer();for(let{key:w,form:A,coarse:k}of l.groups)this.base.set(w,new ko(r,A.data,this.instances)),k&&this.overview.set(w,new ko(r,k.data,this.instances));for(let[w,A]of l.tiles){let k=`city3d-tile-${w}.bin`;this.streets.push({rows:A,batch:new ko(r,Xi(l.forms,A)),name:k})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];facades=new Map;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(r,l){this.wanted.set(r,Math.max(l,this.wanted.get(r)??0));let g=this.detailed.get(r);return g&&(this.detailed.delete(r),this.detailed.set(r,g)),g}beginFrame(){if(this.staged.size){let r=new Set(this.ranked());for(let[l,g]of this.staged){if(!r.has(l))continue;for(let[w,A]of this.detailed){if(this.used+g.bytes<=ar)break;r.has(w)||(this.used-=A.bytes,A.dispose(),this.detailed.delete(w))}Tt(this.used+g.bytes<=ar);let y=new ko(this.gl,g,l.startsWith("mesh-")?this.instances:void 0);this.detailed.set(l,y),this.used+=y.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let r=ar,l=[];for(let[g]of Array.from(this.wanted).sort((y,w)=>w[1]-y[1])){let y=this.costs.get(g)??0;if(!(y>r)&&(r-=y,l.push(g),l.length===qf))break}return l}schedule(r){let l=this.ranked();this.priorities=new Set(l);for(let[y,w]of this.running)this.priorities.has(y)||w.abort();let g=l.some(y=>this.blocked.has(y));this.failed!==g&&(this.failed=g,this.notice(g)),this.queue=l.filter(y=>!this.detailed.has(y)&&!this.blocked.has(y)&&!this.running.has(y)),r?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<jf&&this.queue.length;){let r=this.queue.shift();if(!r)break;let l=new AbortController;this.running.set(r,l);let g=l.signal;this.world.detail(r,g).then(y=>{if(g.aborted||!this.priorities.has(r))return;Tt(y.byteLength<=ar);let w=B0(y,r.startsWith("mesh-"));Tt(w.bytes<=ar),this.costs.set(r,w.bytes),this.staged.set(r,w)}).catch(()=>{g.aborted||this.blocked.add(r)}).finally(()=>{this.running.delete(r),(!g.aborted||this.priorities.has(r))&&this.redraw(),this.drain()})}}list(r,l,g,y,w=!1){let{positions:A}=r,k=b[r.index],T=new Float32Array(r.park?.count??this.world.meta.count),I=0,z=[],S=g/(l.vertical*2),_=w&&l.eye[2]<110,G=(V,j)=>{let J=V*16;if(k<A[J+11]||k>=A[J+15])return 1/0;let H=A[J],it=A[J+1],Z=A[J+2];if(y){let nt=1.42*y.span+j+90;return Math.abs(H-y.pivot[0])<nt&&Math.abs(it-y.pivot[1])<nt?y.span:1/0}return vs(l,H,it,Z,j)};for(let V of this.streets){let j=1/0;for(let Z of V.rows){let nt=this.world.forms.get(tt(Z)[0]);j=Math.min(j,G(Z,nt?.radius??100))}if(!Number.isFinite(j)||_&&j>1400)continue;let H=(!y&&j<S*(w?.36:1.1)?this.ask(V.name,S*15/j):void 0)||V.batch,it=0;if((k>=2020||r.summer)&&H.facades)for(let{id:Z,start:nt,end:ot}of H.facades){let at=tt(Z)[0],lt=r.summer?.get(at);if(!(lt||k>=2020&&(Z===fo||Z===To))||!Number.isFinite(G(Z,lt?.radius??(Z===fo?42:17))))continue;nt>it&&z.push({batch:H,start:it,length:nt-it});let kt=Z===To&&!!r.december,Mt=lt?at:kt?"sobinova-winter":Z;if(!this.facades.has(Mt)){let ce=lt?Xi(r.summer,[Z]):Z===fo?c0(Z):i0(Z,kt);this.facades.set(Mt,new ko(this.gl,ce))}z.push({batch:this.facades.get(Mt)}),it=ot}it<H.count&&z.push({batch:H,start:it,length:H.count-it})}for(let V of r.park?.groups??this.world.groups){let{key:j,form:J,plant:H}=V;if(r.forest&&je.has(j))continue;let it=r.december&&Yl(j);it&&!this.bare.has(j)&&this.bare.set(j,[!1,!0].map(Y=>new ko(this.gl,Jl(r.december,J.top,Y),this.instances)));let Z=r.summer?.get(j);Z&&!this.facades.has(j)&&this.facades.set(j,new ko(this.gl,Z.data,this.instances));let nt=Z?this.facades.get(j):it?this.bare.get(j)[0]:this.base.get(j),ot=Z?void 0:it?this.bare.get(j)[1]:this.overview.get(j);if(!nt)continue;let at=[],lt=[],kt,Mt=I,ce=`mesh-${j}.bin`,Bt=Object.hasOwn(m.sites,j);for(let Y of V.rows){let ut=Y*16,yt=(Z??J).radius*Math.max(A[ut+4],A[ut+5],A[ut+6]),Pt=G(Y,yt);if(!Number.isFinite(Pt)||_&&!Bt&&Pt>(H?780:1150))continue;let It=S*yt/Pt;if(!(It<(w?H?2.4:1.7:.7))){if(!y&&!it&&!Z?.complete&&(Bt?It>45:H?Pt<29&&at.length<4:It>90&&Pt<105)&&(kt=this.ask(ce,Bt?It*3:H?30/Pt:It*.14),kt&&!w)){at.push(Y);continue}ot&&It>(it?52:H?18:Bt?12:9)*(w?2:1)?lt.push(Y):T[I++]=Y}}if(I>Mt&&z.push({batch:ot??nt,first:Mt,count:I-Mt}),lt.length&&(z.push({batch:nt,first:I,count:lt.length}),T.set(lt,I),I+=lt.length),at.length&&kt&&(z.push({batch:kt,first:I,count:at.length}),T.set(at,I),I+=at.length),Z?.addition&&I>Mt){let Y=j+"/1911";this.facades.has(Y)||this.facades.set(Y,new ko(this.gl,Z.addition.data,this.instances)),z.push({batch:this.facades.get(Y),first:Mt,count:I-Mt})}}return{objects:z,ids:T.subarray(0,I)}}draw({objects:r,ids:l}){let g=this.gl;g.bindBuffer(g.ARRAY_BUFFER,this.instances),g.bufferData(g.ARRAY_BUFFER,l,g.STREAM_DRAW);for(let{batch:y,first:w,count:A,start:k=0,length:T=y.count}of r)if(g.bindVertexArray(y.vao),A)g.vertexAttribPointer(2,1,g.FLOAT,!1,4,w*4),g.drawElementsInstanced(g.TRIANGLES,y.count,y.indexType,0,A);else{let I=y.indexType===g.UNSIGNED_SHORT?2:4;g.drawElements(g.TRIANGLES,T,y.indexType,k*I)}g.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let r of this.running.values())r.abort();for(let r of this.streets)r.batch.dispose();for(let r of this.facades.values())r.dispose();for(let r of this.base.values())r.dispose();for(let r of this.overview.values())r.dispose();for(let r of this.bare.values())for(let l of r)l.dispose();for(let r of this.detailed.values())r.dispose();this.gl.deleteBuffer(this.instances)}},ze=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Ue=`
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
`;function Cf(r){return r.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var cr=`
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
`,ws=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,U0=ws+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,O0=`${ze+Ue}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,Bf=`${ze+Ue+cr}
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
`,$0=`${ze+Ue}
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
`,G0=`${ze+Ue+cr+U0+Si}
#ifdef HISTORICAL_FINISH
${sa+Qo+zc+Tl}
uniform vec3 pavingRGB;
uniform bool sobornaya;
${il}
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
#ifdef HISTORICAL_FINISH
    if(sobornaya&&world.x>150.&&world.x<1700.&&world.y<275.&&world.y> -1190.)
      river=mix(river,vec3(.216,.337,.387),.46);
#endif
	river*=.72+.28*shadow;
	vec3 rgb=mix(river,land,shoreline);
	color=vec4(mist(rgb,world),1.);
}
`,H0=`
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
`,Nf=`${ze+Ue+H0}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,X0=`${ze}void main(){}`,W0=`${ze+Ue+H0}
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
  if(int(row)==${fo}&&(int(paint.w)&64)!=0) landmark=-1;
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
`,Y0=`${ze+Ue+cr+U0+Si+of+rf}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${sa+Qo}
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
    if(number==${To})rgb=parishFinish(rgb,local,n,v,kind);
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
}`;function Ki(r,l,g,y){let w=l==="one"?r:Math.round(r*(l==="side"?.5:g/100)),A=y===0?0:w,k=y===0?w:r;return l==="side"?{left:A,width:k-A,start:A,end:k}:{left:0,width:r,start:A,end:k}}function Uf(r){let l=[];function g(w){let A=(k,T)=>new Yo(r,k,w?Cf(T):T,l);return{sky:A(O0,Bf),objects:A(W0,Y0),land:A($0,G0)}}let y=()=>{for(let w of l)r.deleteProgram(w.program)};try{let w=g(!1),A=g(!0),k=new Yo(r,Nf,X0,l);return r.flush(),{still:w,movement:A,depths:k,verify:()=>l.forEach(T=>T.verify()),dispose:y}}catch(w){throw y(),w}}let K0=[-512,-768,1408,1536];function Of(r,l,g){let[y,w,A,k]=K0,T=v("canvas"),I=1.25;T.width=A*I,T.height=k*I;let z=T.getContext("2d");Tt(z),z.setTransform(I,0,0,I,-y*I,-w*I),z.lineJoin=z.lineCap="round";function S(V){z.beginPath();for(let[j,J]of V)z.lineTo(j,J)}let _=V=>"rgb("+l.surfaces[V].join(",")+")";for(let V of g)for(let[j,J]of l.gardens[V].plots)S(J),z.fillStyle=_(j),z.fill();for(let V of g)for(let[j,J,H]of l.gardens[V].ways)S(H),z.lineWidth=J,z.strokeStyle=_(j),z.stroke();let G=xs(r,T);return T.width=T.height=1,G}var $f=class{constructor(r,l,g,y,w,A){this.canvas=r,this.world=g,this.gl=l,this.base=y,this.sample=new C0(l,1,!1),this.terrain=new Df(l),this.houses=new Vf(l,g,w,A),l.disable(l.DITHER),l.enable(l.DEPTH_TEST),l.depthFunc(l.LEQUAL),this.check()}canvas;world;base;finishes;streetPrograms;trees;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;checkID=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.checkID!==null&&(cancelAnimationFrame(this.checkID),this.checkID=null),this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}checkAfterStop(r){let{gl:l,fence:g,submitted:y}=this;if(!g)return this.check();let w=()=>{if(!(this.fence!==g||this.checkID===null)){this.checkID=null;try{let A=l.clientWaitSync(g,0,0);if(A===l.TIMEOUT_EXPIRED&&performance.now()-y<15e3){this.checkID=requestAnimationFrame(w);return}if(A!==l.ALREADY_SIGNALED&&A!==l.CONDITION_SATISFIED)throw new Error("WebGL fence");this.check()}catch{r()}}};this.checkID=requestAnimationFrame(w)}async prepare(r,l,g){let y=!this.finishes&&r.some(T=>b[T]<2026),w=y&&matchMedia("(pointer: coarse)").matches,A=new Map,k;try{y&&(k=bc(this.gl,Yo,{objectVertex:W0,objectFragment:Y0,landVertex:$0,landFragment:G0},this.world.plan.palette,w));let T=g?.compact===w?g.pixels:void 0,[I,z]=await Promise.all([this.world.prepare(r,this.epochs,l),y?T??ic(w,l):void 0]),S=new Set(I.flatMap(V=>V.covers)),_=Array.from(S).filter(V=>!this.covers.has(V)||!this.crops.has(V)&&I.some(j=>b[j.index]<2026&&j.covers.includes(V))),G=await Promise.all(_.map(V=>C(`city3d-cover-${V}.webp`,l)));for(let[V,j]of _.entries()){l.throwIfAborted();let J=await createImageBitmap(new Blob([G[V]],{type:"image/webp"})).catch(()=>{let H=`city3d-cover-${j}.webp`;throw new Ct("WEBP_DECODE","image",{asset:H,expectedVersion:m.assets[H].slice(0,16),bytes:G[V].byteLength})});A.set(j,J),Tt(J.width===this.world.meta.paint[0]&&J.height===this.world.meta.paint[1])}return l.throwIfAborted(),k&&(this.finishes=k.finish(z),k=void 0),this.stage(I,A,w),I}finally{k?.dispose();for(let T of A.values())T.close()}}stage(r,l,g){let y=this.gl;try{this.finishes&&!this.streetPrograms&&(this.streetPrograms=jc(y,Yo,g,{header:ze,lens:Ue,skyVertex:O0,shadowLight:ws,depthFragment:X0})),this.finishes&&!this.trees&&(this.trees=new Ns(y,Yo,g,{header:ze,lens:Ue,air:cr,shadowLight:ws}));for(let[w,A]of l)this.covers.has(w)||this.covers.set(w,xs(y,A)),r.some(k=>b[k.index]<2026&&k.covers.includes(w))&&this.crops.set(w,cl(A,this.world.meta,gi));for(let w of r){if(this.lands.has(w.surface)||this.lands.set(w.surface,If(y,this.world.meta,w.surface)),this.gardens.has(w.gardenKey)||this.gardens.set(w.gardenKey,Of(y,w.park?.plan??this.world.plan,w.plots)),this.layers.has(w))continue;let A={centre:[0,0,0],span:0};this.layers.set(w,A),w.december&&(A.december=new Pi(y,w.december,{Pipeline:Yo,header:ze,lens:Ue,air:cr,paint:xs,winterModels:q0})),b[w.index]<2026&&(A.street=$l(y,this.streetPrograms,this.world,w,b[w.index],tt)),A.poses=zf(y,w.positions,w.index),A.shadows=new C0(y,1536,!0)}this.check()}catch(w){throw this.release(this.epochs),w}this.epochs=r,this.lastFrame=void 0,this.lists.clear(),this.release(r)}release(r){r.some(l=>b[l.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[l,g]of this.layers)r.includes(l)||(g.december?.dispose(),g.poses&&this.gl.deleteTexture(g.poses),g.grass?.dispose(),g.street?.dispose(),g.shadows?.dispose(),this.layers.delete(l));for(let[l,g]of this.lands)r.some(y=>y.surface===l)||(this.gl.deleteTexture(g),this.lands.delete(l));for(let[l,g]of this.gardens)r.some(y=>y.gardenKey===l)||(this.gl.deleteTexture(g),this.gardens.delete(l));for(let l of this.crops.keys())r.some(g=>b[g.index]<2026&&g.covers.includes(l))||this.crops.delete(l);for(let[l,g]of this.covers)r.some(y=>y.covers.includes(l))||(this.gl.deleteTexture(g),this.covers.delete(l))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let r=this.gl,l=performance.now()-this.submitted;return r.clientWaitSync(this.fence,0,0)===r.TIMEOUT_EXPIRED?(l>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&l<33&&++this.fastFrames>=16&&(this.slow=!1),r.deleteSync(this.fence),this.fence=null,!1)}shadow(r,l,g,y,w){let A=this.gl,k=ae(y)?142:y.mode==="fly"?h(y.distance*3,142,3200):h(y.distance*.78,72,3200),T=ae(y)?52:y.mode==="fly"?k/3:0,I=g.forward[0]*T,z=g.forward[1]*T,S=[y.x+I,y.y+z,17];l.span>0&&(Math.abs(k-l.span)<k*.16&&Math.hypot(l.centre[0]-S[0],l.centre[1]-S[1])<k*.15||w)||(l.centre=S,l.span=k,A.bindFramebuffer(A.FRAMEBUFFER,l.shadows.buffer),A.disable(A.SCISSOR_TEST),A.viewport(0,0,l.shadows.size,l.shadows.size),A.clear(A.DEPTH_BUFFER_BIT),this.base.depths.use(g,S,k),this.base.depths.sampler("poses",0,l.poses),this.houses.draw(this.houses.list(r,g,l.shadows.size,{span:k,pivot:S})),r.forest&&this.trees.draw(r.forest,g,l,vs,{shadow:!0}),l.street?.draw(g,l,!0))}render(r,l,g,y,w=!1,A){let k=this.gl,T=this.layers.get(r),I=this.lands.get(r.surface),z=this.covers.get(r.covers[0]),S=this.covers.get(r.covers[1]);Tt(T&&I&&z&&S);let{centre:_,span:G}=T,V=w?this.base.movement:this.base.still,{sky:j}=V,J=!y&&b[r.index]<2026,{land:H,objects:it}=J?this.finishes:V,Z=ot=>{ot.use(l,_,G),k.uniform1i(ot.at("december"),+!!T.december),ot.sampler("lamps",5,T.december?.map??z),ot.sampler("streets",6,T.december?.roads??z),T.december&&ot!==j&&(k.uniform4fv(ot.at("cinemaAxis"),T.december.cinemaAxis),k.uniform4fv(ot.at("merchantAxis"),T.december.merchantAxis),k.uniform4fv(ot.at("walkExtents"),T.december.walkExtents),k.uniform4fv(ot.at("musicAxis"),T.december.musicAxis),k.uniform4fv(ot.at("laneAxis"),T.december.laneAxis),k.uniform2fv(ot.at("laneExtent"),T.december.laneExtent),k.uniform2fv(ot.at("globes[0]"),T.december.globes),k.uniform2fv(ot.at("musicExtent"),T.december.musicExtent))};Z(H),J&&(T.street.prepare(l,g.night),this.finishes.bind(H,w),T.street.bind(H,!0),k.uniform3fv(H.at("pavingRGB"),this.world.plan.surfaces.paving.map(ot=>ot/255))),H.sampler("elevation",0,I),H.sampler("firstCover",1,z),H.sampler("secondCover",2,S),H.sampler("shade",3,T.shadows.depth),H.sampler("gardenCover",4,this.gardens.get(r.gardenKey)),k.uniform4fv(H.at("gardenBounds"),K0),k.uniform1i(H.at("picking"),Number(y)),k.uniform3f(H.at("grid"),...this.world.meta.origin,this.world.meta.cell),k.uniform1f(H.at("blend"),r.blend),this.terrain.draw(),Z(it),J&&(this.finishes.bind(it,w),T.street.bind(it)),it.sampler("poses",0,T.poses),it.sampler("shade",3,T.shadows.depth),k.uniform1i(it.at("picking"),Number(y)),k.uniform1i(it.at("selected"),mt(g.selected,r.index)??0),!y&&!this.lists.has(r)&&this.lists.set(r,this.houses.list(r,l,this.canvas.height,void 0,w));let nt=this.lists.get(r);if(Tt(nt),this.houses.draw(nt),r.forest){let ot=this.trees.draw(r.forest,l,T,vs,{picking:y,pixel:A,moving:w,selected:mt(g.selected,r.index)??0});!y&&ot&&!this.slow&&(this.windy=!0)}if(!y){let ot=b[r.index];if(ot<2026){T.street.draw(l,T);let[at,lt,kt]=l.eye,[Mt,ce,Bt,Y]=gi;if(at>Mt-42&&at<Mt+Bt+42&&lt>ce-42&&lt<ce+Y+42&&kt-r.surface.level(at,lt)<52){if(!T.grass){T.street.square&&k.flush();let ut=ll(this.world,r,ot,tt,this.crops,gi,T.street.habitat),yt=hl(Yo,k,ze,Ue,ws+Qo);try{T.grass=new bi(k,yt,xs,ut,this.world.meta,r.surface)}catch(Pt){throw k.deleteProgram(yt.program),Pt}}T.grass.draw(l,T)&&(this.windy=!0)}}Z(J&&g.night?this.streetPrograms.sky:j),k.bindVertexArray(null),k.drawArrays(k.TRIANGLES,0,3),T.street?.glow(l,T)}T.december?.draw(l,y,vs,w)}surface(){let r=this.epochs[0].surface,l=this.epochs[1]?.surface;return l&&l!==r?{...r,level:(g,y)=>Math.max(r.level(g,y),l.level(g,y))}:r}frame(r){let l=this.canvas,g=l.clientWidth/Math.max(l.clientHeight,1)/(r.layout==="side"?2:1);return gs(r.view,this.surface(),g)}draw(r,l=!1,g){this.checkID!==null&&this.check(),clearTimeout(this.windTimer),this.windy=!1;let{canvas:y,gl:w}=this,A=y.clientWidth,k=y.clientHeight;if(!A||!k||!this.epochs.length)return;let T=Math.min(window.devicePixelRatio,2,Math.sqrt((l?this.slow?154e3:295e3:235e4)/(A*k))),I=Math.max(2,Math.round(A*T)),z=Math.max(2,Math.round(k*T));(y.width!==I||y.height!==z)&&(y.width=I,y.height=z),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let S=this.frame(r),{view:_}=r;this.terrain.arrange(this.world.meta,S,_.x,_.y,ae(_)?0:_.distance,l);for(let[G,V]of this.epochs.entries()){let j=Ki(I,r.layout,r.split,G);if(j.start===j.end)continue;let J=this.layers.get(V);Tt(J),this.shadow(V,J,S,_,l),w.bindFramebuffer(w.FRAMEBUFFER,null),w.enable(w.SCISSOR_TEST),w.scissor(j.start,0,j.end-j.start,z),w.viewport(j.left,0,j.width,z),w.clear(w.DEPTH_BUFFER_BIT),this.render(V,S,r,!1,l)}w.disable(w.SCISSOR_TEST),!l&&!g&&this.check(),this.lastFrame={frame:S,moving:l,display:{...r,view:{...r.view}}},this.houses.schedule(l),this.fence&&w.deleteSync(this.fence),this.submitted=performance.now(),this.fence=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0),w.flush(),g&&this.checkAfterStop(g),this.windy&&!l&&this.epochs.every(G=>b[G.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(He,80))}pick(r,l){if(!this.lastFrame)return;let{display:g,frame:y}=this.lastFrame,{canvas:w,gl:A}=this,k=h(Math.floor(r*w.width),0,w.width-1),T=h(Math.floor((1-l)*w.height),0,w.height-1),I=k<Ki(w.width,g.layout,g.split,0).end?0:1,z=Ki(w.width,g.layout,g.split,I);A.bindFramebuffer(A.FRAMEBUFFER,this.sample.buffer),A.viewport(z.left-k,-T,z.width,w.height),A.clear(A.COLOR_BUFFER_BIT|A.DEPTH_BUFFER_BIT);let S=this.epochs[I];this.render(S,y,g,!0,!1,[k,T]);let _=new Uint8Array(4);A.readPixels(0,0,1,1,A.RGBA,A.UNSIGNED_BYTE,_),A.bindFramebuffer(A.FRAMEBUFFER,null),this.check();let G=_[0]+_[1]*256+_[2]*65536,V=g.layout==="one"?g.active:I===0?"a":"b";return{row:S.park?.publicId(G)??G,index:S.index,side:V}}dispose(){this.checkID!==null&&cancelAnimationFrame(this.checkID),this.checkID=null,this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]),this.base.dispose(),this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},ro=24,Z0=(r,l)=>Math.floor(r/ro)+1024*Math.floor(l/ro),be=.34,J0=9;function Ms(r,l,g,y,w=be){let A=g-r,k=y-l,T=Math.min(1,Math.max(0,-(r*A+l*k)/Math.max(1e-6,A*A+k*k))),I=r+T*A,z=l+T*k;return I*I+z*z<w*w}function Gf(r,l,g,y,w,A){if(r.addition?.walls.some(j=>pe(j,y+l[g],w+l[g+1],!0)>-be))return!0;if(r.walls){let j=y+l[g],J=w+l[g+1];return r.walls.some(H=>pe(H,j,J,!0)>-be)}let k=Math.cos(l[g+3]),T=Math.sin(l[g+3]),I=y*k+w*T,z=w*k-y*T,S=l[g+4],_=l[g+5],G=l[g+6],V=r.data;for(let j=0;j<V.length;j+=12){let J=V[j]*S-I,H=V[j+4]*S-I,it=V[j+8]*S-I;if(Math.max(J,H,it)<-be||Math.min(J,H,it)>be)continue;let Z=V[j+1]*_-z,nt=V[j+5]*_-z,ot=V[j+9]*_-z;if(Math.max(Z,nt,ot)<-be||Math.min(Z,nt,ot)>be||Math.max(V[j+2],V[j+6],V[j+10])*G+I*l[g+7]<A+.22)continue;let at=J*nt-H*Z,lt=H*ot-it*nt,kt=it*Z-J*ot;if(at>0&&lt>0&&kt>0||at<0&&lt<0&&kt<0||Ms(J,Z,H,nt)||Ms(H,nt,it,ot)||Ms(it,ot,J,Z))return!0}return!1}var Q0=class{constructor(r,l,g,y=!1){this.world=r,this.epoch=l;for(let k of l.december?.barriers??g??[]){let[T,I,z,S,_]=k,G=be+_;for(let V=Math.floor((Math.min(I,S)-G)/ro);V<=Math.floor((Math.max(I,S)+G)/ro);V++)for(let j=Math.floor((Math.min(T,z)-G)/ro);j<=Math.floor((Math.max(T,z)+G)/ro);j++){let J=1024*V+j;this.fences.has(J)||this.fences.set(J,[]),this.fences.get(J).push(k)}}let w=l.positions,A=b[l.index];for(let k=1;k<=(l.park?.count??r.meta.count);k++){let T=k*16;if(A<w[T+11]||A>=w[T+15])continue;let I=tt(l.park?.publicId(k)??k);if(I[6]==="navigation"||I[0]==="reed"||(y?je.has(I[0]):l.forest?.omitted.has(k))||I[0]==="volga-stone"&&l.summer?.has(I[0]))continue;let z=l.summer?.get(I[0])??r.forms.get(I[0]);if(!z)continue;let S=this.tree(I)?Math.max(J0,be+.23*w[T+4]):z.radius*Math.max(w[T+4],w[T+5])+be,_=w[T],G=w[T+1];for(let V=Math.floor((G-S)/ro);V<=Math.floor((G+S)/ro);V++)for(let j=Math.floor((_-S)/ro);j<=Math.floor((_+S)/ro);j++){let J=1024*V+j,H=this.occupants.get(J)??[];H.push(k),this.occupants.set(J,H)}}}world;epoch;occupants=new Map;fences=new Map;tree(r){if(["garden-lime","orchard-apple","garden-spruce"].includes(r[0]))return!0;let l=r[6];return l==="tree"||l==="garden"||l==="grove"||l==="avenue"}free(r,l,g,y="highest"){let w=this.epoch.surface,A=w.level(r,l),k=this.epoch.summer?.has("volga-stone")?Ma(r,l,A,be,1.86,y):"ground",T=k==="deck"?jt.top:A;if(T<=.18||k==="wall"||w.source&&T<.6&&!Hf(w,r,l))return!1;for(let[z,S,_,G,V]of this.fences.get(Z0(r,l))??[])if(Ms(z-r,S-l,_-r,G-l,be+V))return!1;let I=this.epoch.positions;for(let z of this.occupants.get(Z0(r,l))??[]){let S=z*16,_=tt(this.epoch.park?.publicId(z)??z),G=r-I[S],V=l-I[S+1];if(this.tree(_)){if(G*G+V*V<Math.max(g,be+.23*I[S+4])**2)return!1;continue}let j=this.epoch.summer?.get(_[0])??this.world.forms.get(_[0]);if(j&&Gf(j,I,S,G,V,T-I[S+2]))return!1}return!0}};function Hf(r,l,g){for(let y=0;y<12;y++){let w=y*Math.PI/6,A=be/Math.cos(Math.PI/12);if(r.level(l+Math.cos(w)*A,g+Math.sin(w)*A)<=.045)return!1}return!0}var Xf=class{constructor(r,l,g){this.epochs=l,this.obstacles=Array.from(new Set(l),y=>new Q0(r,y,g.get(y)?.street?.barriers))}epochs;obstacles;walkable(r,l,g=0,y="highest"){return this.obstacles.every(w=>w.free(r,l,g,y))}tier(r,l,g="highest"){for(let y of this.epochs)if(y.summer?.has("volga-stone"))return Ma(r,l,y.surface.level(r,l),be,1.86,g);return"ground"}floor(r,l,g,y){return y==="deck"&&r.summer?.has("volga-stone")?jt.top:r.surface.level(l,g)}arrive(r){if(r.tier=void 0,this.walkable(r.x,r.y))return r.tier=this.tier(r.x,r.y),r.tilt=-6,!0;let l=h(r.distance*.4,18,78);for(let g of[Math.min(J0,l*.12),0])for(let y of[1,.68,1.35,.4]){let w=l*y;for(let A of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let k={...r,heading:r.heading+A};if(Wo(k,0,-w),!this.walkable(k.x,k.y,g))continue;let T={...k},I=0;for(;I<w*.54&&(Wo(T,0,1.5),!!this.walkable(T.x,T.y,g));)I+=1.5;if(!(I<w*.54))return Object.assign(r,k,{tilt:w>45?-15:-10,tier:this.tier(k.x,k.y)}),!0}}return this.find(r)?(r.tilt=-4,!0):!1}find(r){if(this.walkable(r.x,r.y,0,r.tier))return r.tier=this.tier(r.x,r.y,r.tier),!0;for(let l=1;l<=180;l+=l<22?1:3){let g=Math.min(96,Math.ceil(l*5));for(let y=0;y<g;y++){let w={...r},A=y*Math.PI*2/g;if(Wo(w,l*Math.sin(A),-l*Math.cos(A)),this.walkable(w.x,w.y))return r.x=w.x,r.y=w.y,r.tier=this.tier(r.x,r.y),!0}}return!1}move(r,l,g){let y={...r};Wo(y,l,g);let w=Math.ceil(Math.hypot(l,g)/.22);if(!w)return;let A=(y.x-r.x)/w,k=(y.y-r.y)/w;r.tier??=this.tier(r.x,r.y);let T=(I,z)=>{let S=this.tier(I,z,r.tier);return S==="wall"||!this.walkable(I,z,0,r.tier)||this.epochs.some(_=>Math.abs(this.floor(_,r.x,r.y,r.tier)-this.floor(_,I,z,S))>.25)?!1:(r.x=I,r.y=z,r.tier=S,!0)};for(let I=0;I<w&&!(!T(r.x+A,r.y+k)&&!(A&&T(r.x+A,r.y))&&(!k||!T(r.x,r.y+k)));I++);}},Re=o("city"),Nt=o("city-map"),tc=["one","side","curtain"],Pe,_t,Oe,pt={view:{...er},layout:"one",split:50,selected:0,active:"b"},Zi,$e,Ao=0,Ts=0,ec=0,lr=0,Ji=0,oc=0,ks=!1,fr=!1,hr=!1,As=!1,te=!1,ur,dr=0;function _e(r="",l,g=!1,y=!1){clearTimeout(oc);let w=o("city-status");w.hidden=!r,w.toggleAttribute("data-blocking",g),o("city-message").textContent=r;let A=s("city-retry");o("city-check").hidden=!l,A.textContent=y?"Обновить страницу":"Повторить",A.hidden=!l,A.onclick=l??null}function pr(){As?_e("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{As=!1,_t?.retry(),_e()}):_e()}function Pn(r){$e||!te||(_e(r),oc=window.setTimeout(pr,2900))}function Wf(r){As=r,!$e&&te&&pr()}function mr(){ks=!1,clearTimeout(ec);let r=s("city-play");r.replaceChildren(M("play")),p(r,"Запустить смену лет")}function Es(){Ao=Rt[Ft],ys(pt,Ao),document.querySelector("dialog[open]")||Xo()}function nc(r){r.set("mode","3d"),r.set("camera",bs(pt.view));let{view:l}=pt;ae(l)&&Oe?.tier(l.x,l.y)==="deck"?r.set("level",l.tier==="ground"?"lower":"upper"):r.delete("level"),pt.selected&&r.set("selected",String(pt.selected)),pt.layout!=="one"?r.set("view",pt.layout):r.delete("view"),pt.layout==="curtain"&&r.set("split",String(Math.round(pt.split*10)/10)),o("city-pins").hidden&&r.set("labels","0"),pt.night&&!s("city-night").hidden&&r.set("night","1")}function Rs(){clearTimeout(Ts),Ts=0,$e&&($e.abort(),$e=void 0,Re.setAttribute("aria-busy","false"),pr())}function Ge(){mr(),te&&(Rs(),ur(),ys(pt,Rt[Ft]),Ao=Rt[Ft])}function Qi(){te=!1,Zi?.abort(),Zi=void 0,Rs(),mr(),ur(),cancelAnimationFrame(lr),lr=0,clearTimeout(Ji),fr=!1,hr=!1,Oe=void 0,_t?.dispose(),_t=void 0,Nt.width=Nt.height=1;for(let r of["dates","renderer","view","selected"])delete Nt.dataset[r];o("city-pins").replaceChildren(),As=!1,_e()}function ta(r){for(let l of Re.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))l.inert=!r}function br(r){let l=typeof r=="string"?new Ct("RENDER","gpu",{},r):r,g=l.code==="HTTP_410",y=new URLSearchParams;nc(y),Qi(),ta(!1),Re.setAttribute("aria-busy","false"),_e(e.fail(l),g?()=>location.reload():()=>{Fs(y)},!0,g)}function Yf(){Re.hidden||(dr++,Qi(),n(),Re.hidden=!0,delete u.dataset.city)}function Kf(){Ge()}function He(){!te||lr||document.hidden||(lr=requestAnimationFrame(()=>{if(lr=0,_t?.busy())return He();sc()}))}function rc(){br("Браузер прервал отрисовку карты. Повторите попытку.")}function sc(){if(!(!te||!_t||!Pe||document.hidden))try{let r=!fr&&_t.lastFrame&&ae(pt.view)&&_t.epochs.some(y=>_t.layers.get(y)?.street?.square),l=hr&&r,g=r&&!l&&_t.lastFrame.moving;hr=!1,_t.draw(pt,fr||l,g?rc:void 0),l&&He(),Pf(pt,_t),Ff(pt,Pe,_t,lc),Nt.dataset.renderer="WebGL2",Nt.dataset.dates||e.ready(b[Rt[Ft]]),Nt.dataset.gardens=_t.epochs.map(y=>y.gardens.join(" ")).join(","),Nt.dataset.dates=_t.epochs.map(y=>b[y.index]).join(","),Nt.dataset.view=bs(pt.view),Nt.dataset.selected=String(pt.selected)}catch{rc()}}function Ps(){te&&(hr=ae(pt.view),hr||(Oe=void 0),fr=!0,He(),clearTimeout(Ji),Ji=window.setTimeout(()=>{fr=!1,He(),document.querySelector("dialog[open]")||Xo()},145))}function ea(r,l=!1){return!Pe||!_t?!1:(Oe=new Xf(Pe,_t.epochs,_t.layers),(l?Oe.arrive(pt.view):Oe.find(pt.view))?(pt.view.mode=r,nr(pt.view,Pe.meta),!0):(Oe=void 0,!1))}function Zf(r){if(!te)return;let l=pt.view;if($e||pr(),r==="map"||l.mode===r)ur(),sr(l);else if(r==="fly")l.distance=ae(l)?60:h(l.distance*.18,60,300),l.tilt=h(l.tilt,24,55),l.mode=r,Pn("Меняйте высоту стрелками справа или клавишами + и −.");else if(ae(l))l.mode=r;else if(ea(r,!0))Pn("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Pn("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}Nt.focus({preventScroll:!0}),Ps()}function Jf(r){if(!r||!Pe||!_t)return;let l=_t.epochs[pt.layout==="one"||Ft==="a"?0:1];r=mt(r,l.index)??r;let g=r*16,w=((l.summer?.get(tt(r)[0])??Pe.forms.get(tt(r)[0]))?.radius??25)*Math.max(...l.positions.subarray(g+4,g+7)),A=Nt.clientWidth/Math.max(1,Nt.clientHeight)/(pt.layout==="side"?2:1);pt.view=nr({x:l.positions[g],y:l.positions[g+1],distance:h(w*3.25/Math.min(1,Math.max(.5,A)),55,1200),heading:-30,tilt:39,mode:"map"},Pe.meta),Oe=void 0}function Ss(r={}){return{dates:{...Rt},layout:pt.layout,active:Ft,selected:pt.selected,...r}}function gr(r){return Ss({dates:{...Rt,[Ft]:r}})}function Qf(){if(ks){if(Rt[Ft]===x)return mr();ec=window.setTimeout(()=>{Eo(gr(Rt[Ft]+1))},725)}}function ic(r,l){return mc(r?128:256,l)}function ac({layout:r,dates:l,active:g}){return r==="one"?[l[g]]:[l.a,l.b]}async function Eo(r,l){let g=_t;if(!g)return!1;Rs();let y=new AbortController;$e=y;let{dates:w}=r,A=ac(r),k=g.epochs.length===A.length&&g.epochs.every((T,I)=>T.index===A[I]);Re.setAttribute("aria-busy","true"),te&&!k&&_e(`Загружаем ${A.map(T=>b[T]).join(" и ")}…`);try{k||await g.prepare(A,y.signal,l)}catch(T){if($e!==y||_t!==g)return!1;y.abort(),$e=void 0,mr(),Re.setAttribute("aria-busy","false");let I=No(T,"DATA","fetch");if(!te)throw I;Es();let z=I.code==="HTTP_410";return _e(e.fail(I,b[A[0]])+" Сохранён предыдущий вид.",z?()=>location.reload():()=>{Eo(r)},!1,z),!1}if($e!==y||_t!==g)return!1;$e=void 0;try{let T=!te;Qn(b[w.a],b[w.b],r.active),pt={...pt,active:r.active,layout:r.layout,selected:r.selected},r.focus?Jf(r.selected):k||(Oe=void 0);let I=!1;return ae(pt.view)&&!Oe&&!ea(pt.view.mode)&&(ur(),sr(pt.view),I=!0),Re.setAttribute("aria-busy","false"),te=!0,T&&(ta(!0),e.stage("firstFrame")),pr(),Es(),sc(),te?(Nt.dataset.renderer&&e.ready(b[Rt[Ft]]),I&&Pn("Берег изменился. Камера поднялась над городом."),Qf(),!0):!1}catch{return br("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function yr(r,l=!1){if(!te)return;mr(),Rs(),Jn(),Ao=h(r,0,x),ys(pt,Ao);let g=()=>{Eo(gr(Ao))};l?Ts=window.setTimeout(g,90):g()}function cc(r){Ge(),Qn(b[Rt.a],b[Rt.b],r),pt.active=r,Es()}function lc(r,l,g){!_t||!te||(cc(g),r>=Yn&&r<=Yn+q0.length&&b[l]===2026?(s("city-places").click(),r===Yn?(Yi(),o("winter-notes").open=!0,o("winter-notes").scrollIntoView({block:"start"})):(Yi(j0[r-Yn-1][0]),o("winter-selection").querySelector("button").focus({preventScroll:!0}))):r>0&&Pe&&r<=Pe.meta.count?Zn(r,l):(pt.selected=0,Xo(),He(),Pn("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function t2(r,l){if(!(!_t||!te))try{let g=_t.pick(r,l);g&&lc(g.row,g.index,g.side)}catch{br("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Fs(r){let l=m.city;if(!l)return!1;let g=++dr;Re.hidden||Qi(),u.dataset.city="true",Re.hidden=!1,Re.setAttribute("aria-busy","true");let y=tc.find(_=>_===r.get("view"))??(r.has("compare")&&!r.has("mode")?"side":"one"),w=Number(r.get("split")??50),A=Number.isFinite(w)?h(w,0,100):50;pt={layout:y,active:Ft,split:A,night:r.get("night")==="1",selected:0,view:$i(r.get("camera"),l,Oi(Nt.clientWidth,Nt.clientHeight))},ae(pt.view)&&r.get("level")==="lower"&&(pt.view.tier="ground");let k=r.get("winter");b[Rt[Ft]]===2026&&!r.has("camera")&&Object.hasOwn(m.december,k)&&(pt.view=Wi(k,y));let T=r.get("labels")!=="0";f(s("city-names"),T),o("city-pins").hidden=!T,o("city-seam").hidden=!0,o("city-stick").hidden=!0,ys(pt,Rt[Ft]),ta(!1),n({save:nc,stop:Ge,choose:yr,inspect:(_,G)=>Eo({...gr(G),selected:_})}),_e("Открываем 3D-карту Ярославля…",void 0,!0);let I=new AbortController;Zi=I,e.begin(b[Rt[Ft]]);let z="capabilities",S;try{let _=Nt.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!_)throw new Ct("WEBGL2",z);if(_.getParameter(_.MAX_TEXTURE_SIZE)<Math.max(...l.paint))throw new Ct("TEXTURE_LIMIT",z,{},"Для карты нужны текстуры "+l.paint.join(" × ")+". Попробуйте другое устройство.");O1(!1),z="gpu",S=Uf(_),z="fetch",e.stage(z);let G=performance.now(),V=0,j=0,J=lt=>{V+=lt;let kt=Math.floor(V/1e6);g!==dr||I.signal.aborted||kt<=j||performance.now()-G<3500||(j=kt,_e(`Загружаем 3D-карту… Получено ${kt} МБ`,void 0,!0))},H=ac(Ss()).some(lt=>b[lt]<2026),it=H&&matchMedia("(pointer: coarse)").matches,[Z,nt]=await Promise.all([Pe??Tf.load(I.signal,J),!Pe&&H?ic(it,I.signal):void 0]);if(I.signal.aborted||g!==dr)return!1;Pe=Z,z="gpu",e.stage(z),S.verify(),_t=new $f(Nt,_,Z,S,He,Wf),S=void 0;let ot=Number(r.get("focus")??r.get("selected")),at=Number.isSafeInteger(ot)&&ot>0&&ot<=l.count?ot:0;return await Eo(Ss({selected:at,focus:r.has("focus")}),nt&&{compact:it,pixels:nt})}catch(_){return g===dr&&!I.signal.aborted&&(I.abort(),br(No(_,z==="gpu"?"RENDER":"DATA",z))),!1}finally{S?.dispose()}}function e2(r,l){if(t){Ge(),Eo({...gr(l),selected:r,focus:!0});return}let g={...Rt,[Ft]:l};Qn(b[g.a],b[g.b],Ft),Fs(new URLSearchParams({focus:String(r)}))}function o2(){if(!m.city)return;s("city-guide").onclick=()=>Rn("city-help"),s("city-search").onclick=()=>R0(),s("city-dates").onclick=M0,s("city-prev").onclick=()=>yr(Ao-1),s("city-next").onclick=()=>yr(Ao+1),s("city-night").onclick=()=>{te&&(Ge(),pt.night=!pt.night,Es(),He(),pt.night&&Pn("Ночной вид условный. Фонари показаны на отдельных участках центра."))},s("city-names").onclick=()=>{let l=o("city-pins");l.hidden=!l.hidden,f(s("city-names"),!l.hidden),Xo(),He()};for(let l of["a","b"])s(`city-${l}`).onclick=()=>{pt.layout==="one"?M0():cc(l)};for(let l of tc)s(`city-${l}`).onclick=()=>{Ge(),Eo(Ss({layout:l}))};let r=i("city-year");r.oninput=()=>yr(r.valueAsNumber,!0),r.onchange=()=>{Ts&&yr(r.valueAsNumber)},s("city-play").onclick=()=>{if(ks)return Ge();Ge(),ks=!0;let l=s("city-play");l.replaceChildren(M("pause")),p(l,"Приостановить смену лет"),Eo(gr(Rt[Ft]===x?0:Rt[Ft]+1))},Rf((l,g=!1)=>{pt.view=l,pt.selected=0,g&&!ea("walk")&&sr(pt.view),Ps()},l=>{pt.split=l,Ps()}),ur=kf(Nt,{current:()=>_t&&te?{renderer:_t,display:pt,streets:Oe}:void 0,move:Ps,travel:Zf,exit:Kf,pick:t2}),Nt.addEventListener("webglcontextlost",l=>{l.preventDefault(),Re.hidden||br(new Ct("CONTEXT_LOST","gpu"))}),Nt.addEventListener("webglcontextrestored",()=>{!Re.hidden&&!te&&_e("Графика восстановлена. Сейчас можно открыть карту снова.",()=>{Fs(new URLSearchParams(location.hash.slice(1)))},!0)}),window.addEventListener("resize",He),document.addEventListener("visibilitychange",()=>{t&&(document.hidden?Ge():He())})}function n2(){let r=o("download");r.download="yaroslavl-centre.json.gz",r.href=L("centre.json.gz"),P(o("bibliography"),Object.keys(m.sources));for(let l of document.querySelectorAll("dialog")){let g=l.querySelector(".close");g&&(g.onclick=()=>l.close()),l.addEventListener("click",y=>{if(y.target!==l)return;let w=l.getBoundingClientRect();(y.clientX<w.left||y.clientX>w.right||y.clientY<w.top||y.clientY>w.bottom)&&l.close()})}}var oa=0,fc=Promise.resolve();async function hc(r){let l=++oa;t?.stop(),Jn();let g=document.querySelectorAll("dialog[open]");if(g.length&&(fc=Promise.all(Array.from(g,_=>new Promise(G=>{_.addEventListener("close",()=>G(),{once:!0}),_.close()})))),await fc,l!==oa)return;let y=new URLSearchParams(r);Yf();let[w,A]=(y.get("compare")??"1010,2026").split(",").map(Number);Qn(w,A,y.get("active")==="a"?"a":"b");let k=y.get("garden"),T=Number(y.get("year"));if(!y.has("year")&&Object.hasOwn(m.december,y.get("winter"))&&(T=2026),k&&Object.hasOwn(m.landscape,k)){let[_,G]=m.landscape[k];(!b.includes(T)||T<_||T>=G)&&(T=b.find(V=>_<=V&&V<G)),y.set("camera",m.gardenFocus[k].camera.join(","))}b.includes(T)&&Qn(Ft==="a"?T:b[Rt.a],Ft==="b"?T:b[Rt.b],Ft);let I=Fs(y);if(r==="roadmap"){Rn("city-help");let _=o("roadmap");return _.open=!0,_.querySelector("summary").focus(),_.scrollIntoView(),I}if(!await I||l!==oa)return;let z=y.get("object")??r,S=Object.hasOwn(m.sites,z)?m.sites[z].row:Number(z);Object.hasOwn(m.essays,z)?await b0(z):Number.isInteger(S)&&S>0&&S<=m.city.count&&await Zn(S,b.includes(T)?E(T):Rt[Ft],!b.includes(T))}function r2(){ff(),gf(),lf(e2),o2(),n2(),window.addEventListener("hashchange",r=>{hc(new URL(r.newURL).hash.slice(1))}),hc(location.hash.slice(1))}r2()})();})();
