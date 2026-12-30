import { semyonExit } from './wall-passages.js';
import { buildingStages } from './uprava-quarter.js';
import { details } from './uprava-details.js';

// Surveyed streets and the plan of 1998 use local east/north metres.
// The last turn beside 19-A is essential: a diagonal would cross the wing.
export const gate = [-48.91, 662.41];
export const approach = [gate, [-62, 652.5], [-73, 643], [-74, 635], [-70.7, 628], [-71.1, 627]];
const back = [
  [-87.75, 610.14],
  [-82.89, 608.17],
  [-77.14, 606.04],
  [-89.96, 605.23],
  [-85.25, 601.39],
  [-92, 599.62],
  [-94.41, 594.05],
  [-88, 592.69],
  [-96.66, 587.79],
];
const corner = [
  [-89.43, 667.51],
  [-91.7, 662.82],
  [-93.88, 658.28],
  [-83.12, 659.56],
  [-88.42, 655.35],
  [-82.39, 652.07],
  [-76.05, 652.52],
];
const street = [
  [-65.21, 686.42],
  [-60.8, 681.78],
  [-56.01, 677.1],
  [-51.26, 672.06],
  [-42.59, 659.94],
  [-38.44, 653.9],
  [-34.98, 648.66],
  [-31.25, 643.85],
];

