import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/story/chapter-1.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const { chapterOneStory } = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

const story = chapterOneStory;
const deferredCallbackReserve = await readFile(new URL('../docs/CHAPTER-1-DEFERRED-CALLBACK-RESERVE.md', import.meta.url), 'utf8');
const ids = Object.keys(story);
const playerChoices = (beat) => beat.choices ?? [];
const gateFlags = new Set(Object.values(story).flatMap(beat =>
  (beat.choices ?? []).flatMap(choice => [choice.requiresFlag, choice.requiresNotFlag].filter(Boolean))
));
const addGateFlags = (flags, additions = []) => {
  const next = new Set(flags);
  for (const flag of additions) if (flag && gateFlags.has(flag)) next.add(flag);
  return next;
};
const availablePlayerChoices = (beat, flags) => playerChoices(beat).filter(choice =>
  (!choice.requiresFlag || flags.has(choice.requiresFlag)) &&
  (!choice.requiresNotFlag || !flags.has(choice.requiresNotFlag))
);
const visibleChoiceLabel = (_beat, choice) => choice.label ?? '';

// Only flags that can affect a choice reachable from the current beat belong
// in that beat's memo key. Keeping historical one-shot flags after their last
// use creates equivalent states and makes the route-count audit explode.
const relevantGateFlagsByBeat = new Map();
function getRelevantGateFlags(startId) {
  if (relevantGateFlagsByBeat.has(startId)) return relevantGateFlagsByBeat.get(startId);
  const relevant = new Set();
  const visited = new Set();
  const pending = [startId];
  while (pending.length) {
    const id = pending.pop();
    if (visited.has(id)) continue;
    visited.add(id);
    const beat = story[id];
    if (!beat) continue;
    for (const choice of playerChoices(beat)) {
      if (choice.requiresFlag) relevant.add(choice.requiresFlag);
      if (choice.requiresNotFlag) relevant.add(choice.requiresNotFlag);
      pending.push(choice.next);
    }
    if (beat.next) pending.push(beat.next);
  }
  relevantGateFlagsByBeat.set(startId, relevant);
  return relevant;
}

function routeMemoKey(id, flags) {
  const relevant = getRelevantGateFlags(id);
  return id + '|' + [...flags].filter(flag => relevant.has(flag)).sort().join(',');
}

test('Week One closing narration trusts concrete details instead of explaining the theme', () => {
  assert.doesNotMatch(story['saturday-end'].text, /that is probably why it felt real/i);
  assert.doesNotMatch(story['sunday-end'].text, /it feels like a beginning|this is the beginning/i);
  assert.match(story['saturday-end'].text, /watering rota|steel tumbler|soil/i);
  assert.match(story['sunday-end'].text, /newspaper|rain tree|curtain/i);
  assert.match(story['sunday-end'].text, /Tomorrow the lane will start again, whether I join it or not/i);
  assert.match(story['sunday-end'].text, /There will be more ordinary days here/i);
  assert.doesNotMatch(story['sunday-end'].text, /without waiting for me|I leave tomorrow/i);
});

test('Sunday personal follow-ups deepen all three neighbour routes without leaving the week', () => {
  const routes = [
    ['sunday-ananya-hobby', ['sunday-ananya-routine-detail', 'sunday-ananya-work-detail']],
    ['sunday-meera-private-archive', ['sunday-meera-photo-detail', 'sunday-meera-print-detail']],
    ['sunday-devika-reading', ['sunday-devika-reading-detail', 'sunday-devika-free-day']]
  ];
  for (const [scene, targets] of routes) {
    assert.deepEqual(story[scene].choices.map(choice => choice.next), targets);
    for (const target of targets) {
      assert.equal(story[target].next, 'sunday-evening-followup');
      assert.ok(story[target].text.trim().split(/\s+/).length > 40, target + ' should remain a substantial optional follow-up');
    }
  }
});

test('Each neighbour has a distinct optional Sunday personal follow-up', () => {
  const routes = [
    ['sunday-ananya-personal', 'sunday-ananya-hobby'],
    ['sunday-meera-personal', 'sunday-meera-private-archive'],
    ['sunday-devika-personal', 'sunday-devika-reading']
  ];
  for (const [scene, target] of routes) {
    assert.ok(story[scene].choices.some(choice => choice.next === target));
    assert.equal(story[target].choices.length, 2);
    assert.ok(story[target].choices.every(choice => story[choice.next]));
    assert.ok(story[target].text.length > 250);
  }
});





test('Saturday family dinner attributes both Ajja replies and stays route-neutral', () => {
  const text = story['saturday-evening-home'].text;
  assert.match(text, /Ajji asks whether the rota looks manageable/i);
  assert.match(text, /Nobody promised to do everything, he says/i);
  assert.match(text, /“Adu mukhya\. People should say what they can actually do\.” The best part, he adds/i);
  assert.match(text, /“That is normal\. The gathering was one busy morning\. Most days, everyone is doing their own thing,” Ajja says/i);
  assert.doesNotMatch(text, /Ajja says[^.]+\.\s*Ajja adds/);
});

test('Saturday family reflection stays specific instead of repeating the chapter’s settling-in advice', () => {
  const text = story['saturday-evening-home'].text;
  assert.match(text, /the gathering was one busy morning/i);
  assert.match(text, /most days, everyone is doing their own thing/i);
  assert.doesNotMatch(text, /you don't have to know everyone in one day/i);
});

test('Candy’s Sunday family narration uses his familiar name for Ajji', () => {
  assert.match(story['sunday-family-chat'].text, /I slow my pace so Ajji can catch up beside us/i);
  assert.doesNotMatch(story['sunday-family-chat'].text, /I slow my pace so Saraswathi can catch up/i);
});

test('Sunday callback hub returns without assigning Ajji’s or Ajja’s response to the wrong speaker', () => {
  const followup = story['sunday-evening-followup'];
  assert.equal(followup.speaker, 'Narration');
  assert.equal(followup.choices, story['sunday-evening'].choices);
  assert.match(followup.text, /conversation settles back into the easy quiet of the veranda/i);
  assert.doesNotMatch(followup.text, /Ajja|Ajji|he says|she says/i);
  for (const id of [
    'sunday-relationship-ananya',
    'sunday-relationship-meera',
    'sunday-relationship-devika',
    'sunday-community-callback',
    'sunday-grandfather-memory-callback',
    'sunday-grandmother-memory-callback'
  ]) {
    assert.equal(story[id].next, 'sunday-evening-followup', id + ' should return to the neutral callback hub');
  }
});

test('Sunday callbacks are limited to earned neighbour, community and family memories', () => {
  const expected = [
    ['met-ananya', 'sunday-relationship-ananya'],
    ['met-meera', 'sunday-relationship-meera'],
    ['met-devika', 'sunday-relationship-devika'],
    ['attended-saturday-gathering', 'sunday-community-callback'],
    ['asked-ajjas-house-memory', 'sunday-grandfather-memory-callback'],
    ['asked-ajjis-house-changes', 'sunday-grandmother-memory-callback']
  ];
  for (const [flag, target] of expected) {
    const choice = story['sunday-evening'].choices.find(candidate =>
      candidate.requiresFlag === flag && candidate.next === target
    );
    assert.ok(choice, 'missing earned Sunday callback for ' + flag);
    assert.equal(choice.requiresNotFlag, 'sunday-callback-seen:' + target);
    assert.ok(choice.effects?.some(effect => effect.flag === choice.requiresNotFlag));
    assert.equal(story[target].next, 'sunday-evening-followup');
  }
});

test('Monday family conversations and Friday personal time are fully connected', () => {
  assert.equal(story['arrival-coffee-chat'].next, 'arrival-coffee-question');
  assert.ok(story['arrival-coffee-question'].choices.some(choice => choice.next === 'arrival-grandfather-memory'));
  assert.equal(story['arrival-kitchen'].next, 'arrival-kitchen-offer');
  assert.ok(story['arrival-kitchen-offer'].choices.some(choice => choice.next === 'arrival-grandmother-memory'));
  assert.equal(story['arrival-grandfather-memory'].choices.length, 2);
  assert.equal(story['arrival-grandmother-memory'].choices.length, 2);
  for (const id of ['arrival-grandfather-house', 'arrival-grandfather-family', 'arrival-grandmother-routine', 'arrival-grandmother-help']) {
    assert.equal(story[id].next, 'veranda-evening');
    assert.ok(story[id].text.length > 350);
  }
  assert.equal(story['friday-end'].choices[1].next, 'friday-personal-evening');
  assert.equal(story['friday-personal-evening'].choices.length, 2);
  assert.equal(story['friday-personal-notebook'].next, 'saturday-morning');
  assert.equal(story['friday-personal-veranda'].next, 'saturday-morning');
});

test('Week One gives Ananya, Meera and Devika optional personal scenes', () => {
  const required = [
    'tuesday-ananya-garden-chat', 'tuesday-ananya-work-chat', 'tuesday-ananya-personal-life',
    'wednesday-meera-personal-work', 'wednesday-meera-personal-photo', 'wednesday-meera-path-walk',
    'thursday-devika-boundaries', 'thursday-devika-personal',
    'friday-call-home', 'friday-call-nandini', 'friday-nandini-course', 'friday-nandini-banter', 'friday-call-arjun', 'friday-call-amma', 'friday-amma-her-day', 'friday-amma-room', 'friday-call-appa',
    'saturday-ananya-personal', 'saturday-meera-personal', 'saturday-devika-personal'
  ];
  for (const id of required) assert.ok(story[id], 'missing Week One scene: ' + id);
  for (const id of required) {
    for (const choice of story[id].choices ?? []) assert.ok(story[choice.next], id + ' points to missing scene ' + choice.next);
    if (story[id].next) assert.ok(story[story[id].next], id + ' points to missing next scene ' + story[id].next);
  }
  assert.equal(story['tuesday-ananya-open'].choices.length, 3);
  assert.equal(story['tuesday-ananya-brief'].choices, undefined);
  assert.equal(story['tuesday-ananya-brief'].next, 'tuesday-ananya-open');
  assert.equal(story['friday-call-home'].choices.length, 4);
  assert.equal(story['friday-call-nandini'].choices.length, 2);
  assert.equal(story['friday-call-amma'].choices.length, 2);
  assert.match(story['friday-call-nandini'].text, /video-call icon/);
  assert.match(story['friday-call-amma'].text, /video call/);
  assert.equal(story['saturday-ananya'].choices.length, 2);
  assert.equal(story['saturday-meera'].choices.length, 2);
  assert.equal(story['saturday-devika'].choices.length, 2);
});

test('Ananya week three and four dialogue use real paragraph breaks', async () => {
  const weekThree = await readFile(new URL('../src/story/arcs/ananya/week-03.ts', import.meta.url), 'utf8');
  const weekFour = await readFile(new URL('../src/story/arcs/ananya/week-04.ts', import.meta.url), 'utf8');
  const literalEscapedNewline = String.raw`\\n`;
  assert.equal(weekThree.includes(literalEscapedNewline), false);
  assert.equal(weekFour.includes(literalEscapedNewline), false);
  assert.ok(weekThree.includes('\\n\\n'));
  assert.ok(weekFour.includes('\\n\\n'));
});

test('scene inspection targets stay invisible until pressed and do not use hotspot markers', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.ok(source.includes("className = 'scene-object-target'"));
  assert.ok(source.includes("target.addEventListener('click'"));
  assert.ok(source.includes("trigger.classList.add('is-pressed')"));
  assert.ok(!source.includes('LOOK AROUND'));
  assert.ok(!source.includes('explore-toggle'));
  assert.ok(!source.includes('hotspot-label'));
  assert.ok(styles.includes('.scene-object-target{'));
  assert.ok(styles.includes('.scene-object-target:active,.scene-object-target.is-pressed'));
  assert.ok(!styles.includes('.scene-hotspot{'));
  assert.ok(!styles.includes('@keyframes hotspot-pulse'));
});

