import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';
const source = await readFile(new URL('../src/world/computer-projects.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const projects = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const first = { id:'project-1', title:'Photo journal', description:'Collect and organise favourite photographs.', priority:'high', completed:false, updatedAt:10, tasks:[{id:'task-1',title:'Choose a theme',completed:false}] };
const second = { id:'project-2', title:'Garden notes', description:'', priority:'normal', completed:true, updatedAt:20, tasks:[] };

test('projects persist in existing flags without mutating source or unrelated records',()=>{
 const flags=['story:met-meera','another-system:value'];
 const result=projects.saveComputerProject(flags,first);
 assert.equal(result.saved,true);
 assert.deepEqual(flags,['story:met-meera','another-system:value']);
 assert.deepEqual(projects.getComputerProjects(result.flags),[first]);
 assert.ok(result.flags.includes('story:met-meera'));
});
test('projects sort active first, then by latest update',()=>{
 const one=projects.saveComputerProject([],second);
 const two=projects.saveComputerProject(one.flags,first);
 assert.deepEqual(projects.getComputerProjects(two.flags).map(item=>item.id),['project-1','project-2']);
 const changed=projects.saveComputerProject(two.flags,{...first,updatedAt:30});
 assert.equal(projects.getComputerProjects(changed.flags)[0].updatedAt,30);
});
test('project validation rejects oversized or malformed data atomically',()=>{
 for(const invalid of [
  {...first,title:' '},{...first,title:'x'.repeat(61)},{...first,description:'x'.repeat(241)},
  {...first,priority:'urgent'},{...first,updatedAt:-1},{...first,tasks:Array.from({length:31},(_,i)=>({id:'t'+i,title:'Task',completed:false}))},
  {...first,tasks:[{id:'same',title:'One',completed:false},{id:'same',title:'Two',completed:false}]}
 ]) {
  const result=projects.saveComputerProject([],invalid);
  assert.equal(result.saved,false);
  assert.deepEqual(result.flags,[]);
 }
});
test('malformed project records are ignored and preserved',()=>{
 const flags=['keep','computer-project:%E0%A4%A','computer-project:%7Bbad'];
 const result=projects.saveComputerProject(flags,first);
 assert.equal(result.saved,true);
 assert.deepEqual(projects.getComputerProjects(result.flags),[first]);
 assert.ok(result.flags.includes('keep'));
 assert.ok(result.flags.includes('computer-project:%E0%A4%A'));
});
test('deleting one project preserves the others and unrelated save data',()=>{
 const one=projects.saveComputerProject(['keep'],first);
 const two=projects.saveComputerProject(one.flags,second);
 const removed=projects.deleteComputerProject(two.flags,first.id);
 assert.deepEqual(projects.getComputerProjects(removed),[second]);
 assert.ok(removed.includes('keep'));
 assert.deepEqual(projects.deleteComputerProject(removed,'missing'),removed);
});
test('a save slot cannot exceed the project limit',()=>{
 let flags=[];
 for(let i=0;i<projects.MAX_COMPUTER_PROJECTS;i++){
  const result=projects.saveComputerProject(flags,{...first,id:'p'+i,title:'Project '+i,tasks:[]});
  assert.equal(result.saved,true); flags=result.flags;
 }
 const overflow=projects.saveComputerProject(flags,{...first,id:'overflow',title:'Overflow'});
 assert.equal(overflow.saved,false);
 assert.equal(projects.getComputerProjects(overflow.flags).length,projects.MAX_COMPUTER_PROJECTS);
});
