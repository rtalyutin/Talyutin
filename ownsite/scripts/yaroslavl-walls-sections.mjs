import { meta, natural, earthworks, height } from './yaroslavl-walls-relief.mjs';
import { wallTerrain } from '../yaroslavl-city/wall-terrain.js';
import { phaseAt } from '../yaroslavl-city/wall-history.js';
import { fitWall, wallLibrary } from '../yaroslavl-city/wall-layout.js';

// Slice actual mesh triangles at a small non-lattice offset. This avoids
// drawing the diagonal of every coplanar quad as a structural seam.
function section(model, plane) {
  const { data } = model;
  const paths = [];
  for (let i = 0; i < data.length; i += 12) {
    const cuts = [];
    for (let edge = 0; edge < 3; edge++) {
      const a = i + 4 * edge,
        b = i + 4 * ((edge + 1) % 3);
      const u = data[a + plane],
        v = data[b + plane];
      if (u < 0.033 === v < 0.033) continue;
      const t = (0.033 - u) / (v - u);
      const at = (k) => +(data[a + k] * (1 - t) + data[b + k] * t).toFixed(3);
      cuts.push([at(1 - plane), -at(2)]);
    }
    if (cuts.length === 2) paths.push('M' + cuts[0] + 'L' + cuts[1]);
  }
  return paths.join('');
}

export function sections() {
  const forms = wallLibrary();
  const samples = [
    ['early', 'Мыс · 1010', 'Клети с засыпкой', 0],
    ['logs', 'Посад · 1655', 'Срубная стена', 0],
    ['masonry', 'Монастырь · 1735', 'Боевая галерея', 0],
    ['stone-gate', 'Которосль · 1735', 'Проезд в башне', 1],
    ['low-masonry', 'Которосль · 1810', 'Пониженная ограда', 0],
  ];
  const plots = samples.map(([kind, title, caption, axis], i) => {
    const form = forms.get(kind).study;
    const height = +form.top.toFixed(1);
    return `<g transform="translate(${120 + 230 * i} 0)">
<text y="90" font-weight="bold">${title}</text><text y="114">${caption}</text>
<path d="M-102 380h204" stroke="#887452"/>
<path transform="translate(0 380) scale(19)" d="${section(form, axis)}" fill="none" stroke="#144244" stroke-width=".054"/>
<text y="${360 - 19 * height}" fill="#9e421d">${String(height).replace('.', ',')} м</text></g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1160" height="480" viewBox="0 0 1160 480" role="img">
<title>Поперечные разрезы модулей стен и проездной башни</title>
<rect width="1160" height="480" fill="#faf8ef"/>
<g font-family="DejaVu Sans,sans-serif" fill="#193739" font-size="16">
<text x="20" y="41" font-weight="bold" font-size="23">Разрезы в масштабе модели</text>
<g text-anchor="middle">${plots.join('\n')}</g>
<text x="20" y="452">Линия земли условна. Ниже неё показан запас для сопряжения модели с рельефом.</text>
<path d="M990 445h95m-95 -5v10m95 -10v10" stroke="#193739" stroke-width="2"/><text x="1095" y="451">5 м</text>
</g></svg>\n`;
}

// Cross sections are drawn at true aspect, at the same XY as the WebGL
// placements. All four cuts share a 68 m horizontal window.
export function profiles(records) {
  const library = wallLibrary();
  const samples = [
    ['Вал у Волги · 1735', 3239, 1735],
    ['Берег у оврага · 1655', 41732, 1655],
    ['Поворот у Угличских ворот · 1735', 14350, 1735],
    ['Настил бокового подъезда · 1735', 42551, 1735],
  ];
  const plots = samples.map(([title, id, year], index) => {
    const grid = wallTerrain(meta, earthworks, year, natural) ?? earthworks.values;
    const level = (x, y) => height(grid, x, y);
    const r = records.get(id),
      phase = phaseAt(r, year);
    const [x, y, z, angle] = r ? fitWall(r, phase, level) : [-325.4, 16.8, 19, (23.3 * Math.PI) / 180];
    const draw = r ? section(library.get(phase.kind).form, 0) : 'M-16.6,0H16.6V.42H-16.6Z';
    const yaw = r ? angle + Math.PI / 2 : angle;
    const h = Array.from({ length: 137 }, (_, i) => {
      const t = i * 0.5 - 34;
      return t + ',' + (z - level(x + Math.cos(yaw) * t, y + Math.sin(yaw) * t)).toFixed(2);
    });
    const left = 8 + (index % 2) * 576,
      top = 14 + Math.floor(index / 2) * 310;
    return `<g transform="translate(${left} ${top})">
<text x="12" y="24" font-size="21" font-weight="bold">${title}</text>
<text x="12" y="49">№ ${id} · ${x.toFixed(1)} м, ${y.toFixed(1)} м · ось сечения ${Math.round(((yaw * 180) / Math.PI + 360) % 360)}°</text>
<g transform="translate(284 184) scale(7.5)">
<path d="${draw}" stroke="#0a4b52" stroke-width=".2" fill="none"/>
<path d="M${h.join('L')} V14H-34Z" fill="#dcc69a" fill-opacity=".72"/>
<path d="M${h.join('L')}" fill="none" stroke="#7f461d" stroke-width=".26"/>
</g></g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1160" height="694" viewBox="0 0 1160 694" role="img">
<title>Четыре сечения укреплений по высотам веб-атласа</title>
<rect width="1160" height="694" fill="#faf8ef"/>
<g font-family="DejaVu Sans,sans-serif" fill="#193739" font-size="16">
${plots.join('\n')}
<text x="24" y="655">Высоты по сетке атласа. Угол отсчитан от востока к северу. На последнем сечении показан уровень настила.</text>
<text x="24" y="679">Масштаб по вертикали и горизонтали одинаков.</text>
<path d="M978 673h75m-75 -6v12m75 -12v12" stroke="#193739" stroke-width="2"/><text x="1067" y="679">10 м</text>
</g></svg>\n`;
}
