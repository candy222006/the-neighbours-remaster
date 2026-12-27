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

test('Devika can be met at the tea stall through the week-two recovery window without returning the folder', async () => {
  const world = await loadModule('src/world/daily-loop.ts');
  const arc = await loadModule('src/story/arcs/devika.ts');
  const people = world.peopleAt('WEDNESDAY', 'EVENING', 'tea', [], 9);
  assert.ok(people.some(person => person.id === 'devika' && person.status === 'around'));
  const recovery = arc.getDevikaArcEvent('WEDNESDAY', 'EVENING', 'tea', [], stats, 2);
  assert.ok(recovery);
  assert.equal(recovery.id, 'devika-first-meeting-recovery');
});

test('Devika’s ordinary market and home schedule follows met-devika, not the folder-return choice', async () => {
  const world = await loadModule('src/world/daily-loop.ts');
  const flags = ['met-devika'];
  const home = world.peopleAt('TUESDAY', 'EVENING', 'devika-home', flags, 8);
  const marketMorning = world.peopleAt('THURSDAY', 'MORNING', 'market', flags, 10);
  const marketErrand = world.peopleAt('TUESDAY', 'MORNING', 'market', flags, 8);
  assert.ok(home.some(person => person.id === 'devika' && person.status === 'around'));
  assert.ok(marketMorning.some(person => person.id === 'devika' && person.status === 'around'));
  assert.ok(marketErrand.some(person => person.id === 'devika' && person.status === 'busy'));

  assert.equal(world.peopleAt('TUESDAY', 'EVENING', 'devika-home', [], 8).some(person => person.id === 'devika'), false);
  assert.equal(world.peopleAt('THURSDAY', 'MORNING', 'market', [], 10).some(person => person.id === 'devika'), false);
});

test('Devika’s later tea and market arc stages remain reachable after a Saturday/Sunday meeting', async () => {
  const world = await loadModule('src/world/daily-loop.ts');
  const arc = await loadModule('src/story/arcs/devika.ts');
  const flags = ['met-devika'];
  assert.ok(world.peopleAt('WEDNESDAY', 'EVENING', 'tea', flags, 9).some(person => person.id === 'devika'));
  assert.equal(arc.getDevikaArcEvent('WEDNESDAY', 'EVENING', 'tea', flags, stats, 2).id, 'devika-arc-tea');

  assert.ok(world.peopleAt('THURSDAY', 'MORNING', 'market', flags, 10).some(person => person.id === 'devika'));
  assert.equal(
    arc.getDevikaArcEvent('THURSDAY', 'MORNING', 'market', [...flags, 'devika-arc-1-complete'], stats, 2).id,
    'devika-arc-market'
  );
});

test('C2-06 appears at Devika’s home after either first-meeting route and can be recovered later', async () => {
  const arc = await loadModule('src/story/arcs/devika.ts');
  const folderRoute = arc.getDevikaChapterTwoEvent('TUESDAY', 'EVENING', 'devika-home', ['met-devika', 'returned-devika-folder'], 2);
  const alternateRoute = arc.getDevikaChapterTwoEvent('THURSDAY', 'EVENING', 'devika-home', ['met-devika'], 2);
  assert.ok(folderRoute);
  assert.ok(alternateRoute);
  assert.equal(folderRoute.id, 'c2-devika-agreement');
  assert.equal(alternateRoute.id, 'c2-devika-agreement');
  assert.equal(arc.getDevikaChapterTwoEvent('TUESDAY', 'EVENING', 'devika-home', [], 2), null);
  assert.equal(arc.getDevikaChapterTwoEvent('MONDAY', 'EVENING', 'devika-home', ['met-devika'], 2), null);
  assert.equal(arc.getDevikaChapterTwoEvent('TUESDAY', 'EVENING', 'devika-home', ['met-devika', 'c2-devika-agreement-complete'], 2), null);
});

test('Devika’s agreement conversation adapts to the folder route and earlier boundary choices', async () => {
  const arc = await loadModule('src/story/arcs/devika.ts');
  const alternate = arc.getDevikaChapterTwoEvent('TUESDAY', 'EVENING', 'devika-home', ['met-devika'], 2);
  const returned = arc.getDevikaChapterTwoEvent('TUESDAY', 'EVENING', 'devika-home', ['met-devika', 'returned-devika-folder'], 2);
  const crossed = arc.getDevikaChapterTwoEvent('TUESDAY', 'EVENING', 'devika-home', ['met-devika', 'devika-arc-crossed-boundary'], 2);
  const repaired = arc.getDevikaChapterTwoEvent('TUESDAY', 'EVENING', 'devika-home', ['met-devika', 'devika-arc-crossed-boundary', 'devika-arc-apologised'], 2);

  assert.doesNotMatch(alternate.text, /folder I returned/);
  assert.match(returned.text, /folder I returned/);
  assert.match(crossed.text, /keeps the conversation formal/);
  assert.match(repaired.text, /turns the tablet towards me/);
});

test('Devika’s three agreement choices store separate memories and non-romantic outcomes', async () => {
  const arc = await loadModule('src/story/arcs/devika.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getDevikaChapterTwoEvent('TUESDAY', 'EVENING', 'devika-home', ['met-devika'], 2);
  const expected = ['c2-devika-clear', 'c2-devika-sequence', 'c2-devika-plain'];

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { devika: { ...stats } },
      memories: { devika: [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(expected[index]));
    assert.equal(state.memories.devika.length, 1);
    assert.equal(state.relationships.devika.chemistry, 0);
    assert.equal(state.relationships.devika.affection, 0);
  }
});

test('the integrated resolver exposes C2-06 after Devika’s existing arc and the real home schedule', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));
  const event = arcs.getCharacterArcEvent('TUESDAY', 'EVENING', 'devika-home', ['met-devika'], relationships, 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-devika-agreement');
});
