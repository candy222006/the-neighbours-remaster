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

test('C2-64 is a one-off night scene with Ajja and Ajji present, without summoning neighbours', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const event = story.getChapterTwoLaneWithoutLightsEvent(16, 3, 'home', [], ['ajja', 'ajji']);
  assert.ok(event);
  assert.equal(event.id, 'c2-64-lane-without-lights');
  assert.equal(event.completeFlag, 'c2-64-complete');
  assert.match(event.text, /The fan stops first/);
  assert.match(event.text, /Ajji looks towards the ceiling/);
  assert.match(event.text, /Ajja reaches for the small rechargeable lamp/);
  assert.match(event.text, /The power cut has not changed anyone's plans/);
  assert.doesNotMatch(event.text, /Deepa checks|Kiran checks|Kabir stands|Meera:|Ananya:|Devika:/);
  assert.equal(story.getChapterTwoLaneWithoutLightsEvent(16, 3, 'home', [], ['ajja']), null);
  assert.equal(story.getChapterTwoLaneWithoutLightsEvent(16, 2, 'home', [], ['ajja', 'ajji']), null);
  assert.equal(story.getChapterTwoLaneWithoutLightsEvent(16, 3, 'home', ['c2-64-complete'], ['ajja', 'ajji']), null);
});

test('the existing schedule places both grandparents at home on Wednesday night', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('WEDNESDAY', 'NIGHT', 'home', [], 16);
  assert.ok(people.some(person => person.id === 'ajja'));
  assert.ok(people.some(person => person.id === 'ajji'));
  assert.equal(world.peopleAt('WEDNESDAY', 'NIGHT', 'lane', [], 16).length, 0);
});

test('C2-68 follows Isha’s completed arc in her existing Thursday-afternoon home window', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const flags = ['met-isha', 'isha-arc-3-complete'];
  const event = story.getChapterTwoIshaVersionEvent(17, 1, 'shetty-home', flags, true);
  assert.ok(event);
  assert.equal(event.id, 'c2-68-version-she-sent');
  assert.equal(event.completeFlag, 'c2-68-complete');
  assert.match(event.text, /I sent one/);
  assert.match(event.text, /the revised version to the classmate/);
  assert.match(event.text, /I wanted them to notice the pause/);
  assert.match(event.text, /The question is hers to settle/);
  assert.equal(event.choices.length, 1);
  assert.equal(story.getChapterTwoIshaVersionEvent(17, 1, 'shetty-home', ['isha-arc-3-complete'], true), null);
  assert.equal(story.getChapterTwoIshaVersionEvent(17, 1, 'shetty-home', ['met-isha'], true), null);
  assert.equal(story.getChapterTwoIshaVersionEvent(17, 1, 'shetty-home', flags, false), null);
  assert.equal(story.getChapterTwoIshaVersionEvent(17, 2, 'shetty-home', flags, true), null);
});

test('the existing schedule places Isha at Shetty home on Thursday afternoon', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('THURSDAY', 'AFTERNOON', 'shetty-home', ['met-isha'], 17);
  assert.ok(people.some(person => person.id === 'isha-shetty' && person.status === 'around'));
});

test('C2-64 and C2-68 are integrated into free-roam with attendance-gated close callbacks', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /getChapterTwoLaneWithoutLightsEvent/);
  assert.match(main, /getChapterTwoIshaVersionEvent/);
  assert.match(main, /openPersonalActivity\(chapterTwoLaneWithoutLights, false\)/);
  assert.match(main, /openPersonalActivity\(chapterTwoIshaVersion, false\)/);
  assert.match(main, /c2-64-missed/);
  assert.match(main, /c2-68-missed/);
  assert.match(close, /c2-64-complete/);
  assert.match(close, /c2-68-complete/);
});


