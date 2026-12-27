"use strict";(()=>{var sn=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function ge(r,l){let n=Math.imul(r+141,374761393)^Math.imul(l+735,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var To=(r,l,n)=>r+(l-r)*n,nn=r=>r-Math.floor(r),Dr=r=>Math.max(0,Math.min(1,r));function Te(r){let l=Dr(r);return l*l*(3-2*l)}function oe(r,l,n,i=n){let v=r*n,b=l*i,g=Math.floor(v),A=Math.floor(b),m=g&n-1,k=A&i-1,p=g+1&n-1,h=A+1&i-1,c=Te(v-g),x=Te(b-A);return To(To(ge(m,k),ge(p,k),c),To(ge(m,h),ge(p,h),c),x)-.5}var Cr=Math.PI*2;function Lr(r,l,n){let i=oe(l,n,4),v=oe(l,n,32),b=oe(l,n,128),g=oe(l,n,256),A=Math.max(0,-b-.17)*3,m=.13*b+.12*g-.15*A,k=1+m+.1*v,p=7e-4*b+6e-4*g,h;if(r==="brick"||r==="paving"){let c=r==="paving",x=c?18:16,R=c?12:8,T=n*x+(c?.11:.026)*v,S=Math.floor(T),$=(S+x)%x,z=l*R+$%2*.5+(c?.47:.09)*ge($,0)+(c?.12:.025)*v,O=ge((Math.floor(z)+R)%R,$),I=Math.abs(nn(z)-.5),X=Math.abs(nn(T)-.5),P=Math.min((.5-I)*(c?1.5:3.1),.5-X)-.054*A,L=Te((P-.014)/(c?.15:.083)),G=(.5-I*I-X*X)*L;p+=(c?.011:.0045)*L+(c?.014:.002)*G+.0017*v,k*=To(c?.61:1.26,.98+.32*(O-.5)+.1*i,L),h=To(.94,c?.59:.77,L)+.13*b}else if(r==="timber"){let c=Math.floor(n*8),x=nn(n*8),R=nn(l+ge(c,8))-.5,T=x-.26-.48*ge(c,2),S=Math.exp(-R*R*790-T*T*29),$=oe(l,n,4,16)+S*T*2.7,z=n+.012*$,O=oe(l,z,8,128),I=Math.sin(Cr*(z*64+.46*oe(l,z,4,32))),X=Te((oe(l,z,8,256)-.25)*6),P=Te(Math.min(x,1-x)*12);p+=.004*P+.009*Math.sin(Math.PI*x)+.0016*O-.001*X-.002*S,k=(.97+.25*(ge(c,3)-.5)+.24*O+.054*I-.26*X-.19*S+.4*m)*(.56+.44*P),h=.73+.1*O+.16*X}else if(r==="plaster"){let c=oe(l,n,8)+.53*v+.2*b,x=Te((-c-.31)*7);p+=.0013*v+.002*i-.0013*x,k=1+.63*m+.08*c+.065*i-.105*x,h=.82+.08*v+.09*x}else if(r==="stone"){let c=oe(l+.043*v,n+.04*i,8,16),x=Te((.048-Math.abs(c+.12))*20);p+=.0023*v+.002*c-.0013*A,k+=.21*c+.12*i-.08*x-.09*A,h=.72+.21*v+.14*A}else{let c=oe(l,n,64),x=Te((c+.27*b-.17)*5);p+=.006*v+.002*c+.005*x,k+=.25*v+.25*i+.21*c+.14*x-.11*A,h=.91-.24*x+.07*v}return[k,p,h]}async function ii(r,l){let n=performance.now(),i=r*r,v=new Uint8ClampedArray(i*sn.length*4),b=new Float32Array(i);for(let[g,[A,m,k]]of sn.entries()){let p=g*i;for(let h=0;h<i;h++){(h&2047)===0&&(l?.throwIfAborted(),performance.now()-n>6&&(await(globalThis.scheduler?.yield?.()??new Promise(T=>setTimeout(T,0))),n=performance.now()));let[c,x,R]=Lr(A,(h%r+.5)/r,(Math.floor(h/r)+.5)/r);b[h]=x,v[4*(p+h)]=c*127.5,v[4*(p+h)+3]=R*255}for(let h=0;h<i;h++){let c=h%r,x=b[c+1===r?h+1-r:h+1]-b[c?h-1:h+r-1],R=b[(h+r)%i]-b[(h+i-r)%i];v[4*(p+h)+1]=128+x*r*63.5/m,v[4*(p+h)+2]=128+R*r*63.5/k}}return new Uint8Array(v.buffer)}function Nr(r,l,n){let i=l?128:256,v=r.createTexture(),b=r.TEXTURE_2D_ARRAY;r.activeTexture(r.TEXTURE7),r.bindTexture(b,v),r.texImage3D(b,0,r.RGBA8,i,i,sn.length,0,r.RGBA,r.UNSIGNED_BYTE,n),r.generateMipmap(b),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.LINEAR);let g=r.getExtension("EXT_texture_filter_anisotropic");return g&&!l&&r.texParameterf(b,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,r.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),v}function Ur(r){function l(n){return Object.entries(r).filter(([,v])=>v===n).map(([v])=>"rgb=="+Number.parseInt(v.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${l("plaster")}))return 2;
 if(k==0&&(${l("stone")}))return 3;
 return -1;
}`}var Vn=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${sn.map(([,r,l])=>"vec2("+r+","+l+")").join(",")});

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
`;function ri(r,l,n,i,v,b){let{objectVertex:g,objectFragment:A,landVertex:m,landFragment:k}=n,p=R=>R.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),h=p(g).replace("// HISTORICAL_CLASSIFIER",Ur(i)),c={};for(let[R,T,S]of[["objects",h,A],["land",m,k]])c[R]=new l(r,T,p(S));let x=Nr(r,v,b);return{...c,bind(R,T){r.uniform1i(R.at("moving"),Number(T)),r.activeTexture(r.TEXTURE7),r.bindTexture(r.TEXTURE_2D_ARRAY,x),r.uniform1i(R.at("finishes"),7),r.uniform1f(R.at("detailRange"),v?45:100)},dispose(){r.deleteTexture(x);for(let R of Object.values(c))r.deleteProgram(R.program)}}}var Hn={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},Or=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],jr=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function Yn(r,l,n){let i=[],v=[],b={routes:i,posts:v};if(r>=1930)return b;function g(A,m,k,p,h=0){i.push({key:A,material:Hn[m],width:k,points:p,taper:h})}for(let A of l)if(jr.has(A))for(let[m,k,p]of n.gardens[A].ways)A==="green-ilyinsky"&&p!==n.gardens[A].ways[0][2]||g(A,A==="green-ruins"?"works":m,k,p);return r>=1900&&(g("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),r>=1902&&g("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),r>=1905&&r<1918&&g("volga","promenade",6.8,[[374.7,480],[354,531]],3),r>=1902&&l.includes("green-lyceum")&&(g("portico","sand",4.6,[[718,-319],[728,-318],[733,-314],[740,-307]],3),g("frontage","sand",4.2,[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]],2),g("entrance","sand",2.9,[[739.9,-306.32],[745.4,-309.8]]),g("margin","verge",3.1,[[734.5,-323.01],[742.48,-310.31]],1.3),g("margin","verge",3.1,[[744.6,-306.92],[750.98,-296.77]],1.3),v.push([738.12,-317.25,"lantern"])),r>=1909&&r<1918&&(v.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),r>=1910&&v.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),b}var ne=64,jt=2,Wt=ne*jt+2,to=Wt*Wt*4,ai=(r,l)=>r+16+(l+16)*32,qr=r=>Math.min(1,Math.max(0,r)),Wn=(r,l)=>4*(1+r+Wt*(1+l));function Br(r,l){let n=new Uint8Array(1024),i=1;function v(k,p){let h=Math.floor(k/ne),c=Math.floor(p/ne);if(Math.abs(h+.5)>=16||Math.abs(c+.5)>=16)throw new RangeError("street atlas bounds");let x=ai(h,c);n[x]||(n[x]=i++)}let b=[];for(let k of r){let{points:p,width:h}=k,c=0;for(let x=1;x<p.length;x++){let[R,T]=p[x-1],[S,$]=p[x],z=S-R,O=$-T,I=Math.hypot(z,O);if(!I)continue;b.push({route:k,x:R,y:T,dx:z/I,dy:O/I,start:c,length:I});let X=h/2+2,P=Math.ceil(I/8);for(let L=0;L<=P;L++){let G=R+z*L/P,Z=T+O*L/P;for(let ot of[-X-4,X+4])for(let Q of[-X-4,X+4])v(G+ot,Z+Q)}c+=I}k.length=c}for(let{x:k,y:p}of l)for(let h of[-18,18])for(let c of[-18,18])v(k+h,p+c);if(i>255)throw new RangeError("street atlas capacity");let g=new Uint8Array(i*to),A=[];for(let k=0;k<1024;k++){let p=n[k];if(!p)continue;let h=k%32,c=Math.floor(k/32);g[4*(h+c*Wt)]=p,A.push({x:(h-16)*ne,y:(c-16)*ne,offset:p*to,blocks:new Uint8Array(Wt*Wt)})}function m(k,p){let h=Math.floor(k/ne),c=Math.floor(p/ne);if(h<-16||h>=16||c<-16||c>=16)return 0;let x=n[ai(h,c)];return x?x*to+Wn(Math.floor(jt*(k-h*ne)),Math.floor(jt*(p-c*ne))):0}return{data:g,pages:A,segments:b,locate:m,count:i}}function $r({data:r,pages:l,segments:n}){for(let{x:i,y:v,dx:b,dy:g,length:A,start:m,route:k}of n){let{width:p,taper:h,material:c}=k,x=p*.5+1;for(let R of l){let T=i-R.x,S=v-R.y,$=Math.max(-1,Math.floor((T+Math.min(0,b*A)-x)*jt)),z=Math.max(-1,Math.floor((S+Math.min(0,g*A)-x)*jt)),O=Math.min(Wt-2,Math.ceil((T+Math.max(0,b*A)+x)*jt)),I=Math.min(Wt-2,Math.ceil((S+Math.max(0,g*A)+x)*jt));if(!(O<$||I<z))for(let X=z;X<=I;X++)for(let P=$;P<=O;P++){let L=(P+.5)/jt-T,G=(X+.5)/jt-S,Z=Math.min(A,Math.max(0,L*b+G*g)),ot=Math.hypot(L-Z*b,G-Z*g);if(ot>=x)continue;let Q=h?qr(Math.min(m+Z,k.length-m-Z)/h):1,K=R.offset+Wn(P,X);Q*(x-ot)<=r[K]*r[K+1]/7650||(r[K]=Math.round((x-ot)*30),r[K+1]=Math.round(Q*255),r[K+2]=Math.max(0,Math.round((c===Hn.promenade?4+g*L-b*G:ot)*28)),r[K+3]=c)}}}}function Xr({data:r,bottom:l}){let n=1/0,i=-1/0,v=1/0,b=-1/0,g=Math.max(1,l+.65);for(let m=0;m<r.length;m+=4)r[m+2]>g||(n=Math.min(n,r[m]),i=Math.max(i,r[m]),v=Math.min(v,r[m+1]),b=Math.max(b,r[m+1]));if(n>i)return[];if(Math.max(i-n,b-v)<55||Math.min(i-n,b-v)<3)return[[n,v,i,b]];let A=[];for(let m=0;m<r.length;m+=12)Math.min(r[m+2],r[m+6],r[m+10])>g||A.push([Math.min(r[m],r[m+4],r[m+8]),Math.min(r[m+1],r[m+5],r[m+9]),Math.max(r[m],r[m+4],r[m+8]),Math.max(r[m+1],r[m+5],r[m+9])]);return A}function Gr(r,l,n,i,v,b,g,A,m){for(let[k,p,h,c]of A){let x=(k+h)*.5*b,R=(p+c)*.5*g,T=l-r.x+i*x-v*R,S=n-r.y+v*x+i*R,$=(h-k)*.5*b+.21,z=(c-p)*.5*g+.21,O=Math.abs(i)*$+Math.abs(v)*z,I=Math.abs(v)*$+Math.abs(i)*z,X=Math.max(-1,Math.floor((T-O)*jt)),P=Math.min(Wt-2,Math.ceil((T+O)*jt)),L=Math.max(-1,Math.floor((S-I)*jt)),G=Math.min(Wt-2,Math.ceil((S+I)*jt));if(!(P<X||G<L))for(let Z=L;Z<=G;Z++)for(let ot=X;ot<=P;ot++){let Q=(ot+.5)/jt-T,K=(Z+.5)/jt-S;if(Math.abs(Q*i+K*v)>$||Math.abs(K*i-Q*v)>z)continue;let _=Wn(ot,Z)/4;r.blocks[_]=Math.max(r.blocks[_],m)}}}function Vr({meta:r,forms:l},n,i,v,b,g){let A=n.positions,m=new Map;if(b.pages.length){for(let k=1;k<=r.count;k++){let p=k*16;if(i<A[p+11]||i>=A[p+15])continue;let h=A[p],c=A[p+1],x=v(k),R=x[0],T=l.get(R);if(!T||x[6]==="navigation"||R==="reed")continue;if(R==="park-light"&&h>=-300&&h<=-210&&c>=280&&c<=510){(i>=1909&&i<1918||i>=1924&&i<1930)&&g.push({x:h,y:c,z:A[p+2]+3.85*A[p+6],type:"existing",id:k});continue}let S=A[p+4],$=A[p+5],z=T.radius*Math.max(S,$)+1;if(!(h+z<-1024||h-z>1024||c+z<-1024||c-z>1024)){for(let O of b.pages)if(!(h+z<O.x||c+z<O.y||h-z>O.x+ne||c-z>O.y+ne)){if(!m.has(R)){let I=["tree","garden","grove","avenue"].includes(x[6])||["garden-lime","orchard-apple","garden-spruce"].includes(R);m.set(R,I?[[-.24,-.24,.24,.24]]:Xr(T))}Gr(O,h,c,Math.cos(A[p+3]),Math.sin(A[p+3]),S,$,m.get(R),T.top*A[p+6]>1.8?2:1)}}}for(let{offset:k,blocks:p}of b.pages)for(let h=0;h<p.length;h++)p[h]&&(b.data[k+4*h+1]=0)}}function Hr(r,l){let n=[];for(let v of r.pages)n[v.offset/to]=v.blocks;function i(v,b){let g=r.locate(v,b);return g&&n[Math.floor(g/to)][g%to/4]===2}for(let v=0;v<l.length;v++){let b=l[v],g=32+v;b.row=g;for(let A=-1;A<=128;A++){let m=(A+.5)*Math.PI/64,k=Math.cos(m),p=Math.sin(m),h=.25;for(;h<16&&!i(b.x+h*k,b.y+h*p);)h+=.25;r.data[4*(A+1+g*Wt)]=Math.round(h*255/16)}}}function ci(r,l,n,i){let{routes:v,posts:b}=Yn(n,l.gardens,r.plan),g=b.map(([x,R,T])=>({x,y:R,z:l.surface.level(x,R)+(T==="arc"?5.15:3.45),type:T})),A=Br(v,g);$r(A),Vr(r,l,n,i,A,g),Hr(A,g);let{data:m,count:k,locate:p}=A;function h(x,R){let T=p(x,R);if(!(!T||m[T]<=17||m[T+1]<=35)){if(m[T+3]!==Hn.verge||b.some(([S,$])=>(S-x)**2+($-R)**2<.32**2))return"sealed";if(m[T]>32&&m[T+1]>94)return"yard"}}let c=Or.filter(([x])=>v.some(R=>R.key===x));return{data:m,count:k,side:Wt,lights:g,habitat:h,locate:p,visits:c}}function Yr(r){let l=r*r,n=new Uint8ClampedArray(l*4),i=new Float32Array(l),v=7721,b=()=>(v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296),g=14,A=16,m=Array.from({length:g*A},()=>[.14+.72*b(),.14+.72*b(),b()]);for(let p=0;p<r;p++)for(let h=0;h<r;h++){let c=(h+.5)/r*g,x=(p+.5)/r*A,R=Math.floor(c),T=Math.floor(x),S=1/0,$=1/0,z=0;for(let ot=T-1;ot<=T+1;ot++)for(let Q=R-1;Q<=R+1;Q++){let[K,_,N]=m[(Q+g)%g+(ot+A)%A*g],q=(c-Q-K)**2+(x-ot-_)**2;q<S?($=S,S=q,z=N):q<$&&($=q)}let O=Math.sqrt(S),I=Math.sqrt($)-O,X=.49+.19*z,P=Math.min(1,Math.max(0,Math.min(I*.61-.012,X-O)*5.15)),L=P*(2-P),G=b()-.5,Z=p*r+h;i[Z]=.0017*G+(.012+.012*z)*L*(1-.77*S),n[Z*4]=128*(.69+L*(.205+.405*z-.113*S)+.18*G),n[Z*4+3]=255*(.96-L*(.12+.21*z)+.054*G)}let k=127*r/(2*2.56);for(let p=0;p<r;p++)for(let h=0;h<r;h++){let c=p*r+h;n[c*4+1]=128+(i[p*r+(h+1)%r]-i[p*r+(h+r-1)%r])*k,n[c*4+2]=128+(i[(p+1)%r*r+h]-i[(p+r-1)%r*r+h])*k}return new Uint8Array(n.buffer)}function li(r,l){let n=r.createTexture(),i=l?128:256;r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,i,i,0,r.RGBA,r.UNSIGNED_BYTE,Yr(i)),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR);let v=r.getExtension("EXT_texture_filter_anisotropic");return v&&r.texParameterf(r.TEXTURE_2D,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l?2:4,r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),r.generateMipmap(r.TEXTURE_2D),n}var fi=`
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
`;var Ro=6,di=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,eo=di+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${Ro}];
uniform vec2 lampGainId[${Ro}];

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
`;function Wr(r){let l=[],n=0,i=(A,m,k)=>[Math.cos(A)*m,Math.sin(A)*m,k];function v(A,m,k,p){let h=m[0]-A[0],c=m[1]-A[1],x=m[2]-A[2],R=k[0]-A[0],T=k[1]-A[1],S=k[2]-A[2],$=c*S-x*T,z=x*R-h*S,O=h*T-c*R,I=Math.max(1e-8,Math.hypot($,z,O));for(let X of[A,m,k])l.push(...X,$/I,z/I,O/I,p)}function b(A,m,k,p=0,h=10){for(let c=0;c<h;c++){let x=Math.PI*2*c/h+.33,R=Math.PI*2*(c+1)/h+.33,T=i(x,A,n),S=i(R,A,n),$=i(R,m,k),z=i(x,m,k);v(T,S,$,p),v(T,$,z,p)}n=k}n=-.24;let g=r?5.15:3.45;if(b(.178,.178,.12,1),b(.178,.122,.175),b(.122,.103,.55),b(.103,.117,.59,1),b(.117,.075,.66),b(.075,.049,g-.57),b(.052,.081,g-.52,1),b(.081,.071,g-.45),b(.071,.149,g-.27),r)b(.148,.173,g-.195,1),b(.173,.238,g-.073,2),b(.238,.21,g+.13,2),b(.21,.139,g+.216,2),b(.139,.337,g+.24),b(.337,.099,g+.37);else{b(.14,.221,g-.228,1,4),b(.221,.214,g-.2,0,4);let A=n;b(.207,.297,g+.218,2,4);for(let m=0;m<4;m++){let k=Math.PI*.5*m+.33,p=i(k-.075,.224,A),h=i(k+.075,.224,A),c=i(k+.058,.312,n),x=i(k-.058,.312,n);v(p,h,c,0),v(p,c,x,0)}b(.31,.323,g+.25,1,4),b(.323,.35,g+.272,0,4),b(.35,.073,g+.438,0,4)}return b(.082,.068,n+.068,1),b(.068,0,n+.103),new Float32Array(l)}var ui=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,Kr=ui+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,Jr=`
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
`,Qr=`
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
`,Zr=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function pi(r,l,n,{header:i,lens:v,skyVertex:b,shadowLight:g,depthFragment:A}){let m=new l(r,i+v+ui+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",A),k=new l(r,i+v+Kr,i+v+g+Jr),p=new l(r,i+v+Qr,i+Zr),h=new l(r,b,i+di+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),c=li(r,n),x=new Map;function R(T){if(!x.has(T)){let S=Wr(T==="arc"),$=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,$),r.bufferData(r.ARRAY_BUFFER,S,r.STATIC_DRAW),x.set(T,{buffer:$,vertices:S.length/7})}return x.get(T)}return{compact:n,mesh:R,paving:c,depth:m,posts:k,glow:p,sky:h,dispose(){r.deleteTexture(c);for(let{buffer:T}of x.values())r.deleteBuffer(T);for(let T of[m,k,p,h])r.deleteProgram(T.program)}}}function hi(r,l,n){let i=r.createVertexArray(),v=r.createBuffer();if(r.bindVertexArray(i),l){r.bindBuffer(r.ARRAY_BUFFER,l.buffer);for(let b=0;b<3;b++)r.enableVertexAttribArray(b),r.vertexAttribPointer(b,b===2?1:3,r.FLOAT,!1,28,b*12)}return r.bindBuffer(r.ARRAY_BUFFER,v),r.bufferData(r.ARRAY_BUFFER,new Float32Array(n),r.STATIC_DRAW),r.enableVertexAttribArray(3),r.vertexAttribPointer(3,4,r.FLOAT,!1,16,0),r.vertexAttribDivisor(3,1),r.bindVertexArray(null),{draw(){r.bindVertexArray(i),r.drawArraysInstanced(r.TRIANGLES,0,l?.vertices??6,n.length/4),r.bindVertexArray(null)},dispose(){r.deleteVertexArray(i),r.deleteBuffer(v)}}}var rn=class{constructor(l,n,i,v,b,g){this.gl=l,this.programs=n;let{data:A,count:m,side:k,lights:p,habitat:h,visits:c}=ci(i,v,b,g);this.visits=c,this.habitat=h,this.lights=p,this.barriers=p.filter(R=>!R.id).map(({x:R,y:T})=>[R,T,R,T,.15]),this.field=l.createTexture();let x=l.TEXTURE_2D_ARRAY;l.bindTexture(x,this.field),l.texImage3D(x,0,l.RGBA8,k,k,m,0,l.RGBA,l.UNSIGNED_BYTE,A),l.texParameteri(x,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(x,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(x,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(x,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),this.groups=new Map;for(let R of["lantern","arc"]){let T=p.filter(S=>S.type===R).flatMap(({x:S,y:$})=>[S,$,v.surface.level(S,$),0]);T.length&&this.groups.set(R,hi(l,n.mesh(R),T))}p.length&&(this.halo=hi(l,null,p.flatMap(({x:R,y:T,z:S,type:$})=>[R,T,S,+($==="lantern")])))}pools=new Float32Array(Ro*4);gains=new Float32Array(Ro*2);prepare(l,n){if(this.night=n,this.active=0,!n||!this.lights.length)return;let[i,v,b]=l.eye,g=this.programs.compact?70:120,A=this.lights.map(m=>({...m,d:Math.hypot(i-m.x,v-m.y,b-m.z)})).filter(m=>m.d<g).sort((m,k)=>m.d-k.d).slice(0,this.programs.compact?4:Ro);for(let m of A){let k=this.active++;this.pools.set([m.x,m.y,m.z,m.type==="lantern"?-m.row:m.row],k*4),this.gains.set([Math.min(1,(g-m.d)/(g*.32)),m.id??0],k*2)}}bind(l,n=!1){let i=this.gl;i.uniform1i(l.at("nocturne"),Number(this.night)),i.uniform1i(l.at("litCount"),this.active),this.active&&(i.uniform4fv(l.at("pools[0]"),this.pools),i.uniform2fv(l.at("lampGainId[0]"),this.gains)),i.activeTexture(i.TEXTURE8),i.bindTexture(i.TEXTURE_2D_ARRAY,this.field),i.uniform1i(l.at("blocks"),8),n&&l.sampler("roundStone",9,this.programs.paving)}draw(l,n,i=!1){if(!this.lights.length)return;let v=this.gl,b=i?this.programs.depth:this.programs.posts;b.use(l,n.centre,n.span),i||(v.uniform1i(b.at("nocturne"),Number(this.night)),b.sampler("shade",3,n.shadows.depth));for(let[g,A]of this.groups)i||v.uniform1i(b.at("electric"),+(g==="arc")),A.draw()}glow(l,n){if(!this.night||!this.halo)return;let i=this.gl;this.programs.glow.use(l,n.centre,n.span),i.depthMask(!1),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),this.halo.draw(),i.blendFunc(i.ONE,i.ZERO),i.disable(i.BLEND),i.depthMask(!0)}dispose(){this.gl.deleteTexture(this.field),this.halo?.dispose();for(let l of this.groups.values())l.dispose()}};var qe=Math.PI,cn=2*qe,Kn=2.39996323,xe=3;function oo(r){let l=Math.imul(r^r>>>16,73244475);return l=Math.imul(l^l>>>16,73244475),((l^l>>>16)>>>0)/4294967296}function Be(r){let l=r|0;return()=>(l^=l<<13,l^=l>>>17,l^=l<<5,(l>>>0)/4294967296)}var Et=(r,l)=>r.map((n,i)=>n+l[i]),Kt=(r,l)=>r.map(n=>n*l),re=(r,l,n)=>r.map((i,v)=>i+(l[v]-i)*n),se=(r,l)=>r.map((n,i)=>n-l[i]),an=([r,l,n],[i,v,b])=>[l*b-n*v,n*i-r*b,r*v-l*i],ie=r=>Kt(r,1/Math.max(1e-4,Math.hypot(...r))),Rt=(r,l,n)=>[Math.cos(r)*l,Math.sin(r)*l,n],Fo=[0,0,1],$e={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},Re=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function no(r,l){let[n,i,v,b,g]=$e[r],A=Be(83409+l*2307+r.charCodeAt(0)*161),m=(_,N)=>_+(N-_)*A(),k=r==="hanging",p=r==="slender",h=r==="spire",c=r==="open",x=r==="fruit",R=r==="thicket",T=v*(.85+.13*l),S=b*(.94+.087*l),$=[],z=[];function O(_,N,q){$.push({points:_,radii:N,order:q})}function I(_,N,q,et,tt){let nt=[],st=h?4:6;for(let J=0;J<st;J++){let ut=J%2===0?1:-1,ct=J===0?0:ut*m(.44,1.69)*(1+J*.08),dt=et+(J===0?.1:m(-.89,.74)),bt=q*m(.66,1.14)*(J>3?.78:1),pt=Rt(N+ct,Math.cos(dt)*bt,Math.sin(dt)*bt),Mt=Rt(N+ct+qe/2,1,0),xt=J===0?m(-.28,.28):ut*m(.15,1.12),lt=Et(Kt(Mt,Math.cos(xt)),Kt(ie(an(pt,Mt)),Math.sin(xt)));nt.push({forward:pt,across:Kt(lt,bt*m(.455,.689)),bend:bt*(tt+m(.08,.31)),tile:A()>.5?1:0,gain:m(.8,1.15)})}z.push({p:_,sprays:nt})}let X=m(0,cn),P=m(.07,.22)*i*(h?.38:1),L=_=>{let N=Math.max(0,_/n);return Et(Rt(X,P*N,_),Rt(X+1.97,i*(x?.096:.057)*Math.sin(9*N+l)*Math.min(1,N*3.9),0))},G=_=>S*Math.pow(Math.max(.001,1-_),.76),Z=h?.995:c?.891:r==="fruit"?.665:.823,ot=[-.62,0,.11,Math.min(.44,.76*T*n),T*n];for(let _=1;_<=7;_++)ot.push(n*(T+(Z-T)*_/7));let Q=ot.map(L),K=_=>{let N=ot.findIndex(q=>q>=_);return N<1?N<0?Q.at(-1):Q[0]:re(Q[N-1],Q[N],(_-ot[N-1])/(ot[N]-ot[N-1]))};O(Q,ot.map((_,N)=>N<4?S*[1.39,1.57,1.3,1.065][N]:G(_/n/Z)),0);for(let _=0;_<6;_++){let N=X+_*Kn,q=S*m(1.8,2.45);O([Et(L(.23),Rt(N,S*.54,m(.04,.27))),Rt(N,q*.53,.09),Rt(N,q,-.1)],[S*.53,S*.43,.014],1)}if(h||c){for(let _=0;_<g;_++){let N=_/g,q=h?6:5;for(let et=0;et<q;et++){let tt=n*(T+(Z-T)*N)+m(-.023,.023)*n,nt=X+Kn*_+cn*et/q+m(-.24,.24),st=i*m(.61,.87)*(h?1-.89*N:.96-.42*N*N),J=K(tt),ut=n*(h?-.006-.031*Math.min(1,N*5)+.055*N:m(.05,.115)),ct=Et(J,Rt(nt-.12,st*.48,ut*.47-(h?.31:.12))),dt=Et(J,Rt(nt,st,ut));O([J,ct,dt],[.063*(1-.64*N),.031,.006],2);let bt=i*(h?.36:.426)*(1-.57*N);I(re(ct,dt,.43),nt,bt,h?.14:.53,h?.23:.04),N<.87&&I(ct,nt+m(-.6,.6),bt*.93,h?-.24:.24,.16)}}I(K(n*(Z-.046)),X,i*.24,1.34,0)}else for(let _=0;_<g;_++){let N=_/(g-1),q=X+Kn*_+m(-.37,.37),et=n*(T+N*(Z-T)*.94),tt=n*(T+(R?.24:.182)+N*(.896-T-(R?.24:.182))+m(-.057,.057)),nt=i*m(.615,.8)*(1-(x?.61:.81)*Math.pow(N,x?2.85:3.45)),st=K(et),J=Et(L(tt),Rt(q,nt,0)),ut=m(-.184,.184)*nt,ct=Et(re(st,J,.29),Rt(q+qe/2,ut*.68,m(-.052,.168)*nt)),dt=Et(re(st,J,.62),Rt(q+qe/2,ut,m(-.12,.16)*nt)),bt=Math.min(S*m(.46,.663)*(1-.57*N),.775*G(et/n/Z));O([st,ct,dt,J],[bt,bt*.77,bt*.46,.016],2);let pt=i*(p?.443:x?.371:.34)*m(.86,1.15),Mt=k?-.81:p?-.18:N*.65-.02;I(J,q,pt,Mt,k?.39:.1);for(let xt=0;xt<4;xt++){let lt=xt===0?ct:xt===1?dt:re(dt,J,xt===2?.39:.74),Dt=q+(xt%2?1:-1)*m(.63,1.38),Lt=n*(xt<2?m(.069,.157):m(-.028,.086))*(1-.53*N),Nt=Et(lt,Rt(Dt,i*m(.17,.319)*(1-.46*N),Lt)),Ut=Et(re(lt,Nt,.49),Rt(Dt+.93,pt*.097,m(-.115,.116)));if(O([lt,Ut,Nt],[bt*(xt<2?.47:.27),bt*.177,.008],3),I(Nt,Dt,pt*m(.77,1.17),Mt+m(-.51,.42),k?.47:.13),xt%2===0||!R&&xt===1){let Bt=Et(Ut,Rt(q-.44,pt*.534,pt*.21));O([Ut,Bt],[.022,.007],4),I(Bt,q-.44,pt*.84,Mt+.39,.13)}}}return{name:r,h:n,r:i,branch:$,shoots:z,spruce:h,pine:c,narrow:p,droop:k,thicket:R}}function ln(r,l){let{h:n,r:i,narrow:v,spruce:b,pine:g,droop:A,branch:m,shoots:k}=r,p=[],h=[];function c(I,X,P,L,G,Z,ot){let Q=p.length/11;return p.push(...I,...X,P,L,G,Z,ot),Q}function x(I,X,P,L){h.push(I,X,P,X,L,P)}function R({points:I,radii:X,order:P}){let L=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][l][P];if(!L)return;if(l===0&&(P===0||P===2||P===3)){let _=[],N=[];for(let q=0;q<I.length;q++)if(q>0&&q+1<I.length&&(P!==0||q>2))for(let et of[-.23,0,.23]){let tt=et>0?q+1:q-1,nt=re(I[q-1],I[q+1],.5),st=se(nt,I[q]),J=Math.min(.139,.68*X[q]/Math.max(.001,Math.hypot(...st)));_.push(et===0?Et(I[q],Kt(st,J)):re(I[q],I[tt],Math.abs(et))),N.push(et===0?X[q]*(P===0?1.029:1.103):X[q]*.77+X[tt]*.23)}else _.push(I[q]),N.push(X[q]),q===0&&P===2&&(_.push(re(I[0],I[1],.16)),N.push(X[0]*1.073));I=_,X=N}let G=I.map((_,N)=>N).filter(_=>l===0||_===0||_===I.length-1||(P===0?_===3||_>=4&&(_-4)%l===0:l===1&&_===2)),Z,ot,Q=0,K=Math.max(1,Math.round(cn*X[0]/1.25));for(let[_,N]of G.entries()){let q=ie(se(I[G[Math.min(_+1,G.length-1)]],I[G[Math.max(0,_-1)]]));Z||(Z=Math.abs(q[2])>.85?[0,1,0]:Fo);let et=ie(an(q,Z));Z=ie(an(et,q)),_&&(Q+=Math.hypot(...se(I[N],I[G[_-1]])));let tt=p.length/11;for(let nt=0;nt<=L;nt++){let st=cn*nt/L,J=Et(Kt(Z,Math.cos(st)),Kt(et,Math.sin(st))),ut=P===0?1+(.036+.127*Math.max(0,1-Math.abs(I[N][2])*1.67))*Math.sin(st*5+N*.27):1,ct=Et(I[N],Kt(J,X[N]*ut)),dt=J;if(P===2&&Q<X[0]*3.4){let bt=ie([ct[0]-I[0][0],ct[1]-I[0][1],0]),pt=Math.min(1,Math.max(0,(Q/X[0]-.88)/2.52));dt=ie(re(bt,J,.12+.88*pt*pt*(3-2*pt)))}c(ct,dt,K*nt/L,Q*.532,v?1:0,.79+.17*Math.min(1,Math.max(0,ct[2])),0),_&&nt&&x(ot+nt-1,ot+nt,tt+nt-1,tt+nt)}ot=tt}}function T(I,X,P,L,G,Z,ot){let Q=Et(Et(I,X),[0,0,-L]),K=(nt,st,J,ut)=>{nt[2]<.45&&(nt=[nt[0],nt[1],.05+.4*Math.exp((nt[2]-.45)/.4)]);let ct=nt[2]/n,dt=[nt[0]/i,nt[1]/i,(ct-.58)*2.43],bt=ie(Et(dt,[0,0,.19])),pt=Math.min(1,Math.max(0,.19+ct*.52+Math.hypot(...dt)*.36));return c(nt,bt,st,J,G,Z*(.46+.63*pt),ut)},_=Kt(P,.78),N=K(se(I,_),0,0,0),q=K(Et(I,_),1,0,0),et=K(se(Q,P),0,1,1),tt=K(Et(Q,P),1,1,1);if(ot){let nt=Et(re(I,Q,.52),[0,0,L*.54]),st=K(se(nt,P),0,.52,.42),J=K(Et(nt,P),1,.52,.42);x(N,q,st,J),x(st,J,et,tt)}else x(N,q,et,tt)}let S=b||g?5:A?4:v?3:2;if(l===4){let I=b?.27:g?.72:.62;for(let P=0;P<2;P++){let L=Rt(P*qe/2,i*1.32,0),G=[0,0,-.03*n],Z=[0,0,n*1.13],ot=(Q,K,_)=>c(Q,ie([Q[0]/i,Q[1]/i,_*1.5-.45]),K,_,7+Object.keys($e).indexOf(r.name),.91,0);x(ot(se(G,L),0,0),ot(Et(G,L),1,0),ot(se(Z,L),0,1),ot(Et(Z,L),1,1))}let X=(P,L)=>c([2*i*P,2*i*L,n*I],ie([P,L,.45]),P+.5,L+.5,6,.98,0);x(X(-.5,-.5),X(.5,-.5),X(-.5,.5),X(.5,.5))}if(l<4)for(let I of m){if(R(I),l===3&&I.order===2||l===2&&I.order===3){let Z=I.points[0],ot=I.points.at(-1),Q=ie(se(ot,Z)),K=Kt(ie(an(Q,Fo)),I.radii[0]),_=c(Et(Z,K),Fo,0,0,0,1,0);c(se(Z,K),Fo,1,0,0,1,0),c(ot,Fo,.5,1,0,1,0),c(Et(Z,[0,0,I.radii[0]]),K,0,0,0,1,0),c(se(Z,[0,0,I.radii[0]]),K,1,0,0,1,0),h.push(_,_+1,_+2,_+3,_+4,_+2)}if(l!==3||I.order!==2)continue;let X=I.points.at(-1),P=Math.atan2(X[1],X[0]),L=(b?.429:g?.53:.637)*i*(b?1-.62*X[2]/n:1),G=Et(X,Rt(P,-L*.485,-L*.65));T(G,Rt(P,L*.58,L*1.53),Rt(P+qe/2,L,0),0,6,.94,!1),T(Et(G,Rt(P,-L*.5,L*.8)),Rt(P,L*1.81,L*.12),Rt(P+qe/2,L*.91,L*.38),.14,6,.91,!1),!b&&!g&&(T(Et(G,Rt(P+1.1,L*.46,.31*L)),Rt(P+.41,L*.88,L*1.12),Rt(P-.46,L*.87,0),.22,6,1,!1),T(Et(G,Rt(P-.92,L*.54,L*.63)),Rt(P-1.4,.91*L,.57*L),Rt(P-.27,L*.83,-.3*L),0,6,.95,!1))}for(let I=0;l<3&&I<k.length;I++){let{p:X,sprays:P}=k[I],L=l===2?3:l===1?Math.min(5,P.length):P.length;for(let G=0;G<L;G++){let{forward:Z,across:ot,bend:Q,gain:K,tile:_}=P[G],N=l===2?1.079:l===1?1.037:1;T(X,Kt(Z,N),Kt(ot,l===2?1.32:N),Q,S===2?S+_:S,K,l===0&&G<4)}}let $=p.length/11;if($>65535)throw new RangeError("Oversized tree mesh");let z=new Float32Array($*7),O=new Int8Array(z.buffer);for(let I=0;I<$;I++){let X=I*11,P=I*28;for(let L=0;L<3;L++)z[7*I+L]=p[X+L],O[P+12+L]=Math.round(p[X+3+L]*127);O[P+15]=Math.round(p[X+10]*127),z[7*I+4]=p[X+6],z[7*I+5]=p[X+7],O[P+24]=p[X+8],O[P+25]=Math.min(255,Math.round(p[X+9]*192))}return{data:z,indices:new Uint16Array(h)}}var mi=r=>"rgb("+r.map(Math.round).join(",")+")";function ta(r,l){let n=Be(l?1729:914),i=r.canvas.width,v=r.createImageData(i,i),b=Float32Array.from({length:256*256},()=>n());function g(m,k,p,h){m*=p,k*=h;let c=Math.floor(m),x=Math.floor(k),R=(T,S)=>b[(T&p-1)+((S&h-1)<<8)];return((1-m+c)*R(c,x)+(m-c)*R(c+1,x))*(1-k+x)+((1-m+c)*R(c,x+1)+(m-c)*R(c+1,x+1))*(k-x)}let A=new Float32Array(i);for(let m=0;m<i;m++){for(let k=0;k<i;k++){let p=k/i,h=m/i,c=p+.044*g(p,h,8,4)+.013*g(p,h,32,16)+.003*g(p,h,128,32),x=h+.013*g(p,h,8,16),R=Math.abs(g(c,x,32,8)-.48),T=g(c,x,64,16),S=.5+.5*Math.tanh((T-.43)*11),$=g(c,x,128,32),z=g(p,x,16,128);A[k]=l?.81+.16*z-.52*Math.max(0,1-R*5)*Math.pow($,2)-.51*Math.max(0,z-.74)*3.6:.22+.185*g(c,x,8,4)+.315*Math.min(1,R*7)+.167*S+.18*$+.129*(n()-.5)}for(let k=0;k<i;k++){let p=4*(k+m*i);v.data[p]=A[k]*255,v.data[p+1]=g(k/i,m/i,16,32)*255,v.data[p+2]=128+260*(A[(k+1)%i]-A[(k+i-1)%i]),v.data[p+3]=255}}r.putImageData(v,0,0)}function ea(r,l){let n=Be(751*l+331),i=l===5,v=l===4,b=Math.PI*2,g=(k,p,h,c,x,R)=>{r.lineWidth=x,r.strokeStyle=R,r.beginPath(),r.moveTo(k,p),r.lineTo(h,c),r.stroke()},A="rgb(87,76,48)";function m(k,p,h,c,x){let R=c*Math.cos(h),T=c*Math.sin(h),S=i?.081:v?.125:.24+n()*.16,$=R*S,z=T*S,O=x*(.59+n()*.64);r.fillStyle=mi([O*(.86+n()*.259),O,O*(.73+n()*.53)]),r.beginPath(),r.moveTo(k,p),r.quadraticCurveTo(k+R*.17-z*1.69,p+T*.17+$*1.69,k+R,p+T),r.quadraticCurveTo(k+R*.4+z*1.39,p+T*.4-$*1.39,k,p),r.fill(),!i&&c>9&&(g(k,p,k+R*.78,p+T*.78,.61,"rgba(248,251,147,.44)"),r.fillStyle="rgba(18,30,19,.21)",r.beginPath(),r.moveTo(k,p),r.lineTo(k+R,p+T),r.quadraticCurveTo(k+R*.4+z*1.39,p+T*.4-$*1.39,k,p),r.fill())}for(let k=0;k<16;k++){let p=k/16,h=128+Math.sin(p*6)*5,c=p*226,x=128+Math.sin((k+1)/16*6)*5,R=(k+1)/16*226;g(h,c,x,R,3.3-2.8*p,A);let S=(k%2===0?1:-1)*(i?.87:1)*Math.min(103,(k===15?13:59+45*n())*Math.sin(.4+p*2.37)),$=Math.min(220-c,i?49:32+35*n()),z=i?17:10;for(let O=0;O<z;O++){let I=O/z,X=h+S*I,P=c+$*I*I*.34+$*.66*I,L=h+S*(I+1/z),G=c+$*(I+1/z)*(.66+.34*(I+1/z));g(X,P,L,G,1.6-I,A);let Z=O%2===0?1:-1,ot=Math.atan2(G-P,L-X)+Z*(.39+.74*n()),Q=i?16+10*n():9+11*n(),K=L+Math.cos(ot)*Q*.7,_=G+Math.sin(ot)*Q*.7;i||g(L,G,K,_,.93,A);let N=165+n()*38+15*I;for(let q=0;q<(i?3:6);q++){let et=q*.16,tt=q%2===0?1:-1;m(L+(K-L)*et,G+(_-G)*et,ot+tt*n()*(i?.55:1.26),Q*(.57+.46*n()),N)}}}for(let k=0;k<21;k++)m(125+n()*10,220+n()*8,b*n(),9+n()*9,201)}function oa(r,l){let n=Be(193885);function i(p,h,c,x){for(let R=0;R<48;R++){let T=n()*6.283,S=n()**.64*c,$=x*(.61+n()*.643)-Math.sin(T)*S*.86;r.fillStyle=mi([$*.99,$,$*.98]),r.beginPath(),r.ellipse(p+Math.cos(T)*S,h+Math.sin(T)*S,c*(.09+n()*.21),c*(.102+n()*.206),T,0,6.2832),r.fill()}}if(!l){for(let p=0;p<46;p++){let h=p*2.39996,c=82*Math.sqrt(p/46)*(.8+.24*n());i(128+Math.cos(h)*c,128+Math.sin(h)*c,21+n()*12,169+n()*38)}return}let{branch:v,shoots:b,r:g,h:A}=l,m=p=>128+p[0]*96/g,k=p=>(p[2]/A+.03)*220;r.strokeStyle="rgb(129,88,81)";for(let{points:p,radii:h,order:c}of v)if(!(c===1||c>2)){r.beginPath();for(let x of p)r.lineTo(m(x),k(x));r.lineWidth=Math.max(1.6,h[0]*99/g),r.stroke()}for(let{p,sprays:h}of b){let c=h[0].forward,x=Math.hypot(...c)*92/g;i(m(p)+c[0]*38/g,k(p)+c[2]*90/A,x*.73,139+58*p[2]/A+n()*26)}}function vi(r,l){let n=l?128:256,i=document.createElement("canvas");i.width=i.height=n;let v=i.getContext("2d",{willReadFrequently:!0}),b=r.createTexture(),g=r.TEXTURE_2D_ARRAY;r.bindTexture(g,b);let A=Object.keys($e);r.texStorage3D(g,1+Math.log2(n),r.RGBA8,n,n,A.length+7);for(let m=0;m<A.length+7;m++){v.setTransform(n/256,0,0,n/256,0,0),v.clearRect(0,0,256,256),m<2?ta(v,m===1):m<6?ea(v,m):oa(v,m===6?null:no(A[m-7],0));let k=v.getImageData(0,0,n,n).data;for(let p=0;p<k.length;p+=4){let h=k[p+3]/255;k[p]*=h,k[p+1]*=h,k[p+2]*=h}r.texSubImage3D(g,0,0,0,m,n,n,1,r.RGBA,r.UNSIGNED_BYTE,k)}return r.generateMipmap(g),r.texParameteri(g,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(g,r.TEXTURE_MAG_FILTER,r.LINEAR),r.bindTexture(g,null),b}var Qn=64,Fe=r=>Math.floor(r/Qn),gi=(r,l)=>Fe(r)+Fe(l)*1024,Zn=Object.keys($e),Xe=13,fn=Zn.length*xe;function na(r,l,n){let i=new Map,v=Yn(l,n,r).routes;for(let b of n)for(let[,g,A]of r.gardens[b].ways)v.push({width:g,points:A});for(let{width:b,points:g}of v){let A=b*.5+.21;for(let m=1;m<g.length;m++){let[k,p]=g[m-1],[h,c]=g[m],x=h-k,R=c-p,T={a:k,b:p,dx:x,dy:R,sq:Math.max(.01,x*x+R*R),margin:A*A};for(let S=Fe(Math.min(k,h)-A);S<=Fe(Math.max(k,h)+A);S++)for(let $=Fe(Math.min(p,c)-A);$<=Fe(Math.max(p,c)+A);$++){let z=S+1024*$;i.has(z)||i.set(z,[]),i.get(z).push(T)}}}return(b,g)=>{let A=i.get(gi(b,g));if(!A)return!1;for(let{a:m,b:k,dx:p,dy:h,sq:c,margin:x}of A){let R=Math.max(0,Math.min(1,((b-m)*p+(g-k)*h)/c));if((b-m-R*p)**2+(g-k-R*h)**2<x)return!0}return!1}}function xi(r,l,n,i,v,b,g){if(l>=2026)return;let A=na(r.plan,l,n),m=new Map,k=new Set;for(let{key:p,rows:h,form:c}of r.groups){let x=Re.get(p);if(!x)continue;let[R,T,S,$,z]=x,[O,I]=$e[R],X=Zn.indexOf(R);for(let P of h){let L=16*P;if(l<i[L+11]||l>=i[L+15])continue;let G=i[L],Z=i[L+1],ot=i[L+2],Q=!b(P)[6].startsWith("green-");if(v.level(G,Z)<=.18||Q&&(A(G,Z)||!g.free(G,Z,0))){k.add(P);continue}let K=oo(P),_=oo(P+8712)-.5,N=T*i[L+4],q=c.top*i[L+6],et=i[L+3]+(K-.5)*.93,tt=X*xe+Math.floor(K*xe),nt=N/I,st=q/O,J=[G,Z,ot,P,Math.cos(et),Math.sin(et),nt,st,S*Math.sqrt(i[L+8])*(1+.31*_),$*Math.sqrt(i[L+9])*(1+.17*_),z*Math.sqrt(i[L+10])*(1-.24*_),_],ut=gi(G,Z),ct=m.get(ut);ct||(ct={x:(Fe(G)+.5)*Qn,y:(Fe(Z)+.5)*Qn,low:ot,high:ot,rows:[]},m.set(ut,ct)),ct.low=Math.min(ct.low,ot-1),ct.high=Math.max(ct.high,ot+1.16*q),ct.rows.push({x:G,y:Z,z:ot+q*.52,radius:Math.hypot(q*.62,N*1.38),scale:(.88+.24*oo(P+201))*Math.min(1.21,.56+q*.036),batch:tt,data:J})}}return{blocks:Array.from(m.values()),omitted:k}}var Jn=[22,50,87,195];function sa(r,l,n){let i=r/(l*(n?.74:1));for(let v=0;v<Jn.length;v++){let b=i/Jn[v];if(b<=.946)return v;if(b<1.054)return v+(b-.946)/.108}return Jn.length}function ia(r,l,n,i,v,b){let g=[],A=0;function m(S,$,z){let O=S*fn+(S===4?$.batch-$.batch%xe:$.batch);(g[O]??=[]).push($.data,z),A++}let[k,p,h]=l.eye,c=b&&h<110;for(let S of r.blocks){let{x:$,y:z,low:O,high:I,rows:X}=S;if(v){let P=1.42*v.span+165;if(Math.abs($-v.centre[0])>P||Math.abs(z-v.centre[1])>P)continue}else if(!Number.isFinite(n(l,$,z,(O+I)*.5,Math.hypot(65,(I-O)*.5))))continue;for(let P of X){if(!v&&!Number.isFinite(n(l,P.x,P.y,P.z,P.radius)))continue;let L=Math.sqrt((k-P.x)**2+(p-P.y)**2+(h-P.z)**2);if(!v&&c&&L>780)continue;let G=sa(L,P.scale,i);if(v)m(Math.max(v.span>490?4:2,Math.round(G)),P,1);else{let Z=Math.floor(G),ot=1-(G-Z);m(Z,P,ot),ot<1&&m(Z+1,P,-ot)}}}let x=new Float32Array(A*Xe),R=[],T=0;for(let S=0;S<g.length;S++){if(!g[S])continue;let $=g[S];R.push({index:S,first:T,count:$.length/2});for(let z=0;z<$.length;z+=2){let O=T++*Xe;x.set($[z],O),x[O+Xe-1]=$[z+1]}}return{ranges:R,packed:x}}var bi=`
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
}`,yi=`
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
`,ra=`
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
}`,hn=class{constructor(l,n,i,v){let{header:b,lens:g,air:A,shadowLight:m}=v;this.gl=l,this.compact=i,this.meshes=new Map,this.stems=new Map;try{this.main=new n(l,b+g+bi,b+g+A+m+eo+yi+ra),this.shadow=new n(l,b+`#define SHADOW
`+g+bi,b+yi+"void main(){surfaceColour();}"),this.sprays=vi(l,i),this.instances=l.createBuffer()}catch(k){throw this.dispose(),k}}mesh(l){if(this.meshes.has(l))return this.meshes.get(l);let n=this.gl,i=l%fn;this.stems.has(i)||this.stems.set(i,no(Zn[Math.floor(i/xe)],i%xe));let v=this.stems.get(i),{data:b,indices:g}=ln(v,Math.floor(l/fn)),A=n.createVertexArray(),m=n.createBuffer(),k=n.createBuffer();n.bindVertexArray(A),n.bindBuffer(n.ARRAY_BUFFER,m),n.bufferData(n.ARRAY_BUFFER,b,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,k),n.bufferData(n.ELEMENT_ARRAY_BUFFER,g,n.STATIC_DRAW);for(let h=0;h<8;h++)n.enableVertexAttribArray(h);n.vertexAttribPointer(0,3,n.FLOAT,!1,28,0),n.vertexAttribPointer(1,4,n.BYTE,!0,28,12),n.vertexAttribPointer(2,2,n.FLOAT,!1,28,16),n.vertexAttribPointer(3,2,n.UNSIGNED_BYTE,!1,28,24);for(let h=4;h<8;h++)n.vertexAttribDivisor(h,1);let p={vao:A,points:m,elements:k,count:g.length};return this.meshes.set(l,p),p}draw(l,n,i,v,{shadow:b=!1,picking:g=!1,moving:A=!1,selected:m=0,pixel:k}={}){let p=this.gl,h=b?this.shadow:this.main,c=g?i.trees:ia(l,n,v,this.compact,b?i:null,A);if(!b&&!g&&(i.trees=c,c.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!c?.packed.length)return!1;h.use(n,i.centre,i.span),b||(i.street.bind(h),h.sampler("shade",3,i.shadows.depth),p.uniform1i(h.at("picking"),Number(g)),p.uniform1i(h.at("selected"),m),g&&p.uniform2fv(h.at("pickPixel"),k),p.uniform1f(h.at("clockTime"),c.time)),p.activeTexture(p.TEXTURE10),p.bindTexture(p.TEXTURE_2D_ARRAY,this.sprays),p.uniform1i(h.at("sprays"),10),p.bindBuffer(p.ARRAY_BUFFER,this.instances),p.bufferData(p.ARRAY_BUFFER,c.packed,p.STREAM_DRAW);for(let{index:x,first:R,count:T}of c.ranges){let{vao:S,count:$}=this.mesh(x);p.bindVertexArray(S),p.bindBuffer(p.ARRAY_BUFFER,this.instances);for(let z=0;z<3;z++)p.vertexAttribPointer(4+z,4,p.FLOAT,!1,4*Xe,R*Xe*4+z*16);p.vertexAttribPointer(7,1,p.FLOAT,!1,4*Xe,R*Xe*4+48),p.drawElementsInstanced(p.TRIANGLES,$,p.UNSIGNED_SHORT,0,T)}return p.bindVertexArray(null),c.ranges[0].index<fn&&!!c.time}dispose(){let l=this.gl;for(let{vao:n,points:i,elements:v}of this.meshes.values())l.deleteVertexArray(n),l.deleteBuffer(i),l.deleteBuffer(v);this.meshes.clear(),this.stems.clear(),this.main&&l.deleteProgram(this.main.program),this.shadow&&l.deleteProgram(this.shadow.program),this.sprays&&l.deleteTexture(this.sprays),this.instances&&l.deleteBuffer(this.instances)}};function dn(r,l){let n=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0],v=r.length/7;for(let k=0;k<r.length;k+=7)for(let p=0;p<3;p++)n[p]=Math.min(n[p],r[k+p]),i[p]=Math.max(i[p],r[k+p]);let b=i.map((k,p)=>k-n[p]),g=Math.max(...b),A=new Float32Array(r.length+42);A.set(r);for(let k=0;k<r.length;k+=7)for(let p=0;p<3;p++)A[k+p]=(2*A[k+p]-n[p]-i[p])/g;let m=r.length;for(let[k,p]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])A.set([k,p,-b[2]/g-.002,0,0,0,-1],m),m+=7;return{vertices:A,count:v,angle:l}}function wi(r,l){let[n,,i,v,b]=Re.get(r),g=no(n,Math.floor(oo(l)*xe)),{data:A,indices:m}=ln(g,0),k=new Uint8Array(A.buffer),p=[],h=Be(l+4127),c=g.narrow?[.77,.74,.69]:[.362,.299,.238];for(let T of m){if(k[28*T+24]>=2)continue;let S=7*T,$=Math.max(-.025,A[S+2]),z=k[28*T+25]/192;p.push(A[S],A[S+1],$,c[0]*z,c[1]*z,c[2]*z,.02)}let x=g.pine||g.spruce,R=x?6:5;for(let{p:T,sprays:S}of g.shoots)for(let{forward:$,across:z,bend:O,gain:I}of S){let X=(G,Z,ot=0)=>{let Q=T.map((K,_)=>K+$[_]*G+z[_]*Z);return Q[2]=Math.max(.05,Q[2]+ot-O*G*G),Q},P=(G,Z)=>p.push(...G,i*Z,v*Z,b*Z,.015),L=I*(.63+.49*T[2]/g.h+.17*Math.hypot(T[0],T[1])/g.r);P(X(0,-.021),.52),P(X(0,.021),.52),P(X(1,0),.81);for(let G=0;G<2*R;G++){let Z=.08+G*.74/(2*R),Q=(G%2===0?1:-1)*(x?.56:.78)*(.67+.46*h())*Math.sin(.66+2.42*Z),K=x?.071:g.droop?.09:.123,_=Z+(x?.074:.116),N=(h()-.53)*.23,q=X(Z,0),et=X(_-K,Q*.52,N),tt=X(_+K,Q*.52,N+.062),nt=X(_+.126,Q,N+.025),st=L*(.68+.43*h());P(q,st*.8),P(et,st),P(tt,st*.96),P(et,st),P(tt,st*.96),P(nt,st*1.24)}}return dn(p,24)}function Mi(r,l,n){let i=l.objects[n];if(!i||l.redirects[n])return;let v=i[0];if(r.sites[v]?.row===n||i[6]==="survey"&&/^[wr]\d+$/.test(i[8])&&v==="house-"+i[8])return v}function ki(r,l,n){let i=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(r),v=setTimeout(l,i?24e4:3e4),b;return i&&(b=setTimeout(l,6e4)),{received(g){!i||g<=0||(clearTimeout(b),b=setTimeout(l,3e4),n?.(g))},close(){clearTimeout(b),clearTimeout(v)}}}var Ei=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function Ti(r){return Ei.has(r)}function Ri(r,l,n){for(let i=1;i*16<r.length;i++){let v=i*16;if(r[v+11]>2026||r[v+15]<=2026)continue;let b=r[v],g=r[v+1];if(b<-300||b>400||g<-270||g>350)continue;let A=l(i)[0];if(!(A!=="auto"&&!Ei.has(A)))for(let[m,k,p,h,c,x]of n){let R=b-m,T=g-k;if(Math.abs(R*p+T*h)<=c&&Math.abs(T*p-R*h)<=x){r[v+11]=r[v+15];break}}}}function ae(r){if(!r)throw new Error("Invalid December 2026 geometry")}function Fi(r){let l=new DataView(r).getUint32(0,!0),n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(r,4,l)));ae(n.format==="YDW1"&&n.year===2026);for(let[g,A]of[[n.walks,6],[n.clearings,6],[n.barriers,5],[n.pools,5]])ae(Array.isArray(g)&&g.length>0&&g.every(m=>m.length===A&&m.every(Number.isFinite)));ae(n.walks.length===4&&n.walks.every(([,,g,A,m,k])=>Math.abs(g*g+A*A-1)<1e-4&&m>0&&k>0)),ae(n.roads.length>0&&n.roads.every(g=>g.length===4&&g.every(Number.isFinite)));let i=4+Math.ceil(l/4)*4;function v(g){ae(Number.isSafeInteger(g)&&g>=0&&i+g<=r.byteLength);let A=new Uint8Array(r,i,g);return i+=g,A}let b=n.models.map(([g,A,m,k,p])=>{ae(A>0&&m>0&&m%3===0&&p>0&&[A,m,k,p].every(Number.isInteger));let h=v(A*16),c=v(m*4),x=v(k*20),R=v(p*24),T=new Uint32Array(r,c.byteOffset,m);return ae(T.every(S=>S<A)),{name:g,vertices:h,indices:c,lights:x,poses:R,count:p}});return ae(i===r.byteLength),{...n,models:b}}function Si(r,l,n){let{vertices:i,indices:v}=r.models.find(h=>h.name==="linden"),b=new Float32Array(i.buffer,i.byteOffset,i.length/4),g=new Uint32Array(v.buffer,v.byteOffset,v.length/4),A=new Float32Array(g.length*4),m=new Uint8Array(A.buffer),k=0;for(let h=2;h<b.length;h+=4)k=Math.max(k,b[h]);let p=0;for(let h=0;h<g.length;h+=3){let c=4*g[h],x=4*g[h+1],R=4*g[h+2];if(n){let T=b[x]-b[c],S=b[x+1]-b[c+1],$=b[x+2]-b[c+2],z=b[R]-b[c],O=b[R+1]-b[c+1],I=b[R+2]-b[c+2];if(Math.hypot(S*I-$*O,$*z-T*I,T*O-S*z)<.095)continue}for(let T of[c,x,R]){for(let S=0;S<3;S++)A[p+S]=b[T+S]*l/k;m.set([89,68,61,10],4*(p+3)),p+=4}}return A.subarray(0,p)}var So=[-320,-320,768,704],Io=[-2560,-1728,4608,4608];function Ai(r,l,n,i){let v=i?So:Io,b=i?2:1/3,g=document.createElement("canvas");g.width=v[2]*b,g.height=v[3]*b;let A=g.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,g.width,g.height),A.setTransform(b,0,0,b,-v[0]*b,-v[1]*b),A.globalCompositeOperation="lighter";for(let[k,p,h,c,x]of l){let R=A.createRadialGradient(k,p,0,k,p,h),T=(c&16777215).toString(16).padStart(6,"0");for(let[S,$]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])R.addColorStop(S,"#"+T+Math.round(x*$*255).toString(16).padStart(2,"0"));A.fillStyle=R,A.fillRect(k-h,p-h,2*h,2*h)}if(i){A.globalCompositeOperation="destination-out";let k={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:p,poses:h}of i){let c=k[p];if(!c)continue;let x=new Float32Array(h.buffer,h.byteOffset,h.byteLength/4);for(let R=0;R<x.length;R+=6){let T=x[R+5]*c;A.save(),A.translate(x[R],x[R+1]),A.rotate(p==="digits"?Math.atan2(x[R+4],x[R+3])+Math.PI/2:-.43),p==="digits"?A.scale(3.9,.83):c<1.3&&(A.scale(1.7,.89),A.translate(T*.56,0));let S=T*1.52,$=A.createRadialGradient(0,0,0,0,0,S);$.addColorStop(0,"rgba(0,0,0,.68)"),$.addColorStop(.43,"rgba(0,0,0,.40)"),$.addColorStop(1,"rgba(0,0,0,0)"),A.fillStyle=$,A.fillRect(-S,-S,S*2,S*2),A.restore()}}}let m=n(r,g);return g.width=g.height=1,m}var pn=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${So[0]}.,${So[1]}.))/vec2(${So[2]}.,${So[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${Io[0]}.,${Io[1]}.))/vec2(${Io[2]}.,${Io[3]}.);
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
`,aa=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,ca=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,la=`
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
`,fa=`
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
`,ha=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,so=16711680;function da(){let r=[];function l(n,i){let v=n*Math.PI/10,b=i*Math.PI/10,g=.926*Math.sin(b);return[g*Math.cos(v),g*Math.sin(v),1.014-.926*Math.cos(b),0]}for(let n=0;n<20;n++)for(let i=0;i<10;i++){let v=l(n,i),b=l(n+1,i),g=l(n+1,i+1),A=l(n,i+1);i&&r.push(...v,...b,...g),i<9&&r.push(...g,...A,...v)}return new Float32Array(r)}var un=class{buffers=[];arrays=[];batches=[];constructor(l,n,{Pipeline:i,header:v,lens:b,air:g,paint:A,winterModels:m=[]}){this.gl=l;let[k,p,h,c]=n.walks;this.laneAxis=c.slice(0,4),this.laneExtent=c.slice(4),this.globes=[];for(let{name:R,poses:T}of n.models){if(R!=="laceBird"&&R!=="rosette")continue;let S=new Float32Array(T.buffer,T.byteOffset,T.length/4);for(let $=0;$<S.length;$+=6)this.globes.push(S[$],S[$+1])}ae(this.globes.length===6),this.musicAxis=h.slice(0,4),this.musicExtent=h.slice(4),this.cinemaAxis=k.slice(0,4),this.merchantAxis=p.slice(0,4),this.walkExtents=[...k.slice(4),...p.slice(4)];let x=v+b+aa;try{this.map=Ai(l,n.pools,A,n.models);let R=new ArrayBuffer(n.roads.length*20),T=new Uint8Array(R),S=new Float32Array(R),$=n.roads.map(([z,O,I,X],P)=>{S.set([z,O,I+4.4,-8*X],P*5);let L=P%9===1;return T.set(L?[184,216,255,190]:[255,192,116,206],P*20+16),[z,O,18+X*13,L?12641023:16763796,.41*X]});this.roads=Ai(l,$,A),this.roadPoints=this.array(T,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=n.roads.length,l.bindVertexArray(null),this.solid=new i(l,x+ca,v+b+g+pn+la),this.stars=new i(l,x+fa,v+ha);for(let z of n.models){let{name:O,count:I,vertices:X,indices:P,lights:L,poses:G}=z,Z=this.buffer(G),ot=this.array(X,Z,!1);this.buffer(P,l.ELEMENT_ARRAY_BUFFER);let Q=L.length?this.array(L,Z,!0):null,K=O==="laceBird"||O==="rosette",_=K?da():null,N=new Float32Array(X.buffer,X.byteOffset,X.length/4),q=0;for(let et=0;et<N.length;et+=4)q=Math.max(q,Math.hypot(N[et],N[et+1],N[et+2]));this.batches.push({name:O,finish:O==="ice"?1:O==="hall"?2:O==="slope"?3:0,feature:so+1+m.indexOf(K?"laceBird":O),shell:_&&{mesh:this.array(_,Z,!1),count:_.length/4},count:I,radius:q,instances:Z,poses:new Float32Array(G.buffer,G.byteOffset,G.length/4),visible:new Float32Array(I*6),mesh:ot,points:Q,faces:P.length/4,bulbs:L.length/20}),l.bindVertexArray(null)}}catch(R){throw this.dispose(),R}}buffer(l,n=this.gl.ARRAY_BUFFER){let i=this.gl,v=i.createBuffer();return ae(v),this.buffers.push(v),i.bindBuffer(n,v),i.bufferData(n,l,i.STATIC_DRAW),v}array(l,n,i){let v=this.gl,b=v.createVertexArray();ae(b),this.arrays.push(b),v.bindVertexArray(b),this.buffer(l);let g=(A,m,k,p,h)=>{v.enableVertexAttribArray(A),v.vertexAttribPointer(A,m,k,!1,p,h)};return g(0,3,v.FLOAT,i?20:16,0),g(1,4,v.UNSIGNED_BYTE,i?20:16,i?16:12),i&&g(4,1,v.FLOAT,20,12),v.bindBuffer(v.ARRAY_BUFFER,n),g(2,3,v.FLOAT,24,0),g(3,3,v.FLOAT,24,12),v.vertexAttribDivisor(2,1),v.vertexAttribDivisor(3,1),b}cull(l,n,i){let v=this.gl,b=v.drawingBufferHeight/(2*l.vertical);for(let g of this.batches){let{poses:A,visible:m,radius:k}=g,p=0;for(let h=0;h<A.length;h+=6){let c=(k+1)*A[h+5],x=n(l,A[h],A[h+1],A[h+2],c);!Number.isFinite(x)||c*b/x<(i?2.2:.67)||(m.set(A.subarray(h,h+6),p),p+=6)}g.count=p/6,p&&(v.bindBuffer(v.ARRAY_BUFFER,g.instances),v.bufferSubData(v.ARRAY_BUFFER,0,m,0,p))}}draw(l,n,i,v){let{gl:b,solid:g,stars:A}=this;n||this.cull(l,i,v),g.use(l,[0,0,0],1),g.sampler("lamps",5,this.map),g.sampler("streets",6,this.roads),b.uniform1i(g.at("december"),1),b.uniform1i(g.at("picking"),Number(n));for(let m of this.batches)m.count&&(b.uniform1i(g.at("finish"),m.finish),b.uniform1i(g.at("feature"),m.feature),b.bindVertexArray(m.mesh),b.drawElementsInstanced(b.TRIANGLES,m.faces,b.UNSIGNED_INT,0,m.count),n&&m.shell&&(b.bindVertexArray(m.shell.mesh),b.drawArraysInstanced(b.TRIANGLES,0,m.shell.count,m.count)));if(!n){A.use(l,[0,0,0],1),b.uniform1f(A.at("height"),b.drawingBufferHeight),b.depthMask(!1),b.enable(b.BLEND),b.blendFunc(b.ONE,b.ONE);for(let m of this.batches)m.count&&m.points&&(b.bindVertexArray(m.points),b.drawArraysInstanced(b.POINTS,0,m.bulbs,m.count));l.eye[2]>52&&(b.bindVertexArray(this.roadPoints),b.drawArraysInstanced(b.POINTS,0,this.roadCount,1)),b.disable(b.BLEND),b.depthMask(!0)}b.bindVertexArray(null)}dispose(){let l=this.gl;for(let n of this.arrays)l.deleteVertexArray(n);for(let n of this.buffers)l.deleteBuffer(n);this.map&&l.deleteTexture(this.map),this.roads&&l.deleteTexture(this.roads),this.solid&&l.deleteProgram(this.solid.program),this.stars&&l.deleteProgram(this.stars.program)}};var ts="Собинова, 33";function zi(r){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(r)}function yn(){let r=es(Ie),l=new Uint32Array(r.buffer),n=[];for(let i=0;i<r.length;i+=5){let v=l[i+3],b=v>>>24;n.push(r[i],r[i+1],Math.max(-.036,r[i+2]),(v&255)/255,(v>>>8&255)/255,(v>>>16&255)/255,b===5||b===15?.62:.064)}return dn(n,119)}var Ie=15389,gn="house-w115478389",ua=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],ce=19.31,we=11.78,Se=[233,121,77,12],_o=[211,86,52,12],mn=[247,150,102,12],le=[138,56,35,12],pa=[242,228,203,13],io=[74,48,43,14],vn=[59,60,66,14],ma=[69,77,89,5],zo=[106,106,110,2],Ii=[147,151,157,13],bn=[153,75,46,14],Ge=[2.45,6,8.29,10.58,13.65,17.52],_i=3.35,Vt=7.84;function es(r){let l=[];function n(z,O,I,X){let P=z/ce,L=O/we,[G,Z,ot,Q]=ua,K=tt=>(1-L)*(G[tt]*(1-P)+Z[tt]*P)+L*(Q[tt]*(1-P)+ot[tt]*P),[_,N,q,et=8]=X;l.push(K(0),K(1),I,_|N<<8|q<<16|et<<24,r)}function i(z,O,I,X,P){for(let L of[z,O,I,I,X,z])n(...L,P)}function v(z,O,I,X){for(let P of[z,O,I])n(...P,X)}function b(z,O,I,X){let P=(_,N,q,et,tt)=>i(z(..._),z(...N),z(...q),z(...et),tt);function L(_,N,q,et,tt,nt){N>_&&et>q&&P([_,tt,q],[N,tt,q],[N,tt,et],[_,tt,et],nt)}function G(_,N,q,et,tt,nt,st=.002){L(_,N,q,et,tt,nt),P([_,tt,et],[N,tt,et],[N,st,et],[_,st,et],nt),P([_,st,q],[N,st,q],[N,tt,q],[_,tt,q],le);for(let J of[_,N])P([J,st,q],[J,tt,q],[J,tt,et],[J,st,et],nt)}let Z=O===ce&&I===Ge,ot=Ge.at(-1);function Q(_,N){let q=N?_i:-.87,et=N?Vt:_i,tt=0;for(let nt of _){let st=Z&&!N&&nt===ot,J=st?.765:.604,ut=nt-J,ct=nt+J,dt=st?-.04:N?4.39:.72,bt=st?2.76:N?6.47:2.38,pt=st?io:pa,Mt=lt=>bt+(st?0:.113*(1-lt*lt));L(tt,ut,q,et,0,Se),L(ut,ct,q,dt,0,_o),tt=ct;for(let lt of[ut,ct])P([lt,0,dt],[lt,.19,dt],[lt,.19,bt],[lt,0,bt],bn),L(lt===ut?lt-.061:lt,lt===ut?lt:lt+.061,dt,bt,-.008,pt);let xt=st?1:6;for(let lt=0;lt<xt;lt++){let Dt=2*lt/xt-1,Lt=2*(lt+1)/xt-1,Nt=nt+Dt*J,Ut=nt+Lt*J,Bt=Mt(Dt),fe=Mt(Lt);P([Nt,0,Bt],[Ut,0,fe],[Ut,0,et],[Nt,0,et],Se),P([Nt,-.008,Bt],[Ut,-.008,fe],[Ut+.061*Lt,-.008,fe+.086],[Nt+.061*Dt,-.008,Bt+.086],pt),P([Nt,0,Bt],[Ut,0,fe],[Ut,.19,fe],[Nt,.19,Bt],io),P([Nt,.19,dt],[Ut,.19,dt],[Ut,.19,fe],[Nt,.19,Bt],st?vn:ma),P([Nt,.157,Bt-.085],[Ut,.157,fe-.085],[Ut,.157,fe],[Nt,.157,Bt],io)}for(let lt of[ut,nt-.035,ct-.07])L(lt,lt+.07,dt,bt,.153,io);if(L(ut,ct,bt-.48,bt-.395,.149,io),L(ut,ct,dt,dt+.087,.147,io),st){for(let lt of[ut+.085,nt+.06])L(lt,lt+.62,.2,2.2,.14,[106,74,56,14]),L(lt+.049,lt+.57,.95,2.15,.13,[61,71,78,15]);for(let lt of[nt-.12,nt+.085])L(lt,lt+.036,.86,1.37,.105,[198,157,87,13]);G(ut-.1,ct+.1,-.16,.042,-.21,Ii,.2)}else if(G(ut-.105,ct+.105,dt-.084,dt,-.105,N?mn:le,.2),N){for(let lt of[ut-.093,ct+.016])G(lt,lt+.078,dt-.45,dt-.085,-.061,_o);G(ut,ct,dt-.25,dt-.19,-.039,mn)}}L(tt,O,q,et,0,Se)}Q(X,!1),Q(I,!0);let K=Z?ot-1.3:O;if(Z?(G(0,ot-.85,.04,.22,-.052,le),G(ot+.85,O,.04,.22,-.052,le)):G(0,O,.04,.22,-.052,le),!X.length)for(let _=0;_<6;_++){let N=.757+_*.409;L(0,O,N-.062,N+.21,-.014,le),G(0,O,N,N+.361,-.086,Se)}if(Z){for(let _=0;_<6;_++){let N=.757+_*.409,q=0;for(let et of Ge.slice(0,-1).concat([K+.724])){let tt=et-.724;L(q,tt,N-.059,N+.34,-.014,le);let nt=Math.max(1,Math.round((tt-q)/.8));for(let st=0;st<nt;st++){let J=q+(tt-q)*st/nt;G(J+.019,q+(tt-q)*(st+1)/nt-.018,N,N+.366,-.089,Se)}q=et+.724}}for(let _ of Ge.slice(0,-1))L(_-.724,_+.724,2.591,3.151,-.014,le),G(_-.723,_+.723,2.644,3.166,-.072,Se),G(_-.124,_+.124,2.566,2.824,-.102,mn);for(let _ of[4.29,11.89,15.63]){G(_-.135,_+.135,3.66,7.41,-.07,le);for(let N=0;N<9;N++){let q=3.69+N*.389,et=N%2?.255:.454;G(_-et,_+et,q,q+.341,-.128,Se)}}}for(let _ of[0,O])for(let N=0;N<9;N++){let q=3.69+N*.389,et=N%2?.55:.84;G(_===0?0:_-et,_===0?et:_,q,q+.344,-.081,_o)}for(let[_,N,q,et]of[[3.25,.1,-.073,le],[3.35,.16,-.12,mn],[3.51,.078,-.18,_o],[3.59,.064,-.103,Se],[6.98,.075,-.075,_o],[7.37,.25,-.155,le],[7.62,.216,-.275,bn]])G(0,O,_,_+N,q,et);G(-.38,O+.38,Vt-.1,Vt,-.38,bn,-.29),P([0,0,Vt-.096],[O,0,Vt-.096],[O+.29,-.29,Vt-.096],[-.29,-.29,Vt-.096],bn)}b((z,O,I)=>[z,O,I],ce,Ge,Ge),b((z,O,I)=>[ce-O,z,I],we,[1.84,5.92],[5.92]);let g=Array.from({length:5},(z,O)=>(O+.5)*ce/5);b((z,O,I)=>[ce-z,we-O,I],ce,g,g),b((z,O,I)=>[O,we-z,I],we,[2.22,5.94,9.62],[]);let A=5.17,m=9.96,k=[-.38,-.38,Vt],p=[ce+.38,-.38,Vt],h=[ce+.38,we+.38,Vt],c=[-.38,we+.38,Vt],x=[A,we/2,m],R=[ce-A,we/2,m];i(k,p,R,x,zo),v(p,h,R,zo),i(h,c,x,R,zo),v(c,k,x,zo);let T=Ge.at(-1);for(let z of[-1,1]){let O=T+1.11*z;i([T,-1.34,3.21],[O,-1.34,2.86],[O,0,2.86],[T,0,3.21],zo),i([T,-1.34,3.21],[O,-1.34,2.86],[O,-1.34,2.79],[T,-1.34,3.14],vn);for(let I of[O-.033,O+.033])i([I,-1.26,2.825],[I,0,2.825],[I,0,2.771],[I,-1.26,2.771],vn),i([I,-.99,2.799],[I,0,2.14],[I,0,2.06],[I,-.99,2.719],vn)}for(let z of[.108,ce-.108])for(let O=0;O<6;O++){let I=(X,P)=>[z+.067*Math.cos(X*Math.PI/3),-.199+.067*Math.sin(X*Math.PI/3),P];i(I(O,.157),I(O+1,.157),I(O+1,Vt),I(O,Vt),Ii)}let S=new Float32Array(l),$=new Uint32Array(S.buffer);for(let z=3;z<$.length;z+=5)$[z]=l[z];return S}var Pi=`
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
  return rgb;
}
`;var wn=[628,-492,316,440],_e=2,Di=r=>Math.max(0,Math.min(1,r));function os([r,l,n,i]){let v=document.createElement("canvas");v.width=n*_e,v.height=i*_e;let b=v.getContext("2d",{willReadFrequently:!0});return b.setTransform(_e,0,0,_e,-r*_e,-l*_e),b.lineJoin=b.lineCap="round",b}function Ci(r,l,n){let i=os(n);return i.drawImage(r,...l.origin,...l.grid.map(v=>(v-1)*l.cell)),i.getImageData(0,0,i.canvas.width,i.canvas.height).data}function Li(r,l,n,i,v,b,g){let[A,m,k,p]=b,h=os(b),c=os(b),{plan:x,forms:R,meta:T}=r,S=l.positions;function $(Q){h.beginPath();for(let[K,_]of Q)h.lineTo(K,_)}let z={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let Q of l.gardens)for(let[K,_]of x.gardens[Q].plots)$(_),h.fillStyle=z[K]?`rgb(${z[K]},0,0)`:"blue",h.fill();for(let Q of l.gardens)for(let[,K,_]of x.gardens[Q].ways)$(_),h.globalCompositeOperation="destination-over",h.strokeStyle="lime",h.lineWidth=K+2.6,h.stroke(),h.globalCompositeOperation="source-over",h.strokeStyle="blue",h.lineWidth=K+.5,h.stroke();let O=new Map;for(let Q=1;Q<=T.count;Q++){let K=Q*16;if(n<S[K+11]||n>=S[K+15])continue;let _=S[K],N=S[K+1],q=i(Q),et=q[0],tt=R.get(et);if(!tt||q[6]==="navigation"||et==="reed")continue;let nt=tt.radius*Math.max(S[K+4],S[K+5])+6;if(_+nt<A||_-nt>A+k||N+nt<m||N-nt>m+p)continue;if(["tree","garden","grove","avenue"].includes(q[6])||["garden-lime","orchard-apple","garden-spruce"].includes(et)){let pt=Math.max(.35,S[K+4]*.24);c.fillStyle="rgba(0,255,0,.62)",c.beginPath(),c.arc(_,N,3+pt,0,7),c.fill(),h.fillStyle="blue",h.beginPath(),h.arc(_,N,pt,0,7),h.fill();continue}if(!O.has(et)){let pt=1/0,Mt=1/0,xt=-1/0,lt=-1/0,Dt=tt.data;for(let Lt=0;Lt<Dt.length;Lt+=4)pt=Math.min(pt,Dt[Lt]),Mt=Math.min(Mt,Dt[Lt+1]),xt=Math.max(xt,Dt[Lt]),lt=Math.max(lt,Dt[Lt+1]);O.set(et,[pt,Mt,xt-pt,lt-Mt])}let[st,J,ut,ct]=O.get(et);if(ut*S[K+4]>80||ct*S[K+5]>80){h.save(),h.translate(_,N),h.rotate(S[K+3]),h.fillStyle=h.strokeStyle="blue",h.lineWidth=.6;let pt=tt.data;for(let Mt=0;Mt<pt.length;Mt+=12){h.beginPath();for(let xt=Mt;xt<Mt+12;xt+=4)h.lineTo(pt[xt]*S[K+4],pt[xt+1]*S[K+5]);h.closePath(),h.fill(),h.stroke()}h.restore();continue}let dt=(pt,Mt,xt)=>{pt.save(),pt.translate(_,N),pt.rotate(S[K+3]),pt.fillStyle=xt,pt.fillRect(st*S[K+4]-Mt,J*S[K+5]-Mt,ut*S[K+4]+2*Mt,ct*S[K+5]+2*Mt),pt.restore()};h.globalCompositeOperation="destination-over",dt(h,1.1,"lime"),h.globalCompositeOperation="source-over",dt(h,.28,"blue");let bt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[et];bt&&dt(c,5,`rgb(${bt},0,0)`)}let I=h.canvas.width,X=h.canvas.height,P=h.getImageData(0,0,I,X).data,L=c.getImageData(0,0,I,X).data,[G,Z]=l.covers.map(Q=>v.get(Q)),ot=Q=>G[Q]+(Z[Q]-G[Q])*l.blend;return(Q,K)=>{let _=Math.floor((Q-A)*_e),N=Math.floor((K-m)*_e);if(_<0||_>=I||N<0||N>=X)return;let q=4*(_+N*I);if(P[q+2])return;let et=g?.(Q,K);if(et==="sealed")return;let tt=l.surface.level(Q,K);if(tt<.28)return;let nt=Di(1-tt/3),st=L[q+1]/255,J=L[q]/255,ut=et==="yard"?z.yard:P[q],ct=P[q+1]/255,dt=ot(q+1)-ot(q);if(!ut&&(dt<4||ot(q)>145))return;let bt=.5+.24*Math.sin(.63*Q+.26*K+Math.sin(K))+.17*Math.sin(1.43*K-.76*Q)+.09*Math.cos(3*Q+K),Mt=J?"waste":ut===120?"lawn":ut===40||ut===80?"garden":ut||ct?"yard":nt>.1?"bank":"meadow",[xt,lt,Dt]=va[Mt],Lt=Dt*(.18+.82*bt)*(1-.55*st)*(1-.77*ct)*(1-.94*J)*(ut?1:Di(dt/14));return{type:Mt,density:Lt,wet:nt,wear:ct,shade:st,disturbed:J,low:xt,high:lt,patch:bt}}}var va={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function Ni(r,l,n){let i=Math.imul(r,73856093)^Math.imul(l,19349663)^Math.imul(n,83492791);return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function ba({grid:r,origin:l,cell:n},i,v,b){let g=(v-l[0])/n,A=(b-l[1])/n,m=Math.floor(g)+r[0]*Math.floor(A),k=g%1,p=A%1,h=c=>Math.max(0,i[m+c]);return h(0)*(1-Math.max(k,p))+h(r[0]+1)*Math.min(k,p)+h(k>p?1:r[0])*Math.abs(k-p)}var ya=`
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
}`,ga=`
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
}`;function xa(){let r=document.createElement("canvas");r.width=r.height=64;let l=r.getContext("2d");for(let n=0;n<11;n++){let i=4+n*5.5,v=Ni(n,1,7)*29;l.beginPath(),l.moveTo(20+n*2,64),l.quadraticCurveTo(i,30,i,v),l.quadraticCurveTo(i+3,30,26+n*2,64),l.fill()}return r}var $t=8,xn=class{tiles=new Map;constructor(l,n,i,v,b,g){this.gl=l,this.program=n,this.habitat=v,this.meta=b,this.surface=g,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=i(l,xa())}tile(l,n){let i=l+","+n;if(this.tiles.has(i))return this.tiles.get(i);let v=this.gl,b=[],g=0,A=this.mobile?8:18;for(let h=0;h<A;h++){for(let c=0;c<$t*$t;c++){let x=l*$t+c%$t,R=n*$t+Math.floor(c/$t),T=G=>Ni(x,R,h*7+G),S=x+T(1),$=R+T(2),z=this.habitat(S,$);if(!z||T(3)>=z.density)continue;let O=ba(this.meta,this.surface.values,S,$);if(O<.22)continue;let I=z.type==="meadow"||z.type==="bank"||z.type==="waste",X=T(4),P=z.type==="bank"&&X<.55?7:I&&X<.018?6:I&&X<.16?5:X>.86?4:Math.floor(T(5)*4),L=z.low+(z.high-z.low)*(.54*z.patch+.46*T(6));b.push(S,$,O-.012,L,T(0),P,z.wet,z.disturbed)}h===(this.mobile?1:3)&&(g=b.length/8)}let m=v.createVertexArray(),k=v.createBuffer();v.bindVertexArray(m),v.bindBuffer(v.ARRAY_BUFFER,k),v.bufferData(v.ARRAY_BUFFER,new Float32Array(b),v.STATIC_DRAW);for(let h=0;h<2;h++)v.enableVertexAttribArray(h),v.vertexAttribPointer(h,4,v.FLOAT,!1,32,h*16),v.vertexAttribDivisor(h,1);let p={vao:m,buffer:k,middle:g,count:b.length/8,tx:l,ty:n};return this.tiles.set(i,p),p}draw(l,n){let i=this.gl,v=this.program,[b,g]=this.ranges;v.use(l,n.centre,n.span),n.street.bind(v),v.sampler("shade",3,n.shadows.depth),v.sampler("blades",5,this.card),i.uniform1f(v.at("time"),performance.now()*.001),i.uniform2fv(v.at("ranges"),this.ranges);let[A,m]=l.eye,k=(h,c)=>Math.hypot((h+.5)*$t-A,(c+.5)*$t-m);for(let[h,c]of this.tiles)k(c.tx,c.ty)>g+18&&this.drop(h,c);let p=!1;for(let h=Math.floor((A-g)/$t);h<=Math.floor((A+g)/$t);h++)for(let c=Math.floor((m-g)/$t);c<=Math.floor((m+g)/$t);c++){let x=k(h,c);if(x>g+6)continue;let R=(h+.5)*$t-A,T=(c+.5)*$t-m,S=Math.abs(R*l.right[0]+T*l.right[1]),$=R*l.forward[0]+T*l.forward[1];if(Math.abs(l.forward[2])<.5&&S>l.horizontal*($+12)+7)continue;let z=this.tile(h,c);z.count&&(i.bindVertexArray(z.vao),x<b+6&&(i.uniform1i(v.at("card"),0),i.drawArraysInstanced(i.TRIANGLES,0,this.mobile?108:180,z.count),p=!0),x>b*.68-6&&z.middle&&(i.uniform1i(v.at("card"),1),i.drawArraysInstanced(i.TRIANGLES,0,6,z.middle)))}return i.bindVertexArray(null),p}drop(l,n){this.gl.deleteBuffer(n.buffer),this.gl.deleteVertexArray(n.vao),this.tiles.delete(l)}dispose(){for(let[l,n]of this.tiles)this.drop(l,n);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function Ui(r,l,n,i,v){return new r(l,n+i+v+ya,n+ga)}(()=>{var r;function l(t){r=t}function n(t){let e=document.getElementById(t);if(!e)throw new Error(`Missing element ${t}`);return e}var i=t=>n(t),v=t=>n(t),b=t=>n(t),g=t=>n(t),A=document.documentElement,m=(t,e,o)=>Math.max(e,Math.min(t,o)),k=t=>t.toLocaleString("ru-RU",{maximumFractionDigits:1}),p=(t,e)=>t.setAttribute("aria-pressed",String(e)),h=(t,e)=>{t.setAttribute("aria-label",e),t.title=e},c=JSON.parse(n("edition").textContent??""),x=c.calendar,R=x.length-1;function T(t,e,o){let s=document.createElement(t);return e!==void 0&&(s.textContent=e),o&&(s.className=o),s}function S(t){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("aria-hidden","true");let o=document.createElementNS(e.namespaceURI,"use");return o.setAttribute("href",`#i-${t}`),e.append(o),e}function $(t,e,o){let s=T("a",e);s.href=o,s.target="_blank",s.rel="noopener noreferrer",t.append(s)}function z(t,e){t.replaceChildren();for(let o of new Set(e)){let[s,a]=c.sources[o];$(t,s,a)}}function O(t){let e=0;for(let o=1;o<x.length;o++)Math.abs(x[o]-t)<Math.abs(x[e]-t)&&(e=o);return e}function I(t,e){t.max=String(R),t.value=String(e),t.setAttribute("aria-valuetext",`${String(x[e])} год`),t.style.setProperty("--fill",`${100*e/R}%`)}function X(t,e){return`data:${e};base64,${n(`asset-${t}`).textContent}`}function P(t){if(!Object.hasOwn(c.assets,t))throw new Error("Unknown asset");return c.offline?X(t,t.endsWith(".webp")?"image/webp":t.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${c.path+t}?v=${c.assets[t].slice(0,16)}`}var L=t=>P(`model-${t}.webp`);function G(t){let e=atob(t),o=new Uint8Array(e.length);for(let s=0;s<e.length;s++)o[s]=e.charCodeAt(s);return o.buffer}var Z=1024*1024;function ot(t){if(!t)throw new Error("Damaged or missing asset")}async function Q(t,e,o,s){let a=t.getReader(),u=[],d=0;try{for(;;){o.throwIfAborted();let{value:M,done:y}=await a.read();if(y)break;d+=M.byteLength,ot(d<=e),s?.(M.byteLength),u.push(M)}}finally{await a.cancel()}let f=new Uint8Array(d),w=0;for(let M of u)f.set(M,w),w+=M.byteLength;return f.buffer}async function K(t,e,o){e.throwIfAborted(),ot(Object.hasOwn(c.assets,t));let s=8*Z,a;if(c.offline){let f=n(`asset-${t}`).textContent;ot(f&&f.length<=s*4/3),a=G(f)}else{let f=await fetch(P(t),{signal:e});ot(f.ok&&f.body),a=await Q(f.body,s,e,o)}let u=await crypto.subtle.digest("SHA-256",a);if(ot(Array.from(new Uint8Array(u),f=>f.toString(16).padStart(2,"0")).join("")===c.assets[t]),e.throwIfAborted(),t.endsWith(".webp"))return a;let d=new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"));return Q(d,20*Z,e)}async function _(t,e,o,s){o?.throwIfAborted();let a=new AbortController,u=()=>a.abort();o?.addEventListener("abort",u,{once:!0});let d=ki(e&&!c.offline?t:"",u,s);try{if(e)return await K(t,a.signal,d.received);let f;if(c.offline)f=new Blob([G(n(`asset-${t}`).textContent??"")]).stream();else{let w=await fetch(P(t),{signal:a.signal});if(!w.ok||!w.body)throw new Error("Unavailable resource");f=w.body}return await new Response(f.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}finally{d.close(),o?.removeEventListener("abort",u)}}function N(t,e){return _(t,!0,e)}function q(t,e,o){let s=t==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(t),a=!!(c.city&&s&&crypto.subtle);return _(t,a,e,o)}async function et(t){let e=await q(t);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))}var tt,nt;function st(){return nt||(nt=et("profiles.bin").then(t=>{if(t.objects.length!==c.count+1)throw new Error("Inconsistent index");for(let[e,o]of Object.entries(c.sites))if(t.objects[o.row]?.[0]!==e)throw new Error("Inconsistent object");for(let[e,o]of Object.entries(t.redirects))if(!t.objects[Number(e)]||!t.objects[o]||t.redirects[o])throw new Error("Inconsistent replacement");return tt=t,t}).catch(t=>{throw nt=void 0,t})),nt}function J(t){let e=tt.objects[t];if(!e)throw new Error("Unknown object");return e}function ut(t){let e=J(t)[7];return e?tt.groups[e]:[t]}function ct(t,e){let o=J(t),s=tt.gaps[t];return o[1]<=e&&e<o[2]&&!(s&&s[0]<=e&&e<s[1])}function dt(t,e){if(!t)return;let o=x[e];return ut(tt.redirects[t]??t).find(s=>ct(s,o))}function bt(t,e){if(!c.city||c.count+t.length!==c.city.count)throw new Error("Unregistered city extension");if(tt.objects.length!==c.city.count+1){if(tt.objects.length!==c.count+1||Object.keys(e).some(o=>Object.hasOwn(tt.houses,o)))throw new Error("Conflicting city extension");tt={...tt,objects:tt.objects.concat(t),houses:{...tt.houses,...e}}}}function pt(t){let e=new DataView(t);if(e.byteLength<32||e.getUint32(0,!0)!==827474265)throw new Error("Model header");let o=e.getUint32(4,!0),s=[8,12,16].map(w=>e.getFloat32(w,!0)),a=[20,24,28].map(w=>e.getFloat32(w,!0));if(![...s,...a].every(Number.isFinite)||Math.min(...a)<=0)throw new Error("Model dimensions");let u=(t.byteLength-32-8*o)/6;if(u<=0||u>12e5||u%3!==0||o<1||o>256)throw new Error("Model size");let d=[],f=32;for(let w=0;w<o;w++){let M=e.getUint32(f,!0);if(M===0||M%3!==0||f+8+M*6>t.byteLength)throw new Error("Material size");let y=e.getUint32(f+4,!0);d.push({rgbm:y,points:new Uint16Array(t,f+8,M*3)}),f+=8+M*6}if(f!==t.byteLength)throw new Error("Model length");return{count:u,origin:s,size:a,parts:d}}function Mt(t,e){let{count:o,size:s,parts:a}=pt(t),u=Math.max(...s),d=new Float32Array(7*(o+6)),f=0;for(let{rgbm:w,points:M}of a)for(let y=0;y<M.length;y+=3){for(let E=0;E<3;E++)d[f++]=(M[y+E]/32767.5-1)*s[E]/u;for(let E=0;E<4;E++)d[f++]=(w>>>E*8&255)/255}for(let[w,M]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])d.set([w,M,-s[2]/u-.002,0,0,0,-1],f),f+=7;return{vertices:d,count:o,angle:e}}async function xt(t){if(Object.hasOwn(tt.houses,t)){let o=tt.houses[t][9],s=await et(typeof o=="number"?`houses-${o}.bin`:o);if(!Object.hasOwn(s,t))throw new Error("Model missing from pack");return Mt(G(s[t]),-25)}let e=await q(`mesh-${t}.bin`);return Mt(e,c.models[t].view)}function lt(t){return[Math.sin(t.yaw),Math.cos(t.yaw),Math.sin(t.pitch),Math.cos(t.pitch)]}function Dt(t,e,o,s){let[a,u,d,f]=lt(s),w=t.vertices,M=1/0,y=-1/0,E=-1/0,C=1/0;for(let D=0;D<t.count*7;D+=7){let B=w[D],U=w[D+1],H=w[D+2],V=u*B-a*U,Y=(a*B+u*U)*d+H*f;M=Math.min(M,V),y=Math.max(y,V),E=Math.max(E,Y),C=Math.min(C,Y)}let F=Math.min(.81*e/Math.max(.3,y-M),.78*o/Math.max(.38,E-C))*s.zoom;return[2*F/e,2*F/o,-(M+y)*F/e,-(C+E)*F/o]}var Lt=`#version 300 es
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
}`,Nt=`#version 300 es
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
}`;function Ut(t,e){function o(y){let E=e.createProgram();if(!E)throw new Error("Program");for(let[C,F]of[[e.VERTEX_SHADER,Lt],[e.FRAGMENT_SHADER,y]]){let D=e.createShader(C);if(!D)throw new Error("Shader");if(e.shaderSource(D,F),e.compileShader(D),!e.getShaderParameter(D,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(D)??"Shader");e.attachShader(E,D),e.deleteShader(D)}if(e.linkProgram(E),!e.getProgramParameter(E,e.LINK_STATUS))throw new Error("Could not link shaders");return{prog:E,basis:e.getUniformLocation(E,"basis"),scale:e.getUniformLocation(E,"scale"),pass:e.getUniformLocation(E,"shadowPass")}}let s=o(`#version 300 es
precision highp float;
void main(){}`),a=o(Nt),u=e.createFramebuffer(),d=e.createTexture(),f=e.createBuffer();if(!u||!d||!f)throw new Error("Graphics allocation");let w=Math.min(1536,e.getParameter(e.MAX_TEXTURE_SIZE));e.bindTexture(e.TEXTURE_2D,d),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,w,w,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null);for(let y of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(e.TEXTURE_2D,y,e.LINEAR);for(let y of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,y,e.CLAMP_TO_EDGE);if(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,u),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,d,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.bindBuffer(e.ARRAY_BUFFER,f);for(let[y,E,C]of[[0,3,0],[1,4,12]])e.enableVertexAttribArray(y),e.vertexAttribPointer(y,E,e.FLOAT,!1,28,C);let M;return{kind:"webgl2",upload(y){M=y,e.bufferData(e.ARRAY_BUFFER,y.vertices,e.STATIC_DRAW)},render(y){let{width:E,height:C}=t,F=lt(y);e.bindTexture(e.TEXTURE_2D,null),e.useProgram(s.prog),e.uniform1i(s.pass,1),e.uniform4fv(s.basis,F),e.bindFramebuffer(e.FRAMEBUFFER,u),e.viewport(0,0,w,w),e.clear(e.DEPTH_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,M.count),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,d),e.useProgram(a.prog),e.uniform1i(a.pass,0),e.uniform4fv(a.basis,F),e.uniform4fv(a.scale,Dt(M,E,C,y)),e.viewport(0,0,E,C),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let D=y.pitch>0?M.count+6:M.count;e.drawArrays(e.TRIANGLES,0,D)}}}function Bt(t){let e=t.getContext("2d");if(!e)throw new Error("Missing renderer");let o,s;return{kind:"canvas2d",upload(a){o=a,s=new Float32Array(3*a.count)},render(a){let[u,d,f,w]=lt(a),{width:M,height:y}=t,E=e.createImageData(M,y),C=new Float32Array(M*y).fill(1/0),[F,D,B,U]=Dt(o,M,y,a),H=o.vertices,V=s;for(let Y=0,W=0;Y<o.count*7;Y+=7,W+=3){let it=u*H[Y]+d*H[Y+1];V[W]=(1+B+F*(d*H[Y]-u*H[Y+1]))*.5*M,V[W+1]=(1-U-D*(f*it+w*H[Y+2]))*.5*y,V[W+2]=w*it-f*H[Y+2]}for(let Y=0,W=3;Y<V.length;Y+=9,W+=21){let it=V[Y],ft=V[Y+1],kt=V[Y+2],wt=V[Y+3]-it,Ct=V[Y+4]-ft,Tt=V[Y+5]-kt,j=V[Y+6]-it,rt=V[Y+7]-ft,ht=V[Y+8]-kt,gt=wt*rt-Ct*j;if(Math.abs(gt)<.01)continue;let St=Math.max(0,Math.floor(Math.min(it,V[Y+3],V[Y+6]))),vt=Math.min(M-1,Math.ceil(Math.max(it,V[Y+3],V[Y+6]))),It=Math.max(0,Math.floor(Math.min(ft,V[Y+4],V[Y+7]))),_t=Math.min(y-1,Math.ceil(Math.max(ft,V[Y+4],V[Y+7]))),Ot=(Tt*rt-Ct*ht)/gt*F*M/2,ye=(wt*ht-Tt*j)/gt*D*y/2,Qe=255*(.66+.48*Math.max(0,(.59*Ot+.61*ye+.53)/Math.sqrt(Ot*Ot+ye*ye+1))),en=H[W]*Qe,Ue=H[W+1]*Qe,Oe=H[W+2]*Qe;for(let Ee=It;Ee<=_t;Ee++)for(let je=St;je<=vt;je++){let oi=je+.5-it,ni=Ee+.5-ft,on=(oi*rt-ni*j)/gt;if(on<0||on>1)continue;let Gn=(wt*ni-Ct*oi)/gt;if(Gn<0||Gn+on>1)continue;let Ze=M*Ee+je,si=kt+Tt*on+ht*Gn;C[Ze]<=si||(C[Ze]=si,E.data[4*Ze]=en,E.data[4*Ze+1]=Ue,E.data[4*Ze+2]=Oe,E.data[4*Ze+3]=255)}}e.putImageData(E,0,0)}}}var fe=class{surface=n("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=n("viewer");spin=n("spin");preview=b("still");chooser=n("viewer-choice");constructor(){i("closer").onclick=()=>this.scale(1.17),i("farther").onclick=()=>this.scale(1/1.17),i("initial").onclick=()=>this.reset(),i("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},i("district").onclick=()=>this.show(!0),i("places").onclick=()=>this.show(!0),n("place-note").textContent=c.places.caption,i("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(n("model-area")),this.bind()}bind(){let t=this.surface;t.onpointerdown=e=>{e.button===0&&(t.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}))},t.onpointermove=e=>{let o=this.pointers.get(e.pointerId);if(!o)return;let s={x:e.clientX,y:e.clientY};if(this.pointers.size===1)this.view.yaw+=(s.x-o.x)*.011,this.view.pitch=m(this.view.pitch+(s.y-o.y)*.009,-.18,1.53),this.requestDraw();else{let a=[...this.pointers.values()].find(u=>u!==o);a&&this.scale(Math.hypot(s.x-a.x,s.y-a.y)/Math.max(1,Math.hypot(o.x-a.x,o.y-a.y)))}this.pointers.set(e.pointerId,s)},t.onpointercancel=t.onpointerup=t.onlostpointercapture=e=>{this.pointers.delete(e.pointerId)},t.onwheel=e=>{e.preventDefault(),this.scale(Math.exp(-m(e.deltaY,-150,150)*.002))},t.onkeydown=e=>{if(e.key==="ArrowLeft")this.view.yaw-=.22;else if(e.key==="ArrowRight")this.view.yaw+=.22;else if(e.key==="ArrowDown")this.view.pitch=m(this.view.pitch+.14,-.18,1.53);else if(e.key==="ArrowUp")this.view.pitch=m(this.view.pitch-.14,-.18,1.53);else if(e.key==="+"||e.key==="=")this.scale(1.17);else if(e.key==="-")this.scale(1/1.17);else if(e.key==="Home")this.reset();else return;e.preventDefault(),this.requestDraw()},t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let t=this.surface.cloneNode(!1);this.surface.replaceWith(t),this.surface=t,this.bind(),this.engine=Bt(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let t=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(t)try{this.engine=Ut(this.surface,t)}catch{this.fallback()}else this.engine=Bt(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(t){this.view.zoom=m(this.view.zoom*t,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let t=this.surface,e=this.engine.kind==="webgl2"?28e5:134e4,o=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(e/(t.clientWidth*t.clientHeight))),s=Math.round(t.clientWidth*o),a=Math.round(t.clientHeight*o);t.width!==s&&(t.width=s),t.height!==a&&(t.height=a),this.engine.render(this.view),t.dataset.angle=this.view.yaw.toFixed(5),t.dataset.zoom=this.view.zoom.toFixed(3)}))}show(t){this.contextView=t;let e=t||!this.mesh;this.surface.hidden=e,n("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",e),this.preview.hidden=!e;let o=t&&c.places.entries.includes(this.key);this.container.classList.toggle("places",o),n("place-note").hidden=!o,o?(this.preview.src=P("landmarks.webp"),this.preview.alt=c.places.alt,this.spin.textContent=""):t?(this.preview.src=P(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(c.districts[this.key])} год`):(e&&(this.preview.alt="Модель на нейтральном фоне",c.models[this.key]?this.preview.src=L(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),p(i("district"),t&&!o),p(i("places"),o),p(i("rotate"),!t)}failed=!1;async set(t,e,o){this.study=e,this.row=o;let s=++this.revision;this.key=t,this.mesh=void 0;let a=Object.hasOwn(c.districts,t),u=c.places.entries.includes(t);this.failed=!1,i("district").hidden=!a,i("places").hidden=!u,this.chooser.hidden=!a&&!u,this.preview.onerror=()=>{s===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(a&&this.contextView&&!this.container.classList.contains("places"));try{let d=e?e(t,o):await xt(t);if(this.revision!==s)return;this.init().upload(d),this.mesh=d,this.surface.dataset.key=t,this.reset(),this.show(this.contextView)}catch{this.revision===s&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(t){this.container.classList.toggle("wide",t);for(let e of g("story").querySelectorAll(".top, .story-track, .locator, #story-text"))e.inert=t;h(i("screen"),t?"Свернуть модель":"Развернуть модель"),i("screen").replaceChildren(S(t?"close":"expand")),t&&i("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},he=0,de=-1,be=0,Po=0,Ve="",He=new fe,Jt=g("story"),ze=v("history"),ro=0;function ns(t){let e=x.findIndex(s=>s>=t[1]&&s<t[2]),o=e;if(e>=0)for(;o<R&&x[o+1]<t[2];)o++;return[e,o]}function Mn(t,e){let[o,s]=ns(t);return o<0?e:m(e,o,s)}function kn(){let t=fs();if(Ve)t.set("object",Ve);else if(he){let e=J(he)[0];t.set("object",c.sites[e]?e:String(he)),t.set("year",String(x[de]))}return t}function ss(t){let e=n("related"),o=n("related-links");e.hidden=t.length===0,o.replaceChildren();for(let s of t){let a=T("button",c.models[s].name);a.dataset.target=s,a.append(S("right")),a.onclick=()=>{is(s)},o.append(a)}}function is(t,e=yt[At]){return Object.hasOwn(c.essays,t)?as(t):ao(c.sites[t].row,e,!0)}function rs(){g("directory").open&&g("directory").close(),n("share-state").replaceChildren(),i("share").hidden=c.offline,h(i("share"),"Скопировать ссылку"),We("story"),n("notes").scrollTop=0,n("story-body").scrollTop=0}async function as(t){let e=c.essays[t],o=co();r?.stop();try{if(await st(),De!==o)return;++be,clearTimeout(ro),he=0,Po=0,de=-1,Ve=t,Jt.classList.add("essay"),n("order-action").hidden=!0,i("city-focus").hidden=!0,n("story-type").textContent=e.category,n("story-title").textContent=c.models[t].name,n("duration").textContent="Иллюстрация вне карты",n("fact").textContent=e.lead,n("dimensions").textContent="",n("approximation").textContent=e.note,n("phases").hidden=!0,n("phases").replaceChildren();let s=n("essay-text");s.replaceChildren(),s.hidden=!1;for(let[a,u]of e.sections)s.append(T("h3",a),T("p",u));ss(e.related),n("accuracy").open=!0,z(n("references"),[...e.sections.flatMap(([,,a])=>a),...c.places.entries.includes(t)?c.places.references:[]]),rs(),Ce(kn()),He.set(t)}catch{if(De!==o)return;g("directory").open?n("count").textContent=Ye:ls(Ye)}}function Do(t,e){if(x[e]===2026&&t===Ie&&J(t)[0]===gn)return yn;if(x[e]<2026&&Re.has(J(t)[0]))return wi}function cs(t,e){Ve="",i("city-focus").hidden=!c.city,Jt.classList.remove("essay"),n("essay-text").hidden=!0,n("essay-text").replaceChildren();let o=J(t),s=o[0],a=c.models[s],[u,d,f]=Gi(o),w=Do(t,e)===yn,M=c.sites[s]?"Архитектура и памятники":o[6]==="survey"?"По контуру карты":c.landscape[o[6]]?.[2]??En[o[6]][0];n("story-type").textContent=`${M} · № ${t}`,n("story-title").textContent=w?ts:fo(o),ss(c.related[s]??[]),n("fact").textContent=u,n("approximation").textContent=d,n("duration").textContent=`В модели ${ps(o)}`,n("dimensions").textContent=a?`Габариты модели ${a.size.map(k).join(" × ")} м.`:"";let y=n("references");if(z(y,f),o[8]){let H={n:"node",r:"relation",w:"way"}[o[8][0]];H&&$(y,`Место на OpenStreetMap · ${o[8]}`,`https://www.openstreetmap.org/${H}/${o[8].slice(1)}`)}w&&(n("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",n("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. Для 2026 года фасад уточнён по наружным снимкам. Высоты, цвет кирпича и вид со двора приблизительны.",$(y,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),$(y,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/"));let E=n("phases");E.replaceChildren();let C=ut(t);if(E.hidden=C.length<2,!E.hidden)for(let H of C){let V=J(H),Y=T("button",String(V[1]));h(Y,`${fo(V)} · ${V[1]}`),p(Y,t===H),Y.onclick=()=>{ao(H,O(V[1]),!0)},E.append(Y)}let F=i("first"),D=i("last"),[B,U]=ns(o);F.hidden=B<0,D.hidden=U<0||U===B,F.hidden||(F.textContent=`Первый · ${x[B]}`),D.hidden||(D.textContent=`Последний · ${x[U]}`),F.onclick=()=>{Pe(B)},D.onclick=()=>{Pe(U)},Po=t,He.set(s,Do(t,e),t)}function An(t){I(ze,t),i("prior").disabled=t<=0,i("following").disabled=t>=R}async function Pe(t,e=he){if(!e||!Jt.open)return;clearTimeout(ro);let o=++be,s=m(t,0,R),a=x[s];An(s),n("order-action").hidden=!0;let u=dt(e,s),d=u??e;i("city-focus").disabled=!0,n("visibility").textContent=`Карта ${a} года…`;try{let f=await r.inspect(d,s);if(o!==be||!Jt.open)return;if(!f)throw new Error("Cannot display this date");i("city-focus").disabled=!1;let w=Mn(J(d),s);if(n("city-focus-label").textContent=w===s?"Показать на 3D-карте":`Показать на 3D-карте · ${x[w]} год`,(Po!==d||He.study!==Do(d,s))&&cs(d,s),n("order-action").hidden=!u||!Mi(c,tt,d),he=d,de=s,h(i("share"),"Скопировать ссылку"),n("share-state").textContent="",Ce(kn()),u)n("visibility").textContent=`${a} год · объект на 3D-карте`;else{let M=ut(d),y=a<J(M[0])[1],E=a>=J(M[M.length-1])[2];n("visibility").textContent=y?`В ${a} году объекта ещё нет.`:E?`В ${a} году этого объекта уже нет.`:`В ${a} году на этом месте перерыв между постройками.`}}catch{if(o!==be)return;n("visibility").textContent=Ye,de>=0&&An(de),i("city-focus").disabled=de<0}}async function ao(t,e,o=!1){let s=co();r?.stop();try{if(await st(),De!==s)return;t=tt.redirects[t]??t;let a=J(t),u=e;if(u<0&&(u=yt[At]),o&&(u=Mn(a,u)),De!==s)return;(!Jt.open||Ve)&&(he=t,de=u,cs(t,u)),rs(),await Pe(u,t)}catch{if(De!==s)return;g("directory").open?n("count").textContent=Ye:ls(Ye)}}function ji(t){i("city-focus").onclick=()=>{if(!he||de<0)return;let e=he,o=Mn(J(e),de);Jt.addEventListener("close",()=>t(e,o),{once:!0}),Jt.close()},Jt.addEventListener("cancel",e=>{He.expanded()&&(e.preventDefault(),He.expand(!1))}),Jt.addEventListener("close",()=>{Jt.open||(r?.stop(),be++,co(),clearTimeout(ro),He.close(),Ve="",Jt.classList.remove("essay"),he=0,Po=0,de=-1,Ce())}),ze.oninput=()=>{let e=ze.valueAsNumber;be++,r?.stop(),i("city-focus").disabled=!0,An(e),n("visibility").textContent=`Год ${x[e]}`,clearTimeout(ro),ro=window.setTimeout(()=>{Pe(e)},90)},ze.onchange=()=>{Pe(ze.valueAsNumber)},i("prior").onclick=()=>{Pe(ze.valueAsNumber-1)},i("following").onclick=()=>{Pe(ze.valueAsNumber+1)},i("share").onclick=async()=>{let e=be,o=kn(),s=location.origin+location.pathname+"#"+o.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(s),e!==be)return;n("share-state").textContent="Ссылка на этот объект скопирована.",h(i("share"),"Ссылка скопирована")}catch{if(e!==be)return;let a=n("share-state"),u=T("input");u.value=s,u.readOnly=!0,u.setAttribute("aria-label","Ссылка на объект"),a.replaceChildren(u),u.focus(),u.select()}}}var yt={a:0,b:R},At="b",De=0;function co(){return++De}function lo(t,e,o){x.includes(t)&&x.includes(e)&&(yt.a=O(t),yt.b=O(e)),At=o}var Ye="Не удалось загрузить данные. Попробуйте ещё раз.";function We(t){r?.stop(),De++;let e=g(t);e.open||e.showModal()}function ls(t){te(t)}function fs(){let t=x[yt.a],e=x[yt.b],o=new URLSearchParams;return o.set("compare",`${t},${e}`),At==="a"&&o.set("active","a"),r?.save(o),o}function Ce(t=fs()){let e=`#${t.toString().replaceAll("%2C",",")}`;!c.offline&&location.hash!==e&&history.replaceState(null,"",e)}function hs(t){let e=c.timeline[0];for(let o of c.timeline){if(o[0]>t)break;e=o}return e}function ds(t){return r.choose(m(t,0,R))}function us(){n("dates-side").textContent=`3D-карта · ${x[yt[At]]}`;let t=v("jump");t.value=String(x[yt[At]]),n("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let e=n("event-list");e.replaceChildren();let o;for(let[s,a]of c.timeline){let u=T("button");u.append(T("b",String(s)),T("span",a)),u.onclick=()=>{g("events").close(),ds(O(s))},s<=x[yt[At]]&&(o=u),e.append(u)}o?.setAttribute("aria-current","true"),We("events"),n("events").querySelector(".dialog-body")?.scrollTo(0,0)}function qi(){v("jump").oninput=()=>{let t=v("jump").valueAsNumber;n("nearest").textContent=Number.isFinite(t)&&t>=1010&&t<=2026?`Откроется карта ${x[O(t)]} года.`:"Выберите год с 1010 по 2026."},n("go").onsubmit=t=>{t.preventDefault();let e=O(v("jump").valueAsNumber);g("events").close(),ds(e)}}var En={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},fo=t=>tt.houses[t[0]]?.[0]??(t[6]==="lyceum"?"Демидовский лицей":c.models[t[0]]?.name??"Объект"),ps=t=>t[2]>2026?`с ${t[1]} года`:`${t[1]}–${t[2]-1}`,Tn=t=>t.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),Bi=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),ms={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},$i={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function Xi(){let t=new Map;return tt.objects.forEach((e,o)=>{!e||!Object.hasOwn(c.landscape,e[6])||(t.has(e[6])||t.set(e[6],[]),t.get(e[6]).push(o))}),t}function Gi(t){let e=t[0],o=tt.houses[e],s=c.landscape[t[6]];if(s)return[s[2],s[3],s[4]];if(c.stories[e])return c.stories[e];if(o){let[,f,w,M,y,E,C,F,D]=o,B={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(y?F==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+w+(C?" по данным карты":" по оценке")+". Высота стен "+k(f)+" м"+(E?" по данным карты":" по расчёту")+". Крыша "+(B[M]??M)+(D?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",F]]}let[,a,u]=En[t[6]],d=t[6]==="tree"||t[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[a,d,u]}var Co="sites",Lo=36,Rn=0,vs=new Map;function Vi(t,e){let o=vs.get(t);if(o)return o;let s=Tn([fo(e),e[0],e[8],En[e[6]]?.[0],c.landscape[e[6]]?.[2],ms[e[0]],$i[e[7]]].join(" "));return vs.set(t,s),s}function bs(t,e,o,s){let a=T("button",void 0,"item");if(c.models[t]){let d=T("img");d.alt="",d.width=132,d.height=88,d.loading="lazy",d.src=L(t),a.append(d)}else a.append(T("span",`№ ${s}`,"overline"));let u=T("span",e,"name");return u.append(T("small",o)),a.append(u,S("right")),a}function Hi(t,e){if(typeof t=="string"){let u=bs(t,c.models[t].name,c.essays[t].category);return u.dataset.essay=t,u.onclick=()=>{is(t)},u}let o=J(t),s=Do(t,e)===yn?ts:fo(o),a=bs(o[0],s,`${ps(o)} · № ${t}`,t);return a.dataset.row=String(t),a.onclick=()=>{ao(t,e,!0)},a}async function No(t=!0){let e=++Rn,o=yt[At],s=Co,a=n("rows"),u=n("count");i("more").hidden=!0,t&&(Lo=36,n("matches").scrollTop=0,a.replaceChildren());for(let d of document.querySelectorAll("[data-filter]"))p(d,d.dataset.filter===Co);u.textContent="Открываем каталог…";try{await st();let d=tt;if(e!==Rn||!g("directory").open)return;let f=Tn(v("search").value),w=f&&/^\d+$/.test(f)?Number(f):0,M=f.split(" ").filter(Boolean).map(W=>Bi.get(W)??W),y=W=>M.every(it=>W.includes(it)),E=[],C=x[o]===2026&&zi(f)&&d.objects[Ie]?.[0]===gn,F=W=>{if(d.redirects[W]){if(!w)return;W=d.redirects[W]}let it=d.objects[W];if(it&&!(s==="frame"&&!ct(W,x[o]))&&!(w&&W!==(d.redirects[w]??w))){if(!w&&M.length){let ft=Vi(W,it);if(!y(ft)&&!(C&&W===Ie))return}E.push(W)}},D=M.length>0&&!w,B=(W,it)=>J(W)[1]-J(it)[1];if(s==="sites"&&!w){for(let{row:W}of Object.values(c.sites))F(W);if(C&&F(Ie),M.length){let W=new Set;for(let[it,ft]of Xi())for(let kt of ft){let wt=it+"/"+J(kt)[0];W.has(wt)||(W.add(wt),F(kt))}}D&&E.sort(B)}else if(w)F(w);else{for(let it=1;it<d.objects.length;it++)F(it);let W=it=>{let ft=J(it);return c.sites[ft[0]]?0:ft[6]==="survey"?1:ft[6]==="grove"?3:2};E.sort((it,ft)=>{let kt=W(it);return kt-W(ft)||(D&&kt===0?B(it,ft):0)})}let U=s==="frame"||w?[]:Object.keys(c.essays).filter(W=>y(Tn([c.models[W].name,c.essays[W].category,ms[W]].join(" ")))),H=D&&s==="sites"?[...E,...U]:[...U,...E],V=H.length;u.textContent=V?`Найдено ${k(V)}${s==="frame"&&o>=0?` · ${x[o]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let Y=document.createDocumentFragment();for(let W of H.slice(0,Lo))Y.append(Hi(W,o));a.replaceChildren(Y),i("more").hidden=V<=Lo}catch{e===Rn&&(u.textContent=Ye)}}function ys(t=""){Co="sites";let e=v("search");e.value=t,We("directory"),No()}function Yi(){i("locate").onclick=()=>ys(),v("search").oninput=()=>{No()},i("more").onclick=()=>{Lo+=36,No(!1)};for(let t of document.querySelectorAll("[data-filter]"))t.onclick=()=>{Co=t.dataset.filter??"sites",No()}}var Fn=["map","walk","run","fly"],gs=Fn.slice(1),xs=6,ws=1500;function Xt(t){return t.mode==="walk"||t.mode==="run"}function Ms(t,e=!1){return t.mode==="run"||e?5:2.9}var ho={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Sn(t,e){return{...ho,tilt:t<e*.8?47:ho.tilt}}var uo=Math.PI/180,Uo=t=>Math.sin(uo*t),Oo=t=>Math.cos(uo*t);function po(t,e){let[o,s]=e.origin,[a,u]=e.grid;return t.x=m(t.x,o+6,o+(a-1)*e.cell-6),t.y=m(t.y,s+6,s+(u-1)*e.cell-6),t.heading=(t.heading%360+540)%360-180,t.tilt=m(t.tilt,t.mode==="map"?12:-77,Xt(t)?74:90),t.distance=t.mode==="fly"?m(t.distance,xs,ws):m(t.distance,18,7200),t}function In(t,e,o=ho){let s=t?.split(",");if(!s||s.length!==6||!s.every(E=>/^-?\d{1,5}(\.\d{1,4})?$/.test(E)))return{...o};let[a,u,d,f,w,M]=s.map(Number),y=Fn[M];return y?po({x:a,y:u,distance:d,heading:f,tilt:w,mode:y},e):{...o}}function jo(t){return[t.x,t.y,t.distance,t.heading,t.tilt,Fn.indexOf(t.mode)].map(e=>Math.round(e*100)/100).join(",")}function qo(t,e,o){let s=Uo(t.heading),a=Oo(t.heading),u=Uo(t.tilt),d=Oo(t.tilt),f=[s*d,a*d,-u],w=[a,-s,0],M=[s*u,a*u,d],y=t.mode==="map",E=y?t.distance:0,C=t.x-E*f[0],F=t.y-E*f[1],D=Math.max(0,e.level(t.x,t.y)),B=y?Math.max(D+Math.min(11,E*.09)+E*u,e.level(C,F)+2):D+(Xt(t)?1.72:t.distance),U=(y?.41:.57)*Math.max(1,Math.min(1.7,.87/o));return{eye:[C,F,B],right:w,up:M,forward:f,horizontal:U*o,vertical:U,near:y?Math.max(.35,E*.005):.14,far:15e3}}function Wi(t,e,o,s){let a=e-t.eye[0],u=o-t.eye[1],d=s-t.eye[2],f=M=>M[0]*a+M[1]*u+M[2]*d,w=f(t.forward);return{x:.5+f(t.right)/(2*w*t.horizontal),y:.5-f(t.up)/(2*w*t.vertical),depth:w}}function _n(t,e,o,s){let a=(o*2-1)*t.horizontal,u=(1-s*2)*t.vertical,d=t.forward.map((E,C)=>E+a*t.right[C]+u*t.up[C]);if(d[2]>-.1)return;let[f,w,M]=t.eye,y=-M/d[2];for(let E=0;E<4;E++)y=(Math.max(0,e.level(f+y*d[0],w+y*d[1]))-M)/d[2];if(!(y<=0||y>t.far))return{x:f+y*d[0],y:w+y*d[1]}}function Le(t,e,o){let s=Uo(t.heading),a=Oo(t.heading);t.x+=e*a+o*s,t.y+=o*a-e*s}function Ki(t,e,o,s,a=.5,u=.5){let d=_n(qo(t,e,o),e,a,u);t.distance=m(t.distance*s,18,7200);let f=_n(qo(t,e,o),e,a,u);d&&f&&(t.x+=d.x-f.x,t.y+=d.y-f.y)}var zn=new TextDecoder("utf-8",{fatal:!0});function mt(t){if(!t)throw new Error("Повреждены данные 3D-карты")}function Ji(t,e){let o=new DataView(e).getUint32(0,!0);mt(o%4===0&&o+4+4*t.count*(13+t.eras.length)===e.byteLength);let s=JSON.parse(zn.decode(new Uint8Array(e,4,o))),a=new Float32Array(e,4+o);mt(s.format===t.format&&a.every(Number.isFinite)&&s.binding.length===3&&s.binding[0]===c.world&&s.binding[1]===c.catalogue&&s.binding[2]===c.assets["profiles.bin"]&&s.dates.length===x.length&&s.extra.length+c.count===t.count&&Object.keys(s.houses).length+c.blocks===t.blocks);for(let[d,f,w,M,y]of s.dates){mt(t.eras.includes(d)&&t.seasons.includes(f)&&t.seasons.includes(w)&&Number.isFinite(M)&&M>=0&&M<=1&&y.length<100);for(let[E,C,F]of y)mt(Number.isInteger(E)&&E>0&&E<=c.count&&J(E)[6]==="navigation"&&Number.isFinite(C)&&Number.isFinite(F))}for(let d of s.extra){let[f,w,M]=d;mt(d.length===11&&Number.isInteger(w)&&Number.isInteger(M)&&w>=1010&&w<M&&M<=2027&&(d[6]==="tree"&&f==="tilia"||d[6]==="survey"&&Object.hasOwn(s.houses,f)))}let u=new Set;for(let d of t.quarters){let f=s.quarters[d];mt(f.length>0&&Object.hasOwn(c.assets,`city3d-tile-${d}.bin`));for(let w of f){mt(Number.isInteger(w)&&w>0&&w<=t.count&&!u.has(w));let M=w<=c.count?J(w)[0]:s.extra[w-c.count-1][0];mt(Object.hasOwn(tt.houses,M)||Object.hasOwn(s.houses,M)&&s.houses[M][9]===`city3d-tile-${d}.bin`),u.add(w)}}return mt(u.size===t.blocks),{plan:s,fields:a}}function ks(t,e,o,s){let[a,u]=t.grid;mt(o.byteLength===a*u*2);let d=new Int16Array(o),f=new Float32Array(d.length),w=0;for(let y=0;y<f.length;y++){w=(y%a===0?0:w)+d[y];let E=w*.01+(s?.values[y]??0);mt(E>=-100&&E<=300),f[y]=E}return{era:e,values:f,level:(y,E)=>{let C=(y-t.origin[0])/t.cell,F=(E-t.origin[1])/t.cell;if(C<0||C>=a-1||F<0||F>=u-1)return-20;let D=Math.floor(C),B=Math.floor(F),U=B*a+D,H=C-D,V=F-B;return(f[U]*(1-H)+f[U+1]*H)*(1-V)+(f[U+a]*(1-H)+f[U+a+1]*H)*V}}}var Qi={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},Zi=[0,1,3,3,2,0];function Bo(t,e,o=!1){let{count:s,origin:a,size:u,parts:d}=pt(t),f=new Float32Array(s*4),w=new Uint32Array(f.buffer),M=0;for(let{points:E,rgbm:C}of d){let F=e.get(C);mt(F!==void 0);let D=o&&F===5;D&&mt(E.length%18===0);let B=C&16777215|(D?11:F)<<24;for(let U=0;U<E.length;U+=3)f[M++]=a[0]+u[0]*(E[U]/65535),f[M++]=a[1]+u[1]*(E[U+1]/65535),f[M++]=a[2]+u[2]*(E[U+2]/65535),w[M++]=D?B|Zi[U/3%6]<<28:B}let y=Math.hypot(...a.map((E,C)=>Math.max(Math.abs(E),Math.abs(E+u[C]))));return mt(y>0&&y<2e3),{data:f,radius:y,top:a[2]+u[2],bottom:a[2]}}function As(t,e){let o=e.reduce((u,d)=>u+(t.get(J(d)[0])?.data.length??0)/4,0),s=new Float32Array(o*5),a=0;for(let u of e){let d=J(u)[0],f=t.get(d);mt(f),u===Ie&&d===gn&&(s.sobinova={id:u,start:a/5,end:a/5+f.data.length/4});for(let w=0;w<f.data.length;w+=4)s[a++]=f.data[w],s[a++]=f.data[w+1],s[a++]=f.data[w+2],s[a++]=f.data[w+3],s[a++]=u}return s}var tr=class Oi{constructor(e,o,s,a,u){this.meta=e,this.plan=o,this.fields=s,this.base=a;for(let[M,y]of Object.entries(o.palette)){mt(/^[0-9a-f]{8}$/.test(M));let E=M.match(/../g)??[];this.palette.set(Number.parseInt(E.reverse().join(""),16),Qi[y]??0)}let{base:d,overview:f}=JSON.parse(zn.decode(u)),w=new Map;for(let M=1;M<=e.count;M++){let y=M>c.count?o.extra[M-c.count-1][0]:J(M)[0];if(this.forms.has(y)||(mt(Object.hasOwn(d,y)),this.forms.set(y,Bo(G(d[y]),this.palette))),tt.redirects[M]||Object.hasOwn(tt.houses,y)||Object.hasOwn(o.houses,y))continue;let E=w.get(y)??[];E.push(M),w.set(y,E)}for(let[M,y]of w){let E=this.forms.get(M);mt(E&&Object.hasOwn(c.assets,`mesh-${M}.bin`)),this.groups.push({key:M,rows:y,form:E,coarse:Object.hasOwn(f,M)?Bo(G(f[M]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(M)||["tree","garden","grove","avenue"].includes(J(y[0])[6])})}this.tiles=new Map(e.quarters.map(M=>[M,o.quarters[M]])),mt(Object.keys(d).length===this.forms.size&&Object.keys(f).every(M=>w.has(M))),bt(o.extra,o.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(e,o){let s=c.city;mt(s?.format==="Y3D1"&&s.grid.every(y=>Number.isInteger(y)&&y>1&&y<=4096)&&s.count>=c.count&&s.count<=1e5&&s.cell>0&&s.cell<=20);let a=s.eras[s.eras.length-1],[u,d,f]=await Promise.all([q("city3d-layout.bin",e,o),q("city3d-forms.bin",e,o),q(`city3d-land-${a}.bin`,e,o),st()]);e.throwIfAborted();let{plan:w,fields:M}=Ji(s,u);return new Oi(s,w,M,ks(s,a,f),d)}async detail(e,o){let s=await q(e,o);if(e.startsWith("mesh-"))return Bo(s,this.palette).data;let a=Number(e.slice(12,-4)),u=this.tiles.get(a),d=JSON.parse(zn.decode(s));mt(u&&Object.keys(d).length===u.length);let f=new Map;for(let w of u){let M=J(w)[0];mt(Object.hasOwn(d,M)),f.set(M,Bo(G(d[M]),this.palette,!0))}return As(f,u)}epoch(e,o,s){let[a,u,d,f,w]=this.plan.dates[e];mt(a===o.era);let M=this.meta.count,y=this.fields,E=this.meta.eras.indexOf(a)+13,C=new Float32Array(Math.ceil((M+1)/256)*4096);for(let B=0;B<M;B++){let U=B+1,H=J(U),V=U*16;C[V]=y[B],C[V+1]=y[M+B],C[V+2]=y[E*M+B],C[V+3]=y[2*M+B];for(let Y=0;Y<3;Y++)C[V+4+Y]=y[(3+Y)*M+B],C[V+8+Y]=y[(6+Y)*M+B],C[V+12+Y]=y[(9+Y)*M+B];C[V+7]=y[12*M+B],C[V+11]=tt.redirects[U]||!ct(U,x[e])?H[2]:H[1],C[V+15]=H[2]}for(let[B,U]of this.plan.growth){let H=U[e];if(H)for(let V=4;V<=6;V++)C[B*16+V]*=H}for(let[B,U,H]of w)C[B*16]=U,C[B*16+1]=H;s&&Ri(C,J,s.clearings);let F=Rs(x[e]),D;if(x[e]<2026){let B=new Vs(this,{index:e,positions:C,surface:o},void 0,!0);D=xi(this,x[e],F,C,o,J,B)}return{forest:D,index:e,surface:o,covers:[u,d],blend:f,positions:C,gardens:F,gardenKey:F.join("/"),december:s}}async prepare(e,o,s){let a=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let f of o)a.set(f.surface.era,Promise.resolve(f.surface));let u=new Map;for(let f of new Set(e)){let w=o.find(C=>C.index===f);if(w){u.set(f,Promise.resolve(w));continue}let M=this.plan.dates[f][0],y=a.get(M)??q(`city3d-land-${M}.bin`,s).then(C=>ks(this.meta,M,C,this.base));a.set(M,y);let E=x[f]===2026?q("city3d-december.bin",s).then(Fi):void 0;u.set(f,Promise.all([y,E]).then(([C,F])=>this.epoch(f,C,F)))}let d=new Map(await Promise.all(Array.from(u,async([f,w])=>[f,await w])));return e.map(f=>{let w=d.get(f);return mt(w),w})}};function Es([t,e]){return{x:(t.x+e.x)/2,y:(t.y+e.y)/2,span:Math.max(3,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x)}}function mo(t){t.mode!=="map"&&(t.distance=t.mode==="fly"?Math.max(100,t.distance*1.6):Math.min(t.distance,260),t.mode="map",t.tilt=42)}function er(t,e){let o=new Set,s=new Map,a=n("city-stick"),u=n("city-pins"),d=a.querySelector("span"),f={x:0,y:0},w=0,M=0,y,E=!1,C=0;function F(j){let rt=e.current();if(!rt||!c.city)return;let ht=rt.display.view,gt=ht.mode;j(ht),gt!=="map"&&ht.mode==="map"&&wt(),po(ht,c.city),e.move()}function D(j,rt){let ht=e.current();if(!ht)return;let{display:gt,renderer:St}=ht;F(vt=>{if(vt.mode==="fly"){vt.distance/=j;return}if(Xt(vt)){j>1?mo(vt):ht.streets?.move(vt,0,.45*Ms(vt));return}let It=t.getBoundingClientRect(),_t=gt.layout==="side"?2:1,Ot=rt?(rt.x-It.left)/It.width*_t:.5,ye=rt?(rt.y-It.top)/It.height:.5;Ki(vt,St.surface(),It.width/It.height/_t,j,Ot-Math.floor(Ot),ye)})}function B(j,rt){let ht=e.current();if(!ht)return;let{renderer:gt,display:St}=ht,vt=t.getBoundingClientRect(),It=vt.width/(St.layout==="side"?2:1);F(_t=>{let Ot=rt.x-j.x,ye=rt.y-j.y;if(_t.mode!=="map"||E){_t.heading+=Ot*(_t.mode==="map"?.28:-.25),_t.tilt-=ye*.2;return}let Xn=gt.surface(),Qe=qo(_t,Xn,It/vt.height),en=je=>_n(Qe,Xn,(je.x-vt.left)/It-C,(je.y-vt.top)/vt.height),Ue=en(j),Oe=en(rt),Ee=2*Qe.vertical*_t.distance/vt.height;Ue&&Oe&&Math.hypot(Ue.x-Oe.x,Ue.y-Oe.y)<Math.max(12,Ee*Math.hypot(Ot,ye)*9)?(_t.x+=Ue.x-Oe.x,_t.y+=Ue.y-Oe.y):Le(_t,-Ot*Ee,ye*Ee/Math.max(.22,Math.sin(uo*_t.tilt)))})}t.oncontextmenu=u.oncontextmenu=j=>j.preventDefault(),t.onpointerdown=u.onpointerdown=j=>{if(!e.current()||j.button>2||s.size>=2)return;let rt=j.target instanceof HTMLButtonElement?j.target:void 0;if(rt&&j.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(j.pointerId),s.set(j.pointerId,{x:j.clientX,y:j.clientY}),s.size>1){y=void 0;return}E=j.button!==0||j.shiftKey,C=e.current()?.display.layout==="side"&&j.clientX-t.getBoundingClientRect().left>=t.clientWidth/2?1:0,y=E?void 0:{x:j.clientX,y:j.clientY,pin:rt}},t.onpointermove=j=>{let rt=s.get(j.pointerId);if(!rt)return;let ht={x:j.clientX,y:j.clientY};if(y&&Math.hypot(y.x-ht.x,y.y-ht.y)<5)return;y=void 0;let gt=s.size===2?Es([...s.values()]):void 0;if(s.set(j.pointerId,ht),!gt)return B(rt,ht);let St=Es([...s.values()]),vt=e.current();vt&&!Xt(vt.display.view)&&D(gt.span/St.span,St),F(It=>{It.heading+=(gt.angle-St.angle)/uo,It.tilt-=(St.y-gt.y)*.25})},t.onpointerup=j=>{let rt=s.has(j.pointerId)&&s.size===1?y:void 0;if(s.delete(j.pointerId),y=void 0,rt){if(rt.pin)return rt.pin.click();let ht=t.getBoundingClientRect();e.pick((j.clientX-ht.left)/ht.width,(j.clientY-ht.top)/ht.height)}},t.onpointercancel=t.onlostpointercapture=j=>{s.delete(j.pointerId),y=void 0},t.onwheel=u.onwheel=j=>{if(!e.current()||j.ctrlKey&&j.deltaMode!==0)return;j.preventDefault();let rt=j.deltaMode===0?1:j.deltaMode===1?17:240;D(Math.exp(m(j.deltaY*rt*.0017,-.54,.54)),{x:j.clientX,y:j.clientY})};let U=()=>F(j=>{mo(j),j.tilt=j.tilt>=89.99?Sn(t.clientWidth,t.clientHeight).tilt:90}),H=()=>F(j=>{j.heading=0}),V=()=>F(j=>Object.assign(j,Sn(t.clientWidth,t.clientHeight)));i("city-in").onclick=()=>D(.7),i("city-out").onclick=()=>D(1/.7),i("city-plan").onclick=U,i("city-north").onclick=H,i("city-reset").onclick=V,i("city-left").onclick=()=>F(j=>{j.heading-=22.5}),i("city-right").onclick=()=>F(j=>{j.heading+=22.5}),i("city-up").onclick=()=>F(j=>{j.tilt-=12}),i("city-down").onclick=()=>F(j=>{j.tilt+=12});for(let j of gs)i(`city-${j}`).onclick=()=>e.travel(j);let Y=(...j)=>Number(j.some(rt=>o.has(rt)));function W(j){let rt=e.current();if(!rt)return;let ht=f.x+Y("KeyD","ArrowRight")-Y("KeyA","ArrowLeft"),gt=f.y+Y("KeyW","ArrowUp")-Y("KeyS","ArrowDown"),St=j/Math.max(1,Math.hypot(ht,gt));F(vt=>{if(vt.heading+=(Y("KeyE")-Y("KeyQ"))*68*j,vt.tilt+=(Y("KeyF")-Y("KeyR"))*46*j,Xt(vt)){let It=Ms(vt,Y("ShiftLeft","ShiftRight"));rt.streets?.move(vt,ht*St*It,gt*St*It)}else if(vt.mode==="fly"){let It=Y("PageUp")-Y("PageDown");vt.distance*=Math.exp(It*j);let _t=m(vt.distance*.55,12,240);Le(vt,ht*St*_t,gt*St*_t)}else Le(vt,ht*vt.distance*.46*St,gt*vt.distance*.46*St)})}function it(j){if(w=0,!e.current()||document.querySelector("dialog[open]"))return wt();!f.x&&!f.y&&!Tt.some(rt=>o.has(rt))||(W(m((j-M)/1e3,0,.12)),M=j,w=requestAnimationFrame(it))}function ft(){w||(M=performance.now(),W(.04),w=requestAnimationFrame(it))}function kt(){f={x:0,y:0},d&&(d.style.transform="")}function wt(){o.clear(),s.clear(),y=void 0,kt(),cancelAnimationFrame(w),w=0}function Ct(j){if(!a.hasPointerCapture(j.pointerId))return;let rt=a.getBoundingClientRect(),ht=j.clientX-rt.x-rt.width*.5,gt=j.clientY-rt.y-rt.height*.5,St=Math.max(26,Math.hypot(ht,gt));f={x:ht/St,y:-gt/St},d&&(d.style.transform=`translate(${f.x*26}px,${-f.y*26}px)`),ft()}a.onpointerdown=j=>{a.setPointerCapture(j.pointerId),Ct(j)},a.onpointermove=Ct,a.onpointerup=a.onpointercancel=a.onlostpointercapture=kt;let Tt=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",j=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&n("atlas-sections").matches(":popover-open")||j.defaultPrevented||j.metaKey||j.ctrlKey||j.altKey||n("city").hidden)return;let rt=e.current()?.display.view;if(j.key==="Escape")rt&&rt.mode!=="map"?e.travel("map"):e.exit();else{if(!rt||j.target instanceof HTMLInputElement)return;if(Tt.includes(j.code)){if((j.code==="PageUp"||j.code==="PageDown")&&rt.mode!=="fly")return;if(o.has(j.code))return j.preventDefault();o.add(j.code),ft()}else if(j.code==="ShiftLeft"||j.code==="ShiftRight"){Xt(rt)&&o.add(j.code);return}else if(j.code==="KeyN")H();else if(j.code==="KeyT")U();else if(j.code==="Digit0")V();else if(j.key==="+"||j.key==="="||j.code==="NumpadAdd")D(.8);else if(j.key==="-"||j.code==="NumpadSubtract")D(1.25);else if(j.key==="Enter"&&j.target===t)e.pick(.5,.5);else return}j.preventDefault()}),window.addEventListener("keyup",j=>o.delete(j.code)),window.addEventListener("blur",wt),wt}var Ts=["a","b"],or=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function Rs(t){return Object.keys(c.landscape).filter(e=>{let[o,s]=c.landscape[e];return o<=t&&t<s})}let Fs=Object.entries(c.december).filter(([,t])=>t.model),Ss=Fs.map(([,t])=>t.model),nr=new Map(Object.entries(c.december).map(([t,e])=>[e.camera.join(","),t]));function Pn(t,e){let o=In(c.december[t].camera.join(","),c.city),s=zt.clientWidth/Math.max(1,zt.clientHeight)/(e==="side"?2:1);if(t==="square"&&s<1.39){let a=.41*s*m(.87/s,1,1.7);o.distance=Math.max(o.distance,76/a),o.x+=6,o.y-=8}else if(t==="firebird"&&s<.47){let a=m(5.55/(.9689999999999999*s)-13,0,17);o.x-=a*Uo(o.heading),o.y-=a*Oo(o.heading),o.tilt=-Math.atan(1.55/(13+a))/uo}return po(o,c.city)}function Is(t,e){let o=jo(t);return nr.get(o)??["square","firebird"].find(s=>jo(Pn(s,e))===o)}function Dn(t){let e=n("winter-selection"),o=c.december[t];if(e.hidden=!o?.model,e.replaceChildren(),e.hidden)return;let s=T("button",o.title);h(s,"Подойти ближе · "+o.title),s.append(S("right")),s.onclick=()=>n("winter-stops").querySelector('[data-winter-look="'+t+'"]').click(),e.append(s,T("p",o.note))}function sr(t,e){let o=n("winter-tours"),s={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},a=y=>()=>{x[yt[At]]===2026&&(ee(),g("city-spots").close(),t(Pn(y,at.layout)),zt.focus({preventScroll:!0}))};for(let[y,E]of Object.entries(c.december)){if(E.parent)continue;let C=T("button",s[y]);C.dataset.winter=y,h(C,s[y]+" · "+E.title+" · декабрь 2026 года"),C.onclick=a(y),o.append(C);let F=T("button",E.title);F.append(S("right")),F.onclick=a(y);let D=T("section");D.append(F,T("p",E.note));let B=T("div");B.className="winter-looks";for(let[U,H]of Object.entries(c.december)){if(H.parent!==y)continue;let V=T("button",H.title);V.prepend(S("place")),V.dataset.winterLook=U,V.title=H.note,h(V,H.title+" · "+H.note),V.onclick=a(U),B.append(V)}B.childElementCount&&D.append(B),n("winter-stops").append(D)}z(n("winter-sources"),hs(2026)[3]);for(let[y,E,C,F,D,B]of or){let U=T("button",y);U.prepend(S("place")),U.append(S("right")),U.onclick=()=>{g("city-spots").close(),t({...ho,x:E,y:C,distance:F,heading:D,tilt:B})},n("city-stops").append(U)}i("city-places").onclick=()=>{let y=x[yt[At]];n("winter-places").hidden=y!==2026,n("winter-notes").open=!1,Dn(y===2026?Is(at.view,at.layout):void 0);let E=n("street-places"),C=Ft?.epochs.find(U=>x[U.index]===y),F=Ft?.layers.get(C)?.street?.visits??[];E.hidden=!F.length,E.querySelector("details").open=!1,n("street-heading").textContent="Улицы на уровне глаз · "+y;let D=n("street-stops");D.replaceChildren();for(let[U,H,V,Y,W,it]of F){let ft=T("button",H);ft.dataset.street=U,ft.prepend(S("walk")),ft.append(S("right")),ft.onclick=()=>{ee(),g("city-spots").close(),t({x:V,y:Y,distance:60,heading:W,tilt:it,mode:"walk"},!0),zt.focus({preventScroll:!0})},D.append(ft)}n("garden-heading").textContent="Сады и улицы · "+y;let B=n("garden-stops");B.replaceChildren();for(let U of Rs(y)){let[,,H,V]=c.landscape[U],Y=T("button",H);Y.title=V,Y.dataset.garden=U,Y.append(S("right")),Y.onclick=()=>{g("city-spots").close(),t(In(c.gardenFocus[U].camera.join(","),c.city))};let W=T("section");W.dataset.area=U;let it=T("details");it.append(T("summary","История и источники"),T("p",V));let ft=T("div",void 0,"links");if(z(ft,c.landscape[U][4]),it.append(ft),c.gardenFocus[U].walk){let kt=T("a","Прогулка по Стрелке · "+y);kt.href="/yaroslavl-walk#garden="+U+"&year="+y,it.append(kt)}W.append(Y,it),B.append(W)}We("city-spots"),n("city-options").scrollTop=0};for(let y of[1010,1250,1500,1700,1800,1900,2026]){let E=T("span",String(y));E.style.left=`${100*O(y)/R}%`,n("city-ticks").append(E)}let u=n("city-seam"),d=y=>{let E=m(y,0,100);u.setAttribute("aria-valuenow",String(Math.round(E))),u.style.setProperty("--divide",`${E}%`),e(E)},f=()=>Number(u.getAttribute("aria-valuenow")),w=0,M=0;u.onpointerdown=y=>{u.setPointerCapture(y.pointerId),w=y.clientX,M=f()},u.onpointermove=y=>{u.hasPointerCapture(y.pointerId)&&d(M+100*(y.clientX-w)/n("city-map").clientWidth)},u.onkeydown=y=>{if(y.key==="ArrowLeft")d(f()-3);else if(y.key==="ArrowRight")d(f()+3);else if(y.key==="Home")d(0);else if(y.key==="End")d(100);else return;y.preventDefault(),y.stopPropagation()}}function $o(t,e){let{layout:o,active:s}=t;n("city").dataset.layout=o;let a=i("city-night");a.hidden=o==="one"?x[yt[s]]===2026:Ts.every(f=>x[yt[f]]===2026),p(a,!!t.night);for(let f of["one","side","curtain"])p(i(`city-${f}`),o===f);for(let f of Ts){let w=i(`city-${f}`);w.hidden=o==="one"&&f!==s,p(w,f===s);let M=w.querySelector("span"),y=w.querySelector("strong");M&&(M.textContent=o==="one"?"Год":f==="a"?"Слева":"Справа");let E=f===s?e:yt[f];y&&(y.textContent=String(x[E])),h(w,(o==="one"?"Выбрать дату":f==="a"?"Год слева":"Год справа")+" · "+x[E])}I(v("city-year"),e),i("city-prev").disabled=e<=0,i("city-next").disabled=e>=R;let[,u,d]=hs(x[e]);n("winter-tours").hidden=x[e]!==2026||x[yt[s]]!==2026,n("city-era").textContent=u,h(i("city-dates"),`Ключевые даты · ${u}. ${d}`)}function ir(t,e){let{view:o,layout:s,split:a}=t;if(!n("winter-tours").hidden){let F=Is(o,s),D=c.december[F]?.parent??F;for(let B of n("winter-tours").querySelectorAll("button"))B.dataset.winter===D?B.setAttribute("aria-current","location"):B.removeAttribute("aria-current")}let u=i("city-north").querySelector("svg");u&&(u.style.transform=`rotate(${-o.heading}deg)`);let d=o.mode==="map",f=o.mode==="fly";p(i("city-plan"),d&&o.tilt===90);for(let F of gs)p(i(`city-${F}`),o.mode===F);n("city-stick").hidden=d;let w=i("city-in"),M=i("city-out"),y=n("city-altitude");if(y.hidden===f&&(y.hidden=!f,w.replaceChildren(S(f?"altitude":"add")),M.replaceChildren(S(f?"altitude":"less")),h(w,f?"Подняться (+ или Page Up)":"Приблизить карту"),h(M,f?"Снизиться (− или Page Down)":"Отдалить карту")),f){let F=`${Math.round(o.distance)} м`;y.textContent!==F&&(y.textContent=F)}w.disabled=f?o.distance>=ws:!d||o.distance<=18,M.disabled=f?o.distance<=xs:d&&o.distance>=7200;let E=n("city-metre");if(E.hidden=!d,d){let F=e.frame(t).vertical*2*o.distance/Math.max(1,e.canvas.clientHeight),D=10**Math.floor(Math.log10(F*90)),B=D*([5,2,1].find(U=>U*D<=90*F)??1);E.style.width=`${B/F}px`,E.textContent=B>=1e3?`${k(B/1e3)} км`:`${k(B)} м`}let C=n("city-seam");C.hidden=s==="one",C.tabIndex=s==="curtain"?0:-1,C.setAttribute("aria-hidden",String(s!=="curtain")),C.setAttribute("aria-valuenow",String(Math.round(a))),C.setAttribute("aria-valuetext",`${Math.round(a)}% слева`),C.style.setProperty("--divide",`${s==="side"?50:a}%`)}var rr=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function ar(t,e,o,s){let a=n("city-pins"),{layout:u,view:d,active:f,split:w}=t;if(a.hidden||d.mode!=="map"||d.tilt<24||d.distance<225){a.replaceChildren();return}let M=o.frame(t),y=o.canvas.clientWidth,E=o.canvas.clientHeight,C=i("city-names").getBoundingClientRect().right,F=y<600?3:6,D=[];for(let[U,H]of o.epochs.entries()){let V=x[H.index],Y=H.positions,W=u==="one"?f:U===0?"a":"b",it=u==="side"?y/2:y*w/100,ft=U===1?it:0,kt=U===0&&u!=="one"?it:y,wt=dt(t.selected,H.index),Ct=rr.map(([Tt,j])=>[c.sites[Tt]?.row,j]);if(wt){let Tt=Ct.find(([j])=>j===wt)?.[1]??fo(J(wt));Ct.unshift([wt,Tt.length>27?`${Tt.slice(0,26)}…`:Tt])}for(let[Tt,j]of Ct){if(!Tt)continue;let rt=J(Tt);if(V<rt[1]||V>=rt[2])continue;let ht=Tt*16,gt=(e.forms.get(rt[0])?.top??0)*Y[ht+6],St=Wi(M,Y[ht],Y[ht+1],Y[ht+2]+gt);if(St.depth<60)continue;let vt=St.x*(u==="side"?y*.5:y)+(u==="side"?ft:0),It=St.y*E,_t=j.length*3.9+15;if(!(vt-_t<ft+10||vt+_t>Math.min(y-76,kt-10)||It<(vt-_t<C+10?128:68)||It>E-(y<616?157:115))&&!D.some(Ot=>Math.abs(Ot.x-vt)<_t+Ot.half+15&&Math.abs(Ot.y-It)<69)&&(D.push({id:Tt,selected:Tt===wt,index:H.index,side:W,title:j,x:vt,y:It,half:_t}),D.filter(Ot=>Ot.side===W).length>=F/(u==="one"?1:2)))break}}let B=new Map(Array.from(a.querySelectorAll("button"),U=>[U.dataset.pin,U]));for(let{id:U,selected:H,index:V,side:Y,title:W,x:it,y:ft}of D){let kt=`${Y}-${U}`,wt=B.get(kt)??T("button",W);wt.dataset.pin=kt,wt.dataset.row=String(U),wt.style.left=`${Math.round(it)}px`,wt.style.top=`${Math.round(ft)}px`,wt.setAttribute("aria-current",String(H)),h(wt,`${W} · ${x[V]}`),wt.onclick=()=>s(U,V,Y),wt.isConnected||a.append(wt),B.delete(kt)}for(let U of B.values())U.remove()}var Ne=class{constructor(t,e,o){this.gl=t;let s=t.createProgram();mt(s),this.program=s;for(let[a,u]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,o]]){let d=t.createShader(a);if(mt(d),t.shaderSource(d,u),t.compileShader(d),!t.getShaderParameter(d,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(d)??"Shader");t.attachShader(s,d),t.deleteShader(d)}if(t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(s)??"Pipeline")}gl;locations=new Map;program;at(t){return this.locations.has(t)||this.locations.set(t,this.gl.getUniformLocation(this.program,t)),this.locations.get(t)??null}use(t,e,o){let s=this.gl;s.useProgram(this.program),s.uniform3fv(this.at("eye"),t.eye),s.uniform3fv(this.at("rightAxis"),t.right),s.uniform3fv(this.at("upAxis"),t.up),s.uniform3fv(this.at("forwardAxis"),t.forward),s.uniform3fv(this.at("pivot"),e),s.uniform1f(this.at("span"),o);let{horizontal:a,vertical:u,near:d,far:f}=t;s.uniform4f(this.at("lens"),a,u,(f+d)/(f-d),-2*f*d/(f-d))}sampler(t,e,o){let s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,o),s.uniform1i(this.at(t),e)}};function vo(t,e=!1){let o=t.createTexture();mt(o),t.bindTexture(t.TEXTURE_2D,o);for(let s of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,s,t.CLAMP_TO_EDGE);for(let s of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,s,e?t.LINEAR:t.NEAREST);return o}function cr(t,e,o){let s=vo(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.R16F,e.grid[0],e.grid[1],0,t.RED,t.FLOAT,o.values),s}function lr(t,e,o){let s=vo(t),a=e.slice(),u=x[o];for(let d=0;d<e.length;d+=16){let f=e[d+11]<=u&&u<e[d+15];if(a[d+3]=0,f&&u===2026){let w=J(d/16);a[d+3]=+(w[6]==="site")}a[d+11]=f?Math.cos(e[d+3]):2,a[d+15]=Math.sin(e[d+3]);for(let w=0;w<3;w++)a[d+8+w]=Math.sqrt(e[d+8+w]),a[d+12+w]=Math.sqrt(e[d+12+w])}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,1024,e.length/4096,0,t.RGBA,t.FLOAT,a),s}function Xo(t,e){let o=vo(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),o}var _s=class{constructor(t,e,o){this.gl=t,this.size=e;let s=t.createFramebuffer();mt(s),this.buffer=s,t.bindFramebuffer(t.FRAMEBUFFER,s),this.depth=vo(t,o),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,e,e,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.depth,0),o?(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)):(this.color=vo(t),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e,e,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.color,0)),mt(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function zs(t,e){let o=e?4:5,s=new Uint32Array(t.buffer,t.byteOffset,t.length),a=s.length/o;mt(a>0&&Number.isInteger(a)&&a%3===0);let u=2**Math.ceil(Math.log2(2*a)),d=new Uint32Array(u),f=new Uint32Array(s.length),w=a<65535?new Uint16Array(a):new Uint32Array(a),M=0;for(let E=0;E<a;E++){let C=E*o,F=0;for(let B=0;B<o;B++)F=Math.imul(F^s[C+B],2654435761);let D=(F^F>>>16)&u-1;for(;d[D];){let B=(d[D]-1)*o,U=0;for(;U<o&&f[B+U]===s[C+U];)U++;if(U===o)break;D=D+1&u-1}if(!d[D]){for(let B=0;B<o;B++)f[M*o+B]=s[C+B];d[D]=++M}w[E]=d[D]-1}let y=f.subarray(0,M*o);return{packed:y,indices:w,bytes:y.byteLength+w.byteLength,sobinova:t.sobinova}}var Ke=class{constructor(t,e,o){this.gl=t;let s=o?16:20,{packed:a,indices:u,bytes:d}=e instanceof Float32Array?zs(e,!!o):e;this.count=u.length,this.sobinova=e.sobinova;let f=t.createVertexArray(),w=t.createBuffer();mt(f&&w),this.vao=f,this.buffer=w,this.elements=t.createBuffer(),this.bytes=d,this.indexType=u.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,t.bindVertexArray(f),t.bindBuffer(t.ARRAY_BUFFER,w),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.elements),t.bufferData(t.ELEMENT_ARRAY_BUFFER,u,t.STATIC_DRAW);for(let M=0;M<3;M++)t.enableVertexAttribArray(M);t.vertexAttribPointer(0,3,t.FLOAT,!1,s,0),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!1,s,12),o?(t.bindBuffer(t.ARRAY_BUFFER,o),t.vertexAttribPointer(2,1,t.FLOAT,!1,4,0),t.vertexAttribDivisor(2,1)):t.vertexAttribPointer(2,1,t.FLOAT,!1,s,16),t.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function Ps(t,e,o,s){let a=[],u=Math.min(t-1,Math.max(0,Math.round(e))),d=f=>Math.max(1,Math.floor(Math.max(o*.43,Math.abs(f-u))/s));for(let f=u;f>0;f-=d(f))a.push(f);a.push(0),a.reverse();for(let f=u+d(u);f<t-1;f+=d(f))a.push(f);return u!==t-1&&a.push(t-1),a}function fr(t,e){let{forward:o,right:s,up:a,vertical:u,horizontal:d,eye:f}=t,M=[o,...[1,-1].flatMap(y=>[o.map((E,C)=>E*d+y*s[C]),o.map((E,C)=>E*u+y*a[C])])].map(([y,E,C])=>({nx:y,ny:E,bias:(y*(e.origin[0]-f[0])+E*(e.origin[1]-f[1])+C*((C>0?300:0)-f[2]))/e.cell}));return(y,E)=>{let C=0,F=e.grid[0]-1;for(let{nx:D,ny:B,bias:U}of M){let H=-(U+B*(B>0?E:y));if(D>0)C=Math.max(C,H/D);else if(D<0)F=Math.min(F,H/D);else if(H>0)return}if(C<=F)return[C,F]}}var hr=class{constructor(t){this.gl=t,this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.UNSIGNED_SHORT,!1,4,0),t.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(t,e,o,s,a,u){let d=this.gl,f=u?15:36,w=Ps(t.grid[0],(o-t.origin[0])/t.cell,a/t.cell,f),M=Ps(t.grid[1],(s-t.origin[1])/t.cell,a/t.cell,f);this.count=(M.length-1)*(w.length*2+2);let y=new Uint16Array(this.count*2),E=0,C=fr(e,t);for(let F=1;F<M.length;F++){let D=C(M[F-1],M[F]);if(!D)continue;let B=0,U=w.length-1;for(;B+1<U&&w[B+1]<D[0];)B++;for(;U>B+1&&w[U-1]>D[1];)U--;y[E++]=w[B],y[E++]=M[F];for(let H=B;H<=U;H++){let V=w[H];y[E++]=V,y[E++]=M[F],y[E++]=V,y[E++]=M[F-1]}y[E++]=w[U],y[E++]=M[F-1]}d.bindBuffer(d.ARRAY_BUFFER,this.buffer),this.count=E/2,d.bufferData(d.ARRAY_BUFFER,y.subarray(0,E),d.DYNAMIC_DRAW)}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Go(t,e,o,s,a){let u=e-t.eye[0],d=o-t.eye[1],f=s-t.eye[2],{right:w,up:M,forward:y,horizontal:E,vertical:C}=t,F=u*y[0]+d*y[1]+f*y[2];return F+a<t.near||Math.abs(u*w[0]+d*w[1])>F*E+a*(1+E)||Math.abs(u*M[0]+d*M[1]+f*M[2])>F*C+a*(1+C)?1/0:Math.max(F,.1)}var dr=1024*1024,bo=56*dr,ur=3,pr=18,mr=class{constructor(t,e,o,s){this.world=e,this.redraw=o,this.notice=s,this.gl=t,this.instances=t.createBuffer();for(let{key:a,form:u,coarse:d}of e.groups)this.base.set(a,new Ke(t,u.data,this.instances)),d&&this.overview.set(a,new Ke(t,d.data,this.instances));for(let[a,u]of e.tiles){let d=`city3d-tile-${a}.bin`;this.streets.push({rows:u,batch:new Ke(t,As(e.forms,u)),name:d})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];sobinova;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(t,e){this.wanted.set(t,Math.max(e,this.wanted.get(t)??0));let o=this.detailed.get(t);return o&&(this.detailed.delete(t),this.detailed.set(t,o)),o}beginFrame(){if(this.staged.size){let t=new Set(this.ranked());for(let[e,o]of this.staged){if(!t.has(e))continue;for(let[a,u]of this.detailed){if(this.used+o.bytes<=bo)break;t.has(a)||(this.used-=u.bytes,u.dispose(),this.detailed.delete(a))}mt(this.used+o.bytes<=bo);let s=new Ke(this.gl,o,e.startsWith("mesh-")?this.instances:void 0);this.detailed.set(e,s),this.used+=s.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let t=bo,e=[];for(let[o]of Array.from(this.wanted).sort((s,a)=>a[1]-s[1])){let s=this.costs.get(o)??0;if(!(s>t)&&(t-=s,e.push(o),e.length===pr))break}return e}schedule(t){let e=this.ranked();this.priorities=new Set(e);for(let[s,a]of this.running)this.priorities.has(s)||a.abort();let o=e.some(s=>this.blocked.has(s));this.failed!==o&&(this.failed=o,this.notice(o)),this.queue=e.filter(s=>!this.detailed.has(s)&&!this.blocked.has(s)&&!this.running.has(s)),t?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<ur&&this.queue.length;){let t=this.queue.shift();if(!t)break;let e=new AbortController;this.running.set(t,e);let o=e.signal;this.world.detail(t,o).then(s=>{if(o.aborted||!this.priorities.has(t))return;mt(s.byteLength<=bo);let a=zs(s,t.startsWith("mesh-"));mt(a.bytes<=bo),this.costs.set(t,a.bytes),this.staged.set(t,a)}).catch(()=>{o.aborted||this.blocked.add(t)}).finally(()=>{this.running.delete(t),(!o.aborted||this.priorities.has(t))&&this.redraw(),this.drain()})}}list(t,e,o,s,a=!1){let{positions:u}=t,d=x[t.index],f=new Float32Array(this.world.meta.count),w=0,M=[],y=o/(e.vertical*2),E=a&&e.eye[2]<110,C=(F,D)=>{let B=F*16;if(d<u[B+11]||d>=u[B+15])return 1/0;let U=u[B],H=u[B+1],V=u[B+2];if(s){let Y=1.42*s.span+D+90;return Math.abs(U-s.pivot[0])<Y&&Math.abs(H-s.pivot[1])<Y?s.span:1/0}return Go(e,U,H,V,D)};for(let F of this.streets){let D=1/0;for(let H of F.rows){let V=this.world.forms.get(J(H)[0]);D=Math.min(D,C(H,V?.radius??100))}if(!Number.isFinite(D)||E&&D>1400)continue;let U=(!s&&D<y*(a?.36:1.1)?this.ask(F.name,y*15/D):void 0)||F.batch;if(t.december&&!s&&U.sobinova&&Number.isFinite(C(U.sobinova.id,17))){let{id:H,start:V,end:Y}=U.sobinova;V&&M.push({batch:U,length:V}),this.sobinova??=new Ke(this.gl,es(H)),M.push({batch:this.sobinova}),Y<U.count&&M.push({batch:U,start:Y,length:U.count-Y})}else M.push({batch:U})}for(let F of this.world.groups){let{key:D,form:B,plant:U}=F;if(t.forest&&Re.has(D))continue;let H=t.december&&Ti(D);H&&!this.bare.has(D)&&this.bare.set(D,[!1,!0].map(Tt=>new Ke(this.gl,Si(t.december,B.top,Tt),this.instances)));let V=H?this.bare.get(D)[0]:this.base.get(D),Y=H?this.bare.get(D)[1]:this.overview.get(D);if(!V)continue;let W=[],it=[],ft,kt=w,wt=`mesh-${D}.bin`,Ct=Object.hasOwn(c.sites,D);for(let Tt of F.rows){let j=Tt*16,rt=B.radius*Math.max(u[j+4],u[j+5],u[j+6]),ht=C(Tt,rt);if(!Number.isFinite(ht)||E&&!Ct&&ht>(U?780:1150))continue;let gt=y*rt/ht;if(!(gt<(a?U?2.4:1.7:.7))){if(!s&&!H&&(Ct?gt>45:U?ht<29&&W.length<4:gt>90&&ht<105)&&(ft=this.ask(wt,Ct?gt*3:U?30/ht:gt*.14),ft&&!a)){W.push(Tt);continue}Y&&gt>(H?52:U?18:Ct?12:9)*(a?2:1)?it.push(Tt):f[w++]=Tt}}w>kt&&M.push({batch:Y??V,first:kt,count:w-kt}),it.length&&(M.push({batch:V,first:w,count:it.length}),f.set(it,w),w+=it.length),W.length&&ft&&(M.push({batch:ft,first:w,count:W.length}),f.set(W,w),w+=W.length)}return{objects:M,ids:f.subarray(0,w)}}draw({objects:t,ids:e}){let o=this.gl;o.bindBuffer(o.ARRAY_BUFFER,this.instances),o.bufferData(o.ARRAY_BUFFER,e,o.STREAM_DRAW);for(let{batch:s,first:a,count:u,start:d=0,length:f=s.count}of t)if(o.bindVertexArray(s.vao),u)o.vertexAttribPointer(2,1,o.FLOAT,!1,4,a*4),o.drawElementsInstanced(o.TRIANGLES,s.count,s.indexType,0,u);else{let w=s.indexType===o.UNSIGNED_SHORT?2:4;o.drawElements(o.TRIANGLES,f,s.indexType,d*w)}o.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let t of this.running.values())t.abort();for(let t of this.streets)t.batch.dispose();this.sobinova?.dispose();for(let t of this.base.values())t.dispose();for(let t of this.overview.values())t.dispose();for(let t of this.bare.values())for(let e of t)e.dispose();for(let t of this.detailed.values())t.dispose();this.gl.deleteBuffer(this.instances)}},Ht=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Qt=`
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
`;function vr(t){return t.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var yo=`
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
`,Vo=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,Ds=Vo+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,Cs=`${Ht+Qt}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,br=`${Ht+Qt+yo}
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
`,Ls=`${Ht+Qt}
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
`,Ns=`${Ht+Qt+yo+Ds+pn}
#ifdef HISTORICAL_FINISH
${Vn+eo+fi}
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
`,Us=`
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
`,yr=`${Ht+Qt+Us}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,Os=`${Ht}void main(){}`,js=`${Ht+Qt+Us}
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
`,qs=`${Ht+Qt+yo+Ds+pn+Pi}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${Vn+eo}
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
    if(number==${Ie})rgb=parishFinish(rgb,local,n,v,kind);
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
}`;function Cn(t,e,o,s){let a=e==="one"?t:Math.round(t*(e==="side"?.5:o/100)),u=s===0?0:a,d=s===0?a:t;return e==="side"?{left:u,width:d-u,start:u,end:d}:{left:0,width:t,start:u,end:d}}function Bs(t,e){let o=(s,a)=>new Ne(t,s,e?vr(a):a);return{sky:o(Cs,br),objects:o(js,qs),land:o(Ls,Ns)}}let $s=[-512,-768,1408,1536];function gr(t,e,o){let[s,a,u,d]=$s,f=T("canvas"),w=1.25;f.width=u*w,f.height=d*w;let M=f.getContext("2d");mt(M),M.setTransform(w,0,0,w,-s*w,-a*w),M.lineJoin=M.lineCap="round";function y(F){M.beginPath();for(let[D,B]of F)M.lineTo(D,B)}let E=F=>"rgb("+e.surfaces[F].join(",")+")";for(let F of o)for(let[D,B]of e.gardens[F].plots)y(B),M.fillStyle=E(D),M.fill();for(let F of o)for(let[D,B,U]of e.gardens[F].ways)y(U),M.lineWidth=B,M.strokeStyle=E(D),M.stroke();let C=Xo(t,f);return f.width=f.height=1,C}var xr=class{constructor(t,e,o,s){this.canvas=t,this.world=e;let a=t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!a||a.getParameter(a.MAX_TEXTURE_SIZE)<Math.max(...e.meta.paint))throw new Error("WebGL 2");this.gl=a,this.still=Bs(a,!1),this.movement=Bs(a,!0),this.depths=new Ne(a,yr,Os),this.sample=new _s(a,1,!1),this.terrain=new hr(a),this.houses=new mr(a,e,o,s),a.disable(a.DITHER),a.enable(a.DEPTH_TEST),a.depthFunc(a.LEQUAL),this.check()}canvas;world;still;movement;finishes;streetPrograms;trees;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(t,e){let o=!this.finishes&&t.some(y=>x[y]<2026),s=o&&matchMedia("(pointer: coarse)").matches,a=this.world.prepare(t,this.epochs,e),[u,d]=o?await Promise.all([a,ii(s?128:256,e)]):[await a,void 0],f=new Set(u.flatMap(y=>y.covers)),w=Array.from(f).filter(y=>!this.covers.has(y)||!this.crops.has(y)&&u.some(E=>x[E.index]<2026&&E.covers.includes(y))),M=new Map;try{let y=await Promise.all(w.map(E=>N(`city3d-cover-${E}.webp`,e)));for(let[E,C]of w.entries()){e.throwIfAborted();let F=await createImageBitmap(new Blob([y[E]],{type:"image/webp"}));M.set(C,F),mt(F.width===this.world.meta.paint[0]&&F.height===this.world.meta.paint[1])}return e.throwIfAborted(),this.stage(u,M,d,s),u}finally{for(let y of M.values())y.close()}}stage(t,e,o,s){let a=this.gl;try{o&&!this.finishes&&(this.finishes=ri(a,Ne,{objectVertex:js,objectFragment:qs,landVertex:Ls,landFragment:Ns},this.world.plan.palette,s,o)),this.finishes&&!this.streetPrograms&&(this.streetPrograms=pi(a,Ne,s,{header:Ht,lens:Qt,skyVertex:Cs,shadowLight:Vo,depthFragment:Os})),this.finishes&&!this.trees&&(this.trees=new hn(a,Ne,s,{header:Ht,lens:Qt,air:yo,shadowLight:Vo}));for(let[u,d]of e)this.covers.has(u)||this.covers.set(u,Xo(a,d)),t.some(f=>x[f.index]<2026&&f.covers.includes(u))&&this.crops.set(u,Ci(d,this.world.meta,wn));for(let u of t)this.lands.has(u.surface.era)||this.lands.set(u.surface.era,cr(a,this.world.meta,u.surface)),this.gardens.has(u.gardenKey)||this.gardens.set(u.gardenKey,gr(a,this.world.plan,u.gardens)),this.layers.has(u)||this.layers.set(u,{december:u.december?new un(a,u.december,{Pipeline:Ne,header:Ht,lens:Qt,air:yo,paint:Xo,winterModels:Ss}):void 0,street:x[u.index]<2026?new rn(a,this.streetPrograms,this.world,u,x[u.index],J):void 0,poses:lr(a,u.positions,u.index),shadows:new _s(a,1536,!0),centre:[0,0,0],span:0});this.check()}catch(u){throw this.release(this.epochs),u}this.epochs=t,this.lastFrame=void 0,this.lists.clear(),this.release(t)}release(t){t.some(e=>x[e.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[e,o]of this.layers)t.includes(e)||(o.december?.dispose(),this.gl.deleteTexture(o.poses),o.grass?.dispose(),o.street?.dispose(),o.shadows.dispose(),this.layers.delete(e));for(let[e,o]of this.lands)t.some(s=>s.surface.era===e)||(this.gl.deleteTexture(o),this.lands.delete(e));for(let[e,o]of this.gardens)t.some(s=>s.gardenKey===e)||(this.gl.deleteTexture(o),this.gardens.delete(e));for(let e of this.crops.keys())t.some(o=>x[o.index]<2026&&o.covers.includes(e))||this.crops.delete(e);for(let[e,o]of this.covers)t.some(s=>s.covers.includes(e))||(this.gl.deleteTexture(o),this.covers.delete(e))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let t=this.gl,e=performance.now()-this.submitted;return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?(e>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&e<33&&++this.fastFrames>=16&&(this.slow=!1),t.deleteSync(this.fence),this.fence=null,!1)}shadow(t,e,o,s,a){let u=this.gl,d=Xt(s)?142:s.mode==="fly"?m(s.distance*3,142,3200):m(s.distance*.78,72,3200),f=Xt(s)?52:s.mode==="fly"?d/3:0,w=o.forward[0]*f,M=o.forward[1]*f,y=[s.x+w,s.y+M,17];e.span>0&&(Math.abs(d-e.span)<d*.16&&Math.hypot(e.centre[0]-y[0],e.centre[1]-y[1])<d*.15||a)||(e.centre=y,e.span=d,u.bindFramebuffer(u.FRAMEBUFFER,e.shadows.buffer),u.disable(u.SCISSOR_TEST),u.viewport(0,0,e.shadows.size,e.shadows.size),u.clear(u.DEPTH_BUFFER_BIT),this.depths.use(o,y,d),this.depths.sampler("poses",0,e.poses),this.houses.draw(this.houses.list(t,o,e.shadows.size,{span:d,pivot:y})),t.forest&&this.trees.draw(t.forest,o,e,Go,{shadow:!0}),e.street?.draw(o,e,!0))}render(t,e,o,s,a=!1,u){let d=this.gl,f=this.layers.get(t),w=this.lands.get(t.surface.era),M=this.covers.get(t.covers[0]),y=this.covers.get(t.covers[1]);mt(f&&w&&M&&y);let{centre:E,span:C}=f,F=a?this.movement:this.still,{sky:D}=F,B=!s&&x[t.index]<2026,{land:U,objects:H}=B?this.finishes:F,V=W=>{W.use(e,E,C),d.uniform1i(W.at("december"),+!!f.december),W.sampler("lamps",5,f.december?.map??M),W.sampler("streets",6,f.december?.roads??M),f.december&&W!==D&&(d.uniform4fv(W.at("cinemaAxis"),f.december.cinemaAxis),d.uniform4fv(W.at("merchantAxis"),f.december.merchantAxis),d.uniform4fv(W.at("walkExtents"),f.december.walkExtents),d.uniform4fv(W.at("musicAxis"),f.december.musicAxis),d.uniform4fv(W.at("laneAxis"),f.december.laneAxis),d.uniform2fv(W.at("laneExtent"),f.december.laneExtent),d.uniform2fv(W.at("globes[0]"),f.december.globes),d.uniform2fv(W.at("musicExtent"),f.december.musicExtent))};V(U),B&&(f.street.prepare(e,o.night),this.finishes.bind(U,a),f.street.bind(U,!0),d.uniform3fv(U.at("pavingRGB"),this.world.plan.surfaces.paving.map(W=>W/255))),U.sampler("elevation",0,w),U.sampler("firstCover",1,M),U.sampler("secondCover",2,y),U.sampler("shade",3,f.shadows.depth),U.sampler("gardenCover",4,this.gardens.get(t.gardenKey)),d.uniform4fv(U.at("gardenBounds"),$s),d.uniform1i(U.at("picking"),Number(s)),d.uniform3f(U.at("grid"),...this.world.meta.origin,this.world.meta.cell),d.uniform1f(U.at("blend"),t.blend),this.terrain.draw(),V(H),B&&(this.finishes.bind(H,a),f.street.bind(H)),H.sampler("poses",0,f.poses),H.sampler("shade",3,f.shadows.depth),d.uniform1i(H.at("picking"),Number(s)),d.uniform1i(H.at("selected"),dt(o.selected,t.index)??0),!s&&!this.lists.has(t)&&this.lists.set(t,this.houses.list(t,e,this.canvas.height,void 0,a));let Y=this.lists.get(t);if(mt(Y),this.houses.draw(Y),t.forest){let W=this.trees.draw(t.forest,e,f,Go,{picking:s,pixel:u,moving:a,selected:dt(o.selected,t.index)??0});!s&&W&&!this.slow&&(this.windy=!0)}if(!s){let W=x[t.index];if(W<2026){f.street.draw(e,f);let[it,ft,kt]=e.eye,[wt,Ct,Tt,j]=wn;it>wt-42&&it<wt+Tt+42&&ft>Ct-42&&ft<Ct+j+42&&kt-t.surface.level(it,ft)<52&&(f.grass??=new xn(d,Ui(Ne,d,Ht,Qt,Vo+eo),Xo,Li(this.world,t,W,J,this.crops,wn,f.street.habitat),this.world.meta,t.surface),f.grass.draw(e,f)&&(this.windy=!0))}V(B&&o.night?this.streetPrograms.sky:D),d.bindVertexArray(null),d.drawArrays(d.TRIANGLES,0,3),f.street?.glow(e,f)}f.december?.draw(e,s,Go,a)}surface(){let t=this.epochs[0].surface,e=this.epochs[1]?.surface;return e&&e!==t?{...t,level:(o,s)=>Math.max(t.level(o,s),e.level(o,s))}:t}frame(t){let e=this.canvas,o=e.clientWidth/Math.max(e.clientHeight,1)/(t.layout==="side"?2:1);return qo(t.view,this.surface(),o)}draw(t,e=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:o,gl:s}=this,a=o.clientWidth,u=o.clientHeight;if(!a||!u||!this.epochs.length)return;let d=Math.min(window.devicePixelRatio,2,Math.sqrt((e?this.slow?154e3:295e3:235e4)/(a*u))),f=Math.max(2,Math.round(a*d)),w=Math.max(2,Math.round(u*d));(o.width!==f||o.height!==w)&&(o.width=f,o.height=w),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let M=this.frame(t),{view:y}=t;this.terrain.arrange(this.world.meta,M,y.x,y.y,Xt(y)?0:y.distance,e);for(let[E,C]of this.epochs.entries()){let F=Cn(f,t.layout,t.split,E);if(F.start===F.end)continue;let D=this.layers.get(C);mt(D),this.shadow(C,D,M,y,e),s.bindFramebuffer(s.FRAMEBUFFER,null),s.enable(s.SCISSOR_TEST),s.scissor(F.start,0,F.end-F.start,w),s.viewport(F.left,0,F.width,w),s.clear(s.DEPTH_BUFFER_BIT),this.render(C,M,t,!1,e)}s.disable(s.SCISSOR_TEST),e||this.check(),this.lastFrame={frame:M,display:{...t,view:{...t.view}}},this.houses.schedule(e),this.fence&&s.deleteSync(this.fence),this.submitted=performance.now(),this.fence=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0),s.flush(),this.windy&&!e&&this.epochs.every(E=>x[E.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(ve,80))}pick(t,e){if(!this.lastFrame)return;let{display:o,frame:s}=this.lastFrame,{canvas:a,gl:u}=this,d=m(Math.floor(t*a.width),0,a.width-1),f=m(Math.floor((1-e)*a.height),0,a.height-1),w=d<Cn(a.width,o.layout,o.split,0).end?0:1,M=Cn(a.width,o.layout,o.split,w);u.bindFramebuffer(u.FRAMEBUFFER,this.sample.buffer),u.viewport(M.left-d,-f,M.width,a.height),u.clear(u.COLOR_BUFFER_BIT|u.DEPTH_BUFFER_BIT);let y=this.epochs[w];this.render(y,s,o,!0,!1,[d,f]);let E=new Uint8Array(4);u.readPixels(0,0,1,1,u.RGBA,u.UNSIGNED_BYTE,E),u.bindFramebuffer(u.FRAMEBUFFER,null),this.check();let C=E[0]+E[1]*256+E[2]*65536,F=o.layout==="one"?o.active:w===0?"a":"b";return{row:C,index:y.index,side:F}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let t of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(t.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},ue=24,Xs=(t,e)=>Math.floor(t/ue)+1024*Math.floor(e/ue),pe=.34,Gs=9;function Ho(t,e,o,s,a=pe){let u=o-t,d=s-e,f=Math.min(1,Math.max(0,-(t*u+e*d)/Math.max(1e-6,u*u+d*d))),w=t+f*u,M=e+f*d;return w*w+M*M<a*a}function wr(t,e,o,s,a,u){let d=Math.cos(e[o+3]),f=Math.sin(e[o+3]),w=s*d+a*f,M=a*d-s*f,y=e[o+4],E=e[o+5],C=e[o+6],F=t.data;for(let D=0;D<F.length;D+=12){let B=F[D]*y-w,U=F[D+4]*y-w,H=F[D+8]*y-w;if(Math.max(B,U,H)<-pe||Math.min(B,U,H)>pe)continue;let V=F[D+1]*E-M,Y=F[D+5]*E-M,W=F[D+9]*E-M;if(Math.max(V,Y,W)<-pe||Math.min(V,Y,W)>pe||Math.max(F[D+2],F[D+6],F[D+10])*C+w*e[o+7]<u+.22)continue;let it=B*Y-U*V,ft=U*W-H*Y,kt=H*V-B*W;if(it>0&&ft>0&&kt>0||it<0&&ft<0&&kt<0||Ho(B,V,U,Y)||Ho(U,Y,H,W)||Ho(H,W,B,V))return!0}return!1}var Vs=class{constructor(t,e,o,s=!1){this.world=t,this.epoch=e;for(let d of e.december?.barriers??o??[]){let[f,w,M,y,E]=d,C=pe+E;for(let F=Math.floor((Math.min(w,y)-C)/ue);F<=Math.floor((Math.max(w,y)+C)/ue);F++)for(let D=Math.floor((Math.min(f,M)-C)/ue);D<=Math.floor((Math.max(f,M)+C)/ue);D++){let B=1024*F+D;this.fences.has(B)||this.fences.set(B,[]),this.fences.get(B).push(d)}}let a=e.positions,u=x[e.index];for(let d=1;d<=t.meta.count;d++){let f=d*16;if(u<a[f+11]||u>=a[f+15])continue;let w=J(d);if(w[6]==="navigation"||w[0]==="reed"||(s?Re.has(w[0]):e.forest?.omitted.has(d)))continue;let M=t.forms.get(w[0]);if(!M)continue;let y=this.tree(w)?Math.max(Gs,pe+.23*a[f+4]):M.radius*Math.max(a[f+4],a[f+5])+pe,E=a[f],C=a[f+1];for(let F=Math.floor((C-y)/ue);F<=Math.floor((C+y)/ue);F++)for(let D=Math.floor((E-y)/ue);D<=Math.floor((E+y)/ue);D++){let B=1024*F+D,U=this.occupants.get(B)??[];U.push(d),this.occupants.set(B,U)}}}world;epoch;occupants=new Map;fences=new Map;tree(t){if(["garden-lime","orchard-apple","garden-spruce"].includes(t[0]))return!0;let e=t[6];return e==="tree"||e==="garden"||e==="grove"||e==="avenue"}free(t,e,o){let a=this.epoch.surface.level(t,e);if(a<=.18)return!1;for(let[d,f,w,M,y]of this.fences.get(Xs(t,e))??[])if(Ho(d-t,f-e,w-t,M-e,pe+y))return!1;let u=this.epoch.positions;for(let d of this.occupants.get(Xs(t,e))??[]){let f=d*16,w=J(d),M=t-u[f],y=e-u[f+1];if(this.tree(w)){if(M*M+y*y<Math.max(o,pe+.23*u[f+4])**2)return!1;continue}let E=this.world.forms.get(w[0]);if(E&&wr(E,u,f,M,y,a-u[f+2]))return!1}return!0}},Mr=class{constructor(t,e,o){this.epochs=e,this.obstacles=Array.from(new Set(e),s=>new Vs(t,s,o.get(s)?.street?.barriers))}epochs;obstacles;walkable(t,e,o=0){return this.obstacles.every(s=>s.free(t,e,o))}arrive(t){if(this.walkable(t.x,t.y))return t.tilt=-6,!0;let e=m(t.distance*.4,18,78);for(let o of[Math.min(Gs,e*.12),0])for(let s of[1,.68,1.35,.4]){let a=e*s;for(let u of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let d={...t,heading:t.heading+u};if(Le(d,0,-a),!this.walkable(d.x,d.y,o))continue;let f={...d},w=0;for(;w<a*.54&&(Le(f,0,1.5),!!this.walkable(f.x,f.y,o));)w+=1.5;if(!(w<a*.54))return Object.assign(t,d,{tilt:a>45?-15:-10}),!0}}return this.find(t)?(t.tilt=-4,!0):!1}find(t){if(this.walkable(t.x,t.y))return!0;for(let e=1;e<=180;e+=e<22?1:3){let o=Math.min(96,Math.ceil(e*5));for(let s=0;s<o;s++){let a={...t},u=s*Math.PI*2/o;if(Le(a,e*Math.sin(u),-e*Math.cos(u)),this.walkable(a.x,a.y))return t.x=a.x,t.y=a.y,!0}}return!1}move(t,e,o){let s={...t};Le(s,e,o);let a=Math.ceil(Math.hypot(e,o)/.22);if(!a)return;let u=(s.x-t.x)/a,d=(s.y-t.y)/a,f=(w,M)=>!this.walkable(w,M)||this.epochs.some(({surface:y})=>Math.abs(y.level(t.x,t.y)-y.level(w,M))>.25)?!1:(t.x=w,t.y=M,!0);for(let w=0;w<a&&!(!f(t.x+u,t.y+d)&&!(u&&f(t.x+u,t.y))&&(!d||!f(t.x,t.y+d)));w++);}},Gt=n("city"),zt=n("city-map"),Hs=["one","side","curtain"],Yt,Ft,me,at={view:{...ho},layout:"one",split:50,selected:0,active:"b"},Ln,Zt,Me=0,Yo=0,Ys=0,go=0,Nn=0,Ws=0,Wo=!1,Ko=!1,Jo=!1,Pt=!1,xo,wo=0;function te(t="",e,o=!1){clearTimeout(Ws);let s=n("city-status");s.hidden=!t,s.toggleAttribute("data-blocking",o),n("city-message").textContent=t;let a=i("city-retry");a.hidden=!e,a.onclick=e??null}function Mo(){Jo?te("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{Jo=!1,Ft?.retry(),te()}):te()}function Je(t){Zt||!Pt||(te(t),Ws=window.setTimeout(Mo,2900))}function kr(t){Jo=t,!Zt&&Pt&&Mo()}function ko(){Wo=!1,clearTimeout(Ys);let t=i("city-play");t.replaceChildren(S("play")),h(t,"Запустить смену лет")}function Qo(){Me=yt[At],$o(at,Me),document.querySelector("dialog[open]")||Ce()}function Ks(t){t.set("mode","3d"),t.set("camera",jo(at.view)),at.selected&&t.set("selected",String(at.selected)),at.layout!=="one"?t.set("view",at.layout):t.delete("view"),at.layout==="curtain"&&t.set("split",String(Math.round(at.split*10)/10)),n("city-pins").hidden&&t.set("labels","0"),at.night&&!i("city-night").hidden&&t.set("night","1")}function Zo(){clearTimeout(Yo),Yo=0,Zt&&(Zt.abort(),Zt=void 0,Gt.setAttribute("aria-busy","false"),Mo())}function ee(){ko(),Pt&&(Zo(),xo(),$o(at,yt[At]),Me=yt[At])}function Un(){Pt=!1,Ln?.abort(),Ln=void 0,Zo(),ko(),xo(),cancelAnimationFrame(go),go=0,clearTimeout(Nn),Ko=!1,me=void 0,Ft?.dispose(),Ft=void 0,zt.width=zt.height=1;for(let t of["dates","renderer","view","selected"])delete zt.dataset[t];n("city-pins").replaceChildren(),Jo=!1,te()}function On(t){for(let e of Gt.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))e.inert=!t}function ke(t){let e=new URLSearchParams;Ks(e),Un(),On(!1),Gt.setAttribute("aria-busy","false"),te(t,()=>{Bn(e)},!0)}function Ar(){Gt.hidden||(wo++,Un(),l(),Gt.hidden=!0,delete A.dataset.city)}function Er(){ee()}function ve(){!Pt||go||document.hidden||(go=requestAnimationFrame(()=>{if(go=0,Ft?.busy())return ve();Js()}))}function Js(){if(!(!Pt||!Ft||!Yt||document.hidden))try{Ft.draw(at,Ko),ir(at,Ft),ar(at,Yt,Ft,Zs),zt.dataset.renderer="WebGL2",zt.dataset.gardens=Ft.epochs.map(t=>t.gardens.join(" ")).join(","),zt.dataset.dates=Ft.epochs.map(t=>x[t.index]).join(","),zt.dataset.view=jo(at.view),zt.dataset.selected=String(at.selected)}catch{ke("Браузер прервал отрисовку карты. Повторите попытку.")}}function tn(){Pt&&(Xt(at.view)||(me=void 0),Ko=!0,ve(),clearTimeout(Nn),Nn=window.setTimeout(()=>{Ko=!1,ve(),document.querySelector("dialog[open]")||Ce()},145))}function jn(t,e=!1){return!Yt||!Ft?!1:(me=new Mr(Yt,Ft.epochs,Ft.layers),(e?me.arrive(at.view):me.find(at.view))?(at.view.mode=t,po(at.view,Yt.meta),!0):(me=void 0,!1))}function Tr(t){if(!Pt)return;let e=at.view;if(Zt||Mo(),t==="map"||e.mode===t)xo(),mo(e);else if(t==="fly")e.distance=Xt(e)?60:m(e.distance*.18,60,300),e.tilt=m(e.tilt,24,55),e.mode=t,Je("Меняйте высоту стрелками справа или клавишами + и −.");else if(Xt(e))e.mode=t;else if(jn(t,!0))Je("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Je("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}zt.focus({preventScroll:!0}),tn()}function Rr(t){if(!t||!Yt||!Ft)return;let e=Ft.epochs[at.layout==="one"||At==="a"?0:1];t=dt(t,e.index)??t;let o=t*16,a=(Yt.forms.get(J(t)[0])?.radius??25)*Math.max(...e.positions.subarray(o+4,o+7)),u=zt.clientWidth/Math.max(1,zt.clientHeight)/(at.layout==="side"?2:1);at.view=po({x:e.positions[o],y:e.positions[o+1],distance:m(a*3.25/Math.min(1,Math.max(.5,u)),55,1200),heading:-30,tilt:39,mode:"map"},Yt.meta),me=void 0}function qn(t={}){return{dates:{...yt},layout:at.layout,active:At,selected:at.selected,...t}}function Ao(t){return qn({dates:{...yt,[At]:t}})}function Fr(){if(Wo){if(yt[At]===R)return ko();Ys=window.setTimeout(()=>{Ae(Ao(yt[At]+1))},725)}}async function Ae(t){let e=Ft;if(!e)return!1;Zo();let o=new AbortController;Zt=o;let{dates:s}=t,a=t.layout==="one"?[s[t.active]]:[s.a,s.b],u=e.epochs.length===a.length&&e.epochs.every((d,f)=>d.index===a[f]);Gt.setAttribute("aria-busy","true"),Pt&&!u&&te(`Загружаем ${a.map(d=>x[d]).join(" и ")}…`);try{u||await e.prepare(a,o.signal)}catch{if(Zt!==o||Ft!==e)return!1;if(o.abort(),Zt=void 0,ko(),Gt.setAttribute("aria-busy","false"),!Pt)throw new Error("Initial terrain unavailable");return Qo(),te("Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",()=>{Ae(t)}),!1}if(Zt!==o||Ft!==e)return!1;Zt=void 0;try{let d=!Pt;lo(x[s.a],x[s.b],t.active),at={...at,active:t.active,layout:t.layout,selected:t.selected},t.focus?Rr(t.selected):u||(me=void 0);let f=!1;return Xt(at.view)&&!me&&!jn(at.view.mode)&&(xo(),mo(at.view),f=!0),Gt.setAttribute("aria-busy","false"),Pt=!0,d&&On(!0),Mo(),Qo(),Js(),Pt?(f&&Je("Берег изменился. Камера поднялась над городом."),Fr(),!0):!1}catch{return ke("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Eo(t,e=!1){if(!Pt)return;ko(),Zo(),co(),Me=m(t,0,R),$o(at,Me);let o=()=>{Ae(Ao(Me))};e?Yo=window.setTimeout(o,90):o()}function Qs(t){ee(),lo(x[yt.a],x[yt.b],t),at.active=t,Qo()}function Zs(t,e,o){!Ft||!Pt||(Qs(o),t>=so&&t<=so+Ss.length&&x[e]===2026?(i("city-places").click(),t===so?(Dn(),n("winter-notes").open=!0,n("winter-notes").scrollIntoView({block:"start"})):(Dn(Fs[t-so-1][0]),n("winter-selection").querySelector("button").focus({preventScroll:!0}))):t>0&&Yt&&t<=Yt.meta.count?ao(t,e):(at.selected=0,Ce(),ve(),Je("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function Sr(t,e){if(!(!Ft||!Pt))try{let o=Ft.pick(t,e);o&&Zs(o.row,o.index,o.side)}catch{ke("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Bn(t){let e=c.city;if(!e)return!1;let o=++wo;Gt.hidden||Un(),A.dataset.city="true",Gt.hidden=!1,Gt.setAttribute("aria-busy","true");let s=Hs.find(M=>M===t.get("view"))??(t.has("compare")&&!t.has("mode")?"side":"one"),a=Number(t.get("split")??50),u=Number.isFinite(a)?m(a,0,100):50;at={layout:s,active:At,split:u,night:t.get("night")==="1",selected:0,view:In(t.get("camera"),e,Sn(zt.clientWidth,zt.clientHeight))};let d=t.get("winter");x[yt[At]]===2026&&!t.has("camera")&&Object.hasOwn(c.december,d)&&(at.view=Pn(d,s));let f=t.get("labels")!=="0";p(i("city-names"),f),n("city-pins").hidden=!f,n("city-seam").hidden=!0,n("city-stick").hidden=!0,$o(at,yt[At]),On(!1),l({save:Ks,stop:ee,choose:Eo,inspect:(M,y)=>Ae({...Ao(y),selected:M})}),te("Открываем 3D-карту Ярославля…",void 0,!0);let w=new AbortController;Ln=w;try{if(!zt.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1}))return ke("3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."),!1;if(!window.isSecureContext||!crypto.subtle)return ke("Откройте атлас через HTTPS, на localhost или из автономного файла."),!1;let M=performance.now(),y=0,E=0,C=U=>{y+=U;let H=Math.floor(y/1e6);o!==wo||w.signal.aborted||H<=E||performance.now()-M<3500||(E=H,te(`Загружаем 3D-карту… Получено ${H} МБ`,void 0,!0))},F=Yt??await tr.load(w.signal,C);if(w.signal.aborted||o!==wo)return!1;Yt=F,Ft=new xr(zt,F,ve,kr);let D=Number(t.get("focus")??t.get("selected")),B=Number.isSafeInteger(D)&&D>0&&D<=e.count?D:0;return await Ae(qn({selected:B,focus:t.has("focus")}))}catch{return o===wo&&!w.signal.aborted&&(w.abort(),ke(c.offline?"Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком.":"Не удалось загрузить 3D-карту. Проверьте подключение и нажмите «Повторить».")),!1}}function Ir(t,e){if(r){ee(),Ae({...Ao(e),selected:t,focus:!0});return}let o={...yt,[At]:e};lo(x[o.a],x[o.b],At),Bn(new URLSearchParams({focus:String(t)}))}function _r(){if(!c.city)return;i("city-guide").onclick=()=>We("city-help"),i("city-search").onclick=()=>ys(),i("city-dates").onclick=us,i("city-prev").onclick=()=>Eo(Me-1),i("city-next").onclick=()=>Eo(Me+1),i("city-night").onclick=()=>{Pt&&(ee(),at.night=!at.night,Qo(),ve(),at.night&&Je("Ночной вид условный. Фонари показаны на отдельных участках центра."))},i("city-names").onclick=()=>{let e=n("city-pins");e.hidden=!e.hidden,p(i("city-names"),!e.hidden),Ce(),ve()};for(let e of["a","b"])i(`city-${e}`).onclick=()=>{at.layout==="one"?us():Qs(e)};for(let e of Hs)i(`city-${e}`).onclick=()=>{ee(),Ae(qn({layout:e}))};let t=v("city-year");t.oninput=()=>Eo(t.valueAsNumber,!0),t.onchange=()=>{Yo&&Eo(t.valueAsNumber)},i("city-play").onclick=()=>{if(Wo)return ee();ee(),Wo=!0;let e=i("city-play");e.replaceChildren(S("pause")),h(e,"Приостановить смену лет"),Ae(Ao(yt[At]===R?0:yt[At]+1))},sr((e,o=!1)=>{at.view=e,at.selected=0,o&&!jn("walk")&&mo(at.view),tn()},e=>{at.split=e,tn()}),xo=er(zt,{current:()=>Ft&&Pt?{renderer:Ft,display:at,streets:me}:void 0,move:tn,travel:Tr,exit:Er,pick:Sr}),zt.addEventListener("webglcontextlost",e=>{e.preventDefault(),Gt.hidden||ke("Графическая память недоступна. После восстановления нажмите «Повторить».")}),zt.addEventListener("webglcontextrestored",()=>{!Gt.hidden&&!Pt&&ke("Графика восстановлена. Сейчас можно открыть карту снова.")}),window.addEventListener("resize",ve),document.addEventListener("visibilitychange",()=>{r&&(document.hidden?ee():ve())})}function zr(){let t=n("download");t.download="yaroslavl-centre.json.gz",t.href=P("centre.json.gz"),z(n("bibliography"),Object.keys(c.sources));for(let e of document.querySelectorAll("dialog")){let o=e.querySelector(".close");o&&(o.onclick=()=>e.close()),e.addEventListener("click",s=>{if(s.target!==e)return;let a=e.getBoundingClientRect();(s.clientX<a.left||s.clientX>a.right||s.clientY<a.top||s.clientY>a.bottom)&&e.close()})}}var $n=0,ti=Promise.resolve();async function ei(t){let e=++$n;r?.stop(),co();let o=document.querySelectorAll("dialog[open]");if(o.length&&(ti=Promise.all(Array.from(o,E=>new Promise(C=>{E.addEventListener("close",()=>C(),{once:!0}),E.close()})))),await ti,e!==$n)return;let s=new URLSearchParams(t);Ar();let[a,u]=(s.get("compare")??"1010,2026").split(",").map(Number);lo(a,u,s.get("active")==="a"?"a":"b");let d=s.get("garden"),f=Number(s.get("year"));if(!s.has("year")&&Object.hasOwn(c.december,s.get("winter"))&&(f=2026),d&&Object.hasOwn(c.landscape,d)){let[E,C]=c.landscape[d];(!x.includes(f)||f<E||f>=C)&&(f=x.find(F=>E<=F&&F<C)),s.set("camera",c.gardenFocus[d].camera.join(","))}x.includes(f)&&lo(At==="a"?f:x[yt.a],At==="b"?f:x[yt.b],At);let w=Bn(s);if(t==="roadmap"){We("city-help");let E=n("roadmap");return E.open=!0,E.querySelector("summary").focus(),E.scrollIntoView(),w}if(!await w||e!==$n)return;let M=s.get("object")??t,y=Object.hasOwn(c.sites,M)?c.sites[M].row:Number(M);Object.hasOwn(c.essays,M)?await as(M):Number.isInteger(y)&&y>0&&y<=c.city.count&&await ao(y,x.includes(f)?O(f):yt[At],!x.includes(f))}function Pr(){qi(),Yi(),ji(Ir),_r(),zr(),window.addEventListener("hashchange",t=>{ei(new URL(t.newURL).hash.slice(1))}),ei(location.hash.slice(1))}Pr()})();})();
