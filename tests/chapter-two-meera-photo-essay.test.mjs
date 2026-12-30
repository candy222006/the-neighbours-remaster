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

test('Meera’s Chapter Two photo-essay scene follows her existing home schedule and remains recoverable', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  assert.equal(arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera'], 1), null);
  assert.equal(arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', [], 2), null);
  assert.equal(world.peopleAt('MONDAY', 'EVENING', 'meera-home', [], 8).some(person => person.id === 'meera'), false);

  for (const day of ['MONDAY', 'WEDNESDAY', 'FRIDAY']) {
    const event = arc.getMeeraChapterTwoEvent(day, 'EVENING', 'meera-home', ['met-meera'], 2);
    assert.ok(event, day);
    assert.equal(event.id, 'c2-meera-photo-essay');
    const people = world.peopleAt(day, 'EVENING', 'meera-home', ['met-meera'], 8);
    assert.ok(people.some(person => person.id === 'meera' && person.status === 'around'));
  }

  assert.equal(arc.getMeeraChapterTwoEvent('TUESDAY', 'EVENING', 'meera-home', ['met-meera'], 2), null);
  assert.equal(arc.getMeeraChapterTwoEvent('MONDAY', 'AFTERNOON', 'meera-home', ['met-meera'], 2), null);
  assert.equal(arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-meera-photo-essay-complete'], 2), null);
});

test('the photo-essay conversation adapts to Meera’s existing arc without reopening settled decisions', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const early = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera'], 2);
  const firstSet = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-1-complete'], 2);
  const consentSettled = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-2-complete'], 2);
  const revisedSelection = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-3-complete'], 2);
  const finished = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-complete'], 2);

  assert.match(early.text, /client has asked for a sequence/);
  assert.match(firstSet.text, /first set of prints is ready/);
  assert.match(consentSettled.text, /consent question is settled/);
  assert.match(revisedSelection.text, /decided which images she will not compromise on/);
  assert.match(finished.text, /fold-out essay is finished/);
  assert.match(finished.title, /finished essay/);
  assert.doesNotMatch(finished.text, /client has asked for a sequence/);
});

test('Meera keeps professional distance after a crossed boundary, while recognising a later repair', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const openBoundary = arc.getMeeraChapterTwoEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-crossed-boundary'], 2);
  assert.ok(openBoundary);
  assert.match(openBoundary.text, /prints angled slightly towards herself/);
  assert.match(openBoundary.text, /asking about composition, not inviting me to handle the work/);

  const repairedBoundary = arc.getMeeraChapterTwoEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'meera-arc-crossed-boundary', 'meera-arc-apologised'], 2);
  assert.ok(repairedBoundary);
  assert.doesNotMatch(repairedBoundary.text, /prints angled slightly towards herself/);
  assert.match(repairedBoundary.text, /earlier disagreement has not vanished/);
});

