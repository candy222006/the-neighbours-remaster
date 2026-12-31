import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('title screen does not reference placeholder environment artwork', () => {
  assert.doesNotMatch(main, /bg02_grandparents_living_room[.]png/);
  assert.doesNotMatch(main, /class="title-scene-art"/);
  assert.doesNotMatch(main, /coastal-title\.svg|title-neighbourhood\.svg/);
  assert.ok(!styles.includes('.title-coastal-art{'));
  assert.ok(!styles.includes('.title-scene-art'));
  assert.match(styles, /title-screen\s*\{[\s\S]*background:[\s\S]*linear-gradient/);
});

test('boot presentation uses a minimum display duration and does not use character references as loading art', () => {
  assert.match(main, /minimumVisibleMs = 2400/);
  assert.match(main, /revealBootScreenWhenReady\(bootScreen\)/);
  assert.doesNotMatch(main, /coastal-loading\.svg|boot-character-stage/);
  assert.match(main, /the-neighbours-animated-logo\.svg/);
  assert.ok(styles.includes('@media(prefers-reduced-motion:reduce)'));
});