test('C2-72 is a separate one-time Appa call on Thursday evening', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const event = story.getChapterTwoAppaCallEvent(17, 2, 'home', []);
  assert.ok(event);
  assert.equal(event.id, 'c2-72-call-from-appa');
  assert.equal(event.completeFlag, 'c2-72-complete');
  assert.match(event.text, /Appa's name appears on the screen/);
  assert.match(event.text, /You can be happy where you are and still miss us/);
  assert.match(event.text, /Nothing fixed yet/);
  assert.equal(story.getChapterTwoAppaCallEvent(17, 1, 'home', []), null);
  assert.equal(story.getChapterTwoAppaCallEvent(17, 2, 'shetty-home', []), null);
  assert.equal(story.getChapterTwoAppaCallEvent(17, 2, 'home', ['c2-72-complete']), null);
});

test('C2-72 is wired independently and only its attended path reaches the C2-14 close', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /getChapterTwoAppaCallEvent/);
  assert.match(main, /openPersonalActivity\(chapterTwoAppaCall, false\)/);
  assert.match(main, /c2-72-missed/);
  assert.match(close, /c2-72-complete/);
});


test('C2-70 uses Kavitha’s existing acquaintance record and preserves her independent notebook scene', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const firstMeeting = story.getChapterTwoKavithaNotebookEvent('SATURDAY', 'MORNING', 'nayak-home', [], { familiarity: 0 }, 3);
  assert.ok(firstMeeting);
  assert.equal(firstMeeting.id, 'c2-70-names-in-the-notebook');
  assert.equal(firstMeeting.completeFlag, 'c2-70-complete');
  assert.match(firstMeeting.text, /I’m Kavitha, Rohan and Tara’s mother/);
  assert.match(firstMeeting.text, /These are mine/);
  assert.match(firstMeeting.text, /A tidy page can still be wrong/);
  assert.equal(firstMeeting.choices.length, 1);
  assert.equal(firstMeeting.choices[0].effects[0].flag, undefined);
  assert.equal(firstMeeting.choices[0].effects[0].changes.familiarity, 1);
  const known = story.getChapterTwoKavithaNotebookEvent('SATURDAY', 'MORNING', 'nayak-home', [], { familiarity: 1 }, 3);
  assert.ok(known);
  assert.doesNotMatch(known.text, /I’m Kavitha/);
  assert.equal(known.choices[0].effects[0].changes.familiarity, undefined);
  assert.equal(story.getChapterTwoKavithaNotebookEvent('SATURDAY', 'MORNING', 'nayak-home', ['c2-70-complete'], { familiarity: 0 }, 3), null);
});

test('C2-70 is returned by the integrated resolver in Kavitha’s real Saturday-morning window', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = ['ananya','meera','devika','isha-shetty','kabir-shetty','kiran-shetty','deepa-shetty','rohan-nayak','tara-nayak','sandeep-nayak','kavitha-nayak','lakshmi','raghav','nandini','arjun','ajja','ajji'];
  const zero = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const relationships = Object.fromEntries(keys.map(key => [key, { ...zero }]));
  const event = arcs.getCharacterArcEvent('SATURDAY', 'MORNING', 'nayak-home', [], relationships, 3);
  assert.equal(event?.id, 'c2-70-names-in-the-notebook');
  assert.equal(event?.character, 'kavitha-nayak');
  assert.equal(event?.requiresCharacterPresence, true);
});

test('the existing schedule places Kavitha at Nayak home on Saturday morning', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('SATURDAY', 'MORNING', 'nayak-home', [], 19);
  assert.ok(people.some(person => person.id === 'kavitha-nayak' && person.status === 'around'));
});

test('C2-70 missed window and C2-14 callback are attendance-gated', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /c2-70-missed/);
  assert.match(close, /c2-70-complete/);
});


