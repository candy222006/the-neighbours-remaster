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

test('C2-58 is available at the Nayak home and recovers Rohan’s first meeting', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  const event = arc.getRohanMainlineInviteEvent('MONDAY', 'EVENING', 'nayak-home', [], 3);
  assert.ok(event);
  assert.equal(event.id, 'c2-58-rohan-invitation');
  assert.equal(event.completeFlag, 'c2-58-complete');
  assert.equal(event.choices.length, 4);
  assert.equal(event.speaker, 'Narration');
  assert.match(event.text, /I’m Rohan\. You’re staying with your grandparents, right\? I don’t think we’ve properly met\./);
  assert.ok(event.choices.every(choice => choice.effects.some(effect => effect.flag === 'met-rohan')));
  assert.ok(world.peopleAt('MONDAY', 'EVENING', 'nayak-home', [], 14)
    .some(person => person.id === 'rohan-nayak' && person.status === 'around'));

  assert.equal(arc.getRohanMainlineInviteEvent('FRIDAY', 'EVENING', 'nayak-home', [], 2), null);
  assert.equal(arc.getRohanMainlineInviteEvent('SATURDAY', 'EVENING', 'nayak-home', [], 2), null, 'the old choice slot is no longer used');
  assert.equal(arc.getRohanMainlineInviteEvent('MONDAY', 'EVENING', 'nayak-home', ['c2-58-missed'], 3), null);
  assert.equal(arc.getRohanMainlineInviteEvent('MONDAY', 'EVENING', 'nayak-home', ['c2-58-complete'], 3), null);
  assert.equal(arc.getRohanArcEvent('TUESDAY', 'EVENING', 'nayak-home', ['c2-58-missed']), null, 'the legacy introduction must not bypass the missed mainline window before C2-26');
});

test('C2-58 four invitation outcomes store mutually exclusive memories', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getRohanMainlineInviteEvent('MONDAY', 'EVENING', 'nayak-home', [], 3);
  const expected = ['r2-invite-one-game', 'r2-invite-delegate', 'r2-invite-open-time', 'r2-invite-unsent'];

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { 'rohan-nayak': { ...stats } },
      memories: { 'rohan-nayak': [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(expected[index]));
    assert.ok(state.flags.includes('met-rohan'));
    assert.equal(state.memories['rohan-nayak'].length, 2);
    assert.equal(state.relationships['rohan-nayak'].chemistry, 0);
    assert.equal(state.relationships['rohan-nayak'].affection, 0);
    assert.equal(expected.filter(flag => state.flags.includes(flag)).length, 1);
  }
});

test('C2-60 restores Isha’s complete post-choice coursework continuation', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  const event = arc.getIshaMainlineDesignEvent('SATURDAY', 'MORNING', 'shetty-home', ['met-isha', 'met-deepa-shetty'], 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-60-isha-coursework');
  assert.equal(event.completeFlag, 'c2-60-complete');
  assert.equal(event.choices.length, 4);
  assert.ok(world.peopleAt('SATURDAY', 'MORNING', 'shetty-home', ['met-isha', 'met-deepa-shetty'], 12)
    .some(person => person.id === 'deepa-shetty' && person.status === 'around'));
  for (const choice of event.choices) {
    assert.match(choice.response, /Deepa gives the prints back to her/);
    assert.match(choice.response, /The next useful step is to print the revised spacing/);
    assert.match(choice.response, /Her phone lights beside the laptop/);
    assert.match(choice.response, /Before I leave, she turns the scrap sheet around/);
    assert.match(choice.response, /She puts the sheet beneath her notebook instead of throwing it away/);
  }
  assert.equal(event.choices.every(choice => choice.effects.some(effect => effect.flag?.startsWith('c2-60-'))), true);
  assert.equal(arc.getIshaMainlineDesignEvent('FRIDAY', 'MORNING', 'shetty-home', ['met-isha'], 2), null);
});

