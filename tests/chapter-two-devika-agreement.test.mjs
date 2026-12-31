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

test('C2-43 replaces the old C2-06 and C2-11 Devika encounters', async () => {
  const arc = await loadModule('src/story/arcs/devika.ts');
  const event = arc.getDevikaMainlineEvent('THURSDAY', 'EVENING', 'devika-home', ['met-devika'], 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-43-devika-agreement-boundary');
  assert.equal(event.completeFlag, 'c2-43-complete');
  assert.equal(event.speaker, 'Narration');
  assert.equal(event.choices.length, 4);
  assert.match(event.text, /Devika has a draft open on her tablet/);
  assert.match(event.text, /An exception is not a loophole if the arrangement was never compulsory/);
  assert.match(event.text, /No resident is expected to carry out repairs/);
  assert.equal(arc.getDevikaMainlineEvent('THURSDAY', 'EVENING', 'devika-home', [], 2), null);
  assert.equal(arc.getDevikaMainlineEvent('THURSDAY', 'EVENING', 'devika-home', ['met-devika', 'c2-43-missed'], 2), null);

  assert.equal(
    arc.getDevikaChapterTwoEvent('TUESDAY', 'EVENING', 'devika-home', ['met-devika'], 2),
    null,
    'the old C2-06 Tuesday slot is consolidated into C2-43'
  );
  assert.equal(
    arc.getDevikaExceptionEvent('THURSDAY', 'EVENING', 'devika-home',
      ['met-devika', 'c2-devika-agreement-complete', 'c2-devika-exception-complete'], 3),
    null,
    'the old C2-11 exception scene is consolidated into C2-43'
  );
});

test("C2-53 is a separate Tuesday-evening personal work-boundary scene", async () => {
  const world = await loadModule("src/world/daily-loop.ts");
  const arc = await loadModule("src/story/arcs/devika.ts");
  const flags = ["met-devika"];
  const people = world.peopleAt("TUESDAY", "EVENING", "devika-home", flags, 15);
  assert.ok(people.some(person => person.id === "devika" && person.status === "around"));

  const event = arc.getDevikaPersonalWorkBoundaryEvent("TUESDAY", "EVENING", "devika-home", flags, 3);
  assert.ok(event);
  assert.equal(event.id, "c2-53-devika-work-boundary");
  assert.equal(event.character, "devika");
  assert.equal(event.speaker, "Narration");
  assert.equal(event.completeFlag, "c2-53-complete");
  assert.equal(event.requiresCharacterPresence, true);
  assert.match(event.text, /I'm almost done/);
  assert.match(event.text, /should only take a minute/);
  assert.match(event.text, /Aytu\. Tomorrow is soon enough\./);
  assert.doesNotMatch(event.text, /shared-space agreement|maintenance rota|bench should move/i);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects, []);

  assert.equal(arc.getDevikaPersonalWorkBoundaryEvent("TUESDAY", "EVENING", "devika-home", [], 3), null);
  assert.equal(arc.getDevikaPersonalWorkBoundaryEvent("TUESDAY", "EVENING", "devika-home", [...flags, "c2-53-complete"], 3), null);
  assert.equal(arc.getDevikaPersonalWorkBoundaryEvent("WEDNESDAY", "EVENING", "devika-home", flags, 3), null);
  assert.equal(arc.getDevikaChapterTwoEvent("TUESDAY", "EVENING", "devika-home", flags, 3), null,
    "the legacy agreement event must not occupy or follow the C2-53 personal scene in this window");
  assert.equal(arc.getDevikaChapterTwoEvent("THURSDAY", "EVENING", "devika-home", flags, 3)?.id, "c2-devika-agreement",
    "the separate Thursday agreement follow-up remains available");
});

test("the integrated resolver selects C2-53 on Devika's scheduled Tuesday-evening home window", async () => {
  const arcs = await loadModuleGraph("src/story/arcs/index.ts");
  const keys = [
    "ananya", "meera", "devika", "isha-shetty", "kabir-shetty",
    "kiran-shetty", "deepa-shetty", "rohan-nayak", "tara-nayak",
    "sandeep-nayak", "kavitha-nayak", "lakshmi", "raghav",
    "nandini", "arjun", "ajja", "ajji"
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));
  const event = arcs.getCharacterArcEvent("TUESDAY", "EVENING", "devika-home", ["met-devika"], relationships, 3);
  assert.ok(event);
  assert.equal(event.id, "c2-53-devika-work-boundary");
});

test('C2-43 four choices store distinct memories and non-romantic outcomes', async () => {
  const arc = await loadModule('src/story/arcs/devika.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getDevikaMainlineEvent('THURSDAY', 'EVENING', 'devika-home', ['met-devika'], 2);
  const expected = ['c2-devika-clear', 'c2-devika-sequence', 'c2-devika-plain', 'c2-devika-task-swap'];

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { devika: { ...stats } },
      memories: { devika: [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(expected[index]));
    assert.ok(state.flags.includes('c2-devika-agreement-complete'));
    assert.ok(state.flags.includes('c2-devika-exception-complete'));
    assert.equal(state.memories.devika.length, 1);
    assert.equal(state.relationships.devika.chemistry, 0);
    assert.equal(state.relationships.devika.affection, 0);
  }
});

test('the integrated resolver exposes C2-43 on Devika’s real Thursday home schedule', async () => {
  const world = await loadModule('src/world/daily-loop.ts');
  const people = world.peopleAt('THURSDAY', 'EVENING', 'devika-home', ['met-devika'], 10);
  assert.ok(people.some(person => person.id === 'devika' && person.status === 'around'));

  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));
  const event = arcs.getCharacterArcEvent('THURSDAY', 'EVENING', 'devika-home', ['met-devika'], relationships, 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-43-devika-agreement-boundary');
});
