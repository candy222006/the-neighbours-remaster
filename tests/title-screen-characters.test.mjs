import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const motion = await readFile(new URL('../src/animation/portrait-motion.ts', import.meta.url), 'utf8');

test('character reference art is reserved for in-scene presentation, never title or loading wallpaper', () => {
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.ok(main.includes(`${key}: new URL('../art-bible/characters/${key}.png'`));
  }
  assert.doesNotMatch(main, /data-menu-character-stage="title"/);
  assert.doesNotMatch(main, /data-menu-character-stage="boot"/);
  assert.doesNotMatch(main, /data-menu-character="ananya"/);
  assert.doesNotMatch(main, /title-character-stage|boot-character-stage/);
});

test('portrait expression and blink helpers remain available to character scenes', () => {
  assert.ok(main.includes('applyPortraitMotion(frame, characterKey)'));
  assert.ok(main.includes('startNaturalBlink(frame)'));
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.ok(motion.includes(`${key}: {`));
  }
});
