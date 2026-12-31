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

const keys = [
  'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
  'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
  'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
  'nandini', 'arjun', 'ajja', 'ajji'
];
const relationships = Object.fromEntries(keys.map(key => [key, {
  familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0
}]));

function sharedEvent(arc, day, period, locationId, flags, week, presentCharacters = ['ananya', 'meera', 'devika'].filter(id => flags.includes('met-' + id))) {
  return arc.getSharedSpaceArcEvent(day, period, locationId, flags, week, presentCharacters);
}

test('the Chapter Two shared-space opening is available in week two at the scheduled square gathering', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  const flags = ['met-ananya', 'met-meera', 'met-devika'];
  assert.equal(sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', flags, 1), null);
  const event = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', flags, 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-shared-space-opening');
  assert.equal(event.character, 'ananya');
  assert.equal(event.completeFlag, 'c2-shared-space-1-complete');
  assert.ok(event.text.includes('Ananya'));
  assert.ok(event.text.includes('Meera'));
  assert.ok(event.text.includes('Devika'));
  assert.equal(event.choices.length, 3);
  const people = world.peopleAt('SATURDAY', 'AFTERNOON', 'square', flags, 12);
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.ok(people.some(person => person.id === key && person.status === 'around'), key + ' must be present for the ensemble scene');
  }
});

test('the shared-space scene selects only a resident Candy has already met', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const cases = [
    { flags: ['met-meera'], expected: 'meera', absent: ['Ananya', 'Devika'] },
    { flags: ['met-devika'], expected: 'devika', absent: ['Ananya', 'Meera'] },
    { flags: ['met-ananya'], expected: 'ananya', absent: ['Meera', 'Devika'] }
  ];
  for (const scenario of cases) {
    const event = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', scenario.flags, 2);
    assert.ok(event);
    assert.equal(event.character, scenario.expected);
    for (const name of scenario.absent) assert.equal(event.text.includes(name), false);
    assert.doesNotMatch(event.text, /The residents have different ideas|conversation continues between them|Another resident says/);
  }
  const privateOpening = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', [], 2);
  assert.ok(privateOpening);
  assert.equal(privateOpening.character, 'candy');
  assert.equal(privateOpening.requiresCharacterPresence, false);
  assert.doesNotMatch(privateOpening.text, /Ananya|Meera|Devika/);
  assert.ok(privateOpening.choices.every(choice =>
    choice.effects.some(effect => effect.flag === 'c2-shared-space-1-private') &&
    !choice.effects.some(effect => effect.flag.startsWith('c2-participation-'))
  ));
  const privateTrial = sharedEvent(arc, 
    'SATURDAY', 'AFTERNOON', 'square', ['c2-shared-space-1-complete', 'c2-shared-space-1-private'], 3
  );
  assert.ok(privateTrial);
  assert.equal(privateTrial.character, 'candy');
  assert.equal(privateTrial.requiresCharacterPresence, false);
  assert.doesNotMatch(privateTrial.text, /Ananya|Meera|Devika/);
  assert.match(privateTrial.text, /I kept my thoughts to myself/);
  assert.ok(privateTrial.choices.every(choice =>
    choice.effects.some(effect => effect.flag === 'c2-shared-space-2-private') &&
    !choice.effects.some(effect => ['c2-trial-clear-path', 'c2-trial-shade', 'c2-trial-compare', 'c2-trial-observer'].includes(effect.flag))
  ));

  const privateAfterResidentOpening = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', [
    'c2-shared-space-1-complete', 'c2-participation-observed'
  ], 3, []);
  assert.ok(privateAfterResidentOpening);
  assert.equal(privateAfterResidentOpening.character, 'candy');
  assert.match(privateAfterResidentOpening.text, /I was part of the first conversation/);
  assert.doesNotMatch(privateAfterResidentOpening.text, /I have not been part of the residents/);

  const privateAfterMissedOpening = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', [], 3, []);
  assert.ok(privateAfterMissedOpening);
  assert.equal(privateAfterMissedOpening.character, 'candy');
  assert.match(privateAfterMissedOpening.text, /I missed the first conversation/);
});


test('Devika can lead the shared-space scene after any first-meeting route, without inventing the returned folder', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const event = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', ['met-devika'], 2);
  assert.ok(event);
  assert.equal(event.character, 'devika');
  assert.match(event.text, /“Before anyone treats the noticeboard or a rota as a rule/);
  assert.doesNotMatch(event.text, /slim folder I returned to her/);

  const returnedFolder = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', ['met-devika', 'returned-devika-folder'], 2);
  assert.ok(returnedFolder);
  assert.match(returnedFolder.text, /slim folder I returned to her/);
});

test('the shared-space lead speaks in a character-appropriate voice at both stages', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const cases = [
    { flags: ['met-ananya'], opening: /“I have sketched/, trial: /“We have seen how people use it/ },
    { flags: ['met-meera'], opening: /“People keep pausing under the tree/, trial: /“The photographs show where people pause/ },
    { flags: ['met-devika'], opening: /“Before anyone treats the noticeboard/, trial: /“We have enough to review the arrangement/ }
  ];
  for (const scenario of cases) {
    const opening = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', scenario.flags, 2);
    assert.ok(opening);
    assert.match(opening.text, scenario.opening);
    const trial = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', [...scenario.flags, 'c2-shared-space-1-complete'], 3);
    assert.ok(trial);
    assert.match(trial.text, scenario.trial);
  }
});

test('Devika is scheduled at the Chapter Two square gathering after any recorded first meeting', async () => {
  const world = await loadModule('src/world/daily-loop.ts');
  const people = world.peopleAt('SATURDAY', 'AFTERNOON', 'square', ['met-devika'], 12);
  assert.ok(people.some(person => person.id === 'devika' && person.status === 'around'));
  const notMet = world.peopleAt('SATURDAY', 'AFTERNOON', 'square', [], 12);
  assert.equal(notMet.some(person => person.id === 'devika'), false);
});


test('the opening does not assume Candy has visited the square before and establishes Meera’s photo callback', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const event = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', ['met-meera'], 2);
  assert.ok(event);
  assert.match(event.text, /The square is busy this afternoon/);
  assert.doesNotMatch(event.text, /the first time I came through/);
  assert.match(event.text, /photographs the empty stretch after people have moved through/);
});

