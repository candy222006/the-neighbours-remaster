export const MAX_SPREADSHEETS = 10;
export const MAX_SHEET_TITLE = 48;
export const MAX_CELL_INPUT = 180;
export const SHEET_COLUMNS = 8;
export const SHEET_ROWS = 12;
const PREFIX = 'computer-spreadsheets-state:';
const MAX_PAYLOAD_BYTES = 36000;

export type Spreadsheet = { id: string; title: string; updatedAt: number; cells: Record<string, string> };
const CELL_RE = /^[A-H](?:[1-9]|1[0-2])$/;
const SHEET_ID_RE = /^[a-zA-Z0-9_-]{1,100}$/;

function encodePayload(value: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}
function decodePayload(value: string): unknown {
  const binary = atob(value);
  const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes)) as unknown;
}
function validSpreadsheet(value: unknown): value is Spreadsheet {
  if (!value || typeof value !== 'object') return false;
  const sheet = value as Record<string, unknown>;
  if (typeof sheet.id !== 'string' || !SHEET_ID_RE.test(sheet.id)
    || typeof sheet.title !== 'string' || !sheet.title.trim() || sheet.title.trim().length > MAX_SHEET_TITLE
    || typeof sheet.updatedAt !== 'number' || !Number.isFinite(sheet.updatedAt) || sheet.updatedAt < 0
    || !sheet.cells || typeof sheet.cells !== 'object' || Array.isArray(sheet.cells)) return false;
  const entries = Object.entries(sheet.cells as Record<string, unknown>);
  return entries.length <= SHEET_COLUMNS * SHEET_ROWS && entries.every(([cell, value]) =>
    CELL_RE.test(cell) && typeof value === 'string' && value.length <= MAX_CELL_INPUT);
}
function decode(flags: readonly string[]): Spreadsheet[] | null {
  for (let index = flags.length - 1; index >= 0; index--) {
    const flag = flags[index];
    if (!flag.startsWith(PREFIX)) continue;
    try {
      const value = decodePayload(flag.slice(PREFIX.length));
      if (!Array.isArray(value) || value.length > MAX_SPREADSHEETS || !value.every(validSpreadsheet)
        || new Set(value.map(sheet => sheet.id)).size !== value.length) continue;
      return value.map(sheet => ({ ...sheet, title: sheet.title.trim(), cells: { ...sheet.cells } }));
    } catch {
      // Try an earlier valid payload if a newer record is damaged.
    }
  }
  return null;
}
export function getSpreadsheets(flags: readonly string[]): Spreadsheet[] {
  return decode(flags) ?? [];
}
export function saveSpreadsheets(flags: readonly string[], sheets: readonly Spreadsheet[]): { flags: string[]; saved: boolean } {
  if (!Array.isArray(sheets) || sheets.length > MAX_SPREADSHEETS || !sheets.every(validSpreadsheet)
    || new Set(sheets.map(sheet => sheet.id)).size !== sheets.length) return { flags: [...flags], saved: false };
  const normalized = sheets.map(sheet => ({ ...sheet, title: sheet.title.trim(), cells: { ...sheet.cells } }));
  const json = JSON.stringify(normalized);
  const bytes = new TextEncoder().encode(json).length;
  const payload = encodePayload(normalized);
  if (bytes > MAX_PAYLOAD_BYTES || payload.length > 48000) return { flags: [...flags], saved: false };
  const next = flags.filter(flag => !flag.startsWith(PREFIX));
  if (normalized.length) next.push(PREFIX + payload);
  return { flags: next, saved: true };
}
export function createSpreadsheetId(now = Date.now()): string {
  return 'sheet-' + Math.max(0, Math.floor(now)).toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}
