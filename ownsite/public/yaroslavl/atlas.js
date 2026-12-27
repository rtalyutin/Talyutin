"use strict";(()=>{var cn=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function ye(r,f){let n=Math.imul(r+141,374761393)^Math.imul(f+735,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var Ro=(r,f,n)=>r+(f-r)*n,an=r=>r-Math.floor(r),Wr=r=>Math.max(0,Math.min(1,r));function Re(r){let f=Wr(r);return f*f*(3-2*f)}function oe(r,f,n,i=n){let p=r*n,g=f*i,b=Math.floor(p),M=Math.floor(g),v=b&n-1,E=M&i-1,u=b+1&n-1,a=M+1&i-1,l=Re(p-b),y=Re(g-M);return Ro(Ro(ye(v,E),ye(u,E),l),Ro(ye(v,a),ye(u,a),l),y)-.5}var Yr=Math.PI*2;function Kr(r,f,n){let i=oe(f,n,4),p=oe(f,n,32),g=oe(f,n,128),b=oe(f,n,256),M=Math.max(0,-g-.17)*3,v=.13*g+.12*b-.15*M,E=1+v+.1*p,u=7e-4*g+6e-4*b,a;if(r==="brick"||r==="paving"){let l=r==="paving",y=l?18:16,S=l?12:8,k=n*y+(l?.11:.026)*p,R=Math.floor(k),L=(R+y)%y,C=f*S+L%2*.5+(l?.47:.09)*ye(L,0)+(l?.12:.025)*p,U=ye((Math.floor(C)+S)%S,L),F=Math.abs(an(C)-.5),I=Math.abs(an(k)-.5),D=Math.min((.5-F)*(l?1.5:3.1),.5-I)-.054*M,_=Re((D-.014)/(l?.15:.083)),$=(.5-F*F-I*I)*_;u+=(l?.011:.0045)*_+(l?.014:.002)*$+.0017*p,E*=Ro(l?.61:1.26,.98+.32*(U-.5)+.1*i,_),a=Ro(.94,l?.59:.77,_)+.13*g}else if(r==="timber"){let l=Math.floor(n*8),y=an(n*8),S=an(f+ye(l,8))-.5,k=y-.26-.48*ye(l,2),R=Math.exp(-S*S*790-k*k*29),L=oe(f,n,4,16)+R*k*2.7,C=n+.012*L,U=oe(f,C,8,128),F=Math.sin(Yr*(C*64+.46*oe(f,C,4,32))),I=Re((oe(f,C,8,256)-.25)*6),D=Re(Math.min(y,1-y)*12);u+=.004*D+.009*Math.sin(Math.PI*y)+.0016*U-.001*I-.002*R,E=(.97+.25*(ye(l,3)-.5)+.24*U+.054*F-.26*I-.19*R+.4*v)*(.56+.44*D),a=.73+.1*U+.16*I}else if(r==="plaster"){let l=oe(f,n,8)+.53*p+.2*g,y=Re((-l-.31)*7);u+=.0013*p+.002*i-.0013*y,E=1+.63*v+.08*l+.065*i-.105*y,a=.82+.08*p+.09*y}else if(r==="stone"){let l=oe(f+.043*p,n+.04*i,8,16),y=Re((.048-Math.abs(l+.12))*20);u+=.0023*p+.002*l-.0013*M,E+=.21*l+.12*i-.08*y-.09*M,a=.72+.21*p+.14*M}else{let l=oe(f,n,64),y=Re((l+.27*g-.17)*5);u+=.006*p+.002*l+.005*y,E+=.25*p+.25*i+.21*l+.14*y-.11*M,a=.91-.24*y+.07*p}return[E,u,a]}async function mi(r,f){let n=performance.now(),i=r*r,p=new Uint8ClampedArray(i*cn.length*4),g=new Float32Array(i);for(let[b,[M,v,E]]of cn.entries()){let u=b*i;for(let a=0;a<i;a++){(a&2047)===0&&(f?.throwIfAborted(),performance.now()-n>6&&(await(globalThis.scheduler?.yield?.()??new Promise(k=>setTimeout(k,0))),n=performance.now()));let[l,y,S]=Kr(M,(a%r+.5)/r,(Math.floor(a/r)+.5)/r);g[a]=y,p[4*(u+a)]=l*127.5,p[4*(u+a)+3]=S*255}for(let a=0;a<i;a++){let l=a%r,y=g[l+1===r?a+1-r:a+1]-g[l?a-1:a+r-1],S=g[(a+r)%i]-g[(a+i-r)%i];p[4*(u+a)+1]=128+y*r*63.5/v,p[4*(u+a)+2]=128+S*r*63.5/E}}return new Uint8Array(p.buffer)}function Jr(r,f,n){let i=f?128:256,p=r.createTexture(),g=r.TEXTURE_2D_ARRAY;r.activeTexture(r.TEXTURE7),r.bindTexture(g,p),r.texImage3D(g,0,r.RGBA8,i,i,cn.length,0,r.RGBA,r.UNSIGNED_BYTE,n),r.generateMipmap(g),r.texParameteri(g,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(g,r.TEXTURE_MAG_FILTER,r.LINEAR);let b=r.getExtension("EXT_texture_filter_anisotropic");return b&&!f&&r.texParameterf(g,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),p}function Qr(r){function f(n){return Object.entries(r).filter(([,p])=>p===n).map(([p])=>"rgb=="+Number.parseInt(p.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${f("plaster")}))return 2;
 if(k==0&&(${f("stone")}))return 3;
 return -1;
}`}var Kn=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${cn.map(([,r,f])=>"vec2("+r+","+f+")").join(",")});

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
`;function vi(r,f,n,i,p,g){let{objectVertex:b,objectFragment:M,landVertex:v,landFragment:E}=n,u=S=>S.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),a=u(b).replace("// HISTORICAL_CLASSIFIER",Qr(i)),l={};for(let[S,k,R]of[["objects",a,M],["land",v,E]])l[S]=new f(r,k,u(R));let y=Jr(r,p,g);return{...l,bind(S,k){r.uniform1i(S.at("moving"),Number(k)),r.activeTexture(r.TEXTURE7),r.bindTexture(r.TEXTURE_2D_ARRAY,y),r.uniform1i(S.at("finishes"),7),r.uniform1f(S.at("detailRange"),p?45:100)},dispose(){r.deleteTexture(y);for(let S of Object.values(l))r.deleteProgram(S.program)}}}var Jn={trail:1,earth:2,sand:3,works:4,street:5,square:6,promenade:7,verge:8},Zr=[["green-precinct","Тропа в Рубленом городе",717,-272,120,21],["green-metropolitan","Митрополичий двор",694,-241,24,17],["vlas","У церкви Власия",-481,42,94,13],["portico","Перед Демидовским лицеем",723,-311,112,0],["volga","Настил на Волжской набережной",374,488,-22,14],["ilya","Южный проезд у Ильи Пророка",210,112,51,9],["green-boulevard","Казанский бульвар",-270,356,23,7],["green-ruins","Лицей после обстрела",777,-358,-3,17]],ta=new Set(["green-precinct","green-princely","green-bishops","green-metropolitan","green-boulevard","green-lyceum","green-courtyard","green-ruins","green-ilyinsky"]);function Qn(r,f,n){let i=[],p=[],g={routes:i,posts:p};if(r>=1930)return g;function b(M,v,E,u,a=0){i.push({key:M,material:Jn[v],width:E,points:u,taper:a})}for(let M of f)if(ta.has(M))for(let[v,E,u]of n.gardens[M].ways)M==="green-ilyinsky"&&u!==n.gardens[M].ways[0][2]||b(M,M==="green-ruins"?"works":v,E,u);return r>=1900&&(b("vlas","street",12.8,[[-552,48],[-515,44.9],[-480,43],[-440,40],[-406,38.2],[-365,37]],9),r>=1902&&b("ilya","square",9.8,[[195,110],[222,111],[262,113],[296,114],[330,137]],7)),r>=1905&&r<1918&&b("volga","promenade",6.8,[[374.7,480],[354,531]],3),r>=1902&&f.includes("green-lyceum")&&(b("portico","sand",4.6,[[718,-319],[728,-318],[733,-314],[740,-307]],3),b("frontage","sand",4.2,[[730.86,-320.72],[739.9,-306.32],[747.35,-294.47]],2),b("entrance","sand",2.9,[[739.9,-306.32],[745.4,-309.8]]),b("margin","verge",3.1,[[734.5,-323.01],[742.48,-310.31]],1.3),b("margin","verge",3.1,[[744.6,-306.92],[750.98,-296.77]],1.3),p.push([738.12,-317.25,"lantern"])),r>=1909&&r<1918&&(p.push([-504,49.5,"lantern"],[-470,47.5,"lantern"],[-438,34.8,"lantern"],[-407,43.4,"lantern"],[-378,32.3,"lantern"]),r>=1910&&p.push([220,116.9,"arc"],[257,118.8,"arc"],[292,120,"arc"])),g}var ne=64,qt=2,Yt=ne*qt+2,oo=Yt*Yt*4,bi=(r,f)=>r+16+(f+16)*32,ea=r=>Math.min(1,Math.max(0,r)),Zn=(r,f)=>4*(1+r+Yt*(1+f));function oa(r,f){let n=new Uint8Array(1024),i=1;function p(E,u){let a=Math.floor(E/ne),l=Math.floor(u/ne);if(Math.abs(a+.5)>=16||Math.abs(l+.5)>=16)throw new RangeError("street atlas bounds");let y=bi(a,l);n[y]||(n[y]=i++)}let g=[];for(let E of r){let{points:u,width:a}=E,l=0;for(let y=1;y<u.length;y++){let[S,k]=u[y-1],[R,L]=u[y],C=R-S,U=L-k,F=Math.hypot(C,U);if(!F)continue;g.push({route:E,x:S,y:k,dx:C/F,dy:U/F,start:l,length:F});let I=a/2+2,D=Math.ceil(F/8);for(let _=0;_<=D;_++){let $=S+C*_/D,G=k+U*_/D;for(let tt of[-I-4,I+4])for(let Q of[-I-4,I+4])p($+tt,G+Q)}l+=F}E.length=l}for(let{x:E,y:u}of f)for(let a of[-18,18])for(let l of[-18,18])p(E+a,u+l);if(i>255)throw new RangeError("street atlas capacity");let b=new Uint8Array(i*oo),M=[];for(let E=0;E<1024;E++){let u=n[E];if(!u)continue;let a=E%32,l=Math.floor(E/32);b[4*(a+l*Yt)]=u,M.push({x:(a-16)*ne,y:(l-16)*ne,offset:u*oo,blocks:new Uint8Array(Yt*Yt)})}function v(E,u){let a=Math.floor(E/ne),l=Math.floor(u/ne);if(a<-16||a>=16||l<-16||l>=16)return 0;let y=n[bi(a,l)];return y?y*oo+Zn(Math.floor(qt*(E-a*ne)),Math.floor(qt*(u-l*ne))):0}return{data:b,pages:M,segments:g,locate:v,count:i}}function na({data:r,pages:f,segments:n}){for(let{x:i,y:p,dx:g,dy:b,length:M,start:v,route:E}of n){let{width:u,taper:a,material:l}=E,y=u*.5+1;for(let S of f){let k=i-S.x,R=p-S.y,L=Math.max(-1,Math.floor((k+Math.min(0,g*M)-y)*qt)),C=Math.max(-1,Math.floor((R+Math.min(0,b*M)-y)*qt)),U=Math.min(Yt-2,Math.ceil((k+Math.max(0,g*M)+y)*qt)),F=Math.min(Yt-2,Math.ceil((R+Math.max(0,b*M)+y)*qt));if(!(U<L||F<C))for(let I=C;I<=F;I++)for(let D=L;D<=U;D++){let _=(D+.5)/qt-k,$=(I+.5)/qt-R,G=Math.min(M,Math.max(0,_*g+$*b)),tt=Math.hypot(_-G*g,$-G*b);if(tt>=y)continue;let Q=a?ea(Math.min(v+G,E.length-v-G)/a):1,Z=S.offset+Zn(D,I);Q*(y-tt)<=r[Z]*r[Z+1]/7650||(r[Z]=Math.round((y-tt)*30),r[Z+1]=Math.round(Q*255),r[Z+2]=Math.max(0,Math.round((l===Jn.promenade?4+b*_-g*$:tt)*28)),r[Z+3]=l)}}}}function sa({data:r,bottom:f}){let n=1/0,i=-1/0,p=1/0,g=-1/0,b=Math.max(1,f+.65);for(let v=0;v<r.length;v+=4)r[v+2]>b||(n=Math.min(n,r[v]),i=Math.max(i,r[v]),p=Math.min(p,r[v+1]),g=Math.max(g,r[v+1]));if(n>i)return[];if(Math.max(i-n,g-p)<55||Math.min(i-n,g-p)<3)return[[n,p,i,g]];let M=[];for(let v=0;v<r.length;v+=12)Math.min(r[v+2],r[v+6],r[v+10])>b||M.push([Math.min(r[v],r[v+4],r[v+8]),Math.min(r[v+1],r[v+5],r[v+9]),Math.max(r[v],r[v+4],r[v+8]),Math.max(r[v+1],r[v+5],r[v+9])]);return M}function ia(r,f,n,i,p,g,b,M,v){for(let[E,u,a,l]of M){let y=(E+a)*.5*g,S=(u+l)*.5*b,k=f-r.x+i*y-p*S,R=n-r.y+p*y+i*S,L=(a-E)*.5*g+.21,C=(l-u)*.5*b+.21,U=Math.abs(i)*L+Math.abs(p)*C,F=Math.abs(p)*L+Math.abs(i)*C,I=Math.max(-1,Math.floor((k-U)*qt)),D=Math.min(Yt-2,Math.ceil((k+U)*qt)),_=Math.max(-1,Math.floor((R-F)*qt)),$=Math.min(Yt-2,Math.ceil((R+F)*qt));if(!(D<I||$<_))for(let G=_;G<=$;G++)for(let tt=I;tt<=D;tt++){let Q=(tt+.5)/qt-k,Z=(G+.5)/qt-R;if(Math.abs(Q*i+Z*p)>L||Math.abs(Z*i-Q*p)>C)continue;let X=Zn(tt,G)/4;r.blocks[X]=Math.max(r.blocks[X],v)}}}function ra({meta:r,forms:f},n,i,p,g,b){let M=n.positions,v=new Map;if(g.pages.length){for(let E=1;E<=r.count;E++){let u=E*16;if(i<M[u+11]||i>=M[u+15])continue;let a=M[u],l=M[u+1],y=p(E),S=y[0],k=f.get(S);if(!k||y[6]==="navigation"||S==="reed")continue;if(S==="park-light"&&a>=-300&&a<=-210&&l>=280&&l<=510){(i>=1909&&i<1918||i>=1924&&i<1930)&&b.push({x:a,y:l,z:M[u+2]+3.85*M[u+6],type:"existing",id:E});continue}let R=M[u+4],L=M[u+5],C=k.radius*Math.max(R,L)+1;if(!(a+C<-1024||a-C>1024||l+C<-1024||l-C>1024)){for(let U of g.pages)if(!(a+C<U.x||l+C<U.y||a-C>U.x+ne||l-C>U.y+ne)){if(!v.has(S)){let F=["tree","garden","grove","avenue"].includes(y[6])||["garden-lime","orchard-apple","garden-spruce"].includes(S);v.set(S,F?[[-.24,-.24,.24,.24]]:sa(k))}ia(U,a,l,Math.cos(M[u+3]),Math.sin(M[u+3]),R,L,v.get(S),k.top*M[u+6]>1.8?2:1)}}}for(let{offset:E,blocks:u}of g.pages)for(let a=0;a<u.length;a++)u[a]&&(g.data[E+4*a+1]=0)}}function aa(r,f){let n=[];for(let p of r.pages)n[p.offset/oo]=p.blocks;function i(p,g){let b=r.locate(p,g);return b&&n[Math.floor(b/oo)][b%oo/4]===2}for(let p=0;p<f.length;p++){let g=f[p],b=32+p;g.row=b;for(let M=-1;M<=128;M++){let v=(M+.5)*Math.PI/64,E=Math.cos(v),u=Math.sin(v),a=.25;for(;a<16&&!i(g.x+a*E,g.y+a*u);)a+=.25;r.data[4*(M+1+b*Yt)]=Math.round(a*255/16)}}}function gi(r,f,n,i){let{routes:p,posts:g}=Qn(n,f.gardens,r.plan),b=g.map(([y,S,k])=>({x:y,y:S,z:f.surface.level(y,S)+(k==="arc"?5.15:3.45),type:k})),M=oa(p,b);na(M),ra(r,f,n,i,M,b),aa(M,b);let{data:v,count:E,locate:u}=M;function a(y,S){let k=u(y,S);if(!(!k||v[k]<=17||v[k+1]<=35)){if(v[k+3]!==Jn.verge||g.some(([R,L])=>(R-y)**2+(L-S)**2<.32**2))return"sealed";if(v[k]>32&&v[k+1]>94)return"yard"}}let l=Zr.filter(([y])=>p.some(S=>S.key===y));return{data:v,count:E,side:Yt,lights:b,habitat:a,locate:u,visits:l}}function ca(r){let f=r*r,n=new Uint8ClampedArray(f*4),i=new Float32Array(f),p=7721,g=()=>(p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296),b=14,M=16,v=Array.from({length:b*M},()=>[.14+.72*g(),.14+.72*g(),g()]);for(let u=0;u<r;u++)for(let a=0;a<r;a++){let l=(a+.5)/r*b,y=(u+.5)/r*M,S=Math.floor(l),k=Math.floor(y),R=1/0,L=1/0,C=0;for(let tt=k-1;tt<=k+1;tt++)for(let Q=S-1;Q<=S+1;Q++){let[Z,X,O]=v[(Q+b)%b+(tt+M)%M*b],j=(l-Q-Z)**2+(y-tt-X)**2;j<R?(L=R,R=j,C=O):j<L&&(L=j)}let U=Math.sqrt(R),F=Math.sqrt(L)-U,I=.49+.19*C,D=Math.min(1,Math.max(0,Math.min(F*.61-.012,I-U)*5.15)),_=D*(2-D),$=g()-.5,G=u*r+a;i[G]=.0017*$+(.012+.012*C)*_*(1-.77*R),n[G*4]=128*(.69+_*(.205+.405*C-.113*R)+.18*$),n[G*4+3]=255*(.96-_*(.12+.21*C)+.054*$)}let E=127*r/(2*2.56);for(let u=0;u<r;u++)for(let a=0;a<r;a++){let l=u*r+a;n[l*4+1]=128+(i[u*r+(a+1)%r]-i[u*r+(a+r-1)%r])*E,n[l*4+2]=128+(i[(u+1)%r*r+a]-i[(u+r-1)%r*r+a])*E}return new Uint8Array(n.buffer)}function yi(r,f){let n=r.createTexture(),i=f?128:256;r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,i,i,0,r.RGBA,r.UNSIGNED_BYTE,ca(i)),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR);let p=r.getExtension("EXT_texture_filter_anisotropic");return p&&r.texParameterf(r.TEXTURE_2D,p.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f?2:4,r.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),r.generateMipmap(r.TEXTURE_2D),n}var xi=`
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
`;var Fo=6,Mi=`
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`,no=Mi+`
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${Fo}];
uniform vec2 lampGainId[${Fo}];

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
`;function la(r){let f=[],n=0,i=(M,v,E)=>[Math.cos(M)*v,Math.sin(M)*v,E];function p(M,v,E,u){let a=v[0]-M[0],l=v[1]-M[1],y=v[2]-M[2],S=E[0]-M[0],k=E[1]-M[1],R=E[2]-M[2],L=l*R-y*k,C=y*S-a*R,U=a*k-l*S,F=Math.max(1e-8,Math.hypot(L,C,U));for(let I of[M,v,E])f.push(...I,L/F,C/F,U/F,u)}function g(M,v,E,u=0,a=10){for(let l=0;l<a;l++){let y=Math.PI*2*l/a+.33,S=Math.PI*2*(l+1)/a+.33,k=i(y,M,n),R=i(S,M,n),L=i(S,v,E),C=i(y,v,E);p(k,R,L,u),p(k,L,C,u)}n=E}n=-.24;let b=r?5.15:3.45;if(g(.178,.178,.12,1),g(.178,.122,.175),g(.122,.103,.55),g(.103,.117,.59,1),g(.117,.075,.66),g(.075,.049,b-.57),g(.052,.081,b-.52,1),g(.081,.071,b-.45),g(.071,.149,b-.27),r)g(.148,.173,b-.195,1),g(.173,.238,b-.073,2),g(.238,.21,b+.13,2),g(.21,.139,b+.216,2),g(.139,.337,b+.24),g(.337,.099,b+.37);else{g(.14,.221,b-.228,1,4),g(.221,.214,b-.2,0,4);let M=n;g(.207,.297,b+.218,2,4);for(let v=0;v<4;v++){let E=Math.PI*.5*v+.33,u=i(E-.075,.224,M),a=i(E+.075,.224,M),l=i(E+.058,.312,n),y=i(E-.058,.312,n);p(u,a,l,0),p(u,l,y,0)}g(.31,.323,b+.25,1,4),g(.323,.35,b+.272,0,4),g(.35,.073,b+.438,0,4)}return g(.082,.068,n+.068,1),g(.068,0,n+.103),new Float32Array(f)}var ki=`
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`,fa=ki+`
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`,ha=`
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
`,da=`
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
`,ua=`
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;function Ai(r,f,n,{header:i,lens:p,skyVertex:g,shadowLight:b,depthFragment:M}){let v=new f(r,i+p+ki+"void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}",M),E=new f(r,i+p+fa,i+p+b+ha),u=new f(r,i+p+da,i+ua),a=new f(r,g,i+Mi+`
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `),l=yi(r,n),y=new Map;function S(k){if(!y.has(k)){let R=la(k==="arc"),L=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,L),r.bufferData(r.ARRAY_BUFFER,R,r.STATIC_DRAW),y.set(k,{buffer:L,vertices:R.length/7})}return y.get(k)}return{compact:n,mesh:S,paving:l,depth:v,posts:E,glow:u,sky:a,dispose(){r.deleteTexture(l);for(let{buffer:k}of y.values())r.deleteBuffer(k);for(let k of[v,E,u,a])r.deleteProgram(k.program)}}}function wi(r,f,n){let i=r.createVertexArray(),p=r.createBuffer();if(r.bindVertexArray(i),f){r.bindBuffer(r.ARRAY_BUFFER,f.buffer);for(let g=0;g<3;g++)r.enableVertexAttribArray(g),r.vertexAttribPointer(g,g===2?1:3,r.FLOAT,!1,28,g*12)}return r.bindBuffer(r.ARRAY_BUFFER,p),r.bufferData(r.ARRAY_BUFFER,new Float32Array(n),r.STATIC_DRAW),r.enableVertexAttribArray(3),r.vertexAttribPointer(3,4,r.FLOAT,!1,16,0),r.vertexAttribDivisor(3,1),r.bindVertexArray(null),{draw(){r.bindVertexArray(i),r.drawArraysInstanced(r.TRIANGLES,0,f?.vertices??6,n.length/4),r.bindVertexArray(null)},dispose(){r.deleteVertexArray(i),r.deleteBuffer(p)}}}var ln=class{constructor(f,n,i,p,g,b){this.gl=f,this.programs=n;let{data:M,count:v,side:E,lights:u,habitat:a,visits:l}=gi(i,p,g,b);this.visits=l,this.habitat=a,this.lights=u,this.barriers=u.filter(S=>!S.id).map(({x:S,y:k})=>[S,k,S,k,.15]),this.field=f.createTexture();let y=f.TEXTURE_2D_ARRAY;f.bindTexture(y,this.field),f.texImage3D(y,0,f.RGBA8,E,E,v,0,f.RGBA,f.UNSIGNED_BYTE,M),f.texParameteri(y,f.TEXTURE_MIN_FILTER,f.LINEAR),f.texParameteri(y,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(y,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(y,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),this.groups=new Map;for(let S of["lantern","arc"]){let k=u.filter(R=>R.type===S).flatMap(({x:R,y:L})=>[R,L,p.surface.level(R,L),0]);k.length&&this.groups.set(S,wi(f,n.mesh(S),k))}u.length&&(this.halo=wi(f,null,u.flatMap(({x:S,y:k,z:R,type:L})=>[S,k,R,+(L==="lantern")])))}pools=new Float32Array(Fo*4);gains=new Float32Array(Fo*2);prepare(f,n){if(this.night=n,this.active=0,!n||!this.lights.length)return;let[i,p,g]=f.eye,b=this.programs.compact?70:120,M=this.lights.map(v=>({...v,d:Math.hypot(i-v.x,p-v.y,g-v.z)})).filter(v=>v.d<b).sort((v,E)=>v.d-E.d).slice(0,this.programs.compact?4:Fo);for(let v of M){let E=this.active++;this.pools.set([v.x,v.y,v.z,v.type==="lantern"?-v.row:v.row],E*4),this.gains.set([Math.min(1,(b-v.d)/(b*.32)),v.id??0],E*2)}}bind(f,n=!1){let i=this.gl;i.uniform1i(f.at("nocturne"),Number(this.night)),i.uniform1i(f.at("litCount"),this.active),this.active&&(i.uniform4fv(f.at("pools[0]"),this.pools),i.uniform2fv(f.at("lampGainId[0]"),this.gains)),i.activeTexture(i.TEXTURE8),i.bindTexture(i.TEXTURE_2D_ARRAY,this.field),i.uniform1i(f.at("blocks"),8),n&&f.sampler("roundStone",9,this.programs.paving)}draw(f,n,i=!1){if(!this.lights.length)return;let p=this.gl,g=i?this.programs.depth:this.programs.posts;g.use(f,n.centre,n.span),i||(p.uniform1i(g.at("nocturne"),Number(this.night)),g.sampler("shade",3,n.shadows.depth));for(let[b,M]of this.groups)i||p.uniform1i(g.at("electric"),+(b==="arc")),M.draw()}glow(f,n){if(!this.night||!this.halo)return;let i=this.gl;this.programs.glow.use(f,n.centre,n.span),i.depthMask(!1),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),this.halo.draw(),i.blendFunc(i.ONE,i.ZERO),i.disable(i.BLEND),i.depthMask(!0)}dispose(){this.gl.deleteTexture(this.field),this.halo?.dispose();for(let f of this.groups.values())f.dispose()}};var Be=Math.PI,hn=2*Be,ts=2.39996323,xe=3;function so(r){let f=Math.imul(r^r>>>16,73244475);return f=Math.imul(f^f>>>16,73244475),((f^f>>>16)>>>0)/4294967296}function $e(r){let f=r|0;return()=>(f^=f<<13,f^=f>>>17,f^=f<<5,(f>>>0)/4294967296)}var Et=(r,f)=>r.map((n,i)=>n+f[i]),Kt=(r,f)=>r.map(n=>n*f),re=(r,f,n)=>r.map((i,p)=>i+(f[p]-i)*n),se=(r,f)=>r.map((n,i)=>n-f[i]),fn=([r,f,n],[i,p,g])=>[f*g-n*p,n*i-r*g,r*p-f*i],ie=r=>Kt(r,1/Math.max(1e-4,Math.hypot(...r))),Rt=(r,f,n)=>[Math.cos(r)*f,Math.sin(r)*f,n],So=[0,0,1],Xe={thicket:[2.65,1.72,.082,.043,7],fruit:[7.5,3.45,.135,.158,9],round:[13.34,5.25,.222,.244,12],slender:[18,3.85,.28,.166,12],hanging:[14,6.2,.17,.217,10],spire:[15,4,.085,.187,9],open:[18,4.2,.51,.196,6]},Fe=new Map([["shrub",["thicket",2.05,.328,.433,.181]],["garden-bush",["thicket",1.75,.339,.453,.19]],["apple",["fruit",3.78,.401,.498,.196]],["orchard-apple",["fruit",3.53,.424,.507,.181]],["tilia",["round",5.66,.389,.503,.182]],["garden-lime",["round",5.08,.4,.51,.19]],["quay-lime",["round",5.86,.36,.49,.174]],["alder",["round",4.27,.314,.444,.18]],["birch",["slender",3.92,.467,.552,.212]],["willow",["hanging",6.25,.426,.535,.269]],["pine",["open",4.44,.323,.433,.242]],["spruce",["spire",4.25,.258,.385,.205]],["garden-spruce",["spire",3.62,.282,.399,.225]]]);function io(r,f){let[n,i,p,g,b]=Xe[r],M=$e(83409+f*2307+r.charCodeAt(0)*161),v=(X,O)=>X+(O-X)*M(),E=r==="hanging",u=r==="slender",a=r==="spire",l=r==="open",y=r==="fruit",S=r==="thicket",k=p*(.85+.13*f),R=g*(.94+.087*f),L=[],C=[];function U(X,O,j){L.push({points:X,radii:O,order:j})}function F(X,O,j,ot,et){let nt=[],st=a?4:6;for(let J=0;J<st;J++){let ut=J%2===0?1:-1,at=J===0?0:ut*v(.44,1.69)*(1+J*.08),mt=ot+(J===0?.1:v(-.89,.74)),pt=j*v(.66,1.14)*(J>3?.78:1),ht=Rt(O+at,Math.cos(mt)*pt,Math.sin(mt)*pt),kt=Rt(O+at+Be/2,1,0),Mt=J===0?v(-.28,.28):ut*v(.15,1.12),Pt=Et(Kt(kt,Math.cos(Mt)),Kt(ie(fn(ht,kt)),Math.sin(Mt)));nt.push({forward:ht,across:Kt(Pt,pt*v(.455,.689)),bend:pt*(et+v(.08,.31)),tile:M()>.5?1:0,gain:v(.8,1.15)})}C.push({p:X,sprays:nt})}let I=v(0,hn),D=v(.07,.22)*i*(a?.38:1),_=X=>{let O=Math.max(0,X/n);return Et(Rt(I,D*O,X),Rt(I+1.97,i*(y?.096:.057)*Math.sin(9*O+f)*Math.min(1,O*3.9),0))},$=X=>R*Math.pow(Math.max(.001,1-X),.76),G=a?.995:l?.891:r==="fruit"?.665:.823,tt=[-.62,0,.11,Math.min(.44,.76*k*n),k*n];for(let X=1;X<=7;X++)tt.push(n*(k+(G-k)*X/7));let Q=tt.map(_),Z=X=>{let O=tt.findIndex(j=>j>=X);return O<1?O<0?Q.at(-1):Q[0]:re(Q[O-1],Q[O],(X-tt[O-1])/(tt[O]-tt[O-1]))};U(Q,tt.map((X,O)=>O<4?R*[1.39,1.57,1.3,1.065][O]:$(X/n/G)),0);for(let X=0;X<6;X++){let O=I+X*ts,j=R*v(1.8,2.45);U([Et(_(.23),Rt(O,R*.54,v(.04,.27))),Rt(O,j*.53,.09),Rt(O,j,-.1)],[R*.53,R*.43,.014],1)}if(a||l){for(let X=0;X<b;X++){let O=X/b,j=a?6:5;for(let ot=0;ot<j;ot++){let et=n*(k+(G-k)*O)+v(-.023,.023)*n,nt=I+ts*X+hn*ot/j+v(-.24,.24),st=i*v(.61,.87)*(a?1-.89*O:.96-.42*O*O),J=Z(et),ut=n*(a?-.006-.031*Math.min(1,O*5)+.055*O:v(.05,.115)),at=Et(J,Rt(nt-.12,st*.48,ut*.47-(a?.31:.12))),mt=Et(J,Rt(nt,st,ut));U([J,at,mt],[.063*(1-.64*O),.031,.006],2);let pt=i*(a?.36:.426)*(1-.57*O);F(re(at,mt,.43),nt,pt,a?.14:.53,a?.23:.04),O<.87&&F(at,nt+v(-.6,.6),pt*.93,a?-.24:.24,.16)}}F(Z(n*(G-.046)),I,i*.24,1.34,0)}else for(let X=0;X<b;X++){let O=X/(b-1),j=I+ts*X+v(-.37,.37),ot=n*(k+O*(G-k)*.94),et=n*(k+(S?.24:.182)+O*(.896-k-(S?.24:.182))+v(-.057,.057)),nt=i*v(.615,.8)*(1-(y?.61:.81)*Math.pow(O,y?2.85:3.45)),st=Z(ot),J=Et(_(et),Rt(j,nt,0)),ut=v(-.184,.184)*nt,at=Et(re(st,J,.29),Rt(j+Be/2,ut*.68,v(-.052,.168)*nt)),mt=Et(re(st,J,.62),Rt(j+Be/2,ut,v(-.12,.16)*nt)),pt=Math.min(R*v(.46,.663)*(1-.57*O),.775*$(ot/n/G));U([st,at,mt,J],[pt,pt*.77,pt*.46,.016],2);let ht=i*(u?.443:y?.371:.34)*v(.86,1.15),kt=E?-.81:u?-.18:O*.65-.02;F(J,j,ht,kt,E?.39:.1);for(let Mt=0;Mt<4;Mt++){let Pt=Mt===0?at:Mt===1?mt:re(mt,J,Mt===2?.39:.74),ft=j+(Mt%2?1:-1)*v(.63,1.38),Nt=n*(Mt<2?v(.069,.157):v(-.028,.086))*(1-.53*O),ve=Et(Pt,Rt(ft,i*v(.17,.319)*(1-.46*O),Nt)),Ut=Et(re(Pt,ve,.49),Rt(ft+.93,ht*.097,v(-.115,.116)));if(U([Pt,Ut,ve],[pt*(Mt<2?.47:.27),pt*.177,.008],3),F(ve,ft,ht*v(.77,1.17),kt+v(-.51,.42),E?.47:.13),Mt%2===0||!S&&Mt===1){let Ot=Et(Ut,Rt(j-.44,ht*.534,ht*.21));U([Ut,Ot],[.022,.007],4),F(Ot,j-.44,ht*.84,kt+.39,.13)}}}return{name:r,h:n,r:i,branch:L,shoots:C,spruce:a,pine:l,narrow:u,droop:E,thicket:S}}function dn(r,f){let{h:n,r:i,narrow:p,spruce:g,pine:b,droop:M,branch:v,shoots:E}=r,u=[],a=[];function l(F,I,D,_,$,G,tt){let Q=u.length/11;return u.push(...F,...I,D,_,$,G,tt),Q}function y(F,I,D,_){a.push(F,I,D,I,_,D)}function S({points:F,radii:I,order:D}){let _=[[11,5,6,4,3],[8,0,4,3,0],[5,0,3,0,0],[3,0,0,0,0]][f][D];if(!_)return;if(f===0&&(D===0||D===2||D===3)){let X=[],O=[];for(let j=0;j<F.length;j++)if(j>0&&j+1<F.length&&(D!==0||j>2))for(let ot of[-.23,0,.23]){let et=ot>0?j+1:j-1,nt=re(F[j-1],F[j+1],.5),st=se(nt,F[j]),J=Math.min(.139,.68*I[j]/Math.max(.001,Math.hypot(...st)));X.push(ot===0?Et(F[j],Kt(st,J)):re(F[j],F[et],Math.abs(ot))),O.push(ot===0?I[j]*(D===0?1.029:1.103):I[j]*.77+I[et]*.23)}else X.push(F[j]),O.push(I[j]),j===0&&D===2&&(X.push(re(F[0],F[1],.16)),O.push(I[0]*1.073));F=X,I=O}let $=F.map((X,O)=>O).filter(X=>f===0||X===0||X===F.length-1||(D===0?X===3||X>=4&&(X-4)%f===0:f===1&&X===2)),G,tt,Q=0,Z=Math.max(1,Math.round(hn*I[0]/1.25));for(let[X,O]of $.entries()){let j=ie(se(F[$[Math.min(X+1,$.length-1)]],F[$[Math.max(0,X-1)]]));G||(G=Math.abs(j[2])>.85?[0,1,0]:So);let ot=ie(fn(j,G));G=ie(fn(ot,j)),X&&(Q+=Math.hypot(...se(F[O],F[$[X-1]])));let et=u.length/11;for(let nt=0;nt<=_;nt++){let st=hn*nt/_,J=Et(Kt(G,Math.cos(st)),Kt(ot,Math.sin(st))),ut=D===0?1+(.036+.127*Math.max(0,1-Math.abs(F[O][2])*1.67))*Math.sin(st*5+O*.27):1,at=Et(F[O],Kt(J,I[O]*ut)),mt=J;if(D===2&&Q<I[0]*3.4){let pt=ie([at[0]-F[0][0],at[1]-F[0][1],0]),ht=Math.min(1,Math.max(0,(Q/I[0]-.88)/2.52));mt=ie(re(pt,J,.12+.88*ht*ht*(3-2*ht)))}l(at,mt,Z*nt/_,Q*.532,p?1:0,.79+.17*Math.min(1,Math.max(0,at[2])),0),X&&nt&&y(tt+nt-1,tt+nt,et+nt-1,et+nt)}tt=et}}function k(F,I,D,_,$,G,tt){let Q=Et(Et(F,I),[0,0,-_]),Z=(nt,st,J,ut)=>{nt[2]<.45&&(nt=[nt[0],nt[1],.05+.4*Math.exp((nt[2]-.45)/.4)]);let at=nt[2]/n,mt=[nt[0]/i,nt[1]/i,(at-.58)*2.43],pt=ie(Et(mt,[0,0,.19])),ht=Math.min(1,Math.max(0,.19+at*.52+Math.hypot(...mt)*.36));return l(nt,pt,st,J,$,G*(.46+.63*ht),ut)},X=Kt(D,.78),O=Z(se(F,X),0,0,0),j=Z(Et(F,X),1,0,0),ot=Z(se(Q,D),0,1,1),et=Z(Et(Q,D),1,1,1);if(tt){let nt=Et(re(F,Q,.52),[0,0,_*.54]),st=Z(se(nt,D),0,.52,.42),J=Z(Et(nt,D),1,.52,.42);y(O,j,st,J),y(st,J,ot,et)}else y(O,j,ot,et)}let R=g||b?5:M?4:p?3:2;if(f===4){let F=g?.27:b?.72:.62;for(let D=0;D<2;D++){let _=Rt(D*Be/2,i*1.32,0),$=[0,0,-.03*n],G=[0,0,n*1.13],tt=(Q,Z,X)=>l(Q,ie([Q[0]/i,Q[1]/i,X*1.5-.45]),Z,X,7+Object.keys(Xe).indexOf(r.name),.91,0);y(tt(se($,_),0,0),tt(Et($,_),1,0),tt(se(G,_),0,1),tt(Et(G,_),1,1))}let I=(D,_)=>l([2*i*D,2*i*_,n*F],ie([D,_,.45]),D+.5,_+.5,6,.98,0);y(I(-.5,-.5),I(.5,-.5),I(-.5,.5),I(.5,.5))}if(f<4)for(let F of v){if(S(F),f===3&&F.order===2||f===2&&F.order===3){let G=F.points[0],tt=F.points.at(-1),Q=ie(se(tt,G)),Z=Kt(ie(fn(Q,So)),F.radii[0]),X=l(Et(G,Z),So,0,0,0,1,0);l(se(G,Z),So,1,0,0,1,0),l(tt,So,.5,1,0,1,0),l(Et(G,[0,0,F.radii[0]]),Z,0,0,0,1,0),l(se(G,[0,0,F.radii[0]]),Z,1,0,0,1,0),a.push(X,X+1,X+2,X+3,X+4,X+2)}if(f!==3||F.order!==2)continue;let I=F.points.at(-1),D=Math.atan2(I[1],I[0]),_=(g?.429:b?.53:.637)*i*(g?1-.62*I[2]/n:1),$=Et(I,Rt(D,-_*.485,-_*.65));k($,Rt(D,_*.58,_*1.53),Rt(D+Be/2,_,0),0,6,.94,!1),k(Et($,Rt(D,-_*.5,_*.8)),Rt(D,_*1.81,_*.12),Rt(D+Be/2,_*.91,_*.38),.14,6,.91,!1),!g&&!b&&(k(Et($,Rt(D+1.1,_*.46,.31*_)),Rt(D+.41,_*.88,_*1.12),Rt(D-.46,_*.87,0),.22,6,1,!1),k(Et($,Rt(D-.92,_*.54,_*.63)),Rt(D-1.4,.91*_,.57*_),Rt(D-.27,_*.83,-.3*_),0,6,.95,!1))}for(let F=0;f<3&&F<E.length;F++){let{p:I,sprays:D}=E[F],_=f===2?3:f===1?Math.min(5,D.length):D.length;for(let $=0;$<_;$++){let{forward:G,across:tt,bend:Q,gain:Z,tile:X}=D[$],O=f===2?1.079:f===1?1.037:1;k(I,Kt(G,O),Kt(tt,f===2?1.32:O),Q,R===2?R+X:R,Z,f===0&&$<4)}}let L=u.length/11;if(L>65535)throw new RangeError("Oversized tree mesh");let C=new Float32Array(L*7),U=new Int8Array(C.buffer);for(let F=0;F<L;F++){let I=F*11,D=F*28;for(let _=0;_<3;_++)C[7*F+_]=u[I+_],U[D+12+_]=Math.round(u[I+3+_]*127);U[D+15]=Math.round(u[I+10]*127),C[7*F+4]=u[I+6],C[7*F+5]=u[I+7],U[D+24]=u[I+8],U[D+25]=Math.min(255,Math.round(u[I+9]*192))}return{data:C,indices:new Uint16Array(a)}}var Ei=r=>"rgb("+r.map(Math.round).join(",")+")";function pa(r,f){let n=$e(f?1729:914),i=r.canvas.width,p=r.createImageData(i,i),g=Float32Array.from({length:256*256},()=>n());function b(v,E,u,a){v*=u,E*=a;let l=Math.floor(v),y=Math.floor(E),S=(k,R)=>g[(k&u-1)+((R&a-1)<<8)];return((1-v+l)*S(l,y)+(v-l)*S(l+1,y))*(1-E+y)+((1-v+l)*S(l,y+1)+(v-l)*S(l+1,y+1))*(E-y)}let M=new Float32Array(i);for(let v=0;v<i;v++){for(let E=0;E<i;E++){let u=E/i,a=v/i,l=u+.044*b(u,a,8,4)+.013*b(u,a,32,16)+.003*b(u,a,128,32),y=a+.013*b(u,a,8,16),S=Math.abs(b(l,y,32,8)-.48),k=b(l,y,64,16),R=.5+.5*Math.tanh((k-.43)*11),L=b(l,y,128,32),C=b(u,y,16,128);M[E]=f?.81+.16*C-.52*Math.max(0,1-S*5)*Math.pow(L,2)-.51*Math.max(0,C-.74)*3.6:.22+.185*b(l,y,8,4)+.315*Math.min(1,S*7)+.167*R+.18*L+.129*(n()-.5)}for(let E=0;E<i;E++){let u=4*(E+v*i);p.data[u]=M[E]*255,p.data[u+1]=b(E/i,v/i,16,32)*255,p.data[u+2]=128+260*(M[(E+1)%i]-M[(E+i-1)%i]),p.data[u+3]=255}}r.putImageData(p,0,0)}function ma(r,f){let n=$e(751*f+331),i=f===5,p=f===4,g=Math.PI*2,b=(E,u,a,l,y,S)=>{r.lineWidth=y,r.strokeStyle=S,r.beginPath(),r.moveTo(E,u),r.lineTo(a,l),r.stroke()},M="rgb(87,76,48)";function v(E,u,a,l,y){let S=l*Math.cos(a),k=l*Math.sin(a),R=i?.081:p?.125:.24+n()*.16,L=S*R,C=k*R,U=y*(.59+n()*.64);r.fillStyle=Ei([U*(.86+n()*.259),U,U*(.73+n()*.53)]),r.beginPath(),r.moveTo(E,u),r.quadraticCurveTo(E+S*.17-C*1.69,u+k*.17+L*1.69,E+S,u+k),r.quadraticCurveTo(E+S*.4+C*1.39,u+k*.4-L*1.39,E,u),r.fill(),!i&&l>9&&(b(E,u,E+S*.78,u+k*.78,.61,"rgba(248,251,147,.44)"),r.fillStyle="rgba(18,30,19,.21)",r.beginPath(),r.moveTo(E,u),r.lineTo(E+S,u+k),r.quadraticCurveTo(E+S*.4+C*1.39,u+k*.4-L*1.39,E,u),r.fill())}for(let E=0;E<16;E++){let u=E/16,a=128+Math.sin(u*6)*5,l=u*226,y=128+Math.sin((E+1)/16*6)*5,S=(E+1)/16*226;b(a,l,y,S,3.3-2.8*u,M);let R=(E%2===0?1:-1)*(i?.87:1)*Math.min(103,(E===15?13:59+45*n())*Math.sin(.4+u*2.37)),L=Math.min(220-l,i?49:32+35*n()),C=i?17:10;for(let U=0;U<C;U++){let F=U/C,I=a+R*F,D=l+L*F*F*.34+L*.66*F,_=a+R*(F+1/C),$=l+L*(F+1/C)*(.66+.34*(F+1/C));b(I,D,_,$,1.6-F,M);let G=U%2===0?1:-1,tt=Math.atan2($-D,_-I)+G*(.39+.74*n()),Q=i?16+10*n():9+11*n(),Z=_+Math.cos(tt)*Q*.7,X=$+Math.sin(tt)*Q*.7;i||b(_,$,Z,X,.93,M);let O=165+n()*38+15*F;for(let j=0;j<(i?3:6);j++){let ot=j*.16,et=j%2===0?1:-1;v(_+(Z-_)*ot,$+(X-$)*ot,tt+et*n()*(i?.55:1.26),Q*(.57+.46*n()),O)}}}for(let E=0;E<21;E++)v(125+n()*10,220+n()*8,g*n(),9+n()*9,201)}function va(r,f){let n=$e(193885);function i(u,a,l,y){for(let S=0;S<48;S++){let k=n()*6.283,R=n()**.64*l,L=y*(.61+n()*.643)-Math.sin(k)*R*.86;r.fillStyle=Ei([L*.99,L,L*.98]),r.beginPath(),r.ellipse(u+Math.cos(k)*R,a+Math.sin(k)*R,l*(.09+n()*.21),l*(.102+n()*.206),k,0,6.2832),r.fill()}}if(!f){for(let u=0;u<46;u++){let a=u*2.39996,l=82*Math.sqrt(u/46)*(.8+.24*n());i(128+Math.cos(a)*l,128+Math.sin(a)*l,21+n()*12,169+n()*38)}return}let{branch:p,shoots:g,r:b,h:M}=f,v=u=>128+u[0]*96/b,E=u=>(u[2]/M+.03)*220;r.strokeStyle="rgb(129,88,81)";for(let{points:u,radii:a,order:l}of p)if(!(l===1||l>2)){r.beginPath();for(let y of u)r.lineTo(v(y),E(y));r.lineWidth=Math.max(1.6,a[0]*99/b),r.stroke()}for(let{p:u,sprays:a}of g){let l=a[0].forward,y=Math.hypot(...l)*92/b;i(v(u)+l[0]*38/b,E(u)+l[2]*90/M,y*.73,139+58*u[2]/M+n()*26)}}function Ti(r,f){let n=f?128:256,i=document.createElement("canvas");i.width=i.height=n;let p=i.getContext("2d",{willReadFrequently:!0}),g=r.createTexture(),b=r.TEXTURE_2D_ARRAY;r.bindTexture(b,g);let M=Object.keys(Xe);r.texStorage3D(b,1+Math.log2(n),r.RGBA8,n,n,M.length+7);for(let v=0;v<M.length+7;v++){p.setTransform(n/256,0,0,n/256,0,0),p.clearRect(0,0,256,256),v<2?pa(p,v===1):v<6?ma(p,v):va(p,v===6?null:io(M[v-7],0));let E=p.getImageData(0,0,n,n).data;for(let u=0;u<E.length;u+=4){let a=E[u+3]/255;E[u]*=a,E[u+1]*=a,E[u+2]*=a}r.texSubImage3D(b,0,0,0,v,n,n,1,r.RGBA,r.UNSIGNED_BYTE,E)}return r.generateMipmap(b),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.LINEAR),r.bindTexture(b,null),g}var os=64,Se=r=>Math.floor(r/os),Si=(r,f)=>Se(r)+Se(f)*1024,ns=Object.keys(Xe),Ge=13,un=ns.length*xe;function ba(r,f,n){let i=new Map,p=Qn(f,n,r).routes;for(let g of n)for(let[,b,M]of r.gardens[g].ways)p.push({width:b,points:M});for(let{width:g,points:b}of p){let M=g*.5+.21;for(let v=1;v<b.length;v++){let[E,u]=b[v-1],[a,l]=b[v],y=a-E,S=l-u,k={a:E,b:u,dx:y,dy:S,sq:Math.max(.01,y*y+S*S),margin:M*M};for(let R=Se(Math.min(E,a)-M);R<=Se(Math.max(E,a)+M);R++)for(let L=Se(Math.min(u,l)-M);L<=Se(Math.max(u,l)+M);L++){let C=R+1024*L;i.has(C)||i.set(C,[]),i.get(C).push(k)}}}return(g,b)=>{let M=i.get(Si(g,b));if(!M)return!1;for(let{a:v,b:E,dx:u,dy:a,sq:l,margin:y}of M){let S=Math.max(0,Math.min(1,((g-v)*u+(b-E)*a)/l));if((g-v-S*u)**2+(b-E-S*a)**2<y)return!0}return!1}}function Ii(r,f,n,i,p,g,b){if(f>=2026)return;let M=ba(r.plan,f,n),v=new Map,E=new Set;for(let{key:u,rows:a,form:l}of r.groups){let y=Fe.get(u);if(!y)continue;let[S,k,R,L,C]=y,[U,F]=Xe[S],I=ns.indexOf(S);for(let D of a){let _=16*D;if(f<i[_+11]||f>=i[_+15])continue;let $=i[_],G=i[_+1],tt=i[_+2],Q=!g(D)[6].startsWith("green-");if(p.level($,G)<=.18||Q&&(M($,G)||!b.free($,G,0))){E.add(D);continue}let Z=so(D),X=so(D+8712)-.5,O=k*i[_+4],j=l.top*i[_+6],ot=i[_+3]+(Z-.5)*.93,et=I*xe+Math.floor(Z*xe),nt=O/F,st=j/U,J=[$,G,tt,D,Math.cos(ot),Math.sin(ot),nt,st,R*Math.sqrt(i[_+8])*(1+.31*X),L*Math.sqrt(i[_+9])*(1+.17*X),C*Math.sqrt(i[_+10])*(1-.24*X),X],ut=Si($,G),at=v.get(ut);at||(at={x:(Se($)+.5)*os,y:(Se(G)+.5)*os,low:tt,high:tt,rows:[]},v.set(ut,at)),at.low=Math.min(at.low,tt-1),at.high=Math.max(at.high,tt+1.16*j),at.rows.push({x:$,y:G,z:tt+j*.52,radius:Math.hypot(j*.62,O*1.38),scale:(.88+.24*so(D+201))*Math.min(1.21,.56+j*.036),batch:et,data:J})}}return{blocks:Array.from(v.values()),omitted:E}}var es=[22,50,87,195];function ga(r,f,n){let i=r/(f*(n?.74:1));for(let p=0;p<es.length;p++){let g=i/es[p];if(g<=.946)return p;if(g<1.054)return p+(g-.946)/.108}return es.length}function ya(r,f,n,i,p,g){let b=[],M=0;function v(R,L,C){let U=R*un+(R===4?L.batch-L.batch%xe:L.batch);(b[U]??=[]).push(L.data,C),M++}let[E,u,a]=f.eye,l=g&&a<110;for(let R of r.blocks){let{x:L,y:C,low:U,high:F,rows:I}=R;if(p){let D=1.42*p.span+165;if(Math.abs(L-p.centre[0])>D||Math.abs(C-p.centre[1])>D)continue}else if(!Number.isFinite(n(f,L,C,(U+F)*.5,Math.hypot(65,(F-U)*.5))))continue;for(let D of I){if(!p&&!Number.isFinite(n(f,D.x,D.y,D.z,D.radius)))continue;let _=Math.sqrt((E-D.x)**2+(u-D.y)**2+(a-D.z)**2);if(!p&&l&&_>780)continue;let $=ga(_,D.scale,i);if(p)v(Math.max(p.span>490?4:2,Math.round($)),D,1);else{let G=Math.floor($),tt=1-($-G);v(G,D,tt),tt<1&&v(G+1,D,-tt)}}}let y=new Float32Array(M*Ge),S=[],k=0;for(let R=0;R<b.length;R++){if(!b[R])continue;let L=b[R];S.push({index:R,first:k,count:L.length/2});for(let C=0;C<L.length;C+=2){let U=k++*Ge;y.set(L[C],U),y[U+Ge-1]=L[C+1]}}return{ranges:S,packed:y}}var Ri=`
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
}`,Fi=`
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
`,xa=`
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
}`,pn=class{constructor(f,n,i,p){let{header:g,lens:b,air:M,shadowLight:v}=p;this.gl=f,this.compact=i,this.meshes=new Map,this.stems=new Map;try{this.main=new n(f,g+b+Ri,g+b+M+v+no+Fi+xa),this.shadow=new n(f,g+`#define SHADOW
`+b+Ri,g+Fi+"void main(){surfaceColour();}"),this.sprays=Ti(f,i),this.instances=f.createBuffer()}catch(E){throw this.dispose(),E}}mesh(f){if(this.meshes.has(f))return this.meshes.get(f);let n=this.gl,i=f%un;this.stems.has(i)||this.stems.set(i,io(ns[Math.floor(i/xe)],i%xe));let p=this.stems.get(i),{data:g,indices:b}=dn(p,Math.floor(f/un)),M=n.createVertexArray(),v=n.createBuffer(),E=n.createBuffer();n.bindVertexArray(M),n.bindBuffer(n.ARRAY_BUFFER,v),n.bufferData(n.ARRAY_BUFFER,g,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,E),n.bufferData(n.ELEMENT_ARRAY_BUFFER,b,n.STATIC_DRAW);for(let a=0;a<8;a++)n.enableVertexAttribArray(a);n.vertexAttribPointer(0,3,n.FLOAT,!1,28,0),n.vertexAttribPointer(1,4,n.BYTE,!0,28,12),n.vertexAttribPointer(2,2,n.FLOAT,!1,28,16),n.vertexAttribPointer(3,2,n.UNSIGNED_BYTE,!1,28,24);for(let a=4;a<8;a++)n.vertexAttribDivisor(a,1);let u={vao:M,points:v,elements:E,count:b.length};return this.meshes.set(f,u),u}draw(f,n,i,p,{shadow:g=!1,picking:b=!1,moving:M=!1,selected:v=0,pixel:E}={}){let u=this.gl,a=g?this.shadow:this.main,l=b?i.trees:ya(f,n,p,this.compact,g?i:null,M);if(!g&&!b&&(i.trees=l,l.time=matchMedia("(prefers-reduced-motion: reduce)").matches?0:performance.now()*.001%65536),!l?.packed.length)return!1;a.use(n,i.centre,i.span),g||(i.street.bind(a),a.sampler("shade",3,i.shadows.depth),u.uniform1i(a.at("picking"),Number(b)),u.uniform1i(a.at("selected"),v),b&&u.uniform2fv(a.at("pickPixel"),E),u.uniform1f(a.at("clockTime"),l.time)),u.activeTexture(u.TEXTURE10),u.bindTexture(u.TEXTURE_2D_ARRAY,this.sprays),u.uniform1i(a.at("sprays"),10),u.bindBuffer(u.ARRAY_BUFFER,this.instances),u.bufferData(u.ARRAY_BUFFER,l.packed,u.STREAM_DRAW);for(let{index:y,first:S,count:k}of l.ranges){let{vao:R,count:L}=this.mesh(y);u.bindVertexArray(R),u.bindBuffer(u.ARRAY_BUFFER,this.instances);for(let C=0;C<3;C++)u.vertexAttribPointer(4+C,4,u.FLOAT,!1,4*Ge,S*Ge*4+C*16);u.vertexAttribPointer(7,1,u.FLOAT,!1,4*Ge,S*Ge*4+48),u.drawElementsInstanced(u.TRIANGLES,L,u.UNSIGNED_SHORT,0,k)}return u.bindVertexArray(null),l.ranges[0].index<un&&!!l.time}dispose(){let f=this.gl;for(let{vao:n,points:i,elements:p}of this.meshes.values())f.deleteVertexArray(n),f.deleteBuffer(i),f.deleteBuffer(p);this.meshes.clear(),this.stems.clear(),this.main&&f.deleteProgram(this.main.program),this.shadow&&f.deleteProgram(this.shadow.program),this.sprays&&f.deleteTexture(this.sprays),this.instances&&f.deleteBuffer(this.instances)}};function mn(r,f){let n=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0],p=r.length/7;for(let E=0;E<r.length;E+=7)for(let u=0;u<3;u++)n[u]=Math.min(n[u],r[E+u]),i[u]=Math.max(i[u],r[E+u]);let g=i.map((E,u)=>E-n[u]),b=Math.max(...g),M=new Float32Array(r.length+42);M.set(r);for(let E=0;E<r.length;E+=7)for(let u=0;u<3;u++)M[E+u]=(2*M[E+u]-n[u]-i[u])/b;let v=r.length;for(let[E,u]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])M.set([E,u,-g[2]/b-.002,0,0,0,-1],v),v+=7;return{vertices:M,count:p,angle:f}}function zi(r,f){let[n,,i,p,g]=Fe.get(r),b=io(n,Math.floor(so(f)*xe)),{data:M,indices:v}=dn(b,0),E=new Uint8Array(M.buffer),u=[],a=$e(f+4127),l=b.narrow?[.77,.74,.69]:[.362,.299,.238];for(let k of v){if(E[28*k+24]>=2)continue;let R=7*k,L=Math.max(-.025,M[R+2]),C=E[28*k+25]/192;u.push(M[R],M[R+1],L,l[0]*C,l[1]*C,l[2]*C,.02)}let y=b.pine||b.spruce,S=y?6:5;for(let{p:k,sprays:R}of b.shoots)for(let{forward:L,across:C,bend:U,gain:F}of R){let I=($,G,tt=0)=>{let Q=k.map((Z,X)=>Z+L[X]*$+C[X]*G);return Q[2]=Math.max(.05,Q[2]+tt-U*$*$),Q},D=($,G)=>u.push(...$,i*G,p*G,g*G,.015),_=F*(.63+.49*k[2]/b.h+.17*Math.hypot(k[0],k[1])/b.r);D(I(0,-.021),.52),D(I(0,.021),.52),D(I(1,0),.81);for(let $=0;$<2*S;$++){let G=.08+$*.74/(2*S),Q=($%2===0?1:-1)*(y?.56:.78)*(.67+.46*a())*Math.sin(.66+2.42*G),Z=y?.071:b.droop?.09:.123,X=G+(y?.074:.116),O=(a()-.53)*.23,j=I(G,0),ot=I(X-Z,Q*.52,O),et=I(X+Z,Q*.52,O+.062),nt=I(X+.126,Q,O+.025),st=_*(.68+.43*a());D(j,st*.8),D(ot,st),D(et,st*.96),D(ot,st),D(et,st*.96),D(nt,st*1.24)}}return mn(u,24)}function _i(r,f,n){let i=f.objects[n];if(!i||f.redirects[n])return;let p=i[0];if(r.sites[p]?.row===n||i[6]==="survey"&&/^[wr]\d+$/.test(i[8])&&p==="house-"+i[8])return p}function Pi(r,f,n){let i=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(r),p=setTimeout(f,i?24e4:3e4),g;return i&&(g=setTimeout(f,6e4)),{received(b){!i||b<=0||(clearTimeout(g),g=setTimeout(f,3e4),n?.(b))},close(){clearTimeout(g),clearTimeout(p)}}}var Ci=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function Li(r){return Ci.has(r)}function Ni(r,f,n){for(let i=1;i*16<r.length;i++){let p=i*16;if(r[p+11]>2026||r[p+15]<=2026)continue;let g=r[p],b=r[p+1];if(g<-300||g>400||b<-270||b>350)continue;let M=f(i)[0];if(!(M!=="auto"&&!Ci.has(M)))for(let[v,E,u,a,l,y]of n){let S=g-v,k=b-E;if(Math.abs(S*u+k*a)<=l&&Math.abs(k*u-S*a)<=y){r[p+11]=r[p+15];break}}}}function ae(r){if(!r)throw new Error("Invalid December 2026 geometry")}function Ui(r){let f=new DataView(r).getUint32(0,!0),n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(r,4,f)));ae(n.format==="YDW1"&&n.year===2026);for(let[b,M]of[[n.walks,6],[n.clearings,6],[n.barriers,5],[n.pools,5]])ae(Array.isArray(b)&&b.length>0&&b.every(v=>v.length===M&&v.every(Number.isFinite)));ae(n.walks.length===4&&n.walks.every(([,,b,M,v,E])=>Math.abs(b*b+M*M-1)<1e-4&&v>0&&E>0)),ae(n.roads.length>0&&n.roads.every(b=>b.length===4&&b.every(Number.isFinite)));let i=4+Math.ceil(f/4)*4;function p(b){ae(Number.isSafeInteger(b)&&b>=0&&i+b<=r.byteLength);let M=new Uint8Array(r,i,b);return i+=b,M}let g=n.models.map(([b,M,v,E,u])=>{ae(M>0&&v>0&&v%3===0&&u>0&&[M,v,E,u].every(Number.isInteger));let a=p(M*16),l=p(v*4),y=p(E*20),S=p(u*24),k=new Uint32Array(r,l.byteOffset,v);return ae(k.every(R=>R<M)),{name:b,vertices:a,indices:l,lights:y,poses:S,count:u}});return ae(i===r.byteLength),{...n,models:g}}function Oi(r,f,n){let{vertices:i,indices:p}=r.models.find(a=>a.name==="linden"),g=new Float32Array(i.buffer,i.byteOffset,i.length/4),b=new Uint32Array(p.buffer,p.byteOffset,p.length/4),M=new Float32Array(b.length*4),v=new Uint8Array(M.buffer),E=0;for(let a=2;a<g.length;a+=4)E=Math.max(E,g[a]);let u=0;for(let a=0;a<b.length;a+=3){let l=4*b[a],y=4*b[a+1],S=4*b[a+2];if(n){let k=g[y]-g[l],R=g[y+1]-g[l+1],L=g[y+2]-g[l+2],C=g[S]-g[l],U=g[S+1]-g[l+1],F=g[S+2]-g[l+2];if(Math.hypot(R*F-L*U,L*C-k*F,k*U-R*C)<.095)continue}for(let k of[l,y,S]){for(let R=0;R<3;R++)M[u+R]=g[k+R]*f/E;v.set([89,68,61,10],4*(u+3)),u+=4}}return M.subarray(0,u)}var Io=[-320,-320,768,704],zo=[-2560,-1728,4608,4608];function Di(r,f,n,i){let p=i?Io:zo,g=i?2:1/3,b=document.createElement("canvas");b.width=p[2]*g,b.height=p[3]*g;let M=b.getContext("2d");M.fillStyle="#000",M.fillRect(0,0,b.width,b.height),M.setTransform(g,0,0,g,-p[0]*g,-p[1]*g),M.globalCompositeOperation="lighter";for(let[E,u,a,l,y]of f){let S=M.createRadialGradient(E,u,0,E,u,a),k=(l&16777215).toString(16).padStart(6,"0");for(let[R,L]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])S.addColorStop(R,"#"+k+Math.round(y*L*255).toString(16).padStart(2,"0"));M.fillStyle=S,M.fillRect(E-a,u-a,2*a,2*a)}if(i){M.globalCompositeOperation="destination-out";let E={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,fiveLamp:.47,snowBranch:.74,rosette:.99,laceBird:.99,ballerinas:2.92,slats:.76,evergreen:1.91,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:u,poses:a}of i){let l=E[u];if(!l)continue;let y=new Float32Array(a.buffer,a.byteOffset,a.byteLength/4);for(let S=0;S<y.length;S+=6){let k=y[S+5]*l;M.save(),M.translate(y[S],y[S+1]),M.rotate(u==="digits"?Math.atan2(y[S+4],y[S+3])+Math.PI/2:-.43),u==="digits"?M.scale(3.9,.83):l<1.3&&(M.scale(1.7,.89),M.translate(k*.56,0));let R=k*1.52,L=M.createRadialGradient(0,0,0,0,0,R);L.addColorStop(0,"rgba(0,0,0,.68)"),L.addColorStop(.43,"rgba(0,0,0,.40)"),L.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=L,M.fillRect(-R,-R,R*2,R*2),M.restore()}}}let v=n(r,b);return b.width=b.height=1,v}var bn=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${Io[0]}.,${Io[1]}.))/vec2(${Io[2]}.,${Io[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${zo[0]}.,${zo[1]}.))/vec2(${zo[2]}.,${zo[3]}.);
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
`,wa=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,Ma=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,ka=`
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
`,Aa=`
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
`,Ea=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,ro=16711680;function Ta(){let r=[];function f(n,i){let p=n*Math.PI/10,g=i*Math.PI/10,b=.926*Math.sin(g);return[b*Math.cos(p),b*Math.sin(p),1.014-.926*Math.cos(g),0]}for(let n=0;n<20;n++)for(let i=0;i<10;i++){let p=f(n,i),g=f(n+1,i),b=f(n+1,i+1),M=f(n,i+1);i&&r.push(...p,...g,...b),i<9&&r.push(...b,...M,...p)}return new Float32Array(r)}var vn=class{buffers=[];arrays=[];batches=[];constructor(f,n,{Pipeline:i,header:p,lens:g,air:b,paint:M,winterModels:v=[]}){this.gl=f;let[E,u,a,l]=n.walks;this.laneAxis=l.slice(0,4),this.laneExtent=l.slice(4),this.globes=[];for(let{name:S,poses:k}of n.models){if(S!=="laceBird"&&S!=="rosette")continue;let R=new Float32Array(k.buffer,k.byteOffset,k.length/4);for(let L=0;L<R.length;L+=6)this.globes.push(R[L],R[L+1])}ae(this.globes.length===6),this.musicAxis=a.slice(0,4),this.musicExtent=a.slice(4),this.cinemaAxis=E.slice(0,4),this.merchantAxis=u.slice(0,4),this.walkExtents=[...E.slice(4),...u.slice(4)];let y=p+g+wa;try{this.map=Di(f,n.pools,M,n.models);let S=new ArrayBuffer(n.roads.length*20),k=new Uint8Array(S),R=new Float32Array(S),L=n.roads.map(([C,U,F,I],D)=>{R.set([C,U,F+4.4,-8*I],D*5);let _=D%9===1;return k.set(_?[184,216,255,190]:[255,192,116,206],D*20+16),[C,U,18+I*13,_?12641023:16763796,.41*I]});this.roads=Di(f,L,M),this.roadPoints=this.array(k,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=n.roads.length,f.bindVertexArray(null),this.solid=new i(f,y+Ma,p+g+b+bn+ka),this.stars=new i(f,y+Aa,p+Ea);for(let C of n.models){let{name:U,count:F,vertices:I,indices:D,lights:_,poses:$}=C,G=this.buffer($),tt=this.array(I,G,!1);this.buffer(D,f.ELEMENT_ARRAY_BUFFER);let Q=_.length?this.array(_,G,!0):null,Z=U==="laceBird"||U==="rosette",X=Z?Ta():null,O=new Float32Array(I.buffer,I.byteOffset,I.length/4),j=0;for(let ot=0;ot<O.length;ot+=4)j=Math.max(j,Math.hypot(O[ot],O[ot+1],O[ot+2]));this.batches.push({name:U,finish:U==="ice"?1:U==="hall"?2:U==="slope"?3:0,feature:ro+1+v.indexOf(Z?"laceBird":U),shell:X&&{mesh:this.array(X,G,!1),count:X.length/4},count:F,radius:j,instances:G,poses:new Float32Array($.buffer,$.byteOffset,$.length/4),visible:new Float32Array(F*6),mesh:tt,points:Q,faces:D.length/4,bulbs:_.length/20}),f.bindVertexArray(null)}}catch(S){throw this.dispose(),S}}buffer(f,n=this.gl.ARRAY_BUFFER){let i=this.gl,p=i.createBuffer();return ae(p),this.buffers.push(p),i.bindBuffer(n,p),i.bufferData(n,f,i.STATIC_DRAW),p}array(f,n,i){let p=this.gl,g=p.createVertexArray();ae(g),this.arrays.push(g),p.bindVertexArray(g),this.buffer(f);let b=(M,v,E,u,a)=>{p.enableVertexAttribArray(M),p.vertexAttribPointer(M,v,E,!1,u,a)};return b(0,3,p.FLOAT,i?20:16,0),b(1,4,p.UNSIGNED_BYTE,i?20:16,i?16:12),i&&b(4,1,p.FLOAT,20,12),p.bindBuffer(p.ARRAY_BUFFER,n),b(2,3,p.FLOAT,24,0),b(3,3,p.FLOAT,24,12),p.vertexAttribDivisor(2,1),p.vertexAttribDivisor(3,1),g}cull(f,n,i){let p=this.gl,g=p.drawingBufferHeight/(2*f.vertical);for(let b of this.batches){let{poses:M,visible:v,radius:E}=b,u=0;for(let a=0;a<M.length;a+=6){let l=(E+1)*M[a+5],y=n(f,M[a],M[a+1],M[a+2],l);!Number.isFinite(y)||l*g/y<(i?2.2:.67)||(v.set(M.subarray(a,a+6),u),u+=6)}b.count=u/6,u&&(p.bindBuffer(p.ARRAY_BUFFER,b.instances),p.bufferSubData(p.ARRAY_BUFFER,0,v,0,u))}}draw(f,n,i,p){let{gl:g,solid:b,stars:M}=this;n||this.cull(f,i,p),b.use(f,[0,0,0],1),b.sampler("lamps",5,this.map),b.sampler("streets",6,this.roads),g.uniform1i(b.at("december"),1),g.uniform1i(b.at("picking"),Number(n));for(let v of this.batches)v.count&&(g.uniform1i(b.at("finish"),v.finish),g.uniform1i(b.at("feature"),v.feature),g.bindVertexArray(v.mesh),g.drawElementsInstanced(g.TRIANGLES,v.faces,g.UNSIGNED_INT,0,v.count),n&&v.shell&&(g.bindVertexArray(v.shell.mesh),g.drawArraysInstanced(g.TRIANGLES,0,v.shell.count,v.count)));if(!n){M.use(f,[0,0,0],1),g.uniform1f(M.at("height"),g.drawingBufferHeight),g.depthMask(!1),g.enable(g.BLEND),g.blendFunc(g.ONE,g.ONE);for(let v of this.batches)v.count&&v.points&&(g.bindVertexArray(v.points),g.drawArraysInstanced(g.POINTS,0,v.bulbs,v.count));f.eye[2]>52&&(g.bindVertexArray(this.roadPoints),g.drawArraysInstanced(g.POINTS,0,this.roadCount,1)),g.disable(g.BLEND),g.depthMask(!0)}g.bindVertexArray(null)}dispose(){let f=this.gl;for(let n of this.arrays)f.deleteVertexArray(n);for(let n of this.buffers)f.deleteBuffer(n);this.map&&f.deleteTexture(this.map),this.roads&&f.deleteTexture(this.roads),this.solid&&f.deleteProgram(this.solid.program),this.stars&&f.deleteProgram(this.stars.program)}};var ss="Собинова, 33";function Bi(r){return/^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(r)}function wn(){return is(rs(ze),119)}function is(r,f){let n=new Uint32Array(r.buffer),i=[];for(let p=0;p<r.length;p+=5){let g=n[p+3],b=g>>>24&15;i.push(r[p],r[p+1],Math.max(-.036,r[p+2]),(g&255)/255,(g>>>8&255)/255,(g>>>16&255)/255,b===5||b===15?.62:.064)}return mn(i,f)}var ze=15389,Mn="house-w115478389",Ra=[[-4.42771,10.39903],[-7.22762,-8.70081],[4.43236,-10.40093],[7.22222,8.709]],ce=19.31,we=11.78,Ie=[233,121,77,12],_o=[211,86,52,12],gn=[247,150,102,12],le=[138,56,35,12],Fa=[242,228,203,13],Ve=[74,48,43,14],yn=[59,60,66,14],Sa=[69,77,89,5],Po=[106,106,110,2],ji=[147,151,157,13],xn=[153,75,46,14],He=[2.45,6,8.29,10.58,13.65,17.52],qi=3.35,Gt=7.84;function rs(r,f=!1){let n=[];function i(U,F,I,D){let _=U/ce,$=F/we,[G,tt,Q,Z]=Ra,X=nt=>(1-$)*(G[nt]*(1-_)+tt[nt]*_)+$*(Z[nt]*(1-_)+Q[nt]*_),[O,j,ot,et=8]=D;n.push(X(0),X(1),I,O|j<<8|ot<<16|et<<24,r)}function p(U,F,I,D,_){for(let $ of[U,F,I,I,D,U])i(...$,_)}function g(U,F,I,D){for(let _ of[U,F,I])i(..._,D)}function b(U,F,I,D){let _=(O,j,ot,et,nt)=>p(U(...O),U(...j),U(...ot),U(...et),nt);function $(O,j,ot,et,nt,st){j>O&&et>ot&&_([O,nt,ot],[j,nt,ot],[j,nt,et],[O,nt,et],st)}function G(O,j,ot,et,nt,st,J=.002){$(O,j,ot,et,nt,st),_([O,nt,et],[j,nt,et],[j,J,et],[O,J,et],st),_([O,J,ot],[j,J,ot],[j,nt,ot],[O,nt,ot],le);for(let ut of[O,j])_([ut,J,ot],[ut,nt,ot],[ut,nt,et],[ut,J,et],st)}let tt=F===ce&&I===He,Q=He.at(-1);function Z(O,j){let ot=j?qi:-.87,et=j?Gt:qi,nt=0;for(let st of O){let J=tt&&!j&&st===Q,ut=J?.765:.604,at=st-ut,mt=st+ut,pt=J?-.04:j?4.39:.72,ht=J?2.76:j?6.47:2.38,kt=J?Ve:Fa,Mt=ft=>ht+(J?0:.113*(1-ft*ft));$(nt,at,ot,et,0,Ie),$(at,mt,ot,pt,0,_o),nt=mt;for(let ft of[at,mt])_([ft,0,pt],[ft,.19,pt],[ft,.19,ht],[ft,0,ht],xn),$(ft===at?ft-.061:ft,ft===at?ft:ft+.061,pt,ht,-.008,kt);let Pt=J?1:6;for(let ft=0;ft<Pt;ft++){let Nt=2*ft/Pt-1,ve=2*(ft+1)/Pt-1,Ut=st+Nt*ut,Ot=st+ve*ut,fe=Mt(Nt),Dt=Mt(ve);_([Ut,0,fe],[Ot,0,Dt],[Ot,0,et],[Ut,0,et],Ie),_([Ut,-.008,fe],[Ot,-.008,Dt],[Ot+.061*ve,-.008,Dt+.086],[Ut+.061*Nt,-.008,fe+.086],kt),_([Ut,0,fe],[Ot,0,Dt],[Ot,.19,Dt],[Ut,.19,fe],Ve),_([Ut,.19,pt],[Ot,.19,pt],[Ot,.19,Dt],[Ut,.19,fe],J?yn:Sa),_([Ut,.157,fe-.085],[Ot,.157,Dt-.085],[Ot,.157,Dt],[Ut,.157,fe],Ve)}for(let ft of[at,st-.035,mt-.07])$(ft,ft+.07,pt,ht,.153,Ve);if($(at,mt,ht-.48,ht-.395,.149,Ve),$(at,mt,pt,pt+.087,.147,Ve),J){for(let ft of[at+.085,st+.06])$(ft,ft+.62,.2,2.2,.14,[106,74,56,14]),$(ft+.049,ft+.57,.95,2.15,.13,[61,71,78,15]);for(let ft of[st-.12,st+.085])$(ft,ft+.036,.86,1.37,.105,[198,157,87,13]);G(at-.1,mt+.1,-.16,.042,-.21,ji,.2)}else if(G(at-.105,mt+.105,pt-.084,pt,-.105,j?gn:le,.2),j){for(let ft of[at-.093,mt+.016])G(ft,ft+.078,pt-.45,pt-.085,-.061,_o);G(at,mt,pt-.25,pt-.19,-.039,gn)}}$(nt,F,ot,et,0,Ie)}Z(D,!1),Z(I,!0);let X=tt?Q-1.3:F;if(tt?(G(0,Q-.85,.04,.22,-.052,le),G(Q+.85,F,.04,.22,-.052,le)):G(0,F,.04,.22,-.052,le),!D.length)for(let O=0;O<6;O++){let j=.757+O*.409;$(0,F,j-.062,j+.21,-.014,le),G(0,F,j,j+.361,-.086,Ie)}if(tt){for(let O=0;O<6;O++){let j=.757+O*.409,ot=0;for(let et of He.slice(0,-1).concat([X+.724])){let nt=et-.724;$(ot,nt,j-.059,j+.34,-.014,le);let st=Math.max(1,Math.round((nt-ot)/.8));for(let J=0;J<st;J++){let ut=ot+(nt-ot)*J/st;G(ut+.019,ot+(nt-ot)*(J+1)/st-.018,j,j+.366,-.089,Ie)}ot=et+.724}}for(let O of He.slice(0,-1))$(O-.724,O+.724,2.591,3.151,-.014,le),G(O-.723,O+.723,2.644,3.166,-.072,Ie),G(O-.124,O+.124,2.566,2.824,-.102,gn);for(let O of[4.29,11.89,15.63]){G(O-.135,O+.135,3.66,7.41,-.07,le);for(let j=0;j<9;j++){let ot=3.69+j*.389,et=j%2?.255:.454;G(O-et,O+et,ot,ot+.341,-.128,Ie)}}}for(let O of[0,F])for(let j=0;j<9;j++){let ot=3.69+j*.389,et=j%2?.55:.84;G(O===0?0:O-et,O===0?et:O,ot,ot+.344,-.081,_o)}for(let[O,j,ot,et]of[[3.25,.1,-.073,le],[3.35,.16,-.12,gn],[3.51,.078,-.18,_o],[3.59,.064,-.103,Ie],[6.98,.075,-.075,_o],[7.37,.25,-.155,le],[7.62,.216,-.275,xn]])G(0,F,O,O+j,ot,et);G(-.38,F+.38,Gt-.1,Gt,-.38,xn,-.29),_([0,0,Gt-.096],[F,0,Gt-.096],[F+.29,-.29,Gt-.096],[-.29,-.29,Gt-.096],xn)}b((U,F,I)=>[U,F,I],ce,He,He),b((U,F,I)=>[ce-F,U,I],we,[1.84,5.92],[5.92]);let M=Array.from({length:5},(U,F)=>(F+.5)*ce/5);b((U,F,I)=>[ce-U,we-F,I],ce,M,M),b((U,F,I)=>[F,we-U,I],we,[2.22,5.94,9.62],[]);let v=5.17,E=9.96,u=[-.38,-.38,Gt],a=[ce+.38,-.38,Gt],l=[ce+.38,we+.38,Gt],y=[-.38,we+.38,Gt],S=[v,we/2,E],k=[ce-v,we/2,E];p(u,a,k,S,Po),g(a,l,k,Po),p(l,y,S,k,Po),g(y,u,S,Po);let R=He.at(-1);for(let U of[-1,1]){let F=R+1.11*U;p([R,-1.34,3.21],[F,-1.34,2.86],[F,0,2.86],[R,0,3.21],Po),p([R,-1.34,3.21],[F,-1.34,2.86],[F,-1.34,2.79],[R,-1.34,3.14],yn);for(let I of[F-.033,F+.033])p([I,-1.26,2.825],[I,0,2.825],[I,0,2.771],[I,-1.26,2.771],yn),p([I,-.99,2.799],[I,0,2.14],[I,0,2.06],[I,-.99,2.719],yn)}for(let U of[.108,ce-.108])for(let F=0;F<6;F++){let I=(D,_)=>[U+.067*Math.cos(D*Math.PI/3),-.199+.067*Math.sin(D*Math.PI/3),_];p(I(F,.157),I(F+1,.157),I(F+1,Gt),I(F,Gt),ji)}if(f)for(let U of[.85,4.13,7.16,9.44,12.06,15.26]){let F=(I,D,_)=>[U+_*Math.cos(I*Math.PI/4),-.8+_*Math.sin(I*Math.PI/4),D];for(let I=0;I<8;I++)p(F(I,-.13,.19),F(I+1,-.13,.19),F(I+1,.77,.28),F(I,.77,.28),[125,86,62,14]),g(F(I,.77,.28),F(I+1,.77,.28),[U,-.8,.77],Ve);for(let I=0;I<31;I++){let D=I*2.4+U,_=.12+.32*Math.sin(D*2.27)**2,$=1.77-_+.21*Math.sin(U+I*4.71),G=(Q,Z)=>[U+Q*_*Math.cos(D)+Z*Math.sin(D),-.8+Q*_*Math.sin(D)-Z*Math.cos(D),.75+Q*($-.75)],tt=I%3?[49,74,59,14]:[169,108,61,14];g(G(0,-.03),G(0,.03),G(1,0),tt);for(let Q of[-1,1])g(G(.13,0),G(.55,0),G(.82,Q*.095),tt)}}let L=new Float32Array(n),C=new Uint32Array(L.buffer);for(let U=3;U<C.length;U+=5)C[U]=n[U];return L}var $i=`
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
`;var Me=16271,kn="house-w336837167",as="Волков-Плаза";function Xi(r){return/^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(r)}function Do(){return is(cs(Me),205)}function cs(r){let f=[],n=[67,72,78],i=[49,51,56],p=[118,112,104],g=[185,183,174],b=[132,138,139],M=[85,111,121,5],v=[149,139,113,15],E=[106,126,128,11],u=(k,R,L,C,U)=>{let[F,I,D,_=14]=U;for(let[$,G,tt]of[k,R,L,L,C,k])f.push($,G,tt,F|I<<8|D<<16|64+_<<24,r)};function a(k,R,L,C,U,F,I,D=I){let _=[k,L,U],$=[R,L,U],G=[R,C,U],tt=[k,C,U],Q=[k,L,F],Z=[R,L,F],X=[R,C,F],O=[k,C,F];u(_,$,Z,Q,I),u($,G,X,Z,I),u(G,tt,O,X,I),u(tt,_,Q,O,I),u(Q,Z,X,O,D),u(_,tt,G,$,i)}a(-32.8,19.86,-9.24,8.35,-.84,10.15,g,b),a(19.86,32.2,-2.36,8.35,-.84,9.78,n,b),a(-27,18,-7,7.85,10.15,12.76,n,b),a(-31.9,-22.3,-4.75,7.8,10.15,12.28,M,b),a(-33.05,32.4,8.36,8.85,-.8,.34,i),a(-24.4,-5.7,8.28,10.62,3.54,10.35,i,b);function l(k,R,L,C,U,F,I){let D=(R-k)/F;for(let _=0;_<F;_++){let $=k+_*D,G=$+D;u([G,L,C],[$,L,C],[$,L,U],[G,L,U],I),a($-.034,$+.034,L-.04,L+.081,C,U,i)}for(let _ of[C,U])a(k,R,L-.04,L+.106,_-.065,_+.065,i)}l(-32.86,32.24,8.49,.33,3.57,44,E),l(-32.86,-24.4,8.53,3.61,10.14,6,M),l(-23.99,-6.11,10.645,4.14,9.79,8,v),l(-5.69,32.25,8.52,3.63,9.76,25,M),l(-31.78,-22.46,7.84,10.2,12.23,7,M);for(let k of[2.67,6.85])a(-32.85,-24.42,8.5,8.62,k,k+.064,n),a(-5.65,32.25,8.5,8.62,k,k+.064,n);for(let k=0;k<=105;k++){let R=-32.7+k*.665;if(R>-24.5&&R<-5.58)continue;let L=R>-5.58&&R<18?3.55:.28,C=R<19.7?10.18:9.94,U=R>32.2?9.47:9.08;a(R-.036,R+.036,8.64,U,L,C,p)}a(32.16,37.04,-2.42,9.36,9.85,10.26,i,b),a(32.16,37.04,-2.49,-2.15,-.8,9.87,n),a(32.16,37.04,9.07,9.36,-.8,9.88,n),a(32.26,33.05,-2.12,9.02,-.8,9.85,M);for(let k=0;k<=7;k++){let R=-2.09+1.58*k;a(33.05,33.16,R-.044,R+.044,.1,9.85,p)}a(33.07,33.28,-2.15,9.04,2.7,2.92,i),a(33.21,33.28,1.71,5.25,.04,2.7,E);for(let k of[1.71,3.48,5.25])a(33.28,33.39,k-.058,k+.058,.02,2.7,i);for(let k of[3.26,3.7])a(33.39,33.46,k-.025,k+.025,.73,1.65,p);a(33.13,33.21,-2.15,9.04,6.72,6.81,n);for(let k of[3.65,9.87])a(-33.16,-32.8,-9.24,8.85,k,k+.26,i);a(-33.09,-32.84,-9.27,8.44,-.84,3.65,n),a(-33.04,-32.7,2.14,8.37,3.92,9.87,M);let y=new Float32Array(f),S=new Uint32Array(y.buffer);for(let k=3;k<y.length;k+=5)S[k]=f[k];return y}var Gi=`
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
`;var ls="green-vlas-new",Co=[-409,162],fs=[-415,162],hs=[-477,165],Vi={plots:[["paving",[[-391,110],[-379,110],[-378,129],[-391,129]]],["paving",[[-494,104],[-489,103],[-486,125],[-485,134],[-490,135]]],["lawn",[[-486,127],[-474,208],[-378,190],[-384,126],[-431,127],[-431,131],[-454,131],[-454,126]]],["paving",[[-398,156],[-382,156],[-380,177],[-398,176]]],["paving",Array.from({length:24},(r,f)=>[Co[0]+7*Math.cos(f*Math.PI/12),Co[1]+6*Math.sin(f*Math.PI/12)])],["paving",[[-458,124],[-384,124],[-383,129],[-429,130],[-430,135],[-456,135]]]],ways:[["paving",3.6,[[-486,167],hs,[-448,164],fs,Co,[-394,166],[-378,166]]],["paving",2.8,[[-482,133],hs,[-471,203],[-465,204],[-417,195],[-406,192],[-393,181],[-391,175]]],["paving",2.8,[[-475,210],[-471,203],fs]],["paving",2.6,[[-471,203],[-434,186],[-398,171]]],["paving",2.8,[[-482,133],[-448,149],fs]],["paving",2.6,[hs,[-435,134]]],["paving",2.7,[[-462,129],[-422,142],[-399,151],[-387,158]]],["paving",2.6,[[-444,134],[-417,157],Co]],["paving",3.1,[Co,[-402,147],[-397,128]]],["paving",2.6,[[-383,130],[-394,145],[-394,156]]],["paving",2.7,[[-486,133],[-482,133],[-462,129],[-449,134],[-435,134],[-422,130],[-397,128],[-380,127]]],["paving",2.6,[[-398,170],[-384,188]]]]};function Ia(r,f){for(let[,n,i]of Vi.ways)for(let p=1;p<i.length;p++){let[g,b]=i[p-1],M=i[p][0]-g,v=i[p][1]-b,E=Math.min(1,Math.max(0,((r-g)*M+(f-b)*v)/(M*M+v*v)));if(Math.hypot(r-g-M*E,f-b-v*E)<n/2+.68)return!1}return(r+409)**2+(f-162)**2>65&&!(r>=-399&&f>155&&f<177)}var za=[[-469,174],[-461,172],[-450,169],[-437,169],[-425,169],[-465,193],[-455,193],[-443,193],[-432,191],[-420,188],[-411,187],[-398,182],[-387,185],[-469,182],[-458,183],[-447,180],[-437,179],[-426,176],[-414,176],[-405,176],[-481,145],[-469,145],[-463,151],[-453,155],[-441,158],[-428,159],[-461,137],[-451,139],[-440,140],[-429,140],[-418,137],[-409,136],[-400,134],[-392,134],[-433,151],[-422,150],[-412,148],[-405,141],[-389,145],[-387,151],[-474,157],[-464,159],[-456,160],[-445,146],[-401,153],[-422,181],[-385,179]].filter(([r,f])=>Ia(r,f));function Hi(r,f,n,i){if(r<2020||!f.includes(ls))return;let{plan:p,meta:g,groups:b}=n,M=[],v=[],E=new Map;function u(a,l){let y=b.find(R=>R.key===a);if(!y)return;let S=y.rows.filter(R=>i(R)[6]===ls);if(!S.length)return;let k=[];for(let[R,[L,C,U]]of l.entries()){let F=S[R%S.length],I=F;R>=S.length&&(I=g.count+M.push(F),k.push(I)),v.push({id:I,x:L,y:C,yaw:U,source:F})}k.length&&E.set(a,k)}u("garden-lime",za),u("garden-spruce",[[-462,187],[-452,181],[-440,177]]),u("park-seat",[[-467,167.2,0],[-430,160.4,Math.PI],[-449,166.8,0],[-423,165,0],[-460,161.6,Math.PI]]),u("park-light",[[-470,162],[-434,166.1],[-453,161.7],[-433,159.7],[-406,169],[-449,137]]);for(let[a,l,y,S]of[[29838,"spruce",-477,140],[32975,"tilia",-396,134],[35146,"tilia",-402,167.5]])a<=g.count&&i(a)[0]===l&&v.push({id:a,source:a,x:y,y:S});return{count:g.count+M.length,publicId:a=>a>g.count?M[a-g.count-1]:a,plan:{...p,gardens:{...p.gardens,[ls]:Vi}},groups:b.map(a=>E.has(a.key)?{...a,rows:a.rows.concat(E.get(a.key))}:a),apply(a,l){for(let{id:y,x:S,y:k,yaw:R,source:L}of v){let C=y*16;y!==L&&a.copyWithin(C,L*16,L*16+16),a[C]=S,a[C+1]=k,a[C+2]=l.level(S,k),R!==void 0?a[C+3]=R:y!==L&&(a[C+3]+=y*2.39996%(Math.PI*2))}}}}var En=[628,-492,316,440],_e=2,Wi=r=>Math.max(0,Math.min(1,r));function ds([r,f,n,i]){let p=document.createElement("canvas");p.width=n*_e,p.height=i*_e;let g=p.getContext("2d",{willReadFrequently:!0});return g.setTransform(_e,0,0,_e,-r*_e,-f*_e),g.lineJoin=g.lineCap="round",g}function Yi(r,f,n){let i=ds(n);return i.drawImage(r,...f.origin,...f.grid.map(p=>(p-1)*f.cell)),i.getImageData(0,0,i.canvas.width,i.canvas.height).data}function Ki(r,f,n,i,p,g,b){let[M,v,E,u]=g,a=ds(g),l=ds(g),{plan:y,forms:S,meta:k}=r,R=f.positions;function L(Q){a.beginPath();for(let[Z,X]of Q)a.lineTo(Z,X)}let C={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let Q of f.gardens)for(let[Z,X]of y.gardens[Q].plots)L(X),a.fillStyle=C[Z]?`rgb(${C[Z]},0,0)`:"blue",a.fill();for(let Q of f.gardens)for(let[,Z,X]of y.gardens[Q].ways)L(X),a.globalCompositeOperation="destination-over",a.strokeStyle="lime",a.lineWidth=Z+2.6,a.stroke(),a.globalCompositeOperation="source-over",a.strokeStyle="blue",a.lineWidth=Z+.5,a.stroke();let U=new Map;for(let Q=1;Q<=k.count;Q++){let Z=Q*16;if(n<R[Z+11]||n>=R[Z+15])continue;let X=R[Z],O=R[Z+1],j=i(Q),ot=j[0],et=S.get(ot);if(!et||j[6]==="navigation"||ot==="reed")continue;let nt=et.radius*Math.max(R[Z+4],R[Z+5])+6;if(X+nt<M||X-nt>M+E||O+nt<v||O-nt>v+u)continue;if(["tree","garden","grove","avenue"].includes(j[6])||["garden-lime","orchard-apple","garden-spruce"].includes(ot)){let ht=Math.max(.35,R[Z+4]*.24);l.fillStyle="rgba(0,255,0,.62)",l.beginPath(),l.arc(X,O,3+ht,0,7),l.fill(),a.fillStyle="blue",a.beginPath(),a.arc(X,O,ht,0,7),a.fill();continue}if(!U.has(ot)){let ht=1/0,kt=1/0,Mt=-1/0,Pt=-1/0,ft=et.data;for(let Nt=0;Nt<ft.length;Nt+=4)ht=Math.min(ht,ft[Nt]),kt=Math.min(kt,ft[Nt+1]),Mt=Math.max(Mt,ft[Nt]),Pt=Math.max(Pt,ft[Nt+1]);U.set(ot,[ht,kt,Mt-ht,Pt-kt])}let[st,J,ut,at]=U.get(ot);if(ut*R[Z+4]>80||at*R[Z+5]>80){a.save(),a.translate(X,O),a.rotate(R[Z+3]),a.fillStyle=a.strokeStyle="blue",a.lineWidth=.6;let ht=et.data;for(let kt=0;kt<ht.length;kt+=12){a.beginPath();for(let Mt=kt;Mt<kt+12;Mt+=4)a.lineTo(ht[Mt]*R[Z+4],ht[Mt+1]*R[Z+5]);a.closePath(),a.fill(),a.stroke()}a.restore();continue}let mt=(ht,kt,Mt)=>{ht.save(),ht.translate(X,O),ht.rotate(R[Z+3]),ht.fillStyle=Mt,ht.fillRect(st*R[Z+4]-kt,J*R[Z+5]-kt,ut*R[Z+4]+2*kt,at*R[Z+5]+2*kt),ht.restore()};a.globalCompositeOperation="destination-over",mt(a,1.1,"lime"),a.globalCompositeOperation="source-over",mt(a,.28,"blue");let pt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[ot];pt&&mt(l,5,`rgb(${pt},0,0)`)}let F=a.canvas.width,I=a.canvas.height,D=a.getImageData(0,0,F,I).data,_=l.getImageData(0,0,F,I).data,[$,G]=f.covers.map(Q=>p.get(Q)),tt=Q=>$[Q]+(G[Q]-$[Q])*f.blend;return(Q,Z)=>{let X=Math.floor((Q-M)*_e),O=Math.floor((Z-v)*_e);if(X<0||X>=F||O<0||O>=I)return;let j=4*(X+O*F);if(D[j+2])return;let ot=b?.(Q,Z);if(ot==="sealed")return;let et=f.surface.level(Q,Z);if(et<.28)return;let nt=Wi(1-et/3),st=_[j+1]/255,J=_[j]/255,ut=ot==="yard"?C.yard:D[j],at=D[j+1]/255,mt=tt(j+1)-tt(j);if(!ut&&(mt<4||tt(j)>145))return;let pt=.5+.24*Math.sin(.63*Q+.26*Z+Math.sin(Z))+.17*Math.sin(1.43*Z-.76*Q)+.09*Math.cos(3*Q+Z),kt=J?"waste":ut===120?"lawn":ut===40||ut===80?"garden":ut||at?"yard":nt>.1?"bank":"meadow",[Mt,Pt,ft]=_a[kt],Nt=ft*(.18+.82*pt)*(1-.55*st)*(1-.77*at)*(1-.94*J)*(ut?1:Wi(mt/14));return{type:kt,density:Nt,wet:nt,wear:at,shade:st,disturbed:J,low:Mt,high:Pt,patch:pt}}}var _a={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function Ji(r,f,n){let i=Math.imul(r,73856093)^Math.imul(f,19349663)^Math.imul(n,83492791);return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function Pa({grid:r,origin:f,cell:n},i,p,g){let b=(p-f[0])/n,M=(g-f[1])/n,v=Math.floor(b)+r[0]*Math.floor(M),E=b%1,u=M%1,a=l=>Math.max(0,i[v+l]);return a(0)*(1-Math.max(E,u))+a(r[0]+1)*Math.min(E,u)+a(E>u?1:r[0])*Math.abs(E-u)}var Da=`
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
}`,Ca=`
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
}`;function La(){let r=document.createElement("canvas");r.width=r.height=64;let f=r.getContext("2d");for(let n=0;n<11;n++){let i=4+n*5.5,p=Ji(n,1,7)*29;f.beginPath(),f.moveTo(20+n*2,64),f.quadraticCurveTo(i,30,i,p),f.quadraticCurveTo(i+3,30,26+n*2,64),f.fill()}return r}var Bt=8,An=class{tiles=new Map;constructor(f,n,i,p,g,b){this.gl=f,this.program=n,this.habitat=p,this.meta=g,this.surface=b,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=i(f,La())}tile(f,n){let i=f+","+n;if(this.tiles.has(i))return this.tiles.get(i);let p=this.gl,g=[],b=0,M=this.mobile?8:18;for(let a=0;a<M;a++){for(let l=0;l<Bt*Bt;l++){let y=f*Bt+l%Bt,S=n*Bt+Math.floor(l/Bt),k=$=>Ji(y,S,a*7+$),R=y+k(1),L=S+k(2),C=this.habitat(R,L);if(!C||k(3)>=C.density)continue;let U=Pa(this.meta,this.surface.values,R,L);if(U<.22)continue;let F=C.type==="meadow"||C.type==="bank"||C.type==="waste",I=k(4),D=C.type==="bank"&&I<.55?7:F&&I<.018?6:F&&I<.16?5:I>.86?4:Math.floor(k(5)*4),_=C.low+(C.high-C.low)*(.54*C.patch+.46*k(6));g.push(R,L,U-.012,_,k(0),D,C.wet,C.disturbed)}a===(this.mobile?1:3)&&(b=g.length/8)}let v=p.createVertexArray(),E=p.createBuffer();p.bindVertexArray(v),p.bindBuffer(p.ARRAY_BUFFER,E),p.bufferData(p.ARRAY_BUFFER,new Float32Array(g),p.STATIC_DRAW);for(let a=0;a<2;a++)p.enableVertexAttribArray(a),p.vertexAttribPointer(a,4,p.FLOAT,!1,32,a*16),p.vertexAttribDivisor(a,1);let u={vao:v,buffer:E,middle:b,count:g.length/8,tx:f,ty:n};return this.tiles.set(i,u),u}draw(f,n){let i=this.gl,p=this.program,[g,b]=this.ranges;p.use(f,n.centre,n.span),n.street.bind(p),p.sampler("shade",3,n.shadows.depth),p.sampler("blades",5,this.card),i.uniform1f(p.at("time"),performance.now()*.001),i.uniform2fv(p.at("ranges"),this.ranges);let[M,v]=f.eye,E=(a,l)=>Math.hypot((a+.5)*Bt-M,(l+.5)*Bt-v);for(let[a,l]of this.tiles)E(l.tx,l.ty)>b+18&&this.drop(a,l);let u=!1;for(let a=Math.floor((M-b)/Bt);a<=Math.floor((M+b)/Bt);a++)for(let l=Math.floor((v-b)/Bt);l<=Math.floor((v+b)/Bt);l++){let y=E(a,l);if(y>b+6)continue;let S=(a+.5)*Bt-M,k=(l+.5)*Bt-v,R=Math.abs(S*f.right[0]+k*f.right[1]),L=S*f.forward[0]+k*f.forward[1];if(Math.abs(f.forward[2])<.5&&R>f.horizontal*(L+12)+7)continue;let C=this.tile(a,l);C.count&&(i.bindVertexArray(C.vao),y<g+6&&(i.uniform1i(p.at("card"),0),i.drawArraysInstanced(i.TRIANGLES,0,this.mobile?108:180,C.count),u=!0),y>g*.68-6&&C.middle&&(i.uniform1i(p.at("card"),1),i.drawArraysInstanced(i.TRIANGLES,0,6,C.middle)))}return i.bindVertexArray(null),u}drop(f,n){this.gl.deleteBuffer(n.buffer),this.gl.deleteVertexArray(n.vao),this.tiles.delete(f)}dispose(){for(let[f,n]of this.tiles)this.drop(f,n);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function Qi(r,f,n,i,p){return new r(f,n+i+p+Da,n+Ca)}(()=>{var r;function f(t){r=t}function n(t){let e=document.getElementById(t);if(!e)throw new Error(`Missing element ${t}`);return e}var i=t=>n(t),p=t=>n(t),g=t=>n(t),b=t=>n(t),M=document.documentElement,v=(t,e,o)=>Math.max(e,Math.min(t,o)),E=t=>t.toLocaleString("ru-RU",{maximumFractionDigits:1}),u=(t,e)=>t.setAttribute("aria-pressed",String(e)),a=(t,e)=>{t.setAttribute("aria-label",e),t.title=e},l=JSON.parse(n("edition").textContent??""),y=l.calendar,S=y.length-1;function k(t,e,o){let s=document.createElement(t);return e!==void 0&&(s.textContent=e),o&&(s.className=o),s}function R(t){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("aria-hidden","true");let o=document.createElementNS(e.namespaceURI,"use");return o.setAttribute("href",`#i-${t}`),e.append(o),e}function L(t,e,o){let s=k("a",e);s.href=o,s.target="_blank",s.rel="noopener noreferrer",t.append(s)}function C(t,e){t.replaceChildren();for(let o of new Set(e)){let[s,c]=l.sources[o];L(t,s,c)}}function U(t){let e=0;for(let o=1;o<y.length;o++)Math.abs(y[o]-t)<Math.abs(y[e]-t)&&(e=o);return e}function F(t,e){t.max=String(S),t.value=String(e),t.setAttribute("aria-valuetext",`${String(y[e])} год`),t.style.setProperty("--fill",`${100*e/S}%`)}function I(t,e){return`data:${e};base64,${n(`asset-${t}`).textContent}`}function D(t){if(!Object.hasOwn(l.assets,t))throw new Error("Unknown asset");return l.offline?I(t,t.endsWith(".webp")?"image/webp":t.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${l.path+t}?v=${l.assets[t].slice(0,16)}`}var _=t=>D(`model-${t}.webp`);function $(t){let e=atob(t),o=new Uint8Array(e.length);for(let s=0;s<e.length;s++)o[s]=e.charCodeAt(s);return o.buffer}var G=1024*1024;function tt(t){if(!t)throw new Error("Damaged or missing asset")}async function Q(t,e,o,s){let c=t.getReader(),m=[],d=0;try{for(;;){o.throwIfAborted();let{value:A,done:x}=await c.read();if(x)break;d+=A.byteLength,tt(d<=e),s?.(A.byteLength),m.push(A)}}finally{await c.cancel()}let h=new Uint8Array(d),w=0;for(let A of m)h.set(A,w),w+=A.byteLength;return h.buffer}async function Z(t,e,o){e.throwIfAborted(),tt(Object.hasOwn(l.assets,t));let s=8*G,c;if(l.offline){let h=n(`asset-${t}`).textContent;tt(h&&h.length<=s*4/3),c=$(h)}else{let h=await fetch(D(t),{signal:e});tt(h.ok&&h.body),c=await Q(h.body,s,e,o)}let m=await crypto.subtle.digest("SHA-256",c);if(tt(Array.from(new Uint8Array(m),h=>h.toString(16).padStart(2,"0")).join("")===l.assets[t]),e.throwIfAborted(),t.endsWith(".webp"))return c;let d=new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"));return Q(d,20*G,e)}async function X(t,e,o,s){o?.throwIfAborted();let c=new AbortController,m=()=>c.abort();o?.addEventListener("abort",m,{once:!0});let d=Pi(e&&!l.offline?t:"",m,s);try{if(e)return await Z(t,c.signal,d.received);let h;if(l.offline)h=new Blob([$(n(`asset-${t}`).textContent??"")]).stream();else{let w=await fetch(D(t),{signal:c.signal});if(!w.ok||!w.body)throw new Error("Unavailable resource");h=w.body}return await new Response(h.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}finally{d.close(),o?.removeEventListener("abort",m)}}function O(t,e){return X(t,!0,e)}function j(t,e,o){let s=t==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(t),c=!!(l.city&&s&&crypto.subtle);return X(t,c,e,o)}async function ot(t){let e=await j(t);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))}var et,nt;function st(){return nt||(nt=ot("profiles.bin").then(t=>{if(t.objects.length!==l.count+1)throw new Error("Inconsistent index");for(let[e,o]of Object.entries(l.sites))if(t.objects[o.row]?.[0]!==e)throw new Error("Inconsistent object");for(let[e,o]of Object.entries(t.redirects))if(!t.objects[Number(e)]||!t.objects[o]||t.redirects[o])throw new Error("Inconsistent replacement");return et=t,t}).catch(t=>{throw nt=void 0,t})),nt}function J(t){let e=et.objects[t];if(!e)throw new Error("Unknown object");return e}function ut(t){let e=J(t)[7];return e?et.groups[e]:[t]}function at(t,e){let o=J(t),s=et.gaps[t];return o[1]<=e&&e<o[2]&&!(s&&s[0]<=e&&e<s[1])}function mt(t,e){if(!t)return;let o=y[e];return ut(et.redirects[t]??t).find(s=>at(s,o))}function pt(t,e){if(!l.city||l.count+t.length!==l.city.count)throw new Error("Unregistered city extension");if(et.objects.length!==l.city.count+1){if(et.objects.length!==l.count+1||Object.keys(e).some(o=>Object.hasOwn(et.houses,o)))throw new Error("Conflicting city extension");et={...et,objects:et.objects.concat(t),houses:{...et.houses,...e}}}}function ht(t){let e=new DataView(t);if(e.byteLength<32||e.getUint32(0,!0)!==827474265)throw new Error("Model header");let o=e.getUint32(4,!0),s=[8,12,16].map(w=>e.getFloat32(w,!0)),c=[20,24,28].map(w=>e.getFloat32(w,!0));if(![...s,...c].every(Number.isFinite)||Math.min(...c)<=0)throw new Error("Model dimensions");let m=(t.byteLength-32-8*o)/6;if(m<=0||m>12e5||m%3!==0||o<1||o>256)throw new Error("Model size");let d=[],h=32;for(let w=0;w<o;w++){let A=e.getUint32(h,!0);if(A===0||A%3!==0||h+8+A*6>t.byteLength)throw new Error("Material size");let x=e.getUint32(h+4,!0);d.push({rgbm:x,points:new Uint16Array(t,h+8,A*3)}),h+=8+A*6}if(h!==t.byteLength)throw new Error("Model length");return{count:m,origin:s,size:c,parts:d}}function kt(t,e){let{count:o,size:s,parts:c}=ht(t),m=Math.max(...s),d=new Float32Array(7*(o+6)),h=0;for(let{rgbm:w,points:A}of c)for(let x=0;x<A.length;x+=3){for(let T=0;T<3;T++)d[h++]=(A[x+T]/32767.5-1)*s[T]/m;for(let T=0;T<4;T++)d[h++]=(w>>>T*8&255)/255}for(let[w,A]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])d.set([w,A,-s[2]/m-.002,0,0,0,-1],h),h+=7;return{vertices:d,count:o,angle:e}}async function Mt(t){if(Object.hasOwn(et.houses,t)){let o=et.houses[t][9],s=await ot(typeof o=="number"?`houses-${o}.bin`:o);if(!Object.hasOwn(s,t))throw new Error("Model missing from pack");return kt($(s[t]),-25)}let e=await j(`mesh-${t}.bin`);return kt(e,l.models[t].view)}function Pt(t){return[Math.sin(t.yaw),Math.cos(t.yaw),Math.sin(t.pitch),Math.cos(t.pitch)]}function ft(t,e,o,s){let[c,m,d,h]=Pt(s),w=t.vertices,A=1/0,x=-1/0,T=-1/0,q=1/0;for(let P=0;P<t.count*7;P+=7){let V=w[P],N=w[P+1],K=w[P+2],Y=m*V-c*N,W=(c*V+m*N)*d+K*h;A=Math.min(A,Y),x=Math.max(x,Y),T=Math.max(T,W),q=Math.min(q,W)}let z=Math.min(.81*e/Math.max(.3,x-A),.78*o/Math.max(.38,T-q))*s.zoom;return[2*z/e,2*z/o,-(A+x)*z/e,-(q+T)*z/o]}var Nt=`#version 300 es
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
}`,ve=`#version 300 es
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
}`;function Ut(t,e){function o(x){let T=e.createProgram();if(!T)throw new Error("Program");for(let[q,z]of[[e.VERTEX_SHADER,Nt],[e.FRAGMENT_SHADER,x]]){let P=e.createShader(q);if(!P)throw new Error("Shader");if(e.shaderSource(P,z),e.compileShader(P),!e.getShaderParameter(P,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(P)??"Shader");e.attachShader(T,P),e.deleteShader(P)}if(e.linkProgram(T),!e.getProgramParameter(T,e.LINK_STATUS))throw new Error("Could not link shaders");return{prog:T,basis:e.getUniformLocation(T,"basis"),scale:e.getUniformLocation(T,"scale"),pass:e.getUniformLocation(T,"shadowPass")}}let s=o(`#version 300 es
precision highp float;
void main(){}`),c=o(ve),m=e.createFramebuffer(),d=e.createTexture(),h=e.createBuffer();if(!m||!d||!h)throw new Error("Graphics allocation");let w=Math.min(1536,e.getParameter(e.MAX_TEXTURE_SIZE));e.bindTexture(e.TEXTURE_2D,d),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,w,w,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null);for(let x of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(e.TEXTURE_2D,x,e.LINEAR);for(let x of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,x,e.CLAMP_TO_EDGE);if(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,m),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,d,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.bindBuffer(e.ARRAY_BUFFER,h);for(let[x,T,q]of[[0,3,0],[1,4,12]])e.enableVertexAttribArray(x),e.vertexAttribPointer(x,T,e.FLOAT,!1,28,q);let A;return{kind:"webgl2",upload(x){A=x,e.bufferData(e.ARRAY_BUFFER,x.vertices,e.STATIC_DRAW)},render(x){let{width:T,height:q}=t,z=Pt(x);e.bindTexture(e.TEXTURE_2D,null),e.useProgram(s.prog),e.uniform1i(s.pass,1),e.uniform4fv(s.basis,z),e.bindFramebuffer(e.FRAMEBUFFER,m),e.viewport(0,0,w,w),e.clear(e.DEPTH_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,A.count),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,d),e.useProgram(c.prog),e.uniform1i(c.pass,0),e.uniform4fv(c.basis,z),e.uniform4fv(c.scale,ft(A,T,q,x)),e.viewport(0,0,T,q),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let P=x.pitch>0?A.count+6:A.count;e.drawArrays(e.TRIANGLES,0,P)}}}function Ot(t){let e=t.getContext("2d");if(!e)throw new Error("Missing renderer");let o,s;return{kind:"canvas2d",upload(c){o=c,s=new Float32Array(3*c.count)},render(c){let[m,d,h,w]=Pt(c),{width:A,height:x}=t,T=e.createImageData(A,x),q=new Float32Array(A*x).fill(1/0),[z,P,V,N]=ft(o,A,x,c),K=o.vertices,Y=s;for(let W=0,H=0;W<o.count*7;W+=7,H+=3){let it=m*K[W]+d*K[W+1];Y[H]=(1+V+z*(d*K[W]-m*K[W+1]))*.5*A,Y[H+1]=(1-N-P*(h*it+w*K[W+2]))*.5*x,Y[H+2]=w*it-h*K[W+2]}for(let W=0,H=3;W<Y.length;W+=9,H+=21){let it=Y[W],lt=Y[W+1],xt=Y[W+2],wt=Y[W+3]-it,Lt=Y[W+4]-lt,Tt=Y[W+5]-xt,B=Y[W+6]-it,rt=Y[W+7]-lt,dt=Y[W+8]-xt,yt=wt*rt-Lt*B;if(Math.abs(yt)<.01)continue;let St=Math.max(0,Math.floor(Math.min(it,Y[W+3],Y[W+6]))),bt=Math.min(A-1,Math.ceil(Math.max(it,Y[W+3],Y[W+6]))),It=Math.max(0,Math.floor(Math.min(lt,Y[W+4],Y[W+7]))),zt=Math.min(x-1,Math.ceil(Math.max(lt,Y[W+4],Y[W+7]))),jt=(Tt*rt-Lt*dt)/yt*z*A/2,ge=(wt*dt-Tt*B)/yt*P*x/2,to=255*(.66+.48*Math.max(0,(.59*jt+.61*ge+.53)/Math.sqrt(jt*jt+ge*ge+1))),sn=K[H]*to,Oe=K[H+1]*to,je=K[H+2]*to;for(let Te=It;Te<=zt;Te++)for(let qe=St;qe<=bt;qe++){let di=qe+.5-it,ui=Te+.5-lt,rn=(di*rt-ui*B)/yt;if(rn<0||rn>1)continue;let Yn=(wt*ui-Lt*di)/yt;if(Yn<0||Yn+rn>1)continue;let eo=A*Te+qe,pi=xt+Tt*rn+dt*Yn;q[eo]<=pi||(q[eo]=pi,T.data[4*eo]=sn,T.data[4*eo+1]=Oe,T.data[4*eo+2]=je,T.data[4*eo+3]=255)}}e.putImageData(T,0,0)}}}var fe=class{surface=n("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=n("viewer");spin=n("spin");preview=g("still");chooser=n("viewer-choice");constructor(){i("closer").onclick=()=>this.scale(1.17),i("farther").onclick=()=>this.scale(1/1.17),i("initial").onclick=()=>this.reset(),i("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key,this.study,this.row)):this.show(!1)},i("district").onclick=()=>this.show(!0),i("places").onclick=()=>this.show(!0),n("place-note").textContent=l.places.caption,i("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(n("model-area")),this.bind()}bind(){let t=this.surface;t.onpointerdown=e=>{e.button===0&&(t.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}))},t.onpointermove=e=>{let o=this.pointers.get(e.pointerId);if(!o)return;let s={x:e.clientX,y:e.clientY};if(this.pointers.size===1)this.view.yaw+=(s.x-o.x)*.011,this.view.pitch=v(this.view.pitch+(s.y-o.y)*.009,-.18,1.53),this.requestDraw();else{let c=[...this.pointers.values()].find(m=>m!==o);c&&this.scale(Math.hypot(s.x-c.x,s.y-c.y)/Math.max(1,Math.hypot(o.x-c.x,o.y-c.y)))}this.pointers.set(e.pointerId,s)},t.onpointercancel=t.onpointerup=t.onlostpointercapture=e=>{this.pointers.delete(e.pointerId)},t.onwheel=e=>{e.preventDefault(),this.scale(Math.exp(-v(e.deltaY,-150,150)*.002))},t.onkeydown=e=>{if(e.key==="ArrowLeft")this.view.yaw-=.22;else if(e.key==="ArrowRight")this.view.yaw+=.22;else if(e.key==="ArrowDown")this.view.pitch=v(this.view.pitch+.14,-.18,1.53);else if(e.key==="ArrowUp")this.view.pitch=v(this.view.pitch-.14,-.18,1.53);else if(e.key==="+"||e.key==="=")this.scale(1.17);else if(e.key==="-")this.scale(1/1.17);else if(e.key==="Home")this.reset();else return;e.preventDefault(),this.requestDraw()},t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let t=this.surface.cloneNode(!1);this.surface.replaceWith(t),this.surface=t,this.bind(),this.engine=Ot(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let t=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(t)try{this.engine=Ut(this.surface,t)}catch{this.fallback()}else this.engine=Ot(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(t){this.view.zoom=v(this.view.zoom*t,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let t=this.surface,e=this.engine.kind==="webgl2"?28e5:134e4,o=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(e/(t.clientWidth*t.clientHeight))),s=Math.round(t.clientWidth*o),c=Math.round(t.clientHeight*o);t.width!==s&&(t.width=s),t.height!==c&&(t.height=c),this.engine.render(this.view),t.dataset.angle=this.view.yaw.toFixed(5),t.dataset.zoom=this.view.zoom.toFixed(3)}))}show(t){this.contextView=t;let e=t||!this.mesh;this.surface.hidden=e,n("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",e),this.preview.hidden=!e;let o=t&&l.places.entries.includes(this.key);this.container.classList.toggle("places",o),n("place-note").hidden=!o,o?(this.preview.src=D("landmarks.webp"),this.preview.alt=l.places.alt,this.spin.textContent=""):t?(this.preview.src=D(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(l.districts[this.key])} год`):(e&&(this.preview.alt="Модель на нейтральном фоне",l.models[this.key]?this.preview.src=_(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),u(i("district"),t&&!o),u(i("places"),o),u(i("rotate"),!t)}failed=!1;async set(t,e,o){this.study=e,this.row=o;let s=++this.revision;this.key=t,this.mesh=void 0;let c=Object.hasOwn(l.districts,t),m=l.places.entries.includes(t);this.failed=!1,i("district").hidden=!c,i("places").hidden=!m,this.chooser.hidden=!c&&!m,this.preview.onerror=()=>{s===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(c&&this.contextView&&!this.container.classList.contains("places"));try{let d=e?e(t,o):await Mt(t);if(this.revision!==s)return;this.init().upload(d),this.mesh=d,this.surface.dataset.key=t,this.reset(),this.show(this.contextView)}catch{this.revision===s&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(t){this.container.classList.toggle("wide",t);for(let e of b("story").querySelectorAll(".top, .story-track, .locator, #story-text"))e.inert=t;a(i("screen"),t?"Свернуть модель":"Развернуть модель"),i("screen").replaceChildren(R(t?"close":"expand")),t&&i("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Dt=0,he=-1,be=0,Lo=0,We="",Ye=new fe,Jt=b("story"),Pe=p("history"),ao=0;function us(t){let e=y.findIndex(s=>s>=t[1]&&s<t[2]),o=e;if(e>=0)for(;o<S&&y[o+1]<t[2];)o++;return[e,o]}function Tn(t,e){let[o,s]=us(t);return o<0?e:v(e,o,s)}function Rn(){let t=xs();if(We)t.set("object",We);else if(Dt){let e=J(Dt)[0];t.set("object",l.sites[e]?e:String(Dt)),t.set("year",String(y[he]))}return t}function ps(t){let e=n("related"),o=n("related-links");e.hidden=t.length===0,o.replaceChildren();for(let s of t){let c=k("button",l.models[s].name);c.dataset.target=s,c.append(R("right")),c.onclick=()=>{ms(s)},o.append(c)}}function ms(t,e=gt[At]){return Object.hasOwn(l.essays,t)?bs(t):co(l.sites[t].row,e,!0)}function vs(){b("directory").open&&b("directory").close(),n("share-state").replaceChildren(),i("share").hidden=l.offline,a(i("share"),"Скопировать ссылку"),Je("story"),n("notes").scrollTop=0,n("story-body").scrollTop=0}async function bs(t){let e=l.essays[t],o=lo();r?.stop();try{if(await st(),Ce!==o)return;++be,clearTimeout(ao),Dt=0,Lo=0,he=-1,We=t,Jt.classList.add("essay"),n("order-action").hidden=!0,i("city-focus").hidden=!0,n("story-type").textContent=e.category,n("story-title").textContent=l.models[t].name,n("duration").textContent="Иллюстрация вне карты",n("fact").textContent=e.lead,n("dimensions").textContent="",n("approximation").textContent=e.note,n("phases").hidden=!0,n("phases").replaceChildren();let s=n("essay-text");s.replaceChildren(),s.hidden=!1;for(let[c,m]of e.sections)s.append(k("h3",c),k("p",m));ps(e.related),n("accuracy").open=!0,C(n("references"),[...e.sections.flatMap(([,,c])=>c),...l.places.entries.includes(t)?l.places.references:[]]),vs(),Le(Rn()),Ye.set(t)}catch{if(Ce!==o)return;b("directory").open?n("count").textContent=Ke:ys(Ke)}}function No(t,e){if(y[e]>=2020&&t===Me&&J(t)[0]===kn)return Do;if(y[e]>=2020&&t===ze&&J(t)[0]===Mn)return wn;if(y[e]<2026&&Fe.has(J(t)[0]))return zi}function gs(t,e){We="",i("city-focus").hidden=!l.city,Jt.classList.remove("essay"),n("essay-text").hidden=!0,n("essay-text").replaceChildren();let o=J(t),s=o[0],c=l.models[s],[m,d,h]=ir(o),w=No(t,e),A=w===wn,x=l.sites[s]?"Архитектура и памятники":o[6]==="survey"?"По контуру карты":l.landscape[o[6]]?.[2]??Sn[o[6]][0];n("story-type").textContent=`${x} · № ${t}`,n("story-title").textContent=A?ss:w===Do?as:ho(o),ps(l.related[s]??[]),n("fact").textContent=m,n("approximation").textContent=d,n("duration").textContent=`В модели ${As(o)}`,n("dimensions").textContent=c?`Габариты модели ${c.size.map(E).join(" × ")} м.`:"";let T=n("references");if(C(T,h),o[8]){let Y={n:"node",r:"relation",w:"way"}[o[8][0]];Y&&L(T,`Место на OpenStreetMap · ${o[8]}`,`https://www.openstreetmap.org/${Y}/${o[8].slice(1)}`)}A&&(n("fact").textContent="Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.",n("approximation").textContent="В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.",L(T,"Фасад и датировка дома, 31 мая 2022 года","https://msk1.ru/text/gorod/2022/05/31/71374250/"),L(T,"Городской конкурс, серия «Бюро 33»","https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/")),w===Do&&(n("fact").textContent="Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.",n("approximation").textContent="Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.",n("duration").textContent="Современный облик в атласе с 2020 года.",L(T,"Архитектурное бюро ДК · фотографии и план","https://www.dainov-dk.ru/ru/projects/39"));let q=n("phases");q.replaceChildren();let z=ut(t);if(q.hidden=z.length<2,!q.hidden)for(let Y of z){let W=J(Y),H=k("button",String(W[1]));a(H,`${ho(W)} · ${W[1]}`),u(H,t===Y),H.onclick=()=>{co(Y,U(W[1]),!0)},q.append(H)}let P=i("first"),V=i("last"),[N,K]=us(o);P.hidden=N<0,V.hidden=K<0||K===N,P.hidden||(P.textContent=`Первый · ${y[N]}`),V.hidden||(V.textContent=`Последний · ${y[K]}`),P.onclick=()=>{De(N)},V.onclick=()=>{De(K)},Lo=t,Ye.set(s,No(t,e),t)}function Fn(t){F(Pe,t),i("prior").disabled=t<=0,i("following").disabled=t>=S}async function De(t,e=Dt){if(!e||!Jt.open)return;clearTimeout(ao);let o=++be,s=v(t,0,S),c=y[s];Fn(s),n("order-action").hidden=!0;let m=mt(e,s),d=m??e;i("city-focus").disabled=!0,n("visibility").textContent=`Карта ${c} года…`;try{let h=await r.inspect(d,s);if(o!==be||!Jt.open)return;if(!h)throw new Error("Cannot display this date");i("city-focus").disabled=!1;let w=Tn(J(d),s);if(n("city-focus-label").textContent=w===s?"Показать на 3D-карте":`Показать на 3D-карте · ${y[w]} год`,(Lo!==d||Ye.study!==No(d,s))&&gs(d,s),n("order-action").hidden=!m||!_i(l,et,d),Dt=d,he=s,a(i("share"),"Скопировать ссылку"),n("share-state").textContent="",Le(Rn()),m)n("visibility").textContent=`${c} год · объект на 3D-карте`;else{let A=ut(d),x=c<J(A[0])[1],T=c>=J(A[A.length-1])[2];n("visibility").textContent=x?`В ${c} году объекта ещё нет.`:T?`В ${c} году этого объекта уже нет.`:`В ${c} году на этом месте перерыв между постройками.`}}catch{if(o!==be)return;n("visibility").textContent=Ke,he>=0&&Fn(he),i("city-focus").disabled=he<0}}async function co(t,e,o=!1){let s=lo();r?.stop();try{if(await st(),Ce!==s)return;t=et.redirects[t]??t;let c=J(t),m=e;if(m<0&&(m=gt[At]),o&&(m=Tn(c,m)),Ce!==s)return;(!Jt.open||We)&&(Dt=t,he=m,gs(t,m)),vs(),await De(m,t)}catch{if(Ce!==s)return;b("directory").open?n("count").textContent=Ke:ys(Ke)}}function tr(t){i("city-focus").onclick=()=>{if(!Dt||he<0)return;let e=Dt,o=Tn(J(e),he);Jt.addEventListener("close",()=>t(e,o),{once:!0}),Jt.close()},Jt.addEventListener("cancel",e=>{Ye.expanded()&&(e.preventDefault(),Ye.expand(!1))}),Jt.addEventListener("close",()=>{Jt.open||(r?.stop(),be++,lo(),clearTimeout(ao),Ye.close(),We="",Jt.classList.remove("essay"),Dt=0,Lo=0,he=-1,Le())}),Pe.oninput=()=>{let e=Pe.valueAsNumber;be++,r?.stop(),i("city-focus").disabled=!0,Fn(e),n("visibility").textContent=`Год ${y[e]}`,clearTimeout(ao),ao=window.setTimeout(()=>{De(e)},90)},Pe.onchange=()=>{De(Pe.valueAsNumber)},i("prior").onclick=()=>{De(Pe.valueAsNumber-1)},i("following").onclick=()=>{De(Pe.valueAsNumber+1)},i("share").onclick=async()=>{let e=be,o=Rn(),s=location.origin+location.pathname+"#"+o.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(s),e!==be)return;n("share-state").textContent="Ссылка на этот объект скопирована.",a(i("share"),"Ссылка скопирована")}catch{if(e!==be)return;let c=n("share-state"),m=k("input");m.value=s,m.readOnly=!0,m.setAttribute("aria-label","Ссылка на объект"),c.replaceChildren(m),m.focus(),m.select()}}}var gt={a:0,b:S},At="b",Ce=0;function lo(){return++Ce}function fo(t,e,o){y.includes(t)&&y.includes(e)&&(gt.a=U(t),gt.b=U(e)),At=o}var Ke="Не удалось загрузить данные. Попробуйте ещё раз.";function Je(t){r?.stop(),Ce++;let e=b(t);e.open||e.showModal()}function ys(t){te(t)}function xs(){let t=y[gt.a],e=y[gt.b],o=new URLSearchParams;return o.set("compare",`${t},${e}`),At==="a"&&o.set("active","a"),r?.save(o),o}function Le(t=xs()){let e=`#${t.toString().replaceAll("%2C",",")}`;!l.offline&&location.hash!==e&&history.replaceState(null,"",e)}function ws(t){let e=l.timeline[0];for(let o of l.timeline){if(o[0]>t)break;e=o}return e}function Ms(t){return r.choose(v(t,0,S))}function ks(){n("dates-side").textContent=`3D-карта · ${y[gt[At]]}`;let t=p("jump");t.value=String(y[gt[At]]),n("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let e=n("event-list");e.replaceChildren();let o;for(let[s,c]of l.timeline){let m=k("button");m.append(k("b",String(s)),k("span",c)),m.onclick=()=>{b("events").close(),Ms(U(s))},s<=y[gt[At]]&&(o=m),e.append(m)}o?.setAttribute("aria-current","true"),Je("events"),n("events").querySelector(".dialog-body")?.scrollTo(0,0)}function er(){p("jump").oninput=()=>{let t=p("jump").valueAsNumber;n("nearest").textContent=Number.isFinite(t)&&t>=1010&&t<=2026?`Откроется карта ${y[U(t)]} года.`:"Выберите год с 1010 по 2026."},n("go").onsubmit=t=>{t.preventDefault();let e=U(p("jump").valueAsNumber);b("events").close(),Ms(e)}}var Sn={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},ho=t=>et.houses[t[0]]?.[0]??(t[6]==="lyceum"?"Демидовский лицей":l.models[t[0]]?.name??"Объект"),As=t=>t[2]>2026?`с ${t[1]} года`:`${t[1]}–${t[2]-1}`,In=t=>t.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),or=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),Es={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},nr={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function sr(){let t=new Map;return et.objects.forEach((e,o)=>{!e||!Object.hasOwn(l.landscape,e[6])||(t.has(e[6])||t.set(e[6],[]),t.get(e[6]).push(o))}),t}function ir(t){let e=t[0],o=et.houses[e],s=l.landscape[t[6]];if(s)return[s[2],s[3],s[4]];if(l.stories[e])return l.stories[e];if(o){let[,h,w,A,x,T,q,z,P]=o,V={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(x?z==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+w+(q?" по данным карты":" по оценке")+". Высота стен "+E(h)+" м"+(T?" по данным карты":" по расчёту")+". Крыша "+(V[A]??A)+(P?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",z]]}let[,c,m]=Sn[t[6]],d=t[6]==="tree"||t[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[c,d,m]}var Uo="sites",Oo=36,zn=0,Ts=new Map;function rr(t,e){let o=Ts.get(t);if(o)return o;let s=In([ho(e),e[0],e[8],Sn[e[6]]?.[0],l.landscape[e[6]]?.[2],Es[e[0]],nr[e[7]]].join(" "));return Ts.set(t,s),s}function Rs(t,e,o,s){let c=k("button",void 0,"item");if(l.models[t]){let d=k("img");d.alt="",d.width=132,d.height=88,d.loading="lazy",d.src=_(t),c.append(d)}else c.append(k("span",`№ ${s}`,"overline"));let m=k("span",e,"name");return m.append(k("small",o)),c.append(m,R("right")),c}function ar(t,e){if(typeof t=="string"){let d=Rs(t,l.models[t].name,l.essays[t].category);return d.dataset.essay=t,d.onclick=()=>{ms(t)},d}let o=J(t),s=No(t,e),c=s===wn?ss:s===Do?as:ho(o),m=Rs(o[0],c,`${As(o)} · № ${t}`,t);return m.dataset.row=String(t),m.onclick=()=>{co(t,e,!0)},m}async function jo(t=!0){let e=++zn,o=gt[At],s=Uo,c=n("rows"),m=n("count");i("more").hidden=!0,t&&(Oo=36,n("matches").scrollTop=0,c.replaceChildren());for(let d of document.querySelectorAll("[data-filter]"))u(d,d.dataset.filter===Uo);m.textContent="Открываем каталог…";try{await st();let d=et;if(e!==zn||!b("directory").open)return;let h=In(p("search").value),w=h&&/^\d+$/.test(h)?Number(h):0,A=h.split(" ").filter(Boolean).map(H=>or.get(H)??H),x=H=>A.every(it=>H.includes(it)),T=[],q=y[o]<2020?null:Bi(h)&&d.objects[ze]?.[0]===Mn?ze:Xi(h)&&d.objects[Me]?.[0]===kn?Me:null,z=H=>{if(d.redirects[H]){if(!w)return;H=d.redirects[H]}let it=d.objects[H];if(it&&!(s==="frame"&&!at(H,y[o]))&&!(w&&H!==(d.redirects[w]??w))){if(!w&&A.length){let lt=rr(H,it);if(!x(lt)&&H!==q)return}T.push(H)}},P=A.length>0&&!w,V=(H,it)=>J(H)[1]-J(it)[1];if(s==="sites"&&!w){for(let{row:H}of Object.values(l.sites))z(H);if(q&&z(q),A.length){let H=new Set;for(let[it,lt]of sr())for(let xt of lt){let wt=it+"/"+J(xt)[0];H.has(wt)||(H.add(wt),z(xt))}}P&&T.sort(V)}else if(w)z(w);else{for(let it=1;it<d.objects.length;it++)z(it);let H=it=>{let lt=J(it);return l.sites[lt[0]]?0:lt[6]==="survey"?1:lt[6]==="grove"?3:2};T.sort((it,lt)=>{let xt=H(it);return xt-H(lt)||(P&&xt===0?V(it,lt):0)})}let N=s==="frame"||w?[]:Object.keys(l.essays).filter(H=>x(In([l.models[H].name,l.essays[H].category,Es[H]].join(" ")))),K=P&&s==="sites"?[...T,...N]:[...N,...T],Y=K.length;m.textContent=Y?`Найдено ${E(Y)}${s==="frame"&&o>=0?` · ${y[o]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let W=document.createDocumentFragment();for(let H of K.slice(0,Oo))W.append(ar(H,o));c.replaceChildren(W),i("more").hidden=Y<=Oo}catch{e===zn&&(m.textContent=Ke)}}function Fs(t=""){Uo="sites";let e=p("search");e.value=t,Je("directory"),jo()}function cr(){i("locate").onclick=()=>Fs(),p("search").oninput=()=>{jo()},i("more").onclick=()=>{Oo+=36,jo(!1)};for(let t of document.querySelectorAll("[data-filter]"))t.onclick=()=>{Uo=t.dataset.filter??"sites",jo()}}var _n=["map","walk","run","fly"],Ss=_n.slice(1),Is=6,zs=1500;function $t(t){return t.mode==="walk"||t.mode==="run"}function _s(t,e=!1){return t.mode==="run"||e?5:2.9}var uo={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Pn(t,e){return{...uo,tilt:t<e*.8?47:uo.tilt}}var po=Math.PI/180,qo=t=>Math.sin(po*t),Bo=t=>Math.cos(po*t);function mo(t,e){let[o,s]=e.origin,[c,m]=e.grid;return t.x=v(t.x,o+6,o+(c-1)*e.cell-6),t.y=v(t.y,s+6,s+(m-1)*e.cell-6),t.heading=(t.heading%360+540)%360-180,t.tilt=v(t.tilt,t.mode==="map"?12:-77,$t(t)?74:90),t.distance=t.mode==="fly"?v(t.distance,Is,zs):v(t.distance,18,7200),t}function Dn(t,e,o=uo){let s=t?.split(",");if(!s||s.length!==6||!s.every(T=>/^-?\d{1,5}(\.\d{1,4})?$/.test(T)))return{...o};let[c,m,d,h,w,A]=s.map(Number),x=_n[A];return x?mo({x:c,y:m,distance:d,heading:h,tilt:w,mode:x},e):{...o}}function $o(t){return[t.x,t.y,t.distance,t.heading,t.tilt,_n.indexOf(t.mode)].map(e=>Math.round(e*100)/100).join(",")}function Xo(t,e,o){let s=qo(t.heading),c=Bo(t.heading),m=qo(t.tilt),d=Bo(t.tilt),h=[s*d,c*d,-m],w=[c,-s,0],A=[s*m,c*m,d],x=t.mode==="map",T=x?t.distance:0,q=t.x-T*h[0],z=t.y-T*h[1],P=Math.max(0,e.level(t.x,t.y)),V=x?Math.max(P+Math.min(11,T*.09)+T*m,e.level(q,z)+2):P+($t(t)?1.72:t.distance),N=(x?.41:.57)*Math.max(1,Math.min(1.7,.87/o));return{eye:[q,z,V],right:w,up:A,forward:h,horizontal:N*o,vertical:N,near:x?Math.max(.35,T*.005):.14,far:15e3}}function lr(t,e,o,s){let c=e-t.eye[0],m=o-t.eye[1],d=s-t.eye[2],h=A=>A[0]*c+A[1]*m+A[2]*d,w=h(t.forward);return{x:.5+h(t.right)/(2*w*t.horizontal),y:.5-h(t.up)/(2*w*t.vertical),depth:w}}function Cn(t,e,o,s){let c=(o*2-1)*t.horizontal,m=(1-s*2)*t.vertical,d=t.forward.map((T,q)=>T+c*t.right[q]+m*t.up[q]);if(d[2]>-.1)return;let[h,w,A]=t.eye,x=-A/d[2];for(let T=0;T<4;T++)x=(Math.max(0,e.level(h+x*d[0],w+x*d[1]))-A)/d[2];if(!(x<=0||x>t.far))return{x:h+x*d[0],y:w+x*d[1]}}function Ne(t,e,o){let s=qo(t.heading),c=Bo(t.heading);t.x+=e*c+o*s,t.y+=o*c-e*s}function fr(t,e,o,s,c=.5,m=.5){let d=Cn(Xo(t,e,o),e,c,m);t.distance=v(t.distance*s,18,7200);let h=Cn(Xo(t,e,o),e,c,m);d&&h&&(t.x+=d.x-h.x,t.y+=d.y-h.y)}var Ln=new TextDecoder("utf-8",{fatal:!0});function vt(t){if(!t)throw new Error("Повреждены данные 3D-карты")}function hr(t,e){let o=new DataView(e).getUint32(0,!0);vt(o%4===0&&o+4+4*t.count*(13+t.eras.length)===e.byteLength);let s=JSON.parse(Ln.decode(new Uint8Array(e,4,o))),c=new Float32Array(e,4+o);vt(s.format===t.format&&c.every(Number.isFinite)&&s.binding.length===3&&s.binding[0]===l.world&&s.binding[1]===l.catalogue&&s.binding[2]===l.assets["profiles.bin"]&&s.dates.length===y.length&&s.extra.length+l.count===t.count&&Object.keys(s.houses).length+l.blocks===t.blocks);for(let[d,h,w,A,x]of s.dates){vt(t.eras.includes(d)&&t.seasons.includes(h)&&t.seasons.includes(w)&&Number.isFinite(A)&&A>=0&&A<=1&&x.length<100);for(let[T,q,z]of x)vt(Number.isInteger(T)&&T>0&&T<=l.count&&J(T)[6]==="navigation"&&Number.isFinite(q)&&Number.isFinite(z))}for(let d of s.extra){let[h,w,A]=d;vt(d.length===11&&Number.isInteger(w)&&Number.isInteger(A)&&w>=1010&&w<A&&A<=2027&&(d[6]==="tree"&&h==="tilia"||d[6]==="survey"&&Object.hasOwn(s.houses,h)))}let m=new Set;for(let d of t.quarters){let h=s.quarters[d];vt(h.length>0&&Object.hasOwn(l.assets,`city3d-tile-${d}.bin`));for(let w of h){vt(Number.isInteger(w)&&w>0&&w<=t.count&&!m.has(w));let A=w<=l.count?J(w)[0]:s.extra[w-l.count-1][0];vt(Object.hasOwn(et.houses,A)||Object.hasOwn(s.houses,A)&&s.houses[A][9]===`city3d-tile-${d}.bin`),m.add(w)}}return vt(m.size===t.blocks),{plan:s,fields:c}}function Ps(t,e,o,s){let[c,m]=t.grid;vt(o.byteLength===c*m*2);let d=new Int16Array(o),h=new Float32Array(d.length),w=0;for(let x=0;x<h.length;x++){w=(x%c===0?0:w)+d[x];let T=w*.01+(s?.values[x]??0);vt(T>=-100&&T<=300),h[x]=T}return{era:e,values:h,level:(x,T)=>{let q=(x-t.origin[0])/t.cell,z=(T-t.origin[1])/t.cell;if(q<0||q>=c-1||z<0||z>=m-1)return-20;let P=Math.floor(q),V=Math.floor(z),N=V*c+P,K=q-P,Y=z-V;return(h[N]*(1-K)+h[N+1]*K)*(1-Y)+(h[N+c]*(1-K)+h[N+c+1]*K)*Y}}}var dr={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},ur=[0,1,3,3,2,0];function Go(t,e,o=!1){let{count:s,origin:c,size:m,parts:d}=ht(t),h=new Float32Array(s*4),w=new Uint32Array(h.buffer),A=0;for(let{points:T,rgbm:q}of d){let z=e.get(q);vt(z!==void 0);let P=o&&z===5;P&&vt(T.length%18===0);let V=q&16777215|(P?11:z)<<24;for(let N=0;N<T.length;N+=3)h[A++]=c[0]+m[0]*(T[N]/65535),h[A++]=c[1]+m[1]*(T[N+1]/65535),h[A++]=c[2]+m[2]*(T[N+2]/65535),w[A++]=P?V|ur[N/3%6]<<28:V}let x=Math.hypot(...c.map((T,q)=>Math.max(Math.abs(T),Math.abs(T+m[q]))));return vt(x>0&&x<2e3),{data:h,radius:x,top:c[2]+m[2],bottom:c[2]}}function Ds(t,e){let o=e.reduce((m,d)=>m+(t.get(J(d)[0])?.data.length??0)/4,0),s=new Float32Array(o*5),c=0;for(let m of e){let d=J(m)[0],h=t.get(d);vt(h),(m===ze&&d===Mn||m===Me&&d===kn)&&(s.facades??=[]).push({id:m,start:c/5,end:c/5+h.data.length/4});for(let w=0;w<h.data.length;w+=4)s[c++]=h.data[w],s[c++]=h.data[w+1],s[c++]=h.data[w+2],s[c++]=h.data[w+3],s[c++]=m}return s}var pr=class Zi{constructor(e,o,s,c,m){this.meta=e,this.plan=o,this.fields=s,this.base=c;for(let[A,x]of Object.entries(o.palette)){vt(/^[0-9a-f]{8}$/.test(A));let T=A.match(/../g)??[];this.palette.set(Number.parseInt(T.reverse().join(""),16),dr[x]??0)}let{base:d,overview:h}=JSON.parse(Ln.decode(m)),w=new Map;for(let A=1;A<=e.count;A++){let x=A>l.count?o.extra[A-l.count-1][0]:J(A)[0];if(this.forms.has(x)||(vt(Object.hasOwn(d,x)),this.forms.set(x,Go($(d[x]),this.palette))),et.redirects[A]||Object.hasOwn(et.houses,x)||Object.hasOwn(o.houses,x))continue;let T=w.get(x)??[];T.push(A),w.set(x,T)}for(let[A,x]of w){let T=this.forms.get(A);vt(T&&Object.hasOwn(l.assets,`mesh-${A}.bin`)),this.groups.push({key:A,rows:x,form:T,coarse:Object.hasOwn(h,A)?Go($(h[A]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(A)||["tree","garden","grove","avenue"].includes(J(x[0])[6])})}this.tiles=new Map(e.quarters.map(A=>[A,o.quarters[A]])),vt(Object.keys(d).length===this.forms.size&&Object.keys(h).every(A=>w.has(A))),pt(o.extra,o.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(e,o){let s=l.city;vt(s?.format==="Y3D1"&&s.grid.every(x=>Number.isInteger(x)&&x>1&&x<=4096)&&s.count>=l.count&&s.count<=1e5&&s.cell>0&&s.cell<=20);let c=s.eras[s.eras.length-1],[m,d,h]=await Promise.all([j("city3d-layout.bin",e,o),j("city3d-forms.bin",e,o),j(`city3d-land-${c}.bin`,e,o),st()]);e.throwIfAborted();let{plan:w,fields:A}=hr(s,m);return new Zi(s,w,A,Ps(s,c,h),d)}async detail(e,o){let s=await j(e,o);if(e.startsWith("mesh-"))return Go(s,this.palette).data;let c=Number(e.slice(12,-4)),m=this.tiles.get(c),d=JSON.parse(Ln.decode(s));vt(m&&Object.keys(d).length===m.length);let h=new Map;for(let w of m){let A=J(w)[0];vt(Object.hasOwn(d,A)),h.set(A,Go($(d[A]),this.palette,!0))}return Ds(h,m)}epoch(e,o,s){let[c,m,d,h,w]=this.plan.dates[e];vt(c===o.era);let A=this.meta.count,x=this.fields,T=this.meta.eras.indexOf(c)+13,q=Ns(y[e]),z=Hi(y[e],q,this,J),P=new Float32Array(Math.ceil(((z?.count??A)+1)/256)*4096);for(let N=0;N<A;N++){let K=N+1,Y=J(K),W=K*16;P[W]=x[N],P[W+1]=x[A+N],P[W+2]=x[T*A+N],P[W+3]=x[2*A+N];for(let H=0;H<3;H++)P[W+4+H]=x[(3+H)*A+N],P[W+8+H]=x[(6+H)*A+N],P[W+12+H]=x[(9+H)*A+N];P[W+7]=x[12*A+N],P[W+11]=et.redirects[K]||!at(K,y[e])?Y[2]:Y[1],P[W+15]=Y[2]}for(let[N,K]of this.plan.growth){let Y=K[e];if(Y)for(let W=4;W<=6;W++)P[N*16+W]*=Y}for(let[N,K,Y]of w)P[N*16]=K,P[N*16+1]=Y;s&&Ni(P,J,s.clearings),z?.apply(P,o);let V;if(y[e]<2026){let N=new oi(this,{index:e,positions:P,surface:o,park:z},void 0,!0),K=z?Y=>J(z.publicId(Y)):J;V=Ii(z??this,y[e],q,P,o,K,N)}return{forest:V,index:e,surface:o,covers:[m,d],blend:h,positions:P,gardens:q,park:z,gardenKey:q.join("/")+(z?"/vlas-modern":""),december:s}}async prepare(e,o,s){let c=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let h of o)c.set(h.surface.era,Promise.resolve(h.surface));let m=new Map;for(let h of new Set(e)){let w=o.find(q=>q.index===h);if(w){m.set(h,Promise.resolve(w));continue}let A=this.plan.dates[h][0],x=c.get(A)??j(`city3d-land-${A}.bin`,s).then(q=>Ps(this.meta,A,q,this.base));c.set(A,x);let T=y[h]===2026?j("city3d-december.bin",s).then(Ui):void 0;m.set(h,Promise.all([x,T]).then(([q,z])=>this.epoch(h,q,z)))}let d=new Map(await Promise.all(Array.from(m,async([h,w])=>[h,await w])));return e.map(h=>{let w=d.get(h);return vt(w),w})}};function Cs([t,e]){return{x:(t.x+e.x)/2,y:(t.y+e.y)/2,span:Math.max(3,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x)}}function vo(t){t.mode!=="map"&&(t.distance=t.mode==="fly"?Math.max(100,t.distance*1.6):Math.min(t.distance,260),t.mode="map",t.tilt=42)}function mr(t,e){let o=new Set,s=new Map,c=n("city-stick"),m=n("city-pins"),d=c.querySelector("span"),h={x:0,y:0},w=0,A=0,x,T=!1,q=0;function z(B){let rt=e.current();if(!rt||!l.city)return;let dt=rt.display.view,yt=dt.mode;B(dt),yt!=="map"&&dt.mode==="map"&&wt(),mo(dt,l.city),e.move()}function P(B,rt){let dt=e.current();if(!dt)return;let{display:yt,renderer:St}=dt;z(bt=>{if(bt.mode==="fly"){bt.distance/=B;return}if($t(bt)){B>1?vo(bt):dt.streets?.move(bt,0,.45*_s(bt));return}let It=t.getBoundingClientRect(),zt=yt.layout==="side"?2:1,jt=rt?(rt.x-It.left)/It.width*zt:.5,ge=rt?(rt.y-It.top)/It.height:.5;fr(bt,St.surface(),It.width/It.height/zt,B,jt-Math.floor(jt),ge)})}function V(B,rt){let dt=e.current();if(!dt)return;let{renderer:yt,display:St}=dt,bt=t.getBoundingClientRect(),It=bt.width/(St.layout==="side"?2:1);z(zt=>{let jt=rt.x-B.x,ge=rt.y-B.y;if(zt.mode!=="map"||T){zt.heading+=jt*(zt.mode==="map"?.28:-.25),zt.tilt-=ge*.2;return}let Wn=yt.surface(),to=Xo(zt,Wn,It/bt.height),sn=qe=>Cn(to,Wn,(qe.x-bt.left)/It-q,(qe.y-bt.top)/bt.height),Oe=sn(B),je=sn(rt),Te=2*to.vertical*zt.distance/bt.height;Oe&&je&&Math.hypot(Oe.x-je.x,Oe.y-je.y)<Math.max(12,Te*Math.hypot(jt,ge)*9)?(zt.x+=Oe.x-je.x,zt.y+=Oe.y-je.y):Ne(zt,-jt*Te,ge*Te/Math.max(.22,Math.sin(po*zt.tilt)))})}t.oncontextmenu=m.oncontextmenu=B=>B.preventDefault(),t.onpointerdown=m.onpointerdown=B=>{if(!e.current()||B.button>2||s.size>=2)return;let rt=B.target instanceof HTMLButtonElement?B.target:void 0;if(rt&&B.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(B.pointerId),s.set(B.pointerId,{x:B.clientX,y:B.clientY}),s.size>1){x=void 0;return}T=B.button!==0||B.shiftKey,q=e.current()?.display.layout==="side"&&B.clientX-t.getBoundingClientRect().left>=t.clientWidth/2?1:0,x=T?void 0:{x:B.clientX,y:B.clientY,pin:rt}},t.onpointermove=B=>{let rt=s.get(B.pointerId);if(!rt)return;let dt={x:B.clientX,y:B.clientY};if(x&&Math.hypot(x.x-dt.x,x.y-dt.y)<5)return;x=void 0;let yt=s.size===2?Cs([...s.values()]):void 0;if(s.set(B.pointerId,dt),!yt)return V(rt,dt);let St=Cs([...s.values()]),bt=e.current();bt&&!$t(bt.display.view)&&P(yt.span/St.span,St),z(It=>{It.heading+=(yt.angle-St.angle)/po,It.tilt-=(St.y-yt.y)*.25})},t.onpointerup=B=>{let rt=s.has(B.pointerId)&&s.size===1?x:void 0;if(s.delete(B.pointerId),x=void 0,rt){if(rt.pin)return rt.pin.click();let dt=t.getBoundingClientRect();e.pick((B.clientX-dt.left)/dt.width,(B.clientY-dt.top)/dt.height)}},t.onpointercancel=t.onlostpointercapture=B=>{s.delete(B.pointerId),x=void 0},t.onwheel=m.onwheel=B=>{if(!e.current()||B.ctrlKey&&B.deltaMode!==0)return;B.preventDefault();let rt=B.deltaMode===0?1:B.deltaMode===1?17:240;P(Math.exp(v(B.deltaY*rt*.0017,-.54,.54)),{x:B.clientX,y:B.clientY})};let N=()=>z(B=>{vo(B),B.tilt=B.tilt>=89.99?Pn(t.clientWidth,t.clientHeight).tilt:90}),K=()=>z(B=>{B.heading=0}),Y=()=>z(B=>Object.assign(B,Pn(t.clientWidth,t.clientHeight)));i("city-in").onclick=()=>P(.7),i("city-out").onclick=()=>P(1/.7),i("city-plan").onclick=N,i("city-north").onclick=K,i("city-reset").onclick=Y,i("city-left").onclick=()=>z(B=>{B.heading-=22.5}),i("city-right").onclick=()=>z(B=>{B.heading+=22.5}),i("city-up").onclick=()=>z(B=>{B.tilt-=12}),i("city-down").onclick=()=>z(B=>{B.tilt+=12});for(let B of Ss)i(`city-${B}`).onclick=()=>e.travel(B);let W=(...B)=>Number(B.some(rt=>o.has(rt)));function H(B){let rt=e.current();if(!rt)return;let dt=h.x+W("KeyD","ArrowRight")-W("KeyA","ArrowLeft"),yt=h.y+W("KeyW","ArrowUp")-W("KeyS","ArrowDown"),St=B/Math.max(1,Math.hypot(dt,yt));z(bt=>{if(bt.heading+=(W("KeyE")-W("KeyQ"))*68*B,bt.tilt+=(W("KeyF")-W("KeyR"))*46*B,$t(bt)){let It=_s(bt,W("ShiftLeft","ShiftRight"));rt.streets?.move(bt,dt*St*It,yt*St*It)}else if(bt.mode==="fly"){let It=W("PageUp")-W("PageDown");bt.distance*=Math.exp(It*B);let zt=v(bt.distance*.55,12,240);Ne(bt,dt*St*zt,yt*St*zt)}else Ne(bt,dt*bt.distance*.46*St,yt*bt.distance*.46*St)})}function it(B){if(w=0,!e.current()||document.querySelector("dialog[open]"))return wt();!h.x&&!h.y&&!Tt.some(rt=>o.has(rt))||(H(v((B-A)/1e3,0,.12)),A=B,w=requestAnimationFrame(it))}function lt(){w||(A=performance.now(),H(.04),w=requestAnimationFrame(it))}function xt(){h={x:0,y:0},d&&(d.style.transform="")}function wt(){o.clear(),s.clear(),x=void 0,xt(),cancelAnimationFrame(w),w=0}function Lt(B){if(!c.hasPointerCapture(B.pointerId))return;let rt=c.getBoundingClientRect(),dt=B.clientX-rt.x-rt.width*.5,yt=B.clientY-rt.y-rt.height*.5,St=Math.max(26,Math.hypot(dt,yt));h={x:dt/St,y:-yt/St},d&&(d.style.transform=`translate(${h.x*26}px,${-h.y*26}px)`),lt()}c.onpointerdown=B=>{c.setPointerCapture(B.pointerId),Lt(B)},c.onpointermove=Lt,c.onpointerup=c.onpointercancel=c.onlostpointercapture=xt;let Tt=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",B=>{if(document.querySelector("dialog[open]")||"popover"in HTMLElement.prototype&&n("atlas-sections").matches(":popover-open")||B.defaultPrevented||B.metaKey||B.ctrlKey||B.altKey||n("city").hidden)return;let rt=e.current()?.display.view;if(B.key==="Escape")rt&&rt.mode!=="map"?e.travel("map"):e.exit();else{if(!rt||B.target instanceof HTMLInputElement)return;if(Tt.includes(B.code)){if((B.code==="PageUp"||B.code==="PageDown")&&rt.mode!=="fly")return;if(o.has(B.code))return B.preventDefault();o.add(B.code),lt()}else if(B.code==="ShiftLeft"||B.code==="ShiftRight"){$t(rt)&&o.add(B.code);return}else if(B.code==="KeyN")K();else if(B.code==="KeyT")N();else if(B.code==="Digit0")Y();else if(B.key==="+"||B.key==="="||B.code==="NumpadAdd")P(.8);else if(B.key==="-"||B.code==="NumpadSubtract")P(1.25);else if(B.key==="Enter"&&B.target===t)e.pick(.5,.5);else return}B.preventDefault()}),window.addEventListener("keyup",B=>o.delete(B.code)),window.addEventListener("blur",wt),wt}var Ls=["a","b"],vr=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function Ns(t){return Object.keys(l.landscape).filter(e=>{let[o,s]=l.landscape[e];return o<=t&&t<s})}let Us=Object.entries(l.december).filter(([,t])=>t.model),Os=Us.map(([,t])=>t.model),br=new Map(Object.entries(l.december).map(([t,e])=>[e.camera.join(","),t]));function Nn(t,e){let o=Dn(l.december[t].camera.join(","),l.city),s=_t.clientWidth/Math.max(1,_t.clientHeight)/(e==="side"?2:1);if(t==="square"&&s<1.39){let c=.41*s*v(.87/s,1,1.7);o.distance=Math.max(o.distance,76/c),o.x+=6,o.y-=8}else if(t==="firebird"&&s<.47){let c=v(5.55/(.9689999999999999*s)-13,0,17);o.x-=c*qo(o.heading),o.y-=c*Bo(o.heading),o.tilt=-Math.atan(1.55/(13+c))/po}return mo(o,l.city)}function js(t,e){let o=$o(t);return br.get(o)??["square","firebird"].find(s=>$o(Nn(s,e))===o)}function Un(t){let e=n("winter-selection"),o=l.december[t];if(e.hidden=!o?.model,e.replaceChildren(),e.hidden)return;let s=k("button",o.title);a(s,"Подойти ближе · "+o.title),s.append(R("right")),s.onclick=()=>n("winter-stops").querySelector('[data-winter-look="'+t+'"]').click(),e.append(s,k("p",o.note))}function gr(t,e){let o=n("winter-tours"),s={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова",pereulok:"Переулок",chapel:"У часовни"},c=x=>()=>{y[gt[At]]===2026&&(ee(),b("city-spots").close(),t(Nn(x,ct.layout)),_t.focus({preventScroll:!0}))};for(let[x,T]of Object.entries(l.december)){if(T.parent)continue;let q=k("button",s[x]);q.dataset.winter=x,a(q,s[x]+" · "+T.title+" · декабрь 2026 года"),q.onclick=c(x),o.append(q);let z=k("button",T.title);z.append(R("right")),z.onclick=c(x);let P=k("section");P.append(z,k("p",T.note));let V=k("div");V.className="winter-looks";for(let[N,K]of Object.entries(l.december)){if(K.parent!==x)continue;let Y=k("button",K.title);Y.prepend(R("place")),Y.dataset.winterLook=N,Y.title=K.note,a(Y,K.title+" · "+K.note),Y.onclick=c(N),V.append(Y)}V.childElementCount&&P.append(V),n("winter-stops").append(P)}C(n("winter-sources"),ws(2026)[3]);for(let[x,T,q,z,P,V]of vr){let N=k("button",x);N.prepend(R("place")),N.append(R("right")),N.onclick=()=>{b("city-spots").close(),t({...uo,x:T,y:q,distance:z,heading:P,tilt:V})},n("city-stops").append(N)}i("city-places").onclick=()=>{let x=y[gt[At]];n("winter-places").hidden=x!==2026,n("winter-notes").open=!1,Un(x===2026?js(ct.view,ct.layout):void 0);let T=n("street-places"),q=Ft?.epochs.find(N=>y[N.index]===x),z=Ft?.layers.get(q)?.street?.visits??[];T.hidden=!z.length,T.querySelector("details").open=!1,n("street-heading").textContent="Улицы на уровне глаз · "+x;let P=n("street-stops");P.replaceChildren();for(let[N,K,Y,W,H,it]of z){let lt=k("button",K);lt.dataset.street=N,lt.prepend(R("walk")),lt.append(R("right")),lt.onclick=()=>{ee(),b("city-spots").close(),t({x:Y,y:W,distance:60,heading:H,tilt:it,mode:"walk"},!0),_t.focus({preventScroll:!0})},P.append(lt)}n("garden-heading").textContent="Сады и улицы · "+x;let V=n("garden-stops");V.replaceChildren();for(let N of Ns(x)){let[,,K,Y]=l.landscape[N],W=k("button",K);W.title=Y,W.dataset.garden=N,W.append(R("right")),W.onclick=()=>{b("city-spots").close(),t(Dn(l.gardenFocus[N].camera.join(","),l.city))};let H=k("section");H.dataset.area=N;let it=k("details");it.append(k("summary","История и источники"),k("p",Y));let lt=k("div",void 0,"links");if(C(lt,l.landscape[N][4]),it.append(lt),l.gardenFocus[N].walk){let xt=k("a","Прогулка по Стрелке · "+x);xt.href="/yaroslavl-walk#garden="+N+"&year="+x,it.append(xt)}H.append(W,it),V.append(H)}Je("city-spots"),n("city-options").scrollTop=0};for(let x of[1010,1250,1500,1700,1800,1900,2026]){let T=k("span",String(x));T.style.left=`${100*U(x)/S}%`,n("city-ticks").append(T)}let m=n("city-seam"),d=x=>{let T=v(x,0,100);m.setAttribute("aria-valuenow",String(Math.round(T))),m.style.setProperty("--divide",`${T}%`),e(T)},h=()=>Number(m.getAttribute("aria-valuenow")),w=0,A=0;m.onpointerdown=x=>{m.setPointerCapture(x.pointerId),w=x.clientX,A=h()},m.onpointermove=x=>{m.hasPointerCapture(x.pointerId)&&d(A+100*(x.clientX-w)/n("city-map").clientWidth)},m.onkeydown=x=>{if(x.key==="ArrowLeft")d(h()-3);else if(x.key==="ArrowRight")d(h()+3);else if(x.key==="Home")d(0);else if(x.key==="End")d(100);else return;x.preventDefault(),x.stopPropagation()}}function Vo(t,e){let{layout:o,active:s}=t;n("city").dataset.layout=o;let c=i("city-night");c.hidden=o==="one"?y[gt[s]]===2026:Ls.every(h=>y[gt[h]]===2026),u(c,!!t.night);for(let h of["one","side","curtain"])u(i(`city-${h}`),o===h);for(let h of Ls){let w=i(`city-${h}`);w.hidden=o==="one"&&h!==s,u(w,h===s);let A=w.querySelector("span"),x=w.querySelector("strong");A&&(A.textContent=o==="one"?"Год":h==="a"?"Слева":"Справа");let T=h===s?e:gt[h];x&&(x.textContent=String(y[T])),a(w,(o==="one"?"Выбрать дату":h==="a"?"Год слева":"Год справа")+" · "+y[T])}F(p("city-year"),e),i("city-prev").disabled=e<=0,i("city-next").disabled=e>=S;let[,m,d]=ws(y[e]);n("winter-tours").hidden=y[e]!==2026||y[gt[s]]!==2026,n("city-era").textContent=m,a(i("city-dates"),`Ключевые даты · ${m}. ${d}`)}function yr(t,e){let{view:o,layout:s,split:c}=t;if(!n("winter-tours").hidden){let z=js(o,s),P=l.december[z]?.parent??z;for(let V of n("winter-tours").querySelectorAll("button"))V.dataset.winter===P?V.setAttribute("aria-current","location"):V.removeAttribute("aria-current")}let m=i("city-north").querySelector("svg");m&&(m.style.transform=`rotate(${-o.heading}deg)`);let d=o.mode==="map",h=o.mode==="fly";u(i("city-plan"),d&&o.tilt===90);for(let z of Ss)u(i(`city-${z}`),o.mode===z);n("city-stick").hidden=d;let w=i("city-in"),A=i("city-out"),x=n("city-altitude");if(x.hidden===h&&(x.hidden=!h,w.replaceChildren(R(h?"altitude":"add")),A.replaceChildren(R(h?"altitude":"less")),a(w,h?"Подняться (+ или Page Up)":"Приблизить карту"),a(A,h?"Снизиться (− или Page Down)":"Отдалить карту")),h){let z=`${Math.round(o.distance)} м`;x.textContent!==z&&(x.textContent=z)}w.disabled=h?o.distance>=zs:!d||o.distance<=18,A.disabled=h?o.distance<=Is:d&&o.distance>=7200;let T=n("city-metre");if(T.hidden=!d,d){let z=e.frame(t).vertical*2*o.distance/Math.max(1,e.canvas.clientHeight),P=10**Math.floor(Math.log10(z*90)),V=P*([5,2,1].find(N=>N*P<=90*z)??1);T.style.width=`${V/z}px`,T.textContent=V>=1e3?`${E(V/1e3)} км`:`${E(V)} м`}let q=n("city-seam");q.hidden=s==="one",q.tabIndex=s==="curtain"?0:-1,q.setAttribute("aria-hidden",String(s!=="curtain")),q.setAttribute("aria-valuenow",String(Math.round(c))),q.setAttribute("aria-valuetext",`${Math.round(c)}% слева`),q.style.setProperty("--divide",`${s==="side"?50:c}%`)}var xr=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function wr(t,e,o,s){let c=n("city-pins"),{layout:m,view:d,active:h,split:w}=t;if(c.hidden||d.mode!=="map"||d.tilt<24||d.distance<225){c.replaceChildren();return}let A=o.frame(t),x=o.canvas.clientWidth,T=o.canvas.clientHeight,q=i("city-names").getBoundingClientRect().right,z=x<600?3:6,P=[];for(let[N,K]of o.epochs.entries()){let Y=y[K.index],W=K.positions,H=m==="one"?h:N===0?"a":"b",it=m==="side"?x/2:x*w/100,lt=N===1?it:0,xt=N===0&&m!=="one"?it:x,wt=mt(t.selected,K.index),Lt=xr.map(([Tt,B])=>[l.sites[Tt]?.row,B]);if(wt){let Tt=Lt.find(([B])=>B===wt)?.[1]??ho(J(wt));Lt.unshift([wt,Tt.length>27?`${Tt.slice(0,26)}…`:Tt])}for(let[Tt,B]of Lt){if(!Tt)continue;let rt=J(Tt);if(Y<rt[1]||Y>=rt[2])continue;let dt=Tt*16,yt=(e.forms.get(rt[0])?.top??0)*W[dt+6],St=lr(A,W[dt],W[dt+1],W[dt+2]+yt);if(St.depth<60)continue;let bt=St.x*(m==="side"?x*.5:x)+(m==="side"?lt:0),It=St.y*T,zt=B.length*3.9+15;if(!(bt-zt<lt+10||bt+zt>Math.min(x-76,xt-10)||It<(bt-zt<q+10?128:68)||It>T-(x<616?157:115))&&!P.some(jt=>Math.abs(jt.x-bt)<zt+jt.half+15&&Math.abs(jt.y-It)<69)&&(P.push({id:Tt,selected:Tt===wt,index:K.index,side:H,title:B,x:bt,y:It,half:zt}),P.filter(jt=>jt.side===H).length>=z/(m==="one"?1:2)))break}}let V=new Map(Array.from(c.querySelectorAll("button"),N=>[N.dataset.pin,N]));for(let{id:N,selected:K,index:Y,side:W,title:H,x:it,y:lt}of P){let xt=`${W}-${N}`,wt=V.get(xt)??k("button",H);wt.dataset.pin=xt,wt.dataset.row=String(N),wt.style.left=`${Math.round(it)}px`,wt.style.top=`${Math.round(lt)}px`,wt.setAttribute("aria-current",String(K)),a(wt,`${H} · ${y[Y]}`),wt.onclick=()=>s(N,Y,W),wt.isConnected||c.append(wt),V.delete(xt)}for(let N of V.values())N.remove()}var Ue=class{constructor(t,e,o){this.gl=t;let s=t.createProgram();vt(s),this.program=s;for(let[c,m]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,o]]){let d=t.createShader(c);if(vt(d),t.shaderSource(d,m),t.compileShader(d),!t.getShaderParameter(d,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(d)??"Shader");t.attachShader(s,d),t.deleteShader(d)}if(t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(s)??"Pipeline")}gl;locations=new Map;program;at(t){return this.locations.has(t)||this.locations.set(t,this.gl.getUniformLocation(this.program,t)),this.locations.get(t)??null}use(t,e,o){let s=this.gl;s.useProgram(this.program),s.uniform3fv(this.at("eye"),t.eye),s.uniform3fv(this.at("rightAxis"),t.right),s.uniform3fv(this.at("upAxis"),t.up),s.uniform3fv(this.at("forwardAxis"),t.forward),s.uniform3fv(this.at("pivot"),e),s.uniform1f(this.at("span"),o);let{horizontal:c,vertical:m,near:d,far:h}=t;s.uniform4f(this.at("lens"),c,m,(h+d)/(h-d),-2*h*d/(h-d))}sampler(t,e,o){let s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,o),s.uniform1i(this.at(t),e)}};function bo(t,e=!1){let o=t.createTexture();vt(o),t.bindTexture(t.TEXTURE_2D,o);for(let s of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,s,t.CLAMP_TO_EDGE);for(let s of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,s,e?t.LINEAR:t.NEAREST);return o}function Mr(t,e,o){let s=bo(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.R16F,e.grid[0],e.grid[1],0,t.RED,t.FLOAT,o.values),s}function kr(t,e,o){let s=bo(t),c=e.slice(),m=y[o];for(let d=0;d<e.length;d+=16){let h=e[d+11]<=m&&m<e[d+15];if(c[d+3]=0,h&&m===2026&&d/16<=l.city.count){let w=J(d/16);c[d+3]=+(w[6]==="site")}c[d+11]=h?Math.cos(e[d+3]):2,c[d+15]=Math.sin(e[d+3]);for(let w=0;w<3;w++)c[d+8+w]=Math.sqrt(e[d+8+w]),c[d+12+w]=Math.sqrt(e[d+12+w])}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,1024,e.length/4096,0,t.RGBA,t.FLOAT,c),s}function Ho(t,e){let o=bo(t,!0);return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),o}var qs=class{constructor(t,e,o){this.gl=t,this.size=e;let s=t.createFramebuffer();vt(s),this.buffer=s,t.bindFramebuffer(t.FRAMEBUFFER,s),this.depth=bo(t,o),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,e,e,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.depth,0),o?(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)):(this.color=bo(t),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e,e,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.color,0)),vt(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function Bs(t,e){let o=e?4:5,s=new Uint32Array(t.buffer,t.byteOffset,t.length),c=s.length/o;vt(c>0&&Number.isInteger(c)&&c%3===0);let m=2**Math.ceil(Math.log2(2*c)),d=new Uint32Array(m),h=new Uint32Array(s.length),w=c<65535?new Uint16Array(c):new Uint32Array(c),A=0;for(let T=0;T<c;T++){let q=T*o,z=0;for(let V=0;V<o;V++)z=Math.imul(z^s[q+V],2654435761);let P=(z^z>>>16)&m-1;for(;d[P];){let V=(d[P]-1)*o,N=0;for(;N<o&&h[V+N]===s[q+N];)N++;if(N===o)break;P=P+1&m-1}if(!d[P]){for(let V=0;V<o;V++)h[A*o+V]=s[q+V];d[P]=++A}w[T]=d[P]-1}let x=h.subarray(0,A*o);return{packed:x,indices:w,bytes:x.byteLength+w.byteLength,facades:t.facades}}var Qe=class{constructor(t,e,o){this.gl=t;let s=o?16:20,{packed:c,indices:m,bytes:d}=e instanceof Float32Array?Bs(e,!!o):e;this.count=m.length,this.facades=e.facades;let h=t.createVertexArray(),w=t.createBuffer();vt(h&&w),this.vao=h,this.buffer=w,this.elements=t.createBuffer(),this.bytes=d,this.indexType=m.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,t.bindVertexArray(h),t.bindBuffer(t.ARRAY_BUFFER,w),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.elements),t.bufferData(t.ELEMENT_ARRAY_BUFFER,m,t.STATIC_DRAW);for(let A=0;A<3;A++)t.enableVertexAttribArray(A);t.vertexAttribPointer(0,3,t.FLOAT,!1,s,0),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!1,s,12),o?(t.bindBuffer(t.ARRAY_BUFFER,o),t.vertexAttribPointer(2,1,t.FLOAT,!1,4,0),t.vertexAttribDivisor(2,1)):t.vertexAttribPointer(2,1,t.FLOAT,!1,s,16),t.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function $s(t,e,o,s){let c=[],m=Math.min(t-1,Math.max(0,Math.round(e))),d=h=>Math.max(1,Math.floor(Math.max(o*.43,Math.abs(h-m))/s));for(let h=m;h>0;h-=d(h))c.push(h);c.push(0),c.reverse();for(let h=m+d(m);h<t-1;h+=d(h))c.push(h);return m!==t-1&&c.push(t-1),c}function Ar(t,e){let{forward:o,right:s,up:c,vertical:m,horizontal:d,eye:h}=t,A=[o,...[1,-1].flatMap(x=>[o.map((T,q)=>T*d+x*s[q]),o.map((T,q)=>T*m+x*c[q])])].map(([x,T,q])=>({nx:x,ny:T,bias:(x*(e.origin[0]-h[0])+T*(e.origin[1]-h[1])+q*((q>0?300:0)-h[2]))/e.cell}));return(x,T)=>{let q=0,z=e.grid[0]-1;for(let{nx:P,ny:V,bias:N}of A){let K=-(N+V*(V>0?T:x));if(P>0)q=Math.max(q,K/P);else if(P<0)z=Math.min(z,K/P);else if(K>0)return}if(q<=z)return[q,z]}}var Er=class{constructor(t){this.gl=t,this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.UNSIGNED_SHORT,!1,4,0),t.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(t,e,o,s,c,m){let d=this.gl,h=m?15:36,w=$s(t.grid[0],(o-t.origin[0])/t.cell,c/t.cell,h),A=$s(t.grid[1],(s-t.origin[1])/t.cell,c/t.cell,h);this.count=(A.length-1)*(w.length*2+2);let x=new Uint16Array(this.count*2),T=0,q=Ar(e,t);for(let z=1;z<A.length;z++){let P=q(A[z-1],A[z]);if(!P)continue;let V=0,N=w.length-1;for(;V+1<N&&w[V+1]<P[0];)V++;for(;N>V+1&&w[N-1]>P[1];)N--;x[T++]=w[V],x[T++]=A[z];for(let K=V;K<=N;K++){let Y=w[K];x[T++]=Y,x[T++]=A[z],x[T++]=Y,x[T++]=A[z-1]}x[T++]=w[N],x[T++]=A[z-1]}d.bindBuffer(d.ARRAY_BUFFER,this.buffer),this.count=T/2,d.bufferData(d.ARRAY_BUFFER,x.subarray(0,T),d.DYNAMIC_DRAW)}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Wo(t,e,o,s,c){let m=e-t.eye[0],d=o-t.eye[1],h=s-t.eye[2],{right:w,up:A,forward:x,horizontal:T,vertical:q}=t,z=m*x[0]+d*x[1]+h*x[2];return z+c<t.near||Math.abs(m*w[0]+d*w[1])>z*T+c*(1+T)||Math.abs(m*A[0]+d*A[1]+h*A[2])>z*q+c*(1+q)?1/0:Math.max(z,.1)}var Tr=1024*1024,go=56*Tr,Rr=3,Fr=18,Sr=class{constructor(t,e,o,s){this.world=e,this.redraw=o,this.notice=s,this.gl=t,this.instances=t.createBuffer();for(let{key:c,form:m,coarse:d}of e.groups)this.base.set(c,new Qe(t,m.data,this.instances)),d&&this.overview.set(c,new Qe(t,d.data,this.instances));for(let[c,m]of e.tiles){let d=`city3d-tile-${c}.bin`;this.streets.push({rows:m,batch:new Qe(t,Ds(e.forms,m)),name:d})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];facades=new Map;detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(t,e){this.wanted.set(t,Math.max(e,this.wanted.get(t)??0));let o=this.detailed.get(t);return o&&(this.detailed.delete(t),this.detailed.set(t,o)),o}beginFrame(){if(this.staged.size){let t=new Set(this.ranked());for(let[e,o]of this.staged){if(!t.has(e))continue;for(let[c,m]of this.detailed){if(this.used+o.bytes<=go)break;t.has(c)||(this.used-=m.bytes,m.dispose(),this.detailed.delete(c))}vt(this.used+o.bytes<=go);let s=new Qe(this.gl,o,e.startsWith("mesh-")?this.instances:void 0);this.detailed.set(e,s),this.used+=s.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let t=go,e=[];for(let[o]of Array.from(this.wanted).sort((s,c)=>c[1]-s[1])){let s=this.costs.get(o)??0;if(!(s>t)&&(t-=s,e.push(o),e.length===Fr))break}return e}schedule(t){let e=this.ranked();this.priorities=new Set(e);for(let[s,c]of this.running)this.priorities.has(s)||c.abort();let o=e.some(s=>this.blocked.has(s));this.failed!==o&&(this.failed=o,this.notice(o)),this.queue=e.filter(s=>!this.detailed.has(s)&&!this.blocked.has(s)&&!this.running.has(s)),t?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<Rr&&this.queue.length;){let t=this.queue.shift();if(!t)break;let e=new AbortController;this.running.set(t,e);let o=e.signal;this.world.detail(t,o).then(s=>{if(o.aborted||!this.priorities.has(t))return;vt(s.byteLength<=go);let c=Bs(s,t.startsWith("mesh-"));vt(c.bytes<=go),this.costs.set(t,c.bytes),this.staged.set(t,c)}).catch(()=>{o.aborted||this.blocked.add(t)}).finally(()=>{this.running.delete(t),(!o.aborted||this.priorities.has(t))&&this.redraw(),this.drain()})}}list(t,e,o,s,c=!1){let{positions:m}=t,d=y[t.index],h=new Float32Array(t.park?.count??this.world.meta.count),w=0,A=[],x=o/(e.vertical*2),T=c&&e.eye[2]<110,q=(z,P)=>{let V=z*16;if(d<m[V+11]||d>=m[V+15])return 1/0;let N=m[V],K=m[V+1],Y=m[V+2];if(s){let W=1.42*s.span+P+90;return Math.abs(N-s.pivot[0])<W&&Math.abs(K-s.pivot[1])<W?s.span:1/0}return Wo(e,N,K,Y,P)};for(let z of this.streets){let P=1/0;for(let Y of z.rows){let W=this.world.forms.get(J(Y)[0]);P=Math.min(P,q(Y,W?.radius??100))}if(!Number.isFinite(P)||T&&P>1400)continue;let N=(!s&&P<x*(c?.36:1.1)?this.ask(z.name,x*15/P):void 0)||z.batch,K=0;if(d>=2020&&N.facades)for(let{id:Y,start:W,end:H}of N.facades){if(!Number.isFinite(q(Y,Y===Me?42:17)))continue;W>K&&A.push({batch:N,start:K,length:W-K});let it=Y===ze&&!!t.december,lt=it?"sobinova-winter":Y;if(!this.facades.has(lt)){let xt=Y===Me?cs(Y):rs(Y,it);this.facades.set(lt,new Qe(this.gl,xt))}A.push({batch:this.facades.get(lt)}),K=H}K<N.count&&A.push({batch:N,start:K,length:N.count-K})}for(let z of t.park?.groups??this.world.groups){let{key:P,form:V,plant:N}=z;if(t.forest&&Fe.has(P))continue;let K=t.december&&Li(P);K&&!this.bare.has(P)&&this.bare.set(P,[!1,!0].map(Tt=>new Qe(this.gl,Oi(t.december,V.top,Tt),this.instances)));let Y=K?this.bare.get(P)[0]:this.base.get(P),W=K?this.bare.get(P)[1]:this.overview.get(P);if(!Y)continue;let H=[],it=[],lt,xt=w,wt=`mesh-${P}.bin`,Lt=Object.hasOwn(l.sites,P);for(let Tt of z.rows){let B=Tt*16,rt=V.radius*Math.max(m[B+4],m[B+5],m[B+6]),dt=q(Tt,rt);if(!Number.isFinite(dt)||T&&!Lt&&dt>(N?780:1150))continue;let yt=x*rt/dt;if(!(yt<(c?N?2.4:1.7:.7))){if(!s&&!K&&(Lt?yt>45:N?dt<29&&H.length<4:yt>90&&dt<105)&&(lt=this.ask(wt,Lt?yt*3:N?30/dt:yt*.14),lt&&!c)){H.push(Tt);continue}W&&yt>(K?52:N?18:Lt?12:9)*(c?2:1)?it.push(Tt):h[w++]=Tt}}w>xt&&A.push({batch:W??Y,first:xt,count:w-xt}),it.length&&(A.push({batch:Y,first:w,count:it.length}),h.set(it,w),w+=it.length),H.length&&lt&&(A.push({batch:lt,first:w,count:H.length}),h.set(H,w),w+=H.length)}return{objects:A,ids:h.subarray(0,w)}}draw({objects:t,ids:e}){let o=this.gl;o.bindBuffer(o.ARRAY_BUFFER,this.instances),o.bufferData(o.ARRAY_BUFFER,e,o.STREAM_DRAW);for(let{batch:s,first:c,count:m,start:d=0,length:h=s.count}of t)if(o.bindVertexArray(s.vao),m)o.vertexAttribPointer(2,1,o.FLOAT,!1,4,c*4),o.drawElementsInstanced(o.TRIANGLES,s.count,s.indexType,0,m);else{let w=s.indexType===o.UNSIGNED_SHORT?2:4;o.drawElements(o.TRIANGLES,h,s.indexType,d*w)}o.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let t of this.running.values())t.abort();for(let t of this.streets)t.batch.dispose();for(let t of this.facades.values())t.dispose();for(let t of this.base.values())t.dispose();for(let t of this.overview.values())t.dispose();for(let t of this.bare.values())for(let e of t)e.dispose();for(let t of this.detailed.values())t.dispose();this.gl.deleteBuffer(this.instances)}},Ht=`#version 300 es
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
`;function Ir(t){return t.replace(`#version 300 es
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
`,Yo=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,Xs=Yo+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,Gs=`${Ht+Qt}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,zr=`${Ht+Qt+yo}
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
`,Vs=`${Ht+Qt}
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
`,Hs=`${Ht+Qt+yo+Xs+bn}
#ifdef HISTORICAL_FINISH
${Kn+no+xi}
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
`,Ws=`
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
`,_r=`${Ht+Qt+Ws}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,Ys=`${Ht}void main(){}`,Ks=`${Ht+Qt+Ws}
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
  if(int(row)==${Me}&&(int(paint.w)&64)!=0) landmark=-1;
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
`,Js=`${Ht+Qt+yo+Xs+bn+$i+Gi}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${Kn+no}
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
    if(number==${l.sites.nevsky.row}||number==${l.sites.sretenie.row})
      rgb=brickLighting(rgb,world,local,n,tint,kind,lit,number==${l.sites.nevsky.row});
    if(number==${ze})rgb=parishFinish(rgb,local,n,v,kind);
    if(number==${l.sites.elijah.row}){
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
}`;function On(t,e,o,s){let c=e==="one"?t:Math.round(t*(e==="side"?.5:o/100)),m=s===0?0:c,d=s===0?c:t;return e==="side"?{left:m,width:d-m,start:m,end:d}:{left:0,width:t,start:m,end:d}}function Qs(t,e){let o=(s,c)=>new Ue(t,s,e?Ir(c):c);return{sky:o(Gs,zr),objects:o(Ks,Js),land:o(Vs,Hs)}}let Zs=[-512,-768,1408,1536];function Pr(t,e,o){let[s,c,m,d]=Zs,h=k("canvas"),w=1.25;h.width=m*w,h.height=d*w;let A=h.getContext("2d");vt(A),A.setTransform(w,0,0,w,-s*w,-c*w),A.lineJoin=A.lineCap="round";function x(z){A.beginPath();for(let[P,V]of z)A.lineTo(P,V)}let T=z=>"rgb("+e.surfaces[z].join(",")+")";for(let z of o)for(let[P,V]of e.gardens[z].plots)x(V),A.fillStyle=T(P),A.fill();for(let z of o)for(let[P,V,N]of e.gardens[z].ways)x(N),A.lineWidth=V,A.strokeStyle=T(P),A.stroke();let q=Ho(t,h);return h.width=h.height=1,q}var Dr=class{constructor(t,e,o,s){this.canvas=t,this.world=e;let c=t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!c||c.getParameter(c.MAX_TEXTURE_SIZE)<Math.max(...e.meta.paint))throw new Error("WebGL 2");this.gl=c,this.still=Qs(c,!1),this.movement=Qs(c,!0),this.depths=new Ue(c,_r,Ys),this.sample=new qs(c,1,!1),this.terrain=new Er(c),this.houses=new Sr(c,e,o,s),c.disable(c.DITHER),c.enable(c.DEPTH_TEST),c.depthFunc(c.LEQUAL),this.check()}canvas;world;still;movement;finishes;streetPrograms;trees;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(t,e){let o=!this.finishes&&t.some(x=>y[x]<2026),s=o&&matchMedia("(pointer: coarse)").matches,c=this.world.prepare(t,this.epochs,e),[m,d]=o?await Promise.all([c,mi(s?128:256,e)]):[await c,void 0],h=new Set(m.flatMap(x=>x.covers)),w=Array.from(h).filter(x=>!this.covers.has(x)||!this.crops.has(x)&&m.some(T=>y[T.index]<2026&&T.covers.includes(x))),A=new Map;try{let x=await Promise.all(w.map(T=>O(`city3d-cover-${T}.webp`,e)));for(let[T,q]of w.entries()){e.throwIfAborted();let z=await createImageBitmap(new Blob([x[T]],{type:"image/webp"}));A.set(q,z),vt(z.width===this.world.meta.paint[0]&&z.height===this.world.meta.paint[1])}return e.throwIfAborted(),this.stage(m,A,d,s),m}finally{for(let x of A.values())x.close()}}stage(t,e,o,s){let c=this.gl;try{o&&!this.finishes&&(this.finishes=vi(c,Ue,{objectVertex:Ks,objectFragment:Js,landVertex:Vs,landFragment:Hs},this.world.plan.palette,s,o)),this.finishes&&!this.streetPrograms&&(this.streetPrograms=Ai(c,Ue,s,{header:Ht,lens:Qt,skyVertex:Gs,shadowLight:Yo,depthFragment:Ys})),this.finishes&&!this.trees&&(this.trees=new pn(c,Ue,s,{header:Ht,lens:Qt,air:yo,shadowLight:Yo}));for(let[m,d]of e)this.covers.has(m)||this.covers.set(m,Ho(c,d)),t.some(h=>y[h.index]<2026&&h.covers.includes(m))&&this.crops.set(m,Yi(d,this.world.meta,En));for(let m of t)this.lands.has(m.surface.era)||this.lands.set(m.surface.era,Mr(c,this.world.meta,m.surface)),this.gardens.has(m.gardenKey)||this.gardens.set(m.gardenKey,Pr(c,m.park?.plan??this.world.plan,m.gardens)),this.layers.has(m)||this.layers.set(m,{december:m.december?new vn(c,m.december,{Pipeline:Ue,header:Ht,lens:Qt,air:yo,paint:Ho,winterModels:Os}):void 0,street:y[m.index]<2026?new ln(c,this.streetPrograms,this.world,m,y[m.index],J):void 0,poses:kr(c,m.positions,m.index),shadows:new qs(c,1536,!0),centre:[0,0,0],span:0});this.check()}catch(m){throw this.release(this.epochs),m}this.epochs=t,this.lastFrame=void 0,this.lists.clear(),this.release(t)}release(t){t.some(e=>y[e.index]<2026)||(this.trees?.dispose(),this.trees=void 0,this.streetPrograms?.dispose(),this.streetPrograms=void 0,this.finishes?.dispose(),this.finishes=void 0);for(let[e,o]of this.layers)t.includes(e)||(o.december?.dispose(),this.gl.deleteTexture(o.poses),o.grass?.dispose(),o.street?.dispose(),o.shadows.dispose(),this.layers.delete(e));for(let[e,o]of this.lands)t.some(s=>s.surface.era===e)||(this.gl.deleteTexture(o),this.lands.delete(e));for(let[e,o]of this.gardens)t.some(s=>s.gardenKey===e)||(this.gl.deleteTexture(o),this.gardens.delete(e));for(let e of this.crops.keys())t.some(o=>y[o.index]<2026&&o.covers.includes(e))||this.crops.delete(e);for(let[e,o]of this.covers)t.some(s=>s.covers.includes(e))||(this.gl.deleteTexture(o),this.covers.delete(e))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let t=this.gl,e=performance.now()-this.submitted;return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?(e>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&e<33&&++this.fastFrames>=16&&(this.slow=!1),t.deleteSync(this.fence),this.fence=null,!1)}shadow(t,e,o,s,c){let m=this.gl,d=$t(s)?142:s.mode==="fly"?v(s.distance*3,142,3200):v(s.distance*.78,72,3200),h=$t(s)?52:s.mode==="fly"?d/3:0,w=o.forward[0]*h,A=o.forward[1]*h,x=[s.x+w,s.y+A,17];e.span>0&&(Math.abs(d-e.span)<d*.16&&Math.hypot(e.centre[0]-x[0],e.centre[1]-x[1])<d*.15||c)||(e.centre=x,e.span=d,m.bindFramebuffer(m.FRAMEBUFFER,e.shadows.buffer),m.disable(m.SCISSOR_TEST),m.viewport(0,0,e.shadows.size,e.shadows.size),m.clear(m.DEPTH_BUFFER_BIT),this.depths.use(o,x,d),this.depths.sampler("poses",0,e.poses),this.houses.draw(this.houses.list(t,o,e.shadows.size,{span:d,pivot:x})),t.forest&&this.trees.draw(t.forest,o,e,Wo,{shadow:!0}),e.street?.draw(o,e,!0))}render(t,e,o,s,c=!1,m){let d=this.gl,h=this.layers.get(t),w=this.lands.get(t.surface.era),A=this.covers.get(t.covers[0]),x=this.covers.get(t.covers[1]);vt(h&&w&&A&&x);let{centre:T,span:q}=h,z=c?this.movement:this.still,{sky:P}=z,V=!s&&y[t.index]<2026,{land:N,objects:K}=V?this.finishes:z,Y=H=>{H.use(e,T,q),d.uniform1i(H.at("december"),+!!h.december),H.sampler("lamps",5,h.december?.map??A),H.sampler("streets",6,h.december?.roads??A),h.december&&H!==P&&(d.uniform4fv(H.at("cinemaAxis"),h.december.cinemaAxis),d.uniform4fv(H.at("merchantAxis"),h.december.merchantAxis),d.uniform4fv(H.at("walkExtents"),h.december.walkExtents),d.uniform4fv(H.at("musicAxis"),h.december.musicAxis),d.uniform4fv(H.at("laneAxis"),h.december.laneAxis),d.uniform2fv(H.at("laneExtent"),h.december.laneExtent),d.uniform2fv(H.at("globes[0]"),h.december.globes),d.uniform2fv(H.at("musicExtent"),h.december.musicExtent))};Y(N),V&&(h.street.prepare(e,o.night),this.finishes.bind(N,c),h.street.bind(N,!0),d.uniform3fv(N.at("pavingRGB"),this.world.plan.surfaces.paving.map(H=>H/255))),N.sampler("elevation",0,w),N.sampler("firstCover",1,A),N.sampler("secondCover",2,x),N.sampler("shade",3,h.shadows.depth),N.sampler("gardenCover",4,this.gardens.get(t.gardenKey)),d.uniform4fv(N.at("gardenBounds"),Zs),d.uniform1i(N.at("picking"),Number(s)),d.uniform3f(N.at("grid"),...this.world.meta.origin,this.world.meta.cell),d.uniform1f(N.at("blend"),t.blend),this.terrain.draw(),Y(K),V&&(this.finishes.bind(K,c),h.street.bind(K)),K.sampler("poses",0,h.poses),K.sampler("shade",3,h.shadows.depth),d.uniform1i(K.at("picking"),Number(s)),d.uniform1i(K.at("selected"),mt(o.selected,t.index)??0),!s&&!this.lists.has(t)&&this.lists.set(t,this.houses.list(t,e,this.canvas.height,void 0,c));let W=this.lists.get(t);if(vt(W),this.houses.draw(W),t.forest){let H=this.trees.draw(t.forest,e,h,Wo,{picking:s,pixel:m,moving:c,selected:mt(o.selected,t.index)??0});!s&&H&&!this.slow&&(this.windy=!0)}if(!s){let H=y[t.index];if(H<2026){h.street.draw(e,h);let[it,lt,xt]=e.eye,[wt,Lt,Tt,B]=En;it>wt-42&&it<wt+Tt+42&&lt>Lt-42&&lt<Lt+B+42&&xt-t.surface.level(it,lt)<52&&(h.grass??=new An(d,Qi(Ue,d,Ht,Qt,Yo+no),Ho,Ki(this.world,t,H,J,this.crops,En,h.street.habitat),this.world.meta,t.surface),h.grass.draw(e,h)&&(this.windy=!0))}Y(V&&o.night?this.streetPrograms.sky:P),d.bindVertexArray(null),d.drawArrays(d.TRIANGLES,0,3),h.street?.glow(e,h)}h.december?.draw(e,s,Wo,c)}surface(){let t=this.epochs[0].surface,e=this.epochs[1]?.surface;return e&&e!==t?{...t,level:(o,s)=>Math.max(t.level(o,s),e.level(o,s))}:t}frame(t){let e=this.canvas,o=e.clientWidth/Math.max(e.clientHeight,1)/(t.layout==="side"?2:1);return Xo(t.view,this.surface(),o)}draw(t,e=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:o,gl:s}=this,c=o.clientWidth,m=o.clientHeight;if(!c||!m||!this.epochs.length)return;let d=Math.min(window.devicePixelRatio,2,Math.sqrt((e?this.slow?154e3:295e3:235e4)/(c*m))),h=Math.max(2,Math.round(c*d)),w=Math.max(2,Math.round(m*d));(o.width!==h||o.height!==w)&&(o.width=h,o.height=w),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let A=this.frame(t),{view:x}=t;this.terrain.arrange(this.world.meta,A,x.x,x.y,$t(x)?0:x.distance,e);for(let[T,q]of this.epochs.entries()){let z=On(h,t.layout,t.split,T);if(z.start===z.end)continue;let P=this.layers.get(q);vt(P),this.shadow(q,P,A,x,e),s.bindFramebuffer(s.FRAMEBUFFER,null),s.enable(s.SCISSOR_TEST),s.scissor(z.start,0,z.end-z.start,w),s.viewport(z.left,0,z.width,w),s.clear(s.DEPTH_BUFFER_BIT),this.render(q,A,t,!1,e)}s.disable(s.SCISSOR_TEST),e||this.check(),this.lastFrame={frame:A,display:{...t,view:{...t.view}}},this.houses.schedule(e),this.fence&&s.deleteSync(this.fence),this.submitted=performance.now(),this.fence=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0),s.flush(),this.windy&&!e&&this.epochs.every(T=>y[T.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(me,80))}pick(t,e){if(!this.lastFrame)return;let{display:o,frame:s}=this.lastFrame,{canvas:c,gl:m}=this,d=v(Math.floor(t*c.width),0,c.width-1),h=v(Math.floor((1-e)*c.height),0,c.height-1),w=d<On(c.width,o.layout,o.split,0).end?0:1,A=On(c.width,o.layout,o.split,w);m.bindFramebuffer(m.FRAMEBUFFER,this.sample.buffer),m.viewport(A.left-d,-h,A.width,c.height),m.clear(m.COLOR_BUFFER_BIT|m.DEPTH_BUFFER_BIT);let x=this.epochs[w];this.render(x,s,o,!0,!1,[d,h]);let T=new Uint8Array(4);m.readPixels(0,0,1,1,m.RGBA,m.UNSIGNED_BYTE,T),m.bindFramebuffer(m.FRAMEBUFFER,null),this.check();let q=T[0]+T[1]*256+T[2]*65536,z=o.layout==="one"?o.active:w===0?"a":"b";return{row:x.park?.publicId(q)??q,index:x.index,side:z}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let t of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(t.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},de=24,ti=(t,e)=>Math.floor(t/de)+1024*Math.floor(e/de),ue=.34,ei=9;function Ko(t,e,o,s,c=ue){let m=o-t,d=s-e,h=Math.min(1,Math.max(0,-(t*m+e*d)/Math.max(1e-6,m*m+d*d))),w=t+h*m,A=e+h*d;return w*w+A*A<c*c}function Cr(t,e,o,s,c,m){let d=Math.cos(e[o+3]),h=Math.sin(e[o+3]),w=s*d+c*h,A=c*d-s*h,x=e[o+4],T=e[o+5],q=e[o+6],z=t.data;for(let P=0;P<z.length;P+=12){let V=z[P]*x-w,N=z[P+4]*x-w,K=z[P+8]*x-w;if(Math.max(V,N,K)<-ue||Math.min(V,N,K)>ue)continue;let Y=z[P+1]*T-A,W=z[P+5]*T-A,H=z[P+9]*T-A;if(Math.max(Y,W,H)<-ue||Math.min(Y,W,H)>ue||Math.max(z[P+2],z[P+6],z[P+10])*q+w*e[o+7]<m+.22)continue;let it=V*W-N*Y,lt=N*H-K*W,xt=K*Y-V*H;if(it>0&&lt>0&&xt>0||it<0&&lt<0&&xt<0||Ko(V,Y,N,W)||Ko(N,W,K,H)||Ko(K,H,V,Y))return!0}return!1}var oi=class{constructor(t,e,o,s=!1){this.world=t,this.epoch=e;for(let d of e.december?.barriers??o??[]){let[h,w,A,x,T]=d,q=ue+T;for(let z=Math.floor((Math.min(w,x)-q)/de);z<=Math.floor((Math.max(w,x)+q)/de);z++)for(let P=Math.floor((Math.min(h,A)-q)/de);P<=Math.floor((Math.max(h,A)+q)/de);P++){let V=1024*z+P;this.fences.has(V)||this.fences.set(V,[]),this.fences.get(V).push(d)}}let c=e.positions,m=y[e.index];for(let d=1;d<=(e.park?.count??t.meta.count);d++){let h=d*16;if(m<c[h+11]||m>=c[h+15])continue;let w=J(e.park?.publicId(d)??d);if(w[6]==="navigation"||w[0]==="reed"||(s?Fe.has(w[0]):e.forest?.omitted.has(d)))continue;let A=t.forms.get(w[0]);if(!A)continue;let x=this.tree(w)?Math.max(ei,ue+.23*c[h+4]):A.radius*Math.max(c[h+4],c[h+5])+ue,T=c[h],q=c[h+1];for(let z=Math.floor((q-x)/de);z<=Math.floor((q+x)/de);z++)for(let P=Math.floor((T-x)/de);P<=Math.floor((T+x)/de);P++){let V=1024*z+P,N=this.occupants.get(V)??[];N.push(d),this.occupants.set(V,N)}}}world;epoch;occupants=new Map;fences=new Map;tree(t){if(["garden-lime","orchard-apple","garden-spruce"].includes(t[0]))return!0;let e=t[6];return e==="tree"||e==="garden"||e==="grove"||e==="avenue"}free(t,e,o){let c=this.epoch.surface.level(t,e);if(c<=.18)return!1;for(let[d,h,w,A,x]of this.fences.get(ti(t,e))??[])if(Ko(d-t,h-e,w-t,A-e,ue+x))return!1;let m=this.epoch.positions;for(let d of this.occupants.get(ti(t,e))??[]){let h=d*16,w=J(this.epoch.park?.publicId(d)??d),A=t-m[h],x=e-m[h+1];if(this.tree(w)){if(A*A+x*x<Math.max(o,ue+.23*m[h+4])**2)return!1;continue}let T=this.world.forms.get(w[0]);if(T&&Cr(T,m,h,A,x,c-m[h+2]))return!1}return!0}},Lr=class{constructor(t,e,o){this.epochs=e,this.obstacles=Array.from(new Set(e),s=>new oi(t,s,o.get(s)?.street?.barriers))}epochs;obstacles;walkable(t,e,o=0){return this.obstacles.every(s=>s.free(t,e,o))}arrive(t){if(this.walkable(t.x,t.y))return t.tilt=-6,!0;let e=v(t.distance*.4,18,78);for(let o of[Math.min(ei,e*.12),0])for(let s of[1,.68,1.35,.4]){let c=e*s;for(let m of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let d={...t,heading:t.heading+m};if(Ne(d,0,-c),!this.walkable(d.x,d.y,o))continue;let h={...d},w=0;for(;w<c*.54&&(Ne(h,0,1.5),!!this.walkable(h.x,h.y,o));)w+=1.5;if(!(w<c*.54))return Object.assign(t,d,{tilt:c>45?-15:-10}),!0}}return this.find(t)?(t.tilt=-4,!0):!1}find(t){if(this.walkable(t.x,t.y))return!0;for(let e=1;e<=180;e+=e<22?1:3){let o=Math.min(96,Math.ceil(e*5));for(let s=0;s<o;s++){let c={...t},m=s*Math.PI*2/o;if(Ne(c,e*Math.sin(m),-e*Math.cos(m)),this.walkable(c.x,c.y))return t.x=c.x,t.y=c.y,!0}}return!1}move(t,e,o){let s={...t};Ne(s,e,o);let c=Math.ceil(Math.hypot(e,o)/.22);if(!c)return;let m=(s.x-t.x)/c,d=(s.y-t.y)/c,h=(w,A)=>!this.walkable(w,A)||this.epochs.some(({surface:x})=>Math.abs(x.level(t.x,t.y)-x.level(w,A))>.25)?!1:(t.x=w,t.y=A,!0);for(let w=0;w<c&&!(!h(t.x+m,t.y+d)&&!(m&&h(t.x+m,t.y))&&(!d||!h(t.x,t.y+d)));w++);}},Xt=n("city"),_t=n("city-map"),ni=["one","side","curtain"],Wt,Ft,pe,ct={view:{...uo},layout:"one",split:50,selected:0,active:"b"},jn,Zt,ke=0,Jo=0,si=0,xo=0,qn=0,ii=0,Qo=!1,Zo=!1,tn=!1,Ct=!1,wo,Mo=0;function te(t="",e,o=!1){clearTimeout(ii);let s=n("city-status");s.hidden=!t,s.toggleAttribute("data-blocking",o),n("city-message").textContent=t;let c=i("city-retry");c.hidden=!e,c.onclick=e??null}function ko(){tn?te("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{tn=!1,Ft?.retry(),te()}):te()}function Ze(t){Zt||!Ct||(te(t),ii=window.setTimeout(ko,2900))}function Nr(t){tn=t,!Zt&&Ct&&ko()}function Ao(){Qo=!1,clearTimeout(si);let t=i("city-play");t.replaceChildren(R("play")),a(t,"Запустить смену лет")}function en(){ke=gt[At],Vo(ct,ke),document.querySelector("dialog[open]")||Le()}function ri(t){t.set("mode","3d"),t.set("camera",$o(ct.view)),ct.selected&&t.set("selected",String(ct.selected)),ct.layout!=="one"?t.set("view",ct.layout):t.delete("view"),ct.layout==="curtain"&&t.set("split",String(Math.round(ct.split*10)/10)),n("city-pins").hidden&&t.set("labels","0"),ct.night&&!i("city-night").hidden&&t.set("night","1")}function on(){clearTimeout(Jo),Jo=0,Zt&&(Zt.abort(),Zt=void 0,Xt.setAttribute("aria-busy","false"),ko())}function ee(){Ao(),Ct&&(on(),wo(),Vo(ct,gt[At]),ke=gt[At])}function Bn(){Ct=!1,jn?.abort(),jn=void 0,on(),Ao(),wo(),cancelAnimationFrame(xo),xo=0,clearTimeout(qn),Zo=!1,pe=void 0,Ft?.dispose(),Ft=void 0,_t.width=_t.height=1;for(let t of["dates","renderer","view","selected"])delete _t.dataset[t];n("city-pins").replaceChildren(),tn=!1,te()}function $n(t){for(let e of Xt.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))e.inert=!t}function Ae(t){let e=new URLSearchParams;ri(e),Bn(),$n(!1),Xt.setAttribute("aria-busy","false"),te(t,()=>{Vn(e)},!0)}function Ur(){Xt.hidden||(Mo++,Bn(),f(),Xt.hidden=!0,delete M.dataset.city)}function Or(){ee()}function me(){!Ct||xo||document.hidden||(xo=requestAnimationFrame(()=>{if(xo=0,Ft?.busy())return me();ai()}))}function ai(){if(!(!Ct||!Ft||!Wt||document.hidden))try{Ft.draw(ct,Zo),yr(ct,Ft),wr(ct,Wt,Ft,li),_t.dataset.renderer="WebGL2",_t.dataset.gardens=Ft.epochs.map(t=>t.gardens.join(" ")).join(","),_t.dataset.dates=Ft.epochs.map(t=>y[t.index]).join(","),_t.dataset.view=$o(ct.view),_t.dataset.selected=String(ct.selected)}catch{Ae("Браузер прервал отрисовку карты. Повторите попытку.")}}function nn(){Ct&&($t(ct.view)||(pe=void 0),Zo=!0,me(),clearTimeout(qn),qn=window.setTimeout(()=>{Zo=!1,me(),document.querySelector("dialog[open]")||Le()},145))}function Xn(t,e=!1){return!Wt||!Ft?!1:(pe=new Lr(Wt,Ft.epochs,Ft.layers),(e?pe.arrive(ct.view):pe.find(ct.view))?(ct.view.mode=t,mo(ct.view,Wt.meta),!0):(pe=void 0,!1))}function jr(t){if(!Ct)return;let e=ct.view;if(Zt||ko(),t==="map"||e.mode===t)wo(),vo(e);else if(t==="fly")e.distance=$t(e)?60:v(e.distance*.18,60,300),e.tilt=v(e.tilt,24,55),e.mode=t,Ze("Меняйте высоту стрелками справа или клавишами + и −.");else if($t(e))e.mode=t;else if(Xn(t,!0))Ze("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{Ze("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}_t.focus({preventScroll:!0}),nn()}function qr(t){if(!t||!Wt||!Ft)return;let e=Ft.epochs[ct.layout==="one"||At==="a"?0:1];t=mt(t,e.index)??t;let o=t*16,c=(Wt.forms.get(J(t)[0])?.radius??25)*Math.max(...e.positions.subarray(o+4,o+7)),m=_t.clientWidth/Math.max(1,_t.clientHeight)/(ct.layout==="side"?2:1);ct.view=mo({x:e.positions[o],y:e.positions[o+1],distance:v(c*3.25/Math.min(1,Math.max(.5,m)),55,1200),heading:-30,tilt:39,mode:"map"},Wt.meta),pe=void 0}function Gn(t={}){return{dates:{...gt},layout:ct.layout,active:At,selected:ct.selected,...t}}function Eo(t){return Gn({dates:{...gt,[At]:t}})}function Br(){if(Qo){if(gt[At]===S)return Ao();si=window.setTimeout(()=>{Ee(Eo(gt[At]+1))},725)}}async function Ee(t){let e=Ft;if(!e)return!1;on();let o=new AbortController;Zt=o;let{dates:s}=t,c=t.layout==="one"?[s[t.active]]:[s.a,s.b],m=e.epochs.length===c.length&&e.epochs.every((d,h)=>d.index===c[h]);Xt.setAttribute("aria-busy","true"),Ct&&!m&&te(`Загружаем ${c.map(d=>y[d]).join(" и ")}…`);try{m||await e.prepare(c,o.signal)}catch{if(Zt!==o||Ft!==e)return!1;if(o.abort(),Zt=void 0,Ao(),Xt.setAttribute("aria-busy","false"),!Ct)throw new Error("Initial terrain unavailable");return en(),te("Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",()=>{Ee(t)}),!1}if(Zt!==o||Ft!==e)return!1;Zt=void 0;try{let d=!Ct;fo(y[s.a],y[s.b],t.active),ct={...ct,active:t.active,layout:t.layout,selected:t.selected},t.focus?qr(t.selected):m||(pe=void 0);let h=!1;return $t(ct.view)&&!pe&&!Xn(ct.view.mode)&&(wo(),vo(ct.view),h=!0),Xt.setAttribute("aria-busy","false"),Ct=!0,d&&$n(!0),ko(),en(),ai(),Ct?(h&&Ze("Берег изменился. Камера поднялась над городом."),Br(),!0):!1}catch{return Ae("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function To(t,e=!1){if(!Ct)return;Ao(),on(),lo(),ke=v(t,0,S),Vo(ct,ke);let o=()=>{Ee(Eo(ke))};e?Jo=window.setTimeout(o,90):o()}function ci(t){ee(),fo(y[gt.a],y[gt.b],t),ct.active=t,en()}function li(t,e,o){!Ft||!Ct||(ci(o),t>=ro&&t<=ro+Os.length&&y[e]===2026?(i("city-places").click(),t===ro?(Un(),n("winter-notes").open=!0,n("winter-notes").scrollIntoView({block:"start"})):(Un(Us[t-ro-1][0]),n("winter-selection").querySelector("button").focus({preventScroll:!0}))):t>0&&Wt&&t<=Wt.meta.count?co(t,e):(ct.selected=0,Le(),me(),Ze("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function $r(t,e){if(!(!Ft||!Ct))try{let o=Ft.pick(t,e);o&&li(o.row,o.index,o.side)}catch{Ae("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Vn(t){let e=l.city;if(!e)return!1;let o=++Mo;Xt.hidden||Bn(),M.dataset.city="true",Xt.hidden=!1,Xt.setAttribute("aria-busy","true");let s=ni.find(A=>A===t.get("view"))??(t.has("compare")&&!t.has("mode")?"side":"one"),c=Number(t.get("split")??50),m=Number.isFinite(c)?v(c,0,100):50;ct={layout:s,active:At,split:m,night:t.get("night")==="1",selected:0,view:Dn(t.get("camera"),e,Pn(_t.clientWidth,_t.clientHeight))};let d=t.get("winter");y[gt[At]]===2026&&!t.has("camera")&&Object.hasOwn(l.december,d)&&(ct.view=Nn(d,s));let h=t.get("labels")!=="0";u(i("city-names"),h),n("city-pins").hidden=!h,n("city-seam").hidden=!0,n("city-stick").hidden=!0,Vo(ct,gt[At]),$n(!1),f({save:ri,stop:ee,choose:To,inspect:(A,x)=>Ee({...Eo(x),selected:A})}),te("Открываем 3D-карту Ярославля…",void 0,!0);let w=new AbortController;jn=w;try{if(!_t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1}))return Ae("3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."),!1;if(!window.isSecureContext||!crypto.subtle)return Ae("Откройте атлас через HTTPS, на localhost или из автономного файла."),!1;let A=performance.now(),x=0,T=0,q=N=>{x+=N;let K=Math.floor(x/1e6);o!==Mo||w.signal.aborted||K<=T||performance.now()-A<3500||(T=K,te(`Загружаем 3D-карту… Получено ${K} МБ`,void 0,!0))},z=Wt??await pr.load(w.signal,q);if(w.signal.aborted||o!==Mo)return!1;Wt=z,Ft=new Dr(_t,z,me,Nr);let P=Number(t.get("focus")??t.get("selected")),V=Number.isSafeInteger(P)&&P>0&&P<=e.count?P:0;return await Ee(Gn({selected:V,focus:t.has("focus")}))}catch{return o===Mo&&!w.signal.aborted&&(w.abort(),Ae(l.offline?"Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком.":"Не удалось загрузить 3D-карту. Проверьте подключение и нажмите «Повторить».")),!1}}function Xr(t,e){if(r){ee(),Ee({...Eo(e),selected:t,focus:!0});return}let o={...gt,[At]:e};fo(y[o.a],y[o.b],At),Vn(new URLSearchParams({focus:String(t)}))}function Gr(){if(!l.city)return;i("city-guide").onclick=()=>Je("city-help"),i("city-search").onclick=()=>Fs(),i("city-dates").onclick=ks,i("city-prev").onclick=()=>To(ke-1),i("city-next").onclick=()=>To(ke+1),i("city-night").onclick=()=>{Ct&&(ee(),ct.night=!ct.night,en(),me(),ct.night&&Ze("Ночной вид условный. Фонари показаны на отдельных участках центра."))},i("city-names").onclick=()=>{let e=n("city-pins");e.hidden=!e.hidden,u(i("city-names"),!e.hidden),Le(),me()};for(let e of["a","b"])i(`city-${e}`).onclick=()=>{ct.layout==="one"?ks():ci(e)};for(let e of ni)i(`city-${e}`).onclick=()=>{ee(),Ee(Gn({layout:e}))};let t=p("city-year");t.oninput=()=>To(t.valueAsNumber,!0),t.onchange=()=>{Jo&&To(t.valueAsNumber)},i("city-play").onclick=()=>{if(Qo)return ee();ee(),Qo=!0;let e=i("city-play");e.replaceChildren(R("pause")),a(e,"Приостановить смену лет"),Ee(Eo(gt[At]===S?0:gt[At]+1))},gr((e,o=!1)=>{ct.view=e,ct.selected=0,o&&!Xn("walk")&&vo(ct.view),nn()},e=>{ct.split=e,nn()}),wo=mr(_t,{current:()=>Ft&&Ct?{renderer:Ft,display:ct,streets:pe}:void 0,move:nn,travel:jr,exit:Or,pick:$r}),_t.addEventListener("webglcontextlost",e=>{e.preventDefault(),Xt.hidden||Ae("Графическая память недоступна. После восстановления нажмите «Повторить».")}),_t.addEventListener("webglcontextrestored",()=>{!Xt.hidden&&!Ct&&Ae("Графика восстановлена. Сейчас можно открыть карту снова.")}),window.addEventListener("resize",me),document.addEventListener("visibilitychange",()=>{r&&(document.hidden?ee():me())})}function Vr(){let t=n("download");t.download="yaroslavl-centre.json.gz",t.href=D("centre.json.gz"),C(n("bibliography"),Object.keys(l.sources));for(let e of document.querySelectorAll("dialog")){let o=e.querySelector(".close");o&&(o.onclick=()=>e.close()),e.addEventListener("click",s=>{if(s.target!==e)return;let c=e.getBoundingClientRect();(s.clientX<c.left||s.clientX>c.right||s.clientY<c.top||s.clientY>c.bottom)&&e.close()})}}var Hn=0,fi=Promise.resolve();async function hi(t){let e=++Hn;r?.stop(),lo();let o=document.querySelectorAll("dialog[open]");if(o.length&&(fi=Promise.all(Array.from(o,T=>new Promise(q=>{T.addEventListener("close",()=>q(),{once:!0}),T.close()})))),await fi,e!==Hn)return;let s=new URLSearchParams(t);Ur();let[c,m]=(s.get("compare")??"1010,2026").split(",").map(Number);fo(c,m,s.get("active")==="a"?"a":"b");let d=s.get("garden"),h=Number(s.get("year"));if(!s.has("year")&&Object.hasOwn(l.december,s.get("winter"))&&(h=2026),d&&Object.hasOwn(l.landscape,d)){let[T,q]=l.landscape[d];(!y.includes(h)||h<T||h>=q)&&(h=y.find(z=>T<=z&&z<q)),s.set("camera",l.gardenFocus[d].camera.join(","))}y.includes(h)&&fo(At==="a"?h:y[gt.a],At==="b"?h:y[gt.b],At);let w=Vn(s);if(t==="roadmap"){Je("city-help");let T=n("roadmap");return T.open=!0,T.querySelector("summary").focus(),T.scrollIntoView(),w}if(!await w||e!==Hn)return;let A=s.get("object")??t,x=Object.hasOwn(l.sites,A)?l.sites[A].row:Number(A);Object.hasOwn(l.essays,A)?await bs(A):Number.isInteger(x)&&x>0&&x<=l.city.count&&await co(x,y.includes(h)?U(h):gt[At],!y.includes(h))}function Hr(){er(),cr(),tr(Xr),Gr(),Vr(),window.addEventListener("hashchange",t=>{hi(new URL(t.newURL).hash.slice(1))}),hi(location.hash.slice(1))}Hr()})();})();