test('C2-26 is a no-host game follow-up with one continue and conditional C2-58 callbacks', async () => {
  const arc = await loadModule('src/story/arcs/youth.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  const event = arc.getRohanChapterTwoEvent('THURSDAY', 'EVENING', 'nayak-home', [], 3);
  assert.ok(event);
  assert.equal(event.id, 'c2-26-rohan-game-without-host');
  assert.equal(event.completeFlag, 'c2-26-complete');
  assert.equal(event.speaker, 'Narration');
  assert.equal(event.requiresCharacterPresence, true);
  assert.equal(event.choices.length, 1);
  assert.equal(event.choices[0].label, 'Continue.');
  assert.match(event.text, /I’m Rohan\. You’re staying with your grandparents, right\? I don’t think we’ve properly met\./);
  assert.match(event.text, /A character on the screen reaches a fork in a narrow path/);
  assert.match(event.text, /Maybe I miss the routine more than the game/);
  assert.match(event.text, /The second controller is still charged/);
  assert.doesNotMatch(event.text, /I kept the invitation to one game|I had a list of games/);
  assert.ok(event.choices[0].effects.some(effect => effect.flag === 'c2-26-shared-game'));
  assert.ok(event.choices[0].effects.every(effect => effect.changes?.chemistry === undefined && effect.changes?.affection === undefined));
  assert.ok(event.choices[0].effects.some(effect => effect.flag === 'met-rohan'));
  assert.ok(world.peopleAt('THURSDAY', 'EVENING', 'nayak-home', [], 17)
    .some(person => person.id === 'rohan-nayak' && person.status === 'around'));

  const oneGame = arc.getRohanChapterTwoEvent('THURSDAY', 'EVENING', 'nayak-home', ['met-rohan', 'c2-58-complete', 'r2-invite-one-game'], 3);
  const delegate = arc.getRohanChapterTwoEvent('THURSDAY', 'EVENING', 'nayak-home', ['met-rohan', 'c2-58-complete', 'r2-invite-delegate'], 3);
  const openTime = arc.getRohanChapterTwoEvent('THURSDAY', 'EVENING', 'nayak-home', ['met-rohan', 'c2-58-complete', 'r2-invite-open-time'], 3);
  const unsent = arc.getRohanChapterTwoEvent('THURSDAY', 'EVENING', 'nayak-home', ['met-rohan', 'c2-58-complete', 'r2-invite-unsent'], 3);
  assert.match(oneGame.text, /I kept the invitation to one game/);
  assert.match(delegate.text, /someone else to choose the next game/);
  assert.match(openTime.text, /I removed the schedule/);
  assert.match(unsent.text, /I left the message unsent/);

  const missed = arc.getRohanChapterTwoEvent('THURSDAY', 'EVENING', 'nayak-home', ['c2-58-missed'], 3);
  assert.ok(missed);
  assert.doesNotMatch(missed.text, /I kept the invitation to one game/);
  assert.match(missed.text, /I had a list of games/);

  assert.equal(arc.getRohanChapterTwoEvent('MONDAY', 'EVENING', 'nayak-home', ['met-rohan'], 3), null);
  assert.equal(arc.getRohanChapterTwoEvent('THURSDAY', 'EVENING', 'nayak-home', ['met-rohan', 'c2-26-complete'], 3), null);
});

test('the integrated resolver prioritises C2-58 and C2-26 over Rohan’s legacy first-meeting arc', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));

  const invite = arcs.getCharacterArcEvent('MONDAY', 'EVENING', 'nayak-home', [], relationships, 3);
  assert.ok(invite);
  assert.equal(invite.id, 'c2-58-rohan-invitation');

  const missedWindow = arcs.getCharacterArcEvent('TUESDAY', 'EVENING', 'nayak-home', ['c2-58-missed'], relationships, 3);
  assert.equal(missedWindow, null, 'a missed C2-58 must not be replaced by the legacy first meeting before C2-26');

  const followup = arcs.getCharacterArcEvent('THURSDAY', 'EVENING', 'nayak-home', [], relationships, 3);
  assert.ok(followup);
  assert.equal(followup.id, 'c2-26-rohan-game-without-host');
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
