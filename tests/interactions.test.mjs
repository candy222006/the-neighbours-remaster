import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/interactions.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
const { performInteraction, canPerformInteraction } = await import(moduleUrl);

const context = { day: 'MONDAY', period: 'AFTERNOON', flags: ['met-ravi'] };
const initial = {
  wallet: 100, timeUnits: 3, inventory: {}, flags: [],
  objectStates: {}, completedActions: []
};

test('successful purchase atomically charges money, adds stock and records completion', () => {
  const action = {
    id: 'buy-tea', kind: 'buy', label: 'Buy tea', repeat: 'once',
    moneyCost: 25, timeCost: 1,
    effects: [{ inventory: { itemId: 'tea-packet', delta: 1 }, addFlag: 'bought-tea' }],
    resultText: 'You buy a packet of tea.'
  };
  const result = performInteraction(action, context, initial);
  assert.equal(result.ok, true);
  assert.equal(result.state.wallet, 75);
  assert.equal(result.state.timeUnits, 2);
  assert.equal(result.state.inventory['tea-packet'], 1);
  assert.ok(result.state.flags.includes('bought-tea'));
  assert.ok(result.state.completedActions.includes('buy-tea'));
  assert.equal(initial.wallet, 100);
  assert.deepEqual(initial.inventory, {});
});

test('failed purchase changes absolutely nothing', () => {
  const action = {
    id: 'expensive-item', kind: 'buy', label: 'Buy item',
    moneyCost: 150, timeCost: 1,
    effects: [{ inventory: { itemId: 'item', delta: 1 }, addFlag: 'purchased' }],
    resultText: 'Bought.'
  };
  const result = performInteraction(action, context, initial);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'You do not have enough money.');
  assert.equal(result.state, initial);
  assert.deepEqual(initial, {
    wallet: 100, timeUnits: 3, inventory: {}, flags: [],
    objectStates: {}, completedActions: []
  });
});

test('requirements prevent actions before effects are applied', () => {
  const action = {
    id: 'late-special', kind: 'use', label: 'Use special',
    requirements: [{ flag: 'special-unlocked', day: 'FRIDAY', period: 'NIGHT' }],
    effects: [{ addFlag: 'used-special' }], resultText: 'Done.'
  };
  const result = performInteraction(action, context, initial);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'That is not available yet.');
  assert.equal(initial.flags.includes('used-special'), false);
});

test('once-only actions cannot be repeated', () => {
  const action = {
    id: 'one-time', kind: 'inspect', label: 'Inspect once', repeat: 'once',
    resultText: 'You notice something.'
  };
  const first = performInteraction(action, context, initial);
  assert.equal(first.ok, true);
  const second = performInteraction(action, context, first.state);
  assert.equal(second.ok, false);
  assert.equal(second.reason, 'You have already done that.');
});

test('inventory requirements and object-state transitions are supported', () => {
  const state = { ...initial, inventory: { key: 1 }, objectStates: { cupboard: 'closed' } };
  const action = {
    id: 'open-cupboard', kind: 'open', label: 'Open cupboard',
    requirements: [
      { inventory: { itemId: 'key', quantity: 1 } },
      { objectState: { id: 'cupboard', equals: 'closed' } }
    ],
    effects: [{ setObjectState: { id: 'cupboard', value: 'open' } }],
    resultText: 'The cupboard opens.'
  };
  const result = performInteraction(action, context, state);
  assert.equal(result.ok, true);
  assert.equal(result.state.objectStates.cupboard, 'open');
  assert.equal(result.state.inventory.key, 1);
});

test('invalid negative prices are rejected', () => {
  const result = canPerformInteraction({
    id: 'invalid', kind: 'buy', label: 'Invalid', moneyCost: -10, resultText: ''
  }, context, initial);
  assert.deepEqual(result, { allowed: false, reason: 'This action has an invalid price.' });
});

test('invalid effects cannot create negative wallet or inventory balances', () => {
  const walletResult = performInteraction({
    id: 'bad-wallet-effect', kind: 'use', label: 'Invalid reward',
    effects: [{ walletDelta: -101 }], resultText: ''
  }, context, initial);
  assert.equal(walletResult.ok, false);
  assert.equal(walletResult.reason, 'This action would create an invalid wallet balance.');

  const inventoryResult = performInteraction({
    id: 'bad-inventory-effect', kind: 'use', label: 'Lose item',
    effects: [{ inventory: { itemId: 'missing', delta: -1 } }], resultText: ''
  }, context, initial);
  assert.equal(inventoryResult.ok, false);
  assert.equal(inventoryResult.reason, 'This action would create an invalid inventory quantity.');
  assert.deepEqual(initial.inventory, {});
});

test('time-gated interactions fail closed when no day or period context is supplied', () => {
  const dayResult = canPerformInteraction({
    id: 'friday-only', kind: 'use', label: 'Use on Friday',
    requirements: [{ day: 'FRIDAY' }], resultText: 'Done.'
  }, { flags: [] }, initial);
  assert.deepEqual(dayResult, { allowed: false, reason: 'That is not available today.' });

  const periodResult = canPerformInteraction({
    id: 'night-only', kind: 'use', label: 'Use at night',
    requirements: [{ period: 'NIGHT' }], resultText: 'Done.'
  }, { flags: [] }, initial);
  assert.deepEqual(periodResult, { allowed: false, reason: 'That is not available at this time.' });
});


test('blank inventory identifiers are rejected before they can enter or gate game state', () => {
  const effectResult = performInteraction({
    id: 'blank-inventory-item', kind: 'take', label: 'Take item',
    effects: [{ inventory: { itemId: '   ', delta: 1 } }],
    resultText: 'Taken.'
  }, context, initial);
  assert.equal(effectResult.ok, false);
  assert.equal(effectResult.reason, 'This action has an invalid inventory effect.');
  assert.equal(effectResult.state, initial);
  assert.deepEqual(initial.inventory, {});

  const requirementResult = canPerformInteraction({
    id: 'blank-inventory-requirement', kind: 'use', label: 'Use item',
    requirements: [{ inventory: { itemId: '', quantity: 1 } }],
    resultText: 'Used.'
  }, context, initial);
  assert.deepEqual(requirementResult, {
    allowed: false,
    reason: 'This action has an invalid item requirement.'
  });
});
