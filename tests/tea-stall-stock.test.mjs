import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

test('tea stall daily stock covers only its existing menu and varies gently by day', async () => {
  const stock = await loadModule('src/world/tea-stall-stock.ts');
  assert.deepEqual(stock.TEA_STALL_STOCK_ITEM_IDS, ['tea', 'coffee', 'bajji']);
  assert.equal(stock.getTeaStallBaseStock(0, 'tea'), 20);
  assert.equal(stock.getTeaStallBaseStock(1, 'tea'), 21);
  assert.equal(stock.getTeaStallBaseStock(0, 'coffee'), 16);
  for (let day = 0; day < 7; day++) {
    assert.ok(stock.getTeaStallBaseStock(day, 'tea') >= 20);
    assert.ok(stock.getTeaStallBaseStock(day, 'tea') <= 23);
    assert.ok(stock.getTeaStallBaseStock(day, 'coffee') >= 14);
    assert.ok(stock.getTeaStallBaseStock(day, 'coffee') <= 17);
    assert.ok(stock.getTeaStallBaseStock(day, 'bajji') >= 10);
    assert.ok(stock.getTeaStallBaseStock(day, 'bajji') <= 13);
  }
  assert.equal(stock.getTeaStallBaseStock(-1, 'tea'), 0);
  assert.equal(stock.getTeaStallBaseStock(0, 'unknown'), 0);
});

test('tea stall stock decrements per item and prevents overselling without mutating input flags', async () => {
  const stock = await loadModule('src/world/tea-stall-stock.ts');
  const flags = ['unrelated'];
  const base = stock.getTeaStallBaseStock(4, 'bajji');
  const first = stock.recordTeaStallPurchase(flags, 4, 'bajji', 3);
  assert.equal(first.ok, true);
  assert.equal(first.remaining, base - 3);
  assert.deepEqual(flags, ['unrelated']);
  assert.equal(stock.getTeaStallStockRemaining(first.flags, 4, 'bajji'), base - 3);
  assert.equal(stock.getTeaStallStockRemaining(first.flags, 4, 'tea'), stock.getTeaStallBaseStock(4, 'tea'));
  const oversell = stock.recordTeaStallPurchase(first.flags, 4, 'bajji', base);
  assert.deepEqual(oversell, { ok: false, reason: 'sold-out', flags: first.flags, remaining: base - 3 });
});

test('next in-game day restores the full daily batch independently of prior purchases', async () => {
  const stock = await loadModule('src/world/tea-stall-stock.ts');
  const bought = stock.recordTeaStallPurchase([], 3, 'coffee', 2);
  assert.equal(bought.ok, true);
  assert.equal(stock.getTeaStallStockRemaining(bought.flags, 3, 'coffee'), stock.getTeaStallBaseStock(3, 'coffee') - 2);
  assert.equal(stock.getTeaStallStockRemaining(bought.flags, 4, 'coffee'), stock.getTeaStallBaseStock(4, 'coffee'));
});

test('invalid tea stall purchases do not alter flags and current-day stock survives save retention', async () => {
  const stock = await loadModule('src/world/tea-stall-stock.ts');
  const flags = ['unrelated'];
  for (const quantity of [0, -1, 1.5, Number.NaN]) {
    const result = stock.recordTeaStallPurchase(flags, 2, 'tea', quantity);
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'invalid-quantity');
    assert.deepEqual(result.flags, flags);
  }
  const manyFlags = Array.from({ length: 600 }, (_, index) => 'ordinary-' + index);
  const bought = stock.recordTeaStallPurchase(manyFlags, 2, 'tea', 1);
  assert.equal(bought.ok, true);
  const retained = stock.retainTeaStallStockFlags(bought.flags, bought.flags.slice(0, 500), 2);
  assert.equal(stock.getTeaStallStockRemaining(retained, 2, 'tea'), stock.getTeaStallBaseStock(2, 'tea') - 1);
  assert.equal(stock.getTeaStallStockRemaining(retained, 3, 'tea'), stock.getTeaStallBaseStock(3, 'tea'));
});

test('tea stall UI displays stock, rechecks it and commits stock only after payment succeeds', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /import \{ getTeaStallStockRemaining, recordTeaStallPurchase, retainTeaStallStockFlags \} from '\.\/world\/tea-stall-stock'/);
  assert.match(main, /const remaining = getTeaStallStockRemaining\(state\.flags, state\.world\.dayIndex, button\.dataset\.teaOrder \?\? ''\)/);
  assert.match(main, /SOLD OUT TODAY/);
  assert.match(main, /recordTeaStallPurchase\(\[\.\.\.state\.flags\], state\.world\.dayIndex, item\.id, 1\)/);
  assert.ok(main.indexOf('recordTeaStallPurchase([...state.flags]') < main.indexOf('recordExpense(state.economy, item.price, item.name + \' at the tea stall\')'));
  assert.ok(main.indexOf('recordExpense(state.economy, item.price, item.name + \' at the tea stall\')') < main.indexOf('state.flags = stock.flags'));
  assert.match(main, /retainTeaStallStockFlags\(rawFlags, restoredFlagsWithRaviStoreStock, restoredWorld\.dayIndex\)/);
});
