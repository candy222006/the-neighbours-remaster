import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const mobile = await readFile(new URL('../src/mobile-layout.css', import.meta.url), 'utf8');

test('game libraries are distinct: Last Stand is phone-only and Tidebound is computer-only', () => {
  const phoneStart = main.indexOf('function renderPhoneGames');
  const phoneEnd = main.indexOf('function renderPhone(): void', phoneStart);
  const phone = main.slice(phoneStart, phoneEnd);
  const pcStart = main.indexOf('function renderComputerArcade');
  const pcEnd = main.indexOf('function renderBattleArena', pcStart);
  const pc = main.slice(pcStart, pcEnd);
  assert.match(phone, /PHONE EXCLUSIVE/);
  assert.match(phone, /data-phone-play-last-stand/);
  assert.doesNotMatch(phone, /Tidebound|Harbour Days|renderComputerAdventure|renderComputerHarbour/);
  assert.match(pc, /COMPUTER EXCLUSIVE/);
  assert.match(pc, /data-play-tidebound/);
  assert.doesNotMatch(pc, /Last Stand|renderBattleArena/);
  assert.match(main, /id: 'harbour', title: 'HARBOUR DAYS'/);
});

test('gameplay menu exposes essential navigation and all menu actions have handlers', () => {
  for (const id of ['menu-map-button', 'menu-life-button', 'menu-inventory-button', 'menu-history-button', 'menu-people-button']) {
    assert.match(main, new RegExp('id="' + id + '"'));
    assert.match(main, new RegExp("\\$\\('#" + id + "'\\)\\.addEventListener"));
  }
  assert.match(main, /\$\('#menu-button'\)\.addEventListener\('click'/);
});

test('dense dialogue and choice scenes use an expanded landscape reader', () => {
  assert.match(main, /classList\.toggle\('is-dense', beat\.text\.length > 240 \|\| availableChoices\.length > 2\)/);
  assert.match(main, /classList\.toggle\('is-very-dense', beat\.text\.length > 380 \|\| availableChoices\.length > 4\)/);
  assert.match(mobile, /\.dialogue-wrap\.is-dense\s*\{\s*max-height:\s*74dvh/);
  assert.match(mobile, /\.dialogue-wrap\.is-very-dense\s*\{\s*max-height:\s*90dvh/);
  assert.match(mobile, /\.dialogue-wrap\.is-dense #dialogue\s*\{\s*font-size:/);
  assert.match(main, /dialogue\.style\.setProperty\('--dialogue-scale', String\(textScale\)\)/);
  assert.match(mobile, /var\(--dialogue-scale, 1\)/);
  assert.match(mobile, /\.dialogue-wrap\.is-very-dense #choices\s*\{\s*grid-template-columns: repeat\(2/);
});

test('landscape topbar keeps Phone and Menu visible while routing secondary actions through Menu', () => {
  assert.match(mobile, /\.topbar nav button:not\(#phone-button\):not\(#menu-button\)\s*\{\s*display:\s*none !important/);
  assert.match(mobile, /\.topbar nav #menu-button\s*\{[\s\S]*?position:\s*sticky/);
  assert.match(main, /id="menu-map-button"/);
  assert.match(main, /id="menu-calendar-button"/);
  assert.match(main, /id="menu-journal-button"/);
});
