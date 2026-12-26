"use strict";
(() => {
  // city-link.ts
  var currentCity;
  function activateCity(link2) {
    currentCity = link2;
  }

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
  var cityOnly = edition.offline && $doc.dataset.entry === "city";
  var years = edition.calendar;
  var latest = years.length - 1;
  function make(tag, text2, cls) {
    const el = document.createElement(tag);
    if (text2 !== void 0) el.textContent = text2;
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
  function link(target2, name, url) {
    const a = make("a", name);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    target2.append(a);
  }
  function sources(target2, ids) {
    target2.replaceChildren();
    for (const id of new Set(ids)) {
      const [name, url] = edition.sources[id];
      link(target2, name, url);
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
  var MiB = 1024 * 1024;
  function requireAsset(ok) {
    if (!ok) throw new Error("Damaged or missing asset");
  }
  async function bounded(stream, max, signal) {
    const reader = stream.getReader();
    const chunks2 = [];
    let length = 0;
    try {
      while (true) {
        signal.throwIfAborted();
        const { value, done } = await reader.read();
        if (done) break;
        length += value.byteLength;
        requireAsset(length <= max);
        chunks2.push(value);
      }
    } finally {
      await reader.cancel();
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks2) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return bytes.buffer;
  }
  async function verified(name, stop2) {
    stop2.throwIfAborted();
    requireAsset(Object.hasOwn(edition.assets, name));
    const max = 8 * MiB;
    let raw;
    if (edition.offline) {
      const encoded = element(`asset-${name}`).textContent;
      requireAsset(encoded && encoded.length <= max * 4 / 3);
      raw = binary(encoded);
    } else {
      const response = await fetch(asset(name), { signal: stop2 });
      requireAsset(response.ok && response.body);
      raw = await bounded(response.body, max, stop2);
    }
    const hash = await crypto.subtle.digest("SHA-256", raw);
    requireAsset(
      Array.from(
        new Uint8Array(hash),
        (value) => value.toString(16).padStart(2, "0")
      ).join("") === edition.assets[name]
    );
    stop2.throwIfAborted();
    if (name.endsWith(".webp")) return raw;
    const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream("gzip"));
    return bounded(stream, 20 * MiB, stop2);
  }
  async function readFile(name, verify, signal) {
    signal?.throwIfAborted();
    const controller = new AbortController();
    const cancel = () => controller.abort();
    signal?.addEventListener("abort", cancel, { once: true });
    const timeout = setTimeout(() => controller.abort(), 3e4);
    try {
      if (verify) return await verified(name, controller.signal);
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
  function checkedAsset(name, signal) {
    return readFile(name, true, signal);
  }
  function inflate(name, signal) {
    const model = name === "profiles.bin" || /^(city3d-|mesh-|houses-)/.test(name);
    const check = Boolean(edition.city && model && crypto.subtle);
    return readFile(name, check, signal);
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
  function variants(id) {
    const key = place(id)[7];
    return key ? indexData.groups[key] : [id];
  }
  function variantAt(id, index) {
    if (!id) return;
    const date = years[index];
    return variants(indexData.redirects[id] ?? id).find((row) => {
      const item2 = place(row);
      return item2[1] <= date && date < item2[2];
    });
  }
  function includeSurvey(extra, houses) {
    if (!edition.city || edition.count + extra.length !== edition.city.count)
      throw new Error("Unregistered city extension");
    if (indexData.objects.length === edition.city.count + 1) return;
    if (indexData.objects.length !== edition.count + 1 || Object.keys(houses).some((key) => Object.hasOwn(indexData.houses, key)))
      throw new Error("Conflicting city extension");
    indexData = {
      ...indexData,
      objects: indexData.objects.concat(extra),
      houses: { ...indexData.houses, ...houses }
    };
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
        let cell2 = 0;
        for (let i = start2 + 1; i <= start2 + n; i++) {
          cell2 += u[i];
          if (cell2 >= this.map.length) throw new Error("Coverage offset");
          this.map[cell2] ^= u[i + n];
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
    const pending2 = inflate(`pick-${key}.bin`).then((raw) => new Coverage(raw, key)).catch((error) => {
      if (chunks.get(key) === pending2) chunks.delete(key);
      throw error;
    });
    if (chunks.size >= 3) chunks.delete(chunks.keys().next().value ?? -1);
    chunks.set(key, pending2);
    return pending2;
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
      const request2 = ++this.epoch;
      if (index === this.shown) return () => this.epoch === request2;
      const source = cityShot(index);
      const tmp = new Image();
      tmp.src = source;
      try {
        await tmp.decode();
      } catch (e) {
        if (this.epoch === request2) throw e;
        return void 0;
      }
      return () => {
        if (this.epoch !== request2) return false;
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

  // geometry.ts
  function geometry(data) {
    const view = new DataView(data);
    if (view.byteLength < 32 || view.getUint32(0, true) !== 827474265)
      throw new Error("Model header");
    const groups = view.getUint32(4, true);
    const origin = [8, 12, 16].map((n) => view.getFloat32(n, true));
    const size = [20, 24, 28].map((n) => view.getFloat32(n, true));
    if (![...origin, ...size].every(Number.isFinite) || Math.min(...size) <= 0)
      throw new Error("Model dimensions");
    const count = (data.byteLength - 32 - 8 * groups) / 6;
    if (count <= 0 || count > 12e5 || count % 3 !== 0 || groups < 1 || groups > 256)
      throw new Error("Model size");
    const parts = [];
    let offset = 32;
    for (let i = 0; i < groups; i++) {
      const n = view.getUint32(offset, true);
      if (n === 0 || n % 3 !== 0 || offset + 8 + n * 6 > data.byteLength)
        throw new Error("Material size");
      const rgbm = view.getUint32(offset + 4, true);
      parts.push({ rgbm, points: new Uint16Array(data, offset + 8, n * 3) });
      offset += 8 + n * 6;
    }
    if (offset !== data.byteLength) throw new Error("Model length");
    return { count, origin, size, parts };
  }

  // mesh.ts
  function unpack(data, angle) {
    const { count, size, parts } = geometry(data);
    const max = Math.max(...size);
    const vertices = new Float32Array(7 * (count + 6));
    let write = 0;
    for (const { rgbm, points } of parts) {
      for (let j = 0; j < points.length; j += 3) {
        for (let axis = 0; axis < 3; axis++)
          vertices[write++] = (points[j + axis] / 32767.5 - 1) * size[axis] / max;
        for (let channel = 0; channel < 4; channel++)
          vertices[write++] = (rgbm >>> channel * 8 & 255) / 255;
      }
    }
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
      const dict = await decoded(
        typeof pack === "number" ? `houses-${pack}.bin` : pack
      );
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
  function gpuRenderer(canvas2, gl) {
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
    const depth2 = pipeline(
      "#version 300 es\nprecision highp float;\nvoid main(){}"
    );
    const image = pipeline(fragmentShader);
    const target2 = gl.createFramebuffer();
    const map = gl.createTexture();
    const buffer = gl.createBuffer();
    if (!target2 || !map || !buffer) throw new Error("Graphics allocation");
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
    gl.bindFramebuffer(gl.FRAMEBUFFER, target2);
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
        const { width: w, height: h } = canvas2;
        const axes = basis(view);
        gl.bindTexture(gl.TEXTURE_2D, null);
        gl.useProgram(depth2.prog);
        gl.uniform1i(depth2.pass, 1);
        gl.uniform4fv(depth2.basis, axes);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target2);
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
  function rasterRenderer(canvas2) {
    const context = canvas2.getContext("2d");
    if (!context) throw new Error("Missing renderer");
    let mesh;
    let screen2;
    return {
      kind: "canvas2d",
      upload(model) {
        mesh = model;
        screen2 = new Float32Array(3 * model.count);
      },
      render(view) {
        const [s, c, u, v] = basis(view);
        const { width: w, height: h } = canvas2;
        const pixels = context.createImageData(w, h);
        const z = new Float32Array(w * h).fill(Infinity);
        const [sx, sy, dx, dy] = fit(mesh, w, h, view);
        const a = mesh.vertices;
        const b = screen2;
        for (let i = 0, j = 0; i < mesh.count * 7; i += 7, j += 3) {
          const along = s * a[i] + c * a[i + 1];
          b[j] = (1 + dx + sx * (c * a[i] - s * a[i + 1])) * 0.5 * w;
          b[j + 1] = (1 - dy - sy * (u * along + v * a[i + 2])) * 0.5 * h;
          b[j + 2] = v * along - u * a[i + 2];
        }
        for (let k = 0, paint3 = 3; k < b.length; k += 9, paint3 += 21) {
          const x = b[k], y = b[k + 1], depth2 = b[k + 2];
          const ax = b[k + 3] - x, ay = b[k + 4] - y, az = b[k + 5] - depth2;
          const bx = b[k + 6] - x, by = b[k + 7] - y, bz = b[k + 8] - depth2;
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
          const red = a[paint3] * shade, green = a[paint3 + 1] * shade, blue = a[paint3 + 2] * shade;
          for (let j = t; j <= f; j++)
            for (let i = l; i <= r; i++) {
              const px = i + 0.5 - x, py = j + 0.5 - y;
              const m = (px * by - py * bx) / det;
              if (m < 0 || m > 1) continue;
              const n = (ax * py - ay * px) / det;
              if (n < 0 || n + m > 1) continue;
              const point = w * j + i, value = depth2 + az * m + bz * n;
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
  function mapPeriod(item2) {
    const first = years.findIndex((date) => date >= item2[1] && date < item2[2]);
    let last = first;
    if (first >= 0) {
      while (last < latest && years[last + 1] < item2[2]) last++;
    }
    return [first, last];
  }
  function mapIndex(item2, index) {
    const [first, last] = mapPeriod(item2);
    return first < 0 ? index : clamp(index, first, last);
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
      button("city-focus").hidden = true;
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
    button("city-focus").hidden = !edition.city;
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
    const target2 = element("references");
    sources(target2, refs);
    if (item2[8]) {
      const type = { n: "node", r: "relation", w: "way" }[item2[8][0]];
      if (type)
        link(
          target2,
          `Место на OpenStreetMap · ${item2[8]}`,
          `https://www.openstreetmap.org/${type}/${item2[8].slice(1)}`
        );
    }
    const phases = element("phases");
    phases.replaceChildren();
    const related = variants(id);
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
    const [from, to] = currentCity ? mapPeriod(item2) : [item2[3], item2[4]];
    first.hidden = from < 0;
    last.hidden = to < 0 || to === from;
    best.hidden = Boolean(currentCity) || item2[5] < 0;
    if (!first.hidden) first.textContent = `Первый · ${years[from]}`;
    if (!last.hidden) last.textContent = `Последний · ${years[to]}`;
    first.onclick = () => void tell(from);
    last.onclick = () => void tell(to);
    best.onclick = () => void tell(item2[5]);
    setLabel(
      button("prior"),
      currentCity ? "Предыдущая дата" : "Предыдущий снимок"
    );
    setLabel(
      button("following"),
      currentCity ? "Следующая дата" : "Следующий снимок"
    );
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
    const relative = variantAt(requested, index);
    const id = relative ?? requested;
    button("site-zoom").disabled = true;
    button("city-focus").disabled = true;
    element("visibility").textContent = currentCity ? `Карта ${date} года…` : `Снимок ${date} года…`;
    try {
      if (currentCity) {
        const ok = await currentCity.inspect(id, index);
        if (token !== storyEpoch || !story.open) return;
        if (!ok) throw new Error("Cannot display this date");
        spot = void 0;
      } else {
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
      }
      element("loc-year").textContent = String(date);
      setLabel(
        button("site-zoom"),
        `${String(date)} год · Увеличить место на снимке`
      );
      button("site-zoom").disabled = Boolean(currentCity);
      button("city-focus").disabled = false;
      const target2 = mapIndex(place(id), index);
      element("city-focus-label").textContent = target2 === index ? "Показать на 3D-карте" : `Показать на 3D-карте · ${years[target2]} год`;
      if (shownId !== id) describe(id);
      inspecting = id;
      storyIndex = index;
      setLabel(button("share"), "Скопировать ссылку");
      element("share-state").textContent = "";
      address(objectURL());
      if (currentCity && relative)
        element("visibility").textContent = `${date} год · объект на 3D-карте`;
      else if (spot)
        element("visibility").textContent = `Точка на снимке ${date} года`;
      else if (relative)
        element("visibility").textContent = `В ${date} году объект закрыт или слишком мал для метки.`;
      else {
        const group = variants(id);
        const earlier = date < place(group[0])[1];
        const later = date >= place(group[group.length - 1])[2];
        element("visibility").textContent = earlier ? `В ${date} году объекта ещё нет.` : later ? `В ${date} году этого объекта уже нет.` : `В ${date} году на этом месте перерыв между постройками.`;
      }
    } catch {
      if (token !== storyEpoch) return;
      element("visibility").textContent = problem;
      if (storyIndex >= 0) scrub(storyIndex);
      button("city-focus").disabled = storyIndex < 0;
      button("site-zoom").disabled = Boolean(currentCity) || locator.node.hidden;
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
      if (useBest && currentCity) {
        index = mapIndex(obj, index);
      } else if (useBest && obj[5] >= 0) {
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
  function setupStory(focus2) {
    button("city-focus").onclick = () => {
      if (!inspecting || storyIndex < 0) return;
      const id = inspecting;
      const index = mapIndex(place(id), storyIndex);
      story.addEventListener("close", () => focus2(id, index), { once: true });
      story.close();
    };
    story.addEventListener("cancel", (e) => {
      if (inspector.expanded()) {
        e.preventDefault();
        inspector.expand(false);
      }
    });
    story.addEventListener("close", () => {
      if (story.open) return;
      currentCity?.stop();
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
      currentCity?.stop();
      button("city-focus").disabled = true;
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
    const status2 = element(from ? "hint" : "magnify-hint");
    status2.textContent = "Ищем объект на снимке…";
    try {
      const [map] = await Promise.all([coverage(i), loadProfiles()]);
      if (picking !== action || from && plates[from].shown !== i) return;
      const id = map.select(i, point);
      if (id) {
        status2.textContent = instructions;
        await openStory(id, i);
      } else if (from) {
        status2.textContent = instructions;
        await openMap(i, point);
      } else {
        status2.textContent = "Здесь видна поверхность или вода. Нажмите на постройку, дерево или судно.";
      }
    } catch {
      if (picking === action) status2.textContent = problem;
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
    const canvas2 = make("canvas");
    canvas2.hidden = true;
    canvas2.dataset.scale = String(tile.scale);
    canvas2.width = WIDTH + 2;
    canvas2.height = HEIGHT + 2;
    const x = tile.id % tile.across, y = Math.floor(tile.id / tile.across);
    canvas2.style.left = `${(x - 1 / WIDTH) * 100 / tile.across}%`;
    canvas2.style.top = `${(y - 1 / HEIGHT) * 100 / tile.down}%`;
    canvas2.style.width = `${(WIDTH + 2) * 100 / (WIDTH * tile.across)}%`;
    canvas2.style.height = `${(HEIGHT + 2) * 100 / (HEIGHT * tile.down)}%`;
    const dest = { canvas: canvas2, scale: tile.scale, frame, revision: -1 };
    canvas2.addEventListener("contextlost", () => {
      canvas2.hidden = true;
      dest.revision = -1;
      dest.cells = void 0;
    });
    canvas2.addEventListener("contextrestored", refresh2);
    layer.append(canvas2);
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
      const next = word(i), cell2 = word(i + 2);
      if (next < last || next >= tile.end || cell2 >= COUNT || next === last && cell2 <= pos)
        throw new Error("Invalid detail timeline");
      last = next;
      pos = cell2;
      dates.push(next);
      positions.push(cell2);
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
    const sides3 = Object.values(shots).map((shot) => {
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
    function release2(task) {
      const bitmap = decoded2.get(task);
      if (bitmap) {
        decoded2.delete(task);
        pixels -= bitmap.width * bitmap.height;
        bitmap.close();
      }
    }
    function forget(task) {
      task.controller.abort();
      release2(task);
      tasks.delete(task.tile.name);
    }
    function remove(surfaces, name, dest) {
      dest.canvas.remove();
      dest.canvas.width = 0;
      surfaces.delete(name);
    }
    function discardPreviews() {
      for (const { drawn } of sides3) {
        const high = [...drawn.values()].filter((dest) => dest.scale === 6);
        if (!high.length || high.some((dest) => dest.canvas.hidden)) continue;
        for (const [name, dest] of drawn)
          if (dest.scale === 3) remove(drawn, name, dest);
      }
    }
    function draw2(task, packet, image) {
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
        draw2(task, packet, image);
        discardPreviews();
        if (!packet.dates.length) release2(task);
        for (const old of decoded2.keys()) {
          if (pixels <= MAX_BITMAP_PIXELS) break;
          release2(old);
        }
      } catch {
        release2(task);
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
      for (const side of sides3) {
        const { drawn, layer, shot } = side;
        const frame = shot.shown;
        const width = shot.node.clientWidth;
        const target2 = width * window.devicePixelRatio * view.scale;
        const enabled = width > 0 && frame >= 0 && view.scale >= 1.35 && (target2 > edition.width || view.scale >= 2);
        const scale = view.scale >= 5 || view.scale >= 3.5 && target2 > edition.width * 3 ? 6 : 3;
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
          draw2(task, task.packet, image);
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
    for (const side of sides3) observer.observe(side.shot.node);
    signal.addEventListener(
      "abort",
      () => {
        observer.disconnect();
        clearTimeout(timer2);
        waiting = [];
        for (const task of tasks.values()) forget(task);
        for (const side of sides3) {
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
    const details2 = startDetails(shots, signal);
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
      if (!signal.aborted) details2?.move(view);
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
    let pinch2;
    let dragged = false;
    pair2.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0 || held2.size >= 2 || !(e.target instanceof Element))
          return;
        const target2 = e.target.closest(".picture, #seam");
        if (!target2) return;
        const seam = target2.id === "seam";
        const frame = (seam ? pair2 : target2).getBoundingClientRect();
        dragged = held2.size > 0;
        held2.set(e.pointerId, { x: e.clientX, y: e.clientY, frame, target: target2 });
        if (held2.size === 2) {
          const [a, b] = held2.values();
          pinch2 = { start: focus(a, b), view };
        }
        if (!seam) target2.setPointerCapture(e.pointerId);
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
        const before = pinch2?.start ?? focus(a);
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        const after = focus(a, b);
        adjust(after.span / before.span, before, after, pinch2?.view);
      },
      { capture: true, signal }
    );
    const release2 = (e) => {
      if (held2.delete(e.pointerId)) pinch2 = void 0;
    };
    for (const type of [
      "pointerup",
      "pointercancel",
      "lostpointercapture"
    ])
      pair2.addEventListener(type, release2, { signal });
    const cancel = () => {
      for (const [id, contact] of held2)
        if (contact.target.hasPointerCapture(id)) pair2.setPointerCapture(id);
      held2.clear();
      pinch2 = void 0;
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
      refresh: details2?.refresh,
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
    let camera2;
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
      camera2?.stop();
      camera2 = void 0;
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
      camera2 = startCamera(shots);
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
    return () => camera2?.refresh?.();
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
    currentCity?.stop();
    pause();
    picking++;
    const modal = dialog(id);
    if (!modal.open) modal.showModal();
  }
  function errorNotice(message2 = "") {
    const el = element("failure");
    el.hidden = !message2;
    el.textContent = message2;
  }
  function bookmark() {
    const a = years[chosen.a], b = years[chosen.b];
    const q = new URLSearchParams();
    q.set("compare", `${a},${b}`);
    if (curtain) q.set("view", "curtain");
    if (active === "a") q.set("active", "a");
    currentCity?.save(q);
    return q;
  }
  function address(data = bookmark()) {
    const hash = `#${data.toString().replaceAll("%2C", ",")}`;
    if (!edition.offline && location.hash !== hash)
      history.replaceState(null, "", hash);
  }
  function chapter(year) {
    let target2 = edition.timeline[0];
    for (const c of edition.timeline) {
      if (c[0] > year) break;
      target2 = c;
    }
    return target2;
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
  function suspendComparison() {
    pause();
    beginSelection();
    clearTimeout(scheduledChange);
    version++;
    for (const side of sides) plates[side].cancel();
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
    const request2 = ++version;
    const playing2 = auto && inTimelapse();
    const started = performance.now();
    clearTimeout(scheduledChange);
    errorNotice();
    if (!playing2) refresh();
    const done = await Promise.all(sides.map((s) => display(s, chosen[s])));
    if (request2 !== version || !done.every(Boolean)) return;
    if (!playing2 && !previewTimer && !document.querySelector("dialog[open]"))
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
      const target2 = timeline.valueAsNumber;
      chosen[active] = target2;
      await updatePair();
      if (previewTimer !== sample) return;
      previewTimer = 0;
      if (target2 !== timeline.valueAsNumber) scrubTimeline();
    }, 80);
    previewTimer = sample;
  }
  function chooseYear(i, manual = true, debounce = false) {
    if (currentCity) return currentCity.choose(clamp(i, 0, latest));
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
    element("dates-side").textContent = currentCity ? `3D-карта · ${years[chosen[active]]}` : `Год ${where(active)}`;
    const jump = input("jump");
    jump.value = String(years[chosen[active]]);
    element("nearest").textContent = "Для промежуточного года откроется ближайшая доступная дата.";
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
      element("nearest").textContent = Number.isFinite(value) && value >= 1010 && value <= 2026 ? `Откроется ${currentCity ? "карта" : "снимок"} ${years[nearest(value)]} года.` : "Выберите год с 1010 по 2026.";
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
    for (const tick2 of [...ticks].slice(1, -1)) {
      tick2.style.left = `${100 * nearest(Number(tick2.textContent)) / latest}%`;
    }
    window.addEventListener("keydown", (event) => {
      if (currentCity || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.target instanceof HTMLInputElement || document.querySelector("dialog[open]"))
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
  var normalize = (text2) => text2.toLocaleLowerCase("ru").replaceAll("ё", "е").replaceAll(/[^a-zа-я0-9]+/g, " ").trim();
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
  function card(key, title, details2, number) {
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
    const text2 = make("span", title, "name");
    text2.append(make("small", details2));
    row.append(text2, icon("right"));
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
    const city2 = currentCity;
    const index = city2 ? chosen[active] : plates[active].shown;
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
      const original = await loadProfiles();
      const data = city2 ? indexData : original;
      if (token !== queryID) return;
      const shown = !city2 && currentFilter === "frame" && index >= 0 ? (await coverage(index)).present(index) : void 0;
      if (token !== queryID || !dialog("directory").open) return;
      const query = normalize(input("search").value);
      const number = query && /^\d+$/.test(query) ? Number(query) : 0;
      const tokens = query.split(" ").filter(Boolean).map((t) => inflections.get(t) ?? t);
      const matches = (text2) => tokens.every((t) => text2.includes(t));
      const found = [];
      const include = (id) => {
        if (data.redirects[id]) {
          if (!number) return;
          id = data.redirects[id];
        }
        const p = data.objects[id];
        if (!p || shown && !shown[id]) return;
        if (city2 && currentFilter === "frame" && (years[index] < p[1] || years[index] >= p[2]))
          return;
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
      count.textContent = n ? `Найдено ${num(n)}${currentFilter === "frame" && index >= 0 ? ` · ${years[index]} год` : ""}` : "Совпадений нет. Измените запрос или выберите «Все объекты».";
      const list = document.createDocumentFragment();
      for (const id of cards.slice(0, searchLimit)) list.append(item(id, index));
      results.replaceChildren(list);
      button("more").hidden = n <= searchLimit;
    } catch {
      if (token === queryID) count.textContent = problem;
    }
  }
  function directory(query = "") {
    const scope = document.querySelector('[data-filter="frame"]');
    if (scope) scope.textContent = currentCity ? "В этом году" : "На снимке";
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
      const note = key === "veles" ? "По преданию" : "";
      if (note) shot.append(" ", make("small", note));
      shot.setAttribute(
        "aria-label",
        `Рассмотреть в 3D · ${title}${note ? ` ${note}` : ""}`
      );
      shot.onclick = () => void openEntry(key, plates[active].shown);
      element("examples").append(shot);
    }
  }

  // city-camera.ts
  // Keep the original camera links (0 = map, 1 = walk) valid.
  var travelModes = ["map", "walk", "run", "fly"];
  var movementButtons = travelModes.slice(1);
  var minAltitude = 6, maxAltitude = 1500;
  function onFoot(view) {
    return view.mode === "walk" || view.mode === "run";
  }
  function footSpeed(view, shift = false) {
    return view.mode === "run" || shift ? 5 : 2.9;
  }
  var initial = {
    x: 718,
    y: -287,
    distance: 1575,
    heading: -31,
    tilt: 39,
    mode: "map"
  };
  function homeView(width, height) {
    return { ...initial, tilt: width < height * 0.8 ? 47 : initial.tilt };
  }
  var rad = Math.PI / 180;
  var direction = (angle) => Math.sin(rad * angle);
  var normal = (angle) => Math.cos(rad * angle);
  function constrain(view, meta) {
    const [left, bottom] = meta.origin, [cols, rows] = meta.grid;
    view.x = clamp(view.x, left + 6, left + (cols - 1) * meta.cell - 6);
    view.y = clamp(view.y, bottom + 6, bottom + (rows - 1) * meta.cell - 6);
    view.heading = (view.heading % 360 + 540) % 360 - 180;
    view.tilt = clamp(view.tilt, view.mode === "map" ? 12 : -77, onFoot(view) ? 74 : 90);
    // In flight, the third camera coordinate is height above the surface.
    view.distance = view.mode === "fly" ? clamp(view.distance, minAltitude, maxAltitude) : clamp(view.distance, 18, 7200);
    return view;
  }
  function readView(value, meta, fallback = initial) {
    const args = value?.split(",");
    if (!args || args.length !== 6 || !args.every((v) => /^-?\d{1,5}(\.\d{1,4})?$/.test(v)))
      return { ...fallback };
    const [x, y, distance, heading, tilt, index] = args.map(Number);
    const mode = travelModes[index];
    if (!mode) return { ...fallback };
    return constrain({ x, y, distance, heading, tilt, mode }, meta);
  }
  function encodeView(v) {
    return [v.x, v.y, v.distance, v.heading, v.tilt, travelModes.indexOf(v.mode)].map((f) => Math.round(f * 100) / 100).join(",");
  }
  function camera(view, surface2, aspect) {
    const s = direction(view.heading), c = normal(view.heading);
    const sin = direction(view.tilt), cos = normal(view.tilt);
    const forward = [s * cos, c * cos, -sin];
    const right = [c, -s, 0], up = [s * sin, c * sin, cos];
    const orbit = view.mode === "map";
    const range = orbit ? view.distance : 0;
    const x = view.x - range * forward[0], y = view.y - range * forward[1];
    const floor = Math.max(0, surface2.level(view.x, view.y));
    const z = orbit ? Math.max(
      floor + Math.min(11, range * 0.09) + range * sin,
      surface2.level(x, y) + 2
    ) : floor + (onFoot(view) ? 1.72 : view.distance);
    const vertical = (orbit ? 0.41 : 0.57) * Math.max(1, Math.min(1.7, 0.87 / aspect));
    return {
      eye: [x, y, z],
      right,
      up,
      forward,
      horizontal: vertical * aspect,
      vertical,
      near: orbit ? Math.max(0.35, range * 5e-3) : 0.14,
      far: 15e3
    };
  }
  function project(frame, x, y, z) {
    const dx = x - frame.eye[0], dy = y - frame.eye[1], dz = z - frame.eye[2];
    const dot = (v) => v[0] * dx + v[1] * dy + v[2] * dz;
    const depth2 = dot(frame.forward);
    return {
      x: 0.5 + dot(frame.right) / (2 * depth2 * frame.horizontal),
      y: 0.5 - dot(frame.up) / (2 * depth2 * frame.vertical),
      depth: depth2
    };
  }
  function target(frame, surface2, u, v) {
    const dx = (u * 2 - 1) * frame.horizontal, dy = (1 - v * 2) * frame.vertical;
    const ray = frame.forward.map(
      (f, i) => f + dx * frame.right[i] + dy * frame.up[i]
    );
    if (ray[2] > -0.1) return;
    const [x, y, z] = frame.eye;
    let t = -z / ray[2];
    for (let i = 0; i < 4; i++) {
      const h = Math.max(0, surface2.level(x + t * ray[0], y + t * ray[1]));
      t = (h - z) / ray[2];
    }
    if (t <= 0 || t > frame.far) return;
    return { x: x + t * ray[0], y: y + t * ray[1] };
  }
  function pan(view, dx, dy) {
    const s = direction(view.heading), c = normal(view.heading);
    view.x += dx * c + dy * s;
    view.y += dy * c - dx * s;
  }
  function zoom(view, surface2, aspect, factor, x = 0.5, y = 0.5) {
    const before = target(camera(view, surface2, aspect), surface2, x, y);
    view.distance = clamp(view.distance * factor, 18, 7200);
    const after = target(camera(view, surface2, aspect), surface2, x, y);
    if (before && after) {
      view.x += before.x - after.x;
      view.y += before.y - after.y;
    }
  }

  // city-data.ts
  var text = new TextDecoder("utf-8", { fatal: true });
  function requireData(ok) {
    if (!ok) throw new Error("Повреждены данные 3D-карты");
  }
  function decodePlan(meta, data) {
    const size = new DataView(data).getUint32(0, true);
    requireData(
      size % 4 === 0 && size + 4 + 4 * meta.count * (13 + meta.eras.length) === data.byteLength
    );
    const plan2 = JSON.parse(text.decode(new Uint8Array(data, 4, size)));
    const fields = new Float32Array(data, 4 + size);
    requireData(
      plan2.format === meta.format && fields.every(Number.isFinite) && plan2.binding.length === 3 && plan2.binding[0] === edition.world && plan2.binding[1] === edition.catalogue && plan2.binding[2] === edition.assets["profiles.bin"] && plan2.dates.length === years.length && plan2.extra.length + edition.count === meta.count && Object.keys(plan2.houses).length + edition.blocks === meta.blocks
    );
    for (const [era, a, b, t, moves] of plan2.dates) {
      requireData(
        meta.eras.includes(era) && meta.seasons.includes(a) && meta.seasons.includes(b) && Number.isFinite(t) && t >= 0 && t <= 1 && moves.length < 100
      );
      for (const [id, x, y] of moves)
        requireData(
          Number.isInteger(id) && id > 0 && id <= edition.count && place(id)[6] === "navigation" && Number.isFinite(x) && Number.isFinite(y)
        );
    }
    for (const row of plan2.extra) {
      const [key, start2, end] = row;
      requireData(
        row.length === 11 && Number.isInteger(start2) && Number.isInteger(end) && start2 >= 1010 && start2 < end && end <= 2027 && (row[6] === "tree" && key === "tilia" || row[6] === "survey" && Object.hasOwn(plan2.houses, key))
      );
    }
    const registered = /* @__PURE__ */ new Set();
    for (const tile of meta.quarters) {
      const ids = plan2.quarters[tile];
      requireData(
        ids.length > 0 && Object.hasOwn(edition.assets, `city3d-tile-${tile}.bin`)
      );
      for (const id of ids) {
        requireData(
          Number.isInteger(id) && id > 0 && id <= meta.count && !registered.has(id)
        );
        const key = id <= edition.count ? place(id)[0] : plan2.extra[id - edition.count - 1][0];
        requireData(
          Object.hasOwn(indexData.houses, key) || Object.hasOwn(plan2.houses, key) && plan2.houses[key][9] === `city3d-tile-${tile}.bin`
        );
        registered.add(id);
      }
    }
    requireData(registered.size === meta.blocks);
    return { plan: plan2, fields };
  }
  function ground(meta, era, data, base) {
    const [width, height] = meta.grid;
    requireData(data.byteLength === width * height * 2);
    const delta = new Int16Array(data);
    const values = new Float32Array(delta.length);
    let z = 0;
    for (let i = 0; i < values.length; i++) {
      z = (i % width === 0 ? 0 : z) + delta[i];
      const v = z * 0.01 + (base?.values[i] ?? 0);
      requireData(v >= -100 && v <= 300);
      values[i] = v;
    }
    const level = (x, y) => {
      const u = (x - meta.origin[0]) / meta.cell, v = (y - meta.origin[1]) / meta.cell;
      if (u < 0 || u >= width - 1 || v < 0 || v >= height - 1) return -20;
      const j = Math.floor(u), k = Math.floor(v), offset = k * width + j;
      const dx = u - j, dy = v - k;
      return (values[offset] * (1 - dx) + values[offset + 1] * dx) * (1 - dy) + (values[offset + width] * (1 - dx) + values[offset + width + 1] * dx) * dy;
    };
    return { era, values, level };
  }
  var codes = {
    leaves: 1,
    roof: 2,
    slate: 2,
    shingle: 2,
    straw: 2,
    plaster: 3,
    paint: 3,
    car: 3,
    gold: 4,
    glass: 5,
    timber: 6,
    copper: 7,
    brick: 8,
    metal: 9,
    bark: 10
  };
  var corners = [0, 1, 3, 3, 2, 0];
  function form(raw, palette, house = false) {
    const { count, origin, size, parts } = geometry(raw);
    const data = new Float32Array(count * 4);
    const colors = new Uint32Array(data.buffer);
    let cursor = 0;
    for (const { points, rgbm } of parts) {
      const kind = palette.get(rgbm);
      requireData(kind !== void 0);
      const window2 = house && kind === 5;
      if (window2) requireData(points.length % 18 === 0);
      const ink = rgbm & 16777215 | (window2 ? 11 : kind) << 24;
      for (let i = 0; i < points.length; i += 3) {
        data[cursor++] = origin[0] + size[0] * (points[i] / 65535);
        data[cursor++] = origin[1] + size[1] * (points[i + 1] / 65535);
        data[cursor++] = origin[2] + size[2] * (points[i + 2] / 65535);
        colors[cursor++] = window2 ? ink | corners[i / 3 % 6] << 28 : ink;
      }
    }
    const radius = Math.hypot(
      ...origin.map((v, i) => Math.max(Math.abs(v), Math.abs(v + size[i])))
    );
    requireData(radius > 0 && radius < 2e3);
    return { data, radius, top: origin[2] + size[2], bottom: origin[2] };
  }
  function joinForms(items, rows) {
    const count = rows.reduce(
      (n, id) => n + (items.get(place(id)[0])?.data.length ?? 0) / 4,
      0
    );
    const data = new Float32Array(count * 5);
    let p = 0;
    for (const id of rows) {
      const item2 = items.get(place(id)[0]);
      requireData(item2);
      for (let j = 0; j < item2.data.length; j += 4) {
        data[p++] = item2.data[j];
        data[p++] = item2.data[j + 1];
        data[p++] = item2.data[j + 2];
        data[p++] = item2.data[j + 3];
        data[p++] = id;
      }
    }
    return data;
  }
  var CityWorld = class _CityWorld {
    constructor(meta, plan2, fields, base, raw) {
      this.meta = meta;
      this.plan = plan2;
      this.fields = fields;
      this.base = base;
      for (const [key, value] of Object.entries(plan2.palette)) {
        requireData(/^[0-9a-f]{8}$/.test(key));
        const bytes = key.match(/../g) ?? [];
        this.palette.set(
          Number.parseInt(bytes.reverse().join(""), 16),
          codes[value] ?? 0
        );
      }
      const { base: sources2, overview } = JSON.parse(text.decode(raw));
      const models = /* @__PURE__ */ new Map();
      for (let id = 1; id <= meta.count; id++) {
        const key = id > edition.count ? plan2.extra[id - edition.count - 1][0] : place(id)[0];
        if (!this.forms.has(key)) {
          requireData(Object.hasOwn(sources2, key));
          this.forms.set(key, form(binary(sources2[key]), this.palette));
        }
        if (indexData.redirects[id] || Object.hasOwn(indexData.houses, key) || Object.hasOwn(plan2.houses, key))
          continue;
        const rows = models.get(key) ?? [];
        rows.push(id);
        models.set(key, rows);
      }
      for (const [key, rows] of models) {
        const mesh = this.forms.get(key);
        requireData(mesh && Object.hasOwn(edition.assets, `mesh-${key}.bin`));
        this.groups.push({
          key,
          rows,
          form: mesh,
          coarse: Object.hasOwn(overview, key) ? form(binary(overview[key]), this.palette) : void 0,
          plant: ["tree", "garden", "grove", "avenue"].includes(
            place(rows[0])[6]
          )
        });
      }
      this.tiles = new Map(
        meta.quarters.map((tile) => [tile, plan2.quarters[tile]])
      );
      requireData(
        Object.keys(sources2).length === this.forms.size && Object.keys(overview).every((key) => models.has(key))
      );
      includeSurvey(plan2.extra, plan2.houses);
    }
    meta;
    plan;
    fields;
    base;
    groups = [];
    forms = /* @__PURE__ */ new Map();
    tiles;
    palette = /* @__PURE__ */ new Map();
    static async load(signal) {
      const meta = edition.city;
      requireData(
        meta?.format === "Y3D1" && meta.grid.every((n) => Number.isInteger(n) && n > 1 && n <= 4096) && meta.count >= edition.count && meta.count <= 1e5 && meta.cell > 0 && meta.cell <= 20
      );
      const era = meta.eras[meta.eras.length - 1];
      const [layout2, forms, terrain] = await Promise.all([
        inflate("city3d-layout.bin", signal),
        inflate("city3d-forms.bin", signal),
        inflate(`city3d-land-${era}.bin`, signal),
        loadProfiles()
      ]);
      signal.throwIfAborted();
      const { plan: plan2, fields } = decodePlan(meta, layout2);
      return new _CityWorld(meta, plan2, fields, ground(meta, era, terrain), forms);
    }
    async detail(key, signal) {
      const raw = await inflate(key, signal);
      if (key.startsWith("mesh-")) return form(raw, this.palette).data;
      const tile = Number(key.slice("city3d-tile-".length, -4));
      const rows = this.tiles.get(tile);
      const pack = JSON.parse(text.decode(raw));
      requireData(rows && Object.keys(pack).length === rows.length);
      const items = /* @__PURE__ */ new Map();
      for (const id of rows) {
        const model = place(id)[0];
        requireData(Object.hasOwn(pack, model));
        items.set(model, form(binary(pack[model]), this.palette, true));
      }
      return joinForms(items, rows);
    }
    // The pose texture contains four RGBA texels per public id. Birth is
    // inclusive, removal exclusive. Retired slots always have an empty interval.
    epoch(index, surface2) {
      const [era, from, to, blend, moves] = this.plan.dates[index];
      requireData(era === surface2.era);
      const n = this.meta.count, raw = this.fields, elevation = this.meta.eras.indexOf(era) + 13;
      const positions = new Float32Array(Math.ceil((n + 1) / 256) * 4096);
      for (let i = 0; i < n; i++) {
        const id = i + 1, row = place(id);
        const off = id * 16;
        positions[off] = raw[i];
        positions[off + 1] = raw[n + i];
        positions[off + 2] = raw[elevation * n + i];
        positions[off + 3] = raw[2 * n + i];
        for (let j = 0; j < 3; j++) {
          positions[off + 4 + j] = raw[(3 + j) * n + i];
          positions[off + 8 + j] = raw[(6 + j) * n + i];
          positions[off + 12 + j] = raw[(9 + j) * n + i];
        }
        positions[off + 7] = raw[12 * n + i];
        positions[off + 11] = indexData.redirects[id] ? row[2] : row[1];
        positions[off + 15] = row[2];
      }
      for (const [id, x, y] of moves) {
        positions[id * 16] = x;
        positions[id * 16 + 1] = y;
      }
      return { index, surface: surface2, covers: [from, to], blend, positions };
    }
    async prepare(indices, current, signal) {
      const land2 = /* @__PURE__ */ new Map([
        [this.base.era, Promise.resolve(this.base)]
      ]);
      for (const epoch2 of current)
        land2.set(epoch2.surface.era, Promise.resolve(epoch2.surface));
      const stages = /* @__PURE__ */ new Map();
      for (const index of new Set(indices)) {
        const old = current.find((s) => s.index === index);
        if (old) {
          stages.set(index, Promise.resolve(old));
          continue;
        }
        const era = this.plan.dates[index][0];
        const field = land2.get(era) ?? inflate(`city3d-land-${era}.bin`, signal).then(
          (raw) => ground(this.meta, era, raw, this.base)
        );
        land2.set(era, field);
        stages.set(
          index,
          field.then((grid) => this.epoch(index, grid))
        );
      }
      const ready2 = new Map(
        await Promise.all(
          Array.from(stages, async ([key, value]) => [key, await value])
        )
      );
      return indices.map((i) => {
        const stage = ready2.get(i);
        requireData(stage);
        return stage;
      });
    }
  };

  // city-input.ts
  function pinch([p, q]) {
    return {
      x: (p.x + q.x) / 2,
      y: (p.y + q.y) / 2,
      span: Math.max(3, Math.hypot(p.x - q.x, p.y - q.y)),
      angle: Math.atan2(q.y - p.y, q.x - p.x)
    };
  }
  function overview(view) {
    if (view.mode === "map") return;
    view.distance = view.mode === "fly" ? Math.max(100, view.distance * 1.6) : Math.min(view.distance, 260);
    view.mode = "map";
    view.tilt = 42;
  }
  function inputControls(canvas2, control) {
    const held2 = /* @__PURE__ */ new Set();
    const fingers = /* @__PURE__ */ new Map();
    const stick = element("city-stick");
    const labels = element("city-pins");
    const knob = stick.querySelector("span");
    let motion2 = { x: 0, y: 0 };
    let animation = 0, previous = 0;
    let origin, turn = false;
    let paneAtStart = 0;
    function update(change) {
      const state = control.current();
      if (!state || !edition.city) return;
      const view = state.display.view, mode = view.mode;
      change(view);
      if (mode !== "map" && view.mode === "map") cancel();
      constrain(view, edition.city);
      control.move();
    }
    function lens2(factor, client) {
      const state = control.current();
      if (!state) return;
      const { display: display2, renderer: renderer2 } = state;
      update((view) => {
        if (view.mode === "fly") {
          view.distance /= factor;
          return;
        }
        if (onFoot(view)) {
          if (factor > 1) overview(view);
          else state.streets?.move(view, 0, 0.45 * footSpeed(view));
          return;
        }
        const box = canvas2.getBoundingClientRect();
        const panes = display2.layout === "side" ? 2 : 1;
        const u = client ? (client.x - box.left) / box.width * panes : 0.5;
        const v = client ? (client.y - box.top) / box.height : 0.5;
        zoom(
          view,
          renderer2.surface(),
          box.width / box.height / panes,
          factor,
          u - Math.floor(u),
          v
        );
      });
    }
    function drag(a, b) {
      const state = control.current();
      if (!state) return;
      const { renderer: renderer2, display: display2 } = state;
      const box = canvas2.getBoundingClientRect();
      const w = box.width / (display2.layout === "side" ? 2 : 1);
      update((view) => {
        const dx = b.x - a.x, dy = b.y - a.y;
        if (view.mode !== "map" || turn) {
          view.heading += dx * (view.mode === "map" ? 0.28 : -0.25);
          view.tilt -= dy * 0.2;
          return;
        }
        const surface2 = renderer2.surface();
        const frame = camera(view, surface2, w / box.height);
        const hit = (p) => target(
          frame,
          surface2,
          (p.x - box.left) / w - paneAtStart,
          (p.y - box.top) / box.height
        );
        const before = hit(a), after = hit(b);
        const scale = 2 * frame.vertical * view.distance / box.height;
        if (before && after && Math.hypot(before.x - after.x, before.y - after.y) < Math.max(12, scale * Math.hypot(dx, dy) * 9)) {
          view.x += before.x - after.x;
          view.y += before.y - after.y;
        } else
          pan(
            view,
            -dx * scale,
            dy * scale / Math.max(0.22, Math.sin(rad * view.tilt))
          );
      });
    }
    canvas2.oncontextmenu = labels.oncontextmenu = (e) => e.preventDefault();
    canvas2.onpointerdown = labels.onpointerdown = (e) => {
      if (!control.current() || e.button > 2 || fingers.size >= 2) return;
      const pin2 = e.target instanceof HTMLButtonElement ? e.target : void 0;
      if (pin2) e.preventDefault();
      canvas2.focus({ preventScroll: true });
      canvas2.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (fingers.size > 1) {
        origin = void 0;
        return;
      }
      turn = e.button !== 0 || e.shiftKey;
      paneAtStart = control.current()?.display.layout === "side" && e.clientX - canvas2.getBoundingClientRect().left >= canvas2.clientWidth / 2 ? 1 : 0;
      origin = turn ? void 0 : { x: e.clientX, y: e.clientY, pin: pin2 };
    };
    canvas2.onpointermove = (e) => {
      const prev = fingers.get(e.pointerId);
      if (!prev) return;
      const now = { x: e.clientX, y: e.clientY };
      if (origin && Math.hypot(origin.x - now.x, origin.y - now.y) < 5) return;
      origin = void 0;
      const both = fingers.size === 2 ? pinch([...fingers.values()]) : void 0;
      fingers.set(e.pointerId, now);
      if (!both) return drag(prev, now);
      const next = pinch([...fingers.values()]);
      const state = control.current();
      if (state && !onFoot(state.display.view))
        lens2(both.span / next.span, next);
      update((v) => {
        v.heading += (both.angle - next.angle) / rad;
        v.tilt -= (next.y - both.y) * 0.25;
      });
    };
    canvas2.onpointerup = (e) => {
      const tap = fingers.has(e.pointerId) && fingers.size === 1 ? origin : void 0;
      fingers.delete(e.pointerId);
      origin = void 0;
      if (tap) {
        if (tap.pin) return tap.pin.click();
        const box = canvas2.getBoundingClientRect();
        control.pick(
          (e.clientX - box.left) / box.width,
          (e.clientY - box.top) / box.height
        );
      }
    };
    canvas2.onpointercancel = canvas2.onlostpointercapture = (e) => {
      fingers.delete(e.pointerId);
      origin = void 0;
    };
    canvas2.onwheel = labels.onwheel = (e) => {
      if (!control.current() || e.ctrlKey && e.deltaMode !== 0) return;
      e.preventDefault();
      const unit = e.deltaMode === 0 ? 1 : e.deltaMode === 1 ? 17 : 240;
      lens2(Math.exp(clamp(e.deltaY * unit * 17e-4, -0.54, 0.54)), {
        x: e.clientX,
        y: e.clientY
      });
    };
    const plan2 = () => update((v) => {
      overview(v);
      v.tilt = v.tilt >= 89.99 ? homeView(canvas2.clientWidth, canvas2.clientHeight).tilt : 90;
    });
    const north = () => update((v) => {
      v.heading = 0;
    });
    const home = () => update(
      (v) => Object.assign(v, homeView(canvas2.clientWidth, canvas2.clientHeight))
    );
    button("city-in").onclick = () => lens2(0.7);
    button("city-out").onclick = () => lens2(1 / 0.7);
    button("city-plan").onclick = plan2;
    button("city-north").onclick = north;
    button("city-reset").onclick = home;
    button("city-left").onclick = () => update((v) => {
      v.heading -= 22.5;
    });
    button("city-right").onclick = () => update((v) => {
      v.heading += 22.5;
    });
    button("city-up").onclick = () => update((v) => {
      v.tilt -= 12;
    });
    button("city-down").onclick = () => update((v) => {
      v.tilt += 12;
    });
    for (const mode of movementButtons)
      button(`city-${mode}`).onclick = () => control.travel(mode);
    const pressed2 = (...keys2) => Number(keys2.some((k) => held2.has(k)));
    function advance(dt) {
      const state = control.current();
      if (!state) return;
      const x = motion2.x + pressed2("KeyD", "ArrowRight") - pressed2("KeyA", "ArrowLeft");
      const y = motion2.y + pressed2("KeyW", "ArrowUp") - pressed2("KeyS", "ArrowDown");
      const scale = dt / Math.max(1, Math.hypot(x, y));
      update((v) => {
        v.heading += (pressed2("KeyE") - pressed2("KeyQ")) * 68 * dt;
        v.tilt += (pressed2("KeyF") - pressed2("KeyR")) * 46 * dt;
        if (onFoot(v)) {
          const speed = footSpeed(v, pressed2("ShiftLeft", "ShiftRight"));
          state.streets?.move(v, x * scale * speed, y * scale * speed);
        } else if (v.mode === "fly") {
          const rise = pressed2("PageUp") - pressed2("PageDown");
          v.distance *= Math.exp(rise * dt);
          const speed = clamp(v.distance * 0.55, 12, 240);
          pan(v, x * scale * speed, y * scale * speed);
        } else
          pan(v, x * v.distance * 0.46 * scale, y * v.distance * 0.46 * scale);
      });
    }
    function animate(now) {
      animation = 0;
      if (!control.current() || document.querySelector("dialog[open]"))
        return cancel();
      if (!motion2.x && !motion2.y && !keys.some((key) => held2.has(key))) return;
      advance(clamp((now - previous) / 1e3, 0, 0.12));
      previous = now;
      animation = requestAnimationFrame(animate);
    }
    function run() {
      if (animation) return;
      previous = performance.now();
      advance(0.04);
      animation = requestAnimationFrame(animate);
    }
    function stopStick() {
      motion2 = { x: 0, y: 0 };
      if (knob) knob.style.transform = "";
    }
    function cancel() {
      held2.clear();
      fingers.clear();
      origin = void 0;
      stopStick();
      cancelAnimationFrame(animation);
      animation = 0;
    }
    function tiltStick(e) {
      if (!stick.hasPointerCapture(e.pointerId)) return;
      const rect = stick.getBoundingClientRect();
      const dx = e.clientX - rect.x - rect.width * 0.5, dy = e.clientY - rect.y - rect.height * 0.5;
      const k = Math.max(26, Math.hypot(dx, dy));
      motion2 = { x: dx / k, y: -dy / k };
      if (knob)
        knob.style.transform = `translate(${motion2.x * 26}px,${-motion2.y * 26}px)`;
      run();
    }
    stick.onpointerdown = (e) => {
      stick.setPointerCapture(e.pointerId);
      tiltStick(e);
    };
    stick.onpointermove = tiltStick;
    stick.onpointerup = stick.onpointercancel = stick.onlostpointercapture = stopStick;
    const keys = [
      "KeyW",
      "KeyA",
      "KeyS",
      "KeyD",
      "KeyQ",
      "KeyE",
      "KeyR",
      "KeyF",
      "PageUp",
      "PageDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight",
      "ArrowDown"
    ];
    window.addEventListener("keydown", (e) => {
      if (document.querySelector("dialog[open]") || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || element("city").hidden)
        return;
      const view = control.current()?.display.view;
      if (e.key === "Escape") {
        if (view && view.mode !== "map") control.travel("map");
        else control.exit();
      } else if (!view || e.target instanceof HTMLInputElement) return;
      else if (keys.includes(e.code)) {
        if ((e.code === "PageUp" || e.code === "PageDown") && view.mode !== "fly") return;
        if (held2.has(e.code)) return e.preventDefault();
        held2.add(e.code);
        run();
      } else if (e.code === "ShiftLeft" || e.code === "ShiftRight") {
        if (onFoot(view)) held2.add(e.code);
        return;
      } else if (e.code === "KeyN") north();
      else if (e.code === "KeyT") plan2();
      else if (e.code === "Digit0") home();
      else if (e.key === "+" || e.key === "=" || e.code === "NumpadAdd")
        lens2(0.8);
      else if (e.key === "-" || e.code === "NumpadSubtract") lens2(1.25);
      else if (e.key === "Enter" && e.target === canvas2) control.pick(0.5, 0.5);
      else return;
      e.preventDefault();
    });
    window.addEventListener("keyup", (e) => held2.delete(e.code));
    window.addEventListener("blur", cancel);
    return cancel;
  }

  // city-panel.ts
  var sides2 = ["a", "b"];
  var stops = [
    ["Весь исторический центр", 40, 180, 3020, -12, 64],
    ["Стрелка", 799, -580, 832, -36, 43],
    ["Рубленый город", 628, -224, 510, -47, 42],
    ["Спасо-Преображенский монастырь", -38, -383, 415, -21, 48],
    ["Советская площадь", 213, 180, 408, 38, 43],
    ["Площадь Волкова", -314, 194, 449, 25, 44],
    ["Переправа через Которосль", -217, -543, 571, 53, 34],
    ["Волжская набережная", 334, 584, 780, -142, 34],
    ["Красная площадь", -90, 738, 556, 126, 45]
  ];
  function setupPanel(go, split2) {
    for (const [name, x, y, distance, heading, tilt] of stops) {
      const btn = make("button", name);
      btn.prepend(icon("place"));
      btn.append(icon("right"));
      btn.onclick = () => {
        dialog("city-spots").close();
        go({ ...initial, x, y, distance, heading, tilt });
      };
      element("city-options").append(btn);
    }
    for (const date of [1010, 1250, 1500, 1700, 1800, 1900, 2026]) {
      const tick2 = make("span", String(date));
      tick2.style.left = `${100 * nearest(date) / latest}%`;
      element("city-ticks").append(tick2);
    }
    const seam = element("city-seam");
    const change = (percent) => {
      const next = clamp(percent, 0, 100);
      seam.setAttribute("aria-valuenow", String(Math.round(next)));
      seam.style.setProperty("--divide", `${next}%`);
      split2(next);
    };
    const current = () => Number(seam.getAttribute("aria-valuenow"));
    let start2 = 0, base = 0;
    seam.onpointerdown = (e) => {
      seam.setPointerCapture(e.pointerId);
      start2 = e.clientX;
      base = current();
    };
    seam.onpointermove = (e) => {
      if (seam.hasPointerCapture(e.pointerId))
        change(
          base + 100 * (e.clientX - start2) / element("city-map").clientWidth
        );
    };
    seam.onkeydown = (e) => {
      if (e.key === "ArrowLeft") change(current() - 3);
      else if (e.key === "ArrowRight") change(current() + 3);
      else if (e.key === "Home") change(0);
      else if (e.key === "End") change(100);
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
  }
  function timePanel(display2, target2) {
    const { layout: layout2, active: active2 } = display2;
    element("city").dataset.layout = layout2;
    for (const mode of ["one", "side", "curtain"])
      pressed(button(`city-${mode}`), layout2 === mode);
    for (const side of sides2) {
      const tab = button(`city-${side}`);
      tab.hidden = layout2 === "one" && side !== active2;
      pressed(tab, side === active2);
      const caption = tab.querySelector("span");
      const number = tab.querySelector("strong");
      if (caption)
        caption.textContent = layout2 === "one" ? "Год" : side === "a" ? "Слева" : "Справа";
      const index = side === active2 ? target2 : chosen[side];
      if (number) number.textContent = String(years[index]);
      setLabel(
        tab,
        (layout2 === "one" ? "Выбрать дату" : side === "a" ? "Год слева" : "Год справа") + " · " + years[index]
      );
    }
    slider(input("city-year"), target2);
    button("city-prev").disabled = target2 <= 0;
    button("city-next").disabled = target2 >= latest;
    const [, title, note] = chapter(years[target2]);
    element("city-era").textContent = title;
    setLabel(button("city-dates"), `Ключевые даты · ${title}. ${note}`);
  }
  function panelPose(display2, renderer2) {
    const { view, layout: layout2, split: split2 } = display2;
    const needle = button("city-north").querySelector("svg");
    if (needle) needle.style.transform = `rotate(${-view.heading}deg)`;
    const orbit = view.mode === "map", flight = view.mode === "fly";
    pressed(button("city-plan"), orbit && view.tilt === 90);
    for (const mode of movementButtons)
      pressed(button(`city-${mode}`), view.mode === mode);
    element("city-stick").hidden = orbit;
    const higher = button("city-in"), lower = button("city-out");
    const altitude = element("city-altitude");
    if (altitude.hidden === flight) {
      altitude.hidden = !flight;
      higher.replaceChildren(icon(flight ? "altitude" : "add"));
      lower.replaceChildren(icon(flight ? "altitude" : "less"));
      setLabel(higher, flight ? "Подняться (+ или Page Up)" : "Приблизить карту");
      setLabel(lower, flight ? "Снизиться (− или Page Down)" : "Отдалить карту");
    }
    if (flight) {
      const height = `${Math.round(view.distance)} м`;
      if (altitude.textContent !== height) altitude.textContent = height;
    }
    higher.disabled = flight ? view.distance >= maxAltitude : !orbit || view.distance <= 18;
    lower.disabled = flight ? view.distance <= minAltitude : orbit && view.distance >= 7200;
    const metric = element("city-metre");
    metric.hidden = !orbit;
    if (orbit) {
      const metres = renderer2.frame(display2).vertical * 2 * view.distance / Math.max(1, renderer2.canvas.clientHeight);
      const power = 10 ** Math.floor(Math.log10(metres * 90));
      const length = power * ([5, 2, 1].find((f) => f * power <= 90 * metres) ?? 1);
      metric.style.width = `${length / metres}px`;
      metric.textContent = length >= 1e3 ? `${num(length / 1e3)} км` : `${num(length)} м`;
    }
    const seam = element("city-seam");
    seam.hidden = layout2 === "one";
    seam.tabIndex = layout2 === "curtain" ? 0 : -1;
    seam.setAttribute("aria-hidden", String(layout2 !== "curtain"));
    seam.setAttribute("aria-valuenow", String(Math.round(split2)));
    seam.setAttribute("aria-valuetext", `${Math.round(split2)}% слева`);
    seam.style.setProperty("--divide", `${layout2 === "side" ? 50 : split2}%`);
  }
  var landmarks = [
    ["uspensky", "Успенский собор"],
    ["elijah", "Илья Пророк"],
    ["transfiguration", "Спасский монастырь"],
    ["volkov-modern", "Театр Волкова"],
    ["strelka", "Стрелка"],
    ["river-clock", "Речной вокзал"],
    ["vlas", "Власьевская башня"],
    ["bogoyavlensky", "Богоявленский мост"],
    ["nativity", "Рождественская церковь"],
    ["kazan", "Казанский монастырь"],
    ["usp-19", "Успенский собор"],
    ["usp-17", "Успенский собор"],
    ["usp-16", "Успенский собор"],
    ["usp-13", "Успенский собор"],
    ["spas-19", "Спасский монастырь"],
    ["spas-17", "Спасский монастырь"],
    ["spas-16", "Спасский монастырь"],
    ["spas-13", "Спасский монастырь"],
    ["volkov", "Театр Волкова"],
    ["american", "Американский мост"],
    ["tram-bridge", "Американский мост"],
    ["truss", "Американский мост"],
    ["tikhon", "Ильинско-Тихоновская церковь"],
    ["frol-wood", "Фроловский мост"],
    ["volga", "Волжская башня"],
    ["rubleny", "Никола Рубленый"],
    ["gazebo", "Беседка"],
    ["michael", "Михаил Архангел"],
    ["epiphany", "Богоявленская церковь"]
  ];
  function pins(display2, world2, renderer2, open) {
    const root = element("city-pins");
    const { layout: layout2, view, active: active2, split: split2 } = display2;
    if (root.hidden || view.mode !== "map" || view.tilt < 24 || view.distance < 225) {
      root.replaceChildren();
      return;
    }
    const frame = renderer2.frame(display2);
    const w = renderer2.canvas.clientWidth, h = renderer2.canvas.clientHeight;
    const toolbarRight = button("city-names").getBoundingClientRect().right;
    const limit = w < 600 ? 3 : 6;
    const visible2 = [];
    for (const [panel, epoch2] of renderer2.epochs.entries()) {
      const year = years[epoch2.index], p = epoch2.positions;
      const side = layout2 === "one" ? active2 : panel === 0 ? "a" : "b";
      const cut = layout2 === "side" ? w / 2 : w * split2 / 100;
      const left = panel === 1 ? cut : 0, right = panel === 0 && layout2 !== "one" ? cut : w;
      const selected = variantAt(display2.selected, epoch2.index);
      const entries = landmarks.map(([key, title]) => [
        edition.sites[key]?.row,
        title
      ]);
      if (selected) {
        const full = entries.find(([id]) => id === selected)?.[1] ?? label(place(selected));
        entries.unshift([
          selected,
          full.length > 27 ? `${full.slice(0, 26)}…` : full
        ]);
      }
      for (const [id, title] of entries) {
        if (!id) continue;
        const row = place(id);
        if (year < row[1] || year >= row[2]) continue;
        const i = id * 16;
        const top = (world2.forms.get(row[0])?.top ?? 0) * p[i + 6];
        const at = project(frame, p[i], p[i + 1], p[i + 2] + top);
        if (at.depth < 60) continue;
        const x = at.x * (layout2 === "side" ? w * 0.5 : w) + (layout2 === "side" ? left : 0);
        const y = at.y * h;
        const half = title.length * 3.9 + 15;
        if (x - half < left + 10 || x + half > Math.min(w - 76, right - 10) || y < (x - half < toolbarRight + 10 ? 128 : 68) || y > h - (w < 616 ? 157 : 115))
          continue;
        if (visible2.some(
          (a) => Math.abs(a.x - x) < half + a.half + 15 && Math.abs(a.y - y) < 69
        ))
          continue;
        visible2.push({
          id,
          selected: id === selected,
          index: epoch2.index,
          side,
          title,
          x,
          y,
          half
        });
        if (visible2.filter((pin2) => pin2.side === side).length >= limit / (layout2 === "one" ? 1 : 2))
          break;
      }
    }
    const existing = new Map(
      Array.from(root.querySelectorAll("button"), (b) => [b.dataset.pin, b])
    );
    for (const { id, selected, index, side, title, x, y } of visible2) {
      const key = `${side}-${id}`;
      const node = existing.get(key) ?? make("button", title);
      node.dataset.pin = key;
      node.dataset.row = String(id);
      node.style.left = `${Math.round(x)}px`;
      node.style.top = `${Math.round(y)}px`;
      node.setAttribute("aria-current", String(selected));
      setLabel(node, `${title} · ${years[index]}`);
      node.onclick = () => open(id, index, side);
      if (!node.isConnected) root.append(node);
      existing.delete(key);
    }
    for (const node of existing.values()) node.remove();
  }

  // city-gpu.ts
  var Pipeline = class {
    constructor(gl, vertex, fragment) {
      this.gl = gl;
      const program = gl.createProgram();
      requireData(program);
      this.program = program;
      for (const [type, body] of [
        [gl.VERTEX_SHADER, vertex],
        [gl.FRAGMENT_SHADER, fragment]
      ]) {
        const shader = gl.createShader(type);
        requireData(shader);
        gl.shaderSource(shader, body);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
          throw new Error(gl.getShaderInfoLog(shader) ?? "Shader");
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS))
        throw new Error(gl.getProgramInfoLog(program) ?? "Pipeline");
    }
    gl;
    locations = /* @__PURE__ */ new Map();
    program;
    at(name) {
      if (!this.locations.has(name))
        this.locations.set(name, this.gl.getUniformLocation(this.program, name));
      return this.locations.get(name) ?? null;
    }
    use(frame, pivot, span) {
      const gl = this.gl;
      gl.useProgram(this.program);
      gl.uniform3fv(this.at("eye"), frame.eye);
      gl.uniform3fv(this.at("rightAxis"), frame.right);
      gl.uniform3fv(this.at("upAxis"), frame.up);
      gl.uniform3fv(this.at("forwardAxis"), frame.forward);
      gl.uniform3fv(this.at("pivot"), pivot);
      gl.uniform1f(this.at("span"), span);
      const { horizontal, vertical, near, far } = frame;
      gl.uniform4f(
        this.at("lens"),
        horizontal,
        vertical,
        (far + near) / (far - near),
        -2 * far * near / (far - near)
      );
    }
    sampler(name, unit, value) {
      const gl = this.gl;
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, value);
      gl.uniform1i(this.at(name), unit);
    }
  };
  function texture(gl, linear = false) {
    const t = gl.createTexture();
    requireData(t);
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const param of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, param, gl.CLAMP_TO_EDGE);
    for (const param of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
      gl.texParameteri(gl.TEXTURE_2D, param, linear ? gl.LINEAR : gl.NEAREST);
    return t;
  }
  function heights(gl, meta, surface2) {
    const t = texture(gl, true);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.R16F,
      meta.grid[0],
      meta.grid[1],
      0,
      gl.RED,
      gl.FLOAT,
      surface2.values
    );
    return t;
  }
  function poses(gl, rows, index) {
    const t = texture(gl);
    const gpu = rows.slice();
    const year = years[index];
    for (let i = 0; i < rows.length; i += 16) {
      const active2 = rows[i + 11] <= year && year < rows[i + 15];
      gpu[i + 11] = active2 ? Math.cos(rows[i + 3]) : 2;
      gpu[i + 15] = Math.sin(rows[i + 3]);
      for (let j = 0; j < 3; j++) {
        gpu[i + 8 + j] = Math.sqrt(rows[i + 8 + j]);
        gpu[i + 12 + j] = Math.sqrt(rows[i + 12 + j]);
      }
    }
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA32F,
      1024,
      rows.length / 4096,
      0,
      gl.RGBA,
      gl.FLOAT,
      gpu
    );
    return t;
  }
  function paint2(gl, bitmap) {
    const t = texture(gl, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR
    );
    return t;
  }
  var Target = class {
    constructor(gl, size, shadow) {
      this.gl = gl;
      this.size = size;
      const buffer = gl.createFramebuffer();
      requireData(buffer);
      this.buffer = buffer;
      gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
      this.depth = texture(gl, shadow);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.DEPTH_COMPONENT24,
        size,
        size,
        0,
        gl.DEPTH_COMPONENT,
        gl.UNSIGNED_INT,
        null
      );
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.DEPTH_ATTACHMENT,
        gl.TEXTURE_2D,
        this.depth,
        0
      );
      if (shadow) {
        gl.texParameteri(
          gl.TEXTURE_2D,
          gl.TEXTURE_COMPARE_MODE,
          gl.COMPARE_REF_TO_TEXTURE
        );
        gl.drawBuffers([gl.NONE]);
        gl.readBuffer(gl.NONE);
      } else {
        this.color = texture(gl);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA8,
          size,
          size,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          null
        );
        gl.framebufferTexture2D(
          gl.FRAMEBUFFER,
          gl.COLOR_ATTACHMENT0,
          gl.TEXTURE_2D,
          this.color,
          0
        );
      }
      requireData(
        gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE
      );
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    gl;
    size;
    buffer;
    depth;
    color;
    dispose() {
      this.gl.deleteTexture(this.depth);
      if (this.color) this.gl.deleteTexture(this.color);
      this.gl.deleteFramebuffer(this.buffer);
    }
  };
  function weld(vertices, instanced) {
    const words = instanced ? 4 : 5;
    const source = new Uint32Array(
      vertices.buffer,
      vertices.byteOffset,
      vertices.length
    );
    const count = source.length / words;
    requireData(count > 0 && Number.isInteger(count) && count % 3 === 0);
    const capacity = 2 ** Math.ceil(Math.log2(2 * count));
    const slots = new Uint32Array(capacity);
    const compact = new Uint32Array(source.length);
    const indices = count < 65535 ? new Uint16Array(count) : new Uint32Array(count);
    let size = 0;
    for (let i = 0; i < count; i++) {
      const offset = i * words;
      let hash = 0;
      for (let j = 0; j < words; j++)
        hash = Math.imul(hash ^ source[offset + j], 2654435761);
      let slot = (hash ^ hash >>> 16) & capacity - 1;
      while (slots[slot]) {
        const start2 = (slots[slot] - 1) * words;
        let j = 0;
        while (j < words && compact[start2 + j] === source[offset + j]) j++;
        if (j === words) break;
        slot = slot + 1 & capacity - 1;
      }
      if (!slots[slot]) {
        for (let j = 0; j < words; j++)
          compact[size * words + j] = source[offset + j];
        slots[slot] = ++size;
      }
      indices[i] = slots[slot] - 1;
    }
    const packed = compact.subarray(0, size * words);
    return { packed, indices, bytes: packed.byteLength + indices.byteLength };
  }
  var Batch = class {
    constructor(gl, vertices, instances2) {
      this.gl = gl;
      const stride = instances2 ? 16 : 20;
      const { packed, indices, bytes } = vertices instanceof Float32Array ? weld(vertices, Boolean(instances2)) : vertices;
      this.count = indices.length;
      const vao = gl.createVertexArray(), buffer = gl.createBuffer();
      requireData(vao && buffer);
      this.vao = vao;
      this.buffer = buffer;
      this.elements = gl.createBuffer();
      this.bytes = bytes;
      this.indexType = indices.BYTES_PER_ELEMENT === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, packed, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.elements);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
      for (let i = 0; i < 3; i++) gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
      gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, false, stride, 12);
      if (instances2) {
        gl.bindBuffer(gl.ARRAY_BUFFER, instances2);
        gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 4, 0);
        gl.vertexAttribDivisor(2, 1);
      } else gl.vertexAttribPointer(2, 1, gl.FLOAT, false, stride, 16);
      gl.bindVertexArray(null);
    }
    gl;
    vao;
    buffer;
    elements;
    indexType;
    count;
    bytes;
    dispose() {
      this.gl.deleteVertexArray(this.vao);
      this.gl.deleteBuffer(this.buffer);
      this.gl.deleteBuffer(this.elements);
    }
  };
  function coordinates(length, centre2, altitude, density) {
    const axis = [];
    const start2 = Math.min(length - 1, Math.max(0, Math.round(centre2)));
    const step = (p) => Math.max(
      1,
      Math.floor(Math.max(altitude * 0.43, Math.abs(p - start2)) / density)
    );
    for (let v = start2; v > 0; v -= step(v)) axis.push(v);
    axis.push(0);
    axis.reverse();
    for (let v = start2 + step(start2); v < length - 1; v += step(v)) axis.push(v);
    if (start2 !== length - 1) axis.push(length - 1);
    return axis;
  }
  function limits(frame, meta) {
    const { forward, right, up, vertical, horizontal, eye } = frame;
    const planes = [
      forward,
      ...[1, -1].flatMap((sign) => [
        forward.map((n, k) => n * horizontal + sign * right[k]),
        forward.map((n, k) => n * vertical + sign * up[k])
      ])
    ];
    const tests = planes.map(([nx, ny, nz]) => ({
      nx,
      ny,
      bias: (nx * (meta.origin[0] - eye[0]) + ny * (meta.origin[1] - eye[1]) + nz * ((nz > 0 ? 300 : 0) - eye[2])) / meta.cell
    }));
    return (y0, y1) => {
      let left = 0, right2 = meta.grid[0] - 1;
      for (const { nx, ny, bias } of tests) {
        const edge = -(bias + ny * (ny > 0 ? y1 : y0));
        if (nx > 0) left = Math.max(left, edge / nx);
        else if (nx < 0) right2 = Math.min(right2, edge / nx);
        else if (edge > 0) return;
      }
      if (left <= right2) return [left, right2];
    };
  }
  var Terrain = class {
    constructor(gl) {
      this.gl = gl;
      this.vao = gl.createVertexArray();
      this.buffer = gl.createBuffer();
      gl.bindVertexArray(this.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.UNSIGNED_SHORT, false, 4, 0);
      gl.bindVertexArray(null);
    }
    gl;
    vao;
    buffer;
    count = 0;
    arrange(meta, frame, x, y, distance, moving2) {
      const gl = this.gl;
      const density = moving2 ? 15 : 36;
      const xs = coordinates(
        meta.grid[0],
        (x - meta.origin[0]) / meta.cell,
        distance / meta.cell,
        density
      );
      const ys = coordinates(
        meta.grid[1],
        (y - meta.origin[1]) / meta.cell,
        distance / meta.cell,
        density
      );
      this.count = (ys.length - 1) * (xs.length * 2 + 2);
      const points = new Uint16Array(this.count * 2);
      let n = 0;
      const visible2 = limits(frame, meta);
      for (let i = 1; i < ys.length; i++) {
        const interval = visible2(ys[i - 1], ys[i]);
        if (!interval) continue;
        let a = 0, b = xs.length - 1;
        while (a + 1 < b && xs[a + 1] < interval[0]) a++;
        while (b > a + 1 && xs[b - 1] > interval[1]) b--;
        points[n++] = xs[a];
        points[n++] = ys[i];
        for (let j = a; j <= b; j++) {
          const col = xs[j];
          points[n++] = col;
          points[n++] = ys[i];
          points[n++] = col;
          points[n++] = ys[i - 1];
        }
        points[n++] = xs[b];
        points[n++] = ys[i - 1];
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
      this.count = n / 2;
      gl.bufferData(gl.ARRAY_BUFFER, points.subarray(0, n), gl.DYNAMIC_DRAW);
    }
    draw() {
      const gl = this.gl;
      gl.bindVertexArray(this.vao);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, this.count);
    }
    dispose() {
      this.gl.deleteBuffer(this.buffer);
      this.gl.deleteVertexArray(this.vao);
    }
  };

  // city-batches.ts
  function depth(frame, x, y, z, radius) {
    const dx = x - frame.eye[0], dy = y - frame.eye[1], dz = z - frame.eye[2];
    const { right, up, forward, horizontal, vertical } = frame;
    const d = dx * forward[0] + dy * forward[1] + dz * forward[2];
    if (d + radius < frame.near || Math.abs(dx * right[0] + dy * right[1]) > d * horizontal + radius * (1 + horizontal) || Math.abs(dx * up[0] + dy * up[1] + dz * up[2]) > d * vertical + radius * (1 + vertical))
      return Infinity;
    return Math.max(d, 0.1);
  }
  var MiB2 = 1024 * 1024;
  var memory = 56 * MiB2;
  var requests = 3;
  var visibleLimit = 18;
  var Buildings = class {
    constructor(gl, world2, redraw2, notice) {
      this.world = world2;
      this.redraw = redraw2;
      this.notice = notice;
      this.gl = gl;
      this.instances = gl.createBuffer();
      for (const { key, form: form2, coarse } of world2.groups) {
        this.base.set(key, new Batch(gl, form2.data, this.instances));
        if (coarse)
          this.overview.set(key, new Batch(gl, coarse.data, this.instances));
      }
      for (const [tile, rows] of world2.tiles) {
        const name = `city3d-tile-${tile}.bin`;
        this.streets.push({
          rows,
          batch: new Batch(gl, joinForms(world2.forms, rows)),
          name
        });
      }
    }
    world;
    redraw;
    notice;
    instances;
    base = /* @__PURE__ */ new Map();
    overview = /* @__PURE__ */ new Map();
    streets = [];
    detailed = /* @__PURE__ */ new Map();
    used = 0;
    running = /* @__PURE__ */ new Map();
    staged = /* @__PURE__ */ new Map();
    wanted = /* @__PURE__ */ new Map();
    priorities = /* @__PURE__ */ new Set();
    costs = /* @__PURE__ */ new Map();
    blocked = /* @__PURE__ */ new Set();
    queue = [];
    timer = 0;
    failed = false;
    gl;
    ask(key, score) {
      this.wanted.set(key, Math.max(score, this.wanted.get(key) ?? 0));
      const batch = this.detailed.get(key);
      if (batch) {
        this.detailed.delete(key);
        this.detailed.set(key, batch);
      }
      return batch;
    }
    // A click may still be resolved against the previous frame until the next
    // draw. Replace GPU buffers only here, after that frame's lists are retired.
    beginFrame() {
      if (this.staged.size) {
        const keep = new Set(this.ranked());
        for (const [key, data] of this.staged) {
          if (!keep.has(key)) continue;
          for (const [name, drop] of this.detailed) {
            if (this.used + data.bytes <= memory) break;
            if (keep.has(name)) continue;
            this.used -= drop.bytes;
            drop.dispose();
            this.detailed.delete(name);
          }
          requireData(this.used + data.bytes <= memory);
          const batch = new Batch(
            this.gl,
            data,
            key.startsWith("mesh-") ? this.instances : void 0
          );
          this.detailed.set(key, batch);
          this.used += batch.bytes;
        }
        this.staged.clear();
      }
      this.wanted.clear();
      this.priorities.clear();
      window.clearTimeout(this.timer);
      this.timer = 0;
      this.queue = [];
    }
    // A frame can request only the most significant visible upgrades. Keep its
    // current shell until an entire replacement has passed validation.
    ranked() {
      let remaining = memory;
      const keys = [];
      for (const [name] of Array.from(this.wanted).sort((a, b) => b[1] - a[1])) {
        const cost = this.costs.get(name) ?? 0;
        if (cost > remaining) continue;
        remaining -= cost;
        keys.push(name);
        if (keys.length === visibleLimit) break;
      }
      return keys;
    }
    schedule(moving2) {
      const keys = this.ranked();
      this.priorities = new Set(keys);
      for (const [key, controller] of this.running) {
        if (!this.priorities.has(key)) controller.abort();
      }
      const failed2 = keys.some((k) => this.blocked.has(k));
      if (this.failed !== failed2) {
        this.failed = failed2;
        this.notice(failed2);
      }
      this.queue = keys.filter(
        (k) => !this.detailed.has(k) && !this.blocked.has(k) && !this.running.has(k)
      );
      if (moving2)
        this.timer = window.setTimeout(() => {
          this.timer = 0;
          this.drain();
        }, 140);
      else this.drain();
    }
    retry() {
      this.blocked.clear();
      this.redraw();
    }
    drain() {
      if (this.timer) return;
      while (this.running.size + this.staged.size < requests && this.queue.length) {
        const key = this.queue.shift();
        if (!key) break;
        const controller = new AbortController();
        this.running.set(key, controller);
        const signal = controller.signal;
        void this.world.detail(key, signal).then((data) => {
          if (signal.aborted || !this.priorities.has(key)) return;
          requireData(data.byteLength <= memory);
          const mesh = weld(data, key.startsWith("mesh-"));
          requireData(mesh.bytes <= memory);
          this.costs.set(key, mesh.bytes);
          this.staged.set(key, mesh);
        }).catch(() => {
          if (!signal.aborted) this.blocked.add(key);
        }).finally(() => {
          this.running.delete(key);
          if (!signal.aborted || this.priorities.has(key)) this.redraw();
          this.drain();
        });
      }
    }
    // Collect visible instances on the CPU. Identical meshes, including groups
    // of thousands of trees, are sent in one draw per level of detail.
    list(epoch2, frame, height, shadow, moving2 = false) {
      const { positions } = epoch2, year = years[epoch2.index];
      const ids = new Float32Array(this.world.meta.count);
      let n = 0;
      const objects = [];
      const focal = height / (frame.vertical * 2);
      const street = moving2 && frame.eye[2] < 110;
      const distance = (row, radius) => {
        const i = row * 16;
        if (year < positions[i + 11] || year >= positions[i + 15])
          return Infinity;
        const x = positions[i], y = positions[i + 1], z = positions[i + 2];
        if (shadow) {
          const extent = 1.42 * shadow.span + radius + 90;
          return Math.abs(x - shadow.pivot[0]) < extent && Math.abs(y - shadow.pivot[1]) < extent ? shadow.span : Infinity;
        }
        return depth(frame, x, y, z, radius);
      };
      for (const part of this.streets) {
        let best = Infinity;
        for (const row of part.rows) {
          const form2 = this.world.forms.get(place(row)[0]);
          best = Math.min(best, distance(row, form2?.radius ?? 100));
        }
        if (!Number.isFinite(best) || street && best > 1400) continue;
        const detail = !shadow && best < focal * (moving2 ? 0.36 : 1.1) ? this.ask(part.name, focal * 15 / best) : void 0;
        objects.push({ batch: detail || part.batch, first: 0, count: 0 });
      }
      for (const group of this.world.groups) {
        const { key, form: form2, plant } = group;
        const base = this.base.get(key);
        const overview = this.overview.get(key);
        if (!base) continue;
        const high = [];
        const medium = [];
        let detail;
        const first = n;
        const name = `mesh-${key}.bin`;
        const important = Object.hasOwn(edition.sites, key);
        for (const row of group.rows) {
          const p = row * 16;
          const radius = form2.radius * Math.max(positions[p + 4], positions[p + 5], positions[p + 6]);
          const d = distance(row, radius);
          if (!Number.isFinite(d)) continue;
          if (street && !important && d > (plant ? 780 : 1150)) continue;
          const pixels = focal * radius / d;
          if (pixels < (moving2 ? plant ? 2.4 : 1.7 : 0.7)) continue;
          if (!shadow && (important ? pixels > 45 : plant ? d < 29 && high.length < 4 : pixels > 90 && d < 105)) {
            detail = this.ask(
              name,
              important ? pixels * 3 : plant ? 30 / d : pixels * 0.14
            );
            if (detail && !moving2) {
              high.push(row);
              continue;
            }
          }
          if (overview && pixels > (plant ? 18 : important ? 12 : 9) * (moving2 ? 2 : 1))
            medium.push(row);
          else ids[n++] = row;
        }
        if (n > first)
          objects.push({ batch: overview ?? base, first, count: n - first });
        if (medium.length) {
          objects.push({ batch: base, first: n, count: medium.length });
          ids.set(medium, n);
          n += medium.length;
        }
        if (high.length && detail) {
          objects.push({ batch: detail, first: n, count: high.length });
          ids.set(high, n);
          n += high.length;
        }
      }
      return { objects, ids: ids.subarray(0, n) };
    }
    draw({ objects, ids }) {
      const gl = this.gl;
      gl.bindBuffer(gl.ARRAY_BUFFER, this.instances);
      gl.bufferData(gl.ARRAY_BUFFER, ids, gl.STREAM_DRAW);
      for (const { batch, first, count } of objects) {
        gl.bindVertexArray(batch.vao);
        if (count) {
          gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 4, first * 4);
          gl.drawElementsInstanced(
            gl.TRIANGLES,
            batch.count,
            batch.indexType,
            0,
            count
          );
        } else gl.drawElements(gl.TRIANGLES, batch.count, batch.indexType, 0);
      }
      gl.bindVertexArray(null);
    }
    dispose() {
      window.clearTimeout(this.timer);
      this.queue = [];
      this.staged.clear();
      this.priorities.clear();
      for (const controller of this.running.values()) controller.abort();
      for (const item2 of this.streets) item2.batch.dispose();
      for (const batch of this.base.values()) batch.dispose();
      for (const batch of this.overview.values()) batch.dispose();
      for (const batch of this.detailed.values()) batch.dispose();
      this.gl.deleteBuffer(this.instances);
    }
  };

  // city-shaders.ts
  var header = "#version 300 es\nprecision highp float;\nprecision highp int;\nprecision highp sampler2D;\nprecision highp sampler2DShadow;\n";
  var lens = `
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
`;
  function motion(fragment) {
    return fragment.replace(
      "#version 300 es\n",
      "#version 300 es\n#define NAVIGATION\n"
    );
  }
  var air = `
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
vec3 sky(vec3 d){
	float a=clamp(d.z,0.,1.);
	vec3 zenith=mix(vec3(.888,.905,.882),vec3(.29,.57,.79),sqrt(a));
	float glow=max(0.,dot(d,sun));
	return zenith+vec3(.16,.105,.07)*pow(glow,7.);
}
vec3 mist(vec3 rgb,vec3 p){
	vec3 dir=p-eye;
	float distanceToEye=length(dir);
	float haze=1.-exp(-.000079*distanceToEye);
	haze+=.43*(1.-haze)*smoothstep(2200.,5400.,distanceToEye);
	return mix(rgb,sky(dir/distanceToEye),haze);
}
`;
  var lighting = `
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
vec3 normalOf(vec3 p){
	vec3 n=cross(dFdx(p),dFdy(p));
	return n*inversesqrt(max(1.e-16,dot(n,n)));
}
`;
  var skyVertex = `${header + lens}
out vec3 ray;
void main(){
	vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
	ray=forwardAxis+rightAxis*xy.x*lens.x+upAxis*xy.y*lens.y;
	gl_Position=vec4(xy,1.,1.);
}`;
  var skyFragment = `${header + lens + air}
in vec3 ray;
out vec4 color;
void main(){
	vec3 d=normalize(ray);
	vec3 air=sky(d);
	if(d.z>.005&&!moving){
		vec2 uv=d.xy/(d.z+.07)*vec2(1.55,2.1);
		float wisps=noiseAt(uv)*.56+noiseAt(uv*2.35)*.27+noiseAt(uv*5.7)*.12+noiseAt(uv*14.1)*.05;
		air=mix(air,vec3(.997,.975,.921),smoothstep(.48,.8,wisps)*smoothstep(.005,.15,d.z)*.76);
	}
	color=vec4(air,1.);
}
`;
  var landVertex = `${header + lens}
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
`;
  var landFragment = `${header + lens + air + lighting}
uniform sampler2D firstCover,secondCover,elevation;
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
`;
  var instances = `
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
	finish=paint.rgb/255.;
	if(kind==1||kind==3||kind==6) finish*=walls.rgb;
	if(kind==2) finish*=roof.rgb;
	return local+origin.xyz;
}
`;
  var depthVertex = `${header + lens + instances}
void main(){
	vec3 unused;
	gl_Position=vec4(shadowClip(position(unused)),1.);
}`;
  var depthFragment = `${header}void main(){}`;
  var objectVertex = `${header + lens + instances}
out vec3 world;
out vec3 local;
out vec2 pane;
flat out int kind;
flat out vec3 tint;
flat out int number;
void main(){
	world=position(tint);
	local=point;
	kind=int(paint.w)&15;
	pane=vec2((int(paint.w)>>4)&1,(int(paint.w)>>5)&1);
	number=int(row);
	gl_Position=project(world);
}
`;
  var objectFragment = `${header + lens + air + lighting}
uniform bool picking;
uniform int selected;
in vec3 world;
in vec3 local;
in vec2 pane;
flat in vec3 tint;
flat in int kind;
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
}`;

  // city-renderer.ts
  function pane(width, layout2, split2, i) {
    const cut = layout2 === "one" ? width : Math.round(width * (layout2 === "side" ? 0.5 : split2 / 100));
    const start2 = i === 0 ? 0 : cut, end = i === 0 ? cut : width;
    if (layout2 === "side") return { left: start2, width: end - start2, start: start2, end };
    return { left: 0, width, start: start2, end };
  }
  function pipelines(gl, moving2) {
    const build = (vertex, fragment) => new Pipeline(gl, vertex, moving2 ? motion(fragment) : fragment);
    return {
      sky: build(skyVertex, skyFragment),
      objects: build(objectVertex, objectFragment),
      land: build(landVertex, landFragment)
    };
  }
  var CityRenderer = class {
    constructor(canvas2, world2, redraw2, notice) {
      this.canvas = canvas2;
      this.world = world2;
      const gl = canvas2.getContext("webgl2", {
        alpha: false,
        antialias: true,
        preserveDrawingBuffer: false
      });
      if (!gl || gl.getParameter(gl.MAX_TEXTURE_SIZE) < Math.max(...world2.meta.paint))
        throw new Error("WebGL 2");
      this.gl = gl;
      this.still = pipelines(gl, false);
      this.movement = pipelines(gl, true);
      this.depths = new Pipeline(gl, depthVertex, depthFragment);
      this.sample = new Target(gl, 1, false);
      this.terrain = new Terrain(gl);
      this.houses = new Buildings(gl, world2, redraw2, notice);
      gl.disable(gl.DITHER);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      this.check();
    }
    canvas;
    world;
    still;
    movement;
    depths;
    sample;
    terrain;
    houses;
    gl;
    layers = /* @__PURE__ */ new Map();
    lands = /* @__PURE__ */ new Map();
    covers = /* @__PURE__ */ new Map();
    lists = /* @__PURE__ */ new Map();
    lastFrame;
    fence = null;
    submitted = 0;
    slow = false;
    fastFrames = 0;
    epochs = [];
    check() {
      if (this.gl.isContextLost() || this.gl.getError() !== this.gl.NO_ERROR)
        throw new Error("WebGL resource");
    }
    async prepare(indices, signal) {
      const epochs = await this.world.prepare(indices, this.epochs, signal);
      const covers = new Set(epochs.flatMap((e) => e.covers));
      const missing = Array.from(covers).filter((date) => !this.covers.has(date));
      const bitmaps = /* @__PURE__ */ new Map();
      try {
        const images = await Promise.all(
          missing.map(
            (date) => checkedAsset(`city3d-cover-${date}.webp`, signal)
          )
        );
        for (const [i, date] of missing.entries()) {
          signal.throwIfAborted();
          const bitmap = await createImageBitmap(
            new Blob([images[i]], { type: "image/webp" })
          );
          bitmaps.set(date, bitmap);
          requireData(
            bitmap.width === this.world.meta.paint[0] && bitmap.height === this.world.meta.paint[1]
          );
        }
        signal.throwIfAborted();
        this.stage(epochs, bitmaps);
        return epochs;
      } finally {
        for (const image of bitmaps.values()) image.close();
      }
    }
    // Stage all textures before switching the visible dates. A failed transfer
    // must leave the last frame and its pick targets available.
    stage(epochs, images) {
      const gl = this.gl;
      try {
        for (const [date, bitmap] of images)
          this.covers.set(date, paint2(gl, bitmap));
        for (const e of epochs) {
          if (!this.lands.has(e.surface.era))
            this.lands.set(
              e.surface.era,
              heights(gl, this.world.meta, e.surface)
            );
          if (!this.layers.has(e))
            this.layers.set(e, {
              poses: poses(gl, e.positions, e.index),
              shadows: new Target(gl, 1536, true),
              centre: [0, 0, 0],
              span: 0
            });
        }
        this.check();
      } catch (error) {
        this.release(this.epochs);
        throw error;
      }
      this.epochs = epochs;
      this.lastFrame = void 0;
      this.lists.clear();
      this.release(epochs);
    }
    release(keep) {
      for (const [e, layer] of this.layers) {
        if (keep.includes(e)) continue;
        this.gl.deleteTexture(layer.poses);
        layer.shadows.dispose();
        this.layers.delete(e);
      }
      for (const [era, value] of this.lands) {
        if (keep.some((e) => e.surface.era === era)) continue;
        this.gl.deleteTexture(value);
        this.lands.delete(era);
      }
      for (const [year, value] of this.covers) {
        if (keep.some((e) => e.covers.includes(year))) continue;
        this.gl.deleteTexture(value);
        this.covers.delete(year);
      }
    }
    retry() {
      this.houses.retry();
    }
    // No more than one animated frame in the driver queue. Slow devices should
    // display the newest input rather than replaying obsolete pointer events.
    busy() {
      if (!this.fence) return false;
      const gl = this.gl;
      const elapsed = performance.now() - this.submitted;
      if (gl.clientWaitSync(this.fence, 0, 0) === gl.TIMEOUT_EXPIRED) {
        if (elapsed > 68) {
          this.slow = true;
          this.fastFrames = 0;
        }
        return true;
      }
      if (this.slow && elapsed < 33 && ++this.fastFrames >= 16) this.slow = false;
      gl.deleteSync(this.fence);
      this.fence = null;
      return false;
    }
    shadow(epoch2, target2, frame, view, moving2) {
      const gl = this.gl;
      const span = onFoot(view) ? 142 : view.mode === "fly"
        ? clamp(view.distance * 3, 142, 3200)
        : clamp(view.distance * 0.78, 72, 3200);
      const ahead = onFoot(view) ? 52 : view.mode === "fly" ? span / 3 : 0;
      const dx = frame.forward[0] * ahead, dy = frame.forward[1] * ahead;
      const pivot = [view.x + dx, view.y + dy, 17];
      if (target2.span > 0 && (Math.abs(span - target2.span) < span * 0.16 && Math.hypot(target2.centre[0] - pivot[0], target2.centre[1] - pivot[1]) < span * 0.15 || moving2))
        return;
      target2.centre = pivot;
      target2.span = span;
      gl.bindFramebuffer(gl.FRAMEBUFFER, target2.shadows.buffer);
      gl.disable(gl.SCISSOR_TEST);
      gl.viewport(0, 0, target2.shadows.size, target2.shadows.size);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      this.depths.use(frame, pivot, span);
      this.depths.sampler("poses", 0, target2.poses);
      this.houses.draw(
        this.houses.list(epoch2, frame, target2.shadows.size, { span, pivot })
      );
    }
    render(epoch2, frame, display2, picking2, moving2 = false) {
      const gl = this.gl;
      const layer = this.layers.get(epoch2);
      const elevation = this.lands.get(epoch2.surface.era);
      const a = this.covers.get(epoch2.covers[0]), b = this.covers.get(epoch2.covers[1]);
      requireData(layer && elevation && a && b);
      const { centre: centre2, span } = layer;
      const { land: land2, objects, sky } = moving2 ? this.movement : this.still;
      land2.use(frame, centre2, span);
      land2.sampler("elevation", 0, elevation);
      land2.sampler("firstCover", 1, a);
      land2.sampler("secondCover", 2, b);
      land2.sampler("shade", 3, layer.shadows.depth);
      gl.uniform1i(land2.at("picking"), Number(picking2));
      gl.uniform3f(
        land2.at("grid"),
        ...this.world.meta.origin,
        this.world.meta.cell
      );
      gl.uniform1f(land2.at("blend"), epoch2.blend);
      this.terrain.draw();
      objects.use(frame, centre2, span);
      objects.sampler("poses", 0, layer.poses);
      objects.sampler("shade", 3, layer.shadows.depth);
      gl.uniform1i(objects.at("picking"), Number(picking2));
      gl.uniform1i(
        objects.at("selected"),
        variantAt(display2.selected, epoch2.index) ?? 0
      );
      if (!picking2 && !this.lists.has(epoch2)) {
        this.lists.set(
          epoch2,
          this.houses.list(epoch2, frame, this.canvas.height, void 0, moving2)
        );
      }
      const list = this.lists.get(epoch2);
      requireData(list);
      this.houses.draw(list);
      if (!picking2) {
        sky.use(frame, centre2, span);
        gl.bindVertexArray(null);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    }
    surface() {
      const primary = this.epochs[0].surface;
      const second = this.epochs[1]?.surface;
      return second && second !== primary ? {
        ...primary,
        level: (x, y) => Math.max(primary.level(x, y), second.level(x, y))
      } : primary;
    }
    frame(display2) {
      const canvas2 = this.canvas;
      const aspect = canvas2.clientWidth / Math.max(canvas2.clientHeight, 1) / (display2.layout === "side" ? 2 : 1);
      return camera(display2.view, this.surface(), aspect);
    }
    draw(display2, moving2 = false) {
      const { canvas: canvas2, gl } = this;
      const w = canvas2.clientWidth, h = canvas2.clientHeight;
      if (!w || !h || !this.epochs.length) return;
      const density = Math.min(
        window.devicePixelRatio,
        2,
        Math.sqrt((moving2 ? this.slow ? 154e3 : 295e3 : 235e4) / (w * h))
      );
      const width = Math.max(2, Math.round(w * density)), height = Math.max(2, Math.round(h * density));
      if (canvas2.width !== width || canvas2.height !== height) {
        canvas2.width = width;
        canvas2.height = height;
      }
      this.lastFrame = void 0;
      this.lists.clear();
      this.houses.beginFrame();
      const frame = this.frame(display2);
      const { view } = display2;
      this.terrain.arrange(
        this.world.meta,
        frame,
        view.x,
        view.y,
        onFoot(view) ? 0 : view.distance,
        moving2
      );
      for (const [i, epoch2] of this.epochs.entries()) {
        const port = pane(width, display2.layout, display2.split, i);
        if (port.start === port.end) continue;
        const layer = this.layers.get(epoch2);
        requireData(layer);
        this.shadow(epoch2, layer, frame, view, moving2);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(port.start, 0, port.end - port.start, height);
        gl.viewport(port.left, 0, port.width, height);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        this.render(epoch2, frame, display2, false, moving2);
      }
      gl.disable(gl.SCISSOR_TEST);
      if (!moving2) this.check();
      this.lastFrame = {
        frame,
        display: { ...display2, view: { ...display2.view } }
      };
      this.houses.schedule(moving2);
      if (this.fence) gl.deleteSync(this.fence);
      this.submitted = performance.now();
      this.fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
    }
    // A 1×1 framebuffer avoids antialiasing IDs and reading back the full scene.
    pick(u, v) {
      if (!this.lastFrame) return;
      const { display: display2, frame } = this.lastFrame;
      const { canvas: canvas2, gl } = this;
      const x = clamp(Math.floor(u * canvas2.width), 0, canvas2.width - 1);
      const y = clamp(Math.floor((1 - v) * canvas2.height), 0, canvas2.height - 1);
      const i = x < pane(canvas2.width, display2.layout, display2.split, 0).end ? 0 : 1;
      const port = pane(canvas2.width, display2.layout, display2.split, i);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.sample.buffer);
      gl.viewport(port.left - x, -y, port.width, canvas2.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const epoch2 = this.epochs[i];
      this.render(epoch2, frame, display2, true);
      const rgba = new Uint8Array(4);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, rgba);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      this.check();
      const row = rgba[0] + rgba[1] * 256 + rgba[2] * 65536;
      const side = display2.layout === "one" ? display2.active : i === 0 ? "a" : "b";
      return { row, index: epoch2.index, side };
    }
    dispose() {
      if (this.fence) this.gl.deleteSync(this.fence);
      this.lists.clear();
      this.release([]);
      for (const pipeline of [
        ...Object.values(this.still),
        this.depths,
        ...Object.values(this.movement)
      ])
        this.gl.deleteProgram(pipeline.program);
      this.terrain.dispose();
      this.houses.dispose();
      this.sample.dispose();
    }
  };

  // city-streets.ts
  var cell = 24;
  var bucket = (x, y) => Math.floor(x / cell) + 1024 * Math.floor(y / cell);
  var clearance = 0.34;
  var approachWidth = 9;
  function beside(ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const t = Math.min(
      1,
      Math.max(0, -(ax * dx + ay * dy) / Math.max(1e-6, dx * dx + dy * dy))
    );
    const x = ax + t * dx, y = ay + t * dy;
    return x * x + y * y < clearance * clearance;
  }
  function inside(form2, p, o, dx, dy, height) {
    const c = Math.cos(p[o + 3]), s = Math.sin(p[o + 3]);
    const x = dx * c + dy * s, y = dy * c - dx * s;
    const sx = p[o + 4], sy = p[o + 5], sz = p[o + 6];
    const a = form2.data;
    for (let j = 0; j < a.length; j += 12) {
      const ax = a[j] * sx - x, bx = a[j + 4] * sx - x, cx = a[j + 8] * sx - x;
      if (Math.max(ax, bx, cx) < -clearance || Math.min(ax, bx, cx) > clearance)
        continue;
      const ay = a[j + 1] * sy - y, by = a[j + 5] * sy - y, cy = a[j + 9] * sy - y;
      if (Math.max(ay, by, cy) < -clearance || Math.min(ay, by, cy) > clearance)
        continue;
      if (Math.max(a[j + 2], a[j + 6], a[j + 10]) * sz + x * p[o + 7] < height + 0.22)
        continue;
      const a1 = ax * by - bx * ay, a2 = bx * cy - cx * by, a3 = cx * ay - ax * cy;
      if (a1 > 0 && a2 > 0 && a3 > 0 || a1 < 0 && a2 < 0 && a3 < 0 || beside(ax, ay, bx, by) || beside(bx, by, cx, cy) || beside(cx, cy, ax, ay))
        return true;
    }
    return false;
  }
  var Footprints = class {
    constructor(world2, epoch2) {
      this.world = world2;
      this.epoch = epoch2;
      const p = epoch2.positions, year = years[epoch2.index];
      for (let id = 1; id <= world2.meta.count; id++) {
        const i = id * 16;
        if (year < p[i + 11] || year >= p[i + 15]) continue;
        const row = place(id);
        if (row[6] === "navigation" || row[0] === "reed") continue;
        const mesh = world2.forms.get(row[0]);
        if (!mesh) continue;
        const radius = this.tree(row[6]) ? Math.max(approachWidth, clearance + 0.23 * p[i + 4]) : mesh.radius * Math.max(p[i + 4], p[i + 5]) + clearance;
        const x = p[i], y = p[i + 1];
        for (let j = Math.floor((y - radius) / cell); j <= Math.floor((y + radius) / cell); j++) {
          for (let k = Math.floor((x - radius) / cell); k <= Math.floor((x + radius) / cell); k++) {
            const key = 1024 * j + k;
            const ids = this.occupants.get(key) ?? [];
            ids.push(id);
            this.occupants.set(key, ids);
          }
        }
      }
    }
    world;
    epoch;
    occupants = /* @__PURE__ */ new Map();
    tree(origin) {
      return origin === "tree" || origin === "garden" || origin === "grove" || origin === "avenue";
    }
    free(x, y, sight) {
      const surface2 = this.epoch.surface;
      const h = surface2.level(x, y);
      if (h <= 0.18) return false;
      const p = this.epoch.positions;
      for (const id of this.occupants.get(bucket(x, y)) ?? []) {
        const i = id * 16, row = place(id);
        const dx = x - p[i], dy = y - p[i + 1];
        if (this.tree(row[6])) {
          if (dx * dx + dy * dy < Math.max(sight, clearance + 0.23 * p[i + 4]) ** 2)
            return false;
          continue;
        }
        const form2 = this.world.forms.get(row[0]);
        if (form2 && inside(form2, p, i, dx, dy, h - p[i + 2])) return false;
      }
      return true;
    }
  };
  var Streets = class {
    constructor(world2, epochs) {
      this.epochs = epochs;
      this.obstacles = Array.from(
        new Set(epochs),
        (epoch2) => new Footprints(world2, epoch2)
      );
    }
    epochs;
    obstacles;
    walkable(x, y, sight = 0) {
      return this.obstacles.every((index) => index.free(x, y, sight));
    }
    // When the pivot is on a roof, prefer a clear approach looking back at
    // the building. A nearest-point search alone would put the eye at its wall.
    arrive(view) {
      if (this.walkable(view.x, view.y)) {
        view.tilt = -6;
        return true;
      }
      const range = clamp(view.distance * 0.4, 18, 78);
      for (const width of [Math.min(approachWidth, range * 0.12), 0]) {
        for (const factor of [1, 0.68, 1.35, 0.4]) {
          const radius = range * factor;
          for (const turn of [
            0,
            11,
            -11,
            22,
            -22,
            45,
            -45,
            72,
            -72,
            100,
            -100,
            130,
            -130,
            180
          ]) {
            const eye = { ...view, heading: view.heading + turn };
            pan(eye, 0, -radius);
            if (!this.walkable(eye.x, eye.y, width)) continue;
            const line = { ...eye };
            let clear = 0;
            while (clear < radius * 0.54) {
              pan(line, 0, 1.5);
              if (!this.walkable(line.x, line.y, width)) break;
              clear += 1.5;
            }
            if (clear < radius * 0.54) continue;
            Object.assign(view, eye, { tilt: radius > 45 ? -15 : -10 });
            return true;
          }
        }
      }
      if (!this.find(view)) return false;
      view.tilt = -4;
      return true;
    }
    // Both dates must be passable. This matters when the riverbank changes.
    find(view) {
      if (this.walkable(view.x, view.y)) return true;
      for (let r = 1; r <= 180; r += r < 22 ? 1 : 3) {
        const n = Math.min(96, Math.ceil(r * 5));
        for (let j = 0; j < n; j++) {
          const point = { ...view };
          const t = j * Math.PI * 2 / n;
          pan(point, r * Math.sin(t), -r * Math.cos(t));
          if (this.walkable(point.x, point.y)) {
            view.x = point.x;
            view.y = point.y;
            return true;
          }
        }
      }
      return false;
    }
    move(view, right, forward) {
      const point = { ...view };
      pan(point, right, forward);
      const steps = Math.ceil(Math.hypot(right, forward) / 0.22);
      if (!steps) return;
      const dx = (point.x - view.x) / steps, dy = (point.y - view.y) / steps;
      const tryStep = (x, y) => {
        if (!this.walkable(x, y) || this.epochs.some(
          ({ surface: surface2 }) => Math.abs(surface2.level(view.x, view.y) - surface2.level(x, y)) > 0.25
        ))
          return false;
        view.x = x;
        view.y = y;
        return true;
      };
      for (let i = 0; i < steps; i++) {
        if (tryStep(view.x + dx, view.y + dy)) continue;
        if (dx && tryStep(view.x + dx, view.y)) continue;
        if (!dy || !tryStep(view.x, view.y + dy)) break;
      }
    }
  };

  // city.ts
  var city = element("city");
  var canvas = element("city-map");
  var layouts = ["one", "side", "curtain"];
  var world;
  var renderer;
  var streets;
  var screen = {
    view: { ...initial },
    layout: "one",
    split: 50,
    selected: 0,
    active: "b"
  };
  var sceneRequest;
  var pending;
  var draft = 0;
  var commitTimer = 0;
  var playTimer = 0;
  var frameID = 0;
  var settleTimer = 0;
  var hideTimer = 0;
  var playing = false;
  var moving = false;
  var failedDetails = false;
  var ready = false;
  var cancelInput;
  var previousCurtain = false;
  var lastView;
  var generation = 0;
  function message(text2 = "", retry, blocking = false) {
    clearTimeout(hideTimer);
    const status2 = element("city-status");
    status2.hidden = !text2;
    status2.toggleAttribute("data-blocking", blocking);
    element("city-message").textContent = text2;
    const b = button("city-retry");
    b.hidden = !retry;
    b.onclick = retry ?? null;
  }
  function status() {
    if (failedDetails)
      message("Показаны упрощённые модели. Часть деталей не загрузилась.", () => {
        failedDetails = false;
        renderer?.retry();
        message();
      });
    else message();
  }
  function tip(text2) {
    if (pending || !ready) return;
    message(text2);
    hideTimer = window.setTimeout(status, 2900);
  }
  function details(failed2) {
    failedDetails = failed2;
    if (!pending && ready) status();
  }
  function pause2() {
    playing = false;
    clearTimeout(playTimer);
    const btn = button("city-play");
    btn.replaceChildren(icon("play"));
    setLabel(btn, "Запустить смену лет");
  }
  function sync() {
    draft = chosen[active];
    timePanel(screen, draft);
    if (!document.querySelector("dialog[open]")) address();
  }
  function save(state) {
    state.set("mode", "3d");
    state.set("camera", encodeView(screen.view));
    if (screen.selected) state.set("selected", String(screen.selected));
    if (screen.layout !== "one") state.set("view", screen.layout);
    else state.delete("view");
    if (screen.layout === "curtain")
      state.set("split", String(Math.round(screen.split * 10) / 10));
    if (element("city-pins").hidden) state.set("labels", "0");
  }
  function interrupt() {
    clearTimeout(commitTimer);
    commitTimer = 0;
    if (pending) {
      pending.abort();
      pending = void 0;
      city.setAttribute("aria-busy", "false");
      status();
    }
  }
  function stop() {
    pause2();
    if (!ready) return;
    interrupt();
    cancelInput();
    timePanel(screen, chosen[active]);
    draft = chosen[active];
  }
  function release() {
    ready = false;
    sceneRequest?.abort();
    sceneRequest = void 0;
    interrupt();
    pause2();
    cancelInput();
    cancelAnimationFrame(frameID);
    frameID = 0;
    clearTimeout(settleTimer);
    moving = false;
    streets = void 0;
    renderer?.dispose();
    renderer = void 0;
    canvas.width = canvas.height = 1;
    for (const key of ["dates", "renderer", "view", "selected"])
      delete canvas.dataset[key];
    element("city-pins").replaceChildren();
    failedDetails = false;
    message();
  }
  function interactive(on) {
    for (const item2 of city.querySelectorAll(
      ".city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam"
    )) {
      item2.inert = !on;
    }
  }
  function failed(reason) {
    const state = new URLSearchParams();
    save(state);
    release();
    interactive(false);
    city.setAttribute("aria-busy", "false");
    message(reason, () => void enterCity(state), true);
  }
  function leaveCity() {
    if (city.hidden) return;
    generation++;
    release();
    activateCity();
    city.hidden = true;
    delete $doc.dataset.city;
  }
  function exit() {
    if (cityOnly) return;
    const curtain2 = screen.layout === "curtain" || screen.layout === "one" && previousCurtain;
    if (ready) {
      lastView = new URLSearchParams();
      save(lastView);
    }
    leaveCity();
    layout(curtain2);
    address();
    void updatePair();
    button("city-open").focus({ preventScroll: true });
  }
  function redraw() {
    if (!ready || frameID || document.hidden) return;
    frameID = requestAnimationFrame(() => {
      frameID = 0;
      if (renderer?.busy()) return redraw();
      draw();
    });
  }
  function draw() {
    if (!ready || !renderer || !world || document.hidden) return;
    try {
      renderer.draw(screen, moving);
      panelPose(screen, renderer);
      pins(screen, world, renderer, inspect);
      canvas.dataset.renderer = "WebGL2";
      canvas.dataset.dates = renderer.epochs.map((e) => years[e.index]).join(",");
      canvas.dataset.view = encodeView(screen.view);
      canvas.dataset.selected = String(screen.selected);
    } catch {
      failed("Браузер прервал отрисовку карты. Повторите попытку.");
    }
  }
  function move() {
    if (!ready) return;
    if (!onFoot(screen.view)) streets = void 0;
    moving = true;
    redraw();
    clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      moving = false;
      redraw();
      if (!document.querySelector("dialog[open]")) address();
    }, 145);
  }
  function land(mode, arriving = false) {
    if (!world || !renderer) return false;
    streets = new Streets(world, renderer.epochs);
    if (arriving ? streets.arrive(screen.view) : streets.find(screen.view)) {
      screen.view.mode = mode;
      constrain(screen.view, world.meta);
      return true;
    }
    streets = void 0;
    return false;
  }
  function travel(mode) {
    if (!ready) return;
    const view = screen.view;
    if (!pending) status();
    if (mode === "map" || view.mode === mode) {
      cancelInput();
      overview(view);
    } else if (mode === "fly") {
      view.distance = onFoot(view) ? 60 : clamp(view.distance * 0.18, 60, 300);
      view.tilt = clamp(view.tilt, 24, 55);
      view.mode = mode;
      tip("Меняйте высоту стрелками справа или клавишами + и −.");
    } else if (onFoot(view)) {
      // Changing pace must not reposition the player or reset their gaze.
      view.mode = mode;
    } else if (land(mode, true)) {
      tip("Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.");
    } else {
      tip(
        "Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше."
      );
      return;
    }
    canvas.focus({ preventScroll: true });
    move();
  }
  function focusModel(id) {
    if (!id || !world || !renderer) return;
    const e = renderer.epochs[screen.layout === "one" || active === "a" ? 0 : 1];
    id = variantAt(id, e.index) ?? id;
    const i = id * 16;
    const form2 = world.forms.get(place(id)[0]);
    const radius = (form2?.radius ?? 25) * Math.max(...e.positions.subarray(i + 4, i + 7));
    const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight) / (screen.layout === "side" ? 2 : 1);
    screen.view = constrain(
      {
        x: e.positions[i],
        y: e.positions[i + 1],
        distance: clamp(
          radius * 3.25 / Math.min(1, Math.max(0.5, aspect)),
          55,
          1200
        ),
        heading: -30,
        tilt: 39,
        mode: "map"
      },
      world.meta
    );
    streets = void 0;
  }
  function request(change = {}) {
    return {
      dates: { ...chosen },
      layout: screen.layout,
      active,
      selected: screen.selected,
      ...change
    };
  }
  function timed(index) {
    return request({ dates: { ...chosen, [active]: index } });
  }
  function tick() {
    if (!playing) return;
    if (chosen[active] === latest) return pause2();
    playTimer = window.setTimeout(
      () => void show(timed(chosen[active] + 1)),
      725
    );
  }
  async function show(next) {
    const target2 = renderer;
    if (!target2) return false;
    interrupt();
    const sequence = new AbortController();
    pending = sequence;
    const { dates } = next;
    const indices = next.layout === "one" ? [dates[next.active]] : [dates.a, dates.b];
    const same = target2.epochs.length === indices.length && target2.epochs.every((epoch2, i) => epoch2.index === indices[i]);
    city.setAttribute("aria-busy", "true");
    if (ready && !same)
      message(`Загружаем ${indices.map((i) => years[i]).join(" и ")}…`);
    try {
      if (!same) await target2.prepare(indices, sequence.signal);
    } catch {
      if (pending !== sequence || renderer !== target2) return false;
      sequence.abort();
      pending = void 0;
      pause2();
      city.setAttribute("aria-busy", "false");
      if (!ready) throw new Error("Initial terrain unavailable");
      sync();
      message(
        "Карта за выбранный год не загрузилась. Сохранён предыдущий вид.",
        () => void show(next)
      );
      return false;
    }
    if (pending !== sequence || renderer !== target2) return false;
    pending = void 0;
    try {
      const initialLoad = !ready;
      restoreComparison(years[dates.a], years[dates.b], next.active);
      screen = {
        ...screen,
        active: next.active,
        layout: next.layout,
        selected: next.selected
      };
      if (next.focus) focusModel(next.selected);
      else if (!same) streets = void 0;
      let airborne = false;
      if (onFoot(screen.view) && !streets && !land(screen.view.mode)) {
        cancelInput();
        overview(screen.view);
        airborne = true;
      }
      city.setAttribute("aria-busy", "false");
      ready = true;
      if (initialLoad) interactive(true);
      status();
      sync();
      draw();
      if (!ready) return false;
      if (airborne) tip("Берег изменился. Камера поднялась над городом.");
      tick();
      return true;
    } catch {
      failed("Не удалось показать выбранный вид. Откройте карту снова.");
      return false;
    }
  }
  function choose(index, debounce = false) {
    if (!ready) return;
    pause2();
    interrupt();
    beginSelection();
    draft = clamp(index, 0, latest);
    timePanel(screen, draft);
    const run = () => void show(timed(draft));
    if (debounce) commitTimer = window.setTimeout(run, 90);
    else run();
  }
  function changeSide2(side) {
    stop();
    restoreComparison(years[chosen.a], years[chosen.b], side);
    screen.active = side;
    sync();
  }
  function inspect(id, index, side) {
    if (!renderer || !ready) return;
    changeSide2(side);
    if (id > 0 && world && id <= world.meta.count) {
      void openStory(id, index);
    } else {
      screen.selected = 0;
      address();
      redraw();
      tip("Нажмите на постройку, дерево или судно, чтобы открыть историю.");
    }
  }
  function pick(x, y) {
    if (!renderer || !ready) return;
    try {
      const hit = renderer.pick(x, y);
      if (hit) inspect(hit.row, hit.index, hit.side);
    } catch {
      failed("Не удалось прочитать карту. Попробуйте открыть её снова.");
    }
  }
  async function enterCity(state) {
    const meta = edition.city;
    if (!meta) return false;
    const stamp = ++generation;
    suspendComparison();
    if (!city.hidden) release();
    else previousCurtain = $doc.dataset.view === "curtain";
    $doc.dataset.city = "true";
    city.hidden = false;
    city.setAttribute("aria-busy", "true");
    const layout2 = layouts.find((mode) => mode === state.get("view")) ?? "one";
    const raw = Number(state.get("split") ?? 50);
    const split2 = Number.isFinite(raw) ? clamp(raw, 0, 100) : 50;
    screen = {
      layout: layout2,
      active,
      split: split2,
      selected: 0,
      view: readView(
        state.get("camera"),
        meta,
        homeView(canvas.clientWidth, canvas.clientHeight)
      )
    };
    const labels = state.get("labels") !== "0";
    pressed(button("city-names"), labels);
    element("city-pins").hidden = !labels;
    element("city-seam").hidden = true;
    element("city-stick").hidden = true;
    timePanel(screen, chosen[active]);
    interactive(false);
    activateCity({
      save,
      stop,
      choose,
      inspect: (id, index) => show({ ...timed(index), selected: id })
    });
    message("Открываем 3D-карту Ярославля…", void 0, true);
    const ctl = new AbortController();
    sceneRequest = ctl;
    try {
      if (!canvas.getContext("webgl2", {
        alpha: false,
        antialias: true,
        preserveDrawingBuffer: false
      })) {
        failed(
          "3D-карта требует WebGL 2. Проверьте аппаратное ускорение браузера."
        );
        return false;
      }
      if (!window.isSecureContext || !crypto.subtle) {
        failed(
          "Откройте атлас через HTTPS, на localhost или из автономного файла."
        );
        return false;
      }
      const loaded = world ?? await CityWorld.load(ctl.signal);
      if (ctl.signal.aborted || stamp !== generation) return false;
      world = loaded;
      renderer = new CityRenderer(canvas, loaded, redraw, details);
      const id = Number(state.get("focus") ?? state.get("selected"));
      const selected = Number.isSafeInteger(id) && id > 0 && id <= meta.count ? id : 0;
      return await show(request({ selected, focus: state.has("focus") }));
    } catch {
      if (stamp === generation && !ctl.signal.aborted)
        failed(
          edition.offline ? "Не удалось открыть 3D-карту. Проверьте, что файл скачан целиком." : "Не удалось загрузить 3D-карту. Проверьте подключение или откройте снимки."
        );
      return false;
    }
  }
  function focusCity(id, index) {
    if (currentCity) {
      stop();
      void show({ ...timed(index), selected: id, focus: true });
      return;
    }
    const dates = { ...chosen, [active]: index };
    restoreComparison(years[dates.a], years[dates.b], active);
    void enterCity(new URLSearchParams({ focus: String(id) }));
  }
  function setupCity() {
    if (!edition.city) return;
    button("city-open").hidden = false;
    button("city-open").onclick = () => void enterCity(lastView ?? new URLSearchParams());
    button("city-exit").onclick = exit;
    button("city-exit").hidden = cityOnly;
    button("city-guide").onclick = () => showDialog("city-help");
    button("city-search").onclick = () => directory();
    button("city-dates").onclick = openDates;
    button("city-prev").onclick = () => choose(draft - 1);
    button("city-next").onclick = () => choose(draft + 1);
    button("city-places").onclick = () => showDialog("city-spots");
    button("city-names").onclick = () => {
      const root = element("city-pins");
      root.hidden = !root.hidden;
      pressed(button("city-names"), !root.hidden);
      address();
      redraw();
    };
    for (const side of ["a", "b"])
      button(`city-${side}`).onclick = () => {
        if (screen.layout === "one") openDates();
        else changeSide2(side);
      };
    for (const mode of layouts)
      button(`city-${mode}`).onclick = () => {
        stop();
        void show(request({ layout: mode }));
      };
    const range = input("city-year");
    range.oninput = () => choose(range.valueAsNumber, true);
    range.onchange = () => {
      if (commitTimer) choose(range.valueAsNumber);
    };
    button("city-play").onclick = () => {
      if (playing) return stop();
      stop();
      playing = true;
      const btn = button("city-play");
      btn.replaceChildren(icon("pause"));
      setLabel(btn, "Приостановить смену лет");
      void show(timed(chosen[active] === latest ? 0 : chosen[active] + 1));
    };
    setupPanel(
      (view) => {
        screen.view = view;
        screen.selected = 0;
        move();
      },
      (split2) => {
        screen.split = split2;
        move();
      }
    );
    cancelInput = inputControls(canvas, {
      current: () => renderer && ready ? { renderer, display: screen, streets } : void 0,
      move,
      travel,
      exit,
      pick
    });
    canvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      if (!city.hidden)
        failed(
          "Графическая память недоступна. После восстановления нажмите «Повторить»."
        );
    });
    canvas.addEventListener("webglcontextrestored", () => {
      if (!city.hidden && !ready)
        failed("Графика восстановлена. Сейчас можно открыть карту снова.");
    });
    window.addEventListener("resize", redraw);
    document.addEventListener("visibilitychange", () => {
      if (!currentCity) return;
      if (document.hidden) stop();
      else redraw();
    });
  }

  // rivers.ts
  var chartRevision = 0;
  async function riverPage(year = 1911) {
    const entry = edition.rivers.find((item2) => item2[0] === year) ?? edition.rivers[1];
    const [date, title, description, refs] = entry;
    const request2 = ++chartRevision;
    const frame = element("chart-frame");
    const status2 = element("chart-status");
    const compare2 = button("toggle-plan");
    const chart = picture("chart");
    status2.hidden = true;
    frame.setAttribute("aria-busy", "true");
    compare2.disabled = true;
    const next = new Image(1700, 1150);
    next.src = asset(`water-${date}.webp`);
    try {
      await next.decode();
      if (next.naturalWidth !== 1700 || next.naturalHeight !== 1150)
        throw new Error("Unregistered river chart");
    } catch {
      if (request2 !== chartRevision) return;
      frame.setAttribute("aria-busy", "false");
      compare2.disabled = !chart.dataset.year;
      status2.textContent = `Схема ${date} года не загрузилась. Нажмите на год ещё раз.`;
      status2.hidden = false;
      return;
    }
    if (request2 !== chartRevision || !dialog("rivers").open) return;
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
    const pending2 = ++epoch;
    const status2 = element("plan-status");
    const compare2 = button("toggle-plan");
    const panel = element("chart-compare");
    const legend = element("plan-button");
    const img = picture("archive");
    const map = element("underlay");
    const divide = element("divide");
    status2.hidden = true;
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
      if (pending2 !== epoch) return;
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
      if (pending2 !== epoch) return;
      showScan = false;
      updateLink();
      delete img.dataset.file;
      status2.hidden = false;
      status2.textContent = "Не удалось загрузить план. Нажмите ещё раз.";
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
    const stop2 = make("div", "Ярославль · устье Которосли", "course-place");
    course.append(
      reach(ivankovo),
      reach(uglich),
      reach(rybinsk),
      stop2,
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
    function offerData() {
      const data = element("download");
      data.download = "yaroslavl-centre.json.gz";
      if (!data.hasAttribute("href")) data.href = asset("centre.json.gz");
    }
    button("about").onclick = () => {
      offerData();
      showDialog("info");
    };
    sources(element("bibliography"), Object.keys(edition.sources));
    if (cityOnly) {
      document.title = "Ярославль, 1010–2026 · 3D-карта";
      offerData();
      element("city-help").querySelector(".dialog-body")?.append(element("credits"));
    } else setupRivers();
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
    const request2 = ++navigation;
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
    if (request2 !== navigation) return;
    const state = new URLSearchParams(hash);
    leaveCity();
    const [left, right] = (state.get("compare") ?? "1010,2026").split(",").map(Number);
    restoreComparison(left, right, state.get("active") === "a" ? "a" : "b");
    layout(state.get("view") === "curtain");
    const water = !cityOnly && (state.has("rivers") || hash === "rivers");
    const map = edition.city && (cityOnly || state.get("mode") === "3d" && !water);
    const year = Number(state.get("year"));
    if (map && years.includes(year)) {
      restoreComparison(
        active === "a" ? year : years[chosen.a],
        active === "b" ? year : years[chosen.b],
        active
      );
    }
    if (map && !await enterCity(state)) return;
    if (request2 !== navigation) return;
    const ready2 = map ? void 0 : updatePair();
    const obj = state.get("object") ?? hash;
    const id = Object.hasOwn(edition.sites, obj) ? edition.sites[obj].row : Number(obj);
    if (water)
      rivers(
        Number(state.get("rivers")),
        state.has("plan") ? Number(state.get("plan")) : void 0
      );
    else if (Object.hasOwn(edition.essays, obj)) await openEssay(obj);
    else if (Number.isInteger(id) && id > 0 && id <= (map && edition.city ? edition.city.count : edition.count)) {
      await openStory(
        id,
        years.includes(year) ? nearest(year) : chosen[active],
        !years.includes(year)
      );
    }
    await ready2;
  }
  function start() {
    setupComparison();
    setupCatalog();
    setupMap();
    setupStory(focusCity);
    setupCity();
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
