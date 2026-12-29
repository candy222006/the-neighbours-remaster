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

test('Meera’s Chapter Two photo-essay scene follows her existing home schedule and remains recoverable', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  assert.equal(arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera'], 1), null);
  assert.equal(arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', [], 2), null);
  assert.equal(world.peopleAt('MONDAY', 'EVENING', 'meera-home', [], 8).some(person => person.id === 'meera'), false);

  for (const day of ['MONDAY', 'WEDNESDAY', 'FRIDAY']) {
    const event = arc.getMeeraChapterTwoEvent(day, 'EVENING', 'meera-home', ['met-meera'], 2);
    assert.ok(event, day);
    assert.equal(event.id, 'c2-meera-photo-essay');
    const people = world.peopleAt(day, 'EVENING', 'meera-home', ['met-meera'], 8);
    assert.ok(people.some(person => person.id === 'meera' && person.status === 'around'));
  }

  assert.equal(arc.getMeeraChapterTwoEvent('TUESDAY', 'EVENING', 'meera-home', ['met-meera'], 2), null);
  assert.equal(arc.getMeeraChapterTwoEvent('MONDAY', 'AFTERNOON', 'meera-home', ['met-meera'], 2), null);
  assert.equal(arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-meera-photo-essay-complete'], 2), null);
});

test('the photo-essay conversation adapts to Meera’s existing arc without reopening settled decisions', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const early = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera'], 2);
  const firstSet = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-1-complete'], 2);
  const consentSettled = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-2-complete'], 2);
  const revisedSelection = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-3-complete'], 2);
  const finished = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-complete'], 2);

  assert.match(early.text, /client has asked for a sequence/);
  assert.match(firstSet.text, /first set of prints is ready/);
  assert.match(consentSettled.text, /consent question is settled/);
  assert.match(revisedSelection.text, /decided which images she will not compromise on/);
  assert.match(finished.text, /fold-out essay is finished/);
  assert.match(finished.title, /finished essay/);
  assert.doesNotMatch(finished.text, /client has asked for a sequence/);
});

test('Meera keeps professional distance after a crossed boundary, while recognising a later repair', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const openBoundary = arc.getMeeraChapterTwoEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-crossed-boundary'], 2);
  assert.ok(openBoundary);
  assert.match(openBoundary.text, /prints angled slightly towards herself/);
  assert.match(openBoundary.text, /asking about composition, not inviting me to handle the work/);

  const repairedBoundary = arc.getMeeraChapterTwoEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-crossed-boundary', 'meera-arc-apologised'], 2);
  assert.ok(repairedBoundary);
  assert.doesNotMatch(repairedBoundary.text, /prints angled slightly towards herself/);
  assert.match(repairedBoundary.text, /earlier disagreement has not vanished/);
});

test('Meera’s three sequence choices store separate memories and non-romantic outcomes', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera'], 2);
  const expected = ['c2-meera-route-order', 'c2-meera-quiet-first', 'c2-meera-light-order'];

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { meera: { ...stats } },
      memories: { meera: [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(expected[index]));
    assert.equal(state.memories.meera.length, 1);
    assert.equal(state.relationships.meera.chemistry, 0);
    assert.equal(state.relationships.meera.affection, 0);
  }
});

test('the integrated resolver preserves Meera’s existing arc priority and exposes the Chapter Two home scene', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));

  const home = arcs.getCharacterArcEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera'], relationships, 2);
  assert.ok(home);
  assert.equal(home.id, 'c2-meera-photo-essay');

  const existing = arcs.getCharacterArcEvent('TUESDAY', 'EVENING', 'tea', ['met-meera', 'meera-arc-1-complete'], relationships, 2);
  assert.equal(existing, null, 'the legacy consent prompt is replaced by C2-47');

  const mainline = arcs.getCharacterArcEvent(
    'FRIDAY', 'MORNING', 'green-path', ['met-meera', 'meera-arc-1-complete'], relationships, 3
  );
  assert.ok(mainline);
  assert.equal(mainline.id, 'c2-47-meera-photo-consent');
});
