import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';
const source = await readFile(new URL('../src/world/computer-email.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const mail = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const flags = ['story:met-meera'];
test('mailbox starts with a small offline inbox and no narrative messages',()=>{
 const inbox=mail.getComputerEmails(flags);
 assert.equal(inbox.length,3);
 assert.ok(inbox.every(item=>item.folder==='inbox'));
 assert.ok(inbox.every(item=>!['ananya','meera','devika','lakshmi','nandini'].some(name=>item.from.toLowerCase().includes(name))));
 assert.equal(inbox.filter(item=>item.unread).length,2);
});
test('mail state persists in flags and leaves unrelated save data intact',()=>{
 const inbox=mail.getComputerEmails(flags);
 const result=mail.saveComputerEmails(flags,inbox);
 assert.equal(result.saved,true);
 assert.deepEqual(flags,['story:met-meera']);
 assert.ok(result.flags.includes('story:met-meera'));
 assert.deepEqual(mail.getComputerEmails(result.flags),inbox);
});
test('read, star and folder changes are saved independently',()=>{
 let current=mail.saveComputerEmails(flags,mail.getComputerEmails(flags)).flags;
 let result=mail.updateComputerEmail(current,'welcome-coastline-mail',email=>({...email,unread:false,starred:false}));
 assert.equal(result.saved,true); current=result.flags;
 result=mail.moveComputerEmail(current,'welcome-coastline-mail','archive');
 assert.equal(result.saved,true);
 const archived=mail.getComputerEmails(result.flags).find(item=>item.id==='welcome-coastline-mail');
 assert.equal(archived.folder,'archive');
 assert.equal(archived.unread,false);
 assert.equal(archived.starred,false);
});
test('deleting a message permanently preserves all other mail',()=>{
 const inbox=mail.getComputerEmails(flags);
 const result=mail.deleteComputerEmail(flags,'library-reading-list');
 assert.equal(result.saved,true);
 assert.equal(mail.getComputerEmails(result.flags).length,inbox.length-1);
 assert.ok(mail.getComputerEmails(result.flags).some(item=>item.id==='welcome-coastline-mail'));
});
test('malformed state falls back safely and does not erase unrelated flags',()=>{
 const malformed=['keep','computer-email-state:%E0%A4%A'];
 assert.equal(mail.getComputerEmails(malformed).length,3);
 const result=mail.saveComputerEmails(malformed,mail.getComputerEmails(malformed));
 assert.equal(result.saved,true);
 assert.ok(result.flags.includes('keep'));
});
test('mailbox rejects oversized, duplicate, malformed and over-capacity payloads atomically',()=>{
 const inbox=mail.getComputerEmails(flags);
 const bad=[
  [...inbox,{...inbox[0]}],
  [...inbox,{...inbox[0],id:'bad',body:'x'.repeat(5001)}],
  [...inbox,{...inbox[0],id:'bad',folder:'outbox'}],
  Array.from({length:101},(_,i)=>({...inbox[0],id:'m'+i}))
 ];
 for(const value of bad){const result=mail.saveComputerEmails(flags,value);assert.equal(result.saved,false);assert.deepEqual(result.flags,flags);}
 const huge=Array.from({length:10},(_,i)=>({...inbox[0],id:'large-'+i,body:'x'.repeat(5000)}));
 const result=mail.saveComputerEmails(flags,huge);assert.equal(result.saved,false);assert.deepEqual(result.flags,flags);
});
test('new email identifiers are distinct and stable strings',()=>{
 const first=mail.createComputerEmailId(1000);
 const second=mail.createComputerEmailId(1000);
 assert.ok(first.startsWith('mail-rs-'));
 assert.notEqual(first,second);
});

test('trash remembers the original folder so drafts can be restored correctly',()=>{
 let current=mail.saveComputerEmails(flags,mail.getComputerEmails(flags)).flags;
 const draft={id:'draft-1',folder:'drafts',direction:'outgoing',from:'Candy',fromAddress:'candy@coastline.mail',to:'friend@example.test',subject:'Hello',body:'A note',dateLabel:'DRAFT',unread:false,starred:false};
 current=mail.saveComputerEmails(current,[...mail.getComputerEmails(current),draft]).flags;
 const trashed=mail.moveComputerEmail(current,'draft-1','trash');
 assert.equal(trashed.saved,true);
 const item=mail.getComputerEmails(trashed.flags).find(email=>email.id==='draft-1');
 assert.equal(item.previousFolder,'drafts');
 const restored=mail.moveComputerEmail(trashed.flags,'draft-1',item.previousFolder);
 assert.equal(mail.getComputerEmails(restored.flags).find(email=>email.id==='draft-1').folder,'drafts');
});
