export type TideboundInput = { moveX: number; moveY: number; dash?: boolean };
export type TideboundPlayer = {
  x: number;
  y: number;
  health: number;
  invulnerable: number;
  dashCooldown: number;
  dashTimer: number;
};
export type TideboundState = {
  level: number;
  player: TideboundPlayer;
  collectedMarkers: string[];
  collectedMedkits: string[];
  elapsed: number;
  won: boolean;
  failed: boolean;
  hint: string;
};
export type TideboundLevel = {
  id: number;
  name: string;
  description: string;
  map: readonly string[];
  requiredMarkers: number;
};
export type TideboundProgress = {
  unlockedLevel: number;
  lastLevel: number;
  completedLevels: number[];
  bestTimes: Record<string, number>;
  totalMarkers: number;
  runs: number;
};

export const TIDEBOUND_TILE_SIZE = 40;
export const TIDEBOUND_LEVELS: readonly TideboundLevel[] = [
  {
    id: 1, name: 'Shoreline Approach',
    description: 'Follow the open beach, collect three signal markers and reach the beacon.',
    requiredMarkers: 3,
    map: [
      '####################',
      '#S....#............#',
      '#.....#....M.......#',
      '#.....#............#',
      '#..M...............#',
      '#.....####.........#',
      '#..............H...#',
      '#........M.........#',
      '#...............#..#',
      '#....H..........#E.#',
      '#........K.........#',
      '####################'
    ]
  },
  {
    id: 2, name: 'Dune Passage',
    description: 'Cut through the dunes. Watch the narrow turns and keep a medkit in reach.',
    requiredMarkers: 3,
    map: [
      '####################',
      '#S...#.............#',
      '#....#...M.........#',
      '#....#.............#',
      '#..H.....####......#',
      '#.......M..........#',
      '#.............#....#',
      '#..###........#..M.#',
      '#.............#....#',
      '#...K.........H..E.#',
      '#..................#',
      '####################'
    ]
  },
  {
    id: 3, name: 'Old Pier',
    description: 'Cross the weathered pier and gather the markers before the final beacon.',
    requiredMarkers: 3,
    map: [
      '####################',
      '#S...........#.....#',
      '#...M........#.....#',
      '#.................H#',
      '#....####..........#',
      '#....#.............#',
      '#....#..M..........#',
      '#.......#..........#',
      '#.......#..###.....#',
      '#...H...#.....M..E.#',
      '#.......K..........#',
      '####################'
    ]
  },
  {
    id: 4, name: 'Lighthouse Rise',
    description: 'Make the final climb through the rocky path and bring the coastal signal back online.',
    requiredMarkers: 3,
    map: [
      '####################',
      '#S...........#....E#',
      '#..M.........#.....#',
      '#......H...........#',
      '#..###.......####..#',
      '#........M.........#',
      '#.........#........#',
      '#....H....#..M.....#',
      '#.........#........#',
      '#.................K#',
      '#..................#',
      '####################'
    ]
  }
];

const PROGRESS_PREFIX = 'computer-tidebound-progress:v1:';
const MAX_LEVEL = TIDEBOUND_LEVELS.length;
const PLAYER_RADIUS = 10;

function tileAt(level: TideboundLevel, x: number, y: number): string {
  const column = Math.floor(x / TIDEBOUND_TILE_SIZE);
  const row = Math.floor(y / TIDEBOUND_TILE_SIZE);
  if (row < 0 || row >= level.map.length || column < 0 || column >= level.map[row].length) return '#';
  return level.map[row][column];
}

function findTile(level: TideboundLevel, kind: string): { x: number; y: number } {
  for (let y = 0; y < level.map.length; y += 1) {
    for (let x = 0; x < level.map[y].length; x += 1) {
      if (level.map[y][x] === kind) return { x, y };
    }
  }
  return { x: 1, y: 1 };
}

