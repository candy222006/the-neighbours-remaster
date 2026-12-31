import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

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

test('Isha’s Chapter Two print test waits for her existing arc and the fourth world week', async () => {
  const youth = await loadModuleGraph('src/story/arcs/youth.ts');
  const flags = ['met-isha', 'isha-arc-3-complete'];
  assert.equal(youth.getIshaChapterTwoEvent('TUESDAY', 'AFTERNOON', 'shetty-home', flags, 3), null);
  assert.equal(youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', ['met-isha'], 4), null);
  assert.equal(youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', flags, 4).id, 'c2-isha-print-test');
});

test('Isha’s print test uses only her authored Shetty-home availability windows and is recoverable', async () => {
  const youth = await loadModuleGraph('src/story/arcs/youth.ts');
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const flags = ['met-isha', 'isha-arc-3-complete'];

  for (const [day, period, dayIndex] of [
    ['SATURDAY', 'MORNING', 26]
  ]) {
    const scene = youth.getIshaChapterTwoEvent(day, period, 'shetty-home', flags, 4);
    assert.ok(scene, day);
    assert.equal(scene.id, 'c2-isha-print-test');
    assert.ok(world.peopleAt(day, period, 'shetty-home', flags, dayIndex).some(person => person.id === 'isha-shetty'));
  }

  assert.equal(youth.getIshaChapterTwoEvent('TUESDAY', 'AFTERNOON', 'shetty-home', flags, 3), null);
  assert.equal(youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', flags, 3), null);
  assert.equal(youth.getIshaChapterTwoEvent('SATURDAY', 'AFTERNOON', 'shetty-home', flags, 4), null);
  assert.equal(youth.getIshaChapterTwoEvent('THURSDAY', 'EVENING', 'shetty-home', flags, 4), null);
  assert.equal(youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', [...flags, 'c2-isha-print-test-complete'], 4), null);
  assert.equal(youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'nayak-home', flags, 4), null);
});

test('Isha’s three print-test choices preserve distinct friendship memories without romance stats', async () => {
  const youth = await loadModuleGraph('src/story/arcs/youth.ts');
  const progression = await loadModuleGraph('src/story/progression.ts');
  const scene = youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', ['met-isha', 'isha-arc-3-complete'], 4);
  const expected = ['c2-isha-distance-test', 'c2-isha-hierarchy', 'c2-isha-balance'];

  for (const [index, choice] of scene.choices.entries()) {
    const state = {
      relationships: { 'isha-shetty': { ...stats } },
      memories: { 'isha-shetty': [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(expected[index]));
    assert.equal(state.memories['isha-shetty'].length, 1);
    assert.equal(state.relationships['isha-shetty'].chemistry, 0);
    assert.equal(state.relationships['isha-shetty'].affection, 0);
  }
});

test('the integrated resolver preserves Isha’s existing arc and then exposes C2-10', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));
  const first = arcs.getCharacterArcEvent('THURSDAY', 'AFTERNOON', 'shetty-home', ['met-isha'], relationships, 3);
  assert.equal(first.id, 'isha-arc-brief');

  const c2 = arcs.getCharacterArcEvent('SATURDAY', 'MORNING', 'shetty-home', ['met-isha', 'isha-arc-1-complete', 'isha-arc-2-complete', 'isha-arc-3-complete'], relationships, 4);
  assert.equal(c2.id, 'c2-isha-print-test');
});

test('the shared-square trial reflects only the Isha print-test outcome actually chosen', async () => {
  const shared = await loadModuleGraph('src/story/arcs/shared-space.ts');
  const base = ['met-ananya', 'c2-shared-space-1-complete'];
  const distance = shared.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', [...base, 'c2-isha-distance-test'], 3, ['ananya']);
  const hierarchy = shared.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', [...base, 'c2-isha-hierarchy'], 3, ['ananya']);
  const balance = shared.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', [...base, 'c2-isha-balance'], 3, ['ananya']);
  const untouched = shared.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', base, 3, ['ananya']);

  assert.match(distance.text, /distance test beside the revised print/);
  assert.match(hierarchy.text, /event, date and location ahead/);
  assert.match(balance.text, /kept the illustration while reducing its space/);
  assert.doesNotMatch(untouched.text, /Isha has kept the distance test|Isha has moved the event|Isha has kept the illustration/);
});