test('choosing to observe does not make the next stage claim Candy left the discussion', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const event = sharedEvent(arc, 
    'SATURDAY',
    'AFTERNOON',
    'square',
    ['met-ananya', 'c2-shared-space-1-complete', 'c2-participation-observed'],
    3
  );
  assert.ok(event);
  assert.match(event.text, /continued without assigning me a role/);
  assert.match(event.text, /I am seeing the arrangement now, not claiming to have shaped it/);
  assert.doesNotMatch(event.text, /while I was elsewhere/);
});

test('shared-space trial carries only the household details Candy actually learned', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const base = ['met-ananya', 'c2-shared-space-1-complete', 'c2-participation-observed'];
  const cases = [
    { flag: 'c2-deepa-light', phrase: /shade moving after eleven/ },
    { flag: 'c2-deepa-children', phrase: /how children use the open patch/ },
    { flag: 'c2-deepa-space', phrase: /empty patch can still be useful/ },
    { flag: 'c2-kiran-safety', phrase: /rocking surface stone and a deeper problem/ },
    { flag: 'c2-kiran-boundary', phrase: /nobody is treating that as a professional inspection/ },
    { flag: 'c2-kiran-sequence', phrase: /layout decision separate from any paid repair work/ },
    { flag: 'c2-ajji-share', phrase: /Ajji has offered a hardy cutting/ },
    { flag: 'c2-ajji-practical', phrase: /plants should be added only if someone is willing/ },
    { flag: 'c2-ajji-small', phrase: /Ajji has offered a small contribution/ },
    { flag: 'c2-meera-route-order', phrase: /arranged the prints as a route/ },
    { flag: 'c2-meera-quiet-first', phrase: /opening the sequence with a quiet frame/ },
    { flag: 'c2-meera-light-order', phrase: /grouping the prints by changing light/ },
    { flag: 'c2-devika-clear', phrase: /exception for anyone unable to contribute in the main text/ },
    { flag: 'c2-devika-sequence', phrase: /who checks and calls for repairs before it mentions shared costs/ },
    { flag: 'c2-devika-plain', phrase: /short without hiding whether contributions are voluntary/ },
    { flag: 'c2-kabir-priority', phrase: /kept the tree and widened the road around it/ },
    { flag: 'c2-kabir-bus', phrase: /bus stop and a tiny waiting area/ },
    { flag: 'c2-kabir-own-town', phrase: /moved the bridge again because he wanted to test the layout/ },
    { flag: 'c2-rohan-open-game', phrase: /open game that people can join or leave/ },
    { flag: 'c2-rohan-own-fun', phrase: /slower game he actually wants to play/ },
    { flag: 'c2-rohan-reciprocal', phrase: /early arrivals that still works if Candy cannot make it/ }
  ];
  const plain = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', base, 3);
  assert.ok(plain);
  assert.doesNotMatch(plain.text, /Deepa’s point|Kiran’s distinction|Ajji has offered/);
  for (const item of cases) {
    const event = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', [...base, item.flag], 3);
    assert.ok(event);
    assert.match(event.text, item.phrase, item.flag);
  }
});

test('the second shared-space stage waits for the first choice and the third world week', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const flags = ['met-ananya', 'c2-shared-space-1-complete', 'c2-participation-trial'];
  const missedOpeningRecovery = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', ['met-ananya'], 3);
  assert.ok(missedOpeningRecovery);
  assert.equal(missedOpeningRecovery.id, 'c2-shared-space-trial');
  assert.match(missedOpeningRecovery.text, /I missed the first conversation/);
  assert.equal(sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', flags, 2), null);
  const event = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', flags, 3);
  assert.ok(event);
  assert.equal(event.id, 'c2-shared-space-trial');
  assert.equal(event.completeFlag, 'c2-shared-space-2-complete');
  assert.ok(event.text.includes('chalk marks'));
  assert.equal(event.choices.length, 4);
  assert.equal(sharedEvent(arc, 'MONDAY', 'AFTERNOON', 'square', flags, 3), null);
});

