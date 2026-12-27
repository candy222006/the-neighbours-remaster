import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('phone app tabs provide Android-sized touch targets', () => {
  const rule = styles.match(/\.phone-app-tabs button\{[^}]*\}/g)?.at(-1) ?? '';
  assert.match(rule, /min-height:44px/);
  assert.match(rule, /touch-action:manipulation/);
});

test('phone app tabs expose keyboard focus clearly', () => {
  assert.match(styles, /\.phone-app-tabs button:focus-visible\{[^}]*outline:2px solid/);
});
