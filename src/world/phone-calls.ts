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
      (entry.title === 'A call with Amma' || entry.title === 'A call with Akka')
    )
    .slice()
    .reverse();
}
