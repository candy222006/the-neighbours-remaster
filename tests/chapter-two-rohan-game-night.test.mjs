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

test('Rohan’s Chapter Two game-night scene follows his Nayak-home schedule and is recoverable', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  assert.equal(arc.getRohanChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', ['met-rohan'], 2), null);
  assert.equal(arc.getRohanChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', [], 3), null);

  for (const day of ['MONDAY', 'THURSDAY']) {
    const event = arc.getRohanChapterTwoEvent(day, 'EVENING', 'nayak-home', ['met-rohan'], 3);
    assert.ok(event, day);
    assert.equal(event.id, 'c2-rohan-game-night');
    assert.ok(world.peopleAt(day, 'EVENING', 'nayak-home', ['met-rohan'], 14).some(person => person.id === 'rohan-nayak'));
  }

  assert.equal(arc.getRohanChapterTwoEvent('TUESDAY', 'EVENING', 'nayak-home', ['met-rohan'], 3), null);
  assert.equal(arc.getRohanChapterTwoEvent('SUNDAY', 'EVENING', 'nayak-home', ['met-rohan'], 3), null);
  assert.equal(arc.getRohanChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', ['met-rohan', 'c2-rohan-game-night-complete'], 3), null);
});

test('Rohan’s scene adapts to whether the first game night has happened', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const early = arc.getRohanChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', ['met-rohan'], 3);
  const formatChosen = arc.getRohanChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', ['met-rohan', 'rohan-arc-1-complete'], 3);
  const planAdjusted = arc.getRohanChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', ['met-rohan', 'rohan-arc-2-complete'], 3);
  const firstNightDone = arc.getRohanChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', ['met-rohan', 'rohan-arc-3-complete'], 3);

  assert.match(early.text, /working out the first game night/);
  assert.match(formatChosen.text, /The format is chosen/);
  assert.match(planAdjusted.text, /still putting the first game night together/);
  assert.match(firstNightDone.text, /first game night is behind him/);
  assert.match(firstNightDone.title, /second game night/);
});

test('Rohan’s second scene remembers the earlier group-planning and friendship outcomes', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const event = arc.getRohanChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', [
    'met-rohan', 'rohan-arc-rotation', 'rohan-arc-honest-plan', 'rohan-arc-rematch'
  ], 3);
  assert.match(event.text, /rotating teams he tested earlier/);
  assert.match(event.text, /stopped promising a setup he does not have/);
  assert.match(event.text, /rematch/);
});

test('Rohan’s three choices store separate memories and non-romantic outcomes', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getRohanChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', ['met-rohan'], 3);
  const expected = ['c2-rohan-open-game', 'c2-rohan-own-fun', 'c2-rohan-reciprocal'];

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { 'rohan-nayak': { ...stats } },
      memories: { 'rohan-nayak': [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(expected[index]));
    assert.equal(state.memories['rohan-nayak'].length, 1);
    assert.equal(state.relationships['rohan-nayak'].chemistry, 0);
    assert.equal(state.relationships['rohan-nayak'].affection, 0);
  }
});

test('Rohan’s later cafe, green-path and home scenes remember C2-08 choices', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const first = arc.getRohanArcEvent('WEDNESDAY', 'EVENING', 'cafe', ['met-rohan', 'c2-rohan-open-game']);
  const second = arc.getRohanArcEvent('FRIDAY', 'AFTERNOON', 'green-path', ['met-rohan', 'rohan-arc-1-complete', 'c2-rohan-own-fun']);
  const third = arc.getRohanArcEvent('SUNDAY', 'EVENING', 'nayak-home', ['met-rohan', 'rohan-arc-1-complete', 'rohan-arc-2-complete', 'c2-rohan-reciprocal']);

  assert.match(first.text, /open game that people can join or leave/);
  assert.match(second.text, /slower game on the list because he wants to play it/);
  assert.match(third.text, /started the first game while others arrived/);
});

test('the integrated resolver preserves Rohan’s first meeting and exposes C2-08 afterward', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));

  const first = arcs.getCharacterArcEvent('MONDAY', 'EVENING', 'nayak-home', [], relationships, 3);
  assert.equal(first.id, 'rohan-first-meeting');

  const c2 = arcs.getCharacterArcEvent('MONDAY', 'EVENING', 'nayak-home', ['met-rohan'], relationships, 3);
  assert.ok(c2);
  assert.equal(c2.id, 'c2-rohan-game-night');
});
