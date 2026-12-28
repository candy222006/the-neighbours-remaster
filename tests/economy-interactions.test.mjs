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
const marketUrl = 'data:text/javascript;base64,' + Buffer.from(ts.transpileModule(marketSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText).toString('base64');
const pharmacySource = await readFile(new URL('../src/world/pharmacy.ts', import.meta.url), 'utf8');
const pharmacyUrl = 'data:text/javascript;base64,' + Buffer.from(ts.transpileModule(pharmacySource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText).toString('base64');
const economySource = await readFile(new URL('../src/story/economy.ts', import.meta.url), 'utf8');
const linkedEconomySource = economySource.replace(
  "from '../world/interactions'",
  "from '" + interactionUrl + "'"
).replace("from '../world/market'", "from '" + marketUrl + "'").replace("from '../world/pharmacy'", "from '" + pharmacyUrl + "'");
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
    itemId: 'fresh-beans',
    quantity: 1,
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

test('purchase and expense transaction IDs stay unique after the rolling ledger reaches its limit', () => {
  const history = Array.from({ length: 100 }, (_, index) => ({
    id: 'purchase-' + (index + 1),
    kind: 'purchase',
    amount: -1,
    description: 'Earlier purchase',
    balanceAfter: 500 - index
  }));
  const initial = { wallet: 500, inventory: {}, transactions: history };
  const first = purchaseStoreItem(initial, 'parle-g');
  assert.equal(first.ok, true);
  assert.equal(first.state.transactions.length, 100);
  assert.equal(first.state.transactions.at(-1).id, 'purchase-101');

  const second = economy.recordExpense(first.state, 1, 'A second small purchase');
  assert.equal(second.ok, true);
  assert.equal(second.state.transactions.at(-1).id, 'purchase-102');
  assert.equal(new Set(second.state.transactions.map(row => row.id)).size, 100);
  assert.equal(initial.transactions.length, 100);
});

test('income transaction IDs also advance after the rolling ledger reaches its limit', () => {
  const history = Array.from({ length: 100 }, (_, index) => ({
    id: 'income-' + (index + 1),
    kind: 'income',
    amount: 1,
    description: 'Earlier income',
    balanceAfter: 400 + index
  }));
  const initial = { wallet: 500, inventory: {}, transactions: history };
  const first = economy.recordIncome(initial, 10, 'A small payment');
  const second = economy.recordIncome(first, 10, 'Another small payment');
  assert.equal(first.transactions.at(-1).id, 'income-101');
  assert.equal(second.transactions.at(-1).id, 'income-102');
  assert.equal(second.transactions.length, 100);
  assert.equal(new Set(second.transactions.map(row => row.id)).size, 100);
  assert.equal(initial.transactions.length, 100);
});


test('service expenses reject malformed inventory identifiers atomically', () => {
  const initial = createEconomyState(100);
  for (const itemId of ['', '   ', null, 7, undefined]) {
    const result = economy.recordExpense(initial, 25, 'Malformed inventory expense', { itemId });
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'invalid-inventory');
    assert.equal(result.state, initial);
  }
  const nullAddition = economy.recordExpense(initial, 25, 'Malformed inventory expense', null);
  assert.equal(nullAddition.ok, false);
  assert.equal(nullAddition.reason, 'invalid-inventory');
  assert.equal(nullAddition.state, initial);
});


test('market basket checkout commits multiple stall items, stock, inventory and one ledger transaction atomically', () => {
  const initial = createEconomyState(200);
  const originalFlags = ['met-ramesh'];
  const result = economy.purchaseMarketBasket(initial, originalFlags, 4, 'MORNING', [
    { itemId: 'market-bananas', quantity: 2 },
    { itemId: 'market-curry-leaves', quantity: 3 },
    { itemId: 'market-coconut', quantity: 1 }
  ]);
  assert.equal(result.ok, true);
  assert.equal(result.total, 114);
  assert.equal(result.itemCount, 6);
  assert.equal(result.state.wallet, 86);
  assert.deepEqual(result.state.inventory, {
    'market-bananas': 2,
    'market-curry-leaves': 3,
    'market-coconut': 1
  });
  assert.equal(result.state.transactions.length, 1);
  assert.equal(result.state.transactions[0].amount, -114);
  assert.equal(result.state.transactions[0].balanceAfter, 86);
  assert.match(result.state.transactions[0].description, /6 items/);
  assert.equal(result.flags.includes('met-ramesh'), true);
  assert.ok(result.flags.includes('market-purchased:4:market-bananas:2'));
  assert.ok(result.flags.includes('market-purchased:4:market-curry-leaves:3'));
  assert.ok(result.flags.includes('market-purchased:4:market-coconut:1'));
  assert.deepEqual(initial, { wallet: 200, inventory: {}, transactions: [] });
  assert.deepEqual(originalFlags, ['met-ramesh']);
});

test('market basket rejects insufficient funds and sold-out lines without partial stock or inventory changes', () => {
  const initial = createEconomyState(50);
  const flags = ['met-leela'];
  const tooExpensive = economy.purchaseMarketBasket(initial, flags, 2, 'MORNING', [
    { itemId: 'market-bananas', quantity: 2 },
    { itemId: 'market-coconut', quantity: 1 }
  ]);
  assert.deepEqual(tooExpensive, { ok: false, reason: 'insufficient-funds', state: initial, flags });
  const soldOutFlags = ['market-purchased:2:market-bananas:8'];
  const soldOut = economy.purchaseMarketBasket(initial, soldOutFlags, 2, 'MORNING', [
    { itemId: 'market-coconut', quantity: 1 },
    { itemId: 'market-bananas', quantity: 1 }
  ]);
  assert.deepEqual(soldOut, { ok: false, reason: 'sold-out', state: initial, flags: soldOutFlags });
  assert.deepEqual(initial, { wallet: 50, inventory: {}, transactions: [] });
});

test('market basket rejects empty, duplicate, unknown and invalid quantity lines', () => {
  const initial = createEconomyState(500);
  const flags = ['keep-this'];
  assert.equal(economy.purchaseMarketBasket(initial, flags, 1, 'MORNING', []).reason, 'empty-basket');
  assert.equal(economy.purchaseMarketBasket(initial, flags, 1, 'MORNING', [
    { itemId: 'market-bananas', quantity: 1 },
    { itemId: 'market-bananas', quantity: 2 }
  ]).reason, 'duplicate-item');
  assert.equal(economy.purchaseMarketBasket(initial, flags, 1, 'MORNING', [{ itemId: 'unknown', quantity: 1 }]).reason, 'unknown-item');
  for (const quantity of [0, -1, 1.5, 100, Number.NaN]) {
    assert.equal(economy.purchaseMarketBasket(initial, flags, 1, 'MORNING', [{ itemId: 'market-bananas', quantity }]).reason, 'invalid-quantity');
  }
  assert.deepEqual(initial, { wallet: 500, inventory: {}, transactions: [] });
  assert.deepEqual(flags, ['keep-this']);
});

test('market basket charges the period-specific prices shown by the market menu', () => {
  const morning = economy.purchaseMarketBasket(createEconomyState(200), [], 4, 'MORNING', [
    { itemId: 'market-bananas', quantity: 2 },
    { itemId: 'market-curry-leaves', quantity: 3 },
    { itemId: 'market-coconut', quantity: 1 }
  ]);
  const afternoon = economy.purchaseMarketBasket(createEconomyState(200), [], 4, 'AFTERNOON', [
    { itemId: 'market-bananas', quantity: 2 },
    { itemId: 'market-curry-leaves', quantity: 3 },
    { itemId: 'market-coconut', quantity: 1 }
  ]);
  assert.equal(morning.ok, true);
  assert.equal(afternoon.ok, true);
  assert.equal(morning.total, 114);
  assert.equal(afternoon.total, 120);
  assert.equal(morning.state.transactions[0].amount, -114);
  assert.equal(afternoon.state.transactions[0].amount, -120);
});
