export type PlayerPhoneMessagePeriod = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';
export type PlayerPhoneMessage = {
  id: string;
  recipientId: string;
  recipientName: string;
  body: string;
  dayIndex: number;
  period: PlayerPhoneMessagePeriod;
};

const PREFIX = 'phone-player-message:v1:';
const PERIODS: PlayerPhoneMessagePeriod[] = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];
const MAX_TOTAL_MESSAGES = 100;
export const PLAYER_PHONE_MESSAGE_MAX_LENGTH = 300;

function normalizeBody(body: string): string {
  return body.trim().replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n');
}

function normalizeRecipientName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').slice(0, 80);
}

function decodeFlag(flag: string): PlayerPhoneMessage | null {
  if (!flag.startsWith(PREFIX)) return null;
  try {
    const value = JSON.parse(decodeURIComponent(flag.slice(PREFIX.length))) as Partial<PlayerPhoneMessage>;
    const recipientId = typeof value.recipientId === 'string' ? value.recipientId : 'lane-residents';
    const recipientName = typeof value.recipientName === 'string' ? normalizeRecipientName(value.recipientName) : 'Lane Residents';
    if (
      typeof value.id !== 'string' || !/^player-message-\d+$/.test(value.id) ||
      !/^[a-z0-9-]{1,40}$/.test(recipientId) || !recipientName ||
      typeof value.body !== 'string' || !value.body.trim() || value.body.length > PLAYER_PHONE_MESSAGE_MAX_LENGTH ||
      !Number.isSafeInteger(value.dayIndex) || (value.dayIndex ?? -1) < 0 ||
      !PERIODS.includes(value.period as PlayerPhoneMessagePeriod)
    ) return null;
    return {
      id: value.id,
      recipientId,
      recipientName,
      body: normalizeBody(value.body),
      dayIndex: value.dayIndex as number,
      period: value.period as PlayerPhoneMessagePeriod
    };
  } catch {
    return null;
  }
}

function encodeMessage(message: PlayerPhoneMessage): string {
  return PREFIX + encodeURIComponent(JSON.stringify(message));
}

export function getPlayerPhoneMessages(flags: readonly string[], recipientId?: string): PlayerPhoneMessage[] {
  const messages = flags
    .map(decodeFlag)
    .filter((message): message is PlayerPhoneMessage => message !== null)
    .sort((a, b) => a.dayIndex - b.dayIndex || PERIODS.indexOf(a.period) - PERIODS.indexOf(b.period) || Number(a.id.slice('player-message-'.length)) - Number(b.id.slice('player-message-'.length)));
  return (recipientId ? messages.filter(message => message.recipientId === recipientId) : messages).slice(-MAX_TOTAL_MESSAGES);
}

export function createPlayerPhoneMessage(
  flags: readonly string[],
  recipientId: string,
  recipientName: string,
  body: string,
  dayIndex: number,
  period: PlayerPhoneMessagePeriod
): { flags: string[]; message: PlayerPhoneMessage } | null {
  const normalizedBody = normalizeBody(body);
  const normalizedName = normalizeRecipientName(recipientName);
  const messages = getPlayerPhoneMessages(flags);
  if (
    !/^[a-z0-9-]{1,40}$/.test(recipientId) || !normalizedName ||
    !normalizedBody || normalizedBody.length > PLAYER_PHONE_MESSAGE_MAX_LENGTH ||
    !Number.isSafeInteger(dayIndex) || dayIndex < 0 ||
    !PERIODS.includes(period)
  ) return null;
  const nextId = messages.reduce((maximum, message) => {
    const number = Number(message.id.slice('player-message-'.length));
    return Number.isSafeInteger(number) ? Math.max(maximum, number) : maximum;
  }, 0) + 1;
  const message: PlayerPhoneMessage = {
    id: 'player-message-' + nextId,
    recipientId,
    recipientName: normalizedName,
    body: normalizedBody,
    dayIndex,
    period
  };
  const retainedMessages = [...messages, message].slice(-MAX_TOTAL_MESSAGES);
  const otherFlags = flags.filter(flag => !flag.startsWith(PREFIX));
  return { flags: [...otherFlags, ...retainedMessages.map(encodeMessage)], message };
}

export function retainPlayerPhoneMessageFlags(flags: readonly string[], retainedFlags: readonly string[]): string[] {
  const messages = getPlayerPhoneMessages(flags);
  const messageFlags = messages.map(encodeMessage);
  return [...new Set([
    ...retainedFlags.filter(flag => !flag.startsWith(PREFIX)),
    ...messageFlags
  ])];
}
