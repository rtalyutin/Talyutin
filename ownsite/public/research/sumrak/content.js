import { CALIBRATION } from './model.js';

const relations = ['present', 'visible', 'claimed'];
const text = (value) => typeof value === 'string' && value.trim().length > 0;
const layer = (id) => Number.isInteger(id) && id >= 1 && id <= 7;

function check(valid, field) {
  if (!valid) throw new TypeError(`Ошибка справочника Сумрака в поле ${field}`);
}

function list(values, predicate, name, required = false) {
  check(Array.isArray(values) && (!required || values.length) && values.every(predicate), name);
}

function index(records, name, validId = text) {
  check(Array.isArray(records), name);
  const items = new Map();
  for (const record of records) {
    check(validId(record.id) && !items.has(record.id), `${name}.id (${record.id})`);
    items.set(record.id, record);
  }
  return items;
}

function checkStatus(item, sources) {
  check(['scene', 'statement'].includes(item.status), item.id + '.status');
  if (item.status === 'statement') check(text(item.speaker), item.id + '.speaker');
  if (item.conflictGroup !== undefined) check(text(item.conflictGroup), item.id + '.conflictGroup');
  list(item.sourceIds, (id) => sources.has(id), item.id + '.sourceIds', true);
}

function checkObservation(item, catalog) {
  checkStatus(item, catalog.bySource);
  const { id, measurement } = item;
  check(catalog.bySubject.has(item.subjectId), id + '.subjectId');
  check(text(item.property) && text(item.summary) && text(item.unknown), id);
  check(item.observer === null || text(item.observer), id + '.observer');
  check(['listed', 'all', 'unknown'].includes(item.scope), id + '.scope');
  check(['present', 'clear-sight', 'account'].includes(item.viewMode), id + '.viewMode');
  check(['visible', 'seen', 'claimed', 'estimate'].includes(item.relation), id + '.relation');
  list(item.observerLayers, layer, id + '.observerLayers');
  list(item.manifestLayers, layer, id + '.manifestLayers', item.scope === 'listed');
  list(item.experimentIds, (mode) => ['tour', 'clocks', 'lab'].includes(mode), id + '.experimentIds');
  if (measurement === null) return;
  check(
    measurement &&
      Number.isFinite(measurement.value) &&
      [measurement.process, measurement.unit, measurement.frame].every(text) &&
      Number.isFinite(measurement.uncertainty) &&
      measurement.uncertainty >= 0,
    id + '.measurement'
  );
  list(
    measurement.sourceIds,
    (source) => item.sourceIds.includes(source),
    id + '.measurement.sourceIds',
    true
  );
}

function checkCreature(creature, catalog) {
  const { id, traits, layerLinks } = creature;
  check(text(creature.name) && text(creature.summary) && text(creature.unknown), id);
  if (creature.unknownLabel !== undefined) check(text(creature.unknownLabel), id + '.unknownLabel');
  check(['group', 'unique'].includes(creature.kind), id + '.kind');
  list(creature.aliases, text, id + '.aliases');
  list(creature.exampleSubjectIds, (subject) => catalog.bySubject.has(subject), id + '.exampleSubjectIds');
  const byTrait = index(traits, id + '.traits');
  check(byTrait.size, id + '.traits');
  for (const trait of traits) {
    checkStatus(trait, catalog.bySource);
    check(text(trait.label) && text(trait.value), id + '.' + trait.id);
    list(
      trait.evidenceIds,
      (entry) => catalog.byObservation.has(entry),
      id + '.' + trait.id + '.evidenceIds'
    );
  }
  list(
    layerLinks,
    (link) => byTrait.has(link.traitId) && relations.includes(link.relation),
    id + '.layerLinks'
  );
  for (const link of layerLinks) list(link.layers, layer, id + '.layers', true);
}

