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
  assert.match(styles, /@media screen and \\(orientation:landscape\\) and \\(max-height:560px\\)/);
  assert.match(styles, /\\.topbar nav\\{gap:clamp\\(5px,1\\.15vw,11px\\);flex-wrap:nowrap/);
  assert.match(styles, /\\.dialogue-panel\\{[^}]*max-height:43vh;overflow-y:auto/);
  assert.match(styles, /#dialogue\\{min-height:0;font-size:clamp\\(/);
});
