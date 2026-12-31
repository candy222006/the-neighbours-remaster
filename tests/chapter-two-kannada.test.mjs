import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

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


async function collectTypeScriptFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const child = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory);
    if (entry.isDirectory()) files.push(...await collectTypeScriptFiles(child));
    else if (entry.isFile() && entry.name.endsWith('.ts')) files.push(child);
  }
  return files;
}

test('Chapter Two runtime story sources contain no Kannada-script text', async () => {
  const files = await collectTypeScriptFiles(new URL('../src/story/', import.meta.url));
  const violations = [];
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    if (/[\\u0C80-\\u0CFF]/.test(source)) {
      violations.push(file.pathname);
    }
  }
  assert.deepEqual(violations, [], 'all player-facing Chapter Two Kannada must be Romanised in runtime sources');
});

test('Chapter Two follow-through does not expose author-only instructions or switch out of first person', async () => {
  const source = await readFile(new URL('../src/story/chapter-two-shared-space-followthrough.ts', import.meta.url), 'utf8');
  assert.match(source, /p\\[20\\]\\.split\\('\\\\n'\\)\\[0\\]/,
    'the attended C2-66 path must select only its player-facing question, not the missed-path instruction');
  assert.doesNotMatch(source, /Candy is not asked to collect observations|Nobody asks Candy to choose between them|Candy will be around the square again|Candy says that sounds easier|Nobody asks Candy to approve the wording/,
    'runtime narration must address Candy in first person');
  assert.match(source, /I am not asked to collect observations/);
  assert.match(source, /Nobody asks me to choose between them/);
});
