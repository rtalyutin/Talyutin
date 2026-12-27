import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createCatalog, creaturesFor } from '../public/research/sumrak/content.js';

const path = new URL('../public/research/sumrak/catalog.json', import.meta.url);
const fixture = () => JSON.parse(readFileSync(path, 'utf8'));

test('the published catalogue resolves references and keeps claims distinct from sightings', () => {
  const catalog = createCatalog(fixture());
  assert.equal(catalog.sources.length, 15);
  assert.equal(catalog.observations.length, 16);
  assert.deepEqual(
    creaturesFor(catalog).map(({ creature }) => creature.name),
    ['Вампиры', 'Големы', 'Двуединый', 'Кошки', 'Оборотни', 'Синий мох', 'Тигр']
  );
  const second = creaturesFor(catalog, [2]);
  assert.deepEqual(
    second.map(({ creature }) => creature.id),
    ['cats', 'blue-moss', 'werewolves']
  );
  assert.deepEqual(
    second[0].links.map((link) => link.relation),
    ['present', 'claimed']
  );
  assert.deepEqual(second[0].links[1].layers, [2]);
  assert.equal(creaturesFor(catalog, [4])[0].links[0].relation, 'claimed');
  assert.equal(catalog.bySubject.get('graysik').taxonId, 'cat');
  const wave = catalog.byLayer.get(2).observations.find((item) => item.id === 'nadya-wave');
  assert.equal(wave.relation, 'visible');
  assert.deepEqual(wave.observerLayers, [7]);
  assert.equal(wave.viewMode, 'clear-sight');
  assert.equal(wave.measurement, null);
  assert.ok(catalog.bySource.get('s03').traits.some(({ trait }) => trait.id === 'invitation'));
  assert.equal(catalog.bySource.get('s10').calibration.sceneId, 'arina-window');
});

test('A08: both versions with independent sources are visible without observations', () => {
  const data = fixture();
  data.creatures.push({
    id: 'sample',
    name: 'Проверка',
    kind: 'unique',
    aliases: [],
    summary: 'Две версии.',
    layerLinks: [],
    exampleSubjectIds: [],
    unknown: 'Нет наблюдений.',
    traits: ['s01', 's02'].map((id, i) => ({
      id: 'version-' + i,
      status: 'statement',
      conflictGroup: 'origin',
      label: 'Происхождение',
      value: ['Местное', 'Пришлое'][i],
      speaker: ['Антон', 'Арина'][i],
      sourceIds: [id],
      evidenceIds: [],
    })),
  });
  const catalog = createCatalog(data);
  assert.equal(creaturesFor(catalog).length, 8);
  const sample = catalog.byCreature.get('sample');
  assert.equal(sample.observations.length, 0);
  assert.deepEqual(
    sample.traits.map((trait) => trait.sourceIds),
    [['s01'], ['s02']]
  );
  assert.equal(sample.traits[0].conflictGroup, sample.traits[1].conflictGroup);
  assert.ok(catalog.bySource.get('s02').traits.some(({ creature }) => creature.id === sample.id));
});

test('A09: observations of a taxon and an individual add scenes to one card', () => {
  const data = fixture();
  data.subjects.push(
    { id: 'moss', name: 'Мох', kind: 'taxon', taxonId: null, creatureId: 'blue-moss' },
    { id: 'spot', name: 'Пятно мха', kind: 'individual', taxonId: 'moss', creatureId: null }
  );
  for (const [i, layer] of [1, 2, 2].entries()) {
    data.observations.push({
      ...data.observations[0],
      id: 'scene-' + i,
      subjectId: i ? 'spot' : 'moss',
      observerLayers: [layer],
      manifestLayers: [layer],
      sourceIds: [i ? 's12' : 's03'],
      summary: 'Наблюдение ' + i,
      unknown: 'Измерений нет.',
    });
  }
  data.creatures.find((item) => item.id === 'blue-moss').traits[0].evidenceIds.push('scene-0');
  const catalog = createCatalog(data);
  assert.equal(creaturesFor(catalog).length, 7);
  assert.equal(creaturesFor(catalog, [2]).length, 3);
  const moss = creaturesFor(catalog, [1, 2]).filter(({ creature }) => creature.id === 'blue-moss');
  assert.equal(moss.length, 1);
  assert.deepEqual(
    moss[0].links.map((link) => link.traitId),
    ['heat', 'second']
  );
  assert.deepEqual(
    moss[0].creature.observations.map((item) => item.id),
    ['scene-0', 'scene-1', 'scene-2']
  );
});

test('the catalogue rejects invalid editorial changes before display', () => {
  for (const change of [
    (d) => d.sources.push(d.sources[0]),
    (d) => d.creatures[0].traits.push(d.creatures[0].traits[0]),
    (d) => {
      d.creatures[0].traits[0].speaker = ' ';
    },
    (d) => {
      d.creatures[0].traits[0].sourceIds = [];
    },
    (d) => {
      d.creatures[0].traits[0].evidenceIds = ['missing'];
    },
    (d) => {
      d.creatures[0].layerLinks[0].traitId = 'worlds';
    },
    (d) => {
      d.creatures[0].layerLinks[0].layers = [0];
    },
    (d) => {
      d.creatures[0].exampleSubjectIds = ['missing'];
    },
    (d) => {
      d.subjects[0].taxonId = d.subjects[0].id;
    },
    (d) => {
      d.subjects[1].taxonId = 'missing';
    },
    (d) => {
      d.subjects[1].creatureId = 'missing';
    },
    (d) => {
      d.sources[0].url = 'javascript:alert(1)';
    },
    (d) => {
      d.observations[0].manifestLayers = [8];
    },
    (d) => {
      d.observations[0].subjectId = 'missing';
    },
    (d) => {
      d.observations[0].experimentIds = ['missing'];
    },
    (d) => {
      d.observations[0].measurement = { value: 1 };
    },
    (d) => {
      d.layers[0].sourceIds = ['missing'];
    },
    (d) => {
      d.observations = d.observations.filter((item) => item.id !== 'arina-window');
    },
  ]) {
    const data = fixture();
    change(data);
    assert.throws(() => createCatalog(data), TypeError, String(change));
  }
});
