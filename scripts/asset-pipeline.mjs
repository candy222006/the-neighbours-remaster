import { readdir, readFile, stat, writeFile, mkdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const runtimeAssetRoot = path.join(repositoryRoot, 'public', 'assets');
const manifestPath = path.join(runtimeAssetRoot, 'asset-manifest.json');
const deferredConfigPath = path.join(repositoryRoot, 'scripts', 'asset-deferred-references.json');

export async function buildAssetManifest(assetsRoot, repoRoot = assetsRoot, runtimeFiles = [], deferredReferences = []) {
  const byPath = new Map();
  async function add(fullPath) {
    const info = await stat(fullPath);
    if (!info.isFile()) return;
    const relative = path.relative(repoRoot, fullPath).split(path.sep).join('/');
    byPath.set(relative, { path: relative, format: path.extname(fullPath).slice(1).toLowerCase(), bytes: info.size });
  }
  async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) await walk(fullPath);
      else if (entry.isFile() && fullPath !== path.join(assetsRoot, 'asset-manifest.json')) await add(fullPath);
    }
  }
  await walk(assetsRoot);
  for (const fullPath of runtimeFiles) await add(fullPath);
  const assets = [...byPath.values()].sort((a, b) => a.path.localeCompare(b.path));
  const deferred = [...deferredReferences].sort((a, b) => (a.source + a.reference).localeCompare(b.source + b.reference));
  return { schemaVersion: 1, assets, deferredReferences: deferred };
}

export function resolveRuntimeAssetPath(assetsRoot, relativePath) {
  if (typeof relativePath !== 'string' || !relativePath.trim()) throw new Error('Provide a runtime asset path.');
  const root = path.resolve(assetsRoot);
  const resolved = path.resolve(root, relativePath);
  if (resolved === root || !resolved.startsWith(root + path.sep)) throw new Error('Asset path must stay inside public/assets.');
  return resolved;
}

export function resolveWebpTarget(assetsRoot, inputPath, outputPath) {
  const input = resolveRuntimeAssetPath(assetsRoot, inputPath);
  const extension = path.extname(input).toLowerCase();
  if (!['.png', '.jpg', '.jpeg'].includes(extension)) throw new Error('Only approved PNG/JPG runtime assets can be converted to WebP.');
  const output = resolveRuntimeAssetPath(assetsRoot, outputPath || input.replace(/\.(png|jpe?g)$/i, '.webp').slice(rootLength(assetsRoot)));
  if (path.extname(output).toLowerCase() !== '.webp') throw new Error('WebP output must use the .webp extension.');
  if (input === output) throw new Error('Input and output must be different files.');
  return { input, output };
}

function rootLength(assetsRoot) {
  return path.resolve(assetsRoot).length + 1;
}

export async function convertRuntimeAssetToWebp(assetsRoot, inputPath, outputPath) {
  const { input, output } = resolveWebpTarget(assetsRoot, inputPath, outputPath);
  const existing = await stat(output).catch(() => null);
  if (existing) throw new Error('Output already exists; choose a new path. Source assets are never overwritten.');
  await mkdir(path.dirname(output), { recursive: true });
  const result = spawnSync('cwebp', ['-q', '82', '-m', '6', input, '-o', output], { stdio: 'inherit' });
  if (result.error?.code === 'ENOENT') throw new Error('cwebp is not installed. Install the WebP tools package before converting assets.');
  if (result.status !== 0) throw new Error('cwebp failed with exit code ' + result.status + '.');
  return output;
}

async function listTypeScriptFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listTypeScriptFiles(full));
    else if (entry.isFile() && /\.tsx?$/.test(entry.name)) files.push(full);
  }
  return files;
}

async function collectRuntimeReferences() {
  const allowlist = JSON.parse(await readFile(deferredConfigPath, 'utf8')).references ?? [];
  const usedDeferred = new Set();
  const runtimeFiles = new Set();
  const deferredReferences = [];
  const sourceFiles = await listTypeScriptFiles(path.join(repositoryRoot, 'src'));
  const pattern = /new URL\(\s*(['"`])([^'"`]+)\1\s*,\s*import\.meta\.url\s*\)/g;
  for (const sourceFile of sourceFiles) {
    const sourceText = await readFile(sourceFile, 'utf8');
    for (const match of sourceText.matchAll(pattern)) {
      const reference = match[2];
      const fullPath = path.resolve(path.dirname(sourceFile), reference);
      if (fullPath === repositoryRoot || !fullPath.startsWith(repositoryRoot + path.sep)) {
        throw new Error('Runtime asset reference escapes the repository: ' + path.relative(repositoryRoot, sourceFile) + ' -> ' + reference);
      }
      const info = await stat(fullPath).catch(() => null);
      if (info?.isFile()) {
        runtimeFiles.add(fullPath);
        continue;
      }
      const source = path.relative(repositoryRoot, sourceFile).split(path.sep).join('/');
      const index = allowlist.findIndex(item => item.source === source && item.reference === reference);
      if (index < 0) throw new Error('Missing runtime asset reference is not allowlisted: ' + source + ' -> ' + reference);
      usedDeferred.add(index);
      deferredReferences.push({ source, reference, reason: allowlist[index].reason });
    }
  }
  const stale = allowlist.filter((_, index) => !usedDeferred.has(index));
  if (stale.length) throw new Error('Remove stale deferred asset entries; no matching missing runtime reference remains: ' + stale.map(x => x.source + ' -> ' + x.reference).join(', '));
  return { runtimeFiles: [...runtimeFiles], deferredReferences };
}

async function createCurrentManifest() {
  const references = await collectRuntimeReferences();
  return buildAssetManifest(runtimeAssetRoot, repositoryRoot, references.runtimeFiles, references.deferredReferences);
}

async function run() {
  const [command, ...args] = process.argv.slice(2);
  if (command === 'manifest') {
    await mkdir(runtimeAssetRoot, { recursive: true });
    const manifest = await createCurrentManifest();
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
    process.stdout.write('Wrote ' + manifest.assets.length + ' runtime assets and ' + manifest.deferredReferences.length + ' explicitly deferred reference(s).\n');
    return;
  }
  if (command === 'check') {
    const expected = JSON.stringify(await createCurrentManifest(), null, 2) + '\n';
    const actual = await readFile(manifestPath, 'utf8').catch(() => '');
    if (actual !== expected) {
      console.error('Expected generated manifest:\\n' + expected);
      console.error('Committed manifest:\\n' + actual);
      throw new Error('Runtime asset manifest is missing or stale. Run npm run assets:manifest and commit the updated manifest.');
    }
    process.stdout.write('Runtime asset manifest is current.\n');
    return;
  }
  if (command === 'webp') {
    if (!args[0]) throw new Error('Usage: npm run assets:webp -- <input.png|jpg> [output.webp]');
    const output = await convertRuntimeAssetToWebp(runtimeAssetRoot, args[0], args[1]);
    process.stdout.write('Created ' + path.relative(runtimeAssetRoot, output) + '\n');
    return;
  }
  throw new Error('Choose one command: manifest, check or webp.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run().catch(error => { console.error(error.message); process.exitCode = 1; });
}
