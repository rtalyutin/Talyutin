import { orbitMesh } from './orbit-mesh.js';
import { activeIn } from '../yaroslavl-walk/src/strelka/plan.ts';
import { forModel, walkLink, sights } from '../yaroslavl-walk/src/strelka/visits.ts';
import notes from '../yaroslavl-walk/src/strelka/notes.json' with { type: 'json' };

// Return to the entrance or public side of the block, not a closed yard.
const neighbours = new Map([
  ['bell-19', 'usp-19'],
  ['tikhon-19', 'tikhon-house'],
  ['chrysostom', 'chambers'],
  ['spas', 'rubleny'],
  ['volga', 'volga-stone'],
  ['garden-basin', 'pillar-1829'],
]);
export function publicView(key, year) {
  return forModel(neighbours.get(key) ?? key, year);
}
function text(tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  return element;
}

function reading(root, sight, view) {
  const note = notes[sight.key];
  const walk = text('a', 'Встать на это место в прогулке');
  walk.className = 'summer-return';
  walk.href = walkLink(sight, view);
  walk.setAttribute('aria-label', 'Перейти в прогулку · ' + sight.name + ', 1911 год');
  const refs = document.createElement('div');
  refs.className = 'links';
  for (const item of note.citations) {
    const url = new URL(item.href);
    if (url.protocol !== 'https:' || url.username || url.password) continue;
    const source = text('a', item.title);
    source.append(text('small', item.credit));
    source.href = url.href;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    refs.append(source);
  }
  root.append(text('p', note.fact), text('p', note.choice), text('p', note.limit), walk, refs);
}

export function sightNote(root, sight, view) {
  root.hidden = !sight;
  root.replaceChildren();
  if (!sight) return;
  root.append(text('h3', sight.name + ' · лето 1911 года'));
  reading(root, sight, view);
}

export function listSights(root, year, view, visit, missing) {
  root.replaceChildren();
  root.hidden = !activeIn(year);
  if (root.hidden) return;
  root.append(text('h3', 'Стрелка летом 1911 года'));
  for (const sight of sights) {
    if (sight.model && missing?.has(sight.model)) continue;
    const line = document.createElement('section');
    line.dataset.strelka = sight.key;
    const button = text('button', sight.name);
    button.type = 'button';
    button.addEventListener('click', () => visit(sight));
    const details = document.createElement('details');
    const summary = text('summary', 'Об этом месте');
    summary.setAttribute('aria-label', 'Об этом месте · ' + sight.name);
    details.append(summary);
    reading(details, sight, view);
    line.append(button, details);
    root.append(line);
  }
}

// A shore has no atlas row. Open the corresponding description in Places,
// without assigning a building selection to an unrelated nearby object.
export function openReading(root, sight) {
  const section = Array.from(root.children).find((el) => el.dataset.strelka === sight.key);
  if (!section) return;
  section.querySelector('details').open = true;
  section.querySelector('summary').focus({ preventScroll: true });
  section.scrollIntoView({ block: 'start' });
}

// Share the actual 1911 geometry with the orbit viewer. Coarse old envelopes
// and registered original models remain available for other calendar entries.
export function portrait(form, angle) {
  const main = form.portraitVertices ? form.data.subarray(0, 4 * form.portraitVertices) : form.data;
  const buffers = [main, ...(form.addition ? [form.addition.data] : [])];
  const body = new Float32Array(7 * buffers.reduce((n, data) => n + data.length / 4, 0));
  let o = 0;
  for (const data of buffers) {
    const bytes = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
    for (let i = 0; i < data.length; i += 4) {
      body[o++] = data[i];
      body[o++] = data[i + 1];
      body[o++] = data[i + 2];
      const k = 4 * i + 12;
      for (let j = 0; j < 3; j++) body[o++] = bytes[k + j] / 255;
      body[o++] = bytes[k + 3] === 5 ? 0.62 : 0.064;
    }
  }
  return orbitMesh(body, angle);
}
