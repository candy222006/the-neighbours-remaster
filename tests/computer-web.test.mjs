import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/computer-web.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const web = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('local websites and pages have unique, internally consistent routes', () => {
  const siteIds = web.COMPUTER_WEBSITES.map(site => site.id);
  const pageIds = web.COMPUTER_WEB_PAGES.map(page => page.id);
  assert.equal(new Set(siteIds).size, siteIds.length);
  assert.equal(new Set(pageIds).size, pageIds.length);
  for (const site of web.COMPUTER_WEBSITES) {
    assert.ok(site.pageIds.length > 0);
    assert.ok(site.pageIds.every(id => web.getComputerWebPage(id)?.siteId === site.id));
  }
  for (const page of web.COMPUTER_WEB_PAGES) {
    assert.ok(web.getComputerWebsite(page.siteId));
    assert.ok(page.body.trim().length > 100);
    assert.ok((page.relatedPageIds ?? []).every(id => web.getComputerWebPage(id)));
  }
});

test('offline search ranks relevant content and safely handles empty or unmatched queries', () => {
  assert.deepEqual(web.searchComputerWeb('   '), []);
  const results = web.searchComputerWeb('photography composition');
  assert.ok(results.length > 0);
  assert.equal(results[0].id, 'frame-composition');
  assert.ok(web.searchComputerWeb('digital safety').some(page => page.id === 'learn-digital-safety'));
  assert.deepEqual(web.searchComputerWeb('no-such-topic-123'), []);
});

test('unknown website and page identifiers do not resolve to invented content', () => {
  assert.equal(web.getComputerWebsite('missing-site'), undefined);
  assert.equal(web.getComputerWebPage('missing-page'), undefined);
});

test('only known local-web read markers survive the general save-flag retention cap', () => {
  const flags = [...Array.from({ length: 600 }, (_, i) => 'ordinary-' + i), 'computer-web-read:learn-digital-safety', 'computer-web-read:unknown-page'];
  const retained = web.retainComputerWebReadFlags(flags, flags.slice(0, 500));
  assert.ok(retained.includes('computer-web-read:learn-digital-safety'));
  assert.ok(!retained.includes('computer-web-read:unknown-page'));
  assert.equal(new Set(retained).size, retained.length);
});

test('computer browser UI connects search, site navigation, reading history and time cost', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /function renderComputerBrowser[\s\S]*?container\.innerHTML = ''[\s\S]*?searchComputerWeb\(query\)/);
  assert.match(main, /renderComputerWebsite\(container, site\.id\)/);
  assert.match(main, /renderComputerWebPage\(container, pageId\)/);
  assert.match(main, /computer-web-read:' \+ page\.id/);
  assert.match(main, /recordJournalEntry\('personal', page\.title, page\.body\)/);
  assert.match(main, /advanceWorldTimeWithinNeighbourHomeVisit\(\)/);
  assert.match(main, /retainComputerWebReadFlags\(rawFlags/);
});
