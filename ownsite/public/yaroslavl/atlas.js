"use strict";(()=>{var bn=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function Ze(g,A){let f=Math.imul(g+141,374761393)^Math.imul(A+735,668265263);return f=Math.imul(f^f>>>13,1274126177),((f^f>>>16)>>>0)/4294967296}var Xt=(g,A,f)=>g+(A-g)*f,vn=g=>g-Math.floor(g),po=g=>Math.max(0,Math.min(1,g));function rt(g){let A=po(g);return A*A*(3-2*A)}function De(g,A,f,p=f){let y=g*f,M=A*p,F=Math.floor(y),z=Math.floor(M),_=F&f-1,P=z&p-1,S=F+1&f-1,k=z+1&p-1,u=rt(y-F),w=rt(M-z);return Xt(Xt(Ze(_,P),Ze(S,P),u),Xt(Ze(_,k),Ze(S,k),u),w)-.5}var mo=Math.PI*2;function vo(g,A,f){let p=De(A,f,4),y=De(A,f,32),M=De(A,f,128),F=De(A,f,256),z=Math.max(0,-M-.17)*3,_=.13*M+.12*F-.15*z,P=1+_+.1*y,S=7e-4*M+6e-4*F,k;if(g==="brick"||g==="paving"){let u=g==="paving",w=u?18:16,O=u?12:8,C=f*w+(u?.11:.026)*y,U=Math.floor(C),Y=(U+w)%w,B=A*O+Y%2*.5+(u?.47:.09)*Ze(Y,0)+(u?.12:.025)*y,W=Ze((Math.floor(B)+O)%O,Y),se=Math.abs(vn(B)-.5),oe=Math.abs(vn(C)-.5),ue=Math.min((.5-se)*(u?1.5:3.1),.5-oe)-.054*z,ge=rt((ue-.014)/(u?.15:.083)),Ae=(.5-se*se-oe*oe)*ge;S+=(u?.011:.0045)*ge+(u?.014:.002)*Ae+.0017*y,P*=Xt(u?.61:1.26,.98+.32*(W-.5)+.1*p,ge),k=Xt(.94,u?.59:.77,ge)+.13*M}else if(g==="timber"){let u=Math.floor(f*8),w=vn(f*8),O=vn(A+Ze(u,8))-.5,C=w-.26-.48*Ze(u,2),U=Math.exp(-O*O*790-C*C*29),Y=De(A,f,4,16)+U*C*2.7,B=f+.012*Y,W=De(A,B,8,128),se=Math.sin(mo*(B*64+.46*De(A,B,4,32))),oe=rt((De(A,B,8,256)-.25)*6),ue=rt(Math.min(w,1-w)*12);S+=.004*ue+.009*Math.sin(Math.PI*w)+.0016*W-.001*oe-.002*U,P=(.97+.25*(Ze(u,3)-.5)+.24*W+.054*se-.26*oe-.19*U+.4*_)*(.56+.44*ue),k=.73+.1*W+.16*oe}else if(g==="plaster"){let u=De(A,f,8)+.53*y+.2*M,w=rt((-u-.31)*7);S+=.0013*y+.002*p-.0013*w,P=1+.63*_+.08*u+.065*p-.105*w,k=.82+.08*y+.09*w}else if(g==="stone"){let u=De(A+.043*y,f+.04*p,8,16),w=rt((.048-Math.abs(u+.12))*20);S+=.0023*y+.002*u-.0013*z,P+=.21*u+.12*p-.08*w-.09*z,k=.72+.21*y+.14*z}else{let u=De(A,f,64),w=rt((u+.27*M-.17)*5);S+=.006*y+.002*u+.005*w,P+=.25*y+.25*p+.21*u+.14*w-.11*z,k=.91-.24*w+.07*y}return[P,S,k]}async function Ki(g,A){let f=performance.now(),p=g*g,y=new Uint8ClampedArray(p*bn.length*4),M=new Float32Array(p);for(let[F,[z,_,P]]of bn.entries()){let S=F*p;for(let k=0;k<p;k++){(k&2047)===0&&(A?.throwIfAborted(),performance.now()-f>6&&(await(globalThis.scheduler?.yield?.()??new Promise(C=>setTimeout(C,0))),f=performance.now()));let[u,w,O]=vo(z,(k%g+.5)/g,(Math.floor(k/g)+.5)/g);M[k]=w,y[4*(S+k)]=u*127.5,y[4*(S+k)+3]=O*255}for(let k=0;k<p;k++){let u=k%g,w=M[u+1===g?k+1-g:k+1]-M[u?k-1:k+g-1],O=M[(k+g)%p]-M[(k+p-g)%p];y[4*(S+k)+1]=128+w*g*63.5/_,y[4*(S+k)+2]=128+O*g*63.5/P}}return new Uint8Array(y.buffer)}function bo(g,A,f){let p=A?128:256,y=g.createTexture(),M=g.TEXTURE_2D_ARRAY;g.activeTexture(g.TEXTURE7),g.bindTexture(M,y),g.texImage3D(M,0,g.RGBA8,p,p,bn.length,0,g.RGBA,g.UNSIGNED_BYTE,f),g.generateMipmap(M),g.texParameteri(M,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR),g.texParameteri(M,g.TEXTURE_MAG_FILTER,g.LINEAR);let F=g.getExtension("EXT_texture_filter_anisotropic");return F&&!A&&g.texParameterf(M,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),y}function yo(g){function A(f){return Object.entries(g).filter(([,y])=>y===f).map(([y])=>"rgb=="+Number.parseInt(y.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${A("plaster")}))return 2;
 if(k==0&&(${A("stone")}))return 3;
 return -1;
}`}var Vn=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${bn.map(([,g,A])=>"vec2("+g+","+A+")").join(",")});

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
`;function Ji(g,A,f,p,y,M){let{objectVertex:F,objectFragment:z,landVertex:_,landFragment:P}=f,S=O=>O.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),k=S(F).replace("// HISTORICAL_CLASSIFIER",yo(p)),u={};for(let[O,C,U]of[["objects",k,z],["land",_,P]])u[O]=new A(g,C,S(U));let w=bo(g,y,M);return{...u,bind(O,C){g.uniform1i(O.at("moving"),Number(C)),g.activeTexture(g.TEXTURE7),g.bindTexture(g.TEXTURE_2D_ARRAY,w),g.uniform1i(O.at("finishes"),7),g.uniform1f(O.at("detailRange"),y?45:100)},dispose(){g.deleteTexture(w);for(let O of Object.values(u))g.deleteProgram(O.program)}}}function Qi(g,A,f){let p=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(g),y=setTimeout(A,p?24e4:3e4),M;return p&&(M=setTimeout(A,6e4)),{received(F){!p||F<=0||(clearTimeout(M),M=setTimeout(A,3e4),f?.(F))},close(){clearTimeout(M),clearTimeout(y)}}}var es=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function ts(g){return es.has(g)}function ns(g,A,f){for(let p=1;p*16<g.length;p++){let y=p*16;if(g[y+11]>2026||g[y+15]<=2026)continue;let M=g[y],F=g[y+1];if(M<-300||M>400||F<-270||F>350)continue;let z=A(p)[0];if(!(z!=="auto"&&!es.has(z)))for(let[_,P,S,k,u,w]of f){let O=M-_,C=F-P;if(Math.abs(O*S+C*k)<=u&&Math.abs(C*S-O*k)<=w){g[y+11]=g[y+15];break}}}}function He(g){if(!g)throw new Error("Invalid December 2026 geometry")}function is(g){let A=new DataView(g).getUint32(0,!0),f=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(g,4,A)));He(f.format==="YDW1"&&f.year===2026);for(let[F,z]of[[f.walks,6],[f.clearings,6],[f.barriers,5],[f.pools,5]])He(Array.isArray(F)&&F.length>0&&F.every(_=>_.length===z&&_.every(Number.isFinite)));He(f.walks.length===2&&f.walks.every(([,,F,z,_,P])=>Math.abs(F*F+z*z-1)<1e-4&&_>0&&P>0)),He(f.roads.length>0&&f.roads.every(F=>F.length===4&&F.every(Number.isFinite)));let p=4+Math.ceil(A/4)*4;function y(F){He(Number.isSafeInteger(F)&&F>=0&&p+F<=g.byteLength);let z=new Uint8Array(g,p,F);return p+=F,z}let M=f.models.map(([F,z,_,P,S])=>{He(z>0&&_>0&&_%3===0&&S>0&&[z,_,P,S].every(Number.isInteger));let k=y(z*16),u=y(_*4),w=y(P*20),O=y(S*24),C=new Uint32Array(g,u.byteOffset,_);return He(C.every(U=>U<z)),{name:F,vertices:k,indices:u,lights:w,poses:O,count:S}});return He(p===g.byteLength),{...f,models:M}}function ss(g,A,f){let{vertices:p,indices:y}=g.models.find(k=>k.name==="linden"),M=new Float32Array(p.buffer,p.byteOffset,p.length/4),F=new Uint32Array(y.buffer,y.byteOffset,y.length/4),z=new Float32Array(F.length*4),_=new Uint8Array(z.buffer),P=0;for(let k=2;k<M.length;k+=4)P=Math.max(P,M[k]);let S=0;for(let k=0;k<F.length;k+=3){let u=4*F[k],w=4*F[k+1],O=4*F[k+2];if(f){let C=M[w]-M[u],U=M[w+1]-M[u+1],Y=M[w+2]-M[u+2],B=M[O]-M[u],W=M[O+1]-M[u+1],se=M[O+2]-M[u+2];if(Math.hypot(U*se-Y*W,Y*B-C*se,C*W-U*B)<.095)continue}for(let C of[u,w,O]){for(let U=0;U<3;U++)z[S+U]=M[C+U]*A/P;_.set([89,68,61,10],4*(S+3)),S+=4}}return z.subarray(0,S)}var Ht=[-320,-320,768,704],Vt=[-2560,-1728,4608,4608];function Zi(g,A,f,p){let y=p?Ht:Vt,M=p?2:1/3,F=document.createElement("canvas");F.width=y[2]*M,F.height=y[3]*M;let z=F.getContext("2d");z.fillStyle="#000",z.fillRect(0,0,F.width,F.height),z.setTransform(M,0,0,M,-y[0]*M,-y[1]*M),z.globalCompositeOperation="lighter";for(let[P,S,k,u,w]of A){let O=z.createRadialGradient(P,S,0,P,S,k),C=(u&16777215).toString(16).padStart(6,"0");for(let[U,Y]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])O.addColorStop(U,"#"+C+Math.round(w*Y*255).toString(16).padStart(2,"0"));z.fillStyle=O,z.fillRect(P-k,S-k,2*k,2*k)}if(p){z.globalCompositeOperation="destination-out";let P={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:S,poses:k}of p){let u=P[S];if(!u)continue;let w=new Float32Array(k.buffer,k.byteOffset,k.byteLength/4);for(let O=0;O<w.length;O+=6){let C=w[O+5]*u;z.save(),z.translate(w[O],w[O+1]),z.rotate(S==="digits"?Math.atan2(w[O+4],w[O+3])+Math.PI/2:-.43),S==="digits"?z.scale(3.9,.83):u<1.3&&(z.scale(1.7,.89),z.translate(C*.56,0));let U=C*1.52,Y=z.createRadialGradient(0,0,0,0,0,U);Y.addColorStop(0,"rgba(0,0,0,.68)"),Y.addColorStop(.43,"rgba(0,0,0,.40)"),Y.addColorStop(1,"rgba(0,0,0,0)"),z.fillStyle=Y,z.fillRect(-U,-U,U*2,U*2),z.restore()}}}let _=f(g,F);return F.width=F.height=1,_}var gn=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${Ht[0]}.,${Ht[1]}.))/vec2(${Ht[2]}.,${Ht[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${Vt[0]}.,${Vt[1]}.))/vec2(${Vt[2]}.,${Vt[3]}.);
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
`,go=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,wo=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,xo=`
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
`,Ao=`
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
`,ko=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,At=16711680,yn=class{buffers=[];arrays=[];batches=[];constructor(A,f,{Pipeline:p,header:y,lens:M,air:F,paint:z,winterModels:_=[]}){this.gl=A;let[P,S]=f.walks;this.cinemaAxis=P.slice(0,4),this.merchantAxis=S.slice(0,4),this.walkExtents=[...P.slice(4),...S.slice(4)];let k=y+M+go;try{this.map=Zi(A,f.pools,z,f.models);let u=new ArrayBuffer(f.roads.length*20),w=new Uint8Array(u),O=new Float32Array(u),C=f.roads.map(([U,Y,B,W],se)=>{O.set([U,Y,B+4.4,-8*W],se*5);let oe=se%9===1;return w.set(oe?[184,216,255,190]:[255,192,116,206],se*20+16),[U,Y,18+W*13,oe?12641023:16763796,.41*W]});this.roads=Zi(A,C,z),this.roadPoints=this.array(w,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=f.roads.length,A.bindVertexArray(null),this.solid=new p(A,k+wo,y+M+F+gn+xo),this.stars=new p(A,k+Ao,y+ko);for(let U of f.models){let{name:Y,count:B,vertices:W,indices:se,lights:oe,poses:ue}=U,ge=this.buffer(ue),Ae=this.array(W,ge,!1);this.buffer(se,A.ELEMENT_ARRAY_BUFFER);let et=oe.length?this.array(oe,ge,!0):null,K=new Float32Array(W.buffer,W.byteOffset,W.length/4),X=0;for(let ae=0;ae<K.length;ae+=4)X=Math.max(X,Math.hypot(K[ae],K[ae+1],K[ae+2]));this.batches.push({name:Y,feature:At+1+_.indexOf(Y),count:B,radius:X,instances:ge,poses:new Float32Array(ue.buffer,ue.byteOffset,ue.length/4),visible:new Float32Array(B*6),mesh:Ae,points:et,faces:se.length/4,bulbs:oe.length/20}),A.bindVertexArray(null)}}catch(u){throw this.dispose(),u}}buffer(A,f=this.gl.ARRAY_BUFFER){let p=this.gl,y=p.createBuffer();return He(y),this.buffers.push(y),p.bindBuffer(f,y),p.bufferData(f,A,p.STATIC_DRAW),y}array(A,f,p){let y=this.gl,M=y.createVertexArray();He(M),this.arrays.push(M),y.bindVertexArray(M),this.buffer(A);let F=(z,_,P,S,k)=>{y.enableVertexAttribArray(z),y.vertexAttribPointer(z,_,P,!1,S,k)};return F(0,3,y.FLOAT,p?20:16,0),F(1,4,y.UNSIGNED_BYTE,p?20:16,p?16:12),p&&F(4,1,y.FLOAT,20,12),y.bindBuffer(y.ARRAY_BUFFER,f),F(2,3,y.FLOAT,24,0),F(3,3,y.FLOAT,24,12),y.vertexAttribDivisor(2,1),y.vertexAttribDivisor(3,1),M}cull(A,f,p){let y=this.gl,M=y.drawingBufferHeight/(2*A.vertical);for(let F of this.batches){let{poses:z,visible:_,radius:P}=F,S=0;for(let k=0;k<z.length;k+=6){let u=(P+1)*z[k+5],w=f(A,z[k],z[k+1],z[k+2],u);!Number.isFinite(w)||u*M/w<(p?2.2:.67)||(_.set(z.subarray(k,k+6),S),S+=6)}F.count=S/6,S&&(y.bindBuffer(y.ARRAY_BUFFER,F.instances),y.bufferSubData(y.ARRAY_BUFFER,0,_,0,S))}}draw(A,f,p,y){let{gl:M,solid:F,stars:z}=this;f||this.cull(A,p,y),F.use(A,[0,0,0],1),F.sampler("lamps",5,this.map),F.sampler("streets",6,this.roads),M.uniform1i(F.at("december"),1),M.uniform1i(F.at("picking"),Number(f));for(let _ of this.batches)_.count&&(M.uniform1i(F.at("rink"),+(_.name==="ice")),M.uniform1i(F.at("feature"),_.feature),M.bindVertexArray(_.mesh),M.drawElementsInstanced(M.TRIANGLES,_.faces,M.UNSIGNED_INT,0,_.count));if(!f){z.use(A,[0,0,0],1),M.uniform1f(z.at("height"),M.drawingBufferHeight),M.depthMask(!1),M.enable(M.BLEND),M.blendFunc(M.ONE,M.ONE);for(let _ of this.batches)_.count&&_.points&&(M.bindVertexArray(_.points),M.drawArraysInstanced(M.POINTS,0,_.bulbs,_.count));A.eye[2]>52&&(M.bindVertexArray(this.roadPoints),M.drawArraysInstanced(M.POINTS,0,this.roadCount,1)),M.disable(M.BLEND),M.depthMask(!0)}M.bindVertexArray(null)}dispose(){let A=this.gl;for(let f of this.arrays)A.deleteVertexArray(f);for(let f of this.buffers)A.deleteBuffer(f);this.map&&A.deleteTexture(this.map),this.roads&&A.deleteTexture(this.roads),this.solid&&A.deleteProgram(this.solid.program),this.stars&&A.deleteProgram(this.stars.program)}};var xn=[628,-492,316,440],at=2,os=g=>Math.max(0,Math.min(1,g));function Gn([g,A,f,p]){let y=document.createElement("canvas");y.width=f*at,y.height=p*at;let M=y.getContext("2d",{willReadFrequently:!0});return M.setTransform(at,0,0,at,-g*at,-A*at),M.lineJoin=M.lineCap="round",M}function rs(g,A,f){let p=Gn(f);return p.drawImage(g,...A.origin,...A.grid.map(y=>(y-1)*A.cell)),p.getImageData(0,0,p.canvas.width,p.canvas.height).data}function as(g,A,f,p,y,M){let[F,z,_,P]=M,S=Gn(M),k=Gn(M),{plan:u,forms:w,meta:O}=g,C=A.positions;function U(K){S.beginPath();for(let[X,ae]of K)S.lineTo(X,ae)}let Y={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let K of A.gardens)for(let[X,ae]of u.gardens[K].plots)U(ae),S.fillStyle=Y[X]?`rgb(${Y[X]},0,0)`:"blue",S.fill();for(let K of A.gardens)for(let[,X,ae]of u.gardens[K].ways)U(ae),S.globalCompositeOperation="destination-over",S.strokeStyle="lime",S.lineWidth=X+2.6,S.stroke(),S.globalCompositeOperation="source-over",S.strokeStyle="blue",S.lineWidth=X+.5,S.stroke();let B=new Map;for(let K=1;K<=O.count;K++){let X=K*16;if(f<C[X+11]||f>=C[X+15])continue;let ae=C[X],Me=C[X+1],ke=p(K),me=ke[0],Pe=w.get(me);if(!Pe||ke[6]==="navigation"||me==="reed")continue;let Q=Pe.radius*Math.max(C[X+4],C[X+5])+6;if(ae+Q<F||ae-Q>F+_||Me+Q<z||Me-Q>z+P)continue;if(["tree","garden","grove","avenue"].includes(ke[6])||["garden-lime","orchard-apple","garden-spruce"].includes(me)){let fe=Math.max(.35,C[X+4]*.24);k.fillStyle="rgba(0,255,0,.62)",k.beginPath(),k.arc(ae,Me,3+fe,0,7),k.fill(),S.fillStyle="blue",S.beginPath(),S.arc(ae,Me,fe,0,7),S.fill();continue}if(!B.has(me)){let fe=1/0,ve=1/0,xe=-1/0,ct=-1/0,Ie=Pe.data;for(let Ge=0;Ge<Ie.length;Ge+=4)fe=Math.min(fe,Ie[Ge]),ve=Math.min(ve,Ie[Ge+1]),xe=Math.max(xe,Ie[Ge]),ct=Math.max(ct,Ie[Ge+1]);B.set(me,[fe,ve,xe-fe,ct-ve])}let[Ne,Te,H,Ve]=B.get(me);if(H*C[X+4]>80||Ve*C[X+5]>80){S.save(),S.translate(ae,Me),S.rotate(C[X+3]),S.fillStyle=S.strokeStyle="blue",S.lineWidth=.6;let fe=Pe.data;for(let ve=0;ve<fe.length;ve+=12){S.beginPath();for(let xe=ve;xe<ve+12;xe+=4)S.lineTo(fe[xe]*C[X+4],fe[xe+1]*C[X+5]);S.closePath(),S.fill(),S.stroke()}S.restore();continue}let Ue=(fe,ve,xe)=>{fe.save(),fe.translate(ae,Me),fe.rotate(C[X+3]),fe.fillStyle=xe,fe.fillRect(Ne*C[X+4]-ve,Te*C[X+5]-ve,H*C[X+4]+2*ve,Ve*C[X+5]+2*ve),fe.restore()};S.globalCompositeOperation="destination-over",Ue(S,1.1,"lime"),S.globalCompositeOperation="source-over",Ue(S,.28,"blue");let tt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[me];tt&&Ue(k,5,`rgb(${tt},0,0)`)}let W=S.canvas.width,se=S.canvas.height,oe=S.getImageData(0,0,W,se).data,ue=k.getImageData(0,0,W,se).data,[ge,Ae]=A.covers.map(K=>y.get(K)),et=K=>ge[K]+(Ae[K]-ge[K])*A.blend;return(K,X)=>{let ae=Math.floor((K-F)*at),Me=Math.floor((X-z)*at);if(ae<0||ae>=W||Me<0||Me>=se)return;let ke=4*(ae+Me*W);if(oe[ke+2])return;let me=A.surface.level(K,X);if(me<.28)return;let Pe=os(1-me/3),Q=ue[ke+1]/255,Ne=ue[ke]/255,Te=oe[ke],H=oe[ke+1]/255,Ve=et(ke+1)-et(ke);if(!Te&&(Ve<4||et(ke)>145))return;let Ue=.5+.24*Math.sin(.63*K+.26*X+Math.sin(X))+.17*Math.sin(1.43*X-.76*K)+.09*Math.cos(3*K+X),fe=Ne?"waste":Te===120?"lawn":Te===40||Te===80?"garden":Te||H?"yard":Pe>.1?"bank":"meadow",[ve,xe,ct]=Eo[fe],Ie=ct*(.18+.82*Ue)*(1-.55*Q)*(1-.77*H)*(1-.94*Ne)*(Te?1:os(Ve/14));return{type:fe,density:Ie,wet:Pe,wear:H,shade:Q,disturbed:Ne,low:ve,high:xe,patch:Ue}}}var Eo={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function cs(g,A,f){let p=Math.imul(g,73856093)^Math.imul(A,19349663)^Math.imul(f,83492791);return p=Math.imul(p^p>>>16,2146121005),p=Math.imul(p^p>>>15,2221713035),((p^p>>>16)>>>0)/4294967296}function Mo({grid:g,origin:A,cell:f},p,y,M){let F=(y-A[0])/f,z=(M-A[1])/f,_=Math.floor(F)+g[0]*Math.floor(z),P=F%1,S=z%1,k=u=>Math.max(0,p[_+u]);return k(0)*(1-Math.max(P,S))+k(g[0]+1)*Math.min(P,S)+k(P>S?1:g[0])*Math.abs(P-S)}var To=`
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
}`,Ro=`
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
}`;function So(){let g=document.createElement("canvas");g.width=g.height=64;let A=g.getContext("2d");for(let f=0;f<11;f++){let p=4+f*5.5,y=cs(f,1,7)*29;A.beginPath(),A.moveTo(20+f*2,64),A.quadraticCurveTo(p,30,p,y),A.quadraticCurveTo(p+3,30,26+f*2,64),A.fill()}return g}var Ee=8,wn=class{tiles=new Map;constructor(A,f,p,y,M,F){this.gl=A,this.program=f,this.habitat=y,this.meta=M,this.surface=F,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=p(A,So())}tile(A,f){let p=A+","+f;if(this.tiles.has(p))return this.tiles.get(p);let y=this.gl,M=[],F=0,z=this.mobile?8:18;for(let k=0;k<z;k++){for(let u=0;u<Ee*Ee;u++){let w=A*Ee+u%Ee,O=f*Ee+Math.floor(u/Ee),C=Ae=>cs(w,O,k*7+Ae),U=w+C(1),Y=O+C(2),B=this.habitat(U,Y);if(!B||C(3)>=B.density)continue;let W=Mo(this.meta,this.surface.values,U,Y);if(W<.22)continue;let se=B.type==="meadow"||B.type==="bank"||B.type==="waste",oe=C(4),ue=B.type==="bank"&&oe<.55?7:se&&oe<.018?6:se&&oe<.16?5:oe>.86?4:Math.floor(C(5)*4),ge=B.low+(B.high-B.low)*(.54*B.patch+.46*C(6));M.push(U,Y,W-.012,ge,C(0),ue,B.wet,B.disturbed)}k===(this.mobile?1:3)&&(F=M.length/8)}let _=y.createVertexArray(),P=y.createBuffer();y.bindVertexArray(_),y.bindBuffer(y.ARRAY_BUFFER,P),y.bufferData(y.ARRAY_BUFFER,new Float32Array(M),y.STATIC_DRAW);for(let k=0;k<2;k++)y.enableVertexAttribArray(k),y.vertexAttribPointer(k,4,y.FLOAT,!1,32,k*16),y.vertexAttribDivisor(k,1);let S={vao:_,buffer:P,middle:F,count:M.length/8,tx:A,ty:f};return this.tiles.set(p,S),S}draw(A,f){let p=this.gl,y=this.program,[M,F]=this.ranges;y.use(A,f.centre,f.span),y.sampler("shade",3,f.shadows.depth),y.sampler("blades",5,this.card),p.uniform1f(y.at("time"),performance.now()*.001),p.uniform2fv(y.at("ranges"),this.ranges);let[z,_]=A.eye,P=(k,u)=>Math.hypot((k+.5)*Ee-z,(u+.5)*Ee-_);for(let[k,u]of this.tiles)P(u.tx,u.ty)>F+18&&this.drop(k,u);let S=!1;for(let k=Math.floor((z-F)/Ee);k<=Math.floor((z+F)/Ee);k++)for(let u=Math.floor((_-F)/Ee);u<=Math.floor((_+F)/Ee);u++){let w=P(k,u);if(w>F+6)continue;let O=(k+.5)*Ee-z,C=(u+.5)*Ee-_,U=Math.abs(O*A.right[0]+C*A.right[1]),Y=O*A.forward[0]+C*A.forward[1];if(Math.abs(A.forward[2])<.5&&U>A.horizontal*(Y+12)+7)continue;let B=this.tile(k,u);B.count&&(p.bindVertexArray(B.vao),w<M+6&&(p.uniform1i(y.at("card"),0),p.drawArraysInstanced(p.TRIANGLES,0,this.mobile?108:180,B.count),S=!0),w>M*.68-6&&B.middle&&(p.uniform1i(y.at("card"),1),p.drawArraysInstanced(p.TRIANGLES,0,6,B.middle)))}return p.bindVertexArray(null),S}drop(A,f){this.gl.deleteBuffer(f.buffer),this.gl.deleteVertexArray(f.vao),this.tiles.delete(A)}dispose(){for(let[A,f]of this.tiles)this.drop(A,f);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function ls(g,A,f,p,y){return new g(A,f+p+y+To,f+Ro)}(()=>{var g;function A(e){g=e}function f(e){let t=document.getElementById(e);if(!t)throw new Error(`Missing element ${e}`);return t}var p=e=>f(e),y=e=>f(e),M=e=>f(e),F=e=>f(e),z=document.documentElement,_=(e,t,n)=>Math.max(t,Math.min(e,n)),P=e=>e.toLocaleString("ru-RU",{maximumFractionDigits:1}),S=(e,t)=>e.setAttribute("aria-pressed",String(t)),k=(e,t)=>{e.setAttribute("aria-label",t),e.title=t},u=JSON.parse(f("edition").textContent??""),w=u.calendar,O=w.length-1;function C(e,t,n){let i=document.createElement(e);return t!==void 0&&(i.textContent=t),n&&(i.className=n),i}function U(e){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("aria-hidden","true");let n=document.createElementNS(t.namespaceURI,"use");return n.setAttribute("href",`#i-${e}`),t.append(n),t}function Y(e,t,n){let i=C("a",t);i.href=n,i.target="_blank",i.rel="noopener noreferrer",e.append(i)}function B(e,t){e.replaceChildren();for(let n of new Set(t)){let[i,s]=u.sources[n];Y(e,i,s)}}function W(e){let t=0;for(let n=1;n<w.length;n++)Math.abs(w[n]-e)<Math.abs(w[t]-e)&&(t=n);return t}function se(e,t){e.max=String(O),e.value=String(t),e.setAttribute("aria-valuetext",`${String(w[t])} год`),e.style.setProperty("--fill",`${100*t/O}%`)}function oe(e,t){return`data:${t};base64,${f(`asset-${e}`).textContent}`}function ue(e){if(!Object.hasOwn(u.assets,e))throw new Error("Unknown asset");return u.offline?oe(e,e.endsWith(".webp")?"image/webp":e.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${u.path+e}?v=${u.assets[e].slice(0,16)}`}var ge=e=>ue(`model-${e}.webp`);function Ae(e){let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n.buffer}var et=1024*1024;function K(e){if(!e)throw new Error("Damaged or missing asset")}async function X(e,t,n,i){let s=e.getReader(),o=[],r=0;try{for(;;){n.throwIfAborted();let{value:l,done:c}=await s.read();if(c)break;r+=l.byteLength,K(r<=t),i?.(l.byteLength),o.push(l)}}finally{await s.cancel()}let a=new Uint8Array(r),d=0;for(let l of o)a.set(l,d),d+=l.byteLength;return a.buffer}async function ae(e,t,n){t.throwIfAborted(),K(Object.hasOwn(u.assets,e));let i=8*et,s;if(u.offline){let a=f(`asset-${e}`).textContent;K(a&&a.length<=i*4/3),s=Ae(a)}else{let a=await fetch(ue(e),{signal:t});K(a.ok&&a.body),s=await X(a.body,i,t,n)}let o=await crypto.subtle.digest("SHA-256",s);if(K(Array.from(new Uint8Array(o),a=>a.toString(16).padStart(2,"0")).join("")===u.assets[e]),t.throwIfAborted(),e.endsWith(".webp"))return s;let r=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return X(r,20*et,t)}async function Me(e,t,n,i){n?.throwIfAborted();let s=new AbortController,o=()=>s.abort();n?.addEventListener("abort",o,{once:!0});let r=Qi(t&&!u.offline?e:"",o,i);try{if(t)return await ae(e,s.signal,r.received);let a;if(u.offline)a=new Blob([Ae(f(`asset-${e}`).textContent??"")]).stream();else{let d=await fetch(ue(e),{signal:s.signal});if(!d.ok||!d.body)throw new Error("Unavailable resource");a=d.body}return await new Response(a.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}finally{r.close(),n?.removeEventListener("abort",o)}}function ke(e,t){return Me(e,!0,t)}function me(e,t,n){let i=e==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(e),s=!!(u.city&&i&&crypto.subtle);return Me(e,s,t,n)}async function Pe(e){let t=await me(e);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t))}var Q,Ne;function Te(){return Ne||(Ne=Pe("profiles.bin").then(e=>{if(e.objects.length!==u.count+1)throw new Error("Inconsistent index");for(let[t,n]of Object.entries(u.sites))if(e.objects[n.row]?.[0]!==t)throw new Error("Inconsistent object");for(let[t,n]of Object.entries(e.redirects))if(!e.objects[Number(t)]||!e.objects[n]||e.redirects[n])throw new Error("Inconsistent replacement");return Q=e,e}).catch(e=>{throw Ne=void 0,e})),Ne}function H(e){let t=Q.objects[e];if(!t)throw new Error("Unknown object");return t}function Ve(e){let t=H(e)[7];return t?Q.groups[t]:[e]}function Ue(e,t){let n=H(e),i=Q.gaps[e];return n[1]<=t&&t<n[2]&&!(i&&i[0]<=t&&t<i[1])}function tt(e,t){if(!e)return;let n=w[t];return Ve(Q.redirects[e]??e).find(i=>Ue(i,n))}function fe(e,t){if(!u.city||u.count+e.length!==u.city.count)throw new Error("Unregistered city extension");if(Q.objects.length!==u.city.count+1){if(Q.objects.length!==u.count+1||Object.keys(t).some(n=>Object.hasOwn(Q.houses,n)))throw new Error("Conflicting city extension");Q={...Q,objects:Q.objects.concat(e),houses:{...Q.houses,...t}}}}function ve(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let n=t.getUint32(4,!0),i=[8,12,16].map(d=>t.getFloat32(d,!0)),s=[20,24,28].map(d=>t.getFloat32(d,!0));if(![...i,...s].every(Number.isFinite)||Math.min(...s)<=0)throw new Error("Model dimensions");let o=(e.byteLength-32-8*n)/6;if(o<=0||o>12e5||o%3!==0||n<1||n>256)throw new Error("Model size");let r=[],a=32;for(let d=0;d<n;d++){let l=t.getUint32(a,!0);if(l===0||l%3!==0||a+8+l*6>e.byteLength)throw new Error("Material size");let c=t.getUint32(a+4,!0);r.push({rgbm:c,points:new Uint16Array(e,a+8,l*3)}),a+=8+l*6}if(a!==e.byteLength)throw new Error("Model length");return{count:o,origin:i,size:s,parts:r}}function xe(e,t){let{count:n,size:i,parts:s}=ve(e),o=Math.max(...i),r=new Float32Array(7*(n+6)),a=0;for(let{rgbm:d,points:l}of s)for(let c=0;c<l.length;c+=3){for(let h=0;h<3;h++)r[a++]=(l[c+h]/32767.5-1)*i[h]/o;for(let h=0;h<4;h++)r[a++]=(d>>>h*8&255)/255}for(let[d,l]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])r.set([d,l,-i[2]/o-.002,0,0,0,-1],a),a+=7;return{vertices:r,count:n,angle:t}}async function ct(e){if(Object.hasOwn(Q.houses,e)){let n=Q.houses[e][9],i=await Pe(typeof n=="number"?`houses-${n}.bin`:n);if(!Object.hasOwn(i,e))throw new Error("Model missing from pack");return xe(Ae(i[e]),-25)}let t=await me(`mesh-${e}.bin`);return xe(t,u.models[e].view)}function Ie(e){return[Math.sin(e.yaw),Math.cos(e.yaw),Math.sin(e.pitch),Math.cos(e.pitch)]}function Ge(e,t,n,i){let[s,o,r,a]=Ie(i),d=e.vertices,l=1/0,c=-1/0,h=-1/0,b=1/0;for(let v=0;v<e.count*7;v+=7){let E=d[v],T=d[v+1],I=d[v+2],D=o*E-s*T,R=(s*E+o*T)*r+I*a;l=Math.min(l,D),c=Math.max(c,D),h=Math.max(h,R),b=Math.min(b,R)}let m=Math.min(.81*t/Math.max(.3,c-l),.78*n/Math.max(.38,h-b))*i.zoom;return[2*m/t,2*m/n,-(l+c)*m/t,-(b+h)*m/n]}var fs=`#version 300 es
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
}`,hs=`#version 300 es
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
}`;function us(e,t){function n(c){let h=t.createProgram();if(!h)throw new Error("Program");for(let[b,m]of[[t.VERTEX_SHADER,fs],[t.FRAGMENT_SHADER,c]]){let v=t.createShader(b);if(!v)throw new Error("Shader");if(t.shaderSource(v,m),t.compileShader(v),!t.getShaderParameter(v,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(v)??"Shader");t.attachShader(h,v),t.deleteShader(v)}if(t.linkProgram(h),!t.getProgramParameter(h,t.LINK_STATUS))throw new Error("Could not link shaders");return{prog:h,basis:t.getUniformLocation(h,"basis"),scale:t.getUniformLocation(h,"scale"),pass:t.getUniformLocation(h,"shadowPass")}}let i=n(`#version 300 es
precision highp float;
void main(){}`),s=n(hs),o=t.createFramebuffer(),r=t.createTexture(),a=t.createBuffer();if(!o||!r||!a)throw new Error("Graphics allocation");let d=Math.min(1536,t.getParameter(t.MAX_TEXTURE_SIZE));t.bindTexture(t.TEXTURE_2D,r),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,d,d,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null);for(let c of[t.TEXTURE_MAG_FILTER,t.TEXTURE_MIN_FILTER])t.texParameteri(t.TEXTURE_2D,c,t.LINEAR);for(let c of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,c,t.CLAMP_TO_EDGE);if(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.bindFramebuffer(t.FRAMEBUFFER,o),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,r,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.bindBuffer(t.ARRAY_BUFFER,a);for(let[c,h,b]of[[0,3,0],[1,4,12]])t.enableVertexAttribArray(c),t.vertexAttribPointer(c,h,t.FLOAT,!1,28,b);let l;return{kind:"webgl2",upload(c){l=c,t.bufferData(t.ARRAY_BUFFER,c.vertices,t.STATIC_DRAW)},render(c){let{width:h,height:b}=e,m=Ie(c);t.bindTexture(t.TEXTURE_2D,null),t.useProgram(i.prog),t.uniform1i(i.pass,1),t.uniform4fv(i.basis,m),t.bindFramebuffer(t.FRAMEBUFFER,o),t.viewport(0,0,d,d),t.clear(t.DEPTH_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,l.count),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,r),t.useProgram(s.prog),t.uniform1i(s.pass,0),t.uniform4fv(s.basis,m),t.uniform4fv(s.scale,Ge(l,h,b,c)),t.viewport(0,0,h,b),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);let v=c.pitch>0?l.count+6:l.count;t.drawArrays(t.TRIANGLES,0,v)}}}function Wn(e){let t=e.getContext("2d");if(!t)throw new Error("Missing renderer");let n,i;return{kind:"canvas2d",upload(s){n=s,i=new Float32Array(3*s.count)},render(s){let[o,r,a,d]=Ie(s),{width:l,height:c}=e,h=t.createImageData(l,c),b=new Float32Array(l*c).fill(1/0),[m,v,E,T]=Ge(n,l,c,s),I=n.vertices,D=i;for(let R=0,N=0;R<n.count*7;R+=7,N+=3){let $=o*I[R]+r*I[R+1];D[N]=(1+E+m*(r*I[R]-o*I[R+1]))*.5*l,D[N+1]=(1-T-v*(a*$+d*I[R+2]))*.5*c,D[N+2]=d*$-a*I[R+2]}for(let R=0,N=3;R<D.length;R+=9,N+=21){let $=D[R],te=D[R+1],re=D[R+2],ne=D[R+3]-$,ye=D[R+4]-te,ie=D[R+5]-re,x=D[R+6]-$,L=D[R+7]-te,j=D[R+8]-re,J=ne*L-ye*x;if(Math.abs(J)<.01)continue;let ce=Math.max(0,Math.floor(Math.min($,D[R+3],D[R+6]))),G=Math.min(l-1,Math.ceil(Math.max($,D[R+3],D[R+6]))),le=Math.max(0,Math.floor(Math.min(te,D[R+4],D[R+7]))),de=Math.min(c-1,Math.ceil(Math.max(te,D[R+4],D[R+7]))),we=(ie*L-ye*j)/J*m*l/2,Qe=(ne*j-ie*x)/J*v*c/2,wt=255*(.66+.48*Math.max(0,(.59*we+.61*Qe+.53)/Math.sqrt(we*we+Qe*Qe+1))),pn=I[N]*wt,pt=I[N+1]*wt,mt=I[N+2]*wt;for(let ot=le;ot<=de;ot++)for(let vt=ce;vt<=G;vt++){let Gi=vt+.5-$,Wi=ot+.5-te,mn=(Gi*L-Wi*x)/J;if(mn<0||mn>1)continue;let Hn=(ne*Wi-ye*Gi)/J;if(Hn<0||Hn+mn>1)continue;let xt=l*ot+vt,Yi=re+ie*mn+j*Hn;b[xt]<=Yi||(b[xt]=Yi,h.data[4*xt]=pn,h.data[4*xt+1]=pt,h.data[4*xt+2]=mt,h.data[4*xt+3]=255)}}t.putImageData(h,0,0)}}}var ps=class{surface=f("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=f("viewer");spin=f("spin");preview=M("still");chooser=f("viewer-choice");constructor(){p("closer").onclick=()=>this.scale(1.17),p("farther").onclick=()=>this.scale(1/1.17),p("initial").onclick=()=>this.reset(),p("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key)):this.show(!1)},p("district").onclick=()=>this.show(!0),p("places").onclick=()=>this.show(!0),f("place-note").textContent=u.places.caption,p("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(f("model-area")),this.bind()}bind(){let e=this.surface;e.onpointerdown=t=>{t.button===0&&(e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}))},e.onpointermove=t=>{let n=this.pointers.get(t.pointerId);if(!n)return;let i={x:t.clientX,y:t.clientY};if(this.pointers.size===1)this.view.yaw+=(i.x-n.x)*.011,this.view.pitch=_(this.view.pitch+(i.y-n.y)*.009,-.18,1.53),this.requestDraw();else{let s=[...this.pointers.values()].find(o=>o!==n);s&&this.scale(Math.hypot(i.x-s.x,i.y-s.y)/Math.max(1,Math.hypot(n.x-s.x,n.y-s.y)))}this.pointers.set(t.pointerId,i)},e.onpointercancel=e.onpointerup=e.onlostpointercapture=t=>{this.pointers.delete(t.pointerId)},e.onwheel=t=>{t.preventDefault(),this.scale(Math.exp(-_(t.deltaY,-150,150)*.002))},e.onkeydown=t=>{if(t.key==="ArrowLeft")this.view.yaw-=.22;else if(t.key==="ArrowRight")this.view.yaw+=.22;else if(t.key==="ArrowDown")this.view.pitch=_(this.view.pitch+.14,-.18,1.53);else if(t.key==="ArrowUp")this.view.pitch=_(this.view.pitch-.14,-.18,1.53);else if(t.key==="+"||t.key==="=")this.scale(1.17);else if(t.key==="-")this.scale(1/1.17);else if(t.key==="Home")this.reset();else return;t.preventDefault(),this.requestDraw()},e.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let e=this.surface.cloneNode(!1);this.surface.replaceWith(e),this.surface=e,this.bind(),this.engine=Wn(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let e=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(e)try{this.engine=us(this.surface,e)}catch{this.fallback()}else this.engine=Wn(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(e){this.view.zoom=_(this.view.zoom*e,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let e=this.surface,t=this.engine.kind==="webgl2"?28e5:134e4,n=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(t/(e.clientWidth*e.clientHeight))),i=Math.round(e.clientWidth*n),s=Math.round(e.clientHeight*n);e.width!==i&&(e.width=i),e.height!==s&&(e.height=s),this.engine.render(this.view),e.dataset.angle=this.view.yaw.toFixed(5),e.dataset.zoom=this.view.zoom.toFixed(3)}))}show(e){this.contextView=e;let t=e||!this.mesh;this.surface.hidden=t,f("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",t),this.preview.hidden=!t;let n=e&&u.places.entries.includes(this.key);this.container.classList.toggle("places",n),f("place-note").hidden=!n,n?(this.preview.src=ue("landmarks.webp"),this.preview.alt=u.places.alt,this.spin.textContent=""):e?(this.preview.src=ue(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(u.districts[this.key])} год`):(t&&(this.preview.alt="Модель на нейтральном фоне",u.models[this.key]?this.preview.src=ge(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),S(p("district"),e&&!n),S(p("places"),n),S(p("rotate"),!e)}failed=!1;async set(e){let t=++this.revision;this.key=e,this.mesh=void 0;let n=Object.hasOwn(u.districts,e),i=u.places.entries.includes(e);this.failed=!1,p("district").hidden=!n,p("places").hidden=!i,this.chooser.hidden=!n&&!i,this.preview.onerror=()=>{t===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(n&&this.contextView&&!this.container.classList.contains("places"));try{let s=await ct(e);if(this.revision!==t)return;this.init().upload(s),this.mesh=s,this.surface.dataset.key=e,this.reset(),this.show(this.contextView)}catch{this.revision===t&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(e){this.container.classList.toggle("wide",e);for(let t of F("story").querySelectorAll(".top, .story-track, .locator, #story-text"))t.inert=e;k(p("screen"),e?"Свернуть модель":"Развернуть модель"),p("screen").replaceChildren(U(e?"close":"expand")),e&&p("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Le=0,je=-1,We=0,Gt=0,bt="",kt=new ps,Ce=F("story"),lt=y("history"),Et=0;function Yn(e){let t=w.findIndex(i=>i>=e[1]&&i<e[2]),n=t;if(t>=0)for(;n<O&&w[n+1]<e[2];)n++;return[t,n]}function An(e,t){let[n,i]=Yn(e);return n<0?t:_(t,n,i)}function kn(){let e=ni();if(bt)e.set("object",bt);else if(Le){let t=H(Le)[0];e.set("object",u.sites[t]?t:String(Le)),e.set("year",String(w[je]))}return e}function Kn(e){let t=f("related"),n=f("related-links");t.hidden=e.length===0,n.replaceChildren();for(let i of e){let s=C("button",u.models[i].name);s.dataset.target=i,s.append(U("right")),s.onclick=()=>{Jn(i)},n.append(s)}}function Jn(e,t=Z[ee]){return Object.hasOwn(u.essays,e)?Zn(e):Mt(u.sites[e].row,t,!0)}function Qn(){F("directory").open&&F("directory").close(),f("share-state").replaceChildren(),p("share").hidden=u.offline,k(p("share"),"Скопировать ссылку"),gt("story"),f("notes").scrollTop=0,f("story-body").scrollTop=0}async function Zn(e){let t=u.essays[e],n=Tt();g?.stop();try{if(await Te(),ft!==n)return;++We,clearTimeout(Et),Le=0,Gt=0,je=-1,bt=e,Ce.classList.add("essay"),p("city-focus").hidden=!0,f("story-type").textContent=t.category,f("story-title").textContent=u.models[e].name,f("duration").textContent="Иллюстрация вне карты",f("fact").textContent=t.lead,f("dimensions").textContent="",f("approximation").textContent=t.note,f("phases").hidden=!0,f("phases").replaceChildren();let i=f("essay-text");i.replaceChildren(),i.hidden=!1;for(let[s,o]of t.sections)i.append(C("h3",s),C("p",o));Kn(t.related),f("accuracy").open=!0,B(f("references"),[...t.sections.flatMap(([,,s])=>s),...u.places.entries.includes(e)?u.places.references:[]]),Qn(),ht(kn()),kt.set(e)}catch{if(ft!==n)return;F("directory").open?f("count").textContent=yt:ti(yt)}}function ei(e){bt="",p("city-focus").hidden=!u.city,Ce.classList.remove("essay"),f("essay-text").hidden=!0,f("essay-text").replaceChildren();let t=H(e),n=t[0],i=u.models[n],[s,o,r]=ws(t),a=u.sites[n]?"Архитектура и памятники":t[6]==="survey"?"По контуру карты":u.landscape[t[6]]?.[2]??Mn[t[6]][0];f("story-type").textContent=`${a} · № ${e}`,f("story-title").textContent=St(t),Kn(u.related[n]??[]),f("fact").textContent=s,f("approximation").textContent=o,f("duration").textContent=`В модели ${ri(t)}`,f("dimensions").textContent=i?`Габариты модели ${i.size.map(P).join(" × ")} м.`:"";let d=f("references");if(B(d,r),t[8]){let E={n:"node",r:"relation",w:"way"}[t[8][0]];E&&Y(d,`Место на OpenStreetMap · ${t[8]}`,`https://www.openstreetmap.org/${E}/${t[8].slice(1)}`)}let l=f("phases");l.replaceChildren();let c=Ve(e);if(l.hidden=c.length<2,!l.hidden)for(let E of c){let T=H(E),I=C("button",String(T[1]));k(I,`${St(T)} · ${T[1]}`),S(I,e===E),I.onclick=()=>{Mt(E,W(T[1]),!0)},l.append(I)}let h=p("first"),b=p("last"),[m,v]=Yn(t);h.hidden=m<0,b.hidden=v<0||v===m,h.hidden||(h.textContent=`Первый · ${w[m]}`),b.hidden||(b.textContent=`Последний · ${w[v]}`),h.onclick=()=>{dt(m)},b.onclick=()=>{dt(v)},Gt=e,kt.set(n)}function En(e){se(lt,e),p("prior").disabled=e<=0,p("following").disabled=e>=O}async function dt(e,t=Le){if(!t||!Ce.open)return;clearTimeout(Et);let n=++We,i=_(e,0,O),s=w[i];En(i);let o=tt(t,i),r=o??t;p("city-focus").disabled=!0,f("visibility").textContent=`Карта ${s} года…`;try{let a=await g.inspect(r,i);if(n!==We||!Ce.open)return;if(!a)throw new Error("Cannot display this date");p("city-focus").disabled=!1;let d=An(H(r),i);if(f("city-focus-label").textContent=d===i?"Показать на 3D-карте":`Показать на 3D-карте · ${w[d]} год`,Gt!==r&&ei(r),Le=r,je=i,k(p("share"),"Скопировать ссылку"),f("share-state").textContent="",ht(kn()),o)f("visibility").textContent=`${s} год · объект на 3D-карте`;else{let l=Ve(r),c=s<H(l[0])[1],h=s>=H(l[l.length-1])[2];f("visibility").textContent=c?`В ${s} году объекта ещё нет.`:h?`В ${s} году этого объекта уже нет.`:`В ${s} году на этом месте перерыв между постройками.`}}catch{if(n!==We)return;f("visibility").textContent=yt,je>=0&&En(je),p("city-focus").disabled=je<0}}async function Mt(e,t,n=!1){let i=Tt();g?.stop();try{if(await Te(),ft!==i)return;e=Q.redirects[e]??e;let s=H(e),o=t;if(o<0&&(o=Z[ee]),n&&(o=An(s,o)),ft!==i)return;(!Ce.open||bt)&&(Le=e,je=o,ei(e)),Qn(),await dt(o,e)}catch{if(ft!==i)return;F("directory").open?f("count").textContent=yt:ti(yt)}}function ms(e){p("city-focus").onclick=()=>{if(!Le||je<0)return;let t=Le,n=An(H(t),je);Ce.addEventListener("close",()=>e(t,n),{once:!0}),Ce.close()},Ce.addEventListener("cancel",t=>{kt.expanded()&&(t.preventDefault(),kt.expand(!1))}),Ce.addEventListener("close",()=>{Ce.open||(g?.stop(),We++,Tt(),clearTimeout(Et),kt.close(),bt="",Ce.classList.remove("essay"),Le=0,Gt=0,je=-1,ht())}),lt.oninput=()=>{let t=lt.valueAsNumber;We++,g?.stop(),p("city-focus").disabled=!0,En(t),f("visibility").textContent=`Год ${w[t]}`,clearTimeout(Et),Et=window.setTimeout(()=>{dt(t)},90)},lt.onchange=()=>{dt(lt.valueAsNumber)},p("prior").onclick=()=>{dt(lt.valueAsNumber-1)},p("following").onclick=()=>{dt(lt.valueAsNumber+1)},p("share").onclick=async()=>{let t=We,n=kn(),i=location.origin+location.pathname+"#"+n.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(i),t!==We)return;f("share-state").textContent="Ссылка на этот объект скопирована.",k(p("share"),"Ссылка скопирована")}catch{if(t!==We)return;let s=f("share-state"),o=C("input");o.value=i,o.readOnly=!0,o.setAttribute("aria-label","Ссылка на объект"),s.replaceChildren(o),o.focus(),o.select()}}}var Z={a:0,b:O},ee="b",ft=0;function Tt(){return++ft}function Rt(e,t,n){w.includes(e)&&w.includes(t)&&(Z.a=W(e),Z.b=W(t)),ee=n}var yt="Не удалось загрузить данные. Попробуйте ещё раз.";function gt(e){g?.stop(),ft++;let t=F(e);t.open||t.showModal()}function ti(e){ze(e)}function ni(){let e=w[Z.a],t=w[Z.b],n=new URLSearchParams;return n.set("compare",`${e},${t}`),ee==="a"&&n.set("active","a"),g?.save(n),n}function ht(e=ni()){let t=`#${e.toString().replaceAll("%2C",",")}`;!u.offline&&location.hash!==t&&history.replaceState(null,"",t)}function ii(e){let t=u.timeline[0];for(let n of u.timeline){if(n[0]>e)break;t=n}return t}function si(e){return g.choose(_(e,0,O))}function oi(){f("dates-side").textContent=`3D-карта · ${w[Z[ee]]}`;let e=y("jump");e.value=String(w[Z[ee]]),f("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let t=f("event-list");t.replaceChildren();let n;for(let[i,s]of u.timeline){let o=C("button");o.append(C("b",String(i)),C("span",s)),o.onclick=()=>{F("events").close(),si(W(i))},i<=w[Z[ee]]&&(n=o),t.append(o)}n?.setAttribute("aria-current","true"),gt("events"),f("events").querySelector(".dialog-body")?.scrollTo(0,0)}function vs(){y("jump").oninput=()=>{let e=y("jump").valueAsNumber;f("nearest").textContent=Number.isFinite(e)&&e>=1010&&e<=2026?`Откроется карта ${w[W(e)]} года.`:"Выберите год с 1010 по 2026."},f("go").onsubmit=e=>{e.preventDefault();let t=W(y("jump").valueAsNumber);F("events").close(),si(t)}}var Mn={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},St=e=>Q.houses[e[0]]?.[0]??(e[6]==="lyceum"?"Демидовский лицей":u.models[e[0]]?.name??"Объект"),ri=e=>e[2]>2026?`с ${e[1]} года`:`${e[1]}–${e[2]-1}`,Tn=e=>e.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),bs=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),ai={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},ys={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function gs(){let e=new Map;return Q.objects.forEach((t,n)=>{!t||!Object.hasOwn(u.landscape,t[6])||(e.has(t[6])||e.set(t[6],[]),e.get(t[6]).push(n))}),e}function ws(e){let t=e[0],n=Q.houses[t],i=u.landscape[e[6]];if(i)return[i[2],i[3],i[4]];if(u.stories[t])return u.stories[t];if(n){let[,a,d,l,c,h,b,m,v]=n,E={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(c?m==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+d+(b?" по данным карты":" по оценке")+". Высота стен "+P(a)+" м"+(h?" по данным карты":" по расчёту")+". Крыша "+(E[l]??l)+(v?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",m]]}let[,s,o]=Mn[e[6]],r=e[6]==="tree"||e[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[s,r,o]}var Wt="sites",Yt=36,Rn=0,ci=new Map;function xs(e,t){let n=ci.get(e);if(n)return n;let i=Tn([St(t),t[0],t[8],Mn[t[6]]?.[0],u.landscape[t[6]]?.[2],ai[t[0]],ys[t[7]]].join(" "));return ci.set(e,i),i}function li(e,t,n,i){let s=C("button",void 0,"item");if(u.models[e]){let r=C("img");r.alt="",r.width=132,r.height=88,r.loading="lazy",r.src=ge(e),s.append(r)}else s.append(C("span",`№ ${i}`,"overline"));let o=C("span",t,"name");return o.append(C("small",n)),s.append(o,U("right")),s}function As(e,t){if(typeof e=="string"){let s=li(e,u.models[e].name,u.essays[e].category);return s.dataset.essay=e,s.onclick=()=>{Jn(e)},s}let n=H(e),i=li(n[0],St(n),`${ri(n)} · № ${e}`,e);return i.dataset.row=String(e),i.onclick=()=>{Mt(e,t,!0)},i}async function Kt(e=!0){let t=++Rn,n=Z[ee],i=Wt,s=f("rows"),o=f("count");p("more").hidden=!0,e&&(Yt=36,f("matches").scrollTop=0,s.replaceChildren());for(let r of document.querySelectorAll("[data-filter]"))S(r,r.dataset.filter===Wt);o.textContent="Открываем каталог…";try{await Te();let r=Q;if(t!==Rn||!F("directory").open)return;let a=Tn(y("search").value),d=a&&/^\d+$/.test(a)?Number(a):0,l=a.split(" ").filter(Boolean).map(R=>bs.get(R)??R),c=R=>l.every(N=>R.includes(N)),h=[],b=R=>{if(r.redirects[R]){if(!d)return;R=r.redirects[R]}let N=r.objects[R];if(N&&!(i==="frame"&&!Ue(R,w[n]))&&!(d&&R!==(r.redirects[d]??d))){if(!d&&l.length){let $=xs(R,N);if(!c($))return}h.push(R)}},m=l.length>0&&!d,v=(R,N)=>H(R)[1]-H(N)[1];if(i==="sites"&&!d){for(let{row:R}of Object.values(u.sites))b(R);if(l.length){let R=new Set;for(let[N,$]of gs())for(let te of $){let re=N+"/"+H(te)[0];R.has(re)||(R.add(re),b(te))}}m&&h.sort(v)}else if(d)b(d);else{for(let N=1;N<r.objects.length;N++)b(N);let R=N=>{let $=H(N);return u.sites[$[0]]?0:$[6]==="survey"?1:$[6]==="grove"?3:2};h.sort((N,$)=>{let te=R(N);return te-R($)||(m&&te===0?v(N,$):0)})}let E=i==="frame"||d?[]:Object.keys(u.essays).filter(R=>c(Tn([u.models[R].name,u.essays[R].category,ai[R]].join(" ")))),T=m&&i==="sites"?[...h,...E]:[...E,...h],I=T.length;o.textContent=I?`Найдено ${P(I)}${i==="frame"&&n>=0?` · ${w[n]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let D=document.createDocumentFragment();for(let R of T.slice(0,Yt))D.append(As(R,n));s.replaceChildren(D),p("more").hidden=I<=Yt}catch{t===Rn&&(o.textContent=yt)}}function di(e=""){Wt="sites";let t=y("search");t.value=e,gt("directory"),Kt()}function ks(){p("locate").onclick=()=>di(),y("search").oninput=()=>{Kt()},p("more").onclick=()=>{Yt+=36,Kt(!1)};for(let e of document.querySelectorAll("[data-filter]"))e.onclick=()=>{Wt=e.dataset.filter??"sites",Kt()}}var Sn=["map","walk","run","fly"],fi=Sn.slice(1),hi=6,ui=1500;function Re(e){return e.mode==="walk"||e.mode==="run"}function pi(e,t=!1){return e.mode==="run"||t?5:2.9}var Ft={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Fn(e,t){return{...Ft,tilt:e<t*.8?47:Ft.tilt}}var It=Math.PI/180,Jt=e=>Math.sin(It*e),Qt=e=>Math.cos(It*e);function Ct(e,t){let[n,i]=t.origin,[s,o]=t.grid;return e.x=_(e.x,n+6,n+(s-1)*t.cell-6),e.y=_(e.y,i+6,i+(o-1)*t.cell-6),e.heading=(e.heading%360+540)%360-180,e.tilt=_(e.tilt,e.mode==="map"?12:-77,Re(e)?74:90),e.distance=e.mode==="fly"?_(e.distance,hi,ui):_(e.distance,18,7200),e}function In(e,t,n=Ft){let i=e?.split(",");if(!i||i.length!==6||!i.every(h=>/^-?\d{1,5}(\.\d{1,4})?$/.test(h)))return{...n};let[s,o,r,a,d,l]=i.map(Number),c=Sn[l];return c?Ct({x:s,y:o,distance:r,heading:a,tilt:d,mode:c},t):{...n}}function Zt(e){return[e.x,e.y,e.distance,e.heading,e.tilt,Sn.indexOf(e.mode)].map(t=>Math.round(t*100)/100).join(",")}function en(e,t,n){let i=Jt(e.heading),s=Qt(e.heading),o=Jt(e.tilt),r=Qt(e.tilt),a=[i*r,s*r,-o],d=[s,-i,0],l=[i*o,s*o,r],c=e.mode==="map",h=c?e.distance:0,b=e.x-h*a[0],m=e.y-h*a[1],v=Math.max(0,t.level(e.x,e.y)),E=c?Math.max(v+Math.min(11,h*.09)+h*o,t.level(b,m)+2):v+(Re(e)?1.72:e.distance),T=(c?.41:.57)*Math.max(1,Math.min(1.7,.87/n));return{eye:[b,m,E],right:d,up:l,forward:a,horizontal:T*n,vertical:T,near:c?Math.max(.35,h*.005):.14,far:15e3}}function Es(e,t,n,i){let s=t-e.eye[0],o=n-e.eye[1],r=i-e.eye[2],a=l=>l[0]*s+l[1]*o+l[2]*r,d=a(e.forward);return{x:.5+a(e.right)/(2*d*e.horizontal),y:.5-a(e.up)/(2*d*e.vertical),depth:d}}function Cn(e,t,n,i){let s=(n*2-1)*e.horizontal,o=(1-i*2)*e.vertical,r=e.forward.map((h,b)=>h+s*e.right[b]+o*e.up[b]);if(r[2]>-.1)return;let[a,d,l]=e.eye,c=-l/r[2];for(let h=0;h<4;h++)c=(Math.max(0,t.level(a+c*r[0],d+c*r[1]))-l)/r[2];if(!(c<=0||c>e.far))return{x:a+c*r[0],y:d+c*r[1]}}function ut(e,t,n){let i=Jt(e.heading),s=Qt(e.heading);e.x+=t*s+n*i,e.y+=n*s-t*i}function Ms(e,t,n,i,s=.5,o=.5){let r=Cn(en(e,t,n),t,s,o);e.distance=_(e.distance*i,18,7200);let a=Cn(en(e,t,n),t,s,o);r&&a&&(e.x+=r.x-a.x,e.y+=r.y-a.y)}var _n=new TextDecoder("utf-8",{fatal:!0});function V(e){if(!e)throw new Error("Повреждены данные 3D-карты")}function Ts(e,t){let n=new DataView(t).getUint32(0,!0);V(n%4===0&&n+4+4*e.count*(13+e.eras.length)===t.byteLength);let i=JSON.parse(_n.decode(new Uint8Array(t,4,n))),s=new Float32Array(t,4+n);V(i.format===e.format&&s.every(Number.isFinite)&&i.binding.length===3&&i.binding[0]===u.world&&i.binding[1]===u.catalogue&&i.binding[2]===u.assets["profiles.bin"]&&i.dates.length===w.length&&i.extra.length+u.count===e.count&&Object.keys(i.houses).length+u.blocks===e.blocks);for(let[r,a,d,l,c]of i.dates){V(e.eras.includes(r)&&e.seasons.includes(a)&&e.seasons.includes(d)&&Number.isFinite(l)&&l>=0&&l<=1&&c.length<100);for(let[h,b,m]of c)V(Number.isInteger(h)&&h>0&&h<=u.count&&H(h)[6]==="navigation"&&Number.isFinite(b)&&Number.isFinite(m))}for(let r of i.extra){let[a,d,l]=r;V(r.length===11&&Number.isInteger(d)&&Number.isInteger(l)&&d>=1010&&d<l&&l<=2027&&(r[6]==="tree"&&a==="tilia"||r[6]==="survey"&&Object.hasOwn(i.houses,a)))}let o=new Set;for(let r of e.quarters){let a=i.quarters[r];V(a.length>0&&Object.hasOwn(u.assets,`city3d-tile-${r}.bin`));for(let d of a){V(Number.isInteger(d)&&d>0&&d<=e.count&&!o.has(d));let l=d<=u.count?H(d)[0]:i.extra[d-u.count-1][0];V(Object.hasOwn(Q.houses,l)||Object.hasOwn(i.houses,l)&&i.houses[l][9]===`city3d-tile-${r}.bin`),o.add(d)}}return V(o.size===e.blocks),{plan:i,fields:s}}function mi(e,t,n,i){let[s,o]=e.grid;V(n.byteLength===s*o*2);let r=new Int16Array(n),a=new Float32Array(r.length),d=0;for(let c=0;c<a.length;c++){d=(c%s===0?0:d)+r[c];let h=d*.01+(i?.values[c]??0);V(h>=-100&&h<=300),a[c]=h}return{era:t,values:a,level:(c,h)=>{let b=(c-e.origin[0])/e.cell,m=(h-e.origin[1])/e.cell;if(b<0||b>=s-1||m<0||m>=o-1)return-20;let v=Math.floor(b),E=Math.floor(m),T=E*s+v,I=b-v,D=m-E;return(a[T]*(1-I)+a[T+1]*I)*(1-D)+(a[T+s]*(1-I)+a[T+s+1]*I)*D}}}var Rs={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},Ss=[0,1,3,3,2,0];function tn(e,t,n=!1){let{count:i,origin:s,size:o,parts:r}=ve(e),a=new Float32Array(i*4),d=new Uint32Array(a.buffer),l=0;for(let{points:h,rgbm:b}of r){let m=t.get(b);V(m!==void 0);let v=n&&m===5;v&&V(h.length%18===0);let E=b&16777215|(v?11:m)<<24;for(let T=0;T<h.length;T+=3)a[l++]=s[0]+o[0]*(h[T]/65535),a[l++]=s[1]+o[1]*(h[T+1]/65535),a[l++]=s[2]+o[2]*(h[T+2]/65535),d[l++]=v?E|Ss[T/3%6]<<28:E}let c=Math.hypot(...s.map((h,b)=>Math.max(Math.abs(h),Math.abs(h+o[b]))));return V(c>0&&c<2e3),{data:a,radius:c,top:s[2]+o[2],bottom:s[2]}}function vi(e,t){let n=t.reduce((o,r)=>o+(e.get(H(r)[0])?.data.length??0)/4,0),i=new Float32Array(n*5),s=0;for(let o of t){let r=e.get(H(o)[0]);V(r);for(let a=0;a<r.data.length;a+=4)i[s++]=r.data[a],i[s++]=r.data[a+1],i[s++]=r.data[a+2],i[s++]=r.data[a+3],i[s++]=o}return i}var Fs=class ds{constructor(t,n,i,s,o){this.meta=t,this.plan=n,this.fields=i,this.base=s;for(let[l,c]of Object.entries(n.palette)){V(/^[0-9a-f]{8}$/.test(l));let h=l.match(/../g)??[];this.palette.set(Number.parseInt(h.reverse().join(""),16),Rs[c]??0)}let{base:r,overview:a}=JSON.parse(_n.decode(o)),d=new Map;for(let l=1;l<=t.count;l++){let c=l>u.count?n.extra[l-u.count-1][0]:H(l)[0];if(this.forms.has(c)||(V(Object.hasOwn(r,c)),this.forms.set(c,tn(Ae(r[c]),this.palette))),Q.redirects[l]||Object.hasOwn(Q.houses,c)||Object.hasOwn(n.houses,c))continue;let h=d.get(c)??[];h.push(l),d.set(c,h)}for(let[l,c]of d){let h=this.forms.get(l);V(h&&Object.hasOwn(u.assets,`mesh-${l}.bin`)),this.groups.push({key:l,rows:c,form:h,coarse:Object.hasOwn(a,l)?tn(Ae(a[l]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(l)||["tree","garden","grove","avenue"].includes(H(c[0])[6])})}this.tiles=new Map(t.quarters.map(l=>[l,n.quarters[l]])),V(Object.keys(r).length===this.forms.size&&Object.keys(a).every(l=>d.has(l))),fe(n.extra,n.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(t,n){let i=u.city;V(i?.format==="Y3D1"&&i.grid.every(c=>Number.isInteger(c)&&c>1&&c<=4096)&&i.count>=u.count&&i.count<=1e5&&i.cell>0&&i.cell<=20);let s=i.eras[i.eras.length-1],[o,r,a]=await Promise.all([me("city3d-layout.bin",t,n),me("city3d-forms.bin",t,n),me(`city3d-land-${s}.bin`,t,n),Te()]);t.throwIfAborted();let{plan:d,fields:l}=Ts(i,o);return new ds(i,d,l,mi(i,s,a),r)}async detail(t,n){let i=await me(t,n);if(t.startsWith("mesh-"))return tn(i,this.palette).data;let s=Number(t.slice(12,-4)),o=this.tiles.get(s),r=JSON.parse(_n.decode(i));V(o&&Object.keys(r).length===o.length);let a=new Map;for(let d of o){let l=H(d)[0];V(Object.hasOwn(r,l)),a.set(l,tn(Ae(r[l]),this.palette,!0))}return vi(a,o)}epoch(t,n,i){let[s,o,r,a,d]=this.plan.dates[t];V(s===n.era);let l=this.meta.count,c=this.fields,h=this.meta.eras.indexOf(s)+13,b=new Float32Array(Math.ceil((l+1)/256)*4096);for(let v=0;v<l;v++){let E=v+1,T=H(E),I=E*16;b[I]=c[v],b[I+1]=c[l+v],b[I+2]=c[h*l+v],b[I+3]=c[2*l+v];for(let D=0;D<3;D++)b[I+4+D]=c[(3+D)*l+v],b[I+8+D]=c[(6+D)*l+v],b[I+12+D]=c[(9+D)*l+v];b[I+7]=c[12*l+v],b[I+11]=Q.redirects[E]||!Ue(E,w[t])?T[2]:T[1],b[I+15]=T[2]}for(let[v,E]of this.plan.growth){let T=E[t];if(T)for(let I=4;I<=6;I++)b[v*16+I]*=T}for(let[v,E,T]of d)b[v*16]=E,b[v*16+1]=T;i&&ns(b,H,i.clearings);let m=yi(w[t]);return{index:t,surface:n,covers:[o,r],blend:a,positions:b,gardens:m,gardenKey:m.join("/"),december:i}}async prepare(t,n,i){let s=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let a of n)s.set(a.surface.era,Promise.resolve(a.surface));let o=new Map;for(let a of new Set(t)){let d=n.find(b=>b.index===a);if(d){o.set(a,Promise.resolve(d));continue}let l=this.plan.dates[a][0],c=s.get(l)??me(`city3d-land-${l}.bin`,i).then(b=>mi(this.meta,l,b,this.base));s.set(l,c);let h=w[a]===2026?me("city3d-december.bin",i).then(is):void 0;o.set(a,Promise.all([c,h]).then(([b,m])=>this.epoch(a,b,m)))}let r=new Map(await Promise.all(Array.from(o,async([a,d])=>[a,await d])));return t.map(a=>{let d=r.get(a);return V(d),d})}};function bi([e,t]){return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,span:Math.max(3,Math.hypot(e.x-t.x,e.y-t.y)),angle:Math.atan2(t.y-e.y,t.x-e.x)}}function nn(e){e.mode!=="map"&&(e.distance=e.mode==="fly"?Math.max(100,e.distance*1.6):Math.min(e.distance,260),e.mode="map",e.tilt=42)}function Is(e,t){let n=new Set,i=new Map,s=f("city-stick"),o=f("city-pins"),r=s.querySelector("span"),a={x:0,y:0},d=0,l=0,c,h=!1,b=0;function m(x){let L=t.current();if(!L||!u.city)return;let j=L.display.view,J=j.mode;x(j),J!=="map"&&j.mode==="map"&&ne(),Ct(j,u.city),t.move()}function v(x,L){let j=t.current();if(!j)return;let{display:J,renderer:ce}=j;m(G=>{if(G.mode==="fly"){G.distance/=x;return}if(Re(G)){x>1?nn(G):j.streets?.move(G,0,.45*pi(G));return}let le=e.getBoundingClientRect(),de=J.layout==="side"?2:1,we=L?(L.x-le.left)/le.width*de:.5,Qe=L?(L.y-le.top)/le.height:.5;Ms(G,ce.surface(),le.width/le.height/de,x,we-Math.floor(we),Qe)})}function E(x,L){let j=t.current();if(!j)return;let{renderer:J,display:ce}=j,G=e.getBoundingClientRect(),le=G.width/(ce.layout==="side"?2:1);m(de=>{let we=L.x-x.x,Qe=L.y-x.y;if(de.mode!=="map"||h){de.heading+=we*(de.mode==="map"?.28:-.25),de.tilt-=Qe*.2;return}let Xn=J.surface(),wt=en(de,Xn,le/G.height),pn=vt=>Cn(wt,Xn,(vt.x-G.left)/le-b,(vt.y-G.top)/G.height),pt=pn(x),mt=pn(L),ot=2*wt.vertical*de.distance/G.height;pt&&mt&&Math.hypot(pt.x-mt.x,pt.y-mt.y)<Math.max(12,ot*Math.hypot(we,Qe)*9)?(de.x+=pt.x-mt.x,de.y+=pt.y-mt.y):ut(de,-we*ot,Qe*ot/Math.max(.22,Math.sin(It*de.tilt)))})}e.oncontextmenu=o.oncontextmenu=x=>x.preventDefault(),e.onpointerdown=o.onpointerdown=x=>{if(!t.current()||x.button>2||i.size>=2)return;let L=x.target instanceof HTMLButtonElement?x.target:void 0;if(L&&x.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(x.pointerId),i.set(x.pointerId,{x:x.clientX,y:x.clientY}),i.size>1){c=void 0;return}h=x.button!==0||x.shiftKey,b=t.current()?.display.layout==="side"&&x.clientX-e.getBoundingClientRect().left>=e.clientWidth/2?1:0,c=h?void 0:{x:x.clientX,y:x.clientY,pin:L}},e.onpointermove=x=>{let L=i.get(x.pointerId);if(!L)return;let j={x:x.clientX,y:x.clientY};if(c&&Math.hypot(c.x-j.x,c.y-j.y)<5)return;c=void 0;let J=i.size===2?bi([...i.values()]):void 0;if(i.set(x.pointerId,j),!J)return E(L,j);let ce=bi([...i.values()]),G=t.current();G&&!Re(G.display.view)&&v(J.span/ce.span,ce),m(le=>{le.heading+=(J.angle-ce.angle)/It,le.tilt-=(ce.y-J.y)*.25})},e.onpointerup=x=>{let L=i.has(x.pointerId)&&i.size===1?c:void 0;if(i.delete(x.pointerId),c=void 0,L){if(L.pin)return L.pin.click();let j=e.getBoundingClientRect();t.pick((x.clientX-j.left)/j.width,(x.clientY-j.top)/j.height)}},e.onpointercancel=e.onlostpointercapture=x=>{i.delete(x.pointerId),c=void 0},e.onwheel=o.onwheel=x=>{if(!t.current()||x.ctrlKey&&x.deltaMode!==0)return;x.preventDefault();let L=x.deltaMode===0?1:x.deltaMode===1?17:240;v(Math.exp(_(x.deltaY*L*.0017,-.54,.54)),{x:x.clientX,y:x.clientY})};let T=()=>m(x=>{nn(x),x.tilt=x.tilt>=89.99?Fn(e.clientWidth,e.clientHeight).tilt:90}),I=()=>m(x=>{x.heading=0}),D=()=>m(x=>Object.assign(x,Fn(e.clientWidth,e.clientHeight)));p("city-in").onclick=()=>v(.7),p("city-out").onclick=()=>v(1/.7),p("city-plan").onclick=T,p("city-north").onclick=I,p("city-reset").onclick=D,p("city-left").onclick=()=>m(x=>{x.heading-=22.5}),p("city-right").onclick=()=>m(x=>{x.heading+=22.5}),p("city-up").onclick=()=>m(x=>{x.tilt-=12}),p("city-down").onclick=()=>m(x=>{x.tilt+=12});for(let x of fi)p(`city-${x}`).onclick=()=>t.travel(x);let R=(...x)=>Number(x.some(L=>n.has(L)));function N(x){let L=t.current();if(!L)return;let j=a.x+R("KeyD","ArrowRight")-R("KeyA","ArrowLeft"),J=a.y+R("KeyW","ArrowUp")-R("KeyS","ArrowDown"),ce=x/Math.max(1,Math.hypot(j,J));m(G=>{if(G.heading+=(R("KeyE")-R("KeyQ"))*68*x,G.tilt+=(R("KeyF")-R("KeyR"))*46*x,Re(G)){let le=pi(G,R("ShiftLeft","ShiftRight"));L.streets?.move(G,j*ce*le,J*ce*le)}else if(G.mode==="fly"){let le=R("PageUp")-R("PageDown");G.distance*=Math.exp(le*x);let de=_(G.distance*.55,12,240);ut(G,j*ce*de,J*ce*de)}else ut(G,j*G.distance*.46*ce,J*G.distance*.46*ce)})}function $(x){if(d=0,!t.current()||document.querySelector("dialog[open]"))return ne();!a.x&&!a.y&&!ie.some(L=>n.has(L))||(N(_((x-l)/1e3,0,.12)),l=x,d=requestAnimationFrame($))}function te(){d||(l=performance.now(),N(.04),d=requestAnimationFrame($))}function re(){a={x:0,y:0},r&&(r.style.transform="")}function ne(){n.clear(),i.clear(),c=void 0,re(),cancelAnimationFrame(d),d=0}function ye(x){if(!s.hasPointerCapture(x.pointerId))return;let L=s.getBoundingClientRect(),j=x.clientX-L.x-L.width*.5,J=x.clientY-L.y-L.height*.5,ce=Math.max(26,Math.hypot(j,J));a={x:j/ce,y:-J/ce},r&&(r.style.transform=`translate(${a.x*26}px,${-a.y*26}px)`),te()}s.onpointerdown=x=>{s.setPointerCapture(x.pointerId),ye(x)},s.onpointermove=ye,s.onpointerup=s.onpointercancel=s.onlostpointercapture=re;let ie=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",x=>{if(document.querySelector("dialog[open]")||x.defaultPrevented||x.metaKey||x.ctrlKey||x.altKey||f("city").hidden)return;let L=t.current()?.display.view;if(x.key==="Escape")L&&L.mode!=="map"?t.travel("map"):t.exit();else{if(!L||x.target instanceof HTMLInputElement)return;if(ie.includes(x.code)){if((x.code==="PageUp"||x.code==="PageDown")&&L.mode!=="fly")return;if(n.has(x.code))return x.preventDefault();n.add(x.code),te()}else if(x.code==="ShiftLeft"||x.code==="ShiftRight"){Re(L)&&n.add(x.code);return}else if(x.code==="KeyN")I();else if(x.code==="KeyT")T();else if(x.code==="Digit0")D();else if(x.key==="+"||x.key==="="||x.code==="NumpadAdd")v(.8);else if(x.key==="-"||x.code==="NumpadSubtract")v(1.25);else if(x.key==="Enter"&&x.target===e)t.pick(.5,.5);else return}x.preventDefault()}),window.addEventListener("keyup",x=>n.delete(x.code)),window.addEventListener("blur",ne),ne}var Cs=["a","b"],_s=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function yi(e){return Object.keys(u.landscape).filter(t=>{let[n,i]=u.landscape[t];return n<=e&&e<i})}let gi=Object.entries(u.december).filter(([,e])=>e.model),wi=gi.map(([,e])=>e.model),zs=new Map(Object.entries(u.december).map(([e,t])=>[t.camera.join(","),e]));function zn(e,t){let n=In(u.december[e].camera.join(","),u.city),i=pe.clientWidth/Math.max(1,pe.clientHeight)/(t==="side"?2:1);if(e==="square"&&i<1.39){let s=.41*i*_(.87/i,1,1.7);n.distance=Math.max(n.distance,76/s),n.x+=6,n.y-=8}else if(e==="firebird"&&i<.47){let s=_(5.55/(.9689999999999999*i)-13,0,17);n.x-=s*Jt(n.heading),n.y-=s*Qt(n.heading),n.tilt=-Math.atan(1.55/(13+s))/It}return Ct(n,u.city)}function xi(e,t){let n=Zt(e);return zs.get(n)??["square","firebird"].find(i=>Zt(zn(i,t))===n)}function Dn(e){let t=f("winter-selection"),n=u.december[e];if(t.hidden=!n?.model,t.replaceChildren(),t.hidden)return;let i=C("button",n.title);k(i,"Подойти к скульптуре · "+n.title),i.append(U("right")),i.onclick=()=>f("winter-stops").querySelector('[data-winter-look="'+e+'"]').click(),t.append(i,C("p",n.note))}function Ds(e,t){let n=f("winter-tours"),i={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова"},s=c=>()=>{w[Z[ee]]===2026&&(Ke(),F("city-spots").close(),e(zn(c,q.layout)),pe.focus({preventScroll:!0}))};for(let[c,h]of Object.entries(u.december)){if(h.parent)continue;let b=C("button",i[c]);b.dataset.winter=c,k(b,i[c]+" · "+h.title+" · декабрь 2026 года"),b.onclick=s(c),n.append(b);let m=C("button",h.title);m.append(U("right")),m.onclick=s(c);let v=C("section");v.append(m,C("p",h.note));let E=C("div");E.className="winter-looks";for(let[T,I]of Object.entries(u.december)){if(I.parent!==c)continue;let D=C("button",I.title);D.prepend(U("place")),D.dataset.winterLook=T,D.title=I.note,k(D,I.title+" · "+I.note),D.onclick=s(T),E.append(D)}E.childElementCount&&v.append(E),f("winter-stops").append(v)}B(f("winter-sources"),ii(2026)[3]);for(let[c,h,b,m,v,E]of _s){let T=C("button",c);T.prepend(U("place")),T.append(U("right")),T.onclick=()=>{F("city-spots").close(),e({...Ft,x:h,y:b,distance:m,heading:v,tilt:E})},f("city-stops").append(T)}p("city-places").onclick=()=>{let c=w[Z[ee]];f("winter-places").hidden=c!==2026,f("winter-notes").open=!1,Dn(c===2026?xi(q.view,q.layout):void 0),f("garden-heading").textContent="Сады и улицы · "+c;let h=f("garden-stops");h.replaceChildren();for(let b of yi(c)){let[,,m,v]=u.landscape[b],E=C("button",m);E.title=v,E.dataset.garden=b,E.append(U("right")),E.onclick=()=>{F("city-spots").close(),e(In(u.gardenFocus[b].camera.join(","),u.city))};let T=C("section");T.dataset.area=b;let I=C("details");I.append(C("summary","История и источники"),C("p",v));let D=C("div",void 0,"links");if(B(D,u.landscape[b][4]),I.append(D),u.gardenFocus[b].walk){let R=C("a","Прогулка по Стрелке · "+c);R.href="/yaroslavl-walk#garden="+b+"&year="+c,I.append(R)}T.append(E,I),h.append(T)}gt("city-spots"),f("city-options").scrollTop=0};for(let c of[1010,1250,1500,1700,1800,1900,2026]){let h=C("span",String(c));h.style.left=`${100*W(c)/O}%`,f("city-ticks").append(h)}let o=f("city-seam"),r=c=>{let h=_(c,0,100);o.setAttribute("aria-valuenow",String(Math.round(h))),o.style.setProperty("--divide",`${h}%`),t(h)},a=()=>Number(o.getAttribute("aria-valuenow")),d=0,l=0;o.onpointerdown=c=>{o.setPointerCapture(c.pointerId),d=c.clientX,l=a()},o.onpointermove=c=>{o.hasPointerCapture(c.pointerId)&&r(l+100*(c.clientX-d)/f("city-map").clientWidth)},o.onkeydown=c=>{if(c.key==="ArrowLeft")r(a()-3);else if(c.key==="ArrowRight")r(a()+3);else if(c.key==="Home")r(0);else if(c.key==="End")r(100);else return;c.preventDefault(),c.stopPropagation()}}function sn(e,t){let{layout:n,active:i}=e;f("city").dataset.layout=n;for(let r of["one","side","curtain"])S(p(`city-${r}`),n===r);for(let r of Cs){let a=p(`city-${r}`);a.hidden=n==="one"&&r!==i,S(a,r===i);let d=a.querySelector("span"),l=a.querySelector("strong");d&&(d.textContent=n==="one"?"Год":r==="a"?"Слева":"Справа");let c=r===i?t:Z[r];l&&(l.textContent=String(w[c])),k(a,(n==="one"?"Выбрать дату":r==="a"?"Год слева":"Год справа")+" · "+w[c])}se(y("city-year"),t),p("city-prev").disabled=t<=0,p("city-next").disabled=t>=O;let[,s,o]=ii(w[t]);f("winter-tours").hidden=w[t]!==2026||w[Z[i]]!==2026,f("city-era").textContent=s,k(p("city-dates"),`Ключевые даты · ${s}. ${o}`)}function Os(e,t){let{view:n,layout:i,split:s}=e;if(!f("winter-tours").hidden){let m=xi(n,i),v=u.december[m]?.parent??m;for(let E of f("winter-tours").querySelectorAll("button"))E.dataset.winter===v?E.setAttribute("aria-current","location"):E.removeAttribute("aria-current")}let o=p("city-north").querySelector("svg");o&&(o.style.transform=`rotate(${-n.heading}deg)`);let r=n.mode==="map",a=n.mode==="fly";S(p("city-plan"),r&&n.tilt===90);for(let m of fi)S(p(`city-${m}`),n.mode===m);f("city-stick").hidden=r;let d=p("city-in"),l=p("city-out"),c=f("city-altitude");if(c.hidden===a&&(c.hidden=!a,d.replaceChildren(U(a?"altitude":"add")),l.replaceChildren(U(a?"altitude":"less")),k(d,a?"Подняться (+ или Page Up)":"Приблизить карту"),k(l,a?"Снизиться (− или Page Down)":"Отдалить карту")),a){let m=`${Math.round(n.distance)} м`;c.textContent!==m&&(c.textContent=m)}d.disabled=a?n.distance>=ui:!r||n.distance<=18,l.disabled=a?n.distance<=hi:r&&n.distance>=7200;let h=f("city-metre");if(h.hidden=!r,r){let m=t.frame(e).vertical*2*n.distance/Math.max(1,t.canvas.clientHeight),v=10**Math.floor(Math.log10(m*90)),E=v*([5,2,1].find(T=>T*v<=90*m)??1);h.style.width=`${E/m}px`,h.textContent=E>=1e3?`${P(E/1e3)} км`:`${P(E)} м`}let b=f("city-seam");b.hidden=i==="one",b.tabIndex=i==="curtain"?0:-1,b.setAttribute("aria-hidden",String(i!=="curtain")),b.setAttribute("aria-valuenow",String(Math.round(s))),b.setAttribute("aria-valuetext",`${Math.round(s)}% слева`),b.style.setProperty("--divide",`${i==="side"?50:s}%`)}var Ps=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function Ns(e,t,n,i){let s=f("city-pins"),{layout:o,view:r,active:a,split:d}=e;if(s.hidden||r.mode!=="map"||r.tilt<24||r.distance<225){s.replaceChildren();return}let l=n.frame(e),c=n.canvas.clientWidth,h=n.canvas.clientHeight,b=p("city-names").getBoundingClientRect().right,m=c<600?3:6,v=[];for(let[T,I]of n.epochs.entries()){let D=w[I.index],R=I.positions,N=o==="one"?a:T===0?"a":"b",$=o==="side"?c/2:c*d/100,te=T===1?$:0,re=T===0&&o!=="one"?$:c,ne=tt(e.selected,I.index),ye=Ps.map(([ie,x])=>[u.sites[ie]?.row,x]);if(ne){let ie=ye.find(([x])=>x===ne)?.[1]??St(H(ne));ye.unshift([ne,ie.length>27?`${ie.slice(0,26)}…`:ie])}for(let[ie,x]of ye){if(!ie)continue;let L=H(ie);if(D<L[1]||D>=L[2])continue;let j=ie*16,J=(t.forms.get(L[0])?.top??0)*R[j+6],ce=Es(l,R[j],R[j+1],R[j+2]+J);if(ce.depth<60)continue;let G=ce.x*(o==="side"?c*.5:c)+(o==="side"?te:0),le=ce.y*h,de=x.length*3.9+15;if(!(G-de<te+10||G+de>Math.min(c-76,re-10)||le<(G-de<b+10?128:68)||le>h-(c<616?157:115))&&!v.some(we=>Math.abs(we.x-G)<de+we.half+15&&Math.abs(we.y-le)<69)&&(v.push({id:ie,selected:ie===ne,index:I.index,side:N,title:x,x:G,y:le,half:de}),v.filter(we=>we.side===N).length>=m/(o==="one"?1:2)))break}}let E=new Map(Array.from(s.querySelectorAll("button"),T=>[T.dataset.pin,T]));for(let{id:T,selected:I,index:D,side:R,title:N,x:$,y:te}of v){let re=`${R}-${T}`,ne=E.get(re)??C("button",N);ne.dataset.pin=re,ne.dataset.row=String(T),ne.style.left=`${Math.round($)}px`,ne.style.top=`${Math.round(te)}px`,ne.setAttribute("aria-current",String(I)),k(ne,`${N} · ${w[D]}`),ne.onclick=()=>i(T,D,R),ne.isConnected||s.append(ne),E.delete(re)}for(let T of E.values())T.remove()}var _t=class{constructor(e,t,n){this.gl=e;let i=e.createProgram();V(i),this.program=i;for(let[s,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let r=e.createShader(s);if(V(r),e.shaderSource(r,o),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(r)??"Shader");e.attachShader(i,r),e.deleteShader(r)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(i)??"Pipeline")}gl;locations=new Map;program;at(e){return this.locations.has(e)||this.locations.set(e,this.gl.getUniformLocation(this.program,e)),this.locations.get(e)??null}use(e,t,n){let i=this.gl;i.useProgram(this.program),i.uniform3fv(this.at("eye"),e.eye),i.uniform3fv(this.at("rightAxis"),e.right),i.uniform3fv(this.at("upAxis"),e.up),i.uniform3fv(this.at("forwardAxis"),e.forward),i.uniform3fv(this.at("pivot"),t),i.uniform1f(this.at("span"),n);let{horizontal:s,vertical:o,near:r,far:a}=e;i.uniform4f(this.at("lens"),s,o,(a+r)/(a-r),-2*a*r/(a-r))}sampler(e,t,n){let i=this.gl;i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,n),i.uniform1i(this.at(e),t)}};function zt(e,t=!1){let n=e.createTexture();V(n),e.bindTexture(e.TEXTURE_2D,n);for(let i of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,i,e.CLAMP_TO_EDGE);for(let i of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,i,t?e.LINEAR:e.NEAREST);return n}function Us(e,t,n){let i=zt(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.R16F,t.grid[0],t.grid[1],0,e.RED,e.FLOAT,n.values),i}function Ls(e,t,n){let i=zt(e),s=t.slice(),o=w[n];for(let r=0;r<t.length;r+=16){let a=t[r+11]<=o&&o<t[r+15];if(s[r+3]=0,a&&o===2026){let d=H(r/16);s[r+3]=+(d[6]==="site")}s[r+11]=a?Math.cos(t[r+3]):2,s[r+15]=Math.sin(t[r+3]);for(let d=0;d<3;d++)s[r+8+d]=Math.sqrt(t[r+8+d]),s[r+12+d]=Math.sqrt(t[r+12+d])}return e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,1024,t.length/4096,0,e.RGBA,e.FLOAT,s),i}function on(e,t){let n=zt(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),n}var Ai=class{constructor(e,t,n){this.gl=e,this.size=t;let i=e.createFramebuffer();V(i),this.buffer=i,e.bindFramebuffer(e.FRAMEBUFFER,i),this.depth=zt(e,n),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,t,t,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,this.depth,0),n?(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE)):(this.color=zt(e),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,t,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.color,0)),V(e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),e.bindFramebuffer(e.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function ki(e,t){let n=t?4:5,i=new Uint32Array(e.buffer,e.byteOffset,e.length),s=i.length/n;V(s>0&&Number.isInteger(s)&&s%3===0);let o=2**Math.ceil(Math.log2(2*s)),r=new Uint32Array(o),a=new Uint32Array(i.length),d=s<65535?new Uint16Array(s):new Uint32Array(s),l=0;for(let h=0;h<s;h++){let b=h*n,m=0;for(let E=0;E<n;E++)m=Math.imul(m^i[b+E],2654435761);let v=(m^m>>>16)&o-1;for(;r[v];){let E=(r[v]-1)*n,T=0;for(;T<n&&a[E+T]===i[b+T];)T++;if(T===n)break;v=v+1&o-1}if(!r[v]){for(let E=0;E<n;E++)a[l*n+E]=i[b+E];r[v]=++l}d[h]=r[v]-1}let c=a.subarray(0,l*n);return{packed:c,indices:d,bytes:c.byteLength+d.byteLength}}var Dt=class{constructor(e,t,n){this.gl=e;let i=n?16:20,{packed:s,indices:o,bytes:r}=t instanceof Float32Array?ki(t,!!n):t;this.count=o.length;let a=e.createVertexArray(),d=e.createBuffer();V(a&&d),this.vao=a,this.buffer=d,this.elements=e.createBuffer(),this.bytes=r,this.indexType=o.BYTES_PER_ELEMENT===2?e.UNSIGNED_SHORT:e.UNSIGNED_INT,e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,s,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.elements),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o,e.STATIC_DRAW);for(let l=0;l<3;l++)e.enableVertexAttribArray(l);e.vertexAttribPointer(0,3,e.FLOAT,!1,i,0),e.vertexAttribPointer(1,4,e.UNSIGNED_BYTE,!1,i,12),n?(e.bindBuffer(e.ARRAY_BUFFER,n),e.vertexAttribPointer(2,1,e.FLOAT,!1,4,0),e.vertexAttribDivisor(2,1)):e.vertexAttribPointer(2,1,e.FLOAT,!1,i,16),e.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function Ei(e,t,n,i){let s=[],o=Math.min(e-1,Math.max(0,Math.round(t))),r=a=>Math.max(1,Math.floor(Math.max(n*.43,Math.abs(a-o))/i));for(let a=o;a>0;a-=r(a))s.push(a);s.push(0),s.reverse();for(let a=o+r(o);a<e-1;a+=r(a))s.push(a);return o!==e-1&&s.push(e-1),s}function js(e,t){let{forward:n,right:i,up:s,vertical:o,horizontal:r,eye:a}=e,l=[n,...[1,-1].flatMap(c=>[n.map((h,b)=>h*r+c*i[b]),n.map((h,b)=>h*o+c*s[b])])].map(([c,h,b])=>({nx:c,ny:h,bias:(c*(t.origin[0]-a[0])+h*(t.origin[1]-a[1])+b*((b>0?300:0)-a[2]))/t.cell}));return(c,h)=>{let b=0,m=t.grid[0]-1;for(let{nx:v,ny:E,bias:T}of l){let I=-(T+E*(E>0?h:c));if(v>0)b=Math.max(b,I/v);else if(v<0)m=Math.min(m,I/v);else if(I>0)return}if(b<=m)return[b,m]}}var Bs=class{constructor(e){this.gl=e,this.vao=e.createVertexArray(),this.buffer=e.createBuffer(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.UNSIGNED_SHORT,!1,4,0),e.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(e,t,n,i,s,o){let r=this.gl,a=o?15:36,d=Ei(e.grid[0],(n-e.origin[0])/e.cell,s/e.cell,a),l=Ei(e.grid[1],(i-e.origin[1])/e.cell,s/e.cell,a);this.count=(l.length-1)*(d.length*2+2);let c=new Uint16Array(this.count*2),h=0,b=js(t,e);for(let m=1;m<l.length;m++){let v=b(l[m-1],l[m]);if(!v)continue;let E=0,T=d.length-1;for(;E+1<T&&d[E+1]<v[0];)E++;for(;T>E+1&&d[T-1]>v[1];)T--;c[h++]=d[E],c[h++]=l[m];for(let I=E;I<=T;I++){let D=d[I];c[h++]=D,c[h++]=l[m],c[h++]=D,c[h++]=l[m-1]}c[h++]=d[T],c[h++]=l[m-1]}r.bindBuffer(r.ARRAY_BUFFER,this.buffer),this.count=h/2,r.bufferData(r.ARRAY_BUFFER,c.subarray(0,h),r.DYNAMIC_DRAW)}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawArrays(e.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Mi(e,t,n,i,s){let o=t-e.eye[0],r=n-e.eye[1],a=i-e.eye[2],{right:d,up:l,forward:c,horizontal:h,vertical:b}=e,m=o*c[0]+r*c[1]+a*c[2];return m+s<e.near||Math.abs(o*d[0]+r*d[1])>m*h+s*(1+h)||Math.abs(o*l[0]+r*l[1]+a*l[2])>m*b+s*(1+b)?1/0:Math.max(m,.1)}var qs=1024*1024,Ot=56*qs,$s=3,Xs=18,Hs=class{constructor(e,t,n,i){this.world=t,this.redraw=n,this.notice=i,this.gl=e,this.instances=e.createBuffer();for(let{key:s,form:o,coarse:r}of t.groups)this.base.set(s,new Dt(e,o.data,this.instances)),r&&this.overview.set(s,new Dt(e,r.data,this.instances));for(let[s,o]of t.tiles){let r=`city3d-tile-${s}.bin`;this.streets.push({rows:o,batch:new Dt(e,vi(t.forms,o)),name:r})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(e,t){this.wanted.set(e,Math.max(t,this.wanted.get(e)??0));let n=this.detailed.get(e);return n&&(this.detailed.delete(e),this.detailed.set(e,n)),n}beginFrame(){if(this.staged.size){let e=new Set(this.ranked());for(let[t,n]of this.staged){if(!e.has(t))continue;for(let[s,o]of this.detailed){if(this.used+n.bytes<=Ot)break;e.has(s)||(this.used-=o.bytes,o.dispose(),this.detailed.delete(s))}V(this.used+n.bytes<=Ot);let i=new Dt(this.gl,n,t.startsWith("mesh-")?this.instances:void 0);this.detailed.set(t,i),this.used+=i.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let e=Ot,t=[];for(let[n]of Array.from(this.wanted).sort((i,s)=>s[1]-i[1])){let i=this.costs.get(n)??0;if(!(i>e)&&(e-=i,t.push(n),t.length===Xs))break}return t}schedule(e){let t=this.ranked();this.priorities=new Set(t);for(let[i,s]of this.running)this.priorities.has(i)||s.abort();let n=t.some(i=>this.blocked.has(i));this.failed!==n&&(this.failed=n,this.notice(n)),this.queue=t.filter(i=>!this.detailed.has(i)&&!this.blocked.has(i)&&!this.running.has(i)),e?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<$s&&this.queue.length;){let e=this.queue.shift();if(!e)break;let t=new AbortController;this.running.set(e,t);let n=t.signal;this.world.detail(e,n).then(i=>{if(n.aborted||!this.priorities.has(e))return;V(i.byteLength<=Ot);let s=ki(i,e.startsWith("mesh-"));V(s.bytes<=Ot),this.costs.set(e,s.bytes),this.staged.set(e,s)}).catch(()=>{n.aborted||this.blocked.add(e)}).finally(()=>{this.running.delete(e),(!n.aborted||this.priorities.has(e))&&this.redraw(),this.drain()})}}list(e,t,n,i,s=!1){let{positions:o}=e,r=w[e.index],a=new Float32Array(this.world.meta.count),d=0,l=[],c=n/(t.vertical*2),h=s&&t.eye[2]<110,b=(m,v)=>{let E=m*16;if(r<o[E+11]||r>=o[E+15])return 1/0;let T=o[E],I=o[E+1],D=o[E+2];if(i){let R=1.42*i.span+v+90;return Math.abs(T-i.pivot[0])<R&&Math.abs(I-i.pivot[1])<R?i.span:1/0}return Mi(t,T,I,D,v)};for(let m of this.streets){let v=1/0;for(let T of m.rows){let I=this.world.forms.get(H(T)[0]);v=Math.min(v,b(T,I?.radius??100))}if(!Number.isFinite(v)||h&&v>1400)continue;let E=!i&&v<c*(s?.36:1.1)?this.ask(m.name,c*15/v):void 0;l.push({batch:E||m.batch,first:0,count:0})}for(let m of this.world.groups){let{key:v,form:E,plant:T}=m,I=e.december&&ts(v);I&&!this.bare.has(v)&&this.bare.set(v,[!1,!0].map(ie=>new Dt(this.gl,ss(e.december,E.top,ie),this.instances)));let D=I?this.bare.get(v)[0]:this.base.get(v),R=I?this.bare.get(v)[1]:this.overview.get(v);if(!D)continue;let N=[],$=[],te,re=d,ne=`mesh-${v}.bin`,ye=Object.hasOwn(u.sites,v);for(let ie of m.rows){let x=ie*16,L=E.radius*Math.max(o[x+4],o[x+5],o[x+6]),j=b(ie,L);if(!Number.isFinite(j)||h&&!ye&&j>(T?780:1150))continue;let J=c*L/j;if(!(J<(s?T?2.4:1.7:.7))){if(!i&&!I&&(ye?J>45:T?j<29&&N.length<4:J>90&&j<105)&&(te=this.ask(ne,ye?J*3:T?30/j:J*.14),te&&!s)){N.push(ie);continue}R&&J>(I?52:T?18:ye?12:9)*(s?2:1)?$.push(ie):a[d++]=ie}}d>re&&l.push({batch:R??D,first:re,count:d-re}),$.length&&(l.push({batch:D,first:d,count:$.length}),a.set($,d),d+=$.length),N.length&&te&&(l.push({batch:te,first:d,count:N.length}),a.set(N,d),d+=N.length)}return{objects:l,ids:a.subarray(0,d)}}draw({objects:e,ids:t}){let n=this.gl;n.bindBuffer(n.ARRAY_BUFFER,this.instances),n.bufferData(n.ARRAY_BUFFER,t,n.STREAM_DRAW);for(let{batch:i,first:s,count:o}of e)n.bindVertexArray(i.vao),o?(n.vertexAttribPointer(2,1,n.FLOAT,!1,4,s*4),n.drawElementsInstanced(n.TRIANGLES,i.count,i.indexType,0,o)):n.drawElements(n.TRIANGLES,i.count,i.indexType,0);n.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let e of this.running.values())e.abort();for(let e of this.streets)e.batch.dispose();for(let e of this.base.values())e.dispose();for(let e of this.overview.values())e.dispose();for(let e of this.bare.values())for(let t of e)t.dispose();for(let e of this.detailed.values())e.dispose();this.gl.deleteBuffer(this.instances)}},Be=`#version 300 es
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
`;function Vs(e){return e.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var rn=`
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
`,Ti=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,Ri=Ti+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,Gs=`${Be+Ye}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,Ws=`${Be+Ye+rn}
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
`,Si=`${Be+Ye}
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
`,Fi=`${Be+Ye+rn+Ri+gn}
#ifdef HISTORICAL_FINISH
${Vn}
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
`,Ii=`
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
`,Ys=`${Be+Ye+Ii}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,Ks=`${Be}void main(){}`,Ci=`${Be+Ye+Ii}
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
`,_i=`${Be+Ye+rn+Ri+gn}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${Vn}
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
}`;function On(e,t,n,i){let s=t==="one"?e:Math.round(e*(t==="side"?.5:n/100)),o=i===0?0:s,r=i===0?s:e;return t==="side"?{left:o,width:r-o,start:o,end:r}:{left:0,width:e,start:o,end:r}}function zi(e,t){let n=(i,s)=>new _t(e,i,t?Vs(s):s);return{sky:n(Gs,Ws),objects:n(Ci,_i),land:n(Si,Fi)}}let Di=[-512,-768,1408,1536];function Js(e,t,n){let[i,s,o,r]=Di,a=C("canvas"),d=1.25;a.width=o*d,a.height=r*d;let l=a.getContext("2d");V(l),l.setTransform(d,0,0,d,-i*d,-s*d),l.lineJoin=l.lineCap="round";function c(m){l.beginPath();for(let[v,E]of m)l.lineTo(v,E)}let h=m=>"rgb("+t.surfaces[m].join(",")+")";for(let m of n)for(let[v,E]of t.gardens[m].plots)c(E),l.fillStyle=h(v),l.fill();for(let m of n)for(let[v,E,T]of t.gardens[m].ways)c(T),l.lineWidth=E,l.strokeStyle=h(v),l.stroke();let b=on(e,a);return a.width=a.height=1,b}var Qs=class{constructor(e,t,n,i){this.canvas=e,this.world=t;let s=e.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!s||s.getParameter(s.MAX_TEXTURE_SIZE)<Math.max(...t.meta.paint))throw new Error("WebGL 2");this.gl=s,this.still=zi(s,!1),this.movement=zi(s,!0),this.depths=new _t(s,Ys,Ks),this.sample=new Ai(s,1,!1),this.terrain=new Bs(s),this.houses=new Hs(s,t,n,i),s.disable(s.DITHER),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),this.check()}canvas;world;still;movement;finishes;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(e,t){let n=!this.finishes&&e.some(c=>w[c]<2026),i=n&&matchMedia("(pointer: coarse)").matches,s=this.world.prepare(e,this.epochs,t),[o,r]=n?await Promise.all([s,Ki(i?128:256,t)]):[await s,void 0],a=new Set(o.flatMap(c=>c.covers)),d=Array.from(a).filter(c=>!this.covers.has(c)||!this.crops.has(c)&&o.some(h=>w[h.index]<2026&&h.covers.includes(c))),l=new Map;try{let c=await Promise.all(d.map(h=>ke(`city3d-cover-${h}.webp`,t)));for(let[h,b]of d.entries()){t.throwIfAborted();let m=await createImageBitmap(new Blob([c[h]],{type:"image/webp"}));l.set(b,m),V(m.width===this.world.meta.paint[0]&&m.height===this.world.meta.paint[1])}return t.throwIfAborted(),this.stage(o,l,r,i),o}finally{for(let c of l.values())c.close()}}stage(e,t,n,i){let s=this.gl;try{n&&!this.finishes&&(this.finishes=Ji(s,_t,{objectVertex:Ci,objectFragment:_i,landVertex:Si,landFragment:Fi},this.world.plan.palette,i,n));for(let[o,r]of t)this.covers.has(o)||this.covers.set(o,on(s,r)),e.some(a=>w[a.index]<2026&&a.covers.includes(o))&&this.crops.set(o,rs(r,this.world.meta,xn));for(let o of e)this.lands.has(o.surface.era)||this.lands.set(o.surface.era,Us(s,this.world.meta,o.surface)),this.gardens.has(o.gardenKey)||this.gardens.set(o.gardenKey,Js(s,this.world.plan,o.gardens)),this.layers.has(o)||this.layers.set(o,{december:o.december?new yn(s,o.december,{Pipeline:_t,header:Be,lens:Ye,air:rn,paint:on,winterModels:wi}):void 0,poses:Ls(s,o.positions,o.index),shadows:new Ai(s,1536,!0),centre:[0,0,0],span:0});this.check()}catch(o){throw this.release(this.epochs),o}this.epochs=e,this.lastFrame=void 0,this.lists.clear(),this.release(e)}release(e){e.some(t=>w[t.index]<2026)||(this.finishes?.dispose(),this.finishes=void 0);for(let[t,n]of this.layers)e.includes(t)||(n.december?.dispose(),this.gl.deleteTexture(n.poses),n.grass?.dispose(),n.shadows.dispose(),this.layers.delete(t));for(let[t,n]of this.lands)e.some(i=>i.surface.era===t)||(this.gl.deleteTexture(n),this.lands.delete(t));for(let[t,n]of this.gardens)e.some(i=>i.gardenKey===t)||(this.gl.deleteTexture(n),this.gardens.delete(t));for(let t of this.crops.keys())e.some(n=>w[n.index]<2026&&n.covers.includes(t))||this.crops.delete(t);for(let[t,n]of this.covers)e.some(i=>i.covers.includes(t))||(this.gl.deleteTexture(n),this.covers.delete(t))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let e=this.gl,t=performance.now()-this.submitted;return e.clientWaitSync(this.fence,0,0)===e.TIMEOUT_EXPIRED?(t>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&t<33&&++this.fastFrames>=16&&(this.slow=!1),e.deleteSync(this.fence),this.fence=null,!1)}shadow(e,t,n,i,s){let o=this.gl,r=Re(i)?142:i.mode==="fly"?_(i.distance*3,142,3200):_(i.distance*.78,72,3200),a=Re(i)?52:i.mode==="fly"?r/3:0,d=n.forward[0]*a,l=n.forward[1]*a,c=[i.x+d,i.y+l,17];t.span>0&&(Math.abs(r-t.span)<r*.16&&Math.hypot(t.centre[0]-c[0],t.centre[1]-c[1])<r*.15||s)||(t.centre=c,t.span=r,o.bindFramebuffer(o.FRAMEBUFFER,t.shadows.buffer),o.disable(o.SCISSOR_TEST),o.viewport(0,0,t.shadows.size,t.shadows.size),o.clear(o.DEPTH_BUFFER_BIT),this.depths.use(n,c,r),this.depths.sampler("poses",0,t.poses),this.houses.draw(this.houses.list(e,n,t.shadows.size,{span:r,pivot:c})))}render(e,t,n,i,s=!1){let o=this.gl,r=this.layers.get(e),a=this.lands.get(e.surface.era),d=this.covers.get(e.covers[0]),l=this.covers.get(e.covers[1]);V(r&&a&&d&&l);let{centre:c,span:h}=r,b=s?this.movement:this.still,{sky:m}=b,v=!i&&w[e.index]<2026,{land:E,objects:T}=v?this.finishes:b,I=R=>{R.use(t,c,h),o.uniform1i(R.at("december"),+!!r.december),R.sampler("lamps",5,r.december?.map??d),R.sampler("streets",6,r.december?.roads??d),r.december&&R!==m&&(o.uniform4fv(R.at("cinemaAxis"),r.december.cinemaAxis),o.uniform4fv(R.at("merchantAxis"),r.december.merchantAxis),o.uniform4fv(R.at("walkExtents"),r.december.walkExtents))};I(E),v&&(this.finishes.bind(E,s),o.uniform3fv(E.at("pavingRGB"),this.world.plan.surfaces.paving.map(R=>R/255))),E.sampler("elevation",0,a),E.sampler("firstCover",1,d),E.sampler("secondCover",2,l),E.sampler("shade",3,r.shadows.depth),E.sampler("gardenCover",4,this.gardens.get(e.gardenKey)),o.uniform4fv(E.at("gardenBounds"),Di),o.uniform1i(E.at("picking"),Number(i)),o.uniform3f(E.at("grid"),...this.world.meta.origin,this.world.meta.cell),o.uniform1f(E.at("blend"),e.blend),this.terrain.draw(),I(T),v&&this.finishes.bind(T,s),T.sampler("poses",0,r.poses),T.sampler("shade",3,r.shadows.depth),o.uniform1i(T.at("picking"),Number(i)),o.uniform1i(T.at("selected"),tt(n.selected,e.index)??0),!i&&!this.lists.has(e)&&this.lists.set(e,this.houses.list(e,t,this.canvas.height,void 0,s));let D=this.lists.get(e);if(V(D),this.houses.draw(D),!i){let R=w[e.index];if(R<2026){let[N,$,te]=t.eye,[re,ne,ye,ie]=xn;N>re-42&&N<re+ye+42&&$>ne-42&&$<ne+ie+42&&te-e.surface.level(N,$)<52&&(r.grass??=new wn(o,ls(_t,o,Be,Ye,Ti),on,as(this.world,e,R,H,this.crops,xn),this.world.meta,e.surface),r.grass.draw(t,r)&&(this.windy=!0))}I(m),o.bindVertexArray(null),o.drawArrays(o.TRIANGLES,0,3)}r.december?.draw(t,i,Mi,s)}surface(){let e=this.epochs[0].surface,t=this.epochs[1]?.surface;return t&&t!==e?{...e,level:(n,i)=>Math.max(e.level(n,i),t.level(n,i))}:e}frame(e){let t=this.canvas,n=t.clientWidth/Math.max(t.clientHeight,1)/(e.layout==="side"?2:1);return en(e.view,this.surface(),n)}draw(e,t=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:n,gl:i}=this,s=n.clientWidth,o=n.clientHeight;if(!s||!o||!this.epochs.length)return;let r=Math.min(window.devicePixelRatio,2,Math.sqrt((t?this.slow?154e3:295e3:235e4)/(s*o))),a=Math.max(2,Math.round(s*r)),d=Math.max(2,Math.round(o*r));(n.width!==a||n.height!==d)&&(n.width=a,n.height=d),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let l=this.frame(e),{view:c}=e;this.terrain.arrange(this.world.meta,l,c.x,c.y,Re(c)?0:c.distance,t);for(let[h,b]of this.epochs.entries()){let m=On(a,e.layout,e.split,h);if(m.start===m.end)continue;let v=this.layers.get(b);V(v),this.shadow(b,v,l,c,t),i.bindFramebuffer(i.FRAMEBUFFER,null),i.enable(i.SCISSOR_TEST),i.scissor(m.start,0,m.end-m.start,d),i.viewport(m.left,0,m.width,d),i.clear(i.DEPTH_BUFFER_BIT),this.render(b,l,e,!1,t)}i.disable(i.SCISSOR_TEST),t||this.check(),this.lastFrame={frame:l,display:{...e,view:{...e.view}}},this.houses.schedule(t),this.fence&&i.deleteSync(this.fence),this.submitted=performance.now(),this.fence=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),i.flush(),this.windy&&!t&&this.epochs.every(h=>w[h.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Je,80))}pick(e,t){if(!this.lastFrame)return;let{display:n,frame:i}=this.lastFrame,{canvas:s,gl:o}=this,r=_(Math.floor(e*s.width),0,s.width-1),a=_(Math.floor((1-t)*s.height),0,s.height-1),d=r<On(s.width,n.layout,n.split,0).end?0:1,l=On(s.width,n.layout,n.split,d);o.bindFramebuffer(o.FRAMEBUFFER,this.sample.buffer),o.viewport(l.left-r,-a,l.width,s.height),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT);let c=this.epochs[d];this.render(c,i,n,!0);let h=new Uint8Array(4);o.readPixels(0,0,1,1,o.RGBA,o.UNSIGNED_BYTE,h),o.bindFramebuffer(o.FRAMEBUFFER,null),this.check();let b=h[0]+h[1]*256+h[2]*65536,m=n.layout==="one"?n.active:d===0?"a":"b";return{row:b,index:c.index,side:m}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let e of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(e.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},qe=24,Oi=(e,t)=>Math.floor(e/qe)+1024*Math.floor(t/qe),$e=.34,Pi=9;function an(e,t,n,i,s=$e){let o=n-e,r=i-t,a=Math.min(1,Math.max(0,-(e*o+t*r)/Math.max(1e-6,o*o+r*r))),d=e+a*o,l=t+a*r;return d*d+l*l<s*s}function Zs(e,t,n,i,s,o){let r=Math.cos(t[n+3]),a=Math.sin(t[n+3]),d=i*r+s*a,l=s*r-i*a,c=t[n+4],h=t[n+5],b=t[n+6],m=e.data;for(let v=0;v<m.length;v+=12){let E=m[v]*c-d,T=m[v+4]*c-d,I=m[v+8]*c-d;if(Math.max(E,T,I)<-$e||Math.min(E,T,I)>$e)continue;let D=m[v+1]*h-l,R=m[v+5]*h-l,N=m[v+9]*h-l;if(Math.max(D,R,N)<-$e||Math.min(D,R,N)>$e||Math.max(m[v+2],m[v+6],m[v+10])*b+d*t[n+7]<o+.22)continue;let $=E*R-T*D,te=T*N-I*R,re=I*D-E*N;if($>0&&te>0&&re>0||$<0&&te<0&&re<0||an(E,D,T,R)||an(T,R,I,N)||an(I,N,E,D))return!0}return!1}var eo=class{constructor(e,t){this.world=e,this.epoch=t;for(let s of t.december?.barriers??[]){let[o,r,a,d,l]=s,c=$e+l;for(let h=Math.floor((Math.min(r,d)-c)/qe);h<=Math.floor((Math.max(r,d)+c)/qe);h++)for(let b=Math.floor((Math.min(o,a)-c)/qe);b<=Math.floor((Math.max(o,a)+c)/qe);b++){let m=1024*h+b;this.fences.has(m)||this.fences.set(m,[]),this.fences.get(m).push(s)}}let n=t.positions,i=w[t.index];for(let s=1;s<=e.meta.count;s++){let o=s*16;if(i<n[o+11]||i>=n[o+15])continue;let r=H(s);if(r[6]==="navigation"||r[0]==="reed")continue;let a=e.forms.get(r[0]);if(!a)continue;let d=this.tree(r)?Math.max(Pi,$e+.23*n[o+4]):a.radius*Math.max(n[o+4],n[o+5])+$e,l=n[o],c=n[o+1];for(let h=Math.floor((c-d)/qe);h<=Math.floor((c+d)/qe);h++)for(let b=Math.floor((l-d)/qe);b<=Math.floor((l+d)/qe);b++){let m=1024*h+b,v=this.occupants.get(m)??[];v.push(s),this.occupants.set(m,v)}}}world;epoch;occupants=new Map;fences=new Map;tree(e){if(["garden-lime","orchard-apple","garden-spruce"].includes(e[0]))return!0;let t=e[6];return t==="tree"||t==="garden"||t==="grove"||t==="avenue"}free(e,t,n){let s=this.epoch.surface.level(e,t);if(s<=.18)return!1;for(let[r,a,d,l,c]of this.fences.get(Oi(e,t))??[])if(an(r-e,a-t,d-e,l-t,$e+c))return!1;let o=this.epoch.positions;for(let r of this.occupants.get(Oi(e,t))??[]){let a=r*16,d=H(r),l=e-o[a],c=t-o[a+1];if(this.tree(d)){if(l*l+c*c<Math.max(n,$e+.23*o[a+4])**2)return!1;continue}let h=this.world.forms.get(d[0]);if(h&&Zs(h,o,a,l,c,s-o[a+2]))return!1}return!0}},to=class{constructor(e,t){this.epochs=t,this.obstacles=Array.from(new Set(t),n=>new eo(e,n))}epochs;obstacles;walkable(e,t,n=0){return this.obstacles.every(i=>i.free(e,t,n))}arrive(e){if(this.walkable(e.x,e.y))return e.tilt=-6,!0;let t=_(e.distance*.4,18,78);for(let n of[Math.min(Pi,t*.12),0])for(let i of[1,.68,1.35,.4]){let s=t*i;for(let o of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let r={...e,heading:e.heading+o};if(ut(r,0,-s),!this.walkable(r.x,r.y,n))continue;let a={...r},d=0;for(;d<s*.54&&(ut(a,0,1.5),!!this.walkable(a.x,a.y,n));)d+=1.5;if(!(d<s*.54))return Object.assign(e,r,{tilt:s>45?-15:-10}),!0}}return this.find(e)?(e.tilt=-4,!0):!1}find(e){if(this.walkable(e.x,e.y))return!0;for(let t=1;t<=180;t+=t<22?1:3){let n=Math.min(96,Math.ceil(t*5));for(let i=0;i<n;i++){let s={...e},o=i*Math.PI*2/n;if(ut(s,t*Math.sin(o),-t*Math.cos(o)),this.walkable(s.x,s.y))return e.x=s.x,e.y=s.y,!0}}return!1}move(e,t,n){let i={...e};ut(i,t,n);let s=Math.ceil(Math.hypot(t,n)/.22);if(!s)return;let o=(i.x-e.x)/s,r=(i.y-e.y)/s,a=(d,l)=>!this.walkable(d,l)||this.epochs.some(({surface:c})=>Math.abs(c.level(e.x,e.y)-c.level(d,l))>.25)?!1:(e.x=d,e.y=l,!0);for(let d=0;d<s&&!(!a(e.x+o,e.y+r)&&!(o&&a(e.x+o,e.y))&&(!r||!a(e.x,e.y+r)));d++);}},Se=f("city"),pe=f("city-map"),Ni=["one","side","curtain"],Fe,he,Xe,q={view:{...Ft},layout:"one",split:50,selected:0,active:"b"},Pn,_e,nt=0,cn=0,Ui=0,Pt=0,Nn=0,Li=0,ln=!1,dn=!1,fn=!1,be=!1,Nt,Ut=0;function ze(e="",t,n=!1){clearTimeout(Li);let i=f("city-status");i.hidden=!e,i.toggleAttribute("data-blocking",n),f("city-message").textContent=e;let s=p("city-retry");s.hidden=!t,s.onclick=t??null}function Lt(){fn?ze("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{fn=!1,he?.retry(),ze()}):ze()}function jt(e){_e||!be||(ze(e),Li=window.setTimeout(Lt,2900))}function no(e){fn=e,!_e&&be&&Lt()}function Bt(){ln=!1,clearTimeout(Ui);let e=p("city-play");e.replaceChildren(U("play")),k(e,"Запустить смену лет")}function Un(){nt=Z[ee],sn(q,nt),document.querySelector("dialog[open]")||ht()}function ji(e){e.set("mode","3d"),e.set("camera",Zt(q.view)),q.selected&&e.set("selected",String(q.selected)),q.layout!=="one"?e.set("view",q.layout):e.delete("view"),q.layout==="curtain"&&e.set("split",String(Math.round(q.split*10)/10)),f("city-pins").hidden&&e.set("labels","0")}function hn(){clearTimeout(cn),cn=0,_e&&(_e.abort(),_e=void 0,Se.setAttribute("aria-busy","false"),Lt())}function Ke(){Bt(),be&&(hn(),Nt(),sn(q,Z[ee]),nt=Z[ee])}function Ln(){be=!1,Pn?.abort(),Pn=void 0,hn(),Bt(),Nt(),cancelAnimationFrame(Pt),Pt=0,clearTimeout(Nn),dn=!1,Xe=void 0,he?.dispose(),he=void 0,pe.width=pe.height=1;for(let e of["dates","renderer","view","selected"])delete pe.dataset[e];f("city-pins").replaceChildren(),fn=!1,ze()}function jn(e){for(let t of Se.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))t.inert=!e}function it(e){let t=new URLSearchParams;ji(t),Ln(),jn(!1),Se.setAttribute("aria-busy","false"),ze(e,()=>{qn(t)},!0)}function io(){Se.hidden||(Ut++,Ln(),A(),Se.hidden=!0,delete z.dataset.city)}function so(){Ke()}function Je(){!be||Pt||document.hidden||(Pt=requestAnimationFrame(()=>{if(Pt=0,he?.busy())return Je();Bi()}))}function Bi(){if(!(!be||!he||!Fe||document.hidden))try{he.draw(q,dn),Os(q,he),Ns(q,Fe,he,Xi),pe.dataset.renderer="WebGL2",pe.dataset.gardens=he.epochs.map(e=>e.gardens.join(" ")).join(","),pe.dataset.dates=he.epochs.map(e=>w[e.index]).join(","),pe.dataset.view=Zt(q.view),pe.dataset.selected=String(q.selected)}catch{it("Браузер прервал отрисовку карты. Повторите попытку.")}}function un(){be&&(Re(q.view)||(Xe=void 0),dn=!0,Je(),clearTimeout(Nn),Nn=window.setTimeout(()=>{dn=!1,Je(),document.querySelector("dialog[open]")||ht()},145))}function qi(e,t=!1){return!Fe||!he?!1:(Xe=new to(Fe,he.epochs),(t?Xe.arrive(q.view):Xe.find(q.view))?(q.view.mode=e,Ct(q.view,Fe.meta),!0):(Xe=void 0,!1))}function oo(e){if(!be)return;let t=q.view;if(_e||Lt(),e==="map"||t.mode===e)Nt(),nn(t);else if(e==="fly")t.distance=Re(t)?60:_(t.distance*.18,60,300),t.tilt=_(t.tilt,24,55),t.mode=e,jt("Меняйте высоту стрелками справа или клавишами + и −.");else if(Re(t))t.mode=e;else if(qi(e,!0))jt("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{jt("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}pe.focus({preventScroll:!0}),un()}function ro(e){if(!e||!Fe||!he)return;let t=he.epochs[q.layout==="one"||ee==="a"?0:1];e=tt(e,t.index)??e;let n=e*16,s=(Fe.forms.get(H(e)[0])?.radius??25)*Math.max(...t.positions.subarray(n+4,n+7)),o=pe.clientWidth/Math.max(1,pe.clientHeight)/(q.layout==="side"?2:1);q.view=Ct({x:t.positions[n],y:t.positions[n+1],distance:_(s*3.25/Math.min(1,Math.max(.5,o)),55,1200),heading:-30,tilt:39,mode:"map"},Fe.meta),Xe=void 0}function Bn(e={}){return{dates:{...Z},layout:q.layout,active:ee,selected:q.selected,...e}}function qt(e){return Bn({dates:{...Z,[ee]:e}})}function ao(){if(ln){if(Z[ee]===O)return Bt();Ui=window.setTimeout(()=>{st(qt(Z[ee]+1))},725)}}async function st(e){let t=he;if(!t)return!1;hn();let n=new AbortController;_e=n;let{dates:i}=e,s=e.layout==="one"?[i[e.active]]:[i.a,i.b],o=t.epochs.length===s.length&&t.epochs.every((r,a)=>r.index===s[a]);Se.setAttribute("aria-busy","true"),be&&!o&&ze(`Загружаем ${s.map(r=>w[r]).join(" и ")}…`);try{o||await t.prepare(s,n.signal)}catch{if(_e!==n||he!==t)return!1;if(n.abort(),_e=void 0,Bt(),Se.setAttribute("aria-busy","false"),!be)throw new Error("Initial terrain unavailable");return Un(),ze("Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",()=>{st(e)}),!1}if(_e!==n||he!==t)return!1;_e=void 0;try{let r=!be;Rt(w[i.a],w[i.b],e.active),q={...q,active:e.active,layout:e.layout,selected:e.selected},e.focus?ro(e.selected):o||(Xe=void 0);let a=!1;return Re(q.view)&&!Xe&&!qi(q.view.mode)&&(Nt(),nn(q.view),a=!0),Se.setAttribute("aria-busy","false"),be=!0,r&&jn(!0),Lt(),Un(),Bi(),be?(a&&jt("Берег изменился. Камера поднялась над городом."),ao(),!0):!1}catch{return it("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function $t(e,t=!1){if(!be)return;Bt(),hn(),Tt(),nt=_(e,0,O),sn(q,nt);let n=()=>{st(qt(nt))};t?cn=window.setTimeout(n,90):n()}function $i(e){Ke(),Rt(w[Z.a],w[Z.b],e),q.active=e,Un()}function Xi(e,t,n){!he||!be||($i(n),e>=At&&e<=At+wi.length&&w[t]===2026?(p("city-places").click(),e===At?(Dn(),f("winter-notes").open=!0,f("winter-notes").scrollIntoView({block:"start"})):(Dn(gi[e-At-1][0]),f("winter-selection").querySelector("button").focus({preventScroll:!0}))):e>0&&Fe&&e<=Fe.meta.count?Mt(e,t):(q.selected=0,ht(),Je(),jt("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function co(e,t){if(!(!he||!be))try{let n=he.pick(e,t);n&&Xi(n.row,n.index,n.side)}catch{it("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function qn(e){let t=u.city;if(!t)return!1;let n=++Ut;Se.hidden||Ln(),z.dataset.city="true",Se.hidden=!1,Se.setAttribute("aria-busy","true");let i=Ni.find(l=>l===e.get("view"))??(e.has("compare")&&!e.has("mode")?"side":"one"),s=Number(e.get("split")??50),o=Number.isFinite(s)?_(s,0,100):50;q={layout:i,active:ee,split:o,selected:0,view:In(e.get("camera"),t,Fn(pe.clientWidth,pe.clientHeight))};let r=e.get("winter");w[Z[ee]]===2026&&!e.has("camera")&&Object.hasOwn(u.december,r)&&(q.view=zn(r,i));let a=e.get("labels")!=="0";S(p("city-names"),a),f("city-pins").hidden=!a,f("city-seam").hidden=!0,f("city-stick").hidden=!0,sn(q,Z[ee]),jn(!1),A({save:ji,stop:Ke,choose:$t,inspect:(l,c)=>st({...qt(c),selected:l})}),ze("Открываем 3D-карту Ярославля…",void 0,!0);let d=new AbortController;Pn=d;try{if(!pe.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1}))return it("3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."),!1;if(!window.isSecureContext||!crypto.subtle)return it("Откройте атлас через HTTPS, на localhost или из автономного файла."),!1;let l=performance.now(),c=0,h=0,b=T=>{c+=T;let I=Math.floor(c/1e6);n!==Ut||d.signal.aborted||I<=h||performance.now()-l<3500||(h=I,ze(`Загружаем 3D-карту… Получено ${I} МБ`,void 0,!0))},m=Fe??await Fs.load(d.signal,b);if(d.signal.aborted||n!==Ut)return!1;Fe=m,he=new Qs(pe,m,Je,no);let v=Number(e.get("focus")??e.get("selected")),E=Number.isSafeInteger(v)&&v>0&&v<=t.count?v:0;return await st(Bn({selected:E,focus:e.has("focus")}))}catch{return n===Ut&&!d.signal.aborted&&(d.abort(),it(u.offline?"Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком.":"Не удалось загрузить 3D-карту. Проверьте подключение и нажмите «Повторить».")),!1}}function lo(e,t){if(g){Ke(),st({...qt(t),selected:e,focus:!0});return}let n={...Z,[ee]:t};Rt(w[n.a],w[n.b],ee),qn(new URLSearchParams({focus:String(e)}))}function fo(){if(!u.city)return;p("city-guide").onclick=()=>gt("city-help"),p("city-search").onclick=()=>di(),p("city-dates").onclick=oi,p("city-prev").onclick=()=>$t(nt-1),p("city-next").onclick=()=>$t(nt+1),p("city-names").onclick=()=>{let t=f("city-pins");t.hidden=!t.hidden,S(p("city-names"),!t.hidden),ht(),Je()};for(let t of["a","b"])p(`city-${t}`).onclick=()=>{q.layout==="one"?oi():$i(t)};for(let t of Ni)p(`city-${t}`).onclick=()=>{Ke(),st(Bn({layout:t}))};let e=y("city-year");e.oninput=()=>$t(e.valueAsNumber,!0),e.onchange=()=>{cn&&$t(e.valueAsNumber)},p("city-play").onclick=()=>{if(ln)return Ke();Ke(),ln=!0;let t=p("city-play");t.replaceChildren(U("pause")),k(t,"Приостановить смену лет"),st(qt(Z[ee]===O?0:Z[ee]+1))},Ds(t=>{q.view=t,q.selected=0,un()},t=>{q.split=t,un()}),Nt=Is(pe,{current:()=>he&&be?{renderer:he,display:q,streets:Xe}:void 0,move:un,travel:oo,exit:so,pick:co}),pe.addEventListener("webglcontextlost",t=>{t.preventDefault(),Se.hidden||it("Графическая память недоступна. После восстановления нажмите «Повторить».")}),pe.addEventListener("webglcontextrestored",()=>{!Se.hidden&&!be&&it("Графика восстановлена. Сейчас можно открыть карту снова.")}),window.addEventListener("resize",Je),document.addEventListener("visibilitychange",()=>{g&&(document.hidden?Ke():Je())})}function ho(){let e=f("download");e.download="yaroslavl-centre.json.gz",e.href=ue("centre.json.gz"),B(f("bibliography"),Object.keys(u.sources));for(let t of document.querySelectorAll("dialog")){let n=t.querySelector(".close");n&&(n.onclick=()=>t.close()),t.addEventListener("click",i=>{if(i.target!==t)return;let s=t.getBoundingClientRect();(i.clientX<s.left||i.clientX>s.right||i.clientY<s.top||i.clientY>s.bottom)&&t.close()})}}var $n=0,Hi=Promise.resolve();async function Vi(e){let t=++$n;g?.stop(),Tt();let n=document.querySelectorAll("dialog[open]");if(n.length&&(Hi=Promise.all(Array.from(n,h=>new Promise(b=>{h.addEventListener("close",()=>b(),{once:!0}),h.close()})))),await Hi,t!==$n)return;let i=new URLSearchParams(e);io();let[s,o]=(i.get("compare")??"1010,2026").split(",").map(Number);Rt(s,o,i.get("active")==="a"?"a":"b");let r=i.get("garden"),a=Number(i.get("year"));if(!i.has("year")&&Object.hasOwn(u.december,i.get("winter"))&&(a=2026),r&&Object.hasOwn(u.landscape,r)){let[h,b]=u.landscape[r];(!w.includes(a)||a<h||a>=b)&&(a=w.find(m=>h<=m&&m<b)),i.set("camera",u.gardenFocus[r].camera.join(","))}w.includes(a)&&Rt(ee==="a"?a:w[Z.a],ee==="b"?a:w[Z.b],ee);let d=qn(i);if(e==="roadmap"){gt("city-help");let h=f("roadmap");return h.open=!0,h.querySelector("summary").focus(),h.scrollIntoView(),d}if(!await d||t!==$n)return;let l=i.get("object")??e,c=Object.hasOwn(u.sites,l)?u.sites[l].row:Number(l);Object.hasOwn(u.essays,l)?await Zn(l):Number.isInteger(c)&&c>0&&c<=u.city.count&&await Mt(c,w.includes(a)?W(a):Z[ee],!w.includes(a))}function uo(){vs(),ks(),ms(lo),fo(),ho(),window.addEventListener("hashchange",e=>{Vi(new URL(e.newURL).hash.slice(1))}),Vi(location.hash.slice(1))}uo()})();})();
