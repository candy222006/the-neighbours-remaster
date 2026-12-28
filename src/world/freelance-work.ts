export type FreelanceTaskStep = {
  id: string;
  title: string;
  detail: string;
};

export type FreelanceTask = {
  id: string;
  title: string;
  description: string;
  payout: number;
  steps: readonly FreelanceTaskStep[];
};

export type FreelanceTaskProgress = {
  completed: number;
  total: number;
  isComplete: boolean;
};

export const FREELANCE_TASKS: FreelanceTask[] = [
  {
    id: 'proofread-notice',
    title: 'Proofread a short community notice',
    description: 'Check a one-page notice for spelling, punctuation and clear wording. The brief is straightforward and the deadline is today.',
    payout: 80,
    steps: [
      { id: 'read-brief', title: 'Review the brief', detail: 'Confirm the notice title, date and key details match the supplied brief.' },
      { id: 'check-copy', title: 'Check spelling and punctuation', detail: 'Work through the short copy and tidy spelling, punctuation and inconsistent capitalisation.' },
      { id: 'final-read', title: 'Read the final copy', detail: 'Review the notice once more to make sure the edits are clear and nothing important has changed.' }
    ]
  },
  {
    id: 'format-document',
    title: 'Format a small document',
    description: 'Tidy headings, spacing and paragraph styles in a short document so it is ready to share.',
    payout: 100,
    steps: [
      { id: 'set-headings', title: 'Set the heading hierarchy', detail: 'Give the title and section headings consistent levels so the document is easy to scan.' },
      { id: 'tidy-spacing', title: 'Tidy spacing and paragraphs', detail: 'Apply even paragraph spacing, align the body copy and remove stray blank lines.' },
      { id: 'preview-layout', title: 'Preview the document', detail: 'Check the page flow and make sure headings are not stranded at the bottom of a page.' }
    ]
  },
  {
    id: 'organise-reference-sheet',
    title: 'Organise a reference sheet',
    description: 'Arrange a handful of supplied notes into a clean, readable reference sheet.',
    payout: 120,
    steps: [
      { id: 'group-notes', title: 'Group related notes', detail: 'Bring related details together so the same topic can be found in one place.' },
      { id: 'label-sections', title: 'Add clear section labels', detail: 'Use short headings and consistent labels to make the reference sheet easier to navigate.' },
      { id: 'check-order', title: 'Check the final order', detail: 'Review the sequence, remove repeated details and confirm the important information is easy to find.' }
    ]
  }
];

export function getFreelanceTask(dayIndex: number): FreelanceTask | null {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 || FREELANCE_TASKS.length === 0) return null;
  return FREELANCE_TASKS[dayIndex % FREELANCE_TASKS.length];
}

export function getFreelanceCompletionFlag(dayIndex: number): string | null {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0) return null;
  return 'freelance-work-completed:' + dayIndex;
}

export function getFreelanceStepFlag(dayIndex: number, taskId: string, stepId: string): string | null {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 || !taskId.trim() || !stepId.trim()) return null;
  return 'freelance-work-step:' + dayIndex + ':' + taskId + ':' + stepId;
}

export function getFreelanceTaskProgress(task: FreelanceTask, dayIndex: number, flags: readonly string[]): FreelanceTaskProgress {
  const completed = task.steps.filter(step => {
    const flag = getFreelanceStepFlag(dayIndex, task.id, step.id);
    return !!flag && flags.includes(flag);
  }).length;
  return { completed, total: task.steps.length, isComplete: task.steps.length > 0 && completed === task.steps.length };
}

/** Preserve the active day's paid-work completion guard and in-progress task steps beyond the general save-flag cap. */
export function retainFreelanceCompletionFlags(flags: readonly string[], retainedFlags: readonly string[], currentDayIndex: number): string[] {
  const current = getFreelanceCompletionFlag(currentDayIndex);
  const task = getFreelanceTask(currentDayIndex);
  const activeSteps = task?.steps.map(step => getFreelanceStepFlag(currentDayIndex, task.id, step.id)).filter((flag): flag is string => !!flag) ?? [];
  return [...new Set([
    ...retainedFlags,
    ...(current && flags.includes(current) ? [current] : []),
    ...activeSteps.filter(flag => flags.includes(flag))
  ])];
}
