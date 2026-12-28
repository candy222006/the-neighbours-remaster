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

const family = await loadModule('src/story/arcs/family.ts');
const personal = await loadModule('src/world/personal-activities.ts');
const world = await loadModule('src/world/daily-loop.ts');
const chapter = await loadModule('src/story/chapter-1.ts');

const plans = [
  {
    key: 'lakshmi',
    expected: [
      'lakshmi-arc-w2-walk',
      'lakshmi-arc-w3-recipe',
      'lakshmi-arc-w4-friendship',
      'lakshmi-arc-w5-memory',
      'lakshmi-arc-w6-own-rhythm'
    ],
    topics: [/evening walk/i, /recipe/i, /friendship/i, /grandparents.*home|old bench|brass lamp/i, /own plans|own routine/i]
  },
  {
    key: 'nandini',
    expected: [
      'nandini-arc-w2-course',
      'nandini-arc-w3-project',
      'nandini-arc-w4-time',
      'nandini-arc-w5-finish',
      'nandini-arc-w6-next'
    ],
    topics: [/first session/i, /room/i, /course/i, /finished/i, /creative/i]
  }
];

test('Lakshmi and Nandini each have five substantial, distinct stages across Weeks Two to Six', () => {
  for (const plan of plans) {
    let flags = [];
    for (let index = 0; index < plan.expected.length; index++) {
      const event = family.getFamilyCharacterArcEvent(plan.key, flags, index + 2);
      assert.ok(event, plan.key + ' should expose ' + plan.expected[index]);
      assert.equal(event.id, plan.expected[index]);
      assert.equal(event.character, plan.key);
      assert.equal(event.locationId, 'home');
      assert.equal(event.completeFlag, plan.key + '-arc-' + (index + 1) + '-complete');
      assert.ok(event.text.length >= 700, event.id + ' needs substantial story content');
      assert.match(event.text, plan.topics[index], event.id + ' should continue its established story thread');
      assert.ok(event.choices.length >= 3, event.id + ' needs meaningful conversational choices');
      assert.ok(event.choices.every(choice => choice.label.length > 12 && choice.response.length > 45));
      for (const choice of event.choices) {
        for (const effect of choice.effects) {
          assert.equal(effect.character, plan.key);
          assert.equal(Object.hasOwn(effect.changes ?? {}, 'chemistry'), false);
          assert.equal(Object.hasOwn(effect.changes ?? {}, 'affection'), false);
          assert.ok(effect.memory);
          assert.ok(effect.flag);
        }
      }
      flags.push(event.completeFlag);
    }
  }
});



test('Amma and Nandini use natural Kannada in their longer family-call arcs', () => {
  const hasKannada = value => [...value].some(character => {
    const point = character.codePointAt(0);
    return point >= 0x0C80 && point <= 0x0CFF;
  });
  const lakshmiWalk = family.getFamilyCharacterArcEvent('lakshmi', [], 2);
  const lakshmiRecipe = family.getFamilyCharacterArcEvent('lakshmi', ['lakshmi-arc-1-complete'], 3);
  const nandiniCourse = family.getFamilyCharacterArcEvent('nandini', [], 2);
  const nandiniProject = family.getFamilyCharacterArcEvent('nandini', ['nandini-arc-1-complete'], 3);
  const lakshmiFriendship = family.getFamilyCharacterArcEvent('lakshmi', ['lakshmi-arc-1-complete', 'lakshmi-arc-2-complete'], 4);
  const lakshmiMemory = family.getFamilyCharacterArcEvent('lakshmi', ['lakshmi-arc-1-complete', 'lakshmi-arc-2-complete', 'lakshmi-arc-3-complete'], 5);
  const lakshmiRhythm = family.getFamilyCharacterArcEvent('lakshmi', ['lakshmi-arc-1-complete', 'lakshmi-arc-2-complete', 'lakshmi-arc-3-complete', 'lakshmi-arc-4-complete'], 6);
  const nandiniTime = family.getFamilyCharacterArcEvent('nandini', ['nandini-arc-1-complete', 'nandini-arc-2-complete'], 4);
  const nandiniFinish = family.getFamilyCharacterArcEvent('nandini', ['nandini-arc-1-complete', 'nandini-arc-2-complete', 'nandini-arc-3-complete'], 5);
  const nandiniNext = family.getFamilyCharacterArcEvent('nandini', ['nandini-arc-1-complete', 'nandini-arc-2-complete', 'nandini-arc-3-complete', 'nandini-arc-4-complete'], 6);

  assert.ok(hasKannada(lakshmiWalk.choices[0].response), 'Amma’s walking conversation should code-switch naturally');
  assert.ok(hasKannada(lakshmiRecipe.text), 'Amma’s cooking conversation should include her familiar Kannada');
  assert.ok(hasKannada(nandiniCourse.text), 'Nandini’s course conversation should retain sibling-level code-switching');
  assert.ok(hasKannada(nandiniProject.choices[0].response), 'Nandini’s room-project response should sound like her everyday voice');
  assert.ok(hasKannada(lakshmiFriendship.choices[0].response), 'Amma’s friendship conversation should retain familiar spoken Kannada');
  assert.ok(hasKannada(lakshmiMemory.choices[0].response), 'Amma’s home-memory conversation should include a natural family phrase');
  assert.ok(hasKannada(lakshmiRhythm.choices[0].response), 'Amma’s final arc stage should preserve her everyday voice');
  assert.ok(hasKannada(nandiniTime.choices[0].response), 'Nandini’s busy-week conversation should sound like sibling speech');
  assert.ok(hasKannada(nandiniFinish.choices[1].response), 'Nandini’s finished-project conversation should retain her natural register');
  assert.ok(hasKannada(nandiniNext.choices[1].response), 'Nandini’s final arc stage should preserve her own voice');
});