test('C2-73 is a one-time Saturday-evening Nandini call with no course enrolment or player task', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const event = story.getChapterTwoNandiniSampleLessonEvent(19, 2, 'home', []);
  assert.ok(event);
  assert.equal(event.id, 'c2-73-nandini-sample-lesson');
  assert.equal(event.completeFlag, 'c2-73-complete');
  assert.equal(event.choices.length, 1);
  assert.match(event.text, /I tried the sample lesson/);
  assert.match(event.text, /I'm going to compare one more course before I decide/);
  assert.match(event.text, /I'm not going to make it a whole drama/);
  assert.equal(event.choices[0].flag, 'c2-73-nandini-heard');
  assert.equal(story.getChapterTwoNandiniSampleLessonEvent(19, 2, 'nayak-home', []), null);
  assert.equal(story.getChapterTwoNandiniSampleLessonEvent(19, 1, 'home', []), null);
  assert.equal(story.getChapterTwoNandiniSampleLessonEvent(19, 2, 'home', ['c2-73-complete']), null);
  assert.equal(story.getChapterTwoNandiniSampleLessonEvent(19, 2, 'home', ['c2-73-missed']), null);
});

test('C2-73 is exposed by the daily story UI, missed after its evening, and recalled only when attended', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /getChapterTwoNandiniSampleLessonEvent/);
  assert.match(main, /c2-73-missed/);
  assert.match(main, /openPersonalActivity\(chapterTwoNandiniSampleLesson, false\)/);
  assert.match(close, /c2-73-complete/);
});


test('C2-74 requires both existing tea-stall regulars and uses the C2-16 missed-introduction recovery in the correct order', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const present = ['basavaraj-tea-regular', 'shankar-tea-regular'];
  const missed = story.getChapterTwoShankarConversationEvent(15, 0, 'tea', [], present);
  assert.ok(missed);
  assert.equal(missed.id, 'c2-74-the-people-who-wait');
  assert.equal(missed.completeFlag, 'c2-74-complete');
  const shankarIntro = missed.text.indexOf('SHANKAR: This is Basavaraj.');
  const basavarajIntro = missed.text.indexOf('BASAVARAJ: I’m Basavaraj.');
  const greeting = missed.text.indexOf('BASAVARAJ: Come, sit.');
  assert.ok(shankarIntro >= 0 && shankarIntro < basavarajIntro && basavarajIntro < greeting);
  const attended = story.getChapterTwoShankarConversationEvent(15, 0, 'tea', ['c2-16-complete'], present);
  assert.ok(attended);
  assert.doesNotMatch(attended.text, /This is Basavaraj/);
  assert.doesNotMatch(attended.text, /I’m Basavaraj/);
  assert.ok(attended.text.includes('BASAVARAJ: Come, sit.'));
  assert.equal(story.getChapterTwoShankarConversationEvent(15, 0, 'tea', [], ['basavaraj-tea-regular']), null);
  assert.equal(story.getChapterTwoShankarConversationEvent(15, 1, 'tea', [], present), null);
  assert.equal(story.getChapterTwoShankarConversationEvent(15, 0, 'tea', ['c2-74-complete'], present), null);
});

test('C2-74 has Shankar present only for the authored Tuesday 23 June morning window', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('TUESDAY', 'MORNING', 'tea', [], 15);
  assert.ok(people.some(person => person.id === 'basavaraj-tea-regular' && person.status === 'around'));
  assert.ok(people.some(person => person.id === 'shankar-tea-regular' && person.status === 'around'));
  const nextTuesday = world.peopleAt('TUESDAY', 'MORNING', 'tea', [], 22);
  assert.ok(!nextTuesday.some(person => person.id === 'shankar-tea-regular'));
});

test('C2-74 missed window and C2-14 callback are attendance-gated', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /c2-74-missed/);
  assert.match(close, /c2-74-complete/);
});


test('C2-69 follows Tara’s first meeting in the same Wednesday window and leaves the optional rehearsal message available', async () => {
  const youth = await loadModule('src/story/arcs/youth.ts');
  const first = youth.getTaraArcEvent('WEDNESDAY', 'AFTERNOON', 'nayak-home', [], 3);
  assert.equal(first?.id, 'tara-first-meeting');
  assert.equal(first?.advancesTime, false);
  const ordinaryFirst = youth.getTaraArcEvent('THURSDAY', 'AFTERNOON', 'nayak-home', [], 3);
  assert.equal(ordinaryFirst?.advancesTime, undefined);
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const event = story.getChapterTwoTaraFollowThroughEvent('WEDNESDAY', 'AFTERNOON', 'nayak-home', ['met-tara'], 3);
  assert.ok(event);
  assert.equal(event.id, 'c2-69-the-version-the-group-kept');
  assert.equal(event.completeFlag, 'c2-69-complete');
  assert.equal(event.advancesTime, false);
  assert.match(event.text, /We found a third version/);
  assert.match(event.text, /The group did not erase her work/);
  assert.equal(story.getChapterTwoTaraFollowThroughEvent('WEDNESDAY', 'AFTERNOON', 'nayak-home', [], 3), null);
  assert.equal(story.getChapterTwoTaraFollowThroughEvent('WEDNESDAY', 'AFTERNOON', 'nayak-home', ['met-tara', 'c2-69-complete'], 3), null);
});

