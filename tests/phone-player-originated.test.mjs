import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule() {
  const source = await readFile(new URL('../src/world/phone-player-originated.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const prerequisites = [
  'met-meera',
  'c2-47-complete',
  'c2-47-consent-respected',
  'c2-47-private-folder',
  'phone-conversation:v1:meera-c2-47:reply:reassure'
];
const scheduleAt = (day, period) => (_flags, candidateDay, candidatePeriod) =>
  candidateDay === day && candidatePeriod === period;

test('Meera player-originated conversation requires every exact C2-47 gate and one prior authored reply', async () => {
  const module = await loadModule();
  assert.equal(module.isMeeraPlayerConversationAvailable(prerequisites), true);
  for (const missing of prerequisites) {
    assert.equal(module.isMeeraPlayerConversationAvailable(prerequisites.filter(flag => flag !== missing)), false, missing);
  }
  const conflictingOutcome = [...prerequisites, 'c2-47-crop-review'];
  const conflictingReply = [...prerequisites, 'phone-conversation:v1:meera-c2-47:reply:support-time'];
  assert.equal(module.isMeeraPlayerConversationAvailable(conflictingOutcome), false);
  assert.equal(module.isMeeraPlayerConversationAvailable(conflictingReply), false);
});

test('opening send is immediate, one-time and schedules the first reply strictly after the send period', async () => {
  const module = await loadModule();
  const dueResolver = scheduleAt(2, 0);
  const started = module.startMeeraPlayerConversation(prerequisites, 'ask-selection', 0, 0, dueResolver);
  assert.ok(started);
  const state = module.getMeeraPlayerConversationState(started);
  assert.equal(state.stage, 'waiting-first-reply');
  assert.deepEqual(state.firstReplyDue, { dayIndex: 2, periodIndex: 0 });
  assert.equal(state.messages.length, 1);
  assert.equal(state.messages[0].body, 'Did the rest of the selection feel easier after you stepped away from it?');
  assert.equal(state.messages[0].delivery, 'sent');
  assert.equal(module.startMeeraPlayerConversation(started, 'leave-print-open', 0, 0, dueResolver), null);
  assert.equal(module.startMeeraPlayerConversation(prerequisites, 'unknown', 0, 0, dueResolver), null);
});

test('a pending reply skips busy windows and is delivered once at its stored due window', async () => {
  const module = await loadModule();
  const started = module.startMeeraPlayerConversation(prerequisites, 'leave-print-open', 0, 0, scheduleAt(2, 0));
  assert.ok(started);
  const storedDue = module.getMeeraPendingReplyDue(started);
  const unrelatedChanges = [...started, 'relationship:meera:trust:8', 'unrelated:flag'];
  assert.deepEqual(module.getMeeraPendingReplyDue(unrelatedChanges), storedDue);
  const early = module.deliverDueMeeraPlayerReply(started, 1, 3);
  assert.equal(early.changed, false);
  assert.equal(module.getMeeraPlayerConversationState(early.flags).stage, 'waiting-first-reply');
  const delivered = module.deliverDueMeeraPlayerReply(started, 2, 0);
  assert.equal(delivered.changed, true);
  const state = module.getMeeraPlayerConversationState(delivered.flags);
  assert.equal(state.stage, 'awaiting-second-choice');
  assert.equal(state.messages[1].body, 'Probably. Not because it has to be published. I may simply want to understand why I kept it aside.');
  assert.deepEqual(module.getUnreadMeeraPlayerMessages(delivered.flags).map(message => message.id), [
    'meera-c2-47-player-followup-01:first-reply'
  ]);
  assert.equal(module.deliverDueMeeraPlayerReply(delivered.flags, 2, 0).changed, false);
});

test('second-turn choices are branch-specific and schedule a distinct later final acknowledgement', async () => {
  const module = await loadModule();
  const started = module.startMeeraPlayerConversation(prerequisites, 'ask-selection', 0, 0, scheduleAt(1, 2));
  const delivered = module.deliverDueMeeraPlayerReply(started, 1, 2);
  assert.equal(module.chooseMeeraSecondResponse(delivered.flags, 'take-time', 1, 2, scheduleAt(3, 0)), null);
  const chosen = module.chooseMeeraSecondResponse(delivered.flags, 'not-public', 1, 2, scheduleAt(3, 0));
  assert.ok(chosen);
  const state = module.getMeeraPlayerConversationState(chosen);
  assert.equal(state.stage, 'waiting-final-reply');
  assert.deepEqual(state.finalReplyDue, { dayIndex: 3, periodIndex: 0 });
  assert.equal(state.messages[2].body, 'You don\'t have to make every photograph public to know it mattered.');
  assert.equal(module.deliverDueMeeraPlayerReply(chosen, 1, 2).changed, false);
  const final = module.deliverDueMeeraPlayerReply(chosen, 3, 0);
  assert.equal(final.changed, true);
  const completed = module.getMeeraPlayerConversationState(final.flags);
  assert.equal(completed.stage, 'complete');
  assert.equal(completed.messages[3].body, 'Exactly. Some photographs can stay with the person who took them. I think I am getting more comfortable with that.');
  assert.equal(module.deliverDueMeeraPlayerReply(final.flags, 4, 0).changed, false);
  assert.equal(module.chooseMeeraSecondResponse(final.flags, 'better-way', 4, 0, scheduleAt(5, 0)), null);
});

test('incoming read state is per message and survives save retention without leaking to another slot', async () => {
  const module = await loadModule();
  const started = module.startMeeraPlayerConversation(prerequisites, 'ask-selection', 0, 0, scheduleAt(1, 0));
  const first = module.deliverDueMeeraPlayerReply(started, 1, 0);
  const firstMessageId = 'meera-c2-47-player-followup-01:first-reply';
  const readFirst = module.markMeeraPlayerMessagesRead(first.flags, firstMessageId);
  assert.equal(module.getUnreadMeeraPlayerMessages(readFirst).length, 0);
  const chosen = module.chooseMeeraSecondResponse(readFirst, 'better-way', 1, 0, scheduleAt(2, 0));
  const final = module.deliverDueMeeraPlayerReply(chosen, 2, 0);
  assert.equal(module.getUnreadMeeraPlayerMessages(final.flags).length, 1);
  const slotTwo = [...prerequisites];
  assert.equal(module.getMeeraPlayerConversationState(slotTwo), null);
  const padded = [...Array.from({ length: 530 }, (_, index) => 'ordinary-flag-' + index), ...final.flags];
  const retained = module.retainMeeraPlayerConversationFlags(padded, padded.slice(0, 500));
  assert.ok(retained.includes('met-meera'));
  assert.equal(module.getMeeraPlayerConversationState(retained).stage, 'complete');
  assert.equal(module.getUnreadMeeraPlayerMessages(retained).length, 1);
  const readAll = module.markMeeraPlayerMessagesRead(retained);
  assert.equal(module.getUnreadMeeraPlayerMessages(readAll).length, 0);
  assert.equal(module.getUnreadMeeraPlayerMessages(retained).length, 1);
});

test('malformed or conflicting delivery records are discarded safely', async () => {
  const module = await loadModule();
  const valid = module.startMeeraPlayerConversation(prerequisites, 'ask-selection', 0, 0, scheduleAt(1, 0));
  assert.ok(valid);
  const stateFlag = valid.find(flag => flag.startsWith('phone-player-originated:v1:'));
  const conflicting = [...valid, stateFlag];
  assert.equal(module.getMeeraPlayerConversationState(conflicting), null);
  const retained = module.retainMeeraPlayerConversationFlags(conflicting, prerequisites);
  assert.equal(retained.some(flag => flag.startsWith('phone-player-originated:v1:')), false);
});

test('phone integration uses exact alert targets, existing schedule data and no journal/story side effects', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /deliverDueMeeraPlayerReply/);
  assert.match(main, /allScheduledPeople\(WORLD_DAYS\[dayIndex % WORLD_DAYS\.length\], WORLD_PERIODS\[periodIndex\]/);
  assert.match(main, /targetId: message\.id/);
  assert.match(main, /bubble\.dataset\.phoneTarget = message\.id/);
  assert.match(main, /markMeeraPlayerMessagesRead/);
  const renderer = main.slice(
    main.indexOf('function appendMeeraPlayerOriginatedConversation'),
    main.indexOf('function renderPrivatePhoneThreads')
  );
  assert.doesNotMatch(renderer, /recordJournalEntry|state\.history\.push|state\.relationships/);
  assert.match(main, /retainMeeraPlayerConversationFlags\(rawFlags, restoredFlagsWithPhoneConversations\)/);
});

test('Meera B1 retains its own final acknowledgement', async () => {
  const module = await loadModule();
  const started = module.startMeeraPlayerConversation(prerequisites, 'leave-print-open', 0, 0, scheduleAt(0, 2));
  const firstReply = module.deliverDueMeeraPlayerReply(started, 0, 2);
  const chosen = module.chooseMeeraSecondResponse(firstReply.flags, 'take-time', 0, 2, scheduleAt(1, 2));
  assert.ok(chosen);
  const final = module.deliverDueMeeraPlayerReply(chosen, 1, 2);
  assert.equal(module.getMeeraPlayerConversationState(final.flags).messages[3].body,
    'I will. It feels easier when I don\'t treat every unfinished decision as a problem to solve.');
});
