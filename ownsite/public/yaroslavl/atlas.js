"use strict";(()=>{function Pi(z,R,h){let p=/^(?:profiles|city3d-(?:layout|forms|december|land-\d+|cover-\d+))\.(?:bin|webp)$/.test(z),w=setTimeout(R,p?24e4:3e4),E;return p&&(E=setTimeout(R,6e4)),{received(F){!p||F<=0||(clearTimeout(E),E=setTimeout(R,3e4),h?.(F))},close(){clearTimeout(E),clearTimeout(w)}}}var Ui=new Set(["tilia","birch","alder","willow","apple","garden-lime","orchard-apple","shrub"]);function Ni(z){return Ui.has(z)}function Li(z,R,h){for(let p=1;p*16<z.length;p++){let w=p*16;if(z[w+11]>2026||z[w+15]<=2026)continue;let E=z[w],F=z[w+1];if(E<-300||E>400||F<-150||F>350)continue;let _=R(p)[0];if(!(_!=="auto"&&!Ui.has(_)))for(let[D,j,T,S,v,k]of h){let N=E-D,C=F-j;if(Math.abs(N*T+C*S)<=v&&Math.abs(C*T-N*S)<=k){z[w+11]=z[w+15];break}}}}function Qe(z){if(!z)throw new Error("Invalid December 2026 geometry")}function ji(z){let R=new DataView(z).getUint32(0,!0),h=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(z,4,R)));Qe(h.format==="YDW1"&&h.year===2026);for(let[F,_]of[[h.clearings,6],[h.barriers,5],[h.pools,5]])Qe(F.length>0&&F.every(D=>D.length===_&&D.every(Number.isFinite)));Qe(h.roads.length>0&&h.roads.every(F=>F.length===4&&F.every(Number.isFinite)));let p=4+Math.ceil(R/4)*4;function w(F){Qe(Number.isSafeInteger(F)&&F>=0&&p+F<=z.byteLength);let _=new Uint8Array(z,p,F);return p+=F,_}let E=h.models.map(([F,_,D,j,T])=>{Qe(_>0&&D>0&&D%3===0&&T>0&&[_,D,j,T].every(Number.isInteger));let S=w(_*16),v=w(D*4),k=w(j*20),N=w(T*24),C=new Uint32Array(z,v.byteOffset,D);return Qe(C.every(U=>U<_)),{name:F,vertices:S,indices:v,lights:k,poses:N,count:T}});return Qe(p===z.byteLength),{...h,models:E}}function Bi(z,R,h){let{vertices:p,indices:w}=z.models.find(S=>S.name==="linden"),E=new Float32Array(p.buffer,p.byteOffset,p.length/4),F=new Uint32Array(w.buffer,w.byteOffset,w.length/4),_=new Float32Array(F.length*4),D=new Uint8Array(_.buffer),j=0;for(let S=2;S<E.length;S+=4)j=Math.max(j,E[S]);let T=0;for(let S=0;S<F.length;S+=3){let v=4*F[S],k=4*F[S+1],N=4*F[S+2];if(h){let C=E[k]-E[v],U=E[k+1]-E[v+1],Z=E[k+2]-E[v+2],V=E[N]-E[v],ie=E[N+1]-E[v+1],me=E[N+2]-E[v+2];if(Math.hypot(U*me-Z*ie,Z*V-C*me,C*ie-U*V)<.095)continue}for(let C of[v,k,N]){for(let U=0;U<3;U++)_[T+U]=E[C+U]*R/j;D.set([89,68,61,10],4*(T+3)),T+=4}}return _.subarray(0,T)}var Nt=[-320,-192,768,576],Lt=[-2560,-1728,4608,4608];function Oi(z,R,h,p){let w=p?Nt:Lt,E=p?2:1/3,F=document.createElement("canvas");F.width=w[2]*E,F.height=w[3]*E;let _=F.getContext("2d");_.fillStyle="#000",_.fillRect(0,0,F.width,F.height),_.setTransform(E,0,0,E,-w[0]*E,-w[1]*E),_.globalCompositeOperation="lighter";for(let[j,T,S,v,k]of R){let N=_.createRadialGradient(j,T,0,j,T,S),C=(v&16777215).toString(16).padStart(6,"0");for(let[U,Z]of[[0,1],[.2,.84],[.52,.38],[.8,.072],[1,0]])N.addColorStop(U,"#"+C+Math.round(k*Z*255).toString(16).padStart(2,"0"));_.fillStyle=N,_.fillRect(j-S,T-S,2*S,2*S)}if(p){_.globalCompositeOperation="destination-out";let j={coat:.41,parka:.41,scarf:.41,child:.41,bench:1.55,fir:1.03,hut:3.6,spruce:5,curtain:2.1,orb:1,lamp:.44,wreath:.44,linden:.64,digits:1.42};for(let{name:T,poses:S}of p){let v=j[T];if(!v)continue;let k=new Float32Array(S.buffer,S.byteOffset,S.byteLength/4);for(let N=0;N<k.length;N+=6){let C=k[N+5]*v;_.save(),_.translate(k[N],k[N+1]),_.rotate(T==="digits"?Math.atan2(k[N+4],k[N+3])+Math.PI/2:-.43),T==="digits"?_.scale(3.9,.83):v<1.3&&(_.scale(1.7,.89),_.translate(C*.56,0));let U=C*1.52,Z=_.createRadialGradient(0,0,0,0,0,U);Z.addColorStop(0,"rgba(0,0,0,.68)"),Z.addColorStop(.43,"rgba(0,0,0,.40)"),Z.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=Z,_.fillRect(-U,-U,U*2,U*2),_.restore()}}}let D=h(z,F);return F.width=F.height=1,D}var dn=`
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${Nt[0]}.,${Nt[1]}.))/vec2(${Nt[2]}.,${Nt[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${Lt[0]}.,${Lt[1]}.))/vec2(${Lt[2]}.,${Lt[3]}.);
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
`,Zs=`
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`,eo=`
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`,to=`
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
`,no=`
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
`,io=`
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`,Nn=16711680,ln=class{buffers=[];arrays=[];batches=[];constructor(R,h,{Pipeline:p,header:w,lens:E,air:F,paint:_}){this.gl=R;let D=w+E+Zs;try{this.map=Oi(R,h.pools,_,h.models);let j=new ArrayBuffer(h.roads.length*20),T=new Uint8Array(j),S=new Float32Array(j),v=h.roads.map(([k,N,C,U],Z)=>{S.set([k,N,C+4.4,-8*U],Z*5);let V=Z%9===1;return T.set(V?[184,216,255,190]:[255,192,116,206],Z*20+16),[k,N,18+U*13,V?12641023:16763796,.41*U]});this.roads=Oi(R,v,_),this.roadPoints=this.array(T,this.buffer(new Float32Array([0,0,0,1,0,1])),!0),this.roadCount=h.roads.length,R.bindVertexArray(null),this.solid=new p(R,D+eo,w+E+F+dn+to),this.stars=new p(R,D+no,w+io);for(let k of h.models){let{name:N,count:C,vertices:U,indices:Z,lights:V,poses:ie}=k,me=this.buffer(ie),Re=this.array(U,me,!1);this.buffer(Z,R.ELEMENT_ARRAY_BUFFER);let Ae=V.length?this.array(V,me,!0):null,Fe=new Float32Array(U.buffer,U.byteOffset,U.length/4),ge=0;for(let Se=0;Se<Fe.length;Se+=4)ge=Math.max(ge,Math.hypot(Fe[Se],Fe[Se+1],Fe[Se+2]));this.batches.push({name:N,count:C,radius:ge,instances:me,poses:new Float32Array(ie.buffer,ie.byteOffset,ie.length/4),visible:new Float32Array(C*6),mesh:Re,points:Ae,faces:Z.length/4,bulbs:V.length/20}),R.bindVertexArray(null)}}catch(j){throw this.dispose(),j}}buffer(R,h=this.gl.ARRAY_BUFFER){let p=this.gl,w=p.createBuffer();return Qe(w),this.buffers.push(w),p.bindBuffer(h,w),p.bufferData(h,R,p.STATIC_DRAW),w}array(R,h,p){let w=this.gl,E=w.createVertexArray();Qe(E),this.arrays.push(E),w.bindVertexArray(E),this.buffer(R);let F=(_,D,j,T,S)=>{w.enableVertexAttribArray(_),w.vertexAttribPointer(_,D,j,!1,T,S)};return F(0,3,w.FLOAT,p?20:16,0),F(1,4,w.UNSIGNED_BYTE,p?20:16,p?16:12),p&&F(4,1,w.FLOAT,20,12),w.bindBuffer(w.ARRAY_BUFFER,h),F(2,3,w.FLOAT,24,0),F(3,3,w.FLOAT,24,12),w.vertexAttribDivisor(2,1),w.vertexAttribDivisor(3,1),E}cull(R,h,p){let w=this.gl,E=w.drawingBufferHeight/(2*R.vertical);for(let F of this.batches){let{poses:_,visible:D,radius:j}=F,T=0;for(let S=0;S<_.length;S+=6){let v=(j+1)*_[S+5],k=h(R,_[S],_[S+1],_[S+2],v);!Number.isFinite(k)||v*E/k<(p?2.2:.67)||(D.set(_.subarray(S,S+6),T),T+=6)}F.count=T/6,T&&(w.bindBuffer(w.ARRAY_BUFFER,F.instances),w.bufferSubData(w.ARRAY_BUFFER,0,D,0,T))}}draw(R,h,p,w){let{gl:E,solid:F,stars:_}=this;h||this.cull(R,p,w),F.use(R,[0,0,0],1),F.sampler("lamps",5,this.map),F.sampler("streets",6,this.roads),E.uniform1i(F.at("december"),1),E.uniform1i(F.at("picking"),Number(h));for(let D of this.batches)D.count&&(E.uniform1i(F.at("rink"),+(D.name==="ice")),E.uniform1i(F.at("feature"),Nn),E.bindVertexArray(D.mesh),E.drawElementsInstanced(E.TRIANGLES,D.faces,E.UNSIGNED_INT,0,D.count));if(!h){_.use(R,[0,0,0],1),E.uniform1f(_.at("height"),E.drawingBufferHeight),E.depthMask(!1),E.enable(E.BLEND),E.blendFunc(E.ONE,E.ONE);for(let D of this.batches)D.count&&D.points&&(E.bindVertexArray(D.points),E.drawArraysInstanced(E.POINTS,0,D.bulbs,D.count));R.eye[2]>52&&(E.bindVertexArray(this.roadPoints),E.drawArraysInstanced(E.POINTS,0,this.roadCount,1)),E.disable(E.BLEND),E.depthMask(!0)}E.bindVertexArray(null)}dispose(){let R=this.gl;for(let h of this.arrays)R.deleteVertexArray(h);for(let h of this.buffers)R.deleteBuffer(h);this.map&&R.deleteTexture(this.map),this.roads&&R.deleteTexture(this.roads),this.solid&&R.deleteProgram(this.solid.program),this.stars&&R.deleteProgram(this.stars.program)}};var hn=[628,-492,316,440],st=2,$i=z=>Math.max(0,Math.min(1,z));function Ln([z,R,h,p]){let w=document.createElement("canvas");w.width=h*st,w.height=p*st;let E=w.getContext("2d",{willReadFrequently:!0});return E.setTransform(st,0,0,st,-z*st,-R*st),E.lineJoin=E.lineCap="round",E}function qi(z,R,h){let p=Ln(h);return p.drawImage(z,...R.origin,...R.grid.map(w=>(w-1)*R.cell)),p.getImageData(0,0,p.canvas.width,p.canvas.height).data}function Xi(z,R,h,p,w,E){let[F,_,D,j]=E,T=Ln(E),S=Ln(E),{plan:v,forms:k,meta:N}=z,C=R.positions;function U(ee){T.beginPath();for(let[W,ue]of ee)T.lineTo(W,ue)}let Z={orchard:40,turf:80,lawn:120,yard:160,beds:200};for(let ee of R.gardens)for(let[W,ue]of v.gardens[ee].plots)U(ue),T.fillStyle=Z[W]?`rgb(${Z[W]},0,0)`:"blue",T.fill();for(let ee of R.gardens)for(let[,W,ue]of v.gardens[ee].ways)U(ue),T.globalCompositeOperation="destination-over",T.strokeStyle="lime",T.lineWidth=W+2.6,T.stroke(),T.globalCompositeOperation="source-over",T.strokeStyle="blue",T.lineWidth=W+.5,T.stroke();let V=new Map;for(let ee=1;ee<=N.count;ee++){let W=ee*16;if(h<C[W+11]||h>=C[W+15])continue;let ue=C[W],ke=C[W+1],we=p(ee),fe=we[0],Pe=k.get(fe);if(!Pe||we[6]==="navigation"||fe==="reed")continue;let Y=Pe.radius*Math.max(C[W+4],C[W+5])+6;if(ue+Y<F||ue-Y>F+D||ke+Y<_||ke-Y>_+j)continue;if(["tree","garden","grove","avenue"].includes(we[6])||["garden-lime","orchard-apple","garden-spruce"].includes(fe)){let ce=Math.max(.35,C[W+4]*.24);S.fillStyle="rgba(0,255,0,.62)",S.beginPath(),S.arc(ue,ke,3+ce,0,7),S.fill(),T.fillStyle="blue",T.beginPath(),T.arc(ue,ke,ce,0,7),T.fill();continue}if(!V.has(fe)){let ce=1/0,he=1/0,ye=-1/0,ot=-1/0,De=Pe.data;for(let He=0;He<De.length;He+=4)ce=Math.min(ce,De[He]),he=Math.min(he,De[He+1]),ye=Math.max(ye,De[He]),ot=Math.max(ot,De[He+1]);V.set(fe,[ce,he,ye-ce,ot-he])}let[Oe,Ee,$,Ve]=V.get(fe);if($*C[W+4]>80||Ve*C[W+5]>80){T.save(),T.translate(ue,ke),T.rotate(C[W+3]),T.fillStyle=T.strokeStyle="blue",T.lineWidth=.6;let ce=Pe.data;for(let he=0;he<ce.length;he+=12){T.beginPath();for(let ye=he;ye<he+12;ye+=4)T.lineTo(ce[ye]*C[W+4],ce[ye+1]*C[W+5]);T.closePath(),T.fill(),T.stroke()}T.restore();continue}let Ue=(ce,he,ye)=>{ce.save(),ce.translate(ue,ke),ce.rotate(C[W+3]),ce.fillStyle=ye,ce.fillRect(Oe*C[W+4]-he,Ee*C[W+5]-he,$*C[W+4]+2*he,Ve*C[W+5]+2*he),ce.restore()};T.globalCompositeOperation="destination-over",Ue(T,1.1,"lime"),T.globalCompositeOperation="source-over",Ue(T,.28,"blue");let Ze={"demidov-fire":255,"demidov-works":155,"demidov-remains":82}[fe];Ze&&Ue(S,5,`rgb(${Ze},0,0)`)}let ie=T.canvas.width,me=T.canvas.height,Re=T.getImageData(0,0,ie,me).data,Ae=S.getImageData(0,0,ie,me).data,[Fe,ge]=R.covers.map(ee=>w.get(ee)),Se=ee=>Fe[ee]+(ge[ee]-Fe[ee])*R.blend;return(ee,W)=>{let ue=Math.floor((ee-F)*st),ke=Math.floor((W-_)*st);if(ue<0||ue>=ie||ke<0||ke>=me)return;let we=4*(ue+ke*ie);if(Re[we+2])return;let fe=R.surface.level(ee,W);if(fe<.28)return;let Pe=$i(1-fe/3),Y=Ae[we+1]/255,Oe=Ae[we]/255,Ee=Re[we],$=Re[we+1]/255,Ve=Se(we+1)-Se(we);if(!Ee&&(Ve<4||Se(we)>145))return;let Ue=.5+.24*Math.sin(.63*ee+.26*W+Math.sin(W))+.17*Math.sin(1.43*W-.76*ee)+.09*Math.cos(3*ee+W),ce=Oe?"waste":Ee===120?"lawn":Ee===40||Ee===80?"garden":Ee||$?"yard":Pe>.1?"bank":"meadow",[he,ye,ot]=so[ce],De=ot*(.18+.82*Ue)*(1-.55*Y)*(1-.77*$)*(1-.94*Oe)*(Ee?1:$i(Ve/14));return{type:ce,density:De,wet:Pe,wear:$,shade:Y,disturbed:Oe,low:he,high:ye,patch:Ue}}}var so={meadow:[.2,.7,1],bank:[.38,1.42,.84],yard:[.05,.25,.49],garden:[.12,.34,1],lawn:[.05,.12,1],waste:[.08,.56,.74]};function Vi(z,R,h){let p=Math.imul(z,73856093)^Math.imul(R,19349663)^Math.imul(h,83492791);return p=Math.imul(p^p>>>16,2146121005),p=Math.imul(p^p>>>15,2221713035),((p^p>>>16)>>>0)/4294967296}function oo({grid:z,origin:R,cell:h},p,w,E){let F=(w-R[0])/h,_=(E-R[1])/h,D=Math.floor(F)+z[0]*Math.floor(_),j=F%1,T=_%1,S=v=>Math.max(0,p[D+v]);return S(0)*(1-Math.max(j,T))+S(z[0]+1)*Math.min(j,T)+S(j>T?1:z[0])*Math.abs(j-T)}var ro=`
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
}`,ao=`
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
}`;function co(){let z=document.createElement("canvas");z.width=z.height=64;let R=z.getContext("2d");for(let h=0;h<11;h++){let p=4+h*5.5,w=Vi(h,1,7)*29;R.beginPath(),R.moveTo(20+h*2,64),R.quadraticCurveTo(p,30,p,w),R.quadraticCurveTo(p+3,30,26+h*2,64),R.fill()}return z}var xe=8,fn=class{tiles=new Map;constructor(R,h,p,w,E,F){this.gl=R,this.program=h,this.habitat=w,this.meta=E,this.surface=F,this.mobile=matchMedia("(pointer: coarse)").matches,this.ranges=this.mobile?[8,27]:[12,42],this.card=p(R,co())}tile(R,h){let p=R+","+h;if(this.tiles.has(p))return this.tiles.get(p);let w=this.gl,E=[],F=0,_=this.mobile?8:18;for(let S=0;S<_;S++){for(let v=0;v<xe*xe;v++){let k=R*xe+v%xe,N=h*xe+Math.floor(v/xe),C=ge=>Vi(k,N,S*7+ge),U=k+C(1),Z=N+C(2),V=this.habitat(U,Z);if(!V||C(3)>=V.density)continue;let ie=oo(this.meta,this.surface.values,U,Z);if(ie<.22)continue;let me=V.type==="meadow"||V.type==="bank"||V.type==="waste",Re=C(4),Ae=V.type==="bank"&&Re<.55?7:me&&Re<.018?6:me&&Re<.16?5:Re>.86?4:Math.floor(C(5)*4),Fe=V.low+(V.high-V.low)*(.54*V.patch+.46*C(6));E.push(U,Z,ie-.012,Fe,C(0),Ae,V.wet,V.disturbed)}S===(this.mobile?1:3)&&(F=E.length/8)}let D=w.createVertexArray(),j=w.createBuffer();w.bindVertexArray(D),w.bindBuffer(w.ARRAY_BUFFER,j),w.bufferData(w.ARRAY_BUFFER,new Float32Array(E),w.STATIC_DRAW);for(let S=0;S<2;S++)w.enableVertexAttribArray(S),w.vertexAttribPointer(S,4,w.FLOAT,!1,32,S*16),w.vertexAttribDivisor(S,1);let T={vao:D,buffer:j,middle:F,count:E.length/8,tx:R,ty:h};return this.tiles.set(p,T),T}draw(R,h){let p=this.gl,w=this.program,[E,F]=this.ranges;w.use(R,h.centre,h.span),w.sampler("shade",3,h.shadows.depth),w.sampler("blades",5,this.card),p.uniform1f(w.at("time"),performance.now()*.001),p.uniform2fv(w.at("ranges"),this.ranges);let[_,D]=R.eye,j=(S,v)=>Math.hypot((S+.5)*xe-_,(v+.5)*xe-D);for(let[S,v]of this.tiles)j(v.tx,v.ty)>F+18&&this.drop(S,v);let T=!1;for(let S=Math.floor((_-F)/xe);S<=Math.floor((_+F)/xe);S++)for(let v=Math.floor((D-F)/xe);v<=Math.floor((D+F)/xe);v++){let k=j(S,v);if(k>F+6)continue;let N=(S+.5)*xe-_,C=(v+.5)*xe-D,U=Math.abs(N*R.right[0]+C*R.right[1]),Z=N*R.forward[0]+C*R.forward[1];if(Math.abs(R.forward[2])<.5&&U>R.horizontal*(Z+12)+7)continue;let V=this.tile(S,v);V.count&&(p.bindVertexArray(V.vao),k<E+6&&(p.uniform1i(w.at("card"),0),p.drawArraysInstanced(p.TRIANGLES,0,this.mobile?108:180,V.count),T=!0),k>E*.68-6&&V.middle&&(p.uniform1i(w.at("card"),1),p.drawArraysInstanced(p.TRIANGLES,0,6,V.middle)))}return p.bindVertexArray(null),T}drop(R,h){this.gl.deleteBuffer(h.buffer),this.gl.deleteVertexArray(h.vao),this.tiles.delete(R)}dispose(){for(let[R,h]of this.tiles)this.drop(R,h);this.gl.deleteTexture(this.card),this.gl.deleteProgram(this.program.program)}};function Hi(z,R,h,p,w){return new z(R,h+p+w+ro,h+ao)}(()=>{var z;function R(e){z=e}function h(e){let t=document.getElementById(e);if(!t)throw new Error(`Missing element ${e}`);return t}var p=e=>h(e),w=e=>h(e),E=e=>h(e),F=e=>h(e),_=document.documentElement,D=(e,t,n)=>Math.max(t,Math.min(e,n)),j=e=>e.toLocaleString("ru-RU",{maximumFractionDigits:1}),T=(e,t)=>e.setAttribute("aria-pressed",String(t)),S=(e,t)=>{e.setAttribute("aria-label",t),e.title=t},v=JSON.parse(h("edition").textContent??""),k=v.calendar,N=k.length-1;function C(e,t,n){let i=document.createElement(e);return t!==void 0&&(i.textContent=t),n&&(i.className=n),i}function U(e){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("aria-hidden","true");let n=document.createElementNS(t.namespaceURI,"use");return n.setAttribute("href",`#i-${e}`),t.append(n),t}function Z(e,t,n){let i=C("a",t);i.href=n,i.target="_blank",i.rel="noopener noreferrer",e.append(i)}function V(e,t){e.replaceChildren();for(let n of new Set(t)){let[i,s]=v.sources[n];Z(e,i,s)}}function ie(e){let t=0;for(let n=1;n<k.length;n++)Math.abs(k[n]-e)<Math.abs(k[t]-e)&&(t=n);return t}function me(e,t){e.max=String(N),e.value=String(t),e.setAttribute("aria-valuetext",`${String(k[t])} год`),e.style.setProperty("--fill",`${100*t/N}%`)}function Re(e,t){return`data:${t};base64,${h(`asset-${e}`).textContent}`}function Ae(e){if(!Object.hasOwn(v.assets,e))throw new Error("Unknown asset");return v.offline?Re(e,e.endsWith(".webp")?"image/webp":e.endsWith(".jpg")?"image/jpeg":"application/gzip"):`${v.path+e}?v=${v.assets[e].slice(0,16)}`}var Fe=e=>Ae(`model-${e}.webp`);function ge(e){let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n.buffer}var Se=1024*1024;function ee(e){if(!e)throw new Error("Damaged or missing asset")}async function W(e,t,n,i){let s=e.getReader(),r=[],o=0;try{for(;;){n.throwIfAborted();let{value:c,done:l}=await s.read();if(l)break;o+=c.byteLength,ee(o<=t),i?.(c.byteLength),r.push(c)}}finally{await s.cancel()}let a=new Uint8Array(o),d=0;for(let c of r)a.set(c,d),d+=c.byteLength;return a.buffer}async function ue(e,t,n){t.throwIfAborted(),ee(Object.hasOwn(v.assets,e));let i=8*Se,s;if(v.offline){let a=h(`asset-${e}`).textContent;ee(a&&a.length<=i*4/3),s=ge(a)}else{let a=await fetch(Ae(e),{signal:t});ee(a.ok&&a.body),s=await W(a.body,i,t,n)}let r=await crypto.subtle.digest("SHA-256",s);if(ee(Array.from(new Uint8Array(r),a=>a.toString(16).padStart(2,"0")).join("")===v.assets[e]),t.throwIfAborted(),e.endsWith(".webp"))return s;let o=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return W(o,20*Se,t)}async function ke(e,t,n,i){n?.throwIfAborted();let s=new AbortController,r=()=>s.abort();n?.addEventListener("abort",r,{once:!0});let o=Pi(t&&!v.offline?e:"",r,i);try{if(t)return await ue(e,s.signal,o.received);let a;if(v.offline)a=new Blob([ge(h(`asset-${e}`).textContent??"")]).stream();else{let d=await fetch(Ae(e),{signal:s.signal});if(!d.ok||!d.body)throw new Error("Unavailable resource");a=d.body}return await new Response(a.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}finally{o.close(),n?.removeEventListener("abort",r)}}function we(e,t){return ke(e,!0,t)}function fe(e,t,n){let i=e==="profiles.bin"||/^(city3d-|mesh-|houses-)/.test(e),s=!!(v.city&&i&&crypto.subtle);return ke(e,s,t,n)}async function Pe(e){let t=await fe(e);return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t))}var Y,Oe;function Ee(){return Oe||(Oe=Pe("profiles.bin").then(e=>{if(e.objects.length!==v.count+1)throw new Error("Inconsistent index");for(let[t,n]of Object.entries(v.sites))if(e.objects[n.row]?.[0]!==t)throw new Error("Inconsistent object");for(let[t,n]of Object.entries(e.redirects))if(!e.objects[Number(t)]||!e.objects[n]||e.redirects[n])throw new Error("Inconsistent replacement");return Y=e,e}).catch(e=>{throw Oe=void 0,e})),Oe}function $(e){let t=Y.objects[e];if(!t)throw new Error("Unknown object");return t}function Ve(e){let t=$(e)[7];return t?Y.groups[t]:[e]}function Ue(e,t){let n=$(e),i=Y.gaps[e];return n[1]<=t&&t<n[2]&&!(i&&i[0]<=t&&t<i[1])}function Ze(e,t){if(!e)return;let n=k[t];return Ve(Y.redirects[e]??e).find(i=>Ue(i,n))}function ce(e,t){if(!v.city||v.count+e.length!==v.city.count)throw new Error("Unregistered city extension");if(Y.objects.length!==v.city.count+1){if(Y.objects.length!==v.count+1||Object.keys(t).some(n=>Object.hasOwn(Y.houses,n)))throw new Error("Conflicting city extension");Y={...Y,objects:Y.objects.concat(e),houses:{...Y.houses,...t}}}}function he(e){let t=new DataView(e);if(t.byteLength<32||t.getUint32(0,!0)!==827474265)throw new Error("Model header");let n=t.getUint32(4,!0),i=[8,12,16].map(d=>t.getFloat32(d,!0)),s=[20,24,28].map(d=>t.getFloat32(d,!0));if(![...i,...s].every(Number.isFinite)||Math.min(...s)<=0)throw new Error("Model dimensions");let r=(e.byteLength-32-8*n)/6;if(r<=0||r>12e5||r%3!==0||n<1||n>256)throw new Error("Model size");let o=[],a=32;for(let d=0;d<n;d++){let c=t.getUint32(a,!0);if(c===0||c%3!==0||a+8+c*6>e.byteLength)throw new Error("Material size");let l=t.getUint32(a+4,!0);o.push({rgbm:l,points:new Uint16Array(e,a+8,c*3)}),a+=8+c*6}if(a!==e.byteLength)throw new Error("Model length");return{count:r,origin:i,size:s,parts:o}}function ye(e,t){let{count:n,size:i,parts:s}=he(e),r=Math.max(...i),o=new Float32Array(7*(n+6)),a=0;for(let{rgbm:d,points:c}of s)for(let l=0;l<c.length;l+=3){for(let f=0;f<3;f++)o[a++]=(c[l+f]/32767.5-1)*i[f]/r;for(let f=0;f<4;f++)o[a++]=(d>>>f*8&255)/255}for(let[d,c]of[[-5,-5],[5,-5],[5,5],[5,5],[-5,5],[-5,-5]])o.set([d,c,-i[2]/r-.002,0,0,0,-1],a),a+=7;return{vertices:o,count:n,angle:t}}async function ot(e){if(Object.hasOwn(Y.houses,e)){let n=Y.houses[e][9],i=await Pe(typeof n=="number"?`houses-${n}.bin`:n);if(!Object.hasOwn(i,e))throw new Error("Model missing from pack");return ye(ge(i[e]),-25)}let t=await fe(`mesh-${e}.bin`);return ye(t,v.models[e].view)}function De(e){return[Math.sin(e.yaw),Math.cos(e.yaw),Math.sin(e.pitch),Math.cos(e.pitch)]}function He(e,t,n,i){let[s,r,o,a]=De(i),d=e.vertices,c=1/0,l=-1/0,f=-1/0,y=1/0;for(let m=0;m<e.count*7;m+=7){let g=d[m],x=d[m+1],M=d[m+2],I=r*g-s*x,A=(s*g+r*x)*o+M*a;c=Math.min(c,I),l=Math.max(l,I),f=Math.max(f,A),y=Math.min(y,A)}let u=Math.min(.81*t/Math.max(.3,l-c),.78*n/Math.max(.38,f-y))*i.zoom;return[2*u/t,2*u/n,-(c+l)*u/t,-(y+f)*u/n]}var Gi=`#version 300 es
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
}`,Yi=`#version 300 es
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
}`;function Ki(e,t){function n(l){let f=t.createProgram();if(!f)throw new Error("Program");for(let[y,u]of[[t.VERTEX_SHADER,Gi],[t.FRAGMENT_SHADER,l]]){let m=t.createShader(y);if(!m)throw new Error("Shader");if(t.shaderSource(m,u),t.compileShader(m),!t.getShaderParameter(m,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(m)??"Shader");t.attachShader(f,m),t.deleteShader(m)}if(t.linkProgram(f),!t.getProgramParameter(f,t.LINK_STATUS))throw new Error("Could not link shaders");return{prog:f,basis:t.getUniformLocation(f,"basis"),scale:t.getUniformLocation(f,"scale"),pass:t.getUniformLocation(f,"shadowPass")}}let i=n(`#version 300 es
precision highp float;
void main(){}`),s=n(Yi),r=t.createFramebuffer(),o=t.createTexture(),a=t.createBuffer();if(!r||!o||!a)throw new Error("Graphics allocation");let d=Math.min(1536,t.getParameter(t.MAX_TEXTURE_SIZE));t.bindTexture(t.TEXTURE_2D,o),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,d,d,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null);for(let l of[t.TEXTURE_MAG_FILTER,t.TEXTURE_MIN_FILTER])t.texParameteri(t.TEXTURE_2D,l,t.LINEAR);for(let l of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,l,t.CLAMP_TO_EDGE);if(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.bindFramebuffer(t.FRAMEBUFFER,r),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,o,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Shadow buffer");t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.bindBuffer(t.ARRAY_BUFFER,a);for(let[l,f,y]of[[0,3,0],[1,4,12]])t.enableVertexAttribArray(l),t.vertexAttribPointer(l,f,t.FLOAT,!1,28,y);let c;return{kind:"webgl2",upload(l){c=l,t.bufferData(t.ARRAY_BUFFER,l.vertices,t.STATIC_DRAW)},render(l){let{width:f,height:y}=e,u=De(l);t.bindTexture(t.TEXTURE_2D,null),t.useProgram(i.prog),t.uniform1i(i.pass,1),t.uniform4fv(i.basis,u),t.bindFramebuffer(t.FRAMEBUFFER,r),t.viewport(0,0,d,d),t.clear(t.DEPTH_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,c.count),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,o),t.useProgram(s.prog),t.uniform1i(s.pass,0),t.uniform4fv(s.basis,u),t.uniform4fv(s.scale,He(c,f,y,l)),t.viewport(0,0,f,y),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);let m=l.pitch>0?c.count+6:c.count;t.drawArrays(t.TRIANGLES,0,m)}}}function jn(e){let t=e.getContext("2d");if(!t)throw new Error("Missing renderer");let n,i;return{kind:"canvas2d",upload(s){n=s,i=new Float32Array(3*s.count)},render(s){let[r,o,a,d]=De(s),{width:c,height:l}=e,f=t.createImageData(c,l),y=new Float32Array(c*l).fill(1/0),[u,m,g,x]=He(n,c,l,s),M=n.vertices,I=i;for(let A=0,P=0;A<n.count*7;A+=7,P+=3){let X=r*M[A]+o*M[A+1];I[P]=(1+g+u*(o*M[A]-r*M[A+1]))*.5*c,I[P+1]=(1-x-m*(a*X+d*M[A+2]))*.5*l,I[P+2]=d*X-a*M[A+2]}for(let A=0,P=3;A<I.length;A+=9,P+=21){let X=I[A],J=I[A+1],se=I[A+2],te=I[A+3]-X,be=I[A+4]-J,ne=I[A+5]-se,b=I[A+6]-X,O=I[A+7]-J,L=I[A+8]-se,G=te*O-be*b;if(Math.abs(G)<.01)continue;let oe=Math.max(0,Math.floor(Math.min(X,I[A+3],I[A+6]))),H=Math.min(c-1,Math.ceil(Math.max(X,I[A+3],I[A+6]))),re=Math.max(0,Math.floor(Math.min(J,I[A+4],I[A+7]))),ae=Math.min(l-1,Math.ceil(Math.max(J,I[A+4],I[A+7]))),ve=(ne*O-be*L)/G*u*c/2,Je=(te*L-ne*b)/G*m*l/2,yt=255*(.66+.48*Math.max(0,(.59*ve+.61*Je+.53)/Math.sqrt(ve*ve+Je*Je+1))),an=M[P]*yt,ft=M[P+1]*yt,ht=M[P+2]*yt;for(let it=re;it<=ae;it++)for(let ut=oe;ut<=H;ut++){let Ii=ut+.5-X,_i=it+.5-J,cn=(Ii*O-_i*b)/G;if(cn<0||cn>1)continue;let Un=(te*_i-be*Ii)/G;if(Un<0||Un+cn>1)continue;let bt=c*it+ut,zi=se+ne*cn+L*Un;y[bt]<=zi||(y[bt]=zi,f.data[4*bt]=an,f.data[4*bt+1]=ft,f.data[4*bt+2]=ht,f.data[4*bt+3]=255)}}t.putImageData(f,0,0)}}}var Ji=class{surface=h("model");engine;mesh;view={yaw:0,pitch:.35,zoom:1};key="";revision=0;scheduled=0;pointers=new Map;contextView=!1;container=h("viewer");spin=h("spin");preview=E("still");chooser=h("viewer-choice");constructor(){p("closer").onclick=()=>this.scale(1.17),p("farther").onclick=()=>this.scale(1/1.17),p("initial").onclick=()=>this.reset(),p("rotate").onclick=()=>{!this.mesh&&this.failed?(this.contextView=!1,this.set(this.key)):this.show(!1)},p("district").onclick=()=>this.show(!0),p("places").onclick=()=>this.show(!0),h("place-note").textContent=v.places.caption,p("screen").onclick=()=>this.expand(!this.expanded()),new ResizeObserver(()=>this.requestDraw()).observe(h("model-area")),this.bind()}bind(){let e=this.surface;e.onpointerdown=t=>{t.button===0&&(e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}))},e.onpointermove=t=>{let n=this.pointers.get(t.pointerId);if(!n)return;let i={x:t.clientX,y:t.clientY};if(this.pointers.size===1)this.view.yaw+=(i.x-n.x)*.011,this.view.pitch=D(this.view.pitch+(i.y-n.y)*.009,-.18,1.53),this.requestDraw();else{let s=[...this.pointers.values()].find(r=>r!==n);s&&this.scale(Math.hypot(i.x-s.x,i.y-s.y)/Math.max(1,Math.hypot(n.x-s.x,n.y-s.y)))}this.pointers.set(t.pointerId,i)},e.onpointercancel=e.onpointerup=e.onlostpointercapture=t=>{this.pointers.delete(t.pointerId)},e.onwheel=t=>{t.preventDefault(),this.scale(Math.exp(-D(t.deltaY,-150,150)*.002))},e.onkeydown=t=>{if(t.key==="ArrowLeft")this.view.yaw-=.22;else if(t.key==="ArrowRight")this.view.yaw+=.22;else if(t.key==="ArrowDown")this.view.pitch=D(this.view.pitch+.14,-.18,1.53);else if(t.key==="ArrowUp")this.view.pitch=D(this.view.pitch-.14,-.18,1.53);else if(t.key==="+"||t.key==="=")this.scale(1.17);else if(t.key==="-")this.scale(1/1.17);else if(t.key==="Home")this.reset();else return;t.preventDefault(),this.requestDraw()},e.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.fallback(),this.requestDraw()},{once:!0})}fallback(){let e=this.surface.cloneNode(!1);this.surface.replaceWith(e),this.surface=e,this.bind(),this.engine=jn(this.surface),this.surface.dataset.renderer=this.engine.kind,this.mesh&&this.engine.upload(this.mesh)}init(){if(this.engine)return this.engine;let e=this.surface.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(e)try{this.engine=Ki(this.surface,e)}catch{this.fallback()}else this.engine=jn(this.surface);if(!this.engine)throw new Error("No 3D context");return this.surface.dataset.renderer=this.engine.kind,this.engine}reset(){this.view={yaw:(this.mesh?.angle??0)*Math.PI/180,pitch:.37,zoom:1},this.requestDraw()}scale(e){this.view.zoom=D(this.view.zoom*e,.48,4.2),this.requestDraw()}requestDraw(){this.scheduled||!this.mesh||this.contextView||(this.scheduled=requestAnimationFrame(()=>{if(this.scheduled=0,this.contextView||!this.mesh||!this.engine||!this.surface.clientWidth)return;let e=this.surface,t=this.engine.kind==="webgl2"?28e5:134e4,n=Math.min(2,Math.max(window.devicePixelRatio||1,this.pointers.size?1:2),Math.sqrt(t/(e.clientWidth*e.clientHeight))),i=Math.round(e.clientWidth*n),s=Math.round(e.clientHeight*n);e.width!==i&&(e.width=i),e.height!==s&&(e.height=s),this.engine.render(this.view),e.dataset.angle=this.view.yaw.toFixed(5),e.dataset.zoom=this.view.zoom.toFixed(3)}))}show(e){this.contextView=e;let t=e||!this.mesh;this.surface.hidden=t,h("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden",t),this.preview.hidden=!t;let n=e&&v.places.entries.includes(this.key);this.container.classList.toggle("places",n),h("place-note").hidden=!n,n?(this.preview.src=Ae("landmarks.webp"),this.preview.alt=v.places.alt,this.spin.textContent=""):e?(this.preview.src=Ae(`city-${this.key}.webp`),this.preview.alt="Вид в городской застройке",this.spin.textContent=`${String(v.districts[this.key])} год`):(t&&(this.preview.alt="Модель на нейтральном фоне",v.models[this.key]?this.preview.src=Fe(this.key):this.preview.hidden=!0),this.spin.textContent=this.mesh?"Потяните, чтобы повернуть":"Загружаем модель…",this.requestDraw()),T(p("district"),e&&!n),T(p("places"),n),T(p("rotate"),!e)}failed=!1;async set(e){let t=++this.revision;this.key=e,this.mesh=void 0;let n=Object.hasOwn(v.districts,e),i=v.places.entries.includes(e);this.failed=!1,p("district").hidden=!n,p("places").hidden=!i,this.chooser.hidden=!n&&!i,this.preview.onerror=()=>{t===this.revision&&!this.preview.hidden&&(this.spin.textContent="Не удалось загрузить вид")},this.show(n&&this.contextView&&!this.container.classList.contains("places"));try{let s=await ot(e);if(this.revision!==t)return;this.init().upload(s),this.mesh=s,this.surface.dataset.key=e,this.reset(),this.show(this.contextView)}catch{this.revision===t&&(this.failed=!0,this.contextView||(this.spin.textContent="Поворот недоступен. Повторите попытку."),this.chooser.hidden=!1)}}expanded(){return this.container.classList.contains("wide")}expand(e){this.container.classList.toggle("wide",e);for(let t of F("story").querySelectorAll(".top, .story-track, .locator, #story-text"))t.inert=e;S(p("screen"),e?"Свернуть модель":"Развернуть модель"),p("screen").replaceChildren(U(e?"close":"expand")),e&&p("screen").focus(),this.requestDraw()}close(){this.revision++,this.contextView=!1,this.pointers.clear(),this.mesh=void 0,this.expand(!1)}},Ne=0,Le=-1,We=0,jt=0,pt="",gt=new Ji,Ie=F("story"),rt=w("history"),wt=0;function Bn(e){let t=k.findIndex(i=>i>=e[1]&&i<e[2]),n=t;if(t>=0)for(;n<N&&k[n+1]<e[2];)n++;return[t,n]}function un(e,t){let[n,i]=Bn(e);return n<0?t:D(t,n,i)}function pn(){let e=Gn();if(pt)e.set("object",pt);else if(Ne){let t=$(Ne)[0];e.set("object",v.sites[t]?t:String(Ne)),e.set("year",String(k[Le]))}return e}function $n(e){let t=h("related"),n=h("related-links");t.hidden=e.length===0,n.replaceChildren();for(let i of e){let s=C("button",v.models[i].name);s.dataset.target=i,s.append(U("right")),s.onclick=()=>{qn(i)},n.append(s)}}function qn(e,t=K[Q]){return Object.hasOwn(v.essays,e)?Vn(e):xt(v.sites[e].row,t,!0)}function Xn(){F("directory").open&&F("directory").close(),h("share-state").replaceChildren(),p("share").hidden=v.offline,S(p("share"),"Скопировать ссылку"),vt("story"),h("notes").scrollTop=0,h("story-body").scrollTop=0}async function Vn(e){let t=v.essays[e],n=At();z?.stop();try{if(await Ee(),ct!==n)return;++We,clearTimeout(wt),Ne=0,jt=0,Le=-1,pt=e,Ie.classList.add("essay"),p("city-focus").hidden=!0,h("story-type").textContent=t.category,h("story-title").textContent=v.models[e].name,h("duration").textContent="Иллюстрация вне карты",h("fact").textContent=t.lead,h("dimensions").textContent="",h("approximation").textContent=t.note,h("phases").hidden=!0,h("phases").replaceChildren();let i=h("essay-text");i.replaceChildren(),i.hidden=!1;for(let[s,r]of t.sections)i.append(C("h3",s),C("p",r));$n(t.related),h("accuracy").open=!0,V(h("references"),[...t.sections.flatMap(([,,s])=>s),...v.places.entries.includes(e)?v.places.references:[]]),Xn(),lt(pn()),gt.set(e)}catch{if(ct!==n)return;F("directory").open?h("count").textContent=mt:Wn(mt)}}function Hn(e){pt="",p("city-focus").hidden=!v.city,Ie.classList.remove("essay"),h("essay-text").hidden=!0,h("essay-text").replaceChildren();let t=$(e),n=t[0],i=v.models[n],[s,r,o]=is(t),a=v.sites[n]?"Архитектура и памятники":t[6]==="survey"?"По контуру карты":v.landscape[t[6]]?.[2]??vn[t[6]][0];h("story-type").textContent=`${a} · № ${e}`,h("story-title").textContent=Et(t),$n(v.related[n]??[]),h("fact").textContent=s,h("approximation").textContent=r,h("duration").textContent=`В модели ${Qn(t)}`,h("dimensions").textContent=i?`Габариты модели ${i.size.map(j).join(" × ")} м.`:"";let d=h("references");if(V(d,o),t[8]){let g={n:"node",r:"relation",w:"way"}[t[8][0]];g&&Z(d,`Место на OpenStreetMap · ${t[8]}`,`https://www.openstreetmap.org/${g}/${t[8].slice(1)}`)}let c=h("phases");c.replaceChildren();let l=Ve(e);if(c.hidden=l.length<2,!c.hidden)for(let g of l){let x=$(g),M=C("button",String(x[1]));S(M,`${Et(x)} · ${x[1]}`),T(M,e===g),M.onclick=()=>{xt(g,ie(x[1]),!0)},c.append(M)}let f=p("first"),y=p("last"),[u,m]=Bn(t);f.hidden=u<0,y.hidden=m<0||m===u,f.hidden||(f.textContent=`Первый · ${k[u]}`),y.hidden||(y.textContent=`Последний · ${k[m]}`),f.onclick=()=>{at(u)},y.onclick=()=>{at(m)},jt=e,gt.set(n)}function mn(e){me(rt,e),p("prior").disabled=e<=0,p("following").disabled=e>=N}async function at(e,t=Ne){if(!t||!Ie.open)return;clearTimeout(wt);let n=++We,i=D(e,0,N),s=k[i];mn(i);let r=Ze(t,i),o=r??t;p("city-focus").disabled=!0,h("visibility").textContent=`Карта ${s} года…`;try{let a=await z.inspect(o,i);if(n!==We||!Ie.open)return;if(!a)throw new Error("Cannot display this date");p("city-focus").disabled=!1;let d=un($(o),i);if(h("city-focus-label").textContent=d===i?"Показать на 3D-карте":`Показать на 3D-карте · ${k[d]} год`,jt!==o&&Hn(o),Ne=o,Le=i,S(p("share"),"Скопировать ссылку"),h("share-state").textContent="",lt(pn()),r)h("visibility").textContent=`${s} год · объект на 3D-карте`;else{let c=Ve(o),l=s<$(c[0])[1],f=s>=$(c[c.length-1])[2];h("visibility").textContent=l?`В ${s} году объекта ещё нет.`:f?`В ${s} году этого объекта уже нет.`:`В ${s} году на этом месте перерыв между постройками.`}}catch{if(n!==We)return;h("visibility").textContent=mt,Le>=0&&mn(Le),p("city-focus").disabled=Le<0}}async function xt(e,t,n=!1){let i=At();z?.stop();try{if(await Ee(),ct!==i)return;e=Y.redirects[e]??e;let s=$(e),r=t;if(r<0&&(r=K[Q]),n&&(r=un(s,r)),ct!==i)return;(!Ie.open||pt)&&(Ne=e,Le=r,Hn(e)),Xn(),await at(r,e)}catch{if(ct!==i)return;F("directory").open?h("count").textContent=mt:Wn(mt)}}function Qi(e){p("city-focus").onclick=()=>{if(!Ne||Le<0)return;let t=Ne,n=un($(t),Le);Ie.addEventListener("close",()=>e(t,n),{once:!0}),Ie.close()},Ie.addEventListener("cancel",t=>{gt.expanded()&&(t.preventDefault(),gt.expand(!1))}),Ie.addEventListener("close",()=>{Ie.open||(z?.stop(),We++,At(),clearTimeout(wt),gt.close(),pt="",Ie.classList.remove("essay"),Ne=0,jt=0,Le=-1,lt())}),rt.oninput=()=>{let t=rt.valueAsNumber;We++,z?.stop(),p("city-focus").disabled=!0,mn(t),h("visibility").textContent=`Год ${k[t]}`,clearTimeout(wt),wt=window.setTimeout(()=>{at(t)},90)},rt.onchange=()=>{at(rt.valueAsNumber)},p("prior").onclick=()=>{at(rt.valueAsNumber-1)},p("following").onclick=()=>{at(rt.valueAsNumber+1)},p("share").onclick=async()=>{let t=We,n=pn(),i=location.origin+location.pathname+"#"+n.toString().replaceAll("%2C",",");try{if(await navigator.clipboard.writeText(i),t!==We)return;h("share-state").textContent="Ссылка на этот объект скопирована.",S(p("share"),"Ссылка скопирована")}catch{if(t!==We)return;let s=h("share-state"),r=C("input");r.value=i,r.readOnly=!0,r.setAttribute("aria-label","Ссылка на объект"),s.replaceChildren(r),r.focus(),r.select()}}}var K={a:0,b:N},Q="b",ct=0;function At(){return++ct}function kt(e,t,n){k.includes(e)&&k.includes(t)&&(K.a=ie(e),K.b=ie(t)),Q=n}var mt="Не удалось загрузить данные. Попробуйте ещё раз.";function vt(e){z?.stop(),ct++;let t=F(e);t.open||t.showModal()}function Wn(e){ze(e)}function Gn(){let e=k[K.a],t=k[K.b],n=new URLSearchParams;return n.set("compare",`${e},${t}`),Q==="a"&&n.set("active","a"),z?.save(n),n}function lt(e=Gn()){let t=`#${e.toString().replaceAll("%2C",",")}`;!v.offline&&location.hash!==t&&history.replaceState(null,"",t)}function Yn(e){let t=v.timeline[0];for(let n of v.timeline){if(n[0]>e)break;t=n}return t}function Kn(e){return z.choose(D(e,0,N))}function Jn(){h("dates-side").textContent=`3D-карта · ${k[K[Q]]}`;let e=w("jump");e.value=String(k[K[Q]]),h("nearest").textContent="Для промежуточного года откроется ближайшая доступная дата.";let t=h("event-list");t.replaceChildren();let n;for(let[i,s]of v.timeline){let r=C("button");r.append(C("b",String(i)),C("span",s)),r.onclick=()=>{F("events").close(),Kn(ie(i))},i<=k[K[Q]]&&(n=r),t.append(r)}n?.setAttribute("aria-current","true"),vt("events"),h("events").querySelector(".dialog-body")?.scrollTo(0,0)}function Zi(){w("jump").oninput=()=>{let e=w("jump").valueAsNumber;h("nearest").textContent=Number.isFinite(e)&&e>=1010&&e<=2026?`Откроется карта ${k[ie(e)]} года.`:"Выберите год с 1010 по 2026."},h("go").onsubmit=e=>{e.preventDefault();let t=ie(w("jump").valueAsNumber);F("events").close(),Kn(t)}}var vn={posad:["Двор в Земляном городе","Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",["wall","streets"]],fort:["Двор в Рубленом городе","Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",["fort","plan18"]],pioneer:["Ранний двор","Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",["fort"]],regular:["Городской квартал","С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",["unesco","central","plan11"]],court:["Княжеский двор","В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",["fort"]],wooden:["Деревянный храм","В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",["fort","wall","list"]],defence:["Городские укрепления","Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",["fort","wall","streets"]],cloister:["Спасский монастырь","Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",["museum","plan18"]],sloboda:["Слобода","Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",["plan18","oldplans"]],navigation:["Судоходство","Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",["kot","gorky","plan11"]],road:["На улице","С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",["bridge","city"]],lyceum:["Демидовский лицей","Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",["lyceum","fire","strelkapark"]],tree:["Дерево на карте","Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",["osm"]],avenue:["Аллейная посадка","Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",["volga","wall"]],garden:["Сад в квартале","Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",["volga","strelkapark"]],grove:["Растительность","В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",["city","kot"]],site:["Парк на Стрелке","Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",["strelkapark","osm"]]},Et=e=>Y.houses[e[0]]?.[0]??(e[6]==="lyceum"?"Демидовский лицей":v.models[e[0]]?.name??"Объект"),Qn=e=>e[2]>2026?`с ${e[1]} года`:`${e[1]}–${e[2]-1}`,yn=e=>e.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll(/[^a-zа-я0-9]+/g," ").trim(),es=new Map([["мосты","мост"],["мостов","мост"],["древние","ранние"],["древних","ранние"],["волковского","волковский"],["волковским","волковский"],["театра","театр"],["театром","театр"],["капища","капищ"],["капище","капищ"],["языческих","языческие"],["богов","боги"]]),Zn={elijah:"Илья Пророк Ильинская",rubleny:"Никола Рубленый",veles:"Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",kyiv:"язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",floodway:"мост арка каменная дамба пойма Которосль полая вода Емельян Орлов","frol-wood":"ранние мосты","moscow-road":"ранние мосты","semyon-bridge":"ранние мосты Семёновский мост","vlas-turn":"ранние мосты","uglich-bridge":"ранние мосты Угличский мост",spas:"Спас на Городу",vlas:"Знаменская",strelka:"Стрелка тысячелетие",michael:"Михаил Архангел","all-saints":"Всехсвятская",barbara:"Варваринская",chrysostom:"Златоустовская","river-clock":"вокзал часы",airliner:"самолет СССР 42398 Ту104 Ту 104",damansky:"Даманский парк","island-bridge":"Даманский парк Подзеленье"},ts={theatre:"Театр Волкова Волковский театр Фёдор Волков площадь",crossing:"мост через Которосль Московская дорога переправа",frol:"Фроловский мост Медведицкий овраг","vlas-moat":"Власьевский мост Знаменская башня","vlas-gate":"Власьевские ворота Знаменская башня","vlas-parish":"Власьевский приход Власьевская церковь","volga-descent":"Волжский мост спуск набережная Волга","semyon-gate":"Семёновские ворота башня Красная площадь",transfiguration:"Спасо-Преображенский собор монастырь",assumption:"Успенский собор",kazan:"Казанский монастырь",sign:"Знаменская церковь часовня",tikhon:"Ильинско-Тихоновская церковь Илья на Стрелке"};function ns(){let e=new Map;return Y.objects.forEach((t,n)=>{!t||!Object.hasOwn(v.landscape,t[6])||(e.has(t[6])||e.set(t[6],[]),e.get(t[6]).push(n))}),e}function is(e){let t=e[0],n=Y.houses[t],i=v.landscape[e[6]];if(i)return[i[2],i[3],i[4]];if(v.stories[t])return v.stories[t];if(n){let[,a,d,c,l,f,y,u,m]=n,g={hipped:"вальмовая",flat:"плоская",gabled:"двускатная",pyramidal:"шатровая",mansard:"мансардная"};return["Объём построен по индивидуальному контуру здания на современной карте. "+(l?u==="osm"?"Начало показа взято из датировки на карте.":"Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.":"Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна."),"Этажей в модели "+d+(y?" по данным карты":" по оценке")+". Высота стен "+j(a)+" м"+(f?" по данным карты":" по расчёту")+". Крыша "+(g[c]??c)+(m?" по карте":" по типу постройки")+". Окна и детали фасада упрощены.",["osm",u]]}let[,s,r]=vn[e[6]],o=e[6]==="tree"||e[6]==="site"?"На карту поставлена типовая модель. Геометрия кроны или струй упрощена.":"Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";return[s,o,r]}var Bt="sites",$t=36,bn=0,ei=new Map;function ss(e,t){let n=ei.get(e);if(n)return n;let i=yn([Et(t),t[0],t[8],vn[t[6]]?.[0],v.landscape[t[6]]?.[2],Zn[t[0]],ts[t[7]]].join(" "));return ei.set(e,i),i}function ti(e,t,n,i){let s=C("button",void 0,"item");if(v.models[e]){let o=C("img");o.alt="",o.width=132,o.height=88,o.loading="lazy",o.src=Fe(e),s.append(o)}else s.append(C("span",`№ ${i}`,"overline"));let r=C("span",t,"name");return r.append(C("small",n)),s.append(r,U("right")),s}function os(e,t){if(typeof e=="string"){let s=ti(e,v.models[e].name,v.essays[e].category);return s.dataset.essay=e,s.onclick=()=>{qn(e)},s}let n=$(e),i=ti(n[0],Et(n),`${Qn(n)} · № ${e}`,e);return i.dataset.row=String(e),i.onclick=()=>{xt(e,t,!0)},i}async function qt(e=!0){let t=++bn,n=K[Q],i=Bt,s=h("rows"),r=h("count");p("more").hidden=!0,e&&($t=36,h("matches").scrollTop=0,s.replaceChildren());for(let o of document.querySelectorAll("[data-filter]"))T(o,o.dataset.filter===Bt);r.textContent="Открываем каталог…";try{await Ee();let o=Y;if(t!==bn||!F("directory").open)return;let a=yn(w("search").value),d=a&&/^\d+$/.test(a)?Number(a):0,c=a.split(" ").filter(Boolean).map(A=>es.get(A)??A),l=A=>c.every(P=>A.includes(P)),f=[],y=A=>{if(o.redirects[A]){if(!d)return;A=o.redirects[A]}let P=o.objects[A];if(P&&!(i==="frame"&&!Ue(A,k[n]))&&!(d&&A!==(o.redirects[d]??d))){if(!d&&c.length){let X=ss(A,P);if(!l(X))return}f.push(A)}},u=c.length>0&&!d,m=(A,P)=>$(A)[1]-$(P)[1];if(i==="sites"&&!d){for(let{row:A}of Object.values(v.sites))y(A);if(c.length){let A=new Set;for(let[P,X]of ns())for(let J of X){let se=P+"/"+$(J)[0];A.has(se)||(A.add(se),y(J))}}u&&f.sort(m)}else if(d)y(d);else{for(let P=1;P<o.objects.length;P++)y(P);let A=P=>{let X=$(P);return v.sites[X[0]]?0:X[6]==="survey"?1:X[6]==="grove"?3:2};f.sort((P,X)=>{let J=A(P);return J-A(X)||(u&&J===0?m(P,X):0)})}let g=i==="frame"||d?[]:Object.keys(v.essays).filter(A=>l(yn([v.models[A].name,v.essays[A].category,Zn[A]].join(" ")))),x=u&&i==="sites"?[...f,...g]:[...g,...f],M=x.length;r.textContent=M?`Найдено ${j(M)}${i==="frame"&&n>=0?` · ${k[n]} год`:""}`:"Совпадений нет. Измените запрос или выберите «Все объекты».";let I=document.createDocumentFragment();for(let A of x.slice(0,$t))I.append(os(A,n));s.replaceChildren(I),p("more").hidden=M<=$t}catch{t===bn&&(r.textContent=mt)}}function ni(e=""){Bt="sites";let t=w("search");t.value=e,vt("directory"),qt()}function rs(){p("locate").onclick=()=>ni(),w("search").oninput=()=>{qt()},p("more").onclick=()=>{$t+=36,qt(!1)};for(let e of document.querySelectorAll("[data-filter]"))e.onclick=()=>{Bt=e.dataset.filter??"sites",qt()}}var gn=["map","walk","run","fly"],ii=gn.slice(1),si=6,oi=1500;function Me(e){return e.mode==="walk"||e.mode==="run"}function ri(e,t=!1){return e.mode==="run"||t?5:2.9}var Mt={x:718,y:-287,distance:1575,heading:-31,tilt:39,mode:"map"};function wn(e,t){return{...Mt,tilt:e<t*.8?47:Mt.tilt}}var Xt=Math.PI/180,xn=e=>Math.sin(Xt*e),An=e=>Math.cos(Xt*e);function Tt(e,t){let[n,i]=t.origin,[s,r]=t.grid;return e.x=D(e.x,n+6,n+(s-1)*t.cell-6),e.y=D(e.y,i+6,i+(r-1)*t.cell-6),e.heading=(e.heading%360+540)%360-180,e.tilt=D(e.tilt,e.mode==="map"?12:-77,Me(e)?74:90),e.distance=e.mode==="fly"?D(e.distance,si,oi):D(e.distance,18,7200),e}function kn(e,t,n=Mt){let i=e?.split(",");if(!i||i.length!==6||!i.every(f=>/^-?\d{1,5}(\.\d{1,4})?$/.test(f)))return{...n};let[s,r,o,a,d,c]=i.map(Number),l=gn[c];return l?Tt({x:s,y:r,distance:o,heading:a,tilt:d,mode:l},t):{...n}}function Vt(e){return[e.x,e.y,e.distance,e.heading,e.tilt,gn.indexOf(e.mode)].map(t=>Math.round(t*100)/100).join(",")}function Ht(e,t,n){let i=xn(e.heading),s=An(e.heading),r=xn(e.tilt),o=An(e.tilt),a=[i*o,s*o,-r],d=[s,-i,0],c=[i*r,s*r,o],l=e.mode==="map",f=l?e.distance:0,y=e.x-f*a[0],u=e.y-f*a[1],m=Math.max(0,t.level(e.x,e.y)),g=l?Math.max(m+Math.min(11,f*.09)+f*r,t.level(y,u)+2):m+(Me(e)?1.72:e.distance),x=(l?.41:.57)*Math.max(1,Math.min(1.7,.87/n));return{eye:[y,u,g],right:d,up:c,forward:a,horizontal:x*n,vertical:x,near:l?Math.max(.35,f*.005):.14,far:15e3}}function as(e,t,n,i){let s=t-e.eye[0],r=n-e.eye[1],o=i-e.eye[2],a=c=>c[0]*s+c[1]*r+c[2]*o,d=a(e.forward);return{x:.5+a(e.right)/(2*d*e.horizontal),y:.5-a(e.up)/(2*d*e.vertical),depth:d}}function En(e,t,n,i){let s=(n*2-1)*e.horizontal,r=(1-i*2)*e.vertical,o=e.forward.map((f,y)=>f+s*e.right[y]+r*e.up[y]);if(o[2]>-.1)return;let[a,d,c]=e.eye,l=-c/o[2];for(let f=0;f<4;f++)l=(Math.max(0,t.level(a+l*o[0],d+l*o[1]))-c)/o[2];if(!(l<=0||l>e.far))return{x:a+l*o[0],y:d+l*o[1]}}function dt(e,t,n){let i=xn(e.heading),s=An(e.heading);e.x+=t*s+n*i,e.y+=n*s-t*i}function cs(e,t,n,i,s=.5,r=.5){let o=En(Ht(e,t,n),t,s,r);e.distance=D(e.distance*i,18,7200);let a=En(Ht(e,t,n),t,s,r);o&&a&&(e.x+=o.x-a.x,e.y+=o.y-a.y)}var Mn=new TextDecoder("utf-8",{fatal:!0});function q(e){if(!e)throw new Error("Повреждены данные 3D-карты")}function ls(e,t){let n=new DataView(t).getUint32(0,!0);q(n%4===0&&n+4+4*e.count*(13+e.eras.length)===t.byteLength);let i=JSON.parse(Mn.decode(new Uint8Array(t,4,n))),s=new Float32Array(t,4+n);q(i.format===e.format&&s.every(Number.isFinite)&&i.binding.length===3&&i.binding[0]===v.world&&i.binding[1]===v.catalogue&&i.binding[2]===v.assets["profiles.bin"]&&i.dates.length===k.length&&i.extra.length+v.count===e.count&&Object.keys(i.houses).length+v.blocks===e.blocks);for(let[o,a,d,c,l]of i.dates){q(e.eras.includes(o)&&e.seasons.includes(a)&&e.seasons.includes(d)&&Number.isFinite(c)&&c>=0&&c<=1&&l.length<100);for(let[f,y,u]of l)q(Number.isInteger(f)&&f>0&&f<=v.count&&$(f)[6]==="navigation"&&Number.isFinite(y)&&Number.isFinite(u))}for(let o of i.extra){let[a,d,c]=o;q(o.length===11&&Number.isInteger(d)&&Number.isInteger(c)&&d>=1010&&d<c&&c<=2027&&(o[6]==="tree"&&a==="tilia"||o[6]==="survey"&&Object.hasOwn(i.houses,a)))}let r=new Set;for(let o of e.quarters){let a=i.quarters[o];q(a.length>0&&Object.hasOwn(v.assets,`city3d-tile-${o}.bin`));for(let d of a){q(Number.isInteger(d)&&d>0&&d<=e.count&&!r.has(d));let c=d<=v.count?$(d)[0]:i.extra[d-v.count-1][0];q(Object.hasOwn(Y.houses,c)||Object.hasOwn(i.houses,c)&&i.houses[c][9]===`city3d-tile-${o}.bin`),r.add(d)}}return q(r.size===e.blocks),{plan:i,fields:s}}function ai(e,t,n,i){let[s,r]=e.grid;q(n.byteLength===s*r*2);let o=new Int16Array(n),a=new Float32Array(o.length),d=0;for(let l=0;l<a.length;l++){d=(l%s===0?0:d)+o[l];let f=d*.01+(i?.values[l]??0);q(f>=-100&&f<=300),a[l]=f}return{era:t,values:a,level:(l,f)=>{let y=(l-e.origin[0])/e.cell,u=(f-e.origin[1])/e.cell;if(y<0||y>=s-1||u<0||u>=r-1)return-20;let m=Math.floor(y),g=Math.floor(u),x=g*s+m,M=y-m,I=u-g;return(a[x]*(1-M)+a[x+1]*M)*(1-I)+(a[x+s]*(1-M)+a[x+s+1]*M)*I}}}var ds={leaves:1,roof:2,slate:2,shingle:2,straw:2,plaster:3,paint:3,car:3,gold:4,glass:5,timber:6,copper:7,brick:8,metal:9,bark:10},fs=[0,1,3,3,2,0];function Wt(e,t,n=!1){let{count:i,origin:s,size:r,parts:o}=he(e),a=new Float32Array(i*4),d=new Uint32Array(a.buffer),c=0;for(let{points:f,rgbm:y}of o){let u=t.get(y);q(u!==void 0);let m=n&&u===5;m&&q(f.length%18===0);let g=y&16777215|(m?11:u)<<24;for(let x=0;x<f.length;x+=3)a[c++]=s[0]+r[0]*(f[x]/65535),a[c++]=s[1]+r[1]*(f[x+1]/65535),a[c++]=s[2]+r[2]*(f[x+2]/65535),d[c++]=m?g|fs[x/3%6]<<28:g}let l=Math.hypot(...s.map((f,y)=>Math.max(Math.abs(f),Math.abs(f+r[y]))));return q(l>0&&l<2e3),{data:a,radius:l,top:s[2]+r[2],bottom:s[2]}}function ci(e,t){let n=t.reduce((r,o)=>r+(e.get($(o)[0])?.data.length??0)/4,0),i=new Float32Array(n*5),s=0;for(let r of t){let o=e.get($(r)[0]);q(o);for(let a=0;a<o.data.length;a+=4)i[s++]=o.data[a],i[s++]=o.data[a+1],i[s++]=o.data[a+2],i[s++]=o.data[a+3],i[s++]=r}return i}var hs=class Wi{constructor(t,n,i,s,r){this.meta=t,this.plan=n,this.fields=i,this.base=s;for(let[c,l]of Object.entries(n.palette)){q(/^[0-9a-f]{8}$/.test(c));let f=c.match(/../g)??[];this.palette.set(Number.parseInt(f.reverse().join(""),16),ds[l]??0)}let{base:o,overview:a}=JSON.parse(Mn.decode(r)),d=new Map;for(let c=1;c<=t.count;c++){let l=c>v.count?n.extra[c-v.count-1][0]:$(c)[0];if(this.forms.has(l)||(q(Object.hasOwn(o,l)),this.forms.set(l,Wt(ge(o[l]),this.palette))),Y.redirects[c]||Object.hasOwn(Y.houses,l)||Object.hasOwn(n.houses,l))continue;let f=d.get(l)??[];f.push(c),d.set(l,f)}for(let[c,l]of d){let f=this.forms.get(c);q(f&&Object.hasOwn(v.assets,`mesh-${c}.bin`)),this.groups.push({key:c,rows:l,form:f,coarse:Object.hasOwn(a,c)?Wt(ge(a[c]),this.palette):void 0,plant:["garden-bush","orchard-apple","garden-lime","garden-spruce"].includes(c)||["tree","garden","grove","avenue"].includes($(l[0])[6])})}this.tiles=new Map(t.quarters.map(c=>[c,n.quarters[c]])),q(Object.keys(o).length===this.forms.size&&Object.keys(a).every(c=>d.has(c))),ce(n.extra,n.houses)}meta;plan;fields;base;groups=[];forms=new Map;tiles;palette=new Map;static async load(t,n){let i=v.city;q(i?.format==="Y3D1"&&i.grid.every(l=>Number.isInteger(l)&&l>1&&l<=4096)&&i.count>=v.count&&i.count<=1e5&&i.cell>0&&i.cell<=20);let s=i.eras[i.eras.length-1],[r,o,a]=await Promise.all([fe("city3d-layout.bin",t,n),fe("city3d-forms.bin",t,n),fe(`city3d-land-${s}.bin`,t,n),Ee()]);t.throwIfAborted();let{plan:d,fields:c}=ls(i,r);return new Wi(i,d,c,ai(i,s,a),o)}async detail(t,n){let i=await fe(t,n);if(t.startsWith("mesh-"))return Wt(i,this.palette).data;let s=Number(t.slice(12,-4)),r=this.tiles.get(s),o=JSON.parse(Mn.decode(i));q(r&&Object.keys(o).length===r.length);let a=new Map;for(let d of r){let c=$(d)[0];q(Object.hasOwn(o,c)),a.set(c,Wt(ge(o[c]),this.palette,!0))}return ci(a,r)}epoch(t,n,i){let[s,r,o,a,d]=this.plan.dates[t];q(s===n.era);let c=this.meta.count,l=this.fields,f=this.meta.eras.indexOf(s)+13,y=new Float32Array(Math.ceil((c+1)/256)*4096);for(let m=0;m<c;m++){let g=m+1,x=$(g),M=g*16;y[M]=l[m],y[M+1]=l[c+m],y[M+2]=l[f*c+m],y[M+3]=l[2*c+m];for(let I=0;I<3;I++)y[M+4+I]=l[(3+I)*c+m],y[M+8+I]=l[(6+I)*c+m],y[M+12+I]=l[(9+I)*c+m];y[M+7]=l[12*c+m],y[M+11]=Y.redirects[g]||!Ue(g,k[t])?x[2]:x[1],y[M+15]=x[2]}for(let[m,g]of this.plan.growth){let x=g[t];if(x)for(let M=4;M<=6;M++)y[m*16+M]*=x}for(let[m,g,x]of d)y[m*16]=g,y[m*16+1]=x;i&&Li(y,$,i.clearings);let u=di(k[t]);return{index:t,surface:n,covers:[r,o],blend:a,positions:y,gardens:u,gardenKey:u.join("/"),december:i}}async prepare(t,n,i){let s=new Map([[this.base.era,Promise.resolve(this.base)]]);for(let a of n)s.set(a.surface.era,Promise.resolve(a.surface));let r=new Map;for(let a of new Set(t)){let d=n.find(y=>y.index===a);if(d){r.set(a,Promise.resolve(d));continue}let c=this.plan.dates[a][0],l=s.get(c)??fe(`city3d-land-${c}.bin`,i).then(y=>ai(this.meta,c,y,this.base));s.set(c,l);let f=k[a]===2026?fe("city3d-december.bin",i).then(ji):void 0;r.set(a,Promise.all([l,f]).then(([y,u])=>this.epoch(a,y,u)))}let o=new Map(await Promise.all(Array.from(r,async([a,d])=>[a,await d])));return t.map(a=>{let d=o.get(a);return q(d),d})}};function li([e,t]){return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,span:Math.max(3,Math.hypot(e.x-t.x,e.y-t.y)),angle:Math.atan2(t.y-e.y,t.x-e.x)}}function Gt(e){e.mode!=="map"&&(e.distance=e.mode==="fly"?Math.max(100,e.distance*1.6):Math.min(e.distance,260),e.mode="map",e.tilt=42)}function us(e,t){let n=new Set,i=new Map,s=h("city-stick"),r=h("city-pins"),o=s.querySelector("span"),a={x:0,y:0},d=0,c=0,l,f=!1,y=0;function u(b){let O=t.current();if(!O||!v.city)return;let L=O.display.view,G=L.mode;b(L),G!=="map"&&L.mode==="map"&&te(),Tt(L,v.city),t.move()}function m(b,O){let L=t.current();if(!L)return;let{display:G,renderer:oe}=L;u(H=>{if(H.mode==="fly"){H.distance/=b;return}if(Me(H)){b>1?Gt(H):L.streets?.move(H,0,.45*ri(H));return}let re=e.getBoundingClientRect(),ae=G.layout==="side"?2:1,ve=O?(O.x-re.left)/re.width*ae:.5,Je=O?(O.y-re.top)/re.height:.5;cs(H,oe.surface(),re.width/re.height/ae,b,ve-Math.floor(ve),Je)})}function g(b,O){let L=t.current();if(!L)return;let{renderer:G,display:oe}=L,H=e.getBoundingClientRect(),re=H.width/(oe.layout==="side"?2:1);u(ae=>{let ve=O.x-b.x,Je=O.y-b.y;if(ae.mode!=="map"||f){ae.heading+=ve*(ae.mode==="map"?.28:-.25),ae.tilt-=Je*.2;return}let On=G.surface(),yt=Ht(ae,On,re/H.height),an=ut=>En(yt,On,(ut.x-H.left)/re-y,(ut.y-H.top)/H.height),ft=an(b),ht=an(O),it=2*yt.vertical*ae.distance/H.height;ft&&ht&&Math.hypot(ft.x-ht.x,ft.y-ht.y)<Math.max(12,it*Math.hypot(ve,Je)*9)?(ae.x+=ft.x-ht.x,ae.y+=ft.y-ht.y):dt(ae,-ve*it,Je*it/Math.max(.22,Math.sin(Xt*ae.tilt)))})}e.oncontextmenu=r.oncontextmenu=b=>b.preventDefault(),e.onpointerdown=r.onpointerdown=b=>{if(!t.current()||b.button>2||i.size>=2)return;let O=b.target instanceof HTMLButtonElement?b.target:void 0;if(O&&b.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(b.pointerId),i.set(b.pointerId,{x:b.clientX,y:b.clientY}),i.size>1){l=void 0;return}f=b.button!==0||b.shiftKey,y=t.current()?.display.layout==="side"&&b.clientX-e.getBoundingClientRect().left>=e.clientWidth/2?1:0,l=f?void 0:{x:b.clientX,y:b.clientY,pin:O}},e.onpointermove=b=>{let O=i.get(b.pointerId);if(!O)return;let L={x:b.clientX,y:b.clientY};if(l&&Math.hypot(l.x-L.x,l.y-L.y)<5)return;l=void 0;let G=i.size===2?li([...i.values()]):void 0;if(i.set(b.pointerId,L),!G)return g(O,L);let oe=li([...i.values()]),H=t.current();H&&!Me(H.display.view)&&m(G.span/oe.span,oe),u(re=>{re.heading+=(G.angle-oe.angle)/Xt,re.tilt-=(oe.y-G.y)*.25})},e.onpointerup=b=>{let O=i.has(b.pointerId)&&i.size===1?l:void 0;if(i.delete(b.pointerId),l=void 0,O){if(O.pin)return O.pin.click();let L=e.getBoundingClientRect();t.pick((b.clientX-L.left)/L.width,(b.clientY-L.top)/L.height)}},e.onpointercancel=e.onlostpointercapture=b=>{i.delete(b.pointerId),l=void 0},e.onwheel=r.onwheel=b=>{if(!t.current()||b.ctrlKey&&b.deltaMode!==0)return;b.preventDefault();let O=b.deltaMode===0?1:b.deltaMode===1?17:240;m(Math.exp(D(b.deltaY*O*.0017,-.54,.54)),{x:b.clientX,y:b.clientY})};let x=()=>u(b=>{Gt(b),b.tilt=b.tilt>=89.99?wn(e.clientWidth,e.clientHeight).tilt:90}),M=()=>u(b=>{b.heading=0}),I=()=>u(b=>Object.assign(b,wn(e.clientWidth,e.clientHeight)));p("city-in").onclick=()=>m(.7),p("city-out").onclick=()=>m(1/.7),p("city-plan").onclick=x,p("city-north").onclick=M,p("city-reset").onclick=I,p("city-left").onclick=()=>u(b=>{b.heading-=22.5}),p("city-right").onclick=()=>u(b=>{b.heading+=22.5}),p("city-up").onclick=()=>u(b=>{b.tilt-=12}),p("city-down").onclick=()=>u(b=>{b.tilt+=12});for(let b of ii)p(`city-${b}`).onclick=()=>t.travel(b);let A=(...b)=>Number(b.some(O=>n.has(O)));function P(b){let O=t.current();if(!O)return;let L=a.x+A("KeyD","ArrowRight")-A("KeyA","ArrowLeft"),G=a.y+A("KeyW","ArrowUp")-A("KeyS","ArrowDown"),oe=b/Math.max(1,Math.hypot(L,G));u(H=>{if(H.heading+=(A("KeyE")-A("KeyQ"))*68*b,H.tilt+=(A("KeyF")-A("KeyR"))*46*b,Me(H)){let re=ri(H,A("ShiftLeft","ShiftRight"));O.streets?.move(H,L*oe*re,G*oe*re)}else if(H.mode==="fly"){let re=A("PageUp")-A("PageDown");H.distance*=Math.exp(re*b);let ae=D(H.distance*.55,12,240);dt(H,L*oe*ae,G*oe*ae)}else dt(H,L*H.distance*.46*oe,G*H.distance*.46*oe)})}function X(b){if(d=0,!t.current()||document.querySelector("dialog[open]"))return te();!a.x&&!a.y&&!ne.some(O=>n.has(O))||(P(D((b-c)/1e3,0,.12)),c=b,d=requestAnimationFrame(X))}function J(){d||(c=performance.now(),P(.04),d=requestAnimationFrame(X))}function se(){a={x:0,y:0},o&&(o.style.transform="")}function te(){n.clear(),i.clear(),l=void 0,se(),cancelAnimationFrame(d),d=0}function be(b){if(!s.hasPointerCapture(b.pointerId))return;let O=s.getBoundingClientRect(),L=b.clientX-O.x-O.width*.5,G=b.clientY-O.y-O.height*.5,oe=Math.max(26,Math.hypot(L,G));a={x:L/oe,y:-G/oe},o&&(o.style.transform=`translate(${a.x*26}px,${-a.y*26}px)`),J()}s.onpointerdown=b=>{s.setPointerCapture(b.pointerId),be(b)},s.onpointermove=be,s.onpointerup=s.onpointercancel=s.onlostpointercapture=se;let ne=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","PageUp","PageDown","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];return window.addEventListener("keydown",b=>{if(document.querySelector("dialog[open]")||b.defaultPrevented||b.metaKey||b.ctrlKey||b.altKey||h("city").hidden)return;let O=t.current()?.display.view;if(b.key==="Escape")O&&O.mode!=="map"?t.travel("map"):t.exit();else{if(!O||b.target instanceof HTMLInputElement)return;if(ne.includes(b.code)){if((b.code==="PageUp"||b.code==="PageDown")&&O.mode!=="fly")return;if(n.has(b.code))return b.preventDefault();n.add(b.code),J()}else if(b.code==="ShiftLeft"||b.code==="ShiftRight"){Me(O)&&n.add(b.code);return}else if(b.code==="KeyN")M();else if(b.code==="KeyT")x();else if(b.code==="Digit0")I();else if(b.key==="+"||b.key==="="||b.code==="NumpadAdd")m(.8);else if(b.key==="-"||b.code==="NumpadSubtract")m(1.25);else if(b.key==="Enter"&&b.target===e)t.pick(.5,.5);else return}b.preventDefault()}),window.addEventListener("keyup",b=>n.delete(b.code)),window.addEventListener("blur",te),te}var ps=["a","b"],ms=[["Весь исторический центр",40,180,3020,-12,64],["Стрелка",799,-580,832,-36,43],["Рубленый город",628,-224,510,-47,42],["Спасо-Преображенский монастырь",-38,-383,415,-21,48],["Советская площадь",213,180,408,38,43],["Площадь Волкова",-314,194,449,25,44],["Переправа через Которосль",-217,-543,571,53,34],["Волжская набережная",334,584,780,-142,34],["Красная площадь",-90,738,556,126,45]];function di(e){return Object.keys(v.landscape).filter(t=>{let[n,i]=v.landscape[t];return n<=e&&e<i})}function Tn(e,t){let n=kn(v.december[e].camera.join(","),v.city),i=de.clientWidth/Math.max(1,de.clientHeight)/(t==="side"?2:1);if(e==="square"&&i<1.39){let s=.41*i*D(.87/i,1,1.7);n.distance=Math.max(n.distance,76/s),n.x+=6,n.y-=8}return Tt(n,v.city)}function vs(e,t){let n=h("winter-tours"),i={square:"Каток",kirova:"Кирова",deputatskaya:"Депутатская"};for(let[c,l]of Object.entries(v.december)){let f=()=>{k[K[Q]]===2026&&(Ye(),F("city-spots").close(),e(Tn(c,B.layout)),de.focus({preventScroll:!0}))},y=C("button",i[c]);y.dataset.winter=c,S(y,i[c]+" · "+l.title+" · декабрь 2026 года"),y.onclick=f,n.append(y);let u=C("button",l.title);u.append(U("right")),u.onclick=f;let m=C("section");m.append(u,C("p",l.note)),h("winter-stops").append(m)}V(h("winter-sources"),Yn(2026)[3]);for(let[c,l,f,y,u,m]of ms){let g=C("button",c);g.prepend(U("place")),g.append(U("right")),g.onclick=()=>{F("city-spots").close(),e({...Mt,x:l,y:f,distance:y,heading:u,tilt:m})},h("city-stops").append(g)}p("city-places").onclick=()=>{let c=k[K[Q]];h("winter-places").hidden=c!==2026,h("winter-notes").open=!1,h("garden-heading").textContent="Сады и улицы · "+c;let l=h("garden-stops");l.replaceChildren();for(let f of di(c)){let[,,y,u]=v.landscape[f],m=C("button",y);m.title=u,m.dataset.garden=f,m.append(U("right")),m.onclick=()=>{F("city-spots").close(),e(kn(v.gardenFocus[f].camera.join(","),v.city))};let g=C("section");g.dataset.area=f;let x=C("details");x.append(C("summary","История и источники"),C("p",u));let M=C("div",void 0,"links");if(V(M,v.landscape[f][4]),x.append(M),v.gardenFocus[f].walk){let I=C("a","Прогулка по Стрелке · "+c);I.href="/yaroslavl-walk#garden="+f+"&year="+c,x.append(I)}g.append(m,x),l.append(g)}vt("city-spots"),h("city-options").scrollTop=0};for(let c of[1010,1250,1500,1700,1800,1900,2026]){let l=C("span",String(c));l.style.left=`${100*ie(c)/N}%`,h("city-ticks").append(l)}let s=h("city-seam"),r=c=>{let l=D(c,0,100);s.setAttribute("aria-valuenow",String(Math.round(l))),s.style.setProperty("--divide",`${l}%`),t(l)},o=()=>Number(s.getAttribute("aria-valuenow")),a=0,d=0;s.onpointerdown=c=>{s.setPointerCapture(c.pointerId),a=c.clientX,d=o()},s.onpointermove=c=>{s.hasPointerCapture(c.pointerId)&&r(d+100*(c.clientX-a)/h("city-map").clientWidth)},s.onkeydown=c=>{if(c.key==="ArrowLeft")r(o()-3);else if(c.key==="ArrowRight")r(o()+3);else if(c.key==="Home")r(0);else if(c.key==="End")r(100);else return;c.preventDefault(),c.stopPropagation()}}function Yt(e,t){let{layout:n,active:i}=e;h("city").dataset.layout=n;for(let o of["one","side","curtain"])T(p(`city-${o}`),n===o);for(let o of ps){let a=p(`city-${o}`);a.hidden=n==="one"&&o!==i,T(a,o===i);let d=a.querySelector("span"),c=a.querySelector("strong");d&&(d.textContent=n==="one"?"Год":o==="a"?"Слева":"Справа");let l=o===i?t:K[o];c&&(c.textContent=String(k[l])),S(a,(n==="one"?"Выбрать дату":o==="a"?"Год слева":"Год справа")+" · "+k[l])}me(w("city-year"),t),p("city-prev").disabled=t<=0,p("city-next").disabled=t>=N;let[,s,r]=Yn(k[t]);h("winter-tours").hidden=k[t]!==2026||k[K[i]]!==2026,h("city-era").textContent=s,S(p("city-dates"),`Ключевые даты · ${s}. ${r}`)}function ys(e,t){let{view:n,layout:i,split:s}=e;if(!h("winter-tours").hidden)for(let u of h("winter-tours").querySelectorAll("button")){let m=u.dataset.winter;Vt(Tn(m,i))===Vt(n)?u.setAttribute("aria-current","location"):u.removeAttribute("aria-current")}let r=p("city-north").querySelector("svg");r&&(r.style.transform=`rotate(${-n.heading}deg)`);let o=n.mode==="map",a=n.mode==="fly";T(p("city-plan"),o&&n.tilt===90);for(let u of ii)T(p(`city-${u}`),n.mode===u);h("city-stick").hidden=o;let d=p("city-in"),c=p("city-out"),l=h("city-altitude");if(l.hidden===a&&(l.hidden=!a,d.replaceChildren(U(a?"altitude":"add")),c.replaceChildren(U(a?"altitude":"less")),S(d,a?"Подняться (+ или Page Up)":"Приблизить карту"),S(c,a?"Снизиться (− или Page Down)":"Отдалить карту")),a){let u=`${Math.round(n.distance)} м`;l.textContent!==u&&(l.textContent=u)}d.disabled=a?n.distance>=oi:!o||n.distance<=18,c.disabled=a?n.distance<=si:o&&n.distance>=7200;let f=h("city-metre");if(f.hidden=!o,o){let u=t.frame(e).vertical*2*n.distance/Math.max(1,t.canvas.clientHeight),m=10**Math.floor(Math.log10(u*90)),g=m*([5,2,1].find(x=>x*m<=90*u)??1);f.style.width=`${g/u}px`,f.textContent=g>=1e3?`${j(g/1e3)} км`:`${j(g)} м`}let y=h("city-seam");y.hidden=i==="one",y.tabIndex=i==="curtain"?0:-1,y.setAttribute("aria-hidden",String(i!=="curtain")),y.setAttribute("aria-valuenow",String(Math.round(s))),y.setAttribute("aria-valuetext",`${Math.round(s)}% слева`),y.style.setProperty("--divide",`${i==="side"?50:s}%`)}var bs=[["uspensky","Успенский собор"],["elijah","Илья Пророк"],["transfiguration","Спасский монастырь"],["volkov-modern","Театр Волкова"],["strelka","Стрелка"],["river-clock","Речной вокзал"],["vlas","Власьевская башня"],["bogoyavlensky","Богоявленский мост"],["nativity","Рождественская церковь"],["kazan","Казанский монастырь"],["usp-19","Успенский собор"],["usp-17","Успенский собор"],["usp-16","Успенский собор"],["usp-13","Успенский собор"],["spas-19","Спасский монастырь"],["spas-17","Спасский монастырь"],["spas-16","Спасский монастырь"],["spas-13","Спасский монастырь"],["volkov","Театр Волкова"],["american","Американский мост"],["tram-bridge","Американский мост"],["truss","Американский мост"],["tikhon","Ильинско-Тихоновская церковь"],["frol-wood","Фроловский мост"],["volga","Волжская башня"],["rubleny","Никола Рубленый"],["gazebo","Беседка"],["michael","Михаил Архангел"],["epiphany","Богоявленская церковь"]];function gs(e,t,n,i){let s=h("city-pins"),{layout:r,view:o,active:a,split:d}=e;if(s.hidden||o.mode!=="map"||o.tilt<24||o.distance<225){s.replaceChildren();return}let c=n.frame(e),l=n.canvas.clientWidth,f=n.canvas.clientHeight,y=p("city-names").getBoundingClientRect().right,u=l<600?3:6,m=[];for(let[x,M]of n.epochs.entries()){let I=k[M.index],A=M.positions,P=r==="one"?a:x===0?"a":"b",X=r==="side"?l/2:l*d/100,J=x===1?X:0,se=x===0&&r!=="one"?X:l,te=Ze(e.selected,M.index),be=bs.map(([ne,b])=>[v.sites[ne]?.row,b]);if(te){let ne=be.find(([b])=>b===te)?.[1]??Et($(te));be.unshift([te,ne.length>27?`${ne.slice(0,26)}…`:ne])}for(let[ne,b]of be){if(!ne)continue;let O=$(ne);if(I<O[1]||I>=O[2])continue;let L=ne*16,G=(t.forms.get(O[0])?.top??0)*A[L+6],oe=as(c,A[L],A[L+1],A[L+2]+G);if(oe.depth<60)continue;let H=oe.x*(r==="side"?l*.5:l)+(r==="side"?J:0),re=oe.y*f,ae=b.length*3.9+15;if(!(H-ae<J+10||H+ae>Math.min(l-76,se-10)||re<(H-ae<y+10?128:68)||re>f-(l<616?157:115))&&!m.some(ve=>Math.abs(ve.x-H)<ae+ve.half+15&&Math.abs(ve.y-re)<69)&&(m.push({id:ne,selected:ne===te,index:M.index,side:P,title:b,x:H,y:re,half:ae}),m.filter(ve=>ve.side===P).length>=u/(r==="one"?1:2)))break}}let g=new Map(Array.from(s.querySelectorAll("button"),x=>[x.dataset.pin,x]));for(let{id:x,selected:M,index:I,side:A,title:P,x:X,y:J}of m){let se=`${A}-${x}`,te=g.get(se)??C("button",P);te.dataset.pin=se,te.dataset.row=String(x),te.style.left=`${Math.round(X)}px`,te.style.top=`${Math.round(J)}px`,te.setAttribute("aria-current",String(M)),S(te,`${P} · ${k[I]}`),te.onclick=()=>i(x,I,A),te.isConnected||s.append(te),g.delete(se)}for(let x of g.values())x.remove()}var Kt=class{constructor(e,t,n){this.gl=e;let i=e.createProgram();q(i),this.program=i;for(let[s,r]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let o=e.createShader(s);if(q(o),e.shaderSource(o,r),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(o)??"Shader");e.attachShader(i,o),e.deleteShader(o)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(i)??"Pipeline")}gl;locations=new Map;program;at(e){return this.locations.has(e)||this.locations.set(e,this.gl.getUniformLocation(this.program,e)),this.locations.get(e)??null}use(e,t,n){let i=this.gl;i.useProgram(this.program),i.uniform3fv(this.at("eye"),e.eye),i.uniform3fv(this.at("rightAxis"),e.right),i.uniform3fv(this.at("upAxis"),e.up),i.uniform3fv(this.at("forwardAxis"),e.forward),i.uniform3fv(this.at("pivot"),t),i.uniform1f(this.at("span"),n);let{horizontal:s,vertical:r,near:o,far:a}=e;i.uniform4f(this.at("lens"),s,r,(a+o)/(a-o),-2*a*o/(a-o))}sampler(e,t,n){let i=this.gl;i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,n),i.uniform1i(this.at(e),t)}};function Rt(e,t=!1){let n=e.createTexture();q(n),e.bindTexture(e.TEXTURE_2D,n);for(let i of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,i,e.CLAMP_TO_EDGE);for(let i of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,i,t?e.LINEAR:e.NEAREST);return n}function ws(e,t,n){let i=Rt(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.R16F,t.grid[0],t.grid[1],0,e.RED,e.FLOAT,n.values),i}function xs(e,t,n){let i=Rt(e),s=t.slice(),r=k[n];for(let o=0;o<t.length;o+=16){let a=t[o+11]<=r&&r<t[o+15];if(s[o+3]=0,a&&r===2026){let d=$(o/16);s[o+3]=+(d[6]==="site")}s[o+11]=a?Math.cos(t[o+3]):2,s[o+15]=Math.sin(t[o+3]);for(let d=0;d<3;d++)s[o+8+d]=Math.sqrt(t[o+8+d]),s[o+12+d]=Math.sqrt(t[o+12+d])}return e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,1024,t.length/4096,0,e.RGBA,e.FLOAT,s),i}function Jt(e,t){let n=Rt(e,!0);return e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),n}var fi=class{constructor(e,t,n){this.gl=e,this.size=t;let i=e.createFramebuffer();q(i),this.buffer=i,e.bindFramebuffer(e.FRAMEBUFFER,i),this.depth=Rt(e,n),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,t,t,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,this.depth,0),n?(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE)):(this.color=Rt(e),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,t,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.color,0)),q(e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),e.bindFramebuffer(e.FRAMEBUFFER,null)}gl;size;buffer;depth;color;dispose(){this.gl.deleteTexture(this.depth),this.color&&this.gl.deleteTexture(this.color),this.gl.deleteFramebuffer(this.buffer)}};function hi(e,t){let n=t?4:5,i=new Uint32Array(e.buffer,e.byteOffset,e.length),s=i.length/n;q(s>0&&Number.isInteger(s)&&s%3===0);let r=2**Math.ceil(Math.log2(2*s)),o=new Uint32Array(r),a=new Uint32Array(i.length),d=s<65535?new Uint16Array(s):new Uint32Array(s),c=0;for(let f=0;f<s;f++){let y=f*n,u=0;for(let g=0;g<n;g++)u=Math.imul(u^i[y+g],2654435761);let m=(u^u>>>16)&r-1;for(;o[m];){let g=(o[m]-1)*n,x=0;for(;x<n&&a[g+x]===i[y+x];)x++;if(x===n)break;m=m+1&r-1}if(!o[m]){for(let g=0;g<n;g++)a[c*n+g]=i[y+g];o[m]=++c}d[f]=o[m]-1}let l=a.subarray(0,c*n);return{packed:l,indices:d,bytes:l.byteLength+d.byteLength}}var Ft=class{constructor(e,t,n){this.gl=e;let i=n?16:20,{packed:s,indices:r,bytes:o}=t instanceof Float32Array?hi(t,!!n):t;this.count=r.length;let a=e.createVertexArray(),d=e.createBuffer();q(a&&d),this.vao=a,this.buffer=d,this.elements=e.createBuffer(),this.bytes=o,this.indexType=r.BYTES_PER_ELEMENT===2?e.UNSIGNED_SHORT:e.UNSIGNED_INT,e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,s,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.elements),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r,e.STATIC_DRAW);for(let c=0;c<3;c++)e.enableVertexAttribArray(c);e.vertexAttribPointer(0,3,e.FLOAT,!1,i,0),e.vertexAttribPointer(1,4,e.UNSIGNED_BYTE,!1,i,12),n?(e.bindBuffer(e.ARRAY_BUFFER,n),e.vertexAttribPointer(2,1,e.FLOAT,!1,4,0),e.vertexAttribDivisor(2,1)):e.vertexAttribPointer(2,1,e.FLOAT,!1,i,16),e.bindVertexArray(null)}gl;vao;buffer;elements;indexType;count;bytes;dispose(){this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.buffer),this.gl.deleteBuffer(this.elements)}};function ui(e,t,n,i){let s=[],r=Math.min(e-1,Math.max(0,Math.round(t))),o=a=>Math.max(1,Math.floor(Math.max(n*.43,Math.abs(a-r))/i));for(let a=r;a>0;a-=o(a))s.push(a);s.push(0),s.reverse();for(let a=r+o(r);a<e-1;a+=o(a))s.push(a);return r!==e-1&&s.push(e-1),s}function As(e,t){let{forward:n,right:i,up:s,vertical:r,horizontal:o,eye:a}=e,c=[n,...[1,-1].flatMap(l=>[n.map((f,y)=>f*o+l*i[y]),n.map((f,y)=>f*r+l*s[y])])].map(([l,f,y])=>({nx:l,ny:f,bias:(l*(t.origin[0]-a[0])+f*(t.origin[1]-a[1])+y*((y>0?300:0)-a[2]))/t.cell}));return(l,f)=>{let y=0,u=t.grid[0]-1;for(let{nx:m,ny:g,bias:x}of c){let M=-(x+g*(g>0?f:l));if(m>0)y=Math.max(y,M/m);else if(m<0)u=Math.min(u,M/m);else if(M>0)return}if(y<=u)return[y,u]}}var ks=class{constructor(e){this.gl=e,this.vao=e.createVertexArray(),this.buffer=e.createBuffer(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.UNSIGNED_SHORT,!1,4,0),e.bindVertexArray(null)}gl;vao;buffer;count=0;arrange(e,t,n,i,s,r){let o=this.gl,a=r?15:36,d=ui(e.grid[0],(n-e.origin[0])/e.cell,s/e.cell,a),c=ui(e.grid[1],(i-e.origin[1])/e.cell,s/e.cell,a);this.count=(c.length-1)*(d.length*2+2);let l=new Uint16Array(this.count*2),f=0,y=As(t,e);for(let u=1;u<c.length;u++){let m=y(c[u-1],c[u]);if(!m)continue;let g=0,x=d.length-1;for(;g+1<x&&d[g+1]<m[0];)g++;for(;x>g+1&&d[x-1]>m[1];)x--;l[f++]=d[g],l[f++]=c[u];for(let M=g;M<=x;M++){let I=d[M];l[f++]=I,l[f++]=c[u],l[f++]=I,l[f++]=c[u-1]}l[f++]=d[x],l[f++]=c[u-1]}o.bindBuffer(o.ARRAY_BUFFER,this.buffer),this.count=f/2,o.bufferData(o.ARRAY_BUFFER,l.subarray(0,f),o.DYNAMIC_DRAW)}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawArrays(e.TRIANGLE_STRIP,0,this.count)}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao)}};function pi(e,t,n,i,s){let r=t-e.eye[0],o=n-e.eye[1],a=i-e.eye[2],{right:d,up:c,forward:l,horizontal:f,vertical:y}=e,u=r*l[0]+o*l[1]+a*l[2];return u+s<e.near||Math.abs(r*d[0]+o*d[1])>u*f+s*(1+f)||Math.abs(r*c[0]+o*c[1]+a*c[2])>u*y+s*(1+y)?1/0:Math.max(u,.1)}var Es=1024*1024,St=56*Es,Ms=3,Ts=18,Rs=class{constructor(e,t,n,i){this.world=t,this.redraw=n,this.notice=i,this.gl=e,this.instances=e.createBuffer();for(let{key:s,form:r,coarse:o}of t.groups)this.base.set(s,new Ft(e,r.data,this.instances)),o&&this.overview.set(s,new Ft(e,o.data,this.instances));for(let[s,r]of t.tiles){let o=`city3d-tile-${s}.bin`;this.streets.push({rows:r,batch:new Ft(e,ci(t.forms,r)),name:o})}}world;redraw;notice;instances;base=new Map;overview=new Map;bare=new Map;streets=[];detailed=new Map;used=0;running=new Map;staged=new Map;wanted=new Map;priorities=new Set;costs=new Map;blocked=new Set;queue=[];timer=0;failed=!1;gl;ask(e,t){this.wanted.set(e,Math.max(t,this.wanted.get(e)??0));let n=this.detailed.get(e);return n&&(this.detailed.delete(e),this.detailed.set(e,n)),n}beginFrame(){if(this.staged.size){let e=new Set(this.ranked());for(let[t,n]of this.staged){if(!e.has(t))continue;for(let[s,r]of this.detailed){if(this.used+n.bytes<=St)break;e.has(s)||(this.used-=r.bytes,r.dispose(),this.detailed.delete(s))}q(this.used+n.bytes<=St);let i=new Ft(this.gl,n,t.startsWith("mesh-")?this.instances:void 0);this.detailed.set(t,i),this.used+=i.bytes}this.staged.clear()}this.wanted.clear(),this.priorities.clear(),window.clearTimeout(this.timer),this.timer=0,this.queue=[]}ranked(){let e=St,t=[];for(let[n]of Array.from(this.wanted).sort((i,s)=>s[1]-i[1])){let i=this.costs.get(n)??0;if(!(i>e)&&(e-=i,t.push(n),t.length===Ts))break}return t}schedule(e){let t=this.ranked();this.priorities=new Set(t);for(let[i,s]of this.running)this.priorities.has(i)||s.abort();let n=t.some(i=>this.blocked.has(i));this.failed!==n&&(this.failed=n,this.notice(n)),this.queue=t.filter(i=>!this.detailed.has(i)&&!this.blocked.has(i)&&!this.running.has(i)),e?this.timer=window.setTimeout(()=>{this.timer=0,this.drain()},140):this.drain()}retry(){this.blocked.clear(),this.redraw()}drain(){if(!this.timer)for(;this.running.size+this.staged.size<Ms&&this.queue.length;){let e=this.queue.shift();if(!e)break;let t=new AbortController;this.running.set(e,t);let n=t.signal;this.world.detail(e,n).then(i=>{if(n.aborted||!this.priorities.has(e))return;q(i.byteLength<=St);let s=hi(i,e.startsWith("mesh-"));q(s.bytes<=St),this.costs.set(e,s.bytes),this.staged.set(e,s)}).catch(()=>{n.aborted||this.blocked.add(e)}).finally(()=>{this.running.delete(e),(!n.aborted||this.priorities.has(e))&&this.redraw(),this.drain()})}}list(e,t,n,i,s=!1){let{positions:r}=e,o=k[e.index],a=new Float32Array(this.world.meta.count),d=0,c=[],l=n/(t.vertical*2),f=s&&t.eye[2]<110,y=(u,m)=>{let g=u*16;if(o<r[g+11]||o>=r[g+15])return 1/0;let x=r[g],M=r[g+1],I=r[g+2];if(i){let A=1.42*i.span+m+90;return Math.abs(x-i.pivot[0])<A&&Math.abs(M-i.pivot[1])<A?i.span:1/0}return pi(t,x,M,I,m)};for(let u of this.streets){let m=1/0;for(let x of u.rows){let M=this.world.forms.get($(x)[0]);m=Math.min(m,y(x,M?.radius??100))}if(!Number.isFinite(m)||f&&m>1400)continue;let g=!i&&m<l*(s?.36:1.1)?this.ask(u.name,l*15/m):void 0;c.push({batch:g||u.batch,first:0,count:0})}for(let u of this.world.groups){let{key:m,form:g,plant:x}=u,M=e.december&&Ni(m);M&&!this.bare.has(m)&&this.bare.set(m,[!1,!0].map(ne=>new Ft(this.gl,Bi(e.december,g.top,ne),this.instances)));let I=M?this.bare.get(m)[0]:this.base.get(m),A=M?this.bare.get(m)[1]:this.overview.get(m);if(!I)continue;let P=[],X=[],J,se=d,te=`mesh-${m}.bin`,be=Object.hasOwn(v.sites,m);for(let ne of u.rows){let b=ne*16,O=g.radius*Math.max(r[b+4],r[b+5],r[b+6]),L=y(ne,O);if(!Number.isFinite(L)||f&&!be&&L>(x?780:1150))continue;let G=l*O/L;if(!(G<(s?x?2.4:1.7:.7))){if(!i&&!M&&(be?G>45:x?L<29&&P.length<4:G>90&&L<105)&&(J=this.ask(te,be?G*3:x?30/L:G*.14),J&&!s)){P.push(ne);continue}A&&G>(M?52:x?18:be?12:9)*(s?2:1)?X.push(ne):a[d++]=ne}}d>se&&c.push({batch:A??I,first:se,count:d-se}),X.length&&(c.push({batch:I,first:d,count:X.length}),a.set(X,d),d+=X.length),P.length&&J&&(c.push({batch:J,first:d,count:P.length}),a.set(P,d),d+=P.length)}return{objects:c,ids:a.subarray(0,d)}}draw({objects:e,ids:t}){let n=this.gl;n.bindBuffer(n.ARRAY_BUFFER,this.instances),n.bufferData(n.ARRAY_BUFFER,t,n.STREAM_DRAW);for(let{batch:i,first:s,count:r}of e)n.bindVertexArray(i.vao),r?(n.vertexAttribPointer(2,1,n.FLOAT,!1,4,s*4),n.drawElementsInstanced(n.TRIANGLES,i.count,i.indexType,0,r)):n.drawElements(n.TRIANGLES,i.count,i.indexType,0);n.bindVertexArray(null)}dispose(){window.clearTimeout(this.timer),this.queue=[],this.staged.clear(),this.priorities.clear();for(let e of this.running.values())e.abort();for(let e of this.streets)e.batch.dispose();for(let e of this.base.values())e.dispose();for(let e of this.overview.values())e.dispose();for(let e of this.bare.values())for(let t of e)t.dispose();for(let e of this.detailed.values())e.dispose();this.gl.deleteBuffer(this.instances)}},je=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`,Ge=`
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
`;function Fs(e){return e.replace(`#version 300 es
`,`#version 300 es
#define NAVIGATION
`)}var Qt=`
#ifdef NAVIGATION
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
`,mi=`
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`,vi=mi+`vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`,Ss=`${je+Ge}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`,Cs=`${je+Ge+Qt}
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
`,Ds=`${je+Ge}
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
`,Is=`${je+Ge+Qt+vi+dn}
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
`,yi=`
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
`,_s=`${je+Ge+yi}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`,zs=`${je}void main(){}`,Ps=`${je+Ge+yi}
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
	pane=vec2((int(paint.w)>>4)&1,(int(paint.w)>>5)&1);
	number=int(row);
	gl_Position=project(world);
}
`,Os=`${je+Ge+Qt+vi+dn}
uniform bool picking;
uniform int selected;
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
  if(december){
    vec3 rgb=nightBuilding(world,local,n,v,tint,kind,number,lit,pane,landmark>0);
    if(number==${v.sites.elijah.row}){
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
}`;function Rn(e,t,n,i){let s=t==="one"?e:Math.round(e*(t==="side"?.5:n/100)),r=i===0?0:s,o=i===0?s:e;return t==="side"?{left:r,width:o-r,start:r,end:o}:{left:0,width:e,start:r,end:o}}function bi(e,t){let n=(i,s)=>new Kt(e,i,t?Fs(s):s);return{sky:n(Ss,Cs),objects:n(Ps,Os),land:n(Ds,Is)}}let gi=[-512,-768,1408,1536];function Us(e,t,n){let[i,s,r,o]=gi,a=C("canvas"),d=1.25;a.width=r*d,a.height=o*d;let c=a.getContext("2d");q(c),c.setTransform(d,0,0,d,-i*d,-s*d),c.lineJoin=c.lineCap="round";function l(u){c.beginPath();for(let[m,g]of u)c.lineTo(m,g)}let f=u=>"rgb("+t.surfaces[u].join(",")+")";for(let u of n)for(let[m,g]of t.gardens[u].plots)l(g),c.fillStyle=f(m),c.fill();for(let u of n)for(let[m,g,x]of t.gardens[u].ways)l(x),c.lineWidth=g,c.strokeStyle=f(m),c.stroke();let y=Jt(e,a);return a.width=a.height=1,y}var Ns=class{constructor(e,t,n,i){this.canvas=e,this.world=t;let s=e.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1});if(!s||s.getParameter(s.MAX_TEXTURE_SIZE)<Math.max(...t.meta.paint))throw new Error("WebGL 2");this.gl=s,this.still=bi(s,!1),this.movement=bi(s,!0),this.depths=new Kt(s,_s,zs),this.sample=new fi(s,1,!1),this.terrain=new ks(s),this.houses=new Rs(s,t,n,i),s.disable(s.DITHER),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),this.check()}canvas;world;still;movement;depths;sample;terrain;houses;gl;layers=new Map;lands=new Map;covers=new Map;gardens=new Map;crops=new Map;windTimer;windy=!1;lists=new Map;lastFrame;fence=null;submitted=0;slow=!1;fastFrames=0;epochs=[];check(){if(this.gl.isContextLost()||this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL resource")}async prepare(e,t){let n=await this.world.prepare(e,this.epochs,t),i=new Set(n.flatMap(o=>o.covers)),s=Array.from(i).filter(o=>!this.covers.has(o)||!this.crops.has(o)&&n.some(a=>k[a.index]<2026&&a.covers.includes(o))),r=new Map;try{let o=await Promise.all(s.map(a=>we(`city3d-cover-${a}.webp`,t)));for(let[a,d]of s.entries()){t.throwIfAborted();let c=await createImageBitmap(new Blob([o[a]],{type:"image/webp"}));r.set(d,c),q(c.width===this.world.meta.paint[0]&&c.height===this.world.meta.paint[1])}return t.throwIfAborted(),this.stage(n,r),n}finally{for(let o of r.values())o.close()}}stage(e,t){let n=this.gl;try{for(let[i,s]of t)this.covers.has(i)||this.covers.set(i,Jt(n,s)),e.some(r=>k[r.index]<2026&&r.covers.includes(i))&&this.crops.set(i,qi(s,this.world.meta,hn));for(let i of e)this.lands.has(i.surface.era)||this.lands.set(i.surface.era,ws(n,this.world.meta,i.surface)),this.gardens.has(i.gardenKey)||this.gardens.set(i.gardenKey,Us(n,this.world.plan,i.gardens)),this.layers.has(i)||this.layers.set(i,{december:i.december?new ln(n,i.december,{Pipeline:Kt,header:je,lens:Ge,air:Qt,paint:Jt}):void 0,poses:xs(n,i.positions,i.index),shadows:new fi(n,1536,!0),centre:[0,0,0],span:0});this.check()}catch(i){throw this.release(this.epochs),i}this.epochs=e,this.lastFrame=void 0,this.lists.clear(),this.release(e)}release(e){for(let[t,n]of this.layers)e.includes(t)||(n.december?.dispose(),this.gl.deleteTexture(n.poses),n.grass?.dispose(),n.shadows.dispose(),this.layers.delete(t));for(let[t,n]of this.lands)e.some(i=>i.surface.era===t)||(this.gl.deleteTexture(n),this.lands.delete(t));for(let[t,n]of this.gardens)e.some(i=>i.gardenKey===t)||(this.gl.deleteTexture(n),this.gardens.delete(t));for(let t of this.crops.keys())e.some(n=>k[n.index]<2026&&n.covers.includes(t))||this.crops.delete(t);for(let[t,n]of this.covers)e.some(i=>i.covers.includes(t))||(this.gl.deleteTexture(n),this.covers.delete(t))}retry(){this.houses.retry()}busy(){if(!this.fence)return!1;let e=this.gl,t=performance.now()-this.submitted;return e.clientWaitSync(this.fence,0,0)===e.TIMEOUT_EXPIRED?(t>68&&(this.slow=!0,this.fastFrames=0),!0):(this.slow&&t<33&&++this.fastFrames>=16&&(this.slow=!1),e.deleteSync(this.fence),this.fence=null,!1)}shadow(e,t,n,i,s){let r=this.gl,o=Me(i)?142:i.mode==="fly"?D(i.distance*3,142,3200):D(i.distance*.78,72,3200),a=Me(i)?52:i.mode==="fly"?o/3:0,d=n.forward[0]*a,c=n.forward[1]*a,l=[i.x+d,i.y+c,17];t.span>0&&(Math.abs(o-t.span)<o*.16&&Math.hypot(t.centre[0]-l[0],t.centre[1]-l[1])<o*.15||s)||(t.centre=l,t.span=o,r.bindFramebuffer(r.FRAMEBUFFER,t.shadows.buffer),r.disable(r.SCISSOR_TEST),r.viewport(0,0,t.shadows.size,t.shadows.size),r.clear(r.DEPTH_BUFFER_BIT),this.depths.use(n,l,o),this.depths.sampler("poses",0,t.poses),this.houses.draw(this.houses.list(e,n,t.shadows.size,{span:o,pivot:l})))}render(e,t,n,i,s=!1){let r=this.gl,o=this.layers.get(e),a=this.lands.get(e.surface.era),d=this.covers.get(e.covers[0]),c=this.covers.get(e.covers[1]);q(o&&a&&d&&c);let{centre:l,span:f}=o,{land:y,objects:u,sky:m}=s?this.movement:this.still,g=M=>{M.use(t,l,f),r.uniform1i(M.at("december"),+!!o.december),M.sampler("lamps",5,o.december?.map??d),M.sampler("streets",6,o.december?.roads??d)};g(y),y.sampler("elevation",0,a),y.sampler("firstCover",1,d),y.sampler("secondCover",2,c),y.sampler("shade",3,o.shadows.depth),y.sampler("gardenCover",4,this.gardens.get(e.gardenKey)),r.uniform4fv(y.at("gardenBounds"),gi),r.uniform1i(y.at("picking"),Number(i)),r.uniform3f(y.at("grid"),...this.world.meta.origin,this.world.meta.cell),r.uniform1f(y.at("blend"),e.blend),this.terrain.draw(),g(u),u.sampler("poses",0,o.poses),u.sampler("shade",3,o.shadows.depth),r.uniform1i(u.at("picking"),Number(i)),r.uniform1i(u.at("selected"),Ze(n.selected,e.index)??0),!i&&!this.lists.has(e)&&this.lists.set(e,this.houses.list(e,t,this.canvas.height,void 0,s));let x=this.lists.get(e);if(q(x),this.houses.draw(x),!i){let M=k[e.index];if(M<2026){let[I,A,P]=t.eye,[X,J,se,te]=hn;I>X-42&&I<X+se+42&&A>J-42&&A<J+te+42&&P-e.surface.level(I,A)<52&&(o.grass??=new fn(r,Hi(Kt,r,je,Ge,mi),Jt,Xi(this.world,e,M,$,this.crops,hn),this.world.meta,e.surface),o.grass.draw(t,o)&&(this.windy=!0))}g(m),r.bindVertexArray(null),r.drawArrays(r.TRIANGLES,0,3)}o.december?.draw(t,i,pi,s)}surface(){let e=this.epochs[0].surface,t=this.epochs[1]?.surface;return t&&t!==e?{...e,level:(n,i)=>Math.max(e.level(n,i),t.level(n,i))}:e}frame(e){let t=this.canvas,n=t.clientWidth/Math.max(t.clientHeight,1)/(e.layout==="side"?2:1);return Ht(e.view,this.surface(),n)}draw(e,t=!1){clearTimeout(this.windTimer),this.windy=!1;let{canvas:n,gl:i}=this,s=n.clientWidth,r=n.clientHeight;if(!s||!r||!this.epochs.length)return;let o=Math.min(window.devicePixelRatio,2,Math.sqrt((t?this.slow?154e3:295e3:235e4)/(s*r))),a=Math.max(2,Math.round(s*o)),d=Math.max(2,Math.round(r*o));(n.width!==a||n.height!==d)&&(n.width=a,n.height=d),this.lastFrame=void 0,this.lists.clear(),this.houses.beginFrame();let c=this.frame(e),{view:l}=e;this.terrain.arrange(this.world.meta,c,l.x,l.y,Me(l)?0:l.distance,t);for(let[f,y]of this.epochs.entries()){let u=Rn(a,e.layout,e.split,f);if(u.start===u.end)continue;let m=this.layers.get(y);q(m),this.shadow(y,m,c,l,t),i.bindFramebuffer(i.FRAMEBUFFER,null),i.enable(i.SCISSOR_TEST),i.scissor(u.start,0,u.end-u.start,d),i.viewport(u.left,0,u.width,d),i.clear(i.DEPTH_BUFFER_BIT),this.render(y,c,e,!1,t)}i.disable(i.SCISSOR_TEST),t||this.check(),this.lastFrame={frame:c,display:{...e,view:{...e.view}}},this.houses.schedule(t),this.fence&&i.deleteSync(this.fence),this.submitted=performance.now(),this.fence=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),i.flush(),this.windy&&!t&&this.epochs.every(f=>k[f.index]<2026)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.windTimer=window.setTimeout(Ke,80))}pick(e,t){if(!this.lastFrame)return;let{display:n,frame:i}=this.lastFrame,{canvas:s,gl:r}=this,o=D(Math.floor(e*s.width),0,s.width-1),a=D(Math.floor((1-t)*s.height),0,s.height-1),d=o<Rn(s.width,n.layout,n.split,0).end?0:1,c=Rn(s.width,n.layout,n.split,d);r.bindFramebuffer(r.FRAMEBUFFER,this.sample.buffer),r.viewport(c.left-o,-a,c.width,s.height),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT);let l=this.epochs[d];this.render(l,i,n,!0);let f=new Uint8Array(4);r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,f),r.bindFramebuffer(r.FRAMEBUFFER,null),this.check();let y=f[0]+f[1]*256+f[2]*65536,u=n.layout==="one"?n.active:d===0?"a":"b";return{row:y,index:l.index,side:u}}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.lists.clear(),clearTimeout(this.windTimer),this.release([]);for(let e of[...Object.values(this.still),this.depths,...Object.values(this.movement)])this.gl.deleteProgram(e.program);this.terrain.dispose(),this.houses.dispose(),this.sample.dispose()}},Be=24,wi=(e,t)=>Math.floor(e/Be)+1024*Math.floor(t/Be),$e=.34,xi=9;function Zt(e,t,n,i,s=$e){let r=n-e,o=i-t,a=Math.min(1,Math.max(0,-(e*r+t*o)/Math.max(1e-6,r*r+o*o))),d=e+a*r,c=t+a*o;return d*d+c*c<s*s}function Ls(e,t,n,i,s,r){let o=Math.cos(t[n+3]),a=Math.sin(t[n+3]),d=i*o+s*a,c=s*o-i*a,l=t[n+4],f=t[n+5],y=t[n+6],u=e.data;for(let m=0;m<u.length;m+=12){let g=u[m]*l-d,x=u[m+4]*l-d,M=u[m+8]*l-d;if(Math.max(g,x,M)<-$e||Math.min(g,x,M)>$e)continue;let I=u[m+1]*f-c,A=u[m+5]*f-c,P=u[m+9]*f-c;if(Math.max(I,A,P)<-$e||Math.min(I,A,P)>$e||Math.max(u[m+2],u[m+6],u[m+10])*y+d*t[n+7]<r+.22)continue;let X=g*A-x*I,J=x*P-M*A,se=M*I-g*P;if(X>0&&J>0&&se>0||X<0&&J<0&&se<0||Zt(g,I,x,A)||Zt(x,A,M,P)||Zt(M,P,g,I))return!0}return!1}var js=class{constructor(e,t){this.world=e,this.epoch=t;for(let s of t.december?.barriers??[]){let[r,o,a,d,c]=s,l=$e+c;for(let f=Math.floor((Math.min(o,d)-l)/Be);f<=Math.floor((Math.max(o,d)+l)/Be);f++)for(let y=Math.floor((Math.min(r,a)-l)/Be);y<=Math.floor((Math.max(r,a)+l)/Be);y++){let u=1024*f+y;this.fences.has(u)||this.fences.set(u,[]),this.fences.get(u).push(s)}}let n=t.positions,i=k[t.index];for(let s=1;s<=e.meta.count;s++){let r=s*16;if(i<n[r+11]||i>=n[r+15])continue;let o=$(s);if(o[6]==="navigation"||o[0]==="reed")continue;let a=e.forms.get(o[0]);if(!a)continue;let d=this.tree(o)?Math.max(xi,$e+.23*n[r+4]):a.radius*Math.max(n[r+4],n[r+5])+$e,c=n[r],l=n[r+1];for(let f=Math.floor((l-d)/Be);f<=Math.floor((l+d)/Be);f++)for(let y=Math.floor((c-d)/Be);y<=Math.floor((c+d)/Be);y++){let u=1024*f+y,m=this.occupants.get(u)??[];m.push(s),this.occupants.set(u,m)}}}world;epoch;occupants=new Map;fences=new Map;tree(e){if(["garden-lime","orchard-apple","garden-spruce"].includes(e[0]))return!0;let t=e[6];return t==="tree"||t==="garden"||t==="grove"||t==="avenue"}free(e,t,n){let s=this.epoch.surface.level(e,t);if(s<=.18)return!1;for(let[o,a,d,c,l]of this.fences.get(wi(e,t))??[])if(Zt(o-e,a-t,d-e,c-t,$e+l))return!1;let r=this.epoch.positions;for(let o of this.occupants.get(wi(e,t))??[]){let a=o*16,d=$(o),c=e-r[a],l=t-r[a+1];if(this.tree(d)){if(c*c+l*l<Math.max(n,$e+.23*r[a+4])**2)return!1;continue}let f=this.world.forms.get(d[0]);if(f&&Ls(f,r,a,c,l,s-r[a+2]))return!1}return!0}},Bs=class{constructor(e,t){this.epochs=t,this.obstacles=Array.from(new Set(t),n=>new js(e,n))}epochs;obstacles;walkable(e,t,n=0){return this.obstacles.every(i=>i.free(e,t,n))}arrive(e){if(this.walkable(e.x,e.y))return e.tilt=-6,!0;let t=D(e.distance*.4,18,78);for(let n of[Math.min(xi,t*.12),0])for(let i of[1,.68,1.35,.4]){let s=t*i;for(let r of[0,11,-11,22,-22,45,-45,72,-72,100,-100,130,-130,180]){let o={...e,heading:e.heading+r};if(dt(o,0,-s),!this.walkable(o.x,o.y,n))continue;let a={...o},d=0;for(;d<s*.54&&(dt(a,0,1.5),!!this.walkable(a.x,a.y,n));)d+=1.5;if(!(d<s*.54))return Object.assign(e,o,{tilt:s>45?-15:-10}),!0}}return this.find(e)?(e.tilt=-4,!0):!1}find(e){if(this.walkable(e.x,e.y))return!0;for(let t=1;t<=180;t+=t<22?1:3){let n=Math.min(96,Math.ceil(t*5));for(let i=0;i<n;i++){let s={...e},r=i*Math.PI*2/n;if(dt(s,t*Math.sin(r),-t*Math.cos(r)),this.walkable(s.x,s.y))return e.x=s.x,e.y=s.y,!0}}return!1}move(e,t,n){let i={...e};dt(i,t,n);let s=Math.ceil(Math.hypot(t,n)/.22);if(!s)return;let r=(i.x-e.x)/s,o=(i.y-e.y)/s,a=(d,c)=>!this.walkable(d,c)||this.epochs.some(({surface:l})=>Math.abs(l.level(e.x,e.y)-l.level(d,c))>.25)?!1:(e.x=d,e.y=c,!0);for(let d=0;d<s&&!(!a(e.x+r,e.y+o)&&!(r&&a(e.x+r,e.y))&&(!o||!a(e.x,e.y+o)));d++);}},Te=h("city"),de=h("city-map"),Ai=["one","side","curtain"],Ce,le,qe,B={view:{...Mt},layout:"one",split:50,selected:0,active:"b"},Fn,_e,et=0,en=0,ki=0,Ct=0,Sn=0,Ei=0,tn=!1,nn=!1,sn=!1,pe=!1,Dt,It=0;function ze(e="",t,n=!1){clearTimeout(Ei);let i=h("city-status");i.hidden=!e,i.toggleAttribute("data-blocking",n),h("city-message").textContent=e;let s=p("city-retry");s.hidden=!t,s.onclick=t??null}function _t(){sn?ze("Показаны упрощённые модели. Часть деталей не загрузилась.",()=>{sn=!1,le?.retry(),ze()}):ze()}function zt(e){_e||!pe||(ze(e),Ei=window.setTimeout(_t,2900))}function $s(e){sn=e,!_e&&pe&&_t()}function Pt(){tn=!1,clearTimeout(ki);let e=p("city-play");e.replaceChildren(U("play")),S(e,"Запустить смену лет")}function Cn(){et=K[Q],Yt(B,et),document.querySelector("dialog[open]")||lt()}function Mi(e){e.set("mode","3d"),e.set("camera",Vt(B.view)),B.selected&&e.set("selected",String(B.selected)),B.layout!=="one"?e.set("view",B.layout):e.delete("view"),B.layout==="curtain"&&e.set("split",String(Math.round(B.split*10)/10)),h("city-pins").hidden&&e.set("labels","0")}function on(){clearTimeout(en),en=0,_e&&(_e.abort(),_e=void 0,Te.setAttribute("aria-busy","false"),_t())}function Ye(){Pt(),pe&&(on(),Dt(),Yt(B,K[Q]),et=K[Q])}function Dn(){pe=!1,Fn?.abort(),Fn=void 0,on(),Pt(),Dt(),cancelAnimationFrame(Ct),Ct=0,clearTimeout(Sn),nn=!1,qe=void 0,le?.dispose(),le=void 0,de.width=de.height=1;for(let e of["dates","renderer","view","selected"])delete de.dataset[e];h("city-pins").replaceChildren(),sn=!1,ze()}function In(e){for(let t of Te.querySelectorAll(".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam,#winter-tours"))t.inert=!e}function tt(e){let t=new URLSearchParams;Mi(t),Dn(),In(!1),Te.setAttribute("aria-busy","false"),ze(e,()=>{zn(t)},!0)}function qs(){Te.hidden||(It++,Dn(),R(),Te.hidden=!0,delete _.dataset.city)}function Xs(){Ye()}function Ke(){!pe||Ct||document.hidden||(Ct=requestAnimationFrame(()=>{if(Ct=0,le?.busy())return Ke();Ti()}))}function Ti(){if(!(!pe||!le||!Ce||document.hidden))try{le.draw(B,nn),ys(B,le),gs(B,Ce,le,Si),de.dataset.renderer="WebGL2",de.dataset.gardens=le.epochs.map(e=>e.gardens.join(" ")).join(","),de.dataset.dates=le.epochs.map(e=>k[e.index]).join(","),de.dataset.view=Vt(B.view),de.dataset.selected=String(B.selected)}catch{tt("Браузер прервал отрисовку карты. Повторите попытку.")}}function rn(){pe&&(Me(B.view)||(qe=void 0),nn=!0,Ke(),clearTimeout(Sn),Sn=window.setTimeout(()=>{nn=!1,Ke(),document.querySelector("dialog[open]")||lt()},145))}function Ri(e,t=!1){return!Ce||!le?!1:(qe=new Bs(Ce,le.epochs),(t?qe.arrive(B.view):qe.find(B.view))?(B.view.mode=e,Tt(B.view,Ce.meta),!0):(qe=void 0,!1))}function Vs(e){if(!pe)return;let t=B.view;if(_e||_t(),e==="map"||t.mode===e)Dt(),Gt(t);else if(e==="fly")t.distance=Me(t)?60:D(t.distance*.18,60,300),t.tilt=D(t.tilt,24,55),t.mode=e,zt("Меняйте высоту стрелками справа или клавишами + и −.");else if(Me(t))t.mode=e;else if(Ri(e,!0))zt("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");else{zt("Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.");return}de.focus({preventScroll:!0}),rn()}function Hs(e){if(!e||!Ce||!le)return;let t=le.epochs[B.layout==="one"||Q==="a"?0:1];e=Ze(e,t.index)??e;let n=e*16,s=(Ce.forms.get($(e)[0])?.radius??25)*Math.max(...t.positions.subarray(n+4,n+7)),r=de.clientWidth/Math.max(1,de.clientHeight)/(B.layout==="side"?2:1);B.view=Tt({x:t.positions[n],y:t.positions[n+1],distance:D(s*3.25/Math.min(1,Math.max(.5,r)),55,1200),heading:-30,tilt:39,mode:"map"},Ce.meta),qe=void 0}function _n(e={}){return{dates:{...K},layout:B.layout,active:Q,selected:B.selected,...e}}function Ot(e){return _n({dates:{...K,[Q]:e}})}function Ws(){if(tn){if(K[Q]===N)return Pt();ki=window.setTimeout(()=>{nt(Ot(K[Q]+1))},725)}}async function nt(e){let t=le;if(!t)return!1;on();let n=new AbortController;_e=n;let{dates:i}=e,s=e.layout==="one"?[i[e.active]]:[i.a,i.b],r=t.epochs.length===s.length&&t.epochs.every((o,a)=>o.index===s[a]);Te.setAttribute("aria-busy","true"),pe&&!r&&ze(`Загружаем ${s.map(o=>k[o]).join(" и ")}…`);try{r||await t.prepare(s,n.signal)}catch{if(_e!==n||le!==t)return!1;if(n.abort(),_e=void 0,Pt(),Te.setAttribute("aria-busy","false"),!pe)throw new Error("Initial terrain unavailable");return Cn(),ze("Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",()=>{nt(e)}),!1}if(_e!==n||le!==t)return!1;_e=void 0;try{let o=!pe;kt(k[i.a],k[i.b],e.active),B={...B,active:e.active,layout:e.layout,selected:e.selected},e.focus?Hs(e.selected):r||(qe=void 0);let a=!1;return Me(B.view)&&!qe&&!Ri(B.view.mode)&&(Dt(),Gt(B.view),a=!0),Te.setAttribute("aria-busy","false"),pe=!0,o&&In(!0),_t(),Cn(),Ti(),pe?(a&&zt("Берег изменился. Камера поднялась над городом."),Ws(),!0):!1}catch{return tt("Не удалось показать выбранный вид. Откройте карту снова."),!1}}function Ut(e,t=!1){if(!pe)return;Pt(),on(),At(),et=D(e,0,N),Yt(B,et);let n=()=>{nt(Ot(et))};t?en=window.setTimeout(n,90):n()}function Fi(e){Ye(),kt(k[K.a],k[K.b],e),B.active=e,Cn()}function Si(e,t,n){!le||!pe||(Fi(n),e===Nn&&k[t]===2026?(p("city-places").click(),h("winter-notes").open=!0):e>0&&Ce&&e<=Ce.meta.count?xt(e,t):(B.selected=0,lt(),Ke(),zt("Нажмите на постройку, дерево или судно, чтобы открыть историю.")))}function Gs(e,t){if(!(!le||!pe))try{let n=le.pick(e,t);n&&Si(n.row,n.index,n.side)}catch{tt("Не удалось прочитать карту. Попробуйте открыть её снова.")}}async function zn(e){let t=v.city;if(!t)return!1;let n=++It;Te.hidden||Dn(),_.dataset.city="true",Te.hidden=!1,Te.setAttribute("aria-busy","true");let i=Ai.find(c=>c===e.get("view"))??(e.has("compare")&&!e.has("mode")?"side":"one"),s=Number(e.get("split")??50),r=Number.isFinite(s)?D(s,0,100):50;B={layout:i,active:Q,split:r,selected:0,view:kn(e.get("camera"),t,wn(de.clientWidth,de.clientHeight))};let o=e.get("winter");k[K[Q]]===2026&&!e.has("camera")&&Object.hasOwn(v.december,o)&&(B.view=Tn(o,i));let a=e.get("labels")!=="0";T(p("city-names"),a),h("city-pins").hidden=!a,h("city-seam").hidden=!0,h("city-stick").hidden=!0,Yt(B,K[Q]),In(!1),R({save:Mi,stop:Ye,choose:Ut,inspect:(c,l)=>nt({...Ot(l),selected:c})}),ze("Открываем 3D-карту Ярославля…",void 0,!0);let d=new AbortController;Fn=d;try{if(!de.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1}))return tt("3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."),!1;if(!window.isSecureContext||!crypto.subtle)return tt("Откройте атлас через HTTPS, на localhost или из автономного файла."),!1;let c=performance.now(),l=0,f=0,y=x=>{l+=x;let M=Math.floor(l/1e6);n!==It||d.signal.aborted||M<=f||performance.now()-c<3500||(f=M,ze(`Загружаем 3D-карту… Получено ${M} МБ`,void 0,!0))},u=Ce??await hs.load(d.signal,y);if(d.signal.aborted||n!==It)return!1;Ce=u,le=new Ns(de,u,Ke,$s);let m=Number(e.get("focus")??e.get("selected")),g=Number.isSafeInteger(m)&&m>0&&m<=t.count?m:0;return await nt(_n({selected:g,focus:e.has("focus")}))}catch{return n===It&&!d.signal.aborted&&(d.abort(),tt(v.offline?"Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком.":"Не удалось загрузить 3D-карту. Проверьте подключение и нажмите «Повторить».")),!1}}function Ys(e,t){if(z){Ye(),nt({...Ot(t),selected:e,focus:!0});return}let n={...K,[Q]:t};kt(k[n.a],k[n.b],Q),zn(new URLSearchParams({focus:String(e)}))}function Ks(){if(!v.city)return;p("city-guide").onclick=()=>vt("city-help"),p("city-search").onclick=()=>ni(),p("city-dates").onclick=Jn,p("city-prev").onclick=()=>Ut(et-1),p("city-next").onclick=()=>Ut(et+1),p("city-names").onclick=()=>{let t=h("city-pins");t.hidden=!t.hidden,T(p("city-names"),!t.hidden),lt(),Ke()};for(let t of["a","b"])p(`city-${t}`).onclick=()=>{B.layout==="one"?Jn():Fi(t)};for(let t of Ai)p(`city-${t}`).onclick=()=>{Ye(),nt(_n({layout:t}))};let e=w("city-year");e.oninput=()=>Ut(e.valueAsNumber,!0),e.onchange=()=>{en&&Ut(e.valueAsNumber)},p("city-play").onclick=()=>{if(tn)return Ye();Ye(),tn=!0;let t=p("city-play");t.replaceChildren(U("pause")),S(t,"Приостановить смену лет"),nt(Ot(K[Q]===N?0:K[Q]+1))},vs(t=>{B.view=t,B.selected=0,rn()},t=>{B.split=t,rn()}),Dt=us(de,{current:()=>le&&pe?{renderer:le,display:B,streets:qe}:void 0,move:rn,travel:Vs,exit:Xs,pick:Gs}),de.addEventListener("webglcontextlost",t=>{t.preventDefault(),Te.hidden||tt("Графическая память недоступна. После восстановления нажмите «Повторить».")}),de.addEventListener("webglcontextrestored",()=>{!Te.hidden&&!pe&&tt("Графика восстановлена. Сейчас можно открыть карту снова.")}),window.addEventListener("resize",Ke),document.addEventListener("visibilitychange",()=>{z&&(document.hidden?Ye():Ke())})}function Js(){let e=h("download");e.download="yaroslavl-centre.json.gz",e.href=Ae("centre.json.gz"),V(h("bibliography"),Object.keys(v.sources));for(let t of document.querySelectorAll("dialog")){let n=t.querySelector(".close");n&&(n.onclick=()=>t.close()),t.addEventListener("click",i=>{if(i.target!==t)return;let s=t.getBoundingClientRect();(i.clientX<s.left||i.clientX>s.right||i.clientY<s.top||i.clientY>s.bottom)&&t.close()})}}var Pn=0,Ci=Promise.resolve();async function Di(e){let t=++Pn;z?.stop(),At();let n=document.querySelectorAll("dialog[open]");if(n.length&&(Ci=Promise.all(Array.from(n,f=>new Promise(y=>{f.addEventListener("close",()=>y(),{once:!0}),f.close()})))),await Ci,t!==Pn)return;let i=new URLSearchParams(e);qs();let[s,r]=(i.get("compare")??"1010,2026").split(",").map(Number);kt(s,r,i.get("active")==="a"?"a":"b");let o=i.get("garden"),a=Number(i.get("year"));if(!i.has("year")&&Object.hasOwn(v.december,i.get("winter"))&&(a=2026),o&&Object.hasOwn(v.landscape,o)){let[f,y]=v.landscape[o];(!k.includes(a)||a<f||a>=y)&&(a=k.find(u=>f<=u&&u<y)),i.set("camera",v.gardenFocus[o].camera.join(","))}k.includes(a)&&kt(Q==="a"?a:k[K.a],Q==="b"?a:k[K.b],Q);let d=zn(i);if(e==="roadmap"){vt("city-help");let f=h("roadmap");return f.open=!0,f.querySelector("summary").focus(),f.scrollIntoView(),d}if(!await d||t!==Pn)return;let c=i.get("object")??e,l=Object.hasOwn(v.sites,c)?v.sites[c].row:Number(c);Object.hasOwn(v.essays,c)?await Vn(c):Number.isInteger(l)&&l>0&&l<=v.city.count&&await xt(l,k.includes(a)?ie(a):K[Q],!k.includes(a))}function Qs(){Zi(),rs(),Qi(Ys),Ks(),Js(),window.addEventListener("hashchange",e=>{Di(new URL(e.newURL).hash.slice(1))}),Di(location.hash.slice(1))}Qs()})();})();