// A sighting of an individual belongs on its taxon's card but does not become a trait.
function subjectChain(subject, catalog) {
  const seen = new Set();
  for (let item = subject; item; item = catalog.bySubject.get(item.taxonId)) {
    check(!seen.has(item.id), item.id + '.taxonId');
    seen.add(item.id);
    check(text(item.name) && text(item.kind), item.id);
    check(item.creatureId === null || catalog.byCreature.has(item.creatureId), item.id + '.creatureId');
    check(
      item.taxonId === null || catalog.bySubject.get(item.taxonId)?.kind === 'taxon',
      item.id + '.taxonId'
    );
  }
  return seen;
}

// Build fresh reverse indexes without modifying the input, including in editor previews.
export function createCatalog(raw) {
  check(raw.schemaVersion === '1.0', 'schemaVersion');
  const catalog = {
    ...raw,
    bySource: index(raw.sources, 'sources'),
    byLayer: index(raw.layers, 'layers', layer),
    bySubject: index(raw.subjects, 'subjects'),
    byObservation: index(raw.observations, 'observations'),
    byCreature: index(raw.creatures, 'creatures'),
  };
  const { byLayer, bySource, byCreature, bySubject, byObservation } = catalog;
  check(byLayer.size === 7, 'layers');
  check(byObservation.has(CALIBRATION.sceneId), 'calibration.sceneId');
  list(CALIBRATION.sourceIds, (id) => bySource.has(id), 'calibration.sourceIds', true);
  for (const source of catalog.sources) {
    check([source.title, source.locator, source.kind, source.checked].every(text), source.id);
    check(text(source.url) && new URL(source.url).protocol === 'https:', source.id + '.url');
    bySource.set(source.id, {
      ...source,
      traits: [],
      creatures: new Set(),
      layers: [],
      observations: [],
      calibration: CALIBRATION.sourceIds.includes(source.id) ? CALIBRATION : null,
    });
  }
  for (const entry of catalog.layers) {
    check(text(entry.summary), 'layers.summary');
    list(entry.sourceIds, (id) => bySource.has(id), 'layers.sourceIds', true);
    for (const id of entry.sourceIds) bySource.get(id).layers.push(entry.id);
    byLayer.set(entry.id, { ...entry, observations: [] });
  }
  const chains = new Map(catalog.subjects.map((item) => [item.id, subjectChain(item, catalog)]));
  for (const item of catalog.observations) {
    checkObservation(item, catalog);
    for (const id of item.sourceIds) bySource.get(id).observations.push(item);
    for (const entry of byLayer.values()) {
      if (
        item.scope === 'all' ||
        item.observerLayers.includes(entry.id) ||
        item.manifestLayers.includes(entry.id)
      ) {
        entry.observations.push(item);
      }
    }
  }
  for (const creature of catalog.creatures) {
    checkCreature(creature, catalog);
    const evidence = new Set(creature.traits.flatMap((trait) => trait.evidenceIds));
    const observations = catalog.observations.filter(
      (item) =>
        evidence.has(item.id) ||
        [...chains.get(item.subjectId)].some(
          (id) => bySubject.get(id).creatureId === creature.id || creature.exampleSubjectIds.includes(id)
        )
    );
    byCreature.set(creature.id, { ...creature, observations });
    for (const item of observations) {
      for (const id of item.sourceIds) bySource.get(id).creatures.add(creature);
    }
    for (const trait of creature.traits) {
      for (const id of trait.sourceIds) bySource.get(id).traits.push({ creature, trait });
    }
  }
  return catalog;
}

// Select via explicit layer links only. Scene counts, sightings and taxa never add rows.
export function creaturesFor(catalog, layers = []) {
  const rows = [];
  const rank = (link) => relations.indexOf(link.relation);
  for (const creature of catalog.byCreature.values()) {
    const links = creature.layerLinks
      .map((link) => ({ ...link, layers: link.layers.filter((id) => !layers.length || layers.includes(id)) }))
      .filter((link) => link.layers.length)
      .sort((a, b) => rank(a) - rank(b));
    if (!layers.length || links.length) rows.push({ creature, links });
  }
  return rows.sort(
    (a, b) =>
      (layers.length && rank(a.links[0]) - rank(b.links[0])) ||
      a.creature.name.localeCompare(b.creature.name, 'ru')
  );
}
