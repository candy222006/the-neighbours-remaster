import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  let javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  if (path.endsWith('daily-loop.ts')) {
    const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
    const placesJavascript = ts.transpileModule(placesSource, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
    }).outputText;
    const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
    javascript = javascript.replaceAll("'./places'", JSON.stringify(placesUrl));
    javascript = javascript.replaceAll('"./places"', JSON.stringify(placesUrl));
  }
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const grandparents = await loadModule('src/story/arcs/grandparents.ts');
const world = await loadModule('src/world/daily-loop.ts');

const paths = [
  {
    key: 'ajja', name: 'Srinivasa', fn: grandparents.getAjjaArcEvent,
    steps: [
      ['MONDAY', 'AFTERNOON', 'lake', [], 'ajja-arc-walk', 'ajja-arc-1-complete'],
      ['THURSDAY', 'MORNING', 'home', ['ajja-arc-1-complete'], 'ajja-arc-notebook', 'ajja-arc-2-complete'],
      ['FRIDAY', 'AFTERNOON', 'lake', ['ajja-arc-1-complete', 'ajja-arc-2-complete'], 'ajja-arc-route', 'ajja-arc-3-complete'],
      ['SUNDAY', 'AFTERNOON', 'lake', ['ajja-arc-1-complete', 'ajja-arc-2-complete', 'ajja-arc-3-complete'], 'ajja-arc-close', 'ajja-arc-4-complete']
    ]
  },
  {
    key: 'ajji', name: 'Saraswathi', fn: grandparents.getAjjiArcEvent,
    steps: [
      ['TUESDAY', 'AFTERNOON', 'market', [], 'ajji-arc-cuttings', 'ajji-arc-1-complete'],
      ['THURSDAY', 'AFTERNOON', 'market', ['ajji-arc-1-complete'], 'ajji-arc-boundary', 'ajji-arc-2-complete'],
      ['SATURDAY', 'AFTERNOON', 'market', ['ajji-arc-1-complete', 'ajji-arc-2-complete'], 'ajji-arc-exchange', 'ajji-arc-3-complete'],
      ['SUNDAY', 'EVENING', 'home', ['ajji-arc-1-complete', 'ajji-arc-2-complete', 'ajji-arc-3-complete'], 'ajji-arc-close', 'ajji-arc-4-complete', 3]
    ]
  }
];

test('each grandparent has a distinct optional four-part story arc', () => {
  for (const path of paths) {
    assert.equal(path.steps.length, 4);
    for (const [day, period, location, flags, expectedId, completeFlag, week = 1] of path.steps) {
      const event = path.fn(day, period, location, flags, week);
      assert.ok(event, path.name + ' should have ' + expectedId + ' available');
      assert.equal(event.id, expectedId);
      assert.equal(event.character, path.key);
      assert.equal(event.completeFlag, completeFlag);
      assert.ok(event.text.length >= 300);
      assert.ok(event.choices.length >= 2);
      assert.ok(event.choices.every(choice => choice.response.length > 25));
    }
  }
});


test('each recurring grandparent scene carries their Kannada-English family voice', () => {
  for (const path of paths) {
    for (const [day, period, location, flags, expectedId, , week = 1] of path.steps) {
      const event = path.fn(day, period, location, flags, week);
      const romanisedLines = {
        'ajja-arc-walk': /Summane nadeyona anta bande/,
        'ajja-arc-notebook': /Adannella naane nodikollabekilla/,
        'ajja-arc-route': /Nanage ishtavaada daari ellarigu sarihogutte antilla/,
        'ajja-arc-close': /Patti illa, kelasavoo illa/,
        'ajji-arc-cuttings': /Idu chennagide alva/,
        'ajji-arc-boundary': /gida hanchodu olleyadu/,
        'ajji-arc-exchange': /Idu maatra nannadu/,
        'ajji-arc-close': /Idakke swalpa samaya idtini/
      };
      assert.match(event.text, romanisedLines[expectedId],
        path.name + ' scene ' + expectedId + ' should include its authored Romanised Kannada line');
    }
  }

  const ajja = grandparents.getAjjaArcEvent('MONDAY', 'AFTERNOON', 'lake', []);
  const ajji = grandparents.getAjjiArcEvent('SATURDAY', 'AFTERNOON', 'market', [
    'ajji-arc-1-complete', 'ajji-arc-2-complete'
  ]);
  assert.match(ajja.text, /Summane nadeyona anta bande/);
  assert.match(ajji.text, /Idu maatra nannadu/);
});

test('grandparent story moments are available at their authored schedule locations', () => {
  for (const path of paths) {
    for (const [day, period, location, , , , week = 1] of path.steps) {
      const people = world.peopleAt(day, period, location, [], week === 3 ? 20 : 0);
      assert.ok(people.some(person => person.id === path.key && person.status === 'around'),
        path.name + ' is not scheduled at ' + day + ' ' + period + ' ' + location);
    }
  }
});

test('grandparent story choices preserve family-appropriate relationships without romantic effects', () => {
  for (const path of paths) {
    for (const [day, period, location, flags, , , week = 1] of path.steps) {
      const event = path.fn(day, period, location, flags, week);
      for (const choice of event.choices) {
        for (const effect of choice.effects) {
          assert.equal(effect.character, path.key);
          assert.equal(Object.hasOwn(effect.changes ?? {}, 'chemistry'), false);
          assert.equal(Object.hasOwn(effect.changes ?? {}, 'affection'), false);
          assert.ok(effect.memory);
          assert.ok(effect.flag);
        }
      }
    }
  }
});

test('the resolver does not repeat a completed grandparent story stage', () => {
  assert.equal(grandparents.getAjjaArcEvent('MONDAY', 'AFTERNOON', 'lake', ['ajja-arc-1-complete']), null);
  assert.equal(grandparents.getAjjiArcEvent('TUESDAY', 'AFTERNOON', 'market', ['ajji-arc-1-complete']), null);
});

test('existing version-nine saves gain empty grandparent relationship and memory records', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /ajja: emptyStats\(\), ajji: emptyStats\(\)/);
  assert.match(main, /ajja: \[\], ajji: \[\]/);
  assert.match(main, /ajja: relationshipFor\('ajja'\),/);
  assert.match(main, /ajji: memoriesFor\('ajji'\)/);
  assert.match(main, /version: 11/);
});

test('both grandparents appear in the People journal with temporary initials until portraits are approved', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /Srinivasa Rao \(Ajja\)/);
  assert.match(main, /Saraswathi Rao \(Ajji\)/);
  assert.match(main, /person-portrait-initial/);
});


test('grandparent story moments are reachable from inside the grandparents home explorer', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /peopleAt\(day, period, 'home', state\.flags/);
  assert.match(main, /getCharacterArcEvent\(day, period, 'home', state\.flags/);
  assert.match(main, /else if \(!\$\('#home-exploration-modal'\)\.hidden\) renderHomeExploration\(\)/);
});
