export type ComputerNotebook = { id: string; title: string; body: string; updatedAt: number };
const PREFIX = 'computer-notebook:';
export const MAX_NOTEBOOKS = 20;
export const MAX_NOTEBOOK_TITLE = 60;
export const MAX_NOTEBOOK_BODY = 4000;

function decode(flag: string): ComputerNotebook | null {
  if (!flag.startsWith(PREFIX)) return null;
  try {
    const item = JSON.parse(decodeURIComponent(flag.slice(PREFIX.length))) as Partial<ComputerNotebook>;
    if (typeof item.id !== 'string' || !item.id.trim()) return null;
    if (typeof item.title !== 'string' || !item.title.trim() || item.title.length > MAX_NOTEBOOK_TITLE) return null;
    if (typeof item.body !== 'string' || item.body.length > MAX_NOTEBOOK_BODY) return null;
    if (typeof item.updatedAt !== 'number' || !Number.isFinite(item.updatedAt) || item.updatedAt < 0) return null;
    return { id: item.id, title: item.title.trim(), body: item.body, updatedAt: item.updatedAt };
  } catch { return null; }
}
function encode(item: ComputerNotebook): string {
  return PREFIX + encodeURIComponent(JSON.stringify(item));
}
function valid(item: ComputerNotebook): boolean {
  return !!item.id.trim() && !!item.title.trim() && item.title.trim().length <= MAX_NOTEBOOK_TITLE
    && item.body.length <= MAX_NOTEBOOK_BODY && Number.isFinite(item.updatedAt) && item.updatedAt >= 0;
}
export function getComputerNotebooks(flags: string[]): ComputerNotebook[] {
  return flags.map(decode).filter((item): item is ComputerNotebook => item !== null)
    .sort((a, b) => b.updatedAt - a.updatedAt || a.title.localeCompare(b.title));
}
export function saveComputerNotebook(flags: string[], notebook: ComputerNotebook): { flags: string[]; saved: boolean } {
  if (!valid(notebook)) return { flags, saved: false };
  const existing = getComputerNotebooks(flags);
  const index = existing.findIndex(item => item.id === notebook.id);
  if (index < 0 && existing.length >= MAX_NOTEBOOKS) return { flags, saved: false };
  const record = encode({ ...notebook, title: notebook.title.trim() });
  const next = flags.filter(flag => !flag.startsWith(PREFIX) || decode(flag)?.id !== notebook.id);
  next.push(record);
  return { flags: next, saved: true };
}
export function deleteComputerNotebook(flags: string[], id: string): string[] {
  const next = flags.filter(flag => !flag.startsWith(PREFIX) || decode(flag)?.id !== id);
  return next.length === flags.length ? flags : next;
}
