import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/outdoor-interactions.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const interactions = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('each outdoor destination has one distinct environmental observation', () => {
  const expected = {
    lane: 'the rain-tree roots along the verge',
    'green-path': 'the rainwater channel',
    square: 'the planted edge beside the benches',
    lake: 'the reedbed along the shoreline',
    market: 'the baskets of seasonal greens beneath the awnings',
    boathouse: 'the worn timber grain along the landing'
  };
  for (const [locationId, label] of Object.entries(expected)) {
    assert.deepEqual(interactions.getOutdoorObservation(locationId), { locationId, label });
  }
  assert.equal(interactions.getOutdoorObservation('home'), null);
  assert.equal(interactions.getOutdoorObservation('provision'), null);
});

test('observations use compact persistent flags and remain idempotent', () => {
  const flags = [];
  const flag = interactions.getOutdoorObservationFlag('green-path');
  assert.equal(flag, 'outdoor-observation:v1:green-path');
  assert.equal(interactions.hasOutdoorObservation(flags, 'green-path'), false);
  assert.equal(interactions.recordOutdoorObservation(flags, 'green-path'), true);
  assert.equal(interactions.recordOutdoorObservation(flags, 'green-path'), false);
  assert.equal(interactions.hasOutdoorObservation(flags, 'green-path'), true);
  assert.equal(flags.filter(item => item === flag).length, 1);
  assert.equal(interactions.recordOutdoorObservation(flags, 'home'), false);
  assert.equal(interactions.recordOutdoorObservation(flags, 'provision'), false);
  assert.equal(interactions.hasOutdoorObservation(flags, 'square'), false);
});

test('outdoor observation controls record a journal entry and never advance world time', () => {
  assert.match(main, /getOutdoorObservation\(place\.id\)/);
  assert.match(main, /recordJournalEntry\('personal', 'Outdoor observation · ' \+ outdoorObservation\.label/);
  assert.match(main, /recordOutdoorObservation\(state\.flags, place\.id\)/);
  assert.match(main, /observationButton\.disabled = observed/);
  assert.doesNotMatch(main.slice(main.indexOf('const outdoorObservation ='), main.indexOf("if (place.id === 'home')")), /advanceWorldTime|advanceTime/);
});