function canOccupy(level: TideboundLevel, x: number, y: number): boolean {
  const r = PLAYER_RADIUS;
  return [
    [x - r, y - r], [x + r, y - r],
    [x - r, y + r], [x + r, y + r]
  ].every(([px, py]) => tileAt(level, px, py) !== '#');
}

export function createTideboundState(levelId: number): TideboundState | null {
  const level = TIDEBOUND_LEVELS.find(item => item.id === levelId);
  if (!level) return null;
  const start = findTile(level, 'S');
  return {
    level: levelId,
    player: {
      x: (start.x + 0.5) * TIDEBOUND_TILE_SIZE,
      y: (start.y + 0.5) * TIDEBOUND_TILE_SIZE,
      health: 3, invulnerable: 0, dashCooldown: 0, dashTimer: 0
    },
    collectedMarkers: [], collectedMedkits: [], elapsed: 0,
    won: false, failed: false,
    hint: 'Find all three signal markers, then reach the beacon.'
  };
}

export function stepTideboundState(state: TideboundState, input: TideboundInput, deltaSeconds: number): TideboundState {
  if (state.won || state.failed) return state;
  const level = TIDEBOUND_LEVELS.find(item => item.id === state.level);
  if (!level) return state;
  const dt = Math.min(0.05, Math.max(0, Number.isFinite(deltaSeconds) ? deltaSeconds : 0));
  const player: TideboundPlayer = {
    ...state.player,
    invulnerable: Math.max(0, state.player.invulnerable - dt),
    dashCooldown: Math.max(0, state.player.dashCooldown - dt),
    dashTimer: Math.max(0, state.player.dashTimer - dt)
  };
  if (input.dash && player.dashCooldown <= 0) {
    player.dashTimer = 0.18;
    player.dashCooldown = 0.9;
  }
  const length = Math.hypot(input.moveX, input.moveY);
  if (length > 0) {
    const moveX = input.moveX / length;
    const moveY = input.moveY / length;
    const speed = player.dashTimer > 0 ? 340 : 180;
    const nextX = player.x + moveX * speed * dt;
    const nextY = player.y + moveY * speed * dt;
    if (canOccupy(level, nextX, player.y)) player.x = nextX;
    if (canOccupy(level, player.x, nextY)) player.y = nextY;
  }
  const collectedMarkers = [...state.collectedMarkers];
  const collectedMedkits = [...state.collectedMedkits];
  let hint = state.hint;
  const column = Math.floor(player.x / TIDEBOUND_TILE_SIZE);
  const row = Math.floor(player.y / TIDEBOUND_TILE_SIZE);
  const tileId = column + ',' + row;
  const tile = tileAt(level, player.x, player.y);
  if (tile === 'M' && !collectedMarkers.includes(tileId)) {
    collectedMarkers.push(tileId);
    hint = 'Signal marker collected.';
  }
  if (tile === 'K' && !collectedMedkits.includes(tileId)) {
    collectedMedkits.push(tileId);
    player.health = Math.min(3, player.health + 1);
    hint = 'First-aid kit collected.';
  }
  let failed: boolean = state.failed;
  let won: boolean = state.won;
  if (tile === 'H' && player.invulnerable <= 0) {
    player.health -= 1;
    const start = findTile(level, 'S');
    player.x = (start.x + 0.5) * TIDEBOUND_TILE_SIZE;
    player.y = (start.y + 0.5) * TIDEBOUND_TILE_SIZE;
    player.invulnerable = 1.1;
    player.dashTimer = 0;
    hint = player.health > 0 ? 'A tide surge pushed you back. Keep moving.' : 'The tide overwhelmed this run. Try the stage again.';
    failed = player.health <= 0;
  }
  if (tile === 'E') {
    if (collectedMarkers.length >= level.requiredMarkers) {
      won = true;
      hint = 'Beacon reached. Stage complete.';
    } else {
      hint = 'Find all three signal markers before reaching the beacon.';
    }
  }
  return {
    level: state.level, player, collectedMarkers, collectedMedkits,
    elapsed: state.elapsed + dt, won, failed, hint
  };
}

