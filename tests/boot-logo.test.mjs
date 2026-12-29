import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const main=await readFile(new URL('../src/main.ts',import.meta.url),'utf8');
const css=await readFile(new URL('../src/style.css',import.meta.url),'utf8');
const logo=await readFile(new URL('../public/assets/branding/the-neighbours-animated-logo.svg',import.meta.url),'utf8');
test('boot screen uses the dedicated game logo instead of a plain text placeholder',()=>{
 assert.match(main,/boot-game-logo/);
 assert.match(main,/the-neighbours-animated-logo\.svg/);
 assert.doesNotMatch(main,/boot-mark">THE/);
});
test('logo carries bespoke neighbourhood artwork and its own motion',()=>{
 assert.match(logo,/<title[^>]*>The Neighbours<\/title>/);
 assert.match(logo,/NEIGHBOURS/);
 assert.match(logo,/<animate/);
 assert.match(logo,/rising sun|/i);
 assert.match(logo,/A LITTLE WORLD OF OUR OWN/);
});
test('logo has responsive entrance motion and reduced-motion fallback',()=>{
 assert.match(css,/@keyframes boot-logo-arrive/);
 assert.match(css,/\.boot-game-logo/);
 assert.match(css,/prefers-reduced-motion:reduce\)\{\.boot-game-logo\{animation:none\}\}/);
});
