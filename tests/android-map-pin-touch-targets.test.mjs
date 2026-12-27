import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('town map pins keep a 44px Android touch target with compact visual markers', () => {
  const touchTarget = styles.match(/\.map-pin\{[^}]*\}/g)?.at(-1) ?? '';
  const visualMarker = styles.match(/\.map-pin::before\{[^}]*\}/g)?.at(-1) ?? '';

  assert.match(touchTarget, /width:44px/);
  assert.match(touchTarget, /height:44px/);
  assert.match(touchTarget, /min-width:44px/);
  assert.match(touchTarget, /min-height:44px/);
  assert.match(touchTarget, /touch-action:manipulation/);
  assert.match(visualMarker, /width:29px/);
  assert.match(visualMarker, /height:29px/);
});

test('town map pins retain a visible keyboard focus indicator', () => {
  assert.match(styles, /\.map-pin:focus-visible\{[^}]*outline:2px solid/);
});