test('family arc openings remain understandable when optional Week One calls are skipped', () => {
  const lakshmiFirst = family.getFamilyCharacterArcEvent('lakshmi', [], 2);
  const nandiniFirst = family.getFamilyCharacterArcEvent('nandini', [], 2);
  assert.doesNotMatch(lakshmiFirst.text, /mentioned last week/i);
  assert.match(nandiniFirst.text, /weekend design course/i);
  const laterFlags = [
    'nandini-arc-1-complete',
    'nandini-arc-2-complete',
    'nandini-arc-3-complete',
    'nandini-arc-4-complete'
  ];
  const nandiniLast = family.getFamilyCharacterArcEvent('nandini', laterFlags, 6);
  assert.match(nandiniLast.text, /how close she came to postponing the course/i);
  assert.doesNotMatch(nandiniLast.text, /remember the first call/i);
});

test('missed family-call stages remain available later instead of becoming permanently missable', () => {
  for (const plan of plans) {
    const missed = family.getFamilyCharacterArcEvent(plan.key, [], 6);
    assert.equal(missed.id, plan.expected[0]);
    const firstComplete = plan.key + '-arc-1-complete';
    const afterFirst = family.getFamilyCharacterArcEvent(plan.key, [firstComplete], 2);
    assert.equal(afterFirst, null, 'the next stage should respect its week gate');
    const nextWeek = family.getFamilyCharacterArcEvent(plan.key, [firstComplete], 3);
    assert.equal(nextWeek.id, plan.expected[1]);
  }
});

test('family-call activity still lets the player choose who to contact', () => {
  const event = personal.getPersonalActivityEvent('family-call');
  assert.ok(event);
  assert.deepEqual(event.choices.map(choice => choice.flag), [
    'personal-call-lakshmi',
    'personal-call-raghav',
    'personal-call-nandini',
    'personal-call-arjun'
  ]);
  assert.equal(world.activitiesAt('home', 'MORNING', []).some(activity => activity.id === 'family-call'), false);
  assert.equal(world.activitiesAt('home', 'EVENING', []).some(activity => activity.id === 'family-call'), true);
});

test('only Amma and Nandini are assigned continuing family arcs', async () => {
  assert.deepEqual(Object.keys(family).filter(key => key.startsWith('get')).sort(), ['getFamilyCallArcEvent', 'getFamilyCharacterArcEvent'].sort());
  assert.equal(family.getFamilyCharacterArcEvent('lakshmi', [], 2).speaker, 'Lakshmi');
  assert.equal(family.getFamilyCharacterArcEvent('nandini', [], 2).speaker, 'Nandini');
  const types = await readFile(new URL('../src/story/arcs/family.ts', import.meta.url), 'utf8');
  assert.match(types, /export type FamilyArcKey = 'lakshmi' \| 'nandini'/);
});

