import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('narrow Android screens keep the complete top navigation reachable by touch scrolling', () => {
  assert.match(styles, /@media\s*\(max-width:600px\)\s*\{[\s\S]*?\.topbar nav\{[^}]*overflow-x:auto/);
  assert.match(styles, /\.topbar nav button\{[^}]*min-height:44px/);
  assert.match(styles, /\.topbar nav\{[^}]*touch-action:pan-x/);
  assert.match(styles, /\.topbar nav::-webkit-scrollbar\{display:none\}/);
});

test('short landscape phones retain touch-sized navigation controls', () => {
  assert.match(styles, /orientation:landscape\)\s*and\s*\(max-height:560px\)\s*and\s*\(max-width:900px\)/);
  assert.match(styles, /\.topbar nav button\{min-height:44px;padding:0 4px\}/);
});
