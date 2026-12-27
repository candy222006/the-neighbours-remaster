import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/phone-reminders.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const reminders = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

const first = { id: 'reminder-1', date: '2026-06-18', title: 'Pick up the notebook', completed: false };
const second = { id: 'reminder-2', date: '2026-06-16', title: 'Call home', completed: false };

test('reminders are encoded in existing save flags and preserve unrelated flags', () => {
  const original = ['met-meera', 'another-system:flag'];
  const result = reminders.addPhoneReminder(original, first);
  assert.equal(result.added, true);
  assert.deepEqual(original, ['met-meera', 'another-system:flag']);
  assert.deepEqual(reminders.getPhoneReminders(result.flags), [first]);
  assert.ok(result.flags.includes('met-meera'));
  assert.ok(result.flags.includes('another-system:flag'));
});

test('reminders sort by date and then title without changing their stored identity', () => {
  const one = reminders.addPhoneReminder([], first);
  const two = reminders.addPhoneReminder(one.flags, second);
  assert.deepEqual(reminders.getPhoneReminders(two.flags).map(item => item.id), ['reminder-2', 'reminder-1']);
});

test('duplicate IDs and invalid reminder values are rejected atomically', () => {
  const one = reminders.addPhoneReminder([], first);
  for (const invalid of [
    { ...first, title: '   ' },
    { ...first, title: 'x'.repeat(81) },
    { ...first, date: '2026-02-30' },
    { ...first, date: 'not-a-date' },
    { ...first, id: '' }
  ]) {
    const result = reminders.addPhoneReminder(one.flags, invalid);
    assert.equal(result.added, false);
    assert.deepEqual(result.flags, one.flags);
  }
  assert.equal(reminders.addPhoneReminder(one.flags, first).added, false);
});

test('completion can be toggled in either direction and unknown IDs are no-ops', () => {
  const one = reminders.addPhoneReminder(['keep'], first);
  const completed = reminders.setPhoneReminderCompleted(one.flags, first.id, true);
  assert.equal(reminders.getPhoneReminders(completed)[0].completed, true);
  const reopened = reminders.setPhoneReminderCompleted(completed, first.id, false);
  assert.equal(reminders.getPhoneReminders(reopened)[0].completed, false);
  assert.deepEqual(reminders.setPhoneReminderCompleted(reopened, 'missing', true), reopened);
  assert.ok(reopened.includes('keep'));
});

test('removing one reminder leaves every unrelated flag and reminder intact', () => {
  const one = reminders.addPhoneReminder(['keep'], first);
  const two = reminders.addPhoneReminder(one.flags, second);
  const removed = reminders.removePhoneReminder(two.flags, first.id);
  assert.deepEqual(reminders.getPhoneReminders(removed), [second]);
  assert.ok(removed.includes('keep'));
  assert.deepEqual(reminders.removePhoneReminder(removed, 'missing'), removed);
});

test('malformed reminder flags are ignored and never destroy unrelated save data', () => {
  const flags = ['keep', 'phone-reminder:%E0%A4%A', 'phone-reminder:%7Bbad-json'];
  assert.deepEqual(reminders.getPhoneReminders(flags), []);
  const added = reminders.addPhoneReminder(flags, first);
  assert.equal(added.added, true);
  assert.ok(added.flags.includes('keep'));
  assert.ok(added.flags.includes('phone-reminder:%E0%A4%A'));
});
