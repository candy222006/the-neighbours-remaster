import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/home-room-context.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const context = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('kettle, living-room window and garden bench receive distinct details across all four day periods', () => {
  const periods = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];
  for (const hotspotId of ['kettle', 'window-seat', 'garden-bench']) {
    const details = periods.map(period => context.getHomeHotspotTimeDetail(hotspotId, period));
    assert.ok(details.every(detail => typeof detail === 'string' && detail.length > 20));
    assert.equal(new Set(details).size, periods.length, hotspotId + ' should change across the day');
  }
});

test('unknown home hotspots keep their existing detail without a fabricated time variant', () => {
  assert.equal(context.getHomeHotspotTimeDetail('family-photograph', 'MORNING'), null);
  assert.equal(context.getHomeHotspotTimeDetail('unknown-hotspot', 'NIGHT'), null);
});

test('home exploration composes the current period detail into the selected hotspot description', () => {
  assert.match(main, /const period = currentWorldPeriod\(state\.world\)/);
  assert.match(main, /getHomeHotspotTimeDetail\(selected\.id, period\)/);
  assert.match(main, /selected\.detail \+ \(timeDetail \? ' ' \+ timeDetail : ''\)/);
});
