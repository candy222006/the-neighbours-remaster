export type PhoneReminder = {
  id: string;
  date: string;
  title: string;
  completed: boolean;
};

const REMINDER_PREFIX = 'phone-reminder:';
const MAX_TITLE_LENGTH = 80;

function isValidDate(value: string): boolean {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00.000Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function decodeReminder(flag: string): PhoneReminder | null {
  if (!flag.startsWith(REMINDER_PREFIX)) return null;
  try {
    const value = JSON.parse(decodeURIComponent(flag.slice(REMINDER_PREFIX.length))) as Partial<PhoneReminder>;
    if (typeof value.id !== 'string' || !value.id.trim()) return null;
    if (typeof value.title !== 'string' || !value.title.trim() || value.title.length > MAX_TITLE_LENGTH) return null;
    if (typeof value.date !== 'string' || !isValidDate(value.date)) return null;
    if (typeof value.completed !== 'boolean') return null;
    return { id: value.id, date: value.date, title: value.title.trim(), completed: value.completed };
  } catch {
    return null;
  }
}

function encodeReminder(reminder: PhoneReminder): string {
  return REMINDER_PREFIX + encodeURIComponent(JSON.stringify(reminder));
}

function isValidReminder(reminder: PhoneReminder): boolean {
  return typeof reminder.id === 'string' && !!reminder.id.trim()
    && typeof reminder.title === 'string' && !!reminder.title.trim()
    && reminder.title.trim().length <= MAX_TITLE_LENGTH
    && isValidDate(reminder.date)
    && typeof reminder.completed === 'boolean';
}

/** Read valid reminders from save flags, ignoring malformed or unrelated entries. */
export function getPhoneReminders(flags: string[]): PhoneReminder[] {
  return flags
    .map(decodeReminder)
    .filter((reminder): reminder is PhoneReminder => reminder !== null)
    .sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title) || a.id.localeCompare(b.id));
}

/** Add a reminder without mutating the source save flags or replacing another reminder. */
export function addPhoneReminder(
  flags: string[],
  reminder: PhoneReminder
): { flags: string[]; added: boolean } {
  if (!isValidReminder(reminder) || getPhoneReminders(flags).some(item => item.id === reminder.id)) {
    return { flags, added: false };
  }
  return { flags: [...flags, encodeReminder({ ...reminder, title: reminder.title.trim() })], added: true };
}

/** Update only the completion state for a known reminder. */
export function setPhoneReminderCompleted(flags: string[], id: string, completed: boolean): string[] {
  let changed = false;
  const next = flags.map(flag => {
    const reminder = decodeReminder(flag);
    if (!reminder || reminder.id !== id || reminder.completed === completed) return flag;
    changed = true;
    return encodeReminder({ ...reminder, completed });
  });
  return changed ? next : flags;
}

/** Remove a reminder by its stable ID; unrelated flags are preserved. */
export function removePhoneReminder(flags: string[], id: string): string[] {
  const next = flags.filter(flag => {
    const reminder = decodeReminder(flag);
    return !reminder || reminder.id !== id;
  });
  return next.length === flags.length ? flags : next;
}
