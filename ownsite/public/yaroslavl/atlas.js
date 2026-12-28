"use strict";(()=>{var dn=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function we(i,a){let l=Math.imul(i+141,374761393)^Math.imul(a+735,668265263);return l=Math.imul(l^l>>>13,1274126177),((l^l>>>16)>>>0)/4294967296}var Io=(i,a,l)=>i+(a-i)*l,hn=i=>i-Math.floor(i),ea=i=>Math.max(0,Math.min(1,i));function Fe(i){let a=ea(i);return a*a*(3-2*a)}function ne(i,a,l,o=l){let r=i*l,v=a*o,b=Math.floor(r),k=Math.floor(v),y=b&l-1,x=k&o-1,h=b+1&l-1,c=k+1&o-1,w=Fe(r-b),u=Fe(v-k);return Io(Io(we(y,x),we(h,x),w),Io(we(y,c),we(h,c),w),u)-.5}var oa=Math.PI*2;function na(i,a,l){let o=ne(a,l,4),r=ne(a,l,32),v=ne(a,l,128),b=ne(a,l,256),k=Math.max(0,-v-.17)*3,y=.13*v+.12*b-.15*k,x=1+y+.1*r,h=7e-4*v+6e-4*b,c;if(i==="brick"||i==="paving"){let w=i==="paving",u=w?18:16,M=w?12:8,T=l*u+(w?.11:.026)*r,R=Math.floor(T),C=(R+u)%u,L=a*M+C%2*.5+(w?.47:.09)*we(C,0)+(w?.12:.025)*r,U=we((Math.floor(L)+M)%M,C),I=Math.abs(hn(L)-.5),S=Math.abs(hn(T)-.5),D=Math.min((.5-I)*(w?1.5:3.1),.5-S)-.054*k,_=Fe((D-.014)/(w?.15:.083)),X=(.5-I*I-S*S)*_;h+=(w?.011:.0045)*_+(w?.014:.002)*X+.0017*r,x*=Io(w?.61:1.26,.98+.32*(U-.5)+.1*o,_),c=Io(.94,w?.59:.77,_)+.13*v}else if(i==="timber"){let w=Math.floor(l*8),u=hn(l*8),M=hn(a+we(w,8))-.5,T=u-.26-.48*we(w,2),R=Math.exp(-M*M*790-T*T*29),C=ne(a,l,4,16)+R*T*2.7,L=l+.012*C,U=ne(a,L,8,128),I=Math.sin(oa*(L*64+.46*ne(a,L,4,32))),S=Fe((ne(a,L,8,256)-.25)*6),D=Fe(Math.min(u,1-u)*12);h+=.004*D+.009*Math.sin(Math.PI*u)+.0016*U-.001*S-.002*R,x=(.97+.25*(we(w,3)-.5)+.24*U+.054*I-.26*S-.19*R+.4*y)*(.56+.44*D),c=.73+.1*U+.16*S}else if(i==="plaster"){let w=ne(a,l,8)+.53*r+.2*v,u=Fe((-w-.31)*7);h+=.0013*r+.002*o-.0013*u,x=1+.63*y+.08*w+.065*o-.105*u,c=.82+.08*r+.09*u}else if(i==="stone"){let w=ne(a+.043*r,l+.04*o,8,16),u=Fe((.048-Math.abs(w+.12))*20);h+=.0023*r+.002*w-.0013*k,x+=.21*w+.12*o-.08*u-.09*k,c=.72+.21*r+.14*k}else{let w=ne(a,l,64),u=Fe((w+.27*v-.17)*5);h+=.006*r+.002*w+.005*u,x+=.25*r+.25*o+.21*w+.14*u-.11*k,c=.91-.24*u+.07*r}return[x,h,c]}async function gi(i,a){let l=performance.now(),o=i*i,r=new Uint8ClampedArray(o*dn.length*4),v=new Float32Array(o);for(let[b,[k,y,x]]of dn.entries()){let h=b*o;for(let c=0;c<o;c++){(c&2047)===0&&(a?.throwIfAborted(),performance.now()-l>6&&(await(globalThis.scheduler?.yield?.()??new Promise(T=>setTimeout(T,0))),l=performance.now()));let[w,u,M]=na(k,(c%i+.5)/i,(Math.floor(c/i)+.5)/i);v[c]=u,r[4*(h+c)]=w*127.5,r[4*(h+c)+3]=M*255}for(let c=0;c<o;c++){let w=c%i,u=v[w+1===i?c+1-i:c+1]-v[w?c-1:c+i-1],M=v[(c+i)%o]-v[(c+o-i)%o];r[4*(h+c)+1]=128+u*i*63.5/y,r[4*(h+c)+2]=128+M*i*63.5/x}}return new Uint8Array(r.buffer)}function sa(i,a,l){let o=a?128:256,r=i.createTexture(),v=i.TEXTURE_2D_ARRAY;i.activeTexture(i.TEXTURE7),i.bindTexture(v,r),i.texImage3D(v,0,i.RGBA8,o,o,dn.length,0,i.RGBA,i.UNSIGNED_BYTE,l),i.generateMipmap(v),i.texParameteri(v,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(v,i.TEXTURE_MAG_FILTER,i.LINEAR);let b=i.getExtension("EXT_texture_filter_anisotropic");return b&&!a&&i.texParameterf(v,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),r}function ia(i){function a(l){return Object.entries(i).filter(([,r])=>r===l).map(([r])=>"rgb=="+Number.parseInt(r.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${a("plaster")}))return 2;
 if(k==0&&(${a("stone")}))return 3;
 return -1;
}`}var Qn=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${dn.map(([,i,a])=>"vec2("+i+","+a+")").join(",")});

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
`;function yi(i,a,l,o,r,v){let{objectVertex:b,objectFragment:k,landVertex:y,landFragment:x}=l,h=M=>M.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),c=h(b).replace("// HISTORICAL_CLASSIFIER",ia(o)),w={};for(let[M,T,R]of[["objects",c,k],["land",y,x]])w[M]=new a(i,T,h(R));let u=sa(i,r,v);return{...w,bind(M,T){i.uniform1i(M.at("moving"),Number(T)),i.activeTexture(i.TEXTURE7),i.bindTexture(i.TEXTURE_2D_ARRAY,u),i.uniform1i(M.at("finishes"),7),i.uniform1f(M.at("detailRange"),r?45:100)},dispose(){i.deleteTexture(u);for(let M of Object.values(w))i.deleteProgram(M.program)}}}var ts={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},ra=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],aa=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function es(i,a,l){let o=[],r=[],v={routes:o,posts:r};if(i>=1930)return v;function b(k,y,x,h,c=0){o.push({key:k,material:ts[y],width:x,points:h,taper:c})}for(let k of a)if(aa.has(k))for(let[y,x,h]of l.gardens[k].ways)k==="green-ilyinsky"&&h!==l.gardens[k].ways[0][2]||b(k,k==="green-ruins"?"works":y,x,h);return i>=1900&&(b("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),i>=1902&&b("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),i>=1905&&i<1918&&b("volga","promenade",6.8,[[374.7,480],[354,531]],3),i>=1902&&a.includes("green-lyceum")&&(b("portico","sand",4.6,[[718,-319],[728,-318],[733,-314],[740,-307]],3),b("frontage","sand",4.2,[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]],2),b("entrance","sand",2.9,[[739.9,-306.32],[745.4,-309.8]]),b("margin","verge",3.1,[[734.5,-323.01],[742.48,-310.31]],1.3),b("margin","verge",3.1,[[744.6,-306.92],[750.98,-296.77]],1.3),r.push([738.12,-317.25,"lantern"])),i>=1909&&i<1918&&(r.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),i>=1910&&r.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),v}var se=64,qt=2,Kt=se*qt+2,no=Kt*Kt*4,xi=(i,a)=>i+16+(a+16)*32,ca=i=>Math.min(1,Math.max(0,i)),os=(i,a)=>4*(1+i+Kt*(1+a));function la(i,a){let l=new Uint8Array(1024),o=1;function r(x,h){let c=Math.floor(x/se),w=Math.floor(h/se);if(Math.abs(c+.5)>=16||Math.abs(w+.5)>=16)throw new RangeError("street atlas bounds");let u=xi(c,w);l[u]||(l[u]=o++)}let v=[];for(let x of i){let{points:h,width:c}=x,w=0;for(let u=1;u<h.length;u++){let[M,T]=h[u-1],[R,C]=h[u],L=R-M,U=C-T,I=Math.hypot(L,U);if(!I)continue;v.push({route:x,x:M,y:T,dx:L/I,dy:U/I,start:w,length:I});let S=c/2+2,D=Math.ceil(I/8);for(let _=0;_<=D;_++){let X=M+L*_/D,H=T+U*_/D;for(let et of[-S-4,S+4])for(let J of[-S-4,S+4])r(X+et,H+J)}w+=I}x.length=w}for(let{x,y:h}of a)for(let c of[-18,18])for(let w of[-18,18])r(x+c,h+w);if(o>255)throw new RangeError("street atlas capacity");let b=new Uint8Array(o*no),k=[];for(let x=0;x<1024;x++){let h=l[x];if(!h)continue;let c=x%32,w=Math.floor(x/32);b[4*(c+w*Kt)]=h,k.push({x:(c-16)*se,y:(w-16)*se,offset:h*no,blocks:new Uint8Array(Kt*Kt)})}function y(x,h){let c=Math.floor(x/se),w=Math.floor(h/se);if(c<-16||c>=16||w<-16||w>=16)return 0;let u=l[xi(c,w)];return u?u*no+os(Math.floor(qt*(x-c*se)),Math.floor(qt*(h-w*se))):0}return{data:b,pages:k,segments:v,locate:y,count:o}}function fa({data:i,pages:a,segments:l}){for(let{x:o,y:r,dx:v,dy:b,length:k,start:y,route:x}of l){let{width:h,taper:c,material:w}=x,u=h*.5+1;for(let M of a){let T=o-M.x,R=r-M.y,C=Math.max(-1,Math.floor((T+Math.min(0,v*k)-u)*qt)),L=Math.max(-1,Math.floor((R+Math.min(0,b*k)-u)*qt)),U=Math.min(Kt-2,Math.ceil((T+Math.max(0,v*k)+u)*qt)),I=Math.min(Kt-2,Math.ceil((R+Math.max(0,b*k)+u)*qt));if(!(U<C||I<L))for(let S=L;S<=I;S++)for(let D=C;D<=U;D++){let _=(D+.5)/qt-T,X=(S+.5)/qt-R,H=Math.min(k,Math.max(0,_*v+X*b)),et=Math.hypot(_-H*v,X-H*b);if(et>=u)continue;let J=c?ca(Math.min(y+H,x.length-y-H)/c):1,Q=M.offset+os(D,S);J*(u-et)<=i[Q]*i[Q+1]/7650||(i[Q]=Math.round((u-et)*30),i[Q+1]=Math.round(J*255),i[Q+2]=Math.max(0,Math.round((w===ts.promenade?4+b*_-v*X:et)*28)),i[Q+3]=w)}}}}function ha({data:i,bottom:a}){let l=1/0,o=-1/0,r=1/0,v=-1/0,b=Math.max(1,a+.65);for(let y=0;y<i.length;y+=4)i[y+2]>b||(l=Math.min(l,i[y]),o=Math.max(o,i[y]),r=Math.min(r,i[y+1]),v=Math.max(v,i[y+1]));if(l>o)return[];if(Math.max(o-l,v-r)<55||Math.min(o-l,v-r)<3)return[[l,r,o,v]];let k=[];for(let y=0;y<i.length;y+=12)Math.min(i[y+2],i[y+6],i[y+10])>b||k.push([Math.min(i[y],i[y+4],i[y+8]),Math.min(i[y+1],i[y+5],i[y+9]),Math.max(i[y],i[y+4],i[y+8]),Math.max(i[y+1],i[y+5],i[y+9])]);return k}function da(i,a,l,o,r,v,b,k,y){for(let[x,h,c,w]of k){let u=(x+c)*.5*v,M=(h+w)*.5*b,T=a-i.x+o*u-r*M,R=l-i.y+r*u+o*M,C=(c-x)*.5*v+.21,L=(w-h)*.5*b+.21,U=Math.abs(o)*C+Math.abs(r)*L,I=Math.abs(r)*C+Math.abs(o)*L,S=Math.max(-1,Math.floor((T-U)*qt)),D=Math.min(Kt-2,Math.ceil((T+U)*qt)),_=Math.max(-1,Math.floor((R-I)*qt)),X=Math.min(Kt-2,Math.ceil((R+I)*qt));if(!(D<S||X<_))for(let H=_;H<=X;H++)for(let et=S;et<=D;et++){let J=(et+.5)/qt-T,Q=(H+.5)/qt-R;if(Math.abs(J*o+Q*r)>C||Math.abs(Q*o-J*r)>L)continue;let $=os(et,H)/4;i.blocks[$]=Math.max(i.blocks[$],y)}}}function ua({meta:i,forms:a},l,o,r,v,b){let k=l.positions,y=new Map;if(v.pages.length){for(let x=1;x<=i.count;x++){let h=x*16;if(o<k[h+11]||o>=k[h+15])continue;let c=k[h],w=k[h+1],u=r(x),M=u[0],T=a.get(M);if(!T||u[6]==="navigation"||M==="reed")continue;if(M==="park-light"&&c>=-300&&c<=-210&&w>=280&&w<=510){(o>=1909&&o<1918||o>=1924&&o<1930)&&b.push({x:c,y:w,z:k[h+2]+3.85*k[h+6],type:"existing",id:x});continue}let R=k[h+4],C=k[h+5],L=T.radius*Math.max(R,C)+1;if(!(c+L<-1024||c-L>1024||w+L<-1024||w-L>1024)){for(let U of v.pages)if(!(c+L<U.x||w+L<U.y||c-L>U.x+se||w-L>U.y+se)){if(!y.has(M)){let I=["tree","garden","grove","avenue"].includes(u[6])||["garden-lime","orchard-apple","garden-spruce"].includes(M);y.set(M,I?[[-.24,-.24,.24,.24]]:ha(T))}da(U,c,w,Math.cos(k[h+3]),Math.sin(k[h+3]),R,C,y.get(M),T.top*k[h+6]>1.8?2:1)}}}for(let{offset:x,blocks:h}of v.pages)for(let c=0;c<h.length;c++)h[c]&&(v.data[x+4*c+1]=0)}}function pa(i,a){let l=[];for(let r of i.pages)l[r.offset/no]=r.blocks;function o(r,v){let b=i.locate(r,v);return b&&l[Math.floor(b/no)][b%no/4]===2}for(let r=0;r<a.length;r++){let v=a[r],b=32+r;v.row=b;for(let k=-1;k<=128;k++){let y=(k+.5)*Math.PI/64,x=Math.cos(y),h=Math.sin(y),c=.25;for(;c<16&&!o(v.x+c*x,v.y+c*h);)c+=.25;i.data[4*(k+1+b*Kt)]=Math.round(c*255/16)}}}function wi(i,a,l,o){let{routes:r,posts:v}=es(l,a.gardens,i.plan),b=v.map(([u,M,T])=>({x:u,y:M,z:a.surface.level(u,M)+(T==="arc"?5.15:3.45),type:T})),k=la(r,b);fa(k),ua(i,a,l,o,k,b),pa(k,b);let{data:y,count:x,locate:h}=k;function c(u,M){let T=h(u,M);if(!(!T||y[T]<=17||y[T+1]<=35)){if(y[T+3]!==ts.verge||v.some(([R,C])=>(R-u)**2+(C-M)**2<.32**2))return"sealed";if(y[T]>32&&y[T+1]>94)return"yard"}}let w=ra.filter(([u])=>r.some(M=>M.key===u));return{data:y,count:x,side:Kt,lights:b,habitat:c,locate:h,visits:w}}function ma(i){let a=i*i,l=new Uint8ClampedArray(a*4),o=new Float32Array(a),r=7721,v=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296),b=14,k=16,y=Array.from({length:b*k},()=>[.14+.72*v(),.14+.72*v(),v()]);for(let h=0;h<i;h++)for(let c=0;c<i;c++){let w=(c+.5)/i*b,u=(h+.5)/i*k,M=Math.floor(w),T=Math.floor(u),R=1/0,C=1/0,L=0;for(let et=T-1;et<=T+1;et++)for(let J=M-1;J<=M+1;J++){let[Q,$,N]=y[(J+b)%b+(et+k)%k*b],B=(w-J-Q)**2+(u-et-$)**2;B<R?(C=R,R=B,L=N):B<C&&(C=B)}let U=Math.sqrt(R),I=Math.sqrt(C)-U,S=.49+.19*L,D=Math.min(1,Math.max(0,Math.min(I*.61-.012,S-U)*5.15)),_=D*(2-D),X=v()-.5,H=h*i+c;o[H]=.0017*X+(.012+.012*L)*_*(1-.77*R),l[H*4]=128*(.69+_*(.205+.405*L-.113*R)+.18*X),l[H*4+3]=255*(.96-_*(.12+.21*L)+.054*X)}let x=127*i/(2*2.56);for(let h=0;h<i;h++)for(let c=0;c<i;c++){let w=h*i+c;l[w*4+1]=128+(o[h*i+(c+1)%i]-o[h*i+(c+i-1)%i])*x,l[w*4+2]=128+(o[(h+1)%i*i+c]-o[(h+i-1)%i*i+c])*x}return new Uint8Array(l.buffer)}function Mi(i,a){let l=i.createTexture(),o=a?128:256;i.bindTexture(i.TEXTURE_2D,l),i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,o,o,0,i.RGBA,i.UNSIGNED_BYTE,ma(o)),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR);let r=i.getExtension("EXT_texture_filter_anisotropic");return r&&i.texParameterf(i.TEXTURE_2D,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a?2:4,i.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),i.generateMipmap(i.TEXTURE_2D),l}var ki=`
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
`;var So=6,Ei=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,so=Ei+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${So}];
uniform vec2 lampGainId[${So}];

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
`;function va(i){let a=[],l=0,o=(k,y,x)=>[Math.cos(k)*y,Math.sin(k)*y,x];function r(k,y,x,h){let c=y[0]-k[0],w=y[1]-k[1],u=y[2]-k[2],M=x[0]-k[0],T=x[1]-k[1],R=x[2]-k[2],C=w*R-u*T,L=u*M-c*R,U=c*T-w*M,I=Math.max(1e-8,Math.hypot(C,L,U));for(let S of[k,y,x])a.push(...S,C/I,L/I,U/I,h)}function v(k,y,x,h=0,c=10){for(let w=0;w<c;w++){let u=Math.PI*2*w/c+.33,M=Math.PI*2*(w+1)/c+.33,T=o(u,k,l),R=o(M,k,l),C=o(M,y,x),L=o(u,y,x);r(T,R,C,h),r(T,C,L,h)}l=x}l=-.24;let b=i?5.15:3.45;if(v(.178,.178,.12,1),v(.178,.122,.175),v(.122,.103,.55),v(.103,.117,.59,1),v(.117,.075,.66),v(.075,.049,b-.57),v(.052,.081,b-.52,1),v(.081,.071,b-.45),v(.071,.149,b-.27),i)v(.148,.173,b-.195,1),v(.173,.238,b-.073,2),v(.238,.21,b+.13,2),v(.21,.139,b+.216,2),v(.139,.337,b+.24),v(.337,.099,b+.37);else{v(.14,.221,b-.228,1,4),v(.221,.214,b-.2,0,4);let k=l;v(.207,.297,b+.218,2,4);for(let y=0;y<4;y++){let x=Math.PI*.5*y+.33,h=o(x-.075,.224,k),c=o(x+.075,.224,k),w=o(x+.058,.312,l),u=o(x-.058,.312,l);r(h,c,w,0),r(h,w,u,0)}v(.31,.323,b+.25,1,4),v(.323,.35,b+.272,0,4),v(.35,.073,b+.438,0,4)}return v(.082,.068,l+.068,1),v(.068,0,l+.103),new Float32Array(a)}var Ti=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,ba=Ti+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,ga=`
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
`,ya=`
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
`,xa=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function Ri(i,a,l,{header:o,lens:r,skyVertex:v,shadowLight:b,depthFragment:k}){let y=new a(i,o+r+Ti+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",k),x=new a(i,o+r+ba,o+r+b+ga),h=new a(i,o+r+ya,o+xa),c=new a(i,v,o+Ei+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),w=Mi(i,l),u=new Map;function M(T){if(!u.has(T)){let R=va(T==="arc"),C=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,C),i.bufferData(i.ARRAY_BUFFER,R,i.STATIC_DRAW),u.set(T,{buffer:C,vertices:R.length/7})}return u.get(T)}return{compact:l,mesh:M,paving:w,depth:y,posts:x,glow:h,sky:c,dispose(){i.deleteTexture(w);for(let{buffer:T}of u.values())i.deleteBuffer(T);for(let T of[y,x,h,c])i.deleteProgram(T.program)}}}function Ai(i,a,l){let o=i.createVertexArray(),r=i.createBuffer();if(i.bindVertexArray(o),a){i.bindBuffer(i.ARRAY_BUFFER,a.buffer);for(let v=0;v<3;v++)i.enableVertexAttribArray(v),i.vertexAttribPointer(v,v===2?1:3,i.FLOAT,!1,28,v*12)}return i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,new Float32Array(l),i.STATIC_DRAW),i.enableVertexAttribArray(3),i.vertexAttribPointer(3,4,i.FLOAT,!1,16,0),i.vertexAttribDivisor(3,1),i.bindVertexArray(null),{draw(){i.bindVertexArray(o),i.drawArraysInstanced(i.TRIANGLES,0,a?.vertices??6,l.length/4),i.bindVertexArray(null)},dispose(){i.deleteVertexArray(o),i.deleteBuffer(r)}}}var un=class{constructor(a,l,o,r,v,b){this.gl=a,this.programs=l;let{data:k,count:y,side:x,lights:h,habitat:c,visits:w}=wi(o,r,v,b);this.visits=w,this.habitat=c,this.lights=h,this.barriers=h.filter(M=>!M.id).map(({x:M,y:T})=>[M,T,M,T,.15]),this.field=a.createTexture();let u=a.TEXTURE_2D_ARRAY;a.bindTexture(u,this.field),a.texImage3D(u,0,a.RGBA8,x,x,y,0,a.RGBA,a.UNSIGNED_BYTE,k),a.texParameteri(u,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(u,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(u,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(u,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),this.groups=new Map;for(let M of["lantern","arc"]){let T=h.filter(R=>R.type===M).flatMap(({x:R,y:C})=>[R,C,r.surface.level(R,C),0]);T.length&&this.groups.set(M,Ai(a,l.mesh(M),T))}h.length&&(this.halo=Ai(a,null,h.flatMap(({x:M,y:T,z:R,type:C})=>[M,T,R,+(C==="lantern")])))}pools=new Float32Array(So*4);gains=new Float32Array(So*2);prepare(a,l){if(this.night=l,this.active=0,!l||!this.lights.length)return;let[o,r,v]=a.eye,b=this.programs.compact?70:120,k=this.lights.map(y=>({...y,d:Math.hypot(o-y.x,r-y.y,v-y.z)})).filter(y=>y.d<b).sort((y,x)=>y.d-x.d).slice(0,this.programs.compact?4:So);for(let y of k){let x=this.active++;this.pools.set([y.x,y.y,y.z,y.type==="lantern"?-y.row:y.row],x*4),this.gains.set([Math.min(1,(b-y.d)/(b*.32)),y.id??0],x*2)}}bind(a,l=!1){let o=this.gl;o.uniform1i(a.at("nocturne"),Number(this.night)),o.uniform1i(a.at("litCount"),this.active),this.active&&(o.uniform4fv(a.at("pools[0]"),this.pools),o.uniform2fv(a.at("lampGainId[0]"),this.gains)),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D_ARRAY,this.field),o.uniform1i(a.at("blocks"),8),l&&a.sampler("roundStone",9,this.programs.paving)}draw(a,l,o=!1){if(!this.lights.length)return;let r=this.gl,v=o?this.programs.depth:this.programs.posts;v.use(a,l.centre,l.span),o||(r.uniform1i(v.at("nocturne"),Number(this.night)),v.sampler("shade",3,l.shadows.depth));for(let[b,k]of this.groups)o||r.uniform1i(v.at("electric"),+(b==="arc")),k.draw()}glow(a,l){if(!this.night||!this.halo)return;let o=this.gl;this.programs.glow.use(a,l.centre,l.span),o.depthMask(!1),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),this.halo.draw(),o.blendFunc(o.ONE,o.ZERO),o.disable(o.BLEND),o.depthMask(!0)}dispose(){this.gl.deleteTexture(this.field),this.halo?.dispose();for(let a of this.groups.values())a.dispose()}};var $e=Math.PI,mn=2*$e,ns=2.39996323,Me=3;function io(i){let a=Math.imul(i^i>>>16,73244475);return a=Math.imul(a^a>>>16,73244475),((a^a>>>16)>>>0)/4294967296}function Xe(i){let a=i|0;return()=>(a^=a<<13,a^=a>>>17,a^=a<<5,(a>>>0)/4294967296)}var Et=(i,a)=>i.map((l,o)=>l+a[o]),Jt=(i,a)=>i.map(l=>l*a),ae=(i,a,l)=>i.map((o,r)=>o+(a[r]-o)*l),ie=(i,a)=>i.map((l,o)=>l-a[o]),pn=([i,a,l],[o,r,v])=>[a*v-l*r,l*o-i*v,i*r-a*o],re=i=>Jt(i,1/Math.max(1e-4,Math.hypot(...i))),Rt=(i,a,l)=>[Math.cos(i)*a,Math.sin(i)*a,l],zo=[0,0,1],He={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},Ie=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function ro(i,a){let[l,o,r,v,b]=He[i],k=Xe(83409+a*2307+i.charCodeAt(0)*161),y=($,N)=>$+(N-$)*k(),x=i==="hanging",h=i==="slender",c=i==="spire",w=i==="open",u=i==="fruit",M=i==="thicket",T=r*(.85+.13*a),R=v*(.94+.087*a),C=[],L=[];function U($,N,B){C.push({points:$,radii:N,order:B})}function I($,N,B,tt,nt){let Y=[],it=c?4:6;for(let st=0;st<it;st++){let ot=st%2===0?1:-1,ct=st===0?0:ot*y(.44,1.69)*(1+st*.08),bt=tt+(st===0?.1:y(-.89,.74)),dt=B*y(.66,1.14)*(st>3?.78:1),ut=Rt(N+ct,Math.cos(bt)*dt,Math.sin(bt)*dt),At=Rt(N+ct+$e/2,1,0),xt=st===0?y(-.28,.28):ot*y(.15,1.12),Lt=Et(Jt(At,Math.cos(xt)),Jt(re(pn(ut,At)),Math.sin(xt)));Y.push({forward:ut,across:Jt(Lt,dt*y(.455,.689)),bend:dt*(nt+y(.08,.31)),tile:k()>.5?1:0,gain:y(.8,1.15)})}L.push({p:$,sprays:Y})}let S=y(0,mn),D=y(.07,.22)*o*(c?.38:1),_=$=>{let N=Math.max(0,$/l);return Et(Rt(S,D*N,$),Rt(S+1.97,o*(u?.096:.057)*Math.sin(9*N+a)*Math.min(1,N*3.9),0))},X=$=>R*Math.pow(Math.max(.001,1-$),.76),H=c?.995:w?.891:i==="fruit"?.665:.823,et=[-.62,0,.11,Math.min(.44,.76*T*l),T*l];for(let $=1;$<=7;$++)et.push(l*(T+(H-T)*$/7));let J=et.map(_),Q=$=>{let N=et.findIndex(B=>B>=$);return N<1?N<0?J.at(-1):J[0]:ae(J[N-1],J[N],($-et[N-1])/(et[N]-et[N-1]))};U(J,et.map(($,N)=>N<4?R*[1.39,1.57,1.3,1.065][N]:X($/l/H)),0);for(let $=0;$<6;$++){let N=S+$*ns,B=R*y(1.8,2.45);U([Et(_(.23),Rt(N,R*.54,y(.04,.27))),Rt(N,B*.53,.09),Rt(N,B,-.1)],[R*.53,R*.43,.014],1)}if(c||w){for(let $=0;$<b;$++){let N=$/b,B=c?6:5;for(let tt=0;tt<B;tt++){let nt=l*(T+(H-T)*N)+y(-.023,.023)*l,Y=S+ns*$+mn*tt/B+y(-.24,.24),it=o*y(.61,.87)*(c?1-.89*N:.96-.42*N*N),st=Q(nt),ot=l*(c?-.006-.031*Math.min(1,N*5)+.055*N:y(.05,.115)),ct=Et(st,Rt(Y-.12,it*.48,ot*.47-(c?.31:.12))),bt=Et(st,Rt(Y,it,ot));U([st,ct,bt],[.063*(1-.64*N),.031,.006],2);let dt=o*(c?.36:.426)*(1-.57*N);I(ae(ct,bt,.43),Y,dt,c?.14:.53,c?.23:.04),N<.87&&I(ct,Y+y(-.6,.6),dt*.93,c?-.24:.24,.16)}}I(Q(l*(H-.046)),S,o*.24,1.34,0)}else for(let $=0;$<b;$++){let N=$/(b-1),B=S+ns*$+y(-.37,.37),tt=l*(T+N*(H-T)*.94),nt=l*(T+(M?.24:.182)+N*(.896-T-(M?.24:.182))+y(-.057,.057)),Y=o*y(.615,.8)*(1-(u?.61:.81)*Math.pow(N,u?2.85:3.45)),it=Q(tt),st=Et(_(nt),Rt(B,Y,0)),ot=y(-.184,.184)*Y,ct=Et(ae(it,st,.29),Rt(B+$e/2,ot*.68,y(-.052,.168)*Y)),bt=Et(ae(it,st,.62),Rt(B+$e/2,ot,y(-.12,.16)*Y)),dt=Math.min(R*y(.46,.663)*(1-.57*N),.775*X(tt/l/H));U([it,ct,bt,st],[dt,dt*.77,dt*.46,.016],2);let ut=o*(h?.443:u?.371:.34)*y(.86,1.15),At=x?-.81:h?-.18:N*.65-.02;I(st,B,ut,At,x?.39:.1);for(let xt=0;xt<4;xt++){let Lt=xt===0?ct:xt===1?bt:ae(bt,st,xt===2?.39:.74),ht=B+(xt%2?1:-1)*y(.63,1.38),Ot=l*(xt<2?y(.069,.157):y(-.028,.086))*(1-.53*N),ge=Et(Lt,Rt(ht,o*y(.17,.319)*(1-.46*N),Ot)),Nt=Et(ae(Lt,ge,.49),Rt(ht+.93,ut*.097,y(-.115,.116)));if(U([Lt,Nt,ge],[dt*(xt<2?.47:.27),dt*.177,.008],3),I(ge,ht,ut*y(.77,1.17),At+y(-.51,.42),x?.47:.13),xt%2===0||!M&&xt===1){let jt=Et(Nt,Rt(B-.44,ut*.534,ut*.21));U([Nt,jt],[.022,.007],4),I(jt,B-.44,ut*.84,At+.39,.13)}}}return{name:i,h:l,r:o,branch:C,shoots:L,spruce:c,pine:w,narrow:h,droop:x,thicket:M}}function vn(i,a){let{h:l,r:o,narrow:r,spruce:v,pine:b,droop:k,branch:y,shoots:x}=i,h=[],c=[];function w(I,S,D,_,X,H,et){let J=h.length/11;return h.push(...I,...S,D,_,X,H,et),J}function u(I,S,D,_){c.push(I,S,D,S,_,D)}function M({points:I,radii:S,order:D}){let _=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][a][D];if(!_)return;if(a===0&&(D===0||D===2||D===3)){let $=[],N=[];for(let B=0;B<I.length;B++)if(B>0&&B+1<I.length&&(D!==0||B>2))for(let tt of[-.23,0,.23]){let nt=tt>0?B+1:B-1,Y=ae(I[B-1],I[B+1],.5),it=ie(Y,I[B]),st=Math.min(.139,.68*S[B]/Math.max(.001,Math.hypot(...it)));$.push(tt===0?Et(I[B],Jt(it,st)):ae(I[B],I[nt],Math.abs(tt))),N.push(tt===0?S[B]*(D===0?1.029:1.103):S[B]*.77+S[nt]*.23)}else $.push(I[B]),N.push(S[B]),B===0&&D===2&&($.push(ae(I[0],I[1],.16)),N.push(S[0]*1.073));I=$,S=N}let X=I.map(($,N)=>N).filter($=>a===0||$===0||$===I.length-1||(D===0?$===3||$>=4&&($-4)%a===0:a===1&&$===2)),H,et,J=0,Q=Math.max(1,Math.round(mn*S[0]/1.25));for(let[$,N]of X.entries()){let B=re(ie(I[X[Math.min($+1,X.length-1)]],I[X[Math.max(0,$-1)]]));H||(H=Math.abs(B[2])>.85?[0,1,0]:zo);let tt=re(pn(B,H));H=re(pn(tt,B)),$&&(J+=Math.hypot(...ie(I[N],I[X[$-1]])));let nt=h.length/11;for(let Y=0;Y<=_;Y++){let it=mn*Y/_,st=Et(Jt(H,Math.cos(it)),Jt(tt,Math.sin(it))),ot=D===0?1+(.036+.127*Math.max(0,1-Math.abs(I[N][2])*1.67))*Math.sin(it*5+N*.27):1,ct=Et(I[N],Jt(st,S[N]*ot)),bt=st;if(D===2&&J<S[0]*3.4){let dt=re([ct[0]-I[0][0],ct[1]-I[0][1],0]),ut=Math.min(1,Math.max(0,(J/S[0]-.88)/2.52));bt=re(ae(dt,st,.12+.88*ut*ut*(3-2*ut)))}w(ct,bt,Q*Y/_,J*.532,r?1:0,.79+.17*Math.min(1,Math.max(0,ct[2])),0),$&&Y&&u(et+Y-1,et+Y,nt+Y-1,nt+Y)}et=nt}}function T(I,S,D,_,X,H,et){let J=Et(Et(I,S),[0,0,-_]),Q=(Y,it,st,ot)=>{Y[2]<.45&&(Y=[Y[0],Y[1],.05+.4*Math.exp((Y[2]-.45)/.4)]);let ct=Y[2]/l,bt=[Y[0]/o,Y[1]/o,(ct-.58)*2.43],dt=re(Et(bt,[0,0,.19])),ut=Math.min(1,Math.max(0,.19+ct*.52+Math.hypot(...bt)*.36));return w(Y,dt,it,st,X,H*(.46+.63*ut),ot)},$=Jt(D,.78),N=Q(ie(I,$),0,0,0),B=Q(Et(I,$),1,0,0),tt=Q(ie(J,D),0,1,1),nt=Q(Et(J,D),1,1,1);if(et){let Y=Et(ae(I,J,.52),[0,0,_*.54]),it=Q(ie(Y,D),0,.52,.42),st=Q(Et(Y,D),1,.52,.42);u(N,B,it,st),u(it,st,tt,nt)}else u(N,B,tt,nt)}let R=v||b?5:k?4:r?3:2;if(a===4){let I=v?.27:b?.72:.62;for(let D=0;D<2;D++){let _=Rt(D*$e/2,o*1.32,0),X=[0,0,-.03*l],H=[0,0,l*1.13],et=(J,Q,$)=>w(J,re([J[0]/o,J[1]/o,$*1.5-.45]),Q,$,7+Object.keys(He).indexOf(i.name),.91,0);u(et(ie(X,_),0,0),et(Et(X,_),1,0),et(ie(H,_),0,1),et(Et(H,_),1,1))}let S=(D,_)=>w([2*o*D,2*o*_,l*I],re([D,_,.45]),D+.5,_+.5,6,.98,0);u(S(-.5,-.5),S(.5,-.5),S(-.5,.5),S(.5,.5))}if(a<4)for(let I of y){if(M(I),a===3&&I.order===2||a===2&&I.order===3){let H=I.points[0],et=I.points.at(-1),J=re(ie(et,H)),Q=Jt(re(pn(J,zo)),I.radii[0]),$=w(Et(H,Q),zo,0,0,0,1,0);w(ie(H,Q),zo,1,0,0,1,0),w(et,zo,.5,1,0,1,0),w(Et(H,[0,0,I.radii[0]]),Q,0,0,0,1,0),w(ie(H,[0,0,I.radii[0]]),Q,1,0,0,1,0),c.push($,$+1,$+2,$+3,$+4,$+2)}if(a!==3||I.order!==2)continue;let S=I.points.at(-1),D=Math.atan2(S[1],S[0]),_=(v?.429:b?.53:.637)*o*(v?1-.62*S[2]/l:1),X=Et(S,Rt(D,-_*.485,-_*.65));T(X,Rt(D,_*.58,_*1.53),Rt(D+$e/2,_,0),0,6,.94,!1),T(Et(X,Rt(D,-_*.5,_*.8)),Rt(D,_*1.81,_*.12),Rt(D+$e/2,_*.91,_*.38),.14,6,.91,!1),!v&&!b&&(T(Et(X,Rt(D+1.1,_*.46,.31*_)),Rt(D+.41,_*.88,_*1.12),Rt(D-.46,_*.87,0),.22,6,1,!1),T(Et(X,Rt(D-.92,_*.54,_*.63)),Rt(D-1.4,.91*_,.57*_),Rt(D-.27,_*.83,-.3*_),0,6,.95,!1))}for(let I=0;a<3&&I<x.length;I++){let{p:S,sprays:D}=x[I],_=a===2?3:a===1?Math.min(5,D.length):D.length;for(let X=0;X<_;X++){let{forward:H,across:et,bend:J,gain:Q,tile:$}=D[X],N=a===2?1.079:a===1?1.037:1;T(S,Jt(H,N),Jt(et,a===2?1.32:N),J,R===2?R+$:R,Q,a===0&&X<4)}}let C=h.length/11;if(C>65535)throw new RangeError("Oversized tree mesh");let L=new Float32Array(C*7),U=new Int8Array(L.buffer);for(let I=0;I<C;I++){let S=I*11,D=I*28;for(let _=0;_<3;_++)L[7*I+_]=h[S+_],U[D+12+_]=Math.round(h[S+3+_]*127);U[D+15]=Math.round(h[S+10]*127),L[7*I+4]=h[S+6],L[7*I+5]=h[S+7],U[D+24]=h[S+8],U[D+25]=Math.min(255,Math.round(h[S+9]*192))}return{data:L,indices:new Uint16Array(c)}}var Fi=i=>"rgb("+i.map(Math.round).join(",")+")";function wa(i,a){let l=Xe(a?1729:914),o=i.canvas.width,r=i.createImageData(o,o),v=Float32Array.from({length:256*256},()=>l());function b(y,x,h,c){y*=h,x*=c;let w=Math.floor(y),u=Math.floor(x),M=(T,R)=>v[(T&h-1)+((R&c-1)<<8)];return((1-y+w)*M(w,u)+(y-w)*M(w+1,u))*(1-x+u)+((1-y+w)*M(w,u+1)+(y-w)*M(w+1,u+1))*(x-u)}let k=new Float32Array(o);for(let y=0;y<o;y++){for(let x=0;x<o;x++){let h=x/o,c=y/o,w=h+.044*b(h,c,8,4)+.013*b(h,c,32,16)+.003*b(h,c,128,32),u=c+.013*b(h,c,8,16),M=Math.abs(b(w,u,32,8)-.48),T=b(w,u,64,16),R=.5+.5*Math.tanh((T-.43)*11),C=b(w,u,128,32),L=b(h,u,16,128);k[x]=a?.81+.16*L-.52*Math.max(0,1-M*5)*Math.pow(C,2)-.51*Math.max(0,L-.74)*3.6:.22+.185*b(w,u,8,4)+.315*Math.min(1,M*7)+.167*R+.18*C+.129*(l()-.5)}for(let x=0;x<o;x++){let h=4*(x+y*o);r.data[h]=k[x]*255,r.data[h+1]=b(x/o,y/o,16,32)*255,r.data[h+2]=128+260*(k[(x+1)%o]-k[(x+o-1)%o]),r.data[h+3]=255}}i.putImageData(r,0,0)}function Ma(i,a){let l=Xe(751*a+331),o=a===5,r=a===4,v=Math.PI*2,b=(x,h,c,w,u,M)=>{i.lineWidth=u,i.strokeStyle=M,i.beginPath(),i.moveTo(x,h),i.lineTo(c,w),i.stroke()},k="rgb(87,76,48)";function y(x,h,c,w,u){let M=w*Math.cos(c),T=w*Math.sin(c),R=o?.081:r?.125:.24+l()*.16,C=M*R,L=T*R,U=u*(.59+l()*.64);i.fillStyle=Fi([U*(.86+l()*.259),U,U*(.73+l()*.53)]),i.beginPath(),i.moveTo(x,h),i.quadraticCurveTo(x+M*.17-L*1.69,h+T*.17+C*1.69,x+M,h+T),i.quadraticCurveTo(x+M*.4+L*1.39,h+T*.4-C*1.39,x,h),i.fill(),!o&&w>9&&(b(x,h,x+M*.78,h+T*.78,.61,"rgba(248,251,147,.44)"),i.fillStyle="rgba(18,30,19,.21)",i.beginPath(),i.moveTo(x,h),i.lineTo(x+M,h+T),i.quadraticCurveTo(x+M*.4+L*1.39,h+T*.4-C*1.39,x,h),i.fill())}for(let x=0;x<16;x++){let h=x/16,c=128+Math.sin(h*6)*5,w=h*226,u=128+Math.sin((x+1)/16*6)*5,M=(x+1)/16*226;b(c,w,u,M,3.3-2.8*h,k);let R=(x%2===0?1:-1)*(o?.87:1)*Math.min(103,(x===15?13:59+45*l())*Math.sin(.4+h*2.37)),C=Math.min(220-w,o?49:32+35*l()),L=o?17:10;for(let U=0;U<L;U++){let I=U/L,S=c+R*I,D=w+C*I*I*.34+C*.66*I,_=c+R*(I+1/L),X=w+C*(I+1/L)*(.66+.34*(I+1/L));b(S,D,_,X,1.6-I,k);let H=U%2===0?1:-1,et=Math.atan2(X-D,_-S)+H*(.39+.74*l()),J=o?16+10*l():9+11*l(),Q=_+Math.cos(et)*J*.7,$=X+Math.sin(et)*J*.7;o||b(_,X,Q,$,.93,k);let N=165+l()*38+15*I;for(let B=0;B<(o?3:6);B++){let tt=B*.16,nt=B%2===0?1:-1;y(_+(Q-_)*tt,X+($-X)*tt,et+nt*l()*(o?.55:1.26),J*(.57+.46*l()),N)}}}for(let x=0;x<21;x++)y(125+l()*10,220+l()*8,v*l(),9+l()*9,201)}function ka(i,a){let l=Xe(193885);function o(h,c,w,u){for(let M=0;M<48;M++){let T=l()*6.283,R=l()**.64*w,C=u*(.61+l()*.643)-Math.sin(T)*R*.86;i.fillStyle=Fi([C*.99,C,C*.98]),i.beginPath(),i.ellipse(h+Math.cos(T)*R,c+Math.sin(T)*R,w*(.09+l()*.21),w*(.102+l()*.206),T,0,6.2832),i.fill()}}if(!a){for(let h=0;h<46;h++){let c=h*2.39996,w=82*Math.sqrt(h/46)*(.8+.24*l());o(128+Math.cos(c)*w,128+Math.sin(c)*w,21+l()*12,169+l()*38)}return}let{branch:r,shoots:v,r:b,h:k}=a,y=h=>128+h[0]*96/b,x=h=>(h[2]/k+.03)*220;i.strokeStyle="rgb(129,88,81)";for(let{points:h,radii:c,order:w}of r)if(!(w===1||w>2)){i.beginPath();for(let u of h)i.lineTo(y(u),x(u));i.lineWidth=Math.max(1.6,c[0]*99/b),i.stroke()}for(let{p:h,sprays:c}of v){let w=c[0].forward,u=Math.hypot(...w)*92/b;o(y(h)+w[0]*38/b,x(h)+w[2]*90/k,u*.73,139+58*h[2]/k+l()*26)}}function Ii(i,a){let l=a?128:256,o=document.createElement("canvas");o.width=o.height=l;let r=o.getContext("2d",{willReadFrequently:!0}),v=i.createTexture(),b=i.TEXTURE_2D_ARRAY;i.bindTexture(b,v);let k=Object.keys(He);i.texStorage3D(b,1+Math.log2(l),i.RGBA8,l,l,k.length+7);for(let y=0;y<k.length+7;y++){r.setTransform(l/256,0,0,l/256,0,0),r.clearRect(0,0,256,256),y<2?wa(r,y===1):y<6?Ma(r,y):ka(r,y===6?null:ro(k[y-7],0));let x=r.getImageData(0,0,l,l).data;for(let h=0;h<x.length;h+=4){let c=x[h+3]/255;x[h]*=c,x[h+1]*=c,x[h+2]*=c}i.texSubImage3D(b,0,0,0,y,l,l,1,i.RGBA,i.UNSIGNED_BYTE,x)}return i.generateMipmap(b),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.LINEAR),i.bindTexture(b,null),v}var is=64,Se=i=>Math.floor(i/is),_i=(i,a)=>Se(i)+Se(a)*1024,rs=Object.keys(He),Ge=13,bn=rs.length*Me;function Aa(i,a,l){let o=new Map,r=es(a,l,i).routes;for(let v of l)for(let[,b,k]of i.gardens[v].ways)r.push({width:b,points:k});for(let{width:v,points:b}of r){let k=v*.5+.21;for(let y=1;y<b.length;y++){let[x,h]=b[y-1],[c,w]=b[y],u=c-x,M=w-h,T={a:x,b:h,dx:u,dy:M,sq:Math.max(.01,u*u+M*M),margin:k*k};for(let R=Se(Math.min(x,c)-k);R<=Se(Math.max(x,c)+k);R++)for(let C=Se(Math.min(h,w)-k);C<=Se(Math.max(h,w)+k);C++){let L=R+1024*C;o.has(L)||o.set(L,[]),o.get(L).push(T)}}}return(v,b)=>{let k=o.get(_i(v,b));if(!k)return!1;for(let{a:y,b:x,dx:h,dy:c,sq:w,margin:u}of k){let M=Math.max(0,Math.min(1,((v-y)*h+(b-x)*c)/w));if((v-y-M*h)**2+(b-x-M*c)**2<u)return!0}return!1}}function Pi(i,a,l,o,r,v,b){if(a>=2026)return;let k=Aa(i.plan,a,l),y=new Map,x=new Set;for(let{key:h,rows:c,form:w}of i.groups){let u=Ie.get(h);if(!u)continue;let[M,T,R,C,L]=u,[U,I]=He[M],S=rs.indexOf(M);for(let D of c){let _=16*D;if(a<o[_+11]||a>=o[_+15])continue;let X=o[_],H=o[_+1],et=o[_+2],J=!v(D)[6].startsWith("green-");if(r.level(X,H)<=.18||J&&(k(X,H)||!b.free(X,H,0))){x.add(D);continue}let Q=io(D),$=io(D+8712)-.5,N=T*o[_+4],B=w.top*o[_+6],tt=o[_+3]+(Q-.5)*.93,nt=S*Me+Math.floor(Q*Me),Y=N/I,it=B/U,st=[X,H,et,D,Math.cos(tt),Math.sin(tt),Y,it,R*Math.sqrt(o[_+8])*(1+.31*$),C*Math.sqrt(o[_+9])*(1+.17*$),L*Math.sqrt(o[_+10])*(1-.24*$),$],ot=_i(X,H),ct=y.get(ot);ct||(ct={x:(Se(X)+.5)*is,y:(Se(H)+.5)*is,low:et,high:et,rows:[]},y.set(ot,ct)),ct.low=Math.min(ct.low,et-1),ct.high=Math.max(ct.high,et+1.16*B),ct.rows.push({x:X,y:H,z:et+B*.52,radius:Math.hypot(B*.62,N*1.38),scale:(.88+.24*io(D+201))*Math.min(1.21,.56+B*.036),batch:nt,data:st})}}return{blocks:Array.from(y.values()),omitted:x}}var ss=[22,50,87,195];function Ea(i,a,l){let o=i/(a*(l?.74:1));for(let r=0;r<ss.length;r++){let v=o/ss[r];if(v<=.946)return r;if(v<1.054)return r+(v-.946)/.108}return ss.length}function Ta(i,a,l,o,r,v){let b=[],k=0;function y(R,C,L){let U=R*bn+(R===4?C.batch-C.batch%Me:C.batch);(b[U]??=[]).push(C.data,L),k++}let[x,h,c]=a.eye,w=v&&c<110;for(let R of i.blocks){let{x:C,y:L,low:U,high:I,rows:S}=R;if(r){let D=1.42*r.span+165;if(Math.abs(C-r.centre[0])>D||Math.abs(L-r.centre[1])>D)continue}else if(!Number.isFinite(l(a,C,L,(U+I)*.5,Math.hypot(65,(I-U)*.5))))continue;for(let D of S){if(!r&&!Number.isFinite(l(a,D.x,D.y,D.z,D.radius)))continue;let _=Math.sqrt((x-D.x)**2+(h-D.y)**2+(c-D.z)**2);if(!r&&w&&_>780)continue;let X=Ea(_,D.scale,o);if(r)y(Math.max(r.span>490?4:2,Math.round(X)),D,1);else{let H=Math.floor(X),et=1-(X-H);y(H,D,et),et<1&&y(H+1,D,-et)}}}let u=new Float32Array(k*Ge),M=[],T=0;for(let R=0;R<b.length;R++){if(!b[R])continue;let C=b[R];M.push({index:R,first:T,count:C.length/2});for(let L=0;L<C.length;L+=2){let U=T++*Ge;u.set(C[L],U),u[U+Ge-1]=C[L+1]}}return{ranges:M,packed:u}}var Si=`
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
}`,zi=`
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
`,Ra=`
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
}`,gn=class{constructor(a,l,o,r){let{header:v,lens:b,air:k,shadowLight:y}=r;this.gl=a,this.compact=o,this.meshes=new Map,this.stems=new Map;try{this.main=new l(a,v+b+Si,v+b+k+y+so+zi+Ra),this.shadow=new l(a,v+`#define SHADOW
`+b+Si,v+zi+"void main(){surfaceColour();}"),this.sprays=Ii(a,o),this.instances=a.createBuffer()}catch(x){throw this.dispose(),x}}mesh(a){if(this.meshes.has(a))return this.meshes.get(a);let l=this.gl,o=a%bn;this.stems.has(o)||this.stems.set(o,ro(rs[Math.floor(o/Me)],o%Me));let r=this.stems.get(o),{data:v,indices:b}=vn(r,Math.floor(a/bn)),k=l.createVertexArray(),y=l.createBuffer(),x=l.createBuffer();l.bindVertexArray(k),l.bindBuffer(l.ARRAY_BUFFER,y),l.bufferData(l.ARRAY_BUFFER,v,l.STATIC_DRAW),l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,x),l.bufferData(l.ELEMENT_ARRAY_BUFFER,b,l.STATIC_DRAW);for(let c=0;c<8;c++)l.enableVertexAttribArray(c);l.vertexAttribPointer(0,3,l.FLOAT,!1,28,0),l.vertexAttribPointer(1,4,l.BYTE,!0,28,12),l.vertexAttribPointer(2,2,l.FLOAT,!1,28,16),l.vertexAttribPointer(3,2,l.UNSIGNED_BYTE,!1,28,24);for(let c=4;c<8;c++)l.vertexAttribDivisor(c,1);let h={vao:k,points:y,elements:x,count:b.length};return this.meshes.set(a,h),h}draw(a,l,o,r,{shadow:v=!1,picking:b=!1,moving:k=!1,selected:y=0,pixel:x}={}){let h=this.gl,c=v?this.shadow:this.main,w=b?o.trees:Ta(a,l,r,this.compact,v?o:null,k);if(!v&&!b&&(o.trees=w,w.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!w?.packed.length)return!1;c.use(l,o.centre,o.span),v||(o.street.bind(c),c.sampler("shade",3,o.shadows.depth),h.uniform1i(c.at("picking"),Number(b)),h.uniform1i(c.at("selected"),y),b&&h.uniform2fv(c.at("pickPixel"),x),h.uniform1f(c.at("clockTime"),w.time)),h.activeTexture(h.TEXTURE10),h.bindTexture(h.TEXTURE_2D_ARRAY,this.sprays),h.uniform1i(c.at("sprays"),10),h.bindBuffer(h.ARRAY_BUFFER,this.instances),h.bufferData(h.ARRAY_BUFFER,w.packed,h.STREAM_DRAW);for(let{index:u,first:M,count:T}of w.ranges){let{vao:R,count:C}=this.mesh(u);h.bindVertexArray(R),h.bindBuffer(h.ARRAY_BUFFER,this.instances);for(let L=0;L<3;L++)h.vertexAttribPointer(4+L,4,h.FLOAT,!1,4*Ge,M*Ge*4+L*16);h.vertexAttribPointer(7,1,h.FLOAT,!1,4*Ge,M*Ge*4+48),h.drawElementsInstanced(h.TRIANGLES,C,h.UNSIGNED_SHORT,0,T)}return h.bindVertexArray(null),w.ranges[0].index<bn&&!!w.time}dispose(){let a=this.gl;for(let{vao:l,points:o,elements:r}of this.meshes.values())a.deleteVertexArray(l),a.deleteBuffer(o),a.deleteBuffer(r);this.meshes.clear(),this.stems.clear(),this.main&&a.deleteProgram(this.main.program),this.shadow&&a.deleteProgram(this.shadow.program),this.sprays&&a.deleteTexture(this.sprays),this.instances&&a.deleteBuffer(this.instances)}};function yn(i,a){let l=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0],r=i.length/7;for(let x=0;x<i.length;x+=7)for(let h=0;h<3;h++)l[h]=Math.min(l[h],i[x+h]),o[h]=Math.max(o[h],i[x+h]);let v=o.map((x,h)=>x-l[h]),b=Math.max(...v),k=new Float32Array(i.length+42);k.set(i);for(let x=0;x<i.length;x+=7)for(let h=0;h<3;h++)k[x+h]=(2*k[x+h]-l[h]-o[h])/b;let y=i.length;for(let[x,h]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])k.set([x,h,-v[2]/b-.002,0,0,0,-1],y),y+=7;return{vertices:k,count:r,angle:a}}function Ci(i,a){let[l,,o,r,v]=Ie.get(i),b=ro(l,Math.floor(io(a)*Me)),{data:k,indices:y}=vn(b,0),x=new Uint8Array(k.buffer),h=[],c=Xe(a+4127),w=b.narrow?[.77,.74,.69]:[.362,.299,.238];for(let T of y){if(x[28*T+24]>=2)continue;let R=7*T,C=Math.max(-.025,k[R+2]),L=x[28*T+25]/192;h.push(k[R],k[R+1],C,w[0]*L,w[1]*L,w[2]*L,.02)}let u=b.pine||b.spruce,M=u?6:5;for(let{p:T,sprays:R}of b.shoots)for(let{forward:C,across:L,bend:U,gain:I}of R){let S=(X,H,et=0)=>{let J=T.map((Q,$)=>Q+C[$]*X+L[$]*H);return J[2]=Math.max(.05,J[2]+et-U*X*X),J},D=(X,H)=>h.push(...X,o*H,r*H,v*H,.015),_=I*(.63+.49*T[2]/b.h+.17*Math.hypot(T[0],T[1])/b.r);D(S(0,-.021),.52),D(S(0,.021),.52),D(S(1,0),.81);for(let X=0;X<2*M;X++){let H=.08+X*.74/(2*M),J=(X%2===0?1:-1)*(u?.56:.78)*(.67+.46*c())*Math.sin(.66+2.42*H),Q=u?.071:b.droop?.09:.123,$=H+(u?.074:.116),N=(c()-.53)*.23,B=S(H,0),tt=S($-Q,J*.52,N),nt=S($+Q,J*.52,N+.062),Y=S($+.126,J,N+.025),it=_*(.68+.43*c());D(B,it*.8),D(tt,it),D(nt,it*.96),D(tt,it),D(nt,it*.96),D(Y,it*1.24)}}return yn(h,24)}function Di(i,a,l){let o=a.objects[l];if(!o||a.redirects[l])return;let r=o[0];if(i.sites[r]?.row===l||o[6]==="survey"&&/^[wr]\d+$/.test(o[8])&&r==="house-"+o[8])return r}var Li={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},lc=Object.keys(Li),Ct=class extends Error{code;phase;meta;constructor(a,l,o={},r=Li[a]){super(r),this.code=a,this.phase=l,this.meta=o}};function _o(i,a,l,o={}){return i instanceof Ct?(i.meta={...o,...i.meta},i):i instanceof Error&&i.name==="TimeoutError"?new Ct("TIMEOUT",l,o):new Ct(a,l,o)}function Oi(i,a,l){let o=i.status,r={asset:a,status:o,expectedVersion:l.slice(0,16)};if(o!==200)throw new Ct(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",r);if(!i.body)throw new Ct("FETCH","fetch",r);if(i.headers.get("content-type")?.includes("text/html"))throw new Ct("MIME","fetch",r);if(/\.(gz|bin)$/.test(a)&&i.headers.has("content-encoding"))throw new Ct("GZIP_STREAM","unpack",r);return i.body}function Ni(i){let a=l=>{throw new Ct(l,"capabilities")};globalThis.isSecureContext||a("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||a("CRYPTO"),globalThis.DecompressionStream||a("GZIP_API"),globalThis.createImageBitmap||a("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&a("STREAM_API"),i&&!AbortSignal.any&&a("ABORT_ANY")}function Ui(i){let a=document.getElementById("launch-help"),l=a?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),r=performance.now(),v=!1,b=null,k=null,y=!1;if(document.documentElement.dataset.client="started",a){delete a.dataset.problem;let h=a.querySelector("button");h&&(h.hidden=!0);let c=a.querySelector("span");c&&(c.textContent="Долго загружается?")}function x(h,c){let w=c?.meta,u={route:i,build:l,phase:h,code:c?.code??null,asset:w?.asset??null,expectedVersion:w?.expectedVersion??null,status:w?.status??null,elapsedMs:Math.round(performance.now()-r),bytes:w?.bytes??null,year:b,restored:k,firstFrame:v};for(let M of o)M.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(u))}return x("script"),{begin(h){r=performance.now(),v=!1,b=h??null,k=null,a&&(a.hidden=!1),x("capabilities")},stage(h){x(h)},scene(h,c=!1){b=h,k=c,x("fetch")},ready(h){v&&b===h&&!y||(y=!1,v=!0,b=h,a&&(a.hidden=!0),x("ready"))},fail(h,c){y=!0,c!==void 0&&(b=c),x(h.phase,h);let w=h.meta.asset;return h.message+" ["+h.code+(w?" · "+w:"")+"]"}}}function ji(i,a,l){let o=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(i),r=setTimeout(a,o?24e4:3e4),v;return o&&(v=setTimeout(a,6e4)),{received(b){!o||b<=0||(clearTimeout(v),v=setTimeout(a,3e4),l?.(b))},close(){clearTimeout(v),clearTimeout(r)}}}var Bi=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function $i(i){return Bi.has(i)}function Xi(i,a,l){for(let o=1;o*16<i.length;o++){let r=o*16;if(i[r+11]>2026||i[r+15]<=2026)continue;let v=i[r],b=i[r+1];if(v<-300||v>400||b<-270||b>350)continue;let k=a(o)[0];if(!(k!=="auto"&&!Bi.has(k)))for(let[y,x,h,c,w,u]of l){let M=v-y,T=b-x;if(Math.abs(M*h+T*c)<=w&&Math.abs(T*h-M*c)<=u){i[r+11]=i[r+15];break}}}}function ce(i){if(!i)throw new Error("Invalid December 2026 geometry")}function Hi(i){let a=new DataView(i).getUint32(0,!0),l=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(i,4,a)));ce(l.format==="YDW1"&&l.year===2026);for(let[b,k]of[[l.walks,6],[l.clearings,6],[l.barriers,5],[l.pools,5]])ce(Array.isArray(b)&&b.length>0&&b.every(y=>y.length===k&&y.every(Number.isFinite)));ce(l.walks.length===4&&l.walks.every(([,,b,k,y,x])=>Math.abs(b*b+k*k-1)<1e-4&&y>0&&x>0)),ce(l.roads.length>0&&l.roads.every(b=>b.length===4&&b.every(Number.isFinite)));let o=4+Math.ceil(a/4)*4;function r(b){ce(Number.isSafeInteger(b)&&b>=0&&o+b<=i.byteLength);let k=new Uint8Array(i,o,b);return o+=b,k}let v=l.models.map(([b,k,y,x,h])=>{ce(k>0&&y>0&&y%3===0&&h>0&&[k,y,x,h].every(Number.isInteger));let c=r(k*16),w=r(y*4),u=r(x*20),M=r(h*24),T=new Uint32Array(i,w.byteOffset,y);return ce(T.every(R=>R<k)),{name:b,vertices:c,indices:w,lights:u,poses:M,count:h}});return ce(o===i.byteLength),{...l,models:v}}function Gi(i,a,l){let{vertices:o,indices:r}=i.models.find(c=>c.name==="linden"),v=new Float32Array(o.buffer,o.byteOffset,o.length/4),b=new Uint32Array(r.buffer,r.byteOffset,r.length/4),k=new Float32Array(b.length*4),y=new Uint8Array(k.buffer),x=0;for(let c=2;c<v.length;c+=4)x=Math.max(x,v[c]);let h=0;for(let c=0;c<b.length;c+=3){let w=4*b[c],u=4*b[c+1],M=4*b[c+2];if(l){let T=v[u]-v[w],R=v[u+1]-v[w+1],C=v[u+2]-v[w+2],L=v[M]-v[w],U=v[M+1]-v[w+1],I=v[M+2]-v[w+2];if(Math.hypot(R*I-C*U,C*L-T*I,T*U-R*L)<.095)continue}for(let T of[w,u,M]){for(let R=0;R<3;R++)k[h+R]=v[T+R]*a/x;y.set([89,68,61,10],4*(h+3)),h+=4}}return k.subarray(0,h)}var Po=[-320,-320,768,704],Co=[-2560,-1728,4608,4608];function qi(i,a,l,o){let r=o?Po:Co,v=o?2:1/3,b=document.createElement("canvas");b.width=r[2]*v,b.height=r[3]*v;let k=b.getContext("2d");k.fillStyle="#000",k.fillRect(0,0,b.width,b.height),k.setTransform(v,0,0,v,-r[0]*v,-r[1]*v),k.globalCompositeOperation="lighter";for(let[x,h,c,w,u]of a){let M=k.createRadialGradient(x,h,0,x,h,c),T=(w&16777215).toString(16).padStart(6,"0");for(let[R,C]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])M.addColorStop(R,"#"+T+Math.round(u*C*255).toString(16).padStart(2,"0"));k.fillStyle=M,k.fillRect(x-c,h-c,2*c,2*c)}if(o){k.globalCompositeOperation="destination-out";let x={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:h,poses:c}of o){let w=x[h];if(!w)continue;let u=new Float32Array(c.buffer,c.byteOffset,c.byteLength/4);for(let M=0;M<u.length;M+=6){let T=u[M+5]*w;k.save(),k.translate(u[M],u[M+1]),k.rotate(h==="digits"?Math.atan2(u[M+4],u[M+3])+Math.PI/2:-.43),h==="digits"?k.scale(3.9,.83):w<1.3&&(k.scale(1.7,.89),k.translate(T*.56,0));let R=T*1.52,C=k.createRadialGradient(0,0,0,0,0,R);C.addColorStop(0,"rgba(0,0,0,.68)"),C.addColorStop(.43,"rgba(0,0,0,.40)"),C.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=C,k.fillRect(-R,-R,R*2,R*2),k.restore()}}}let y=l(i,b);return b.width=b.height=1,y}var wn=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${Po[0]}.,${Po[1]}.))/vec2(${Po[2]}.,${Po[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${Co[0]}.,${Co[1]}.))/vec2(${Co[2]}.,${Co[3]}.);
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
`,Fa=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,Ia=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,Sa=`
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
`,za=`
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
`,_a=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,ao=16711680;function Pa(){let i=[];function a(l,o){let r=l*Math.PI/10,v=o*Math.PI/10,b=.926*Math.sin(v);return[b*Math.cos(r),b*Math.sin(r),1.014-.926*Math.cos(v),0]}for(let l=0;l<20;l++)for(let o=0;o<10;o++){let r=a(l,o),v=a(l+1,o),b=a(l+1,o+1),k=a(l,o+1);o&&i.push(...r,...v,...b),o<9&&i.push(...b,...k,...r)}return new Float32Array(i)}var xn=class{buffers=[];arrays=[];batches=[];constructor(a,l,{Pipeline:o,header:r,lens:v,air:b,paint:k,winterModels:y=[]}){this.gl=a;let[x,h,c,w]=l.walks;this.laneAxis=w.slice(0,4),this.laneExtent=w.slice(4),this.globes=[];for(let{name:M,poses:T}of l.models){if(M!=="laceBird"&&M!=="rosette")continue;let R=new Float32Array(T.buffer,T.byteOffset,T.length/4);for(let C=0;C<R.length;C+=6)this.globes.push(R[C],R[C+1])}ce(this.globes.length===6),this.musicAxis=c.slice(0,4),this.musicExtent=c.slice(4),this.cinemaAxis=x.slice(0,4),this.merchantAxis=h.slice(0,4),this.walkExtents=[...x.slice(4),...h.slice(4)];let u=r+v+Fa;try{this.map=qi(a,l.pools,k,l.models);let M=new ArrayBuffer(l.roads.length*20),T=new Uint8Array(M),R=new Float32Array(M),C=l.roads.map(([L,U,I,S],D)=>{R.set([L,U,I+4.4,-8*S],D*5);let _=D%9===1;return T.set(_?[184,216,255,190]:[255,192,116,206],D*20+16),[L,U,18+S*13,_?12641023:16763796,.41*S]});this.roads=qi(a,C,k),this.roadPoints=this.array(T,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=l.roads.length,a.bindVertexArray(null),this.solid=new o(a,u+Ia,r+v+b+wn+Sa),this.stars=new o(a,u+za,r+_a);for(let L of l.models){let{name:U,count:I,vertices:S,indices:D,lights:_,poses:X}=L,H=this.buffer(X),et=this.array(S,H,!1);this.buffer(D,a.ELEMENT_ARRAY_BUFFER);let J=_.length?this.array(_,H,!0):null,Q=U==="laceBird"||U==="rosette",$=Q?Pa():null,N=new Float32Array(S.buffer,S.byteOffset,S.length/4),B=0;for(let tt=0;tt<N.length;tt+=4)B=Math.max(B,Math.hypot(N[tt],N[tt+1],N[tt+2]));this.batches.push({name:U,finish:U==="ice"?1:U==="hall"?2:U==="slope"?3:0,feature:ao+1+y.indexOf(Q?"laceBird":U),shell:$&&{mesh:this.array($,H,!1),count:$.length/4},count:I,radius:B,instances:H,poses:new Float32Array(X.buffer,X.byteOffset,X.length/4),visible:new Float32Array(I*6),mesh:et,points:J,faces:D.length/4,bulbs:_.length/20}),a.bindVertexArray(null)}}catch(M){throw this.dispose(),M}}buffer(a,l=this.gl.ARRAY_BUFFER){let o=this.gl,r=o.createBuffer();return ce(r),this.buffers.push(r),o.bindBuffer(l,r),o.bufferData(l,a,o.STATIC_DRAW),r}array(a,l,o){let r=this.gl,v=r.createVertexArray();ce(v),this.arrays.push(v),r.bindVertexArray(v),this.buffer(a);let b=(k,y,x,h,c)=>{r.enableVertexAttribArray(k),r.vertexAttribPointer(k,y,x,!1,h,c)};return b(0,3,r.FLOAT,o?20:16,0),b(1,4,r.UNSIGNED_BYTE,o?20:16,o?16:12),o&&b(4,1,r.FLOAT,20,12),r.bindBuffer(r.ARRAY_BUFFER,l),b(2,3,r.FLOAT,24,0),b(3,3,r.FLOAT,24,12),r.vertexAttribDivisor(2,1),r.vertexAttribDivisor(3,1),v}cull(a,l,o){let r=this.gl,v=r.drawingBufferHeight/(2*a.vertical);for(let b of this.batches){let{poses:k,visible:y,radius:x}=b,h=0;for(let c=0;c<k.length;c+=6){let w=(x+1)*k[c+5],u=l(a,k[c],k[c+1],k[c+2],w);!Number.isFinite(u)||w*v/u<(o?2.2:.67)||(y.set(k.subarray(c,c+6),h),h+=6)}b.count=h/6,h&&(r.bindBuffer(r.ARRAY_BUFFER,b.instances),r.bufferSubData(r.ARRAY_BUFFER,0,y,0,h))}}draw(a,l,o,r){let{gl:v,solid:b,stars:k}=this;l||this.cull(a,o,r),b.use(a,[0,0,0],1),b.sampler("lamps",5,this.map),b.sampler("streets",6,this.roads),v.uniform1i(b.at("december"),1),v.uniform1i(b.at("picking"),Number(l));for(let y of this.batches)y.count&&(v.uniform1i(b.at("finish"),y.finish),v.uniform1i(b.at("feature"),y.feature),v.bindVertexArray(y.mesh),v.drawElementsInstanced(v.TRIANGLES,y.faces,v.UNSIGNED_INT,0,y.count),l&&y.shell&&(v.bindVertexArray(y.shell.mesh),v.drawArraysInstanced(v.TRIANGLES,0,y.shell.count,y.count)));if(!l){k.use(a,[0,0,0],1),v.uniform1f(k.at("height"),v.drawingBufferHeight),v.depthMask(!1),v.enable(v.BLEND),v.blendFunc(v.ONE,v.ONE);for(let y of this.batches)y.count&&y.points&&(v.bindVertexArray(y.points),v.drawArraysInstanced(v.POINTS,0,y.bulbs,y.count));a.eye[2]>52&&(v.bindVertexArray(this.roadPoints),v.drawArraysInstanced(v.POINTS,0,this.roadCount,1)),v.disable(v.BLEND),v.depthMask(!0)}v.bindVertexArray(null)}dispose(){let a=this.gl;for(let l of this.arrays)a.deleteVertexArray(l);for(let l of this.buffers)a.deleteBuffer(l);this.map&&a.deleteTexture(this.map),this.roads&&a.deleteTexture(this.roads),this.solid&&a.deleteProgram(this.solid.program),this.stars&&a.deleteProgram(this.stars.program)}};var as="Собинова, 33";function Yi(i){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(i)}function En(){return cs(ls(_e),119)}function cs(i,a){let l=new Uint32Array(i.buffer),o=[];for(let r=0;r<i.length;r+=5){let v=l[r+3],b=v>>>24&15;o.push(i[r],i[r+1],Math.max(-.036,i[r+2]),(v&255)/255,(v>>>8&255)/255,(v>>>16&255)/255,b===5||b===15?.62:.064)}return yn(o,a)}var _e=15389,Tn="house-w115478389",Ca=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],le=19.31,ke=11.78,ze=[233,121,77,12],Do=[211,86,52,12],Mn=[247,150,102,12],fe=[138,56,35,12],Da=[242,228,203,13],Ve=[74,48,43,14],kn=[59,60,66,14],La=[69,77,89,5],Lo=[106,106,110,2],Vi=[147,151,157,13],An=[153,75,46,14],We=[2.45,6,8.29,10.58,13.65,17.52],Wi=3.35,Ht=7.84;function ls(i,a=!1){let l=[];function o(U,I,S,D){let _=U/le,X=I/ke,[H,et,J,Q]=Ca,$=Y=>(1-X)*(H[Y]*(1-_)+et[Y]*_)+X*(Q[Y]*(1-_)+J[Y]*_),[N,B,tt,nt=8]=D;l.push($(0),$(1),S,N|B<<8|tt<<16|nt<<24,i)}function r(U,I,S,D,_){for(let X of[U,I,S,S,D,U])o(...X,_)}function v(U,I,S,D){for(let _ of[U,I,S])o(..._,D)}function b(U,I,S,D){let _=(N,B,tt,nt,Y)=>r(U(...N),U(...B),U(...tt),U(...nt),Y);function X(N,B,tt,nt,Y,it){B>N&&nt>tt&&_([N,Y,tt],[B,Y,tt],[B,Y,nt],[N,Y,nt],it)}function H(N,B,tt,nt,Y,it,st=.002){X(N,B,tt,nt,Y,it),_([N,Y,nt],[B,Y,nt],[B,st,nt],[N,st,nt],it),_([N,st,tt],[B,st,tt],[B,Y,tt],[N,Y,tt],fe);for(let ot of[N,B])_([ot,st,tt],[ot,Y,tt],[ot,Y,nt],[ot,st,nt],it)}let et=I===le&&S===We,J=We.at(-1);function Q(N,B){let tt=B?Wi:-.87,nt=B?Ht:Wi,Y=0;for(let it of N){let st=et&&!B&&it===J,ot=st?.765:.604,ct=it-ot,bt=it+ot,dt=st?-.04:B?4.39:.72,ut=st?2.76:B?6.47:2.38,At=st?Ve:Da,xt=ht=>ut+(st?0:.113*(1-ht*ht));X(Y,ct,tt,nt,0,ze),X(ct,bt,tt,dt,0,Do),Y=bt;for(let ht of[ct,bt])_([ht,0,dt],[ht,.19,dt],[ht,.19,ut],[ht,0,ut],An),X(ht===ct?ht-.061:ht,ht===ct?ht:ht+.061,dt,ut,-.008,At);let Lt=st?1:6;for(let ht=0;ht<Lt;ht++){let Ot=2*ht/Lt-1,ge=2*(ht+1)/Lt-1,Nt=it+Ot*ot,jt=it+ge*ot,Zt=xt(Ot),he=xt(ge);_([Nt,0,Zt],[jt,0,he],[jt,0,nt],[Nt,0,nt],ze),_([Nt,-.008,Zt],[jt,-.008,he],[jt+.061*ge,-.008,he+.086],[Nt+.061*Ot,-.008,Zt+.086],At),_([Nt,0,Zt],[jt,0,he],[jt,.19,he],[Nt,.19,Zt],Ve),_([Nt,.19,dt],[jt,.19,dt],[jt,.19,he],[Nt,.19,Zt],st?kn:La),_([Nt,.157,Zt-.085],[jt,.157,he-.085],[jt,.157,he],[Nt,.157,Zt],Ve)}for(let ht of[ct,it-.035,bt-.07])X(ht,ht+.07,dt,ut,.153,Ve);if(X(ct,bt,ut-.48,ut-.395,.149,Ve),X(ct,bt,dt,dt+.087,.147,Ve),st){for(let ht of[ct+.085,it+.06])X(ht,ht+.62,.2,2.2,.14,[106,74,56,14]),X(ht+.049,ht+.57,.95,2.15,.13,[61,71,78,15]);for(let ht of[it-.12,it+.085])X(ht,ht+.036,.86,1.37,.105,[198,157,87,13]);H(ct-.1,bt+.1,-.16,.042,-.21,Vi,.2)}else if(H(ct-.105,bt+.105,dt-.084,dt,-.105,B?Mn:fe,.2),B){for(let ht of[ct-.093,bt+.016])H(ht,ht+.078,dt-.45,dt-.085,-.061,Do);H(ct,bt,dt-.25,dt-.19,-.039,Mn)}}X(Y,I,tt,nt,0,ze)}Q(D,!1),Q(S,!0);let $=et?J-1.3:I;if(et?(H(0,J-.85,.04,.22,-.052,fe),H(J+.85,I,.04,.22,-.052,fe)):H(0,I,.04,.22,-.052,fe),!D.length)for(let N=0;N<6;N++){let B=.757+N*.409;X(0,I,B-.062,B+.21,-.014,fe),H(0,I,B,B+.361,-.086,ze)}if(et){for(let N=0;N<6;N++){let B=.757+N*.409,tt=0;for(let nt of We.slice(0,-1).concat([$+.724])){let Y=nt-.724;X(tt,Y,B-.059,B+.34,-.014,fe);let it=Math.max(1,Math.round((Y-tt)/.8));for(let st=0;st<it;st++){let ot=tt+(Y-tt)*st/it;H(ot+.019,tt+(Y-tt)*(st+1)/it-.018,B,B+.366,-.089,ze)}tt=nt+.724}}for(let N of We.slice(0,-1))X(N-.724,N+.724,2.591,3.151,-.014,fe),H(N-.723,N+.723,2.644,3.166,-.072,ze),H(N-.124,N+.124,2.566,2.824,-.102,Mn);for(let N of[4.29,11.89,15.63]){H(N-.135,N+.135,3.66,7.41,-.07,fe);for(let B=0;B<9;B++){let tt=3.69+B*.389,nt=B%2?.255:.454;H(N-nt,N+nt,tt,tt+.341,-.128,ze)}}}for(let N of[0,I])for(let B=0;B<9;B++){let tt=3.69+B*.389,nt=B%2?.55:.84;H(N===0?0:N-nt,N===0?nt:N,tt,tt+.344,-.081,Do)}for(let[N,B,tt,nt]of[[3.25,.1,-.073,fe],[3.35,.16,-.12,Mn],[3.51,.078,-.18,Do],[3.59,.064,-.103,ze],[6.98,.075,-.075,Do],[7.37,.25,-.155,fe],[7.62,.216,-.275,An]])H(0,I,N,N+B,tt,nt);H(-.38,I+.38,Ht-.1,Ht,-.38,An,-.29),_([0,0,Ht-.096],[I,0,Ht-.096],[I+.29,-.29,Ht-.096],[-.29,-.29,Ht-.096],An)}b((U,I,S)=>[U,I,S],le,We,We),b((U,I,S)=>[le-I,U,S],ke,[1.84,5.92],[5.92]);let k=Array.from({length:5},(U,I)=>(I+.5)*le/5);b((U,I,S)=>[le-U,ke-I,S],le,k,k),b((U,I,S)=>[I,ke-U,S],ke,[2.22,5.94,9.62],[]);let y=5.17,x=9.96,h=[-.38,-.38,Ht],c=[le+.38,-.38,Ht],w=[le+.38,ke+.38,Ht],u=[-.38,ke+.38,Ht],M=[y,ke/2,x],T=[le-y,ke/2,x];r(h,c,T,M,Lo),v(c,w,T,Lo),r(w,u,M,T,Lo),v(u,h,M,Lo);let R=We.at(-1);for(let U of[-1,1]){let I=R+1.11*U;r([R,-1.34,3.21],[I,-1.34,2.86],[I,0,2.86],[R,0,3.21],Lo),r([R,-1.34,3.21],[I,-1.34,2.86],[I,-1.34,2.79],[R,-1.34,3.14],kn);for(let S of[I-.033,I+.033])r([S,-1.26,2.825],[S,0,2.825],[S,0,2.771],[S,-1.26,2.771],kn),r([S,-.99,2.799],[S,0,2.14],[S,0,2.06],[S,-.99,2.719],kn)}for(let U of[.108,le-.108])for(let I=0;I<6;I++){let S=(D,_)=>[U+.067*Math.cos(D*Math.PI/3),-.199+.067*Math.sin(D*Math.PI/3),_];r(S(I,.157),S(I+1,.157),S(I+1,Ht),S(I,Ht),Vi)}if(a)for(let U of[.85,4.13,7.16,9.44,12.06,15.26]){let I=(S,D,_)=>[U+_*Math.cos(S*Math.PI/4),-.8+_*Math.sin(S*Math.PI/4),D];for(let S=0;S<8;S++)r(I(S,-.13,.19),I(S+1,-.13,.19),I(S+1,.77,.28),I(S,.77,.28),[125,86,62,14]),v(I(S,.77,.28),I(S+1,.77,.28),[U,-.8,.77],Ve);for(let S=0;S<31;S++){let D=S*2.4+U,_=.12+.32*Math.sin(D*2.27)**2,X=1.77-_+.21*Math.sin(U+S*4.71),H=(J,Q)=>[U+J*_*Math.cos(D)+Q*Math.sin(D),-.8+J*_*Math.sin(D)-Q*Math.cos(D),.75+J*(X-.75)],et=S%3?[49,74,59,14]:[169,108,61,14];v(H(0,-.03),H(0,.03),H(1,0),et);for(let J of[-1,1])v(H(.13,0),H(.55,0),H(.82,J*.095),et)}}let C=new Float32Array(l),L=new Uint32Array(C.buffer);for(let U=3;U<L.length;U+=5)L[U]=l[U];return C}var Ki=`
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
`;var Ae=16271,Rn="house-w336837167",fs="Волков-Плаза";function Ji(i){return/^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(i)}function Oo(){return cs(hs(Ae),205)}function hs(i){let a=[],l=[67,72,78],o=[49,51,56],r=[118,112,104],v=[185,183,174],b=[132,138,139],k=[85,111,121,5],y=[149,139,113,15],x=[106,126,128,11],h=(T,R,C,L,U)=>{let[I,S,D,_=14]=U;for(let[X,H,et]of[T,R,C,C,L,T])a.push(X,H,et,I|S<<8|D<<16|64+_<<24,i)};function c(T,R,C,L,U,I,S,D=S){let _=[T,C,U],X=[R,C,U],H=[R,L,U],et=[T,L,U],J=[T,C,I],Q=[R,C,I],$=[R,L,I],N=[T,L,I];h(_,X,Q,J,S),h(X,H,$,Q,S),h(H,et,N,$,S),h(et,_,J,N,S),h(J,Q,$,N,D),h(_,et,H,X,o)}c(-32.8,19.86,-9.24,8.35,-.84,10.15,v,b),c(19.86,32.2,-2.36,8.35,-.84,9.78,l,b),c(-27,18,-7,7.85,10.15,12.76,l,b),c(-31.9,-22.3,-4.75,7.8,10.15,12.28,k,b),c(-33.05,32.4,8.36,8.85,-.8,.34,o),c(-24.4,-5.7,8.28,10.62,3.54,10.35,o,b);function w(T,R,C,L,U,I,S){let D=(R-T)/I;for(let _=0;_<I;_++){let X=T+_*D,H=X+D;h([H,C,L],[X,C,L],[X,C,U],[H,C,U],S),c(X-.034,X+.034,C-.04,C+.081,L,U,o)}for(let _ of[L,U])c(T,R,C-.04,C+.106,_-.065,_+.065,o)}w(-32.86,32.24,8.49,.33,3.57,44,x),w(-32.86,-24.4,8.53,3.61,10.14,6,k),w(-23.99,-6.11,10.645,4.14,9.79,8,y),w(-5.69,32.25,8.52,3.63,9.76,25,k),w(-31.78,-22.46,7.84,10.2,12.23,7,k);for(let T of[2.67,6.85])c(-32.85,-24.42,8.5,8.62,T,T+.064,l),c(-5.65,32.25,8.5,8.62,T,T+.064,l);for(let T=0;T<=105;T++){let R=-32.7+T*.665;if(R>-24.5&&R<-5.58)continue;let C=R>-5.58&&R<18?3.55:.28,L=R<19.7?10.18:9.94,U=R>32.2?9.47:9.08;c(R-.036,R+.036,8.64,U,C,L,r)}c(32.16,37.04,-2.42,9.36,9.85,10.26,o,b),c(32.16,37.04,-2.49,-2.15,-.8,9.87,l),c(32.16,37.04,9.07,9.36,-.8,9.88,l),c(32.26,33.05,-2.12,9.02,-.8,9.85,k);for(let T=0;T<=7;T++){let R=-2.09+1.58*T;c(33.05,33.16,R-.044,R+.044,.1,9.85,r)}c(33.07,33.28,-2.15,9.04,2.7,2.92,o),c(33.21,33.28,1.71,5.25,.04,2.7,x);for(let T of[1.71,3.48,5.25])c(33.28,33.39,T-.058,T+.058,.02,2.7,o);for(let T of[3.26,3.7])c(33.39,33.46,T-.025,T+.025,.73,1.65,r);c(33.13,33.21,-2.15,9.04,6.72,6.81,l);for(let T of[3.65,9.87])c(-33.16,-32.8,-9.24,8.85,T,T+.26,o);c(-33.09,-32.84,-9.27,8.44,-.84,3.65,l),c(-33.04,-32.7,2.14,8.37,3.92,9.87,k);let u=new Float32Array(a),M=new Uint32Array(u.buffer);for(let T=3;T<u.length;T+=5)M[T]=a[T];return u}var Zi=`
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
`;var ds="green-vlas-new",No=[-409,162],us=[-415,162],ps=[-477,165],Qi={plots:[["paving",[[-391,110],[-379,110],[-378,129],[-391,129]]],["paving",[[-494,104],[-489,103],[-486,125],[-485,134],[-490,135]]],["lawn",[[-486,127],[-474,208],[-378,190],[-384,126],[-431,127],[-431,131],[-454,131],[-454,126]]],["paving",[[-398,156],[-382,156],[-380,177],[-398,176]]],["paving",Array.from({length:24},(i,a)=>[No[0]+7*Math.cos(a*Math.PI/12),No[1]+6*Math.sin(a*Math.PI/12)])],["paving",[[-458,124],[-384,124],[-383,129],[-429,130],[-430,135],[-456,135]]]],ways:[["paving",3.6,[[-486,167],ps,[-448,164],us,No,[-394,166],[-378,166]]],["paving",2.8,[[-482,133],ps,[-471,203],[-465,204],[-417,195],[-406,192],[-393,181],[-391,175]]],["paving",2.8,[[-475,210],[-471,203],us]],["paving",2.6,[[-471,203],[-434,186],[-398,171]]],["paving",2.8,[[-482,133],[-448,149],us]],["paving",2.6,[ps,[-435,134]]],["paving",2.7,[[-462,129],[-422,142],[-399,151],[-387,158]]],["paving",2.6,[[-444,134],[-417,157],No]],["paving",3.1,[No,[-402,147],[-397,128]]],["paving",2.6,[[-383,130],[-394,145],[-394,156]]],["paving",2.7,[[-486,133],[-482,133],[-462,129],[-449,134],[-435,134],[-422,130],[-397,128],[-380,127]]],["paving",2.6,[[-398,170],[-384,188]]]]};function Oa(i,a){for(let[,l,o]of Qi.ways)for(let r=1;r<o.length;r++){let[v,b]=o[r-1],k=o[r][0]-v,y=o[r][1]-b,x=Math.min(1,Math.max(0,((i-v)*k+(a-b)*y)/(k*k+y*y)));if(Math.hypot(i-v-k*x,a-b-y*x)<l/2+.68)return!1}return(i+409)**2+(a-162)**2>65&&!(i>=-399&&a>155&&a<177)}var Na=[[-469,174],[-461,172],[-450,169],[-437,169],[-425,169],[-465,193],[-455,193],[-443,193],[-432,191],[-420,188],[-411,187],[-398,182],[-387,185],[-469,182],[-458,183],[-447,180],[-437,179],[-426,176],[-414,176],[-405,176],[-481,145],[-469,145],[-463,151],[-453,155],[-441,158],[-428,159],[-461,137],[-451,139],[-440,140],[-429,140],[-418,137],[-409,136],[-400,134],[-392,134],[-433,151],[-422,150],[-412,148],[-405,141],[-389,145],[-387,151],[-474,157],[-464,159],[-456,160],[-445,146],[-401,153],[-422,181],[-385,179]].filter(([i,a])=>Oa(i,a));function tr(i,a,l,o){if(i<2020||!a.includes(ds))return;let{plan:r,meta:v,groups:b}=l,k=[],y=[],x=new Map;function h(c,w){let u=b.find(R=>R.key===c);if(!u)return;let M=u.rows.filter(R=>o(R)[6]===ds);if(!M.length)return;let T=[];for(let[R,[C,L,U]]of w.entries()){let I=M[R%M.length],S=I;R>=M.length&&(S=v.count+k.push(I),T.push(S)),y.push({id:S,x:C,y:L,yaw:U,source:I})}T.length&&x.set(c,T)}h("garden-lime",Na),h("garden-spruce",[[-462,187],[-452,181],[-440,177]]),h("park-seat",[[-467,167.2,0],[-430,160.4,Math.PI],[-449,166.8,0],[-423,165,0],[-460,161.6,Math.PI]]),h("park-light",[[-470,162],[-434,166.1],[-453,161.7],[-433,159.7],[-406,169],[-449,137]]);for(let[c,w,u,M]of[[29838,"spruce",-477,140],[32975,"tilia",-396,134],[35146,"tilia",-402,167.5]])c<=v.count&&o(c)[0]===w&&y.push({id:c,source:c,x:u,y:M});return{count:v.count+k.length,publicId:c=>c>v.count?k[c-v.count-1]:c,plan:{...r,gardens:{...r.gardens,[ds]:Qi}},groups:b.map(c=>x.has(c.key)?{...c,rows:c.rows.concat(x.get(c.key))}:c),apply(c,w){for(let{id:u,x:M,y:T,yaw:R,source:C}of y){let L=u*16;u!==C&&c.copyWithin(L,C*16,C*16+16),c[L]=M,c[L+1]=T,c[L+2]=w.level(M,T),R!==void 0?c[L+3]=R:u!==C&&(c[L+3]+=u*2.39996%(Math.PI*2))}}}}var In=[628,-492,316,440],Pe=2,er=i=>Math.max(0,Math.min(1,i));function ms([i,a,l,o]){let r=document.createElement("canvas");r.width=l*Pe,r.height=o*Pe;let v=r.getContext("2d",{willReadFrequently:!0});return v.setTransform(Pe,0,0,Pe,-i*Pe,-a*Pe),v.lineJoin=v.lineCap="round",v}function or(i,a,l){let o=ms(l);return o.drawImage(i,...a.origin,...a.grid.map(r=>(r-1)*a.cell)),o.getImageData(0,0,o.canvas.width,o.canvas.height).data}function nr(i,a,l,o,r,v,b){let[k,y,x,h]=v,c=ms(v),w=ms(v),{plan:u,forms:M,meta:T}=i,R=a.positions;function C(J){c.beginPath();for(let[Q,$]of J)c.lineTo(Q,$)}let L={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let J of a.gardens)for(let[Q,$]of u.gardens[J].plots)C($),c.fillStyle=L[Q]?`rgb(${L[Q]},0,0)`:"blue",c.fill();for(let J of a.gardens)for(let[,Q,$]of u.gardens[J].ways)C($),c.globalCompositeOperation="destination-over",c.strokeStyle="lime",c.lineWidth=Q+2.6,c.stroke(),c.globalCompositeOperation="source-over",c.strokeStyle="blue",c.lineWidth=Q+.5,c.stroke();let U=new Map;for(let J=1;J<=T.count;J++){let Q=J*16;if(l<R[Q+11]||l>=R[Q+15])continue;let $=R[Q],N=R[Q+1],B=o(J),tt=B[0],nt=M.get(tt);if(!nt||B[6]==="navigation"||tt==="reed")continue;let Y=nt.radius*Math.max(R[Q+4],R[Q+5])+6;if($+Y<k||$-Y>k+x||N+Y<y||N-Y>y+h)continue;if(["tree","garden","grove","avenue"].includes(B[6])||["garden-lime","orchard-apple","garden-spruce"].includes(tt)){let ut=Math.max(.35,R[Q+4]*.24);w.fillStyle="rgba(0,255,0,.62)",w.beginPath(),w.arc($,N,3+ut,0,7),w.fill(),c.fillStyle="blue",c.beginPath(),c.arc($,N,ut,0,7),c.fill();continue}if(!U.has(tt)){let ut=1/0,At=1/0,xt=-1/0,Lt=-1/0,ht=nt.data;for(let Ot=0;Ot<ht.length;Ot+=4)ut=Math.min(ut,ht[Ot]),At=Math.min(At,ht[Ot+1]),xt=Math.max(xt,ht[Ot]),Lt=Math.max(Lt,ht[Ot+1]);U.set(tt,[ut,At,xt-ut,Lt-At])}let[it,st,ot,ct]=U.get(tt);if(ot*R[Q+4]>80||ct*R[Q+5]>80){c.save(),c.translate($,N),c.rotate(R[Q+3]),c.fillStyle=c.strokeStyle="blue",c.lineWidth=.6;let ut=nt.data;for(let At=0;At<ut.length;At+=12){c.beginPath();for(let xt=At;xt<At+12;xt+=4)c.lineTo(ut[xt]*R[Q+4],ut[xt+1]*R[Q+5]);c.closePath(),c.fill(),c.stroke()}c.restore();continue}let bt=(ut,At,xt)=>{ut.save(),ut.translate($,N),ut.rotate(R[Q+3]),ut.fillStyle=xt,ut.fillRect(it*R[Q+4]-At,st*R[Q+5]-At,ot*R[Q+4]+2*At,ct*R[Q+5]+2*At),ut.restore()};c.globalCompositeOperation="destination-over",bt(c,1.1,"lime"),c.globalCompositeOperation="source-over",bt(c,.28,"blue");let dt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[tt];dt&&bt(w,5,`rgb(${dt},0,0)`)}let I=c.canvas.width,S=c.canvas.height,D=c.getImageData(0,0,I,S).data,_=w.getImageData(0,0,I,S).data,[X,H]=a.covers.map(J=>r.get(J)),et=J=>X[J]+(H[J]-X[J])*a.blend;return(J,Q)=>{let $=Math.floor((J-k)*Pe),N=Math.floor((Q-y)*Pe);if($<0||$>=I||N<0||N>=S)return;let B=4*($+N*I);if(D[B+2])return;let tt=b?.(J,Q);if(tt==="sealed")return;let nt=a.surface.level(J,Q);if(nt<.28)return;let Y=er(1-nt/3),it=_[B+1]/255,st=_[B]/255,ot=tt==="yard"?L.yard:D[B],ct=D[B+1]/255,bt=et(B+1)-et(B);if(!ot&&(bt<4||et(B)>145))return;let dt=.5+.24*Math.sin(.63*J+.26*Q+Math.sin(Q))+.17*Math.sin(1.43*Q-.76*J)+.09*Math.cos(3*J+Q),At=st?"waste":ot===120?"lawn":ot===40||ot===80?"garden":ot||ct?"yard":Y>.1?"bank":"meadow",[xt,Lt,ht]=Ua[At],Ot=ht*(.18+.82*dt)*(1-.55*it)*(1-.77*ct)*(1-.94*st)*(ot?1:er(bt/14));return{type:At,density:Ot,wet:Y,wear:ct,shade:it,disturbed:st,low:xt,high:Lt,patch:dt}}}var Ua={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function sr(i,a,l){let o=Math.imul(i,73856093)^Math.imul(a,19349663)^Math.imul(l,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function ja({grid:i,origin:a,cell:l},o,r,v){let b=(r-a[0])/l,k=(v-a[1])/l,y=Math.floor(b)+i[0]*Math.floor(k),x=b%1,h=k%1,c=w=>Math.max(0,o[y+w]);return c(0)*(1-Math.max(x,h))+c(i[0]+1)*Math.min(x,h)+c(x>h?1:i[0])*Math.abs(x-h)}var qa=`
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
}`,Ba=`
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
}`;function $a(){let i=document.createElement("canvas");i.width=i.height=64;let a=i.getContext("2d");for(let l=0;l<11;l++){let o=4+l*5.5,r=sr(l,1,7)*29;a.beginPath(),a.moveTo(20+l*2,64),a.quadraticCurveTo(o,30,o,r),a.quadraticCurveTo(o+3,30,26+l*2,64),a.fill()}return i}var Bt=8,Fn=class{tiles=new Map;constructor(a,l,o,r,v,b){this.gl=a,this.program=l,this.habitat=r,this.meta=v,this.surface=b,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=o(a,$a())}tile(a,l){let o=a+","+l;if(this.tiles.has(o))return this.tiles.get(o);let r=this.gl,v=[],b=0,k=this.mobile?8:18;for(let c=0;c<k;c++){for(let w=0;w<Bt*Bt;w++){let u=a*Bt+w%Bt,M=l*Bt+Math.floor(w/Bt),T=X=>sr(u,M,c*7+X),R=u+T(1),C=M+T(2),L=this.habitat(R,C);if(!L||T(3)>=L.density)continue;let U=ja(this.meta,this.surface.values,R,C);if(U<.22)continue;let I=L.type==="meadow"||L.type==="bank"||L.type==="waste",S=T(4),D=L.type==="bank"&&S<.55?7:I&&S<.018?6:I&&S<.16?5:S>.86?4:Math.floor(T(5)*4),_=L.low+(L.high-L.low)*(.54*L.patch+.46*T(6));v.push(R,C,U-.012,_,T(0),D,L.wet,L.disturbed)}c===(this.mobile?1:3)&&(b=v.length/8)}let y=r.createVertexArray(),x=r.createBuffer();r.bindVertexArray(y),r.bindBuffer(r.ARRAY_BUFFER,x),r.bufferData(r.ARRAY_BUFFER,new Float32Array(v),r.STATIC_DRAW);for(let c=0;c<2;c++)r.enableVertexAttribArray(c),r.vertexAttribPointer(c,4,r.FLOAT,!1,32,c*16),r.vertexAttribDivisor(c,1);let h={vao:y,buffer:x,middle:b,count:v.length/8,tx:a,ty:l};return this.tiles.set(o,h),h}draw(a,l){let o=this.gl,r=this.program,[v,b]=this.ranges;r.use(a,l.centre,l.span),l.street.bind(r),r.sampler("shade",3,l.shadows.depth),r.sampler("blades",5,this.card),o.uniform1f(r.at("time"),performance.now()*.001),o.uniform2fv(r.at("ranges"),this.ranges);let[k,y]=a.eye,x=(c,w)=>Math.hypot((c+.5)*Bt-k,(w+.5)*Bt-y);for(let[c,w]of this.tiles)x(w.tx,w.ty)>b+18&&this.drop(c,w);let h=!1;for(let c=Math.floor((k-b)/Bt);c<=Math.floor((k+b)/Bt);c++)for(let w=Math.floor((y-b)/Bt);w<=Math.floor((y+b)/Bt);w++){let u=x(c,w);if(u>b+6)continue;let M=(c+.5)*Bt-k,T=(w+.5)*Bt-y,R=Math.abs(M*a.right[0]+T*a.right[1]),C=M*a.forward[0]+T*a.forward[1];if(Math.abs(a.forward[2])<.5&&R>a.horizontal*(C+12)+7)continue;let L=this.tile(c,w);L.count&&(o.bindVertexArray(L.vao),u<v+6&&(o.uniform1i(r.at("card"),0),o.drawArraysInstanced(o.TRIANGLES,0,this.mobile?108:180,L.count),h=!0),u>v*.68-6&&L.middle&&(o.uniform1i(r.at("card"),1),o.drawArraysInstanced(o.TRIANGLES,0,6,L.middle)))}return o.bindVertexArray(null),h}drop(a,l){this.gl.deleteBuffer(l.buffer),this.gl.deleteVertexArray(l.vao),this.tiles.delete(a)}dispose(){for(let[a,l]of this.tiles)this.drop(a,l);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function ir(i,a,l,o,r){return new i(a,l+o+r+qa,l+Ba)}(()=>{let i=Ui("yaroslavl");var a;function l(t){a=t}function o(t){let e=document.getElementById(t);if(!e)throw new Error(`Missing element ${t}`);return e}var r=t=>o(t),v=t=>o(t),b=t=>o(t),k=t=>o(t),y=document.documentElement,x=(t,e,n)=>Math.max(e,Math.min(t,n)),h=t=>t.toLocaleString("ru-RU",{maximumFractionDigits:1}),c=(t,e)=>t.setAttribute("aria-pressed",String(e)),w=(t,e)=>{t.setAttribute("aria-label",e),t.title=e},u=JSON.parse(o("edition").textContent??""),M=u.calendar,T=M.length-1;function R(t,e,n){let s=document.createElement(t);return e!==void 0&&(s.textContent=e),n&&(s.className=n),s}function C(t){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("aria-hidden","true");let n=document.createElementNS(e.namespaceURI,"use");return n.setAttribute("href",`#i-${t}`),e.append(n),e}function L(t,e,n){let s=R("a",e);s.href=n,s.target="_blank",s.rel="noopener noreferrer",t.append(s)}function U(t,e){t.replaceChildren();for(let n of new Set(e)){let[s,f]=u.sources[n];L(t,s,f)}}function I(t){let e=0;for(let n=1;n<M.length;n++)Math.abs(M[n]-t)<Math.abs(M[e]-t)&&(e=n);return e}function S(t,e){t.max=String(T),t.value=String(e),t.setAttribute("aria-valuetext",`${String(M[e])} год`),t.style.setProperty("--fill",`${100*e/T}%`)}function D(t,e){return`data:${e};base64,${o(`asset-${t}`).textContent}`}function _(t){if(!Object.hasOwn(u.assets,t))throw new Error("Unknown asset");return u.offline?D(t,t.endsWith(".webp")?"image/webp":t.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${u.path+t}?v=${u.assets[t].slice(0,16)}`}var X=t=>_(`model-${t}.webp`);function H(t){let e=atob(t),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return n.buffer}var et=1024*1024;function J(t){if(!t)throw new Error("Damaged or missing asset")}async function Q(t,e,n,s){let f=t.getReader(),m=[],p=0;try{for(;;){n.throwIfAborted();let{value:A,done:g}=await f.read();if(g)break;if(p+=A.byteLength,p>e)throw new Ct("SIZE","integrity",{bytes:p});s?.(A.byteLength),m.push(A)}}finally{await f.cancel()}let d=new Uint8Array(p),E=0;for(let A of m)d.set(A,E),E+=A.byteLength;return d.buffer}async function $(t,e,n){e.throwIfAborted(),J(Object.hasOwn(u.assets,t));let s=8*et,f;if(u.offline){let d=o(`asset-${t}`).textContent;J(d&&d.length<=s*4/3),f=H(d)}else{let d=await fetch(_(t),{signal:e});f=await Q(Oi(d,t,u.assets[t]),s,e,n)}let m={asset:t,expectedVersion:u.assets[t].slice(0,16),bytes:f.byteLength,status:u.offline?void 0:200},p=await crypto.subtle.digest("SHA-256",f).catch(()=>{throw new Ct("CRYPTO","integrity",m)});if(Array.from(new Uint8Array(p),d=>d.toString(16).padStart(2,"0")).join("")!==u.assets[t])throw new Ct("HASH","integrity",m);if(e.throwIfAborted(),t.endsWith(".webp"))return f;try{let d=new Blob([f]).stream().pipeThrough(new DecompressionStream("gzip"));return await Q(d,20*et,e)}catch(d){throw e.throwIfAborted(),_o(d,"GZIP_STREAM","unpack",m)}}async function N(t,e,n,s){n?.throwIfAborted();let f=new AbortController,m=()=>f.abort();n?.addEventListener("abort",m,{once:!0});let p=!1,d=0,E=ji(e&&!u.offline?t:"",()=>{p=!0,m()},A=>{d+=A,s?.(A)});try{if(e)return await $(t,f.signal,E.received);let A;if(u.offline)A=new Blob([H(o(`asset-${t}`).textContent??"")]).stream();else{let g=await fetch(_(t),{signal:f.signal});if(!g.ok||!g.body)throw new Error("Unavailable resource");A=g.body}return await new Response(A.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(A){throw n?.throwIfAborted(),e?_o(A,p?"TIMEOUT":"FETCH","fetch",{asset:t,expectedVersion:u.assets[t]?.slice(0,16),bytes:d}):A}finally{E.close(),n?.removeEventListener("abort",m)}}function B(t,e){return N(t,!0,e)}function tt(t,e,n){let s=t==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(t),f=!!(u.city&&s&&crypto.subtle);return N(t,f,e,n)}async function nt(t){let e=await tt(t);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))}var Y,it;function st(){return it||(it=nt("profiles.bin").then(t=>{if(t.objects.length!==u.count+1)throw new Error("Inconsistent index");for(let[e,n]of Object.entries(u.sites))if(t.objects[n.row]?.[0]!==e)throw new Error("Inconsistent object");for(let[e,n]of Object.entries(t.redirects))if(!t.objects[Number(e)]||!t.objects[n]||t.redirects[n])throw new Error("Inconsistent replacement");return Y=t,t}).catch(t=>{throw it=void 0,t})),it}function ot(t){let e=Y.objects[t];if(!e)throw new Error("Unknown object");return e}function ct(t){let e=ot(t)[7];return e?Y.groups[e]:[t]}function bt(t,e){let n=ot(t),s=Y.gaps[t];return n[1]<=e&&e<n[2]&&!(s&&s[0]<=e&&e<s[1])}function dt(t,e){if(!t)return;let n=M[e];return ct(Y.redirects[t]??t).find(s=>bt(s,n))}function ut(t,e){if(!u.city||u.count+t.length!==u.city.count)throw new Error("Unregistered city extension");if(Y.objects.length!==u.city.count+1){if(Y.objects.length!==u.count+1||Object.keys(e).some(n=>Object.hasOwn(Y.houses,n)))throw new Error("Conflicting city extension");Y={...Y,objects:Y.objects.concat(t),houses:{...Y.houses,...e}}}}function At(t){let e=new DataView(t);if(e.byteLength<32||e.getUint32(0,!0)!==827474265)throw new Error("Model header");let n=e.getUint32(4,!0),s=[8,12,16].map(E=>e.getFloat32(E,!0)),f=[20,24,28].map(E=>e.getFloat32(E,!0));if(![...s,...f].every(Number.isFinite)||Math.min(...f)<=0)throw new Error("Model dimensions");let m=(t.byteLength-32-8*n)/6;if(m<=0||m>12e5||m%3!==0||n<1||n>256)throw new Error("Model size");let p=[],d=32;for(let E=0;E<n;E++){let A=e.getUint32(d,!0);if(A===0||A%3!==0||d+8+A*6>t.byteLength)throw new Error("Material size");let g=e.getUint32(d+4,!0);p.push({rgbm:g,points:new Uint16Array(t,d+8,A*3)}),d+=8+A*6}if(d!==t.byteLength)throw new Error("Model length");return{count:m,origin:s,size:f,parts:p}}function xt(t,e){let{count:n,size:s,parts:f}=At(t),m=Math.max(...s),p=new Float32Array(7*(n+6)),d=0;for(let{rgbm:E,points:A}of f)for(let g=0;g<A.length;g+=3){for(let F=0;F<3;F++)p[d++]=(A[g+F]/32767.5-1)*s[F]/m;for(let F=0;F<4;F++)p[d++]=(E>>>F*8&255)/255}for(let[E,A]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])p.set([E,A,-s[2]/m-.002,0,0,0,-1],d),d+=7;return{vertices:p,count:n,angle:e}}async function Lt(t){if(Object.hasOwn(Y.houses,t)){let n=Y.houses[t][9],s=await nt(typeof n=="number"?`houses-${n}.bin`:n);if(!Object.hasOwn(s,t))throw new Error("Model missing from pack");return xt(H(s[t]),-25)}let e=await tt(`mesh-${t}.bin`);return xt(e,u.models[t].view)}function ht(t){return[Math.sin(t.yaw),Math.cos(t.yaw),Math.sin(t.pitch),Math.cos(t.pitch)]}function Ot(t,e,n,s){let[f,m,p,d]=ht(s),E=t.vertices,A=1/0,g=-1/0,F=-1/0,j=1/0;for(let P=0;P<t.count*7;P+=7){let G=E[P],O=E[P+1],Z=E[P+2],K=m*G-f*O,V=(f*G+m*O)*p+Z*d;A=Math.min(A,K),g=Math.max(g,K),F=Math.max(F,V),j=Math.min(j,V)}let z=Math.min(.81*e/Math.max(.3,g-A),.78*n/Math.max(.38,F-j))*s.zoom;return[2*z/e,2*z/n,-(A+g)*z/e,-(j+F)*z/n]}var ge=`#version 300 es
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
}`;function jt(t,e){function n(g){let F=e.createProgram();if(!F)throw new Error("Program");for(let[j,z]of[[e.VERTEX_SHADER,ge],[e.FRAGMENT_SHADER,g]]){let P=e.createShader(j);if(!P)throw new Error("Shader");if(e.shaderSource(P,z),e.compileShader(P),!e.getShaderParameter(P,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(P)??"Shader");e.attachShader(F,P),e.deleteShader(P)}if(e.linkProgram(F),!e.getProgramParameter(F,e.LINK_STATUS))throw new Error("Could not link shaders");return{prog:F,basis:e.getUniformLocation(F,"basis"),scale:e.getUniformLocation(F,"scale"),pass:e.getUniformLocation(F,"shadowPass")}}let s=n(`#version 300 es
precision highp float;
void main(){}`),f=n(Nt),m=e.createFramebuffer(),p=e.createTexture(),d=e.createBuffer();if(!m||!p||!d)throw new Error("Graphics allocation");let E=Math.min(1536,e.getParameter(e.MAX_TEXTURE_SIZE));e.bindTexture(e.TEXTURE_2D,p),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,E,E,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null);for(let g of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(e.TEXTURE_2D,g,e.LINEAR);for(let g of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,g,e.CLAMP_TO_EDGE);if(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,m),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,p,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.bindBuffer(e.ARRAY_BUFFER,d);for(let[g,F,j]of[[0,3,0],[1,4,12]])e.enableVertexAttribArray(g),e.vertexAttribPointer(g,F,e.FLOAT,!1,28,j);let A;return{kind:"webgl2",upload(g){A=g,e.bufferData(e.ARRAY_BUFFER,g.vertices,e.STATIC_DRAW)},render(g){let{width:F,height:j}=t,z=ht(g);e.bindTexture(e.TEXTURE_2D,null),e.useProgram(s.prog),e.uniform1i(s.pass,1),e.uniform4fv(s.basis,z),e.bindFramebuffer(e.FRAMEBUFFER,m),e.viewport(0,0,E,E),e.clear(e.DEPTH_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,A.count),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,p),e.useProgram(f.prog),e.uniform1i(f.pass,0),e.uniform4fv(f.basis,z),e.uniform4fv(f.scale,Ot(A,F,j,g)),e.viewport(0,0,F,j),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let P=g.pitch>0?A.count+6:A.count;e.drawArrays(e.TRIANGLES,0,P)}}}function Zt(t){let e=t.getContext("2d");if(!e)throw new Error("Missing renderer");let n,s;return{kind:"canvas2d",upload(f){n=f,s=new Float32Array(3*f.count)},render(f){let[m,p,d,E]=ht(f),{width:A,height:g}=t,F=e.createImageData(A,g),j=new Float32Array(A*g).fill(1/0),[z,P,G,O]=Ot(n,A,g,f),Z=n.vertices,K=s;for(let V=0,W=0;V<n.count*7;V+=7,W+=3){let rt=m*Z[V]+p*Z[V+1];K[W]=(1+G+z*(p*Z[V]-m*Z[V+1]))*.5*A,K[W+1]=(1-O-P*(d*rt+E*Z[V+2]))*.5*g,K[W+2]=E*rt-d*Z[V+2]}for(let V=0,W=3;V<K.length;V+=9,W+=21){let rt=K[V],ft=K[V+1],Mt=K[V+2],kt=K[V+3]-rt,Dt=K[V+4]-ft,Tt=K[V+5]-Mt,q=K[V+6]-rt,at=K[V+7]-ft,pt=K[V+8]-Mt,yt=kt*at-Dt*q;if(Math.abs(yt)<.01)continue;let St=Math.max(0,Math.floor(Math.min(rt,K[V+3],K[V+6]))),vt=Math.min(A-1,Math.ceil(Math.max(rt,K[V+3],K[V+6]))),zt=Math.max(0,Math.floor(Math.min(ft,K[V+4],K[V+7]))),_t=Math.min(g-1,Math.ceil(Math.max(ft,K[V+4],K[V+7]))),Ut=(Tt*at-Dt*pt)/yt*z*A/2,xe=(kt*pt-Tt*q)/yt*P*g/2,eo=255*(.66+.48*Math.max(0,(.59*Ut+.61*xe+.53)/Math.sqrt(Ut*Ut+xe*xe+1))),ln=Z[W]*eo,je=Z[W+1]*eo,qe=Z[W+2]*eo;for(let Re=zt;Re<=_t;Re++)for(let Be=St;Be<=vt;Be++){let mi=Be+.5-rt,vi=Re+.5-ft,fn=(mi*at-vi*q)/yt;if(fn<0||fn>1)continue;let Zn=(kt*vi-Dt*mi)/yt;if(Zn<0||Zn+fn>1)continue;let oo=A*Re+Be,bi=Mt+Tt*fn+pt*Zn;j[oo]<=bi||(j[oo]=bi,F.data[4*oo]=ln,F.data[4*oo+1]=je,F.data[4*oo+2]=qe,F.data[4*oo+3]=255)}}e.putImageData(F,0,0)}}}var he=class{surface=o("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=o("viewer");spin=o("spin");preview=b("still");chooser=o("viewer-choice");constructor(){r("closer").onclick=()=>this.scale(1.17),r("farther").onclick=()=>this.scale(1/1.17),r("initial").onclick=()=>this.reset(),r("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},r("district").onclick=()=>this.show(!0),r("places").onclick=()=>this.show(!0),o("place-note").textContent=u.places.caption,r("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(o("model-area")),this.bind()}bind(){let t=this.surface;t.onpointerdown=e=>{e.button===0&&(t.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}))},t.onpointermove=e=>{let n=this.pointers.get(e.pointerId);if(!n)return;let s={x:e.clientX,y:e.clientY};if(this.pointers.size===1)this.view.yaw+=(s.x-n.x)*.011,this.view.pitch=x(this.view.pitch+(s.y-n.y)*.009,-.18,1.53),this.requestDraw();else{let f=[...this.pointers.values()].find(m=>m!==n);f&&this.scale(Math.hypot(s.x-f.x,s.y-f.y)/Math.max(1,Math.hypot(n.x-f.x,n.y-f.y)))}this.pointers.set(e.pointerId,s)},t.onpointercancel=t.onpointerup=t.onlostpointercapture=e=>{this.pointers.delete(e.pointerId)},t.onwheel=e=>{e.preventDefault(),this.scale(Math.exp(-x(e.deltaY,-150,150)*.002))},t.onkeydown=e=>{if(e.key==="ArrowLeft")this.view.yaw-=.22;else if(e.key==="ArrowRight")this.view.yaw+=.22;else if(e.key==="ArrowDown")this.view.pitch=x(this.view.pitch+.14,-.18,1.53);else if(e.key==="ArrowUp")this.view.pitch=x(this.view.pitch-.14,-.18,1.53);else if(e.key==="+"||e.key==="=")this.scale(1.17);else if(e.key==="-")this.scale(1/1.17);else if(e.key==="Home")this.reset();else return;e.preventDefault(),this.requestDraw()},t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let t=this.surface.cloneNode(!1);this.surface.replaceWith(t),this.surface=t,this.bind(),this.engine=Zt(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let t=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(t)try{this.engine=jt(this.surface,t)}catch{this.fallback()}else this.engine=Zt(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(t){this.view.zoom=x(this.view.zoom*t,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let t=this.surface,e=this.engine.kind==="webgl2"?28e5:134e4,n=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(e/(t.clientWidth*t.clientHeight))),s=Math.round(t.clientWidth*n),f=Math.round(t.clientHeight*n);t.width!==s&&(t.width=s),t.height!==f&&(t.height=f),this.engine.render(this.view),t.dataset.angle=this.view.yaw.toFixed(5),t.dataset.zoom=this.view.zoom.toFixed(3)}))}show(t){this.contextView=t;let e=t||!this.mesh;this.surface.hidden=e,o("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",e),this.preview.hidden=!e;let n=t&&u.places.entries.includes(this.key);this.container.classList.toggle("places",n),o("place-note").hidden=!n,n?(this.preview.src=_("landmarks.webp"),this.preview.alt=u.places.alt,this.spin.textContent=""):t?(this.preview.src=_(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(u.districts[this.key])} год`):(e&&(this.preview.alt="Модель на нейтральном фоне",u.models[this.key]?this.preview.src=X(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),c(r("district"),t&&!n),c(r("places"),n),c(r("rotate"),!t)}failed=!1;async set(t,e,n){this.study=e,this.row=n;let s=++this.revision;this.key=t,this.mesh=void 0;let f=Object.hasOwn(u.districts,t),m=u.places.entries.includes(t);this.failed=!1,r("district").hidden=!f,r("places").hidden=!m,this.chooser.hidden=!f&&!m,this.preview.onerror=()=>{s===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(f&&this.contextView&&!this.container.classList.contains("places"));try{let p=e?e(t,n):await Lt(t);if(this.revision!==s)return;this.init().upload(p),this.mesh=p,this.surface.dataset.key=t,this.reset(),this.show(this.contextView)}catch{this.revision===s&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(t){this.container.classList.toggle("wide",t);for(let e of k("story").querySelectorAll(".top, .story-track, .locator, #story-text"))e.inert=t;w(r("screen"),t?"Свернуть модель":"Развернуть модель"),r("screen").replaceChildren(C(t?"close":"expand")),t&&r("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},de=0,ue=-1,ye=0,Uo=0,Ye="",Ke=new he,Qt=k("story"),Ce=v("history"),co=0;function vs(t){let e=M.findIndex(s=>s>=t[1]&&s<t[2]),n=e;if(e>=0)for(;n<T&&M[n+1]<t[2];)n++;return[e,n]}function Sn(t,e){let[n,s]=vs(t);return n<0?e:x(e,n,s)}function zn(){let t=ks();if(Ye)t.set("object",Ye);else if(de){let e=ot(de)[0];t.set("object",u.sites[e]?e:String(de)),t.set("year",String(M[ue]))}return t}function bs(t){let e=o("related"),n=o("related-links");e.hidden=t.length===0,n.replaceChildren();for(let s of t){let f=R("button",u.models[s].name);f.dataset.target=s,f.append(C("right")),f.onclick=()=>{gs(s)},n.append(f)}}function gs(t,e=gt[wt]){return Object.hasOwn(u.essays,t)?xs(t):lo(u.sites[t].row,e,!0)}function ys(){k("directory").open&&k("directory").close(),o("share-state").replaceChildren(),r("share").hidden=u.offline,w(r("share"),"Скопировать ссылку"),Ze("story"),o("notes").scrollTop=0,o("story-body").scrollTop=0}async function xs(t){let e=u.essays[t],n=fo();a?.stop();try{if(await st(),Le!==n)return;++ye,clearTimeout(co),de=0,Uo=0,ue=-1,Ye=t,Qt.classList.add("essay"),o("order-action").hidden=!0,r("city-focus").hidden=!0,o("story-type").textContent=e.category,o("story-title").textContent=u.models[t].name,o("duration").textContent="Иллюстрация вне карты",o("fact").textContent=e.lead,o("dimensions").textContent="",o("approximation").textContent=e.note,o("phases").hidden=!0,o("phases").replaceChildren();let s=o("essay-text");s.replaceChildren(),s.hidden=!1;for(let[f,m]of e.sections)s.append(R("h3",f),R("p",m));bs(e.related),o("accuracy").open=!0,U(o("references"),[...e.sections.flatMap(([,,f])=>f),...u.places.entries.includes(t)?u.places.references:[]]),ys(),Oe(zn()),Ke.set(t)}catch{if(Le!==n)return;k("directory").open?o("count").textContent=Je:Ms(Je)}}function jo(t,e){if(M[e]>=2020&&t===Ae&&ot(t)[0]===Rn)return Oo;if(M[e]>=2020&&t===_e&&ot(t)[0]===Tn)return En;if(M[e]<2026&&Ie.has(ot(t)[0]))return Ci}function ws(t,e){Ye="",r("city-focus").hidden=!u.city,Qt.classList.remove("essay"),o("essay-text").hidden=!0,o("essay-text").replaceChildren();let n=ot(t),s=n[0],f=u.models[s],[m,p,d]=dr(n),E=jo(t,e),A=E===En,g=u.sites[s]?"Архитектура и памятники":n[6]==="survey"?"По контуру карты":u.landscape[n[6]]?.[2]??Pn[n[6]][0];o("story-type").textContent=`${g} · № ${t}`,o("story-title").textContent=A?as:E===Oo?fs:uo(n),bs(u.related[s]??[]),o("fact").textContent=m,o("approximation").textContent=p,o("duration").textContent=`В модели ${Rs(n)}`,o("dimensions").textContent=f?`Габариты модели ${f.size.map(h).join(" × ")} м.`:"";let F=o("references");if(U(F,d),n[8]){let K={n:"node",r:"relation",w:"way"}[n[8][0]];K&&L(F,`Место на OpenStreetMap · ${n[8]}`,`https://www.openstreetmap.org/${K}/${n[8].slice(1)}`)}A&&(o("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",o("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.",L(F,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),L(F,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/")),E===Oo&&(o("fact").textContent="Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.",o("approximation").textContent="Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.",o("duration").textContent="Современный облик в атласе с 2020 года.",L(F,"Архитектурное бюро ДК · фотографии и план","https://www.dainov-dk.ru/ru/projects/39"));let j=o("phases");j.replaceChildren();let z=ct(t);if(j.hidden=z.length<2,!j.hidden)for(let K of z){let V=ot(K),W=R("button",String(V[1]));w(W,`${uo(V)} · ${V[1]}`),c(W,t===K),W.onclick=()=>{lo(K,I(V[1]),!0)},j.append(W)}let P=r("first"),G=r("last"),[O,Z]=vs(n);P.hidden=O<0,G.hidden=Z<0||Z===O,P.hidden||(P.textContent=`Первый · ${M[O]}`),G.hidden||(G.textContent=`Последний · ${M[Z]}`),P.onclick=()=>{De(O)},G.onclick=()=>{De(Z)},Uo=t,Ke.set(s,jo(t,e),t)}function _n(t){S(Ce,t),r("prior").disabled=t<=0,r("following").disabled=t>=T}async function De(t,e=de){if(!e||!Qt.open)return;clearTimeout(co);let n=++ye,s=x(t,0,T),f=M[s];_n(s),o("order-action").hidden=!0;let m=dt(e,s),p=m??e;r("city-focus").disabled=!0,o("visibility").textContent=`Карта ${f} года…`;try{let d=await a.inspect(p,s);if(n!==ye||!Qt.open)return;if(!d)throw new Error("Cannot display this date");r("city-focus").disabled=!1;let E=Sn(ot(p),s);if(o("city-focus-label").textContent=E===s?"Показать на 3D-карте":`Показать на 3D-карте · ${M[E]} год`,(Uo!==p||Ke.study!==jo(p,s))&&ws(p,s),o("order-action").hidden=!m||!Di(u,Y,p),de=p,ue=s,w(r("share"),"Скопировать ссылку"),o("share-state").textContent="",Oe(zn()),m)o("visibility").textContent=`${f} год · объект на 3D-карте`;else{let A=ct(p),g=f<ot(A[0])[1],F=f>=ot(A[A.length-1])[2];o("visibility").textContent=g?`В ${f} году объекта ещё нет.`:F?`В ${f} году этого объекта уже нет.`:`В ${f} году на этом месте перерыв между постройками.`}}catch{if(n!==ye)return;o("visibility").textContent=Je,ue>=0&&_n(ue),r("city-focus").disabled=ue<0}}async function lo(t,e,n=!1){let s=fo();a?.stop();try{if(await st(),Le!==s)return;t=Y.redirects[t]??t;let f=ot(t),m=e;if(m<0&&(m=gt[wt]),n&&(m=Sn(f,m)),Le!==s)return;(!Qt.open||Ye)&&(de=t,ue=m,ws(t,m)),ys(),await De(m,t)}catch{if(Le!==s)return;k("directory").open?o("count").textContent=Je:Ms(Je)}}function ar(t){r("city-focus").onclick=()=>{if(!de||ue<0)return;let e=de,n=Sn(ot(e),ue);Qt.addEventListener("close",()=>t(e,n),{once:!0}),Qt.close()},Qt.addEventListener("cancel",e=>{Ke.expanded()&&(e.preventDefault(),Ke.expand(!1))}),Qt.addEventListener("close",()=>{Qt.open||(a?.stop(),ye++,fo(),clearTimeout(co),Ke.close(),Ye="",Qt.classList.remove("essay"),de=0,Uo=0,ue=-1,Oe())}),Ce.oninput=()=>{let e=Ce.valueAsNumber;ye++,a?.stop(),r("city-focus").disabled=!0,_n(e),o("visibility").textContent=`Год ${M[e]}`,clearTimeout(co),co=window.setTimeout(()=>{De(e)},90)},Ce.onchange=()=>{De(Ce.valueAsNumber)},r("prior").onclick=()=>{De(Ce.valueAsNumber-1)},r("following").onclick=()=>{De(Ce.valueAsNumber+1)},r("share").onclick=async()=>{let e=ye,n=zn(),s=location.origin+location.pathname+"#"+n.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(s),e!==ye)return;o("share-state").textContent="Ссылка на этот объект скопирована.",w(r("share"),"Ссылка скопирована")}catch{if(e!==ye)return;let f=o("share-state"),m=R("input");m.value=s,m.readOnly=!0,m.setAttribute("aria-label","Ссылка на объект"),f.replaceChildren(m),m.focus(),m.select()}}}var gt={a:0,b:T},wt="b",Le=0;function fo(){return++Le}function ho(t,e,n){M.includes(t)&&M.includes(e)&&(gt.a=I(t),gt.b=I(e)),wt=n}var Je="Не удалось загрузить данные. Попробуйте ещё раз.";function Ze(t){a?.stop(),Le++;let e=k(t);e.open||e.showModal()}function Ms(t){Yt(t)}function ks(){let t=M[gt.a],e=M[gt.b],n=new URLSearchParams;return n.set("compare",`${t},${e}`),wt==="a"&&n.set("active","a"),a?.save(n),n}function Oe(t=ks()){let e=`#${t.toString().replaceAll("%2C",",")}`;!u.offline&&location.hash!==e&&history.replaceState(null,"",e)}function As(t){let e=u.timeline[0];for(let n of u.timeline){if(n[0]>t)break;e=n}return e}function Es(t){return a.choose(x(t,0,T))}function Ts(){o("dates-side").textContent=`3D-карта · ${M[gt[wt]]}`;let t=v("jump");t.value=String(M[gt[wt]]),o("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let e=o("event-list");e.replaceChildren();let n;for(let[s,f]of u.timeline){let m=R("button");m.append(R("b",String(s)),R("span",f)),m.onclick=()=>{k("events").close(),Es(I(s))},s<=M[gt[wt]]&&(n=m),e.append(m)}n?.setAttribute("aria-current","true"),Ze("events"),o("events").querySelector(".dialog-body")?.scrollTo(0,0)}function cr(){v("jump").oninput=()=>{let t=v("jump").valueAsNumber;o("nearest").textContent=Number.isFinite(t)&&t>=1010&&t<=2026?`Откроется карта ${M[I(t)]} года.`:"Выберите год с 1010 по 2026."},o("go").onsubmit=t=>{t.preventDefault();let e=I(v("jump").valueAsNumber);k("events").close(),Es(e)}}var Pn={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},uo=t=>Y.houses[t[0]]?.[0]??(t[6]==="lyceum"?"Демидовский лицей":u.models[t[0]]?.name??"Объект"),Rs=t=>t[2]>2026?`с ${t[1]} года`:`${t[1]}–${t[2]-1}`,Cn=t=>t.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),lr=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),Fs={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},fr={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function hr(){let t=new Map;return Y.objects.forEach((e,n)=>{!e||!Object.hasOwn(u.landscape,e[6])||(t.has(e[6])||t.set(e[6],[]),t.get(e[6]).push(n))}),t}function dr(t){let e=t[0],n=Y.houses[e],s=u.landscape[t[6]];if(s)return[s[2],s[3],s[4]];if(u.stories[e])return u.stories[e];if(n){let[,d,E,A,g,F,j,z,P]=n,G={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(g?z==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+E+(j?" по данным карты":" по оценке")+". Высота стен "+h(d)+" м"+(F?" по данным карты":" по расчёту")+". Крыша "+(G[A]??A)+(P?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",z]]}let[,f,m]=Pn[t[6]],p=t[6]==="tree"||t[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[f,p,m]}var qo="sites",Bo=36,Dn=0,Is=new Map;function ur(t,e){let n=Is.get(t);if(n)return n;let s=Cn([uo(e),e[0],e[8],Pn[e[6]]?.[0],u.landscape[e[6]]?.[2],Fs[e[0]],fr[e[7]]].join(" "));return Is.set(t,s),s}function Ss(t,e,n,s){let f=R("button",void 0,"item");if(u.models[t]){let p=R("img");p.alt="",p.width=132,p.height=88,p.loading="lazy",p.src=X(t),f.append(p)}else f.append(R("span",`№ ${s}`,"overline"));let m=R("span",e,"name");return m.append(R("small",n)),f.append(m,C("right")),f}function pr(t,e){if(typeof t=="string"){let p=Ss(t,u.models[t].name,u.essays[t].category);return p.dataset.essay=t,p.onclick=()=>{gs(t)},p}let n=ot(t),s=jo(t,e),f=s===En?as:s===Oo?fs:uo(n),m=Ss(n[0],f,`${Rs(n)} · № ${t}`,t);return m.dataset.row=String(t),m.onclick=()=>{lo(t,e,!0)},m}async function $o(t=!0){let e=++Dn,n=gt[wt],s=qo,f=o("rows"),m=o("count");r("more").hidden=!0,t&&(Bo=36,o("matches").scrollTop=0,f.replaceChildren());for(let p of document.querySelectorAll("[data-filter]"))c(p,p.dataset.filter===qo);m.textContent="Открываем каталог…";try{await st();let p=Y;if(e!==Dn||!k("directory").open)return;let d=Cn(v("search").value),E=d&&/^\d+$/.test(d)?Number(d):0,A=d.split(" ").filter(Boolean).map(W=>lr.get(W)??W),g=W=>A.every(rt=>W.includes(rt)),F=[],j=M[n]<2020?null:Yi(d)&&p.objects[_e]?.[0]===Tn?_e:Ji(d)&&p.objects[Ae]?.[0]===Rn?Ae:null,z=W=>{if(p.redirects[W]){if(!E)return;W=p.redirects[W]}let rt=p.objects[W];if(rt&&!(s==="frame"&&!bt(W,M[n]))&&!(E&&W!==(p.redirects[E]??E))){if(!E&&A.length){let ft=ur(W,rt);if(!g(ft)&&W!==j)return}F.push(W)}},P=A.length>0&&!E,G=(W,rt)=>ot(W)[1]-ot(rt)[1];if(s==="sites"&&!E){for(let{row:W}of Object.values(u.sites))z(W);if(j&&z(j),A.length){let W=new Set;for(let[rt,ft]of hr())for(let Mt of ft){let kt=rt+"/"+ot(Mt)[0];W.has(kt)||(W.add(kt),z(Mt))}}P&&F.sort(G)}else if(E)z(E);else{for(let rt=1;rt<p.objects.length;rt++)z(rt);let W=rt=>{let ft=ot(rt);return u.sites[ft[0]]?0:ft[6]==="survey"?1:ft[6]==="grove"?3:2};F.sort((rt,ft)=>{let Mt=W(rt);return Mt-W(ft)||(P&&Mt===0?G(rt,ft):0)})}let O=s==="frame"||E?[]:Object.keys(u.essays).filter(W=>g(Cn([u.models[W].name,u.essays[W].category,Fs[W]].join(" ")))),Z=P&&s==="sites"?[...F,...O]:[...O,...F],K=Z.length;m.textContent=K?`Найдено ${h(K)}${s==="frame"&&n>=0?` · ${M[n]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let V=document.createDocumentFragment();for(let W of Z.slice(0,Bo))V.append(pr(W,n));f.replaceChildren(V),r("more").hidden=K<=Bo}catch{e===Dn&&(m.textContent=Je)}}function zs(t=""){qo="sites";let e=v("search");e.value=t,Ze("directory"),$o()}function mr(){r("locate").onclick=()=>zs(),v("search").oninput=()=>{$o()},r("more").onclick=()=>{Bo+=36,$o(!1)};for(let t of document.querySelectorAll("[data-filter]"))t.onclick=()=>{qo=t.dataset.filter??"sites",$o()}}var Ln=["map","walk","run","fly"],_s=Ln.slice(1),Ps=6,Cs=1500;function $t(t){return t.mode==="walk"||t.mode==="run"}function Ds(t,e=!1){return t.mode==="run"||e?5:2.9}var po={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function On(t,e){return{...po,tilt:t<e*.8?47:po.tilt}}var mo=Math.PI/180,Xo=t=>Math.sin(mo*t),Ho=t=>Math.cos(mo*t);function vo(t,e){let[n,s]=e.origin,[f,m]=e.grid;return t.x=x(t.x,n+6,n+(f-1)*e.cell-6),t.y=x(t.y,s+6,s+(m-1)*e.cell-6),t.heading=(t.heading%360+540)%360-180,t.tilt=x(t.tilt,t.mode==="map"?12:-77,$t(t)?74:90),t.distance=t.mode==="fly"?x(t.distance,Ps,Cs):x(t.distance,18,7200),t}function Nn(t,e,n=po){let s=t?.split(",");if(!s||s.length!==6||!s.every(F=>/^-?\d{1,5}(\.\d{1,4})?$/.test(F)))return{...n};let[f,m,p,d,E,A]=s.map(Number),g=Ln[A];return g?vo({x:f,y:m,distance:p,heading:d,tilt:E,mode:g},e):{...n}}function Go(t){return[t.x,t.y,t.distance,t.heading,t.tilt,Ln.indexOf(t.mode)].map(e=>Math.round(e*100)/100).join(",")}function Vo(t,e,n){let s=Xo(t.heading),f=Ho(t.heading),m=Xo(t.tilt),p=Ho(t.tilt),d=[s*p,f*p,-m],E=[f,-s,0],A=[s*m,f*m,p],g=t.mode==="map",F=g?t.distance:0,j=t.x-F*d[0],z=t.y-F*d[1],P=Math.max(0,e.level(t.x,t.y)),G=g?Math.max(P+Math.min(11,F*.09)+F*m,e.level(j,z)+2):P+($t(t)?1.72:t.distance),O=(g?.41:.57)*Math.max(1,Math.min(1.7,.87/n));return{eye:[j,z,G],right:E,up:A,forward:d,horizontal:O*n,vertical:O,near:g?Math.max(.35,F*.005):.14,far:15e3}}function vr(t,e,n,s){let f=e-t.eye[0],m=n-t.eye[1],p=s-t.eye[2],d=A=>A[0]*f+A[1]*m+A[2]*p,E=d(t.forward);return{x:.5+d(t.right)/(2*E*t.horizontal),y:.5-d(t.up)/(2*E*t.vertical),depth:E}}function Un(t,e,n,s){let f=(n*2-1)*t.horizontal,m=(1-s*2)*t.vertical,p=t.forward.map((F,j)=>F+f*t.right[j]+m*t.up[j]);if(p[2]>-.1)return;let[d,E,A]=t.eye,g=-A/p[2];for(let F=0;F<4;F++)g=(Math.max(0,e.level(d+g*p[0],E+g*p[1]))-A)/p[2];if(!(g<=0||g>t.far))return{x:d+g*p[0],y:E+g*p[1]}}function Ne(t,e,n){let s=Xo(t.heading),f=Ho(t.heading);t.x+=e*f+n*s,t.y+=n*f-e*s}function br(t,e,n,s,f=.5,m=.5){let p=Un(Vo(t,e,n),e,f,m);t.distance=x(t.distance*s,18,7200);let d=Un(Vo(t,e,n),e,f,m);p&&d&&(t.x+=p.x-d.x,t.y+=p.y-d.y)}var jn=new TextDecoder("utf-8",{fatal:!0});function mt(t){if(!t)throw new Error("Повреждены данные 3D-карты")}function gr(t,e){let n=new DataView(e).getUint32(0,!0);mt(n%4===0&&n+4+4*t.count*(13+t.eras.length)===e.byteLength);let s=JSON.parse(jn.decode(new Uint8Array(e,4,n))),f=new Float32Array(e,4+n);mt(s.format===t.format&&f.every(Number.isFinite)&&s.binding.length===3&&s.binding[0]===u.world&&s.binding[1]===u.catalogue&&s.binding[2]===u.assets["profiles.bin"]&&s.dates.length===M.length&&s.extra.length+u.count===t.count&&Object.keys(s.houses).length+u.blocks===t.blocks);for(let[p,d,E,A,g]of s.dates){mt(t.eras.includes(p)&&t.seasons.includes(d)&&t.seasons.includes(E)&&Number.isFinite(A)&&A>=0&&A<=1&&g.length<100);for(let[F,j,z]of g)mt(Number.isInteger(F)&&F>0&&F<=u.count&&ot(F)[6]==="navigation"&&Number.isFinite(j)&&Number.isFinite(z))}for(let p of s.extra){let[d,E,A]=p;mt(p.length===11&&Number.isInteger(E)&&Number.isInteger(A)&&E>=1010&&E<A&&A<=2027&&(p[6]==="tree"&&d==="tilia"||p[6]==="survey"&&Object.hasOwn(s.houses,d)))}let m=new Set;for(let p of t.quarters){let d=s.quarters[p];mt(d.length>0&&Object.hasOwn(u.assets,`city3d-tile-${p}.bin`));for(let E of d){mt(Number.isInteger(E)&&E>0&&E<=t.count&&!m.has(E));let A=E<=u.count?ot(E)[0]:s.extra[E-u.count-1][0];mt(Object.hasOwn(Y.houses,A)||Object.hasOwn(s.houses,A)&&s.houses[A][9]===`city3d-tile-${p}.bin`),m.add(E)}}return mt(m.size===t.blocks),{plan:s,fields:f}}function Ls(t,e,n,s){let[f,m]=t.grid;mt(n.byteLength===f*m*2);let p=new Int16Array(n),d=new Float32Array(p.length),E=0;for(let g=0;g<d.length;g++){E=(g%f===0?0:E)+p[g];let F=E*.01+(s?.values[g]??0);mt(F>=-100&&F<=300),d[g]=F}return{era:e,values:d,level:(g,F)=>{let j=(g-t.origin[0])/t.cell,z=(F-t.origin[1])/t.cell;if(j<0||j>=f-1||z<0||z>=m-1)return-20;let P=Math.floor(j),G=Math.floor(z),O=G*f+P,Z=j-P,K=z-G;return(d[O]*(1-Z)+d[O+1]*Z)*(1-K)+(d[O+f]*(1-Z)+d[O+f+1]*Z)*K}}}var yr={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},xr=[0,1,3,3,2,0];function Wo(t,e,n=!1){let{count:s,origin:f,size:m,parts:p}=At(t),d=new Float32Array(s*4),E=new Uint32Array(d.buffer),A=0;for(let{points:F,rgbm:j}of p){let z=e.get(j);mt(z!==void 0);let P=n&&z===5;P&&mt(F.length%18===0);let G=j&16777215|(P?11:z)<<24;for(let O=0;O<F.length;O+=3)d[A++]=f[0]+m[0]*(F[O]/65535),d[A++]=f[1]+m[1]*(F[O+1]/65535),d[A++]=f[2]+m[2]*(F[O+2]/65535),E[A++]=P?G|xr[O/3%6]<<28:G}let g=Math.hypot(...f.map((F,j)=>Math.max(Math.abs(F),Math.abs(F+m[j]))));return mt(g>0&&g<2e3),{data:d,radius:g,top:f[2]+m[2],bottom:f[2]}}function Os(t,e){let n=e.reduce((m,p)=>m+(t.get(ot(p)[0])?.data.length??0)/4,0),s=new Float32Array(n*5),f=0;for(let m of e){let p=ot(m)[0],d=t.get(p);mt(d),(m===_e&&p===Tn||m===Ae&&p===Rn)&&(s.facades??=[]).push({id:m,start:f/5,end:f/5+d.data.length/4});for(let E=0;E<d.data.length;E+=4)s[f++]=d.data[E],s[f++]=d.data[E+1],s[f++]=d.data[E+2],s[f++]=d.data[E+3],s[f++]=m}return s}var wr=class rr{constructor(e,n,s,f,m){this.meta=e,this.plan=n,this.fields=s,this.base=f;for(let[A,g]of Object.entries(n.palette)){mt(/^[0-9a-f]{8}$/.test(A));let F=A.match(/../g)??[];this.palette.set(Number.parseInt(F.reverse().join(""),16),yr[g]??0)}let{base:p,overview:d}=JSON.parse(jn.decode(m)),E=new Map;for(let A=1;A<=e.count;A++){let g=A>u.count?n.extra[A-u.count-1][0]:ot(A)[0];if(this.forms.has(g)||(mt(Object.hasOwn(p,g)),this.forms.set(g,Wo(H(p[g]),this.palette))),Y.redirects[A]||Object.hasOwn(Y.houses,g)||Object.hasOwn(n.houses,g))continue;let F=E.get(g)??[];F.push(A),E.set(g,F)}for(let[A,g]of E){let F=this.forms.get(A);mt(F&&Object.hasOwn(u.assets,`mesh-${A}.bin`)),this.groups.push({key:A,rows:g,form:F,coarse:Object.hasOwn(d,A)?Wo(H(d[A]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(A)||["tree","garden","grove","avenue"].includes(ot(g[0])[6])})}this.tiles=new Map(e.quarters.map(A=>[A,n.quarters[A]])),mt(Object.keys(p).length===this.forms.size&&Object.keys(d).every(A=>E.has(A))),ut(n.extra,n.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(e,n){let s=u.city;mt(s?.format==="Y3D1"&&s.grid.every(g=>Number.isInteger(g)&&g>1&&g<=4096)&&s.count>=u.count&&s.count<=1e5&&s.cell>0&&s.cell<=20);let f=s.eras[s.eras.length-1],[m,p,d]=await Promise.all([tt("city3d-layout.bin",e,n),tt("city3d-forms.bin",e,n),tt(`city3d-land-${f}.bin`,e,n),st()]);e.throwIfAborted();let{plan:E,fields:A}=gr(s,m);return new rr(s,E,A,Ls(s,f,d),p)}async detail(e,n){let s=await tt(e,n);if(e.startsWith("mesh-"))return Wo(s,this.palette).data;let f=Number(e.slice(12,-4)),m=this.tiles.get(f),p=JSON.parse(jn.decode(s));mt(m&&Object.keys(p).length===m.length);let d=new Map;for(let E of m){let A=ot(E)[0];mt(Object.hasOwn(p,A)),d.set(A,Wo(H(p[A]),this.palette,!0))}return Os(d,m)}epoch(e,n,s){let[f,m,p,d,E]=this.plan.dates[e];mt(f===n.era);let A=this.meta.count,g=this.fields,F=this.meta.eras.indexOf(f)+13,j=js(M[e]),z=tr(M[e],j,this,ot),P=new Float32Array(Math.ceil(((z?.count??A)+1)/256)*4096);for(let O=0;O<A;O++){let Z=O+1,K=ot(Z),V=Z*16;P[V]=g[O],P[V+1]=g[A+O],P[V+2]=g[F*A+O],P[V+3]=g[2*A+O];for(let W=0;W<3;W++)P[V+4+W]=g[(3+W)*A+O],P[V+8+W]=g[(6+W)*A+O],P[V+12+W]=g[(9+W)*A+O];P[V+7]=g[12*A+O],P[V+11]=Y.redirects[Z]||!bt(Z,M[e])?K[2]:K[1],P[V+15]=K[2]}for(let[O,Z]of this.plan.growth){let K=Z[e];if(K)for(let V=4;V<=6;V++)P[O*16+V]*=K}for(let[O,Z,K]of E)P[O*16]=Z,P[O*16+1]=K;s&&Xi(P,ot,s.clearings),z?.apply(P,n);let G;if(M[e]<2026){let O=new ii(this,{index:e,positions:P,surface:n,park:z},void 0,!0),Z=z?K=>ot(z.publicId(K)):ot;G=Pi(z??this,M[e],j,P,n,Z,O)}return{forest:G,index:e,surface:n,covers:[m,p],blend:d,positions:P,gardens:j,park:z,gardenKey:j.join("/")+(z?"/vlas-modern":""),december:s}}async prepare(e,n,s){let f=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let d of n)f.set(d.surface.era,Promise.resolve(d.surface));let m=new Map;for(let d of new Set(e)){let E=n.find(j=>j.index===d);if(E){m.set(d,Promise.resolve(E));continue}let A=this.plan.dates[d][0],g=f.get(A)??tt(`city3d-land-${A}.bin`,s).then(j=>Ls(this.meta,A,j,this.base));f.set(A,g);let F=M[d]===2026?tt("city3d-december.bin",s).then(Hi):void 0;m.set(d,Promise.all([g,F]).then(([j,z])=>this.epoch(d,j,z)))}let p=new Map(await Promise.all(Array.from(m,async([d,E])=>[d,await E])));return e.map(d=>{let E=p.get(d);return mt(E),E})}};function Ns([t,e]){return{x:(t.x+e.x)/2,y:(t.y+e.y)/2,span:Math.max(3,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x)}}function bo(t){t.mode!=="map"&&(t.distance=t.mode==="fly"?Math.max(100,t.distance*1.6):Math.min(t.distance,260),t.mode="map",t.tilt=42)}function Mr(t,e){let n=new Set,s=new Map,f=o("city-stick"),m=o("city-pins"),p=f.querySelector("span"),d={x:0,y:0},E=0,A=0,g,F=!1,j=0;function z(q){let at=e.current();if(!at||!u.city)return;let pt=at.display.view,yt=pt.mode;q(pt),yt!=="map"&&pt.mode==="map"&&kt(),vo(pt,u.city),e.move()}function P(q,at){let pt=e.current();if(!pt)return;let{display:yt,renderer:St}=pt;z(vt=>{if(vt.mode==="fly"){vt.distance/=q;return}if($t(vt)){q>1?bo(vt):pt.streets?.move(vt,0,.45*Ds(vt));return}let zt=t.getBoundingClientRect(),_t=yt.layout==="side"?2:1,Ut=at?(at.x-zt.left)/zt.width*_t:.5,xe=at?(at.y-zt.top)/zt.height:.5;br(vt,St.surface(),zt.width/zt.height/_t,q,Ut-Math.floor(Ut),xe)})}function G(q,at){let pt=e.current();if(!pt)return;let{renderer:yt,display:St}=pt,vt=t.getBoundingClientRect(),zt=vt.width/(St.layout==="side"?2:1);z(_t=>{let Ut=at.x-q.x,xe=at.y-q.y;if(_t.mode!=="map"||F){_t.heading+=Ut*(_t.mode==="map"?.28:-.25),_t.tilt-=xe*.2;return}let Jn=yt.surface(),eo=Vo(_t,Jn,zt/vt.height),ln=Be=>Un(eo,Jn,(Be.x-vt.left)/zt-j,(Be.y-vt.top)/vt.height),je=ln(q),qe=ln(at),Re=2*eo.vertical*_t.distance/vt.height;je&&qe&&Math.hypot(je.x-qe.x,je.y-qe.y)<Math.max(12,Re*Math.hypot(Ut,xe)*9)?(_t.x+=je.x-qe.x,_t.y+=je.y-qe.y):Ne(_t,-Ut*Re,xe*Re/Math.max(.22,Math.sin(mo*_t.tilt)))})}t.oncontextmenu=m.oncontextmenu=q=>q.preventDefault(),t.onpointerdown=m.onpointerdown=q=>{if(!e.current()||q.button>2||s.size>=2)return;let at=q.target instanceof HTMLButtonElement?q.target:void 0;if(at&&q.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(q.pointerId),s.set(q.pointerId,{x:q.clientX,y:q.clientY}),s.size>1){g=void 0;return}F=q.button!==0||q.shiftKey,j=e.current()?.display.layout==="side"&&q.clientX-t.getBoundingClientRect().left>=t.clientWidth/2?1:0,g=F?void 0:{x:q.clientX,y:q.clientY,pin:at}},t.onpointermove=q=>{let at=s.get(q.pointerId);if(!at)return;let pt={x:q.clientX,y:q.clientY};if(g&&Math.hypot(g.x-pt.x,g.y-pt.y)<5)return;g=void 0;let yt=s.size===2?Ns([...s.values()]):void 0;if(s.set(q.pointerId,pt),!yt)return G(at,pt);let St=Ns([...s.values()]),vt=e.current();vt&&!$t(vt.display.view)&&P(yt.span/St.span,St),z(zt=>{zt.heading+=(yt.angle-St.angle)/mo,zt.tilt-=(St.y-yt.y)*.25})},t.onpointerup=q=>{let at=s.has(q.pointerId)&&s.size===1?g:void 0;if(s.delete(q.pointerId),g=void 0,at){if(at.pin)return at.pin.click();let pt=t.getBoundingClientRect();e.pick((q.clientX-pt.left)/pt.width,(q.clientY-pt.top)/pt.height)}},t.onpointercancel=t.onlostpointercapture=q=>{s.delete(q.pointerId),g=void 0},t.onwheel=m.onwheel=q=>{if(!e.current()||q.ctrlKey&&q.deltaMode!==0)return;q.preventDefault();let at=q.deltaMode===0?1:q.deltaMode===1?17:240;P(Math.exp(x(q.deltaY*at*.0017,-.54,.54)),{x:q.clientX,y:q.clientY})};let O=()=>z(q=>{bo(q),q.tilt=q.tilt>=89.99?On(t.clientWidth,t.clientHeight).tilt:90}),Z=()=>z(q=>{q.heading=0}),K=()=>z(q=>Object.assign(q,On(t.clientWidth,t.clientHeight)));r("city-in").onclick=()=>P(.7),r("city-out").onclick=()=>P(1/.7),r("city-plan").onclick=O,r("city-north").onclick=Z,r("city-reset").onclick=K,r("city-left").onclick=()=>z(q=>{q.heading-=22.5}),r("city-right").onclick=()=>z(q=>{q.heading+=22.5}),r("city-up").onclick=()=>z(q=>{q.tilt-=12}),r("city-down").onclick=()=>z(q=>{q.tilt+=12});for(let q of _s)r(`city-${q}`).onclick=()=>e.travel(q);let V=(...q)=>Number(q.some(at=>n.has(at)));function W(q){let at=e.current();if(!at)return;let pt=d.x+V("KeyD","ArrowRight")-V("KeyA","ArrowLeft"),yt=d.y+V("KeyW","ArrowUp")-V("KeyS","ArrowDown"),St=q/Math.max(1,Math.hypot(pt,yt));z(vt=>{if(vt.heading+=(V("KeyE")-V("KeyQ"))*68*q,vt.tilt+=(V("KeyF")-V("KeyR"))*46*q,$t(vt)){let zt=Ds(vt,V("ShiftLeft","ShiftRight"));at.streets?.move(vt,pt*St*zt,yt*St*zt)}else if(vt.mode==="fly"){let zt=V("PageUp")-V("PageDown");vt.distance*=Math.exp(zt*q);let _t=x(vt.distance*.55,12,240);Ne(vt,pt*St*_t,yt*St*_t)}else Ne(vt,pt*vt.distance*.46*St,yt*vt.distance*.46*St)})}function rt(q){if(E=0,!e.current()||document.querySelector("dialog[open]"))return kt();!d.x&&!d.y&&!Tt.some(at=>n.has(at))||(W(x((q-A)/1e3,0,.12)),A=q,E=requestAnimationFrame(rt))}function ft(){E||(A=performance.now(),W(.04),E=requestAnimationFrame(rt))}function Mt(){d={x:0,y:0},p&&(p.style.transform="")}function kt(){n.clear(),s.clear(),g=void 0,Mt(),cancelAnimationFrame(E),E=0}function Dt(q){if(!f.hasPointerCapture(q.pointerId))return;let at=f.getBoundingClientRect(),pt=q.clientX-at.x-at.width*.5,yt=q.clientY-at.y-at.height*.5,St=Math.max(26,Math.hypot(pt,yt));d={x:pt/St,y:-yt/St},p&&(p.style.transform=`translate(${d.x*26}px,${-d.y*26}px)`),ft()}f.onpointerdown=q=>{f.setPointerCapture(q.pointerId),Dt(q)},f.onpointermove=Dt,f.onpointerup=f.onpointercancel=f.onlostpointercapture=Mt;let Tt=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",q=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&o("atlas-sections").matches(":popover-open")||q.defaultPrevented||q.metaKey||q.ctrlKey||q.altKey||o("city").hidden)return;let at=e.current()?.display.view;if(q.key==="Escape")at&&at.mode!=="map"?e.travel("map"):e.exit();else{if(!at||q.target instanceof HTMLInputElement)return;if(Tt.includes(q.code)){if((q.code==="PageUp"||q.code==="PageDown")&&at.mode!=="fly")return;if(n.has(q.code))return q.preventDefault();n.add(q.code),ft()}else if(q.code==="ShiftLeft"||q.code==="ShiftRight"){$t(at)&&n.add(q.code);return}else if(q.code==="KeyN")Z();else if(q.code==="KeyT")O();else if(q.code==="Digit0")K();else if(q.key==="+"||q.key==="="||q.code==="NumpadAdd")P(.8);else if(q.key==="-"||q.code==="NumpadSubtract")P(1.25);else if(q.key==="Enter"&&q.target===t)e.pick(.5,.5);else return}q.preventDefault()}),window.addEventListener("keyup",q=>n.delete(q.code)),window.addEventListener("blur",kt),kt}var Us=["a","b"],kr=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function js(t){return Object.keys(u.landscape).filter(e=>{let[n,s]=u.landscape[e];return n<=t&&t<s})}let qs=Object.entries(u.december).filter(([,t])=>t.model),Bs=qs.map(([,t])=>t.model),Ar=new Map(Object.entries(u.december).map(([t,e])=>[e.camera.join(","),t]));function qn(t,e){let n=Nn(u.december[t].camera.join(","),u.city),s=It.clientWidth/Math.max(1,It.clientHeight)/(e==="side"?2:1);if(t==="square"&&s<1.39){let f=.41*s*x(.87/s,1,1.7);n.distance=Math.max(n.distance,76/f),n.x+=6,n.y-=8}else if(t==="firebird"&&s<.47){let f=x(5.55/(.9689999999999999*s)-13,0,17);n.x-=f*Xo(n.heading),n.y-=f*Ho(n.heading),n.tilt=-Math.atan(1.55/(13+f))/mo}return vo(n,u.city)}function $s(t,e){let n=Go(t);return Ar.get(n)??["square","firebird"].find(s=>Go(qn(s,e))===n)}function Bn(t){let e=o("winter-selection"),n=u.december[t];if(e.hidden=!n?.model,e.replaceChildren(),e.hidden)return;let s=R("button",n.title);w(s,"Подойти ближе · "+n.title),s.append(C("right")),s.onclick=()=>o("winter-stops").querySelector('[data-winter-look="'+t+'"]').click(),e.append(s,R("p",n.note))}function Er(t,e){let n=o("winter-tours"),s={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},f=g=>()=>{M[gt[wt]]===2026&&(oe(),k("city-spots").close(),t(qn(g,lt.layout)),It.focus({preventScroll:!0}))};for(let[g,F]of Object.entries(u.december)){if(F.parent)continue;let j=R("button",s[g]);j.dataset.winter=g,w(j,s[g]+" · "+F.title+" · декабрь 2026 года"),j.onclick=f(g),n.append(j);let z=R("button",F.title);z.append(C("right")),z.onclick=f(g);let P=R("section");P.append(z,R("p",F.note));let G=R("div");G.className="winter-looks";for(let[O,Z]of Object.entries(u.december)){if(Z.parent!==g)continue;let K=R("button",Z.title);K.prepend(C("place")),K.dataset.winterLook=O,K.title=Z.note,w(K,Z.title+" · "+Z.note),K.onclick=f(O),G.append(K)}G.childElementCount&&P.append(G),o("winter-stops").append(P)}U(o("winter-sources"),As(2026)[3]);for(let[g,F,j,z,P,G]of kr){let O=R("button",g);O.prepend(C("place")),O.append(C("right")),O.onclick=()=>{k("city-spots").close(),t({...po,x:F,y:j,distance:z,heading:P,tilt:G})},o("city-stops").append(O)}r("city-places").onclick=()=>{let g=M[gt[wt]];o("winter-places").hidden=g!==2026,o("winter-notes").open=!1,Bn(g===2026?$s(lt.view,lt.layout):void 0);let F=o("street-places"),j=Ft?.epochs.find(O=>M[O.index]===g),z=Ft?.layers.get(j)?.street?.visits??[];F.hidden=!z.length,F.querySelector("details").open=!1,o("street-heading").textContent="Улицы на уровне глаз · "+g;let P=o("street-stops");P.replaceChildren();for(let[O,Z,K,V,W,rt]of z){let ft=R("button",Z);ft.dataset.street=O,ft.prepend(C("walk")),ft.append(C("right")),ft.onclick=()=>{oe(),k("city-spots").close(),t({x:K,y:V,distance:60,heading:W,tilt:rt,mode:"walk"},!0),It.focus({preventScroll:!0})},P.append(ft)}o("garden-heading").textContent="Сады и улицы · "+g;let G=o("garden-stops");G.replaceChildren();for(let O of js(g)){let[,,Z,K]=u.landscape[O],V=R("button",Z);V.title=K,V.dataset.garden=O,V.append(C("right")),V.onclick=()=>{k("city-spots").close(),t(Nn(u.gardenFocus[O].camera.join(","),u.city))};let W=R("section");W.dataset.area=O;let rt=R("details");rt.append(R("summary","История и источники"),R("p",K));let ft=R("div",void 0,"links");if(U(ft,u.landscape[O][4]),rt.append(ft),u.gardenFocus[O].walk){let Mt=R("a","Прогулка по Стрелке · "+g);Mt.href="/yaroslavl-walk#garden="+O+"&year="+g,rt.append(Mt)}W.append(V,rt),G.append(W)}Ze("city-spots"),o("city-options").scrollTop=0};for(let g of[1010,1250,1500,1700,1800,1900,2026]){let F=R("span",String(g));F.style.left=`${100*I(g)/T}%`,o("city-ticks").append(F)}let m=o("city-seam"),p=g=>{let F=x(g,0,100);m.setAttribute("aria-valuenow",String(Math.round(F))),m.style.setProperty("--divide",`${F}%`),e(F)},d=()=>Number(m.getAttribute("aria-valuenow")),E=0,A=0;m.onpointerdown=g=>{m.setPointerCapture(g.pointerId),E=g.clientX,A=d()},m.onpointermove=g=>{m.hasPointerCapture(g.pointerId)&&p(A+100*(g.clientX-E)/o("city-map").clientWidth)},m.onkeydown=g=>{if(g.key==="ArrowLeft")p(d()-3);else if(g.key==="ArrowRight")p(d()+3);else if(g.key==="Home")p(0);else if(g.key==="End")p(100);else return;g.preventDefault(),g.stopPropagation()}}function Yo(t,e){let{layout:n,active:s}=t;o("city").dataset.layout=n;let f=r("city-night");f.hidden=n==="one"?M[gt[s]]===2026:Us.every(d=>M[gt[d]]===2026),c(f,!!t.night);for(let d of["one","side","curtain"])c(r(`city-${d}`),n===d);for(let d of Us){let E=r(`city-${d}`);E.hidden=n==="one"&&d!==s,c(E,d===s);let A=E.querySelector("span"),g=E.querySelector("strong");A&&(A.textContent=n==="one"?"Год":d==="a"?"Слева":"Справа");let F=d===s?e:gt[d];g&&(g.textContent=String(M[F])),w(E,(n==="one"?"Выбрать дату":d==="a"?"Год слева":"Год справа")+" · "+M[F])}S(v("city-year"),e),r("city-prev").disabled=e<=0,r("city-next").disabled=e>=T;let[,m,p]=As(M[e]);o("winter-tours").hidden=M[e]!==2026||M[gt[s]]!==2026,o("city-era").textContent=m,w(r("city-dates"),`Ключевые даты · ${m}. ${p}`)}function Tr(t,e){let{view:n,layout:s,split:f}=t;if(!o("winter-tours").hidden){let z=$s(n,s),P=u.december[z]?.parent??z;for(let G of o("winter-tours").querySelectorAll("button"))G.dataset.winter===P?G.setAttribute("aria-current","location"):G.removeAttribute("aria-current")}let m=r("city-north").querySelector("svg");m&&(m.style.transform=`rotate(${-n.heading}deg)`);let p=n.mode==="map",d=n.mode==="fly";c(r("city-plan"),p&&n.tilt===90);for(let z of _s)c(r(`city-${z}`),n.mode===z);o("city-stick").hidden=p;let E=r("city-in"),A=r("city-out"),g=o("city-altitude");if(g.hidden===d&&(g.hidden=!d,E.replaceChildren(C(d?"altitude":"add")),A.replaceChildren(C(d?"altitude":"less")),w(E,d?"Подняться (+ или Page Up)":"Приблизить карту"),w(A,d?"Снизиться (− или Page Down)":"Отдалить карту")),d){let z=`${Math.round(n.distance)} м`;g.textContent!==z&&(g.textContent=z)}E.disabled=d?n.distance>=Cs:!p||n.distance<=18,A.disabled=d?n.distance<=Ps:p&&n.distance>=7200;let F=o("city-metre");if(F.hidden=!p,p){let z=e.frame(t).vertical*2*n.distance/Math.max(1,e.canvas.clientHeight),P=10**Math.floor(Math.log10(z*90)),G=P*([5,2,1].find(O=>O*P<=90*z)??1);F.style.width=`${G/z}px`,F.textContent=G>=1e3?`${h(G/1e3)} км`:`${h(G)} м`}let j=o("city-seam");j.hidden=s==="one",j.tabIndex=s==="curtain"?0:-1,j.setAttribute("aria-hidden",String(s!=="curtain")),j.setAttribute("aria-valuenow",String(Math.round(f))),j.setAttribute("aria-valuetext",`${Math.round(f)}% слева`),j.style.setProperty("--divide",`${s==="side"?50:f}%`)}var Rr=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function Fr(t,e,n,s){let f=o("city-pins"),{layout:m,view:p,active:d,split:E}=t;if(f.hidden||p.mode!=="map"||p.tilt<24||p.distance<225){f.replaceChildren();return}let A=n.frame(t),g=n.canvas.clientWidth,F=n.canvas.clientHeight,j=r("city-names").getBoundingClientRect().right,z=g<600?3:6,P=[];for(let[O,Z]of n.epochs.entries()){let K=M[Z.index],V=Z.positions,W=m==="one"?d:O===0?"a":"b",rt=m==="side"?g/2:g*E/100,ft=O===1?rt:0,Mt=O===0&&m!=="one"?rt:g,kt=dt(t.selected,Z.index),Dt=Rr.map(([Tt,q])=>[u.sites[Tt]?.row,q]);if(kt){let Tt=Dt.find(([q])=>q===kt)?.[1]??uo(ot(kt));Dt.unshift([kt,Tt.length>27?`${Tt.slice(0,26)}…`:Tt])}for(let[Tt,q]of Dt){if(!Tt)continue;let at=ot(Tt);if(K<at[1]||K>=at[2])continue;let pt=Tt*16,yt=(e.forms.get(at[0])?.top??0)*V[pt+6],St=vr(A,V[pt],V[pt+1],V[pt+2]+yt);if(St.depth<60)continue;let vt=St.x*(m==="side"?g*.5:g)+(m==="side"?ft:0),zt=St.y*F,_t=q.length*3.9+15;if(!(vt-_t<ft+10||vt+_t>Math.min(g-76,Mt-10)||zt<(vt-_t<j+10?128:68)||zt>F-(g<616?157:115))&&!P.some(Ut=>Math.abs(Ut.x-vt)<_t+Ut.half+15&&Math.abs(Ut.y-zt)<69)&&(P.push({id:Tt,selected:Tt===kt,index:Z.index,side:W,title:q,x:vt,y:zt,half:_t}),P.filter(Ut=>Ut.side===W).length>=z/(m==="one"?1:2)))break}}let G=new Map(Array.from(f.querySelectorAll("button"),O=>[O.dataset.pin,O]));for(let{id:O,selected:Z,index:K,side:V,title:W,x:rt,y:ft}of P){let Mt=`${V}-${O}`,kt=G.get(Mt)??R("button",W);kt.dataset.pin=Mt,kt.dataset.row=String(O),kt.style.left=`${Math.round(rt)}px`,kt.style.top=`${Math.round(ft)}px`,kt.setAttribute("aria-current",String(Z)),w(kt,`${W} · ${M[K]}`),kt.onclick=()=>s(O,K,V),kt.isConnected||f.append(kt),G.delete(Mt)}for(let O of G.values())O.remove()}var Ue=class{constructor(t,e,n){this.gl=t;let s=t.createProgram();mt(s),this.program=s;for(let[f,m]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,n]]){let p=t.createShader(f);if(mt(p),t.shaderSource(p,m),t.compileShader(p),!t.getShaderParameter(p,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(p)??"Shader");t.attachShader(s,p),t.deleteShader(p)}if(t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(s)??"Pipeline")}gl;locations=new Map;program;at(t){return this.locations.has(t)||this.locations.set(t,this.gl.getUniformLocation(this.program,t)),this.locations.get(t)??null}use(t,e,n){let s=this.gl;s.useProgram(this.program),s.uniform3fv(this.at("eye"),t.eye),s.uniform3fv(this.at("rightAxis"),t.right),s.uniform3fv(this.at("upAxis"),t.up),s.uniform3fv(this.at("forwardAxis"),t.forward),s.uniform3fv(this.at("pivot"),e),s.uniform1f(this.at("span"),n);let{horizontal:f,vertical:m,near:p,far:d}=t;s.uniform4f(this.at("lens"),f,m,(d+p)/(d-p),-2*d*p/(d-p))}sampler(t,e,n){let s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,n),s.uniform1i(this.at(t),e)}};function go(t,e=!1){let n=t.createTexture();mt(n),t.bindTexture(t.TEXTURE_2D,n);for(let s of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,s,t.CLAMP_TO_EDGE);for(let s of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,s,e?t.LINEAR:t.NEAREST);return n}function Ir(t,e,n){let s=go(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.R16F,e.grid[0],e.grid[1],0,t.RED,t.FLOAT,n.values),s}function Sr(t,e,n){let s=go(t),f=e.slice(),m=M[n];for(let p=0;p<e.length;p+=16){let d=e[p+11]<=m&&m<e[p+15];if(f[p+3]=0,d&&m===2026&&p/16<=u.city.count){let E=ot(p/16);f[p+3]=+(E[6]==="site")}f[p+11]=d?Math.cos(e[p+3]):2,f[p+15]=Math.sin(e[p+3]);for(let E=0;E<3;E++)f[p+8+E]=Math.sqrt(e[p+8+E]),f[p+12+E]=Math.sqrt(e[p+12+E])}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,1024,e.length/4096,0,t.RGBA,t.FLOAT,f),s}function Ko(t,e){let n=go(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),n}var Xs=class{constructor(t,e,n){this.gl=t,this.size=e;let s=t.createFramebuffer();mt(s),this.buffer=s,t.bindFramebuffer(t.FRAMEBUFFER,s),this.depth=go(t,n),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,e,e,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.depth,0),n?(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)):(this.color=go(t),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e,e,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.color,0)),mt(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function Hs(t,e){let n=e?4:5,s=new Uint32Array(t.buffer,t.byteOffset,t.length),f=s.length/n;mt(f>0&&Number.isInteger(f)&&f%3===0);let m=2**Math.ceil(Math.log2(2*f)),p=new Uint32Array(m),d=new Uint32Array(s.length),E=f<65535?new Uint16Array(f):new Uint32Array(f),A=0;for(let F=0;F<f;F++){let j=F*n,z=0;for(let G=0;G<n;G++)z=Math.imul(z^s[j+G],2654435761);let P=(z^z>>>16)&m-1;for(;p[P];){let G=(p[P]-1)*n,O=0;for(;O<n&&d[G+O]===s[j+O];)O++;if(O===n)break;P=P+1&m-1}if(!p[P]){for(let G=0;G<n;G++)d[A*n+G]=s[j+G];p[P]=++A}E[F]=p[P]-1}let g=d.subarray(0,A*n);return{packed:g,indices:E,bytes:g.byteLength+E.byteLength,facades:t.facades}}var Qe=class{constructor(t,e,n){this.gl=t;let s=n?16:20,{packed:f,indices:m,bytes:p}=e instanceof Float32Array?Hs(e,!!n):e;this.count=m.length,this.facades=e.facades;let d=t.createVertexArray(),E=t.createBuffer();mt(d&&E),this.vao=d,this.buffer=E,this.elements=t.createBuffer(),this.bytes=p,this.indexType=m.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,t.bindVertexArray(d),t.bindBuffer(t.ARRAY_BUFFER,E),t.bufferData(t.ARRAY_BUFFER,f,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.elements),t.bufferData(t.ELEMENT_ARRAY_BUFFER,m,t.STATIC_DRAW);for(let A=0;A<3;A++)t.enableVertexAttribArray(A);t.vertexAttribPointer(0,3,t.FLOAT,!1,s,0),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!1,s,12),n?(t.bindBuffer(t.ARRAY_BUFFER,n),t.vertexAttribPointer(2,1,t.FLOAT,!1,4,0),t.vertexAttribDivisor(2,1)):t.vertexAttribPointer(2,1,t.FLOAT,!1,s,16),t.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function Gs(t,e,n,s){let f=[],m=Math.min(t-1,Math.max(0,Math.round(e))),p=d=>Math.max(1,Math.floor(Math.max(n*.43,Math.abs(d-m))/s));for(let d=m;d>0;d-=p(d))f.push(d);f.push(0),f.reverse();for(let d=m+p(m);d<t-1;d+=p(d))f.push(d);return m!==t-1&&f.push(t-1),f}function zr(t,e){let{forward:n,right:s,up:f,vertical:m,horizontal:p,eye:d}=t,A=[n,...[1,-1].flatMap(g=>[n.map((F,j)=>F*p+g*s[j]),n.map((F,j)=>F*m+g*f[j])])].map(([g,F,j])=>({nx:g,ny:F,bias:(g*(e.origin[0]-d[0])+F*(e.origin[1]-d[1])+j*((j>0?300:0)-d[2]))/e.cell}));return(g,F)=>{let j=0,z=e.grid[0]-1;for(let{nx:P,ny:G,bias:O}of A){let Z=-(O+G*(G>0?F:g));if(P>0)j=Math.max(j,Z/P);else if(P<0)z=Math.min(z,Z/P);else if(Z>0)return}if(j<=z)return[j,z]}}var _r=class{constructor(t){this.gl=t,this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.UNSIGNED_SHORT,!1,4,0),t.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(t,e,n,s,f,m){let p=this.gl,d=m?15:36,E=Gs(t.grid[0],(n-t.origin[0])/t.cell,f/t.cell,d),A=Gs(t.grid[1],(s-t.origin[1])/t.cell,f/t.cell,d);this.count=(A.length-1)*(E.length*2+2);let g=new Uint16Array(this.count*2),F=0,j=zr(e,t);for(let z=1;z<A.length;z++){let P=j(A[z-1],A[z]);if(!P)continue;let G=0,O=E.length-1;for(;G+1<O&&E[G+1]<P[0];)G++;for(;O>G+1&&E[O-1]>P[1];)O--;g[F++]=E[G],g[F++]=A[z];for(let Z=G;Z<=O;Z++){let K=E[Z];g[F++]=K,g[F++]=A[z],g[F++]=K,g[F++]=A[z-1]}g[F++]=E[O],g[F++]=A[z-1]}p.bindBuffer(p.ARRAY_BUFFER,this.buffer),this.count=F/2,p.bufferData(p.ARRAY_BUFFER,g.subarray(0,F),p.DYNAMIC_DRAW)}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Jo(t,e,n,s,f){let m=e-t.eye[0],p=n-t.eye[1],d=s-t.eye[2],{right:E,up:A,forward:g,horizontal:F,vertical:j}=t,z=m*g[0]+p*g[1]+d*g[2];return z+f<t.near||Math.abs(m*E[0]+p*E[1])>z*F+f*(1+F)||Math.abs(m*A[0]+p*A[1]+d*A[2])>z*j+f*(1+j)?1/0:Math.max(z,.1)}var Pr=1024*1024,yo=56*Pr,Cr=3,Dr=18,Lr=class{constructor(t,e,n,s){this.world=e,this.redraw=n,this.notice=s,this.gl=t,this.instances=t.createBuffer();for(let{key:f,form:m,coarse:p}of e.groups)this.base.set(f,new Qe(t,m.data,this.instances)),p&&this.overview.set(f,new Qe(t,p.data,this.instances));for(let[f,m]of e.tiles){let p=`city3d-tile-${f}.bin`;this.streets.push({rows:m,batch:new Qe(t,Os(e.forms,m)),name:p})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];facades=new Map;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(t,e){this.wanted.set(t,Math.max(e,this.wanted.get(t)??0));let n=this.detailed.get(t);return n&&(this.detailed.delete(t),this.detailed.set(t,n)),n}beginFrame(){if(this.staged.size){let t=new Set(this.ranked());for(let[e,n]of this.staged){if(!t.has(e))continue;for(let[f,m]of this.detailed){if(this.used+n.bytes<=yo)break;t.has(f)||(this.used-=m.bytes,m.dispose(),this.detailed.delete(f))}mt(this.used+n.bytes<=yo);let s=new Qe(this.gl,n,e.startsWith("mesh-")?this.instances:void 0);this.detailed.set(e,s),this.used+=s.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let t=yo,e=[];for(let[n]of Array.from(this.wanted).sort((s,f)=>f[1]-s[1])){let s=this.costs.get(n)??0;if(!(s>t)&&(t-=s,e.push(n),e.length===Dr))break}return e}schedule(t){let e=this.ranked();this.priorities=new Set(e);for(let[s,f]of this.running)this.priorities.has(s)||f.abort();let n=e.some(s=>this.blocked.has(s));this.failed!==n&&(this.failed=n,this.notice(n)),this.queue=e.filter(s=>!this.detailed.has(s)&&!this.blocked.has(s)&&!this.running.has(s)),t?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<Cr&&this.queue.length;){let t=this.queue.shift();if(!t)break;let e=new AbortController;this.running.set(t,e);let n=e.signal;this.world.detail(t,n).then(s=>{if(n.aborted||!this.priorities.has(t))return;mt(s.byteLength<=yo);let f=Hs(s,t.startsWith("mesh-"));mt(f.bytes<=yo),this.costs.set(t,f.bytes),this.staged.set(t,f)}).catch(()=>{n.aborted||this.blocked.add(t)}).finally(()=>{this.running.delete(t),(!n.aborted||this.priorities.has(t))&&this.redraw(),this.drain()})}}list(t,e,n,s,f=!1){let{positions:m}=t,p=M[t.index],d=new Float32Array(t.park?.count??this.world.meta.count),E=0,A=[],g=n/(e.vertical*2),F=f&&e.eye[2]<110,j=(z,P)=>{let G=z*16;if(p<m[G+11]||p>=m[G+15])return 1/0;let O=m[G],Z=m[G+1],K=m[G+2];if(s){let V=1.42*s.span+P+90;return Math.abs(O-s.pivot[0])<V&&Math.abs(Z-s.pivot[1])<V?s.span:1/0}return Jo(e,O,Z,K,P)};for(let z of this.streets){let P=1/0;for(let K of z.rows){let V=this.world.forms.get(ot(K)[0]);P=Math.min(P,j(K,V?.radius??100))}if(!Number.isFinite(P)||F&&P>1400)continue;let O=(!s&&P<g*(f?.36:1.1)?this.ask(z.name,g*15/P):void 0)||z.batch,Z=0;if(p>=2020&&O.facades)for(let{id:K,start:V,end:W}of O.facades){if(!Number.isFinite(j(K,K===Ae?42:17)))continue;V>Z&&A.push({batch:O,start:Z,length:V-Z});let rt=K===_e&&!!t.december,ft=rt?"sobinova-winter":K;if(!this.facades.has(ft)){let Mt=K===Ae?hs(K):ls(K,rt);this.facades.set(ft,new Qe(this.gl,Mt))}A.push({batch:this.facades.get(ft)}),Z=W}Z<O.count&&A.push({batch:O,start:Z,length:O.count-Z})}for(let z of t.park?.groups??this.world.groups){let{key:P,form:G,plant:O}=z;if(t.forest&&Ie.has(P))continue;let Z=t.december&&$i(P);Z&&!this.bare.has(P)&&this.bare.set(P,[!1,!0].map(Tt=>new Qe(this.gl,Gi(t.december,G.top,Tt),this.instances)));let K=Z?this.bare.get(P)[0]:this.base.get(P),V=Z?this.bare.get(P)[1]:this.overview.get(P);if(!K)continue;let W=[],rt=[],ft,Mt=E,kt=`mesh-${P}.bin`,Dt=Object.hasOwn(u.sites,P);for(let Tt of z.rows){let q=Tt*16,at=G.radius*Math.max(m[q+4],m[q+5],m[q+6]),pt=j(Tt,at);if(!Number.isFinite(pt)||F&&!Dt&&pt>(O?780:1150))continue;let yt=g*at/pt;if(!(yt<(f?O?2.4:1.7:.7))){if(!s&&!Z&&(Dt?yt>45:O?pt<29&&W.length<4:yt>90&&pt<105)&&(ft=this.ask(kt,Dt?yt*3:O?30/pt:yt*.14),ft&&!f)){W.push(Tt);continue}V&&yt>(Z?52:O?18:Dt?12:9)*(f?2:1)?rt.push(Tt):d[E++]=Tt}}E>Mt&&A.push({batch:V??K,first:Mt,count:E-Mt}),rt.length&&(A.push({batch:K,first:E,count:rt.length}),d.set(rt,E),E+=rt.length),W.length&&ft&&(A.push({batch:ft,first:E,count:W.length}),d.set(W,E),E+=W.length)}return{objects:A,ids:d.subarray(0,E)}}draw({objects:t,ids:e}){let n=this.gl;n.bindBuffer(n.ARRAY_BUFFER,this.instances),n.bufferData(n.ARRAY_BUFFER,e,n.STREAM_DRAW);for(let{batch:s,first:f,count:m,start:p=0,length:d=s.count}of t)if(n.bindVertexArray(s.vao),m)n.vertexAttribPointer(2,1,n.FLOAT,!1,4,f*4),n.drawElementsInstanced(n.TRIANGLES,s.count,s.indexType,0,m);else{let E=s.indexType===n.UNSIGNED_SHORT?2:4;n.drawElements(n.TRIANGLES,d,s.indexType,p*E)}n.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let t of this.running.values())t.abort();for(let t of this.streets)t.batch.dispose();for(let t of this.facades.values())t.dispose();for(let t of this.base.values())t.dispose();for(let t of this.overview.values())t.dispose();for(let t of this.bare.values())for(let e of t)e.dispose();for(let t of this.detailed.values())t.dispose();this.gl.deleteBuffer(this.instances)}},Vt=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,te=`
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
`;function Or(t){return t.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var xo=`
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
`,Zo=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,Vs=Zo+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,Ws=`${Vt+te}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,Nr=`${Vt+te+xo}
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
`,Ys=`${Vt+te}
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
`,Ks=`${Vt+te+xo+Vs+wn}
#ifdef HISTORICAL_FINISH
${Qn+so+ki}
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
`,Js=`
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
`,Ur=`${Vt+te+Js}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,Zs=`${Vt}void main(){}`,Qs=`${Vt+te+Js}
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
  if(int(row)==${Ae}&&(int(paint.w)&64)!=0) landmark=-1;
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
`,ti=`${Vt+te+xo+Vs+wn+Ki+Zi}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${Qn+so}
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
    if(number==${u.sites.nevsky.row}||number==${u.sites.sretenie.row})
      rgb=brickLighting(rgb,world,local,n,tint,kind,lit,number==${u.sites.nevsky.row});
    if(number==${_e})rgb=parishFinish(rgb,local,n,v,kind);
    if(number==${u.sites.elijah.row}){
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
}`;function $n(t,e,n,s){let f=e==="one"?t:Math.round(t*(e==="side"?.5:n/100)),m=s===0?0:f,p=s===0?f:t;return e==="side"?{left:m,width:p-m,start:m,end:p}:{left:0,width:t,start:m,end:p}}function ei(t,e){let n=(s,f)=>new Ue(t,s,e?Or(f):f);return{sky:n(Ws,Nr),objects:n(Qs,ti),land:n(Ys,Ks)}}let oi=[-512,-768,1408,1536];function jr(t,e,n){let[s,f,m,p]=oi,d=R("canvas"),E=1.25;d.width=m*E,d.height=p*E;let A=d.getContext("2d");mt(A),A.setTransform(E,0,0,E,-s*E,-f*E),A.lineJoin=A.lineCap="round";function g(z){A.beginPath();for(let[P,G]of z)A.lineTo(P,G)}let F=z=>"rgb("+e.surfaces[z].join(",")+")";for(let z of n)for(let[P,G]of e.gardens[z].plots)g(G),A.fillStyle=F(P),A.fill();for(let z of n)for(let[P,G,O]of e.gardens[z].ways)g(O),A.lineWidth=G,A.strokeStyle=F(P),A.stroke();let j=Ko(t,d);return d.width=d.height=1,j}var qr=class{constructor(t,e,n,s){this.canvas=t,this.world=e;let f=t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!f||f.getParameter(f.MAX_TEXTURE_SIZE)<Math.max(...e.meta.paint))throw new Error("WebGL 2");this.gl=f,this.still=ei(f,!1),this.movement=ei(f,!0),this.depths=new Ue(f,Ur,Zs),this.sample=new Xs(f,1,!1),this.terrain=new _r(f),this.houses=new Lr(f,e,n,s),f.disable(f.DITHER),f.enable(f.DEPTH_TEST),f.depthFunc(f.LEQUAL),this.check()}canvas;world;still;movement;finishes;streetPrograms;trees;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(t,e){let n=!this.finishes&&t.some(g=>M[g]<2026),s=n&&matchMedia("(pointer: coarse)").matches,f=this.world.prepare(t,this.epochs,e),[m,p]=n?await Promise.all([f,gi(s?128:256,e)]):[await f,void 0],d=new Set(m.flatMap(g=>g.covers)),E=Array.from(d).filter(g=>!this.covers.has(g)||!this.crops.has(g)&&m.some(F=>M[F.index]<2026&&F.covers.includes(g))),A=new Map;try{let g=await Promise.all(E.map(F=>B(`city3d-cover-${F}.webp`,e)));for(let[F,j]of E.entries()){e.throwIfAborted();let z=await createImageBitmap(new Blob([g[F]],{type:"image/webp"})).catch(()=>{let P=`city3d-cover-${j}.webp`;throw new Ct("WEBP_DECODE","image",{asset:P,expectedVersion:u.assets[P].slice(0,16),bytes:g[F].byteLength})});A.set(j,z),mt(z.width===this.world.meta.paint[0]&&z.height===this.world.meta.paint[1])}return e.throwIfAborted(),this.stage(m,A,p,s),m}finally{for(let g of A.values())g.close()}}stage(t,e,n,s){let f=this.gl;try{n&&!this.finishes&&(this.finishes=yi(f,Ue,{objectVertex:Qs,objectFragment:ti,landVertex:Ys,landFragment:Ks},this.world.plan.palette,s,n)),this.finishes&&!this.streetPrograms&&(this.streetPrograms=Ri(f,Ue,s,{header:Vt,lens:te,skyVertex:Ws,shadowLight:Zo,depthFragment:Zs})),this.finishes&&!this.trees&&(this.trees=new gn(f,Ue,s,{header:Vt,lens:te,air:xo,shadowLight:Zo}));for(let[m,p]of e)this.covers.has(m)||this.covers.set(m,Ko(f,p)),t.some(d=>M[d.index]<2026&&d.covers.includes(m))&&this.crops.set(m,or(p,this.world.meta,In));for(let m of t)this.lands.has(m.surface.era)||this.lands.set(m.surface.era,Ir(f,this.world.meta,m.surface)),this.gardens.has(m.gardenKey)||this.gardens.set(m.gardenKey,jr(f,m.park?.plan??this.world.plan,m.gardens)),this.layers.has(m)||this.layers.set(m,{december:m.december?new xn(f,m.december,{Pipeline:Ue,header:Vt,lens:te,air:xo,paint:Ko,winterModels:Bs}):void 0,street:M[m.index]<2026?new un(f,this.streetPrograms,this.world,m,M[m.index],ot):void 0,poses:Sr(f,m.positions,m.index),shadows:new Xs(f,1536,!0),centre:[0,0,0],span:0});this.check()}catch(m){throw this.release(this.epochs),m}this.epochs=t,this.lastFrame=void 0,this.lists.clear(),this.release(t)}release(t){t.some(e=>M[e.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[e,n]of this.layers)t.includes(e)||(n.december?.dispose(),this.gl.deleteTexture(n.poses),n.grass?.dispose(),n.street?.dispose(),n.shadows.dispose(),this.layers.delete(e));for(let[e,n]of this.lands)t.some(s=>s.surface.era===e)||(this.gl.deleteTexture(n),this.lands.delete(e));for(let[e,n]of this.gardens)t.some(s=>s.gardenKey===e)||(this.gl.deleteTexture(n),this.gardens.delete(e));for(let e of this.crops.keys())t.some(n=>M[n.index]<2026&&n.covers.includes(e))||this.crops.delete(e);for(let[e,n]of this.covers)t.some(s=>s.covers.includes(e))||(this.gl.deleteTexture(n),this.covers.delete(e))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let t=this.gl,e=performance.now()-this.submitted;return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?(e>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&e<33&&++this.fastFrames>=16&&(this.slow=!1),t.deleteSync(this.fence),this.fence=null,!1)}shadow(t,e,n,s,f){let m=this.gl,p=$t(s)?142:s.mode==="fly"?x(s.distance*3,142,3200):x(s.distance*.78,72,3200),d=$t(s)?52:s.mode==="fly"?p/3:0,E=n.forward[0]*d,A=n.forward[1]*d,g=[s.x+E,s.y+A,17];e.span>0&&(Math.abs(p-e.span)<p*.16&&Math.hypot(e.centre[0]-g[0],e.centre[1]-g[1])<p*.15||f)||(e.centre=g,e.span=p,m.bindFramebuffer(m.FRAMEBUFFER,e.shadows.buffer),m.disable(m.SCISSOR_TEST),m.viewport(0,0,e.shadows.size,e.shadows.size),m.clear(m.DEPTH_BUFFER_BIT),this.depths.use(n,g,p),this.depths.sampler("poses",0,e.poses),this.houses.draw(this.houses.list(t,n,e.shadows.size,{span:p,pivot:g})),t.forest&&this.trees.draw(t.forest,n,e,Jo,{shadow:!0}),e.street?.draw(n,e,!0))}render(t,e,n,s,f=!1,m){let p=this.gl,d=this.layers.get(t),E=this.lands.get(t.surface.era),A=this.covers.get(t.covers[0]),g=this.covers.get(t.covers[1]);mt(d&&E&&A&&g);let{centre:F,span:j}=d,z=f?this.movement:this.still,{sky:P}=z,G=!s&&M[t.index]<2026,{land:O,objects:Z}=G?this.finishes:z,K=W=>{W.use(e,F,j),p.uniform1i(W.at("december"),+!!d.december),W.sampler("lamps",5,d.december?.map??A),W.sampler("streets",6,d.december?.roads??A),d.december&&W!==P&&(p.uniform4fv(W.at("cinemaAxis"),d.december.cinemaAxis),p.uniform4fv(W.at("merchantAxis"),d.december.merchantAxis),p.uniform4fv(W.at("walkExtents"),d.december.walkExtents),p.uniform4fv(W.at("musicAxis"),d.december.musicAxis),p.uniform4fv(W.at("laneAxis"),d.december.laneAxis),p.uniform2fv(W.at("laneExtent"),d.december.laneExtent),p.uniform2fv(W.at("globes[0]"),d.december.globes),p.uniform2fv(W.at("musicExtent"),d.december.musicExtent))};K(O),G&&(d.street.prepare(e,n.night),this.finishes.bind(O,f),d.street.bind(O,!0),p.uniform3fv(O.at("pavingRGB"),this.world.plan.surfaces.paving.map(W=>W/255))),O.sampler("elevation",0,E),O.sampler("firstCover",1,A),O.sampler("secondCover",2,g),O.sampler("shade",3,d.shadows.depth),O.sampler("gardenCover",4,this.gardens.get(t.gardenKey)),p.uniform4fv(O.at("gardenBounds"),oi),p.uniform1i(O.at("picking"),Number(s)),p.uniform3f(O.at("grid"),...this.world.meta.origin,this.world.meta.cell),p.uniform1f(O.at("blend"),t.blend),this.terrain.draw(),K(Z),G&&(this.finishes.bind(Z,f),d.street.bind(Z)),Z.sampler("poses",0,d.poses),Z.sampler("shade",3,d.shadows.depth),p.uniform1i(Z.at("picking"),Number(s)),p.uniform1i(Z.at("selected"),dt(n.selected,t.index)??0),!s&&!this.lists.has(t)&&this.lists.set(t,this.houses.list(t,e,this.canvas.height,void 0,f));let V=this.lists.get(t);if(mt(V),this.houses.draw(V),t.forest){let W=this.trees.draw(t.forest,e,d,Jo,{picking:s,pixel:m,moving:f,selected:dt(n.selected,t.index)??0});!s&&W&&!this.slow&&(this.windy=!0)}if(!s){let W=M[t.index];if(W<2026){d.street.draw(e,d);let[rt,ft,Mt]=e.eye,[kt,Dt,Tt,q]=In;rt>kt-42&&rt<kt+Tt+42&&ft>Dt-42&&ft<Dt+q+42&&Mt-t.surface.level(rt,ft)<52&&(d.grass??=new Fn(p,ir(Ue,p,Vt,te,Zo+so),Ko,nr(this.world,t,W,ot,this.crops,In,d.street.habitat),this.world.meta,t.surface),d.grass.draw(e,d)&&(this.windy=!0))}K(G&&n.night?this.streetPrograms.sky:P),p.bindVertexArray(null),p.drawArrays(p.TRIANGLES,0,3),d.street?.glow(e,d)}d.december?.draw(e,s,Jo,f)}surface(){let t=this.epochs[0].surface,e=this.epochs[1]?.surface;return e&&e!==t?{...t,level:(n,s)=>Math.max(t.level(n,s),e.level(n,s))}:t}frame(t){let e=this.canvas,n=e.clientWidth/Math.max(e.clientHeight,1)/(t.layout==="side"?2:1);return Vo(t.view,this.surface(),n)}draw(t,e=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:n,gl:s}=this,f=n.clientWidth,m=n.clientHeight;if(!f||!m||!this.epochs.length)return;let p=Math.min(window.devicePixelRatio,2,Math.sqrt((e?this.slow?154e3:295e3:235e4)/(f*m))),d=Math.max(2,Math.round(f*p)),E=Math.max(2,Math.round(m*p));(n.width!==d||n.height!==E)&&(n.width=d,n.height=E),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let A=this.frame(t),{view:g}=t;this.terrain.arrange(this.world.meta,A,g.x,g.y,$t(g)?0:g.distance,e);for(let[F,j]of this.epochs.entries()){let z=$n(d,t.layout,t.split,F);if(z.start===z.end)continue;let P=this.layers.get(j);mt(P),this.shadow(j,P,A,g,e),s.bindFramebuffer(s.FRAMEBUFFER,null),s.enable(s.SCISSOR_TEST),s.scissor(z.start,0,z.end-z.start,E),s.viewport(z.left,0,z.width,E),s.clear(s.DEPTH_BUFFER_BIT),this.render(j,A,t,!1,e)}s.disable(s.SCISSOR_TEST),e||this.check(),this.lastFrame={frame:A,display:{...t,view:{...t.view}}},this.houses.schedule(e),this.fence&&s.deleteSync(this.fence),this.submitted=performance.now(),this.fence=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0),s.flush(),this.windy&&!e&&this.epochs.every(F=>M[F.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(be,80))}pick(t,e){if(!this.lastFrame)return;let{display:n,frame:s}=this.lastFrame,{canvas:f,gl:m}=this,p=x(Math.floor(t*f.width),0,f.width-1),d=x(Math.floor((1-e)*f.height),0,f.height-1),E=p<$n(f.width,n.layout,n.split,0).end?0:1,A=$n(f.width,n.layout,n.split,E);m.bindFramebuffer(m.FRAMEBUFFER,this.sample.buffer),m.viewport(A.left-p,-d,A.width,f.height),m.clear(m.COLOR_BUFFER_BIT|m.DEPTH_BUFFER_BIT);let g=this.epochs[E];this.render(g,s,n,!0,!1,[p,d]);let F=new Uint8Array(4);m.readPixels(0,0,1,1,m.RGBA,m.UNSIGNED_BYTE,F),m.bindFramebuffer(m.FRAMEBUFFER,null),this.check();let j=F[0]+F[1]*256+F[2]*65536,z=n.layout==="one"?n.active:E===0?"a":"b";return{row:g.park?.publicId(j)??j,index:g.index,side:z}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let t of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(t.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},pe=24,ni=(t,e)=>Math.floor(t/pe)+1024*Math.floor(e/pe),me=.34,si=9;function Qo(t,e,n,s,f=me){let m=n-t,p=s-e,d=Math.min(1,Math.max(0,-(t*m+e*p)/Math.max(1e-6,m*m+p*p))),E=t+d*m,A=e+d*p;return E*E+A*A<f*f}function Br(t,e,n,s,f,m){let p=Math.cos(e[n+3]),d=Math.sin(e[n+3]),E=s*p+f*d,A=f*p-s*d,g=e[n+4],F=e[n+5],j=e[n+6],z=t.data;for(let P=0;P<z.length;P+=12){let G=z[P]*g-E,O=z[P+4]*g-E,Z=z[P+8]*g-E;if(Math.max(G,O,Z)<-me||Math.min(G,O,Z)>me)continue;let K=z[P+1]*F-A,V=z[P+5]*F-A,W=z[P+9]*F-A;if(Math.max(K,V,W)<-me||Math.min(K,V,W)>me||Math.max(z[P+2],z[P+6],z[P+10])*j+E*e[n+7]<m+.22)continue;let rt=G*V-O*K,ft=O*W-Z*V,Mt=Z*K-G*W;if(rt>0&&ft>0&&Mt>0||rt<0&&ft<0&&Mt<0||Qo(G,K,O,V)||Qo(O,V,Z,W)||Qo(Z,W,G,K))return!0}return!1}var ii=class{constructor(t,e,n,s=!1){this.world=t,this.epoch=e;for(let p of e.december?.barriers??n??[]){let[d,E,A,g,F]=p,j=me+F;for(let z=Math.floor((Math.min(E,g)-j)/pe);z<=Math.floor((Math.max(E,g)+j)/pe);z++)for(let P=Math.floor((Math.min(d,A)-j)/pe);P<=Math.floor((Math.max(d,A)+j)/pe);P++){let G=1024*z+P;this.fences.has(G)||this.fences.set(G,[]),this.fences.get(G).push(p)}}let f=e.positions,m=M[e.index];for(let p=1;p<=(e.park?.count??t.meta.count);p++){let d=p*16;if(m<f[d+11]||m>=f[d+15])continue;let E=ot(e.park?.publicId(p)??p);if(E[6]==="navigation"||E[0]==="reed"||(s?Ie.has(E[0]):e.forest?.omitted.has(p)))continue;let A=t.forms.get(E[0]);if(!A)continue;let g=this.tree(E)?Math.max(si,me+.23*f[d+4]):A.radius*Math.max(f[d+4],f[d+5])+me,F=f[d],j=f[d+1];for(let z=Math.floor((j-g)/pe);z<=Math.floor((j+g)/pe);z++)for(let P=Math.floor((F-g)/pe);P<=Math.floor((F+g)/pe);P++){let G=1024*z+P,O=this.occupants.get(G)??[];O.push(p),this.occupants.set(G,O)}}}world;epoch;occupants=new Map;fences=new Map;tree(t){if(["garden-lime","orchard-apple","garden-spruce"].includes(t[0]))return!0;let e=t[6];return e==="tree"||e==="garden"||e==="grove"||e==="avenue"}free(t,e,n){let f=this.epoch.surface.level(t,e);if(f<=.18)return!1;for(let[p,d,E,A,g]of this.fences.get(ni(t,e))??[])if(Qo(p-t,d-e,E-t,A-e,me+g))return!1;let m=this.epoch.positions;for(let p of this.occupants.get(ni(t,e))??[]){let d=p*16,E=ot(this.epoch.park?.publicId(p)??p),A=t-m[d],g=e-m[d+1];if(this.tree(E)){if(A*A+g*g<Math.max(n,me+.23*m[d+4])**2)return!1;continue}let F=this.world.forms.get(E[0]);if(F&&Br(F,m,d,A,g,f-m[d+2]))return!1}return!0}},$r=class{constructor(t,e,n){this.epochs=e,this.obstacles=Array.from(new Set(e),s=>new ii(t,s,n.get(s)?.street?.barriers))}epochs;obstacles;walkable(t,e,n=0){return this.obstacles.every(s=>s.free(t,e,n))}arrive(t){if(this.walkable(t.x,t.y))return t.tilt=-6,!0;let e=x(t.distance*.4,18,78);for(let n of[Math.min(si,e*.12),0])for(let s of[1,.68,1.35,.4]){let f=e*s;for(let m of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let p={...t,heading:t.heading+m};if(Ne(p,0,-f),!this.walkable(p.x,p.y,n))continue;let d={...p},E=0;for(;E<f*.54&&(Ne(d,0,1.5),!!this.walkable(d.x,d.y,n));)E+=1.5;if(!(E<f*.54))return Object.assign(t,p,{tilt:f>45?-15:-10}),!0}}return this.find(t)?(t.tilt=-4,!0):!1}find(t){if(this.walkable(t.x,t.y))return!0;for(let e=1;e<=180;e+=e<22?1:3){let n=Math.min(96,Math.ceil(e*5));for(let s=0;s<n;s++){let f={...t},m=s*Math.PI*2/n;if(Ne(f,e*Math.sin(m),-e*Math.cos(m)),this.walkable(f.x,f.y))return t.x=f.x,t.y=f.y,!0}}return!1}move(t,e,n){let s={...t};Ne(s,e,n);let f=Math.ceil(Math.hypot(e,n)/.22);if(!f)return;let m=(s.x-t.x)/f,p=(s.y-t.y)/f,d=(E,A)=>!this.walkable(E,A)||this.epochs.some(({surface:g})=>Math.abs(g.level(t.x,t.y)-g.level(E,A))>.25)?!1:(t.x=E,t.y=A,!0);for(let E=0;E<f&&!(!d(t.x+m,t.y+p)&&!(m&&d(t.x+m,t.y))&&(!p||!d(t.x,t.y+p)));E++);}},Xt=o("city"),It=o("city-map"),ri=["one","side","curtain"],Wt,Ft,ve,lt={view:{...po},layout:"one",split:50,selected:0,active:"b"},Xn,ee,Ee=0,tn=0,ai=0,wo=0,Hn=0,ci=0,en=!1,on=!1,nn=!1,Pt=!1,Mo,ko=0;function Yt(t="",e,n=!1,s=!1){clearTimeout(ci);let f=o("city-status");f.hidden=!t,f.toggleAttribute("data-blocking",n),o("city-message").textContent=t;let m=r("city-retry");o("city-check").hidden=!e,m.textContent=s?"Обновить страницу":"Повторить",m.hidden=!e,m.onclick=e??null}function Ao(){nn?Yt("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{nn=!1,Ft?.retry(),Yt()}):Yt()}function to(t){ee||!Pt||(Yt(t),ci=window.setTimeout(Ao,2900))}function Xr(t){nn=t,!ee&&Pt&&Ao()}function Eo(){en=!1,clearTimeout(ai);let t=r("city-play");t.replaceChildren(C("play")),w(t,"Запустить смену лет")}function sn(){Ee=gt[wt],Yo(lt,Ee),document.querySelector("dialog[open]")||Oe()}function li(t){t.set("mode","3d"),t.set("camera",Go(lt.view)),lt.selected&&t.set("selected",String(lt.selected)),lt.layout!=="one"?t.set("view",lt.layout):t.delete("view"),lt.layout==="curtain"&&t.set("split",String(Math.round(lt.split*10)/10)),o("city-pins").hidden&&t.set("labels","0"),lt.night&&!r("city-night").hidden&&t.set("night","1")}function rn(){clearTimeout(tn),tn=0,ee&&(ee.abort(),ee=void 0,Xt.setAttribute("aria-busy","false"),Ao())}function oe(){Eo(),Pt&&(rn(),Mo(),Yo(lt,gt[wt]),Ee=gt[wt])}function Gn(){Pt=!1,Xn?.abort(),Xn=void 0,rn(),Eo(),Mo(),cancelAnimationFrame(wo),wo=0,clearTimeout(Hn),on=!1,ve=void 0,Ft?.dispose(),Ft=void 0,It.width=It.height=1;for(let t of["dates","renderer","view","selected"])delete It.dataset[t];o("city-pins").replaceChildren(),nn=!1,Yt()}function Vn(t){for(let e of Xt.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))e.inert=!t}function To(t){let e=typeof t=="string"?new Ct("RENDER","gpu",{},t):t,n=e.code==="HTTP_410",s=new URLSearchParams;li(s),Gn(),Vn(!1),Xt.setAttribute("aria-busy","false"),Yt(i.fail(e),n?()=>location.reload():()=>{cn(s)},!0,n)}function Hr(){Xt.hidden||(ko++,Gn(),l(),Xt.hidden=!0,delete y.dataset.city)}function Gr(){oe()}function be(){!Pt||wo||document.hidden||(wo=requestAnimationFrame(()=>{if(wo=0,Ft?.busy())return be();fi()}))}function fi(){if(!(!Pt||!Ft||!Wt||document.hidden))try{Ft.draw(lt,on),Tr(lt,Ft),Fr(lt,Wt,Ft,di),It.dataset.renderer="WebGL2",It.dataset.dates||i.ready(M[gt[wt]]),It.dataset.gardens=Ft.epochs.map(t=>t.gardens.join(" ")).join(","),It.dataset.dates=Ft.epochs.map(t=>M[t.index]).join(","),It.dataset.view=Go(lt.view),It.dataset.selected=String(lt.selected)}catch{To("Браузер прервал отрисовку карты. Повторите попытку.")}}function an(){Pt&&($t(lt.view)||(ve=void 0),on=!0,be(),clearTimeout(Hn),Hn=window.setTimeout(()=>{on=!1,be(),document.querySelector("dialog[open]")||Oe()},145))}function Wn(t,e=!1){return!Wt||!Ft?!1:(ve=new $r(Wt,Ft.epochs,Ft.layers),(e?ve.arrive(lt.view):ve.find(lt.view))?(lt.view.mode=t,vo(lt.view,Wt.meta),!0):(ve=void 0,!1))}function Vr(t){if(!Pt)return;let e=lt.view;if(ee||Ao(),t==="map"||e.mode===t)Mo(),bo(e);else if(t==="fly")e.distance=$t(e)?60:x(e.distance*.18,60,300),e.tilt=x(e.tilt,24,55),e.mode=t,to("Меняйте высоту стрелками справа или клавишами + и −.");else if($t(e))e.mode=t;else if(Wn(t,!0))to("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{to("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}It.focus({preventScroll:!0}),an()}function Wr(t){if(!t||!Wt||!Ft)return;let e=Ft.epochs[lt.layout==="one"||wt==="a"?0:1];t=dt(t,e.index)??t;let n=t*16,f=(Wt.forms.get(ot(t)[0])?.radius??25)*Math.max(...e.positions.subarray(n+4,n+7)),m=It.clientWidth/Math.max(1,It.clientHeight)/(lt.layout==="side"?2:1);lt.view=vo({x:e.positions[n],y:e.positions[n+1],distance:x(f*3.25/Math.min(1,Math.max(.5,m)),55,1200),heading:-30,tilt:39,mode:"map"},Wt.meta),ve=void 0}function Yn(t={}){return{dates:{...gt},layout:lt.layout,active:wt,selected:lt.selected,...t}}function Ro(t){return Yn({dates:{...gt,[wt]:t}})}function Yr(){if(en){if(gt[wt]===T)return Eo();ai=window.setTimeout(()=>{Te(Ro(gt[wt]+1))},725)}}async function Te(t){let e=Ft;if(!e)return!1;rn();let n=new AbortController;ee=n;let{dates:s}=t,f=t.layout==="one"?[s[t.active]]:[s.a,s.b],m=e.epochs.length===f.length&&e.epochs.every((p,d)=>p.index===f[d]);Xt.setAttribute("aria-busy","true"),Pt&&!m&&Yt(`Загружаем ${f.map(p=>M[p]).join(" и ")}…`);try{m||await e.prepare(f,n.signal)}catch(p){if(ee!==n||Ft!==e)return!1;n.abort(),ee=void 0,Eo(),Xt.setAttribute("aria-busy","false");let d=_o(p,"DATA","fetch");if(!Pt)throw d;sn();let E=d.code==="HTTP_410";return Yt(i.fail(d,M[f[0]])+" Сохранён предыдущий вид.",E?()=>location.reload():()=>{Te(t)},!1,E),!1}if(ee!==n||Ft!==e)return!1;ee=void 0;try{let p=!Pt;ho(M[s.a],M[s.b],t.active),lt={...lt,active:t.active,layout:t.layout,selected:t.selected},t.focus?Wr(t.selected):m||(ve=void 0);let d=!1;return $t(lt.view)&&!ve&&!Wn(lt.view.mode)&&(Mo(),bo(lt.view),d=!0),Xt.setAttribute("aria-busy","false"),Pt=!0,p&&(Vn(!0),i.stage("firstFrame")),Ao(),sn(),fi(),Pt?(It.dataset.renderer&&i.ready(M[gt[wt]]),d&&to("Берег изменился. Камера поднялась над городом."),Yr(),!0):!1}catch{return To("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Fo(t,e=!1){if(!Pt)return;Eo(),rn(),fo(),Ee=x(t,0,T),Yo(lt,Ee);let n=()=>{Te(Ro(Ee))};e?tn=window.setTimeout(n,90):n()}function hi(t){oe(),ho(M[gt.a],M[gt.b],t),lt.active=t,sn()}function di(t,e,n){!Ft||!Pt||(hi(n),t>=ao&&t<=ao+Bs.length&&M[e]===2026?(r("city-places").click(),t===ao?(Bn(),o("winter-notes").open=!0,o("winter-notes").scrollIntoView({block:"start"})):(Bn(qs[t-ao-1][0]),o("winter-selection").querySelector("button").focus({preventScroll:!0}))):t>0&&Wt&&t<=Wt.meta.count?lo(t,e):(lt.selected=0,Oe(),be(),to("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function Kr(t,e){if(!(!Ft||!Pt))try{let n=Ft.pick(t,e);n&&di(n.row,n.index,n.side)}catch{To("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function cn(t){let e=u.city;if(!e)return!1;let n=++ko;Xt.hidden||Gn(),y.dataset.city="true",Xt.hidden=!1,Xt.setAttribute("aria-busy","true");let s=ri.find(g=>g===t.get("view"))??(t.has("compare")&&!t.has("mode")?"side":"one"),f=Number(t.get("split")??50),m=Number.isFinite(f)?x(f,0,100):50;lt={layout:s,active:wt,split:m,night:t.get("night")==="1",selected:0,view:Nn(t.get("camera"),e,On(It.clientWidth,It.clientHeight))};let p=t.get("winter");M[gt[wt]]===2026&&!t.has("camera")&&Object.hasOwn(u.december,p)&&(lt.view=qn(p,s));let d=t.get("labels")!=="0";c(r("city-names"),d),o("city-pins").hidden=!d,o("city-seam").hidden=!0,o("city-stick").hidden=!0,Yo(lt,gt[wt]),Vn(!1),l({save:li,stop:oe,choose:Fo,inspect:(g,F)=>Te({...Ro(F),selected:g})}),Yt("Открываем 3D-карту Ярославля…",void 0,!0);let E=new AbortController;Xn=E,i.begin(M[gt[wt]]);let A="capabilities";try{let g=It.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!g)throw new Ct("WEBGL2",A);if(g.getParameter(g.MAX_TEXTURE_SIZE)<Math.max(...e.paint))throw new Ct("TEXTURE_LIMIT",A,{},"Для карты нужны текстуры "+e.paint.join(" × ")+". Попробуйте другое устройство.");Ni(!1),A="fetch",i.stage(A);let F=performance.now(),j=0,z=0,P=K=>{j+=K;let V=Math.floor(j/1e6);n!==ko||E.signal.aborted||V<=z||performance.now()-F<3500||(z=V,Yt(`Загружаем 3D-карту… Получено ${V} МБ`,void 0,!0))},G=Wt??await wr.load(E.signal,P);if(E.signal.aborted||n!==ko)return!1;Wt=G,A="gpu",i.stage(A),Ft=new qr(It,G,be,Xr);let O=Number(t.get("focus")??t.get("selected")),Z=Number.isSafeInteger(O)&&O>0&&O<=e.count?O:0;return await Te(Yn({selected:Z,focus:t.has("focus")}))}catch(g){return n===ko&&!E.signal.aborted&&(E.abort(),To(_o(g,A==="gpu"?"RENDER":"DATA",A))),!1}}function Jr(t,e){if(a){oe(),Te({...Ro(e),selected:t,focus:!0});return}let n={...gt,[wt]:e};ho(M[n.a],M[n.b],wt),cn(new URLSearchParams({focus:String(t)}))}function Zr(){if(!u.city)return;r("city-guide").onclick=()=>Ze("city-help"),r("city-search").onclick=()=>zs(),r("city-dates").onclick=Ts,r("city-prev").onclick=()=>Fo(Ee-1),r("city-next").onclick=()=>Fo(Ee+1),r("city-night").onclick=()=>{Pt&&(oe(),lt.night=!lt.night,sn(),be(),lt.night&&to("Ночной вид условный. Фонари показаны на отдельных участках центра."))},r("city-names").onclick=()=>{let e=o("city-pins");e.hidden=!e.hidden,c(r("city-names"),!e.hidden),Oe(),be()};for(let e of["a","b"])r(`city-${e}`).onclick=()=>{lt.layout==="one"?Ts():hi(e)};for(let e of ri)r(`city-${e}`).onclick=()=>{oe(),Te(Yn({layout:e}))};let t=v("city-year");t.oninput=()=>Fo(t.valueAsNumber,!0),t.onchange=()=>{tn&&Fo(t.valueAsNumber)},r("city-play").onclick=()=>{if(en)return oe();oe(),en=!0;let e=r("city-play");e.replaceChildren(C("pause")),w(e,"Приостановить смену лет"),Te(Ro(gt[wt]===T?0:gt[wt]+1))},Er((e,n=!1)=>{lt.view=e,lt.selected=0,n&&!Wn("walk")&&bo(lt.view),an()},e=>{lt.split=e,an()}),Mo=Mr(It,{current:()=>Ft&&Pt?{renderer:Ft,display:lt,streets:ve}:void 0,move:an,travel:Vr,exit:Gr,pick:Kr}),It.addEventListener("webglcontextlost",e=>{e.preventDefault(),Xt.hidden||To(new Ct("CONTEXT_LOST","gpu"))}),It.addEventListener("webglcontextrestored",()=>{!Xt.hidden&&!Pt&&Yt("Графика восстановлена. Сейчас можно открыть карту снова.",()=>{cn(new URLSearchParams(location.hash.slice(1)))},!0)}),window.addEventListener("resize",be),document.addEventListener("visibilitychange",()=>{a&&(document.hidden?oe():be())})}function Qr(){let t=o("download");t.download="yaroslavl-centre.json.gz",t.href=_("centre.json.gz"),U(o("bibliography"),Object.keys(u.sources));for(let e of document.querySelectorAll("dialog")){let n=e.querySelector(".close");n&&(n.onclick=()=>e.close()),e.addEventListener("click",s=>{if(s.target!==e)return;let f=e.getBoundingClientRect();(s.clientX<f.left||s.clientX>f.right||s.clientY<f.top||s.clientY>f.bottom)&&e.close()})}}var Kn=0,ui=Promise.resolve();async function pi(t){let e=++Kn;a?.stop(),fo();let n=document.querySelectorAll("dialog[open]");if(n.length&&(ui=Promise.all(Array.from(n,F=>new Promise(j=>{F.addEventListener("close",()=>j(),{once:!0}),F.close()})))),await ui,e!==Kn)return;let s=new URLSearchParams(t);Hr();let[f,m]=(s.get("compare")??"1010,2026").split(",").map(Number);ho(f,m,s.get("active")==="a"?"a":"b");let p=s.get("garden"),d=Number(s.get("year"));if(!s.has("year")&&Object.hasOwn(u.december,s.get("winter"))&&(d=2026),p&&Object.hasOwn(u.landscape,p)){let[F,j]=u.landscape[p];(!M.includes(d)||d<F||d>=j)&&(d=M.find(z=>F<=z&&z<j)),s.set("camera",u.gardenFocus[p].camera.join(","))}M.includes(d)&&ho(wt==="a"?d:M[gt.a],wt==="b"?d:M[gt.b],wt);let E=cn(s);if(t==="roadmap"){Ze("city-help");let F=o("roadmap");return F.open=!0,F.querySelector("summary").focus(),F.scrollIntoView(),E}if(!await E||e!==Kn)return;let A=s.get("object")??t,g=Object.hasOwn(u.sites,A)?u.sites[A].row:Number(A);Object.hasOwn(u.essays,A)?await xs(A):Number.isInteger(g)&&g>0&&g<=u.city.count&&await lo(g,M.includes(d)?I(d):gt[wt],!M.includes(d))}function ta(){cr(),mr(),ar(Jr),Zr(),Qr(),window.addEventListener("hashchange",t=>{pi(new URL(t.newURL).hash.slice(1))}),pi(location.hash.slice(1))}ta()})();})();
