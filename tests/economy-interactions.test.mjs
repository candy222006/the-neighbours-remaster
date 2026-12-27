import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(source) {
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const interactionSource = await readFile(new URL('../src/world/interactions.ts', import.meta.url), 'utf8');
const interactionUrl = 'data:text/javascript;base64,' + Buffer.from(ts.transpileModule(interactionSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText).toString('base64');
const marketSource = await readFile(new URL('../src/world/market.ts', import.meta.url), 'utf8');
const pharmacySource = await readFile(new URL('../src/world/pharmacy.ts', import.meta.url), 'utf8');
const marketUrl = 'data:text/javascript;base64,' + Buffer.from(ts.transpileModule(marketSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText).toString('base64');
const pharmacyUrl = 'data:text/javascript;base64,' + Buffer.from(ts.transpileModule(pharmacySource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText).toString('base64');
const economySource = await readFile(new URL('../src/story/economy.ts', import.meta.url), 'utf8');
const linkedEconomySource = economySource
  .replace("from '../world/interactions'", "from '" + interactionUrl + "'")
  .replace("from '../world/market'", "from '" + marketUrl + "'")
  .replace("from '../world/pharmacy'", "from '" + pharmacyUrl + "'");
const economy = await loadModule(linkedEconomySource);
const { createEconomyState, purchaseStoreItem } = economy;

test('Ravi Stores purchase uses atomic interaction effects and records the economy transaction', () => {
  const initial = createEconomyState(100);
  const result = purchaseStoreItem(initial, 'parle-g', 2);
  assert.equal(result.ok, true);
  assert.equal(result.state.wallet, 80);
  assert.equal(result.state.inventory['parle-g'], 2);
  assert.deepEqual(result.state.transactions, [{
    id: 'purchase-1',
    kind: 'purchase',
    amount: -20,
    description: '2 × Parle-G biscuits',
    itemId: 'parle-g',
    quantity: 2,
    balanceAfter: 80
  }]);
  assert.deepEqual(initial, { wallet: 100, inventory: {}, transactions: [] });
});

test('insufficient funds reject the purchase without mutating wallet, inventory or ledger', () => {
  const initial = createEconomyState(5);
  const result = purchaseStoreItem(initial, 'good-day');
  assert.deepEqual(result, { ok: false, reason: 'insufficient-funds', state: initial });
  assert.deepEqual(initial, { wallet: 5, inventory: {}, transactions: [] });
});

test('invalid quantities and unknown items preserve the original economy state', () => {
  const initial = createEconomyState(100);
  for (const quantity of [0, -1, 1.5, 100, Number.NaN]) {
    const result = purchaseStoreItem(initial, 'parle-g', quantity);
    assert.deepEqual(result, { ok: false, reason: 'invalid-quantity', state: initial });
  }
  assert.deepEqual(purchaseStoreItem(initial, 'not-a-store-item'), {
    ok: false, reason: 'unknown-item', state: initial
  });
  assert.deepEqual(initial, { wallet: 100, inventory: {}, transactions: [] });
});

test('subsequent purchases use the engine result and keep transaction balances in sequence', () => {
  const first = purchaseStoreItem(createEconomyState(100), 'soap');
  assert.equal(first.ok, true);
  const second = purchaseStoreItem(first.state, 'tea-powder');
  assert.equal(second.ok, true);
  assert.equal(second.state.wallet, 7);
  assert.equal(second.state.inventory.soap, 1);
  assert.equal(second.state.inventory['tea-powder'], 1);
  assert.deepEqual(second.state.transactions.map(row => row.balanceAfter), [72, 7]);
  assert.deepEqual(second.state.transactions.map(row => row.id), ['purchase-1', 'purchase-2']);
});

test('malformed economy state is rejected atomically rather than partially applying an effect', () => {
  const initial = { wallet: Number.NaN, inventory: {}, transactions: [] };
  const result = purchaseStoreItem(initial, 'parle-g');
  assert.deepEqual(result, { ok: false, reason: 'invalid-state', state: initial });
});

test('service purchase applies wallet, inventory and ledger changes in one interaction', () => {
  const initial = {
    ...createEconomyState(100),
    inventory: { 'old-item': 2 }
  };
  const market = economy.recordExpense(initial, 25, 'Fresh beans at the morning market', { itemId: 'fresh-beans' });
  assert.equal(market.ok, true);
  assert.equal(market.state.wallet, 75);
  assert.deepEqual(market.state.inventory, { 'old-item': 2, 'fresh-beans': 1 });
  assert.deepEqual(market.state.transactions, [{
    id: 'purchase-1',
    kind: 'purchase',
    amount: -25,
    description: 'Fresh beans at the morning market',
    balanceAfter: 75
  }]);
  assert.deepEqual(initial, { wallet: 100, inventory: { 'old-item': 2 }, transactions: [] });
});

test('service purchase supports quantities and rejects funds or inventory failures atomically', () => {
  const initial = createEconomyState(20);
  const success = economy.recordExpense(initial, 10, 'Household essentials', { itemId: 'soap', quantity: 2 });
  assert.equal(success.ok, true);
  assert.equal(success.state.inventory.soap, 2);
  assert.equal(success.state.wallet, 10);

  const insufficient = economy.recordExpense(initial, 25, 'Too expensive', { itemId: 'medicine', quantity: 1 });
  assert.deepEqual(insufficient, { ok: false, reason: 'insufficient-funds', state: initial });
  const invalidQuantity = economy.recordExpense(initial, 5, 'Invalid stock', { itemId: 'medicine', quantity: 0 });
  assert.deepEqual(invalidQuantity, { ok: false, reason: 'invalid-inventory', state: initial });
  assert.deepEqual(initial, { wallet: 20, inventory: {}, transactions: [] });
});

test('service expenses without inventory still use the same atomic engine and preserve transaction history', () => {
  const initial = createEconomyState(50);
  const first = economy.recordExpense(initial, 15, 'Ginger tea at the tea stall');
  assert.equal(first.ok, true);
  assert.equal(first.state.wallet, 35);
  assert.deepEqual(first.state.inventory, {});
  assert.equal(first.state.transactions[0].description, 'Ginger tea at the tea stall');
});


test('market and pharmacy purchases keep their item identity in the ledger and survive save normalization', () => {
  const initial = createEconomyState(500);
  const market = economy.recordExpense(initial, 30, 'Small bananas at the morning market', { itemId: 'market-bananas' });
  assert.equal(market.ok, true);
  assert.deepEqual(market.state.inventory, { 'market-bananas': 1 });
  assert.equal(market.state.transactions[0].itemId, 'market-bananas');
  assert.equal(market.state.transactions[0].quantity, 1);

  const pharmacy = economy.recordExpense(market.state, 180, 'Everyday sunscreen at Sahana Pharmacy', { itemId: 'sunscreen' });
  assert.equal(pharmacy.ok, true);
  assert.deepEqual(pharmacy.state.inventory, { 'market-bananas': 1, sunscreen: 1 });
  assert.equal(pharmacy.state.transactions[1].itemId, 'sunscreen');

  const restored = economy.normalizeEconomyState(JSON.parse(JSON.stringify(pharmacy.state)));
  assert.deepEqual(restored.inventory, { 'market-bananas': 1, sunscreen: 1 });
  assert.deepEqual(restored.transactions.map(row => row.itemId), ['market-bananas', 'sunscreen']);
  assert.deepEqual(restored.transactions.map(row => row.quantity), [1, 1]);
});

test('inventory normalization retains known shop goods, clamps quantities and rejects unknown item IDs', () => {
  const restored = economy.normalizeEconomyState({
    wallet: 120,
    inventory: {
      'parle-g': 2,
      'market-coconut': 3,
      'digital-thermometer': 1,
      'unknown-item': 9,
      'market-bananas': -1,
      sunscreen: 1001
    },
    transactions: []
  });
  assert.deepEqual(restored.inventory, {
    'parle-g': 2,
    'market-coconut': 3,
    'digital-thermometer': 1,
    sunscreen: 999
  });
});
