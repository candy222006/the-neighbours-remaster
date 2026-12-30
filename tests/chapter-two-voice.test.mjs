import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const screenplay = readFileSync('docs/CHAPTER-2-SCRIPT.md', 'utf8');

function playerFacingScenes(source) {
  const headings = [...source.matchAll(/^## (C2-\d{2}) — .+$/gm)];
  return {
    ids: headings.map((match) => match[1]),
    text: headings.map((match, index) => {
      const start = match.index;
      const end = headings[index + 1]?.index ?? source.length;
      return source.slice(start, end);
    }).join('\n')
  };
}

test('all Chapter Two screenplay scenes use Roman script for Kannada', () => {
  const scenes = playerFacingScenes(screenplay);
  assert.equal(scenes.ids.length, 63, 'keep the 61 required entries and two optional entries in the voice audit');
  assert.equal(new Set(scenes.ids).size, scenes.ids.length, 'scene headings must remain unique');
  assert.doesNotMatch(scenes.text, /[\u0C80-\u0CFF]/,
    'player-facing Kannada must not use Kannada Unicode script');
});

test('Chapter Two Romanised Kannada follows the shared simple-spelling and loanword guide', () => {
  const scenes = playerFacingScenes(screenplay);
  const nonPreferred = /\b(?:aaytaa|aaytu|haudu|tunbaa|beeku|naanu|neenu|thumba|aayta|hoogona|ii|haay|saari|saasive|beeda|glauvs|biskat|hoogoona|hoogoonavaa|hooguva|hoogi|kaanuttide|hagadare|badalaayitaa|bandiddiiyaa|badukideyaa|aagtideyaa|maadtiiyaa|parishiilisabahudaa|biiloo|nijavaagiyuu|iirulli|tunbikondittu|tunbide|phail|phoon|tenshan)\b/gi;
  const matches = [...scenes.text.matchAll(nonPreferred)].map((match) => match[0]);
  assert.deepEqual(matches, [],
    'use the shared voice guide spellings (for example, aytu, howdu, tumba, beda and normal English loanwords)');
});