test('Meera’s three sequence choices store separate memories and non-romantic outcomes', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const progression = await loadModule('src/story/progression.ts');
  const event = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera'], 2);
  const expected = ['c2-meera-route-order', 'c2-meera-quiet-first', 'c2-meera-light-order'];

  for (const [index, choice] of event.choices.entries()) {
    const state = {
      relationships: { meera: { ...stats } },
      memories: { meera: [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(expected[index]));
    assert.equal(state.memories.meera.length, 1);
    assert.equal(state.relationships.meera.chemistry, 0);
    assert.equal(state.relationships.meera.affection, 0);
  }
});

test('C2-47 preserves the full photo-consent scene, callback order and four distinct outcomes', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const event = arc.getMeeraMainlineConsentEvent(
    'FRIDAY', 'MORNING', 'green-path',
    ['met-meera', 'c2-17-complete', 'c2-49-complete'], 3
  );
  assert.ok(event);
  assert.equal(event.id, 'c2-47-meera-photo-consent');
  assert.equal(event.speaker, 'Narration');
  assert.equal(event.completeFlag, 'c2-47-complete');
  assert.match(event.text, /One print shows the bench from the entrance/);
  assert.match(event.text, /person did not agree to be part of a public photo essay/);
  assert.match(event.text, /consent after the fact can be awkward/);
  assert.match(event.text, /You remember the empty-layout frame I took from the green path/);
  assert.doesNotMatch(event.text, /I’ve been recording the temporary layout from the same viewpoints/);
  assert.equal(event.choices.length, 4);
  assert.deepEqual(event.choices.map(choice => choice.label), [
    'Keep it in the private folder and use the empty-space photographs.',
    'Crop the person out, then review the composition again.',
    'Ask the person for permission if she naturally sees them again.',
    'Leave the whole sequence unpublished until she is sure.'
  ]);
  assert.match(event.choices[0].response, /She marks the third print not for publication/);
  assert.match(event.choices[1].response, /removes the part of the path that helps explain the route/);
  assert.match(event.choices[2].response, /she will not search for the person/);
  assert.match(event.choices[3].response, /publish a smaller, honest selection later/);
  assert.doesNotMatch(event.text, /Meera mentions that she sent Isha a picture of the draft caption/);
  for (const choice of event.choices) {
    const captionEnd = choice.response.indexOf('The caption is not final');
    const ishaCallback = choice.response.indexOf('Meera mentions that she sent Isha a picture of the draft caption');
    const factualBoundary = choice.response.indexOf('I can say what the photograph shows');
    assert.ok(captionEnd >= 0 && ishaCallback > captionEnd && factualBoundary > ishaCallback, 'the C2-49 callback belongs after the caption is drafted and before Meera restates the photo boundary');
  }
  for (const choice of event.choices) {
    assert.match(choice.response, /Keeping something and using it are different decisions/);
    assert.match(choice.response, /I can say what the photograph shows/);
    assert.ok(choice.effects.some(effect => effect.flag === 'meera-arc-2-complete'));
    assert.ok(choice.effects.some(effect => effect.flag === 'c2-47-consent-respected'));
    assert.equal(choice.effects.some(effect => /resident.*(approval|consent)|blanket-consent/i.test(effect.flag ?? '')), false);
  }
});

test('C2-47 uses one missed callback path and retains a privacy-first missed outcome', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const missedC217 = arc.getMeeraMainlineConsentEvent('FRIDAY', 'MORNING', 'green-path', ['met-meera'], 3);
  assert.match(missedC217.text, /I’ve been recording the temporary layout from the same viewpoints/);
  assert.doesNotMatch(missedC217.text, /You remember the empty-layout frame I took from the green path/);
  assert.doesNotMatch(missedC217.text, /Meera says she may ask someone who thinks about page layout to look at the caption later/);
  assert.match(missedC217.choices[0].response, /Meera says she may ask someone who thinks about page layout to look at the caption later/);
  assert.doesNotMatch(missedC217.text, /sent Isha a picture of the draft caption/);
  assert.doesNotMatch(missedC217.choices[0].response, /sent Isha a picture of the draft caption/);

  const firstMeeting = arc.getMeeraMainlineConsentEvent('FRIDAY', 'MORNING', 'green-path', [], 3);
  assert.match(firstMeeting.text, /I’m Meera\. I take photographs for work, mostly freelance/);
  assert.ok(firstMeeting.choices[0].effects.some(effect => effect.flag === 'met-meera'));

  assert.equal(arc.getMeeraMainlineConsentMissedEvent('FRIDAY', 'MORNING', 'home', [], 3), null);
  const missed = arc.getMeeraMainlineConsentMissedEvent('FRIDAY', 'AFTERNOON', 'home', [], 3);
  assert.ok(missed);
  assert.equal(missed.id, 'c2-47-meera-photo-consent-missed');
  assert.equal(missed.requiresCharacterPresence, false);
  assert.equal(missed.completeFlag, 'c2-47-missed');
  assert.match(missed.text, /cannot treat the missed conversation as permission/);
  assert.ok(missed.choices[0].effects.some(effect => effect.flag === 'c2-47-private-folder'));
  assert.ok(missed.choices[0].effects.some(effect => effect.flag === 'meera-arc-privacy-first'));
  assert.ok(missed.choices[0].effects.some(effect => effect.flag === 'meera-arc-2-complete'));
  assert.equal(missed.choices[0].effects.some(effect => effect.flag === 'c2-47-consent-respected'), false);
  assert.equal(arc.getMeeraMainlineConsentMissedEvent('FRIDAY', 'AFTERNOON', 'home', ['c2-47-missed'], 3), null);
  assert.equal(arc.getMeeraMainlineConsentMissedEvent('FRIDAY', 'AFTERNOON', 'home', ['c2-47-complete'], 3), null);
});

