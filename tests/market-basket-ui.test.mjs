import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('market supports one basket across both stalls and a single checkout action', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('function renderMarket(): void');
  const end = main.indexOf('function recordPublicPlaceVisitNow', start);
  const renderMarket = main.slice(start, end);
  assert.match(main, /purchaseMarketBasket/);
  assert.match(main, /id="market-basket-summary"/);
  assert.match(main, /id="market-basket-checkout"/);
  assert.match(renderMarket, /marketBasket\[product\.id\]/);
  assert.match(renderMarket, /activeMarketStall = stall\.id/);
  assert.match(renderMarket, /purchaseMarketBasket\(state\.economy, state\.flags, state\.world\.dayIndex, pricePeriod, basketLines\)/);
  assert.match(renderMarket, /state\.economy = result\.state/);
  assert.match(renderMarket, /state\.flags = result\.flags/);
  assert.match(renderMarket, /recordJournalEntry\('activity', 'Market basket/);
  assert.match(renderMarket, /marketBasket = \{\}/);
  assert.match(renderMarket, /save\(true\)/);
});

test('market basket quantity controls respect stock and wallet totals without removing stall browsing', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  const start = main.indexOf('function renderMarket(): void');
  const end = main.indexOf('function recordPublicPlaceVisitNow', start);
  const renderMarket = main.slice(start, end);
  assert.match(renderMarket, /quantity >= remaining/);
  assert.match(renderMarket, /marketBasket\[product\.id\] = \(marketBasket\[product\.id\] \?\? 0\) \+ 1/);
  assert.match(renderMarket, /total > state\.economy\.wallet/);
  assert.match(renderMarket, /market-basket-clear/);
  assert.match(css, /\.market-quantity-controls/);
  assert.match(css, /\.market-basket-actions/);
});

test('unsaved market basket never leaks into a different save slot', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  for (const name of ['function saveToSlot', 'function loadSlot', 'function startNewGameInSlot']) {
    const start = main.indexOf(name);
    const end = main.indexOf('\n}', start) + 2;
    assert.ok(start >= 0 && end > start, name + ' should exist');
    assert.match(main.slice(start, end), /marketBasket = \{\}/);
  }
});

test('market shows the same daily price basis used by basket totals and checkout', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('function renderMarket(): void');
  const end = main.indexOf('function recordPublicPlaceVisitNow', start);
  const renderMarket = main.slice(start, end);
  assert.match(renderMarket, /const pricePeriod = currentWorldPeriod\(state\.world\) === 'AFTERNOON' \? 'AFTERNOON' : 'MORNING'/);
  assert.match(renderMarket, /const price = getMarketDailyPrice\(product, state\.world\.dayIndex, pricePeriod\)/);
  assert.match(renderMarket, /getMarketDailyPrice\(product, state\.world\.dayIndex, pricePeriod\) : 0/);
  assert.match(renderMarket, /purchaseMarketBasket\(state\.economy, state\.flags, state\.world\.dayIndex, pricePeriod, basketLines\)/);
  assert.match(renderMarket, /priceLabel\.textContent = '₹' \+ price \+ ' today'/);
});
