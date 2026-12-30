import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const activity = await readFile(new URL('../app/src/main/java/com/theneighbours/remaster/MainActivity.java', import.meta.url), 'utf8');

test('Android Back closes the top layer before leaving its parent environment', () => {
  assert.match(main, /function handleAndroidBack\(\): string/);
  assert.match(main, /openModal\.id === 'phone-modal' && activePhoneTab !== 'home'/);
  assert.match(main, /activePhoneTab = 'home';\s*renderPhone\(\)/);
  assert.match(main, /openModal\.id === 'computer-modal' && !\$\('#computer-app-view'\)\.hidden/);
  assert.match(main, /renderComputerDesktop\(\);\s*return 'handled'/);
  assert.match(main, /nativeRuntimeWindow\.__handleAndroidBack = handleAndroidBack/);
});

test('closing phone or computer tears down its active game instead of leaving it running behind', () => {
  assert.match(main, /if \(modal\.id === 'phone-modal'\) \{[\s\S]*?stopBattleArena\(\)[\s\S]*?activePhoneTab = 'home'/);
  assert.match(main, /if \(modal\.id === 'computer-modal'\) \{[\s\S]*?stopBattleArena\(\)[\s\S]*?tideboundStop\(\)/);
  assert.match(main, /document\.querySelectorAll<HTMLElement>\('\.modal'\)[\s\S]*?closeModalSurface\(modal\)/);
});

test('mini-games pause for hidden documents, native overlays and other modal screens', () => {
  assert.match(main, /function isMiniGamePaused\(\): boolean/);
  assert.match(main, /document\.hidden \|\| nativePauseReasons\.size > 0/);
  assert.match(main, /modal\.id !== 'phone-modal' && modal\.id !== 'computer-modal'/);
  assert.match(main, /if \(isMiniGamePaused\(\)\) \{ clearInput\(\); last = now;/);
  assert.match(main, /if\(isMiniGamePaused\(\)\)\{releaseControls\(\);last=now;/);
});

test('Android wrapper intercepts modern system Back and routes it into the game screen stack', () => {
  assert.match(activity, /OnBackInvokedDispatcher\.PRIORITY_DEFAULT/);
  assert.match(activity, /window\.__handleAndroidBack/);
  assert.match(activity, /if \("\\\"exit\\\""\.equals\(result\)\) moveTaskToBack\(true\)/);
  assert.match(activity, /unregisterOnBackInvokedCallback/);
});

test('layout editor button can be dragged, clamped to safe bounds and remembered', () => {
  assert.match(activity, /editorButton\.setOnTouchListener\(createEditorDragListener\(\)\)/);
  assert.match(activity, /MotionEvent\.ACTION_MOVE/);
  assert.match(activity, /persistEditorButtonPosition\(params\)/);
  assert.match(activity, /putInt\("editorX"/);
  assert.match(activity, /putInt\("editorY"/);
  assert.match(activity, /safeInsetLeft/);
});

test('native activity and layout editor pause the game runtime while covering the WebView', () => {
  assert.match(activity, /setWebRuntimePauseReason\("activity", true\)/);
  assert.match(activity, /setWebRuntimePauseReason\("activity", false\)/);
  assert.match(activity, /setWebRuntimePauseReason\("layout-editor", true\)/);
  assert.match(activity, /setWebRuntimePauseReason\("layout-editor", false\)/);
});
