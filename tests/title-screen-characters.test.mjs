import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const motion = await readFile(new URL('../src/animation/portrait-motion.ts', import.meta.url), 'utf8');

test('approved neighbour portraits remain available to story presentation and Ananya is the sole featured title character', () => {
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.ok(main.includes(`${key}: new URL('../art-bible/characters/${key}.png'`));
  }
  assert.ok(main.includes('data-menu-character-stage="title"'));
  assert.ok(main.includes('data-menu-character="ananya"'));
  assert.ok(main.includes('title-character-stage'));
  assert.ok(main.includes('data-menu-character-stage="boot"'));
  const titleScreen = main.split('id="title-screen"')[1]?.split('</section>')[0] ?? '';
  assert.equal((titleScreen.match(/data-menu-character="ananya"/g) ?? []).length, 1);
});

test('portrait expression and blink helpers remain available to character scenes', () => {
  assert.ok(main.includes('applyPortraitMotion(frame, characterKey)'));
  assert.ok(main.includes('startNaturalBlink(frame)'));
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.ok(motion.includes(`${key}: {`));
  }
});
