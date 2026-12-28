import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('contact directory only exposes private chats backed by an existing thread', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('const phoneContacts:');
  const end = main.indexOf('const phoneThreads:', start);
  const contacts = main.slice(start, end);
  for (const id of ['lakshmi', 'nandini', 'ananya', 'meera', 'devika']) {
    assert.match(contacts, new RegExp("id: '" + id + "'.*privateChat: true"));
  }
  for (const id of ['raghav', 'arjun']) {
    assert.match(contacts, new RegExp("id: '" + id + "'.*privateChat: false"));
  }
  assert.match(main, /if \(contact\.privateChat === true\)/);
});

test('all four family voice-call controls remain available independently of private chat support', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('const phoneContacts:');
  const end = main.indexOf('const phoneThreads:', start);
  const contacts = main.slice(start, end);
  for (const id of ['lakshmi', 'raghav', 'nandini', 'arjun']) {
    assert.match(contacts, new RegExp("id: '" + id + "'.*callCharacter: '" + id + "'"));
  }
  assert.match(main, /if \(contact\.callCharacter\)/);
});
