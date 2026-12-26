import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/story/arcs/youth.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const youth = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('Isha can be introduced at the Shetty home without a prior relationship flag', () => {
  const event = youth.getYouthCharacterArcEvent('TUESDAY', 'AFTERNOON', 'shetty-home', []);
  assert.equal(event?.id, 'isha-first-meeting');
  assert.equal(event?.completeFlag, 'met-isha');
});

test('Kabir can be introduced at the Shetty home without a prior relationship flag', () => {
  const event = youth.getYouthCharacterArcEvent('SATURDAY', 'AFTERNOON', 'shetty-home', []);
  assert.equal(event?.id, 'kabir-first-meeting');
  assert.equal(event?.completeFlag, 'met-kabir');
});

test('Rohan can be introduced at the Nayak home without a prior relationship flag', () => {
  const event = youth.getYouthCharacterArcEvent('TUESDAY', 'EVENING', 'nayak-home', []);
  assert.equal(event?.id, 'rohan-first-meeting');
  assert.equal(event?.completeFlag, 'met-rohan');
});

test('Tara can be introduced at the Nayak home without a prior relationship flag', () => {
  const event = youth.getYouthCharacterArcEvent('TUESDAY', 'AFTERNOON', 'nayak-home', []);
  assert.equal(event?.id, 'tara-first-meeting');
  assert.equal(event?.completeFlag, 'met-tara');
});


test('a younger character’s later arc does not start before the first meeting', () => {
  assert.equal(youth.getYouthCharacterArcEvent('SUNDAY', 'MORNING', 'shetty-home', [])?.id, undefined);
  assert.equal(youth.getYouthCharacterArcEvent('WEDNESDAY', 'EVENING', 'cafe', [])?.id, undefined);
  assert.equal(youth.getYouthCharacterArcEvent('SATURDAY', 'EVENING', 'square', [])?.id, undefined);
});
