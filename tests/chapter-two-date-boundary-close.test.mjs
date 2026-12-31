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

test('C2-62 family midpoint reflects the completed C2-20 bus-turn decision', async () => {
  const family = await loadModuleGraph('src/story/chapter-two-family-midpoint.ts');
  assert.equal(family.getChapterTwoFamilyMidpointEvent(16, 2, 'home', ['c2-20-complete']), null);
  const event = family.getChapterTwoFamilyMidpointEvent(16, 3, 'home', ['c2-20-complete']);
  assert.ok(event);
  assert.equal(event.id, 'c2-62-house-after-last-light');
  assert.match(event.text, /The bus can make the turn past the tree now, and Kabir is still deciding what to do with the open patch/);
  assert.doesNotMatch(event.text, /The bridge has moved again, and Kabir is trying to make room for the tree/);
  assert.match(event.text, /gravity assists/);
  assert.match(event.text, /It borrows the movement without taking the planet anywhere/);
  assert.equal(event.choices.length, 1);
});

test('C2-14 follows the final Sunday-night C2-84 window, and only once', async () => {
  const close = await loadModuleGraph('src/story/chapter-two-close.ts');
  assert.equal(close.getChapterTwoCloseEvent(20, [], 3), null, 'Sunday 28 June night must remain available for C2-84');
  const attended = close.getChapterTwoCloseEvent(21, ['c2-84-complete']);
  assert.ok(attended, 'C2-14 should follow an attended C2-84 on Monday 29 June');
  assert.equal(attended.id, 'chapter-two-date-boundary-close');
  assert.equal(attended.completeFlag, 'chapter-two-complete');
  assert.equal(attended.category, 'personal');
  assert.match(attended.text, /Monday, 29 June/);
  assert.ok(attended.text.includes("**ARJUN:** Still playing that same game, or have you finally escaped"));
  assert.match(attended.text, /You were loyal to that thing for years/);
  assert.match(attended.text, /No rush\. You don't have to replace one habit with another/);
  assert.match(attended.text, /The old game can remain something I used to play/);
  assert.equal(attended.choices.length, 1, 'the Arjun exchange must not add another player choice');
  assert.match(attended.text, /The book is on the shelf now/);
  const missed = close.getChapterTwoCloseEvent(21, []);
  assert.ok(missed, 'a missed C2-84 should still close after Sunday 28 June');
  assert.doesNotMatch(missed.text, /The book is on the shelf now/);
  const waitingForReply = close.getChapterTwoCloseEvent(21, ['c2-84-complete', 'c2-21-complete'], 0);
  assert.equal(waitingForReply, null, 'the date-boundary close must wait when C2-80 is eligible but unresolved');
  const afterReply = close.getChapterTwoCloseEvent(21, ['c2-84-complete', 'c2-21-complete', 'c2-80-complete'], 3);
  assert.ok(afterReply, 'the close follows a completed C2-80 on Monday night');
  const afterMissedReply = close.getChapterTwoCloseEvent(21, ['c2-84-complete', 'c2-21-complete', 'c2-80-missed'], 3);
  assert.ok(afterMissedReply, 'the close also follows the missed-scene fallback');
  assert.match(afterReply.text, /Kiran showed me that the paving report had been acknowledged/);
  assert.doesNotMatch(afterMissedReply.text, /Kiran showed me that the paving report had been acknowledged/);
  const privateOpeningClose = close.getChapterTwoCloseEvent(21, [
    'c2-shared-space-1-complete', 'c2-shared-space-1-private'
  ]);
  assert.match(privateOpeningClose.text, /kept my thoughts to myself/);
  assert.doesNotMatch(privateOpeningClose.text, /first conversation about the square/);

  const privateTrialClose = close.getChapterTwoCloseEvent(21, [
    'c2-shared-space-1-complete', 'c2-shared-space-1-private',
    'c2-shared-space-2-complete', 'c2-shared-space-2-private', 'c2-trial-private-shade'
  ]);
  assert.match(privateTrialClose.text, /privately preferred keeping a shaded place to sit/);
  assert.doesNotMatch(privateTrialClose.text, /The residents kept the route clear/);

  const privateAfterResidentOpening = close.getChapterTwoCloseEvent(21, [
    'c2-shared-space-1-complete', 'c2-participation-observed',
    'c2-shared-space-2-complete', 'c2-shared-space-2-private', 'c2-trial-private-observer'
  ]);
  assert.match(privateAfterResidentOpening.text, /I was part of the first conversation/);
  assert.match(privateAfterResidentOpening.text, /observed the later trial on my own/);
  assert.doesNotMatch(privateAfterResidentOpening.text, /did not take part in their discussion/);

  const privateAfterMissedOpening = close.getChapterTwoCloseEvent(21, [
    'c2-shared-space-2-complete', 'c2-shared-space-2-private', 'c2-trial-private-observer'
  ]);
  assert.match(privateAfterMissedOpening.text, /I missed the first conversation/);

  assert.equal(close.getChapterTwoCloseEvent(21, ['chapter-two-complete']), null);

});

test('C2-43 is the four-choice Devika mainline scene and replaces C2-06/C2-11 duplicates', async () => {
  const devika = await loadModuleGraph('src/story/arcs/devika.ts');
  assert.equal(devika.getDevikaMainlineEvent('THURSDAY', 'EVENING', 'devika-home', [], 2), null);
  assert.equal(devika.getDevikaMainlineEvent('WEDNESDAY', 'EVENING', 'devika-home', ['met-devika'], 2), null);
  assert.equal(devika.getDevikaMainlineEvent('THURSDAY', 'EVENING', 'devika-home', ['met-devika', 'c2-43-missed'], 2), null);

  const event = devika.getDevikaMainlineEvent('THURSDAY', 'EVENING', 'devika-home', ['met-devika'], 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-43-devika-agreement-boundary');
  assert.equal(event.completeFlag, 'c2-43-complete');
  assert.equal(event.choices.length, 4);
  assert.deepEqual(event.choices.map(choice => choice.label), [
    'Keep the exception visible rather than hiding it in a footnote.',
    'Separate the current trial from any future maintenance agreement.',
    'Keep the document short enough that people will actually read it.',
    'Ask whether a task-based arrangement would be easier to swap.'
  ]);
  for (const choice of event.choices) {
    assert.ok(choice.effects.some(effect => effect.flag === 'c2-devika-agreement-complete'));
    assert.ok(choice.effects.some(effect => effect.flag === 'c2-devika-exception-complete'));
  }
  assert.match(event.text, /plant-watering sheet/);
  assert.match(event.text, /No resident is expected to carry out repairs/);
  assert.doesNotMatch(event.text, /She closes the tablet/);
  assert.match(event.choices[0].response, /She closes the tablet/,
    'the shared scene ending must follow the selected choice rather than precede it');

  assert.equal(
    devika.getDevikaChapterTwoEvent('TUESDAY', 'EVENING', 'devika-home', ['met-devika'], 2),
    null,
    'the superseded C2-06 Tuesday slot must not replay'
  );
  assert.equal(
    devika.getDevikaExceptionEvent('THURSDAY', 'EVENING', 'devika-home',
      ['met-devika', 'c2-devika-agreement-complete', 'c2-devika-exception-complete'], 3),
    null,
    'the superseded C2-11 exception scene must not replay'
  );

  const daily = await loadModuleGraph('src/world/daily-loop.ts');
  const scheduled = daily.peopleAt('THURSDAY', 'EVENING', 'devika-home', ['met-devika'], 10);
  assert.ok(scheduled.some(person => person.id === 'devika' && person.status === 'around'));

  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const zero = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const relationships = Object.fromEntries([
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty', 'kiran-shetty',
    'deepa-shetty', 'rohan-nayak', 'tara-nayak', 'sandeep-nayak',
    'kavitha-nayak', 'lakshmi', 'raghav', 'nandini', 'arjun', 'ajja', 'ajji'
  ].map(key => [key, zero]));
  const resolved = arcs.getCharacterArcEvent(
    'THURSDAY', 'EVENING', 'devika-home', ['met-devika'], relationships, 2
  );
  assert.ok(resolved);
  assert.equal(resolved.id, 'c2-43-devika-agreement-boundary');

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /state\.world\.dayIndex > 10/);
  assert.match(main, /state\.flags\.push\('c2-43-missed'\)/);
  assert.match(main, /state\.flags\.push\('c2-devika-exception-complete'\)/);
});

test('C2-47 is the four-choice Meera consent scene with first-meeting and later callbacks', async () => {
  const meera = await loadModuleGraph('src/story/arcs/meera.ts');
  assert.equal(meera.getMeeraMainlineConsentEvent('THURSDAY', 'MORNING', 'green-path', ['met-meera'], 3), null);
  assert.equal(meera.getMeeraMainlineConsentEvent('FRIDAY', 'MORNING', 'green-path', ['c2-47-missed'], 3), null);

  const firstMeeting = meera.getMeeraMainlineConsentEvent('FRIDAY', 'MORNING', 'green-path', [], 3);
  assert.ok(firstMeeting);
  assert.equal(firstMeeting.id, 'c2-47-meera-photo-consent');
  assert.equal(firstMeeting.completeFlag, 'c2-47-complete');
  assert.equal(firstMeeting.choices.length, 4);
  assert.match(firstMeeting.text, /I’m Meera/);
  assert.ok(firstMeeting.choices.every(choice => choice.effects.some(effect => effect.flag === 'met-meera')));
  assert.ok(firstMeeting.choices.every(choice => choice.effects.some(effect => effect.flag === 'meera-arc-2-complete')));
  assert.ok(firstMeeting.choices.every(choice => choice.effects.some(effect => effect.flag === 'c2-47-consent-respected')));

  const knownMeera = meera.getMeeraMainlineConsentEvent('FRIDAY', 'MORNING', 'green-path', [
    'met-meera', 'c2-17-complete', 'c2-49-complete'
  ], 3);
  assert.ok(knownMeera);
  assert.doesNotMatch(knownMeera.text, /I’m Meera/);
  assert.match(knownMeera.text, /You remember the empty-layout frame I took from the green path/);
  assert.doesNotMatch(knownMeera.text, /Isha a picture of the draft caption/);
  assert.match(knownMeera.choices[0].response, /Meera mentions that she sent Isha a picture of the draft caption/);

  const oldConsent = meera.getMeeraArcEvent(
    'THURSDAY', 'EVENING', 'tea',
    ['met-meera', 'meera-arc-1-complete', 'meera-arc-2-complete'],
    { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 }, 3
  );
  assert.equal(oldConsent, null, 'C2-47 must replace the duplicate legacy consent encounter');

  const later = meera.getMeeraArcEvent(
    'MONDAY', 'MORNING', 'green-path',
    ['met-meera', 'meera-arc-1-complete', 'meera-arc-2-complete', 'c2-47-crop-review', 'meera-arc-privacy-first'],
    { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 }, 4
  );
  assert.ok(later);
  assert.match(later.text, /replaced the uncertain portrait with a close frame of the hands passing the glass/);

  const daily = await loadModuleGraph('src/world/daily-loop.ts');
  const scheduled = daily.peopleAt('FRIDAY', 'MORNING', 'green-path', [], 18);
  assert.ok(scheduled.some(person => person.id === 'meera' && person.status === 'around'));

  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const zero = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const relationships = Object.fromEntries([
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty', 'kiran-shetty',
    'deepa-shetty', 'rohan-nayak', 'tara-nayak', 'sandeep-nayak',
    'kavitha-nayak', 'lakshmi', 'raghav', 'nandini', 'arjun', 'ajja', 'ajji'
  ].map(key => [key, zero]));
  const resolved = arcs.getCharacterArcEvent('FRIDAY', 'MORNING', 'green-path', [], relationships, 3);
  assert.ok(resolved);
  assert.equal(resolved.id, 'c2-47-meera-photo-consent');

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /state\.world\.dayIndex > 18/);
  assert.match(main, /state\.flags\.push\('c2-47-missed'\)/);
  assert.match(main, /state\.flags\.push\('meera-arc-2-complete'\)/);
  assert.match(main, /state\.world\.dayIndex > 12/);
  assert.match(main, /state\.flags\.push\('c2-58-missed'\)/);
  assert.match(main, /state\.world\.dayIndex > 17/);
  assert.match(main, /state\.flags\.push\('c2-26-missed'\)/);
});

