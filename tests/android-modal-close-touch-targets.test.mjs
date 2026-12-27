import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('modal header close and leave controls have 44px Android touch targets', () => {
  const rule = styles.match(/\.modal header>button\{[^}]*\}/g)?.at(-1) ?? '';
  assert.match(rule, /min-width:44px/);
  assert.match(rule, /min-height:44px/);
  assert.match(rule, /touch-action:manipulation/);
});

test('modal header controls have a visible keyboard focus indicator', () => {
  assert.match(styles, /\.modal header>button:focus-visible\{[^}]*outline:2px solid/);
});
