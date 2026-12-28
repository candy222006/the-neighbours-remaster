import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/objectives.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const objectives = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

const invitation = {
  id: 'ananya-garden-tea',
  kind: 'invitation',
  title: 'Tea in the garden',
  description: 'Ananya has invited you over for tea.',
  source: 'phone-private',
  requiredFlags: ['met-ananya'],
  requiresAcceptance: true,
  availableFromDay: 7,
  expiresAfterDay: 9
};

test('objectives remain locked until their authored requirements and date are met', () => {
  assert.equal(objectives.getObjectiveStatus(invitation, { flags: [], dayIndex: 8 }), 'locked');
  assert.equal(objectives.getObjectiveStatus(invitation, { flags: ['met-ananya'], dayIndex: 6 }), 'locked');
  assert.equal(objectives.getObjectiveStatus(invitation, { flags: ['met-ananya'], dayIndex: 7 }), 'available');
});

test('invitation acceptance, completion and decline are explicit and idempotent', () => {
  const context = { flags: ['met-ananya'], dayIndex: 7 };
  const accepted = objectives.transitionObjective(invitation, context, 'accept');
  assert.equal(accepted.ok, true);
  assert.equal(accepted.status, 'active');
  assert.deepEqual(accepted.flags, ['met-ananya', 'objective:ananya-garden-tea:accepted']);

  const completed = objectives.transitionObjective(invitation, { ...context, flags: accepted.flags }, 'complete');
  assert.equal(completed.ok, true);
  assert.equal(completed.status, 'completed');

  const repeated = objectives.transitionObjective(invitation, { ...context, flags: completed.flags }, 'complete');
  assert.equal(repeated.ok, false);
  assert.equal(repeated.reason, 'already-resolved');

  const declined = objectives.transitionObjective(invitation, context, 'decline');
  assert.equal(declined.status, 'declined');
  assert.ok(declined.flags.includes('objective:ananya-garden-tea:declined'));
});

test('acceptance-required invitations cannot be completed before acceptance', () => {
  const result = objectives.transitionObjective(invitation, { flags: ['met-ananya'], dayIndex: 7 }, 'complete');
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'acceptance-required');
  assert.equal(result.status, 'available');
});

test('expired invitations become missed without requiring a mutation or save migration', () => {
  assert.equal(objectives.getObjectiveStatus(invitation, { flags: ['met-ananya'], dayIndex: 10 }), 'missed');
  const flags = ['met-ananya'];
  assert.equal(objectives.getObjectiveStatus(invitation, { flags, dayIndex: 10 }), 'missed');
  assert.deepEqual(flags, ['met-ananya']);
});

test('completion can be derived from existing world/story flags', () => {
  const objective = {
    ...invitation,
    completeWhen: { anyFlags: ['visited-ananya-garden', 'ananya-garden-tea-finished'] }
  };
  assert.equal(
    objectives.getObjectiveStatus(objective, { flags: ['met-ananya', 'visited-ananya-garden'], dayIndex: 8 }),
    'completed'
  );
});

test('transitions reject locked or non-acceptance objectives', () => {
  const locked = objectives.transitionObjective(invitation, { flags: [], dayIndex: 8 }, 'accept');
  assert.equal(locked.ok, false);
  assert.equal(locked.reason, 'not-available');

  const activity = { ...invitation, id: 'take-a-walk', requiresAcceptance: false };
  const accept = objectives.transitionObjective(activity, { flags: ['met-ananya'], dayIndex: 8 }, 'accept');
  assert.equal(accept.ok, false);
});

test('scheduled objective days must fall within their availability and expiry window', () => {
  const valid = { ...invitation, scheduledDayIndex: 8 };
  assert.deepEqual(objectives.validateObjectiveDefinitions([valid]), []);

  const beforeAvailable = { ...valid, scheduledDayIndex: 6 };
  assert.ok(objectives.validateObjectiveDefinitions([beforeAvailable]).some(error => error.includes('scheduled before it becomes available')));

  const afterExpiry = { ...valid, scheduledDayIndex: 10 };
  assert.ok(objectives.validateObjectiveDefinitions([afterExpiry]).some(error => error.includes('scheduled after it expires')));

  const negative = { ...valid, scheduledDayIndex: -1 };
  assert.ok(objectives.validateObjectiveDefinitions([negative]).some(error => error.includes('invalid scheduled day')));
});

test('definition validation catches duplicate ids and invalid time windows', () => {
  const invalid = [
    invitation,
    { ...invitation, title: '', expiresAfterDay: 2 }
  ];
  const errors = objectives.validateObjectiveDefinitions(invalid);
  assert.ok(errors.some(error => error.includes('Duplicate objective id')));
  assert.ok(errors.some(error => error.includes('needs a title')));
  assert.ok(errors.some(error => error.includes('expires before')));
  assert.deepEqual(objectives.validateObjectiveDefinitions([invitation]), []);
});