test('C2-60 is Isha’s four-choice coursework scene with Isha and Deepa first-meeting recovery on Week Two Saturday', async () => {
  const youth = await loadModuleGraph('src/story/arcs/youth.ts');
  assert.equal(youth.getIshaMainlineDesignEvent('FRIDAY', 'MORNING', 'shetty-home', [], 2), null);
  assert.equal(youth.getIshaMainlineDesignEvent('SATURDAY', 'MORNING', 'shetty-home', ['c2-60-missed'], 2), null);

  const firstMeeting = youth.getIshaMainlineDesignEvent('SATURDAY', 'MORNING', 'shetty-home', [], 2);
  assert.ok(firstMeeting);
  assert.equal(firstMeeting.id, 'c2-60-isha-coursework');
  assert.equal(firstMeeting.completeFlag, 'c2-60-complete');
  assert.equal(firstMeeting.choices.length, 4);
  assert.match(firstMeeting.text, /I’m Isha/);
  assert.match(firstMeeting.text, /I’m Deepa, Isha and Kabir’s mother/);
  assert.doesNotMatch(firstMeeting.text, /noticeboard exercise made her think/);
  assert.ok(firstMeeting.choices.every(choice => choice.effects.some(effect => effect.flag === 'met-isha')));
  assert.ok(firstMeeting.choices.every(choice => choice.effects.some(effect => effect.flag === 'met-deepa-shetty')));

  const known = youth.getIshaMainlineDesignEvent('SATURDAY', 'MORNING', 'shetty-home', [
    'met-isha', 'met-deepa-shetty', 'c2-49-complete'
  ], 2);
  assert.ok(known);
  assert.doesNotMatch(known.text, /I’m Isha/);
  assert.doesNotMatch(known.text, /I’m Deepa, Isha and Kabir’s mother/);
  assert.match(known.text, /noticeboard exercise made her think about what a newcomer needs to understand quickly/);

  const daily = await loadModuleGraph('src/world/daily-loop.ts');
  const people = daily.peopleAt('SATURDAY', 'MORNING', 'shetty-home', [], 12);
  assert.ok(people.some(person => person.id === 'isha-shetty' && person.status === 'around'));
  assert.ok(people.some(person => person.id === 'deepa-shetty' && person.status === 'around'));

  assert.equal(
    youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', ['isha-arc-3-complete'], 3),
    null,
    'the optional print test must not compete with C2-60'
  );
  assert.equal(
    youth.getIshaChapterTwoEvent('TUESDAY', 'AFTERNOON', 'shetty-home', ['isha-arc-3-complete'], 3),
    null,
    'the optional print test no longer competes with Isha’s final Tuesday arc stage'
  );
  assert.ok(
    youth.getIshaChapterTwoEvent('SATURDAY', 'MORNING', 'shetty-home', ['isha-arc-3-complete'], 4),
    'the optional print test is available in the later Saturday window'
  );

  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const zero = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const relationships = Object.fromEntries([
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty', 'kiran-shetty',
    'deepa-shetty', 'rohan-nayak', 'tara-nayak', 'sandeep-nayak',
    'kavitha-nayak', 'lakshmi', 'raghav', 'nandini', 'arjun', 'ajja', 'ajji'
  ].map(key => [key, zero]));
  const resolved = arcs.getCharacterArcEvent('SATURDAY', 'MORNING', 'shetty-home', [], relationships, 2);
  assert.ok(resolved);
  assert.equal(resolved.id, 'c2-60-isha-coursework');

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /state\.world\.dayIndex > 12/);
  assert.match(main, /state\.flags\.push\('c2-60-missed'\)/);
});

