import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
const titleAsset = await readFile(new URL('../public/assets/animated/coastal-title.svg', import.meta.url), 'utf8');
const loadingAsset = await readFile(new URL('../public/assets/animated/coastal-loading.svg', import.meta.url), 'utf8');
const references = await readFile(new URL('../docs/THIRD-PARTY-MOTION-REFERENCES.md', import.meta.url), 'utf8');

test('title and boot screens load their local animated coastal assets', () => {
  assert.match(main, /src="\/assets\/animated\/coastal-title\.svg"/);
  assert.match(main, /src="\/assets\/animated\/coastal-loading\.svg"/);
  assert.match(main, /aria-hidden="true"/);
});

test('coastal title asset includes gently animated canopy, clouds and ambient motes', () => {
  assert.match(titleAsset, /<animateTransform/);
  assert.match(titleAsset, /<animate attributeName="cy"/);
  assert.match(titleAsset, /radialGradient/);
  assert.match(titleAsset, /<svg[^>]+viewBox="0 0 1600 900"/);
});

test('loading asset includes looping ocean motion and horizon light', () => {
  assert.match(loadingAsset, /<animate attributeName="d"/);
  assert.match(loadingAsset, /<circle[^>]+fill="url\(#sun\)"/);
  assert.match(loadingAsset, /<svg[^>]+viewBox="0 0 720 320"/);
});

test('motion layers remain decorative, local, lightweight and reduced-motion aware', () => {
  assert.match(styles, /\.title-coastal-art/);
  assert.match(styles, /\.boot-coastal-art/);
  assert.match(styles, /prefers-reduced-motion:reduce[\s\S]*?\.title-coastal-art,\.boot-coastal-art\{display:none\}/);
  assert.match(references, /Opus Motion Library/);
  assert.match(references, /MIT License/);
});
