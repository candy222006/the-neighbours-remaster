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

async function loadModuleGraph(path, cache = new Map()) {
  async function compile(moduleUrl) {
    if (cache.has(moduleUrl.href)) return cache.get(moduleUrl.href);
    const pending = (async () => {
      const source = await readFile(moduleUrl, 'utf8');
      let javascript = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
      }).outputText;
      const imports = [...javascript.matchAll(/from\s+(['"])(\.[^'"]+)\1/g)];
      for (const match of imports) {
        const childUrl = new URL(match[2].endsWith('.ts') ? match[2] : match[2] + '.ts', moduleUrl);
        const childDataUrl = await compile(childUrl);
        javascript = javascript.replace(match[0], 'from ' + JSON.stringify(childDataUrl));
      }
      return 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
    })();
    cache.set(moduleUrl.href, pending);
    return pending;
  }
  return import(await compile(new URL('../' + path, import.meta.url)));
}

const stats = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };

test('Tara’s Chapter Two rehearsal scene follows her weekday home schedule and is recoverable', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  assert.equal(arc.getTaraChapterTwoEvent('MONDAY', 'AFTERNOON', 'nayak-home', ['met-tara'], 2), null);
  assert.equal(arc.getTaraChapterTwoEvent('MONDAY', 'AFTERNOON', 'nayak-home', [], 3), null);

  for (const day of ['MONDAY', 'WEDNESDAY', 'THURSDAY']) {
    const event = arc.getTaraChapterTwoEvent(day, 'AFTERNOON', 'nayak-home', ['met-tara'], 3);
    assert.ok(event, day);
    assert.equal(event.id, 'c2-tara-rehearsal-message');
    assert.ok(world.peopleAt(day, 'AFTERNOON', 'nayak-home', ['met-tara'], 14).some(person => person.id === 'tara-nayak'));
  }

  assert.equal(arc.getTaraChapterTwoEvent('TUESDAY', 'AFTERNOON', 'nayak-home', ['met-tara'], 3), null);
  assert.equal(arc.getTaraChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', ['met-tara'], 3), null);
  assert.equal(arc.getTaraChapterTwoEvent('MONDAY', 'AFTERNOON', 'nayak-home', ['met-tara', 'c2-tara-rehearsal-message-complete'], 3), null);
});

test('Tara’s rehearsal scene preserves the earlier first-meeting memory', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  assert.match(arc.getTaraChapterTwoEvent('MONDAY', 'AFTERNOON', 'nayak-home', ['met-tara', 'tara-first-intent'], 3).text, /feeling she wants the full set to leave behind/);
  assert.match(arc.getTaraChapterTwoEvent('MONDAY', 'AFTERNOON', 'nayak-home', ['met-tara', 'tara-first-group'], 3).text, /other players’ suggestions/);
  assert.match(arc.getTaraChapterTwoEvent('MONDAY', 'AFTERNOON', 'nayak-home', ['met-tara', 'tara-first-music'], 3).text, /short recording she played/);
});

test('Tara’s three choices store friendship memories without romance progression', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getTaraChapterTwoEvent('MONDAY', 'AFTERNOON', 'nayak-home', ['met-tara'], 3);
  const expected = ['c2-tara-intention', 'c2-tara-communication', 'c2-tara-accountability'];

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { 'tara-nayak': { ...stats } },
      memories: { 'tara-nayak': [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(expected[index]));
    assert.equal(state.memories['tara-nayak'].length, 1);
    assert.equal(state.relationships['tara-nayak'].chemistry, 0);
    assert.equal(state.relationships['tara-nayak'].affection, 0);
  }
});

test('Tara’s later music arc remains available and the integrated resolver exposes C2-09', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const youth = await loadModule('src/story/arcs/youth.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));

  assert.equal(youth.getTaraArcEvent('MONDAY', 'AFTERNOON', 'nayak-home', []).id, 'tara-first-meeting');
  const first = arcs.getCharacterArcEvent('MONDAY', 'AFTERNOON', 'nayak-home', [], relationships, 3);
  assert.equal(first.id, 'tara-first-meeting');

  const c2 = arcs.getCharacterArcEvent('MONDAY', 'AFTERNOON', 'nayak-home', ['met-tara'], relationships, 3);
  assert.equal(c2.id, 'c2-tara-rehearsal-message');

  const later = youth.getTaraArcEvent('SATURDAY', 'EVENING', 'square', ['met-tara', 'c2-tara-communication']);
  assert.equal(later.id, 'tara-arc-arrangement');
  assert.match(later.text, /shared notes now include one clear reference recording/);
});
