import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
const loadingAsset = await readFile(new URL('../public/assets/animated/coastal-loading.svg', import.meta.url), 'utf8');

test('title screen uses the local still environment artwork rather than a rotating or animated backdrop', () => {
  assert.ok(main.includes('bg02_grandparents_living_room.png'));
  assert.ok(main.includes('class="title-scene-art"'));
  assert.doesNotMatch(main, /coastal-title\.svg/);
  assert.ok(!styles.includes('.title-coastal-art{'));
  assert.ok(styles.includes('.title-scene-art'));
});

test('boot loading ambience remains local and reduced-motion aware', () => {
  assert.ok(main.includes("publicAssetUrl('./assets/animated/coastal-loading.svg')"));
  assert.ok(loadingAsset.includes('<animate attributeName="d"'));
  assert.ok(loadingAsset.includes('radialGradient'));
  assert.ok(styles.includes('@media(prefers-reduced-motion:reduce)'));
});
