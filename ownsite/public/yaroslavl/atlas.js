"use strict";(()=>{var vn=[["brick",2.24,1.44],["timber",2.56,1.76],["plaster",2.4,2.4],["stone",1.8,1.8],["soil",2,2],["paving",2.4,2.4]];function Ze(g,k){let f=Math.imul(g+141,374761393)^Math.imul(k+735,668265263);return f=Math.imul(f^f>>>13,1274126177),((f^f>>>16)>>>0)/4294967296}var Xt=(g,k,f)=>g+(k-g)*f,bn=g=>g-Math.floor(g),po=g=>Math.max(0,Math.min(1,g));function rt(g){let k=po(g);return k*k*(3-2*k)}function De(g,k,f,p=f){let y=g*f,M=k*p,F=Math.floor(y),_=Math.floor(M),z=F&f-1,O=_&p-1,S=F+1&f-1,A=_+1&p-1,u=rt(y-F),x=rt(M-_);return Xt(Xt(Ze(z,O),Ze(S,O),u),Xt(Ze(z,A),Ze(S,A),u),x)-.5}var mo=Math.PI*2;function bo(g,k,f){let p=De(k,f,4),y=De(k,f,32),M=De(k,f,128),F=De(k,f,256),_=Math.max(0,-M-.17)*3,z=.13*M+.12*F-.15*_,O=1+z+.1*y,S=7e-4*M+6e-4*F,A;if(g==="brick"||g==="paving"){let u=g==="paving",x=u?18:16,P=u?12:8,C=f*x+(u?.11:.026)*y,L=Math.floor(C),Y=(L+x)%x,j=k*P+Y%2*.5+(u?.47:.09)*Ze(Y,0)+(u?.12:.025)*y,Q=Ze((Math.floor(j)+P)%P,Y),se=Math.abs(bn(j)-.5),oe=Math.abs(bn(C)-.5),de=Math.min((.5-se)*(u?1.5:3.1),.5-oe)-.054*_,ge=rt((de-.014)/(u?.15:.083)),we=(.5-se*se-oe*oe)*ge;S+=(u?.011:.0045)*ge+(u?.014:.002)*we+.0017*y,O*=Xt(u?.61:1.26,.98+.32*(Q-.5)+.1*p,ge),A=Xt(.94,u?.59:.77,ge)+.13*M}else if(g==="timber"){let u=Math.floor(f*8),x=bn(f*8),P=bn(k+Ze(u,8))-.5,C=x-.26-.48*Ze(u,2),L=Math.exp(-P*P*790-C*C*29),Y=De(k,f,4,16)+L*C*2.7,j=f+.012*Y,Q=De(k,j,8,128),se=Math.sin(mo*(j*64+.46*De(k,j,4,32))),oe=rt((De(k,j,8,256)-.25)*6),de=rt(Math.min(x,1-x)*12);S+=.004*de+.009*Math.sin(Math.PI*x)+.0016*Q-.001*oe-.002*L,O=(.97+.25*(Ze(u,3)-.5)+.24*Q+.054*se-.26*oe-.19*L+.4*z)*(.56+.44*de),A=.73+.1*Q+.16*oe}else if(g==="plaster"){let u=De(k,f,8)+.53*y+.2*M,x=rt((-u-.31)*7);S+=.0013*y+.002*p-.0013*x,O=1+.63*z+.08*u+.065*p-.105*x,A=.82+.08*y+.09*x}else if(g==="stone"){let u=De(k+.043*y,f+.04*p,8,16),x=rt((.048-Math.abs(u+.12))*20);S+=.0023*y+.002*u-.0013*_,O+=.21*u+.12*p-.08*x-.09*_,A=.72+.21*y+.14*_}else{let u=De(k,f,64),x=rt((u+.27*M-.17)*5);S+=.006*y+.002*u+.005*x,O+=.25*y+.25*p+.21*u+.14*x-.11*_,A=.91-.24*x+.07*y}return[O,S,A]}async function Ki(g,k){let f=performance.now(),p=g*g,y=new Uint8ClampedArray(p*vn.length*4),M=new Float32Array(p);for(let[F,[_,z,O]]of vn.entries()){let S=F*p;for(let A=0;A<p;A++){(A&2047)===0&&(k?.throwIfAborted(),performance.now()-f>6&&(await(globalThis.scheduler?.yield?.()??new Promise(C=>setTimeout(C,0))),f=performance.now()));let[u,x,P]=bo(_,(A%g+.5)/g,(Math.floor(A/g)+.5)/g);M[A]=x,y[4*(S+A)]=u*127.5,y[4*(S+A)+3]=P*255}for(let A=0;A<p;A++){let u=A%g,x=M[u+1===g?A+1-g:A+1]-M[u?A-1:A+g-1],P=M[(A+g)%p]-M[(A+p-g)%p];y[4*(S+A)+1]=128+x*g*63.5/z,y[4*(S+A)+2]=128+P*g*63.5/O}}return new Uint8Array(y.buffer)}function vo(g,k,f){let p=k?128:256,y=g.createTexture(),M=g.TEXTURE_2D_ARRAY;g.activeTexture(g.TEXTURE7),g.bindTexture(M,y),g.texImage3D(M,0,g.RGBA8,p,p,vn.length,0,g.RGBA,g.UNSIGNED_BYTE,f),g.generateMipmap(M),g.texParameteri(M,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR),g.texParameteri(M,g.TEXTURE_MAG_FILTER,g.LINEAR);let F=g.getExtension("EXT_texture_filter_anisotropic");return F&&!k&&g.texParameterf(M,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),y}function yo(g){function k(f){return Object.entries(g).filter(([,y])=>y===f).map(([y])=>"rgb=="+Number.parseInt(y.slice(0,6),16)).join("||")||"false"}return`
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${k("plaster")}))return 2;
 if(k==0&&(${k("stone")}))return 3;
 return -1;
}`}var Vn=`
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${vn.map(([,g,k])=>"vec2("+g+","+k+")").join(",")});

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
`;function Ji(g,k,f,p,y,M){let{objectVertex:F,objectFragment:_,landVertex:z,landFragment:O}=f,S=P=>P.replace(`#version 300 es
`,`#version 300 es
#define HISTORICAL_FINISH
`),A=S(F).replace("// HISTORICAL_CLASSIFIER",yo(p)),u={};for(let[P,C,L]of[["objects",A,_],["land",z,O]])u[P]=new k(g,C,S(L));let x=vo(g,y,M);return{...u,bind(P,C){g.uniform1i(P.at("moving"),Number(C)),g.activeTexture(g.TEXTURE7),g.bindTexture(g.TEXTURE_2D_ARRAY,x),g.uniform1i(P.at("finishes"),7),g.uniform1f(P.at("detailRange"),y?45:100)},dispose(){g.deleteTexture(x);for(let P of Object.values(u))g.deleteProgram(P.program)}}}function Qi(g,k,f){let p=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(g),y=setTimeout(k,p?24e4:3e4),M;return p&&(M=setTimeout(k,6e4)),{received(F){!p||F<=0||(clearTimeout(M),M=setTimeout(k,3e4),f?.(F))},close(){clearTimeout(M),clearTimeout(y)}}}var es=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function ts(g){return es.has(g)}function ns(g,k,f){for(let p=1;p*16<g.length;p++){let y=p*16;if(g[y+11]>2026||g[y+15]<=2026)continue;let M=g[y],F=g[y+1];if(M<-300||M>400||F<-270||F>350)continue;let _=k(p)[0];if(!(_!=="auto"&&!es.has(_)))for(let[z,O,S,A,u,x]of f){let P=M-z,C=F-O;if(Math.abs(P*S+C*A)<=u&&Math.abs(C*S-P*A)<=x){g[y+11]=g[y+15];break}}}}function He(g){if(!g)throw new Error("Invalid December 2026 geometry")}function is(g){let k=new DataView(g).getUint32(0,!0),f=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(g,4,k)));He(f.format==="YDW1"&&f.year===2026);for(let[F,_]of[[f.walks,6],[f.clearings,6],[f.barriers,5],[f.pools,5]])He(Array.isArray(F)&&F.length>0&&F.every(z=>z.length===_&&z.every(Number.isFinite)));He(f.walks.length===3&&f.walks.every(([,,F,_,z,O])=>Math.abs(F*F+_*_-1)<1e-4&&z>0&&O>0)),He(f.roads.length>0&&f.roads.every(F=>F.length===4&&F.every(Number.isFinite)));let p=4+Math.ceil(k/4)*4;function y(F){He(Number.isSafeInteger(F)&&F>=0&&p+F<=g.byteLength);let _=new Uint8Array(g,p,F);return p+=F,_}let M=f.models.map(([F,_,z,O,S])=>{He(_>0&&z>0&&z%3===0&&S>0&&[_,z,O,S].every(Number.isInteger));let A=y(_*16),u=y(z*4),x=y(O*20),P=y(S*24),C=new Uint32Array(g,u.byteOffset,z);return He(C.every(L=>L<_)),{name:F,vertices:A,indices:u,lights:x,poses:P,count:S}});return He(p===g.byteLength),{...f,models:M}}function ss(g,k,f){let{vertices:p,indices:y}=g.models.find(A=>A.name==="linden"),M=new Float32Array(p.buffer,p.byteOffset,p.length/4),F=new Uint32Array(y.buffer,y.byteOffset,y.length/4),_=new Float32Array(F.length*4),z=new Uint8Array(_.buffer),O=0;for(let A=2;A<M.length;A+=4)O=Math.max(O,M[A]);let S=0;for(let A=0;A<F.length;A+=3){let u=4*F[A],x=4*F[A+1],P=4*F[A+2];if(f){let C=M[x]-M[u],L=M[x+1]-M[u+1],Y=M[x+2]-M[u+2],j=M[P]-M[u],Q=M[P+1]-M[u+1],se=M[P+2]-M[u+2];if(Math.hypot(L*se-Y*Q,Y*j-C*se,C*Q-L*j)<.095)continue}for(let C of[u,x,P]){for(let L=0;L<3;L++)_[S+L]=M[C+L]*k/O;z.set([89,68,61,10],4*(S+3)),S+=4}}return _.subarray(0,S)}var Ht=[-320,-320,768,704],Vt=[-2560,-1728,4608,4608];function Zi(g,k,f,p){let y=p?Ht:Vt,M=p?2:1/3,F=document.createElement("canvas");F.width=y[2]*M,F.height=y[3]*M;let _=F.getContext("2d");_.fillStyle="#000",_.fillRect(0,0,F.width,F.height),_.setTransform(M,0,0,M,-y[0]*M,-y[1]*M),_.globalCompositeOperation="lighter";for(let[O,S,A,u,x]of k){let P=_.createRadialGradient(O,S,0,O,S,A),C=(u&16777215).toString(16).padStart(6,"0");for(let[L,Y]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])P.addColorStop(L,"#"+C+Math.round(x*Y*255).toString(16).padStart(2,"0"));_.fillStyle=P,_.fillRect(O-A,S-A,2*A,2*A)}if(p){_.globalCompositeOperation="destination-out";let O={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,spiral:.44,planter:.93,blueFir:.93,firebird:1.77,wallet:1.21,pupils:.76,romance:.92,scales:.67,kuchumov:.67,grand:1.56,singer:1.1,tub:.69,bush:.69,recitalLamp:.37,bicycle:.59,chamber:.37,rhythm:.44,folk:.37,scarfman:.43,cat:.51,linden:.64,digits:1.42};for(let{name:S,poses:A}of p){let u=O[S];if(!u)continue;let x=new Float32Array(A.buffer,A.byteOffset,A.byteLength/4);for(let P=0;P<x.length;P+=6){let C=x[P+5]*u;_.save(),_.translate(x[P],x[P+1]),_.rotate(S==="digits"?Math.atan2(x[P+4],x[P+3])+Math.PI/2:-.43),S==="digits"?_.scale(3.9,.83):u<1.3&&(_.scale(1.7,.89),_.translate(C*.56,0));let L=C*1.52,Y=_.createRadialGradient(0,0,0,0,0,L);Y.addColorStop(0,"rgba(0,0,0,.68)"),Y.addColorStop(.43,"rgba(0,0,0,.40)"),Y.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=Y,_.fillRect(-L,-L,L*2,L*2),_.restore()}}}let z=f(g,F);return F.width=F.height=1,z}var gn=`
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
uniform vec4 cinemaAxis, merchantAxis, walkExtents, musicAxis;
uniform vec2 musicExtent;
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
`,go=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,xo=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,wo=`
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
`,ko=`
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
`,Ao=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,kt=16711680,yn=class{buffers=[];arrays=[];batches=[];constructor(k,f,{Pipeline:p,header:y,lens:M,air:F,paint:_,winterModels:z=[]}){this.gl=k;let[O,S,A]=f.walks;this.musicAxis=A.slice(0,4),this.musicExtent=A.slice(4),this.cinemaAxis=O.slice(0,4),this.merchantAxis=S.slice(0,4),this.walkExtents=[...O.slice(4),...S.slice(4)];let u=y+M+go;try{this.map=Zi(k,f.pools,_,f.models);let x=new ArrayBuffer(f.roads.length*20),P=new Uint8Array(x),C=new Float32Array(x),L=f.roads.map(([Y,j,Q,se],oe)=>{C.set([Y,j,Q+4.4,-8*se],oe*5);let de=oe%9===1;return P.set(de?[184,216,255,190]:[255,192,116,206],oe*20+16),[Y,j,18+se*13,de?12641023:16763796,.41*se]});this.roads=Zi(k,L,_),this.roadPoints=this.array(P,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=f.roads.length,k.bindVertexArray(null),this.solid=new p(k,u+xo,y+M+F+gn+wo),this.stars=new p(k,u+ko,y+Ao);for(let Y of f.models){let{name:j,count:Q,vertices:se,indices:oe,lights:de,poses:ge}=Y,we=this.buffer(ge),et=this.array(se,we,!1);this.buffer(oe,k.ELEMENT_ARRAY_BUFFER);let Z=de.length?this.array(de,we,!0):null,$=new Float32Array(se.buffer,se.byteOffset,se.length/4),ue=0;for(let me=0;me<$.length;me+=4)ue=Math.max(ue,Math.hypot($[me],$[me+1],$[me+2]));this.batches.push({name:j,finish:j==="ice"?1:j==="hall"?2:j==="slope"?3:0,feature:kt+1+z.indexOf(j),count:Q,radius:ue,instances:we,poses:new Float32Array(ge.buffer,ge.byteOffset,ge.length/4),visible:new Float32Array(Q*6),mesh:et,points:Z,faces:oe.length/4,bulbs:de.length/20}),k.bindVertexArray(null)}}catch(x){throw this.dispose(),x}}buffer(k,f=this.gl.ARRAY_BUFFER){let p=this.gl,y=p.createBuffer();return He(y),this.buffers.push(y),p.bindBuffer(f,y),p.bufferData(f,k,p.STATIC_DRAW),y}array(k,f,p){let y=this.gl,M=y.createVertexArray();He(M),this.arrays.push(M),y.bindVertexArray(M),this.buffer(k);let F=(_,z,O,S,A)=>{y.enableVertexAttribArray(_),y.vertexAttribPointer(_,z,O,!1,S,A)};return F(0,3,y.FLOAT,p?20:16,0),F(1,4,y.UNSIGNED_BYTE,p?20:16,p?16:12),p&&F(4,1,y.FLOAT,20,12),y.bindBuffer(y.ARRAY_BUFFER,f),F(2,3,y.FLOAT,24,0),F(3,3,y.FLOAT,24,12),y.vertexAttribDivisor(2,1),y.vertexAttribDivisor(3,1),M}cull(k,f,p){let y=this.gl,M=y.drawingBufferHeight/(2*k.vertical);for(let F of this.batches){let{poses:_,visible:z,radius:O}=F,S=0;for(let A=0;A<_.length;A+=6){let u=(O+1)*_[A+5],x=f(k,_[A],_[A+1],_[A+2],u);!Number.isFinite(x)||u*M/x<(p?2.2:.67)||(z.set(_.subarray(A,A+6),S),S+=6)}F.count=S/6,S&&(y.bindBuffer(y.ARRAY_BUFFER,F.instances),y.bufferSubData(y.ARRAY_BUFFER,0,z,0,S))}}draw(k,f,p,y){let{gl:M,solid:F,stars:_}=this;f||this.cull(k,p,y),F.use(k,[0,0,0],1),F.sampler("lamps",5,this.map),F.sampler("streets",6,this.roads),M.uniform1i(F.at("december"),1),M.uniform1i(F.at("picking"),Number(f));for(let z of this.batches)z.count&&(M.uniform1i(F.at("finish"),z.finish),M.uniform1i(F.at("feature"),z.feature),M.bindVertexArray(z.mesh),M.drawElementsInstanced(M.TRIANGLES,z.faces,M.UNSIGNED_INT,0,z.count));if(!f){_.use(k,[0,0,0],1),M.uniform1f(_.at("height"),M.drawingBufferHeight),M.depthMask(!1),M.enable(M.BLEND),M.blendFunc(M.ONE,M.ONE);for(let z of this.batches)z.count&&z.points&&(M.bindVertexArray(z.points),M.drawArraysInstanced(M.POINTS,0,z.bulbs,z.count));k.eye[2]>52&&(M.bindVertexArray(this.roadPoints),M.drawArraysInstanced(M.POINTS,0,this.roadCount,1)),M.disable(M.BLEND),M.depthMask(!0)}M.bindVertexArray(null)}dispose(){let k=this.gl;for(let f of this.arrays)k.deleteVertexArray(f);for(let f of this.buffers)k.deleteBuffer(f);this.map&&k.deleteTexture(this.map),this.roads&&k.deleteTexture(this.roads),this.solid&&k.deleteProgram(this.solid.program),this.stars&&k.deleteProgram(this.stars.program)}};var wn=[628,-492,316,440],at=2,os=g=>Math.max(0,Math.min(1,g));function Wn([g,k,f,p]){let y=document.createElement("canvas");y.width=f*at,y.height=p*at;let M=y.getContext("2d",{willReadFrequently:!0});return M.setTransform(at,0,0,at,-g*at,-k*at),M.lineJoin=M.lineCap="round",M}function rs(g,k,f){let p=Wn(f);return p.drawImage(g,...k.origin,...k.grid.map(y=>(y-1)*k.cell)),p.getImageData(0,0,p.canvas.width,p.canvas.height).data}function as(g,k,f,p,y,M){let[F,_,z,O]=M,S=Wn(M),A=Wn(M),{plan:u,forms:x,meta:P}=g,C=k.positions;function L(Z){S.beginPath();for(let[$,ue]of Z)S.lineTo($,ue)}let Y={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let Z of k.gardens)for(let[$,ue]of u.gardens[Z].plots)L(ue),S.fillStyle=Y[$]?`rgb(${Y[$]},0,0)`:"blue",S.fill();for(let Z of k.gardens)for(let[,$,ue]of u.gardens[Z].ways)L(ue),S.globalCompositeOperation="destination-over",S.strokeStyle="lime",S.lineWidth=$+2.6,S.stroke(),S.globalCompositeOperation="source-over",S.strokeStyle="blue",S.lineWidth=$+.5,S.stroke();let j=new Map;for(let Z=1;Z<=P.count;Z++){let $=Z*16;if(f<C[$+11]||f>=C[$+15])continue;let ue=C[$],me=C[$+1],Ee=p(Z),be=Ee[0],Oe=x.get(be);if(!Oe||Ee[6]==="navigation"||be==="reed")continue;let K=Oe.radius*Math.max(C[$+4],C[$+5])+6;if(ue+K<F||ue-K>F+z||me+K<_||me-K>_+O)continue;if(["tree","garden","grove","avenue"].includes(Ee[6])||["garden-lime","orchard-apple","garden-spruce"].includes(be)){let fe=Math.max(.35,C[$+4]*.24);A.fillStyle="rgba(0,255,0,.62)",A.beginPath(),A.arc(ue,me,3+fe,0,7),A.fill(),S.fillStyle="blue",S.beginPath(),S.arc(ue,me,fe,0,7),S.fill();continue}if(!j.has(be)){let fe=1/0,ve=1/0,Ae=-1/0,ct=-1/0,Ie=Oe.data;for(let We=0;We<Ie.length;We+=4)fe=Math.min(fe,Ie[We]),ve=Math.min(ve,Ie[We+1]),Ae=Math.max(Ae,Ie[We]),ct=Math.max(ct,Ie[We+1]);j.set(be,[fe,ve,Ae-fe,ct-ve])}let[Ne,Te,H,Ve]=j.get(be);if(H*C[$+4]>80||Ve*C[$+5]>80){S.save(),S.translate(ue,me),S.rotate(C[$+3]),S.fillStyle=S.strokeStyle="blue",S.lineWidth=.6;let fe=Oe.data;for(let ve=0;ve<fe.length;ve+=12){S.beginPath();for(let Ae=ve;Ae<ve+12;Ae+=4)S.lineTo(fe[Ae]*C[$+4],fe[Ae+1]*C[$+5]);S.closePath(),S.fill(),S.stroke()}S.restore();continue}let Ue=(fe,ve,Ae)=>{fe.save(),fe.translate(ue,me),fe.rotate(C[$+3]),fe.fillStyle=Ae,fe.fillRect(Ne*C[$+4]-ve,Te*C[$+5]-ve,H*C[$+4]+2*ve,Ve*C[$+5]+2*ve),fe.restore()};S.globalCompositeOperation="destination-over",Ue(S,1.1,"lime"),S.globalCompositeOperation="source-over",Ue(S,.28,"blue");let tt={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[be];tt&&Ue(A,5,`rgb(${tt},0,0)`)}let Q=S.canvas.width,se=S.canvas.height,oe=S.getImageData(0,0,Q,se).data,de=A.getImageData(0,0,Q,se).data,[ge,we]=k.covers.map(Z=>y.get(Z)),et=Z=>ge[Z]+(we[Z]-ge[Z])*k.blend;return(Z,$)=>{let ue=Math.floor((Z-F)*at),me=Math.floor(($-_)*at);if(ue<0||ue>=Q||me<0||me>=se)return;let Ee=4*(ue+me*Q);if(oe[Ee+2])return;let be=k.surface.level(Z,$);if(be<.28)return;let Oe=os(1-be/3),K=de[Ee+1]/255,Ne=de[Ee]/255,Te=oe[Ee],H=oe[Ee+1]/255,Ve=et(Ee+1)-et(Ee);if(!Te&&(Ve<4||et(Ee)>145))return;let Ue=.5+.24*Math.sin(.63*Z+.26*$+Math.sin($))+.17*Math.sin(1.43*$-.76*Z)+.09*Math.cos(3*Z+$),fe=Ne?"waste":Te===120?"lawn":Te===40||Te===80?"garden":Te||H?"yard":Oe>.1?"bank":"meadow",[ve,Ae,ct]=Eo[fe],Ie=ct*(.18+.82*Ue)*(1-.55*K)*(1-.77*H)*(1-.94*Ne)*(Te?1:os(Ve/14));return{type:fe,density:Ie,wet:Oe,wear:H,shade:K,disturbed:Ne,low:ve,high:Ae,patch:Ue}}}var Eo={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function cs(g,k,f){let p=Math.imul(g,73856093)^Math.imul(k,19349663)^Math.imul(f,83492791);return p=Math.imul(p^p>>>16,2146121005),p=Math.imul(p^p>>>15,2221713035),((p^p>>>16)>>>0)/4294967296}function Mo({grid:g,origin:k,cell:f},p,y,M){let F=(y-k[0])/f,_=(M-k[1])/f,z=Math.floor(F)+g[0]*Math.floor(_),O=F%1,S=_%1,A=u=>Math.max(0,p[z+u]);return A(0)*(1-Math.max(O,S))+A(g[0]+1)*Math.min(O,S)+A(O>S?1:g[0])*Math.abs(O-S)}var To=`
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
}`;function So(){let g=document.createElement("canvas");g.width=g.height=64;let k=g.getContext("2d");for(let f=0;f<11;f++){let p=4+f*5.5,y=cs(f,1,7)*29;k.beginPath(),k.moveTo(20+f*2,64),k.quadraticCurveTo(p,30,p,y),k.quadraticCurveTo(p+3,30,26+f*2,64),k.fill()}return g}var Me=8,xn=class{tiles=new Map;constructor(k,f,p,y,M,F){this.gl=k,this.program=f,this.habitat=y,this.meta=M,this.surface=F,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=p(k,So())}tile(k,f){let p=k+","+f;if(this.tiles.has(p))return this.tiles.get(p);let y=this.gl,M=[],F=0,_=this.mobile?8:18;for(let A=0;A<_;A++){for(let u=0;u<Me*Me;u++){let x=k*Me+u%Me,P=f*Me+Math.floor(u/Me),C=we=>cs(x,P,A*7+we),L=x+C(1),Y=P+C(2),j=this.habitat(L,Y);if(!j||C(3)>=j.density)continue;let Q=Mo(this.meta,this.surface.values,L,Y);if(Q<.22)continue;let se=j.type==="meadow"||j.type==="bank"||j.type==="waste",oe=C(4),de=j.type==="bank"&&oe<.55?7:se&&oe<.018?6:se&&oe<.16?5:oe>.86?4:Math.floor(C(5)*4),ge=j.low+(j.high-j.low)*(.54*j.patch+.46*C(6));M.push(L,Y,Q-.012,ge,C(0),de,j.wet,j.disturbed)}A===(this.mobile?1:3)&&(F=M.length/8)}let z=y.createVertexArray(),O=y.createBuffer();y.bindVertexArray(z),y.bindBuffer(y.ARRAY_BUFFER,O),y.bufferData(y.ARRAY_BUFFER,new Float32Array(M),y.STATIC_DRAW);for(let A=0;A<2;A++)y.enableVertexAttribArray(A),y.vertexAttribPointer(A,4,y.FLOAT,!1,32,A*16),y.vertexAttribDivisor(A,1);let S={vao:z,buffer:O,middle:F,count:M.length/8,tx:k,ty:f};return this.tiles.set(p,S),S}draw(k,f){let p=this.gl,y=this.program,[M,F]=this.ranges;y.use(k,f.centre,f.span),y.sampler("shade",3,f.shadows.depth),y.sampler("blades",5,this.card),p.uniform1f(y.at("time"),performance.now()*.001),p.uniform2fv(y.at("ranges"),this.ranges);let[_,z]=k.eye,O=(A,u)=>Math.hypot((A+.5)*Me-_,(u+.5)*Me-z);for(let[A,u]of this.tiles)O(u.tx,u.ty)>F+18&&this.drop(A,u);let S=!1;for(let A=Math.floor((_-F)/Me);A<=Math.floor((_+F)/Me);A++)for(let u=Math.floor((z-F)/Me);u<=Math.floor((z+F)/Me);u++){let x=O(A,u);if(x>F+6)continue;let P=(A+.5)*Me-_,C=(u+.5)*Me-z,L=Math.abs(P*k.right[0]+C*k.right[1]),Y=P*k.forward[0]+C*k.forward[1];if(Math.abs(k.forward[2])<.5&&L>k.horizontal*(Y+12)+7)continue;let j=this.tile(A,u);j.count&&(p.bindVertexArray(j.vao),x<M+6&&(p.uniform1i(y.at("card"),0),p.drawArraysInstanced(p.TRIANGLES,0,this.mobile?108:180,j.count),S=!0),x>M*.68-6&&j.middle&&(p.uniform1i(y.at("card"),1),p.drawArraysInstanced(p.TRIANGLES,0,6,j.middle)))}return p.bindVertexArray(null),S}drop(k,f){this.gl.deleteBuffer(f.buffer),this.gl.deleteVertexArray(f.vao),this.tiles.delete(k)}dispose(){for(let[k,f]of this.tiles)this.drop(k,f);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function ls(g,k,f,p,y){return new g(k,f+p+y+To,f+Ro)}(()=>{var g;function k(e){g=e}function f(e){let t=document.getElementById(e);if(!t)throw new Error(`Missing element ${e}`);return t}var p=e=>f(e),y=e=>f(e),M=e=>f(e),F=e=>f(e),_=document.documentElement,z=(e,t,n)=>Math.max(t,Math.min(e,n)),O=e=>e.toLocaleString("ru-RU",{maximumFractionDigits:1}),S=(e,t)=>e.setAttribute("aria-pressed",String(t)),A=(e,t)=>{e.setAttribute("aria-label",t),e.title=t},u=JSON.parse(f("edition").textContent??""),x=u.calendar,P=x.length-1;function C(e,t,n){let i=document.createElement(e);return t!==void 0&&(i.textContent=t),n&&(i.className=n),i}function L(e){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("aria-hidden","true");let n=document.createElementNS(t.namespaceURI,"use");return n.setAttribute("href",`#i-${e}`),t.append(n),t}function Y(e,t,n){let i=C("a",t);i.href=n,i.target="_blank",i.rel="noopener noreferrer",e.append(i)}function j(e,t){e.replaceChildren();for(let n of new Set(t)){let[i,s]=u.sources[n];Y(e,i,s)}}function Q(e){let t=0;for(let n=1;n<x.length;n++)Math.abs(x[n]-e)<Math.abs(x[t]-e)&&(t=n);return t}function se(e,t){e.max=String(P),e.value=String(t),e.setAttribute("aria-valuetext",`${String(x[t])} год`),e.style.setProperty("--fill",`${100*t/P}%`)}function oe(e,t){return`data:${t};base64,${f(`asset-${e}`).textContent}`}function de(e){if(!Object.hasOwn(u.assets,e))throw new Error("Unknown asset");return u.offline?oe(e,e.endsWith(".webp")?"image/webp":e.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${u.path+e}?v=${u.assets[e].slice(0,16)}`}var ge=e=>de(`model-${e}.webp`);function we(e){let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n.buffer}var et=1024*1024;function Z(e){if(!e)throw new Error("Damaged or missing asset")}async function $(e,t,n,i){let s=e.getReader(),o=[],r=0;try{for(;;){n.throwIfAborted();let{value:l,done:c}=await s.read();if(c)break;r+=l.byteLength,Z(r<=t),i?.(l.byteLength),o.push(l)}}finally{await s.cancel()}let a=new Uint8Array(r),d=0;for(let l of o)a.set(l,d),d+=l.byteLength;return a.buffer}async function ue(e,t,n){t.throwIfAborted(),Z(Object.hasOwn(u.assets,e));let i=8*et,s;if(u.offline){let a=f(`asset-${e}`).textContent;Z(a&&a.length<=i*4/3),s=we(a)}else{let a=await fetch(de(e),{signal:t});Z(a.ok&&a.body),s=await $(a.body,i,t,n)}let o=await crypto.subtle.digest("SHA-256",s);if(Z(Array.from(new Uint8Array(o),a=>a.toString(16).padStart(2,"0")).join("")===u.assets[e]),t.throwIfAborted(),e.endsWith(".webp"))return s;let r=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return $(r,20*et,t)}async function me(e,t,n,i){n?.throwIfAborted();let s=new AbortController,o=()=>s.abort();n?.addEventListener("abort",o,{once:!0});let r=Qi(t&&!u.offline?e:"",o,i);try{if(t)return await ue(e,s.signal,r.received);let a;if(u.offline)a=new Blob([we(f(`asset-${e}`).textContent??"")]).stream();else{let d=await fetch(de(e),{signal:s.signal});if(!d.ok||!d.body)throw new Error("Unavailable resource");a=d.body}return await new Response(a.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}finally{r.close(),n?.removeEventListener("abort",o)}}function Ee(e,t){return me(e,!0,t)}function be(e,t,n){let i=e==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(e),s=!!(u.city&&i&&crypto.subtle);return me(e,s,t,n)}async function Oe(e){let t=await be(e);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t))}var K,Ne;function Te(){return Ne||(Ne=Oe("profiles.bin").then(e=>{if(e.objects.length!==u.count+1)throw new Error("Inconsistent index");for(let[t,n]of Object.entries(u.sites))if(e.objects[n.row]?.[0]!==t)throw new Error("Inconsistent object");for(let[t,n]of Object.entries(e.redirects))if(!e.objects[Number(t)]||!e.objects[n]||e.redirects[n])throw new Error("Inconsistent replacement");return K=e,e}).catch(e=>{throw Ne=void 0,e})),Ne}function H(e){let t=K.objects[e];if(!t)throw new Error("Unknown object");return t}function Ve(e){let t=H(e)[7];return t?K.groups[t]:[e]}function Ue(e,t){let n=H(e),i=K.gaps[e];return n[1]<=t&&t<n[2]&&!(i&&i[0]<=t&&t<i[1])}function tt(e,t){if(!e)return;let n=x[t];return Ve(K.redirects[e]??e).find(i=>Ue(i,n))}function fe(e,t){if(!u.city||u.count+e.length!==u.city.count)throw new Error("Unregistered city extension");if(K.objects.length!==u.city.count+1){if(K.objects.length!==u.count+1||Object.keys(t).some(n=>Object.hasOwn(K.houses,n)))throw new Error("Conflicting city extension");K={...K,objects:K.objects.concat(e),houses:{...K.houses,...t}}}}function ve(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let n=t.getUint32(4,!0),i=[8,12,16].map(d=>t.getFloat32(d,!0)),s=[20,24,28].map(d=>t.getFloat32(d,!0));if(![...i,...s].every(Number.isFinite)||Math.min(...s)<=0)throw new Error("Model dimensions");let o=(e.byteLength-32-8*n)/6;if(o<=0||o>12e5||o%3!==0||n<1||n>256)throw new Error("Model size");let r=[],a=32;for(let d=0;d<n;d++){let l=t.getUint32(a,!0);if(l===0||l%3!==0||a+8+l*6>e.byteLength)throw new Error("Material size");let c=t.getUint32(a+4,!0);r.push({rgbm:c,points:new Uint16Array(e,a+8,l*3)}),a+=8+l*6}if(a!==e.byteLength)throw new Error("Model length");return{count:o,origin:i,size:s,parts:r}}function Ae(e,t){let{count:n,size:i,parts:s}=ve(e),o=Math.max(...i),r=new Float32Array(7*(n+6)),a=0;for(let{rgbm:d,points:l}of s)for(let c=0;c<l.length;c+=3){for(let h=0;h<3;h++)r[a++]=(l[c+h]/32767.5-1)*i[h]/o;for(let h=0;h<4;h++)r[a++]=(d>>>h*8&255)/255}for(let[d,l]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])r.set([d,l,-i[2]/o-.002,0,0,0,-1],a),a+=7;return{vertices:r,count:n,angle:t}}async function ct(e){if(Object.hasOwn(K.houses,e)){let n=K.houses[e][9],i=await Oe(typeof n=="number"?`houses-${n}.bin`:n);if(!Object.hasOwn(i,e))throw new Error("Model missing from pack");return Ae(we(i[e]),-25)}let t=await be(`mesh-${e}.bin`);return Ae(t,u.models[e].view)}function Ie(e){return[Math.sin(e.yaw),Math.cos(e.yaw),Math.sin(e.pitch),Math.cos(e.pitch)]}function We(e,t,n,i){let[s,o,r,a]=Ie(i),d=e.vertices,l=1/0,c=-1/0,h=-1/0,v=1/0;for(let b=0;b<e.count*7;b+=7){let E=d[b],R=d[b+1],I=d[b+2],D=o*E-s*R,T=(s*E+o*R)*r+I*a;l=Math.min(l,D),c=Math.max(c,D),h=Math.max(h,T),v=Math.min(v,T)}let m=Math.min(.81*t/Math.max(.3,c-l),.78*n/Math.max(.38,h-v))*i.zoom;return[2*m/t,2*m/n,-(l+c)*m/t,-(v+h)*m/n]}var fs=`#version 300 es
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
}`;function us(e,t){function n(c){let h=t.createProgram();if(!h)throw new Error("Program");for(let[v,m]of[[t.VERTEX_SHADER,fs],[t.FRAGMENT_SHADER,c]]){let b=t.createShader(v);if(!b)throw new Error("Shader");if(t.shaderSource(b,m),t.compileShader(b),!t.getShaderParameter(b,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(b)??"Shader");t.attachShader(h,b),t.deleteShader(b)}if(t.linkProgram(h),!t.getProgramParameter(h,t.LINK_STATUS))throw new Error("Could not link shaders");return{prog:h,basis:t.getUniformLocation(h,"basis"),scale:t.getUniformLocation(h,"scale"),pass:t.getUniformLocation(h,"shadowPass")}}let i=n(`#version 300 es
precision highp float;
void main(){}`),s=n(hs),o=t.createFramebuffer(),r=t.createTexture(),a=t.createBuffer();if(!o||!r||!a)throw new Error("Graphics allocation");let d=Math.min(1536,t.getParameter(t.MAX_TEXTURE_SIZE));t.bindTexture(t.TEXTURE_2D,r),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,d,d,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null);for(let c of[t.TEXTURE_MAG_FILTER,t.TEXTURE_MIN_FILTER])t.texParameteri(t.TEXTURE_2D,c,t.LINEAR);for(let c of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,c,t.CLAMP_TO_EDGE);if(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.bindFramebuffer(t.FRAMEBUFFER,o),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,r,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.bindBuffer(t.ARRAY_BUFFER,a);for(let[c,h,v]of[[0,3,0],[1,4,12]])t.enableVertexAttribArray(c),t.vertexAttribPointer(c,h,t.FLOAT,!1,28,v);let l;return{kind:"webgl2",upload(c){l=c,t.bufferData(t.ARRAY_BUFFER,c.vertices,t.STATIC_DRAW)},render(c){let{width:h,height:v}=e,m=Ie(c);t.bindTexture(t.TEXTURE_2D,null),t.useProgram(i.prog),t.uniform1i(i.pass,1),t.uniform4fv(i.basis,m),t.bindFramebuffer(t.FRAMEBUFFER,o),t.viewport(0,0,d,d),t.clear(t.DEPTH_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,l.count),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,r),t.useProgram(s.prog),t.uniform1i(s.pass,0),t.uniform4fv(s.basis,m),t.uniform4fv(s.scale,We(l,h,v,c)),t.viewport(0,0,h,v),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);let b=c.pitch>0?l.count+6:l.count;t.drawArrays(t.TRIANGLES,0,b)}}}function Gn(e){let t=e.getContext("2d");if(!t)throw new Error("Missing renderer");let n,i;return{kind:"canvas2d",upload(s){n=s,i=new Float32Array(3*s.count)},render(s){let[o,r,a,d]=Ie(s),{width:l,height:c}=e,h=t.createImageData(l,c),v=new Float32Array(l*c).fill(1/0),[m,b,E,R]=We(n,l,c,s),I=n.vertices,D=i;for(let T=0,N=0;T<n.count*7;T+=7,N+=3){let X=o*I[T]+r*I[T+1];D[N]=(1+E+m*(r*I[T]-o*I[T+1]))*.5*l,D[N+1]=(1-R-b*(a*X+d*I[T+2]))*.5*c,D[N+2]=d*X-a*I[T+2]}for(let T=0,N=3;T<D.length;T+=9,N+=21){let X=D[T],te=D[T+1],re=D[T+2],ne=D[T+3]-X,xe=D[T+4]-te,ie=D[T+5]-re,w=D[T+6]-X,U=D[T+7]-te,q=D[T+8]-re,G=ne*U-xe*w;if(Math.abs(G)<.01)continue;let ae=Math.max(0,Math.floor(Math.min(X,D[T+3],D[T+6]))),W=Math.min(l-1,Math.ceil(Math.max(X,D[T+3],D[T+6]))),ce=Math.max(0,Math.floor(Math.min(te,D[T+4],D[T+7]))),le=Math.min(c-1,Math.ceil(Math.max(te,D[T+4],D[T+7]))),ke=(ie*U-xe*q)/G*m*l/2,Qe=(ne*q-ie*w)/G*b*c/2,xt=255*(.66+.48*Math.max(0,(.59*ke+.61*Qe+.53)/Math.sqrt(ke*ke+Qe*Qe+1))),pn=I[N]*xt,pt=I[N+1]*xt,mt=I[N+2]*xt;for(let ot=ce;ot<=le;ot++)for(let bt=ae;bt<=W;bt++){let Wi=bt+.5-X,Gi=ot+.5-te,mn=(Wi*U-Gi*w)/G;if(mn<0||mn>1)continue;let Hn=(ne*Gi-xe*Wi)/G;if(Hn<0||Hn+mn>1)continue;let wt=l*ot+bt,Yi=re+ie*mn+q*Hn;v[wt]<=Yi||(v[wt]=Yi,h.data[4*wt]=pn,h.data[4*wt+1]=pt,h.data[4*wt+2]=mt,h.data[4*wt+3]=255)}}t.putImageData(h,0,0)}}}var ps=class{surface=f("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=f("viewer");spin=f("spin");preview=M("still");chooser=f("viewer-choice");constructor(){p("closer").onclick=()=>this.scale(1.17),p("farther").onclick=()=>this.scale(1/1.17),p("initial").onclick=()=>this.reset(),p("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key)):this.show(!1)},p("district").onclick=()=>this.show(!0),p("places").onclick=()=>this.show(!0),f("place-note").textContent=u.places.caption,p("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(f("model-area")),this.bind()}bind(){let e=this.surface;e.onpointerdown=t=>{t.button===0&&(e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}))},e.onpointermove=t=>{let n=this.pointers.get(t.pointerId);if(!n)return;let i={x:t.clientX,y:t.clientY};if(this.pointers.size===1)this.view.yaw+=(i.x-n.x)*.011,this.view.pitch=z(this.view.pitch+(i.y-n.y)*.009,-.18,1.53),this.requestDraw();else{let s=[...this.pointers.values()].find(o=>o!==n);s&&this.scale(Math.hypot(i.x-s.x,i.y-s.y)/Math.max(1,Math.hypot(n.x-s.x,n.y-s.y)))}this.pointers.set(t.pointerId,i)},e.onpointercancel=e.onpointerup=e.onlostpointercapture=t=>{this.pointers.delete(t.pointerId)},e.onwheel=t=>{t.preventDefault(),this.scale(Math.exp(-z(t.deltaY,-150,150)*.002))},e.onkeydown=t=>{if(t.key==="ArrowLeft")this.view.yaw-=.22;else if(t.key==="ArrowRight")this.view.yaw+=.22;else if(t.key==="ArrowDown")this.view.pitch=z(this.view.pitch+.14,-.18,1.53);else if(t.key==="ArrowUp")this.view.pitch=z(this.view.pitch-.14,-.18,1.53);else if(t.key==="+"||t.key==="=")this.scale(1.17);else if(t.key==="-")this.scale(1/1.17);else if(t.key==="Home")this.reset();else return;t.preventDefault(),this.requestDraw()},e.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let e=this.surface.cloneNode(!1);this.surface.replaceWith(e),this.surface=e,this.bind(),this.engine=Gn(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let e=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(e)try{this.engine=us(this.surface,e)}catch{this.fallback()}else this.engine=Gn(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(e){this.view.zoom=z(this.view.zoom*e,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let e=this.surface,t=this.engine.kind==="webgl2"?28e5:134e4,n=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(t/(e.clientWidth*e.clientHeight))),i=Math.round(e.clientWidth*n),s=Math.round(e.clientHeight*n);e.width!==i&&(e.width=i),e.height!==s&&(e.height=s),this.engine.render(this.view),e.dataset.angle=this.view.yaw.toFixed(5),e.dataset.zoom=this.view.zoom.toFixed(3)}))}show(e){this.contextView=e;let t=e||!this.mesh;this.surface.hidden=t,f("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",t),this.preview.hidden=!t;let n=e&&u.places.entries.includes(this.key);this.container.classList.toggle("places",n),f("place-note").hidden=!n,n?(this.preview.src=de("landmarks.webp"),this.preview.alt=u.places.alt,this.spin.textContent=""):e?(this.preview.src=de(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(u.districts[this.key])} год`):(t&&(this.preview.alt="Модель на нейтральном фоне",u.models[this.key]?this.preview.src=ge(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),S(p("district"),e&&!n),S(p("places"),n),S(p("rotate"),!e)}failed=!1;async set(e){let t=++this.revision;this.key=e,this.mesh=void 0;let n=Object.hasOwn(u.districts,e),i=u.places.entries.includes(e);this.failed=!1,p("district").hidden=!n,p("places").hidden=!i,this.chooser.hidden=!n&&!i,this.preview.onerror=()=>{t===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(n&&this.contextView&&!this.container.classList.contains("places"));try{let s=await ct(e);if(this.revision!==t)return;this.init().upload(s),this.mesh=s,this.surface.dataset.key=e,this.reset(),this.show(this.contextView)}catch{this.revision===t&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(e){this.container.classList.toggle("wide",e);for(let t of F("story").querySelectorAll(".top, .story-track, .locator, #story-text"))t.inert=e;A(p("screen"),e?"Свернуть модель":"Развернуть модель"),p("screen").replaceChildren(L(e?"close":"expand")),e&&p("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Le=0,je=-1,Ge=0,Wt=0,vt="",At=new ps,Ce=F("story"),lt=y("history"),Et=0;function Yn(e){let t=x.findIndex(i=>i>=e[1]&&i<e[2]),n=t;if(t>=0)for(;n<P&&x[n+1]<e[2];)n++;return[t,n]}function kn(e,t){let[n,i]=Yn(e);return n<0?t:z(t,n,i)}function An(){let e=ni();if(vt)e.set("object",vt);else if(Le){let t=H(Le)[0];e.set("object",u.sites[t]?t:String(Le)),e.set("year",String(x[je]))}return e}function Kn(e){let t=f("related"),n=f("related-links");t.hidden=e.length===0,n.replaceChildren();for(let i of e){let s=C("button",u.models[i].name);s.dataset.target=i,s.append(L("right")),s.onclick=()=>{Jn(i)},n.append(s)}}function Jn(e,t=J[ee]){return Object.hasOwn(u.essays,e)?Zn(e):Mt(u.sites[e].row,t,!0)}function Qn(){F("directory").open&&F("directory").close(),f("share-state").replaceChildren(),p("share").hidden=u.offline,A(p("share"),"Скопировать ссылку"),gt("story"),f("notes").scrollTop=0,f("story-body").scrollTop=0}async function Zn(e){let t=u.essays[e],n=Tt();g?.stop();try{if(await Te(),ft!==n)return;++Ge,clearTimeout(Et),Le=0,Wt=0,je=-1,vt=e,Ce.classList.add("essay"),p("city-focus").hidden=!0,f("story-type").textContent=t.category,f("story-title").textContent=u.models[e].name,f("duration").textContent="Иллюстрация вне карты",f("fact").textContent=t.lead,f("dimensions").textContent="",f("approximation").textContent=t.note,f("phases").hidden=!0,f("phases").replaceChildren();let i=f("essay-text");i.replaceChildren(),i.hidden=!1;for(let[s,o]of t.sections)i.append(C("h3",s),C("p",o));Kn(t.related),f("accuracy").open=!0,j(f("references"),[...t.sections.flatMap(([,,s])=>s),...u.places.entries.includes(e)?u.places.references:[]]),Qn(),ht(An()),At.set(e)}catch{if(ft!==n)return;F("directory").open?f("count").textContent=yt:ti(yt)}}function ei(e){vt="",p("city-focus").hidden=!u.city,Ce.classList.remove("essay"),f("essay-text").hidden=!0,f("essay-text").replaceChildren();let t=H(e),n=t[0],i=u.models[n],[s,o,r]=xs(t),a=u.sites[n]?"Архитектура и памятники":t[6]==="survey"?"По контуру карты":u.landscape[t[6]]?.[2]??Mn[t[6]][0];f("story-type").textContent=`${a} · № ${e}`,f("story-title").textContent=St(t),Kn(u.related[n]??[]),f("fact").textContent=s,f("approximation").textContent=o,f("duration").textContent=`В модели ${ri(t)}`,f("dimensions").textContent=i?`Габариты модели ${i.size.map(O).join(" × ")} м.`:"";let d=f("references");if(j(d,r),t[8]){let E={n:"node",r:"relation",w:"way"}[t[8][0]];E&&Y(d,`Место на OpenStreetMap · ${t[8]}`,`https://www.openstreetmap.org/${E}/${t[8].slice(1)}`)}let l=f("phases");l.replaceChildren();let c=Ve(e);if(l.hidden=c.length<2,!l.hidden)for(let E of c){let R=H(E),I=C("button",String(R[1]));A(I,`${St(R)} · ${R[1]}`),S(I,e===E),I.onclick=()=>{Mt(E,Q(R[1]),!0)},l.append(I)}let h=p("first"),v=p("last"),[m,b]=Yn(t);h.hidden=m<0,v.hidden=b<0||b===m,h.hidden||(h.textContent=`Первый · ${x[m]}`),v.hidden||(v.textContent=`Последний · ${x[b]}`),h.onclick=()=>{dt(m)},v.onclick=()=>{dt(b)},Wt=e,At.set(n)}function En(e){se(lt,e),p("prior").disabled=e<=0,p("following").disabled=e>=P}async function dt(e,t=Le){if(!t||!Ce.open)return;clearTimeout(Et);let n=++Ge,i=z(e,0,P),s=x[i];En(i);let o=tt(t,i),r=o??t;p("city-focus").disabled=!0,f("visibility").textContent=`Карта ${s} года…`;try{let a=await g.inspect(r,i);if(n!==Ge||!Ce.open)return;if(!a)throw new Error("Cannot display this date");p("city-focus").disabled=!1;let d=kn(H(r),i);if(f("city-focus-label").textContent=d===i?"Показать на 3D-карте":`Показать на 3D-карте · ${x[d]} год`,Wt!==r&&ei(r),Le=r,je=i,A(p("share"),"Скопировать ссылку"),f("share-state").textContent="",ht(An()),o)f("visibility").textContent=`${s} год · объект на 3D-карте`;else{let l=Ve(r),c=s<H(l[0])[1],h=s>=H(l[l.length-1])[2];f("visibility").textContent=c?`В ${s} году объекта ещё нет.`:h?`В ${s} году этого объекта уже нет.`:`В ${s} году на этом месте перерыв между постройками.`}}catch{if(n!==Ge)return;f("visibility").textContent=yt,je>=0&&En(je),p("city-focus").disabled=je<0}}async function Mt(e,t,n=!1){let i=Tt();g?.stop();try{if(await Te(),ft!==i)return;e=K.redirects[e]??e;let s=H(e),o=t;if(o<0&&(o=J[ee]),n&&(o=kn(s,o)),ft!==i)return;(!Ce.open||vt)&&(Le=e,je=o,ei(e)),Qn(),await dt(o,e)}catch{if(ft!==i)return;F("directory").open?f("count").textContent=yt:ti(yt)}}function ms(e){p("city-focus").onclick=()=>{if(!Le||je<0)return;let t=Le,n=kn(H(t),je);Ce.addEventListener("close",()=>e(t,n),{once:!0}),Ce.close()},Ce.addEventListener("cancel",t=>{At.expanded()&&(t.preventDefault(),At.expand(!1))}),Ce.addEventListener("close",()=>{Ce.open||(g?.stop(),Ge++,Tt(),clearTimeout(Et),At.close(),vt="",Ce.classList.remove("essay"),Le=0,Wt=0,je=-1,ht())}),lt.oninput=()=>{let t=lt.valueAsNumber;Ge++,g?.stop(),p("city-focus").disabled=!0,En(t),f("visibility").textContent=`Год ${x[t]}`,clearTimeout(Et),Et=window.setTimeout(()=>{dt(t)},90)},lt.onchange=()=>{dt(lt.valueAsNumber)},p("prior").onclick=()=>{dt(lt.valueAsNumber-1)},p("following").onclick=()=>{dt(lt.valueAsNumber+1)},p("share").onclick=async()=>{let t=Ge,n=An(),i=location.origin+location.pathname+"#"+n.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(i),t!==Ge)return;f("share-state").textContent="Ссылка на этот объект скопирована.",A(p("share"),"Ссылка скопирована")}catch{if(t!==Ge)return;let s=f("share-state"),o=C("input");o.value=i,o.readOnly=!0,o.setAttribute("aria-label","Ссылка на объект"),s.replaceChildren(o),o.focus(),o.select()}}}var J={a:0,b:P},ee="b",ft=0;function Tt(){return++ft}function Rt(e,t,n){x.includes(e)&&x.includes(t)&&(J.a=Q(e),J.b=Q(t)),ee=n}var yt="Не удалось загрузить данные. Попробуйте ещё раз.";function gt(e){g?.stop(),ft++;let t=F(e);t.open||t.showModal()}function ti(e){_e(e)}function ni(){let e=x[J.a],t=x[J.b],n=new URLSearchParams;return n.set("compare",`${e},${t}`),ee==="a"&&n.set("active","a"),g?.save(n),n}function ht(e=ni()){let t=`#${e.toString().replaceAll("%2C",",")}`;!u.offline&&location.hash!==t&&history.replaceState(null,"",t)}function ii(e){let t=u.timeline[0];for(let n of u.timeline){if(n[0]>e)break;t=n}return t}function si(e){return g.choose(z(e,0,P))}function oi(){f("dates-side").textContent=`3D-карта · ${x[J[ee]]}`;let e=y("jump");e.value=String(x[J[ee]]),f("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let t=f("event-list");t.replaceChildren();let n;for(let[i,s]of u.timeline){let o=C("button");o.append(C("b",String(i)),C("span",s)),o.onclick=()=>{F("events").close(),si(Q(i))},i<=x[J[ee]]&&(n=o),t.append(o)}n?.setAttribute("aria-current","true"),gt("events"),f("events").querySelector(".dialog-body")?.scrollTo(0,0)}function bs(){y("jump").oninput=()=>{let e=y("jump").valueAsNumber;f("nearest").textContent=Number.isFinite(e)&&e>=1010&&e<=2026?`Откроется карта ${x[Q(e)]} года.`:"Выберите год с 1010 по 2026."},f("go").onsubmit=e=>{e.preventDefault();let t=Q(y("jump").valueAsNumber);F("events").close(),si(t)}}var Mn={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},St=e=>K.houses[e[0]]?.[0]??(e[6]==="lyceum"?"Демидовский лицей":u.models[e[0]]?.name??"Объект"),ri=e=>e[2]>2026?`с ${e[1]} года`:`${e[1]}–${e[2]-1}`,Tn=e=>e.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),vs=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),ai={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},ys={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function gs(){let e=new Map;return K.objects.forEach((t,n)=>{!t||!Object.hasOwn(u.landscape,t[6])||(e.has(t[6])||e.set(t[6],[]),e.get(t[6]).push(n))}),e}function xs(e){let t=e[0],n=K.houses[t],i=u.landscape[e[6]];if(i)return[i[2],i[3],i[4]];if(u.stories[t])return u.stories[t];if(n){let[,a,d,l,c,h,v,m,b]=n,E={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(c?m==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+d+(v?" по данным карты":" по оценке")+". Высота стен "+O(a)+" м"+(h?" по данным карты":" по расчёту")+". Крыша "+(E[l]??l)+(b?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",m]]}let[,s,o]=Mn[e[6]],r=e[6]==="tree"||e[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[s,r,o]}var Gt="sites",Yt=36,Rn=0,ci=new Map;function ws(e,t){let n=ci.get(e);if(n)return n;let i=Tn([St(t),t[0],t[8],Mn[t[6]]?.[0],u.landscape[t[6]]?.[2],ai[t[0]],ys[t[7]]].join(" "));return ci.set(e,i),i}function li(e,t,n,i){let s=C("button",void 0,"item");if(u.models[e]){let r=C("img");r.alt="",r.width=132,r.height=88,r.loading="lazy",r.src=ge(e),s.append(r)}else s.append(C("span",`№ ${i}`,"overline"));let o=C("span",t,"name");return o.append(C("small",n)),s.append(o,L("right")),s}function ks(e,t){if(typeof e=="string"){let s=li(e,u.models[e].name,u.essays[e].category);return s.dataset.essay=e,s.onclick=()=>{Jn(e)},s}let n=H(e),i=li(n[0],St(n),`${ri(n)} · № ${e}`,e);return i.dataset.row=String(e),i.onclick=()=>{Mt(e,t,!0)},i}async function Kt(e=!0){let t=++Rn,n=J[ee],i=Gt,s=f("rows"),o=f("count");p("more").hidden=!0,e&&(Yt=36,f("matches").scrollTop=0,s.replaceChildren());for(let r of document.querySelectorAll("[data-filter]"))S(r,r.dataset.filter===Gt);o.textContent="Открываем каталог…";try{await Te();let r=K;if(t!==Rn||!F("directory").open)return;let a=Tn(y("search").value),d=a&&/^\d+$/.test(a)?Number(a):0,l=a.split(" ").filter(Boolean).map(T=>vs.get(T)??T),c=T=>l.every(N=>T.includes(N)),h=[],v=T=>{if(r.redirects[T]){if(!d)return;T=r.redirects[T]}let N=r.objects[T];if(N&&!(i==="frame"&&!Ue(T,x[n]))&&!(d&&T!==(r.redirects[d]??d))){if(!d&&l.length){let X=ws(T,N);if(!c(X))return}h.push(T)}},m=l.length>0&&!d,b=(T,N)=>H(T)[1]-H(N)[1];if(i==="sites"&&!d){for(let{row:T}of Object.values(u.sites))v(T);if(l.length){let T=new Set;for(let[N,X]of gs())for(let te of X){let re=N+"/"+H(te)[0];T.has(re)||(T.add(re),v(te))}}m&&h.sort(b)}else if(d)v(d);else{for(let N=1;N<r.objects.length;N++)v(N);let T=N=>{let X=H(N);return u.sites[X[0]]?0:X[6]==="survey"?1:X[6]==="grove"?3:2};h.sort((N,X)=>{let te=T(N);return te-T(X)||(m&&te===0?b(N,X):0)})}let E=i==="frame"||d?[]:Object.keys(u.essays).filter(T=>c(Tn([u.models[T].name,u.essays[T].category,ai[T]].join(" ")))),R=m&&i==="sites"?[...h,...E]:[...E,...h],I=R.length;o.textContent=I?`Найдено ${O(I)}${i==="frame"&&n>=0?` · ${x[n]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let D=document.createDocumentFragment();for(let T of R.slice(0,Yt))D.append(ks(T,n));s.replaceChildren(D),p("more").hidden=I<=Yt}catch{t===Rn&&(o.textContent=yt)}}function di(e=""){Gt="sites";let t=y("search");t.value=e,gt("directory"),Kt()}function As(){p("locate").onclick=()=>di(),y("search").oninput=()=>{Kt()},p("more").onclick=()=>{Yt+=36,Kt(!1)};for(let e of document.querySelectorAll("[data-filter]"))e.onclick=()=>{Gt=e.dataset.filter??"sites",Kt()}}var Sn=["map","walk","run","fly"],fi=Sn.slice(1),hi=6,ui=1500;function Re(e){return e.mode==="walk"||e.mode==="run"}function pi(e,t=!1){return e.mode==="run"||t?5:2.9}var Ft={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function Fn(e,t){return{...Ft,tilt:e<t*.8?47:Ft.tilt}}var It=Math.PI/180,Jt=e=>Math.sin(It*e),Qt=e=>Math.cos(It*e);function Ct(e,t){let[n,i]=t.origin,[s,o]=t.grid;return e.x=z(e.x,n+6,n+(s-1)*t.cell-6),e.y=z(e.y,i+6,i+(o-1)*t.cell-6),e.heading=(e.heading%360+540)%360-180,e.tilt=z(e.tilt,e.mode==="map"?12:-77,Re(e)?74:90),e.distance=e.mode==="fly"?z(e.distance,hi,ui):z(e.distance,18,7200),e}function In(e,t,n=Ft){let i=e?.split(",");if(!i||i.length!==6||!i.every(h=>/^-?\d{1,5}(\.\d{1,4})?$/.test(h)))return{...n};let[s,o,r,a,d,l]=i.map(Number),c=Sn[l];return c?Ct({x:s,y:o,distance:r,heading:a,tilt:d,mode:c},t):{...n}}function Zt(e){return[e.x,e.y,e.distance,e.heading,e.tilt,Sn.indexOf(e.mode)].map(t=>Math.round(t*100)/100).join(",")}function en(e,t,n){let i=Jt(e.heading),s=Qt(e.heading),o=Jt(e.tilt),r=Qt(e.tilt),a=[i*r,s*r,-o],d=[s,-i,0],l=[i*o,s*o,r],c=e.mode==="map",h=c?e.distance:0,v=e.x-h*a[0],m=e.y-h*a[1],b=Math.max(0,t.level(e.x,e.y)),E=c?Math.max(b+Math.min(11,h*.09)+h*o,t.level(v,m)+2):b+(Re(e)?1.72:e.distance),R=(c?.41:.57)*Math.max(1,Math.min(1.7,.87/n));return{eye:[v,m,E],right:d,up:l,forward:a,horizontal:R*n,vertical:R,near:c?Math.max(.35,h*.005):.14,far:15e3}}function Es(e,t,n,i){let s=t-e.eye[0],o=n-e.eye[1],r=i-e.eye[2],a=l=>l[0]*s+l[1]*o+l[2]*r,d=a(e.forward);return{x:.5+a(e.right)/(2*d*e.horizontal),y:.5-a(e.up)/(2*d*e.vertical),depth:d}}function Cn(e,t,n,i){let s=(n*2-1)*e.horizontal,o=(1-i*2)*e.vertical,r=e.forward.map((h,v)=>h+s*e.right[v]+o*e.up[v]);if(r[2]>-.1)return;let[a,d,l]=e.eye,c=-l/r[2];for(let h=0;h<4;h++)c=(Math.max(0,t.level(a+c*r[0],d+c*r[1]))-l)/r[2];if(!(c<=0||c>e.far))return{x:a+c*r[0],y:d+c*r[1]}}function ut(e,t,n){let i=Jt(e.heading),s=Qt(e.heading);e.x+=t*s+n*i,e.y+=n*s-t*i}function Ms(e,t,n,i,s=.5,o=.5){let r=Cn(en(e,t,n),t,s,o);e.distance=z(e.distance*i,18,7200);let a=Cn(en(e,t,n),t,s,o);r&&a&&(e.x+=r.x-a.x,e.y+=r.y-a.y)}var zn=new TextDecoder("utf-8",{fatal:!0});function V(e){if(!e)throw new Error("Повреждены данные 3D-карты")}function Ts(e,t){let n=new DataView(t).getUint32(0,!0);V(n%4===0&&n+4+4*e.count*(13+e.eras.length)===t.byteLength);let i=JSON.parse(zn.decode(new Uint8Array(t,4,n))),s=new Float32Array(t,4+n);V(i.format===e.format&&s.every(Number.isFinite)&&i.binding.length===3&&i.binding[0]===u.world&&i.binding[1]===u.catalogue&&i.binding[2]===u.assets["profiles.bin"]&&i.dates.length===x.length&&i.extra.length+u.count===e.count&&Object.keys(i.houses).length+u.blocks===e.blocks);for(let[r,a,d,l,c]of i.dates){V(e.eras.includes(r)&&e.seasons.includes(a)&&e.seasons.includes(d)&&Number.isFinite(l)&&l>=0&&l<=1&&c.length<100);for(let[h,v,m]of c)V(Number.isInteger(h)&&h>0&&h<=u.count&&H(h)[6]==="navigation"&&Number.isFinite(v)&&Number.isFinite(m))}for(let r of i.extra){let[a,d,l]=r;V(r.length===11&&Number.isInteger(d)&&Number.isInteger(l)&&d>=1010&&d<l&&l<=2027&&(r[6]==="tree"&&a==="tilia"||r[6]==="survey"&&Object.hasOwn(i.houses,a)))}let o=new Set;for(let r of e.quarters){let a=i.quarters[r];V(a.length>0&&Object.hasOwn(u.assets,`city3d-tile-${r}.bin`));for(let d of a){V(Number.isInteger(d)&&d>0&&d<=e.count&&!o.has(d));let l=d<=u.count?H(d)[0]:i.extra[d-u.count-1][0];V(Object.hasOwn(K.houses,l)||Object.hasOwn(i.houses,l)&&i.houses[l][9]===`city3d-tile-${r}.bin`),o.add(d)}}return V(o.size===e.blocks),{plan:i,fields:s}}function mi(e,t,n,i){let[s,o]=e.grid;V(n.byteLength===s*o*2);let r=new Int16Array(n),a=new Float32Array(r.length),d=0;for(let c=0;c<a.length;c++){d=(c%s===0?0:d)+r[c];let h=d*.01+(i?.values[c]??0);V(h>=-100&&h<=300),a[c]=h}return{era:t,values:a,level:(c,h)=>{let v=(c-e.origin[0])/e.cell,m=(h-e.origin[1])/e.cell;if(v<0||v>=s-1||m<0||m>=o-1)return-20;let b=Math.floor(v),E=Math.floor(m),R=E*s+b,I=v-b,D=m-E;return(a[R]*(1-I)+a[R+1]*I)*(1-D)+(a[R+s]*(1-I)+a[R+s+1]*I)*D}}}var Rs={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},Ss=[0,1,3,3,2,0];function tn(e,t,n=!1){let{count:i,origin:s,size:o,parts:r}=ve(e),a=new Float32Array(i*4),d=new Uint32Array(a.buffer),l=0;for(let{points:h,rgbm:v}of r){let m=t.get(v);V(m!==void 0);let b=n&&m===5;b&&V(h.length%18===0);let E=v&16777215|(b?11:m)<<24;for(let R=0;R<h.length;R+=3)a[l++]=s[0]+o[0]*(h[R]/65535),a[l++]=s[1]+o[1]*(h[R+1]/65535),a[l++]=s[2]+o[2]*(h[R+2]/65535),d[l++]=b?E|Ss[R/3%6]<<28:E}let c=Math.hypot(...s.map((h,v)=>Math.max(Math.abs(h),Math.abs(h+o[v]))));return V(c>0&&c<2e3),{data:a,radius:c,top:s[2]+o[2],bottom:s[2]}}function bi(e,t){let n=t.reduce((o,r)=>o+(e.get(H(r)[0])?.data.length??0)/4,0),i=new Float32Array(n*5),s=0;for(let o of t){let r=e.get(H(o)[0]);V(r);for(let a=0;a<r.data.length;a+=4)i[s++]=r.data[a],i[s++]=r.data[a+1],i[s++]=r.data[a+2],i[s++]=r.data[a+3],i[s++]=o}return i}var Fs=class ds{constructor(t,n,i,s,o){this.meta=t,this.plan=n,this.fields=i,this.base=s;for(let[l,c]of Object.entries(n.palette)){V(/^[0-9a-f]{8}$/.test(l));let h=l.match(/../g)??[];this.palette.set(Number.parseInt(h.reverse().join(""),16),Rs[c]??0)}let{base:r,overview:a}=JSON.parse(zn.decode(o)),d=new Map;for(let l=1;l<=t.count;l++){let c=l>u.count?n.extra[l-u.count-1][0]:H(l)[0];if(this.forms.has(c)||(V(Object.hasOwn(r,c)),this.forms.set(c,tn(we(r[c]),this.palette))),K.redirects[l]||Object.hasOwn(K.houses,c)||Object.hasOwn(n.houses,c))continue;let h=d.get(c)??[];h.push(l),d.set(c,h)}for(let[l,c]of d){let h=this.forms.get(l);V(h&&Object.hasOwn(u.assets,`mesh-${l}.bin`)),this.groups.push({key:l,rows:c,form:h,coarse:Object.hasOwn(a,l)?tn(we(a[l]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(l)||["tree","garden","grove","avenue"].includes(H(c[0])[6])})}this.tiles=new Map(t.quarters.map(l=>[l,n.quarters[l]])),V(Object.keys(r).length===this.forms.size&&Object.keys(a).every(l=>d.has(l))),fe(n.extra,n.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(t,n){let i=u.city;V(i?.format==="Y3D1"&&i.grid.every(c=>Number.isInteger(c)&&c>1&&c<=4096)&&i.count>=u.count&&i.count<=1e5&&i.cell>0&&i.cell<=20);let s=i.eras[i.eras.length-1],[o,r,a]=await Promise.all([be("city3d-layout.bin",t,n),be("city3d-forms.bin",t,n),be(`city3d-land-${s}.bin`,t,n),Te()]);t.throwIfAborted();let{plan:d,fields:l}=Ts(i,o);return new ds(i,d,l,mi(i,s,a),r)}async detail(t,n){let i=await be(t,n);if(t.startsWith("mesh-"))return tn(i,this.palette).data;let s=Number(t.slice(12,-4)),o=this.tiles.get(s),r=JSON.parse(zn.decode(i));V(o&&Object.keys(r).length===o.length);let a=new Map;for(let d of o){let l=H(d)[0];V(Object.hasOwn(r,l)),a.set(l,tn(we(r[l]),this.palette,!0))}return bi(a,o)}epoch(t,n,i){let[s,o,r,a,d]=this.plan.dates[t];V(s===n.era);let l=this.meta.count,c=this.fields,h=this.meta.eras.indexOf(s)+13,v=new Float32Array(Math.ceil((l+1)/256)*4096);for(let b=0;b<l;b++){let E=b+1,R=H(E),I=E*16;v[I]=c[b],v[I+1]=c[l+b],v[I+2]=c[h*l+b],v[I+3]=c[2*l+b];for(let D=0;D<3;D++)v[I+4+D]=c[(3+D)*l+b],v[I+8+D]=c[(6+D)*l+b],v[I+12+D]=c[(9+D)*l+b];v[I+7]=c[12*l+b],v[I+11]=K.redirects[E]||!Ue(E,x[t])?R[2]:R[1],v[I+15]=R[2]}for(let[b,E]of this.plan.growth){let R=E[t];if(R)for(let I=4;I<=6;I++)v[b*16+I]*=R}for(let[b,E,R]of d)v[b*16]=E,v[b*16+1]=R;i&&ns(v,H,i.clearings);let m=yi(x[t]);return{index:t,surface:n,covers:[o,r],blend:a,positions:v,gardens:m,gardenKey:m.join("/"),december:i}}async prepare(t,n,i){let s=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let a of n)s.set(a.surface.era,Promise.resolve(a.surface));let o=new Map;for(let a of new Set(t)){let d=n.find(v=>v.index===a);if(d){o.set(a,Promise.resolve(d));continue}let l=this.plan.dates[a][0],c=s.get(l)??be(`city3d-land-${l}.bin`,i).then(v=>mi(this.meta,l,v,this.base));s.set(l,c);let h=x[a]===2026?be("city3d-december.bin",i).then(is):void 0;o.set(a,Promise.all([c,h]).then(([v,m])=>this.epoch(a,v,m)))}let r=new Map(await Promise.all(Array.from(o,async([a,d])=>[a,await d])));return t.map(a=>{let d=r.get(a);return V(d),d})}};function vi([e,t]){return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,span:Math.max(3,Math.hypot(e.x-t.x,e.y-t.y)),angle:Math.atan2(t.y-e.y,t.x-e.x)}}function nn(e){e.mode!=="map"&&(e.distance=e.mode==="fly"?Math.max(100,e.distance*1.6):Math.min(e.distance,260),e.mode="map",e.tilt=42)}function Is(e,t){let n=new Set,i=new Map,s=f("city-stick"),o=f("city-pins"),r=s.querySelector("span"),a={x:0,y:0},d=0,l=0,c,h=!1,v=0;function m(w){let U=t.current();if(!U||!u.city)return;let q=U.display.view,G=q.mode;w(q),G!=="map"&&q.mode==="map"&&ne(),Ct(q,u.city),t.move()}function b(w,U){let q=t.current();if(!q)return;let{display:G,renderer:ae}=q;m(W=>{if(W.mode==="fly"){W.distance/=w;return}if(Re(W)){w>1?nn(W):q.streets?.move(W,0,.45*pi(W));return}let ce=e.getBoundingClientRect(),le=G.layout==="side"?2:1,ke=U?(U.x-ce.left)/ce.width*le:.5,Qe=U?(U.y-ce.top)/ce.height:.5;Ms(W,ae.surface(),ce.width/ce.height/le,w,ke-Math.floor(ke),Qe)})}function E(w,U){let q=t.current();if(!q)return;let{renderer:G,display:ae}=q,W=e.getBoundingClientRect(),ce=W.width/(ae.layout==="side"?2:1);m(le=>{let ke=U.x-w.x,Qe=U.y-w.y;if(le.mode!=="map"||h){le.heading+=ke*(le.mode==="map"?.28:-.25),le.tilt-=Qe*.2;return}let Xn=G.surface(),xt=en(le,Xn,ce/W.height),pn=bt=>Cn(xt,Xn,(bt.x-W.left)/ce-v,(bt.y-W.top)/W.height),pt=pn(w),mt=pn(U),ot=2*xt.vertical*le.distance/W.height;pt&&mt&&Math.hypot(pt.x-mt.x,pt.y-mt.y)<Math.max(12,ot*Math.hypot(ke,Qe)*9)?(le.x+=pt.x-mt.x,le.y+=pt.y-mt.y):ut(le,-ke*ot,Qe*ot/Math.max(.22,Math.sin(It*le.tilt)))})}e.oncontextmenu=o.oncontextmenu=w=>w.preventDefault(),e.onpointerdown=o.onpointerdown=w=>{if(!t.current()||w.button>2||i.size>=2)return;let U=w.target instanceof HTMLButtonElement?w.target:void 0;if(U&&w.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(w.pointerId),i.set(w.pointerId,{x:w.clientX,y:w.clientY}),i.size>1){c=void 0;return}h=w.button!==0||w.shiftKey,v=t.current()?.display.layout==="side"&&w.clientX-e.getBoundingClientRect().left>=e.clientWidth/2?1:0,c=h?void 0:{x:w.clientX,y:w.clientY,pin:U}},e.onpointermove=w=>{let U=i.get(w.pointerId);if(!U)return;let q={x:w.clientX,y:w.clientY};if(c&&Math.hypot(c.x-q.x,c.y-q.y)<5)return;c=void 0;let G=i.size===2?vi([...i.values()]):void 0;if(i.set(w.pointerId,q),!G)return E(U,q);let ae=vi([...i.values()]),W=t.current();W&&!Re(W.display.view)&&b(G.span/ae.span,ae),m(ce=>{ce.heading+=(G.angle-ae.angle)/It,ce.tilt-=(ae.y-G.y)*.25})},e.onpointerup=w=>{let U=i.has(w.pointerId)&&i.size===1?c:void 0;if(i.delete(w.pointerId),c=void 0,U){if(U.pin)return U.pin.click();let q=e.getBoundingClientRect();t.pick((w.clientX-q.left)/q.width,(w.clientY-q.top)/q.height)}},e.onpointercancel=e.onlostpointercapture=w=>{i.delete(w.pointerId),c=void 0},e.onwheel=o.onwheel=w=>{if(!t.current()||w.ctrlKey&&w.deltaMode!==0)return;w.preventDefault();let U=w.deltaMode===0?1:w.deltaMode===1?17:240;b(Math.exp(z(w.deltaY*U*.0017,-.54,.54)),{x:w.clientX,y:w.clientY})};let R=()=>m(w=>{nn(w),w.tilt=w.tilt>=89.99?Fn(e.clientWidth,e.clientHeight).tilt:90}),I=()=>m(w=>{w.heading=0}),D=()=>m(w=>Object.assign(w,Fn(e.clientWidth,e.clientHeight)));p("city-in").onclick=()=>b(.7),p("city-out").onclick=()=>b(1/.7),p("city-plan").onclick=R,p("city-north").onclick=I,p("city-reset").onclick=D,p("city-left").onclick=()=>m(w=>{w.heading-=22.5}),p("city-right").onclick=()=>m(w=>{w.heading+=22.5}),p("city-up").onclick=()=>m(w=>{w.tilt-=12}),p("city-down").onclick=()=>m(w=>{w.tilt+=12});for(let w of fi)p(`city-${w}`).onclick=()=>t.travel(w);let T=(...w)=>Number(w.some(U=>n.has(U)));function N(w){let U=t.current();if(!U)return;let q=a.x+T("KeyD","ArrowRight")-T("KeyA","ArrowLeft"),G=a.y+T("KeyW","ArrowUp")-T("KeyS","ArrowDown"),ae=w/Math.max(1,Math.hypot(q,G));m(W=>{if(W.heading+=(T("KeyE")-T("KeyQ"))*68*w,W.tilt+=(T("KeyF")-T("KeyR"))*46*w,Re(W)){let ce=pi(W,T("ShiftLeft","ShiftRight"));U.streets?.move(W,q*ae*ce,G*ae*ce)}else if(W.mode==="fly"){let ce=T("PageUp")-T("PageDown");W.distance*=Math.exp(ce*w);let le=z(W.distance*.55,12,240);ut(W,q*ae*le,G*ae*le)}else ut(W,q*W.distance*.46*ae,G*W.distance*.46*ae)})}function X(w){if(d=0,!t.current()||document.querySelector("dialog[open]"))return ne();!a.x&&!a.y&&!ie.some(U=>n.has(U))||(N(z((w-l)/1e3,0,.12)),l=w,d=requestAnimationFrame(X))}function te(){d||(l=performance.now(),N(.04),d=requestAnimationFrame(X))}function re(){a={x:0,y:0},r&&(r.style.transform="")}function ne(){n.clear(),i.clear(),c=void 0,re(),cancelAnimationFrame(d),d=0}function xe(w){if(!s.hasPointerCapture(w.pointerId))return;let U=s.getBoundingClientRect(),q=w.clientX-U.x-U.width*.5,G=w.clientY-U.y-U.height*.5,ae=Math.max(26,Math.hypot(q,G));a={x:q/ae,y:-G/ae},r&&(r.style.transform=`translate(${a.x*26}px,${-a.y*26}px)`),te()}s.onpointerdown=w=>{s.setPointerCapture(w.pointerId),xe(w)},s.onpointermove=xe,s.onpointerup=s.onpointercancel=s.onlostpointercapture=re;let ie=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",w=>{if(document.querySelector("dialog[open]")||w.defaultPrevented||w.metaKey||w.ctrlKey||w.altKey||f("city").hidden)return;let U=t.current()?.display.view;if(w.key==="Escape")U&&U.mode!=="map"?t.travel("map"):t.exit();else{if(!U||w.target instanceof HTMLInputElement)return;if(ie.includes(w.code)){if((w.code==="PageUp"||w.code==="PageDown")&&U.mode!=="fly")return;if(n.has(w.code))return w.preventDefault();n.add(w.code),te()}else if(w.code==="ShiftLeft"||w.code==="ShiftRight"){Re(U)&&n.add(w.code);return}else if(w.code==="KeyN")I();else if(w.code==="KeyT")R();else if(w.code==="Digit0")D();else if(w.key==="+"||w.key==="="||w.code==="NumpadAdd")b(.8);else if(w.key==="-"||w.code==="NumpadSubtract")b(1.25);else if(w.key==="Enter"&&w.target===e)t.pick(.5,.5);else return}w.preventDefault()}),window.addEventListener("keyup",w=>n.delete(w.code)),window.addEventListener("blur",ne),ne}var Cs=["a","b"],zs=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function yi(e){return Object.keys(u.landscape).filter(t=>{let[n,i]=u.landscape[t];return n<=e&&e<i})}let gi=Object.entries(u.december).filter(([,e])=>e.model),xi=gi.map(([,e])=>e.model),_s=new Map(Object.entries(u.december).map(([e,t])=>[t.camera.join(","),e]));function _n(e,t){let n=In(u.december[e].camera.join(","),u.city),i=pe.clientWidth/Math.max(1,pe.clientHeight)/(t==="side"?2:1);if(e==="square"&&i<1.39){let s=.41*i*z(.87/i,1,1.7);n.distance=Math.max(n.distance,76/s),n.x+=6,n.y-=8}else if(e==="firebird"&&i<.47){let s=z(5.55/(.9689999999999999*i)-13,0,17);n.x-=s*Jt(n.heading),n.y-=s*Qt(n.heading),n.tilt=-Math.atan(1.55/(13+s))/It}return Ct(n,u.city)}function wi(e,t){let n=Zt(e);return _s.get(n)??["square","firebird"].find(i=>Zt(_n(i,t))===n)}function Dn(e){let t=f("winter-selection"),n=u.december[e];if(t.hidden=!n?.model,t.replaceChildren(),t.hidden)return;let i=C("button",n.title);A(i,"Подойти к скульптуре · "+n.title),i.append(L("right")),i.onclick=()=>f("winter-stops").querySelector('[data-winter-look="'+e+'"]').click(),t.append(i,C("p",n.note))}function Ds(e,t){let n=f("winter-tours"),i={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская",nakhimsona:"Нахимсона",andropova:"Андропова",maksimova:"Максимова"},s=c=>()=>{x[J[ee]]===2026&&(Ke(),F("city-spots").close(),e(_n(c,B.layout)),pe.focus({preventScroll:!0}))};for(let[c,h]of Object.entries(u.december)){if(h.parent)continue;let v=C("button",i[c]);v.dataset.winter=c,A(v,i[c]+" · "+h.title+" · декабрь 2026 года"),v.onclick=s(c),n.append(v);let m=C("button",h.title);m.append(L("right")),m.onclick=s(c);let b=C("section");b.append(m,C("p",h.note));let E=C("div");E.className="winter-looks";for(let[R,I]of Object.entries(u.december)){if(I.parent!==c)continue;let D=C("button",I.title);D.prepend(L("place")),D.dataset.winterLook=R,D.title=I.note,A(D,I.title+" · "+I.note),D.onclick=s(R),E.append(D)}E.childElementCount&&b.append(E),f("winter-stops").append(b)}j(f("winter-sources"),ii(2026)[3]);for(let[c,h,v,m,b,E]of zs){let R=C("button",c);R.prepend(L("place")),R.append(L("right")),R.onclick=()=>{F("city-spots").close(),e({...Ft,x:h,y:v,distance:m,heading:b,tilt:E})},f("city-stops").append(R)}p("city-places").onclick=()=>{let c=x[J[ee]];f("winter-places").hidden=c!==2026,f("winter-notes").open=!1,Dn(c===2026?wi(B.view,B.layout):void 0),f("garden-heading").textContent="Сады и улицы · "+c;let h=f("garden-stops");h.replaceChildren();for(let v of yi(c)){let[,,m,b]=u.landscape[v],E=C("button",m);E.title=b,E.dataset.garden=v,E.append(L("right")),E.onclick=()=>{F("city-spots").close(),e(In(u.gardenFocus[v].camera.join(","),u.city))};let R=C("section");R.dataset.area=v;let I=C("details");I.append(C("summary","История и источники"),C("p",b));let D=C("div",void 0,"links");if(j(D,u.landscape[v][4]),I.append(D),u.gardenFocus[v].walk){let T=C("a","Прогулка по Стрелке · "+c);T.href="/yaroslavl-walk#garden="+v+"&year="+c,I.append(T)}R.append(E,I),h.append(R)}gt("city-spots"),f("city-options").scrollTop=0};for(let c of[1010,1250,1500,1700,1800,1900,2026]){let h=C("span",String(c));h.style.left=`${100*Q(c)/P}%`,f("city-ticks").append(h)}let o=f("city-seam"),r=c=>{let h=z(c,0,100);o.setAttribute("aria-valuenow",String(Math.round(h))),o.style.setProperty("--divide",`${h}%`),t(h)},a=()=>Number(o.getAttribute("aria-valuenow")),d=0,l=0;o.onpointerdown=c=>{o.setPointerCapture(c.pointerId),d=c.clientX,l=a()},o.onpointermove=c=>{o.hasPointerCapture(c.pointerId)&&r(l+100*(c.clientX-d)/f("city-map").clientWidth)},o.onkeydown=c=>{if(c.key==="ArrowLeft")r(a()-3);else if(c.key==="ArrowRight")r(a()+3);else if(c.key==="Home")r(0);else if(c.key==="End")r(100);else return;c.preventDefault(),c.stopPropagation()}}function sn(e,t){let{layout:n,active:i}=e;f("city").dataset.layout=n;for(let r of["one","side","curtain"])S(p(`city-${r}`),n===r);for(let r of Cs){let a=p(`city-${r}`);a.hidden=n==="one"&&r!==i,S(a,r===i);let d=a.querySelector("span"),l=a.querySelector("strong");d&&(d.textContent=n==="one"?"Год":r==="a"?"Слева":"Справа");let c=r===i?t:J[r];l&&(l.textContent=String(x[c])),A(a,(n==="one"?"Выбрать дату":r==="a"?"Год слева":"Год справа")+" · "+x[c])}se(y("city-year"),t),p("city-prev").disabled=t<=0,p("city-next").disabled=t>=P;let[,s,o]=ii(x[t]);f("winter-tours").hidden=x[t]!==2026||x[J[i]]!==2026,f("city-era").textContent=s,A(p("city-dates"),`Ключевые даты · ${s}. ${o}`)}function Ps(e,t){let{view:n,layout:i,split:s}=e;if(!f("winter-tours").hidden){let m=wi(n,i),b=u.december[m]?.parent??m;for(let E of f("winter-tours").querySelectorAll("button"))E.dataset.winter===b?E.setAttribute("aria-current","location"):E.removeAttribute("aria-current")}let o=p("city-north").querySelector("svg");o&&(o.style.transform=`rotate(${-n.heading}deg)`);let r=n.mode==="map",a=n.mode==="fly";S(p("city-plan"),r&&n.tilt===90);for(let m of fi)S(p(`city-${m}`),n.mode===m);f("city-stick").hidden=r;let d=p("city-in"),l=p("city-out"),c=f("city-altitude");if(c.hidden===a&&(c.hidden=!a,d.replaceChildren(L(a?"altitude":"add")),l.replaceChildren(L(a?"altitude":"less")),A(d,a?"Подняться (+ или Page Up)":"Приблизить карту"),A(l,a?"Снизиться (− или Page Down)":"Отдалить карту")),a){let m=`${Math.round(n.distance)} м`;c.textContent!==m&&(c.textContent=m)}d.disabled=a?n.distance>=ui:!r||n.distance<=18,l.disabled=a?n.distance<=hi:r&&n.distance>=7200;let h=f("city-metre");if(h.hidden=!r,r){let m=t.frame(e).vertical*2*n.distance/Math.max(1,t.canvas.clientHeight),b=10**Math.floor(Math.log10(m*90)),E=b*([5,2,1].find(R=>R*b<=90*m)??1);h.style.width=`${E/m}px`,h.textContent=E>=1e3?`${O(E/1e3)} км`:`${O(E)} м`}let v=f("city-seam");v.hidden=i==="one",v.tabIndex=i==="curtain"?0:-1,v.setAttribute("aria-hidden",String(i!=="curtain")),v.setAttribute("aria-valuenow",String(Math.round(s))),v.setAttribute("aria-valuetext",`${Math.round(s)}% слева`),v.style.setProperty("--divide",`${i==="side"?50:s}%`)}var Os=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function Ns(e,t,n,i){let s=f("city-pins"),{layout:o,view:r,active:a,split:d}=e;if(s.hidden||r.mode!=="map"||r.tilt<24||r.distance<225){s.replaceChildren();return}let l=n.frame(e),c=n.canvas.clientWidth,h=n.canvas.clientHeight,v=p("city-names").getBoundingClientRect().right,m=c<600?3:6,b=[];for(let[R,I]of n.epochs.entries()){let D=x[I.index],T=I.positions,N=o==="one"?a:R===0?"a":"b",X=o==="side"?c/2:c*d/100,te=R===1?X:0,re=R===0&&o!=="one"?X:c,ne=tt(e.selected,I.index),xe=Os.map(([ie,w])=>[u.sites[ie]?.row,w]);if(ne){let ie=xe.find(([w])=>w===ne)?.[1]??St(H(ne));xe.unshift([ne,ie.length>27?`${ie.slice(0,26)}…`:ie])}for(let[ie,w]of xe){if(!ie)continue;let U=H(ie);if(D<U[1]||D>=U[2])continue;let q=ie*16,G=(t.forms.get(U[0])?.top??0)*T[q+6],ae=Es(l,T[q],T[q+1],T[q+2]+G);if(ae.depth<60)continue;let W=ae.x*(o==="side"?c*.5:c)+(o==="side"?te:0),ce=ae.y*h,le=w.length*3.9+15;if(!(W-le<te+10||W+le>Math.min(c-76,re-10)||ce<(W-le<v+10?128:68)||ce>h-(c<616?157:115))&&!b.some(ke=>Math.abs(ke.x-W)<le+ke.half+15&&Math.abs(ke.y-ce)<69)&&(b.push({id:ie,selected:ie===ne,index:I.index,side:N,title:w,x:W,y:ce,half:le}),b.filter(ke=>ke.side===N).length>=m/(o==="one"?1:2)))break}}let E=new Map(Array.from(s.querySelectorAll("button"),R=>[R.dataset.pin,R]));for(let{id:R,selected:I,index:D,side:T,title:N,x:X,y:te}of b){let re=`${T}-${R}`,ne=E.get(re)??C("button",N);ne.dataset.pin=re,ne.dataset.row=String(R),ne.style.left=`${Math.round(X)}px`,ne.style.top=`${Math.round(te)}px`,ne.setAttribute("aria-current",String(I)),A(ne,`${N} · ${x[D]}`),ne.onclick=()=>i(R,D,T),ne.isConnected||s.append(ne),E.delete(re)}for(let R of E.values())R.remove()}var zt=class{constructor(e,t,n){this.gl=e;let i=e.createProgram();V(i),this.program=i;for(let[s,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let r=e.createShader(s);if(V(r),e.shaderSource(r,o),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(r)??"Shader");e.attachShader(i,r),e.deleteShader(r)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(i)??"Pipeline")}gl;locations=new Map;program;at(e){return this.locations.has(e)||this.locations.set(e,this.gl.getUniformLocation(this.program,e)),this.locations.get(e)??null}use(e,t,n){let i=this.gl;i.useProgram(this.program),i.uniform3fv(this.at("eye"),e.eye),i.uniform3fv(this.at("rightAxis"),e.right),i.uniform3fv(this.at("upAxis"),e.up),i.uniform3fv(this.at("forwardAxis"),e.forward),i.uniform3fv(this.at("pivot"),t),i.uniform1f(this.at("span"),n);let{horizontal:s,vertical:o,near:r,far:a}=e;i.uniform4f(this.at("lens"),s,o,(a+r)/(a-r),-2*a*r/(a-r))}sampler(e,t,n){let i=this.gl;i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,n),i.uniform1i(this.at(e),t)}};function _t(e,t=!1){let n=e.createTexture();V(n),e.bindTexture(e.TEXTURE_2D,n);for(let i of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,i,e.CLAMP_TO_EDGE);for(let i of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,i,t?e.LINEAR:e.NEAREST);return n}function Us(e,t,n){let i=_t(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.R16F,t.grid[0],t.grid[1],0,e.RED,e.FLOAT,n.values),i}function Ls(e,t,n){let i=_t(e),s=t.slice(),o=x[n];for(let r=0;r<t.length;r+=16){let a=t[r+11]<=o&&o<t[r+15];if(s[r+3]=0,a&&o===2026){let d=H(r/16);s[r+3]=+(d[6]==="site")}s[r+11]=a?Math.cos(t[r+3]):2,s[r+15]=Math.sin(t[r+3]);for(let d=0;d<3;d++)s[r+8+d]=Math.sqrt(t[r+8+d]),s[r+12+d]=Math.sqrt(t[r+12+d])}return e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,1024,t.length/4096,0,e.RGBA,e.FLOAT,s),i}function on(e,t){let n=_t(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),n}var ki=class{constructor(e,t,n){this.gl=e,this.size=t;let i=e.createFramebuffer();V(i),this.buffer=i,e.bindFramebuffer(e.FRAMEBUFFER,i),this.depth=_t(e,n),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,t,t,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,this.depth,0),n?(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE)):(this.color=_t(e),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,t,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.color,0)),V(e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),e.bindFramebuffer(e.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function Ai(e,t){let n=t?4:5,i=new Uint32Array(e.buffer,e.byteOffset,e.length),s=i.length/n;V(s>0&&Number.isInteger(s)&&s%3===0);let o=2**Math.ceil(Math.log2(2*s)),r=new Uint32Array(o),a=new Uint32Array(i.length),d=s<65535?new Uint16Array(s):new Uint32Array(s),l=0;for(let h=0;h<s;h++){let v=h*n,m=0;for(let E=0;E<n;E++)m=Math.imul(m^i[v+E],2654435761);let b=(m^m>>>16)&o-1;for(;r[b];){let E=(r[b]-1)*n,R=0;for(;R<n&&a[E+R]===i[v+R];)R++;if(R===n)break;b=b+1&o-1}if(!r[b]){for(let E=0;E<n;E++)a[l*n+E]=i[v+E];r[b]=++l}d[h]=r[b]-1}let c=a.subarray(0,l*n);return{packed:c,indices:d,bytes:c.byteLength+d.byteLength}}var Dt=class{constructor(e,t,n){this.gl=e;let i=n?16:20,{packed:s,indices:o,bytes:r}=t instanceof Float32Array?Ai(t,!!n):t;this.count=o.length;let a=e.createVertexArray(),d=e.createBuffer();V(a&&d),this.vao=a,this.buffer=d,this.elements=e.createBuffer(),this.bytes=r,this.indexType=o.BYTES_PER_ELEMENT===2?e.UNSIGNED_SHORT:e.UNSIGNED_INT,e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,s,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.elements),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o,e.STATIC_DRAW);for(let l=0;l<3;l++)e.enableVertexAttribArray(l);e.vertexAttribPointer(0,3,e.FLOAT,!1,i,0),e.vertexAttribPointer(1,4,e.UNSIGNED_BYTE,!1,i,12),n?(e.bindBuffer(e.ARRAY_BUFFER,n),e.vertexAttribPointer(2,1,e.FLOAT,!1,4,0),e.vertexAttribDivisor(2,1)):e.vertexAttribPointer(2,1,e.FLOAT,!1,i,16),e.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function Ei(e,t,n,i){let s=[],o=Math.min(e-1,Math.max(0,Math.round(t))),r=a=>Math.max(1,Math.floor(Math.max(n*.43,Math.abs(a-o))/i));for(let a=o;a>0;a-=r(a))s.push(a);s.push(0),s.reverse();for(let a=o+r(o);a<e-1;a+=r(a))s.push(a);return o!==e-1&&s.push(e-1),s}function js(e,t){let{forward:n,right:i,up:s,vertical:o,horizontal:r,eye:a}=e,l=[n,...[1,-1].flatMap(c=>[n.map((h,v)=>h*r+c*i[v]),n.map((h,v)=>h*o+c*s[v])])].map(([c,h,v])=>({nx:c,ny:h,bias:(c*(t.origin[0]-a[0])+h*(t.origin[1]-a[1])+v*((v>0?300:0)-a[2]))/t.cell}));return(c,h)=>{let v=0,m=t.grid[0]-1;for(let{nx:b,ny:E,bias:R}of l){let I=-(R+E*(E>0?h:c));if(b>0)v=Math.max(v,I/b);else if(b<0)m=Math.min(m,I/b);else if(I>0)return}if(v<=m)return[v,m]}}var qs=class{constructor(e){this.gl=e,this.vao=e.createVertexArray(),this.buffer=e.createBuffer(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.UNSIGNED_SHORT,!1,4,0),e.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(e,t,n,i,s,o){let r=this.gl,a=o?15:36,d=Ei(e.grid[0],(n-e.origin[0])/e.cell,s/e.cell,a),l=Ei(e.grid[1],(i-e.origin[1])/e.cell,s/e.cell,a);this.count=(l.length-1)*(d.length*2+2);let c=new Uint16Array(this.count*2),h=0,v=js(t,e);for(let m=1;m<l.length;m++){let b=v(l[m-1],l[m]);if(!b)continue;let E=0,R=d.length-1;for(;E+1<R&&d[E+1]<b[0];)E++;for(;R>E+1&&d[R-1]>b[1];)R--;c[h++]=d[E],c[h++]=l[m];for(let I=E;I<=R;I++){let D=d[I];c[h++]=D,c[h++]=l[m],c[h++]=D,c[h++]=l[m-1]}c[h++]=d[R],c[h++]=l[m-1]}r.bindBuffer(r.ARRAY_BUFFER,this.buffer),this.count=h/2,r.bufferData(r.ARRAY_BUFFER,c.subarray(0,h),r.DYNAMIC_DRAW)}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawArrays(e.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function Mi(e,t,n,i,s){let o=t-e.eye[0],r=n-e.eye[1],a=i-e.eye[2],{right:d,up:l,forward:c,horizontal:h,vertical:v}=e,m=o*c[0]+r*c[1]+a*c[2];return m+s<e.near||Math.abs(o*d[0]+r*d[1])>m*h+s*(1+h)||Math.abs(o*l[0]+r*l[1]+a*l[2])>m*v+s*(1+v)?1/0:Math.max(m,.1)}var Bs=1024*1024,Pt=56*Bs,$s=3,Xs=18,Hs=class{constructor(e,t,n,i){this.world=t,this.redraw=n,this.notice=i,this.gl=e,this.instances=e.createBuffer();for(let{key:s,form:o,coarse:r}of t.groups)this.base.set(s,new Dt(e,o.data,this.instances)),r&&this.overview.set(s,new Dt(e,r.data,this.instances));for(let[s,o]of t.tiles){let r=`city3d-tile-${s}.bin`;this.streets.push({rows:o,batch:new Dt(e,bi(t.forms,o)),name:r})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(e,t){this.wanted.set(e,Math.max(t,this.wanted.get(e)??0));let n=this.detailed.get(e);return n&&(this.detailed.delete(e),this.detailed.set(e,n)),n}beginFrame(){if(this.staged.size){let e=new Set(this.ranked());for(let[t,n]of this.staged){if(!e.has(t))continue;for(let[s,o]of this.detailed){if(this.used+n.bytes<=Pt)break;e.has(s)||(this.used-=o.bytes,o.dispose(),this.detailed.delete(s))}V(this.used+n.bytes<=Pt);let i=new Dt(this.gl,n,t.startsWith("mesh-")?this.instances:void 0);this.detailed.set(t,i),this.used+=i.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let e=Pt,t=[];for(let[n]of Array.from(this.wanted).sort((i,s)=>s[1]-i[1])){let i=this.costs.get(n)??0;if(!(i>e)&&(e-=i,t.push(n),t.length===Xs))break}return t}schedule(e){let t=this.ranked();this.priorities=new Set(t);for(let[i,s]of this.running)this.priorities.has(i)||s.abort();let n=t.some(i=>this.blocked.has(i));this.failed!==n&&(this.failed=n,this.notice(n)),this.queue=t.filter(i=>!this.detailed.has(i)&&!this.blocked.has(i)&&!this.running.has(i)),e?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<$s&&this.queue.length;){let e=this.queue.shift();if(!e)break;let t=new AbortController;this.running.set(e,t);let n=t.signal;this.world.detail(e,n).then(i=>{if(n.aborted||!this.priorities.has(e))return;V(i.byteLength<=Pt);let s=Ai(i,e.startsWith("mesh-"));V(s.bytes<=Pt),this.costs.set(e,s.bytes),this.staged.set(e,s)}).catch(()=>{n.aborted||this.blocked.add(e)}).finally(()=>{this.running.delete(e),(!n.aborted||this.priorities.has(e))&&this.redraw(),this.drain()})}}list(e,t,n,i,s=!1){let{positions:o}=e,r=x[e.index],a=new Float32Array(this.world.meta.count),d=0,l=[],c=n/(t.vertical*2),h=s&&t.eye[2]<110,v=(m,b)=>{let E=m*16;if(r<o[E+11]||r>=o[E+15])return 1/0;let R=o[E],I=o[E+1],D=o[E+2];if(i){let T=1.42*i.span+b+90;return Math.abs(R-i.pivot[0])<T&&Math.abs(I-i.pivot[1])<T?i.span:1/0}return Mi(t,R,I,D,b)};for(let m of this.streets){let b=1/0;for(let R of m.rows){let I=this.world.forms.get(H(R)[0]);b=Math.min(b,v(R,I?.radius??100))}if(!Number.isFinite(b)||h&&b>1400)continue;let E=!i&&b<c*(s?.36:1.1)?this.ask(m.name,c*15/b):void 0;l.push({batch:E||m.batch,first:0,count:0})}for(let m of this.world.groups){let{key:b,form:E,plant:R}=m,I=e.december&&ts(b);I&&!this.bare.has(b)&&this.bare.set(b,[!1,!0].map(ie=>new Dt(this.gl,ss(e.december,E.top,ie),this.instances)));let D=I?this.bare.get(b)[0]:this.base.get(b),T=I?this.bare.get(b)[1]:this.overview.get(b);if(!D)continue;let N=[],X=[],te,re=d,ne=`mesh-${b}.bin`,xe=Object.hasOwn(u.sites,b);for(let ie of m.rows){let w=ie*16,U=E.radius*Math.max(o[w+4],o[w+5],o[w+6]),q=v(ie,U);if(!Number.isFinite(q)||h&&!xe&&q>(R?780:1150))continue;let G=c*U/q;if(!(G<(s?R?2.4:1.7:.7))){if(!i&&!I&&(xe?G>45:R?q<29&&N.length<4:G>90&&q<105)&&(te=this.ask(ne,xe?G*3:R?30/q:G*.14),te&&!s)){N.push(ie);continue}T&&G>(I?52:R?18:xe?12:9)*(s?2:1)?X.push(ie):a[d++]=ie}}d>re&&l.push({batch:T??D,first:re,count:d-re}),X.length&&(l.push({batch:D,first:d,count:X.length}),a.set(X,d),d+=X.length),N.length&&te&&(l.push({batch:te,first:d,count:N.length}),a.set(N,d),d+=N.length)}return{objects:l,ids:a.subarray(0,d)}}draw({objects:e,ids:t}){let n=this.gl;n.bindBuffer(n.ARRAY_BUFFER,this.instances),n.bufferData(n.ARRAY_BUFFER,t,n.STREAM_DRAW);for(let{batch:i,first:s,count:o}of e)n.bindVertexArray(i.vao),o?(n.vertexAttribPointer(2,1,n.FLOAT,!1,4,s*4),n.drawElementsInstanced(n.TRIANGLES,i.count,i.indexType,0,o)):n.drawElements(n.TRIANGLES,i.count,i.indexType,0);n.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let e of this.running.values())e.abort();for(let e of this.streets)e.batch.dispose();for(let e of this.base.values())e.dispose();for(let e of this.overview.values())e.dispose();for(let e of this.bare.values())for(let t of e)t.dispose();for(let e of this.detailed.values())e.dispose();this.gl.deleteBuffer(this.instances)}},qe=`#version 300 es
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
`,Ws=`${qe+Ye}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,Gs=`${qe+Ye+rn}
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
`,Si=`${qe+Ye}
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
`,Fi=`${qe+Ye+rn+Ri+gn}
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
`,Ys=`${qe+Ye+Ii}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,Ks=`${qe}void main(){}`,Ci=`${qe+Ye+Ii}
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
`,zi=`${qe+Ye+rn+Ri+gn}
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
}`;function Pn(e,t,n,i){let s=t==="one"?e:Math.round(e*(t==="side"?.5:n/100)),o=i===0?0:s,r=i===0?s:e;return t==="side"?{left:o,width:r-o,start:o,end:r}:{left:0,width:e,start:o,end:r}}function _i(e,t){let n=(i,s)=>new zt(e,i,t?Vs(s):s);return{sky:n(Ws,Gs),objects:n(Ci,zi),land:n(Si,Fi)}}let Di=[-512,-768,1408,1536];function Js(e,t,n){let[i,s,o,r]=Di,a=C("canvas"),d=1.25;a.width=o*d,a.height=r*d;let l=a.getContext("2d");V(l),l.setTransform(d,0,0,d,-i*d,-s*d),l.lineJoin=l.lineCap="round";function c(m){l.beginPath();for(let[b,E]of m)l.lineTo(b,E)}let h=m=>"rgb("+t.surfaces[m].join(",")+")";for(let m of n)for(let[b,E]of t.gardens[m].plots)c(E),l.fillStyle=h(b),l.fill();for(let m of n)for(let[b,E,R]of t.gardens[m].ways)c(R),l.lineWidth=E,l.strokeStyle=h(b),l.stroke();let v=on(e,a);return a.width=a.height=1,v}var Qs=class{constructor(e,t,n,i){this.canvas=e,this.world=t;let s=e.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!s||s.getParameter(s.MAX_TEXTURE_SIZE)<Math.max(...t.meta.paint))throw new Error("WebGL 2");this.gl=s,this.still=_i(s,!1),this.movement=_i(s,!0),this.depths=new zt(s,Ys,Ks),this.sample=new ki(s,1,!1),this.terrain=new qs(s),this.houses=new Hs(s,t,n,i),s.disable(s.DITHER),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),this.check()}canvas;world;still;movement;finishes;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(e,t){let n=!this.finishes&&e.some(c=>x[c]<2026),i=n&&matchMedia("(pointer: coarse)").matches,s=this.world.prepare(e,this.epochs,t),[o,r]=n?await Promise.all([s,Ki(i?128:256,t)]):[await s,void 0],a=new Set(o.flatMap(c=>c.covers)),d=Array.from(a).filter(c=>!this.covers.has(c)||!this.crops.has(c)&&o.some(h=>x[h.index]<2026&&h.covers.includes(c))),l=new Map;try{let c=await Promise.all(d.map(h=>Ee(`city3d-cover-${h}.webp`,t)));for(let[h,v]of d.entries()){t.throwIfAborted();let m=await createImageBitmap(new Blob([c[h]],{type:"image/webp"}));l.set(v,m),V(m.width===this.world.meta.paint[0]&&m.height===this.world.meta.paint[1])}return t.throwIfAborted(),this.stage(o,l,r,i),o}finally{for(let c of l.values())c.close()}}stage(e,t,n,i){let s=this.gl;try{n&&!this.finishes&&(this.finishes=Ji(s,zt,{objectVertex:Ci,objectFragment:zi,landVertex:Si,landFragment:Fi},this.world.plan.palette,i,n));for(let[o,r]of t)this.covers.has(o)||this.covers.set(o,on(s,r)),e.some(a=>x[a.index]<2026&&a.covers.includes(o))&&this.crops.set(o,rs(r,this.world.meta,wn));for(let o of e)this.lands.has(o.surface.era)||this.lands.set(o.surface.era,Us(s,this.world.meta,o.surface)),this.gardens.has(o.gardenKey)||this.gardens.set(o.gardenKey,Js(s,this.world.plan,o.gardens)),this.layers.has(o)||this.layers.set(o,{december:o.december?new yn(s,o.december,{Pipeline:zt,header:qe,lens:Ye,air:rn,paint:on,winterModels:xi}):void 0,poses:Ls(s,o.positions,o.index),shadows:new ki(s,1536,!0),centre:[0,0,0],span:0});this.check()}catch(o){throw this.release(this.epochs),o}this.epochs=e,this.lastFrame=void 0,this.lists.clear(),this.release(e)}release(e){e.some(t=>x[t.index]<2026)||(this.finishes?.dispose(),this.finishes=void 0);for(let[t,n]of this.layers)e.includes(t)||(n.december?.dispose(),this.gl.deleteTexture(n.poses),n.grass?.dispose(),n.shadows.dispose(),this.layers.delete(t));for(let[t,n]of this.lands)e.some(i=>i.surface.era===t)||(this.gl.deleteTexture(n),this.lands.delete(t));for(let[t,n]of this.gardens)e.some(i=>i.gardenKey===t)||(this.gl.deleteTexture(n),this.gardens.delete(t));for(let t of this.crops.keys())e.some(n=>x[n.index]<2026&&n.covers.includes(t))||this.crops.delete(t);for(let[t,n]of this.covers)e.some(i=>i.covers.includes(t))||(this.gl.deleteTexture(n),this.covers.delete(t))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let e=this.gl,t=performance.now()-this.submitted;return e.clientWaitSync(this.fence,0,0)===e.TIMEOUT_EXPIRED?(t>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&t<33&&++this.fastFrames>=16&&(this.slow=!1),e.deleteSync(this.fence),this.fence=null,!1)}shadow(e,t,n,i,s){let o=this.gl,r=Re(i)?142:i.mode==="fly"?z(i.distance*3,142,3200):z(i.distance*.78,72,3200),a=Re(i)?52:i.mode==="fly"?r/3:0,d=n.forward[0]*a,l=n.forward[1]*a,c=[i.x+d,i.y+l,17];t.span>0&&(Math.abs(r-t.span)<r*.16&&Math.hypot(t.centre[0]-c[0],t.centre[1]-c[1])<r*.15||s)||(t.centre=c,t.span=r,o.bindFramebuffer(o.FRAMEBUFFER,t.shadows.buffer),o.disable(o.SCISSOR_TEST),o.viewport(0,0,t.shadows.size,t.shadows.size),o.clear(o.DEPTH_BUFFER_BIT),this.depths.use(n,c,r),this.depths.sampler("poses",0,t.poses),this.houses.draw(this.houses.list(e,n,t.shadows.size,{span:r,pivot:c})))}render(e,t,n,i,s=!1){let o=this.gl,r=this.layers.get(e),a=this.lands.get(e.surface.era),d=this.covers.get(e.covers[0]),l=this.covers.get(e.covers[1]);V(r&&a&&d&&l);let{centre:c,span:h}=r,v=s?this.movement:this.still,{sky:m}=v,b=!i&&x[e.index]<2026,{land:E,objects:R}=b?this.finishes:v,I=T=>{T.use(t,c,h),o.uniform1i(T.at("december"),+!!r.december),T.sampler("lamps",5,r.december?.map??d),T.sampler("streets",6,r.december?.roads??d),r.december&&T!==m&&(o.uniform4fv(T.at("cinemaAxis"),r.december.cinemaAxis),o.uniform4fv(T.at("merchantAxis"),r.december.merchantAxis),o.uniform4fv(T.at("walkExtents"),r.december.walkExtents),o.uniform4fv(T.at("musicAxis"),r.december.musicAxis),o.uniform2fv(T.at("musicExtent"),r.december.musicExtent))};I(E),b&&(this.finishes.bind(E,s),o.uniform3fv(E.at("pavingRGB"),this.world.plan.surfaces.paving.map(T=>T/255))),E.sampler("elevation",0,a),E.sampler("firstCover",1,d),E.sampler("secondCover",2,l),E.sampler("shade",3,r.shadows.depth),E.sampler("gardenCover",4,this.gardens.get(e.gardenKey)),o.uniform4fv(E.at("gardenBounds"),Di),o.uniform1i(E.at("picking"),Number(i)),o.uniform3f(E.at("grid"),...this.world.meta.origin,this.world.meta.cell),o.uniform1f(E.at("blend"),e.blend),this.terrain.draw(),I(R),b&&this.finishes.bind(R,s),R.sampler("poses",0,r.poses),R.sampler("shade",3,r.shadows.depth),o.uniform1i(R.at("picking"),Number(i)),o.uniform1i(R.at("selected"),tt(n.selected,e.index)??0),!i&&!this.lists.has(e)&&this.lists.set(e,this.houses.list(e,t,this.canvas.height,void 0,s));let D=this.lists.get(e);if(V(D),this.houses.draw(D),!i){let T=x[e.index];if(T<2026){let[N,X,te]=t.eye,[re,ne,xe,ie]=wn;N>re-42&&N<re+xe+42&&X>ne-42&&X<ne+ie+42&&te-e.surface.level(N,X)<52&&(r.grass??=new xn(o,ls(zt,o,qe,Ye,Ti),on,as(this.world,e,T,H,this.crops,wn),this.world.meta,e.surface),r.grass.draw(t,r)&&(this.windy=!0))}I(m),o.bindVertexArray(null),o.drawArrays(o.TRIANGLES,0,3)}r.december?.draw(t,i,Mi,s)}surface(){let e=this.epochs[0].surface,t=this.epochs[1]?.surface;return t&&t!==e?{...e,level:(n,i)=>Math.max(e.level(n,i),t.level(n,i))}:e}frame(e){let t=this.canvas,n=t.clientWidth/Math.max(t.clientHeight,1)/(e.layout==="side"?2:1);return en(e.view,this.surface(),n)}draw(e,t=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:n,gl:i}=this,s=n.clientWidth,o=n.clientHeight;if(!s||!o||!this.epochs.length)return;let r=Math.min(window.devicePixelRatio,2,Math.sqrt((t?this.slow?154e3:295e3:235e4)/(s*o))),a=Math.max(2,Math.round(s*r)),d=Math.max(2,Math.round(o*r));(n.width!==a||n.height!==d)&&(n.width=a,n.height=d),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let l=this.frame(e),{view:c}=e;this.terrain.arrange(this.world.meta,l,c.x,c.y,Re(c)?0:c.distance,t);for(let[h,v]of this.epochs.entries()){let m=Pn(a,e.layout,e.split,h);if(m.start===m.end)continue;let b=this.layers.get(v);V(b),this.shadow(v,b,l,c,t),i.bindFramebuffer(i.FRAMEBUFFER,null),i.enable(i.SCISSOR_TEST),i.scissor(m.start,0,m.end-m.start,d),i.viewport(m.left,0,m.width,d),i.clear(i.DEPTH_BUFFER_BIT),this.render(v,l,e,!1,t)}i.disable(i.SCISSOR_TEST),t||this.check(),this.lastFrame={frame:l,display:{...e,view:{...e.view}}},this.houses.schedule(t),this.fence&&i.deleteSync(this.fence),this.submitted=performance.now(),this.fence=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),i.flush(),this.windy&&!t&&this.epochs.every(h=>x[h.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Je,80))}pick(e,t){if(!this.lastFrame)return;let{display:n,frame:i}=this.lastFrame,{canvas:s,gl:o}=this,r=z(Math.floor(e*s.width),0,s.width-1),a=z(Math.floor((1-t)*s.height),0,s.height-1),d=r<Pn(s.width,n.layout,n.split,0).end?0:1,l=Pn(s.width,n.layout,n.split,d);o.bindFramebuffer(o.FRAMEBUFFER,this.sample.buffer),o.viewport(l.left-r,-a,l.width,s.height),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT);let c=this.epochs[d];this.render(c,i,n,!0);let h=new Uint8Array(4);o.readPixels(0,0,1,1,o.RGBA,o.UNSIGNED_BYTE,h),o.bindFramebuffer(o.FRAMEBUFFER,null),this.check();let v=h[0]+h[1]*256+h[2]*65536,m=n.layout==="one"?n.active:d===0?"a":"b";return{row:v,index:c.index,side:m}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let e of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(e.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},Be=24,Pi=(e,t)=>Math.floor(e/Be)+1024*Math.floor(t/Be),$e=.34,Oi=9;function an(e,t,n,i,s=$e){let o=n-e,r=i-t,a=Math.min(1,Math.max(0,-(e*o+t*r)/Math.max(1e-6,o*o+r*r))),d=e+a*o,l=t+a*r;return d*d+l*l<s*s}function Zs(e,t,n,i,s,o){let r=Math.cos(t[n+3]),a=Math.sin(t[n+3]),d=i*r+s*a,l=s*r-i*a,c=t[n+4],h=t[n+5],v=t[n+6],m=e.data;for(let b=0;b<m.length;b+=12){let E=m[b]*c-d,R=m[b+4]*c-d,I=m[b+8]*c-d;if(Math.max(E,R,I)<-$e||Math.min(E,R,I)>$e)continue;let D=m[b+1]*h-l,T=m[b+5]*h-l,N=m[b+9]*h-l;if(Math.max(D,T,N)<-$e||Math.min(D,T,N)>$e||Math.max(m[b+2],m[b+6],m[b+10])*v+d*t[n+7]<o+.22)continue;let X=E*T-R*D,te=R*N-I*T,re=I*D-E*N;if(X>0&&te>0&&re>0||X<0&&te<0&&re<0||an(E,D,R,T)||an(R,T,I,N)||an(I,N,E,D))return!0}return!1}var eo=class{constructor(e,t){this.world=e,this.epoch=t;for(let s of t.december?.barriers??[]){let[o,r,a,d,l]=s,c=$e+l;for(let h=Math.floor((Math.min(r,d)-c)/Be);h<=Math.floor((Math.max(r,d)+c)/Be);h++)for(let v=Math.floor((Math.min(o,a)-c)/Be);v<=Math.floor((Math.max(o,a)+c)/Be);v++){let m=1024*h+v;this.fences.has(m)||this.fences.set(m,[]),this.fences.get(m).push(s)}}let n=t.positions,i=x[t.index];for(let s=1;s<=e.meta.count;s++){let o=s*16;if(i<n[o+11]||i>=n[o+15])continue;let r=H(s);if(r[6]==="navigation"||r[0]==="reed")continue;let a=e.forms.get(r[0]);if(!a)continue;let d=this.tree(r)?Math.max(Oi,$e+.23*n[o+4]):a.radius*Math.max(n[o+4],n[o+5])+$e,l=n[o],c=n[o+1];for(let h=Math.floor((c-d)/Be);h<=Math.floor((c+d)/Be);h++)for(let v=Math.floor((l-d)/Be);v<=Math.floor((l+d)/Be);v++){let m=1024*h+v,b=this.occupants.get(m)??[];b.push(s),this.occupants.set(m,b)}}}world;epoch;occupants=new Map;fences=new Map;tree(e){if(["garden-lime","orchard-apple","garden-spruce"].includes(e[0]))return!0;let t=e[6];return t==="tree"||t==="garden"||t==="grove"||t==="avenue"}free(e,t,n){let s=this.epoch.surface.level(e,t);if(s<=.18)return!1;for(let[r,a,d,l,c]of this.fences.get(Pi(e,t))??[])if(an(r-e,a-t,d-e,l-t,$e+c))return!1;let o=this.epoch.positions;for(let r of this.occupants.get(Pi(e,t))??[]){let a=r*16,d=H(r),l=e-o[a],c=t-o[a+1];if(this.tree(d)){if(l*l+c*c<Math.max(n,$e+.23*o[a+4])**2)return!1;continue}let h=this.world.forms.get(d[0]);if(h&&Zs(h,o,a,l,c,s-o[a+2]))return!1}return!0}},to=class{constructor(e,t){this.epochs=t,this.obstacles=Array.from(new Set(t),n=>new eo(e,n))}epochs;obstacles;walkable(e,t,n=0){return this.obstacles.every(i=>i.free(e,t,n))}arrive(e){if(this.walkable(e.x,e.y))return e.tilt=-6,!0;let t=z(e.distance*.4,18,78);for(let n of[Math.min(Oi,t*.12),0])for(let i of[1,.68,1.35,.4]){let s=t*i;for(let o of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let r={...e,heading:e.heading+o};if(ut(r,0,-s),!this.walkable(r.x,r.y,n))continue;let a={...r},d=0;for(;d<s*.54&&(ut(a,0,1.5),!!this.walkable(a.x,a.y,n));)d+=1.5;if(!(d<s*.54))return Object.assign(e,r,{tilt:s>45?-15:-10}),!0}}return this.find(e)?(e.tilt=-4,!0):!1}find(e){if(this.walkable(e.x,e.y))return!0;for(let t=1;t<=180;t+=t<22?1:3){let n=Math.min(96,Math.ceil(t*5));for(let i=0;i<n;i++){let s={...e},o=i*Math.PI*2/n;if(ut(s,t*Math.sin(o),-t*Math.cos(o)),this.walkable(s.x,s.y))return e.x=s.x,e.y=s.y,!0}}return!1}move(e,t,n){let i={...e};ut(i,t,n);let s=Math.ceil(Math.hypot(t,n)/.22);if(!s)return;let o=(i.x-e.x)/s,r=(i.y-e.y)/s,a=(d,l)=>!this.walkable(d,l)||this.epochs.some(({surface:c})=>Math.abs(c.level(e.x,e.y)-c.level(d,l))>.25)?!1:(e.x=d,e.y=l,!0);for(let d=0;d<s&&!(!a(e.x+o,e.y+r)&&!(o&&a(e.x+o,e.y))&&(!r||!a(e.x,e.y+r)));d++);}},Se=f("city"),pe=f("city-map"),Ni=["one","side","curtain"],Fe,he,Xe,B={view:{...Ft},layout:"one",split:50,selected:0,active:"b"},On,ze,nt=0,cn=0,Ui=0,Ot=0,Nn=0,Li=0,ln=!1,dn=!1,fn=!1,ye=!1,Nt,Ut=0;function _e(e="",t,n=!1){clearTimeout(Li);let i=f("city-status");i.hidden=!e,i.toggleAttribute("data-blocking",n),f("city-message").textContent=e;let s=p("city-retry");s.hidden=!t,s.onclick=t??null}function Lt(){fn?_e("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{fn=!1,he?.retry(),_e()}):_e()}function jt(e){ze||!ye||(_e(e),Li=window.setTimeout(Lt,2900))}function no(e){fn=e,!ze&&ye&&Lt()}function qt(){ln=!1,clearTimeout(Ui);let e=p("city-play");e.replaceChildren(L("play")),A(e,"Запустить смену лет")}function Un(){nt=J[ee],sn(B,nt),document.querySelector("dialog[open]")||ht()}function ji(e){e.set("mode","3d"),e.set("camera",Zt(B.view)),B.selected&&e.set("selected",String(B.selected)),B.layout!=="one"?e.set("view",B.layout):e.delete("view"),B.layout==="curtain"&&e.set("split",String(Math.round(B.split*10)/10)),f("city-pins").hidden&&e.set("labels","0")}function hn(){clearTimeout(cn),cn=0,ze&&(ze.abort(),ze=void 0,Se.setAttribute("aria-busy","false"),Lt())}function Ke(){qt(),ye&&(hn(),Nt(),sn(B,J[ee]),nt=J[ee])}function Ln(){ye=!1,On?.abort(),On=void 0,hn(),qt(),Nt(),cancelAnimationFrame(Ot),Ot=0,clearTimeout(Nn),dn=!1,Xe=void 0,he?.dispose(),he=void 0,pe.width=pe.height=1;for(let e of["dates","renderer","view","selected"])delete pe.dataset[e];f("city-pins").replaceChildren(),fn=!1,_e()}function jn(e){for(let t of Se.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))t.inert=!e}function it(e){let t=new URLSearchParams;ji(t),Ln(),jn(!1),Se.setAttribute("aria-busy","false"),_e(e,()=>{Bn(t)},!0)}function io(){Se.hidden||(Ut++,Ln(),k(),Se.hidden=!0,delete _.dataset.city)}function so(){Ke()}function Je(){!ye||Ot||document.hidden||(Ot=requestAnimationFrame(()=>{if(Ot=0,he?.busy())return Je();qi()}))}function qi(){if(!(!ye||!he||!Fe||document.hidden))try{he.draw(B,dn),Ps(B,he),Ns(B,Fe,he,Xi),pe.dataset.renderer="WebGL2",pe.dataset.gardens=he.epochs.map(e=>e.gardens.join(" ")).join(","),pe.dataset.dates=he.epochs.map(e=>x[e.index]).join(","),pe.dataset.view=Zt(B.view),pe.dataset.selected=String(B.selected)}catch{it("Браузер прервал отрисовку карты. Повторите попытку.")}}function un(){ye&&(Re(B.view)||(Xe=void 0),dn=!0,Je(),clearTimeout(Nn),Nn=window.setTimeout(()=>{dn=!1,Je(),document.querySelector("dialog[open]")||ht()},145))}function Bi(e,t=!1){return!Fe||!he?!1:(Xe=new to(Fe,he.epochs),(t?Xe.arrive(B.view):Xe.find(B.view))?(B.view.mode=e,Ct(B.view,Fe.meta),!0):(Xe=void 0,!1))}function oo(e){if(!ye)return;let t=B.view;if(ze||Lt(),e==="map"||t.mode===e)Nt(),nn(t);else if(e==="fly")t.distance=Re(t)?60:z(t.distance*.18,60,300),t.tilt=z(t.tilt,24,55),t.mode=e,jt("Меняйте высоту стрелками справа или клавишами + и −.");else if(Re(t))t.mode=e;else if(Bi(e,!0))jt("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{jt("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}pe.focus({preventScroll:!0}),un()}function ro(e){if(!e||!Fe||!he)return;let t=he.epochs[B.layout==="one"||ee==="a"?0:1];e=tt(e,t.index)??e;let n=e*16,s=(Fe.forms.get(H(e)[0])?.radius??25)*Math.max(...t.positions.subarray(n+4,n+7)),o=pe.clientWidth/Math.max(1,pe.clientHeight)/(B.layout==="side"?2:1);B.view=Ct({x:t.positions[n],y:t.positions[n+1],distance:z(s*3.25/Math.min(1,Math.max(.5,o)),55,1200),heading:-30,tilt:39,mode:"map"},Fe.meta),Xe=void 0}function qn(e={}){return{dates:{...J},layout:B.layout,active:ee,selected:B.selected,...e}}function Bt(e){return qn({dates:{...J,[ee]:e}})}function ao(){if(ln){if(J[ee]===P)return qt();Ui=window.setTimeout(()=>{st(Bt(J[ee]+1))},725)}}async function st(e){let t=he;if(!t)return!1;hn();let n=new AbortController;ze=n;let{dates:i}=e,s=e.layout==="one"?[i[e.active]]:[i.a,i.b],o=t.epochs.length===s.length&&t.epochs.every((r,a)=>r.index===s[a]);Se.setAttribute("aria-busy","true"),ye&&!o&&_e(`Загружаем ${s.map(r=>x[r]).join(" и ")}…`);try{o||await t.prepare(s,n.signal)}catch{if(ze!==n||he!==t)return!1;if(n.abort(),ze=void 0,qt(),Se.setAttribute("aria-busy","false"),!ye)throw new Error("Initial terrain unavailable");return Un(),_e("Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",()=>{st(e)}),!1}if(ze!==n||he!==t)return!1;ze=void 0;try{let r=!ye;Rt(x[i.a],x[i.b],e.active),B={...B,active:e.active,layout:e.layout,selected:e.selected},e.focus?ro(e.selected):o||(Xe=void 0);let a=!1;return Re(B.view)&&!Xe&&!Bi(B.view.mode)&&(Nt(),nn(B.view),a=!0),Se.setAttribute("aria-busy","false"),ye=!0,r&&jn(!0),Lt(),Un(),qi(),ye?(a&&jt("Берег изменился. Камера поднялась над городом."),ao(),!0):!1}catch{return it("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function $t(e,t=!1){if(!ye)return;qt(),hn(),Tt(),nt=z(e,0,P),sn(B,nt);let n=()=>{st(Bt(nt))};t?cn=window.setTimeout(n,90):n()}function $i(e){Ke(),Rt(x[J.a],x[J.b],e),B.active=e,Un()}function Xi(e,t,n){!he||!ye||($i(n),e>=kt&&e<=kt+xi.length&&x[t]===2026?(p("city-places").click(),e===kt?(Dn(),f("winter-notes").open=!0,f("winter-notes").scrollIntoView({block:"start"})):(Dn(gi[e-kt-1][0]),f("winter-selection").querySelector("button").focus({preventScroll:!0}))):e>0&&Fe&&e<=Fe.meta.count?Mt(e,t):(B.selected=0,ht(),Je(),jt("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function co(e,t){if(!(!he||!ye))try{let n=he.pick(e,t);n&&Xi(n.row,n.index,n.side)}catch{it("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function Bn(e){let t=u.city;if(!t)return!1;let n=++Ut;Se.hidden||Ln(),_.dataset.city="true",Se.hidden=!1,Se.setAttribute("aria-busy","true");let i=Ni.find(l=>l===e.get("view"))??(e.has("compare")&&!e.has("mode")?"side":"one"),s=Number(e.get("split")??50),o=Number.isFinite(s)?z(s,0,100):50;B={layout:i,active:ee,split:o,selected:0,view:In(e.get("camera"),t,Fn(pe.clientWidth,pe.clientHeight))};let r=e.get("winter");x[J[ee]]===2026&&!e.has("camera")&&Object.hasOwn(u.december,r)&&(B.view=_n(r,i));let a=e.get("labels")!=="0";S(p("city-names"),a),f("city-pins").hidden=!a,f("city-seam").hidden=!0,f("city-stick").hidden=!0,sn(B,J[ee]),jn(!1),k({save:ji,stop:Ke,choose:$t,inspect:(l,c)=>st({...Bt(c),selected:l})}),_e("Открываем 3D-карту Ярославля…",void 0,!0);let d=new AbortController;On=d;try{if(!pe.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1}))return it("3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."),!1;if(!window.isSecureContext||!crypto.subtle)return it("Откройте атлас через HTTPS, на localhost или из автономного файла."),!1;let l=performance.now(),c=0,h=0,v=R=>{c+=R;let I=Math.floor(c/1e6);n!==Ut||d.signal.aborted||I<=h||performance.now()-l<3500||(h=I,_e(`Загружаем 3D-карту… Получено ${I} МБ`,void 0,!0))},m=Fe??await Fs.load(d.signal,v);if(d.signal.aborted||n!==Ut)return!1;Fe=m,he=new Qs(pe,m,Je,no);let b=Number(e.get("focus")??e.get("selected")),E=Number.isSafeInteger(b)&&b>0&&b<=t.count?b:0;return await st(qn({selected:E,focus:e.has("focus")}))}catch{return n===Ut&&!d.signal.aborted&&(d.abort(),it(u.offline?"Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком.":"Не удалось загрузить 3D-карту. Проверьте подключение и нажмите «Повторить».")),!1}}function lo(e,t){if(g){Ke(),st({...Bt(t),selected:e,focus:!0});return}let n={...J,[ee]:t};Rt(x[n.a],x[n.b],ee),Bn(new URLSearchParams({focus:String(e)}))}function fo(){if(!u.city)return;p("city-guide").onclick=()=>gt("city-help"),p("city-search").onclick=()=>di(),p("city-dates").onclick=oi,p("city-prev").onclick=()=>$t(nt-1),p("city-next").onclick=()=>$t(nt+1),p("city-names").onclick=()=>{let t=f("city-pins");t.hidden=!t.hidden,S(p("city-names"),!t.hidden),ht(),Je()};for(let t of["a","b"])p(`city-${t}`).onclick=()=>{B.layout==="one"?oi():$i(t)};for(let t of Ni)p(`city-${t}`).onclick=()=>{Ke(),st(qn({layout:t}))};let e=y("city-year");e.oninput=()=>$t(e.valueAsNumber,!0),e.onchange=()=>{cn&&$t(e.valueAsNumber)},p("city-play").onclick=()=>{if(ln)return Ke();Ke(),ln=!0;let t=p("city-play");t.replaceChildren(L("pause")),A(t,"Приостановить смену лет"),st(Bt(J[ee]===P?0:J[ee]+1))},Ds(t=>{B.view=t,B.selected=0,un()},t=>{B.split=t,un()}),Nt=Is(pe,{current:()=>he&&ye?{renderer:he,display:B,streets:Xe}:void 0,move:un,travel:oo,exit:so,pick:co}),pe.addEventListener("webglcontextlost",t=>{t.preventDefault(),Se.hidden||it("Графическая память недоступна. После восстановления нажмите «Повторить».")}),pe.addEventListener("webglcontextrestored",()=>{!Se.hidden&&!ye&&it("Графика восстановлена. Сейчас можно открыть карту снова.")}),window.addEventListener("resize",Je),document.addEventListener("visibilitychange",()=>{g&&(document.hidden?Ke():Je())})}function ho(){let e=f("download");e.download="yaroslavl-centre.json.gz",e.href=de("centre.json.gz"),j(f("bibliography"),Object.keys(u.sources));for(let t of document.querySelectorAll("dialog")){let n=t.querySelector(".close");n&&(n.onclick=()=>t.close()),t.addEventListener("click",i=>{if(i.target!==t)return;let s=t.getBoundingClientRect();(i.clientX<s.left||i.clientX>s.right||i.clientY<s.top||i.clientY>s.bottom)&&t.close()})}}var $n=0,Hi=Promise.resolve();async function Vi(e){let t=++$n;g?.stop(),Tt();let n=document.querySelectorAll("dialog[open]");if(n.length&&(Hi=Promise.all(Array.from(n,h=>new Promise(v=>{h.addEventListener("close",()=>v(),{once:!0}),h.close()})))),await Hi,t!==$n)return;let i=new URLSearchParams(e);io();let[s,o]=(i.get("compare")??"1010,2026").split(",").map(Number);Rt(s,o,i.get("active")==="a"?"a":"b");let r=i.get("garden"),a=Number(i.get("year"));if(!i.has("year")&&Object.hasOwn(u.december,i.get("winter"))&&(a=2026),r&&Object.hasOwn(u.landscape,r)){let[h,v]=u.landscape[r];(!x.includes(a)||a<h||a>=v)&&(a=x.find(m=>h<=m&&m<v)),i.set("camera",u.gardenFocus[r].camera.join(","))}x.includes(a)&&Rt(ee==="a"?a:x[J.a],ee==="b"?a:x[J.b],ee);let d=Bn(i);if(e==="roadmap"){gt("city-help");let h=f("roadmap");return h.open=!0,h.querySelector("summary").focus(),h.scrollIntoView(),d}if(!await d||t!==$n)return;let l=i.get("object")??e,c=Object.hasOwn(u.sites,l)?u.sites[l].row:Number(l);Object.hasOwn(u.essays,l)?await Zn(l):Number.isInteger(c)&&c>0&&c<=u.city.count&&await Mt(c,x.includes(a)?Q(a):J[ee],!x.includes(a))}function uo(){bs(),As(),ms(lo),fo(),ho(),window.addEventListener("hashchange",e=>{Vi(new URL(e.newURL).hash.slice(1))}),Vi(location.hash.slice(1))}uo()})();})();
