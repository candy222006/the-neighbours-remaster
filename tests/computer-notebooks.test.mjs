import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';
const source = await readFile(new URL('../src/world/computer-notebooks.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const notebooks = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const first = { id: 'note-1', title: 'Project ideas', body: 'A first thought.', updatedAt: 10 };
const second = { id: 'note-2', title: 'Shopping list', body: 'Milk and bread.', updatedAt: 20 };

test('notebooks save to existing flags without mutating source or unrelated data', () => {
 const flags=['story:met-meera','computer-note:legacy note'];
 const saved=notebooks.saveComputerNotebook(flags,first);
 assert.equal(saved.saved,true);
 assert.deepEqual(flags,['story:met-meera','computer-note:legacy note']);
 assert.deepEqual(notebooks.getComputerNotebooks(saved.flags),[first]);
 assert.ok(saved.flags.includes('story:met-meera'));
});
test('notebooks sort by most recently edited and update in place', () => {
 const one=notebooks.saveComputerNotebook([],first);
 const two=notebooks.saveComputerNotebook(one.flags,second);
 assert.deepEqual(notebooks.getComputerNotebooks(two.flags).map(x=>x.id),['note-2','note-1']);
 const changed=notebooks.saveComputerNotebook(two.flags,{...first,body:'Revised',updatedAt:30});
 assert.equal(notebooks.getComputerNotebooks(changed.flags).length,2);
 assert.equal(notebooks.getComputerNotebooks(changed.flags)[0].body,'Revised');
});
test('invalid notebook data is rejected atomically', () => {
 for(const invalid of [
  {...first,title:'  '},{...first,title:'x'.repeat(61)},{...first,body:'x'.repeat(4001)},
  {...first,id:''},{...first,updatedAt:-1},{...first,updatedAt:NaN}
 ]) {
  const result=notebooks.saveComputerNotebook([],invalid);
  assert.equal(result.saved,false);
  assert.deepEqual(result.flags,[]);
 }
});
test('malformed notebook flags are ignored and preserved when another note is saved', () => {
 const flags=['keep','computer-notebook:%E0%A4%A','computer-notebook:%7Bbad'];
 const saved=notebooks.saveComputerNotebook(flags,first);
 assert.equal(saved.saved,true);
 assert.deepEqual(notebooks.getComputerNotebooks(saved.flags),[first]);
 assert.ok(saved.flags.includes('keep'));
 assert.ok(saved.flags.includes('computer-notebook:%E0%A4%A'));
});
test('notebook deletion removes only the selected record', () => {
 const one=notebooks.saveComputerNotebook(['keep'],first);
 const two=notebooks.saveComputerNotebook(one.flags,second);
 const removed=notebooks.deleteComputerNotebook(two.flags,first.id);
 assert.deepEqual(notebooks.getComputerNotebooks(removed),[second]);
 assert.ok(removed.includes('keep'));
 assert.deepEqual(notebooks.deleteComputerNotebook(removed,'missing'),removed);
});
test('a new notebook cannot exceed the per-save notebook limit', () => {
 let flags=[];
 for(let i=0;i<notebooks.MAX_NOTEBOOKS;i++){
  const result=notebooks.saveComputerNotebook(flags,{id:'n'+i,title:'Note '+i,body:'',updatedAt:i});
  assert.equal(result.saved,true); flags=result.flags;
 }
 const rejected=notebooks.saveComputerNotebook(flags,{id:'overflow',title:'Too many',body:'',updatedAt:100});
 assert.equal(rejected.saved,false);
 assert.equal(notebooks.getComputerNotebooks(rejected.flags).length,notebooks.MAX_NOTEBOOKS);
});
