export type ComputerNotebook = { id: string; title: string; body: string; updatedAt: number };

const PREFIX = 'computer-notebooks:v1:';
export const MAX_COMPUTER_NOTEBOOKS = 12;
export const MAX_NOTEBOOK_TITLE_LENGTH = 60;
export const MAX_NOTEBOOK_BODY_LENGTH = 3000;
const MAX_PAYLOAD_BYTES = 36000;

function encodePayload(value: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function decodePayload(value: string): unknown {
  const binary = atob(value);
  const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes)) as unknown;
}

function validNotebook(value: unknown): value is ComputerNotebook {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === 'string' && !!item.id.trim() && item.id.length <= 80
    && typeof item.title === 'string' && !!item.title.trim() && item.title.trim().length <= MAX_NOTEBOOK_TITLE_LENGTH
    && typeof item.body === 'string' && item.body.length <= MAX_NOTEBOOK_BODY_LENGTH
    && typeof item.updatedAt === 'number' && Number.isFinite(item.updatedAt) && item.updatedAt >= 0;
}

export function getComputerNotebooks(flags: readonly string[]): ComputerNotebook[] {
  for (let index = flags.length - 1; index >= 0; index--) {
    const flag = flags[index];
    if (!flag.startsWith(PREFIX)) continue;
    try {
      const value = decodePayload(flag.slice(PREFIX.length));
      if (!Array.isArray(value) || value.length > MAX_COMPUTER_NOTEBOOKS || !value.every(validNotebook)) continue;
      if (new Set(value.map(item => item.id)).size !== value.length) continue;
      return value.map(item => ({ ...item, id: item.id.trim(), title: item.title.trim() }))
        .sort((a, b) => b.updatedAt - a.updatedAt || a.title.localeCompare(b.title));
    } catch {
      // A malformed payload is ignored; the remaining save flags stay untouched.
    }
  }
  return [];
}

export function saveComputerNotebooks(
  flags: readonly string[],
  notebooks: readonly ComputerNotebook[]
): { flags: string[]; saved: boolean } {
  if (!Array.isArray(notebooks) || notebooks.length > MAX_COMPUTER_NOTEBOOKS
    || !notebooks.every(validNotebook) || new Set(notebooks.map(item => item.id)).size !== notebooks.length) {
    return { flags: [...flags], saved: false };
  }
  const normalized = notebooks.map(item => ({ ...item, id: item.id.trim(), title: item.title.trim() }));
  const payload = encodePayload(normalized);
  const bytes = new TextEncoder().encode(JSON.stringify(normalized)).length;
  if (bytes > MAX_PAYLOAD_BYTES || payload.length > 48000) return { flags: [...flags], saved: false };
  const next = flags.filter(flag => !flag.startsWith(PREFIX));
  if (normalized.length) next.push(PREFIX + payload);
  return { flags: next, saved: true };
}

export function deleteComputerNotebook(flags: readonly string[], id: string): string[] {
  const notebooks = getComputerNotebooks(flags).filter(item => item.id !== id);
  const result = saveComputerNotebooks(flags, notebooks);
  return result.saved ? result.flags : [...flags];
}