test('C2-20 replaces the duplicate Kabir arc slot and preserves first meetings', async () => {
  const youth = await loadModuleGraph('src/story/arcs/youth.ts');
  assert.equal(youth.getKabirMainlineEvent('TUESDAY', 'EVENING', 'shetty-home', [], 3), null);
  assert.equal(youth.getKabirMainlineEvent('WEDNESDAY', 'MORNING', 'shetty-home', [], 3), null);
  assert.equal(youth.getKabirMainlineEvent('WEDNESDAY', 'EVENING', 'shetty-home', [], 2), null);

  const firstMeetings = youth.getKabirMainlineEvent('WEDNESDAY', 'EVENING', 'shetty-home', [], 3);
  assert.ok(firstMeetings);
  assert.equal(firstMeetings.id, 'c2-20-kabir-model');
  assert.equal(firstMeetings.completeFlag, 'c2-20-complete');
  assert.match(firstMeetings.text, /I’m Kabir\. This is my town/);
  assert.match(firstMeetings.text, /I’m Kiran\. Where is it trying to go/);
  assert.ok(firstMeetings.choices[0].effects.some(effect => effect.flag === 'met-kabir'));
  assert.ok(firstMeetings.choices[0].effects.some(effect => effect.flag === 'met-kiran-shetty'));
  assert.ok(firstMeetings.choices[0].effects.some(effect => effect.flag === 'kabir-arc-2-complete'));

  const alreadyMet = youth.getKabirMainlineEvent(
    'WEDNESDAY', 'EVENING', 'shetty-home', ['met-kabir', 'met-kiran-shetty'], 3
  );
  assert.ok(alreadyMet);
  assert.doesNotMatch(alreadyMet.text, /I’m Kabir\. This is my town/);
  assert.doesNotMatch(alreadyMet.text, /I’m Kiran\. Where is it trying to go/);
  assert.ok(!alreadyMet.choices[0].effects.some(effect => effect.flag === 'met-kabir'));
  assert.ok(!alreadyMet.choices[0].effects.some(effect => effect.flag === 'met-kiran-shetty'));
  const recoveredIntroduction = youth.getKabirArcEvent(
    'SATURDAY', 'AFTERNOON', 'shetty-home', ['c2-20-missed'], 3
  );
  assert.ok(recoveredIntroduction);
  assert.equal(recoveredIntroduction.id, 'kabir-first-meeting',
    'the existing first-meeting recovery runs before C2-78 in the same Saturday window');
  assert.equal(youth.getKabirArcEvent('WEDNESDAY', 'EVENING', 'shetty-home', ['c2-20-missed'], 4), null,
    'the old Kabir arc must not replace the missed mainline scene before C2-78');
  assert.equal(youth.getKabirArcEvent(
    'SATURDAY', 'AFTERNOON', 'shetty-home', ['c2-20-missed'], 4
  ), null, 'the first-meeting recovery is confined to the C2-78 window');

  const recovery = youth.getKabirMainlineEvent(
    'SATURDAY', 'AFTERNOON', 'shetty-home', ['c2-20-missed', 'met-kabir'], 3
  );
  assert.ok(recovery);
  assert.equal(recovery.id, 'c2-78-kabir-stop-card');
  assert.equal(recovery.completeFlag, 'c2-78-complete');
  assert.ok(recovery.choices[0].effects.some(effect => effect.flag === 'kabir-arc-2-complete'));
  assert.match(recovery.text, /He explains that he has been trying to fit a bus stop/);
  assert.doesNotMatch(recovery.text, /He remembers the earlier question/);

  const attendedContext = youth.getKabirMainlineEvent(
    'SATURDAY', 'AFTERNOON', 'shetty-home', ['c2-20-complete', 'met-kabir'], 3
  );
  assert.ok(attendedContext);
  assert.match(attendedContext.text, /He remembers the earlier question about keeping the bus turn open/);

  const daily = await loadModuleGraph('src/world/daily-loop.ts');
  const scheduled = daily.peopleAt('WEDNESDAY', 'EVENING', 'shetty-home', [], 16);
  assert.ok(scheduled.some(person => person.id === 'kabir-shetty' && person.status === 'around'));
  assert.ok(scheduled.some(person => person.id === 'kiran-shetty' && person.status === 'around'));

  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const zero = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const relationships = Object.fromEntries([
    'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty', 'kiran-shetty',
    'deepa-shetty', 'rohan-nayak', 'tara-nayak', 'sandeep-nayak',
    'kavitha-nayak', 'lakshmi', 'raghav', 'nandini', 'arjun', 'ajja', 'ajji'
  ].map(key => [key, zero]));
  const resolved = arcs.getCharacterArcEvent(
    'WEDNESDAY', 'EVENING', 'shetty-home', [], relationships, 3
  );
  assert.ok(resolved);
  assert.equal(resolved.id, 'c2-20-kabir-model');

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const resolver = await readFile(new URL('../src/story/arcs/index.ts', import.meta.url), 'utf8');
  assert.match(resolver, /getKabirMainlineEvent\(day, period, locationId, flags, week\)/);
  assert.match(main, /state\.mode === 'free-roam' &&[\s\S]*state\.world\.dayIndex > 16/);
  assert.match(main, /state\.flags\.push\('c2-20-missed'\)/);
  assert.match(main, /person\.id === 'kiran-shetty' && person\.status === 'around'/);
  assert.match(main, /event\.id === 'kabir-first-meeting' &&[\s\S]*state\.world\.dayIndex === 19 &&[\s\S]*state\.world\.periodIndex === 1/);
  assert.match(main, /state\.mode === 'free-roam' && event\.advancesTime !== false && !preserveWindowForKabirRecovery/);
});

