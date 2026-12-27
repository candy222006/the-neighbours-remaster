import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/world/developer-tools.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const tools = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('developer money cheat records a unique ledger entry and leaves the input state unchanged', () => {
  const initial = { wallet: 500, inventory: {}, transactions: [] };
  const first = tools.grantDeveloperFunds(initial, 1000);
  assert.equal(first.ok, true);
  assert.equal(first.state.wallet, 1500);
  assert.equal(first.state.transactions[0].id, 'developer-cheat-income-1');
  assert.equal(first.state.transactions[0].balanceAfter, 1500);
  assert.deepEqual(initial, { wallet: 500, inventory: {}, transactions: [] });
  const second = tools.grantDeveloperFunds(first.state, 500);
  assert.equal(second.state.transactions[1].id, 'developer-cheat-income-2');
});

test('developer money cheat rejects unsafe amounts and wallet overflow atomically', () => {
  const initial = { wallet: 500, inventory: {}, transactions: [] };
  for (const amount of [0, -1, 1.5, 1_000_001, Number.NaN]) {
    assert.deepEqual(tools.grantDeveloperFunds(initial, amount), { ok: false, reason: 'invalid-amount' });
  }
  assert.deepEqual(tools.grantDeveloperFunds({ ...initial, wallet: Number.MAX_SAFE_INTEGER }, 1), {
    ok: false, reason: 'wallet-limit'
  });
});

test('relationship cheat changes only the selected stat and preserves the original book', () => {
  const stats = { familiarity: 1, trust: 2, chemistry: 3, affection: 4, respect: 5 };
  const book = { ananya: stats };
  const updated = tools.setDeveloperRelationshipStat(book, 'ananya', 'trust', 10);
  assert.deepEqual(updated.ananya, { ...stats, trust: 10 });
  assert.deepEqual(book.ananya, stats);
});

test('relationship cheat rejects unknown characters, stats and out-of-range values', () => {
  const book = { ananya: { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 } };
  assert.equal(tools.setDeveloperRelationshipStat(book, 'ananya', 'trust', 11), null);
  assert.equal(tools.setDeveloperRelationshipStat(book, 'ananya', 'trust', -1), null);
  assert.equal(tools.setDeveloperRelationshipStat(book, 'ananya', 'unknown', 5), null);
  assert.equal(tools.setDeveloperRelationshipStat(book, 'meera', 'trust', 5), null);
});
