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

test('Kabir’s Chapter Two bridge scene is a recoverable week-three Saturday afternoon event', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  assert.equal(arc.getKabirChapterTwoEvent('SATURDAY', 'AFTERNOON', 'shetty-home', ['met-kabir'], 2), null);
  assert.equal(arc.getKabirChapterTwoEvent('SATURDAY', 'AFTERNOON', 'shetty-home', [], 3), null);

  const event = arc.getKabirChapterTwoEvent('SATURDAY', 'AFTERNOON', 'shetty-home', ['met-kabir'], 3);
  assert.ok(event);
  assert.equal(event.id, 'c2-kabir-bridge');
  assert.ok(world.peopleAt('SATURDAY', 'AFTERNOON', 'shetty-home', ['met-kabir'], 19).some(person => person.id === 'kabir-shetty'));
  assert.equal(arc.getKabirChapterTwoEvent('SUNDAY', 'AFTERNOON', 'shetty-home', ['met-kabir'], 3), null);
  assert.equal(arc.getKabirChapterTwoEvent('SATURDAY', 'AFTERNOON', 'shetty-home', ['met-kabir', 'c2-kabir-bridge-complete'], 3), null);
});

test('Kabir’s first meeting keeps priority over C2-07 and the new scene does not require his main arc to be complete', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const firstMeeting = arc.getYouthCharacterArcEvent('SATURDAY', 'AFTERNOON', 'shetty-home', []);
  assert.ok(firstMeeting);
  assert.equal(firstMeeting.id, 'kabir-first-meeting');

  const earlyMainArc = arc.getKabirChapterTwoEvent('SATURDAY', 'AFTERNOON', 'shetty-home', ['met-kabir'], 3);
  assert.ok(earlyMainArc);
  assert.match(earlyMainArc.text, /supports still need testing/);
});

test('C2-07 adapts to the state of Kabir’s existing three-stage model arc', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const base = ['met-kabir'];
  const firstStage = arc.getKabirChapterTwoEvent('SATURDAY', 'AFTERNOON', 'shetty-home', [...base, 'kabir-arc-1-complete'], 3);
  const secondStage = arc.getKabirChapterTwoEvent('SATURDAY', 'AFTERNOON', 'shetty-home', [...base, 'kabir-arc-2-complete'], 3);
  const completedArc = arc.getKabirChapterTwoEvent('SATURDAY', 'AFTERNOON', 'shetty-home', [...base, 'kabir-arc-3-complete'], 3);

  assert.match(firstStage.text, /supports hold more often/);
  assert.match(secondStage.text, /waterway now bends/);
  assert.match(completedArc.text, /model he showed at school is still on the low table/);
  assert.match(completedArc.text, /second version/);
});

test('Kabir’s three choices record distinct child-led outcomes and non-romantic memories', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getKabirChapterTwoEvent('SATURDAY', 'AFTERNOON', 'shetty-home', ['met-kabir'], 3);
  const expected = ['c2-kabir-priority', 'c2-kabir-bus', 'c2-kabir-own-town'];

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { 'kabir-shetty': { ...stats } },
      memories: { 'kabir-shetty': [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(expected[index]));
    assert.equal(state.memories['kabir-shetty'].length, 1);
    assert.equal(state.relationships['kabir-shetty'].chemistry, 0);
    assert.equal(state.relationships['kabir-shetty'].affection, 0);
  }
});

test('Kabir’s later bridge, waterway and show-and-tell scenes remember C2-07 choices', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const first = arc.getKabirArcEvent('SUNDAY', 'MORNING', 'shetty-home', ['met-kabir', 'c2-kabir-priority']);
  const second = arc.getKabirArcEvent('WEDNESDAY', 'EVENING', 'shetty-home', ['met-kabir', 'kabir-arc-1-complete', 'c2-kabir-bus']);
  const third = arc.getKabirArcEvent('SATURDAY', 'EVENING', 'shetty-home', ['met-kabir', 'kabir-arc-1-complete', 'kabir-arc-2-complete', 'c2-kabir-own-town']);

  assert.match(first.text, /kept the tree and widened the road around it/);
  assert.match(second.text, /tiny waiting area beside the bus stop hill/);
  assert.match(third.text, /moved the bridge again, testing the layout he chose himself/);
});

test('the integrated resolver preserves Kabir’s first meeting and then exposes C2-78', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));

  const first = arcs.getCharacterArcEvent('SATURDAY', 'AFTERNOON', 'shetty-home', [], relationships, 3);
  assert.equal(first.id, 'kabir-first-meeting');

  const c2 = arcs.getCharacterArcEvent('SATURDAY', 'AFTERNOON', 'shetty-home', ['met-kabir'], relationships, 3);
  assert.ok(c2);
  assert.equal(c2.id, 'c2-78-kabir-stop-card');
});