test('C2-69 is returned after Tara’s first meeting and before her optional rehearsal-message arc', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = ['ananya','meera','devika','isha-shetty','kabir-shetty','kiran-shetty','deepa-shetty','rohan-nayak','tara-nayak','sandeep-nayak','kavitha-nayak','lakshmi','raghav','nandini','arjun','ajja','ajji'];
  const zero = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const relationships = Object.fromEntries(keys.map(key => [key, { ...zero }]));
  const first = arcs.getCharacterArcEvent('WEDNESDAY', 'AFTERNOON', 'nayak-home', [], relationships, 3);
  assert.equal(first?.id, 'tara-first-meeting');
  const known = arcs.getCharacterArcEvent('WEDNESDAY', 'AFTERNOON', 'nayak-home', ['met-tara'], relationships, 3);
  assert.equal(known?.id, 'c2-69-the-version-the-group-kept');
  const after = arcs.getCharacterArcEvent('WEDNESDAY', 'AFTERNOON', 'nayak-home', ['met-tara', 'c2-69-complete'], relationships, 3);
  assert.equal(after?.id, 'c2-tara-rehearsal-message');
});

test('C2-69 missed window and C2-14 callback are attendance-gated', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /c2-69-missed/);
  assert.match(close, /c2-69-complete/);
});




test('C2-76 is Sahana’s first mainline conversation and records existing pharmacy discovery', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const event = story.getChapterTwoSahanaLabelEvent(16, 0, 'pharmacy', [], ['sahana-pharmacist']);
  assert.ok(event);
  assert.equal(event.id, 'c2-76-the-label-in-small-print');
  assert.equal(event.completeFlag, 'c2-76-complete');
  assert.equal(event.choices[0].flag, 'visited-pharmacy');
  assert.match(event.text, /Good morning. I'm Sahana/);
  assert.match(event.text, /does not discuss the customer's reason/);
  assert.match(event.text, /I leave without buying anything/);
  assert.equal(story.getChapterTwoSahanaLabelEvent(16, 0, 'pharmacy', [], []), null);
  assert.equal(story.getChapterTwoSahanaLabelEvent(16, 1, 'pharmacy', [], ['sahana-pharmacist']), null);
  assert.equal(story.getChapterTwoSahanaLabelEvent(16, 0, 'pharmacy', ['c2-76-complete'], ['sahana-pharmacist']), null);
});

test('C2-76 uses Sahana’s existing Wednesday-morning pharmacy schedule and has missed/callback gates', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('WEDNESDAY', 'MORNING', 'pharmacy', [], 16);
  assert.ok(people.some(person => person.id === 'sahana-pharmacist' && person.status === 'around'));
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /c2-76-missed/);
  assert.match(close, /c2-76-complete/);
});

test('C2-77 requires Ananya to be known and naturally present, with the missed-C2-46 callback', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const fallback = story.getChapterTwoAnanyaBridgeFollowThroughEvent(18, 0, 'ananya', ['met-ananya'], ['ananya']);
  assert.ok(fallback);
  assert.equal(fallback.id, 'c2-77-the-bridge-that-stayed-up');
  assert.match(fallback.text, /What have they been building\?/);
  assert.match(fallback.text, /A paper bridge for a school project/);
  const attended = story.getChapterTwoAnanyaBridgeFollowThroughEvent(18, 0, 'ananya', ['met-ananya', 'c2-46-complete'], ['ananya']);
  assert.ok(attended);
  assert.match(attended.text, /whether the paper bridge has survived/);
  assert.doesNotMatch(attended.text, /What have they been building\?/);
  assert.equal(story.getChapterTwoAnanyaBridgeFollowThroughEvent(18, 0, 'ananya', [], ['ananya']), null);
  assert.equal(story.getChapterTwoAnanyaBridgeFollowThroughEvent(18, 0, 'ananya', ['met-ananya'], []), null);
  assert.equal(story.getChapterTwoAnanyaBridgeFollowThroughEvent(18, 1, 'ananya', ['met-ananya'], ['ananya']), null);
});

