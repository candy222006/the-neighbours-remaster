import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const objectiveContent = await readFile(new URL('../src/world/objective-content.ts', import.meta.url), 'utf8');
const daily = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');

test('the phone exposes a My Plans view backed by the shared objective engine', () => {
  assert.match(main, /id: 'plans', label: 'MY PLANS'/);
  assert.match(main, /id="phone-plans-view"/);
  assert.match(main, /function renderPhonePlans\(/);
  assert.match(main, /getObjectiveStatus\(definition/);
  assert.match(main, /transitionObjective\(item\.definition/);
  assert.match(main, /getObjectiveDayIndex\(\)/);
});

test('Ananya’s invitation reply controls its commitment state and the activity is day-gated', () => {
  assert.match(main, /objectiveAction: 'accept'/);
  assert.match(main, /objectiveAction: 'decline'/);
  assert.match(main, /linkedStatus === 'active'/);
  assert.match(daily, /days\?: WorldDay\[\]/);
  assert.match(daily, /days: \['SATURDAY'\]/);
  assert.match(daily, /objective:ananya-lane-cleanup:accepted/);
});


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

test('Ananya invitation stays consistent from phone reply through My Plans, calendar, activity and journal', async () => {
  const [content, objectiveEngine, daily, personal] = await Promise.all([
    loadModuleGraph('src/world/objective-content.ts'),
    loadModuleGraph('src/world/objectives.ts'),
    loadModuleGraph('src/world/daily-loop.ts'),
    loadModuleGraph('src/world/personal-activities.ts')
  ]);
  const definition = content.OBJECTIVES.find(item => item.id === 'ananya-lane-cleanup');
  assert.ok(definition);
  const initialFlags = ['met-ananya'];
  assert.equal(objectiveEngine.getObjectiveStatus(definition, { flags: initialFlags, dayIndex: 12 }), 'available');
  assert.equal(daily.activitiesAt('lane', 'MORNING', initialFlags, 'SATURDAY', 12).some(item => item.id === definition.id), false);

  const accepted = objectiveEngine.transitionObjective(definition, { flags: initialFlags, dayIndex: 12 }, 'accept');
  assert.equal(accepted.ok, true);
  assert.equal(objectiveEngine.getObjectiveStatus(definition, { flags: accepted.flags, dayIndex: 12 }), 'active');
  assert.equal(daily.activitiesAt('lane', 'MORNING', accepted.flags, 'SATURDAY', 12).some(item => item.id === definition.id), true);

  const event = personal.getPersonalActivityEvent(definition.id);
  assert.ok(event);
  assert.equal(event.completeFlag, definition.completeWhen.anyFlags[0]);
  const completedFlags = [...accepted.flags];
  personal.applyPersonalActivityCompletionFlags(completedFlags, event, event.choices[0]);
  assert.equal(objectiveEngine.getObjectiveStatus(definition, { flags: completedFlags, dayIndex: 12 }), 'completed');
  const laneState = {
    ...daily.DEFAULT_WORLD_STATE,
    started: true,
    locationId: 'lane',
    dayIndex: 12,
    periodIndex: 0
  };
  assert.equal(daily.performDailyActivity(laneState, definition.id, completedFlags), null, 'completed lane activity cannot be repeated');
  const declined = objectiveEngine.transitionObjective(definition, { flags: initialFlags, dayIndex: 12 }, 'decline');
  assert.equal(declined.status, 'declined');
  assert.equal(daily.performDailyActivity(laneState, definition.id, declined.flags), null, 'declined invitation never unlocks the activity');
  assert.equal(objectiveEngine.getObjectiveStatus(definition, { flags: accepted.flags, dayIndex: 13 }), 'missed', 'an undecided invitation expires after its date');
  assert.equal(daily.performDailyActivity({ ...laneState, dayIndex: 13 }, definition.id, accepted.flags), null, 'the activity cannot be repeated after its scheduled day');

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const plansStart = main.indexOf('function renderPhonePlans(): void');
  const plansEnd = main.indexOf('function renderPhoneContacts(): void', plansStart);
  const plans = main.slice(plansStart, plansEnd);
  assert.match(plans, /getObjectiveStatus\(definition/);
  assert.match(plans, /transitionObjective\(item\.definition/);
  assert.match(plans, /recordJournalEntry\('activity', \(accepted \? 'Accepted: '/);
  assert.match(plans, /VIEW IN CALENDAR/);

  const calendarStart = main.indexOf('function getScheduledObjectivesForDate');
  const calendarEnd = main.indexOf('function recordJournalEntry', calendarStart);
  const calendar = main.slice(calendarStart, calendarEnd);
  assert.match(calendar, /getScheduledObjectivesForDay\(OBJECTIVES, dayIndex/);

  const activityStart = main.indexOf('function openPersonalActivity');
  const activityEnd = main.indexOf('function openCharacterArc', activityStart);
  const activityHandler = main.slice(activityStart, activityEnd);
  assert.match(activityHandler, /applyPersonalActivityCompletionFlags\(state\.flags, event, choice\)/);
  assert.match(activityHandler, /recordJournalEntry\(event\.category/);
});


test('save restoration preserves objective lifecycle flags and My Plans derives status from restored flags', () => {
  const restoreStart = main.indexOf('function restoreSave(raw: string): boolean');
  const restoreEnd = main.indexOf('\nfunction load()', restoreStart);
  const restore = main.slice(restoreStart, restoreEnd);
  assert.match(main, /retainObjectiveFlags/);
  assert.match(restore, /retainObjectiveFlags\(rawFlags, retainedFlags, OBJECTIVES\)/);
  assert.match(restore, /flags: restoredFlags/);
  assert.match(main, /JSON\.stringify\(state\)/);
  const plansStart = main.indexOf('function renderPhonePlans(): void');
  const plansEnd = main.indexOf('function renderPhoneContacts(): void', plansStart);
  assert.match(main.slice(plansStart, plansEnd), /getObjectiveStatus\(definition, \{ flags: state\.flags, dayIndex: getObjectiveDayIndex\(\) \}\)/);
});


test('calendar scheduled plans use the shared day-and-status resolver', () => {
  assert.match(main, /getScheduledObjectivesForDay\(OBJECTIVES, dayIndex, \{ flags: state\.flags, dayIndex: currentDayIndex \}\)/);
});


test('scheduled phone calendar commitments can open their canonical destination on the town map', () => {
  assert.match(objectiveContent, /locationId: 'lane'/);
  assert.match(main, /if \(plan\.locationId\)/);
  assert.match(main, /locationButton\.addEventListener\('click', \(\) => openObjectiveLocationOnMap\(plan\.locationId!\)\)/);
  assert.match(main, /renderTownMap\(\);[\s\S]*?\$\('#phone-modal'\)\.hidden = true;[\s\S]*?\$\('#town-map-modal'\)\.hidden = false;/);
  assert.match(main, /locationButton\.textContent = 'VIEW LOCATION ON MAP'/);
});


test('My Plans offers the same map destination handoff as the calendar for located commitments', () => {
  const plansStart = main.indexOf('function renderPhonePlans()');
  const plansEnd = main.indexOf('function renderPhoneContacts()', plansStart);
  const plans = main.slice(plansStart, plansEnd);
  assert.match(plans, /if \(item\.definition\.locationId\)/);
  assert.match(plans, /viewLocation\.textContent = 'VIEW LOCATION ON MAP'/);
  assert.match(plans, /openObjectiveLocationOnMap\(item\.definition\.locationId!\)/);
  assert.match(main, /function openObjectiveLocationOnMap\(locationId: typeof selectedMapLocation\)/);
});