test('the integrated resolver preserves Meera’s existing arc priority and exposes the Chapter Two home scene', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));

  const home = arcs.getCharacterArcEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera'], relationships, 2);
  assert.ok(home);
  assert.equal(home.id, 'c2-meera-photo-essay');

  const existing = arcs.getCharacterArcEvent('TUESDAY', 'EVENING', 'tea', ['met-meera', 'meera-arc-1-complete'], relationships, 2);
  assert.equal(existing, null, 'the legacy consent prompt is replaced by C2-47');

  const mainline = arcs.getCharacterArcEvent(
    'FRIDAY', 'MORNING', 'green-path', ['met-meera', 'meera-arc-1-complete'], relationships, 3
  );
  assert.ok(mainline);
  assert.equal(mainline.id, 'c2-47-meera-photo-consent');

  const missed = arcs.getCharacterArcEvent('FRIDAY', 'AFTERNOON', 'green-path', ['met-meera'], relationships, 3);
  assert.ok(missed);
  assert.equal(missed.id, 'c2-47-meera-photo-consent-missed');
});


test('C2-61 is distinct from Meera’s existing Chapter Two photo-essay arc', async () => {
  const arc = await loadModule('src/story/arcs/meera.ts');
  const personalEssay = arc.getMeeraPersonalEssayEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera'], 2);
  assert.ok(personalEssay);
  assert.equal(personalEssay.id, 'c2-61-meera-personal-photo-essay');
  assert.equal(personalEssay.completeFlag, 'c2-61-complete');
  assert.equal(personalEssay.requiresCharacterPresence, true);
  assert.equal(arc.getMeeraPersonalEssayEvent('WEDNESDAY', 'EVENING', 'meera-home', [], 2), null);
  assert.equal(arc.getMeeraPersonalEssayEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-61-complete'], 2), null);

  const separateArc = arc.getMeeraChapterTwoEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera'], 2);
  assert.ok(separateArc);
  assert.equal(separateArc.id, 'c2-meera-photo-essay');
  assert.notEqual(separateArc.completeFlag, personalEssay.completeFlag,
    'the two photo-essay threads must not share or substitute completion flags');
});


test('C2-83 is available in its mainline window without the optional Meera arc', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = [
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
    'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
    'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
    'nandini', 'arjun', 'ajja', 'ajji'
  ];
  const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));
  const folderFollowThrough = arcs.getCharacterArcEvent(
    'WEDNESDAY', 'EVENING', 'meera-home',
    ['met-meera', 'c2-61-complete'], relationships, 3
  );
  assert.equal(folderFollowThrough?.id, 'c2-83-the-folder-she-closes');
  assert.equal(folderFollowThrough.advancesTime, false);
  const optionalEssayAfter = arcs.getCharacterArcEvent(
    'WEDNESDAY', 'EVENING', 'meera-home',
    ['met-meera', 'c2-61-complete', 'c2-83-complete'], relationships, 3
  );
  assert.equal(optionalEssayAfter?.id, 'c2-meera-photo-essay');
  assert.equal(optionalEssayAfter.advancesTime, false);
});

test('the route matrix keeps C2-83 independent of the optional Meera photo-essay arc', async () => {
  const matrix = await readFile(new URL('../docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md', import.meta.url), 'utf8');
  assert.match(matrix, /C2-83 now requires only `met-meera` and `c2-61-complete`/);
  assert.match(matrix, /It does not require completion of the separate optional `c2-meera-photo-essay` arc/);
  assert.doesNotMatch(matrix, /C2-83 is included only after C2-61 completes its photo-essay arc/);
});

test('the integrated resolver presents C2-61 before Meera’s separate photo-essay arc', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = ['ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty', 'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak', 'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav', 'nandini', 'arjun', 'ajja', 'ajji'];
  const zero = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const relationships = Object.fromEntries(keys.map(key => [key, { ...zero }]));
  const first = arcs.getCharacterArcEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera'], relationships, 2);
  assert.equal(first?.id, 'c2-61-meera-personal-photo-essay');
  const afterC261 = arcs.getCharacterArcEvent('MONDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-61-complete'], relationships, 2);
  assert.equal(afterC261?.id, 'c2-meera-photo-essay',
    'the distinct existing Meera arc becomes available in its next scheduled window after C2-61');
});
