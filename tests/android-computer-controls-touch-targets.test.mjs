import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('in-world computer toolbar and app actions have 44px touch targets', () => {
  const rule = styles.match(/\.computer-toolbar button,\s*\.computer-content-card>button,\s*\.computer-app-view>button,\s*\.computer-shell>footer button\{[^}]*\}/)?.[0] ?? '';
  assert.match(rule, /min-height:44px/);
  assert.match(rule, /touch-action:manipulation/);
});

test('in-world computer actions retain visible keyboard focus', () => {
  const rule = styles.match(/\.computer-toolbar button:focus-visible,\s*\.computer-content-card>button:focus-visible,\s*\.computer-app-view>button:focus-visible,\s*\.computer-shell>footer button:focus-visible\{[^}]*\}/)?.[0] ?? '';
  assert.match(rule, /outline:2px solid/);
});
