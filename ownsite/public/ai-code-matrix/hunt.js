// Motion local to the Matrix portrait. Touch and mouse drive the same normalized pose.
const neutral = () => ({x:0, y:0, eyeX:0, eyeY:0, ear:0});
const clamp = value => Math.max(-1,Math.min(1,value));
const follow = (current,target,elapsed,lag) => target+(current-target)*Math.exp(-elapsed/lag);
const drops = [{x:423,char:'ネ'}, {x:55,char:'+'}, {x:407,char:'1'}, {x:70,char:'メ'}];
function fallingGlyph(elapsed,index) {
  const {x,char} = drops[index % drops.length];
  const progress = Math.min(1,elapsed/1850);
  const y = 40+292*progress;
  return {x,y,char,opacity:Math.min(1,progress*10,(1-progress)*8)};
}

export function createHunt(host,scheduler,isReady,volume) {
  const fine = matchMedia('(pointer: fine)');
  const listeners = new AbortController();
  const options = {passive:true,signal:listeners.signal};
  let pose = neutral(), pointer = null, visible = false, stopped = false;
  let previousTime = null, dropElapsed = 0, dropIndex = 0, blinkStarted = -Infinity;
  let earSide = 0, earStarted = -Infinity, direction = 0, turnAnchor = 0, turnTime = 0;

  const canRun = () => visible && !stopped && !document.hidden && isReady();
  function wake() {
    if (canRun()) scheduler.add(frame);
  }
  function reset() {
    scheduler.remove(frame);
    previousTime = null;
    dropElapsed = 0;
    blinkStarted = -Infinity;
    direction = 0;
    earStarted = -Infinity;
    pose = neutral();
    volume.neutral();
  }
  function flick(side,time) {
    if (time-earStarted < 450) return;
    earSide = side;
    earStarted = time;
  }
  function onMove(event) {
    if (!fine.matches || event.pointerType === 'touch') return;
    const time = performance.now();
    // Measure travel from the last extreme, so a reversal can span several events.
    if (!pointer || time-turnTime > 200) {
      direction = 0;
      turnAnchor = event.clientX;
    }
    const travel = event.clientX-turnAnchor;
    if (direction && direction*travel > 0) turnAnchor = event.clientX;
    else if (Math.abs(travel) >= 18) {
      const next = Math.sign(travel);
      if (direction && direction !== next) flick(next,time);
      direction = next;
      turnAnchor = event.clientX;
    }
    turnTime = time;
    pointer = {x:event.clientX,y:event.clientY};
    wake();
  }
  function release() {
    pointer = null;
    direction = 0;
    wake();
  }
  // One hunt on arrival. Another tap calls the cat back without a perpetual timer.
  function onPet(event) {
    if (!canRun()) return;
    blinkStarted = performance.now();
    const box = host.getBoundingClientRect();
    flick(event.clientX < box.left + box.width/2 ? -1 : 1, blinkStarted);
    if (!fine.matches) {
      dropIndex++;
      dropElapsed = 0;
    }
    wake();
  }
  function frame(time) {
    if (!canRun()) { previousTime = null; return false; }
    const elapsed = previousTime === null ? 16 : Math.min(70,Math.max(0,time-previousTime));
    previousTime = time;
    let targetX = 0, targetY = 0, glyph = null;
    if (fine.matches && pointer) {
      const box = host.getBoundingClientRect();
      targetX = clamp((pointer.x-box.left-box.width*.5)/(box.width*.5 || 1));
      targetY = clamp((pointer.y-box.top-box.height*.42)/(box.height*.5 || 1));
    } else if (!fine.matches) {
      dropElapsed += elapsed;
      if (dropElapsed < 1850) {
        glyph = fallingGlyph(dropElapsed,dropIndex);
        targetX = clamp((glyph.x-240)/205);
        targetY = clamp((glyph.y-176)/160);
        if (dropElapsed === elapsed) flick(Math.sign(targetX),time);
      }
    }
    const eyeX = follow(pose.eyeX,targetX,elapsed,52), eyeY = follow(pose.eyeY,targetY,elapsed,62);
    // The neck follows the eyes with a longer response, including when a target disappears.
    const x = follow(pose.x,eyeX,elapsed,205), y = follow(pose.y,eyeY,elapsed,240);
    const t = Math.min(1,(time-earStarted)/360);
    const ear = earSide*Math.sin(Math.PI*t)**2;
    const blinkPhase = Math.max(0, Math.min(1, (time-blinkStarted)/290));
    const blink = Math.sin(Math.PI * blinkPhase)**2;
    const moving = Math.max(Math.abs(targetX-x),Math.abs(targetY-y),Math.abs(targetX-eyeX),Math.abs(targetY-eyeY)) > .004;
    const active = moving || glyph || t < 1 || blinkPhase < 1;
    if (active || pose.x !== targetX || pose.y !== targetY || pose.ear || pose.blink) {
      pose = active ? {x,y,eyeX,eyeY,ear,blink} : {x:targetX,y:targetY,eyeX:targetX,eyeY:targetY,ear:0};
      volume.render({...pose,glyph});
    }
    if (active) return true;
    previousTime = null;
    return false;
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake(); else reset();
  });
  visibility.observe(host);
  host.addEventListener('click',onPet,options);
  window.addEventListener('pointermove',onMove,options);
  document.documentElement.addEventListener('pointerleave',release,options);
  window.addEventListener('blur',release,options);
  window.addEventListener('scroll',wake,options);
  window.addEventListener('resize',wake,options);
  fine.addEventListener('change',() => { pointer=null; reset(); wake(); },options);
  document.addEventListener('visibilitychange',() => { if (document.hidden) reset(); else wake(); },options);
  return {wake,reset,stop() { stopped=true; listeners.abort(); visibility.disconnect(); reset(); }};
}
