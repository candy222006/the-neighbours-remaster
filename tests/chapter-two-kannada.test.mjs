import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('Chapter Two screenplay follows the shared Romanised Kannada spelling rules', async () => {
  const screenplay = await readFile(new URL('../docs/CHAPTER-2-SCRIPT.md', import.meta.url), 'utf8');
  assert.doesNotMatch(screenplay, /[\u0C80-\u0CFF]/, 'player-facing Kannada must use Roman letters only');
  assert.doesNotMatch(
    screenplay,
    /\b(?:aaytaa|aaytu|aayta|haudu|tunbaa|beeku|naanu|neenu|thumba|hoogona|hoogoona|hoogoonavaa|hooguva|hoogi|kaanuttide|hagadare|beeda|saasive|haay|saari|glauvs|biskat|phail|phoon|tenshan)\b/i,
    'Chapter Two must not reintroduce spellings rejected by the shared voice guide'
  );

  const c253 = screenplay.match(/^## C2-53\b[\s\S]*?(?=^## C2-54\b)/m)?.[0];
  assert.ok(c253, 'C2-53 must remain present in the screenplay');
  assert.match(c253, /\*\*DEVIKA:\*\* Aytu\./,
    'Devika’s C2-53 line must use the approved short spelling Aytu');
});
