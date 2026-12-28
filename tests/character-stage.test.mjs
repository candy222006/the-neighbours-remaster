import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const stage = await readFile(new URL('../src/animation/character-stage.ts', import.meta.url), 'utf8');
const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('cutscene character stage reuses existing nodes for stable movement and caption updates', () => {
  assert.match(stage, /renderCharacterStage/);
  assert.match(stage, /startNaturalBlink\(frame\)/);
  assert.match(stage, /stopBlink\(child\)/);
  assert.match(stage, /data\.stageCharacter === actor\.id/);
  assert.match(stage, /frame\.style\.left = clampPercent\(actor\.x\)/);
  assert.match(stage, /frame\.style\.bottom = clampPercent\(actor\.y\)/);
  assert.match(stage, /if \(image\.getAttribute\('src'\) !== asset\) image\.src = asset/);
});

test('Ananya cutscene uses the shared stage adapter and clears it after completion', () => {
  assert.match(main, /renderCharacterStage\(stage, cutsceneState\.characters, portraitAssets\)/);
  assert.match(main, /getCharacterStageActor\(stage, step\.id\)/);
  assert.match(main, /clearCharacterStage\(stage\)/);
  assert.doesNotMatch(main, /character\.classList\.add\('cutscene-character'\)/);
});

test('cutscene stage supports multiple positioned portraits and reduced-motion layouts', () => {
  assert.match(styles, /\.cutscene-character-stage/);
  assert.match(styles, /\.cutscene-stage-character/);
  assert.match(styles, /@media\(max-width:700px\)[\s\S]*?\.cutscene-stage-character/);
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)[\s\S]*?\.cutscene-stage-character/);
});
