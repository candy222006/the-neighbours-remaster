import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('Last Stand exposes touch controls on coarse-pointer devices regardless of viewport width', () => {
  assert.match(css, /@media\s*\(hover:\s*none\)\s*and\s*\(pointer:\s*coarse\)/);
  assert.match(css, /\.last-stand-mobile\s*\{\s*display:\s*flex;/);
});

test('Last Stand keeps touch actions at Android-friendly minimum target sizes', () => {
  assert.match(css, /\.last-stand-controls button,[\s\S]*?min-width:\s*44px;\s*min-height:\s*44px;/);
});

test('Last Stand has a compact landscape layout for short phone screens', () => {
  assert.match(css, /\(orientation:\s*landscape\)/);
  assert.match(css, /height:\s*min\(42vh,\s*230px\)/);
});

test('fire and movement pointers are captured and released independently', () => {
  assert.match(main, /fire\.setPointerCapture\(e\.pointerId\)/);
  assert.match(main, /stick\.setPointerCapture\(e\.pointerId\)/);
  assert.match(main, /e\.pointerId===firePointer/);
  assert.match(main, /lostpointercapture/);
});

test('touch controls are released when the app loses visibility or focus', () => {
  assert.match(main, /window\.addEventListener\('blur',releaseControls\)/);
  assert.match(main, /document\.addEventListener\('visibilitychange',visibilityChange\)/);
});
