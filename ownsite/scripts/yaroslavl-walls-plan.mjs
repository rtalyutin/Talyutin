import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stoneBank } from '../yaroslavl-city/wall-history.js';
import { greenGate, nicholasGate, precincts } from '../yaroslavl-city/wall-precincts.js';
import plans from '../docs/yaroslavl-walls-plan.json' with { type: 'json' };

const distance = ([x, y], [a, b]) => Math.hypot(x - a, y - b);

// The generator fits image pixels to local east/north metres. Centre the
// controls to solve two small least-squares problems without a GIS dependency.
function register(plan) {
  const rows = plan.control_xy_east_north;
  assert.equal(rows.length, 10);
  const mean = rows[0].map((_, i) => rows.reduce((sum, row) => sum + row[i], 0) / rows.length);
  const centred = rows.map((row) => row.map((value, i) => value - mean[i]));
  const dot = (i, j) => centred.reduce((sum, row) => sum + row[i] * row[j], 0);
  const xx = dot(0, 0),
    xy = dot(0, 1),
    yy = dot(1, 1);
  const det = xx * yy - xy * xy;
  assert.ok(det > 0, 'Контрольные точки лежат на прямой');
  const fit = (i) => [(yy * dot(0, i) - xy * dot(1, i)) / det, (xx * dot(1, i) - xy * dot(0, i)) / det];
  const [a, b] = fit(2),
    [c, d] = fit(3);
  const [mx, my, east, north] = mean;
  const [width, left, top] = plan.read_window;
  const scale = width / plan.raster[0];
  const fromWindow = ([x, y]) => [east + a * (x - mx) + b * (y - my), north + c * (x - mx) + d * (y - my)];
  const fromPixel = ([x, y]) => fromWindow([x * scale - left, y * scale - top]);
  const toPixel = ([e, n]) => [
    (mx + left + (d * (e - east) - b * (n - north)) / (a * d - b * c)) / scale,
    (my + top + (a * (n - north) - c * (e - east)) / (a * d - b * c)) / scale,
  ];
  const residual = Math.max(...rows.map((row) => distance(fromWindow(row), row.slice(2))));
  assert.ok(residual <= plan.maxResidualMetres, `${plan.filename} · невязка ${residual} м`);
  return { fromPixel, toPixel, residual };
}

function checkBank({ bankMarks, bankToleranceMetres }, transform) {
  assert.equal(new Set(bankMarks.map((mark) => mark.vertex)).size, 8);
  return bankMarks.map(({ pixel, vertex }, i) => {
    const world = transform.fromPixel(pixel);
    assert.ok(distance(transform.toPixel(world), pixel) < 1e-6);
    const error = distance(stoneBank[vertex], world);
    assert.ok(error <= bankToleranceMetres, `Точка ${i + 1} · расхождение ${error.toFixed(1)} м`);
    return error;
  });
}

// The dashed line on the later sheet is a reference trace of the former bank.
function overlay(plan, transform, image) {
  const early = Boolean(plan.bankMarks);
  const [left, top, size] = early ? [1670, 1290, 1370] : [540, 460, 394];
  const scale = 900 / size;
  const point = ([x, y]) => [(x - left) * scale, (y - top) * scale];
  const scene = (xy) => point(transform.toPixel(xy));
  const colour = early ? '#00615b' : '#834411';
  const line = stoneBank.map((xy) => scene(xy).join(',')).join(' ');
  const marks = (plan.bankMarks ?? []).map(({ pixel }, i) => {
    const [x, y] = point(pixel);
    return `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="#ad2432" stroke-width="3"/>
      <text x="${x - 27}" y="${y + 6}" fill="#9d1727">${i + 1}</text>`;
  });
  const gates = [
    [-300.3, 40, 'Власьевская'],
    [698, 2.8, 'Волжская'],
    [-39.4, -264.9, 'Угличская'],
  ];
  if (early) gates.push([...greenGate, 'Зелейная'], [...nicholasGate, 'Никольская (?)']);
  const labels = gates.map(([e, n, name]) => {
    const [x, y] = scene([e, n]);
    return `<circle cx="${x}" cy="${y}" r="5" fill="#192a4a"/>
      <text x="${x + 10}" y="${y - (e === greenGate[0] ? 29 : 10)}" fill="#192a4a">${name}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="990" viewBox="0 0 900 990">
    <rect width="900" height="990" fill="#faf8ef"/>
    <g font-family="DejaVu Sans, sans-serif" fill="#202c39">
      <text x="20" y="34" font-size="24">${early ? 'План XVIII века · И. Тихомиров и К. Смирнов' : 'План 1911 года · издание А. Я. Разроднова'}</text>
      <text x="20" y="66" font-size="17">${early ? 'Зелёная линия — ось вала в модели. Кругами отмечены восемь знаков на плане.' : 'Пунктир показывает, где до перепланировки проходил городской вал.'}</text>
      <svg y="90" width="900" height="900" overflow="hidden">
        <image x="${-left * scale}" y="${-top * scale}" width="${plan.raster[0] * scale}" height="${plan.raster[1] * scale}" href="data:image/jpeg;base64,${image.toString('base64')}"/>
        <polyline fill="none" stroke="${colour}" stroke-width="3" stroke-dasharray="${early ? 'none' : '9 7'}" points="${line}"/>
        <g font-size="17" font-weight="bold" stroke="#fff" stroke-width="4" paint-order="stroke">${marks.join('')}${labels.join('')}</g>
      </svg>
    </g>
  </svg>\n`;
}

const args = process.argv.slice(2);
assert.ok(args.length === 0 || args.length === 2, 'Ожидаются каталог Yaroslavl/data и новый каталог для SVG');
const [data = fileURLToPath(new URL('../docs/fortifications/', import.meta.url)), output] = args;
const original = JSON.parse(readFileSync(join(data, 'shores.json'), 'utf8'));
const files = [];
for (const [id, plan] of Object.entries(plans)) {
  const transform = register(plan);
  console.log(`${plan.filename} · наибольшая невязка ${transform.residual.toFixed(1)} м`);
  if (id === 'xviii') {
    const chapel = precincts
      .find((p) => p.site === 'metropolitan')
      .parts.find((part) => part.kind === 'leonty');
    // Only the west end of the twenty-sazhen stretch has a labelled mark.
    // The other end is explicitly an inference, not another control point.
    for (const [label, pixel, point] of [
      ['Зелейные ворота № 42', [2553, 2273], greenGate],
      ['Церковь Леонтия № 6', [2823, 2096], chapel.points[0]],
    ]) {
      const offset = distance(transform.fromPixel(pixel), point);
      assert.ok(offset <= plan.maxResidualMetres, label);
      console.log(label + ' · расстояние до знака ' + offset.toFixed(1) + ' м');
    }
    const errors = checkBank(plan, transform);
    console.log('Расстояния от знаков до вершин вала в метрах', errors.map((v) => v.toFixed(1)).join(', '));
  }
  {
    for (const key of ['filename', 'sha256', 'raster', 'read_window', 'control_xy_east_north']) {
      assert.deepEqual(plan[key], original[id][key], `Изменилась привязка ${id} · ${key}`);
    }
    const image = readFileSync(join(data, plan.filename));
    assert.equal(createHash('sha256').update(image).digest('hex'), plan.sha256, plan.filename);
    if (output) files.push([`${id}.svg`, overlay(plan, transform, image)]);
  }
}
if (output) {
  mkdirSync(output);
  for (const [name, svg] of files) writeFileSync(join(output, name), svg, { flag: 'wx' });
}
