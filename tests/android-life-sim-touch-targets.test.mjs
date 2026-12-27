import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('daily-life, shop and phone actions have 44px targets on touch devices', () => {
  const marker = '/* Android touch pass: daily-life, shop and phone interaction controls. */';
  const start = styles.lastIndexOf(marker);
  const block = start < 0 ? '' : styles.slice(start);
  assert.match(block, /\.store-goods button/);
  assert.match(block, /\.phone-reply-choices button/);
  assert.match(block, /\.home-hotspot-actions button/);
  assert.match(block, /\.market-product>button/);
  assert.match(block, /min-height:44px/);
  assert.match(block, /touch-action:manipulation/);
});

test('touch-device activity and shop controls keep keyboard focus visible', () => {
  const marker = '/* Android touch pass: daily-life, shop and phone interaction controls. */';
  const start = styles.lastIndexOf(marker);
  const block = start < 0 ? '' : styles.slice(start);
  assert.match(block, /:focus-visible/);
  assert.match(block, /outline:2px solid/);
});
