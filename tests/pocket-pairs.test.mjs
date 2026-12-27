import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/pocket-pairs.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const game = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('daily deck has six pairs and a deterministic layout for a seed', () => {
  const first = game.createPocketPairsState(42);
  const second = game.createPocketPairsState(42);
  assert.deepEqual(first, second);
  assert.equal(first.cards.length, 12);
  assert.equal(new Set(first.cards.map(card => card.symbol)).size, 6);
  for (const symbol of new Set(first.cards.map(card => card.symbol))) {
    assert.equal(first.cards.filter(card => card.symbol === symbol).length, 2);
  }
});

test('matching cards count one move and remain revealed', () => {
  let state = game.createPocketPairsState(7);
  const firstSymbol = state.cards[0].symbol;
  const pair = state.cards.findIndex((card, index) => index > 0 && card.symbol === firstSymbol);
  state = game.flipPocketPairsCard(state, 0);
  state = game.flipPocketPairsCard(state, pair);
  assert.equal(state.moves, 1);
  assert.equal(state.cards[0].matched, true);
  assert.equal(state.cards[pair].matched, true);
  assert.equal(state.locked, false);
});

test('mismatched cards lock input until they are hidden again', () => {
  let state = game.createPocketPairsState(9);
  const different = state.cards.findIndex((card, index) => index > 0 && card.symbol !== state.cards[0].symbol);
  state = game.flipPocketPairsCard(state, 0);
  state = game.flipPocketPairsCard(state, different);
  assert.equal(state.locked, true);
  assert.equal(game.flipPocketPairsCard(state, 3), state);
  state = game.resolvePocketPairsMismatch(state);
  assert.equal(state.locked, false);
  assert.equal(state.firstIndex, null);
  assert.equal(state.cards[0].revealed, false);
  assert.equal(state.cards[different].revealed, false);
});

test('completed game rejects additional flips', () => {
  let state = game.createPocketPairsState(3);
  const symbols = [...new Set(state.cards.map(card => card.symbol))];
  for (const symbol of symbols) {
    const pair = state.cards.map((card, index) => ({ card, index })).filter(entry => entry.card.symbol === symbol).map(entry => entry.index);
    state = game.flipPocketPairsCard(state, pair[0]);
    state = game.flipPocketPairsCard(state, pair[1]);
  }
  assert.equal(state.completed, true);
  assert.equal(state.moves, 6);
  assert.equal(game.flipPocketPairsCard(state, 0), state);
});
