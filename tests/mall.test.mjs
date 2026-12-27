import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function transpile(source) {
  return ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
}
const toUrl = source => 'data:text/javascript;base64,' + Buffer.from(source).toString('base64');
const interactionSource = await readFile(new URL('../src/world/interactions.ts', import.meta.url), 'utf8');
const interactionUrl = toUrl(await transpile(interactionSource));
const economySource = await readFile(new URL('../src/story/economy.ts', import.meta.url), 'utf8');
const economyUrl = toUrl(await transpile(economySource.replace(
  "from '../world/interactions'",
  "from '" + interactionUrl + "'"
)));
const mallSource = await readFile(new URL('../src/world/mall.ts', import.meta.url), 'utf8');
const mall = await import(toUrl(await transpile(mallSource.replace(
  "from '../story/economy'",
  "from '" + economyUrl + "'"
))));
const economy = await import(economyUrl);
const dailySource = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
const daily = await import(toUrl(await transpile(dailySource)));

test('Greenway Mall offers a matinee and arcade session without duplicating existing town shops', () => {
  assert.deepEqual(mall.MALL_EXPERIENCES.map(item => [item.id, item.price]), [
    ['matinee', 150], ['arcade-session', 80], ['photo-booth', 60], ['craft-workshop', 120], ['mini-bowling', 100]
  ]);
});

test('paid mall experiences use the shared ledger and preserve transactions in saves', () => {
  const original = economy.createEconomyState(500);
  const result = mall.purchaseMallExperience(original, 'matinee');
  assert.equal(result.ok, true);
  assert.equal(result.economy.wallet, 350);
  assert.equal(result.economy.transactions.length, 1);
  assert.equal(result.economy.transactions[0].amount, -150);
  assert.equal(result.economy.transactions[0].description, 'Matinee screening at Greenway Mall');
  const photo = mall.purchaseMallExperience(result.economy, 'photo-booth');
  assert.equal(photo.ok, true);
  assert.equal(photo.economy.wallet, 290);
  assert.equal(photo.economy.transactions.length, 2);
  const restored = economy.normalizeEconomyState(JSON.parse(JSON.stringify(photo.economy)));
  assert.equal(restored.wallet, 290);
  assert.deepEqual(restored.transactions, photo.economy.transactions);
  assert.equal(original.wallet, 500);
});

test('unknown and unaffordable mall experiences do not change the wallet', () => {
  const original = economy.createEconomyState(20);
  const unknown = mall.purchaseMallExperience(original, 'food-court');
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'unknown-experience');
  const unaffordable = mall.purchaseMallExperience(original, 'arcade-session');
  assert.equal(unaffordable.ok, false);
  assert.equal(unaffordable.reason, 'insufficient-funds');
  assert.equal(original.wallet, 20);
  assert.deepEqual(original.transactions, []);
});

test('mall discovery starts at home and each paid or free activity consumes one period', () => {
  const home = { dayIndex: 7, week: 2, periodIndex: 0, locationId: 'home', started: true };
  assert.ok(daily.activitiesAt('home', 'MORNING', []).some(item => item.id === 'visit-mall'));
  const discovery = daily.performDailyActivity(home, 'visit-mall', []);
  assert.ok(discovery);
  assert.equal(discovery.state.periodIndex, 1);
  assert.equal(discovery.activity.locationId, 'home');
  const atMall = { ...discovery.state, locationId: 'mall' };
  const available = daily.activitiesAt('mall', 'AFTERNOON', ['visited-mall']);
  assert.deepEqual(available.map(item => item.id), ['mall-matinee', 'mall-arcade-session', 'mall-atrium-browse', 'mall-bookshop-browse', 'mall-rooftop-garden', 'mall-photo-booth', 'mall-craft-workshop', 'mall-mini-bowling']);
  const matinee = daily.performDailyActivity(atMall, 'mall-matinee', ['visited-mall']);
  assert.ok(matinee);
  assert.equal(matinee.state.periodIndex, 2);
  assert.equal(daily.currentWorldPeriod(matinee.state), 'EVENING');
  assert.equal(daily.isPublicPlaceOpen('mall', 'EVENING'), true);
  assert.equal(daily.isPublicPlaceOpen('mall', 'NIGHT'), false);
});

