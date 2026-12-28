import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/harbour-days.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const game = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('new harbour business starts with a modest budget, stock and reputation', () => {
  const state = game.createHarbourState();
  assert.equal(state.cash, 650);
  assert.equal(state.stock, 18);
  assert.equal(state.reputation, 50);
  assert.deepEqual(state.reports, []);
});

test('restocking spends business funds and adds supplies', () => {
  const state = game.restockHarbour(game.createHarbourState(), 10);
  assert.equal(state.cash, 570);
  assert.equal(state.stock, 28);
});

test('restock is rejected when funds or storage are insufficient', () => {
  const state = { ...game.createHarbourState(), cash: 20, stock: 195 };
  assert.equal(game.restockHarbour(state, 10), state);
});

test('upgrades can only be purchased once and affect the business', () => {
  const state = game.buyHarbourUpgrade(game.createHarbourState(), 'seating');
  assert.ok(state.upgrades.includes('seating'));
  assert.equal(state.cash, 300);
  assert.equal(game.buyHarbourUpgrade(state, 'seating'), state);
});

test('prices follow the visible five-rupee increments and stay bounded', () => {
  const initial = game.createHarbourState();
  assert.equal(game.setHarbourPrice(initial, 58).price, 60);
  assert.equal(game.setHarbourPrice(initial, 500).price, 100);
  assert.equal(game.setHarbourPrice(initial, 1).price, 35);
});

test('forecast matches the visitor count resolved when the day opens', () => {
  const state = game.createHarbourState();
  const forecast = game.getHarbourForecast(state);
  const opened = game.openHarbourDay(state);
  assert.equal(opened.lastReport.visitors, forecast.visitors);
  assert.equal(forecast.stockGap, Math.max(0, forecast.visitors - state.stock));
});

test('forecast is pure and responds to price, upgrades and promotion', () => {
  const state = { ...game.createHarbourState(), marketing: true, upgrades: ['seating'], price: 100 };
  const before = structuredClone(state);
  const forecast = game.getHarbourForecast(state);
  assert.equal(forecast.promotion, true);
  assert.ok(forecast.visitors >= 2);
  assert.deepEqual(state, before);
});

test('opening a day records a deterministic report and resets promotion', () => {
  const state = { ...game.createHarbourState(), marketing: true };
  const opened = game.openHarbourDay(state);
  assert.equal(opened.day, 2);
  assert.ok(opened.lastReport);
  assert.equal(opened.stock, state.stock - opened.lastReport.served);
  assert.equal(opened.cash, state.cash + opened.lastReport.profit);
  assert.equal(opened.marketing, false);
  assert.deepEqual(game.openHarbourDay(state), opened);
});

test('business history retains only the latest seven reports', () => {
  let state = game.createHarbourState();
  for (let index = 0; index < 9; index += 1) state = game.openHarbourDay(state);
  assert.equal(state.reports.length, 7);
  assert.equal(state.reports[0].day, 3);
  assert.equal(state.reports.at(-1).day, 9);
  assert.equal(state.lastReport?.day, 9);
});

test('normalisation safely repairs invalid state and drops malformed history rows', () => {
  const legacyReport = {
    day: 1, visitors: 10, served: 9, revenue: 495, expenses: 200,
    profit: 295, reputationChange: 1, note: 'A good day'
  };
  const state = game.normaliseHarbourState({
    day: -2, cash: 'bad', stock: 999, price: 2, reputation: 140,
    upgrades: ['seating', 'nope'], reports: [{ day: 'bad' }, legacyReport], lastReport: legacyReport
  });
  assert.equal(state.day, 1);
  assert.equal(state.cash, 650);
  assert.equal(state.stock, 200);
  assert.equal(state.price, 35);
  assert.equal(state.reputation, 100);
  assert.deepEqual(state.upgrades, ['seating']);
  assert.equal(state.reports.length, 1);
  assert.equal(state.lastReport?.profit, 295);
});

test('legacy saves with only lastReport seed the bounded history', () => {
  const legacyReport = {
    day: 2, visitors: 8, served: 8, revenue: 440, expenses: 185,
    profit: 255, reputationChange: 2, note: 'A lively day'
  };
  const state = game.normaliseHarbourState({ ...game.createHarbourState(), lastReport: legacyReport });
  assert.deepEqual(state.reports, [legacyReport]);
});

