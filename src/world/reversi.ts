export type Disc = 0 | 1 | 2;
export type ReversiMove = { row: number; col: number };
export type ReversiState = {
  board: Disc[][];
  turn: 1 | 2;
  lastMove: ReversiMove | null;
  passed: boolean;
  finished: boolean;
};

const DIRECTIONS = [-1, 0, 1].flatMap(row => [-1, 0, 1].filter(col => row !== 0 || col !== 0).map(col => [row, col] as const));
const WEIGHTS = [
  [120, -25, 20, 8, 8, 20, -25, 120],
  [-25, -45, -5, -3, -3, -5, -45, -25],
  [20, -5, 15, 3, 3, 15, -5, 20],
  [8, -3, 3, 3, 3, 3, -3, 8],
  [8, -3, 3, 3, 3, 3, -3, 8],
  [20, -5, 15, 3, 3, 15, -5, 20],
  [-25, -45, -5, -3, -3, -5, -45, -25],
  [120, -25, 20, 8, 8, 20, -25, 120]
];

export function createReversiState(): ReversiState {
  const board: Disc[][] = Array.from({ length: 8 }, () => Array<Disc>(8).fill(0));
  board[3][3] = 2; board[3][4] = 1; board[4][3] = 1; board[4][4] = 2;
  return { board, turn: 1, lastMove: null, passed: false, finished: false };
}

function captures(board: Disc[][], row: number, col: number, player: 1 | 2): ReversiMove[] {
  if (row < 0 || row > 7 || col < 0 || col > 7 || board[row][col] !== 0) return [];
  const opponent = player === 1 ? 2 : 1;
  const result: ReversiMove[] = [];
  for (const [dr, dc] of DIRECTIONS) {
    let r = row + dr, c = col + dc;
    const line: ReversiMove[] = [];
    while (r >= 0 && r < 8 && c >= 0 && c < 8 && board[r][c] === opponent) {
      line.push({ row: r, col: c }); r += dr; c += dc;
    }
    if (line.length && r >= 0 && r < 8 && c >= 0 && c < 8 && board[r][c] === player) result.push(...line);
  }
  return result;
}

export function getReversiLegalMoves(board: Disc[][], player: 1 | 2): ReversiMove[] {
  const moves: ReversiMove[] = [];
  for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
    if (captures(board, row, col, player).length) moves.push({ row, col });
  }
  return moves;
}

export function playReversiMove(state: ReversiState, move: ReversiMove): ReversiState {
  if (state.finished || !Number.isInteger(move.row) || !Number.isInteger(move.col)) return state;
  const flipped = captures(state.board, move.row, move.col, state.turn);
  if (!flipped.length) return state;
  const board = state.board.map(row => [...row]);
  board[move.row][move.col] = state.turn;
  for (const cell of flipped) board[cell.row][cell.col] = state.turn;
  const opponent = state.turn === 1 ? 2 : 1;
  const nextMoves = getReversiLegalMoves(board, opponent);
  if (nextMoves.length) return { board, turn: opponent, lastMove: move, passed: false, finished: false };
  const ownMoves = getReversiLegalMoves(board, state.turn);
  if (ownMoves.length) return { board, turn: state.turn, lastMove: move, passed: true, finished: false };
  return { board, turn: state.turn, lastMove: move, passed: false, finished: true };
}

function evaluate(board: Disc[][]): number {
  let score = 0, occupied = 0;
  for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
    const disc = board[row][col];
    if (disc) { occupied++; score += (disc === 2 ? 1 : -1) * WEIGHTS[row][col]; }
  }
  const aiMobility = getReversiLegalMoves(board, 2).length;
  const playerMobility = getReversiLegalMoves(board, 1).length;
  const mobility = 7 * (aiMobility - playerMobility);
  let ai = 0, human = 0;
  for (const row of board) for (const disc of row) { if (disc === 2) ai++; else if (disc === 1) human++; }
  const discWeight = occupied > 48 ? 5 : 1;
  return score + mobility + (ai - human) * discWeight;
}

function terminalScore(board: Disc[][]): number {
  let ai = 0, human = 0;
  for (const row of board) for (const disc of row) { if (disc === 2) ai++; else if (disc === 1) human++; }
  return (ai - human) * 1000;
}

export function chooseReversiMove(board: Disc[][], depth = 3): ReversiMove | null {
  const moves = getReversiLegalMoves(board, 2).sort((a, b) => WEIGHTS[b.row][b.col] - WEIGHTS[a.row][a.col]);
  if (!moves.length) return null;
  const search = (position: Disc[][], player: 1 | 2, remaining: number, alpha: number, beta: number): number => {
    const current = getReversiLegalMoves(position, player);
    const other = player === 1 ? 2 : 1;
    if (!current.length) {
      if (!getReversiLegalMoves(position, other).length) return terminalScore(position);
      return search(position, other, remaining - 1, alpha, beta);
    }
    if (remaining <= 0) return evaluate(position);
    const maximizing = player === 2;
    let best = maximizing ? -Infinity : Infinity;
    for (const move of current) {
      const next = playReversiMove({ board: position, turn: player, lastMove: null, passed: false, finished: false }, move).board;
      const value = search(next, other, remaining - 1, alpha, beta);
      best = maximizing ? Math.max(best, value) : Math.min(best, value);
      if (maximizing) alpha = Math.max(alpha, best); else beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return best;
  };
  let bestMove = moves[0], bestScore = -Infinity;
  for (const move of moves) {
    const next = playReversiMove({ board, turn: 2, lastMove: null, passed: false, finished: false }, move).board;
    const score = search(next, 1, Math.max(1, Math.min(5, Math.floor(depth))) - 1, -Infinity, Infinity);
    if (score > bestScore) { bestScore = score; bestMove = move; }
  }
  return bestMove;
}

export function countReversiDiscs(board: Disc[][]): { player: number; computer: number } {
  let player = 0, computer = 0;
  for (const row of board) for (const disc of row) { if (disc === 1) player++; else if (disc === 2) computer++; }
  return { player, computer };
}
