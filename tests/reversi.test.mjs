import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/reversi.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const game = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('starts with the standard four discs and four legal openings', () => {
  const state = game.createReversiState();
  assert.equal(game.countReversiDiscs(state.board).player, 2);
  assert.equal(game.countReversiDiscs(state.board).computer, 2);
  assert.equal(game.getReversiLegalMoves(state.board, 1).length, 4);
});

test('a legal opening flips the bracketed opposing disc', () => {
  const state = game.createReversiState();
  const next = game.playReversiMove(state, { row: 2, col: 4 });
  assert.equal(next.board[3][4], 1);
  assert.equal(next.board[2][4], 1);
  assert.equal(next.turn, 2);
  assert.equal(game.countReversiDiscs(next.board).player, 4);
});

test('illegal moves leave the state untouched', () => {
  const state = game.createReversiState();
  assert.equal(game.playReversiMove(state, { row: 0, col: 0 }), state);
});

test('computer chooses one of its legal moves without mutating the board', () => {
  const state = game.createReversiState();
  const before = JSON.stringify(state.board);
  const move = game.chooseReversiMove(state.board, 2);
  assert.ok(game.getReversiLegalMoves(state.board, 2).some(item => item.row === move.row && item.col === move.col));
  assert.equal(JSON.stringify(state.board), before);
});

test('computer can play a complete game to a terminal state', () => {
  let state = game.createReversiState();
  let turns = 0;
  while (!state.finished && turns < 120) {
    const moves = game.getReversiLegalMoves(state.board, state.turn);
    if (!moves.length) {
      const other = state.turn === 1 ? 2 : 1;
      if (!game.getReversiLegalMoves(state.board, other).length) break;
      state = { ...state, turn: other, passed: true };
    } else if (state.turn === 1) {
      state = game.playReversiMove(state, moves[0]);
    } else {
      const move = game.chooseReversiMove(state.board, 2);
      state = game.playReversiMove(state, move);
    }
    turns++;
  }
  assert.ok(turns < 120);
  assert.equal(state.finished, true);
  assert.equal(game.countReversiDiscs(state.board).player + game.countReversiDiscs(state.board).computer, 64);
});
