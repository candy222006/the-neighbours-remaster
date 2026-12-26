import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/story/chapter-1.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const { chapterOneStory } = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('Chapter One keeps parenthetical English translations selective', () => {
  const translations = [...source.matchAll(/[\\u0C80-\\u0CFF][^()\\n]{0,260}\\([A-Z][^()\\n]{4,180}\\)/g)];
  assert.ok(translations.length <= 16, 'retain glosses only where they protect choice clarity or essential practical information');
});

test('every day of Week One includes natural Kannada in authored dialogue', () => {
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  for (const day of days) {
    const dialogue = Object.values(chapterOneStory)
      .filter(beat => beat.day === day && beat.speaker !== 'Narration')
      .map(beat => beat.text)
      .join(' ');
    assert.match(dialogue, /[\\u0C80-\\u0CFF]/, day + ' should retain spoken Kannada, not only English narration');
  }
});
