import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolve } from 'node:path';
import { inspectCalendar } from './studio-strelka-calendar.mjs';

// This function runs inside the local production entry point. Inspect the
// renderer input after growth, layout overrides, collision and tree filters.
async function observe() {
  const { world, years, place, renderer, camera, Footprints, Streets } = globalThis.historyTest();
  const controller = new AbortController();
  // Exercise the real GPU draw-list builder with each of the two validated
  // survey sources. Keep the streamed data local to this test.
  const tile = 'city3d-tile-95.bin';
  const survey = await world.detail(tile, controller.signal);
  const detail = { facades: survey.facades, count: survey.length / 5 };
  const shell = renderer.houses.streets.find((s) => s.name === tile).batch;
  const seen = new Set(),
    errors = [];
  const snapshots = {};
  let previous = [];
  const canopy = world.groups
    .find(({ key }) => key === 'garden-lime')
    .rows.filter((id) => place(id)[6] === 'green-garden');
  const hash = async (bytes) => new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)).toHex();
  const nothingMoved = await hash(world.fields),
    terrain = await hash(world.base.values);
  const crossings = world.groups
    .filter(({ key }) => ['volga-wood', 'volga-columns', 'volga-stone'].includes(key))
    .flatMap(({ rows }) => rows);
  const sampleYears = new Set([
    1150, 1235, 1350, 1450, 1550, 1650, 1680, 1750, 1819, 1820, 1825, 1831, 1853, 1860, 1910, 1915, 1941,
    1961, 1968, 1975, 1980, 2025, 2026,
  ]);
  const tower = world.groups.find(({ key }) => key === 'volga').rows[0];
  const towerIds = [41782, 42565, 41781];
  const towerWalks = new Set([
    1668, 1669, 1705, 1710, 1810, 1815, 1820, 1832, 1848, 1855, 1857, 1911, 1941, 2025, 2026,
  ]);
  // Independent of the reconstruction's transform and path vertices.
  const axis = Math.atan2(10, 21);
  const gate = (x, y = 0) => [
    698.24852 + x * Math.cos(axis) - y * Math.sin(axis),
    2.93342 + x * Math.sin(axis) + y * Math.cos(axis),
  ];
  const gateWalk = (streets, path, tier = 'ground') => {
    const [x, y] = path[0];
    if (!streets.walkable(x, y, 0, tier)) return false;
    const view = { x, y, heading: 0, tier };
    for (const [east, north] of path.slice(1)) {
      streets.move(view, east - view.x, north - view.y);
      if (view.tier !== tier || Math.hypot(view.x - east, view.y - north) > 0.01) return false;
    }
    return true;
  };
  const foregate = [gate(-11), gate(12.5), gate(12.5, 11)];
  const straight = [gate(-11), gate(19)];
  const innPath = [gate(-11, 16.9), gate(0, 19), gate(12, 20)];
  const bypass = [
    gate(-26, 13.77),
    gate(-10, 13.77),
    gate(-5, 14.4),
    gate(-1.6, 16.12),
    gate(1, 18.87),
    gate(2.67, 22.67),
  ];
  // Independent Y3D1 control line. Neither the placement transform nor
  // the expected chronology is read from the reconstruction calendar.
  const phi = (-42.6 * Math.PI) / 180;
  const point = (t, r = 0) => [
    518 + t * Math.cos(phi) - r * Math.sin(phi),
    -142 + t * Math.sin(phi) + r * Math.cos(phi),
  ];
  const phases = [
    [42547, 'frol-wood', 1536, 1711],
    [42588, 'frol-later', 1715, 1803],
    [42548, 'frol-stone', 1803, 1830],
  ];
  const reversals = [1655, 1817, 1711, 1832, 1655];
  const signatures = new Map();
  const signature = async (epoch) => [
    await hash(epoch.positions),
    await hash(epoch.surface.values),
    epoch.plots,
    [...epoch.models.keys()],
    ...[0, 55].map((r) => (epoch.surface.walkLevel ?? epoch.surface.level)(...point(0, r))),
  ];
  let registeredCrossing, rows, beforeSurvey;
  for (const [index, year] of years.entries()) {
    previous = await world.prepare([index], previous, controller.signal);
    const [{ positions, models, surface, summer, forest, scenery, plots }] = previous;
    const active = (id) => positions[id * 16 + 11] <= year && year < positions[id * 16 + 15];
    const limes = canopy.filter((id) => active(id) && !forest?.omitted.has(id));
    const check = (condition, text) => {
      if (!condition) errors.push([year, text]);
    };
    check(Boolean(summer) === (year === 1911), 'summer district');
    check(Boolean(surface.source) === (year === 1911), 'special grid');
    const towerId = year < 1669 ? undefined : year < 1832 ? 41782 : year < 1848 ? 42565 : 41781;
    for (const id of towerIds) {
      const expected = id === towerId;
      check(
        active(id) === expected && Boolean(models?.has(place(id)[0])) === expected,
        'Volga gate identity ' + id
      );
      if (!expected) continue;
      const [x, y, z, angle] = positions.subarray(16 * id, 16 * id + 4);
      const base = year < 1815 ? 4.6 : year < 1820 ? 7.6 : 10.2;
      check(
        Math.hypot(x - 698.24852, y - 2.93342, z - base) < 0.001 && Math.abs(angle - axis) < 1e-5,
        'Volga gate pose ' + id
      );
    }
    const { fortifications, quarter } = previous[0];
    const showing = [1225, 1230, 1235].includes(year);
    check(active(45514) === showing && quarter.has(45514) === showing, 'house 156');
    check(plots.includes('strelka-house-156') === showing, 'yard 156');
    check(!previous[0].park || previous[0].park.publicId(45514) === 45514, 'house alias');
    check(active(18034) === (year >= 1210 && year < 1221), 'earlier hut');
    check(active(18035) === (year >= 1230 && year < 1238), 'later hut');
    if ([1215, 1224, 1225, 1230, 1235, 1238, 1240].includes(year)) {
      const walls = new Footprints(world, previous[0]);
      check(walls.free(664, -162, 0) === !showing, 'house collision');
      check(walls.free(650, -167, 0) && walls.free(632, -177, 0), 'approaches');
      for (const id of [18034, 18035]) {
        if (!active(id)) continue;
        check(Math.hypot(positions[id * 16] - 665.4, positions[id * 16 + 1] + 176.5) < 0.1, 'hut moved');
      }
      if (showing) {
        const { phase, walls: rings } = quarter.get(45514);
        const height = positions[45514 * 16 + 2];
        for (const [x, y] of rings.flat()) {
          const gap = height - surface.level(x, y);
          check(gap >= -0.00001 && gap < 0.27, 'unsupported foundation');
        }
        const frame = camera(
          { x: 664, y: -162, distance: 39, heading: 71, tilt: 31, mode: 'map' },
          surface,
          1.4
        );
        const { objects, ids } = renderer.houses.list(previous[0], frame, 640);
        const batch = renderer.houses.facades.get(phase.model(false));
        check(
          !ids.includes(45514) && objects.filter((o) => o.batch === batch).length === 1,
          'duplicate house 156'
        );
      }
    }
    check(fortifications.models.has(3239) === (year >= 1665 && year < 1785), 'Volga tower');
    check(fortifications.models.has(14351) === year >= 1580, 'shared masonry');
    // Check public links through the same prepared poses the GPU and walk use.
    for (const [id, from, until, kind] of [
      [45359, 1700, 1778, 'ravine'],
      [45365, 1660, 1711, 'masonry'],
      [45367, 1690, 1795, 'estate'],
      [45400, 1690, 1809, 'leonty'],
      [45429, 1834, 1933, 'parish-gate'],
      [45434, 1766, 1818, 'enclosure'],
      [45460, 1818, 2027, 'kazan-arch'],
      [45508, 1818, 2027, 'kazan-tower'],
    ]) {
      const expected = year >= from && year < until;
      check(active(id) === expected && fortifications.models.has(id) === expected, 'wall pose ' + id);
      check(Boolean(fortifications.rows.get('wall/' + kind)?.includes(id)) === expected, 'wall batch ' + id);
      check(!previous[0].park || previous[0].park.publicId(id) === id, 'garden alias ' + id);
    }
    check(!active(3237) && !active(32363), 'duplicate Semion tower or monastery wall');
    // The survey dates originally put the hotel in 1957 and its modern neighbour in 1822.
    for (const [id, from, until] of [
      [15130, 1937, 2027],
      [45509, 1890, 1973],
      [45510, 1973, 2027],
      [45511, 1834, 1980],
    ]) {
      const expected = from <= year && year < until;
      check(active(id) === expected && quarter.has(id) === expected, 'Volkov square ' + id);
      check(!previous[0].park || previous[0].park.publicId(id) === id, 'Volkov alias ' + id);
    }
    check(active(16271) === year >= 2020, 'Volkov Plaza');
    check(!(active(42584) && active(15130)), 'parish and hotel overlap');
    check(quarter.has(16350) === year >= 1785, 'manor above the former defences');
    check(active(16407) === year >= 1905, 'bakery or combined house');
    check(active(18958) === (year >= 1807 && year < 1957), 'corner predecessor');
    check(quarter.has(16407) === (year >= 1905 && year < 1957), 'bakery mesh');
    check(quarter.has(18958) === (year >= 1850 && year < 1957), 'corner mesh');
    if ([1911, 1918, 1935, 1950, 1955, 1956, 1957, 1962, 2026].includes(year)) {
      const buildings = Object.create(renderer.houses);
      const frame = camera(
        { x: -63, y: 178, distance: 85, heading: -119, tilt: 38, mode: 'map' },
        surface,
        1.4
      );
      for (const batch of [shell, detail]) {
        buildings.ask = (name) => (name === tile ? batch : undefined);
        const { objects, ids } = buildings.list(previous[0], frame, 640);
        const range = batch.facades.find((f) => f.id === 16407);
        const pieces = objects.filter((o) => o.batch === batch);
        const coverage = pieces.reduce(
          (n, { start = 0, length = batch.count }) =>
            n + Math.max(0, Math.min(start + length, range.end) - Math.max(start, range.start)),
          0
        );
        check(
          pieces.length > 0 && coverage === (year < 1957 ? 0 : range.end - range.start),
          'survey shell or tile overlap'
        );
        check(!ids.includes(18958), 'generic merchant duplicates corner');
        for (const id of [16407, 18958]) {
          const key = quarter.get(id)?.phase.model(false);
          const hits = objects.filter((o) => o.batch === buildings.facades.get(key));
          check(hits.length === (year < 1957 ? 1 : 0), 'local batch ' + id);
        }
      }
      const walls = new Footprints(world, previous[0]);
      for (const site of [
        [-53, 170],
        [-68, 190],
      ])
        check(!walls.free(...site, 0), 'wall collision ' + site);
      check(walls.free(-46, 175, 0) && walls.free(-62, 214, 0), 'street approaches');
    }
    if (year >= 1778 && year < 1823) {
      check(surface.bankBase?.grade === 'hollow', 'earthworks without valley');
      check(surface.bankBase?.baseGrid === surface.baseGrid, 'different original grids');
      for (let x = 390.51; x < 600; x += 11)
        check(surface.level(x, -214.22) === surface.bankBase?.level(x, -214.22), 'valley interpolation');
    }
    check(limes.length === (year >= 1885 ? 92 : 0), 'lime count ' + limes.length);
    check(Boolean(models?.has('garden-basin')) === (year >= 1900 && year < 1918), 'bird fountain');
    check(Boolean(models?.has('pillar-1829')) === (year >= 1829 && year < 1931), 'original pillar');
    check(Boolean(models?.has('demidov')) === year >= 2005, 'restored pillar');
    check(!plots.some((k) => k === 'green-garden' || k === 'green-fountain'), 'duplicate garden');
    check(positions.every(Number.isFinite), 'invalid pose');
    if (limes.length) {
      const xy = limes.map((id) => [positions[id * 16], positions[id * 16 + 1]]);
      check(new Set(xy.map(String)).size === 92, 'duplicate tree');
      for (const id of limes) {
        const i = id * 16;
        check(
          positions[i + 6] > 0 &&
            Math.abs(surface.level(positions[i], positions[i + 1]) - positions[i + 2]) < 0.32,
          'lime ' + id
        );
      }
      if (year < 1919) {
        rows ??= JSON.stringify(xy);
        check(JSON.stringify(xy) === rows, 'moved early garden');
      }
    }
    const centre = surface.level(455.099, -214.481);
    const floor = surface.walkLevel ?? surface.level;
    const bed = (t, r = 0) => surface.level(...point(t, r));
    const layers = plots.filter((name) => name.startsWith('frol-'));
    check(layers.length === Number(year >= 1101 && year < 1835), 'Frol land cover');
    if (year < 1101) check(!surface.baseGrid && !scenery, 'early landscape');
    else if (year < 1832) {
      check(surface.grade === (year < 1778 ? 'path' : 'hollow'), 'ravine grade');
      check(Math.abs(centre - 11.82) < 0.1, 'western hollow ' + centre);
      check(bed(0, -100) < 15 && bed(0, 100) < 15, 'both ravines');
      check(year < 1218 ? bed(0) > 18 : bed(0) < 13, 'saddle or connected ditch ' + bed(0));
      if (year < 1778) check(!plots.some((k) => k.startsWith('medveditsa-')), 'early square');
    } else if (year < 1950) check(centre < 11.4, 'unlevelled hollow');
    else check(Math.abs(centre - 11.72) < 0.06, 'playing field');
    if (year === 1780 || year === 1785) {
      const survey = [-10, 0, 10].map((r) => bed(0, r));
      if (year === 1780) beforeSurvey = { era: surface.era, survey };
      else {
        check(surface.era !== beforeSurvey.era, 'survey not replaced');
        check(
          survey.every((h, i) => Math.abs(h - beforeSurvey.survey[i]) <= 0.25),
          '1785 infill'
        );
      }
    }
    const phase = phases.find(([, , from, until]) => year >= from && year < until);
    for (const [id, key] of phases) {
      const expected = phase?.[0] === id;
      check(active(id) === expected && Boolean(models?.has(key)) === expected, 'bridge pose ' + key);
      if (expected) {
        const [x, y, z, angle] = positions.subarray(16 * id, 16 * id + 4);
        check(Math.hypot(x - 518, y + 142, z - 19.5) < 0.01 && Math.abs(angle - phi) < 1e-5, key);
      }
    }
    const second = year === 1788 || year === 1790;
    for (const [r, exists] of [
      [0, Boolean(phase)],
      [55, second],
    ]) {
      const [x, y] = point(0, r);
      check(floor(x, y) === (exists ? 19.5 : bed(0, r)), 'deck elevation at ' + r);
      check(floor(x, y, 'ground') === bed(0, r), 'ground tier at ' + r);
      if (exists) for (const t of [-30, 30]) check(Math.abs(bed(t, r) - 19.5) <= 0.1, 'landing ' + [t, r]);
    }
    const partsAt = (t, r, dy = 0) => {
      const [x, y] = point(t, r);
      return (scenery?.parts ?? []).filter((p) => Math.hypot(p.x - x, p.y - y - dy) < 0.02);
    };
    check(partsAt(0, 55).length === Number(second), 'second deck');
    const works = partsAt(0, 0);
    check(works.filter((p) => p.z > 19).length === Number(year === 1830 || year === 1831), 'excavation');
    check(works.filter((p) => p.z < 13).length === Number(year >= 1788 && year < 1831), 'pond');
    for (const dy of [-4.86, 4.86])
      check(
        partsAt(-46, 31, dy).length === Number(year >= 1646 && year < 1695 && year !== 1658),
        'timber church ' + dy
      );
    check(partsAt(-46, 31).length === Number(year >= 1715 && year < 1820), 'Frol church');
    check(partsAt(-22, -47).length === Number(year >= 1600 && year < 1709 && year !== 1658), 'ditch yard');
    check(partsAt(-67, -14).length === Number(Boolean(phase) && year < 1778 && year !== 1658), 'market');
    check(!active(41762) && !active(41763), 'orphan towers');
    check(active(3244) === (year >= 1663 && year < 1803), 'Zely gate');
    check(fortifications.gates.has(14574) === (year >= 1536 && year < 1658), 'Frol entrance');
    if (reversals.includes(year)) signatures.set(year, await signature(previous[0]));
    if (
      [
        1535, 1536, 1655, 1658, 1711, 1715, 1780, 1785, 1788, 1790, 1800, 1803, 1817, 1829, 1830, 1831, 1832,
      ].includes(year)
    ) {
      const streets = new Streets(world, previous, new Map());
      if (year === 1535 || year === 1655) {
        check(!streets.walkable(...point(27, 8)), 'through wall');
        check(streets.walkable(...point(27)) === (year === 1655), 'through entrance');
      }
      if (year === 1655) check(!streets.walkable(481, -223), 'third entry');
      if (phase || year === 1832) {
        for (const r of second ? [0, 55] : [0]) {
          for (const sign of [-1, 1]) {
            const [x, y] = point(-34 * sign, r);
            const view = { x, y, heading: 132.6, tier: 'ground' };
            for (const t of [0, 34 * sign]) {
              streets.move(view, 0, 34 * sign);
              const [u, v] = point(t, r);
              check(Math.hypot(view.x - u, view.y - v) < 0.01, 'walk ' + [sign, t, r, view.x, view.y]);
              check(view.tier === (t === 0 && phase ? 'frol' : 'ground'), 'walk level ' + [sign, t, r]);
            }
          }
        }
      }
      if (phase) {
        check(!streets.walkable(...point(0, 4.7), 0, 'frol'), 'through parapet');
        check(!streets.walkable(...point(8.4), 0, 'ground'), 'through pier');
        check(streets.walkable(...point(5.5), 0, 'ground'), 'lower path');
        if (second) check(!streets.walkable(...point(0), 0, 'ground'), 'walk on water');
      }
      if (year === 1711)
        check(streets.tier(...point(0)) === 'ground' && streets.walkable(...point(8.4)), 'ghost pier');
      if (year === 1832) {
        for (let t = -30; t <= 30; t += 0.5) check(Math.abs(bed(t) - 19.5) < 0.1, 'uneven square ' + t);
        check(bed(0, -100) < 15 && bed(0, 100) < 15, 'buried side valleys');
      }
    }
    const bridges = crossings.filter(active);
    check(bridges.length === Number(year >= 1820), 'bridge count');
    if (bridges.length) {
      const expected = year < 1831 ? 'volga-wood' : year < 1852 ? 'volga-columns' : 'volga-stone';
      check(place(bridges[0])[0] === expected && models?.has(expected), 'bridge phase');
      const i = 16 * bridges[0];
      if (year >= 1860) {
        const pose = [...positions.slice(tower * 16, tower * 16 + 4), ...positions.slice(i, i + 4)];
        registeredCrossing ??= pose;
        check(
          pose.every((v, j) => Math.abs(v - registeredCrossing[j]) < 0.001),
          'tower or bridge shifted'
        );
      }
      check(
        positions[i + 2] === 16 && surface.level(positions[i], positions[i + 1]) < 8.1,
        'deck above road'
      );
    }
    const roads = plots.filter((k) => k.startsWith('descent-'));
    check(roads.length === Number(year >= 1101 && year !== 1911), 'missing or duplicated descent');
    const walkers = towerWalks.has(year) ? new Streets(world, previous, new Map()) : undefined;
    if (walkers) {
      if (year >= 1855) {
        const toDoor = [gate(-18), gate(-8.3)];
        const open = year >= 1857 && year !== 1911;
        check(gateWalk(walkers, toDoor, 'deck') === open, 'upper Volga entrance');
        if (open) {
          check(gateWalk(walkers, toDoor.toReversed(), 'deck'), 'return from upper landing');
          check(!gateWalk(walkers, [gate(-10), gate(-10, 1.3)], 'deck'), 'through side railing');
          check(!gateWalk(walkers, [gate(-10), gate(-6)], 'deck'), 'through closed door');
        }
      }
      const flank = [gate(0), gate(0, 6)];
      check(gateWalk(walkers, flank) === year < 1669, 'Volga gate side wall');
      if (towerId) {
        const path = year < 1710 ? foregate : year < 1815 ? straight : year < 1820 ? innPath : bypass;
        check(gateWalk(walkers, path) && gateWalk(walkers, path.toReversed()), 'two-way Volga descent');
        if (year < 1710 || year >= 1815) {
          for (const route of [straight, straight.toReversed()]) {
            check(
              walkers.walkable(...route[0], 0, 'ground') && !gateWalk(walkers, route),
              'closed axial exit'
            );
          }
        }
      }
    }
    if (roads.length && (sampleYears.has(year) || walkers)) {
      const walls = walkers?.obstacles[0] ?? new Footprints(world, previous[0]);
      const points = previous[0].plan.gardens[roads[0]].ways[0][2];
      let z = surface.level(...points[0]),
        steep = 0,
        blocked;
      for (let j = 1; j < points.length; j++) {
        const [a, b] = points[j - 1],
          [u, v] = points[j],
          length = Math.hypot(u - a, v - b),
          n = Math.ceil(2 * length);
        for (let k = 1; k <= n; k++) {
          const x = a + ((u - a) * k) / n,
            y = b + ((v - b) * k) / n,
            h = surface.level(x, y);
          steep = Math.max(steep, (Math.abs(h - z) * n) / length);
          if (!walls.free(x, y, 0, 'ground')) blocked ??= [x, y].map(Math.round);
          z = h;
        }
      }
      check(!blocked, 'blocked road at ' + blocked);
      check(steep < (year < 1820 ? 0.24 : 0.16) && z < 5, 'road profile ' + steep);
      if (bridges.length) {
        const i = 16 * bridges[0],
          x = positions[i],
          y = positions[i + 1];
        check(walls.free(x, y, 0, 'deck') && walls.free(x, y, 0, 'ground'), 'crossing');
        check(!walls.free(x - 2.15, y + 4.51, 0, 'ground'), 'abutment');
      }
    }
    const stadium = scenery?.parts.filter((p) => Math.hypot(p.x - 455.099, p.y + 214.481) < 0.01) ?? [];
    check(stadium.length === (year >= 1950 ? 1 : 0), 'stadium count');
    if (year >= 1915 && year <= 1929) check(active(7958) === year < 1929, 'cathedral belfry');
    if ([1885, 1910, 1911, 1915, 1918, 1919, 1931, 1948, 1950, 1962, 1990, 2020, 2025, 2026].includes(year)) {
      // Check the new yard and damaged masonry independently of the
      // existing comparison of changes in the garden and ravines.
      const parts = scenery?.parts ?? [];
      const cape = parts.filter(({ x, y }) => x > 630 && x < 820 && y > -400 && y < -210);
      snapshots[year] = [
        limes.length,
        surface.grade ?? null,
        parts.length - cape.length,
        stadium[0]?.data.length ?? 0,
        cape.length,
      ];
    }
    seen.add(year);
  }
  for (const year of [...reversals, ...reversals.toReversed()]) {
    previous = await world.prepare([years.indexOf(year)], previous, controller.signal);
    if (JSON.stringify(await signature(previous[0])) !== JSON.stringify(signatures.get(year)))
      errors.push([year, 'stale terrain, pose, deck or surface after changing date']);
  }
  // Opposite sides of the comparison can be in one imported terrain era.
  // Change their order and revisit each through the reuse path.
  for (const pair of [
    [1224, 1225],
    [1235, 1238],
    [1225, 2026],
    [1695, 1700],
    [1705, 1710],
    [1810, 1815],
    [1775, 1778],
    [1817, 1818],
    [1819, 1820],
    [1850, 1853],
    [1860, 1911],
    [1911, 1941],
    [1941, 1968],
    [1962, 1964],
    [1833, 1835],
    [1932, 1933],
    [1778, 1785],
    [1780, 1785],
    [1655, 1658],
    [1711, 1715],
    [1817, 1832],
    [1790, 1830],
    [1830, 1790],
    [1910, 1911],
    [1911, 1915],
    [1935, 1937],
    [1944, 1945],
    [1948, 1950],
    [1911, 2026],
    [1950, 1955],
    [1955, 1956],
    [1956, 1957],
    [1970, 1975],
    [1979, 1980],
    [2025, 2026],
  ]) {
    const sequence = pair.map((y) => years.indexOf(y));
    const both = await world.prepare(sequence, previous, controller.signal);
    if (pair[0] === 1705 || pair[0] === 1810) {
      // Comparison mode shares the camera and must respect both sets of walls.
      const combined = new Streets(world, both, new Map());
      if (!gateWalk(combined, pair[0] === 1705 ? foregate : innPath) || gateWalk(combined, straight))
        errors.push([pair, 'Volga comparison lost a common path or crossed a wall']);
    }
    if (pair.includes(1911) && (pair.includes(1860) || pair.includes(1941))) {
      const [x, y] = registeredCrossing.slice(4, 6);
      for (const epoch of both) {
        const obstacles = new Footprints(world, epoch);
        if (!obstacles.free(x, y, 0, 'ground') || !obstacles.free(x, y, 0, 'deck'))
          errors.push([pair, 'upper or lower level interrupted in comparison']);
      }
    }
    if (pair.includes(1790)) {
      const bank = both[pair.indexOf(1790)].surface;
      const cleared = both[pair.indexOf(1830)].surface;
      if (bank.level(-250, 357) <= cleared.level(-250, 357) + 1 || cleared.walkLevel)
        errors.push([pair, 'earthworks or bridge leaked between dates']);
    }
    const before = await Promise.all(both.map((e) => hash(e.positions)));
    const flipped = await world.prepare(sequence.toReversed(), both, controller.signal);
    for (const [i, e] of both.entries()) {
      if (e !== flipped[1 - i] || (await hash(e.positions)) !== before[i])
        errors.push([pair[i], 'comparison mutation']);
    }
    if (both[0].positions.buffer === both[1].positions.buffer) errors.push([pair, 'shared poses']);
    previous = flipped;
  }
  // The actual WebGL transition owns the active camera. Initiate all
  // three loads in one task so the earlier two cannot finish first.
  const { show, travel, screen } = globalThis.historyTest();
  const jump = (year) => {
    const index = years.indexOf(year);
    return show({ dates: { a: index, b: index }, layout: 'one', active: 'a', selected: 0 });
  };
  Object.assign(screen.view, { x: 518, y: -142, distance: 85, heading: 132.6, tilt: 44 });
  const [stone, fire, fill] = await Promise.all([jump(1817), jump(1711), jump(1832)]);
  if (
    stone ||
    fire ||
    !fill ||
    years[renderer.epochs[0].index] !== 1832 ||
    JSON.stringify(await signature(renderer.epochs[0])) !== JSON.stringify(signatures.get(1832))
  )
    errors.push([1832, 'stale frame after interrupted loads']);
  travel('walk');
  for (const [year, tier] of [
    [1832, 'ground'],
    [1655, 'frol'],
  ]) {
    if (year === 1655 && !(await jump(year))) errors.push([year, 'walk transition failed']);
    const { view } = globalThis.historyTest().screen;
    const { surface } = renderer.epochs[0];
    const z = (surface.walkLevel ?? surface.level)(view.x, view.y, view.tier);
    if (view.mode !== 'walk' || view.tier !== tier || Math.hypot(view.x - 518, view.y + 142, z - 19.5) > 0.1)
      errors.push([year, 'walk left the crossing', view.x, view.y, z, view.tier]);
  }
  travel('map');
  if (globalThis.historyTest().screen.view.mode !== 'map') errors.push([1655, 'exit walk']);
  if ((await hash(world.fields)) !== nothingMoved || (await hash(world.base.values)) !== terrain)
    errors.push(['source', 'source arrays changed']);
  return { dates: seen.size, errors, snapshots };
}

test(
  'Both ravines and the garden follow the full atlas calendar, including comparisons',
  { timeout: 300000 },
  async () => {
    const { dates, errors, snapshots } = await inspectCalendar(resolve(import.meta.dirname, '..'), observe);
    assert.equal(dates, 312);
    assert.deepEqual(errors, []);
    assert.equal(new Set([1950, 1990, 2020, 2025, 2026].map((year) => snapshots[year][3])).size, 5);
    assert.equal(snapshots[1885][0], snapshots[1911][0]);
    assert.deepEqual(
      [1910, 1915, 1918, 1919].map((year) => snapshots[year][4]),
      [0, 5, 8, 6]
    );
    assert.equal(snapshots[1910][2], snapshots[1915][2]);
    assert(snapshots[1919][2] > snapshots[1918][2]);
  }
);