test('C2-62 family midpoint records the book in the drawer before C2-84', async () => {
  const midpoint = await loadModuleGraph('src/story/chapter-two-family-midpoint.ts');
  assert.equal(midpoint.getChapterTwoFamilyMidpointEvent(15, 3, 'home', []), null);
  assert.equal(midpoint.getChapterTwoFamilyMidpointEvent(16, 2, 'home', []), null);
  assert.equal(midpoint.getChapterTwoFamilyMidpointEvent(16, 3, 'market', ['c2-20-complete']), null);
  assert.equal(midpoint.getChapterTwoFamilyMidpointEvent(16, 3, 'home', []), null,
    'the family midpoint must not claim Candy saw Kabir’s model when C2-20 was missed');

  const event = midpoint.getChapterTwoFamilyMidpointEvent(16, 3, 'home', ['c2-20-complete']);
  assert.ok(event);
  assert.equal(event.completeFlag, 'c2-62-complete');
  assert.equal(event.choices.length, 1);
  assert.equal(event.choices[0].label, 'Continue.');
  assert.match(event.text, /I take the book out and put it in the drawer/);
  assert.match(event.text, /gravity assists/);
  assert.equal(midpoint.getChapterTwoFamilyMidpointEvent(16, 3, 'home', ['c2-20-complete', 'c2-62-complete']), null);

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getChapterTwoFamilyMidpointEvent\(/);
  assert.match(main, /openPersonalActivity\(chapterTwoFamilyMidpoint, false\)/);
});

