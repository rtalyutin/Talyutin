"use strict";(()=>{var Mo=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function st(l,v){let r=Math.imul(l+141,374761393)^Math.imul(v+735,668265263);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}var Kt=(l,v,r)=>l+(v-l)*r,Ao=l=>l-Math.floor(l),_s=l=>Math.max(0,Math.min(1,l));function ft(l){let v=_s(l);return v*v*(3-2*v)}function Be(l,v,r,c=r){let b=l*r,y=v*c,k=Math.floor(b),A=Math.floor(y),w=k&r-1,I=A&c-1,T=k+1&r-1,m=A+1&c-1,h=ft(b-k),x=ft(y-A);return Kt(Kt(st(w,I),st(T,I),h),Kt(st(w,m),st(T,m),h),x)-.5}var zs=Math.PI*2;function Ds(l,v,r){let c=Be(v,r,4),b=Be(v,r,32),y=Be(v,r,128),k=Be(v,r,256),A=Math.max(0,-y-.17)*3,w=.13*y+.12*k-.15*A,I=1+w+.1*b,T=7e-4*y+6e-4*k,m;if(l==="brick"||l==="paving"){let h=l==="paving",x=h?18:16,C=h?12:8,F=r*x+(h?.11:.026)*b,P=Math.floor(F),U=(P+x)%x,O=v*C+U%2*.5+(h?.47:.09)*st(U,0)+(h?.12:.025)*b,j=st((Math.floor(O)+C)%C,U),V=Math.abs(Ao(O)-.5),W=Math.abs(Ao(F)-.5),K=Math.min((.5-V)*(h?1.5:3.1),.5-W)-.054*A,te=ft((K-.014)/(h?.15:.083)),ie=(.5-V*V-W*W)*te;T+=(h?.011:.0045)*te+(h?.014:.002)*ie+.0017*b,I*=Kt(h?.61:1.26,.98+.32*(j-.5)+.1*c,te),m=Kt(.94,h?.59:.77,te)+.13*y}else if(l==="timber"){let h=Math.floor(r*8),x=Ao(r*8),C=Ao(v+st(h,8))-.5,F=x-.26-.48*st(h,2),P=Math.exp(-C*C*790-F*F*29),U=Be(v,r,4,16)+P*F*2.7,O=r+.012*U,j=Be(v,O,8,128),V=Math.sin(zs*(O*64+.46*Be(v,O,4,32))),W=ft((Be(v,O,8,256)-.25)*6),K=ft(Math.min(x,1-x)*12);T+=.004*K+.009*Math.sin(Math.PI*x)+.0016*j-.001*W-.002*P,I=(.97+.25*(st(h,3)-.5)+.24*j+.054*V-.26*W-.19*P+.4*w)*(.56+.44*K),m=.73+.1*j+.16*W}else if(l==="plaster"){let h=Be(v,r,8)+.53*b+.2*y,x=ft((-h-.31)*7);T+=.0013*b+.002*c-.0013*x,I=1+.63*w+.08*h+.065*c-.105*x,m=.82+.08*b+.09*x}else if(l==="stone"){let h=Be(v+.043*b,r+.04*c,8,16),x=ft((.048-Math.abs(h+.12))*20);T+=.0023*b+.002*h-.0013*A,I+=.21*h+.12*c-.08*x-.09*A,m=.72+.21*b+.14*A}else{let h=Be(v,r,64),x=ft((h+.27*y-.17)*5);T+=.006*b+.002*h+.005*x,I+=.25*b+.25*c+.21*h+.14*x-.11*A,m=.91-.24*x+.07*b}return[I,T,m]}async function fi(l,v){let r=performance.now(),c=l*l,b=new Uint8ClampedArray(c*Mo.length*4),y=new Float32Array(c);for(let[k,[A,w,I]]of Mo.entries()){let T=k*c;for(let m=0;m<c;m++){(m&2047)===0&&(v?.throwIfAborted(),performance.now()-r>6&&(await(globalThis.scheduler?.yield?.()??new Promise(F=>setTimeout(F,0))),r=performance.now()));let[h,x,C]=Ds(A,(m%l+.5)/l,(Math.floor(m/l)+.5)/l);y[m]=x,b[4*(T+m)]=h*127.5,b[4*(T+m)+3]=C*255}for(let m=0;m<c;m++){let h=m%l,x=y[h+1===l?m+1-l:m+1]-y[h?m-1:m+l-1],C=y[(m+l)%c]-y[(m+c-l)%c];b[4*(T+m)+1]=128+x*l*63.5/w,b[4*(T+m)+2]=128+C*l*63.5/I}}return new Uint8Array(b.buffer)}function Cs(l,v,r){let c=v?128:256,b=l.createTexture(),y=l.TEXTURE_2D_ARRAY;l.activeTexture(l.TEXTURE7),l.bindTexture(y,b),l.texImage3D(y,0,l.RGBA8,c,c,Mo.length,0,l.RGBA,l.UNSIGNED_BYTE,r),l.generateMipmap(y),l.texParameteri(y,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texParameteri(y,l.TEXTURE_MAG_FILTER,l.LINEAR);let k=l.getExtension("EXT_texture_filter_anisotropic");return k&&!v&&l.texParameterf(y,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,l.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),b}function Ps(l){function v(r){return Object.entries(l).filter(([,b])=>b===r).map(([b])=>"rgb=="+Number.parseInt(b.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${v("plaster")}))return 2;
 if(k==0&&(${v("stone")}))return 3;
 return -1;
}`}var on=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${Mo.map(([,l,v])=>"vec2("+l+","+v+")").join(",")});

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
`;function di(l,v,r,c,b,y){let{objectVertex:k,objectFragment:A,landVertex:w,landFragment:I}=r,T=C=>C.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),m=T(k).replace("// HISTORICAL_CLASSIFIER",Ps(c)),h={};for(let[C,F,P]of[["objects",m,A],["land",w,I]])h[C]=new v(l,F,T(P));let x=Cs(l,b,y);return{...h,bind(C,F){l.uniform1i(C.at("moving"),Number(F)),l.activeTexture(l.TEXTURE7),l.bindTexture(l.TEXTURE_2D_ARRAY,x),l.uniform1i(C.at("finishes"),7),l.uniform1f(C.at("detailRange"),b?45:100)},dispose(){l.deleteTexture(x);for(let C of Object.values(h))l.deleteProgram(C.program)}}}var nn={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},Ls=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],Ns=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function Os(l,v,r){let c=[],b=[],y={routes:c,posts:b};if(l>=1930)return y;function k(A,w,I,T,m=0){c.push({key:A,material:nn[w],width:I,points:T,taper:m})}for(let A of v)if(Ns.has(A))for(let[w,I,T]of r.gardens[A].ways)A==="green-ilyinsky"&&T!==r.gardens[A].ways[0][2]||k(A,A==="green-ruins"?"works":w,I,T);return l>=1900&&(k("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),l>=1902&&k("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),l>=1905&&l<1918&&k("volga","promenade",6.8,[[374.7,480],[354,531]],3),l>=1902&&v.includes("green-lyceum")&&(k("portico","sand",4.6,[[718,-319],[728,-318],[733,-314],[740,-307]],3),k("frontage","sand",4.2,[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]],2),k("entrance","sand",2.9,[[739.9,-306.32],[745.4,-309.8]]),k("margin","verge",3.1,[[734.5,-323.01],[742.48,-310.31]],1.3),k("margin","verge",3.1,[[744.6,-306.92],[750.98,-296.77]],1.3),b.push([738.12,-317.25,"lantern"])),l>=1909&&l<1918&&(b.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),l>=1910&&b.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),y}var $e=64,Te=2,Pe=$e*Te+2,Ft=Pe*Pe*4,hi=(l,v)=>l+16+(v+16)*32,Us=l=>Math.min(1,Math.max(0,l)),sn=(l,v)=>4*(1+l+Pe*(1+v));function qs(l,v){let r=new Uint8Array(1024),c=1;function b(I,T){let m=Math.floor(I/$e),h=Math.floor(T/$e);if(Math.abs(m+.5)>=16||Math.abs(h+.5)>=16)throw new RangeError("street atlas bounds");let x=hi(m,h);r[x]||(r[x]=c++)}let y=[];for(let I of l){let{points:T,width:m}=I,h=0;for(let x=1;x<T.length;x++){let[C,F]=T[x-1],[P,U]=T[x],O=P-C,j=U-F,V=Math.hypot(O,j);if(!V)continue;y.push({route:I,x:C,y:F,dx:O/V,dy:j/V,start:h,length:V});let W=m/2+2,K=Math.ceil(V/8);for(let te=0;te<=K;te++){let ie=C+O*te/K,pe=F+j*te/K;for(let le of[-W-4,W+4])for(let Y of[-W-4,W+4])b(ie+le,pe+Y)}h+=V}I.length=h}for(let{x:I,y:T}of v)for(let m of[-18,18])for(let h of[-18,18])b(I+m,T+h);if(c>255)throw new RangeError("street atlas capacity");let k=new Uint8Array(c*Ft),A=[];for(let I=0;I<1024;I++){let T=r[I];if(!T)continue;let m=I%32,h=Math.floor(I/32);k[4*(m+h*Pe)]=T,A.push({x:(m-16)*$e,y:(h-16)*$e,offset:T*Ft,blocks:new Uint8Array(Pe*Pe)})}function w(I,T){let m=Math.floor(I/$e),h=Math.floor(T/$e);if(m<-16||m>=16||h<-16||h>=16)return 0;let x=r[hi(m,h)];return x?x*Ft+sn(Math.floor(Te*(I-m*$e)),Math.floor(Te*(T-h*$e))):0}return{data:k,pages:A,segments:y,locate:w,count:c}}function js({data:l,pages:v,segments:r}){for(let{x:c,y:b,dx:y,dy:k,length:A,start:w,route:I}of r){let{width:T,taper:m,material:h}=I,x=T*.5+1;for(let C of v){let F=c-C.x,P=b-C.y,U=Math.max(-1,Math.floor((F+Math.min(0,y*A)-x)*Te)),O=Math.max(-1,Math.floor((P+Math.min(0,k*A)-x)*Te)),j=Math.min(Pe-2,Math.ceil((F+Math.max(0,y*A)+x)*Te)),V=Math.min(Pe-2,Math.ceil((P+Math.max(0,k*A)+x)*Te));if(!(j<U||V<O))for(let W=O;W<=V;W++)for(let K=U;K<=j;K++){let te=(K+.5)/Te-F,ie=(W+.5)/Te-P,pe=Math.min(A,Math.max(0,te*y+ie*k)),le=Math.hypot(te-pe*y,ie-pe*k);if(le>=x)continue;let Y=m?Us(Math.min(w+pe,I.length-w-pe)/m):1,$=C.offset+sn(K,W);Y*(x-le)<=l[$]*l[$+1]/7650||(l[$]=Math.round((x-le)*30),l[$+1]=Math.round(Y*255),l[$+2]=Math.max(0,Math.round((h===nn.promenade?4+k*te-y*ie:le)*28)),l[$+3]=h)}}}}function Bs({data:l,bottom:v}){let r=1/0,c=-1/0,b=1/0,y=-1/0,k=Math.max(1,v+.65);for(let w=0;w<l.length;w+=4)l[w+2]>k||(r=Math.min(r,l[w]),c=Math.max(c,l[w]),b=Math.min(b,l[w+1]),y=Math.max(y,l[w+1]));if(r>c)return[];if(Math.max(c-r,y-b)<55||Math.min(c-r,y-b)<3)return[[r,b,c,y]];let A=[];for(let w=0;w<l.length;w+=12)Math.min(l[w+2],l[w+6],l[w+10])>k||A.push([Math.min(l[w],l[w+4],l[w+8]),Math.min(l[w+1],l[w+5],l[w+9]),Math.max(l[w],l[w+4],l[w+8]),Math.max(l[w+1],l[w+5],l[w+9])]);return A}function $s(l,v,r,c,b,y,k,A,w){for(let[I,T,m,h]of A){let x=(I+m)*.5*y,C=(T+h)*.5*k,F=v-l.x+c*x-b*C,P=r-l.y+b*x+c*C,U=(m-I)*.5*y+.21,O=(h-T)*.5*k+.21,j=Math.abs(c)*U+Math.abs(b)*O,V=Math.abs(b)*U+Math.abs(c)*O,W=Math.max(-1,Math.floor((F-j)*Te)),K=Math.min(Pe-2,Math.ceil((F+j)*Te)),te=Math.max(-1,Math.floor((P-V)*Te)),ie=Math.min(Pe-2,Math.ceil((P+V)*Te));if(!(K<W||ie<te))for(let pe=te;pe<=ie;pe++)for(let le=W;le<=K;le++){let Y=(le+.5)/Te-F,$=(pe+.5)/Te-P;if(Math.abs(Y*c+$*b)>U||Math.abs($*c-Y*b)>O)continue;let fe=sn(le,pe)/4;l.blocks[fe]=Math.max(l.blocks[fe],w)}}}function Xs({meta:l,forms:v},r,c,b,y,k){let A=r.positions,w=new Map;if(y.pages.length){for(let I=1;I<=l.count;I++){let T=I*16;if(c<A[T+11]||c>=A[T+15])continue;let m=A[T],h=A[T+1],x=b(I),C=x[0],F=v.get(C);if(!F||x[6]==="navigation"||C==="reed")continue;if(C==="park-light"&&m>=-300&&m<=-210&&h>=280&&h<=510){(c>=1909&&c<1918||c>=1924&&c<1930)&&k.push({x:m,y:h,z:A[T+2]+3.85*A[T+6],type:"existing",id:I});continue}let P=A[T+4],U=A[T+5],O=F.radius*Math.max(P,U)+1;if(!(m+O<-1024||m-O>1024||h+O<-1024||h-O>1024)){for(let j of y.pages)if(!(m+O<j.x||h+O<j.y||m-O>j.x+$e||h-O>j.y+$e)){if(!w.has(C)){let V=["tree","garden","grove","avenue"].includes(x[6])||["garden-lime","orchard-apple","garden-spruce"].includes(C);w.set(C,V?[[-.24,-.24,.24,.24]]:Bs(F))}$s(j,m,h,Math.cos(A[T+3]),Math.sin(A[T+3]),P,U,w.get(C),F.top*A[T+6]>1.8?2:1)}}}for(let{offset:I,blocks:T}of y.pages)for(let m=0;m<T.length;m++)T[m]&&(y.data[I+4*m+1]=0)}}function Gs(l,v){let r=[];for(let b of l.pages)r[b.offset/Ft]=b.blocks;function c(b,y){let k=l.locate(b,y);return k&&r[Math.floor(k/Ft)][k%Ft/4]===2}for(let b=0;b<v.length;b++){let y=v[b],k=32+b;y.row=k;for(let A=-1;A<=128;A++){let w=(A+.5)*Math.PI/64,I=Math.cos(w),T=Math.sin(w),m=.25;for(;m<16&&!c(y.x+m*I,y.y+m*T);)m+=.25;l.data[4*(A+1+k*Pe)]=Math.round(m*255/16)}}}function ui(l,v,r,c){let{routes:b,posts:y}=Os(r,v.gardens,l.plan),k=y.map(([x,C,F])=>({x,y:C,z:v.surface.level(x,C)+(F==="arc"?5.15:3.45),type:F})),A=qs(b,k);js(A),Xs(l,v,r,c,A,k),Gs(A,k);let{data:w,count:I,locate:T}=A;function m(x,C){let F=T(x,C);if(!(!F||w[F]<=17||w[F+1]<=35)){if(w[F+3]!==nn.verge||y.some(([P,U])=>(P-x)**2+(U-C)**2<.32**2))return"sealed";if(w[F]>32&&w[F+1]>94)return"yard"}}let h=Ls.filter(([x])=>b.some(C=>C.key===x));return{data:w,count:I,side:Pe,lights:k,habitat:m,locate:T,visits:h}}function Vs(l){let v=l*l,r=new Uint8ClampedArray(v*4),c=new Float32Array(v),b=7721,y=()=>(b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296),k=14,A=16,w=Array.from({length:k*A},()=>[.14+.72*y(),.14+.72*y(),y()]);for(let T=0;T<l;T++)for(let m=0;m<l;m++){let h=(m+.5)/l*k,x=(T+.5)/l*A,C=Math.floor(h),F=Math.floor(x),P=1/0,U=1/0,O=0;for(let le=F-1;le<=F+1;le++)for(let Y=C-1;Y<=C+1;Y++){let[$,fe,we]=w[(Y+k)%k+(le+A)%A*k],re=(h-Y-$)**2+(x-le-fe)**2;re<P?(U=P,P=re,O=we):re<U&&(U=re)}let j=Math.sqrt(P),V=Math.sqrt(U)-j,W=.49+.19*O,K=Math.min(1,Math.max(0,Math.min(V*.61-.012,W-j)*5.15)),te=K*(2-K),ie=y()-.5,pe=T*l+m;c[pe]=.0017*ie+(.012+.012*O)*te*(1-.77*P),r[pe*4]=128*(.69+te*(.205+.405*O-.113*P)+.18*ie),r[pe*4+3]=255*(.96-te*(.12+.21*O)+.054*ie)}let I=127*l/(2*2.56);for(let T=0;T<l;T++)for(let m=0;m<l;m++){let h=T*l+m;r[h*4+1]=128+(c[T*l+(m+1)%l]-c[T*l+(m+l-1)%l])*I,r[h*4+2]=128+(c[(T+1)%l*l+m]-c[(T+l-1)%l*l+m])*I}return new Uint8Array(r.buffer)}function pi(l,v){let r=l.createTexture(),c=v?128:256;l.bindTexture(l.TEXTURE_2D,r),l.texImage2D(l.TEXTURE_2D,0,l.RGBA8,c,c,0,l.RGBA,l.UNSIGNED_BYTE,Vs(c)),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR);let b=l.getExtension("EXT_texture_filter_anisotropic");return b&&l.texParameterf(l.TEXTURE_2D,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v?2:4,l.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),l.generateMipmap(l.TEXTURE_2D),r}var mi=`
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
`;var Jt=6,bi=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,To=bi+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${Jt}];
uniform vec2 lampGainId[${Jt}];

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
`;function Hs(l){let v=[],r=0,c=(A,w,I)=>[Math.cos(A)*w,Math.sin(A)*w,I];function b(A,w,I,T){let m=w[0]-A[0],h=w[1]-A[1],x=w[2]-A[2],C=I[0]-A[0],F=I[1]-A[1],P=I[2]-A[2],U=h*P-x*F,O=x*C-m*P,j=m*F-h*C,V=Math.max(1e-8,Math.hypot(U,O,j));for(let W of[A,w,I])v.push(...W,U/V,O/V,j/V,T)}function y(A,w,I,T=0,m=10){for(let h=0;h<m;h++){let x=Math.PI*2*h/m+.33,C=Math.PI*2*(h+1)/m+.33,F=c(x,A,r),P=c(C,A,r),U=c(C,w,I),O=c(x,w,I);b(F,P,U,T),b(F,U,O,T)}r=I}r=-.24;let k=l?5.15:3.45;if(y(.178,.178,.12,1),y(.178,.122,.175),y(.122,.103,.55),y(.103,.117,.59,1),y(.117,.075,.66),y(.075,.049,k-.57),y(.052,.081,k-.52,1),y(.081,.071,k-.45),y(.071,.149,k-.27),l)y(.148,.173,k-.195,1),y(.173,.238,k-.073,2),y(.238,.21,k+.13,2),y(.21,.139,k+.216,2),y(.139,.337,k+.24),y(.337,.099,k+.37);else{y(.14,.221,k-.228,1,4),y(.221,.214,k-.2,0,4);let A=r;y(.207,.297,k+.218,2,4);for(let w=0;w<4;w++){let I=Math.PI*.5*w+.33,T=c(I-.075,.224,A),m=c(I+.075,.224,A),h=c(I+.058,.312,r),x=c(I-.058,.312,r);b(T,m,h,0),b(T,h,x,0)}y(.31,.323,k+.25,1,4),y(.323,.35,k+.272,0,4),y(.35,.073,k+.438,0,4)}return y(.082,.068,r+.068,1),y(.068,0,r+.103),new Float32Array(v)}var yi=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,Ws=yi+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,Ys=`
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
`,Ks=`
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
`,Js=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function gi(l,v,r,{header:c,lens:b,skyVertex:y,shadowLight:k,depthFragment:A}){let w=new v(l,c+b+yi+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",A),I=new v(l,c+b+Ws,c+b+k+Ys),T=new v(l,c+b+Ks,c+Js),m=new v(l,y,c+bi+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),h=pi(l,r),x=new Map;function C(F){if(!x.has(F)){let P=Hs(F==="arc"),U=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,U),l.bufferData(l.ARRAY_BUFFER,P,l.STATIC_DRAW),x.set(F,{buffer:U,vertices:P.length/7})}return x.get(F)}return{compact:r,mesh:C,paving:h,depth:w,posts:I,glow:T,sky:m,dispose(){l.deleteTexture(h);for(let{buffer:F}of x.values())l.deleteBuffer(F);for(let F of[w,I,T,m])l.deleteProgram(F.program)}}}function vi(l,v,r){let c=l.createVertexArray(),b=l.createBuffer();if(l.bindVertexArray(c),v){l.bindBuffer(l.ARRAY_BUFFER,v.buffer);for(let y=0;y<3;y++)l.enableVertexAttribArray(y),l.vertexAttribPointer(y,y===2?1:3,l.FLOAT,!1,28,y*12)}return l.bindBuffer(l.ARRAY_BUFFER,b),l.bufferData(l.ARRAY_BUFFER,new Float32Array(r),l.STATIC_DRAW),l.enableVertexAttribArray(3),l.vertexAttribPointer(3,4,l.FLOAT,!1,16,0),l.vertexAttribDivisor(3,1),l.bindVertexArray(null),{draw(){l.bindVertexArray(c),l.drawArraysInstanced(l.TRIANGLES,0,v?.vertices??6,r.length/4),l.bindVertexArray(null)},dispose(){l.deleteVertexArray(c),l.deleteBuffer(b)}}}var Eo=class{constructor(v,r,c,b,y,k){this.gl=v,this.programs=r;let{data:A,count:w,side:I,lights:T,habitat:m,visits:h}=ui(c,b,y,k);this.visits=h,this.habitat=m,this.lights=T,this.barriers=T.filter(C=>!C.id).map(({x:C,y:F})=>[C,F,C,F,.15]),this.field=v.createTexture();let x=v.TEXTURE_2D_ARRAY;v.bindTexture(x,this.field),v.texImage3D(x,0,v.RGBA8,I,I,w,0,v.RGBA,v.UNSIGNED_BYTE,A),v.texParameteri(x,v.TEXTURE_MIN_FILTER,v.LINEAR),v.texParameteri(x,v.TEXTURE_MAG_FILTER,v.LINEAR),v.texParameteri(x,v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE),v.texParameteri(x,v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE),this.groups=new Map;for(let C of["lantern","arc"]){let F=T.filter(P=>P.type===C).flatMap(({x:P,y:U})=>[P,U,b.surface.level(P,U),0]);F.length&&this.groups.set(C,vi(v,r.mesh(C),F))}T.length&&(this.halo=vi(v,null,T.flatMap(({x:C,y:F,z:P,type:U})=>[C,F,P,+(U==="lantern")])))}pools=new Float32Array(Jt*4);gains=new Float32Array(Jt*2);prepare(v,r){if(this.night=r,this.active=0,!r||!this.lights.length)return;let[c,b,y]=v.eye,k=this.programs.compact?70:120,A=this.lights.map(w=>({...w,d:Math.hypot(c-w.x,b-w.y,y-w.z)})).filter(w=>w.d<k).sort((w,I)=>w.d-I.d).slice(0,this.programs.compact?4:Jt);for(let w of A){let I=this.active++;this.pools.set([w.x,w.y,w.z,w.type==="lantern"?-w.row:w.row],I*4),this.gains.set([Math.min(1,(k-w.d)/(k*.32)),w.id??0],I*2)}}bind(v,r=!1){let c=this.gl;c.uniform1i(v.at("nocturne"),Number(this.night)),c.uniform1i(v.at("litCount"),this.active),this.active&&(c.uniform4fv(v.at("pools[0]"),this.pools),c.uniform2fv(v.at("lampGainId[0]"),this.gains)),c.activeTexture(c.TEXTURE8),c.bindTexture(c.TEXTURE_2D_ARRAY,this.field),c.uniform1i(v.at("blocks"),8),r&&v.sampler("roundStone",9,this.programs.paving)}draw(v,r,c=!1){if(!this.lights.length)return;let b=this.gl,y=c?this.programs.depth:this.programs.posts;y.use(v,r.centre,r.span),c||(b.uniform1i(y.at("nocturne"),Number(this.night)),y.sampler("shade",3,r.shadows.depth));for(let[k,A]of this.groups)c||b.uniform1i(y.at("electric"),+(k==="arc")),A.draw()}glow(v,r){if(!this.night||!this.halo)return;let c=this.gl;this.programs.glow.use(v,r.centre,r.span),c.depthMask(!1),c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE),this.halo.draw(),c.blendFunc(c.ONE,c.ZERO),c.disable(c.BLEND),c.depthMask(!0)}dispose(){this.gl.deleteTexture(this.field),this.halo?.dispose();for(let v of this.groups.values())v.dispose()}};function xi(l,v,r){let c=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(l),b=setTimeout(v,c?24e4:3e4),y;return c&&(y=setTimeout(v,6e4)),{received(k){!c||k<=0||(clearTimeout(y),y=setTimeout(v,3e4),r?.(k))},close(){clearTimeout(y),clearTimeout(b)}}}var ki=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function Ai(l){return ki.has(l)}function Mi(l,v,r){for(let c=1;c*16<l.length;c++){let b=c*16;if(l[b+11]>2026||l[b+15]<=2026)continue;let y=l[b],k=l[b+1];if(y<-300||y>400||k<-270||k>350)continue;let A=v(c)[0];if(!(A!=="auto"&&!ki.has(A)))for(let[w,I,T,m,h,x]of r){let C=y-w,F=k-I;if(Math.abs(C*T+F*m)<=h&&Math.abs(F*T-C*m)<=x){l[b+11]=l[b+15];break}}}}function Xe(l){if(!l)throw new Error("Invalid December 2026 geometry")}function Ei(l){let v=new DataView(l).getUint32(0,!0),r=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(l,4,v)));Xe(r.format==="YDW1"&&r.year===2026);for(let[k,A]of[[r.walks,6],[r.clearings,6],[r.barriers,5],[r.pools,5]])Xe(Array.isArray(k)&&k.length>0&&k.every(w=>w.length===A&&w.every(Number.isFinite)));Xe(r.walks.length===4&&r.walks.every(([,,k,A,w,I])=>Math.abs(k*k+A*A-1)<1e-4&&w>0&&I>0)),Xe(r.roads.length>0&&r.roads.every(k=>k.length===4&&k.every(Number.isFinite)));let c=4+Math.ceil(v/4)*4;function b(k){Xe(Number.isSafeInteger(k)&&k>=0&&c+k<=l.byteLength);let A=new Uint8Array(l,c,k);return c+=k,A}let y=r.models.map(([k,A,w,I,T])=>{Xe(A>0&&w>0&&w%3===0&&T>0&&[A,w,I,T].every(Number.isInteger));let m=b(A*16),h=b(w*4),x=b(I*20),C=b(T*24),F=new Uint32Array(l,h.byteOffset,w);return Xe(F.every(P=>P<A)),{name:k,vertices:m,indices:h,lights:x,poses:C,count:T}});return Xe(c===l.byteLength),{...r,models:y}}function Ti(l,v,r){let{vertices:c,indices:b}=l.models.find(m=>m.name==="linden"),y=new Float32Array(c.buffer,c.byteOffset,c.length/4),k=new Uint32Array(b.buffer,b.byteOffset,b.length/4),A=new Float32Array(k.length*4),w=new Uint8Array(A.buffer),I=0;for(let m=2;m<y.length;m+=4)I=Math.max(I,y[m]);let T=0;for(let m=0;m<k.length;m+=3){let h=4*k[m],x=4*k[m+1],C=4*k[m+2];if(r){let F=y[x]-y[h],P=y[x+1]-y[h+1],U=y[x+2]-y[h+2],O=y[C]-y[h],j=y[C+1]-y[h+1],V=y[C+2]-y[h+2];if(Math.hypot(P*V-U*j,U*O-F*V,F*j-P*O)<.095)continue}for(let F of[h,x,C]){for(let P=0;P<3;P++)A[T+P]=y[F+P]*v/I;w.set([89,68,61,10],4*(T+3)),T+=4}}return A.subarray(0,T)}var Qt=[-320,-320,768,704],Zt=[-2560,-1728,4608,4608];function wi(l,v,r,c){let b=c?Qt:Zt,y=c?2:1/3,k=document.createElement("canvas");k.width=b[2]*y,k.height=b[3]*y;let A=k.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,k.width,k.height),A.setTransform(y,0,0,y,-b[0]*y,-b[1]*y),A.globalCompositeOperation="lighter";for(let[I,T,m,h,x]of v){let C=A.createRadialGradient(I,T,0,I,T,m),F=(h&16777215).toString(16).padStart(6,"0");for(let[P,U]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])C.addColorStop(P,"#"+F+Math.round(x*U*255).toString(16).padStart(2,"0"));A.fillStyle=C,A.fillRect(I-m,T-m,2*m,2*m)}if(c){A.globalCompositeOperation="destination-out";let I={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:T,poses:m}of c){let h=I[T];if(!h)continue;let x=new Float32Array(m.buffer,m.byteOffset,m.byteLength/4);for(let C=0;C<x.length;C+=6){let F=x[C+5]*h;A.save(),A.translate(x[C],x[C+1]),A.rotate(T==="digits"?Math.atan2(x[C+4],x[C+3])+Math.PI/2:-.43),T==="digits"?A.scale(3.9,.83):h<1.3&&(A.scale(1.7,.89),A.translate(F*.56,0));let P=F*1.52,U=A.createRadialGradient(0,0,0,0,0,P);U.addColorStop(0,"rgba(0,0,0,.68)"),U.addColorStop(.43,"rgba(0,0,0,.40)"),U.addColorStop(1,"rgba(0,0,0,0)"),A.fillStyle=U,A.fillRect(-P,-P,P*2,P*2),A.restore()}}}let w=r(l,k);return k.width=k.height=1,w}var Fo=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${Qt[0]}.,${Qt[1]}.))/vec2(${Qt[2]}.,${Qt[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${Zt[0]}.,${Zt[1]}.))/vec2(${Zt[2]}.,${Zt[3]}.);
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
`,Qs=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,Zs=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,er=`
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
`,tr=`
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
`,or=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,St=16711680;function nr(){let l=[];function v(r,c){let b=r*Math.PI/10,y=c*Math.PI/10,k=.926*Math.sin(y);return[k*Math.cos(b),k*Math.sin(b),1.014-.926*Math.cos(y),0]}for(let r=0;r<20;r++)for(let c=0;c<10;c++){let b=v(r,c),y=v(r+1,c),k=v(r+1,c+1),A=v(r,c+1);c&&l.push(...b,...y,...k),c<9&&l.push(...k,...A,...b)}return new Float32Array(l)}var Ro=class{buffers=[];arrays=[];batches=[];constructor(v,r,{Pipeline:c,header:b,lens:y,air:k,paint:A,winterModels:w=[]}){this.gl=v;let[I,T,m,h]=r.walks;this.laneAxis=h.slice(0,4),this.laneExtent=h.slice(4),this.globes=[];for(let{name:C,poses:F}of r.models){if(C!=="laceBird"&&C!=="rosette")continue;let P=new Float32Array(F.buffer,F.byteOffset,F.length/4);for(let U=0;U<P.length;U+=6)this.globes.push(P[U],P[U+1])}Xe(this.globes.length===6),this.musicAxis=m.slice(0,4),this.musicExtent=m.slice(4),this.cinemaAxis=I.slice(0,4),this.merchantAxis=T.slice(0,4),this.walkExtents=[...I.slice(4),...T.slice(4)];let x=b+y+Qs;try{this.map=wi(v,r.pools,A,r.models);let C=new ArrayBuffer(r.roads.length*20),F=new Uint8Array(C),P=new Float32Array(C),U=r.roads.map(([O,j,V,W],K)=>{P.set([O,j,V+4.4,-8*W],K*5);let te=K%9===1;return F.set(te?[184,216,255,190]:[255,192,116,206],K*20+16),[O,j,18+W*13,te?12641023:16763796,.41*W]});this.roads=wi(v,U,A),this.roadPoints=this.array(F,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=r.roads.length,v.bindVertexArray(null),this.solid=new c(v,x+Zs,b+y+k+Fo+er),this.stars=new c(v,x+tr,b+or);for(let O of r.models){let{name:j,count:V,vertices:W,indices:K,lights:te,poses:ie}=O,pe=this.buffer(ie),le=this.array(W,pe,!1);this.buffer(K,v.ELEMENT_ARRAY_BUFFER);let Y=te.length?this.array(te,pe,!0):null,$=j==="laceBird"||j==="rosette",fe=$?nr():null,we=new Float32Array(W.buffer,W.byteOffset,W.length/4),re=0;for(let ke=0;ke<we.length;ke+=4)re=Math.max(re,Math.hypot(we[ke],we[ke+1],we[ke+2]));this.batches.push({name:j,finish:j==="ice"?1:j==="hall"?2:j==="slope"?3:0,feature:St+1+w.indexOf($?"laceBird":j),shell:fe&&{mesh:this.array(fe,pe,!1),count:fe.length/4},count:V,radius:re,instances:pe,poses:new Float32Array(ie.buffer,ie.byteOffset,ie.length/4),visible:new Float32Array(V*6),mesh:le,points:Y,faces:K.length/4,bulbs:te.length/20}),v.bindVertexArray(null)}}catch(C){throw this.dispose(),C}}buffer(v,r=this.gl.ARRAY_BUFFER){let c=this.gl,b=c.createBuffer();return Xe(b),this.buffers.push(b),c.bindBuffer(r,b),c.bufferData(r,v,c.STATIC_DRAW),b}array(v,r,c){let b=this.gl,y=b.createVertexArray();Xe(y),this.arrays.push(y),b.bindVertexArray(y),this.buffer(v);let k=(A,w,I,T,m)=>{b.enableVertexAttribArray(A),b.vertexAttribPointer(A,w,I,!1,T,m)};return k(0,3,b.FLOAT,c?20:16,0),k(1,4,b.UNSIGNED_BYTE,c?20:16,c?16:12),c&&k(4,1,b.FLOAT,20,12),b.bindBuffer(b.ARRAY_BUFFER,r),k(2,3,b.FLOAT,24,0),k(3,3,b.FLOAT,24,12),b.vertexAttribDivisor(2,1),b.vertexAttribDivisor(3,1),y}cull(v,r,c){let b=this.gl,y=b.drawingBufferHeight/(2*v.vertical);for(let k of this.batches){let{poses:A,visible:w,radius:I}=k,T=0;for(let m=0;m<A.length;m+=6){let h=(I+1)*A[m+5],x=r(v,A[m],A[m+1],A[m+2],h);!Number.isFinite(x)||h*y/x<(c?2.2:.67)||(w.set(A.subarray(m,m+6),T),T+=6)}k.count=T/6,T&&(b.bindBuffer(b.ARRAY_BUFFER,k.instances),b.bufferSubData(b.ARRAY_BUFFER,0,w,0,T))}}draw(v,r,c,b){let{gl:y,solid:k,stars:A}=this;r||this.cull(v,c,b),k.use(v,[0,0,0],1),k.sampler("lamps",5,this.map),k.sampler("streets",6,this.roads),y.uniform1i(k.at("december"),1),y.uniform1i(k.at("picking"),Number(r));for(let w of this.batches)w.count&&(y.uniform1i(k.at("finish"),w.finish),y.uniform1i(k.at("feature"),w.feature),y.bindVertexArray(w.mesh),y.drawElementsInstanced(y.TRIANGLES,w.faces,y.UNSIGNED_INT,0,w.count),r&&w.shell&&(y.bindVertexArray(w.shell.mesh),y.drawArraysInstanced(y.TRIANGLES,0,w.shell.count,w.count)));if(!r){A.use(v,[0,0,0],1),y.uniform1f(A.at("height"),y.drawingBufferHeight),y.depthMask(!1),y.enable(y.BLEND),y.blendFunc(y.ONE,y.ONE);for(let w of this.batches)w.count&&w.points&&(y.bindVertexArray(w.points),y.drawArraysInstanced(y.POINTS,0,w.bulbs,w.count));v.eye[2]>52&&(y.bindVertexArray(this.roadPoints),y.drawArraysInstanced(y.POINTS,0,this.roadCount,1)),y.disable(y.BLEND),y.depthMask(!0)}y.bindVertexArray(null)}dispose(){let v=this.gl;for(let r of this.arrays)v.deleteVertexArray(r);for(let r of this.buffers)v.deleteBuffer(r);this.map&&v.deleteTexture(this.map),this.roads&&v.deleteTexture(this.roads),this.solid&&v.deleteProgram(this.solid.program),this.stars&&v.deleteProgram(this.stars.program)}};var Io=[628,-492,316,440],dt=2,Ri=l=>Math.max(0,Math.min(1,l));function rn([l,v,r,c]){let b=document.createElement("canvas");b.width=r*dt,b.height=c*dt;let y=b.getContext("2d",{willReadFrequently:!0});return y.setTransform(dt,0,0,dt,-l*dt,-v*dt),y.lineJoin=y.lineCap="round",y}function Fi(l,v,r){let c=rn(r);return c.drawImage(l,...v.origin,...v.grid.map(b=>(b-1)*v.cell)),c.getImageData(0,0,c.canvas.width,c.canvas.height).data}function Si(l,v,r,c,b,y,k){let[A,w,I,T]=y,m=rn(y),h=rn(y),{plan:x,forms:C,meta:F}=l,P=v.positions;function U(Y){m.beginPath();for(let[$,fe]of Y)m.lineTo($,fe)}let O={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let Y of v.gardens)for(let[$,fe]of x.gardens[Y].plots)U(fe),m.fillStyle=O[$]?`rgb(${O[$]},0,0)`:"blue",m.fill();for(let Y of v.gardens)for(let[,$,fe]of x.gardens[Y].ways)U(fe),m.globalCompositeOperation="destination-over",m.strokeStyle="lime",m.lineWidth=$+2.6,m.stroke(),m.globalCompositeOperation="source-over",m.strokeStyle="blue",m.lineWidth=$+.5,m.stroke();let j=new Map;for(let Y=1;Y<=F.count;Y++){let $=Y*16;if(r<P[$+11]||r>=P[$+15])continue;let fe=P[$],we=P[$+1],re=c(Y),ke=re[0],se=C.get(ke);if(!se||re[6]==="navigation"||ke==="reed")continue;let De=se.radius*Math.max(P[$+4],P[$+5])+6;if(fe+De<A||fe-De>A+I||we+De<w||we-De>w+T)continue;if(["tree","garden","grove","avenue"].includes(re[6])||["garden-lime","orchard-apple","garden-spruce"].includes(ke)){let ye=Math.max(.35,P[$+4]*.24);h.fillStyle="rgba(0,255,0,.62)",h.beginPath(),h.arc(fe,we,3+ye,0,7),h.fill(),m.fillStyle="blue",m.beginPath(),m.arc(fe,we,ye,0,7),m.fill();continue}if(!j.has(ke)){let ye=1/0,xe=1/0,Re=-1/0,ot=-1/0,Ve=se.data;for(let He=0;He<Ve.length;He+=4)ye=Math.min(ye,Ve[He]),xe=Math.min(xe,Ve[He+1]),Re=Math.max(Re,Ve[He]),ot=Math.max(ot,Ve[He+1]);j.set(ke,[ye,xe,Re-ye,ot-xe])}let[tt,J,Se,Ge]=j.get(ke);if(Se*P[$+4]>80||Ge*P[$+5]>80){m.save(),m.translate(fe,we),m.rotate(P[$+3]),m.fillStyle=m.strokeStyle="blue",m.lineWidth=.6;let ye=se.data;for(let xe=0;xe<ye.length;xe+=12){m.beginPath();for(let Re=xe;Re<xe+12;Re+=4)m.lineTo(ye[Re]*P[$+4],ye[Re+1]*P[$+5]);m.closePath(),m.fill(),m.stroke()}m.restore();continue}let Le=(ye,xe,Re)=>{ye.save(),ye.translate(fe,we),ye.rotate(P[$+3]),ye.fillStyle=Re,ye.fillRect(tt*P[$+4]-xe,J*P[$+5]-xe,Se*P[$+4]+2*xe,Ge*P[$+5]+2*xe),ye.restore()};m.globalCompositeOperation="destination-over",Le(m,1.1,"lime"),m.globalCompositeOperation="source-over",Le(m,.28,"blue");let ht={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[ke];ht&&Le(h,5,`rgb(${ht},0,0)`)}let V=m.canvas.width,W=m.canvas.height,K=m.getImageData(0,0,V,W).data,te=h.getImageData(0,0,V,W).data,[ie,pe]=v.covers.map(Y=>b.get(Y)),le=Y=>ie[Y]+(pe[Y]-ie[Y])*v.blend;return(Y,$)=>{let fe=Math.floor((Y-A)*dt),we=Math.floor(($-w)*dt);if(fe<0||fe>=V||we<0||we>=W)return;let re=4*(fe+we*V);if(K[re+2])return;let ke=k?.(Y,$);if(ke==="sealed")return;let se=v.surface.level(Y,$);if(se<.28)return;let De=Ri(1-se/3),tt=te[re+1]/255,J=te[re]/255,Se=ke==="yard"?O.yard:K[re],Ge=K[re+1]/255,Le=le(re+1)-le(re);if(!Se&&(Le<4||le(re)>145))return;let ht=.5+.24*Math.sin(.63*Y+.26*$+Math.sin($))+.17*Math.sin(1.43*$-.76*Y)+.09*Math.cos(3*Y+$),xe=J?"waste":Se===120?"lawn":Se===40||Se===80?"garden":Se||Ge?"yard":De>.1?"bank":"meadow",[Re,ot,Ve]=ir[xe],He=Ve*(.18+.82*ht)*(1-.55*tt)*(1-.77*Ge)*(1-.94*J)*(Se?1:Ri(Le/14));return{type:xe,density:He,wet:De,wear:Ge,shade:tt,disturbed:J,low:Re,high:ot,patch:ht}}}var ir={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function Ii(l,v,r){let c=Math.imul(l,73856093)^Math.imul(v,19349663)^Math.imul(r,83492791);return c=Math.imul(c^c>>>16,2146121005),c=Math.imul(c^c>>>15,2221713035),((c^c>>>16)>>>0)/4294967296}function sr({grid:l,origin:v,cell:r},c,b,y){let k=(b-v[0])/r,A=(y-v[1])/r,w=Math.floor(k)+l[0]*Math.floor(A),I=k%1,T=A%1,m=h=>Math.max(0,c[w+h]);return m(0)*(1-Math.max(I,T))+m(l[0]+1)*Math.min(I,T)+m(I>T?1:l[0])*Math.abs(I-T)}var rr=`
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
}`,ar=`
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
}`;function cr(){let l=document.createElement("canvas");l.width=l.height=64;let v=l.getContext("2d");for(let r=0;r<11;r++){let c=4+r*5.5,b=Ii(r,1,7)*29;v.beginPath(),v.moveTo(20+r*2,64),v.quadraticCurveTo(c,30,c,b),v.quadraticCurveTo(c+3,30,26+r*2,64),v.fill()}return l}var Fe=8,So=class{tiles=new Map;constructor(v,r,c,b,y,k){this.gl=v,this.program=r,this.habitat=b,this.meta=y,this.surface=k,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=c(v,cr())}tile(v,r){let c=v+","+r;if(this.tiles.has(c))return this.tiles.get(c);let b=this.gl,y=[],k=0,A=this.mobile?8:18;for(let m=0;m<A;m++){for(let h=0;h<Fe*Fe;h++){let x=v*Fe+h%Fe,C=r*Fe+Math.floor(h/Fe),F=ie=>Ii(x,C,m*7+ie),P=x+F(1),U=C+F(2),O=this.habitat(P,U);if(!O||F(3)>=O.density)continue;let j=sr(this.meta,this.surface.values,P,U);if(j<.22)continue;let V=O.type==="meadow"||O.type==="bank"||O.type==="waste",W=F(4),K=O.type==="bank"&&W<.55?7:V&&W<.018?6:V&&W<.16?5:W>.86?4:Math.floor(F(5)*4),te=O.low+(O.high-O.low)*(.54*O.patch+.46*F(6));y.push(P,U,j-.012,te,F(0),K,O.wet,O.disturbed)}m===(this.mobile?1:3)&&(k=y.length/8)}let w=b.createVertexArray(),I=b.createBuffer();b.bindVertexArray(w),b.bindBuffer(b.ARRAY_BUFFER,I),b.bufferData(b.ARRAY_BUFFER,new Float32Array(y),b.STATIC_DRAW);for(let m=0;m<2;m++)b.enableVertexAttribArray(m),b.vertexAttribPointer(m,4,b.FLOAT,!1,32,m*16),b.vertexAttribDivisor(m,1);let T={vao:w,buffer:I,middle:k,count:y.length/8,tx:v,ty:r};return this.tiles.set(c,T),T}draw(v,r){let c=this.gl,b=this.program,[y,k]=this.ranges;b.use(v,r.centre,r.span),r.street.bind(b),b.sampler("shade",3,r.shadows.depth),b.sampler("blades",5,this.card),c.uniform1f(b.at("time"),performance.now()*.001),c.uniform2fv(b.at("ranges"),this.ranges);let[A,w]=v.eye,I=(m,h)=>Math.hypot((m+.5)*Fe-A,(h+.5)*Fe-w);for(let[m,h]of this.tiles)I(h.tx,h.ty)>k+18&&this.drop(m,h);let T=!1;for(let m=Math.floor((A-k)/Fe);m<=Math.floor((A+k)/Fe);m++)for(let h=Math.floor((w-k)/Fe);h<=Math.floor((w+k)/Fe);h++){let x=I(m,h);if(x>k+6)continue;let C=(m+.5)*Fe-A,F=(h+.5)*Fe-w,P=Math.abs(C*v.right[0]+F*v.right[1]),U=C*v.forward[0]+F*v.forward[1];if(Math.abs(v.forward[2])<.5&&P>v.horizontal*(U+12)+7)continue;let O=this.tile(m,h);O.count&&(c.bindVertexArray(O.vao),x<y+6&&(c.uniform1i(b.at("card"),0),c.drawArraysInstanced(c.TRIANGLES,0,this.mobile?108:180,O.count),T=!0),x>y*.68-6&&O.middle&&(c.uniform1i(b.at("card"),1),c.drawArraysInstanced(c.TRIANGLES,0,6,O.middle)))}return c.bindVertexArray(null),T}drop(v,r){this.gl.deleteBuffer(r.buffer),this.gl.deleteVertexArray(r.vao),this.tiles.delete(v)}dispose(){for(let[v,r]of this.tiles)this.drop(v,r);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function _i(l,v,r,c,b){return new l(v,r+c+b+rr,r+ar)}(()=>{var l;function v(e){l=e}function r(e){let t=document.getElementById(e);if(!t)throw new Error(`Missing element ${e}`);return t}var c=e=>r(e),b=e=>r(e),y=e=>r(e),k=e=>r(e),A=document.documentElement,w=(e,t,o)=>Math.max(t,Math.min(e,o)),I=e=>e.toLocaleString("ru-RU",{maximumFractionDigits:1}),T=(e,t)=>e.setAttribute("aria-pressed",String(t)),m=(e,t)=>{e.setAttribute("aria-label",t),e.title=t},h=JSON.parse(r("edition").textContent??""),x=h.calendar,C=x.length-1;function F(e,t,o){let n=document.createElement(e);return t!==void 0&&(n.textContent=t),o&&(n.className=o),n}function P(e){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("aria-hidden","true");let o=document.createElementNS(t.namespaceURI,"use");return o.setAttribute("href",`#i-${e}`),t.append(o),t}function U(e,t,o){let n=F("a",t);n.href=o,n.target="_blank",n.rel="noopener noreferrer",e.append(n)}function O(e,t){e.replaceChildren();for(let o of new Set(t)){let[n,i]=h.sources[o];U(e,n,i)}}function j(e){let t=0;for(let o=1;o<x.length;o++)Math.abs(x[o]-e)<Math.abs(x[t]-e)&&(t=o);return t}function V(e,t){e.max=String(C),e.value=String(t),e.setAttribute("aria-valuetext",`${String(x[t])} год`),e.style.setProperty("--fill",`${100*t/C}%`)}function W(e,t){return`data:${t};base64,${r(`asset-${e}`).textContent}`}function K(e){if(!Object.hasOwn(h.assets,e))throw new Error("Unknown asset");return h.offline?W(e,e.endsWith(".webp")?"image/webp":e.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${h.path+e}?v=${h.assets[e].slice(0,16)}`}var te=e=>K(`model-${e}.webp`);function ie(e){let t=atob(e),o=new Uint8Array(t.length);for(let n=0;n<t.length;n++)o[n]=t.charCodeAt(n);return o.buffer}var pe=1024*1024;function le(e){if(!e)throw new Error("Damaged or missing asset")}async function Y(e,t,o,n){let i=e.getReader(),s=[],a=0;try{for(;;){o.throwIfAborted();let{value:u,done:d}=await i.read();if(d)break;a+=u.byteLength,le(a<=t),n?.(u.byteLength),s.push(u)}}finally{await i.cancel()}let f=new Uint8Array(a),p=0;for(let u of s)f.set(u,p),p+=u.byteLength;return f.buffer}async function $(e,t,o){t.throwIfAborted(),le(Object.hasOwn(h.assets,e));let n=8*pe,i;if(h.offline){let f=r(`asset-${e}`).textContent;le(f&&f.length<=n*4/3),i=ie(f)}else{let f=await fetch(K(e),{signal:t});le(f.ok&&f.body),i=await Y(f.body,n,t,o)}let s=await crypto.subtle.digest("SHA-256",i);if(le(Array.from(new Uint8Array(s),f=>f.toString(16).padStart(2,"0")).join("")===h.assets[e]),t.throwIfAborted(),e.endsWith(".webp"))return i;let a=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return Y(a,20*pe,t)}async function fe(e,t,o,n){o?.throwIfAborted();let i=new AbortController,s=()=>i.abort();o?.addEventListener("abort",s,{once:!0});let a=xi(t&&!h.offline?e:"",s,n);try{if(t)return await $(e,i.signal,a.received);let f;if(h.offline)f=new Blob([ie(r(`asset-${e}`).textContent??"")]).stream();else{let p=await fetch(K(e),{signal:i.signal});if(!p.ok||!p.body)throw new Error("Unavailable resource");f=p.body}return await new Response(f.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}finally{a.close(),o?.removeEventListener("abort",s)}}function we(e,t){return fe(e,!0,t)}function re(e,t,o){let n=e==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(e),i=!!(h.city&&n&&crypto.subtle);return fe(e,i,t,o)}async function ke(e){let t=await re(e);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t))}var se,De;function tt(){return De||(De=ke("profiles.bin").then(e=>{if(e.objects.length!==h.count+1)throw new Error("Inconsistent index");for(let[t,o]of Object.entries(h.sites))if(e.objects[o.row]?.[0]!==t)throw new Error("Inconsistent object");for(let[t,o]of Object.entries(e.redirects))if(!e.objects[Number(t)]||!e.objects[o]||e.redirects[o])throw new Error("Inconsistent replacement");return se=e,e}).catch(e=>{throw De=void 0,e})),De}function J(e){let t=se.objects[e];if(!t)throw new Error("Unknown object");return t}function Se(e){let t=J(e)[7];return t?se.groups[t]:[e]}function Ge(e,t){let o=J(e),n=se.gaps[e];return o[1]<=t&&t<o[2]&&!(n&&n[0]<=t&&t<n[1])}function Le(e,t){if(!e)return;let o=x[t];return Se(se.redirects[e]??e).find(n=>Ge(n,o))}function ht(e,t){if(!h.city||h.count+e.length!==h.city.count)throw new Error("Unregistered city extension");if(se.objects.length!==h.city.count+1){if(se.objects.length!==h.count+1||Object.keys(t).some(o=>Object.hasOwn(se.houses,o)))throw new Error("Conflicting city extension");se={...se,objects:se.objects.concat(e),houses:{...se.houses,...t}}}}function ye(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let o=t.getUint32(4,!0),n=[8,12,16].map(p=>t.getFloat32(p,!0)),i=[20,24,28].map(p=>t.getFloat32(p,!0));if(![...n,...i].every(Number.isFinite)||Math.min(...i)<=0)throw new Error("Model dimensions");let s=(e.byteLength-32-8*o)/6;if(s<=0||s>12e5||s%3!==0||o<1||o>256)throw new Error("Model size");let a=[],f=32;for(let p=0;p<o;p++){let u=t.getUint32(f,!0);if(u===0||u%3!==0||f+8+u*6>e.byteLength)throw new Error("Material size");let d=t.getUint32(f+4,!0);a.push({rgbm:d,points:new Uint16Array(e,f+8,u*3)}),f+=8+u*6}if(f!==e.byteLength)throw new Error("Model length");return{count:s,origin:n,size:i,parts:a}}function xe(e,t){let{count:o,size:n,parts:i}=ye(e),s=Math.max(...n),a=new Float32Array(7*(o+6)),f=0;for(let{rgbm:p,points:u}of i)for(let d=0;d<u.length;d+=3){for(let g=0;g<3;g++)a[f++]=(u[d+g]/32767.5-1)*n[g]/s;for(let g=0;g<4;g++)a[f++]=(p>>>g*8&255)/255}for(let[p,u]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])a.set([p,u,-n[2]/s-.002,0,0,0,-1],f),f+=7;return{vertices:a,count:o,angle:t}}async function Re(e){if(Object.hasOwn(se.houses,e)){let o=se.houses[e][9],n=await ke(typeof o=="number"?`houses-${o}.bin`:o);if(!Object.hasOwn(n,e))throw new Error("Model missing from pack");return xe(ie(n[e]),-25)}let t=await re(`mesh-${e}.bin`);return xe(t,h.models[e].view)}function ot(e){return[Math.sin(e.yaw),Math.cos(e.yaw),Math.sin(e.pitch),Math.cos(e.pitch)]}function Ve(e,t,o,n){let[i,s,a,f]=ot(n),p=e.vertices,u=1/0,d=-1/0,g=-1/0,R=1/0;for(let E=0;E<e.count*7;E+=7){let _=p[E],z=p[E+1],L=p[E+2],N=s*_-i*z,D=(i*_+s*z)*a+L*f;u=Math.min(u,N),d=Math.max(d,N),g=Math.max(g,D),R=Math.min(R,D)}let M=Math.min(.81*t/Math.max(.3,d-u),.78*o/Math.max(.38,g-R))*n.zoom;return[2*M/t,2*M/o,-(u+d)*M/t,-(R+g)*M/o]}var He=`#version 300 es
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
}`,Di=`#version 300 es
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
}`;function Ci(e,t){function o(d){let g=t.createProgram();if(!g)throw new Error("Program");for(let[R,M]of[[t.VERTEX_SHADER,He],[t.FRAGMENT_SHADER,d]]){let E=t.createShader(R);if(!E)throw new Error("Shader");if(t.shaderSource(E,M),t.compileShader(E),!t.getShaderParameter(E,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(E)??"Shader");t.attachShader(g,E),t.deleteShader(E)}if(t.linkProgram(g),!t.getProgramParameter(g,t.LINK_STATUS))throw new Error("Could not link shaders");return{prog:g,basis:t.getUniformLocation(g,"basis"),scale:t.getUniformLocation(g,"scale"),pass:t.getUniformLocation(g,"shadowPass")}}let n=o(`#version 300 es
precision highp float;
void main(){}`),i=o(Di),s=t.createFramebuffer(),a=t.createTexture(),f=t.createBuffer();if(!s||!a||!f)throw new Error("Graphics allocation");let p=Math.min(1536,t.getParameter(t.MAX_TEXTURE_SIZE));t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,p,p,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null);for(let d of[t.TEXTURE_MAG_FILTER,t.TEXTURE_MIN_FILTER])t.texParameteri(t.TEXTURE_2D,d,t.LINEAR);for(let d of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,d,t.CLAMP_TO_EDGE);if(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.bindFramebuffer(t.FRAMEBUFFER,s),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,a,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.bindBuffer(t.ARRAY_BUFFER,f);for(let[d,g,R]of[[0,3,0],[1,4,12]])t.enableVertexAttribArray(d),t.vertexAttribPointer(d,g,t.FLOAT,!1,28,R);let u;return{kind:"webgl2",upload(d){u=d,t.bufferData(t.ARRAY_BUFFER,d.vertices,t.STATIC_DRAW)},render(d){let{width:g,height:R}=e,M=ot(d);t.bindTexture(t.TEXTURE_2D,null),t.useProgram(n.prog),t.uniform1i(n.pass,1),t.uniform4fv(n.basis,M),t.bindFramebuffer(t.FRAMEBUFFER,s),t.viewport(0,0,p,p),t.clear(t.DEPTH_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,u.count),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,a),t.useProgram(i.prog),t.uniform1i(i.pass,0),t.uniform4fv(i.basis,M),t.uniform4fv(i.scale,Ve(u,g,R,d)),t.viewport(0,0,g,R),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);let E=d.pitch>0?u.count+6:u.count;t.drawArrays(t.TRIANGLES,0,E)}}}function an(e){let t=e.getContext("2d");if(!t)throw new Error("Missing renderer");let o,n;return{kind:"canvas2d",upload(i){o=i,n=new Float32Array(3*i.count)},render(i){let[s,a,f,p]=ot(i),{width:u,height:d}=e,g=t.createImageData(u,d),R=new Float32Array(u*d).fill(1/0),[M,E,_,z]=Ve(o,u,d,i),L=o.vertices,N=n;for(let D=0,q=0;D<o.count*7;D+=7,q+=3){let G=s*L[D]+a*L[D+1];N[q]=(1+_+M*(a*L[D]-s*L[D+1]))*.5*u,N[q+1]=(1-z-E*(f*G+p*L[D+2]))*.5*d,N[q+2]=p*G-f*L[D+2]}for(let D=0,q=3;D<N.length;D+=9,q+=21){let G=N[D],Z=N[D+1],de=N[D+2],ce=N[D+3]-G,Me=N[D+4]-Z,he=N[D+5]-de,S=N[D+6]-G,B=N[D+7]-Z,H=N[D+8]-de,ne=ce*B-Me*S;if(Math.abs(ne)<.01)continue;let me=Math.max(0,Math.floor(Math.min(G,N[D+3],N[D+6]))),ee=Math.min(u-1,Math.ceil(Math.max(G,N[D+3],N[D+6]))),ve=Math.max(0,Math.floor(Math.min(Z,N[D+4],N[D+7]))),be=Math.min(d-1,Math.ceil(Math.max(Z,N[D+4],N[D+7]))),Ee=(he*B-Me*H)/ne*M*u/2,it=(ce*H-he*S)/ne*E*d/2,Tt=255*(.66+.48*Math.max(0,(.59*Ee+.61*it+.53)/Math.sqrt(Ee*Ee+it*it+1))),wo=L[q]*Tt,yt=L[q+1]*Tt,gt=L[q+2]*Tt;for(let lt=ve;lt<=be;lt++)for(let xt=me;xt<=ee;xt++){let ai=xt+.5-G,ci=lt+.5-Z,ko=(ai*B-ci*S)/ne;if(ko<0||ko>1)continue;let tn=(ce*ci-Me*ai)/ne;if(tn<0||tn+ko>1)continue;let Rt=u*lt+xt,li=de+he*ko+H*tn;R[Rt]<=li||(R[Rt]=li,g.data[4*Rt]=wo,g.data[4*Rt+1]=yt,g.data[4*Rt+2]=gt,g.data[4*Rt+3]=255)}}t.putImageData(g,0,0)}}}var Pi=class{surface=r("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=r("viewer");spin=r("spin");preview=y("still");chooser=r("viewer-choice");constructor(){c("closer").onclick=()=>this.scale(1.17),c("farther").onclick=()=>this.scale(1/1.17),c("initial").onclick=()=>this.reset(),c("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key)):this.show(!1)},c("district").onclick=()=>this.show(!0),c("places").onclick=()=>this.show(!0),r("place-note").textContent=h.places.caption,c("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(r("model-area")),this.bind()}bind(){let e=this.surface;e.onpointerdown=t=>{t.button===0&&(e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}))},e.onpointermove=t=>{let o=this.pointers.get(t.pointerId);if(!o)return;let n={x:t.clientX,y:t.clientY};if(this.pointers.size===1)this.view.yaw+=(n.x-o.x)*.011,this.view.pitch=w(this.view.pitch+(n.y-o.y)*.009,-.18,1.53),this.requestDraw();else{let i=[...this.pointers.values()].find(s=>s!==o);i&&this.scale(Math.hypot(n.x-i.x,n.y-i.y)/Math.max(1,Math.hypot(o.x-i.x,o.y-i.y)))}this.pointers.set(t.pointerId,n)},e.onpointercancel=e.onpointerup=e.onlostpointercapture=t=>{this.pointers.delete(t.pointerId)},e.onwheel=t=>{t.preventDefault(),this.scale(Math.exp(-w(t.deltaY,-150,150)*.002))},e.onkeydown=t=>{if(t.key==="ArrowLeft")this.view.yaw-=.22;else if(t.key==="ArrowRight")this.view.yaw+=.22;else if(t.key==="ArrowDown")this.view.pitch=w(this.view.pitch+.14,-.18,1.53);else if(t.key==="ArrowUp")this.view.pitch=w(this.view.pitch-.14,-.18,1.53);else if(t.key==="+"||t.key==="=")this.scale(1.17);else if(t.key==="-")this.scale(1/1.17);else if(t.key==="Home")this.reset();else return;t.preventDefault(),this.requestDraw()},e.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let e=this.surface.cloneNode(!1);this.surface.replaceWith(e),this.surface=e,this.bind(),this.engine=an(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let e=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(e)try{this.engine=Ci(this.surface,e)}catch{this.fallback()}else this.engine=an(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(e){this.view.zoom=w(this.view.zoom*e,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let e=this.surface,t=this.engine.kind==="webgl2"?28e5:134e4,o=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(t/(e.clientWidth*e.clientHeight))),n=Math.round(e.clientWidth*o),i=Math.round(e.clientHeight*o);e.width!==n&&(e.width=n),e.height!==i&&(e.height=i),this.engine.render(this.view),e.dataset.angle=this.view.yaw.toFixed(5),e.dataset.zoom=this.view.zoom.toFixed(3)}))}show(e){this.contextView=e;let t=e||!this.mesh;this.surface.hidden=t,r("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",t),this.preview.hidden=!t;let o=e&&h.places.entries.includes(this.key);this.container.classList.toggle("places",o),r("place-note").hidden=!o,o?(this.preview.src=K("landmarks.webp"),this.preview.alt=h.places.alt,this.spin.textContent=""):e?(this.preview.src=K(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(h.districts[this.key])} год`):(t&&(this.preview.alt="Модель на нейтральном фоне",h.models[this.key]?this.preview.src=te(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),T(c("district"),e&&!o),T(c("places"),o),T(c("rotate"),!e)}failed=!1;async set(e){let t=++this.revision;this.key=e,this.mesh=void 0;let o=Object.hasOwn(h.districts,e),n=h.places.entries.includes(e);this.failed=!1,c("district").hidden=!o,c("places").hidden=!n,this.chooser.hidden=!o&&!n,this.preview.onerror=()=>{t===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(o&&this.contextView&&!this.container.classList.contains("places"));try{let i=await Re(e);if(this.revision!==t)return;this.init().upload(i),this.mesh=i,this.surface.dataset.key=e,this.reset(),this.show(this.contextView)}catch{this.revision===t&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(e){this.container.classList.toggle("wide",e);for(let t of k("story").querySelectorAll(".top, .story-track, .locator, #story-text"))t.inert=e;m(c("screen"),e?"Свернуть модель":"Развернуть модель"),c("screen").replaceChildren(P(e?"close":"expand")),e&&c("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},We=0,Ye=-1,nt=0,eo=0,wt="",It=new Pi,Ne=k("story"),ut=b("history"),_t=0;function cn(e){let t=x.findIndex(n=>n>=e[1]&&n<e[2]),o=t;if(t>=0)for(;o<C&&x[o+1]<e[2];)o++;return[t,o]}function _o(e,t){let[o,n]=cn(e);return o<0?t:w(t,o,n)}function zo(){let e=mn();if(wt)e.set("object",wt);else if(We){let t=J(We)[0];e.set("object",h.sites[t]?t:String(We)),e.set("year",String(x[Ye]))}return e}function ln(e){let t=r("related"),o=r("related-links");t.hidden=e.length===0,o.replaceChildren();for(let n of e){let i=F("button",h.models[n].name);i.dataset.target=n,i.append(P("right")),i.onclick=()=>{fn(n)},o.append(i)}}function fn(e,t=oe[ae]){return Object.hasOwn(h.essays,e)?hn(e):zt(h.sites[e].row,t,!0)}function dn(){k("directory").open&&k("directory").close(),r("share-state").replaceChildren(),c("share").hidden=h.offline,m(c("share"),"Скопировать ссылку"),At("story"),r("notes").scrollTop=0,r("story-body").scrollTop=0}async function hn(e){let t=h.essays[e],o=Dt();l?.stop();try{if(await tt(),mt!==o)return;++nt,clearTimeout(_t),We=0,eo=0,Ye=-1,wt=e,Ne.classList.add("essay"),c("city-focus").hidden=!0,r("story-type").textContent=t.category,r("story-title").textContent=h.models[e].name,r("duration").textContent="Иллюстрация вне карты",r("fact").textContent=t.lead,r("dimensions").textContent="",r("approximation").textContent=t.note,r("phases").hidden=!0,r("phases").replaceChildren();let n=r("essay-text");n.replaceChildren(),n.hidden=!1;for(let[i,s]of t.sections)n.append(F("h3",i),F("p",s));ln(t.related),r("accuracy").open=!0,O(r("references"),[...t.sections.flatMap(([,,i])=>i),...h.places.entries.includes(e)?h.places.references:[]]),dn(),vt(zo()),It.set(e)}catch{if(mt!==o)return;k("directory").open?r("count").textContent=kt:pn(kt)}}function un(e){wt="",c("city-focus").hidden=!h.city,Ne.classList.remove("essay"),r("essay-text").hidden=!0,r("essay-text").replaceChildren();let t=J(e),o=t[0],n=h.models[o],[i,s,a]=ji(t),f=h.sites[o]?"Архитектура и памятники":t[6]==="survey"?"По контуру карты":h.landscape[t[6]]?.[2]??Co[t[6]][0];r("story-type").textContent=`${f} · № ${e}`,r("story-title").textContent=Pt(t),ln(h.related[o]??[]),r("fact").textContent=i,r("approximation").textContent=s,r("duration").textContent=`В модели ${gn(t)}`,r("dimensions").textContent=n?`Габариты модели ${n.size.map(I).join(" × ")} м.`:"";let p=r("references");if(O(p,a),t[8]){let _={n:"node",r:"relation",w:"way"}[t[8][0]];_&&U(p,`Место на OpenStreetMap · ${t[8]}`,`https://www.openstreetmap.org/${_}/${t[8].slice(1)}`)}let u=r("phases");u.replaceChildren();let d=Se(e);if(u.hidden=d.length<2,!u.hidden)for(let _ of d){let z=J(_),L=F("button",String(z[1]));m(L,`${Pt(z)} · ${z[1]}`),T(L,e===_),L.onclick=()=>{zt(_,j(z[1]),!0)},u.append(L)}let g=c("first"),R=c("last"),[M,E]=cn(t);g.hidden=M<0,R.hidden=E<0||E===M,g.hidden||(g.textContent=`Первый · ${x[M]}`),R.hidden||(R.textContent=`Последний · ${x[E]}`),g.onclick=()=>{pt(M)},R.onclick=()=>{pt(E)},eo=e,It.set(o)}function Do(e){V(ut,e),c("prior").disabled=e<=0,c("following").disabled=e>=C}async function pt(e,t=We){if(!t||!Ne.open)return;clearTimeout(_t);let o=++nt,n=w(e,0,C),i=x[n];Do(n);let s=Le(t,n),a=s??t;c("city-focus").disabled=!0,r("visibility").textContent=`Карта ${i} года…`;try{let f=await l.inspect(a,n);if(o!==nt||!Ne.open)return;if(!f)throw new Error("Cannot display this date");c("city-focus").disabled=!1;let p=_o(J(a),n);if(r("city-focus-label").textContent=p===n?"Показать на 3D-карте":`Показать на 3D-карте · ${x[p]} год`,eo!==a&&un(a),We=a,Ye=n,m(c("share"),"Скопировать ссылку"),r("share-state").textContent="",vt(zo()),s)r("visibility").textContent=`${i} год · объект на 3D-карте`;else{let u=Se(a),d=i<J(u[0])[1],g=i>=J(u[u.length-1])[2];r("visibility").textContent=d?`В ${i} году объекта ещё нет.`:g?`В ${i} году этого объекта уже нет.`:`В ${i} году на этом месте перерыв между постройками.`}}catch{if(o!==nt)return;r("visibility").textContent=kt,Ye>=0&&Do(Ye),c("city-focus").disabled=Ye<0}}async function zt(e,t,o=!1){let n=Dt();l?.stop();try{if(await tt(),mt!==n)return;e=se.redirects[e]??e;let i=J(e),s=t;if(s<0&&(s=oe[ae]),o&&(s=_o(i,s)),mt!==n)return;(!Ne.open||wt)&&(We=e,Ye=s,un(e)),dn(),await pt(s,e)}catch{if(mt!==n)return;k("directory").open?r("count").textContent=kt:pn(kt)}}function Li(e){c("city-focus").onclick=()=>{if(!We||Ye<0)return;let t=We,o=_o(J(t),Ye);Ne.addEventListener("close",()=>e(t,o),{once:!0}),Ne.close()},Ne.addEventListener("cancel",t=>{It.expanded()&&(t.preventDefault(),It.expand(!1))}),Ne.addEventListener("close",()=>{Ne.open||(l?.stop(),nt++,Dt(),clearTimeout(_t),It.close(),wt="",Ne.classList.remove("essay"),We=0,eo=0,Ye=-1,vt())}),ut.oninput=()=>{let t=ut.valueAsNumber;nt++,l?.stop(),c("city-focus").disabled=!0,Do(t),r("visibility").textContent=`Год ${x[t]}`,clearTimeout(_t),_t=window.setTimeout(()=>{pt(t)},90)},ut.onchange=()=>{pt(ut.valueAsNumber)},c("prior").onclick=()=>{pt(ut.valueAsNumber-1)},c("following").onclick=()=>{pt(ut.valueAsNumber+1)},c("share").onclick=async()=>{let t=nt,o=zo(),n=location.origin+location.pathname+"#"+o.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(n),t!==nt)return;r("share-state").textContent="Ссылка на этот объект скопирована.",m(c("share"),"Ссылка скопирована")}catch{if(t!==nt)return;let i=r("share-state"),s=F("input");s.value=n,s.readOnly=!0,s.setAttribute("aria-label","Ссылка на объект"),i.replaceChildren(s),s.focus(),s.select()}}}var oe={a:0,b:C},ae="b",mt=0;function Dt(){return++mt}function Ct(e,t,o){x.includes(e)&&x.includes(t)&&(oe.a=j(e),oe.b=j(t)),ae=o}var kt="Не удалось загрузить данные. Попробуйте ещё раз.";function At(e){l?.stop(),mt++;let t=k(e);t.open||t.showModal()}function pn(e){qe(e)}function mn(){let e=x[oe.a],t=x[oe.b],o=new URLSearchParams;return o.set("compare",`${e},${t}`),ae==="a"&&o.set("active","a"),l?.save(o),o}function vt(e=mn()){let t=`#${e.toString().replaceAll("%2C",",")}`;!h.offline&&location.hash!==t&&history.replaceState(null,"",t)}function vn(e){let t=h.timeline[0];for(let o of h.timeline){if(o[0]>e)break;t=o}return t}function bn(e){return l.choose(w(e,0,C))}function yn(){r("dates-side").textContent=`3D-карта · ${x[oe[ae]]}`;let e=b("jump");e.value=String(x[oe[ae]]),r("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let t=r("event-list");t.replaceChildren();let o;for(let[n,i]of h.timeline){let s=F("button");s.append(F("b",String(n)),F("span",i)),s.onclick=()=>{k("events").close(),bn(j(n))},n<=x[oe[ae]]&&(o=s),t.append(s)}o?.setAttribute("aria-current","true"),At("events"),r("events").querySelector(".dialog-body")?.scrollTo(0,0)}function Ni(){b("jump").oninput=()=>{let e=b("jump").valueAsNumber;r("nearest").textContent=Number.isFinite(e)&&e>=1010&&e<=2026?`Откроется карта ${x[j(e)]} года.`:"Выберите год с 1010 по 2026."},r("go").onsubmit=e=>{e.preventDefault();let t=j(b("jump").valueAsNumber);k("events").close(),bn(t)}}var Co={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},Pt=e=>se.houses[e[0]]?.[0]??(e[6]==="lyceum"?"Демидовский лицей":h.models[e[0]]?.name??"Объект"),gn=e=>e[2]>2026?`с ${e[1]} года`:`${e[1]}–${e[2]-1}`,Po=e=>e.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),Oi=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),xn={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},Ui={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function qi(){let e=new Map;return se.objects.forEach((t,o)=>{!t||!Object.hasOwn(h.landscape,t[6])||(e.has(t[6])||e.set(t[6],[]),e.get(t[6]).push(o))}),e}function ji(e){let t=e[0],o=se.houses[t],n=h.landscape[e[6]];if(n)return[n[2],n[3],n[4]];if(h.stories[t])return h.stories[t];if(o){let[,f,p,u,d,g,R,M,E]=o,_={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(d?M==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+p+(R?" по данным карты":" по оценке")+". Высота стен "+I(f)+" м"+(g?" по данным карты":" по расчёту")+". Крыша "+(_[u]??u)+(E?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",M]]}let[,i,s]=Co[e[6]],a=e[6]==="tree"||e[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[i,a,s]}var to="sites",oo=36,Lo=0,wn=new Map;function Bi(e,t){let o=wn.get(e);if(o)return o;let n=Po([Pt(t),t[0],t[8],Co[t[6]]?.[0],h.landscape[t[6]]?.[2],xn[t[0]],Ui[t[7]]].join(" "));return wn.set(e,n),n}function kn(e,t,o,n){let i=F("button",void 0,"item");if(h.models[e]){let a=F("img");a.alt="",a.width=132,a.height=88,a.loading="lazy",a.src=te(e),i.append(a)}else i.append(F("span",`№ ${n}`,"overline"));let s=F("span",t,"name");return s.append(F("small",o)),i.append(s,P("right")),i}function $i(e,t){if(typeof e=="string"){let i=kn(e,h.models[e].name,h.essays[e].category);return i.dataset.essay=e,i.onclick=()=>{fn(e)},i}let o=J(e),n=kn(o[0],Pt(o),`${gn(o)} · № ${e}`,e);return n.dataset.row=String(e),n.onclick=()=>{zt(e,t,!0)},n}async function no(e=!0){let t=++Lo,o=oe[ae],n=to,i=r("rows"),s=r("count");c("more").hidden=!0,e&&(oo=36,r("matches").scrollTop=0,i.replaceChildren());for(let a of document.querySelectorAll("[data-filter]"))T(a,a.dataset.filter===to);s.textContent="Открываем каталог…";try{await tt();let a=se;if(t!==Lo||!k("directory").open)return;let f=Po(b("search").value),p=f&&/^\d+$/.test(f)?Number(f):0,u=f.split(" ").filter(Boolean).map(D=>Oi.get(D)??D),d=D=>u.every(q=>D.includes(q)),g=[],R=D=>{if(a.redirects[D]){if(!p)return;D=a.redirects[D]}let q=a.objects[D];if(q&&!(n==="frame"&&!Ge(D,x[o]))&&!(p&&D!==(a.redirects[p]??p))){if(!p&&u.length){let G=Bi(D,q);if(!d(G))return}g.push(D)}},M=u.length>0&&!p,E=(D,q)=>J(D)[1]-J(q)[1];if(n==="sites"&&!p){for(let{row:D}of Object.values(h.sites))R(D);if(u.length){let D=new Set;for(let[q,G]of qi())for(let Z of G){let de=q+"/"+J(Z)[0];D.has(de)||(D.add(de),R(Z))}}M&&g.sort(E)}else if(p)R(p);else{for(let q=1;q<a.objects.length;q++)R(q);let D=q=>{let G=J(q);return h.sites[G[0]]?0:G[6]==="survey"?1:G[6]==="grove"?3:2};g.sort((q,G)=>{let Z=D(q);return Z-D(G)||(M&&Z===0?E(q,G):0)})}let _=n==="frame"||p?[]:Object.keys(h.essays).filter(D=>d(Po([h.models[D].name,h.essays[D].category,xn[D]].join(" ")))),z=M&&n==="sites"?[...g,..._]:[..._,...g],L=z.length;s.textContent=L?`Найдено ${I(L)}${n==="frame"&&o>=0?` · ${x[o]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let N=document.createDocumentFragment();for(let D of z.slice(0,oo))N.append($i(D,o));i.replaceChildren(N),c("more").hidden=L<=oo}catch{t===Lo&&(s.textContent=kt)}}function An(e=""){to="sites";let t=b("search");t.value=e,At("directory"),no()}function Xi(){c("locate").onclick=()=>An(),b("search").oninput=()=>{no()},c("more").onclick=()=>{oo+=36,no(!1)};for(let e of document.querySelectorAll("[data-filter]"))e.onclick=()=>{to=e.dataset.filter??"sites",no()}}var No=["map","walk","run","fly"],Mn=No.slice(1),En=6,Tn=1500;function Ie(e){return e.mode==="walk"||e.mode==="run"}function Rn(e,t=!1){return e.mode==="run"||t?5:2.9}var Lt={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Oo(e,t){return{...Lt,tilt:e<t*.8?47:Lt.tilt}}var Nt=Math.PI/180,io=e=>Math.sin(Nt*e),so=e=>Math.cos(Nt*e);function Ot(e,t){let[o,n]=t.origin,[i,s]=t.grid;return e.x=w(e.x,o+6,o+(i-1)*t.cell-6),e.y=w(e.y,n+6,n+(s-1)*t.cell-6),e.heading=(e.heading%360+540)%360-180,e.tilt=w(e.tilt,e.mode==="map"?12:-77,Ie(e)?74:90),e.distance=e.mode==="fly"?w(e.distance,En,Tn):w(e.distance,18,7200),e}function Uo(e,t,o=Lt){let n=e?.split(",");if(!n||n.length!==6||!n.every(g=>/^-?\d{1,5}(\.\d{1,4})?$/.test(g)))return{...o};let[i,s,a,f,p,u]=n.map(Number),d=No[u];return d?Ot({x:i,y:s,distance:a,heading:f,tilt:p,mode:d},t):{...o}}function ro(e){return[e.x,e.y,e.distance,e.heading,e.tilt,No.indexOf(e.mode)].map(t=>Math.round(t*100)/100).join(",")}function ao(e,t,o){let n=io(e.heading),i=so(e.heading),s=io(e.tilt),a=so(e.tilt),f=[n*a,i*a,-s],p=[i,-n,0],u=[n*s,i*s,a],d=e.mode==="map",g=d?e.distance:0,R=e.x-g*f[0],M=e.y-g*f[1],E=Math.max(0,t.level(e.x,e.y)),_=d?Math.max(E+Math.min(11,g*.09)+g*s,t.level(R,M)+2):E+(Ie(e)?1.72:e.distance),z=(d?.41:.57)*Math.max(1,Math.min(1.7,.87/o));return{eye:[R,M,_],right:p,up:u,forward:f,horizontal:z*o,vertical:z,near:d?Math.max(.35,g*.005):.14,far:15e3}}function Gi(e,t,o,n){let i=t-e.eye[0],s=o-e.eye[1],a=n-e.eye[2],f=u=>u[0]*i+u[1]*s+u[2]*a,p=f(e.forward);return{x:.5+f(e.right)/(2*p*e.horizontal),y:.5-f(e.up)/(2*p*e.vertical),depth:p}}function qo(e,t,o,n){let i=(o*2-1)*e.horizontal,s=(1-n*2)*e.vertical,a=e.forward.map((g,R)=>g+i*e.right[R]+s*e.up[R]);if(a[2]>-.1)return;let[f,p,u]=e.eye,d=-u/a[2];for(let g=0;g<4;g++)d=(Math.max(0,t.level(f+d*a[0],p+d*a[1]))-u)/a[2];if(!(d<=0||d>e.far))return{x:f+d*a[0],y:p+d*a[1]}}function bt(e,t,o){let n=io(e.heading),i=so(e.heading);e.x+=t*i+o*n,e.y+=o*i-t*n}function Vi(e,t,o,n,i=.5,s=.5){let a=qo(ao(e,t,o),t,i,s);e.distance=w(e.distance*n,18,7200);let f=qo(ao(e,t,o),t,i,s);a&&f&&(e.x+=a.x-f.x,e.y+=a.y-f.y)}var jo=new TextDecoder("utf-8",{fatal:!0});function Q(e){if(!e)throw new Error("Повреждены данные 3D-карты")}function Hi(e,t){let o=new DataView(t).getUint32(0,!0);Q(o%4===0&&o+4+4*e.count*(13+e.eras.length)===t.byteLength);let n=JSON.parse(jo.decode(new Uint8Array(t,4,o))),i=new Float32Array(t,4+o);Q(n.format===e.format&&i.every(Number.isFinite)&&n.binding.length===3&&n.binding[0]===h.world&&n.binding[1]===h.catalogue&&n.binding[2]===h.assets["profiles.bin"]&&n.dates.length===x.length&&n.extra.length+h.count===e.count&&Object.keys(n.houses).length+h.blocks===e.blocks);for(let[a,f,p,u,d]of n.dates){Q(e.eras.includes(a)&&e.seasons.includes(f)&&e.seasons.includes(p)&&Number.isFinite(u)&&u>=0&&u<=1&&d.length<100);for(let[g,R,M]of d)Q(Number.isInteger(g)&&g>0&&g<=h.count&&J(g)[6]==="navigation"&&Number.isFinite(R)&&Number.isFinite(M))}for(let a of n.extra){let[f,p,u]=a;Q(a.length===11&&Number.isInteger(p)&&Number.isInteger(u)&&p>=1010&&p<u&&u<=2027&&(a[6]==="tree"&&f==="tilia"||a[6]==="survey"&&Object.hasOwn(n.houses,f)))}let s=new Set;for(let a of e.quarters){let f=n.quarters[a];Q(f.length>0&&Object.hasOwn(h.assets,`city3d-tile-${a}.bin`));for(let p of f){Q(Number.isInteger(p)&&p>0&&p<=e.count&&!s.has(p));let u=p<=h.count?J(p)[0]:n.extra[p-h.count-1][0];Q(Object.hasOwn(se.houses,u)||Object.hasOwn(n.houses,u)&&n.houses[u][9]===`city3d-tile-${a}.bin`),s.add(p)}}return Q(s.size===e.blocks),{plan:n,fields:i}}function Fn(e,t,o,n){let[i,s]=e.grid;Q(o.byteLength===i*s*2);let a=new Int16Array(o),f=new Float32Array(a.length),p=0;for(let d=0;d<f.length;d++){p=(d%i===0?0:p)+a[d];let g=p*.01+(n?.values[d]??0);Q(g>=-100&&g<=300),f[d]=g}return{era:t,values:f,level:(d,g)=>{let R=(d-e.origin[0])/e.cell,M=(g-e.origin[1])/e.cell;if(R<0||R>=i-1||M<0||M>=s-1)return-20;let E=Math.floor(R),_=Math.floor(M),z=_*i+E,L=R-E,N=M-_;return(f[z]*(1-L)+f[z+1]*L)*(1-N)+(f[z+i]*(1-L)+f[z+i+1]*L)*N}}}var Wi={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},Yi=[0,1,3,3,2,0];function co(e,t,o=!1){let{count:n,origin:i,size:s,parts:a}=ye(e),f=new Float32Array(n*4),p=new Uint32Array(f.buffer),u=0;for(let{points:g,rgbm:R}of a){let M=t.get(R);Q(M!==void 0);let E=o&&M===5;E&&Q(g.length%18===0);let _=R&16777215|(E?11:M)<<24;for(let z=0;z<g.length;z+=3)f[u++]=i[0]+s[0]*(g[z]/65535),f[u++]=i[1]+s[1]*(g[z+1]/65535),f[u++]=i[2]+s[2]*(g[z+2]/65535),p[u++]=E?_|Yi[z/3%6]<<28:_}let d=Math.hypot(...i.map((g,R)=>Math.max(Math.abs(g),Math.abs(g+s[R]))));return Q(d>0&&d<2e3),{data:f,radius:d,top:i[2]+s[2],bottom:i[2]}}function Sn(e,t){let o=t.reduce((s,a)=>s+(e.get(J(a)[0])?.data.length??0)/4,0),n=new Float32Array(o*5),i=0;for(let s of t){let a=e.get(J(s)[0]);Q(a);for(let f=0;f<a.data.length;f+=4)n[i++]=a.data[f],n[i++]=a.data[f+1],n[i++]=a.data[f+2],n[i++]=a.data[f+3],n[i++]=s}return n}var Ki=class zi{constructor(t,o,n,i,s){this.meta=t,this.plan=o,this.fields=n,this.base=i;for(let[u,d]of Object.entries(o.palette)){Q(/^[0-9a-f]{8}$/.test(u));let g=u.match(/../g)??[];this.palette.set(Number.parseInt(g.reverse().join(""),16),Wi[d]??0)}let{base:a,overview:f}=JSON.parse(jo.decode(s)),p=new Map;for(let u=1;u<=t.count;u++){let d=u>h.count?o.extra[u-h.count-1][0]:J(u)[0];if(this.forms.has(d)||(Q(Object.hasOwn(a,d)),this.forms.set(d,co(ie(a[d]),this.palette))),se.redirects[u]||Object.hasOwn(se.houses,d)||Object.hasOwn(o.houses,d))continue;let g=p.get(d)??[];g.push(u),p.set(d,g)}for(let[u,d]of p){let g=this.forms.get(u);Q(g&&Object.hasOwn(h.assets,`mesh-${u}.bin`)),this.groups.push({key:u,rows:d,form:g,coarse:Object.hasOwn(f,u)?co(ie(f[u]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(u)||["tree","garden","grove","avenue"].includes(J(d[0])[6])})}this.tiles=new Map(t.quarters.map(u=>[u,o.quarters[u]])),Q(Object.keys(a).length===this.forms.size&&Object.keys(f).every(u=>p.has(u))),ht(o.extra,o.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(t,o){let n=h.city;Q(n?.format==="Y3D1"&&n.grid.every(d=>Number.isInteger(d)&&d>1&&d<=4096)&&n.count>=h.count&&n.count<=1e5&&n.cell>0&&n.cell<=20);let i=n.eras[n.eras.length-1],[s,a,f]=await Promise.all([re("city3d-layout.bin",t,o),re("city3d-forms.bin",t,o),re(`city3d-land-${i}.bin`,t,o),tt()]);t.throwIfAborted();let{plan:p,fields:u}=Hi(n,s);return new zi(n,p,u,Fn(n,i,f),a)}async detail(t,o){let n=await re(t,o);if(t.startsWith("mesh-"))return co(n,this.palette).data;let i=Number(t.slice(12,-4)),s=this.tiles.get(i),a=JSON.parse(jo.decode(n));Q(s&&Object.keys(a).length===s.length);let f=new Map;for(let p of s){let u=J(p)[0];Q(Object.hasOwn(a,u)),f.set(u,co(ie(a[u]),this.palette,!0))}return Sn(f,s)}epoch(t,o,n){let[i,s,a,f,p]=this.plan.dates[t];Q(i===o.era);let u=this.meta.count,d=this.fields,g=this.meta.eras.indexOf(i)+13,R=new Float32Array(Math.ceil((u+1)/256)*4096);for(let E=0;E<u;E++){let _=E+1,z=J(_),L=_*16;R[L]=d[E],R[L+1]=d[u+E],R[L+2]=d[g*u+E],R[L+3]=d[2*u+E];for(let N=0;N<3;N++)R[L+4+N]=d[(3+N)*u+E],R[L+8+N]=d[(6+N)*u+E],R[L+12+N]=d[(9+N)*u+E];R[L+7]=d[12*u+E],R[L+11]=se.redirects[_]||!Ge(_,x[t])?z[2]:z[1],R[L+15]=z[2]}for(let[E,_]of this.plan.growth){let z=_[t];if(z)for(let L=4;L<=6;L++)R[E*16+L]*=z}for(let[E,_,z]of p)R[E*16]=_,R[E*16+1]=z;n&&Mi(R,J,n.clearings);let M=zn(x[t]);return{index:t,surface:o,covers:[s,a],blend:f,positions:R,gardens:M,gardenKey:M.join("/"),december:n}}async prepare(t,o,n){let i=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let f of o)i.set(f.surface.era,Promise.resolve(f.surface));let s=new Map;for(let f of new Set(t)){let p=o.find(R=>R.index===f);if(p){s.set(f,Promise.resolve(p));continue}let u=this.plan.dates[f][0],d=i.get(u)??re(`city3d-land-${u}.bin`,n).then(R=>Fn(this.meta,u,R,this.base));i.set(u,d);let g=x[f]===2026?re("city3d-december.bin",n).then(Ei):void 0;s.set(f,Promise.all([d,g]).then(([R,M])=>this.epoch(f,R,M)))}let a=new Map(await Promise.all(Array.from(s,async([f,p])=>[f,await p])));return t.map(f=>{let p=a.get(f);return Q(p),p})}};function In([e,t]){return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,span:Math.max(3,Math.hypot(e.x-t.x,e.y-t.y)),angle:Math.atan2(t.y-e.y,t.x-e.x)}}function Ut(e){e.mode!=="map"&&(e.distance=e.mode==="fly"?Math.max(100,e.distance*1.6):Math.min(e.distance,260),e.mode="map",e.tilt=42)}function Ji(e,t){let o=new Set,n=new Map,i=r("city-stick"),s=r("city-pins"),a=i.querySelector("span"),f={x:0,y:0},p=0,u=0,d,g=!1,R=0;function M(S){let B=t.current();if(!B||!h.city)return;let H=B.display.view,ne=H.mode;S(H),ne!=="map"&&H.mode==="map"&&ce(),Ot(H,h.city),t.move()}function E(S,B){let H=t.current();if(!H)return;let{display:ne,renderer:me}=H;M(ee=>{if(ee.mode==="fly"){ee.distance/=S;return}if(Ie(ee)){S>1?Ut(ee):H.streets?.move(ee,0,.45*Rn(ee));return}let ve=e.getBoundingClientRect(),be=ne.layout==="side"?2:1,Ee=B?(B.x-ve.left)/ve.width*be:.5,it=B?(B.y-ve.top)/ve.height:.5;Vi(ee,me.surface(),ve.width/ve.height/be,S,Ee-Math.floor(Ee),it)})}function _(S,B){let H=t.current();if(!H)return;let{renderer:ne,display:me}=H,ee=e.getBoundingClientRect(),ve=ee.width/(me.layout==="side"?2:1);M(be=>{let Ee=B.x-S.x,it=B.y-S.y;if(be.mode!=="map"||g){be.heading+=Ee*(be.mode==="map"?.28:-.25),be.tilt-=it*.2;return}let en=ne.surface(),Tt=ao(be,en,ve/ee.height),wo=xt=>qo(Tt,en,(xt.x-ee.left)/ve-R,(xt.y-ee.top)/ee.height),yt=wo(S),gt=wo(B),lt=2*Tt.vertical*be.distance/ee.height;yt&&gt&&Math.hypot(yt.x-gt.x,yt.y-gt.y)<Math.max(12,lt*Math.hypot(Ee,it)*9)?(be.x+=yt.x-gt.x,be.y+=yt.y-gt.y):bt(be,-Ee*lt,it*lt/Math.max(.22,Math.sin(Nt*be.tilt)))})}e.oncontextmenu=s.oncontextmenu=S=>S.preventDefault(),e.onpointerdown=s.onpointerdown=S=>{if(!t.current()||S.button>2||n.size>=2)return;let B=S.target instanceof HTMLButtonElement?S.target:void 0;if(B&&S.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(S.pointerId),n.set(S.pointerId,{x:S.clientX,y:S.clientY}),n.size>1){d=void 0;return}g=S.button!==0||S.shiftKey,R=t.current()?.display.layout==="side"&&S.clientX-e.getBoundingClientRect().left>=e.clientWidth/2?1:0,d=g?void 0:{x:S.clientX,y:S.clientY,pin:B}},e.onpointermove=S=>{let B=n.get(S.pointerId);if(!B)return;let H={x:S.clientX,y:S.clientY};if(d&&Math.hypot(d.x-H.x,d.y-H.y)<5)return;d=void 0;let ne=n.size===2?In([...n.values()]):void 0;if(n.set(S.pointerId,H),!ne)return _(B,H);let me=In([...n.values()]),ee=t.current();ee&&!Ie(ee.display.view)&&E(ne.span/me.span,me),M(ve=>{ve.heading+=(ne.angle-me.angle)/Nt,ve.tilt-=(me.y-ne.y)*.25})},e.onpointerup=S=>{let B=n.has(S.pointerId)&&n.size===1?d:void 0;if(n.delete(S.pointerId),d=void 0,B){if(B.pin)return B.pin.click();let H=e.getBoundingClientRect();t.pick((S.clientX-H.left)/H.width,(S.clientY-H.top)/H.height)}},e.onpointercancel=e.onlostpointercapture=S=>{n.delete(S.pointerId),d=void 0},e.onwheel=s.onwheel=S=>{if(!t.current()||S.ctrlKey&&S.deltaMode!==0)return;S.preventDefault();let B=S.deltaMode===0?1:S.deltaMode===1?17:240;E(Math.exp(w(S.deltaY*B*.0017,-.54,.54)),{x:S.clientX,y:S.clientY})};let z=()=>M(S=>{Ut(S),S.tilt=S.tilt>=89.99?Oo(e.clientWidth,e.clientHeight).tilt:90}),L=()=>M(S=>{S.heading=0}),N=()=>M(S=>Object.assign(S,Oo(e.clientWidth,e.clientHeight)));c("city-in").onclick=()=>E(.7),c("city-out").onclick=()=>E(1/.7),c("city-plan").onclick=z,c("city-north").onclick=L,c("city-reset").onclick=N,c("city-left").onclick=()=>M(S=>{S.heading-=22.5}),c("city-right").onclick=()=>M(S=>{S.heading+=22.5}),c("city-up").onclick=()=>M(S=>{S.tilt-=12}),c("city-down").onclick=()=>M(S=>{S.tilt+=12});for(let S of Mn)c(`city-${S}`).onclick=()=>t.travel(S);let D=(...S)=>Number(S.some(B=>o.has(B)));function q(S){let B=t.current();if(!B)return;let H=f.x+D("KeyD","ArrowRight")-D("KeyA","ArrowLeft"),ne=f.y+D("KeyW","ArrowUp")-D("KeyS","ArrowDown"),me=S/Math.max(1,Math.hypot(H,ne));M(ee=>{if(ee.heading+=(D("KeyE")-D("KeyQ"))*68*S,ee.tilt+=(D("KeyF")-D("KeyR"))*46*S,Ie(ee)){let ve=Rn(ee,D("ShiftLeft","ShiftRight"));B.streets?.move(ee,H*me*ve,ne*me*ve)}else if(ee.mode==="fly"){let ve=D("PageUp")-D("PageDown");ee.distance*=Math.exp(ve*S);let be=w(ee.distance*.55,12,240);bt(ee,H*me*be,ne*me*be)}else bt(ee,H*ee.distance*.46*me,ne*ee.distance*.46*me)})}function G(S){if(p=0,!t.current()||document.querySelector("dialog[open]"))return ce();!f.x&&!f.y&&!he.some(B=>o.has(B))||(q(w((S-u)/1e3,0,.12)),u=S,p=requestAnimationFrame(G))}function Z(){p||(u=performance.now(),q(.04),p=requestAnimationFrame(G))}function de(){f={x:0,y:0},a&&(a.style.transform="")}function ce(){o.clear(),n.clear(),d=void 0,de(),cancelAnimationFrame(p),p=0}function Me(S){if(!i.hasPointerCapture(S.pointerId))return;let B=i.getBoundingClientRect(),H=S.clientX-B.x-B.width*.5,ne=S.clientY-B.y-B.height*.5,me=Math.max(26,Math.hypot(H,ne));f={x:H/me,y:-ne/me},a&&(a.style.transform=`translate(${f.x*26}px,${-f.y*26}px)`),Z()}i.onpointerdown=S=>{i.setPointerCapture(S.pointerId),Me(S)},i.onpointermove=Me,i.onpointerup=i.onpointercancel=i.onlostpointercapture=de;let he=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",S=>{if(document.querySelector("dialog[open]")||S.defaultPrevented||S.metaKey||S.ctrlKey||S.altKey||r("city").hidden)return;let B=t.current()?.display.view;if(S.key==="Escape")B&&B.mode!=="map"?t.travel("map"):t.exit();else{if(!B||S.target instanceof HTMLInputElement)return;if(he.includes(S.code)){if((S.code==="PageUp"||S.code==="PageDown")&&B.mode!=="fly")return;if(o.has(S.code))return S.preventDefault();o.add(S.code),Z()}else if(S.code==="ShiftLeft"||S.code==="ShiftRight"){Ie(B)&&o.add(S.code);return}else if(S.code==="KeyN")L();else if(S.code==="KeyT")z();else if(S.code==="Digit0")N();else if(S.key==="+"||S.key==="="||S.code==="NumpadAdd")E(.8);else if(S.key==="-"||S.code==="NumpadSubtract")E(1.25);else if(S.key==="Enter"&&S.target===e)t.pick(.5,.5);else return}S.preventDefault()}),window.addEventListener("keyup",S=>o.delete(S.code)),window.addEventListener("blur",ce),ce}var _n=["a","b"],Qi=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function zn(e){return Object.keys(h.landscape).filter(t=>{let[o,n]=h.landscape[t];return o<=e&&e<n})}let Dn=Object.entries(h.december).filter(([,e])=>e.model),Cn=Dn.map(([,e])=>e.model),Zi=new Map(Object.entries(h.december).map(([e,t])=>[t.camera.join(","),e]));function Bo(e,t){let o=Uo(h.december[e].camera.join(","),h.city),n=ge.clientWidth/Math.max(1,ge.clientHeight)/(t==="side"?2:1);if(e==="square"&&n<1.39){let i=.41*n*w(.87/n,1,1.7);o.distance=Math.max(o.distance,76/i),o.x+=6,o.y-=8}else if(e==="firebird"&&n<.47){let i=w(5.55/(.9689999999999999*n)-13,0,17);o.x-=i*io(o.heading),o.y-=i*so(o.heading),o.tilt=-Math.atan(1.55/(13+i))/Nt}return Ot(o,h.city)}function Pn(e,t){let o=ro(e);return Zi.get(o)??["square","firebird"].find(n=>ro(Bo(n,t))===o)}function $o(e){let t=r("winter-selection"),o=h.december[e];if(t.hidden=!o?.model,t.replaceChildren(),t.hidden)return;let n=F("button",o.title);m(n,"Подойти ближе · "+o.title),n.append(P("right")),n.onclick=()=>r("winter-stops").querySelector('[data-winter-look="'+e+'"]').click(),t.append(n,F("p",o.note))}function es(e,t){let o=r("winter-tours"),n={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},i=d=>()=>{x[oe[ae]]===2026&&(je(),k("city-spots").close(),e(Bo(d,X.layout)),ge.focus({preventScroll:!0}))};for(let[d,g]of Object.entries(h.december)){if(g.parent)continue;let R=F("button",n[d]);R.dataset.winter=d,m(R,n[d]+" · "+g.title+" · декабрь 2026 года"),R.onclick=i(d),o.append(R);let M=F("button",g.title);M.append(P("right")),M.onclick=i(d);let E=F("section");E.append(M,F("p",g.note));let _=F("div");_.className="winter-looks";for(let[z,L]of Object.entries(h.december)){if(L.parent!==d)continue;let N=F("button",L.title);N.prepend(P("place")),N.dataset.winterLook=z,N.title=L.note,m(N,L.title+" · "+L.note),N.onclick=i(z),_.append(N)}_.childElementCount&&E.append(_),r("winter-stops").append(E)}O(r("winter-sources"),vn(2026)[3]);for(let[d,g,R,M,E,_]of Qi){let z=F("button",d);z.prepend(P("place")),z.append(P("right")),z.onclick=()=>{k("city-spots").close(),e({...Lt,x:g,y:R,distance:M,heading:E,tilt:_})},r("city-stops").append(z)}c("city-places").onclick=()=>{let d=x[oe[ae]];r("winter-places").hidden=d!==2026,r("winter-notes").open=!1,$o(d===2026?Pn(X.view,X.layout):void 0);let g=r("street-places"),R=ue?.epochs.find(z=>x[z.index]===d),M=ue?.layers.get(R)?.street?.visits??[];g.hidden=!M.length,g.querySelector("details").open=!1,r("street-heading").textContent="Улицы на уровне глаз · "+d;let E=r("street-stops");E.replaceChildren();for(let[z,L,N,D,q,G]of M){let Z=F("button",L);Z.dataset.street=z,Z.prepend(P("walk")),Z.append(P("right")),Z.onclick=()=>{je(),k("city-spots").close(),e({x:N,y:D,distance:60,heading:q,tilt:G,mode:"walk"},!0),ge.focus({preventScroll:!0})},E.append(Z)}r("garden-heading").textContent="Сады и улицы · "+d;let _=r("garden-stops");_.replaceChildren();for(let z of zn(d)){let[,,L,N]=h.landscape[z],D=F("button",L);D.title=N,D.dataset.garden=z,D.append(P("right")),D.onclick=()=>{k("city-spots").close(),e(Uo(h.gardenFocus[z].camera.join(","),h.city))};let q=F("section");q.dataset.area=z;let G=F("details");G.append(F("summary","История и источники"),F("p",N));let Z=F("div",void 0,"links");if(O(Z,h.landscape[z][4]),G.append(Z),h.gardenFocus[z].walk){let de=F("a","Прогулка по Стрелке · "+d);de.href="/yaroslavl-walk#garden="+z+"&year="+d,G.append(de)}q.append(D,G),_.append(q)}At("city-spots"),r("city-options").scrollTop=0};for(let d of[1010,1250,1500,1700,1800,1900,2026]){let g=F("span",String(d));g.style.left=`${100*j(d)/C}%`,r("city-ticks").append(g)}let s=r("city-seam"),a=d=>{let g=w(d,0,100);s.setAttribute("aria-valuenow",String(Math.round(g))),s.style.setProperty("--divide",`${g}%`),t(g)},f=()=>Number(s.getAttribute("aria-valuenow")),p=0,u=0;s.onpointerdown=d=>{s.setPointerCapture(d.pointerId),p=d.clientX,u=f()},s.onpointermove=d=>{s.hasPointerCapture(d.pointerId)&&a(u+100*(d.clientX-p)/r("city-map").clientWidth)},s.onkeydown=d=>{if(d.key==="ArrowLeft")a(f()-3);else if(d.key==="ArrowRight")a(f()+3);else if(d.key==="Home")a(0);else if(d.key==="End")a(100);else return;d.preventDefault(),d.stopPropagation()}}function lo(e,t){let{layout:o,active:n}=e;r("city").dataset.layout=o;let i=c("city-night");i.hidden=o==="one"?x[oe[n]]===2026:_n.every(f=>x[oe[f]]===2026),T(i,!!e.night);for(let f of["one","side","curtain"])T(c(`city-${f}`),o===f);for(let f of _n){let p=c(`city-${f}`);p.hidden=o==="one"&&f!==n,T(p,f===n);let u=p.querySelector("span"),d=p.querySelector("strong");u&&(u.textContent=o==="one"?"Год":f==="a"?"Слева":"Справа");let g=f===n?t:oe[f];d&&(d.textContent=String(x[g])),m(p,(o==="one"?"Выбрать дату":f==="a"?"Год слева":"Год справа")+" · "+x[g])}V(b("city-year"),t),c("city-prev").disabled=t<=0,c("city-next").disabled=t>=C;let[,s,a]=vn(x[t]);r("winter-tours").hidden=x[t]!==2026||x[oe[n]]!==2026,r("city-era").textContent=s,m(c("city-dates"),`Ключевые даты · ${s}. ${a}`)}function ts(e,t){let{view:o,layout:n,split:i}=e;if(!r("winter-tours").hidden){let M=Pn(o,n),E=h.december[M]?.parent??M;for(let _ of r("winter-tours").querySelectorAll("button"))_.dataset.winter===E?_.setAttribute("aria-current","location"):_.removeAttribute("aria-current")}let s=c("city-north").querySelector("svg");s&&(s.style.transform=`rotate(${-o.heading}deg)`);let a=o.mode==="map",f=o.mode==="fly";T(c("city-plan"),a&&o.tilt===90);for(let M of Mn)T(c(`city-${M}`),o.mode===M);r("city-stick").hidden=a;let p=c("city-in"),u=c("city-out"),d=r("city-altitude");if(d.hidden===f&&(d.hidden=!f,p.replaceChildren(P(f?"altitude":"add")),u.replaceChildren(P(f?"altitude":"less")),m(p,f?"Подняться (+ или Page Up)":"Приблизить карту"),m(u,f?"Снизиться (− или Page Down)":"Отдалить карту")),f){let M=`${Math.round(o.distance)} м`;d.textContent!==M&&(d.textContent=M)}p.disabled=f?o.distance>=Tn:!a||o.distance<=18,u.disabled=f?o.distance<=En:a&&o.distance>=7200;let g=r("city-metre");if(g.hidden=!a,a){let M=t.frame(e).vertical*2*o.distance/Math.max(1,t.canvas.clientHeight),E=10**Math.floor(Math.log10(M*90)),_=E*([5,2,1].find(z=>z*E<=90*M)??1);g.style.width=`${_/M}px`,g.textContent=_>=1e3?`${I(_/1e3)} км`:`${I(_)} м`}let R=r("city-seam");R.hidden=n==="one",R.tabIndex=n==="curtain"?0:-1,R.setAttribute("aria-hidden",String(n!=="curtain")),R.setAttribute("aria-valuenow",String(Math.round(i))),R.setAttribute("aria-valuetext",`${Math.round(i)}% слева`),R.style.setProperty("--divide",`${n==="side"?50:i}%`)}var os=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function ns(e,t,o,n){let i=r("city-pins"),{layout:s,view:a,active:f,split:p}=e;if(i.hidden||a.mode!=="map"||a.tilt<24||a.distance<225){i.replaceChildren();return}let u=o.frame(e),d=o.canvas.clientWidth,g=o.canvas.clientHeight,R=c("city-names").getBoundingClientRect().right,M=d<600?3:6,E=[];for(let[z,L]of o.epochs.entries()){let N=x[L.index],D=L.positions,q=s==="one"?f:z===0?"a":"b",G=s==="side"?d/2:d*p/100,Z=z===1?G:0,de=z===0&&s!=="one"?G:d,ce=Le(e.selected,L.index),Me=os.map(([he,S])=>[h.sites[he]?.row,S]);if(ce){let he=Me.find(([S])=>S===ce)?.[1]??Pt(J(ce));Me.unshift([ce,he.length>27?`${he.slice(0,26)}…`:he])}for(let[he,S]of Me){if(!he)continue;let B=J(he);if(N<B[1]||N>=B[2])continue;let H=he*16,ne=(t.forms.get(B[0])?.top??0)*D[H+6],me=Gi(u,D[H],D[H+1],D[H+2]+ne);if(me.depth<60)continue;let ee=me.x*(s==="side"?d*.5:d)+(s==="side"?Z:0),ve=me.y*g,be=S.length*3.9+15;if(!(ee-be<Z+10||ee+be>Math.min(d-76,de-10)||ve<(ee-be<R+10?128:68)||ve>g-(d<616?157:115))&&!E.some(Ee=>Math.abs(Ee.x-ee)<be+Ee.half+15&&Math.abs(Ee.y-ve)<69)&&(E.push({id:he,selected:he===ce,index:L.index,side:q,title:S,x:ee,y:ve,half:be}),E.filter(Ee=>Ee.side===q).length>=M/(s==="one"?1:2)))break}}let _=new Map(Array.from(i.querySelectorAll("button"),z=>[z.dataset.pin,z]));for(let{id:z,selected:L,index:N,side:D,title:q,x:G,y:Z}of E){let de=`${D}-${z}`,ce=_.get(de)??F("button",q);ce.dataset.pin=de,ce.dataset.row=String(z),ce.style.left=`${Math.round(G)}px`,ce.style.top=`${Math.round(Z)}px`,ce.setAttribute("aria-current",String(L)),m(ce,`${q} · ${x[N]}`),ce.onclick=()=>n(z,N,D),ce.isConnected||i.append(ce),_.delete(de)}for(let z of _.values())z.remove()}var Mt=class{constructor(e,t,o){this.gl=e;let n=e.createProgram();Q(n),this.program=n;for(let[i,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,o]]){let a=e.createShader(i);if(Q(a),e.shaderSource(a,s),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(a)??"Shader");e.attachShader(n,a),e.deleteShader(a)}if(e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(n)??"Pipeline")}gl;locations=new Map;program;at(e){return this.locations.has(e)||this.locations.set(e,this.gl.getUniformLocation(this.program,e)),this.locations.get(e)??null}use(e,t,o){let n=this.gl;n.useProgram(this.program),n.uniform3fv(this.at("eye"),e.eye),n.uniform3fv(this.at("rightAxis"),e.right),n.uniform3fv(this.at("upAxis"),e.up),n.uniform3fv(this.at("forwardAxis"),e.forward),n.uniform3fv(this.at("pivot"),t),n.uniform1f(this.at("span"),o);let{horizontal:i,vertical:s,near:a,far:f}=e;n.uniform4f(this.at("lens"),i,s,(f+a)/(f-a),-2*f*a/(f-a))}sampler(e,t,o){let n=this.gl;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,o),n.uniform1i(this.at(e),t)}};function qt(e,t=!1){let o=e.createTexture();Q(o),e.bindTexture(e.TEXTURE_2D,o);for(let n of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,n,e.CLAMP_TO_EDGE);for(let n of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,n,t?e.LINEAR:e.NEAREST);return o}function is(e,t,o){let n=qt(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.R16F,t.grid[0],t.grid[1],0,e.RED,e.FLOAT,o.values),n}function ss(e,t,o){let n=qt(e),i=t.slice(),s=x[o];for(let a=0;a<t.length;a+=16){let f=t[a+11]<=s&&s<t[a+15];if(i[a+3]=0,f&&s===2026){let p=J(a/16);i[a+3]=+(p[6]==="site")}i[a+11]=f?Math.cos(t[a+3]):2,i[a+15]=Math.sin(t[a+3]);for(let p=0;p<3;p++)i[a+8+p]=Math.sqrt(t[a+8+p]),i[a+12+p]=Math.sqrt(t[a+12+p])}return e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,1024,t.length/4096,0,e.RGBA,e.FLOAT,i),n}function fo(e,t){let o=qt(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),o}var Ln=class{constructor(e,t,o){this.gl=e,this.size=t;let n=e.createFramebuffer();Q(n),this.buffer=n,e.bindFramebuffer(e.FRAMEBUFFER,n),this.depth=qt(e,o),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,t,t,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,this.depth,0),o?(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE)):(this.color=qt(e),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,t,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.color,0)),Q(e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),e.bindFramebuffer(e.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function Nn(e,t){let o=t?4:5,n=new Uint32Array(e.buffer,e.byteOffset,e.length),i=n.length/o;Q(i>0&&Number.isInteger(i)&&i%3===0);let s=2**Math.ceil(Math.log2(2*i)),a=new Uint32Array(s),f=new Uint32Array(n.length),p=i<65535?new Uint16Array(i):new Uint32Array(i),u=0;for(let g=0;g<i;g++){let R=g*o,M=0;for(let _=0;_<o;_++)M=Math.imul(M^n[R+_],2654435761);let E=(M^M>>>16)&s-1;for(;a[E];){let _=(a[E]-1)*o,z=0;for(;z<o&&f[_+z]===n[R+z];)z++;if(z===o)break;E=E+1&s-1}if(!a[E]){for(let _=0;_<o;_++)f[u*o+_]=n[R+_];a[E]=++u}p[g]=a[E]-1}let d=f.subarray(0,u*o);return{packed:d,indices:p,bytes:d.byteLength+p.byteLength}}var jt=class{constructor(e,t,o){this.gl=e;let n=o?16:20,{packed:i,indices:s,bytes:a}=t instanceof Float32Array?Nn(t,!!o):t;this.count=s.length;let f=e.createVertexArray(),p=e.createBuffer();Q(f&&p),this.vao=f,this.buffer=p,this.elements=e.createBuffer(),this.bytes=a,this.indexType=s.BYTES_PER_ELEMENT===2?e.UNSIGNED_SHORT:e.UNSIGNED_INT,e.bindVertexArray(f),e.bindBuffer(e.ARRAY_BUFFER,p),e.bufferData(e.ARRAY_BUFFER,i,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.elements),e.bufferData(e.ELEMENT_ARRAY_BUFFER,s,e.STATIC_DRAW);for(let u=0;u<3;u++)e.enableVertexAttribArray(u);e.vertexAttribPointer(0,3,e.FLOAT,!1,n,0),e.vertexAttribPointer(1,4,e.UNSIGNED_BYTE,!1,n,12),o?(e.bindBuffer(e.ARRAY_BUFFER,o),e.vertexAttribPointer(2,1,e.FLOAT,!1,4,0),e.vertexAttribDivisor(2,1)):e.vertexAttribPointer(2,1,e.FLOAT,!1,n,16),e.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function On(e,t,o,n){let i=[],s=Math.min(e-1,Math.max(0,Math.round(t))),a=f=>Math.max(1,Math.floor(Math.max(o*.43,Math.abs(f-s))/n));for(let f=s;f>0;f-=a(f))i.push(f);i.push(0),i.reverse();for(let f=s+a(s);f<e-1;f+=a(f))i.push(f);return s!==e-1&&i.push(e-1),i}function rs(e,t){let{forward:o,right:n,up:i,vertical:s,horizontal:a,eye:f}=e,u=[o,...[1,-1].flatMap(d=>[o.map((g,R)=>g*a+d*n[R]),o.map((g,R)=>g*s+d*i[R])])].map(([d,g,R])=>({nx:d,ny:g,bias:(d*(t.origin[0]-f[0])+g*(t.origin[1]-f[1])+R*((R>0?300:0)-f[2]))/t.cell}));return(d,g)=>{let R=0,M=t.grid[0]-1;for(let{nx:E,ny:_,bias:z}of u){let L=-(z+_*(_>0?g:d));if(E>0)R=Math.max(R,L/E);else if(E<0)M=Math.min(M,L/E);else if(L>0)return}if(R<=M)return[R,M]}}var as=class{constructor(e){this.gl=e,this.vao=e.createVertexArray(),this.buffer=e.createBuffer(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.UNSIGNED_SHORT,!1,4,0),e.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(e,t,o,n,i,s){let a=this.gl,f=s?15:36,p=On(e.grid[0],(o-e.origin[0])/e.cell,i/e.cell,f),u=On(e.grid[1],(n-e.origin[1])/e.cell,i/e.cell,f);this.count=(u.length-1)*(p.length*2+2);let d=new Uint16Array(this.count*2),g=0,R=rs(t,e);for(let M=1;M<u.length;M++){let E=R(u[M-1],u[M]);if(!E)continue;let _=0,z=p.length-1;for(;_+1<z&&p[_+1]<E[0];)_++;for(;z>_+1&&p[z-1]>E[1];)z--;d[g++]=p[_],d[g++]=u[M];for(let L=_;L<=z;L++){let N=p[L];d[g++]=N,d[g++]=u[M],d[g++]=N,d[g++]=u[M-1]}d[g++]=p[z],d[g++]=u[M-1]}a.bindBuffer(a.ARRAY_BUFFER,this.buffer),this.count=g/2,a.bufferData(a.ARRAY_BUFFER,d.subarray(0,g),a.DYNAMIC_DRAW)}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawArrays(e.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Un(e,t,o,n,i){let s=t-e.eye[0],a=o-e.eye[1],f=n-e.eye[2],{right:p,up:u,forward:d,horizontal:g,vertical:R}=e,M=s*d[0]+a*d[1]+f*d[2];return M+i<e.near||Math.abs(s*p[0]+a*p[1])>M*g+i*(1+g)||Math.abs(s*u[0]+a*u[1]+f*u[2])>M*R+i*(1+R)?1/0:Math.max(M,.1)}var cs=1024*1024,Bt=56*cs,ls=3,fs=18,ds=class{constructor(e,t,o,n){this.world=t,this.redraw=o,this.notice=n,this.gl=e,this.instances=e.createBuffer();for(let{key:i,form:s,coarse:a}of t.groups)this.base.set(i,new jt(e,s.data,this.instances)),a&&this.overview.set(i,new jt(e,a.data,this.instances));for(let[i,s]of t.tiles){let a=`city3d-tile-${i}.bin`;this.streets.push({rows:s,batch:new jt(e,Sn(t.forms,s)),name:a})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(e,t){this.wanted.set(e,Math.max(t,this.wanted.get(e)??0));let o=this.detailed.get(e);return o&&(this.detailed.delete(e),this.detailed.set(e,o)),o}beginFrame(){if(this.staged.size){let e=new Set(this.ranked());for(let[t,o]of this.staged){if(!e.has(t))continue;for(let[i,s]of this.detailed){if(this.used+o.bytes<=Bt)break;e.has(i)||(this.used-=s.bytes,s.dispose(),this.detailed.delete(i))}Q(this.used+o.bytes<=Bt);let n=new jt(this.gl,o,t.startsWith("mesh-")?this.instances:void 0);this.detailed.set(t,n),this.used+=n.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let e=Bt,t=[];for(let[o]of Array.from(this.wanted).sort((n,i)=>i[1]-n[1])){let n=this.costs.get(o)??0;if(!(n>e)&&(e-=n,t.push(o),t.length===fs))break}return t}schedule(e){let t=this.ranked();this.priorities=new Set(t);for(let[n,i]of this.running)this.priorities.has(n)||i.abort();let o=t.some(n=>this.blocked.has(n));this.failed!==o&&(this.failed=o,this.notice(o)),this.queue=t.filter(n=>!this.detailed.has(n)&&!this.blocked.has(n)&&!this.running.has(n)),e?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<ls&&this.queue.length;){let e=this.queue.shift();if(!e)break;let t=new AbortController;this.running.set(e,t);let o=t.signal;this.world.detail(e,o).then(n=>{if(o.aborted||!this.priorities.has(e))return;Q(n.byteLength<=Bt);let i=Nn(n,e.startsWith("mesh-"));Q(i.bytes<=Bt),this.costs.set(e,i.bytes),this.staged.set(e,i)}).catch(()=>{o.aborted||this.blocked.add(e)}).finally(()=>{this.running.delete(e),(!o.aborted||this.priorities.has(e))&&this.redraw(),this.drain()})}}list(e,t,o,n,i=!1){let{positions:s}=e,a=x[e.index],f=new Float32Array(this.world.meta.count),p=0,u=[],d=o/(t.vertical*2),g=i&&t.eye[2]<110,R=(M,E)=>{let _=M*16;if(a<s[_+11]||a>=s[_+15])return 1/0;let z=s[_],L=s[_+1],N=s[_+2];if(n){let D=1.42*n.span+E+90;return Math.abs(z-n.pivot[0])<D&&Math.abs(L-n.pivot[1])<D?n.span:1/0}return Un(t,z,L,N,E)};for(let M of this.streets){let E=1/0;for(let z of M.rows){let L=this.world.forms.get(J(z)[0]);E=Math.min(E,R(z,L?.radius??100))}if(!Number.isFinite(E)||g&&E>1400)continue;let _=!n&&E<d*(i?.36:1.1)?this.ask(M.name,d*15/E):void 0;u.push({batch:_||M.batch,first:0,count:0})}for(let M of this.world.groups){let{key:E,form:_,plant:z}=M,L=e.december&&Ai(E);L&&!this.bare.has(E)&&this.bare.set(E,[!1,!0].map(he=>new jt(this.gl,Ti(e.december,_.top,he),this.instances)));let N=L?this.bare.get(E)[0]:this.base.get(E),D=L?this.bare.get(E)[1]:this.overview.get(E);if(!N)continue;let q=[],G=[],Z,de=p,ce=`mesh-${E}.bin`,Me=Object.hasOwn(h.sites,E);for(let he of M.rows){let S=he*16,B=_.radius*Math.max(s[S+4],s[S+5],s[S+6]),H=R(he,B);if(!Number.isFinite(H)||g&&!Me&&H>(z?780:1150))continue;let ne=d*B/H;if(!(ne<(i?z?2.4:1.7:.7))){if(!n&&!L&&(Me?ne>45:z?H<29&&q.length<4:ne>90&&H<105)&&(Z=this.ask(ce,Me?ne*3:z?30/H:ne*.14),Z&&!i)){q.push(he);continue}D&&ne>(L?52:z?18:Me?12:9)*(i?2:1)?G.push(he):f[p++]=he}}p>de&&u.push({batch:D??N,first:de,count:p-de}),G.length&&(u.push({batch:N,first:p,count:G.length}),f.set(G,p),p+=G.length),q.length&&Z&&(u.push({batch:Z,first:p,count:q.length}),f.set(q,p),p+=q.length)}return{objects:u,ids:f.subarray(0,p)}}draw({objects:e,ids:t}){let o=this.gl;o.bindBuffer(o.ARRAY_BUFFER,this.instances),o.bufferData(o.ARRAY_BUFFER,t,o.STREAM_DRAW);for(let{batch:n,first:i,count:s}of e)o.bindVertexArray(n.vao),s?(o.vertexAttribPointer(2,1,o.FLOAT,!1,4,i*4),o.drawElementsInstanced(o.TRIANGLES,n.count,n.indexType,0,s)):o.drawElements(o.TRIANGLES,n.count,n.indexType,0);o.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let e of this.running.values())e.abort();for(let e of this.streets)e.batch.dispose();for(let e of this.base.values())e.dispose();for(let e of this.overview.values())e.dispose();for(let e of this.bare.values())for(let t of e)t.dispose();for(let e of this.detailed.values())e.dispose();this.gl.deleteBuffer(this.instances)}},Oe=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Ke=`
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
`;function hs(e){return e.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var ho=`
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
`,Xo=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,qn=Xo+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,jn=`${Oe+Ke}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,us=`${Oe+Ke+ho}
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
`,Bn=`${Oe+Ke}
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
`,$n=`${Oe+Ke+ho+qn+Fo}
#ifdef HISTORICAL_FINISH
${on+To+mi}
uniform vec3 pavingRGB;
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
    float footprint=max(length(dFdx(world.xy)),length(dFdy(world.xy)));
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
`,Xn=`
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
`,ps=`${Oe+Ke+Xn}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,Gn=`${Oe}void main(){}`,Vn=`${Oe+Ke+Xn}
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
`,Hn=`${Oe+Ke+ho+qn+Fo}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${on+To}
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
    if(number==${h.sites.nevsky.row}||number==${h.sites.sretenie.row})
      rgb=brickLighting(rgb,world,local,n,tint,kind,lit,number==${h.sites.nevsky.row});
    if(number==${h.sites.elijah.row}){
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
}`;function Go(e,t,o,n){let i=t==="one"?e:Math.round(e*(t==="side"?.5:o/100)),s=n===0?0:i,a=n===0?i:e;return t==="side"?{left:s,width:a-s,start:s,end:a}:{left:0,width:e,start:s,end:a}}function Wn(e,t){let o=(n,i)=>new Mt(e,n,t?hs(i):i);return{sky:o(jn,us),objects:o(Vn,Hn),land:o(Bn,$n)}}let Yn=[-512,-768,1408,1536];function ms(e,t,o){let[n,i,s,a]=Yn,f=F("canvas"),p=1.25;f.width=s*p,f.height=a*p;let u=f.getContext("2d");Q(u),u.setTransform(p,0,0,p,-n*p,-i*p),u.lineJoin=u.lineCap="round";function d(M){u.beginPath();for(let[E,_]of M)u.lineTo(E,_)}let g=M=>"rgb("+t.surfaces[M].join(",")+")";for(let M of o)for(let[E,_]of t.gardens[M].plots)d(_),u.fillStyle=g(E),u.fill();for(let M of o)for(let[E,_,z]of t.gardens[M].ways)d(z),u.lineWidth=_,u.strokeStyle=g(E),u.stroke();let R=fo(e,f);return f.width=f.height=1,R}var vs=class{constructor(e,t,o,n){this.canvas=e,this.world=t;let i=e.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!i||i.getParameter(i.MAX_TEXTURE_SIZE)<Math.max(...t.meta.paint))throw new Error("WebGL 2");this.gl=i,this.still=Wn(i,!1),this.movement=Wn(i,!0),this.depths=new Mt(i,ps,Gn),this.sample=new Ln(i,1,!1),this.terrain=new as(i),this.houses=new ds(i,t,o,n),i.disable(i.DITHER),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),this.check()}canvas;world;still;movement;finishes;streetPrograms;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(e,t){let o=!this.finishes&&e.some(d=>x[d]<2026),n=o&&matchMedia("(pointer: coarse)").matches,i=this.world.prepare(e,this.epochs,t),[s,a]=o?await Promise.all([i,fi(n?128:256,t)]):[await i,void 0],f=new Set(s.flatMap(d=>d.covers)),p=Array.from(f).filter(d=>!this.covers.has(d)||!this.crops.has(d)&&s.some(g=>x[g.index]<2026&&g.covers.includes(d))),u=new Map;try{let d=await Promise.all(p.map(g=>we(`city3d-cover-${g}.webp`,t)));for(let[g,R]of p.entries()){t.throwIfAborted();let M=await createImageBitmap(new Blob([d[g]],{type:"image/webp"}));u.set(R,M),Q(M.width===this.world.meta.paint[0]&&M.height===this.world.meta.paint[1])}return t.throwIfAborted(),this.stage(s,u,a,n),s}finally{for(let d of u.values())d.close()}}stage(e,t,o,n){let i=this.gl;try{o&&!this.finishes&&(this.finishes=di(i,Mt,{objectVertex:Vn,objectFragment:Hn,landVertex:Bn,landFragment:$n},this.world.plan.palette,n,o)),this.finishes&&!this.streetPrograms&&(this.streetPrograms=gi(i,Mt,n,{header:Oe,lens:Ke,skyVertex:jn,shadowLight:Xo,depthFragment:Gn}));for(let[s,a]of t)this.covers.has(s)||this.covers.set(s,fo(i,a)),e.some(f=>x[f.index]<2026&&f.covers.includes(s))&&this.crops.set(s,Fi(a,this.world.meta,Io));for(let s of e)this.lands.has(s.surface.era)||this.lands.set(s.surface.era,is(i,this.world.meta,s.surface)),this.gardens.has(s.gardenKey)||this.gardens.set(s.gardenKey,ms(i,this.world.plan,s.gardens)),this.layers.has(s)||this.layers.set(s,{december:s.december?new Ro(i,s.december,{Pipeline:Mt,header:Oe,lens:Ke,air:ho,paint:fo,winterModels:Cn}):void 0,street:x[s.index]<2026?new Eo(i,this.streetPrograms,this.world,s,x[s.index],J):void 0,poses:ss(i,s.positions,s.index),shadows:new Ln(i,1536,!0),centre:[0,0,0],span:0});this.check()}catch(s){throw this.release(this.epochs),s}this.epochs=e,this.lastFrame=void 0,this.lists.clear(),this.release(e)}release(e){e.some(t=>x[t.index]<2026)||(this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[t,o]of this.layers)e.includes(t)||(o.december?.dispose(),this.gl.deleteTexture(o.poses),o.grass?.dispose(),o.street?.dispose(),o.shadows.dispose(),this.layers.delete(t));for(let[t,o]of this.lands)e.some(n=>n.surface.era===t)||(this.gl.deleteTexture(o),this.lands.delete(t));for(let[t,o]of this.gardens)e.some(n=>n.gardenKey===t)||(this.gl.deleteTexture(o),this.gardens.delete(t));for(let t of this.crops.keys())e.some(o=>x[o.index]<2026&&o.covers.includes(t))||this.crops.delete(t);for(let[t,o]of this.covers)e.some(n=>n.covers.includes(t))||(this.gl.deleteTexture(o),this.covers.delete(t))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let e=this.gl,t=performance.now()-this.submitted;return e.clientWaitSync(this.fence,0,0)===e.TIMEOUT_EXPIRED?(t>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&t<33&&++this.fastFrames>=16&&(this.slow=!1),e.deleteSync(this.fence),this.fence=null,!1)}shadow(e,t,o,n,i){let s=this.gl,a=Ie(n)?142:n.mode==="fly"?w(n.distance*3,142,3200):w(n.distance*.78,72,3200),f=Ie(n)?52:n.mode==="fly"?a/3:0,p=o.forward[0]*f,u=o.forward[1]*f,d=[n.x+p,n.y+u,17];t.span>0&&(Math.abs(a-t.span)<a*.16&&Math.hypot(t.centre[0]-d[0],t.centre[1]-d[1])<a*.15||i)||(t.centre=d,t.span=a,s.bindFramebuffer(s.FRAMEBUFFER,t.shadows.buffer),s.disable(s.SCISSOR_TEST),s.viewport(0,0,t.shadows.size,t.shadows.size),s.clear(s.DEPTH_BUFFER_BIT),this.depths.use(o,d,a),this.depths.sampler("poses",0,t.poses),this.houses.draw(this.houses.list(e,o,t.shadows.size,{span:a,pivot:d})),t.street?.draw(o,t,!0))}render(e,t,o,n,i=!1){let s=this.gl,a=this.layers.get(e),f=this.lands.get(e.surface.era),p=this.covers.get(e.covers[0]),u=this.covers.get(e.covers[1]);Q(a&&f&&p&&u);let{centre:d,span:g}=a,R=i?this.movement:this.still,{sky:M}=R,E=!n&&x[e.index]<2026,{land:_,objects:z}=E?this.finishes:R,L=D=>{D.use(t,d,g),s.uniform1i(D.at("december"),+!!a.december),D.sampler("lamps",5,a.december?.map??p),D.sampler("streets",6,a.december?.roads??p),a.december&&D!==M&&(s.uniform4fv(D.at("cinemaAxis"),a.december.cinemaAxis),s.uniform4fv(D.at("merchantAxis"),a.december.merchantAxis),s.uniform4fv(D.at("walkExtents"),a.december.walkExtents),s.uniform4fv(D.at("musicAxis"),a.december.musicAxis),s.uniform4fv(D.at("laneAxis"),a.december.laneAxis),s.uniform2fv(D.at("laneExtent"),a.december.laneExtent),s.uniform2fv(D.at("globes[0]"),a.december.globes),s.uniform2fv(D.at("musicExtent"),a.december.musicExtent))};L(_),E&&(a.street.prepare(t,o.night),this.finishes.bind(_,i),a.street.bind(_,!0),s.uniform3fv(_.at("pavingRGB"),this.world.plan.surfaces.paving.map(D=>D/255))),_.sampler("elevation",0,f),_.sampler("firstCover",1,p),_.sampler("secondCover",2,u),_.sampler("shade",3,a.shadows.depth),_.sampler("gardenCover",4,this.gardens.get(e.gardenKey)),s.uniform4fv(_.at("gardenBounds"),Yn),s.uniform1i(_.at("picking"),Number(n)),s.uniform3f(_.at("grid"),...this.world.meta.origin,this.world.meta.cell),s.uniform1f(_.at("blend"),e.blend),this.terrain.draw(),L(z),E&&(this.finishes.bind(z,i),a.street.bind(z)),z.sampler("poses",0,a.poses),z.sampler("shade",3,a.shadows.depth),s.uniform1i(z.at("picking"),Number(n)),s.uniform1i(z.at("selected"),Le(o.selected,e.index)??0),!n&&!this.lists.has(e)&&this.lists.set(e,this.houses.list(e,t,this.canvas.height,void 0,i));let N=this.lists.get(e);if(Q(N),this.houses.draw(N),!n){let D=x[e.index];if(D<2026){a.street.draw(t,a);let[q,G,Z]=t.eye,[de,ce,Me,he]=Io;q>de-42&&q<de+Me+42&&G>ce-42&&G<ce+he+42&&Z-e.surface.level(q,G)<52&&(a.grass??=new So(s,_i(Mt,s,Oe,Ke,Xo+To),fo,Si(this.world,e,D,J,this.crops,Io,a.street.habitat),this.world.meta,e.surface),a.grass.draw(t,a)&&(this.windy=!0))}L(E&&o.night?this.streetPrograms.sky:M),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),a.street?.glow(t,a)}a.december?.draw(t,n,Un,i)}surface(){let e=this.epochs[0].surface,t=this.epochs[1]?.surface;return t&&t!==e?{...e,level:(o,n)=>Math.max(e.level(o,n),t.level(o,n))}:e}frame(e){let t=this.canvas,o=t.clientWidth/Math.max(t.clientHeight,1)/(e.layout==="side"?2:1);return ao(e.view,this.surface(),o)}draw(e,t=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:o,gl:n}=this,i=o.clientWidth,s=o.clientHeight;if(!i||!s||!this.epochs.length)return;let a=Math.min(window.devicePixelRatio,2,Math.sqrt((t?this.slow?154e3:295e3:235e4)/(i*s))),f=Math.max(2,Math.round(i*a)),p=Math.max(2,Math.round(s*a));(o.width!==f||o.height!==p)&&(o.width=f,o.height=p),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let u=this.frame(e),{view:d}=e;this.terrain.arrange(this.world.meta,u,d.x,d.y,Ie(d)?0:d.distance,t);for(let[g,R]of this.epochs.entries()){let M=Go(f,e.layout,e.split,g);if(M.start===M.end)continue;let E=this.layers.get(R);Q(E),this.shadow(R,E,u,d,t),n.bindFramebuffer(n.FRAMEBUFFER,null),n.enable(n.SCISSOR_TEST),n.scissor(M.start,0,M.end-M.start,p),n.viewport(M.left,0,M.width,p),n.clear(n.DEPTH_BUFFER_BIT),this.render(R,u,e,!1,t)}n.disable(n.SCISSOR_TEST),t||this.check(),this.lastFrame={frame:u,display:{...e,view:{...e.view}}},this.houses.schedule(t),this.fence&&n.deleteSync(this.fence),this.submitted=performance.now(),this.fence=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),n.flush(),this.windy&&!t&&this.epochs.every(g=>x[g.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(et,80))}pick(e,t){if(!this.lastFrame)return;let{display:o,frame:n}=this.lastFrame,{canvas:i,gl:s}=this,a=w(Math.floor(e*i.width),0,i.width-1),f=w(Math.floor((1-t)*i.height),0,i.height-1),p=a<Go(i.width,o.layout,o.split,0).end?0:1,u=Go(i.width,o.layout,o.split,p);s.bindFramebuffer(s.FRAMEBUFFER,this.sample.buffer),s.viewport(u.left-a,-f,u.width,i.height),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT);let d=this.epochs[p];this.render(d,n,o,!0);let g=new Uint8Array(4);s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,g),s.bindFramebuffer(s.FRAMEBUFFER,null),this.check();let R=g[0]+g[1]*256+g[2]*65536,M=o.layout==="one"?o.active:p===0?"a":"b";return{row:R,index:d.index,side:M}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let e of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(e.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},Je=24,Kn=(e,t)=>Math.floor(e/Je)+1024*Math.floor(t/Je),Qe=.34,Jn=9;function uo(e,t,o,n,i=Qe){let s=o-e,a=n-t,f=Math.min(1,Math.max(0,-(e*s+t*a)/Math.max(1e-6,s*s+a*a))),p=e+f*s,u=t+f*a;return p*p+u*u<i*i}function bs(e,t,o,n,i,s){let a=Math.cos(t[o+3]),f=Math.sin(t[o+3]),p=n*a+i*f,u=i*a-n*f,d=t[o+4],g=t[o+5],R=t[o+6],M=e.data;for(let E=0;E<M.length;E+=12){let _=M[E]*d-p,z=M[E+4]*d-p,L=M[E+8]*d-p;if(Math.max(_,z,L)<-Qe||Math.min(_,z,L)>Qe)continue;let N=M[E+1]*g-u,D=M[E+5]*g-u,q=M[E+9]*g-u;if(Math.max(N,D,q)<-Qe||Math.min(N,D,q)>Qe||Math.max(M[E+2],M[E+6],M[E+10])*R+p*t[o+7]<s+.22)continue;let G=_*D-z*N,Z=z*q-L*D,de=L*N-_*q;if(G>0&&Z>0&&de>0||G<0&&Z<0&&de<0||uo(_,N,z,D)||uo(z,D,L,q)||uo(L,q,_,N))return!0}return!1}var ys=class{constructor(e,t,o){this.world=e,this.epoch=t;for(let s of t.december?.barriers??o??[]){let[a,f,p,u,d]=s,g=Qe+d;for(let R=Math.floor((Math.min(f,u)-g)/Je);R<=Math.floor((Math.max(f,u)+g)/Je);R++)for(let M=Math.floor((Math.min(a,p)-g)/Je);M<=Math.floor((Math.max(a,p)+g)/Je);M++){let E=1024*R+M;this.fences.has(E)||this.fences.set(E,[]),this.fences.get(E).push(s)}}let n=t.positions,i=x[t.index];for(let s=1;s<=e.meta.count;s++){let a=s*16;if(i<n[a+11]||i>=n[a+15])continue;let f=J(s);if(f[6]==="navigation"||f[0]==="reed")continue;let p=e.forms.get(f[0]);if(!p)continue;let u=this.tree(f)?Math.max(Jn,Qe+.23*n[a+4]):p.radius*Math.max(n[a+4],n[a+5])+Qe,d=n[a],g=n[a+1];for(let R=Math.floor((g-u)/Je);R<=Math.floor((g+u)/Je);R++)for(let M=Math.floor((d-u)/Je);M<=Math.floor((d+u)/Je);M++){let E=1024*R+M,_=this.occupants.get(E)??[];_.push(s),this.occupants.set(E,_)}}}world;epoch;occupants=new Map;fences=new Map;tree(e){if(["garden-lime","orchard-apple","garden-spruce"].includes(e[0]))return!0;let t=e[6];return t==="tree"||t==="garden"||t==="grove"||t==="avenue"}free(e,t,o){let i=this.epoch.surface.level(e,t);if(i<=.18)return!1;for(let[a,f,p,u,d]of this.fences.get(Kn(e,t))??[])if(uo(a-e,f-t,p-e,u-t,Qe+d))return!1;let s=this.epoch.positions;for(let a of this.occupants.get(Kn(e,t))??[]){let f=a*16,p=J(a),u=e-s[f],d=t-s[f+1];if(this.tree(p)){if(u*u+d*d<Math.max(o,Qe+.23*s[f+4])**2)return!1;continue}let g=this.world.forms.get(p[0]);if(g&&bs(g,s,f,u,d,i-s[f+2]))return!1}return!0}},gs=class{constructor(e,t,o){this.epochs=t,this.obstacles=Array.from(new Set(t),n=>new ys(e,n,o.get(n)?.street?.barriers))}epochs;obstacles;walkable(e,t,o=0){return this.obstacles.every(n=>n.free(e,t,o))}arrive(e){if(this.walkable(e.x,e.y))return e.tilt=-6,!0;let t=w(e.distance*.4,18,78);for(let o of[Math.min(Jn,t*.12),0])for(let n of[1,.68,1.35,.4]){let i=t*n;for(let s of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let a={...e,heading:e.heading+s};if(bt(a,0,-i),!this.walkable(a.x,a.y,o))continue;let f={...a},p=0;for(;p<i*.54&&(bt(f,0,1.5),!!this.walkable(f.x,f.y,o));)p+=1.5;if(!(p<i*.54))return Object.assign(e,a,{tilt:i>45?-15:-10}),!0}}return this.find(e)?(e.tilt=-4,!0):!1}find(e){if(this.walkable(e.x,e.y))return!0;for(let t=1;t<=180;t+=t<22?1:3){let o=Math.min(96,Math.ceil(t*5));for(let n=0;n<o;n++){let i={...e},s=n*Math.PI*2/o;if(bt(i,t*Math.sin(s),-t*Math.cos(s)),this.walkable(i.x,i.y))return e.x=i.x,e.y=i.y,!0}}return!1}move(e,t,o){let n={...e};bt(n,t,o);let i=Math.ceil(Math.hypot(t,o)/.22);if(!i)return;let s=(n.x-e.x)/i,a=(n.y-e.y)/i,f=(p,u)=>!this.walkable(p,u)||this.epochs.some(({surface:d})=>Math.abs(d.level(e.x,e.y)-d.level(p,u))>.25)?!1:(e.x=p,e.y=u,!0);for(let p=0;p<i&&!(!f(e.x+s,e.y+a)&&!(s&&f(e.x+s,e.y))&&(!a||!f(e.x,e.y+a)));p++);}},_e=r("city"),ge=r("city-map"),Qn=["one","side","curtain"],Ce,ue,Ze,X={view:{...Lt},layout:"one",split:50,selected:0,active:"b"},Vo,Ue,rt=0,po=0,Zn=0,$t=0,Ho=0,ei=0,mo=!1,vo=!1,bo=!1,Ae=!1,Xt,Gt=0;function qe(e="",t,o=!1){clearTimeout(ei);let n=r("city-status");n.hidden=!e,n.toggleAttribute("data-blocking",o),r("city-message").textContent=e;let i=c("city-retry");i.hidden=!t,i.onclick=t??null}function Vt(){bo?qe("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{bo=!1,ue?.retry(),qe()}):qe()}function Et(e){Ue||!Ae||(qe(e),ei=window.setTimeout(Vt,2900))}function xs(e){bo=e,!Ue&&Ae&&Vt()}function Ht(){mo=!1,clearTimeout(Zn);let e=c("city-play");e.replaceChildren(P("play")),m(e,"Запустить смену лет")}function yo(){rt=oe[ae],lo(X,rt),document.querySelector("dialog[open]")||vt()}function ti(e){e.set("mode","3d"),e.set("camera",ro(X.view)),X.selected&&e.set("selected",String(X.selected)),X.layout!=="one"?e.set("view",X.layout):e.delete("view"),X.layout==="curtain"&&e.set("split",String(Math.round(X.split*10)/10)),r("city-pins").hidden&&e.set("labels","0"),X.night&&!c("city-night").hidden&&e.set("night","1")}function go(){clearTimeout(po),po=0,Ue&&(Ue.abort(),Ue=void 0,_e.setAttribute("aria-busy","false"),Vt())}function je(){Ht(),Ae&&(go(),Xt(),lo(X,oe[ae]),rt=oe[ae])}function Wo(){Ae=!1,Vo?.abort(),Vo=void 0,go(),Ht(),Xt(),cancelAnimationFrame($t),$t=0,clearTimeout(Ho),vo=!1,Ze=void 0,ue?.dispose(),ue=void 0,ge.width=ge.height=1;for(let e of["dates","renderer","view","selected"])delete ge.dataset[e];r("city-pins").replaceChildren(),bo=!1,qe()}function Yo(e){for(let t of _e.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))t.inert=!e}function at(e){let t=new URLSearchParams;ti(t),Wo(),Yo(!1),_e.setAttribute("aria-busy","false"),qe(e,()=>{Qo(t)},!0)}function ws(){_e.hidden||(Gt++,Wo(),v(),_e.hidden=!0,delete A.dataset.city)}function ks(){je()}function et(){!Ae||$t||document.hidden||($t=requestAnimationFrame(()=>{if($t=0,ue?.busy())return et();oi()}))}function oi(){if(!(!Ae||!ue||!Ce||document.hidden))try{ue.draw(X,vo),ts(X,ue),ns(X,Ce,ue,ii),ge.dataset.renderer="WebGL2",ge.dataset.gardens=ue.epochs.map(e=>e.gardens.join(" ")).join(","),ge.dataset.dates=ue.epochs.map(e=>x[e.index]).join(","),ge.dataset.view=ro(X.view),ge.dataset.selected=String(X.selected)}catch{at("Браузер прервал отрисовку карты. Повторите попытку.")}}function xo(){Ae&&(Ie(X.view)||(Ze=void 0),vo=!0,et(),clearTimeout(Ho),Ho=window.setTimeout(()=>{vo=!1,et(),document.querySelector("dialog[open]")||vt()},145))}function Ko(e,t=!1){return!Ce||!ue?!1:(Ze=new gs(Ce,ue.epochs,ue.layers),(t?Ze.arrive(X.view):Ze.find(X.view))?(X.view.mode=e,Ot(X.view,Ce.meta),!0):(Ze=void 0,!1))}function As(e){if(!Ae)return;let t=X.view;if(Ue||Vt(),e==="map"||t.mode===e)Xt(),Ut(t);else if(e==="fly")t.distance=Ie(t)?60:w(t.distance*.18,60,300),t.tilt=w(t.tilt,24,55),t.mode=e,Et("Меняйте высоту стрелками справа или клавишами + и −.");else if(Ie(t))t.mode=e;else if(Ko(e,!0))Et("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Et("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}ge.focus({preventScroll:!0}),xo()}function Ms(e){if(!e||!Ce||!ue)return;let t=ue.epochs[X.layout==="one"||ae==="a"?0:1];e=Le(e,t.index)??e;let o=e*16,i=(Ce.forms.get(J(e)[0])?.radius??25)*Math.max(...t.positions.subarray(o+4,o+7)),s=ge.clientWidth/Math.max(1,ge.clientHeight)/(X.layout==="side"?2:1);X.view=Ot({x:t.positions[o],y:t.positions[o+1],distance:w(i*3.25/Math.min(1,Math.max(.5,s)),55,1200),heading:-30,tilt:39,mode:"map"},Ce.meta),Ze=void 0}function Jo(e={}){return{dates:{...oe},layout:X.layout,active:ae,selected:X.selected,...e}}function Wt(e){return Jo({dates:{...oe,[ae]:e}})}function Es(){if(mo){if(oe[ae]===C)return Ht();Zn=window.setTimeout(()=>{ct(Wt(oe[ae]+1))},725)}}async function ct(e){let t=ue;if(!t)return!1;go();let o=new AbortController;Ue=o;let{dates:n}=e,i=e.layout==="one"?[n[e.active]]:[n.a,n.b],s=t.epochs.length===i.length&&t.epochs.every((a,f)=>a.index===i[f]);_e.setAttribute("aria-busy","true"),Ae&&!s&&qe(`Загружаем ${i.map(a=>x[a]).join(" и ")}…`);try{s||await t.prepare(i,o.signal)}catch{if(Ue!==o||ue!==t)return!1;if(o.abort(),Ue=void 0,Ht(),_e.setAttribute("aria-busy","false"),!Ae)throw new Error("Initial terrain unavailable");return yo(),qe("Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",()=>{ct(e)}),!1}if(Ue!==o||ue!==t)return!1;Ue=void 0;try{let a=!Ae;Ct(x[n.a],x[n.b],e.active),X={...X,active:e.active,layout:e.layout,selected:e.selected},e.focus?Ms(e.selected):s||(Ze=void 0);let f=!1;return Ie(X.view)&&!Ze&&!Ko(X.view.mode)&&(Xt(),Ut(X.view),f=!0),_e.setAttribute("aria-busy","false"),Ae=!0,a&&Yo(!0),Vt(),yo(),oi(),Ae?(f&&Et("Берег изменился. Камера поднялась над городом."),Es(),!0):!1}catch{return at("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Yt(e,t=!1){if(!Ae)return;Ht(),go(),Dt(),rt=w(e,0,C),lo(X,rt);let o=()=>{ct(Wt(rt))};t?po=window.setTimeout(o,90):o()}function ni(e){je(),Ct(x[oe.a],x[oe.b],e),X.active=e,yo()}function ii(e,t,o){!ue||!Ae||(ni(o),e>=St&&e<=St+Cn.length&&x[t]===2026?(c("city-places").click(),e===St?($o(),r("winter-notes").open=!0,r("winter-notes").scrollIntoView({block:"start"})):($o(Dn[e-St-1][0]),r("winter-selection").querySelector("button").focus({preventScroll:!0}))):e>0&&Ce&&e<=Ce.meta.count?zt(e,t):(X.selected=0,vt(),et(),Et("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function Ts(e,t){if(!(!ue||!Ae))try{let o=ue.pick(e,t);o&&ii(o.row,o.index,o.side)}catch{at("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Qo(e){let t=h.city;if(!t)return!1;let o=++Gt;_e.hidden||Wo(),A.dataset.city="true",_e.hidden=!1,_e.setAttribute("aria-busy","true");let n=Qn.find(u=>u===e.get("view"))??(e.has("compare")&&!e.has("mode")?"side":"one"),i=Number(e.get("split")??50),s=Number.isFinite(i)?w(i,0,100):50;X={layout:n,active:ae,split:s,night:e.get("night")==="1",selected:0,view:Uo(e.get("camera"),t,Oo(ge.clientWidth,ge.clientHeight))};let a=e.get("winter");x[oe[ae]]===2026&&!e.has("camera")&&Object.hasOwn(h.december,a)&&(X.view=Bo(a,n));let f=e.get("labels")!=="0";T(c("city-names"),f),r("city-pins").hidden=!f,r("city-seam").hidden=!0,r("city-stick").hidden=!0,lo(X,oe[ae]),Yo(!1),v({save:ti,stop:je,choose:Yt,inspect:(u,d)=>ct({...Wt(d),selected:u})}),qe("Открываем 3D-карту Ярославля…",void 0,!0);let p=new AbortController;Vo=p;try{if(!ge.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1}))return at("3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."),!1;if(!window.isSecureContext||!crypto.subtle)return at("Откройте атлас через HTTPS, на localhost или из автономного файла."),!1;let u=performance.now(),d=0,g=0,R=z=>{d+=z;let L=Math.floor(d/1e6);o!==Gt||p.signal.aborted||L<=g||performance.now()-u<3500||(g=L,qe(`Загружаем 3D-карту… Получено ${L} МБ`,void 0,!0))},M=Ce??await Ki.load(p.signal,R);if(p.signal.aborted||o!==Gt)return!1;Ce=M,ue=new vs(ge,M,et,xs);let E=Number(e.get("focus")??e.get("selected")),_=Number.isSafeInteger(E)&&E>0&&E<=t.count?E:0;return await ct(Jo({selected:_,focus:e.has("focus")}))}catch{return o===Gt&&!p.signal.aborted&&(p.abort(),at(h.offline?"Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком.":"Не удалось загрузить 3D-карту. Проверьте подключение и нажмите «Повторить».")),!1}}function Rs(e,t){if(l){je(),ct({...Wt(t),selected:e,focus:!0});return}let o={...oe,[ae]:t};Ct(x[o.a],x[o.b],ae),Qo(new URLSearchParams({focus:String(e)}))}function Fs(){if(!h.city)return;c("city-guide").onclick=()=>At("city-help"),c("city-search").onclick=()=>An(),c("city-dates").onclick=yn,c("city-prev").onclick=()=>Yt(rt-1),c("city-next").onclick=()=>Yt(rt+1),c("city-night").onclick=()=>{Ae&&(je(),X.night=!X.night,yo(),et(),X.night&&Et("Ночной вид условный. Фонари показаны на отдельных участках центра."))},c("city-names").onclick=()=>{let t=r("city-pins");t.hidden=!t.hidden,T(c("city-names"),!t.hidden),vt(),et()};for(let t of["a","b"])c(`city-${t}`).onclick=()=>{X.layout==="one"?yn():ni(t)};for(let t of Qn)c(`city-${t}`).onclick=()=>{je(),ct(Jo({layout:t}))};let e=b("city-year");e.oninput=()=>Yt(e.valueAsNumber,!0),e.onchange=()=>{po&&Yt(e.valueAsNumber)},c("city-play").onclick=()=>{if(mo)return je();je(),mo=!0;let t=c("city-play");t.replaceChildren(P("pause")),m(t,"Приостановить смену лет"),ct(Wt(oe[ae]===C?0:oe[ae]+1))},es((t,o=!1)=>{X.view=t,X.selected=0,o&&!Ko("walk")&&Ut(X.view),xo()},t=>{X.split=t,xo()}),Xt=Ji(ge,{current:()=>ue&&Ae?{renderer:ue,display:X,streets:Ze}:void 0,move:xo,travel:As,exit:ks,pick:Ts}),ge.addEventListener("webglcontextlost",t=>{t.preventDefault(),_e.hidden||at("Графическая память недоступна. После восстановления нажмите «Повторить».")}),ge.addEventListener("webglcontextrestored",()=>{!_e.hidden&&!Ae&&at("Графика восстановлена. Сейчас можно открыть карту снова.")}),window.addEventListener("resize",et),document.addEventListener("visibilitychange",()=>{l&&(document.hidden?je():et())})}function Ss(){let e=r("download");e.download="yaroslavl-centre.json.gz",e.href=K("centre.json.gz"),O(r("bibliography"),Object.keys(h.sources));for(let t of document.querySelectorAll("dialog")){let o=t.querySelector(".close");o&&(o.onclick=()=>t.close()),t.addEventListener("click",n=>{if(n.target!==t)return;let i=t.getBoundingClientRect();(n.clientX<i.left||n.clientX>i.right||n.clientY<i.top||n.clientY>i.bottom)&&t.close()})}}var Zo=0,si=Promise.resolve();async function ri(e){let t=++Zo;l?.stop(),Dt();let o=document.querySelectorAll("dialog[open]");if(o.length&&(si=Promise.all(Array.from(o,g=>new Promise(R=>{g.addEventListener("close",()=>R(),{once:!0}),g.close()})))),await si,t!==Zo)return;let n=new URLSearchParams(e);ws();let[i,s]=(n.get("compare")??"1010,2026").split(",").map(Number);Ct(i,s,n.get("active")==="a"?"a":"b");let a=n.get("garden"),f=Number(n.get("year"));if(!n.has("year")&&Object.hasOwn(h.december,n.get("winter"))&&(f=2026),a&&Object.hasOwn(h.landscape,a)){let[g,R]=h.landscape[a];(!x.includes(f)||f<g||f>=R)&&(f=x.find(M=>g<=M&&M<R)),n.set("camera",h.gardenFocus[a].camera.join(","))}x.includes(f)&&Ct(ae==="a"?f:x[oe.a],ae==="b"?f:x[oe.b],ae);let p=Qo(n);if(e==="roadmap"){At("city-help");let g=r("roadmap");return g.open=!0,g.querySelector("summary").focus(),g.scrollIntoView(),p}if(!await p||t!==Zo)return;let u=n.get("object")??e,d=Object.hasOwn(h.sites,u)?h.sites[u].row:Number(u);Object.hasOwn(h.essays,u)?await hn(u):Number.isInteger(d)&&d>0&&d<=h.city.count&&await zt(d,x.includes(f)?j(f):oe[ae],!x.includes(f))}function Is(){Ni(),Xi(),Li(Rs),Fs(),Ss(),window.addEventListener("hashchange",e=>{ri(new URL(e.newURL).hash.slice(1))}),ri(location.hash.slice(1))}Is()})();})();
