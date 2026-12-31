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

test('Devika story dialogue uses real paragraph breaks', async () => {
  const source = await readFile(new URL('../src/story/arcs/devika.ts', import.meta.url), 'utf8');
  assert.equal(source.includes(".join('\\\\n\\\\n')"), false);
});
const keys = [
  'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
  'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
  'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
  'nandini', 'arjun', 'ajja', 'ajji'
];
const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));

test('C2-11 waits for C2-06 and is only offered at Devika’s Thursday-evening home window from week three', async () => {
  const arc = await loadModuleGraph('src/story/arcs/devika.ts');
  const flags = ['met-devika', 'c2-devika-agreement-complete'];
  assert.equal(arc.getDevikaExceptionEvent('THURSDAY', 'EVENING', 'devika-home', flags, 2), null);
  assert.equal(arc.getDevikaExceptionEvent('TUESDAY', 'EVENING', 'devika-home', flags, 3), null);
  assert.equal(arc.getDevikaExceptionEvent('THURSDAY', 'AFTERNOON', 'devika-home', flags, 3), null);
  assert.equal(arc.getDevikaExceptionEvent('THURSDAY', 'EVENING', 'tea', flags, 3), null);
  assert.equal(arc.getDevikaExceptionEvent('THURSDAY', 'EVENING', 'devika-home', ['met-devika'], 3), null);
  assert.equal(arc.getDevikaExceptionEvent('THURSDAY', 'EVENING', 'devika-home', flags, 3).id, 'c2-devika-exception');
  assert.match(arc.getDevikaExceptionEvent('THURSDAY', 'EVENING', 'devika-home', flags, 3).text, /held this question back until we had the basic wording in place/);
  assert.equal(arc.getDevikaExceptionEvent('THURSDAY', 'EVENING', 'devika-home', [...flags, 'c2-devika-exception-complete'], 3), null);
});

test('C2-11 uses Devika’s real scheduled home presence and remains recoverable on later Thursdays', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const arc = await loadModuleGraph('src/story/arcs/devika.ts');
  const flags = ['met-devika', 'c2-devika-agreement-complete'];
  for (const [week, dayIndex] of [[3, 17], [4, 24]]) {
    const people = world.peopleAt('THURSDAY', 'EVENING', 'devika-home', flags, dayIndex);
    assert.ok(people.some(person => person.id === 'devika' && person.status === 'around'));
    assert.equal(arc.getDevikaExceptionEvent('THURSDAY', 'EVENING', 'devika-home', flags, week).id, 'c2-devika-exception');
  }
});

test('the integrated resolver keeps C2-06 ahead of C2-11, then exposes the exception scene', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const before = arcs.getCharacterArcEvent('THURSDAY', 'EVENING', 'devika-home', ['met-devika'], relationships, 3);
  assert.equal(before.id, 'c2-devika-agreement');

  const after = arcs.getCharacterArcEvent(
    'THURSDAY', 'EVENING', 'devika-home',
    ['met-devika', 'c2-devika-agreement-complete', 'c2-devika-clear'],
    relationships, 3
  );
  assert.equal(after.id, 'c2-devika-exception');
});

test('C2-11 choices record distinct practical outcomes without chemistry or affection', async () => {
  const arc = await loadModuleGraph('src/story/arcs/devika.ts');
  const progression = await loadModuleGraph('src/story/progression.ts');
  const scene = arc.getDevikaExceptionEvent(
    'THURSDAY', 'EVENING', 'devika-home',
    ['met-devika', 'c2-devika-agreement-complete'], 3
  );
  const expected = ['c2-exception-essential', 'c2-exception-swap', 'c2-exception-voluntary'];
  for (const [index, choice] of scene.choices.entries()) {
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

test('the shared-square trial carries only the exception outcome actually chosen', async () => {
  const shared = await loadModuleGraph('src/story/arcs/shared-space.ts');
  const base = ['met-ananya', 'c2-shared-space-1-complete'];
  const cases = [
    ['c2-exception-essential', /separates essential checks from routine rota jobs/],
    ['c2-exception-swap', /names tasks rather than fixed households/],
    ['c2-exception-voluntary', /arrangement stays small and voluntary/]
  ];
  const untouched = shared.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', base, 3, ['ananya']);
  assert.ok(untouched);
  for (const [flag, phrase] of cases) {
    const event = shared.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', [...base, flag], 3, ['ananya']);
    assert.ok(event);
    assert.match(event.text, phrase);
  }
});