test('C2-84 is a non-time-consuming final scene with the correct book location', async () => {
  const finalScene = await loadModuleGraph('src/story/chapter-two-final-scene.ts');
  assert.equal(finalScene.getChapterTwoFinalSceneEvent(19, 3, 'home', []), null);
  assert.equal(finalScene.getChapterTwoFinalSceneEvent(20, 2, 'home', []), null);
  assert.equal(finalScene.getChapterTwoFinalSceneEvent(20, 3, 'market', []), null);

  const missedMidpoint = finalScene.getChapterTwoFinalSceneEvent(20, 3, 'home', ['c2-82-complete']);
  assert.ok(missedMidpoint);
  assert.equal(missedMidpoint.completeFlag, 'c2-84-complete');
  assert.equal(missedMidpoint.choices.length, 1);
  assert.equal(missedMidpoint.choices[0].label, 'Continue.');
  assert.match(missedMidpoint.text, /the bag where I left it after arriving/);
  assert.doesNotMatch(missedMidpoint.text, /Ajja’s story about how I used to bring the book packed/);

  const attendedMidpoint = finalScene.getChapterTwoFinalSceneEvent(20, 3, 'home', ['c2-82-complete', 'c2-62-complete']);
  assert.ok(attendedMidpoint);
  assert.match(attendedMidpoint.text, /the drawer where I put it after the family conversation/);
  assert.match(attendedMidpoint.text, /Ajja’s story about how I used to bring the book packed/);

  assert.equal(finalScene.getChapterTwoFinalSceneEvent(20, 3, 'home', ['c2-82-complete', 'c2-84-complete']), null);
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getChapterTwoFinalSceneEvent\(/);
  assert.match(main, /openPersonalActivity\(chapterTwoFinalScene, false\)/);
});

