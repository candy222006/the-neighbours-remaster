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
        const specifier = match[2];
        const childUrl = new URL(specifier.endsWith('.ts') ? specifier : specifier + '.ts', moduleUrl);
        const childDataUrl = await compile(childUrl);
        javascript = javascript.replace(match[0], 'from ' + JSON.stringify(childDataUrl));
      }
      return 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
    })();
    cache.set(moduleUrl.href, pending);
    return pending;
  }

  const dataUrl = await compile(new URL('../' + path, import.meta.url));
  return import(dataUrl);
}

const adultKeys = ['deepa-shetty', 'kiran-shetty'];
const relationships = Object.fromEntries(adultKeys.map(key => [key, {
  familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0
}]));

test('Deepa’s Chapter Two scene is available at her real morning home schedule and recovers if missed', async () => {
  const arc = await loadModule('src/story/arcs/shetty-household.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  assert.equal(arc.getShettyHouseholdArcEvent('MONDAY', 'MORNING', 'shetty-home', [], 1), null);

  const event = arc.getShettyHouseholdArcEvent('MONDAY', 'MORNING', 'shetty-home', [], 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-deepa-shade');
  assert.equal(event.character, 'deepa-shetty');
  assert.equal(event.choices.length, 3);
  assert.match(event.text, /[\\u0C80-\\u0CFF]/);
  const people = world.peopleAt('MONDAY', 'MORNING', 'shetty-home', [], 7);
  assert.ok(people.some(person => person.id === 'deepa-shetty' && person.status === 'around'));

  const missedMonday = arc.getShettyHouseholdArcEvent('THURSDAY', 'MORNING', 'shetty-home', [], 2);
  assert.ok(missedMonday);
  assert.equal(missedMonday.id, 'c2-deepa-shade');
  assert.equal(arc.getShettyHouseholdArcEvent('THURSDAY', 'AFTERNOON', 'shetty-home', [], 2), null);
});

test('Deepa’s three responses record her first meeting and distinct non-romantic outcomes', async () => {
  const arc = await loadModule('src/story/arcs/shetty-household.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getShettyHouseholdArcEvent('MONDAY', 'MORNING', 'shetty-home', [], 2);

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { ...relationships, 'deepa-shetty': { ...relationships['deepa-shetty'] } },
      memories: { 'deepa-shetty': [], 'kiran-shetty': [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes('met-deepa-shetty'));
    assert.ok(state.flags.includes(['c2-deepa-light', 'c2-deepa-children', 'c2-deepa-space'][index]));
    assert.equal(state.memories['deepa-shetty'].length, 1);
    assert.equal(state.relationships['deepa-shetty'].chemistry, 0);
    assert.equal(state.relationships['deepa-shetty'].affection, 0);
    assert.equal(state.memories['kiran-shetty'].length, 0);
  }
});

test('Kiran’s repair conversation follows his Monday/Wednesday/Friday evening schedule', async () => {
  const arc = await loadModule('src/story/arcs/shetty-household.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  const event = arc.getShettyHouseholdArcEvent('MONDAY', 'EVENING', 'shetty-home', [], 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-kiran-repair');
  assert.equal(event.character, 'kiran-shetty');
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
        const specifier = match[2];
        const childUrl = new URL(specifier.endsWith('.ts') ? specifier : specifier + '.ts', moduleUrl);
        const childDataUrl = await compile(childUrl);
        javascript = javascript.replace(match[0], 'from ' + JSON.stringify(childDataUrl));
      }
      return 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
    })();
    cache.set(moduleUrl.href, pending);
    return pending;
  }

  const dataUrl = await compile(new URL('../' + path, import.meta.url));
  return import(dataUrl);
}

const adultKeys = ['deepa-shetty', 'kiran-shetty'];
const relationships = Object.fromEntries(adultKeys.map(key => [key, {
  familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0
}]));