test('C2-77 matches Ananya’s existing Friday-morning home schedule and has missed/callback gates', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('FRIDAY', 'MORNING', 'ananya', ['met-ananya'], 18);
  assert.ok(people.some(person => person.id === 'ananya' && person.status === 'around'));
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /c2-77-missed/);
  assert.match(close, /c2-77-complete/);
});


test('C2-80 follows the Friday report on the Monday 29 June close-day window', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  assert.equal(story.getChapterTwoKiranReportReplyEvent('MONDAY', 'EVENING', 'shetty-home', ['c2-21-complete'], 3), null);

  const afterReport = story.getChapterTwoKiranReportReplyEvent('MONDAY', 'EVENING', 'shetty-home', ['c2-21-complete'], 4);
  assert.ok(afterReport);
  assert.equal(afterReport.id, 'c2-80-the-reply-to-the-report');
  assert.match(afterReport.text, /I know which photograph he means/);
  assert.doesNotMatch(afterReport.text, /I’m Kiran Shetty/);
  assert.doesNotMatch(JSON.stringify(afterReport.choices[0].effects), /met-kiran-shetty/);

  const afterEarlierKiran = story.getChapterTwoKiranReportReplyEvent('MONDAY', 'EVENING', 'shetty-home', ['c2-kiran-repair-complete'], 4);
  assert.ok(afterEarlierKiran);
  assert.match(afterEarlierKiran.text, /someone had sent a picture of an uneven paving stone/);

  const afterBoundary = story.getChapterTwoKiranReportReplyEvent('MONDAY', 'EVENING', 'shetty-home', ['c2-44-complete'], 4);
  assert.ok(afterBoundary);
  assert.match(afterBoundary.text, /someone had sent a picture of an uneven paving stone/);

  assert.equal(story.getChapterTwoKiranReportReplyEvent('MONDAY', 'EVENING', 'shetty-home', [], 4), null);
  assert.equal(story.getChapterTwoKiranReportReplyEvent('MONDAY', 'EVENING', 'shetty-home', ['c2-21-complete', 'c2-80-complete'], 4), null);
});

test('C2-80 resolves after C2-21 in the final Monday-evening window', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = ['ananya','meera','devika','isha-shetty','kabir-shetty','kiran-shetty','deepa-shetty','rohan-nayak','tara-nayak','sandeep-nayak','kavitha-nayak','lakshmi','raghav','nandini','arjun','ajja','ajji'];
  const zero = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const relationships = Object.fromEntries(keys.map(key => [key, { ...zero }]));
  assert.equal(arcs.getCharacterArcEvent('MONDAY', 'EVENING', 'shetty-home', ['c2-21-complete'], relationships, 4)?.id, 'c2-80-the-reply-to-the-report');
});

test('C2-80 uses Kiran’s existing Monday-evening schedule and final-day missed/callback gates', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('MONDAY', 'EVENING', 'shetty-home', [], 21);
  assert.ok(people.some(person => person.id === 'kiran-shetty' && person.status === 'around'));
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /state\.world\.dayIndex >= 21/);
  assert.match(main, /state\.world\.periodIndex > 2/);
  assert.match(main, /c2-80-missed/);
  assert.match(close, /c2-80-complete/);
  assert.match(close, /c2-80-missed/);
});
test('C2-81 uses Sandeep’s existing busy-at-home schedule and recovers his first meeting without a new flag', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const first = story.getChapterTwoSandeepDeliveryConversationEvent(18, 2, 'nayak-home', [], { familiarity: 0 }, ['sandeep-nayak']);
  assert.ok(first);
  assert.equal(first.id, 'c2-81-the-route-he-wont-rush');
  assert.equal(first.requiresCharacterPresence, false);
  assert.equal(first.advancesTime, false);
  assert.match(first.text, /I’m Sandeep Nayak/);
  assert.doesNotMatch(first.text, /First-meeting recovery|Record the ordinary first-meeting memory/);
  assert.doesNotMatch(JSON.stringify(first.choices[0].effects), /met-sandeep/);
  const known = story.getChapterTwoSandeepDeliveryConversationEvent(18, 2, 'nayak-home', [], { familiarity: 1 }, ['sandeep-nayak']);
  assert.ok(known);
  assert.doesNotMatch(known.text, /I’m Sandeep Nayak/);
  assert.equal(story.getChapterTwoSandeepDeliveryConversationEvent(18, 2, 'nayak-home', [], { familiarity: 0 }, []), null);
  assert.equal(story.getChapterTwoSandeepDeliveryConversationEvent(18, 3, 'nayak-home', [], { familiarity: 0 }, ['sandeep-nayak']), null);
});