test('all shared-space choices store a distinct outcome without romance or cross-character memory writes', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const progression = await loadModule('src/story/progression.ts');
  const opening = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', ['met-ananya'], 2);
  for (const choice of opening.choices) {
    const state = {
      relationships: { ...relationships, ananya: { ...relationships.ananya } },
      memories: { ananya: [], meera: [], devika: [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.equal(state.memories.ananya.length, 1);
    assert.ok(state.flags.some(flag => flag.startsWith('c2-participation-')));
    for (const effect of choice.effects) {
      assert.equal(effect.character, 'ananya');
      assert.equal(Object.hasOwn(effect.changes ?? {}, 'chemistry'), false);
      assert.equal(Object.hasOwn(effect.changes ?? {}, 'affection'), false);
    }
    assert.equal(state.memories.meera.length, 0);
    assert.equal(state.memories.devika.length, 0);
  }
});

test('the main arc resolver keeps the shared-space event after all established character arcs', async () => {
  const index = await readFile(new URL('../src/story/arcs/index.ts', import.meta.url), 'utf8');
  assert.match(index, /import \{ getSharedSpaceArcEvent \} from '\.\/shared-space'/);
  const grandparentPriority = index.indexOf('const grandparentEvent = getGrandparentCharacterArcEvent');
  const ajjiChapterTwoPriority = index.indexOf('?? getAjjiChapterTwoEvent');
  const sharedSpacePriority = index.indexOf('?? getSharedSpaceArcEvent');
  const shettyHouseholdPriority = index.indexOf('?? getShettyHouseholdArcEvent');
  assert.ok(grandparentPriority >= 0);
  assert.ok(ajjiChapterTwoPriority > grandparentPriority);
  assert.ok(sharedSpacePriority > ajjiChapterTwoPriority);
  assert.ok(shettyHouseholdPriority > sharedSpacePriority);
});

test('the new event uses Saturday afternoon and leaves Ananya’s Saturday-morning scene intact', async () => {
  const shared = await readFile(new URL('../src/story/arcs/shared-space.ts', import.meta.url), 'utf8');
  const ananya = await readFile(new URL('../src/story/arcs/ananya/week-02.ts', import.meta.url), 'utf8');
  assert.match(shared, /day !== 'SATURDAY' \|\| period !== 'AFTERNOON' \|\| locationId !== 'square'/);
  assert.match(ananya, /sceneReady\(c, 2, 'SATURDAY', 'MORNING', 'square'\)/);
});



test('Chapter Two shared-space stages do not reopen after the date-boundary close', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const closedOpening = sharedEvent(arc, 
    'SATURDAY', 'AFTERNOON', 'square', ['met-ananya', 'chapter-two-complete'], 4
  );
  assert.equal(closedOpening, null);

  const closedTrial = sharedEvent(arc, 
    'SATURDAY', 'AFTERNOON', 'square', [
      'met-ananya', 'c2-shared-space-1-complete', 'c2-participation-trial', 'chapter-two-complete'
    ], 4
  );
  assert.equal(closedTrial, null);
});


test('Chapter Two closure does not suppress longer-form resident arcs that remain schedule-grounded', async () => {
  const youth = await loadModule('src/story/arcs/youth.ts');

  const isha = youth.getIshaChapterTwoEvent(
    'SATURDAY', 'MORNING', 'shetty-home',
    ['met-isha', 'isha-arc-3-complete', 'chapter-two-complete'], 4
  );
  assert.equal(isha?.id, 'c2-isha-print-test');

  const tara = youth.getTaraChapterTwoEvent(
    'WEDNESDAY', 'AFTERNOON', 'nayak-home',
    ['met-tara', 'tara-arc-1-complete', 'tara-arc-2-complete', 'tara-arc-3-complete', 'chapter-two-complete'], 4
  );
  assert.equal(tara?.id, 'c2-tara-rehearsal-message');

  const rohan = youth.getRohanArcEvent(
    'SUNDAY', 'EVENING', 'nayak-home',
    ['met-rohan', 'rohan-arc-1-complete', 'rohan-arc-2-complete', 'chapter-two-complete']
  );
  assert.equal(rohan?.id, 'rohan-arc-close');
});


test('each single-resident shared-space lead is actually scheduled and around for both stages', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  const cases = [
    { flags: ['met-ananya'], resident: 'ananya' },
    { flags: ['met-meera'], resident: 'meera' },
    { flags: ['met-devika'], resident: 'devika' }
  ];

  for (const { flags, resident } of cases) {
    const opening = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', flags, 2);
    assert.equal(opening?.character, resident, resident + ' opening lead');
    const openingPresence = world.peopleAt('SATURDAY', 'AFTERNOON', 'square', flags, 12);
    assert.ok(openingPresence.some(person => person.id === resident && person.status === 'around'), resident + ' opening presence');

    const trialFlags = [...flags, 'c2-shared-space-1-complete'];
    const trial = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', trialFlags, 3);
    assert.equal(trial?.character, resident, resident + ' trial lead');
    const trialPresence = world.peopleAt('SATURDAY', 'AFTERNOON', 'square', trialFlags, 19);
    assert.ok(trialPresence.some(person => person.id === resident && person.status === 'around'), resident + ' trial presence');
  }
});


test('the integrated resolver exposes each single-resident shared-space lead after earlier arcs', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const cases = [
    { flags: ['met-ananya'], resident: 'ananya' },
    { flags: ['met-meera'], resident: 'meera' },
    { flags: ['met-devika'], resident: 'devika' }
  ];

  for (const { flags, resident } of cases) {
    const opening = arcs.getCharacterArcEvent('SATURDAY', 'AFTERNOON', 'square', flags, relationships, 2);
    assert.equal(opening?.id, 'c2-shared-space-opening', resident + ' opening');
    assert.equal(opening?.character, resident, resident + ' opening lead');

    const trial = arcs.getCharacterArcEvent(
      'SATURDAY', 'AFTERNOON', 'square',
      [...flags, 'c2-shared-space-1-complete'], relationships, 3
    );
    assert.equal(trial?.id, 'c2-shared-space-trial', resident + ' trial');
    assert.equal(trial?.character, resident, resident + ' trial lead');
  }
});


test('shared-space scenes include resident-to-resident exchanges only for people Candy has met', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const groupFlags = ['met-ananya', 'met-meera', 'met-devika'];
  const opening = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', groupFlags, 2);
  assert.match(opening.text, /Ananya tilts the sketchbook towards Meera/);
  assert.match(opening.text, /Devika taps the blank space beneath the noticeboard sketch/);
  assert.match(opening.text, /Meera asks whether the photographs could help residents compare the layouts/);
  assert.match(opening.text, /A gust catches the corner of Ananya’s sketchbook/);
  assert.match(opening.choices[0].response, /The residents who are here agree that the alternatives should stay clear/);

  const trial = sharedEvent(arc, 
    'SATURDAY', 'AFTERNOON', 'square',
    [...groupFlags, 'c2-shared-space-1-complete'], 3
  );
  assert.match(trial.text, /Ananya measures the gap beside the bench/);
  assert.match(trial.text, /Devika checks the wording on the temporary notice/);
  assert.match(trial.text, /Meera offers to make a second set of photographs/);
  assert.match(opening.choices[0].response, /Ananya:.*Meera:.*Devika:/s);
  assert.match(trial.choices[0].response, /Ananya:.*Meera:.*Devika:/s);
  assert.match(trial.choices[0].response, /Ananya returns to the chalk line/);
  assert.match(trial.choices[0].response, /Meera offers to photograph the layout/);
  assert.match(trial.choices[1].response, /Ananya marks the walking edge around the shaded bench/);
  assert.match(trial.choices[2].response, /same viewpoints/);
  assert.match(trial.choices[3].response, /The residents keep the bench position separate from the noticeboard cover/);

  const ananyaOnly = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', ['met-ananya'], 2);
  assert.doesNotMatch(ananyaOnly.text, /Meera|Devika/);
  const ananyaMeera = sharedEvent(arc, 
    'SATURDAY', 'AFTERNOON', 'square', ['met-ananya', 'met-meera'], 2
  );
  assert.match(ananyaMeera.text, /Ananya tilts the sketchbook towards Meera/);
  assert.doesNotMatch(ananyaMeera.text, /Devika/);
  assert.doesNotMatch(ananyaMeera.text, /A gust catches the corner/);

  const onlyAnanyaPresent = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', ['met-ananya', 'met-meera', 'met-devika'], 2, ['ananya']);
  assert.equal(onlyAnanyaPresent.character, 'ananya');
  assert.match(onlyAnanyaPresent.text, /Ananya has a sketchbook/);
  assert.doesNotMatch(onlyAnanyaPresent.text, /Meera|Devika/);
  assert.doesNotMatch(onlyAnanyaPresent.text, /A gust catches the corner/);
  assert.match(onlyAnanyaPresent.choices[0].response, /Ananya returns to her sketch/);
  assert.doesNotMatch(onlyAnanyaPresent.choices[0].response, /Meera|Devika/);
  assert.doesNotMatch(onlyAnanyaPresent.text, /The residents have different ideas|conversation continues between them/);
  assert.doesNotMatch(onlyAnanyaPresent.choices[0].response, /Meera|Devika/);

  const nobodyPresent = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', ['met-ananya', 'met-meera', 'met-devika'], 2, []);
  assert.equal(nobodyPresent.character, 'candy');
  assert.doesNotMatch(nobodyPresent.text, /Ananya|Meera|Devika/);

  const soloTrial = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', ['met-ananya', 'met-meera', 'met-devika', 'c2-shared-space-1-complete'], 3, ['ananya']);
  assert.equal(soloTrial.character, 'ananya');
  assert.doesNotMatch(soloTrial.text, /Meera|Devika|Another resident says|A third points out/);
  assert.doesNotMatch(soloTrial.choices[0].response, /Meera|Devika/);
});