export function columnLabel(index: number): string {
  return index >= 0 && index < SHEET_COLUMNS ? String.fromCharCode(65 + index) : '';
}
type EvalResult = { display: string; number?: number };
function cellRange(start: string, end: string): string[] | null {
  if (!CELL_RE.test(start) || !CELL_RE.test(end)) return null;
  const c1 = start.charCodeAt(0) - 65, c2 = end.charCodeAt(0) - 65;
  const r1 = Number(start.slice(1)), r2 = Number(end.slice(1));
  const cells: string[] = [];
  for (let row = Math.min(r1, r2); row <= Math.max(r1, r2); row++) {
    for (let col = Math.min(c1, c2); col <= Math.max(c1, c2); col++) cells.push(columnLabel(col) + row);
  }
  return cells;
}
function numeric(value: EvalResult): number {
  if (value.display.startsWith('#')) throw new Error(value.display);
  if (value.display === '') return 0;
  if (value.number !== undefined) return value.number;
  const result = Number(value.display);
  if (!Number.isFinite(result)) throw new Error('#VALUE!');
  return result;
}
function evaluateCell(sheet: Spreadsheet, cell: string, stack: Set<string>): EvalResult {
  if (!CELL_RE.test(cell)) return { display: '#REF!' };
  if (stack.has(cell)) return { display: '#CYCLE!' };
  const raw = sheet.cells[cell] ?? '';
  if (!raw.startsWith('=')) {
    if (raw.trim() === '') return { display: '' };
    const number = Number(raw);
    return raw.trim() !== '' && Number.isFinite(number) ? { display: String(number), number } : { display: raw };
  }
  const next = new Set(stack);
  next.add(cell);
  try {
    const formula = raw.slice(1);
    const tokens = formula.match(/(?:\s+|(?:\d+(?:\.\d*)?|\.\d+)|[A-Z]{1,2}[0-9]{1,2}|[A-Z]+|[()+\-*/:,])/gy) ?? [];
    const compact = tokens.filter(token => !/^\s+$/.test(token));
    if (compact.join('') !== formula.replace(/\s+/g, '')) return { display: '#VALUE!' };
    let position = 0;
    const peek = (): string => compact[position] ?? '';
    const take = (): string => compact[position++] ?? '';
    const readReference = (): string => {
      const reference = take();
      if (!CELL_RE.test(reference)) throw new Error('#REF!');
      return reference;
    };
    const readRange = (): string[] => {
      const first = readReference();
      if (peek() !== ':') return [first];
      take();
      return cellRange(first, readReference()) ?? (() => { throw new Error('#REF!'); })();
    };
    const parseExpression = (): number => {
      const parsePrimary = (): number => {
        const token = take();
        if (token === '(') {
          const value = parseExpression();
          if (take() !== ')') throw new Error('#VALUE!');
          return value;
        }
        if (token === '+' || token === '-') {
          const value = parsePrimary();
          return token === '-' ? -value : value;
        }
        if (/^\d/.test(token) || /^\.\d/.test(token)) {
          const value = Number(token);
          if (!Number.isFinite(value)) throw new Error('#VALUE!');
          return value;
        }
        if (/^[A-Z]{1,2}[0-9]{1,2}$/.test(token)) {
          if (!CELL_RE.test(token)) throw new Error('#REF!');
          return numeric(evaluateCell(sheet, token, next));
        }
        if (/^[A-Z]+$/.test(token)) {
          const fn = token;
          if (!['SUM', 'AVERAGE', 'MIN', 'MAX', 'COUNT'].includes(fn)) throw new Error('#NAME?');
          if (take() !== '(') throw new Error('#NAME?');
          const values: number[] = [];
          let count = 0;
          if (peek() !== ')') {
            do {
              for (const reference of readRange()) {
                const evaluated = evaluateCell(sheet, reference, next);
                if (fn === 'COUNT') {
                  if (evaluated.number !== undefined) count++;
                } else {
                  values.push(numeric(evaluated));
                }
              }
              if (peek() !== ',') break;
              take();
            } while (true);
          }
          if (take() !== ')') throw new Error('#VALUE!');
          if (fn === 'COUNT') return count;
          if (fn === 'SUM') return values.reduce((a, b) => a + b, 0);
          if (fn === 'AVERAGE') return values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
          if (fn === 'MIN') return values.length ? Math.min(...values) : 0;
          if (fn === 'MAX') return values.length ? Math.max(...values) : 0;
        }
        throw new Error('#VALUE!');
      };
      const parseTerm = (): number => {
        let value = parsePrimary();
        while (peek() === '*' || peek() === '/') {
          const operator = take(), right = parsePrimary();
          if (operator === '/') {
            if (right === 0) throw new Error('#DIV/0!');
            value /= right;
          } else value *= right;
        }
        return value;
      };
      let value = parseTerm();
      while (peek() === '+' || peek() === '-') {
        const operator = take(), right = parseTerm();
        value = operator === '+' ? value + right : value - right;
      }
      return value;
    };
    const result = parseExpression();
    if (position !== compact.length || !Number.isFinite(result)) return { display: '#VALUE!' };
    const rounded = Math.round((result + Number.EPSILON) * 1e10) / 1e10;
    return { display: String(rounded), number: rounded };
  } catch (error) {
    const message = error instanceof Error ? error.message : '#VALUE!';
    return { display: ['#REF!', '#CYCLE!', '#VALUE!', '#DIV/0!', '#NAME?'].includes(message) ? message : '#VALUE!' };
  }
}
export function getCellDisplay(sheet: Spreadsheet, cell: string): string {
  return evaluateCell(sheet, cell, new Set()).display;
}
