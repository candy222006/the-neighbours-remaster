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

test('boot screen reports only its actual essential logo readiness and has a deliberate minimum display time', () => {
  assert.ok(main.includes('id="boot-screen" role="status" aria-live="polite"'));
  assert.ok(main.includes('role="progressbar" aria-label="Loading essential artwork"'));
  assert.ok(main.includes("'.boot-game-logo'"));
  assert.ok(main.includes('Preparing artwork'));
  assert.ok(main.includes('image.addEventListener(\'load\''));
  assert.ok(main.includes('image.addEventListener(\'error\''));
  assert.ok(main.includes('window.setTimeout(() => settle(image, true), 9000)'));
  assert.ok(main.includes('minimumVisibleMs = 6000'));
  assert.ok(main.includes("classList.add('is-ready')"));
  assert.ok(styles.includes('.boot-screen.is-ready'));
  assert.ok(styles.includes('@media(prefers-reduced-motion:reduce)'));
  assert.doesNotMatch(main, /boot-character-stage|coastal-loading\.svg/);
});

test('title and loading assets use deployment-relative logo path and retire placeholder environment art', async () => {
  assert.ok(main.includes("const publicAssetUrl = (assetPath: string): string => new URL(assetPath, document.baseURI).href;"));
  assert.ok(main.includes("publicAssetUrl('./assets/branding/the-neighbours-animated-logo.svg')"));
  assert.doesNotMatch(main, /bg02_grandparents_living_room[.]png/);
  assert.doesNotMatch(main, /coastal-loading\.svg|coastal-title\.svg|title-neighbourhood\.svg/);
  assert.doesNotMatch(main, /data-menu-character-stage="title"|data-menu-character-stage="boot"/);
  assert.deepEqual(deferredAssets.references, [], 'removed title art must not remain in the deferred-reference allowlist');
  assert.deepEqual(assetManifest.deferredReferences, [], 'generated manifest must not retain the removed title art');
  for (const removedAsset of ['../public/assets/animated/coastal-loading.svg', '../public/assets/animated/coastal-title.svg', '../public/assets/animated/title-neighbourhood.svg']) {
    await assert.rejects(access(new URL(removedAsset, import.meta.url)));
  }
  await access(new URL('../public/assets/branding/the-neighbours-animated-logo.svg', import.meta.url));
  assert.doesNotMatch(main, /src="\/assets\/(?:animated|branding)\//);
  assert.ok(styles.includes('.title-menu-panel'));
  assert.ok(styles.includes('.title-screen'));
  assert.ok(styles.includes('@media(max-width:700px)'));
  assert.ok(styles.includes('@media(max-width:430px)'));
  assert.ok(styles.includes('@media(prefers-reduced-motion:reduce)'));
});
