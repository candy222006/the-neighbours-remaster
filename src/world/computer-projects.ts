export type ProjectPriority = 'low' | 'normal' | 'high';
export type ProjectTask = { id: string; title: string; completed: boolean };
export type ComputerProject = {
  id: string;
  title: string;
  description: string;
  priority: ProjectPriority;
  completed: boolean;
  updatedAt: number;
  tasks: ProjectTask[];
};
const PREFIX = 'computer-project:';
export const MAX_COMPUTER_PROJECTS = 12;
export const MAX_PROJECT_TITLE = 60;
export const MAX_PROJECT_DESCRIPTION = 240;
export const MAX_PROJECT_TASKS = 30;
export const MAX_PROJECT_TASK_TITLE = 100;

function validTask(task: ProjectTask): boolean {
  return typeof task.id === 'string' && !!task.id.trim()
    && typeof task.title === 'string' && !!task.title.trim()
    && task.title.trim().length <= MAX_PROJECT_TASK_TITLE
    && typeof task.completed === 'boolean';
}
function validProject(project: ComputerProject): boolean {
  return typeof project.id === 'string' && !!project.id.trim()
    && typeof project.title === 'string' && !!project.title.trim()
    && project.title.trim().length <= MAX_PROJECT_TITLE
    && typeof project.description === 'string' && project.description.length <= MAX_PROJECT_DESCRIPTION
    && ['low', 'normal', 'high'].includes(project.priority)
    && typeof project.completed === 'boolean'
    && typeof project.updatedAt === 'number' && Number.isFinite(project.updatedAt) && project.updatedAt >= 0
    && Array.isArray(project.tasks) && project.tasks.length <= MAX_PROJECT_TASKS
    && project.tasks.every(validTask)
    && new Set(project.tasks.map(task => task.id)).size === project.tasks.length;
}
function decode(flag: string): ComputerProject | null {
  if (!flag.startsWith(PREFIX)) return null;
  try {
    const project = JSON.parse(decodeURIComponent(flag.slice(PREFIX.length))) as ComputerProject;
    if (!validProject(project)) return null;
    return { ...project, title: project.title.trim(), tasks: project.tasks.map(task => ({ ...task, title: task.title.trim() })) };
  } catch { return null; }
}
function encode(project: ComputerProject): string {
  return PREFIX + encodeURIComponent(JSON.stringify(project));
}
export function getComputerProjects(flags: string[]): ComputerProject[] {
  return flags.map(decode).filter((project): project is ComputerProject => project !== null)
    .sort((a, b) => Number(a.completed) - Number(b.completed) || b.updatedAt - a.updatedAt || a.title.localeCompare(b.title));
}
export function saveComputerProject(flags: string[], project: ComputerProject): { flags: string[]; saved: boolean } {
  if (!validProject(project)) return { flags, saved: false };
  const existing = getComputerProjects(flags);
  if (!existing.some(item => item.id === project.id) && existing.length >= MAX_COMPUTER_PROJECTS) return { flags, saved: false };
  const next = flags.filter(flag => !flag.startsWith(PREFIX) || decode(flag)?.id !== project.id);
  next.push(encode({ ...project, title: project.title.trim(), tasks: project.tasks.map(task => ({ ...task, title: task.title.trim() })) }));
  return { flags: next, saved: true };
}
export function deleteComputerProject(flags: string[], id: string): string[] {
  const next = flags.filter(flag => !flag.startsWith(PREFIX) || decode(flag)?.id !== id);
  return next.length === flags.length ? flags : next;
}
