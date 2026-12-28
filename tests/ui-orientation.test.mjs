import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [styles, agents, design, readme] = await Promise.all([
  readFile(new URL('../src/style.css', import.meta.url), 'utf8'),
  readFile(new URL('../AGENTS.md', import.meta.url), 'utf8'),
  readFile(new URL('../docs/GAME-DESIGN.md', import.meta.url), 'utf8'),
  readFile(new URL('../README.md', import.meta.url), 'utf8')
]);

test('landscape is the canonical orientation across project guidance', () => {
  assert.match(agents, /Android-first, landscape-first/);
  assert.match(design, /First-person, landscape-first/);
  assert.match(readme, /Android-first, landscape-first/);
  assert.doesNotMatch(agents, /Android-first, portrait-friendly/);
  assert.doesNotMatch(design, /portrait-friendly/);
  assert.doesNotMatch(readme, /portrait-friendly/);
});

test('short landscape phone viewports receive a compact, readable scene layout', () => {
  assert.ok(styles.includes('@media screen and (orientation:landscape) and (max-height:560px)'));
  assert.ok(styles.includes('.topbar nav{gap:clamp(5px,1.15vw,11px);flex-wrap:nowrap'));
  assert.ok(styles.includes('max-height:43vh;overflow-y:auto'));
  assert.ok(styles.includes('#dialogue{min-height:0;font-size:clamp('));
});


test('short landscape modal panels fit the padded viewport and remain scrollable', () => {
  const landscape = styles.slice(styles.lastIndexOf('@media screen and (orientation:landscape) and (max-height:560px)'));
  assert.match(landscape, /\.modal > \*\{max-height:100%;overflow:auto\}/);
  assert.match(landscape, /\.daily-life-screen\{padding-left:max\(12px,env\(safe-area-inset-left\)\);padding-right:max\(12px,env\(safe-area-inset-right\)\)\}/);
});

test('short landscape layouts keep controls clear of horizontal display cutouts', () => {
  assert.ok(styles.includes('padding:0 max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left))'));
  assert.ok(styles.includes('left:max(12px,env(safe-area-inset-left))'));
  assert.ok(styles.includes('max(3vw,env(safe-area-inset-right))'));
  assert.ok(styles.includes('max(3vw,env(safe-area-inset-left))'));
  assert.ok(styles.includes('.bottom-bar{padding-left:max(12px,env(safe-area-inset-left));padding-right:max(12px,env(safe-area-inset-right))}'));
  assert.ok(styles.includes('.modal[class]{padding:max(20px,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) max(20px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left))}'));
  assert.ok(styles.includes('.cutscene-overlay{padding:max(18px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left))}'));
});


test('short landscape screens compact existing map, home, phone and computer panels', () => {
  assert.ok(styles.includes('.home-room-art{min-height:min(45vh,220px)}'));
  assert.ok(styles.includes('.town-map-art{min-height:min(42vh,210px)}'));
  assert.ok(styles.includes('.phone-messages{min-height:0;max-height:38vh}'));
  assert.ok(styles.includes('.phone-camera-preview{min-height:min(34vh,160px)}'));
  assert.ok(styles.includes('.computer-desktop{min-height:0;gap:7px;padding:10px}'));
  assert.ok(styles.includes('.computer-desktop-icon{min-height:64px;padding:8px 5px}'));
  assert.ok(styles.includes('.computer-app-view{min-height:0;max-height:54vh;padding:12px}'));
  assert.ok(styles.includes('.computer-mail-layout{min-height:0}'));
  assert.ok(styles.includes('.computer-notebook-editor textarea{min-height:110px}'));
  assert.ok(styles.includes('.computer-mail-compose textarea{min-height:100px}'));
});
