export type PhoneTextMessage = {
  contactId: string;
  day: string;
  period: string;
  body: string;
};

const HISTORY_PREFIX = 'Phone text sent|';
export const PHONE_TEXT_MAX_LENGTH = 500;

export function createPhoneTextHistoryEntry(contactId: string, day: string, period: string, body: string): string | undefined {
  const message = body.trim();
  if (!contactId.trim() || !day.trim() || !period.trim() || !message || message.length > PHONE_TEXT_MAX_LENGTH) return undefined;
  return HISTORY_PREFIX + [contactId, day, period, encodeURIComponent(message)].join('|');
}

export function getPhoneTextMessages(history: string[], contactId: string): PhoneTextMessage[] {
  const messages: PhoneTextMessage[] = [];
  for (const entry of history) {
    if (!entry.startsWith(HISTORY_PREFIX)) continue;
    const parts = entry.slice(HISTORY_PREFIX.length).split('|');
    if (parts.length !== 4 || parts[0] !== contactId) continue;
    try {
      const body = decodeURIComponent(parts[3]);
      if (!body || body.length > PHONE_TEXT_MAX_LENGTH) continue;
      messages.push({ contactId: parts[0], day: parts[1], period: parts[2], body });
    } catch {
      // Ignore malformed legacy/history entries rather than breaking the inbox.
    }
  }
  return messages;
}
