import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('cinematic title menu preserves the established save and settings entry points', () => {
  for (const id of ['title-screen', 'start-button', 'continue-button', 'save-slots-button', 'title-settings-button', 'credits-button']) {
    assert.match(main, new RegExp('id="' + id + '"'));
  }
  assert.match(main, /id="save-slots-button">[\\s\\S]*?LOAD GAME/);
  assert.match(main, /id="continue-button" hidden>CONTINUE SAVED STORY/);
  assert.match(main, /id="start-button">[\\s\\S]*?NEW GAME/);
  assert.match(main, /\\$\\('#save-slots-button'\\)\\.addEventListener\\('click', \\(\\) => openSaveSlots\\('load'\\)\\)/);
  assert.match(main, /\\$\\('#start-button'\\)\\.addEventListener\\('click', \\(\\) => openSaveSlots\\('new'\\)\\)/);
});

test('boot screen waits for page load and then fades away without blocking the game', () => {
  assert.match(main, /id="boot-screen" role="status" aria-live="polite"/);
  assert.match(main, /document\\.readyState === 'complete'/);
  assert.match(main, /window\\.addEventListener\\('load', dismissBootScreen, \\{ once: true \\}\\)/);
  assert.match(main, /classList\\.add\\('is-ready'\\)/);
  assert.match(styles, /\\.boot-screen\\.is-ready\\{opacity:0;visibility:hidden;pointer-events:none\\}/);
  assert.match(styles, /@media\\(prefers-reduced-motion:reduce\\)/);
});

test('title screen uses one static local environment image and remains responsive', () => {
  assert.match(main, /titleBackdropAsset = new URL\\('..\\/art-bible\\/bg02_grandparents_living_room\\.png'/);
  assert.match(main, /class="title-scene-art" src="\\$\\{titleBackdropAsset\\}"/);
  assert.doesNotMatch(main, /coastal-title\\.svg|data-menu-character-stage="title"/);
  assert.match(styles, /\\.title-scene-art/);
  assert.match(styles, /\\.title-menu-panel/);
  assert.match(styles, /\\.title-world-note/);
  assert.match(styles, /@media\\(max-width:700px\\)/);
  assert.match(styles, /@media\\(max-width:430px\\)/);
  assert.match(styles, /@media\\(prefers-reduced-motion:reduce\\)/);
});
