export type FreelanceTask = {
  id: string;
  title: string;
  description: string;
  payout: number;
};

export const FREELANCE_TASKS: FreelanceTask[] = [
  {
    id: 'proofread-notice',
    title: 'Proofread a short community notice',
    description: 'Check a one-page notice for spelling, punctuation and clear wording. The brief is straightforward and the deadline is today.',
    payout: 80
  },
  {
    id: 'format-document',
    title: 'Format a small document',
    description: 'Tidy headings, spacing and paragraph styles in a short document so it is ready to share.',
    payout: 100
  },
  {
    id: 'organise-reference-sheet',
    title: 'Organise a reference sheet',
    description: 'Arrange a handful of supplied notes into a clean, readable reference sheet.',
    payout: 120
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


/** Preserve valid day-scoped freelance completion records beyond the general save-flag cap. */
export function retainFreelanceCompletionFlags(flags: readonly string[], retainedFlags: readonly string[]): string[] {
  const prefix = 'freelance-work-completed:';
  const completed = flags.filter(flag => {
    if (!flag.startsWith(prefix)) return false;
    const day = flag.slice(prefix.length);
    return /^(0|[1-9]\d*)$/.test(day) && Number.isSafeInteger(Number(day));
  });
  return [...new Set([...retainedFlags, ...completed])];
}
