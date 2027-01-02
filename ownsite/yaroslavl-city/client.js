'use strict';
import { marketGLSL, paved as marketPaved } from '../yaroslavl-walk/src/market-material.ts';
import { marketSet, placeMarket, archiveView } from './kazanskaya.js';
import { placeSpassky, replacedBuildings, siteAt, squareTitle } from './spassky.js';
import { placeHouse, houseGround, houseNote, lastHouseView, sectionView } from './house156.js';
import {
  centre as houseCentre,
  destruction,
  houseKey,
  houseRow as strelkaHouse,
  overviewFor as houseCamera,
  standing,
} from '../yaroslavl-walk/src/house156/site.ts';
import { aftermath, dating, houseHistory } from '../yaroslavl-walk/src/house156/history.ts';
import { spasskyPlan } from './spassky-plan.js';
import { phaseAt, constructions, wallSources, wallsReading } from './wall-history.js';
import { alignBank, placeWalls, wallLibrary } from './wall-layout.js';
import { frolAt, frolFloor, frolKeys } from './frol-calendar.js';
import { inPool, paintRavine } from './frol-relief.js';
import { bridgeFloor, decks, passageModels, frolTier } from './wall-passages.js';
import { shelteredGate } from './wall-models.js';
import { wallTerrain } from './wall-terrain.js';
import { bake, detailedPipelines, materialGLSL } from './materials.js';
import { Trees, treeStand } from './trees.js';
import { species } from './tree-model.js';
import { treePortrait } from './tree-portrait.js';
import { lightGLSL, streetPrograms } from './street-light.js';
import { bearingSurface, span } from '../yaroslavl-walk/src/strelka/crossing.ts';
import { closeToFence, sectionRuns } from '../yaroslavl-walk/src/strelka/motion.ts';
import { replacements } from '../yaroslavl-walk/src/strelka/models.ts';
import { geometry, binary } from '../yaroslavl-walk/src/strelka/yar.ts';
import { district } from '../yaroslavl-walk/src/strelka/district.ts';
import { activeIn } from '../yaroslavl-walk/src/strelka/plan.ts';
import { readSight } from '../yaroslavl-walk/src/strelka/visits.ts';
import { origin as flameCentre, peaceReading, stepHeight } from '../yaroslavl-walk/src/strelka/peace.ts';
import { capeReading } from '../yaroslavl-walk/src/strelka/cape.ts';
import { belfryHeight } from '../yaroslavl-walk/src/strelka/alignment.ts';
import { belfryKey, datedBelfry, placeBelfry } from '../yaroslavl-walk/src/strelka/belfry.ts';
import { listSights, openReading, portrait as formPortrait, publicView, sightNote } from './strelka-places.js';
import { registerBridges, bridgeKeys } from './volga-descent.js';
import { gradeFor, reliefKey, valleySurface, valleyLevel, landUse, setOut, sceneryFor } from './neighbourhood.js';
import { guardedTower, towerLanding } from './volga-site.js';
import { towerKeys } from './volga-calendar.js';
import { gateReading } from './volga-history.js';
import { parcelNote, precinctStops, towerNote, towerLinks, volgaArchive } from './precinct-places.js';
import { alignAtlas, cityStreets, districtSurface } from './strelka.js';
import { distance as ringDistance } from '../yaroslavl-walk/src/strelka/field.ts';
import { channelGLSL } from '../yaroslavl-walk/src/strelka/channel.ts';
import { groundGLSL } from '../yaroslavl-walk/src/strelka/material.ts';
import { atlasGlaze, glazeGLSL } from '../yaroslavl-walk/src/bukharin/glaze.ts';
import { streetGLSL } from './street-materials.js';
import { reviewSources } from '../yaroslavl-walk/src/strelka/plan.ts';
import { reconstructionKey } from './reconstruction.js';
import { launch, LaunchError, checkResponse, capabilities, asFailure } from '../yaroslavl-walk/src/launch.ts';
import { watchTransfer } from './download.js';
import {
  WinterLayer,
  branches,
  clearEventSpace,
  readDecember,
  lighting as winterLighting,
  season,
  shedsLeaves,
  winterPick,
} from './december.js';
import {
  sobinovaKey, sobinovaMesh, sobinovaRow, sobinovaFinish, sobinovaPortrait, sobinovaTitle, sobinovaMatch,
} from './sobinova.js';
import { plazaRow, plazaKey, plazaTitle, plazaMatch, plazaPortrait, plazaMesh, plazaFinish } from './volkov-plaza.js';
import { vlasLayout } from './vlas-garden.js';
import { houseRow, wingRow, yard, placeUprava, upravaTitle } from './uprava.js';
import { bakery, corner, isParcel, house as bakeryHouse } from '../yaroslavl-walk/src/bukharin/parcel.ts';
import { parcelDates } from '../yaroslavl-walk/src/bukharin/history.ts';
import { otherBody, placeParcel, parcelNote as readParcel, parcelRows } from './bukharin.js';
import { quarterForms } from './uprava-quarter.js';
import { registerCity, localRows, localSteps, localPhase, localSearch, neighbours, replacedHouses } from './city-quarters.js';
import { gardenHistory, placeVolkov, volkovRows, volkovTitle, hotelRow, parishRow } from './volkov-history.js';
import { squarePlan, squareMesh } from './volkov-square.js';
import { gardenLayout, gardenMesh } from './uprava-garden.js';
import {
  archRow, wartimeRow, wartimeIds, wartimeFacts, wartimePeriod, wartimeModel, wartimePlots,
} from './wartime.js';
import { Grass, grassProgram, strelka, cropCover, buildHabitat } from './grass.js';

