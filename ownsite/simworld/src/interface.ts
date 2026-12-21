export function element<T extends HTMLElement = HTMLElement>(id: string) {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Отсутствует #${id}`);
  return node as T;
}

export const percent = (p: number, digits = 1) => `${(p * 100).toFixed(digits).replace('.', ',')}%`;
export const count = (n: number) => String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1\u202f');
export const reefName = ['Лунный риф', 'Янтарный риф'] as const;
export type Coast = 0 | 1;

export const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
export const notes = ['низко · низко', 'низко · высоко', 'высоко · низко', 'высоко · высоко'];

export function motif(call: number) {
  const first = (call & 2) === 0 ? 28 : 12;
  const second = call % 2 === 0 ? 28 : 12;
  return `<svg viewBox="0 0 84 40" class="motif" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
    <path d="M5 12H79M5 28H79" opacity=".22" stroke-dasharray="2 4"/>
    <path d="M22 ${first} Q 40 ${(first + second) / 2 - 5} 62 ${second}" stroke-width="1.5"/>
    <g fill="currentColor"><circle cx="22" cy="${first}" r="5"/><circle cx="62" cy="${second}" r="5"/></g>
  </svg>`;
}

export function twoNotes(call: number) {
  const steps = [call >> 1, call & 1];
  let path = '';
  for (let i = 0; i < 91; i++) {
    const x = i * 2;
    const width = i < 45 ? 0 : 1;
    const distance = Math.abs(i - (width === 0 ? 26 : 64));
    const offset = (steps[width] === 1 ? -1 : 1) * 13;
    const amp = Math.exp(-0.008 * distance ** 2);
    const y = 34 + amp * (offset + 15 * Math.sin(i * 1.35));
    path += `M${x} ${(y - 1 - amp * 4).toFixed(1)}v${(2 + amp * 8).toFixed(1)}`;
  }
  return `<svg class="wave" viewBox="-4 -2 188 72" aria-hidden="true">
  <path d="${path}" fill="none" stroke="currentColor" stroke-opacity=".46" stroke-linecap="round" stroke-width="1.25"/>
  ${steps
    .map((high, i) => {
      const x = 52 + 76 * i,
        y = high ? 18 : 50;
      return `<circle cx="${x}" cy="${y}" r="11" fill="currentColor" opacity=".15"/><circle class="note" cx="${x}" cy="${y}" r="5.6" fill="currentColor"/>`;
    })
    .join('')}</svg>`;
}
