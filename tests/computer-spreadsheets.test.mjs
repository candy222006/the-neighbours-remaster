import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../src/world/computer-spreadsheets.ts',import.meta.url),'utf8');
const javascript=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const sheet=await import('data:text/javascript;base64,'+Buffer.from(javascript).toString('base64'));
const flags=['story:unrelated'];
const blank={id:'sheet-1',title:'My first sheet',updatedAt:1,cells:{}};
test('empty sheets and unrelated flags remain intact',()=>{
 assert.deepEqual(sheet.getSpreadsheets(flags),[]);
 const saved=sheet.saveSpreadsheets(flags,[blank]);
 assert.equal(saved.saved,true);assert.ok(saved.flags.includes('story:unrelated'));
 assert.deepEqual(sheet.getSpreadsheets(saved.flags),[blank]);
});
test('cell references, arithmetic, parentheses and order of operations calculate safely',()=>{
 const value={...blank,cells:{A1:'12',A2:'3',B1:'=A1+A2*2',B2:'=(A1+A2)*2',B3:'=A1/3'}};
 assert.equal(sheet.getCellDisplay(value,'B1'),'18');
 assert.equal(sheet.getCellDisplay(value,'B2'),'30');
 assert.equal(sheet.getCellDisplay(value,'B3'),'4');
});
test('aggregate functions and ranges recalculate from referenced cells',()=>{
 const value={...blank,cells:{A1:'10',A2:'20',A3:'30',B1:'=SUM(A1:A3)',B2:'=AVERAGE(A1:A3)',B3:'=MIN(A1:A3)',B4:'=MAX(A1:A3)',B5:'=COUNT(A1:A3)'}};
 assert.deepEqual(['B1','B2','B3','B4','B5'].map(cell=>sheet.getCellDisplay(value,cell)),['60','20','10','30','3']);
});
test('formula errors are surfaced without executing arbitrary code',()=>{
 const value={...blank,cells:{A1:'=1/0',A2:'=Z99',A3:'=UNKNOWN(A1)',A4:'=window.alert(1)',A5:'=B5',B5:'=A5'}};
 assert.equal(sheet.getCellDisplay(value,'A1'),'#DIV/0!');
 assert.equal(sheet.getCellDisplay(value,'A2'),'#REF!');
 assert.equal(sheet.getCellDisplay(value,'A3'),'#NAME?');
 assert.equal(sheet.getCellDisplay(value,'A4'),'#VALUE!');
 assert.equal(sheet.getCellDisplay(value,'A5'),'#CYCLE!');
});
test('blank cells evaluate as zero inside formulas',()=>{
 const value={...blank,cells:{A1:'=SUM(B1:B3)',A2:'=B1+4'}};
 assert.equal(sheet.getCellDisplay(value,'A1'),'0');
 assert.equal(sheet.getCellDisplay(value,'A2'),'4');
});
test('workbook validation rejects invalid cells, duplicates and limits atomically',()=>{
 const bad=[
  [{...blank,cells:{Z1:'1'}}],
  [{...blank,cells:{A1:'x'.repeat(181)}}],
  [blank,{...blank}],
  Array.from({length:11},(_,i)=>({...blank,id:'s'+i})),
  [{...blank,title:' '}]
 ];
 for(const value of bad){const result=sheet.saveSpreadsheets(flags,value);assert.equal(result.saved,false);assert.deepEqual(result.flags,flags);}
});
test('corrupt stored workbook state falls back safely and can be repaired',()=>{
 const malformed=['keep','computer-spreadsheets-state:%E0%A4%A'];
 assert.deepEqual(sheet.getSpreadsheets(malformed),[]);
 const saved=sheet.saveSpreadsheets(malformed,[blank]);
 assert.equal(saved.saved,true);assert.ok(saved.flags.includes('keep'));
});
test('columns are stable and limited to eight columns',()=>{
 assert.deepEqual(Array.from({length:8},(_,i)=>sheet.columnLabel(i)),['A','B','C','D','E','F','G','H']);
 assert.equal(sheet.columnLabel(8),'');
});
