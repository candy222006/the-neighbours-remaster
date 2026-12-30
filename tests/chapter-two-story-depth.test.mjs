import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const screenplay = await readFile(new URL('../docs/CHAPTER-2-SCRIPT.md', import.meta.url), 'utf8');

function sceneById(id) {
  const lines = screenplay.split(/\\r?\\n/);
  const start = lines.findIndex(line => line.startsWith('## C2-' + id + ' —'));
  assert.ok(start >= 0, 'missing Chapter Two scene C2-' + id);
  const next = lines.findIndex((line, index) => index > start && /^## C2-/.test(line));
  return lines.slice(start, next < 0 ? lines.length : next).join('\\n');
}

test('Chapter Two short mainline scenes contain distinct, player-facing development', () => {
  const rain = sceneById('23');
  assert.match(rain, /I take the wider approach rather than stepping across the wet groove/);
  assert.match(rain, /The view changes with where I stand/);

  const design = sceneById('49');
  assert.match(design, /If you had not seen the draft, what would you think was already decided/);
  assert.match(design, /What remains open/);

  const lesson = sceneById('73');
  assert.match(lesson, /The score is not what I'm measuring/);
  assert.match(lesson, /useful information about the kind of time it asks for/);

  const cafe = sceneById('79');
  assert.ok(cafe.indexOf('Some come between errands') < cafe.indexOf('Ananya comes in'),
    'the Nikhil-only café visit must stand on its own before the schedule-conditional group exchange');
  assert.match(cafe, /I check before I suggest it/);

  const model = sceneById('78');
  assert.match(model, /The sign disappears behind the cardboard building from that angle/);

  const report = sceneById('80');
  assert.match(report, /what I agreed to check/);
  assert.match(report, /The paving report has only been acknowledged/);
});