test('Deepa’s Chapter Two scene is available at her real morning home schedule and recovers if missed', async () => {
  const arc = await loadModule('src/story/arcs/shetty-household.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  assert.equal(arc.getShettyHouseholdArcEvent('MONDAY', 'MORNING', 'shetty-home', [], 1), null);

  const event = arc.getShettyHouseholdArcEvent('MONDAY', 'MORNING', 'shetty-home', [], 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-deepa-shade');
  assert.equal(event.character, 'deepa-shetty');
  assert.equal(event.choices.length, 3);
  assert.match(event.text, /[\\u0C80-\\u0CFF]/);
  const people = world.peopleAt('MONDAY', 'MORNING', 'shetty-home', [], 7);
  assert.ok(people.some(person => person.id === 'deepa-shetty' && person.status === 'around'));

  const missedMonday = arc.getShettyHouseholdArcEvent('THURSDAY', 'MORNING', 'shetty-home', [], 2);
  assert.ok(missedMonday);
  assert.equal(missedMonday.id, 'c2-deepa-shade');
  assert.equal(arc.getShettyHouseholdArcEvent('THURSDAY', 'AFTERNOON', 'shetty-home', [], 2), null);
});

test('Deepa’s three responses record her first meeting and distinct non-romantic outcomes', async () => {
  const arc = await loadModule('src/story/arcs/shetty-household.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getShettyHouseholdArcEvent('MONDAY', 'MORNING', 'shetty-home', [], 2);

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { ...relationships, 'deepa-shetty': { ...relationships['deepa-shetty'] } },
      memories: { 'deepa-shetty': [], 'kiran-shetty': [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes('met-deepa-shetty'));
    assert.ok(state.flags.includes(['c2-deepa-light', 'c2-deepa-children', 'c2-deepa-space'][index]));
    assert.equal(state.memories['deepa-shetty'].length, 1);
    assert.equal(state.relationships['deepa-shetty'].chemistry, 0);
    assert.equal(state.relationships['deepa-shetty'].affection, 0);
    assert.equal(state.memories['kiran-shetty'].length, 0);
  }
});

test('Kiran’s repair conversation follows his Monday/Wednesday/Friday evening schedule', async () => {
  const arc = await loadModule('src/story/arcs/shetty-household.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  const event = arc.getShettyHouseholdArcEvent('MONDAY', 'EVENING', 'shetty-home', [], 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-kiran-repair');
  assert.equal(event.character, 'kiran-shetty');
  assert.equal(event.choices.length, 3);
  assert.match(event.text, /[\\u0C80-\\u0CFF]/);

  for (const day of ['MONDAY', 'WEDNESDAY', 'FRIDAY']) {
    const people = world.peopleAt(day, 'EVENING', 'shetty-home', [], 7);
    assert.ok(people.some(person => person.id === 'kiran-shetty' && person.status === 'around'), day);
    assert.ok(arc.getShettyHouseholdArcEvent(day, 'EVENING', 'shetty-home', [], 2));
  }
  assert.equal(arc.getShettyHouseholdArcEvent('TUESDAY', 'EVENING', 'shetty-home', [], 2), null);
  assert.equal(arc.getShettyHouseholdArcEvent('MONDAY', 'MORNING', 'shetty-home', [], 2).id, 'c2-deepa-shade');
});

test('Kiran’s choices preserve the difference between advice, a visual check and professional repair', async () => {
  const arc = await loadModule('src/story/arcs/shetty-household.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getShettyHouseholdArcEvent('MONDAY', 'EVENING', 'shetty-home', [], 2);

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { ...relationships, 'kiran-shetty': { ...relationships['kiran-shetty'] } },
      memories: { 'deepa-shetty': [], 'kiran-shetty': [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes('met-kiran-shetty'));
    assert.ok(state.flags.includes(['c2-kiran-safety', 'c2-kiran-boundary', 'c2-kiran-sequence'][index]));
    assert.equal(state.memories['kiran-shetty'].length, 1);
    assert.equal(state.relationships['kiran-shetty'].chemistry, 0);
    assert.equal(state.relationships['kiran-shetty'].affection, 0);
    assert.equal(state.memories['deepa-shetty'].length, 0);
  }
  assert.match(event.text, /not a plan of the square/);
  assert.match(event.text, /will not promise a repair before someone checks/);
  assert.match(event.choices[1].response, /not a professional inspection/);
});

test('completed Shetty household scenes do not repeat, and their first-meeting flags do not gate ordinary dialogue', async () => {
  const arc = await loadModule('src/story/arcs/shetty-household.ts');
  assert.equal(arc.getShettyHouseholdArcEvent('TUESDAY', 'MORNING', 'shetty-home', ['c2-deepa-shade-complete'], 2), null);
  assert.equal(arc.getShettyHouseholdArcEvent('WEDNESDAY', 'EVENING', 'shetty-home', ['c2-kiran-repair-complete'], 2), null);
  assert.ok(arc.getShettyHouseholdArcEvent('THURSDAY', 'MORNING', 'shetty-home', ['met-deepa-shetty'], 2));
});


test('the integrated arc resolver exposes Deepa and Kiran after established story priorities', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const allRelationships = Object.fromEntries(keys.map(key => [key, {
    familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0
  }]));

  const deepa = arcs.getCharacterArcEvent('MONDAY', 'MORNING', 'shetty-home', [], allRelationships, 2);
  assert.ok(deepa);
  assert.equal(deepa.id, 'c2-deepa-shade');
  const kiran = arcs.getCharacterArcEvent('MONDAY', 'EVENING', 'shetty-home', [], allRelationships, 2);
  assert.ok(kiran);
  assert.equal(kiran.id, 'c2-kiran-repair');
});

test('the main arc resolver adds Shetty adults after existing principal, youth, grandparent and shared-space priorities', async () => {
  const index = await readFile(new URL('../src/story/arcs/index.ts', import.meta.url), 'utf8');
  assert.match(index, /import \{ getShettyHouseholdArcEvent \} from '\.\/shetty-household'/);
  assert.match(index, /getSharedSpaceArcEvent\(day, period, locationId, flags, week\)\s*\?\? getShettyHouseholdArcEvent\(day, period, locationId, flags, week\)/);
});
