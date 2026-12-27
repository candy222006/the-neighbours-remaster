import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/computer.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const computer = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('computer offers project, offline reading and local file content', () => {
  assert.ok(computer.COMPUTER_TASKS.length >= 2);
  assert.ok(computer.COMPUTER_ARTICLES.length >= 3);
  assert.ok(computer.COMPUTER_FILES.length >= 3);
  assert.ok(computer.COMPUTER_ARTICLES.every(article => article.body.length > 250));
  assert.ok(computer.COMPUTER_FILES.every(file => file.content.length > 40));
});

test('computer content unlocks from established story encounters', () => {
  assert.ok(computer.COMPUTER_TASKS.some(task => task.requiresFlag === 'met-meera'));
  assert.ok(computer.COMPUTER_FILES.some(file => file.requiresFlag === 'met-meera'));
  assert.ok(computer.COMPUTER_FILES.some(file => !file.requiresFlag));
});

test('every computer task has a unique persistent completion flag', () => {
  const flags = computer.COMPUTER_TASKS.map(task => task.completionFlag);
  assert.equal(new Set(flags).size, flags.length);
  assert.ok(flags.every(flag => flag.startsWith('computer-task-')));
});


test('offline web directory contains linked local websites and useful pages', () => {
  assert.ok(computer.COMPUTER_WEBSITES.length >= 4);
  assert.ok(computer.COMPUTER_WEB_PAGES.length >= 8);
  for (const site of computer.COMPUTER_WEBSITES) {
    assert.ok(site.address.endsWith('.local'));
    assert.ok(site.pageIds.length > 0);
    assert.ok(site.pageIds.every(id => computer.getComputerWebPage(id)?.siteId === site.id));
  }
});

test('offline web search ranks relevant pages and ignores empty queries', () => {
  assert.deepEqual(computer.searchComputerWeb('   '), []);
  const results = computer.searchComputerWeb('photography composition');
  assert.ok(results.length > 0);
  assert.equal(results[0].id, 'frame-composition');
  assert.ok(results.every(page => page.body.length > 100));
});

test('website and page lookups reject unknown addresses without inventing content', () => {
  assert.equal(computer.getComputerWebsite('missing-site'), undefined);
  assert.equal(computer.getComputerWebPage('missing-page'), undefined);
});
