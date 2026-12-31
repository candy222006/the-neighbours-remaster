import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
const deferredAssets = JSON.parse(await readFile(new URL('../scripts/asset-deferred-references.json', import.meta.url), 'utf8'));
const assetManifest = JSON.parse(await readFile(new URL('../public/assets/asset-manifest.json', import.meta.url), 'utf8'));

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

test('boot screen reports essential artwork readiness and fades away without blocking the game', () => {
  assert.ok(main.includes('id="boot-screen" role="status" aria-live="polite"'));
  assert.ok(main.includes('role="progressbar" aria-label="Loading essential artwork"'));
  assert.ok(main.includes("'.boot-coastal-art, .boot-game-logo, .boot-character-stage img'"));
  assert.ok(main.includes('Preparing artwork'));
  assert.ok(main.includes('image.addEventListener(\'load\''));
  assert.ok(main.includes('image.addEventListener(\'error\''));
  assert.ok(main.includes('window.setTimeout(() => settle(image, true), 9000)'));
  assert.ok(main.includes("classList.add('is-ready')"));
  assert.ok(styles.includes('.boot-screen.is-ready'));
  assert.ok(styles.includes('@media(prefers-reduced-motion:reduce)'));
});

test('title and loading assets use deployment-relative public paths and no deleted backdrop', async () => {
  assert.ok(main.includes("const publicAssetUrl = (assetPath: string): string => new URL(assetPath, document.baseURI).href;"));
  assert.ok(main.includes("publicAssetUrl('./assets/animated/coastal-loading.svg')"));
  assert.ok(main.includes("publicAssetUrl('./assets/branding/the-neighbours-animated-logo.svg')"));
  assert.doesNotMatch(main, /bg02_grandparents_living_room[.]png/);
  assert.deepEqual(deferredAssets.references, [], 'removed title art must not remain in the deferred-reference allowlist');
  assert.deepEqual(assetManifest.deferredReferences, [], 'generated manifest must not retain the removed title art');
  await access(new URL('../public/assets/animated/coastal-loading.svg', import.meta.url));
  await access(new URL('../public/assets/branding/the-neighbours-animated-logo.svg', import.meta.url));
  assert.doesNotMatch(main, /src="\/assets\/(?:animated|branding)\//);
  assert.doesNotMatch(main, /coastal-title\.svg/);
  assert.match(main, /data-menu-character-stage="title"[\s\S]*?data-menu-character="ananya"/);
  for (const selector of ['.title-menu-panel', '.title-world-note', '.title-character-stage']) {
    assert.ok(styles.includes(selector), `missing title style: ${selector}`);
  }
  assert.ok(styles.includes('@media(max-width:700px)'));
  assert.ok(styles.includes('@media(max-width:430px)'));
  assert.ok(styles.includes('@media(prefers-reduced-motion:reduce)'));
});
