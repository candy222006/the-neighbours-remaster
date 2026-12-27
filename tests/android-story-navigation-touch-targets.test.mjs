import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('story choices and primary navigation have touch-sized hit areas', () => {
  const marker = '/* Android touch pass: story and primary navigation controls. */';
  const start = styles.lastIndexOf(marker);
  const block = start < 0 ? '' : styles.slice(start);
  assert.match(block, /\.topbar nav button/);
  assert.match(block, /\.choice-button/);
  assert.match(block, /\.primary-button/);
  assert.match(block, /min-height:44px/);
  assert.match(block, /touch-action:manipulation/);
});

test('story and navigation controls show keyboard focus', () => {
  const marker = '/* Android touch pass: story and primary navigation controls. */';
  const start = styles.lastIndexOf(marker);
  const block = start < 0 ? '' : styles.slice(start);
  assert.match(block, /:focus-visible/);
  assert.match(block, /outline:2px solid/);
});