test('C2-28 morning is an optional standalone scene that does not consume the afternoon', async () => {
  const arc = await loadModuleGraph('src/story/arcs/shared-space.ts');
  const firstMeeting = arc.getC228MainlineEvent('SUNDAY', 'MORNING', 'green-path', ['__meera-present'], 3);
  assert.ok(firstMeeting);
  assert.equal(firstMeeting.id, 'c2-28-morning-quiet-view');
  assert.equal(firstMeeting.completeFlag, 'c2-28-morning-complete');
  assert.equal(firstMeeting.requiresCharacterPresence, false);
  assert.equal(firstMeeting.advancesTime, false);
  assert.match(firstMeeting.text, /I’m Meera\. I take photographs for work, mostly freelance/);
  assert.ok(firstMeeting.choices[0].effects.some(effect => effect.flag === 'met-meera'));
  assert.ok(firstMeeting.choices[0].effects.some(effect => effect.flag === 'c2-28-morning-meera-present'));

  const knownMeera = arc.getC228MainlineEvent(
    'SUNDAY', 'MORNING', 'green-path', ['__meera-present', 'met-meera'], 3
  );
  assert.ok(knownMeera);
  assert.match(knownMeera.text, /You came back to the green path/);
  assert.doesNotMatch(knownMeera.text, /I’m Meera/);

  const solo = arc.getC228MainlineEvent('SUNDAY', 'MORNING', 'green-path', [], 3);
  assert.ok(solo);
  assert.match(solo.text, /I make the same comparison on my own/);
  assert.doesNotMatch(solo.text, /Meera/);
  assert.equal(solo.choices[0].effects.length, 0);

  assert.equal(
    arc.getC228MainlineEvent('SUNDAY', 'MORNING', 'green-path', ['c2-41-complete'], 3),
    null,
    'the optional C2-41 route and the green-path morning segment are alternatives'
  );
  assert.equal(
    arc.getC228MainlineEvent('SUNDAY', 'MORNING', 'green-path', ['c2-28-morning-complete'], 3),
    null
  );
});

test('C2-28 afternoon is the four-outcome mainline choice with safe morning fallbacks', async () => {
  const arc = await loadModuleGraph('src/story/arcs/shared-space.ts');
  const attended = arc.getC228MainlineEvent(
    'SUNDAY', 'AFTERNOON', 'square',
    ['c2-28-morning-complete', 'c2-28-morning-meera-present'], 3
  );
  assert.ok(attended);
  assert.equal(attended.id, 'c2-28-busy-square-observation');
  assert.equal(attended.completeFlag, 'c2-28-complete');
  assert.equal(attended.requiresCharacterPresence, false);
  assert.match(attended.text, /I remember the morning walk with Meera/);
  assert.equal(attended.text.split('“So they’re still trying it?”').length - 1, 1);
  assert.equal(attended.text.split('I say that is how I understand it.').length - 1, 1);
  assert.equal(attended.text.split('“If they’re still comparing things, what do you think the residents should try next?”').length - 1, 1);
  assert.equal(attended.choices.length, 4);

  const expected = [
    'c2-28-bench-moved',
    'c2-28-notice-improved',
    'c2-28-open-patch',
    'c2-28-wait-for-observations'
  ];
  for (const [index, choice] of attended.choices.entries()) {
    assert.deepEqual(choice.effects.map(effect => effect.flag), [expected[index]]);
    assert.match(choice.response, /surface concern remains separate/);
  }
  const recordedOutcomes = [
    /small, reversible bench adjustment and another look at the walking route/,
    /next test is making the notice easier to see from the green-path approach/,
    /open patch will remain unassigned/,
    /no new physical or notice change/
  ];
  for (const [index, choice] of attended.choices.entries()) {
    assert.match(choice.response, recordedOutcomes[index]);
    for (const [otherIndex, pattern] of recordedOutcomes.entries()) {
      if (otherIndex !== index) assert.doesNotMatch(choice.response, pattern);
    }
  }

  const soloMorning = arc.getC228MainlineEvent(
    'SUNDAY', 'AFTERNOON', 'square', ['c2-28-morning-complete'], 3
  );
  assert.match(soloMorning.text, /I made the quiet comparison on my own/);
  const missedMorning = arc.getC228MainlineEvent('SUNDAY', 'AFTERNOON', 'square', [], 3);
  assert.match(missedMorning.text, /the noticeboard note gives me the basic comparison/);
  assert.doesNotMatch(missedMorning.text, /I remember the morning walk/);

  assert.equal(
    arc.getC228MainlineEvent('SUNDAY', 'AFTERNOON', 'square', ['c2-28-complete'], 3),
    null
  );
  assert.equal(
    arc.getC228MainlineEvent('SUNDAY', 'AFTERNOON', 'square', ['c2-28-missed'], 3),
    null
  );
});

