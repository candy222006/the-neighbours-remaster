import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const motion = await readFile(new URL('../src/animation/portrait-motion.ts', import.meta.url), 'utf8');

test('approved neighbour portraits remain available to story presentation but are not tiled across the title screen', () => {
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.match(main, new RegExp(`${key}: new URL\\('../art-bible/characters/${key}\\.png'`));
  }
  assert.doesNotMatch(main, /data-menu-character-stage="title"|title-character-stage/);
  assert.match(main, /data-menu-character-stage="boot"/);
});

test('portrait expression and blink helpers remain available to character scenes', () => {
  assert.match(main, /applyPortraitMotion\\(frame, characterKey\\)/);
  assert.match(main, /startNaturalBlink\\(frame\\)/);
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.match(motion, new RegExp(`^  ${key}: \\\\{`, 'm'));
  }
});