// Keep placement and collision data independent of camera and level of detail.
export function gardenLayout(year) {
  if (year < 1659) return;
  const { manor, avenue, annex, joined, school, flats, house, modern } = buildingStages(year);
  const arch = year >= 2020,
    expanded = year >= 1847,
    late = year >= 1998,
    winter = year === 2026;
  const plots = [],
    ways = [],
    trees = [],
    fences = [],
    sheds = [],
    crops = [],
    barriers = [];
  const patch = (material, ...points) => plots.push([material, points]);
  const way = (material, width, ...points) => ways.push([material, width, points]);
  const plant = (x, y, height, type = 'lime') => {
    const seed = Math.round(x * 1579 + y * 571);
    trees.push([x, y, height * (1 + 0.085 * Math.sin(seed)), type, seed]);
    barriers.push([x, y, x, y, height * 0.02]);
  };
  function line(type, ...points) {
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1],
        [x, y] = points[i];
      fences.push([a, b, x, y, type]);
      barriers.push([
        a,
        b,
        x,
        y,
        type === 'plaster' || type === 'screen' ? 0.27 : type === 'wall' ? 0.23 : 0.09,
      ]);
    }
  }
  function strip(x, y, angle, width, depth, building) {
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const ring = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([u, v]) => [x + (u * width * c - v * depth * s) / 2, y + (u * width * s + v * depth * c) / 2]);
    patch(building ? 'yard' : 'beds', ...ring);
    if (building) {
      sheds.push([x, y, angle, width, depth]);
      ring.forEach(([a, b], i) => barriers.push([a, b, ...ring[(i + 1) % 4], 0.08]));
    } else crops.push([x, y, angle, width, depth]);
  }
  // A planted strip remained behind the residence even after the school
  // took the south garden. Only the late positions are drawn from a survey.
  if (year >= 1770) {
    patch('orchard', [-98, 611], [-88, 616], [-72, 606], [-89, 587], [-101, 584], [-104, 592]);
    for (const [i, [x, y]] of back.entries()) {
      if (!late && (i === 1 || i === 3 || i === 7)) continue;
      // The old lime 41211 occupies this cluster from 1874 onwards.
      if (i === 4 && (year < 1787 || year >= 1874)) continue;
      plant(x, y, late ? 7.2 : 5.3, late ? 'lime' : 'apple');
    }
  }
  if (!school) {
    patch('orchard', [-97, 602], [-70, 605], [-56, 616], [-43, 598], [-74, 573], [-90, 585]);
    if (manor) {
      for (const [x, y] of [
        [-80, 589],
        [-73, 594],
        [-66, 599],
        [-62, 602.5],
        [-73, 585],
        [-66, 590],
        [-59, 595],
        [-52, 600],
      ])
        plant(x, y, 5.9, 'apple');
      way('trail', 1.45, [-93, 622], [-96, 612], [-89, 598], [-79, 581], [-73, 575]);
      way('trail', 1.4, [-90, 597], [-79, 600], [-67, 606], [-61, 612]);
      strip(-90.7, 632, 0.67, 8, 5, true);
      way('earth', 2.2, [-92.4, 634.1], [-88, 640], [-77, 641]);
    }
    if (expanded) {
      patch('turf', [-60, 622], [-29, 634], [-5, 597], [-39, 574], [-52, 593]);
      for (const [x, y] of [
        [-51, 613],
        [-45, 618],
        [-39, 623],
        [-45, 606],
        [-39, 611],
        [-33, 616],
        [-27, 621],
      ])
        plant(x, y, 5.1, 'apple');
      line('wood', [-34.2, 642.3], [-25, 629.4], [-14.5, 614.5]);
      line('wood', [-11.2, 609.8], [-1.3, 595.6]);
      way('earth', 2.5, [-10, 614], [-24, 604], [-43, 591], [-55, 582]);
      strip(-35, 599, 0.62, 14, 7, false);
      strip(-24, 590, 0.62, 16, 8, false);
      strip(-42, 585, 0.62, 11, 6, false);
      strip(-15, 601, 2.2, 9, 5, true);
    } else {
      strip(-53, 610, 0.51, 10, 6, false);
      if (year >= 1770) strip(-65, 580, 0.68, 12, 6, false);
    }
  } else {
    patch(flats ? 'square' : 'yard', [-47, 610], [-29, 588], [-50, 573], [-61, 591]);
    way(flats ? 'asphalt' : 'gravel', 3.3, [-38, 605], [-34, 592], [-50, 578], [-62, 574]);
    patch('turf', [-50, 599], [-37, 592], [-46, 583], [-56, 590]);
    plant(-48, 590, 7.3);
    plant(-53, 586, 6);
  }
  if (!manor) {
    // The scattered posad buildings already provide the irregular frontage.
    patch('yard', [-87, 628], [-73, 643], [-56, 631], [-66, 617], [-83, 616]);
    way('earth', 2.65, [-48, 652], [-65, 637], [-76, 633], [-83, 619], [-89, 600]);
    line('wood', [-88, 647], [-102, 625], [-108, 610]);
    line('picket', [-79, 636], [-99, 625]);
    strip(-90, 627, -1.28, 7, 5, true);
    if (year >= 1770) way('trail', 1.6, [-75, 633], [-73, 622]);
  } else {
    const lane = flats ? 'gravel' : 'earth';
    // Keep the space behind 19-A open. The 1998 plan shows a later, longer
    // street wing here than either predecessor.
    patch(flats ? 'gravel' : 'yard', [-90, 643], [-70, 657], [-48, 644], [-60, 619], [-76, 617], [-92, 627]);
    patch('turf', [-96, 650], [-91, 674], [-74, 654], [-81, 648]);
    patch('turf', [-85, 626], [-95, 629], [-92, 607], [-86, 615]);
    way(
      flats ? 'asphalt' : lane,
      4.6,
      [-41, 668.2],
      ...approach.slice(0, 3),
      [-81, 640],
      [-87, 628],
      [-89, 616]
    );
    way(flats ? 'paving' : 'gravel', 2.7, ...approach.slice(2), house ? [-72.03, 624.52] : [-73.1, 621.8]);
    way(lane, 2.2, [-62, 652.5], [-67, 657.6]);
    way(lane, 2.1, [-60, 651.5], joined ? [-59, 643] : [-60.2, 642.8]);
    way(lane, 2.2, [-81, 640], [-91, 648], [-97.8, 657]);
    if (!flats) {
      way('trail', 1.2, [-77, 640], [-81, 631], [-86, 622], [-89, 616]);
      way('trail', 1.2, [-74, 643], [-79, 641], [-86, 630], [-88, 622]);
    }
    if (annex) {
      line(arch ? 'plaster' : 'wall', [-53, 668.72], [-50.27, 664.03]);
      line(arch ? 'plaster' : 'wall', [-47.63, 660.66], [-44.11, 656.41]);
      if (!joined) line('picket', [-39.83, 650.35], [-38.44, 648.38]);
    } else {
      line('wood', [-53, 668.72], [-50.27, 664.03]);
      line('wood', [-47.63, 660.66], [-28, 634]);
    }
    line('wall', [-91.2, 677.48], [-96.64, 660.16]);
    if (!flats) line('wood', [-99.17, 655.04], [-106.08, 634.53]);
    else line('wall', [-99.17, 655.04], [-98.52, 651.03]);
    if (school) line(arch ? 'plaster' : 'screen', [-34.16, 642.32], [-28.42, 634.15]);
    if (avenue && !flats) line('picket', [-113.24, 618.9], [-121.37, 601.15]);
    for (const [i, [x, y]] of corner.entries()) if (late || i % 2 === 0) plant(x, y, late ? 8.8 : 6.5);
    if (late) for (const [x, y] of street) plant(x, y, 6.2);
    if (flats) {
      way('asphalt', 3.4, [-89, 616], [-97, 600], [-104, 586], [-112, 577]);
      way('paving', 1.65, [-89, 617], [-96, 620]);
    }
    if (modern) {
      // The 2013 photo shows only the front fence. Leave an open pedestrian
      // gate on the actual axis of the porch, without inventing a rear fence.
      line('iron', [-79.1, 631.24], [-71.95, 628.45]);
      line('iron', [-69.4, 627.46], [-62.8, 624.89]);
      plant(-77.5, 627.75, 5.9, 'spruce');
      plant(-74.72, 627.15, 3.8, 'spruce');
      plant(-67.8, 623.8, 3.6, 'spruce');
    }
  }
  if (avenue) {
    // Separate service garden from the neighbouring holdings, keeping the
    // west access and the open end between the school wings.
    if (!flats) {
      patch('turf', [-117, 602], [-111, 617], [-96, 624], [-93, 605], [-100, 585], [-115, 590]);
      line('picket', [-120.3, 579.7], [-103, 579], [-93, 582]);
      plant(-104, 607, 7.3);
      plant(-107, 600, 6.6);
      plant(-101, 592, 6);
      way('trail', 1.8, [-114, 603], [-109, 605], [-99, 598], [-98, 588], [-104, 580]);
      way('trail', 1.6, [-114, 603], [-106, 610], [-96, 612], [-89, 616]);
    }
    if (school) {
      patch('turf', [-96, 580], [-82, 592], [-67, 570], [-81, 561]);
      plant(-83, 570, 6.1);
      plant(-88, 575, 8.2);
      plant(-75, 570, 7.8);
      way(flats ? 'asphalt' : 'earth', 2.8, [-62, 574], [-71, 569], [-83, 561], [-94, 568], [-103, 572]);
      way(flats ? 'paving' : 'gravel', 1.65, [-66, 609], [-61, 615], [-55, 620], [-45, 626]);
      way(flats ? 'paving' : 'earth', 1.6, [-71, 631], [-61, 617], [-68, 610]);
      way(flats ? 'gravel' : 'trail', 1.6, [-89, 616], [-92, 609], [-96, 601], [-102, 582]);
    } else {
      line('picket', [-90, 584], [-76, 570], [-61, 562], [-51, 568]);
      way('trail', 1.4, [-73, 575], [-61, 570], [-55, 582], [-57, 595], [-62, 611], [-69, 627]);
      if (expanded) {
        line('wood', [-1.3, 595.6], [-20, 580], [-41, 567], [-51, 568]);
        line('picket', [-60, 614], [-47, 598]);
        way('trail', 1.4, [-55, 582], [-49, 588], [-39, 595], [-21, 608]);
      }
    }
  }
  if (year >= 1778) {
    // The two street verges continue beyond the gate. There is no through
    // driveway across the courtyard.
    const paving = flats ? 'asphalt' : year >= 1900 ? 'gravel' : 'earth';
    const cornerRoad = [-64, 700];
    if (year < 1821) way(paving, 3.4, semyonExit, cornerRoad);
    way(paving, 10.6, cornerRoad, [-44, 674], [-25, 647], [-9, 624], [11, 595]);
    way(flats ? 'paving' : 'sand', 2.15, [-64.2, 693], [-46, 670], [-28, 645.6], [5, 596]);
    if (avenue) {
      way(paving, 7.6, [-142, 567], [-120, 615], [-99, 660], [-87, 687]);
      if (year < 1830) {
        patch('turf', [-122, 689], [-165, 595], [-145, 575], [-101, 687]);
        way('sand', 5, [-161, 595], [-133, 655], [-114, 695]);
        for (let j = 0; j < 9; j++) plant(-153 + j * 5, 594 + j * 11, year < 1828 ? 3.4 : 4.7);
      }
    }
  }
  const visits = !annex
    ? []
    : [
        ['uprava-gate', 'Ворота усадьбы на Ильинской', gate[0], gate[1], -129, -3],
        ['uprava-court', house ? 'Дом служащих со двора' : 'Флигель со двора', -79, 639, 166, -4],
      ];
  // The material texture may be shared only when both ground plans agree.
  const key = JSON.stringify([plots, ways]);
  return {
    key,
    plots,
    ways,
    trees,
    fences,
    sheds,
    crops,
    barriers,
    visits,
    winter,
    arch,
    earthWays: flats ? [] : ways,
  };
}

