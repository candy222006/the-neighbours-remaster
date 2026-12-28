export type PhoneCallJournalEntry = {
  id: string;
  date: string;
  period: string;
  category: string;
  title: string;
  body: string;
};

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
