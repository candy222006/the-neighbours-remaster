import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import ts from 'typescript';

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
  const files = (await collectTypeScriptFiles(new URL('../src/story/', import.meta.url))).filter(file => !['family.ts', 'chapter-1.ts'].includes(file.pathname.split('/').pop()));
  const violations = [];
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    if (/[\u0C80-\u0CFF]/.test(source)) {
      violations.push(file.pathname);
    }
  }
  assert.deepEqual(violations, [], 'all player-facing Chapter Two Kannada must be Romanised in runtime sources');
});

test('Chapter Two follow-through does not expose author-only instructions or switch out of first person', async () => {
  const source = await readFile(new URL('../src/story/chapter-two-shared-space-followthrough.ts', import.meta.url), 'utf8');
  assert.match(source, /p\[20\]\.split\('\\n'\)\[0\]/,
    'the attended C2-66 path must select only its player-facing question, not the missed-path instruction');
  assert.doesNotMatch(source, /Candy is not asked to collect observations|Nobody asks Candy to choose between them|Candy will be around the square again/,
    'runtime narration must address Candy in first person');
  assert.match(source, /I am not asked to collect observations/);
  assert.match(source, /Nobody asks me to choose between them/);
});


test('C2-66 and C2-71 rendered text excludes author instructions and keeps Candy in first person', async () => {
  const source = await readFile(new URL('../src/story/chapter-two-shared-space-followthrough.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const followThrough = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

  const attendedFlags = ['c2-28-complete', 'met-ananya', 'met-meera', 'met-devika'];
  const first = followThrough.getChapterTwoFirstFollowThroughEvent(
    20, 1, 'square', attendedFlags, ['ananya', 'meera', 'devika']
  );
  assert.ok(first, 'C2-66 attended route should resolve');
  assert.match(first.event.text, /I ask whether this is what they expected to see/);
  assert.doesNotMatch(first.event.text, /Author-only|If Candy missed C2-28, use this alternate question|If at least two eligible residents are present/);

  const conclusionFlags = [...attendedFlags, 'c2-66-complete', 'c2-32-complete'];
  const group = followThrough.getChapterTwoTrialConclusionEvent(
    20, 2, 'square', conclusionFlags, ['ananya', 'devika']
  );
  assert.ok(group, 'C2-71 group route should resolve');
  assert.doesNotMatch(group.event.text, /Author-only|Nobody asks Candy|If exactly one eligible resident is present|Candy says/);
  assert.match(group.event.text, /Nobody asks me to approve the wording/);

  const single = followThrough.getChapterTwoTrialConclusionEvent(
    20, 2, 'square', conclusionFlags, ['ananya']
  );
  assert.ok(single, 'C2-71 single-resident route should resolve');
  assert.match(single.event.text, /the observation I passed on/);
  assert.doesNotMatch(single.event.text, /the observation he passed on|Author-only/);
});
