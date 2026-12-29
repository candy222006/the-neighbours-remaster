import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/dev/dev-drawer.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
const { clampDevScore, setDevFlag } = await import(moduleUrl);

test('developer relationship values are bounded and non-finite input is safe', () => {
  assert.equal(clampDevScore(-4), 0);
  assert.equal(clampDevScore(12), 10);
  assert.equal(clampDevScore(4.5), 4.5);
  assert.equal(clampDevScore(Number.NaN), 0);
});

test('developer flag toggles are immutable, deduplicated and ignore blank names', () => {
  const original = ['met-ananya'];
  const enabled = setDevFlag(original, 'met-meera', true);
  assert.deepEqual(enabled, ['met-ananya', 'met-meera']);
  assert.deepEqual(original, ['met-ananya']);
  assert.deepEqual(setDevFlag(enabled, 'met-meera', true), enabled);
  assert.deepEqual(setDevFlag(enabled, 'met-ananya', false), ['met-meera']);
  assert.deepEqual(setDevFlag(enabled, '  ', true), enabled);
});

test('developer drawer is gated behind the Vite development constant', () => {
  assert.match(source, /if \(!import\.meta\.env\.DEV/);
  assert.match(source, /TEMPORARY · NOT SAVED/);
});
