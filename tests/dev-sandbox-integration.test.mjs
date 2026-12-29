import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('developer sandbox snapshots and restores state without writing to save slots', () => {
  assert.match(source, /devOriginalState = JSON\.parse\(JSON\.stringify\(state\)\) as SaveData/);
  assert.match(source, /state = devOriginalState/);
  assert.match(source, /if \(devSandboxActive\) return true/);
  assert.match(source, /devSandboxActive = false/);
});

test('developer sandbox is invoked only from Vite development builds', () => {
  assert.match(source, /if \(import\.meta\.env\.DEV\)\s*\{\s*installDevDrawer/);
});

test('developer sandbox refuses to open during active cutscenes or typewriter dialogue', () => {
  assert.match(source, /!\$\('#title-screen'\)\.hidden \|\| activeCutscene \|\| isTyping/);
  assert.match(source, /leaveSandbox:[\s\S]*?activeCutscene\?\.skip\(\)/);
});
