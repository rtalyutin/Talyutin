"use strict";(()=>{var Hn=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function De(n,s){let r=Math.imul(n+141,374761393)^Math.imul(s+735,668265263);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}var nn=(n,s,r)=>n+(s-n)*r,Xn=n=>n-Math.floor(n),Lc=n=>Math.max(0,Math.min(1,n));function je(n){let s=Lc(n);return s*s*(3-2*s)}function be(n,s,r,o=r){let i=n*r,f=s*o,h=Math.floor(i),v=Math.floor(f),p=h&r-1,b=v&o-1,d=h+1&r-1,c=v+1&o-1,y=je(i-h),u=je(f-v);return nn(nn(De(p,b),De(d,b),y),nn(De(p,c),De(d,c),y),u)-.5}var qc=Math.PI*2;function Uc(n,s,r){let o=be(s,r,4),i=be(s,r,32),f=be(s,r,128),h=be(s,r,256),v=Math.max(0,-f-.17)*3,p=.13*f+.12*h-.15*v,b=1+p+.1*i,d=7e-4*f+6e-4*h,c;if(n==="brick"||n==="paving"){let y=n==="paving",u=y?18:16,g=y?12:8,A=r*u+(y?.11:.026)*i,k=Math.floor(A),I=(k+u)%u,z=s*g+I%2*.5+(y?.47:.09)*De(I,0)+(y?.12:.025)*i,_=De((Math.floor(z)+g)%g,I),T=Math.abs(Xn(z)-.5),S=Math.abs(Xn(A)-.5),C=Math.min((.5-T)*(y?1.5:3.1),.5-S)-.054*v,D=je((C-.014)/(y?.15:.083)),O=(.5-T*T-S*S)*D;d+=(y?.011:.0045)*D+(y?.014:.002)*O+.0017*i,b*=nn(y?.61:1.26,.98+.32*(_-.5)+.1*o,D),c=nn(.94,y?.59:.77,D)+.13*f}else if(n==="timber"){let y=Math.floor(r*8),u=Xn(r*8),g=Xn(s+De(y,8))-.5,A=u-.26-.48*De(y,2),k=Math.exp(-g*g*790-A*A*29),I=be(s,r,4,16)+k*A*2.7,z=r+.012*I,_=be(s,z,8,128),T=Math.sin(qc*(z*64+.46*be(s,z,4,32))),S=je((be(s,z,8,256)-.25)*6),C=je(Math.min(u,1-u)*12);d+=.004*C+.009*Math.sin(Math.PI*u)+.0016*_-.001*S-.002*k,b=(.97+.25*(De(y,3)-.5)+.24*_+.054*T-.26*S-.19*k+.4*p)*(.56+.44*C),c=.73+.1*_+.16*S}else if(n==="plaster"){let y=be(s,r,8)+.53*i+.2*f,u=je((-y-.31)*7);d+=.0013*i+.002*o-.0013*u,b=1+.63*p+.08*y+.065*o-.105*u,c=.82+.08*i+.09*u}else if(n==="stone"){let y=be(s+.043*i,r+.04*o,8,16),u=je((.048-Math.abs(y+.12))*20);d+=.0023*i+.002*y-.0013*v,b+=.21*y+.12*o-.08*u-.09*v,c=.72+.21*i+.14*v}else{let y=be(s,r,64),u=je((y+.27*f-.17)*5);d+=.006*i+.002*y+.005*u,b+=.25*i+.25*o+.21*y+.14*u-.11*v,c=.91-.24*u+.07*i}return[b,d,c]}async function Fi(n,s){let r=performance.now(),o=n*n,i=new Uint8ClampedArray(o*Hn.length*4),f=new Float32Array(o);for(let[h,[v,p,b]]of Hn.entries()){let d=h*o;for(let c=0;c<o;c++){(c&2047)===0&&(s?.throwIfAborted(),performance.now()-r>6&&(await(globalThis.scheduler?.yield?.()??new Promise(A=>setTimeout(A,0))),r=performance.now()));let[y,u,g]=Uc(v,(c%n+.5)/n,(Math.floor(c/n)+.5)/n);f[c]=u,i[4*(d+c)]=y*127.5,i[4*(d+c)+3]=g*255}for(let c=0;c<o;c++){let y=c%n,u=f[y+1===n?c+1-n:c+1]-f[y?c-1:c+n-1],g=f[(c+n)%o]-f[(c+o-n)%o];i[4*(d+c)+1]=128+u*n*63.5/p,i[4*(d+c)+2]=128+g*n*63.5/b}}return new Uint8Array(i.buffer)}function Nc(n,s,r,o){let i=r?128:256,f=n.TEXTURE_2D_ARRAY;n.activeTexture(n.TEXTURE7),n.bindTexture(f,s),n.texImage3D(f,0,n.RGBA8,i,i,Hn.length,0,n.RGBA,n.UNSIGNED_BYTE,o),n.generateMipmap(f),n.texParameteri(f,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(f,n.TEXTURE_MAG_FILTER,n.LINEAR);let h=n.getExtension("EXT_texture_filter_anisotropic");h&&!r&&n.texParameterf(f,h.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,n.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}function Oc(n){function s(r){return Object.entries(n).filter(([,i])=>i===r).map(([i])=>"rgb=="+Number.parseInt(i.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${s("plaster")}))return 2;
 if(k==0&&(${s("stone")}))return 3;
 return -1;
}`}var Vs=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${Hn.map(([,n,s])=>"vec2("+n+","+s+")").join(",")});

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
`;function Si(n,s,r,o,i){let{objectVertex:f,objectFragment:h,landVertex:v,landFragment:p}=r,b=I=>I.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),d=b(f).replace("// HISTORICAL_CLASSIFIER",Oc(o)),c=[],y,u,g;function A(){g&&n.deleteTexture(g);for(let I of c)n.deleteProgram(I.program)}try{y=new s(n,d,b(h),c),u=new s(n,v,b(p),c),n.flush()}catch(I){throw A(),I}function k(I,z){n.uniform1i(I.at("moving"),Number(z)),n.activeTexture(n.TEXTURE7),n.bindTexture(n.TEXTURE_2D_ARRAY,g),n.uniform1i(I.at("finishes"),7),n.uniform1f(I.at("detailRange"),i?45:100)}return{finish(I){for(let z of c)z.verify();if(g=n.createTexture(),!g)throw new Error("Material texture unavailable");return Nc(n,g,i,I),{objects:y,land:u,bind:k,dispose:A}},dispose:A}}var sn={ways:[{id:"portico",cover:"sand",width:4.6,taper:3,points:[[718,-319],[728,-318],[733,-314],[740,-307]]},{id:"frontage",cover:"sand",width:4.2,taper:2,points:[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]]},{id:"entrance",cover:"sand",width:2.9,taper:0,points:[[739.9,-306.32],[745.4,-309.8]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[734.5,-323.01],[742.48,-310.31]]},{id:"margin",cover:"verge",width:3.1,taper:1.3,points:[[744.6,-306.92],[750.98,-296.77]]}],lamp:[738.12,-317.25]};var Ro={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},Bc=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],Vc=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function $s(n,s,r){let o=[],i=[],f={routes:o,posts:i};if(n>=1930)return f;function h(v,p,b,d,c=0){o.push({key:v,material:Ro[p],width:b,points:d,taper:c})}for(let v of s)if(Vc.has(v))for(let[p,b,d]of r.gardens[v].ways)v==="green-ilyinsky"&&d!==r.gardens[v].ways[0][2]||h(v,v==="green-ruins"?"works":p,b,d);if(n>=1900&&(h("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),n>=1902&&h("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),n>=1905&&n<1918&&h("volga","promenade",6.8,[[374.7,480],[354,531]],3),n>=1902&&s.includes("green-lyceum")){for(let{id:v,cover:p,width:b,points:d,taper:c}of sn.ways)h(v,p,b,d,c);i.push([...sn.lamp,"lantern"])}return n>=1909&&n<1918&&(i.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),n>=1910&&i.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),f}var ve=64,Yt=2,ie=ve*Yt+2,To=ie*ie*4,Ii=(n,s)=>n+16+(s+16)*32,$c=n=>Math.min(1,Math.max(0,n)),Gs=(n,s)=>4*(1+n+ie*(1+s));function Gc(n,s){let r=new Uint8Array(1024),o=1;function i(b,d){let c=Math.floor(b/ve),y=Math.floor(d/ve);if(Math.abs(c+.5)>=16||Math.abs(y+.5)>=16)throw new RangeError("street atlas bounds");let u=Ii(c,y);r[u]||(r[u]=o++)}let f=[];for(let b of n){let{points:d,width:c}=b,y=0;for(let u=1;u<d.length;u++){let[g,A]=d[u-1],[k,I]=d[u],z=k-g,_=I-A,T=Math.hypot(z,_);if(!T)continue;f.push({route:b,x:g,y:A,dx:z/T,dy:_/T,start:y,length:T});let S=c/2+2,C=Math.ceil(T/8);for(let D=0;D<=C;D++){let O=g+z*D/C,G=A+_*D/C;for(let W of[-S-4,S+4])for(let j of[-S-4,S+4])i(O+W,G+j)}y+=T}b.length=y}for(let{x:b,y:d}of s)for(let c of[-18,18])for(let y of[-18,18])i(b+c,d+y);if(o>255)throw new RangeError("street atlas capacity");let h=new Uint8Array(o*To),v=[];for(let b=0;b<1024;b++){let d=r[b];if(!d)continue;let c=b%32,y=Math.floor(b/32);h[4*(c+y*ie)]=d,v.push({x:(c-16)*ve,y:(y-16)*ve,offset:d*To,blocks:new Uint8Array(ie*ie)})}function p(b,d){let c=Math.floor(b/ve),y=Math.floor(d/ve);if(c<-16||c>=16||y<-16||y>=16)return 0;let u=r[Ii(c,y)];return u?u*To+Gs(Math.floor(Yt*(b-c*ve)),Math.floor(Yt*(d-y*ve))):0}return{data:h,pages:v,segments:f,locate:p,count:o}}function Xc({data:n,pages:s,segments:r}){for(let{x:o,y:i,dx:f,dy:h,length:v,start:p,route:b}of r){let{width:d,taper:c,material:y}=b,u=d*.5+1;for(let g of s){let A=o-g.x,k=i-g.y,I=Math.max(-1,Math.floor((A+Math.min(0,f*v)-u)*Yt)),z=Math.max(-1,Math.floor((k+Math.min(0,h*v)-u)*Yt)),_=Math.min(ie-2,Math.ceil((A+Math.max(0,f*v)+u)*Yt)),T=Math.min(ie-2,Math.ceil((k+Math.max(0,h*v)+u)*Yt));if(!(_<I||T<z))for(let S=z;S<=T;S++)for(let C=I;C<=_;C++){let D=(C+.5)/Yt-A,O=(S+.5)/Yt-k,G=Math.min(v,Math.max(0,D*f+O*h)),W=Math.hypot(D-G*f,O-G*h);if(W>=u)continue;let j=c?$c(Math.min(p+G,b.length-p-G)/c):1,V=g.offset+Gs(C,S);j*(u-W)<=n[V]*n[V+1]/7650||(n[V]=Math.round((u-W)*30),n[V+1]=Math.round(j*255),n[V+2]=Math.max(0,Math.round((y===Ro.promenade?4+h*D-f*O:W)*28)),n[V+3]=y)}}}}function Xs({data:n,bottom:s}){let r=1/0,o=-1/0,i=1/0,f=-1/0,h=Math.max(1,s+.65);for(let p=0;p<n.length;p+=4)n[p+2]>h||(r=Math.min(r,n[p]),o=Math.max(o,n[p]),i=Math.min(i,n[p+1]),f=Math.max(f,n[p+1]));if(r>o)return[];if(Math.max(o-r,f-i)<55||Math.min(o-r,f-i)<3)return[[r,i,o,f]];let v=[];for(let p=0;p<n.length;p+=12)Math.min(n[p+2],n[p+6],n[p+10])>h||v.push([Math.min(n[p],n[p+4],n[p+8]),Math.min(n[p+1],n[p+5],n[p+9]),Math.max(n[p],n[p+4],n[p+8]),Math.max(n[p+1],n[p+5],n[p+9])]);return v}function Hc(n,s,r,o,i,f,h,v,p){for(let[b,d,c,y]of v){let u=(b+c)*.5*f,g=(d+y)*.5*h,A=s-n.x+o*u-i*g,k=r-n.y+i*u+o*g,I=(c-b)*.5*f+.21,z=(y-d)*.5*h+.21,_=Math.abs(o)*I+Math.abs(i)*z,T=Math.abs(i)*I+Math.abs(o)*z,S=Math.max(-1,Math.floor((A-_)*Yt)),C=Math.min(ie-2,Math.ceil((A+_)*Yt)),D=Math.max(-1,Math.floor((k-T)*Yt)),O=Math.min(ie-2,Math.ceil((k+T)*Yt));if(!(C<S||O<D))for(let G=D;G<=O;G++)for(let W=S;W<=C;W++){let j=(W+.5)/Yt-A,V=(G+.5)/Yt-k;if(Math.abs(j*o+V*i)>I||Math.abs(V*o-j*i)>z)continue;let B=Gs(W,G)/4;n.blocks[B]=Math.max(n.blocks[B],p)}}}function Wc({meta:n,forms:s},r,o,i,f,h){let v=r.positions,p=new Map;if(f.pages.length){for(let b=1;b<=n.count;b++){let d=b*16;if(o<v[d+11]||o>=v[d+15])continue;let c=v[d],y=v[d+1],u=i(b),g=u[0],A=s.get(g);if(!A||u[6]==="navigation"||g==="reed")continue;if(g==="park-light"&&c>=-300&&c<=-210&&y>=280&&y<=510){(o>=1909&&o<1918||o>=1924&&o<1930)&&h.push({x:c,y,z:v[d+2]+3.85*v[d+6],type:"existing",id:b});continue}let k=v[d+4],I=v[d+5],z=A.radius*Math.max(k,I)+1;if(!(c+z<-1024||c-z>1024||y+z<-1024||y-z>1024)){for(let _ of f.pages)if(!(c+z<_.x||y+z<_.y||c-z>_.x+ve||y-z>_.y+ve)){if(!p.has(g)){let T=["tree","garden","grove","avenue"].includes(u[6])||["garden-lime","orchard-apple","garden-spruce"].includes(g);p.set(g,T?[[-.24,-.24,.24,.24]]:Xs(A))}Hc(_,c,y,Math.cos(v[d+3]),Math.sin(v[d+3]),k,I,p.get(g),A.top*v[d+6]>1.8?2:1)}}}for(let{offset:b,blocks:d}of f.pages)for(let c=0;c<d.length;c++)d[c]&&(f.data[b+4*c+1]=0)}}function Yc(n,s){let r=[];for(let i of n.pages)r[i.offset/To]=i.blocks;function o(i,f){let h=n.locate(i,f);return h&&r[Math.floor(h/To)][h%To/4]===2}for(let i=0;i<s.length;i++){let f=s[i],h=32+i;f.row=h;for(let v=-1;v<=128;v++){let p=(v+.5)*Math.PI/64,b=Math.cos(p),d=Math.sin(p),c=.25;for(;c<16&&!o(f.x+c*b,f.y+c*d);)c+=.25;n.data[4*(v+1+h*ie)]=Math.round(c*255/16)}}}function zi(n,s,r,o,i){let{routes:f,posts:h}=$s(r,s.gardens,n.plan),v=h.map(([g,A,k])=>({x:g,y:A,z:s.surface.level(g,A)+(k==="arc"?5.15:3.45),type:k}));i&&v.push(i);let p=Gc(f,v);Xc(p),Wc(n,s,r,o,p,v),Yc(p,v);let{data:b,count:d,locate:c}=p;function y(g,A){let k=c(g,A);if(!(!k||b[k]<=17||b[k+1]<=35)){if(b[k+3]!==Ro.verge||h.some(([I,z])=>(I-g)**2+(z-A)**2<.32**2))return"sealed";if(b[k]>32&&b[k+1]>94)return"yard"}}let u=Bc.filter(([g])=>f.some(A=>A.key===g));return{data:b,count:d,side:ie,lights:v,habitat:y,locate:c,visits:u,routes:f}}function Kc(n){let s=n*n,r=new Uint8ClampedArray(s*4),o=new Float32Array(s),i=7721,f=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),h=14,v=16,p=Array.from({length:h*v},()=>[.14+.72*f(),.14+.72*f(),f()]);for(let d=0;d<n;d++)for(let c=0;c<n;c++){let y=(c+.5)/n*h,u=(d+.5)/n*v,g=Math.floor(y),A=Math.floor(u),k=1/0,I=1/0,z=0;for(let W=A-1;W<=A+1;W++)for(let j=g-1;j<=g+1;j++){let[V,B,U]=p[(j+h)%h+(W+v)%v*h],$=(y-j-V)**2+(u-W-B)**2;$<k?(I=k,k=$,z=U):$<I&&(I=$)}let _=Math.sqrt(k),T=Math.sqrt(I)-_,S=.49+.19*z,C=Math.min(1,Math.max(0,Math.min(T*.61-.012,S-_)*5.15)),D=C*(2-C),O=f()-.5,G=d*n+c;o[G]=.0017*O+(.012+.012*z)*D*(1-.77*k),r[G*4]=128*(.69+D*(.205+.405*z-.113*k)+.18*O),r[G*4+3]=255*(.96-D*(.12+.21*z)+.054*O)}let b=127*n/(2*2.56);for(let d=0;d<n;d++)for(let c=0;c<n;c++){let y=d*n+c;r[y*4+1]=128+(o[d*n+(c+1)%n]-o[d*n+(c+n-1)%n])*b,r[y*4+2]=128+(o[(d+1)%n*n+c]-o[(d+n-1)%n*n+c])*b}return new Uint8Array(r.buffer)}function Pi(n,s){let r=n.createTexture(),o=s?128:256;n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,o,o,0,n.RGBA,n.UNSIGNED_BYTE,Kc(o)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR);let i=n.getExtension("EXT_texture_filter_anisotropic");return i&&n.texParameterf(n.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s?2:4,n.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),n.generateMipmap(n.TEXTURE_2D),r}var _i=`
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
`;var rn=6,Ci=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,io=Ci+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${rn}];
uniform vec2 lampGainId[${rn}];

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
`;function Zc(n){let s=[],r=0,o=(v,p,b)=>[Math.cos(v)*p,Math.sin(v)*p,b];function i(v,p,b,d){let c=p[0]-v[0],y=p[1]-v[1],u=p[2]-v[2],g=b[0]-v[0],A=b[1]-v[1],k=b[2]-v[2],I=y*k-u*A,z=u*g-c*k,_=c*A-y*g,T=Math.max(1e-8,Math.hypot(I,z,_));for(let S of[v,p,b])s.push(...S,I/T,z/T,_/T,d)}function f(v,p,b,d=0,c=10){for(let y=0;y<c;y++){let u=Math.PI*2*y/c+.33,g=Math.PI*2*(y+1)/c+.33,A=o(u,v,r),k=o(g,v,r),I=o(g,p,b),z=o(u,p,b);i(A,k,I,d),i(A,I,z,d)}r=b}r=-.24;let h=n?5.15:3.45;if(f(.178,.178,.12,1),f(.178,.122,.175),f(.122,.103,.55),f(.103,.117,.59,1),f(.117,.075,.66),f(.075,.049,h-.57),f(.052,.081,h-.52,1),f(.081,.071,h-.45),f(.071,.149,h-.27),n)f(.148,.173,h-.195,1),f(.173,.238,h-.073,2),f(.238,.21,h+.13,2),f(.21,.139,h+.216,2),f(.139,.337,h+.24),f(.337,.099,h+.37);else{f(.14,.221,h-.228,1,4),f(.221,.214,h-.2,0,4);let v=r;f(.207,.297,h+.218,2,4);for(let p=0;p<4;p++){let b=Math.PI*.5*p+.33,d=o(b-.075,.224,v),c=o(b+.075,.224,v),y=o(b+.058,.312,r),u=o(b-.058,.312,r);i(d,c,y,0),i(d,y,u,0)}f(.31,.323,h+.25,1,4),f(.323,.35,h+.272,0,4),f(.35,.073,h+.438,0,4)}return f(.082,.068,r+.068,1),f(.068,0,r+.103),new Float32Array(s)}var Li=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,Jc=Li+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,Qc=`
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
`,tl=`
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
`,el=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function qi(n,s,r,{header:o,lens:i,skyVertex:f,shadowLight:h,depthFragment:v}){let p=new s(n,o+i+Li+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",v),b=new s(n,o+i+Jc,o+i+h+Qc),d=new s(n,o+i+tl,o+el),c=new s(n,f,o+Ci+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),y=Pi(n,r),u=new Map;function g(A){if(!u.has(A)){let k=Zc(A==="arc"),I=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,I),n.bufferData(n.ARRAY_BUFFER,k,n.STATIC_DRAW),u.set(A,{buffer:I,vertices:k.length/7})}return u.get(A)}return{compact:r,detailProgram(A,k){return new s(n,o+i+A,k?o+i+h+io+k:v)},mesh:g,paving:y,depth:p,posts:b,glow:d,sky:c,dispose(){n.deleteTexture(y);for(let{buffer:A}of u.values())n.deleteBuffer(A);for(let A of[p,b,d,c])n.deleteProgram(A.program)}}}function Di(n,s,r){let o=n.createVertexArray(),i=n.createBuffer();if(n.bindVertexArray(o),s){n.bindBuffer(n.ARRAY_BUFFER,s.buffer);for(let f=0;f<3;f++)n.enableVertexAttribArray(f),n.vertexAttribPointer(f,f===2?1:3,n.FLOAT,!1,28,f*12)}return n.bindBuffer(n.ARRAY_BUFFER,i),n.bufferData(n.ARRAY_BUFFER,new Float32Array(r),n.STATIC_DRAW),n.enableVertexAttribArray(3),n.vertexAttribPointer(3,4,n.FLOAT,!1,16,0),n.vertexAttribDivisor(3,1),n.bindVertexArray(null),{draw(){n.bindVertexArray(o),n.drawArraysInstanced(n.TRIANGLES,0,s?.vertices??6,r.length/4),n.bindVertexArray(null)},dispose(){n.deleteVertexArray(o),n.deleteBuffer(i)}}}var an=class{constructor(s,r,o,i,f){this.gl=s,this.programs=r,this.square=f;let{data:h,count:v,side:p,lights:b,habitat:d,visits:c}=i;this.visits=c,this.habitat=d,this.lights=b,this.barriers=b.filter(u=>!u.id&&u.type!=="pendant").map(({x:u,y:g})=>[u,g,u,g,.15]),this.field=s.createTexture();let y=s.TEXTURE_2D_ARRAY;s.bindTexture(y,this.field),s.texImage3D(y,0,s.RGBA8,p,p,v,0,s.RGBA,s.UNSIGNED_BYTE,h),s.texParameteri(y,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(y,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(y,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(y,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.groups=new Map;for(let u of["lantern","arc"]){let g=b.filter(A=>A.type===u).flatMap(({x:A,y:k})=>[A,k,o.surface.level(A,k),0]);g.length&&this.groups.set(u,Di(s,r.mesh(u),g))}b.length&&(this.halo=Di(s,null,b.flatMap(({x:u,y:g,z:A,type:k})=>[u,g,A,+(k==="lantern")])))}pools=new Float32Array(rn*4);gains=new Float32Array(rn*2);prepare(s,r){if(this.night=r,this.active=0,!r||!this.lights.length)return;let[o,i,f]=s.eye,h=this.programs.compact?70:120,v=this.lights.map(p=>({...p,d:Math.hypot(o-p.x,i-p.y,f-p.z)})).filter(p=>p.d<h).sort((p,b)=>p.d-b.d).slice(0,this.programs.compact?4:rn);for(let p of v){let b=this.active++;this.pools.set([p.x,p.y,p.z,p.type==="lantern"?-p.row:p.row],b*4),this.gains.set([Math.min(1,(h-p.d)/(h*.32)),p.id??0],b*2)}}bind(s,r=!1){let o=this.gl;o.uniform1i(s.at("nocturne"),Number(this.night)),o.uniform1i(s.at("litCount"),this.active),this.active&&(o.uniform4fv(s.at("pools[0]"),this.pools),o.uniform2fv(s.at("lampGainId[0]"),this.gains)),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D_ARRAY,this.field),o.uniform1i(s.at("blocks"),8),r&&(s.sampler("roundStone",9,this.programs.paving),o.uniform1i(s.at("sobornaya"),+!!this.square),s.sampler("squareMap",10,this.square?.texture??this.programs.paving))}draw(s,r,o=!1){if(this.square?.draw(s,r,o),!this.lights.length)return;let i=this.gl,f=o?this.programs.depth:this.programs.posts;f.use(s,r.centre,r.span),o||(i.uniform1i(f.at("nocturne"),Number(this.night)),f.sampler("shade",3,r.shadows.depth));for(let[h,v]of this.groups)o||i.uniform1i(f.at("electric"),+(h==="arc")),v.draw()}glow(s,r){if(!this.night||!this.halo)return;let o=this.gl;this.programs.glow.use(s,r.centre,r.span),o.depthMask(!1),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),this.halo.draw(),o.blendFunc(o.ONE,o.ZERO),o.disable(o.BLEND),o.depthMask(!0)}dispose(){this.square?.dispose(),this.gl.deleteTexture(this.field),this.halo?.dispose();for(let s of this.groups.values())s.dispose()}};var ao=Math.PI,Yn=2*ao,Hs=2.39996323,Ce=3;function Fo(n){let s=Math.imul(n^n>>>16,73244475);return s=Math.imul(s^s>>>16,73244475),((s^s>>>16)>>>0)/4294967296}function co(n){let s=n|0;return()=>(s^=s<<13,s^=s>>>17,s^=s<<5,(s>>>0)/4294967296)}var Ft=(n,s)=>n.map((r,o)=>r+s[o]),ae=(n,s)=>n.map(r=>r*s),xe=(n,s,r)=>n.map((o,i)=>o+(s[i]-o)*r),ye=(n,s)=>n.map((r,o)=>r-s[o]),Wn=([n,s,r],[o,i,f])=>[s*f-r*i,r*o-n*f,n*i-s*o],ge=n=>ae(n,1/Math.max(1e-4,Math.hypot(...n))),It=(n,s,r)=>[Math.cos(n)*s,Math.sin(n)*s,r],cn=[0,0,1],lo={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},Ie=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function So(n,s){let[r,o,i,f,h]=lo[n],v=co(83409+s*2307+n.charCodeAt(0)*161),p=(B,U)=>B+(U-B)*v(),b=n==="hanging",d=n==="slender",c=n==="spire",y=n==="open",u=n==="fruit",g=n==="thicket",A=i*(.85+.13*s),k=f*(.94+.087*s),I=[],z=[];function _(B,U,$){I.push({points:B,radii:U,order:$})}function T(B,U,$,tt,nt){let K=[],rt=c?4:6;for(let st=0;st<rt;st++){let ot=st%2===0?1:-1,at=st===0?0:ot*p(.44,1.69)*(1+st*.08),yt=tt+(st===0?.1:p(-.89,.74)),ut=$*p(.66,1.14)*(st>3?.78:1),pt=It(U+at,Math.cos(yt)*ut,Math.sin(yt)*ut),Tt=It(U+at+ao/2,1,0),Mt=st===0?p(-.28,.28):ot*p(.15,1.12),Vt=Ft(ae(Tt,Math.cos(Mt)),ae(ge(Wn(pt,Tt)),Math.sin(Mt)));K.push({forward:pt,across:ae(Vt,ut*p(.455,.689)),bend:ut*(nt+p(.08,.31)),tile:v()>.5?1:0,gain:p(.8,1.15)})}z.push({p:B,sprays:K})}let S=p(0,Yn),C=p(.07,.22)*o*(c?.38:1),D=B=>{let U=Math.max(0,B/r);return Ft(It(S,C*U,B),It(S+1.97,o*(u?.096:.057)*Math.sin(9*U+s)*Math.min(1,U*3.9),0))},O=B=>k*Math.pow(Math.max(.001,1-B),.76),G=c?.995:y?.891:n==="fruit"?.665:.823,W=[-.62,0,.11,Math.min(.44,.76*A*r),A*r];for(let B=1;B<=7;B++)W.push(r*(A+(G-A)*B/7));let j=W.map(D),V=B=>{let U=W.findIndex($=>$>=B);return U<1?U<0?j.at(-1):j[0]:xe(j[U-1],j[U],(B-W[U-1])/(W[U]-W[U-1]))};_(j,W.map((B,U)=>U<4?k*[1.39,1.57,1.3,1.065][U]:O(B/r/G)),0);for(let B=0;B<6;B++){let U=S+B*Hs,$=k*p(1.8,2.45);_([Ft(D(.23),It(U,k*.54,p(.04,.27))),It(U,$*.53,.09),It(U,$,-.1)],[k*.53,k*.43,.014],1)}if(c||y){for(let B=0;B<h;B++){let U=B/h,$=c?6:5;for(let tt=0;tt<$;tt++){let nt=r*(A+(G-A)*U)+p(-.023,.023)*r,K=S+Hs*B+Yn*tt/$+p(-.24,.24),rt=o*p(.61,.87)*(c?1-.89*U:.96-.42*U*U),st=V(nt),ot=r*(c?-.006-.031*Math.min(1,U*5)+.055*U:p(.05,.115)),at=Ft(st,It(K-.12,rt*.48,ot*.47-(c?.31:.12))),yt=Ft(st,It(K,rt,ot));_([st,at,yt],[.063*(1-.64*U),.031,.006],2);let ut=o*(c?.36:.426)*(1-.57*U);T(xe(at,yt,.43),K,ut,c?.14:.53,c?.23:.04),U<.87&&T(at,K+p(-.6,.6),ut*.93,c?-.24:.24,.16)}}T(V(r*(G-.046)),S,o*.24,1.34,0)}else for(let B=0;B<h;B++){let U=B/(h-1),$=S+Hs*B+p(-.37,.37),tt=r*(A+U*(G-A)*.94),nt=r*(A+(g?.24:.182)+U*(.896-A-(g?.24:.182))+p(-.057,.057)),K=o*p(.615,.8)*(1-(u?.61:.81)*Math.pow(U,u?2.85:3.45)),rt=V(tt),st=Ft(D(nt),It($,K,0)),ot=p(-.184,.184)*K,at=Ft(xe(rt,st,.29),It($+ao/2,ot*.68,p(-.052,.168)*K)),yt=Ft(xe(rt,st,.62),It($+ao/2,ot,p(-.12,.16)*K)),ut=Math.min(k*p(.46,.663)*(1-.57*U),.775*O(tt/r/G));_([rt,at,yt,st],[ut,ut*.77,ut*.46,.016],2);let pt=o*(d?.443:u?.371:.34)*p(.86,1.15),Tt=b?-.81:d?-.18:U*.65-.02;T(st,$,pt,Tt,b?.39:.1);for(let Mt=0;Mt<4;Mt++){let Vt=Mt===0?at:Mt===1?yt:xe(yt,st,Mt===2?.39:.74),ht=$+(Mt%2?1:-1)*p(.63,1.38),$t=r*(Mt<2?p(.069,.157):p(-.028,.086))*(1-.53*U),ze=Ft(Vt,It(ht,o*p(.17,.319)*(1-.46*U),$t)),Gt=Ft(xe(Vt,ze,.49),It(ht+.93,pt*.097,p(-.115,.116)));if(_([Vt,Gt,ze],[ut*(Mt<2?.47:.27),ut*.177,.008],3),T(ze,ht,pt*p(.77,1.17),Tt+p(-.51,.42),b?.47:.13),Mt%2===0||!g&&Mt===1){let Wt=Ft(Gt,It($-.44,pt*.534,pt*.21));_([Gt,Wt],[.022,.007],4),T(Wt,$-.44,pt*.84,Tt+.39,.13)}}}return{name:n,h:r,r:o,branch:I,shoots:z,spruce:c,pine:y,narrow:d,droop:b,thicket:g}}function Kn(n,s){let{h:r,r:o,narrow:i,spruce:f,pine:h,droop:v,branch:p,shoots:b}=n,d=[],c=[];function y(T,S,C,D,O,G,W){let j=d.length/11;return d.push(...T,...S,C,D,O,G,W),j}function u(T,S,C,D){c.push(T,S,C,S,D,C)}function g({points:T,radii:S,order:C}){let D=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][s][C];if(!D)return;if(s===0&&(C===0||C===2||C===3)){let B=[],U=[];for(let $=0;$<T.length;$++)if($>0&&$+1<T.length&&(C!==0||$>2))for(let tt of[-.23,0,.23]){let nt=tt>0?$+1:$-1,K=xe(T[$-1],T[$+1],.5),rt=ye(K,T[$]),st=Math.min(.139,.68*S[$]/Math.max(.001,Math.hypot(...rt)));B.push(tt===0?Ft(T[$],ae(rt,st)):xe(T[$],T[nt],Math.abs(tt))),U.push(tt===0?S[$]*(C===0?1.029:1.103):S[$]*.77+S[nt]*.23)}else B.push(T[$]),U.push(S[$]),$===0&&C===2&&(B.push(xe(T[0],T[1],.16)),U.push(S[0]*1.073));T=B,S=U}let O=T.map((B,U)=>U).filter(B=>s===0||B===0||B===T.length-1||(C===0?B===3||B>=4&&(B-4)%s===0:s===1&&B===2)),G,W,j=0,V=Math.max(1,Math.round(Yn*S[0]/1.25));for(let[B,U]of O.entries()){let $=ge(ye(T[O[Math.min(B+1,O.length-1)]],T[O[Math.max(0,B-1)]]));G||(G=Math.abs($[2])>.85?[0,1,0]:cn);let tt=ge(Wn($,G));G=ge(Wn(tt,$)),B&&(j+=Math.hypot(...ye(T[U],T[O[B-1]])));let nt=d.length/11;for(let K=0;K<=D;K++){let rt=Yn*K/D,st=Ft(ae(G,Math.cos(rt)),ae(tt,Math.sin(rt))),ot=C===0?1+(.036+.127*Math.max(0,1-Math.abs(T[U][2])*1.67))*Math.sin(rt*5+U*.27):1,at=Ft(T[U],ae(st,S[U]*ot)),yt=st;if(C===2&&j<S[0]*3.4){let ut=ge([at[0]-T[0][0],at[1]-T[0][1],0]),pt=Math.min(1,Math.max(0,(j/S[0]-.88)/2.52));yt=ge(xe(ut,st,.12+.88*pt*pt*(3-2*pt)))}y(at,yt,V*K/D,j*.532,i?1:0,.79+.17*Math.min(1,Math.max(0,at[2])),0),B&&K&&u(W+K-1,W+K,nt+K-1,nt+K)}W=nt}}function A(T,S,C,D,O,G,W){let j=Ft(Ft(T,S),[0,0,-D]),V=(K,rt,st,ot)=>{K[2]<.45&&(K=[K[0],K[1],.05+.4*Math.exp((K[2]-.45)/.4)]);let at=K[2]/r,yt=[K[0]/o,K[1]/o,(at-.58)*2.43],ut=ge(Ft(yt,[0,0,.19])),pt=Math.min(1,Math.max(0,.19+at*.52+Math.hypot(...yt)*.36));return y(K,ut,rt,st,O,G*(.46+.63*pt),ot)},B=ae(C,.78),U=V(ye(T,B),0,0,0),$=V(Ft(T,B),1,0,0),tt=V(ye(j,C),0,1,1),nt=V(Ft(j,C),1,1,1);if(W){let K=Ft(xe(T,j,.52),[0,0,D*.54]),rt=V(ye(K,C),0,.52,.42),st=V(Ft(K,C),1,.52,.42);u(U,$,rt,st),u(rt,st,tt,nt)}else u(U,$,tt,nt)}let k=f||h?5:v?4:i?3:2;if(s===4){let T=f?.27:h?.72:.62;for(let C=0;C<2;C++){let D=It(C*ao/2,o*1.32,0),O=[0,0,-.03*r],G=[0,0,r*1.13],W=(j,V,B)=>y(j,ge([j[0]/o,j[1]/o,B*1.5-.45]),V,B,7+Object.keys(lo).indexOf(n.name),.91,0);u(W(ye(O,D),0,0),W(Ft(O,D),1,0),W(ye(G,D),0,1),W(Ft(G,D),1,1))}let S=(C,D)=>y([2*o*C,2*o*D,r*T],ge([C,D,.45]),C+.5,D+.5,6,.98,0);u(S(-.5,-.5),S(.5,-.5),S(-.5,.5),S(.5,.5))}if(s<4)for(let T of p){if(g(T),s===3&&T.order===2||s===2&&T.order===3){let G=T.points[0],W=T.points.at(-1),j=ge(ye(W,G)),V=ae(ge(Wn(j,cn)),T.radii[0]),B=y(Ft(G,V),cn,0,0,0,1,0);y(ye(G,V),cn,1,0,0,1,0),y(W,cn,.5,1,0,1,0),y(Ft(G,[0,0,T.radii[0]]),V,0,0,0,1,0),y(ye(G,[0,0,T.radii[0]]),V,1,0,0,1,0),c.push(B,B+1,B+2,B+3,B+4,B+2)}if(s!==3||T.order!==2)continue;let S=T.points.at(-1),C=Math.atan2(S[1],S[0]),D=(f?.429:h?.53:.637)*o*(f?1-.62*S[2]/r:1),O=Ft(S,It(C,-D*.485,-D*.65));A(O,It(C,D*.58,D*1.53),It(C+ao/2,D,0),0,6,.94,!1),A(Ft(O,It(C,-D*.5,D*.8)),It(C,D*1.81,D*.12),It(C+ao/2,D*.91,D*.38),.14,6,.91,!1),!f&&!h&&(A(Ft(O,It(C+1.1,D*.46,.31*D)),It(C+.41,D*.88,D*1.12),It(C-.46,D*.87,0),.22,6,1,!1),A(Ft(O,It(C-.92,D*.54,D*.63)),It(C-1.4,.91*D,.57*D),It(C-.27,D*.83,-.3*D),0,6,.95,!1))}for(let T=0;s<3&&T<b.length;T++){let{p:S,sprays:C}=b[T],D=s===2?3:s===1?Math.min(5,C.length):C.length;for(let O=0;O<D;O++){let{forward:G,across:W,bend:j,gain:V,tile:B}=C[O],U=s===2?1.079:s===1?1.037:1;A(S,ae(G,U),ae(W,s===2?1.32:U),j,k===2?k+B:k,V,s===0&&O<4)}}let I=d.length/11;if(I>65535)throw new RangeError("Oversized tree mesh");let z=new Float32Array(I*7),_=new Int8Array(z.buffer);for(let T=0;T<I;T++){let S=T*11,C=T*28;for(let D=0;D<3;D++)z[7*T+D]=d[S+D],_[C+12+D]=Math.round(d[S+3+D]*127);_[C+15]=Math.round(d[S+10]*127),z[7*T+4]=d[S+6],z[7*T+5]=d[S+7],_[C+24]=d[S+8],_[C+25]=Math.min(255,Math.round(d[S+9]*192))}return{data:z,indices:new Uint16Array(c)}}var Ui=n=>"rgb("+n.map(Math.round).join(",")+")";function ol(n,s){let r=co(s?1729:914),o=n.canvas.width,i=n.createImageData(o,o),f=Float32Array.from({length:256*256},()=>r());function h(p,b,d,c){p*=d,b*=c;let y=Math.floor(p),u=Math.floor(b),g=(A,k)=>f[(A&d-1)+((k&c-1)<<8)];return((1-p+y)*g(y,u)+(p-y)*g(y+1,u))*(1-b+u)+((1-p+y)*g(y,u+1)+(p-y)*g(y+1,u+1))*(b-u)}let v=new Float32Array(o);for(let p=0;p<o;p++){for(let b=0;b<o;b++){let d=b/o,c=p/o,y=d+.044*h(d,c,8,4)+.013*h(d,c,32,16)+.003*h(d,c,128,32),u=c+.013*h(d,c,8,16),g=Math.abs(h(y,u,32,8)-.48),A=h(y,u,64,16),k=.5+.5*Math.tanh((A-.43)*11),I=h(y,u,128,32),z=h(d,u,16,128);v[b]=s?.81+.16*z-.52*Math.max(0,1-g*5)*Math.pow(I,2)-.51*Math.max(0,z-.74)*3.6:.22+.185*h(y,u,8,4)+.315*Math.min(1,g*7)+.167*k+.18*I+.129*(r()-.5)}for(let b=0;b<o;b++){let d=4*(b+p*o);i.data[d]=v[b]*255,i.data[d+1]=h(b/o,p/o,16,32)*255,i.data[d+2]=128+260*(v[(b+1)%o]-v[(b+o-1)%o]),i.data[d+3]=255}}n.putImageData(i,0,0)}function nl(n,s){let r=co(751*s+331),o=s===5,i=s===4,f=Math.PI*2,h=(b,d,c,y,u,g)=>{n.lineWidth=u,n.strokeStyle=g,n.beginPath(),n.moveTo(b,d),n.lineTo(c,y),n.stroke()},v="rgb(87,76,48)";function p(b,d,c,y,u){let g=y*Math.cos(c),A=y*Math.sin(c),k=o?.081:i?.125:.24+r()*.16,I=g*k,z=A*k,_=u*(.59+r()*.64);n.fillStyle=Ui([_*(.86+r()*.259),_,_*(.73+r()*.53)]),n.beginPath(),n.moveTo(b,d),n.quadraticCurveTo(b+g*.17-z*1.69,d+A*.17+I*1.69,b+g,d+A),n.quadraticCurveTo(b+g*.4+z*1.39,d+A*.4-I*1.39,b,d),n.fill(),!o&&y>9&&(h(b,d,b+g*.78,d+A*.78,.61,"rgba(248,251,147,.44)"),n.fillStyle="rgba(18,30,19,.21)",n.beginPath(),n.moveTo(b,d),n.lineTo(b+g,d+A),n.quadraticCurveTo(b+g*.4+z*1.39,d+A*.4-I*1.39,b,d),n.fill())}for(let b=0;b<16;b++){let d=b/16,c=128+Math.sin(d*6)*5,y=d*226,u=128+Math.sin((b+1)/16*6)*5,g=(b+1)/16*226;h(c,y,u,g,3.3-2.8*d,v);let k=(b%2===0?1:-1)*(o?.87:1)*Math.min(103,(b===15?13:59+45*r())*Math.sin(.4+d*2.37)),I=Math.min(220-y,o?49:32+35*r()),z=o?17:10;for(let _=0;_<z;_++){let T=_/z,S=c+k*T,C=y+I*T*T*.34+I*.66*T,D=c+k*(T+1/z),O=y+I*(T+1/z)*(.66+.34*(T+1/z));h(S,C,D,O,1.6-T,v);let G=_%2===0?1:-1,W=Math.atan2(O-C,D-S)+G*(.39+.74*r()),j=o?16+10*r():9+11*r(),V=D+Math.cos(W)*j*.7,B=O+Math.sin(W)*j*.7;o||h(D,O,V,B,.93,v);let U=165+r()*38+15*T;for(let $=0;$<(o?3:6);$++){let tt=$*.16,nt=$%2===0?1:-1;p(D+(V-D)*tt,O+(B-O)*tt,W+nt*r()*(o?.55:1.26),j*(.57+.46*r()),U)}}}for(let b=0;b<21;b++)p(125+r()*10,220+r()*8,f*r(),9+r()*9,201)}function sl(n,s){let r=co(193885);function o(d,c,y,u){for(let g=0;g<48;g++){let A=r()*6.283,k=r()**.64*y,I=u*(.61+r()*.643)-Math.sin(A)*k*.86;n.fillStyle=Ui([I*.99,I,I*.98]),n.beginPath(),n.ellipse(d+Math.cos(A)*k,c+Math.sin(A)*k,y*(.09+r()*.21),y*(.102+r()*.206),A,0,6.2832),n.fill()}}if(!s){for(let d=0;d<46;d++){let c=d*2.39996,y=82*Math.sqrt(d/46)*(.8+.24*r());o(128+Math.cos(c)*y,128+Math.sin(c)*y,21+r()*12,169+r()*38)}return}let{branch:i,shoots:f,r:h,h:v}=s,p=d=>128+d[0]*96/h,b=d=>(d[2]/v+.03)*220;n.strokeStyle="rgb(129,88,81)";for(let{points:d,radii:c,order:y}of i)if(!(y===1||y>2)){n.beginPath();for(let u of d)n.lineTo(p(u),b(u));n.lineWidth=Math.max(1.6,c[0]*99/h),n.stroke()}for(let{p:d,sprays:c}of f){let y=c[0].forward,u=Math.hypot(...y)*92/h;o(p(d)+y[0]*38/h,b(d)+y[2]*90/v,u*.73,139+58*d[2]/v+r()*26)}}function Ni(n,s){let r=s?128:256,o=document.createElement("canvas");o.width=o.height=r;let i=o.getContext("2d",{willReadFrequently:!0}),f=n.createTexture(),h=n.TEXTURE_2D_ARRAY;n.bindTexture(h,f);let v=Object.keys(lo);n.texStorage3D(h,1+Math.log2(r),n.RGBA8,r,r,v.length+7);for(let p=0;p<v.length+7;p++){i.setTransform(r/256,0,0,r/256,0,0),i.clearRect(0,0,256,256),p<2?ol(i,p===1):p<6?nl(i,p):sl(i,p===6?null:So(v[p-7],0));let b=i.getImageData(0,0,r,r).data;for(let d=0;d<b.length;d+=4){let c=b[d+3]/255;b[d]*=c,b[d+1]*=c,b[d+2]*=c}n.texSubImage3D(h,0,0,0,p,r,r,1,n.RGBA,n.UNSIGNED_BYTE,b)}return n.generateMipmap(h),n.texParameteri(h,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(h,n.TEXTURE_MAG_FILTER,n.LINEAR),n.bindTexture(h,null),f}var Ys=64,Be=n=>Math.floor(n/Ys),Bi=(n,s)=>Be(n)+Be(s)*1024,Ks=Object.keys(lo),fo=13,Zn=Ks.length*Ce;function rl(n,s,r){let o=new Map,i=$s(s,r,n).routes;for(let f of r)for(let[,h,v]of n.gardens[f].ways)i.push({width:h,points:v});for(let{width:f,points:h}of i){let v=f*.5+.21;for(let p=1;p<h.length;p++){let[b,d]=h[p-1],[c,y]=h[p],u=c-b,g=y-d,A={a:b,b:d,dx:u,dy:g,sq:Math.max(.01,u*u+g*g),margin:v*v};for(let k=Be(Math.min(b,c)-v);k<=Be(Math.max(b,c)+v);k++)for(let I=Be(Math.min(d,y)-v);I<=Be(Math.max(d,y)+v);I++){let z=k+1024*I;o.has(z)||o.set(z,[]),o.get(z).push(A)}}}return(f,h)=>{let v=o.get(Bi(f,h));if(!v)return!1;for(let{a:p,b,dx:d,dy:c,sq:y,margin:u}of v){let g=Math.max(0,Math.min(1,((f-p)*d+(h-b)*c)/y));if((f-p-g*d)**2+(h-b-g*c)**2<u)return!0}return!1}}function Vi(n,s,r,o,i,f,h){if(s>=2026)return;let v=rl(n.plan,s,r),p=new Map,b=new Set;for(let{key:d,rows:c,form:y}of n.groups){let u=Ie.get(d);if(!u)continue;let[g,A,k,I,z]=u,[_,T]=lo[g],S=Ks.indexOf(g);for(let C of c){let D=16*C;if(s<o[D+11]||s>=o[D+15])continue;let O=o[D],G=o[D+1],W=o[D+2],j=!f(C)[6].startsWith("green-");if(i.level(O,G)<=.18||j&&(v(O,G)||!h.free(O,G,0))){b.add(C);continue}let V=Fo(C),B=Fo(C+8712)-.5,U=A*o[D+4],$=y.top*o[D+6],tt=o[D+3]+(V-.5)*.93,nt=S*Ce+Math.floor(V*Ce),K=U/T,rt=$/_,st=[O,G,W,C,Math.cos(tt),Math.sin(tt),K,rt,k*Math.sqrt(o[D+8])*(1+.31*B),I*Math.sqrt(o[D+9])*(1+.17*B),z*Math.sqrt(o[D+10])*(1-.24*B),B],ot=Bi(O,G),at=p.get(ot);at||(at={x:(Be(O)+.5)*Ys,y:(Be(G)+.5)*Ys,low:W,high:W,rows:[]},p.set(ot,at)),at.low=Math.min(at.low,W-1),at.high=Math.max(at.high,W+1.16*$),at.rows.push({x:O,y:G,z:W+$*.52,radius:Math.hypot($*.62,U*1.38),scale:(.88+.24*Fo(C+201))*Math.min(1.21,.56+$*.036),batch:nt,data:st})}}return{blocks:Array.from(p.values()),omitted:b}}var Ws=[22,50,87,195];function il(n,s,r){let o=n/(s*(r?.74:1));for(let i=0;i<Ws.length;i++){let f=o/Ws[i];if(f<=.946)return i;if(f<1.054)return i+(f-.946)/.108}return Ws.length}function al(n,s,r,o,i,f){let h=[],v=0;function p(k,I,z){let _=k*Zn+(k===4?I.batch-I.batch%Ce:I.batch);(h[_]??=[]).push(I.data,z),v++}let[b,d,c]=s.eye,y=f&&c<110;for(let k of n.blocks){let{x:I,y:z,low:_,high:T,rows:S}=k;if(i){let C=1.42*i.span+165;if(Math.abs(I-i.centre[0])>C||Math.abs(z-i.centre[1])>C)continue}else if(!Number.isFinite(r(s,I,z,(_+T)*.5,Math.hypot(65,(T-_)*.5))))continue;for(let C of S){if(!i&&!Number.isFinite(r(s,C.x,C.y,C.z,C.radius)))continue;let D=Math.sqrt((b-C.x)**2+(d-C.y)**2+(c-C.z)**2);if(!i&&y&&D>780)continue;let O=il(D,C.scale,o);if(i)p(Math.max(i.span>490?4:2,Math.round(O)),C,1);else{let G=Math.floor(O),W=1-(O-G);p(G,C,W),W<1&&p(G+1,C,-W)}}}let u=new Float32Array(v*fo),g=[],A=0;for(let k=0;k<h.length;k++){if(!h[k])continue;let I=h[k];g.push({index:k,first:A,count:I.length/2});for(let z=0;z<I.length;z+=2){let _=A++*fo;u.set(I[z],_),u[_+fo-1]=I[z+1]}}return{ranges:g,packed:u}}var Oi=`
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
}`,ji=`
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
`,cl=`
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
}`,Jn=class{constructor(s,r,o,i){let{header:f,lens:h,air:v,shadowLight:p}=i;this.gl=s,this.compact=o,this.meshes=new Map,this.stems=new Map;try{this.main=new r(s,f+h+Oi,f+h+v+p+io+ji+cl),this.shadow=new r(s,f+`#define SHADOW
`+h+Oi,f+ji+"void main(){surfaceColour();}"),this.sprays=Ni(s,o),this.instances=s.createBuffer()}catch(b){throw this.dispose(),b}}mesh(s){if(this.meshes.has(s))return this.meshes.get(s);let r=this.gl,o=s%Zn;this.stems.has(o)||this.stems.set(o,So(Ks[Math.floor(o/Ce)],o%Ce));let i=this.stems.get(o),{data:f,indices:h}=Kn(i,Math.floor(s/Zn)),v=r.createVertexArray(),p=r.createBuffer(),b=r.createBuffer();r.bindVertexArray(v),r.bindBuffer(r.ARRAY_BUFFER,p),r.bufferData(r.ARRAY_BUFFER,f,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,b),r.bufferData(r.ELEMENT_ARRAY_BUFFER,h,r.STATIC_DRAW);for(let c=0;c<8;c++)r.enableVertexAttribArray(c);r.vertexAttribPointer(0,3,r.FLOAT,!1,28,0),r.vertexAttribPointer(1,4,r.BYTE,!0,28,12),r.vertexAttribPointer(2,2,r.FLOAT,!1,28,16),r.vertexAttribPointer(3,2,r.UNSIGNED_BYTE,!1,28,24);for(let c=4;c<8;c++)r.vertexAttribDivisor(c,1);let d={vao:v,points:p,elements:b,count:h.length};return this.meshes.set(s,d),d}draw(s,r,o,i,{shadow:f=!1,picking:h=!1,moving:v=!1,selected:p=0,pixel:b}={}){let d=this.gl,c=f?this.shadow:this.main,y=h?o.trees:al(s,r,i,this.compact,f?o:null,v);if(!f&&!h&&(o.trees=y,y.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!y?.packed.length)return!1;c.use(r,o.centre,o.span),f||(o.street.bind(c),c.sampler("shade",3,o.shadows.depth),d.uniform1i(c.at("picking"),Number(h)),d.uniform1i(c.at("selected"),p),h&&d.uniform2fv(c.at("pickPixel"),b),d.uniform1f(c.at("clockTime"),y.time)),d.activeTexture(d.TEXTURE10),d.bindTexture(d.TEXTURE_2D_ARRAY,this.sprays),d.uniform1i(c.at("sprays"),10),d.bindBuffer(d.ARRAY_BUFFER,this.instances),d.bufferData(d.ARRAY_BUFFER,y.packed,d.STREAM_DRAW);for(let{index:u,first:g,count:A}of y.ranges){let{vao:k,count:I}=this.mesh(u);d.bindVertexArray(k),d.bindBuffer(d.ARRAY_BUFFER,this.instances);for(let z=0;z<3;z++)d.vertexAttribPointer(4+z,4,d.FLOAT,!1,4*fo,g*fo*4+z*16);d.vertexAttribPointer(7,1,d.FLOAT,!1,4*fo,g*fo*4+48),d.drawElementsInstanced(d.TRIANGLES,I,d.UNSIGNED_SHORT,0,A)}return d.bindVertexArray(null),y.ranges[0].index<Zn&&!!y.time}dispose(){let s=this.gl;for(let{vao:r,points:o,elements:i}of this.meshes.values())s.deleteVertexArray(r),s.deleteBuffer(o),s.deleteBuffer(i);this.meshes.clear(),this.stems.clear(),this.main&&s.deleteProgram(this.main.program),this.shadow&&s.deleteProgram(this.shadow.program),this.sprays&&s.deleteTexture(this.sprays),this.instances&&s.deleteBuffer(this.instances)}};function Qn(n,s){let r=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0],i=n.length/7;for(let b=0;b<n.length;b+=7)for(let d=0;d<3;d++)r[d]=Math.min(r[d],n[b+d]),o[d]=Math.max(o[d],n[b+d]);let f=o.map((b,d)=>b-r[d]),h=Math.max(...f),v=new Float32Array(n.length+42);v.set(n);for(let b=0;b<n.length;b+=7)for(let d=0;d<3;d++)v[b+d]=(2*v[b+d]-r[d]-o[d])/h;let p=n.length;for(let[b,d]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])v.set([b,d,-f[2]/h-.002,0,0,0,-1],p),p+=7;return{vertices:v,count:i,angle:s}}function $i(n,s){let[r,,o,i,f]=Ie.get(n),h=So(r,Math.floor(Fo(s)*Ce)),{data:v,indices:p}=Kn(h,0),b=new Uint8Array(v.buffer),d=[],c=co(s+4127),y=h.narrow?[.77,.74,.69]:[.362,.299,.238];for(let A of p){if(b[28*A+24]>=2)continue;let k=7*A,I=Math.max(-.025,v[k+2]),z=b[28*A+25]/192;d.push(v[k],v[k+1],I,y[0]*z,y[1]*z,y[2]*z,.02)}let u=h.pine||h.spruce,g=u?6:5;for(let{p:A,sprays:k}of h.shoots)for(let{forward:I,across:z,bend:_,gain:T}of k){let S=(O,G,W=0)=>{let j=A.map((V,B)=>V+I[B]*O+z[B]*G);return j[2]=Math.max(.05,j[2]+W-_*O*O),j},C=(O,G)=>d.push(...O,o*G,i*G,f*G,.015),D=T*(.63+.49*A[2]/h.h+.17*Math.hypot(A[0],A[1])/h.r);C(S(0,-.021),.52),C(S(0,.021),.52),C(S(1,0),.81);for(let O=0;O<2*g;O++){let G=.08+O*.74/(2*g),j=(O%2===0?1:-1)*(u?.56:.78)*(.67+.46*c())*Math.sin(.66+2.42*G),V=u?.071:h.droop?.09:.123,B=G+(u?.074:.116),U=(c()-.53)*.23,$=S(G,0),tt=S(B-V,j*.52,U),nt=S(B+V,j*.52,U+.062),K=S(B+.126,j,U+.025),rt=D*(.68+.43*c());C($,rt*.8),C(tt,rt),C(nt,rt*.96),C(tt,rt),C(nt,rt*.96),C(K,rt*1.24)}}return Qn(d,24)}var es=[628,-492,316,440],Ve=2,Gi=n=>Math.max(0,Math.min(1,n));function Zs([n,s,r,o]){let i=document.createElement("canvas");i.width=r*Ve,i.height=o*Ve;let f=i.getContext("2d",{willReadFrequently:!0});return f.setTransform(Ve,0,0,Ve,-n*Ve,-s*Ve),f.lineJoin=f.lineCap="round",f}function Xi(n,s,r){let o=Zs(r);return o.drawImage(n,...s.origin,...s.grid.map(i=>(i-1)*s.cell)),o.getImageData(0,0,o.canvas.width,o.canvas.height).data}function Hi(n,s,r,o,i,f,h){let[v,p,b,d]=f,c=Zs(f),y=Zs(f),{plan:u,forms:g,meta:A}=n,k=s.positions;function I(j){c.beginPath();for(let[V,B]of j)c.lineTo(V,B)}let z={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let j of s.gardens)for(let[V,B]of u.gardens[j].plots)I(B),c.fillStyle=z[V]?`rgb(${z[V]},0,0)`:"blue",c.fill();for(let j of s.gardens)for(let[,V,B]of u.gardens[j].ways)I(B),c.globalCompositeOperation="destination-over",c.strokeStyle="lime",c.lineWidth=V+2.6,c.stroke(),c.globalCompositeOperation="source-over",c.strokeStyle="blue",c.lineWidth=V+.5,c.stroke();let _=new Map;for(let j=1;j<=A.count;j++){let V=j*16;if(r<k[V+11]||r>=k[V+15])continue;let B=k[V],U=k[V+1],$=o(j),tt=$[0],nt=g.get(tt);if(!nt||$[6]==="navigation"||tt==="reed")continue;let K=nt.radius*Math.max(k[V+4],k[V+5])+6;if(B+K<v||B-K>v+b||U+K<p||U-K>p+d)continue;if(["tree","garden","grove","avenue"].includes($[6])||["garden-lime","orchard-apple","garden-spruce"].includes(tt)){let pt=Math.max(.35,k[V+4]*.24);y.fillStyle="rgba(0,255,0,.62)",y.beginPath(),y.arc(B,U,3+pt,0,7),y.fill(),c.fillStyle="blue",c.beginPath(),c.arc(B,U,pt,0,7),c.fill();continue}if(!_.has(tt)){let pt=1/0,Tt=1/0,Mt=-1/0,Vt=-1/0,ht=nt.data;for(let $t=0;$t<ht.length;$t+=4)pt=Math.min(pt,ht[$t]),Tt=Math.min(Tt,ht[$t+1]),Mt=Math.max(Mt,ht[$t]),Vt=Math.max(Vt,ht[$t+1]);_.set(tt,[pt,Tt,Mt-pt,Vt-Tt])}let[rt,st,ot,at]=_.get(tt);if(ot*k[V+4]>80||at*k[V+5]>80){c.save(),c.translate(B,U),c.rotate(k[V+3]),c.fillStyle=c.strokeStyle="blue",c.lineWidth=.6;let pt=nt.data;for(let Tt=0;Tt<pt.length;Tt+=12){c.beginPath();for(let Mt=Tt;Mt<Tt+12;Mt+=4)c.lineTo(pt[Mt]*k[V+4],pt[Mt+1]*k[V+5]);c.closePath(),c.fill(),c.stroke()}c.restore();continue}let yt=(pt,Tt,Mt)=>{pt.save(),pt.translate(B,U),pt.rotate(k[V+3]),pt.fillStyle=Mt,pt.fillRect(rt*k[V+4]-Tt,st*k[V+5]-Tt,ot*k[V+4]+2*Tt,at*k[V+5]+2*Tt),pt.restore()};c.globalCompositeOperation="destination-over",yt(c,1.1,"lime"),c.globalCompositeOperation="source-over",yt(c,.28,"blue");let ut={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[tt];ut&&yt(y,5,`rgb(${ut},0,0)`)}let T=c.canvas.width,S=c.canvas.height,C=c.getImageData(0,0,T,S).data,D=y.getImageData(0,0,T,S).data,[O,G]=s.covers.map(j=>i.get(j)),W=j=>O[j]+(G[j]-O[j])*s.blend;return(j,V)=>{let B=Math.floor((j-v)*Ve),U=Math.floor((V-p)*Ve);if(B<0||B>=T||U<0||U>=S)return;let $=4*(B+U*T);if(C[$+2])return;let tt=h?.(j,V);if(tt==="sealed")return;let nt=s.surface.level(j,V);if(nt<.28)return;let K=Gi(1-nt/3),rt=D[$+1]/255,st=D[$]/255,ot=tt==="yard"?z.yard:C[$],at=C[$+1]/255,yt=W($+1)-W($);if(!ot&&(yt<4||W($)>145))return;let ut=.5+.24*Math.sin(.63*j+.26*V+Math.sin(V))+.17*Math.sin(1.43*V-.76*j)+.09*Math.cos(3*j+V),Tt=st?"waste":ot===120?"lawn":ot===40||ot===80?"garden":ot||at?"yard":K>.1?"bank":"meadow",[Mt,Vt,ht]=ll[Tt],$t=ht*(.18+.82*ut)*(1-.55*rt)*(1-.77*at)*(1-.94*st)*(ot?1:Gi(yt/14));return{type:Tt,density:$t,wet:K,wear:at,shade:rt,disturbed:st,low:Mt,high:Vt,patch:ut}}}var ll={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function Wi(n,s,r){let o=Math.imul(n,73856093)^Math.imul(s,19349663)^Math.imul(r,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function Js({grid:n,origin:s,cell:r},o,i,f){let h=(i-s[0])/r,v=(f-s[1])/r,p=Math.floor(h)+n[0]*Math.floor(v),b=h%1,d=v%1,c=y=>Math.max(0,o[p+y]);return c(0)*(1-Math.max(b,d))+c(n[0]+1)*Math.min(b,d)+c(b>d?1:n[0])*Math.abs(b-d)}var fl=`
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
}`,hl=`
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
}`;function dl(){let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d");for(let r=0;r<11;r++){let o=4+r*5.5,i=Wi(r,1,7)*29;s.beginPath(),s.moveTo(20+r*2,64),s.quadraticCurveTo(o,30,o,i),s.quadraticCurveTo(o+3,30,26+r*2,64),s.fill()}return n}var Qt=8;function ul(n,s){let r=1/0,o=1/0,i=-1/0,f=-1/0;for(let h=0;h<s*8;h+=8)r=Math.min(r,n[h]),i=Math.max(i,n[h]),o=Math.min(o,n[h+1]),f=Math.max(f,n[h+1]);return[r,o,i,f]}function pl([n,s,r,o],i,f,h){let v=Math.max(0,n-i,i-r),p=Math.max(0,s-f,f-o);return v*v+p*p<=(h+.01)**2}var ts=class{tiles=new Map;constructor(s,r,o,i,f,h){this.gl=s,this.program=r,this.habitat=i,this.meta=f,this.surface=h,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=o(s,dl())}tile(s,r){let o=s+","+r;if(this.tiles.has(o))return this.tiles.get(o);let i=this.gl,f=[],h=0,v=this.mobile?8:18;for(let y=0;y<v;y++){for(let u=0;u<Qt*Qt;u++){let g=s*Qt+u%Qt,A=r*Qt+Math.floor(u/Qt),k=G=>Wi(g,A,y*7+G),I=g+k(1),z=A+k(2),_=this.habitat(I,z);if(!_||k(3)>=_.density)continue;let T=Js(this.meta,this.surface.values,I,z);if(T<.22)continue;let S=_.type==="meadow"||_.type==="bank"||_.type==="waste",C=k(4),D=_.type==="bank"&&C<.55?7:S&&C<.018?6:S&&C<.16?5:C>.86?4:Math.floor(k(5)*4),O=_.low+(_.high-_.low)*(.54*_.patch+.46*k(6));f.push(I,z,T-.012,O,k(0),D,_.wet,_.disturbed)}y===(this.mobile?1:3)&&(h=f.length/8)}let p=i.createVertexArray(),b=i.createBuffer();i.bindVertexArray(p),i.bindBuffer(i.ARRAY_BUFFER,b),i.bufferData(i.ARRAY_BUFFER,new Float32Array(f),i.STATIC_DRAW);for(let y=0;y<2;y++)i.enableVertexAttribArray(y),i.vertexAttribPointer(y,4,i.FLOAT,!1,32,y*16),i.vertexAttribDivisor(y,1);let d=h?ul(f,h):null,c={vao:p,buffer:b,middle:h,bounds:d,count:f.length/8,tx:s,ty:r};return this.tiles.set(o,c),c}draw(s,r){let o=this.gl,i=this.program,[f,h]=this.ranges;i.use(s,r.centre,r.span),r.street.bind(i),i.sampler("shade",3,r.shadows.depth),i.sampler("blades",5,this.card),o.uniform1f(i.at("time"),performance.now()*.001),o.uniform2fv(i.at("ranges"),this.ranges);let[v,p]=s.eye,b=(c,y)=>Math.hypot((c+.5)*Qt-v,(y+.5)*Qt-p);for(let[c,y]of this.tiles)b(y.tx,y.ty)>h+18&&this.drop(c,y);let d=!1;for(let c=Math.floor((v-h)/Qt);c<=Math.floor((v+h)/Qt);c++)for(let y=Math.floor((p-h)/Qt);y<=Math.floor((p+h)/Qt);y++){let u=b(c,y);if(u>h+6)continue;let g=(c+.5)*Qt-v,A=(y+.5)*Qt-p,k=Math.abs(g*s.right[0]+A*s.right[1]),I=g*s.forward[0]+A*s.forward[1];if(Math.abs(s.forward[2])<.5&&k>s.horizontal*(I+12)+7)continue;let z=this.tile(c,y);z.count&&(o.bindVertexArray(z.vao),u<f+6&&(o.uniform1i(i.at("card"),0),o.drawArraysInstanced(o.TRIANGLES,0,this.mobile?108:180,z.count),d=!0),u>f*.68-6&&z.bounds&&pl(z.bounds,v,p,h)&&(o.uniform1i(i.at("card"),1),o.drawArraysInstanced(o.TRIANGLES,0,6,z.middle)))}return o.bindVertexArray(null),d}drop(s,r){this.gl.deleteBuffer(r.buffer),this.gl.deleteVertexArray(r.vao),this.tiles.delete(s)}dispose(){for(let[s,r]of this.tiles)this.drop(s,r);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function Yi(n,s,r,o,i){return new n(s,r+o+i+fl,r+hl)}var ce={from:1911,to:1912},Qi=n=>ce.from<=n&&n<ce.to;var ml={confidence:"A",sources:["plan11","archivePlan1913","sobor68"],note:"Открытая площадь перед западным входом. Контур работы ограничен фасадами, краями дворов и бровкой, точные границы покрытий неизвестны."},Ki={confidence:"B",sources:["plan11","archivePlan1913","prokudin"],note:"От колокольни к лицейскому двору. Граница уплотнённой земли приблизительна."},ln={confidence:"C",sources:["prokudin","pv663881","plan11"],note:"Группы низкой травы у края прохода и под кронами. Рисунок дернины условен."},bl={confidence:"B",sources:["yw165","sobor68","plan11"],note:"Слева от проезда на виде с запада видна полоса травы со следами прохода. По открытке определено соседство покрытий, граница и густота приблизительны."},Zi={confidence:"C",sources:["plan11","archivePlan1913"],note:"Переход к датированным посадкам и откосу по высотам атласа."},vl={confidence:"B",sources:["sobor67","sobor68","yw165","plan11"],note:"Колея на подходе к ансамблю. На втором снимке из галереи виден сухой проезд вдоль цепи. Ширина и изгиб условны."},$e={confidence:"C",sources:["sobor68","plan11","prokudin"],note:"Вытаптывание между проходами на плане и входами в модели. Точная трасса не установлена."},yl={square:0,court:1,bank:2,turf:3,worn:3,foot:4,sand:5,cart:6};function qt(n,s,r,o,i=0){return{id:n,cover:s,...ce,...r,priority:yl[s],points:o,width:i}}var fn=qt("sobornaya","square",ml,[[628,-262],[641,-245],[655,-220],[675,-215],[700,-226],[733,-229],[763,-248],[782,-269],[793,-284],[786,-297],[763,-295],[742,-337],[749,-364],[731,-366],[705,-359],[684,-344],[658,-336],[638,-315],[630,-292]]),tr=[fn,qt("west-yard","court",Ki,[[629,-270],[647,-279],[663,-301],[687,-316],[687,-346],[643,-325],[631,-300]]),qt("school-yard","court",Ki,[[679,-319],[700,-298],[722,-302],[755,-282],[759,-311],[734,-358],[716,-355],[684,-341]]),qt("volga","bank",Zi,[[694,-222],[751,-221],[798,-273],[795,-296],[770,-293],[757,-269],[743,-258],[725,-250]]),qt("kotorosl","bank",Zi,[[640,-311],[680,-332],[703,-340],[719,-351],[749,-354],[746,-370],[688,-358],[662,-344]]),qt("orchard","turf",ln,[[625,-262],[663,-213],[687,-216],[678,-237],[663,-250],[640,-254]]),qt("north-verge","turf",ln,[[670,-217],[699,-220],[733,-229],[746,-260],[723,-260],[698,-249],[686,-241]]),qt("west-verge","turf",ln,[[636,-272],[651,-270],[658,-278],[671,-298],[679,-332],[654,-330],[640,-309]]),qt("carriage-verge","worn",bl,[[632,-258],[641,-247],[653,-245],[664,-248],[677,-261],[672,-264],[677,-272],[679,-283],[659,-275],[644,-266]]),qt("belfry-verge","turf",ln,[[676,-326],[690,-321],[704,-315],[718,-325],[715,-346],[702,-349],[680,-338]]),qt("lime-verge","turf",ln,[[700,-346],[706,-333],[715,-332],[719,-327],[726,-323],[729,-313],[739,-326],[729,-352],[719,-357]]),qt("through","foot",$e,[[657,-222],[666,-230],[676,-246],[680,-258],[681,-264.8],[681.7,-270.7],[684.6,-281],[688.3,-293],[688.7,-299],[687.8,-306.1]],2.45),qt("cathedral","foot",$e,[[634,-244],[649,-250],[661,-255.6],[681,-264.8],[693,-270],[705.3,-275.7]],3.25),qt("carriage","cart",vl,[[624,-260],[642,-268.4],[655,-274.1],[667,-280.4],[677,-286.8],[682.8,-292],[686.3,-297.6],[687.8,-306.1]],4.95),qt("crossing","sand",$e,[[682.8,-292],[690,-293.4],[697.5,-295.7],[704,-301],[710.2,-309.5],[718,-319]],3.05),qt("close","foot",$e,[[695,-271],[697,-279],[699,-289],[697.5,-295.7]],1.95),qt("school","sand",$e,[[718,-319],[717.3,-324],[717.7,-329.2],[718.7,-335.8],[720.8,-343],[720.5,-347.6],[720.9,-350.4],[722.7,-352.25],[727.2,-355.1],[736.6,-360.9],[742.55,-362],[748,-362]],3.65),qt("south","foot",$e,[[678,-341],[689,-337],[700,-337.4],[712,-339.5],[720.8,-343]],1.55),qt("bypass","foot",$e,[[710.2,-309.5],[716.4,-308.7],[724.4,-311],[733,-314]],1.65),qt("riverside","foot",$e,[[681,-264.8],[691,-258.9],[703,-254],[713,-253.5],[731,-259],[741,-268],[746.2,-278],[746,-288],[747.35,-294.47]],2.1)],Qs={confidence:"B",sources:["sobor67","sobor68","yw165"],note:"На видах с площади различимы провисающие цепи. Количество столбиков, шаг и разрыв прохода условны."},Ji={confidence:"B",sources:["pv209403","pv663881","prokudin"],note:"Светлые столбики вдоль портика. Разрыв у входа и расстояния приблизительны. Цепь не показана."},er=[{id:"chain-road",...ce,...Qs,a:[641,-262.86],b:[676.5,-281.66],spans:10,linked:!0},{id:"chain-north",...ce,...Qs,a:[663,-244],b:[678.3,-260.2],spans:6,linked:!0},{id:"chain-south",...ce,...Qs,a:[685.2,-269.6],b:[694.4,-286.5],spans:5,linked:!0},{id:"portico-south",...ce,...Ji,a:[732.98,-322.05],b:[740.45,-310.15],spans:6,linked:!1},{id:"portico-north",...ce,...Ji,a:[743.05,-306.03],b:[749.48,-295.8],spans:5,linked:!1}],or={id:"pendant",...ce,confidence:"B",sources:["sobor68","yw165"],at:[694.9,-290.1],note:"Подвес на изогнутом кронштейне между собором и колокольней. Высота, источник света и положение условны."},os={id:"west-door",...ce,confidence:"B",sources:["sobor67","sobor68","yw165"],at:[705.25,-275.65],angle:-.432,note:"На четвёртом снимке из галереи видны ступени, двустворчатая дверь и козырёк на двух стойках. Размеры и рисунок отделки приблизительны."},ta=["sobornaya","От лицея к Успенскому собору",721.78,-345.88,.08,-.75],ea=[...new Set([...tr,...er,or,os].flatMap(n=>n.sources))];var He=[620,-370,176,160],[hn,ho,oa,sr]=He,Ot=2.5,gl=Math.SQRT1_2/Ot,Kt=oa*Ot,uo=sr*Ot,Ge=Kt*uo,rr=n=>Math.min(1,Math.max(0,n)),Io=n=>{let s=rr(n);return s*s*(3-2*s)},ns=n=>Math.round(255*rr(n));function po(n,s){let r=Math.floor((n-hn)*Ot),o=Math.floor((s-ho)*Ot);return r<0||o<0||r>=Kt||o>=uo?-1:r+o*Kt}function nr(n,s,r,o=!1){let i=1/0,f=!1,h=n[o?n.length-1:0],v=h[0],p=h[1];for(let b=o?0:1;b<n.length;b++){let d=n[b][0],c=n[b][1],y=d-v,u=c-p,g=rr(((s-v)*y+(r-p)*u)/(y*y+u*u||1)),A=s-v-y*g,k=r-p-u*g;i=Math.min(i,A*A+k*k),o&&p>r!=c>r&&s<v+(r-p)*y/u&&(f=!f),v=d,p=c}return Math.sqrt(i)*(o&&!f?-1:1)}function ss(n,s,r){let o=oa,i=0,f=sr,h=0;for(let[c,y]of n)o=Math.min(o,c-hn-s),i=Math.max(i,c-hn+s),f=Math.min(f,y-ho-s),h=Math.max(h,y-ho+s);let v=Math.max(0,Math.floor(o*Ot)),p=Math.min(Kt,Math.ceil(i*Ot)),b=Math.max(0,Math.floor(f*Ot)),d=Math.min(uo,Math.ceil(h*Ot));for(let c=b;c<d;c++)for(let y=v;y<p;y++)r(y+c*Kt,hn+(y+.5)/Ot,ho+(c+.5)/Ot)}function xl(n){let s=new Float32Array(Ge).fill(10),r=[];for(let o of n){if(o.length<3)continue;let i=sr,f=0;for(let[,h]of o)i=Math.min(i,h-ho),f=Math.max(f,h-ho);for(let h=Math.max(0,Math.floor(i*Ot));h<Math.min(uo,Math.ceil(f*Ot));h++){r.length=0;let v=ho+(h+.5)/Ot,[p,b]=o[o.length-1];for(let[d,c]of o)b>v!=c>v&&r.push((p+(d-p)*(v-b)/(c-b)-hn)*Ot),p=d,b=c;r.sort((d,c)=>d-c);for(let d=1;d<r.length;d+=2){let c=Math.max(0,Math.floor(r[d-1])),y=Math.min(Kt,Math.ceil(r[d]));y>c&&s.fill(0,h*Kt+c,h*Kt+y)}}}for(let o of[1,-1]){let i=o*Kt;for(let f=1;f<uo;f++){let h=o===1?f*Kt:Ge-1-f*Kt;for(let v=0;v<Kt;v++){let p=h+v*o,b=Math.min(s[p],s[p-i]+1/Ot);v>0&&(b=Math.min(b,s[p-o]+1/Ot,s[p-i-o]+Math.SQRT2/Ot)),v+1<Kt&&(b=Math.min(b,s[p-i+o]+Math.SQRT2/Ot)),s[p]=b}}}return s}var Xe=1,wl=2;function na(n,s){let r=new Uint8Array(Ge*4),o=new Uint8Array(Ge),i=new Uint8Array(Ge),f=new Float32Array(Ge),h=xl(n.walls);ss(fn.points,0,(c,y,u)=>{let g=nr(fn.points,y,u,!0);if(g<=0||(n.level(y,u)??0)<.35)return;let A=4*c;f[c]=.46*Math.sin(y*1.03-u*.69)+.32*Math.sin(u*1.7+y*.72)+.22*Math.cos(y*3.1+u*2.7),r[A+1]=ns(.28+.047*f[c]),r[A+2]=255,r[A+3]=Math.round(128*Io(g/8))});function v(c,y,u){r[c]=Math.round(r[c]+(y-r[c])*u)}function p(c){let{points:y,cover:u}=c;ss(y,0,(g,A,k)=>{let I=g*4;if(!r[I+3])return;let z=nr(y,A,k,!0),_=Io((z+1.23*f[g])/(u==="bank"?6:3));u==="court"?v(I+1,110,_):v(I,ns((u==="bank"?.94:u==="worn"?.58:.8)+.15*f[g]),_)})}function b({points:c,width:y},u){let g=y*.5;ss(c,g+1.7,(A,k,I)=>{let z=A*4;if(!r[z+3])return;let _=nr(c,k,I),T=g-_,S=Io(.49+T*.71+.345*f[A]);if(u==="verge"){v(z,204,S);return}T>=-gl&&(i[A]=Xe),v(z,0,Math.max(S,Io(.68+T*1.6)));let C=(u==="sand"?228:u==="foot"?189:158)+f[A]*13;v(z+1,C,S),u==="cart"&&(r[z+2]=ns(_/2.5))})}for(let c of[...tr].sort((y,u)=>y.priority-u.priority)){if(c===fn)continue;let{cover:y}=c;y==="cart"||y==="foot"||y==="sand"?b(c,y):p(c)}for(let c of n.verge)b(c,"verge");for(let c of n.ways)b(c,"sand");function d([c,y,u],g){let A=g?3.5+u:1.05+u;ss([[c,y]],A,(k,I,z)=>{let _=Math.hypot(c-I,y-z)-u,T=k*4;if(!(_>A||!r[T+3])){if(g){let S=Io(1-_/3.5);o[k]=Math.max(o[k],ns(S)),r[T]=Math.round(r[T]*(1-S*.68)),r[T+1]=Math.round(r[T+1]*(1-S*.67)),_<.62&&(i[k]|=wl)}else _<.28&&(i[k]|=Xe);h[k]=Math.min(h[k],Math.max(0,_)*(g?.83:1.86))}})}for(let c=0;c<Ge;c++)h[c]<.51&&(i[c]=Xe);for(let c of n.stems)d(c,!0);for(let c of s)d(c,!1);for(let c=0;c<Ge;c++){let y=c*4;if(!r[y+3]){i[c]=Xe;continue}let u=h[c];u<2.1&&(r[y]=Math.round(r[y]*Io(u/.93)),r[y+3]===128&&(r[y+3]+=Math.round(127*Math.exp(-u*1.97))))}return{data:r,shelter:o,blocked:i}}function sa(n,s){let r=n.createTexture();if(!r)throw new Error("Surface texture unavailable");return n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Kt,uo,0,n.RGBA,n.UNSIGNED_BYTE,s.data),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}var Ml=`
uniform highp sampler2D squareMap;
const vec4 squareBounds=vec4(${He.join(",")});
vec4 squareSample(vec2 p){
  vec2 q=(p-squareBounds.xy)/squareBounds.zw;
  if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))return vec4(0.);
  return textureLod(squareMap,q,0.);
}
`,ra=Ml+`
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
`;var Et={matte:0,iron:1,glass:2,blade:3,wood:4},lr=10,ir=([n,s,r],[o,i,f])=>[n-o,s-i,r-f],ar=([n,s,r],[o,i,f])=>[s*f-r*i,r*o-n*f,n*i-s*o],cr=n=>{let s=Math.hypot(...n)||1;return[n[0]/s,n[1]/s,n[2]/s]};function Ut(n,s){return[n[0]*s,n[1]*s,n[2]*s]}var Ht=class{vertices=[];get data(){return new Float32Array(this.vertices)}triangle(s,r,o,i,f=Et.matte,h=i){let v=cr(ar(ir(r,s),ir(o,s)));this.vertices.push(...s,...v,...i,f,...r,...v,...i,f,...o,...v,...h,f)}quad(s,r,o,i,f,h){this.triangle(s,r,o,f,h),this.triangle(s,o,i,f,h)}box(s,r,o,i){let f=h=>[s[0]+((h&1)-.5)*r[0],s[1]+((h>>1&1)-.5)*r[1],s[2]+((h>>2&1)-.5)*r[2]];for(let[h,v,p,b]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6]])this.quad(f(h),f(v),f(p),f(b),o,i)}tube(s,r,o,i,f,h=Et.matte,v=8){let p=cr(ir(r,s)),b=cr(ar(Math.abs(p[2])>.94?[0,1,0]:[0,0,1],p)),d=ar(p,b),c=(y,u,g)=>{let A=(g+.5)*2*Math.PI/v,k=u*Math.cos(A),I=u*Math.sin(A);return[y[0]+k*b[0]+I*d[0],y[1]+k*b[1]+I*d[1],y[2]+k*b[2]+I*d[2]]};for(let y=0;y<v;y++){let u=c(s,o,y),g=c(s,o,y+1),A=c(r,i,y+1),k=c(r,i,y);o>0&&this.triangle(u,g,A,f,h),i>0&&this.triangle(u,A,k,f,h)}}turn(s,r,o,i=10){for(let f=1;f<o.length;f++){let[h,v]=o[f-1],[p,b,d,c]=o[f];this.tube([s,r,h],[s,r,p],v,b,d,c,i)}}};var Ct=[.135,.151,.143],Lt=[.269,.246,.193],le=[.727,.687,.589],ia=[.804,.772,.673],mo=[.232,.155,.106],{wood:zo,glass:rs}=Et,mt=Et.iron,is=.815,Po={reach:.92,level:5.15,angle:1.139};function fr(n){let s=new Ht;if(!n)return s.turn(0,0,[[-.14,.161,le],[.9,.13,le],[.965,0,Ct]],6),s;s.turn(0,0,[[-.14,.175,le],[.085,.175,Ut(le,.6)],[.124,.16,le],[.16,.158,Ut(le,.86)],[.187,.142,ia],[.763,.137,le],[.773,.14,Lt,mt],[.86,.14,Ct,mt],[.87,.137,Lt,mt],[.92,.137,ia],[.938,.149,Ct,mt],[.971,.149,Lt,mt],[1.016,.057,Ct,mt],[1.029,0,Lt,mt]],8);for(let r of[-1,1])s.tube([r*.11,0,is],[r*.175,0,is],.029,.025,Ct,mt,6);return s}function aa(){let n=new Ht,s=(r,o)=>{let i=r*Math.PI/6,f=o*Math.PI/2+.785,h=.0096*Math.cos(f);return[(.064+h)*Math.cos(i),.0096*Math.sin(f),(.03+h)*Math.sin(i)]};for(let r=0;r<12;r++)for(let o=0;o<4;o++)n.quad(s(r,o),s(r,o+1),s(r+1,o+1),s(r+1,o),Ct,mt);return n}function ca(){let n=new Ht;return n.tube([-.51,0,0],[.51,0,0],.017,.017,Ct,mt,5),n}function la(){let n=new Ht;n.turn(0,0,[[-.18,.18,Ct],[.14,.18,Ct],[.21,.12,Lt],[.65,.105,Ct],[.71,.077,Lt],[2.95,.048,Ct],[3.22,.164,Ct]]),n.turn(0,0,[[3.19,.25,Ct],[3.25,.25,Lt],[3.68,.301,[.695,.72,.69],rs],[3.692,.347,Ct],[3.742,.34,Lt],[3.938,.076,Ct],[4.032,0,Lt]],4);for(let s of[-1,1])for(let r of[-1,1])n.tube([.175*s,.175*r,3.239],[.217*s,.217*r,3.68],.022,.025,Ct,mt,4);return n}function hr(n){let s=new Ht;s.turn(0,0,[[-.19,.166,mo],[.13,.16,Ct,mt],[.23,.116,Lt,mt],[5.7,.079,mo,zo],[5.82,.095,Ct,mt],[5.85,0,Lt,mt]],n?10:6);let r=Po.reach,o=[[-.29,0,5.62],[.04,0,5.67],[.29,0,5.95],[.61,0,6.052],[.8,0,6.009],[r,0,5.89],[r,0,5.49]],i=(h,v)=>{for(let p=1;p<h.length;p++)s.tube(h[p-1],h[p],v,v,Ct,mt,6)};if(i(o,.029),n){i([[0,0,5.17],[.24,0,5.61],[.51,0,5.81],[.91,0,5.83]],.018),i([[-.05,0,5.62],[-.19,0,5.88],[-.32,0,5.92],[-.39,0,5.83],[-.33,0,5.75],[-.26,0,5.79]],.021);for(let h of[.48,.63,2.1,5.13,5.64])s.tube([0,0,h],[0,0,h+.073],.135-h*.007,.135-h*.007,Ct,mt,10)}let f=[.71,.737,.69];return s.turn(r,0,[[4.91,0,Ct],[4.964,.088,Lt,mt],[5.044,.182,f,rs],[5.171,.206,f,rs],[5.271,.157,f,rs],[5.288,.237,Ct,mt],[5.326,.24,Lt,mt],[5.379,.115,Ct,mt],[5.485,.09,Ct,mt],[5.516,0,Lt,mt]],n?12:6),s}function kl(n,s){let f=[.74,.695,.566],h=[.225,.231,.229],v=(p,b)=>{let d=p/8,c=Math.max(0,1-d*d*13);return[b,1.527*d,4.12+.032+.39*(1-d*d)+.19*c-.08*(-1.128-b)]};n.box([-1.128,0,4.12],[.103,3.292,.102],f,mt);for(let p=-8;p<8;p++){let b=v(p,-1.128),d=v(p+1,-1.128);n.quad(b,v(p,0),v(p+1,0),d,h,mt),n.tube(b,d,.043,.043,f,mt,6),s&&p%3===0&&n.tube(b,v(p,0),.015,.015,Lt,mt,4)}for(let p of[-1,1]){let b=p*1.29;if(n.box([-.55,b,4.12],[1.1,.106,.094],Lt,mt),n.box([-1.034,b,.633],[.214,.214,.59],le),n.tube([-1.034,b,.9],[-1.034,b,4.12],.07,.054,f,mt,8),n.tube([-1.034,b,3.54],[-1.034,.66*b,4.12],.028,.028,f,mt,6),n.tube([-1.034,b,3.54],[-.63,b,4.12],.028,.028,Lt,mt,6),!!s){for(let d of[.95,1.121,1.669,1.837,3.661,4.039])n.turn(-1.034,b,[[d-.058,.059,Lt],[d,.112,Lt,mt],[d+.038,.106,f,mt],[d+.075,.052,Lt,mt]],8);for(let[d,c,y]of[[.149,4.368,.122],[.436,4.297,.089],[1.139,3.933,.107]]){let u=g=>{let A=g*Math.PI/6,k=y*(1.385-.069*g);return[-1.128,p*(d+k*Math.sin(A)),c-k*Math.cos(A)]};for(let g=0;g<15;g++)n.tube(u(g),u(g+1),.019,.019,f,mt,4)}n.tube([-1.128,0,4.12],[-1.128,p*.398,4.47],.025,.025,f,mt,5),n.tube([-1.128,p*.42,4.14],[-1.128,p*1.1,4.332],.02,.02,f,mt,5)}}if(s){for(let p=-10;p<=10;p++)n.tube([-1.128,p*.115,4.084],[-1.128,p*.115,3.971],.043,.01,f,mt,4);n.turn(-1.128,0,[[4.68,.061,Lt],[4.776,.077,f,mt],[4.887,0,f,mt]],8)}}function dr(n){let s=new Ht;for(let r=0;r<3;r++){let o=1.38-.18*r,i=3.37-.19*r,f=.137*r;s.box([-.5*o,0,f+.03],[o+.2,i,.166],Ut(le,.81+r*.061)),s.box([-.5*o-.046,0,f+.116],[o+.15,i+.04,.034],le)}s.box([-.194,0,1.786],[.298,2.2,2.82],Ut(mo,.57),zo),s.box([-.275,0,3.251],[.316,2.378,.201],Ut(le,.77));for(let r of[-1,1]){let o=r*1.134;s.box([-.237,o,1.785],[.346,.224,2.81],Ut(le,.9));let i=r*.508;if(s.box([-.371,i,1.765],[.055,.979,2.705],Ut(mo,1.31),zo),!n)continue;for(let[h,v]of[[.871,.551],[1.442,.363],[2.192,.909],[2.873,.275]])s.box([-.406,i,h],[.031,.779,v],Ut(mo,.79),zo),s.box([-.421,i,h],[.031,.715,v-.061],Ut(mo,1.6),zo),s.box([-.441,i,h],[.031,.602,v-.141],Ut(mo,1.23),zo);let f=[.689,.512,.266];for(let h of[1.374,1.588])s.tube([-.403,r*.092,h],[-.518,r*.092,h],.038,.033,f,mt);s.tube([-.518,r*.092,1.35],[-.518,r*.092,1.613],.026,.026,f,mt)}return kl(s,n),s}function We(n,s,r=[1,1,1],o=1,i=0){return{point:n,yaw:s,size:r,tint:o,pitch:i}}function Al(n,s,r){let o=s[0]-n[0],i=s[1]-n[1],f=Math.hypot(o,i),h=Math.min(.48,.122*f),v=b=>[n[0]+b*o,n[1]+b*i,n[2]+is+(s[2]-n[2])*b-4*h*b*(1-b)];function p(b,d){let c=[];for(let y=0;y<b;y++){let u=(y+.5)/b,g=(s[2]-n[2]+4*h*(2*u-1))/b,A=Math.atan2(g,f/b),k=Math.hypot(f/b,g),I=d?k/.102:k;c.push(We(v(u),r,[I,1,1],d&&y%2?-1:1,A))}return c}return{centre:v(.5),links:p(Math.round(f/.102),!0),line:p(10,!1)}}function as(n,[s,r]){let o=n(s,r);if(o===null||!Number.isFinite(o)||o<.35)throw new Error("Unsupported square fixture");return[s,r,o]}function fa(n,s=!1){let r=[],o=[],i=[],f=[];for(let{a:T,b:S,spans:C,linked:D}of er){let O=Math.atan2(S[1]-T[1],S[0]-T[0]),G;for(let W=0;W<=C;W++){let j=T[0]+(S[0]-T[0])*W/C,V=T[1]+(S[1]-T[1])*W/C,B=as(n,[j,V]),U=D?1:.73;i.push(We(B,O,[U,U,U],.91+.12*(W*7%11)/10)),D&&G&&f.push(Al(G,B,O)),G=B,o.push([j,V,.17*U]),D||r.push({host:"school",edge:[j,V,j,V,.16*U]})}D&&r.push({host:"cathedral",edge:[...T,...S,.16]})}let h=We(as(n,or.at),Po.angle),[v,p,b]=h.point;r.push({host:"tower",edge:[v,p,v,p,.16]}),o.push([v,p,.18]);let d={type:"pendant",x:v+Po.reach*Math.cos(h.yaw),y:p+Po.reach*Math.sin(h.yaw),z:b+Po.level},c=We(as(n,os.at),os.angle),y=Math.cos(c.yaw),u=Math.sin(c.yaw),g=(T,S)=>[c.point[0]-S*y-T*u,c.point[1]-S*u+T*y],A=[g(-1.72,0),g(-1.72,1.48),g(1.72,1.48),g(1.72,0)],k=1.48/2;r.push({host:"cathedral",edge:[...g(-1.72+k,k),...g(1.72-k,k),k]});let[I,z]=sn.lamp,_=s?We(as(n,[I,z]),.33):void 0;return _&&(o.push([I,z,.18]),r.push({host:"school",edge:[I,z,I,z,.15]})),{posts:i,spans:f,pole:h,portal:c,steps:A,emitter:d,feet:o,barriers:r,lamp:_}}var _o=[.157,.19,.075],ur=[.343,.415,.176],cs=[.644,.561,.307],dn=[.245,.175,.113];function ls(n,s=!1){let r=new Ht;for(let o=0;o<(n?11:5);o++){let i=o*2.39996,f=Math.cos(i),h=Math.sin(i),v=.17+.072*(o%6),p=1.04-.105*(o%5),b=(o%3===0?.034:.02)*(n?1:1.66),d=(T,S,C)=>[f*T-h*C,h*T+f*C,S],c=d(.025,-.056,-b),y=d(.025,-.056,b),u=d(v,p,0),g=Ut(o%7===5?cs:ur,1+o%4*.105);if(!n){r.triangle(c,y,u,_o,Et.blade,g);continue}let A=p*(o%3===0?.74:.55),k=.77*b,I=d(v*.35,A,k),z=d(v*.35,A,-k),_=Ut(g,.8);r.triangle(c,y,I,_o,Et.blade,_),r.triangle(I,z,c,_,Et.blade,_o),r.triangle(z,I,u,_,Et.blade,g);for(let T of[-1,1]){let S=T*.238+.056*Math.sin(o*12),C=[S,-.26,0],D=[S,.27,0],O=T<0?C:D;r.triangle([O[0]+f*b,O[1]+h*b,-.04],[O[0]-f*b,O[1]-h*b,-.04],[O[0]-h*.31,O[1]+f*.24,p*(.39+.22*(o%3))],_o,Et.blade,Ut(g,.93))}}if(s)for(let o of[-1,1]){let i=[o*.17,.07,1.12],f=[o*.22,.086,1.34];r.triangle([-.014,0,0],[.014,0,0],i,_o,Et.blade,cs),r.triangle([i[0]-.025,.07,1.07],[i[0]+.025,.07,1.07],f,cs,Et.blade),r.triangle([i[0],.05,1.08],[i[0],.1,1.08],f,cs,Et.blade)}return r}function ha(){let n=new Ht;for(let s=0;s<6;s++){let r=Math.sin(2.4*s),o=Math.cos(2.4*s),i=.56+.12*(s%4),f=[0,0,-.08],h=[.6*i*o,.6*i*r,.49],v=[i*o,i*r,.38+s*.095];for(let p of[-1,1]){let b=[h[0]+.138*r*p,h[1]-.138*o*p,.56];n.triangle(f,b,h,_o,Et.blade,ur),n.triangle(b,v,h,[.323,.43,.183],Et.blade,ur)}}return n}function da(){let n=new Ht,s=[.53,.357,.159],r=[-.55,0,.085],o=[-.14,0,.056],i=[.47,.05,.164];for(let f of[-1,1]){let h=[-.093,f*.236,.118+f*.044];n.triangle(r,o,h,dn,Et.matte,s),n.triangle(o,h,i,s,Et.matte,Ut(s,.76))}return n.triangle([-.734,0,0],[-.43,-.03,.099],[-.43,.03,.099],dn),n}function ua(){let n=new Ht;return n.tube([-.56,0,.015],[.09,0,.027],.037,.021,dn,Et.wood,4),n.tube([.09,0,.027],[.48,.088,.015],.021,.009,dn,Et.wood,4),n.tube([.07,0,.024],[.27,-.11,.018],.02,.007,dn,Et.wood,4),n}function pa(){let n=new Ht,s=[.354,.274,.197],r=[[0,0,.117,.164,.174],[.157,.017,.024,.121,.136],[.32,.046,-.016,.087,.09],[.43,.017,-.014,.078,.073],[.586,-.056,-.027,.058,.044],[.745,-.047,-.019,.044,.048],[.858,.008,-.022,.032,.029],[1,.025,-.046,.018,.019]].map(([o,i,f,h,v])=>Array.from({length:7},(p,b)=>{let d=Math.PI*b/6;return[o,i-h*Math.cos(d),f+v*Math.sin(d)]}));for(let o=1;o<r.length;o++)for(let i=1;i<r[o].length;i++){let f=r[o-1],h=r[o];n.quad(f[i-1],h[i-1],h[i],f[i],Ut(s,.83+.17*Math.sin(i*1.95+o*.48)),Et.wood)}return n.tube([.36,.017,-.012],[.564,.138,-.02],.053,.032,s,Et.wood,6),n.tube([.55,.13,-.02],[.7,.215,-.04],.035,.013,s,Et.wood,6),n}function ma(){let n=new Ht,s=[.487,.436,.371],r=(o,i)=>{let f=o%6,h=Math.PI*f/3,v=i?.331:.524;return[Math.cos(h)*v+(i?.06:0),Math.sin(h)*v,i?.159+.063*(f%3):-.16]};for(let o=0;o<6;o++){let i=r(o,!1),f=r(o+1,!1),h=r(o+1,!0),v=r(o,!0),p=Ut(s,.92+.09*(o%3));n.triangle(i,f,h,Ut(s,.48),Et.matte,p),n.triangle(h,v,i,p,Et.matte,Ut(s,.48)),n.triangle(v,h,[.06,0,.294],p)}return n}var Zt=8,un={desktop:43,compact:29};function fs(n,s,r){let o=Math.imul(n,73856093)^Math.imul(s,19349663)^Math.imul(r+ce.from,83492791);return o=Math.imul(o^o>>>16,2146121005),o=Math.imul(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function ba(n,s,r,o,i,f=0){let h=[],v=r*Zt,p=o*Zt,b=i?un.compact:un.desktop,{data:d,shelter:c,blocked:y}=s,u=f===21?3:f===14||i?10:21;for(let g=v;g<v+Zt;g++)for(let A=p;A<p+Zt;A++)for(let k=0;k<u;k++){let I=nt=>fs(g,A,k*16+nt),z=g+I(1),_=A+I(2),T=po(z,_);if(T<0||y[T]||d[4*T+3]<65)continue;let S=d[T*4]/255,C=c[T]/255,D=d[4*T+1]/255,O=.51+.24*Math.sin(1.74*z-.58*_+Math.cos(_))+.15*Math.sin(3.13*_+z)+.1*Math.cos(4.7*z-2.6*_),G=I(3),W,j,V,B,U;if(G<S*(.08+1.54*O)*(1-.28*C)){let nt=I(4)<.112+.44*C,K=I(5)<.084&&S>.47;W=nt?"herb":K?"head":"grass",B=(.022+.267*S*(.28+.72*O)*(.27+1.08*I(6)))*(nt?.45:K?1.23:1),j=nt?.064+.114*I(7):.124+B*.78+I(7)*.144,V=j*(.6+.58*I(12)),U=nt?12:k<3?b*(.75+.25*I(8)):k<10?13.5+7*I(8):8+6*I(8)}else if(k<7&&I(9)<C*(.64+.65*O))W=I(4)<.143?"twig":"leaf",j=W==="twig"?.12+.216*I(5):.055+.079*I(5),V=j*(.78+.21*I(6)),B=j,U=8+6*I(7);else if(k<6&&I(10)<(.104+D*.468)*(1-S*.85)*(.09+1.3*O))W="gravel",j=.023+.106*I(4)**2,V=j*(.48+.38*I(5)),B=j*(.49+.53*I(6)),U=8+5*I(7);else continue;if(U<=f)continue;let $=n.level(z,_);if($===null||!($>.35))continue;let tt=(.76+I(0)*.435+.081*O)*(1-.21*C);h.push({kind:W,...We([z,_,$],I(11)*Math.PI*2,[j,V,B],tt),range:U})}if(f)return h;for(let[g,A,k]of n.stems){if(g<v||g>=v+Zt||A<p||A>=p+Zt)continue;let I=po(g,A),z=n.level(g,A);if(I<0||d[I*4+3]<65||y[I]&Xe||z===null||!(z>.35))continue;let _=Math.round(g*10),T=Math.round(A*10),S=fs(_,T,0)*Math.PI*2,C=3+Math.floor(fs(_,T,33)*3);for(let D=0;D<C;D++){let O=nt=>fs(_,T,D*8+nt),G=S+D*2.39996+O(1)*.72,W=k+.24+O(2)*.78,j=g+W*Math.cos(G),V=A+W*Math.sin(G),B=po(j,V),U=n.level(j,V);if(B<0||y[B]&Xe||U===null||Math.abs(U-z)>.16)continue;let $=!0;for(let nt=1;nt<6;nt++){let K=nt/6,rt=g+(j-g)*K,st=A+(V-A)*K,ot=n.level(rt,st);if(ot===null||Math.abs(ot-z-(U-z)*K)>.025||y[po(rt,st)]&Xe){$=!1;break}}if(!$)continue;let tt=Math.atan2(U-z,W);h.push({kind:"root",...We([g,A,z],G,[W,.57+O(3)*.62,.65+O(4)*.39],.91+.28*O(5),tt),range:14})}}return h}var El={post:()=>fr(!0),postFar:()=>fr(!1),pole:()=>hr(!0),poleFar:()=>hr(!1),portal:()=>dr(!0),portalFar:()=>dr(!1),link:aa,cable:ca,grass:()=>ls(!0),head:()=>ls(!0,!0),meadow:()=>ls(!1),herb:ha,gravel:ma,leaf:da,twig:ua,root:pa,lamp:la},mr=`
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
`,va=`
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${Et.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${Et.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`,ya=`
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${Et.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${Et.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`,hs=11,pr=class{gl;shape;copies;vao;vertices;buffer=new Float32Array(hs*16);allocated=0;cursor=0;constructor(s,r){this.gl=s;let o=s.createBuffer(),i=s.createBuffer(),f=s.createVertexArray();if(!o||!i||!f)throw s.deleteBuffer(o),s.deleteBuffer(i),s.deleteVertexArray(f),new Error("Unable to allocate square meshes");this.shape=o,this.copies=i,this.vao=f;let h=r.data;this.vertices=h.length/lr,s.bindVertexArray(f),s.bindBuffer(s.ARRAY_BUFFER,o),s.bufferData(s.ARRAY_BUFFER,h,s.STATIC_DRAW);function v(p,b,d,c=!1){s.enableVertexAttribArray(p),s.vertexAttribPointer(p,b,s.FLOAT,!1,(c?hs:lr)*4,d*4),c&&s.vertexAttribDivisor(p,1)}v(0,3,0),v(1,3,3),v(2,4,6),s.bindBuffer(s.ARRAY_BUFFER,i),v(3,4,0,!0),v(4,4,4,!0),v(5,3,8,!0),s.bindVertexArray(null)}emit(s,r){if(this.cursor===this.buffer.length){let f=new Float32Array(this.cursor*2);f.set(this.buffer),this.buffer=f}let o=this.buffer,i=this.cursor;o[i]=s.point[0],o[i+1]=s.point[1],o[i+2]=s.point[2],o[i+3]=s.tint,o[i+4]=Math.cos(s.yaw),o[i+5]=Math.sin(s.yaw),o[i+6]=Math.cos(s.pitch),o[i+7]=Math.sin(s.pitch),o[i+8]=s.size[0]*r,o[i+9]=s.size[1]*r,o[i+10]=s.size[2]*r,this.cursor+=hs}draw(){if(!this.cursor)return 0;let s=this.gl;return s.bindBuffer(s.ARRAY_BUFFER,this.copies),this.allocated<this.cursor&&(s.bufferData(s.ARRAY_BUFFER,this.buffer.byteLength,s.DYNAMIC_DRAW),this.allocated=this.buffer.length),s.bufferSubData(s.ARRAY_BUFFER,0,this.buffer,0,this.cursor),s.bindVertexArray(this.vao),s.drawArraysInstanced(s.TRIANGLES,0,this.vertices,this.cursor/hs),this.cursor=0,1}dispose(){this.gl.deleteBuffer(this.shape),this.gl.deleteBuffer(this.copies),this.gl.deleteVertexArray(this.vao)}},ds=class{gl;site;field;fixtures;compact;streams=new Map;tiles=new Map;near=new WeakSet;constructor(s,r,o,i,f){this.gl=s,this.site={level:r.level,stems:r.stems},this.field=o,this.fixtures=i,this.compact=f}push(s,r,o=1){let i=this.streams.get(s);i||(i=new pr(this.gl,El[s]()),this.streams.set(s,i)),i.emit(r,o)}detailed(s,r,o){let i=r<o*(this.near.has(s)?1.09:.93);return i?this.near.add(s):this.near.delete(s),i}ground(s){let[r,o,i]=s.eye,f=this.compact?un.compact:un.desktop,[h,v,p,b]=He;for(let[c,y]of this.tiles)((y.u-r)**2+(y.v-o)**2>(f+16)**2||i>f+30)&&this.tiles.delete(c);if(r<h-f||o<v-f||r>h+p+f||o>v+b+f||i>f+24)return;let d=Zt*.71;for(let c=Math.floor((r-f)/Zt);c<=Math.floor((r+f)/Zt);c++)for(let y=Math.floor((o-f)/Zt);y<=Math.floor((o+f)/Zt);y++){let u=(c+.5)*Zt,g=(y+.5)*Zt;if(u<h-d||g<v-d||u>h+p+d||g>v+b+d||(u-r)**2+(g-o)**2>(f+d)**2)continue;let A=this.site.level(u,g);if(A===null||!s.visible(u,g,A,d+2))continue;let k=c+y*1024,I=Math.hypot(u-r,g-o)-d,z=I>=21?21:I>=14?14:0,_=this.tiles.get(k);(!_||_.floor>z||_.floor<z&&I>z+Zt)&&(_={u,v:g,floor:z,items:ba(this.site,this.field,c,y,this.compact,z)},this.tiles.set(k,_));for(let T=0;T<_.items.length;T++){let S=_.items[T],C=S.point[0],D=S.point[1],O=S.point[2],G=(C-r)**2+(D-o)**2+(O-i)**2;if(G>=S.range*S.range)continue;let W=S.kind==="grass"||S.kind==="head",j=Math.sqrt(G),V=s.pixelsPerMetreAtOne*(W?S.size[2]:S.size[0])/j,B=Math.min(1,(1-j/S.range)*4.5,(V-2.25)*.5);if(B<.02||V*B<.66)continue;let U=S.kind==="root"?S.size[0]+.33:Math.max(S.size[0],S.size[1],1.4*S.size[2]);if(!s.visible(C,D,O,U))continue;let $=Math.min(this.compact?7:12,s.pixelsPerMetreAtOne*S.size[2]/10),tt=W&&!this.detailed(S,j,$)?"meadow":S.kind;this.push(tt,S,B)}}}cast(s=!0){let{posts:r,pole:o,portal:i,spans:f,lamp:h}=this.fixtures;this.push("poleFar",o),h&&this.push("lamp",h),this.push("portalFar",i);for(let v of r)this.push("postFar",v);if(s)for(let v of f)for(let p of v.line)this.push("cable",p);return this.flush()}draw(s){let{posts:r,spans:o,pole:i,portal:f}=this.fixtures,[h,v,p]=s.eye,b=(d,c,y,u)=>{let[g,A,k]=d.point;if(!s.visible(g,A,k+u*.8,u))return;let I=Math.hypot(g-h,A-v,k-p);if(I>205)return;let z=Math.min(this.compact?31:48,u*s.pixelsPerMetreAtOne/10);this.push(this.detailed(d,I,z)?c:y,d)};b(i,"pole","poleFar",3.65),this.fixtures.lamp&&b(this.fixtures.lamp,"lamp","lamp",2.45),b(f,"portal","portalFar",3.2);for(let d of r)b(d,"post","postFar",.65);for(let d of o){let[c,y,u]=d.centre;if(!s.visible(c,y,u,2.4))continue;let g=Math.hypot(c-h,y-v,u-p);if(g>105)continue;let A=this.detailed(d,g,Math.min(this.compact?7:12,.02*s.pixelsPerMetreAtOne));for(let k of A?d.links:d.line)this.push(A?"link":"cable",k)}return this.ground(s),this.flush()}flush(){let s=0;for(let r of this.streams.values())s+=r.draw();return this.gl.bindVertexArray(null),s}dispose(){for(let s of this.streams.values())s.dispose();this.streams.clear(),this.tiles.clear()}};function Tl(n,s,r,o){if(!Qi(r)||!s.gardens.includes("green-lyceum"))return;let{meta:i,forms:f}=n,[h,v,p,b]=He,d=new Set(["bell-19","usp-19","demidov-law"]),c=s.positions,y=[],u=[];for(let g=1;g<=i.count;g++){let A=g*16;if(r<c[A+11]||r>=c[A+15]||s.forest?.omitted.has(g))continue;let k=c[A],I=c[A+1],z=c[A+4],_=c[A+5],T=o(g),S=T[0],C=f.get(S);if(!C||T[6]==="navigation"||S==="reed")continue;let D=C.radius*Math.max(z,_)+5;if(k+D<h||I+D<v||k-D>h+p||I-D>v+b)continue;if(d.delete(S),Ie.has(S)){y.push([k,I,Math.max(.32,z*.24)]);continue}let O=Math.cos(c[A+3]),G=Math.sin(c[A+3]),W=(j,V)=>[k+j*z*O-V*_*G,I+j*z*G+V*_*O];if(T[6]==="site"){let j=C.data;for(let V=0;V<j.length;V+=12){if(Math.min(j[V+2],j[V+6],j[V+10])>1.3)continue;let B=(j[V+4]-j[V])*(j[V+9]-j[V+1])-(j[V+8]-j[V])*(j[V+5]-j[V+1]);Math.abs(B)<.002||u.push([W(j[V],j[V+1]),W(j[V+4],j[V+5]),W(j[V+8],j[V+9])])}continue}for(let[j,V,B,U]of Xs(C))u.push([W(j,V),W(B,V),W(B,U),W(j,U)])}if(!d.size)return{stems:y,walls:u,level:(g,A)=>Js(i,s.surface.values,g,A)}}function ga(n,s,r,o,i,f){let h=Tl(r,o,i,f);h&&n.flush();let v=h&&fa(h.level),p=zi(r,o,i,f,v?.emitter);if(!h)return new an(n,s,o,p);h.walls.push(v.steps);let b=p.routes.filter(({key:z})=>["portico","frontage","entrance","margin","green-lyceum","green-courtyard"].includes(z));h.ways=b.filter(z=>z.material!==Ro.verge),h.verge=b.filter(z=>z.material===Ro.verge);let d=p.lights.filter(z=>z.type!=="pendant").map(({x:z,y:_})=>[z,_,.18]),c=na(h,[...d,...v.feet]),y=p.habitat;p.habitat=(z,_)=>{let T=po(z,_);return T>=0&&c.data[4*T+3]>64?"sealed":y(z,_)},p.visits.unshift(ta);let u=new ds(n,h,c,v,s.compact),g,A,k;function I(){u.dispose(),k&&n.deleteTexture(k),g&&n.deleteProgram(g.program),A&&n.deleteProgram(A.program)}try{g=s.detailProgram(mr+"void main(){gl_Position=vec4(shadowClip(mounted()),1.);}"),A=s.detailProgram(mr+va+"void main(){prepareDetail();gl_Position=project(localPosition);}",ya+`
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
   `),k=sa(n,c);let z={texture:k,draw(T,S,C){if(C){let[B,U,$,tt]=He,[nt,K]=S.centre;if(Math.hypot(nt-B-$/2,K-U-tt/2)>Math.hypot($,tt)/2+S.span*3+145)return;g.use(T,S.centre,S.span),u.cast();return}A.use(T,S.centre,S.span),S.street.bind(A),A.sampler("shade",3,S.shadows.depth);let{eye:D,right:O,up:G,forward:W,horizontal:j,vertical:V}=T;u.draw({eye:D,pixelsPerMetreAtOne:n.drawingBufferHeight/(2*V),visible(B,U,$,tt){let nt=B-D[0],K=U-D[1],rt=$-D[2],st=at=>nt*at[0]+K*at[1]+rt*at[2],ot=st(W)+tt;return ot>0&&Math.abs(st(O))<ot*j+tt&&Math.abs(st(G))<ot*V+tt}})},dispose:I},_=new an(n,s,o,p,z);_.barriers.push(...v.barriers.map(({edge:T})=>T));for(let[T,S]of v.steps.entries())_.barriers.push([...S,...v.steps.at(T-1),0]);return _}catch(z){throw I(),z}}function xa(n,s,r){let o=s.objects[r];if(!o||s.redirects[r])return;let i=o[0];if(n.sites[i]?.row===r||o[6]==="survey"&&/^[wr]\d+$/.test(o[8])&&i==="house-"+o[8])return i}var wa={WEBGL2:"Нужен WebGL 2. Проверьте аппаратное ускорение браузера.",TEXTURE_LIMIT:"Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.",CONTEXT_LOST:"Графический контекст потерян. Дождитесь восстановления и повторите запуск.",INSECURE_CONTEXT:"Откройте сайт через HTTPS.",CRYPTO:"Проверка SHA-256 недоступна. Обновите браузер.",GZIP_API:"Браузер не поддерживает распаковку gzip. Обновите браузер.",IMAGE_API:"Недоступно чтение текстур. Обновите браузер.",WEBP_DECODE:"Не удалось прочитать изображение. Попробуйте другой браузер.",ABORT_ANY:"Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.",ABORT_TIMEOUT:"Для смены года нужен AbortSignal.timeout. Обновите браузер.",STREAM_API:"Браузер не поддерживает загрузку данных. Обновите браузер.",FETCH:"Связь прервалась. Проверьте подключение и повторите загрузку.",HTTP_404:"Файл не найден. Передайте отчёт о запуске.",HTTP_410:"Версия изменилась. Обновите страницу. При повторе сохраните отчёт.",HTTP_OTHER:"Сервер не отдал файл. Повторите загрузку позже.",SIZE:"Размер файла не совпал. Передайте отчёт о запуске.",HASH:"Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.",GZIP_STREAM:"Не удалось распаковать файл. Передайте отчёт о запуске.",MIME:"Вместо данных получен другой тип ответа. Передайте отчёт о запуске.",TIMEOUT:"Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.",RENDER:"Не удалось отрисовать сцену. Повторите запуск.",DATA:"Не удалось прочитать данные сцены. Передайте отчёт о запуске."},O0=Object.keys(wa),jt=class extends Error{code;phase;meta;constructor(s,r,o={},i=wa[s]){super(i),this.code=s,this.phase=r,this.meta=o}};function pn(n,s,r,o={}){return n instanceof jt?(n.meta={...o,...n.meta},n):n instanceof Error&&n.name==="TimeoutError"?new jt("TIMEOUT",r,o):new jt(s,r,o)}function Ma(n,s,r){let o=n.status,i={asset:s,status:o,expectedVersion:r.slice(0,16)};if(o!==200)throw new jt(o===410?"HTTP_410":o===404?"HTTP_404":"HTTP_OTHER","fetch",i);if(!n.body)throw new jt("FETCH","fetch",i);if(n.headers.get("content-type")?.includes("text/html"))throw new jt("MIME","fetch",i);if(/\.(gz|bin)$/.test(s)&&n.headers.has("content-encoding"))throw new jt("GZIP_STREAM","unpack",i);return n.body}function ka(n){let s=r=>{throw new jt(r,"capabilities")};globalThis.isSecureContext||s("INSECURE_CONTEXT"),globalThis.crypto?.subtle?.digest||s("CRYPTO"),globalThis.DecompressionStream||s("GZIP_API"),globalThis.createImageBitmap||s("IMAGE_API"),(!globalThis.fetch||!globalThis.AbortSignal?.prototype.throwIfAborted||!Blob.prototype.stream||!Object.hasOwn)&&s("STREAM_API"),n&&!AbortSignal.any&&s("ABORT_ANY")}function Aa(n){let s=document.getElementById("launch-help"),r=s?.dataset.build??null,o=document.querySelectorAll("a[data-check]"),i=performance.now(),f=!1,h=null,v=null,p=!1;if(document.documentElement.dataset.client="started",s){delete s.dataset.problem;let d=s.querySelector("button");d&&(d.hidden=!0);let c=s.querySelector("span");c&&(c.textContent="Долго загружается?")}function b(d,c){let y=c?.meta,u={route:n,build:r,phase:d,code:c?.code??null,asset:y?.asset??null,expectedVersion:y?.expectedVersion??null,status:y?.status??null,elapsedMs:Math.round(performance.now()-i),bytes:y?.bytes??null,year:h,restored:v,firstFrame:f};for(let g of o)g.href="/yaroslavl-check#"+encodeURIComponent(JSON.stringify(u))}return b("script"),{begin(d){i=performance.now(),f=!1,h=d??null,v=null,s&&(s.hidden=!1),b("capabilities")},stage(d){b(d)},scene(d,c=!1){h=d,v=c,b("fetch")},ready(d){f&&h===d&&!p||(p=!1,f=!0,h=d,s&&(s.hidden=!0),b("ready"))},fail(d,c){p=!0,c!==void 0&&(h=c),b(d.phase,d);let y=d.meta.asset;return d.message+" ["+d.code+(y?" · "+y:"")+"]"}}}function Ea(n,s,r){let o=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(n),i=setTimeout(s,o?24e4:3e4),f;return o&&(f=setTimeout(s,6e4)),{received(h){!o||h<=0||(clearTimeout(f),f=setTimeout(s,3e4),r?.(h))},close(){clearTimeout(f),clearTimeout(i)}}}var Ra=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function Fa(n){return Ra.has(n)}function Sa(n,s,r){for(let o=1;o*16<n.length;o++){let i=o*16;if(n[i+11]>2026||n[i+15]<=2026)continue;let f=n[i],h=n[i+1];if(f<-300||f>400||h<-270||h>350)continue;let v=s(o)[0];if(!(v!=="auto"&&!Ra.has(v)))for(let[p,b,d,c,y,u]of r){let g=f-p,A=h-b;if(Math.abs(g*d+A*c)<=y&&Math.abs(A*d-g*c)<=u){n[i+11]=n[i+15];break}}}}function we(n){if(!n)throw new Error("Invalid December 2026 geometry")}function Ia(n){let s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(n,4,s)));we(r.format==="YDW1"&&r.year===2026);for(let[h,v]of[[r.walks,6],[r.clearings,6],[r.barriers,5],[r.pools,5]])we(Array.isArray(h)&&h.length>0&&h.every(p=>p.length===v&&p.every(Number.isFinite)));we(r.walks.length===4&&r.walks.every(([,,h,v,p,b])=>Math.abs(h*h+v*v-1)<1e-4&&p>0&&b>0)),we(r.roads.length>0&&r.roads.every(h=>h.length===4&&h.every(Number.isFinite)));let o=4+Math.ceil(s/4)*4;function i(h){we(Number.isSafeInteger(h)&&h>=0&&o+h<=n.byteLength);let v=new Uint8Array(n,o,h);return o+=h,v}let f=r.models.map(([h,v,p,b,d])=>{we(v>0&&p>0&&p%3===0&&d>0&&[v,p,b,d].every(Number.isInteger));let c=i(v*16),y=i(p*4),u=i(b*20),g=i(d*24),A=new Uint32Array(n,y.byteOffset,p);return we(A.every(k=>k<v)),{name:h,vertices:c,indices:y,lights:u,poses:g,count:d}});return we(o===n.byteLength),{...r,models:f}}function za(n,s,r){let{vertices:o,indices:i}=n.models.find(c=>c.name==="linden"),f=new Float32Array(o.buffer,o.byteOffset,o.length/4),h=new Uint32Array(i.buffer,i.byteOffset,i.length/4),v=new Float32Array(h.length*4),p=new Uint8Array(v.buffer),b=0;for(let c=2;c<f.length;c+=4)b=Math.max(b,f[c]);let d=0;for(let c=0;c<h.length;c+=3){let y=4*h[c],u=4*h[c+1],g=4*h[c+2];if(r){let A=f[u]-f[y],k=f[u+1]-f[y+1],I=f[u+2]-f[y+2],z=f[g]-f[y],_=f[g+1]-f[y+1],T=f[g+2]-f[y+2];if(Math.hypot(k*T-I*_,I*z-A*T,A*_-k*z)<.095)continue}for(let A of[y,u,g]){for(let k=0;k<3;k++)v[d+k]=f[A+k]*s/b;p.set([89,68,61,10],4*(d+3)),d+=4}}return v.subarray(0,d)}var mn=[-320,-320,768,704],bn=[-2560,-1728,4608,4608];function Ta(n,s,r,o){let i=o?mn:bn,f=o?2:1/3,h=document.createElement("canvas");h.width=i[2]*f,h.height=i[3]*f;let v=h.getContext("2d");v.fillStyle="#000",v.fillRect(0,0,h.width,h.height),v.setTransform(f,0,0,f,-i[0]*f,-i[1]*f),v.globalCompositeOperation="lighter";for(let[b,d,c,y,u]of s){let g=v.createRadialGradient(b,d,0,b,d,c),A=(y&16777215).toString(16).padStart(6,"0");for(let[k,I]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])g.addColorStop(k,"#"+A+Math.round(u*I*255).toString(16).padStart(2,"0"));v.fillStyle=g,v.fillRect(b-c,d-c,2*c,2*c)}if(o){v.globalCompositeOperation="destination-out";let b={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:d,poses:c}of o){let y=b[d];if(!y)continue;let u=new Float32Array(c.buffer,c.byteOffset,c.byteLength/4);for(let g=0;g<u.length;g+=6){let A=u[g+5]*y;v.save(),v.translate(u[g],u[g+1]),v.rotate(d==="digits"?Math.atan2(u[g+4],u[g+3])+Math.PI/2:-.43),d==="digits"?v.scale(3.9,.83):y<1.3&&(v.scale(1.7,.89),v.translate(A*.56,0));let k=A*1.52,I=v.createRadialGradient(0,0,0,0,0,k);I.addColorStop(0,"rgba(0,0,0,.68)"),I.addColorStop(.43,"rgba(0,0,0,.40)"),I.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=I,v.fillRect(-k,-k,k*2,k*2),v.restore()}}}let p=r(n,h);return h.width=h.height=1,p}var ps=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${mn[0]}.,${mn[1]}.))/vec2(${mn[2]}.,${mn[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${bn[0]}.,${bn[1]}.))/vec2(${bn[2]}.,${bn[3]}.);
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
`,Rl=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,Fl=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,Sl=`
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
`,Il=`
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
`,zl=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,Do=16711680;function Pl(){let n=[];function s(r,o){let i=r*Math.PI/10,f=o*Math.PI/10,h=.926*Math.sin(f);return[h*Math.cos(i),h*Math.sin(i),1.014-.926*Math.cos(f),0]}for(let r=0;r<20;r++)for(let o=0;o<10;o++){let i=s(r,o),f=s(r+1,o),h=s(r+1,o+1),v=s(r,o+1);o&&n.push(...i,...f,...h),o<9&&n.push(...h,...v,...i)}return new Float32Array(n)}var us=class{buffers=[];arrays=[];batches=[];constructor(s,r,{Pipeline:o,header:i,lens:f,air:h,paint:v,winterModels:p=[]}){this.gl=s;let[b,d,c,y]=r.walks;this.laneAxis=y.slice(0,4),this.laneExtent=y.slice(4),this.globes=[];for(let{name:g,poses:A}of r.models){if(g!=="laceBird"&&g!=="rosette")continue;let k=new Float32Array(A.buffer,A.byteOffset,A.length/4);for(let I=0;I<k.length;I+=6)this.globes.push(k[I],k[I+1])}we(this.globes.length===6),this.musicAxis=c.slice(0,4),this.musicExtent=c.slice(4),this.cinemaAxis=b.slice(0,4),this.merchantAxis=d.slice(0,4),this.walkExtents=[...b.slice(4),...d.slice(4)];let u=i+f+Rl;try{this.map=Ta(s,r.pools,v,r.models);let g=new ArrayBuffer(r.roads.length*20),A=new Uint8Array(g),k=new Float32Array(g),I=r.roads.map(([z,_,T,S],C)=>{k.set([z,_,T+4.4,-8*S],C*5);let D=C%9===1;return A.set(D?[184,216,255,190]:[255,192,116,206],C*20+16),[z,_,18+S*13,D?12641023:16763796,.41*S]});this.roads=Ta(s,I,v),this.roadPoints=this.array(A,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=r.roads.length,s.bindVertexArray(null),this.solid=new o(s,u+Fl,i+f+h+ps+Sl),this.stars=new o(s,u+Il,i+zl);for(let z of r.models){let{name:_,count:T,vertices:S,indices:C,lights:D,poses:O}=z,G=this.buffer(O),W=this.array(S,G,!1);this.buffer(C,s.ELEMENT_ARRAY_BUFFER);let j=D.length?this.array(D,G,!0):null,V=_==="laceBird"||_==="rosette",B=V?Pl():null,U=new Float32Array(S.buffer,S.byteOffset,S.length/4),$=0;for(let tt=0;tt<U.length;tt+=4)$=Math.max($,Math.hypot(U[tt],U[tt+1],U[tt+2]));this.batches.push({name:_,finish:_==="ice"?1:_==="hall"?2:_==="slope"?3:0,feature:Do+1+p.indexOf(V?"laceBird":_),shell:B&&{mesh:this.array(B,G,!1),count:B.length/4},count:T,radius:$,instances:G,poses:new Float32Array(O.buffer,O.byteOffset,O.length/4),visible:new Float32Array(T*6),mesh:W,points:j,faces:C.length/4,bulbs:D.length/20}),s.bindVertexArray(null)}}catch(g){throw this.dispose(),g}}buffer(s,r=this.gl.ARRAY_BUFFER){let o=this.gl,i=o.createBuffer();return we(i),this.buffers.push(i),o.bindBuffer(r,i),o.bufferData(r,s,o.STATIC_DRAW),i}array(s,r,o){let i=this.gl,f=i.createVertexArray();we(f),this.arrays.push(f),i.bindVertexArray(f),this.buffer(s);let h=(v,p,b,d,c)=>{i.enableVertexAttribArray(v),i.vertexAttribPointer(v,p,b,!1,d,c)};return h(0,3,i.FLOAT,o?20:16,0),h(1,4,i.UNSIGNED_BYTE,o?20:16,o?16:12),o&&h(4,1,i.FLOAT,20,12),i.bindBuffer(i.ARRAY_BUFFER,r),h(2,3,i.FLOAT,24,0),h(3,3,i.FLOAT,24,12),i.vertexAttribDivisor(2,1),i.vertexAttribDivisor(3,1),f}cull(s,r,o){let i=this.gl,f=i.drawingBufferHeight/(2*s.vertical);for(let h of this.batches){let{poses:v,visible:p,radius:b}=h,d=0;for(let c=0;c<v.length;c+=6){let y=(b+1)*v[c+5],u=r(s,v[c],v[c+1],v[c+2],y);!Number.isFinite(u)||y*f/u<(o?2.2:.67)||(p.set(v.subarray(c,c+6),d),d+=6)}h.count=d/6,d&&(i.bindBuffer(i.ARRAY_BUFFER,h.instances),i.bufferSubData(i.ARRAY_BUFFER,0,p,0,d))}}draw(s,r,o,i){let{gl:f,solid:h,stars:v}=this;r||this.cull(s,o,i),h.use(s,[0,0,0],1),h.sampler("lamps",5,this.map),h.sampler("streets",6,this.roads),f.uniform1i(h.at("december"),1),f.uniform1i(h.at("picking"),Number(r));for(let p of this.batches)p.count&&(f.uniform1i(h.at("finish"),p.finish),f.uniform1i(h.at("feature"),p.feature),f.bindVertexArray(p.mesh),f.drawElementsInstanced(f.TRIANGLES,p.faces,f.UNSIGNED_INT,0,p.count),r&&p.shell&&(f.bindVertexArray(p.shell.mesh),f.drawArraysInstanced(f.TRIANGLES,0,p.shell.count,p.count)));if(!r){v.use(s,[0,0,0],1),f.uniform1f(v.at("height"),f.drawingBufferHeight),f.depthMask(!1),f.enable(f.BLEND),f.blendFunc(f.ONE,f.ONE);for(let p of this.batches)p.count&&p.points&&(f.bindVertexArray(p.points),f.drawArraysInstanced(f.POINTS,0,p.bulbs,p.count));s.eye[2]>52&&(f.bindVertexArray(this.roadPoints),f.drawArraysInstanced(f.POINTS,0,this.roadCount,1)),f.disable(f.BLEND),f.depthMask(!0)}f.bindVertexArray(null)}dispose(){let s=this.gl;for(let r of this.arrays)s.deleteVertexArray(r);for(let r of this.buffers)s.deleteBuffer(r);this.map&&s.deleteTexture(this.map),this.roads&&s.deleteTexture(this.roads),this.solid&&s.deleteProgram(this.solid.program),this.stars&&s.deleteProgram(this.stars.program)}};var br="Собинова, 33";function Da(n){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(n)}function ys(){return vr(yr(Ke),119)}function vr(n,s){let r=new Uint32Array(n.buffer),o=[];for(let i=0;i<n.length;i+=5){let f=r[i+3],h=f>>>24&15;o.push(n[i],n[i+1],Math.max(-.036,n[i+2]),(f&255)/255,(f>>>8&255)/255,(f>>>16&255)/255,h===5||h===15?.62:.064)}return Qn(o,s)}var Ke=15389,gs="house-w115478389",_l=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],Me=19.31,Le=11.78,Ye=[233,121,77,12],vn=[211,86,52,12],ms=[247,150,102,12],ke=[138,56,35,12],Dl=[242,228,203,13],bo=[74,48,43,14],bs=[59,60,66,14],Cl=[69,77,89,5],yn=[106,106,110,2],Pa=[147,151,157,13],vs=[153,75,46,14],vo=[2.45,6,8.29,10.58,13.65,17.52],_a=3.35,oe=7.84;function yr(n,s=!1){let r=[];function o(_,T,S,C){let D=_/Me,O=T/Le,[G,W,j,V]=_l,B=K=>(1-O)*(G[K]*(1-D)+W[K]*D)+O*(V[K]*(1-D)+j[K]*D),[U,$,tt,nt=8]=C;r.push(B(0),B(1),S,U|$<<8|tt<<16|nt<<24,n)}function i(_,T,S,C,D){for(let O of[_,T,S,S,C,_])o(...O,D)}function f(_,T,S,C){for(let D of[_,T,S])o(...D,C)}function h(_,T,S,C){let D=(U,$,tt,nt,K)=>i(_(...U),_(...$),_(...tt),_(...nt),K);function O(U,$,tt,nt,K,rt){$>U&&nt>tt&&D([U,K,tt],[$,K,tt],[$,K,nt],[U,K,nt],rt)}function G(U,$,tt,nt,K,rt,st=.002){O(U,$,tt,nt,K,rt),D([U,K,nt],[$,K,nt],[$,st,nt],[U,st,nt],rt),D([U,st,tt],[$,st,tt],[$,K,tt],[U,K,tt],ke);for(let ot of[U,$])D([ot,st,tt],[ot,K,tt],[ot,K,nt],[ot,st,nt],rt)}let W=T===Me&&S===vo,j=vo.at(-1);function V(U,$){let tt=$?_a:-.87,nt=$?oe:_a,K=0;for(let rt of U){let st=W&&!$&&rt===j,ot=st?.765:.604,at=rt-ot,yt=rt+ot,ut=st?-.04:$?4.39:.72,pt=st?2.76:$?6.47:2.38,Tt=st?bo:Dl,Mt=ht=>pt+(st?0:.113*(1-ht*ht));O(K,at,tt,nt,0,Ye),O(at,yt,tt,ut,0,vn),K=yt;for(let ht of[at,yt])D([ht,0,ut],[ht,.19,ut],[ht,.19,pt],[ht,0,pt],vs),O(ht===at?ht-.061:ht,ht===at?ht:ht+.061,ut,pt,-.008,Tt);let Vt=st?1:6;for(let ht=0;ht<Vt;ht++){let $t=2*ht/Vt-1,ze=2*(ht+1)/Vt-1,Gt=rt+$t*ot,Wt=rt+ze*ot,fe=Mt($t),Ae=Mt(ze);D([Gt,0,fe],[Wt,0,Ae],[Wt,0,nt],[Gt,0,nt],Ye),D([Gt,-.008,fe],[Wt,-.008,Ae],[Wt+.061*ze,-.008,Ae+.086],[Gt+.061*$t,-.008,fe+.086],Tt),D([Gt,0,fe],[Wt,0,Ae],[Wt,.19,Ae],[Gt,.19,fe],bo),D([Gt,.19,ut],[Wt,.19,ut],[Wt,.19,Ae],[Gt,.19,fe],st?bs:Cl),D([Gt,.157,fe-.085],[Wt,.157,Ae-.085],[Wt,.157,Ae],[Gt,.157,fe],bo)}for(let ht of[at,rt-.035,yt-.07])O(ht,ht+.07,ut,pt,.153,bo);if(O(at,yt,pt-.48,pt-.395,.149,bo),O(at,yt,ut,ut+.087,.147,bo),st){for(let ht of[at+.085,rt+.06])O(ht,ht+.62,.2,2.2,.14,[106,74,56,14]),O(ht+.049,ht+.57,.95,2.15,.13,[61,71,78,15]);for(let ht of[rt-.12,rt+.085])O(ht,ht+.036,.86,1.37,.105,[198,157,87,13]);G(at-.1,yt+.1,-.16,.042,-.21,Pa,.2)}else if(G(at-.105,yt+.105,ut-.084,ut,-.105,$?ms:ke,.2),$){for(let ht of[at-.093,yt+.016])G(ht,ht+.078,ut-.45,ut-.085,-.061,vn);G(at,yt,ut-.25,ut-.19,-.039,ms)}}O(K,T,tt,nt,0,Ye)}V(C,!1),V(S,!0);let B=W?j-1.3:T;if(W?(G(0,j-.85,.04,.22,-.052,ke),G(j+.85,T,.04,.22,-.052,ke)):G(0,T,.04,.22,-.052,ke),!C.length)for(let U=0;U<6;U++){let $=.757+U*.409;O(0,T,$-.062,$+.21,-.014,ke),G(0,T,$,$+.361,-.086,Ye)}if(W){for(let U=0;U<6;U++){let $=.757+U*.409,tt=0;for(let nt of vo.slice(0,-1).concat([B+.724])){let K=nt-.724;O(tt,K,$-.059,$+.34,-.014,ke);let rt=Math.max(1,Math.round((K-tt)/.8));for(let st=0;st<rt;st++){let ot=tt+(K-tt)*st/rt;G(ot+.019,tt+(K-tt)*(st+1)/rt-.018,$,$+.366,-.089,Ye)}tt=nt+.724}}for(let U of vo.slice(0,-1))O(U-.724,U+.724,2.591,3.151,-.014,ke),G(U-.723,U+.723,2.644,3.166,-.072,Ye),G(U-.124,U+.124,2.566,2.824,-.102,ms);for(let U of[4.29,11.89,15.63]){G(U-.135,U+.135,3.66,7.41,-.07,ke);for(let $=0;$<9;$++){let tt=3.69+$*.389,nt=$%2?.255:.454;G(U-nt,U+nt,tt,tt+.341,-.128,Ye)}}}for(let U of[0,T])for(let $=0;$<9;$++){let tt=3.69+$*.389,nt=$%2?.55:.84;G(U===0?0:U-nt,U===0?nt:U,tt,tt+.344,-.081,vn)}for(let[U,$,tt,nt]of[[3.25,.1,-.073,ke],[3.35,.16,-.12,ms],[3.51,.078,-.18,vn],[3.59,.064,-.103,Ye],[6.98,.075,-.075,vn],[7.37,.25,-.155,ke],[7.62,.216,-.275,vs]])G(0,T,U,U+$,tt,nt);G(-.38,T+.38,oe-.1,oe,-.38,vs,-.29),D([0,0,oe-.096],[T,0,oe-.096],[T+.29,-.29,oe-.096],[-.29,-.29,oe-.096],vs)}h((_,T,S)=>[_,T,S],Me,vo,vo),h((_,T,S)=>[Me-T,_,S],Le,[1.84,5.92],[5.92]);let v=Array.from({length:5},(_,T)=>(T+.5)*Me/5);h((_,T,S)=>[Me-_,Le-T,S],Me,v,v),h((_,T,S)=>[T,Le-_,S],Le,[2.22,5.94,9.62],[]);let p=5.17,b=9.96,d=[-.38,-.38,oe],c=[Me+.38,-.38,oe],y=[Me+.38,Le+.38,oe],u=[-.38,Le+.38,oe],g=[p,Le/2,b],A=[Me-p,Le/2,b];i(d,c,A,g,yn),f(c,y,A,yn),i(y,u,g,A,yn),f(u,d,g,yn);let k=vo.at(-1);for(let _ of[-1,1]){let T=k+1.11*_;i([k,-1.34,3.21],[T,-1.34,2.86],[T,0,2.86],[k,0,3.21],yn),i([k,-1.34,3.21],[T,-1.34,2.86],[T,-1.34,2.79],[k,-1.34,3.14],bs);for(let S of[T-.033,T+.033])i([S,-1.26,2.825],[S,0,2.825],[S,0,2.771],[S,-1.26,2.771],bs),i([S,-.99,2.799],[S,0,2.14],[S,0,2.06],[S,-.99,2.719],bs)}for(let _ of[.108,Me-.108])for(let T=0;T<6;T++){let S=(C,D)=>[_+.067*Math.cos(C*Math.PI/3),-.199+.067*Math.sin(C*Math.PI/3),D];i(S(T,.157),S(T+1,.157),S(T+1,oe),S(T,oe),Pa)}if(s)for(let _ of[.85,4.13,7.16,9.44,12.06,15.26]){let T=(S,C,D)=>[_+D*Math.cos(S*Math.PI/4),-.8+D*Math.sin(S*Math.PI/4),C];for(let S=0;S<8;S++)i(T(S,-.13,.19),T(S+1,-.13,.19),T(S+1,.77,.28),T(S,.77,.28),[125,86,62,14]),f(T(S,.77,.28),T(S+1,.77,.28),[_,-.8,.77],bo);for(let S=0;S<31;S++){let C=S*2.4+_,D=.12+.32*Math.sin(C*2.27)**2,O=1.77-D+.21*Math.sin(_+S*4.71),G=(j,V)=>[_+j*D*Math.cos(C)+V*Math.sin(C),-.8+j*D*Math.sin(C)-V*Math.cos(C),.75+j*(O-.75)],W=S%3?[49,74,59,14]:[169,108,61,14];f(G(0,-.03),G(0,.03),G(1,0),W);for(let j of[-1,1])f(G(.13,0),G(.55,0),G(.82,j*.095),W)}}let I=new Float32Array(r),z=new Uint32Array(I.buffer);for(let _=3;_<z.length;_+=5)z[_]=r[_];return I}var Ca=`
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
`;var qe=16271,xs="house-w336837167",gr="Волков-Плаза";function La(n){return/^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(n)}function gn(){return vr(xr(qe),205)}function xr(n){let s=[],r=[67,72,78],o=[49,51,56],i=[118,112,104],f=[185,183,174],h=[132,138,139],v=[85,111,121,5],p=[149,139,113,15],b=[106,126,128,11],d=(A,k,I,z,_)=>{let[T,S,C,D=14]=_;for(let[O,G,W]of[A,k,I,I,z,A])s.push(O,G,W,T|S<<8|C<<16|64+D<<24,n)};function c(A,k,I,z,_,T,S,C=S){let D=[A,I,_],O=[k,I,_],G=[k,z,_],W=[A,z,_],j=[A,I,T],V=[k,I,T],B=[k,z,T],U=[A,z,T];d(D,O,V,j,S),d(O,G,B,V,S),d(G,W,U,B,S),d(W,D,j,U,S),d(j,V,B,U,C),d(D,W,G,O,o)}c(-32.8,19.86,-9.24,8.35,-.84,10.15,f,h),c(19.86,32.2,-2.36,8.35,-.84,9.78,r,h),c(-27,18,-7,7.85,10.15,12.76,r,h),c(-31.9,-22.3,-4.75,7.8,10.15,12.28,v,h),c(-33.05,32.4,8.36,8.85,-.8,.34,o),c(-24.4,-5.7,8.28,10.62,3.54,10.35,o,h);function y(A,k,I,z,_,T,S){let C=(k-A)/T;for(let D=0;D<T;D++){let O=A+D*C,G=O+C;d([G,I,z],[O,I,z],[O,I,_],[G,I,_],S),c(O-.034,O+.034,I-.04,I+.081,z,_,o)}for(let D of[z,_])c(A,k,I-.04,I+.106,D-.065,D+.065,o)}y(-32.86,32.24,8.49,.33,3.57,44,b),y(-32.86,-24.4,8.53,3.61,10.14,6,v),y(-23.99,-6.11,10.645,4.14,9.79,8,p),y(-5.69,32.25,8.52,3.63,9.76,25,v),y(-31.78,-22.46,7.84,10.2,12.23,7,v);for(let A of[2.67,6.85])c(-32.85,-24.42,8.5,8.62,A,A+.064,r),c(-5.65,32.25,8.5,8.62,A,A+.064,r);for(let A=0;A<=105;A++){let k=-32.7+A*.665;if(k>-24.5&&k<-5.58)continue;let I=k>-5.58&&k<18?3.55:.28,z=k<19.7?10.18:9.94,_=k>32.2?9.47:9.08;c(k-.036,k+.036,8.64,_,I,z,i)}c(32.16,37.04,-2.42,9.36,9.85,10.26,o,h),c(32.16,37.04,-2.49,-2.15,-.8,9.87,r),c(32.16,37.04,9.07,9.36,-.8,9.88,r),c(32.26,33.05,-2.12,9.02,-.8,9.85,v);for(let A=0;A<=7;A++){let k=-2.09+1.58*A;c(33.05,33.16,k-.044,k+.044,.1,9.85,i)}c(33.07,33.28,-2.15,9.04,2.7,2.92,o),c(33.21,33.28,1.71,5.25,.04,2.7,b);for(let A of[1.71,3.48,5.25])c(33.28,33.39,A-.058,A+.058,.02,2.7,o);for(let A of[3.26,3.7])c(33.39,33.46,A-.025,A+.025,.73,1.65,i);c(33.13,33.21,-2.15,9.04,6.72,6.81,r);for(let A of[3.65,9.87])c(-33.16,-32.8,-9.24,8.85,A,A+.26,o);c(-33.09,-32.84,-9.27,8.44,-.84,3.65,r),c(-33.04,-32.7,2.14,8.37,3.92,9.87,v);let u=new Float32Array(s),g=new Uint32Array(u.buffer);for(let A=3;A<u.length;A+=5)g[A]=s[A];return u}var qa=`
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
`;var wr="green-vlas-new",xn=[-409,162],Mr=[-415,162],kr=[-477,165],Ua={plots:[["paving",[[-391,110],[-379,110],[-378,129],[-391,129]]],["paving",[[-494,104],[-489,103],[-486,125],[-485,134],[-490,135]]],["lawn",[[-486,127],[-474,208],[-378,190],[-384,126],[-431,127],[-431,131],[-454,131],[-454,126]]],["paving",[[-398,156],[-382,156],[-380,177],[-398,176]]],["paving",Array.from({length:24},(n,s)=>[xn[0]+7*Math.cos(s*Math.PI/12),xn[1]+6*Math.sin(s*Math.PI/12)])],["paving",[[-458,124],[-384,124],[-383,129],[-429,130],[-430,135],[-456,135]]]],ways:[["paving",3.6,[[-486,167],kr,[-448,164],Mr,xn,[-394,166],[-378,166]]],["paving",2.8,[[-482,133],kr,[-471,203],[-465,204],[-417,195],[-406,192],[-393,181],[-391,175]]],["paving",2.8,[[-475,210],[-471,203],Mr]],["paving",2.6,[[-471,203],[-434,186],[-398,171]]],["paving",2.8,[[-482,133],[-448,149],Mr]],["paving",2.6,[kr,[-435,134]]],["paving",2.7,[[-462,129],[-422,142],[-399,151],[-387,158]]],["paving",2.6,[[-444,134],[-417,157],xn]],["paving",3.1,[xn,[-402,147],[-397,128]]],["paving",2.6,[[-383,130],[-394,145],[-394,156]]],["paving",2.7,[[-486,133],[-482,133],[-462,129],[-449,134],[-435,134],[-422,130],[-397,128],[-380,127]]],["paving",2.6,[[-398,170],[-384,188]]]]};function Ll(n,s){for(let[,r,o]of Ua.ways)for(let i=1;i<o.length;i++){let[f,h]=o[i-1],v=o[i][0]-f,p=o[i][1]-h,b=Math.min(1,Math.max(0,((n-f)*v+(s-h)*p)/(v*v+p*p)));if(Math.hypot(n-f-v*b,s-h-p*b)<r/2+.68)return!1}return(n+409)**2+(s-162)**2>65&&!(n>=-399&&s>155&&s<177)}var ql=[[-469,174],[-461,172],[-450,169],[-437,169],[-425,169],[-465,193],[-455,193],[-443,193],[-432,191],[-420,188],[-411,187],[-398,182],[-387,185],[-469,182],[-458,183],[-447,180],[-437,179],[-426,176],[-414,176],[-405,176],[-481,145],[-469,145],[-463,151],[-453,155],[-441,158],[-428,159],[-461,137],[-451,139],[-440,140],[-429,140],[-418,137],[-409,136],[-400,134],[-392,134],[-433,151],[-422,150],[-412,148],[-405,141],[-389,145],[-387,151],[-474,157],[-464,159],[-456,160],[-445,146],[-401,153],[-422,181],[-385,179]].filter(([n,s])=>Ll(n,s));function Na(n,s,r,o){if(n<2020||!s.includes(wr))return;let{plan:i,meta:f,groups:h}=r,v=[],p=[],b=new Map;function d(c,y){let u=h.find(k=>k.key===c);if(!u)return;let g=u.rows.filter(k=>o(k)[6]===wr);if(!g.length)return;let A=[];for(let[k,[I,z,_]]of y.entries()){let T=g[k%g.length],S=T;k>=g.length&&(S=f.count+v.push(T),A.push(S)),p.push({id:S,x:I,y:z,yaw:_,source:T})}A.length&&b.set(c,A)}d("garden-lime",ql),d("garden-spruce",[[-462,187],[-452,181],[-440,177]]),d("park-seat",[[-467,167.2,0],[-430,160.4,Math.PI],[-449,166.8,0],[-423,165,0],[-460,161.6,Math.PI]]),d("park-light",[[-470,162],[-434,166.1],[-453,161.7],[-433,159.7],[-406,169],[-449,137]]);for(let[c,y,u,g]of[[29838,"spruce",-477,140],[32975,"tilia",-396,134],[35146,"tilia",-402,167.5]])c<=f.count&&o(c)[0]===y&&p.push({id:c,source:c,x:u,y:g});return{count:f.count+v.length,publicId:c=>c>f.count?v[c-f.count-1]:c,plan:{...i,gardens:{...i.gardens,[wr]:Ua}},groups:h.map(c=>b.has(c.key)?{...c,rows:c.rows.concat(b.get(c.key))}:c),apply(c,y){for(let{id:u,x:g,y:A,yaw:k,source:I}of p){let z=u*16;u!==I&&c.copyWithin(z,I*16,I*16+16),c[z]=g,c[z+1]=A,c[z+2]=y.level(g,A),k!==void 0?c[z+3]=k:u!==I&&(c[z+3]+=u*2.39996%(Math.PI*2))}}}}(()=>{let n=Aa("yaroslavl");var s;function r(t){s=t}function o(t){let e=document.getElementById(t);if(!e)throw new Error(`Missing element ${t}`);return e}var i=t=>o(t),f=t=>o(t),h=t=>o(t),v=t=>o(t),p=document.documentElement,b=(t,e,a)=>Math.max(e,Math.min(t,a)),d=t=>t.toLocaleString("ru-RU",{maximumFractionDigits:1}),c=(t,e)=>t.setAttribute("aria-pressed",String(e)),y=(t,e)=>{t.setAttribute("aria-label",e),t.title=e},u=JSON.parse(o("edition").textContent??""),g=u.calendar,A=g.length-1;function k(t,e,a){let l=document.createElement(t);return e!==void 0&&(l.textContent=e),a&&(l.className=a),l}function I(t){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("aria-hidden","true");let a=document.createElementNS(e.namespaceURI,"use");return a.setAttribute("href",`#i-${t}`),e.append(a),e}function z(t,e,a){let l=k("a",e);l.href=a,l.target="_blank",l.rel="noopener noreferrer",t.append(l)}function _(t,e){t.replaceChildren();for(let a of new Set(e)){let[l,m]=u.sources[a];z(t,l,m)}}function T(t){let e=0;for(let a=1;a<g.length;a++)Math.abs(g[a]-t)<Math.abs(g[e]-t)&&(e=a);return e}function S(t,e){t.max=String(A),t.value=String(e),t.setAttribute("aria-valuetext",`${String(g[e])} год`),t.style.setProperty("--fill",`${100*e/A}%`)}function C(t,e){return`data:${e};base64,${o(`asset-${t}`).textContent}`}function D(t){if(!Object.hasOwn(u.assets,t))throw new Error("Unknown asset");return u.offline?C(t,t.endsWith(".webp")?"image/webp":t.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${u.path+t}?v=${u.assets[t].slice(0,16)}`}var O=t=>D(`model-${t}.webp`);function G(t){let e=atob(t),a=new Uint8Array(e.length);for(let l=0;l<e.length;l++)a[l]=e.charCodeAt(l);return a.buffer}var W=1024*1024;function j(t){if(!t)throw new Error("Damaged or missing asset")}async function V(t,e,a,l){let m=t.getReader(),M=[],w=0;try{for(;;){a.throwIfAborted();let{value:R,done:E}=await m.read();if(E)break;if(w+=R.byteLength,w>e)throw new jt("SIZE","integrity",{bytes:w});l?.(R.byteLength),M.push(R)}}finally{await m.cancel()}let x=new Uint8Array(w),F=0;for(let R of M)x.set(R,F),F+=R.byteLength;return x.buffer}async function B(t,e,a){e.throwIfAborted(),j(Object.hasOwn(u.assets,t));let l=8*W,m;if(u.offline){let x=o(`asset-${t}`).textContent;j(x&&x.length<=l*4/3),m=G(x)}else{let x=await fetch(D(t),{signal:e});m=await V(Ma(x,t,u.assets[t]),l,e,a)}let M={asset:t,expectedVersion:u.assets[t].slice(0,16),bytes:m.byteLength,status:u.offline?void 0:200},w=await crypto.subtle.digest("SHA-256",m).catch(()=>{throw new jt("CRYPTO","integrity",M)});if(Array.from(new Uint8Array(w),x=>x.toString(16).padStart(2,"0")).join("")!==u.assets[t])throw new jt("HASH","integrity",M);if(e.throwIfAborted(),t.endsWith(".webp"))return m;try{let x=new Blob([m]).stream().pipeThrough(new DecompressionStream("gzip"));return await V(x,20*W,e)}catch(x){throw e.throwIfAborted(),pn(x,"GZIP_STREAM","unpack",M)}}async function U(t,e,a,l){a?.throwIfAborted();let m=new AbortController,M=()=>m.abort();a?.addEventListener("abort",M,{once:!0});let w=!1,x=0,F=Ea(e&&!u.offline?t:"",()=>{w=!0,M()},R=>{x+=R,l?.(R)});try{if(e)return await B(t,m.signal,F.received);let R;if(u.offline)R=new Blob([G(o(`asset-${t}`).textContent??"")]).stream();else{let E=await fetch(D(t),{signal:m.signal});if(!E.ok||!E.body)throw new Error("Unavailable resource");R=E.body}return await new Response(R.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(R){throw a?.throwIfAborted(),e?pn(R,w?"TIMEOUT":"FETCH","fetch",{asset:t,expectedVersion:u.assets[t]?.slice(0,16),bytes:x}):R}finally{F.close(),a?.removeEventListener("abort",M)}}function $(t,e){return U(t,!0,e)}function tt(t,e,a){let l=t==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(t),m=!!(u.city&&l&&crypto.subtle);return U(t,m,e,a)}async function nt(t){let e=await tt(t);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))}var K,rt;function st(){return rt||(rt=nt("profiles.bin").then(t=>{if(t.objects.length!==u.count+1)throw new Error("Inconsistent index");for(let[e,a]of Object.entries(u.sites))if(t.objects[a.row]?.[0]!==e)throw new Error("Inconsistent object");for(let[e,a]of Object.entries(t.redirects))if(!t.objects[Number(e)]||!t.objects[a]||t.redirects[a])throw new Error("Inconsistent replacement");return K=t,t}).catch(t=>{throw rt=void 0,t})),rt}function ot(t){let e=K.objects[t];if(!e)throw new Error("Unknown object");return e}function at(t){let e=ot(t)[7];return e?K.groups[e]:[t]}function yt(t,e){let a=ot(t),l=K.gaps[t];return a[1]<=e&&e<a[2]&&!(l&&l[0]<=e&&e<l[1])}function ut(t,e){if(!t)return;let a=g[e];return at(K.redirects[t]??t).find(l=>yt(l,a))}function pt(t,e){if(!u.city||u.count+t.length!==u.city.count)throw new Error("Unregistered city extension");if(K.objects.length!==u.city.count+1){if(K.objects.length!==u.count+1||Object.keys(e).some(a=>Object.hasOwn(K.houses,a)))throw new Error("Conflicting city extension");K={...K,objects:K.objects.concat(t),houses:{...K.houses,...e}}}}function Tt(t){let e=new DataView(t);if(e.byteLength<32||e.getUint32(0,!0)!==827474265)throw new Error("Model header");let a=e.getUint32(4,!0),l=[8,12,16].map(F=>e.getFloat32(F,!0)),m=[20,24,28].map(F=>e.getFloat32(F,!0));if(![...l,...m].every(Number.isFinite)||Math.min(...m)<=0)throw new Error("Model dimensions");let M=(t.byteLength-32-8*a)/6;if(M<=0||M>12e5||M%3!==0||a<1||a>256)throw new Error("Model size");let w=[],x=32;for(let F=0;F<a;F++){let R=e.getUint32(x,!0);if(R===0||R%3!==0||x+8+R*6>t.byteLength)throw new Error("Material size");let E=e.getUint32(x+4,!0);w.push({rgbm:E,points:new Uint16Array(t,x+8,R*3)}),x+=8+R*6}if(x!==t.byteLength)throw new Error("Model length");return{count:M,origin:l,size:m,parts:w}}function Mt(t,e){let{count:a,size:l,parts:m}=Tt(t),M=Math.max(...l),w=new Float32Array(7*(a+6)),x=0;for(let{rgbm:F,points:R}of m)for(let E=0;E<R.length;E+=3){for(let P=0;P<3;P++)w[x++]=(R[E+P]/32767.5-1)*l[P]/M;for(let P=0;P<4;P++)w[x++]=(F>>>P*8&255)/255}for(let[F,R]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])w.set([F,R,-l[2]/M-.002,0,0,0,-1],x),x+=7;return{vertices:w,count:a,angle:e}}async function Vt(t){if(Object.hasOwn(K.houses,t)){let a=K.houses[t][9],l=await nt(typeof a=="number"?`houses-${a}.bin`:a);if(!Object.hasOwn(l,t))throw new Error("Model missing from pack");return Mt(G(l[t]),-25)}let e=await tt(`mesh-${t}.bin`);return Mt(e,u.models[t].view)}function ht(t){return[Math.sin(t.yaw),Math.cos(t.yaw),Math.sin(t.pitch),Math.cos(t.pitch)]}function $t(t,e,a,l){let[m,M,w,x]=ht(l),F=t.vertices,R=1/0,E=-1/0,P=-1/0,X=1/0;for(let q=0;q<t.count*7;q+=7){let Y=F[q],N=F[q+1],et=F[q+2],Q=M*Y-m*N,J=(m*Y+M*N)*w+et*x;R=Math.min(R,Q),E=Math.max(E,Q),P=Math.max(P,J),X=Math.min(X,J)}let L=Math.min(.81*e/Math.max(.3,E-R),.78*a/Math.max(.38,P-X))*l.zoom;return[2*L/e,2*L/a,-(R+E)*L/e,-(X+P)*L/a]}var ze=`#version 300 es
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
}`,Gt=`#version 300 es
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
}`;function Wt(t,e){function a(E){let P=e.createProgram();if(!P)throw new Error("Program");for(let[X,L]of[[e.VERTEX_SHADER,ze],[e.FRAGMENT_SHADER,E]]){let q=e.createShader(X);if(!q)throw new Error("Shader");if(e.shaderSource(q,L),e.compileShader(q),!e.getShaderParameter(q,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(q)??"Shader");e.attachShader(P,q),e.deleteShader(q)}if(e.linkProgram(P),!e.getProgramParameter(P,e.LINK_STATUS))throw new Error("Could not link shaders");return{prog:P,basis:e.getUniformLocation(P,"basis"),scale:e.getUniformLocation(P,"scale"),pass:e.getUniformLocation(P,"shadowPass")}}let l=a(`#version 300 es
precision highp float;
void main(){}`),m=a(Gt),M=e.createFramebuffer(),w=e.createTexture(),x=e.createBuffer();if(!M||!w||!x)throw new Error("Graphics allocation");let F=Math.min(1536,e.getParameter(e.MAX_TEXTURE_SIZE));e.bindTexture(e.TEXTURE_2D,w),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,F,F,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null);for(let E of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(e.TEXTURE_2D,E,e.LINEAR);for(let E of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,E,e.CLAMP_TO_EDGE);if(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,M),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,w,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.bindBuffer(e.ARRAY_BUFFER,x);for(let[E,P,X]of[[0,3,0],[1,4,12]])e.enableVertexAttribArray(E),e.vertexAttribPointer(E,P,e.FLOAT,!1,28,X);let R;return{kind:"webgl2",upload(E){R=E,e.bufferData(e.ARRAY_BUFFER,E.vertices,e.STATIC_DRAW)},render(E){let{width:P,height:X}=t,L=ht(E);e.bindTexture(e.TEXTURE_2D,null),e.useProgram(l.prog),e.uniform1i(l.pass,1),e.uniform4fv(l.basis,L),e.bindFramebuffer(e.FRAMEBUFFER,M),e.viewport(0,0,F,F),e.clear(e.DEPTH_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,R.count),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,w),e.useProgram(m.prog),e.uniform1i(m.pass,0),e.uniform4fv(m.basis,L),e.uniform4fv(m.scale,$t(R,P,X,E)),e.viewport(0,0,P,X),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let q=E.pitch>0?R.count+6:R.count;e.drawArrays(e.TRIANGLES,0,q)}}}function fe(t){let e=t.getContext("2d");if(!e)throw new Error("Missing renderer");let a,l;return{kind:"canvas2d",upload(m){a=m,l=new Float32Array(3*m.count)},render(m){let[M,w,x,F]=ht(m),{width:R,height:E}=t,P=e.createImageData(R,E),X=new Float32Array(R*E).fill(1/0),[L,q,Y,N]=$t(a,R,E,m),et=a.vertices,Q=l;for(let J=0,Z=0;J<a.count*7;J+=7,Z+=3){let it=M*et[J]+w*et[J+1];Q[Z]=(1+Y+L*(w*et[J]-M*et[J+1]))*.5*R,Q[Z+1]=(1-N-q*(x*it+F*et[J+2]))*.5*E,Q[Z+2]=F*it-x*et[J+2]}for(let J=0,Z=3;J<Q.length;J+=9,Z+=21){let it=Q[J],lt=Q[J+1],xt=Q[J+2],At=Q[J+3]-it,Bt=Q[J+4]-lt,St=Q[J+5]-xt,H=Q[J+6]-it,ct=Q[J+7]-lt,dt=Q[J+8]-xt,wt=At*ct-Bt*H;if(Math.abs(wt)<.01)continue;let Pt=Math.max(0,Math.floor(Math.min(it,Q[J+3],Q[J+6]))),vt=Math.min(R-1,Math.ceil(Math.max(it,Q[J+3],Q[J+6]))),_t=Math.max(0,Math.floor(Math.min(lt,Q[J+4],Q[J+7]))),Dt=Math.min(E-1,Math.ceil(Math.max(lt,Q[J+4],Q[J+7]))),Xt=(St*ct-Bt*dt)/wt*L*R/2,_e=(At*dt-St*H)/wt*q*E/2,Ao=255*(.66+.48*Math.max(0,(.59*Xt+.61*_e+.53)/Math.sqrt(Xt*Xt+_e*_e+1))),$n=et[Z]*Ao,no=et[Z+1]*Ao,so=et[Z+2]*Ao;for(let Oe=_t;Oe<=Dt;Oe++)for(let ro=Pt;ro<=vt;ro++){let Ei=ro+.5-it,Ti=Oe+.5-lt,Gn=(Ei*ct-Ti*H)/wt;if(Gn<0||Gn>1)continue;let Bs=(At*Ti-Bt*Ei)/wt;if(Bs<0||Bs+Gn>1)continue;let Eo=R*Oe+ro,Ri=xt+St*Gn+dt*Bs;X[Eo]<=Ri||(X[Eo]=Ri,P.data[4*Eo]=$n,P.data[4*Eo+1]=no,P.data[4*Eo+2]=so,P.data[4*Eo+3]=255)}}e.putImageData(P,0,0)}}}var Ae=class{surface=o("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=o("viewer");spin=o("spin");preview=h("still");chooser=o("viewer-choice");constructor(){i("closer").onclick=()=>this.scale(1.17),i("farther").onclick=()=>this.scale(1/1.17),i("initial").onclick=()=>this.reset(),i("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},i("district").onclick=()=>this.show(!0),i("places").onclick=()=>this.show(!0),o("place-note").textContent=u.places.caption,i("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(o("model-area")),this.bind()}bind(){let t=this.surface;t.onpointerdown=e=>{e.button===0&&(t.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}))},t.onpointermove=e=>{let a=this.pointers.get(e.pointerId);if(!a)return;let l={x:e.clientX,y:e.clientY};if(this.pointers.size===1)this.view.yaw+=(l.x-a.x)*.011,this.view.pitch=b(this.view.pitch+(l.y-a.y)*.009,-.18,1.53),this.requestDraw();else{let m=[...this.pointers.values()].find(M=>M!==a);m&&this.scale(Math.hypot(l.x-m.x,l.y-m.y)/Math.max(1,Math.hypot(a.x-m.x,a.y-m.y)))}this.pointers.set(e.pointerId,l)},t.onpointercancel=t.onpointerup=t.onlostpointercapture=e=>{this.pointers.delete(e.pointerId)},t.onwheel=e=>{e.preventDefault(),this.scale(Math.exp(-b(e.deltaY,-150,150)*.002))},t.onkeydown=e=>{if(e.key==="ArrowLeft")this.view.yaw-=.22;else if(e.key==="ArrowRight")this.view.yaw+=.22;else if(e.key==="ArrowDown")this.view.pitch=b(this.view.pitch+.14,-.18,1.53);else if(e.key==="ArrowUp")this.view.pitch=b(this.view.pitch-.14,-.18,1.53);else if(e.key==="+"||e.key==="=")this.scale(1.17);else if(e.key==="-")this.scale(1/1.17);else if(e.key==="Home")this.reset();else return;e.preventDefault(),this.requestDraw()},t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let t=this.surface.cloneNode(!1);this.surface.replaceWith(t),this.surface=t,this.bind(),this.engine=fe(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let t=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(t)try{this.engine=Wt(this.surface,t)}catch{this.fallback()}else this.engine=fe(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(t){this.view.zoom=b(this.view.zoom*t,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let t=this.surface,e=this.engine.kind==="webgl2"?28e5:134e4,a=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(e/(t.clientWidth*t.clientHeight))),l=Math.round(t.clientWidth*a),m=Math.round(t.clientHeight*a);t.width!==l&&(t.width=l),t.height!==m&&(t.height=m),this.engine.render(this.view),t.dataset.angle=this.view.yaw.toFixed(5),t.dataset.zoom=this.view.zoom.toFixed(3)}))}show(t){this.contextView=t;let e=t||!this.mesh;this.surface.hidden=e,o("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",e),this.preview.hidden=!e;let a=t&&u.places.entries.includes(this.key);this.container.classList.toggle("places",a),o("place-note").hidden=!a,a?(this.preview.src=D("landmarks.webp"),this.preview.alt=u.places.alt,this.spin.textContent=""):t?(this.preview.src=D(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(u.districts[this.key])} год`):(e&&(this.preview.alt="Модель на нейтральном фоне",u.models[this.key]?this.preview.src=O(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),c(i("district"),t&&!a),c(i("places"),a),c(i("rotate"),!t)}failed=!1;async set(t,e,a){this.study=e,this.row=a;let l=++this.revision;this.key=t,this.mesh=void 0;let m=Object.hasOwn(u.districts,t),M=u.places.entries.includes(t);this.failed=!1,i("district").hidden=!m,i("places").hidden=!M,this.chooser.hidden=!m&&!M,this.preview.onerror=()=>{l===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(m&&this.contextView&&!this.container.classList.contains("places"));try{let w=e?e(t,a):await Vt(t);if(this.revision!==l)return;this.init().upload(w),this.mesh=w,this.surface.dataset.key=t,this.reset(),this.show(this.contextView)}catch{this.revision===l&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(t){this.container.classList.toggle("wide",t);for(let e of v("story").querySelectorAll(".top, .story-track, .locator, #story-text"))e.inert=t;y(i("screen"),t?"Свернуть модель":"Развернуть модель"),i("screen").replaceChildren(I(t?"close":"expand")),t&&i("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Ee=0,Te=-1,Pe=0,wn=0,yo="",go=new Ae,he=v("story"),Ze=f("history"),Co=0;function Ar(t){let e=g.findIndex(l=>l>=t[1]&&l<t[2]),a=e;if(e>=0)for(;a<A&&g[a+1]<t[2];)a++;return[e,a]}function ws(t,e){let[a,l]=Ar(t);return a<0?e:b(e,a,l)}function Ms(){let t=zr();if(yo)t.set("object",yo);else if(Ee){let e=ot(Ee)[0];t.set("object",u.sites[e]?e:String(Ee)),t.set("year",String(g[Te]))}return t}function Er(t){let e=o("related"),a=o("related-links");e.hidden=t.length===0,a.replaceChildren();for(let l of t){let m=k("button",u.models[l].name);m.dataset.target=l,m.append(I("right")),m.onclick=()=>{Tr(l)},a.append(m)}}function Tr(t,e=gt[kt]){return Object.hasOwn(u.essays,t)?Fr(t):Lo(u.sites[t].row,e,!0)}function Rr(){v("directory").open&&v("directory").close(),o("share-state").replaceChildren(),i("share").hidden=u.offline,y(i("share"),"Скопировать ссылку"),wo("story"),o("notes").scrollTop=0,o("story-body").scrollTop=0}async function Fr(t){let e=u.essays[t],a=qo();s?.stop();try{if(await st(),Qe!==a)return;++Pe,clearTimeout(Co),Ee=0,wn=0,Te=-1,yo=t,he.classList.add("essay"),o("order-action").hidden=!0,i("city-focus").hidden=!0,o("story-type").textContent=e.category,o("story-title").textContent=u.models[t].name,o("duration").textContent="Иллюстрация вне карты",o("fact").textContent=e.lead,o("dimensions").textContent="",o("approximation").textContent=e.note,o("phases").hidden=!0,o("phases").replaceChildren();let l=o("essay-text");l.replaceChildren(),l.hidden=!1;for(let[m,M]of e.sections)l.append(k("h3",m),k("p",M));Er(e.related),o("accuracy").open=!0,_(o("references"),[...e.sections.flatMap(([,,m])=>m),...u.places.entries.includes(t)?u.places.references:[]]),Rr(),to(Ms()),go.set(t)}catch{if(Qe!==a)return;v("directory").open?o("count").textContent=xo:Ir(xo)}}function Mn(t,e){if(g[e]>=2020&&t===qe&&ot(t)[0]===xs)return gn;if(g[e]>=2020&&t===Ke&&ot(t)[0]===gs)return ys;if(g[e]<2026&&Ie.has(ot(t)[0]))return $i}function Sr(t,e){yo="",i("city-focus").hidden=!u.city,he.classList.remove("essay"),o("essay-text").hidden=!0,o("essay-text").replaceChildren();let a=ot(t),l=a[0],m=u.models[l],[M,w,x]=Xa(a),F=Mn(t,e),R=F===ys,E=u.sites[l]?"Архитектура и памятники":a[6]==="survey"?"По контуру карты":u.landscape[a[6]]?.[2]??As[a[6]][0];o("story-type").textContent=`${E} · № ${t}`,o("story-title").textContent=R?br:F===gn?gr:No(a),Er(u.related[l]??[]),o("fact").textContent=M,o("approximation").textContent=w,o("duration").textContent=`В модели ${Cr(a)}`,o("dimensions").textContent=m?`Габариты модели ${m.size.map(d).join(" × ")} м.`:"";let P=o("references");if(_(P,x),a[8]){let Q={n:"node",r:"relation",w:"way"}[a[8][0]];Q&&z(P,`Место на OpenStreetMap · ${a[8]}`,`https://www.openstreetmap.org/${Q}/${a[8].slice(1)}`)}R&&(o("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",o("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.",z(P,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),z(P,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/")),F===gn&&(o("fact").textContent="Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.",o("approximation").textContent="Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.",o("duration").textContent="Современный облик в атласе с 2020 года.",z(P,"Архитектурное бюро ДК · фотографии и план","https://www.dainov-dk.ru/ru/projects/39"));let X=o("phases");X.replaceChildren();let L=at(t);if(X.hidden=L.length<2,!X.hidden)for(let Q of L){let J=ot(Q),Z=k("button",String(J[1]));y(Z,`${No(J)} · ${J[1]}`),c(Z,t===Q),Z.onclick=()=>{Lo(Q,T(J[1]),!0)},X.append(Z)}let q=i("first"),Y=i("last"),[N,et]=Ar(a);q.hidden=N<0,Y.hidden=et<0||et===N,q.hidden||(q.textContent=`Первый · ${g[N]}`),Y.hidden||(Y.textContent=`Последний · ${g[et]}`),q.onclick=()=>{Je(N)},Y.onclick=()=>{Je(et)},wn=t,go.set(l,Mn(t,e),t)}function ks(t){S(Ze,t),i("prior").disabled=t<=0,i("following").disabled=t>=A}async function Je(t,e=Ee){if(!e||!he.open)return;clearTimeout(Co);let a=++Pe,l=b(t,0,A),m=g[l];ks(l),o("order-action").hidden=!0;let M=ut(e,l),w=M??e;i("city-focus").disabled=!0,o("visibility").textContent=`Карта ${m} года…`;try{let x=await s.inspect(w,l);if(a!==Pe||!he.open)return;if(!x)throw new Error("Cannot display this date");i("city-focus").disabled=!1;let F=ws(ot(w),l);if(o("city-focus-label").textContent=F===l?"Показать на 3D-карте":`Показать на 3D-карте · ${g[F]} год`,(wn!==w||go.study!==Mn(w,l))&&Sr(w,l),o("order-action").hidden=!M||!xa(u,K,w),Ee=w,Te=l,y(i("share"),"Скопировать ссылку"),o("share-state").textContent="",to(Ms()),M)o("visibility").textContent=`${m} год · объект на 3D-карте`;else{let R=at(w),E=m<ot(R[0])[1],P=m>=ot(R[R.length-1])[2];o("visibility").textContent=E?`В ${m} году объекта ещё нет.`:P?`В ${m} году этого объекта уже нет.`:`В ${m} году на этом месте перерыв между постройками.`}}catch{if(a!==Pe)return;o("visibility").textContent=xo,Te>=0&&ks(Te),i("city-focus").disabled=Te<0}}async function Lo(t,e,a=!1){let l=qo();s?.stop();try{if(await st(),Qe!==l)return;t=K.redirects[t]??t;let m=ot(t),M=e;if(M<0&&(M=gt[kt]),a&&(M=ws(m,M)),Qe!==l)return;(!he.open||yo)&&(Ee=t,Te=M,Sr(t,M)),Rr(),await Je(M,t)}catch{if(Qe!==l)return;v("directory").open?o("count").textContent=xo:Ir(xo)}}function ja(t){i("city-focus").onclick=()=>{if(!Ee||Te<0)return;let e=Ee,a=ws(ot(e),Te);he.addEventListener("close",()=>t(e,a),{once:!0}),he.close()},he.addEventListener("cancel",e=>{go.expanded()&&(e.preventDefault(),go.expand(!1))}),he.addEventListener("close",()=>{he.open||(s?.stop(),Pe++,qo(),clearTimeout(Co),go.close(),yo="",he.classList.remove("essay"),Ee=0,wn=0,Te=-1,to())}),Ze.oninput=()=>{let e=Ze.valueAsNumber;Pe++,s?.stop(),i("city-focus").disabled=!0,ks(e),o("visibility").textContent=`Год ${g[e]}`,clearTimeout(Co),Co=window.setTimeout(()=>{Je(e)},90)},Ze.onchange=()=>{Je(Ze.valueAsNumber)},i("prior").onclick=()=>{Je(Ze.valueAsNumber-1)},i("following").onclick=()=>{Je(Ze.valueAsNumber+1)},i("share").onclick=async()=>{let e=Pe,a=Ms(),l=location.origin+location.pathname+"#"+a.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(l),e!==Pe)return;o("share-state").textContent="Ссылка на этот объект скопирована.",y(i("share"),"Ссылка скопирована")}catch{if(e!==Pe)return;let m=o("share-state"),M=k("input");M.value=l,M.readOnly=!0,M.setAttribute("aria-label","Ссылка на объект"),m.replaceChildren(M),M.focus(),M.select()}}}var gt={a:0,b:A},kt="b",Qe=0;function qo(){return++Qe}function Uo(t,e,a){g.includes(t)&&g.includes(e)&&(gt.a=T(t),gt.b=T(e)),kt=a}var xo="Не удалось загрузить данные. Попробуйте ещё раз.";function wo(t){s?.stop(),Qe++;let e=v(t);e.open||e.showModal()}function Ir(t){re(t)}function zr(){let t=g[gt.a],e=g[gt.b],a=new URLSearchParams;return a.set("compare",`${t},${e}`),kt==="a"&&a.set("active","a"),s?.save(a),a}function to(t=zr()){let e=`#${t.toString().replaceAll("%2C",",")}`;!u.offline&&location.hash!==e&&history.replaceState(null,"",e)}function Pr(t){let e=u.timeline[0];for(let a of u.timeline){if(a[0]>t)break;e=a}return e}function _r(t){return s.choose(b(t,0,A))}function Dr(){o("dates-side").textContent=`3D-карта · ${g[gt[kt]]}`;let t=f("jump");t.value=String(g[gt[kt]]),o("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let e=o("event-list");e.replaceChildren();let a;for(let[l,m]of u.timeline){let M=k("button");M.append(k("b",String(l)),k("span",m)),M.onclick=()=>{v("events").close(),_r(T(l))},l<=g[gt[kt]]&&(a=M),e.append(M)}a?.setAttribute("aria-current","true"),wo("events"),o("events").querySelector(".dialog-body")?.scrollTo(0,0)}function Ba(){f("jump").oninput=()=>{let t=f("jump").valueAsNumber;o("nearest").textContent=Number.isFinite(t)&&t>=1010&&t<=2026?`Откроется карта ${g[T(t)]} года.`:"Выберите год с 1010 по 2026."},o("go").onsubmit=t=>{t.preventDefault();let e=T(f("jump").valueAsNumber);v("events").close(),_r(e)}}var As={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},No=t=>K.houses[t[0]]?.[0]??(t[6]==="lyceum"?"Демидовский лицей":u.models[t[0]]?.name??"Объект"),Cr=t=>t[2]>2026?`с ${t[1]} года`:`${t[1]}–${t[2]-1}`,Es=t=>t.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),Va=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),Lr={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},$a={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function Ga(){let t=new Map;return K.objects.forEach((e,a)=>{!e||!Object.hasOwn(u.landscape,e[6])||(t.has(e[6])||t.set(e[6],[]),t.get(e[6]).push(a))}),t}function Xa(t){let e=t[0],a=K.houses[e],l=u.landscape[t[6]];if(l)return[l[2],l[3],l[4]];if(u.stories[e])return u.stories[e];if(a){let[,x,F,R,E,P,X,L,q]=a,Y={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(E?L==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+F+(X?" по данным карты":" по оценке")+". Высота стен "+d(x)+" м"+(P?" по данным карты":" по расчёту")+". Крыша "+(Y[R]??R)+(q?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",L]]}let[,m,M]=As[t[6]],w=t[6]==="tree"||t[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[m,w,M]}var kn="sites",An=36,Ts=0,qr=new Map;function Ha(t,e){let a=qr.get(t);if(a)return a;let l=Es([No(e),e[0],e[8],As[e[6]]?.[0],u.landscape[e[6]]?.[2],Lr[e[0]],$a[e[7]]].join(" "));return qr.set(t,l),l}function Ur(t,e,a,l){let m=k("button",void 0,"item");if(u.models[t]){let w=k("img");w.alt="",w.width=132,w.height=88,w.loading="lazy",w.src=O(t),m.append(w)}else m.append(k("span",`№ ${l}`,"overline"));let M=k("span",e,"name");return M.append(k("small",a)),m.append(M,I("right")),m}function Wa(t,e){if(typeof t=="string"){let w=Ur(t,u.models[t].name,u.essays[t].category);return w.dataset.essay=t,w.onclick=()=>{Tr(t)},w}let a=ot(t),l=Mn(t,e),m=l===ys?br:l===gn?gr:No(a),M=Ur(a[0],m,`${Cr(a)} · № ${t}`,t);return M.dataset.row=String(t),M.onclick=()=>{Lo(t,e,!0)},M}async function En(t=!0){let e=++Ts,a=gt[kt],l=kn,m=o("rows"),M=o("count");i("more").hidden=!0,t&&(An=36,o("matches").scrollTop=0,m.replaceChildren());for(let w of document.querySelectorAll("[data-filter]"))c(w,w.dataset.filter===kn);M.textContent="Открываем каталог…";try{await st();let w=K;if(e!==Ts||!v("directory").open)return;let x=Es(f("search").value),F=x&&/^\d+$/.test(x)?Number(x):0,R=x.split(" ").filter(Boolean).map(Z=>Va.get(Z)??Z),E=Z=>R.every(it=>Z.includes(it)),P=[],X=g[a]<2020?null:Da(x)&&w.objects[Ke]?.[0]===gs?Ke:La(x)&&w.objects[qe]?.[0]===xs?qe:null,L=Z=>{if(w.redirects[Z]){if(!F)return;Z=w.redirects[Z]}let it=w.objects[Z];if(it&&!(l==="frame"&&!yt(Z,g[a]))&&!(F&&Z!==(w.redirects[F]??F))){if(!F&&R.length){let lt=Ha(Z,it);if(!E(lt)&&Z!==X)return}P.push(Z)}},q=R.length>0&&!F,Y=(Z,it)=>ot(Z)[1]-ot(it)[1];if(l==="sites"&&!F){for(let{row:Z}of Object.values(u.sites))L(Z);if(X&&L(X),R.length){let Z=new Set;for(let[it,lt]of Ga())for(let xt of lt){let At=it+"/"+ot(xt)[0];Z.has(At)||(Z.add(At),L(xt))}}q&&P.sort(Y)}else if(F)L(F);else{for(let it=1;it<w.objects.length;it++)L(it);let Z=it=>{let lt=ot(it);return u.sites[lt[0]]?0:lt[6]==="survey"?1:lt[6]==="grove"?3:2};P.sort((it,lt)=>{let xt=Z(it);return xt-Z(lt)||(q&&xt===0?Y(it,lt):0)})}let N=l==="frame"||F?[]:Object.keys(u.essays).filter(Z=>E(Es([u.models[Z].name,u.essays[Z].category,Lr[Z]].join(" ")))),et=q&&l==="sites"?[...P,...N]:[...N,...P],Q=et.length;M.textContent=Q?`Найдено ${d(Q)}${l==="frame"&&a>=0?` · ${g[a]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let J=document.createDocumentFragment();for(let Z of et.slice(0,An))J.append(Wa(Z,a));m.replaceChildren(J),i("more").hidden=Q<=An}catch{e===Ts&&(M.textContent=xo)}}function Nr(t=""){kn="sites";let e=f("search");e.value=t,wo("directory"),En()}function Ya(){i("locate").onclick=()=>Nr(),f("search").oninput=()=>{En()},i("more").onclick=()=>{An+=36,En(!1)};for(let t of document.querySelectorAll("[data-filter]"))t.onclick=()=>{kn=t.dataset.filter??"sites",En()}}var Rs=["map","walk","run","fly"],Or=Rs.slice(1),jr=6,Br=1500;function Jt(t){return t.mode==="walk"||t.mode==="run"}function Vr(t,e=!1){return t.mode==="run"||e?5:2.9}var Oo={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Fs(t,e){return{...Oo,tilt:t<e*.8?47:Oo.tilt}}var jo=Math.PI/180,Tn=t=>Math.sin(jo*t),Rn=t=>Math.cos(jo*t);function Bo(t,e){let[a,l]=e.origin,[m,M]=e.grid;return t.x=b(t.x,a+6,a+(m-1)*e.cell-6),t.y=b(t.y,l+6,l+(M-1)*e.cell-6),t.heading=(t.heading%360+540)%360-180,t.tilt=b(t.tilt,t.mode==="map"?12:-77,Jt(t)?74:90),t.distance=t.mode==="fly"?b(t.distance,jr,Br):b(t.distance,18,7200),t}function Ss(t,e,a=Oo){let l=t?.split(",");if(!l||l.length!==6||!l.every(P=>/^-?\d{1,5}(\.\d{1,4})?$/.test(P)))return{...a};let[m,M,w,x,F,R]=l.map(Number),E=Rs[R];return E?Bo({x:m,y:M,distance:w,heading:x,tilt:F,mode:E},e):{...a}}function Fn(t){return[t.x,t.y,t.distance,t.heading,t.tilt,Rs.indexOf(t.mode)].map(e=>Math.round(e*100)/100).join(",")}function Sn(t,e,a){let l=Tn(t.heading),m=Rn(t.heading),M=Tn(t.tilt),w=Rn(t.tilt),x=[l*w,m*w,-M],F=[m,-l,0],R=[l*M,m*M,w],E=t.mode==="map",P=E?t.distance:0,X=t.x-P*x[0],L=t.y-P*x[1],q=Math.max(0,e.level(t.x,t.y)),Y=E?Math.max(q+Math.min(11,P*.09)+P*M,e.level(X,L)+2):q+(Jt(t)?1.72:t.distance),N=(E?.41:.57)*Math.max(1,Math.min(1.7,.87/a));return{eye:[X,L,Y],right:F,up:R,forward:x,horizontal:N*a,vertical:N,near:E?Math.max(.35,P*.005):.14,far:15e3}}function Ka(t,e,a,l){let m=e-t.eye[0],M=a-t.eye[1],w=l-t.eye[2],x=R=>R[0]*m+R[1]*M+R[2]*w,F=x(t.forward);return{x:.5+x(t.right)/(2*F*t.horizontal),y:.5-x(t.up)/(2*F*t.vertical),depth:F}}function Is(t,e,a,l){let m=(a*2-1)*t.horizontal,M=(1-l*2)*t.vertical,w=t.forward.map((P,X)=>P+m*t.right[X]+M*t.up[X]);if(w[2]>-.1)return;let[x,F,R]=t.eye,E=-R/w[2];for(let P=0;P<4;P++)E=(Math.max(0,e.level(x+E*w[0],F+E*w[1]))-R)/w[2];if(!(E<=0||E>t.far))return{x:x+E*w[0],y:F+E*w[1]}}function eo(t,e,a){let l=Tn(t.heading),m=Rn(t.heading);t.x+=e*m+a*l,t.y+=a*m-e*l}function Za(t,e,a,l,m=.5,M=.5){let w=Is(Sn(t,e,a),e,m,M);t.distance=b(t.distance*l,18,7200);let x=Is(Sn(t,e,a),e,m,M);w&&x&&(t.x+=w.x-x.x,t.y+=w.y-x.y)}var zs=new TextDecoder("utf-8",{fatal:!0});function bt(t){if(!t)throw new Error("Повреждены данные 3D-карты")}function Ja(t,e){let a=new DataView(e).getUint32(0,!0);bt(a%4===0&&a+4+4*t.count*(13+t.eras.length)===e.byteLength);let l=JSON.parse(zs.decode(new Uint8Array(e,4,a))),m=new Float32Array(e,4+a);bt(l.format===t.format&&m.every(Number.isFinite)&&l.binding.length===3&&l.binding[0]===u.world&&l.binding[1]===u.catalogue&&l.binding[2]===u.assets["profiles.bin"]&&l.dates.length===g.length&&l.extra.length+u.count===t.count&&Object.keys(l.houses).length+u.blocks===t.blocks);for(let[w,x,F,R,E]of l.dates){bt(t.eras.includes(w)&&t.seasons.includes(x)&&t.seasons.includes(F)&&Number.isFinite(R)&&R>=0&&R<=1&&E.length<100);for(let[P,X,L]of E)bt(Number.isInteger(P)&&P>0&&P<=u.count&&ot(P)[6]==="navigation"&&Number.isFinite(X)&&Number.isFinite(L))}for(let w of l.extra){let[x,F,R]=w;bt(w.length===11&&Number.isInteger(F)&&Number.isInteger(R)&&F>=1010&&F<R&&R<=2027&&(w[6]==="tree"&&x==="tilia"||w[6]==="survey"&&Object.hasOwn(l.houses,x)))}let M=new Set;for(let w of t.quarters){let x=l.quarters[w];bt(x.length>0&&Object.hasOwn(u.assets,`city3d-tile-${w}.bin`));for(let F of x){bt(Number.isInteger(F)&&F>0&&F<=t.count&&!M.has(F));let R=F<=u.count?ot(F)[0]:l.extra[F-u.count-1][0];bt(Object.hasOwn(K.houses,R)||Object.hasOwn(l.houses,R)&&l.houses[R][9]===`city3d-tile-${w}.bin`),M.add(F)}}return bt(M.size===t.blocks),{plan:l,fields:m}}function $r(t,e,a,l){let[m,M]=t.grid;bt(a.byteLength===m*M*2);let w=new Int16Array(a),x=new Float32Array(w.length),F=0;for(let E=0;E<x.length;E++){F=(E%m===0?0:F)+w[E];let P=F*.01+(l?.values[E]??0);bt(P>=-100&&P<=300),x[E]=P}return{era:e,values:x,level:(E,P)=>{let X=(E-t.origin[0])/t.cell,L=(P-t.origin[1])/t.cell;if(X<0||X>=m-1||L<0||L>=M-1)return-20;let q=Math.floor(X),Y=Math.floor(L),N=Y*m+q,et=X-q,Q=L-Y;return(x[N]*(1-et)+x[N+1]*et)*(1-Q)+(x[N+m]*(1-et)+x[N+m+1]*et)*Q}}}var Qa={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},tc=[0,1,3,3,2,0];function In(t,e,a=!1){let{count:l,origin:m,size:M,parts:w}=Tt(t),x=new Float32Array(l*4),F=new Uint32Array(x.buffer),R=0;for(let{points:P,rgbm:X}of w){let L=e.get(X);bt(L!==void 0);let q=a&&L===5;q&&bt(P.length%18===0);let Y=X&16777215|(q?11:L)<<24;for(let N=0;N<P.length;N+=3)x[R++]=m[0]+M[0]*(P[N]/65535),x[R++]=m[1]+M[1]*(P[N+1]/65535),x[R++]=m[2]+M[2]*(P[N+2]/65535),F[R++]=q?Y|tc[N/3%6]<<28:Y}let E=Math.hypot(...m.map((P,X)=>Math.max(Math.abs(P),Math.abs(P+M[X]))));return bt(E>0&&E<2e3),{data:x,radius:E,top:m[2]+M[2],bottom:m[2]}}function Gr(t,e){let a=e.reduce((M,w)=>M+(t.get(ot(w)[0])?.data.length??0)/4,0),l=new Float32Array(a*5),m=0;for(let M of e){let w=ot(M)[0],x=t.get(w);bt(x),(M===Ke&&w===gs||M===qe&&w===xs)&&(l.facades??=[]).push({id:M,start:m/5,end:m/5+x.data.length/4});for(let F=0;F<x.data.length;F+=4)l[m++]=x.data[F],l[m++]=x.data[F+1],l[m++]=x.data[F+2],l[m++]=x.data[F+3],l[m++]=M}return l}var ec=class Oa{constructor(e,a,l,m,M){this.meta=e,this.plan=a,this.fields=l,this.base=m;for(let[R,E]of Object.entries(a.palette)){bt(/^[0-9a-f]{8}$/.test(R));let P=R.match(/../g)??[];this.palette.set(Number.parseInt(P.reverse().join(""),16),Qa[E]??0)}let{base:w,overview:x}=JSON.parse(zs.decode(M)),F=new Map;for(let R=1;R<=e.count;R++){let E=R>u.count?a.extra[R-u.count-1][0]:ot(R)[0];if(this.forms.has(E)||(bt(Object.hasOwn(w,E)),this.forms.set(E,In(G(w[E]),this.palette))),K.redirects[R]||Object.hasOwn(K.houses,E)||Object.hasOwn(a.houses,E))continue;let P=F.get(E)??[];P.push(R),F.set(E,P)}for(let[R,E]of F){let P=this.forms.get(R);bt(P&&Object.hasOwn(u.assets,`mesh-${R}.bin`)),this.groups.push({key:R,rows:E,form:P,coarse:Object.hasOwn(x,R)?In(G(x[R]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(R)||["tree","garden","grove","avenue"].includes(ot(E[0])[6])})}this.tiles=new Map(e.quarters.map(R=>[R,a.quarters[R]])),bt(Object.keys(w).length===this.forms.size&&Object.keys(x).every(R=>F.has(R))),pt(a.extra,a.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(e,a){let l=u.city;bt(l?.format==="Y3D1"&&l.grid.every(E=>Number.isInteger(E)&&E>1&&E<=4096)&&l.count>=u.count&&l.count<=1e5&&l.cell>0&&l.cell<=20);let m=l.eras[l.eras.length-1],[M,w,x]=await Promise.all([tt("city3d-layout.bin",e,a),tt("city3d-forms.bin",e,a),tt(`city3d-land-${m}.bin`,e,a),st()]);e.throwIfAborted();let{plan:F,fields:R}=Ja(l,M);return new Oa(l,F,R,$r(l,m,x),w)}async detail(e,a){let l=await tt(e,a);if(e.startsWith("mesh-"))return In(l,this.palette).data;let m=Number(e.slice(12,-4)),M=this.tiles.get(m),w=JSON.parse(zs.decode(l));bt(M&&Object.keys(w).length===M.length);let x=new Map;for(let F of M){let R=ot(F)[0];bt(Object.hasOwn(w,R)),x.set(R,In(G(w[R]),this.palette,!0))}return Gr(x,M)}epoch(e,a,l){let[m,M,w,x,F]=this.plan.dates[e];bt(m===a.era);let R=this.meta.count,E=this.fields,P=this.meta.eras.indexOf(m)+13,X=Wr(g[e]),L=Na(g[e],X,this,ot),q=new Float32Array(Math.ceil(((L?.count??R)+1)/256)*4096);for(let N=0;N<R;N++){let et=N+1,Q=ot(et),J=et*16;q[J]=E[N],q[J+1]=E[R+N],q[J+2]=E[P*R+N],q[J+3]=E[2*R+N];for(let Z=0;Z<3;Z++)q[J+4+Z]=E[(3+Z)*R+N],q[J+8+Z]=E[(6+Z)*R+N],q[J+12+Z]=E[(9+Z)*R+N];q[J+7]=E[12*R+N],q[J+11]=K.redirects[et]||!yt(et,g[e])?Q[2]:Q[1],q[J+15]=Q[2]}for(let[N,et]of this.plan.growth){let Q=et[e];if(Q)for(let J=4;J<=6;J++)q[N*16+J]*=Q}for(let[N,et,Q]of F)q[N*16]=et,q[N*16+1]=Q;l&&Sa(q,ot,l.clearings),L?.apply(q,a);let Y;if(g[e]<2026){let N=new di(this,{index:e,positions:q,surface:a,park:L},void 0,!0),et=L?Q=>ot(L.publicId(Q)):ot;Y=Vi(L??this,g[e],X,q,a,et,N)}return{forest:Y,index:e,surface:a,covers:[M,w],blend:x,positions:q,gardens:X,park:L,gardenKey:X.join("/")+(L?"/vlas-modern":""),december:l}}async prepare(e,a,l){let m=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let x of a)m.set(x.surface.era,Promise.resolve(x.surface));let M=new Map;for(let x of new Set(e)){let F=a.find(X=>X.index===x);if(F){M.set(x,Promise.resolve(F));continue}let R=this.plan.dates[x][0],E=m.get(R)??tt(`city3d-land-${R}.bin`,l).then(X=>$r(this.meta,R,X,this.base));m.set(R,E);let P=g[x]===2026?tt("city3d-december.bin",l).then(Ia):void 0;M.set(x,Promise.all([E,P]).then(([X,L])=>this.epoch(x,X,L)))}let w=new Map(await Promise.all(Array.from(M,async([x,F])=>[x,await F])));return e.map(x=>{let F=w.get(x);return bt(F),F})}};function Xr([t,e]){return{x:(t.x+e.x)/2,y:(t.y+e.y)/2,span:Math.max(3,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x)}}function Vo(t){t.mode!=="map"&&(t.distance=t.mode==="fly"?Math.max(100,t.distance*1.6):Math.min(t.distance,260),t.mode="map",t.tilt=42)}function oc(t,e){let a=new Set,l=new Map,m=o("city-stick"),M=o("city-pins"),w=m.querySelector("span"),x={x:0,y:0},F=0,R=0,E,P=!1,X=0;function L(H){let ct=e.current();if(!ct||!u.city)return;let dt=ct.display.view,wt=dt.mode;H(dt),wt!=="map"&&dt.mode==="map"&&At(),Bo(dt,u.city),e.move()}function q(H,ct){let dt=e.current();if(!dt)return;let{display:wt,renderer:Pt}=dt;L(vt=>{if(vt.mode==="fly"){vt.distance/=H;return}if(Jt(vt)){H>1?Vo(vt):dt.streets?.move(vt,0,.45*Vr(vt));return}let _t=t.getBoundingClientRect(),Dt=wt.layout==="side"?2:1,Xt=ct?(ct.x-_t.left)/_t.width*Dt:.5,_e=ct?(ct.y-_t.top)/_t.height:.5;Za(vt,Pt.surface(),_t.width/_t.height/Dt,H,Xt-Math.floor(Xt),_e)})}function Y(H,ct){let dt=e.current();if(!dt)return;let{renderer:wt,display:Pt}=dt,vt=t.getBoundingClientRect(),_t=vt.width/(Pt.layout==="side"?2:1);L(Dt=>{let Xt=ct.x-H.x,_e=ct.y-H.y;if(Dt.mode!=="map"||P){Dt.heading+=Xt*(Dt.mode==="map"?.28:-.25),Dt.tilt-=_e*.2;return}let js=wt.surface(),Ao=Sn(Dt,js,_t/vt.height),$n=ro=>Is(Ao,js,(ro.x-vt.left)/_t-X,(ro.y-vt.top)/vt.height),no=$n(H),so=$n(ct),Oe=2*Ao.vertical*Dt.distance/vt.height;no&&so&&Math.hypot(no.x-so.x,no.y-so.y)<Math.max(12,Oe*Math.hypot(Xt,_e)*9)?(Dt.x+=no.x-so.x,Dt.y+=no.y-so.y):eo(Dt,-Xt*Oe,_e*Oe/Math.max(.22,Math.sin(jo*Dt.tilt)))})}t.oncontextmenu=M.oncontextmenu=H=>H.preventDefault(),t.onpointerdown=M.onpointerdown=H=>{if(!e.current()||H.button>2||l.size>=2)return;let ct=H.target instanceof HTMLButtonElement?H.target:void 0;if(ct&&H.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(H.pointerId),l.set(H.pointerId,{x:H.clientX,y:H.clientY}),l.size>1){E=void 0;return}P=H.button!==0||H.shiftKey,X=e.current()?.display.layout==="side"&&H.clientX-t.getBoundingClientRect().left>=t.clientWidth/2?1:0,E=P?void 0:{x:H.clientX,y:H.clientY,pin:ct}},t.onpointermove=H=>{let ct=l.get(H.pointerId);if(!ct)return;let dt={x:H.clientX,y:H.clientY};if(E&&Math.hypot(E.x-dt.x,E.y-dt.y)<5)return;E=void 0;let wt=l.size===2?Xr([...l.values()]):void 0;if(l.set(H.pointerId,dt),!wt)return Y(ct,dt);let Pt=Xr([...l.values()]),vt=e.current();vt&&!Jt(vt.display.view)&&q(wt.span/Pt.span,Pt),L(_t=>{_t.heading+=(wt.angle-Pt.angle)/jo,_t.tilt-=(Pt.y-wt.y)*.25})},t.onpointerup=H=>{let ct=l.has(H.pointerId)&&l.size===1?E:void 0;if(l.delete(H.pointerId),E=void 0,ct){if(ct.pin)return ct.pin.click();let dt=t.getBoundingClientRect();e.pick((H.clientX-dt.left)/dt.width,(H.clientY-dt.top)/dt.height)}},t.onpointercancel=t.onlostpointercapture=H=>{l.delete(H.pointerId),E=void 0},t.onwheel=M.onwheel=H=>{if(!e.current()||H.ctrlKey&&H.deltaMode!==0)return;H.preventDefault();let ct=H.deltaMode===0?1:H.deltaMode===1?17:240;q(Math.exp(b(H.deltaY*ct*.0017,-.54,.54)),{x:H.clientX,y:H.clientY})};let N=()=>L(H=>{Vo(H),H.tilt=H.tilt>=89.99?Fs(t.clientWidth,t.clientHeight).tilt:90}),et=()=>L(H=>{H.heading=0}),Q=()=>L(H=>Object.assign(H,Fs(t.clientWidth,t.clientHeight)));i("city-in").onclick=()=>q(.7),i("city-out").onclick=()=>q(1/.7),i("city-plan").onclick=N,i("city-north").onclick=et,i("city-reset").onclick=Q,i("city-left").onclick=()=>L(H=>{H.heading-=22.5}),i("city-right").onclick=()=>L(H=>{H.heading+=22.5}),i("city-up").onclick=()=>L(H=>{H.tilt-=12}),i("city-down").onclick=()=>L(H=>{H.tilt+=12});for(let H of Or)i(`city-${H}`).onclick=()=>e.travel(H);let J=(...H)=>Number(H.some(ct=>a.has(ct)));function Z(H){let ct=e.current();if(!ct)return;let dt=x.x+J("KeyD","ArrowRight")-J("KeyA","ArrowLeft"),wt=x.y+J("KeyW","ArrowUp")-J("KeyS","ArrowDown"),Pt=H/Math.max(1,Math.hypot(dt,wt));L(vt=>{if(vt.heading+=(J("KeyE")-J("KeyQ"))*68*H,vt.tilt+=(J("KeyF")-J("KeyR"))*46*H,Jt(vt)){let _t=Vr(vt,J("ShiftLeft","ShiftRight"));ct.streets?.move(vt,dt*Pt*_t,wt*Pt*_t)}else if(vt.mode==="fly"){let _t=J("PageUp")-J("PageDown");vt.distance*=Math.exp(_t*H);let Dt=b(vt.distance*.55,12,240);eo(vt,dt*Pt*Dt,wt*Pt*Dt)}else eo(vt,dt*vt.distance*.46*Pt,wt*vt.distance*.46*Pt)})}function it(H){if(F=0,!e.current()||document.querySelector("dialog[open]"))return At();!x.x&&!x.y&&!St.some(ct=>a.has(ct))||(Z(b((H-R)/1e3,0,.12)),R=H,F=requestAnimationFrame(it))}function lt(){F||(R=performance.now(),Z(.04),F=requestAnimationFrame(it))}function xt(){x={x:0,y:0},w&&(w.style.transform="")}function At(){a.clear(),l.clear(),E=void 0,xt(),cancelAnimationFrame(F),F=0}function Bt(H){if(!m.hasPointerCapture(H.pointerId))return;let ct=m.getBoundingClientRect(),dt=H.clientX-ct.x-ct.width*.5,wt=H.clientY-ct.y-ct.height*.5,Pt=Math.max(26,Math.hypot(dt,wt));x={x:dt/Pt,y:-wt/Pt},w&&(w.style.transform=`translate(${x.x*26}px,${-x.y*26}px)`),lt()}m.onpointerdown=H=>{m.setPointerCapture(H.pointerId),Bt(H)},m.onpointermove=Bt,m.onpointerup=m.onpointercancel=m.onlostpointercapture=xt;let St=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",H=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&o("atlas-sections").matches(":popover-open")||H.defaultPrevented||H.metaKey||H.ctrlKey||H.altKey||o("city").hidden)return;let ct=e.current()?.display.view;if(H.key==="Escape")ct&&ct.mode!=="map"?e.travel("map"):e.exit();else{if(!ct||H.target instanceof HTMLInputElement)return;if(St.includes(H.code)){if((H.code==="PageUp"||H.code==="PageDown")&&ct.mode!=="fly")return;if(a.has(H.code))return H.preventDefault();a.add(H.code),lt()}else if(H.code==="ShiftLeft"||H.code==="ShiftRight"){Jt(ct)&&a.add(H.code);return}else if(H.code==="KeyN")et();else if(H.code==="KeyT")N();else if(H.code==="Digit0")Q();else if(H.key==="+"||H.key==="="||H.code==="NumpadAdd")q(.8);else if(H.key==="-"||H.code==="NumpadSubtract")q(1.25);else if(H.key==="Enter"&&H.target===t)e.pick(.5,.5);else return}H.preventDefault()}),window.addEventListener("keyup",H=>a.delete(H.code)),window.addEventListener("blur",At),At}var Hr=["a","b"],nc=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function Wr(t){return Object.keys(u.landscape).filter(e=>{let[a,l]=u.landscape[e];return a<=t&&t<l})}let Yr=Object.entries(u.december).filter(([,t])=>t.model),Kr=Yr.map(([,t])=>t.model),sc=new Map(Object.entries(u.december).map(([t,e])=>[e.camera.join(","),t]));function Ps(t,e){let a=Ss(u.december[t].camera.join(","),u.city),l=zt.clientWidth/Math.max(1,zt.clientHeight)/(e==="side"?2:1);if(t==="square"&&l<1.39){let m=.41*l*b(.87/l,1,1.7);a.distance=Math.max(a.distance,76/m),a.x+=6,a.y-=8}else if(t==="firebird"&&l<.47){let m=b(5.55/(.9689999999999999*l)-13,0,17);a.x-=m*Tn(a.heading),a.y-=m*Rn(a.heading),a.tilt=-Math.atan(1.55/(13+m))/jo}return Bo(a,u.city)}function Zr(t,e){let a=Fn(t);return sc.get(a)??["square","firebird"].find(l=>Fn(Ps(l,e))===a)}function _s(t){let e=o("winter-selection"),a=u.december[t];if(e.hidden=!a?.model,e.replaceChildren(),e.hidden)return;let l=k("button",a.title);y(l,"Подойти ближе · "+a.title),l.append(I("right")),l.onclick=()=>o("winter-stops").querySelector('[data-winter-look="'+t+'"]').click(),e.append(l,k("p",a.note))}function rc(t,e){let a=o("winter-tours"),l={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},m=E=>()=>{g[gt[kt]]===2026&&(pe(),v("city-spots").close(),t(Ps(E,ft.layout)),zt.focus({preventScroll:!0}))};for(let[E,P]of Object.entries(u.december)){if(P.parent)continue;let X=k("button",l[E]);X.dataset.winter=E,y(X,l[E]+" · "+P.title+" · декабрь 2026 года"),X.onclick=m(E),a.append(X);let L=k("button",P.title);L.append(I("right")),L.onclick=m(E);let q=k("section");q.append(L,k("p",P.note));let Y=k("div");Y.className="winter-looks";for(let[N,et]of Object.entries(u.december)){if(et.parent!==E)continue;let Q=k("button",et.title);Q.prepend(I("place")),Q.dataset.winterLook=N,Q.title=et.note,y(Q,et.title+" · "+et.note),Q.onclick=m(N),Y.append(Q)}Y.childElementCount&&q.append(Y),o("winter-stops").append(q)}_(o("winter-sources"),Pr(2026)[3]),_(o("sobornaya-sources"),ea);for(let[E,P,X,L,q,Y]of nc){let N=k("button",E);N.prepend(I("place")),N.append(I("right")),N.onclick=()=>{v("city-spots").close(),t({...Oo,x:P,y:X,distance:L,heading:q,tilt:Y})},o("city-stops").append(N)}i("city-places").onclick=()=>{let E=g[gt[kt]];o("winter-places").hidden=E!==2026,o("winter-notes").open=!1,_s(E===2026?Zr(ft.view,ft.layout):void 0);let P=o("street-places"),X=Rt?.epochs.find(N=>g[N.index]===E),L=Rt?.layers.get(X)?.street?.visits??[];o("sobornaya-notes").hidden=!L.some(([N])=>N==="sobornaya"),P.hidden=!L.length,P.querySelector("details").open=!1,o("street-heading").textContent="Улицы на уровне глаз · "+E;let q=o("street-stops");q.replaceChildren();for(let[N,et,Q,J,Z,it]of L){let lt=k("button",et);lt.dataset.street=N,lt.prepend(I("walk")),lt.append(I("right")),lt.onclick=()=>{pe(),v("city-spots").close(),t({x:Q,y:J,distance:60,heading:Z,tilt:it,mode:"walk"},!0),zt.focus({preventScroll:!0})},q.append(lt)}o("garden-heading").textContent="Сады и улицы · "+E;let Y=o("garden-stops");Y.replaceChildren();for(let N of Wr(E)){let[,,et,Q]=u.landscape[N],J=k("button",et);J.title=Q,J.dataset.garden=N,J.append(I("right")),J.onclick=()=>{v("city-spots").close(),t(Ss(u.gardenFocus[N].camera.join(","),u.city))};let Z=k("section");Z.dataset.area=N;let it=k("details");it.append(k("summary","История и источники"),k("p",Q));let lt=k("div",void 0,"links");if(_(lt,u.landscape[N][4]),it.append(lt),u.gardenFocus[N].walk){let xt=k("a","Прогулка по Стрелке · "+E);xt.href="/yaroslavl-walk#garden="+N+"&year="+E,it.append(xt)}Z.append(J,it),Y.append(Z)}wo("city-spots"),o("city-options").scrollTop=0};for(let E of[1010,1250,1500,1700,1800,1900,2026]){let P=k("span",String(E));P.style.left=`${100*T(E)/A}%`,o("city-ticks").append(P)}let M=o("city-seam"),w=E=>{let P=b(E,0,100);M.setAttribute("aria-valuenow",String(Math.round(P))),M.style.setProperty("--divide",`${P}%`),e(P)},x=()=>Number(M.getAttribute("aria-valuenow")),F=0,R=0;M.onpointerdown=E=>{M.setPointerCapture(E.pointerId),F=E.clientX,R=x()},M.onpointermove=E=>{M.hasPointerCapture(E.pointerId)&&w(R+100*(E.clientX-F)/o("city-map").clientWidth)},M.onkeydown=E=>{if(E.key==="ArrowLeft")w(x()-3);else if(E.key==="ArrowRight")w(x()+3);else if(E.key==="Home")w(0);else if(E.key==="End")w(100);else return;E.preventDefault(),E.stopPropagation()}}function zn(t,e){let{layout:a,active:l}=t;o("city").dataset.layout=a;let m=i("city-night");m.hidden=a==="one"?g[gt[l]]===2026:Hr.every(x=>g[gt[x]]===2026),c(m,!!t.night);for(let x of["one","side","curtain"])c(i(`city-${x}`),a===x);for(let x of Hr){let F=i(`city-${x}`);F.hidden=a==="one"&&x!==l,c(F,x===l);let R=F.querySelector("span"),E=F.querySelector("strong");R&&(R.textContent=a==="one"?"Год":x==="a"?"Слева":"Справа");let P=x===l?e:gt[x];E&&(E.textContent=String(g[P])),y(F,(a==="one"?"Выбрать дату":x==="a"?"Год слева":"Год справа")+" · "+g[P])}S(f("city-year"),e),i("city-prev").disabled=e<=0,i("city-next").disabled=e>=A;let[,M,w]=Pr(g[e]);o("winter-tours").hidden=g[e]!==2026||g[gt[l]]!==2026,o("city-era").textContent=M,y(i("city-dates"),`Ключевые даты · ${M}. ${w}`)}function ic(t,e){let{view:a,layout:l,split:m}=t;if(!o("winter-tours").hidden){let L=Zr(a,l),q=u.december[L]?.parent??L;for(let Y of o("winter-tours").querySelectorAll("button"))Y.dataset.winter===q?Y.setAttribute("aria-current","location"):Y.removeAttribute("aria-current")}let M=i("city-north").querySelector("svg");M&&(M.style.transform=`rotate(${-a.heading}deg)`);let w=a.mode==="map",x=a.mode==="fly";c(i("city-plan"),w&&a.tilt===90);for(let L of Or)c(i(`city-${L}`),a.mode===L);o("city-stick").hidden=w;let F=i("city-in"),R=i("city-out"),E=o("city-altitude");if(E.hidden===x&&(E.hidden=!x,F.replaceChildren(I(x?"altitude":"add")),R.replaceChildren(I(x?"altitude":"less")),y(F,x?"Подняться (+ или Page Up)":"Приблизить карту"),y(R,x?"Снизиться (− или Page Down)":"Отдалить карту")),x){let L=`${Math.round(a.distance)} м`;E.textContent!==L&&(E.textContent=L)}F.disabled=x?a.distance>=Br:!w||a.distance<=18,R.disabled=x?a.distance<=jr:w&&a.distance>=7200;let P=o("city-metre");if(P.hidden=!w,w){let L=e.frame(t).vertical*2*a.distance/Math.max(1,e.canvas.clientHeight),q=10**Math.floor(Math.log10(L*90)),Y=q*([5,2,1].find(N=>N*q<=90*L)??1);P.style.width=`${Y/L}px`,P.textContent=Y>=1e3?`${d(Y/1e3)} км`:`${d(Y)} м`}let X=o("city-seam");X.hidden=l==="one",X.tabIndex=l==="curtain"?0:-1,X.setAttribute("aria-hidden",String(l!=="curtain")),X.setAttribute("aria-valuenow",String(Math.round(m))),X.setAttribute("aria-valuetext",`${Math.round(m)}% слева`),X.style.setProperty("--divide",`${l==="side"?50:m}%`)}var ac=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function cc(t,e,a,l){let m=o("city-pins"),{layout:M,view:w,active:x,split:F}=t;if(m.hidden||w.mode!=="map"||w.tilt<24||w.distance<225){m.replaceChildren();return}let R=a.frame(t),E=a.canvas.clientWidth,P=a.canvas.clientHeight,X=i("city-names").getBoundingClientRect().right,L=E<600?3:6,q=[];for(let[N,et]of a.epochs.entries()){let Q=g[et.index],J=et.positions,Z=M==="one"?x:N===0?"a":"b",it=M==="side"?E/2:E*F/100,lt=N===1?it:0,xt=N===0&&M!=="one"?it:E,At=ut(t.selected,et.index),Bt=ac.map(([St,H])=>[u.sites[St]?.row,H]);if(At){let St=Bt.find(([H])=>H===At)?.[1]??No(ot(At));Bt.unshift([At,St.length>27?`${St.slice(0,26)}…`:St])}for(let[St,H]of Bt){if(!St)continue;let ct=ot(St);if(Q<ct[1]||Q>=ct[2])continue;let dt=St*16,wt=(e.forms.get(ct[0])?.top??0)*J[dt+6],Pt=Ka(R,J[dt],J[dt+1],J[dt+2]+wt);if(Pt.depth<60)continue;let vt=Pt.x*(M==="side"?E*.5:E)+(M==="side"?lt:0),_t=Pt.y*P,Dt=H.length*3.9+15;if(!(vt-Dt<lt+10||vt+Dt>Math.min(E-76,xt-10)||_t<(vt-Dt<X+10?128:68)||_t>P-(E<616?157:115))&&!q.some(Xt=>Math.abs(Xt.x-vt)<Dt+Xt.half+15&&Math.abs(Xt.y-_t)<69)&&(q.push({id:St,selected:St===At,index:et.index,side:Z,title:H,x:vt,y:_t,half:Dt}),q.filter(Xt=>Xt.side===Z).length>=L/(M==="one"?1:2)))break}}let Y=new Map(Array.from(m.querySelectorAll("button"),N=>[N.dataset.pin,N]));for(let{id:N,selected:et,index:Q,side:J,title:Z,x:it,y:lt}of q){let xt=`${J}-${N}`,At=Y.get(xt)??k("button",Z);At.dataset.pin=xt,At.dataset.row=String(N),At.style.left=`${Math.round(it)}px`,At.style.top=`${Math.round(lt)}px`,At.setAttribute("aria-current",String(et)),y(At,`${Z} · ${g[Q]}`),At.onclick=()=>l(N,Q,J),At.isConnected||m.append(At),Y.delete(xt)}for(let N of Y.values())N.remove()}var oo=class{constructor(t,e,a,l){this.gl=t;let m=t.createProgram();bt(m),this.program=m;try{for(let[M,w]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,a]]){let x=t.createShader(M);bt(x);try{t.shaderSource(x,w),t.compileShader(x),t.attachShader(m,x)}finally{t.deleteShader(x)}}t.linkProgram(m),l?l.push(this):this.verify()}catch(M){throw t.deleteProgram(m),M}}gl;locations=new Map;program;verify(){let{gl:t,program:e}=this;if(t.getProgramParameter(e,t.LINK_STATUS))return;let a=(t.getAttachedShaders(e)??[]).filter(l=>!t.getShaderParameter(l,t.COMPILE_STATUS)).map(l=>t.getShaderInfoLog(l));throw new Error(a.join(`
`)||t.getProgramInfoLog(e)||"Pipeline")}at(t){return this.locations.has(t)||this.locations.set(t,this.gl.getUniformLocation(this.program,t)),this.locations.get(t)??null}use(t,e,a){let l=this.gl;l.useProgram(this.program),l.uniform3fv(this.at("eye"),t.eye),l.uniform3fv(this.at("rightAxis"),t.right),l.uniform3fv(this.at("upAxis"),t.up),l.uniform3fv(this.at("forwardAxis"),t.forward),l.uniform3fv(this.at("pivot"),e),l.uniform1f(this.at("span"),a);let{horizontal:m,vertical:M,near:w,far:x}=t;l.uniform4f(this.at("lens"),m,M,(x+w)/(x-w),-2*x*w/(x-w))}sampler(t,e,a){let l=this.gl;l.activeTexture(l.TEXTURE0+e),l.bindTexture(l.TEXTURE_2D,a),l.uniform1i(this.at(t),e)}};function $o(t,e=!1){let a=t.createTexture();bt(a),t.bindTexture(t.TEXTURE_2D,a);for(let l of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,l,t.CLAMP_TO_EDGE);for(let l of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,l,e?t.LINEAR:t.NEAREST);return a}function lc(t,e,a){let l=$o(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.R16F,e.grid[0],e.grid[1],0,t.RED,t.FLOAT,a.values),l}function fc(t,e,a){let l=$o(t),m=e.slice(),M=g[a];for(let w=0;w<e.length;w+=16){let x=e[w+11]<=M&&M<e[w+15];if(m[w+3]=0,x&&M===2026&&w/16<=u.city.count){let F=ot(w/16);m[w+3]=+(F[6]==="site")}m[w+11]=x?Math.cos(e[w+3]):2,m[w+15]=Math.sin(e[w+3]);for(let F=0;F<3;F++)m[w+8+F]=Math.sqrt(e[w+8+F]),m[w+12+F]=Math.sqrt(e[w+12+F])}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,1024,e.length/4096,0,t.RGBA,t.FLOAT,m),l}function Pn(t,e){let a=$o(t,!0);try{return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),a}catch(l){throw t.deleteTexture(a),l}}var Jr=class{constructor(t,e,a){this.gl=t,this.size=e;let l=t.createFramebuffer();bt(l),this.buffer=l;try{t.bindFramebuffer(t.FRAMEBUFFER,l),this.attach(t,e,a)}catch(m){throw this.dispose(),m}finally{t.bindFramebuffer(t.FRAMEBUFFER,null)}}attach(t,e,a){this.depth=$o(t,a),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,e,e,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.depth,0),a?(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)):(this.color=$o(t),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e,e,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.color,0)),bt(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE)}gl;size;buffer;depth;color;dispose(){this.depth&&this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function Qr(t,e){let a=e?4:5,l=new Uint32Array(t.buffer,t.byteOffset,t.length),m=l.length/a;bt(m>0&&Number.isInteger(m)&&m%3===0);let M=2**Math.ceil(Math.log2(2*m)),w=new Uint32Array(M),x=new Uint32Array(l.length),F=m<65535?new Uint16Array(m):new Uint32Array(m),R=0;for(let P=0;P<m;P++){let X=P*a,L=0;for(let Y=0;Y<a;Y++)L=Math.imul(L^l[X+Y],2654435761);let q=(L^L>>>16)&M-1;for(;w[q];){let Y=(w[q]-1)*a,N=0;for(;N<a&&x[Y+N]===l[X+N];)N++;if(N===a)break;q=q+1&M-1}if(!w[q]){for(let Y=0;Y<a;Y++)x[R*a+Y]=l[X+Y];w[q]=++R}F[P]=w[q]-1}let E=x.subarray(0,R*a);return{packed:E,indices:F,bytes:E.byteLength+F.byteLength,facades:t.facades}}var Mo=class{constructor(t,e,a){this.gl=t;let l=a?16:20,{packed:m,indices:M,bytes:w}=e instanceof Float32Array?Qr(e,!!a):e;this.count=M.length,this.facades=e.facades;let x=t.createVertexArray(),F=t.createBuffer();bt(x&&F),this.vao=x,this.buffer=F,this.elements=t.createBuffer(),this.bytes=w,this.indexType=M.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,t.bindVertexArray(x),t.bindBuffer(t.ARRAY_BUFFER,F),t.bufferData(t.ARRAY_BUFFER,m,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.elements),t.bufferData(t.ELEMENT_ARRAY_BUFFER,M,t.STATIC_DRAW);for(let R=0;R<3;R++)t.enableVertexAttribArray(R);t.vertexAttribPointer(0,3,t.FLOAT,!1,l,0),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!1,l,12),a?(t.bindBuffer(t.ARRAY_BUFFER,a),t.vertexAttribPointer(2,1,t.FLOAT,!1,4,0),t.vertexAttribDivisor(2,1)):t.vertexAttribPointer(2,1,t.FLOAT,!1,l,16),t.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function ti(t,e,a,l){let m=[],M=Math.min(t-1,Math.max(0,Math.round(e))),w=x=>Math.max(1,Math.floor(Math.max(a*.43,Math.abs(x-M))/l));for(let x=M;x>0;x-=w(x))m.push(x);m.push(0),m.reverse();for(let x=M+w(M);x<t-1;x+=w(x))m.push(x);return M!==t-1&&m.push(t-1),m}function hc(t,e){let{forward:a,right:l,up:m,vertical:M,horizontal:w,eye:x}=t,R=[a,...[1,-1].flatMap(E=>[a.map((P,X)=>P*w+E*l[X]),a.map((P,X)=>P*M+E*m[X])])].map(([E,P,X])=>({nx:E,ny:P,bias:(E*(e.origin[0]-x[0])+P*(e.origin[1]-x[1])+X*((X>0?300:0)-x[2]))/e.cell}));return(E,P)=>{let X=0,L=e.grid[0]-1;for(let{nx:q,ny:Y,bias:N}of R){let et=-(N+Y*(Y>0?P:E));if(q>0)X=Math.max(X,et/q);else if(q<0)L=Math.min(L,et/q);else if(et>0)return}if(X<=L)return[X,L]}}var dc=class{constructor(t){this.gl=t,this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.UNSIGNED_SHORT,!1,4,0),t.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(t,e,a,l,m,M){let w=this.gl,x=M?15:36,F=ti(t.grid[0],(a-t.origin[0])/t.cell,m/t.cell,x),R=ti(t.grid[1],(l-t.origin[1])/t.cell,m/t.cell,x);this.count=(R.length-1)*(F.length*2+2);let E=new Uint16Array(this.count*2),P=0,X=hc(e,t);for(let L=1;L<R.length;L++){let q=X(R[L-1],R[L]);if(!q)continue;let Y=0,N=F.length-1;for(;Y+1<N&&F[Y+1]<q[0];)Y++;for(;N>Y+1&&F[N-1]>q[1];)N--;E[P++]=F[Y],E[P++]=R[L];for(let et=Y;et<=N;et++){let Q=F[et];E[P++]=Q,E[P++]=R[L],E[P++]=Q,E[P++]=R[L-1]}E[P++]=F[N],E[P++]=R[L-1]}w.bindBuffer(w.ARRAY_BUFFER,this.buffer),this.count=P/2,w.bufferData(w.ARRAY_BUFFER,E.subarray(0,P),w.DYNAMIC_DRAW)}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function _n(t,e,a,l,m){let M=e-t.eye[0],w=a-t.eye[1],x=l-t.eye[2],{right:F,up:R,forward:E,horizontal:P,vertical:X}=t,L=M*E[0]+w*E[1]+x*E[2];return L+m<t.near||Math.abs(M*F[0]+w*F[1])>L*P+m*(1+P)||Math.abs(M*R[0]+w*R[1]+x*R[2])>L*X+m*(1+X)?1/0:Math.max(L,.1)}var uc=1024*1024,Go=56*uc,pc=3,mc=18,bc=class{constructor(t,e,a,l){this.world=e,this.redraw=a,this.notice=l,this.gl=t,this.instances=t.createBuffer();for(let{key:m,form:M,coarse:w}of e.groups)this.base.set(m,new Mo(t,M.data,this.instances)),w&&this.overview.set(m,new Mo(t,w.data,this.instances));for(let[m,M]of e.tiles){let w=`city3d-tile-${m}.bin`;this.streets.push({rows:M,batch:new Mo(t,Gr(e.forms,M)),name:w})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];facades=new Map;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(t,e){this.wanted.set(t,Math.max(e,this.wanted.get(t)??0));let a=this.detailed.get(t);return a&&(this.detailed.delete(t),this.detailed.set(t,a)),a}beginFrame(){if(this.staged.size){let t=new Set(this.ranked());for(let[e,a]of this.staged){if(!t.has(e))continue;for(let[m,M]of this.detailed){if(this.used+a.bytes<=Go)break;t.has(m)||(this.used-=M.bytes,M.dispose(),this.detailed.delete(m))}bt(this.used+a.bytes<=Go);let l=new Mo(this.gl,a,e.startsWith("mesh-")?this.instances:void 0);this.detailed.set(e,l),this.used+=l.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let t=Go,e=[];for(let[a]of Array.from(this.wanted).sort((l,m)=>m[1]-l[1])){let l=this.costs.get(a)??0;if(!(l>t)&&(t-=l,e.push(a),e.length===mc))break}return e}schedule(t){let e=this.ranked();this.priorities=new Set(e);for(let[l,m]of this.running)this.priorities.has(l)||m.abort();let a=e.some(l=>this.blocked.has(l));this.failed!==a&&(this.failed=a,this.notice(a)),this.queue=e.filter(l=>!this.detailed.has(l)&&!this.blocked.has(l)&&!this.running.has(l)),t?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<pc&&this.queue.length;){let t=this.queue.shift();if(!t)break;let e=new AbortController;this.running.set(t,e);let a=e.signal;this.world.detail(t,a).then(l=>{if(a.aborted||!this.priorities.has(t))return;bt(l.byteLength<=Go);let m=Qr(l,t.startsWith("mesh-"));bt(m.bytes<=Go),this.costs.set(t,m.bytes),this.staged.set(t,m)}).catch(()=>{a.aborted||this.blocked.add(t)}).finally(()=>{this.running.delete(t),(!a.aborted||this.priorities.has(t))&&this.redraw(),this.drain()})}}list(t,e,a,l,m=!1){let{positions:M}=t,w=g[t.index],x=new Float32Array(t.park?.count??this.world.meta.count),F=0,R=[],E=a/(e.vertical*2),P=m&&e.eye[2]<110,X=(L,q)=>{let Y=L*16;if(w<M[Y+11]||w>=M[Y+15])return 1/0;let N=M[Y],et=M[Y+1],Q=M[Y+2];if(l){let J=1.42*l.span+q+90;return Math.abs(N-l.pivot[0])<J&&Math.abs(et-l.pivot[1])<J?l.span:1/0}return _n(e,N,et,Q,q)};for(let L of this.streets){let q=1/0;for(let Q of L.rows){let J=this.world.forms.get(ot(Q)[0]);q=Math.min(q,X(Q,J?.radius??100))}if(!Number.isFinite(q)||P&&q>1400)continue;let N=(!l&&q<E*(m?.36:1.1)?this.ask(L.name,E*15/q):void 0)||L.batch,et=0;if(w>=2020&&N.facades)for(let{id:Q,start:J,end:Z}of N.facades){if(!Number.isFinite(X(Q,Q===qe?42:17)))continue;J>et&&R.push({batch:N,start:et,length:J-et});let it=Q===Ke&&!!t.december,lt=it?"sobinova-winter":Q;if(!this.facades.has(lt)){let xt=Q===qe?xr(Q):yr(Q,it);this.facades.set(lt,new Mo(this.gl,xt))}R.push({batch:this.facades.get(lt)}),et=Z}et<N.count&&R.push({batch:N,start:et,length:N.count-et})}for(let L of t.park?.groups??this.world.groups){let{key:q,form:Y,plant:N}=L;if(t.forest&&Ie.has(q))continue;let et=t.december&&Fa(q);et&&!this.bare.has(q)&&this.bare.set(q,[!1,!0].map(St=>new Mo(this.gl,za(t.december,Y.top,St),this.instances)));let Q=et?this.bare.get(q)[0]:this.base.get(q),J=et?this.bare.get(q)[1]:this.overview.get(q);if(!Q)continue;let Z=[],it=[],lt,xt=F,At=`mesh-${q}.bin`,Bt=Object.hasOwn(u.sites,q);for(let St of L.rows){let H=St*16,ct=Y.radius*Math.max(M[H+4],M[H+5],M[H+6]),dt=X(St,ct);if(!Number.isFinite(dt)||P&&!Bt&&dt>(N?780:1150))continue;let wt=E*ct/dt;if(!(wt<(m?N?2.4:1.7:.7))){if(!l&&!et&&(Bt?wt>45:N?dt<29&&Z.length<4:wt>90&&dt<105)&&(lt=this.ask(At,Bt?wt*3:N?30/dt:wt*.14),lt&&!m)){Z.push(St);continue}J&&wt>(et?52:N?18:Bt?12:9)*(m?2:1)?it.push(St):x[F++]=St}}F>xt&&R.push({batch:J??Q,first:xt,count:F-xt}),it.length&&(R.push({batch:Q,first:F,count:it.length}),x.set(it,F),F+=it.length),Z.length&&lt&&(R.push({batch:lt,first:F,count:Z.length}),x.set(Z,F),F+=Z.length)}return{objects:R,ids:x.subarray(0,F)}}draw({objects:t,ids:e}){let a=this.gl;a.bindBuffer(a.ARRAY_BUFFER,this.instances),a.bufferData(a.ARRAY_BUFFER,e,a.STREAM_DRAW);for(let{batch:l,first:m,count:M,start:w=0,length:x=l.count}of t)if(a.bindVertexArray(l.vao),M)a.vertexAttribPointer(2,1,a.FLOAT,!1,4,m*4),a.drawElementsInstanced(a.TRIANGLES,l.count,l.indexType,0,M);else{let F=l.indexType===a.UNSIGNED_SHORT?2:4;a.drawElements(a.TRIANGLES,x,l.indexType,w*F)}a.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let t of this.running.values())t.abort();for(let t of this.streets)t.batch.dispose();for(let t of this.facades.values())t.dispose();for(let t of this.base.values())t.dispose();for(let t of this.overview.values())t.dispose();for(let t of this.bare.values())for(let e of t)e.dispose();for(let t of this.detailed.values())t.dispose();this.gl.deleteBuffer(this.instances)}},se=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,de=`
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
`;function vc(t){return t.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var Xo=`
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
`,Dn=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,ei=Dn+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,oi=`${se+de}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,yc=`${se+de+Xo}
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
`,ni=`${se+de}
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
`,si=`${se+de+Xo+ei+ps}
#ifdef HISTORICAL_FINISH
${Vs+io+_i+ra}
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
`,ri=`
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
`,gc=`${se+de+ri}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,ii=`${se}void main(){}`,ai=`${se+de+ri}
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
  if(int(row)==${qe}&&(int(paint.w)&64)!=0) landmark=-1;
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
`,ci=`${se+de+Xo+ei+ps+Ca+qa}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${Vs+io}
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
    if(number==${Ke})rgb=parishFinish(rgb,local,n,v,kind);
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
}`;function Ds(t,e,a,l){let m=e==="one"?t:Math.round(t*(e==="side"?.5:a/100)),M=l===0?0:m,w=l===0?m:t;return e==="side"?{left:M,width:w-M,start:M,end:w}:{left:0,width:t,start:M,end:w}}function xc(t){let e=[];function a(m){let M=(w,x)=>new oo(t,w,m?vc(x):x,e);return{sky:M(oi,yc),objects:M(ai,ci),land:M(ni,si)}}let l=()=>{for(let m of e)t.deleteProgram(m.program)};try{let m=a(!1),M=a(!0),w=new oo(t,gc,ii,e);return t.flush(),{still:m,movement:M,depths:w,verify:()=>e.forEach(x=>x.verify()),dispose:l}}catch(m){throw l(),m}}let li=[-512,-768,1408,1536];function wc(t,e,a){let[l,m,M,w]=li,x=k("canvas"),F=1.25;x.width=M*F,x.height=w*F;let R=x.getContext("2d");bt(R),R.setTransform(F,0,0,F,-l*F,-m*F),R.lineJoin=R.lineCap="round";function E(L){R.beginPath();for(let[q,Y]of L)R.lineTo(q,Y)}let P=L=>"rgb("+e.surfaces[L].join(",")+")";for(let L of a)for(let[q,Y]of e.gardens[L].plots)E(Y),R.fillStyle=P(q),R.fill();for(let L of a)for(let[q,Y,N]of e.gardens[L].ways)E(N),R.lineWidth=Y,R.strokeStyle=P(q),R.stroke();let X=Pn(t,x);return x.width=x.height=1,X}var Mc=class{constructor(t,e,a,l,m,M){this.canvas=t,this.world=a,this.gl=e,this.base=l,this.sample=new Jr(e,1,!1),this.terrain=new dc(e),this.houses=new bc(e,a,m,M),e.disable(e.DITHER),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),this.check()}canvas;world;base;finishes;streetPrograms;trees;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;checkID=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.checkID!==null&&(cancelAnimationFrame(this.checkID),this.checkID=null),this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}checkAfterStop(t){let{gl:e,fence:a,submitted:l}=this;if(!a)return this.check();let m=()=>{if(!(this.fence!==a||this.checkID===null)){this.checkID=null;try{let M=e.clientWaitSync(a,0,0);if(M===e.TIMEOUT_EXPIRED&&performance.now()-l<15e3){this.checkID=requestAnimationFrame(m);return}if(M!==e.ALREADY_SIGNALED&&M!==e.CONDITION_SATISFIED)throw new Error("WebGL fence");this.check()}catch{t()}}};this.checkID=requestAnimationFrame(m)}async prepare(t,e,a){let l=!this.finishes&&t.some(x=>g[x]<2026),m=l&&matchMedia("(pointer: coarse)").matches,M=new Map,w;try{l&&(w=Si(this.gl,oo,{objectVertex:ai,objectFragment:ci,landVertex:ni,landFragment:si},this.world.plan.palette,m));let x=a?.compact===m?a.pixels:void 0,[F,R]=await Promise.all([this.world.prepare(t,this.epochs,e),l?x??gi(m,e):void 0]),E=new Set(F.flatMap(L=>L.covers)),P=Array.from(E).filter(L=>!this.covers.has(L)||!this.crops.has(L)&&F.some(q=>g[q.index]<2026&&q.covers.includes(L))),X=await Promise.all(P.map(L=>$(`city3d-cover-${L}.webp`,e)));for(let[L,q]of P.entries()){e.throwIfAborted();let Y=await createImageBitmap(new Blob([X[L]],{type:"image/webp"})).catch(()=>{let N=`city3d-cover-${q}.webp`;throw new jt("WEBP_DECODE","image",{asset:N,expectedVersion:u.assets[N].slice(0,16),bytes:X[L].byteLength})});M.set(q,Y),bt(Y.width===this.world.meta.paint[0]&&Y.height===this.world.meta.paint[1])}return e.throwIfAborted(),w&&(this.finishes=w.finish(R),w=void 0),this.stage(F,M,m),F}finally{w?.dispose();for(let x of M.values())x.close()}}stage(t,e,a){let l=this.gl;try{this.finishes&&!this.streetPrograms&&(this.streetPrograms=qi(l,oo,a,{header:se,lens:de,skyVertex:oi,shadowLight:Dn,depthFragment:ii})),this.finishes&&!this.trees&&(this.trees=new Jn(l,oo,a,{header:se,lens:de,air:Xo,shadowLight:Dn}));for(let[m,M]of e)this.covers.has(m)||this.covers.set(m,Pn(l,M)),t.some(w=>g[w.index]<2026&&w.covers.includes(m))&&this.crops.set(m,Xi(M,this.world.meta,es));for(let m of t){if(this.lands.has(m.surface.era)||this.lands.set(m.surface.era,lc(l,this.world.meta,m.surface)),this.gardens.has(m.gardenKey)||this.gardens.set(m.gardenKey,wc(l,m.park?.plan??this.world.plan,m.gardens)),this.layers.has(m))continue;let M={centre:[0,0,0],span:0};this.layers.set(m,M),m.december&&(M.december=new us(l,m.december,{Pipeline:oo,header:se,lens:de,air:Xo,paint:Pn,winterModels:Kr})),g[m.index]<2026&&(M.street=ga(l,this.streetPrograms,this.world,m,g[m.index],ot)),M.poses=fc(l,m.positions,m.index),M.shadows=new Jr(l,1536,!0)}this.check()}catch(m){throw this.release(this.epochs),m}this.epochs=t,this.lastFrame=void 0,this.lists.clear(),this.release(t)}release(t){t.some(e=>g[e.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[e,a]of this.layers)t.includes(e)||(a.december?.dispose(),a.poses&&this.gl.deleteTexture(a.poses),a.grass?.dispose(),a.street?.dispose(),a.shadows?.dispose(),this.layers.delete(e));for(let[e,a]of this.lands)t.some(l=>l.surface.era===e)||(this.gl.deleteTexture(a),this.lands.delete(e));for(let[e,a]of this.gardens)t.some(l=>l.gardenKey===e)||(this.gl.deleteTexture(a),this.gardens.delete(e));for(let e of this.crops.keys())t.some(a=>g[a.index]<2026&&a.covers.includes(e))||this.crops.delete(e);for(let[e,a]of this.covers)t.some(l=>l.covers.includes(e))||(this.gl.deleteTexture(a),this.covers.delete(e))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let t=this.gl,e=performance.now()-this.submitted;return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?(e>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&e<33&&++this.fastFrames>=16&&(this.slow=!1),t.deleteSync(this.fence),this.fence=null,!1)}shadow(t,e,a,l,m){let M=this.gl,w=Jt(l)?142:l.mode==="fly"?b(l.distance*3,142,3200):b(l.distance*.78,72,3200),x=Jt(l)?52:l.mode==="fly"?w/3:0,F=a.forward[0]*x,R=a.forward[1]*x,E=[l.x+F,l.y+R,17];e.span>0&&(Math.abs(w-e.span)<w*.16&&Math.hypot(e.centre[0]-E[0],e.centre[1]-E[1])<w*.15||m)||(e.centre=E,e.span=w,M.bindFramebuffer(M.FRAMEBUFFER,e.shadows.buffer),M.disable(M.SCISSOR_TEST),M.viewport(0,0,e.shadows.size,e.shadows.size),M.clear(M.DEPTH_BUFFER_BIT),this.base.depths.use(a,E,w),this.base.depths.sampler("poses",0,e.poses),this.houses.draw(this.houses.list(t,a,e.shadows.size,{span:w,pivot:E})),t.forest&&this.trees.draw(t.forest,a,e,_n,{shadow:!0}),e.street?.draw(a,e,!0))}render(t,e,a,l,m=!1,M){let w=this.gl,x=this.layers.get(t),F=this.lands.get(t.surface.era),R=this.covers.get(t.covers[0]),E=this.covers.get(t.covers[1]);bt(x&&F&&R&&E);let{centre:P,span:X}=x,L=m?this.base.movement:this.base.still,{sky:q}=L,Y=!l&&g[t.index]<2026,{land:N,objects:et}=Y?this.finishes:L,Q=Z=>{Z.use(e,P,X),w.uniform1i(Z.at("december"),+!!x.december),Z.sampler("lamps",5,x.december?.map??R),Z.sampler("streets",6,x.december?.roads??R),x.december&&Z!==q&&(w.uniform4fv(Z.at("cinemaAxis"),x.december.cinemaAxis),w.uniform4fv(Z.at("merchantAxis"),x.december.merchantAxis),w.uniform4fv(Z.at("walkExtents"),x.december.walkExtents),w.uniform4fv(Z.at("musicAxis"),x.december.musicAxis),w.uniform4fv(Z.at("laneAxis"),x.december.laneAxis),w.uniform2fv(Z.at("laneExtent"),x.december.laneExtent),w.uniform2fv(Z.at("globes[0]"),x.december.globes),w.uniform2fv(Z.at("musicExtent"),x.december.musicExtent))};Q(N),Y&&(x.street.prepare(e,a.night),this.finishes.bind(N,m),x.street.bind(N,!0),w.uniform3fv(N.at("pavingRGB"),this.world.plan.surfaces.paving.map(Z=>Z/255))),N.sampler("elevation",0,F),N.sampler("firstCover",1,R),N.sampler("secondCover",2,E),N.sampler("shade",3,x.shadows.depth),N.sampler("gardenCover",4,this.gardens.get(t.gardenKey)),w.uniform4fv(N.at("gardenBounds"),li),w.uniform1i(N.at("picking"),Number(l)),w.uniform3f(N.at("grid"),...this.world.meta.origin,this.world.meta.cell),w.uniform1f(N.at("blend"),t.blend),this.terrain.draw(),Q(et),Y&&(this.finishes.bind(et,m),x.street.bind(et)),et.sampler("poses",0,x.poses),et.sampler("shade",3,x.shadows.depth),w.uniform1i(et.at("picking"),Number(l)),w.uniform1i(et.at("selected"),ut(a.selected,t.index)??0),!l&&!this.lists.has(t)&&this.lists.set(t,this.houses.list(t,e,this.canvas.height,void 0,m));let J=this.lists.get(t);if(bt(J),this.houses.draw(J),t.forest){let Z=this.trees.draw(t.forest,e,x,_n,{picking:l,pixel:M,moving:m,selected:ut(a.selected,t.index)??0});!l&&Z&&!this.slow&&(this.windy=!0)}if(!l){let Z=g[t.index];if(Z<2026){x.street.draw(e,x);let[it,lt,xt]=e.eye,[At,Bt,St,H]=es;if(it>At-42&&it<At+St+42&&lt>Bt-42&&lt<Bt+H+42&&xt-t.surface.level(it,lt)<52){if(!x.grass){x.street.square&&w.flush();let ct=Hi(this.world,t,Z,ot,this.crops,es,x.street.habitat),dt=Yi(oo,w,se,de,Dn+io);try{x.grass=new ts(w,dt,Pn,ct,this.world.meta,t.surface)}catch(wt){throw w.deleteProgram(dt.program),wt}}x.grass.draw(e,x)&&(this.windy=!0)}}Q(Y&&a.night?this.streetPrograms.sky:q),w.bindVertexArray(null),w.drawArrays(w.TRIANGLES,0,3),x.street?.glow(e,x)}x.december?.draw(e,l,_n,m)}surface(){let t=this.epochs[0].surface,e=this.epochs[1]?.surface;return e&&e!==t?{...t,level:(a,l)=>Math.max(t.level(a,l),e.level(a,l))}:t}frame(t){let e=this.canvas,a=e.clientWidth/Math.max(e.clientHeight,1)/(t.layout==="side"?2:1);return Sn(t.view,this.surface(),a)}draw(t,e=!1,a){this.checkID!==null&&this.check(),clearTimeout(this.windTimer),this.windy=!1;let{canvas:l,gl:m}=this,M=l.clientWidth,w=l.clientHeight;if(!M||!w||!this.epochs.length)return;let x=Math.min(window.devicePixelRatio,2,Math.sqrt((e?this.slow?154e3:295e3:235e4)/(M*w))),F=Math.max(2,Math.round(M*x)),R=Math.max(2,Math.round(w*x));(l.width!==F||l.height!==R)&&(l.width=F,l.height=R),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let E=this.frame(t),{view:P}=t;this.terrain.arrange(this.world.meta,E,P.x,P.y,Jt(P)?0:P.distance,e);for(let[X,L]of this.epochs.entries()){let q=Ds(F,t.layout,t.split,X);if(q.start===q.end)continue;let Y=this.layers.get(L);bt(Y),this.shadow(L,Y,E,P,e),m.bindFramebuffer(m.FRAMEBUFFER,null),m.enable(m.SCISSOR_TEST),m.scissor(q.start,0,q.end-q.start,R),m.viewport(q.left,0,q.width,R),m.clear(m.DEPTH_BUFFER_BIT),this.render(L,E,t,!1,e)}m.disable(m.SCISSOR_TEST),!e&&!a&&this.check(),this.lastFrame={frame:E,moving:e,display:{...t,view:{...t.view}}},this.houses.schedule(e),this.fence&&m.deleteSync(this.fence),this.submitted=performance.now(),this.fence=m.fenceSync(m.SYNC_GPU_COMMANDS_COMPLETE,0),m.flush(),a&&this.checkAfterStop(a),this.windy&&!e&&this.epochs.every(X=>g[X.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(me,80))}pick(t,e){if(!this.lastFrame)return;let{display:a,frame:l}=this.lastFrame,{canvas:m,gl:M}=this,w=b(Math.floor(t*m.width),0,m.width-1),x=b(Math.floor((1-e)*m.height),0,m.height-1),F=w<Ds(m.width,a.layout,a.split,0).end?0:1,R=Ds(m.width,a.layout,a.split,F);M.bindFramebuffer(M.FRAMEBUFFER,this.sample.buffer),M.viewport(R.left-w,-x,R.width,m.height),M.clear(M.COLOR_BUFFER_BIT|M.DEPTH_BUFFER_BIT);let E=this.epochs[F];this.render(E,l,a,!0,!1,[w,x]);let P=new Uint8Array(4);M.readPixels(0,0,1,1,M.RGBA,M.UNSIGNED_BYTE,P),M.bindFramebuffer(M.FRAMEBUFFER,null),this.check();let X=P[0]+P[1]*256+P[2]*65536,L=a.layout==="one"?a.active:F===0?"a":"b";return{row:E.park?.publicId(X)??X,index:E.index,side:L}}dispose(){this.checkID!==null&&cancelAnimationFrame(this.checkID),this.checkID=null,this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]),this.base.dispose(),this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},Re=24,fi=(t,e)=>Math.floor(t/Re)+1024*Math.floor(e/Re),Fe=.34,hi=9;function Cn(t,e,a,l,m=Fe){let M=a-t,w=l-e,x=Math.min(1,Math.max(0,-(t*M+e*w)/Math.max(1e-6,M*M+w*w))),F=t+x*M,R=e+x*w;return F*F+R*R<m*m}function kc(t,e,a,l,m,M){let w=Math.cos(e[a+3]),x=Math.sin(e[a+3]),F=l*w+m*x,R=m*w-l*x,E=e[a+4],P=e[a+5],X=e[a+6],L=t.data;for(let q=0;q<L.length;q+=12){let Y=L[q]*E-F,N=L[q+4]*E-F,et=L[q+8]*E-F;if(Math.max(Y,N,et)<-Fe||Math.min(Y,N,et)>Fe)continue;let Q=L[q+1]*P-R,J=L[q+5]*P-R,Z=L[q+9]*P-R;if(Math.max(Q,J,Z)<-Fe||Math.min(Q,J,Z)>Fe||Math.max(L[q+2],L[q+6],L[q+10])*X+F*e[a+7]<M+.22)continue;let it=Y*J-N*Q,lt=N*Z-et*J,xt=et*Q-Y*Z;if(it>0&&lt>0&&xt>0||it<0&&lt<0&&xt<0||Cn(Y,Q,N,J)||Cn(N,J,et,Z)||Cn(et,Z,Y,Q))return!0}return!1}var di=class{constructor(t,e,a,l=!1){this.world=t,this.epoch=e;for(let w of e.december?.barriers??a??[]){let[x,F,R,E,P]=w,X=Fe+P;for(let L=Math.floor((Math.min(F,E)-X)/Re);L<=Math.floor((Math.max(F,E)+X)/Re);L++)for(let q=Math.floor((Math.min(x,R)-X)/Re);q<=Math.floor((Math.max(x,R)+X)/Re);q++){let Y=1024*L+q;this.fences.has(Y)||this.fences.set(Y,[]),this.fences.get(Y).push(w)}}let m=e.positions,M=g[e.index];for(let w=1;w<=(e.park?.count??t.meta.count);w++){let x=w*16;if(M<m[x+11]||M>=m[x+15])continue;let F=ot(e.park?.publicId(w)??w);if(F[6]==="navigation"||F[0]==="reed"||(l?Ie.has(F[0]):e.forest?.omitted.has(w)))continue;let R=t.forms.get(F[0]);if(!R)continue;let E=this.tree(F)?Math.max(hi,Fe+.23*m[x+4]):R.radius*Math.max(m[x+4],m[x+5])+Fe,P=m[x],X=m[x+1];for(let L=Math.floor((X-E)/Re);L<=Math.floor((X+E)/Re);L++)for(let q=Math.floor((P-E)/Re);q<=Math.floor((P+E)/Re);q++){let Y=1024*L+q,N=this.occupants.get(Y)??[];N.push(w),this.occupants.set(Y,N)}}}world;epoch;occupants=new Map;fences=new Map;tree(t){if(["garden-lime","orchard-apple","garden-spruce"].includes(t[0]))return!0;let e=t[6];return e==="tree"||e==="garden"||e==="grove"||e==="avenue"}free(t,e,a){let m=this.epoch.surface.level(t,e);if(m<=.18)return!1;for(let[w,x,F,R,E]of this.fences.get(fi(t,e))??[])if(Cn(w-t,x-e,F-t,R-e,Fe+E))return!1;let M=this.epoch.positions;for(let w of this.occupants.get(fi(t,e))??[]){let x=w*16,F=ot(this.epoch.park?.publicId(w)??w),R=t-M[x],E=e-M[x+1];if(this.tree(F)){if(R*R+E*E<Math.max(a,Fe+.23*M[x+4])**2)return!1;continue}let P=this.world.forms.get(F[0]);if(P&&kc(P,M,x,R,E,m-M[x+2]))return!1}return!0}},Ac=class{constructor(t,e,a){this.epochs=e,this.obstacles=Array.from(new Set(e),l=>new di(t,l,a.get(l)?.street?.barriers))}epochs;obstacles;walkable(t,e,a=0){return this.obstacles.every(l=>l.free(t,e,a))}arrive(t){if(this.walkable(t.x,t.y))return t.tilt=-6,!0;let e=b(t.distance*.4,18,78);for(let a of[Math.min(hi,e*.12),0])for(let l of[1,.68,1.35,.4]){let m=e*l;for(let M of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let w={...t,heading:t.heading+M};if(eo(w,0,-m),!this.walkable(w.x,w.y,a))continue;let x={...w},F=0;for(;F<m*.54&&(eo(x,0,1.5),!!this.walkable(x.x,x.y,a));)F+=1.5;if(!(F<m*.54))return Object.assign(t,w,{tilt:m>45?-15:-10}),!0}}return this.find(t)?(t.tilt=-4,!0):!1}find(t){if(this.walkable(t.x,t.y))return!0;for(let e=1;e<=180;e+=e<22?1:3){let a=Math.min(96,Math.ceil(e*5));for(let l=0;l<a;l++){let m={...t},M=l*Math.PI*2/a;if(eo(m,e*Math.sin(M),-e*Math.cos(M)),this.walkable(m.x,m.y))return t.x=m.x,t.y=m.y,!0}}return!1}move(t,e,a){let l={...t};eo(l,e,a);let m=Math.ceil(Math.hypot(e,a)/.22);if(!m)return;let M=(l.x-t.x)/m,w=(l.y-t.y)/m,x=(F,R)=>!this.walkable(F,R)||this.epochs.some(({surface:E})=>Math.abs(E.level(t.x,t.y)-E.level(F,R))>.25)?!1:(t.x=F,t.y=R,!0);for(let F=0;F<m&&!(!x(t.x+M,t.y+w)&&!(M&&x(t.x+M,t.y))&&(!w||!x(t.x,t.y+w)));F++);}},te=o("city"),zt=o("city-map"),ui=["one","side","curtain"],ee,Rt,Se,ft={view:{...Oo},layout:"one",split:50,selected:0,active:"b"},Cs,ue,Ue=0,Ln=0,pi=0,Ho=0,Ls=0,mi=0,qn=!1,Wo=!1,Yo=!1,Un=!1,Nt=!1,Ko,Zo=0;function re(t="",e,a=!1,l=!1){clearTimeout(mi);let m=o("city-status");m.hidden=!t,m.toggleAttribute("data-blocking",a),o("city-message").textContent=t;let M=i("city-retry");o("city-check").hidden=!e,M.textContent=l?"Обновить страницу":"Повторить",M.hidden=!e,M.onclick=e??null}function Jo(){Un?re("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{Un=!1,Rt?.retry(),re()}):re()}function ko(t){ue||!Nt||(re(t),mi=window.setTimeout(Jo,2900))}function Ec(t){Un=t,!ue&&Nt&&Jo()}function Qo(){qn=!1,clearTimeout(pi);let t=i("city-play");t.replaceChildren(I("play")),y(t,"Запустить смену лет")}function Nn(){Ue=gt[kt],zn(ft,Ue),document.querySelector("dialog[open]")||to()}function bi(t){t.set("mode","3d"),t.set("camera",Fn(ft.view)),ft.selected&&t.set("selected",String(ft.selected)),ft.layout!=="one"?t.set("view",ft.layout):t.delete("view"),ft.layout==="curtain"&&t.set("split",String(Math.round(ft.split*10)/10)),o("city-pins").hidden&&t.set("labels","0"),ft.night&&!i("city-night").hidden&&t.set("night","1")}function On(){clearTimeout(Ln),Ln=0,ue&&(ue.abort(),ue=void 0,te.setAttribute("aria-busy","false"),Jo())}function pe(){Qo(),Nt&&(On(),Ko(),zn(ft,gt[kt]),Ue=gt[kt])}function qs(){Nt=!1,Cs?.abort(),Cs=void 0,On(),Qo(),Ko(),cancelAnimationFrame(Ho),Ho=0,clearTimeout(Ls),Wo=!1,Yo=!1,Se=void 0,Rt?.dispose(),Rt=void 0,zt.width=zt.height=1;for(let t of["dates","renderer","view","selected"])delete zt.dataset[t];o("city-pins").replaceChildren(),Un=!1,re()}function Us(t){for(let e of te.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))e.inert=!t}function tn(t){let e=typeof t=="string"?new jt("RENDER","gpu",{},t):t,a=e.code==="HTTP_410",l=new URLSearchParams;bi(l),qs(),Us(!1),te.setAttribute("aria-busy","false"),re(n.fail(e),a?()=>location.reload():()=>{Vn(l)},!0,a)}function Tc(){te.hidden||(Zo++,qs(),r(),te.hidden=!0,delete p.dataset.city)}function Rc(){pe()}function me(){!Nt||Ho||document.hidden||(Ho=requestAnimationFrame(()=>{if(Ho=0,Rt?.busy())return me();yi()}))}function vi(){tn("Браузер прервал отрисовку карты. Повторите попытку.")}function yi(){if(!(!Nt||!Rt||!ee||document.hidden))try{let t=!Wo&&Rt.lastFrame&&Jt(ft.view)&&Rt.epochs.some(l=>Rt.layers.get(l)?.street?.square),e=Yo&&t,a=t&&!e&&Rt.lastFrame.moving;Yo=!1,Rt.draw(ft,Wo||e,a?vi:void 0),e&&me(),ic(ft,Rt),cc(ft,ee,Rt,Mi),zt.dataset.renderer="WebGL2",zt.dataset.dates||n.ready(g[gt[kt]]),zt.dataset.gardens=Rt.epochs.map(l=>l.gardens.join(" ")).join(","),zt.dataset.dates=Rt.epochs.map(l=>g[l.index]).join(","),zt.dataset.view=Fn(ft.view),zt.dataset.selected=String(ft.selected)}catch{vi()}}function jn(){Nt&&(Yo=Jt(ft.view),Yo||(Se=void 0),Wo=!0,me(),clearTimeout(Ls),Ls=window.setTimeout(()=>{Wo=!1,me(),document.querySelector("dialog[open]")||to()},145))}function Ns(t,e=!1){return!ee||!Rt?!1:(Se=new Ac(ee,Rt.epochs,Rt.layers),(e?Se.arrive(ft.view):Se.find(ft.view))?(ft.view.mode=t,Bo(ft.view,ee.meta),!0):(Se=void 0,!1))}function Fc(t){if(!Nt)return;let e=ft.view;if(ue||Jo(),t==="map"||e.mode===t)Ko(),Vo(e);else if(t==="fly")e.distance=Jt(e)?60:b(e.distance*.18,60,300),e.tilt=b(e.tilt,24,55),e.mode=t,ko("Меняйте высоту стрелками справа или клавишами + и −.");else if(Jt(e))e.mode=t;else if(Ns(t,!0))ko("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{ko("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}zt.focus({preventScroll:!0}),jn()}function Sc(t){if(!t||!ee||!Rt)return;let e=Rt.epochs[ft.layout==="one"||kt==="a"?0:1];t=ut(t,e.index)??t;let a=t*16,m=(ee.forms.get(ot(t)[0])?.radius??25)*Math.max(...e.positions.subarray(a+4,a+7)),M=zt.clientWidth/Math.max(1,zt.clientHeight)/(ft.layout==="side"?2:1);ft.view=Bo({x:e.positions[a],y:e.positions[a+1],distance:b(m*3.25/Math.min(1,Math.max(.5,M)),55,1200),heading:-30,tilt:39,mode:"map"},ee.meta),Se=void 0}function Bn(t={}){return{dates:{...gt},layout:ft.layout,active:kt,selected:ft.selected,...t}}function en(t){return Bn({dates:{...gt,[kt]:t}})}function Ic(){if(qn){if(gt[kt]===A)return Qo();pi=window.setTimeout(()=>{Ne(en(gt[kt]+1))},725)}}function gi(t,e){return Fi(t?128:256,e)}function xi({layout:t,dates:e,active:a}){return t==="one"?[e[a]]:[e.a,e.b]}async function Ne(t,e){let a=Rt;if(!a)return!1;On();let l=new AbortController;ue=l;let{dates:m}=t,M=xi(t),w=a.epochs.length===M.length&&a.epochs.every((x,F)=>x.index===M[F]);te.setAttribute("aria-busy","true"),Nt&&!w&&re(`Загружаем ${M.map(x=>g[x]).join(" и ")}…`);try{w||await a.prepare(M,l.signal,e)}catch(x){if(ue!==l||Rt!==a)return!1;l.abort(),ue=void 0,Qo(),te.setAttribute("aria-busy","false");let F=pn(x,"DATA","fetch");if(!Nt)throw F;Nn();let R=F.code==="HTTP_410";return re(n.fail(F,g[M[0]])+" Сохранён предыдущий вид.",R?()=>location.reload():()=>{Ne(t)},!1,R),!1}if(ue!==l||Rt!==a)return!1;ue=void 0;try{let x=!Nt;Uo(g[m.a],g[m.b],t.active),ft={...ft,active:t.active,layout:t.layout,selected:t.selected},t.focus?Sc(t.selected):w||(Se=void 0);let F=!1;return Jt(ft.view)&&!Se&&!Ns(ft.view.mode)&&(Ko(),Vo(ft.view),F=!0),te.setAttribute("aria-busy","false"),Nt=!0,x&&(Us(!0),n.stage("firstFrame")),Jo(),Nn(),yi(),Nt?(zt.dataset.renderer&&n.ready(g[gt[kt]]),F&&ko("Берег изменился. Камера поднялась над городом."),Ic(),!0):!1}catch{return tn("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function on(t,e=!1){if(!Nt)return;Qo(),On(),qo(),Ue=b(t,0,A),zn(ft,Ue);let a=()=>{Ne(en(Ue))};e?Ln=window.setTimeout(a,90):a()}function wi(t){pe(),Uo(g[gt.a],g[gt.b],t),ft.active=t,Nn()}function Mi(t,e,a){!Rt||!Nt||(wi(a),t>=Do&&t<=Do+Kr.length&&g[e]===2026?(i("city-places").click(),t===Do?(_s(),o("winter-notes").open=!0,o("winter-notes").scrollIntoView({block:"start"})):(_s(Yr[t-Do-1][0]),o("winter-selection").querySelector("button").focus({preventScroll:!0}))):t>0&&ee&&t<=ee.meta.count?Lo(t,e):(ft.selected=0,to(),me(),ko("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function zc(t,e){if(!(!Rt||!Nt))try{let a=Rt.pick(t,e);a&&Mi(a.row,a.index,a.side)}catch{tn("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Vn(t){let e=u.city;if(!e)return!1;let a=++Zo;te.hidden||qs(),p.dataset.city="true",te.hidden=!1,te.setAttribute("aria-busy","true");let l=ui.find(P=>P===t.get("view"))??(t.has("compare")&&!t.has("mode")?"side":"one"),m=Number(t.get("split")??50),M=Number.isFinite(m)?b(m,0,100):50;ft={layout:l,active:kt,split:M,night:t.get("night")==="1",selected:0,view:Ss(t.get("camera"),e,Fs(zt.clientWidth,zt.clientHeight))};let w=t.get("winter");g[gt[kt]]===2026&&!t.has("camera")&&Object.hasOwn(u.december,w)&&(ft.view=Ps(w,l));let x=t.get("labels")!=="0";c(i("city-names"),x),o("city-pins").hidden=!x,o("city-seam").hidden=!0,o("city-stick").hidden=!0,zn(ft,gt[kt]),Us(!1),r({save:bi,stop:pe,choose:on,inspect:(P,X)=>Ne({...en(X),selected:P})}),re("Открываем 3D-карту Ярославля…",void 0,!0);let F=new AbortController;Cs=F,n.begin(g[gt[kt]]);let R="capabilities",E;try{let P=zt.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!P)throw new jt("WEBGL2",R);if(P.getParameter(P.MAX_TEXTURE_SIZE)<Math.max(...e.paint))throw new jt("TEXTURE_LIMIT",R,{},"Для карты нужны текстуры "+e.paint.join(" × ")+". Попробуйте другое устройство.");ka(!1),R="gpu",E=xc(P),R="fetch",n.stage(R);let X=performance.now(),L=0,q=0,Y=lt=>{L+=lt;let xt=Math.floor(L/1e6);a!==Zo||F.signal.aborted||xt<=q||performance.now()-X<3500||(q=xt,re(`Загружаем 3D-карту… Получено ${xt} МБ`,void 0,!0))},N=xi(Bn()).some(lt=>g[lt]<2026),et=N&&matchMedia("(pointer: coarse)").matches,[Q,J]=await Promise.all([ee??ec.load(F.signal,Y),!ee&&N?gi(et,F.signal):void 0]);if(F.signal.aborted||a!==Zo)return!1;ee=Q,R="gpu",n.stage(R),E.verify(),Rt=new Mc(zt,P,Q,E,me,Ec),E=void 0;let Z=Number(t.get("focus")??t.get("selected")),it=Number.isSafeInteger(Z)&&Z>0&&Z<=e.count?Z:0;return await Ne(Bn({selected:it,focus:t.has("focus")}),J&&{compact:et,pixels:J})}catch(P){return a===Zo&&!F.signal.aborted&&(F.abort(),tn(pn(P,R==="gpu"?"RENDER":"DATA",R))),!1}finally{E?.dispose()}}function Pc(t,e){if(s){pe(),Ne({...en(e),selected:t,focus:!0});return}let a={...gt,[kt]:e};Uo(g[a.a],g[a.b],kt),Vn(new URLSearchParams({focus:String(t)}))}function _c(){if(!u.city)return;i("city-guide").onclick=()=>wo("city-help"),i("city-search").onclick=()=>Nr(),i("city-dates").onclick=Dr,i("city-prev").onclick=()=>on(Ue-1),i("city-next").onclick=()=>on(Ue+1),i("city-night").onclick=()=>{Nt&&(pe(),ft.night=!ft.night,Nn(),me(),ft.night&&ko("Ночной вид условный. Фонари показаны на отдельных участках центра."))},i("city-names").onclick=()=>{let e=o("city-pins");e.hidden=!e.hidden,c(i("city-names"),!e.hidden),to(),me()};for(let e of["a","b"])i(`city-${e}`).onclick=()=>{ft.layout==="one"?Dr():wi(e)};for(let e of ui)i(`city-${e}`).onclick=()=>{pe(),Ne(Bn({layout:e}))};let t=f("city-year");t.oninput=()=>on(t.valueAsNumber,!0),t.onchange=()=>{Ln&&on(t.valueAsNumber)},i("city-play").onclick=()=>{if(qn)return pe();pe(),qn=!0;let e=i("city-play");e.replaceChildren(I("pause")),y(e,"Приостановить смену лет"),Ne(en(gt[kt]===A?0:gt[kt]+1))},rc((e,a=!1)=>{ft.view=e,ft.selected=0,a&&!Ns("walk")&&Vo(ft.view),jn()},e=>{ft.split=e,jn()}),Ko=oc(zt,{current:()=>Rt&&Nt?{renderer:Rt,display:ft,streets:Se}:void 0,move:jn,travel:Fc,exit:Rc,pick:zc}),zt.addEventListener("webglcontextlost",e=>{e.preventDefault(),te.hidden||tn(new jt("CONTEXT_LOST","gpu"))}),zt.addEventListener("webglcontextrestored",()=>{!te.hidden&&!Nt&&re("Графика восстановлена. Сейчас можно открыть карту снова.",()=>{Vn(new URLSearchParams(location.hash.slice(1)))},!0)}),window.addEventListener("resize",me),document.addEventListener("visibilitychange",()=>{s&&(document.hidden?pe():me())})}function Dc(){let t=o("download");t.download="yaroslavl-centre.json.gz",t.href=D("centre.json.gz"),_(o("bibliography"),Object.keys(u.sources));for(let e of document.querySelectorAll("dialog")){let a=e.querySelector(".close");a&&(a.onclick=()=>e.close()),e.addEventListener("click",l=>{if(l.target!==e)return;let m=e.getBoundingClientRect();(l.clientX<m.left||l.clientX>m.right||l.clientY<m.top||l.clientY>m.bottom)&&e.close()})}}var Os=0,ki=Promise.resolve();async function Ai(t){let e=++Os;s?.stop(),qo();let a=document.querySelectorAll("dialog[open]");if(a.length&&(ki=Promise.all(Array.from(a,P=>new Promise(X=>{P.addEventListener("close",()=>X(),{once:!0}),P.close()})))),await ki,e!==Os)return;let l=new URLSearchParams(t);Tc();let[m,M]=(l.get("compare")??"1010,2026").split(",").map(Number);Uo(m,M,l.get("active")==="a"?"a":"b");let w=l.get("garden"),x=Number(l.get("year"));if(!l.has("year")&&Object.hasOwn(u.december,l.get("winter"))&&(x=2026),w&&Object.hasOwn(u.landscape,w)){let[P,X]=u.landscape[w];(!g.includes(x)||x<P||x>=X)&&(x=g.find(L=>P<=L&&L<X)),l.set("camera",u.gardenFocus[w].camera.join(","))}g.includes(x)&&Uo(kt==="a"?x:g[gt.a],kt==="b"?x:g[gt.b],kt);let F=Vn(l);if(t==="roadmap"){wo("city-help");let P=o("roadmap");return P.open=!0,P.querySelector("summary").focus(),P.scrollIntoView(),F}if(!await F||e!==Os)return;let R=l.get("object")??t,E=Object.hasOwn(u.sites,R)?u.sites[R].row:Number(R);Object.hasOwn(u.essays,R)?await Fr(R):Number.isInteger(E)&&E>0&&E<=u.city.count&&await Lo(E,g.includes(x)?T(x):gt[kt],!g.includes(x))}function Cc(){Ba(),Ya(),ja(Pc),_c(),Dc(),window.addEventListener("hashchange",t=>{Ai(new URL(t.newURL).hash.slice(1))}),Ai(location.hash.slice(1))}Cc()})();})();
