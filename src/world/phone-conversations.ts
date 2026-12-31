import type { AuthoredPhoneConversation, AuthoredPhoneResponse } from './phone-authored-content';

const PREFIX = 'phone-conversation:v1:';
const ID_PATTERN = /^[a-z0-9-]{1,48}$/;

function conversationPrefix(conversationId: string): string {
  return PREFIX + conversationId + ':';
}

function hasConversationReply(flags: readonly string[], conversationId: string): boolean {
  return flags.some(flag => flag.startsWith(conversationPrefix(conversationId) + 'reply:'));
}

export function isAuthoredPhoneConversationAvailable(
  conversation: AuthoredPhoneConversation,
  flags: readonly string[]
): boolean {
  const requiredExactlyOneFlags = conversation.requiredExactlyOneFlags ?? [];
  const matchedOutcomeCount = requiredExactlyOneFlags.filter(requiredFlag => flags.includes(requiredFlag)).length;
  return ID_PATTERN.test(conversation.id) &&
    conversation.requiredFlags.every(requiredFlag => flags.includes(requiredFlag)) &&
    (!requiredExactlyOneFlags.length || matchedOutcomeCount === 1);
}

export function getAuthoredPhoneConversationResponse(
  conversation: AuthoredPhoneConversation,
  flags: readonly string[]
): AuthoredPhoneResponse | null {
  if (!isAuthoredPhoneConversationAvailable(conversation, flags)) return null;
  const matches = conversation.responses.filter(response =>
    flags.includes(conversationPrefix(conversation.id) + 'reply:' + response.id)
  );
  return matches.length === 1 ? matches[0] : null;
}

export function isAuthoredPhoneConversationUnread(
  conversation: AuthoredPhoneConversation,
  flags: readonly string[]
): boolean {
  if (!isAuthoredPhoneConversationAvailable(conversation, flags)) return false;
  return !flags.includes(conversationPrefix(conversation.id) + 'read');
}

export function markAuthoredPhoneConversationRead(
  flags: readonly string[],
  conversation: AuthoredPhoneConversation
): string[] {
  if (!isAuthoredPhoneConversationAvailable(conversation, flags)) return [...flags];
  const readFlag = conversationPrefix(conversation.id) + 'read';
  return flags.includes(readFlag) ? [...flags] : [...flags, readFlag];
}

export function chooseAuthoredPhoneConversationResponse(
  flags: readonly string[],
  conversation: AuthoredPhoneConversation,
  responseId: string
): string[] | null {
  if (!isAuthoredPhoneConversationAvailable(conversation, flags) ||
      hasConversationReply(flags, conversation.id)) return null;
  const response = conversation.responses.find(item => item.id === responseId);
  if (!response || !ID_PATTERN.test(response.id)) return null;
  return [...flags, conversationPrefix(conversation.id) + 'reply:' + response.id];
}

export function retainAuthoredPhoneConversationFlags(
  rawFlags: readonly string[],
  retainedFlags: readonly string[],
  conversations: readonly AuthoredPhoneConversation[]
): string[] {
  const definitions = new Map(conversations.map(conversation => [conversation.id, conversation]));
  const validConversationFlags = [...new Set(rawFlags.filter(flag => {
    if (!flag.startsWith(PREFIX)) return false;
    const parts = flag.slice(PREFIX.length).split(':');
    if (parts.length < 2) return false;
    const [conversationId, kind, responseId] = parts;
    const conversation = definitions.get(conversationId);
    if (!conversation || !ID_PATTERN.test(conversationId)) return false;
    if (kind === 'read') return parts.length === 2;
    return kind === 'reply' && parts.length === 3 &&
      conversation.responses.some(response => response.id === responseId && ID_PATTERN.test(response.id));
  }))];
  const replyCounts = new Map<string, number>();
  for (const flag of validConversationFlags) {
    const [conversationId, kind] = flag.slice(PREFIX.length).split(':');
    if (kind === 'reply') replyCounts.set(conversationId, (replyCounts.get(conversationId) ?? 0) + 1);
  }
  // A damaged save with conflicting choices is safer to reopen than to guess which answer was sent.
  const retainedConversationFlags = validConversationFlags.filter(flag => {
    const [conversationId, kind] = flag.slice(PREFIX.length).split(':');
    return kind === 'read' || replyCounts.get(conversationId) === 1;
  });
  const retainedPrerequisiteFlags = conversations
    .filter(conversation => isAuthoredPhoneConversationAvailable(conversation, rawFlags))
    .flatMap(conversation => [
      ...conversation.requiredFlags,
      ...(conversation.requiredExactlyOneFlags ?? []).filter(flag => rawFlags.includes(flag))
    ]);
  return [...new Set([
    ...retainedFlags.filter(flag => !flag.startsWith(PREFIX)),
    ...retainedPrerequisiteFlags,
    ...retainedConversationFlags
  ])];
}
