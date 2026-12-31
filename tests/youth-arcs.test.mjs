import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path, importOverrides = {}) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  let javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  for (const [specifier, replacement] of Object.entries(importOverrides)) {
    javascript = javascript.replaceAll(`'${specifier}'`, JSON.stringify(replacement));
    javascript = javascript.replaceAll(`"${specifier}"`, JSON.stringify(replacement));
  }
  const url = 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
  return { module: await import(url), url };
}

const { module: places, url: placesUrl } = await loadModule('src/world/places.ts');
const { module: youth } = await loadModule('src/story/arcs/youth.ts');
const { module: world } = await loadModule('src/world/daily-loop.ts', { './places': placesUrl });

const paths = [
  {
    key: 'isha-shetty', name: 'Isha', fn: youth.getIshaArcEvent,
    steps: [
      ['TUESDAY', 'AFTERNOON', 'shetty-home', [], 'isha-first-meeting', 'met-isha'],
      ['THURSDAY', 'AFTERNOON', 'shetty-home', ['met-isha'], 'isha-arc-brief', 'isha-arc-1-complete'],
      ['SATURDAY', 'MORNING', 'shetty-home', ['met-isha', 'isha-arc-1-complete'], 'isha-arc-review', 'isha-arc-2-complete'],
      ['TUESDAY', 'AFTERNOON', 'shetty-home', ['met-isha', 'isha-arc-1-complete', 'isha-arc-2-complete'], 'isha-arc-close', 'isha-arc-3-complete']
    ]
  },
  {
    key: 'kabir-shetty', name: 'Kabir', fn: youth.getKabirArcEvent,
    steps: [
      ['SATURDAY', 'AFTERNOON', 'shetty-home', [], 'kabir-first-meeting', 'met-kabir'],
      ['SUNDAY', 'MORNING', 'shetty-home', ['met-kabir'], 'kabir-arc-bridge', 'kabir-arc-1-complete'],
      ['WEDNESDAY', 'EVENING', 'shetty-home', ['met-kabir', 'kabir-arc-1-complete'], 'kabir-arc-waterway', 'kabir-arc-2-complete'],
      ['SATURDAY', 'EVENING', 'shetty-home', ['met-kabir', 'kabir-arc-1-complete', 'kabir-arc-2-complete'], 'kabir-arc-show-and-tell', 'kabir-arc-3-complete']
    ]
  },
  {
    key: 'rohan-nayak', name: 'Rohan', fn: youth.getRohanArcEvent,
    steps: [
      ['MONDAY', 'EVENING', 'nayak-home', [], 'rohan-first-meeting', 'met-rohan'],
      ['WEDNESDAY', 'EVENING', 'cafe', ['met-rohan'], 'rohan-arc-game-night', 'rohan-arc-1-complete'],
      ['FRIDAY', 'AFTERNOON', 'green-path', ['met-rohan', 'rohan-arc-1-complete'], 'rohan-arc-pressure', 'rohan-arc-2-complete'],
      ['SUNDAY', 'EVENING', 'nayak-home', ['met-rohan', 'rohan-arc-1-complete', 'rohan-arc-2-complete'], 'rohan-arc-close', 'rohan-arc-3-complete']
    ]
  },
  {
    key: 'tara-nayak', name: 'Tara', fn: youth.getTaraArcEvent,
    steps: [
      ['THURSDAY', 'AFTERNOON', 'nayak-home', [], 'tara-first-meeting', 'met-tara'],
      ['SATURDAY', 'EVENING', 'square', ['met-tara'], 'tara-arc-arrangement', 'tara-arc-1-complete'],
      ['TUESDAY', 'EVENING', 'cafe', ['met-tara', 'tara-arc-1-complete'], 'tara-arc-mistake', 'tara-arc-2-complete'],
      ['FRIDAY', 'EVENING', 'nayak-home', ['met-tara', 'tara-arc-1-complete', 'tara-arc-2-complete'], 'tara-arc-close', 'tara-arc-3-complete']
    ]
  }
];

test('each younger resident has a distinct optional first meeting and three-stage personal arc', () => {
  for (const path of paths) {
    assert.equal(path.steps.length, 4);
    for (const [day, period, location, flags, expectedId, completeFlag] of path.steps) {
      const event = path.fn(day, period, location, flags);
      assert.ok(event, path.name + ' should have ' + expectedId + ' available');
      assert.equal(event.id, expectedId);
      assert.equal(event.character, path.key);
      assert.equal(event.completeFlag, completeFlag);
      assert.ok(event.text.length >= 300, path.name + ' scene should have room to develop');
      assert.ok(event.choices.length >= 2, path.name + ' scene needs meaningful choices');
      assert.ok(event.choices.every(choice => choice.label.length > 10 && choice.response.length > 25));
    }
  }
});

