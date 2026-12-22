"use strict";
(() => {
  // resources.ts
  function element(id) {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing element ${id}`);
    return el;
  }
  var button = (id) => element(id);
  var input = (id) => element(id);
  var picture = (id) => element(id);
  var dialog = (id) => element(id);
  var $doc = document.documentElement;
  var clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi));
  var num = (n) => n.toLocaleString("ru-RU", { maximumFractionDigits: 1 });
  var pressed = (el, state) => el.setAttribute("aria-pressed", String(state));
  var setLabel = (el, label2) => {
    el.setAttribute("aria-label", label2);
    el.title = label2;
  };
  var edition = JSON.parse(
    element("edition").textContent ?? ""
  );
  var years = edition.calendar;
  var latest = years.length - 1;
  function make(tag, text, cls) {
    const el = document.createElement(tag);
    if (text !== void 0) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  }
  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(svg.namespaceURI, "use");
    use.setAttribute("href", `#i-${name}`);
    svg.append(use);
    return svg;
  }
  function link(target, name, url) {
    const a = make("a", name);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    target.append(a);
  }
  function sources(target, ids) {
    target.replaceChildren();
    for (const id of new Set(ids)) {
      const [name, url] = edition.sources[id];
      link(target, name, url);
    }
  }
  function nearest(year) {
    let best = 0;
    for (let i = 1; i < years.length; i++)
      if (Math.abs(years[i] - year) < Math.abs(years[best] - year)) best = i;
    return best;
  }
  function slider(el, index) {
    el.max = String(latest);
    el.value = String(index);
    el.setAttribute("aria-valuetext", `${String(years[index])} год`);
    el.style.setProperty("--fill", `${100 * index / latest}%`);
  }
  function dataAsset(name, mime) {
    return `data:${mime};base64,${element(`asset-${name}`).textContent}`;
  }
  function asset(name) {
    if (!Object.hasOwn(edition.assets, name)) throw new Error("Unknown asset");
    if (edition.offline)
      return dataAsset(
        name,
        name.endsWith(".webp") ? "image/webp" : name.endsWith(".jpg") ? "image/jpeg" : "application/gzip"
      );
    return `${edition.path + name}?v=${edition.assets[name].slice(0, 16)}`;
  }
  var cityShot = (i) => asset(`${years[i]}.webp`);
  var portrait = (id) => asset(`model-${id}.webp`);
  function binary(base64) {
    const str = atob(base64);
    const buf = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) buf[i] = str.charCodeAt(i);
    return buf.buffer;
  }
  async function inflate(name, signal) {
    signal?.throwIfAborted();
    const controller = new AbortController();
    const cancel = () => controller.abort();
    signal?.addEventListener("abort", cancel, { once: true });
    const timeout = setTimeout(() => controller.abort(), 3e4);
    try {
      let stream;
      if (edition.offline) {
        stream = new Blob([
          binary(element(`asset-${name}`).textContent ?? "")
        ]).stream();
      } else {
        const response = await fetch(asset(name), { signal: controller.signal });
        if (!response.ok || !response.body)
          throw new Error("Unavailable resource");
        stream = response.body;
      }
      return await new Response(
        stream.pipeThrough(new DecompressionStream("gzip"))
      ).arrayBuffer();
    } finally {
      clearTimeout(timeout);
      signal?.removeEventListener("abort", cancel);
    }
  }
  async function decoded(name) {
    const raw = await inflate(name);
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(raw));
  }
  var indexData;
  var bookPending;
  function loadProfiles() {
    if (!bookPending) {
      bookPending = decoded("profiles.bin").then((p) => {
        if (p.objects.length !== edition.count + 1)
          throw new Error("Inconsistent index");
        for (const [key, site] of Object.entries(edition.sites))
          if (p.objects[site.row]?.[0] !== key)
            throw new Error("Inconsistent object");
        for (const [old, id] of Object.entries(p.redirects)) {
          if (!p.objects[Number(old)] || !p.objects[id] || p.redirects[id])
            throw new Error("Inconsistent replacement");
        }
        indexData = p;
        return p;
      }).catch((e) => {
        bookPending = void 0;
        throw e;
      });
    }
    return bookPending;
  }
  function place(id) {
    const item2 = indexData.objects[id];
    if (!item2) throw new Error("Unknown object");
    return item2;
  }
  var Coverage = class {
    buffer;
    patches = [];
    current;
    map;
    visible;
    constructor(data, number) {
      const u = new Uint32Array(data);
      const [first, width, height, count] = u;
      if (first !== number * edition.chunk || width !== edition.width || height !== edition.height || count !== Math.min(edition.chunk, years.length - first))
        throw new Error("Coverage header");
      this.buffer = u;
      this.map = u.slice(4, 4 + width * height);
      this.current = first;
      let p = 4 + width * height;
      for (let i = 1; i < count; i++) {
        const n = u[p];
        if (n > width * height || p + 1 + 2 * n > u.length)
          throw new Error("Coverage delta");
        this.patches[first + i] = p;
        p += 1 + n * 2;
      }
      if (p !== u.length) throw new Error("Coverage size");
    }
    move(index) {
      const u = this.buffer;
      while (this.current !== index) {
        const fwd = index > this.current;
        const start2 = this.patches[this.current + (fwd ? 1 : 0)];
        if (start2 === void 0) throw new Error("Coverage range");
        const n = u[start2];
        let cell = 0;
        for (let i = start2 + 1; i <= start2 + n; i++) {
          cell += u[i];
          if (cell >= this.map.length) throw new Error("Coverage offset");
          this.map[cell] ^= u[i + n];
        }
        this.current += fwd ? 1 : -1;
        this.visible = void 0;
      }
      return this.map;
    }
    select(index, at) {
      const ix = Math.floor(clamp(at.x * edition.width, 0, edition.width - 1));
      const iy = Math.floor(clamp(at.y * edition.height, 0, edition.height - 1));
      return this.move(index)[iy * edition.width + ix];
    }
    present(index) {
      const map = this.move(index);
      if (!this.visible) {
        this.visible = new Uint8Array(edition.count + 1);
        for (const row of map) this.visible[row] = 1;
      }
      return this.visible;
    }
    marker(index, id) {
      const map = this.move(index), w = edition.width;
      const start2 = map.indexOf(id);
      if (start2 < 0) return;
      const end = map.lastIndexOf(id);
      let mx = 0, my = 0, count = 0;
      for (let i = start2; i <= end; i++) {
        if (map[i] !== id) continue;
        mx += i % w;
        my += Math.floor(i / w);
        count++;
      }
      mx /= count;
      my /= count;
      let near = Infinity, at = start2;
      for (let i = start2; i <= end; i++) {
        if (map[i] !== id) continue;
        const d = (i % w - mx) ** 2 + (Math.floor(i / w) - my) ** 2;
        if (d < near) {
          near = d;
          at = i;
        }
      }
      return {
        x: (0.5 + at % w) / w,
        y: (0.5 + Math.floor(at / w)) / edition.height
      };
    }
  };
  var chunks = /* @__PURE__ */ new Map();
  function coverage(index) {
    const key = Math.floor(index / edition.chunk);
    const old = chunks.get(key);
    if (old) return old;
    const pending = inflate(`pick-${key}.bin`).then((raw) => new Coverage(raw, key)).catch((error) => {
      if (chunks.get(key) === pending) chunks.delete(key);
      throw error;
    });
    if (chunks.size >= 3) chunks.delete(chunks.keys().next().value ?? -1);
    chunks.set(key, pending);
    return pending;
  }
  function pin(el, pt) {
    el.hidden = !pt;
    if (pt) {
      el.style.left = `${pt.x * 100}%`;
      el.style.top = `${pt.y * 100}%`;
    }
  }
  function relativePoint(el, event) {
    const rect = el.getBoundingClientRect();
    return {
      x: (event.clientX - rect.x) / rect.width,
      y: (event.clientY - rect.y) / rect.height
    };
  }
  var Shot = class {
    constructor(node) {
      this.node = node;
    }
    node;
    epoch = 0;
    shown = -1;
    cancel() {
      this.epoch++;
    }
    async set(index) {
      const commit = await this.prepare(index);
      return commit?.() ?? false;
    }
    async prepare(index) {
      const request = ++this.epoch;
      if (index === this.shown) return () => this.epoch === request;
      const source = cityShot(index);
      const tmp = new Image();
      tmp.src = source;
      try {
        await tmp.decode();
      } catch (e) {
        if (this.epoch === request) throw e;
        return void 0;
      }
      return () => {
        if (this.epoch !== request) return false;
        this.node.src = source;
        this.node.alt = `Ярославль в ${String(years[index])} году`;
        this.shown = index;
        return true;
      };
    }
  };

  // map.ts
  var zoomDialog = dialog("magnify");
  var viewport = element("viewport");
  var mapBox = element("map-box");
  var focusShot = new Shot(picture("focus-map"));
  var held = /* @__PURE__ */ new Map();
  var zoomCamera = { width: 0, left: 0, top: 0, scale: 1 };
  var baseWidth = () => Math.min(
    viewport.clientWidth,
    viewport.clientHeight * edition.width / edition.height
  );
  function mapView() {
    const state = zoomCamera, w = state.width, h = w * edition.height / edition.width;
    const right = viewport.clientWidth - w, bottom = viewport.clientHeight - h;
    state.left = right > 0 ? right / 2 : clamp(state.left, right, 0);
    state.top = bottom > 0 ? bottom / 2 : clamp(state.top, bottom, 0);
    mapBox.style.width = `${w}px`;
    mapBox.style.transform = `translate3d(${state.left}px,${state.top}px,0)`;
    button("bigger").disabled = state.scale >= 10;
    button("smaller").disabled = state.scale <= 1;
  }
  function mapCentre() {
    return { x: viewport.clientWidth / 2, y: viewport.clientHeight / 2 };
  }
  function setMapTarget(point, scale) {
    const centre2 = mapCentre();
    zoomCamera.scale = scale;
    zoomCamera.width = baseWidth() * scale;
    zoomCamera.left = centre2.x - point.x * zoomCamera.width;
    zoomCamera.top = centre2.y - point.y * zoomCamera.width * edition.height / edition.width;
    mapView();
  }
  function adjustMap(factor, pivot = mapCentre()) {
    const state = zoomCamera;
    state.scale = clamp(state.scale * factor, 1, 10);
    const width = baseWidth() * state.scale;
    const ratio = width / Math.max(1, state.width);
    state.left = pivot.x - (pivot.x - state.left) * ratio;
    state.top = pivot.y - (pivot.y - state.top) * ratio;
    state.width = width;
    mapView();
  }
  async function openMap(index, point, mark = false) {
    if (index < 0) return;
    showDialog("magnify");
    mapBox.hidden = true;
    element("magnify-title").textContent = `${String(years[index])} год`;
    const msg = element("magnify-hint");
    msg.textContent = "Загружаем снимок…";
    try {
      if (!await focusShot.set(index) || !zoomDialog.open) return;
      msg.textContent = "Перетащите снимок или выберите объект. Масштаб меняют колесо мыши и два пальца.";
      pin(element("focus-point"), mark ? point : void 0);
      mapBox.hidden = false;
      setMapTarget(point ?? { x: 0.5, y: 0.5 }, mark ? 5 : point ? 3 : 1.55);
    } catch {
      msg.textContent = problem;
    }
  }
  function setupMap() {
    let start2;
    viewport.onpointerdown = (e) => {
      if (e.button !== 0 || mapBox.hidden) return;
      viewport.setPointerCapture(e.pointerId);
      const p = { x: e.clientX, y: e.clientY };
      start2 = held.size ? void 0 : p;
      held.set(e.pointerId, p);
    };
    viewport.onpointermove = (e) => {
      const previous = held.get(e.pointerId);
      if (!previous) return;
      const next = { x: e.clientX, y: e.clientY };
      if (start2 && Math.hypot(next.x - start2.x, next.y - start2.y) > 4)
        start2 = void 0;
      const rect = viewport.getBoundingClientRect();
      const second = [...held.values()].find((p) => p !== previous);
      if (second) {
        const ratio = Math.hypot(next.x - second.x, next.y - second.y) / Math.max(1, Math.hypot(previous.x - second.x, previous.y - second.y));
        adjustMap(ratio, {
          x: (next.x + second.x) * 0.5 - rect.left,
          y: (next.y + second.y) * 0.5 - rect.top
        });
      } else if (!start2) {
        zoomCamera.left += next.x - previous.x;
        zoomCamera.top += next.y - previous.y;
        mapView();
      }
      held.set(e.pointerId, next);
    };
    viewport.onpointerup = (e) => {
      if (held.has(e.pointerId) && start2) {
        const pt = relativePoint(focusShot.node, e);
        if (pt.x >= 0 && pt.x < 1 && pt.y >= 0 && pt.y < 1)
          void selectPoint(focusShot.shown, pt);
      }
      start2 = void 0;
      held.delete(e.pointerId);
    };
    viewport.onpointercancel = viewport.onlostpointercapture = (e) => {
      held.delete(e.pointerId);
      start2 = void 0;
    };
    viewport.onwheel = (e) => {
      e.preventDefault();
      const rect = viewport.getBoundingClientRect();
      adjustMap(Math.exp(-clamp(e.deltaY, -180, 180) * 2e-3), {
        x: e.clientX - rect.x,
        y: e.clientY - rect.y
      });
    };
    viewport.onkeydown = (e) => {
      if (e.key === "ArrowLeft") zoomCamera.left += 45;
      else if (e.key === "ArrowRight") zoomCamera.left -= 45;
      else if (e.key === "ArrowUp") zoomCamera.top += 45;
      else if (e.key === "ArrowDown") zoomCamera.top -= 45;
      else if (e.key === "+" || e.key === "=") adjustMap(1.34);
      else if (e.key === "-") adjustMap(1 / 1.34);
      else return;
      e.preventDefault();
      mapView();
    };
    button("fit").onclick = () => setMapTarget({ x: 0.5, y: 0.5 }, 1);
    button("smaller").onclick = () => adjustMap(1 / 1.34);
    button("bigger").onclick = () => adjustMap(1.34);
    new ResizeObserver(() => {
      if (zoomDialog.open && zoomCamera.width > 0) adjustMap(1);
    }).observe(viewport);
    zoomDialog.addEventListener("close", () => {
      held.clear();
      focusShot.cancel();
      beginSelection();
    });
  }

  // mesh.ts
  function unpack(data, angle) {
    const v = new DataView(data);
    if (v.byteLength < 32 || v.getUint32(0, true) !== 827474265)
      throw new Error("Model header");
    const groups = v.getUint32(4, true);
    const size = [20, 24, 28].map((offset2) => v.getFloat32(offset2, true));
    const max = Math.max(...size);
    if (!Number.isFinite(max) || Math.min(...size) <= 0)
      throw new Error("Model dimensions");
    const count = (v.byteLength - 32 - 8 * groups) / 6;
    if (count <= 0 || count > 12e5 || count % 3 !== 0 || groups > 256)
      throw new Error("Model size");
    const vertices = new Float32Array(7 * (count + 6));
    let offset = 32, write = 0;
    for (let i = 0; i < groups; i++) {
      const n = v.getUint32(offset, true);
      if (n % 3 !== 0 || offset + 8 + n * 6 > v.byteLength)
        throw new Error("Material size");
      const r = v.getUint8(offset + 4) / 255, g = v.getUint8(offset + 5) / 255, b = v.getUint8(offset + 6) / 255, m = v.getUint8(offset + 7) / 255;
      offset += 8;
      for (let j = 0; j < n; j++) {
        for (let a = 0; a < 3; a++) {
          vertices[write++] = (v.getUint16(offset, true) / 32767.5 - 1) * size[a] / max;
          offset += 2;
        }
        vertices[write++] = r;
        vertices[write++] = g;
        vertices[write++] = b;
        vertices[write++] = m;
      }
    }
    if (offset !== v.byteLength || write !== 7 * count)
      throw new Error("Model length");
    for (const [x, y] of [
      [-5, -5],
      [5, -5],
      [5, 5],
      [5, 5],
      [-5, 5],
      [-5, -5]
    ]) {
      vertices.set([x, y, -size[2] / max - 2e-3, 0, 0, 0, -1], write);
      write += 7;
    }
    return { vertices, count, angle };
  }
  async function meshFor(key) {
    if (Object.hasOwn(indexData.houses, key)) {
      const pack = indexData.houses[key][9];
      const dict = await decoded(`houses-${pack}.bin`);
      if (!Object.hasOwn(dict, key)) throw new Error("Model missing from pack");
      return unpack(binary(dict[key]), -25);
    }
    const raw = await inflate(`mesh-${key}.bin`);
    return unpack(raw, edition.models[key].view);
  }
  function basis(view) {
    return [
      Math.sin(view.yaw),
      Math.cos(view.yaw),
      Math.sin(view.pitch),
      Math.cos(view.pitch)
    ];
  }
  function fit(mesh, width, height, view) {
    const [s, c, u, v] = basis(view);
    const xyz = mesh.vertices;
    let left = Infinity, right = -Infinity, upper = -Infinity, lower = Infinity;
    for (let i = 0; i < mesh.count * 7; i += 7) {
      const x = xyz[i], y = xyz[i + 1], z = xyz[i + 2];
      const px = c * x - s * y, py = (s * x + c * y) * u + z * v;
      left = Math.min(left, px);
      right = Math.max(right, px);
      upper = Math.max(upper, py);
      lower = Math.min(lower, py);
    }
    const pixels = Math.min(
      0.81 * width / Math.max(0.3, right - left),
      0.78 * height / Math.max(0.38, upper - lower)
    ) * view.zoom;
    return [
      2 * pixels / width,
      2 * pixels / height,
      -(left + right) * pixels / width,
      -(lower + upper) * pixels / height
    ];
  }
  var vertexShader = `#version 300 es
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
}`;
  var fragmentShader = `#version 300 es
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
}`;
  function gpuRenderer(canvas, gl) {
    function pipeline(fragment) {
      const prog = gl.createProgram();
      if (!prog) throw new Error("Program");
      for (const [type, body] of [
        [gl.VERTEX_SHADER, vertexShader],
        [gl.FRAGMENT_SHADER, fragment]
      ]) {
        const shader = gl.createShader(type);
        if (!shader) throw new Error("Shader");
        gl.shaderSource(shader, body);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
          throw new Error(gl.getShaderInfoLog(shader) ?? "Shader");
        gl.attachShader(prog, shader);
        gl.deleteShader(shader);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
        throw new Error("Could not link shaders");
      return {
        prog,
        basis: gl.getUniformLocation(prog, "basis"),
        scale: gl.getUniformLocation(prog, "scale"),
        pass: gl.getUniformLocation(prog, "shadowPass")
      };
    }
    const depth = pipeline(
      "#version 300 es\nprecision highp float;\nvoid main(){}"
    );
    const image = pipeline(fragmentShader);
    const target = gl.createFramebuffer();
    const map = gl.createTexture();
    const buffer = gl.createBuffer();
    if (!target || !map || !buffer) throw new Error("Graphics allocation");
    const side = Math.min(1536, gl.getParameter(gl.MAX_TEXTURE_SIZE));
    gl.bindTexture(gl.TEXTURE_2D, map);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.DEPTH_COMPONENT24,
      side,
      side,
      0,
      gl.DEPTH_COMPONENT,
      gl.UNSIGNED_INT,
      null
    );
    for (const p of [gl.TEXTURE_MAG_FILTER, gl.TEXTURE_MIN_FILTER])
      gl.texParameteri(gl.TEXTURE_2D, p, gl.LINEAR);
    for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_COMPARE_MODE,
      gl.COMPARE_REF_TO_TEXTURE
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.DEPTH_ATTACHMENT,
      gl.TEXTURE_2D,
      map,
      0
    );
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
      throw new Error("Shadow buffer");
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.enable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    for (const [i, n, start2] of [
      [0, 3, 0],
      [1, 4, 12]
    ]) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, start2);
    }
    let model;
    return {
      kind: "webgl2",
      upload(mesh) {
        model = mesh;
        gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
      },
      render(view) {
        const { width: w, height: h } = canvas;
        const axes = basis(view);
        gl.bindTexture(gl.TEXTURE_2D, null);
        gl.useProgram(depth.prog);
        gl.uniform1i(depth.pass, 1);
        gl.uniform4fv(depth.basis, axes);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target);
        gl.viewport(0, 0, side, side);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, model.count);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.bindTexture(gl.TEXTURE_2D, map);
        gl.useProgram(image.prog);
        gl.uniform1i(image.pass, 0);
        gl.uniform4fv(image.basis, axes);
        gl.uniform4fv(image.scale, fit(model, w, h, view));
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        const count = view.pitch > 0 ? model.count + 6 : model.count;
        gl.drawArrays(gl.TRIANGLES, 0, count);
      }
    };
  }
  function rasterRenderer(canvas) {
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Missing renderer");
    let mesh;
    let screen;
    return {
      kind: "canvas2d",
      upload(model) {
        mesh = model;
        screen = new Float32Array(3 * model.count);
      },
      render(view) {
        const [s, c, u, v] = basis(view);
        const { width: w, height: h } = canvas;
        const pixels = context.createImageData(w, h);
        const z = new Float32Array(w * h).fill(Infinity);
        const [sx, sy, dx, dy] = fit(mesh, w, h, view);
        const a = mesh.vertices;
        const b = screen;
        for (let i = 0, j = 0; i < mesh.count * 7; i += 7, j += 3) {
          const along = s * a[i] + c * a[i + 1];
          b[j] = (1 + dx + sx * (c * a[i] - s * a[i + 1])) * 0.5 * w;
          b[j + 1] = (1 - dy - sy * (u * along + v * a[i + 2])) * 0.5 * h;
          b[j + 2] = v * along - u * a[i + 2];
        }
        for (let k = 0, paint2 = 3; k < b.length; k += 9, paint2 += 21) {
          const x = b[k], y = b[k + 1], depth = b[k + 2];
          const ax = b[k + 3] - x, ay = b[k + 4] - y, az = b[k + 5] - depth;
          const bx = b[k + 6] - x, by = b[k + 7] - y, bz = b[k + 8] - depth;
          const det = ax * by - ay * bx;
          if (Math.abs(det) < 0.01) continue;
          const l = Math.max(0, Math.floor(Math.min(x, b[k + 3], b[k + 6])));
          const r = Math.min(w - 1, Math.ceil(Math.max(x, b[k + 3], b[k + 6])));
          const t = Math.max(0, Math.floor(Math.min(y, b[k + 4], b[k + 7])));
          const f = Math.min(h - 1, Math.ceil(Math.max(y, b[k + 4], b[k + 7])));
          const nx = (az * by - ay * bz) / det * sx * w / 2;
          const ny = (ax * bz - az * bx) / det * sy * h / 2;
          const lit = Math.max(
            0,
            (0.59 * nx + 0.61 * ny + 0.53) / Math.sqrt(nx * nx + ny * ny + 1)
          );
          const shade = 255 * (0.66 + 0.48 * lit);
          const red = a[paint2] * shade, green = a[paint2 + 1] * shade, blue = a[paint2 + 2] * shade;
          for (let j = t; j <= f; j++)
            for (let i = l; i <= r; i++) {
              const px = i + 0.5 - x, py = j + 0.5 - y;
              const m = (px * by - py * bx) / det;
              if (m < 0 || m > 1) continue;
              const n = (ax * py - ay * px) / det;
              if (n < 0 || n + m > 1) continue;
              const point = w * j + i, value = depth + az * m + bz * n;
              if (z[point] <= value) continue;
              z[point] = value;
              pixels.data[4 * point] = red;
              pixels.data[4 * point + 1] = green;
              pixels.data[4 * point + 2] = blue;
              pixels.data[4 * point + 3] = 255;
            }
        }
        context.putImageData(pixels, 0, 0);
      }
    };
  }
  var Inspector = class {
    surface = element("model");
    engine;
    mesh;
    view = { yaw: 0, pitch: 0.35, zoom: 1 };
    key = "";
    revision = 0;
    scheduled = 0;
    pointers = /* @__PURE__ */ new Map();
    contextView = false;
    container = element("viewer");
    spin = element("spin");
    preview = picture("still");
    chooser = element("viewer-choice");
    constructor() {
      button("closer").onclick = () => this.scale(1.17);
      button("farther").onclick = () => this.scale(1 / 1.17);
      button("initial").onclick = () => this.reset();
      button("rotate").onclick = () => {
        if (!this.mesh && this.failed) {
          this.contextView = false;
          void this.set(this.key);
        } else this.show(false);
      };
      button("district").onclick = () => this.show(true);
      button("places").onclick = () => this.show(true);
      element("place-note").textContent = edition.places.caption;
      button("screen").onclick = () => this.expand(!this.expanded());
      new ResizeObserver(() => this.requestDraw()).observe(element("model-area"));
      this.bind();
    }
    bind() {
      const c = this.surface;
      c.onpointerdown = (e) => {
        if (e.button !== 0) return;
        c.setPointerCapture(e.pointerId);
        this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      };
      c.onpointermove = (e) => {
        const p = this.pointers.get(e.pointerId);
        if (!p) return;
        const current = { x: e.clientX, y: e.clientY };
        if (this.pointers.size === 1) {
          this.view.yaw += (current.x - p.x) * 0.011;
          this.view.pitch = clamp(
            this.view.pitch + (current.y - p.y) * 9e-3,
            -0.18,
            1.53
          );
          this.requestDraw();
        } else {
          const other2 = [...this.pointers.values()].find((q) => q !== p);
          if (other2)
            this.scale(
              Math.hypot(current.x - other2.x, current.y - other2.y) / Math.max(1, Math.hypot(p.x - other2.x, p.y - other2.y))
            );
        }
        this.pointers.set(e.pointerId, current);
      };
      c.onpointercancel = c.onpointerup = c.onlostpointercapture = (e) => {
        this.pointers.delete(e.pointerId);
      };
      c.onwheel = (e) => {
        e.preventDefault();
        this.scale(Math.exp(-clamp(e.deltaY, -150, 150) * 2e-3));
      };
      c.onkeydown = (e) => {
        if (e.key === "ArrowLeft") this.view.yaw -= 0.22;
        else if (e.key === "ArrowRight") this.view.yaw += 0.22;
        else if (e.key === "ArrowDown")
          this.view.pitch = clamp(this.view.pitch + 0.14, -0.18, 1.53);
        else if (e.key === "ArrowUp")
          this.view.pitch = clamp(this.view.pitch - 0.14, -0.18, 1.53);
        else if (e.key === "+" || e.key === "=") this.scale(1.17);
        else if (e.key === "-") this.scale(1 / 1.17);
        else if (e.key === "Home") this.reset();
        else return;
        e.preventDefault();
        this.requestDraw();
      };
      c.addEventListener(
        "webglcontextlost",
        (event) => {
          event.preventDefault();
          this.fallback();
          this.requestDraw();
        },
        { once: true }
      );
    }
    fallback() {
      const next = this.surface.cloneNode(false);
      this.surface.replaceWith(next);
      this.surface = next;
      this.bind();
      this.engine = rasterRenderer(this.surface);
      this.surface.dataset.renderer = this.engine.kind;
      if (this.mesh) this.engine.upload(this.mesh);
    }
    init() {
      if (this.engine) return this.engine;
      const gl = this.surface.getContext("webgl2", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: false
      });
      if (gl) {
        try {
          this.engine = gpuRenderer(this.surface, gl);
        } catch {
          this.fallback();
        }
      } else this.engine = rasterRenderer(this.surface);
      if (!this.engine) throw new Error("No 3D context");
      this.surface.dataset.renderer = this.engine.kind;
      return this.engine;
    }
    reset() {
      this.view = {
        yaw: (this.mesh?.angle ?? 0) * Math.PI / 180,
        pitch: 0.37,
        zoom: 1
      };
      this.requestDraw();
    }
    scale(factor) {
      this.view.zoom = clamp(this.view.zoom * factor, 0.48, 4.2);
      this.requestDraw();
    }
    requestDraw() {
      if (this.scheduled || !this.mesh || this.contextView) return;
      this.scheduled = requestAnimationFrame(() => {
        this.scheduled = 0;
        if (this.contextView || !this.mesh || !this.engine || !this.surface.clientWidth)
          return;
        const c = this.surface;
        const maxPixels = this.engine.kind === "webgl2" ? 28e5 : 134e4;
        const ratio = Math.min(
          2,
          Math.max(window.devicePixelRatio || 1, this.pointers.size ? 1 : 2),
          Math.sqrt(maxPixels / (c.clientWidth * c.clientHeight))
        );
        const w = Math.round(c.clientWidth * ratio), h = Math.round(c.clientHeight * ratio);
        if (c.width !== w) c.width = w;
        if (c.height !== h) c.height = h;
        this.engine.render(this.view);
        c.dataset.angle = this.view.yaw.toFixed(5);
        c.dataset.zoom = this.view.zoom.toFixed(3);
      });
    }
    show(contextView) {
      this.contextView = contextView;
      const still = contextView || !this.mesh;
      this.surface.hidden = still;
      element("model-area").querySelector(".orbit-controls")?.toggleAttribute("hidden", still);
      this.preview.hidden = !still;
      const mapOpen = contextView && edition.places.entries.includes(this.key);
      this.container.classList.toggle("places", mapOpen);
      element("place-note").hidden = !mapOpen;
      if (mapOpen) {
        this.preview.src = asset("landmarks.webp");
        this.preview.alt = edition.places.alt;
        this.spin.textContent = "";
      } else if (contextView) {
        this.preview.src = asset(`city-${this.key}.webp`);
        this.preview.alt = "Вид в городской застройке";
        this.spin.textContent = `${String(edition.districts[this.key])} год`;
      } else {
        if (still) {
          this.preview.alt = "Модель на нейтральном фоне";
          if (edition.models[this.key]) this.preview.src = portrait(this.key);
          else this.preview.hidden = true;
        }
        this.spin.textContent = this.mesh ? "Потяните, чтобы повернуть" : "Загружаем модель…";
        this.requestDraw();
      }
      pressed(button("district"), contextView && !mapOpen);
      pressed(button("places"), mapOpen);
      pressed(button("rotate"), !contextView);
    }
    failed = false;
    async set(key) {
      const revision2 = ++this.revision;
      this.key = key;
      this.mesh = void 0;
      const hasDistrict = Object.hasOwn(edition.districts, key);
      const hasPlaces = edition.places.entries.includes(key);
      this.failed = false;
      button("district").hidden = !hasDistrict;
      button("places").hidden = !hasPlaces;
      this.chooser.hidden = !hasDistrict && !hasPlaces;
      this.preview.onerror = () => {
        if (revision2 === this.revision && !this.preview.hidden)
          this.spin.textContent = "Не удалось загрузить вид";
      };
      this.show(
        hasDistrict && this.contextView && !this.container.classList.contains("places")
      );
      try {
        const mesh = await meshFor(key);
        if (this.revision !== revision2) return;
        const engine = this.init();
        engine.upload(mesh);
        this.mesh = mesh;
        this.surface.dataset.key = key;
        this.reset();
        this.show(this.contextView);
      } catch {
        if (this.revision === revision2) {
          this.failed = true;
          if (!this.contextView)
            this.spin.textContent = "Поворот недоступен. Повторите попытку.";
          this.chooser.hidden = false;
        }
      }
    }
    expanded() {
      return this.container.classList.contains("wide");
    }
    expand(wide) {
      this.container.classList.toggle("wide", wide);
      for (const id of [
        "story-text",
        "locate",
        "share",
        "site-zoom",
        "history",
        "first",
        "last",
        "best",
        "prior",
        "following"
      ]) {
        element(id).inert = wide;
      }
      const story2 = dialog("story");
      for (const item2 of story2.querySelectorAll(
        ".top,.story-track,.locator"
      ))
        item2.inert = wide;
      setLabel(button("screen"), wide ? "Свернуть модель" : "Развернуть модель");
      button("screen").replaceChildren(icon(wide ? "close" : "expand"));
      if (wide) button("screen").focus();
      this.requestDraw();
    }
    close() {
      this.revision++;
      this.contextView = false;
      this.pointers.clear();
      this.mesh = void 0;
      this.expand(false);
    }
  };

  // history.ts
  var inspecting = 0;
  var storyIndex = -1;
  var storyEpoch = 0;
  var shownId = 0;
  var essayKey = "";
  var spot;
  var locator = new Shot(picture("site-shot"));
  var inspector = new Inspector();
  var story = dialog("story");
  var historyBar = input("history");
  var storyTimer = 0;
  function groupOf(item2, id) {
    return item2[7] ? indexData.groups[item2[7]] : [id];
  }
  function objectURL() {
    const data = bookmark();
    if (essayKey) data.set("object", essayKey);
    else if (inspecting) {
      const key = place(inspecting)[0];
      data.set("object", edition.sites[key] ? key : String(inspecting));
      data.set("year", String(years[storyIndex]));
    }
    return data;
  }
  function links(keys) {
    const group = element("related");
    const buttons = element("related-links");
    group.hidden = keys.length === 0;
    buttons.replaceChildren();
    for (const key of keys) {
      const button2 = make("button", edition.models[key].name);
      button2.dataset.target = key;
      button2.append(icon("right"));
      button2.onclick = () => void openEntry(key);
      buttons.append(button2);
    }
  }
  function openEntry(key, index = chosen[active]) {
    return Object.hasOwn(edition.essays, key) ? openEssay(key) : openStory(edition.sites[key].row, index, true);
  }
  function showStory() {
    if (dialog("magnify").open) dialog("magnify").close();
    if (dialog("directory").open) dialog("directory").close();
    element("share-state").replaceChildren();
    button("share").hidden = edition.offline;
    setLabel(button("share"), "Скопировать ссылку");
    showDialog("story");
    element("notes").scrollTop = 0;
    element("story-body").scrollTop = 0;
  }
  async function openEssay(key) {
    const entry = edition.essays[key];
    const action = beginSelection();
    pause();
    try {
      await loadProfiles();
      if (picking !== action) return;
      ++storyEpoch;
      clearTimeout(storyTimer);
      locator.cancel();
      inspecting = 0;
      shownId = 0;
      storyIndex = -1;
      spot = void 0;
      pin(element("marker"));
      locator.node.hidden = true;
      button("site-zoom").disabled = true;
      essayKey = key;
      story.classList.add("essay");
      element("story-type").textContent = entry.category;
      element("story-title").textContent = edition.models[key].name;
      element("duration").textContent = "Иллюстрация вне карты";
      element("fact").textContent = entry.lead;
      element("dimensions").textContent = "";
      element("approximation").textContent = entry.note;
      element("phases").hidden = true;
      element("phases").replaceChildren();
      const body = element("essay-text");
      body.replaceChildren();
      body.hidden = false;
      for (const [title, paragraph] of entry.sections) {
        body.append(make("h3", title), make("p", paragraph));
      }
      links(entry.related);
      element("accuracy").open = true;
      sources(element("references"), [
        ...entry.sections.flatMap(([, , refs]) => refs),
        ...edition.places.entries.includes(key) ? edition.places.references : []
      ]);
      showStory();
      address(objectURL());
      void inspector.set(key);
    } catch {
      if (picking !== action) return;
      if (dialog("directory").open) element("count").textContent = problem;
      else errorNotice(problem);
    }
  }
  function describe(id) {
    essayKey = "";
    story.classList.remove("essay");
    element("essay-text").hidden = true;
    element("essay-text").replaceChildren();
    const item2 = place(id);
    const model = item2[0];
    const info = edition.models[model];
    const [fact, notes, refs] = facts(item2);
    const category = edition.sites[model] ? "Архитектура и памятники" : item2[6] === "survey" ? "По контуру карты" : originNotes[item2[6]][0];
    element("story-type").textContent = `${category} · № ${id}`;
    element("story-title").textContent = label(item2);
    links(edition.related[model] ?? []);
    element("fact").textContent = fact;
    element("approximation").textContent = notes;
    element("duration").textContent = `В модели ${yearsOf(item2)}`;
    element("dimensions").textContent = info ? `Габариты модели ${info.size.map(num).join(" × ")} м.` : "";
    const target = element("references");
    sources(target, refs);
    if (item2[8]) {
      const type = { n: "node", r: "relation", w: "way" }[item2[8][0]];
      if (type)
        link(
          target,
          `Место на OpenStreetMap · ${item2[8]}`,
          `https://www.openstreetmap.org/${type}/${item2[8].slice(1)}`
        );
    }
    const phases = element("phases");
    phases.replaceChildren();
    const related = groupOf(item2, id);
    phases.hidden = related.length < 2;
    if (!phases.hidden) {
      for (const otherId of related) {
        const variant = place(otherId);
        const btn = make("button", String(variant[1]));
        setLabel(btn, `${label(variant)} · ${variant[1]}`);
        pressed(btn, id === otherId);
        btn.onclick = () => void openStory(otherId, nearest(variant[1]), true);
        phases.append(btn);
      }
    }
    const first = button("first"), last = button("last"), best = button("best");
    first.hidden = item2[3] < 0;
    last.hidden = item2[4] < 0 || item2[4] === item2[3];
    best.hidden = item2[5] < 0;
    if (!first.hidden) first.textContent = `Первый · ${years[item2[3]]}`;
    if (!last.hidden) last.textContent = `Последний · ${years[item2[4]]}`;
    first.onclick = () => void tell(item2[3]);
    last.onclick = () => void tell(item2[4]);
    best.onclick = () => void tell(item2[5]);
    shownId = id;
    void inspector.set(model);
  }
  function scrub(i) {
    slider(historyBar, i);
    button("prior").disabled = i <= 0;
    button("following").disabled = i >= latest;
  }
  async function tell(i, requested = inspecting) {
    if (!requested || !story.open) return;
    clearTimeout(storyTimer);
    const token = ++storyEpoch;
    const index = clamp(i, 0, latest), date = years[index];
    scrub(index);
    const original = place(requested);
    const relative = groupOf(original, requested).find((id2) => {
      const p = place(id2);
      return p[1] <= date && date < p[2];
    });
    const id = relative ?? requested;
    button("site-zoom").disabled = true;
    element("visibility").textContent = `Снимок ${date} года…`;
    try {
      const [commit, map] = await Promise.all([
        locator.prepare(index),
        coverage(index)
      ]);
      if (!commit || token !== storyEpoch || !story.open) return;
      const marker = map.marker(index, id);
      if (!commit()) return;
      spot = marker;
      locator.node.hidden = false;
      pin(element("marker"), spot);
      element("loc-year").textContent = String(date);
      setLabel(
        button("site-zoom"),
        `${String(date)} год · Увеличить место на снимке`
      );
      button("site-zoom").disabled = false;
      if (shownId !== id) describe(id);
      inspecting = id;
      storyIndex = index;
      setLabel(button("share"), "Скопировать ссылку");
      element("share-state").textContent = "";
      address(objectURL());
      if (spot)
        element("visibility").textContent = `Точка на снимке ${date} года`;
      else if (relative)
        element("visibility").textContent = `В ${date} году объект закрыт или слишком мал для метки.`;
      else {
        const group = groupOf(original, id);
        const earlier = date < place(group[0])[1];
        const later = date >= place(group[group.length - 1])[2];
        element("visibility").textContent = earlier ? `В ${date} году объекта ещё нет.` : later ? `В ${date} году этого объекта уже нет.` : `В ${date} году на этом месте перерыв между постройками.`;
      }
    } catch {
      if (token !== storyEpoch) return;
      element("visibility").textContent = problem;
      if (storyIndex >= 0) scrub(storyIndex);
      button("site-zoom").disabled = locator.node.hidden;
    }
  }
  async function openStory(id, i, useBest = false) {
    const action = beginSelection();
    pause();
    try {
      await loadProfiles();
      if (picking !== action) return;
      id = indexData.redirects[id] ?? id;
      const obj = place(id);
      let index = i;
      if (index < 0) index = chosen[active];
      if (useBest && obj[5] >= 0) {
        if (index < obj[3] || index > obj[4] || !(await coverage(index)).present(index)[id])
          index = obj[5];
      }
      if (picking !== action) return;
      if (!story.open || essayKey) {
        inspecting = id;
        storyIndex = index;
        spot = void 0;
        locator.node.hidden = true;
        pin(element("marker"));
        element("loc-year").textContent = "";
        describe(id);
      }
      showStory();
      await tell(index, id);
    } catch {
      if (picking !== action) return;
      if (dialog("directory").open) element("count").textContent = problem;
      else errorNotice(problem);
    }
  }
  function setupStory() {
    story.addEventListener("cancel", (e) => {
      if (inspector.expanded()) {
        e.preventDefault();
        inspector.expand(false);
      }
    });
    story.addEventListener("close", () => {
      if (story.open) return;
      storyEpoch++;
      beginSelection();
      locator.cancel();
      clearTimeout(storyTimer);
      inspector.close();
      essayKey = "";
      story.classList.remove("essay");
      inspecting = 0;
      shownId = 0;
      storyIndex = -1;
      address();
    });
    button("site-zoom").onclick = () => void openMap(locator.shown, spot, Boolean(spot));
    historyBar.oninput = () => {
      const i = historyBar.valueAsNumber;
      storyEpoch++;
      locator.cancel();
      scrub(i);
      element("visibility").textContent = `Год ${years[i]}`;
      clearTimeout(storyTimer);
      storyTimer = window.setTimeout(() => void tell(i), 90);
    };
    historyBar.onchange = () => void tell(historyBar.valueAsNumber);
    button("prior").onclick = () => void tell(historyBar.valueAsNumber - 1);
    button("following").onclick = () => void tell(historyBar.valueAsNumber + 1);
    button("share").onclick = async () => {
      const token = storyEpoch;
      const q = objectURL();
      const url = location.origin + location.pathname + "#" + q.toString().replaceAll("%2C", ",");
      try {
        await navigator.clipboard.writeText(url);
        if (token !== storyEpoch) return;
        element("share-state").textContent = "Ссылка на этот объект скопирована.";
        setLabel(button("share"), "Ссылка скопирована");
      } catch {
        if (token !== storyEpoch) return;
        const state = element("share-state");
        const field = make("input");
        field.value = url;
        field.readOnly = true;
        field.setAttribute("aria-label", "Ссылка на объект");
        state.replaceChildren(field);
        field.focus();
        field.select();
      }
    };
  }
  async function selectPoint(i, point, from) {
    const action = beginSelection();
    const status = element(from ? "hint" : "magnify-hint");
    status.textContent = "Ищем объект на снимке…";
    try {
      const [map] = await Promise.all([coverage(i), loadProfiles()]);
      if (picking !== action || from && plates[from].shown !== i) return;
      const id = map.select(i, point);
      if (id) {
        status.textContent = instructions;
        await openStory(id, i);
      } else if (from) {
        status.textContent = instructions;
        await openMap(i, point);
      } else {
        status.textContent = "Здесь видна поверхность или вода. Нажмите на постройку, дерево или судно.";
      }
    } catch {
      if (picking === action) status.textContent = problem;
    }
  }

  // detail.ts
  var COLS = 18;
  var ROWS = 20;
  var CELL = 36;
  var BORDER = 6;
  var STEP = CELL + 2 * BORDER;
  var PATCH_COLS = 14;
  var SHEET_WIDTH = PATCH_COLS * STEP;
  var WIDTH = COLS * CELL;
  var HEIGHT = ROWS * CELL;
  var COUNT = COLS * ROWS;
  var KEY_HEIGHT = HEIGHT + 16;
  var KEY_X = (SHEET_WIDTH - WIDTH) / 2;
  var KEY_Y = (KEY_HEIGHT - HEIGHT) / 2;
  var PARALLEL = 4;
  var MAX_BITMAP_PIXELS = 8e6;
  function visible(view, frame, scale, regions) {
    const across = edition.width * scale / WIDTH, down = edition.height * scale / HEIGHT;
    const tiles = [];
    const left = -view.x * across / view.scale, top = -view.y * down / view.scale;
    const right = left + across / view.scale, bottom = top + down / view.scale;
    for (let y = Math.max(0, Math.floor(top)); y < Math.min(down, bottom); y++) {
      for (let x = Math.max(0, Math.floor(left)); x < Math.min(across, right); x++) {
        const id = y * across + x;
        const starts = regions[id];
        let slot = 0;
        while (starts[slot + 1] <= frame) slot++;
        const start2 = starts[slot];
        tiles.push({
          name: `detail-${scale}-${id}-${start2}.bin`,
          scale,
          id,
          start: start2,
          end: starts[slot + 1] ?? years.length,
          across,
          down,
          priority: Math.hypot(
            2 * x + 1 - left - right,
            2 * y + 1 - top - bottom
          )
        });
      }
    }
    return tiles;
  }
  function surface(tile, frame, layer, refresh2) {
    const canvas = make("canvas");
    canvas.hidden = true;
    canvas.dataset.scale = String(tile.scale);
    canvas.width = WIDTH + 2;
    canvas.height = HEIGHT + 2;
    const x = tile.id % tile.across, y = Math.floor(tile.id / tile.across);
    canvas.style.left = `${(x - 1 / WIDTH) * 100 / tile.across}%`;
    canvas.style.top = `${(y - 1 / HEIGHT) * 100 / tile.down}%`;
    canvas.style.width = `${(WIDTH + 2) * 100 / (WIDTH * tile.across)}%`;
    canvas.style.height = `${(HEIGHT + 2) * 100 / (HEIGHT * tile.down)}%`;
    const dest = { canvas, scale: tile.scale, frame, revision: -1 };
    canvas.addEventListener("contextlost", () => {
      canvas.hidden = true;
      dest.revision = -1;
      dest.cells = void 0;
    });
    canvas.addEventListener("contextrestored", refresh2);
    layer.append(canvas);
    return dest;
  }
  function unpack2(tile, raw) {
    const data = new DataView(raw);
    const word = (offset2) => data.getUint16(offset2, true);
    const size = word(12);
    const offset = 14 + size * 4;
    if (data.getUint32(0) !== 1497908274 || word(4) !== tile.scale || word(6) !== tile.id || word(8) !== tile.start || word(10) !== tile.end || size > COUNT * 2 || offset >= raw.byteLength)
      throw new Error("Incorrect detail header");
    const dates = [], positions = [];
    let last = tile.start, pos = COUNT;
    for (let i = 14; i < offset; i += 4) {
      const next = word(i), cell = word(i + 2);
      if (next < last || next >= tile.end || cell >= COUNT || next === last && cell <= pos)
        throw new Error("Invalid detail timeline");
      last = next;
      pos = cell;
      dates.push(next);
      positions.push(cell);
    }
    return {
      dates,
      positions,
      image: new Blob([new Uint8Array(raw, offset)], { type: "image/webp" })
    };
  }
  function revision(packet, frame) {
    const next = packet.dates.findIndex((i) => i > frame);
    return next < 0 ? packet.dates.length : next;
  }
  function paint(dest, pack, image) {
    const current = revision(pack, dest.frame);
    const ctx = dest.canvas.getContext("2d", { alpha: false });
    if (!ctx || ctx.isContextLost?.()) return;
    const cells = Uint16Array.from({ length: COUNT }, (_, i) => i);
    for (let i = 0; i < current; i++) cells[pack.positions[i]] = COUNT + i;
    if (!dest.cells) {
      ctx.drawImage(
        image,
        KEY_X - 1,
        KEY_Y - 1,
        WIDTH + 2,
        HEIGHT + 2,
        0,
        0,
        WIDTH + 2,
        HEIGHT + 2
      );
    }
    for (let pos = 0; pos < COUNT; pos++) {
      const src = cells[pos];
      if ((dest.cells?.[pos] ?? pos) === src) continue;
      const x = pos % COLS, y = Math.floor(pos / COLS);
      const left = Number(x === 0), top = Number(y === 0);
      const w = CELL + left + Number(x === COLS - 1), h = CELL + top + Number(y === ROWS - 1);
      const patch = src - COUNT;
      const u = patch < 0 ? KEY_X + x * CELL : patch % PATCH_COLS * STEP + BORDER;
      const v = patch < 0 ? KEY_Y + y * CELL : KEY_HEIGHT + Math.floor(patch / PATCH_COLS) * STEP + BORDER;
      ctx.drawImage(
        image,
        u - left,
        v - top,
        w,
        h,
        x * CELL + 1 - left,
        y * CELL + 1 - top,
        w,
        h
      );
    }
    dest.cells = cells;
    dest.revision = current;
    dest.canvas.dataset.year = String(years[dest.frame]);
    dest.canvas.hidden = false;
  }
  function startDetails(shots, signal) {
    const detail = edition.detail;
    if (detail?.format !== "YHD2" || typeof createImageBitmap !== "function")
      return;
    const levels = detail.levels;
    const sides2 = Object.values(shots).map((shot) => {
      const layer = make("span", void 0, "detail-layer");
      layer.setAttribute("aria-hidden", "true");
      shot.node.after(layer);
      return { shot, layer, drawn: /* @__PURE__ */ new Map() };
    });
    const tasks = /* @__PURE__ */ new Map();
    const decoded2 = /* @__PURE__ */ new Map();
    let pixels = 0;
    let running = 0;
    let waiting = [];
    let timer2 = 0;
    let view = { x: 0, y: 0, scale: 1 };
    function release(task) {
      const bitmap = decoded2.get(task);
      if (bitmap) {
        decoded2.delete(task);
        pixels -= bitmap.width * bitmap.height;
        bitmap.close();
      }
    }
    function forget(task) {
      task.controller.abort();
      release(task);
      tasks.delete(task.tile.name);
    }
    function remove(surfaces, name, dest) {
      dest.canvas.remove();
      dest.canvas.width = 0;
      surfaces.delete(name);
    }
    function discardPreviews() {
      for (const { drawn } of sides2) {
        const high = [...drawn.values()].filter((dest) => dest.scale === 6);
        if (!high.length || high.some((dest) => dest.canvas.hidden)) continue;
        for (const [name, dest] of drawn)
          if (dest.scale === 3) remove(drawn, name, dest);
      }
    }
    function draw(task, packet, image) {
      for (const dest of task.targets)
        if (dest.canvas.hidden) paint(dest, packet, image);
    }
    async function run(task) {
      const { tile, controller } = task;
      running++;
      task.busy = true;
      try {
        const packet = task.packet ?? unpack2(tile, await inflate(tile.name, controller.signal));
        if (controller.signal.aborted) return;
        task.packet = packet;
        const image = await createImageBitmap(packet.image);
        if (controller.signal.aborted) {
          image.close();
          return;
        }
        if (image.width !== SHEET_WIDTH || image.height !== KEY_HEIGHT + STEP * Math.ceil(packet.dates.length / PATCH_COLS)) {
          image.close();
          throw new Error("Wrong detail dimensions");
        }
        decoded2.set(task, image);
        pixels += image.width * image.height;
        draw(task, packet, image);
        discardPreviews();
        if (!packet.dates.length) release(task);
        for (const old of decoded2.keys()) {
          if (pixels <= MAX_BITMAP_PIXELS) break;
          release(old);
        }
      } catch {
        release(task);
        task.packet = void 0;
        task.retryAt = performance.now() + 15e3;
      } finally {
        task.busy = false;
        running--;
        pump();
      }
    }
    function pump() {
      while (running < PARALLEL) {
        const task = waiting.shift();
        if (!task) return;
        void run(task);
      }
    }
    function refresh2() {
      if (signal.aborted) return;
      for (const task of tasks.values()) task.targets = [];
      for (const side of sides2) {
        const { drawn, layer, shot } = side;
        const frame = shot.shown;
        const width = shot.node.clientWidth;
        const target = width * window.devicePixelRatio * view.scale;
        const enabled = width > 0 && frame >= 0 && view.scale >= 1.35 && (target > edition.width || view.scale >= 2);
        const scale = view.scale >= 5 || view.scale >= 3.5 && target > edition.width * 3 ? 6 : 3;
        const keep = /* @__PURE__ */ new Set();
        if (enabled)
          for (const tile of visible(view, frame, scale, levels[scale])) {
            const { name } = tile;
            keep.add(name);
            let task = tasks.get(name);
            if (!task) {
              task = {
                tile,
                controller: new AbortController(),
                busy: false,
                targets: [],
                retryAt: 0
              };
              tasks.set(name, task);
            }
            task.tile = tile;
            let dest = drawn.get(name);
            if (!dest) {
              dest = surface(tile, frame, layer, refresh2);
              drawn.set(name, dest);
            }
            if (dest.frame !== frame) {
              dest.frame = frame;
              dest.canvas.hidden = !task.packet || revision(task.packet, frame) !== dest.revision;
              if (!dest.canvas.hidden)
                dest.canvas.dataset.year = String(years[frame]);
            }
            task.targets.push(dest);
          }
        if (enabled && scale === 6) {
          for (const { name } of visible(view, frame, 3, levels[3])) {
            const dest = drawn.get(name);
            if (dest && !dest.canvas.hidden && dest.frame === frame)
              keep.add(name);
          }
        }
        for (const [name, dest] of drawn)
          if (!keep.has(name)) remove(drawn, name, dest);
      }
      waiting = [];
      for (const task of tasks.values()) {
        if (!task.targets.length) {
          forget(task);
          continue;
        }
        if (task.busy || task.retryAt > performance.now() || task.targets.every((dest) => !dest.canvas.hidden))
          continue;
        const image = decoded2.get(task);
        if (image && task.packet) {
          decoded2.delete(task);
          decoded2.set(task, image);
          draw(task, task.packet, image);
        } else waiting.push(task);
      }
      discardPreviews();
      waiting.sort((a, b) => a.tile.priority - b.tile.priority);
      pump();
    }
    window.addEventListener(
      "online",
      () => {
        for (const task of tasks.values()) task.retryAt = 0;
        refresh2();
      },
      { signal }
    );
    const observer = new ResizeObserver(refresh2);
    for (const side of sides2) observer.observe(side.shot.node);
    signal.addEventListener(
      "abort",
      () => {
        observer.disconnect();
        clearTimeout(timer2);
        waiting = [];
        for (const task of tasks.values()) forget(task);
        for (const side of sides2) {
          for (const dest of side.drawn.values()) dest.canvas.width = 0;
          side.layer.remove();
        }
      },
      { once: true }
    );
    return {
      refresh: refresh2,
      move(next) {
        view = next;
        clearTimeout(timer2);
        if (view.scale === 1) refresh2();
        else timer2 = window.setTimeout(refresh2, 100);
      }
    };
  }

  // camera.ts
  var MAX_ZOOM = 6;
  var STEP2 = 1.4;
  var centre = { x: 0.5, y: 0.5 };
  var fullFrame = { x: 0, y: 0, scale: 1 };
  function focus(a, b = a) {
    return {
      x: ((a.x - a.frame.x) / a.frame.width + (b.x - b.frame.x) / b.frame.width) / 2,
      y: ((a.y - a.frame.y) / a.frame.height + (b.y - b.frame.y) / b.frame.height) / 2,
      span: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
    };
  }
  function startCamera(shots) {
    const controller = new AbortController();
    const { signal } = controller;
    const details = startDetails(shots, signal);
    const pair2 = element("pair");
    const closer = button("camera-in");
    const farther = button("camera-out");
    const fit2 = button("camera-reset");
    const value = element("camera-scale");
    let view = fullFrame;
    function adjust(factor, from = centre, to = from, base = view) {
      const scale = clamp(base.scale * factor, 1, MAX_ZOOM);
      const ratio = scale / base.scale;
      const x = clamp(to.x - (from.x - base.x) * ratio, 1 - scale, 0);
      const y = clamp(to.y - (from.y - base.y) * ratio, 1 - scale, 0);
      if (x === view.x && y === view.y && scale === view.scale) return;
      const previous = view;
      view = { x, y, scale };
      if (scale > 1)
        pair2.style.setProperty(
          "--camera",
          `translate3d(${x * 100}%, ${y * 100}%, 0) scale(${scale})`
        );
      else pair2.style.removeProperty("--camera");
      if (!signal.aborted) details?.move(view);
      if (scale === previous.scale) return;
      pair2.toggleAttribute("data-zoomed", scale > 1);
      closer.disabled = scale === MAX_ZOOM;
      farther.disabled = fit2.disabled = scale === 1;
      const label2 = `${num(scale)}×`;
      if (value.textContent !== label2) {
        value.textContent = label2;
        fit2.setAttribute("aria-label", `Сбросить масштаб, сейчас ${label2}`);
      }
    }
    const reset = () => adjust(0);
    closer.addEventListener("click", () => adjust(STEP2), { signal });
    farther.addEventListener("click", () => adjust(1 / STEP2), { signal });
    fit2.addEventListener("click", reset, { signal });
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === "+" || e.key === "=") adjust(STEP2);
        else if (e.key === "-") adjust(1 / STEP2);
        else if (e.key === "0") reset();
        else return;
        e.preventDefault();
      },
      { signal }
    );
    pair2.addEventListener(
      "keydown",
      (e) => {
        if (view.scale === 1 || !(e.target instanceof Element) || !e.target.matches(".picture") || e.ctrlKey || e.metaKey || e.altKey)
          return;
        const x = e.key === "ArrowLeft" ? 0.1 : e.key === "ArrowRight" ? -0.1 : 0;
        const y = e.key === "ArrowUp" ? 0.1 : e.key === "ArrowDown" ? -0.1 : 0;
        if (!x && !y) return;
        e.preventDefault();
        adjust(1, centre, { x: centre.x + x, y: centre.y + y });
      },
      { signal }
    );
    pair2.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.metaKey || !(e.target instanceof Element) || !e.deltaY)
          return;
        const frame = (e.target.closest(".picture") ?? pair2).getBoundingClientRect();
        const unit = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? frame.height : 1;
        const distance = clamp(e.deltaY * unit, -400, 400);
        adjust(Math.exp(-distance * 2e-3), {
          x: (e.clientX - frame.x) / frame.width,
          y: (e.clientY - frame.y) / frame.height
        });
      },
      { passive: true, signal }
    );
    const held2 = /* @__PURE__ */ new Map();
    let pinch;
    let dragged = false;
    pair2.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0 || held2.size >= 2 || !(e.target instanceof Element))
          return;
        const target = e.target.closest(".picture, #seam");
        if (!target) return;
        const seam = target.id === "seam";
        const frame = (seam ? pair2 : target).getBoundingClientRect();
        dragged = held2.size > 0;
        held2.set(e.pointerId, { x: e.clientX, y: e.clientY, frame, target });
        if (held2.size === 2) {
          const [a, b] = held2.values();
          pinch = { start: focus(a, b), view };
        }
        if (!seam) target.setPointerCapture(e.pointerId);
      },
      { signal }
    );
    pair2.addEventListener(
      "pointermove",
      (e) => {
        const pointer = held2.get(e.pointerId);
        if (!pointer) return;
        const seam = pointer.target.id === "seam";
        if (!dragged && seam) {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          return;
        }
        if (!dragged && Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) < 5)
          return;
        dragged = true;
        if (seam) e.stopPropagation();
        const [a, b] = held2.values();
        const before = pinch?.start ?? focus(a);
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        const after = focus(a, b);
        adjust(after.span / before.span, before, after, pinch?.view);
      },
      { capture: true, signal }
    );
    const release = (e) => {
      if (held2.delete(e.pointerId)) pinch = void 0;
    };
    for (const type of [
      "pointerup",
      "pointercancel",
      "lostpointercapture"
    ])
      pair2.addEventListener(type, release, { signal });
    const cancel = () => {
      for (const [id, contact] of held2)
        if (contact.target.hasPointerCapture(id)) pair2.setPointerCapture(id);
      held2.clear();
      pinch = void 0;
    };
    window.addEventListener("blur", cancel, { signal });
    window.addEventListener("resize", cancel, { signal });
    pair2.addEventListener(
      "click",
      (e) => {
        if (dragged && e.detail) e.stopPropagation();
      },
      { capture: true, signal }
    );
    return {
      refresh: details?.refresh,
      stop() {
        controller.abort();
        cancel();
        reset();
      }
    };
  }

  // timelapse.ts
  var atlas = element("atlas");
  var inTimelapse = () => atlas.hasAttribute("data-screen");
  function setupTimelapse(onEnter, onExit, shots) {
    const trigger = button("timelapse");
    const mode = button("screen-mode");
    const timeline2 = input("year");
    let scrollTop = 0;
    let entering;
    let camera;
    function setMode(single) {
      atlas.dataset.screen = single ? "single" : "pair";
      const curtain2 = $doc.dataset.view === "curtain";
      mode.replaceChildren(
        icon(single ? curtain2 ? "curtain" : "compare" : "single")
      );
      setLabel(
        mode,
        single ? curtain2 ? "Вернуть шторку" : "Показать рядом" : "Один вид"
      );
    }
    async function close(navigating = false) {
      if (!inTimelapse()) return;
      camera?.stop();
      camera = void 0;
      delete atlas.dataset.screen;
      onExit(navigating);
      trigger.disabled = true;
      await entering;
      entering = void 0;
      if (document.fullscreenElement === atlas)
        await document.exitFullscreen().catch(() => {
        });
      trigger.disabled = false;
      if (document.querySelector("dialog[open]")) return;
      trigger.focus({ preventScroll: true });
      window.scrollTo(0, scrollTop);
    }
    trigger.onclick = () => {
      if (inTimelapse()) return;
      scrollTop = window.scrollY;
      onEnter();
      setMode(
        $doc.dataset.view === "side" && matchMedia("(orientation: portrait)").matches
      );
      camera = startCamera(shots);
      timeline2.focus({ preventScroll: true });
      if (document.fullscreenEnabled && !document.fullscreenElement && typeof atlas.requestFullscreen === "function")
        entering = atlas.requestFullscreen({ navigationUI: "hide" }).catch(() => {
        });
    };
    mode.onclick = () => setMode(atlas.dataset.screen !== "single");
    button("screen-close").onclick = () => void close();
    document.addEventListener("fullscreenchange", (event) => {
      if (event.target === atlas && document.fullscreenElement !== atlas)
        void close();
    });
    window.addEventListener("hashchange", () => void close(true));
    window.addEventListener("keydown", (event) => {
      if (!inTimelapse() || event.ctrlKey || event.metaKey || event.altKey)
        return;
      if (event.key === "Escape") void close();
      else if (event.key === " " && !(event.target instanceof HTMLButtonElement)) {
        if (!event.repeat) button("play").click();
      } else return;
      event.preventDefault();
    });
    return () => camera?.refresh?.();
  }

  // comparison.ts
  var sides = ["a", "b"];
  var other = (s) => s === "a" ? "b" : "a";
  var where = (s) => s === "a" ? "слева" : "справа";
  var sideName = (s) => s === "a" ? "Левый" : "Правый";
  var pair = element("pair");
  var timeline = input("year");
  var seekYear = element("seek-year");
  var plates = {
    a: new Shot(picture("shot-a")),
    b: new Shot(picture("shot-b"))
  };
  var chosen = { a: 0, b: latest };
  var active = "b";
  var curtain = false;
  var split = 50;
  var auto = false;
  var timer = 0;
  var version = 0;
  var picking = 0;
  function beginSelection() {
    return ++picking;
  }
  function restoreComparison(left, right, side) {
    if (years.includes(left) && years.includes(right)) {
      chosen.a = nearest(left);
      chosen.b = nearest(right);
    }
    active = side;
  }
  var instructions = "Нажмите на здание, дерево или судно, чтобы открыть его историю.";
  var problem = "Не удалось загрузить данные. Попробуйте ещё раз.";
  var scheduledChange = 0;
  var previewTimer = 0;
  var refreshDetails;
  function showDialog(id) {
    pause();
    picking++;
    const modal = dialog(id);
    if (!modal.open) modal.showModal();
  }
  function errorNotice(message = "") {
    const el = element("failure");
    el.hidden = !message;
    el.textContent = message;
  }
  function bookmark() {
    const a = years[chosen.a], b = years[chosen.b];
    const q = new URLSearchParams();
    q.set("compare", `${a},${b}`);
    if (curtain) q.set("view", "curtain");
    if (active === "a") q.set("active", "a");
    return q;
  }
  function address(data = bookmark()) {
    const hash = `#${data.toString().replaceAll("%2C", ",")}`;
    if (!edition.offline && location.hash !== hash)
      history.replaceState(null, "", hash);
  }
  function chapter(year) {
    let target = edition.timeline[0];
    for (const c of edition.timeline) {
      if (c[0] > year) break;
      target = c;
    }
    return target;
  }
  function clockTime(index) {
    const elapsed = Math.floor(edition.frames[index] / edition.fps);
    return String(Math.floor(elapsed / 60)).padStart(2, "0") + ":" + String(elapsed % 60).padStart(2, "0");
  }
  function positionTimeline(index) {
    slider(timeline, index);
    seekYear.textContent = String(years[index]);
    seekYear.style.setProperty("--position", String(index / latest));
  }
  function refresh() {
    const i = chosen[active], year = years[i];
    pair.dataset.active = active;
    for (const s of sides) {
      const tab = button(`tab-${s}`);
      const number = tab.querySelector("strong");
      if (number) number.textContent = String(years[chosen[s]]);
      pressed(tab, active === s);
    }
    positionTimeline(i);
    timeline.setAttribute("aria-label", `Год ${where(active)}`);
    button("next").disabled = i === latest;
    button("back").disabled = i === 0;
    if (inTimelapse()) return;
    const [start2, title, note, refs] = chapter(year);
    element("period").textContent = start2 === year ? `${String(start2)} год` : `После ${start2} года`;
    element("era-title").textContent = title;
    element("era-note").textContent = note;
    const visit = button("visit");
    const topic = edition.visits[start2];
    visit.hidden = !topic;
    if (topic) {
      setLabel(visit, `Рассмотреть в 3D · ${edition.models[topic].name}`);
      visit.onclick = () => void openEntry(topic, i);
    } else visit.onclick = null;
    const sourceRoot = element("era-sources").querySelector("div");
    if (sourceRoot) sources(sourceRoot, refs);
    element("timecode").textContent = clockTime(i);
    button("expand").disabled = plates[active].shown < 0;
    setLabel(button("expand"), `Увеличить вид ${where(active)}`);
  }
  function keepVisibleFrames() {
    clearTimeout(scheduledChange);
    for (const side of sides) {
      const shot = plates[side];
      if (shot.shown < 0 || chosen[side] === shot.shown) continue;
      shot.cancel();
      chosen[side] = shot.shown;
      button(`picture-${side}`).setAttribute("aria-busy", "false");
    }
    refresh();
  }
  function pause() {
    clearTimeout(previewTimer);
    previewTimer = 0;
    if (!auto) return;
    auto = false;
    clearTimeout(timer);
    if (inTimelapse()) {
      keepVisibleFrames();
      address();
    }
    button("play").replaceChildren(icon("play"));
    setLabel(button("play"), "Листать автоматически");
  }
  function cancelSelection() {
    pause();
    picking++;
    element("hint").textContent = instructions;
  }
  function changeSide(side) {
    cancelSelection();
    active = side;
    refresh();
    if (!document.querySelector("dialog[open]")) address();
  }
  async function display(s, index) {
    const node = button(`picture-${s}`);
    node.setAttribute("aria-busy", "true");
    try {
      const commit = await plates[s].prepare(index);
      const changed = plates[s].shown !== index;
      if (chosen[s] !== index || !commit?.()) return false;
      const year = String(years[index]);
      element(`stamp-${s}`).textContent = year;
      node.disabled = false;
      node.setAttribute("aria-busy", "false");
      node.setAttribute("aria-label", `${sideName(s)} вид, ${year} год`);
      if (active === s) button("expand").disabled = false;
      if (active === s && auto && inTimelapse()) refresh();
      if (changed) refreshDetails?.();
      return true;
    } catch {
      if (chosen[s] !== index) return false;
      node.setAttribute("aria-busy", "false");
      if (plates[s].shown >= 0) chosen[s] = plates[s].shown;
      if (previewTimer && s === active && timeline.valueAsNumber !== index)
        return false;
      pause();
      errorNotice(`Снимок ${years[index]} года не загрузился. Повторите выбор.`);
      refresh();
      address();
      return false;
    }
  }
  async function updatePair() {
    const request = ++version;
    const playing = auto && inTimelapse();
    const started = performance.now();
    clearTimeout(scheduledChange);
    errorNotice();
    if (!playing) refresh();
    const done = await Promise.all(sides.map((s) => display(s, chosen[s])));
    if (request !== version || !done.every(Boolean)) return;
    if (!playing && !previewTimer && !document.querySelector("dialog[open]"))
      address();
    if (auto) {
      const i = chosen[active];
      if (i === latest) return pause();
      let delay = 540;
      if (inTimelapse()) {
        const frames = edition.frames[i + 1] - edition.frames[i];
        delay = frames * 1e3 / edition.fps - (performance.now() - started);
      }
      timer = window.setTimeout(
        () => chooseYear(i + 1, false),
        Math.max(0, delay)
      );
    }
  }
  function settleTimelapse(navigating) {
    endSeek();
    cancelSelection();
    keepVisibleFrames();
    if (!navigating) address();
  }
  function endSeek() {
    if (!seekYear.hidden) seekYear.hidden = true;
  }
  function interruptSeek() {
    if (!seekYear.hidden) settleTimelapse(false);
  }
  function scrubTimeline() {
    const index = timeline.valueAsNumber;
    if (!inTimelapse()) return chooseYear(index, true, true);
    if (!previewTimer) cancelSelection();
    positionTimeline(index);
    if (previewTimer) return;
    const sample = window.setTimeout(async () => {
      const target = timeline.valueAsNumber;
      chosen[active] = target;
      await updatePair();
      if (previewTimer !== sample) return;
      previewTimer = 0;
      if (target !== timeline.valueAsNumber) scrubTimeline();
    }, 80);
    previewTimer = sample;
  }
  function chooseYear(i, manual = true, debounce = false) {
    if (manual) cancelSelection();
    plates[active].cancel();
    chosen[active] = clamp(i, 0, latest);
    if (debounce) {
      refresh();
      clearTimeout(scheduledChange);
      scheduledChange = window.setTimeout(updatePair, 64);
    } else void updatePair();
  }
  function compare(left, right, overlay = curtain) {
    cancelSelection();
    chosen.a = nearest(left);
    chosen.b = nearest(right);
    active = "b";
    layout(overlay);
    void updatePair();
  }
  function layout(overlay) {
    curtain = overlay;
    $doc.dataset.view = overlay ? "curtain" : "side";
    pressed(button("side"), !overlay);
    pressed(button("curtain"), overlay);
    setSplit(split);
  }
  function setSplit(value) {
    split = clamp(value, 0, 100);
    pair.style.setProperty("--split", `${split}%`);
    const handle = element("seam");
    handle.setAttribute("aria-valuenow", String(Math.round(split)));
    handle.setAttribute("aria-valuetext", `${Math.round(split)}% слева`);
    element("stamp-a").classList.toggle("occluded", curtain && split < 28);
    element("stamp-b").classList.toggle("occluded", curtain && split > 72);
  }
  function seamControls() {
    const handle = element("seam");
    let start2 = 0, base = 0;
    handle.onpointerdown = (e) => {
      handle.setPointerCapture(e.pointerId);
      start2 = e.clientX;
      base = split;
    };
    handle.onpointermove = (e) => {
      if (handle.hasPointerCapture(e.pointerId))
        setSplit(base + 100 * (e.clientX - start2) / pair.clientWidth);
    };
    handle.onkeydown = (e) => {
      if (e.key === "ArrowLeft") setSplit(split - 3);
      else if (e.key === "ArrowRight") setSplit(split + 3);
      else if (e.key === "Home") setSplit(0);
      else if (e.key === "End") setSplit(100);
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
    for (const mode of ["curtain", "side"])
      button(mode).onclick = () => {
        layout(mode === "curtain");
        setSplit(split);
        address();
      };
  }
  function openDates() {
    element("dates-side").textContent = `Год ${where(active)}`;
    const jump = input("jump");
    jump.value = String(years[chosen[active]]);
    element("nearest").textContent = "Для промежуточного года откроется ближайший снимок.";
    const list = element("event-list");
    list.replaceChildren();
    let current;
    for (const [year, title] of edition.timeline) {
      const choice = make("button");
      choice.append(make("b", String(year)), make("span", title));
      choice.onclick = () => {
        dialog("events").close();
        chooseYear(nearest(year));
      };
      if (year <= years[chosen[active]]) current = choice;
      list.append(choice);
    }
    current?.setAttribute("aria-current", "true");
    showDialog("events");
    element("events").querySelector(".dialog-body")?.scrollTo(0, 0);
  }
  function setupComparison() {
    seamControls();
    refreshDetails = setupTimelapse(beginSelection, settleTimelapse, plates);
    for (const s of sides) {
      button(`tab-${s}`).onclick = () => changeSide(s);
      button(`picture-${s}`).onclick = (e) => {
        const index = plates[s].shown;
        if (index < 0) return;
        changeSide(s);
        if (inTimelapse()) return;
        if (!e.detail) {
          void openMap(index);
          return;
        }
        const point = relativePoint(plates[s].node, e);
        void selectPoint(index, point, s);
      };
    }
    button("swap").onclick = () => {
      cancelSelection();
      [chosen.a, chosen.b] = [chosen.b, chosen.a];
      active = other(active);
      void updatePair();
    };
    button("back").onclick = () => chooseYear(chosen[active] - 1);
    button("next").onclick = () => chooseYear(chosen[active] + 1);
    button("expand").onclick = () => {
      if (plates[active].shown >= 0) void openMap(plates[active].shown);
    };
    button("dates").onclick = openDates;
    input("jump").oninput = () => {
      const value = input("jump").valueAsNumber;
      element("nearest").textContent = Number.isFinite(value) && value >= 1010 && value <= 2026 ? `Откроется снимок ${years[nearest(value)]} года.` : "Выберите год с 1010 по 2026.";
    };
    element("go").onsubmit = (e) => {
      e.preventDefault();
      const i = nearest(input("jump").valueAsNumber);
      dialog("events").close();
      chooseYear(i);
    };
    button("play").onclick = () => {
      if (auto) {
        pause();
        return;
      }
      auto = true;
      button("play").replaceChildren(icon("pause"));
      setLabel(button("play"), "Приостановить");
      chooseYear(chosen[active] === latest ? 0 : chosen[active] + 1, false);
    };
    timeline.onpointerdown = (event) => {
      if (inTimelapse() && event.isPrimary && event.button === 0)
        seekYear.hidden = false;
    };
    window.addEventListener("pointerup", endSeek);
    timeline.onpointercancel = interruptSeek;
    window.addEventListener("blur", interruptSeek);
    timeline.oninput = scrubTimeline;
    timeline.onchange = () => chooseYear(timeline.valueAsNumber);
    const ticks = document.querySelectorAll(".scale span");
    for (const tick of [...ticks].slice(1, -1)) {
      tick.style.left = `${100 * nearest(Number(tick.textContent)) / latest}%`;
    }
    window.addEventListener("keydown", (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.target instanceof HTMLInputElement || document.querySelector("dialog[open]"))
        return;
      if (event.key === "ArrowLeft") chooseYear(chosen[active] - 1);
      else if (event.key === "ArrowRight") chooseYear(chosen[active] + 1);
      else return;
      event.preventDefault();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pause();
    });
  }

  // catalog.ts
  var originNotes = {
    posad: [
      "Двор в Земляном городе",
      "Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.",
      ["wall", "streets"]
    ],
    fort: [
      "Двор в Рубленом городе",
      "Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.",
      ["fort", "plan18"]
    ],
    pioneer: [
      "Ранний двор",
      "Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.",
      ["fort"]
    ],
    regular: [
      "Городской квартал",
      "С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.",
      ["unesco", "central", "plan11"]
    ],
    court: [
      "Княжеский двор",
      "В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.",
      ["fort"]
    ],
    wooden: [
      "Деревянный храм",
      "В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.",
      ["fort", "wall", "list"]
    ],
    defence: [
      "Городские укрепления",
      "Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.",
      ["fort", "wall", "streets"]
    ],
    cloister: [
      "Спасский монастырь",
      "Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.",
      ["museum", "plan18"]
    ],
    sloboda: [
      "Слобода",
      "Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.",
      ["plan18", "oldplans"]
    ],
    navigation: [
      "Судоходство",
      "Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.",
      ["kot", "gorky", "plan11"]
    ],
    road: [
      "На улице",
      "С появлением автомобильного движения меняется масштаб дорог и мостов в центре.",
      ["bridge", "city"]
    ],
    lyceum: [
      "Демидовский лицей",
      "Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.",
      ["lyceum", "fire", "strelkapark"]
    ],
    tree: [
      "Дерево на карте",
      "Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.",
      ["osm"]
    ],
    avenue: [
      "Аллейная посадка",
      "Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.",
      ["volga", "wall"]
    ],
    garden: [
      "Сад в квартале",
      "Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.",
      ["volga", "strelkapark"]
    ],
    grove: [
      "Растительность",
      "В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.",
      ["city", "kot"]
    ],
    site: [
      "Парк на Стрелке",
      "Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.",
      ["strelkapark", "osm"]
    ]
  };
  var label = (p) => indexData.houses[p[0]]?.[0] ?? (p[6] === "lyceum" ? "Демидовский лицей" : edition.models[p[0]]?.name ?? "Объект");
  var yearsOf = (p) => p[2] > 2026 ? `с ${p[1]} года` : `${p[1]}–${p[2] - 1}`;
  var normalize = (text) => text.toLocaleLowerCase("ru").replaceAll("ё", "е").replaceAll(/[^a-zа-я0-9]+/g, " ").trim();
  var inflections = /* @__PURE__ */ new Map([
    ["мосты", "мост"],
    ["мостов", "мост"],
    ["древние", "ранние"],
    ["древних", "ранние"],
    ["волковского", "волковский"],
    ["волковским", "волковский"],
    ["театра", "театр"],
    ["театром", "театр"],
    ["капища", "капищ"],
    ["капище", "капищ"],
    ["языческих", "языческие"],
    ["богов", "боги"]
  ]);
  var aliases = {
    elijah: "Илья Пророк Ильинская",
    rubleny: "Никола Рубленый",
    veles: "Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы",
    kyiv: "язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища",
    floodway: "мост арка каменная дамба пойма Которосль полая вода Емельян Орлов",
    "frol-wood": "ранние мосты",
    "moscow-road": "ранние мосты",
    "semyon-bridge": "ранние мосты Семёновский мост",
    "vlas-turn": "ранние мосты",
    "uglich-bridge": "ранние мосты Угличский мост",
    spas: "Спас на Городу",
    vlas: "Знаменская",
    strelka: "Стрелка тысячелетие",
    michael: "Михаил Архангел",
    "all-saints": "Всехсвятская",
    barbara: "Варваринская",
    chrysostom: "Златоустовская",
    "river-clock": "вокзал часы",
    airliner: "самолет СССР 42398 Ту104 Ту 104",
    damansky: "Даманский парк",
    "island-bridge": "Даманский парк Подзеленье"
  };
  var groupNames = {
    theatre: "Театр Волкова Волковский театр Фёдор Волков площадь",
    crossing: "мост через Которосль Московская дорога переправа",
    frol: "Фроловский мост Медведицкий овраг",
    "vlas-moat": "Власьевский мост Знаменская башня",
    "vlas-gate": "Власьевские ворота Знаменская башня",
    "vlas-parish": "Власьевский приход Власьевская церковь",
    "volga-descent": "Волжский мост спуск набережная Волга",
    "semyon-gate": "Семёновские ворота башня Красная площадь",
    transfiguration: "Спасо-Преображенский собор монастырь",
    assumption: "Успенский собор",
    kazan: "Казанский монастырь",
    sign: "Знаменская церковь часовня",
    tikhon: "Ильинско-Тихоновская церковь Илья на Стрелке"
  };
  function facts(p) {
    const key = p[0], district = indexData.houses[key];
    if (edition.stories[key]) return edition.stories[key];
    if (district) {
      const [
        ,
        height,
        levels,
        roof,
        dated,
        heightKnown,
        levelsKnown,
        ref,
        roofKnown
      ] = district;
      const shapes = {
        hipped: "вальмовая",
        flat: "плоская",
        gabled: "двускатная",
        pyramidal: "шатровая",
        mansard: "мансардная"
      };
      const note2 = dated ? ref === "osm" ? "Начало показа взято из датировки на карте." : "Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже." : "Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна.";
      return [
        "Объём построен по индивидуальному контуру здания на современной карте. " + note2,
        "Этажей в модели " + levels + (levelsKnown ? " по данным карты" : " по оценке") + ". Высота стен " + num(height) + " м" + (heightKnown ? " по данным карты" : " по расчёту") + ". Крыша " + (shapes[roof] ?? roof) + (roofKnown ? " по карте" : " по типу постройки") + ". Окна и детали фасада упрощены.",
        ["osm", ref]
      ];
    }
    const [, fact, refs] = originNotes[p[6]];
    const note = p[6] === "tree" || p[6] === "site" ? "На карту поставлена типовая модель. Геометрия кроны или струй упрощена." : "Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.";
    return [fact, note, refs];
  }
  var filter = "sites";
  var searchLimit = 36;
  var queryID = 0;
  var searchIndex = /* @__PURE__ */ new Map();
  function corpus(id, p) {
    const prev = searchIndex.get(id);
    if (prev) return prev;
    const fields = normalize(
      [
        label(p),
        p[0],
        p[8],
        originNotes[p[6]]?.[0],
        aliases[p[0]],
        groupNames[p[7]]
      ].join(" ")
    );
    searchIndex.set(id, fields);
    return fields;
  }
  function card(key, title, details, number) {
    const row = make("button", void 0, "item");
    if (edition.models[key]) {
      const img = make("img");
      img.alt = "";
      img.width = 132;
      img.height = 88;
      img.loading = "lazy";
      img.src = portrait(key);
      row.append(img);
    } else row.append(make("span", `№ ${number}`, "overline"));
    const text = make("span", title, "name");
    text.append(make("small", details));
    row.append(text, icon("right"));
    return row;
  }
  function item(id, at) {
    if (typeof id === "string") {
      const row2 = card(id, edition.models[id].name, edition.essays[id].category);
      row2.dataset.essay = id;
      row2.onclick = () => void openEntry(id);
      return row2;
    }
    const p = place(id);
    const row = card(p[0], label(p), `${yearsOf(p)} · № ${id}`, id);
    row.dataset.row = String(id);
    row.onclick = () => void openStory(id, at, true);
    return row;
  }
  async function searchItems(reset = true) {
    const token = ++queryID;
    const index = plates[active].shown;
    const currentFilter = filter;
    const results = element("rows");
    const count = element("count");
    button("more").hidden = true;
    if (reset) {
      searchLimit = 36;
      element("matches").scrollTop = 0;
      results.replaceChildren();
    }
    for (const opt of document.querySelectorAll(
      "[data-filter]"
    ))
      pressed(opt, opt.dataset.filter === filter);
    count.textContent = "Открываем каталог…";
    try {
      const data = await loadProfiles();
      if (token !== queryID) return;
      const shown = currentFilter === "frame" && index >= 0 ? (await coverage(index)).present(index) : void 0;
      if (token !== queryID || !dialog("directory").open) return;
      const query = normalize(input("search").value);
      const number = query && /^\d+$/.test(query) ? Number(query) : 0;
      const tokens = query.split(" ").filter(Boolean).map((t) => inflections.get(t) ?? t);
      const matches = (text) => tokens.every((t) => text.includes(t));
      const found = [];
      const include = (id) => {
        if (data.redirects[id]) {
          if (!number) return;
          id = data.redirects[id];
        }
        const p = data.objects[id];
        if (!p || shown && !shown[id]) return;
        if (number && id !== (data.redirects[number] ?? number)) return;
        if (!number && tokens.length) {
          const haystack = corpus(id, p);
          if (!matches(haystack)) return;
        }
        found.push(id);
      };
      const chronological = tokens.length > 0 && !number;
      const byDate = (a, b) => place(a)[1] - place(b)[1];
      if (currentFilter === "sites" && !number) {
        for (const { row } of Object.values(edition.sites)) include(row);
        if (chronological) found.sort(byDate);
      } else if (number) {
        include(number);
      } else {
        for (let id = 1; id < data.objects.length; id++) include(id);
        const priority = (id) => {
          const p = place(id);
          return edition.sites[p[0]] ? 0 : p[6] === "survey" ? 1 : p[6] === "grove" ? 3 : 2;
        };
        found.sort((a, b) => {
          const rank = priority(a);
          return rank - priority(b) || (chronological && rank === 0 ? byDate(a, b) : 0);
        });
      }
      const essays = currentFilter === "frame" || number ? [] : Object.keys(edition.essays).filter(
        (key) => matches(
          normalize(
            [
              edition.models[key].name,
              edition.essays[key].category,
              aliases[key]
            ].join(" ")
          )
        )
      );
      const cards = chronological && currentFilter === "sites" ? [...found, ...essays] : [...essays, ...found];
      const n = cards.length;
      count.textContent = n ? `Найдено ${num(n)}${shown ? ` · ${years[index]} год` : ""}` : "Совпадений нет. Измените запрос или выберите «Все объекты».";
      const list = document.createDocumentFragment();
      for (const id of cards.slice(0, searchLimit)) list.append(item(id, index));
      results.replaceChildren(list);
      button("more").hidden = n <= searchLimit;
    } catch {
      if (token === queryID) count.textContent = problem;
    }
  }
  function directory(query = "") {
    filter = "sites";
    const selector = button("explore");
    selector.removeAttribute("aria-busy");
    const search = input("search");
    search.value = query;
    showDialog("directory");
    void searchItems();
  }
  function setupCatalog() {
    button("explore").onclick = button("all").onclick = () => directory();
    button("locate").onclick = () => directory();
    button("bridges").onclick = () => directory("мост");
    input("search").oninput = () => void searchItems();
    button("more").onclick = () => {
      searchLimit += 36;
      void searchItems(false);
    };
    for (const opt of document.querySelectorAll(
      "[data-filter]"
    )) {
      opt.onclick = () => {
        filter = opt.dataset.filter ?? "sites";
        void searchItems();
      };
    }
    for (const [key, title] of [
      ["uspensky", "Успенский собор"],
      ["veles", "Капище Велеса"],
      ["volkov-modern", "Театр Волкова"]
    ]) {
      const shot = make("button");
      const img = make("img");
      img.src = portrait(key);
      img.alt = "";
      img.width = 138;
      img.height = 92;
      shot.dataset.model = key;
      shot.append(img, make("span", title));
      if (key === "veles") shot.append(make("small", "По преданию"));
      shot.setAttribute("aria-label", `Рассмотреть в 3D · ${title}`);
      shot.onclick = () => void openEntry(key, plates[active].shown);
      element("examples").append(shot);
    }
  }

  // rivers.ts
  var chartRevision = 0;
  async function riverPage(year = 1911) {
    const entry = edition.rivers.find((item2) => item2[0] === year) ?? edition.rivers[1];
    const [date, title, description, refs] = entry;
    const request = ++chartRevision;
    const frame = element("chart-frame");
    const status = element("chart-status");
    const compare2 = button("toggle-plan");
    const chart = picture("chart");
    status.hidden = true;
    frame.setAttribute("aria-busy", "true");
    compare2.disabled = true;
    const next = new Image(1700, 1150);
    next.src = asset(`water-${date}.webp`);
    try {
      await next.decode();
      if (next.naturalWidth !== 1700 || next.naturalHeight !== 1150)
        throw new Error("Unregistered river chart");
    } catch {
      if (request !== chartRevision) return;
      frame.setAttribute("aria-busy", "false");
      compare2.disabled = !chart.dataset.year;
      status.textContent = `Схема ${date} года не загрузилась. Нажмите на год ещё раз.`;
      status.hidden = false;
      return;
    }
    if (request !== chartRevision || !dialog("rivers").open) return;
    next.dataset.year = String(date);
    next.id = "chart";
    next.alt = `${title} · схема берегов в ${date} году`;
    chart.replaceWith(next);
    frame.setAttribute("aria-busy", "false");
    compare2.disabled = false;
    element("chart-title").textContent = title;
    element("chart-note").textContent = description;
    element("chart-links").hidden = false;
    sources(element("chart-links"), refs);
    for (const opt of document.querySelectorAll(
      "[data-water-year]"
    ))
      pressed(opt, Number(opt.dataset.waterYear) === date);
    setPlan(date);
    updateLink();
  }
  function updateLink() {
    if (!dialog("rivers").open) return;
    const data = bookmark();
    data.set("rivers", String(dateShown));
    if (showScan) data.set("plan", input("reveal").value);
    address(data);
  }
  function rivers(year = 1911, extent) {
    if (extent !== void 0 && Number.isFinite(extent)) {
      input("reveal").value = String(extent);
      showScan = true;
    }
    if (dialog("info").open) dialog("info").close();
    showDialog("rivers");
    element("rivers").querySelector(".dialog-body")?.scrollTo(0, 0);
    void riverPage(year);
  }
  function setupRivers() {
    button("water").onclick = button("open-rivers").onclick = () => rivers();
    for (const [year] of edition.rivers) {
      const btn = make("button", String(year));
      btn.dataset.waterYear = String(year);
      btn.onclick = () => void riverPage(year);
      element("chart-tabs").append(btn);
    }
    cascade();
    for (const el of document.querySelectorAll(
      "[data-compare]"
    )) {
      el.onclick = () => {
        const [a, b] = (el.dataset.compare ?? "").split(",").map(Number);
        dialog("rivers").close();
        compare(a, b, true);
        setSplit(50);
        if (window.innerWidth < 784) pair.scrollIntoView({ block: "start" });
      };
    }
    dialog("rivers").addEventListener("close", () => {
      if (!dialog("rivers").open) {
        chartRevision++;
        epoch++;
        address();
      }
    });
    button("toggle-plan").onclick = () => {
      showScan = !showScan;
      void scan();
      updateLink();
    };
    input("reveal").oninput = reveal;
    input("reveal").onchange = updateLink;
    const frame = element("chart-frame");
    const slide = (event) => {
      const bounds = frame.getBoundingClientRect();
      input("reveal").value = String(
        Math.round((event.clientX - bounds.x) * 100 / bounds.width)
      );
      reveal();
    };
    frame.onpointerdown = (event) => {
      if (event.button !== 0 || element("underlay").hidden) return;
      frame.setPointerCapture(event.pointerId);
      slide(event);
    };
    frame.onpointermove = (event) => {
      if (frame.hasPointerCapture(event.pointerId)) slide(event);
    };
    frame.onlostpointercapture = updateLink;
  }
  var dateShown = 1911;
  var showScan = false;
  var plan = edition.plans["1911"];
  var epoch = 0;
  function setPlan(date) {
    dateShown = date;
    plan = date === 1770 ? edition.plans.xviii : edition.plans["1911"];
    element("bank-legend").hidden = date === 2026;
    void scan();
  }
  function reveal() {
    const value = input("reveal").value;
    input("reveal").style.setProperty("--fill", `${value}%`);
    element("chart-frame").style.setProperty("--extent", `${value}%`);
    input("reveal").setAttribute(
      "aria-valuetext",
      `Архивный план занимает ${value}%`
    );
  }
  async function scan() {
    const pending = ++epoch;
    const status = element("plan-status");
    const compare2 = button("toggle-plan");
    const panel = element("chart-compare");
    const legend = element("plan-button");
    const img = picture("archive");
    const map = element("underlay");
    const divide = element("divide");
    status.hidden = true;
    panel.hidden = map.hidden = divide.hidden = true;
    compare2.setAttribute("aria-expanded", "false");
    const label2 = plan === edition.plans.xviii ? "Сравнить с планом XVIII века" : "Сравнить с планом 1911 года";
    legend.textContent = label2;
    if (!showScan) return;
    legend.textContent = "Загружаем план…";
    try {
      if (img.dataset.file !== plan.asset) {
        img.dataset.file = plan.asset;
        img.src = asset(plan.asset);
      }
      await img.decode();
      if (pending !== epoch) return;
      const chart = picture("chart");
      const w = Number(chart.getAttribute("width")), h = Number(chart.getAttribute("height"));
      const [a, b, c, d, x, y] = plan.transform;
      if (img.naturalWidth !== plan.width || img.naturalHeight !== plan.height)
        throw new Error("Unregistered scan");
      img.style.transform = `matrix(${[a, b, c, d, 0, 0].join(",")})`;
      img.style.width = `${100 * plan.width / w}%`;
      img.style.height = `${100 * plan.height / h}%`;
      img.style.left = `${100 * x / w}%`;
      img.style.top = `${100 * y / h}%`;
      img.alt = plan.label;
      const caption = element("plan-origin");
      caption.replaceChildren();
      link(caption, plan.label, plan.src);
      caption.append(". Двигайте ползунок, чтобы сверить изгибы рек.");
      legend.textContent = "Убрать архивный план";
      compare2.setAttribute("aria-expanded", "true");
      reveal();
      panel.hidden = map.hidden = divide.hidden = false;
    } catch {
      if (pending !== epoch) return;
      showScan = false;
      updateLink();
      delete img.dataset.file;
      status.hidden = false;
      status.textContent = "Не удалось загрузить план. Нажмите ещё раз.";
      legend.textContent = label2;
    }
  }
  function cascade() {
    const list = element("cascade-list");
    const course = make("div", void 0, "course");
    const { plan: plan2, ivankovo, uglich, rybinsk, gorky, kostroma } = edition.cascade;
    function reach([caption, detail, refs], open = false, branch = false) {
      const section = make("details");
      const [year, name] = caption.split(" · ");
      const summary = make("summary");
      summary.append(make("b", year), name);
      const links2 = make("div", void 0, "links");
      sources(links2, refs);
      section.append(summary, make("p", detail), links2);
      section.open = open;
      if (branch) section.classList.add("branch");
      return section;
    }
    const stop = make("div", "Ярославль · устье Которосли", "course-place");
    course.append(
      reach(ivankovo),
      reach(uglich),
      reach(rybinsk),
      stop,
      reach(kostroma, true, true),
      reach(gorky, true)
    );
    list.append(course, reach(plan2));
  }

  // start.ts
  function setupNotes() {
    const n = years.length;
    const total = num(n) + " " + (n % 100 >= 11 && n % 100 <= 14 ? "снимков" : n % 10 === 1 ? "снимок" : n % 10 >= 2 && n % 10 <= 4 ? "снимка" : "снимков");
    element("method").textContent = "В атласе " + total + ". Основной шаг пять лет, дополнительные даты отмечают события и перестройки. Время под заметкой соответствует фильму. Хотя бы в одном кадре можно выбрать " + num(edition.seen) + " объектов. Для " + num(edition.blocks) + " зданий построены объёмы по индивидуальным контурам. Памятники и их исторические версии собраны в отдельной коллекции. В ней есть и сцены вне карты. Капище Велеса следует преданию, киевские боги показаны для сравнения, арка в дамбе располагалась за границей вида.";
    element("total").textContent = total;
    button("about").onclick = () => {
      const data = element("download");
      data.download = "yaroslavl-centre.json.gz";
      if (!data.hasAttribute("href")) data.href = asset("centre.json.gz");
      showDialog("info");
    };
    sources(element("bibliography"), Object.keys(edition.sources));
    setupRivers();
    for (const modal of document.querySelectorAll("dialog")) {
      const close = modal.querySelector(".close");
      if (close) close.onclick = () => modal.close();
      modal.addEventListener("click", (event) => {
        if (event.target !== modal) return;
        const box = modal.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)
          modal.close();
      });
    }
  }
  var navigation = 0;
  var closing = Promise.resolve();
  async function navigate(hash) {
    const request = ++navigation;
    pause();
    beginSelection();
    const dialogs = document.querySelectorAll("dialog[open]");
    if (dialogs.length) {
      closing = Promise.all(
        Array.from(
          dialogs,
          (modal) => new Promise((resolve) => {
            modal.addEventListener("close", () => resolve(), { once: true });
            modal.close();
          })
        )
      );
    }
    await closing;
    if (request !== navigation) return;
    const state = new URLSearchParams(hash);
    const [left, right] = (state.get("compare") ?? "1010,2026").split(",").map(Number);
    restoreComparison(left, right, state.get("active") === "a" ? "a" : "b");
    layout(state.get("view") === "curtain");
    const ready = updatePair();
    const obj = state.get("object") ?? hash;
    const id = Object.hasOwn(edition.sites, obj) ? edition.sites[obj].row : Number(obj);
    if (state.has("rivers") || hash === "rivers")
      rivers(
        Number(state.get("rivers")),
        state.has("plan") ? Number(state.get("plan")) : void 0
      );
    else if (Object.hasOwn(edition.essays, obj)) await openEssay(obj);
    else if (Number.isInteger(id) && id > 0 && id <= edition.count) {
      const year = Number(state.get("year"));
      await openStory(
        id,
        years.includes(year) ? nearest(year) : chosen[active],
        !years.includes(year)
      );
    }
    await ready;
  }
  function start() {
    setupComparison();
    setupCatalog();
    setupMap();
    setupStory();
    setupNotes();
    window.addEventListener("hashchange", (event) => {
      void navigate(new URL(event.newURL).hash.slice(1));
    });
    void navigate(location.hash.slice(1));
    void loadProfiles().catch(() => {
      element("hint").textContent = "Каталог не загрузился. Повторите попытку через кнопку «Объекты».";
    });
  }
  start();
})();