test('the close reflects the shared-space trial only when Candy completed it', async () => {
  const close = await loadModuleGraph('src/story/chapter-two-close.ts');
  const attended = close.getChapterTwoCloseEvent(21, ['c2-shared-space-2-complete', 'c2-trial-shade'], 1);
  assert.match(attended.text, /bench stayed under the tree/);
  assert.doesNotMatch(attended.text, /I missed the conversations about the square/);

  const partial = close.getChapterTwoCloseEvent(21, ['c2-shared-space-1-complete'], 1);
  assert.match(partial.text, /I was there for the first conversation/);
  assert.match(partial.text, /I missed the later trial/);
  assert.doesNotMatch(partial.text, /I saw the residents try the layout/);

  const missed = close.getChapterTwoCloseEvent(21, [], 1);
  assert.match(missed.text, /I missed the conversations about the square/);
  assert.doesNotMatch(missed.text, /I saw the residents try the layout/);
});

test('named personal callbacks appear only when both meeting and supporting arc flags exist', async () => {
  const close = await loadModuleGraph('src/story/chapter-two-close.ts');
  const noSupport = close.getChapterTwoCloseEvent(21, ['met-meera', 'met-devika', 'met-ananya'], 1);
  assert.doesNotMatch(noSupport.text, /Meera|Devika|Ananya/);

  const supported = close.getChapterTwoCloseEvent(21, [
    'met-meera', 'meera-arc-consent-first',
    'met-devika', 'c2-devika-agreement-complete',
    'met-ananya', 'ananya-arc-1-complete'
  ], 1);
  assert.match(supported.text, /Meera’s photographs/);
  assert.match(supported.text, /Devika kept returning/);
  assert.match(supported.text, /Ananya’s sketches/);
});

