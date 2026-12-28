export type MailFolder = 'inbox' | 'sent' | 'drafts' | 'archive' | 'trash';
export type ComputerEmail = {
  id: string;
  folder: MailFolder;
  direction: 'incoming' | 'outgoing';
  from: string;
  fromAddress: string;
  to: string;
  subject: string;
  body: string;
  dateLabel: string;
  unread: boolean;
  starred: boolean;
  previousFolder?: MailFolder;
};
const PREFIX = 'computer-email-state:';
export const MAX_EMAILS = 100;
export const MAX_EMAIL_ADDRESS = 120;
export const MAX_EMAIL_SUBJECT = 140;
export const MAX_EMAIL_BODY = 5000;

const DEFAULT_EMAILS: ComputerEmail[] = [
  {
    id: 'welcome-coastline-mail',
    folder: 'inbox',
    direction: 'incoming',
    from: 'Coastline Mail',
    fromAddress: 'welcome@coastline.mail',
    to: 'candy@coastline.mail',
    subject: 'Welcome to your new inbox',
    body: 'Hello Candy,\n\nYour personal mailbox is ready. You can keep messages, save drafts and organise your mail into folders. This is a local, offline mailbox for the neighbourhood computer.\n\nMessages you compose are saved on this device; sending places a copy in Sent but does not deliver to real email addresses or other characters.\n\nKeep it tidy, and enjoy having a little corner of the internet to yourself.\n\n— Coastline Mail',
    dateLabel: 'WELCOME',
    unread: true,
    starred: true
  },
  {
    id: 'library-reading-list',
    folder: 'inbox',
    direction: 'incoming',
    from: 'Coastal Library',
    fromAddress: 'bulletin@coastallibrary.local',
    to: 'candy@coastline.mail',
    subject: 'A small reading list for a rainy afternoon',
    body: 'A few ideas for a slow afternoon:\n\n• Try a short introduction to local ecology.\n• Keep a notebook of questions that come up while reading.\n• Pick one subject you have always meant to understand and follow it for a week.\n\nThere is no deadline and no need to finish everything. Curiosity works better without a stopwatch.\n\n— Coastal Library, Community Bulletin',
    dateLabel: 'YESTERDAY',
    unread: true,
    starred: false
  },
  {
    id: 'device-care-shortcuts',
    folder: 'inbox',
    direction: 'incoming',
    from: 'Device Care Desk',
    fromAddress: 'help@coastline.mail',
    to: 'candy@coastline.mail',
    subject: 'A few ways to keep your workspace organised',
    body: 'A quick reminder from the device help desk:\n\n• Use descriptive subject lines so messages are easier to find.\n• Save unfinished messages as drafts.\n• Archive mail you may want later instead of deleting it.\n• Keep personal project notes in their own notebooks.\n\nYour mailbox is stored with this save slot and works without an internet connection.\n\n— Device Care Desk',
    dateLabel: 'EARLIER',
    unread: false,
    starred: false
  }
];

const allowedFolders: MailFolder[] = ['inbox', 'sent', 'drafts', 'archive', 'trash'];
function validEmail(email: ComputerEmail): boolean {
  return typeof email.id === 'string' && !!email.id.trim() && email.id.length <= 120
    && allowedFolders.includes(email.folder)
    && (email.direction === 'incoming' || email.direction === 'outgoing')
    && typeof email.from === 'string' && email.from.length <= 120
    && typeof email.fromAddress === 'string' && email.fromAddress.length <= MAX_EMAIL_ADDRESS
    && typeof email.to === 'string' && email.to.length <= MAX_EMAIL_ADDRESS
    && typeof email.subject === 'string' && email.subject.length <= MAX_EMAIL_SUBJECT
    && typeof email.body === 'string' && email.body.length <= MAX_EMAIL_BODY
    && typeof email.dateLabel === 'string' && email.dateLabel.length <= 60
    && typeof email.unread === 'boolean' && typeof email.starred === 'boolean'
    && (email.previousFolder === undefined || allowedFolders.includes(email.previousFolder));
}
function decodeFlag(flag: string): ComputerEmail[] | null {
  if (!flag.startsWith(PREFIX)) return null;
  try {
    const value = JSON.parse(decodeURIComponent(flag.slice(PREFIX.length))) as unknown;
    if (!Array.isArray(value) || value.length > MAX_EMAILS || !value.every(validEmail)) return null;
    if (new Set(value.map(email => email.id)).size !== value.length) return null;
    return value.map(email => ({ ...email }));
  } catch { return null; }
}
export function getComputerEmails(flags: string[]): ComputerEmail[] {
  for (let i = flags.length - 1; i >= 0; i--) {
    const stored = decodeFlag(flags[i]);
    if (stored) return stored;
  }
  return DEFAULT_EMAILS.map(email => ({ ...email }));
}
export function saveComputerEmails(flags: string[], emails: ComputerEmail[]): { flags: string[]; saved: boolean } {
  if (!Array.isArray(emails) || emails.length > MAX_EMAILS || !emails.every(validEmail)
    || new Set(emails.map(email => email.id)).size !== emails.length) return { flags, saved: false };
  const payload = PREFIX + encodeURIComponent(JSON.stringify(emails));
  if (payload.length > 48000) return { flags, saved: false };
  const next = flags.filter(flag => !flag.startsWith(PREFIX));
  next.push(payload);
  return { flags: next, saved: true };
}
export function updateComputerEmail(flags: string[], id: string, update: (email: ComputerEmail) => ComputerEmail): { flags: string[]; saved: boolean } {
  const emails = getComputerEmails(flags);
  const index = emails.findIndex(email => email.id === id);
  if (index < 0) return { flags, saved: false };
  const next = emails.map((email, itemIndex) => itemIndex === index ? update({ ...email }) : email);
  return saveComputerEmails(flags, next);
}
export function moveComputerEmail(flags: string[], id: string, folder: MailFolder): { flags: string[]; saved: boolean } {
  return updateComputerEmail(flags, id, email => folder === 'trash'
    ? ({ ...email, previousFolder: email.folder, folder, unread: false })
    : ({ ...email, previousFolder: undefined, folder }));
}
export function deleteComputerEmail(flags: string[], id: string): { flags: string[]; saved: boolean } {
  const emails = getComputerEmails(flags);
  const next = emails.filter(email => email.id !== id);
  if (next.length === emails.length) return { flags, saved: false };
  return saveComputerEmails(flags, next);
}
export function createComputerEmailId(now = Date.now()): string {
  return 'mail-' + Math.max(0, Math.floor(now)).toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}
