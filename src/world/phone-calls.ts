export type PhoneCallJournalEntry = {
  id: string;
  date: string;
  period: string;
  category: string;
  title: string;
  body: string;
};

const FAMILY_CALL_JOURNAL_TITLES: Record<string, string> = {
  'personal-call-lakshmi': 'A call with Amma',
  'personal-call-raghav': 'A call with Appa',
  'personal-call-nandini': 'A call with Akka',
  'personal-call-arjun': 'A call with Arjun'
};

/** Return the canonical Recent Calls title for a completed family-call activity choice. */
export function getFamilyCallJournalTitle(choiceFlag: string): string | null {
  return FAMILY_CALL_JOURNAL_TITLES[choiceFlag] ?? null;
}

/** Calls are already persisted in the journal; expose only completed family-call entries. */
export function getPhoneCallHistory(entries: PhoneCallJournalEntry[]): PhoneCallJournalEntry[] {
  return entries
    .filter(entry =>
      entry.category === 'personal' &&
      (['A call with Amma', 'A call with Appa', 'A call with Akka', 'A call with Arjun', 'A video call with Amma', 'A video call with Akka'].includes(entry.title))
    )
    .slice()
    .reverse();
}
