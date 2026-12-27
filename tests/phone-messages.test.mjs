import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/phone-messages.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const phone = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('player texts are stored in history and reconstructed per contact', () => {
  const one = phone.createPhoneTextHistoryEntry('meera', 'WEDNESDAY', 'EVENING', 'The light was lovely today.');
  const two = phone.createPhoneTextHistoryEntry('ananya', 'THURSDAY', 'MORNING', 'I can help on Saturday.');
  const history = ['old unrelated history', one, two];
  assert.deepEqual(phone.getPhoneTextMessages(history, 'meera'), [{
    contactId: 'meera', day: 'WEDNESDAY', period: 'EVENING', body: 'The light was lovely today.'
  }]);
  assert.deepEqual(phone.getPhoneTextMessages(history, 'missing'), []);
});

test('message encoding safely preserves separators and line breaks', () => {
  const body = 'First line | second line\nthird line';
  const entry = phone.createPhoneTextHistoryEntry('lakshmi', 'FRIDAY', 'NIGHT', body);
  assert.equal(phone.getPhoneTextMessages([entry], 'lakshmi')[0].body, body);
});

test('blank, oversized and malformed messages are rejected safely', () => {
  assert.equal(phone.createPhoneTextHistoryEntry('meera', 'MONDAY', 'MORNING', '  '), undefined);
  assert.equal(phone.createPhoneTextHistoryEntry('meera', 'MONDAY', 'MORNING', 'x'.repeat(501)), undefined);
  assert.deepEqual(phone.getPhoneTextMessages(['Phone text sent|meera|MONDAY|MORNING|%E0%A4%A'], 'meera'), []);
});
