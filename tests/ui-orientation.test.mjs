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


test('short landscape layouts keep controls clear of horizontal display cutouts', () => {
  const start = styles.indexOf('@media screen and (orientation:landscape) and (max-height:560px){');
  const end = styles.indexOf('\\n}', start);
  const landscape = start >= 0 && end > start ? styles.slice(start, end) : '';
  assert.ok(landscape.includes('padding:0 max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left))'));
  assert.ok(landscape.includes('left:max(12px,env(safe-area-inset-left))'));
  assert.ok(landscape.includes('max(3vw,env(safe-area-inset-right))'));
  assert.ok(landscape.includes('max(3vw,env(safe-area-inset-left))'));
  assert.ok(landscape.includes('.bottom-bar{padding-left:max(12px,env(safe-area-inset-left));padding-right:max(12px,env(safe-area-inset-right))}'));
  assert.ok(landscape.includes('.modal{padding:max(20px,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) max(20px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left))}'));
  assert.ok(landscape.includes('.cutscene-overlay{padding:max(18px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left))}'));
});