test('C2-28 resolves independently of named-resident presence and its missed window is guarded', async () => {
  const shared = await loadModuleGraph('src/story/arcs/shared-space.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const zero = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const relationships = Object.fromEntries(keys.map(key => [key, zero]));
  const morning = shared.getC228MainlineEvent(
    'SUNDAY', 'MORNING', 'green-path', ['__meera-present'], 3
  );
  assert.equal(morning?.id, 'c2-28-morning-quiet-view');
  const afternoon = shared.getC228MainlineEvent(
    'SUNDAY', 'AFTERNOON', 'square', [], 3
  );
  assert.equal(afternoon?.id, 'c2-28-busy-square-observation');

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /arcCandidate\.requiresCharacterPresence === false/);
  assert.match(main, /event\.advancesTime !== false/);
  assert.match(main, /__meera-present/);
  assert.match(main, /state\.world\.dayIndex > 20/);
  assert.match(main, /state\.flags\.push\('c2-28-missed'\)/);
});


test('C2-28 remains a separate story moment and cannot pre-empt resident arc callbacks', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const index = await readFile(new URL('../src/story/arcs/index.ts', import.meta.url), 'utf8');
  assert.match(main, /getC228MainlineEvent\(\s*day,\s*period,\s*state\.world\.locationId,\s*arcFlags,\s*state\.world\.week\s*\)/);
  assert.match(main, /openCharacterArc\(chapterTwoQuietView\)/);
  assert.doesNotMatch(index, /getC228MainlineEvent/);
  assert.match(index, /return getAnanyaArcEvent\(day, period, locationId, flags, relationships\.ananya, week\)/);
});

test('C2-28 morning and afternoon are separate, safe-resume story moments', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const meeraFirstMeeting = arc.getC228MainlineEvent('SUNDAY', 'MORNING', 'green-path', ['__meera-present'], 3);
  assert.ok(meeraFirstMeeting);
  assert.equal(meeraFirstMeeting.id, 'c2-28-morning-quiet-view');
  assert.equal(meeraFirstMeeting.completeFlag, 'c2-28-morning-complete');
  assert.equal(meeraFirstMeeting.advancesTime, false);
  assert.match(meeraFirstMeeting.text, /I’m Meera\. I take photographs for work, mostly freelance/);
  assert.match(meeraFirstMeeting.text, /She asks whether I want to walk towards the square/);
  assert.ok(meeraFirstMeeting.choices[0].effects.some(effect => effect.flag === 'met-meera'));

  const meeraKnown = arc.getC228MainlineEvent('SUNDAY', 'MORNING', 'green-path', ['__meera-present', 'met-meera'], 3);
  assert.match(meeraKnown.text, /You came back to the green path/);
  assert.doesNotMatch(meeraKnown.text, /I’m Meera/);

  const candyAlone = arc.getC228MainlineEvent('SUNDAY', 'MORNING', 'green-path', [], 3);
  assert.match(candyAlone.text, /I make the same comparison on my own/);
  assert.doesNotMatch(candyAlone.text, /Meera stands just beyond/);
  assert.equal(candyAlone.choices[0].effects.length, 0);

  assert.equal(arc.getC228MainlineEvent('SUNDAY', 'AFTERNOON', 'green-path', [], 3), null);
  assert.equal(arc.getC228MainlineEvent('MONDAY', 'MORNING', 'green-path', [], 3), null);
});

test('C2-28 afternoon restores the passer-by exchange and preserves its four distinct reversible outcomes', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const event = arc.getC228MainlineEvent('SUNDAY', 'AFTERNOON', 'square', [], 3);
  assert.ok(event);
  assert.equal(event.id, 'c2-28-busy-square-observation');
  assert.equal(event.completeFlag, 'c2-28-complete');
  assert.match(event.text, /“So they’re still trying it\?”/);
  assert.match(event.text, /“If they’re still comparing things, what do you think the residents should try next\?”/);
  assert.match(event.text, /I tell him I can offer one observation, not settle the layout/);
  assert.ok(event.choices.every(choice => choice.response.includes('He does not promise that they will follow it')));
  assert.ok(event.choices.every(choice => choice.response.includes('surface concern remains separate')));
  assert.equal(event.choices.length, 4);
  assert.deepEqual(event.choices.map(choice => choice.label), [
    'Move the bench slightly and observe the route again.',
    'Keep the bench where it is and improve the notice from the green-path side.',
    'Leave the open patch untouched and record that as an intentional choice.',
    'Make no further change until the residents have more observations.'
  ]);
  assert.deepEqual(event.choices.map(choice => choice.effects[0].flag), [
    'c2-28-bench-moved',
    'c2-28-notice-improved',
    'c2-28-open-patch',
    'c2-28-wait-for-observations'
  ]);
  for (const choice of event.choices) {
    assert.equal(choice.effects.length, 1);
    assert.equal(Object.hasOwn(choice.effects[0], 'character'), false);
    assert.equal(Object.hasOwn(choice.effects[0].changes ?? {}, 'chemistry'), false);
    assert.equal(Object.hasOwn(choice.effects[0].changes ?? {}, 'affection'), false);
  }
  assert.equal(arc.getC228MainlineEvent('SUNDAY', 'MORNING', 'square', [], 3), null);
  assert.equal(arc.getC228MainlineEvent('SUNDAY', 'AFTERNOON', 'square', [], 2), null);
});

test('C2-28 afternoon accurately resumes from the morning or from a missed morning segment', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const meeraMorning = arc.getC228MainlineEvent('SUNDAY', 'AFTERNOON', 'square', [
    'c2-28-morning-complete', 'c2-28-morning-meera-present'
  ], 3);
  assert.match(meeraMorning.text, /I remember the morning walk with Meera/);
  const aloneMorning = arc.getC228MainlineEvent('SUNDAY', 'AFTERNOON', 'square', [
    'c2-28-morning-complete'
  ], 3);
  assert.match(aloneMorning.text, /I made the quiet comparison on my own/);
  const missedMorning = arc.getC228MainlineEvent('SUNDAY', 'AFTERNOON', 'square', [], 3);
  assert.match(missedMorning.text, /If I did not see the morning view/);
  assert.doesNotMatch(missedMorning.text, /I remember the morning walk with Meera/);
});