function defaultProgress(): TideboundProgress {
  return { unlockedLevel: 1, lastLevel: 1, completedLevels: [], bestTimes: {}, totalMarkers: 0, runs: 0 };
}

function normalizeProgress(value: unknown): TideboundProgress {
  if (!value || typeof value !== 'object') return defaultProgress();
  const raw = value as Partial<TideboundProgress>;
  const completedLevels = Array.isArray(raw.completedLevels)
    ? [...new Set(raw.completedLevels.filter(level => Number.isInteger(level) && level >= 1 && level <= MAX_LEVEL))]
    : [];
  const unlockedLevel = Math.max(
    1,
    Math.min(MAX_LEVEL, Number.isInteger(raw.unlockedLevel) ? raw.unlockedLevel as number : 1),
    ...completedLevels.map(level => Math.min(MAX_LEVEL, level + 1))
  );
  const bestTimes: Record<string, number> = {};
  if (raw.bestTimes && typeof raw.bestTimes === 'object') {
    for (const [key, time] of Object.entries(raw.bestTimes)) {
      const level = Number(key);
      if (Number.isInteger(level) && level >= 1 && level <= MAX_LEVEL && typeof time === 'number' && Number.isFinite(time) && time > 0) {
        bestTimes[String(level)] = time;
      }
    }
  }
  const lastLevel = Number.isInteger(raw.lastLevel) && (raw.lastLevel as number) >= 1
    ? Math.min(unlockedLevel, raw.lastLevel as number)
    : 1;
  return {
    unlockedLevel, lastLevel, completedLevels, bestTimes,
    totalMarkers: Number.isSafeInteger(raw.totalMarkers) && (raw.totalMarkers as number) >= 0 ? raw.totalMarkers as number : 0,
    runs: Number.isSafeInteger(raw.runs) && (raw.runs as number) >= 0 ? raw.runs as number : 0
  };
}

export function getTideboundProgress(flags: readonly string[]): TideboundProgress {
  const flag = flags.find(item => item.startsWith(PROGRESS_PREFIX));
  if (!flag) return defaultProgress();
  try {
    return normalizeProgress(JSON.parse(decodeURIComponent(flag.slice(PROGRESS_PREFIX.length))));
  } catch {
    return defaultProgress();
  }
}

export function saveTideboundProgress(flags: readonly string[], progress: TideboundProgress): string[] {
  return [
    ...flags.filter(flag => !flag.startsWith(PROGRESS_PREFIX)),
    PROGRESS_PREFIX + encodeURIComponent(JSON.stringify(normalizeProgress(progress)))
  ];
}

export function setTideboundLastLevel(flags: readonly string[], level: number): string[] {
  const progress = getTideboundProgress(flags);
  if (!Number.isInteger(level) || level < 1 || level > progress.unlockedLevel) return [...flags];
  return saveTideboundProgress(flags, { ...progress, lastLevel: level });
}

export function recordTideboundClear(flags: readonly string[], level: number, elapsed: number, markers = 3): string[] {
  const progress = getTideboundProgress(flags);
  if (!Number.isInteger(level) || level < 1 || level > MAX_LEVEL || !Number.isFinite(elapsed) || elapsed <= 0) return [...flags];
  const best = progress.bestTimes[String(level)];
  const bestTimes = { ...progress.bestTimes, [String(level)]: best === undefined ? elapsed : Math.min(best, elapsed) };
  return saveTideboundProgress(flags, {
    ...progress,
    unlockedLevel: Math.max(progress.unlockedLevel, Math.min(MAX_LEVEL, level + 1)),
    lastLevel: Math.min(MAX_LEVEL, level + 1),
    completedLevels: [...new Set([...progress.completedLevels, level])],
    bestTimes,
    totalMarkers: progress.totalMarkers + Math.max(0, Math.floor(markers)),
    runs: progress.runs + 1
  });
}

export function getTideboundLevelCount(): number {
  return MAX_LEVEL;
}
