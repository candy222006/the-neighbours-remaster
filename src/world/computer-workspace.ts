export const WORKSPACE_APPS = [
  { id: 'projects', title: 'Projects', detail: 'Personal work and saved tasks' },
  { id: 'freelance', title: 'Work', detail: 'Small remote paid tasks' },
  { id: 'browser', title: 'Browser', detail: 'Offline reading and references' },
  { id: 'files', title: 'Files', detail: 'Authored and personal documents' },
  { id: 'notes', title: 'Notes', detail: 'Private writing and saved thoughts' },
  { id: 'harbour', title: 'Harbour Days', detail: 'Run a little seaside business' }
] as const;

export type WorkspaceAppId = typeof WORKSPACE_APPS[number]['id'];
export type WorkspaceSearchItem = {
  id: string;
  title: string;
  detail: string;
  appId: WorkspaceAppId;
  keywords?: string;
};

const PIN_PREFIX = 'computer-workspace-pin:';

function normalize(value: string): string {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase();
}

export function getWorkspacePinnedAppIds(flags: readonly string[]): WorkspaceAppId[] {
  return WORKSPACE_APPS.filter(app => flags.includes(PIN_PREFIX + app.id)).map(app => app.id);
}

export function toggleWorkspacePin(flags: readonly string[], appId: WorkspaceAppId): string[] {
  const pin = PIN_PREFIX + appId;
  return flags.includes(pin) ? flags.filter(flag => flag !== pin) : [...flags, pin];
}

export function searchWorkspaceItems(query: string, items: readonly WorkspaceSearchItem[]): WorkspaceSearchItem[] {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return items
    .map((item, index) => {
      const title = normalize(item.title);
      const haystack = normalize([item.title, item.detail, item.keywords ?? ''].join(' '));
      const matches = terms.every(term => haystack.includes(term));
      const score = matches
        ? terms.reduce((total, term) => total + (title.startsWith(term) ? 4 : title.includes(term) ? 2 : 0), 0)
        : -1;
      return { item, index, score };
    })
    .filter(result => result.score >= 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 12)
    .map(result => result.item);
}