test('every authored youth story moment is backed by the same live resident schedule used by the map and home visitor', () => {
  for (const path of paths) {
    for (const [day, period, location] of path.steps) {
      const people = world.peopleAt(day, period, location, [], 0);
      assert.ok(people.some(person => person.id === path.key && person.status === 'around'),
        path.name + ' must be scheduled and available at ' + day + ' ' + period + ' ' + location);
    }
  }
});

test('youth arcs record friendship, familiarity and respect without romantic relationship changes', () => {
  for (const path of paths) {
    for (const [day, period, location, flags] of path.steps) {
      const event = path.fn(day, period, location, flags);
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

test('Isha and Tara story content does not introduce romance framing', () => {
  for (const path of paths.filter(item => item.key === 'isha-shetty' || item.key === 'tara-nayak')) {
    for (const [day, period, location, flags] of path.steps) {
      const event = path.fn(day, period, location, flags);
      assert.doesNotMatch(event.text, /\bcrush\b|\bromantic\b|\bboyfriend\b|\bgirlfriend\b/i);
      for (const choice of event.choices) assert.doesNotMatch(choice.label + ' ' + choice.response, /flirt|date me|go on a date/i);
    }
  }
});

test('the youth arc resolver exposes only the next unfinished event for a character', () => {
  const isha = youth.getYouthCharacterArcEvent('TUESDAY', 'AFTERNOON', 'shetty-home', []);
  assert.equal(isha.id, 'isha-first-meeting');
  const next = youth.getYouthCharacterArcEvent('THURSDAY', 'AFTERNOON', 'shetty-home', ['met-isha']);
  assert.equal(next.id, 'isha-arc-brief');
  assert.equal(youth.getYouthCharacterArcEvent('THURSDAY', 'AFTERNOON', 'shetty-home', ['met-isha', 'isha-arc-1-complete']), null);
});

test('Isha’s optional print test uses Saturday morning after the week-three coursework scene', () => {
  const flags = ['met-isha', 'isha-arc-3-complete'];
  const event = youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', flags, 4);
  assert.ok(event);
  assert.equal(event.id, 'c2-isha-print-test');
  assert.equal(event.completeFlag, 'c2-isha-print-test-complete');
  assert.equal(event.choices.length, 3);

  assert.equal(
    youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', flags, 3),
    null,
    'the week-three Saturday morning slot belongs to C2-60'
  );
  assert.equal(youth.getIshaChapterTwoEvent('TUESDAY', 'AFTERNOON', 'shetty-home', flags, 4), null);
  assert.equal(youth.getIshaChapterTwoEvent('THURSDAY', 'AFTERNOON', 'shetty-home', flags, 4), null);
  assert.equal(youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', ['met-isha'], 4), null);
  assert.equal(youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', [...flags, 'c2-isha-print-test-complete'], 4), null);

  const people = world.peopleAt('SATURDAY', 'MORNING', 'shetty-home', flags, 26);
  assert.ok(people.some(person => person.id === 'isha-shetty' && person.status === 'around'));
});

test('existing version-nine saves gain empty youth relationship and memory records while retaining earlier relationship and memory fields', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /const emptyRelationships = \(\): RelationshipBook => \(\{[\s\S]*?'isha-shetty': emptyStats\(\)[\s\S]*?'tara-nayak': emptyStats\(\)/);
  assert.match(main, /const emptyMemories = \(\): MemoryBook => \(\{[\s\S]*?'isha-shetty': \[\][\s\S]*?'tara-nayak': \[\]/);
  assert.match(main, /'isha-shetty': relationshipFor\('isha-shetty'\)/);
  assert.match(main, /'tara-nayak': memoriesFor\('tara-nayak'\)/);
  assert.match(main, /version: 12/);
});

test('the People directory includes the four younger residents and uses placeholders without touching held art', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /const peopleDirectory[\s\S]*?Isha Shetty[\s\S]*?Kabir Shetty[\s\S]*?Rohan Nayak[\s\S]*?Tara Nayak/);
  assert.match(main, /person-portrait-initial/);
  assert.match(main, /const portraitAssets: Record<PortraitCharacterKey, string>/);
});


test('home-based story moments are reachable from inside the neighbour-home explorer', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="neighbour-home-story"/);
  assert.match(main, /const storyEvent = homeLocationId \? getCharacterArcEvent\(day, period, homeLocationId/);
  assert.match(main, /storyButton\.addEventListener\('click', \(\) => openCharacterArc\(storyEvent\)\)/);
  assert.match(main, /if \(activeNeighbourVisit\) renderNeighbourHomeExploration\(\)/);
});
