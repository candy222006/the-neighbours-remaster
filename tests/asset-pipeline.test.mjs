import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { buildAssetManifest, resolveRuntimeAssetPath, resolveWebpTarget } from '../scripts/asset-pipeline.mjs';

test('asset manifest is sorted, stable and excludes its own manifest file', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'neighbours-assets-'));
  try {
    await mkdir(path.join(root, 'portraits'), { recursive: true });
    await writeFile(path.join(root, 'portraits', 'meera.webp'), '12345');
    await writeFile(path.join(root, 'background.svg'), '<svg/>');
    await writeFile(path.join(root, 'asset-manifest.json'), 'old');
    const manifest = await buildAssetManifest(root);
    assert.deepEqual(manifest.assets, [
      { path: 'background.svg', format: 'svg', bytes: 6 },
      { path: 'portraits/meera.webp', format: 'webp', bytes: 5 }
    ]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('asset paths cannot escape the runtime asset directory', () => {
  const root = path.join(os.tmpdir(), 'runtime-assets');
  assert.throws(() => resolveRuntimeAssetPath(root, '../art-bible/portrait.png'), /inside public\/assets/);
});

test('WebP conversion accepts raster runtime assets and never targets the source', () => {
  const root = path.join(os.tmpdir(), 'runtime-assets');
  const result = resolveWebpTarget(root, 'portrait.png');
  assert.equal(path.basename(result.output), 'portrait.webp');
  assert.notEqual(result.input, result.output);
  assert.throws(() => resolveWebpTarget(root, 'vector.svg'), /Only approved PNG\/JPG/);
  assert.throws(() => resolveWebpTarget(root, 'portrait.png', 'portrait.png'), /\.webp extension/);
});
