import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/computer-workspace.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const workspace = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('workspace catalogue exposes the existing computer tools without placeholder apps', () => {
  assert.deepEqual(workspace.WORKSPACE_APPS.map(app => app.id), ['projects', 'freelance', 'browser', 'files', 'notes', 'notebooks', 'spreadsheets', 'email', 'harbour', 'arcade', 'learning']);
  assert.equal(new Set(workspace.WORKSPACE_APPS.map(app => app.id)).size, workspace.WORKSPACE_APPS.length);
});

test('workspace pins are save-flag backed, stable and reversible', () => {
  const initial = ['unrelated-flag'];
  const pinned = workspace.toggleWorkspacePin(initial, 'files');
  assert.deepEqual(pinned, ['unrelated-flag', 'computer-workspace-pin:files']);
  assert.deepEqual(workspace.getWorkspacePinnedAppIds(pinned), ['files']);
  assert.deepEqual(workspace.toggleWorkspacePin(pinned, 'files'), initial);
  assert.deepEqual(workspace.getWorkspacePinnedAppIds(initial), []);
});

test('workspace task search includes unlocked projects and the current paid Work task with saved status', () => {
  const tasks = [
    { id: 'organise', title: 'Organise files', description: 'Sort the project folder', completionFlag: 'computer-task-organise' },
    { id: 'locked', title: 'Locked task', description: 'Not yet available', completionFlag: 'computer-task-locked', requiresFlag: 'met-meera' }
  ];
  const items = workspace.getWorkspaceTaskSearchItems(tasks, ['computer-task-organise', 'freelance-work-completed:12'], { id: 'proofread', title: 'Proofread a notice', description: 'Check spelling and punctuation', payout: 80 }, 'freelance-work-completed:12');
  assert.deepEqual(items.map(item => item.id), ['project-task:organise', 'work-task:proofread']);
  assert.equal(items[0].appId, 'projects');
  assert.match(items[0].detail, /Completed/);
  assert.equal(items[1].appId, 'freelance');
  assert.match(items[1].detail, /Completed today/);
  assert.deepEqual(workspace.searchWorkspaceItems('remote paid', items).map(item => item.id), ['work-task:proofread']);
});

test('workspace search requires every term and searches title, detail and keywords', () => {
  const items = [
    { id: '1', title: 'Harbour project', detail: 'A small business plan', appId: 'projects', keywords: 'task' },
    { id: '2', title: 'Coastal reading', detail: 'Saved browser article', appId: 'browser', keywords: 'reference' },
    { id: '3', title: 'Personal notes', detail: 'A private thought', appId: 'notes', keywords: 'writing' }
  ];
  assert.deepEqual(workspace.searchWorkspaceItems('harbour business', items).map(item => item.id), ['1']);
  assert.deepEqual(workspace.searchWorkspaceItems('saved article', items).map(item => item.id), ['2']);
  assert.deepEqual(workspace.searchWorkspaceItems('missing term', items), []);
  assert.deepEqual(workspace.searchWorkspaceItems('   ', items), []);
});

test('workspace search normalises accents, ranks title matches and caps results', () => {
  const items = Array.from({ length: 16 }, (_, index) => ({
    id: String(index),
    title: index === 9 ? 'Café notes' : 'Saved item ' + index,
    detail: 'Cafe reference',
    appId: 'files'
  }));
  const results = workspace.searchWorkspaceItems('cafe', items);
  assert.equal(results.length, 12);
  assert.equal(results[0].id, '9');
});


test('workspace is integrated with current computer apps, personal content and save restoration', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.ok(main.includes("id: 'workspace', title: 'WORKSPACE'"));
  assert.ok(main.includes("id: 'email', title: 'EMAIL'"));
  assert.ok(main.includes("id: 'learning', title: 'LEARNING'"));
  assert.ok(main.includes("renderComputerLearning(content, activeComputerLearningTargetId)"));
  assert.ok(main.includes("openComputerApp('learning', 'lesson:' + item.id.slice('learning-lesson:'.length))"));
  assert.ok(main.includes("flag.startsWith('learning-lesson-complete:')"));
  assert.ok(main.includes("renderComputerEmail(content)"));
  assert.ok(main.includes("openComputerApp('email', item.id.slice('email:'.length))"));
  assert.ok(main.includes("activeComputerMailFolder = targetMail.folder"));
  assert.ok(main.includes("email => ({ ...email, unread: false })"));
  assert.ok(main.includes("getComputerEmails(state.flags)"));
  assert.ok(main.includes("flag.startsWith('computer-email-state:')"));
  assert.ok(main.includes("'workspace' | 'projects' | 'freelance'"));
  assert.ok(main.includes("getComputerUserFiles(state.flags)"));
  assert.ok(main.includes("getComputerNotes(state.flags)"));
  assert.ok(main.includes("getComputerNotebooks(state.flags)"));
  assert.ok(main.includes("getSpreadsheets(state.flags)"));
  assert.ok(main.includes("appId: 'email' as const"));
  assert.ok(main.includes("renderComputerNotebooks(content)"));
  assert.ok(main.includes("renderComputerSpreadsheets(content)"));
  assert.ok(main.includes("openComputerApp('notebooks', item.id.slice('notebook:'.length))"));
  assert.ok(main.includes("openComputerApp('spreadsheets', item.id.slice('spreadsheet:'.length))"));
  assert.ok(main.includes("flag.startsWith('computer-workspace-pin:')"));
  assert.ok(main.includes("renderComputerWorkspace(content)"));
  assert.ok(main.includes("openComputerApp('projects', item.id.slice('project-task:'.length))"));
  assert.ok(main.includes('getWorkspaceTaskSearchItems('));
  assert.ok(main.includes('retainComputerTaskFlags('));
  assert.ok(main.includes('retainFreelanceCompletionFlags('));
});
