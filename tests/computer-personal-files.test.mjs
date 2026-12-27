import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../src/world/computer-personal-files.ts',import.meta.url),'utf8');
const javascript=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const workspace=await import('data:text/javascript;base64,'+Buffer.from(javascript).toString('base64'));
const flags=['unrelated:story-flag'];
const initial=workspace.getPersonalWorkspace(flags);
test('new saves receive a personal folder and no personal documents',()=>{
 assert.deepEqual(initial,{folders:[{id:'personal',name:'Personal'}],files:[]});
});
test('folders and documents persist in existing flags without disturbing unrelated state',()=>{
 const value={folders:[...initial.folders,{id:'study',name:'Study'}],files:[{id:'file1',folderId:'study',title:'Reading list',body:'Novel\nTravel guide',updatedAt:123}]};
 const saved=workspace.savePersonalWorkspace(flags,value);
 assert.equal(saved.saved,true);assert.ok(saved.flags.includes(flags[0]));
 assert.deepEqual(workspace.getPersonalWorkspace(saved.flags),value);
});
test('folder and document limits and text validation are enforced atomically',()=>{
 const tooManyFolders={folders:[...initial.folders,...Array.from({length:8},(_,i)=>({id:'f'+i,name:'Folder '+i}))],files:[]};
 const tooManyFiles={folders:initial.folders,files:Array.from({length:21},(_,i)=>({id:'d'+i,folderId:'personal',title:'File '+i,body:'',updatedAt:1}))};
 const invalidFolder={folders:[...initial.folders,{id:'bad',name:'x'.repeat(33)}],files:[]};
 const invalidFile={folders:initial.folders,files:[{id:'d',folderId:'missing',title:'Title',body:'',updatedAt:1}]};
 for(const value of [tooManyFolders,tooManyFiles,invalidFolder,invalidFile]){const saved=workspace.savePersonalWorkspace(flags,value);assert.equal(saved.saved,false);assert.deepEqual(saved.flags,flags);}
});
test('empty titles, oversized content, duplicate IDs and missing default folder are rejected',()=>{
 const invalid=[
  {folders:initial.folders,files:[{id:'d',folderId:'personal',title:' ',body:'',updatedAt:1}]},
  {folders:initial.folders,files:[{id:'d',folderId:'personal',title:'Title',body:'x'.repeat(4001),updatedAt:1}]},
  {folders:initial.folders,files:[{id:'d',folderId:'personal',title:'One',body:'',updatedAt:1},{id:'d',folderId:'personal',title:'Two',body:'',updatedAt:1}]},
  {folders:[{id:'other',name:'Other'}],files:[]}
 ];
 for(const value of invalid){assert.equal(workspace.savePersonalWorkspace(flags,value).saved,false);}
});
test('corrupt local workspace data safely falls back and can be repaired',()=>{
 const malformed=['keep','computer-personal-files-state:%E0%A4%A'];
 assert.deepEqual(workspace.getPersonalWorkspace(malformed),initial);
 const repaired=workspace.savePersonalWorkspace(malformed,initial);
 assert.equal(repaired.saved,true);assert.ok(repaired.flags.includes('keep'));
});
