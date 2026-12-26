"use strict";(()=>{var pn=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function Ze(g,A){let f=Math.imul(g+141,374761393)^Math.imul(A+735,668265263);return f=Math.imul(f^f>>>13,1274126177),((f^f>>>16)>>>0)/4294967296}var $t=(g,A,f)=>g+(A-g)*f,un=g=>g-Math.floor(g),co=g=>Math.max(0,Math.min(1,g));function rt(g){let A=co(g);return A*A*(3-2*A)}function Oe(g,A,f,p=f){let b=g*f,E=A*p,S=Math.floor(b),D=Math.floor(E),C=S&f-1,N=D&p-1,T=S+1&f-1,M=D+1&p-1,u=rt(b-S),w=rt(E-D);return $t($t(Ze(C,N),Ze(T,N),u),$t(Ze(C,M),Ze(T,M),u),w)-.5}var lo=Math.PI*2;function fo(g,A,f){let p=Oe(A,f,4),b=Oe(A,f,32),E=Oe(A,f,128),S=Oe(A,f,256),D=Math.max(0,-E-.17)*3,C=.13*E+.12*S-.15*D,N=1+C+.1*b,T=7e-4*E+6e-4*S,M;if(g==="brick"||g==="paving"){let u=g==="paving",w=u?18:16,O=u?12:8,I=f*w+(u?.11:.026)*b,U=Math.floor(I),W=(U+w)%w,j=A*O+W%2*.5+(u?.47:.09)*Ze(W,0)+(u?.12:.025)*b,Q=Ze((Math.floor(j)+O)%O,W),de=Math.abs(un(j)-.5),he=Math.abs(un(I)-.5),me=Math.min((.5-de)*(u?1.5:3.1),.5-he)-.054*D,be=rt((me-.014)/(u?.15:.083)),we=(.5-de*de-he*he)*be;T+=(u?.011:.0045)*be+(u?.014:.002)*we+.0017*b,N*=$t(u?.61:1.26,.98+.32*(Q-.5)+.1*p,be),M=$t(.94,u?.59:.77,be)+.13*E}else if(g==="timber"){let u=Math.floor(f*8),w=un(f*8),O=un(A+Ze(u,8))-.5,I=w-.26-.48*Ze(u,2),U=Math.exp(-O*O*790-I*I*29),W=Oe(A,f,4,16)+U*I*2.7,j=f+.012*W,Q=Oe(A,j,8,128),de=Math.sin(lo*(j*64+.46*Oe(A,j,4,32))),he=rt((Oe(A,j,8,256)-.25)*6),me=rt(Math.min(w,1-w)*12);T+=.004*me+.009*Math.sin(Math.PI*w)+.0016*Q-.001*he-.002*U,N=(.97+.25*(Ze(u,3)-.5)+.24*Q+.054*de-.26*he-.19*U+.4*C)*(.56+.44*me),M=.73+.1*Q+.16*he}else if(g==="plaster"){let u=Oe(A,f,8)+.53*b+.2*E,w=rt((-u-.31)*7);T+=.0013*b+.002*p-.0013*w,N=1+.63*C+.08*u+.065*p-.105*w,M=.82+.08*b+.09*w}else if(g==="stone"){let u=Oe(A+.043*b,f+.04*p,8,16),w=rt((.048-Math.abs(u+.12))*20);T+=.0023*b+.002*u-.0013*D,N+=.21*u+.12*p-.08*w-.09*D,M=.72+.21*b+.14*D}else{let u=Oe(A,f,64),w=rt((u+.27*E-.17)*5);T+=.006*b+.002*u+.005*w,N+=.25*b+.25*p+.21*u+.14*w-.11*D,M=.91-.24*w+.07*b}return[N,T,M]}async function Vi(g,A){let f=performance.now(),p=g*g,b=new Uint8ClampedArray(p*pn.length*4),E=new Float32Array(p);for(let[S,[D,C,N]]of pn.entries()){let T=S*p;for(let M=0;M<p;M++){(M&2047)===0&&(A?.throwIfAborted(),performance.now()-f>6&&(await(globalThis.scheduler?.yield?.()??new Promise(I=>setTimeout(I,0))),f=performance.now()));let[u,w,O]=fo(D,(M%g+.5)/g,(Math.floor(M/g)+.5)/g);E[M]=w,b[4*(T+M)]=u*127.5,b[4*(T+M)+3]=O*255}for(let M=0;M<p;M++){let u=M%g,w=E[u+1===g?M+1-g:M+1]-E[u?M-1:M+g-1],O=E[(M+g)%p]-E[(M+p-g)%p];b[4*(T+M)+1]=128+w*g*63.5/C,b[4*(T+M)+2]=128+O*g*63.5/N}}return new Uint8Array(b.buffer)}function ho(g,A,f){let p=A?128:256,b=g.createTexture(),E=g.TEXTURE_2D_ARRAY;g.activeTexture(g.TEXTURE7),g.bindTexture(E,b),g.texImage3D(E,0,g.RGBA8,p,p,pn.length,0,g.RGBA,g.UNSIGNED_BYTE,f),g.generateMipmap(E),g.texParameteri(E,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR),g.texParameteri(E,g.TEXTURE_MAG_FILTER,g.LINEAR);let S=g.getExtension("EXT_texture_filter_anisotropic");return S&&!A&&g.texParameterf(E,S.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),b}function uo(g){function A(f){return Object.entries(g).filter(([,b])=>b===f).map(([b])=>"rgb=="+Number.parseInt(b.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${A("plaster")}))return 2;
 if(k==0&&(${A("stone")}))return 3;
 return -1;
}`}var Xn=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${pn.map(([,g,A])=>"vec2("+g+","+A+")").join(",")});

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
`;function Gi(g,A,f,p,b,E){let{objectVertex:S,objectFragment:D,landVertex:C,landFragment:N}=f,T=O=>O.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),M=T(S).replace("// HISTORICAL_CLASSIFIER",uo(p)),u={};for(let[O,I,U]of[["objects",M,D],["land",C,N]])u[O]=new A(g,I,T(U));let w=ho(g,b,E);return{...u,bind(O,I){g.uniform1i(O.at("moving"),Number(I)),g.activeTexture(g.TEXTURE7),g.bindTexture(g.TEXTURE_2D_ARRAY,w),g.uniform1i(O.at("finishes"),7),g.uniform1f(O.at("detailRange"),b?45:100)},dispose(){g.deleteTexture(w);for(let O of Object.values(u))g.deleteProgram(O.program)}}}function Wi(g,A,f){let p=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(g),b=setTimeout(A,p?24e4:3e4),E;return p&&(E=setTimeout(A,6e4)),{received(S){!p||S<=0||(clearTimeout(E),E=setTimeout(A,3e4),f?.(S))},close(){clearTimeout(E),clearTimeout(b)}}}var Ki=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function Ji(g){return Ki.has(g)}function Qi(g,A,f){for(let p=1;p*16<g.length;p++){let b=p*16;if(g[b+11]>2026||g[b+15]<=2026)continue;let E=g[b],S=g[b+1];if(E<-300||E>400||S<-150||S>350)continue;let D=A(p)[0];if(!(D!=="auto"&&!Ki.has(D)))for(let[C,N,T,M,u,w]of f){let O=E-C,I=S-N;if(Math.abs(O*T+I*M)<=u&&Math.abs(I*T-O*M)<=w){g[b+11]=g[b+15];break}}}}function et(g){if(!g)throw new Error("Invalid December 2026 geometry")}function Zi(g){let A=new DataView(g).getUint32(0,!0),f=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(g,4,A)));et(f.format==="YDW1"&&f.year===2026);for(let[S,D]of[[f.clearings,6],[f.barriers,5],[f.pools,5]])et(S.length>0&&S.every(C=>C.length===D&&C.every(Number.isFinite)));et(f.roads.length>0&&f.roads.every(S=>S.length===4&&S.every(Number.isFinite)));let p=4+Math.ceil(A/4)*4;function b(S){et(Number.isSafeInteger(S)&&S>=0&&p+S<=g.byteLength);let D=new Uint8Array(g,p,S);return p+=S,D}let E=f.models.map(([S,D,C,N,T])=>{et(D>0&&C>0&&C%3===0&&T>0&&[D,C,N,T].every(Number.isInteger));let M=b(D*16),u=b(C*4),w=b(N*20),O=b(T*24),I=new Uint32Array(g,u.byteOffset,C);return et(I.every(U=>U<D)),{name:S,vertices:M,indices:u,lights:w,poses:O,count:T}});return et(p===g.byteLength),{...f,models:E}}function es(g,A,f){let{vertices:p,indices:b}=g.models.find(M=>M.name==="linden"),E=new Float32Array(p.buffer,p.byteOffset,p.length/4),S=new Uint32Array(b.buffer,b.byteOffset,b.length/4),D=new Float32Array(S.length*4),C=new Uint8Array(D.buffer),N=0;for(let M=2;M<E.length;M+=4)N=Math.max(N,E[M]);let T=0;for(let M=0;M<S.length;M+=3){let u=4*S[M],w=4*S[M+1],O=4*S[M+2];if(f){let I=E[w]-E[u],U=E[w+1]-E[u+1],W=E[w+2]-E[u+2],j=E[O]-E[u],Q=E[O+1]-E[u+1],de=E[O+2]-E[u+2];if(Math.hypot(U*de-W*Q,W*j-I*de,I*Q-U*j)<.095)continue}for(let I of[u,w,O]){for(let U=0;U<3;U++)D[T+U]=E[I+U]*A/N;C.set([89,68,61,10],4*(T+3)),T+=4}}return D.subarray(0,T)}var qt=[-320,-192,768,576],Xt=[-2560,-1728,4608,4608];function Yi(g,A,f,p){let b=p?qt:Xt,E=p?2:1/3,S=document.createElement("canvas");S.width=b[2]*E,S.height=b[3]*E;let D=S.getContext("2d");D.fillStyle="#000",D.fillRect(0,0,S.width,S.height),D.setTransform(E,0,0,E,-b[0]*E,-b[1]*E),D.globalCompositeOperation="lighter";for(let[N,T,M,u,w]of A){let O=D.createRadialGradient(N,T,0,N,T,M),I=(u&16777215).toString(16).padStart(6,"0");for(let[U,W]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])O.addColorStop(U,"#"+I+Math.round(w*W*255).toString(16).padStart(2,"0"));D.fillStyle=O,D.fillRect(N-M,T-M,2*M,2*M)}if(p){D.globalCompositeOperation="destination-out";let N={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,linden:.64,digits:1.42};for(let{name:T,poses:M}of p){let u=N[T];if(!u)continue;let w=new Float32Array(M.buffer,M.byteOffset,M.byteLength/4);for(let O=0;O<w.length;O+=6){let I=w[O+5]*u;D.save(),D.translate(w[O],w[O+1]),D.rotate(T==="digits"?Math.atan2(w[O+4],w[O+3])+Math.PI/2:-.43),T==="digits"?D.scale(3.9,.83):u<1.3&&(D.scale(1.7,.89),D.translate(I*.56,0));let U=I*1.52,W=D.createRadialGradient(0,0,0,0,0,U);W.addColorStop(0,"rgba(0,0,0,.68)"),W.addColorStop(.43,"rgba(0,0,0,.40)"),W.addColorStop(1,"rgba(0,0,0,0)"),D.fillStyle=W,D.fillRect(-U,-U,U*2,U*2),D.restore()}}}let C=f(g,S);return S.width=S.height=1,C}var vn=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${qt[0]}.,${qt[1]}.))/vec2(${qt[2]}.,${qt[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${Xt[0]}.,${Xt[1]}.))/vec2(${Xt[2]}.,${Xt[3]}.);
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
`,po=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,mo=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,vo=`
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
`,yo=`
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
`,bo=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,Hn=16711680,mn=class{buffers=[];arrays=[];batches=[];constructor(A,f,{Pipeline:p,header:b,lens:E,air:S,paint:D}){this.gl=A;let C=b+E+po;try{this.map=Yi(A,f.pools,D,f.models);let N=new ArrayBuffer(f.roads.length*20),T=new Uint8Array(N),M=new Float32Array(N),u=f.roads.map(([w,O,I,U],W)=>{M.set([w,O,I+4.4,-8*U],W*5);let j=W%9===1;return T.set(j?[184,216,255,190]:[255,192,116,206],W*20+16),[w,O,18+U*13,j?12641023:16763796,.41*U]});this.roads=Yi(A,u,D),this.roadPoints=this.array(T,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=f.roads.length,A.bindVertexArray(null),this.solid=new p(A,C+mo,b+E+S+vn+vo),this.stars=new p(A,C+yo,b+bo);for(let w of f.models){let{name:O,count:I,vertices:U,indices:W,lights:j,poses:Q}=w,de=this.buffer(Q),he=this.array(U,de,!1);this.buffer(W,A.ELEMENT_ARRAY_BUFFER);let me=j.length?this.array(j,de,!0):null,be=new Float32Array(U.buffer,U.byteOffset,U.length/4),we=0;for(let Se=0;Se<be.length;Se+=4)we=Math.max(we,Math.hypot(be[Se],be[Se+1],be[Se+2]));this.batches.push({name:O,count:I,radius:we,instances:de,poses:new Float32Array(Q.buffer,Q.byteOffset,Q.length/4),visible:new Float32Array(I*6),mesh:he,points:me,faces:W.length/4,bulbs:j.length/20}),A.bindVertexArray(null)}}catch(N){throw this.dispose(),N}}buffer(A,f=this.gl.ARRAY_BUFFER){let p=this.gl,b=p.createBuffer();return et(b),this.buffers.push(b),p.bindBuffer(f,b),p.bufferData(f,A,p.STATIC_DRAW),b}array(A,f,p){let b=this.gl,E=b.createVertexArray();et(E),this.arrays.push(E),b.bindVertexArray(E),this.buffer(A);let S=(D,C,N,T,M)=>{b.enableVertexAttribArray(D),b.vertexAttribPointer(D,C,N,!1,T,M)};return S(0,3,b.FLOAT,p?20:16,0),S(1,4,b.UNSIGNED_BYTE,p?20:16,p?16:12),p&&S(4,1,b.FLOAT,20,12),b.bindBuffer(b.ARRAY_BUFFER,f),S(2,3,b.FLOAT,24,0),S(3,3,b.FLOAT,24,12),b.vertexAttribDivisor(2,1),b.vertexAttribDivisor(3,1),E}cull(A,f,p){let b=this.gl,E=b.drawingBufferHeight/(2*A.vertical);for(let S of this.batches){let{poses:D,visible:C,radius:N}=S,T=0;for(let M=0;M<D.length;M+=6){let u=(N+1)*D[M+5],w=f(A,D[M],D[M+1],D[M+2],u);!Number.isFinite(w)||u*E/w<(p?2.2:.67)||(C.set(D.subarray(M,M+6),T),T+=6)}S.count=T/6,T&&(b.bindBuffer(b.ARRAY_BUFFER,S.instances),b.bufferSubData(b.ARRAY_BUFFER,0,C,0,T))}}draw(A,f,p,b){let{gl:E,solid:S,stars:D}=this;f||this.cull(A,p,b),S.use(A,[0,0,0],1),S.sampler("lamps",5,this.map),S.sampler("streets",6,this.roads),E.uniform1i(S.at("december"),1),E.uniform1i(S.at("picking"),Number(f));for(let C of this.batches)C.count&&(E.uniform1i(S.at("rink"),+(C.name==="ice")),E.uniform1i(S.at("feature"),Hn),E.bindVertexArray(C.mesh),E.drawElementsInstanced(E.TRIANGLES,C.faces,E.UNSIGNED_INT,0,C.count));if(!f){D.use(A,[0,0,0],1),E.uniform1f(D.at("height"),E.drawingBufferHeight),E.depthMask(!1),E.enable(E.BLEND),E.blendFunc(E.ONE,E.ONE);for(let C of this.batches)C.count&&C.points&&(E.bindVertexArray(C.points),E.drawArraysInstanced(E.POINTS,0,C.bulbs,C.count));A.eye[2]>52&&(E.bindVertexArray(this.roadPoints),E.drawArraysInstanced(E.POINTS,0,this.roadCount,1)),E.disable(E.BLEND),E.depthMask(!0)}E.bindVertexArray(null)}dispose(){let A=this.gl;for(let f of this.arrays)A.deleteVertexArray(f);for(let f of this.buffers)A.deleteBuffer(f);this.map&&A.deleteTexture(this.map),this.roads&&A.deleteTexture(this.roads),this.solid&&A.deleteProgram(this.solid.program),this.stars&&A.deleteProgram(this.stars.program)}};var bn=[628,-492,316,440],at=2,ts=g=>Math.max(0,Math.min(1,g));function Vn([g,A,f,p]){let b=document.createElement("canvas");b.width=f*at,b.height=p*at;let E=b.getContext("2d",{willReadFrequently:!0});return E.setTransform(at,0,0,at,-g*at,-A*at),E.lineJoin=E.lineCap="round",E}function ns(g,A,f){let p=Vn(f);return p.drawImage(g,...A.origin,...A.grid.map(b=>(b-1)*A.cell)),p.getImageData(0,0,p.canvas.width,p.canvas.height).data}function is(g,A,f,p,b,E){let[S,D,C,N]=E,T=Vn(E),M=Vn(E),{plan:u,forms:w,meta:O}=g,I=A.positions;function U(ne){T.beginPath();for(let[G,ve]of ne)T.lineTo(G,ve)}let W={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let ne of A.gardens)for(let[G,ve]of u.gardens[ne].plots)U(ve),T.fillStyle=W[G]?`rgb(${W[G]},0,0)`:"blue",T.fill();for(let ne of A.gardens)for(let[,G,ve]of u.gardens[ne].ways)U(ve),T.globalCompositeOperation="destination-over",T.strokeStyle="lime",T.lineWidth=G+2.6,T.stroke(),T.globalCompositeOperation="source-over",T.strokeStyle="blue",T.lineWidth=G+.5,T.stroke();let j=new Map;for(let ne=1;ne<=O.count;ne++){let G=ne*16;if(f<I[G+11]||f>=I[G+15])continue;let ve=I[G],ke=I[G+1],Me=p(ne),ue=Me[0],Ne=w.get(ue);if(!Ne||Me[6]==="navigation"||ue==="reed")continue;let K=Ne.radius*Math.max(I[G+4],I[G+5])+6;if(ve+K<S||ve-K>S+C||ke+K<D||ke-K>D+N)continue;if(["tree","garden","grove","avenue"].includes(Me[6])||["garden-lime","orchard-apple","garden-spruce"].includes(ue)){let ce=Math.max(.35,I[G+4]*.24);M.fillStyle="rgba(0,255,0,.62)",M.beginPath(),M.arc(ve,ke,3+ce,0,7),M.fill(),T.fillStyle="blue",T.beginPath(),T.arc(ve,ke,ce,0,7),T.fill();continue}if(!j.has(ue)){let ce=1/0,pe=1/0,Ae=-1/0,ct=-1/0,Ce=Ne.data;for(let Ge=0;Ge<Ce.length;Ge+=4)ce=Math.min(ce,Ce[Ge]),pe=Math.min(pe,Ce[Ge+1]),Ae=Math.max(Ae,Ce[Ge]),ct=Math.max(ct,Ce[Ge+1]);j.set(ue,[ce,pe,Ae-ce,ct-pe])}let[Ue,Te,X,Ve]=j.get(ue);if(X*I[G+4]>80||Ve*I[G+5]>80){T.save(),T.translate(ve,ke),T.rotate(I[G+3]),T.fillStyle=T.strokeStyle="blue",T.lineWidth=.6;let ce=Ne.data;for(let pe=0;pe<ce.length;pe+=12){T.beginPath();for(let Ae=pe;Ae<pe+12;Ae+=4)T.lineTo(ce[Ae]*I[G+4],ce[Ae+1]*I[G+5]);T.closePath(),T.fill(),T.stroke()}T.restore();continue}let ze=(ce,pe,Ae)=>{ce.save(),ce.translate(ve,ke),ce.rotate(I[G+3]),ce.fillStyle=Ae,ce.fillRect(Ue*I[G+4]-pe,Te*I[G+5]-pe,X*I[G+4]+2*pe,Ve*I[G+5]+2*pe),ce.restore()};T.globalCompositeOperation="destination-over",ze(T,1.1,"lime"),T.globalCompositeOperation="source-over",ze(T,.28,"blue");let tt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[ue];tt&&ze(M,5,`rgb(${tt},0,0)`)}let Q=T.canvas.width,de=T.canvas.height,he=T.getImageData(0,0,Q,de).data,me=M.getImageData(0,0,Q,de).data,[be,we]=A.covers.map(ne=>b.get(ne)),Se=ne=>be[ne]+(we[ne]-be[ne])*A.blend;return(ne,G)=>{let ve=Math.floor((ne-S)*at),ke=Math.floor((G-D)*at);if(ve<0||ve>=Q||ke<0||ke>=de)return;let Me=4*(ve+ke*Q);if(he[Me+2])return;let ue=A.surface.level(ne,G);if(ue<.28)return;let Ne=ts(1-ue/3),K=me[Me+1]/255,Ue=me[Me]/255,Te=he[Me],X=he[Me+1]/255,Ve=Se(Me+1)-Se(Me);if(!Te&&(Ve<4||Se(Me)>145))return;let ze=.5+.24*Math.sin(.63*ne+.26*G+Math.sin(G))+.17*Math.sin(1.43*G-.76*ne)+.09*Math.cos(3*ne+G),ce=Ue?"waste":Te===120?"lawn":Te===40||Te===80?"garden":Te||X?"yard":Ne>.1?"bank":"meadow",[pe,Ae,ct]=go[ce],Ce=ct*(.18+.82*ze)*(1-.55*K)*(1-.77*X)*(1-.94*Ue)*(Te?1:ts(Ve/14));return{type:ce,density:Ce,wet:Ne,wear:X,shade:K,disturbed:Ue,low:pe,high:Ae,patch:ze}}}var go={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function ss(g,A,f){let p=Math.imul(g,73856093)^Math.imul(A,19349663)^Math.imul(f,83492791);return p=Math.imul(p^p>>>16,2146121005),p=Math.imul(p^p>>>15,2221713035),((p^p>>>16)>>>0)/4294967296}function wo({grid:g,origin:A,cell:f},p,b,E){let S=(b-A[0])/f,D=(E-A[1])/f,C=Math.floor(S)+g[0]*Math.floor(D),N=S%1,T=D%1,M=u=>Math.max(0,p[C+u]);return M(0)*(1-Math.max(N,T))+M(g[0]+1)*Math.min(N,T)+M(N>T?1:g[0])*Math.abs(N-T)}var xo=`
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
}`,Ao=`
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
}`;function Mo(){let g=document.createElement("canvas");g.width=g.height=64;let A=g.getContext("2d");for(let f=0;f<11;f++){let p=4+f*5.5,b=ss(f,1,7)*29;A.beginPath(),A.moveTo(20+f*2,64),A.quadraticCurveTo(p,30,p,b),A.quadraticCurveTo(p+3,30,26+f*2,64),A.fill()}return g}var Ee=8,yn=class{tiles=new Map;constructor(A,f,p,b,E,S){this.gl=A,this.program=f,this.habitat=b,this.meta=E,this.surface=S,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=p(A,Mo())}tile(A,f){let p=A+","+f;if(this.tiles.has(p))return this.tiles.get(p);let b=this.gl,E=[],S=0,D=this.mobile?8:18;for(let M=0;M<D;M++){for(let u=0;u<Ee*Ee;u++){let w=A*Ee+u%Ee,O=f*Ee+Math.floor(u/Ee),I=we=>ss(w,O,M*7+we),U=w+I(1),W=O+I(2),j=this.habitat(U,W);if(!j||I(3)>=j.density)continue;let Q=wo(this.meta,this.surface.values,U,W);if(Q<.22)continue;let de=j.type==="meadow"||j.type==="bank"||j.type==="waste",he=I(4),me=j.type==="bank"&&he<.55?7:de&&he<.018?6:de&&he<.16?5:he>.86?4:Math.floor(I(5)*4),be=j.low+(j.high-j.low)*(.54*j.patch+.46*I(6));E.push(U,W,Q-.012,be,I(0),me,j.wet,j.disturbed)}M===(this.mobile?1:3)&&(S=E.length/8)}let C=b.createVertexArray(),N=b.createBuffer();b.bindVertexArray(C),b.bindBuffer(b.ARRAY_BUFFER,N),b.bufferData(b.ARRAY_BUFFER,new Float32Array(E),b.STATIC_DRAW);for(let M=0;M<2;M++)b.enableVertexAttribArray(M),b.vertexAttribPointer(M,4,b.FLOAT,!1,32,M*16),b.vertexAttribDivisor(M,1);let T={vao:C,buffer:N,middle:S,count:E.length/8,tx:A,ty:f};return this.tiles.set(p,T),T}draw(A,f){let p=this.gl,b=this.program,[E,S]=this.ranges;b.use(A,f.centre,f.span),b.sampler("shade",3,f.shadows.depth),b.sampler("blades",5,this.card),p.uniform1f(b.at("time"),performance.now()*.001),p.uniform2fv(b.at("ranges"),this.ranges);let[D,C]=A.eye,N=(M,u)=>Math.hypot((M+.5)*Ee-D,(u+.5)*Ee-C);for(let[M,u]of this.tiles)N(u.tx,u.ty)>S+18&&this.drop(M,u);let T=!1;for(let M=Math.floor((D-S)/Ee);M<=Math.floor((D+S)/Ee);M++)for(let u=Math.floor((C-S)/Ee);u<=Math.floor((C+S)/Ee);u++){let w=N(M,u);if(w>S+6)continue;let O=(M+.5)*Ee-D,I=(u+.5)*Ee-C,U=Math.abs(O*A.right[0]+I*A.right[1]),W=O*A.forward[0]+I*A.forward[1];if(Math.abs(A.forward[2])<.5&&U>A.horizontal*(W+12)+7)continue;let j=this.tile(M,u);j.count&&(p.bindVertexArray(j.vao),w<E+6&&(p.uniform1i(b.at("card"),0),p.drawArraysInstanced(p.TRIANGLES,0,this.mobile?108:180,j.count),T=!0),w>E*.68-6&&j.middle&&(p.uniform1i(b.at("card"),1),p.drawArraysInstanced(p.TRIANGLES,0,6,j.middle)))}return p.bindVertexArray(null),T}drop(A,f){this.gl.deleteBuffer(f.buffer),this.gl.deleteVertexArray(f.vao),this.tiles.delete(A)}dispose(){for(let[A,f]of this.tiles)this.drop(A,f);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function os(g,A,f,p,b){return new g(A,f+p+b+xo,f+Ao)}(()=>{var g;function A(e){g=e}function f(e){let t=document.getElementById(e);if(!t)throw new Error(`Missing element ${e}`);return t}var p=e=>f(e),b=e=>f(e),E=e=>f(e),S=e=>f(e),D=document.documentElement,C=(e,t,n)=>Math.max(t,Math.min(e,n)),N=e=>e.toLocaleString("ru-RU",{maximumFractionDigits:1}),T=(e,t)=>e.setAttribute("aria-pressed",String(t)),M=(e,t)=>{e.setAttribute("aria-label",t),e.title=t},u=JSON.parse(f("edition").textContent??""),w=u.calendar,O=w.length-1;function I(e,t,n){let i=document.createElement(e);return t!==void 0&&(i.textContent=t),n&&(i.className=n),i}function U(e){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("aria-hidden","true");let n=document.createElementNS(t.namespaceURI,"use");return n.setAttribute("href",`#i-${e}`),t.append(n),t}function W(e,t,n){let i=I("a",t);i.href=n,i.target="_blank",i.rel="noopener noreferrer",e.append(i)}function j(e,t){e.replaceChildren();for(let n of new Set(t)){let[i,s]=u.sources[n];W(e,i,s)}}function Q(e){let t=0;for(let n=1;n<w.length;n++)Math.abs(w[n]-e)<Math.abs(w[t]-e)&&(t=n);return t}function de(e,t){e.max=String(O),e.value=String(t),e.setAttribute("aria-valuetext",`${String(w[t])} год`),e.style.setProperty("--fill",`${100*t/O}%`)}function he(e,t){return`data:${t};base64,${f(`asset-${e}`).textContent}`}function me(e){if(!Object.hasOwn(u.assets,e))throw new Error("Unknown asset");return u.offline?he(e,e.endsWith(".webp")?"image/webp":e.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${u.path+e}?v=${u.assets[e].slice(0,16)}`}var be=e=>me(`model-${e}.webp`);function we(e){let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n.buffer}var Se=1024*1024;function ne(e){if(!e)throw new Error("Damaged or missing asset")}async function G(e,t,n,i){let s=e.getReader(),o=[],r=0;try{for(;;){n.throwIfAborted();let{value:c,done:l}=await s.read();if(l)break;r+=c.byteLength,ne(r<=t),i?.(c.byteLength),o.push(c)}}finally{await s.cancel()}let a=new Uint8Array(r),d=0;for(let c of o)a.set(c,d),d+=c.byteLength;return a.buffer}async function ve(e,t,n){t.throwIfAborted(),ne(Object.hasOwn(u.assets,e));let i=8*Se,s;if(u.offline){let a=f(`asset-${e}`).textContent;ne(a&&a.length<=i*4/3),s=we(a)}else{let a=await fetch(me(e),{signal:t});ne(a.ok&&a.body),s=await G(a.body,i,t,n)}let o=await crypto.subtle.digest("SHA-256",s);if(ne(Array.from(new Uint8Array(o),a=>a.toString(16).padStart(2,"0")).join("")===u.assets[e]),t.throwIfAborted(),e.endsWith(".webp"))return s;let r=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return G(r,20*Se,t)}async function ke(e,t,n,i){n?.throwIfAborted();let s=new AbortController,o=()=>s.abort();n?.addEventListener("abort",o,{once:!0});let r=Wi(t&&!u.offline?e:"",o,i);try{if(t)return await ve(e,s.signal,r.received);let a;if(u.offline)a=new Blob([we(f(`asset-${e}`).textContent??"")]).stream();else{let d=await fetch(me(e),{signal:s.signal});if(!d.ok||!d.body)throw new Error("Unavailable resource");a=d.body}return await new Response(a.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}finally{r.close(),n?.removeEventListener("abort",o)}}function Me(e,t){return ke(e,!0,t)}function ue(e,t,n){let i=e==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(e),s=!!(u.city&&i&&crypto.subtle);return ke(e,s,t,n)}async function Ne(e){let t=await ue(e);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t))}var K,Ue;function Te(){return Ue||(Ue=Ne("profiles.bin").then(e=>{if(e.objects.length!==u.count+1)throw new Error("Inconsistent index");for(let[t,n]of Object.entries(u.sites))if(e.objects[n.row]?.[0]!==t)throw new Error("Inconsistent object");for(let[t,n]of Object.entries(e.redirects))if(!e.objects[Number(t)]||!e.objects[n]||e.redirects[n])throw new Error("Inconsistent replacement");return K=e,e}).catch(e=>{throw Ue=void 0,e})),Ue}function X(e){let t=K.objects[e];if(!t)throw new Error("Unknown object");return t}function Ve(e){let t=X(e)[7];return t?K.groups[t]:[e]}function ze(e,t){let n=X(e),i=K.gaps[e];return n[1]<=t&&t<n[2]&&!(i&&i[0]<=t&&t<i[1])}function tt(e,t){if(!e)return;let n=w[t];return Ve(K.redirects[e]??e).find(i=>ze(i,n))}function ce(e,t){if(!u.city||u.count+e.length!==u.city.count)throw new Error("Unregistered city extension");if(K.objects.length!==u.city.count+1){if(K.objects.length!==u.count+1||Object.keys(t).some(n=>Object.hasOwn(K.houses,n)))throw new Error("Conflicting city extension");K={...K,objects:K.objects.concat(e),houses:{...K.houses,...t}}}}function pe(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let n=t.getUint32(4,!0),i=[8,12,16].map(d=>t.getFloat32(d,!0)),s=[20,24,28].map(d=>t.getFloat32(d,!0));if(![...i,...s].every(Number.isFinite)||Math.min(...s)<=0)throw new Error("Model dimensions");let o=(e.byteLength-32-8*n)/6;if(o<=0||o>12e5||o%3!==0||n<1||n>256)throw new Error("Model size");let r=[],a=32;for(let d=0;d<n;d++){let c=t.getUint32(a,!0);if(c===0||c%3!==0||a+8+c*6>e.byteLength)throw new Error("Material size");let l=t.getUint32(a+4,!0);r.push({rgbm:l,points:new Uint16Array(e,a+8,c*3)}),a+=8+c*6}if(a!==e.byteLength)throw new Error("Model length");return{count:o,origin:i,size:s,parts:r}}function Ae(e,t){let{count:n,size:i,parts:s}=pe(e),o=Math.max(...i),r=new Float32Array(7*(n+6)),a=0;for(let{rgbm:d,points:c}of s)for(let l=0;l<c.length;l+=3){for(let h=0;h<3;h++)r[a++]=(c[l+h]/32767.5-1)*i[h]/o;for(let h=0;h<4;h++)r[a++]=(d>>>h*8&255)/255}for(let[d,c]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])r.set([d,c,-i[2]/o-.002,0,0,0,-1],a),a+=7;return{vertices:r,count:n,angle:t}}async function ct(e){if(Object.hasOwn(K.houses,e)){let n=K.houses[e][9],i=await Ne(typeof n=="number"?`houses-${n}.bin`:n);if(!Object.hasOwn(i,e))throw new Error("Model missing from pack");return Ae(we(i[e]),-25)}let t=await ue(`mesh-${e}.bin`);return Ae(t,u.models[e].view)}function Ce(e){return[Math.sin(e.yaw),Math.cos(e.yaw),Math.sin(e.pitch),Math.cos(e.pitch)]}function Ge(e,t,n,i){let[s,o,r,a]=Ce(i),d=e.vertices,c=1/0,l=-1/0,h=-1/0,y=1/0;for(let v=0;v<e.count*7;v+=7){let k=d[v],R=d[v+1],_=d[v+2],P=o*k-s*R,F=(s*k+o*R)*r+_*a;c=Math.min(c,P),l=Math.max(l,P),h=Math.max(h,F),y=Math.min(y,F)}let m=Math.min(.81*t/Math.max(.3,l-c),.78*n/Math.max(.38,h-y))*i.zoom;return[2*m/t,2*m/n,-(c+l)*m/t,-(y+h)*m/n]}var as=`#version 300 es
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
}`,cs=`#version 300 es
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
}`;function ls(e,t){function n(l){let h=t.createProgram();if(!h)throw new Error("Program");for(let[y,m]of[[t.VERTEX_SHADER,as],[t.FRAGMENT_SHADER,l]]){let v=t.createShader(y);if(!v)throw new Error("Shader");if(t.shaderSource(v,m),t.compileShader(v),!t.getShaderParameter(v,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(v)??"Shader");t.attachShader(h,v),t.deleteShader(v)}if(t.linkProgram(h),!t.getProgramParameter(h,t.LINK_STATUS))throw new Error("Could not link shaders");return{prog:h,basis:t.getUniformLocation(h,"basis"),scale:t.getUniformLocation(h,"scale"),pass:t.getUniformLocation(h,"shadowPass")}}let i=n(`#version 300 es
precision highp float;
void main(){}`),s=n(cs),o=t.createFramebuffer(),r=t.createTexture(),a=t.createBuffer();if(!o||!r||!a)throw new Error("Graphics allocation");let d=Math.min(1536,t.getParameter(t.MAX_TEXTURE_SIZE));t.bindTexture(t.TEXTURE_2D,r),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,d,d,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null);for(let l of[t.TEXTURE_MAG_FILTER,t.TEXTURE_MIN_FILTER])t.texParameteri(t.TEXTURE_2D,l,t.LINEAR);for(let l of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,l,t.CLAMP_TO_EDGE);if(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.bindFramebuffer(t.FRAMEBUFFER,o),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,r,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.bindBuffer(t.ARRAY_BUFFER,a);for(let[l,h,y]of[[0,3,0],[1,4,12]])t.enableVertexAttribArray(l),t.vertexAttribPointer(l,h,t.FLOAT,!1,28,y);let c;return{kind:"webgl2",upload(l){c=l,t.bufferData(t.ARRAY_BUFFER,l.vertices,t.STATIC_DRAW)},render(l){let{width:h,height:y}=e,m=Ce(l);t.bindTexture(t.TEXTURE_2D,null),t.useProgram(i.prog),t.uniform1i(i.pass,1),t.uniform4fv(i.basis,m),t.bindFramebuffer(t.FRAMEBUFFER,o),t.viewport(0,0,d,d),t.clear(t.DEPTH_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,c.count),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,r),t.useProgram(s.prog),t.uniform1i(s.pass,0),t.uniform4fv(s.basis,m),t.uniform4fv(s.scale,Ge(c,h,y,l)),t.viewport(0,0,h,y),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);let v=l.pitch>0?c.count+6:c.count;t.drawArrays(t.TRIANGLES,0,v)}}}function Gn(e){let t=e.getContext("2d");if(!t)throw new Error("Missing renderer");let n,i;return{kind:"canvas2d",upload(s){n=s,i=new Float32Array(3*s.count)},render(s){let[o,r,a,d]=Ce(s),{width:c,height:l}=e,h=t.createImageData(c,l),y=new Float32Array(c*l).fill(1/0),[m,v,k,R]=Ge(n,c,l,s),_=n.vertices,P=i;for(let F=0,z=0;F<n.count*7;F+=7,z+=3){let q=o*_[F]+r*_[F+1];P[z]=(1+k+m*(r*_[F]-o*_[F+1]))*.5*c,P[z+1]=(1-R-v*(a*q+d*_[F+2]))*.5*l,P[z+2]=d*q-a*_[F+2]}for(let F=0,z=3;F<P.length;F+=9,z+=21){let q=P[F],ee=P[F+1],se=P[F+2],te=P[F+3]-q,ge=P[F+4]-ee,ie=P[F+5]-se,x=P[F+6]-q,L=P[F+7]-ee,B=P[F+8]-se,Y=te*L-ge*x;if(Math.abs(Y)<.01)continue;let oe=Math.max(0,Math.floor(Math.min(q,P[F+3],P[F+6]))),V=Math.min(c-1,Math.ceil(Math.max(q,P[F+3],P[F+6]))),re=Math.max(0,Math.floor(Math.min(ee,P[F+4],P[F+7]))),ae=Math.min(l-1,Math.ceil(Math.max(ee,P[F+4],P[F+7]))),xe=(ie*L-ge*B)/Y*m*c/2,Qe=(te*B-ie*x)/Y*v*l/2,wt=255*(.66+.48*Math.max(0,(.59*xe+.61*Qe+.53)/Math.sqrt(xe*xe+Qe*Qe+1))),fn=_[z]*wt,pt=_[z+1]*wt,mt=_[z+2]*wt;for(let ot=re;ot<=ae;ot++)for(let vt=oe;vt<=V;vt++){let qi=vt+.5-q,Xi=ot+.5-ee,hn=(qi*L-Xi*x)/Y;if(hn<0||hn>1)continue;let qn=(te*Xi-ge*qi)/Y;if(qn<0||qn+hn>1)continue;let xt=c*ot+vt,Hi=se+ie*hn+B*qn;y[xt]<=Hi||(y[xt]=Hi,h.data[4*xt]=fn,h.data[4*xt+1]=pt,h.data[4*xt+2]=mt,h.data[4*xt+3]=255)}}t.putImageData(h,0,0)}}}var ds=class{surface=f("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=f("viewer");spin=f("spin");preview=E("still");chooser=f("viewer-choice");constructor(){p("closer").onclick=()=>this.scale(1.17),p("farther").onclick=()=>this.scale(1/1.17),p("initial").onclick=()=>this.reset(),p("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key)):this.show(!1)},p("district").onclick=()=>this.show(!0),p("places").onclick=()=>this.show(!0),f("place-note").textContent=u.places.caption,p("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(f("model-area")),this.bind()}bind(){let e=this.surface;e.onpointerdown=t=>{t.button===0&&(e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}))},e.onpointermove=t=>{let n=this.pointers.get(t.pointerId);if(!n)return;let i={x:t.clientX,y:t.clientY};if(this.pointers.size===1)this.view.yaw+=(i.x-n.x)*.011,this.view.pitch=C(this.view.pitch+(i.y-n.y)*.009,-.18,1.53),this.requestDraw();else{let s=[...this.pointers.values()].find(o=>o!==n);s&&this.scale(Math.hypot(i.x-s.x,i.y-s.y)/Math.max(1,Math.hypot(n.x-s.x,n.y-s.y)))}this.pointers.set(t.pointerId,i)},e.onpointercancel=e.onpointerup=e.onlostpointercapture=t=>{this.pointers.delete(t.pointerId)},e.onwheel=t=>{t.preventDefault(),this.scale(Math.exp(-C(t.deltaY,-150,150)*.002))},e.onkeydown=t=>{if(t.key==="ArrowLeft")this.view.yaw-=.22;else if(t.key==="ArrowRight")this.view.yaw+=.22;else if(t.key==="ArrowDown")this.view.pitch=C(this.view.pitch+.14,-.18,1.53);else if(t.key==="ArrowUp")this.view.pitch=C(this.view.pitch-.14,-.18,1.53);else if(t.key==="+"||t.key==="=")this.scale(1.17);else if(t.key==="-")this.scale(1/1.17);else if(t.key==="Home")this.reset();else return;t.preventDefault(),this.requestDraw()},e.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let e=this.surface.cloneNode(!1);this.surface.replaceWith(e),this.surface=e,this.bind(),this.engine=Gn(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let e=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(e)try{this.engine=ls(this.surface,e)}catch{this.fallback()}else this.engine=Gn(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(e){this.view.zoom=C(this.view.zoom*e,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let e=this.surface,t=this.engine.kind==="webgl2"?28e5:134e4,n=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(t/(e.clientWidth*e.clientHeight))),i=Math.round(e.clientWidth*n),s=Math.round(e.clientHeight*n);e.width!==i&&(e.width=i),e.height!==s&&(e.height=s),this.engine.render(this.view),e.dataset.angle=this.view.yaw.toFixed(5),e.dataset.zoom=this.view.zoom.toFixed(3)}))}show(e){this.contextView=e;let t=e||!this.mesh;this.surface.hidden=t,f("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",t),this.preview.hidden=!t;let n=e&&u.places.entries.includes(this.key);this.container.classList.toggle("places",n),f("place-note").hidden=!n,n?(this.preview.src=me("landmarks.webp"),this.preview.alt=u.places.alt,this.spin.textContent=""):e?(this.preview.src=me(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(u.districts[this.key])} год`):(t&&(this.preview.alt="Модель на нейтральном фоне",u.models[this.key]?this.preview.src=be(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),T(p("district"),e&&!n),T(p("places"),n),T(p("rotate"),!e)}failed=!1;async set(e){let t=++this.revision;this.key=e,this.mesh=void 0;let n=Object.hasOwn(u.districts,e),i=u.places.entries.includes(e);this.failed=!1,p("district").hidden=!n,p("places").hidden=!i,this.chooser.hidden=!n&&!i,this.preview.onerror=()=>{t===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(n&&this.contextView&&!this.container.classList.contains("places"));try{let s=await ct(e);if(this.revision!==t)return;this.init().upload(s),this.mesh=s,this.surface.dataset.key=e,this.reset(),this.show(this.contextView)}catch{this.revision===t&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(e){this.container.classList.toggle("wide",e);for(let t of S("story").querySelectorAll(".top, .story-track, .locator, #story-text"))t.inert=e;M(p("screen"),e?"Свернуть модель":"Развернуть модель"),p("screen").replaceChildren(U(e?"close":"expand")),e&&p("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Le=0,je=-1,We=0,Ht=0,yt="",At=new ds,_e=S("story"),lt=b("history"),Mt=0;function Wn(e){let t=w.findIndex(i=>i>=e[1]&&i<e[2]),n=t;if(t>=0)for(;n<O&&w[n+1]<e[2];)n++;return[t,n]}function gn(e,t){let[n,i]=Wn(e);return n<0?t:C(t,n,i)}function wn(){let e=ti();if(yt)e.set("object",yt);else if(Le){let t=X(Le)[0];e.set("object",u.sites[t]?t:String(Le)),e.set("year",String(w[je]))}return e}function Yn(e){let t=f("related"),n=f("related-links");t.hidden=e.length===0,n.replaceChildren();for(let i of e){let s=I("button",u.models[i].name);s.dataset.target=i,s.append(U("right")),s.onclick=()=>{Kn(i)},n.append(s)}}function Kn(e,t=J[Z]){return Object.hasOwn(u.essays,e)?Qn(e):Et(u.sites[e].row,t,!0)}function Jn(){S("directory").open&&S("directory").close(),f("share-state").replaceChildren(),p("share").hidden=u.offline,M(p("share"),"Скопировать ссылку"),gt("story"),f("notes").scrollTop=0,f("story-body").scrollTop=0}async function Qn(e){let t=u.essays[e],n=kt();g?.stop();try{if(await Te(),ft!==n)return;++We,clearTimeout(Mt),Le=0,Ht=0,je=-1,yt=e,_e.classList.add("essay"),p("city-focus").hidden=!0,f("story-type").textContent=t.category,f("story-title").textContent=u.models[e].name,f("duration").textContent="Иллюстрация вне карты",f("fact").textContent=t.lead,f("dimensions").textContent="",f("approximation").textContent=t.note,f("phases").hidden=!0,f("phases").replaceChildren();let i=f("essay-text");i.replaceChildren(),i.hidden=!1;for(let[s,o]of t.sections)i.append(I("h3",s),I("p",o));Yn(t.related),f("accuracy").open=!0,j(f("references"),[...t.sections.flatMap(([,,s])=>s),...u.places.entries.includes(e)?u.places.references:[]]),Jn(),ht(wn()),At.set(e)}catch{if(ft!==n)return;S("directory").open?f("count").textContent=bt:ei(bt)}}function Zn(e){yt="",p("city-focus").hidden=!u.city,_e.classList.remove("essay"),f("essay-text").hidden=!0,f("essay-text").replaceChildren();let t=X(e),n=t[0],i=u.models[n],[s,o,r]=vs(t),a=u.sites[n]?"Архитектура и памятники":t[6]==="survey"?"По контуру карты":u.landscape[t[6]]?.[2]??An[t[6]][0];f("story-type").textContent=`${a} · № ${e}`,f("story-title").textContent=Rt(t),Yn(u.related[n]??[]),f("fact").textContent=s,f("approximation").textContent=o,f("duration").textContent=`В модели ${oi(t)}`,f("dimensions").textContent=i?`Габариты модели ${i.size.map(N).join(" × ")} м.`:"";let d=f("references");if(j(d,r),t[8]){let k={n:"node",r:"relation",w:"way"}[t[8][0]];k&&W(d,`Место на OpenStreetMap · ${t[8]}`,`https://www.openstreetmap.org/${k}/${t[8].slice(1)}`)}let c=f("phases");c.replaceChildren();let l=Ve(e);if(c.hidden=l.length<2,!c.hidden)for(let k of l){let R=X(k),_=I("button",String(R[1]));M(_,`${Rt(R)} · ${R[1]}`),T(_,e===k),_.onclick=()=>{Et(k,Q(R[1]),!0)},c.append(_)}let h=p("first"),y=p("last"),[m,v]=Wn(t);h.hidden=m<0,y.hidden=v<0||v===m,h.hidden||(h.textContent=`Первый · ${w[m]}`),y.hidden||(y.textContent=`Последний · ${w[v]}`),h.onclick=()=>{dt(m)},y.onclick=()=>{dt(v)},Ht=e,At.set(n)}function xn(e){de(lt,e),p("prior").disabled=e<=0,p("following").disabled=e>=O}async function dt(e,t=Le){if(!t||!_e.open)return;clearTimeout(Mt);let n=++We,i=C(e,0,O),s=w[i];xn(i);let o=tt(t,i),r=o??t;p("city-focus").disabled=!0,f("visibility").textContent=`Карта ${s} года…`;try{let a=await g.inspect(r,i);if(n!==We||!_e.open)return;if(!a)throw new Error("Cannot display this date");p("city-focus").disabled=!1;let d=gn(X(r),i);if(f("city-focus-label").textContent=d===i?"Показать на 3D-карте":`Показать на 3D-карте · ${w[d]} год`,Ht!==r&&Zn(r),Le=r,je=i,M(p("share"),"Скопировать ссылку"),f("share-state").textContent="",ht(wn()),o)f("visibility").textContent=`${s} год · объект на 3D-карте`;else{let c=Ve(r),l=s<X(c[0])[1],h=s>=X(c[c.length-1])[2];f("visibility").textContent=l?`В ${s} году объекта ещё нет.`:h?`В ${s} году этого объекта уже нет.`:`В ${s} году на этом месте перерыв между постройками.`}}catch{if(n!==We)return;f("visibility").textContent=bt,je>=0&&xn(je),p("city-focus").disabled=je<0}}async function Et(e,t,n=!1){let i=kt();g?.stop();try{if(await Te(),ft!==i)return;e=K.redirects[e]??e;let s=X(e),o=t;if(o<0&&(o=J[Z]),n&&(o=gn(s,o)),ft!==i)return;(!_e.open||yt)&&(Le=e,je=o,Zn(e)),Jn(),await dt(o,e)}catch{if(ft!==i)return;S("directory").open?f("count").textContent=bt:ei(bt)}}function fs(e){p("city-focus").onclick=()=>{if(!Le||je<0)return;let t=Le,n=gn(X(t),je);_e.addEventListener("close",()=>e(t,n),{once:!0}),_e.close()},_e.addEventListener("cancel",t=>{At.expanded()&&(t.preventDefault(),At.expand(!1))}),_e.addEventListener("close",()=>{_e.open||(g?.stop(),We++,kt(),clearTimeout(Mt),At.close(),yt="",_e.classList.remove("essay"),Le=0,Ht=0,je=-1,ht())}),lt.oninput=()=>{let t=lt.valueAsNumber;We++,g?.stop(),p("city-focus").disabled=!0,xn(t),f("visibility").textContent=`Год ${w[t]}`,clearTimeout(Mt),Mt=window.setTimeout(()=>{dt(t)},90)},lt.onchange=()=>{dt(lt.valueAsNumber)},p("prior").onclick=()=>{dt(lt.valueAsNumber-1)},p("following").onclick=()=>{dt(lt.valueAsNumber+1)},p("share").onclick=async()=>{let t=We,n=wn(),i=location.origin+location.pathname+"#"+n.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(i),t!==We)return;f("share-state").textContent="Ссылка на этот объект скопирована.",M(p("share"),"Ссылка скопирована")}catch{if(t!==We)return;let s=f("share-state"),o=I("input");o.value=i,o.readOnly=!0,o.setAttribute("aria-label","Ссылка на объект"),s.replaceChildren(o),o.focus(),o.select()}}}var J={a:0,b:O},Z="b",ft=0;function kt(){return++ft}function Tt(e,t,n){w.includes(e)&&w.includes(t)&&(J.a=Q(e),J.b=Q(t)),Z=n}var bt="Не удалось загрузить данные. Попробуйте ещё раз.";function gt(e){g?.stop(),ft++;let t=S(e);t.open||t.showModal()}function ei(e){Pe(e)}function ti(){let e=w[J.a],t=w[J.b],n=new URLSearchParams;return n.set("compare",`${e},${t}`),Z==="a"&&n.set("active","a"),g?.save(n),n}function ht(e=ti()){let t=`#${e.toString().replaceAll("%2C",",")}`;!u.offline&&location.hash!==t&&history.replaceState(null,"",t)}function ni(e){let t=u.timeline[0];for(let n of u.timeline){if(n[0]>e)break;t=n}return t}function ii(e){return g.choose(C(e,0,O))}function si(){f("dates-side").textContent=`3D-карта · ${w[J[Z]]}`;let e=b("jump");e.value=String(w[J[Z]]),f("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let t=f("event-list");t.replaceChildren();let n;for(let[i,s]of u.timeline){let o=I("button");o.append(I("b",String(i)),I("span",s)),o.onclick=()=>{S("events").close(),ii(Q(i))},i<=w[J[Z]]&&(n=o),t.append(o)}n?.setAttribute("aria-current","true"),gt("events"),f("events").querySelector(".dialog-body")?.scrollTo(0,0)}function hs(){b("jump").oninput=()=>{let e=b("jump").valueAsNumber;f("nearest").textContent=Number.isFinite(e)&&e>=1010&&e<=2026?`Откроется карта ${w[Q(e)]} года.`:"Выберите год с 1010 по 2026."},f("go").onsubmit=e=>{e.preventDefault();let t=Q(b("jump").valueAsNumber);S("events").close(),ii(t)}}var An={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},Rt=e=>K.houses[e[0]]?.[0]??(e[6]==="lyceum"?"Демидовский лицей":u.models[e[0]]?.name??"Объект"),oi=e=>e[2]>2026?`с ${e[1]} года`:`${e[1]}–${e[2]-1}`,Mn=e=>e.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),us=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),ri={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},ps={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function ms(){let e=new Map;return K.objects.forEach((t,n)=>{!t||!Object.hasOwn(u.landscape,t[6])||(e.has(t[6])||e.set(t[6],[]),e.get(t[6]).push(n))}),e}function vs(e){let t=e[0],n=K.houses[t],i=u.landscape[e[6]];if(i)return[i[2],i[3],i[4]];if(u.stories[t])return u.stories[t];if(n){let[,a,d,c,l,h,y,m,v]=n,k={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(l?m==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+d+(y?" по данным карты":" по оценке")+". Высота стен "+N(a)+" м"+(h?" по данным карты":" по расчёту")+". Крыша "+(k[c]??c)+(v?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",m]]}let[,s,o]=An[e[6]],r=e[6]==="tree"||e[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[s,r,o]}var Vt="sites",Gt=36,En=0,ai=new Map;function ys(e,t){let n=ai.get(e);if(n)return n;let i=Mn([Rt(t),t[0],t[8],An[t[6]]?.[0],u.landscape[t[6]]?.[2],ri[t[0]],ps[t[7]]].join(" "));return ai.set(e,i),i}function ci(e,t,n,i){let s=I("button",void 0,"item");if(u.models[e]){let r=I("img");r.alt="",r.width=132,r.height=88,r.loading="lazy",r.src=be(e),s.append(r)}else s.append(I("span",`№ ${i}`,"overline"));let o=I("span",t,"name");return o.append(I("small",n)),s.append(o,U("right")),s}function bs(e,t){if(typeof e=="string"){let s=ci(e,u.models[e].name,u.essays[e].category);return s.dataset.essay=e,s.onclick=()=>{Kn(e)},s}let n=X(e),i=ci(n[0],Rt(n),`${oi(n)} · № ${e}`,e);return i.dataset.row=String(e),i.onclick=()=>{Et(e,t,!0)},i}async function Wt(e=!0){let t=++En,n=J[Z],i=Vt,s=f("rows"),o=f("count");p("more").hidden=!0,e&&(Gt=36,f("matches").scrollTop=0,s.replaceChildren());for(let r of document.querySelectorAll("[data-filter]"))T(r,r.dataset.filter===Vt);o.textContent="Открываем каталог…";try{await Te();let r=K;if(t!==En||!S("directory").open)return;let a=Mn(b("search").value),d=a&&/^\d+$/.test(a)?Number(a):0,c=a.split(" ").filter(Boolean).map(F=>us.get(F)??F),l=F=>c.every(z=>F.includes(z)),h=[],y=F=>{if(r.redirects[F]){if(!d)return;F=r.redirects[F]}let z=r.objects[F];if(z&&!(i==="frame"&&!ze(F,w[n]))&&!(d&&F!==(r.redirects[d]??d))){if(!d&&c.length){let q=ys(F,z);if(!l(q))return}h.push(F)}},m=c.length>0&&!d,v=(F,z)=>X(F)[1]-X(z)[1];if(i==="sites"&&!d){for(let{row:F}of Object.values(u.sites))y(F);if(c.length){let F=new Set;for(let[z,q]of ms())for(let ee of q){let se=z+"/"+X(ee)[0];F.has(se)||(F.add(se),y(ee))}}m&&h.sort(v)}else if(d)y(d);else{for(let z=1;z<r.objects.length;z++)y(z);let F=z=>{let q=X(z);return u.sites[q[0]]?0:q[6]==="survey"?1:q[6]==="grove"?3:2};h.sort((z,q)=>{let ee=F(z);return ee-F(q)||(m&&ee===0?v(z,q):0)})}let k=i==="frame"||d?[]:Object.keys(u.essays).filter(F=>l(Mn([u.models[F].name,u.essays[F].category,ri[F]].join(" ")))),R=m&&i==="sites"?[...h,...k]:[...k,...h],_=R.length;o.textContent=_?`Найдено ${N(_)}${i==="frame"&&n>=0?` · ${w[n]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let P=document.createDocumentFragment();for(let F of R.slice(0,Gt))P.append(bs(F,n));s.replaceChildren(P),p("more").hidden=_<=Gt}catch{t===En&&(o.textContent=bt)}}function li(e=""){Vt="sites";let t=b("search");t.value=e,gt("directory"),Wt()}function gs(){p("locate").onclick=()=>li(),b("search").oninput=()=>{Wt()},p("more").onclick=()=>{Gt+=36,Wt(!1)};for(let e of document.querySelectorAll("[data-filter]"))e.onclick=()=>{Vt=e.dataset.filter??"sites",Wt()}}var kn=["map","walk","run","fly"],di=kn.slice(1),fi=6,hi=1500;function Re(e){return e.mode==="walk"||e.mode==="run"}function ui(e,t=!1){return e.mode==="run"||t?5:2.9}var Ft={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Tn(e,t){return{...Ft,tilt:e<t*.8?47:Ft.tilt}}var Yt=Math.PI/180,Rn=e=>Math.sin(Yt*e),Fn=e=>Math.cos(Yt*e);function St(e,t){let[n,i]=t.origin,[s,o]=t.grid;return e.x=C(e.x,n+6,n+(s-1)*t.cell-6),e.y=C(e.y,i+6,i+(o-1)*t.cell-6),e.heading=(e.heading%360+540)%360-180,e.tilt=C(e.tilt,e.mode==="map"?12:-77,Re(e)?74:90),e.distance=e.mode==="fly"?C(e.distance,fi,hi):C(e.distance,18,7200),e}function Sn(e,t,n=Ft){let i=e?.split(",");if(!i||i.length!==6||!i.every(h=>/^-?\d{1,5}(\.\d{1,4})?$/.test(h)))return{...n};let[s,o,r,a,d,c]=i.map(Number),l=kn[c];return l?St({x:s,y:o,distance:r,heading:a,tilt:d,mode:l},t):{...n}}function Kt(e){return[e.x,e.y,e.distance,e.heading,e.tilt,kn.indexOf(e.mode)].map(t=>Math.round(t*100)/100).join(",")}function Jt(e,t,n){let i=Rn(e.heading),s=Fn(e.heading),o=Rn(e.tilt),r=Fn(e.tilt),a=[i*r,s*r,-o],d=[s,-i,0],c=[i*o,s*o,r],l=e.mode==="map",h=l?e.distance:0,y=e.x-h*a[0],m=e.y-h*a[1],v=Math.max(0,t.level(e.x,e.y)),k=l?Math.max(v+Math.min(11,h*.09)+h*o,t.level(y,m)+2):v+(Re(e)?1.72:e.distance),R=(l?.41:.57)*Math.max(1,Math.min(1.7,.87/n));return{eye:[y,m,k],right:d,up:c,forward:a,horizontal:R*n,vertical:R,near:l?Math.max(.35,h*.005):.14,far:15e3}}function ws(e,t,n,i){let s=t-e.eye[0],o=n-e.eye[1],r=i-e.eye[2],a=c=>c[0]*s+c[1]*o+c[2]*r,d=a(e.forward);return{x:.5+a(e.right)/(2*d*e.horizontal),y:.5-a(e.up)/(2*d*e.vertical),depth:d}}function In(e,t,n,i){let s=(n*2-1)*e.horizontal,o=(1-i*2)*e.vertical,r=e.forward.map((h,y)=>h+s*e.right[y]+o*e.up[y]);if(r[2]>-.1)return;let[a,d,c]=e.eye,l=-c/r[2];for(let h=0;h<4;h++)l=(Math.max(0,t.level(a+l*r[0],d+l*r[1]))-c)/r[2];if(!(l<=0||l>e.far))return{x:a+l*r[0],y:d+l*r[1]}}function ut(e,t,n){let i=Rn(e.heading),s=Fn(e.heading);e.x+=t*s+n*i,e.y+=n*s-t*i}function xs(e,t,n,i,s=.5,o=.5){let r=In(Jt(e,t,n),t,s,o);e.distance=C(e.distance*i,18,7200);let a=In(Jt(e,t,n),t,s,o);r&&a&&(e.x+=r.x-a.x,e.y+=r.y-a.y)}var Cn=new TextDecoder("utf-8",{fatal:!0});function H(e){if(!e)throw new Error("Повреждены данные 3D-карты")}function As(e,t){let n=new DataView(t).getUint32(0,!0);H(n%4===0&&n+4+4*e.count*(13+e.eras.length)===t.byteLength);let i=JSON.parse(Cn.decode(new Uint8Array(t,4,n))),s=new Float32Array(t,4+n);H(i.format===e.format&&s.every(Number.isFinite)&&i.binding.length===3&&i.binding[0]===u.world&&i.binding[1]===u.catalogue&&i.binding[2]===u.assets["profiles.bin"]&&i.dates.length===w.length&&i.extra.length+u.count===e.count&&Object.keys(i.houses).length+u.blocks===e.blocks);for(let[r,a,d,c,l]of i.dates){H(e.eras.includes(r)&&e.seasons.includes(a)&&e.seasons.includes(d)&&Number.isFinite(c)&&c>=0&&c<=1&&l.length<100);for(let[h,y,m]of l)H(Number.isInteger(h)&&h>0&&h<=u.count&&X(h)[6]==="navigation"&&Number.isFinite(y)&&Number.isFinite(m))}for(let r of i.extra){let[a,d,c]=r;H(r.length===11&&Number.isInteger(d)&&Number.isInteger(c)&&d>=1010&&d<c&&c<=2027&&(r[6]==="tree"&&a==="tilia"||r[6]==="survey"&&Object.hasOwn(i.houses,a)))}let o=new Set;for(let r of e.quarters){let a=i.quarters[r];H(a.length>0&&Object.hasOwn(u.assets,`city3d-tile-${r}.bin`));for(let d of a){H(Number.isInteger(d)&&d>0&&d<=e.count&&!o.has(d));let c=d<=u.count?X(d)[0]:i.extra[d-u.count-1][0];H(Object.hasOwn(K.houses,c)||Object.hasOwn(i.houses,c)&&i.houses[c][9]===`city3d-tile-${r}.bin`),o.add(d)}}return H(o.size===e.blocks),{plan:i,fields:s}}function pi(e,t,n,i){let[s,o]=e.grid;H(n.byteLength===s*o*2);let r=new Int16Array(n),a=new Float32Array(r.length),d=0;for(let l=0;l<a.length;l++){d=(l%s===0?0:d)+r[l];let h=d*.01+(i?.values[l]??0);H(h>=-100&&h<=300),a[l]=h}return{era:t,values:a,level:(l,h)=>{let y=(l-e.origin[0])/e.cell,m=(h-e.origin[1])/e.cell;if(y<0||y>=s-1||m<0||m>=o-1)return-20;let v=Math.floor(y),k=Math.floor(m),R=k*s+v,_=y-v,P=m-k;return(a[R]*(1-_)+a[R+1]*_)*(1-P)+(a[R+s]*(1-_)+a[R+s+1]*_)*P}}}var Ms={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},Es=[0,1,3,3,2,0];function Qt(e,t,n=!1){let{count:i,origin:s,size:o,parts:r}=pe(e),a=new Float32Array(i*4),d=new Uint32Array(a.buffer),c=0;for(let{points:h,rgbm:y}of r){let m=t.get(y);H(m!==void 0);let v=n&&m===5;v&&H(h.length%18===0);let k=y&16777215|(v?11:m)<<24;for(let R=0;R<h.length;R+=3)a[c++]=s[0]+o[0]*(h[R]/65535),a[c++]=s[1]+o[1]*(h[R+1]/65535),a[c++]=s[2]+o[2]*(h[R+2]/65535),d[c++]=v?k|Es[R/3%6]<<28:k}let l=Math.hypot(...s.map((h,y)=>Math.max(Math.abs(h),Math.abs(h+o[y]))));return H(l>0&&l<2e3),{data:a,radius:l,top:s[2]+o[2],bottom:s[2]}}function mi(e,t){let n=t.reduce((o,r)=>o+(e.get(X(r)[0])?.data.length??0)/4,0),i=new Float32Array(n*5),s=0;for(let o of t){let r=e.get(X(o)[0]);H(r);for(let a=0;a<r.data.length;a+=4)i[s++]=r.data[a],i[s++]=r.data[a+1],i[s++]=r.data[a+2],i[s++]=r.data[a+3],i[s++]=o}return i}var ks=class rs{constructor(t,n,i,s,o){this.meta=t,this.plan=n,this.fields=i,this.base=s;for(let[c,l]of Object.entries(n.palette)){H(/^[0-9a-f]{8}$/.test(c));let h=c.match(/../g)??[];this.palette.set(Number.parseInt(h.reverse().join(""),16),Ms[l]??0)}let{base:r,overview:a}=JSON.parse(Cn.decode(o)),d=new Map;for(let c=1;c<=t.count;c++){let l=c>u.count?n.extra[c-u.count-1][0]:X(c)[0];if(this.forms.has(l)||(H(Object.hasOwn(r,l)),this.forms.set(l,Qt(we(r[l]),this.palette))),K.redirects[c]||Object.hasOwn(K.houses,l)||Object.hasOwn(n.houses,l))continue;let h=d.get(l)??[];h.push(c),d.set(l,h)}for(let[c,l]of d){let h=this.forms.get(c);H(h&&Object.hasOwn(u.assets,`mesh-${c}.bin`)),this.groups.push({key:c,rows:l,form:h,coarse:Object.hasOwn(a,c)?Qt(we(a[c]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(c)||["tree","garden","grove","avenue"].includes(X(l[0])[6])})}this.tiles=new Map(t.quarters.map(c=>[c,n.quarters[c]])),H(Object.keys(r).length===this.forms.size&&Object.keys(a).every(c=>d.has(c))),ce(n.extra,n.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(t,n){let i=u.city;H(i?.format==="Y3D1"&&i.grid.every(l=>Number.isInteger(l)&&l>1&&l<=4096)&&i.count>=u.count&&i.count<=1e5&&i.cell>0&&i.cell<=20);let s=i.eras[i.eras.length-1],[o,r,a]=await Promise.all([ue("city3d-layout.bin",t,n),ue("city3d-forms.bin",t,n),ue(`city3d-land-${s}.bin`,t,n),Te()]);t.throwIfAborted();let{plan:d,fields:c}=As(i,o);return new rs(i,d,c,pi(i,s,a),r)}async detail(t,n){let i=await ue(t,n);if(t.startsWith("mesh-"))return Qt(i,this.palette).data;let s=Number(t.slice(12,-4)),o=this.tiles.get(s),r=JSON.parse(Cn.decode(i));H(o&&Object.keys(r).length===o.length);let a=new Map;for(let d of o){let c=X(d)[0];H(Object.hasOwn(r,c)),a.set(c,Qt(we(r[c]),this.palette,!0))}return mi(a,o)}epoch(t,n,i){let[s,o,r,a,d]=this.plan.dates[t];H(s===n.era);let c=this.meta.count,l=this.fields,h=this.meta.eras.indexOf(s)+13,y=new Float32Array(Math.ceil((c+1)/256)*4096);for(let v=0;v<c;v++){let k=v+1,R=X(k),_=k*16;y[_]=l[v],y[_+1]=l[c+v],y[_+2]=l[h*c+v],y[_+3]=l[2*c+v];for(let P=0;P<3;P++)y[_+4+P]=l[(3+P)*c+v],y[_+8+P]=l[(6+P)*c+v],y[_+12+P]=l[(9+P)*c+v];y[_+7]=l[12*c+v],y[_+11]=K.redirects[k]||!ze(k,w[t])?R[2]:R[1],y[_+15]=R[2]}for(let[v,k]of this.plan.growth){let R=k[t];if(R)for(let _=4;_<=6;_++)y[v*16+_]*=R}for(let[v,k,R]of d)y[v*16]=k,y[v*16+1]=R;i&&Qi(y,X,i.clearings);let m=yi(w[t]);return{index:t,surface:n,covers:[o,r],blend:a,positions:y,gardens:m,gardenKey:m.join("/"),december:i}}async prepare(t,n,i){let s=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let a of n)s.set(a.surface.era,Promise.resolve(a.surface));let o=new Map;for(let a of new Set(t)){let d=n.find(y=>y.index===a);if(d){o.set(a,Promise.resolve(d));continue}let c=this.plan.dates[a][0],l=s.get(c)??ue(`city3d-land-${c}.bin`,i).then(y=>pi(this.meta,c,y,this.base));s.set(c,l);let h=w[a]===2026?ue("city3d-december.bin",i).then(Zi):void 0;o.set(a,Promise.all([l,h]).then(([y,m])=>this.epoch(a,y,m)))}let r=new Map(await Promise.all(Array.from(o,async([a,d])=>[a,await d])));return t.map(a=>{let d=r.get(a);return H(d),d})}};function vi([e,t]){return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,span:Math.max(3,Math.hypot(e.x-t.x,e.y-t.y)),angle:Math.atan2(t.y-e.y,t.x-e.x)}}function Zt(e){e.mode!=="map"&&(e.distance=e.mode==="fly"?Math.max(100,e.distance*1.6):Math.min(e.distance,260),e.mode="map",e.tilt=42)}function Ts(e,t){let n=new Set,i=new Map,s=f("city-stick"),o=f("city-pins"),r=s.querySelector("span"),a={x:0,y:0},d=0,c=0,l,h=!1,y=0;function m(x){let L=t.current();if(!L||!u.city)return;let B=L.display.view,Y=B.mode;x(B),Y!=="map"&&B.mode==="map"&&te(),St(B,u.city),t.move()}function v(x,L){let B=t.current();if(!B)return;let{display:Y,renderer:oe}=B;m(V=>{if(V.mode==="fly"){V.distance/=x;return}if(Re(V)){x>1?Zt(V):B.streets?.move(V,0,.45*ui(V));return}let re=e.getBoundingClientRect(),ae=Y.layout==="side"?2:1,xe=L?(L.x-re.left)/re.width*ae:.5,Qe=L?(L.y-re.top)/re.height:.5;xs(V,oe.surface(),re.width/re.height/ae,x,xe-Math.floor(xe),Qe)})}function k(x,L){let B=t.current();if(!B)return;let{renderer:Y,display:oe}=B,V=e.getBoundingClientRect(),re=V.width/(oe.layout==="side"?2:1);m(ae=>{let xe=L.x-x.x,Qe=L.y-x.y;if(ae.mode!=="map"||h){ae.heading+=xe*(ae.mode==="map"?.28:-.25),ae.tilt-=Qe*.2;return}let $n=Y.surface(),wt=Jt(ae,$n,re/V.height),fn=vt=>In(wt,$n,(vt.x-V.left)/re-y,(vt.y-V.top)/V.height),pt=fn(x),mt=fn(L),ot=2*wt.vertical*ae.distance/V.height;pt&&mt&&Math.hypot(pt.x-mt.x,pt.y-mt.y)<Math.max(12,ot*Math.hypot(xe,Qe)*9)?(ae.x+=pt.x-mt.x,ae.y+=pt.y-mt.y):ut(ae,-xe*ot,Qe*ot/Math.max(.22,Math.sin(Yt*ae.tilt)))})}e.oncontextmenu=o.oncontextmenu=x=>x.preventDefault(),e.onpointerdown=o.onpointerdown=x=>{if(!t.current()||x.button>2||i.size>=2)return;let L=x.target instanceof HTMLButtonElement?x.target:void 0;if(L&&x.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(x.pointerId),i.set(x.pointerId,{x:x.clientX,y:x.clientY}),i.size>1){l=void 0;return}h=x.button!==0||x.shiftKey,y=t.current()?.display.layout==="side"&&x.clientX-e.getBoundingClientRect().left>=e.clientWidth/2?1:0,l=h?void 0:{x:x.clientX,y:x.clientY,pin:L}},e.onpointermove=x=>{let L=i.get(x.pointerId);if(!L)return;let B={x:x.clientX,y:x.clientY};if(l&&Math.hypot(l.x-B.x,l.y-B.y)<5)return;l=void 0;let Y=i.size===2?vi([...i.values()]):void 0;if(i.set(x.pointerId,B),!Y)return k(L,B);let oe=vi([...i.values()]),V=t.current();V&&!Re(V.display.view)&&v(Y.span/oe.span,oe),m(re=>{re.heading+=(Y.angle-oe.angle)/Yt,re.tilt-=(oe.y-Y.y)*.25})},e.onpointerup=x=>{let L=i.has(x.pointerId)&&i.size===1?l:void 0;if(i.delete(x.pointerId),l=void 0,L){if(L.pin)return L.pin.click();let B=e.getBoundingClientRect();t.pick((x.clientX-B.left)/B.width,(x.clientY-B.top)/B.height)}},e.onpointercancel=e.onlostpointercapture=x=>{i.delete(x.pointerId),l=void 0},e.onwheel=o.onwheel=x=>{if(!t.current()||x.ctrlKey&&x.deltaMode!==0)return;x.preventDefault();let L=x.deltaMode===0?1:x.deltaMode===1?17:240;v(Math.exp(C(x.deltaY*L*.0017,-.54,.54)),{x:x.clientX,y:x.clientY})};let R=()=>m(x=>{Zt(x),x.tilt=x.tilt>=89.99?Tn(e.clientWidth,e.clientHeight).tilt:90}),_=()=>m(x=>{x.heading=0}),P=()=>m(x=>Object.assign(x,Tn(e.clientWidth,e.clientHeight)));p("city-in").onclick=()=>v(.7),p("city-out").onclick=()=>v(1/.7),p("city-plan").onclick=R,p("city-north").onclick=_,p("city-reset").onclick=P,p("city-left").onclick=()=>m(x=>{x.heading-=22.5}),p("city-right").onclick=()=>m(x=>{x.heading+=22.5}),p("city-up").onclick=()=>m(x=>{x.tilt-=12}),p("city-down").onclick=()=>m(x=>{x.tilt+=12});for(let x of di)p(`city-${x}`).onclick=()=>t.travel(x);let F=(...x)=>Number(x.some(L=>n.has(L)));function z(x){let L=t.current();if(!L)return;let B=a.x+F("KeyD","ArrowRight")-F("KeyA","ArrowLeft"),Y=a.y+F("KeyW","ArrowUp")-F("KeyS","ArrowDown"),oe=x/Math.max(1,Math.hypot(B,Y));m(V=>{if(V.heading+=(F("KeyE")-F("KeyQ"))*68*x,V.tilt+=(F("KeyF")-F("KeyR"))*46*x,Re(V)){let re=ui(V,F("ShiftLeft","ShiftRight"));L.streets?.move(V,B*oe*re,Y*oe*re)}else if(V.mode==="fly"){let re=F("PageUp")-F("PageDown");V.distance*=Math.exp(re*x);let ae=C(V.distance*.55,12,240);ut(V,B*oe*ae,Y*oe*ae)}else ut(V,B*V.distance*.46*oe,Y*V.distance*.46*oe)})}function q(x){if(d=0,!t.current()||document.querySelector("dialog[open]"))return te();!a.x&&!a.y&&!ie.some(L=>n.has(L))||(z(C((x-c)/1e3,0,.12)),c=x,d=requestAnimationFrame(q))}function ee(){d||(c=performance.now(),z(.04),d=requestAnimationFrame(q))}function se(){a={x:0,y:0},r&&(r.style.transform="")}function te(){n.clear(),i.clear(),l=void 0,se(),cancelAnimationFrame(d),d=0}function ge(x){if(!s.hasPointerCapture(x.pointerId))return;let L=s.getBoundingClientRect(),B=x.clientX-L.x-L.width*.5,Y=x.clientY-L.y-L.height*.5,oe=Math.max(26,Math.hypot(B,Y));a={x:B/oe,y:-Y/oe},r&&(r.style.transform=`translate(${a.x*26}px,${-a.y*26}px)`),ee()}s.onpointerdown=x=>{s.setPointerCapture(x.pointerId),ge(x)},s.onpointermove=ge,s.onpointerup=s.onpointercancel=s.onlostpointercapture=se;let ie=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",x=>{if(document.querySelector("dialog[open]")||x.defaultPrevented||x.metaKey||x.ctrlKey||x.altKey||f("city").hidden)return;let L=t.current()?.display.view;if(x.key==="Escape")L&&L.mode!=="map"?t.travel("map"):t.exit();else{if(!L||x.target instanceof HTMLInputElement)return;if(ie.includes(x.code)){if((x.code==="PageUp"||x.code==="PageDown")&&L.mode!=="fly")return;if(n.has(x.code))return x.preventDefault();n.add(x.code),ee()}else if(x.code==="ShiftLeft"||x.code==="ShiftRight"){Re(L)&&n.add(x.code);return}else if(x.code==="KeyN")_();else if(x.code==="KeyT")R();else if(x.code==="Digit0")P();else if(x.key==="+"||x.key==="="||x.code==="NumpadAdd")v(.8);else if(x.key==="-"||x.code==="NumpadSubtract")v(1.25);else if(x.key==="Enter"&&x.target===e)t.pick(.5,.5);else return}x.preventDefault()}),window.addEventListener("keyup",x=>n.delete(x.code)),window.addEventListener("blur",te),te}var Rs=["a","b"],Fs=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function yi(e){return Object.keys(u.landscape).filter(t=>{let[n,i]=u.landscape[t];return n<=e&&e<i})}function _n(e,t){let n=Sn(u.december[e].camera.join(","),u.city),i=fe.clientWidth/Math.max(1,fe.clientHeight)/(t==="side"?2:1);if(e==="square"&&i<1.39){let s=.41*i*C(.87/i,1,1.7);n.distance=Math.max(n.distance,76/s),n.x+=6,n.y-=8}return St(n,u.city)}function Ss(e,t){let n=f("winter-tours"),i={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская"};for(let[c,l]of Object.entries(u.december)){let h=()=>{w[J[Z]]===2026&&(Ke(),S("city-spots").close(),e(_n(c,$.layout)),fe.focus({preventScroll:!0}))},y=I("button",i[c]);y.dataset.winter=c,M(y,i[c]+" · "+l.title+" · декабрь 2026 года"),y.onclick=h,n.append(y);let m=I("button",l.title);m.append(U("right")),m.onclick=h;let v=I("section");v.append(m,I("p",l.note)),f("winter-stops").append(v)}j(f("winter-sources"),ni(2026)[3]);for(let[c,l,h,y,m,v]of Fs){let k=I("button",c);k.prepend(U("place")),k.append(U("right")),k.onclick=()=>{S("city-spots").close(),e({...Ft,x:l,y:h,distance:y,heading:m,tilt:v})},f("city-stops").append(k)}p("city-places").onclick=()=>{let c=w[J[Z]];f("winter-places").hidden=c!==2026,f("winter-notes").open=!1,f("garden-heading").textContent="Сады и улицы · "+c;let l=f("garden-stops");l.replaceChildren();for(let h of yi(c)){let[,,y,m]=u.landscape[h],v=I("button",y);v.title=m,v.dataset.garden=h,v.append(U("right")),v.onclick=()=>{S("city-spots").close(),e(Sn(u.gardenFocus[h].camera.join(","),u.city))};let k=I("section");k.dataset.area=h;let R=I("details");R.append(I("summary","История и источники"),I("p",m));let _=I("div",void 0,"links");if(j(_,u.landscape[h][4]),R.append(_),u.gardenFocus[h].walk){let P=I("a","Прогулка по Стрелке · "+c);P.href="/yaroslavl-walk#garden="+h+"&year="+c,R.append(P)}k.append(v,R),l.append(k)}gt("city-spots"),f("city-options").scrollTop=0};for(let c of[1010,1250,1500,1700,1800,1900,2026]){let l=I("span",String(c));l.style.left=`${100*Q(c)/O}%`,f("city-ticks").append(l)}let s=f("city-seam"),o=c=>{let l=C(c,0,100);s.setAttribute("aria-valuenow",String(Math.round(l))),s.style.setProperty("--divide",`${l}%`),t(l)},r=()=>Number(s.getAttribute("aria-valuenow")),a=0,d=0;s.onpointerdown=c=>{s.setPointerCapture(c.pointerId),a=c.clientX,d=r()},s.onpointermove=c=>{s.hasPointerCapture(c.pointerId)&&o(d+100*(c.clientX-a)/f("city-map").clientWidth)},s.onkeydown=c=>{if(c.key==="ArrowLeft")o(r()-3);else if(c.key==="ArrowRight")o(r()+3);else if(c.key==="Home")o(0);else if(c.key==="End")o(100);else return;c.preventDefault(),c.stopPropagation()}}function en(e,t){let{layout:n,active:i}=e;f("city").dataset.layout=n;for(let r of["one","side","curtain"])T(p(`city-${r}`),n===r);for(let r of Rs){let a=p(`city-${r}`);a.hidden=n==="one"&&r!==i,T(a,r===i);let d=a.querySelector("span"),c=a.querySelector("strong");d&&(d.textContent=n==="one"?"Год":r==="a"?"Слева":"Справа");let l=r===i?t:J[r];c&&(c.textContent=String(w[l])),M(a,(n==="one"?"Выбрать дату":r==="a"?"Год слева":"Год справа")+" · "+w[l])}de(b("city-year"),t),p("city-prev").disabled=t<=0,p("city-next").disabled=t>=O;let[,s,o]=ni(w[t]);f("winter-tours").hidden=w[t]!==2026||w[J[i]]!==2026,f("city-era").textContent=s,M(p("city-dates"),`Ключевые даты · ${s}. ${o}`)}function Is(e,t){let{view:n,layout:i,split:s}=e;if(!f("winter-tours").hidden)for(let m of f("winter-tours").querySelectorAll("button")){let v=m.dataset.winter;Kt(_n(v,i))===Kt(n)?m.setAttribute("aria-current","location"):m.removeAttribute("aria-current")}let o=p("city-north").querySelector("svg");o&&(o.style.transform=`rotate(${-n.heading}deg)`);let r=n.mode==="map",a=n.mode==="fly";T(p("city-plan"),r&&n.tilt===90);for(let m of di)T(p(`city-${m}`),n.mode===m);f("city-stick").hidden=r;let d=p("city-in"),c=p("city-out"),l=f("city-altitude");if(l.hidden===a&&(l.hidden=!a,d.replaceChildren(U(a?"altitude":"add")),c.replaceChildren(U(a?"altitude":"less")),M(d,a?"Подняться (+ или Page Up)":"Приблизить карту"),M(c,a?"Снизиться (− или Page Down)":"Отдалить карту")),a){let m=`${Math.round(n.distance)} м`;l.textContent!==m&&(l.textContent=m)}d.disabled=a?n.distance>=hi:!r||n.distance<=18,c.disabled=a?n.distance<=fi:r&&n.distance>=7200;let h=f("city-metre");if(h.hidden=!r,r){let m=t.frame(e).vertical*2*n.distance/Math.max(1,t.canvas.clientHeight),v=10**Math.floor(Math.log10(m*90)),k=v*([5,2,1].find(R=>R*v<=90*m)??1);h.style.width=`${k/m}px`,h.textContent=k>=1e3?`${N(k/1e3)} км`:`${N(k)} м`}let y=f("city-seam");y.hidden=i==="one",y.tabIndex=i==="curtain"?0:-1,y.setAttribute("aria-hidden",String(i!=="curtain")),y.setAttribute("aria-valuenow",String(Math.round(s))),y.setAttribute("aria-valuetext",`${Math.round(s)}% слева`),y.style.setProperty("--divide",`${i==="side"?50:s}%`)}var Cs=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function _s(e,t,n,i){let s=f("city-pins"),{layout:o,view:r,active:a,split:d}=e;if(s.hidden||r.mode!=="map"||r.tilt<24||r.distance<225){s.replaceChildren();return}let c=n.frame(e),l=n.canvas.clientWidth,h=n.canvas.clientHeight,y=p("city-names").getBoundingClientRect().right,m=l<600?3:6,v=[];for(let[R,_]of n.epochs.entries()){let P=w[_.index],F=_.positions,z=o==="one"?a:R===0?"a":"b",q=o==="side"?l/2:l*d/100,ee=R===1?q:0,se=R===0&&o!=="one"?q:l,te=tt(e.selected,_.index),ge=Cs.map(([ie,x])=>[u.sites[ie]?.row,x]);if(te){let ie=ge.find(([x])=>x===te)?.[1]??Rt(X(te));ge.unshift([te,ie.length>27?`${ie.slice(0,26)}…`:ie])}for(let[ie,x]of ge){if(!ie)continue;let L=X(ie);if(P<L[1]||P>=L[2])continue;let B=ie*16,Y=(t.forms.get(L[0])?.top??0)*F[B+6],oe=ws(c,F[B],F[B+1],F[B+2]+Y);if(oe.depth<60)continue;let V=oe.x*(o==="side"?l*.5:l)+(o==="side"?ee:0),re=oe.y*h,ae=x.length*3.9+15;if(!(V-ae<ee+10||V+ae>Math.min(l-76,se-10)||re<(V-ae<y+10?128:68)||re>h-(l<616?157:115))&&!v.some(xe=>Math.abs(xe.x-V)<ae+xe.half+15&&Math.abs(xe.y-re)<69)&&(v.push({id:ie,selected:ie===te,index:_.index,side:z,title:x,x:V,y:re,half:ae}),v.filter(xe=>xe.side===z).length>=m/(o==="one"?1:2)))break}}let k=new Map(Array.from(s.querySelectorAll("button"),R=>[R.dataset.pin,R]));for(let{id:R,selected:_,index:P,side:F,title:z,x:q,y:ee}of v){let se=`${F}-${R}`,te=k.get(se)??I("button",z);te.dataset.pin=se,te.dataset.row=String(R),te.style.left=`${Math.round(q)}px`,te.style.top=`${Math.round(ee)}px`,te.setAttribute("aria-current",String(_)),M(te,`${z} · ${w[P]}`),te.onclick=()=>i(R,P,F),te.isConnected||s.append(te),k.delete(se)}for(let R of k.values())R.remove()}var It=class{constructor(e,t,n){this.gl=e;let i=e.createProgram();H(i),this.program=i;for(let[s,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let r=e.createShader(s);if(H(r),e.shaderSource(r,o),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(r)??"Shader");e.attachShader(i,r),e.deleteShader(r)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(i)??"Pipeline")}gl;locations=new Map;program;at(e){return this.locations.has(e)||this.locations.set(e,this.gl.getUniformLocation(this.program,e)),this.locations.get(e)??null}use(e,t,n){let i=this.gl;i.useProgram(this.program),i.uniform3fv(this.at("eye"),e.eye),i.uniform3fv(this.at("rightAxis"),e.right),i.uniform3fv(this.at("upAxis"),e.up),i.uniform3fv(this.at("forwardAxis"),e.forward),i.uniform3fv(this.at("pivot"),t),i.uniform1f(this.at("span"),n);let{horizontal:s,vertical:o,near:r,far:a}=e;i.uniform4f(this.at("lens"),s,o,(a+r)/(a-r),-2*a*r/(a-r))}sampler(e,t,n){let i=this.gl;i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,n),i.uniform1i(this.at(e),t)}};function Ct(e,t=!1){let n=e.createTexture();H(n),e.bindTexture(e.TEXTURE_2D,n);for(let i of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,i,e.CLAMP_TO_EDGE);for(let i of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,i,t?e.LINEAR:e.NEAREST);return n}function Ds(e,t,n){let i=Ct(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.R16F,t.grid[0],t.grid[1],0,e.RED,e.FLOAT,n.values),i}function Ps(e,t,n){let i=Ct(e),s=t.slice(),o=w[n];for(let r=0;r<t.length;r+=16){let a=t[r+11]<=o&&o<t[r+15];if(s[r+3]=0,a&&o===2026){let d=X(r/16);s[r+3]=+(d[6]==="site")}s[r+11]=a?Math.cos(t[r+3]):2,s[r+15]=Math.sin(t[r+3]);for(let d=0;d<3;d++)s[r+8+d]=Math.sqrt(t[r+8+d]),s[r+12+d]=Math.sqrt(t[r+12+d])}return e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,1024,t.length/4096,0,e.RGBA,e.FLOAT,s),i}function tn(e,t){let n=Ct(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),n}var bi=class{constructor(e,t,n){this.gl=e,this.size=t;let i=e.createFramebuffer();H(i),this.buffer=i,e.bindFramebuffer(e.FRAMEBUFFER,i),this.depth=Ct(e,n),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,t,t,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,this.depth,0),n?(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE)):(this.color=Ct(e),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,t,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.color,0)),H(e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),e.bindFramebuffer(e.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function gi(e,t){let n=t?4:5,i=new Uint32Array(e.buffer,e.byteOffset,e.length),s=i.length/n;H(s>0&&Number.isInteger(s)&&s%3===0);let o=2**Math.ceil(Math.log2(2*s)),r=new Uint32Array(o),a=new Uint32Array(i.length),d=s<65535?new Uint16Array(s):new Uint32Array(s),c=0;for(let h=0;h<s;h++){let y=h*n,m=0;for(let k=0;k<n;k++)m=Math.imul(m^i[y+k],2654435761);let v=(m^m>>>16)&o-1;for(;r[v];){let k=(r[v]-1)*n,R=0;for(;R<n&&a[k+R]===i[y+R];)R++;if(R===n)break;v=v+1&o-1}if(!r[v]){for(let k=0;k<n;k++)a[c*n+k]=i[y+k];r[v]=++c}d[h]=r[v]-1}let l=a.subarray(0,c*n);return{packed:l,indices:d,bytes:l.byteLength+d.byteLength}}var _t=class{constructor(e,t,n){this.gl=e;let i=n?16:20,{packed:s,indices:o,bytes:r}=t instanceof Float32Array?gi(t,!!n):t;this.count=o.length;let a=e.createVertexArray(),d=e.createBuffer();H(a&&d),this.vao=a,this.buffer=d,this.elements=e.createBuffer(),this.bytes=r,this.indexType=o.BYTES_PER_ELEMENT===2?e.UNSIGNED_SHORT:e.UNSIGNED_INT,e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,s,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.elements),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o,e.STATIC_DRAW);for(let c=0;c<3;c++)e.enableVertexAttribArray(c);e.vertexAttribPointer(0,3,e.FLOAT,!1,i,0),e.vertexAttribPointer(1,4,e.UNSIGNED_BYTE,!1,i,12),n?(e.bindBuffer(e.ARRAY_BUFFER,n),e.vertexAttribPointer(2,1,e.FLOAT,!1,4,0),e.vertexAttribDivisor(2,1)):e.vertexAttribPointer(2,1,e.FLOAT,!1,i,16),e.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function wi(e,t,n,i){let s=[],o=Math.min(e-1,Math.max(0,Math.round(t))),r=a=>Math.max(1,Math.floor(Math.max(n*.43,Math.abs(a-o))/i));for(let a=o;a>0;a-=r(a))s.push(a);s.push(0),s.reverse();for(let a=o+r(o);a<e-1;a+=r(a))s.push(a);return o!==e-1&&s.push(e-1),s}function Os(e,t){let{forward:n,right:i,up:s,vertical:o,horizontal:r,eye:a}=e,c=[n,...[1,-1].flatMap(l=>[n.map((h,y)=>h*r+l*i[y]),n.map((h,y)=>h*o+l*s[y])])].map(([l,h,y])=>({nx:l,ny:h,bias:(l*(t.origin[0]-a[0])+h*(t.origin[1]-a[1])+y*((y>0?300:0)-a[2]))/t.cell}));return(l,h)=>{let y=0,m=t.grid[0]-1;for(let{nx:v,ny:k,bias:R}of c){let _=-(R+k*(k>0?h:l));if(v>0)y=Math.max(y,_/v);else if(v<0)m=Math.min(m,_/v);else if(_>0)return}if(y<=m)return[y,m]}}var Ns=class{constructor(e){this.gl=e,this.vao=e.createVertexArray(),this.buffer=e.createBuffer(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.UNSIGNED_SHORT,!1,4,0),e.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(e,t,n,i,s,o){let r=this.gl,a=o?15:36,d=wi(e.grid[0],(n-e.origin[0])/e.cell,s/e.cell,a),c=wi(e.grid[1],(i-e.origin[1])/e.cell,s/e.cell,a);this.count=(c.length-1)*(d.length*2+2);let l=new Uint16Array(this.count*2),h=0,y=Os(t,e);for(let m=1;m<c.length;m++){let v=y(c[m-1],c[m]);if(!v)continue;let k=0,R=d.length-1;for(;k+1<R&&d[k+1]<v[0];)k++;for(;R>k+1&&d[R-1]>v[1];)R--;l[h++]=d[k],l[h++]=c[m];for(let _=k;_<=R;_++){let P=d[_];l[h++]=P,l[h++]=c[m],l[h++]=P,l[h++]=c[m-1]}l[h++]=d[R],l[h++]=c[m-1]}r.bindBuffer(r.ARRAY_BUFFER,this.buffer),this.count=h/2,r.bufferData(r.ARRAY_BUFFER,l.subarray(0,h),r.DYNAMIC_DRAW)}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawArrays(e.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function xi(e,t,n,i,s){let o=t-e.eye[0],r=n-e.eye[1],a=i-e.eye[2],{right:d,up:c,forward:l,horizontal:h,vertical:y}=e,m=o*l[0]+r*l[1]+a*l[2];return m+s<e.near||Math.abs(o*d[0]+r*d[1])>m*h+s*(1+h)||Math.abs(o*c[0]+r*c[1]+a*c[2])>m*y+s*(1+y)?1/0:Math.max(m,.1)}var Us=1024*1024,Dt=56*Us,zs=3,Ls=18,js=class{constructor(e,t,n,i){this.world=t,this.redraw=n,this.notice=i,this.gl=e,this.instances=e.createBuffer();for(let{key:s,form:o,coarse:r}of t.groups)this.base.set(s,new _t(e,o.data,this.instances)),r&&this.overview.set(s,new _t(e,r.data,this.instances));for(let[s,o]of t.tiles){let r=`city3d-tile-${s}.bin`;this.streets.push({rows:o,batch:new _t(e,mi(t.forms,o)),name:r})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(e,t){this.wanted.set(e,Math.max(t,this.wanted.get(e)??0));let n=this.detailed.get(e);return n&&(this.detailed.delete(e),this.detailed.set(e,n)),n}beginFrame(){if(this.staged.size){let e=new Set(this.ranked());for(let[t,n]of this.staged){if(!e.has(t))continue;for(let[s,o]of this.detailed){if(this.used+n.bytes<=Dt)break;e.has(s)||(this.used-=o.bytes,o.dispose(),this.detailed.delete(s))}H(this.used+n.bytes<=Dt);let i=new _t(this.gl,n,t.startsWith("mesh-")?this.instances:void 0);this.detailed.set(t,i),this.used+=i.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let e=Dt,t=[];for(let[n]of Array.from(this.wanted).sort((i,s)=>s[1]-i[1])){let i=this.costs.get(n)??0;if(!(i>e)&&(e-=i,t.push(n),t.length===Ls))break}return t}schedule(e){let t=this.ranked();this.priorities=new Set(t);for(let[i,s]of this.running)this.priorities.has(i)||s.abort();let n=t.some(i=>this.blocked.has(i));this.failed!==n&&(this.failed=n,this.notice(n)),this.queue=t.filter(i=>!this.detailed.has(i)&&!this.blocked.has(i)&&!this.running.has(i)),e?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<zs&&this.queue.length;){let e=this.queue.shift();if(!e)break;let t=new AbortController;this.running.set(e,t);let n=t.signal;this.world.detail(e,n).then(i=>{if(n.aborted||!this.priorities.has(e))return;H(i.byteLength<=Dt);let s=gi(i,e.startsWith("mesh-"));H(s.bytes<=Dt),this.costs.set(e,s.bytes),this.staged.set(e,s)}).catch(()=>{n.aborted||this.blocked.add(e)}).finally(()=>{this.running.delete(e),(!n.aborted||this.priorities.has(e))&&this.redraw(),this.drain()})}}list(e,t,n,i,s=!1){let{positions:o}=e,r=w[e.index],a=new Float32Array(this.world.meta.count),d=0,c=[],l=n/(t.vertical*2),h=s&&t.eye[2]<110,y=(m,v)=>{let k=m*16;if(r<o[k+11]||r>=o[k+15])return 1/0;let R=o[k],_=o[k+1],P=o[k+2];if(i){let F=1.42*i.span+v+90;return Math.abs(R-i.pivot[0])<F&&Math.abs(_-i.pivot[1])<F?i.span:1/0}return xi(t,R,_,P,v)};for(let m of this.streets){let v=1/0;for(let R of m.rows){let _=this.world.forms.get(X(R)[0]);v=Math.min(v,y(R,_?.radius??100))}if(!Number.isFinite(v)||h&&v>1400)continue;let k=!i&&v<l*(s?.36:1.1)?this.ask(m.name,l*15/v):void 0;c.push({batch:k||m.batch,first:0,count:0})}for(let m of this.world.groups){let{key:v,form:k,plant:R}=m,_=e.december&&Ji(v);_&&!this.bare.has(v)&&this.bare.set(v,[!1,!0].map(ie=>new _t(this.gl,es(e.december,k.top,ie),this.instances)));let P=_?this.bare.get(v)[0]:this.base.get(v),F=_?this.bare.get(v)[1]:this.overview.get(v);if(!P)continue;let z=[],q=[],ee,se=d,te=`mesh-${v}.bin`,ge=Object.hasOwn(u.sites,v);for(let ie of m.rows){let x=ie*16,L=k.radius*Math.max(o[x+4],o[x+5],o[x+6]),B=y(ie,L);if(!Number.isFinite(B)||h&&!ge&&B>(R?780:1150))continue;let Y=l*L/B;if(!(Y<(s?R?2.4:1.7:.7))){if(!i&&!_&&(ge?Y>45:R?B<29&&z.length<4:Y>90&&B<105)&&(ee=this.ask(te,ge?Y*3:R?30/B:Y*.14),ee&&!s)){z.push(ie);continue}F&&Y>(_?52:R?18:ge?12:9)*(s?2:1)?q.push(ie):a[d++]=ie}}d>se&&c.push({batch:F??P,first:se,count:d-se}),q.length&&(c.push({batch:P,first:d,count:q.length}),a.set(q,d),d+=q.length),z.length&&ee&&(c.push({batch:ee,first:d,count:z.length}),a.set(z,d),d+=z.length)}return{objects:c,ids:a.subarray(0,d)}}draw({objects:e,ids:t}){let n=this.gl;n.bindBuffer(n.ARRAY_BUFFER,this.instances),n.bufferData(n.ARRAY_BUFFER,t,n.STREAM_DRAW);for(let{batch:i,first:s,count:o}of e)n.bindVertexArray(i.vao),o?(n.vertexAttribPointer(2,1,n.FLOAT,!1,4,s*4),n.drawElementsInstanced(n.TRIANGLES,i.count,i.indexType,0,o)):n.drawElements(n.TRIANGLES,i.count,i.indexType,0);n.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let e of this.running.values())e.abort();for(let e of this.streets)e.batch.dispose();for(let e of this.base.values())e.dispose();for(let e of this.overview.values())e.dispose();for(let e of this.bare.values())for(let t of e)t.dispose();for(let e of this.detailed.values())e.dispose();this.gl.deleteBuffer(this.instances)}},Be=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Ye=`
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
`;function Bs(e){return e.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var nn=`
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
`,Ai=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,Mi=Ai+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,$s=`${Be+Ye}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,qs=`${Be+Ye+nn}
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
`,Ei=`${Be+Ye}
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
`,ki=`${Be+Ye+nn+Mi+vn}
#ifdef HISTORICAL_FINISH
${Xn}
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
    if(z>.13 && strength>0.){
      // Only mapped garden paving gets setts. Earth and compacted paths
      // retain their actual footprint and colour, including the bare banks.
      bool paved=garden.a>.95 && distance(garden.rgb,pavingRGB)<.008;
      float grass=smoothstep(.005,.07,paint.g-paint.r);
      float reliefWeight=strength*mix(1.,.34,grass)*smoothstep(.13,.5,z);
      float rough;
      relief(paved?5:4,world.xy,world,reliefWeight,paint,n,rough);
      c=max(0.,dot(n,sun));
      paint+=sheen(n,viewDir,rough)*shadow*reliefWeight;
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
	paint*=mix(vec3(1.05,1.015,.96),vec3(.92,1.,.98),verdant);
	if(!moving&&dist<175.){
		float close=1.-smoothstep(5.,58.,dist);
		vec2 p=world.xy;
		grain=(hash(floor(p*47.))-.5)*close;
#ifdef HISTORICAL_FINISH
        grain*=1.-strength*.86;
#endif
		float mottling=(noiseAt(p*1.14)-.5)*.8+(noiseAt(p*4.93)-.5)*.52;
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
`,Ti=`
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
`,Xs=`${Be+Ye+Ti}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,Hs=`${Be}void main(){}`,Ri=`${Be+Ye+Ti}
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
`,Fi=`${Be+Ye+nn+Mi+vn}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${Xn}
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
    if(selected==number)rgb=mix(rgb,vec3(1.,.63,.18),.32);
    color=vec4(mist(rgb,world),1.);
    return;
  }
#endif
  if(december){
    vec3 rgb=nightBuilding(world,local,n,v,tint,kind,number,lit,pane,landmark>0);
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
}`;function Dn(e,t,n,i){let s=t==="one"?e:Math.round(e*(t==="side"?.5:n/100)),o=i===0?0:s,r=i===0?s:e;return t==="side"?{left:o,width:r-o,start:o,end:r}:{left:0,width:e,start:o,end:r}}function Si(e,t){let n=(i,s)=>new It(e,i,t?Bs(s):s);return{sky:n($s,qs),objects:n(Ri,Fi),land:n(Ei,ki)}}let Ii=[-512,-768,1408,1536];function Vs(e,t,n){let[i,s,o,r]=Ii,a=I("canvas"),d=1.25;a.width=o*d,a.height=r*d;let c=a.getContext("2d");H(c),c.setTransform(d,0,0,d,-i*d,-s*d),c.lineJoin=c.lineCap="round";function l(m){c.beginPath();for(let[v,k]of m)c.lineTo(v,k)}let h=m=>"rgb("+t.surfaces[m].join(",")+")";for(let m of n)for(let[v,k]of t.gardens[m].plots)l(k),c.fillStyle=h(v),c.fill();for(let m of n)for(let[v,k,R]of t.gardens[m].ways)l(R),c.lineWidth=k,c.strokeStyle=h(v),c.stroke();let y=tn(e,a);return a.width=a.height=1,y}var Gs=class{constructor(e,t,n,i){this.canvas=e,this.world=t;let s=e.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!s||s.getParameter(s.MAX_TEXTURE_SIZE)<Math.max(...t.meta.paint))throw new Error("WebGL 2");this.gl=s,this.still=Si(s,!1),this.movement=Si(s,!0),this.depths=new It(s,Xs,Hs),this.sample=new bi(s,1,!1),this.terrain=new Ns(s),this.houses=new js(s,t,n,i),s.disable(s.DITHER),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),this.check()}canvas;world;still;movement;finishes;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(e,t){let n=!this.finishes&&e.some(l=>w[l]<2026),i=n&&matchMedia("(pointer: coarse)").matches,s=this.world.prepare(e,this.epochs,t),[o,r]=n?await Promise.all([s,Vi(i?128:256,t)]):[await s,void 0],a=new Set(o.flatMap(l=>l.covers)),d=Array.from(a).filter(l=>!this.covers.has(l)||!this.crops.has(l)&&o.some(h=>w[h.index]<2026&&h.covers.includes(l))),c=new Map;try{let l=await Promise.all(d.map(h=>Me(`city3d-cover-${h}.webp`,t)));for(let[h,y]of d.entries()){t.throwIfAborted();let m=await createImageBitmap(new Blob([l[h]],{type:"image/webp"}));c.set(y,m),H(m.width===this.world.meta.paint[0]&&m.height===this.world.meta.paint[1])}return t.throwIfAborted(),this.stage(o,c,r,i),o}finally{for(let l of c.values())l.close()}}stage(e,t,n,i){let s=this.gl;try{n&&!this.finishes&&(this.finishes=Gi(s,It,{objectVertex:Ri,objectFragment:Fi,landVertex:Ei,landFragment:ki},this.world.plan.palette,i,n));for(let[o,r]of t)this.covers.has(o)||this.covers.set(o,tn(s,r)),e.some(a=>w[a.index]<2026&&a.covers.includes(o))&&this.crops.set(o,ns(r,this.world.meta,bn));for(let o of e)this.lands.has(o.surface.era)||this.lands.set(o.surface.era,Ds(s,this.world.meta,o.surface)),this.gardens.has(o.gardenKey)||this.gardens.set(o.gardenKey,Vs(s,this.world.plan,o.gardens)),this.layers.has(o)||this.layers.set(o,{december:o.december?new mn(s,o.december,{Pipeline:It,header:Be,lens:Ye,air:nn,paint:tn}):void 0,poses:Ps(s,o.positions,o.index),shadows:new bi(s,1536,!0),centre:[0,0,0],span:0});this.check()}catch(o){throw this.release(this.epochs),o}this.epochs=e,this.lastFrame=void 0,this.lists.clear(),this.release(e)}release(e){e.some(t=>w[t.index]<2026)||(this.finishes?.dispose(),this.finishes=void 0);for(let[t,n]of this.layers)e.includes(t)||(n.december?.dispose(),this.gl.deleteTexture(n.poses),n.grass?.dispose(),n.shadows.dispose(),this.layers.delete(t));for(let[t,n]of this.lands)e.some(i=>i.surface.era===t)||(this.gl.deleteTexture(n),this.lands.delete(t));for(let[t,n]of this.gardens)e.some(i=>i.gardenKey===t)||(this.gl.deleteTexture(n),this.gardens.delete(t));for(let t of this.crops.keys())e.some(n=>w[n.index]<2026&&n.covers.includes(t))||this.crops.delete(t);for(let[t,n]of this.covers)e.some(i=>i.covers.includes(t))||(this.gl.deleteTexture(n),this.covers.delete(t))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let e=this.gl,t=performance.now()-this.submitted;return e.clientWaitSync(this.fence,0,0)===e.TIMEOUT_EXPIRED?(t>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&t<33&&++this.fastFrames>=16&&(this.slow=!1),e.deleteSync(this.fence),this.fence=null,!1)}shadow(e,t,n,i,s){let o=this.gl,r=Re(i)?142:i.mode==="fly"?C(i.distance*3,142,3200):C(i.distance*.78,72,3200),a=Re(i)?52:i.mode==="fly"?r/3:0,d=n.forward[0]*a,c=n.forward[1]*a,l=[i.x+d,i.y+c,17];t.span>0&&(Math.abs(r-t.span)<r*.16&&Math.hypot(t.centre[0]-l[0],t.centre[1]-l[1])<r*.15||s)||(t.centre=l,t.span=r,o.bindFramebuffer(o.FRAMEBUFFER,t.shadows.buffer),o.disable(o.SCISSOR_TEST),o.viewport(0,0,t.shadows.size,t.shadows.size),o.clear(o.DEPTH_BUFFER_BIT),this.depths.use(n,l,r),this.depths.sampler("poses",0,t.poses),this.houses.draw(this.houses.list(e,n,t.shadows.size,{span:r,pivot:l})))}render(e,t,n,i,s=!1){let o=this.gl,r=this.layers.get(e),a=this.lands.get(e.surface.era),d=this.covers.get(e.covers[0]),c=this.covers.get(e.covers[1]);H(r&&a&&d&&c);let{centre:l,span:h}=r,y=s?this.movement:this.still,{sky:m}=y,v=!i&&w[e.index]<2026,{land:k,objects:R}=v?this.finishes:y,_=F=>{F.use(t,l,h),o.uniform1i(F.at("december"),+!!r.december),F.sampler("lamps",5,r.december?.map??d),F.sampler("streets",6,r.december?.roads??d)};_(k),v&&(this.finishes.bind(k,s),o.uniform3fv(k.at("pavingRGB"),this.world.plan.surfaces.paving.map(F=>F/255))),k.sampler("elevation",0,a),k.sampler("firstCover",1,d),k.sampler("secondCover",2,c),k.sampler("shade",3,r.shadows.depth),k.sampler("gardenCover",4,this.gardens.get(e.gardenKey)),o.uniform4fv(k.at("gardenBounds"),Ii),o.uniform1i(k.at("picking"),Number(i)),o.uniform3f(k.at("grid"),...this.world.meta.origin,this.world.meta.cell),o.uniform1f(k.at("blend"),e.blend),this.terrain.draw(),_(R),v&&this.finishes.bind(R,s),R.sampler("poses",0,r.poses),R.sampler("shade",3,r.shadows.depth),o.uniform1i(R.at("picking"),Number(i)),o.uniform1i(R.at("selected"),tt(n.selected,e.index)??0),!i&&!this.lists.has(e)&&this.lists.set(e,this.houses.list(e,t,this.canvas.height,void 0,s));let P=this.lists.get(e);if(H(P),this.houses.draw(P),!i){let F=w[e.index];if(F<2026){let[z,q,ee]=t.eye,[se,te,ge,ie]=bn;z>se-42&&z<se+ge+42&&q>te-42&&q<te+ie+42&&ee-e.surface.level(z,q)<52&&(r.grass??=new yn(o,os(It,o,Be,Ye,Ai),tn,is(this.world,e,F,X,this.crops,bn),this.world.meta,e.surface),r.grass.draw(t,r)&&(this.windy=!0))}_(m),o.bindVertexArray(null),o.drawArrays(o.TRIANGLES,0,3)}r.december?.draw(t,i,xi,s)}surface(){let e=this.epochs[0].surface,t=this.epochs[1]?.surface;return t&&t!==e?{...e,level:(n,i)=>Math.max(e.level(n,i),t.level(n,i))}:e}frame(e){let t=this.canvas,n=t.clientWidth/Math.max(t.clientHeight,1)/(e.layout==="side"?2:1);return Jt(e.view,this.surface(),n)}draw(e,t=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:n,gl:i}=this,s=n.clientWidth,o=n.clientHeight;if(!s||!o||!this.epochs.length)return;let r=Math.min(window.devicePixelRatio,2,Math.sqrt((t?this.slow?154e3:295e3:235e4)/(s*o))),a=Math.max(2,Math.round(s*r)),d=Math.max(2,Math.round(o*r));(n.width!==a||n.height!==d)&&(n.width=a,n.height=d),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let c=this.frame(e),{view:l}=e;this.terrain.arrange(this.world.meta,c,l.x,l.y,Re(l)?0:l.distance,t);for(let[h,y]of this.epochs.entries()){let m=Dn(a,e.layout,e.split,h);if(m.start===m.end)continue;let v=this.layers.get(y);H(v),this.shadow(y,v,c,l,t),i.bindFramebuffer(i.FRAMEBUFFER,null),i.enable(i.SCISSOR_TEST),i.scissor(m.start,0,m.end-m.start,d),i.viewport(m.left,0,m.width,d),i.clear(i.DEPTH_BUFFER_BIT),this.render(y,c,e,!1,t)}i.disable(i.SCISSOR_TEST),t||this.check(),this.lastFrame={frame:c,display:{...e,view:{...e.view}}},this.houses.schedule(t),this.fence&&i.deleteSync(this.fence),this.submitted=performance.now(),this.fence=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),i.flush(),this.windy&&!t&&this.epochs.every(h=>w[h.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Je,80))}pick(e,t){if(!this.lastFrame)return;let{display:n,frame:i}=this.lastFrame,{canvas:s,gl:o}=this,r=C(Math.floor(e*s.width),0,s.width-1),a=C(Math.floor((1-t)*s.height),0,s.height-1),d=r<Dn(s.width,n.layout,n.split,0).end?0:1,c=Dn(s.width,n.layout,n.split,d);o.bindFramebuffer(o.FRAMEBUFFER,this.sample.buffer),o.viewport(c.left-r,-a,c.width,s.height),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT);let l=this.epochs[d];this.render(l,i,n,!0);let h=new Uint8Array(4);o.readPixels(0,0,1,1,o.RGBA,o.UNSIGNED_BYTE,h),o.bindFramebuffer(o.FRAMEBUFFER,null),this.check();let y=h[0]+h[1]*256+h[2]*65536,m=n.layout==="one"?n.active:d===0?"a":"b";return{row:y,index:l.index,side:m}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let e of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(e.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},$e=24,Ci=(e,t)=>Math.floor(e/$e)+1024*Math.floor(t/$e),qe=.34,_i=9;function sn(e,t,n,i,s=qe){let o=n-e,r=i-t,a=Math.min(1,Math.max(0,-(e*o+t*r)/Math.max(1e-6,o*o+r*r))),d=e+a*o,c=t+a*r;return d*d+c*c<s*s}function Ws(e,t,n,i,s,o){let r=Math.cos(t[n+3]),a=Math.sin(t[n+3]),d=i*r+s*a,c=s*r-i*a,l=t[n+4],h=t[n+5],y=t[n+6],m=e.data;for(let v=0;v<m.length;v+=12){let k=m[v]*l-d,R=m[v+4]*l-d,_=m[v+8]*l-d;if(Math.max(k,R,_)<-qe||Math.min(k,R,_)>qe)continue;let P=m[v+1]*h-c,F=m[v+5]*h-c,z=m[v+9]*h-c;if(Math.max(P,F,z)<-qe||Math.min(P,F,z)>qe||Math.max(m[v+2],m[v+6],m[v+10])*y+d*t[n+7]<o+.22)continue;let q=k*F-R*P,ee=R*z-_*F,se=_*P-k*z;if(q>0&&ee>0&&se>0||q<0&&ee<0&&se<0||sn(k,P,R,F)||sn(R,F,_,z)||sn(_,z,k,P))return!0}return!1}var Ys=class{constructor(e,t){this.world=e,this.epoch=t;for(let s of t.december?.barriers??[]){let[o,r,a,d,c]=s,l=qe+c;for(let h=Math.floor((Math.min(r,d)-l)/$e);h<=Math.floor((Math.max(r,d)+l)/$e);h++)for(let y=Math.floor((Math.min(o,a)-l)/$e);y<=Math.floor((Math.max(o,a)+l)/$e);y++){let m=1024*h+y;this.fences.has(m)||this.fences.set(m,[]),this.fences.get(m).push(s)}}let n=t.positions,i=w[t.index];for(let s=1;s<=e.meta.count;s++){let o=s*16;if(i<n[o+11]||i>=n[o+15])continue;let r=X(s);if(r[6]==="navigation"||r[0]==="reed")continue;let a=e.forms.get(r[0]);if(!a)continue;let d=this.tree(r)?Math.max(_i,qe+.23*n[o+4]):a.radius*Math.max(n[o+4],n[o+5])+qe,c=n[o],l=n[o+1];for(let h=Math.floor((l-d)/$e);h<=Math.floor((l+d)/$e);h++)for(let y=Math.floor((c-d)/$e);y<=Math.floor((c+d)/$e);y++){let m=1024*h+y,v=this.occupants.get(m)??[];v.push(s),this.occupants.set(m,v)}}}world;epoch;occupants=new Map;fences=new Map;tree(e){if(["garden-lime","orchard-apple","garden-spruce"].includes(e[0]))return!0;let t=e[6];return t==="tree"||t==="garden"||t==="grove"||t==="avenue"}free(e,t,n){let s=this.epoch.surface.level(e,t);if(s<=.18)return!1;for(let[r,a,d,c,l]of this.fences.get(Ci(e,t))??[])if(sn(r-e,a-t,d-e,c-t,qe+l))return!1;let o=this.epoch.positions;for(let r of this.occupants.get(Ci(e,t))??[]){let a=r*16,d=X(r),c=e-o[a],l=t-o[a+1];if(this.tree(d)){if(c*c+l*l<Math.max(n,qe+.23*o[a+4])**2)return!1;continue}let h=this.world.forms.get(d[0]);if(h&&Ws(h,o,a,c,l,s-o[a+2]))return!1}return!0}},Ks=class{constructor(e,t){this.epochs=t,this.obstacles=Array.from(new Set(t),n=>new Ys(e,n))}epochs;obstacles;walkable(e,t,n=0){return this.obstacles.every(i=>i.free(e,t,n))}arrive(e){if(this.walkable(e.x,e.y))return e.tilt=-6,!0;let t=C(e.distance*.4,18,78);for(let n of[Math.min(_i,t*.12),0])for(let i of[1,.68,1.35,.4]){let s=t*i;for(let o of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let r={...e,heading:e.heading+o};if(ut(r,0,-s),!this.walkable(r.x,r.y,n))continue;let a={...r},d=0;for(;d<s*.54&&(ut(a,0,1.5),!!this.walkable(a.x,a.y,n));)d+=1.5;if(!(d<s*.54))return Object.assign(e,r,{tilt:s>45?-15:-10}),!0}}return this.find(e)?(e.tilt=-4,!0):!1}find(e){if(this.walkable(e.x,e.y))return!0;for(let t=1;t<=180;t+=t<22?1:3){let n=Math.min(96,Math.ceil(t*5));for(let i=0;i<n;i++){let s={...e},o=i*Math.PI*2/n;if(ut(s,t*Math.sin(o),-t*Math.cos(o)),this.walkable(s.x,s.y))return e.x=s.x,e.y=s.y,!0}}return!1}move(e,t,n){let i={...e};ut(i,t,n);let s=Math.ceil(Math.hypot(t,n)/.22);if(!s)return;let o=(i.x-e.x)/s,r=(i.y-e.y)/s,a=(d,c)=>!this.walkable(d,c)||this.epochs.some(({surface:l})=>Math.abs(l.level(e.x,e.y)-l.level(d,c))>.25)?!1:(e.x=d,e.y=c,!0);for(let d=0;d<s&&!(!a(e.x+o,e.y+r)&&!(o&&a(e.x+o,e.y))&&(!r||!a(e.x,e.y+r)));d++);}},Fe=f("city"),fe=f("city-map"),Di=["one","side","curtain"],Ie,le,Xe,$={view:{...Ft},layout:"one",split:50,selected:0,active:"b"},Pn,De,nt=0,on=0,Pi=0,Pt=0,On=0,Oi=0,rn=!1,an=!1,cn=!1,ye=!1,Ot,Nt=0;function Pe(e="",t,n=!1){clearTimeout(Oi);let i=f("city-status");i.hidden=!e,i.toggleAttribute("data-blocking",n),f("city-message").textContent=e;let s=p("city-retry");s.hidden=!t,s.onclick=t??null}function Ut(){cn?Pe("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{cn=!1,le?.retry(),Pe()}):Pe()}function zt(e){De||!ye||(Pe(e),Oi=window.setTimeout(Ut,2900))}function Js(e){cn=e,!De&&ye&&Ut()}function Lt(){rn=!1,clearTimeout(Pi);let e=p("city-play");e.replaceChildren(U("play")),M(e,"Запустить смену лет")}function Nn(){nt=J[Z],en($,nt),document.querySelector("dialog[open]")||ht()}function Ni(e){e.set("mode","3d"),e.set("camera",Kt($.view)),$.selected&&e.set("selected",String($.selected)),$.layout!=="one"?e.set("view",$.layout):e.delete("view"),$.layout==="curtain"&&e.set("split",String(Math.round($.split*10)/10)),f("city-pins").hidden&&e.set("labels","0")}function ln(){clearTimeout(on),on=0,De&&(De.abort(),De=void 0,Fe.setAttribute("aria-busy","false"),Ut())}function Ke(){Lt(),ye&&(ln(),Ot(),en($,J[Z]),nt=J[Z])}function Un(){ye=!1,Pn?.abort(),Pn=void 0,ln(),Lt(),Ot(),cancelAnimationFrame(Pt),Pt=0,clearTimeout(On),an=!1,Xe=void 0,le?.dispose(),le=void 0,fe.width=fe.height=1;for(let e of["dates","renderer","view","selected"])delete fe.dataset[e];f("city-pins").replaceChildren(),cn=!1,Pe()}function zn(e){for(let t of Fe.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))t.inert=!e}function it(e){let t=new URLSearchParams;Ni(t),Un(),zn(!1),Fe.setAttribute("aria-busy","false"),Pe(e,()=>{jn(t)},!0)}function Qs(){Fe.hidden||(Nt++,Un(),A(),Fe.hidden=!0,delete D.dataset.city)}function Zs(){Ke()}function Je(){!ye||Pt||document.hidden||(Pt=requestAnimationFrame(()=>{if(Pt=0,le?.busy())return Je();Ui()}))}function Ui(){if(!(!ye||!le||!Ie||document.hidden))try{le.draw($,an),Is($,le),_s($,Ie,le,ji),fe.dataset.renderer="WebGL2",fe.dataset.gardens=le.epochs.map(e=>e.gardens.join(" ")).join(","),fe.dataset.dates=le.epochs.map(e=>w[e.index]).join(","),fe.dataset.view=Kt($.view),fe.dataset.selected=String($.selected)}catch{it("Браузер прервал отрисовку карты. Повторите попытку.")}}function dn(){ye&&(Re($.view)||(Xe=void 0),an=!0,Je(),clearTimeout(On),On=window.setTimeout(()=>{an=!1,Je(),document.querySelector("dialog[open]")||ht()},145))}function zi(e,t=!1){return!Ie||!le?!1:(Xe=new Ks(Ie,le.epochs),(t?Xe.arrive($.view):Xe.find($.view))?($.view.mode=e,St($.view,Ie.meta),!0):(Xe=void 0,!1))}function eo(e){if(!ye)return;let t=$.view;if(De||Ut(),e==="map"||t.mode===e)Ot(),Zt(t);else if(e==="fly")t.distance=Re(t)?60:C(t.distance*.18,60,300),t.tilt=C(t.tilt,24,55),t.mode=e,zt("Меняйте высоту стрелками справа или клавишами + и −.");else if(Re(t))t.mode=e;else if(zi(e,!0))zt("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{zt("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}fe.focus({preventScroll:!0}),dn()}function to(e){if(!e||!Ie||!le)return;let t=le.epochs[$.layout==="one"||Z==="a"?0:1];e=tt(e,t.index)??e;let n=e*16,s=(Ie.forms.get(X(e)[0])?.radius??25)*Math.max(...t.positions.subarray(n+4,n+7)),o=fe.clientWidth/Math.max(1,fe.clientHeight)/($.layout==="side"?2:1);$.view=St({x:t.positions[n],y:t.positions[n+1],distance:C(s*3.25/Math.min(1,Math.max(.5,o)),55,1200),heading:-30,tilt:39,mode:"map"},Ie.meta),Xe=void 0}function Ln(e={}){return{dates:{...J},layout:$.layout,active:Z,selected:$.selected,...e}}function jt(e){return Ln({dates:{...J,[Z]:e}})}function no(){if(rn){if(J[Z]===O)return Lt();Pi=window.setTimeout(()=>{st(jt(J[Z]+1))},725)}}async function st(e){let t=le;if(!t)return!1;ln();let n=new AbortController;De=n;let{dates:i}=e,s=e.layout==="one"?[i[e.active]]:[i.a,i.b],o=t.epochs.length===s.length&&t.epochs.every((r,a)=>r.index===s[a]);Fe.setAttribute("aria-busy","true"),ye&&!o&&Pe(`Загружаем ${s.map(r=>w[r]).join(" и ")}…`);try{o||await t.prepare(s,n.signal)}catch{if(De!==n||le!==t)return!1;if(n.abort(),De=void 0,Lt(),Fe.setAttribute("aria-busy","false"),!ye)throw new Error("Initial terrain unavailable");return Nn(),Pe("Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",()=>{st(e)}),!1}if(De!==n||le!==t)return!1;De=void 0;try{let r=!ye;Tt(w[i.a],w[i.b],e.active),$={...$,active:e.active,layout:e.layout,selected:e.selected},e.focus?to(e.selected):o||(Xe=void 0);let a=!1;return Re($.view)&&!Xe&&!zi($.view.mode)&&(Ot(),Zt($.view),a=!0),Fe.setAttribute("aria-busy","false"),ye=!0,r&&zn(!0),Ut(),Nn(),Ui(),ye?(a&&zt("Берег изменился. Камера поднялась над городом."),no(),!0):!1}catch{return it("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Bt(e,t=!1){if(!ye)return;Lt(),ln(),kt(),nt=C(e,0,O),en($,nt);let n=()=>{st(jt(nt))};t?on=window.setTimeout(n,90):n()}function Li(e){Ke(),Tt(w[J.a],w[J.b],e),$.active=e,Nn()}function ji(e,t,n){!le||!ye||(Li(n),e===Hn&&w[t]===2026?(p("city-places").click(),f("winter-notes").open=!0):e>0&&Ie&&e<=Ie.meta.count?Et(e,t):($.selected=0,ht(),Je(),zt("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function io(e,t){if(!(!le||!ye))try{let n=le.pick(e,t);n&&ji(n.row,n.index,n.side)}catch{it("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function jn(e){let t=u.city;if(!t)return!1;let n=++Nt;Fe.hidden||Un(),D.dataset.city="true",Fe.hidden=!1,Fe.setAttribute("aria-busy","true");let i=Di.find(c=>c===e.get("view"))??(e.has("compare")&&!e.has("mode")?"side":"one"),s=Number(e.get("split")??50),o=Number.isFinite(s)?C(s,0,100):50;$={layout:i,active:Z,split:o,selected:0,view:Sn(e.get("camera"),t,Tn(fe.clientWidth,fe.clientHeight))};let r=e.get("winter");w[J[Z]]===2026&&!e.has("camera")&&Object.hasOwn(u.december,r)&&($.view=_n(r,i));let a=e.get("labels")!=="0";T(p("city-names"),a),f("city-pins").hidden=!a,f("city-seam").hidden=!0,f("city-stick").hidden=!0,en($,J[Z]),zn(!1),A({save:Ni,stop:Ke,choose:Bt,inspect:(c,l)=>st({...jt(l),selected:c})}),Pe("Открываем 3D-карту Ярославля…",void 0,!0);let d=new AbortController;Pn=d;try{if(!fe.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1}))return it("3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."),!1;if(!window.isSecureContext||!crypto.subtle)return it("Откройте атлас через HTTPS, на localhost или из автономного файла."),!1;let c=performance.now(),l=0,h=0,y=R=>{l+=R;let _=Math.floor(l/1e6);n!==Nt||d.signal.aborted||_<=h||performance.now()-c<3500||(h=_,Pe(`Загружаем 3D-карту… Получено ${_} МБ`,void 0,!0))},m=Ie??await ks.load(d.signal,y);if(d.signal.aborted||n!==Nt)return!1;Ie=m,le=new Gs(fe,m,Je,Js);let v=Number(e.get("focus")??e.get("selected")),k=Number.isSafeInteger(v)&&v>0&&v<=t.count?v:0;return await st(Ln({selected:k,focus:e.has("focus")}))}catch{return n===Nt&&!d.signal.aborted&&(d.abort(),it(u.offline?"Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком.":"Не удалось загрузить 3D-карту. Проверьте подключение и нажмите «Повторить».")),!1}}function so(e,t){if(g){Ke(),st({...jt(t),selected:e,focus:!0});return}let n={...J,[Z]:t};Tt(w[n.a],w[n.b],Z),jn(new URLSearchParams({focus:String(e)}))}function oo(){if(!u.city)return;p("city-guide").onclick=()=>gt("city-help"),p("city-search").onclick=()=>li(),p("city-dates").onclick=si,p("city-prev").onclick=()=>Bt(nt-1),p("city-next").onclick=()=>Bt(nt+1),p("city-names").onclick=()=>{let t=f("city-pins");t.hidden=!t.hidden,T(p("city-names"),!t.hidden),ht(),Je()};for(let t of["a","b"])p(`city-${t}`).onclick=()=>{$.layout==="one"?si():Li(t)};for(let t of Di)p(`city-${t}`).onclick=()=>{Ke(),st(Ln({layout:t}))};let e=b("city-year");e.oninput=()=>Bt(e.valueAsNumber,!0),e.onchange=()=>{on&&Bt(e.valueAsNumber)},p("city-play").onclick=()=>{if(rn)return Ke();Ke(),rn=!0;let t=p("city-play");t.replaceChildren(U("pause")),M(t,"Приостановить смену лет"),st(jt(J[Z]===O?0:J[Z]+1))},Ss(t=>{$.view=t,$.selected=0,dn()},t=>{$.split=t,dn()}),Ot=Ts(fe,{current:()=>le&&ye?{renderer:le,display:$,streets:Xe}:void 0,move:dn,travel:eo,exit:Zs,pick:io}),fe.addEventListener("webglcontextlost",t=>{t.preventDefault(),Fe.hidden||it("Графическая память недоступна. После восстановления нажмите «Повторить».")}),fe.addEventListener("webglcontextrestored",()=>{!Fe.hidden&&!ye&&it("Графика восстановлена. Сейчас можно открыть карту снова.")}),window.addEventListener("resize",Je),document.addEventListener("visibilitychange",()=>{g&&(document.hidden?Ke():Je())})}function ro(){let e=f("download");e.download="yaroslavl-centre.json.gz",e.href=me("centre.json.gz"),j(f("bibliography"),Object.keys(u.sources));for(let t of document.querySelectorAll("dialog")){let n=t.querySelector(".close");n&&(n.onclick=()=>t.close()),t.addEventListener("click",i=>{if(i.target!==t)return;let s=t.getBoundingClientRect();(i.clientX<s.left||i.clientX>s.right||i.clientY<s.top||i.clientY>s.bottom)&&t.close()})}}var Bn=0,Bi=Promise.resolve();async function $i(e){let t=++Bn;g?.stop(),kt();let n=document.querySelectorAll("dialog[open]");if(n.length&&(Bi=Promise.all(Array.from(n,h=>new Promise(y=>{h.addEventListener("close",()=>y(),{once:!0}),h.close()})))),await Bi,t!==Bn)return;let i=new URLSearchParams(e);Qs();let[s,o]=(i.get("compare")??"1010,2026").split(",").map(Number);Tt(s,o,i.get("active")==="a"?"a":"b");let r=i.get("garden"),a=Number(i.get("year"));if(!i.has("year")&&Object.hasOwn(u.december,i.get("winter"))&&(a=2026),r&&Object.hasOwn(u.landscape,r)){let[h,y]=u.landscape[r];(!w.includes(a)||a<h||a>=y)&&(a=w.find(m=>h<=m&&m<y)),i.set("camera",u.gardenFocus[r].camera.join(","))}w.includes(a)&&Tt(Z==="a"?a:w[J.a],Z==="b"?a:w[J.b],Z);let d=jn(i);if(e==="roadmap"){gt("city-help");let h=f("roadmap");return h.open=!0,h.querySelector("summary").focus(),h.scrollIntoView(),d}if(!await d||t!==Bn)return;let c=i.get("object")??e,l=Object.hasOwn(u.sites,c)?u.sites[c].row:Number(c);Object.hasOwn(u.essays,c)?await Qn(c):Number.isInteger(l)&&l>0&&l<=u.city.count&&await Et(l,w.includes(a)?Q(a):J[Z],!w.includes(a))}function ao(){hs(),gs(),fs(so),oo(),ro(),window.addEventListener("hashchange",e=>{$i(new URL(e.newURL).hash.slice(1))}),$i(location.hash.slice(1))}ao()})();})();
