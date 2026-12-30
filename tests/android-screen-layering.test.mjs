import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const mobile = await readFile(new URL('../src/mobile-layout.css', import.meta.url), 'utf8');
const base = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('mobile overrides preserve the native hidden attribute after modal styles load', () => {
  assert.match(base, /\[hidden\]\s*\{\s*display:\s*none\s*!important/);
  const modalRule = mobile.lastIndexOf('.modal {');
  const hiddenRule = mobile.lastIndexOf('[hidden] {');
  assert.ok(modalRule >= 0 && hiddenRule > modalRule, 'hidden override is applied after mobile modal rules');
  assert.match(mobile.slice(hiddenRule), /display:\s*none\s*!important/);
});

test('switching between phone and computer replaces the active environment', () => {
  const computerStart = main.indexOf('function openComputer(): void');
  const computerEnd = main.indexOf('function renderComputerDesktop(): void', computerStart);
  const phoneStart = main.indexOf('function openPhone(): void');
  const phoneEnd = main.indexOf('type PhoneFamilyCallCharacter', phoneStart);
  assert.ok(computerStart >= 0 && computerEnd > computerStart);
  assert.ok(phoneStart >= 0 && phoneEnd > phoneStart);
  assert.match(main.slice(computerStart, computerEnd), /\$\('#phone-modal'\)\.hidden = true/);
  assert.match(main.slice(phoneStart, phoneEnd), /\$\('#computer-modal'\)\.hidden = true/);
  assert.match(main.slice(phoneStart, phoneEnd), /stopBattleArena\(\)/);
  assert.match(main.slice(phoneStart, phoneEnd), /tideboundStop\(\)/);
});

test('phone and computer shells fit the landscape viewport and scroll only inside content panes', () => {
  assert.match(mobile, /\.phone-card,\s*\.computer-shell\s*\{[\s\S]*?height:\s*100dvh/);
  assert.match(mobile, /\.phone-app-content\s*\{[\s\S]*?min-height:\s*0[\s\S]*?overflow:\s*auto/);
  assert.match(mobile, /\.computer-app-view\s*\{[\s\S]*?min-height:\s*0[\s\S]*?overflow:\s*auto/);
  assert.match(mobile, /\.computer-desktop\s*\{[\s\S]*?grid-template-columns:\s*repeat\(4/);
});