test('C2-81 is available when Sandeep is scheduled at Nayak home on Friday evening', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('FRIDAY', 'EVENING', 'nayak-home', [], 18);
  assert.ok(people.some(person => person.id === 'sandeep-nayak' && person.status === 'busy'));
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /c2-81-missed/);
  assert.match(close, /c2-81-complete/);
});

test('C2-83 follows the completed Meera photo-essay introduction and keeps the folder private', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const event = story.getChapterTwoMeeraFolderFollowThroughEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-61-complete', 'c2-meera-photo-essay-complete'], 3);
  assert.ok(event);
  assert.equal(event.id, 'c2-83-the-folder-she-closes');
  assert.equal(event.completeFlag, 'c2-83-complete');
  assert.match(event.text, /I want to keep it private because I still have things I want to notice/);
  assert.match(event.text, /There is no publication plan/);
  assert.equal(story.getChapterTwoMeeraFolderFollowThroughEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera'], 3), null);
  assert.equal(story.getChapterTwoMeeraFolderFollowThroughEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-meera-photo-essay-complete'], 3), null,
    'the later personal-essay follow-through must not appear when C2-61 was missed');
  assert.equal(story.getChapterTwoMeeraFolderFollowThroughEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-61-complete'], 3), null,
    'the existing separate Meera photo-essay event must retain priority until complete');
  assert.equal(story.getChapterTwoMeeraFolderFollowThroughEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-meera-photo-essay-complete', 'c2-83-complete'], 3), null);
});

test('C2-83 resolver lets Meera’s existing photo-essay event retain priority', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const keys = ['ananya','meera','devika','isha-shetty','kabir-shetty','kiran-shetty','deepa-shetty','rohan-nayak','tara-nayak','sandeep-nayak','kavitha-nayak','lakshmi','raghav','nandini','arjun','ajja','ajji'];
  const zero = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const relationships = Object.fromEntries(keys.map(key => [key, { ...zero }]));
  const pending = arcs.getCharacterArcEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-61-complete'], relationships, 3);
  assert.equal(pending?.id, 'c2-meera-photo-essay');
  const missedC261 = arcs.getCharacterArcEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-meera-photo-essay-complete'], relationships, 3);
  assert.notEqual(missedC261?.id, 'c2-83-the-folder-she-closes', 'C2-83 must not appear if the personal C2-61 scene was missed');
  const ready = arcs.getCharacterArcEvent('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera', 'c2-61-complete', 'c2-meera-photo-essay-complete'], relationships, 3);
  assert.equal(ready?.id, 'c2-83-the-folder-she-closes');
});

test('C2-83 uses Meera’s existing Wednesday-evening home schedule and has missed/callback gates', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('WEDNESDAY', 'EVENING', 'meera-home', ['met-meera'], 16);
  assert.ok(people.some(person => person.id === 'meera' && person.status === 'around'));
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /c2-83-missed/);
  assert.match(close, /c2-83-complete/);
});


