import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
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

const flags = [
  'met-meera',
  'meera-arc-complete',
  'meera-arc-photo-walk',
  'c2-meera-photo-essay-complete'
];
const stats = { familiarity: 2, trust: 1, chemistry: 2, affection: 0, respect: 1 };

test('Meera’s adult romance opener requires a completed arc, mutual history and the photo-walk invitation', async () => {
  const romance = await loadModule('src/story/arcs/meera-romance.ts');
  const world = await loadModule('src/world/daily-loop.ts');

  assert.equal(romance.getMeeraRomanceEvent('MONDAY', 'EVENING', 'meera-home', flags, stats, 3), null);
  assert.equal(romance.getMeeraRomanceEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera'], stats, 4), null);
  assert.equal(romance.getMeeraRomanceEvent('MONDAY', 'EVENING', 'meera-home', flags, { ...stats, chemistry: 1 }, 4), null);
  assert.equal(romance.getMeeraRomanceEvent('MONDAY', 'EVENING', 'meera-home', flags, { ...stats, trust: 0 }, 4), null);
  assert.equal(romance.getMeeraRomanceEvent('TUESDAY', 'EVENING', 'meera-home', flags, stats, 4), null);
  assert.equal(romance.getMeeraRomanceEvent('MONDAY', 'AFTERNOON', 'meera-home', flags, stats, 4), null);
  assert.equal(romance.getMeeraRomanceEvent('MONDAY', 'EVENING', 'tea', flags, stats, 4), null);

  const event = romance.getMeeraRomanceEvent('MONDAY', 'EVENING', 'meera-home', flags, stats, 4);
  assert.ok(event);
  assert.equal(event.id, 'meera-romance-first-step');
  assert.equal(event.completeFlag, 'meera-romance-first-step-complete');
  assert.equal(event.choices.length, 2);
  assert.match(event.text, /rather ask than guess/);

  const scheduled = world.peopleAt('MONDAY', 'EVENING', 'meera-home', flags, 4);
  assert.ok(scheduled.some(person => person.id === 'meera' && person.status === 'around'));
});

test('Meera’s romantic response is opt-in and the friendship choice does not create romance', async () => {
  const romance = await loadModule('src/story/arcs/meera-romance.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = romance.getMeeraRomanceEvent('WEDNESDAY', 'EVENING', 'meera-home', flags, stats, 4);
  assert.ok(event);

  const romantic = { relationships: { meera: { ...stats } }, memories: { meera: [] }, flags: [] };
  progression.applyChoiceEffects(romantic, event.choices[0].effects);
  assert.ok(romantic.flags.includes('meera-romance-mutual-interest'));
  assert.equal(romantic.relationships.meera.affection, 1);
  assert.equal(romantic.relationships.meera.chemistry, 3);
  assert.equal(romantic.memories.meera.length, 1);

  const friendship = { relationships: { meera: { ...stats } }, memories: { meera: [] }, flags: [] };
  progression.applyChoiceEffects(friendship, event.choices[1].effects);
  assert.ok(friendship.flags.includes('meera-romance-friends'));
  assert.equal(friendship.relationships.meera.affection, 0);
  assert.equal(friendship.relationships.meera.chemistry, 2);
  assert.equal(friendship.memories.meera.length, 1);
});

test('the integrated resolver exposes the romance opener only after Meera’s existing arc and invitation', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));
  const event = arcs.getCharacterArcEvent('MONDAY', 'EVENING', 'meera-home', flags, relationships, 4);
  assert.ok(event);
  assert.equal(event.id, 'meera-romance-first-step');

  const beforeInvitation = arcs.getCharacterArcEvent(
    'MONDAY', 'EVENING', 'meera-home',
    flags.filter(flag => flag !== 'meera-arc-photo-walk'),
    relationships,
    4
  );
  assert.equal(beforeInvitation, null);
});


test('Meera’s adult intimate scene requires mutual interest, an explicit opt-in and a later visit', async () => {
  const romance = await loadModule('src/story/arcs/meera-romance.ts');
  const progression = await loadModule('src/story/progression.ts');
  const readyFlags = [...flags, 'meera-romance-first-step-complete', 'meera-romance-mutual-interest'];
  const readyStats = { ...stats, trust: 2, chemistry: 3, affection: 1 };

  assert.equal(romance.getMeeraIntimateEvent('MONDAY', 'EVENING', 'meera-home', readyFlags, readyStats, 4), null);
  assert.equal(romance.getMeeraIntimateEvent('MONDAY', 'EVENING', 'meera-home', flags, readyStats, 5), null);
  assert.equal(romance.getMeeraIntimateEvent('MONDAY', 'EVENING', 'meera-home', readyFlags, { ...readyStats, affection: 0 }, 5), null);

  const event = romance.getMeeraIntimateEvent('MONDAY', 'EVENING', 'meera-home', readyFlags, readyStats, 5);
  assert.ok(event);
  assert.equal(event.id, 'meera-romance-intimate-evening');
  assert.equal(event.completeFlag, 'meera-romance-intimate-evening-complete');
  assert.match(event.choices[0].response, /We take our time undressing each other/);
  assert.match(event.choices[0].response, /both chosen it/);

  const intimate = { relationships: { meera: { ...readyStats } }, memories: { meera: [] }, flags: [] };
  progression.applyChoiceEffects(intimate, event.choices[0].effects);
  assert.ok(intimate.flags.includes('meera-romance-intimacy-consensual'));
  assert.equal(intimate.relationships.meera.affection, 2);
  assert.equal(intimate.memories.meera.length, 1);

  const deferred = { relationships: { meera: { ...readyStats } }, memories: { meera: [] }, flags: [] };
  progression.applyChoiceEffects(deferred, event.choices[1].effects);
  assert.ok(deferred.flags.includes('meera-romance-intimacy-deferred'));
  assert.equal(deferred.relationships.meera.affection, 2);
});

test('the integrated resolver prioritises Meera’s intimate follow-up after mutual interest', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats, trust: 2, chemistry: 3, affection: 1 }]));
  const readyFlags = [...flags, 'meera-romance-first-step-complete', 'meera-romance-mutual-interest'];
  const event = arcs.getCharacterArcEvent('MONDAY', 'EVENING', 'meera-home', readyFlags, relationships, 5);
  assert.ok(event);
  assert.equal(event.id, 'meera-romance-intimate-evening');
});