test('C2-14 restores attended mainline callbacks and preserves their selected outcomes', async () => {
  const close = await loadModuleGraph('src/story/chapter-two-close.ts');
  const noAttendance = close.getChapterTwoCloseEvent(21, [], 1);
  assert.doesNotMatch(noAttendance.text, /The man who spoke with me passed my observation along/);
  assert.doesNotMatch(noAttendance.text, /third print going into its own sleeve/);
  assert.doesNotMatch(noAttendance.text, /Between showers/);
  assert.doesNotMatch(noAttendance.text, /Amma and Nandini on the call/);
  assert.doesNotMatch(noAttendance.text, /Kabir was building his model/);
  assert.doesNotMatch(noAttendance.text, /lamps set back from the water/);
  assert.doesNotMatch(noAttendance.text, /Monsoon Welcome Market/);
  assert.doesNotMatch(noAttendance.text, /client-room follow-up/);

  const attended = close.getChapterTwoCloseEvent(21, [
    'c2-28-complete', 'c2-28-bench-moved',
    'c2-47-complete', 'c2-47-private-folder',
    'c2-61-complete', 'c2-57-complete',
    'c2-20-complete', 'c2-67-complete',
    'c2-65-complete', 'c2-46-complete',
    'c2-80-missed'
  ], 3);
  assert.match(attended.text, /The man who spoke with me passed my observation along/);
  assert.match(attended.text, /small, reversible adjustment/);
  assert.doesNotMatch(attended.text, /The bench stayed where it was/);
  assert.match(attended.text, /third print going into its own sleeve/);
  assert.doesNotMatch(attended.text, /Meera testing the crop/);
  assert.match(attended.text, /Between showers/);
  assert.match(attended.text, /Amma and Nandini on the call/);
  assert.match(attended.text, /Kabir was building his model/);
  assert.match(attended.text, /lamps set back from the water/);
  assert.match(attended.text, /Monsoon Welcome Market/);
  assert.match(attended.text, /client-room follow-up/);
});

test('C2-14 includes the C2-32 veranda-seat memory only after attendance', async () => {
  const close = await loadModuleGraph('src/story/chapter-two-close.ts');
  const missed = close.getChapterTwoCloseEvent(21, [], 1);
  assert.doesNotMatch(missed.text, /moved the veranda seat to make room for both of their ordinary routines/);

  const attended = close.getChapterTwoCloseEvent(21, ['c2-32-complete'], 1);
  assert.match(attended.text, /moved the veranda seat to make room for both of their ordinary routines/);
  assert.match(attended.text, /They did not need to agree about every detail/);
});