// Row zero is the non-selectable landscape. Keep crowns, trunks and roofs
// on the distant pass. Fine ironwork and vegetable beds are near details.
export function gardenMesh(layout, level, near) {
  const vertices = [];
  const kit = details(([r, g, b, kind = 14], a, b1, c, d) => {
    const color = r | (g << 8) | (b << 16) | (kind << 24);
    for (const [x, y, z] of d ? [a, b1, c, c, d, a] : [a, b1, c]) vertices.push(x, y, z, color, 0);
  });
  if (!near) {
    for (const [x, y, h, type, seed] of layout.trees)
      kit.tree(x, y, level(x, y), h, type, seed, layout.winter);
    for (const [x, y, ...rest] of layout.sheds) kit.shed(x, y, level(x, y), ...rest);
  } else {
    if (layout.arch) kit.arch(...gate, level(...gate), Math.atan2(-3.37, 2.64));
    for (const [x, y, u, v, type] of layout.fences) kit.fence(x, y, level(x, y), u, v, level(u, v), type);
    for (const [x, y, a, w, d] of layout.crops) kit.beds(x, y, level(x, y), a, w, d, layout.winter);
  }
  const mesh = new Float32Array(vertices);
  const words = new Uint32Array(mesh.buffer);
  for (let i = 3; i < mesh.length; i += 5) words[i] = vertices[i];
  return mesh;
}