test('family arcs are connected to the family-call choice and People journal with version-nine save compatibility', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const familySource = await readFile(new URL('../src/story/arcs/family.ts', import.meta.url), 'utf8');
  const types = await readFile(new URL('../src/story/types.ts', import.meta.url), 'utf8');
  assert.match(main, /getFamilyCallArcEvent\(choice\.flag, state\.flags, state\.world\.week\)/);
  assert.match(familySource, /personal-call-lakshmi/);
  assert.match(familySource, /personal-call-nandini/);
  for (const key of ['lakshmi', 'raghav', 'nandini', 'arjun']) {
    assert.match(main, new RegExp(key + ': emptyStats\\(\\)'));
    assert.match(main, new RegExp(key + ': \\[\\]'));
    assert.match(main, new RegExp("relationshipFor\\('" + key + "'\\)"));
    assert.match(main, new RegExp("memoriesFor\\('" + key + "'\\)"));
    assert.match(main, new RegExp("key: '" + key + "'"));
  }
  assert.match(main, /Immediate family/);
  assert.match(types, /'lakshmi'.*'raghav'.*'nandini'.*'arjun'/);
  assert.match(main, /version: 12/);
});


test('Week One individual and group calls create family memories in the People journal', () => {
  const story = chapter.chapterOneStory;
  const individual = story['friday-call-home'].choices;
  const expected = ['nandini', 'arjun', 'lakshmi', 'raghav'];
  assert.deepEqual(individual.map(choice => choice.effects?.[0]?.character), expected);
  for (const choice of individual) {
    assert.ok(choice.effects[0].memory);
    assert.equal(Object.hasOwn(choice.effects[0].changes ?? {}, 'chemistry'), false);
    assert.equal(Object.hasOwn(choice.effects[0].changes ?? {}, 'affection'), false);
  }
  const groupCall = story['sunday-home'].choices.find(choice => choice.next === 'sunday-family-video-call');
  assert.deepEqual(groupCall.effects.map(effect => effect.character), ['lakshmi', 'raghav', 'nandini', 'arjun']);
  assert.ok(groupCall.effects.every(effect => effect.memory));
});

test('family arcs preserve the established Week One scenes and keep supporting family roles intact', async () => {
  const chapter = await readFile(new URL('../src/story/chapter-1.ts', import.meta.url), 'utf8');
  for (const id of [
    'friday-call-nandini', 'friday-nandini-course-talk',
    'friday-call-amma', 'friday-amma-walk',
    'friday-call-arjun', 'friday-call-appa',
    'sunday-family-video-call', 'sunday-family-call-nandini',
    'sunday-family-call-amma', 'sunday-family-call-close'
  ]) assert.match(chapter, new RegExp("'" + id + "'"));
});

test('family-call routing sends only Amma and Nandini into their continuing arcs', () => {
  assert.equal(family.getFamilyCallArcEvent('personal-call-lakshmi', [], 2).id, 'lakshmi-arc-w2-walk');
  assert.equal(family.getFamilyCallArcEvent('personal-call-nandini', [], 2).id, 'nandini-arc-w2-course');
  assert.equal(family.getFamilyCallArcEvent('personal-call-raghav', [], 6), null);
  assert.equal(family.getFamilyCallArcEvent('personal-call-arjun', [], 6), null);
  assert.equal(family.getFamilyCallArcEvent('unknown-family-choice', [], 6), null);

  const lakshmiFlags = ['lakshmi-arc-1-complete'];
  assert.equal(family.getFamilyCallArcEvent('personal-call-lakshmi', lakshmiFlags, 2), null);
  assert.equal(family.getFamilyCallArcEvent('personal-call-lakshmi', lakshmiFlags, 3).id, 'lakshmi-arc-w3-recipe');
});


test('every missed Amma and Nandini family-call stage remains catch-up eligible through Week Six', () => {
  for (const plan of plans) {
    let flags = [];
    for (const expectedId of plan.expected) {
      const event = family.getFamilyCharacterArcEvent(plan.key, flags, 6);
      assert.ok(event, plan.key + ' should still offer ' + expectedId + ' when earlier calls were missed');
      assert.equal(event.id, expectedId);
      flags = [...flags, event.completeFlag];
    }
    assert.equal(family.getFamilyCharacterArcEvent(plan.key, flags, 6), null,
      plan.key + ' should stop offering stages after all five are complete');
  }
});
