"use strict";(()=>{var xn=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function ie(l,v){let a=Math.imul(l+141,374761393)^Math.imul(v+735,668265263);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296}var Ye=(l,v,a)=>l+(v-l)*a,wn=l=>l-Math.floor(l),Ts=l=>Math.max(0,Math.min(1,l));function fe(l){let v=Ts(l);return v*v*(3-2*v)}function $t(l,v,a,c=a){let b=l*a,y=v*c,A=Math.floor(b),k=Math.floor(y),x=A&a-1,_=k&c-1,T=A+1&a-1,m=k+1&c-1,h=fe(b-A),w=fe(y-k);return Ye(Ye(ie(x,_),ie(T,_),h),Ye(ie(x,m),ie(T,m),h),w)-.5}var Rs=Math.PI*2;function Fs(l,v,a){let c=$t(v,a,4),b=$t(v,a,32),y=$t(v,a,128),A=$t(v,a,256),k=Math.max(0,-y-.17)*3,x=.13*y+.12*A-.15*k,_=1+x+.1*b,T=7e-4*y+6e-4*A,m;if(l==="brick"||l==="paving"){let h=l==="paving",w=h?18:16,D=h?12:8,F=a*w+(h?.11:.026)*b,P=Math.floor(F),z=(P+w)%w,U=v*D+z%2*.5+(h?.47:.09)*ie(z,0)+(h?.12:.025)*b,$=ie((Math.floor(U)+D)%D,z),V=Math.abs(wn(U)-.5),Q=Math.abs(wn(F)-.5),Z=Math.min((.5-V)*(h?1.5:3.1),.5-Q)-.054*k,tt=fe((Z-.014)/(h?.15:.083)),st=(.5-V*V-Q*Q)*tt;T+=(h?.011:.0045)*tt+(h?.014:.002)*st+.0017*b,_*=Ye(h?.61:1.26,.98+.32*($-.5)+.1*c,tt),m=Ye(.94,h?.59:.77,tt)+.13*y}else if(l==="timber"){let h=Math.floor(a*8),w=wn(a*8),D=wn(v+ie(h,8))-.5,F=w-.26-.48*ie(h,2),P=Math.exp(-D*D*790-F*F*29),z=$t(v,a,4,16)+P*F*2.7,U=a+.012*z,$=$t(v,U,8,128),V=Math.sin(Rs*(U*64+.46*$t(v,U,4,32))),Q=fe(($t(v,U,8,256)-.25)*6),Z=fe(Math.min(w,1-w)*12);T+=.004*Z+.009*Math.sin(Math.PI*w)+.0016*$-.001*Q-.002*P,_=(.97+.25*(ie(h,3)-.5)+.24*$+.054*V-.26*Q-.19*P+.4*x)*(.56+.44*Z),m=.73+.1*$+.16*Q}else if(l==="plaster"){let h=$t(v,a,8)+.53*b+.2*y,w=fe((-h-.31)*7);T+=.0013*b+.002*c-.0013*w,_=1+.63*x+.08*h+.065*c-.105*w,m=.82+.08*b+.09*w}else if(l==="stone"){let h=$t(v+.043*b,a+.04*c,8,16),w=fe((.048-Math.abs(h+.12))*20);T+=.0023*b+.002*h-.0013*k,_+=.21*h+.12*c-.08*w-.09*k,m=.72+.21*b+.14*k}else{let h=$t(v,a,64),w=fe((h+.27*y-.17)*5);T+=.006*b+.002*h+.005*w,_+=.25*b+.25*c+.21*h+.14*w-.11*k,m=.91-.24*w+.07*b}return[_,T,m]}async function ri(l,v){let a=performance.now(),c=l*l,b=new Uint8ClampedArray(c*xn.length*4),y=new Float32Array(c);for(let[A,[k,x,_]]of xn.entries()){let T=A*c;for(let m=0;m<c;m++){(m&2047)===0&&(v?.throwIfAborted(),performance.now()-a>6&&(await(globalThis.scheduler?.yield?.()??new Promise(F=>setTimeout(F,0))),a=performance.now()));let[h,w,D]=Fs(k,(m%l+.5)/l,(Math.floor(m/l)+.5)/l);y[m]=w,b[4*(T+m)]=h*127.5,b[4*(T+m)+3]=D*255}for(let m=0;m<c;m++){let h=m%l,w=y[h+1===l?m+1-l:m+1]-y[h?m-1:m+l-1],D=y[(m+l)%c]-y[(m+c-l)%c];b[4*(T+m)+1]=128+w*l*63.5/x,b[4*(T+m)+2]=128+D*l*63.5/_}}return new Uint8Array(b.buffer)}function Ss(l,v,a){let c=v?128:256,b=l.createTexture(),y=l.TEXTURE_2D_ARRAY;l.activeTexture(l.TEXTURE7),l.bindTexture(y,b),l.texImage3D(y,0,l.RGBA8,c,c,xn.length,0,l.RGBA,l.UNSIGNED_BYTE,a),l.generateMipmap(y),l.texParameteri(y,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texParameteri(y,l.TEXTURE_MAG_FILTER,l.LINEAR);let A=l.getExtension("EXT_texture_filter_anisotropic");return A&&!v&&l.texParameterf(y,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,l.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),b}function Is(l){function v(a){return Object.entries(l).filter(([,b])=>b===a).map(([b])=>"rgb=="+Number.parseInt(b.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${v("plaster")}))return 2;
 if(k==0&&(${v("stone")}))return 3;
 return -1;
}`}var to=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${xn.map(([,l,v])=>"vec2("+l+","+v+")").join(",")});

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
`;function ai(l,v,a,c,b,y){let{objectVertex:A,objectFragment:k,landVertex:x,landFragment:_}=a,T=D=>D.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),m=T(A).replace("// HISTORICAL_CLASSIFIER",Is(c)),h={};for(let[D,F,P]of[["objects",m,k],["land",x,_]])h[D]=new v(l,F,T(P));let w=Ss(l,b,y);return{...h,bind(D,F){l.uniform1i(D.at("moving"),Number(F)),l.activeTexture(l.TEXTURE7),l.bindTexture(l.TEXTURE_2D_ARRAY,w),l.uniform1i(D.at("finishes"),7),l.uniform1f(D.at("detailRange"),b?45:100)},dispose(){l.deleteTexture(w);for(let D of Object.values(h))l.deleteProgram(D.program)}}}var eo={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},_s=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],Ds=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function Cs(l,v,a){let c=[],b=[],y={routes:c,posts:b};if(l>=1930)return y;function A(k,x,_,T,m=0){c.push({key:k,material:eo[x],width:_,points:T,taper:m})}for(let k of v)if(Ds.has(k))for(let[x,_,T]of a.gardens[k].ways)k==="green-ilyinsky"&&T!==a.gardens[k].ways[0][2]||A(k,k==="green-ruins"?"works":x,_,T);return l>=1900&&(A("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),l>=1902&&A("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),l>=1905&&l<1918&&A("volga","promenade",6.8,[[374.7,480],[354,531]],3),l>=1902&&v.includes("green-lyceum")&&(A("portico","sand",4.6,[[718,-319],[728,-318],[733,-314],[740,-307]],3),A("frontage","sand",4.2,[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]],2),A("entrance","sand",2.9,[[739.9,-306.32],[745.4,-309.8]]),A("margin","verge",3.1,[[734.5,-323.01],[742.48,-310.31]],1.3),A("margin","verge",3.1,[[744.6,-306.92],[750.98,-296.77]],1.3),b.push([738.12,-317.25,"lantern"])),l>=1909&&l<1918&&(b.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),l>=1910&&b.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),y}var qt=64,kt=2,Pt=qt*kt+2,Fe=Pt*Pt*4,ci=(l,v)=>l+16+(v+16)*32,Ps=l=>Math.min(1,Math.max(0,l)),no=(l,v)=>4*(1+l+Pt*(1+v));function Ns(l,v){let a=new Uint8Array(1024),c=1;function b(_,T){let m=Math.floor(_/qt),h=Math.floor(T/qt);if(Math.abs(m+.5)>=16||Math.abs(h+.5)>=16)throw new RangeError("street atlas bounds");let w=ci(m,h);a[w]||(a[w]=c++)}let y=[];for(let _ of l){let{points:T,width:m}=_,h=0;for(let w=1;w<T.length;w++){let[D,F]=T[w-1],[P,z]=T[w],U=P-D,$=z-F,V=Math.hypot(U,$);if(!V)continue;y.push({route:_,x:D,y:F,dx:U/V,dy:$/V,start:h,length:V});let Q=m/2+2,Z=Math.ceil(V/8);for(let tt=0;tt<=Z;tt++){let st=D+U*tt/Z,lt=F+$*tt/Z;for(let ft of[-Q-4,Q+4])for(let Y of[-Q-4,Q+4])b(st+ft,lt+Y)}h+=V}_.length=h}for(let{x:_,y:T}of v)for(let m of[-18,18])for(let h of[-18,18])b(_+m,T+h);if(c>255)throw new RangeError("street atlas capacity");let A=new Uint8Array(c*Fe),k=[];for(let _=0;_<1024;_++){let T=a[_];if(!T)continue;let m=_%32,h=Math.floor(_/32);A[4*(m+h*Pt)]=T,k.push({x:(m-16)*qt,y:(h-16)*qt,offset:T*Fe,blocks:new Uint8Array(Pt*Pt)})}function x(_,T){let m=Math.floor(_/qt),h=Math.floor(T/qt);if(m<-16||m>=16||h<-16||h>=16)return 0;let w=a[ci(m,h)];return w?w*Fe+no(Math.floor(kt*(_-m*qt)),Math.floor(kt*(T-h*qt))):0}return{data:A,pages:k,segments:y,locate:x,count:c}}function Ls({data:l,pages:v,segments:a}){for(let{x:c,y:b,dx:y,dy:A,length:k,start:x,route:_}of a){let{width:T,taper:m,material:h}=_,w=T*.5+1;for(let D of v){let F=c-D.x,P=b-D.y,z=Math.max(-1,Math.floor((F+Math.min(0,y*k)-w)*kt)),U=Math.max(-1,Math.floor((P+Math.min(0,A*k)-w)*kt)),$=Math.min(Pt-2,Math.ceil((F+Math.max(0,y*k)+w)*kt)),V=Math.min(Pt-2,Math.ceil((P+Math.max(0,A*k)+w)*kt));if(!($<z||V<U))for(let Q=U;Q<=V;Q++)for(let Z=z;Z<=$;Z++){let tt=(Z+.5)/kt-F,st=(Q+.5)/kt-P,lt=Math.min(k,Math.max(0,tt*y+st*A)),ft=Math.hypot(tt-lt*y,st-lt*A);if(ft>=w)continue;let Y=m?Ps(Math.min(x+lt,_.length-x-lt)/m):1,X=D.offset+no(Z,Q);Y*(w-ft)<=l[X]*l[X+1]/7650||(l[X]=Math.round((w-ft)*30),l[X+1]=Math.round(Y*255),l[X+2]=Math.max(0,Math.round((h===eo.promenade?4+A*tt-y*st:ft)*28)),l[X+3]=h)}}}}function Us({data:l,bottom:v}){let a=1/0,c=-1/0,b=1/0,y=-1/0,A=Math.max(1,v+.65);for(let x=0;x<l.length;x+=4)l[x+2]>A||(a=Math.min(a,l[x]),c=Math.max(c,l[x]),b=Math.min(b,l[x+1]),y=Math.max(y,l[x+1]));if(a>c)return[];if(Math.max(c-a,y-b)<55||Math.min(c-a,y-b)<3)return[[a,b,c,y]];let k=[];for(let x=0;x<l.length;x+=12)Math.min(l[x+2],l[x+6],l[x+10])>A||k.push([Math.min(l[x],l[x+4],l[x+8]),Math.min(l[x+1],l[x+5],l[x+9]),Math.max(l[x],l[x+4],l[x+8]),Math.max(l[x+1],l[x+5],l[x+9])]);return k}function Os(l,v,a,c,b,y,A,k,x){for(let[_,T,m,h]of k){let w=(_+m)*.5*y,D=(T+h)*.5*A,F=v-l.x+c*w-b*D,P=a-l.y+b*w+c*D,z=(m-_)*.5*y+.21,U=(h-T)*.5*A+.21,$=Math.abs(c)*z+Math.abs(b)*U,V=Math.abs(b)*z+Math.abs(c)*U,Q=Math.max(-1,Math.floor((F-$)*kt)),Z=Math.min(Pt-2,Math.ceil((F+$)*kt)),tt=Math.max(-1,Math.floor((P-V)*kt)),st=Math.min(Pt-2,Math.ceil((P+V)*kt));if(!(Z<Q||st<tt))for(let lt=tt;lt<=st;lt++)for(let ft=Q;ft<=Z;ft++){let Y=(ft+.5)/kt-F,X=(lt+.5)/kt-P;if(Math.abs(Y*c+X*b)>z||Math.abs(X*c-Y*b)>U)continue;let pt=no(ft,lt)/4;l.blocks[pt]=Math.max(l.blocks[pt],x)}}}function zs({meta:l,forms:v},a,c,b,y,A){let k=a.positions,x=new Map;if(y.pages.length){for(let _=1;_<=l.count;_++){let T=_*16;if(c<k[T+11]||c>=k[T+15])continue;let m=k[T],h=k[T+1],w=b(_),D=w[0],F=v.get(D);if(!F||w[6]==="navigation"||D==="reed")continue;if(D==="park-light"&&m>=-300&&m<=-210&&h>=280&&h<=510){(c>=1909&&c<1918||c>=1924&&c<1930)&&A.push({x:m,y:h,z:k[T+2]+3.85*k[T+6],type:"existing",id:_});continue}let P=k[T+4],z=k[T+5],U=F.radius*Math.max(P,z)+1;if(!(m+U<-1024||m-U>1024||h+U<-1024||h-U>1024)){for(let $ of y.pages)if(!(m+U<$.x||h+U<$.y||m-U>$.x+qt||h-U>$.y+qt)){if(!x.has(D)){let V=["tree","garden","grove","avenue"].includes(w[6])||["garden-lime","orchard-apple","garden-spruce"].includes(D);x.set(D,V?[[-.24,-.24,.24,.24]]:Us(F))}Os($,m,h,Math.cos(k[T+3]),Math.sin(k[T+3]),P,z,x.get(D),F.top*k[T+6]>1.8?2:1)}}}for(let{offset:_,blocks:T}of y.pages)for(let m=0;m<T.length;m++)T[m]&&(y.data[_+4*m+1]=0)}}function js(l,v){let a=[];for(let b of l.pages)a[b.offset/Fe]=b.blocks;function c(b,y){let A=l.locate(b,y);return A&&a[Math.floor(A/Fe)][A%Fe/4]===2}for(let b=0;b<v.length;b++){let y=v[b],A=32+b;y.row=A;for(let k=-1;k<=128;k++){let x=(k+.5)*Math.PI/64,_=Math.cos(x),T=Math.sin(x),m=.25;for(;m<16&&!c(y.x+m*_,y.y+m*T);)m+=.25;l.data[4*(k+1+A*Pt)]=Math.round(m*255/16)}}}function li(l,v,a,c){let{routes:b,posts:y}=Cs(a,v.gardens,l.plan),A=y.map(([w,D,F])=>({x:w,y:D,z:v.surface.level(w,D)+(F==="arc"?5.15:3.45),type:F})),k=Ns(b,A);Ls(k),zs(l,v,a,c,k,A),js(k,A);let{data:x,count:_,locate:T}=k;function m(w,D){let F=T(w,D);if(!(!F||x[F]<=17||x[F+1]<=35)){if(x[F+3]!==eo.verge||y.some(([P,z])=>(P-w)**2+(z-D)**2<.32**2))return"sealed";if(x[F]>32&&x[F+1]>94)return"yard"}}let h=_s.filter(([w])=>b.some(D=>D.key===w));return{data:x,count:_,side:Pt,lights:A,habitat:m,locate:T,visits:h}}function Bs(l){let v=l*l,a=new Uint8ClampedArray(v*4),c=new Float32Array(v),b=7721,y=()=>(b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296),A=14,k=16,x=Array.from({length:A*k},()=>[.14+.72*y(),.14+.72*y(),y()]);for(let T=0;T<l;T++)for(let m=0;m<l;m++){let h=(m+.5)/l*A,w=(T+.5)/l*k,D=Math.floor(h),F=Math.floor(w),P=1/0,z=1/0,U=0;for(let ft=F-1;ft<=F+1;ft++)for(let Y=D-1;Y<=D+1;Y++){let[X,pt,Et]=x[(Y+A)%A+(ft+k)%k*A],dt=(h-Y-X)**2+(w-ft-pt)**2;dt<P?(z=P,P=dt,U=Et):dt<z&&(z=dt)}let $=Math.sqrt(P),V=Math.sqrt(z)-$,Q=.49+.19*U,Z=Math.min(1,Math.max(0,Math.min(V*.61-.012,Q-$)*5.15)),tt=Z*(2-Z),st=y()-.5,lt=T*l+m;c[lt]=.0017*st+(.012+.012*U)*tt*(1-.77*P),a[lt*4]=128*(.69+tt*(.205+.405*U-.113*P)+.18*st),a[lt*4+3]=255*(.96-tt*(.12+.21*U)+.054*st)}let _=127*l/(2*2.56);for(let T=0;T<l;T++)for(let m=0;m<l;m++){let h=T*l+m;a[h*4+1]=128+(c[T*l+(m+1)%l]-c[T*l+(m+l-1)%l])*_,a[h*4+2]=128+(c[(T+1)%l*l+m]-c[(T+l-1)%l*l+m])*_}return new Uint8Array(a.buffer)}function fi(l,v){let a=l.createTexture(),c=v?128:256;l.bindTexture(l.TEXTURE_2D,a),l.texImage2D(l.TEXTURE_2D,0,l.RGBA8,c,c,0,l.RGBA,l.UNSIGNED_BYTE,Bs(c)),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR);let b=l.getExtension("EXT_texture_filter_anisotropic");return b&&l.texParameterf(l.TEXTURE_2D,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v?2:4,l.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),l.generateMipmap(l.TEXTURE_2D),a}var di=`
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
`;var We=6,ui=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,Mn=ui+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${We}];
uniform vec2 lampGainId[${We}];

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
`;function $s(l){let v=[],a=0,c=(k,x,_)=>[Math.cos(k)*x,Math.sin(k)*x,_];function b(k,x,_,T){let m=x[0]-k[0],h=x[1]-k[1],w=x[2]-k[2],D=_[0]-k[0],F=_[1]-k[1],P=_[2]-k[2],z=h*P-w*F,U=w*D-m*P,$=m*F-h*D,V=Math.max(1e-8,Math.hypot(z,U,$));for(let Q of[k,x,_])v.push(...Q,z/V,U/V,$/V,T)}function y(k,x,_,T=0,m=10){for(let h=0;h<m;h++){let w=Math.PI*2*h/m+.33,D=Math.PI*2*(h+1)/m+.33,F=c(w,k,a),P=c(D,k,a),z=c(D,x,_),U=c(w,x,_);b(F,P,z,T),b(F,z,U,T)}a=_}a=-.24;let A=l?5.15:3.45;if(y(.178,.178,.12,1),y(.178,.122,.175),y(.122,.103,.55),y(.103,.117,.59,1),y(.117,.075,.66),y(.075,.049,A-.57),y(.052,.081,A-.52,1),y(.081,.071,A-.45),y(.071,.149,A-.27),l)y(.148,.173,A-.195,1),y(.173,.238,A-.073,2),y(.238,.21,A+.13,2),y(.21,.139,A+.216,2),y(.139,.337,A+.24),y(.337,.099,A+.37);else{y(.14,.221,A-.228,1,4),y(.221,.214,A-.2,0,4);let k=a;y(.207,.297,A+.218,2,4);for(let x=0;x<4;x++){let _=Math.PI*.5*x+.33,T=c(_-.075,.224,k),m=c(_+.075,.224,k),h=c(_+.058,.312,a),w=c(_-.058,.312,a);b(T,m,h,0),b(T,h,w,0)}y(.31,.323,A+.25,1,4),y(.323,.35,A+.272,0,4),y(.35,.073,A+.438,0,4)}return y(.082,.068,a+.068,1),y(.068,0,a+.103),new Float32Array(v)}var pi=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,qs=pi+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,Xs=`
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
`,Gs=`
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
`,Hs=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function mi(l,v,a,{header:c,lens:b,skyVertex:y,shadowLight:A,depthFragment:k}){let x=new v(l,c+b+pi+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",k),_=new v(l,c+b+qs,c+b+A+Xs),T=new v(l,c+b+Gs,c+Hs),m=new v(l,y,c+ui+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),h=fi(l,a),w=new Map;function D(F){if(!w.has(F)){let P=$s(F==="arc"),z=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,z),l.bufferData(l.ARRAY_BUFFER,P,l.STATIC_DRAW),w.set(F,{buffer:z,vertices:P.length/7})}return w.get(F)}return{compact:a,mesh:D,paving:h,depth:x,posts:_,glow:T,sky:m,dispose(){l.deleteTexture(h);for(let{buffer:F}of w.values())l.deleteBuffer(F);for(let F of[x,_,T,m])l.deleteProgram(F.program)}}}function hi(l,v,a){let c=l.createVertexArray(),b=l.createBuffer();if(l.bindVertexArray(c),v){l.bindBuffer(l.ARRAY_BUFFER,v.buffer);for(let y=0;y<3;y++)l.enableVertexAttribArray(y),l.vertexAttribPointer(y,y===2?1:3,l.FLOAT,!1,28,y*12)}return l.bindBuffer(l.ARRAY_BUFFER,b),l.bufferData(l.ARRAY_BUFFER,new Float32Array(a),l.STATIC_DRAW),l.enableVertexAttribArray(3),l.vertexAttribPointer(3,4,l.FLOAT,!1,16,0),l.vertexAttribDivisor(3,1),l.bindVertexArray(null),{draw(){l.bindVertexArray(c),l.drawArraysInstanced(l.TRIANGLES,0,v?.vertices??6,a.length/4),l.bindVertexArray(null)},dispose(){l.deleteVertexArray(c),l.deleteBuffer(b)}}}var An=class{constructor(v,a,c,b,y,A){this.gl=v,this.programs=a;let{data:k,count:x,side:_,lights:T,habitat:m,visits:h}=li(c,b,y,A);this.visits=h,this.habitat=m,this.lights=T,this.barriers=T.filter(D=>!D.id).map(({x:D,y:F})=>[D,F,D,F,.15]),this.field=v.createTexture();let w=v.TEXTURE_2D_ARRAY;v.bindTexture(w,this.field),v.texImage3D(w,0,v.RGBA8,_,_,x,0,v.RGBA,v.UNSIGNED_BYTE,k),v.texParameteri(w,v.TEXTURE_MIN_FILTER,v.LINEAR),v.texParameteri(w,v.TEXTURE_MAG_FILTER,v.LINEAR),v.texParameteri(w,v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE),v.texParameteri(w,v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE),this.groups=new Map;for(let D of["lantern","arc"]){let F=T.filter(P=>P.type===D).flatMap(({x:P,y:z})=>[P,z,b.surface.level(P,z),0]);F.length&&this.groups.set(D,hi(v,a.mesh(D),F))}T.length&&(this.halo=hi(v,null,T.flatMap(({x:D,y:F,z:P,type:z})=>[D,F,P,+(z==="lantern")])))}pools=new Float32Array(We*4);gains=new Float32Array(We*2);prepare(v,a){if(this.night=a,this.active=0,!a||!this.lights.length)return;let[c,b,y]=v.eye,A=this.programs.compact?70:120,k=this.lights.map(x=>({...x,d:Math.hypot(c-x.x,b-x.y,y-x.z)})).filter(x=>x.d<A).sort((x,_)=>x.d-_.d).slice(0,this.programs.compact?4:We);for(let x of k){let _=this.active++;this.pools.set([x.x,x.y,x.z,x.type==="lantern"?-x.row:x.row],_*4),this.gains.set([Math.min(1,(A-x.d)/(A*.32)),x.id??0],_*2)}}bind(v,a=!1){let c=this.gl;c.uniform1i(v.at("nocturne"),Number(this.night)),c.uniform1i(v.at("litCount"),this.active),this.active&&(c.uniform4fv(v.at("pools[0]"),this.pools),c.uniform2fv(v.at("lampGainId[0]"),this.gains)),c.activeTexture(c.TEXTURE8),c.bindTexture(c.TEXTURE_2D_ARRAY,this.field),c.uniform1i(v.at("blocks"),8),a&&v.sampler("roundStone",9,this.programs.paving)}draw(v,a,c=!1){if(!this.lights.length)return;let b=this.gl,y=c?this.programs.depth:this.programs.posts;y.use(v,a.centre,a.span),c||(b.uniform1i(y.at("nocturne"),Number(this.night)),y.sampler("shade",3,a.shadows.depth));for(let[A,k]of this.groups)c||b.uniform1i(y.at("electric"),+(A==="arc")),k.draw()}glow(v,a){if(!this.night||!this.halo)return;let c=this.gl;this.programs.glow.use(v,a.centre,a.span),c.depthMask(!1),c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE),this.halo.draw(),c.blendFunc(c.ONE,c.ZERO),c.disable(c.BLEND),c.depthMask(!0)}dispose(){this.gl.deleteTexture(this.field),this.halo?.dispose();for(let v of this.groups.values())v.dispose()}};function vi(l,v,a){let c=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(l),b=setTimeout(v,c?24e4:3e4),y;return c&&(y=setTimeout(v,6e4)),{received(A){!c||A<=0||(clearTimeout(y),y=setTimeout(v,3e4),a?.(A))},close(){clearTimeout(y),clearTimeout(b)}}}var yi=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function gi(l){return yi.has(l)}function wi(l,v,a){for(let c=1;c*16<l.length;c++){let b=c*16;if(l[b+11]>2026||l[b+15]<=2026)continue;let y=l[b],A=l[b+1];if(y<-300||y>400||A<-150||A>350)continue;let k=v(c)[0];if(!(k!=="auto"&&!yi.has(k)))for(let[x,_,T,m,h,w]of a){let D=y-x,F=A-_;if(Math.abs(D*T+F*m)<=h&&Math.abs(F*T-D*m)<=w){l[b+11]=l[b+15];break}}}}function se(l){if(!l)throw new Error("Invalid December 2026 geometry")}function xi(l){let v=new DataView(l).getUint32(0,!0),a=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(l,4,v)));se(a.format==="YDW1"&&a.year===2026);for(let[A,k]of[[a.clearings,6],[a.barriers,5],[a.pools,5]])se(A.length>0&&A.every(x=>x.length===k&&x.every(Number.isFinite)));se(a.roads.length>0&&a.roads.every(A=>A.length===4&&A.every(Number.isFinite)));let c=4+Math.ceil(v/4)*4;function b(A){se(Number.isSafeInteger(A)&&A>=0&&c+A<=l.byteLength);let k=new Uint8Array(l,c,A);return c+=A,k}let y=a.models.map(([A,k,x,_,T])=>{se(k>0&&x>0&&x%3===0&&T>0&&[k,x,_,T].every(Number.isInteger));let m=b(k*16),h=b(x*4),w=b(_*20),D=b(T*24),F=new Uint32Array(l,h.byteOffset,x);return se(F.every(P=>P<k)),{name:A,vertices:m,indices:h,lights:w,poses:D,count:T}});return se(c===l.byteLength),{...a,models:y}}function Ai(l,v,a){let{vertices:c,indices:b}=l.models.find(m=>m.name==="linden"),y=new Float32Array(c.buffer,c.byteOffset,c.length/4),A=new Uint32Array(b.buffer,b.byteOffset,b.length/4),k=new Float32Array(A.length*4),x=new Uint8Array(k.buffer),_=0;for(let m=2;m<y.length;m+=4)_=Math.max(_,y[m]);let T=0;for(let m=0;m<A.length;m+=3){let h=4*A[m],w=4*A[m+1],D=4*A[m+2];if(a){let F=y[w]-y[h],P=y[w+1]-y[h+1],z=y[w+2]-y[h+2],U=y[D]-y[h],$=y[D+1]-y[h+1],V=y[D+2]-y[h+2];if(Math.hypot(P*V-z*$,z*U-F*V,F*$-P*U)<.095)continue}for(let F of[h,w,D]){for(let P=0;P<3;P++)k[T+P]=y[F+P]*v/_;x.set([89,68,61,10],4*(T+3)),T+=4}}return k.subarray(0,T)}var Ke=[-320,-192,768,576],Je=[-2560,-1728,4608,4608];function bi(l,v,a,c){let b=c?Ke:Je,y=c?2:1/3,A=document.createElement("canvas");A.width=b[2]*y,A.height=b[3]*y;let k=A.getContext("2d");k.fillStyle="#000",k.fillRect(0,0,A.width,A.height),k.setTransform(y,0,0,y,-b[0]*y,-b[1]*y),k.globalCompositeOperation="lighter";for(let[_,T,m,h,w]of v){let D=k.createRadialGradient(_,T,0,_,T,m),F=(h&16777215).toString(16).padStart(6,"0");for(let[P,z]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])D.addColorStop(P,"#"+F+Math.round(w*z*255).toString(16).padStart(2,"0"));k.fillStyle=D,k.fillRect(_-m,T-m,2*m,2*m)}if(c){k.globalCompositeOperation="destination-out";let _={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,linden:.64,digits:1.42};for(let{name:T,poses:m}of c){let h=_[T];if(!h)continue;let w=new Float32Array(m.buffer,m.byteOffset,m.byteLength/4);for(let D=0;D<w.length;D+=6){let F=w[D+5]*h;k.save(),k.translate(w[D],w[D+1]),k.rotate(T==="digits"?Math.atan2(w[D+4],w[D+3])+Math.PI/2:-.43),T==="digits"?k.scale(3.9,.83):h<1.3&&(k.scale(1.7,.89),k.translate(F*.56,0));let P=F*1.52,z=k.createRadialGradient(0,0,0,0,0,P);z.addColorStop(0,"rgba(0,0,0,.68)"),z.addColorStop(.43,"rgba(0,0,0,.40)"),z.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=z,k.fillRect(-P,-P,P*2,P*2),k.restore()}}}let x=a(l,A);return A.width=A.height=1,x}var En=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${Ke[0]}.,${Ke[1]}.))/vec2(${Ke[2]}.,${Ke[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${Je[0]}.,${Je[1]}.))/vec2(${Je[2]}.,${Je[3]}.);
  return texture(streets,clamp(uv,vec2(.004),vec2(.996))).rgb;
}
vec3 spill(vec2 p){
  return min(vec3(1.),localLight(p).rgb+roadLight(p)*.83);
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
  return (base+light*vec3(.751,.648,.529)+patches*(.43+.75*light.r))*station.a;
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
  return rgb;
}
`,Vs=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,Ys=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,Ws=`
flat in vec4 pigment;
in vec3 local;
in vec3 world;
uniform bool rink;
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
    if(kind==3){
      float glint=pow(max(0.,dot(reflect(-v,n),vec3(.37,-.43,.822))),12.);
      rgb+=vec3(.83,.71,.45)*glint+.06*pow(1.-abs(dot(n,v)),3.);
    }
  }
  color=vec4(mist(rgb,world),1.);
}
`,Ks=`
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
`,Js=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,oo=16711680,kn=class{buffers=[];arrays=[];batches=[];constructor(v,a,{Pipeline:c,header:b,lens:y,air:A,paint:k}){this.gl=v;let x=b+y+Vs;try{this.map=bi(v,a.pools,k,a.models);let _=new ArrayBuffer(a.roads.length*20),T=new Uint8Array(_),m=new Float32Array(_),h=a.roads.map(([w,D,F,P],z)=>{m.set([w,D,F+4.4,-8*P],z*5);let U=z%9===1;return T.set(U?[184,216,255,190]:[255,192,116,206],z*20+16),[w,D,18+P*13,U?12641023:16763796,.41*P]});this.roads=bi(v,h,k),this.roadPoints=this.array(T,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=a.roads.length,v.bindVertexArray(null),this.solid=new c(v,x+Ys,b+y+A+En+Ws),this.stars=new c(v,x+Ks,b+Js);for(let w of a.models){let{name:D,count:F,vertices:P,indices:z,lights:U,poses:$}=w,V=this.buffer($),Q=this.array(P,V,!1);this.buffer(z,v.ELEMENT_ARRAY_BUFFER);let Z=U.length?this.array(U,V,!0):null,tt=new Float32Array(P.buffer,P.byteOffset,P.length/4),st=0;for(let lt=0;lt<tt.length;lt+=4)st=Math.max(st,Math.hypot(tt[lt],tt[lt+1],tt[lt+2]));this.batches.push({name:D,count:F,radius:st,instances:V,poses:new Float32Array($.buffer,$.byteOffset,$.length/4),visible:new Float32Array(F*6),mesh:Q,points:Z,faces:z.length/4,bulbs:U.length/20}),v.bindVertexArray(null)}}catch(_){throw this.dispose(),_}}buffer(v,a=this.gl.ARRAY_BUFFER){let c=this.gl,b=c.createBuffer();return se(b),this.buffers.push(b),c.bindBuffer(a,b),c.bufferData(a,v,c.STATIC_DRAW),b}array(v,a,c){let b=this.gl,y=b.createVertexArray();se(y),this.arrays.push(y),b.bindVertexArray(y),this.buffer(v);let A=(k,x,_,T,m)=>{b.enableVertexAttribArray(k),b.vertexAttribPointer(k,x,_,!1,T,m)};return A(0,3,b.FLOAT,c?20:16,0),A(1,4,b.UNSIGNED_BYTE,c?20:16,c?16:12),c&&A(4,1,b.FLOAT,20,12),b.bindBuffer(b.ARRAY_BUFFER,a),A(2,3,b.FLOAT,24,0),A(3,3,b.FLOAT,24,12),b.vertexAttribDivisor(2,1),b.vertexAttribDivisor(3,1),y}cull(v,a,c){let b=this.gl,y=b.drawingBufferHeight/(2*v.vertical);for(let A of this.batches){let{poses:k,visible:x,radius:_}=A,T=0;for(let m=0;m<k.length;m+=6){let h=(_+1)*k[m+5],w=a(v,k[m],k[m+1],k[m+2],h);!Number.isFinite(w)||h*y/w<(c?2.2:.67)||(x.set(k.subarray(m,m+6),T),T+=6)}A.count=T/6,T&&(b.bindBuffer(b.ARRAY_BUFFER,A.instances),b.bufferSubData(b.ARRAY_BUFFER,0,x,0,T))}}draw(v,a,c,b){let{gl:y,solid:A,stars:k}=this;a||this.cull(v,c,b),A.use(v,[0,0,0],1),A.sampler("lamps",5,this.map),A.sampler("streets",6,this.roads),y.uniform1i(A.at("december"),1),y.uniform1i(A.at("picking"),Number(a));for(let x of this.batches)x.count&&(y.uniform1i(A.at("rink"),+(x.name==="ice")),y.uniform1i(A.at("feature"),oo),y.bindVertexArray(x.mesh),y.drawElementsInstanced(y.TRIANGLES,x.faces,y.UNSIGNED_INT,0,x.count));if(!a){k.use(v,[0,0,0],1),y.uniform1f(k.at("height"),y.drawingBufferHeight),y.depthMask(!1),y.enable(y.BLEND),y.blendFunc(y.ONE,y.ONE);for(let x of this.batches)x.count&&x.points&&(y.bindVertexArray(x.points),y.drawArraysInstanced(y.POINTS,0,x.bulbs,x.count));v.eye[2]>52&&(y.bindVertexArray(this.roadPoints),y.drawArraysInstanced(y.POINTS,0,this.roadCount,1)),y.disable(y.BLEND),y.depthMask(!0)}y.bindVertexArray(null)}dispose(){let v=this.gl;for(let a of this.arrays)v.deleteVertexArray(a);for(let a of this.buffers)v.deleteBuffer(a);this.map&&v.deleteTexture(this.map),this.roads&&v.deleteTexture(this.roads),this.solid&&v.deleteProgram(this.solid.program),this.stars&&v.deleteProgram(this.stars.program)}};var Rn=[628,-492,316,440],de=2,Mi=l=>Math.max(0,Math.min(1,l));function io([l,v,a,c]){let b=document.createElement("canvas");b.width=a*de,b.height=c*de;let y=b.getContext("2d",{willReadFrequently:!0});return y.setTransform(de,0,0,de,-l*de,-v*de),y.lineJoin=y.lineCap="round",y}function ki(l,v,a){let c=io(a);return c.drawImage(l,...v.origin,...v.grid.map(b=>(b-1)*v.cell)),c.getImageData(0,0,c.canvas.width,c.canvas.height).data}function Ei(l,v,a,c,b,y,A){let[k,x,_,T]=y,m=io(y),h=io(y),{plan:w,forms:D,meta:F}=l,P=v.positions;function z(Y){m.beginPath();for(let[X,pt]of Y)m.lineTo(X,pt)}let U={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let Y of v.gardens)for(let[X,pt]of w.gardens[Y].plots)z(pt),m.fillStyle=U[X]?`rgb(${U[X]},0,0)`:"blue",m.fill();for(let Y of v.gardens)for(let[,X,pt]of w.gardens[Y].ways)z(pt),m.globalCompositeOperation="destination-over",m.strokeStyle="lime",m.lineWidth=X+2.6,m.stroke(),m.globalCompositeOperation="source-over",m.strokeStyle="blue",m.lineWidth=X+.5,m.stroke();let $=new Map;for(let Y=1;Y<=F.count;Y++){let X=Y*16;if(a<P[X+11]||a>=P[X+15])continue;let pt=P[X],Et=P[X+1],dt=c(Y),Ft=dt[0],it=D.get(Ft);if(!it||dt[6]==="navigation"||Ft==="reed")continue;let Dt=it.radius*Math.max(P[X+4],P[X+5])+6;if(pt+Dt<k||pt-Dt>k+_||Et+Dt<x||Et-Dt>x+T)continue;if(["tree","garden","grove","avenue"].includes(dt[6])||["garden-lime","orchard-apple","garden-spruce"].includes(Ft)){let yt=Math.max(.35,P[X+4]*.24);h.fillStyle="rgba(0,255,0,.62)",h.beginPath(),h.arc(pt,Et,3+yt,0,7),h.fill(),m.fillStyle="blue",m.beginPath(),m.arc(pt,Et,yt,0,7),m.fill();continue}if(!$.has(Ft)){let yt=1/0,wt=1/0,Tt=-1/0,ee=-1/0,Gt=it.data;for(let Ht=0;Ht<Gt.length;Ht+=4)yt=Math.min(yt,Gt[Ht]),wt=Math.min(wt,Gt[Ht+1]),Tt=Math.max(Tt,Gt[Ht]),ee=Math.max(ee,Gt[Ht+1]);$.set(Ft,[yt,wt,Tt-yt,ee-wt])}let[te,W,St,Xt]=$.get(Ft);if(St*P[X+4]>80||Xt*P[X+5]>80){m.save(),m.translate(pt,Et),m.rotate(P[X+3]),m.fillStyle=m.strokeStyle="blue",m.lineWidth=.6;let yt=it.data;for(let wt=0;wt<yt.length;wt+=12){m.beginPath();for(let Tt=wt;Tt<wt+12;Tt+=4)m.lineTo(yt[Tt]*P[X+4],yt[Tt+1]*P[X+5]);m.closePath(),m.fill(),m.stroke()}m.restore();continue}let Lt=(yt,wt,Tt)=>{yt.save(),yt.translate(pt,Et),yt.rotate(P[X+3]),yt.fillStyle=Tt,yt.fillRect(te*P[X+4]-wt,W*P[X+5]-wt,St*P[X+4]+2*wt,Xt*P[X+5]+2*wt),yt.restore()};m.globalCompositeOperation="destination-over",Lt(m,1.1,"lime"),m.globalCompositeOperation="source-over",Lt(m,.28,"blue");let he={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[Ft];he&&Lt(h,5,`rgb(${he},0,0)`)}let V=m.canvas.width,Q=m.canvas.height,Z=m.getImageData(0,0,V,Q).data,tt=h.getImageData(0,0,V,Q).data,[st,lt]=v.covers.map(Y=>b.get(Y)),ft=Y=>st[Y]+(lt[Y]-st[Y])*v.blend;return(Y,X)=>{let pt=Math.floor((Y-k)*de),Et=Math.floor((X-x)*de);if(pt<0||pt>=V||Et<0||Et>=Q)return;let dt=4*(pt+Et*V);if(Z[dt+2])return;let Ft=A?.(Y,X);if(Ft==="sealed")return;let it=v.surface.level(Y,X);if(it<.28)return;let Dt=Mi(1-it/3),te=tt[dt+1]/255,W=tt[dt]/255,St=Ft==="yard"?U.yard:Z[dt],Xt=Z[dt+1]/255,Lt=ft(dt+1)-ft(dt);if(!St&&(Lt<4||ft(dt)>145))return;let he=.5+.24*Math.sin(.63*Y+.26*X+Math.sin(X))+.17*Math.sin(1.43*X-.76*Y)+.09*Math.cos(3*Y+X),wt=W?"waste":St===120?"lawn":St===40||St===80?"garden":St||Xt?"yard":Dt>.1?"bank":"meadow",[Tt,ee,Gt]=Qs[wt],Ht=Gt*(.18+.82*he)*(1-.55*te)*(1-.77*Xt)*(1-.94*W)*(St?1:Mi(Lt/14));return{type:wt,density:Ht,wet:Dt,wear:Xt,shade:te,disturbed:W,low:Tt,high:ee,patch:he}}}var Qs={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function Ti(l,v,a){let c=Math.imul(l,73856093)^Math.imul(v,19349663)^Math.imul(a,83492791);return c=Math.imul(c^c>>>16,2146121005),c=Math.imul(c^c>>>15,2221713035),((c^c>>>16)>>>0)/4294967296}function Zs({grid:l,origin:v,cell:a},c,b,y){let A=(b-v[0])/a,k=(y-v[1])/a,x=Math.floor(A)+l[0]*Math.floor(k),_=A%1,T=k%1,m=h=>Math.max(0,c[x+h]);return m(0)*(1-Math.max(_,T))+m(l[0]+1)*Math.min(_,T)+m(_>T?1:l[0])*Math.abs(_-T)}var tr=`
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
}`,er=`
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
}`;function nr(){let l=document.createElement("canvas");l.width=l.height=64;let v=l.getContext("2d");for(let a=0;a<11;a++){let c=4+a*5.5,b=Ti(a,1,7)*29;v.beginPath(),v.moveTo(20+a*2,64),v.quadraticCurveTo(c,30,c,b),v.quadraticCurveTo(c+3,30,26+a*2,64),v.fill()}return l}var Rt=8,Tn=class{tiles=new Map;constructor(v,a,c,b,y,A){this.gl=v,this.program=a,this.habitat=b,this.meta=y,this.surface=A,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=c(v,nr())}tile(v,a){let c=v+","+a;if(this.tiles.has(c))return this.tiles.get(c);let b=this.gl,y=[],A=0,k=this.mobile?8:18;for(let m=0;m<k;m++){for(let h=0;h<Rt*Rt;h++){let w=v*Rt+h%Rt,D=a*Rt+Math.floor(h/Rt),F=st=>Ti(w,D,m*7+st),P=w+F(1),z=D+F(2),U=this.habitat(P,z);if(!U||F(3)>=U.density)continue;let $=Zs(this.meta,this.surface.values,P,z);if($<.22)continue;let V=U.type==="meadow"||U.type==="bank"||U.type==="waste",Q=F(4),Z=U.type==="bank"&&Q<.55?7:V&&Q<.018?6:V&&Q<.16?5:Q>.86?4:Math.floor(F(5)*4),tt=U.low+(U.high-U.low)*(.54*U.patch+.46*F(6));y.push(P,z,$-.012,tt,F(0),Z,U.wet,U.disturbed)}m===(this.mobile?1:3)&&(A=y.length/8)}let x=b.createVertexArray(),_=b.createBuffer();b.bindVertexArray(x),b.bindBuffer(b.ARRAY_BUFFER,_),b.bufferData(b.ARRAY_BUFFER,new Float32Array(y),b.STATIC_DRAW);for(let m=0;m<2;m++)b.enableVertexAttribArray(m),b.vertexAttribPointer(m,4,b.FLOAT,!1,32,m*16),b.vertexAttribDivisor(m,1);let T={vao:x,buffer:_,middle:A,count:y.length/8,tx:v,ty:a};return this.tiles.set(c,T),T}draw(v,a){let c=this.gl,b=this.program,[y,A]=this.ranges;b.use(v,a.centre,a.span),a.street.bind(b),b.sampler("shade",3,a.shadows.depth),b.sampler("blades",5,this.card),c.uniform1f(b.at("time"),performance.now()*.001),c.uniform2fv(b.at("ranges"),this.ranges);let[k,x]=v.eye,_=(m,h)=>Math.hypot((m+.5)*Rt-k,(h+.5)*Rt-x);for(let[m,h]of this.tiles)_(h.tx,h.ty)>A+18&&this.drop(m,h);let T=!1;for(let m=Math.floor((k-A)/Rt);m<=Math.floor((k+A)/Rt);m++)for(let h=Math.floor((x-A)/Rt);h<=Math.floor((x+A)/Rt);h++){let w=_(m,h);if(w>A+6)continue;let D=(m+.5)*Rt-k,F=(h+.5)*Rt-x,P=Math.abs(D*v.right[0]+F*v.right[1]),z=D*v.forward[0]+F*v.forward[1];if(Math.abs(v.forward[2])<.5&&P>v.horizontal*(z+12)+7)continue;let U=this.tile(m,h);U.count&&(c.bindVertexArray(U.vao),w<y+6&&(c.uniform1i(b.at("card"),0),c.drawArraysInstanced(c.TRIANGLES,0,this.mobile?108:180,U.count),T=!0),w>y*.68-6&&U.middle&&(c.uniform1i(b.at("card"),1),c.drawArraysInstanced(c.TRIANGLES,0,6,U.middle)))}return c.bindVertexArray(null),T}drop(v,a){this.gl.deleteBuffer(a.buffer),this.gl.deleteVertexArray(a.vao),this.tiles.delete(v)}dispose(){for(let[v,a]of this.tiles)this.drop(v,a);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function Ri(l,v,a,c,b){return new l(v,a+c+b+tr,a+er)}(()=>{var l;function v(t){l=t}function a(t){let e=document.getElementById(t);if(!e)throw new Error(`Missing element ${t}`);return e}var c=t=>a(t),b=t=>a(t),y=t=>a(t),A=t=>a(t),k=document.documentElement,x=(t,e,n)=>Math.max(e,Math.min(t,n)),_=t=>t.toLocaleString("ru-RU",{maximumFractionDigits:1}),T=(t,e)=>t.setAttribute("aria-pressed",String(e)),m=(t,e)=>{t.setAttribute("aria-label",e),t.title=e},h=JSON.parse(a("edition").textContent??""),w=h.calendar,D=w.length-1;function F(t,e,n){let o=document.createElement(t);return e!==void 0&&(o.textContent=e),n&&(o.className=n),o}function P(t){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("aria-hidden","true");let n=document.createElementNS(e.namespaceURI,"use");return n.setAttribute("href",`#i-${t}`),e.append(n),e}function z(t,e,n){let o=F("a",e);o.href=n,o.target="_blank",o.rel="noopener noreferrer",t.append(o)}function U(t,e){t.replaceChildren();for(let n of new Set(e)){let[o,i]=h.sources[n];z(t,o,i)}}function $(t){let e=0;for(let n=1;n<w.length;n++)Math.abs(w[n]-t)<Math.abs(w[e]-t)&&(e=n);return e}function V(t,e){t.max=String(D),t.value=String(e),t.setAttribute("aria-valuetext",`${String(w[e])} год`),t.style.setProperty("--fill",`${100*e/D}%`)}function Q(t,e){return`data:${e};base64,${a(`asset-${t}`).textContent}`}function Z(t){if(!Object.hasOwn(h.assets,t))throw new Error("Unknown asset");return h.offline?Q(t,t.endsWith(".webp")?"image/webp":t.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${h.path+t}?v=${h.assets[t].slice(0,16)}`}var tt=t=>Z(`model-${t}.webp`);function st(t){let e=atob(t),n=new Uint8Array(e.length);for(let o=0;o<e.length;o++)n[o]=e.charCodeAt(o);return n.buffer}var lt=1024*1024;function ft(t){if(!t)throw new Error("Damaged or missing asset")}async function Y(t,e,n,o){let i=t.getReader(),s=[],r=0;try{for(;;){n.throwIfAborted();let{value:d,done:u}=await i.read();if(u)break;r+=d.byteLength,ft(r<=e),o?.(d.byteLength),s.push(d)}}finally{await i.cancel()}let f=new Uint8Array(r),p=0;for(let d of s)f.set(d,p),p+=d.byteLength;return f.buffer}async function X(t,e,n){e.throwIfAborted(),ft(Object.hasOwn(h.assets,t));let o=8*lt,i;if(h.offline){let f=a(`asset-${t}`).textContent;ft(f&&f.length<=o*4/3),i=st(f)}else{let f=await fetch(Z(t),{signal:e});ft(f.ok&&f.body),i=await Y(f.body,o,e,n)}let s=await crypto.subtle.digest("SHA-256",i);if(ft(Array.from(new Uint8Array(s),f=>f.toString(16).padStart(2,"0")).join("")===h.assets[t]),e.throwIfAborted(),t.endsWith(".webp"))return i;let r=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return Y(r,20*lt,e)}async function pt(t,e,n,o){n?.throwIfAborted();let i=new AbortController,s=()=>i.abort();n?.addEventListener("abort",s,{once:!0});let r=vi(e&&!h.offline?t:"",s,o);try{if(e)return await X(t,i.signal,r.received);let f;if(h.offline)f=new Blob([st(a(`asset-${t}`).textContent??"")]).stream();else{let p=await fetch(Z(t),{signal:i.signal});if(!p.ok||!p.body)throw new Error("Unavailable resource");f=p.body}return await new Response(f.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}finally{r.close(),n?.removeEventListener("abort",s)}}function Et(t,e){return pt(t,!0,e)}function dt(t,e,n){let o=t==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(t),i=!!(h.city&&o&&crypto.subtle);return pt(t,i,e,n)}async function Ft(t){let e=await dt(t);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))}var it,Dt;function te(){return Dt||(Dt=Ft("profiles.bin").then(t=>{if(t.objects.length!==h.count+1)throw new Error("Inconsistent index");for(let[e,n]of Object.entries(h.sites))if(t.objects[n.row]?.[0]!==e)throw new Error("Inconsistent object");for(let[e,n]of Object.entries(t.redirects))if(!t.objects[Number(e)]||!t.objects[n]||t.redirects[n])throw new Error("Inconsistent replacement");return it=t,t}).catch(t=>{throw Dt=void 0,t})),Dt}function W(t){let e=it.objects[t];if(!e)throw new Error("Unknown object");return e}function St(t){let e=W(t)[7];return e?it.groups[e]:[t]}function Xt(t,e){let n=W(t),o=it.gaps[t];return n[1]<=e&&e<n[2]&&!(o&&o[0]<=e&&e<o[1])}function Lt(t,e){if(!t)return;let n=w[e];return St(it.redirects[t]??t).find(o=>Xt(o,n))}function he(t,e){if(!h.city||h.count+t.length!==h.city.count)throw new Error("Unregistered city extension");if(it.objects.length!==h.city.count+1){if(it.objects.length!==h.count+1||Object.keys(e).some(n=>Object.hasOwn(it.houses,n)))throw new Error("Conflicting city extension");it={...it,objects:it.objects.concat(t),houses:{...it.houses,...e}}}}function yt(t){let e=new DataView(t);if(e.byteLength<32||e.getUint32(0,!0)!==827474265)throw new Error("Model header");let n=e.getUint32(4,!0),o=[8,12,16].map(p=>e.getFloat32(p,!0)),i=[20,24,28].map(p=>e.getFloat32(p,!0));if(![...o,...i].every(Number.isFinite)||Math.min(...i)<=0)throw new Error("Model dimensions");let s=(t.byteLength-32-8*n)/6;if(s<=0||s>12e5||s%3!==0||n<1||n>256)throw new Error("Model size");let r=[],f=32;for(let p=0;p<n;p++){let d=e.getUint32(f,!0);if(d===0||d%3!==0||f+8+d*6>t.byteLength)throw new Error("Material size");let u=e.getUint32(f+4,!0);r.push({rgbm:u,points:new Uint16Array(t,f+8,d*3)}),f+=8+d*6}if(f!==t.byteLength)throw new Error("Model length");return{count:s,origin:o,size:i,parts:r}}function wt(t,e){let{count:n,size:o,parts:i}=yt(t),s=Math.max(...o),r=new Float32Array(7*(n+6)),f=0;for(let{rgbm:p,points:d}of i)for(let u=0;u<d.length;u+=3){for(let g=0;g<3;g++)r[f++]=(d[u+g]/32767.5-1)*o[g]/s;for(let g=0;g<4;g++)r[f++]=(p>>>g*8&255)/255}for(let[p,d]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])r.set([p,d,-o[2]/s-.002,0,0,0,-1],f),f+=7;return{vertices:r,count:n,angle:e}}async function Tt(t){if(Object.hasOwn(it.houses,t)){let n=it.houses[t][9],o=await Ft(typeof n=="number"?`houses-${n}.bin`:n);if(!Object.hasOwn(o,t))throw new Error("Model missing from pack");return wt(st(o[t]),-25)}let e=await dt(`mesh-${t}.bin`);return wt(e,h.models[t].view)}function ee(t){return[Math.sin(t.yaw),Math.cos(t.yaw),Math.sin(t.pitch),Math.cos(t.pitch)]}function Gt(t,e,n,o){let[i,s,r,f]=ee(o),p=t.vertices,d=1/0,u=-1/0,g=-1/0,R=1/0;for(let E=0;E<t.count*7;E+=7){let S=p[E],N=p[E+1],L=p[E+2],O=s*S-i*N,C=(i*S+s*N)*r+L*f;d=Math.min(d,O),u=Math.max(u,O),g=Math.max(g,C),R=Math.min(R,C)}let M=Math.min(.81*e/Math.max(.3,u-d),.78*n/Math.max(.38,g-R))*o.zoom;return[2*M/e,2*M/n,-(d+u)*M/e,-(R+g)*M/n]}var Ht=`#version 300 es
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
}`,Si=`#version 300 es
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
}`;function Ii(t,e){function n(u){let g=e.createProgram();if(!g)throw new Error("Program");for(let[R,M]of[[e.VERTEX_SHADER,Ht],[e.FRAGMENT_SHADER,u]]){let E=e.createShader(R);if(!E)throw new Error("Shader");if(e.shaderSource(E,M),e.compileShader(E),!e.getShaderParameter(E,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(E)??"Shader");e.attachShader(g,E),e.deleteShader(E)}if(e.linkProgram(g),!e.getProgramParameter(g,e.LINK_STATUS))throw new Error("Could not link shaders");return{prog:g,basis:e.getUniformLocation(g,"basis"),scale:e.getUniformLocation(g,"scale"),pass:e.getUniformLocation(g,"shadowPass")}}let o=n(`#version 300 es
precision highp float;
void main(){}`),i=n(Si),s=e.createFramebuffer(),r=e.createTexture(),f=e.createBuffer();if(!s||!r||!f)throw new Error("Graphics allocation");let p=Math.min(1536,e.getParameter(e.MAX_TEXTURE_SIZE));e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,p,p,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null);for(let u of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(e.TEXTURE_2D,u,e.LINEAR);for(let u of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,u,e.CLAMP_TO_EDGE);if(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,r,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.bindBuffer(e.ARRAY_BUFFER,f);for(let[u,g,R]of[[0,3,0],[1,4,12]])e.enableVertexAttribArray(u),e.vertexAttribPointer(u,g,e.FLOAT,!1,28,R);let d;return{kind:"webgl2",upload(u){d=u,e.bufferData(e.ARRAY_BUFFER,u.vertices,e.STATIC_DRAW)},render(u){let{width:g,height:R}=t,M=ee(u);e.bindTexture(e.TEXTURE_2D,null),e.useProgram(o.prog),e.uniform1i(o.pass,1),e.uniform4fv(o.basis,M),e.bindFramebuffer(e.FRAMEBUFFER,s),e.viewport(0,0,p,p),e.clear(e.DEPTH_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,d.count),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,r),e.useProgram(i.prog),e.uniform1i(i.pass,0),e.uniform4fv(i.basis,M),e.uniform4fv(i.scale,Gt(d,g,R,u)),e.viewport(0,0,g,R),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let E=u.pitch>0?d.count+6:d.count;e.drawArrays(e.TRIANGLES,0,E)}}}function so(t){let e=t.getContext("2d");if(!e)throw new Error("Missing renderer");let n,o;return{kind:"canvas2d",upload(i){n=i,o=new Float32Array(3*i.count)},render(i){let[s,r,f,p]=ee(i),{width:d,height:u}=t,g=e.createImageData(d,u),R=new Float32Array(d*u).fill(1/0),[M,E,S,N]=Gt(n,d,u,i),L=n.vertices,O=o;for(let C=0,j=0;C<n.count*7;C+=7,j+=3){let q=s*L[C]+r*L[C+1];O[j]=(1+S+M*(r*L[C]-s*L[C+1]))*.5*d,O[j+1]=(1-N-E*(f*q+p*L[C+2]))*.5*u,O[j+2]=p*q-f*L[C+2]}for(let C=0,j=3;C<O.length;C+=9,j+=21){let q=O[C],ot=O[C+1],ut=O[C+2],at=O[C+3]-q,At=O[C+4]-ot,ct=O[C+5]-ut,I=O[C+6]-q,B=O[C+7]-ot,H=O[C+8]-ut,nt=at*B-At*I;if(Math.abs(nt)<.01)continue;let mt=Math.max(0,Math.floor(Math.min(q,O[C+3],O[C+6]))),J=Math.min(d-1,Math.ceil(Math.max(q,O[C+3],O[C+6]))),vt=Math.max(0,Math.floor(Math.min(ot,O[C+4],O[C+7]))),bt=Math.min(u-1,Math.ceil(Math.max(ot,O[C+4],O[C+7]))),Mt=(ct*B-At*H)/nt*M*d/2,oe=(at*H-ct*I)/nt*E*u/2,Te=255*(.66+.48*Math.max(0,(.59*Mt+.61*oe+.53)/Math.sqrt(Mt*Mt+oe*oe+1))),yn=L[j]*Te,ye=L[j+1]*Te,ge=L[j+2]*Te;for(let le=vt;le<=bt;le++)for(let we=mt;we<=J;we++){let oi=we+.5-q,ii=le+.5-ot,gn=(oi*B-ii*I)/nt;if(gn<0||gn>1)continue;let Zn=(at*ii-At*oi)/nt;if(Zn<0||Zn+gn>1)continue;let Re=d*le+we,si=ut+ct*gn+H*Zn;R[Re]<=si||(R[Re]=si,g.data[4*Re]=yn,g.data[4*Re+1]=ye,g.data[4*Re+2]=ge,g.data[4*Re+3]=255)}}e.putImageData(g,0,0)}}}var _i=class{surface=a("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=a("viewer");spin=a("spin");preview=y("still");chooser=a("viewer-choice");constructor(){c("closer").onclick=()=>this.scale(1.17),c("farther").onclick=()=>this.scale(1/1.17),c("initial").onclick=()=>this.reset(),c("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key)):this.show(!1)},c("district").onclick=()=>this.show(!0),c("places").onclick=()=>this.show(!0),a("place-note").textContent=h.places.caption,c("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(a("model-area")),this.bind()}bind(){let t=this.surface;t.onpointerdown=e=>{e.button===0&&(t.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}))},t.onpointermove=e=>{let n=this.pointers.get(e.pointerId);if(!n)return;let o={x:e.clientX,y:e.clientY};if(this.pointers.size===1)this.view.yaw+=(o.x-n.x)*.011,this.view.pitch=x(this.view.pitch+(o.y-n.y)*.009,-.18,1.53),this.requestDraw();else{let i=[...this.pointers.values()].find(s=>s!==n);i&&this.scale(Math.hypot(o.x-i.x,o.y-i.y)/Math.max(1,Math.hypot(n.x-i.x,n.y-i.y)))}this.pointers.set(e.pointerId,o)},t.onpointercancel=t.onpointerup=t.onlostpointercapture=e=>{this.pointers.delete(e.pointerId)},t.onwheel=e=>{e.preventDefault(),this.scale(Math.exp(-x(e.deltaY,-150,150)*.002))},t.onkeydown=e=>{if(e.key==="ArrowLeft")this.view.yaw-=.22;else if(e.key==="ArrowRight")this.view.yaw+=.22;else if(e.key==="ArrowDown")this.view.pitch=x(this.view.pitch+.14,-.18,1.53);else if(e.key==="ArrowUp")this.view.pitch=x(this.view.pitch-.14,-.18,1.53);else if(e.key==="+"||e.key==="=")this.scale(1.17);else if(e.key==="-")this.scale(1/1.17);else if(e.key==="Home")this.reset();else return;e.preventDefault(),this.requestDraw()},t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let t=this.surface.cloneNode(!1);this.surface.replaceWith(t),this.surface=t,this.bind(),this.engine=so(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let t=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(t)try{this.engine=Ii(this.surface,t)}catch{this.fallback()}else this.engine=so(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(t){this.view.zoom=x(this.view.zoom*t,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let t=this.surface,e=this.engine.kind==="webgl2"?28e5:134e4,n=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(e/(t.clientWidth*t.clientHeight))),o=Math.round(t.clientWidth*n),i=Math.round(t.clientHeight*n);t.width!==o&&(t.width=o),t.height!==i&&(t.height=i),this.engine.render(this.view),t.dataset.angle=this.view.yaw.toFixed(5),t.dataset.zoom=this.view.zoom.toFixed(3)}))}show(t){this.contextView=t;let e=t||!this.mesh;this.surface.hidden=e,a("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",e),this.preview.hidden=!e;let n=t&&h.places.entries.includes(this.key);this.container.classList.toggle("places",n),a("place-note").hidden=!n,n?(this.preview.src=Z("landmarks.webp"),this.preview.alt=h.places.alt,this.spin.textContent=""):t?(this.preview.src=Z(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(h.districts[this.key])} год`):(e&&(this.preview.alt="Модель на нейтральном фоне",h.models[this.key]?this.preview.src=tt(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),T(c("district"),t&&!n),T(c("places"),n),T(c("rotate"),!t)}failed=!1;async set(t){let e=++this.revision;this.key=t,this.mesh=void 0;let n=Object.hasOwn(h.districts,t),o=h.places.entries.includes(t);this.failed=!1,c("district").hidden=!n,c("places").hidden=!o,this.chooser.hidden=!n&&!o,this.preview.onerror=()=>{e===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(n&&this.contextView&&!this.container.classList.contains("places"));try{let i=await Tt(t);if(this.revision!==e)return;this.init().upload(i),this.mesh=i,this.surface.dataset.key=t,this.reset(),this.show(this.contextView)}catch{this.revision===e&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(t){this.container.classList.toggle("wide",t);for(let e of A("story").querySelectorAll(".top, .story-track, .locator, #story-text"))e.inert=t;m(c("screen"),t?"Свернуть модель":"Развернуть модель"),c("screen").replaceChildren(P(t?"close":"expand")),t&&c("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Vt=0,Yt=-1,ne=0,Qe=0,xe="",Se=new _i,Ut=A("story"),ue=b("history"),Ie=0;function ro(t){let e=w.findIndex(o=>o>=t[1]&&o<t[2]),n=e;if(e>=0)for(;n<D&&w[n+1]<t[2];)n++;return[e,n]}function Fn(t,e){let[n,o]=ro(t);return n<0?e:x(e,n,o)}function Sn(){let t=po();if(xe)t.set("object",xe);else if(Vt){let e=W(Vt)[0];t.set("object",h.sites[e]?e:String(Vt)),t.set("year",String(w[Yt]))}return t}function ao(t){let e=a("related"),n=a("related-links");e.hidden=t.length===0,n.replaceChildren();for(let o of t){let i=F("button",h.models[o].name);i.dataset.target=o,i.append(P("right")),i.onclick=()=>{co(o)},n.append(i)}}function co(t,e=et[rt]){return Object.hasOwn(h.essays,t)?fo(t):_e(h.sites[t].row,e,!0)}function lo(){A("directory").open&&A("directory").close(),a("share-state").replaceChildren(),c("share").hidden=h.offline,m(c("share"),"Скопировать ссылку"),Me("story"),a("notes").scrollTop=0,a("story-body").scrollTop=0}async function fo(t){let e=h.essays[t],n=De();l?.stop();try{if(await te(),me!==n)return;++ne,clearTimeout(Ie),Vt=0,Qe=0,Yt=-1,xe=t,Ut.classList.add("essay"),c("city-focus").hidden=!0,a("story-type").textContent=e.category,a("story-title").textContent=h.models[t].name,a("duration").textContent="Иллюстрация вне карты",a("fact").textContent=e.lead,a("dimensions").textContent="",a("approximation").textContent=e.note,a("phases").hidden=!0,a("phases").replaceChildren();let o=a("essay-text");o.replaceChildren(),o.hidden=!1;for(let[i,s]of e.sections)o.append(F("h3",i),F("p",s));ao(e.related),a("accuracy").open=!0,U(a("references"),[...e.sections.flatMap(([,,i])=>i),...h.places.entries.includes(t)?h.places.references:[]]),lo(),ve(Sn()),Se.set(t)}catch{if(me!==n)return;A("directory").open?a("count").textContent=Ae:uo(Ae)}}function ho(t){xe="",c("city-focus").hidden=!h.city,Ut.classList.remove("essay"),a("essay-text").hidden=!0,a("essay-text").replaceChildren();let e=W(t),n=e[0],o=h.models[n],[i,s,r]=Ui(e),f=h.sites[n]?"Архитектура и памятники":e[6]==="survey"?"По контуру карты":h.landscape[e[6]]?.[2]??_n[e[6]][0];a("story-type").textContent=`${f} · № ${t}`,a("story-title").textContent=Pe(e),ao(h.related[n]??[]),a("fact").textContent=i,a("approximation").textContent=s,a("duration").textContent=`В модели ${yo(e)}`,a("dimensions").textContent=o?`Габариты модели ${o.size.map(_).join(" × ")} м.`:"";let p=a("references");if(U(p,r),e[8]){let S={n:"node",r:"relation",w:"way"}[e[8][0]];S&&z(p,`Место на OpenStreetMap · ${e[8]}`,`https://www.openstreetmap.org/${S}/${e[8].slice(1)}`)}let d=a("phases");d.replaceChildren();let u=St(t);if(d.hidden=u.length<2,!d.hidden)for(let S of u){let N=W(S),L=F("button",String(N[1]));m(L,`${Pe(N)} · ${N[1]}`),T(L,t===S),L.onclick=()=>{_e(S,$(N[1]),!0)},d.append(L)}let g=c("first"),R=c("last"),[M,E]=ro(e);g.hidden=M<0,R.hidden=E<0||E===M,g.hidden||(g.textContent=`Первый · ${w[M]}`),R.hidden||(R.textContent=`Последний · ${w[E]}`),g.onclick=()=>{pe(M)},R.onclick=()=>{pe(E)},Qe=t,Se.set(n)}function In(t){V(ue,t),c("prior").disabled=t<=0,c("following").disabled=t>=D}async function pe(t,e=Vt){if(!e||!Ut.open)return;clearTimeout(Ie);let n=++ne,o=x(t,0,D),i=w[o];In(o);let s=Lt(e,o),r=s??e;c("city-focus").disabled=!0,a("visibility").textContent=`Карта ${i} года…`;try{let f=await l.inspect(r,o);if(n!==ne||!Ut.open)return;if(!f)throw new Error("Cannot display this date");c("city-focus").disabled=!1;let p=Fn(W(r),o);if(a("city-focus-label").textContent=p===o?"Показать на 3D-карте":`Показать на 3D-карте · ${w[p]} год`,Qe!==r&&ho(r),Vt=r,Yt=o,m(c("share"),"Скопировать ссылку"),a("share-state").textContent="",ve(Sn()),s)a("visibility").textContent=`${i} год · объект на 3D-карте`;else{let d=St(r),u=i<W(d[0])[1],g=i>=W(d[d.length-1])[2];a("visibility").textContent=u?`В ${i} году объекта ещё нет.`:g?`В ${i} году этого объекта уже нет.`:`В ${i} году на этом месте перерыв между постройками.`}}catch{if(n!==ne)return;a("visibility").textContent=Ae,Yt>=0&&In(Yt),c("city-focus").disabled=Yt<0}}async function _e(t,e,n=!1){let o=De();l?.stop();try{if(await te(),me!==o)return;t=it.redirects[t]??t;let i=W(t),s=e;if(s<0&&(s=et[rt]),n&&(s=Fn(i,s)),me!==o)return;(!Ut.open||xe)&&(Vt=t,Yt=s,ho(t)),lo(),await pe(s,t)}catch{if(me!==o)return;A("directory").open?a("count").textContent=Ae:uo(Ae)}}function Di(t){c("city-focus").onclick=()=>{if(!Vt||Yt<0)return;let e=Vt,n=Fn(W(e),Yt);Ut.addEventListener("close",()=>t(e,n),{once:!0}),Ut.close()},Ut.addEventListener("cancel",e=>{Se.expanded()&&(e.preventDefault(),Se.expand(!1))}),Ut.addEventListener("close",()=>{Ut.open||(l?.stop(),ne++,De(),clearTimeout(Ie),Se.close(),xe="",Ut.classList.remove("essay"),Vt=0,Qe=0,Yt=-1,ve())}),ue.oninput=()=>{let e=ue.valueAsNumber;ne++,l?.stop(),c("city-focus").disabled=!0,In(e),a("visibility").textContent=`Год ${w[e]}`,clearTimeout(Ie),Ie=window.setTimeout(()=>{pe(e)},90)},ue.onchange=()=>{pe(ue.valueAsNumber)},c("prior").onclick=()=>{pe(ue.valueAsNumber-1)},c("following").onclick=()=>{pe(ue.valueAsNumber+1)},c("share").onclick=async()=>{let e=ne,n=Sn(),o=location.origin+location.pathname+"#"+n.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(o),e!==ne)return;a("share-state").textContent="Ссылка на этот объект скопирована.",m(c("share"),"Ссылка скопирована")}catch{if(e!==ne)return;let i=a("share-state"),s=F("input");s.value=o,s.readOnly=!0,s.setAttribute("aria-label","Ссылка на объект"),i.replaceChildren(s),s.focus(),s.select()}}}var et={a:0,b:D},rt="b",me=0;function De(){return++me}function Ce(t,e,n){w.includes(t)&&w.includes(e)&&(et.a=$(t),et.b=$(e)),rt=n}var Ae="Не удалось загрузить данные. Попробуйте ещё раз.";function Me(t){l?.stop(),me++;let e=A(t);e.open||e.showModal()}function uo(t){jt(t)}function po(){let t=w[et.a],e=w[et.b],n=new URLSearchParams;return n.set("compare",`${t},${e}`),rt==="a"&&n.set("active","a"),l?.save(n),n}function ve(t=po()){let e=`#${t.toString().replaceAll("%2C",",")}`;!h.offline&&location.hash!==e&&history.replaceState(null,"",e)}function mo(t){let e=h.timeline[0];for(let n of h.timeline){if(n[0]>t)break;e=n}return e}function vo(t){return l.choose(x(t,0,D))}function bo(){a("dates-side").textContent=`3D-карта · ${w[et[rt]]}`;let t=b("jump");t.value=String(w[et[rt]]),a("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let e=a("event-list");e.replaceChildren();let n;for(let[o,i]of h.timeline){let s=F("button");s.append(F("b",String(o)),F("span",i)),s.onclick=()=>{A("events").close(),vo($(o))},o<=w[et[rt]]&&(n=s),e.append(s)}n?.setAttribute("aria-current","true"),Me("events"),a("events").querySelector(".dialog-body")?.scrollTo(0,0)}function Ci(){b("jump").oninput=()=>{let t=b("jump").valueAsNumber;a("nearest").textContent=Number.isFinite(t)&&t>=1010&&t<=2026?`Откроется карта ${w[$(t)]} года.`:"Выберите год с 1010 по 2026."},a("go").onsubmit=t=>{t.preventDefault();let e=$(b("jump").valueAsNumber);A("events").close(),vo(e)}}var _n={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},Pe=t=>it.houses[t[0]]?.[0]??(t[6]==="lyceum"?"Демидовский лицей":h.models[t[0]]?.name??"Объект"),yo=t=>t[2]>2026?`с ${t[1]} года`:`${t[1]}–${t[2]-1}`,Dn=t=>t.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),Pi=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),go={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},Ni={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function Li(){let t=new Map;return it.objects.forEach((e,n)=>{!e||!Object.hasOwn(h.landscape,e[6])||(t.has(e[6])||t.set(e[6],[]),t.get(e[6]).push(n))}),t}function Ui(t){let e=t[0],n=it.houses[e],o=h.landscape[t[6]];if(o)return[o[2],o[3],o[4]];if(h.stories[e])return h.stories[e];if(n){let[,f,p,d,u,g,R,M,E]=n,S={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(u?M==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+p+(R?" по данным карты":" по оценке")+". Высота стен "+_(f)+" м"+(g?" по данным карты":" по расчёту")+". Крыша "+(S[d]??d)+(E?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",M]]}let[,i,s]=_n[t[6]],r=t[6]==="tree"||t[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[i,r,s]}var Ze="sites",tn=36,Cn=0,wo=new Map;function Oi(t,e){let n=wo.get(t);if(n)return n;let o=Dn([Pe(e),e[0],e[8],_n[e[6]]?.[0],h.landscape[e[6]]?.[2],go[e[0]],Ni[e[7]]].join(" "));return wo.set(t,o),o}function xo(t,e,n,o){let i=F("button",void 0,"item");if(h.models[t]){let r=F("img");r.alt="",r.width=132,r.height=88,r.loading="lazy",r.src=tt(t),i.append(r)}else i.append(F("span",`№ ${o}`,"overline"));let s=F("span",e,"name");return s.append(F("small",n)),i.append(s,P("right")),i}function zi(t,e){if(typeof t=="string"){let i=xo(t,h.models[t].name,h.essays[t].category);return i.dataset.essay=t,i.onclick=()=>{co(t)},i}let n=W(t),o=xo(n[0],Pe(n),`${yo(n)} · № ${t}`,t);return o.dataset.row=String(t),o.onclick=()=>{_e(t,e,!0)},o}async function en(t=!0){let e=++Cn,n=et[rt],o=Ze,i=a("rows"),s=a("count");c("more").hidden=!0,t&&(tn=36,a("matches").scrollTop=0,i.replaceChildren());for(let r of document.querySelectorAll("[data-filter]"))T(r,r.dataset.filter===Ze);s.textContent="Открываем каталог…";try{await te();let r=it;if(e!==Cn||!A("directory").open)return;let f=Dn(b("search").value),p=f&&/^\d+$/.test(f)?Number(f):0,d=f.split(" ").filter(Boolean).map(C=>Pi.get(C)??C),u=C=>d.every(j=>C.includes(j)),g=[],R=C=>{if(r.redirects[C]){if(!p)return;C=r.redirects[C]}let j=r.objects[C];if(j&&!(o==="frame"&&!Xt(C,w[n]))&&!(p&&C!==(r.redirects[p]??p))){if(!p&&d.length){let q=Oi(C,j);if(!u(q))return}g.push(C)}},M=d.length>0&&!p,E=(C,j)=>W(C)[1]-W(j)[1];if(o==="sites"&&!p){for(let{row:C}of Object.values(h.sites))R(C);if(d.length){let C=new Set;for(let[j,q]of Li())for(let ot of q){let ut=j+"/"+W(ot)[0];C.has(ut)||(C.add(ut),R(ot))}}M&&g.sort(E)}else if(p)R(p);else{for(let j=1;j<r.objects.length;j++)R(j);let C=j=>{let q=W(j);return h.sites[q[0]]?0:q[6]==="survey"?1:q[6]==="grove"?3:2};g.sort((j,q)=>{let ot=C(j);return ot-C(q)||(M&&ot===0?E(j,q):0)})}let S=o==="frame"||p?[]:Object.keys(h.essays).filter(C=>u(Dn([h.models[C].name,h.essays[C].category,go[C]].join(" ")))),N=M&&o==="sites"?[...g,...S]:[...S,...g],L=N.length;s.textContent=L?`Найдено ${_(L)}${o==="frame"&&n>=0?` · ${w[n]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let O=document.createDocumentFragment();for(let C of N.slice(0,tn))O.append(zi(C,n));i.replaceChildren(O),c("more").hidden=L<=tn}catch{e===Cn&&(s.textContent=Ae)}}function Ao(t=""){Ze="sites";let e=b("search");e.value=t,Me("directory"),en()}function ji(){c("locate").onclick=()=>Ao(),b("search").oninput=()=>{en()},c("more").onclick=()=>{tn+=36,en(!1)};for(let t of document.querySelectorAll("[data-filter]"))t.onclick=()=>{Ze=t.dataset.filter??"sites",en()}}var Pn=["map","walk","run","fly"],Mo=Pn.slice(1),ko=6,Eo=1500;function It(t){return t.mode==="walk"||t.mode==="run"}function To(t,e=!1){return t.mode==="run"||e?5:2.9}var Ne={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Nn(t,e){return{...Ne,tilt:t<e*.8?47:Ne.tilt}}var nn=Math.PI/180,Ln=t=>Math.sin(nn*t),Un=t=>Math.cos(nn*t);function Le(t,e){let[n,o]=e.origin,[i,s]=e.grid;return t.x=x(t.x,n+6,n+(i-1)*e.cell-6),t.y=x(t.y,o+6,o+(s-1)*e.cell-6),t.heading=(t.heading%360+540)%360-180,t.tilt=x(t.tilt,t.mode==="map"?12:-77,It(t)?74:90),t.distance=t.mode==="fly"?x(t.distance,ko,Eo):x(t.distance,18,7200),t}function On(t,e,n=Ne){let o=t?.split(",");if(!o||o.length!==6||!o.every(g=>/^-?\d{1,5}(\.\d{1,4})?$/.test(g)))return{...n};let[i,s,r,f,p,d]=o.map(Number),u=Pn[d];return u?Le({x:i,y:s,distance:r,heading:f,tilt:p,mode:u},e):{...n}}function on(t){return[t.x,t.y,t.distance,t.heading,t.tilt,Pn.indexOf(t.mode)].map(e=>Math.round(e*100)/100).join(",")}function sn(t,e,n){let o=Ln(t.heading),i=Un(t.heading),s=Ln(t.tilt),r=Un(t.tilt),f=[o*r,i*r,-s],p=[i,-o,0],d=[o*s,i*s,r],u=t.mode==="map",g=u?t.distance:0,R=t.x-g*f[0],M=t.y-g*f[1],E=Math.max(0,e.level(t.x,t.y)),S=u?Math.max(E+Math.min(11,g*.09)+g*s,e.level(R,M)+2):E+(It(t)?1.72:t.distance),N=(u?.41:.57)*Math.max(1,Math.min(1.7,.87/n));return{eye:[R,M,S],right:p,up:d,forward:f,horizontal:N*n,vertical:N,near:u?Math.max(.35,g*.005):.14,far:15e3}}function Bi(t,e,n,o){let i=e-t.eye[0],s=n-t.eye[1],r=o-t.eye[2],f=d=>d[0]*i+d[1]*s+d[2]*r,p=f(t.forward);return{x:.5+f(t.right)/(2*p*t.horizontal),y:.5-f(t.up)/(2*p*t.vertical),depth:p}}function zn(t,e,n,o){let i=(n*2-1)*t.horizontal,s=(1-o*2)*t.vertical,r=t.forward.map((g,R)=>g+i*t.right[R]+s*t.up[R]);if(r[2]>-.1)return;let[f,p,d]=t.eye,u=-d/r[2];for(let g=0;g<4;g++)u=(Math.max(0,e.level(f+u*r[0],p+u*r[1]))-d)/r[2];if(!(u<=0||u>t.far))return{x:f+u*r[0],y:p+u*r[1]}}function be(t,e,n){let o=Ln(t.heading),i=Un(t.heading);t.x+=e*i+n*o,t.y+=n*i-e*o}function $i(t,e,n,o,i=.5,s=.5){let r=zn(sn(t,e,n),e,i,s);t.distance=x(t.distance*o,18,7200);let f=zn(sn(t,e,n),e,i,s);r&&f&&(t.x+=r.x-f.x,t.y+=r.y-f.y)}var jn=new TextDecoder("utf-8",{fatal:!0});function K(t){if(!t)throw new Error("Повреждены данные 3D-карты")}function qi(t,e){let n=new DataView(e).getUint32(0,!0);K(n%4===0&&n+4+4*t.count*(13+t.eras.length)===e.byteLength);let o=JSON.parse(jn.decode(new Uint8Array(e,4,n))),i=new Float32Array(e,4+n);K(o.format===t.format&&i.every(Number.isFinite)&&o.binding.length===3&&o.binding[0]===h.world&&o.binding[1]===h.catalogue&&o.binding[2]===h.assets["profiles.bin"]&&o.dates.length===w.length&&o.extra.length+h.count===t.count&&Object.keys(o.houses).length+h.blocks===t.blocks);for(let[r,f,p,d,u]of o.dates){K(t.eras.includes(r)&&t.seasons.includes(f)&&t.seasons.includes(p)&&Number.isFinite(d)&&d>=0&&d<=1&&u.length<100);for(let[g,R,M]of u)K(Number.isInteger(g)&&g>0&&g<=h.count&&W(g)[6]==="navigation"&&Number.isFinite(R)&&Number.isFinite(M))}for(let r of o.extra){let[f,p,d]=r;K(r.length===11&&Number.isInteger(p)&&Number.isInteger(d)&&p>=1010&&p<d&&d<=2027&&(r[6]==="tree"&&f==="tilia"||r[6]==="survey"&&Object.hasOwn(o.houses,f)))}let s=new Set;for(let r of t.quarters){let f=o.quarters[r];K(f.length>0&&Object.hasOwn(h.assets,`city3d-tile-${r}.bin`));for(let p of f){K(Number.isInteger(p)&&p>0&&p<=t.count&&!s.has(p));let d=p<=h.count?W(p)[0]:o.extra[p-h.count-1][0];K(Object.hasOwn(it.houses,d)||Object.hasOwn(o.houses,d)&&o.houses[d][9]===`city3d-tile-${r}.bin`),s.add(p)}}return K(s.size===t.blocks),{plan:o,fields:i}}function Ro(t,e,n,o){let[i,s]=t.grid;K(n.byteLength===i*s*2);let r=new Int16Array(n),f=new Float32Array(r.length),p=0;for(let u=0;u<f.length;u++){p=(u%i===0?0:p)+r[u];let g=p*.01+(o?.values[u]??0);K(g>=-100&&g<=300),f[u]=g}return{era:e,values:f,level:(u,g)=>{let R=(u-t.origin[0])/t.cell,M=(g-t.origin[1])/t.cell;if(R<0||R>=i-1||M<0||M>=s-1)return-20;let E=Math.floor(R),S=Math.floor(M),N=S*i+E,L=R-E,O=M-S;return(f[N]*(1-L)+f[N+1]*L)*(1-O)+(f[N+i]*(1-L)+f[N+i+1]*L)*O}}}var Xi={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},Gi=[0,1,3,3,2,0];function rn(t,e,n=!1){let{count:o,origin:i,size:s,parts:r}=yt(t),f=new Float32Array(o*4),p=new Uint32Array(f.buffer),d=0;for(let{points:g,rgbm:R}of r){let M=e.get(R);K(M!==void 0);let E=n&&M===5;E&&K(g.length%18===0);let S=R&16777215|(E?11:M)<<24;for(let N=0;N<g.length;N+=3)f[d++]=i[0]+s[0]*(g[N]/65535),f[d++]=i[1]+s[1]*(g[N+1]/65535),f[d++]=i[2]+s[2]*(g[N+2]/65535),p[d++]=E?S|Gi[N/3%6]<<28:S}let u=Math.hypot(...i.map((g,R)=>Math.max(Math.abs(g),Math.abs(g+s[R]))));return K(u>0&&u<2e3),{data:f,radius:u,top:i[2]+s[2],bottom:i[2]}}function Fo(t,e){let n=e.reduce((s,r)=>s+(t.get(W(r)[0])?.data.length??0)/4,0),o=new Float32Array(n*5),i=0;for(let s of e){let r=t.get(W(s)[0]);K(r);for(let f=0;f<r.data.length;f+=4)o[i++]=r.data[f],o[i++]=r.data[f+1],o[i++]=r.data[f+2],o[i++]=r.data[f+3],o[i++]=s}return o}var Hi=class Fi{constructor(e,n,o,i,s){this.meta=e,this.plan=n,this.fields=o,this.base=i;for(let[d,u]of Object.entries(n.palette)){K(/^[0-9a-f]{8}$/.test(d));let g=d.match(/../g)??[];this.palette.set(Number.parseInt(g.reverse().join(""),16),Xi[u]??0)}let{base:r,overview:f}=JSON.parse(jn.decode(s)),p=new Map;for(let d=1;d<=e.count;d++){let u=d>h.count?n.extra[d-h.count-1][0]:W(d)[0];if(this.forms.has(u)||(K(Object.hasOwn(r,u)),this.forms.set(u,rn(st(r[u]),this.palette))),it.redirects[d]||Object.hasOwn(it.houses,u)||Object.hasOwn(n.houses,u))continue;let g=p.get(u)??[];g.push(d),p.set(u,g)}for(let[d,u]of p){let g=this.forms.get(d);K(g&&Object.hasOwn(h.assets,`mesh-${d}.bin`)),this.groups.push({key:d,rows:u,form:g,coarse:Object.hasOwn(f,d)?rn(st(f[d]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(d)||["tree","garden","grove","avenue"].includes(W(u[0])[6])})}this.tiles=new Map(e.quarters.map(d=>[d,n.quarters[d]])),K(Object.keys(r).length===this.forms.size&&Object.keys(f).every(d=>p.has(d))),he(n.extra,n.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(e,n){let o=h.city;K(o?.format==="Y3D1"&&o.grid.every(u=>Number.isInteger(u)&&u>1&&u<=4096)&&o.count>=h.count&&o.count<=1e5&&o.cell>0&&o.cell<=20);let i=o.eras[o.eras.length-1],[s,r,f]=await Promise.all([dt("city3d-layout.bin",e,n),dt("city3d-forms.bin",e,n),dt(`city3d-land-${i}.bin`,e,n),te()]);e.throwIfAborted();let{plan:p,fields:d}=qi(o,s);return new Fi(o,p,d,Ro(o,i,f),r)}async detail(e,n){let o=await dt(e,n);if(e.startsWith("mesh-"))return rn(o,this.palette).data;let i=Number(e.slice(12,-4)),s=this.tiles.get(i),r=JSON.parse(jn.decode(o));K(s&&Object.keys(r).length===s.length);let f=new Map;for(let p of s){let d=W(p)[0];K(Object.hasOwn(r,d)),f.set(d,rn(st(r[d]),this.palette,!0))}return Fo(f,s)}epoch(e,n,o){let[i,s,r,f,p]=this.plan.dates[e];K(i===n.era);let d=this.meta.count,u=this.fields,g=this.meta.eras.indexOf(i)+13,R=new Float32Array(Math.ceil((d+1)/256)*4096);for(let E=0;E<d;E++){let S=E+1,N=W(S),L=S*16;R[L]=u[E],R[L+1]=u[d+E],R[L+2]=u[g*d+E],R[L+3]=u[2*d+E];for(let O=0;O<3;O++)R[L+4+O]=u[(3+O)*d+E],R[L+8+O]=u[(6+O)*d+E],R[L+12+O]=u[(9+O)*d+E];R[L+7]=u[12*d+E],R[L+11]=it.redirects[S]||!Xt(S,w[e])?N[2]:N[1],R[L+15]=N[2]}for(let[E,S]of this.plan.growth){let N=S[e];if(N)for(let L=4;L<=6;L++)R[E*16+L]*=N}for(let[E,S,N]of p)R[E*16]=S,R[E*16+1]=N;o&&wi(R,W,o.clearings);let M=_o(w[e]);return{index:e,surface:n,covers:[s,r],blend:f,positions:R,gardens:M,gardenKey:M.join("/"),december:o}}async prepare(e,n,o){let i=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let f of n)i.set(f.surface.era,Promise.resolve(f.surface));let s=new Map;for(let f of new Set(e)){let p=n.find(R=>R.index===f);if(p){s.set(f,Promise.resolve(p));continue}let d=this.plan.dates[f][0],u=i.get(d)??dt(`city3d-land-${d}.bin`,o).then(R=>Ro(this.meta,d,R,this.base));i.set(d,u);let g=w[f]===2026?dt("city3d-december.bin",o).then(xi):void 0;s.set(f,Promise.all([u,g]).then(([R,M])=>this.epoch(f,R,M)))}let r=new Map(await Promise.all(Array.from(s,async([f,p])=>[f,await p])));return e.map(f=>{let p=r.get(f);return K(p),p})}};function So([t,e]){return{x:(t.x+e.x)/2,y:(t.y+e.y)/2,span:Math.max(3,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x)}}function Ue(t){t.mode!=="map"&&(t.distance=t.mode==="fly"?Math.max(100,t.distance*1.6):Math.min(t.distance,260),t.mode="map",t.tilt=42)}function Vi(t,e){let n=new Set,o=new Map,i=a("city-stick"),s=a("city-pins"),r=i.querySelector("span"),f={x:0,y:0},p=0,d=0,u,g=!1,R=0;function M(I){let B=e.current();if(!B||!h.city)return;let H=B.display.view,nt=H.mode;I(H),nt!=="map"&&H.mode==="map"&&at(),Le(H,h.city),e.move()}function E(I,B){let H=e.current();if(!H)return;let{display:nt,renderer:mt}=H;M(J=>{if(J.mode==="fly"){J.distance/=I;return}if(It(J)){I>1?Ue(J):H.streets?.move(J,0,.45*To(J));return}let vt=t.getBoundingClientRect(),bt=nt.layout==="side"?2:1,Mt=B?(B.x-vt.left)/vt.width*bt:.5,oe=B?(B.y-vt.top)/vt.height:.5;$i(J,mt.surface(),vt.width/vt.height/bt,I,Mt-Math.floor(Mt),oe)})}function S(I,B){let H=e.current();if(!H)return;let{renderer:nt,display:mt}=H,J=t.getBoundingClientRect(),vt=J.width/(mt.layout==="side"?2:1);M(bt=>{let Mt=B.x-I.x,oe=B.y-I.y;if(bt.mode!=="map"||g){bt.heading+=Mt*(bt.mode==="map"?.28:-.25),bt.tilt-=oe*.2;return}let Qn=nt.surface(),Te=sn(bt,Qn,vt/J.height),yn=we=>zn(Te,Qn,(we.x-J.left)/vt-R,(we.y-J.top)/J.height),ye=yn(I),ge=yn(B),le=2*Te.vertical*bt.distance/J.height;ye&&ge&&Math.hypot(ye.x-ge.x,ye.y-ge.y)<Math.max(12,le*Math.hypot(Mt,oe)*9)?(bt.x+=ye.x-ge.x,bt.y+=ye.y-ge.y):be(bt,-Mt*le,oe*le/Math.max(.22,Math.sin(nn*bt.tilt)))})}t.oncontextmenu=s.oncontextmenu=I=>I.preventDefault(),t.onpointerdown=s.onpointerdown=I=>{if(!e.current()||I.button>2||o.size>=2)return;let B=I.target instanceof HTMLButtonElement?I.target:void 0;if(B&&I.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(I.pointerId),o.set(I.pointerId,{x:I.clientX,y:I.clientY}),o.size>1){u=void 0;return}g=I.button!==0||I.shiftKey,R=e.current()?.display.layout==="side"&&I.clientX-t.getBoundingClientRect().left>=t.clientWidth/2?1:0,u=g?void 0:{x:I.clientX,y:I.clientY,pin:B}},t.onpointermove=I=>{let B=o.get(I.pointerId);if(!B)return;let H={x:I.clientX,y:I.clientY};if(u&&Math.hypot(u.x-H.x,u.y-H.y)<5)return;u=void 0;let nt=o.size===2?So([...o.values()]):void 0;if(o.set(I.pointerId,H),!nt)return S(B,H);let mt=So([...o.values()]),J=e.current();J&&!It(J.display.view)&&E(nt.span/mt.span,mt),M(vt=>{vt.heading+=(nt.angle-mt.angle)/nn,vt.tilt-=(mt.y-nt.y)*.25})},t.onpointerup=I=>{let B=o.has(I.pointerId)&&o.size===1?u:void 0;if(o.delete(I.pointerId),u=void 0,B){if(B.pin)return B.pin.click();let H=t.getBoundingClientRect();e.pick((I.clientX-H.left)/H.width,(I.clientY-H.top)/H.height)}},t.onpointercancel=t.onlostpointercapture=I=>{o.delete(I.pointerId),u=void 0},t.onwheel=s.onwheel=I=>{if(!e.current()||I.ctrlKey&&I.deltaMode!==0)return;I.preventDefault();let B=I.deltaMode===0?1:I.deltaMode===1?17:240;E(Math.exp(x(I.deltaY*B*.0017,-.54,.54)),{x:I.clientX,y:I.clientY})};let N=()=>M(I=>{Ue(I),I.tilt=I.tilt>=89.99?Nn(t.clientWidth,t.clientHeight).tilt:90}),L=()=>M(I=>{I.heading=0}),O=()=>M(I=>Object.assign(I,Nn(t.clientWidth,t.clientHeight)));c("city-in").onclick=()=>E(.7),c("city-out").onclick=()=>E(1/.7),c("city-plan").onclick=N,c("city-north").onclick=L,c("city-reset").onclick=O,c("city-left").onclick=()=>M(I=>{I.heading-=22.5}),c("city-right").onclick=()=>M(I=>{I.heading+=22.5}),c("city-up").onclick=()=>M(I=>{I.tilt-=12}),c("city-down").onclick=()=>M(I=>{I.tilt+=12});for(let I of Mo)c(`city-${I}`).onclick=()=>e.travel(I);let C=(...I)=>Number(I.some(B=>n.has(B)));function j(I){let B=e.current();if(!B)return;let H=f.x+C("KeyD","ArrowRight")-C("KeyA","ArrowLeft"),nt=f.y+C("KeyW","ArrowUp")-C("KeyS","ArrowDown"),mt=I/Math.max(1,Math.hypot(H,nt));M(J=>{if(J.heading+=(C("KeyE")-C("KeyQ"))*68*I,J.tilt+=(C("KeyF")-C("KeyR"))*46*I,It(J)){let vt=To(J,C("ShiftLeft","ShiftRight"));B.streets?.move(J,H*mt*vt,nt*mt*vt)}else if(J.mode==="fly"){let vt=C("PageUp")-C("PageDown");J.distance*=Math.exp(vt*I);let bt=x(J.distance*.55,12,240);be(J,H*mt*bt,nt*mt*bt)}else be(J,H*J.distance*.46*mt,nt*J.distance*.46*mt)})}function q(I){if(p=0,!e.current()||document.querySelector("dialog[open]"))return at();!f.x&&!f.y&&!ct.some(B=>n.has(B))||(j(x((I-d)/1e3,0,.12)),d=I,p=requestAnimationFrame(q))}function ot(){p||(d=performance.now(),j(.04),p=requestAnimationFrame(q))}function ut(){f={x:0,y:0},r&&(r.style.transform="")}function at(){n.clear(),o.clear(),u=void 0,ut(),cancelAnimationFrame(p),p=0}function At(I){if(!i.hasPointerCapture(I.pointerId))return;let B=i.getBoundingClientRect(),H=I.clientX-B.x-B.width*.5,nt=I.clientY-B.y-B.height*.5,mt=Math.max(26,Math.hypot(H,nt));f={x:H/mt,y:-nt/mt},r&&(r.style.transform=`translate(${f.x*26}px,${-f.y*26}px)`),ot()}i.onpointerdown=I=>{i.setPointerCapture(I.pointerId),At(I)},i.onpointermove=At,i.onpointerup=i.onpointercancel=i.onlostpointercapture=ut;let ct=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",I=>{if(document.querySelector("dialog[open]")||I.defaultPrevented||I.metaKey||I.ctrlKey||I.altKey||a("city").hidden)return;let B=e.current()?.display.view;if(I.key==="Escape")B&&B.mode!=="map"?e.travel("map"):e.exit();else{if(!B||I.target instanceof HTMLInputElement)return;if(ct.includes(I.code)){if((I.code==="PageUp"||I.code==="PageDown")&&B.mode!=="fly")return;if(n.has(I.code))return I.preventDefault();n.add(I.code),ot()}else if(I.code==="ShiftLeft"||I.code==="ShiftRight"){It(B)&&n.add(I.code);return}else if(I.code==="KeyN")L();else if(I.code==="KeyT")N();else if(I.code==="Digit0")O();else if(I.key==="+"||I.key==="="||I.code==="NumpadAdd")E(.8);else if(I.key==="-"||I.code==="NumpadSubtract")E(1.25);else if(I.key==="Enter"&&I.target===t)e.pick(.5,.5);else return}I.preventDefault()}),window.addEventListener("keyup",I=>n.delete(I.code)),window.addEventListener("blur",at),at}var Io=["a","b"],Yi=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function _o(t){return Object.keys(h.landscape).filter(e=>{let[n,o]=h.landscape[e];return n<=t&&t<o})}function Bn(t,e){let n=On(h.december[t].camera.join(","),h.city),o=gt.clientWidth/Math.max(1,gt.clientHeight)/(e==="side"?2:1);if(t==="square"&&o<1.39){let i=.41*o*x(.87/o,1,1.7);n.distance=Math.max(n.distance,76/i),n.x+=6,n.y-=8}return Le(n,h.city)}function Wi(t,e){let n=a("winter-tours"),o={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская"};for(let[d,u]of Object.entries(h.december)){let g=()=>{w[et[rt]]===2026&&(Bt(),A("city-spots").close(),t(Bn(d,G.layout)),gt.focus({preventScroll:!0}))},R=F("button",o[d]);R.dataset.winter=d,m(R,o[d]+" · "+u.title+" · декабрь 2026 года"),R.onclick=g,n.append(R);let M=F("button",u.title);M.append(P("right")),M.onclick=g;let E=F("section");E.append(M,F("p",u.note)),a("winter-stops").append(E)}U(a("winter-sources"),mo(2026)[3]);for(let[d,u,g,R,M,E]of Yi){let S=F("button",d);S.prepend(P("place")),S.append(P("right")),S.onclick=()=>{A("city-spots").close(),t({...Ne,x:u,y:g,distance:R,heading:M,tilt:E})},a("city-stops").append(S)}c("city-places").onclick=()=>{let d=w[et[rt]];a("winter-places").hidden=d!==2026,a("winter-notes").open=!1;let u=a("street-places"),g=ht?.epochs.find(S=>w[S.index]===d),R=ht?.layers.get(g)?.street?.visits??[];u.hidden=!R.length,u.querySelector("details").open=!1,a("street-heading").textContent="Улицы на уровне глаз · "+d;let M=a("street-stops");M.replaceChildren();for(let[S,N,L,O,C,j]of R){let q=F("button",N);q.dataset.street=S,q.prepend(P("walk")),q.append(P("right")),q.onclick=()=>{Bt(),A("city-spots").close(),t({x:L,y:O,distance:60,heading:C,tilt:j,mode:"walk"},!0),gt.focus({preventScroll:!0})},M.append(q)}a("garden-heading").textContent="Сады и улицы · "+d;let E=a("garden-stops");E.replaceChildren();for(let S of _o(d)){let[,,N,L]=h.landscape[S],O=F("button",N);O.title=L,O.dataset.garden=S,O.append(P("right")),O.onclick=()=>{A("city-spots").close(),t(On(h.gardenFocus[S].camera.join(","),h.city))};let C=F("section");C.dataset.area=S;let j=F("details");j.append(F("summary","История и источники"),F("p",L));let q=F("div",void 0,"links");if(U(q,h.landscape[S][4]),j.append(q),h.gardenFocus[S].walk){let ot=F("a","Прогулка по Стрелке · "+d);ot.href="/yaroslavl-walk#garden="+S+"&year="+d,j.append(ot)}C.append(O,j),E.append(C)}Me("city-spots"),a("city-options").scrollTop=0};for(let d of[1010,1250,1500,1700,1800,1900,2026]){let u=F("span",String(d));u.style.left=`${100*$(d)/D}%`,a("city-ticks").append(u)}let i=a("city-seam"),s=d=>{let u=x(d,0,100);i.setAttribute("aria-valuenow",String(Math.round(u))),i.style.setProperty("--divide",`${u}%`),e(u)},r=()=>Number(i.getAttribute("aria-valuenow")),f=0,p=0;i.onpointerdown=d=>{i.setPointerCapture(d.pointerId),f=d.clientX,p=r()},i.onpointermove=d=>{i.hasPointerCapture(d.pointerId)&&s(p+100*(d.clientX-f)/a("city-map").clientWidth)},i.onkeydown=d=>{if(d.key==="ArrowLeft")s(r()-3);else if(d.key==="ArrowRight")s(r()+3);else if(d.key==="Home")s(0);else if(d.key==="End")s(100);else return;d.preventDefault(),d.stopPropagation()}}function an(t,e){let{layout:n,active:o}=t;a("city").dataset.layout=n;let i=c("city-night");i.hidden=n==="one"?w[et[o]]===2026:Io.every(f=>w[et[f]]===2026),T(i,!!t.night);for(let f of["one","side","curtain"])T(c(`city-${f}`),n===f);for(let f of Io){let p=c(`city-${f}`);p.hidden=n==="one"&&f!==o,T(p,f===o);let d=p.querySelector("span"),u=p.querySelector("strong");d&&(d.textContent=n==="one"?"Год":f==="a"?"Слева":"Справа");let g=f===o?e:et[f];u&&(u.textContent=String(w[g])),m(p,(n==="one"?"Выбрать дату":f==="a"?"Год слева":"Год справа")+" · "+w[g])}V(b("city-year"),e),c("city-prev").disabled=e<=0,c("city-next").disabled=e>=D;let[,s,r]=mo(w[e]);a("winter-tours").hidden=w[e]!==2026||w[et[o]]!==2026,a("city-era").textContent=s,m(c("city-dates"),`Ключевые даты · ${s}. ${r}`)}function Ki(t,e){let{view:n,layout:o,split:i}=t;if(!a("winter-tours").hidden)for(let M of a("winter-tours").querySelectorAll("button")){let E=M.dataset.winter;on(Bn(E,o))===on(n)?M.setAttribute("aria-current","location"):M.removeAttribute("aria-current")}let s=c("city-north").querySelector("svg");s&&(s.style.transform=`rotate(${-n.heading}deg)`);let r=n.mode==="map",f=n.mode==="fly";T(c("city-plan"),r&&n.tilt===90);for(let M of Mo)T(c(`city-${M}`),n.mode===M);a("city-stick").hidden=r;let p=c("city-in"),d=c("city-out"),u=a("city-altitude");if(u.hidden===f&&(u.hidden=!f,p.replaceChildren(P(f?"altitude":"add")),d.replaceChildren(P(f?"altitude":"less")),m(p,f?"Подняться (+ или Page Up)":"Приблизить карту"),m(d,f?"Снизиться (− или Page Down)":"Отдалить карту")),f){let M=`${Math.round(n.distance)} м`;u.textContent!==M&&(u.textContent=M)}p.disabled=f?n.distance>=Eo:!r||n.distance<=18,d.disabled=f?n.distance<=ko:r&&n.distance>=7200;let g=a("city-metre");if(g.hidden=!r,r){let M=e.frame(t).vertical*2*n.distance/Math.max(1,e.canvas.clientHeight),E=10**Math.floor(Math.log10(M*90)),S=E*([5,2,1].find(N=>N*E<=90*M)??1);g.style.width=`${S/M}px`,g.textContent=S>=1e3?`${_(S/1e3)} км`:`${_(S)} м`}let R=a("city-seam");R.hidden=o==="one",R.tabIndex=o==="curtain"?0:-1,R.setAttribute("aria-hidden",String(o!=="curtain")),R.setAttribute("aria-valuenow",String(Math.round(i))),R.setAttribute("aria-valuetext",`${Math.round(i)}% слева`),R.style.setProperty("--divide",`${o==="side"?50:i}%`)}var Ji=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function Qi(t,e,n,o){let i=a("city-pins"),{layout:s,view:r,active:f,split:p}=t;if(i.hidden||r.mode!=="map"||r.tilt<24||r.distance<225){i.replaceChildren();return}let d=n.frame(t),u=n.canvas.clientWidth,g=n.canvas.clientHeight,R=c("city-names").getBoundingClientRect().right,M=u<600?3:6,E=[];for(let[N,L]of n.epochs.entries()){let O=w[L.index],C=L.positions,j=s==="one"?f:N===0?"a":"b",q=s==="side"?u/2:u*p/100,ot=N===1?q:0,ut=N===0&&s!=="one"?q:u,at=Lt(t.selected,L.index),At=Ji.map(([ct,I])=>[h.sites[ct]?.row,I]);if(at){let ct=At.find(([I])=>I===at)?.[1]??Pe(W(at));At.unshift([at,ct.length>27?`${ct.slice(0,26)}…`:ct])}for(let[ct,I]of At){if(!ct)continue;let B=W(ct);if(O<B[1]||O>=B[2])continue;let H=ct*16,nt=(e.forms.get(B[0])?.top??0)*C[H+6],mt=Bi(d,C[H],C[H+1],C[H+2]+nt);if(mt.depth<60)continue;let J=mt.x*(s==="side"?u*.5:u)+(s==="side"?ot:0),vt=mt.y*g,bt=I.length*3.9+15;if(!(J-bt<ot+10||J+bt>Math.min(u-76,ut-10)||vt<(J-bt<R+10?128:68)||vt>g-(u<616?157:115))&&!E.some(Mt=>Math.abs(Mt.x-J)<bt+Mt.half+15&&Math.abs(Mt.y-vt)<69)&&(E.push({id:ct,selected:ct===at,index:L.index,side:j,title:I,x:J,y:vt,half:bt}),E.filter(Mt=>Mt.side===j).length>=M/(s==="one"?1:2)))break}}let S=new Map(Array.from(i.querySelectorAll("button"),N=>[N.dataset.pin,N]));for(let{id:N,selected:L,index:O,side:C,title:j,x:q,y:ot}of E){let ut=`${C}-${N}`,at=S.get(ut)??F("button",j);at.dataset.pin=ut,at.dataset.row=String(N),at.style.left=`${Math.round(q)}px`,at.style.top=`${Math.round(ot)}px`,at.setAttribute("aria-current",String(L)),m(at,`${j} · ${w[O]}`),at.onclick=()=>o(N,O,C),at.isConnected||i.append(at),S.delete(ut)}for(let N of S.values())N.remove()}var ke=class{constructor(t,e,n){this.gl=t;let o=t.createProgram();K(o),this.program=o;for(let[i,s]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,n]]){let r=t.createShader(i);if(K(r),t.shaderSource(r,s),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(r)??"Shader");t.attachShader(o,r),t.deleteShader(r)}if(t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(o)??"Pipeline")}gl;locations=new Map;program;at(t){return this.locations.has(t)||this.locations.set(t,this.gl.getUniformLocation(this.program,t)),this.locations.get(t)??null}use(t,e,n){let o=this.gl;o.useProgram(this.program),o.uniform3fv(this.at("eye"),t.eye),o.uniform3fv(this.at("rightAxis"),t.right),o.uniform3fv(this.at("upAxis"),t.up),o.uniform3fv(this.at("forwardAxis"),t.forward),o.uniform3fv(this.at("pivot"),e),o.uniform1f(this.at("span"),n);let{horizontal:i,vertical:s,near:r,far:f}=t;o.uniform4f(this.at("lens"),i,s,(f+r)/(f-r),-2*f*r/(f-r))}sampler(t,e,n){let o=this.gl;o.activeTexture(o.TEXTURE0+e),o.bindTexture(o.TEXTURE_2D,n),o.uniform1i(this.at(t),e)}};function Oe(t,e=!1){let n=t.createTexture();K(n),t.bindTexture(t.TEXTURE_2D,n);for(let o of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,o,t.CLAMP_TO_EDGE);for(let o of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,o,e?t.LINEAR:t.NEAREST);return n}function Zi(t,e,n){let o=Oe(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.R16F,e.grid[0],e.grid[1],0,t.RED,t.FLOAT,n.values),o}function ts(t,e,n){let o=Oe(t),i=e.slice(),s=w[n];for(let r=0;r<e.length;r+=16){let f=e[r+11]<=s&&s<e[r+15];if(i[r+3]=0,f&&s===2026){let p=W(r/16);i[r+3]=+(p[6]==="site")}i[r+11]=f?Math.cos(e[r+3]):2,i[r+15]=Math.sin(e[r+3]);for(let p=0;p<3;p++)i[r+8+p]=Math.sqrt(e[r+8+p]),i[r+12+p]=Math.sqrt(e[r+12+p])}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,1024,e.length/4096,0,t.RGBA,t.FLOAT,i),o}function cn(t,e){let n=Oe(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),n}var Do=class{constructor(t,e,n){this.gl=t,this.size=e;let o=t.createFramebuffer();K(o),this.buffer=o,t.bindFramebuffer(t.FRAMEBUFFER,o),this.depth=Oe(t,n),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,e,e,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.depth,0),n?(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)):(this.color=Oe(t),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e,e,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.color,0)),K(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function Co(t,e){let n=e?4:5,o=new Uint32Array(t.buffer,t.byteOffset,t.length),i=o.length/n;K(i>0&&Number.isInteger(i)&&i%3===0);let s=2**Math.ceil(Math.log2(2*i)),r=new Uint32Array(s),f=new Uint32Array(o.length),p=i<65535?new Uint16Array(i):new Uint32Array(i),d=0;for(let g=0;g<i;g++){let R=g*n,M=0;for(let S=0;S<n;S++)M=Math.imul(M^o[R+S],2654435761);let E=(M^M>>>16)&s-1;for(;r[E];){let S=(r[E]-1)*n,N=0;for(;N<n&&f[S+N]===o[R+N];)N++;if(N===n)break;E=E+1&s-1}if(!r[E]){for(let S=0;S<n;S++)f[d*n+S]=o[R+S];r[E]=++d}p[g]=r[E]-1}let u=f.subarray(0,d*n);return{packed:u,indices:p,bytes:u.byteLength+p.byteLength}}var ze=class{constructor(t,e,n){this.gl=t;let o=n?16:20,{packed:i,indices:s,bytes:r}=e instanceof Float32Array?Co(e,!!n):e;this.count=s.length;let f=t.createVertexArray(),p=t.createBuffer();K(f&&p),this.vao=f,this.buffer=p,this.elements=t.createBuffer(),this.bytes=r,this.indexType=s.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,t.bindVertexArray(f),t.bindBuffer(t.ARRAY_BUFFER,p),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.elements),t.bufferData(t.ELEMENT_ARRAY_BUFFER,s,t.STATIC_DRAW);for(let d=0;d<3;d++)t.enableVertexAttribArray(d);t.vertexAttribPointer(0,3,t.FLOAT,!1,o,0),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!1,o,12),n?(t.bindBuffer(t.ARRAY_BUFFER,n),t.vertexAttribPointer(2,1,t.FLOAT,!1,4,0),t.vertexAttribDivisor(2,1)):t.vertexAttribPointer(2,1,t.FLOAT,!1,o,16),t.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function Po(t,e,n,o){let i=[],s=Math.min(t-1,Math.max(0,Math.round(e))),r=f=>Math.max(1,Math.floor(Math.max(n*.43,Math.abs(f-s))/o));for(let f=s;f>0;f-=r(f))i.push(f);i.push(0),i.reverse();for(let f=s+r(s);f<t-1;f+=r(f))i.push(f);return s!==t-1&&i.push(t-1),i}function es(t,e){let{forward:n,right:o,up:i,vertical:s,horizontal:r,eye:f}=t,d=[n,...[1,-1].flatMap(u=>[n.map((g,R)=>g*r+u*o[R]),n.map((g,R)=>g*s+u*i[R])])].map(([u,g,R])=>({nx:u,ny:g,bias:(u*(e.origin[0]-f[0])+g*(e.origin[1]-f[1])+R*((R>0?300:0)-f[2]))/e.cell}));return(u,g)=>{let R=0,M=e.grid[0]-1;for(let{nx:E,ny:S,bias:N}of d){let L=-(N+S*(S>0?g:u));if(E>0)R=Math.max(R,L/E);else if(E<0)M=Math.min(M,L/E);else if(L>0)return}if(R<=M)return[R,M]}}var ns=class{constructor(t){this.gl=t,this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.UNSIGNED_SHORT,!1,4,0),t.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(t,e,n,o,i,s){let r=this.gl,f=s?15:36,p=Po(t.grid[0],(n-t.origin[0])/t.cell,i/t.cell,f),d=Po(t.grid[1],(o-t.origin[1])/t.cell,i/t.cell,f);this.count=(d.length-1)*(p.length*2+2);let u=new Uint16Array(this.count*2),g=0,R=es(e,t);for(let M=1;M<d.length;M++){let E=R(d[M-1],d[M]);if(!E)continue;let S=0,N=p.length-1;for(;S+1<N&&p[S+1]<E[0];)S++;for(;N>S+1&&p[N-1]>E[1];)N--;u[g++]=p[S],u[g++]=d[M];for(let L=S;L<=N;L++){let O=p[L];u[g++]=O,u[g++]=d[M],u[g++]=O,u[g++]=d[M-1]}u[g++]=p[N],u[g++]=d[M-1]}r.bindBuffer(r.ARRAY_BUFFER,this.buffer),this.count=g/2,r.bufferData(r.ARRAY_BUFFER,u.subarray(0,g),r.DYNAMIC_DRAW)}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function No(t,e,n,o,i){let s=e-t.eye[0],r=n-t.eye[1],f=o-t.eye[2],{right:p,up:d,forward:u,horizontal:g,vertical:R}=t,M=s*u[0]+r*u[1]+f*u[2];return M+i<t.near||Math.abs(s*p[0]+r*p[1])>M*g+i*(1+g)||Math.abs(s*d[0]+r*d[1]+f*d[2])>M*R+i*(1+R)?1/0:Math.max(M,.1)}var os=1024*1024,je=56*os,is=3,ss=18,rs=class{constructor(t,e,n,o){this.world=e,this.redraw=n,this.notice=o,this.gl=t,this.instances=t.createBuffer();for(let{key:i,form:s,coarse:r}of e.groups)this.base.set(i,new ze(t,s.data,this.instances)),r&&this.overview.set(i,new ze(t,r.data,this.instances));for(let[i,s]of e.tiles){let r=`city3d-tile-${i}.bin`;this.streets.push({rows:s,batch:new ze(t,Fo(e.forms,s)),name:r})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(t,e){this.wanted.set(t,Math.max(e,this.wanted.get(t)??0));let n=this.detailed.get(t);return n&&(this.detailed.delete(t),this.detailed.set(t,n)),n}beginFrame(){if(this.staged.size){let t=new Set(this.ranked());for(let[e,n]of this.staged){if(!t.has(e))continue;for(let[i,s]of this.detailed){if(this.used+n.bytes<=je)break;t.has(i)||(this.used-=s.bytes,s.dispose(),this.detailed.delete(i))}K(this.used+n.bytes<=je);let o=new ze(this.gl,n,e.startsWith("mesh-")?this.instances:void 0);this.detailed.set(e,o),this.used+=o.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let t=je,e=[];for(let[n]of Array.from(this.wanted).sort((o,i)=>i[1]-o[1])){let o=this.costs.get(n)??0;if(!(o>t)&&(t-=o,e.push(n),e.length===ss))break}return e}schedule(t){let e=this.ranked();this.priorities=new Set(e);for(let[o,i]of this.running)this.priorities.has(o)||i.abort();let n=e.some(o=>this.blocked.has(o));this.failed!==n&&(this.failed=n,this.notice(n)),this.queue=e.filter(o=>!this.detailed.has(o)&&!this.blocked.has(o)&&!this.running.has(o)),t?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<is&&this.queue.length;){let t=this.queue.shift();if(!t)break;let e=new AbortController;this.running.set(t,e);let n=e.signal;this.world.detail(t,n).then(o=>{if(n.aborted||!this.priorities.has(t))return;K(o.byteLength<=je);let i=Co(o,t.startsWith("mesh-"));K(i.bytes<=je),this.costs.set(t,i.bytes),this.staged.set(t,i)}).catch(()=>{n.aborted||this.blocked.add(t)}).finally(()=>{this.running.delete(t),(!n.aborted||this.priorities.has(t))&&this.redraw(),this.drain()})}}list(t,e,n,o,i=!1){let{positions:s}=t,r=w[t.index],f=new Float32Array(this.world.meta.count),p=0,d=[],u=n/(e.vertical*2),g=i&&e.eye[2]<110,R=(M,E)=>{let S=M*16;if(r<s[S+11]||r>=s[S+15])return 1/0;let N=s[S],L=s[S+1],O=s[S+2];if(o){let C=1.42*o.span+E+90;return Math.abs(N-o.pivot[0])<C&&Math.abs(L-o.pivot[1])<C?o.span:1/0}return No(e,N,L,O,E)};for(let M of this.streets){let E=1/0;for(let N of M.rows){let L=this.world.forms.get(W(N)[0]);E=Math.min(E,R(N,L?.radius??100))}if(!Number.isFinite(E)||g&&E>1400)continue;let S=!o&&E<u*(i?.36:1.1)?this.ask(M.name,u*15/E):void 0;d.push({batch:S||M.batch,first:0,count:0})}for(let M of this.world.groups){let{key:E,form:S,plant:N}=M,L=t.december&&gi(E);L&&!this.bare.has(E)&&this.bare.set(E,[!1,!0].map(ct=>new ze(this.gl,Ai(t.december,S.top,ct),this.instances)));let O=L?this.bare.get(E)[0]:this.base.get(E),C=L?this.bare.get(E)[1]:this.overview.get(E);if(!O)continue;let j=[],q=[],ot,ut=p,at=`mesh-${E}.bin`,At=Object.hasOwn(h.sites,E);for(let ct of M.rows){let I=ct*16,B=S.radius*Math.max(s[I+4],s[I+5],s[I+6]),H=R(ct,B);if(!Number.isFinite(H)||g&&!At&&H>(N?780:1150))continue;let nt=u*B/H;if(!(nt<(i?N?2.4:1.7:.7))){if(!o&&!L&&(At?nt>45:N?H<29&&j.length<4:nt>90&&H<105)&&(ot=this.ask(at,At?nt*3:N?30/H:nt*.14),ot&&!i)){j.push(ct);continue}C&&nt>(L?52:N?18:At?12:9)*(i?2:1)?q.push(ct):f[p++]=ct}}p>ut&&d.push({batch:C??O,first:ut,count:p-ut}),q.length&&(d.push({batch:O,first:p,count:q.length}),f.set(q,p),p+=q.length),j.length&&ot&&(d.push({batch:ot,first:p,count:j.length}),f.set(j,p),p+=j.length)}return{objects:d,ids:f.subarray(0,p)}}draw({objects:t,ids:e}){let n=this.gl;n.bindBuffer(n.ARRAY_BUFFER,this.instances),n.bufferData(n.ARRAY_BUFFER,e,n.STREAM_DRAW);for(let{batch:o,first:i,count:s}of t)n.bindVertexArray(o.vao),s?(n.vertexAttribPointer(2,1,n.FLOAT,!1,4,i*4),n.drawElementsInstanced(n.TRIANGLES,o.count,o.indexType,0,s)):n.drawElements(n.TRIANGLES,o.count,o.indexType,0);n.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let t of this.running.values())t.abort();for(let t of this.streets)t.batch.dispose();for(let t of this.base.values())t.dispose();for(let t of this.overview.values())t.dispose();for(let t of this.bare.values())for(let e of t)e.dispose();for(let t of this.detailed.values())t.dispose();this.gl.deleteBuffer(this.instances)}},Ot=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Wt=`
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
`;function as(t){return t.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var ln=`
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
`,Lo=$n+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,Uo=`${Ot+Wt}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,cs=`${Ot+Wt+ln}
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
`,Oo=`${Ot+Wt}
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
`,zo=`${Ot+Wt+ln+Lo+En}
#ifdef HISTORICAL_FINISH
${to+Mn+di}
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
`,jo=`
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
`,ls=`${Ot+Wt+jo}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,Bo=`${Ot}void main(){}`,$o=`${Ot+Wt+jo}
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
`,qo=`${Ot+Wt+ln+Lo+En}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${to+Mn}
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
}`;function qn(t,e,n,o){let i=e==="one"?t:Math.round(t*(e==="side"?.5:n/100)),s=o===0?0:i,r=o===0?i:t;return e==="side"?{left:s,width:r-s,start:s,end:r}:{left:0,width:t,start:s,end:r}}function Xo(t,e){let n=(o,i)=>new ke(t,o,e?as(i):i);return{sky:n(Uo,cs),objects:n($o,qo),land:n(Oo,zo)}}let Go=[-512,-768,1408,1536];function fs(t,e,n){let[o,i,s,r]=Go,f=F("canvas"),p=1.25;f.width=s*p,f.height=r*p;let d=f.getContext("2d");K(d),d.setTransform(p,0,0,p,-o*p,-i*p),d.lineJoin=d.lineCap="round";function u(M){d.beginPath();for(let[E,S]of M)d.lineTo(E,S)}let g=M=>"rgb("+e.surfaces[M].join(",")+")";for(let M of n)for(let[E,S]of e.gardens[M].plots)u(S),d.fillStyle=g(E),d.fill();for(let M of n)for(let[E,S,N]of e.gardens[M].ways)u(N),d.lineWidth=S,d.strokeStyle=g(E),d.stroke();let R=cn(t,f);return f.width=f.height=1,R}var ds=class{constructor(t,e,n,o){this.canvas=t,this.world=e;let i=t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!i||i.getParameter(i.MAX_TEXTURE_SIZE)<Math.max(...e.meta.paint))throw new Error("WebGL 2");this.gl=i,this.still=Xo(i,!1),this.movement=Xo(i,!0),this.depths=new ke(i,ls,Bo),this.sample=new Do(i,1,!1),this.terrain=new ns(i),this.houses=new rs(i,e,n,o),i.disable(i.DITHER),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),this.check()}canvas;world;still;movement;finishes;streetPrograms;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(t,e){let n=!this.finishes&&t.some(u=>w[u]<2026),o=n&&matchMedia("(pointer: coarse)").matches,i=this.world.prepare(t,this.epochs,e),[s,r]=n?await Promise.all([i,ri(o?128:256,e)]):[await i,void 0],f=new Set(s.flatMap(u=>u.covers)),p=Array.from(f).filter(u=>!this.covers.has(u)||!this.crops.has(u)&&s.some(g=>w[g.index]<2026&&g.covers.includes(u))),d=new Map;try{let u=await Promise.all(p.map(g=>Et(`city3d-cover-${g}.webp`,e)));for(let[g,R]of p.entries()){e.throwIfAborted();let M=await createImageBitmap(new Blob([u[g]],{type:"image/webp"}));d.set(R,M),K(M.width===this.world.meta.paint[0]&&M.height===this.world.meta.paint[1])}return e.throwIfAborted(),this.stage(s,d,r,o),s}finally{for(let u of d.values())u.close()}}stage(t,e,n,o){let i=this.gl;try{n&&!this.finishes&&(this.finishes=ai(i,ke,{objectVertex:$o,objectFragment:qo,landVertex:Oo,landFragment:zo},this.world.plan.palette,o,n)),this.finishes&&!this.streetPrograms&&(this.streetPrograms=mi(i,ke,o,{header:Ot,lens:Wt,skyVertex:Uo,shadowLight:$n,depthFragment:Bo}));for(let[s,r]of e)this.covers.has(s)||this.covers.set(s,cn(i,r)),t.some(f=>w[f.index]<2026&&f.covers.includes(s))&&this.crops.set(s,ki(r,this.world.meta,Rn));for(let s of t)this.lands.has(s.surface.era)||this.lands.set(s.surface.era,Zi(i,this.world.meta,s.surface)),this.gardens.has(s.gardenKey)||this.gardens.set(s.gardenKey,fs(i,this.world.plan,s.gardens)),this.layers.has(s)||this.layers.set(s,{december:s.december?new kn(i,s.december,{Pipeline:ke,header:Ot,lens:Wt,air:ln,paint:cn}):void 0,street:w[s.index]<2026?new An(i,this.streetPrograms,this.world,s,w[s.index],W):void 0,poses:ts(i,s.positions,s.index),shadows:new Do(i,1536,!0),centre:[0,0,0],span:0});this.check()}catch(s){throw this.release(this.epochs),s}this.epochs=t,this.lastFrame=void 0,this.lists.clear(),this.release(t)}release(t){t.some(e=>w[e.index]<2026)||(this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[e,n]of this.layers)t.includes(e)||(n.december?.dispose(),this.gl.deleteTexture(n.poses),n.grass?.dispose(),n.street?.dispose(),n.shadows.dispose(),this.layers.delete(e));for(let[e,n]of this.lands)t.some(o=>o.surface.era===e)||(this.gl.deleteTexture(n),this.lands.delete(e));for(let[e,n]of this.gardens)t.some(o=>o.gardenKey===e)||(this.gl.deleteTexture(n),this.gardens.delete(e));for(let e of this.crops.keys())t.some(n=>w[n.index]<2026&&n.covers.includes(e))||this.crops.delete(e);for(let[e,n]of this.covers)t.some(o=>o.covers.includes(e))||(this.gl.deleteTexture(n),this.covers.delete(e))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let t=this.gl,e=performance.now()-this.submitted;return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?(e>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&e<33&&++this.fastFrames>=16&&(this.slow=!1),t.deleteSync(this.fence),this.fence=null,!1)}shadow(t,e,n,o,i){let s=this.gl,r=It(o)?142:o.mode==="fly"?x(o.distance*3,142,3200):x(o.distance*.78,72,3200),f=It(o)?52:o.mode==="fly"?r/3:0,p=n.forward[0]*f,d=n.forward[1]*f,u=[o.x+p,o.y+d,17];e.span>0&&(Math.abs(r-e.span)<r*.16&&Math.hypot(e.centre[0]-u[0],e.centre[1]-u[1])<r*.15||i)||(e.centre=u,e.span=r,s.bindFramebuffer(s.FRAMEBUFFER,e.shadows.buffer),s.disable(s.SCISSOR_TEST),s.viewport(0,0,e.shadows.size,e.shadows.size),s.clear(s.DEPTH_BUFFER_BIT),this.depths.use(n,u,r),this.depths.sampler("poses",0,e.poses),this.houses.draw(this.houses.list(t,n,e.shadows.size,{span:r,pivot:u})),e.street?.draw(n,e,!0))}render(t,e,n,o,i=!1){let s=this.gl,r=this.layers.get(t),f=this.lands.get(t.surface.era),p=this.covers.get(t.covers[0]),d=this.covers.get(t.covers[1]);K(r&&f&&p&&d);let{centre:u,span:g}=r,R=i?this.movement:this.still,{sky:M}=R,E=!o&&w[t.index]<2026,{land:S,objects:N}=E?this.finishes:R,L=C=>{C.use(e,u,g),s.uniform1i(C.at("december"),+!!r.december),C.sampler("lamps",5,r.december?.map??p),C.sampler("streets",6,r.december?.roads??p)};L(S),E&&(r.street.prepare(e,n.night),this.finishes.bind(S,i),r.street.bind(S,!0),s.uniform3fv(S.at("pavingRGB"),this.world.plan.surfaces.paving.map(C=>C/255))),S.sampler("elevation",0,f),S.sampler("firstCover",1,p),S.sampler("secondCover",2,d),S.sampler("shade",3,r.shadows.depth),S.sampler("gardenCover",4,this.gardens.get(t.gardenKey)),s.uniform4fv(S.at("gardenBounds"),Go),s.uniform1i(S.at("picking"),Number(o)),s.uniform3f(S.at("grid"),...this.world.meta.origin,this.world.meta.cell),s.uniform1f(S.at("blend"),t.blend),this.terrain.draw(),L(N),E&&(this.finishes.bind(N,i),r.street.bind(N)),N.sampler("poses",0,r.poses),N.sampler("shade",3,r.shadows.depth),s.uniform1i(N.at("picking"),Number(o)),s.uniform1i(N.at("selected"),Lt(n.selected,t.index)??0),!o&&!this.lists.has(t)&&this.lists.set(t,this.houses.list(t,e,this.canvas.height,void 0,i));let O=this.lists.get(t);if(K(O),this.houses.draw(O),!o){let C=w[t.index];if(C<2026){r.street.draw(e,r);let[j,q,ot]=e.eye,[ut,at,At,ct]=Rn;j>ut-42&&j<ut+At+42&&q>at-42&&q<at+ct+42&&ot-t.surface.level(j,q)<52&&(r.grass??=new Tn(s,Ri(ke,s,Ot,Wt,$n+Mn),cn,Ei(this.world,t,C,W,this.crops,Rn,r.street.habitat),this.world.meta,t.surface),r.grass.draw(e,r)&&(this.windy=!0))}L(E&&n.night?this.streetPrograms.sky:M),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),r.street?.glow(e,r)}r.december?.draw(e,o,No,i)}surface(){let t=this.epochs[0].surface,e=this.epochs[1]?.surface;return e&&e!==t?{...t,level:(n,o)=>Math.max(t.level(n,o),e.level(n,o))}:t}frame(t){let e=this.canvas,n=e.clientWidth/Math.max(e.clientHeight,1)/(t.layout==="side"?2:1);return sn(t.view,this.surface(),n)}draw(t,e=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:n,gl:o}=this,i=n.clientWidth,s=n.clientHeight;if(!i||!s||!this.epochs.length)return;let r=Math.min(window.devicePixelRatio,2,Math.sqrt((e?this.slow?154e3:295e3:235e4)/(i*s))),f=Math.max(2,Math.round(i*r)),p=Math.max(2,Math.round(s*r));(n.width!==f||n.height!==p)&&(n.width=f,n.height=p),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let d=this.frame(t),{view:u}=t;this.terrain.arrange(this.world.meta,d,u.x,u.y,It(u)?0:u.distance,e);for(let[g,R]of this.epochs.entries()){let M=qn(f,t.layout,t.split,g);if(M.start===M.end)continue;let E=this.layers.get(R);K(E),this.shadow(R,E,d,u,e),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.SCISSOR_TEST),o.scissor(M.start,0,M.end-M.start,p),o.viewport(M.left,0,M.width,p),o.clear(o.DEPTH_BUFFER_BIT),this.render(R,d,t,!1,e)}o.disable(o.SCISSOR_TEST),e||this.check(),this.lastFrame={frame:d,display:{...t,view:{...t.view}}},this.houses.schedule(e),this.fence&&o.deleteSync(this.fence),this.submitted=performance.now(),this.fence=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0),o.flush(),this.windy&&!e&&this.epochs.every(g=>w[g.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Zt,80))}pick(t,e){if(!this.lastFrame)return;let{display:n,frame:o}=this.lastFrame,{canvas:i,gl:s}=this,r=x(Math.floor(t*i.width),0,i.width-1),f=x(Math.floor((1-e)*i.height),0,i.height-1),p=r<qn(i.width,n.layout,n.split,0).end?0:1,d=qn(i.width,n.layout,n.split,p);s.bindFramebuffer(s.FRAMEBUFFER,this.sample.buffer),s.viewport(d.left-r,-f,d.width,i.height),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT);let u=this.epochs[p];this.render(u,o,n,!0);let g=new Uint8Array(4);s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,g),s.bindFramebuffer(s.FRAMEBUFFER,null),this.check();let R=g[0]+g[1]*256+g[2]*65536,M=n.layout==="one"?n.active:p===0?"a":"b";return{row:R,index:u.index,side:M}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let t of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(t.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},Kt=24,Ho=(t,e)=>Math.floor(t/Kt)+1024*Math.floor(e/Kt),Jt=.34,Vo=9;function fn(t,e,n,o,i=Jt){let s=n-t,r=o-e,f=Math.min(1,Math.max(0,-(t*s+e*r)/Math.max(1e-6,s*s+r*r))),p=t+f*s,d=e+f*r;return p*p+d*d<i*i}function hs(t,e,n,o,i,s){let r=Math.cos(e[n+3]),f=Math.sin(e[n+3]),p=o*r+i*f,d=i*r-o*f,u=e[n+4],g=e[n+5],R=e[n+6],M=t.data;for(let E=0;E<M.length;E+=12){let S=M[E]*u-p,N=M[E+4]*u-p,L=M[E+8]*u-p;if(Math.max(S,N,L)<-Jt||Math.min(S,N,L)>Jt)continue;let O=M[E+1]*g-d,C=M[E+5]*g-d,j=M[E+9]*g-d;if(Math.max(O,C,j)<-Jt||Math.min(O,C,j)>Jt||Math.max(M[E+2],M[E+6],M[E+10])*R+p*e[n+7]<s+.22)continue;let q=S*C-N*O,ot=N*j-L*C,ut=L*O-S*j;if(q>0&&ot>0&&ut>0||q<0&&ot<0&&ut<0||fn(S,O,N,C)||fn(N,C,L,j)||fn(L,j,S,O))return!0}return!1}var us=class{constructor(t,e,n){this.world=t,this.epoch=e;for(let s of e.december?.barriers??n??[]){let[r,f,p,d,u]=s,g=Jt+u;for(let R=Math.floor((Math.min(f,d)-g)/Kt);R<=Math.floor((Math.max(f,d)+g)/Kt);R++)for(let M=Math.floor((Math.min(r,p)-g)/Kt);M<=Math.floor((Math.max(r,p)+g)/Kt);M++){let E=1024*R+M;this.fences.has(E)||this.fences.set(E,[]),this.fences.get(E).push(s)}}let o=e.positions,i=w[e.index];for(let s=1;s<=t.meta.count;s++){let r=s*16;if(i<o[r+11]||i>=o[r+15])continue;let f=W(s);if(f[6]==="navigation"||f[0]==="reed")continue;let p=t.forms.get(f[0]);if(!p)continue;let d=this.tree(f)?Math.max(Vo,Jt+.23*o[r+4]):p.radius*Math.max(o[r+4],o[r+5])+Jt,u=o[r],g=o[r+1];for(let R=Math.floor((g-d)/Kt);R<=Math.floor((g+d)/Kt);R++)for(let M=Math.floor((u-d)/Kt);M<=Math.floor((u+d)/Kt);M++){let E=1024*R+M,S=this.occupants.get(E)??[];S.push(s),this.occupants.set(E,S)}}}world;epoch;occupants=new Map;fences=new Map;tree(t){if(["garden-lime","orchard-apple","garden-spruce"].includes(t[0]))return!0;let e=t[6];return e==="tree"||e==="garden"||e==="grove"||e==="avenue"}free(t,e,n){let i=this.epoch.surface.level(t,e);if(i<=.18)return!1;for(let[r,f,p,d,u]of this.fences.get(Ho(t,e))??[])if(fn(r-t,f-e,p-t,d-e,Jt+u))return!1;let s=this.epoch.positions;for(let r of this.occupants.get(Ho(t,e))??[]){let f=r*16,p=W(r),d=t-s[f],u=e-s[f+1];if(this.tree(p)){if(d*d+u*u<Math.max(n,Jt+.23*s[f+4])**2)return!1;continue}let g=this.world.forms.get(p[0]);if(g&&hs(g,s,f,d,u,i-s[f+2]))return!1}return!0}},ps=class{constructor(t,e,n){this.epochs=e,this.obstacles=Array.from(new Set(e),o=>new us(t,o,n.get(o)?.street?.barriers))}epochs;obstacles;walkable(t,e,n=0){return this.obstacles.every(o=>o.free(t,e,n))}arrive(t){if(this.walkable(t.x,t.y))return t.tilt=-6,!0;let e=x(t.distance*.4,18,78);for(let n of[Math.min(Vo,e*.12),0])for(let o of[1,.68,1.35,.4]){let i=e*o;for(let s of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let r={...t,heading:t.heading+s};if(be(r,0,-i),!this.walkable(r.x,r.y,n))continue;let f={...r},p=0;for(;p<i*.54&&(be(f,0,1.5),!!this.walkable(f.x,f.y,n));)p+=1.5;if(!(p<i*.54))return Object.assign(t,r,{tilt:i>45?-15:-10}),!0}}return this.find(t)?(t.tilt=-4,!0):!1}find(t){if(this.walkable(t.x,t.y))return!0;for(let e=1;e<=180;e+=e<22?1:3){let n=Math.min(96,Math.ceil(e*5));for(let o=0;o<n;o++){let i={...t},s=o*Math.PI*2/n;if(be(i,e*Math.sin(s),-e*Math.cos(s)),this.walkable(i.x,i.y))return t.x=i.x,t.y=i.y,!0}}return!1}move(t,e,n){let o={...t};be(o,e,n);let i=Math.ceil(Math.hypot(e,n)/.22);if(!i)return;let s=(o.x-t.x)/i,r=(o.y-t.y)/i,f=(p,d)=>!this.walkable(p,d)||this.epochs.some(({surface:u})=>Math.abs(u.level(t.x,t.y)-u.level(p,d))>.25)?!1:(t.x=p,t.y=d,!0);for(let p=0;p<i&&!(!f(t.x+s,t.y+r)&&!(s&&f(t.x+s,t.y))&&(!r||!f(t.x,t.y+r)));p++);}},_t=a("city"),gt=a("city-map"),Yo=["one","side","curtain"],Ct,ht,Qt,G={view:{...Ne},layout:"one",split:50,selected:0,active:"b"},Xn,zt,re=0,dn=0,Wo=0,Be=0,Gn=0,Ko=0,hn=!1,un=!1,pn=!1,xt=!1,$e,qe=0;function jt(t="",e,n=!1){clearTimeout(Ko);let o=a("city-status");o.hidden=!t,o.toggleAttribute("data-blocking",n),a("city-message").textContent=t;let i=c("city-retry");i.hidden=!e,i.onclick=e??null}function Xe(){pn?jt("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{pn=!1,ht?.retry(),jt()}):jt()}function Ee(t){zt||!xt||(jt(t),Ko=window.setTimeout(Xe,2900))}function ms(t){pn=t,!zt&&xt&&Xe()}function Ge(){hn=!1,clearTimeout(Wo);let t=c("city-play");t.replaceChildren(P("play")),m(t,"Запустить смену лет")}function mn(){re=et[rt],an(G,re),document.querySelector("dialog[open]")||ve()}function Jo(t){t.set("mode","3d"),t.set("camera",on(G.view)),G.selected&&t.set("selected",String(G.selected)),G.layout!=="one"?t.set("view",G.layout):t.delete("view"),G.layout==="curtain"&&t.set("split",String(Math.round(G.split*10)/10)),a("city-pins").hidden&&t.set("labels","0"),G.night&&!c("city-night").hidden&&t.set("night","1")}function vn(){clearTimeout(dn),dn=0,zt&&(zt.abort(),zt=void 0,_t.setAttribute("aria-busy","false"),Xe())}function Bt(){Ge(),xt&&(vn(),$e(),an(G,et[rt]),re=et[rt])}function Hn(){xt=!1,Xn?.abort(),Xn=void 0,vn(),Ge(),$e(),cancelAnimationFrame(Be),Be=0,clearTimeout(Gn),un=!1,Qt=void 0,ht?.dispose(),ht=void 0,gt.width=gt.height=1;for(let t of["dates","renderer","view","selected"])delete gt.dataset[t];a("city-pins").replaceChildren(),pn=!1,jt()}function Vn(t){for(let e of _t.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))e.inert=!t}function ae(t){let e=new URLSearchParams;Jo(e),Hn(),Vn(!1),_t.setAttribute("aria-busy","false"),jt(t,()=>{Kn(e)},!0)}function vs(){_t.hidden||(qe++,Hn(),v(),_t.hidden=!0,delete k.dataset.city)}function bs(){Bt()}function Zt(){!xt||Be||document.hidden||(Be=requestAnimationFrame(()=>{if(Be=0,ht?.busy())return Zt();Qo()}))}function Qo(){if(!(!xt||!ht||!Ct||document.hidden))try{ht.draw(G,un),Ki(G,ht),Qi(G,Ct,ht,ti),gt.dataset.renderer="WebGL2",gt.dataset.gardens=ht.epochs.map(t=>t.gardens.join(" ")).join(","),gt.dataset.dates=ht.epochs.map(t=>w[t.index]).join(","),gt.dataset.view=on(G.view),gt.dataset.selected=String(G.selected)}catch{ae("Браузер прервал отрисовку карты. Повторите попытку.")}}function bn(){xt&&(It(G.view)||(Qt=void 0),un=!0,Zt(),clearTimeout(Gn),Gn=window.setTimeout(()=>{un=!1,Zt(),document.querySelector("dialog[open]")||ve()},145))}function Yn(t,e=!1){return!Ct||!ht?!1:(Qt=new ps(Ct,ht.epochs,ht.layers),(e?Qt.arrive(G.view):Qt.find(G.view))?(G.view.mode=t,Le(G.view,Ct.meta),!0):(Qt=void 0,!1))}function ys(t){if(!xt)return;let e=G.view;if(zt||Xe(),t==="map"||e.mode===t)$e(),Ue(e);else if(t==="fly")e.distance=It(e)?60:x(e.distance*.18,60,300),e.tilt=x(e.tilt,24,55),e.mode=t,Ee("Меняйте высоту стрелками справа или клавишами + и −.");else if(It(e))e.mode=t;else if(Yn(t,!0))Ee("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Ee("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}gt.focus({preventScroll:!0}),bn()}function gs(t){if(!t||!Ct||!ht)return;let e=ht.epochs[G.layout==="one"||rt==="a"?0:1];t=Lt(t,e.index)??t;let n=t*16,i=(Ct.forms.get(W(t)[0])?.radius??25)*Math.max(...e.positions.subarray(n+4,n+7)),s=gt.clientWidth/Math.max(1,gt.clientHeight)/(G.layout==="side"?2:1);G.view=Le({x:e.positions[n],y:e.positions[n+1],distance:x(i*3.25/Math.min(1,Math.max(.5,s)),55,1200),heading:-30,tilt:39,mode:"map"},Ct.meta),Qt=void 0}function Wn(t={}){return{dates:{...et},layout:G.layout,active:rt,selected:G.selected,...t}}function He(t){return Wn({dates:{...et,[rt]:t}})}function ws(){if(hn){if(et[rt]===D)return Ge();Wo=window.setTimeout(()=>{ce(He(et[rt]+1))},725)}}async function ce(t){let e=ht;if(!e)return!1;vn();let n=new AbortController;zt=n;let{dates:o}=t,i=t.layout==="one"?[o[t.active]]:[o.a,o.b],s=e.epochs.length===i.length&&e.epochs.every((r,f)=>r.index===i[f]);_t.setAttribute("aria-busy","true"),xt&&!s&&jt(`Загружаем ${i.map(r=>w[r]).join(" и ")}…`);try{s||await e.prepare(i,n.signal)}catch{if(zt!==n||ht!==e)return!1;if(n.abort(),zt=void 0,Ge(),_t.setAttribute("aria-busy","false"),!xt)throw new Error("Initial terrain unavailable");return mn(),jt("Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",()=>{ce(t)}),!1}if(zt!==n||ht!==e)return!1;zt=void 0;try{let r=!xt;Ce(w[o.a],w[o.b],t.active),G={...G,active:t.active,layout:t.layout,selected:t.selected},t.focus?gs(t.selected):s||(Qt=void 0);let f=!1;return It(G.view)&&!Qt&&!Yn(G.view.mode)&&($e(),Ue(G.view),f=!0),_t.setAttribute("aria-busy","false"),xt=!0,r&&Vn(!0),Xe(),mn(),Qo(),xt?(f&&Ee("Берег изменился. Камера поднялась над городом."),ws(),!0):!1}catch{return ae("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Ve(t,e=!1){if(!xt)return;Ge(),vn(),De(),re=x(t,0,D),an(G,re);let n=()=>{ce(He(re))};e?dn=window.setTimeout(n,90):n()}function Zo(t){Bt(),Ce(w[et.a],w[et.b],t),G.active=t,mn()}function ti(t,e,n){!ht||!xt||(Zo(n),t===oo&&w[e]===2026?(c("city-places").click(),a("winter-notes").open=!0):t>0&&Ct&&t<=Ct.meta.count?_e(t,e):(G.selected=0,ve(),Zt(),Ee("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function xs(t,e){if(!(!ht||!xt))try{let n=ht.pick(t,e);n&&ti(n.row,n.index,n.side)}catch{ae("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Kn(t){let e=h.city;if(!e)return!1;let n=++qe;_t.hidden||Hn(),k.dataset.city="true",_t.hidden=!1,_t.setAttribute("aria-busy","true");let o=Yo.find(d=>d===t.get("view"))??(t.has("compare")&&!t.has("mode")?"side":"one"),i=Number(t.get("split")??50),s=Number.isFinite(i)?x(i,0,100):50;G={layout:o,active:rt,split:s,night:t.get("night")==="1",selected:0,view:On(t.get("camera"),e,Nn(gt.clientWidth,gt.clientHeight))};let r=t.get("winter");w[et[rt]]===2026&&!t.has("camera")&&Object.hasOwn(h.december,r)&&(G.view=Bn(r,o));let f=t.get("labels")!=="0";T(c("city-names"),f),a("city-pins").hidden=!f,a("city-seam").hidden=!0,a("city-stick").hidden=!0,an(G,et[rt]),Vn(!1),v({save:Jo,stop:Bt,choose:Ve,inspect:(d,u)=>ce({...He(u),selected:d})}),jt("Открываем 3D-карту Ярославля…",void 0,!0);let p=new AbortController;Xn=p;try{if(!gt.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1}))return ae("3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."),!1;if(!window.isSecureContext||!crypto.subtle)return ae("Откройте атлас через HTTPS, на localhost или из автономного файла."),!1;let d=performance.now(),u=0,g=0,R=N=>{u+=N;let L=Math.floor(u/1e6);n!==qe||p.signal.aborted||L<=g||performance.now()-d<3500||(g=L,jt(`Загружаем 3D-карту… Получено ${L} МБ`,void 0,!0))},M=Ct??await Hi.load(p.signal,R);if(p.signal.aborted||n!==qe)return!1;Ct=M,ht=new ds(gt,M,Zt,ms);let E=Number(t.get("focus")??t.get("selected")),S=Number.isSafeInteger(E)&&E>0&&E<=e.count?E:0;return await ce(Wn({selected:S,focus:t.has("focus")}))}catch{return n===qe&&!p.signal.aborted&&(p.abort(),ae(h.offline?"Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком.":"Не удалось загрузить 3D-карту. Проверьте подключение и нажмите «Повторить».")),!1}}function As(t,e){if(l){Bt(),ce({...He(e),selected:t,focus:!0});return}let n={...et,[rt]:e};Ce(w[n.a],w[n.b],rt),Kn(new URLSearchParams({focus:String(t)}))}function Ms(){if(!h.city)return;c("city-guide").onclick=()=>Me("city-help"),c("city-search").onclick=()=>Ao(),c("city-dates").onclick=bo,c("city-prev").onclick=()=>Ve(re-1),c("city-next").onclick=()=>Ve(re+1),c("city-night").onclick=()=>{xt&&(Bt(),G.night=!G.night,mn(),Zt(),G.night&&Ee("Ночной вид условный. Фонари показаны на отдельных участках центра."))},c("city-names").onclick=()=>{let e=a("city-pins");e.hidden=!e.hidden,T(c("city-names"),!e.hidden),ve(),Zt()};for(let e of["a","b"])c(`city-${e}`).onclick=()=>{G.layout==="one"?bo():Zo(e)};for(let e of Yo)c(`city-${e}`).onclick=()=>{Bt(),ce(Wn({layout:e}))};let t=b("city-year");t.oninput=()=>Ve(t.valueAsNumber,!0),t.onchange=()=>{dn&&Ve(t.valueAsNumber)},c("city-play").onclick=()=>{if(hn)return Bt();Bt(),hn=!0;let e=c("city-play");e.replaceChildren(P("pause")),m(e,"Приостановить смену лет"),ce(He(et[rt]===D?0:et[rt]+1))},Wi((e,n=!1)=>{G.view=e,G.selected=0,n&&!Yn("walk")&&Ue(G.view),bn()},e=>{G.split=e,bn()}),$e=Vi(gt,{current:()=>ht&&xt?{renderer:ht,display:G,streets:Qt}:void 0,move:bn,travel:ys,exit:bs,pick:xs}),gt.addEventListener("webglcontextlost",e=>{e.preventDefault(),_t.hidden||ae("Графическая память недоступна. После восстановления нажмите «Повторить».")}),gt.addEventListener("webglcontextrestored",()=>{!_t.hidden&&!xt&&ae("Графика восстановлена. Сейчас можно открыть карту снова.")}),window.addEventListener("resize",Zt),document.addEventListener("visibilitychange",()=>{l&&(document.hidden?Bt():Zt())})}function ks(){let t=a("download");t.download="yaroslavl-centre.json.gz",t.href=Z("centre.json.gz"),U(a("bibliography"),Object.keys(h.sources));for(let e of document.querySelectorAll("dialog")){let n=e.querySelector(".close");n&&(n.onclick=()=>e.close()),e.addEventListener("click",o=>{if(o.target!==e)return;let i=e.getBoundingClientRect();(o.clientX<i.left||o.clientX>i.right||o.clientY<i.top||o.clientY>i.bottom)&&e.close()})}}var Jn=0,ei=Promise.resolve();async function ni(t){let e=++Jn;l?.stop(),De();let n=document.querySelectorAll("dialog[open]");if(n.length&&(ei=Promise.all(Array.from(n,g=>new Promise(R=>{g.addEventListener("close",()=>R(),{once:!0}),g.close()})))),await ei,e!==Jn)return;let o=new URLSearchParams(t);vs();let[i,s]=(o.get("compare")??"1010,2026").split(",").map(Number);Ce(i,s,o.get("active")==="a"?"a":"b");let r=o.get("garden"),f=Number(o.get("year"));if(!o.has("year")&&Object.hasOwn(h.december,o.get("winter"))&&(f=2026),r&&Object.hasOwn(h.landscape,r)){let[g,R]=h.landscape[r];(!w.includes(f)||f<g||f>=R)&&(f=w.find(M=>g<=M&&M<R)),o.set("camera",h.gardenFocus[r].camera.join(","))}w.includes(f)&&Ce(rt==="a"?f:w[et.a],rt==="b"?f:w[et.b],rt);let p=Kn(o);if(t==="roadmap"){Me("city-help");let g=a("roadmap");return g.open=!0,g.querySelector("summary").focus(),g.scrollIntoView(),p}if(!await p||e!==Jn)return;let d=o.get("object")??t,u=Object.hasOwn(h.sites,d)?h.sites[d].row:Number(d);Object.hasOwn(h.essays,d)?await fo(d):Number.isInteger(u)&&u>0&&u<=h.city.count&&await _e(u,w.includes(f)?$(f):et[rt],!w.includes(f))}function Es(){Ci(),ji(),Di(As),Ms(),ks(),window.addEventListener("hashchange",t=>{ni(new URL(t.newURL).hash.slice(1))}),ni(location.hash.slice(1))}Es()})();})();