test('C2-28 afternoon leaves its window open for the C2-66 follow-through', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const event = arc.getC228MainlineEvent('SUNDAY', 'AFTERNOON', 'square', [], 3);
  assert.ok(event);
  assert.equal(event.advancesTime, false);
});

test('C2-66 follows an attended C2-28 in the same afternoon and preserves its selected outcome', async () => {
  const follow = await loadModule('src/story/chapter-two-shared-space-followthrough.ts');
  const result = follow.getChapterTwoFirstFollowThroughEvent(
    20, 1, 'square', ['c2-28-complete', 'c2-28-bench-moved'], []
  );
  assert.ok(result);
  assert.equal(result.event.id, 'c2-66-first-follow-through');
  assert.equal(result.event.completeFlag, 'c2-66-complete');
  assert.equal(result.advancesTime, true);
  assert.match(result.event.text, /bench has shifted by a small amount/);
  assert.doesNotMatch(result.event.text, /notice is easier to read/);
  assert.equal(follow.getChapterTwoFirstFollowThroughEvent(
    20, 1, 'square', ['c2-28-complete', 'c2-66-complete'], []
  ), null);
});

test('C2-66 missed-C2-28 recovery is neutral and leaves Sunday evening open', async () => {
  const follow = await loadModule('src/story/chapter-two-shared-space-followthrough.ts');
  const result = follow.getChapterTwoFirstFollowThroughEvent(
    20, 2, 'square', ['c2-28-missed'], []
  );
  assert.ok(result);
  assert.equal(result.advancesTime, false);
  assert.match(result.event.text, /I missed the earlier review/);
  assert.doesNotMatch(result.event.text, /bench has shifted by a small amount/);
  assert.doesNotMatch(result.event.text, /residents considered the one observation/);
  assert.equal(follow.getChapterTwoFirstFollowThroughEvent(
    20, 2, 'square', ['c2-28-complete'], []
  ), null);
});

test('C2-66 only includes residents who are both known and actually present', async () => {
  const follow = await loadModule('src/story/chapter-two-shared-space-followthrough.ts');
  const result = follow.getChapterTwoFirstFollowThroughEvent(
    20, 1, 'square',
    ['c2-28-complete', 'met-ananya', 'met-meera'],
    ['ananya', 'meera', 'devika']
  );
  assert.ok(result);
  assert.match(result.event.text, /She watches a person pass while someone else is seated/);
  assert.match(result.event.text, /she is standing a little farther away, comparing the square with the view from the green path/);
  assert.doesNotMatch(result.event.text, /she is reading the temporary note/);
  const solo = follow.getChapterTwoFirstFollowThroughEvent(
    20, 1, 'square', ['c2-28-complete', 'met-ananya'], ['ananya']
  );
  assert.match(solo.event.text, /She watches a person pass while someone else is seated/);
  assert.doesNotMatch(solo.event.text, /Meera is standing/);
  const absent = follow.getChapterTwoFirstFollowThroughEvent(
    20, 1, 'square', ['c2-28-complete'], []
  );
  assert.match(absent.event.text, /I do not invent a resident conversation/);
});

test('C2-66 is wired into the live free-roam story and gets a missed-window flag', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getChapterTwoFirstFollowThroughEvent/);
  assert.match(main, /openPersonalActivity\(chapterTwoFirstFollowThrough\.event, chapterTwoFirstFollowThrough\.advancesTime\)/);
  assert.match(main, /c2-66-missed/);
});


test('C2-32 is available only when both grandparents are naturally present after C2-66', async () => {
  const follow = await loadModule('src/story/chapter-two-shared-space-followthrough.ts');
  const baseFlags = ['c2-66-complete'];
  assert.equal(follow.getChapterTwoFamilyEveningEvent(20, 2, 'home', baseFlags, ['ajja']), null);
  const event = follow.getChapterTwoFamilyEveningEvent(20, 2, 'home', baseFlags, ['ajja', 'ajji']);
  assert.ok(event);
  assert.equal(event.event.id, 'c2-32-hour-when-nobody-stops');
  assert.equal(event.event.completeFlag, 'c2-32-complete');
  assert.equal(event.advancesTime, false);
  assert.match(event.event.text, /The square is nearly empty when I pass it on the way home/);
  assert.match(event.event.text, /We were both on the bus/);
  assert.ok(event.event.text.includes('AJJI: Ayyo, that is a convenient way to defend a story when the dates have gone missing.' + '\n\n' + 'Ajja tells her'));
  assert.equal(event.event.text.includes('AJJI: Ayyo, that is a convenient way to defend a story when the dates have gone missing. Ajja tells her'), false);
  assert.doesNotMatch(event.event.text, /The seat stays where it works for tonight/);
  assert.equal(event.event.choices[0].response, 'The radio carries on while Ajja and Ajji settle back into their evening.');
  assert.equal(follow.getChapterTwoFamilyEveningEvent(
    20, 2, 'home', ['c2-66-complete', 'c2-32-complete'], ['ajja', 'ajji']
  ), null);
});

test('C2-71 follows the family evening and keeps missed C2-28/C2-66 knowledge accurate', async () => {
  const follow = await loadModule('src/story/chapter-two-shared-space-followthrough.ts');
  const attended = follow.getChapterTwoTrialConclusionEvent(
    20, 2, 'square',
    ['c2-28-complete', 'c2-28-wait-for-observations', 'c2-66-complete', 'c2-32-complete'],
    []
  );
  assert.ok(attended);
  assert.equal(attended.event.id, 'c2-71-what-the-trial-leaves-behind');
  assert.equal(attended.advancesTime, false);
  assert.match(attended.event.text, /arrangement remains unchanged after the first follow-through period/);
  assert.match(attended.event.text, /first follow-through has already begun/);
  assert.match(attended.event.text, /I do not invent a resident decision/);
  const missed = follow.getChapterTwoTrialConclusionEvent(
    20, 2, 'square', ['c2-28-missed', 'c2-66-missed', 'c2-32-complete'], []
  );
  assert.ok(missed);
  assert.match(missed.event.text, /I missed the earlier review/);
  assert.doesNotMatch(missed.event.text, /first follow-through has already begun/);
  assert.match(missed.event.choices[0].flag, /c2-71-candy-only-seen/);
});

