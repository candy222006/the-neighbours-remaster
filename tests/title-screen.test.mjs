import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('cinematic title menu preserves the established save and settings entry points', () => {
  for (const id of ['title-screen', 'start-button', 'continue-button', 'save-slots-button', 'title-settings-button', 'credits-button']) {
    assert.ok(main.includes(`id="${id}"`), `missing title menu element: ${id}`);
  }
  assert.ok(main.includes('id="save-slots-button">'));
  assert.ok(main.includes('LOAD GAME'));
  assert.ok(main.includes('id="continue-button" hidden>CONTINUE SAVED STORY'));
  assert.ok(main.includes("$('#save-slots-button').addEventListener('click', () => openSaveSlots('load'))"));
  assert.ok(main.includes("$('#start-button').addEventListener('click', () => openSaveSlots('new'))"));
});

test('boot screen waits for page load and then fades away without blocking the game', () => {
  assert.ok(main.includes('id="boot-screen" role="status" aria-live="polite"'));
  assert.ok(main.includes("document.readyState === 'complete'"));
  assert.ok(main.includes("window.addEventListener('load', dismissBootScreen, { once: true })"));
  assert.ok(main.includes("classList.add('is-ready')"));
  assert.ok(styles.includes('.boot-screen.is-ready'));
  assert.ok(styles.includes('@media(prefers-reduced-motion:reduce)'));
});

test('title screen uses one static local environment image and remains responsive', () => {
  assert.ok(main.includes("titleBackdropAsset = new URL('../art-bible/bg02_grandparents_living_room.png'"));
  assert.ok(main.includes('class="title-scene-art" src="${titleBackdropAsset}"'));
  assert.doesNotMatch(main, /coastal-title\.svg|data-menu-character-stage="title"/);
  for (const selector of ['.title-scene-art', '.title-menu-panel', '.title-world-note']) {
    assert.ok(styles.includes(selector), `missing title style: ${selector}`);
  }
  assert.ok(styles.includes('@media(max-width:700px)'));
  assert.ok(styles.includes('@media(max-width:430px)'));
  assert.ok(styles.includes('@media(prefers-reduced-motion:reduce)'));
});
