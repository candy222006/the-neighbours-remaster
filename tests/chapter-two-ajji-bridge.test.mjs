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

const stats = {
  familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0
};

test('Ajji’s Chapter Two cuttings scene follows her existing evening schedule and is recoverable', async () => {
  const arc = await loadModule('src/story/arcs/grandparents.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  assert.equal(arc.getAjjiChapterTwoEvent('TUESDAY', 'EVENING', 'home', [], 1), null);
  for (const day of ['TUESDAY', 'WEDNESDAY', 'FRIDAY']) {
    const event = arc.getAjjiChapterTwoEvent(day, 'EVENING', 'home', [], 2);
    assert.ok(event, day);
    assert.equal(event.id, 'c2-ajji-cuttings');
    const people = world.peopleAt(day, 'EVENING', 'home', [], 8);
    assert.ok(people.some(person => person.id === 'ajji' && person.status === 'around'));
  }
  assert.equal(arc.getAjjiChapterTwoEvent('MONDAY', 'EVENING', 'home', [], 2), null);
  assert.equal(arc.getAjjiChapterTwoEvent('THURSDAY', 'EVENING', 'home', [], 2), null);
  assert.equal(arc.getAjjiChapterTwoEvent('TUESDAY', 'AFTERNOON', 'home', [], 2), null);
});

test('Ajji’s veranda scene keeps personal cuttings separate from any square contribution', async () => {
  const arc = await loadModule('src/story/arcs/grandparents.ts');
  const event = arc.getAjjiChapterTwoEvent('TUESDAY', 'EVENING', 'home', [], 2);
  assert.match(event.text, /asks whether I want a cutting/);
  assert.match(event.text, /The square layout remains undecided/);
  assert.match(event.text, /someone has actually agreed to look after it/);
  assert.doesNotMatch(event.text, /Deepa asked|Deepa from the Shetty house|bring a few cuttings/);
  assert.equal(event.choices.length, 2);
  assert.deepEqual(event.choices.map(choice => choice.label), [
    'Accept the cutting and look after it at home.',
    'Leave the cutting with Ajji.'
  ]);
});

test('Ajji’s Chapter Two scene adapts to her existing independent plant arc', async () => {
  const arc = await loadModule('src/story/arcs/grandparents.ts');
  const untouched = arc.getAjjiChapterTwoEvent('TUESDAY', 'EVENING', 'home', [], 2);
  const marketPlan = arc.getAjjiChapterTwoEvent('TUESDAY', 'EVENING', 'home', ['ajji-arc-1-complete', 'ajji-arc-own-plants'], 2);
  const completedMarket = arc.getAjjiChapterTwoEvent('TUESDAY', 'EVENING', 'home', ['ajji-arc-3-complete'], 2);
  assert.match(untouched.text, /still deciding which cuttings/);
  assert.match(marketPlan.text, /kept a jasmine and a kitchen herb/);
  assert.match(completedMarket.text, /jasmine she kept for the veranda is still there/);
  assert.match(completedMarket.text, /the cutting for the square is a different one/i);
});

test('Ajji’s choices record only a personal cutting decision, not a square-care commitment', async () => {
  const arc = await loadModule('src/story/arcs/grandparents.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getAjjiChapterTwoEvent('TUESDAY', 'EVENING', 'home', [], 2);
  const expectedFlags = ['c2-ajji-personal-cutting-accepted', 'c2-ajji-personal-cutting-declined'];
  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { ajji: { ...stats } },
      memories: { ajji: [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(expectedFlags[index]));
    assert.equal(state.memories.ajji.length, 1);
    assert.equal(state.relationships.ajji.chemistry, 0);
    assert.equal(state.relationships.ajji.affection, 0);
    assert.deepEqual(choice.effects[0].changes, {});
  }
});

test('C2-50 runs before Ajji’s optional market arc and leaves that arc available', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));
  const mainline = arcs.getCharacterArcEvent('TUESDAY', 'AFTERNOON', 'market', [], relationships, 2);
  assert.equal(mainline.id, 'c2-50-ajji-market-outing');
  const optionalArc = arcs.getCharacterArcEvent(
    'TUESDAY', 'AFTERNOON', 'market', ['c2-50-complete', 'visited-market'], relationships, 2
  );
  assert.equal(optionalArc.id, 'ajji-arc-cuttings');
  const chapterTwo = arcs.getCharacterArcEvent('TUESDAY', 'EVENING', 'home', [], relationships, 2);
  assert.equal(chapterTwo.id, 'c2-ajji-cuttings');
});