test('C2-71 includes only already-known residents who are naturally present', async () => {
  const follow = await loadModule('src/story/chapter-two-shared-space-followthrough.ts');
  const result = follow.getChapterTwoTrialConclusionEvent(
    20, 2, 'square',
    ['c2-28-complete', 'c2-28-open-patch', 'c2-32-complete', 'met-ananya', 'met-meera'],
    ['ananya', 'meera', 'devika']
  );
  assert.ok(result);
  assert.match(result.event.text, /The square has had a day of ordinary use around the temporary arrangement/);
  assert.match(result.event.text, /The ordinary moments show what happens when nobody is thinking about the trial/);
  assert.match(result.event.text, /The photographs show a few different hours/);
  assert.doesNotMatch(result.event.text, /Devika says/);
  assert.equal(result.event.choices[0].flag, 'c2-71-resident-review-heard');
});

test('C2-32 and C2-71 are wired as non-time-consuming Sunday-evening story moments', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getChapterTwoFamilyEveningEvent/);
  assert.match(main, /getChapterTwoTrialConclusionEvent/);
  assert.match(main, /openPersonalActivity\(chapterTwoFamilyEvening\.event, false\)/);
  assert.match(main, /openPersonalActivity\(chapterTwoTrialConclusion\.event, false\)/);
  assert.match(main, /c2-32-missed/);
  assert.match(main, /c2-71-missed/);
  const grandparents = await loadModule('src/story/arcs/grandparents.ts');
  const ajji = grandparents.getAjjiArcEvent(
    'SUNDAY', 'EVENING', 'home', ['ajji-arc-1-complete', 'ajji-arc-2-complete', 'ajji-arc-3-complete'], 3
  );
  assert.equal(ajji?.id, 'ajji-arc-close');
  assert.equal(ajji?.advancesTime, false);
});


test('C2-66 does not claim to know how residents weighed Candy’s earlier observation when none are present', async () => {
  const follow = await loadModule('src/story/chapter-two-shared-space-followthrough.ts');
  const result = follow.getChapterTwoFirstFollowThroughEvent(
    20, 1, 'square', ['c2-28-complete', 'c2-28-bench-moved'], []
  );
  assert.ok(result);
  assert.match(result.event.text, /I remember offering one observation during my earlier visit/);
  assert.match(result.event.text, /I cannot tell from the arrangement alone how the residents weighed it/);
  assert.doesNotMatch(result.event.text, /The residents considered the one observation/);
  assert.doesNotMatch(result.event.text, /residents have not decided whether that trade-off/);
});


test('C2-66 and C2-71 retain the full authored review conversations with conditional resident presence', async () => {
  const follow = await loadModule('src/story/chapter-two-shared-space-followthrough.ts');
  const group66 = follow.getChapterTwoFirstFollowThroughEvent(
    20, 1, 'square', ['c2-28-complete','c2-28-bench-moved','met-ananya','met-meera','met-devika'], ['ananya','meera','devika']
  );
  assert.ok(group66);
  assert.ok(group66.event.text.length > 6000);
  assert.match(group66.event.text, /Those present agree to leave it as it is for the next few ordinary days/);
  assert.match(group66.event.text, /The residents who are present do not create a schedule for checking the square/);
  assert.doesNotMatch(group66.event.text, /\\n\\nshe is looking|\\n\\nshe is standing|\\n\\nshe is reading/);
  assert.doesNotMatch(group66.event.text, /Author-only|Two or more eligible residents present|If Candy attended C2-28/);
  const group71 = follow.getChapterTwoTrialConclusionEvent(
    20, 2, 'square', ['c2-28-complete','c2-28-open-patch','c2-66-complete','c2-32-complete','met-ananya','met-meera','met-devika'], ['ananya','meera','devika']
  );
  assert.ok(group71);
  assert.ok(group71.event.text.length > 5000);
  assert.match(group71.event.text, /A brief disagreement follows about how long the temporary arrangement should remain in place/);
  assert.match(group71.event.text, /Nobody asks me to approve the wording/);
  assert.doesNotMatch(group71.event.text, /Author-only|Two or more eligible residents present|If Candy attended C2-28/);
});

test('C2-71 excludes Kiran from its resident cast and uses a single-resident version when only one eligible neighbour is present', async () => {
  const follow = await loadModule('src/story/chapter-two-shared-space-followthrough.ts');
  const single = follow.getChapterTwoTrialConclusionEvent(
    20, 2, 'square', ['c2-28-complete','c2-28-bench-moved','c2-32-complete','met-ananya','met-kiran-shetty'], ['ananya','kiran-shetty']
  );
  assert.ok(single);
  assert.match(single.event.text, /ANANYA:/);
  assert.doesNotMatch(single.event.text, /Kiran/);
  assert.doesNotMatch(single.event.text, /The residents compare what they have seen/);
});

test('C2-66 and C2-71 matrix rows do not invent resident-presence requirements', async () => {
  const matrix = await readFile(new URL('../docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md', import.meta.url), 'utf8');
  const c266 = matrix.split('\n').find(line => line.startsWith('| Sun 28 Jun, afternoon (evening if C2-28 missed) | C2-66 |'));
  const c271 = matrix.split('\n').find(line => line.startsWith('| Sun 28 Jun, evening | C2-71 |'));
  assert.ok(c266?.startsWith('| Sun 28 Jun, afternoon (evening if C2-28 missed) | C2-66 |'));
  const screenplay = await readFile(new URL('../docs/CHAPTER-2-SCRIPT.md', import.meta.url), 'utf8');
  assert.ok(screenplay.includes('afternoon after C2-28; if C2-28 was missed, the neutral follow-through shifts to the evening window.'));
  assert.ok(c266?.includes('The scene remains available on the Candy-only path'));
  assert.ok(c266?.includes('No special presence window or recurring meeting is required'));
  assert.ok(c271?.includes('The scene is available without residents'));
  assert.ok(c271?.includes('No special presence window or recurring meeting is required'));
});


