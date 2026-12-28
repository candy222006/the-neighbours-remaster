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

test('Ravi Stores has deterministic, changing daily stock for its existing catalogue', async () => {
  const stock = await loadModule('src/world/ravi-store-stock.ts');
  assert.deepEqual(stock.RAVI_STORE_STOCK_ITEM_IDS, ['parle-g', 'good-day', 'mixture', 'soap', 'tea-powder', 'notebook', 'eggs', 'bread', 'rava']);
  assert.equal(stock.getRaviStoreBaseStock(0, 'parle-g'), 2);
  assert.equal(stock.getRaviStoreBaseStock(1, 'parle-g'), 3);
  assert.equal(stock.getRaviStoreBaseStock(0, 'good-day'), 4);
  for (const day of [0, 1, 2, 3, 4]) {
    for (const id of stock.RAVI_STORE_STOCK_ITEM_IDS) {
      assert.ok(stock.getRaviStoreBaseStock(day, id) >= 2);
      assert.ok(stock.getRaviStoreBaseStock(day, id) <= 6);
    }
  }
  assert.equal(stock.getRaviStoreBaseStock(-1, 'parle-g'), 0);
  assert.equal(stock.getRaviStoreBaseStock(0, 'unknown-item'), 0);
});

test('Ravi Stores stock decrements only after a valid recorded purchase and prevents overselling', async () => {
  const stock = await loadModule('src/world/ravi-store-stock.ts');
  const flags = ['unrelated-flag'];
  const base = stock.getRaviStoreBaseStock(4, 'soap');
  const first = stock.recordRaviStorePurchase(flags, 4, 'soap', 2);
  assert.equal(first.ok, true);
  assert.equal(first.remaining, base - 2);
  assert.equal(flags.length, 1);
  assert.equal(stock.getRaviStoreStockRemaining(first.flags, 4, 'soap'), base - 2);
  const oversell = stock.recordRaviStorePurchase(first.flags, 4, 'soap', base);
  assert.deepEqual(oversell, { ok: false, reason: 'sold-out', flags: first.flags, remaining: base - 2 });
  assert.equal(stock.getRaviStoreStockRemaining(first.flags, 4, 'soap'), base - 2);
});

test('daily restock is independent across world days and does not reuse yesterday purchases', async () => {
  const stock = await loadModule('src/world/ravi-store-stock.ts');
  const first = stock.recordRaviStorePurchase([], 3, 'notebook', 1);
  assert.equal(first.ok, true);
  assert.equal(stock.getRaviStoreStockRemaining(first.flags, 4, 'notebook'), stock.getRaviStoreBaseStock(4, 'notebook'));
  assert.equal(stock.getRaviStoreStockRemaining(first.flags, 3, 'notebook'), stock.getRaviStoreBaseStock(3, 'notebook') - 1);
});

test('invalid purchases preserve stock flags and current-day stock survives the generic save cap', async () => {
  const stock = await loadModule('src/world/ravi-store-stock.ts');
  const flags = ['unrelated-flag'];
  for (const quantity of [0, -1, 1.5, Number.NaN]) {
    const result = stock.recordRaviStorePurchase(flags, 2, 'parle-g', quantity);
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'invalid-quantity');
    assert.deepEqual(result.flags, flags);
  }
  const purchased = stock.recordRaviStorePurchase(
    Array.from({ length: 600 }, (_, index) => 'ordinary-flag-' + index),
    2,
    'parle-g',
    1
  );
  assert.equal(purchased.ok, true);
  const retained = stock.retainRaviStoreStockFlags(purchased.flags, purchased.flags.slice(0, 500), 2);
  assert.equal(stock.getRaviStoreStockRemaining(retained, 2, 'parle-g'), stock.getRaviStoreBaseStock(2, 'parle-g') - 1);
  assert.equal(stock.getRaviStoreStockRemaining(retained, 3, 'parle-g'), stock.getRaviStoreBaseStock(3, 'parle-g'));
});

test('Ravi Stores UI displays daily stock and rechecks it before committing a wallet purchase', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /function renderRaviStoreStockStatus/);
  const storeRender = main.slice(main.indexOf('function renderStoreEconomy'), main.indexOf('function renderRaviStoreStockStatus'));
  assert.ok(storeRender.includes('renderRaviStoreStockStatus();'));
  assert.match(main, /Stock today: ' \+ remaining/);
  assert.match(main, /recordRaviStorePurchase\(\[\.\.\.state\.flags\], dayIndex, selectedStoreItem, 1\)/);
  assert.ok(main.lastIndexOf('recordRaviStorePurchase([...state.flags]') < main.lastIndexOf('purchaseStoreItem(state.economy, selectedStoreItem)'));
  assert.ok(main.lastIndexOf('purchaseStoreItem(state.economy, selectedStoreItem)') < main.lastIndexOf('state.flags = stock.flags'));
  assert.match(main, /state\.flags = stock\.flags/);
  assert.match(main, /retainRaviStoreStockFlags\(rawFlags,/);
});