test('objective lifecycle flags survive the general save flag-count cap and JSON save/load', () => {
  const initial = ['met-ananya'];
  const accepted = objectives.transitionObjective(invitation, { flags: initial, dayIndex: 7 }, 'accept');
  assert.equal(accepted.ok, true);
  const noisyFlags = [...initial, ...Array.from({ length: 499 }, (_, index) => 'older-flag:' + index), ...accepted.flags.filter(flag => flag.startsWith('objective:'))];
  const retained = objectives.retainObjectiveFlags(noisyFlags, noisyFlags.slice(0, 500), [invitation]);
  assert.ok(retained.includes('objective:ananya-garden-tea:accepted'));
  const saved = JSON.parse(JSON.stringify({ flags: retained }));
  assert.equal(objectives.getObjectiveStatus(invitation, { flags: saved.flags, dayIndex: 7 }), 'active');

  const completed = objectives.transitionObjective(invitation, { flags: saved.flags, dayIndex: 7 }, 'complete');
  const afterCompletion = objectives.retainObjectiveFlags(completed.flags, []);
  const restoredCompletion = JSON.parse(JSON.stringify({ flags: afterCompletion }));
  assert.equal(objectives.getObjectiveStatus(invitation, { flags: restoredCompletion.flags, dayIndex: 7 }), 'completed');
});

test('objective retention keeps only valid explicit lifecycle flags and removes duplicates', () => {
  const flags = [
    'objective:ananya-garden-tea:accepted',
    'objective:ananya-garden-tea:accepted',
    'objective:ananya-garden-tea:declined',
    'objective:bad id:accepted',
    'objective:unknown:maybe',
    'ordinary-world-flag'
  ];
  const retained = objectives.retainObjectiveFlags(flags, ['older-retained'], [invitation]);
  assert.deepEqual(retained, [
    'older-retained',
    'objective:ananya-garden-tea:accepted',
    'objective:ananya-garden-tea:declined'
  ]);
});


test('objective prerequisites and completion flags survive with their objective definition', () => {
  const definition = {
    ...invitation,
    completeWhen: { anyFlags: ['ananya-garden-tea-finished'] }
  };
  const flags = [
    'met-ananya',
    'objective:ananya-garden-tea:accepted',
    ...Array.from({ length: 500 }, (_, index) => 'later-flag:' + index),
    'ananya-garden-tea-finished'
  ];
  const retained = objectives.retainObjectiveFlags(flags, flags.slice(0, 500), [definition]);
  assert.ok(retained.includes('met-ananya'));
  assert.ok(retained.includes('objective:ananya-garden-tea:accepted'));
  assert.ok(retained.includes('ananya-garden-tea-finished'));
  assert.equal(objectives.getObjectiveStatus(definition, { flags: retained, dayIndex: 7 }), 'completed');
});


test('scheduled objectives appear only on their day while active or completed', () => {
  const scheduled = {
    ...invitation,
    scheduledDayIndex: 8,
    completeWhen: { anyFlags: ['garden-tea-finished'] }
  };
  const activeFlags = ['met-ananya', objectives.objectiveFlag(invitation.id, 'accepted')];
  assert.deepEqual(
    objectives.getScheduledObjectivesForDay([scheduled], 8, { flags: activeFlags, dayIndex: 7 }),
    [scheduled]
  );
  assert.deepEqual(
    objectives.getScheduledObjectivesForDay([scheduled], 7, { flags: activeFlags, dayIndex: 7 }),
    []
  );
  assert.deepEqual(
    objectives.getScheduledObjectivesForDay([scheduled], 8, { flags: activeFlags, dayIndex: 10 }),
    []
  );
  const completedFlags = [...activeFlags, 'garden-tea-finished'];
  assert.deepEqual(
    objectives.getScheduledObjectivesForDay([scheduled], 8, { flags: completedFlags, dayIndex: 10 }),
    [scheduled]
  );
  const declinedFlags = ['met-ananya', objectives.objectiveFlag(invitation.id, 'declined')];
  assert.deepEqual(
    objectives.getScheduledObjectivesForDay([scheduled], 8, { flags: declinedFlags, dayIndex: 7 }),
    []
  );
});


test('completion conditions remain completed after the invitation expiry day', () => {
  const objective = {
    ...invitation,
    completeWhen: { anyFlags: ['garden-tea-finished'] }
  };
  assert.equal(
    objectives.getObjectiveStatus(objective, { flags: ['met-ananya', 'garden-tea-finished'], dayIndex: 10 }),
    'completed'
  );
});


test('objective definitions reject destinations outside the canonical town registry', () => {
  const invalid = { ...invitation, locationId: 'not-a-town-place' };
  assert.ok(objectives.validateObjectiveDefinitions([invalid]).some(error => error.includes('unknown town location')));
  assert.deepEqual(objectives.validateObjectiveDefinitions([{ ...invitation, locationId: 'lane' }]), []);
});
