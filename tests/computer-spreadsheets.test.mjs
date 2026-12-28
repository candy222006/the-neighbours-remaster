import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/computer-spreadsheets.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const sheets = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const blank = { id: 'sheet-1', title: 'My first sheet', updatedAt: 1, cells: {} };

test('workbooks save as one bounded UTF-8 payload without changing unrelated flags', () => {
  const result = sheets.saveSpreadsheets(['story:keep'], [blank]);
  assert.equal(result.saved, true);
  assert.deepEqual(sheets.getSpreadsheets(result.flags), [blank]);
  assert.ok(result.flags.includes('story:keep'));
});

test('formulas support references, arithmetic, precedence and parentheses', () => {
  const sheet = { ...blank, cells: { A1: '12', A2: '3', B1: '=A1+A2*2', B2: '=(A1+A2)*2', B3: '=A1/3' } };
  assert.deepEqual(['B1', 'B2', 'B3'].map(cell => sheets.getCellDisplay(sheet, cell)), ['18', '30', '4']);
});

test('aggregate formulas recalculate and COUNT ignores text cells', () => {
  const sheet = { ...blank, cells: { A1: '10', A2: '20', A3: 'label', A4: '', B1: '=SUM(A1:A4)', B2: '=AVERAGE(A1:A2)', B3: '=MIN(A1:A2)', B4: '=MAX(A1:A2)', B5: '=COUNT(A1:A4)' } };
  assert.deepEqual(['B1', 'B2', 'B3', 'B4', 'B5'].map(cell => sheets.getCellDisplay(sheet, cell)), ['#VALUE!', '15', '10', '20', '2']);
});

test('formula errors are contained and arbitrary expressions are never executed', () => {
  const sheet = { ...blank, cells: { A1: '=1/0', A2: '=Z99', A3: '=UNKNOWN(A1)', A4: '=window.alert(1)', A5: '=B5', B5: '=A5' } };
  assert.deepEqual(['A1', 'A2', 'A3', 'A4', 'A5'].map(cell => sheets.getCellDisplay(sheet, cell)), ['#DIV/0!', '#REF!', '#NAME?', '#VALUE!', '#CYCLE!']);
});

test('invalid workbook data and payload overflow are rejected atomically', () => {
  const invalid = sheets.saveSpreadsheets(['keep'], [{ ...blank, cells: { Z1: 'bad' } }]);
  assert.equal(invalid.saved, false);
  assert.deepEqual(invalid.flags, ['keep']);
  const huge = Array.from({ length: sheets.MAX_SPREADSHEETS }, (_, index) => ({
    ...blank, id: 'sheet-' + index, cells: Object.fromEntries(Array.from({ length: 96 }, (_, cell) => ['ABCDEFGH'[Math.floor(cell / 12)] + (cell % 12 + 1), '🌿'.repeat(45)]))
  }));
  assert.equal(sheets.saveSpreadsheets([], huge).saved, false);
  assert.deepEqual(sheets.getSpreadsheets(['computer-spreadsheets-state:bad']), []);
});

test('workbook IDs and column labels are stable and bounded', () => {
  assert.match(sheets.createSpreadsheetId(123), /^sheet-3f-/);
  assert.deepEqual(Array.from({ length: 8 }, (_, index) => sheets.columnLabel(index)), ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']);
  assert.equal(sheets.columnLabel(8), '');
});
