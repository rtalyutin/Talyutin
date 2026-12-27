"use strict";(()=>{var Go=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function de(r,l){let s=Math.imul(r+141,374761393)^Math.imul(l+735,668265263);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}var bo=(r,l,s)=>r+(l-r)*s,Vo=r=>r-Math.floor(r),dr=r=>Math.max(0,Math.min(1,r));function ye(r){let l=dr(r);return l*l*(3-2*l)}function Qt(r,l,s,i=s){let b=r*s,g=l*i,y=Math.floor(b),A=Math.floor(g),m=y&s-1,k=A&i-1,u=y+1&s-1,h=A+1&i-1,c=ye(b-y),x=ye(g-A);return bo(bo(de(m,k),de(u,k),c),bo(de(m,h),de(u,h),c),x)-.5}var ur=Math.PI*2;function pr(r,l,s){let i=Qt(l,s,4),b=Qt(l,s,32),g=Qt(l,s,128),y=Qt(l,s,256),A=Math.max(0,-g-.17)*3,m=.13*g+.12*y-.15*A,k=1+m+.1*b,u=7e-4*g+6e-4*y,h;if(r==="brick"||r==="paving"){let c=r==="paving",x=c?18:16,R=c?12:8,T=s*x+(c?.11:.026)*b,S=Math.floor(T),O=(S+x)%x,N=l*R+O%2*.5+(c?.47:.09)*de(O,0)+(c?.12:.025)*b,G=de((Math.floor(N)+R)%R,O),C=Math.abs(Vo(N)-.5),B=Math.abs(Vo(T)-.5),D=Math.min((.5-C)*(c?1.5:3.1),.5-B)-.054*A,U=ye((D-.014)/(c?.15:.083)),Y=(.5-C*C-B*B)*U;u+=(c?.011:.0045)*U+(c?.014:.002)*Y+.0017*b,k*=bo(c?.61:1.26,.98+.32*(G-.5)+.1*i,U),h=bo(.94,c?.59:.77,U)+.13*g}else if(r==="timber"){let c=Math.floor(s*8),x=Vo(s*8),R=Vo(l+de(c,8))-.5,T=x-.26-.48*de(c,2),S=Math.exp(-R*R*790-T*T*29),O=Qt(l,s,4,16)+S*T*2.7,N=s+.012*O,G=Qt(l,N,8,128),C=Math.sin(ur*(N*64+.46*Qt(l,N,4,32))),B=ye((Qt(l,N,8,256)-.25)*6),D=ye(Math.min(x,1-x)*12);u+=.004*D+.009*Math.sin(Math.PI*x)+.0016*G-.001*B-.002*S,k=(.97+.25*(de(c,3)-.5)+.24*G+.054*C-.26*B-.19*S+.4*m)*(.56+.44*D),h=.73+.1*G+.16*B}else if(r==="plaster"){let c=Qt(l,s,8)+.53*b+.2*g,x=ye((-c-.31)*7);u+=.0013*b+.002*i-.0013*x,k=1+.63*m+.08*c+.065*i-.105*x,h=.82+.08*b+.09*x}else if(r==="stone"){let c=Qt(l+.043*b,s+.04*i,8,16),x=ye((.048-Math.abs(c+.12))*20);u+=.0023*b+.002*c-.0013*A,k+=.21*c+.12*i-.08*x-.09*A,h=.72+.21*b+.14*A}else{let c=Qt(l,s,64),x=ye((c+.27*g-.17)*5);u+=.006*b+.002*c+.005*x,k+=.25*b+.25*i+.21*c+.14*x-.11*A,h=.91-.24*x+.07*b}return[k,u,h]}async function js(r,l){let s=performance.now(),i=r*r,b=new Uint8ClampedArray(i*Go.length*4),g=new Float32Array(i);for(let[y,[A,m,k]]of Go.entries()){let u=y*i;for(let h=0;h<i;h++){(h&2047)===0&&(l?.throwIfAborted(),performance.now()-s>6&&(await(globalThis.scheduler?.yield?.()??new Promise(T=>setTimeout(T,0))),s=performance.now()));let[c,x,R]=pr(A,(h%r+.5)/r,(Math.floor(h/r)+.5)/r);g[h]=x,b[4*(u+h)]=c*127.5,b[4*(u+h)+3]=R*255}for(let h=0;h<i;h++){let c=h%r,x=g[c+1===r?h+1-r:h+1]-g[c?h-1:h+r-1],R=g[(h+r)%i]-g[(h+i-r)%i];b[4*(u+h)+1]=128+x*r*63.5/m,b[4*(u+h)+2]=128+R*r*63.5/k}}return new Uint8Array(b.buffer)}function mr(r,l,s){let i=l?128:256,b=r.createTexture(),g=r.TEXTURE_2D_ARRAY;r.activeTexture(r.TEXTURE7),r.bindTexture(g,b),r.texImage3D(g,0,r.RGBA8,i,i,Go.length,0,r.RGBA,r.UNSIGNED_BYTE,s),r.generateMipmap(g),r.texParameteri(g,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(g,r.TEXTURE_MAG_FILTER,r.LINEAR);let y=r.getExtension("EXT_texture_filter_anisotropic");return y&&!l&&r.texParameterf(g,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),b}function vr(r){function l(s){return Object.entries(r).filter(([,b])=>b===s).map(([b])=>"rgb=="+Number.parseInt(b.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${l("plaster")}))return 2;
 if(k==0&&(${l("stone")}))return 3;
 return -1;
}`}var Fn=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${Go.map(([,r,l])=>"vec2("+r+","+l+")").join(",")});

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
`;function qs(r,l,s,i,b,g){let{objectVertex:y,objectFragment:A,landVertex:m,landFragment:k}=s,u=R=>R.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),h=u(y).replace("// HISTORICAL_CLASSIFIER",vr(i)),c={};for(let[R,T,S]of[["objects",h,A],["land",m,k]])c[R]=new l(r,T,u(S));let x=mr(r,b,g);return{...c,bind(R,T){r.uniform1i(R.at("moving"),Number(T)),r.activeTexture(r.TEXTURE7),r.bindTexture(r.TEXTURE_2D_ARRAY,x),r.uniform1i(R.at("finishes"),7),r.uniform1f(R.at("detailRange"),b?45:100)},dispose(){r.deleteTexture(x);for(let R of Object.values(c))r.deleteProgram(R.program)}}}var Sn={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},br=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],yr=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function In(r,l,s){let i=[],b=[],g={routes:i,posts:b};if(r>=1930)return g;function y(A,m,k,u,h=0){i.push({key:A,material:Sn[m],width:k,points:u,taper:h})}for(let A of l)if(yr.has(A))for(let[m,k,u]of s.gardens[A].ways)A==="green-ilyinsky"&&u!==s.gardens[A].ways[0][2]||y(A,A==="green-ruins"?"works":m,k,u);return r>=1900&&(y("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),r>=1902&&y("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),r>=1905&&r<1918&&y("volga","promenade",6.8,[[374.7,480],[354,531]],3),r>=1902&&l.includes("green-lyceum")&&(y("portico","sand",4.6,[[718,-319],[728,-318],[733,-314],[740,-307]],3),y("frontage","sand",4.2,[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]],2),y("entrance","sand",2.9,[[739.9,-306.32],[745.4,-309.8]]),y("margin","verge",3.1,[[734.5,-323.01],[742.48,-310.31]],1.3),y("margin","verge",3.1,[[744.6,-306.92],[750.98,-296.77]],1.3),b.push([738.12,-317.25,"lantern"])),r>=1909&&r<1918&&(b.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),r>=1910&&b.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),g}var Zt=64,Lt=2,Vt=Zt*Lt+2,Be=Vt*Vt*4,Bs=(r,l)=>r+16+(l+16)*32,gr=r=>Math.min(1,Math.max(0,r)),_n=(r,l)=>4*(1+r+Vt*(1+l));function xr(r,l){let s=new Uint8Array(1024),i=1;function b(k,u){let h=Math.floor(k/Zt),c=Math.floor(u/Zt);if(Math.abs(h+.5)>=16||Math.abs(c+.5)>=16)throw new RangeError("street atlas bounds");let x=Bs(h,c);s[x]||(s[x]=i++)}let g=[];for(let k of r){let{points:u,width:h}=k,c=0;for(let x=1;x<u.length;x++){let[R,T]=u[x-1],[S,O]=u[x],N=S-R,G=O-T,C=Math.hypot(N,G);if(!C)continue;g.push({route:k,x:R,y:T,dx:N/C,dy:G/C,start:c,length:C});let B=h/2+2,D=Math.ceil(C/8);for(let U=0;U<=D;U++){let Y=R+N*U/D,J=T+G*U/D;for(let tt of[-B-4,B+4])for(let K of[-B-4,B+4])b(Y+tt,J+K)}c+=C}k.length=c}for(let{x:k,y:u}of l)for(let h of[-18,18])for(let c of[-18,18])b(k+h,u+c);if(i>255)throw new RangeError("street atlas capacity");let y=new Uint8Array(i*Be),A=[];for(let k=0;k<1024;k++){let u=s[k];if(!u)continue;let h=k%32,c=Math.floor(k/32);y[4*(h+c*Vt)]=u,A.push({x:(h-16)*Zt,y:(c-16)*Zt,offset:u*Be,blocks:new Uint8Array(Vt*Vt)})}function m(k,u){let h=Math.floor(k/Zt),c=Math.floor(u/Zt);if(h<-16||h>=16||c<-16||c>=16)return 0;let x=s[Bs(h,c)];return x?x*Be+_n(Math.floor(Lt*(k-h*Zt)),Math.floor(Lt*(u-c*Zt))):0}return{data:y,pages:A,segments:g,locate:m,count:i}}function wr({data:r,pages:l,segments:s}){for(let{x:i,y:b,dx:g,dy:y,length:A,start:m,route:k}of s){let{width:u,taper:h,material:c}=k,x=u*.5+1;for(let R of l){let T=i-R.x,S=b-R.y,O=Math.max(-1,Math.floor((T+Math.min(0,g*A)-x)*Lt)),N=Math.max(-1,Math.floor((S+Math.min(0,y*A)-x)*Lt)),G=Math.min(Vt-2,Math.ceil((T+Math.max(0,g*A)+x)*Lt)),C=Math.min(Vt-2,Math.ceil((S+Math.max(0,y*A)+x)*Lt));if(!(G<O||C<N))for(let B=N;B<=C;B++)for(let D=O;D<=G;D++){let U=(D+.5)/Lt-T,Y=(B+.5)/Lt-S,J=Math.min(A,Math.max(0,U*g+Y*y)),tt=Math.hypot(U-J*g,Y-J*y);if(tt>=x)continue;let K=h?gr(Math.min(m+J,k.length-m-J)/h):1,W=R.offset+_n(D,B);K*(x-tt)<=r[W]*r[W+1]/7650||(r[W]=Math.round((x-tt)*30),r[W+1]=Math.round(K*255),r[W+2]=Math.max(0,Math.round((c===Sn.promenade?4+y*U-g*Y:tt)*28)),r[W+3]=c)}}}}function Mr({data:r,bottom:l}){let s=1/0,i=-1/0,b=1/0,g=-1/0,y=Math.max(1,l+.65);for(let m=0;m<r.length;m+=4)r[m+2]>y||(s=Math.min(s,r[m]),i=Math.max(i,r[m]),b=Math.min(b,r[m+1]),g=Math.max(g,r[m+1]));if(s>i)return[];if(Math.max(i-s,g-b)<55||Math.min(i-s,g-b)<3)return[[s,b,i,g]];let A=[];for(let m=0;m<r.length;m+=12)Math.min(r[m+2],r[m+6],r[m+10])>y||A.push([Math.min(r[m],r[m+4],r[m+8]),Math.min(r[m+1],r[m+5],r[m+9]),Math.max(r[m],r[m+4],r[m+8]),Math.max(r[m+1],r[m+5],r[m+9])]);return A}function kr(r,l,s,i,b,g,y,A,m){for(let[k,u,h,c]of A){let x=(k+h)*.5*g,R=(u+c)*.5*y,T=l-r.x+i*x-b*R,S=s-r.y+b*x+i*R,O=(h-k)*.5*g+.21,N=(c-u)*.5*y+.21,G=Math.abs(i)*O+Math.abs(b)*N,C=Math.abs(b)*O+Math.abs(i)*N,B=Math.max(-1,Math.floor((T-G)*Lt)),D=Math.min(Vt-2,Math.ceil((T+G)*Lt)),U=Math.max(-1,Math.floor((S-C)*Lt)),Y=Math.min(Vt-2,Math.ceil((S+C)*Lt));if(!(D<B||Y<U))for(let J=U;J<=Y;J++)for(let tt=B;tt<=D;tt++){let K=(tt+.5)/Lt-T,W=(J+.5)/Lt-S;if(Math.abs(K*i+W*b)>O||Math.abs(W*i-K*b)>N)continue;let q=_n(tt,J)/4;r.blocks[q]=Math.max(r.blocks[q],m)}}}function Ar({meta:r,forms:l},s,i,b,g,y){let A=s.positions,m=new Map;if(g.pages.length){for(let k=1;k<=r.count;k++){let u=k*16;if(i<A[u+11]||i>=A[u+15])continue;let h=A[u],c=A[u+1],x=b(k),R=x[0],T=l.get(R);if(!T||x[6]==="navigation"||R==="reed")continue;if(R==="park-light"&&h>=-300&&h<=-210&&c>=280&&c<=510){(i>=1909&&i<1918||i>=1924&&i<1930)&&y.push({x:h,y:c,z:A[u+2]+3.85*A[u+6],type:"existing",id:k});continue}let S=A[u+4],O=A[u+5],N=T.radius*Math.max(S,O)+1;if(!(h+N<-1024||h-N>1024||c+N<-1024||c-N>1024)){for(let G of g.pages)if(!(h+N<G.x||c+N<G.y||h-N>G.x+Zt||c-N>G.y+Zt)){if(!m.has(R)){let C=["tree","garden","grove","avenue"].includes(x[6])||["garden-lime","orchard-apple","garden-spruce"].includes(R);m.set(R,C?[[-.24,-.24,.24,.24]]:Mr(T))}kr(G,h,c,Math.cos(A[u+3]),Math.sin(A[u+3]),S,O,m.get(R),T.top*A[u+6]>1.8?2:1)}}}for(let{offset:k,blocks:u}of g.pages)for(let h=0;h<u.length;h++)u[h]&&(g.data[k+4*h+1]=0)}}function Er(r,l){let s=[];for(let b of r.pages)s[b.offset/Be]=b.blocks;function i(b,g){let y=r.locate(b,g);return y&&s[Math.floor(y/Be)][y%Be/4]===2}for(let b=0;b<l.length;b++){let g=l[b],y=32+b;g.row=y;for(let A=-1;A<=128;A++){let m=(A+.5)*Math.PI/64,k=Math.cos(m),u=Math.sin(m),h=.25;for(;h<16&&!i(g.x+h*k,g.y+h*u);)h+=.25;r.data[4*(A+1+y*Vt)]=Math.round(h*255/16)}}}function $s(r,l,s,i){let{routes:b,posts:g}=In(s,l.gardens,r.plan),y=g.map(([x,R,T])=>({x,y:R,z:l.surface.level(x,R)+(T==="arc"?5.15:3.45),type:T})),A=xr(b,y);wr(A),Ar(r,l,s,i,A,y),Er(A,y);let{data:m,count:k,locate:u}=A;function h(x,R){let T=u(x,R);if(!(!T||m[T]<=17||m[T+1]<=35)){if(m[T+3]!==Sn.verge||g.some(([S,O])=>(S-x)**2+(O-R)**2<.32**2))return"sealed";if(m[T]>32&&m[T+1]>94)return"yard"}}let c=br.filter(([x])=>b.some(R=>R.key===x));return{data:m,count:k,side:Vt,lights:y,habitat:h,locate:u,visits:c}}function Tr(r){let l=r*r,s=new Uint8ClampedArray(l*4),i=new Float32Array(l),b=7721,g=()=>(b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296),y=14,A=16,m=Array.from({length:y*A},()=>[.14+.72*g(),.14+.72*g(),g()]);for(let u=0;u<r;u++)for(let h=0;h<r;h++){let c=(h+.5)/r*y,x=(u+.5)/r*A,R=Math.floor(c),T=Math.floor(x),S=1/0,O=1/0,N=0;for(let tt=T-1;tt<=T+1;tt++)for(let K=R-1;K<=R+1;K++){let[W,q,X]=m[(K+y)%y+(tt+A)%A*y],H=(c-K-W)**2+(x-tt-q)**2;H<S?(O=S,S=H,N=X):H<O&&(O=H)}let G=Math.sqrt(S),C=Math.sqrt(O)-G,B=.49+.19*N,D=Math.min(1,Math.max(0,Math.min(C*.61-.012,B-G)*5.15)),U=D*(2-D),Y=g()-.5,J=u*r+h;i[J]=.0017*Y+(.012+.012*N)*U*(1-.77*S),s[J*4]=128*(.69+U*(.205+.405*N-.113*S)+.18*Y),s[J*4+3]=255*(.96-U*(.12+.21*N)+.054*Y)}let k=127*r/(2*2.56);for(let u=0;u<r;u++)for(let h=0;h<r;h++){let c=u*r+h;s[c*4+1]=128+(i[u*r+(h+1)%r]-i[u*r+(h+r-1)%r])*k,s[c*4+2]=128+(i[(u+1)%r*r+h]-i[(u+r-1)%r*r+h])*k}return new Uint8Array(s.buffer)}function Xs(r,l){let s=r.createTexture(),i=l?128:256;r.bindTexture(r.TEXTURE_2D,s),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,i,i,0,r.RGBA,r.UNSIGNED_BYTE,Tr(i)),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR);let b=r.getExtension("EXT_texture_filter_anisotropic");return b&&r.texParameterf(r.TEXTURE_2D,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l?2:4,r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),r.generateMipmap(r.TEXTURE_2D),s}var Vs=`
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
`;var yo=6,Hs=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,$e=Hs+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${yo}];
uniform vec2 lampGainId[${yo}];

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
`;function Rr(r){let l=[],s=0,i=(A,m,k)=>[Math.cos(A)*m,Math.sin(A)*m,k];function b(A,m,k,u){let h=m[0]-A[0],c=m[1]-A[1],x=m[2]-A[2],R=k[0]-A[0],T=k[1]-A[1],S=k[2]-A[2],O=c*S-x*T,N=x*R-h*S,G=h*T-c*R,C=Math.max(1e-8,Math.hypot(O,N,G));for(let B of[A,m,k])l.push(...B,O/C,N/C,G/C,u)}function g(A,m,k,u=0,h=10){for(let c=0;c<h;c++){let x=Math.PI*2*c/h+.33,R=Math.PI*2*(c+1)/h+.33,T=i(x,A,s),S=i(R,A,s),O=i(R,m,k),N=i(x,m,k);b(T,S,O,u),b(T,O,N,u)}s=k}s=-.24;let y=r?5.15:3.45;if(g(.178,.178,.12,1),g(.178,.122,.175),g(.122,.103,.55),g(.103,.117,.59,1),g(.117,.075,.66),g(.075,.049,y-.57),g(.052,.081,y-.52,1),g(.081,.071,y-.45),g(.071,.149,y-.27),r)g(.148,.173,y-.195,1),g(.173,.238,y-.073,2),g(.238,.21,y+.13,2),g(.21,.139,y+.216,2),g(.139,.337,y+.24),g(.337,.099,y+.37);else{g(.14,.221,y-.228,1,4),g(.221,.214,y-.2,0,4);let A=s;g(.207,.297,y+.218,2,4);for(let m=0;m<4;m++){let k=Math.PI*.5*m+.33,u=i(k-.075,.224,A),h=i(k+.075,.224,A),c=i(k+.058,.312,s),x=i(k-.058,.312,s);b(u,h,c,0),b(u,c,x,0)}g(.31,.323,y+.25,1,4),g(.323,.35,y+.272,0,4),g(.35,.073,y+.438,0,4)}return g(.082,.068,s+.068,1),g(.068,0,s+.103),new Float32Array(l)}var Ys=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,Fr=Ys+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,Sr=`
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
`,Ir=`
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
`,_r=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function Ws(r,l,s,{header:i,lens:b,skyVertex:g,shadowLight:y,depthFragment:A}){let m=new l(r,i+b+Ys+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",A),k=new l(r,i+b+Fr,i+b+y+Sr),u=new l(r,i+b+Ir,i+_r),h=new l(r,g,i+Hs+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),c=Xs(r,s),x=new Map;function R(T){if(!x.has(T)){let S=Rr(T==="arc"),O=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,O),r.bufferData(r.ARRAY_BUFFER,S,r.STATIC_DRAW),x.set(T,{buffer:O,vertices:S.length/7})}return x.get(T)}return{compact:s,mesh:R,paving:c,depth:m,posts:k,glow:u,sky:h,dispose(){r.deleteTexture(c);for(let{buffer:T}of x.values())r.deleteBuffer(T);for(let T of[m,k,u,h])r.deleteProgram(T.program)}}}function Gs(r,l,s){let i=r.createVertexArray(),b=r.createBuffer();if(r.bindVertexArray(i),l){r.bindBuffer(r.ARRAY_BUFFER,l.buffer);for(let g=0;g<3;g++)r.enableVertexAttribArray(g),r.vertexAttribPointer(g,g===2?1:3,r.FLOAT,!1,28,g*12)}return r.bindBuffer(r.ARRAY_BUFFER,b),r.bufferData(r.ARRAY_BUFFER,new Float32Array(s),r.STATIC_DRAW),r.enableVertexAttribArray(3),r.vertexAttribPointer(3,4,r.FLOAT,!1,16,0),r.vertexAttribDivisor(3,1),r.bindVertexArray(null),{draw(){r.bindVertexArray(i),r.drawArraysInstanced(r.TRIANGLES,0,l?.vertices??6,s.length/4),r.bindVertexArray(null)},dispose(){r.deleteVertexArray(i),r.deleteBuffer(b)}}}var Ho=class{constructor(l,s,i,b,g,y){this.gl=l,this.programs=s;let{data:A,count:m,side:k,lights:u,habitat:h,visits:c}=$s(i,b,g,y);this.visits=c,this.habitat=h,this.lights=u,this.barriers=u.filter(R=>!R.id).map(({x:R,y:T})=>[R,T,R,T,.15]),this.field=l.createTexture();let x=l.TEXTURE_2D_ARRAY;l.bindTexture(x,this.field),l.texImage3D(x,0,l.RGBA8,k,k,m,0,l.RGBA,l.UNSIGNED_BYTE,A),l.texParameteri(x,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(x,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(x,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(x,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),this.groups=new Map;for(let R of["lantern","arc"]){let T=u.filter(S=>S.type===R).flatMap(({x:S,y:O})=>[S,O,b.surface.level(S,O),0]);T.length&&this.groups.set(R,Gs(l,s.mesh(R),T))}u.length&&(this.halo=Gs(l,null,u.flatMap(({x:R,y:T,z:S,type:O})=>[R,T,S,+(O==="lantern")])))}pools=new Float32Array(yo*4);gains=new Float32Array(yo*2);prepare(l,s){if(this.night=s,this.active=0,!s||!this.lights.length)return;let[i,b,g]=l.eye,y=this.programs.compact?70:120,A=this.lights.map(m=>({...m,d:Math.hypot(i-m.x,b-m.y,g-m.z)})).filter(m=>m.d<y).sort((m,k)=>m.d-k.d).slice(0,this.programs.compact?4:yo);for(let m of A){let k=this.active++;this.pools.set([m.x,m.y,m.z,m.type==="lantern"?-m.row:m.row],k*4),this.gains.set([Math.min(1,(y-m.d)/(y*.32)),m.id??0],k*2)}}bind(l,s=!1){let i=this.gl;i.uniform1i(l.at("nocturne"),Number(this.night)),i.uniform1i(l.at("litCount"),this.active),this.active&&(i.uniform4fv(l.at("pools[0]"),this.pools),i.uniform2fv(l.at("lampGainId[0]"),this.gains)),i.activeTexture(i.TEXTURE8),i.bindTexture(i.TEXTURE_2D_ARRAY,this.field),i.uniform1i(l.at("blocks"),8),s&&l.sampler("roundStone",9,this.programs.paving)}draw(l,s,i=!1){if(!this.lights.length)return;let b=this.gl,g=i?this.programs.depth:this.programs.posts;g.use(l,s.centre,s.span),i||(b.uniform1i(g.at("nocturne"),Number(this.night)),g.sampler("shade",3,s.shadows.depth));for(let[y,A]of this.groups)i||b.uniform1i(g.at("electric"),+(y==="arc")),A.draw()}glow(l,s){if(!this.night||!this.halo)return;let i=this.gl;this.programs.glow.use(l,s.centre,s.span),i.depthMask(!1),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),this.halo.draw(),i.blendFunc(i.ONE,i.ZERO),i.disable(i.BLEND),i.depthMask(!0)}dispose(){this.gl.deleteTexture(this.field),this.halo?.dispose();for(let l of this.groups.values())l.dispose()}};var _e=Math.PI,Wo=2*_e,zn=2.39996323,ue=3;function Xe(r){let l=Math.imul(r^r>>>16,73244475);return l=Math.imul(l^l>>>16,73244475),((l^l>>>16)>>>0)/4294967296}function ze(r){let l=r|0;return()=>(l^=l<<13,l^=l>>>17,l^=l<<5,(l>>>0)/4294967296)}var gt=(r,l)=>r.map((s,i)=>s+l[i]),Gt=(r,l)=>r.map(s=>s*l),oe=(r,l,s)=>r.map((i,b)=>i+(l[b]-i)*s),te=(r,l)=>r.map((s,i)=>s-l[i]),Yo=([r,l,s],[i,b,g])=>[l*g-s*b,s*i-r*g,r*b-l*i],ee=r=>Gt(r,1/Math.max(1e-4,Math.hypot(...r))),kt=(r,l,s)=>[Math.cos(r)*l,Math.sin(r)*l,s],go=[0,0,1],De={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},ge=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function Ve(r,l){let[s,i,b,g,y]=De[r],A=ze(83409+l*2307+r.charCodeAt(0)*161),m=(q,X)=>q+(X-q)*A(),k=r==="hanging",u=r==="slender",h=r==="spire",c=r==="open",x=r==="fruit",R=r==="thicket",T=b*(.85+.13*l),S=g*(.94+.087*l),O=[],N=[];function G(q,X,H){O.push({points:q,radii:X,order:H})}function C(q,X,H,it,et){let ot=[],lt=h?4:6;for(let Z=0;Z<lt;Z++){let vt=Z%2===0?1:-1,ut=Z===0?0:vt*m(.44,1.69)*(1+Z*.08),xt=it+(Z===0?.1:m(-.89,.74)),Rt=H*m(.66,1.14)*(Z>3?.78:1),ht=kt(X+ut,Math.cos(xt)*Rt,Math.sin(xt)*Rt),At=kt(X+ut+_e/2,1,0),wt=Z===0?m(-.28,.28):vt*m(.15,1.12),Ct=gt(Gt(At,Math.cos(wt)),Gt(ee(Yo(ht,At)),Math.sin(wt)));ot.push({forward:ht,across:Gt(Ct,Rt*m(.455,.689)),bend:Rt*(et+m(.08,.31)),tile:A()>.5?1:0,gain:m(.8,1.15)})}N.push({p:q,sprays:ot})}let B=m(0,Wo),D=m(.07,.22)*i*(h?.38:1),U=q=>{let X=Math.max(0,q/s);return gt(kt(B,D*X,q),kt(B+1.97,i*(x?.096:.057)*Math.sin(9*X+l)*Math.min(1,X*3.9),0))},Y=q=>S*Math.pow(Math.max(.001,1-q),.76),J=h?.995:c?.891:r==="fruit"?.665:.823,tt=[-.62,0,.11,Math.min(.44,.76*T*s),T*s];for(let q=1;q<=7;q++)tt.push(s*(T+(J-T)*q/7));let K=tt.map(U),W=q=>{let X=tt.findIndex(H=>H>=q);return X<1?X<0?K.at(-1):K[0]:oe(K[X-1],K[X],(q-tt[X-1])/(tt[X]-tt[X-1]))};G(K,tt.map((q,X)=>X<4?S*[1.39,1.57,1.3,1.065][X]:Y(q/s/J)),0);for(let q=0;q<6;q++){let X=B+q*zn,H=S*m(1.8,2.45);G([gt(U(.23),kt(X,S*.54,m(.04,.27))),kt(X,H*.53,.09),kt(X,H,-.1)],[S*.53,S*.43,.014],1)}if(h||c){for(let q=0;q<y;q++){let X=q/y,H=h?6:5;for(let it=0;it<H;it++){let et=s*(T+(J-T)*X)+m(-.023,.023)*s,ot=B+zn*q+Wo*it/H+m(-.24,.24),lt=i*m(.61,.87)*(h?1-.89*X:.96-.42*X*X),Z=W(et),vt=s*(h?-.006-.031*Math.min(1,X*5)+.055*X:m(.05,.115)),ut=gt(Z,kt(ot-.12,lt*.48,vt*.47-(h?.31:.12))),xt=gt(Z,kt(ot,lt,vt));G([Z,ut,xt],[.063*(1-.64*X),.031,.006],2);let Rt=i*(h?.36:.426)*(1-.57*X);C(oe(ut,xt,.43),ot,Rt,h?.14:.53,h?.23:.04),X<.87&&C(ut,ot+m(-.6,.6),Rt*.93,h?-.24:.24,.16)}}C(W(s*(J-.046)),B,i*.24,1.34,0)}else for(let q=0;q<y;q++){let X=q/(y-1),H=B+zn*q+m(-.37,.37),it=s*(T+X*(J-T)*.94),et=s*(T+(R?.24:.182)+X*(.896-T-(R?.24:.182))+m(-.057,.057)),ot=i*m(.615,.8)*(1-(x?.61:.81)*Math.pow(X,x?2.85:3.45)),lt=W(it),Z=gt(U(et),kt(H,ot,0)),vt=m(-.184,.184)*ot,ut=gt(oe(lt,Z,.29),kt(H+_e/2,vt*.68,m(-.052,.168)*ot)),xt=gt(oe(lt,Z,.62),kt(H+_e/2,vt,m(-.12,.16)*ot)),Rt=Math.min(S*m(.46,.663)*(1-.57*X),.775*Y(it/s/J));G([lt,ut,xt,Z],[Rt,Rt*.77,Rt*.46,.016],2);let ht=i*(u?.443:x?.371:.34)*m(.86,1.15),At=k?-.81:u?-.18:X*.65-.02;C(Z,H,ht,At,k?.39:.1);for(let wt=0;wt<4;wt++){let Ct=wt===0?ut:wt===1?xt:oe(xt,Z,wt===2?.39:.74),Nt=H+(wt%2?1:-1)*m(.63,1.38),Bt=s*(wt<2?m(.069,.157):m(-.028,.086))*(1-.53*X),He=gt(Ct,kt(Nt,i*m(.17,.319)*(1-.46*X),Bt)),Ye=gt(oe(Ct,He,.49),kt(Nt+.93,ht*.097,m(-.115,.116)));if(G([Ct,Ye,He],[Rt*(wt<2?.47:.27),Rt*.177,.008],3),C(He,Nt,ht*m(.77,1.17),At+m(-.51,.42),k?.47:.13),wt%2===0||!R&&wt===1){let We=gt(Ye,kt(H-.44,ht*.534,ht*.21));G([Ye,We],[.022,.007],4),C(We,H-.44,ht*.84,At+.39,.13)}}}return{name:r,h:s,r:i,branch:O,shoots:N,spruce:h,pine:c,narrow:u,droop:k,thicket:R}}function Ko(r,l){let{h:s,r:i,narrow:b,spruce:g,pine:y,droop:A,branch:m,shoots:k}=r,u=[],h=[];function c(C,B,D,U,Y,J,tt){let K=u.length/11;return u.push(...C,...B,D,U,Y,J,tt),K}function x(C,B,D,U){h.push(C,B,D,B,U,D)}function R({points:C,radii:B,order:D}){let U=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][l][D];if(!U)return;if(l===0&&(D===0||D===2||D===3)){let q=[],X=[];for(let H=0;H<C.length;H++)if(H>0&&H+1<C.length&&(D!==0||H>2))for(let it of[-.23,0,.23]){let et=it>0?H+1:H-1,ot=oe(C[H-1],C[H+1],.5),lt=te(ot,C[H]),Z=Math.min(.139,.68*B[H]/Math.max(.001,Math.hypot(...lt)));q.push(it===0?gt(C[H],Gt(lt,Z)):oe(C[H],C[et],Math.abs(it))),X.push(it===0?B[H]*(D===0?1.029:1.103):B[H]*.77+B[et]*.23)}else q.push(C[H]),X.push(B[H]),H===0&&D===2&&(q.push(oe(C[0],C[1],.16)),X.push(B[0]*1.073));C=q,B=X}let Y=C.map((q,X)=>X).filter(q=>l===0||q===0||q===C.length-1||(D===0?q===3||q>=4&&(q-4)%l===0:l===1&&q===2)),J,tt,K=0,W=Math.max(1,Math.round(Wo*B[0]/1.25));for(let[q,X]of Y.entries()){let H=ee(te(C[Y[Math.min(q+1,Y.length-1)]],C[Y[Math.max(0,q-1)]]));J||(J=Math.abs(H[2])>.85?[0,1,0]:go);let it=ee(Yo(H,J));J=ee(Yo(it,H)),q&&(K+=Math.hypot(...te(C[X],C[Y[q-1]])));let et=u.length/11;for(let ot=0;ot<=U;ot++){let lt=Wo*ot/U,Z=gt(Gt(J,Math.cos(lt)),Gt(it,Math.sin(lt))),vt=D===0?1+(.036+.127*Math.max(0,1-Math.abs(C[X][2])*1.67))*Math.sin(lt*5+X*.27):1,ut=gt(C[X],Gt(Z,B[X]*vt)),xt=Z;if(D===2&&K<B[0]*3.4){let Rt=ee([ut[0]-C[0][0],ut[1]-C[0][1],0]),ht=Math.min(1,Math.max(0,(K/B[0]-.88)/2.52));xt=ee(oe(Rt,Z,.12+.88*ht*ht*(3-2*ht)))}c(ut,xt,W*ot/U,K*.532,b?1:0,.79+.17*Math.min(1,Math.max(0,ut[2])),0),q&&ot&&x(tt+ot-1,tt+ot,et+ot-1,et+ot)}tt=et}}function T(C,B,D,U,Y,J,tt){let K=gt(gt(C,B),[0,0,-U]),W=(ot,lt,Z,vt)=>{ot[2]<.45&&(ot=[ot[0],ot[1],.05+.4*Math.exp((ot[2]-.45)/.4)]);let ut=ot[2]/s,xt=[ot[0]/i,ot[1]/i,(ut-.58)*2.43],Rt=ee(gt(xt,[0,0,.19])),ht=Math.min(1,Math.max(0,.19+ut*.52+Math.hypot(...xt)*.36));return c(ot,Rt,lt,Z,Y,J*(.46+.63*ht),vt)},q=Gt(D,.78),X=W(te(C,q),0,0,0),H=W(gt(C,q),1,0,0),it=W(te(K,D),0,1,1),et=W(gt(K,D),1,1,1);if(tt){let ot=gt(oe(C,K,.52),[0,0,U*.54]),lt=W(te(ot,D),0,.52,.42),Z=W(gt(ot,D),1,.52,.42);x(X,H,lt,Z),x(lt,Z,it,et)}else x(X,H,it,et)}let S=g||y?5:A?4:b?3:2;if(l===4){let C=g?.27:y?.72:.62;for(let D=0;D<2;D++){let U=kt(D*_e/2,i*1.32,0),Y=[0,0,-.03*s],J=[0,0,s*1.13],tt=(K,W,q)=>c(K,ee([K[0]/i,K[1]/i,q*1.5-.45]),W,q,7+Object.keys(De).indexOf(r.name),.91,0);x(tt(te(Y,U),0,0),tt(gt(Y,U),1,0),tt(te(J,U),0,1),tt(gt(J,U),1,1))}let B=(D,U)=>c([2*i*D,2*i*U,s*C],ee([D,U,.45]),D+.5,U+.5,6,.98,0);x(B(-.5,-.5),B(.5,-.5),B(-.5,.5),B(.5,.5))}if(l<4)for(let C of m){if(R(C),l===3&&C.order===2||l===2&&C.order===3){let J=C.points[0],tt=C.points.at(-1),K=ee(te(tt,J)),W=Gt(ee(Yo(K,go)),C.radii[0]),q=c(gt(J,W),go,0,0,0,1,0);c(te(J,W),go,1,0,0,1,0),c(tt,go,.5,1,0,1,0),c(gt(J,[0,0,C.radii[0]]),W,0,0,0,1,0),c(te(J,[0,0,C.radii[0]]),W,1,0,0,1,0),h.push(q,q+1,q+2,q+3,q+4,q+2)}if(l!==3||C.order!==2)continue;let B=C.points.at(-1),D=Math.atan2(B[1],B[0]),U=(g?.429:y?.53:.637)*i*(g?1-.62*B[2]/s:1),Y=gt(B,kt(D,-U*.485,-U*.65));T(Y,kt(D,U*.58,U*1.53),kt(D+_e/2,U,0),0,6,.94,!1),T(gt(Y,kt(D,-U*.5,U*.8)),kt(D,U*1.81,U*.12),kt(D+_e/2,U*.91,U*.38),.14,6,.91,!1),!g&&!y&&(T(gt(Y,kt(D+1.1,U*.46,.31*U)),kt(D+.41,U*.88,U*1.12),kt(D-.46,U*.87,0),.22,6,1,!1),T(gt(Y,kt(D-.92,U*.54,U*.63)),kt(D-1.4,.91*U,.57*U),kt(D-.27,U*.83,-.3*U),0,6,.95,!1))}for(let C=0;l<3&&C<k.length;C++){let{p:B,sprays:D}=k[C],U=l===2?3:l===1?Math.min(5,D.length):D.length;for(let Y=0;Y<U;Y++){let{forward:J,across:tt,bend:K,gain:W,tile:q}=D[Y],X=l===2?1.079:l===1?1.037:1;T(B,Gt(J,X),Gt(tt,l===2?1.32:X),K,S===2?S+q:S,W,l===0&&Y<4)}}let O=u.length/11;if(O>65535)throw new RangeError("Oversized tree mesh");let N=new Float32Array(O*7),G=new Int8Array(N.buffer);for(let C=0;C<O;C++){let B=C*11,D=C*28;for(let U=0;U<3;U++)N[7*C+U]=u[B+U],G[D+12+U]=Math.round(u[B+3+U]*127);G[D+15]=Math.round(u[B+10]*127),N[7*C+4]=u[B+6],N[7*C+5]=u[B+7],G[D+24]=u[B+8],G[D+25]=Math.min(255,Math.round(u[B+9]*192))}return{data:N,indices:new Uint16Array(h)}}var Ks=r=>"rgb("+r.map(Math.round).join(",")+")";function zr(r,l){let s=ze(l?1729:914),i=r.canvas.width,b=r.createImageData(i,i),g=Float32Array.from({length:256*256},()=>s());function y(m,k,u,h){m*=u,k*=h;let c=Math.floor(m),x=Math.floor(k),R=(T,S)=>g[(T&u-1)+((S&h-1)<<8)];return((1-m+c)*R(c,x)+(m-c)*R(c+1,x))*(1-k+x)+((1-m+c)*R(c,x+1)+(m-c)*R(c+1,x+1))*(k-x)}let A=new Float32Array(i);for(let m=0;m<i;m++){for(let k=0;k<i;k++){let u=k/i,h=m/i,c=u+.044*y(u,h,8,4)+.013*y(u,h,32,16)+.003*y(u,h,128,32),x=h+.013*y(u,h,8,16),R=Math.abs(y(c,x,32,8)-.48),T=y(c,x,64,16),S=.5+.5*Math.tanh((T-.43)*11),O=y(c,x,128,32),N=y(u,x,16,128);A[k]=l?.81+.16*N-.52*Math.max(0,1-R*5)*Math.pow(O,2)-.51*Math.max(0,N-.74)*3.6:.22+.185*y(c,x,8,4)+.315*Math.min(1,R*7)+.167*S+.18*O+.129*(s()-.5)}for(let k=0;k<i;k++){let u=4*(k+m*i);b.data[u]=A[k]*255,b.data[u+1]=y(k/i,m/i,16,32)*255,b.data[u+2]=128+260*(A[(k+1)%i]-A[(k+i-1)%i]),b.data[u+3]=255}}r.putImageData(b,0,0)}function Dr(r,l){let s=ze(751*l+331),i=l===5,b=l===4,g=Math.PI*2,y=(k,u,h,c,x,R)=>{r.lineWidth=x,r.strokeStyle=R,r.beginPath(),r.moveTo(k,u),r.lineTo(h,c),r.stroke()},A="rgb(87,76,48)";function m(k,u,h,c,x){let R=c*Math.cos(h),T=c*Math.sin(h),S=i?.081:b?.125:.24+s()*.16,O=R*S,N=T*S,G=x*(.59+s()*.64);r.fillStyle=Ks([G*(.86+s()*.259),G,G*(.73+s()*.53)]),r.beginPath(),r.moveTo(k,u),r.quadraticCurveTo(k+R*.17-N*1.69,u+T*.17+O*1.69,k+R,u+T),r.quadraticCurveTo(k+R*.4+N*1.39,u+T*.4-O*1.39,k,u),r.fill(),!i&&c>9&&(y(k,u,k+R*.78,u+T*.78,.61,"rgba(248,251,147,.44)"),r.fillStyle="rgba(18,30,19,.21)",r.beginPath(),r.moveTo(k,u),r.lineTo(k+R,u+T),r.quadraticCurveTo(k+R*.4+N*1.39,u+T*.4-O*1.39,k,u),r.fill())}for(let k=0;k<16;k++){let u=k/16,h=128+Math.sin(u*6)*5,c=u*226,x=128+Math.sin((k+1)/16*6)*5,R=(k+1)/16*226;y(h,c,x,R,3.3-2.8*u,A);let S=(k%2===0?1:-1)*(i?.87:1)*Math.min(103,(k===15?13:59+45*s())*Math.sin(.4+u*2.37)),O=Math.min(220-c,i?49:32+35*s()),N=i?17:10;for(let G=0;G<N;G++){let C=G/N,B=h+S*C,D=c+O*C*C*.34+O*.66*C,U=h+S*(C+1/N),Y=c+O*(C+1/N)*(.66+.34*(C+1/N));y(B,D,U,Y,1.6-C,A);let J=G%2===0?1:-1,tt=Math.atan2(Y-D,U-B)+J*(.39+.74*s()),K=i?16+10*s():9+11*s(),W=U+Math.cos(tt)*K*.7,q=Y+Math.sin(tt)*K*.7;i||y(U,Y,W,q,.93,A);let X=165+s()*38+15*C;for(let H=0;H<(i?3:6);H++){let it=H*.16,et=H%2===0?1:-1;m(U+(W-U)*it,Y+(q-Y)*it,tt+et*s()*(i?.55:1.26),K*(.57+.46*s()),X)}}}for(let k=0;k<21;k++)m(125+s()*10,220+s()*8,g*s(),9+s()*9,201)}function Pr(r,l){let s=ze(193885);function i(u,h,c,x){for(let R=0;R<48;R++){let T=s()*6.283,S=s()**.64*c,O=x*(.61+s()*.643)-Math.sin(T)*S*.86;r.fillStyle=Ks([O*.99,O,O*.98]),r.beginPath(),r.ellipse(u+Math.cos(T)*S,h+Math.sin(T)*S,c*(.09+s()*.21),c*(.102+s()*.206),T,0,6.2832),r.fill()}}if(!l){for(let u=0;u<46;u++){let h=u*2.39996,c=82*Math.sqrt(u/46)*(.8+.24*s());i(128+Math.cos(h)*c,128+Math.sin(h)*c,21+s()*12,169+s()*38)}return}let{branch:b,shoots:g,r:y,h:A}=l,m=u=>128+u[0]*96/y,k=u=>(u[2]/A+.03)*220;r.strokeStyle="rgb(129,88,81)";for(let{points:u,radii:h,order:c}of b)if(!(c===1||c>2)){r.beginPath();for(let x of u)r.lineTo(m(x),k(x));r.lineWidth=Math.max(1.6,h[0]*99/y),r.stroke()}for(let{p:u,sprays:h}of g){let c=h[0].forward,x=Math.hypot(...c)*92/y;i(m(u)+c[0]*38/y,k(u)+c[2]*90/A,x*.73,139+58*u[2]/A+s()*26)}}function Js(r,l){let s=l?128:256,i=document.createElement("canvas");i.width=i.height=s;let b=i.getContext("2d",{willReadFrequently:!0}),g=r.createTexture(),y=r.TEXTURE_2D_ARRAY;r.bindTexture(y,g);let A=Object.keys(De);r.texStorage3D(y,1+Math.log2(s),r.RGBA8,s,s,A.length+7);for(let m=0;m<A.length+7;m++){b.setTransform(s/256,0,0,s/256,0,0),b.clearRect(0,0,256,256),m<2?zr(b,m===1):m<6?Dr(b,m):Pr(b,m===6?null:Ve(A[m-7],0));let k=b.getImageData(0,0,s,s).data;for(let u=0;u<k.length;u+=4){let h=k[u+3]/255;k[u]*=h,k[u+1]*=h,k[u+2]*=h}r.texSubImage3D(y,0,0,0,m,s,s,1,r.RGBA,r.UNSIGNED_BYTE,k)}return r.generateMipmap(y),r.texParameteri(y,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(y,r.TEXTURE_MAG_FILTER,r.LINEAR),r.bindTexture(y,null),g}var Pn=64,xe=r=>Math.floor(r/Pn),ti=(r,l)=>xe(r)+xe(l)*1024,Cn=Object.keys(De),Pe=13,Jo=Cn.length*ue;function Cr(r,l,s){let i=new Map,b=In(l,s,r).routes;for(let g of s)for(let[,y,A]of r.gardens[g].ways)b.push({width:y,points:A});for(let{width:g,points:y}of b){let A=g*.5+.21;for(let m=1;m<y.length;m++){let[k,u]=y[m-1],[h,c]=y[m],x=h-k,R=c-u,T={a:k,b:u,dx:x,dy:R,sq:Math.max(.01,x*x+R*R),margin:A*A};for(let S=xe(Math.min(k,h)-A);S<=xe(Math.max(k,h)+A);S++)for(let O=xe(Math.min(u,c)-A);O<=xe(Math.max(u,c)+A);O++){let N=S+1024*O;i.has(N)||i.set(N,[]),i.get(N).push(T)}}}return(g,y)=>{let A=i.get(ti(g,y));if(!A)return!1;for(let{a:m,b:k,dx:u,dy:h,sq:c,margin:x}of A){let R=Math.max(0,Math.min(1,((g-m)*u+(y-k)*h)/c));if((g-m-R*u)**2+(y-k-R*h)**2<x)return!0}return!1}}function ei(r,l,s,i,b,g,y){if(l>=2026)return;let A=Cr(r.plan,l,s),m=new Map,k=new Set;for(let{key:u,rows:h,form:c}of r.groups){let x=ge.get(u);if(!x)continue;let[R,T,S,O,N]=x,[G,C]=De[R],B=Cn.indexOf(R);for(let D of h){let U=16*D;if(l<i[U+11]||l>=i[U+15])continue;let Y=i[U],J=i[U+1],tt=i[U+2],K=!g(D)[6].startsWith("green-");if(b.level(Y,J)<=.18||K&&(A(Y,J)||!y.free(Y,J,0))){k.add(D);continue}let W=Xe(D),q=Xe(D+8712)-.5,X=T*i[U+4],H=c.top*i[U+6],it=i[U+3]+(W-.5)*.93,et=B*ue+Math.floor(W*ue),ot=X/C,lt=H/G,Z=[Y,J,tt,D,Math.cos(it),Math.sin(it),ot,lt,S*Math.sqrt(i[U+8])*(1+.31*q),O*Math.sqrt(i[U+9])*(1+.17*q),N*Math.sqrt(i[U+10])*(1-.24*q),q],vt=ti(Y,J),ut=m.get(vt);ut||(ut={x:(xe(Y)+.5)*Pn,y:(xe(J)+.5)*Pn,low:tt,high:tt,rows:[]},m.set(vt,ut)),ut.low=Math.min(ut.low,tt-1),ut.high=Math.max(ut.high,tt+1.16*H),ut.rows.push({x:Y,y:J,z:tt+H*.52,radius:Math.hypot(H*.62,X*1.38),scale:(.88+.24*Xe(D+201))*Math.min(1.21,.56+H*.036),batch:et,data:Z})}}return{blocks:Array.from(m.values()),omitted:k}}var Dn=[22,50,87,195];function Lr(r,l,s){let i=r/(l*(s?.74:1));for(let b=0;b<Dn.length;b++){let g=i/Dn[b];if(g<=.946)return b;if(g<1.054)return b+(g-.946)/.108}return Dn.length}function Nr(r,l,s,i,b,g){let y=[],A=0;function m(S,O,N){let G=S*Jo+(S===4?O.batch-O.batch%ue:O.batch);(y[G]??=[]).push(O.data,N),A++}let[k,u,h]=l.eye,c=g&&h<110;for(let S of r.blocks){let{x:O,y:N,low:G,high:C,rows:B}=S;if(b){let D=1.42*b.span+165;if(Math.abs(O-b.centre[0])>D||Math.abs(N-b.centre[1])>D)continue}else if(!Number.isFinite(s(l,O,N,(G+C)*.5,Math.hypot(65,(C-G)*.5))))continue;for(let D of B){if(!b&&!Number.isFinite(s(l,D.x,D.y,D.z,D.radius)))continue;let U=Math.sqrt((k-D.x)**2+(u-D.y)**2+(h-D.z)**2);if(!b&&c&&U>780)continue;let Y=Lr(U,D.scale,i);if(b)m(Math.max(b.span>490?4:2,Math.round(Y)),D,1);else{let J=Math.floor(Y),tt=1-(Y-J);m(J,D,tt),tt<1&&m(J+1,D,-tt)}}}let x=new Float32Array(A*Pe),R=[],T=0;for(let S=0;S<y.length;S++){if(!y[S])continue;let O=y[S];R.push({index:S,first:T,count:O.length/2});for(let N=0;N<O.length;N+=2){let G=T++*Pe;x.set(O[N],G),x[G+Pe-1]=O[N+1]}}return{ranges:R,packed:x}}var Qs=`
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
}`,Zs=`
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
`,Ur=`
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
}`,Qo=class{constructor(l,s,i,b){let{header:g,lens:y,air:A,shadowLight:m}=b;this.gl=l,this.compact=i,this.meshes=new Map,this.stems=new Map;try{this.main=new s(l,g+y+Qs,g+y+A+m+$e+Zs+Ur),this.shadow=new s(l,g+`#define SHADOW
`+y+Qs,g+Zs+"void main(){surfaceColour();}"),this.sprays=Js(l,i),this.instances=l.createBuffer()}catch(k){throw this.dispose(),k}}mesh(l){if(this.meshes.has(l))return this.meshes.get(l);let s=this.gl,i=l%Jo;this.stems.has(i)||this.stems.set(i,Ve(Cn[Math.floor(i/ue)],i%ue));let b=this.stems.get(i),{data:g,indices:y}=Ko(b,Math.floor(l/Jo)),A=s.createVertexArray(),m=s.createBuffer(),k=s.createBuffer();s.bindVertexArray(A),s.bindBuffer(s.ARRAY_BUFFER,m),s.bufferData(s.ARRAY_BUFFER,g,s.STATIC_DRAW),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,k),s.bufferData(s.ELEMENT_ARRAY_BUFFER,y,s.STATIC_DRAW);for(let h=0;h<8;h++)s.enableVertexAttribArray(h);s.vertexAttribPointer(0,3,s.FLOAT,!1,28,0),s.vertexAttribPointer(1,4,s.BYTE,!0,28,12),s.vertexAttribPointer(2,2,s.FLOAT,!1,28,16),s.vertexAttribPointer(3,2,s.UNSIGNED_BYTE,!1,28,24);for(let h=4;h<8;h++)s.vertexAttribDivisor(h,1);let u={vao:A,points:m,elements:k,count:y.length};return this.meshes.set(l,u),u}draw(l,s,i,b,{shadow:g=!1,picking:y=!1,moving:A=!1,selected:m=0,pixel:k}={}){let u=this.gl,h=g?this.shadow:this.main,c=y?i.trees:Nr(l,s,b,this.compact,g?i:null,A);if(!g&&!y&&(i.trees=c,c.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!c?.packed.length)return!1;h.use(s,i.centre,i.span),g||(i.street.bind(h),h.sampler("shade",3,i.shadows.depth),u.uniform1i(h.at("picking"),Number(y)),u.uniform1i(h.at("selected"),m),y&&u.uniform2fv(h.at("pickPixel"),k),u.uniform1f(h.at("clockTime"),c.time)),u.activeTexture(u.TEXTURE10),u.bindTexture(u.TEXTURE_2D_ARRAY,this.sprays),u.uniform1i(h.at("sprays"),10),u.bindBuffer(u.ARRAY_BUFFER,this.instances),u.bufferData(u.ARRAY_BUFFER,c.packed,u.STREAM_DRAW);for(let{index:x,first:R,count:T}of c.ranges){let{vao:S,count:O}=this.mesh(x);u.bindVertexArray(S),u.bindBuffer(u.ARRAY_BUFFER,this.instances);for(let N=0;N<3;N++)u.vertexAttribPointer(4+N,4,u.FLOAT,!1,4*Pe,R*Pe*4+N*16);u.vertexAttribPointer(7,1,u.FLOAT,!1,4*Pe,R*Pe*4+48),u.drawElementsInstanced(u.TRIANGLES,O,u.UNSIGNED_SHORT,0,T)}return u.bindVertexArray(null),c.ranges[0].index<Jo&&!!c.time}dispose(){let l=this.gl;for(let{vao:s,points:i,elements:b}of this.meshes.values())l.deleteVertexArray(s),l.deleteBuffer(i),l.deleteBuffer(b);this.meshes.clear(),this.stems.clear(),this.main&&l.deleteProgram(this.main.program),this.shadow&&l.deleteProgram(this.shadow.program),this.sprays&&l.deleteTexture(this.sprays),this.instances&&l.deleteBuffer(this.instances)}};function oi(r,l){let s=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0],b=r.length/7;for(let k=0;k<r.length;k+=7)for(let u=0;u<3;u++)s[u]=Math.min(s[u],r[k+u]),i[u]=Math.max(i[u],r[k+u]);let g=i.map((k,u)=>k-s[u]),y=Math.max(...g),A=new Float32Array(r.length+42);A.set(r);for(let k=0;k<r.length;k+=7)for(let u=0;u<3;u++)A[k+u]=(2*A[k+u]-s[u]-i[u])/y;let m=r.length;for(let[k,u]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])A.set([k,u,-g[2]/y-.002,0,0,0,-1],m),m+=7;return{vertices:A,count:b,angle:l}}function ni(r,l){let[s,,i,b,g]=ge.get(r),y=Ve(s,Math.floor(Xe(l)*ue)),{data:A,indices:m}=Ko(y,0),k=new Uint8Array(A.buffer),u=[],h=ze(l+4127),c=y.narrow?[.77,.74,.69]:[.362,.299,.238];for(let T of m){if(k[28*T+24]>=2)continue;let S=7*T,O=Math.max(-.025,A[S+2]),N=k[28*T+25]/192;u.push(A[S],A[S+1],O,c[0]*N,c[1]*N,c[2]*N,.02)}let x=y.pine||y.spruce,R=x?6:5;for(let{p:T,sprays:S}of y.shoots)for(let{forward:O,across:N,bend:G,gain:C}of S){let B=(Y,J,tt=0)=>{let K=T.map((W,q)=>W+O[q]*Y+N[q]*J);return K[2]=Math.max(.05,K[2]+tt-G*Y*Y),K},D=(Y,J)=>u.push(...Y,i*J,b*J,g*J,.015),U=C*(.63+.49*T[2]/y.h+.17*Math.hypot(T[0],T[1])/y.r);D(B(0,-.021),.52),D(B(0,.021),.52),D(B(1,0),.81);for(let Y=0;Y<2*R;Y++){let J=.08+Y*.74/(2*R),K=(Y%2===0?1:-1)*(x?.56:.78)*(.67+.46*h())*Math.sin(.66+2.42*J),W=x?.071:y.droop?.09:.123,q=J+(x?.074:.116),X=(h()-.53)*.23,H=B(J,0),it=B(q-W,K*.52,X),et=B(q+W,K*.52,X+.062),ot=B(q+.126,K,X+.025),lt=U*(.68+.43*h());D(H,lt*.8),D(it,lt),D(et,lt*.96),D(it,lt),D(et,lt*.96),D(ot,lt*1.24)}}return oi(u,24)}function si(r,l,s){let i=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(r),b=setTimeout(l,i?24e4:3e4),g;return i&&(g=setTimeout(l,6e4)),{received(y){!i||y<=0||(clearTimeout(g),g=setTimeout(l,3e4),s?.(y))},close(){clearTimeout(g),clearTimeout(b)}}}var ri=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function ai(r){return ri.has(r)}function ci(r,l,s){for(let i=1;i*16<r.length;i++){let b=i*16;if(r[b+11]>2026||r[b+15]<=2026)continue;let g=r[b],y=r[b+1];if(g<-300||g>400||y<-270||y>350)continue;let A=l(i)[0];if(!(A!=="auto"&&!ri.has(A)))for(let[m,k,u,h,c,x]of s){let R=g-m,T=y-k;if(Math.abs(R*u+T*h)<=c&&Math.abs(T*u-R*h)<=x){r[b+11]=r[b+15];break}}}}function ne(r){if(!r)throw new Error("Invalid December 2026 geometry")}function li(r){let l=new DataView(r).getUint32(0,!0),s=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(r,4,l)));ne(s.format==="YDW1"&&s.year===2026);for(let[y,A]of[[s.walks,6],[s.clearings,6],[s.barriers,5],[s.pools,5]])ne(Array.isArray(y)&&y.length>0&&y.every(m=>m.length===A&&m.every(Number.isFinite)));ne(s.walks.length===4&&s.walks.every(([,,y,A,m,k])=>Math.abs(y*y+A*A-1)<1e-4&&m>0&&k>0)),ne(s.roads.length>0&&s.roads.every(y=>y.length===4&&y.every(Number.isFinite)));let i=4+Math.ceil(l/4)*4;function b(y){ne(Number.isSafeInteger(y)&&y>=0&&i+y<=r.byteLength);let A=new Uint8Array(r,i,y);return i+=y,A}let g=s.models.map(([y,A,m,k,u])=>{ne(A>0&&m>0&&m%3===0&&u>0&&[A,m,k,u].every(Number.isInteger));let h=b(A*16),c=b(m*4),x=b(k*20),R=b(u*24),T=new Uint32Array(r,c.byteOffset,m);return ne(T.every(S=>S<A)),{name:y,vertices:h,indices:c,lights:x,poses:R,count:u}});return ne(i===r.byteLength),{...s,models:g}}function fi(r,l,s){let{vertices:i,indices:b}=r.models.find(h=>h.name==="linden"),g=new Float32Array(i.buffer,i.byteOffset,i.length/4),y=new Uint32Array(b.buffer,b.byteOffset,b.length/4),A=new Float32Array(y.length*4),m=new Uint8Array(A.buffer),k=0;for(let h=2;h<g.length;h+=4)k=Math.max(k,g[h]);let u=0;for(let h=0;h<y.length;h+=3){let c=4*y[h],x=4*y[h+1],R=4*y[h+2];if(s){let T=g[x]-g[c],S=g[x+1]-g[c+1],O=g[x+2]-g[c+2],N=g[R]-g[c],G=g[R+1]-g[c+1],C=g[R+2]-g[c+2];if(Math.hypot(S*C-O*G,O*N-T*C,T*G-S*N)<.095)continue}for(let T of[c,x,R]){for(let S=0;S<3;S++)A[u+S]=g[T+S]*l/k;m.set([89,68,61,10],4*(u+3)),u+=4}}return A.subarray(0,u)}var xo=[-320,-320,768,704],wo=[-2560,-1728,4608,4608];function ii(r,l,s,i){let b=i?xo:wo,g=i?2:1/3,y=document.createElement("canvas");y.width=b[2]*g,y.height=b[3]*g;let A=y.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,y.width,y.height),A.setTransform(g,0,0,g,-b[0]*g,-b[1]*g),A.globalCompositeOperation="lighter";for(let[k,u,h,c,x]of l){let R=A.createRadialGradient(k,u,0,k,u,h),T=(c&16777215).toString(16).padStart(6,"0");for(let[S,O]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])R.addColorStop(S,"#"+T+Math.round(x*O*255).toString(16).padStart(2,"0"));A.fillStyle=R,A.fillRect(k-h,u-h,2*h,2*h)}if(i){A.globalCompositeOperation="destination-out";let k={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:u,poses:h}of i){let c=k[u];if(!c)continue;let x=new Float32Array(h.buffer,h.byteOffset,h.byteLength/4);for(let R=0;R<x.length;R+=6){let T=x[R+5]*c;A.save(),A.translate(x[R],x[R+1]),A.rotate(u==="digits"?Math.atan2(x[R+4],x[R+3])+Math.PI/2:-.43),u==="digits"?A.scale(3.9,.83):c<1.3&&(A.scale(1.7,.89),A.translate(T*.56,0));let S=T*1.52,O=A.createRadialGradient(0,0,0,0,0,S);O.addColorStop(0,"rgba(0,0,0,.68)"),O.addColorStop(.43,"rgba(0,0,0,.40)"),O.addColorStop(1,"rgba(0,0,0,0)"),A.fillStyle=O,A.fillRect(-S,-S,S*2,S*2),A.restore()}}}let m=s(r,y);return y.width=y.height=1,m}var tn=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${xo[0]}.,${xo[1]}.))/vec2(${xo[2]}.,${xo[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${wo[0]}.,${wo[1]}.))/vec2(${wo[2]}.,${wo[3]}.);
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
`,Or=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,jr=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,qr=`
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
`,Br=`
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
`,$r=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,Ge=16711680;function Xr(){let r=[];function l(s,i){let b=s*Math.PI/10,g=i*Math.PI/10,y=.926*Math.sin(g);return[y*Math.cos(b),y*Math.sin(b),1.014-.926*Math.cos(g),0]}for(let s=0;s<20;s++)for(let i=0;i<10;i++){let b=l(s,i),g=l(s+1,i),y=l(s+1,i+1),A=l(s,i+1);i&&r.push(...b,...g,...y),i<9&&r.push(...y,...A,...b)}return new Float32Array(r)}var Zo=class{buffers=[];arrays=[];batches=[];constructor(l,s,{Pipeline:i,header:b,lens:g,air:y,paint:A,winterModels:m=[]}){this.gl=l;let[k,u,h,c]=s.walks;this.laneAxis=c.slice(0,4),this.laneExtent=c.slice(4),this.globes=[];for(let{name:R,poses:T}of s.models){if(R!=="laceBird"&&R!=="rosette")continue;let S=new Float32Array(T.buffer,T.byteOffset,T.length/4);for(let O=0;O<S.length;O+=6)this.globes.push(S[O],S[O+1])}ne(this.globes.length===6),this.musicAxis=h.slice(0,4),this.musicExtent=h.slice(4),this.cinemaAxis=k.slice(0,4),this.merchantAxis=u.slice(0,4),this.walkExtents=[...k.slice(4),...u.slice(4)];let x=b+g+Or;try{this.map=ii(l,s.pools,A,s.models);let R=new ArrayBuffer(s.roads.length*20),T=new Uint8Array(R),S=new Float32Array(R),O=s.roads.map(([N,G,C,B],D)=>{S.set([N,G,C+4.4,-8*B],D*5);let U=D%9===1;return T.set(U?[184,216,255,190]:[255,192,116,206],D*20+16),[N,G,18+B*13,U?12641023:16763796,.41*B]});this.roads=ii(l,O,A),this.roadPoints=this.array(T,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=s.roads.length,l.bindVertexArray(null),this.solid=new i(l,x+jr,b+g+y+tn+qr),this.stars=new i(l,x+Br,b+$r);for(let N of s.models){let{name:G,count:C,vertices:B,indices:D,lights:U,poses:Y}=N,J=this.buffer(Y),tt=this.array(B,J,!1);this.buffer(D,l.ELEMENT_ARRAY_BUFFER);let K=U.length?this.array(U,J,!0):null,W=G==="laceBird"||G==="rosette",q=W?Xr():null,X=new Float32Array(B.buffer,B.byteOffset,B.length/4),H=0;for(let it=0;it<X.length;it+=4)H=Math.max(H,Math.hypot(X[it],X[it+1],X[it+2]));this.batches.push({name:G,finish:G==="ice"?1:G==="hall"?2:G==="slope"?3:0,feature:Ge+1+m.indexOf(W?"laceBird":G),shell:q&&{mesh:this.array(q,J,!1),count:q.length/4},count:C,radius:H,instances:J,poses:new Float32Array(Y.buffer,Y.byteOffset,Y.length/4),visible:new Float32Array(C*6),mesh:tt,points:K,faces:D.length/4,bulbs:U.length/20}),l.bindVertexArray(null)}}catch(R){throw this.dispose(),R}}buffer(l,s=this.gl.ARRAY_BUFFER){let i=this.gl,b=i.createBuffer();return ne(b),this.buffers.push(b),i.bindBuffer(s,b),i.bufferData(s,l,i.STATIC_DRAW),b}array(l,s,i){let b=this.gl,g=b.createVertexArray();ne(g),this.arrays.push(g),b.bindVertexArray(g),this.buffer(l);let y=(A,m,k,u,h)=>{b.enableVertexAttribArray(A),b.vertexAttribPointer(A,m,k,!1,u,h)};return y(0,3,b.FLOAT,i?20:16,0),y(1,4,b.UNSIGNED_BYTE,i?20:16,i?16:12),i&&y(4,1,b.FLOAT,20,12),b.bindBuffer(b.ARRAY_BUFFER,s),y(2,3,b.FLOAT,24,0),y(3,3,b.FLOAT,24,12),b.vertexAttribDivisor(2,1),b.vertexAttribDivisor(3,1),g}cull(l,s,i){let b=this.gl,g=b.drawingBufferHeight/(2*l.vertical);for(let y of this.batches){let{poses:A,visible:m,radius:k}=y,u=0;for(let h=0;h<A.length;h+=6){let c=(k+1)*A[h+5],x=s(l,A[h],A[h+1],A[h+2],c);!Number.isFinite(x)||c*g/x<(i?2.2:.67)||(m.set(A.subarray(h,h+6),u),u+=6)}y.count=u/6,u&&(b.bindBuffer(b.ARRAY_BUFFER,y.instances),b.bufferSubData(b.ARRAY_BUFFER,0,m,0,u))}}draw(l,s,i,b){let{gl:g,solid:y,stars:A}=this;s||this.cull(l,i,b),y.use(l,[0,0,0],1),y.sampler("lamps",5,this.map),y.sampler("streets",6,this.roads),g.uniform1i(y.at("december"),1),g.uniform1i(y.at("picking"),Number(s));for(let m of this.batches)m.count&&(g.uniform1i(y.at("finish"),m.finish),g.uniform1i(y.at("feature"),m.feature),g.bindVertexArray(m.mesh),g.drawElementsInstanced(g.TRIANGLES,m.faces,g.UNSIGNED_INT,0,m.count),s&&m.shell&&(g.bindVertexArray(m.shell.mesh),g.drawArraysInstanced(g.TRIANGLES,0,m.shell.count,m.count)));if(!s){A.use(l,[0,0,0],1),g.uniform1f(A.at("height"),g.drawingBufferHeight),g.depthMask(!1),g.enable(g.BLEND),g.blendFunc(g.ONE,g.ONE);for(let m of this.batches)m.count&&m.points&&(g.bindVertexArray(m.points),g.drawArraysInstanced(g.POINTS,0,m.bulbs,m.count));l.eye[2]>52&&(g.bindVertexArray(this.roadPoints),g.drawArraysInstanced(g.POINTS,0,this.roadCount,1)),g.disable(g.BLEND),g.depthMask(!0)}g.bindVertexArray(null)}dispose(){let l=this.gl;for(let s of this.arrays)l.deleteVertexArray(s);for(let s of this.buffers)l.deleteBuffer(s);this.map&&l.deleteTexture(this.map),this.roads&&l.deleteTexture(this.roads),this.solid&&l.deleteProgram(this.solid.program),this.stars&&l.deleteProgram(this.stars.program)}};var on=[628,-492,316,440],we=2,hi=r=>Math.max(0,Math.min(1,r));function Ln([r,l,s,i]){let b=document.createElement("canvas");b.width=s*we,b.height=i*we;let g=b.getContext("2d",{willReadFrequently:!0});return g.setTransform(we,0,0,we,-r*we,-l*we),g.lineJoin=g.lineCap="round",g}function di(r,l,s){let i=Ln(s);return i.drawImage(r,...l.origin,...l.grid.map(b=>(b-1)*l.cell)),i.getImageData(0,0,i.canvas.width,i.canvas.height).data}function ui(r,l,s,i,b,g,y){let[A,m,k,u]=g,h=Ln(g),c=Ln(g),{plan:x,forms:R,meta:T}=r,S=l.positions;function O(K){h.beginPath();for(let[W,q]of K)h.lineTo(W,q)}let N={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let K of l.gardens)for(let[W,q]of x.gardens[K].plots)O(q),h.fillStyle=N[W]?`rgb(${N[W]},0,0)`:"blue",h.fill();for(let K of l.gardens)for(let[,W,q]of x.gardens[K].ways)O(q),h.globalCompositeOperation="destination-over",h.strokeStyle="lime",h.lineWidth=W+2.6,h.stroke(),h.globalCompositeOperation="source-over",h.strokeStyle="blue",h.lineWidth=W+.5,h.stroke();let G=new Map;for(let K=1;K<=T.count;K++){let W=K*16;if(s<S[W+11]||s>=S[W+15])continue;let q=S[W],X=S[W+1],H=i(K),it=H[0],et=R.get(it);if(!et||H[6]==="navigation"||it==="reed")continue;let ot=et.radius*Math.max(S[W+4],S[W+5])+6;if(q+ot<A||q-ot>A+k||X+ot<m||X-ot>m+u)continue;if(["tree","garden","grove","avenue"].includes(H[6])||["garden-lime","orchard-apple","garden-spruce"].includes(it)){let ht=Math.max(.35,S[W+4]*.24);c.fillStyle="rgba(0,255,0,.62)",c.beginPath(),c.arc(q,X,3+ht,0,7),c.fill(),h.fillStyle="blue",h.beginPath(),h.arc(q,X,ht,0,7),h.fill();continue}if(!G.has(it)){let ht=1/0,At=1/0,wt=-1/0,Ct=-1/0,Nt=et.data;for(let Bt=0;Bt<Nt.length;Bt+=4)ht=Math.min(ht,Nt[Bt]),At=Math.min(At,Nt[Bt+1]),wt=Math.max(wt,Nt[Bt]),Ct=Math.max(Ct,Nt[Bt+1]);G.set(it,[ht,At,wt-ht,Ct-At])}let[lt,Z,vt,ut]=G.get(it);if(vt*S[W+4]>80||ut*S[W+5]>80){h.save(),h.translate(q,X),h.rotate(S[W+3]),h.fillStyle=h.strokeStyle="blue",h.lineWidth=.6;let ht=et.data;for(let At=0;At<ht.length;At+=12){h.beginPath();for(let wt=At;wt<At+12;wt+=4)h.lineTo(ht[wt]*S[W+4],ht[wt+1]*S[W+5]);h.closePath(),h.fill(),h.stroke()}h.restore();continue}let xt=(ht,At,wt)=>{ht.save(),ht.translate(q,X),ht.rotate(S[W+3]),ht.fillStyle=wt,ht.fillRect(lt*S[W+4]-At,Z*S[W+5]-At,vt*S[W+4]+2*At,ut*S[W+5]+2*At),ht.restore()};h.globalCompositeOperation="destination-over",xt(h,1.1,"lime"),h.globalCompositeOperation="source-over",xt(h,.28,"blue");let Rt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[it];Rt&&xt(c,5,`rgb(${Rt},0,0)`)}let C=h.canvas.width,B=h.canvas.height,D=h.getImageData(0,0,C,B).data,U=c.getImageData(0,0,C,B).data,[Y,J]=l.covers.map(K=>b.get(K)),tt=K=>Y[K]+(J[K]-Y[K])*l.blend;return(K,W)=>{let q=Math.floor((K-A)*we),X=Math.floor((W-m)*we);if(q<0||q>=C||X<0||X>=B)return;let H=4*(q+X*C);if(D[H+2])return;let it=y?.(K,W);if(it==="sealed")return;let et=l.surface.level(K,W);if(et<.28)return;let ot=hi(1-et/3),lt=U[H+1]/255,Z=U[H]/255,vt=it==="yard"?N.yard:D[H],ut=D[H+1]/255,xt=tt(H+1)-tt(H);if(!vt&&(xt<4||tt(H)>145))return;let Rt=.5+.24*Math.sin(.63*K+.26*W+Math.sin(W))+.17*Math.sin(1.43*W-.76*K)+.09*Math.cos(3*K+W),At=Z?"waste":vt===120?"lawn":vt===40||vt===80?"garden":vt||ut?"yard":ot>.1?"bank":"meadow",[wt,Ct,Nt]=Vr[At],Bt=Nt*(.18+.82*Rt)*(1-.55*lt)*(1-.77*ut)*(1-.94*Z)*(vt?1:hi(xt/14));return{type:At,density:Bt,wet:ot,wear:ut,shade:lt,disturbed:Z,low:wt,high:Ct,patch:Rt}}}var Vr={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function pi(r,l,s){let i=Math.imul(r,73856093)^Math.imul(l,19349663)^Math.imul(s,83492791);return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function Gr({grid:r,origin:l,cell:s},i,b,g){let y=(b-l[0])/s,A=(g-l[1])/s,m=Math.floor(y)+r[0]*Math.floor(A),k=y%1,u=A%1,h=c=>Math.max(0,i[m+c]);return h(0)*(1-Math.max(k,u))+h(r[0]+1)*Math.min(k,u)+h(k>u?1:r[0])*Math.abs(k-u)}var Hr=`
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
}`,Yr=`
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
}`;function Wr(){let r=document.createElement("canvas");r.width=r.height=64;let l=r.getContext("2d");for(let s=0;s<11;s++){let i=4+s*5.5,b=pi(s,1,7)*29;l.beginPath(),l.moveTo(20+s*2,64),l.quadraticCurveTo(i,30,i,b),l.quadraticCurveTo(i+3,30,26+s*2,64),l.fill()}return r}var Ut=8,en=class{tiles=new Map;constructor(l,s,i,b,g,y){this.gl=l,this.program=s,this.habitat=b,this.meta=g,this.surface=y,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=i(l,Wr())}tile(l,s){let i=l+","+s;if(this.tiles.has(i))return this.tiles.get(i);let b=this.gl,g=[],y=0,A=this.mobile?8:18;for(let h=0;h<A;h++){for(let c=0;c<Ut*Ut;c++){let x=l*Ut+c%Ut,R=s*Ut+Math.floor(c/Ut),T=Y=>pi(x,R,h*7+Y),S=x+T(1),O=R+T(2),N=this.habitat(S,O);if(!N||T(3)>=N.density)continue;let G=Gr(this.meta,this.surface.values,S,O);if(G<.22)continue;let C=N.type==="meadow"||N.type==="bank"||N.type==="waste",B=T(4),D=N.type==="bank"&&B<.55?7:C&&B<.018?6:C&&B<.16?5:B>.86?4:Math.floor(T(5)*4),U=N.low+(N.high-N.low)*(.54*N.patch+.46*T(6));g.push(S,O,G-.012,U,T(0),D,N.wet,N.disturbed)}h===(this.mobile?1:3)&&(y=g.length/8)}let m=b.createVertexArray(),k=b.createBuffer();b.bindVertexArray(m),b.bindBuffer(b.ARRAY_BUFFER,k),b.bufferData(b.ARRAY_BUFFER,new Float32Array(g),b.STATIC_DRAW);for(let h=0;h<2;h++)b.enableVertexAttribArray(h),b.vertexAttribPointer(h,4,b.FLOAT,!1,32,h*16),b.vertexAttribDivisor(h,1);let u={vao:m,buffer:k,middle:y,count:g.length/8,tx:l,ty:s};return this.tiles.set(i,u),u}draw(l,s){let i=this.gl,b=this.program,[g,y]=this.ranges;b.use(l,s.centre,s.span),s.street.bind(b),b.sampler("shade",3,s.shadows.depth),b.sampler("blades",5,this.card),i.uniform1f(b.at("time"),performance.now()*.001),i.uniform2fv(b.at("ranges"),this.ranges);let[A,m]=l.eye,k=(h,c)=>Math.hypot((h+.5)*Ut-A,(c+.5)*Ut-m);for(let[h,c]of this.tiles)k(c.tx,c.ty)>y+18&&this.drop(h,c);let u=!1;for(let h=Math.floor((A-y)/Ut);h<=Math.floor((A+y)/Ut);h++)for(let c=Math.floor((m-y)/Ut);c<=Math.floor((m+y)/Ut);c++){let x=k(h,c);if(x>y+6)continue;let R=(h+.5)*Ut-A,T=(c+.5)*Ut-m,S=Math.abs(R*l.right[0]+T*l.right[1]),O=R*l.forward[0]+T*l.forward[1];if(Math.abs(l.forward[2])<.5&&S>l.horizontal*(O+12)+7)continue;let N=this.tile(h,c);N.count&&(i.bindVertexArray(N.vao),x<g+6&&(i.uniform1i(b.at("card"),0),i.drawArraysInstanced(i.TRIANGLES,0,this.mobile?108:180,N.count),u=!0),x>g*.68-6&&N.middle&&(i.uniform1i(b.at("card"),1),i.drawArraysInstanced(i.TRIANGLES,0,6,N.middle)))}return i.bindVertexArray(null),u}drop(l,s){this.gl.deleteBuffer(s.buffer),this.gl.deleteVertexArray(s.vao),this.tiles.delete(l)}dispose(){for(let[l,s]of this.tiles)this.drop(l,s);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function mi(r,l,s,i,b){return new r(l,s+i+b+Hr,s+Yr)}(()=>{var r;function l(t){r=t}function s(t){let e=document.getElementById(t);if(!e)throw new Error(`Missing element ${t}`);return e}var i=t=>s(t),b=t=>s(t),g=t=>s(t),y=t=>s(t),A=document.documentElement,m=(t,e,o)=>Math.max(e,Math.min(t,o)),k=t=>t.toLocaleString("ru-RU",{maximumFractionDigits:1}),u=(t,e)=>t.setAttribute("aria-pressed",String(e)),h=(t,e)=>{t.setAttribute("aria-label",e),t.title=e},c=JSON.parse(s("edition").textContent??""),x=c.calendar,R=x.length-1;function T(t,e,o){let n=document.createElement(t);return e!==void 0&&(n.textContent=e),o&&(n.className=o),n}function S(t){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("aria-hidden","true");let o=document.createElementNS(e.namespaceURI,"use");return o.setAttribute("href",`#i-${t}`),e.append(o),e}function O(t,e,o){let n=T("a",e);n.href=o,n.target="_blank",n.rel="noopener noreferrer",t.append(n)}function N(t,e){t.replaceChildren();for(let o of new Set(e)){let[n,a]=c.sources[o];O(t,n,a)}}function G(t){let e=0;for(let o=1;o<x.length;o++)Math.abs(x[o]-t)<Math.abs(x[e]-t)&&(e=o);return e}function C(t,e){t.max=String(R),t.value=String(e),t.setAttribute("aria-valuetext",`${String(x[e])} год`),t.style.setProperty("--fill",`${100*e/R}%`)}function B(t,e){return`data:${e};base64,${s(`asset-${t}`).textContent}`}function D(t){if(!Object.hasOwn(c.assets,t))throw new Error("Unknown asset");return c.offline?B(t,t.endsWith(".webp")?"image/webp":t.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${c.path+t}?v=${c.assets[t].slice(0,16)}`}var U=t=>D(`model-${t}.webp`);function Y(t){let e=atob(t),o=new Uint8Array(e.length);for(let n=0;n<e.length;n++)o[n]=e.charCodeAt(n);return o.buffer}var J=1024*1024;function tt(t){if(!t)throw new Error("Damaged or missing asset")}async function K(t,e,o,n){let a=t.getReader(),p=[],d=0;try{for(;;){o.throwIfAborted();let{value:w,done:v}=await a.read();if(v)break;d+=w.byteLength,tt(d<=e),n?.(w.byteLength),p.push(w)}}finally{await a.cancel()}let f=new Uint8Array(d),M=0;for(let w of p)f.set(w,M),M+=w.byteLength;return f.buffer}async function W(t,e,o){e.throwIfAborted(),tt(Object.hasOwn(c.assets,t));let n=8*J,a;if(c.offline){let f=s(`asset-${t}`).textContent;tt(f&&f.length<=n*4/3),a=Y(f)}else{let f=await fetch(D(t),{signal:e});tt(f.ok&&f.body),a=await K(f.body,n,e,o)}let p=await crypto.subtle.digest("SHA-256",a);if(tt(Array.from(new Uint8Array(p),f=>f.toString(16).padStart(2,"0")).join("")===c.assets[t]),e.throwIfAborted(),t.endsWith(".webp"))return a;let d=new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"));return K(d,20*J,e)}async function q(t,e,o,n){o?.throwIfAborted();let a=new AbortController,p=()=>a.abort();o?.addEventListener("abort",p,{once:!0});let d=si(e&&!c.offline?t:"",p,n);try{if(e)return await W(t,a.signal,d.received);let f;if(c.offline)f=new Blob([Y(s(`asset-${t}`).textContent??"")]).stream();else{let M=await fetch(D(t),{signal:a.signal});if(!M.ok||!M.body)throw new Error("Unavailable resource");f=M.body}return await new Response(f.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}finally{d.close(),o?.removeEventListener("abort",p)}}function X(t,e){return q(t,!0,e)}function H(t,e,o){let n=t==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(t),a=!!(c.city&&n&&crypto.subtle);return q(t,a,e,o)}async function it(t){let e=await H(t);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))}var et,ot;function lt(){return ot||(ot=it("profiles.bin").then(t=>{if(t.objects.length!==c.count+1)throw new Error("Inconsistent index");for(let[e,o]of Object.entries(c.sites))if(t.objects[o.row]?.[0]!==e)throw new Error("Inconsistent object");for(let[e,o]of Object.entries(t.redirects))if(!t.objects[Number(e)]||!t.objects[o]||t.redirects[o])throw new Error("Inconsistent replacement");return et=t,t}).catch(t=>{throw ot=void 0,t})),ot}function Z(t){let e=et.objects[t];if(!e)throw new Error("Unknown object");return e}function vt(t){let e=Z(t)[7];return e?et.groups[e]:[t]}function ut(t,e){let o=Z(t),n=et.gaps[t];return o[1]<=e&&e<o[2]&&!(n&&n[0]<=e&&e<n[1])}function xt(t,e){if(!t)return;let o=x[e];return vt(et.redirects[t]??t).find(n=>ut(n,o))}function Rt(t,e){if(!c.city||c.count+t.length!==c.city.count)throw new Error("Unregistered city extension");if(et.objects.length!==c.city.count+1){if(et.objects.length!==c.count+1||Object.keys(e).some(o=>Object.hasOwn(et.houses,o)))throw new Error("Conflicting city extension");et={...et,objects:et.objects.concat(t),houses:{...et.houses,...e}}}}function ht(t){let e=new DataView(t);if(e.byteLength<32||e.getUint32(0,!0)!==827474265)throw new Error("Model header");let o=e.getUint32(4,!0),n=[8,12,16].map(M=>e.getFloat32(M,!0)),a=[20,24,28].map(M=>e.getFloat32(M,!0));if(![...n,...a].every(Number.isFinite)||Math.min(...a)<=0)throw new Error("Model dimensions");let p=(t.byteLength-32-8*o)/6;if(p<=0||p>12e5||p%3!==0||o<1||o>256)throw new Error("Model size");let d=[],f=32;for(let M=0;M<o;M++){let w=e.getUint32(f,!0);if(w===0||w%3!==0||f+8+w*6>t.byteLength)throw new Error("Material size");let v=e.getUint32(f+4,!0);d.push({rgbm:v,points:new Uint16Array(t,f+8,w*3)}),f+=8+w*6}if(f!==t.byteLength)throw new Error("Model length");return{count:p,origin:n,size:a,parts:d}}function At(t,e){let{count:o,size:n,parts:a}=ht(t),p=Math.max(...n),d=new Float32Array(7*(o+6)),f=0;for(let{rgbm:M,points:w}of a)for(let v=0;v<w.length;v+=3){for(let E=0;E<3;E++)d[f++]=(w[v+E]/32767.5-1)*n[E]/p;for(let E=0;E<4;E++)d[f++]=(M>>>E*8&255)/255}for(let[M,w]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])d.set([M,w,-n[2]/p-.002,0,0,0,-1],f),f+=7;return{vertices:d,count:o,angle:e}}async function wt(t){if(Object.hasOwn(et.houses,t)){let o=et.houses[t][9],n=await it(typeof o=="number"?`houses-${o}.bin`:o);if(!Object.hasOwn(n,t))throw new Error("Model missing from pack");return At(Y(n[t]),-25)}let e=await H(`mesh-${t}.bin`);return At(e,c.models[t].view)}function Ct(t){return[Math.sin(t.yaw),Math.cos(t.yaw),Math.sin(t.pitch),Math.cos(t.pitch)]}function Nt(t,e,o,n){let[a,p,d,f]=Ct(n),M=t.vertices,w=1/0,v=-1/0,E=-1/0,I=1/0;for(let _=0;_<t.count*7;_+=7){let L=M[_],z=M[_+1],$=M[_+2],V=p*L-a*z,j=(a*L+p*z)*d+$*f;w=Math.min(w,V),v=Math.max(v,V),E=Math.max(E,j),I=Math.min(I,j)}let F=Math.min(.81*e/Math.max(.3,v-w),.78*o/Math.max(.38,E-I))*n.zoom;return[2*F/e,2*F/o,-(w+v)*F/e,-(I+E)*F/o]}var Bt=`#version 300 es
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
}`,He=`#version 300 es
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
}`;function Ye(t,e){function o(v){let E=e.createProgram();if(!E)throw new Error("Program");for(let[I,F]of[[e.VERTEX_SHADER,Bt],[e.FRAGMENT_SHADER,v]]){let _=e.createShader(I);if(!_)throw new Error("Shader");if(e.shaderSource(_,F),e.compileShader(_),!e.getShaderParameter(_,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(_)??"Shader");e.attachShader(E,_),e.deleteShader(_)}if(e.linkProgram(E),!e.getProgramParameter(E,e.LINK_STATUS))throw new Error("Could not link shaders");return{prog:E,basis:e.getUniformLocation(E,"basis"),scale:e.getUniformLocation(E,"scale"),pass:e.getUniformLocation(E,"shadowPass")}}let n=o(`#version 300 es
precision highp float;
void main(){}`),a=o(He),p=e.createFramebuffer(),d=e.createTexture(),f=e.createBuffer();if(!p||!d||!f)throw new Error("Graphics allocation");let M=Math.min(1536,e.getParameter(e.MAX_TEXTURE_SIZE));e.bindTexture(e.TEXTURE_2D,d),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,M,M,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null);for(let v of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(e.TEXTURE_2D,v,e.LINEAR);for(let v of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,v,e.CLAMP_TO_EDGE);if(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,p),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,d,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.bindBuffer(e.ARRAY_BUFFER,f);for(let[v,E,I]of[[0,3,0],[1,4,12]])e.enableVertexAttribArray(v),e.vertexAttribPointer(v,E,e.FLOAT,!1,28,I);let w;return{kind:"webgl2",upload(v){w=v,e.bufferData(e.ARRAY_BUFFER,v.vertices,e.STATIC_DRAW)},render(v){let{width:E,height:I}=t,F=Ct(v);e.bindTexture(e.TEXTURE_2D,null),e.useProgram(n.prog),e.uniform1i(n.pass,1),e.uniform4fv(n.basis,F),e.bindFramebuffer(e.FRAMEBUFFER,p),e.viewport(0,0,M,M),e.clear(e.DEPTH_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,w.count),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,d),e.useProgram(a.prog),e.uniform1i(a.pass,0),e.uniform4fv(a.basis,F),e.uniform4fv(a.scale,Nt(w,E,I,v)),e.viewport(0,0,E,I),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let _=v.pitch>0?w.count+6:w.count;e.drawArrays(e.TRIANGLES,0,_)}}}function We(t){let e=t.getContext("2d");if(!e)throw new Error("Missing renderer");let o,n;return{kind:"canvas2d",upload(a){o=a,n=new Float32Array(3*a.count)},render(a){let[p,d,f,M]=Ct(a),{width:w,height:v}=t,E=e.createImageData(w,v),I=new Float32Array(w*v).fill(1/0),[F,_,L,z]=Nt(o,w,v,a),$=o.vertices,V=n;for(let j=0,Q=0;j<o.count*7;j+=7,Q+=3){let rt=p*$[j]+d*$[j+1];V[Q]=(1+L+F*(d*$[j]-p*$[j+1]))*.5*w,V[Q+1]=(1-z-_*(f*rt+M*$[j+2]))*.5*v,V[Q+2]=M*rt-f*$[j+2]}for(let j=0,Q=3;j<V.length;j+=9,Q+=21){let rt=V[j],ct=V[j+1],Et=V[j+2],yt=V[j+3]-rt,Dt=V[j+4]-ct,Mt=V[j+5]-Et,P=V[j+6]-rt,nt=V[j+7]-ct,at=V[j+8]-Et,mt=yt*nt-Dt*P;if(Math.abs(mt)<.01)continue;let Ft=Math.max(0,Math.floor(Math.min(rt,V[j+3],V[j+6]))),dt=Math.min(w-1,Math.ceil(Math.max(rt,V[j+3],V[j+6]))),St=Math.max(0,Math.floor(Math.min(ct,V[j+4],V[j+7]))),It=Math.min(v-1,Math.ceil(Math.max(ct,V[j+4],V[j+7]))),Pt=(Mt*nt-Dt*at)/mt*F*w/2,he=(yt*at-Mt*P)/mt*_*v/2,je=255*(.66+.48*Math.max(0,(.59*Pt+.61*he+.53)/Math.sqrt(Pt*Pt+he*he+1))),$o=$[Q]*je,Fe=$[Q+1]*je,Se=$[Q+2]*je;for(let be=St;be<=It;be++)for(let Ie=Ft;Ie<=dt;Ie++){let Ns=Ie+.5-rt,Us=be+.5-ct,Xo=(Ns*nt-Us*P)/mt;if(Xo<0||Xo>1)continue;let Rn=(yt*Us-Dt*Ns)/mt;if(Rn<0||Rn+Xo>1)continue;let qe=w*be+Ie,Os=Et+Mt*Xo+at*Rn;I[qe]<=Os||(I[qe]=Os,E.data[4*qe]=$o,E.data[4*qe+1]=Fe,E.data[4*qe+2]=Se,E.data[4*qe+3]=255)}}e.putImageData(E,0,0)}}}var bi=class{surface=s("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=s("viewer");spin=s("spin");preview=g("still");chooser=s("viewer-choice");constructor(){i("closer").onclick=()=>this.scale(1.17),i("farther").onclick=()=>this.scale(1/1.17),i("initial").onclick=()=>this.reset(),i("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},i("district").onclick=()=>this.show(!0),i("places").onclick=()=>this.show(!0),s("place-note").textContent=c.places.caption,i("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(s("model-area")),this.bind()}bind(){let t=this.surface;t.onpointerdown=e=>{e.button===0&&(t.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}))},t.onpointermove=e=>{let o=this.pointers.get(e.pointerId);if(!o)return;let n={x:e.clientX,y:e.clientY};if(this.pointers.size===1)this.view.yaw+=(n.x-o.x)*.011,this.view.pitch=m(this.view.pitch+(n.y-o.y)*.009,-.18,1.53),this.requestDraw();else{let a=[...this.pointers.values()].find(p=>p!==o);a&&this.scale(Math.hypot(n.x-a.x,n.y-a.y)/Math.max(1,Math.hypot(o.x-a.x,o.y-a.y)))}this.pointers.set(e.pointerId,n)},t.onpointercancel=t.onpointerup=t.onlostpointercapture=e=>{this.pointers.delete(e.pointerId)},t.onwheel=e=>{e.preventDefault(),this.scale(Math.exp(-m(e.deltaY,-150,150)*.002))},t.onkeydown=e=>{if(e.key==="ArrowLeft")this.view.yaw-=.22;else if(e.key==="ArrowRight")this.view.yaw+=.22;else if(e.key==="ArrowDown")this.view.pitch=m(this.view.pitch+.14,-.18,1.53);else if(e.key==="ArrowUp")this.view.pitch=m(this.view.pitch-.14,-.18,1.53);else if(e.key==="+"||e.key==="=")this.scale(1.17);else if(e.key==="-")this.scale(1/1.17);else if(e.key==="Home")this.reset();else return;e.preventDefault(),this.requestDraw()},t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let t=this.surface.cloneNode(!1);this.surface.replaceWith(t),this.surface=t,this.bind(),this.engine=We(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let t=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(t)try{this.engine=Ye(this.surface,t)}catch{this.fallback()}else this.engine=We(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(t){this.view.zoom=m(this.view.zoom*t,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let t=this.surface,e=this.engine.kind==="webgl2"?28e5:134e4,o=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(e/(t.clientWidth*t.clientHeight))),n=Math.round(t.clientWidth*o),a=Math.round(t.clientHeight*o);t.width!==n&&(t.width=n),t.height!==a&&(t.height=a),this.engine.render(this.view),t.dataset.angle=this.view.yaw.toFixed(5),t.dataset.zoom=this.view.zoom.toFixed(3)}))}show(t){this.contextView=t;let e=t||!this.mesh;this.surface.hidden=e,s("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",e),this.preview.hidden=!e;let o=t&&c.places.entries.includes(this.key);this.container.classList.toggle("places",o),s("place-note").hidden=!o,o?(this.preview.src=D("landmarks.webp"),this.preview.alt=c.places.alt,this.spin.textContent=""):t?(this.preview.src=D(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(c.districts[this.key])} год`):(e&&(this.preview.alt="Модель на нейтральном фоне",c.models[this.key]?this.preview.src=U(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),u(i("district"),t&&!o),u(i("places"),o),u(i("rotate"),!t)}failed=!1;async set(t,e,o){this.study=e,this.row=o;let n=++this.revision;this.key=t,this.mesh=void 0;let a=Object.hasOwn(c.districts,t),p=c.places.entries.includes(t);this.failed=!1,i("district").hidden=!a,i("places").hidden=!p,this.chooser.hidden=!a&&!p,this.preview.onerror=()=>{n===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(a&&this.contextView&&!this.container.classList.contains("places"));try{let d=e?e(t,o):await wt(t);if(this.revision!==n)return;this.init().upload(d),this.mesh=d,this.surface.dataset.key=t,this.reset(),this.show(this.contextView)}catch{this.revision===n&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(t){this.container.classList.toggle("wide",t);for(let e of y("story").querySelectorAll(".top, .story-track, .locator, #story-text"))e.inert=t;h(i("screen"),t?"Свернуть модель":"Развернуть модель"),i("screen").replaceChildren(S(t?"close":"expand")),t&&i("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},se=0,ie=-1,fe=0,Mo=0,Ce="",Le=new bi,Ht=y("story"),Me=b("history"),Ke=0;function Nn(t){let e=x.findIndex(n=>n>=t[1]&&n<t[2]),o=e;if(e>=0)for(;o<R&&x[o+1]<t[2];)o++;return[e,o]}function nn(t,e){let[o,n]=Nn(t);return o<0?e:m(e,o,n)}function sn(){let t=Vn();if(Ce)t.set("object",Ce);else if(se){let e=Z(se)[0];t.set("object",c.sites[e]?e:String(se)),t.set("year",String(x[ie]))}return t}function Un(t){let e=s("related"),o=s("related-links");e.hidden=t.length===0,o.replaceChildren();for(let n of t){let a=T("button",c.models[n].name);a.dataset.target=n,a.append(S("right")),a.onclick=()=>{On(n)},o.append(a)}}function On(t,e=pt[bt]){return Object.hasOwn(c.essays,t)?qn(t):Je(c.sites[t].row,e,!0)}function jn(){y("directory").open&&y("directory").close(),s("share-state").replaceChildren(),i("share").hidden=c.offline,h(i("share"),"Скопировать ссылку"),Ue("story"),s("notes").scrollTop=0,s("story-body").scrollTop=0}async function qn(t){let e=c.essays[t],o=Qe();r?.stop();try{if(await lt(),Ae!==o)return;++fe,clearTimeout(Ke),se=0,Mo=0,ie=-1,Ce=t,Ht.classList.add("essay"),i("city-focus").hidden=!0,s("story-type").textContent=e.category,s("story-title").textContent=c.models[t].name,s("duration").textContent="Иллюстрация вне карты",s("fact").textContent=e.lead,s("dimensions").textContent="",s("approximation").textContent=e.note,s("phases").hidden=!0,s("phases").replaceChildren();let n=s("essay-text");n.replaceChildren(),n.hidden=!1;for(let[a,p]of e.sections)n.append(T("h3",a),T("p",p));Un(e.related),s("accuracy").open=!0,N(s("references"),[...e.sections.flatMap(([,,a])=>a),...c.places.entries.includes(t)?c.places.references:[]]),jn(),Ee(sn()),Le.set(t)}catch{if(Ae!==o)return;y("directory").open?s("count").textContent=Ne:Xn(Ne)}}function Bn(t,e){if(x[e]<2026&&ge.has(Z(t)[0]))return ni}function $n(t,e){Ce="",i("city-focus").hidden=!c.city,Ht.classList.remove("essay"),s("essay-text").hidden=!0,s("essay-text").replaceChildren();let o=Z(t),n=o[0],a=c.models[n],[p,d,f]=ki(o),M=c.sites[n]?"Архитектура и памятники":o[6]==="survey"?"По контуру карты":c.landscape[o[6]]?.[2]??an[o[6]][0];s("story-type").textContent=`${M} · № ${t}`,s("story-title").textContent=to(o),Un(c.related[n]??[]),s("fact").textContent=p,s("approximation").textContent=d,s("duration").textContent=`В модели ${Wn(o)}`,s("dimensions").textContent=a?`Габариты модели ${a.size.map(k).join(" × ")} м.`:"";let w=s("references");if(N(w,f),o[8]){let z={n:"node",r:"relation",w:"way"}[o[8][0]];z&&O(w,`Место на OpenStreetMap · ${o[8]}`,`https://www.openstreetmap.org/${z}/${o[8].slice(1)}`)}let v=s("phases");v.replaceChildren();let E=vt(t);if(v.hidden=E.length<2,!v.hidden)for(let z of E){let $=Z(z),V=T("button",String($[1]));h(V,`${to($)} · ${$[1]}`),u(V,t===z),V.onclick=()=>{Je(z,G($[1]),!0)},v.append(V)}let I=i("first"),F=i("last"),[_,L]=Nn(o);I.hidden=_<0,F.hidden=L<0||L===_,I.hidden||(I.textContent=`Первый · ${x[_]}`),F.hidden||(F.textContent=`Последний · ${x[L]}`),I.onclick=()=>{ke(_)},F.onclick=()=>{ke(L)},Mo=t,Le.set(n,Bn(t,e),t)}function rn(t){C(Me,t),i("prior").disabled=t<=0,i("following").disabled=t>=R}async function ke(t,e=se){if(!e||!Ht.open)return;clearTimeout(Ke);let o=++fe,n=m(t,0,R),a=x[n];rn(n);let p=xt(e,n),d=p??e;i("city-focus").disabled=!0,s("visibility").textContent=`Карта ${a} года…`;try{let f=await r.inspect(d,n);if(o!==fe||!Ht.open)return;if(!f)throw new Error("Cannot display this date");i("city-focus").disabled=!1;let M=nn(Z(d),n);if(s("city-focus-label").textContent=M===n?"Показать на 3D-карте":`Показать на 3D-карте · ${x[M]} год`,(Mo!==d||Le.study!==Bn(d,n))&&$n(d,n),se=d,ie=n,h(i("share"),"Скопировать ссылку"),s("share-state").textContent="",Ee(sn()),p)s("visibility").textContent=`${a} год · объект на 3D-карте`;else{let w=vt(d),v=a<Z(w[0])[1],E=a>=Z(w[w.length-1])[2];s("visibility").textContent=v?`В ${a} году объекта ещё нет.`:E?`В ${a} году этого объекта уже нет.`:`В ${a} году на этом месте перерыв между постройками.`}}catch{if(o!==fe)return;s("visibility").textContent=Ne,ie>=0&&rn(ie),i("city-focus").disabled=ie<0}}async function Je(t,e,o=!1){let n=Qe();r?.stop();try{if(await lt(),Ae!==n)return;t=et.redirects[t]??t;let a=Z(t),p=e;if(p<0&&(p=pt[bt]),o&&(p=nn(a,p)),Ae!==n)return;(!Ht.open||Ce)&&(se=t,ie=p,$n(t,p)),jn(),await ke(p,t)}catch{if(Ae!==n)return;y("directory").open?s("count").textContent=Ne:Xn(Ne)}}function yi(t){i("city-focus").onclick=()=>{if(!se||ie<0)return;let e=se,o=nn(Z(e),ie);Ht.addEventListener("close",()=>t(e,o),{once:!0}),Ht.close()},Ht.addEventListener("cancel",e=>{Le.expanded()&&(e.preventDefault(),Le.expand(!1))}),Ht.addEventListener("close",()=>{Ht.open||(r?.stop(),fe++,Qe(),clearTimeout(Ke),Le.close(),Ce="",Ht.classList.remove("essay"),se=0,Mo=0,ie=-1,Ee())}),Me.oninput=()=>{let e=Me.valueAsNumber;fe++,r?.stop(),i("city-focus").disabled=!0,rn(e),s("visibility").textContent=`Год ${x[e]}`,clearTimeout(Ke),Ke=window.setTimeout(()=>{ke(e)},90)},Me.onchange=()=>{ke(Me.valueAsNumber)},i("prior").onclick=()=>{ke(Me.valueAsNumber-1)},i("following").onclick=()=>{ke(Me.valueAsNumber+1)},i("share").onclick=async()=>{let e=fe,o=sn(),n=location.origin+location.pathname+"#"+o.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(n),e!==fe)return;s("share-state").textContent="Ссылка на этот объект скопирована.",h(i("share"),"Ссылка скопирована")}catch{if(e!==fe)return;let a=s("share-state"),p=T("input");p.value=n,p.readOnly=!0,p.setAttribute("aria-label","Ссылка на объект"),a.replaceChildren(p),p.focus(),p.select()}}}var pt={a:0,b:R},bt="b",Ae=0;function Qe(){return++Ae}function Ze(t,e,o){x.includes(t)&&x.includes(e)&&(pt.a=G(t),pt.b=G(e)),bt=o}var Ne="Не удалось загрузить данные. Попробуйте ещё раз.";function Ue(t){r?.stop(),Ae++;let e=y(t);e.open||e.showModal()}function Xn(t){Kt(t)}function Vn(){let t=x[pt.a],e=x[pt.b],o=new URLSearchParams;return o.set("compare",`${t},${e}`),bt==="a"&&o.set("active","a"),r?.save(o),o}function Ee(t=Vn()){let e=`#${t.toString().replaceAll("%2C",",")}`;!c.offline&&location.hash!==e&&history.replaceState(null,"",e)}function Gn(t){let e=c.timeline[0];for(let o of c.timeline){if(o[0]>t)break;e=o}return e}function Hn(t){return r.choose(m(t,0,R))}function Yn(){s("dates-side").textContent=`3D-карта · ${x[pt[bt]]}`;let t=b("jump");t.value=String(x[pt[bt]]),s("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let e=s("event-list");e.replaceChildren();let o;for(let[n,a]of c.timeline){let p=T("button");p.append(T("b",String(n)),T("span",a)),p.onclick=()=>{y("events").close(),Hn(G(n))},n<=x[pt[bt]]&&(o=p),e.append(p)}o?.setAttribute("aria-current","true"),Ue("events"),s("events").querySelector(".dialog-body")?.scrollTo(0,0)}function gi(){b("jump").oninput=()=>{let t=b("jump").valueAsNumber;s("nearest").textContent=Number.isFinite(t)&&t>=1010&&t<=2026?`Откроется карта ${x[G(t)]} года.`:"Выберите год с 1010 по 2026."},s("go").onsubmit=t=>{t.preventDefault();let e=G(b("jump").valueAsNumber);y("events").close(),Hn(e)}}var an={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},to=t=>et.houses[t[0]]?.[0]??(t[6]==="lyceum"?"Демидовский лицей":c.models[t[0]]?.name??"Объект"),Wn=t=>t[2]>2026?`с ${t[1]} года`:`${t[1]}–${t[2]-1}`,cn=t=>t.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),xi=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),Kn={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},wi={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function Mi(){let t=new Map;return et.objects.forEach((e,o)=>{!e||!Object.hasOwn(c.landscape,e[6])||(t.has(e[6])||t.set(e[6],[]),t.get(e[6]).push(o))}),t}function ki(t){let e=t[0],o=et.houses[e],n=c.landscape[t[6]];if(n)return[n[2],n[3],n[4]];if(c.stories[e])return c.stories[e];if(o){let[,f,M,w,v,E,I,F,_]=o,L={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(v?F==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+M+(I?" по данным карты":" по оценке")+". Высота стен "+k(f)+" м"+(E?" по данным карты":" по расчёту")+". Крыша "+(L[w]??w)+(_?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",F]]}let[,a,p]=an[t[6]],d=t[6]==="tree"||t[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[a,d,p]}var ko="sites",Ao=36,ln=0,Jn=new Map;function Ai(t,e){let o=Jn.get(t);if(o)return o;let n=cn([to(e),e[0],e[8],an[e[6]]?.[0],c.landscape[e[6]]?.[2],Kn[e[0]],wi[e[7]]].join(" "));return Jn.set(t,n),n}function Qn(t,e,o,n){let a=T("button",void 0,"item");if(c.models[t]){let d=T("img");d.alt="",d.width=132,d.height=88,d.loading="lazy",d.src=U(t),a.append(d)}else a.append(T("span",`№ ${n}`,"overline"));let p=T("span",e,"name");return p.append(T("small",o)),a.append(p,S("right")),a}function Ei(t,e){if(typeof t=="string"){let a=Qn(t,c.models[t].name,c.essays[t].category);return a.dataset.essay=t,a.onclick=()=>{On(t)},a}let o=Z(t),n=Qn(o[0],to(o),`${Wn(o)} · № ${t}`,t);return n.dataset.row=String(t),n.onclick=()=>{Je(t,e,!0)},n}async function Eo(t=!0){let e=++ln,o=pt[bt],n=ko,a=s("rows"),p=s("count");i("more").hidden=!0,t&&(Ao=36,s("matches").scrollTop=0,a.replaceChildren());for(let d of document.querySelectorAll("[data-filter]"))u(d,d.dataset.filter===ko);p.textContent="Открываем каталог…";try{await lt();let d=et;if(e!==ln||!y("directory").open)return;let f=cn(b("search").value),M=f&&/^\d+$/.test(f)?Number(f):0,w=f.split(" ").filter(Boolean).map(j=>xi.get(j)??j),v=j=>w.every(Q=>j.includes(Q)),E=[],I=j=>{if(d.redirects[j]){if(!M)return;j=d.redirects[j]}let Q=d.objects[j];if(Q&&!(n==="frame"&&!ut(j,x[o]))&&!(M&&j!==(d.redirects[M]??M))){if(!M&&w.length){let rt=Ai(j,Q);if(!v(rt))return}E.push(j)}},F=w.length>0&&!M,_=(j,Q)=>Z(j)[1]-Z(Q)[1];if(n==="sites"&&!M){for(let{row:j}of Object.values(c.sites))I(j);if(w.length){let j=new Set;for(let[Q,rt]of Mi())for(let ct of rt){let Et=Q+"/"+Z(ct)[0];j.has(Et)||(j.add(Et),I(ct))}}F&&E.sort(_)}else if(M)I(M);else{for(let Q=1;Q<d.objects.length;Q++)I(Q);let j=Q=>{let rt=Z(Q);return c.sites[rt[0]]?0:rt[6]==="survey"?1:rt[6]==="grove"?3:2};E.sort((Q,rt)=>{let ct=j(Q);return ct-j(rt)||(F&&ct===0?_(Q,rt):0)})}let L=n==="frame"||M?[]:Object.keys(c.essays).filter(j=>v(cn([c.models[j].name,c.essays[j].category,Kn[j]].join(" ")))),z=F&&n==="sites"?[...E,...L]:[...L,...E],$=z.length;p.textContent=$?`Найдено ${k($)}${n==="frame"&&o>=0?` · ${x[o]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let V=document.createDocumentFragment();for(let j of z.slice(0,Ao))V.append(Ei(j,o));a.replaceChildren(V),i("more").hidden=$<=Ao}catch{e===ln&&(p.textContent=Ne)}}function Zn(t=""){ko="sites";let e=b("search");e.value=t,Ue("directory"),Eo()}function Ti(){i("locate").onclick=()=>Zn(),b("search").oninput=()=>{Eo()},i("more").onclick=()=>{Ao+=36,Eo(!1)};for(let t of document.querySelectorAll("[data-filter]"))t.onclick=()=>{ko=t.dataset.filter??"sites",Eo()}}var fn=["map","walk","run","fly"],ts=fn.slice(1),es=6,os=1500;function Ot(t){return t.mode==="walk"||t.mode==="run"}function ns(t,e=!1){return t.mode==="run"||e?5:2.9}var eo={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function hn(t,e){return{...eo,tilt:t<e*.8?47:eo.tilt}}var oo=Math.PI/180,To=t=>Math.sin(oo*t),Ro=t=>Math.cos(oo*t);function no(t,e){let[o,n]=e.origin,[a,p]=e.grid;return t.x=m(t.x,o+6,o+(a-1)*e.cell-6),t.y=m(t.y,n+6,n+(p-1)*e.cell-6),t.heading=(t.heading%360+540)%360-180,t.tilt=m(t.tilt,t.mode==="map"?12:-77,Ot(t)?74:90),t.distance=t.mode==="fly"?m(t.distance,es,os):m(t.distance,18,7200),t}function dn(t,e,o=eo){let n=t?.split(",");if(!n||n.length!==6||!n.every(E=>/^-?\d{1,5}(\.\d{1,4})?$/.test(E)))return{...o};let[a,p,d,f,M,w]=n.map(Number),v=fn[w];return v?no({x:a,y:p,distance:d,heading:f,tilt:M,mode:v},e):{...o}}function Fo(t){return[t.x,t.y,t.distance,t.heading,t.tilt,fn.indexOf(t.mode)].map(e=>Math.round(e*100)/100).join(",")}function So(t,e,o){let n=To(t.heading),a=Ro(t.heading),p=To(t.tilt),d=Ro(t.tilt),f=[n*d,a*d,-p],M=[a,-n,0],w=[n*p,a*p,d],v=t.mode==="map",E=v?t.distance:0,I=t.x-E*f[0],F=t.y-E*f[1],_=Math.max(0,e.level(t.x,t.y)),L=v?Math.max(_+Math.min(11,E*.09)+E*p,e.level(I,F)+2):_+(Ot(t)?1.72:t.distance),z=(v?.41:.57)*Math.max(1,Math.min(1.7,.87/o));return{eye:[I,F,L],right:M,up:w,forward:f,horizontal:z*o,vertical:z,near:v?Math.max(.35,E*.005):.14,far:15e3}}function Ri(t,e,o,n){let a=e-t.eye[0],p=o-t.eye[1],d=n-t.eye[2],f=w=>w[0]*a+w[1]*p+w[2]*d,M=f(t.forward);return{x:.5+f(t.right)/(2*M*t.horizontal),y:.5-f(t.up)/(2*M*t.vertical),depth:M}}function un(t,e,o,n){let a=(o*2-1)*t.horizontal,p=(1-n*2)*t.vertical,d=t.forward.map((E,I)=>E+a*t.right[I]+p*t.up[I]);if(d[2]>-.1)return;let[f,M,w]=t.eye,v=-w/d[2];for(let E=0;E<4;E++)v=(Math.max(0,e.level(f+v*d[0],M+v*d[1]))-w)/d[2];if(!(v<=0||v>t.far))return{x:f+v*d[0],y:M+v*d[1]}}function Te(t,e,o){let n=To(t.heading),a=Ro(t.heading);t.x+=e*a+o*n,t.y+=o*a-e*n}function Fi(t,e,o,n,a=.5,p=.5){let d=un(So(t,e,o),e,a,p);t.distance=m(t.distance*n,18,7200);let f=un(So(t,e,o),e,a,p);d&&f&&(t.x+=d.x-f.x,t.y+=d.y-f.y)}var pn=new TextDecoder("utf-8",{fatal:!0});function ft(t){if(!t)throw new Error("Повреждены данные 3D-карты")}function Si(t,e){let o=new DataView(e).getUint32(0,!0);ft(o%4===0&&o+4+4*t.count*(13+t.eras.length)===e.byteLength);let n=JSON.parse(pn.decode(new Uint8Array(e,4,o))),a=new Float32Array(e,4+o);ft(n.format===t.format&&a.every(Number.isFinite)&&n.binding.length===3&&n.binding[0]===c.world&&n.binding[1]===c.catalogue&&n.binding[2]===c.assets["profiles.bin"]&&n.dates.length===x.length&&n.extra.length+c.count===t.count&&Object.keys(n.houses).length+c.blocks===t.blocks);for(let[d,f,M,w,v]of n.dates){ft(t.eras.includes(d)&&t.seasons.includes(f)&&t.seasons.includes(M)&&Number.isFinite(w)&&w>=0&&w<=1&&v.length<100);for(let[E,I,F]of v)ft(Number.isInteger(E)&&E>0&&E<=c.count&&Z(E)[6]==="navigation"&&Number.isFinite(I)&&Number.isFinite(F))}for(let d of n.extra){let[f,M,w]=d;ft(d.length===11&&Number.isInteger(M)&&Number.isInteger(w)&&M>=1010&&M<w&&w<=2027&&(d[6]==="tree"&&f==="tilia"||d[6]==="survey"&&Object.hasOwn(n.houses,f)))}let p=new Set;for(let d of t.quarters){let f=n.quarters[d];ft(f.length>0&&Object.hasOwn(c.assets,`city3d-tile-${d}.bin`));for(let M of f){ft(Number.isInteger(M)&&M>0&&M<=t.count&&!p.has(M));let w=M<=c.count?Z(M)[0]:n.extra[M-c.count-1][0];ft(Object.hasOwn(et.houses,w)||Object.hasOwn(n.houses,w)&&n.houses[w][9]===`city3d-tile-${d}.bin`),p.add(M)}}return ft(p.size===t.blocks),{plan:n,fields:a}}function ss(t,e,o,n){let[a,p]=t.grid;ft(o.byteLength===a*p*2);let d=new Int16Array(o),f=new Float32Array(d.length),M=0;for(let v=0;v<f.length;v++){M=(v%a===0?0:M)+d[v];let E=M*.01+(n?.values[v]??0);ft(E>=-100&&E<=300),f[v]=E}return{era:e,values:f,level:(v,E)=>{let I=(v-t.origin[0])/t.cell,F=(E-t.origin[1])/t.cell;if(I<0||I>=a-1||F<0||F>=p-1)return-20;let _=Math.floor(I),L=Math.floor(F),z=L*a+_,$=I-_,V=F-L;return(f[z]*(1-$)+f[z+1]*$)*(1-V)+(f[z+a]*(1-$)+f[z+a+1]*$)*V}}}var Ii={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},_i=[0,1,3,3,2,0];function Io(t,e,o=!1){let{count:n,origin:a,size:p,parts:d}=ht(t),f=new Float32Array(n*4),M=new Uint32Array(f.buffer),w=0;for(let{points:E,rgbm:I}of d){let F=e.get(I);ft(F!==void 0);let _=o&&F===5;_&&ft(E.length%18===0);let L=I&16777215|(_?11:F)<<24;for(let z=0;z<E.length;z+=3)f[w++]=a[0]+p[0]*(E[z]/65535),f[w++]=a[1]+p[1]*(E[z+1]/65535),f[w++]=a[2]+p[2]*(E[z+2]/65535),M[w++]=_?L|_i[z/3%6]<<28:L}let v=Math.hypot(...a.map((E,I)=>Math.max(Math.abs(E),Math.abs(E+p[I]))));return ft(v>0&&v<2e3),{data:f,radius:v,top:a[2]+p[2],bottom:a[2]}}function is(t,e){let o=e.reduce((p,d)=>p+(t.get(Z(d)[0])?.data.length??0)/4,0),n=new Float32Array(o*5),a=0;for(let p of e){let d=t.get(Z(p)[0]);ft(d);for(let f=0;f<d.data.length;f+=4)n[a++]=d.data[f],n[a++]=d.data[f+1],n[a++]=d.data[f+2],n[a++]=d.data[f+3],n[a++]=p}return n}var zi=class vi{constructor(e,o,n,a,p){this.meta=e,this.plan=o,this.fields=n,this.base=a;for(let[w,v]of Object.entries(o.palette)){ft(/^[0-9a-f]{8}$/.test(w));let E=w.match(/../g)??[];this.palette.set(Number.parseInt(E.reverse().join(""),16),Ii[v]??0)}let{base:d,overview:f}=JSON.parse(pn.decode(p)),M=new Map;for(let w=1;w<=e.count;w++){let v=w>c.count?o.extra[w-c.count-1][0]:Z(w)[0];if(this.forms.has(v)||(ft(Object.hasOwn(d,v)),this.forms.set(v,Io(Y(d[v]),this.palette))),et.redirects[w]||Object.hasOwn(et.houses,v)||Object.hasOwn(o.houses,v))continue;let E=M.get(v)??[];E.push(w),M.set(v,E)}for(let[w,v]of M){let E=this.forms.get(w);ft(E&&Object.hasOwn(c.assets,`mesh-${w}.bin`)),this.groups.push({key:w,rows:v,form:E,coarse:Object.hasOwn(f,w)?Io(Y(f[w]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(w)||["tree","garden","grove","avenue"].includes(Z(v[0])[6])})}this.tiles=new Map(e.quarters.map(w=>[w,o.quarters[w]])),ft(Object.keys(d).length===this.forms.size&&Object.keys(f).every(w=>M.has(w))),Rt(o.extra,o.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(e,o){let n=c.city;ft(n?.format==="Y3D1"&&n.grid.every(v=>Number.isInteger(v)&&v>1&&v<=4096)&&n.count>=c.count&&n.count<=1e5&&n.cell>0&&n.cell<=20);let a=n.eras[n.eras.length-1],[p,d,f]=await Promise.all([H("city3d-layout.bin",e,o),H("city3d-forms.bin",e,o),H(`city3d-land-${a}.bin`,e,o),lt()]);e.throwIfAborted();let{plan:M,fields:w}=Si(n,p);return new vi(n,M,w,ss(n,a,f),d)}async detail(e,o){let n=await H(e,o);if(e.startsWith("mesh-"))return Io(n,this.palette).data;let a=Number(e.slice(12,-4)),p=this.tiles.get(a),d=JSON.parse(pn.decode(n));ft(p&&Object.keys(d).length===p.length);let f=new Map;for(let M of p){let w=Z(M)[0];ft(Object.hasOwn(d,w)),f.set(w,Io(Y(d[w]),this.palette,!0))}return is(f,p)}epoch(e,o,n){let[a,p,d,f,M]=this.plan.dates[e];ft(a===o.era);let w=this.meta.count,v=this.fields,E=this.meta.eras.indexOf(a)+13,I=new Float32Array(Math.ceil((w+1)/256)*4096);for(let L=0;L<w;L++){let z=L+1,$=Z(z),V=z*16;I[V]=v[L],I[V+1]=v[w+L],I[V+2]=v[E*w+L],I[V+3]=v[2*w+L];for(let j=0;j<3;j++)I[V+4+j]=v[(3+j)*w+L],I[V+8+j]=v[(6+j)*w+L],I[V+12+j]=v[(9+j)*w+L];I[V+7]=v[12*w+L],I[V+11]=et.redirects[z]||!ut(z,x[e])?$[2]:$[1],I[V+15]=$[2]}for(let[L,z]of this.plan.growth){let $=z[e];if($)for(let V=4;V<=6;V++)I[L*16+V]*=$}for(let[L,z,$]of M)I[L*16]=z,I[L*16+1]=$;n&&ci(I,Z,n.clearings);let F=cs(x[e]),_;if(x[e]<2026){let L=new Rs(this,{index:e,positions:I,surface:o},void 0,!0);_=ei(this,x[e],F,I,o,Z,L)}return{forest:_,index:e,surface:o,covers:[p,d],blend:f,positions:I,gardens:F,gardenKey:F.join("/"),december:n}}async prepare(e,o,n){let a=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let f of o)a.set(f.surface.era,Promise.resolve(f.surface));let p=new Map;for(let f of new Set(e)){let M=o.find(I=>I.index===f);if(M){p.set(f,Promise.resolve(M));continue}let w=this.plan.dates[f][0],v=a.get(w)??H(`city3d-land-${w}.bin`,n).then(I=>ss(this.meta,w,I,this.base));a.set(w,v);let E=x[f]===2026?H("city3d-december.bin",n).then(li):void 0;p.set(f,Promise.all([v,E]).then(([I,F])=>this.epoch(f,I,F)))}let d=new Map(await Promise.all(Array.from(p,async([f,M])=>[f,await M])));return e.map(f=>{let M=d.get(f);return ft(M),M})}};function rs([t,e]){return{x:(t.x+e.x)/2,y:(t.y+e.y)/2,span:Math.max(3,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x)}}function so(t){t.mode!=="map"&&(t.distance=t.mode==="fly"?Math.max(100,t.distance*1.6):Math.min(t.distance,260),t.mode="map",t.tilt=42)}function Di(t,e){let o=new Set,n=new Map,a=s("city-stick"),p=s("city-pins"),d=a.querySelector("span"),f={x:0,y:0},M=0,w=0,v,E=!1,I=0;function F(P){let nt=e.current();if(!nt||!c.city)return;let at=nt.display.view,mt=at.mode;P(at),mt!=="map"&&at.mode==="map"&&yt(),no(at,c.city),e.move()}function _(P,nt){let at=e.current();if(!at)return;let{display:mt,renderer:Ft}=at;F(dt=>{if(dt.mode==="fly"){dt.distance/=P;return}if(Ot(dt)){P>1?so(dt):at.streets?.move(dt,0,.45*ns(dt));return}let St=t.getBoundingClientRect(),It=mt.layout==="side"?2:1,Pt=nt?(nt.x-St.left)/St.width*It:.5,he=nt?(nt.y-St.top)/St.height:.5;Fi(dt,Ft.surface(),St.width/St.height/It,P,Pt-Math.floor(Pt),he)})}function L(P,nt){let at=e.current();if(!at)return;let{renderer:mt,display:Ft}=at,dt=t.getBoundingClientRect(),St=dt.width/(Ft.layout==="side"?2:1);F(It=>{let Pt=nt.x-P.x,he=nt.y-P.y;if(It.mode!=="map"||E){It.heading+=Pt*(It.mode==="map"?.28:-.25),It.tilt-=he*.2;return}let Tn=mt.surface(),je=So(It,Tn,St/dt.height),$o=Ie=>un(je,Tn,(Ie.x-dt.left)/St-I,(Ie.y-dt.top)/dt.height),Fe=$o(P),Se=$o(nt),be=2*je.vertical*It.distance/dt.height;Fe&&Se&&Math.hypot(Fe.x-Se.x,Fe.y-Se.y)<Math.max(12,be*Math.hypot(Pt,he)*9)?(It.x+=Fe.x-Se.x,It.y+=Fe.y-Se.y):Te(It,-Pt*be,he*be/Math.max(.22,Math.sin(oo*It.tilt)))})}t.oncontextmenu=p.oncontextmenu=P=>P.preventDefault(),t.onpointerdown=p.onpointerdown=P=>{if(!e.current()||P.button>2||n.size>=2)return;let nt=P.target instanceof HTMLButtonElement?P.target:void 0;if(nt&&P.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(P.pointerId),n.set(P.pointerId,{x:P.clientX,y:P.clientY}),n.size>1){v=void 0;return}E=P.button!==0||P.shiftKey,I=e.current()?.display.layout==="side"&&P.clientX-t.getBoundingClientRect().left>=t.clientWidth/2?1:0,v=E?void 0:{x:P.clientX,y:P.clientY,pin:nt}},t.onpointermove=P=>{let nt=n.get(P.pointerId);if(!nt)return;let at={x:P.clientX,y:P.clientY};if(v&&Math.hypot(v.x-at.x,v.y-at.y)<5)return;v=void 0;let mt=n.size===2?rs([...n.values()]):void 0;if(n.set(P.pointerId,at),!mt)return L(nt,at);let Ft=rs([...n.values()]),dt=e.current();dt&&!Ot(dt.display.view)&&_(mt.span/Ft.span,Ft),F(St=>{St.heading+=(mt.angle-Ft.angle)/oo,St.tilt-=(Ft.y-mt.y)*.25})},t.onpointerup=P=>{let nt=n.has(P.pointerId)&&n.size===1?v:void 0;if(n.delete(P.pointerId),v=void 0,nt){if(nt.pin)return nt.pin.click();let at=t.getBoundingClientRect();e.pick((P.clientX-at.left)/at.width,(P.clientY-at.top)/at.height)}},t.onpointercancel=t.onlostpointercapture=P=>{n.delete(P.pointerId),v=void 0},t.onwheel=p.onwheel=P=>{if(!e.current()||P.ctrlKey&&P.deltaMode!==0)return;P.preventDefault();let nt=P.deltaMode===0?1:P.deltaMode===1?17:240;_(Math.exp(m(P.deltaY*nt*.0017,-.54,.54)),{x:P.clientX,y:P.clientY})};let z=()=>F(P=>{so(P),P.tilt=P.tilt>=89.99?hn(t.clientWidth,t.clientHeight).tilt:90}),$=()=>F(P=>{P.heading=0}),V=()=>F(P=>Object.assign(P,hn(t.clientWidth,t.clientHeight)));i("city-in").onclick=()=>_(.7),i("city-out").onclick=()=>_(1/.7),i("city-plan").onclick=z,i("city-north").onclick=$,i("city-reset").onclick=V,i("city-left").onclick=()=>F(P=>{P.heading-=22.5}),i("city-right").onclick=()=>F(P=>{P.heading+=22.5}),i("city-up").onclick=()=>F(P=>{P.tilt-=12}),i("city-down").onclick=()=>F(P=>{P.tilt+=12});for(let P of ts)i(`city-${P}`).onclick=()=>e.travel(P);let j=(...P)=>Number(P.some(nt=>o.has(nt)));function Q(P){let nt=e.current();if(!nt)return;let at=f.x+j("KeyD","ArrowRight")-j("KeyA","ArrowLeft"),mt=f.y+j("KeyW","ArrowUp")-j("KeyS","ArrowDown"),Ft=P/Math.max(1,Math.hypot(at,mt));F(dt=>{if(dt.heading+=(j("KeyE")-j("KeyQ"))*68*P,dt.tilt+=(j("KeyF")-j("KeyR"))*46*P,Ot(dt)){let St=ns(dt,j("ShiftLeft","ShiftRight"));nt.streets?.move(dt,at*Ft*St,mt*Ft*St)}else if(dt.mode==="fly"){let St=j("PageUp")-j("PageDown");dt.distance*=Math.exp(St*P);let It=m(dt.distance*.55,12,240);Te(dt,at*Ft*It,mt*Ft*It)}else Te(dt,at*dt.distance*.46*Ft,mt*dt.distance*.46*Ft)})}function rt(P){if(M=0,!e.current()||document.querySelector("dialog[open]"))return yt();!f.x&&!f.y&&!Mt.some(nt=>o.has(nt))||(Q(m((P-w)/1e3,0,.12)),w=P,M=requestAnimationFrame(rt))}function ct(){M||(w=performance.now(),Q(.04),M=requestAnimationFrame(rt))}function Et(){f={x:0,y:0},d&&(d.style.transform="")}function yt(){o.clear(),n.clear(),v=void 0,Et(),cancelAnimationFrame(M),M=0}function Dt(P){if(!a.hasPointerCapture(P.pointerId))return;let nt=a.getBoundingClientRect(),at=P.clientX-nt.x-nt.width*.5,mt=P.clientY-nt.y-nt.height*.5,Ft=Math.max(26,Math.hypot(at,mt));f={x:at/Ft,y:-mt/Ft},d&&(d.style.transform=`translate(${f.x*26}px,${-f.y*26}px)`),ct()}a.onpointerdown=P=>{a.setPointerCapture(P.pointerId),Dt(P)},a.onpointermove=Dt,a.onpointerup=a.onpointercancel=a.onlostpointercapture=Et;let Mt=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",P=>{if(document.querySelector("dialog[open]")||P.defaultPrevented||P.metaKey||P.ctrlKey||P.altKey||s("city").hidden)return;let nt=e.current()?.display.view;if(P.key==="Escape")nt&&nt.mode!=="map"?e.travel("map"):e.exit();else{if(!nt||P.target instanceof HTMLInputElement)return;if(Mt.includes(P.code)){if((P.code==="PageUp"||P.code==="PageDown")&&nt.mode!=="fly")return;if(o.has(P.code))return P.preventDefault();o.add(P.code),ct()}else if(P.code==="ShiftLeft"||P.code==="ShiftRight"){Ot(nt)&&o.add(P.code);return}else if(P.code==="KeyN")$();else if(P.code==="KeyT")z();else if(P.code==="Digit0")V();else if(P.key==="+"||P.key==="="||P.code==="NumpadAdd")_(.8);else if(P.key==="-"||P.code==="NumpadSubtract")_(1.25);else if(P.key==="Enter"&&P.target===t)e.pick(.5,.5);else return}P.preventDefault()}),window.addEventListener("keyup",P=>o.delete(P.code)),window.addEventListener("blur",yt),yt}var as=["a","b"],Pi=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function cs(t){return Object.keys(c.landscape).filter(e=>{let[o,n]=c.landscape[e];return o<=t&&t<n})}let ls=Object.entries(c.december).filter(([,t])=>t.model),fs=ls.map(([,t])=>t.model),Ci=new Map(Object.entries(c.december).map(([t,e])=>[e.camera.join(","),t]));function mn(t,e){let o=dn(c.december[t].camera.join(","),c.city),n=_t.clientWidth/Math.max(1,_t.clientHeight)/(e==="side"?2:1);if(t==="square"&&n<1.39){let a=.41*n*m(.87/n,1,1.7);o.distance=Math.max(o.distance,76/a),o.x+=6,o.y-=8}else if(t==="firebird"&&n<.47){let a=m(5.55/(.9689999999999999*n)-13,0,17);o.x-=a*To(o.heading),o.y-=a*Ro(o.heading),o.tilt=-Math.atan(1.55/(13+a))/oo}return no(o,c.city)}function hs(t,e){let o=Fo(t);return Ci.get(o)??["square","firebird"].find(n=>Fo(mn(n,e))===o)}function vn(t){let e=s("winter-selection"),o=c.december[t];if(e.hidden=!o?.model,e.replaceChildren(),e.hidden)return;let n=T("button",o.title);h(n,"Подойти ближе · "+o.title),n.append(S("right")),n.onclick=()=>s("winter-stops").querySelector('[data-winter-look="'+t+'"]').click(),e.append(n,T("p",o.note))}function Li(t,e){let o=s("winter-tours"),n={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},a=v=>()=>{x[pt[bt]]===2026&&(Jt(),y("city-spots").close(),t(mn(v,st.layout)),_t.focus({preventScroll:!0}))};for(let[v,E]of Object.entries(c.december)){if(E.parent)continue;let I=T("button",n[v]);I.dataset.winter=v,h(I,n[v]+" · "+E.title+" · декабрь 2026 года"),I.onclick=a(v),o.append(I);let F=T("button",E.title);F.append(S("right")),F.onclick=a(v);let _=T("section");_.append(F,T("p",E.note));let L=T("div");L.className="winter-looks";for(let[z,$]of Object.entries(c.december)){if($.parent!==v)continue;let V=T("button",$.title);V.prepend(S("place")),V.dataset.winterLook=z,V.title=$.note,h(V,$.title+" · "+$.note),V.onclick=a(z),L.append(V)}L.childElementCount&&_.append(L),s("winter-stops").append(_)}N(s("winter-sources"),Gn(2026)[3]);for(let[v,E,I,F,_,L]of Pi){let z=T("button",v);z.prepend(S("place")),z.append(S("right")),z.onclick=()=>{y("city-spots").close(),t({...eo,x:E,y:I,distance:F,heading:_,tilt:L})},s("city-stops").append(z)}i("city-places").onclick=()=>{let v=x[pt[bt]];s("winter-places").hidden=v!==2026,s("winter-notes").open=!1,vn(v===2026?hs(st.view,st.layout):void 0);let E=s("street-places"),I=Tt?.epochs.find(z=>x[z.index]===v),F=Tt?.layers.get(I)?.street?.visits??[];E.hidden=!F.length,E.querySelector("details").open=!1,s("street-heading").textContent="Улицы на уровне глаз · "+v;let _=s("street-stops");_.replaceChildren();for(let[z,$,V,j,Q,rt]of F){let ct=T("button",$);ct.dataset.street=z,ct.prepend(S("walk")),ct.append(S("right")),ct.onclick=()=>{Jt(),y("city-spots").close(),t({x:V,y:j,distance:60,heading:Q,tilt:rt,mode:"walk"},!0),_t.focus({preventScroll:!0})},_.append(ct)}s("garden-heading").textContent="Сады и улицы · "+v;let L=s("garden-stops");L.replaceChildren();for(let z of cs(v)){let[,,$,V]=c.landscape[z],j=T("button",$);j.title=V,j.dataset.garden=z,j.append(S("right")),j.onclick=()=>{y("city-spots").close(),t(dn(c.gardenFocus[z].camera.join(","),c.city))};let Q=T("section");Q.dataset.area=z;let rt=T("details");rt.append(T("summary","История и источники"),T("p",V));let ct=T("div",void 0,"links");if(N(ct,c.landscape[z][4]),rt.append(ct),c.gardenFocus[z].walk){let Et=T("a","Прогулка по Стрелке · "+v);Et.href="/yaroslavl-walk#garden="+z+"&year="+v,rt.append(Et)}Q.append(j,rt),L.append(Q)}Ue("city-spots"),s("city-options").scrollTop=0};for(let v of[1010,1250,1500,1700,1800,1900,2026]){let E=T("span",String(v));E.style.left=`${100*G(v)/R}%`,s("city-ticks").append(E)}let p=s("city-seam"),d=v=>{let E=m(v,0,100);p.setAttribute("aria-valuenow",String(Math.round(E))),p.style.setProperty("--divide",`${E}%`),e(E)},f=()=>Number(p.getAttribute("aria-valuenow")),M=0,w=0;p.onpointerdown=v=>{p.setPointerCapture(v.pointerId),M=v.clientX,w=f()},p.onpointermove=v=>{p.hasPointerCapture(v.pointerId)&&d(w+100*(v.clientX-M)/s("city-map").clientWidth)},p.onkeydown=v=>{if(v.key==="ArrowLeft")d(f()-3);else if(v.key==="ArrowRight")d(f()+3);else if(v.key==="Home")d(0);else if(v.key==="End")d(100);else return;v.preventDefault(),v.stopPropagation()}}function _o(t,e){let{layout:o,active:n}=t;s("city").dataset.layout=o;let a=i("city-night");a.hidden=o==="one"?x[pt[n]]===2026:as.every(f=>x[pt[f]]===2026),u(a,!!t.night);for(let f of["one","side","curtain"])u(i(`city-${f}`),o===f);for(let f of as){let M=i(`city-${f}`);M.hidden=o==="one"&&f!==n,u(M,f===n);let w=M.querySelector("span"),v=M.querySelector("strong");w&&(w.textContent=o==="one"?"Год":f==="a"?"Слева":"Справа");let E=f===n?e:pt[f];v&&(v.textContent=String(x[E])),h(M,(o==="one"?"Выбрать дату":f==="a"?"Год слева":"Год справа")+" · "+x[E])}C(b("city-year"),e),i("city-prev").disabled=e<=0,i("city-next").disabled=e>=R;let[,p,d]=Gn(x[e]);s("winter-tours").hidden=x[e]!==2026||x[pt[n]]!==2026,s("city-era").textContent=p,h(i("city-dates"),`Ключевые даты · ${p}. ${d}`)}function Ni(t,e){let{view:o,layout:n,split:a}=t;if(!s("winter-tours").hidden){let F=hs(o,n),_=c.december[F]?.parent??F;for(let L of s("winter-tours").querySelectorAll("button"))L.dataset.winter===_?L.setAttribute("aria-current","location"):L.removeAttribute("aria-current")}let p=i("city-north").querySelector("svg");p&&(p.style.transform=`rotate(${-o.heading}deg)`);let d=o.mode==="map",f=o.mode==="fly";u(i("city-plan"),d&&o.tilt===90);for(let F of ts)u(i(`city-${F}`),o.mode===F);s("city-stick").hidden=d;let M=i("city-in"),w=i("city-out"),v=s("city-altitude");if(v.hidden===f&&(v.hidden=!f,M.replaceChildren(S(f?"altitude":"add")),w.replaceChildren(S(f?"altitude":"less")),h(M,f?"Подняться (+ или Page Up)":"Приблизить карту"),h(w,f?"Снизиться (− или Page Down)":"Отдалить карту")),f){let F=`${Math.round(o.distance)} м`;v.textContent!==F&&(v.textContent=F)}M.disabled=f?o.distance>=os:!d||o.distance<=18,w.disabled=f?o.distance<=es:d&&o.distance>=7200;let E=s("city-metre");if(E.hidden=!d,d){let F=e.frame(t).vertical*2*o.distance/Math.max(1,e.canvas.clientHeight),_=10**Math.floor(Math.log10(F*90)),L=_*([5,2,1].find(z=>z*_<=90*F)??1);E.style.width=`${L/F}px`,E.textContent=L>=1e3?`${k(L/1e3)} км`:`${k(L)} м`}let I=s("city-seam");I.hidden=n==="one",I.tabIndex=n==="curtain"?0:-1,I.setAttribute("aria-hidden",String(n!=="curtain")),I.setAttribute("aria-valuenow",String(Math.round(a))),I.setAttribute("aria-valuetext",`${Math.round(a)}% слева`),I.style.setProperty("--divide",`${n==="side"?50:a}%`)}var Ui=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function Oi(t,e,o,n){let a=s("city-pins"),{layout:p,view:d,active:f,split:M}=t;if(a.hidden||d.mode!=="map"||d.tilt<24||d.distance<225){a.replaceChildren();return}let w=o.frame(t),v=o.canvas.clientWidth,E=o.canvas.clientHeight,I=i("city-names").getBoundingClientRect().right,F=v<600?3:6,_=[];for(let[z,$]of o.epochs.entries()){let V=x[$.index],j=$.positions,Q=p==="one"?f:z===0?"a":"b",rt=p==="side"?v/2:v*M/100,ct=z===1?rt:0,Et=z===0&&p!=="one"?rt:v,yt=xt(t.selected,$.index),Dt=Ui.map(([Mt,P])=>[c.sites[Mt]?.row,P]);if(yt){let Mt=Dt.find(([P])=>P===yt)?.[1]??to(Z(yt));Dt.unshift([yt,Mt.length>27?`${Mt.slice(0,26)}…`:Mt])}for(let[Mt,P]of Dt){if(!Mt)continue;let nt=Z(Mt);if(V<nt[1]||V>=nt[2])continue;let at=Mt*16,mt=(e.forms.get(nt[0])?.top??0)*j[at+6],Ft=Ri(w,j[at],j[at+1],j[at+2]+mt);if(Ft.depth<60)continue;let dt=Ft.x*(p==="side"?v*.5:v)+(p==="side"?ct:0),St=Ft.y*E,It=P.length*3.9+15;if(!(dt-It<ct+10||dt+It>Math.min(v-76,Et-10)||St<(dt-It<I+10?128:68)||St>E-(v<616?157:115))&&!_.some(Pt=>Math.abs(Pt.x-dt)<It+Pt.half+15&&Math.abs(Pt.y-St)<69)&&(_.push({id:Mt,selected:Mt===yt,index:$.index,side:Q,title:P,x:dt,y:St,half:It}),_.filter(Pt=>Pt.side===Q).length>=F/(p==="one"?1:2)))break}}let L=new Map(Array.from(a.querySelectorAll("button"),z=>[z.dataset.pin,z]));for(let{id:z,selected:$,index:V,side:j,title:Q,x:rt,y:ct}of _){let Et=`${j}-${z}`,yt=L.get(Et)??T("button",Q);yt.dataset.pin=Et,yt.dataset.row=String(z),yt.style.left=`${Math.round(rt)}px`,yt.style.top=`${Math.round(ct)}px`,yt.setAttribute("aria-current",String($)),h(yt,`${Q} · ${x[V]}`),yt.onclick=()=>n(z,V,j),yt.isConnected||a.append(yt),L.delete(Et)}for(let z of L.values())z.remove()}var Re=class{constructor(t,e,o){this.gl=t;let n=t.createProgram();ft(n),this.program=n;for(let[a,p]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,o]]){let d=t.createShader(a);if(ft(d),t.shaderSource(d,p),t.compileShader(d),!t.getShaderParameter(d,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(d)??"Shader");t.attachShader(n,d),t.deleteShader(d)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(n)??"Pipeline")}gl;locations=new Map;program;at(t){return this.locations.has(t)||this.locations.set(t,this.gl.getUniformLocation(this.program,t)),this.locations.get(t)??null}use(t,e,o){let n=this.gl;n.useProgram(this.program),n.uniform3fv(this.at("eye"),t.eye),n.uniform3fv(this.at("rightAxis"),t.right),n.uniform3fv(this.at("upAxis"),t.up),n.uniform3fv(this.at("forwardAxis"),t.forward),n.uniform3fv(this.at("pivot"),e),n.uniform1f(this.at("span"),o);let{horizontal:a,vertical:p,near:d,far:f}=t;n.uniform4f(this.at("lens"),a,p,(f+d)/(f-d),-2*f*d/(f-d))}sampler(t,e,o){let n=this.gl;n.activeTexture(n.TEXTURE0+e),n.bindTexture(n.TEXTURE_2D,o),n.uniform1i(this.at(t),e)}};function io(t,e=!1){let o=t.createTexture();ft(o),t.bindTexture(t.TEXTURE_2D,o);for(let n of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,n,t.CLAMP_TO_EDGE);for(let n of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,n,e?t.LINEAR:t.NEAREST);return o}function ji(t,e,o){let n=io(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.R16F,e.grid[0],e.grid[1],0,t.RED,t.FLOAT,o.values),n}function qi(t,e,o){let n=io(t),a=e.slice(),p=x[o];for(let d=0;d<e.length;d+=16){let f=e[d+11]<=p&&p<e[d+15];if(a[d+3]=0,f&&p===2026){let M=Z(d/16);a[d+3]=+(M[6]==="site")}a[d+11]=f?Math.cos(e[d+3]):2,a[d+15]=Math.sin(e[d+3]);for(let M=0;M<3;M++)a[d+8+M]=Math.sqrt(e[d+8+M]),a[d+12+M]=Math.sqrt(e[d+12+M])}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,1024,e.length/4096,0,t.RGBA,t.FLOAT,a),n}function zo(t,e){let o=io(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),o}var ds=class{constructor(t,e,o){this.gl=t,this.size=e;let n=t.createFramebuffer();ft(n),this.buffer=n,t.bindFramebuffer(t.FRAMEBUFFER,n),this.depth=io(t,o),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,e,e,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.depth,0),o?(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)):(this.color=io(t),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e,e,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.color,0)),ft(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function us(t,e){let o=e?4:5,n=new Uint32Array(t.buffer,t.byteOffset,t.length),a=n.length/o;ft(a>0&&Number.isInteger(a)&&a%3===0);let p=2**Math.ceil(Math.log2(2*a)),d=new Uint32Array(p),f=new Uint32Array(n.length),M=a<65535?new Uint16Array(a):new Uint32Array(a),w=0;for(let E=0;E<a;E++){let I=E*o,F=0;for(let L=0;L<o;L++)F=Math.imul(F^n[I+L],2654435761);let _=(F^F>>>16)&p-1;for(;d[_];){let L=(d[_]-1)*o,z=0;for(;z<o&&f[L+z]===n[I+z];)z++;if(z===o)break;_=_+1&p-1}if(!d[_]){for(let L=0;L<o;L++)f[w*o+L]=n[I+L];d[_]=++w}M[E]=d[_]-1}let v=f.subarray(0,w*o);return{packed:v,indices:M,bytes:v.byteLength+M.byteLength}}var ro=class{constructor(t,e,o){this.gl=t;let n=o?16:20,{packed:a,indices:p,bytes:d}=e instanceof Float32Array?us(e,!!o):e;this.count=p.length;let f=t.createVertexArray(),M=t.createBuffer();ft(f&&M),this.vao=f,this.buffer=M,this.elements=t.createBuffer(),this.bytes=d,this.indexType=p.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,t.bindVertexArray(f),t.bindBuffer(t.ARRAY_BUFFER,M),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.elements),t.bufferData(t.ELEMENT_ARRAY_BUFFER,p,t.STATIC_DRAW);for(let w=0;w<3;w++)t.enableVertexAttribArray(w);t.vertexAttribPointer(0,3,t.FLOAT,!1,n,0),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!1,n,12),o?(t.bindBuffer(t.ARRAY_BUFFER,o),t.vertexAttribPointer(2,1,t.FLOAT,!1,4,0),t.vertexAttribDivisor(2,1)):t.vertexAttribPointer(2,1,t.FLOAT,!1,n,16),t.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function ps(t,e,o,n){let a=[],p=Math.min(t-1,Math.max(0,Math.round(e))),d=f=>Math.max(1,Math.floor(Math.max(o*.43,Math.abs(f-p))/n));for(let f=p;f>0;f-=d(f))a.push(f);a.push(0),a.reverse();for(let f=p+d(p);f<t-1;f+=d(f))a.push(f);return p!==t-1&&a.push(t-1),a}function Bi(t,e){let{forward:o,right:n,up:a,vertical:p,horizontal:d,eye:f}=t,w=[o,...[1,-1].flatMap(v=>[o.map((E,I)=>E*d+v*n[I]),o.map((E,I)=>E*p+v*a[I])])].map(([v,E,I])=>({nx:v,ny:E,bias:(v*(e.origin[0]-f[0])+E*(e.origin[1]-f[1])+I*((I>0?300:0)-f[2]))/e.cell}));return(v,E)=>{let I=0,F=e.grid[0]-1;for(let{nx:_,ny:L,bias:z}of w){let $=-(z+L*(L>0?E:v));if(_>0)I=Math.max(I,$/_);else if(_<0)F=Math.min(F,$/_);else if($>0)return}if(I<=F)return[I,F]}}var $i=class{constructor(t){this.gl=t,this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.UNSIGNED_SHORT,!1,4,0),t.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(t,e,o,n,a,p){let d=this.gl,f=p?15:36,M=ps(t.grid[0],(o-t.origin[0])/t.cell,a/t.cell,f),w=ps(t.grid[1],(n-t.origin[1])/t.cell,a/t.cell,f);this.count=(w.length-1)*(M.length*2+2);let v=new Uint16Array(this.count*2),E=0,I=Bi(e,t);for(let F=1;F<w.length;F++){let _=I(w[F-1],w[F]);if(!_)continue;let L=0,z=M.length-1;for(;L+1<z&&M[L+1]<_[0];)L++;for(;z>L+1&&M[z-1]>_[1];)z--;v[E++]=M[L],v[E++]=w[F];for(let $=L;$<=z;$++){let V=M[$];v[E++]=V,v[E++]=w[F],v[E++]=V,v[E++]=w[F-1]}v[E++]=M[z],v[E++]=w[F-1]}d.bindBuffer(d.ARRAY_BUFFER,this.buffer),this.count=E/2,d.bufferData(d.ARRAY_BUFFER,v.subarray(0,E),d.DYNAMIC_DRAW)}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Do(t,e,o,n,a){let p=e-t.eye[0],d=o-t.eye[1],f=n-t.eye[2],{right:M,up:w,forward:v,horizontal:E,vertical:I}=t,F=p*v[0]+d*v[1]+f*v[2];return F+a<t.near||Math.abs(p*M[0]+d*M[1])>F*E+a*(1+E)||Math.abs(p*w[0]+d*w[1]+f*w[2])>F*I+a*(1+I)?1/0:Math.max(F,.1)}var Xi=1024*1024,ao=56*Xi,Vi=3,Gi=18,Hi=class{constructor(t,e,o,n){this.world=e,this.redraw=o,this.notice=n,this.gl=t,this.instances=t.createBuffer();for(let{key:a,form:p,coarse:d}of e.groups)this.base.set(a,new ro(t,p.data,this.instances)),d&&this.overview.set(a,new ro(t,d.data,this.instances));for(let[a,p]of e.tiles){let d=`city3d-tile-${a}.bin`;this.streets.push({rows:p,batch:new ro(t,is(e.forms,p)),name:d})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(t,e){this.wanted.set(t,Math.max(e,this.wanted.get(t)??0));let o=this.detailed.get(t);return o&&(this.detailed.delete(t),this.detailed.set(t,o)),o}beginFrame(){if(this.staged.size){let t=new Set(this.ranked());for(let[e,o]of this.staged){if(!t.has(e))continue;for(let[a,p]of this.detailed){if(this.used+o.bytes<=ao)break;t.has(a)||(this.used-=p.bytes,p.dispose(),this.detailed.delete(a))}ft(this.used+o.bytes<=ao);let n=new ro(this.gl,o,e.startsWith("mesh-")?this.instances:void 0);this.detailed.set(e,n),this.used+=n.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let t=ao,e=[];for(let[o]of Array.from(this.wanted).sort((n,a)=>a[1]-n[1])){let n=this.costs.get(o)??0;if(!(n>t)&&(t-=n,e.push(o),e.length===Gi))break}return e}schedule(t){let e=this.ranked();this.priorities=new Set(e);for(let[n,a]of this.running)this.priorities.has(n)||a.abort();let o=e.some(n=>this.blocked.has(n));this.failed!==o&&(this.failed=o,this.notice(o)),this.queue=e.filter(n=>!this.detailed.has(n)&&!this.blocked.has(n)&&!this.running.has(n)),t?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<Vi&&this.queue.length;){let t=this.queue.shift();if(!t)break;let e=new AbortController;this.running.set(t,e);let o=e.signal;this.world.detail(t,o).then(n=>{if(o.aborted||!this.priorities.has(t))return;ft(n.byteLength<=ao);let a=us(n,t.startsWith("mesh-"));ft(a.bytes<=ao),this.costs.set(t,a.bytes),this.staged.set(t,a)}).catch(()=>{o.aborted||this.blocked.add(t)}).finally(()=>{this.running.delete(t),(!o.aborted||this.priorities.has(t))&&this.redraw(),this.drain()})}}list(t,e,o,n,a=!1){let{positions:p}=t,d=x[t.index],f=new Float32Array(this.world.meta.count),M=0,w=[],v=o/(e.vertical*2),E=a&&e.eye[2]<110,I=(F,_)=>{let L=F*16;if(d<p[L+11]||d>=p[L+15])return 1/0;let z=p[L],$=p[L+1],V=p[L+2];if(n){let j=1.42*n.span+_+90;return Math.abs(z-n.pivot[0])<j&&Math.abs($-n.pivot[1])<j?n.span:1/0}return Do(e,z,$,V,_)};for(let F of this.streets){let _=1/0;for(let z of F.rows){let $=this.world.forms.get(Z(z)[0]);_=Math.min(_,I(z,$?.radius??100))}if(!Number.isFinite(_)||E&&_>1400)continue;let L=!n&&_<v*(a?.36:1.1)?this.ask(F.name,v*15/_):void 0;w.push({batch:L||F.batch,first:0,count:0})}for(let F of this.world.groups){let{key:_,form:L,plant:z}=F;if(t.forest&&ge.has(_))continue;let $=t.december&&ai(_);$&&!this.bare.has(_)&&this.bare.set(_,[!1,!0].map(Mt=>new ro(this.gl,fi(t.december,L.top,Mt),this.instances)));let V=$?this.bare.get(_)[0]:this.base.get(_),j=$?this.bare.get(_)[1]:this.overview.get(_);if(!V)continue;let Q=[],rt=[],ct,Et=M,yt=`mesh-${_}.bin`,Dt=Object.hasOwn(c.sites,_);for(let Mt of F.rows){let P=Mt*16,nt=L.radius*Math.max(p[P+4],p[P+5],p[P+6]),at=I(Mt,nt);if(!Number.isFinite(at)||E&&!Dt&&at>(z?780:1150))continue;let mt=v*nt/at;if(!(mt<(a?z?2.4:1.7:.7))){if(!n&&!$&&(Dt?mt>45:z?at<29&&Q.length<4:mt>90&&at<105)&&(ct=this.ask(yt,Dt?mt*3:z?30/at:mt*.14),ct&&!a)){Q.push(Mt);continue}j&&mt>($?52:z?18:Dt?12:9)*(a?2:1)?rt.push(Mt):f[M++]=Mt}}M>Et&&w.push({batch:j??V,first:Et,count:M-Et}),rt.length&&(w.push({batch:V,first:M,count:rt.length}),f.set(rt,M),M+=rt.length),Q.length&&ct&&(w.push({batch:ct,first:M,count:Q.length}),f.set(Q,M),M+=Q.length)}return{objects:w,ids:f.subarray(0,M)}}draw({objects:t,ids:e}){let o=this.gl;o.bindBuffer(o.ARRAY_BUFFER,this.instances),o.bufferData(o.ARRAY_BUFFER,e,o.STREAM_DRAW);for(let{batch:n,first:a,count:p}of t)o.bindVertexArray(n.vao),p?(o.vertexAttribPointer(2,1,o.FLOAT,!1,4,a*4),o.drawElementsInstanced(o.TRIANGLES,n.count,n.indexType,0,p)):o.drawElements(o.TRIANGLES,n.count,n.indexType,0);o.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let t of this.running.values())t.abort();for(let t of this.streets)t.batch.dispose();for(let t of this.base.values())t.dispose();for(let t of this.overview.values())t.dispose();for(let t of this.bare.values())for(let e of t)e.dispose();for(let t of this.detailed.values())t.dispose();this.gl.deleteBuffer(this.instances)}},$t=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Yt=`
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
`;function Yi(t){return t.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var co=`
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
`,Po=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,ms=Po+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,vs=`${$t+Yt}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,Wi=`${$t+Yt+co}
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
`,bs=`${$t+Yt}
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
`,ys=`${$t+Yt+co+ms+tn}
#ifdef HISTORICAL_FINISH
${Fn+$e+Vs}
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
`,gs=`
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
`,Ki=`${$t+Yt+gs}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,xs=`${$t}void main(){}`,ws=`${$t+Yt+gs}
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
`,Ms=`${$t+Yt+co+ms+tn}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${Fn+$e}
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
    if(number==${c.sites.nevsky.row}||number==${c.sites.sretenie.row})
      rgb=brickLighting(rgb,world,local,n,tint,kind,lit,number==${c.sites.nevsky.row});
    if(number==${c.sites.elijah.row}){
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
}`;function bn(t,e,o,n){let a=e==="one"?t:Math.round(t*(e==="side"?.5:o/100)),p=n===0?0:a,d=n===0?a:t;return e==="side"?{left:p,width:d-p,start:p,end:d}:{left:0,width:t,start:p,end:d}}function ks(t,e){let o=(n,a)=>new Re(t,n,e?Yi(a):a);return{sky:o(vs,Wi),objects:o(ws,Ms),land:o(bs,ys)}}let As=[-512,-768,1408,1536];function Ji(t,e,o){let[n,a,p,d]=As,f=T("canvas"),M=1.25;f.width=p*M,f.height=d*M;let w=f.getContext("2d");ft(w),w.setTransform(M,0,0,M,-n*M,-a*M),w.lineJoin=w.lineCap="round";function v(F){w.beginPath();for(let[_,L]of F)w.lineTo(_,L)}let E=F=>"rgb("+e.surfaces[F].join(",")+")";for(let F of o)for(let[_,L]of e.gardens[F].plots)v(L),w.fillStyle=E(_),w.fill();for(let F of o)for(let[_,L,z]of e.gardens[F].ways)v(z),w.lineWidth=L,w.strokeStyle=E(_),w.stroke();let I=zo(t,f);return f.width=f.height=1,I}var Qi=class{constructor(t,e,o,n){this.canvas=t,this.world=e;let a=t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!a||a.getParameter(a.MAX_TEXTURE_SIZE)<Math.max(...e.meta.paint))throw new Error("WebGL 2");this.gl=a,this.still=ks(a,!1),this.movement=ks(a,!0),this.depths=new Re(a,Ki,xs),this.sample=new ds(a,1,!1),this.terrain=new $i(a),this.houses=new Hi(a,e,o,n),a.disable(a.DITHER),a.enable(a.DEPTH_TEST),a.depthFunc(a.LEQUAL),this.check()}canvas;world;still;movement;finishes;streetPrograms;trees;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(t,e){let o=!this.finishes&&t.some(v=>x[v]<2026),n=o&&matchMedia("(pointer: coarse)").matches,a=this.world.prepare(t,this.epochs,e),[p,d]=o?await Promise.all([a,js(n?128:256,e)]):[await a,void 0],f=new Set(p.flatMap(v=>v.covers)),M=Array.from(f).filter(v=>!this.covers.has(v)||!this.crops.has(v)&&p.some(E=>x[E.index]<2026&&E.covers.includes(v))),w=new Map;try{let v=await Promise.all(M.map(E=>X(`city3d-cover-${E}.webp`,e)));for(let[E,I]of M.entries()){e.throwIfAborted();let F=await createImageBitmap(new Blob([v[E]],{type:"image/webp"}));w.set(I,F),ft(F.width===this.world.meta.paint[0]&&F.height===this.world.meta.paint[1])}return e.throwIfAborted(),this.stage(p,w,d,n),p}finally{for(let v of w.values())v.close()}}stage(t,e,o,n){let a=this.gl;try{o&&!this.finishes&&(this.finishes=qs(a,Re,{objectVertex:ws,objectFragment:Ms,landVertex:bs,landFragment:ys},this.world.plan.palette,n,o)),this.finishes&&!this.streetPrograms&&(this.streetPrograms=Ws(a,Re,n,{header:$t,lens:Yt,skyVertex:vs,shadowLight:Po,depthFragment:xs})),this.finishes&&!this.trees&&(this.trees=new Qo(a,Re,n,{header:$t,lens:Yt,air:co,shadowLight:Po}));for(let[p,d]of e)this.covers.has(p)||this.covers.set(p,zo(a,d)),t.some(f=>x[f.index]<2026&&f.covers.includes(p))&&this.crops.set(p,di(d,this.world.meta,on));for(let p of t)this.lands.has(p.surface.era)||this.lands.set(p.surface.era,ji(a,this.world.meta,p.surface)),this.gardens.has(p.gardenKey)||this.gardens.set(p.gardenKey,Ji(a,this.world.plan,p.gardens)),this.layers.has(p)||this.layers.set(p,{december:p.december?new Zo(a,p.december,{Pipeline:Re,header:$t,lens:Yt,air:co,paint:zo,winterModels:fs}):void 0,street:x[p.index]<2026?new Ho(a,this.streetPrograms,this.world,p,x[p.index],Z):void 0,poses:qi(a,p.positions,p.index),shadows:new ds(a,1536,!0),centre:[0,0,0],span:0});this.check()}catch(p){throw this.release(this.epochs),p}this.epochs=t,this.lastFrame=void 0,this.lists.clear(),this.release(t)}release(t){t.some(e=>x[e.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[e,o]of this.layers)t.includes(e)||(o.december?.dispose(),this.gl.deleteTexture(o.poses),o.grass?.dispose(),o.street?.dispose(),o.shadows.dispose(),this.layers.delete(e));for(let[e,o]of this.lands)t.some(n=>n.surface.era===e)||(this.gl.deleteTexture(o),this.lands.delete(e));for(let[e,o]of this.gardens)t.some(n=>n.gardenKey===e)||(this.gl.deleteTexture(o),this.gardens.delete(e));for(let e of this.crops.keys())t.some(o=>x[o.index]<2026&&o.covers.includes(e))||this.crops.delete(e);for(let[e,o]of this.covers)t.some(n=>n.covers.includes(e))||(this.gl.deleteTexture(o),this.covers.delete(e))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let t=this.gl,e=performance.now()-this.submitted;return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?(e>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&e<33&&++this.fastFrames>=16&&(this.slow=!1),t.deleteSync(this.fence),this.fence=null,!1)}shadow(t,e,o,n,a){let p=this.gl,d=Ot(n)?142:n.mode==="fly"?m(n.distance*3,142,3200):m(n.distance*.78,72,3200),f=Ot(n)?52:n.mode==="fly"?d/3:0,M=o.forward[0]*f,w=o.forward[1]*f,v=[n.x+M,n.y+w,17];e.span>0&&(Math.abs(d-e.span)<d*.16&&Math.hypot(e.centre[0]-v[0],e.centre[1]-v[1])<d*.15||a)||(e.centre=v,e.span=d,p.bindFramebuffer(p.FRAMEBUFFER,e.shadows.buffer),p.disable(p.SCISSOR_TEST),p.viewport(0,0,e.shadows.size,e.shadows.size),p.clear(p.DEPTH_BUFFER_BIT),this.depths.use(o,v,d),this.depths.sampler("poses",0,e.poses),this.houses.draw(this.houses.list(t,o,e.shadows.size,{span:d,pivot:v})),t.forest&&this.trees.draw(t.forest,o,e,Do,{shadow:!0}),e.street?.draw(o,e,!0))}render(t,e,o,n,a=!1,p){let d=this.gl,f=this.layers.get(t),M=this.lands.get(t.surface.era),w=this.covers.get(t.covers[0]),v=this.covers.get(t.covers[1]);ft(f&&M&&w&&v);let{centre:E,span:I}=f,F=a?this.movement:this.still,{sky:_}=F,L=!n&&x[t.index]<2026,{land:z,objects:$}=L?this.finishes:F,V=Q=>{Q.use(e,E,I),d.uniform1i(Q.at("december"),+!!f.december),Q.sampler("lamps",5,f.december?.map??w),Q.sampler("streets",6,f.december?.roads??w),f.december&&Q!==_&&(d.uniform4fv(Q.at("cinemaAxis"),f.december.cinemaAxis),d.uniform4fv(Q.at("merchantAxis"),f.december.merchantAxis),d.uniform4fv(Q.at("walkExtents"),f.december.walkExtents),d.uniform4fv(Q.at("musicAxis"),f.december.musicAxis),d.uniform4fv(Q.at("laneAxis"),f.december.laneAxis),d.uniform2fv(Q.at("laneExtent"),f.december.laneExtent),d.uniform2fv(Q.at("globes[0]"),f.december.globes),d.uniform2fv(Q.at("musicExtent"),f.december.musicExtent))};V(z),L&&(f.street.prepare(e,o.night),this.finishes.bind(z,a),f.street.bind(z,!0),d.uniform3fv(z.at("pavingRGB"),this.world.plan.surfaces.paving.map(Q=>Q/255))),z.sampler("elevation",0,M),z.sampler("firstCover",1,w),z.sampler("secondCover",2,v),z.sampler("shade",3,f.shadows.depth),z.sampler("gardenCover",4,this.gardens.get(t.gardenKey)),d.uniform4fv(z.at("gardenBounds"),As),d.uniform1i(z.at("picking"),Number(n)),d.uniform3f(z.at("grid"),...this.world.meta.origin,this.world.meta.cell),d.uniform1f(z.at("blend"),t.blend),this.terrain.draw(),V($),L&&(this.finishes.bind($,a),f.street.bind($)),$.sampler("poses",0,f.poses),$.sampler("shade",3,f.shadows.depth),d.uniform1i($.at("picking"),Number(n)),d.uniform1i($.at("selected"),xt(o.selected,t.index)??0),!n&&!this.lists.has(t)&&this.lists.set(t,this.houses.list(t,e,this.canvas.height,void 0,a));let j=this.lists.get(t);if(ft(j),this.houses.draw(j),t.forest){let Q=this.trees.draw(t.forest,e,f,Do,{picking:n,pixel:p,moving:a,selected:xt(o.selected,t.index)??0});!n&&Q&&!this.slow&&(this.windy=!0)}if(!n){let Q=x[t.index];if(Q<2026){f.street.draw(e,f);let[rt,ct,Et]=e.eye,[yt,Dt,Mt,P]=on;rt>yt-42&&rt<yt+Mt+42&&ct>Dt-42&&ct<Dt+P+42&&Et-t.surface.level(rt,ct)<52&&(f.grass??=new en(d,mi(Re,d,$t,Yt,Po+$e),zo,ui(this.world,t,Q,Z,this.crops,on,f.street.habitat),this.world.meta,t.surface),f.grass.draw(e,f)&&(this.windy=!0))}V(L&&o.night?this.streetPrograms.sky:_),d.bindVertexArray(null),d.drawArrays(d.TRIANGLES,0,3),f.street?.glow(e,f)}f.december?.draw(e,n,Do,a)}surface(){let t=this.epochs[0].surface,e=this.epochs[1]?.surface;return e&&e!==t?{...t,level:(o,n)=>Math.max(t.level(o,n),e.level(o,n))}:t}frame(t){let e=this.canvas,o=e.clientWidth/Math.max(e.clientHeight,1)/(t.layout==="side"?2:1);return So(t.view,this.surface(),o)}draw(t,e=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:o,gl:n}=this,a=o.clientWidth,p=o.clientHeight;if(!a||!p||!this.epochs.length)return;let d=Math.min(window.devicePixelRatio,2,Math.sqrt((e?this.slow?154e3:295e3:235e4)/(a*p))),f=Math.max(2,Math.round(a*d)),M=Math.max(2,Math.round(p*d));(o.width!==f||o.height!==M)&&(o.width=f,o.height=M),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let w=this.frame(t),{view:v}=t;this.terrain.arrange(this.world.meta,w,v.x,v.y,Ot(v)?0:v.distance,e);for(let[E,I]of this.epochs.entries()){let F=bn(f,t.layout,t.split,E);if(F.start===F.end)continue;let _=this.layers.get(I);ft(_),this.shadow(I,_,w,v,e),n.bindFramebuffer(n.FRAMEBUFFER,null),n.enable(n.SCISSOR_TEST),n.scissor(F.start,0,F.end-F.start,M),n.viewport(F.left,0,F.width,M),n.clear(n.DEPTH_BUFFER_BIT),this.render(I,w,t,!1,e)}n.disable(n.SCISSOR_TEST),e||this.check(),this.lastFrame={frame:w,display:{...t,view:{...t.view}}},this.houses.schedule(e),this.fence&&n.deleteSync(this.fence),this.submitted=performance.now(),this.fence=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),n.flush(),this.windy&&!e&&this.epochs.every(E=>x[E.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(le,80))}pick(t,e){if(!this.lastFrame)return;let{display:o,frame:n}=this.lastFrame,{canvas:a,gl:p}=this,d=m(Math.floor(t*a.width),0,a.width-1),f=m(Math.floor((1-e)*a.height),0,a.height-1),M=d<bn(a.width,o.layout,o.split,0).end?0:1,w=bn(a.width,o.layout,o.split,M);p.bindFramebuffer(p.FRAMEBUFFER,this.sample.buffer),p.viewport(w.left-d,-f,w.width,a.height),p.clear(p.COLOR_BUFFER_BIT|p.DEPTH_BUFFER_BIT);let v=this.epochs[M];this.render(v,n,o,!0,!1,[d,f]);let E=new Uint8Array(4);p.readPixels(0,0,1,1,p.RGBA,p.UNSIGNED_BYTE,E),p.bindFramebuffer(p.FRAMEBUFFER,null),this.check();let I=E[0]+E[1]*256+E[2]*65536,F=o.layout==="one"?o.active:M===0?"a":"b";return{row:I,index:v.index,side:F}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let t of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(t.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},re=24,Es=(t,e)=>Math.floor(t/re)+1024*Math.floor(e/re),ae=.34,Ts=9;function Co(t,e,o,n,a=ae){let p=o-t,d=n-e,f=Math.min(1,Math.max(0,-(t*p+e*d)/Math.max(1e-6,p*p+d*d))),M=t+f*p,w=e+f*d;return M*M+w*w<a*a}function Zi(t,e,o,n,a,p){let d=Math.cos(e[o+3]),f=Math.sin(e[o+3]),M=n*d+a*f,w=a*d-n*f,v=e[o+4],E=e[o+5],I=e[o+6],F=t.data;for(let _=0;_<F.length;_+=12){let L=F[_]*v-M,z=F[_+4]*v-M,$=F[_+8]*v-M;if(Math.max(L,z,$)<-ae||Math.min(L,z,$)>ae)continue;let V=F[_+1]*E-w,j=F[_+5]*E-w,Q=F[_+9]*E-w;if(Math.max(V,j,Q)<-ae||Math.min(V,j,Q)>ae||Math.max(F[_+2],F[_+6],F[_+10])*I+M*e[o+7]<p+.22)continue;let rt=L*j-z*V,ct=z*Q-$*j,Et=$*V-L*Q;if(rt>0&&ct>0&&Et>0||rt<0&&ct<0&&Et<0||Co(L,V,z,j)||Co(z,j,$,Q)||Co($,Q,L,V))return!0}return!1}var Rs=class{constructor(t,e,o,n=!1){this.world=t,this.epoch=e;for(let d of e.december?.barriers??o??[]){let[f,M,w,v,E]=d,I=ae+E;for(let F=Math.floor((Math.min(M,v)-I)/re);F<=Math.floor((Math.max(M,v)+I)/re);F++)for(let _=Math.floor((Math.min(f,w)-I)/re);_<=Math.floor((Math.max(f,w)+I)/re);_++){let L=1024*F+_;this.fences.has(L)||this.fences.set(L,[]),this.fences.get(L).push(d)}}let a=e.positions,p=x[e.index];for(let d=1;d<=t.meta.count;d++){let f=d*16;if(p<a[f+11]||p>=a[f+15])continue;let M=Z(d);if(M[6]==="navigation"||M[0]==="reed"||(n?ge.has(M[0]):e.forest?.omitted.has(d)))continue;let w=t.forms.get(M[0]);if(!w)continue;let v=this.tree(M)?Math.max(Ts,ae+.23*a[f+4]):w.radius*Math.max(a[f+4],a[f+5])+ae,E=a[f],I=a[f+1];for(let F=Math.floor((I-v)/re);F<=Math.floor((I+v)/re);F++)for(let _=Math.floor((E-v)/re);_<=Math.floor((E+v)/re);_++){let L=1024*F+_,z=this.occupants.get(L)??[];z.push(d),this.occupants.set(L,z)}}}world;epoch;occupants=new Map;fences=new Map;tree(t){if(["garden-lime","orchard-apple","garden-spruce"].includes(t[0]))return!0;let e=t[6];return e==="tree"||e==="garden"||e==="grove"||e==="avenue"}free(t,e,o){let a=this.epoch.surface.level(t,e);if(a<=.18)return!1;for(let[d,f,M,w,v]of this.fences.get(Es(t,e))??[])if(Co(d-t,f-e,M-t,w-e,ae+v))return!1;let p=this.epoch.positions;for(let d of this.occupants.get(Es(t,e))??[]){let f=d*16,M=Z(d),w=t-p[f],v=e-p[f+1];if(this.tree(M)){if(w*w+v*v<Math.max(o,ae+.23*p[f+4])**2)return!1;continue}let E=this.world.forms.get(M[0]);if(E&&Zi(E,p,f,w,v,a-p[f+2]))return!1}return!0}},tr=class{constructor(t,e,o){this.epochs=e,this.obstacles=Array.from(new Set(e),n=>new Rs(t,n,o.get(n)?.street?.barriers))}epochs;obstacles;walkable(t,e,o=0){return this.obstacles.every(n=>n.free(t,e,o))}arrive(t){if(this.walkable(t.x,t.y))return t.tilt=-6,!0;let e=m(t.distance*.4,18,78);for(let o of[Math.min(Ts,e*.12),0])for(let n of[1,.68,1.35,.4]){let a=e*n;for(let p of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let d={...t,heading:t.heading+p};if(Te(d,0,-a),!this.walkable(d.x,d.y,o))continue;let f={...d},M=0;for(;M<a*.54&&(Te(f,0,1.5),!!this.walkable(f.x,f.y,o));)M+=1.5;if(!(M<a*.54))return Object.assign(t,d,{tilt:a>45?-15:-10}),!0}}return this.find(t)?(t.tilt=-4,!0):!1}find(t){if(this.walkable(t.x,t.y))return!0;for(let e=1;e<=180;e+=e<22?1:3){let o=Math.min(96,Math.ceil(e*5));for(let n=0;n<o;n++){let a={...t},p=n*Math.PI*2/o;if(Te(a,e*Math.sin(p),-e*Math.cos(p)),this.walkable(a.x,a.y))return t.x=a.x,t.y=a.y,!0}}return!1}move(t,e,o){let n={...t};Te(n,e,o);let a=Math.ceil(Math.hypot(e,o)/.22);if(!a)return;let p=(n.x-t.x)/a,d=(n.y-t.y)/a,f=(M,w)=>!this.walkable(M,w)||this.epochs.some(({surface:v})=>Math.abs(v.level(t.x,t.y)-v.level(M,w))>.25)?!1:(t.x=M,t.y=w,!0);for(let M=0;M<a&&!(!f(t.x+p,t.y+d)&&!(p&&f(t.x+p,t.y))&&(!d||!f(t.x,t.y+d)));M++);}},jt=s("city"),_t=s("city-map"),Fs=["one","side","curtain"],Xt,Tt,ce,st={view:{...eo},layout:"one",split:50,selected:0,active:"b"},yn,Wt,pe=0,Lo=0,Ss=0,lo=0,gn=0,Is=0,No=!1,Uo=!1,Oo=!1,zt=!1,fo,ho=0;function Kt(t="",e,o=!1){clearTimeout(Is);let n=s("city-status");n.hidden=!t,n.toggleAttribute("data-blocking",o),s("city-message").textContent=t;let a=i("city-retry");a.hidden=!e,a.onclick=e??null}function uo(){Oo?Kt("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{Oo=!1,Tt?.retry(),Kt()}):Kt()}function Oe(t){Wt||!zt||(Kt(t),Is=window.setTimeout(uo,2900))}function er(t){Oo=t,!Wt&&zt&&uo()}function po(){No=!1,clearTimeout(Ss);let t=i("city-play");t.replaceChildren(S("play")),h(t,"Запустить смену лет")}function jo(){pe=pt[bt],_o(st,pe),document.querySelector("dialog[open]")||Ee()}function _s(t){t.set("mode","3d"),t.set("camera",Fo(st.view)),st.selected&&t.set("selected",String(st.selected)),st.layout!=="one"?t.set("view",st.layout):t.delete("view"),st.layout==="curtain"&&t.set("split",String(Math.round(st.split*10)/10)),s("city-pins").hidden&&t.set("labels","0"),st.night&&!i("city-night").hidden&&t.set("night","1")}function qo(){clearTimeout(Lo),Lo=0,Wt&&(Wt.abort(),Wt=void 0,jt.setAttribute("aria-busy","false"),uo())}function Jt(){po(),zt&&(qo(),fo(),_o(st,pt[bt]),pe=pt[bt])}function xn(){zt=!1,yn?.abort(),yn=void 0,qo(),po(),fo(),cancelAnimationFrame(lo),lo=0,clearTimeout(gn),Uo=!1,ce=void 0,Tt?.dispose(),Tt=void 0,_t.width=_t.height=1;for(let t of["dates","renderer","view","selected"])delete _t.dataset[t];s("city-pins").replaceChildren(),Oo=!1,Kt()}function wn(t){for(let e of jt.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))e.inert=!t}function me(t){let e=new URLSearchParams;_s(e),xn(),wn(!1),jt.setAttribute("aria-busy","false"),Kt(t,()=>{An(e)},!0)}function or(){jt.hidden||(ho++,xn(),l(),jt.hidden=!0,delete A.dataset.city)}function nr(){Jt()}function le(){!zt||lo||document.hidden||(lo=requestAnimationFrame(()=>{if(lo=0,Tt?.busy())return le();zs()}))}function zs(){if(!(!zt||!Tt||!Xt||document.hidden))try{Tt.draw(st,Uo),Ni(st,Tt),Oi(st,Xt,Tt,Ps),_t.dataset.renderer="WebGL2",_t.dataset.gardens=Tt.epochs.map(t=>t.gardens.join(" ")).join(","),_t.dataset.dates=Tt.epochs.map(t=>x[t.index]).join(","),_t.dataset.view=Fo(st.view),_t.dataset.selected=String(st.selected)}catch{me("Браузер прервал отрисовку карты. Повторите попытку.")}}function Bo(){zt&&(Ot(st.view)||(ce=void 0),Uo=!0,le(),clearTimeout(gn),gn=window.setTimeout(()=>{Uo=!1,le(),document.querySelector("dialog[open]")||Ee()},145))}function Mn(t,e=!1){return!Xt||!Tt?!1:(ce=new tr(Xt,Tt.epochs,Tt.layers),(e?ce.arrive(st.view):ce.find(st.view))?(st.view.mode=t,no(st.view,Xt.meta),!0):(ce=void 0,!1))}function sr(t){if(!zt)return;let e=st.view;if(Wt||uo(),t==="map"||e.mode===t)fo(),so(e);else if(t==="fly")e.distance=Ot(e)?60:m(e.distance*.18,60,300),e.tilt=m(e.tilt,24,55),e.mode=t,Oe("Меняйте высоту стрелками справа или клавишами + и −.");else if(Ot(e))e.mode=t;else if(Mn(t,!0))Oe("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Oe("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}_t.focus({preventScroll:!0}),Bo()}function ir(t){if(!t||!Xt||!Tt)return;let e=Tt.epochs[st.layout==="one"||bt==="a"?0:1];t=xt(t,e.index)??t;let o=t*16,a=(Xt.forms.get(Z(t)[0])?.radius??25)*Math.max(...e.positions.subarray(o+4,o+7)),p=_t.clientWidth/Math.max(1,_t.clientHeight)/(st.layout==="side"?2:1);st.view=no({x:e.positions[o],y:e.positions[o+1],distance:m(a*3.25/Math.min(1,Math.max(.5,p)),55,1200),heading:-30,tilt:39,mode:"map"},Xt.meta),ce=void 0}function kn(t={}){return{dates:{...pt},layout:st.layout,active:bt,selected:st.selected,...t}}function mo(t){return kn({dates:{...pt,[bt]:t}})}function rr(){if(No){if(pt[bt]===R)return po();Ss=window.setTimeout(()=>{ve(mo(pt[bt]+1))},725)}}async function ve(t){let e=Tt;if(!e)return!1;qo();let o=new AbortController;Wt=o;let{dates:n}=t,a=t.layout==="one"?[n[t.active]]:[n.a,n.b],p=e.epochs.length===a.length&&e.epochs.every((d,f)=>d.index===a[f]);jt.setAttribute("aria-busy","true"),zt&&!p&&Kt(`Загружаем ${a.map(d=>x[d]).join(" и ")}…`);try{p||await e.prepare(a,o.signal)}catch{if(Wt!==o||Tt!==e)return!1;if(o.abort(),Wt=void 0,po(),jt.setAttribute("aria-busy","false"),!zt)throw new Error("Initial terrain unavailable");return jo(),Kt("Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",()=>{ve(t)}),!1}if(Wt!==o||Tt!==e)return!1;Wt=void 0;try{let d=!zt;Ze(x[n.a],x[n.b],t.active),st={...st,active:t.active,layout:t.layout,selected:t.selected},t.focus?ir(t.selected):p||(ce=void 0);let f=!1;return Ot(st.view)&&!ce&&!Mn(st.view.mode)&&(fo(),so(st.view),f=!0),jt.setAttribute("aria-busy","false"),zt=!0,d&&wn(!0),uo(),jo(),zs(),zt?(f&&Oe("Берег изменился. Камера поднялась над городом."),rr(),!0):!1}catch{return me("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function vo(t,e=!1){if(!zt)return;po(),qo(),Qe(),pe=m(t,0,R),_o(st,pe);let o=()=>{ve(mo(pe))};e?Lo=window.setTimeout(o,90):o()}function Ds(t){Jt(),Ze(x[pt.a],x[pt.b],t),st.active=t,jo()}function Ps(t,e,o){!Tt||!zt||(Ds(o),t>=Ge&&t<=Ge+fs.length&&x[e]===2026?(i("city-places").click(),t===Ge?(vn(),s("winter-notes").open=!0,s("winter-notes").scrollIntoView({block:"start"})):(vn(ls[t-Ge-1][0]),s("winter-selection").querySelector("button").focus({preventScroll:!0}))):t>0&&Xt&&t<=Xt.meta.count?Je(t,e):(st.selected=0,Ee(),le(),Oe("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function ar(t,e){if(!(!Tt||!zt))try{let o=Tt.pick(t,e);o&&Ps(o.row,o.index,o.side)}catch{me("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function An(t){let e=c.city;if(!e)return!1;let o=++ho;jt.hidden||xn(),A.dataset.city="true",jt.hidden=!1,jt.setAttribute("aria-busy","true");let n=Fs.find(w=>w===t.get("view"))??(t.has("compare")&&!t.has("mode")?"side":"one"),a=Number(t.get("split")??50),p=Number.isFinite(a)?m(a,0,100):50;st={layout:n,active:bt,split:p,night:t.get("night")==="1",selected:0,view:dn(t.get("camera"),e,hn(_t.clientWidth,_t.clientHeight))};let d=t.get("winter");x[pt[bt]]===2026&&!t.has("camera")&&Object.hasOwn(c.december,d)&&(st.view=mn(d,n));let f=t.get("labels")!=="0";u(i("city-names"),f),s("city-pins").hidden=!f,s("city-seam").hidden=!0,s("city-stick").hidden=!0,_o(st,pt[bt]),wn(!1),l({save:_s,stop:Jt,choose:vo,inspect:(w,v)=>ve({...mo(v),selected:w})}),Kt("Открываем 3D-карту Ярославля…",void 0,!0);let M=new AbortController;yn=M;try{if(!_t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1}))return me("3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."),!1;if(!window.isSecureContext||!crypto.subtle)return me("Откройте атлас через HTTPS, на localhost или из автономного файла."),!1;let w=performance.now(),v=0,E=0,I=z=>{v+=z;let $=Math.floor(v/1e6);o!==ho||M.signal.aborted||$<=E||performance.now()-w<3500||(E=$,Kt(`Загружаем 3D-карту… Получено ${$} МБ`,void 0,!0))},F=Xt??await zi.load(M.signal,I);if(M.signal.aborted||o!==ho)return!1;Xt=F,Tt=new Qi(_t,F,le,er);let _=Number(t.get("focus")??t.get("selected")),L=Number.isSafeInteger(_)&&_>0&&_<=e.count?_:0;return await ve(kn({selected:L,focus:t.has("focus")}))}catch{return o===ho&&!M.signal.aborted&&(M.abort(),me(c.offline?"Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком.":"Не удалось загрузить 3D-карту. Проверьте подключение и нажмите «Повторить».")),!1}}function cr(t,e){if(r){Jt(),ve({...mo(e),selected:t,focus:!0});return}let o={...pt,[bt]:e};Ze(x[o.a],x[o.b],bt),An(new URLSearchParams({focus:String(t)}))}function lr(){if(!c.city)return;i("city-guide").onclick=()=>Ue("city-help"),i("city-search").onclick=()=>Zn(),i("city-dates").onclick=Yn,i("city-prev").onclick=()=>vo(pe-1),i("city-next").onclick=()=>vo(pe+1),i("city-night").onclick=()=>{zt&&(Jt(),st.night=!st.night,jo(),le(),st.night&&Oe("Ночной вид условный. Фонари показаны на отдельных участках центра."))},i("city-names").onclick=()=>{let e=s("city-pins");e.hidden=!e.hidden,u(i("city-names"),!e.hidden),Ee(),le()};for(let e of["a","b"])i(`city-${e}`).onclick=()=>{st.layout==="one"?Yn():Ds(e)};for(let e of Fs)i(`city-${e}`).onclick=()=>{Jt(),ve(kn({layout:e}))};let t=b("city-year");t.oninput=()=>vo(t.valueAsNumber,!0),t.onchange=()=>{Lo&&vo(t.valueAsNumber)},i("city-play").onclick=()=>{if(No)return Jt();Jt(),No=!0;let e=i("city-play");e.replaceChildren(S("pause")),h(e,"Приостановить смену лет"),ve(mo(pt[bt]===R?0:pt[bt]+1))},Li((e,o=!1)=>{st.view=e,st.selected=0,o&&!Mn("walk")&&so(st.view),Bo()},e=>{st.split=e,Bo()}),fo=Di(_t,{current:()=>Tt&&zt?{renderer:Tt,display:st,streets:ce}:void 0,move:Bo,travel:sr,exit:nr,pick:ar}),_t.addEventListener("webglcontextlost",e=>{e.preventDefault(),jt.hidden||me("Графическая память недоступна. После восстановления нажмите «Повторить».")}),_t.addEventListener("webglcontextrestored",()=>{!jt.hidden&&!zt&&me("Графика восстановлена. Сейчас можно открыть карту снова.")}),window.addEventListener("resize",le),document.addEventListener("visibilitychange",()=>{r&&(document.hidden?Jt():le())})}function fr(){let t=s("download");t.download="yaroslavl-centre.json.gz",t.href=D("centre.json.gz"),N(s("bibliography"),Object.keys(c.sources));for(let e of document.querySelectorAll("dialog")){let o=e.querySelector(".close");o&&(o.onclick=()=>e.close()),e.addEventListener("click",n=>{if(n.target!==e)return;let a=e.getBoundingClientRect();(n.clientX<a.left||n.clientX>a.right||n.clientY<a.top||n.clientY>a.bottom)&&e.close()})}}var En=0,Cs=Promise.resolve();async function Ls(t){let e=++En;r?.stop(),Qe();let o=document.querySelectorAll("dialog[open]");if(o.length&&(Cs=Promise.all(Array.from(o,E=>new Promise(I=>{E.addEventListener("close",()=>I(),{once:!0}),E.close()})))),await Cs,e!==En)return;let n=new URLSearchParams(t);or();let[a,p]=(n.get("compare")??"1010,2026").split(",").map(Number);Ze(a,p,n.get("active")==="a"?"a":"b");let d=n.get("garden"),f=Number(n.get("year"));if(!n.has("year")&&Object.hasOwn(c.december,n.get("winter"))&&(f=2026),d&&Object.hasOwn(c.landscape,d)){let[E,I]=c.landscape[d];(!x.includes(f)||f<E||f>=I)&&(f=x.find(F=>E<=F&&F<I)),n.set("camera",c.gardenFocus[d].camera.join(","))}x.includes(f)&&Ze(bt==="a"?f:x[pt.a],bt==="b"?f:x[pt.b],bt);let M=An(n);if(t==="roadmap"){Ue("city-help");let E=s("roadmap");return E.open=!0,E.querySelector("summary").focus(),E.scrollIntoView(),M}if(!await M||e!==En)return;let w=n.get("object")??t,v=Object.hasOwn(c.sites,w)?c.sites[w].row:Number(w);Object.hasOwn(c.essays,w)?await qn(w):Number.isInteger(v)&&v>0&&v<=c.city.count&&await Je(v,x.includes(f)?G(f):pt[bt],!x.includes(f))}function hr(){gi(),Ti(),yi(cr),lr(),fr(),window.addEventListener("hashchange",t=>{Ls(new URL(t.newURL).hash.slice(1))}),Ls(location.hash.slice(1))}hr()})();})();
