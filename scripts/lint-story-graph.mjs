#!/usr/bin/env node
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';
import { inspectStoryGraph } from './story-graph-lib.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const chapterPath = path.join(root, 'src/story/chapter-1.ts');
const source = await readFile(chapterPath, 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(compiled).toString('base64');
const { chapterOneStory } = await import(moduleUrl);

async function listTypeScriptFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listTypeScriptFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.ts') && full !== chapterPath) files.push(full);
  }
  return files;
}
const sourceFiles = await listTypeScriptFiles(path.join(root, 'src'));
const sourceText = (await Promise.all(sourceFiles.map(file => readFile(file, 'utf8')))).join('\n');
const quote = value => new RegExp('([\'"`])' + value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\1');
const externalEntrypoints = Object.keys(chapterOneStory).filter(id => quote(id).test(sourceText));
const availableFlags = new Set();
for (const id of Object.keys(chapterOneStory)) {
  const beat = chapterOneStory[id];
  for (const flag of beat.enterFlags ?? []) availableFlags.add(flag);
  for (const choice of beat.choices ?? []) for (const effect of choice.effects ?? []) if (effect.flag) availableFlags.add(effect.flag);
}
for (const match of sourceText.matchAll(/['"`]([a-zA-Z0-9:_-]+)['"`]/g)) {
  const value = match[1];
  if (value.includes('-') || value.includes(':')) availableFlags.add(value);
}
const report = inspectStoryGraph(chapterOneStory, { entrypoints: ['prologue'], externalEntrypoints, availableFlags });
console.log('Story graph: ' + report.reachableCount + '/' + report.sceneCount + ' scenes reachable; ' + report.externalEntrypoints.length + ' external entry points; ' + report.terminalScenes.length + ' terminal scenes.');
for (const warning of report.warnings) console.warn('WARN ' + warning.code + ' [' + warning.scene + ']: ' + warning.detail);
for (const error of report.errors) console.error('ERROR ' + error.code + ' [' + error.scene + ']: ' + error.detail);
if (report.errors.length || report.orphaned.length) process.exitCode = 1;