test('Meera’s photo essay storyline carries privacy choices into its final outcome', async () => {
  const source = await readFile(new URL('../src/story/arcs/meera.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const arc = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const stats = { familiarity: 2, trust: 1, chemistry: 1, affection: 0, respect: 2 };
  assert.equal(arc.getMeeraArcEvent('WEDNESDAY', 'MORNING', 'green-path', [], stats), null);

  const firstFlags = ['met-meera', 'asked-meera-about-photography', 'meera-client-work-talk', 'saturday-contribution-meera'];
  const first = arc.getMeeraArcEvent('WEDNESDAY', 'MORNING', 'green-path', firstFlags, stats);
  assert.equal(first.id, 'meera-arc-path');
  assert.match(first.text, /client accepted her suggestion/);
  assert.match(first.text, /before-and-after frame/);
  assert.ok(first.choices.every(choice => choice.response.length > 40));

  const secondFlags = [...firstFlags, 'meera-arc-1-complete', 'meera-arc-location-help', 'c2-47-complete'];
  const second = arc.getMeeraArcEvent('TUESDAY', 'EVENING', 'tea', secondFlags, stats);
  assert.equal(second, null, 'the legacy consent prompt is replaced by the scheduled C2-47 mainline scene');

  const thirdFlags = [...secondFlags, 'meera-arc-2-complete', 'meera-arc-privacy-first'];
  const third = arc.getMeeraArcEvent('FRIDAY', 'MORNING', 'green-path', thirdFlags, stats);
  assert.equal(third.id, 'meera-arc-client-pressure');
  assert.match(third.text, /replaced the uncertain portrait/);
  assert.match(third.choices.find(choice => choice.effects.some(effect => effect.flag === 'meera-arc-crossed-boundary')).response, /I would notice/);

  const endingFlags = [...thirdFlags.filter(flag => flag !== 'meera-arc-location-help' && flag !== 'saturday-contribution-meera'), 'meera-arc-3-complete', 'meera-arc-consent-first'];
  const ending = arc.getMeeraArcEvent('THURSDAY', 'EVENING', 'tea', endingFlags, stats);
  assert.equal(ending.id, 'meera-arc-ending');
  assert.equal(ending.ending, 'trusted-friend');
  assert.match(ending.text, /small studio afternoon/);
  const boundary = arc.getMeeraArcEvent('THURSDAY', 'EVENING', 'tea', [...endingFlags, 'meera-arc-crossed-boundary'], { ...stats, respect: 0 });
  assert.equal(boundary.ending, 'cordial-distance');
  assert.equal(arc.getMeeraArcEvent('THURSDAY', 'EVENING', 'tea', [...endingFlags, 'meera-arc-complete'], stats), null);
});

test('Devika’s residents-agreement storyline remembers practical help and respects personal boundaries', async () => {
  const source = await readFile(new URL('../src/story/arcs/devika.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const arc = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const stats = { familiarity: 2, trust: 1, chemistry: 0, affection: 0, respect: 2 };
  assert.equal(arc.getDevikaArcEvent('WEDNESDAY', 'EVENING', 'tea', [], stats), null);

  const firstFlags = ['returned-devika-folder', 'devika-plain-language-talk', 'saturday-contribution-rota'];
  const first = arc.getDevikaArcEvent('WEDNESDAY', 'EVENING', 'tea', firstFlags, stats);
  assert.equal(first.id, 'devika-arc-tea');
  assert.match(first.text, /asked about plain language/);
  assert.match(first.text, /clear copy of the watering rota/);

  const secondFlags = [...firstFlags, 'devika-arc-1-complete', 'devika-arc-organised-questions'];
  const second = arc.getDevikaArcEvent('THURSDAY', 'MORNING', 'market', secondFlags, stats);
  assert.equal(second.id, 'devika-arc-market');
  assert.match(second.text, /residents’ questions/);
  assert.ok(second.choices.some(choice => choice.effects.some(effect => effect.flag === 'devika-arc-respected-autonomy')));

  const thirdFlags = [...secondFlags, 'devika-arc-2-complete', 'devika-arc-respected-autonomy'];
  const third = arc.getDevikaArcEvent('FRIDAY', 'EVENING', 'tea', thirdFlags, stats);
  assert.equal(third.id, 'devika-arc-boundaries');
  assert.match(third.text, /After my divorce/);
  assert.match(third.choices.find(choice => choice.effects.some(effect => effect.flag === 'devika-arc-crossed-boundary')).response, /leave the details there/);

  const endingFlags = [...thirdFlags, 'devika-arc-3-complete', 'devika-arc-practical-support'];
  const ending = arc.getDevikaArcEvent('SUNDAY', 'EVENING', 'tea', endingFlags, stats);
  assert.equal(ending.id, 'devika-arc-ending');
  assert.equal(ending.ending, 'trusted-ally');
  assert.match(ending.text, /noticeboard updated/);
  const boundary = arc.getDevikaArcEvent('SUNDAY', 'EVENING', 'tea', [...endingFlags, 'devika-arc-crossed-boundary'], { ...stats, respect: 0 });
  assert.equal(boundary.ending, 'cordial-distance');

  const neutralFlags = [
    ...thirdFlags.filter(flag => flag !== 'saturday-contribution-rota'),
    'devika-arc-3-complete'
  ];
  const professional = arc.getDevikaArcEvent('SUNDAY', 'EVENING', 'tea', neutralFlags, stats);
  assert.equal(professional.ending, 'professional-respect');
  assert.match(professional.text, /respect the line between helping and deciding/);

  const repaired = arc.getDevikaArcEvent(
    'SUNDAY',
    'EVENING',
    'tea',
    [...neutralFlags, 'devika-arc-crossed-boundary'],
    { ...stats, respect: 3 }
  );
  assert.equal(repaired.ending, 'repaired-boundary');
  assert.match(repaired.text, /did not keep asking/);
});

test('shared character arc selector prioritises Ananya, then Meera, then Devika', async () => {
  const source = await readFile(new URL('../src/story/arcs/index.ts', import.meta.url), 'utf8');
  assert.match(source, /return getAnanyaArcEvent\(day, period, locationId, flags, relationships\.ananya, week\)/);
  assert.match(source, /\?\? getMeeraArcEvent\(day, period, locationId, flags, relationships\.meera, week\)/);
  assert.match(source, /\?\? getDevikaArcEvent\(day, period, locationId, flags, relationships\.devika, week\)/);
});

test('Ananya’s strained final outcome does not offer an intimate invitation', async () => {
  const sharedSource = await readFile(new URL('../src/story/arcs/ananya/shared.ts', import.meta.url), 'utf8');
  const sharedJavascript = ts.transpileModule(sharedSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const sharedUrl = 'data:text/javascript;base64,' + Buffer.from(sharedJavascript).toString('base64');
  const source = await readFile(new URL('../src/story/arcs/ananya/week-05.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText.replace("from './shared';", "from '" + sharedUrl + "';");
  const arc = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const event = arc.getAnanyaWeekFive({
    day: 'SATURDAY',
    period: 'MORNING',
    locationId: 'square',
    week: 5,
    flags: ['ananya-ch1-w4-tea-complete', 'ananya-ch1-w5-garden-complete', 'ananya-ch1-pressed-romance'],
    stats: { familiarity: 1, trust: 0, chemistry: 0, affection: 0, respect: 0 }
  });
  assert.equal(event.ending, 'careful-distance');
  assert.equal(event.choices.length, 2);
  assert.ok(event.choices.every(choice => !/tea|meet again|another day/i.test(choice.label)));
  assert.ok(event.choices.every(choice => choice.effects.some(effect => (effect.changes?.respect ?? 0) > 0)));
});

test('Ananya’s modular Chapter One opens from existing Chapter One memories', async () => {
  const source = await readFile(new URL('../src/story/arcs/ananya.ts', import.meta.url), 'utf8');
  const weekTwo = await readFile(new URL('../src/story/arcs/ananya/week-02.ts', import.meta.url), 'utf8');
  const weekThree = await readFile(new URL('../src/story/arcs/ananya/week-03.ts', import.meta.url), 'utf8');
  assert.match(source, /getAnanyaWeekTwo/);
  assert.match(source, /getAnanyaWeekThree/);
  assert.match(source, /getAnanyaWeekFour/);
  assert.match(source, /getAnanyaWeekFive/);
  assert.match(weekTwo, /ananya-work-talk/);
  assert.match(weekTwo, /saturday-contribution-listened/);
  assert.match(weekTwo, /Tuesday, before the heat/);
  assert.match(weekThree, /The rain finds the weak point/);
  assert.match(weekThree, /ananya-ch1-w2-listened/);
});

test('Candy can spend personal time on the computer, games, cooking, walks and family calls', async () => {
  const source = await readFile(new URL('../src/world/personal-activities.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const personal = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const ids = ['computer-time', 'gaming-time', 'cook-something', 'family-call', 'walk-lane', 'green-walk', 'lake-walk'];
  for (const id of ids) {
    const event = personal.getPersonalActivityEvent(id);
    assert.ok(event, 'missing personal activity ' + id);
    assert.ok(event.text.length > 100, id + ' should have a complete scene');
    assert.ok(event.choices.length >= 2, id + ' should offer meaningful options');
    assert.ok(event.choices.every(choice => choice.response.length > 35 && choice.flag));
  }
  const calls = personal.getPersonalActivityEvent('family-call');
  assert.deepEqual(calls.choices.map(choice => choice.flag), [
    'personal-call-lakshmi', 'personal-call-raghav', 'personal-call-nandini', 'personal-call-arjun'
  ]);
  assert.match(calls.choices[0].response, /Ajji/);
  assert.match(calls.choices[2].response, /lake/);
});

test('personal activities are available only at sensible places and times', async () => {
  const source = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  const placesJavascript = ts.transpileModule(placesSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
  const linkedSource = source
    .replace("import type { LocationId } from '../story/types';", '')
    .replace("from './places'", "from '" + placesUrl + "'");
  const javascript = ts.transpileModule(linkedSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const world = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const afternoonHome = world.activitiesAt('home', 'AFTERNOON', []);
  assert.ok(afternoonHome.some(activity => activity.id === 'computer-time'));
  assert.ok(afternoonHome.some(activity => activity.id === 'cook-something'));
  assert.ok(!afternoonHome.some(activity => activity.id === 'gaming-time'));
  const eveningHome = world.activitiesAt('home', 'EVENING', []);
  assert.ok(eveningHome.some(activity => activity.id === 'gaming-time'));
  assert.ok(eveningHome.some(activity => activity.id === 'family-call'));
  assert.ok(world.activitiesAt('home', 'MORNING', []).every(activity => !['computer-time', 'gaming-time', 'family-call'].includes(activity.id)));
  assert.ok(world.activitiesAt('green-path', 'MORNING', []).some(activity => activity.id === 'green-walk'));
});

test('personal activity choices save their result and advance the daily clock', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getPersonalActivityEvent\(activity\.id\)/);
  assert.match(main, /openPersonalActivity\(personalEvent\)/);
  assert.match(main, /id="personal-activity-modal"/);
  assert.ok(main.includes('applyPersonalActivityCompletionFlags(state.flags, event, choice)'));
  assert.match(main, /state\.history\.push\(choice\.response\)/);
  assert.match(main, /state\.world = advanceWorldTime\(state\.world\)/);
});

test('daily life engine cycles through four periods and rolls into a new week', async () => {
  const source = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  const placesJavascript = ts.transpileModule(placesSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
  const linkedSource = source
    .replace("import type { LocationId } from '../story/types';", '')
    .replace("from './places'", "from '" + placesUrl + "'");
  const javascript = ts.transpileModule(linkedSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const world = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  let state = { ...world.DEFAULT_WORLD_STATE };
  assert.equal(world.currentWorldDay(state), 'MONDAY');
  assert.equal(world.currentWorldPeriod(state), 'MORNING');
  for (const expected of ['AFTERNOON', 'EVENING', 'NIGHT']) {
    state = world.advanceWorldTime(state);
    assert.equal(world.currentWorldPeriod(state), expected);
  }
  state = world.advanceWorldTime(state);
  assert.equal(world.currentWorldDay(state), 'TUESDAY');
  assert.equal(world.currentWorldPeriod(state), 'MORNING');
  state = { ...state, dayIndex: 6, week: 1, periodIndex: 3 };
  state = world.advanceWorldTime(state);
  assert.equal(world.currentWorldDay(state), 'MONDAY');
  assert.equal(state.week, 2);
});

test('daily activities depend on the selected place and current time period', async () => {
  const source = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  const placesJavascript = ts.transpileModule(placesSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
  const linkedSource = source
    .replace("import type { LocationId } from '../story/types';", '')
    .replace("from './places'", "from '" + placesUrl + "'");
  const javascript = ts.transpileModule(linkedSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const world = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const morningHome = world.activitiesAt('home', 'MORNING', []);
  assert.ok(morningHome.some(activity => activity.id === 'veranda-morning'));
  assert.ok(morningHome.some(activity => activity.id === 'help-house'));
  assert.deepEqual(world.activitiesAt('market', 'NIGHT', []), []);
  assert.deepEqual(world.activitiesAt('ananya', 'MORNING', []), []);
  assert.ok(world.activitiesAt('ananya', 'MORNING', ['met-ananya']).some(activity => activity.id === 'ananya-garden'));
  const state = { ...world.DEFAULT_WORLD_STATE };
  const performed = world.performDailyActivity(state, 'veranda-morning', []);
  assert.equal(performed?.activity.id, 'veranda-morning');
  assert.equal(world.currentWorldPeriod(performed.state), 'AFTERNOON');
  assert.equal(world.performDailyActivity(state, 'tea-break', []), null);
});

test('Character story moments appear only at scheduled locations and persist their consequences', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getCharacterArcEvent\(day, period, state\.world\.locationId, arcFlags, state\.relationships, state\.world\.week\)/);
  assert.match(main, /const arcCandidate = getCharacterArcEvent/);
  assert.match(main, /id="character-arc-modal"/);
  assert.match(main, /applyChoiceEffects\(state, choice\.effects\)/);
  assert.match(main, /event\.speaker \+ ': ' \+ choice\.response/);
  assert.match(main, /continueButton\.textContent = 'CONTINUE'/);
  assert.ok(main.includes('applyPersonalActivityCompletionFlags(state.flags, event, choice)'));
  assert.match(main, /state\.world = advanceWorldTime\(state\.world\)/);
  assert.match(main, /You chose: ' \+ choice\.label/);
});

test('daily life is unlocked at the first-week ending and resumes from its saved clock', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="daily-life-screen"/);
  assert.match(main, /id="start-free-roam"/);
  assert.match(main, /id="explore-button"[^>]*hidden/);
  assert.match(main, /version: 12/);
  assert.match(main, /mode: 'story' \| 'free-roam'/);
  assert.match(main, /world: restoredWorld/);
  assert.match(main, /if \(state\.beatId !== 'sunday-end'\) return/);
  assert.match(main, /if \(!state\.world\.started\)/);
  assert.match(main, /state\.mode === 'free-roam'\) \{\s*showDailyLife\(\)/);
  assert.match(main, /state\.world = advanceWorldTime\(state\.world\)/);
  assert.match(main, /peopleAt\(day, period, state\.world\.locationId, state\.flags, state\.world\.dayIndex\)/);
  assert.match(main, /if \(!\$\('#dialogue-wrap'\)\.hidden \|\| !\$\('#daily-life-screen'\)\.hidden\) \{/);
  assert.match(main, /if \(isTyping\) finishDialogueText\(\)/);
  assert.match(main, /\$\('#daily-life-screen'\)\.hidden = true/);
});

test('weekly NPC schedules change by day and period and respect story unlock flags', async () => {
  const source = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  const placesJavascript = ts.transpileModule(placesSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
  const linkedSource = source
    .replace("import type { LocationId } from '../story/types';", '')
    .replace("from './places'", "from '" + placesUrl + "'");
  const javascript = ts.transpileModule(linkedSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const world = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const mondayMorning = world.allScheduledPeople('MONDAY', 'MORNING', []);
  assert.ok(mondayMorning.some(person => person.id === 'ajja' && person.locationId === 'home'));
  assert.ok(mondayMorning.some(person => person.id === 'ajji' && person.locationId === 'home'));
  assert.ok(!mondayMorning.some(person => ['ananya', 'devika'].includes(person.id)));
  assert.ok(mondayMorning.some(person => person.id === 'meera' && person.locationId === 'green-path'),
    'Meera must be present for her first-meeting recovery even before met-meera is set');
  const ananya = world.peopleAt('TUESDAY', 'MORNING', 'ananya', ['met-ananya']);
  assert.equal(ananya.length, 1);
  assert.equal(ananya[0].name, 'Ananya Rao');
  assert.deepEqual(world.peopleAt('TUESDAY', 'MORNING', 'ananya', []), []);
  const night = world.allScheduledPeople('MONDAY', 'NIGHT', []);
  assert.deepEqual(night.map(person => person.id), ['ajja', 'ajji']);
  const meera = world.peopleAt('THURSDAY', 'EVENING', 'tea', ['met-meera']);
  assert.equal(meera[0].id, 'meera');
  const devikaTeaRecovery = world.peopleAt('WEDNESDAY', 'EVENING', 'tea', []);
  assert.ok(devikaTeaRecovery.some(person => person.id === 'devika'));
  const devikaBreak = world.peopleAt('THURSDAY', 'MORNING', 'market', ['met-devika']);
  const devikaAtMarket = devikaBreak.find(person => person.id === 'devika');
  assert.ok(devikaAtMarket);
  assert.equal(devikaAtMarket.status, 'around');
  assert.equal(world.peopleAt('THURSDAY', 'MORNING', 'market', ['returned-devika-folder']).some(person => person.id === 'devika'), false);
  const devikaHome = world.peopleAt('TUESDAY', 'EVENING', 'devika-home', ['met-devika']);
  assert.ok(devikaHome.some(person => person.id === 'devika'));
  assert.deepEqual(world.peopleAt('TUESDAY', 'EVENING', 'devika-home', []), []);
  const devika = world.peopleAt('SATURDAY', 'MORNING', 'square', ['met-devika']);
  assert.equal(devika[0].id, 'devika');
  assert.deepEqual(world.peopleAt('SATURDAY', 'MORNING', 'square', []), []);
});


test('new games begin with one prologue motivation choice and converge on the existing arrival scene', () => {
  assert.equal(story.prologue.next, 'prologue-motivation');
  const prompt = story['prologue-motivation'];
  assert.equal(prompt.choices.length, 3);
  const expected = [
    ['prologue-motivation-grandparents', 'stay-motivation-grandparents'],
    ['prologue-motivation-neighbourhood', 'stay-motivation-neighbourhood'],
    ['prologue-motivation-rhythm', 'stay-motivation-rhythm']
  ];
  for (const [target, flag] of expected) {
    const choice = prompt.choices.find(candidate => candidate.next === target);
    assert.ok(choice, 'missing motivation route ' + target);
    assert.deepEqual(choice.effects, [{ flag }]);
    assert.equal(story[target].next, 'prologue-departure');
    assert.ok(story[target].text.length > 120);
  }
  assert.equal(story['prologue-departure'].next, 'arrival');
  assert.equal(story.arrival.day, 'MONDAY');
  assert.equal(story.arrival.period, 'AFTERNOON');
});

test('fresh story state enters the prologue while the existing arrival cutscene remains attached to town arrival', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /beatId: 'prologue'/);
  assert.match(main, /state\.beatId !== 'arrival'.*arrival-cutscene-seen/s);
});

test('every story beat has the required content', () => {
  assert.ok(ids.includes('prologue'), 'the opening beat must be named prologue');
  assert.ok(ids.includes('arrival'), 'the town-arrival beat must remain named arrival');
  for (const [id, beat] of Object.entries(story)) {
    assert.ok(beat.speaker?.trim(), id + ' is missing a speaker');
    assert.ok(beat.text?.trim(), id + ' is missing dialogue or narration');
    assert.ok(beat.background, id + ' is missing a background');
  }
});

test('Monday coffee-first choice includes coffee before the guest-room unpacking route', () => {
  assert.equal(story['coffee-first'].next, 'arrival-coffee-first');
  const coffee = story['arrival-coffee-first'];
  assert.equal(coffee.speaker, 'Narration');
  assert.equal(coffee.day, 'MONDAY');
  assert.equal(coffee.period, 'AFTERNOON');
  assert.equal(coffee.next, 'arrival-unpack');
  assert.match(coffee.text, /pours a small cup/i);
  assert.match(coffee.text, /finish the cup/i);
});

test('Monday guest-room preview does not move the bag twice', () => {
  assert.match(story['settle-room'].text, /quick look at the guest room before bringing my bag up/i);
  assert.doesNotMatch(story['settle-room'].text, /leave my bag in the guest room/i);
  assert.match(story['arrival-unpack'].text, /carry my bag upstairs and leave it beside the wardrobe/i);
});

test('Ajji’s first greeting reply uses clear Romanised Kannada', () => {
  assert.match(story['warm-reply'].text, /nimmannu nodi tumba khushi aytu/i);
  assert.doesNotMatch(story['warm-reply'].text, /nimmanna nodiddu/i);
});

test('all next and choice destinations exist', () => {
  for (const [id, beat] of Object.entries(story)) {
    if (beat.next) assert.ok(story[beat.next], id + ' points to missing next beat ' + beat.next);
    for (const choice of beat.choices ?? []) {
      assert.ok(story[choice.next], id + ' has a choice pointing to missing beat ' + choice.next);
    }
  }
});

test('Meera’s first photography conversation offers distinct work, artistic and boundary-respecting branches', () => {
  const followup = story['wednesday-meera-photo-followup'];
  const expected = [
    { next: 'wednesday-meera-client-work', stat: 'familiarity', flag: 'meera-client-work-talk' },
    { next: 'wednesday-meera-photo-eye', stat: 'chemistry' },
    { next: 'wednesday-meera-give-space', stat: 'respect' }
  ];
  assert.equal(followup.choices.length, 3);
  for (const route of expected) {
    const choice = followup.choices.find(candidate => candidate.next === route.next);
    assert.ok(choice, 'missing Meera conversation route: ' + route.next);
    if (route.next === 'wednesday-meera-give-space') {
      assert.equal(story[route.next].next, 'wednesday-meera-close');
    } else if (route.next === 'wednesday-meera-client-work') {
      assert.equal(story[route.next].choices.length, 2);
      for (const branch of story[route.next].choices) assert.ok(story[branch.next]);
    } else {
      assert.equal(story[route.next].choices.length, 3);
      for (const branch of story[route.next].choices) assert.ok(story[branch.next]);
    }
    assert.ok(story[route.next].text.length > 350, route.next + ' should be a substantive scene');
    assert.equal(choice.effects?.[0]?.character, 'meera');
    assert.equal(choice.effects?.[0]?.changes?.[route.stat], 1);
    if (route.flag) assert.equal(choice.effects?.[0]?.flag, route.flag);
  }
  assert.match(story['wednesday-meera-client-work'].text, /client|brief/i);
  assert.match(story['wednesday-meera-photo-eye'].text, /ordinary|photograph/i);
  assert.match(story['wednesday-meera-give-space'].text, /deadline/i);
});

test('Devika’s first work conversation explores professional judgement and respects her deadline', () => {
  const work = story['thursday-devika-work'];
  const expected = [
    { next: 'thursday-devika-plain-language', stat: 'familiarity', phrase: /plain language|ordinary word/i },
    { next: 'thursday-devika-client-pressure', stat: 'respect', phrase: /responsibility|risk/i },
    { next: 'thursday-devika-deadline', stat: 'respect', phrase: /deadline|lunch/i }
  ];
  assert.equal(work.choices.length, 4);
  expected.push({ next: 'thursday-devika-boundaries', stat: 'familiarity', phrase: /boundary|work/i });
  for (const route of expected) {
    const choice = work.choices.find(candidate => candidate.next === route.next);
    assert.ok(choice, 'missing Devika conversation route: ' + route.next);
    assert.equal(choice.effects?.[0]?.character, 'devika');
    assert.equal(choice.effects?.[0]?.changes?.[route.stat], 1);
    if (route.next === 'thursday-devika-boundaries') {
      assert.equal(story[route.next].choices.length, 2);
      assert.ok(story[route.next].choices.every(option => story[option.next]));
    } else {
      assert.equal(story[route.next].next, 'thursday-devika-close');
    }
    assert.ok(story[route.next].text.length > 300, route.next + ' should be a substantive scene');
    assert.match(story[route.next].text, route.phrase);
  }
  assert.match(story['thursday-devika-client-pressure'].text, /Whether they use it is up to them/i);
  assert.match(story['thursday-devika-deadline'].text, /without a promise/i);
});

test('every authored beat can be reached from the opening through a visible, flag-valid route', () => {
  const visitedStates = new Set();
  const reachableBeats = new Set();
  const pending = [{ id: 'prologue', flags: [] }];
  while (pending.length) {
    const current = pending.pop();
    const beat = story[current.id];
    const flags = addGateFlags(current.flags, beat.enterFlags ?? []);
    const key = current.id + '|' + [...flags].sort().join(',');
    if (visitedStates.has(key)) continue;
    visitedStates.add(key);
    reachableBeats.add(current.id);
    const choices = availablePlayerChoices(beat, flags);
    if (choices.length) {
      for (const choice of choices) {
        const nextFlags = addGateFlags(flags, (choice.effects ?? []).map(effect => effect.flag));
        pending.push({ id: choice.next, flags: [...nextFlags] });
      }
    } else if (beat.next) {
      pending.push({ id: beat.next, flags: [...flags] });
    }
  }
  assert.deepEqual([...ids].filter(id => !reachableBeats.has(id)), [], 'unreachable story beats were found');
});

test('every story flag gate has an authored setter', () => {
  const setters = new Set(Object.values(story).flatMap(beat => [
    ...(beat.enterFlags ?? []),
    ...(beat.choices ?? []).flatMap(choice => (choice.effects ?? []).map(effect => effect.flag).filter(Boolean))
  ]));
  for (const flag of gateFlags) assert.ok(setters.has(flag), 'story gate has no authored setter: ' + flag);
});

test('all player-visible, flag-valid story routes terminate without a repeated state', () => {
  const active = new Set();
  const completed = new Set();
  function visit(id, incomingFlags = new Set()) {
    const beat = story[id];
    const flags = addGateFlags(incomingFlags, beat.enterFlags ?? []);
    const relevantFlags = getRelevantGateFlags(id);
    const key = id + '|' + [...flags].filter(flag => relevantFlags.has(flag)).sort().join(',');
    if (completed.has(key)) return;
    assert.ok(!active.has(key), 'unexpected story loop detected at ' + id);
    active.add(key);
    const choices = availablePlayerChoices(beat, flags);
    const destinations = choices.length
      ? choices.map(choice => ({
          id: choice.next,
          flags: addGateFlags(flags, (choice.effects ?? []).map(effect => effect.flag))
        }))
      : beat.next ? [{ id: beat.next, flags }] : [];
    if (destinations.length === 0) assert.equal(id, 'sunday-end', 'unexpected terminal beat: ' + id);
    for (const destination of destinations) visit(destination.id, destination.flags);
    active.delete(key);
    completed.add(key);
  }
  visit('prologue');
  assert.ok([...completed].some(key => key.startsWith('sunday-end|')));
  for (const id of ['sunday-evening', 'sunday-evening-followup', 'sunday-close-people', 'sunday-close-quiet', 'sunday-close-town']) {
    assert.ok([...completed].some(key => key.startsWith(id + '|')), id + ' should remain reachable on a closing route');
  }
});

test('relationship effects contain finite, bounded changes', () => {
  for (const [id, beat] of Object.entries(story)) {
    for (const choice of beat.choices ?? []) {
      for (const effect of choice.effects ?? []) {
        if (effect.character) {
          assert.ok(['ananya', 'meera', 'devika', 'lakshmi', 'raghav', 'nandini', 'arjun'].includes(effect.character), id + ' has an unknown character effect');
        } else {
          assert.ok(effect.flag && !effect.changes && !effect.memory, id + ' has an invalid global story effect');
        }
        for (const value of Object.values(effect.changes ?? {})) {
          assert.ok(Number.isFinite(value) && value >= -10 && value <= 10, id + ' has an invalid relationship change');
        }
      }
    }
  }
});


test('character presentation metadata uses supported visual states and valid story beats', async () => {
  const source = await readFile(new URL('../src/story/presentation.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const { characterPresentations } = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const expressions = ['neutral', 'warm', 'amused', 'focused', 'thoughtful', 'concerned'];
  const poses = ['standing', 'seated', 'working', 'holding-camera', 'leaning'];
  for (const [id, presentation] of Object.entries(characterPresentations)) {
    assert.ok(story[id], 'presentation references missing beat ' + id);
    assert.ok(['Ananya', 'Meera', 'Devika', 'Saraswathi', 'Srinivasa', 'Shopkeeper', 'Tea-stall owner'].includes(story[id].speaker), id + ' assigns a portrait to a non-character beat');
    if (presentation.expression) assert.ok(expressions.includes(presentation.expression), id + ' has an unsupported expression');
    if (presentation.pose) assert.ok(poses.includes(presentation.pose), id + ' has an unsupported pose');
  }
});


test('Kannada-English code-switching appears naturally throughout character dialogue', () => {
  const dialogue = Object.values(story).filter(beat => beat.speaker !== 'Narration');
  const romanised = dialogue.filter(beat => /\b(?:howdu|ayyo|gottu|sari|maga|banni|baa|illi|illa|nimma|nanna|tumba|kelasa|maatu|beda|andre|yaake|hege|chennagide|svalpa|beku|aaytu|oppikondu|baradiddare|ulidavarige|tondare|sanje|nemmadi|coffee|bella|saasive)\b/i.test(beat.text));
  const mixed = romanised.filter(beat => /[A-Za-z]/.test(beat.text));
  assert.ok(romanised.length >= 35, 'the first week should retain frequent Romanised Kannada dialogue');
  assert.ok(mixed.length >= 20, 'English-Romanised Kannada code-switching should be a regular voice');
});


test('scene interactions reference real beats and have valid, unique hotspot data', async () => {
  const source = await readFile(new URL('../src/story/interactions.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const { sceneInteractions } = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const keys = Object.keys(sceneInteractions);
  assert.ok(keys.length >= 15, 'exploration should appear across a broad range of locations');
  let count = 0;
  const unique = new Set();
  for (const [beatId, interactions] of Object.entries(sceneInteractions)) {
    assert.ok(story[beatId], 'interactions reference missing beat ' + beatId);
    assert.ok(Array.isArray(interactions) && interactions.length > 0, beatId + ' has no interaction list');
    for (const item of interactions) {
      count++;
      assert.ok(item.id && item.label && item.title && item.detail, beatId + ' contains incomplete interaction copy');
      assert.ok(item.detail.length >= 60, beatId + '/' + item.id + ' needs a meaningful observation');
      assert.ok(Number.isFinite(item.x) && item.x >= 5 && item.x <= 95, beatId + '/' + item.id + ' has invalid horizontal placement');
      assert.ok(Number.isFinite(item.y) && item.y >= 10 && item.y <= 60, beatId + '/' + item.id + ' overlaps the lower dialogue area');
      const identity = beatId + ':' + item.id;
      assert.ok(!unique.has(identity), 'duplicate interaction ' + identity);
      unique.add(identity);
    }
  }
  assert.ok(count >= 30, 'the first week should offer a substantial set of optional observations');
});

test('save system migrates previous versions and older slots to version twelve', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(source, /neighbours-remaster-save-v7/);
  assert.match(source, /neighbours-remaster-save-v6/);
  assert.match(source, /neighbours-remaster-save-v5/);
  assert.match(source, /neighbours-remaster-save-v4/);
  assert.match(source, /neighbours-remaster-save-v3/);
  assert.match(source, /neighbours-remaster-save-v2/);
  assert.match(source, /neighbours-remaster-slot-v12-/);
  assert.match(source, /neighbours-remaster-slot-v9-/);
  assert.match(source, /neighbours-remaster-slot-v8-/);
  assert.match(source, /PREVIOUS_SLOT_KEY_PREFIXES/);
  assert.match(source, /copyForwardSaveSlots\(localStorage, slotIds, SLOT_KEY_PREFIX, PREVIOUS_SLOT_KEY_PREFIXES\)/);
  assert.match(source, /const SLOT_COUNT = 5/);
  assert.match(source, /for \(const key of LEGACY_SAVE_KEYS\)/);
  assert.match(source, /version: 12/);
  assert.match(source, /readMessages: Array\.isArray\(candidate\.readMessages\)/);
  assert.match(source, /readBeats: Array\.isArray\(candidate\.readBeats\)/);
  assert.match(source, /journal: Array\.isArray\(candidate\.journal\)/);
  assert.match(source, /savedAt:/);
});


test('the in-game calendar follows the story and free-roam dates', async () => {
  const source = await readFile(new URL('../src/world/calendar.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const calendar = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const weekOne = calendar.getWorldDate({ dayIndex: 0, week: 1, periodIndex: 0, locationId: 'home', started: false });
  const weekTwo = calendar.getWorldDate({ dayIndex: 7, week: 2, periodIndex: 0, locationId: 'home', started: true });
  assert.equal(calendar.formatWorldDate(weekOne), 'Monday, 8 June 2026');
  assert.equal(calendar.formatWorldDate(weekTwo), 'Monday, 15 June 2026');
  assert.deepEqual(calendar.getWeatherForDate(weekTwo), calendar.getWeatherForDate(new Date(2026, 5, 15)));
  assert.ok(calendar.getWeatherForDate(weekTwo).temperature >= 26);
  assert.ok(calendar.getWeatherForDate(weekTwo).temperature <= 34);
  assert.equal(calendar.getFestivalsForDate(new Date(2026, 5, 20))[0].id, 'monsoon-market');
  assert.equal(calendar.getFestivalsForDate(new Date(2026, 5, 21))[0].id, 'lake-lights');
  assert.equal(calendar.getUpcomingFestivals(weekTwo, 2)[0].festival.id, 'monsoon-market');
  assert.ok(calendar.TOWN_FESTIVALS.some(festival => festival.id === 'rajyotsava'));
  assert.ok(calendar.TOWN_FESTIVALS.some(festival => festival.id === 'kambala-weekend'));
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /dayIndex: 7, week: 2, started: true/);
});

test('festival activities have choices and year-specific completion flags', async () => {
  const source = await readFile(new URL('../src/world/calendar.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const calendar = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const festival = calendar.TOWN_FESTIVALS.find(item => item.id === 'rajyotsava');
  const event = calendar.getFestivalActivityEvent(festival, 2026);
  assert.equal(event.completeFlag, 'festival-rajyotsava-2026-visited');
  assert.match(event.title, /Karnataka Rajyotsava/);
  assert.ok(event.choices.length >= 3);
  assert.ok(event.choices.every(choice => choice.response.length > 35 && choice.flag.startsWith('festival-rajyotsava-')));
});

test('weather and festival banners are wired into daily life and the calendar', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getWeatherForDate\(currentDate\)/);
  assert.match(main, /getFestivalsForDate\(currentDate\)/);
  assert.match(main, /getFestivalActivityEvent\(festival, currentDate\.getFullYear\(\)\)/);
  assert.match(main, /id="daily-weather-card"/);
  assert.match(main, /id="daily-festival-banner"/);
  assert.match(main, /id="calendar-modal"/);
  assert.match(main, /id="calendar-grid"/);
  assert.match(main, /id="calendar-upcoming"/);
});

test('journal entries persist story choices, people, personal activities and festivals', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /journal: JournalEntry\[\]/);
  assert.match(main, /function recordJournalEntry\(/);
  assert.match(main, /function renderJournal\(\): void/);
  assert.match(main, /recordJournalEntry\('story'/);
  assert.match(main, /recordJournalEntry\('people'/);
  assert.match(main, /recordJournalEntry\('activity'/);
  assert.match(main, /recordJournalEntry\(event\.category \?\? \(event\.completeFlag \? 'festival' : 'personal'\)/);
  assert.ok(main.includes('applyPersonalActivityCompletionFlags(state.flags, event, choice)'));
  assert.match(main, /id="journal-modal"/);
  assert.match(main, /id="journal-filter"/);
  assert.match(main, /id="journal-entry-list"/);
  assert.match(main, /state\.journal\.push\(entry\)/);
  assert.match(main, /state\.journal\.some\(entry => entry\.id === sourceId\)/);
  assert.match(main, /'story:' \+ state\.beatId/);
});

test('five save slots can load, copy current progress and require confirmation before overwriting', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /const SLOT_COUNT = 5/);
  assert.match(main, /function openSaveSlots\(mode: SaveSlotMode\)/);
  assert.match(main, /function saveToSlot\(id: string\)/);
  assert.match(main, /function loadSlot\(id: string\)/);
  assert.match(main, /function startNewGameInSlot\(id: string\)/);
  assert.match(main, /CONFIRM OVERWRITE/);
  assert.match(main, /CONFIRM SAVE HERE/);
  assert.match(main, /writeSaveSlot\(\s*localStorage,\s*slotStorageKey\(activeSlotId\),\s*ACTIVE_SLOT_KEY,\s*activeSlotId,/);
  assert.match(main, /id="save-slots-modal"/);
  assert.match(main, /id="save-slot-list"/);
  assert.match(main, /id="save-slots-button"/);
  assert.match(main, /id="menu-save-slots-button"/);
});

test('autosave writes the active slot after choices, activities and completed dialogue', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /writeSaveSlot\([\s\S]*JSON\.stringify\(state\)/);
  assert.match(main, /function finishDialogueText\(\): void/);
  assert.match(main, /save\(true\)/);
  assert.match(main, /state\.savedAt = Date\.now\(\)/);
  assert.match(main, /AUTOSAVE ON · ' \+ activeSlotId\.toUpperCase\(\)/);
});

test('text speed and skip-already-read settings persist independently of save slots', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="text-speed"/);
  assert.match(main, /id="skip-read-text"/);
  assert.match(main, /const SETTINGS_KEY = 'neighbours-remaster-settings-v1'/);
  assert.match(main, /function loadUserSettings\(\): void/);
  assert.match(main, /function saveUserSettings\(\): void/);
  assert.match(main, /const delays: Record<TextSpeed, number> = \{ slow: 34, normal: 16, fast: 5, instant: 0 \}/);
  assert.match(main, /skipReadText && state\.readBeats\.includes\(beatId\)/);
  assert.match(main, /if \(alreadyRead\)/);
  assert.match(main, /autoSkipTimer = window\.setTimeout/);
  assert.match(main, /if \(beat\.next && getAvailableChoices\(beat\.choices, state\)\.length === 0\)/);
  assert.match(main, /\$\('#next-button'\)\.textContent = isTyping \? 'SKIP TEXT/);
  assert.match(main, /state\.readBeats\.push\(state\.beatId\)/);
});


test('Thursday and Friday optional conversations preserve believable neighbour boundaries', () => {
  assert.ok(story['thursday-devika-work'], 'Devika should have an optional work conversation');
  assert.deepEqual(story['thursday-devika-work'].choices.map(choice => choice.next), [
    'thursday-devika-plain-language',
    'thursday-devika-client-pressure',
    'thursday-devika-deadline',
    'thursday-devika-boundaries'
  ]);
  assert.ok(story['thursday-devika-boundaries'].choices.length === 2);
  assert.deepEqual(story['friday-end'].choices.map(choice => choice.next), [
    'friday-call-home',
    'friday-personal-evening'
  ]);
  for (const branch of ['thursday-devika-plain-language', 'thursday-devika-client-pressure', 'thursday-devika-deadline']) {
    assert.equal(story[branch].next, 'thursday-devika-close');
  }
  assert.ok(story['friday-garden-ananya'], 'the Friday garden route should include a brief independent neighbour beat');
  assert.ok(story['friday-garden-ananya'].choices?.some(choice => choice.next === 'friday-ananya-work'));
  assert.equal(story['friday-ananya-work'].next, 'friday-noticeboard');
});

test('Tuesday Ananya design follow-up answers the question before moving to personal time', () => {
  const choice = story['tuesday-ananya-work-chat'].choices.find(option =>
    option.next === 'tuesday-ananya-personal-life'
  );
  assert.match(choice.label, /thought about rooms that way/i);
  assert.match(choice.effects?.[0]?.memory ?? '', /thinking behind her work/i);
  assert.match(story['tuesday-ananya-personal-life'].text, /Not always\. I used to think a room was finished when it looked right/i);
});

test('Tuesday ordered tea is visibly served before the regulars conversation', () => {
  const order = story['tuesday-tea'].choices.find(choice => /ondu chaha/i.test(choice.label));
  assert.equal(order?.next, 'tuesday-regulars');
  assert.match(story['tuesday-regulars'].text, /owner sets my tea down/i);
});

test('Tuesday Ananya introduction answers her name question in both reply options', () => {
  const introduction = story['tuesday-ananya'];
  assert.match(introduction.text, /I’m Ananya/i);
  assert.doesNotMatch(story['tuesday-ananya-open'].text, /I’m Ananya/i, 'Ananya should not introduce herself twice in the same exchange');
  assert.match(introduction.text, /ninna hesaru/i);
  assert.equal(introduction.choices.length, 2);
  assert.match(introduction.choices[0].label, /\bCandy\b/i, 'Ananya should hear Candy’s name before using it');
  assert.match(introduction.choices[1].label, /your name and that you remember her/i);
  assert.equal(introduction.choices[1].next, 'tuesday-ananya-brief');
  assert.match(story['tuesday-ananya-brief'].text, /You remember me from before/i);
  assert.equal(story['tuesday-ananya-brief'].next, 'tuesday-ananya-open');
  assert.match(story['tuesday-ananya-open'].text, /I have a few minutes before school pickup/i);
  assert.deepEqual(introduction.choices.map(choice => choice.effects.find(effect => effect.character === 'ananya').changes.familiarity), [1, 2]);
  assert.ok(introduction.choices.every(choice => choice.effects.some(effect => effect.flag === 'met-ananya')));
});

test('Friday Ananya work conversation keeps its continuity flag without a separate Sunday menu', () => {
  const conversation = story['friday-garden-ananya'];
  assert.ok(conversation.choices?.some(choice =>
    choice.next === 'friday-ananya-work' &&
    choice.effects?.some(effect => effect.flag === 'ananya-work-talk')
  ), 'the optional work conversation should record its own continuity flag');
  assert.equal(story['friday-ananya-work'].next, 'friday-noticeboard');
  assert.ok(!story['sunday-evening'].choices.some(choice =>
    choice.requiresFlag === 'ananya-work-talk' || choice.next === 'sunday-ananya-work-callback'
  ), 'detailed work callbacks are deferred rather than added as another veranda prompt');
  assert.equal(story['sunday-ananya-work-callback'], undefined);
});

test('Saturday contains a shared ensemble sequence with distinct neighbour voices', () => {
  assert.equal(story['saturday-team'].next, 'saturday-team-ananya');
  for (const id of [
    'saturday-team-ananya',
    'saturday-team-meera',
    'saturday-team-devika',
    'saturday-team-rota',
    'saturday-team-tools',
    'saturday-chat',
    'saturday-chat-meera',
    'saturday-chat-devika'
  ]) {
    assert.equal(story[id].speaker, 'Narration', id + ' contains multiple neighbours speaking');
    assert.match(story[id].text, /\bI\b/, id + ' should retain Candy’s first-person viewpoint');
  }
  assert.match(story['saturday-team-ananya'].text, /roots will sit in water/i);
  assert.match(story['saturday-team-ananya'].text, /light was good ten minutes ago/i);
  assert.match(story['saturday-team-meera'].text, /permission to share faces/i);
  assert.match(story['saturday-team-devika'].text, /Neeru haakoke belaku bekilla/i);
  assert.match(story['saturday-chat-meera'].text, /Avugalige schedule kodabeku ansutte/i);
  assert.match(story['saturday-chat-devika'].text, /Please don’t say Monday yet/i);
  assert.equal(story['saturday-team-choice'].choices.length, 4);
  for (const choice of story['saturday-team-choice'].choices.slice(0, 3)) {
    assert.equal(story[choice.next].next, 'saturday-tea', choice.label + ' should rejoin the gathering');
  }
  assert.equal(story['saturday-team-choice'].choices[3].next, 'saturday-team-maintenance');
  assert.equal(story['saturday-team-maintenance'].choices.length, 3);
  for (const choice of story['saturday-team-maintenance'].choices) {
    assert.equal(story[choice.next].next, 'saturday-tea');
  }
  assert.equal(story['saturday-chat'].next, 'saturday-chat-meera');
  assert.equal(story['saturday-chat-meera'].next, 'saturday-chat-devika');
  assert.equal(story['saturday-chat-devika'].next, 'saturday-end');
  assert.ok(story['saturday-home'].choices?.length, 'declining the event should open a complete home route');
  assert.equal(story['saturday-home'].choices.every(choice => story[choice.next].next === 'saturday-home-later'), true);
});

test('Sunday family and solo outings offer distinct lake scenes before converging', () => {
  assert.equal(story['sunday-family'].next, 'sunday-family-chat');
  assert.deepEqual(story['sunday-family-chat'].choices.map(choice => choice.next), [
    'sunday-family-changes',
    'sunday-family-tea',
    'sunday-family-listen'
  ]);
  assert.equal(story['sunday-solo'].next, 'sunday-solo-stop');
  assert.deepEqual(story['sunday-solo-stop'].choices.map(choice => choice.next), [
    'sunday-solo-reeds',
    'sunday-solo-walkers',
    'sunday-solo-quiet'
  ]);

  const lakeRoutes = [
    'sunday-family-changes',
    'sunday-family-tea',
    'sunday-family-listen',
    'sunday-solo-reeds',
    'sunday-solo-walkers',
    'sunday-solo-quiet'
  ];
  for (const id of lakeRoutes) {
    assert.equal(story[id].next, 'sunday-lakeside', id + ' should converge at the lake');
    assert.ok(story[id].text.length > 350, id + ' should be a substantive optional scene');
  }

  const home = story['sunday-home'];
  assert.deepEqual(home.choices.slice(0, 3).map(choice => choice.next), [
    'sunday-home-kitchen',
    'sunday-home-radio',
    'sunday-home-rest'
  ]);
  assert.deepEqual(home.choices.slice(3).map(choice => choice.next), [
    'sunday-neighbour-walk',
    'sunday-family-video-call'
  ]);
  for (const id of ['sunday-home-kitchen', 'sunday-home-radio', 'sunday-home-rest']) {
    assert.equal(story[id].next, 'sunday-home-call-choice');
    assert.equal(story[id].choices, undefined);
  }
  assert.deepEqual(story['sunday-home-call-choice'].choices.map(choice => choice.next), ['sunday-family-video-call', 'sunday-evening']);
  assert.equal(story['sunday-home-call-choice'].choices[0].effects.length, 4);
});


test('Sunday callback hub uses earned context without contribution-specific prompt overload', () => {
  const callbacks = story['sunday-evening'].choices.filter(choice => choice.requiresNotFlag);
  assert.equal(callbacks.length, 6);
  assert.ok(!callbacks.some(choice => choice.requiresFlag?.startsWith('saturday-contribution-')));
  const community = callbacks.find(choice => choice.next === 'sunday-community-callback');
  assert.equal(community?.requiresFlag, 'attended-saturday-gathering');
  assert.equal(story['sunday-community-callback'].next, 'sunday-evening-followup');
  for (const flag of [
    'saturday-contribution-ananya',
    'saturday-contribution-meera',
    'saturday-contribution-devika',
    'saturday-contribution-rota',
    'saturday-contribution-listened',
    'saturday-contribution-tools'
  ]) {
    assert.ok(!callbacks.some(choice => choice.requiresFlag === flag),
      flag + ' should remain recorded for later interactions without creating another Sunday prompt');
  }
});


test('progression engine applies effects, clamps stats, deduplicates memories and flags', async () => {
  const source = await readFile(new URL('../src/story/progression.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  const { applyChoiceEffects } = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const stats = () => ({ familiarity: 9, trust: 0, chemistry: 0, affection: 0, respect: 0 });
  const state = { relationships: { ananya: stats(), meera: stats(), devika: stats() }, memories: { ananya: [], meera: [], devika: [] }, flags: [] };
  const effects = [
    { character: 'ananya', changes: { familiarity: 4, trust: 2 }, memory: 'Shared the garden task', flag: 'garden-helped' },
    { character: 'ananya', changes: { familiarity: -20 }, memory: 'Shared the garden task', flag: 'garden-helped' }
  ];
  applyChoiceEffects(state, effects);
  assert.equal(state.relationships.ananya.familiarity, 0);
  assert.equal(state.relationships.ananya.trust, 2);
  assert.deepEqual(state.memories.ananya, ['Shared the garden task']);
  assert.deepEqual(state.flags, ['garden-helped']);
});

test('progression engine preserves flag context but never hides choices behind relationship thresholds', async () => {
  const source = await readFile(new URL('../src/story/progression.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  const { getAvailableChoices } = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const stats = (familiarity) => ({ familiarity, trust: 0, chemistry: 0, affection: 0, respect: 0 });
  const state = { relationships: { ananya: stats(2), meera: stats(1), devika: stats(0) }, memories: { ananya: [], meera: [], devika: [] }, flags: ['helped-meera'] };
  const choices = [
    { label: 'Always available', next: 'a' },
    { label: 'Flag route', next: 'b', requiresFlag: 'helped-meera' },
    { label: 'Missing flag', next: 'c', requiresFlag: 'unknown' },
    { label: 'Ananya conversation', next: 'd', requiresRelationship: { character: 'ananya', stat: 'familiarity', minimum: 2 } },
    { label: 'Meera conversation', next: 'e', requiresRelationship: { character: 'meera', stat: 'familiarity', minimum: 2 } },
    { label: 'Unseen callback', next: 'f', requiresNotFlag: 'callback-seen' },
    { label: 'Consumed callback', next: 'g', requiresNotFlag: 'helped-meera' }
  ];
  assert.deepEqual(getAvailableChoices(choices, state).map(choice => choice.next), ['a', 'b', 'd', 'e', 'f']);
});

test('Chapter One relationship conversations are not stat-gated', async () => {
  const types = await readFile(new URL('../src/story/types.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(types, /requiresRelationship/);
  const renderer = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(renderer, /getAvailableChoices\(beat\.choices, state\)/);
  const choices = story['sunday-evening'].choices;
  const relationshipScenes = choices.filter(choice => [
    'sunday-relationship-ananya', 'sunday-relationship-meera', 'sunday-relationship-devika'
  ].includes(choice.next));
  assert.deepEqual(relationshipScenes.map(choice => choice.next), [
    'sunday-relationship-ananya', 'sunday-relationship-meera', 'sunday-relationship-devika'
  ]);
  assert.ok(relationshipScenes.every(choice => choice.requiresFlag?.startsWith('met-')),
    'neighbour callbacks require a meeting, not a relationship score');
  for (const choice of relationshipScenes) {
    assert.equal(story[choice.next].next, 'sunday-evening-followup');
  }
  assert.ok(choices.some(option => !option.requiresFlag), 'a general route must remain available');
});
test('renderer delegates conditional choice availability to the tested progression engine', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(source, /getAvailableChoices\(beat\.choices, state\)/);
  assert.match(source, /availableChoices\.length > 0/);
});


test('the quiet Saturday route offers three complete, distinct domestic alternatives', () => {
  const home = story['saturday-home'];
  assert.equal(home.choices.length, 3);
  const destinations = home.choices.map(choice => choice.next);
  assert.deepEqual(destinations, [
    'saturday-home-kitchen',
    'saturday-home-tools',
    'saturday-home-quiet'
  ]);
  for (const destination of destinations) {
    assert.equal(story[destination].next, 'saturday-home-later');
  }
  assert.equal(story['saturday-home-later'].choices.length, 3);
  for (const choice of story['saturday-home-later'].choices) {
    assert.equal(story[choice.next].next, 'saturday-home-end');
  }
  assert.match(story['saturday-home-kitchen'].text, /ಅಡುಗೆಮನೆ|curry leaves/);
  assert.match(story['saturday-home-tools'].text, /tools|ಉಪಕರಣ|borrow/i);
  assert.match(story['saturday-home-quiet'].text, /book|veranda/i);
});


test('gameplay navigation uses original Neighbours icon artwork without an external icon library', async () => {
  const [main, icons] = await Promise.all([
    readFile(new URL('../src/main.ts', import.meta.url), 'utf8'),
    readFile(new URL('../src/ui/game-icons.ts', import.meta.url), 'utf8')
  ]);
  assert.match(main, /import \{ gameIcon \} from '\.\/ui\/game-icons'/);
  assert.doesNotMatch(main, /data-lucide|from 'lucide'|createIcons\(/);
  for (const icon of ['map', 'phone', 'menu', 'continue', 'save', 'slots', 'sunrise', 'house', 'calendar', 'journal', 'bag', 'history', 'people', 'settings', 'return']) {
    assert.ok(icons.includes(icon + ':'), 'missing original icon artwork: ' + icon);
  }
  assert.match(icons, /class="game-icon"/);
  assert.match(icons, /class="accent"/);
});

test('title and in-game menus expose functional navigation without replacing the story state', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  for (const id of ['start-button', 'continue-button', 'save-slots-button', 'title-settings-button', 'credits-button', 'menu-button', 'resume-button', 'menu-save-button', 'menu-save-slots-button', 'menu-calendar-button', 'menu-journal-button', 'menu-settings-button', 'return-title-button']) {
    assert.ok(source.includes('id="'+id+'"') || source.includes("id='"+id+"'"), 'missing menu control: ' + id);
  }
  assert.match(source, /save\(true\);\s*\$\('#menu-modal'\)\.hidden = true;\s*\$\('#dialogue-wrap'\)\.hidden = true;/);
  assert.match(source, /if \(!\$\('#dialogue-wrap'\)\.hidden \|\| !\$\('#daily-life-screen'\)\.hidden\) \{/);
  assert.match(source, /if \(isTyping\) finishDialogueText\(\)/);
});


test('town map uses the shared grounded location registry and maps the active story background', async () => {
  const [source, registry] = await Promise.all([
    readFile(new URL('../src/main.ts', import.meta.url), 'utf8'),
    readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8')
  ]);
  for (const place of ['Grandparents’ home', 'Ravi Stores', 'The tea stall', 'Ananya’s home', 'The green walking path', 'Town square', 'Morning market', 'The lakeside']) {
    assert.ok(registry.includes(place), 'missing map location: ' + place);
  }
  assert.match(source, /import \{ getTownLocationDescription, townLocations \} from '\.\/world\/places'/);
  assert.match(source, /function currentLocationId\(\): string/);
  assert.match(source, /townLocations\.find\(location => location\.backgrounds\.includes\(beat\.background\)\)/);
  assert.match(source, /id="map-button"/);
  assert.match(source, /id="town-map-modal"/);
  assert.match(source, /renderTownMap\(\)/);
  assert.match(source, /map-location-description/);
  assert.ok(source.includes('Neighbour homes can be visited when a resident is home and free'));
});


test('Ravi Stores is an enterable, browsable location with gated access and persistent discoveries', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(source, /id="store-modal"/);
  assert.match(source, /id="visit-location-button"/);
  assert.match(source, /selected\.id !== 'provision'/);
  assert.match(source, /state\.beatId === 'tuesday-shop' \|\| state\.history\.some\(line => line\.startsWith\('Shopkeeper:'\)\)/);
  for (const item of ['parle-g', 'good-day', 'mixture', 'soap', 'tea-powder', 'notebook', 'talk-ravi']) {
    assert.ok(source.includes('data-store-action="' + item + '"'), 'missing shop interaction: ' + item);
    assert.ok(source.includes("'" + item + "'"), 'missing detail copy for ' + item);
  }
  assert.match(source, /store-inspected:' \+ action/);
  assert.match(source, /state\.history\.push\('Ravi Stores — '/);
  assert.match(source, /aria-live="polite"/);
});


test('approved neighbour portraits are wired into dialogue and the people journal', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.ok(source.includes("../art-bible/characters/" + key + ".png"), key + ' portrait asset path is missing');
    assert.ok(source.includes(key + ": new URL('../art-bible/characters/" + key + ".png', import.meta.url).href"), key + ' portrait must use a bundled local asset URL');
  }
  assert.match(source, /id="character-portrait"/);
  assert.match(source, /portraitImage\.src = portraitAssets\[activePerson\.key\]/);
  assert.match(source, /className = 'person-portrait'/);
  assert.match(source, /portrait\.src = portraitPath/);
  assert.match(source, /\$<HTMLButtonElement>\('#visit-location-button'\)/);
});


test('portrait motion profiles are character-specific and wired into the dialogue renderer', async () => {
  const source = await readFile(new URL('../src/animation/portrait-motion.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const { portraitMotionProfiles } = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  assert.deepEqual(Object.keys(portraitMotionProfiles).sort(), ['ananya', 'devika', 'meera']);
  for (const [name, profile] of Object.entries(portraitMotionProfiles)) {
    for (const key of ['eyeLeft', 'eyeRight', 'eyeTop', 'eyeWidth', 'eyeHeight', 'mouthLeft', 'mouthTop', 'mouthWidth', 'mouthHeight']) {
      assert.ok(Number.isFinite(profile[key]), name + ' has an invalid ' + key + ' anchor');
      assert.ok(profile[key] > 0 && profile[key] < 100, name + ' has an out-of-frame ' + key + ' anchor');
    }
    assert.match(profile.skinTone, /^#[0-9a-f]{6}$/i);
  }
  const renderer = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(renderer, /applyPortraitMotion\(portraitFrame, activePerson\.key\)/);
  assert.match(renderer, /startNaturalBlink\(portraitFrame\)/);
  assert.match(renderer, /availableChoices\.length > 0 \? 'listening' : 'speaking'/);
  assert.match(renderer, /portrait-eyelid-left/);
  const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(styles, /portrait-placeholder\.is-blinking \.portrait-eyelid/);
  assert.match(styles, /character\[data-state="speaking"\] \.portrait-mouth/);
  assert.match(styles, /prefers-reduced-motion:reduce/);
});


test('story beats can override shared background mapping with an explicit town location', async () => {
  const types = await readFile(new URL('../src/story/types.ts', import.meta.url), 'utf8');
  assert.match(types, /export type LocationId = .*'lake'/);
  assert.match(types, /locationId\?: LocationId/);
  for (const id of ['sunday-family', 'sunday-solo', 'sunday-lakeside']) {
    assert.equal(story[id].locationId, 'lake', id + ' should identify the lakeside rather than the green walking path');
  }
  const renderer = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(renderer, /if \(beat\.locationId\) return beat\.locationId/);
  assert.match(renderer, /townLocations\.find\(location => location\.backgrounds\.includes\(beat\.background\)\)/);
});


test('deferred callback prose is preserved outside the Chapter One player route', () => {
  const deferred = [
    'saturday-meera-callback',
    'saturday-devika-callback',
    'saturday-ananya-callback',
    'saturday-tea-stall-callback',
    'sunday-ananya-work-callback',
    'sunday-rota-devika',
    'sunday-listened-ananya',
    'sunday-tools-meera',
    'sunday-callback-ananya',
    'sunday-callback-meera',
    'sunday-callback-devika',
    'sunday-ananya-routine-callback',
    'sunday-ananya-design-callback',
    'sunday-meera-photo-callback',
    'sunday-meera-walk-callback',
    'sunday-devika-boundary-callback'
  ];
  for (const id of deferred) {
    assert.ok(deferredCallbackReserve.includes('`' + id + '`'), id + ' should be preserved for later interactions or the People journal');
    assert.equal(story[id], undefined, id + ' must not remain as an unreachable runtime scene');
  }
});

test('Saturday task selector contains only the three actual contribution tasks', () => {
  const choices = story['saturday-task-choice'].choices;
  assert.deepEqual(choices.map(choice => choice.next), [
    'saturday-ananya',
    'saturday-meera',
    'saturday-devika'
  ]);
  const expected = [
    ['saturday-ananya', 'saturday-contribution-ananya', 'ananya'],
    ['saturday-meera', 'saturday-contribution-meera', 'meera'],
    ['saturday-devika', 'saturday-contribution-devika', 'devika']
  ];
  for (const [scene, flag, character] of expected) {
    const choice = choices.find(candidate => candidate.next === scene);
    assert.ok(choice?.effects?.some(effect => effect.flag === flag), scene + ' must record its contribution');
    assert.ok(choice.effects.some(effect => effect.character === character && effect.memory), scene + ' must preserve its character memory');
  }
  assert.ok(story['saturday-arrival'].enterFlags.includes('attended-saturday-gathering'));
  for (const flag of ['met-ananya', 'met-meera', 'met-devika']) {
    assert.ok(story['saturday-arrival'].enterFlags.includes(flag), flag + ' must be recorded at the shared Saturday introduction');
  }
  assert.match(story['saturday-arrival'].text, /Ananya notices me.*Meera lifts one hand.*Devika passes me the sign-up sheet/s);
  assert.ok(!(story['saturday-home'].enterFlags ?? []).includes('attended-saturday-gathering'));
  for (const deferred of [
    'saturday-meera-callback',
    'saturday-devika-callback',
    'saturday-ananya-callback',
    'saturday-tea-stall-callback'
  ]) assert.equal(story[deferred], undefined, deferred + ' belongs in the deferred callback reserve');
});

test('Tuesday tea-stall visit remains recorded without creating another Sunday prompt', () => {
  const visited = Object.values(story).some(beat =>
    beat.enterFlags?.includes('visited-tea-stall') || (beat.choices ?? []).some(choice =>
      (choice.effects ?? []).some(effect => effect.flag === 'visited-tea-stall')
    )
  );
  assert.ok(visited, 'the Tuesday tea-stall visit should remain recorded');
  assert.ok(!story['sunday-evening'].choices.some(choice =>
    choice.requiresFlag === 'visited-tea-stall' || choice.next === 'saturday-tea-stall-callback'
  ));
  assert.doesNotMatch(story['sunday-community-callback'].text, /tea-stall/i);
  assert.ok(deferredCallbackReserve.includes('`saturday-tea-stall-callback`'),
    'the detailed tea-stall follow-up remains available for later interactions or the People journal');
});

test('Friday plans are remembered and acknowledged when Saturday morning begins', async () => {
  const progressionSource = await readFile(new URL('../src/story/progression.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(progressionSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText.replace("import type { CharacterKey, Choice, ChoiceEffect, RelationshipStats } from './types';", '');
  const progression = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const scenarios = [
    { decision: 'friday-prepare', flag: 'saturday-plan-accepted', callback: 'saturday-arrival-accepted', acknowledgement: /You said yesterday that you might come, so I kept the spare gloves/i },
    { decision: 'friday-undecided', flag: 'saturday-plan-undecided', callback: 'saturday-arrival-undecided', acknowledgement: /I tell her I feel like going now/i },
    { decision: 'friday-decline', flag: 'saturday-plan-declined', callback: 'saturday-arrival-reconsidered', acknowledgement: /I thought I would rather get out of the house after all/i }
  ];
  for (const scenario of scenarios) {
    const choice = story['friday-home'].choices.find(candidate => candidate.next === scenario.decision);
    assert.ok(choice, 'missing Friday decision ' + scenario.decision);
    const state = { flags: [] };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(scenario.flag), 'Friday decision should be saved as a story flag');
    const available = progression.getAvailableChoices(story['saturday-morning'].choices, state);
    const callbacks = available.filter(candidate => candidate.next.startsWith('saturday-arrival-'));
    assert.deepEqual(callbacks.map(candidate => candidate.next), [scenario.callback]);
    assert.equal(story[scenario.callback].next, 'saturday-arrival');
    assert.match(story[scenario.callback].text, scenario.acknowledgement, scenario.callback + ' should acknowledge the earlier decision');
  }
  const noDecision = progression.getAvailableChoices(story['saturday-morning'].choices, { flags: [] });
  assert.equal(noDecision.filter(candidate => candidate.next.startsWith('saturday-arrival-')).length, 0);
});

test('economy purchases validate funds, update inventory and preserve a transaction ledger', async () => {
  const source = await readFile(new URL('../src/story/economy.ts', import.meta.url), 'utf8');
  const interactionSource = await readFile(new URL('../src/world/interactions.ts', import.meta.url), 'utf8');
  const interactionJavascript = ts.transpileModule(interactionSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const interactionUrl = 'data:text/javascript;base64,' + Buffer.from(interactionJavascript).toString('base64');
  const marketSource = await readFile(new URL('../src/world/market.ts', import.meta.url), 'utf8');
  const pharmacySource = await readFile(new URL('../src/world/pharmacy.ts', import.meta.url), 'utf8');
  const marketJavascript = ts.transpileModule(marketSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const pharmacyJavascript = ts.transpileModule(pharmacySource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const marketUrl = 'data:text/javascript;base64,' + Buffer.from(marketJavascript).toString('base64');
  const pharmacyUrl = 'data:text/javascript;base64,' + Buffer.from(pharmacyJavascript).toString('base64');
  const linkedSource = source
    .replace("import type { EconomyState, StoreItem } from './types';", '')
    .replace("from '../world/interactions'", "from '" + interactionUrl + "'")
    .replace("from '../world/market'", "from '" + marketUrl + "'")
    .replace("from '../world/pharmacy'", "from '" + pharmacyUrl + "'");
  const javascript = ts.transpileModule(linkedSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const economy = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  let state = economy.createEconomyState(100);
  const purchase = economy.purchaseStoreItem(state, 'parle-g', 2);
  assert.equal(purchase.ok, true);
  state = purchase.state;
  assert.equal(state.wallet, 80);
  assert.equal(state.inventory['parle-g'], 2);
  assert.equal(state.transactions.length, 1);
  assert.equal(state.transactions[0].amount, -20);
  assert.equal(state.transactions[0].balanceAfter, 80);

  const tooExpensive = economy.purchaseStoreItem(state, 'tea-powder', 2);
  assert.equal(tooExpensive.ok, false);
  assert.equal(tooExpensive.reason, 'insufficient-funds');
  assert.equal(tooExpensive.state, state);
  assert.equal(state.wallet, 80);

  assert.equal(economy.purchaseStoreItem(state, 'unknown', 1).reason, 'unknown-item');
  assert.equal(economy.purchaseStoreItem(state, 'soap', 0).reason, 'invalid-quantity');
  const tea = economy.recordExpense(state, 15, 'Ginger tea at the tea stall');
  assert.equal(tea.ok, true);
  state = tea.state;
  assert.equal(state.wallet, 65);
  assert.equal(state.inventory['parle-g'], 2);
  assert.equal(state.transactions.at(-1).amount, -15);
  assert.equal(state.transactions.at(-1).balanceAfter, 65);
  assert.equal(economy.recordExpense(state, 100, 'Large order').reason, 'insufficient-funds');
  assert.equal(economy.recordExpense(state, 0, 'Invalid order').reason, 'invalid-amount');
  state = economy.recordIncome(state, 50, 'Neighbourhood errand');
  assert.equal(state.wallet, 115);
  assert.equal(state.transactions.at(-1).amount, 50);

  const restored = economy.normalizeEconomyState(state);
  assert.deepEqual(restored, state);
  assert.equal(economy.normalizeEconomyState({ wallet: -500, inventory: { 'fake-item': 900, soap: -1 } }).wallet, 0);
  assert.deepEqual(economy.normalizeEconomyState({ wallet: 10, inventory: { 'fake-item': 900 } }).inventory, {});
});


test('Ravi Stores connects the tested economy to purchases, wallet, inventory and version-nine saves', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /purchaseStoreItem\(state\.economy, selectedStoreItem\)/);
  assert.match(main, /purchaseMarketBasket\(state\.economy, state\.flags, state\.world\.dayIndex, pricePeriod, basketLines\)/);
  assert.match(main, /recordExpense\(state\.economy, product\.price, product\.name \+ ' at Sahana Pharmacy', \{ itemId: product\.id \}\)/);
  assert.match(main, /state\.economy = purchase\.state/);
  assert.match(main, /state\.economy = result\.state/);
  assert.match(main, /renderStoreEconomy\(\)/);
  assert.match(main, /store-wallet/);
  assert.match(main, /store-inventory/);
  assert.match(main, /version: 12/);
  assert.match(main, /normalizeEconomyState\(candidate\.economy\)/);
  assert.match(main, /neighbours-remaster-save-v5/);
  assert.match(main, /store-buy-button/);
});


test('player bag exposes saved inventory, wallet and newest-first transaction history', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="inventory-button" class="menu-action">INVENTORY/);
  assert.match(main, /id="inventory-modal"/);
  assert.match(main, /function renderInventory\(\): void/);
  assert.match(main, /state\.economy\.wallet\.toLocaleString\('en-IN'\)/);
  assert.match(main, /Object\.entries\(state\.economy\.inventory\)/);
  assert.match(main, /\[\.\.\.state\.economy\.transactions\]\.reverse\(\)/);
  assert.match(main, /transaction\.balanceAfter\.toLocaleString\('en-IN'\)/);
  assert.match(main, /\$\('#inventory-button'\)\.addEventListener\('click'/);
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(css, /\.inventory-balance/);
  assert.match(css, /\.inventory-transaction/);
});


test('phone messages and contacts unlock from authored story encounters and persist read state', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const storySource = await readFile(new URL('../src/story/chapter-1.ts', import.meta.url), 'utf8');
  assert.match(source, /id="phone-button" type="button" aria-label="Open phone"/);
  assert.match(source, /id="phone-modal"/);
  assert.match(source, /function unlockedPhoneMessages\(\)/);
  assert.match(source, /flag: 'met-ananya'/);
  assert.match(source, /requiresFlag: 'asked-meera-about-photography'/);
  assert.match(source, /requiresFlag: 'returned-devika-folder'/);
  assert.match(source, /state\.readMessages = \[\.\.\.new Set/);
  assert.match(source, /updatePhoneBadge\(\)/);
  assert.match(source, /function renderPhone\(\): void/);
  assert.match(source, /contact\.flag/);
  assert.match(storySource, /I can add you to the lane WhatsApp group if you want/);
  assert.doesNotMatch(storySource, /enterFlags: \["joined-lane-group"\]/);
  assert.match(source, /requiresFlag: 'joined-lane-group'/);
  const invite = chapterOneStory['tuesday-ananya-task'];
  assert.equal(invite.choices.length, 2);
  assert.ok(invite.choices[0].effects.some(effect => effect.flag === 'joined-lane-group'));
  assert.ok(!invite.choices[1].effects?.some(effect => effect.flag === 'joined-lane-group'));
  assert.equal(chapterOneStory['tuesday-ananya-group-joined'].next, 'tuesday-end');
});


test('neighbour availability follows authored weekday routines and story knowledge', async () => {
  const source = await readFile(new URL('../src/story/routines.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText.replace("import type { CharacterKey } from './types';", '');
  const routines = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

  const firstMeeting = routines.getTownPresence('TUESDAY', 'LATE MORNING', 'tuesday-ananya-open', 'Ananya', []);
  assert.equal(firstMeeting.length, 1);
  assert.equal(firstMeeting[0].status, 'with-you');
  assert.equal(firstMeeting[0].location, 'Ananya’s garden');
  assert.equal(firstMeeting[0].locationId, 'ananya');

  const knownAnanya = routines.getTownPresence('TUESDAY', 'AFTERNOON', 'tuesday-later', 'Narration', ['met-ananya']);
  assert.equal(knownAnanya.length, 1);
  assert.equal(knownAnanya[0].status, 'busy');
  assert.match(knownAnanya[0].activity, /school pickup/);
  assert.deepEqual(routines.getTownPresence('TUESDAY', 'AFTERNOON', 'tuesday-later', 'Narration', []), []);

  const meera = routines.getTownPresence('WEDNESDAY', 'LATE MORNING', 'wednesday-meera-intro', 'Meera', []);
  assert.equal(meera.length, 1);
  assert.equal(meera[0].status, 'with-you');
  assert.equal(meera[0].locationId, 'green-path');
  const knownMeeraElsewhere = routines.getTownPresence('WEDNESDAY', 'LATE MORNING', 'wednesday-square-detail', 'Narration', ['met-meera']);
  assert.equal(knownMeeraElsewhere[0].status, 'around');
  assert.equal(knownMeeraElsewhere[0].location, 'Green path');

  const devika = routines.getTownPresence('THURSDAY', 'LATE MORNING', 'thursday-devika-intro', 'Devika', []);
  assert.equal(devika[0].status, 'with-you');
  const saturday = routines.getTownPresence('SATURDAY', 'LATE MORNING', 'saturday-team-meera', 'Meera', []);
  assert.deepEqual(saturday.map(person => person.character), ['ananya', 'meera', 'devika']);
  assert.equal(saturday.filter(person => person.status === 'with-you').length, 1);
  assert.ok(saturday.every(person => person.locationId === 'square'));
  assert.deepEqual(routines.getTownPresence('SATURDAY', 'LATE MORNING', 'saturday-home', 'Narration', []), []);
  assert.deepEqual(routines.getTownPresence('SUNDAY', 'LATE MORNING', 'sunday-solo', 'Narration', []), []);
});


test('town map derives neighbour markers from the same authored presence data as LIFE', async () => {
  const source = await readFile(new URL('../src/story/routines.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText.replace("import type { CharacterKey, LocationId } from './types';", '');
  const routines = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const ananya = routines.getTownPresence('TUESDAY', 'LATE MORNING', 'tuesday-ananya-open', 'Ananya', []);
  const meera = routines.getTownPresence('WEDNESDAY', 'LATE MORNING', 'wednesday-meera-intro', 'Meera', []);
  const devika = routines.getTownPresence('THURSDAY', 'LATE MORNING', 'thursday-devika-intro', 'Devika', []);
  const saturday = routines.getTownPresence('SATURDAY', 'LATE MORNING', 'saturday-team-meera', 'Meera', []);
  assert.equal(ananya.find(person => person.locationId === 'ananya')?.character, 'ananya');
  assert.equal(meera.find(person => person.locationId === 'green-path')?.character, 'meera');
  assert.equal(devika.find(person => person.locationId === 'market')?.character, 'devika');
  assert.deepEqual(saturday.filter(person => person.locationId === 'square').map(person => person.character), ['ananya', 'meera', 'devika']);
});


test('tea stall becomes enterable after the first visit and its orders affect the saved wallet ledger', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="tea-stall-modal"/);
  assert.match(main, /data-tea-order="tea"/);
  assert.match(main, /data-tea-order="coffee"/);
  assert.match(main, /data-tea-order="bajji"/);
  assert.ok(main.includes("state.flags.includes('visited-tea-stall')"));
  assert.ok(main.includes('Neighbour homes can be visited when a resident is home and free'));
  assert.ok(main.includes("recordExpense(state.economy, item.price, item.name + ' at the tea stall')"));
  assert.match(main, /renderTeaStallWallet()/);
  assert.ok(main.includes("state.history.push('Tea stall — '"));
  assert.match(main, /function renderTeaStallSeatAction\(\): void/);
  assert.match(main, /'tea-stall-seat:' \+ state\.world\.dayIndex/);
  assert.match(main, /if \(action === 'seat' && state\.mode === 'free-roam'\)/);
  assert.match(main, /advanceWorldTimeWithinNeighbourHomeVisit\(\)/);
  assert.match(main, /renderTeaStallRegulars\(\);\s*renderTeaStallSeatAction\(\)/);
  assert.match(main, /renderDailyLife\(\);\s*renderTeaStallRegulars\(\);\s*renderTeaStallSeatAction\(\);/);
  assert.match(main, /button\.disabled = state\.mode === 'free-roam' && usedToday/);
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(css, /.tea-stall-scene/);
  assert.match(css, /.tea-stall-menu/);
});


test('scene entrance choreography uses the shared Anime.js motion module and respects reduced motion', async () => {
  const motion = await readFile(new URL('../src/animation/scene-motion.ts', import.meta.url), 'utf8');
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(motion, /from 'animejs'/);
  assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.match(motion, /stagger\(55\)/);
  assert.match(motion, /\.cancel\(\)/);
  assert.match(main, /animateSceneEntrance\(character\.hidden \? null : character, panel, dialogue, choices\)/);
  const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(packageJson.dependencies.animejs, '4.5.0');
});


test('Saturday contribution choices create distinct relationship consequences without per-contribution Sunday prompts', async () => {
  const progressionSource = await readFile(new URL('../src/story/progression.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(progressionSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText.replace("import type { CharacterKey, Choice, ChoiceEffect, RelationshipStats } from './types';", '');
  const progression = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const blank = () => ({
    relationships: {
      ananya: { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 },
      meera: { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 },
      devika: { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 }
    },
    memories: { ananya: [], meera: [], devika: [] },
    flags: []
  });
  const contributionChoices = story['saturday-team-choice'].choices;
  const sundayChoices = story['sunday-evening'].choices;
  const cases = [
    { next: 'saturday-team-rota', character: 'devika', stat: 'respect', flag: 'saturday-contribution-rota' },
    { next: 'saturday-team-listen', character: 'ananya', stat: 'trust', flag: 'saturday-contribution-listened' },
    { next: 'saturday-team-tools', character: 'meera', stat: 'familiarity', flag: 'saturday-contribution-tools' }
  ];
  for (const scenario of cases) {
    const choice = contributionChoices.find(candidate => candidate.next === scenario.next);
    assert.ok(choice, 'missing contribution route ' + scenario.next);
    const state = blank();
    progression.applyChoiceEffects(state, choice.effects);
    assert.equal(state.relationships[scenario.character][scenario.stat], 1);
    assert.ok(state.flags.includes(scenario.flag));
    assert.equal(state.memories[scenario.character].length, 1);
    const available = progression.getAvailableChoices(sundayChoices, state);
    assert.ok(!available.some(candidate => candidate.requiresFlag === scenario.flag),
      scenario.flag + ' must not create a separate Sunday callback prompt');
  }
  const attended = blank();
  attended.flags.push('attended-saturday-gathering');
  const available = progression.getAvailableChoices(sundayChoices, attended);
  assert.ok(available.some(candidate => candidate.next === 'sunday-community-callback'));
  assert.ok(!available.some(candidate => candidate.requiresFlag?.startsWith('saturday-contribution-')));
});

test('Ananya’s rota correction clearly replaces the mistaken Tuesday entry with Wednesday', () => {
  assert.match(story['saturday-team-devika'].text, /I can do Monday and Wednesday/i);
  assert.match(story['saturday-team-rota'].text, /line beside her name/i);
  assert.match(story['saturday-team-rota'].text, /Tuesday.*Wednesday is better/i);
  assert.match(story['saturday-team-rota'].text, /Devika changes the day and circles it/i);
});

test('Saturday watering rota remains a provisional shared draft', () => {
  assert.match(story['saturday-team-rota'].text, /send it to the residents’ group as a draft/i);
  assert.match(story['saturday-team-rota'].text, /swap a day.*before Monday/i);
  assert.match(story['saturday-team-rota'].text, /nobody treats it as a permanent schedule/i);
  assert.match(story['saturday-end'].text, /draft watering rota/i);
  assert.match(story['sunday-community-callback'].text, /Devika has a draft rota/i);
  assert.match(story['sunday-community-callback'].text, /check that the days still work for everyone/i);
});

test('Sunday at home offers three distinct family and quiet-time routes', () => {
  const home = story['sunday-home'];
  const expected = ['sunday-home-kitchen', 'sunday-home-radio', 'sunday-home-rest'];
  assert.deepEqual(home.choices.slice(0, 3).map(choice => choice.next), expected);
  assert.deepEqual(home.choices.slice(3).map(choice => choice.next), ['sunday-neighbour-walk', 'sunday-family-video-call']);
  for (const id of expected) {
    assert.equal(story[id].next, 'sunday-home-call-choice');
    assert.equal(story[id].choices, undefined);
    assert.ok(story[id].text.length > 350, id + ' should be a complete optional scene');
  }
  assert.deepEqual(story['sunday-home-call-choice'].choices.map(choice => choice.next), ['sunday-family-video-call', 'sunday-evening']);
  assert.equal(story['sunday-family-video-call'].next, 'sunday-family-call-nandini');
  assert.equal(story['sunday-family-call-nandini'].next, 'sunday-family-call-arjun');
  assert.equal(story['sunday-family-call-arjun'].next, 'sunday-family-call-amma');
  assert.equal(story['sunday-family-call-amma'].next, 'sunday-family-call-appa');
  assert.equal(story['sunday-family-call-appa'].next, 'sunday-family-call-close');
  assert.equal(story['sunday-family-call-close'].next, 'sunday-evening');
  for (const id of ['sunday-ananya-personal', 'sunday-meera-personal', 'sunday-devika-personal']) {
    assert.equal(story[id].choices.length, 4);
    assert.ok(story[id].choices.every(choice => story[choice.next]));
  }
  assert.match(story['sunday-home-kitchen'].text, /coriander|vegetables/i);
  assert.match(story['sunday-home-radio'].text, /radio|programme/i);
  assert.match(story['sunday-home-rest'].text, /Nobody comes looking/i);
  assert.equal(story['sunday-home-call-choice'].speaker, 'Narration');
});


test('Ananya’s weekly story files contain multi-exchange scenes and multiple player choices', async () => {
  const weeks = ['week-02.ts', 'week-03.ts', 'week-04.ts', 'week-05.ts'];
  for (const file of weeks) {
    const source = await readFile(new URL('../src/story/arcs/ananya/' + file, import.meta.url), 'utf8');
    assert.ok((source.match(/makeEvent\(/g) ?? []).length >= 2, file + ' needs multiple scenes');
    assert.ok((source.match(/makeChoice\(/g) ?? []).length >= 6, file + ' needs meaningful choices across its scenes');
    assert.match(source, /Ananya:/, file + ' needs spoken exchanges');
    assert.match(source, /You:/, file + ' needs conversational back-and-forth');
    assert.match(source, /\\n\\n/, file + ' needs separated dialogue exchanges');
  }
  const weekThree = await readFile(new URL('../src/story/arcs/ananya/week-03.ts', import.meta.url), 'utf8');
  const weekFour = await readFile(new URL('../src/story/arcs/ananya/week-04.ts', import.meta.url), 'utf8');
  assert.match(weekFour, /embroidery/);
  assert.match(weekFour, /husband/);
  assert.match(weekFour, /tea stall/);
  const weekFive = await readFile(new URL('../src/story/arcs/ananya/week-05.ts', import.meta.url), 'utf8');
  assert.match(weekFive, /ananya-ch1-mutual-spark/);
  assert.match(weekFive, /ananya-ch1-pressed-romance/);
  assert.match(weekFive, /marriage/);
  assert.match(weekFive, /children/);
  assert.match(weekThree, /ananya-ch1-w2-curious/);
  assert.match(weekThree, /ananya-ch1-w2-playful/);
  assert.match(weekThree, /ananya-ch1-w3-list-help/);
  assert.match(weekThree, /ananya-ch1-w3-family-talk/);
  assert.match(weekFour, /ananya-ch1-w3-drainage/);
  assert.match(weekFour, /ananya-ch1-w3-user-test/);
  assert.match(weekThree, /ananya-ch1-w3-rushed/);
  assert.match(weekFive, /ananya-ch1-w4-hobby/);
  assert.match(weekFive, /ananya-ch1-w4-free-time/);
  assert.match(weekFive, /ananya-ch1-w4-time/);
});

test('Ananya Chapter One outcomes are provisional, saved and gated by trust and respect', async () => {
  const source = await readFile(new URL('../src/story/arcs/ananya/week-05.ts', import.meta.url), 'utf8');
  const registry = await readFile(new URL('../src/story/arcs/ananya.ts', import.meta.url), 'utf8');
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(source, /c\.stats\.trust <= 1 \|\| c\.stats\.respect <= 1/);
  assert.match(source, /c\.stats\.trust >= 3 && c\.stats\.respect >= 3 && c\.stats\.familiarity >= 3/);
  assert.match(source, /trusted-neighbour/);
  assert.match(source, /unresolved-spark/);
  assert.match(source, /cordial/);
  assert.match(source, /There is time for that, if both of you want it/);
  assert.match(registry, /ananya-ch1-complete/);
  assert.match(registry, /ananya-ch1-outcome-/);
  assert.match(registry, /ananya-arc-1-complete/);
  assert.match(registry, /ananya-arc-crossed-boundary/);
  assert.match(registry, /ananya-ch1-boundary-respected/);
  assert.match(source, /ananya-ch1-boundary/);
  assert.match(main, /migrateAnanyaChapterFlags/);
  assert.match(main, /ananya-ch1-outcome-/);
  assert.match(main, /ananya-ch1-complete/);
  assert.match(main, /state\.memories\.ananya\.push\(outcomeMemory\)/);
});

test('weekly NPC schedules use known places, non-overlapping time slots and believable activities', async () => {
  const source = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  const placesJavascript = ts.transpileModule(placesSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
  const linkedSource = source.replace("from './places'", "from '" + placesUrl + "'");
  const javascript = ts.transpileModule(linkedSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const world = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const locationIds = new Set([...world.WORLD_ACTIVITIES.map(activity => activity.locationId), 'ananya', 'meera-home', 'devika-home', 'shetty-home', 'nayak-home']);
  const seen = new Map();
  for (const person of world.WEEKLY_SCHEDULE) {
    assert.ok(locationIds.has(person.locationId), person.name + ' is scheduled at an unknown place');
    assert.ok(person.days.length > 0 && person.periods.length > 0, person.name + ' needs an actual routine window');
    for (const day of person.days) for (const period of person.periods) {
      const key = [person.id, day, period].join(':');
      const previous = seen.get(key);
      if (previous) {
        const mutuallyExclusive =
          (previous.blockedByFlag !== undefined && person.requiresFlag === previous.blockedByFlag) ||
          (person.blockedByFlag !== undefined && previous.requiresFlag === person.blockedByFlag) ||
          (person.blockedOnDayIndex !== undefined && previous.availableOnDayIndex === person.blockedOnDayIndex) ||
          (previous.blockedOnDayIndex !== undefined && person.availableOnDayIndex === previous.blockedOnDayIndex);
        assert.ok(mutuallyExclusive, person.name + ' has overlapping locations or statuses at ' + day + ' ' + period);
      } else {
        seen.set(key, person);
      }
    }
  }
  const ananyaMarket = world.WEEKLY_SCHEDULE.find(person => person.id === 'ananya' && person.days.includes('THURSDAY') && person.periods.includes('MORNING'));
  assert.equal(ananyaMarket.locationId, 'market');
  assert.equal(ananyaMarket.status, 'around');
  const ananyaTea = world.WEEKLY_SCHEDULE.find(person => person.id === 'ananya' && person.days.includes('FRIDAY') && person.periods.includes('EVENING'));
  assert.equal(ananyaTea.locationId, 'tea');
  assert.equal(ananyaTea.status, 'around');
  const ananyaGarden = world.WEEKLY_SCHEDULE.find(person => person.id === 'ananya' && person.days.includes('FRIDAY') && person.periods.includes('MORNING'));
  assert.equal(ananyaGarden.locationId, 'ananya');
  const meeraAfternoon = world.WEEKLY_SCHEDULE.find(person => person.id === 'meera' && person.periods.includes('AFTERNOON'));
  assert.equal(meeraAfternoon.locationId, 'green-path');
  assert.match(meeraAfternoon.activity, /photographing/i);
  const devikaAfternoon = world.WEEKLY_SCHEDULE.find(person => person.id === 'devika' && person.periods.includes('AFTERNOON'));
  assert.equal(devikaAfternoon.locationId, 'market');
  assert.match(devikaAfternoon.activity, /market errand/i);
  assert.equal(world.activitiesAt('market', 'AFTERNOON', []).some(activity => activity.id === 'browse-market'), false);
  assert.equal(world.activitiesAt('market', 'MORNING', []).some(activity => activity.id === 'browse-market'), true);
  for (const day of world.WORLD_DAYS) for (const period of world.WORLD_PERIODS) {
    const people = world.allScheduledPeople(day, period, ['met-ananya', 'met-meera', 'returned-devika-folder']);
    const ids = people.map(person => person.id);
    assert.equal(new Set(ids).size, ids.length, 'a person should only appear once around town at a given time');
  }
});

test('Friday Appa call carries both closing points into a first-person narration response', () => {
  const call = story['friday-call-appa'];
  const reply = story['friday-call-appa-response'];
  assert.match(call.text, /give his regards to Ajja and Ajji/i);
  assert.equal(call.next, 'friday-call-appa-response');
  assert.equal(call.choices, undefined, 'the two old replies led to the same scene and had no distinct consequence');
  assert.equal(reply.speaker, 'Narration');
  assert.match(reply.text, /pass on his regards and try to enjoy the time instead of rushing/i);
  assert.equal(reply.next, 'saturday-morning');
});

test('Friday family video calls give Lakshmi and Nandini distinct optional follow-up scenes', () => {
  const routes = [
    ['friday-nandini-course', 'friday-nandini-course-talk'],
    ['friday-nandini-banter', 'friday-nandini-room-tour'],
    ['friday-amma-her-day', 'friday-amma-walk'],
    ['friday-amma-room', 'friday-amma-room-detail']
  ];
  for (const [scene, target] of routes) {
    assert.equal(story[scene].next, target);
    assert.ok(story[target].text.length > 450, target + ' should be a substantial personal scene');
    assert.equal(story[target].day, 'FRIDAY');
    assert.equal(story[target].period, 'NIGHT');
  }
  assert.equal(story['friday-nandini-course-talk'].choices.length, 2);
  assert.deepEqual(
    story['friday-nandini-course-talk'].choices.map(choice => choice.next),
    ['friday-nandini-course-interest', 'friday-nandini-course-plan']
  );
  for (const id of ['friday-nandini-course-interest', 'friday-nandini-course-plan', 'friday-nandini-room-tour', 'friday-amma-walk', 'friday-amma-room-detail']) {
    assert.equal(story[id].next, 'saturday-morning');
  }
  assert.match(story['friday-amma-walk'].text, /evening walk/);
  assert.match(story['friday-nandini-course-interest'].text, /small project/);
});

test('Week One includes substantial family homecoming scenes after the town and gathering days', () => {
  const routes = [
    ['tuesday-end', 'tuesday-homecoming'],
    ['wednesday-end', 'wednesday-homecoming'],
    ['thursday-end', 'thursday-homecoming'],
    ['saturday-end', 'saturday-evening-home']
  ];
  for (const [source, target] of routes) {
    assert.equal(story[source].next, target);
    assert.ok(story[target].text.length > 500, target + ' should be a complete homecoming scene');
  }
  assert.deepEqual(story['tuesday-homecoming'].choices.map(choice => choice.next), [
    'tuesday-homecoming-kitchen', 'tuesday-homecoming-veranda'
  ]);
  assert.deepEqual(story['wednesday-homecoming'].choices.map(choice => choice.next), [
    'wednesday-homecoming-memory', 'wednesday-homecoming-gate'
  ]);
  assert.deepEqual(story['thursday-homecoming'].choices.map(choice => choice.next), [
    'thursday-homecoming-kitchen', 'thursday-homecoming-neighbour'
  ]);
  assert.equal(story['saturday-evening-home'].next, 'saturday-evening-home-reflection');
  assert.equal(story['saturday-evening-home-reflection'].day, 'SATURDAY');
  assert.equal(story['saturday-evening-home-reflection'].period, 'EVENING');
  assert.deepEqual(story['saturday-evening-home-reflection'].choices.map(choice => choice.next), [
    'saturday-evening-garden', 'saturday-evening-neighbours'
  ]);
  for (const id of [
    'tuesday-homecoming-kitchen', 'tuesday-homecoming-veranda',
    'wednesday-homecoming-memory', 'wednesday-homecoming-gate',
    'thursday-homecoming-kitchen', 'thursday-homecoming-neighbour',
    'saturday-evening-garden', 'saturday-evening-neighbours'
  ]) {
    assert.ok(story[id].text.length > 400, id + ' should add a distinct family exchange');
  }
});


test('Saturday homecoming stays readable across two concise dialogue beats', () => {
  for (const id of ['saturday-evening-home', 'saturday-evening-home-reflection']) {
    const words = story[id].text.trim().split(/\s+/).length;
    assert.ok(words >= 80, id + ' should retain a substantial homecoming exchange');
    assert.ok(words <= 170, id + ' should remain a readable portrait-screen dialogue beat');
  }
});

test('every Week One scene target exists and every authored scene is reachable', () => {
  for (const [id, beat] of Object.entries(story)) {
    if (beat.next) assert.ok(story[beat.next], id + ' points to missing next scene ' + beat.next);
    for (const choice of beat.choices ?? []) {
      assert.ok(story[choice.next], id + ' points to missing choice scene ' + choice.next);
    }
  }

  const visited = new Set();
  const pending = ['prologue'];
  while (pending.length) {
    const id = pending.pop();
    if (visited.has(id)) continue;
    const beat = story[id];
    assert.ok(beat, 'reachable queue contains missing scene ' + id);
    visited.add(id);
    if (beat.next) pending.push(beat.next);
    for (const choice of beat.choices ?? []) pending.push(choice.next);
  }

  const unreachable = Object.keys(story).filter(id => !visited.has(id));
  assert.deepEqual(unreachable, [], 'Week One contains scenes that cannot be reached from the prologue: ' + unreachable.join(', '));
});


test('daily-life home opens a room explorer with contextual object actions', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const rooms = await readFile(new URL('../src/world/home-rooms.ts', import.meta.url), 'utf8');
  assert.match(main, /id="home-exploration-modal"/);
  assert.match(main, /id="home-room-nav"/);
  assert.match(main, /id="home-room-hotspots"/);
  assert.match(main, /function openHomeExploration\(/);
  assert.match(main, /function renderHomeExploration\(/);
  assert.match(main, /function performHomeAction\(/);
  assert.match(main, /EXPLORE THE HOUSE/);
  assert.match(main, /openPersonalActivity\(event\)/);
  assert.match(main, /renderPhone\(\)/);
  assert.match(main, /state\.world = advanceWorldTime\(state\.world\)/);
  for (const room of ['The living room', 'The kitchen', 'The veranda', 'Candy’s bedroom']) {
    assert.ok(rooms.includes(room), 'missing home room: ' + room);
  }
});


test('phone has functional private threads, a neighbour feed and persistent reactions', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  for (const view of ['phone-app-tabs', 'phone-messages-view', 'phone-private-view', 'phone-feed-view', 'phone-contacts-view']) {
    assert.ok(main.includes('id="' + view + '"'), 'missing phone view: ' + view);
  }
  for (const fn of ['renderPhoneTabs', 'renderPrivatePhoneThreads', 'renderNeighbourhoodFeed', 'renderPhoneContacts']) {
    assert.match(main, new RegExp('function ' + fn + '\\('));
  }
  for (const person of ['Ananya Rao', 'Meera Iyer', 'Devika Menon']) {
    assert.ok(main.includes(person), 'missing phone character: ' + person);
  }
  for (const postId of ['ananya-plants', 'meera-light', 'devika-notice']) assert.ok(main.includes(postId));
  assert.match(main, /phone-replied:' \+ thread\.id \+ ':' \+ reply\.id/);
  assert.match(main, /phone-liked:' \+ post\.id/);
  assert.match(main, /recordJournalEntry\('people', 'Message with '/);
  assert.match(main, /recordJournalEntry\('people', 'Neighbourhood feed'/);
  assert.match(css, /\.phone-app-tabs/);
  assert.match(css, /\.phone-private-thread/);
  assert.match(css, /\.phone-feed-post/);
});


test('bedroom computer opens a working desktop with projects, offline browser and files', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="computer-modal"/);
  assert.match(main, /id="computer-desktop"/);
  assert.match(main, /id="computer-app-view"/);
  for (const fn of ['openComputer', 'renderComputerDesktop', 'openComputerApp', 'renderComputerProjects', 'renderComputerBrowser', 'renderComputerFiles']) {
    assert.match(main, new RegExp('function ' + fn + '\\('));
  }
  assert.match(main, /actionId === 'computer'[\s\S]*?openComputer\(\)/);
  assert.match(main, /computer-browser-read:/);
  assert.match(main, /computer-file-viewed:/);
  assert.match(main, /function renderComputerUserFileEditor\(/);
  assert.match(main, /NEW FILE/);
  assert.match(main, /DELETE FILE/);
  assert.match(main, /replaceComputerUserFiles/);
  assert.match(main, /import \{[^}]*COMPUTER_ARTICLES[^}]*COMPUTER_FILES[^}]*COMPUTER_TASKS[^}]*\} from '\.\/world\/computer'/);
});


test('bakery is enterable from daily life and town map with a persistent order and collection flow', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const registry = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  assert.match(main, /id="bakery-modal"/);
  assert.match(main, /function renderBakery\(/);
  assert.match(main, /function finishBakeryOrder\(/);
  assert.match(main, /function talkToKavya\(/);
  assert.match(main, /bakery-order-pending:/);
  assert.match(main, /bakery-order-collected:/);
  assert.ok(main.includes("for (const mode of ['eat-in', 'takeaway'] as const)"));
  assert.ok(main.includes("match[3] === 'eat-in' ? 'eat-in' : 'takeaway'"));
  assert.ok(main.includes("state.flags.push('bakery-order-pending:' + orderKey + ':' + product.id + ':' + mode)"));
  assert.ok(main.includes("pending.mode === 'eat-in'"));
  assert.ok(main.includes("getBakeryCustomerPresence(currentWorldPeriod(state.world), state.world.dayIndex)"));
  assert.ok(main.includes('bakery-customer-presence'));
  assert.match(main, /recordExpense\(state\.economy, product\.price/);
  assert.match(main, /result\.activity\.id === 'visit-bakery'/);
  assert.match(main, /selectedMapLocation === 'bakery'/);
  assert.ok(registry.includes('Kavya’s Bakery'));
  assert.match(registry, /id: 'bakery'.*access: 'enterable'/);
});


test('pharmacy is enterable from daily life and town map with wallet-checked bag purchases', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const registry = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  assert.match(main, /id="pharmacy-modal"/);
  assert.match(main, /function renderPharmacy\(/);
  assert.match(main, /function answerPharmacyQuestion\(/);
  assert.match(main, /result\.activity\.id === 'visit-pharmacy'/);
  assert.match(main, /selectedMapLocation === 'pharmacy'/);
  assert.match(main, /recordExpense\(state\.economy, product\.price/);
  assert.match(main, /recordExpense\(state\.economy, product\.price, product\.name \+ ' at Sahana Pharmacy', \{ itemId: product\.id \}\)/);
  assert.match(main, /PHARMACY_PRODUCTS\.find\(candidate => candidate\.id === id\)/);
  assert.ok(registry.includes('Sahana Pharmacy'));
  assert.match(registry, /id: 'pharmacy'.*access: 'enterable'/);
});


test('arrival cutscene is integrated into the story renderer with a working skip path', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(main, /function startArrivalCutscene\(/);
  assert.match(main, /playCutscene\(ARRIVAL_CUTSCENE/);
  assert.match(main, /startArrivalCutscene\(\);/);
  assert.match(main, /activeCutscene\.skip\(\)/);
  assert.match(main, /arrival-cutscene-seen/);
  assert.match(main, /id = 'cutscene-overlay'/);
  assert.match(css, /\.cutscene-overlay/);
  assert.match(css, /arrival-camera-drift/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});


test('morning market is an enterable open-air destination with vendors and bag purchases', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const registry = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  assert.match(main, /id="market-modal"/);
  assert.match(main, /function renderMarket\(/);
  assert.match(main, /function askMarketVendor\(/);
  assert.match(main, /result\.activity\.id === 'visit-market'/);
  assert.match(main, /selectedMapLocation === 'market'/);
  assert.match(main, /MARKET_PRODUCTS\.find\(candidate => candidate\.id === id\)/);
  assert.match(main, /market-talked:' \+ stall\.id/);
  assert.ok(registry.includes('Morning market'));
  assert.match(registry, /id: 'market'.*access: 'enterable'/);
});


test('Ananya first meeting uses the cutscene player for staged character movement', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(main, /function startAnanyaFirstMeetingCutscene\(/);
  assert.match(main, /state\.beatId !== 'tuesday-ananya-open'/);
  assert.match(main, /playCutscene\(ANANYA_FIRST_MEETING_CUTSCENE/);
  assert.match(main, /character\.style\.left = step\.x \+ '%'/);
  assert.match(main, /character\.style\.bottom = step\.y \+ '%'/);
  assert.match(main, /ananya-first-meeting-cutscene-seen/);
  assert.match(css, /#character\.cutscene-character/);
  assert.match(css, /data-pose="carrying"/);
});


test('Corner Café is enterable with ordering, owner dialogue and persistent seating choices', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const registry = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  assert.match(main, /id="cafe-modal"/);
  assert.match(main, /function renderCafe\(/);
  assert.match(main, /function finishCafeOrder\(/);
  assert.match(main, /function chooseCafeSeat\(/);
  assert.match(main, /function talkToNikhil\(/);
  assert.match(main, /result\.activity\.id === 'visit-cafe'/);
  assert.match(main, /selectedMapLocation === 'cafe'/);
  assert.match(main, /cafe-order-pending:/);
  assert.match(main, /cafe-seat:/);
  assert.ok(registry.includes('The Corner Café'));
  assert.match(registry, /id: 'cafe'.*access: 'enterable'/);
});


test('phone calendar and notification centre use persistent story/world state', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(main, /id="phone-calendar-view"/);
  assert.match(main, /id="phone-notifications-view"/);
  assert.match(main, /function renderPhoneCalendar\(/);
  assert.match(main, /function renderPhoneNotifications\(/);
  assert.match(main, /allScheduledPeople\(selectedPhoneCalendarDay/);
  assert.match(main, /phone-thread-read:/);
  assert.match(main, /phone-feed-seen:/);
  assert.match(main, /notifications: messages \+ privateThreads \+ familyCheckIns \+ authoredPrivateMessages \+ playerOriginatedPrivateMessages \+ posts \+ reminders/);
  assert.match(css, /\.phone-calendar-days/);
  assert.match(css, /\.phone-notification/);
});


test('phone camera captures the current scene and gallery restores saved moments', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(main, /id="phone-camera-view"/);
  assert.match(main, /id="phone-gallery-view"/);
  assert.match(main, /function getCurrentPhonePhotoContext\(/);
  assert.match(main, /function capturePhonePhoto\(/);
  assert.match(main, /function renderPhoneGallery\(/);
  assert.match(main, /phone-photo:/);
  assert.match(main, /encodeURIComponent\(context\.title\)/);
  assert.match(main, /decodeURIComponent\(parts\[3\]/);
  assert.match(css, /\.phone-camera-preview/);
  assert.match(css, /\.phone-gallery-grid/);
});


test('computer includes a persistent editable notes application', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(main, /id: 'notes', title: 'NOTES'/);
  assert.match(main, /function renderComputerNotes\(/);
  assert.match(main, /getComputerNotes/);
  assert.match(main, /replaceComputerNotes/);
  assert.match(main, /MAX_COMPUTER_NOTE_BODY_LENGTH/);
  assert.match(main, /NEW NOTE/);
  assert.match(main, /DELETE NOTE/);
  assert.match(main, /editor\.maxLength = MAX_COMPUTER_NOTE_BODY_LENGTH/);
  assert.match(css, /\.computer-notes-editor/);
});


test('neighbour-home explorer expands its content panel instead of leaving the grandparents art column empty', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(main, /id="home-room-layout"/);
  assert.match(main, /classList\.add\('is-neighbour-home'\)/);
  assert.match(main, /classList\.remove\('is-neighbour-home'\)/);
  assert.match(css, /\.home-room-layout\.is-neighbour-home\{grid-template-columns:minmax\(0,1fr\)\}/);
});



test('Chapter One exposes reproducible player-visible narrative length and route metrics', () => {
  const wordCount = (value) => value.trim().split(/\s+/).filter(Boolean).length;
  const totalWords = Object.values(story).reduce((total, beat) => {
    return total + wordCount(beat.text ?? '') + playerChoices(beat).reduce((sum, choice) => {
      return sum + wordCount(visibleChoiceLabel(beat, choice)) + wordCount(choice.response ?? '');
    }, 0);
  }, 0);
  const memo = new Map();
  const active = new Set();
  function measure(id, incomingFlags = new Set()) {
    const beat = story[id];
    const flags = addGateFlags(incomingFlags, beat.enterFlags ?? []);
    const key = routeMemoKey(id, flags);
    if (memo.has(key)) return memo.get(key);
    assert.ok(!active.has(key), 'unbounded story cycle detected at ' + id);
    active.add(key);
    const ownWords = wordCount(beat.text ?? '');
    const choices = availablePlayerChoices(beat, flags);
    const routes = choices.length
      ? choices.map(choice => ({
          destination: choice.next,
          words: wordCount(visibleChoiceLabel(beat, choice)) + wordCount(choice.response ?? ''),
          flags: addGateFlags(flags, (choice.effects ?? []).map(effect => effect.flag))
        }))
      : beat.next ? [{ destination: beat.next, words: 0, flags }] : [];
    if (routes.length === 0) {
      const terminal = { shortest: ownWords, longest: ownWords, count: 1n };
      memo.set(key, terminal);
      active.delete(key);
      return terminal;
    }
    const children = routes.map(route => {
      const child = measure(route.destination, route.flags);
      return {
        shortest: ownWords + route.words + child.shortest,
        longest: ownWords + route.words + child.longest,
        count: child.count
      };
    });
    const result = {
      shortest: Math.min(...children.map(route => route.shortest)),
      longest: Math.max(...children.map(route => route.longest)),
      count: children.reduce((sum, route) => sum + route.count, 0n)
    };
    active.delete(key);
    memo.set(key, result);
    return result;
  }

  const routes = measure('prologue');
  const metrics = {
    beats: ids.length,
    allPlayerVisibleBranchWords: totalWords,
    shortestFlagValidPathWords: routes.shortest,
    longestFlagValidPathWords: routes.longest,
    playerVisibleFlagValidRouteCount: String(routes.count)
  };
  console.log('CHAPTER_ONE_PLAYER_VISIBLE_GRAPH_METRICS ' + JSON.stringify(metrics));
  assert.ok(metrics.allPlayerVisibleBranchWords > 19000, 'Chapter One should retain substantial authored branch content');
  assert.ok(metrics.longestFlagValidPathWords > 10000, 'the longest complete route should remain substantial');
  assert.ok(metrics.shortestFlagValidPathWords > 3000, 'declining optional scenes should still leave a satisfying chapter');
  assert.ok(routes.count > 1n, 'the chapter should preserve meaningful route variation');
});

test('Chapter One route metrics discard flags after their final reachable gate', () => {
  assert.ok(getRelevantGateFlags('saturday-morning').has('saturday-plan-accepted'));
  assert.ok(!getRelevantGateFlags('sunday-evening-followup').has('saturday-plan-accepted'));
  assert.equal(getRelevantGateFlags('sunday-end').size, 0);
  assert.notEqual(
    routeMemoKey('saturday-morning', new Set()),
    routeMemoKey('saturday-morning', new Set(['saturday-plan-accepted']))
  );
  assert.equal(
    routeMemoKey('sunday-end', new Set()),
    routeMemoKey('sunday-end', new Set(['saturday-plan-accepted']))
  );
});

test('Saturday closing narration does not repeat the same observation', () => {
  const text = story['saturday-end'].text;
  assert.equal((text.match(/the new plants are in place/gi) ?? []).length, 1);
  assert.match(text, /the last conversations have drifted back towards the houses/);
});


test('Wednesday town-square route returns naturally to the green path before Meera appears', () => {
  assert.equal(story['wednesday-square-detail'].next, 'wednesday-square-return');
  assert.equal(story['wednesday-square-return'].next, 'wednesday-meera');
  assert.equal(story['wednesday-square-return'].day, 'WEDNESDAY');
  assert.equal(story['wednesday-square-return'].period, 'MORNING');
  assert.match(story['wednesday-square-return'].text, /side street back towards the residential edge/);
  assert.equal(story['wednesday-path-detail'].next, 'wednesday-meera');
});




test('Wednesday evening does not repeat the same settling-in advice in consecutive Ajji beats', () => {
  const earlier = story['wednesday-evening-quiet-extra'];
  const followup = story['wednesday-quiet'];
  assert.match(earlier.text, /Uru nidhanavagi parichaya agutte/i);
  assert.equal(earlier.next, 'wednesday-quiet');
  assert.match(followup.text, /Coffee beka/i);
  assert.match(followup.text, /I just made some/i);
  assert.doesNotMatch(followup.text, /nidhanavagi uru parichaya agutte/i);
});

test('Wednesday homecoming does not repeat the green-path conversation already offered that evening', () => {
  assert.match(story['wednesday-homecoming'].text, /town wake up at its own pace/i);
  const eveningWalk = story['wednesday-evening-places'].text;
  const eveningMeera = story['wednesday-evening-detail'].text;
  const homecoming = story['wednesday-homecoming'];
  assert.match(eveningWalk, /describe the route I took and the small details that stayed with me/i);
  assert.match(eveningWalk, /Belagge bere, sanje bere/i);
  assert.doesNotMatch(eveningWalk, /green strip behind the houses|flowering hedge|traffic faded/i);
  assert.match(eveningMeera, /route back towards the main road/i);
  assert.match(homecoming.text, /morning outing helped me get my bearings/i);
  assert.match(homecoming.text, /old path she used to walk/i);
  assert.match(homecoming.text, /back gate has started catching/i);
  assert.doesNotMatch(homecoming.text, /path bending towards the flowering hedge|traffic fades behind the trees|noticed how people use the path at different times/i);
  assert.deepEqual(homecoming.choices.map(choice => choice.next), [
    'wednesday-homecoming-memory',
    'wednesday-homecoming-gate'
  ]);
});

test('Wednesday homecoming does not promise an unimplemented next-day gate repair', () => {
  const choice = story['wednesday-homecoming'].choices.find(option =>
    option.next === 'wednesday-homecoming-gate'
  );
  assert.equal(choice?.label, 'Ask whether the back gate needs oiling.');
  assert.equal(story['wednesday-homecoming-gate'].next, 'thursday-morning');
  assert.doesNotMatch(story['wednesday-homecoming-gate'].text, /tomorrow|after breakfast|we agree to look|I can help/i);
  assert.match(story['wednesday-homecoming-gate'].text, /if it starts sticking/i);
});

test('Thursday batter conversation does not schedule an unimplemented next-day activity', () => {
  assert.match(story['thursday-homecoming'].text, /learn how she checks dosa batter sometime/i);
  assert.doesNotMatch(story['thursday-homecoming'].text, /help make dosa batter tomorrow/i);
  assert.match(story['thursday-homecoming-kitchen'].text, /batter should be thick enough/i);
  assert.equal(story['thursday-homecoming-kitchen'].next, 'friday-morning');
});

test('Week One story transitions never move backwards along a player-visible, flag-valid route', () => {
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  const periods = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];
  const moment = beat => days.indexOf(beat.day) * periods.length + periods.indexOf(beat.period);
  const pending = [{ id: 'prologue', flags: [] }];
  const visited = new Set();

  while (pending.length) {
    const current = pending.pop();
    const beat = story[current.id];
    assert.ok(beat, 'route points to missing scene ' + current.id);
    assert.ok(days.includes(beat.day), current.id + ' must declare its Week One day');
    assert.ok(periods.includes(beat.period), current.id + ' must declare its time period');
    const flags = addGateFlags(current.flags, beat.enterFlags ?? []);
    const key = current.id + '|' + [...flags].sort().join(',');
    if (visited.has(key)) continue;
    visited.add(key);

    const choices = availablePlayerChoices(beat, flags);
    const routes = choices.length
      ? choices.map(choice => ({
          id: choice.next,
          flags: addGateFlags(flags, (choice.effects ?? []).map(effect => effect.flag))
        }))
      : beat.next ? [{ id: beat.next, flags: [...flags] }] : [];

    for (const route of routes) {
      const target = story[route.id];
      assert.ok(target, current.id + ' points to missing scene ' + route.id);
      assert.ok(
        moment(target) >= moment(beat),
        current.id + ' (' + beat.day + ' ' + beat.period + ') must not lead backwards to ' + route.id + ' (' + target.day + ' ' + target.period + ')'
      );
      pending.push({ id: route.id, flags: [...route.flags] });
    }
  }
});


test('Monday arrival acknowledges the existing daily family check-ins without forcing a call', () => {
  assert.match(story['day-end'].text, /two new family check-ins, one from Amma and one from Nandini/i);
  assert.match(story['day-end'].text, /answer later/);
  assert.equal(story['day-end'].next, 'tuesday-breakfast');
  assert.ok(story['friday-end'].choices.some(choice => choice.next === 'friday-call-home'));
  assert.ok(story['friday-end'].choices.some(choice => choice.next === 'friday-personal-evening'));
  assert.ok(story['sunday-morning'].choices.some(choice => choice.next === 'sunday-home'));
});

test('neighbour-home fallback feedback uses natural wording for sit, help and play actions', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /action === 'sit'\s*\?\s*'You settle in at '/);
  assert.match(main, /action === 'help'\s*\?\s*'You lend a hand with '/);
  assert.match(main, /action === 'play'\s*\?\s*'You spend a little time playing at '/);
  assert.doesNotMatch(main, /action \+ 'ing at '/);
});

test('active neighbour-home visits survive save-slot reloads without bypassing room access', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const visits = await readFile(new URL('../src/world/neighbour-home-visits.ts', import.meta.url), 'utf8');
  assert.match(main, /state\.activeNeighbourVisit = getNeighbourHomeVisitSnapshot\(activeNeighbourVisit\)/);
  assert.match(main, /restoreNeighbourHomeVisitSnapshot\(candidate\.activeNeighbourVisit, restoredWorld\.dayIndex/);
  assert.match(main, /activeHomeLocation === restoredWorld\.locationId/);
  assert.match(main, /if \(activeNeighbourVisit\) \{\s*renderHomeExploration\(\);\s*\$\('#home-exploration-modal'\)\.hidden = false;/);
  assert.match(main, /activeNeighbourVisit = synchronizeNeighbourHomeVisitDay\(activeNeighbourVisit, state\.world\.dayIndex\)/);
  assert.match(visits, /canEnterNeighbourRoom\(room, access\)/);
});

test('entering a neighbour home records the visit number using the household-specific history key', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.ok(main.includes('getNextNeighbourHomeVisitNumber(state.flags, home.homeId, state.neighbourHomeVisitNumbers[home.homeId])'));
  assert.ok(main.includes('state.neighbourHomeVisitNumbers[home.homeId] = result.state.visitNumber'));
  assert.ok(main.includes('neighbourHomeVisitNumbers: normalizeNeighbourHomeVisitNumbers(candidate.neighbourHomeVisitNumbers, restoredFlagsWithTeaStallStock)'));
  assert.doesNotMatch(main, /visitPrefix/);
});

test('neighbour-home talk and door answers require a resident to be around at that moment', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const residents = main.indexOf('const residents = homeLocation\n    ? availableNeighbourHomeResidents(homeLocation).filter(resident => resident.homeRoomId === room.id)');
  const action = main.indexOf('applyNeighbourHomeVisitAction(activeNeighbourVisit, room.id, hotspot.id, action, residents.map(resident => resident.id))');
  assert.ok(residents >= 0 && action > residents, 'current resident availability must be passed into the shared action engine before recording the action');
  const visits = await readFile(new URL('../src/world/neighbour-home-visits.ts', import.meta.url), 'utf8');
  assert.match(visits, /neighbourHomeActionRequiresResident\(action\) && availableResidentIds\.length === 0/);
  assert.match(visits, /getMissingNeighbourHomeActionResidents\(hotspot, action, availableResidentIds\)\.length > 0/);
  assert.match(main, /Nobody is around to answer or talk just now/);
  assert.match(main, /function availableNeighbourHomeResidents[\s\S]*?person\.status === 'around'/);
});

test('only meaningful neighbour-home actions advance one world period', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const actionStart = main.indexOf('function performNeighbourHomeAction(action: NeighbourHomeAction): void');
  const actionEnd = main.indexOf('\nfunction renderWardrobe()', actionStart);
  const action = main.slice(actionStart, actionEnd);
  assert.match(action, /if \(neighbourHomeActionConsumesTime\(action\)\) \{\s*advanceWorldTimeWithinNeighbourHomeVisit\(\);/);

  const advanceStart = main.indexOf('function advanceWorldTimeWithinNeighbourHomeVisit(): void');
  const advanceEnd = main.indexOf('\nfunction performNeighbourHomeAction', advanceStart);
  assert.match(main.slice(advanceStart, advanceEnd), /state\.world = advanceWorldTime\(state\.world\)/);
});


test('every free-roam time advance keeps an active neighbour-home visit aligned with the world day', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const directAdvances = [...main.matchAll(/state\.world = advanceWorldTime\(state\.world\);/g)];
  assert.equal(directAdvances.length, 1, 'only the shared visit-aware helper may advance the world clock directly');
  const helperStart = main.indexOf('function advanceWorldTimeWithinNeighbourHomeVisit(): void');
  const helperEnd = main.indexOf('\nfunction performNeighbourHomeAction', helperStart);
  const helper = main.slice(helperStart, helperEnd);
  assert.match(helper, /state\.world = advanceWorldTime\(state\.world\)/);
  assert.match(main, /if \(state\.mode === 'free-roam' && advanceTime\) advanceWorldTimeWithinNeighbourHomeVisit\(\)/);

  const lines = main.split('\n');
  const callLines = lines.map((line, index) => line.includes('advanceWorldTimeWithinNeighbourHomeVisit();') ? index : -1).filter(index => index >= 0);
  assert.ok(callLines.length >= 10, 'the shared helper should cover the existing free-roam time-cost paths');
  for (const index of callLines) {
    assert.ok(lines.slice(index + 1, index + 9).some(line => line.trim() === 'save(true);'), 'time advance at line ' + (index + 1) + ' must persist the updated world and visit snapshot');
  }
});


test('bakery customer presence and window seating vary deterministically with the in-game period', async () => {
  const source = await readFile(new URL('../src/world/bakery.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const bakery = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const morningA = bakery.getBakeryCustomerPresence('MORNING', 0);
  const morningB = bakery.getBakeryCustomerPresence('MORNING', 1);
  const afternoon = bakery.getBakeryCustomerPresence('AFTERNOON', 0);
  const evening = bakery.getBakeryCustomerPresence('EVENING', 0);
  const night = bakery.getBakeryCustomerPresence('NIGHT', 0);
  assert.match(morningA.description, /student|neighbour/);
  assert.notEqual(morningA.seatingAvailable, morningB.seatingAvailable);
  assert.equal(afternoon.seatingAvailable, true);
  assert.equal(evening.seatingAvailable, false);
  assert.equal(night.seatingAvailable, false);
  assert.equal(bakery.getBakeryCustomerPresence('MORNING', -1).seatingAvailable, false);
});


test('festival choice and year-specific completion outcomes survive the general save cap', async () => {
  const source = await readFile(new URL('../src/world/calendar.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const calendar = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const festival = calendar.TOWN_FESTIVALS.find(item => item.id === 'rajyotsava');
  const event = calendar.getFestivalActivityEvent(festival, 2026);
  const flags = [
    ...Array.from({ length: 500 }, (_, index) => 'older:' + index),
    event.choices[0].flag,
    event.completeFlag
  ];
  const retained = calendar.retainFestivalActivityFlags(flags, flags.slice(0, 500));
  assert.ok(retained.includes(event.choices[0].flag));
  assert.ok(retained.includes(event.completeFlag));
});


test('daily place selector cannot travel into a closed business', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf("const places = $('#daily-places');");
  const end = main.indexOf("const place = townLocations.find", start);
  const placeSelector = main.slice(start, end);
  assert.match(placeSelector, /button\.disabled = openNow === false/);
  assert.match(placeSelector, /isPublicPlaceOpen\(place\.id, currentWorldPeriod\(state\.world\)\) === false/);
  assert.match(placeSelector, /toast\('That place is closed right now\.'\)/);
  const teaMapStart = main.indexOf("if (selectedMapLocation === 'tea')");
  const teaMapEnd = main.indexOf('function renderTeaStallRegulars', teaMapStart);
  const mapRoutes = main.slice(teaMapStart, teaMapEnd);
  assert.match(mapRoutes, /isPublicPlaceOpen\('tea', currentWorldPeriod\(state\.world\)\)/);
  assert.match(mapRoutes, /isPublicPlaceOpen\('provision', currentWorldPeriod\(state\.world\)\)/);
});


test('free-roam wait uses the shared single-period advancement path', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const waitStart = main.indexOf("$('#daily-wait-button').addEventListener('click', () => {");
  const waitEnd = main.indexOf("$('#daily-return-story')", waitStart);
  const wait = main.slice(waitStart, waitEnd);
  assert.equal((wait.match(/advanceWorldTimeWithinNeighbourHomeVisit\(\)/g) ?? []).length, 1);
  const advanceStart = main.indexOf('function advanceWorldTimeWithinNeighbourHomeVisit(): void');
  const advanceEnd = main.indexOf('\nfunction performNeighbourHomeAction', advanceStart);
  const advance = main.slice(advanceStart, advanceEnd);
  assert.match(advance, /state\.world = advanceWorldTime\(state\.world\)/);
  assert.match(advance, /finalizeWorldTimeAdvance\(\)/);
  assert.equal((main.match(/state\.world = advanceWorldTime\(state\.world\)/g) ?? []).length, 1);
});

test('the discovered Premium Boutique has a visible map entry with its own open-hours state', async () => {
  const [source, registry] = await Promise.all([
    readFile(new URL('../src/main.ts', import.meta.url), 'utf8'),
    readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8')
  ]);
  assert.match(registry, /id: 'boutique'.*access: 'enterable'/);
  const mapStart = source.indexOf('function renderTownMap(): void');
  const mapEnd = source.indexOf('function renderTownLife(): void', mapStart);
  const map = source.slice(mapStart, mapEnd);
  assert.match(map, /const canVisitBoutique = state\.flags\.includes\('visited-boutique'\)/);
  assert.match(map, /selected\.id === 'boutique' && canVisitBoutique/);
  assert.match(map, /selected\.id === 'boutique'[\s\S]*?visitButton\.disabled = !canVisitBoutique \|\| closedNow/);
  assert.match(source, /if \(selectedMapLocation === 'boutique'\)/);
  assert.match(source, /renderBoutique\(\);\s*\$\('#boutique-modal'\)\.hidden = false/);
});

test('Nandini’s Week One course remains an interest rather than a false enrollment', () => {
  const call = story['friday-call-nandini'].text;
  const hesitation = story['friday-nandini-course'].text;
  const discussion = story['friday-nandini-course-talk'].text;
  const interest = story['friday-nandini-course-interest'].text;
  const plan = story['friday-nandini-course-plan'].text;
  assert.match(call, /short weekend course/i);
  assert.match(call, /week is less busy/i);
  assert.doesNotMatch(call, /first session is tomorrow|has not enrolled/i);
  assert.match(hesitation, /first session is tomorrow, and I still have not enrolled/i);
  assert.match(hesitation, /stick with it after the first weekend/i);
  assert.match(discussion, /laptop screen comes into view/i);
  assert.match(discussion, /course page shows a short weekend course/i);
  assert.match(interest, /If I sign up, I’ll tell you how the first session went/i);
  assert.match(plan, /reminder in her calendar to decide before registration closes/i);
  assert.doesNotMatch([call, hesitation, discussion, interest, plan].join(' '), /I just signed up|she has signed up|she has enrolled|she attended the first session/i);
});

test('Arjun’s Friday call answers either closing response before Saturday', () => {
  const call = story['friday-call-arjun'];
  assert.deepEqual(call.choices.map(choice => choice.next), [
    'friday-call-arjun-settled',
    'friday-call-arjun-busy'
  ]);
  assert.match(story['friday-call-arjun-settled'].text, /Good\. Let the place get familiar at its own speed/i);
  assert.match(story['friday-call-arjun-busy'].text, /deadlines landed together/i);
  for (const id of ['friday-call-arjun-settled', 'friday-call-arjun-busy']) {
    assert.equal(story[id].next, 'saturday-morning');
    assert.equal(story[id].day, 'FRIDAY');
    assert.equal(story[id].period, 'NIGHT');
  }
});


test('Friday personal veranda respects the earlier Saturday plan conversation', () => {
  assert.match(story['friday-personal-veranda'].text, /Nobody asks me to revisit tomorrow's plan/i);
  assert.doesNotMatch(story['friday-personal-veranda'].text, /Nobody asks what I am doing tomorrow/i);
  assert.equal(story['friday-personal-veranda'].next, 'saturday-morning');
});

 
test('Chapter One choice inventory reflects the consolidated shared menus', () => {
  const choiceBeats = Object.values(story).filter(beat => Array.isArray(beat.choices));
  const optionCount = choiceBeats.reduce((total, beat) => total + beat.choices.length, 0);
  assert.equal(Object.keys(story).length, 273);
  assert.equal(choiceBeats.length, 76);
  assert.equal(optionCount, 213);
});
