import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
const loadingAsset = await readFile(new URL('../public/assets/animated/coastal-loading.svg', import.meta.url), 'utf8');

test('title screen uses the local still environment artwork rather than a rotating or animated backdrop', () => {
  assert.match(main, /bg02_grandparents_living_room\\.png/);
  assert.match(main, /class="title-scene-art"/);
  assert.doesNotMatch(main, /coastal-title\\.svg/);
  assert.doesNotMatch(styles, /\\.title-coastal-art\\s*\\{/);
  assert.match(styles, /\\.title-scene-art/);
});

test('boot loading ambience remains local and reduced-motion aware', () => {
  assert.match(main, /src="\\/assets\\/animated\\/coastal-loading\\.svg"/);
  assert.match(loadingAsset, /<animate attributeName="d"/);
  assert.match(loadingAsset, /radialGradient/);
  assert.match(styles, /@media\\(prefers-reduced-motion:reduce\\)/);
});