test('mall map re-entry, hours, save compatibility and compact landscape layout are wired', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(main, /result\.activity\.id === 'visit-mall'.*visited-mall/);
  assert.match(main, /result\.activity\.id === 'visit-mall'\) state\.world = travelToPlace\(state\.world, 'mall'\)/);
  assert.match(main, /recordPublicPlaceMapEntry\('mall'\)/);
  assert.match(main, /isPublicPlaceOpen\('mall', currentWorldPeriod\(state\.world\)\)/);
  assert.match(main, /state\.economy = purchase\.economy/);
  assert.match(main, /economy: normalizeEconomyState\(candidate\.economy\)/);
  assert.match(main, /Paper Lantern Bookshop/);
  assert.match(main, /Little Moments/);
  assert.match(main, /Make &amp; Mend|Make & Mend/);
  assert.match(main, /Pinwheel Lanes/);
  assert.match(main, /Sky Garden/);
  assert.match(css, /@media\(max-height:520px\) and \(min-width:701px\)/);
  assert.match(css, /@media\(max-width:700px\)/);
});


test('every mall activity costs exactly one period and free browsing never charges the wallet', () => {
  const freeActivities = ['mall-atrium-browse', 'mall-bookshop-browse', 'mall-rooftop-garden'];
  const paidActivities = [
    ['mall-matinee', 'matinee', 150],
    ['mall-arcade-session', 'arcade-session', 80],
    ['mall-photo-booth', 'photo-booth', 60],
    ['mall-craft-workshop', 'craft-workshop', 120],
    ['mall-mini-bowling', 'mini-bowling', 100]
  ];
  const start = { dayIndex: 7, week: 2, periodIndex: 1, locationId: 'mall', started: true };

  assert.deepEqual(daily.activitiesAt('mall', 'AFTERNOON', []).map(item => item.id), []);
  for (const activityId of freeActivities) {
    const result = daily.performDailyActivity(start, activityId, ['visited-mall']);
    assert.ok(result, activityId + ' should be available after discovery');
    assert.equal(result.state.periodIndex, 2, activityId + ' should consume one period');
  }
  for (const [activityId, experienceId, price] of paidActivities) {
    const result = daily.performDailyActivity(start, activityId, ['visited-mall']);
    assert.ok(result, activityId + ' should be available after discovery');
    assert.equal(result.state.periodIndex, 2, activityId + ' should consume one period');
    const purchase = mall.purchaseMallExperience(economy.createEconomyState(500), experienceId);
    assert.equal(purchase.ok, true, experienceId + ' should be purchasable with sufficient funds');
    assert.equal(purchase.economy.wallet, 500 - price);
    assert.equal(purchase.economy.transactions.length, 1);
  }
});

test('mall location and visit history survive the existing normalisation and visit-flag contracts', async () => {
  const restoredWorld = daily.normalizeWorldState({
    dayIndex: 9, week: 2, periodIndex: 2, locationId: 'mall', started: true
  });
  assert.equal(restoredWorld.locationId, 'mall');

  const visitsSource = await readFile(new URL('../src/world/public-place-visits.ts', import.meta.url), 'utf8');
  const visits = await import(toUrl(await transpile(visitsSource)));
  const first = visits.recordPublicPlaceVisit('mall', 9, 2, ['visited-mall']);
  assert.equal(first.visitCount, 1);
  const repeated = visits.recordPublicPlaceVisit('mall', 9, 2, first.flags);
  assert.equal(repeated.visitCount, 1, 'reopening in the same in-game period must not double-count');
  assert.equal(visits.getPublicPlaceVisitCount('mall', repeated.flags), 1);
});


test('mall experiences have distinct opening windows instead of being available all day', () => {
  const flags = ['visited-mall'];
  const ids = period => daily.activitiesAt('mall', period, flags).map(item => item.id);
  assert.deepEqual(ids('MORNING'), [
    'mall-matinee', 'mall-atrium-browse', 'mall-bookshop-browse',
    'mall-photo-booth', 'mall-craft-workshop'
  ]);
  assert.deepEqual(ids('AFTERNOON'), [
    'mall-matinee', 'mall-arcade-session', 'mall-atrium-browse',
    'mall-bookshop-browse', 'mall-rooftop-garden', 'mall-photo-booth',
    'mall-craft-workshop', 'mall-mini-bowling'
  ]);
  assert.deepEqual(ids('EVENING'), [
    'mall-arcade-session', 'mall-atrium-browse', 'mall-rooftop-garden',
    'mall-photo-booth', 'mall-mini-bowling'
  ]);
  assert.deepEqual(ids('NIGHT'), []);
  assert.equal(daily.isPublicPlaceOpen('mall', 'MORNING'), true);
  assert.equal(daily.isPublicPlaceOpen('mall', 'EVENING'), true);
  assert.equal(daily.isPublicPlaceOpen('mall', 'NIGHT'), false);
});