test('C2-41 is a presence-gated optional Sunday alternative with accurate first-meeting recovery', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const base = ['deepa-shetty', 'kabir-shetty'];
  const event = arc.getC241OptionalEvent('SUNDAY', 'MORNING', 'shetty-home', [], 3, base);
  assert.ok(event);
  assert.equal(event.id, 'c2-41-path-to-stop');
  assert.equal(event.completeFlag, 'c2-41-complete');
  assert.equal(event.advancesTime, false);
  assert.match(event.text, /I’m Deepa, Isha and Kabir’s mother/);
  assert.match(event.text, /I’m Kabir\. This is my town/);
  assert.ok(event.text.indexOf('I’m Deepa') < event.text.indexOf('Kabir has put the cardboard town'));
  assert.ok(event.text.indexOf('I’m Kabir') < event.text.indexOf('Kabir has put the cardboard town'));
  assert.match(event.text, /I have not seen the earlier test/);
  assert.match(event.text, /I have not seen the earlier road-width test/);
  assert.match(event.text, /without crossing the bus’s turning space/);
  assert.match(event.text, /The real square is different; the people who use it still have to decide what works there/);
  assert.ok(event.text.endsWith('The real square is different; the people who use it still have to decide what works there.”'));
  assert.doesNotMatch(event.text, /If I mention the square|If Candy mentions the square|The scene ends with Kabir|Nothing is glued down/);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects.map(effect => effect.flag), ['met-deepa-shetty', 'met-kabir']);

  const knownDeepa = arc.getC241OptionalEvent(
    'SUNDAY', 'MORNING', 'shetty-home', ['met-deepa-shetty', 'met-kabir', 'c2-20-complete', 'c2-78-complete'], 3, base
  );
  assert.doesNotMatch(knownDeepa.text, /I’m Deepa/);
  assert.doesNotMatch(knownDeepa.text, /I’m Kabir/);
  assert.match(knownDeepa.text, /remembers showing me the loose stop card/);
  assert.doesNotMatch(knownDeepa.text, /I have not seen the earlier test/);
  assert.equal(knownDeepa.choices[0].effects.length, 0);

  assert.equal(arc.getC241OptionalEvent('SUNDAY', 'MORNING', 'shetty-home', [], 3, ['deepa-shetty']), null);
  assert.equal(arc.getC241OptionalEvent('SUNDAY', 'MORNING', 'shetty-home', [], 3, ['kabir-shetty']), null);
  assert.equal(arc.getC241OptionalEvent('SUNDAY', 'MORNING', 'shetty-home', ['c2-28-morning-complete'], 3, base), null);
  assert.equal(arc.getC241OptionalEvent('SUNDAY', 'MORNING', 'shetty-home', ['c2-41-complete'], 3, base), null);
  assert.equal(arc.getC241OptionalEvent('SUNDAY', 'MORNING', 'shetty-home', [], 2, base), null);
});

test('C2-41 is a separate optional daily story activity and does not pre-empt resident callbacks', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const index = await readFile(new URL('../src/story/arcs/index.ts', import.meta.url), 'utf8');
  assert.match(main, /import \{ getC228MainlineEvent, getC241OptionalEvent \} from '\.\/story\/arcs\/shared-space'/);
  assert.match(main, /getC241OptionalEvent\(\s*day,\s*period,\s*state\.world\.locationId,\s*state\.flags,\s*state\.world\.week,\s*localPeople\.filter\(person => person\.status === 'around'\)\.map\(person => person\.id\)\s*\)/);
  assert.match(main, /An optional household visit with Deepa and Kabir/);
  assert.doesNotMatch(index, /getC241OptionalEvent/);

  const shared = await loadModule('src/story/arcs/shared-space.ts');
  const afternoon = shared.getC228MainlineEvent(
    'SUNDAY', 'AFTERNOON', 'square', ['c2-41-complete'], 3
  );
  assert.ok(afternoon);
  assert.match(afternoon.text, /I spent the morning with Deepa and Kabir/);
  assert.match(afternoon.text, /does not prove anything about the real square/);
});

test('C2-12 remains reachable after Candy misses C2-01 and uses an honest independent-progress recap', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const recovered = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', ['met-ananya'], 3);
  assert.ok(recovered);
  assert.equal(recovered.id, 'c2-shared-space-trial');
  assert.equal(recovered.completeFlag, 'c2-shared-space-2-complete');
  assert.match(recovered.text, /I missed the first conversation/);
  assert.doesNotMatch(recovered.text, /since our first conversation/);
  assert.equal(recovered.choices.length, 4);

  const observed = sharedEvent(arc, 'SATURDAY', 'AFTERNOON', 'square', [
    'met-ananya', 'c2-shared-space-1-complete', 'c2-participation-observed'
  ], 3);
  assert.match(observed.text, /continued without assigning me a role/);
});

test('C2-12 uses a self-contained conversation when exactly one known resident is present', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const solo = sharedEvent(
    arc, 'SATURDAY', 'AFTERNOON', 'square',
    ['met-ananya', 'c2-shared-space-1-complete'], 3, ['ananya', 'meera', 'devika']
  );
  assert.ok(solo);
  assert.match(solo.text, /The resident keeps the bench position/);
  assert.doesNotMatch(solo.text, /The lead asks everyone/);
  assert.doesNotMatch(solo.text, /Someone asks whether the bench can stay/);
  assert.match(solo.choices[3].response, /The resident keeps the bench position separate from the noticeboard cover/);
  assert.doesNotMatch(solo.choices[3].response, /The residents keep the bench position/);

  const group = sharedEvent(
    arc, 'SATURDAY', 'AFTERNOON', 'square',
    ['met-ananya', 'met-meera', 'met-devika', 'c2-shared-space-1-complete'], 3
  );
  assert.match(group.text, /The residents who are here keep the bench position/);
  assert.match(group.choices[3].response, /The residents keep the bench position separate from the noticeboard cover/);
});
