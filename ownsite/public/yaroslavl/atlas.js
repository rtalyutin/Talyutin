"use strict";(()=>{var Mn=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function se(l,v){let a=Math.imul(l+141,374761393)^Math.imul(v+735,668265263);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296}var Ke=(l,v,a)=>l+(v-l)*a,kn=l=>l-Math.floor(l),_s=l=>Math.max(0,Math.min(1,l));function fe(l){let v=_s(l);return v*v*(3-2*v)}function qt(l,v,a,c=a){let y=l*a,g=v*c,A=Math.floor(y),M=Math.floor(g),w=A&a-1,I=M&c-1,T=A+1&a-1,m=M+1&c-1,h=fe(y-A),x=fe(g-M);return Ke(Ke(se(w,I),se(T,I),h),Ke(se(w,m),se(T,m),h),x)-.5}var Ds=Math.PI*2;function Cs(l,v,a){let c=qt(v,a,4),y=qt(v,a,32),g=qt(v,a,128),A=qt(v,a,256),M=Math.max(0,-g-.17)*3,w=.13*g+.12*A-.15*M,I=1+w+.1*y,T=7e-4*g+6e-4*A,m;if(l==="brick"||l==="paving"){let h=l==="paving",x=h?18:16,P=h?12:8,F=a*x+(h?.11:.026)*y,z=Math.floor(F),O=(z+x)%x,U=v*P+O%2*.5+(h?.47:.09)*se(O,0)+(h?.12:.025)*y,B=se((Math.floor(U)+P)%P,O),G=Math.abs(kn(U)-.5),Y=Math.abs(kn(F)-.5),tt=Math.min((.5-G)*(h?1.5:3.1),.5-Y)-.054*M,ot=fe((tt-.014)/(h?.15:.083)),ct=(.5-G*G-Y*Y)*ot;T+=(h?.011:.0045)*ot+(h?.014:.002)*ct+.0017*y,I*=Ke(h?.61:1.26,.98+.32*(B-.5)+.1*c,ot),m=Ke(.94,h?.59:.77,ot)+.13*g}else if(l==="timber"){let h=Math.floor(a*8),x=kn(a*8),P=kn(v+se(h,8))-.5,F=x-.26-.48*se(h,2),z=Math.exp(-P*P*790-F*F*29),O=qt(v,a,4,16)+z*F*2.7,U=a+.012*O,B=qt(v,U,8,128),G=Math.sin(Ds*(U*64+.46*qt(v,U,4,32))),Y=fe((qt(v,U,8,256)-.25)*6),tt=fe(Math.min(x,1-x)*12);T+=.004*tt+.009*Math.sin(Math.PI*x)+.0016*B-.001*Y-.002*z,I=(.97+.25*(se(h,3)-.5)+.24*B+.054*G-.26*Y-.19*z+.4*w)*(.56+.44*tt),m=.73+.1*B+.16*Y}else if(l==="plaster"){let h=qt(v,a,8)+.53*y+.2*g,x=fe((-h-.31)*7);T+=.0013*y+.002*c-.0013*x,I=1+.63*w+.08*h+.065*c-.105*x,m=.82+.08*y+.09*x}else if(l==="stone"){let h=qt(v+.043*y,a+.04*c,8,16),x=fe((.048-Math.abs(h+.12))*20);T+=.0023*y+.002*h-.0013*M,I+=.21*h+.12*c-.08*x-.09*M,m=.72+.21*y+.14*M}else{let h=qt(v,a,64),x=fe((h+.27*g-.17)*5);T+=.006*y+.002*h+.005*x,I+=.25*y+.25*c+.21*h+.14*x-.11*M,m=.91-.24*x+.07*y}return[I,T,m]}async function fi(l,v){let a=performance.now(),c=l*l,y=new Uint8ClampedArray(c*Mn.length*4),g=new Float32Array(c);for(let[A,[M,w,I]]of Mn.entries()){let T=A*c;for(let m=0;m<c;m++){(m&2047)===0&&(v?.throwIfAborted(),performance.now()-a>6&&(await(globalThis.scheduler?.yield?.()??new Promise(F=>setTimeout(F,0))),a=performance.now()));let[h,x,P]=Cs(M,(m%l+.5)/l,(Math.floor(m/l)+.5)/l);g[m]=x,y[4*(T+m)]=h*127.5,y[4*(T+m)+3]=P*255}for(let m=0;m<c;m++){let h=m%l,x=g[h+1===l?m+1-l:m+1]-g[h?m-1:m+l-1],P=g[(m+l)%c]-g[(m+c-l)%c];y[4*(T+m)+1]=128+x*l*63.5/w,y[4*(T+m)+2]=128+P*l*63.5/I}}return new Uint8Array(y.buffer)}function Ps(l,v,a){let c=v?128:256,y=l.createTexture(),g=l.TEXTURE_2D_ARRAY;l.activeTexture(l.TEXTURE7),l.bindTexture(g,y),l.texImage3D(g,0,l.RGBA8,c,c,Mn.length,0,l.RGBA,l.UNSIGNED_BYTE,a),l.generateMipmap(g),l.texParameteri(g,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texParameteri(g,l.TEXTURE_MAG_FILTER,l.LINEAR);let A=l.getExtension("EXT_texture_filter_anisotropic");return A&&!v&&l.texParameterf(g,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,l.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),y}function zs(l){function v(a){return Object.entries(l).filter(([,y])=>y===a).map(([y])=>"rgb=="+Number.parseInt(y.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${v("plaster")}))return 2;
 if(k==0&&(${v("stone")}))return 3;
 return -1;
}`}var no=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${Mn.map(([,l,v])=>"vec2("+l+","+v+")").join(",")});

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
`;function di(l,v,a,c,y,g){let{objectVertex:A,objectFragment:M,landVertex:w,landFragment:I}=a,T=P=>P.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),m=T(A).replace("// HISTORICAL_CLASSIFIER",zs(c)),h={};for(let[P,F,z]of[["objects",m,M],["land",w,I]])h[P]=new v(l,F,T(z));let x=Ps(l,y,g);return{...h,bind(P,F){l.uniform1i(P.at("moving"),Number(F)),l.activeTexture(l.TEXTURE7),l.bindTexture(l.TEXTURE_2D_ARRAY,x),l.uniform1i(P.at("finishes"),7),l.uniform1f(P.at("detailRange"),y?45:100)},dispose(){l.deleteTexture(x);for(let P of Object.values(h))l.deleteProgram(P.program)}}}var oo={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},Ls=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],Ns=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function Us(l,v,a){let c=[],y=[],g={routes:c,posts:y};if(l>=1930)return g;function A(M,w,I,T,m=0){c.push({key:M,material:oo[w],width:I,points:T,taper:m})}for(let M of v)if(Ns.has(M))for(let[w,I,T]of a.gardens[M].ways)M==="green-ilyinsky"&&T!==a.gardens[M].ways[0][2]||A(M,M==="green-ruins"?"works":w,I,T);return l>=1900&&(A("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),l>=1902&&A("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),l>=1905&&l<1918&&A("volga","promenade",6.8,[[374.7,480],[354,531]],3),l>=1902&&v.includes("green-lyceum")&&(A("portico","sand",4.6,[[718,-319],[728,-318],[733,-314],[740,-307]],3),A("frontage","sand",4.2,[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]],2),A("entrance","sand",2.9,[[739.9,-306.32],[745.4,-309.8]]),A("margin","verge",3.1,[[734.5,-323.01],[742.48,-310.31]],1.3),A("margin","verge",3.1,[[744.6,-306.92],[750.98,-296.77]],1.3),y.push([738.12,-317.25,"lantern"])),l>=1909&&l<1918&&(y.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),l>=1910&&y.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),g}var $t=64,Mt=2,zt=$t*Mt+2,Fe=zt*zt*4,hi=(l,v)=>l+16+(v+16)*32,Os=l=>Math.min(1,Math.max(0,l)),io=(l,v)=>4*(1+l+zt*(1+v));function js(l,v){let a=new Uint8Array(1024),c=1;function y(I,T){let m=Math.floor(I/$t),h=Math.floor(T/$t);if(Math.abs(m+.5)>=16||Math.abs(h+.5)>=16)throw new RangeError("street atlas bounds");let x=hi(m,h);a[x]||(a[x]=c++)}let g=[];for(let I of l){let{points:T,width:m}=I,h=0;for(let x=1;x<T.length;x++){let[P,F]=T[x-1],[z,O]=T[x],U=z-P,B=O-F,G=Math.hypot(U,B);if(!G)continue;g.push({route:I,x:P,y:F,dx:U/G,dy:B/G,start:h,length:G});let Y=m/2+2,tt=Math.ceil(G/8);for(let ot=0;ot<=tt;ot++){let ct=P+U*ot/tt,bt=F+B*ot/tt;for(let it of[-Y-4,Y+4])for(let W of[-Y-4,Y+4])y(ct+it,bt+W)}h+=G}I.length=h}for(let{x:I,y:T}of v)for(let m of[-18,18])for(let h of[-18,18])y(I+m,T+h);if(c>255)throw new RangeError("street atlas capacity");let A=new Uint8Array(c*Fe),M=[];for(let I=0;I<1024;I++){let T=a[I];if(!T)continue;let m=I%32,h=Math.floor(I/32);A[4*(m+h*zt)]=T,M.push({x:(m-16)*$t,y:(h-16)*$t,offset:T*Fe,blocks:new Uint8Array(zt*zt)})}function w(I,T){let m=Math.floor(I/$t),h=Math.floor(T/$t);if(m<-16||m>=16||h<-16||h>=16)return 0;let x=a[hi(m,h)];return x?x*Fe+io(Math.floor(Mt*(I-m*$t)),Math.floor(Mt*(T-h*$t))):0}return{data:A,pages:M,segments:g,locate:w,count:c}}function Bs({data:l,pages:v,segments:a}){for(let{x:c,y,dx:g,dy:A,length:M,start:w,route:I}of a){let{width:T,taper:m,material:h}=I,x=T*.5+1;for(let P of v){let F=c-P.x,z=y-P.y,O=Math.max(-1,Math.floor((F+Math.min(0,g*M)-x)*Mt)),U=Math.max(-1,Math.floor((z+Math.min(0,A*M)-x)*Mt)),B=Math.min(zt-2,Math.ceil((F+Math.max(0,g*M)+x)*Mt)),G=Math.min(zt-2,Math.ceil((z+Math.max(0,A*M)+x)*Mt));if(!(B<O||G<U))for(let Y=U;Y<=G;Y++)for(let tt=O;tt<=B;tt++){let ot=(tt+.5)/Mt-F,ct=(Y+.5)/Mt-z,bt=Math.min(M,Math.max(0,ot*g+ct*A)),it=Math.hypot(ot-bt*g,ct-bt*A);if(it>=x)continue;let W=m?Os(Math.min(w+bt,I.length-w-bt)/m):1,q=P.offset+io(tt,Y);W*(x-it)<=l[q]*l[q+1]/7650||(l[q]=Math.round((x-it)*30),l[q+1]=Math.round(W*255),l[q+2]=Math.max(0,Math.round((h===oo.promenade?4+A*ot-g*ct:it)*28)),l[q+3]=h)}}}}function qs({data:l,bottom:v}){let a=1/0,c=-1/0,y=1/0,g=-1/0,A=Math.max(1,v+.65);for(let w=0;w<l.length;w+=4)l[w+2]>A||(a=Math.min(a,l[w]),c=Math.max(c,l[w]),y=Math.min(y,l[w+1]),g=Math.max(g,l[w+1]));if(a>c)return[];if(Math.max(c-a,g-y)<55||Math.min(c-a,g-y)<3)return[[a,y,c,g]];let M=[];for(let w=0;w<l.length;w+=12)Math.min(l[w+2],l[w+6],l[w+10])>A||M.push([Math.min(l[w],l[w+4],l[w+8]),Math.min(l[w+1],l[w+5],l[w+9]),Math.max(l[w],l[w+4],l[w+8]),Math.max(l[w+1],l[w+5],l[w+9])]);return M}function $s(l,v,a,c,y,g,A,M,w){for(let[I,T,m,h]of M){let x=(I+m)*.5*g,P=(T+h)*.5*A,F=v-l.x+c*x-y*P,z=a-l.y+y*x+c*P,O=(m-I)*.5*g+.21,U=(h-T)*.5*A+.21,B=Math.abs(c)*O+Math.abs(y)*U,G=Math.abs(y)*O+Math.abs(c)*U,Y=Math.max(-1,Math.floor((F-B)*Mt)),tt=Math.min(zt-2,Math.ceil((F+B)*Mt)),ot=Math.max(-1,Math.floor((z-G)*Mt)),ct=Math.min(zt-2,Math.ceil((z+G)*Mt));if(!(tt<Y||ct<ot))for(let bt=ot;bt<=ct;bt++)for(let it=Y;it<=tt;it++){let W=(it+.5)/Mt-F,q=(bt+.5)/Mt-z;if(Math.abs(W*c+q*y)>O||Math.abs(q*c-W*y)>U)continue;let ut=io(it,bt)/4;l.blocks[ut]=Math.max(l.blocks[ut],w)}}}function Xs({meta:l,forms:v},a,c,y,g,A){let M=a.positions,w=new Map;if(g.pages.length){for(let I=1;I<=l.count;I++){let T=I*16;if(c<M[T+11]||c>=M[T+15])continue;let m=M[T],h=M[T+1],x=y(I),P=x[0],F=v.get(P);if(!F||x[6]==="navigation"||P==="reed")continue;if(P==="park-light"&&m>=-300&&m<=-210&&h>=280&&h<=510){(c>=1909&&c<1918||c>=1924&&c<1930)&&A.push({x:m,y:h,z:M[T+2]+3.85*M[T+6],type:"existing",id:I});continue}let z=M[T+4],O=M[T+5],U=F.radius*Math.max(z,O)+1;if(!(m+U<-1024||m-U>1024||h+U<-1024||h-U>1024)){for(let B of g.pages)if(!(m+U<B.x||h+U<B.y||m-U>B.x+$t||h-U>B.y+$t)){if(!w.has(P)){let G=["tree","garden","grove","avenue"].includes(x[6])||["garden-lime","orchard-apple","garden-spruce"].includes(P);w.set(P,G?[[-.24,-.24,.24,.24]]:qs(F))}$s(B,m,h,Math.cos(M[T+3]),Math.sin(M[T+3]),z,O,w.get(P),F.top*M[T+6]>1.8?2:1)}}}for(let{offset:I,blocks:T}of g.pages)for(let m=0;m<T.length;m++)T[m]&&(g.data[I+4*m+1]=0)}}function Gs(l,v){let a=[];for(let y of l.pages)a[y.offset/Fe]=y.blocks;function c(y,g){let A=l.locate(y,g);return A&&a[Math.floor(A/Fe)][A%Fe/4]===2}for(let y=0;y<v.length;y++){let g=v[y],A=32+y;g.row=A;for(let M=-1;M<=128;M++){let w=(M+.5)*Math.PI/64,I=Math.cos(w),T=Math.sin(w),m=.25;for(;m<16&&!c(g.x+m*I,g.y+m*T);)m+=.25;l.data[4*(M+1+A*zt)]=Math.round(m*255/16)}}}function ui(l,v,a,c){let{routes:y,posts:g}=Us(a,v.gardens,l.plan),A=g.map(([x,P,F])=>({x,y:P,z:v.surface.level(x,P)+(F==="arc"?5.15:3.45),type:F})),M=js(y,A);Bs(M),Xs(l,v,a,c,M,A),Gs(M,A);let{data:w,count:I,locate:T}=M;function m(x,P){let F=T(x,P);if(!(!F||w[F]<=17||w[F+1]<=35)){if(w[F+3]!==oo.verge||g.some(([z,O])=>(z-x)**2+(O-P)**2<.32**2))return"sealed";if(w[F]>32&&w[F+1]>94)return"yard"}}let h=Ls.filter(([x])=>y.some(P=>P.key===x));return{data:w,count:I,side:zt,lights:A,habitat:m,locate:T,visits:h}}function Vs(l){let v=l*l,a=new Uint8ClampedArray(v*4),c=new Float32Array(v),y=7721,g=()=>(y=Math.imul(y,1664525)+1013904223>>>0,y/4294967296),A=14,M=16,w=Array.from({length:A*M},()=>[.14+.72*g(),.14+.72*g(),g()]);for(let T=0;T<l;T++)for(let m=0;m<l;m++){let h=(m+.5)/l*A,x=(T+.5)/l*M,P=Math.floor(h),F=Math.floor(x),z=1/0,O=1/0,U=0;for(let it=F-1;it<=F+1;it++)for(let W=P-1;W<=P+1;W++){let[q,ut,Et]=w[(W+A)%A+(it+M)%M*A],dt=(h-W-q)**2+(x-it-ut)**2;dt<z?(O=z,z=dt,U=Et):dt<O&&(O=dt)}let B=Math.sqrt(z),G=Math.sqrt(O)-B,Y=.49+.19*U,tt=Math.min(1,Math.max(0,Math.min(G*.61-.012,Y-B)*5.15)),ot=tt*(2-tt),ct=g()-.5,bt=T*l+m;c[bt]=.0017*ct+(.012+.012*U)*ot*(1-.77*z),a[bt*4]=128*(.69+ot*(.205+.405*U-.113*z)+.18*ct),a[bt*4+3]=255*(.96-ot*(.12+.21*U)+.054*ct)}let I=127*l/(2*2.56);for(let T=0;T<l;T++)for(let m=0;m<l;m++){let h=T*l+m;a[h*4+1]=128+(c[T*l+(m+1)%l]-c[T*l+(m+l-1)%l])*I,a[h*4+2]=128+(c[(T+1)%l*l+m]-c[(T+l-1)%l*l+m])*I}return new Uint8Array(a.buffer)}function pi(l,v){let a=l.createTexture(),c=v?128:256;l.bindTexture(l.TEXTURE_2D,a),l.texImage2D(l.TEXTURE_2D,0,l.RGBA8,c,c,0,l.RGBA,l.UNSIGNED_BYTE,Vs(c)),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR);let y=l.getExtension("EXT_texture_filter_anisotropic");return y&&l.texParameterf(l.TEXTURE_2D,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v?2:4,l.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),l.generateMipmap(l.TEXTURE_2D),a}var mi=`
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
`;var Je=6,bi=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,Tn=bi+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${Je}];
uniform vec2 lampGainId[${Je}];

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
`;function Hs(l){let v=[],a=0,c=(M,w,I)=>[Math.cos(M)*w,Math.sin(M)*w,I];function y(M,w,I,T){let m=w[0]-M[0],h=w[1]-M[1],x=w[2]-M[2],P=I[0]-M[0],F=I[1]-M[1],z=I[2]-M[2],O=h*z-x*F,U=x*P-m*z,B=m*F-h*P,G=Math.max(1e-8,Math.hypot(O,U,B));for(let Y of[M,w,I])v.push(...Y,O/G,U/G,B/G,T)}function g(M,w,I,T=0,m=10){for(let h=0;h<m;h++){let x=Math.PI*2*h/m+.33,P=Math.PI*2*(h+1)/m+.33,F=c(x,M,a),z=c(P,M,a),O=c(P,w,I),U=c(x,w,I);y(F,z,O,T),y(F,O,U,T)}a=I}a=-.24;let A=l?5.15:3.45;if(g(.178,.178,.12,1),g(.178,.122,.175),g(.122,.103,.55),g(.103,.117,.59,1),g(.117,.075,.66),g(.075,.049,A-.57),g(.052,.081,A-.52,1),g(.081,.071,A-.45),g(.071,.149,A-.27),l)g(.148,.173,A-.195,1),g(.173,.238,A-.073,2),g(.238,.21,A+.13,2),g(.21,.139,A+.216,2),g(.139,.337,A+.24),g(.337,.099,A+.37);else{g(.14,.221,A-.228,1,4),g(.221,.214,A-.2,0,4);let M=a;g(.207,.297,A+.218,2,4);for(let w=0;w<4;w++){let I=Math.PI*.5*w+.33,T=c(I-.075,.224,M),m=c(I+.075,.224,M),h=c(I+.058,.312,a),x=c(I-.058,.312,a);y(T,m,h,0),y(T,h,x,0)}g(.31,.323,A+.25,1,4),g(.323,.35,A+.272,0,4),g(.35,.073,A+.438,0,4)}return g(.082,.068,a+.068,1),g(.068,0,a+.103),new Float32Array(v)}var yi=`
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
`;function gi(l,v,a,{header:c,lens:y,skyVertex:g,shadowLight:A,depthFragment:M}){let w=new v(l,c+y+yi+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",M),I=new v(l,c+y+Ws,c+y+A+Ys),T=new v(l,c+y+Ks,c+Js),m=new v(l,g,c+bi+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),h=pi(l,a),x=new Map;function P(F){if(!x.has(F)){let z=Hs(F==="arc"),O=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,O),l.bufferData(l.ARRAY_BUFFER,z,l.STATIC_DRAW),x.set(F,{buffer:O,vertices:z.length/7})}return x.get(F)}return{compact:a,mesh:P,paving:h,depth:w,posts:I,glow:T,sky:m,dispose(){l.deleteTexture(h);for(let{buffer:F}of x.values())l.deleteBuffer(F);for(let F of[w,I,T,m])l.deleteProgram(F.program)}}}function vi(l,v,a){let c=l.createVertexArray(),y=l.createBuffer();if(l.bindVertexArray(c),v){l.bindBuffer(l.ARRAY_BUFFER,v.buffer);for(let g=0;g<3;g++)l.enableVertexAttribArray(g),l.vertexAttribPointer(g,g===2?1:3,l.FLOAT,!1,28,g*12)}return l.bindBuffer(l.ARRAY_BUFFER,y),l.bufferData(l.ARRAY_BUFFER,new Float32Array(a),l.STATIC_DRAW),l.enableVertexAttribArray(3),l.vertexAttribPointer(3,4,l.FLOAT,!1,16,0),l.vertexAttribDivisor(3,1),l.bindVertexArray(null),{draw(){l.bindVertexArray(c),l.drawArraysInstanced(l.TRIANGLES,0,v?.vertices??6,a.length/4),l.bindVertexArray(null)},dispose(){l.deleteVertexArray(c),l.deleteBuffer(y)}}}var En=class{constructor(v,a,c,y,g,A){this.gl=v,this.programs=a;let{data:M,count:w,side:I,lights:T,habitat:m,visits:h}=ui(c,y,g,A);this.visits=h,this.habitat=m,this.lights=T,this.barriers=T.filter(P=>!P.id).map(({x:P,y:F})=>[P,F,P,F,.15]),this.field=v.createTexture();let x=v.TEXTURE_2D_ARRAY;v.bindTexture(x,this.field),v.texImage3D(x,0,v.RGBA8,I,I,w,0,v.RGBA,v.UNSIGNED_BYTE,M),v.texParameteri(x,v.TEXTURE_MIN_FILTER,v.LINEAR),v.texParameteri(x,v.TEXTURE_MAG_FILTER,v.LINEAR),v.texParameteri(x,v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE),v.texParameteri(x,v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE),this.groups=new Map;for(let P of["lantern","arc"]){let F=T.filter(z=>z.type===P).flatMap(({x:z,y:O})=>[z,O,y.surface.level(z,O),0]);F.length&&this.groups.set(P,vi(v,a.mesh(P),F))}T.length&&(this.halo=vi(v,null,T.flatMap(({x:P,y:F,z,type:O})=>[P,F,z,+(O==="lantern")])))}pools=new Float32Array(Je*4);gains=new Float32Array(Je*2);prepare(v,a){if(this.night=a,this.active=0,!a||!this.lights.length)return;let[c,y,g]=v.eye,A=this.programs.compact?70:120,M=this.lights.map(w=>({...w,d:Math.hypot(c-w.x,y-w.y,g-w.z)})).filter(w=>w.d<A).sort((w,I)=>w.d-I.d).slice(0,this.programs.compact?4:Je);for(let w of M){let I=this.active++;this.pools.set([w.x,w.y,w.z,w.type==="lantern"?-w.row:w.row],I*4),this.gains.set([Math.min(1,(A-w.d)/(A*.32)),w.id??0],I*2)}}bind(v,a=!1){let c=this.gl;c.uniform1i(v.at("nocturne"),Number(this.night)),c.uniform1i(v.at("litCount"),this.active),this.active&&(c.uniform4fv(v.at("pools[0]"),this.pools),c.uniform2fv(v.at("lampGainId[0]"),this.gains)),c.activeTexture(c.TEXTURE8),c.bindTexture(c.TEXTURE_2D_ARRAY,this.field),c.uniform1i(v.at("blocks"),8),a&&v.sampler("roundStone",9,this.programs.paving)}draw(v,a,c=!1){if(!this.lights.length)return;let y=this.gl,g=c?this.programs.depth:this.programs.posts;g.use(v,a.centre,a.span),c||(y.uniform1i(g.at("nocturne"),Number(this.night)),g.sampler("shade",3,a.shadows.depth));for(let[A,M]of this.groups)c||y.uniform1i(g.at("electric"),+(A==="arc")),M.draw()}glow(v,a){if(!this.night||!this.halo)return;let c=this.gl;this.programs.glow.use(v,a.centre,a.span),c.depthMask(!1),c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE),this.halo.draw(),c.blendFunc(c.ONE,c.ZERO),c.disable(c.BLEND),c.depthMask(!0)}dispose(){this.gl.deleteTexture(this.field),this.halo?.dispose();for(let v of this.groups.values())v.dispose()}};function xi(l,v,a){let c=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(l),y=setTimeout(v,c?24e4:3e4),g;return c&&(g=setTimeout(v,6e4)),{received(A){!c||A<=0||(clearTimeout(g),g=setTimeout(v,3e4),a?.(A))},close(){clearTimeout(g),clearTimeout(y)}}}var Ai=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function ki(l){return Ai.has(l)}function Mi(l,v,a){for(let c=1;c*16<l.length;c++){let y=c*16;if(l[y+11]>2026||l[y+15]<=2026)continue;let g=l[y],A=l[y+1];if(g<-300||g>400||A<-270||A>350)continue;let M=v(c)[0];if(!(M!=="auto"&&!Ai.has(M)))for(let[w,I,T,m,h,x]of a){let P=g-w,F=A-I;if(Math.abs(P*T+F*m)<=h&&Math.abs(F*T-P*m)<=x){l[y+11]=l[y+15];break}}}}function te(l){if(!l)throw new Error("Invalid December 2026 geometry")}function Ei(l){let v=new DataView(l).getUint32(0,!0),a=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(l,4,v)));te(a.format==="YDW1"&&a.year===2026);for(let[A,M]of[[a.walks,6],[a.clearings,6],[a.barriers,5],[a.pools,5]])te(Array.isArray(A)&&A.length>0&&A.every(w=>w.length===M&&w.every(Number.isFinite)));te(a.walks.length===2&&a.walks.every(([,,A,M,w,I])=>Math.abs(A*A+M*M-1)<1e-4&&w>0&&I>0)),te(a.roads.length>0&&a.roads.every(A=>A.length===4&&A.every(Number.isFinite)));let c=4+Math.ceil(v/4)*4;function y(A){te(Number.isSafeInteger(A)&&A>=0&&c+A<=l.byteLength);let M=new Uint8Array(l,c,A);return c+=A,M}let g=a.models.map(([A,M,w,I,T])=>{te(M>0&&w>0&&w%3===0&&T>0&&[M,w,I,T].every(Number.isInteger));let m=y(M*16),h=y(w*4),x=y(I*20),P=y(T*24),F=new Uint32Array(l,h.byteOffset,w);return te(F.every(z=>z<M)),{name:A,vertices:m,indices:h,lights:x,poses:P,count:T}});return te(c===l.byteLength),{...a,models:g}}function Ti(l,v,a){let{vertices:c,indices:y}=l.models.find(m=>m.name==="linden"),g=new Float32Array(c.buffer,c.byteOffset,c.length/4),A=new Uint32Array(y.buffer,y.byteOffset,y.length/4),M=new Float32Array(A.length*4),w=new Uint8Array(M.buffer),I=0;for(let m=2;m<g.length;m+=4)I=Math.max(I,g[m]);let T=0;for(let m=0;m<A.length;m+=3){let h=4*A[m],x=4*A[m+1],P=4*A[m+2];if(a){let F=g[x]-g[h],z=g[x+1]-g[h+1],O=g[x+2]-g[h+2],U=g[P]-g[h],B=g[P+1]-g[h+1],G=g[P+2]-g[h+2];if(Math.hypot(z*G-O*B,O*U-F*G,F*B-z*U)<.095)continue}for(let F of[h,x,P]){for(let z=0;z<3;z++)M[T+z]=g[F+z]*v/I;w.set([89,68,61,10],4*(T+3)),T+=4}}return M.subarray(0,T)}var Qe=[-320,-320,768,704],Ze=[-2560,-1728,4608,4608];function wi(l,v,a,c){let y=c?Qe:Ze,g=c?2:1/3,A=document.createElement("canvas");A.width=y[2]*g,A.height=y[3]*g;let M=A.getContext("2d");M.fillStyle="#000",M.fillRect(0,0,A.width,A.height),M.setTransform(g,0,0,g,-y[0]*g,-y[1]*g),M.globalCompositeOperation="lighter";for(let[I,T,m,h,x]of v){let P=M.createRadialGradient(I,T,0,I,T,m),F=(h&16777215).toString(16).padStart(6,"0");for(let[z,O]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])P.addColorStop(z,"#"+F+Math.round(x*O*255).toString(16).padStart(2,"0"));M.fillStyle=P,M.fillRect(I-m,T-m,2*m,2*m)}if(c){M.globalCompositeOperation="destination-out";let I={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:T,poses:m}of c){let h=I[T];if(!h)continue;let x=new Float32Array(m.buffer,m.byteOffset,m.byteLength/4);for(let P=0;P<x.length;P+=6){let F=x[P+5]*h;M.save(),M.translate(x[P],x[P+1]),M.rotate(T==="digits"?Math.atan2(x[P+4],x[P+3])+Math.PI/2:-.43),T==="digits"?M.scale(3.9,.83):h<1.3&&(M.scale(1.7,.89),M.translate(F*.56,0));let z=F*1.52,O=M.createRadialGradient(0,0,0,0,0,z);O.addColorStop(0,"rgba(0,0,0,.68)"),O.addColorStop(.43,"rgba(0,0,0,.40)"),O.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=O,M.fillRect(-z,-z,z*2,z*2),M.restore()}}}let w=a(l,A);return A.width=A.height=1,w}var Fn=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${Qe[0]}.,${Qe[1]}.))/vec2(${Qe[2]}.,${Qe[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${Ze[0]}.,${Ze[1]}.))/vec2(${Ze[2]}.,${Ze[3]}.);
  return texture(streets,clamp(uv,vec2(.004),vec2(.996))).rgb;
}
vec3 spill(vec2 p){
  return min(vec3(1.),localLight(p).rgb+roadLight(p)*.83);
}
uniform vec4 cinemaAxis, merchantAxis, walkExtents;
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
`,tr=`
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
`,er=`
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
`,nr=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,Se=16711680,Rn=class{buffers=[];arrays=[];batches=[];constructor(v,a,{Pipeline:c,header:y,lens:g,air:A,paint:M,winterModels:w=[]}){this.gl=v;let[I,T]=a.walks;this.cinemaAxis=I.slice(0,4),this.merchantAxis=T.slice(0,4),this.walkExtents=[...I.slice(4),...T.slice(4)];let m=y+g+Qs;try{this.map=wi(v,a.pools,M,a.models);let h=new ArrayBuffer(a.roads.length*20),x=new Uint8Array(h),P=new Float32Array(h),F=a.roads.map(([z,O,U,B],G)=>{P.set([z,O,U+4.4,-8*B],G*5);let Y=G%9===1;return x.set(Y?[184,216,255,190]:[255,192,116,206],G*20+16),[z,O,18+B*13,Y?12641023:16763796,.41*B]});this.roads=wi(v,F,M),this.roadPoints=this.array(x,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=a.roads.length,v.bindVertexArray(null),this.solid=new c(v,m+Zs,y+g+A+Fn+tr),this.stars=new c(v,m+er,y+nr);for(let z of a.models){let{name:O,count:U,vertices:B,indices:G,lights:Y,poses:tt}=z,ot=this.buffer(tt),ct=this.array(B,ot,!1);this.buffer(G,v.ELEMENT_ARRAY_BUFFER);let bt=Y.length?this.array(Y,ot,!0):null,it=new Float32Array(B.buffer,B.byteOffset,B.length/4),W=0;for(let q=0;q<it.length;q+=4)W=Math.max(W,Math.hypot(it[q],it[q+1],it[q+2]));this.batches.push({name:O,feature:Se+1+w.indexOf(O),count:U,radius:W,instances:ot,poses:new Float32Array(tt.buffer,tt.byteOffset,tt.length/4),visible:new Float32Array(U*6),mesh:ct,points:bt,faces:G.length/4,bulbs:Y.length/20}),v.bindVertexArray(null)}}catch(h){throw this.dispose(),h}}buffer(v,a=this.gl.ARRAY_BUFFER){let c=this.gl,y=c.createBuffer();return te(y),this.buffers.push(y),c.bindBuffer(a,y),c.bufferData(a,v,c.STATIC_DRAW),y}array(v,a,c){let y=this.gl,g=y.createVertexArray();te(g),this.arrays.push(g),y.bindVertexArray(g),this.buffer(v);let A=(M,w,I,T,m)=>{y.enableVertexAttribArray(M),y.vertexAttribPointer(M,w,I,!1,T,m)};return A(0,3,y.FLOAT,c?20:16,0),A(1,4,y.UNSIGNED_BYTE,c?20:16,c?16:12),c&&A(4,1,y.FLOAT,20,12),y.bindBuffer(y.ARRAY_BUFFER,a),A(2,3,y.FLOAT,24,0),A(3,3,y.FLOAT,24,12),y.vertexAttribDivisor(2,1),y.vertexAttribDivisor(3,1),g}cull(v,a,c){let y=this.gl,g=y.drawingBufferHeight/(2*v.vertical);for(let A of this.batches){let{poses:M,visible:w,radius:I}=A,T=0;for(let m=0;m<M.length;m+=6){let h=(I+1)*M[m+5],x=a(v,M[m],M[m+1],M[m+2],h);!Number.isFinite(x)||h*g/x<(c?2.2:.67)||(w.set(M.subarray(m,m+6),T),T+=6)}A.count=T/6,T&&(y.bindBuffer(y.ARRAY_BUFFER,A.instances),y.bufferSubData(y.ARRAY_BUFFER,0,w,0,T))}}draw(v,a,c,y){let{gl:g,solid:A,stars:M}=this;a||this.cull(v,c,y),A.use(v,[0,0,0],1),A.sampler("lamps",5,this.map),A.sampler("streets",6,this.roads),g.uniform1i(A.at("december"),1),g.uniform1i(A.at("picking"),Number(a));for(let w of this.batches)w.count&&(g.uniform1i(A.at("rink"),+(w.name==="ice")),g.uniform1i(A.at("feature"),w.feature),g.bindVertexArray(w.mesh),g.drawElementsInstanced(g.TRIANGLES,w.faces,g.UNSIGNED_INT,0,w.count));if(!a){M.use(v,[0,0,0],1),g.uniform1f(M.at("height"),g.drawingBufferHeight),g.depthMask(!1),g.enable(g.BLEND),g.blendFunc(g.ONE,g.ONE);for(let w of this.batches)w.count&&w.points&&(g.bindVertexArray(w.points),g.drawArraysInstanced(g.POINTS,0,w.bulbs,w.count));v.eye[2]>52&&(g.bindVertexArray(this.roadPoints),g.drawArraysInstanced(g.POINTS,0,this.roadCount,1)),g.disable(g.BLEND),g.depthMask(!0)}g.bindVertexArray(null)}dispose(){let v=this.gl;for(let a of this.arrays)v.deleteVertexArray(a);for(let a of this.buffers)v.deleteBuffer(a);this.map&&v.deleteTexture(this.map),this.roads&&v.deleteTexture(this.roads),this.solid&&v.deleteProgram(this.solid.program),this.stars&&v.deleteProgram(this.stars.program)}};var In=[628,-492,316,440],de=2,Ri=l=>Math.max(0,Math.min(1,l));function so([l,v,a,c]){let y=document.createElement("canvas");y.width=a*de,y.height=c*de;let g=y.getContext("2d",{willReadFrequently:!0});return g.setTransform(de,0,0,de,-l*de,-v*de),g.lineJoin=g.lineCap="round",g}function Fi(l,v,a){let c=so(a);return c.drawImage(l,...v.origin,...v.grid.map(y=>(y-1)*v.cell)),c.getImageData(0,0,c.canvas.width,c.canvas.height).data}function Si(l,v,a,c,y,g,A){let[M,w,I,T]=g,m=so(g),h=so(g),{plan:x,forms:P,meta:F}=l,z=v.positions;function O(W){m.beginPath();for(let[q,ut]of W)m.lineTo(q,ut)}let U={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let W of v.gardens)for(let[q,ut]of x.gardens[W].plots)O(ut),m.fillStyle=U[q]?`rgb(${U[q]},0,0)`:"blue",m.fill();for(let W of v.gardens)for(let[,q,ut]of x.gardens[W].ways)O(ut),m.globalCompositeOperation="destination-over",m.strokeStyle="lime",m.lineWidth=q+2.6,m.stroke(),m.globalCompositeOperation="source-over",m.strokeStyle="blue",m.lineWidth=q+.5,m.stroke();let B=new Map;for(let W=1;W<=F.count;W++){let q=W*16;if(a<z[q+11]||a>=z[q+15])continue;let ut=z[q],Et=z[q+1],dt=c(W),Ft=dt[0],st=P.get(Ft);if(!st||dt[6]==="navigation"||Ft==="reed")continue;let Ct=st.radius*Math.max(z[q+4],z[q+5])+6;if(ut+Ct<M||ut-Ct>M+I||Et+Ct<w||Et-Ct>w+T)continue;if(["tree","garden","grove","avenue"].includes(dt[6])||["garden-lime","orchard-apple","garden-spruce"].includes(Ft)){let yt=Math.max(.35,z[q+4]*.24);h.fillStyle="rgba(0,255,0,.62)",h.beginPath(),h.arc(ut,Et,3+yt,0,7),h.fill(),m.fillStyle="blue",m.beginPath(),m.arc(ut,Et,yt,0,7),m.fill();continue}if(!B.has(Ft)){let yt=1/0,xt=1/0,Tt=-1/0,ne=-1/0,Gt=st.data;for(let Vt=0;Vt<Gt.length;Vt+=4)yt=Math.min(yt,Gt[Vt]),xt=Math.min(xt,Gt[Vt+1]),Tt=Math.max(Tt,Gt[Vt]),ne=Math.max(ne,Gt[Vt+1]);B.set(Ft,[yt,xt,Tt-yt,ne-xt])}let[ee,K,St,Xt]=B.get(Ft);if(St*z[q+4]>80||Xt*z[q+5]>80){m.save(),m.translate(ut,Et),m.rotate(z[q+3]),m.fillStyle=m.strokeStyle="blue",m.lineWidth=.6;let yt=st.data;for(let xt=0;xt<yt.length;xt+=12){m.beginPath();for(let Tt=xt;Tt<xt+12;Tt+=4)m.lineTo(yt[Tt]*z[q+4],yt[Tt+1]*z[q+5]);m.closePath(),m.fill(),m.stroke()}m.restore();continue}let Lt=(yt,xt,Tt)=>{yt.save(),yt.translate(ut,Et),yt.rotate(z[q+3]),yt.fillStyle=Tt,yt.fillRect(ee*z[q+4]-xt,K*z[q+5]-xt,St*z[q+4]+2*xt,Xt*z[q+5]+2*xt),yt.restore()};m.globalCompositeOperation="destination-over",Lt(m,1.1,"lime"),m.globalCompositeOperation="source-over",Lt(m,.28,"blue");let he={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[Ft];he&&Lt(h,5,`rgb(${he},0,0)`)}let G=m.canvas.width,Y=m.canvas.height,tt=m.getImageData(0,0,G,Y).data,ot=h.getImageData(0,0,G,Y).data,[ct,bt]=v.covers.map(W=>y.get(W)),it=W=>ct[W]+(bt[W]-ct[W])*v.blend;return(W,q)=>{let ut=Math.floor((W-M)*de),Et=Math.floor((q-w)*de);if(ut<0||ut>=G||Et<0||Et>=Y)return;let dt=4*(ut+Et*G);if(tt[dt+2])return;let Ft=A?.(W,q);if(Ft==="sealed")return;let st=v.surface.level(W,q);if(st<.28)return;let Ct=Ri(1-st/3),ee=ot[dt+1]/255,K=ot[dt]/255,St=Ft==="yard"?U.yard:tt[dt],Xt=tt[dt+1]/255,Lt=it(dt+1)-it(dt);if(!St&&(Lt<4||it(dt)>145))return;let he=.5+.24*Math.sin(.63*W+.26*q+Math.sin(q))+.17*Math.sin(1.43*q-.76*W)+.09*Math.cos(3*W+q),xt=K?"waste":St===120?"lawn":St===40||St===80?"garden":St||Xt?"yard":Ct>.1?"bank":"meadow",[Tt,ne,Gt]=or[xt],Vt=Gt*(.18+.82*he)*(1-.55*ee)*(1-.77*Xt)*(1-.94*K)*(St?1:Ri(Lt/14));return{type:xt,density:Vt,wet:Ct,wear:Xt,shade:ee,disturbed:K,low:Tt,high:ne,patch:he}}}var or={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function Ii(l,v,a){let c=Math.imul(l,73856093)^Math.imul(v,19349663)^Math.imul(a,83492791);return c=Math.imul(c^c>>>16,2146121005),c=Math.imul(c^c>>>15,2221713035),((c^c>>>16)>>>0)/4294967296}function ir({grid:l,origin:v,cell:a},c,y,g){let A=(y-v[0])/a,M=(g-v[1])/a,w=Math.floor(A)+l[0]*Math.floor(M),I=A%1,T=M%1,m=h=>Math.max(0,c[w+h]);return m(0)*(1-Math.max(I,T))+m(l[0]+1)*Math.min(I,T)+m(I>T?1:l[0])*Math.abs(I-T)}var sr=`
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
}`,rr=`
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
}`;function ar(){let l=document.createElement("canvas");l.width=l.height=64;let v=l.getContext("2d");for(let a=0;a<11;a++){let c=4+a*5.5,y=Ii(a,1,7)*29;v.beginPath(),v.moveTo(20+a*2,64),v.quadraticCurveTo(c,30,c,y),v.quadraticCurveTo(c+3,30,26+a*2,64),v.fill()}return l}var Rt=8,Sn=class{tiles=new Map;constructor(v,a,c,y,g,A){this.gl=v,this.program=a,this.habitat=y,this.meta=g,this.surface=A,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=c(v,ar())}tile(v,a){let c=v+","+a;if(this.tiles.has(c))return this.tiles.get(c);let y=this.gl,g=[],A=0,M=this.mobile?8:18;for(let m=0;m<M;m++){for(let h=0;h<Rt*Rt;h++){let x=v*Rt+h%Rt,P=a*Rt+Math.floor(h/Rt),F=ct=>Ii(x,P,m*7+ct),z=x+F(1),O=P+F(2),U=this.habitat(z,O);if(!U||F(3)>=U.density)continue;let B=ir(this.meta,this.surface.values,z,O);if(B<.22)continue;let G=U.type==="meadow"||U.type==="bank"||U.type==="waste",Y=F(4),tt=U.type==="bank"&&Y<.55?7:G&&Y<.018?6:G&&Y<.16?5:Y>.86?4:Math.floor(F(5)*4),ot=U.low+(U.high-U.low)*(.54*U.patch+.46*F(6));g.push(z,O,B-.012,ot,F(0),tt,U.wet,U.disturbed)}m===(this.mobile?1:3)&&(A=g.length/8)}let w=y.createVertexArray(),I=y.createBuffer();y.bindVertexArray(w),y.bindBuffer(y.ARRAY_BUFFER,I),y.bufferData(y.ARRAY_BUFFER,new Float32Array(g),y.STATIC_DRAW);for(let m=0;m<2;m++)y.enableVertexAttribArray(m),y.vertexAttribPointer(m,4,y.FLOAT,!1,32,m*16),y.vertexAttribDivisor(m,1);let T={vao:w,buffer:I,middle:A,count:g.length/8,tx:v,ty:a};return this.tiles.set(c,T),T}draw(v,a){let c=this.gl,y=this.program,[g,A]=this.ranges;y.use(v,a.centre,a.span),a.street.bind(y),y.sampler("shade",3,a.shadows.depth),y.sampler("blades",5,this.card),c.uniform1f(y.at("time"),performance.now()*.001),c.uniform2fv(y.at("ranges"),this.ranges);let[M,w]=v.eye,I=(m,h)=>Math.hypot((m+.5)*Rt-M,(h+.5)*Rt-w);for(let[m,h]of this.tiles)I(h.tx,h.ty)>A+18&&this.drop(m,h);let T=!1;for(let m=Math.floor((M-A)/Rt);m<=Math.floor((M+A)/Rt);m++)for(let h=Math.floor((w-A)/Rt);h<=Math.floor((w+A)/Rt);h++){let x=I(m,h);if(x>A+6)continue;let P=(m+.5)*Rt-M,F=(h+.5)*Rt-w,z=Math.abs(P*v.right[0]+F*v.right[1]),O=P*v.forward[0]+F*v.forward[1];if(Math.abs(v.forward[2])<.5&&z>v.horizontal*(O+12)+7)continue;let U=this.tile(m,h);U.count&&(c.bindVertexArray(U.vao),x<g+6&&(c.uniform1i(y.at("card"),0),c.drawArraysInstanced(c.TRIANGLES,0,this.mobile?108:180,U.count),T=!0),x>g*.68-6&&U.middle&&(c.uniform1i(y.at("card"),1),c.drawArraysInstanced(c.TRIANGLES,0,6,U.middle)))}return c.bindVertexArray(null),T}drop(v,a){this.gl.deleteBuffer(a.buffer),this.gl.deleteVertexArray(a.vao),this.tiles.delete(v)}dispose(){for(let[v,a]of this.tiles)this.drop(v,a);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function _i(l,v,a,c,y){return new l(v,a+c+y+sr,a+rr)}(()=>{var l;function v(t){l=t}function a(t){let e=document.getElementById(t);if(!e)throw new Error(`Missing element ${t}`);return e}var c=t=>a(t),y=t=>a(t),g=t=>a(t),A=t=>a(t),M=document.documentElement,w=(t,e,n)=>Math.max(e,Math.min(t,n)),I=t=>t.toLocaleString("ru-RU",{maximumFractionDigits:1}),T=(t,e)=>t.setAttribute("aria-pressed",String(e)),m=(t,e)=>{t.setAttribute("aria-label",e),t.title=e},h=JSON.parse(a("edition").textContent??""),x=h.calendar,P=x.length-1;function F(t,e,n){let o=document.createElement(t);return e!==void 0&&(o.textContent=e),n&&(o.className=n),o}function z(t){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("aria-hidden","true");let n=document.createElementNS(e.namespaceURI,"use");return n.setAttribute("href",`#i-${t}`),e.append(n),e}function O(t,e,n){let o=F("a",e);o.href=n,o.target="_blank",o.rel="noopener noreferrer",t.append(o)}function U(t,e){t.replaceChildren();for(let n of new Set(e)){let[o,i]=h.sources[n];O(t,o,i)}}function B(t){let e=0;for(let n=1;n<x.length;n++)Math.abs(x[n]-t)<Math.abs(x[e]-t)&&(e=n);return e}function G(t,e){t.max=String(P),t.value=String(e),t.setAttribute("aria-valuetext",`${String(x[e])} год`),t.style.setProperty("--fill",`${100*e/P}%`)}function Y(t,e){return`data:${e};base64,${a(`asset-${t}`).textContent}`}function tt(t){if(!Object.hasOwn(h.assets,t))throw new Error("Unknown asset");return h.offline?Y(t,t.endsWith(".webp")?"image/webp":t.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${h.path+t}?v=${h.assets[t].slice(0,16)}`}var ot=t=>tt(`model-${t}.webp`);function ct(t){let e=atob(t),n=new Uint8Array(e.length);for(let o=0;o<e.length;o++)n[o]=e.charCodeAt(o);return n.buffer}var bt=1024*1024;function it(t){if(!t)throw new Error("Damaged or missing asset")}async function W(t,e,n,o){let i=t.getReader(),s=[],r=0;try{for(;;){n.throwIfAborted();let{value:u,done:d}=await i.read();if(d)break;r+=u.byteLength,it(r<=e),o?.(u.byteLength),s.push(u)}}finally{await i.cancel()}let f=new Uint8Array(r),p=0;for(let u of s)f.set(u,p),p+=u.byteLength;return f.buffer}async function q(t,e,n){e.throwIfAborted(),it(Object.hasOwn(h.assets,t));let o=8*bt,i;if(h.offline){let f=a(`asset-${t}`).textContent;it(f&&f.length<=o*4/3),i=ct(f)}else{let f=await fetch(tt(t),{signal:e});it(f.ok&&f.body),i=await W(f.body,o,e,n)}let s=await crypto.subtle.digest("SHA-256",i);if(it(Array.from(new Uint8Array(s),f=>f.toString(16).padStart(2,"0")).join("")===h.assets[t]),e.throwIfAborted(),t.endsWith(".webp"))return i;let r=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return W(r,20*bt,e)}async function ut(t,e,n,o){n?.throwIfAborted();let i=new AbortController,s=()=>i.abort();n?.addEventListener("abort",s,{once:!0});let r=xi(e&&!h.offline?t:"",s,o);try{if(e)return await q(t,i.signal,r.received);let f;if(h.offline)f=new Blob([ct(a(`asset-${t}`).textContent??"")]).stream();else{let p=await fetch(tt(t),{signal:i.signal});if(!p.ok||!p.body)throw new Error("Unavailable resource");f=p.body}return await new Response(f.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}finally{r.close(),n?.removeEventListener("abort",s)}}function Et(t,e){return ut(t,!0,e)}function dt(t,e,n){let o=t==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(t),i=!!(h.city&&o&&crypto.subtle);return ut(t,i,e,n)}async function Ft(t){let e=await dt(t);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))}var st,Ct;function ee(){return Ct||(Ct=Ft("profiles.bin").then(t=>{if(t.objects.length!==h.count+1)throw new Error("Inconsistent index");for(let[e,n]of Object.entries(h.sites))if(t.objects[n.row]?.[0]!==e)throw new Error("Inconsistent object");for(let[e,n]of Object.entries(t.redirects))if(!t.objects[Number(e)]||!t.objects[n]||t.redirects[n])throw new Error("Inconsistent replacement");return st=t,t}).catch(t=>{throw Ct=void 0,t})),Ct}function K(t){let e=st.objects[t];if(!e)throw new Error("Unknown object");return e}function St(t){let e=K(t)[7];return e?st.groups[e]:[t]}function Xt(t,e){let n=K(t),o=st.gaps[t];return n[1]<=e&&e<n[2]&&!(o&&o[0]<=e&&e<o[1])}function Lt(t,e){if(!t)return;let n=x[e];return St(st.redirects[t]??t).find(o=>Xt(o,n))}function he(t,e){if(!h.city||h.count+t.length!==h.city.count)throw new Error("Unregistered city extension");if(st.objects.length!==h.city.count+1){if(st.objects.length!==h.count+1||Object.keys(e).some(n=>Object.hasOwn(st.houses,n)))throw new Error("Conflicting city extension");st={...st,objects:st.objects.concat(t),houses:{...st.houses,...e}}}}function yt(t){let e=new DataView(t);if(e.byteLength<32||e.getUint32(0,!0)!==827474265)throw new Error("Model header");let n=e.getUint32(4,!0),o=[8,12,16].map(p=>e.getFloat32(p,!0)),i=[20,24,28].map(p=>e.getFloat32(p,!0));if(![...o,...i].every(Number.isFinite)||Math.min(...i)<=0)throw new Error("Model dimensions");let s=(t.byteLength-32-8*n)/6;if(s<=0||s>12e5||s%3!==0||n<1||n>256)throw new Error("Model size");let r=[],f=32;for(let p=0;p<n;p++){let u=e.getUint32(f,!0);if(u===0||u%3!==0||f+8+u*6>t.byteLength)throw new Error("Material size");let d=e.getUint32(f+4,!0);r.push({rgbm:d,points:new Uint16Array(t,f+8,u*3)}),f+=8+u*6}if(f!==t.byteLength)throw new Error("Model length");return{count:s,origin:o,size:i,parts:r}}function xt(t,e){let{count:n,size:o,parts:i}=yt(t),s=Math.max(...o),r=new Float32Array(7*(n+6)),f=0;for(let{rgbm:p,points:u}of i)for(let d=0;d<u.length;d+=3){for(let b=0;b<3;b++)r[f++]=(u[d+b]/32767.5-1)*o[b]/s;for(let b=0;b<4;b++)r[f++]=(p>>>b*8&255)/255}for(let[p,u]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])r.set([p,u,-o[2]/s-.002,0,0,0,-1],f),f+=7;return{vertices:r,count:n,angle:e}}async function Tt(t){if(Object.hasOwn(st.houses,t)){let n=st.houses[t][9],o=await Ft(typeof n=="number"?`houses-${n}.bin`:n);if(!Object.hasOwn(o,t))throw new Error("Model missing from pack");return xt(ct(o[t]),-25)}let e=await dt(`mesh-${t}.bin`);return xt(e,h.models[t].view)}function ne(t){return[Math.sin(t.yaw),Math.cos(t.yaw),Math.sin(t.pitch),Math.cos(t.pitch)]}function Gt(t,e,n,o){let[i,s,r,f]=ne(o),p=t.vertices,u=1/0,d=-1/0,b=-1/0,R=1/0;for(let E=0;E<t.count*7;E+=7){let _=p[E],D=p[E+1],L=p[E+2],N=s*_-i*D,C=(i*_+s*D)*r+L*f;u=Math.min(u,N),d=Math.max(d,N),b=Math.max(b,C),R=Math.min(R,C)}let k=Math.min(.81*e/Math.max(.3,d-u),.78*n/Math.max(.38,b-R))*o.zoom;return[2*k/e,2*k/n,-(u+d)*k/e,-(R+b)*k/n]}var Vt=`#version 300 es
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
}`,Ci=`#version 300 es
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
}`;function Pi(t,e){function n(d){let b=e.createProgram();if(!b)throw new Error("Program");for(let[R,k]of[[e.VERTEX_SHADER,Vt],[e.FRAGMENT_SHADER,d]]){let E=e.createShader(R);if(!E)throw new Error("Shader");if(e.shaderSource(E,k),e.compileShader(E),!e.getShaderParameter(E,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(E)??"Shader");e.attachShader(b,E),e.deleteShader(E)}if(e.linkProgram(b),!e.getProgramParameter(b,e.LINK_STATUS))throw new Error("Could not link shaders");return{prog:b,basis:e.getUniformLocation(b,"basis"),scale:e.getUniformLocation(b,"scale"),pass:e.getUniformLocation(b,"shadowPass")}}let o=n(`#version 300 es
precision highp float;
void main(){}`),i=n(Ci),s=e.createFramebuffer(),r=e.createTexture(),f=e.createBuffer();if(!s||!r||!f)throw new Error("Graphics allocation");let p=Math.min(1536,e.getParameter(e.MAX_TEXTURE_SIZE));e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,p,p,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null);for(let d of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(e.TEXTURE_2D,d,e.LINEAR);for(let d of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,d,e.CLAMP_TO_EDGE);if(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,r,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.bindBuffer(e.ARRAY_BUFFER,f);for(let[d,b,R]of[[0,3,0],[1,4,12]])e.enableVertexAttribArray(d),e.vertexAttribPointer(d,b,e.FLOAT,!1,28,R);let u;return{kind:"webgl2",upload(d){u=d,e.bufferData(e.ARRAY_BUFFER,d.vertices,e.STATIC_DRAW)},render(d){let{width:b,height:R}=t,k=ne(d);e.bindTexture(e.TEXTURE_2D,null),e.useProgram(o.prog),e.uniform1i(o.pass,1),e.uniform4fv(o.basis,k),e.bindFramebuffer(e.FRAMEBUFFER,s),e.viewport(0,0,p,p),e.clear(e.DEPTH_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,u.count),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,r),e.useProgram(i.prog),e.uniform1i(i.pass,0),e.uniform4fv(i.basis,k),e.uniform4fv(i.scale,Gt(u,b,R,d)),e.viewport(0,0,b,R),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let E=d.pitch>0?u.count+6:u.count;e.drawArrays(e.TRIANGLES,0,E)}}}function ro(t){let e=t.getContext("2d");if(!e)throw new Error("Missing renderer");let n,o;return{kind:"canvas2d",upload(i){n=i,o=new Float32Array(3*i.count)},render(i){let[s,r,f,p]=ne(i),{width:u,height:d}=t,b=e.createImageData(u,d),R=new Float32Array(u*d).fill(1/0),[k,E,_,D]=Gt(n,u,d,i),L=n.vertices,N=o;for(let C=0,j=0;C<n.count*7;C+=7,j+=3){let V=s*L[C]+r*L[C+1];N[j]=(1+_+k*(r*L[C]-s*L[C+1]))*.5*u,N[j+1]=(1-D-E*(f*V+p*L[C+2]))*.5*d,N[j+2]=p*V-f*L[C+2]}for(let C=0,j=3;C<N.length;C+=9,j+=21){let V=N[C],Q=N[C+1],lt=N[C+2],at=N[C+3]-V,At=N[C+4]-Q,ft=N[C+5]-lt,S=N[C+6]-V,$=N[C+7]-Q,H=N[C+8]-lt,nt=at*$-At*S;if(Math.abs(nt)<.01)continue;let pt=Math.max(0,Math.floor(Math.min(V,N[C+3],N[C+6]))),Z=Math.min(u-1,Math.ceil(Math.max(V,N[C+3],N[C+6]))),mt=Math.max(0,Math.floor(Math.min(Q,N[C+4],N[C+7]))),vt=Math.min(d-1,Math.ceil(Math.max(Q,N[C+4],N[C+7]))),kt=(ft*$-At*H)/nt*k*u/2,ie=(at*H-ft*S)/nt*E*d/2,Te=255*(.66+.48*Math.max(0,(.59*kt+.61*ie+.53)/Math.sqrt(kt*kt+ie*ie+1))),wn=L[j]*Te,ye=L[j+1]*Te,ge=L[j+2]*Te;for(let le=mt;le<=vt;le++)for(let xe=pt;xe<=Z;xe++){let ai=xe+.5-V,ci=le+.5-Q,An=(ai*$-ci*S)/nt;if(An<0||An>1)continue;let eo=(at*ci-At*ai)/nt;if(eo<0||eo+An>1)continue;let Re=u*le+xe,li=lt+ft*An+H*eo;R[Re]<=li||(R[Re]=li,b.data[4*Re]=wn,b.data[4*Re+1]=ye,b.data[4*Re+2]=ge,b.data[4*Re+3]=255)}}e.putImageData(b,0,0)}}}var zi=class{surface=a("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=a("viewer");spin=a("spin");preview=g("still");chooser=a("viewer-choice");constructor(){c("closer").onclick=()=>this.scale(1.17),c("farther").onclick=()=>this.scale(1/1.17),c("initial").onclick=()=>this.reset(),c("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key)):this.show(!1)},c("district").onclick=()=>this.show(!0),c("places").onclick=()=>this.show(!0),a("place-note").textContent=h.places.caption,c("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(a("model-area")),this.bind()}bind(){let t=this.surface;t.onpointerdown=e=>{e.button===0&&(t.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}))},t.onpointermove=e=>{let n=this.pointers.get(e.pointerId);if(!n)return;let o={x:e.clientX,y:e.clientY};if(this.pointers.size===1)this.view.yaw+=(o.x-n.x)*.011,this.view.pitch=w(this.view.pitch+(o.y-n.y)*.009,-.18,1.53),this.requestDraw();else{let i=[...this.pointers.values()].find(s=>s!==n);i&&this.scale(Math.hypot(o.x-i.x,o.y-i.y)/Math.max(1,Math.hypot(n.x-i.x,n.y-i.y)))}this.pointers.set(e.pointerId,o)},t.onpointercancel=t.onpointerup=t.onlostpointercapture=e=>{this.pointers.delete(e.pointerId)},t.onwheel=e=>{e.preventDefault(),this.scale(Math.exp(-w(e.deltaY,-150,150)*.002))},t.onkeydown=e=>{if(e.key==="ArrowLeft")this.view.yaw-=.22;else if(e.key==="ArrowRight")this.view.yaw+=.22;else if(e.key==="ArrowDown")this.view.pitch=w(this.view.pitch+.14,-.18,1.53);else if(e.key==="ArrowUp")this.view.pitch=w(this.view.pitch-.14,-.18,1.53);else if(e.key==="+"||e.key==="=")this.scale(1.17);else if(e.key==="-")this.scale(1/1.17);else if(e.key==="Home")this.reset();else return;e.preventDefault(),this.requestDraw()},t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let t=this.surface.cloneNode(!1);this.surface.replaceWith(t),this.surface=t,this.bind(),this.engine=ro(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let t=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(t)try{this.engine=Pi(this.surface,t)}catch{this.fallback()}else this.engine=ro(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(t){this.view.zoom=w(this.view.zoom*t,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let t=this.surface,e=this.engine.kind==="webgl2"?28e5:134e4,n=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(e/(t.clientWidth*t.clientHeight))),o=Math.round(t.clientWidth*n),i=Math.round(t.clientHeight*n);t.width!==o&&(t.width=o),t.height!==i&&(t.height=i),this.engine.render(this.view),t.dataset.angle=this.view.yaw.toFixed(5),t.dataset.zoom=this.view.zoom.toFixed(3)}))}show(t){this.contextView=t;let e=t||!this.mesh;this.surface.hidden=e,a("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",e),this.preview.hidden=!e;let n=t&&h.places.entries.includes(this.key);this.container.classList.toggle("places",n),a("place-note").hidden=!n,n?(this.preview.src=tt("landmarks.webp"),this.preview.alt=h.places.alt,this.spin.textContent=""):t?(this.preview.src=tt(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(h.districts[this.key])} год`):(e&&(this.preview.alt="Модель на нейтральном фоне",h.models[this.key]?this.preview.src=ot(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),T(c("district"),t&&!n),T(c("places"),n),T(c("rotate"),!t)}failed=!1;async set(t){let e=++this.revision;this.key=t,this.mesh=void 0;let n=Object.hasOwn(h.districts,t),o=h.places.entries.includes(t);this.failed=!1,c("district").hidden=!n,c("places").hidden=!o,this.chooser.hidden=!n&&!o,this.preview.onerror=()=>{e===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(n&&this.contextView&&!this.container.classList.contains("places"));try{let i=await Tt(t);if(this.revision!==e)return;this.init().upload(i),this.mesh=i,this.surface.dataset.key=t,this.reset(),this.show(this.contextView)}catch{this.revision===e&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(t){this.container.classList.toggle("wide",t);for(let e of A("story").querySelectorAll(".top, .story-track, .locator, #story-text"))e.inert=t;m(c("screen"),t?"Свернуть модель":"Развернуть модель"),c("screen").replaceChildren(z(t?"close":"expand")),t&&c("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Ht=0,Wt=-1,oe=0,tn=0,we="",Ie=new zi,Nt=A("story"),ue=y("history"),_e=0;function ao(t){let e=x.findIndex(o=>o>=t[1]&&o<t[2]),n=e;if(e>=0)for(;n<P&&x[n+1]<t[2];)n++;return[e,n]}function _n(t,e){let[n,o]=ao(t);return n<0?e:w(e,n,o)}function Dn(){let t=mo();if(we)t.set("object",we);else if(Ht){let e=K(Ht)[0];t.set("object",h.sites[e]?e:String(Ht)),t.set("year",String(x[Wt]))}return t}function co(t){let e=a("related"),n=a("related-links");e.hidden=t.length===0,n.replaceChildren();for(let o of t){let i=F("button",h.models[o].name);i.dataset.target=o,i.append(z("right")),i.onclick=()=>{lo(o)},n.append(i)}}function lo(t,e=et[rt]){return Object.hasOwn(h.essays,t)?ho(t):De(h.sites[t].row,e,!0)}function fo(){A("directory").open&&A("directory").close(),a("share-state").replaceChildren(),c("share").hidden=h.offline,m(c("share"),"Скопировать ссылку"),ke("story"),a("notes").scrollTop=0,a("story-body").scrollTop=0}async function ho(t){let e=h.essays[t],n=Ce();l?.stop();try{if(await ee(),me!==n)return;++oe,clearTimeout(_e),Ht=0,tn=0,Wt=-1,we=t,Nt.classList.add("essay"),c("city-focus").hidden=!0,a("story-type").textContent=e.category,a("story-title").textContent=h.models[t].name,a("duration").textContent="Иллюстрация вне карты",a("fact").textContent=e.lead,a("dimensions").textContent="",a("approximation").textContent=e.note,a("phases").hidden=!0,a("phases").replaceChildren();let o=a("essay-text");o.replaceChildren(),o.hidden=!1;for(let[i,s]of e.sections)o.append(F("h3",i),F("p",s));co(e.related),a("accuracy").open=!0,U(a("references"),[...e.sections.flatMap(([,,i])=>i),...h.places.entries.includes(t)?h.places.references:[]]),fo(),ve(Dn()),Ie.set(t)}catch{if(me!==n)return;A("directory").open?a("count").textContent=Ae:po(Ae)}}function uo(t){we="",c("city-focus").hidden=!h.city,Nt.classList.remove("essay"),a("essay-text").hidden=!0,a("essay-text").replaceChildren();let e=K(t),n=e[0],o=h.models[n],[i,s,r]=Bi(e),f=h.sites[n]?"Архитектура и памятники":e[6]==="survey"?"По контуру карты":h.landscape[e[6]]?.[2]??Pn[e[6]][0];a("story-type").textContent=`${f} · № ${t}`,a("story-title").textContent=ze(e),co(h.related[n]??[]),a("fact").textContent=i,a("approximation").textContent=s,a("duration").textContent=`В модели ${go(e)}`,a("dimensions").textContent=o?`Габариты модели ${o.size.map(I).join(" × ")} м.`:"";let p=a("references");if(U(p,r),e[8]){let _={n:"node",r:"relation",w:"way"}[e[8][0]];_&&O(p,`Место на OpenStreetMap · ${e[8]}`,`https://www.openstreetmap.org/${_}/${e[8].slice(1)}`)}let u=a("phases");u.replaceChildren();let d=St(t);if(u.hidden=d.length<2,!u.hidden)for(let _ of d){let D=K(_),L=F("button",String(D[1]));m(L,`${ze(D)} · ${D[1]}`),T(L,t===_),L.onclick=()=>{De(_,B(D[1]),!0)},u.append(L)}let b=c("first"),R=c("last"),[k,E]=ao(e);b.hidden=k<0,R.hidden=E<0||E===k,b.hidden||(b.textContent=`Первый · ${x[k]}`),R.hidden||(R.textContent=`Последний · ${x[E]}`),b.onclick=()=>{pe(k)},R.onclick=()=>{pe(E)},tn=t,Ie.set(n)}function Cn(t){G(ue,t),c("prior").disabled=t<=0,c("following").disabled=t>=P}async function pe(t,e=Ht){if(!e||!Nt.open)return;clearTimeout(_e);let n=++oe,o=w(t,0,P),i=x[o];Cn(o);let s=Lt(e,o),r=s??e;c("city-focus").disabled=!0,a("visibility").textContent=`Карта ${i} года…`;try{let f=await l.inspect(r,o);if(n!==oe||!Nt.open)return;if(!f)throw new Error("Cannot display this date");c("city-focus").disabled=!1;let p=_n(K(r),o);if(a("city-focus-label").textContent=p===o?"Показать на 3D-карте":`Показать на 3D-карте · ${x[p]} год`,tn!==r&&uo(r),Ht=r,Wt=o,m(c("share"),"Скопировать ссылку"),a("share-state").textContent="",ve(Dn()),s)a("visibility").textContent=`${i} год · объект на 3D-карте`;else{let u=St(r),d=i<K(u[0])[1],b=i>=K(u[u.length-1])[2];a("visibility").textContent=d?`В ${i} году объекта ещё нет.`:b?`В ${i} году этого объекта уже нет.`:`В ${i} году на этом месте перерыв между постройками.`}}catch{if(n!==oe)return;a("visibility").textContent=Ae,Wt>=0&&Cn(Wt),c("city-focus").disabled=Wt<0}}async function De(t,e,n=!1){let o=Ce();l?.stop();try{if(await ee(),me!==o)return;t=st.redirects[t]??t;let i=K(t),s=e;if(s<0&&(s=et[rt]),n&&(s=_n(i,s)),me!==o)return;(!Nt.open||we)&&(Ht=t,Wt=s,uo(t)),fo(),await pe(s,t)}catch{if(me!==o)return;A("directory").open?a("count").textContent=Ae:po(Ae)}}function Li(t){c("city-focus").onclick=()=>{if(!Ht||Wt<0)return;let e=Ht,n=_n(K(e),Wt);Nt.addEventListener("close",()=>t(e,n),{once:!0}),Nt.close()},Nt.addEventListener("cancel",e=>{Ie.expanded()&&(e.preventDefault(),Ie.expand(!1))}),Nt.addEventListener("close",()=>{Nt.open||(l?.stop(),oe++,Ce(),clearTimeout(_e),Ie.close(),we="",Nt.classList.remove("essay"),Ht=0,tn=0,Wt=-1,ve())}),ue.oninput=()=>{let e=ue.valueAsNumber;oe++,l?.stop(),c("city-focus").disabled=!0,Cn(e),a("visibility").textContent=`Год ${x[e]}`,clearTimeout(_e),_e=window.setTimeout(()=>{pe(e)},90)},ue.onchange=()=>{pe(ue.valueAsNumber)},c("prior").onclick=()=>{pe(ue.valueAsNumber-1)},c("following").onclick=()=>{pe(ue.valueAsNumber+1)},c("share").onclick=async()=>{let e=oe,n=Dn(),o=location.origin+location.pathname+"#"+n.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(o),e!==oe)return;a("share-state").textContent="Ссылка на этот объект скопирована.",m(c("share"),"Ссылка скопирована")}catch{if(e!==oe)return;let i=a("share-state"),s=F("input");s.value=o,s.readOnly=!0,s.setAttribute("aria-label","Ссылка на объект"),i.replaceChildren(s),s.focus(),s.select()}}}var et={a:0,b:P},rt="b",me=0;function Ce(){return++me}function Pe(t,e,n){x.includes(t)&&x.includes(e)&&(et.a=B(t),et.b=B(e)),rt=n}var Ae="Не удалось загрузить данные. Попробуйте ещё раз.";function ke(t){l?.stop(),me++;let e=A(t);e.open||e.showModal()}function po(t){jt(t)}function mo(){let t=x[et.a],e=x[et.b],n=new URLSearchParams;return n.set("compare",`${t},${e}`),rt==="a"&&n.set("active","a"),l?.save(n),n}function ve(t=mo()){let e=`#${t.toString().replaceAll("%2C",",")}`;!h.offline&&location.hash!==e&&history.replaceState(null,"",e)}function vo(t){let e=h.timeline[0];for(let n of h.timeline){if(n[0]>t)break;e=n}return e}function bo(t){return l.choose(w(t,0,P))}function yo(){a("dates-side").textContent=`3D-карта · ${x[et[rt]]}`;let t=y("jump");t.value=String(x[et[rt]]),a("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let e=a("event-list");e.replaceChildren();let n;for(let[o,i]of h.timeline){let s=F("button");s.append(F("b",String(o)),F("span",i)),s.onclick=()=>{A("events").close(),bo(B(o))},o<=x[et[rt]]&&(n=s),e.append(s)}n?.setAttribute("aria-current","true"),ke("events"),a("events").querySelector(".dialog-body")?.scrollTo(0,0)}function Ni(){y("jump").oninput=()=>{let t=y("jump").valueAsNumber;a("nearest").textContent=Number.isFinite(t)&&t>=1010&&t<=2026?`Откроется карта ${x[B(t)]} года.`:"Выберите год с 1010 по 2026."},a("go").onsubmit=t=>{t.preventDefault();let e=B(y("jump").valueAsNumber);A("events").close(),bo(e)}}var Pn={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},ze=t=>st.houses[t[0]]?.[0]??(t[6]==="lyceum"?"Демидовский лицей":h.models[t[0]]?.name??"Объект"),go=t=>t[2]>2026?`с ${t[1]} года`:`${t[1]}–${t[2]-1}`,zn=t=>t.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),Ui=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),xo={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},Oi={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function ji(){let t=new Map;return st.objects.forEach((e,n)=>{!e||!Object.hasOwn(h.landscape,e[6])||(t.has(e[6])||t.set(e[6],[]),t.get(e[6]).push(n))}),t}function Bi(t){let e=t[0],n=st.houses[e],o=h.landscape[t[6]];if(o)return[o[2],o[3],o[4]];if(h.stories[e])return h.stories[e];if(n){let[,f,p,u,d,b,R,k,E]=n,_={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(d?k==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+p+(R?" по данным карты":" по оценке")+". Высота стен "+I(f)+" м"+(b?" по данным карты":" по расчёту")+". Крыша "+(_[u]??u)+(E?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",k]]}let[,i,s]=Pn[t[6]],r=t[6]==="tree"||t[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[i,r,s]}var en="sites",nn=36,Ln=0,wo=new Map;function qi(t,e){let n=wo.get(t);if(n)return n;let o=zn([ze(e),e[0],e[8],Pn[e[6]]?.[0],h.landscape[e[6]]?.[2],xo[e[0]],Oi[e[7]]].join(" "));return wo.set(t,o),o}function Ao(t,e,n,o){let i=F("button",void 0,"item");if(h.models[t]){let r=F("img");r.alt="",r.width=132,r.height=88,r.loading="lazy",r.src=ot(t),i.append(r)}else i.append(F("span",`№ ${o}`,"overline"));let s=F("span",e,"name");return s.append(F("small",n)),i.append(s,z("right")),i}function $i(t,e){if(typeof t=="string"){let i=Ao(t,h.models[t].name,h.essays[t].category);return i.dataset.essay=t,i.onclick=()=>{lo(t)},i}let n=K(t),o=Ao(n[0],ze(n),`${go(n)} · № ${t}`,t);return o.dataset.row=String(t),o.onclick=()=>{De(t,e,!0)},o}async function on(t=!0){let e=++Ln,n=et[rt],o=en,i=a("rows"),s=a("count");c("more").hidden=!0,t&&(nn=36,a("matches").scrollTop=0,i.replaceChildren());for(let r of document.querySelectorAll("[data-filter]"))T(r,r.dataset.filter===en);s.textContent="Открываем каталог…";try{await ee();let r=st;if(e!==Ln||!A("directory").open)return;let f=zn(y("search").value),p=f&&/^\d+$/.test(f)?Number(f):0,u=f.split(" ").filter(Boolean).map(C=>Ui.get(C)??C),d=C=>u.every(j=>C.includes(j)),b=[],R=C=>{if(r.redirects[C]){if(!p)return;C=r.redirects[C]}let j=r.objects[C];if(j&&!(o==="frame"&&!Xt(C,x[n]))&&!(p&&C!==(r.redirects[p]??p))){if(!p&&u.length){let V=qi(C,j);if(!d(V))return}b.push(C)}},k=u.length>0&&!p,E=(C,j)=>K(C)[1]-K(j)[1];if(o==="sites"&&!p){for(let{row:C}of Object.values(h.sites))R(C);if(u.length){let C=new Set;for(let[j,V]of ji())for(let Q of V){let lt=j+"/"+K(Q)[0];C.has(lt)||(C.add(lt),R(Q))}}k&&b.sort(E)}else if(p)R(p);else{for(let j=1;j<r.objects.length;j++)R(j);let C=j=>{let V=K(j);return h.sites[V[0]]?0:V[6]==="survey"?1:V[6]==="grove"?3:2};b.sort((j,V)=>{let Q=C(j);return Q-C(V)||(k&&Q===0?E(j,V):0)})}let _=o==="frame"||p?[]:Object.keys(h.essays).filter(C=>d(zn([h.models[C].name,h.essays[C].category,xo[C]].join(" ")))),D=k&&o==="sites"?[...b,..._]:[..._,...b],L=D.length;s.textContent=L?`Найдено ${I(L)}${o==="frame"&&n>=0?` · ${x[n]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let N=document.createDocumentFragment();for(let C of D.slice(0,nn))N.append($i(C,n));i.replaceChildren(N),c("more").hidden=L<=nn}catch{e===Ln&&(s.textContent=Ae)}}function ko(t=""){en="sites";let e=y("search");e.value=t,ke("directory"),on()}function Xi(){c("locate").onclick=()=>ko(),y("search").oninput=()=>{on()},c("more").onclick=()=>{nn+=36,on(!1)};for(let t of document.querySelectorAll("[data-filter]"))t.onclick=()=>{en=t.dataset.filter??"sites",on()}}var Nn=["map","walk","run","fly"],Mo=Nn.slice(1),Eo=6,To=1500;function It(t){return t.mode==="walk"||t.mode==="run"}function Ro(t,e=!1){return t.mode==="run"||e?5:2.9}var Le={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Un(t,e){return{...Le,tilt:t<e*.8?47:Le.tilt}}var Ne=Math.PI/180,sn=t=>Math.sin(Ne*t),rn=t=>Math.cos(Ne*t);function Ue(t,e){let[n,o]=e.origin,[i,s]=e.grid;return t.x=w(t.x,n+6,n+(i-1)*e.cell-6),t.y=w(t.y,o+6,o+(s-1)*e.cell-6),t.heading=(t.heading%360+540)%360-180,t.tilt=w(t.tilt,t.mode==="map"?12:-77,It(t)?74:90),t.distance=t.mode==="fly"?w(t.distance,Eo,To):w(t.distance,18,7200),t}function On(t,e,n=Le){let o=t?.split(",");if(!o||o.length!==6||!o.every(b=>/^-?\d{1,5}(\.\d{1,4})?$/.test(b)))return{...n};let[i,s,r,f,p,u]=o.map(Number),d=Nn[u];return d?Ue({x:i,y:s,distance:r,heading:f,tilt:p,mode:d},e):{...n}}function an(t){return[t.x,t.y,t.distance,t.heading,t.tilt,Nn.indexOf(t.mode)].map(e=>Math.round(e*100)/100).join(",")}function cn(t,e,n){let o=sn(t.heading),i=rn(t.heading),s=sn(t.tilt),r=rn(t.tilt),f=[o*r,i*r,-s],p=[i,-o,0],u=[o*s,i*s,r],d=t.mode==="map",b=d?t.distance:0,R=t.x-b*f[0],k=t.y-b*f[1],E=Math.max(0,e.level(t.x,t.y)),_=d?Math.max(E+Math.min(11,b*.09)+b*s,e.level(R,k)+2):E+(It(t)?1.72:t.distance),D=(d?.41:.57)*Math.max(1,Math.min(1.7,.87/n));return{eye:[R,k,_],right:p,up:u,forward:f,horizontal:D*n,vertical:D,near:d?Math.max(.35,b*.005):.14,far:15e3}}function Gi(t,e,n,o){let i=e-t.eye[0],s=n-t.eye[1],r=o-t.eye[2],f=u=>u[0]*i+u[1]*s+u[2]*r,p=f(t.forward);return{x:.5+f(t.right)/(2*p*t.horizontal),y:.5-f(t.up)/(2*p*t.vertical),depth:p}}function jn(t,e,n,o){let i=(n*2-1)*t.horizontal,s=(1-o*2)*t.vertical,r=t.forward.map((b,R)=>b+i*t.right[R]+s*t.up[R]);if(r[2]>-.1)return;let[f,p,u]=t.eye,d=-u/r[2];for(let b=0;b<4;b++)d=(Math.max(0,e.level(f+d*r[0],p+d*r[1]))-u)/r[2];if(!(d<=0||d>t.far))return{x:f+d*r[0],y:p+d*r[1]}}function be(t,e,n){let o=sn(t.heading),i=rn(t.heading);t.x+=e*i+n*o,t.y+=n*i-e*o}function Vi(t,e,n,o,i=.5,s=.5){let r=jn(cn(t,e,n),e,i,s);t.distance=w(t.distance*o,18,7200);let f=jn(cn(t,e,n),e,i,s);r&&f&&(t.x+=r.x-f.x,t.y+=r.y-f.y)}var Bn=new TextDecoder("utf-8",{fatal:!0});function J(t){if(!t)throw new Error("Повреждены данные 3D-карты")}function Hi(t,e){let n=new DataView(e).getUint32(0,!0);J(n%4===0&&n+4+4*t.count*(13+t.eras.length)===e.byteLength);let o=JSON.parse(Bn.decode(new Uint8Array(e,4,n))),i=new Float32Array(e,4+n);J(o.format===t.format&&i.every(Number.isFinite)&&o.binding.length===3&&o.binding[0]===h.world&&o.binding[1]===h.catalogue&&o.binding[2]===h.assets["profiles.bin"]&&o.dates.length===x.length&&o.extra.length+h.count===t.count&&Object.keys(o.houses).length+h.blocks===t.blocks);for(let[r,f,p,u,d]of o.dates){J(t.eras.includes(r)&&t.seasons.includes(f)&&t.seasons.includes(p)&&Number.isFinite(u)&&u>=0&&u<=1&&d.length<100);for(let[b,R,k]of d)J(Number.isInteger(b)&&b>0&&b<=h.count&&K(b)[6]==="navigation"&&Number.isFinite(R)&&Number.isFinite(k))}for(let r of o.extra){let[f,p,u]=r;J(r.length===11&&Number.isInteger(p)&&Number.isInteger(u)&&p>=1010&&p<u&&u<=2027&&(r[6]==="tree"&&f==="tilia"||r[6]==="survey"&&Object.hasOwn(o.houses,f)))}let s=new Set;for(let r of t.quarters){let f=o.quarters[r];J(f.length>0&&Object.hasOwn(h.assets,`city3d-tile-${r}.bin`));for(let p of f){J(Number.isInteger(p)&&p>0&&p<=t.count&&!s.has(p));let u=p<=h.count?K(p)[0]:o.extra[p-h.count-1][0];J(Object.hasOwn(st.houses,u)||Object.hasOwn(o.houses,u)&&o.houses[u][9]===`city3d-tile-${r}.bin`),s.add(p)}}return J(s.size===t.blocks),{plan:o,fields:i}}function Fo(t,e,n,o){let[i,s]=t.grid;J(n.byteLength===i*s*2);let r=new Int16Array(n),f=new Float32Array(r.length),p=0;for(let d=0;d<f.length;d++){p=(d%i===0?0:p)+r[d];let b=p*.01+(o?.values[d]??0);J(b>=-100&&b<=300),f[d]=b}return{era:e,values:f,level:(d,b)=>{let R=(d-t.origin[0])/t.cell,k=(b-t.origin[1])/t.cell;if(R<0||R>=i-1||k<0||k>=s-1)return-20;let E=Math.floor(R),_=Math.floor(k),D=_*i+E,L=R-E,N=k-_;return(f[D]*(1-L)+f[D+1]*L)*(1-N)+(f[D+i]*(1-L)+f[D+i+1]*L)*N}}}var Wi={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},Yi=[0,1,3,3,2,0];function ln(t,e,n=!1){let{count:o,origin:i,size:s,parts:r}=yt(t),f=new Float32Array(o*4),p=new Uint32Array(f.buffer),u=0;for(let{points:b,rgbm:R}of r){let k=e.get(R);J(k!==void 0);let E=n&&k===5;E&&J(b.length%18===0);let _=R&16777215|(E?11:k)<<24;for(let D=0;D<b.length;D+=3)f[u++]=i[0]+s[0]*(b[D]/65535),f[u++]=i[1]+s[1]*(b[D+1]/65535),f[u++]=i[2]+s[2]*(b[D+2]/65535),p[u++]=E?_|Yi[D/3%6]<<28:_}let d=Math.hypot(...i.map((b,R)=>Math.max(Math.abs(b),Math.abs(b+s[R]))));return J(d>0&&d<2e3),{data:f,radius:d,top:i[2]+s[2],bottom:i[2]}}function So(t,e){let n=e.reduce((s,r)=>s+(t.get(K(r)[0])?.data.length??0)/4,0),o=new Float32Array(n*5),i=0;for(let s of e){let r=t.get(K(s)[0]);J(r);for(let f=0;f<r.data.length;f+=4)o[i++]=r.data[f],o[i++]=r.data[f+1],o[i++]=r.data[f+2],o[i++]=r.data[f+3],o[i++]=s}return o}var Ki=class Di{constructor(e,n,o,i,s){this.meta=e,this.plan=n,this.fields=o,this.base=i;for(let[u,d]of Object.entries(n.palette)){J(/^[0-9a-f]{8}$/.test(u));let b=u.match(/../g)??[];this.palette.set(Number.parseInt(b.reverse().join(""),16),Wi[d]??0)}let{base:r,overview:f}=JSON.parse(Bn.decode(s)),p=new Map;for(let u=1;u<=e.count;u++){let d=u>h.count?n.extra[u-h.count-1][0]:K(u)[0];if(this.forms.has(d)||(J(Object.hasOwn(r,d)),this.forms.set(d,ln(ct(r[d]),this.palette))),st.redirects[u]||Object.hasOwn(st.houses,d)||Object.hasOwn(n.houses,d))continue;let b=p.get(d)??[];b.push(u),p.set(d,b)}for(let[u,d]of p){let b=this.forms.get(u);J(b&&Object.hasOwn(h.assets,`mesh-${u}.bin`)),this.groups.push({key:u,rows:d,form:b,coarse:Object.hasOwn(f,u)?ln(ct(f[u]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(u)||["tree","garden","grove","avenue"].includes(K(d[0])[6])})}this.tiles=new Map(e.quarters.map(u=>[u,n.quarters[u]])),J(Object.keys(r).length===this.forms.size&&Object.keys(f).every(u=>p.has(u))),he(n.extra,n.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(e,n){let o=h.city;J(o?.format==="Y3D1"&&o.grid.every(d=>Number.isInteger(d)&&d>1&&d<=4096)&&o.count>=h.count&&o.count<=1e5&&o.cell>0&&o.cell<=20);let i=o.eras[o.eras.length-1],[s,r,f]=await Promise.all([dt("city3d-layout.bin",e,n),dt("city3d-forms.bin",e,n),dt(`city3d-land-${i}.bin`,e,n),ee()]);e.throwIfAborted();let{plan:p,fields:u}=Hi(o,s);return new Di(o,p,u,Fo(o,i,f),r)}async detail(e,n){let o=await dt(e,n);if(e.startsWith("mesh-"))return ln(o,this.palette).data;let i=Number(e.slice(12,-4)),s=this.tiles.get(i),r=JSON.parse(Bn.decode(o));J(s&&Object.keys(r).length===s.length);let f=new Map;for(let p of s){let u=K(p)[0];J(Object.hasOwn(r,u)),f.set(u,ln(ct(r[u]),this.palette,!0))}return So(f,s)}epoch(e,n,o){let[i,s,r,f,p]=this.plan.dates[e];J(i===n.era);let u=this.meta.count,d=this.fields,b=this.meta.eras.indexOf(i)+13,R=new Float32Array(Math.ceil((u+1)/256)*4096);for(let E=0;E<u;E++){let _=E+1,D=K(_),L=_*16;R[L]=d[E],R[L+1]=d[u+E],R[L+2]=d[b*u+E],R[L+3]=d[2*u+E];for(let N=0;N<3;N++)R[L+4+N]=d[(3+N)*u+E],R[L+8+N]=d[(6+N)*u+E],R[L+12+N]=d[(9+N)*u+E];R[L+7]=d[12*u+E],R[L+11]=st.redirects[_]||!Xt(_,x[e])?D[2]:D[1],R[L+15]=D[2]}for(let[E,_]of this.plan.growth){let D=_[e];if(D)for(let L=4;L<=6;L++)R[E*16+L]*=D}for(let[E,_,D]of p)R[E*16]=_,R[E*16+1]=D;o&&Mi(R,K,o.clearings);let k=Do(x[e]);return{index:e,surface:n,covers:[s,r],blend:f,positions:R,gardens:k,gardenKey:k.join("/"),december:o}}async prepare(e,n,o){let i=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let f of n)i.set(f.surface.era,Promise.resolve(f.surface));let s=new Map;for(let f of new Set(e)){let p=n.find(R=>R.index===f);if(p){s.set(f,Promise.resolve(p));continue}let u=this.plan.dates[f][0],d=i.get(u)??dt(`city3d-land-${u}.bin`,o).then(R=>Fo(this.meta,u,R,this.base));i.set(u,d);let b=x[f]===2026?dt("city3d-december.bin",o).then(Ei):void 0;s.set(f,Promise.all([d,b]).then(([R,k])=>this.epoch(f,R,k)))}let r=new Map(await Promise.all(Array.from(s,async([f,p])=>[f,await p])));return e.map(f=>{let p=r.get(f);return J(p),p})}};function Io([t,e]){return{x:(t.x+e.x)/2,y:(t.y+e.y)/2,span:Math.max(3,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x)}}function Oe(t){t.mode!=="map"&&(t.distance=t.mode==="fly"?Math.max(100,t.distance*1.6):Math.min(t.distance,260),t.mode="map",t.tilt=42)}function Ji(t,e){let n=new Set,o=new Map,i=a("city-stick"),s=a("city-pins"),r=i.querySelector("span"),f={x:0,y:0},p=0,u=0,d,b=!1,R=0;function k(S){let $=e.current();if(!$||!h.city)return;let H=$.display.view,nt=H.mode;S(H),nt!=="map"&&H.mode==="map"&&at(),Ue(H,h.city),e.move()}function E(S,$){let H=e.current();if(!H)return;let{display:nt,renderer:pt}=H;k(Z=>{if(Z.mode==="fly"){Z.distance/=S;return}if(It(Z)){S>1?Oe(Z):H.streets?.move(Z,0,.45*Ro(Z));return}let mt=t.getBoundingClientRect(),vt=nt.layout==="side"?2:1,kt=$?($.x-mt.left)/mt.width*vt:.5,ie=$?($.y-mt.top)/mt.height:.5;Vi(Z,pt.surface(),mt.width/mt.height/vt,S,kt-Math.floor(kt),ie)})}function _(S,$){let H=e.current();if(!H)return;let{renderer:nt,display:pt}=H,Z=t.getBoundingClientRect(),mt=Z.width/(pt.layout==="side"?2:1);k(vt=>{let kt=$.x-S.x,ie=$.y-S.y;if(vt.mode!=="map"||b){vt.heading+=kt*(vt.mode==="map"?.28:-.25),vt.tilt-=ie*.2;return}let to=nt.surface(),Te=cn(vt,to,mt/Z.height),wn=xe=>jn(Te,to,(xe.x-Z.left)/mt-R,(xe.y-Z.top)/Z.height),ye=wn(S),ge=wn($),le=2*Te.vertical*vt.distance/Z.height;ye&&ge&&Math.hypot(ye.x-ge.x,ye.y-ge.y)<Math.max(12,le*Math.hypot(kt,ie)*9)?(vt.x+=ye.x-ge.x,vt.y+=ye.y-ge.y):be(vt,-kt*le,ie*le/Math.max(.22,Math.sin(Ne*vt.tilt)))})}t.oncontextmenu=s.oncontextmenu=S=>S.preventDefault(),t.onpointerdown=s.onpointerdown=S=>{if(!e.current()||S.button>2||o.size>=2)return;let $=S.target instanceof HTMLButtonElement?S.target:void 0;if($&&S.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(S.pointerId),o.set(S.pointerId,{x:S.clientX,y:S.clientY}),o.size>1){d=void 0;return}b=S.button!==0||S.shiftKey,R=e.current()?.display.layout==="side"&&S.clientX-t.getBoundingClientRect().left>=t.clientWidth/2?1:0,d=b?void 0:{x:S.clientX,y:S.clientY,pin:$}},t.onpointermove=S=>{let $=o.get(S.pointerId);if(!$)return;let H={x:S.clientX,y:S.clientY};if(d&&Math.hypot(d.x-H.x,d.y-H.y)<5)return;d=void 0;let nt=o.size===2?Io([...o.values()]):void 0;if(o.set(S.pointerId,H),!nt)return _($,H);let pt=Io([...o.values()]),Z=e.current();Z&&!It(Z.display.view)&&E(nt.span/pt.span,pt),k(mt=>{mt.heading+=(nt.angle-pt.angle)/Ne,mt.tilt-=(pt.y-nt.y)*.25})},t.onpointerup=S=>{let $=o.has(S.pointerId)&&o.size===1?d:void 0;if(o.delete(S.pointerId),d=void 0,$){if($.pin)return $.pin.click();let H=t.getBoundingClientRect();e.pick((S.clientX-H.left)/H.width,(S.clientY-H.top)/H.height)}},t.onpointercancel=t.onlostpointercapture=S=>{o.delete(S.pointerId),d=void 0},t.onwheel=s.onwheel=S=>{if(!e.current()||S.ctrlKey&&S.deltaMode!==0)return;S.preventDefault();let $=S.deltaMode===0?1:S.deltaMode===1?17:240;E(Math.exp(w(S.deltaY*$*.0017,-.54,.54)),{x:S.clientX,y:S.clientY})};let D=()=>k(S=>{Oe(S),S.tilt=S.tilt>=89.99?Un(t.clientWidth,t.clientHeight).tilt:90}),L=()=>k(S=>{S.heading=0}),N=()=>k(S=>Object.assign(S,Un(t.clientWidth,t.clientHeight)));c("city-in").onclick=()=>E(.7),c("city-out").onclick=()=>E(1/.7),c("city-plan").onclick=D,c("city-north").onclick=L,c("city-reset").onclick=N,c("city-left").onclick=()=>k(S=>{S.heading-=22.5}),c("city-right").onclick=()=>k(S=>{S.heading+=22.5}),c("city-up").onclick=()=>k(S=>{S.tilt-=12}),c("city-down").onclick=()=>k(S=>{S.tilt+=12});for(let S of Mo)c(`city-${S}`).onclick=()=>e.travel(S);let C=(...S)=>Number(S.some($=>n.has($)));function j(S){let $=e.current();if(!$)return;let H=f.x+C("KeyD","ArrowRight")-C("KeyA","ArrowLeft"),nt=f.y+C("KeyW","ArrowUp")-C("KeyS","ArrowDown"),pt=S/Math.max(1,Math.hypot(H,nt));k(Z=>{if(Z.heading+=(C("KeyE")-C("KeyQ"))*68*S,Z.tilt+=(C("KeyF")-C("KeyR"))*46*S,It(Z)){let mt=Ro(Z,C("ShiftLeft","ShiftRight"));$.streets?.move(Z,H*pt*mt,nt*pt*mt)}else if(Z.mode==="fly"){let mt=C("PageUp")-C("PageDown");Z.distance*=Math.exp(mt*S);let vt=w(Z.distance*.55,12,240);be(Z,H*pt*vt,nt*pt*vt)}else be(Z,H*Z.distance*.46*pt,nt*Z.distance*.46*pt)})}function V(S){if(p=0,!e.current()||document.querySelector("dialog[open]"))return at();!f.x&&!f.y&&!ft.some($=>n.has($))||(j(w((S-u)/1e3,0,.12)),u=S,p=requestAnimationFrame(V))}function Q(){p||(u=performance.now(),j(.04),p=requestAnimationFrame(V))}function lt(){f={x:0,y:0},r&&(r.style.transform="")}function at(){n.clear(),o.clear(),d=void 0,lt(),cancelAnimationFrame(p),p=0}function At(S){if(!i.hasPointerCapture(S.pointerId))return;let $=i.getBoundingClientRect(),H=S.clientX-$.x-$.width*.5,nt=S.clientY-$.y-$.height*.5,pt=Math.max(26,Math.hypot(H,nt));f={x:H/pt,y:-nt/pt},r&&(r.style.transform=`translate(${f.x*26}px,${-f.y*26}px)`),Q()}i.onpointerdown=S=>{i.setPointerCapture(S.pointerId),At(S)},i.onpointermove=At,i.onpointerup=i.onpointercancel=i.onlostpointercapture=lt;let ft=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",S=>{if(document.querySelector("dialog[open]")||S.defaultPrevented||S.metaKey||S.ctrlKey||S.altKey||a("city").hidden)return;let $=e.current()?.display.view;if(S.key==="Escape")$&&$.mode!=="map"?e.travel("map"):e.exit();else{if(!$||S.target instanceof HTMLInputElement)return;if(ft.includes(S.code)){if((S.code==="PageUp"||S.code==="PageDown")&&$.mode!=="fly")return;if(n.has(S.code))return S.preventDefault();n.add(S.code),Q()}else if(S.code==="ShiftLeft"||S.code==="ShiftRight"){It($)&&n.add(S.code);return}else if(S.code==="KeyN")L();else if(S.code==="KeyT")D();else if(S.code==="Digit0")N();else if(S.key==="+"||S.key==="="||S.code==="NumpadAdd")E(.8);else if(S.key==="-"||S.code==="NumpadSubtract")E(1.25);else if(S.key==="Enter"&&S.target===t)e.pick(.5,.5);else return}S.preventDefault()}),window.addEventListener("keyup",S=>n.delete(S.code)),window.addEventListener("blur",at),at}var _o=["a","b"],Qi=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function Do(t){return Object.keys(h.landscape).filter(e=>{let[n,o]=h.landscape[e];return n<=t&&t<o})}let Co=Object.entries(h.december).filter(([,t])=>t.model),Po=Co.map(([,t])=>t.model),Zi=new Map(Object.entries(h.december).map(([t,e])=>[e.camera.join(","),t]));function qn(t,e){let n=On(h.december[t].camera.join(","),h.city),o=gt.clientWidth/Math.max(1,gt.clientHeight)/(e==="side"?2:1);if(t==="square"&&o<1.39){let i=.41*o*w(.87/o,1,1.7);n.distance=Math.max(n.distance,76/i),n.x+=6,n.y-=8}else if(t==="firebird"&&o<.47){let i=w(5.55/(.9689999999999999*o)-13,0,17);n.x-=i*sn(n.heading),n.y-=i*rn(n.heading),n.tilt=-Math.atan(1.55/(13+i))/Ne}return Ue(n,h.city)}function zo(t,e){let n=an(t);return Zi.get(n)??["square","firebird"].find(o=>an(qn(o,e))===n)}function $n(t){let e=a("winter-selection"),n=h.december[t];if(e.hidden=!n?.model,e.replaceChildren(),e.hidden)return;let o=F("button",n.title);m(o,"Подойти к скульптуре · "+n.title),o.append(z("right")),o.onclick=()=>a("winter-stops").querySelector('[data-winter-look="'+t+'"]').click(),e.append(o,F("p",n.note))}function ts(t,e){let n=a("winter-tours"),o={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова"},i=d=>()=>{x[et[rt]]===2026&&(Bt(),A("city-spots").close(),t(qn(d,X.layout)),gt.focus({preventScroll:!0}))};for(let[d,b]of Object.entries(h.december)){if(b.parent)continue;let R=F("button",o[d]);R.dataset.winter=d,m(R,o[d]+" · "+b.title+" · декабрь 2026 года"),R.onclick=i(d),n.append(R);let k=F("button",b.title);k.append(z("right")),k.onclick=i(d);let E=F("section");E.append(k,F("p",b.note));let _=F("div");_.className="winter-looks";for(let[D,L]of Object.entries(h.december)){if(L.parent!==d)continue;let N=F("button",L.title);N.prepend(z("place")),N.dataset.winterLook=D,N.title=L.note,m(N,L.title+" · "+L.note),N.onclick=i(D),_.append(N)}_.childElementCount&&E.append(_),a("winter-stops").append(E)}U(a("winter-sources"),vo(2026)[3]);for(let[d,b,R,k,E,_]of Qi){let D=F("button",d);D.prepend(z("place")),D.append(z("right")),D.onclick=()=>{A("city-spots").close(),t({...Le,x:b,y:R,distance:k,heading:E,tilt:_})},a("city-stops").append(D)}c("city-places").onclick=()=>{let d=x[et[rt]];a("winter-places").hidden=d!==2026,a("winter-notes").open=!1,$n(d===2026?zo(X.view,X.layout):void 0);let b=a("street-places"),R=ht?.epochs.find(D=>x[D.index]===d),k=ht?.layers.get(R)?.street?.visits??[];b.hidden=!k.length,b.querySelector("details").open=!1,a("street-heading").textContent="Улицы на уровне глаз · "+d;let E=a("street-stops");E.replaceChildren();for(let[D,L,N,C,j,V]of k){let Q=F("button",L);Q.dataset.street=D,Q.prepend(z("walk")),Q.append(z("right")),Q.onclick=()=>{Bt(),A("city-spots").close(),t({x:N,y:C,distance:60,heading:j,tilt:V,mode:"walk"},!0),gt.focus({preventScroll:!0})},E.append(Q)}a("garden-heading").textContent="Сады и улицы · "+d;let _=a("garden-stops");_.replaceChildren();for(let D of Do(d)){let[,,L,N]=h.landscape[D],C=F("button",L);C.title=N,C.dataset.garden=D,C.append(z("right")),C.onclick=()=>{A("city-spots").close(),t(On(h.gardenFocus[D].camera.join(","),h.city))};let j=F("section");j.dataset.area=D;let V=F("details");V.append(F("summary","История и источники"),F("p",N));let Q=F("div",void 0,"links");if(U(Q,h.landscape[D][4]),V.append(Q),h.gardenFocus[D].walk){let lt=F("a","Прогулка по Стрелке · "+d);lt.href="/yaroslavl-walk#garden="+D+"&year="+d,V.append(lt)}j.append(C,V),_.append(j)}ke("city-spots"),a("city-options").scrollTop=0};for(let d of[1010,1250,1500,1700,1800,1900,2026]){let b=F("span",String(d));b.style.left=`${100*B(d)/P}%`,a("city-ticks").append(b)}let s=a("city-seam"),r=d=>{let b=w(d,0,100);s.setAttribute("aria-valuenow",String(Math.round(b))),s.style.setProperty("--divide",`${b}%`),e(b)},f=()=>Number(s.getAttribute("aria-valuenow")),p=0,u=0;s.onpointerdown=d=>{s.setPointerCapture(d.pointerId),p=d.clientX,u=f()},s.onpointermove=d=>{s.hasPointerCapture(d.pointerId)&&r(u+100*(d.clientX-p)/a("city-map").clientWidth)},s.onkeydown=d=>{if(d.key==="ArrowLeft")r(f()-3);else if(d.key==="ArrowRight")r(f()+3);else if(d.key==="Home")r(0);else if(d.key==="End")r(100);else return;d.preventDefault(),d.stopPropagation()}}function fn(t,e){let{layout:n,active:o}=t;a("city").dataset.layout=n;let i=c("city-night");i.hidden=n==="one"?x[et[o]]===2026:_o.every(f=>x[et[f]]===2026),T(i,!!t.night);for(let f of["one","side","curtain"])T(c(`city-${f}`),n===f);for(let f of _o){let p=c(`city-${f}`);p.hidden=n==="one"&&f!==o,T(p,f===o);let u=p.querySelector("span"),d=p.querySelector("strong");u&&(u.textContent=n==="one"?"Год":f==="a"?"Слева":"Справа");let b=f===o?e:et[f];d&&(d.textContent=String(x[b])),m(p,(n==="one"?"Выбрать дату":f==="a"?"Год слева":"Год справа")+" · "+x[b])}G(y("city-year"),e),c("city-prev").disabled=e<=0,c("city-next").disabled=e>=P;let[,s,r]=vo(x[e]);a("winter-tours").hidden=x[e]!==2026||x[et[o]]!==2026,a("city-era").textContent=s,m(c("city-dates"),`Ключевые даты · ${s}. ${r}`)}function es(t,e){let{view:n,layout:o,split:i}=t;if(!a("winter-tours").hidden){let k=zo(n,o),E=h.december[k]?.parent??k;for(let _ of a("winter-tours").querySelectorAll("button"))_.dataset.winter===E?_.setAttribute("aria-current","location"):_.removeAttribute("aria-current")}let s=c("city-north").querySelector("svg");s&&(s.style.transform=`rotate(${-n.heading}deg)`);let r=n.mode==="map",f=n.mode==="fly";T(c("city-plan"),r&&n.tilt===90);for(let k of Mo)T(c(`city-${k}`),n.mode===k);a("city-stick").hidden=r;let p=c("city-in"),u=c("city-out"),d=a("city-altitude");if(d.hidden===f&&(d.hidden=!f,p.replaceChildren(z(f?"altitude":"add")),u.replaceChildren(z(f?"altitude":"less")),m(p,f?"Подняться (+ или Page Up)":"Приблизить карту"),m(u,f?"Снизиться (− или Page Down)":"Отдалить карту")),f){let k=`${Math.round(n.distance)} м`;d.textContent!==k&&(d.textContent=k)}p.disabled=f?n.distance>=To:!r||n.distance<=18,u.disabled=f?n.distance<=Eo:r&&n.distance>=7200;let b=a("city-metre");if(b.hidden=!r,r){let k=e.frame(t).vertical*2*n.distance/Math.max(1,e.canvas.clientHeight),E=10**Math.floor(Math.log10(k*90)),_=E*([5,2,1].find(D=>D*E<=90*k)??1);b.style.width=`${_/k}px`,b.textContent=_>=1e3?`${I(_/1e3)} км`:`${I(_)} м`}let R=a("city-seam");R.hidden=o==="one",R.tabIndex=o==="curtain"?0:-1,R.setAttribute("aria-hidden",String(o!=="curtain")),R.setAttribute("aria-valuenow",String(Math.round(i))),R.setAttribute("aria-valuetext",`${Math.round(i)}% слева`),R.style.setProperty("--divide",`${o==="side"?50:i}%`)}var ns=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function os(t,e,n,o){let i=a("city-pins"),{layout:s,view:r,active:f,split:p}=t;if(i.hidden||r.mode!=="map"||r.tilt<24||r.distance<225){i.replaceChildren();return}let u=n.frame(t),d=n.canvas.clientWidth,b=n.canvas.clientHeight,R=c("city-names").getBoundingClientRect().right,k=d<600?3:6,E=[];for(let[D,L]of n.epochs.entries()){let N=x[L.index],C=L.positions,j=s==="one"?f:D===0?"a":"b",V=s==="side"?d/2:d*p/100,Q=D===1?V:0,lt=D===0&&s!=="one"?V:d,at=Lt(t.selected,L.index),At=ns.map(([ft,S])=>[h.sites[ft]?.row,S]);if(at){let ft=At.find(([S])=>S===at)?.[1]??ze(K(at));At.unshift([at,ft.length>27?`${ft.slice(0,26)}…`:ft])}for(let[ft,S]of At){if(!ft)continue;let $=K(ft);if(N<$[1]||N>=$[2])continue;let H=ft*16,nt=(e.forms.get($[0])?.top??0)*C[H+6],pt=Gi(u,C[H],C[H+1],C[H+2]+nt);if(pt.depth<60)continue;let Z=pt.x*(s==="side"?d*.5:d)+(s==="side"?Q:0),mt=pt.y*b,vt=S.length*3.9+15;if(!(Z-vt<Q+10||Z+vt>Math.min(d-76,lt-10)||mt<(Z-vt<R+10?128:68)||mt>b-(d<616?157:115))&&!E.some(kt=>Math.abs(kt.x-Z)<vt+kt.half+15&&Math.abs(kt.y-mt)<69)&&(E.push({id:ft,selected:ft===at,index:L.index,side:j,title:S,x:Z,y:mt,half:vt}),E.filter(kt=>kt.side===j).length>=k/(s==="one"?1:2)))break}}let _=new Map(Array.from(i.querySelectorAll("button"),D=>[D.dataset.pin,D]));for(let{id:D,selected:L,index:N,side:C,title:j,x:V,y:Q}of E){let lt=`${C}-${D}`,at=_.get(lt)??F("button",j);at.dataset.pin=lt,at.dataset.row=String(D),at.style.left=`${Math.round(V)}px`,at.style.top=`${Math.round(Q)}px`,at.setAttribute("aria-current",String(L)),m(at,`${j} · ${x[N]}`),at.onclick=()=>o(D,N,C),at.isConnected||i.append(at),_.delete(lt)}for(let D of _.values())D.remove()}var Me=class{constructor(t,e,n){this.gl=t;let o=t.createProgram();J(o),this.program=o;for(let[i,s]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,n]]){let r=t.createShader(i);if(J(r),t.shaderSource(r,s),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(r)??"Shader");t.attachShader(o,r),t.deleteShader(r)}if(t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(o)??"Pipeline")}gl;locations=new Map;program;at(t){return this.locations.has(t)||this.locations.set(t,this.gl.getUniformLocation(this.program,t)),this.locations.get(t)??null}use(t,e,n){let o=this.gl;o.useProgram(this.program),o.uniform3fv(this.at("eye"),t.eye),o.uniform3fv(this.at("rightAxis"),t.right),o.uniform3fv(this.at("upAxis"),t.up),o.uniform3fv(this.at("forwardAxis"),t.forward),o.uniform3fv(this.at("pivot"),e),o.uniform1f(this.at("span"),n);let{horizontal:i,vertical:s,near:r,far:f}=t;o.uniform4f(this.at("lens"),i,s,(f+r)/(f-r),-2*f*r/(f-r))}sampler(t,e,n){let o=this.gl;o.activeTexture(o.TEXTURE0+e),o.bindTexture(o.TEXTURE_2D,n),o.uniform1i(this.at(t),e)}};function je(t,e=!1){let n=t.createTexture();J(n),t.bindTexture(t.TEXTURE_2D,n);for(let o of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,o,t.CLAMP_TO_EDGE);for(let o of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,o,e?t.LINEAR:t.NEAREST);return n}function is(t,e,n){let o=je(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.R16F,e.grid[0],e.grid[1],0,t.RED,t.FLOAT,n.values),o}function ss(t,e,n){let o=je(t),i=e.slice(),s=x[n];for(let r=0;r<e.length;r+=16){let f=e[r+11]<=s&&s<e[r+15];if(i[r+3]=0,f&&s===2026){let p=K(r/16);i[r+3]=+(p[6]==="site")}i[r+11]=f?Math.cos(e[r+3]):2,i[r+15]=Math.sin(e[r+3]);for(let p=0;p<3;p++)i[r+8+p]=Math.sqrt(e[r+8+p]),i[r+12+p]=Math.sqrt(e[r+12+p])}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,1024,e.length/4096,0,t.RGBA,t.FLOAT,i),o}function dn(t,e){let n=je(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),n}var Lo=class{constructor(t,e,n){this.gl=t,this.size=e;let o=t.createFramebuffer();J(o),this.buffer=o,t.bindFramebuffer(t.FRAMEBUFFER,o),this.depth=je(t,n),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,e,e,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.depth,0),n?(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)):(this.color=je(t),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e,e,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.color,0)),J(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function No(t,e){let n=e?4:5,o=new Uint32Array(t.buffer,t.byteOffset,t.length),i=o.length/n;J(i>0&&Number.isInteger(i)&&i%3===0);let s=2**Math.ceil(Math.log2(2*i)),r=new Uint32Array(s),f=new Uint32Array(o.length),p=i<65535?new Uint16Array(i):new Uint32Array(i),u=0;for(let b=0;b<i;b++){let R=b*n,k=0;for(let _=0;_<n;_++)k=Math.imul(k^o[R+_],2654435761);let E=(k^k>>>16)&s-1;for(;r[E];){let _=(r[E]-1)*n,D=0;for(;D<n&&f[_+D]===o[R+D];)D++;if(D===n)break;E=E+1&s-1}if(!r[E]){for(let _=0;_<n;_++)f[u*n+_]=o[R+_];r[E]=++u}p[b]=r[E]-1}let d=f.subarray(0,u*n);return{packed:d,indices:p,bytes:d.byteLength+p.byteLength}}var Be=class{constructor(t,e,n){this.gl=t;let o=n?16:20,{packed:i,indices:s,bytes:r}=e instanceof Float32Array?No(e,!!n):e;this.count=s.length;let f=t.createVertexArray(),p=t.createBuffer();J(f&&p),this.vao=f,this.buffer=p,this.elements=t.createBuffer(),this.bytes=r,this.indexType=s.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,t.bindVertexArray(f),t.bindBuffer(t.ARRAY_BUFFER,p),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.elements),t.bufferData(t.ELEMENT_ARRAY_BUFFER,s,t.STATIC_DRAW);for(let u=0;u<3;u++)t.enableVertexAttribArray(u);t.vertexAttribPointer(0,3,t.FLOAT,!1,o,0),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!1,o,12),n?(t.bindBuffer(t.ARRAY_BUFFER,n),t.vertexAttribPointer(2,1,t.FLOAT,!1,4,0),t.vertexAttribDivisor(2,1)):t.vertexAttribPointer(2,1,t.FLOAT,!1,o,16),t.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function Uo(t,e,n,o){let i=[],s=Math.min(t-1,Math.max(0,Math.round(e))),r=f=>Math.max(1,Math.floor(Math.max(n*.43,Math.abs(f-s))/o));for(let f=s;f>0;f-=r(f))i.push(f);i.push(0),i.reverse();for(let f=s+r(s);f<t-1;f+=r(f))i.push(f);return s!==t-1&&i.push(t-1),i}function rs(t,e){let{forward:n,right:o,up:i,vertical:s,horizontal:r,eye:f}=t,u=[n,...[1,-1].flatMap(d=>[n.map((b,R)=>b*r+d*o[R]),n.map((b,R)=>b*s+d*i[R])])].map(([d,b,R])=>({nx:d,ny:b,bias:(d*(e.origin[0]-f[0])+b*(e.origin[1]-f[1])+R*((R>0?300:0)-f[2]))/e.cell}));return(d,b)=>{let R=0,k=e.grid[0]-1;for(let{nx:E,ny:_,bias:D}of u){let L=-(D+_*(_>0?b:d));if(E>0)R=Math.max(R,L/E);else if(E<0)k=Math.min(k,L/E);else if(L>0)return}if(R<=k)return[R,k]}}var as=class{constructor(t){this.gl=t,this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.UNSIGNED_SHORT,!1,4,0),t.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(t,e,n,o,i,s){let r=this.gl,f=s?15:36,p=Uo(t.grid[0],(n-t.origin[0])/t.cell,i/t.cell,f),u=Uo(t.grid[1],(o-t.origin[1])/t.cell,i/t.cell,f);this.count=(u.length-1)*(p.length*2+2);let d=new Uint16Array(this.count*2),b=0,R=rs(e,t);for(let k=1;k<u.length;k++){let E=R(u[k-1],u[k]);if(!E)continue;let _=0,D=p.length-1;for(;_+1<D&&p[_+1]<E[0];)_++;for(;D>_+1&&p[D-1]>E[1];)D--;d[b++]=p[_],d[b++]=u[k];for(let L=_;L<=D;L++){let N=p[L];d[b++]=N,d[b++]=u[k],d[b++]=N,d[b++]=u[k-1]}d[b++]=p[D],d[b++]=u[k-1]}r.bindBuffer(r.ARRAY_BUFFER,this.buffer),this.count=b/2,r.bufferData(r.ARRAY_BUFFER,d.subarray(0,b),r.DYNAMIC_DRAW)}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Oo(t,e,n,o,i){let s=e-t.eye[0],r=n-t.eye[1],f=o-t.eye[2],{right:p,up:u,forward:d,horizontal:b,vertical:R}=t,k=s*d[0]+r*d[1]+f*d[2];return k+i<t.near||Math.abs(s*p[0]+r*p[1])>k*b+i*(1+b)||Math.abs(s*u[0]+r*u[1]+f*u[2])>k*R+i*(1+R)?1/0:Math.max(k,.1)}var cs=1024*1024,qe=56*cs,ls=3,fs=18,ds=class{constructor(t,e,n,o){this.world=e,this.redraw=n,this.notice=o,this.gl=t,this.instances=t.createBuffer();for(let{key:i,form:s,coarse:r}of e.groups)this.base.set(i,new Be(t,s.data,this.instances)),r&&this.overview.set(i,new Be(t,r.data,this.instances));for(let[i,s]of e.tiles){let r=`city3d-tile-${i}.bin`;this.streets.push({rows:s,batch:new Be(t,So(e.forms,s)),name:r})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(t,e){this.wanted.set(t,Math.max(e,this.wanted.get(t)??0));let n=this.detailed.get(t);return n&&(this.detailed.delete(t),this.detailed.set(t,n)),n}beginFrame(){if(this.staged.size){let t=new Set(this.ranked());for(let[e,n]of this.staged){if(!t.has(e))continue;for(let[i,s]of this.detailed){if(this.used+n.bytes<=qe)break;t.has(i)||(this.used-=s.bytes,s.dispose(),this.detailed.delete(i))}J(this.used+n.bytes<=qe);let o=new Be(this.gl,n,e.startsWith("mesh-")?this.instances:void 0);this.detailed.set(e,o),this.used+=o.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let t=qe,e=[];for(let[n]of Array.from(this.wanted).sort((o,i)=>i[1]-o[1])){let o=this.costs.get(n)??0;if(!(o>t)&&(t-=o,e.push(n),e.length===fs))break}return e}schedule(t){let e=this.ranked();this.priorities=new Set(e);for(let[o,i]of this.running)this.priorities.has(o)||i.abort();let n=e.some(o=>this.blocked.has(o));this.failed!==n&&(this.failed=n,this.notice(n)),this.queue=e.filter(o=>!this.detailed.has(o)&&!this.blocked.has(o)&&!this.running.has(o)),t?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<ls&&this.queue.length;){let t=this.queue.shift();if(!t)break;let e=new AbortController;this.running.set(t,e);let n=e.signal;this.world.detail(t,n).then(o=>{if(n.aborted||!this.priorities.has(t))return;J(o.byteLength<=qe);let i=No(o,t.startsWith("mesh-"));J(i.bytes<=qe),this.costs.set(t,i.bytes),this.staged.set(t,i)}).catch(()=>{n.aborted||this.blocked.add(t)}).finally(()=>{this.running.delete(t),(!n.aborted||this.priorities.has(t))&&this.redraw(),this.drain()})}}list(t,e,n,o,i=!1){let{positions:s}=t,r=x[t.index],f=new Float32Array(this.world.meta.count),p=0,u=[],d=n/(e.vertical*2),b=i&&e.eye[2]<110,R=(k,E)=>{let _=k*16;if(r<s[_+11]||r>=s[_+15])return 1/0;let D=s[_],L=s[_+1],N=s[_+2];if(o){let C=1.42*o.span+E+90;return Math.abs(D-o.pivot[0])<C&&Math.abs(L-o.pivot[1])<C?o.span:1/0}return Oo(e,D,L,N,E)};for(let k of this.streets){let E=1/0;for(let D of k.rows){let L=this.world.forms.get(K(D)[0]);E=Math.min(E,R(D,L?.radius??100))}if(!Number.isFinite(E)||b&&E>1400)continue;let _=!o&&E<d*(i?.36:1.1)?this.ask(k.name,d*15/E):void 0;u.push({batch:_||k.batch,first:0,count:0})}for(let k of this.world.groups){let{key:E,form:_,plant:D}=k,L=t.december&&ki(E);L&&!this.bare.has(E)&&this.bare.set(E,[!1,!0].map(ft=>new Be(this.gl,Ti(t.december,_.top,ft),this.instances)));let N=L?this.bare.get(E)[0]:this.base.get(E),C=L?this.bare.get(E)[1]:this.overview.get(E);if(!N)continue;let j=[],V=[],Q,lt=p,at=`mesh-${E}.bin`,At=Object.hasOwn(h.sites,E);for(let ft of k.rows){let S=ft*16,$=_.radius*Math.max(s[S+4],s[S+5],s[S+6]),H=R(ft,$);if(!Number.isFinite(H)||b&&!At&&H>(D?780:1150))continue;let nt=d*$/H;if(!(nt<(i?D?2.4:1.7:.7))){if(!o&&!L&&(At?nt>45:D?H<29&&j.length<4:nt>90&&H<105)&&(Q=this.ask(at,At?nt*3:D?30/H:nt*.14),Q&&!i)){j.push(ft);continue}C&&nt>(L?52:D?18:At?12:9)*(i?2:1)?V.push(ft):f[p++]=ft}}p>lt&&u.push({batch:C??N,first:lt,count:p-lt}),V.length&&(u.push({batch:N,first:p,count:V.length}),f.set(V,p),p+=V.length),j.length&&Q&&(u.push({batch:Q,first:p,count:j.length}),f.set(j,p),p+=j.length)}return{objects:u,ids:f.subarray(0,p)}}draw({objects:t,ids:e}){let n=this.gl;n.bindBuffer(n.ARRAY_BUFFER,this.instances),n.bufferData(n.ARRAY_BUFFER,e,n.STREAM_DRAW);for(let{batch:o,first:i,count:s}of t)n.bindVertexArray(o.vao),s?(n.vertexAttribPointer(2,1,n.FLOAT,!1,4,i*4),n.drawElementsInstanced(n.TRIANGLES,o.count,o.indexType,0,s)):n.drawElements(n.TRIANGLES,o.count,o.indexType,0);n.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let t of this.running.values())t.abort();for(let t of this.streets)t.batch.dispose();for(let t of this.base.values())t.dispose();for(let t of this.overview.values())t.dispose();for(let t of this.bare.values())for(let e of t)e.dispose();for(let t of this.detailed.values())t.dispose();this.gl.deleteBuffer(this.instances)}},Ut=`#version 300 es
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
`;function hs(t){return t.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var hn=`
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
`,Xn=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,jo=Xn+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,Bo=`${Ut+Yt}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,us=`${Ut+Yt+hn}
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
`,qo=`${Ut+Yt}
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
`,$o=`${Ut+Yt+hn+jo+Fn}
#ifdef HISTORICAL_FINISH
${no+Tn+mi}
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
`,Xo=`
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
`,ps=`${Ut+Yt+Xo}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,Go=`${Ut}void main(){}`,Vo=`${Ut+Yt+Xo}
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
`,Ho=`${Ut+Yt+hn+jo+Fn}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${no+Tn}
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
}`;function Gn(t,e,n,o){let i=e==="one"?t:Math.round(t*(e==="side"?.5:n/100)),s=o===0?0:i,r=o===0?i:t;return e==="side"?{left:s,width:r-s,start:s,end:r}:{left:0,width:t,start:s,end:r}}function Wo(t,e){let n=(o,i)=>new Me(t,o,e?hs(i):i);return{sky:n(Bo,us),objects:n(Vo,Ho),land:n(qo,$o)}}let Yo=[-512,-768,1408,1536];function ms(t,e,n){let[o,i,s,r]=Yo,f=F("canvas"),p=1.25;f.width=s*p,f.height=r*p;let u=f.getContext("2d");J(u),u.setTransform(p,0,0,p,-o*p,-i*p),u.lineJoin=u.lineCap="round";function d(k){u.beginPath();for(let[E,_]of k)u.lineTo(E,_)}let b=k=>"rgb("+e.surfaces[k].join(",")+")";for(let k of n)for(let[E,_]of e.gardens[k].plots)d(_),u.fillStyle=b(E),u.fill();for(let k of n)for(let[E,_,D]of e.gardens[k].ways)d(D),u.lineWidth=_,u.strokeStyle=b(E),u.stroke();let R=dn(t,f);return f.width=f.height=1,R}var vs=class{constructor(t,e,n,o){this.canvas=t,this.world=e;let i=t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!i||i.getParameter(i.MAX_TEXTURE_SIZE)<Math.max(...e.meta.paint))throw new Error("WebGL 2");this.gl=i,this.still=Wo(i,!1),this.movement=Wo(i,!0),this.depths=new Me(i,ps,Go),this.sample=new Lo(i,1,!1),this.terrain=new as(i),this.houses=new ds(i,e,n,o),i.disable(i.DITHER),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),this.check()}canvas;world;still;movement;finishes;streetPrograms;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(t,e){let n=!this.finishes&&t.some(d=>x[d]<2026),o=n&&matchMedia("(pointer: coarse)").matches,i=this.world.prepare(t,this.epochs,e),[s,r]=n?await Promise.all([i,fi(o?128:256,e)]):[await i,void 0],f=new Set(s.flatMap(d=>d.covers)),p=Array.from(f).filter(d=>!this.covers.has(d)||!this.crops.has(d)&&s.some(b=>x[b.index]<2026&&b.covers.includes(d))),u=new Map;try{let d=await Promise.all(p.map(b=>Et(`city3d-cover-${b}.webp`,e)));for(let[b,R]of p.entries()){e.throwIfAborted();let k=await createImageBitmap(new Blob([d[b]],{type:"image/webp"}));u.set(R,k),J(k.width===this.world.meta.paint[0]&&k.height===this.world.meta.paint[1])}return e.throwIfAborted(),this.stage(s,u,r,o),s}finally{for(let d of u.values())d.close()}}stage(t,e,n,o){let i=this.gl;try{n&&!this.finishes&&(this.finishes=di(i,Me,{objectVertex:Vo,objectFragment:Ho,landVertex:qo,landFragment:$o},this.world.plan.palette,o,n)),this.finishes&&!this.streetPrograms&&(this.streetPrograms=gi(i,Me,o,{header:Ut,lens:Yt,skyVertex:Bo,shadowLight:Xn,depthFragment:Go}));for(let[s,r]of e)this.covers.has(s)||this.covers.set(s,dn(i,r)),t.some(f=>x[f.index]<2026&&f.covers.includes(s))&&this.crops.set(s,Fi(r,this.world.meta,In));for(let s of t)this.lands.has(s.surface.era)||this.lands.set(s.surface.era,is(i,this.world.meta,s.surface)),this.gardens.has(s.gardenKey)||this.gardens.set(s.gardenKey,ms(i,this.world.plan,s.gardens)),this.layers.has(s)||this.layers.set(s,{december:s.december?new Rn(i,s.december,{Pipeline:Me,header:Ut,lens:Yt,air:hn,paint:dn,winterModels:Po}):void 0,street:x[s.index]<2026?new En(i,this.streetPrograms,this.world,s,x[s.index],K):void 0,poses:ss(i,s.positions,s.index),shadows:new Lo(i,1536,!0),centre:[0,0,0],span:0});this.check()}catch(s){throw this.release(this.epochs),s}this.epochs=t,this.lastFrame=void 0,this.lists.clear(),this.release(t)}release(t){t.some(e=>x[e.index]<2026)||(this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[e,n]of this.layers)t.includes(e)||(n.december?.dispose(),this.gl.deleteTexture(n.poses),n.grass?.dispose(),n.street?.dispose(),n.shadows.dispose(),this.layers.delete(e));for(let[e,n]of this.lands)t.some(o=>o.surface.era===e)||(this.gl.deleteTexture(n),this.lands.delete(e));for(let[e,n]of this.gardens)t.some(o=>o.gardenKey===e)||(this.gl.deleteTexture(n),this.gardens.delete(e));for(let e of this.crops.keys())t.some(n=>x[n.index]<2026&&n.covers.includes(e))||this.crops.delete(e);for(let[e,n]of this.covers)t.some(o=>o.covers.includes(e))||(this.gl.deleteTexture(n),this.covers.delete(e))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let t=this.gl,e=performance.now()-this.submitted;return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?(e>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&e<33&&++this.fastFrames>=16&&(this.slow=!1),t.deleteSync(this.fence),this.fence=null,!1)}shadow(t,e,n,o,i){let s=this.gl,r=It(o)?142:o.mode==="fly"?w(o.distance*3,142,3200):w(o.distance*.78,72,3200),f=It(o)?52:o.mode==="fly"?r/3:0,p=n.forward[0]*f,u=n.forward[1]*f,d=[o.x+p,o.y+u,17];e.span>0&&(Math.abs(r-e.span)<r*.16&&Math.hypot(e.centre[0]-d[0],e.centre[1]-d[1])<r*.15||i)||(e.centre=d,e.span=r,s.bindFramebuffer(s.FRAMEBUFFER,e.shadows.buffer),s.disable(s.SCISSOR_TEST),s.viewport(0,0,e.shadows.size,e.shadows.size),s.clear(s.DEPTH_BUFFER_BIT),this.depths.use(n,d,r),this.depths.sampler("poses",0,e.poses),this.houses.draw(this.houses.list(t,n,e.shadows.size,{span:r,pivot:d})),e.street?.draw(n,e,!0))}render(t,e,n,o,i=!1){let s=this.gl,r=this.layers.get(t),f=this.lands.get(t.surface.era),p=this.covers.get(t.covers[0]),u=this.covers.get(t.covers[1]);J(r&&f&&p&&u);let{centre:d,span:b}=r,R=i?this.movement:this.still,{sky:k}=R,E=!o&&x[t.index]<2026,{land:_,objects:D}=E?this.finishes:R,L=C=>{C.use(e,d,b),s.uniform1i(C.at("december"),+!!r.december),C.sampler("lamps",5,r.december?.map??p),C.sampler("streets",6,r.december?.roads??p),r.december&&C!==k&&(s.uniform4fv(C.at("cinemaAxis"),r.december.cinemaAxis),s.uniform4fv(C.at("merchantAxis"),r.december.merchantAxis),s.uniform4fv(C.at("walkExtents"),r.december.walkExtents))};L(_),E&&(r.street.prepare(e,n.night),this.finishes.bind(_,i),r.street.bind(_,!0),s.uniform3fv(_.at("pavingRGB"),this.world.plan.surfaces.paving.map(C=>C/255))),_.sampler("elevation",0,f),_.sampler("firstCover",1,p),_.sampler("secondCover",2,u),_.sampler("shade",3,r.shadows.depth),_.sampler("gardenCover",4,this.gardens.get(t.gardenKey)),s.uniform4fv(_.at("gardenBounds"),Yo),s.uniform1i(_.at("picking"),Number(o)),s.uniform3f(_.at("grid"),...this.world.meta.origin,this.world.meta.cell),s.uniform1f(_.at("blend"),t.blend),this.terrain.draw(),L(D),E&&(this.finishes.bind(D,i),r.street.bind(D)),D.sampler("poses",0,r.poses),D.sampler("shade",3,r.shadows.depth),s.uniform1i(D.at("picking"),Number(o)),s.uniform1i(D.at("selected"),Lt(n.selected,t.index)??0),!o&&!this.lists.has(t)&&this.lists.set(t,this.houses.list(t,e,this.canvas.height,void 0,i));let N=this.lists.get(t);if(J(N),this.houses.draw(N),!o){let C=x[t.index];if(C<2026){r.street.draw(e,r);let[j,V,Q]=e.eye,[lt,at,At,ft]=In;j>lt-42&&j<lt+At+42&&V>at-42&&V<at+ft+42&&Q-t.surface.level(j,V)<52&&(r.grass??=new Sn(s,_i(Me,s,Ut,Yt,Xn+Tn),dn,Si(this.world,t,C,K,this.crops,In,r.street.habitat),this.world.meta,t.surface),r.grass.draw(e,r)&&(this.windy=!0))}L(E&&n.night?this.streetPrograms.sky:k),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),r.street?.glow(e,r)}r.december?.draw(e,o,Oo,i)}surface(){let t=this.epochs[0].surface,e=this.epochs[1]?.surface;return e&&e!==t?{...t,level:(n,o)=>Math.max(t.level(n,o),e.level(n,o))}:t}frame(t){let e=this.canvas,n=e.clientWidth/Math.max(e.clientHeight,1)/(t.layout==="side"?2:1);return cn(t.view,this.surface(),n)}draw(t,e=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:n,gl:o}=this,i=n.clientWidth,s=n.clientHeight;if(!i||!s||!this.epochs.length)return;let r=Math.min(window.devicePixelRatio,2,Math.sqrt((e?this.slow?154e3:295e3:235e4)/(i*s))),f=Math.max(2,Math.round(i*r)),p=Math.max(2,Math.round(s*r));(n.width!==f||n.height!==p)&&(n.width=f,n.height=p),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let u=this.frame(t),{view:d}=t;this.terrain.arrange(this.world.meta,u,d.x,d.y,It(d)?0:d.distance,e);for(let[b,R]of this.epochs.entries()){let k=Gn(f,t.layout,t.split,b);if(k.start===k.end)continue;let E=this.layers.get(R);J(E),this.shadow(R,E,u,d,e),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.SCISSOR_TEST),o.scissor(k.start,0,k.end-k.start,p),o.viewport(k.left,0,k.width,p),o.clear(o.DEPTH_BUFFER_BIT),this.render(R,u,t,!1,e)}o.disable(o.SCISSOR_TEST),e||this.check(),this.lastFrame={frame:u,display:{...t,view:{...t.view}}},this.houses.schedule(e),this.fence&&o.deleteSync(this.fence),this.submitted=performance.now(),this.fence=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0),o.flush(),this.windy&&!e&&this.epochs.every(b=>x[b.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Zt,80))}pick(t,e){if(!this.lastFrame)return;let{display:n,frame:o}=this.lastFrame,{canvas:i,gl:s}=this,r=w(Math.floor(t*i.width),0,i.width-1),f=w(Math.floor((1-e)*i.height),0,i.height-1),p=r<Gn(i.width,n.layout,n.split,0).end?0:1,u=Gn(i.width,n.layout,n.split,p);s.bindFramebuffer(s.FRAMEBUFFER,this.sample.buffer),s.viewport(u.left-r,-f,u.width,i.height),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT);let d=this.epochs[p];this.render(d,o,n,!0);let b=new Uint8Array(4);s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,b),s.bindFramebuffer(s.FRAMEBUFFER,null),this.check();let R=b[0]+b[1]*256+b[2]*65536,k=n.layout==="one"?n.active:p===0?"a":"b";return{row:R,index:d.index,side:k}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let t of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(t.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},Kt=24,Ko=(t,e)=>Math.floor(t/Kt)+1024*Math.floor(e/Kt),Jt=.34,Jo=9;function un(t,e,n,o,i=Jt){let s=n-t,r=o-e,f=Math.min(1,Math.max(0,-(t*s+e*r)/Math.max(1e-6,s*s+r*r))),p=t+f*s,u=e+f*r;return p*p+u*u<i*i}function bs(t,e,n,o,i,s){let r=Math.cos(e[n+3]),f=Math.sin(e[n+3]),p=o*r+i*f,u=i*r-o*f,d=e[n+4],b=e[n+5],R=e[n+6],k=t.data;for(let E=0;E<k.length;E+=12){let _=k[E]*d-p,D=k[E+4]*d-p,L=k[E+8]*d-p;if(Math.max(_,D,L)<-Jt||Math.min(_,D,L)>Jt)continue;let N=k[E+1]*b-u,C=k[E+5]*b-u,j=k[E+9]*b-u;if(Math.max(N,C,j)<-Jt||Math.min(N,C,j)>Jt||Math.max(k[E+2],k[E+6],k[E+10])*R+p*e[n+7]<s+.22)continue;let V=_*C-D*N,Q=D*j-L*C,lt=L*N-_*j;if(V>0&&Q>0&&lt>0||V<0&&Q<0&&lt<0||un(_,N,D,C)||un(D,C,L,j)||un(L,j,_,N))return!0}return!1}var ys=class{constructor(t,e,n){this.world=t,this.epoch=e;for(let s of e.december?.barriers??n??[]){let[r,f,p,u,d]=s,b=Jt+d;for(let R=Math.floor((Math.min(f,u)-b)/Kt);R<=Math.floor((Math.max(f,u)+b)/Kt);R++)for(let k=Math.floor((Math.min(r,p)-b)/Kt);k<=Math.floor((Math.max(r,p)+b)/Kt);k++){let E=1024*R+k;this.fences.has(E)||this.fences.set(E,[]),this.fences.get(E).push(s)}}let o=e.positions,i=x[e.index];for(let s=1;s<=t.meta.count;s++){let r=s*16;if(i<o[r+11]||i>=o[r+15])continue;let f=K(s);if(f[6]==="navigation"||f[0]==="reed")continue;let p=t.forms.get(f[0]);if(!p)continue;let u=this.tree(f)?Math.max(Jo,Jt+.23*o[r+4]):p.radius*Math.max(o[r+4],o[r+5])+Jt,d=o[r],b=o[r+1];for(let R=Math.floor((b-u)/Kt);R<=Math.floor((b+u)/Kt);R++)for(let k=Math.floor((d-u)/Kt);k<=Math.floor((d+u)/Kt);k++){let E=1024*R+k,_=this.occupants.get(E)??[];_.push(s),this.occupants.set(E,_)}}}world;epoch;occupants=new Map;fences=new Map;tree(t){if(["garden-lime","orchard-apple","garden-spruce"].includes(t[0]))return!0;let e=t[6];return e==="tree"||e==="garden"||e==="grove"||e==="avenue"}free(t,e,n){let i=this.epoch.surface.level(t,e);if(i<=.18)return!1;for(let[r,f,p,u,d]of this.fences.get(Ko(t,e))??[])if(un(r-t,f-e,p-t,u-e,Jt+d))return!1;let s=this.epoch.positions;for(let r of this.occupants.get(Ko(t,e))??[]){let f=r*16,p=K(r),u=t-s[f],d=e-s[f+1];if(this.tree(p)){if(u*u+d*d<Math.max(n,Jt+.23*s[f+4])**2)return!1;continue}let b=this.world.forms.get(p[0]);if(b&&bs(b,s,f,u,d,i-s[f+2]))return!1}return!0}},gs=class{constructor(t,e,n){this.epochs=e,this.obstacles=Array.from(new Set(e),o=>new ys(t,o,n.get(o)?.street?.barriers))}epochs;obstacles;walkable(t,e,n=0){return this.obstacles.every(o=>o.free(t,e,n))}arrive(t){if(this.walkable(t.x,t.y))return t.tilt=-6,!0;let e=w(t.distance*.4,18,78);for(let n of[Math.min(Jo,e*.12),0])for(let o of[1,.68,1.35,.4]){let i=e*o;for(let s of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let r={...t,heading:t.heading+s};if(be(r,0,-i),!this.walkable(r.x,r.y,n))continue;let f={...r},p=0;for(;p<i*.54&&(be(f,0,1.5),!!this.walkable(f.x,f.y,n));)p+=1.5;if(!(p<i*.54))return Object.assign(t,r,{tilt:i>45?-15:-10}),!0}}return this.find(t)?(t.tilt=-4,!0):!1}find(t){if(this.walkable(t.x,t.y))return!0;for(let e=1;e<=180;e+=e<22?1:3){let n=Math.min(96,Math.ceil(e*5));for(let o=0;o<n;o++){let i={...t},s=o*Math.PI*2/n;if(be(i,e*Math.sin(s),-e*Math.cos(s)),this.walkable(i.x,i.y))return t.x=i.x,t.y=i.y,!0}}return!1}move(t,e,n){let o={...t};be(o,e,n);let i=Math.ceil(Math.hypot(e,n)/.22);if(!i)return;let s=(o.x-t.x)/i,r=(o.y-t.y)/i,f=(p,u)=>!this.walkable(p,u)||this.epochs.some(({surface:d})=>Math.abs(d.level(t.x,t.y)-d.level(p,u))>.25)?!1:(t.x=p,t.y=u,!0);for(let p=0;p<i&&!(!f(t.x+s,t.y+r)&&!(s&&f(t.x+s,t.y))&&(!r||!f(t.x,t.y+r)));p++);}},_t=a("city"),gt=a("city-map"),Qo=["one","side","curtain"],Pt,ht,Qt,X={view:{...Le},layout:"one",split:50,selected:0,active:"b"},Vn,Ot,re=0,pn=0,Zo=0,$e=0,Hn=0,ti=0,mn=!1,vn=!1,bn=!1,wt=!1,Xe,Ge=0;function jt(t="",e,n=!1){clearTimeout(ti);let o=a("city-status");o.hidden=!t,o.toggleAttribute("data-blocking",n),a("city-message").textContent=t;let i=c("city-retry");i.hidden=!e,i.onclick=e??null}function Ve(){bn?jt("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{bn=!1,ht?.retry(),jt()}):jt()}function Ee(t){Ot||!wt||(jt(t),ti=window.setTimeout(Ve,2900))}function xs(t){bn=t,!Ot&&wt&&Ve()}function He(){mn=!1,clearTimeout(Zo);let t=c("city-play");t.replaceChildren(z("play")),m(t,"Запустить смену лет")}function yn(){re=et[rt],fn(X,re),document.querySelector("dialog[open]")||ve()}function ei(t){t.set("mode","3d"),t.set("camera",an(X.view)),X.selected&&t.set("selected",String(X.selected)),X.layout!=="one"?t.set("view",X.layout):t.delete("view"),X.layout==="curtain"&&t.set("split",String(Math.round(X.split*10)/10)),a("city-pins").hidden&&t.set("labels","0"),X.night&&!c("city-night").hidden&&t.set("night","1")}function gn(){clearTimeout(pn),pn=0,Ot&&(Ot.abort(),Ot=void 0,_t.setAttribute("aria-busy","false"),Ve())}function Bt(){He(),wt&&(gn(),Xe(),fn(X,et[rt]),re=et[rt])}function Wn(){wt=!1,Vn?.abort(),Vn=void 0,gn(),He(),Xe(),cancelAnimationFrame($e),$e=0,clearTimeout(Hn),vn=!1,Qt=void 0,ht?.dispose(),ht=void 0,gt.width=gt.height=1;for(let t of["dates","renderer","view","selected"])delete gt.dataset[t];a("city-pins").replaceChildren(),bn=!1,jt()}function Yn(t){for(let e of _t.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))e.inert=!t}function ae(t){let e=new URLSearchParams;ei(e),Wn(),Yn(!1),_t.setAttribute("aria-busy","false"),jt(t,()=>{Qn(e)},!0)}function ws(){_t.hidden||(Ge++,Wn(),v(),_t.hidden=!0,delete M.dataset.city)}function As(){Bt()}function Zt(){!wt||$e||document.hidden||($e=requestAnimationFrame(()=>{if($e=0,ht?.busy())return Zt();ni()}))}function ni(){if(!(!wt||!ht||!Pt||document.hidden))try{ht.draw(X,vn),es(X,ht),os(X,Pt,ht,ii),gt.dataset.renderer="WebGL2",gt.dataset.gardens=ht.epochs.map(t=>t.gardens.join(" ")).join(","),gt.dataset.dates=ht.epochs.map(t=>x[t.index]).join(","),gt.dataset.view=an(X.view),gt.dataset.selected=String(X.selected)}catch{ae("Браузер прервал отрисовку карты. Повторите попытку.")}}function xn(){wt&&(It(X.view)||(Qt=void 0),vn=!0,Zt(),clearTimeout(Hn),Hn=window.setTimeout(()=>{vn=!1,Zt(),document.querySelector("dialog[open]")||ve()},145))}function Kn(t,e=!1){return!Pt||!ht?!1:(Qt=new gs(Pt,ht.epochs,ht.layers),(e?Qt.arrive(X.view):Qt.find(X.view))?(X.view.mode=t,Ue(X.view,Pt.meta),!0):(Qt=void 0,!1))}function ks(t){if(!wt)return;let e=X.view;if(Ot||Ve(),t==="map"||e.mode===t)Xe(),Oe(e);else if(t==="fly")e.distance=It(e)?60:w(e.distance*.18,60,300),e.tilt=w(e.tilt,24,55),e.mode=t,Ee("Меняйте высоту стрелками справа или клавишами + и −.");else if(It(e))e.mode=t;else if(Kn(t,!0))Ee("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Ee("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}gt.focus({preventScroll:!0}),xn()}function Ms(t){if(!t||!Pt||!ht)return;let e=ht.epochs[X.layout==="one"||rt==="a"?0:1];t=Lt(t,e.index)??t;let n=t*16,i=(Pt.forms.get(K(t)[0])?.radius??25)*Math.max(...e.positions.subarray(n+4,n+7)),s=gt.clientWidth/Math.max(1,gt.clientHeight)/(X.layout==="side"?2:1);X.view=Ue({x:e.positions[n],y:e.positions[n+1],distance:w(i*3.25/Math.min(1,Math.max(.5,s)),55,1200),heading:-30,tilt:39,mode:"map"},Pt.meta),Qt=void 0}function Jn(t={}){return{dates:{...et},layout:X.layout,active:rt,selected:X.selected,...t}}function We(t){return Jn({dates:{...et,[rt]:t}})}function Es(){if(mn){if(et[rt]===P)return He();Zo=window.setTimeout(()=>{ce(We(et[rt]+1))},725)}}async function ce(t){let e=ht;if(!e)return!1;gn();let n=new AbortController;Ot=n;let{dates:o}=t,i=t.layout==="one"?[o[t.active]]:[o.a,o.b],s=e.epochs.length===i.length&&e.epochs.every((r,f)=>r.index===i[f]);_t.setAttribute("aria-busy","true"),wt&&!s&&jt(`Загружаем ${i.map(r=>x[r]).join(" и ")}…`);try{s||await e.prepare(i,n.signal)}catch{if(Ot!==n||ht!==e)return!1;if(n.abort(),Ot=void 0,He(),_t.setAttribute("aria-busy","false"),!wt)throw new Error("Initial terrain unavailable");return yn(),jt("Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",()=>{ce(t)}),!1}if(Ot!==n||ht!==e)return!1;Ot=void 0;try{let r=!wt;Pe(x[o.a],x[o.b],t.active),X={...X,active:t.active,layout:t.layout,selected:t.selected},t.focus?Ms(t.selected):s||(Qt=void 0);let f=!1;return It(X.view)&&!Qt&&!Kn(X.view.mode)&&(Xe(),Oe(X.view),f=!0),_t.setAttribute("aria-busy","false"),wt=!0,r&&Yn(!0),Ve(),yn(),ni(),wt?(f&&Ee("Берег изменился. Камера поднялась над городом."),Es(),!0):!1}catch{return ae("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Ye(t,e=!1){if(!wt)return;He(),gn(),Ce(),re=w(t,0,P),fn(X,re);let n=()=>{ce(We(re))};e?pn=window.setTimeout(n,90):n()}function oi(t){Bt(),Pe(x[et.a],x[et.b],t),X.active=t,yn()}function ii(t,e,n){!ht||!wt||(oi(n),t>=Se&&t<=Se+Po.length&&x[e]===2026?(c("city-places").click(),t===Se?($n(),a("winter-notes").open=!0,a("winter-notes").scrollIntoView({block:"start"})):($n(Co[t-Se-1][0]),a("winter-selection").querySelector("button").focus({preventScroll:!0}))):t>0&&Pt&&t<=Pt.meta.count?De(t,e):(X.selected=0,ve(),Zt(),Ee("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function Ts(t,e){if(!(!ht||!wt))try{let n=ht.pick(t,e);n&&ii(n.row,n.index,n.side)}catch{ae("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Qn(t){let e=h.city;if(!e)return!1;let n=++Ge;_t.hidden||Wn(),M.dataset.city="true",_t.hidden=!1,_t.setAttribute("aria-busy","true");let o=Qo.find(u=>u===t.get("view"))??(t.has("compare")&&!t.has("mode")?"side":"one"),i=Number(t.get("split")??50),s=Number.isFinite(i)?w(i,0,100):50;X={layout:o,active:rt,split:s,night:t.get("night")==="1",selected:0,view:On(t.get("camera"),e,Un(gt.clientWidth,gt.clientHeight))};let r=t.get("winter");x[et[rt]]===2026&&!t.has("camera")&&Object.hasOwn(h.december,r)&&(X.view=qn(r,o));let f=t.get("labels")!=="0";T(c("city-names"),f),a("city-pins").hidden=!f,a("city-seam").hidden=!0,a("city-stick").hidden=!0,fn(X,et[rt]),Yn(!1),v({save:ei,stop:Bt,choose:Ye,inspect:(u,d)=>ce({...We(d),selected:u})}),jt("Открываем 3D-карту Ярославля…",void 0,!0);let p=new AbortController;Vn=p;try{if(!gt.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1}))return ae("3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."),!1;if(!window.isSecureContext||!crypto.subtle)return ae("Откройте атлас через HTTPS, на localhost или из автономного файла."),!1;let u=performance.now(),d=0,b=0,R=D=>{d+=D;let L=Math.floor(d/1e6);n!==Ge||p.signal.aborted||L<=b||performance.now()-u<3500||(b=L,jt(`Загружаем 3D-карту… Получено ${L} МБ`,void 0,!0))},k=Pt??await Ki.load(p.signal,R);if(p.signal.aborted||n!==Ge)return!1;Pt=k,ht=new vs(gt,k,Zt,xs);let E=Number(t.get("focus")??t.get("selected")),_=Number.isSafeInteger(E)&&E>0&&E<=e.count?E:0;return await ce(Jn({selected:_,focus:t.has("focus")}))}catch{return n===Ge&&!p.signal.aborted&&(p.abort(),ae(h.offline?"Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком.":"Не удалось загрузить 3D-карту. Проверьте подключение и нажмите «Повторить».")),!1}}function Rs(t,e){if(l){Bt(),ce({...We(e),selected:t,focus:!0});return}let n={...et,[rt]:e};Pe(x[n.a],x[n.b],rt),Qn(new URLSearchParams({focus:String(t)}))}function Fs(){if(!h.city)return;c("city-guide").onclick=()=>ke("city-help"),c("city-search").onclick=()=>ko(),c("city-dates").onclick=yo,c("city-prev").onclick=()=>Ye(re-1),c("city-next").onclick=()=>Ye(re+1),c("city-night").onclick=()=>{wt&&(Bt(),X.night=!X.night,yn(),Zt(),X.night&&Ee("Ночной вид условный. Фонари показаны на отдельных участках центра."))},c("city-names").onclick=()=>{let e=a("city-pins");e.hidden=!e.hidden,T(c("city-names"),!e.hidden),ve(),Zt()};for(let e of["a","b"])c(`city-${e}`).onclick=()=>{X.layout==="one"?yo():oi(e)};for(let e of Qo)c(`city-${e}`).onclick=()=>{Bt(),ce(Jn({layout:e}))};let t=y("city-year");t.oninput=()=>Ye(t.valueAsNumber,!0),t.onchange=()=>{pn&&Ye(t.valueAsNumber)},c("city-play").onclick=()=>{if(mn)return Bt();Bt(),mn=!0;let e=c("city-play");e.replaceChildren(z("pause")),m(e,"Приостановить смену лет"),ce(We(et[rt]===P?0:et[rt]+1))},ts((e,n=!1)=>{X.view=e,X.selected=0,n&&!Kn("walk")&&Oe(X.view),xn()},e=>{X.split=e,xn()}),Xe=Ji(gt,{current:()=>ht&&wt?{renderer:ht,display:X,streets:Qt}:void 0,move:xn,travel:ks,exit:As,pick:Ts}),gt.addEventListener("webglcontextlost",e=>{e.preventDefault(),_t.hidden||ae("Графическая память недоступна. После восстановления нажмите «Повторить».")}),gt.addEventListener("webglcontextrestored",()=>{!_t.hidden&&!wt&&ae("Графика восстановлена. Сейчас можно открыть карту снова.")}),window.addEventListener("resize",Zt),document.addEventListener("visibilitychange",()=>{l&&(document.hidden?Bt():Zt())})}function Ss(){let t=a("download");t.download="yaroslavl-centre.json.gz",t.href=tt("centre.json.gz"),U(a("bibliography"),Object.keys(h.sources));for(let e of document.querySelectorAll("dialog")){let n=e.querySelector(".close");n&&(n.onclick=()=>e.close()),e.addEventListener("click",o=>{if(o.target!==e)return;let i=e.getBoundingClientRect();(o.clientX<i.left||o.clientX>i.right||o.clientY<i.top||o.clientY>i.bottom)&&e.close()})}}var Zn=0,si=Promise.resolve();async function ri(t){let e=++Zn;l?.stop(),Ce();let n=document.querySelectorAll("dialog[open]");if(n.length&&(si=Promise.all(Array.from(n,b=>new Promise(R=>{b.addEventListener("close",()=>R(),{once:!0}),b.close()})))),await si,e!==Zn)return;let o=new URLSearchParams(t);ws();let[i,s]=(o.get("compare")??"1010,2026").split(",").map(Number);Pe(i,s,o.get("active")==="a"?"a":"b");let r=o.get("garden"),f=Number(o.get("year"));if(!o.has("year")&&Object.hasOwn(h.december,o.get("winter"))&&(f=2026),r&&Object.hasOwn(h.landscape,r)){let[b,R]=h.landscape[r];(!x.includes(f)||f<b||f>=R)&&(f=x.find(k=>b<=k&&k<R)),o.set("camera",h.gardenFocus[r].camera.join(","))}x.includes(f)&&Pe(rt==="a"?f:x[et.a],rt==="b"?f:x[et.b],rt);let p=Qn(o);if(t==="roadmap"){ke("city-help");let b=a("roadmap");return b.open=!0,b.querySelector("summary").focus(),b.scrollIntoView(),p}if(!await p||e!==Zn)return;let u=o.get("object")??t,d=Object.hasOwn(h.sites,u)?h.sites[u].row:Number(u);Object.hasOwn(h.essays,u)?await ho(u):Number.isInteger(d)&&d>0&&d<=h.city.count&&await De(d,x.includes(f)?B(f):et[rt],!x.includes(f))}function Is(){Ni(),Xi(),Li(Rs),Fs(),Ss(),window.addEventListener("hashchange",t=>{ri(new URL(t.newURL).hash.slice(1))}),ri(location.hash.slice(1))}Is()})();})();
