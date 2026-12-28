export type ComputerHandoffDirection = 'to-phone' | 'to-computer';
export type ComputerHandoff = {
  id: string;
  direction: ComputerHandoffDirection;
  title: string;
  body: string;
  createdAt: number;
};
const PREFIX = 'computer-device-handoffs:v1:';
export const MAX_HANDOFFS = 12;
export const MAX_HANDOFF_TITLE = 80;
export const MAX_HANDOFF_BODY = 2000;
function normalise(value: unknown): ComputerHandoff[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: ComputerHandoff[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const row = item as Record<string, unknown>;
    if (typeof row.id !== 'string' || !row.id.trim() || seen.has(row.id)) continue;
    if (row.direction !== 'to-phone' && row.direction !== 'to-computer') continue;
    if (typeof row.title !== 'string' || typeof row.body !== 'string') continue;
    const title = row.title.trim().slice(0, MAX_HANDOFF_TITLE);
    const body = row.body.slice(0, MAX_HANDOFF_BODY);
    if (!title || !body.trim()) continue;
    seen.add(row.id);
    result.push({ id: row.id.slice(0, 80), direction: row.direction, title, body,
      createdAt: typeof row.createdAt === 'number' && Number.isFinite(row.createdAt) ? row.createdAt : 0 });
    if (result.length >= MAX_HANDOFFS) break;
  }
  return result;
}
export function getComputerHandoffs(flags: readonly string[]): ComputerHandoff[] {
  const saved = [...flags].reverse().find(flag => flag.startsWith(PREFIX));
  if (!saved) return [];
  try { return normalise(JSON.parse(decodeURIComponent(saved.slice(PREFIX.length)))); }
  catch { return []; }
}
export function saveComputerHandoffs(flags: readonly string[], handoffs: ComputerHandoff[]): string[] | null {
  if (!Array.isArray(handoffs) || handoffs.length > MAX_HANDOFFS || handoffs.some(item => !item || typeof item.title !== 'string' || item.title.trim().length > MAX_HANDOFF_TITLE || typeof item.body !== 'string' || item.body.length > MAX_HANDOFF_BODY)) return null;
  const clean = normalise(handoffs);
  if (clean.length !== handoffs.length) return null;
  const payload = PREFIX + encodeURIComponent(JSON.stringify(clean));
  if (payload.length > 18000) return null;
  return [...flags.filter(flag => !flag.startsWith(PREFIX)), ...(clean.length ? [payload] : [])];
}
export function addComputerHandoff(flags: readonly string[], direction: ComputerHandoffDirection, title: string, body: string, id: string, createdAt: number): string[] | null {
  const current = getComputerHandoffs(flags);
  if (current.length >= MAX_HANDOFFS) return null;
  return saveComputerHandoffs(flags, [...current, { id, direction, title, body, createdAt }]);
}
export function removeComputerHandoff(flags: readonly string[], id: string): string[] {
  return saveComputerHandoffs(flags, getComputerHandoffs(flags).filter(item => item.id !== id)) ?? [...flags];
}