test('C2-79 preserves the café fallback, known-neighbour gate and existing discovery flags', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const fallback = story.getChapterTwoCafeTableMomentEvent(20, 0, 'cafe', [], ['nikhil-cafe-owner']);
  assert.ok(fallback);
  assert.equal(fallback.id, 'c2-79-a-table-between-errands');
  assert.equal(fallback.completeFlag, 'c2-79-complete');
  assert.equal(fallback.choices[0].flag, 'cafe-talked-to-nikhil');
  assert.deepEqual(fallback.completionFlags, ['visited-cafe']);
  assert.match(fallback.text, /I'm Nikhil. I run the café/);
  assert.doesNotMatch(fallback.text, /\\\\n/);
  assert.doesNotMatch(fallback.text, /First-meeting recovery|Attendance gate|Do not imply he recognises/);
  assert.doesNotMatch(fallback.text, /Ananya comes in|Meera arrives|Devika arrives/);
  assert.match(fallback.text, /The morning has been pleasant/);
  const known = story.getChapterTwoCafeTableMomentEvent(20, 0, 'cafe', ['cafe-talked-to-nikhil'], ['nikhil-cafe-owner']);
  assert.ok(known);
  assert.match(known.text, /NIKHIL: Same table\?/);
  assert.doesNotMatch(known.text, /First-meeting recovery|Attendance gate/);
  assert.doesNotMatch(known.text, /I'm Nikhil/);
  const group = story.getChapterTwoCafeTableMomentEvent(20, 0, 'cafe', ['met-ananya','met-meera','met-devika'], ['nikhil-cafe-owner','ananya','meera','devika']);
  assert.ok(group);
  assert.match(group.text, /Ananya comes in/);
  assert.match(group.text, /Meera arrives/);
  assert.match(group.text, /Devika arrives/);
  assert.match(group.text, /What have they been building\?/);
  const familiarBridge = story.getChapterTwoCafeTableMomentEvent(20, 0, 'cafe', ['met-ananya','met-meera','met-devika','c2-46-complete'], ['nikhil-cafe-owner','ananya','meera','devika']);
  assert.match(familiarBridge.text, /another engineering project/);
  assert.equal(story.getChapterTwoCafeTableMomentEvent(20, 1, 'cafe', [], ['nikhil-cafe-owner']), null);
  assert.equal(story.getChapterTwoCafeTableMomentEvent(20, 0, 'cafe', [], []), null);
});

test('C2-79 completion applies café discovery, Nikhil acquaintance and scene completion without duplicates', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const event = story.getChapterTwoCafeTableMomentEvent(20, 0, 'cafe', [], ['nikhil-cafe-owner']);
  const activities = await loadModule('src/world/personal-activities.ts');
  const flags = ['visited-cafe'];
  activities.applyPersonalActivityCompletionFlags(flags, event, event.choices[0]);
  assert.deepEqual(new Set(flags), new Set(['visited-cafe','cafe-talked-to-nikhil','c2-79-complete']));
});

test('C2-79 matches Nikhil’s existing Sunday-morning café schedule and has missed/callback gates', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('SUNDAY', 'MORNING', 'cafe', [], 20);
  assert.ok(people.some(person => person.id === 'nikhil-cafe-owner' && person.status === 'around'));
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /c2-79-missed/);
  assert.match(close, /c2-79-complete/);
});

test('C2-82 requires both grandparents at home after the evening window and conditionally recalls Lake Lights', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const missedLake = story.getChapterTwoVerandaFamilyPauseEvent(20, 3, 'home', [], ['ajja','ajji']);
  assert.ok(missedLake);
  assert.equal(missedLake.id, 'c2-82-the-evening-that-stays-ordinary');
  assert.equal(missedLake.completeFlag, 'c2-82-complete');
  assert.doesNotMatch(missedLake.text, /crowd thinned|lake evening/);
  assert.doesNotMatch(missedLake.text, /\n{4,}/);
  const attendedLake = story.getChapterTwoVerandaFamilyPauseEvent(20, 3, 'home', ['c2-67-complete'], ['ajja','ajji']);
  assert.match(attendedLake.text, /crowd thinned/);
  assert.match(attendedLake.text, /longer path/);
  assert.doesNotMatch(missedLake.text, /If I missed C2-67|crowd thinned|lake evening/);
  assert.match(missedLake.text, /ordinary lake walk instead/);
  assert.doesNotMatch(missedLake.text, /\\\\n/);
  assert.equal(story.getChapterTwoVerandaFamilyPauseEvent(20, 3, 'home', [], ['ajja']), null);
  assert.equal(story.getChapterTwoVerandaFamilyPauseEvent(20, 2, 'home', [], ['ajja','ajji']), null);
});

