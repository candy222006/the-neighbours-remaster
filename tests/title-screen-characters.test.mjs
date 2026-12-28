import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
const motion = await readFile(new URL('../src/animation/portrait-motion.ts', import.meta.url), 'utf8');

test('title and boot scenes use the three established neighbour portraits', () => {
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.match(main, new RegExp(`data-menu-character="${key}"`));
    assert.match(main, new RegExp(`${key}: new URL\\('../art-bible/characters/${key}\\.png'`));
  }
  assert.equal((main.match(/data-menu-character-stage=/g) ?? []).length, 2);
  assert.match(main, /data-menu-character-stage="title"/);
  assert.doesNotMatch(main, /class="title-coastal-art"/);
  assert.match(main, /data-menu-character-stage="boot"/);
});

test('menu portraits reuse calibrated face anchors and natural blink scheduling', () => {
  assert.match(main, /applyPortraitMotion\(frame, characterKey\)/);
  assert.match(main, /startNaturalBlink\(frame\)/);
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.match(motion, new RegExp(`^  ${key}: \\{`, 'm'));
  }
});

test('character staging has responsive idle motion and reduced-motion fallback', () => {
  assert.match(styles, /\.menu-character-stage/);
  assert.match(styles, /@keyframes menu-neighbour-breathe/);
  assert.match(styles, /@media\(max-width:700px\)/);
  assert.match(styles, /@media\(max-width:430px\)/);
  assert.match(styles, /@media\(max-width:700px\)[\s\S]*?\.title-character-stage\{display:none\}/);
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)[\s\S]*?\.menu-character-card,\.title-character-frame>img\{animation:none!important\}/);
});
