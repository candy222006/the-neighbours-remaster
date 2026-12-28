import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/video-calls.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const videoCalls = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

const message = (character, dayIndex, prompt) => ({
  id: character + '-' + dayIndex,
  dayIndex,
  week: 1,
  weekday: 'FRIDAY',
  character,
  name: character === 'lakshmi' ? 'Lakshmi · Amma' : 'Nandini · Akka',
  prompt,
  replies: []
});

test('video call requires an explicit invitation in the latest authored check-in', () => {
  const messages = [
    message('lakshmi', 3, 'How is the house feeling now?'),
    message('lakshmi', 4, 'If you have a little time later, call me.'),
    message('nandini', 4, 'You do not have to wait until Friday to call, you know.')
  ];
  assert.equal(videoCalls.getVideoCallInvitation(messages, 'lakshmi').dayIndex, 4);
  assert.equal(videoCalls.getVideoCallInvitation(messages, 'nandini').dayIndex, 4);
});

test('a vague mention of someone planning to call is not an invitation', () => {
  const messages = [message('nandini', 4, 'I was going to call, but Amma got there first.')];
  assert.equal(videoCalls.getVideoCallInvitation(messages, 'nandini'), null);
});

test('a newer non-invitation closes the previous invitation window', () => {
  const messages = [
    message('lakshmi', 4, 'If you have a little time later, call me.'),
    message('lakshmi', 5, 'I went out for my walk before the rain.')
  ];
  assert.equal(videoCalls.getVideoCallInvitation(messages, 'lakshmi'), null);
});

test('a later authored video-call mention can invite the player', () => {
  const messages = [message('lakshmi', 16, 'I will show you the veranda on a video call when the light is nice.')];
  assert.equal(videoCalls.getVideoCallInvitation(messages, 'lakshmi').dayIndex, 16);
});

test('no check-in means no video-call invitation', () => {
  assert.equal(videoCalls.getVideoCallInvitation([], 'nandini'), null);
});