test('C2-82 uses the existing Sunday-night home schedule and does not advance the period', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('SUNDAY', 'NIGHT', 'home', [], 20);
  assert.ok(people.some(person => person.id === 'ajja'));
  assert.ok(people.some(person => person.id === 'ajji'));
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /openPersonalActivity\(chapterTwoVerandaFamilyPause, false\)/);
  assert.match(main, /c2-82-missed/);
  assert.match(close, /c2-82-complete/);
});

test('C2-84 final book scene cannot precede the Sunday-night family pause', async () => {
  const final = await loadModule('src/story/chapter-two-final-scene.ts');
  assert.equal(final.getChapterTwoFinalSceneEvent(20, 3, 'home', []), null);
  const event = final.getChapterTwoFinalSceneEvent(20, 3, 'home', ['c2-82-complete']);
  assert.ok(event);
  assert.equal(event.id, 'c2-84-book-on-shelf');
});

test('C2-84 preserves the attended and missed C2-62 book-location paths and full reflective ending', async () => {
  const final = await loadModule('src/story/chapter-two-final-scene.ts');
  const attended = final.getChapterTwoFinalSceneEvent(20, 3, 'home', ['c2-82-complete', 'c2-62-complete']);
  const missed = final.getChapterTwoFinalSceneEvent(20, 3, 'home', ['c2-82-complete']);
  assert.ok(attended);
  assert.ok(missed);
  assert.match(attended.text, /I find it in the drawer where I put it after the family conversation/);
  assert.match(attended.text, /I remember Ajja’s story about how I used to bring the book packed/);
  assert.match(attended.text, /“Good. It was taking up space in the drawer\.”/);
  assert.match(missed.text, /I find it in the bag where I left it after arriving/);
  assert.doesNotMatch(missed.text, /I find it in the drawer where I put it/);
  assert.doesNotMatch(missed.text, /I remember Ajja’s story about how I used to bring the book packed/);
  assert.doesNotMatch(missed.text, /taking up space in the drawer/);
  assert.match(attended.text, /I can be comfortable here without making a decision about the future/);
  assert.match(missed.text, /I can be comfortable here without making a decision about the future/);
  assert.match(attended.text, /For now, the book has a place, and I have a morning/);
  assert.match(missed.text, /For now, the book has a place, and I have a morning/);
});


test('C2-75 is wired as Ajji’s one-time Monday-morning breakfast moment', async () => {
  const story = await loadModule('src/story/chapter-two-late-mainline.ts');
  const event = story.getChapterTwoAjjiKitchenMomentEvent(14, 0, 'home', [], ['ajji']);
  assert.ok(event);
  assert.equal(event.id, 'c2-75-the-spoon-in-the-kitchen');
  assert.equal(event.completeFlag, 'c2-75-complete');
  assert.match(event.text, /AJJI: You're awake early/);
  assert.match(event.text, /You can sit for five minutes without finding a job/);
  assert.equal(story.getChapterTwoAjjiKitchenMomentEvent(14, 0, 'home', ['c2-75-complete'], ['ajji']), null);
  assert.equal(story.getChapterTwoAjjiKitchenMomentEvent(14, 0, 'home', ['c2-75-missed'], ['ajji']), null);
  assert.equal(story.getChapterTwoAjjiKitchenMomentEvent(14, 1, 'home', [], ['ajji']), null);
  assert.equal(story.getChapterTwoAjjiKitchenMomentEvent(14, 0, 'home', [], []), null);

  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('MONDAY', 'MORNING', 'home', [], 14);
  assert.ok(people.some(person => person.id === 'ajji' && person.status === 'around'));

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const close = await readFile(new URL('../src/story/chapter-two-close.ts', import.meta.url), 'utf8');
  assert.match(main, /getChapterTwoAjjiKitchenMomentEvent/);
  assert.match(main, /openPersonalActivity\(chapterTwoAjjiKitchenMoment, false\)/);
  assert.match(main, /c2-75-missed/);
  assert.match(close, /c2-75-complete/);
});