(() => {
  // city-link
  const startup = launch('yaroslavl');
  var currentCity;
  function activateCity(link2) {
    currentCity = link2;
  }

  // resources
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
  var num = (n) => n.toLocaleString('ru-RU', { maximumFractionDigits: 1 });
  var pressed = (el, state) => el.setAttribute('aria-pressed', String(state));
  var setLabel = (el, label2) => {
    el.setAttribute('aria-label', label2);
    el.title = label2;
  };
  var edition = JSON.parse(element('edition').textContent ?? '');
  gardenHistory(edition);
  var years = edition.calendar;
  var latest = years.length - 1;
  function make(tag, text2, cls) {
    const el = document.createElement(tag);
    if (text2 !== void 0) el.textContent = text2;
    if (cls) el.className = cls;
    return el;
  }
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    use.setAttribute('href', `#i-${name}`);
    svg.append(use);
    return svg;
  }
  function link(target2, name, url) {
    const a = make('a', name);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    target2.append(a);
  }
  function sources(target2, ids) {
    target2.replaceChildren();
    for (const id of new Set(ids)) {
      const [name, url] = edition.sources[id] ?? wallSources[id];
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
    el.setAttribute('aria-valuetext', `${String(years[index])} год`);
    el.style.setProperty('--fill', `${(100 * index) / latest}%`);
  }
  function dataAsset(name, mime) {
    return `data:${mime};base64,${element(`asset-${name}`).textContent}`;
  }
  function asset(name) {
    if (!Object.hasOwn(edition.assets, name)) throw new Error('Unknown asset');
    if (edition.offline)
      return dataAsset(
        name,
        name.endsWith('.webp') ? 'image/webp' : name.endsWith('.jpg') ? 'image/jpeg' : 'application/gzip'
      );
    return `${edition.path + name}?v=${edition.assets[name].slice(0, 16)}`;
  }
  var portrait = (id) => asset(`model-${id}.webp`);
  var MiB = 1024 * 1024;
  function requireAsset(ok) {
    if (!ok) throw new Error('Damaged or missing asset');
  }
  async function bounded(stream, max, signal, received) {
    const reader = stream.getReader();
    const chunks2 = [];
    let length = 0;
    try {
      while (true) {
        signal.throwIfAborted();
        const { value, done } = await reader.read();
        if (done) break;
        length += value.byteLength;
        if (length > max) throw new LaunchError('SIZE', 'integrity', { bytes: length });
        received?.(value.byteLength);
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
  async function verified(name, stop2, received) {
    stop2.throwIfAborted();
    requireAsset(Object.hasOwn(edition.assets, name));
    const max = 8 * MiB;
    let raw;
    if (edition.offline) {
      const encoded = element(`asset-${name}`).textContent;
      requireAsset(encoded && encoded.length <= (max * 4) / 3);
      raw = binary(encoded);
    } else {
      const response = await fetch(asset(name), { signal: stop2 });
      raw = await bounded(checkResponse(response, name, edition.assets[name]), max, stop2, received);
    }
    const meta = {
      asset: name,
      expectedVersion: edition.assets[name].slice(0, 16),
      bytes: raw.byteLength,
      status: edition.offline ? undefined : 200,
    };
    const hash = await crypto.subtle.digest('SHA-256', raw).catch(() => {
      throw new LaunchError('CRYPTO', 'integrity', meta);
    });
    if (
      Array.from(new Uint8Array(hash), (value) => value.toString(16).padStart(2, '0')).join('') !==
      edition.assets[name]
    )
      throw new LaunchError('HASH', 'integrity', meta);
    stop2.throwIfAborted();
    if (name.endsWith('.webp')) return raw;
    try {
      const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'));
      return await bounded(stream, 20 * MiB, stop2);
    } catch (error) {
      stop2.throwIfAborted();
      throw asFailure(error, 'GZIP_STREAM', 'unpack', meta);
    }
  }
  async function readFile(name, verify, signal, progress) {
    signal?.throwIfAborted();
    const controller = new AbortController();
    const cancel = () => controller.abort();
    signal?.addEventListener('abort', cancel, { once: true });
    let expired = false,
      received = 0;
    const transfer = watchTransfer(
      verify && !edition.offline ? name : '',
      () => {
        expired = true;
        cancel();
      },
      (n) => {
        received += n;
        progress?.(n);
      }
    );
    try {
      if (verify) return await verified(name, controller.signal, transfer.received);
      let stream;
      if (edition.offline) {
        stream = new Blob([binary(element(`asset-${name}`).textContent ?? '')]).stream();
      } else {
        const response = await fetch(asset(name), { signal: controller.signal });
        if (!response.ok || !response.body) throw new Error('Unavailable resource');
        stream = response.body;
      }
      return await new Response(stream.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    } catch (error) {
      signal?.throwIfAborted();
      if (!verify) throw error;
      throw asFailure(error, expired ? 'TIMEOUT' : 'FETCH', 'fetch', {
        asset: name,
        expectedVersion: edition.assets[name]?.slice(0, 16),
        bytes: received,
      });
    } finally {
      transfer.close();
      signal?.removeEventListener('abort', cancel);
    }
  }
  function checkedAsset(name, signal) {
    return readFile(name, true, signal);
  }
  function inflate(name, signal, progress) {
    const model = name === 'profiles.bin' || /^(city3d-|mesh-|houses-)/.test(name);
    const check = Boolean(edition.city && model && crypto.subtle);
    return readFile(name, check, signal, progress);
  }
  async function decoded(name) {
    const raw = await inflate(name);
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(raw));
  }
  var indexData;
  let walls;
  const wallForms = wallLibrary();
  const wallStudies = new Map(Array.from(wallForms, ([kind, group]) => [kind, () => formPortrait(group.study, 43)]));
  var bookPending;
  function loadProfiles() {
    if (!bookPending) {
      bookPending = decoded('profiles.bin')
        .then((p) => {
          if (p.objects.length !== edition.count + 1) throw new Error('Inconsistent index');
          for (const [key, site] of Object.entries(edition.sites))
            if (p.objects[site.row]?.[0] !== key) throw new Error('Inconsistent object');
          for (const [old, id] of Object.entries(p.redirects)) {
            if (!p.objects[Number(old)] || !p.objects[id] || p.redirects[id])
              throw new Error('Inconsistent replacement');
          }
          walls = registerCity(p, edition);
          indexData = walls.index;
          registerBridges(indexData.objects, edition.sites, years);
          // The imported point was one of the two 2024 entrance stones.
          const flame = indexData.objects[edition.sites.flame.row];
          flame.splice(8, 3, 'n890219123', ...flameCentre);
          return indexData;
        })
        .catch((e) => {
          bookPending = void 0;
          throw e;
        });
    }
    return bookPending;
  }
  function place(id) {
    const item2 = indexData.objects[id];
    if (!item2) throw new Error('Unknown object');
    return item2;
  }
  function variants(id) {
    const key = place(id)[7];
    return key ? indexData.groups[key] : [id];
  }
  function present(row, year) {
    const date = place(row);
    const gap = indexData.gaps[row];
    return date[1] <= year && year < date[2] && !(gap && gap[0] <= year && year < gap[1]);
  }
  // Catalogue dates are immutable. Once the epoch is committed its effective
  // interval also accounts for seasonal props, replanting and moorings.
  function omitted(row, index) {
    if (!row) return false;
    const positions = renderer?.epochs.find((epoch) => epoch.index === index)?.positions;
    const i = row * 16;
    return !!positions && positions[i + 11] === positions[i + 15] && present(row, years[index]);
  }
  function inFrame(row, index) {
    return present(row, years[index]) && !omitted(row, index);
  }
  function variantAt(id, index) {
    if (!id) return;
    if (isParcel(id) && !inFrame(id, index) && inFrame(otherBody(id), index)) return otherBody(id);
    return variants(indexData.redirects[id] ?? id).find((row) => inFrame(row, index));
  }
  function includeSurvey(extra, houses) {
    if (!edition.city || edition.count + extra.length !== edition.city.count)
      throw new Error('Unregistered city extension');
    const imported = indexData.objects.length - walls.derivedCount;
    if (imported === edition.city.count + 1) return;
    if (
      imported !== edition.count + 1 ||
      Object.keys(houses).some((key) => Object.hasOwn(indexData.houses, key))
    )
      throw new Error('Conflicting city extension');
    indexData = {
      ...indexData,
      objects: indexData.objects.slice(0, imported).concat(extra, indexData.objects.slice(imported)),
      houses: { ...indexData.houses, ...houses },
    };
  }
  // mesh
  function unpack(data, angle, rise) {
    const { count, size: shape, parts } = geometry(data);
    const size = rise ? [shape[0], shape[1], rise] : shape;
    const max = Math.max(...size);
    const vertices = new Float32Array(7 * (count + 6));
    let write = 0;
    for (const { rgbm, points } of parts) {
      for (let j = 0; j < points.length; j += 3) {
        for (let axis = 0; axis < 3; axis++)
          vertices[write++] = ((points[j + axis] / 32767.5 - 1) * size[axis]) / max;
        for (let channel = 0; channel < 4; channel++)
          vertices[write++] = ((rgbm >>> (channel * 8)) & 255) / 255;
      }
    }
    for (const [x, y] of [
      [-5, -5],
      [5, -5],
      [5, 5],
      [5, 5],
      [-5, 5],
      [-5, -5],
    ]) {
      vertices.set([x, y, -size[2] / max - 2e-3, 0, 0, 0, -1], write);
      write += 7;
    }
    return { vertices, count, angle };
  }
  async function meshFor(key) {
    if (Object.hasOwn(indexData.houses, key)) {
      const pack = indexData.houses[key][9];
      const dict = await decoded(typeof pack === 'number' ? `houses-${pack}.bin` : pack);
      if (!Object.hasOwn(dict, key)) throw new Error('Model missing from pack');
      return unpack(binary(dict[key]), -25);
    }
    const raw = await inflate(`mesh-${key}.bin`);
    return unpack(raw, edition.models[key].view);
  }
  function basis(view) {
    return [Math.sin(view.yaw), Math.cos(view.yaw), Math.sin(view.pitch), Math.cos(view.pitch)];
  }
  function fit(mesh, width, height, view) {
    const [s, c, u, v] = basis(view);
    const xyz = mesh.vertices;
    let left = Infinity,
      right = -Infinity,
      upper = -Infinity,
      lower = Infinity;
    for (let i = 0; i < mesh.count * 7; i += 7) {
      const x = xyz[i],
        y = xyz[i + 1],
        z = xyz[i + 2];
      const px = c * x - s * y,
        py = (s * x + c * y) * u + z * v;
      left = Math.min(left, px);
      right = Math.max(right, px);
      upper = Math.max(upper, py);
      lower = Math.min(lower, py);
    }
    const pixels =
      Math.min(
        (0.81 * width) / Math.max(0.3, right - left),
        (0.78 * height) / Math.max(0.38, upper - lower)
      ) * view.zoom;
    return [
      (2 * pixels) / width,
      (2 * pixels) / height,
      (-(left + right) * pixels) / width,
      (-(lower + upper) * pixels) / height,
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
      if (!prog) throw new Error('Program');
      for (const [type, body] of [
        [gl.VERTEX_SHADER, vertexShader],
        [gl.FRAGMENT_SHADER, fragment],
      ]) {
        const shader = gl.createShader(type);
        if (!shader) throw new Error('Shader');
        gl.shaderSource(shader, body);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
          throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader');
        gl.attachShader(prog, shader);
        gl.deleteShader(shader);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('Could not link shaders');
      return {
        prog,
        basis: gl.getUniformLocation(prog, 'basis'),
        scale: gl.getUniformLocation(prog, 'scale'),
        pass: gl.getUniformLocation(prog, 'shadowPass'),
      };
    }
    const depth2 = pipeline('#version 300 es\nprecision highp float;\nvoid main(){}');
    const image = pipeline(fragmentShader);
    const target2 = gl.createFramebuffer();
    const map = gl.createTexture();
    const buffer = gl.createBuffer();
    if (!target2 || !map || !buffer) throw new Error('Graphics allocation');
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
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target2);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, map, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
      throw new Error('Shadow buffer');
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.enable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    for (const [i, n, start2] of [
      [0, 3, 0],
      [1, 4, 12],
    ]) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, start2);
    }
    let model;
    return {
      kind: 'webgl2',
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
      },
    };
  }
  function rasterRenderer(canvas2) {
    const context = canvas2.getContext('2d');
    if (!context) throw new Error('Missing renderer');
    let mesh;
    let screen2;
    return {
      kind: 'canvas2d',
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
          const x = b[k],
            y = b[k + 1],
            depth2 = b[k + 2];
          const ax = b[k + 3] - x,
            ay = b[k + 4] - y,
            az = b[k + 5] - depth2;
          const bx = b[k + 6] - x,
            by = b[k + 7] - y,
            bz = b[k + 8] - depth2;
          const det = ax * by - ay * bx;
          if (Math.abs(det) < 0.01) continue;
          const l = Math.max(0, Math.floor(Math.min(x, b[k + 3], b[k + 6])));
          const r = Math.min(w - 1, Math.ceil(Math.max(x, b[k + 3], b[k + 6])));
          const t = Math.max(0, Math.floor(Math.min(y, b[k + 4], b[k + 7])));
          const f = Math.min(h - 1, Math.ceil(Math.max(y, b[k + 4], b[k + 7])));
          const nx = (((az * by - ay * bz) / det) * sx * w) / 2;
          const ny = (((ax * bz - az * bx) / det) * sy * h) / 2;
          const lit = Math.max(0, (0.59 * nx + 0.61 * ny + 0.53) / Math.sqrt(nx * nx + ny * ny + 1));
          const shade = 255 * (0.66 + 0.48 * lit);
          const red = a[paint3] * shade,
            green = a[paint3 + 1] * shade,
            blue = a[paint3 + 2] * shade;
          for (let j = t; j <= f; j++)
            for (let i = l; i <= r; i++) {
              const px = i + 0.5 - x,
                py = j + 0.5 - y;
              const m = (px * by - py * bx) / det;
              if (m < 0 || m > 1) continue;
              const n = (ax * py - ay * px) / det;
              if (n < 0 || n + m > 1) continue;
              const point = w * j + i,
                value = depth2 + az * m + bz * n;
              if (z[point] <= value) continue;
              z[point] = value;
              pixels.data[4 * point] = red;
              pixels.data[4 * point + 1] = green;
              pixels.data[4 * point + 2] = blue;
              pixels.data[4 * point + 3] = 255;
            }
        }
        context.putImageData(pixels, 0, 0);
      },
    };
  }
  var Inspector = class {
    surface = element('model');
    engine;
    mesh;
    view = { yaw: 0, pitch: 0.35, zoom: 1 };
    key = '';
    revision = 0;
    scheduled = 0;
    pointers = /* @__PURE__ */ new Map();
    contextView = false;
    container = element('viewer');
    spin = element('spin');
    preview = picture('still');
    chooser = element('viewer-choice');
    constructor() {
      button('closer').onclick = () => this.scale(1.17);
      button('farther').onclick = () => this.scale(1 / 1.17);
      button('initial').onclick = () => this.reset();
      button('section').onclick = () => void this.set(houseKey, sectionView, strelkaHouse);
      button('rotate').onclick = () => {
        if (this.study === sectionView) return void this.set(houseKey, localSteps(strelkaHouse)[0].portrait, strelkaHouse);
        if (!this.mesh && this.failed) {
          this.contextView = false;
          void this.set(this.key, this.study, this.row);
        } else this.show(false);
      };
      button('district').onclick = () => this.show(true);
      button('places').onclick = () => this.show(true);
      element('place-note').textContent = edition.places.caption;
      button('screen').onclick = () => this.expand(!this.expanded());
      new ResizeObserver(() => this.requestDraw()).observe(element('model-area'));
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
          this.view.pitch = clamp(this.view.pitch + (current.y - p.y) * 9e-3, -0.18, 1.53);
          this.requestDraw();
        } else {
          const other2 = [...this.pointers.values()].find((q) => q !== p);
          if (other2)
            this.scale(
              Math.hypot(current.x - other2.x, current.y - other2.y) /
                Math.max(1, Math.hypot(p.x - other2.x, p.y - other2.y))
            );
        }
        this.pointers.set(e.pointerId, current);
      };
      c.onpointercancel =
        c.onpointerup =
        c.onlostpointercapture =
          (e) => {
            this.pointers.delete(e.pointerId);
          };
      c.onwheel = (e) => {
        e.preventDefault();
        this.scale(Math.exp(-clamp(e.deltaY, -150, 150) * 2e-3));
      };
      c.onkeydown = (e) => {
        if (e.key === 'ArrowLeft') this.view.yaw -= 0.22;
        else if (e.key === 'ArrowRight') this.view.yaw += 0.22;
        else if (e.key === 'ArrowDown') this.view.pitch = clamp(this.view.pitch + 0.14, -0.18, 1.53);
        else if (e.key === 'ArrowUp') this.view.pitch = clamp(this.view.pitch - 0.14, -0.18, 1.53);
        else if (e.key === '+' || e.key === '=') this.scale(1.17);
        else if (e.key === '-') this.scale(1 / 1.17);
        else if (e.key === 'Home') this.reset();
        else return;
        e.preventDefault();
        this.requestDraw();
      };
      c.addEventListener(
        'webglcontextlost',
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
      const gl = this.surface.getContext('webgl2', {
        alpha: true,
        antialias: true,
        premultipliedAlpha: false,
      });
      if (gl) {
        try {
          this.engine = gpuRenderer(this.surface, gl);
        } catch {
          this.fallback();
        }
      } else this.engine = rasterRenderer(this.surface);
      if (!this.engine) throw new Error('No 3D context');
      this.surface.dataset.renderer = this.engine.kind;
      return this.engine;
    }
    reset() {
      this.view = {
        yaw: ((this.mesh?.angle ?? 0) * Math.PI) / 180,
        pitch: this.mesh?.pitch ?? 0.37,
        zoom: 1,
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
        if (this.contextView || !this.mesh || !this.engine || !this.surface.clientWidth) return;
        const c = this.surface;
        const maxPixels = this.engine.kind === 'webgl2' ? 28e5 : 134e4;
        const ratio = Math.min(
          2,
          Math.max(window.devicePixelRatio || 1, this.pointers.size ? 1 : 2),
          Math.sqrt(maxPixels / (c.clientWidth * c.clientHeight))
        );
        const w = Math.round(c.clientWidth * ratio),
          h = Math.round(c.clientHeight * ratio);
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
      element('model-area').querySelector('.orbit-controls')?.toggleAttribute('hidden', still);
      this.preview.hidden = !still;
      const mapOpen = contextView && edition.places.entries.includes(this.key);
      this.container.classList.toggle('places', mapOpen);
      const cut = this.study === sectionView;
      this.container.classList.toggle('cutaway', cut);
      const note = element('place-note');
      note.hidden = !mapOpen && !cut;
      note.textContent = this.row === strelkaHouse
        ? 'Условный разрез. В центре — сруб погреба 6 × 6 м, вокруг него слой глины. Глубина погреба и толщина слоя в модели условны.'
        : edition.places.caption;
      if (mapOpen) {
        this.preview.src = asset('landmarks.webp');
        this.preview.alt = edition.places.alt;
        this.spin.textContent = '';
      } else if (contextView) {
        this.preview.src = asset(`city-${this.key}.webp`);
        this.preview.alt = 'Вид в городской застройке';
        this.spin.textContent = `${String(edition.districts[this.key])} год`;
      } else {
        if (still) {
          this.preview.alt = 'Модель на нейтральном фоне';
          if (edition.models[this.key]) this.preview.src = portrait(this.key);
          else this.preview.hidden = true;
        }
        this.spin.textContent = this.mesh ? 'Потяните, чтобы повернуть' : 'Загружаем модель…';
        this.requestDraw();
      }
      pressed(button('district'), contextView && !mapOpen);
      pressed(button('places'), mapOpen);
      pressed(button('rotate'), !contextView && !cut);
      pressed(button('section'), cut);
    }
    failed = false;
    async set(key, study, row) {
      this.study = study;
      this.row = row;
      const revision2 = ++this.revision;
      this.key = key;
      this.mesh = void 0;
      const hasDistrict = Object.hasOwn(edition.districts, key);
      const hasPlaces = edition.places.entries.includes(key);
      this.failed = false;
      button('district').hidden = !hasDistrict;
      button('places').hidden = !hasPlaces;
      button('section').hidden = row !== strelkaHouse;
      this.chooser.hidden = !hasDistrict && !hasPlaces && row !== strelkaHouse;
      this.preview.onerror = () => {
        if (revision2 === this.revision && !this.preview.hidden)
          this.spin.textContent = 'Не удалось загрузить вид';
      };
      this.show(hasDistrict && this.contextView && !this.container.classList.contains('places'));
      try {
        const mesh = study ? await study(key, row) : await meshFor(key);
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
          if (!this.contextView) this.spin.textContent = 'Поворот недоступен. Повторите попытку.';
          this.chooser.hidden = false;
        }
      }
    }
    expanded() {
      return this.container.classList.contains('wide');
    }
    expand(wide) {
      this.container.classList.toggle('wide', wide);
      for (const panel of dialog('story').querySelectorAll('.top, .story-track, .locator, #story-text')) {
        panel.inert = wide;
      }
      setLabel(button('screen'), wide ? 'Свернуть модель' : 'Развернуть модель');
      button('screen').replaceChildren(icon(wide ? 'close' : 'expand'));
      if (wide) button('screen').focus();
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

  // history
  var inspecting = 0;
  var shownSummer = false;
  var storyIndex = -1;
  var storyEpoch = 0;
  var shownId = 0;
  var essayKey = '';
  var inspector = new Inspector();
  var story = dialog('story');
  var historyBar = input('history');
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
  // The plot is a valid destination even when the building is absent.
  function storyMapIndex(id, index) {
    return id === strelkaHouse ? index : mapIndex(place(id), index);
  }
  function objectURL() {
    const data = bookmark();
    if (essayKey) data.set('object', essayKey);
    else if (inspecting) {
      const key = place(inspecting)[0];
      data.set('object', edition.sites[key] ? key : String(inspecting));
      data.set('year', String(years[storyIndex]));
    }
    return data;
  }
  function links(keys) {
    const group = element('related');
    const buttons = element('related-links');
    group.hidden = keys.length === 0;
    buttons.replaceChildren();
    for (const key of keys) {
      const button2 = make('button', edition.models[key].name);
      button2.dataset.target = key;
      button2.append(icon('right'));
      button2.onclick = () => void openEntry(key);
      buttons.append(button2);
    }
  }
  function openEntry(key, index = chosen[active]) {
    return Object.hasOwn(edition.essays, key)
      ? openEssay(key)
      : openStory(edition.sites[key].row, index, true);
  }
  function showStory() {
    if (dialog('directory').open) dialog('directory').close();
    element('share-state').replaceChildren();
    button('share').hidden = edition.offline;
    setLabel(button('share'), 'Скопировать ссылку');
    showDialog('story');
    element('notes').scrollTop = 0;
    element('story-body').scrollTop = 0;
  }
  async function openEssay(key) {
    const entry = edition.essays[key];
    const action = beginSelection();
    currentCity?.stop();
    try {
      await loadProfiles();
      if (picking !== action) return;
      ++storyEpoch;
      clearTimeout(storyTimer);
      inspecting = 0;
      shownId = 0;
      storyIndex = -1;
      essayKey = key;
      houseMode(false);
      story.classList.add('essay');
      element('order-action').hidden = true;
      button('city-focus').hidden = true;
      sightNote(element('strelka-reading'));
      element('story-type').textContent = entry.category;
      element('story-title').textContent = edition.models[key].name;
      element('duration').textContent = 'Иллюстрация вне карты';
      element('fact').textContent = entry.lead;
      element('dimensions').textContent = '';
      element('approximation').textContent = entry.note;
      element('phases').hidden = true;
      element('phases').replaceChildren();
      const body = element('essay-text');
      body.replaceChildren();
      body.hidden = false;
      for (const [title, paragraph] of entry.sections) {
        body.append(make('h3', title), make('p', paragraph));
      }
      links(entry.related);
      element('accuracy').open = true;
      sources(element('references'), [
        ...entry.sections.flatMap(([, , refs]) => refs),
        ...(edition.places.entries.includes(key) ? edition.places.references : []),
      ]);
      showStory();
      address(objectURL());
      element('model-area').hidden = false;
      void inspector.set(key);
    } catch {
      if (picking !== action) return;
      if (dialog('directory').open) element('count').textContent = problem;
      else errorNotice(problem);
    }
  }
  function summerForm(key) {
    return renderer?.epochs.find(e => activeIn(years[e.index]))?.summer?.get(key);
  }
  async function summerPortrait(key) {
    const angle = edition.models[key]?.view ?? -25;
    if (key === 'bell-19') return unpack(await inflate('mesh-bell-19.bin'), angle, belfryHeight);
    const form = summerForm(key);
    if (!form) throw new Error('Модель 1911 года недоступна.');
    return formPortrait(form, key === 'tikhon-house' ? -67 : angle);
  }
  function localView(id, index) {
    if (id === strelkaHouse) return localPhase(id, years[index]);
    const local = walls.sites.get(id);
    if (local) return siteAt(local, years[index]);
    const steps = localSteps(id);
    if (!steps) return;
    const phase = localPhase(id, years[mapIndex(place(id), index)]);
    if (isParcel(id) || marketSet.has(id)) return phase;
    return phase?.row === id ? phase : steps.find(p => p.row === id);
  }
  const bridgeStudies = new WeakMap();
  function studyFor(id, index) {
    const phase = localView(id, index);
    if (phase) return phase.portrait;
    if (years[index] >= 1711 && world?.shelters.has(place(id)[0])) return gateStudy;
    const wall = walls.records.get(id);
    if (wall) return wallStudies.get(phaseAt(wall, years[index])?.kind);
    const historic = wartimeModel(id, years[index]);
    if (historic) return historic.portrait;
    const riverside = place(id)[0];
    if ((bridgeKeys.includes(riverside) || frolKeys.includes(riverside) || towerKeys.includes(riverside)) && !activeIn(years[index])) {
      const form = renderer?.epochs.find(e => e.index === index)?.models.get(riverside);
      if (form) {
        if (!bridgeStudies.has(form)) bridgeStudies.set(form, () => formPortrait(form, edition.models[riverside].view));
        return bridgeStudies.get(form);
      }
    }
    if (id === edition.sites.flame.row) {
      const form = renderer?.epochs.find(e => e.index === index)?.models.get('flame');
      if (form) return () => formPortrait(form, 169);
    }
    if (datedBelfry(years[index])) {
      const key = place(id)[0];
      if (key === belfryKey) return summerPortrait;
      const form = renderer?.epochs.find(e => e.index === index)?.models.get(key);
      if (form?.variant?.startsWith('cape/')) return () => formPortrait(form, edition.models[key]?.view ?? -25);
    }
    if (activeIn(years[index])) {
      const key = place(id)[0];
      const form = summerForm(key);
      if ((key === 'bell-19' && form) || form?.complete || (form?.addition && key !== 'demidov-law'))
        return summerPortrait;
    }
    if (years[index] >= 2020 && id === plazaRow && place(id)[0] === plazaKey) return plazaPortrait;
    if (years[index] >= 2020 && id === sobinovaRow && place(id)[0] === sobinovaKey) return sobinovaPortrait;
    if (years[index] < 2026 && species.has(place(id)[0])) return treePortrait;
  }
  function storyLinks(id, index, model, phase) {
    links(edition.related[model] ?? []);
    if ((phase && id !== strelkaHouse) || id === parishRow) {
      element('related').hidden = false;
      const related = walls.sites.has(id) ? walls.sites.keys() : id === parishRow ? [hotelRow] : neighbours(id);
      for (const other of related) {
        if (other === id) continue;
        const obj = place(other);
        const first = mapIndex(obj, index);
        const view = localView(other, first);
        const btn = make('button', (view?.title ?? label(obj)) + ' · ' + years[first]);
        btn.append(icon('right'));
        btn.onclick = () => void openStory(other, first);
        element('related-links').append(btn);
      }
    }
  }
  function gateStudy(key) {
    return formPortrait(world.shelters.get(key), 43);
  }
  function houseMode(enabled) {
    const panel = element('house-history');
    if (story.classList.contains('house-story') === enabled) return;
    story.classList.toggle('house-story', enabled);
    panel.hidden = !enabled;
    element('house-dating').hidden = !enabled;
    element('house-dating').open = false;
    element('viewer').hidden = false;
    const phases = element('phases');
    if (enabled) panel.append(phases);
    else element('fact').after(phases);
    setLabel(phases, enabled ? 'История места по годам' : 'Годы смены облика');
    for (const section of story.querySelectorAll('#accuracy, .refs')) section.open = !enabled;
    for (const id of ['first', 'last']) button(id).removeAttribute('aria-label');
  }
  function describe(id, index) {
    essayKey = '';
    button('city-focus').hidden = !edition.city;
    story.classList.remove('essay');
    element('essay-text').hidden = true;
    element('essay-text').replaceChildren();
    const item2 = place(id);
    const model = item2[0];
    const house = id === strelkaHouse ? houseHistory(years[index]) : undefined;
    houseMode(!!house);
    // The historical record and its sources survive the loss of the house.
    // Only studyFor/localView may supply the viewer with a physical model.
    const phase = house ? localSteps(id)[0] : localView(id, index);
    const info = !phase && edition.models[model];
    const wall = walls.records.get(id);
    const wallPhase = phaseAt(wall, years[index]);
    const [fact, notes, refs] = phase
      ? [phase.fact, phase.note, []]
      : wall
        ? [wallPhase ? constructions[wallPhase.kind] + '.' : 'В выбранном году этот участок не показан.',
           [wall.note, wallPhase?.reason].filter(Boolean).join(' '), wall.refs]
        : wartimeFacts(id, years[index]) ?? facts(item2);
    const study = studyFor(id, index);
    const parish = study === sobinovaPortrait;
    const area = phase?.area === epiphanySquare ? squareTitle(years[index]) : phase?.area;
    const category = area ?? (wall ? wall.line : phase || wartimeRow(id) || edition.sites[model]
      ? 'Архитектура и памятники'
      : item2[6] === 'survey'
        ? 'По контуру карты'
        : (edition.landscape[item2[6]]?.[2] ?? originNotes[item2[6]][0]));
    element('story-type').textContent = isParcel(id) && phase
      ? (phase.model ? 'Условная реконструкция' : 'По современному контуру') + ' · ' + years[index] + ' год'
      : activeIn(years[index]) ? category : `${category} · № ${id}`;
    element('story-title').textContent = phase?.title ?? (parish ? sobinovaTitle : study === plazaPortrait ? plazaTitle : label(item2));
    storyLinks(id, index, model, phase);
    element('fact').textContent = fact;
    element('approximation').textContent = notes;
    element('duration').textContent = phase && !walls.sites.has(id)
      ? phase.duration ?? `Советская, 19, корп. 3 · ${id === wingRow ? 'до 1908 года' : 'построен в 1908 году'}`
      : wartimePeriod(id) ?? `В модели ${yearsOf(item2)}`;
    element('dimensions').textContent = info ? `Габариты модели ${info.size.map(num).join(' × ')} м.` : '';
    if (model === 'flame') {
      element('dimensions').textContent = 'Высота пилонов в модели около 4 м. Размеры приблизительны.';
      element('fact').textContent = peaceReading(years[index],'green-memorial')?.note ?? fact;
    }
    if (id === parishRow) {
      element('fact').textContent = 'Между пятиглавым Троицким и тёплым Толгским храмами в 1866 году возвели трёхъярусную колокольню. В 1929 году церкви закрыли. С лета 1932 года до конца 1933-го весь ансамбль постепенно разобрали. В 1937 году здесь началась стройка гостиницы «Ярославль».';
      element('approximation').textContent = 'Разборка заняла полтора года. В 1932 году показан ещё целый ансамбль, с 1933 года видна расчищенная площадка.';
    }
    if (model === 'vlas') element('fact').textContent +=
      ' В 1924 году с западной стены башни сняли образ Спасителя. В 2015 году новую икону установили на восточном фасаде соседней церкви.';
    if (study === gateStudy) {
      element('approximation').textContent = 'После пожара 1711 года прежний деревянный верх не показан. Вид и срок службы низкой кровли предположительны.';
      element('dimensions').textContent = 'Высота в реконструкции около ' + num(world.shelters.get(model).top) + ' м.';
    }
    if (wall) {
      element('story-type').textContent = wall.line + ' · № ' + id;
      element('story-title').textContent = wall.name;
      element('duration').textContent = wallPhase
        ? 'Показ этого состояния в атласе · ' + (wallPhase.first === wallPhase.last ? wallPhase.first : wallPhase.first + '–' + wallPhase.last)
        : wall.phases.length ? 'В модели ' + yearsOf(item2) : 'Прежняя версия исключена из реконструкции';
      element('dimensions').textContent = wallPhase
        ? 'Высота в реконструкции около ' + num(wallForms.get(wallPhase.kind).form.top * wallPhase.scale) + ' м.'
        : '';
    }
    const summer = activeIn(years[index]);
    const missing = renderer?.epochs.find(e => e.index === index)?.surface.issues?.missing;
    const sight = !missing?.has(model) && publicView(model, years[index]);
    sightNote(element('strelka-reading'), sight, onFoot(screen.view) ? screen.view : undefined);
    readParcel(element('strelka-reading'), id, years[index]);
    if(model==='flame' && years[index]>=1968){
      const reading=element('strelka-reading');
      const walk=make('a','Встать перед Вечным огнём');
      walk.href='/yaroslavl-walk#garden=green-memorial&year='+years[index];
      reading.replaceChildren(walk);
      reading.hidden=false;
    }
    if (marketSet.has(id) && phase) {
      element('dimensions').textContent = '';
      const reading = element('strelka-reading');
      reading.hidden = false;
      const walk = make('a', 'По торговым рядам · ' + years[index] + ' год', 'summer-return');
      walk.href = '/yaroslavl-walk?district=kazanskaya#year=' + years[index];
      reading.append(walk);
    }
    if (house) {
      element('house-caption').textContent = house.caption;
      button('house-return').hidden = house.standing;
      if (house.state === 'destroyed') element('fact').textContent += ' ' + aftermath;
      houseNote(element('strelka-reading'), years[index]);
    }
    const dated = datedBelfry(years[index]);
    if ((summer || dated) && !missing?.has(model) && (study === summerPortrait || (summer && replacements.has(model)) || (dated && ['chambers','house-w1185575013'].includes(model)))) {
      // The catalogue dimensions and floor counts describe a different phase.
      element('dimensions').textContent = '';
      if (model === 'bell-19') {
        element('dimensions').textContent = 'В реконструкции принята высота около 49 м.';
      } else if (model === 'chambers') {
        element('approximation').textContent = 'Выше двух старых этажей видна надстройка 1832 года. Расположение труб и число проёмов со двора условны.';
        if (dated) element('approximation').textContent += ' Реставрация шла в 1925–1932 годах. Срез смены облика условный.';
      } else if (dated && model === 'house-w1185575013') {
        element('story-title').textContent = 'Дом звонарей';
        element('fact').textContent = 'На плане 1925–1926 годов рядом с домом обозначены деревянные службы.';
        element('approximation').textContent = 'Сохранён облик дома 1911 года. Высота пристроек, ограда и положение прохода предположительны.';
        element('duration').textContent = 'Двор показан до среза 1925 года включительно.';
      } else if (model === 'pillar-1829') {
        element('approximation').textContent = 'В описании указана высота ствола колонны в 17 аршин. Высоту пьедестала, сферы и орла оценили по снимкам.';
      } else if (item2[6] === 'survey') {
        if (sight?.model === model) element('story-title').textContent = sight.name;
        element('fact').textContent = 'Застройка показана по планам и фотографиям разных лет.';
        element('approximation').textContent = 'Размеры и внешний вид со двора приблизительны. Период показа в атласе относится к контуру застройки.';
      }
    }
    const target2 = element('references');
    sources(target2, study === gateStudy ? [...refs, 'fires', 'view1731'] : refs);
    if (dated && model === 'chambers') link(target2, ...edition.sources.capeMuseum);
    if (dated && model === 'house-w1185575013') link(target2, ...edition.sources.capeCourt);
    if (towerKeys.includes(model) && inFrame(id, index)) {
      const [title, note, dimension] = gateReading(years[index]);
      element('story-title').textContent = title;
      element('fact').textContent = towerNote(years[index]);
      element('approximation').textContent = note;
      element('dimensions').textContent = dimension;
      for (const [name, url] of towerLinks(years[index])) link(target2, name, url);
    }
    if (bridgeKeys.includes(model)) {
      const stone = model === 'volga-stone';
      element('fact').textContent = stone
        ? 'Каменный мост над Волжским спуском строили с 1846 по 1852 год. К 1857 году устои укрепили контрфорсами.'
        : model === 'volga-columns'
          ? 'В 1831 году деревянный настил опёрли на каменные колонны. В следующем году на мосту поставили чугунную решётку.'
          : 'Первый деревянный мост через овраг относят примерно к 1820 году. По низу спускались к реке.';
      element('approximation').textContent = stone
        ? 'Пролёт показан по обмерам. Уклон дороги за аркой и облик фонарей в разные годы приблизительны.'
        : 'Число опор и устройство настила предположительны. Положение моста привязано к более поздним устоям.';
      element('dimensions').textContent = stone ? 'Ширина проезда в свету около ' + num(2 * span.opening) + ' м.' : '';
      link(target2, ...volgaArchive);
    }
    if (years[index] === 1944 && model === 'volga-rail') {
      element('approximation').textContent += ' Новая секция ограды показана со стороны Которосли. Длина и орнамент условны.';
      link(target2, ...edition.sources.capeLevee);
    }
    if (id === parishRow) link(target2, ...edition.sources.volkovBook);
    if (phase) for (const [name, url] of phase.sources) link(target2, name, url);
    const parcel = !missing?.has(model) && parcelNote(model, years[index]);
    if (parcel) {
      element('story-type').textContent = 'Соборная площадь и окрестности · лето 1911 года';
      element('story-title').textContent = parcel.title;
      element('fact').textContent = parcel.text;
      element('duration').textContent = '';
      element('dimensions').textContent = '';
      element('approximation').textContent = 'Контур и дворовые постройки восстановлены приближённо. Цвета и размеры отдельных деталей условны.';
      for (const [title,url] of parcel.links) link(target2,title,url);
    }
    if (item2[8]) {
      const type = { n: 'node', r: 'relation', w: 'way' }[item2[8][0]];
      if (type)
        link(
          target2,
          `Место на OpenStreetMap · ${item2[8]}`,
          `https://www.openstreetmap.org/${type}/${item2[8].slice(1)}`
        );
    }
    if (parish) {
      element('fact').textContent =
        'Жилой дом церкви Власия. Двухэтажное кирпичное здание на улице Собинова, 33. На уличном фасаде шесть окон второго этажа, вход под козырьком справа.';
      element('approximation').textContent =
        'В публикации со ссылкой на мэрию указан 1878 год. Начало показа в атласе с 1860 года условно. В срезах с 2020 года показан общий облик фасада по наружным снимкам. Новогодние гирлянды показаны только зимой 2026 года. Высоты, цвет кирпича и вид со двора приблизительны.';
      link(target2, 'Фасад и датировка дома, 31 мая 2022 года', 'https://msk1.ru/text/gorod/2022/05/31/71374250/');
      link(target2, 'Городской конкурс, серия «Бюро 33»', 'https://kr76.ru/luchshee-novogodnee-oformlenie-fasadov-zdanij-i-territorij-obektov-torgovli-i-sfery-uslug-zayavki-ot-uchastnikov/');
    }
    if (study === plazaPortrait) {
      element('fact').textContent =
        'Общественный центр на площади Волкова, 3. К Власьевскому саду обращён стеклянный фасад с вертикальными рёбрами и выступающим объёмом второго этажа.';
      element('approximation').textContent =
        'Архитектурное бюро указывает период реализации 2014–2020. Высоты, ритм остекления, детали крыши и вид со двора приблизительны.';
      element('duration').textContent = 'Современный облик в атласе с 2020 года.';
      link(target2, 'Архитектурное бюро ДК · фотографии и план', 'https://www.dainov-dk.ru/ru/projects/39');
    }
    const phases = element('phases');
    const keepYears = house && shownId === id;
    if (!keepYears) phases.replaceChildren();
    const related = variants(id);
    const site = walls.sites.get(id);
    const steps = site?.early ? [site.early, site] : localSteps(id);
    phases.hidden = !house && ((marketSet.has(id) && !phase) || (steps ?? related).length < 2 && id !== archRow);
    if (keepYears) {
      // Reusing the buttons keeps keyboard focus through a year change.
      for (const btn of phases.children) pressed(btn, Number(btn.dataset.year) === years[index]);
    } else if (isParcel(id) || id === archRow || id === strelkaHouse) {
      phases.hidden = false;
      const dates = id === strelkaHouse ? [1224, 1225, 1230, 1235, 1238, 1240, 2026]
        : isParcel(id) ? parcelDates : [1941, 1944, 1950, 2026];
      for (const year of dates) {
        const btn = make('button', String(year));
        if (house) btn.dataset.year = String(year);
        setLabel(btn, (phase?.title ?? label(item2)) + ' · ' + year);
        pressed(btn, years[index] === year);
        btn.onclick = () => void tell(years.indexOf(year), id);
        phases.append(btn);
      }
    } else if (phase && steps) {
      for (const step of steps) {
        const start = years.findIndex(year => year >= step.start);
        const btn = make('button', String(years[start]));
        setLabel(btn, `${step.title} · ${years[start]}`);
        pressed(btn, phase === step);
        btn.onclick = () => void tell(start, step.row);
        phases.append(btn);
      }
    } else if (!phases.hidden) {
      for (const otherId of related) {
        const variant = place(otherId);
        const btn = make('button', String(variant[1]));
        setLabel(btn, `${label(variant)} · ${variant[1]}`);
        pressed(btn, id === otherId);
        btn.onclick = () => void openStory(otherId, nearest(variant[1]), true);
        phases.append(btn);
      }
    }
    if (wall && wall.phases.length > 1) {
      phases.hidden = false;
      for (const state of wall.phases) {
        const btn = make('button', String(state.first));
        setLabel(btn, constructions[state.kind] + ' · ' + state.first);
        pressed(btn, state === wallPhase);
        btn.onclick = () => void tell(years.indexOf(state.first));
        phases.append(btn);
      }
    }
    const first = button('first'),
      last = button('last');
    const [from, to] = mapPeriod(item2);
    first.hidden = from < 0;
    last.hidden = to < 0 || to === from;
    if (!first.hidden) first.textContent = `Первый · ${years[from]}`;
    if (!last.hidden) last.textContent = `Последний · ${years[to]}`;
    if (house) {
      first.setAttribute('aria-label', 'Первый показ модели · ' + years[from]);
      last.setAttribute('aria-label', 'Последний показ модели · ' + years[to]);
      element('story-body').scrollTop = 0;
    }
    first.onclick = () => void tell(from);
    last.onclick = () => void tell(to);
    shownId = id;
    shownSummer = summer;
    const noHouse = !!house && !house.standing;
    element('viewer').hidden = noHouse;
    element('model-area').hidden = noHouse || (!!wall && !wallPhase);
    if (element('model-area').hidden) {
      inspector.close();
      inspector.study = undefined;
      if (noHouse) {
        button('section').hidden = true;
        element('place-note').hidden = true;
        element('viewer').classList.remove('cutaway');
      }
    } else void inspector.set(model, study, id);
  }
  function scrub(i) {
    slider(historyBar, i);
    button('prior').disabled = i <= 0;
    button('following').disabled = i >= latest;
  }
  async function tell(i, requested = inspecting) {
    if (!requested || !story.open) return;
    clearTimeout(storyTimer);
    const token = ++storyEpoch;
    const index = clamp(i, 0, latest),
      date = years[index];
    scrub(index);
    element('order-action').hidden = true;
    const relative = variantAt(requested, index);
    const id = relative ?? requested;
    button('city-focus').disabled = true;
    element('visibility').textContent = `Карта ${date} года…`;
    try {
      const ok = await currentCity.inspect(id, index);
      if (token !== storyEpoch || !story.open) return;
      if (!ok) throw new Error('Cannot display this date');
      const hidden = omitted(id, index);
      const retired = walls.records.get(id)?.phases.length === 0;
      button('city-focus').disabled = hidden || retired;
      const target2 = storyMapIndex(id, index);
      element('city-focus-label').textContent =
        id === strelkaHouse && !standing(date) ? `Показать место · ${date}` :
          target2 === index ? 'Показать на 3D-карте' : `Показать на 3D-карте · ${years[target2]} год`;
      const wall = walls.records.get(id);
      if (shownId !== id || id === archRow || ((isParcel(id) || id === strelkaHouse) && storyIndex !== index) || shownSummer !== activeIn(date) || inspector.study !== studyFor(id, index) ||
          (wall && phaseAt(wall, years[storyIndex]) !== phaseAt(wall, date))) describe(id, index);
      else if ((localSteps(id) || walls.sites.has(id)) && storyIndex !== index)
        storyLinks(id, index, place(id)[0], localView(id, index));
      element('order-action').hidden = hidden || !relative || !reconstructionKey(edition, indexData, id);
      inspecting = id;
      storyIndex = index;
      setLabel(button('share'), 'Скопировать ссылку');
      element('share-state').textContent = '';
      address(objectURL());
      if (retired) element('visibility').textContent = 'Прежняя запись сохранена для старых ссылок.';
      else if (hidden) element('visibility').textContent = activeIn(date)
        ? 'В летнем виде 1911 года этот объект не показан.'
        : `В виде ${date} года этот объект не показан.`;
      else if (id === strelkaHouse) element('visibility').textContent = `${date} год`;
      else if (relative) element('visibility').textContent = `${date} год · объект на 3D-карте`;
      else {
        const group = variants(id);
        const earlier = date < place(group[0])[1];
        const later = date >= place(group[group.length - 1])[2];
        element('visibility').textContent = earlier
          ? `В ${date} году объекта ещё нет.`
          : later
            ? `В ${date} году этого объекта уже нет.`
            : `В ${date} году на этом месте перерыв между постройками.`;
      }
    } catch {
      if (token !== storyEpoch) return;
      element('visibility').textContent = problem;
      if (storyIndex >= 0) scrub(storyIndex);
      button('city-focus').disabled = storyIndex < 0;
    }
  }
  async function openStory(id, i, useBest = false) {
    const action = beginSelection();
    currentCity?.stop();
    try {
      await loadProfiles();
      if (picking !== action) return;
      id = indexData.redirects[id] ?? id;
      const obj = place(id);
      let index = i;
      if (index < 0) index = chosen[active];
      if (useBest) {
        index = id === strelkaHouse ? years.indexOf(lastHouseView) : mapIndex(obj, index);
      }
      if (picking !== action) return;
      if (!story.open || essayKey) {
        inspecting = id;
        storyIndex = index;
        describe(variantAt(id, index) ?? id, index);
      }
      showStory();
      await tell(index, id);
    } catch {
      if (picking !== action) return;
      if (dialog('directory').open) element('count').textContent = problem;
      else errorNotice(problem);
    }
  }
  function setupStory(focus2) {
    for (const text of dating) element('house-dating').append(make('p', text));
    button('house-return').onclick = () => {
      element('phases').querySelector(`[data-year="${lastHouseView}"]`).focus();
      void tell(years.indexOf(lastHouseView));
    };
    button('city-focus').onclick = () => {
      if (!inspecting || storyIndex < 0) return;
      const id = inspecting;
      const index = storyMapIndex(id, storyIndex);
      story.addEventListener('close', () => focus2(id, index), { once: true });
      story.close();
    };
    story.addEventListener('cancel', (e) => {
      if (inspector.expanded()) {
        e.preventDefault();
        inspector.expand(false);
      }
    });
    story.addEventListener('close', () => {
      if (story.open) return;
      currentCity?.stop();
      storyEpoch++;
      beginSelection();
      clearTimeout(storyTimer);
      inspector.close();
      essayKey = '';
      story.classList.remove('essay');
      if (inspecting === strelkaHouse && document.activeElement === document.body)
        canvas.focus({ preventScroll: true });
      inspecting = 0;
      shownId = 0;
      storyIndex = -1;
      address();
    });
    historyBar.oninput = () => {
      const i = historyBar.valueAsNumber;
      storyEpoch++;
      currentCity?.stop();
      button('city-focus').disabled = true;
      scrub(i);
      element('visibility').textContent = `Год ${years[i]}`;
      clearTimeout(storyTimer);
      storyTimer = window.setTimeout(() => void tell(i), 90);
    };
    historyBar.onchange = () => void tell(historyBar.valueAsNumber);
    button('prior').onclick = () => void tell(historyBar.valueAsNumber - 1);
    button('following').onclick = () => void tell(historyBar.valueAsNumber + 1);
    button('share').onclick = async () => {
      const token = storyEpoch;
      const q = objectURL();
      const url = location.origin + location.pathname + '#' + q.toString().replaceAll('%2C', ',');
      try {
        await navigator.clipboard.writeText(url);
        if (token !== storyEpoch) return;
        element('share-state').textContent = 'Ссылка на этот объект скопирована.';
        setLabel(button('share'), 'Ссылка скопирована');
      } catch {
        if (token !== storyEpoch) return;
        const state = element('share-state');
        const field = make('input');
        field.value = url;
        field.readOnly = true;
        field.setAttribute('aria-label', 'Ссылка на объект');
        state.replaceChildren(field);
        field.focus();
        field.select();
      }
    };
  }
  var chosen = { a: 0, b: latest };
  var active = 'b';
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
  var problem = 'Не удалось загрузить данные. Попробуйте ещё раз.';
  function showDialog(id) {
    currentCity?.stop();
    picking++;
    const modal = dialog(id);
    if (!modal.open) modal.showModal();
  }
  function errorNotice(text) {
    message(text);
  }
  function bookmark() {
    const a = years[chosen.a],
      b = years[chosen.b];
    const q = new URLSearchParams();
    q.set('compare', `${a},${b}`);
    if (active === 'a') q.set('active', 'a');
    currentCity?.save(q);
    return q;
  }
  function address(data = bookmark()) {
    const hash = `#${data.toString().replaceAll('%2C', ',')}`;
    if (!edition.offline && location.hash !== hash) history.replaceState(null, '', hash);
  }
  function chapter(year) {
    let target2 = edition.timeline[0];
    for (const c of edition.timeline) {
      if (c[0] > year) break;
      target2 = c;
    }
    return target2;
  }
  function chooseYear(index) {
    return currentCity.choose(clamp(index, 0, latest));
  }
  function openDates() {
    element('dates-side').textContent = `3D-карта · ${years[chosen[active]]}`;
    const jump = input('jump');
    jump.value = String(years[chosen[active]]);
    element('nearest').textContent = 'Для промежуточного года откроется ближайшая доступная дата.';
    const list = element('event-list');
    list.replaceChildren();
    let current;
    for (const [year, title] of edition.timeline) {
      const choice = make('button');
      choice.append(make('b', String(year)), make('span', title));
      choice.onclick = () => {
        dialog('events').close();
        chooseYear(nearest(year));
      };
      if (year <= years[chosen[active]]) current = choice;
      list.append(choice);
    }
    current?.setAttribute('aria-current', 'true');
    showDialog('events');
    element('events').querySelector('.dialog-body')?.scrollTo(0, 0);
  }
  function setupDates() {
    input('jump').oninput = () => {
      const value = input('jump').valueAsNumber;
      element('nearest').textContent =
        Number.isFinite(value) && value >= 1010 && value <= 2026
          ? `Откроется карта ${years[nearest(value)]} года.`
          : 'Выберите год с 1010 по 2026.';
    };
    element('go').onsubmit = (e) => {
      e.preventDefault();
      const i = nearest(input('jump').valueAsNumber);
      dialog('events').close();
      chooseYear(i);
    };
  }
  // catalog
  var originNotes = {
    posad: [
      'Двор в Земляном городе',
      'Деревянные дворы вытянулись вдоль старых улиц. Модель меняется вместе с участком после пожара или перепланировки.',
      ['wall', 'streets'],
    ],
    fort: [
      'Двор в Рубленом городе',
      'Дом находится в границах укреплённого мыса. Улицы и плотность застройки раннего города восстановлены предположительно.',
      ['fort', 'plan18'],
    ],
    pioneer: [
      'Ранний двор',
      'Небольшой сруб рядом с первыми укреплениями. Для XI века число построек и их точные места неизвестны.',
      ['fort'],
    ],
    regular: [
      'Городской квартал',
      'С вводом регулярного плана вдоль прямых улиц формировались новые фасады. Этот дом обозначает один из предшествующих этапов застройки участка.',
      ['unesco', 'central', 'plan11'],
    ],
    court: [
      'Княжеский двор',
      'В Рубленом городе располагались постройки княжеского двора. Их положение и облик на сцене предположительны.',
      ['fort'],
    ],
    wooden: [
      'Деревянный храм',
      'В раннем Ярославле приходы часто начинались с деревянных построек. На их месте со временем возводили каменные храмы.',
      ['fort', 'wall', 'list'],
    ],
    defence: [
      'Городские укрепления',
      'Частокол, срубы стен и башни разделяют укреплённый мыс и большой торговый посад. Линии сверены с исторической планировкой.',
      ['fort', 'wall', 'streets'],
    ],
    cloister: [
      'Спасский монастырь',
      'Стены, башни и внутренние постройки образуют отдельный укреплённый ансамбль у Которосли. Его каменные стены постепенно сменили деревянную ограду.',
      ['museum', 'plan18'],
    ],
    sloboda: [
      'Слобода',
      'Дороги из города соединяли укреплённый посад с окружавшими его слободами. Двор показывает характер застройки вдоль одной из дорог.',
      ['plan18', 'oldplans'],
    ],
    navigation: [
      'Судоходство',
      'Лодки у Стрелки показывают речное движение. Старое русло Которосли было гораздо уже. Траектории привязаны к воде своей эпохи.',
      ['kot', 'gorky', 'plan11'],
    ],
    road: [
      'На улице',
      'С появлением автомобильного движения меняется масштаб дорог и мостов в центре.',
      ['bridge', 'city'],
    ],
    lyceum: [
      'Демидовский лицей',
      'Учебный корпус на Стрелке был разрушен в июле 1918 года. Позднее на этом месте обустроили парк.',
      ['lyceum', 'fire', 'strelkapark'],
    ],
    tree: [
      'Дерево на карте',
      'Положение ствола задано точкой современной карты. Порода, размер кроны и время посадки приняты для модели.',
      ['osm'],
    ],
    avenue: [
      'Аллейная посадка',
      'Липы вдоль бульвара и набережных подчёркивают линии старых укреплений и пешеходных аллей.',
      ['volga', 'wall'],
    ],
    garden: [
      'Сад в квартале',
      'Сады и небольшие группы лиственных деревьев сопровождают дворы и парки. Срок показа относится к посадке на участке.',
      ['volga', 'strelkapark'],
    ],
    grove: [
      'Растительность',
      'В низких местах на сцене чаще встречаются ивы, ольха и камыш. На сухих участках преобладают смешанный лес и посадки.',
      ['city', 'kot'],
    ],
    site: [
      'Парк на Стрелке',
      'Три фонтанные композиции появились в нижнем парке к тысячелетию Ярославля. На карте каждая состоит из отдельных чаш.',
      ['strelkapark', 'osm'],
    ],
  };
  var label = (p) =>
    walls.titles.get(p[0]) ??
    (p[0] === bakeryHouse ? 'Булочная Бухарина' : undefined) ??
    volkovTitle(p[0]) ??
    upravaTitle(p) ??
    walls.byRow.get(p)?.name ??
    indexData.houses[p[0]]?.[0] ??
    (p[6] === 'lyceum' ? 'Демидовский лицей' : (edition.models[p[0]]?.name ?? 'Объект'));
  var yearsOf = (p) => p[1] === p[2] ? 'Исключено из реконструкции' : (p[2] > 2026 ? `с ${p[1]} года` : `${p[1]}–${p[2] - 1}`);
  var normalize = (text2) =>
    text2
      .toLocaleLowerCase('ru')
      .replaceAll('ё', 'е')
      .replaceAll(/[^a-zа-я0-9]+/g, ' ')
      .trim();
  var inflections = /* @__PURE__ */ new Map([
    ['мосты', 'мост'],
    ['мостов', 'мост'],
    ['древние', 'ранние'],
    ['древних', 'ранние'],
    ['волковского', 'волковский'],
    ['волковским', 'волковский'],
    ['театра', 'театр'],
    ['театром', 'театр'],
    ['капища', 'капищ'],
    ['капище', 'капищ'],
    ['языческих', 'языческие'],
    ['богов', 'боги'],
  ]);
  var aliases = {
    elijah: 'Илья Пророк Ильинская',
    rubleny: 'Никола Рубленый',
    veles:
      'Велес Волос капище Волосова логовина Медвежий угол язычество языческие боги кереметь святилище волхвы',
    kyiv: 'язычество языческие боги X век Киев Перун Хорс Даждьбог Стрибог Симаргл Мокошь языческие святилища капища',
    floodway: 'мост арка каменная дамба пойма Которосль полая вода Емельян Орлов',
    'frol-wood': 'ранние мосты',
    'moscow-road': 'ранние мосты',
    'semyon-bridge': 'ранние мосты Семёновский мост',
    'vlas-turn': 'ранние мосты',
    'uglich-bridge': 'ранние мосты Угличский мост',
    spas: 'Спас на Городу',
    vlas: 'Знаменская',
    strelka: 'Стрелка тысячелетие',
    michael: 'Михаил Архангел',
    'all-saints': 'Всехсвятская',
    barbara: 'Варваринская',
    chrysostom: 'Златоустовская',
    'river-clock': 'вокзал часы',
    airliner: 'самолет СССР 42398 Ту104 Ту 104',
    damansky: 'Даманский парк',
    'island-bridge': 'Даманский парк Подзеленье',
  };
  var groupNames = {
    [yard]: 'Советская улица дом 19 корпус 3 19к3 19Б 19 Б Ильинская Пробойная усадьба Шубина Соболева',
    theatre: 'Театр Волкова Волковский театр Фёдор Волков площадь',
    crossing: 'мост через Которосль Московская дорога переправа',
    frol: 'Фроловский мост Медведицкий овраг',
    'vlas-moat': 'Власьевский мост Знаменская башня',
    'vlas-gate': 'Власьевские ворота Знаменская башня',
    'vlas-parish': 'Власьевский приход Власьевская церковь',
    'volga-descent': 'Волжский мост спуск набережная Волга',
    'semyon-gate': 'Семёновские ворота башня Красная площадь',
    transfiguration: 'Спасо-Преображенский собор монастырь',
    assumption: 'Успенский собор',
    kazan: 'Казанский монастырь',
    sign: 'Знаменская церковь часовня',
    tikhon: 'Ильинско-Тихоновская церковь Илья на Стрелке',
  };
  function gardenObjects() {
    const grouped = new Map();
    indexData.objects.forEach((p, id) => {
      if (!p || !Object.hasOwn(edition.landscape, p[6])) return;
      if (!grouped.has(p[6])) grouped.set(p[6], []);
      grouped.get(p[6]).push(id);
    });
    return grouped;
  }
  function facts(p) {
    const key = p[0],
      district = indexData.houses[key];
    const garden = edition.landscape[p[6]];
    if (garden) return [garden[2], garden[3], garden[4]];
    if (edition.stories[key]) return edition.stories[key];
    if (district) {
      const [, height, levels, roof, dated, heightKnown, levelsKnown, ref, roofKnown] = district;
      const shapes = {
        hipped: 'вальмовая',
        flat: 'плоская',
        gabled: 'двускатная',
        pyramidal: 'шатровая',
        mansard: 'мансардная',
      };
      const note2 = dated
        ? ref === 'osm'
          ? 'Начало показа взято из датировки на карте.'
          : 'Дата привязана к периоду из описания ансамбля. Отдельные детали могли появиться позже.'
        : 'Год появления выбран условно по типу здания и кварталу. Дата постройки неизвестна.';
      return [
        'Объём построен по индивидуальному контуру здания на современной карте. ' + note2,
        'Этажей в модели ' +
          levels +
          (levelsKnown ? ' по данным карты' : ' по оценке') +
          '. Высота стен ' +
          num(height) +
          ' м' +
          (heightKnown ? ' по данным карты' : ' по расчёту') +
          '. Крыша ' +
          (shapes[roof] ?? roof) +
          (roofKnown ? ' по карте' : ' по типу постройки') +
          '. Окна и детали фасада упрощены.',
        ['osm', ref],
      ];
    }
    const [, fact, refs] = originNotes[p[6]];
    const note =
      p[6] === 'tree' || p[6] === 'site'
        ? 'На карту поставлена типовая модель. Геометрия кроны или струй упрощена.'
        : 'Показан типичный для сцены объект. Размер, цвет, положение и сроки показа иллюстративны. Указанные годы не датируют конкретный исторический предмет.';
    return [fact, note, refs];
  }
  var filter = 'sites';
  var searchLimit = 36;
  var queryID = 0;
  var searchIndex = /* @__PURE__ */ new Map();
  function corpus(id, p) {
    const prev = searchIndex.get(id);
    if (prev) return prev;
    const fields = normalize(
      [
        label(p),
        wartimeRow(id) ? (id === archRow ? 'проспект Ленина дом с аркой Шмидта' : 'улица Пётр Курицын Актёрский квартал') : '',
        id === wingRow ? 'мезонин флигель' : id === houseRow ? 'дом жилой городской управы управа' : '',
        walls.byRow.get(p)?.line,
        walls.byRow.get(p)?.phases.map(state => constructions[state.kind]).join(' '),
        p[0],
        p[8],
        localSearch(id),
        walls.sites.get(id)?.area,
        walls.sites.get(id)?.aliases,
        originNotes[p[6]]?.[0],
        edition.landscape[p[6]]?.[2],
        aliases[p[0]],
        groupNames[p[7]],
      ].join(' ')
    );
    searchIndex.set(id, fields);
    return fields;
  }
  function card(key, title, details2, number) {
    const row = make('button', void 0, 'item');
    if (edition.models[key]) {
      const img = make('img');
      img.alt = '';
      img.width = 132;
      img.height = 88;
      img.loading = 'lazy';
      img.src = portrait(key);
      row.append(img);
    } else row.append(make('span', `№ ${number}`, 'overline'));
    const text2 = make('span', title, 'name');
    text2.append(make('small', details2));
    row.append(text2, icon('right'));
    return row;
  }
  function item(id, at) {
    if (typeof id === 'string') {
      const row2 = card(id, edition.models[id].name, edition.essays[id].category);
      row2.dataset.essay = id;
      row2.onclick = () => void openEntry(id);
      return row2;
    }
    const p = place(id);
    const study = studyFor(id, at);
    const phase = localSteps(id) || walls.sites.has(id) ? localView(id, at) : undefined;
    const parcel = parcelNote(p[0], years[at]);
    const title = phase?.title ?? parcel?.title ?? (study === sobinovaPortrait ? sobinovaTitle : study === plazaPortrait ? plazaTitle : label(p));
    // These two rows outlive individual buildings. In particular, the
    // merged house must never inherit the shop's 1905 display date.
    const best = id !== strelkaHouse || filter !== 'frame';
    const period = id === strelkaHouse ? 'Открыть в ' + (best ? lastHouseView : years[at]) + ' году' : isParcel(id)
      ? phase?.duration ?? 'Участок будущей булочной'
      : wartimePeriod(id) ?? yearsOf(p);
    const row = card(phase || walls.records.has(id) || wartimeRow(id) ? '' : p[0], title, parcel ? `Лето 1911 года · № ${id}` : `${period} · № ${id}`, id);
    row.dataset.row = String(id);
    row.onclick = () => void openStory(id, at, best);
    return row;
  }
  async function searchItems(reset = true) {
    const token = ++queryID;
    const index = chosen[active];
    const currentFilter = filter;
    const results = element('rows');
    const count = element('count');
    button('more').hidden = true;
    if (reset) {
      searchLimit = 36;
      element('matches').scrollTop = 0;
      results.replaceChildren();
    }
    for (const opt of document.querySelectorAll('[data-filter]')) pressed(opt, opt.dataset.filter === filter);
    count.textContent = 'Открываем каталог…';
    try {
      await loadProfiles();
      const data = indexData;
      if (token !== queryID || !dialog('directory').open) return;
      const query = normalize(input('search').value);
      const number = query && /^\d+$/.test(query) ? Number(query) : 0;
      const tokens = query
        .split(' ')
        .filter(Boolean)
        .map((t) => inflections.get(t) ?? t);
      const matches = (text2) => tokens.every((t) => text2.includes(t));
      const found = [];
      const addressMatch = years[index] < 2020 ? null
        : sobinovaMatch(query) && data.objects[sobinovaRow]?.[0] === sobinovaKey ? sobinovaRow
        : plazaMatch(query) && data.objects[plazaRow]?.[0] === plazaKey ? plazaRow : null;
      const include = (id) => {
        if (data.redirects[id]) {
          if (!number) return;
          id = data.redirects[id];
        }
        const p = data.objects[id];
        if (!p || (!number && walls.records.get(id)?.phases.length === 0)) return;
        if (currentFilter === 'frame' && !inFrame(id, index)) return;
        if (number && id !== (data.redirects[number] ?? number)) return;
        if (!number && tokens.length) {
          const parcel = parcelNote(p[0], years[index]);
          const haystack = corpus(id, p) + (parcel ? ' ' + normalize(parcel.title + ' ' + parcel.text) : '');
          if (!matches(haystack) && id !== addressMatch) return;
        }
        found.push(id);
      };
      const chronological = tokens.length > 0 && !number;
      const byDate = (a, b) => place(a)[1] - place(b)[1];
      if (currentFilter === 'sites' && !number) {
        for (const { row } of Object.values(edition.sites)) include(row);
        for (const row of localRows) include(row);
        for (const {key, id} of walls.sites.values()) if (!edition.sites[key]) include(id);
        for (const row of wartimeIds) include(row);
        if (addressMatch) include(addressMatch);
        if (tokens.length) {
          // A single result per named structure, even when it has dozens of bays.
          for (const stop of walls.stops) {
            const byName = new Map();
            for (const id of stop.ids) {
              const { name } = walls.records.get(id);
              if (!byName.has(name) || (present(id, years[index]) && !present(byName.get(name), years[index]))) byName.set(name, id);
            }
            for (const id of byName.values()) include(id);
          }
          const seen = new Set();
          for (const [phase, ids] of gardenObjects()) {
            for (const id of ids) {
              const key = phase + '/' + place(id)[0];
              if (seen.has(key)) continue;
              seen.add(key);
              include(id);
            }
          }
        }
        if (chronological) found.sort(byDate);
      } else if (number) {
        include(number);
      } else {
        for (let id = 1; id < data.objects.length; id++) include(id);
        const priority = (id) => {
          const p = place(id);
          return edition.sites[p[0]] || localSteps(id) || walls.sites.has(id) ? 0 : p[6] === 'survey' ? 1 : p[6] === 'grove' ? 3 : 2;
        };
        found.sort((a, b) => {
          const rank = priority(a);
          return rank - priority(b) || (chronological && rank === 0 ? byDate(a, b) : 0);
        });
      }
      const essays =
        currentFilter === 'frame' || number
          ? []
          : Object.keys(edition.essays).filter((key) =>
              matches(
                normalize([edition.models[key].name, edition.essays[key].category, aliases[key]].join(' '))
              )
            );
      const cards =
        chronological && currentFilter === 'sites' ? [...found, ...essays] : [...essays, ...found];
      const n = cards.length;
      count.textContent = n
        ? `Найдено ${num(n)}${currentFilter === 'frame' && index >= 0 ? ` · ${years[index]} год` : ''}`
        : 'Совпадений нет. Измените запрос или выберите «Все объекты».';
      const list = document.createDocumentFragment();
      for (const id of cards.slice(0, searchLimit)) list.append(item(id, index));
      results.replaceChildren(list);
      button('more').hidden = n <= searchLimit;
    } catch {
      if (token === queryID) count.textContent = problem;
    }
  }
  function directory(query = '') {
    filter = 'sites';
    const search = input('search');
    search.value = query;
    showDialog('directory');
    void searchItems();
  }
  function setupCatalog() {
    button('locate').onclick = () => directory();
    input('search').oninput = () => void searchItems();
    button('more').onclick = () => {
      searchLimit += 36;
      void searchItems(false);
    };
    for (const opt of document.querySelectorAll('[data-filter]')) {
      opt.onclick = () => {
        filter = opt.dataset.filter ?? 'sites';
        void searchItems();
      };
    }
  }
  // city-camera
  // Keep the original camera links (0 = map, 1 = walk) valid.
  var travelModes = ['map', 'walk', 'run', 'fly'];
  var movementButtons = travelModes.slice(1);
  var minAltitude = 6,
    maxAltitude = 1500;
  function onFoot(view) {
    return view.mode === 'walk' || view.mode === 'run';
  }
  function footSpeed(view, shift = false) {
    return view.mode === 'run' || shift ? 5 : 2.9;
  }
  var initial = {
    x: 718,
    y: -287,
    distance: 1575,
    heading: -31,
    tilt: 39,
    mode: 'map',
  };
  function homeView(width, height) {
    return { ...initial, tilt: width < height * 0.8 ? 47 : initial.tilt };
  }
  var rad = Math.PI / 180;
  var direction = (angle) => Math.sin(rad * angle);
  var normal = (angle) => Math.cos(rad * angle);
  function constrain(view, meta) {
    const [left, bottom] = meta.origin,
      [cols, rows] = meta.grid;
    view.x = clamp(view.x, left + 6, left + (cols - 1) * meta.cell - 6);
    view.y = clamp(view.y, bottom + 6, bottom + (rows - 1) * meta.cell - 6);
    if (view.mode !== 'fly') delete view.lens;
    view.heading = (((view.heading % 360) + 540) % 360) - 180;
    view.tilt = clamp(view.tilt, view.mode === 'map' ? 12 : -77, onFoot(view) ? 74 : 90);
    // In flight, the third camera coordinate is height above the surface.
    view.distance =
      view.mode === 'fly' ? clamp(view.distance, minAltitude, maxAltitude) : clamp(view.distance, 18, 7200);
    return view;
  }
  function readView(value, meta, fallback = initial) {
    const args = value?.split(',');
    if (!args || args.length !== 6 || !args.every((v) => /^-?\d{1,5}(\.\d{1,4})?$/.test(v)))
      return { ...fallback };
    const [x, y, distance, heading, tilt, index] = args.map(Number);
    const mode = travelModes[index];
    if (!mode) return { ...fallback };
    return constrain({ x, y, distance, heading, tilt, mode }, meta);
  }
  function encodeView(v) {
    return [v.x, v.y, v.distance, v.heading, v.tilt, travelModes.indexOf(v.mode)]
      .map((f) => Math.round(f * 100) / 100)
      .join(',');
  }
  function camera(view, surface2, aspect) {
    const s = direction(view.heading),
      c = normal(view.heading);
    const sin = direction(view.tilt),
      cos = normal(view.tilt);
    const forward = [s * cos, c * cos, -sin];
    const right = [c, -s, 0],
      up = [s * sin, c * sin, cos];
    const orbit = view.mode === 'map';
    const range = orbit ? view.distance : 0;
    const x = view.x - range * forward[0],
      y = view.y - range * forward[1];
    const floorAt = onFoot(view) ? surface2.walkLevel ?? surface2.level : surface2.level;
    const floor = Math.max(onFoot(view) && view.tier === 'deck' ? span.top : 0, floorAt(view.x, view.y, view.tier));
    const z = orbit
      ? Math.max(floor + Math.min(11, range * 0.09) + range * sin, surface2.level(x, y) + 2)
      : floor + (onFoot(view) ? 1.72 : view.distance);
    // An opt-in telephoto view. Preserve horizontal framing on wide
    // screens and retain both landmarks in portrait comparisons.
    const vertical = view.lens && view.mode === 'fly' ? .151 / aspect : (orbit ? 0.41 : 0.57) * Math.max(1, Math.min(1.7, 0.87 / aspect));
    return {
      eye: [x, y, z],
      right,
      up,
      forward,
      horizontal: vertical * aspect,
      vertical,
      near: orbit ? Math.max(0.35, range * 5e-3) : 0.14,
      far: 15e3,
    };
  }
  function project(frame, x, y, z) {
    const dx = x - frame.eye[0],
      dy = y - frame.eye[1],
      dz = z - frame.eye[2];
    const dot = (v) => v[0] * dx + v[1] * dy + v[2] * dz;
    const depth2 = dot(frame.forward);
    return {
      x: 0.5 + dot(frame.right) / (2 * depth2 * frame.horizontal),
      y: 0.5 - dot(frame.up) / (2 * depth2 * frame.vertical),
      depth: depth2,
    };
  }
  function target(frame, surface2, u, v) {
    const dx = (u * 2 - 1) * frame.horizontal,
      dy = (1 - v * 2) * frame.vertical;
    const ray = frame.forward.map((f, i) => f + dx * frame.right[i] + dy * frame.up[i]);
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
    const s = direction(view.heading),
      c = normal(view.heading);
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

  // city-data
  var text = new TextDecoder('utf-8', { fatal: true });
  function requireData(ok) {
    if (!ok) throw new Error('Повреждены данные 3D-карты');
  }
  function decodePlan(meta, data) {
    const size = new DataView(data).getUint32(0, true);
    requireData(size % 4 === 0 && size + 4 + 4 * meta.count * (13 + meta.eras.length) === data.byteLength);
    const plan2 = JSON.parse(text.decode(new Uint8Array(data, 4, size)));
    const fields = new Float32Array(data, 4 + size);
    requireData(
      plan2.format === meta.format &&
        fields.every(Number.isFinite) &&
        plan2.binding.length === 3 &&
        plan2.binding[0] === edition.world &&
        plan2.binding[1] === edition.catalogue &&
        plan2.binding[2] === edition.assets['profiles.bin'] &&
        plan2.dates.length === years.length &&
        plan2.extra.length + edition.count === meta.count &&
        Object.keys(plan2.houses).length + edition.blocks === meta.blocks
    );
    for (const [era, a, b, t, moves] of plan2.dates) {
      requireData(
        meta.eras.includes(era) &&
          meta.seasons.includes(a) &&
          meta.seasons.includes(b) &&
          Number.isFinite(t) &&
          t >= 0 &&
          t <= 1 &&
          moves.length < 100
      );
      for (const [id, x, y] of moves)
        requireData(
          Number.isInteger(id) &&
            id > 0 &&
            id <= edition.count &&
            place(id)[6] === 'navigation' &&
            Number.isFinite(x) &&
            Number.isFinite(y)
        );
    }
    for (const row of plan2.extra) {
      const [key, start2, end] = row;
      requireData(
        row.length === 11 &&
          Number.isInteger(start2) &&
          Number.isInteger(end) &&
          start2 >= 1010 &&
          start2 < end &&
          end <= 2027 &&
          ((row[6] === 'tree' && key === 'tilia') ||
            (row[6] === 'survey' && Object.hasOwn(plan2.houses, key)))
      );
    }
    const registered = /* @__PURE__ */ new Set();
    for (const tile of meta.quarters) {
      const ids = plan2.quarters[tile];
      requireData(ids.length > 0 && Object.hasOwn(edition.assets, `city3d-tile-${tile}.bin`));
      for (const id of ids) {
        requireData(Number.isInteger(id) && id > 0 && id <= meta.count && !registered.has(id));
        const key = id <= edition.count ? place(id)[0] : plan2.extra[id - edition.count - 1][0];
        requireData(
          Object.hasOwn(indexData.houses, key) ||
            (Object.hasOwn(plan2.houses, key) && plan2.houses[key][9] === `city3d-tile-${tile}.bin`)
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
    return heightField(meta, era, values);
  }
  function heightField(meta, era, values) {
    const [width, height] = meta.grid;
    const level = (x, y) => {
      const u = (x - meta.origin[0]) / meta.cell,
        v = (y - meta.origin[1]) / meta.cell;
      if (u < 0 || u >= width - 1 || v < 0 || v >= height - 1) return -20;
      const j = Math.floor(u),
        k = Math.floor(v),
        offset = k * width + j;
      const dx = u - j,
        dy = v - k;
      return (
        (values[offset] * (1 - dx) + values[offset + 1] * dx) * (1 - dy) +
        (values[offset + width] * (1 - dx) + values[offset + width + 1] * dx) * dy
      );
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
    bark: 10,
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
      const ink = (rgbm & 16777215) | ((window2 ? 11 : kind) << 24);
      for (let i = 0; i < points.length; i += 3) {
        data[cursor++] = origin[0] + size[0] * (points[i] / 65535);
        data[cursor++] = origin[1] + size[1] * (points[i + 1] / 65535);
        data[cursor++] = origin[2] + size[2] * (points[i + 2] / 65535);
        colors[cursor++] = window2 ? ink | (corners[(i / 3) % 6] << 28) : ink;
      }
    }
    const radius = Math.hypot(...origin.map((v, i) => Math.max(Math.abs(v), Math.abs(v + size[i]))));
    requireData(radius > 0 && radius < 2e3);
    return { data, radius, top: origin[2] + size[2], bottom: origin[2] };
  }
  function joinForms(items, rows, far = false) {
    // Remove the superseded shells from both detail levels. Keep the
    // original tile membership for validation of the streamed input.
    rows = rows.filter(id => !replacedHouses.has(id) && !replacedBuildings.has(id));
    const source = (form) => far && form?.distant ? form.distant : form?.data;
    const count = rows.reduce((n, id) => n + (source(items.get(place(id)[0]))?.length ?? 0) / 4, 0);
    const data = new Float32Array(count * 5);
    let p = 0;
    for (const id of rows) {
      const model = place(id)[0];
      const item2 = source(items.get(model));
      requireData(item2);
      // Welding changes the vertices, but preserves this index interval in both
      // the survey shell and the streamed tile. No duplicate tile or new public id.
      if (id === bakery || marketSet.has(id) || wartimeRow(id) || (id === sobinovaRow && model === sobinovaKey) || (id === plazaRow && model === plazaKey) || replacements.has(model)) {
        (data.facades ??= []).push({ id, start: p / 5, end: p / 5 + item2.length / 4 });
      }
      for (let j = 0; j < item2.length; j += 4) {
        data[p++] = item2[j];
        data[p++] = item2[j + 1];
        data[p++] = item2[j + 2];
        data[p++] = item2[j + 3];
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
        this.palette.set(Number.parseInt(bytes.reverse().join(''), 16), codes[value] ?? 0);
      }
      const { base: sources2, overview } = JSON.parse(text.decode(raw));
      const models = /* @__PURE__ */ new Map();
      for (let id = 1; id <= meta.count; id++) {
        const key = id > edition.count ? plan2.extra[id - edition.count - 1][0] : place(id)[0];
        if (replacements.has(key)) {
          requireData(!this.summerRows.has(key));
          this.summerRows.set(key, id);
        }
        if (!this.forms.has(key)) {
          requireData(Object.hasOwn(sources2, key));
          this.forms.set(key, form(binary(sources2[key]), this.palette));
        }
        if (
          id === wingRow ||
          indexData.redirects[id] ||
          Object.hasOwn(indexData.houses, key) ||
          Object.hasOwn(plan2.houses, key)
        )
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
          plant:
            ['garden-bush', 'orchard-apple', 'garden-lime', 'garden-spruce'].includes(key) ||
            ['tree', 'garden', 'grove', 'avenue'].includes(place(rows[0])[6]),
        });
      }
      this.tiles = new Map(meta.quarters.map((tile) => [tile, plan2.quarters[tile]]));
      requireData(
        Object.keys(sources2).length === this.forms.size &&
          Object.keys(overview).every((key) => models.has(key))
      );
      includeSurvey(plan2.extra, plan2.houses);
      // The imported columns retain their Y3D1 stride. Derived public rows
      // follow that range, before temporary garden instances.
      this.count = indexData.objects.length - 1;
      for (const group of this.groups)
        group.rows = group.rows.filter(id => !walls.records.has(id) && !walls.sites.has(id));
      this.groups = this.groups.filter(group => group.rows.length);
      this.groups.push(...wallForms.values());
      for (const { id, key, form } of walls.sites.values()) {
        this.forms.set(key, form);
        this.groups.push({ key, form, rows: [id], bespoke: true });
      }
      this.shelters.set('uglich-gate', shelteredGate(this.forms.get('uglich-gate'), 'uglich-gate'));
    }
    meta;
    count;
    plan;
    fields;
    base;
    groups = [];
    summerRows = new Map();
    shelters = new Map();
    forms = /* @__PURE__ */ new Map();
    tiles;
    palette = /* @__PURE__ */ new Map();
    static async load(signal, progress) {
      const meta = edition.city;
      requireData(
        meta?.format === 'Y3D1' &&
          meta.grid.every((n) => Number.isInteger(n) && n > 1 && n <= 4096) &&
          meta.count >= edition.count &&
          meta.count <= 1e5 &&
          meta.cell > 0 &&
          meta.cell <= 20
      );
      const era = meta.eras[meta.eras.length - 1];
      const [layout2, forms, terrain] = await Promise.all([
        inflate('city3d-layout.bin', signal, progress),
        inflate('city3d-forms.bin', signal, progress),
        inflate(`city3d-land-${era}.bin`, signal, progress),
        loadProfiles(),
      ]);
      signal.throwIfAborted();
      const { plan: plan2, fields } = decodePlan(meta, layout2);
      return new _CityWorld(meta, plan2, fields, ground(meta, era, terrain), forms);
    }
    async detail(key, signal) {
      const raw = await inflate(key, signal);
      if (key.startsWith('mesh-')) return form(raw, this.palette).data;
      const tile = Number(key.slice('city3d-tile-'.length, -4));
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
    epoch(index, surface2, december) {
      const [era, from, to, blend, moves] = this.plan.dates[index];
      requireData(era === surface2.era);
      const n = this.meta.count,
        raw = this.fields,
        elevation = this.meta.eras.indexOf(era) + 13;
      const gardens = activeGardens(years[index]);
      const park = vlasLayout(years[index], gardens, this, place);
      const positions = new Float32Array(Math.ceil(((park?.count ?? this.count) + 1) / 256) * 4096);
      for (let i = 0; i < n; i++) {
        const id = i + 1,
          row = place(id);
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
        positions[off + 11] = indexData.redirects[id] || !present(id, years[index]) ? row[2] : row[1];
        positions[off + 15] = row[2];
      }
      for (const [id, sizes] of this.plan.growth) {
        const f = sizes[index];
        if (!f) continue;
        for (let d = 4; d <= 6; d++) positions[id * 16 + d] *= f;
      }
      for (const [id, x, y] of moves) {
        positions[id * 16] = x;
        positions[id * 16 + 1] = y;
      }
      alignBank(positions, place, years[index], surface2);
      const fortifications = placeWalls(walls, wallForms, positions, years[index], surface2);
      const walkLevel = bridgeFloor(edition.sites, positions, years[index], surface2.level);
      if (walkLevel !== surface2.level) surface2 = { ...surface2, walkLevel, bankBase: surface2.bankBase ?? surface2 };
      if (years[index] >= 1711) {
        for (const [key, form] of this.shelters) fortifications.models.set(edition.sites[key].row, form);
      }
      if (december) clearEventSpace(positions, place, december.clearings);
      park?.apply(positions, surface2);
      const summer = alignAtlas(this, years[index], positions, surface2, edition.sites, place);
      if (summer?.has('volga')) summer.set('volga', guardedTower(summer.get('volga')));
      const uprava = placeUprava(years[index], positions);
      const wartime = wartimePlots(years[index], positions);
      const models = summer ?? setOut(this, years[index], positions, surface2, place) ?? new Map();
      placeBelfry(years[index], positions, edition.sites[belfryKey].row, surface2.level, this.forms.get(belfryKey));
      placeSpassky(walls.sites, years[index], positions, surface2.level, models);
      const districtPlan = landUse(years[index], park?.plan ?? this.plan, gardens);
      const { plan, plots } = houseGround(years[index], spasskyPlan(years[index], districtPlan));
      const scenery=sceneryFor(years[index],surface2.level,plan.cape,plan.peace);
      const quarter = quarterForms(years[index], positions, uprava);
      placeVolkov(quarter, years[index], positions, surface2.level);
      placeParcel(quarter, years[index], positions);
      placeMarket(quarter, years[index], positions);
      placeHouse(quarter, years[index], positions, surface2.level);
      const square = squarePlan(years[index], positions);
      const court = gardenLayout(years[index]);
      let forest;
      if (years[index] < 2026) {
        // Use the same dated, transformed building triangles as the walk.
        // This temporary index excludes the vegetation being tested.
        const sites = new Footprints(this, { index, positions, surface: surface2, park, summer, models, scenery, quarter, court, square, fortifications, wartime }, undefined, true);
        const identify = park ? (id) => place(park.publicId(id)) : place;
        forest = treeStand({plan,groups:park?.groups ?? this.groups, seedOf: park?.seedOf}, years[index], plots, positions, surface2, identify, sites);
      }
      return {
        forest,
        quarter,
        square,
        court,
        fortifications,
        wartime,
        index,
        surface: surface2,
        covers: [from, to],
        blend,
        positions,
        gardens,
        summer,
        models,
        plan,
        scenery,
        park,
        plots,
        gardenKey: plots.join('/') + (square?.key ?? '') + (court ? '/court-' + court.key : ''),
        december,
      };
    }
    async prepare(indices, current, signal) {
      const land2 = /* @__PURE__ */ new Map([[this.base.era, Promise.resolve(this.base)]]);
      const reliefs = new Map();
      for (const { surface } of current) {
        // Only the original grid and the valley grade are shared between
        // years. Ditch, abutments and the walking surface are date-specific.
        const terrain = surface.bankBase ?? surface;
        land2.set(surface.era, Promise.resolve(terrain.source ?? terrain.baseGrid ?? terrain));
        if (terrain.grade) reliefs.set(surface.era + '/' + terrain.reliefKey, terrain);
        if (surface.natural) land2.set(1010, Promise.resolve(surface.natural));
      }
      const getLand = (era) => {
        if (!land2.has(era)) land2.set(era, inflate(`city3d-land-${era}.bin`, signal)
          .then(raw => ground(this.meta, era, raw, this.base)));
        return land2.get(era);
      };
      const stages = /* @__PURE__ */ new Map();
      for (const index of new Set(indices)) {
        const old = current.find((s) => s.index === index);
        if (old) {
          stages.set(index, Promise.resolve(old));
          continue;
        }
        const era = this.plan.dates[index][0];
        const field = getLand(era);
        const natural = years[index] >= 1658 && years[index] < 1785 ? getLand(1010) : undefined;
        const winter =
          years[index] === season ? inflate('city3d-december.bin', signal).then(readDecember) : undefined;
        stages.set(
          index,
          Promise.all([field, winter, activeIn(years[index]) ? district(signal) : undefined, natural]).then(([grid, december, samples, base]) => {
            signal.throwIfAborted();
            if (!samples) {
              const grade = gradeFor(years[index]);
              const key = era + '/' + reliefKey(years[index], grade);
              if (grade && !reliefs.has(key)) reliefs.set(key, valleySurface(this.meta, grid, grade, years[index]));
              const terrain = grade ? reliefs.get(key) : grid;
              const values = wallTerrain(this.meta, terrain, years[index], base);
              if (!values) return this.epoch(index, terrain, december);
              const field = heightField(this.meta, era, values);
              if (grade) field.level = valleyLevel(this.meta, values, field.level, grade);
              return this.epoch(index, { ...terrain, ...field, bankBase: terrain, natural: base }, december);
            }
            const surface = districtSurface(this.meta, grid, samples.values, samples.paving);
            surface.foundations = samples.foundations;
            surface.levels = samples.levels;
            surface.churches = new Map(samples.skyline.map(({key, data}) => [key, form(data, this.palette)]));
            return this.epoch(index, surface, december);
          })
        );
      }
      const ready2 = new Map(
        await Promise.all(Array.from(stages, async ([key, value]) => [key, await value]))
      );
      return indices.map((i) => {
        const stage = ready2.get(i);
        requireData(stage);
        return stage;
      });
    }
  };

  // city-input
  function pinch([p, q]) {
    return {
      x: (p.x + q.x) / 2,
      y: (p.y + q.y) / 2,
      span: Math.max(3, Math.hypot(p.x - q.x, p.y - q.y)),
      angle: Math.atan2(q.y - p.y, q.x - p.x),
    };
  }
  function overview(view) {
    if (view.mode === 'map') return;
    view.distance = view.mode === 'fly' ? Math.max(100, view.distance * 1.6) : Math.min(view.distance, 260);
    view.mode = 'map';
    view.tilt = 42;
  }
  function inputControls(canvas2, control) {
    const held2 = /* @__PURE__ */ new Set();
    const fingers = /* @__PURE__ */ new Map();
    const stick = element('city-stick');
    const labels = element('city-pins');
    const knob = stick.querySelector('span');
    let motion2 = { x: 0, y: 0 };
    let animation = 0,
      previous = 0;
    let origin,
      turn = false;
    let paneAtStart = 0;
    function update(change) {
      const state = control.current();
      if (!state || !edition.city) return;
      const view = state.display.view,
        mode = view.mode;
      change(view);
      if (mode !== 'map' && view.mode === 'map') cancel();
      constrain(view, edition.city);
      control.move();
    }
    function lens2(factor, client) {
      const state = control.current();
      if (!state) return;
      const { display: display2, renderer: renderer2 } = state;
      update((view) => {
        if (view.mode === 'fly') {
          view.distance /= factor;
          return;
        }
        if (onFoot(view)) {
          if (factor > 1) overview(view);
          else state.streets?.move(view, 0, 0.45 * footSpeed(view));
          return;
        }
        const box = canvas2.getBoundingClientRect();
        const panes = display2.layout === 'side' ? 2 : 1;
        const u = client ? ((client.x - box.left) / box.width) * panes : 0.5;
        const v = client ? (client.y - box.top) / box.height : 0.5;
        zoom(view, renderer2.surface(), box.width / box.height / panes, factor, u - Math.floor(u), v);
      });
    }
    function drag(a, b) {
      const state = control.current();
      if (!state) return;
      const { renderer: renderer2, display: display2 } = state;
      const box = canvas2.getBoundingClientRect();
      const w = box.width / (display2.layout === 'side' ? 2 : 1);
      update((view) => {
        const dx = b.x - a.x,
          dy = b.y - a.y;
        if (view.mode !== 'map' || turn) {
          view.heading += dx * (view.mode === 'map' ? 0.28 : -0.25);
          view.tilt -= dy * 0.2;
          return;
        }
        const surface2 = renderer2.surface();
        const frame = camera(view, surface2, w / box.height);
        const hit = (p) =>
          target(frame, surface2, (p.x - box.left) / w - paneAtStart, (p.y - box.top) / box.height);
        const before = hit(a),
          after = hit(b);
        const scale = (2 * frame.vertical * view.distance) / box.height;
        if (
          before &&
          after &&
          Math.hypot(before.x - after.x, before.y - after.y) < Math.max(12, scale * Math.hypot(dx, dy) * 9)
        ) {
          view.x += before.x - after.x;
          view.y += before.y - after.y;
        } else pan(view, -dx * scale, (dy * scale) / Math.max(0.22, Math.sin(rad * view.tilt)));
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
      paneAtStart =
        control.current()?.display.layout === 'side' &&
        e.clientX - canvas2.getBoundingClientRect().left >= canvas2.clientWidth / 2
          ? 1
          : 0;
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
      if (state && !onFoot(state.display.view)) lens2(both.span / next.span, next);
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
        control.pick((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
      }
    };
    canvas2.onpointercancel = canvas2.onlostpointercapture = (e) => {
      fingers.delete(e.pointerId);
      origin = void 0;
    };
    canvas2.onwheel = labels.onwheel = (e) => {
      if (!control.current() || (e.ctrlKey && e.deltaMode !== 0)) return;
      e.preventDefault();
      const unit = e.deltaMode === 0 ? 1 : e.deltaMode === 1 ? 17 : 240;
      lens2(Math.exp(clamp(e.deltaY * unit * 17e-4, -0.54, 0.54)), {
        x: e.clientX,
        y: e.clientY,
      });
    };
    const plan2 = () =>
      update((v) => {
        overview(v);
        v.tilt = v.tilt >= 89.99 ? homeView(canvas2.clientWidth, canvas2.clientHeight).tilt : 90;
      });
    const north = () =>
      update((v) => {
        v.heading = 0;
      });
    const home = () => update((v) => Object.assign(v, homeView(canvas2.clientWidth, canvas2.clientHeight)));
    button('city-in').onclick = () => lens2(0.7);
    button('city-out').onclick = () => lens2(1 / 0.7);
    button('city-plan').onclick = plan2;
    button('city-north').onclick = north;
    button('city-reset').onclick = home;
    button('city-left').onclick = () =>
      update((v) => {
        v.heading -= 22.5;
      });
    button('city-right').onclick = () =>
      update((v) => {
        v.heading += 22.5;
      });
    button('city-up').onclick = () =>
      update((v) => {
        v.tilt -= 12;
      });
    button('city-down').onclick = () =>
      update((v) => {
        v.tilt += 12;
      });
    for (const mode of movementButtons) button(`city-${mode}`).onclick = () => control.travel(mode);
    const pressed2 = (...keys2) => Number(keys2.some((k) => held2.has(k)));
    function advance(dt) {
      const state = control.current();
      if (!state) return;
      const x = motion2.x + pressed2('KeyD', 'ArrowRight') - pressed2('KeyA', 'ArrowLeft');
      const y = motion2.y + pressed2('KeyW', 'ArrowUp') - pressed2('KeyS', 'ArrowDown');
      const scale = dt / Math.max(1, Math.hypot(x, y));
      update((v) => {
        v.heading += (pressed2('KeyE') - pressed2('KeyQ')) * 68 * dt;
        v.tilt += (pressed2('KeyF') - pressed2('KeyR')) * 46 * dt;
        if (onFoot(v)) {
          const speed = footSpeed(v, pressed2('ShiftLeft', 'ShiftRight'));
          state.streets?.move(v, x * scale * speed, y * scale * speed);
        } else if (v.mode === 'fly') {
          const rise = pressed2('PageUp') - pressed2('PageDown');
          v.distance *= Math.exp(rise * dt);
          const speed = clamp(v.distance * 0.55, 12, 240);
          pan(v, x * scale * speed, y * scale * speed);
        } else pan(v, x * v.distance * 0.46 * scale, y * v.distance * 0.46 * scale);
      });
    }
    function animate(now) {
      animation = 0;
      if (!control.current() || document.querySelector('dialog[open]')) return cancel();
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
      if (knob) knob.style.transform = '';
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
      const dx = e.clientX - rect.x - rect.width * 0.5,
        dy = e.clientY - rect.y - rect.height * 0.5;
      const k = Math.max(26, Math.hypot(dx, dy));
      motion2 = { x: dx / k, y: -dy / k };
      if (knob) knob.style.transform = `translate(${motion2.x * 26}px,${-motion2.y * 26}px)`;
      run();
    }
    stick.onpointerdown = (e) => {
      stick.setPointerCapture(e.pointerId);
      tiltStick(e);
    };
    stick.onpointermove = tiltStick;
    stick.onpointerup = stick.onpointercancel = stick.onlostpointercapture = stopStick;
    const keys = [
      'KeyW',
      'KeyA',
      'KeyS',
      'KeyD',
      'KeyQ',
      'KeyE',
      'KeyR',
      'KeyF',
      'PageUp',
      'PageDown',
      'ArrowUp',
      'ArrowLeft',
      'ArrowRight',
      'ArrowDown',
    ];
    window.addEventListener('keydown', (e) => {
      if (
        document.querySelector('dialog[open]') ||
        ('popover' in HTMLElement.prototype && element('atlas-sections').matches(':popover-open')) ||
        e.defaultPrevented ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        element('city').hidden
      )
        return;
      const view = control.current()?.display.view;
      if (e.key === 'Escape') {
        if (view && view.mode !== 'map') control.travel('map');
        else control.exit();
      } else if (!view || e.target instanceof HTMLInputElement) return;
      else if (keys.includes(e.code)) {
        if ((e.code === 'PageUp' || e.code === 'PageDown') && view.mode !== 'fly') return;
        if (held2.has(e.code)) return e.preventDefault();
        held2.add(e.code);
        run();
      } else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        if (onFoot(view)) held2.add(e.code);
        return;
      } else if (e.code === 'KeyN') north();
      else if (e.code === 'KeyT') plan2();
      else if (e.code === 'Digit0') home();
      else if (e.key === '+' || e.key === '=' || e.code === 'NumpadAdd') lens2(0.8);
      else if (e.key === '-' || e.code === 'NumpadSubtract') lens2(1.25);
      else if (e.key === 'Enter' && e.target === canvas2) control.pick(0.5, 0.5);
      else return;
      e.preventDefault();
    });
    window.addEventListener('keyup', (e) => held2.delete(e.code));
    window.addEventListener('blur', cancel);
    return cancel;
  }

  // city-panel
  var sides2 = ['a', 'b'];
  const epiphanySquare = 'Богоявленская площадь';
  var stops = [
    ['Весь исторический центр', 40, 180, 3020, -12, 64],
    ['Стрелка', 799, -580, 832, -36, 43],
    ['Вал у Волги', 106, 824, 90, -30, 39],
    ['Власьевские ворота', -300.3, 40, 130, 103, 30],
    ['Общая стена монастыря и города', 26, -310, 195, -148, 32],
    ['Рубленый город', 628, -224, 510, -47, 42],
    ['Спасо-Преображенский монастырь', -38, -383, 415, -21, 48],
    [epiphanySquare, -150, -300, 234, -24, 48],
    ['Советская площадь', 213, 180, 408, 38, 43],
    ['Площадь Волкова', -366, 128, 305, -34, 36],
    ['Переправа через Которосль', -217, -543, 571, 53, 34],
    ['Волжская набережная', 334, 584, 780, -142, 34],
    ['Красная площадь', -90, 738, 556, 126, 45],
  ];
  function activeGardens(year) {
    return Object.keys(edition.landscape).filter((key) => {
      const [from, until] = edition.landscape[key];
      return from <= year && year < until;
    });
  }
  const winterDetails = Object.entries(edition.december).filter(([, place]) => place.model);
  const winterModels = winterDetails.map(([, place]) => place.model);
  const winterCameras = new Map(
    Object.entries(edition.december).map(([key, place]) => [place.camera.join(','), key])
  );
  function winterView(key, layout) {
    const view = readView(edition.december[key].camera.join(','), edition.city);
    const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight) / (layout === 'side' ? 2 : 1);
    // Keep the rink and the tree in the same shot on narrow displays.
    if (key === 'square' && aspect < 1.39) {
      const halfWidth = 0.41 * aspect * clamp(0.87 / aspect, 1, 1.7);
      view.distance = Math.max(view.distance, 76 / halfWidth);
      view.x += 6;
      view.y -= 8;
    } else if (key === 'firebird' && aspect < .47) {
      // Step back along Kirova until both wings fit in the active pane.
      const back = clamp(5.55 / (.57 * 1.7 * aspect) - 13, 0, 17);
      view.x -= back * direction(view.heading);
      view.y -= back * normal(view.heading);
      view.tilt = -Math.atan(1.55 / (13 + back)) / rad;
    }
    return constrain(view, edition.city);
  }
  function winterLocation(view, layout) {
    const pose = encodeView(view);
    return winterCameras.get(pose) ??
      ['square', 'firebird'].find((key) => encodeView(winterView(key, layout)) === pose);
  }
  function describeWinter(key) {
    const info = element('winter-selection');
    const place = edition.december[key];
    info.hidden = !place?.model;
    info.replaceChildren();
    if (info.hidden) return;
    const btn = make('button', place.title);
    setLabel(btn, 'Подойти ближе · ' + place.title);
    btn.append(icon('right'));
    btn.onclick = () => element('winter-stops').querySelector('[data-winter-look="' + key + '"]').click();
    info.append(btn, make('p', place.note));
  }
  function setupPanel(go, split2) {
    const visit = (key) => () => {
      if (years[chosen[active]] !== season) return;
      stop();
      dialog('city-spots').close();
      go(winterView(key, screen.layout));
      canvas.focus({ preventScroll: true });
    };
    for (const [key, place] of Object.entries(edition.december)) {
      if (place.parent) continue;
      const full = make('button', place.title);
      full.dataset.winter = key;
      full.append(icon('right'));
      full.onclick = visit(key);
      const section = make('section');
      section.append(full, make('p', place.note));
      const looks = make('div');
      looks.className = 'winter-looks';
      for (const [part, detail] of Object.entries(edition.december)) {
        if (detail.parent !== key) continue;
        const look = make('button', detail.title);
        look.prepend(icon('place'));
        look.dataset.winterLook = part;
        look.title = detail.note;
        setLabel(look, detail.title + ' · ' + detail.note);
        look.onclick = visit(part);
        looks.append(look);
      }
      if (looks.childElementCount) section.append(looks);
      element('winter-stops').append(section);
    }
    sources(element('winter-sources'), chapter(season)[3]);
    sources(element('sobornaya-sources'), reviewSources);
    const squareName = document.createTextNode(epiphanySquare);
    for (const [name, x, y, distance, heading, tilt] of stops) {
      const btn = make('button');
      btn.append(name === epiphanySquare ? squareName : name);
      btn.prepend(icon('place'));
      btn.append(icon('right'));
      btn.onclick = () => {
        dialog('city-spots').close();
        go({ ...initial, x, y, distance, heading, tilt });
      };
      element('city-stops').append(btn);
    }
    button('city-places').onclick = () => {
      const year = years[chosen[active]];
      const historicalName = year < 1778 ? epiphanySquare : squareTitle(year);
      squareName.textContent = historicalName === epiphanySquare
        ? epiphanySquare : historicalName + ' (Богоявленская)';
      const precinct = element('precinct-places');
      const stops = precinctStops(year);
      precinct.hidden = !stops.length;
      const jumps = element('precinct-jumps');
      const reading = element('precinct-notes');
      element('precinct-heading').textContent = (year<1885?'У Стрелки · ':'От сада до Стрелки · ') + year;
      jumps.replaceChildren();
      reading.open = false;
      reading.replaceChildren(make('summary','История мест и источники'));
      for (const {key, title, text, camera, links} of stops) {
        const btn = make('button',title);
        btn.dataset.precinct = key;
        btn.append(icon('right'));
        btn.onclick = () => {
          if (!dialog('city-spots').open || !ready || years[chosen[active]] !== year) return;
          stop();
          dialog('city-spots').close();
          go(readView(camera.join(','),edition.city));
          canvas.focus({preventScroll:true});
        };
        jumps.append(btn);
        const refs = make('div', undefined, 'links');
        for (const [name,url] of links) link(refs,name,url);
        reading.append(make('h4',title),make('p',text),refs);
      }
      element('wall-heading').textContent = 'Укрепления · ' + year;
      element('wall-reading').textContent = wallsReading(year);
      element('wall-places').open = false;
      const wallJumps = element('wall-jumps');
      wallJumps.replaceChildren();
      const references = year < 1218 ? ['engovatova', 'dig'] :
        year < 1658 ? ['fort', 'wall', 'spasHistory', 'fires'] :
        year < 1823 ? ['view1731', 'plan18', 'fires', 'gates'] : ['plan11', 'spasHistory', 'museum'];
      for (const {site, ids, refs} of walls.stops) {
        const id = ids.find((row) => present(row, year));
        if (!id) continue;
        const jump = make('button', walls.records.get(id).name);
        jump.dataset.wall = site;
        jump.append(icon('right'));
        jump.onclick = () => {
          if (!ready || years[chosen[active]] !== year) return;
          stop();
          dialog('city-spots').close();
          const [x,y,distance,heading,tilt] = walls.records.get(id).camera;
          go({ ...initial, x,y,distance,heading,tilt });
        };
        wallJumps.append(jump);
        references.push(...refs);
      }
      sources(element('wall-sources'), references);
      element('winter-places').hidden = year !== season;
      element('winter-notes').open = false;
      describeWinter(year === season ? winterLocation(screen.view, screen.layout) : undefined);
      const epoch = renderer?.epochs.find((e) => years[e.index] === year);
      listSights(element('strelka-places'), year, onFoot(screen.view) ? screen.view : undefined, sight => {
        if (!dialog('city-spots').open || !ready || years[chosen[active]] !== year) return;
        stop();
        const [x,y,heading,tilt] = sight.view;
        dialog('city-spots').close();
        go({ x,y,distance:60,heading,tilt,mode:'walk' }, true, sightRow(sight));
        canvas.focus({ preventScroll:true });
      }, epoch?.surface.issues?.missing);
      const places = element('street-places');
      const visits = [
        ...(epoch?.square?.visits ?? []),
        ...(epoch?.court?.visits ?? []),
        ...(renderer?.layers.get(epoch)?.street?.visits ?? []),
      ];
      element('sobornaya-notes').hidden = !visits.some(([key]) => key === 'sobornaya');
      places.hidden = !visits.length;
      places.querySelector('details').open = false;
      element('street-heading').textContent = 'Улицы на уровне глаз · ' + year;
      const streetStops = element('street-stops');
      streetStops.replaceChildren();
      if (year >= 1836 && year < 1957) {
        places.hidden = false;
        element('street-heading').textContent = 'Улицы и панорамы · ' + year;
        const name = year < 1924 ? 'Казанская' : 'Первомайская';
        for (const [label, view] of [
          ['Вид от башни', archiveView],
          ['Вдоль лавок', {x:-211, y:-28, distance:60, heading:130, tilt:-6, mode:'walk'}]
        ]) {
          const btn = make('button', name + ' · ' + label);
          btn.prepend(icon(view.lens ? 'place' : 'walk'));
          btn.append(icon('right'));
          btn.onclick = () => {
            stop();
            dialog('city-spots').close();
            go({ ...view }, !view.lens);
            canvas.focus({preventScroll:true});
          };
          streetStops.append(btn);
        }
      }
      for (const [key, name, x, y, heading, tilt] of visits) {
        const btn = make('button', name);
        btn.dataset.street = key;
        btn.prepend(icon('walk'));
        btn.append(icon('right'));
        btn.onclick = () => {
          stop();
          dialog('city-spots').close();
          go({ x, y, distance: 60, heading, tilt, mode: 'walk' }, true);
          canvas.focus({ preventScroll: true });
        };
        streetStops.append(btn);
      }
      element('garden-heading').textContent = 'Сады и улицы · ' + year;
      const list = element('garden-stops');
      list.replaceChildren();
      for (const key of activeGardens(year)) {
        const [, , title, description, references] = edition.landscape[key];
        const { name, note, refs: links } = peaceReading(year,key) ?? capeReading(year, key) ?? { name: title, note: description, refs: references };
        const btn = make('button', name);
        btn.title = note;
        btn.dataset.garden = key;
        btn.append(icon('right'));
        btn.onclick = () => {
          dialog('city-spots').close();
          go(readView(edition.gardenFocus[key].camera.join(','), edition.city));
        };
        const section = make('section');
        section.dataset.area = key;
        const details = make('details');
        details.append(make('summary', 'История и источники'), make('p', note));
        const refs = make('div', undefined, 'links');
        sources(refs, links);
        details.append(refs);
        if (edition.gardenFocus[key].walk) {
          const walk = make('a', 'Прогулка по Стрелке · ' + year);
          walk.href = '/yaroslavl-walk#garden=' + key + '&year=' + year;
          details.append(walk);
        }
        section.append(btn, details);
        list.append(section);
      }
      showDialog('city-spots');
      element('city-options').scrollTop = 0;
    };
    for (const date of [1010, 1250, 1500, 1700, 1800, 1900, 2026]) {
      const tick2 = make('span', String(date));
      tick2.style.left = `${(100 * nearest(date)) / latest}%`;
      element('city-ticks').append(tick2);
    }
    const seam = element('city-seam');
    const change = (percent) => {
      const next = clamp(percent, 0, 100);
      seam.setAttribute('aria-valuenow', String(Math.round(next)));
      seam.style.setProperty('--divide', `${next}%`);
      split2(next);
    };
    const current = () => Number(seam.getAttribute('aria-valuenow'));
    let start2 = 0,
      base = 0;
    seam.onpointerdown = (e) => {
      seam.setPointerCapture(e.pointerId);
      start2 = e.clientX;
      base = current();
    };
    seam.onpointermove = (e) => {
      if (seam.hasPointerCapture(e.pointerId))
        change(base + (100 * (e.clientX - start2)) / element('city-map').clientWidth);
    };
    seam.onkeydown = (e) => {
      if (e.key === 'ArrowLeft') change(current() - 3);
      else if (e.key === 'ArrowRight') change(current() + 3);
      else if (e.key === 'Home') change(0);
      else if (e.key === 'End') change(100);
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
  }
  function timePanel(display2, target2) {
    const { layout: layout2, active: active2 } = display2;
    element('city').dataset.layout = layout2;
    const night = button('city-night');
    night.hidden = layout2 === 'one' ? years[chosen[active2]] === season : sides2.every((side) => years[chosen[side]] === season);
    pressed(night, Boolean(display2.night));

    for (const mode of ['one', 'side', 'curtain']) pressed(button(`city-${mode}`), layout2 === mode);
    for (const side of sides2) {
      const tab = button(`city-${side}`);
      tab.hidden = layout2 === 'one' && side !== active2;
      pressed(tab, side === active2);
      const caption = tab.querySelector('span');
      const number = tab.querySelector('strong');
      if (caption) caption.textContent = layout2 === 'one' ? 'Год' : side === 'a' ? 'Слева' : 'Справа';
      const index = side === active2 ? target2 : chosen[side];
      if (number) number.textContent = String(years[index]);
      setLabel(
        tab,
        (layout2 === 'one' ? 'Выбрать дату' : side === 'a' ? 'Год слева' : 'Год справа') +
          ' · ' +
          years[index]
      );
    }
    slider(input('city-year'), target2);
    button('city-prev').disabled = target2 <= 0;
    button('city-next').disabled = target2 >= latest;
    const [, title, note] = chapter(years[target2]);
    element('city-era').textContent = title;
    setLabel(button('city-dates'), `Ключевые даты · ${title}. ${note}`);
  }
  function panelPose(display2, renderer2) {
    const { view, layout: layout2, split: split2 } = display2;
    const needle = button('city-north').querySelector('svg');
    if (needle) needle.style.transform = `rotate(${-view.heading}deg)`;
    const orbit = view.mode === 'map',
      flight = view.mode === 'fly';
    pressed(button('city-plan'), orbit && view.tilt === 90);
    for (const mode of movementButtons) pressed(button(`city-${mode}`), view.mode === mode);
    element('city-stick').hidden = orbit;
    const higher = button('city-in'),
      lower = button('city-out');
    const altitude = element('city-altitude');
    if (altitude.hidden === flight) {
      altitude.hidden = !flight;
      higher.replaceChildren(icon(flight ? 'altitude' : 'add'));
      lower.replaceChildren(icon(flight ? 'altitude' : 'less'));
      setLabel(higher, flight ? 'Подняться (+ или Page Up)' : 'Приблизить карту');
      setLabel(lower, flight ? 'Снизиться (− или Page Down)' : 'Отдалить карту');
    }
    if (flight) {
      const height = `${Math.round(view.distance)} м`;
      if (altitude.textContent !== height) altitude.textContent = height;
    }
    higher.disabled = flight ? view.distance >= maxAltitude : !orbit || view.distance <= 18;
    lower.disabled = flight ? view.distance <= minAltitude : orbit && view.distance >= 7200;
    const metric = element('city-metre');
    metric.hidden = !orbit;
    if (orbit) {
      const metres =
        (renderer2.frame(display2).vertical * 2 * view.distance) / Math.max(1, renderer2.canvas.clientHeight);
      const power = 10 ** Math.floor(Math.log10(metres * 90));
      const length = power * ([5, 2, 1].find((f) => f * power <= 90 * metres) ?? 1);
      metric.style.width = `${length / metres}px`;
      metric.textContent = length >= 1e3 ? `${num(length / 1e3)} км` : `${num(length)} м`;
    }
    const seam = element('city-seam');
    seam.hidden = layout2 === 'one';
    seam.tabIndex = layout2 === 'curtain' ? 0 : -1;
    seam.setAttribute('aria-hidden', String(layout2 !== 'curtain'));
    seam.setAttribute('aria-valuenow', String(Math.round(split2)));
    seam.setAttribute('aria-valuetext', `${Math.round(split2)}% слева`);
    seam.style.setProperty('--divide', `${layout2 === 'side' ? 50 : split2}%`);
  }
  var landmarks = [
    ['uspensky', 'Успенский собор'],
    ['elijah', 'Илья Пророк'],
    ['transfiguration', 'Спасский монастырь'],
    ['volkov-modern', 'Театр Волкова'],
    ['strelka', 'Стрелка'],
    ['river-clock', 'Речной вокзал'],
    ['vlas', 'Власьевская башня'],
    ['bogoyavlensky', 'Богоявленский мост'],
    ['nativity', 'Рождественская церковь'],
    ['kazan', 'Казанский монастырь'],
    ['usp-19', 'Успенский собор'],
    ['usp-17', 'Успенский собор'],
    ['usp-16', 'Успенский собор'],
    ['usp-13', 'Успенский собор'],
    ['spas-19', 'Спасский монастырь'],
    ['spas-17', 'Спасский монастырь'],
    ['spas-16', 'Спасский монастырь'],
    ['spas-13', 'Спасский монастырь'],
    ['volkov', 'Театр Волкова'],
    ['american', 'Американский мост'],
    ['tram-bridge', 'Американский мост'],
    ['truss', 'Американский мост'],
    ['tikhon', 'Ильинско-Тихоновская церковь'],
    ['frol-wood', 'Фроловский мост'],
    ['volga', 'Волжская башня'],
    ['rubleny', 'Никола Рубленый'],
    ['gazebo', 'Беседка'],
    ['michael', 'Михаил Архангел'],
    ['epiphany', 'Богоявленская церковь'],
  ];
  // The toolbars shrink independently of the map when a phone is rotated.
  // Test the whole button (36 px high, 15 px above its anchor) against them.
  function houseMarkerFits(root, x, y, half) {
    const bounds = root.getBoundingClientRect();
    const cx = bounds.left + x;
    const bottom = bounds.top + y;
    const top = bottom - 51;
    if (top < bounds.top || bottom > bounds.bottom) return false;
    for (const panel of root.parentElement.querySelectorAll('.city-navigation, .city-tools, .city-time')) {
      const box = panel.getBoundingClientRect();
      if (cx + half > box.left && cx - half < box.right && bottom > box.top && top < box.bottom) return false;
    }
    return true;
  }
  function pins(display2, world2, renderer2, open) {
    const root = element('city-pins');
    const { layout: layout2, view, active: active2, split: split2 } = display2;
    const landmarksVisible = view.tilt >= 24 && view.distance >= 225;
    const nearHouse = view.distance < 540 && renderer2.epochs.some(e => years[e.index] === destruction);
    if (root.hidden || view.mode !== 'map' || (!landmarksVisible && !nearHouse)) {
      root.replaceChildren();
      return;
    }
    const frame = renderer2.frame(display2);
    const w = renderer2.canvas.clientWidth,
      h = renderer2.canvas.clientHeight;
    const toolbarRight = button('city-names').getBoundingClientRect().right;
    const limit = w < 600 ? 3 : 6;
    const visible2 = [];
    for (const [panel, epoch2] of renderer2.epochs.entries()) {
      const year = years[epoch2.index],
        p = epoch2.positions;
      const side = layout2 === 'one' ? active2 : panel === 0 ? 'a' : 'b';
      const cut = layout2 === 'side' ? w / 2 : (w * split2) / 100;
      const left = panel === 1 ? cut : 0,
        right = panel === 0 && layout2 !== 'one' ? cut : w;
      // In 1238 there is no position buffer entry. Anchor the story at ground
      // level in this epoch, clipped to its own viewport (including the seam).
      if (nearHouse && year === destruction && !visible2.some(pin => pin.history)) {
        const at = project(frame, ...houseCentre, epoch2.surface.level(...houseCentre));
        const x = layout2 === 'side' ? left + at.x * w / 2 : at.x * w;
        const y = at.y * h;
        const half = 48;
        const margin = layout2 === 'curtain' ? 16 : 6;
        if (at.depth > frame.near && x - half >= left + margin && x + half <= right - margin &&
            houseMarkerFits(root, x, y, half)) {
          visible2.push({
            id: strelkaHouse, history: true, selected: false, index: epoch2.index,
            side, title: 'Место дома', x, y, half,
          });
        }
      }
      if (!landmarksVisible) continue;
      const selected = variantAt(display2.selected, epoch2.index);
      const entries = landmarks.map(([key, title]) => [edition.sites[key]?.row, title]);
      if (view.distance < 540) {
        const nearby = epoch2.quarter.has(corner) ? [...volkovRows, ...parcelRows] : volkovRows;
        for (const id of nearby) {
          const phase = localPhase(id, year);
          if (phase) entries.push([id, phase.title]);
        }
        if (standing(year)) entries.push([strelkaHouse, 'Дом с погребом']);
        entries.push([parishRow, 'Власьевский приход']);
      }
      for (const { id, key } of walls.sites.values()) {
        if (key === 'nativity-virgin' || key === 'yaroslav-wise') entries.push([id, squareTitle(year)]);
      }
      if (selected) {
        const full = localView(selected, epoch2.index)?.title ?? entries.find(([id]) => id === selected)?.[1] ?? parcelNote(place(selected)[0],year)?.title ?? label(place(selected));
        entries.unshift([selected, full.length > 27 ? `${full.slice(0, 26)}…` : full]);
      }
      for (const [id, title] of entries) {
        if (!id) continue;
        const row = place(id);
        if (year < row[1] || year >= row[2]) continue;
        const i = id * 16;
        if (epoch2.summer && (year < p[i+11] || year >= p[i+15])) continue;
        const top = (sceneForm(world2, epoch2, id, row[0])?.top ?? 0) * p[i + 6];
        const anchor = epoch2.quarter.get(id)?.phase.anchor;
        const at = project(frame, anchor?.[0] ?? p[i], anchor?.[1] ?? p[i + 1], p[i + 2] + top);
        if (at.depth < 60) continue;
        const x = at.x * (layout2 === 'side' ? w * 0.5 : w) + (layout2 === 'side' ? left : 0);
        const y = at.y * h;
        const half = title.length * 3.9 + 15;
        if (
          x - half < left + 10 ||
          x + half > Math.min(w - 76, right - 10) ||
          y < (x - half < toolbarRight + 10 ? 128 : 68) ||
          y > h - (w < 616 ? 157 : 115)
        )
          continue;
        if (visible2.some((a) => Math.abs(a.x - x) < half + a.half + 15 && Math.abs(a.y - y) < 69)) continue;
        visible2.push({
          id,
          selected: id === selected,
          index: epoch2.index,
          side,
          title,
          x,
          y,
          half,
        });
        if (visible2.filter((pin2) => pin2.side === side).length >= limit / (layout2 === 'one' ? 1 : 2))
          break;
      }
    }
    const existing = new Map(Array.from(root.querySelectorAll('button'), (b) => [b.dataset.pin, b]));
    for (const { id, selected, index, side, title, x, y, history } of visible2) {
      const key = history ? 'house-marker' : `${side}-${id}`;
      const node = existing.get(key) ?? make('button', title);
      if (history) node.id = key;
      if (node.textContent !== title) node.textContent = title;
      node.dataset.pin = key;
      node.dataset.row = String(id);
      node.style.left = `${Math.round(x)}px`;
      node.style.top = `${Math.round(y)}px`;
      node.setAttribute('aria-current', String(selected));
      setLabel(node, history ? 'Место дома с погребом, 1238 год. Открыть историю' : `${title} · ${years[index]}`);
      node.onclick = () => open(id, index, side);
      if (!node.isConnected) root.append(node);
      existing.delete(key);
    }
    for (const node of existing.values()) node.remove();
  }

  // city-gpu
  var Pipeline = class {
    constructor(gl, vertex, fragment, pending) {
      this.gl = gl;
      const program = gl.createProgram();
      requireData(program);
      this.program = program;
      try {
        for (const [type, body] of [
          [gl.VERTEX_SHADER, vertex],
          [gl.FRAGMENT_SHADER, fragment],
        ]) {
          const shader = gl.createShader(type);
          requireData(shader);
          try {
            gl.shaderSource(shader, body);
            gl.compileShader(shader);
            gl.attachShader(program, shader);
          } finally {
            gl.deleteShader(shader);
          }
        }
        gl.linkProgram(program);
        if (pending) pending.push(this);
        else this.verify();
      } catch (error) {
        gl.deleteProgram(program);
        throw error;
      }
    }
    gl;
    locations = /* @__PURE__ */ new Map();
    program;
    verify() {
      // Link success implies both stages compiled. Only diagnostics need
      // synchronous reads for the individual shaders.
      const { gl, program } = this;
      if (gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      const errors = (gl.getAttachedShaders(program) ?? [])
        .filter((shader) => !gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        .map((shader) => gl.getShaderInfoLog(shader));
      throw new Error(errors.join('\n') || gl.getProgramInfoLog(program) || 'Pipeline');
    }
    at(name) {
      if (!this.locations.has(name)) this.locations.set(name, this.gl.getUniformLocation(this.program, name));
      return this.locations.get(name) ?? null;
    }
    use(frame, pivot, span) {
      const gl = this.gl;
      gl.useProgram(this.program);
      gl.uniform3fv(this.at('eye'), frame.eye);
      gl.uniform3fv(this.at('rightAxis'), frame.right);
      gl.uniform3fv(this.at('upAxis'), frame.up);
      gl.uniform3fv(this.at('forwardAxis'), frame.forward);
      gl.uniform3fv(this.at('pivot'), pivot);
      gl.uniform1f(this.at('span'), span);
      const { horizontal, vertical, near, far } = frame;
      gl.uniform4f(
        this.at('lens'),
        horizontal,
        vertical,
        (far + near) / (far - near),
        (-2 * far * near) / (far - near)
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
      // The angle has been expanded into sine and cosine. Reuse its texel
      // to mark the monuments with architectural lighting.
      gpu[i + 3] = 0;
      if (active2 && year === season && i / 16 <= edition.city.count) {
        const row = place(i / 16);
        gpu[i + 3] = Number(row[6] === 'site');
      }
      gpu[i + 11] = active2 ? Math.cos(rows[i + 3]) : 2;
      gpu[i + 15] = Math.sin(rows[i + 3]);
      for (let j = 0; j < 3; j++) {
        gpu[i + 8 + j] = Math.sqrt(rows[i + 8 + j]);
        gpu[i + 12 + j] = Math.sqrt(rows[i + 12 + j]);
      }
    }
    // Row zero represents terrain fixtures, already in world space.
    gpu.set([0,0,0,0,1,1,1,0,1,1,1,1,1,1,1,0]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 1024, rows.length / 4096, 0, gl.RGBA, gl.FLOAT, gpu);
    return t;
  }
  function paint2(gl, bitmap) {
    const t = texture(gl, true);
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      return t;
    } catch (error) {
      gl.deleteTexture(t);
      throw error;
    }
  }
  var Target = class {
    constructor(gl, size, shadow) {
      this.gl = gl;
      this.size = size;
      const buffer = gl.createFramebuffer();
      requireData(buffer);
      this.buffer = buffer;
      try {
        gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
        this.attach(gl, size, shadow);
      } catch (error) {
        this.dispose();
        throw error;
      } finally {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
    }
    attach(gl, size, shadow) {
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
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.depth, 0);
      if (shadow) {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
        gl.drawBuffers([gl.NONE]);
        gl.readBuffer(gl.NONE);
      } else {
        this.color = texture(gl);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.color, 0);
      }
      requireData(gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE);
    }
    gl;
    size;
    buffer;
    depth;
    color;
    dispose() {
      if (this.depth) this.gl.deleteTexture(this.depth);
      if (this.color) this.gl.deleteTexture(this.color);
      this.gl.deleteFramebuffer(this.buffer);
    }
  };
  function weld(vertices, instanced) {
    const words = instanced ? 4 : 5;
    const source = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length);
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
      for (let j = 0; j < words; j++) hash = Math.imul(hash ^ source[offset + j], 2654435761);
      let slot = (hash ^ (hash >>> 16)) & (capacity - 1);
      while (slots[slot]) {
        const start2 = (slots[slot] - 1) * words;
        let j = 0;
        while (j < words && compact[start2 + j] === source[offset + j]) j++;
        if (j === words) break;
        slot = (slot + 1) & (capacity - 1);
      }
      if (!slots[slot]) {
        for (let j = 0; j < words; j++) compact[size * words + j] = source[offset + j];
        slots[slot] = ++size;
      }
      indices[i] = slots[slot] - 1;
    }
    const packed = compact.subarray(0, size * words);
    return { packed, indices, bytes: packed.byteLength + indices.byteLength, facades: vertices.facades };
  }
  var Batch = class {
    constructor(gl, vertices, instances2) {
      this.gl = gl;
      const stride = instances2 ? 16 : 20;
      const { packed, indices, bytes } =
        vertices instanceof Float32Array ? weld(vertices, Boolean(instances2)) : vertices;
      this.count = indices.length;
      this.facades = vertices.facades;
      const vao = gl.createVertexArray(),
        buffer = gl.createBuffer();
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
  // One epoch-owned buffer for the reservoir of small site fixtures.
  // Culling stays per piece in both passes. A change of year releases
  // exactly the same resource when staging succeeds or rolls back.
  class SceneryBatch {
    constructor(gl, pieces) {
      this.gl=gl;
      const vertices = new Float32Array(pieces.reduce((n,p)=>n+p.data.length/4,0)*5);
      const words=new Uint32Array(vertices.buffer);
      this.ranges=[];
      let cursor=0;
      for(const {data,x,y,z,radius} of pieces){
        const source=new Uint32Array(data.buffer,data.byteOffset,data.length);
        this.ranges.push({start:cursor/5,count:data.length/4,x,y,z,radius});
        for(let i=0;i<source.length;i+=4){
          words[cursor++]=source[i];
          words[cursor++]=source[i+1];
          words[cursor++]=source[i+2];
          words[cursor++]=source[i+3];
          cursor++;
        }
      }
      this.batch=new Batch(gl,vertices);
    }
    draw(frame,shadow) {
      const {gl,batch}=this;
      const bytes=batch.indexType===gl.UNSIGNED_SHORT?2:4;
      gl.bindVertexArray(batch.vao);
      for(const {x,y,z,radius,count,start} of this.ranges){
        if(shadow) {
          const extent=1.42*shadow.span+radius+90;
          if(Math.abs(x-shadow.pivot[0])>extent||Math.abs(y-shadow.pivot[1])>extent)continue;
        }else if(!Number.isFinite(depth(frame,x,y,z,radius)))continue;
        gl.drawElements(gl.TRIANGLES,count,batch.indexType,bytes*start);
      }
      gl.bindVertexArray(null);
    }
    dispose(){this.batch.dispose();}
  }
  function coordinates(length, centre2, altitude, density) {
    const axis = [];
    const start2 = Math.min(length - 1, Math.max(0, Math.round(centre2)));
    const step = (p) => Math.max(1, Math.floor(Math.max(altitude * 0.43, Math.abs(p - start2)) / density));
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
        forward.map((n, k) => n * vertical + sign * up[k]),
      ]),
    ];
    const tests = planes.map(([nx, ny, nz]) => ({
      nx,
      ny,
      bias:
        (nx * (meta.origin[0] - eye[0]) +
          ny * (meta.origin[1] - eye[1]) +
          nz * ((nz > 0 ? 300 : 0) - eye[2])) /
        meta.cell,
    }));
    return (y0, y1) => {
      let left = 0,
        right2 = meta.grid[0] - 1;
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
      const xs = coordinates(meta.grid[0], (x - meta.origin[0]) / meta.cell, distance / meta.cell, density);
      const ys = coordinates(meta.grid[1], (y - meta.origin[1]) / meta.cell, distance / meta.cell, density);
      this.count = (ys.length - 1) * (xs.length * 2 + 2);
      const points = new Uint16Array(this.count * 2);
      let n = 0;
      const visible2 = limits(frame, meta);
      for (let i = 1; i < ys.length; i++) {
        const interval = visible2(ys[i - 1], ys[i]);
        if (!interval) continue;
        let a = 0,
          b = xs.length - 1;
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

  // city-batches
  function depth(frame, x, y, z, radius) {
    const dx = x - frame.eye[0],
      dy = y - frame.eye[1],
      dz = z - frame.eye[2];
    const { right, up, forward, horizontal, vertical } = frame;
    const d = dx * forward[0] + dy * forward[1] + dz * forward[2];
    if (
      d + radius < frame.near ||
      Math.abs(dx * right[0] + dy * right[1]) > d * horizontal + radius * (1 + horizontal) ||
      Math.abs(dx * up[0] + dy * up[1] + dz * up[2]) > d * vertical + radius * (1 + vertical)
    )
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
        if (coarse) this.overview.set(key, new Batch(gl, coarse.data, this.instances));
      }
      for (const [tile, rows] of world2.tiles) {
        const name = `city3d-tile-${tile}.bin`;
        this.streets.push({
          rows,
          batch: new Batch(gl, joinForms(world2.forms, rows)),
          name,
        });
      }
    }
    world;
    redraw;
    notice;
    instances;
    base = /* @__PURE__ */ new Map();
    overview = /* @__PURE__ */ new Map();
    bare = new Map();
    streets = [];
    facades = new Map();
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
          const batch = new Batch(this.gl, data, key.startsWith('mesh-') ? this.instances : void 0);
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
      this.queue = keys.filter((k) => !this.detailed.has(k) && !this.blocked.has(k) && !this.running.has(k));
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
        void this.world
          .detail(key, signal)
          .then((data) => {
            if (signal.aborted || !this.priorities.has(key)) return;
            requireData(data.byteLength <= memory);
            const mesh = weld(data, key.startsWith('mesh-'));
            requireData(mesh.bytes <= memory);
            this.costs.set(key, mesh.bytes);
            this.staged.set(key, mesh);
          })
          .catch(() => {
            if (!signal.aborted) this.blocked.add(key);
          })
          .finally(() => {
            this.running.delete(key);
            if (!signal.aborted || this.priorities.has(key)) this.redraw();
            this.drain();
          });
      }
    }
    // Collect visible instances on the CPU. Identical meshes, including groups
    // of thousands of trees, are sent in one draw per level of detail.
    list(epoch2, frame, height, shadow, moving2 = false) {
      const { positions } = epoch2,
        year = years[epoch2.index];
      const ids = new Float32Array(epoch2.park?.count ?? this.world.count);
      let n = 0;
      const objects = [];
      const focal = height / (frame.vertical * 2);
      const street = moving2 && frame.eye[2] < 110;
      const distant = (key, row) => {
        if (!moving2) return false;
        const [x,y] = frame.eye;
        const nearby = closeToFence(key,x,y,54);
        if (nearby !== undefined) return !nearby;
        // Reserve extra approach distance for long facades. Smaller
        // buildings use the same moving threshold as the walk.
        const radius = epoch2.summer?.get(key)?.radius ?? 0;
        const limit = Math.max(54, Math.min(76, radius + 20));
        return Math.hypot(x-positions[16*row],y-positions[16*row+1])>limit;
      };
      const distance = (row, radius) => {
        const i = row * 16;
        if (year < positions[i + 11] || year >= positions[i + 15]) return Infinity;
        const x = positions[i],
          y = positions[i + 1],
          z = positions[i + 2];
        if (shadow) {
          const extent = 1.42 * shadow.span + radius + 90;
          return Math.abs(x - shadow.pivot[0]) < extent && Math.abs(y - shadow.pivot[1]) < extent
            ? shadow.span
            : Infinity;
        }
        return depth(frame, x, y, z, radius);
      };
      // One batch per dated model, shared by colour, depth and picking passes.
      for (const { phase, radius } of epoch2.quarter.values()) {
        if (!Number.isFinite(distance(phase.row, radius))) continue;
        const i = phase.row * 16;
        const far = Math.hypot(frame.eye[0] - positions[i], frame.eye[1] - positions[i + 1],
          frame.eye[2] - positions[i + 2]) > 380 + radius;
        const key = phase.model ? phase.model(far) : phase;
        if (!this.facades.has(key)) {
          this.facades.set(key, new Batch(this.gl, key.data ?? phase.build()));
        }
        objects.push({ batch: this.facades.get(key) });
      }
      const square = epoch2.square;
      if (square?.hasDetails && (shadow
        ? Math.hypot(shadow.pivot[0]+380, shadow.pivot[1]-130) < 1.42*shadow.span+150
        : Number.isFinite(depth(frame, -380, 130, 20, 150)))) {
        if (!square.batch) square.batch = new Batch(this.gl, squareMesh(square, epoch2.surface.level));
        objects.push({ batch: square.batch });
      }
      const court = epoch2.court;
      if (court && (shadow
        ? Math.hypot(shadow.pivot[0]+75, shadow.pivot[1]-631) < 1.42*shadow.span+211
        : Number.isFinite(depth(frame, -75, 631, 23, 121)))) {
        if (!court.stand) court.stand = new Batch(this.gl, gardenMesh(court, epoch2.surface.level, false));
        objects.push({ batch: court.stand });
        if (Math.hypot(frame.eye[0] + 75, frame.eye[1] - 631, frame.eye[2] - 17) < 310) {
          if (!court.detail) court.detail = new Batch(this.gl, gardenMesh(court, epoch2.surface.level, true));
          objects.push({ batch: court.detail });
        }
      }
      for (const part of this.streets) {
        let best = Infinity;
        for (const row of part.rows) {
          const form2 = this.world.forms.get(place(row)[0]);
          best = Math.min(best, distance(row, form2?.radius ?? 100));
        }
        if (!Number.isFinite(best) || (street && best > 1400)) continue;
        const detail =
          !shadow && best < focal * (moving2 ? 0.36 : 1.1)
            // One survey tile restores a whole block of windows. Score
            // it against a group of facades, not a single small house.
            ? this.ask(part.name, (focal * 111) / best)
            : void 0;
        const batch = detail || part.batch;
        let offset = 0;
        // The shell and the streamed tile can contain both facades. Preserve
        // all intervening indices, including for comparison and picking.
        if ((year >= 2020 || epoch2.summer || datedBelfry(year) || epoch2.wartime.size || epoch2.quarter.has(bakery) || epoch2.quarter.has(18933)) && batch.facades) {
          for (const { id, start, end } of batch.facades) {
            // The dated pair was drawn above. Skip the same interval on
            // both the coarse shell and the streamed, welded survey tile.
            if ((id === bakery || marketSet.has(id)) && epoch2.quarter.has(id)) {
              if (start > offset) objects.push({ batch, start: offset, length: start - offset });
              offset = end;
              continue;
            }
            const model = place(id)[0];
            const local = epoch2.models?.get(model);
            const replacement = epoch2.wartime.get(id);
            if (!(replacement || local || (year >= 2020 && (id === plazaRow || id === sobinovaRow)))) continue;
            // Never put a replaced survey house back into a visible tile
            // merely because its new bounds have just left the frustum.
            const visible = Number.isFinite(distance(id, replacement?.radius ?? local?.radius ?? (id === plazaRow ? 42 : 17)));
            if (!replacement && !local && !visible) continue;
            if (start > offset) objects.push({ batch, start: offset, length: start - offset });
            offset = end;
            if (!visible) continue;
            const festive = id === sobinovaRow && Boolean(epoch2.december);
            const far = local?.distant && distant(model, id);
            const key = replacement?.phase ?? (local ? (local.variant ?? model) + (far ? '/far' : '') : festive ? 'sobinova-winter' : id);
            if (!this.facades.has(key)) {
              const mesh = replacement ? replacement.phase.build()
                : local ? joinForms(epoch2.models, [id], far) : id === plazaRow ? plazaMesh(id) : sobinovaMesh(id, festive);
              this.facades.set(key, new Batch(this.gl, mesh));
            }
            objects.push({ batch: this.facades.get(key) });
          }
        }
        if (offset < batch.count) objects.push({ batch, start: offset, length: batch.count - offset });
      }
      for (const group of epoch2.park?.groups ?? this.world.groups) {
        const { key, form: form2, plant } = group;
        const rows = group.wall ? epoch2.fortifications.rows.get(key) : group.rows;
        if (!rows?.length) continue;
        if (epoch2.forest && species.has(key)) continue;
        const dormant = epoch2.december && shedsLeaves(key);
        if (dormant && !this.bare.has(key)) {
          this.bare.set(
            key,
            [false, true].map(
              (coarse) => new Batch(this.gl, branches(epoch2.december, form2.top, coarse), this.instances)
            )
          );
        }
        const local = epoch2.models?.get(key) ??
          (year >= 1711 ? this.world.shelters.get(key) : undefined);
        // A custom footprint may still use the unchanged cathedral shell.
        // Each 1911 replacement has a unique, verified placement.
        const custom = local && local.data !== form2.data;
        const far = custom && group.rows.length === 1 && distant(key, group.rows[0]);
        const coarse = far && local.distant;
        const family = (local?.variant ?? key) + (coarse ? '/far' : '');
        if (custom && !this.facades.has(family)) {
          this.facades.set(family, new Batch(this.gl, coarse || local.data, this.instances));
        }
        const base = custom ? this.facades.get(family) : dormant ? this.bare.get(key)[0] : this.base.get(key);
        const overview = custom ? void 0 : dormant ? this.bare.get(key)[1] : this.overview.get(key);
        if (!base) continue;
        const high = [];
        const medium = [];
        let detail;
        const first = n;
        const name = `mesh-${key}.bin`;
        const important = Object.hasOwn(edition.sites, key);
        const dwelling = key === 'merchant' || key === 'gable' || key === 'sloboda';
        for (const row of rows) {
          if (epoch2.quarter.has(row) && (row === corner || marketSet.has(row))) continue;
          const p = row * 16;
          const radius = (local ?? form2).radius * Math.max(positions[p + 4], positions[p + 5], positions[p + 6]);
          const d = distance(row, radius);
          if (!Number.isFinite(d)) continue;
          if (street && !important && d > (plant ? 780 : 1150)) continue;
          const pixels = (focal * radius) / d;
          if (pixels < (moving2 ? (plant ? 2.4 : 1.7) : 0.7)) continue;
          if (
            !shadow &&
            !group.wall && !group.bespoke && !dormant && !local?.complete &&
            (important ? pixels > 45 : plant ? d < 29 && high.length < 4 :
              dwelling ? pixels >= 16 && d < 580 : pixels > 90 && d < 105)
          ) {
            detail = this.ask(name, important ? pixels * 3 : plant ? 30 / d : dwelling ? pixels * 3.8 : pixels * 0.14);
            if (detail && !moving2) {
              high.push(row);
              continue;
            }
          }
          if (overview && pixels > (group.wall ? 46 : dormant ? 52 : plant ? 18 : important ? 12 : 9) * (moving2 ? 2 : 1))
            medium.push(row);
          else ids[n++] = row;
        }
        if (n > first && moving2 && local?.sections) {
          requireData(n === first + 1 && local.distant);
          for (const { start, length, far: reduced } of sectionRuns(local.sections,frame.eye[0],frame.eye[1])) {
            const id = reduced ? key + '/far' : key;
            if (!this.facades.has(id))
              this.facades.set(id,new Batch(this.gl, reduced ? local.distant : local.data, this.instances));
            objects.push({ batch:this.facades.get(id), first, count:1, start, length });
          }
        } else if (n > first) objects.push({ batch: overview ?? base, first, count: n - first });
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
        // Reuse the instance interval on both sides of the detail swap.
        if (local?.addition && n > first) {
          const reduced = far && local.addition.distant;
          const ornament = key + (reduced ? '/1911-far' : '/1911');
          if (!this.facades.has(ornament))
            this.facades.set(ornament, new Batch(this.gl, reduced || local.addition.data, this.instances));
          objects.push({ batch: this.facades.get(ornament), first, count: n - first });
        }
      }
      return { objects, ids: ids.subarray(0, n) };
    }
    draw({ objects, ids }) {
      const gl = this.gl;
      gl.bindBuffer(gl.ARRAY_BUFFER, this.instances);
      gl.bufferData(gl.ARRAY_BUFFER, ids, gl.STREAM_DRAW);
      for (const { batch, first, count, start = 0, length = batch.count } of objects) {
        gl.bindVertexArray(batch.vao);
        const stride = batch.indexType === gl.UNSIGNED_SHORT ? 2 : 4;
        if (count) {
          gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 4, first * 4);
          gl.drawElementsInstanced(gl.TRIANGLES, length, batch.indexType, start * stride, count);
        } else gl.drawElements(gl.TRIANGLES, length, batch.indexType, start * stride);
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
      for (const batch of this.facades.values()) batch.dispose();
      for (const batch of this.base.values()) batch.dispose();
      for (const batch of this.overview.values()) batch.dispose();
      for (const pair of this.bare.values()) for (const batch of pair) batch.dispose();
      for (const batch of this.detailed.values()) batch.dispose();
      this.gl.deleteBuffer(this.instances);
    }
  };

  // City shaders
  var header =
    '#version 300 es\nprecision highp float;\nprecision highp int;\nprecision highp sampler2D;\nprecision highp sampler2DShadow;\n';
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
    return fragment.replace('#version 300 es\n', '#version 300 es\n#define NAVIGATION\n');
  }
  var air = `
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
`;
  var shadowLight = `
uniform sampler2DShadow shade;
float illumination(vec3 p,float cosine){
	vec3 q=shadowClip(p)*.5+.5;
	float edge=max(abs(q.x-.5),abs(q.y-.5));
	if(edge>.5 || q.z>=1. || q.z<=0.) return 1.;
	q.z-=.00030+.00048*(1.-cosine);
	return mix(texture(shade,q),1.,smoothstep(.41,.5,edge));
}
`;
  var lighting =
    shadowLight +
    `vec3 normalOf(vec3 p){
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
		air=mix(air,december?vec3(.158,.201,.263):vec3(.997,.975,.921),smoothstep(.48,.8,wisps)*smoothstep(.005,.15,d.z)*.76);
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
out float reliefHeight;
#ifdef HISTORICAL_FINISH
uniform bool sobornaya;
out vec4 bankNormal;
#endif
void main(){
	float h=texelFetch(elevation,ivec2(node),0).r;
    reliefHeight=h;
	uv=node/(vec2(textureSize(elevation,0))-1.);
	world=vec3(grid.xy+node*grid.z,max(0.,h));
#ifdef HISTORICAL_FINISH
    // Match the shared vertex normals of the walk (riverbanks.ts).
    // Blend over the two southern slopes and the upper Volga terrace.
    // Keep the waterline and the cut under the bridge unsmoothed.
    bankNormal=vec4(0.);
    if(sobornaya && h>.65 && world.x>414. && world.x<955. && world.y> -474. && world.y< -23.){
      ivec2 k=ivec2(node);
      float dx=texelFetch(elevation,k-ivec2(1,0),0).r-texelFetch(elevation,k+ivec2(1,0),0).r;
      float dy=texelFetch(elevation,k-ivec2(0,1),0).r-texelFetch(elevation,k+ivec2(0,1),0).r;
      vec2 margin=min(world.xy-vec2(414.,-474.),vec2(955.,-23.)-world.xy);
      float terrace=smoothstep(624.,640.,world.x)*smoothstep(5.,12.,h);
      float banks=max(smoothstep(744.,768.,world.x),smoothstep(224.,254.,-world.y));
      float weight=max(terrace,banks*smoothstep(.65,3.,h))*smoothstep(0.,18.,min(margin.x,margin.y));
      bankNormal=vec4(normalize(vec3(dx,dy,2.*grid.z))*weight,weight);
    }
#endif
	gl_Position=project(world);
}
`;
  var landFragment = `${header + lens + air + lighting + winterLighting}
#ifdef HISTORICAL_FINISH
${materialGLSL + lightGLSL + streetGLSL + groundGLSL + marketGLSL(true)}
uniform bool kazanskaya;
uniform vec3 pavingRGB;
uniform bool sobornaya;
in vec4 bankNormal;
${channelGLSL}
#endif
in float reliefHeight;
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
#ifdef HISTORICAL_FINISH
    if(bankNormal.w>0.)n=normalize(n*(1.-bankNormal.w)+bankNormal.xyz);
#endif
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
    float shoreline=smoothstep(-.16,.13,z);
    float deep=smoothstep(.02,5.,-z);
#ifdef HISTORICAL_FINISH
    if(sobornaya&&world.x>150.&&world.x<1700.&&world.y<275.&&world.y> -1190.){
      z=reliefHeight;
      float aa=clamp(.5*fwidth(z),.0025,.052);
      shoreline=smoothstep(-aa,aa,z);
      deep=.67;
      if(z<2.4){
        vec3 bands=vec3(noiseAt(world.xy*.27),noiseAt(world.xy*1.41),noiseAt(world.xy*7.31))-.5;
        paint=exposedBank(paint,world.xy,z,length(n.xy)/max(.2,n.z),bands);
      }
    }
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
    if(sobornaya && z>.13){
      vec4 field=squareSample(world.xy);
      if(field.a>0. && (world.x<620.||world.x>796.||world.y< -370.||world.y> -210.))road*=1.-squareWeight(field);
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
    if(kazanskaya && world.x> -250. && world.x<65. && world.y> -340. && world.y<20.){
      vec2 p=world.xy;
      vec3 mid=vec3(noiseAt(p*.62),noiseAt(p*.33),noiseAt(p*.46+7.))-.5;
      marketPaving(p,dist,mid,vec3(noiseAt(p*3.4)-.5),paint,n);
      c=max(0.,dot(n,sun));
    }
    if(nocturne){
      vec3 ground=afterDark(world,n,paint,shadow,0);
      vec3 water=vec3(.033,.074,.105)+.019*noiseAt(world.xy*.015);
      color=vec4(mix(water,ground,shoreline),1.);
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
		vec3 water=mix(vec3(.34,.536,.54),vec3(.21,.41,.47),deep);
		color=vec4(mist(mix(water,ground,shoreline),world),1.);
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
	vec3 depth=mix(vec3(.34,.536,.54),vec3(.14,.343,.412),deep);
	vec3 river=mix(depth,sky(reflect(-viewDir,ripple)),fresnel)+vec3(1.,.86,.68)*shine*.5+waves*.42;
#ifdef HISTORICAL_FINISH
    if(sobornaya&&world.x>150.&&world.x<1700.&&world.y<275.&&world.y> -1190.)
      river=mix(river,vec3(.216,.337,.387),.46);
#endif
	river*=.72+.28*shadow;
	vec3 rgb=mix(river,land,shoreline);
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
	if(kind==1&&origin.w<0.) return vec3(0.,0.,-100000.);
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
  if(int(row)==${plazaRow}&&(int(paint.w)&64)!=0) landmark=-1;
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
`;
  var objectFragment = `${header + lens + air + lighting + winterLighting + sobinovaFinish + plazaFinish + glazeGLSL}
uniform bool picking;
uniform int selected;
#ifdef HISTORICAL_FINISH
${materialGLSL + lightGLSL}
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
  if(kind==15 && number==${edition.sites.flame.row}){
    color=vec4(mist(tint*vec3(1.42,1.19,1.05),world),1.);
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
    if(number==0 && all(lessThan(sportsFrame(world.xy),vec2(81.,46.)))){
      float beam=floodlights(world.xy);
      vec3 light=mix(vec3(.318,.383,.481),vec3(1.,1.04,1.1),min(1.,1.29*beam));
      rgb=tint*light*(.68+.26*max(0.,n.z)+.118*lit);
      if(kind==5)rgb=tint.r>.88?vec3(1.42,1.5,1.54):vec3(.66,.407,.193)*(.77+.21*n.x);
    }
    if(number==${edition.sites.nevsky.row}||number==${edition.sites.sretenie.row})
      rgb=brickLighting(rgb,world,local,n,tint,kind,lit,number==${edition.sites.nevsky.row});
    if(number==${sobinovaRow})rgb=parishFinish(rgb,local,n,v,kind);
    if(number==${edition.sites.elijah.row}){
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
	}else if(kind==${atlasGlaze} && number==${bakery}){
		base=glazedFacing(world,base,dot(n,v),pow(shine,65.)*lit);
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

  // city-renderer
  function pane(width, layout2, split2, i) {
    const cut = layout2 === 'one' ? width : Math.round(width * (layout2 === 'side' ? 0.5 : split2 / 100));
    const start2 = i === 0 ? 0 : cut,
      end = i === 0 ? cut : width;
    if (layout2 === 'side') return { left: start2, width: end - start2, start: start2, end };
    return { left: 0, width, start: start2, end };
  }
  // These programs have no dependencies on an epoch or an asset. Submit
  // them together so the driver can link while the map is being fetched.
  // Keep the batch private until every link and the map have succeeded.
  function initialPrograms(gl) {
    const pending = [];
    function pipelines(moving2) {
      const build = (vertex, fragment) =>
        new Pipeline(gl, vertex, moving2 ? motion(fragment) : fragment, pending);
      return {
        sky: build(skyVertex, skyFragment),
        objects: build(objectVertex, objectFragment),
        land: build(landVertex, landFragment),
      };
    }
    const dispose = () => {
      for (const p of pending) gl.deleteProgram(p.program);
    };
    try {
      const still = pipelines(false);
      const movement = pipelines(true);
      const depths = new Pipeline(gl, depthVertex, depthFragment, pending);
      gl.flush();
      return { still, movement, depths, verify: () => pending.forEach((p) => p.verify()), dispose };
    } catch (error) {
      dispose();
      throw error;
    }
  }
  // Local east/north metres. Only the terrain material is rasterized.
  // Mesh positions, camera, light and relief are shared by both epochs.
  const gardenBounds = [-512, -768, 1408, 1536];
  function gardenMaterial(gl, plan, keys, court, square, level) {
    const [west, south, width, height] = gardenBounds;
    const sheet = make('canvas');
    const scale = 1.25;
    sheet.width = width * scale;
    sheet.height = height * scale;
    const ctx = sheet.getContext('2d');
    requireData(ctx);
    ctx.setTransform(scale, 0, 0, scale, -west * scale, -south * scale);
    ctx.lineJoin = ctx.lineCap = 'round';
    function trace(points) {
      ctx.beginPath();
      for (const [x, y] of points) ctx.lineTo(x, y);
    }
    const color = (key) => 'rgb(' + plan.surfaces[key].join(',') + ')';
    if (plan.ravine) paintRavine(ctx, plan.ravine, level);
    const gardens = keys.map(key => plan.gardens[key]);
    if (court) gardens.push(court);
    if (square) gardens.push(square);
    for (const garden of gardens) {
      for (const [material, points] of garden.plots) {
        trace(points);
        ctx.fillStyle = color(material);
        ctx.fill();
      }
    }
    for (const garden of gardens) {
      for (const [material, breadth, points] of garden.ways) {
        trace(points);
        ctx.lineWidth = breadth;
        ctx.strokeStyle = color(material);
        ctx.stroke();
      }
    }
    const texture = paint2(gl, sheet);
    sheet.width = sheet.height = 1;
    return texture;
  }
  var CityRenderer = class {
    constructor(canvas2, gl, world2, base, redraw2, notice) {
      this.canvas = canvas2;
      this.world = world2;
      this.gl = gl;
      this.base = base;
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
    base;
    finishes;
    streetPrograms;
    trees;
    sample;
    terrain;
    houses;
    gl;
    layers = /* @__PURE__ */ new Map();
    lands = /* @__PURE__ */ new Map();
    covers = /* @__PURE__ */ new Map();
    gardens = new Map();
    crops = new Map();
    windTimer;
    windy = false;
    lists = /* @__PURE__ */ new Map();
    lastFrame;
    fence = null;
    checkID = null;
    submitted = 0;
    slow = false;
    fastFrames = 0;
    epochs = [];
    check() {
      if (this.checkID !== null) {
        cancelAnimationFrame(this.checkID);
        this.checkID = null;
      }
      if (this.gl.isContextLost() || this.gl.getError() !== this.gl.NO_ERROR)
        throw new Error('WebGL resource');
    }
    // getError is synchronous. On the first still frame after a step
    // it would stall input until the full-resolution pass finished.
    // Poll the existing fence without consuming it or changing the
    // moving camera's speed estimate. Keep startup and staging checks synchronous.
    checkAfterStop(onFailure) {
      const { gl, fence, submitted } = this;
      if (!fence) return this.check();
      const poll = () => {
        if (this.fence !== fence || this.checkID === null) return;
        this.checkID = null;
        try {
          const status = gl.clientWaitSync(fence, 0, 0);
          if (status === gl.TIMEOUT_EXPIRED && performance.now() - submitted < 15e3) {
            this.checkID = requestAnimationFrame(poll);
            return;
          }
          if (status !== gl.ALREADY_SIGNALED && status !== gl.CONDITION_SATISFIED)
            throw new Error('WebGL fence');
          this.check();
        } catch {
          onFailure();
        }
      };
      this.checkID = requestAnimationFrame(poll);
    }
    async prepare(indices, signal, initialMaterial) {
      const prepareFinishes = !this.finishes && indices.some((i) => years[i] < 2026);
      const compact = prepareFinishes && matchMedia('(pointer: coarse)').matches;
      const bitmaps = /* @__PURE__ */ new Map();
      let batch;
      try {
        if (prepareFinishes) {
          batch = detailedPipelines(
            this.gl,
            Pipeline,
            { objectVertex, objectFragment, landVertex, landFragment },
            this.world.plan.palette,
            compact
          );
        }
        const prepared = initialMaterial?.compact === compact ? initialMaterial.pixels : undefined;
        const [epochs, pixels] = await Promise.all([
          this.world.prepare(indices, this.epochs, signal),
          prepareFinishes ? (prepared ?? bakeMaterials(compact, signal)) : undefined,
        ]);
        const covers = new Set(epochs.flatMap((e) => e.covers));
        const missing = Array.from(covers).filter(
          (date) =>
            !this.covers.has(date) ||
            (!this.crops.has(date) && epochs.some((e) => years[e.index] < 2026 && e.covers.includes(date)))
        );
        const images = await Promise.all(
          missing.map((date) => checkedAsset(`city3d-cover-${date}.webp`, signal))
        );
        for (const [i, date] of missing.entries()) {
          signal.throwIfAborted();
          const bitmap = await createImageBitmap(new Blob([images[i]], { type: 'image/webp' })).catch(() => {
            const asset = `city3d-cover-${date}.webp`;
            throw new LaunchError('WEBP_DECODE', 'image', {
              asset,
              expectedVersion: edition.assets[asset].slice(0, 16),
              bytes: images[i].byteLength,
            });
          });
          bitmaps.set(date, bitmap);
          requireData(
            bitmap.width === this.world.meta.paint[0] && bitmap.height === this.world.meta.paint[1]
          );
        }
        signal.throwIfAborted();
        // Only the current request can transfer GL ownership. From here
        // through stage() and its rollback there is no asynchronous work.
        if (batch) {
          this.finishes = batch.finish(pixels);
          batch = undefined;
        }
        this.stage(epochs, bitmaps, compact);
        return epochs;
      } finally {
        batch?.dispose();
        for (const image of bitmaps.values()) image.close();
      }
    }
    // Stage all textures before switching the visible dates. A failed transfer
    // must leave the last frame and its pick targets available.
    stage(epochs, images, compact) {
      const gl = this.gl;
      try {
        if (this.finishes && !this.streetPrograms) {
          this.streetPrograms = streetPrograms(gl, Pipeline, compact, {
            header, lens, skyVertex, shadowLight, depthFragment,
          });
        }
        if (this.finishes && !this.trees) {
          this.trees = new Trees(gl, Pipeline, compact, { header, lens, air, shadowLight });
        }
        for (const [date, bitmap] of images) {
          if (!this.covers.has(date)) this.covers.set(date, paint2(gl, bitmap));
          if (epochs.some((e) => years[e.index] < 2026 && e.covers.includes(date)))
            this.crops.set(date, cropCover(bitmap, this.world.meta, strelka));
        }
        for (const e of epochs) {
          if (!this.lands.has(e.surface))
            this.lands.set(e.surface, heights(gl, this.world.meta, e.surface));
          if (!this.gardens.has(e.gardenKey)) {
            this.gardens.set(e.gardenKey, gardenMaterial(gl, e.plan, e.plots, e.court, e.square, e.surface.level));
          }
          if (this.layers.has(e)) continue;
          // Register resources as they become owned. A failed shadow
          // target must roll back the completed street and pose texture too.
          const layer = { centre: [0, 0, 0], span: 0 };
          this.layers.set(e, layer);
          if (e.december)
            layer.december = new WinterLayer(gl, e.december, {
              Pipeline, header, lens, air, paint: paint2, winterModels,
            });
          if (years[e.index] < 2026)
            layer.street = cityStreets(gl, this.streetPrograms, this.world, e, years[e.index], place);
          if(e.scenery) layer.scenery = new SceneryBatch(gl,e.scenery.parts);
          layer.poses = poses(gl, e.positions, e.index);
          layer.shadows = new Target(gl, 1536, true);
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
      if (!keep.some((e) => years[e.index] < 2026)) {
        this.trees?.dispose();
        this.trees = undefined;
        this.streetPrograms?.dispose();
        this.streetPrograms = undefined;
        this.finishes?.dispose();
        this.finishes = undefined;
      }
      for (const [e, layer] of this.layers) {
        if (keep.includes(e)) continue;
        e.square?.batch?.dispose();
        e.court?.detail?.dispose();
        e.court?.stand?.dispose();
        layer.december?.dispose();
        if (layer.poses) this.gl.deleteTexture(layer.poses);
        layer.grass?.dispose();
        layer.scenery?.dispose();
        layer.street?.dispose();
        layer.shadows?.dispose();
        this.layers.delete(e);
      }
      for (const [grid, value] of this.lands) {
        if (keep.some((e) => e.surface === grid)) continue;
        this.gl.deleteTexture(value);
        this.lands.delete(grid);
      }
      for (const [key, value] of this.gardens) {
        if (keep.some((e) => e.gardenKey === key)) continue;
        this.gl.deleteTexture(value);
        this.gardens.delete(key);
      }
      for (const date of this.crops.keys()) {
        if (!keep.some((e) => years[e.index] < 2026 && e.covers.includes(date))) this.crops.delete(date);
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
      const span = onFoot(view)
        ? 142
        : view.mode === 'fly'
          ? clamp(view.distance * 3, 142, 3200)
          : clamp(view.distance * 0.78, 72, 3200);
      const ahead = onFoot(view) ? 52 : view.mode === 'fly' ? span / 3 : 0;
      const dx = frame.forward[0] * ahead,
        dy = frame.forward[1] * ahead;
      const pivot = [view.x + dx, view.y + dy, 17];
      if (
        target2.span > 0 &&
        ((Math.abs(span - target2.span) < span * 0.16 &&
          Math.hypot(target2.centre[0] - pivot[0], target2.centre[1] - pivot[1]) < span * 0.15) ||
          moving2)
      )
        return;
      target2.centre = pivot;
      target2.span = span;
      gl.bindFramebuffer(gl.FRAMEBUFFER, target2.shadows.buffer);
      gl.disable(gl.SCISSOR_TEST);
      gl.viewport(0, 0, target2.shadows.size, target2.shadows.size);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      this.base.depths.use(frame, pivot, span);
      this.base.depths.sampler('poses', 0, target2.poses);
      this.houses.draw(this.houses.list(epoch2, frame, target2.shadows.size, { span, pivot }));
      target2.scenery?.draw(frame,{span,pivot});
      if (epoch2.forest) this.trees.draw(epoch2.forest, frame, target2, depth, { shadow: true });
      target2.street?.draw(frame, target2, true);
    }
    render(epoch2, frame, display2, picking2, moving2 = false, pixel) {
      const gl = this.gl;
      const layer = this.layers.get(epoch2);
      const elevation = this.lands.get(epoch2.surface);
      const a = this.covers.get(epoch2.covers[0]),
        b = this.covers.get(epoch2.covers[1]);
      requireData(layer && elevation && a && b);
      const { centre: centre2, span } = layer;
      const standard = moving2 ? this.base.movement : this.base.still;
      const { sky } = standard;
      const historical = !picking2 && years[epoch2.index] < 2026;
      const { land: land2, objects } = historical ? this.finishes : standard;
      const light = (program) => {
        program.use(frame, centre2, span);
        gl.uniform1i(program.at('december'), Number(Boolean(layer.december)));
        program.sampler('lamps', 5, layer.december?.map ?? a);
        program.sampler('streets', 6, layer.december?.roads ?? a);
        if (layer.december && program !== sky) {
          gl.uniform4fv(program.at('cinemaAxis'), layer.december.cinemaAxis);
          gl.uniform4fv(program.at('merchantAxis'), layer.december.merchantAxis);
          gl.uniform4fv(program.at('walkExtents'), layer.december.walkExtents);
          gl.uniform4fv(program.at('musicAxis'), layer.december.musicAxis);
          gl.uniform4fv(program.at('laneAxis'), layer.december.laneAxis);
          gl.uniform2fv(program.at('laneExtent'), layer.december.laneExtent);
          gl.uniform2fv(program.at('globes[0]'), layer.december.globes);
          gl.uniform2fv(program.at('musicExtent'), layer.december.musicExtent);
        }
      };
      light(land2);
      if (historical) {
        layer.street.prepare(frame, display2.night);
        this.finishes.bind(land2, moving2);
        layer.street.bind(land2, true);
        gl.uniform1i(land2.at('kazanskaya'), Number(marketPaved(years[epoch2.index])));
        gl.uniform3fv(
          land2.at('pavingRGB'),
          this.world.plan.surfaces.paving.map((v) => v / 255)
        );
      }
      land2.sampler('elevation', 0, elevation);
      land2.sampler('firstCover', 1, a);
      land2.sampler('secondCover', 2, b);
      land2.sampler('shade', 3, layer.shadows.depth);
      land2.sampler('gardenCover', 4, this.gardens.get(epoch2.gardenKey));
      gl.uniform4fv(land2.at('gardenBounds'), gardenBounds);
      gl.uniform1i(land2.at('picking'), Number(picking2));
      gl.uniform3f(land2.at('grid'), ...this.world.meta.origin, this.world.meta.cell);
      gl.uniform1f(land2.at('blend'), epoch2.blend);
      this.terrain.draw();
      light(objects);
      if (historical) {
        this.finishes.bind(objects, moving2);
        layer.street.bind(objects);
      }
      objects.sampler('poses', 0, layer.poses);
      objects.sampler('shade', 3, layer.shadows.depth);
      gl.uniform1i(objects.at('picking'), Number(picking2));
      gl.uniform1i(objects.at('selected'), variantAt(display2.selected, epoch2.index) || -1);
      if (!picking2 && !this.lists.has(epoch2)) {
        this.lists.set(epoch2, this.houses.list(epoch2, frame, this.canvas.height, void 0, moving2));
      }
      const list = this.lists.get(epoch2);
      requireData(list);
      this.houses.draw(list);
      layer.scenery?.draw(frame);
      if (epoch2.forest) {
        const breeze = this.trees.draw(epoch2.forest, frame, layer, depth, {
          picking: picking2,
          pixel,
          moving: moving2,
          selected: variantAt(display2.selected, epoch2.index) ?? 0,
        });
        if (!picking2 && breeze && !this.slow) this.windy = true;
      }
      if (!picking2) {
        const year = years[epoch2.index];
        if (year < 2026) {
          layer.street.draw(frame, layer);
          const [x, y, z] = frame.eye;
          const [west, south, w, h] = strelka;
          if (
            x > west - 42 &&
            x < west + w + 42 &&
            y > south - 42 &&
            y < south + h + 42 &&
            z - epoch2.surface.level(x, y) < 52
          ) {
            if (!layer.grass) {
              // Submit the square before the CPU reads the mask. Only create
              // a grass program once that readback has succeeded.
              if (layer.street.square) gl.flush();
              const habitat = buildHabitat(
                this.world,
                epoch2,
                year,
                place,
                this.crops,
                strelka,
                layer.street.habitat
              );
              const program = grassProgram(Pipeline, gl, header, lens, shadowLight + lightGLSL);
              try {
                layer.grass = new Grass(gl, program, paint2, habitat, this.world.meta, epoch2.surface);
              } catch (error) {
                gl.deleteProgram(program.program);
                throw error;
              }
            }
            if (layer.grass.draw(frame, layer)) this.windy = true;
          }
        }
        light(historical && display2.night ? this.streetPrograms.sky : sky);
        gl.bindVertexArray(null);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        layer.street?.glow(frame, layer);
      }
      layer.december?.draw(frame, picking2, depth, moving2);
    }
    surface() {
      const primary = this.epochs[0].surface;
      const second = this.epochs[1]?.surface;
      return second && second !== primary
        ? {
            ...primary,
            level: (x, y) => Math.max(primary.level(x, y), second.level(x, y)),
            walkLevel: (x, y, tier) => Math.max(
              (primary.walkLevel ?? primary.level)(x, y, tier),
              (second.walkLevel ?? second.level)(x, y, tier)
            ),
          }
        : primary;
    }
    frame(display2) {
      const canvas2 = this.canvas;
      const aspect =
        canvas2.clientWidth / Math.max(canvas2.clientHeight, 1) / (display2.layout === 'side' ? 2 : 1);
      return camera(display2.view, this.surface(), aspect);
    }
    draw(display2, moving2 = false, onStopFailure) {
      // Another redraw may have won the race with the scheduled poll.
      // Check the previous submission before replacing its fence.
      if (this.checkID !== null) this.check();
      clearTimeout(this.windTimer);
      this.windy = false;
      const { canvas: canvas2, gl } = this;
      const w = canvas2.clientWidth,
        h = canvas2.clientHeight;
      if (!w || !h || !this.epochs.length) return;
      const density = Math.min(
        window.devicePixelRatio,
        2,
        Math.sqrt((moving2 ? (this.slow ? 154e3 : 295e3) : 235e4) / (w * h))
      );
      const width = Math.max(2, Math.round(w * density)),
        height = Math.max(2, Math.round(h * density));
      if (canvas2.width !== width || canvas2.height !== height) {
        canvas2.width = width;
        canvas2.height = height;
      }
      this.lastFrame = void 0;
      this.lists.clear();
      this.houses.beginFrame();
      const frame = this.frame(display2);
      const { view } = display2;
      this.terrain.arrange(this.world.meta, frame, view.x, view.y, onFoot(view) ? 0 : view.distance, moving2);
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
      if (!moving2 && !onStopFailure) this.check();
      this.lastFrame = {
        frame,
        moving: moving2,
        display: { ...display2, view: { ...display2.view } },
      };
      this.houses.schedule(moving2);
      if (this.fence) gl.deleteSync(this.fence);
      this.submitted = performance.now();
      this.fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (onStopFailure) this.checkAfterStop(onStopFailure);
      if (
        this.windy &&
        !moving2 &&
        this.epochs.every((e) => years[e.index] < 2026) &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches
      )
        this.windTimer = window.setTimeout(redraw, 80);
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
      this.render(epoch2, frame, display2, true, false, [x, y]);
      const rgba = new Uint8Array(4);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, rgba);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      this.check();
      const row = rgba[0] + rgba[1] * 256 + rgba[2] * 65536;
      const side = display2.layout === 'one' ? display2.active : i === 0 ? 'a' : 'b';
      return { row: epoch2.park?.publicId(row) ?? row, index: epoch2.index, side };
    }
    dispose() {
      if (this.checkID !== null) cancelAnimationFrame(this.checkID);
      this.checkID = null;
      if (this.fence) this.gl.deleteSync(this.fence);
      this.lists.clear();
      clearTimeout(this.windTimer);
      this.release([]);
      this.base.dispose();
      this.terrain.dispose();
      this.houses.dispose();
      this.sample.dispose();
    }
  };

  // city-streets
  var cell = 24;
  var bucket = (x, y) => Math.floor(x / cell) + 1024 * Math.floor(y / cell);
  var clearance = 0.34;
  var approachWidth = 9;
  function beside(ax, ay, bx, by, margin = clearance) {
    const dx = bx - ax,
      dy = by - ay;
    const t = Math.min(1, Math.max(0, -(ax * dx + ay * dy) / Math.max(1e-6, dx * dx + dy * dy)));
    const x = ax + t * dx,
      y = ay + t * dy;
    return x * x + y * y < margin * margin;
  }
  function inside(form2, p, o, dx, dy, height, passage) {
    // Includes non-solid architecture (steps on the bank, windows and
    // overhangs). Its silhouette in plan is not a collision volume.
    if (form2.addition?.walls.some(ring=>ringDistance(ring,dx+p[o],dy+p[o+1],true)>-clearance)) return true;
    if (form2.walls) {
      const x=dx+p[o],y=dy+p[o+1];
      return form2.walls.some(ring=>ringDistance(ring,x,y,true)>-clearance);
    }
    const c = Math.cos(p[o + 3]),
      s = Math.sin(p[o + 3]);
    const x = dx * c + dy * s,
      y = dy * c - dx * s;
    const sx = p[o + 4],
      sy = p[o + 5],
      sz = p[o + 6];
    const a = form2.data;
    for (let j = 0; j < a.length; j += 12) {
      const ax = a[j] * sx - x,
        bx = a[j + 4] * sx - x,
        cx = a[j + 8] * sx - x;
      if (Math.max(ax, bx, cx) < -clearance || Math.min(ax, bx, cx) > clearance) continue;
      const ay = a[j + 1] * sy - y,
        by = a[j + 5] * sy - y,
        cy = a[j + 9] * sy - y;
      if (Math.max(ay, by, cy) < -clearance || Math.min(ay, by, cy) > clearance) continue;
      if (Math.max(a[j + 2], a[j + 6], a[j + 10]) * sz + x * p[o + 7] < height + 0.22) continue;
      if (passage && Math.min(a[j + 2], a[j + 6], a[j + 10]) * sz + x * p[o + 7] > height + 1.86) continue;
      const a1 = ax * by - bx * ay,
        a2 = bx * cy - cx * by,
        a3 = cx * ay - ax * cy;
      if (
        (a1 > 0 && a2 > 0 && a3 > 0) ||
        (a1 < 0 && a2 < 0 && a3 < 0) ||
        beside(ax, ay, bx, by) ||
        beside(bx, by, cx, cy) ||
        beside(cx, cy, ax, ay)
      )
        return true;
    }
    return false;
  }
  function crossingTier(epoch, x, y, height, from) {
    if (x < 590) return frolTier(years[epoch.index], x, y, height, clearance, 1.86, from);
    if (!bridgeKeys.some(key => epoch.models?.has(key))) return 'ground';
    return towerLanding(years[epoch.index], x, y, clearance, from) ??
      bearingSurface(x, y, height, clearance, 1.86, from);
  }
  function sceneForm(world, epoch, id, key) {
    return epoch.fortifications.models.get(id) ?? epoch.quarter.get(id) ?? epoch.wartime.get(id) ?? epoch.models?.get(key) ?? world.forms.get(key);
  }
  var Footprints = class {
    constructor(world2, epoch2, posts, solidsOnly = false) {
      this.world = world2;
      this.epoch = epoch2;
      this.solidsOnly = solidsOnly;
      this.ravine = frolAt(years[epoch2.index]);
      const barriers = epoch2.december?.barriers ?? posts ?? [];
      for (const edge of barriers.concat(epoch2.scenery?.barriers ?? [], epoch2.court?.barriers ?? [], epoch2.square?.barriers ?? [])) {
        const [x, y, u, v, r] = edge;
        const pad = clearance + r;
        for (
          let j = Math.floor((Math.min(y, v) - pad) / cell);
          j <= Math.floor((Math.max(y, v) + pad) / cell);
          j++
        ) {
          for (
            let k = Math.floor((Math.min(x, u) - pad) / cell);
            k <= Math.floor((Math.max(x, u) + pad) / cell);
            k++
          ) {
            const tag = 1024 * j + k;
            if (!this.fences.has(tag)) this.fences.set(tag, []);
            this.fences.get(tag).push(edge);
          }
        }
      }
      const p = epoch2.positions,
        year = years[epoch2.index];
      for (let id = 1; id <= (epoch2.park?.count ?? world2.count); id++) {
        const i = id * 16;
        if (year < p[i + 11] || year >= p[i + 15]) continue;
        const row = place(epoch2.park?.publicId(id) ?? id);
        if (row[6] === 'navigation' || row[0] === 'reed') continue;
        if (solidsOnly ? species.has(row[0]) : epoch2.forest?.omitted.has(id)) continue;
        // A 2-D footprint of the full barrel would seal both levels.
        if ((bridgeKeys.includes(row[0]) || frolKeys.includes(row[0])) && epoch2.models?.has(row[0])) continue;
        const mesh = sceneForm(world2, epoch2, id, row[0]);
        if (!mesh) continue;
        const radius = this.tree(row)
          ? Math.max(approachWidth, clearance + 0.23 * p[i + 4])
          : mesh.radius * Math.max(p[i + 4], p[i + 5]) + clearance;
        const x = p[i],
          y = p[i + 1];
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
    fences = new Map();
    tree(row) {
      if (['garden-lime', 'orchard-apple', 'garden-spruce'].includes(row[0])) return true;
      const origin = row[6];
      return origin === 'tree' || origin === 'garden' || origin === 'grove' || origin === 'avenue';
    }
    free(x, y, sight, from = 'highest') {
      const surface2 = this.epoch.surface;
      const terrain = (surface2.walkLevel ?? surface2.level)(x, y, 'ground');
      const tier = crossingTier(this.epoch, x, y, terrain, from);
      const h = tier === 'deck' ? span.top : tier === 'frol' ? frolFloor : terrain;
      if (tier === 'ground' && inPool(this.ravine, x, y, clearance)) return false;
      if (h <= 0.18 || tier === 'wall') return false;
      if (surface2.source && h < .6 && !dryRim(surface2, x, y)) return false;
      for (const [a, b, c, d, r] of this.fences.get(bucket(x, y)) ?? []) {
        if (beside(a - x, b - y, c - x, d - y, clearance + r)) return false;
      }
      if (x > 390 && x < 820 && y > -400 && y < -30 &&
          this.epoch.scenery?.enclosures.some(ring => ringDistance(ring, x, y, true) >= 0)) return false;
      const p = this.epoch.positions;
      for (const id of this.occupants.get(bucket(x, y)) ?? []) {
        const i = id * 16,
          row = place(this.epoch.park?.publicId(id) ?? id);
        const dx = x - p[i],
          dy = y - p[i + 1];
        if (this.tree(row)) {
          if (dx * dx + dy * dy < Math.max(sight, clearance + 0.23 * p[i + 4]) ** 2) return false;
          continue;
        }
        const form2 = sceneForm(this.world, this.epoch, id, row[0]);
        if (decks.has(row[0])) {
          // The deck and its end boards support the walker. Keep the
          // parapets solid and keep trees off the deck.
          const c = Math.cos(p[i + 3]), s = Math.sin(p[i + 3]);
          if (Math.abs(dx * c + dy * s) <= decks.get(row[0]) + clearance &&
              Math.abs(dy * c - dx * s) < 1.65) {
            if (this.solidsOnly) return false;
            continue;
          }
        }
        const passage = this.epoch.fortifications.gates.has(id) || passageModels.has(row[0]);
        if (form2 && inside(form2, p, i, dx, dy, h - p[i + 2], passage)) return false;
      }
      return true;
    }
  };
  function dryRim(surface, x, y) {
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6, r=clearance/Math.cos(Math.PI/12);
      if(surface.level(x+Math.cos(a)*r,y+Math.sin(a)*r)<=.045) return false;
    }
    return true;
  }
  var Streets = class {
    constructor(world2, epochs, layers) {
      this.epochs = epochs;
      this.obstacles = Array.from(new Set(epochs), (epoch2) =>
        new Footprints(world2, epoch2, layers.get(epoch2)?.street?.barriers)
      );
    }
    epochs;
    obstacles;
    walkable(x, y, sight = 0, from = 'highest') {
      return this.obstacles.every((index) => index.free(x, y, sight, from));
    }
    tier(x,y,from='highest'){
      for(const epoch of this.epochs){
        const tier = crossingTier(epoch, x, y, epoch.surface.level(x,y), from);
        if (tier !== 'ground') return tier;
      }
      return 'ground';
    }
    floor(epoch,x,y,tier){
      if (tier === 'deck' && crossingTier(epoch,x,y,0,tier) === 'deck') return span.top;
      const level = (epoch.surface.walkLevel ?? epoch.surface.level)(x,y,tier);
      return epoch.surface.grade === 'terrace' ? level + stepHeight(x,y) : level;
    }
    // When the pivot is on a roof, prefer a clear approach looking back at
    // the building. A nearest-point search alone would put the eye at its wall.
    arrive(view) {
      view.tier=undefined;
      if (this.walkable(view.x, view.y)) {
        view.tier=this.tier(view.x,view.y);
        view.tilt = -6;
        return true;
      }
      const range = clamp(view.distance * 0.4, 18, 78);
      for (const width of [Math.min(approachWidth, range * 0.12), 0]) {
        for (const factor of [1, 0.68, 1.35, 0.4]) {
          const radius = range * factor;
          for (const turn of [0, 11, -11, 22, -22, 45, -45, 72, -72, 100, -100, 130, -130, 180]) {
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
            Object.assign(view, eye, { tilt: radius > 45 ? -15 : -10, tier:this.tier(eye.x,eye.y) });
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
      if (this.walkable(view.x, view.y, 0, view.tier)) {
        view.tier=this.tier(view.x,view.y,view.tier);
        return true;
      }
      for (let r = 1; r <= 180; r += r < 22 ? 1 : 3) {
        const n = Math.min(96, Math.ceil(r * 5));
        for (let j = 0; j < n; j++) {
          const point = { ...view };
          const t = (j * Math.PI * 2) / n;
          pan(point, r * Math.sin(t), -r * Math.cos(t));
          if (this.walkable(point.x, point.y)) {
            view.x = point.x;
            view.y = point.y;
            view.tier=this.tier(view.x,view.y);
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
      const dx = (point.x - view.x) / steps,
        dy = (point.y - view.y) / steps;
      view.tier ??= this.tier(view.x,view.y);
      const tryStep = (x, y) => {
        const tier=this.tier(x,y,view.tier);
        if (
          tier==='wall' || !this.walkable(x, y, 0, view.tier) ||
          this.epochs.some((epoch) => Math.abs(this.floor(epoch,view.x,view.y,view.tier) - this.floor(epoch,x,y,tier)) > 0.25)
        )
          return false;
        view.x = x;
        view.y = y;
        view.tier=tier;
        return true;
      };
      for (let i = 0; i < steps; i++) {
        if (tryStep(view.x + dx, view.y + dy)) continue;
        if (dx && tryStep(view.x + dx, view.y)) continue;
        if (!dy || !tryStep(view.x, view.y + dy)) break;
      }
    }
  };

  // city
  var city = element('city');
  var canvas = element('city-map');
  var layouts = ['one', 'side', 'curtain'];
  var world;
  var renderer;
  var streets;
  var screen = {
    view: { ...initial },
    layout: 'one',
    split: 50,
    selected: 0,
    active: 'b',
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
  var pendingStep = false;
  var failedDetails = false;
  var ready = false;
  var cancelInput;
  var generation = 0;
  function message(text2 = '', retry, blocking = false, reload = false) {
    clearTimeout(hideTimer);
    const status2 = element('city-status');
    status2.hidden = !text2;
    status2.toggleAttribute('data-blocking', blocking);
    element('city-message').textContent = text2;
    const b = button('city-retry');
    element('city-check').hidden = !retry;
    b.textContent = reload ? 'Обновить страницу' : 'Повторить';
    b.hidden = !retry;
    b.onclick = retry ?? null;
  }
  function status() {
    if (failedDetails)
      message('Показаны упрощённые модели. Часть деталей не загрузилась.', () => {
        failedDetails = false;
        renderer?.retry();
        message();
      });
    else message(renderer?.epochs.find(e => e.surface.issues)?.surface.issues.message);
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
    const btn = button('city-play');
    btn.replaceChildren(icon('play'));
    setLabel(btn, 'Запустить смену лет');
  }
  function sync() {
    draft = chosen[active];
    timePanel(screen, draft);
    if (!document.querySelector('dialog[open]')) address();
  }
  function save(state) {
    state.set('mode', '3d');
    state.set('camera', encodeView(screen.view));
    if (screen.view.lens) state.set('lens', 'kazanskaya');
    else state.delete('lens');
    const {view}=screen;
    if (onFoot(view) && ['deck', 'frol'].includes(streets?.tier(view.x,view.y))) state.set('level',view.tier==='ground'?'lower':'upper');
    else state.delete('level');
    if (screen.selected) state.set('selected', String(screen.selected));
    if (screen.layout !== 'one') state.set('view', screen.layout);
    else state.delete('view');
    if (screen.layout === 'curtain') state.set('split', String(Math.round(screen.split * 10) / 10));
    if (element('city-pins').hidden) state.set('labels', '0');
    if (screen.night && !button('city-night').hidden) state.set('night', '1');
  }
  function interrupt() {
    clearTimeout(commitTimer);
    commitTimer = 0;
    if (pending) {
      pending.abort();
      pending = void 0;
      city.setAttribute('aria-busy', 'false');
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
    pendingStep = false;
    streets = void 0;
    renderer?.dispose();
    renderer = void 0;
    canvas.width = canvas.height = 1;
    for (const key of ['dates', 'renderer', 'view', 'selected']) delete canvas.dataset[key];
    element('city-pins').replaceChildren();
    failedDetails = false;
    message();
  }
  function interactive(on) {
    for (const item2 of city.querySelectorAll(
      '.city-bar .tabs,#city-search,.city-time,.city-corners,#city-stick,#city-seam'
    )) {
      item2.inert = !on;
    }
  }
  function failed(reason) {
    const failure = typeof reason === 'string' ? new LaunchError('RENDER', 'gpu', {}, reason) : reason;
    const reload = failure.code === 'HTTP_410';
    const state = new URLSearchParams();
    save(state);
    release();
    interactive(false);
    city.setAttribute('aria-busy', 'false');
    message(
      startup.fail(failure),
      reload ? () => location.reload() : () => void enterCity(state),
      true,
      reload
    );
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
    stop();
  }
  function redraw() {
    if (!ready || frameID || document.hidden) return;
    frameID = requestAnimationFrame(() => {
      frameID = 0;
      if (renderer?.busy()) return redraw();
      draw();
    });
  }
  function frameFailed() {
    failed('Браузер прервал отрисовку карты. Повторите попытку.');
  }
  function draw() {
    if (!ready || !renderer || !world || document.hidden) return;
    try {
      // On a slow GPU the idle timer can expire before a single step has
      // been drawn. Submit the pending camera within the motion budget, then
      // redraw at rest unless another step arrives while this one renders.
      const square = !moving && renderer.lastFrame && onFoot(screen.view) &&
        renderer.epochs.some((e) => renderer.layers.get(e)?.street?.square);
      const lateStep = pendingStep && square;
      const stopped = square && !lateStep && renderer.lastFrame.moving;
      pendingStep = false;
      renderer.draw(screen, moving || lateStep, stopped ? frameFailed : undefined);
      if (lateStep) redraw();
      panelPose(screen, renderer);
      pins(screen, world, renderer, inspect);
      canvas.dataset.renderer = 'WebGL2';
      if (!canvas.dataset.dates) startup.ready(years[chosen[active]]);
      canvas.dataset.gardens = renderer.epochs.map((e) => e.gardens.join(' ')).join(',');
      canvas.dataset.dates = renderer.epochs.map((e) => years[e.index]).join(',');
      canvas.dataset.view = encodeView(screen.view);
      canvas.dataset.selected = String(screen.selected);
    } catch {
      frameFailed();
    }
  }
  function move() {
    if (!ready) return;
    pendingStep = onFoot(screen.view);
    if (!pendingStep) streets = void 0;
    moving = true;
    redraw();
    clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      moving = false;
      redraw();
      if (!document.querySelector('dialog[open]')) address();
    }, 145);
  }
  function land(mode, arriving = false) {
    if (!world || !renderer) return false;
    streets = new Streets(world, renderer.epochs, renderer.layers);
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
    if (mode === 'map' || view.mode === mode) {
      cancelInput();
      overview(view);
    } else if (mode === 'fly') {
      view.distance = onFoot(view) ? 60 : clamp(view.distance * 0.18, 60, 300);
      view.tilt = clamp(view.tilt, 24, 55);
      view.mode = mode;
      tip('Меняйте высоту стрелками справа или клавишами + и −.');
    } else if (onFoot(view)) {
      // Changing pace must not reposition the player or reset their gaze.
      view.mode = mode;
    } else if (land(mode, true)) {
      tip('Двигайтесь стрелками или джойстиком. Потяните экран, чтобы осмотреться.');
    } else {
      tip('Рядом нет свободного берега для выбранных лет. Переместитесь ближе к суше.');
      return;
    }
    canvas.focus({ preventScroll: true });
    move();
  }
  function focusModel(id) {
    if (!id || !world || !renderer) return;
    const e = renderer.epochs[screen.layout === 'one' || active === 'a' ? 0 : 1];
    id = variantAt(id, e.index) ?? id;
    const i = id * 16;
    const form2 = sceneForm(world, e, id, place(id)[0]);
    const radius = (form2?.radius ?? 25) * Math.max(...e.positions.subarray(i + 4, i + 7));
    const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight) / (screen.layout === 'side' ? 2 : 1);
    // On either side of the destruction date, focus on the same plot.
    const site = id === strelkaHouse ? houseCamera(aspect) :
      towerKeys.includes(place(id)[0]) && form2 && inFrame(id,e.index)
        ? [e.positions[i],e.positions[i+1], Math.max(105, radius * 3.25) / Math.min(1, Math.max(0.55, aspect)), -145, 27] : undefined;
    screen.view = constrain(
      {
        x: site?.[0] ?? e.positions[i],
        y: site?.[1] ?? e.positions[i + 1],
        distance: site?.[2] ?? clamp((isParcel(id) ? 85 : radius * 3.25) / Math.min(1, Math.max(0.5, aspect)), 55, 1200),
        heading: isParcel(id) ? -119 : site?.[3] ?? e.quarter.get(id)?.phase.heading ?? (e.quarter.has(id) ? 168 : -30),
        tilt: site?.[4] ?? 39,
        mode: 'map',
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
      ...change,
    };
  }
  function timed(index) {
    return request({ dates: { ...chosen, [active]: index } });
  }
  function tick() {
    if (!playing) return;
    if (chosen[active] === latest) return pause2();
    playTimer = window.setTimeout(() => void show(timed(chosen[active] + 1)), 725);
  }
  function bakeMaterials(compact, signal) {
    return bake(compact ? 128 : 256, signal);
  }
  function visibleDates({ layout, dates, active }) {
    return layout === 'one' ? [dates[active]] : [dates.a, dates.b];
  }
  async function show(next, initialMaterial) {
    const target2 = renderer;
    if (!target2) return false;
    interrupt();
    const sequence = new AbortController();
    pending = sequence;
    const { dates } = next;
    const indices = visibleDates(next);
    const same =
      target2.epochs.length === indices.length &&
      target2.epochs.every((epoch2, i) => epoch2.index === indices[i]);
    city.setAttribute('aria-busy', 'true');
    if (ready && !same) message(`Загружаем ${indices.map((i) => years[i]).join(' и ')}…`);
    try {
      if (!same) await target2.prepare(indices, sequence.signal, initialMaterial);
    } catch (error) {
      if (pending !== sequence || renderer !== target2) return false;
      sequence.abort();
      pending = void 0;
      pause2();
      city.setAttribute('aria-busy', 'false');
      const failure = asFailure(error, 'DATA', 'fetch');
      if (!ready) throw failure;
      sync();
      const reload = failure.code === 'HTTP_410';
      message(
        startup.fail(failure, years[indices[0]]) + ' Сохранён предыдущий вид.',
        reload ? () => location.reload() : () => void show(next),
        false,
        reload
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
        selected: indices.every((index) => omitted(next.selected, index)) ? 0 : next.selected,
      };
      if (next.focus && screen.selected) focusModel(screen.selected);
      else if (!same) {
        // The 1832 square replaced the upper deck at the same elevation.
        // On rewind preserve that support, and leave walkers in the bed
        // below the span. Only a committed date change can switch levels.
        const { x, y, tier } = screen.view;
        if (streets && onFoot(screen.view) && tier === 'ground' &&
            target2.epochs.some(e => crossingTier(e, x, y, e.surface.level(x,y), 'highest') === 'frol') &&
            streets.epochs.some(e => Math.abs(streets.floor(e, x, y, tier) - frolFloor) <= 0.1))
          screen.view.tier = 'frol';
        streets = void 0;
      }
      if (screen.selected === strelkaHouse && !standing(years[chosen[active]])) screen.selected = 0;
      let airborne = false;
      const before = [screen.view.x, screen.view.y];
      if (onFoot(screen.view) && !streets && !land(screen.view.mode)) {
        cancelInput();
        overview(screen.view);
        airborne = true;
      }
      city.setAttribute('aria-busy', 'false');
      ready = true;
      if (initialLoad) {
        interactive(true);
        startup.stage('firstFrame');
      }
      status();
      sync();
      draw();
      if (!ready) return false;
      if (canvas.dataset.renderer) startup.ready(years[chosen[active]]);
      if (airborne) tip('Берег изменился. Камера поднялась над городом.');
      else if (onFoot(screen.view) && (screen.view.x !== before[0] || screen.view.y !== before[1]))
        tip('Участок недоступен. Показано ближайшее свободное место.');
      tick();
      return true;
    } catch {
      failed('Не удалось показать выбранный вид. Откройте карту снова.');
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
    if (id >= winterPick && id <= winterPick + winterModels.length && years[index] === season) {
      button('city-places').click();
      if (id === winterPick) {
        describeWinter();
        element('winter-notes').open = true;
        element('winter-notes').scrollIntoView({ block: 'start' });
      } else {
        describeWinter(winterDetails[id - winterPick - 1][0]);
        element('winter-selection').querySelector('button').focus({ preventScroll: true });
      }
    } else if (id > 0 && world && id <= world.count) {
      void openStory(id, index);
    } else {
      screen.selected = 0;
      address();
      redraw();
      tip('Нажмите на постройку, дерево или судно, чтобы открыть историю.');
    }
  }
  function pick(x, y) {
    if (!renderer || !ready) return;
    try {
      const hit = renderer.pick(x, y);
      if (hit) inspect(hit.row, hit.index, hit.side);
    } catch {
      failed('Не удалось прочитать карту. Попробуйте открыть её снова.');
    }
  }
  async function enterCity(state) {
    const meta = edition.city;
    if (!meta) return false;
    const stamp = ++generation;
    if (!city.hidden) release();
    $doc.dataset.city = 'true';
    city.hidden = false;
    city.setAttribute('aria-busy', 'true');
    const layout2 =
      layouts.find((mode) => mode === state.get('view')) ??
      (state.has('compare') && !state.has('mode') ? 'side' : 'one');
    const raw = Number(state.get('split') ?? 50);
    const split2 = Number.isFinite(raw) ? clamp(raw, 0, 100) : 50;
    screen = {
      layout: layout2,
      active,
      split: split2,
      night: state.get('night') === '1',
      selected: 0,
      view: readView(state.get('camera'), meta, homeView(canvas.clientWidth, canvas.clientHeight)),
    };
    if (screen.view.mode === 'fly' && state.get('lens') === 'kazanskaya') screen.view.lens = true;
    if(onFoot(screen.view)&&state.get('level')==='lower')screen.view.tier='ground';
    const winter = state.get('winter');
    if (years[chosen[active]] === season && !state.has('camera') && Object.hasOwn(edition.december, winter))
      screen.view = winterView(winter, layout2);
    const labels = state.get('labels') !== '0';
    pressed(button('city-names'), labels);
    element('city-pins').hidden = !labels;
    element('city-seam').hidden = true;
    element('city-stick').hidden = true;
    timePanel(screen, chosen[active]);
    interactive(false);
    activateCity({
      save,
      stop,
      choose,
      inspect: (id, index) => show({ ...timed(index), selected: id }),
    });
    message('Открываем 3D-карту Ярославля…', void 0, true);
    const ctl = new AbortController();
    sceneRequest = ctl;
    startup.begin(years[chosen[active]]);
    let phase = 'capabilities';
    let base;
    try {
      const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, preserveDrawingBuffer: false });
      if (!gl) throw new LaunchError('WEBGL2', phase);
      if (gl.getParameter(gl.MAX_TEXTURE_SIZE) < Math.max(...meta.paint))
        throw new LaunchError(
          'TEXTURE_LIMIT',
          phase,
          {},
          'Для карты нужны текстуры ' + meta.paint.join(' × ') + '. Попробуйте другое устройство.'
        );
      capabilities(false);
      phase = 'gpu';
      base = initialPrograms(gl);
      phase = 'fetch';
      startup.stage(phase);
      const started = performance.now();
      let bytes = 0;
      let shown = 0;
      const progress = (chunk) => {
        bytes += chunk;
        const mb = Math.floor(bytes / 1e6);
        if (stamp !== generation || ctl.signal.aborted || mb <= shown || performance.now() - started < 3500)
          return;
        shown = mb;
        message(`Загружаем 3D-карту… Получено ${mb} МБ`, void 0, true);
      };
      // The material atlas is independent of the scene binary. Use the
      // download window for its CPU bake, with the same cancellation signal.
      // A standalone modern view must never start the historic bake.
      const historical = visibleDates(request()).some((i) => years[i] < 2026);
      const compact = historical && matchMedia('(pointer: coarse)').matches;
      const [loaded, pixels] = await Promise.all([
        world ?? CityWorld.load(ctl.signal, progress),
        !world && historical ? bakeMaterials(compact, ctl.signal) : undefined,
      ]);
      if (ctl.signal.aborted || stamp !== generation) return false;
      world = loaded;
      phase = 'gpu';
      startup.stage(phase);
      base.verify();
      renderer = new CityRenderer(canvas, gl, loaded, base, redraw, details);
      base = undefined;
      const id = Number(state.get('focus') ?? state.get('selected'));
      const selected = Number.isSafeInteger(id) && id > 0 && id <= loaded.count ? id : 0;
      return await show(request({ selected, focus: state.has('focus') }), pixels && { compact, pixels });
    } catch (error) {
      if (stamp === generation && !ctl.signal.aborted) {
        ctl.abort();
        failed(asFailure(error, phase === 'gpu' ? 'RENDER' : 'DATA', phase));
      }
      return false;
    } finally {
      // Includes an abort or navigation during the first world load.
      base?.dispose();
    }
  }
  function focusCity(id, index) {
    if (currentCity) {
      stop();
      if (id === strelkaHouse) canvas.focus({ preventScroll: true });
      void show({ ...timed(index), selected: id, focus: true });
      return;
    }
    const dates = { ...chosen, [active]: index };
    restoreComparison(years[dates.a], years[dates.b], active);
    void enterCity(new URLSearchParams({ focus: String(id) }));
  }
  function setupCity() {
    if (!edition.city) return;
    button('city-guide').onclick = () => showDialog('city-help');
    button('city-search').onclick = () => directory();
    button('city-dates').onclick = openDates;
    button('city-prev').onclick = () => choose(draft - 1);
    button('city-next').onclick = () => choose(draft + 1);
    button('city-night').onclick = () => {
      if (!ready) return;
      stop();
      screen.night = !screen.night;
      sync();
      redraw();
      if (screen.night) tip('Ночной вид условный. Фонари показаны на отдельных участках центра.');
    };
    button('city-names').onclick = () => {
      const root = element('city-pins');
      root.hidden = !root.hidden;
      pressed(button('city-names'), !root.hidden);
      address();
      redraw();
    };
    for (const side of ['a', 'b'])
      button(`city-${side}`).onclick = () => {
        if (screen.layout === 'one') openDates();
        else changeSide2(side);
      };
    for (const mode of layouts)
      button(`city-${mode}`).onclick = () => {
        stop();
        void show(request({ layout: mode }));
      };
    const range = input('city-year');
    range.oninput = () => choose(range.valueAsNumber, true);
    range.onchange = () => {
      if (commitTimer) choose(range.valueAsNumber);
    };
    button('city-play').onclick = () => {
      if (playing) return stop();
      stop();
      playing = true;
      const btn = button('city-play');
      btn.replaceChildren(icon('pause'));
      setLabel(btn, 'Приостановить смену лет');
      void show(timed(chosen[active] === latest ? 0 : chosen[active] + 1));
    };
    setupPanel(
      (view, streetVisit = false, selected = 0) => {
        const {x,y} = view;
        screen.view = view;
        screen.selected = selected;
        if (streetVisit) {
          if (!land('walk')) {
            overview(screen.view);
            tip('Рядом нет свободного места для всех выбранных лет. Показан вид сверху.');
          } else if (x !== view.x || y !== view.y) {
            tip('На этой точке нет опоры. Показано ближайшее свободное место.');
          }
        }
        move();
      },
      (split2) => {
        screen.split = split2;
        move();
      }
    );
    cancelInput = inputControls(canvas, {
      current: () => (renderer && ready ? { renderer, display: screen, streets } : void 0),
      move,
      travel,
      exit,
      pick,
    });
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      if (!city.hidden) failed(new LaunchError('CONTEXT_LOST', 'gpu'));
    });
    canvas.addEventListener('webglcontextrestored', () => {
      if (!city.hidden && !ready)
        message(
          'Графика восстановлена. Сейчас можно открыть карту снова.',
          () => void enterCity(new URLSearchParams(location.hash.slice(1))),
          true
        );
    });
    window.addEventListener('resize', redraw);
    document.addEventListener('visibilitychange', () => {
      if (!currentCity) return;
      if (document.hidden) stop();
      else redraw();
    });
  }

  function setupNotes() {
    const data = element('download');
    data.download = 'yaroslavl-centre.json.gz';
    data.href = asset('centre.json.gz');
    sources(element('bibliography'), Object.keys(edition.sources));
    for (const modal of document.querySelectorAll('dialog')) {
      const close = modal.querySelector('.close');
      if (close) close.onclick = () => modal.close();
      modal.addEventListener('click', (event) => {
        if (event.target !== modal) return;
        const box = modal.getBoundingClientRect();
        if (
          event.clientX < box.left ||
          event.clientX > box.right ||
          event.clientY < box.top ||
          event.clientY > box.bottom
        )
          modal.close();
      });
    }
  }
  function sightRow(sight) {
    if (!sight.model || renderer?.epochs.some(e => e.surface.issues?.missing.has(sight.model))) return 0;
    const id = edition.sites[sight.model]?.row ?? world?.summerRows.get(sight.model);
    return id && place(id)[0] === sight.model && present(id, 1911) ? id : 0;
  }
  var navigation = 0;
  var closing = Promise.resolve();
  async function navigate(hash) {
    const request2 = ++navigation;
    currentCity?.stop();
    beginSelection();
    const dialogs = document.querySelectorAll('dialog[open]');
    if (dialogs.length) {
      closing = Promise.all(
        Array.from(
          dialogs,
          (modal) =>
            new Promise((resolve) => {
              modal.addEventListener('close', () => resolve(), { once: true });
              modal.close();
            })
        )
      );
    }
    await closing;
    if (request2 !== navigation) return;
    const state = new URLSearchParams(hash);
    leaveCity();
    const [left, right] = (state.get('compare') ?? '1010,2026').split(',').map(Number);
    restoreComparison(left, right, state.get('active') === 'a' ? 'a' : 'b');
    const garden = state.get('garden');
    const sight = !garden && !state.has('focus') && !state.has('winter') &&
      readSight(state,state.has('object')?'object':'strelka');
    if (sight && !state.has('camera')) {
      state.set('camera',[sight.x,sight.y,60,sight.heading,sight.tilt,1].join(','));
    }
    let year = Number(state.get('year'));
    if (Number(state.get('object')) === strelkaHouse) {
      if (!state.has('camera')) state.set('camera', houseCamera(innerWidth / innerHeight).join(','));
      if (!state.has('year')) year = state.has('compare') ? years[chosen[active]] : lastHouseView;
      if (year >= years[0]) year = years.findLast(date => date <= year);
    } else if (isParcel(Number(state.get('object')))) {
      if (!state.has('camera')) state.set('camera','-63,178,85,-119,38,0');
      if (year >= years[0]) year = years.findLast(date => date <= year);
    } else if (localSteps(Number(state.get('object'))) && year >= years[0]) {
      year = years.find(date => date >= year) ?? year;
    }
    if (!state.has('year') && Object.hasOwn(edition.december, state.get('winter'))) year = season;
    if (garden && Object.hasOwn(edition.landscape, garden)) {
      const [start, end] = edition.landscape[garden];
      if (!years.includes(year) || year < start || year >= end)
        year = years.find((y) => start <= y && y < end);
      state.set('camera', edition.gardenFocus[garden].camera.join(','));
    }
    if (years.includes(year)) {
      restoreComparison(
        active === 'a' ? year : years[chosen.a],
        active === 'b' ? year : years[chosen.b],
        active
      );
    }
    const loading = enterCity(state);
    if (hash === 'roadmap') {
      showDialog('city-help');
      const plan = element('roadmap');
      plan.open = true;
      plan.querySelector('summary').focus();
      plan.scrollIntoView();
      return loading;
    }
    if (!(await loading) || request2 !== navigation) return;
    if (sight && activeIn(years[chosen[active]])) {
      const row = sightRow(sight.sight);
      if (row) return openStory(row,chosen[active]);
      button('city-places').click();
      openReading(element('strelka-places'),sight.sight);
      const spot = bookmark();
      spot.set('year','1911');
      spot.set('strelka',sight.sight.key);
      address(spot);
      dialog('city-spots').addEventListener('close',()=>{
        if (request2 === navigation && !dialog('city-spots').open) address();
      }, { once:true });
      return;
    }
    const obj = state.get('object') ?? hash;
    const id = Object.hasOwn(edition.sites, obj) ? edition.sites[obj].row : Number(obj);
    if (Object.hasOwn(edition.essays, obj)) await openEssay(obj);
    else if (Number.isInteger(id) && id > 0 && id <= world.count) {
      await openStory(id, years.includes(year) ? nearest(year) : chosen[active], !years.includes(year));
    }
  }
  function start() {
    setupDates();
    setupCatalog();
    setupStory(focusCity);
    setupCity();
    setupNotes();
    window.addEventListener('hashchange', (event) => {
      void navigate(new URL(event.newURL).hash.slice(1));
    });
    void navigate(location.hash.slice(1));
  }
  start();
})();
