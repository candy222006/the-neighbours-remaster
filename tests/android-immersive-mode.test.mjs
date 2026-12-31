import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const activity = await readFile(new URL('../android/app/src/main/java/com/candy222006/theneighbours/MainActivity.java', import.meta.url), 'utf8');
const manifest = await readFile(new URL('../android/app/src/main/AndroidManifest.xml', import.meta.url), 'utf8');

test('Android host enforces landscape and immersive system-bar behaviour', () => {
  assert.match(manifest, /android:screenOrientation="landscape"/);
  assert.match(activity, /setRequestedOrientation\(ActivityInfo\.SCREEN_ORIENTATION_LANDSCAPE\)/);
  assert.match(activity, /WindowInsetsControllerCompat\.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE/);
  assert.match(activity, /controller\.hide\(WindowInsetsCompat\.Type\.systemBars\(\)\)/);
  assert.match(activity, /onWindowFocusChanged/);
  assert.match(activity, /hideSystemBars\(\);/);
  assert.doesNotMatch(activity, /setOnApplyWindowInsetsListener/);
});
