export type PhoneReminderPeriod = 'ANYTIME' | 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';

export type PhoneReminder = {
  id: string;
  title: string;
  dayIndex: number;
  period: PhoneReminderPeriod;
  completed: boolean;
};

const PREFIX = 'phone-reminder:v1:';
const PERIODS: PhoneReminderPeriod[] = ['ANYTIME', 'MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];
const MAX_ACTIVE_REMINDERS = 20;
const MAX_TOTAL_REMINDERS = 100;
const MAX_TITLE_LENGTH = 60;

function decodeFlag(flag: string): PhoneReminder | null {
  if (!flag.startsWith(PREFIX)) return null;
  try {
    const value = JSON.parse(decodeURIComponent(flag.slice(PREFIX.length))) as Partial<PhoneReminder>;
    if (
      typeof value.id !== 'string' || !/^reminder-\d+$/.test(value.id) ||
      typeof value.title !== 'string' || !value.title.trim() || value.title.length > MAX_TITLE_LENGTH ||
      !Number.isInteger(value.dayIndex) || (value.dayIndex ?? -1) < 0 ||
      !PERIODS.includes(value.period as PhoneReminderPeriod) ||
      typeof value.completed !== 'boolean'
    ) return null;
    return {
      id: value.id,
      title: value.title.trim(),
      dayIndex: value.dayIndex as number,
      period: value.period as PhoneReminderPeriod,
      completed: value.completed
    };
  } catch {
    return null;
  }
}

function encodeReminder(reminder: PhoneReminder): string {
  return PREFIX + encodeURIComponent(JSON.stringify(reminder));
}

export function getPhoneReminders(flags: string[]): PhoneReminder[] {
  return flags
    .map(decodeFlag)
    .filter((reminder): reminder is PhoneReminder => reminder !== null)
    .sort((a, b) => a.dayIndex - b.dayIndex || a.id.localeCompare(b.id));
}

function replaceReminder(flags: string[], reminder: PhoneReminder): string[] {
  return [...flags.filter(flag => decodeFlag(flag)?.id !== reminder.id), encodeReminder(reminder)];
}

export function createPhoneReminder(
  flags: string[],
  title: string,
  dayIndex: number,
  period: PhoneReminderPeriod
): string[] | null {
  const normalizedTitle = title.trim().replace(/\s+/g, ' ');
  const reminders = getPhoneReminders(flags);
  if (
    !normalizedTitle || normalizedTitle.length > MAX_TITLE_LENGTH ||
    !Number.isInteger(dayIndex) || dayIndex < 0 ||
    !PERIODS.includes(period) ||
    reminders.length >= MAX_TOTAL_REMINDERS ||
    reminders.filter(reminder => !reminder.completed).length >= MAX_ACTIVE_REMINDERS
  ) return null;
  const nextId = reminders.reduce((maximum, reminder) => {
    const number = Number(reminder.id.slice('reminder-'.length));
    return Number.isSafeInteger(number) ? Math.max(maximum, number) : maximum;
  }, 0) + 1;
  return [...flags, encodeReminder({
    id: 'reminder-' + nextId,
    title: normalizedTitle,
    dayIndex,
    period,
    completed: false
  })];
}

export function updatePhoneReminder(
  flags: string[],
  id: string,
  updates: { title: string; dayIndex: number; period: PhoneReminderPeriod }
): string[] | null {
  const current = getPhoneReminders(flags).find(reminder => reminder.id === id);
  const title = updates.title.trim().replace(/\s+/g, ' ');
  if (
    !current || !title || title.length > MAX_TITLE_LENGTH ||
    !Number.isInteger(updates.dayIndex) || updates.dayIndex < 0 ||
    !PERIODS.includes(updates.period)
  ) return null;
  return replaceReminder(flags, { ...current, title, dayIndex: updates.dayIndex, period: updates.period });
}

export function setPhoneReminderCompleted(flags: string[], id: string, completed: boolean): string[] {
  const current = getPhoneReminders(flags).find(reminder => reminder.id === id);
  return current ? replaceReminder(flags, { ...current, completed }) : flags;
}

export function deletePhoneReminder(flags: string[], id: string): string[] {
  return flags.filter(flag => decodeFlag(flag)?.id !== id);
}

const PERIOD_ORDER: Record<PhoneReminderPeriod, number> = {
  ANYTIME: 0,
  MORNING: 1,
  AFTERNOON: 2,
  EVENING: 3,
  NIGHT: 4
};

export function getDuePhoneReminders(
  flags: string[],
  dayIndex: number,
  period: Exclude<PhoneReminderPeriod, 'ANYTIME'>
): PhoneReminder[] {
  const currentOrder = PERIOD_ORDER[period];
  return getPhoneReminders(flags).filter(reminder => {
    if (reminder.completed) return false;
    if (reminder.dayIndex < dayIndex) return true;
    if (reminder.dayIndex > dayIndex) return false;
    return reminder.period === 'ANYTIME' || PERIOD_ORDER[reminder.period] <= currentOrder;
  });
}
