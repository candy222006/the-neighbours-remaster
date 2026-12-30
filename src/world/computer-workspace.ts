export const WORKSPACE_APPS = [
  { id: 'projects', title: 'Projects', detail: 'Personal work and saved tasks' },
  { id: 'freelance', title: 'Work', detail: 'Small remote paid tasks' },
  { id: 'browser', title: 'Browser', detail: 'Offline reading and references' },
  { id: 'files', title: 'Files', detail: 'Authored and personal documents' },
  { id: 'notes', title: 'Notes', detail: 'Quick private notes' },
  { id: 'notebooks', title: 'Notebooks', detail: 'Long-form notes and ideas' },
  { id: 'spreadsheets', title: 'Spreadsheets', detail: 'Tables, plans and calculations' },
  { id: 'email', title: 'Email', detail: 'Private offline mailbox and drafts' },
  { id: 'harbour', title: 'Harbour Days', detail: 'Run a little seaside business' },
  { id: 'arcade', title: 'Arcade', detail: 'Tidebound Trail · computer adventure' },
  { id: 'learning', title: 'Learning', detail: 'Offline courses, lessons and quizzes' }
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


/** Build searchable entries for the existing Projects task list and today's paid Work task. */
export function getWorkspaceTaskSearchItems(projectTasks: readonly { id: string; title: string; description: string; completionFlag: string; requiresFlag?: string }[], flags: readonly string[], freelanceTask: { id: string; title: string; description: string; payout: number } | null, freelanceCompletionFlag: string | null): WorkspaceSearchItem[] {
  const projects = projectTasks.filter(task => !task.requiresFlag || flags.includes(task.requiresFlag)).map(task => {
    const completed = flags.includes(task.completionFlag);
    return { id: 'project-task:' + task.id, title: task.title, detail: task.description + (completed ? ' · Completed' : ' · Not completed'), appId: 'projects' as const, keywords: 'project task ' + (completed ? 'completed finished' : 'open unfinished') };
  });
  if (!freelanceTask) return projects;
  const completed = !!freelanceCompletionFlag && flags.includes(freelanceCompletionFlag);
  return [...projects, { id: 'work-task:' + freelanceTask.id, title: freelanceTask.title, detail: freelanceTask.description + ' · Payment ₹' + freelanceTask.payout + (completed ? ' · Completed today' : ' · Available today'), appId: 'freelance' as const, keywords: 'work freelance remote paid job ' + (completed ? 'completed finished' : 'open available') }];
}
