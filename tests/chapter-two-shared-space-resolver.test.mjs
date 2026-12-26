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

const characterKeys = [
  'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
  'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
  'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
  'nandini', 'arjun', 'ajja', 'ajji'
];
const relationships = Object.fromEntries(characterKeys.map(key => [key, {
  familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0
}]));

test('C2-01 reaches the shared-space opening through the integrated resolver at its real schedule window', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const flags = ['met-ananya', 'met-meera', 'met-devika'];
  const event = arcs.getCharacterArcEvent(
    'SATURDAY', 'AFTERNOON', 'square', flags, relationships, 2
  );
  assert.equal(event.id, 'c2-shared-space-opening');
  assert.ok(['ananya', 'meera', 'devika'].includes(event.character));

  const people = world.peopleAt('SATURDAY', 'AFTERNOON', 'square', flags, 12);
  for (const id of ['ananya', 'meera', 'devika']) {
    assert.ok(people.some(person => person.id === id && person.status === 'around'), id + ' must be around');
  }
});

test('C2-12 reaches the shared-space trial through the integrated resolver after C2-01', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const flags = ['met-meera', 'c2-shared-space-1-complete'];
  const event = arcs.getCharacterArcEvent(
    'SATURDAY', 'AFTERNOON', 'square', flags, relationships, 3
  );
  assert.equal(event.id, 'c2-shared-space-trial');
  assert.equal(event.character, 'meera');
  assert.equal(event.completeFlag, 'c2-shared-space-2-complete');

  const people = world.peopleAt('SATURDAY', 'AFTERNOON', 'square', flags, 19);
  assert.ok(people.some(person => person.id === 'meera' && person.status === 'around'));
  assert.equal(arcs.getCharacterArcEvent(
    'MONDAY', 'AFTERNOON', 'square', flags, relationships, 3
  ), null);
});

test('the integrated resolver preserves the shared-space lead privacy rules', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const cases = [
    { flags: ['met-meera'], lead: 'meera', absent: ['Ananya', 'Devika'] },
    { flags: ['met-devika'], lead: 'devika', absent: ['Ananya', 'Meera'] },
    { flags: ['met-ananya'], lead: 'ananya', absent: ['Meera', 'Devika'] }
  ];

  for (const scenario of cases) {
    const event = arcs.getCharacterArcEvent(
      'SATURDAY', 'AFTERNOON', 'square', scenario.flags, relationships, 2
    );
    assert.equal(event.id, 'c2-shared-space-opening');
    assert.equal(event.character, scenario.lead);
    for (const name of scenario.absent) assert.equal(event.text.includes(name), false);
  }
});