test('C2-14 C2-66 callback distinguishes an attended review from a missed one', async () => {
  const close = await loadModuleGraph('src/story/chapter-two-close.ts');
  const attended = close.getChapterTwoCloseEvent(21, ['c2-66-complete', 'c2-28-complete'], 1);
  assert.match(attended.text, /limited next step the residents selected after Sunday’s review/);
  assert.doesNotMatch(attended.text, /original temporary arrangement still in place/);

  const missed = close.getChapterTwoCloseEvent(21, ['c2-66-complete', 'c2-28-missed'], 1);
  assert.match(missed.text, /original temporary arrangement still in place/);
  assert.match(missed.text, /current use rather than a choice I had missed/);
  assert.doesNotMatch(missed.text, /limited next step the residents selected after Sunday’s review/);
});

test('C2-14 selects exactly the recorded C2-28 and C2-47 outcomes', async () => {
  const close = await loadModuleGraph('src/story/chapter-two-close.ts');
  const c228 = [
    ['c2-28-bench-moved', /small, reversible adjustment/, /bench stayed where it was|unassigned|Nothing new was moved/],
    ['c2-28-notice-improved', /bench stayed where it was/, /small, reversible adjustment|unassigned|Nothing new was moved/],
    ['c2-28-open-patch', /left that part of the square unassigned/, /small, reversible adjustment|bench stayed where it was|Nothing new was moved/],
    ['c2-28-wait-for-observations', /Nothing new was moved or rewritten/, /small, reversible adjustment|bench stayed where it was|unassigned/]
  ];
  for (const [flag, expected, other] of c228) {
    const event = close.getChapterTwoCloseEvent(21, ['c2-28-complete', flag], 1);
    assert.match(event.text, expected);
    assert.doesNotMatch(event.text, other);
  }

  const c247 = [
    ['c2-47-private-folder', /third print going into its own sleeve/, /testing the crop|left the possibility open|willing to wait/],
    ['c2-47-crop-review', /Meera testing the crop/, /third print going into its own sleeve|left the possibility open|willing to wait/],
    ['c2-47-ask-if-natural', /left the possibility open/, /third print going into its own sleeve|testing the crop|willing to wait/],
    ['c2-47-hold-unpublished', /willing to wait/, /third print going into its own sleeve|testing the crop|left the possibility open/]
  ];
  for (const [flag, expected, other] of c247) {
    const event = close.getChapterTwoCloseEvent(21, ['c2-47-complete', flag], 1);
    assert.match(event.text, expected);
    assert.doesNotMatch(event.text, other);
  }
});

test('C2-14 is a non-NPC, no-extra-time personal journal event', async () => {
  const close = await loadModuleGraph('src/story/chapter-two-close.ts');
  const event = close.getChapterTwoCloseEvent(21, [], 1);
  assert.equal(event.choices.length, 1);
  assert.equal(event.choices[0].flag, 'chapter-two-close-acknowledged');
  assert.equal('speaker' in event, false);

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getChapterTwoCloseEvent\(state\.world\.dayIndex, state\.flags, state\.world\.periodIndex\)/);
  assert.match(main, /openPersonalActivity\(chapterTwoClose, false\)/);
  assert.match(main, /function openPersonalActivity\(event: PersonalActivityEvent, advanceTime = true\)/);
  assert.match(main, /state\.mode === 'free-roam' && advanceTime/);
});

test('the final-night family pause may be missed without blocking the date-boundary close', async () => {
  const finalScene = await loadModuleGraph('src/story/chapter-two-final-scene.ts');
  const close = await loadModuleGraph('src/story/chapter-two-close.ts');
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

  assert.equal(
    finalScene.getChapterTwoFinalSceneEvent(20, 3, 'home', ['c2-82-missed']),
    null,
    'C2-84 must not appear when the required Sunday-night C2-82 family pause was missed'
  );
  assert.match(main, /state\.world\.dayIndex > 20[\s\S]*?c2-82-missed/);
  assert.ok(
    close.getChapterTwoCloseEvent(21, ['c2-82-missed']),
    'C2-14 must still close Chapter Two on Monday when C2-82 and therefore C2-84 were missed'
  );
});
