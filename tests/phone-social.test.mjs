import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/phone-social.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const social = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('player comments are reconstructed only for their own neighbourhood post', () => {
  const first = social.createPhoneFeedCommentHistoryEntry('ananya-plants', 'MONDAY', 'EVENING', 'Those jasmine pots look lovely.');
  const second = social.createPhoneFeedCommentHistoryEntry('meera-light', 'TUESDAY', 'MORNING', 'That mist must have been beautiful.');
  const history = ['unrelated history', first, second];
  assert.deepEqual(social.getPhoneFeedComments(history, 'ananya-plants'), [{
    postId: 'ananya-plants', day: 'MONDAY', period: 'EVENING', body: 'Those jasmine pots look lovely.'
  }]);
  assert.deepEqual(social.getPhoneFeedComments(history, 'missing'), []);
});

test('comments preserve separators, unicode and line breaks', () => {
  const body = 'Lovely light | ಚೆನ್ನಾಗಿದೆ\nI would stop for a photo too.';
  const entry = social.createPhoneFeedCommentHistoryEntry('meera-light', 'FRIDAY', 'NIGHT', body);
  assert.equal(social.getPhoneFeedComments([entry], 'meera-light')[0].body, body);
});

test('blank, oversized and malformed comments are safely rejected', () => {
  assert.equal(social.createPhoneFeedCommentHistoryEntry('ananya-plants', 'MONDAY', 'MORNING', '  '), undefined);
  assert.equal(social.createPhoneFeedCommentHistoryEntry('ananya-plants', 'MONDAY', 'MORNING', 'x'.repeat(281)), undefined);
  assert.deepEqual(social.getPhoneFeedComments(['Phone feed comment|meera-light|FRIDAY|NIGHT|%E0%A4%A'], 'meera-light'), []);
});
