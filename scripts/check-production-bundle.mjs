import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const forbidden = ['DEVELOPER SANDBOX', 'neighbours-dev-drawer', 'RESTORE & CLOSE', 'TEMPORARY · NOT SAVED'];

async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (entry.isFile() && /\.(js|css|html)$/i.test(entry.name)) files.push(full);
  }
  return files;
}

try {
  const files = await walk(dist);
  const leaks = [];
  for (const file of files) {
    const content = await readFile(file, 'utf8');
    for (const marker of forbidden) if (content.includes(marker)) leaks.push(path.relative(root, file) + ' contains "' + marker + '"');
  }
  if (leaks.length) {
    console.error('Development-only tooling leaked into the production bundle:\n' + leaks.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('Production bundle contains no developer drawer code or labels.');
  }
} catch (error) {
  console.error('Production bundle check could not run: ' + error.message);
  process.exitCode = 1;
}
