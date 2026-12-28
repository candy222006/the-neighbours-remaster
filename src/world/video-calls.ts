import type { FamilyCheckIn, FamilyCheckInCharacter } from '../story/family-checkins';

/**
 * Video calling is offered only when the latest authored family check-in
 * explicitly opens the door to a call. This is an invitation signal, not
 * fabricated live/online presence.
 */
export function getVideoCallInvitation(
  messages: FamilyCheckIn[],
  character: FamilyCheckInCharacter
): FamilyCheckIn | null {
  const latest = messages
    .filter(message => message.character === character)
    .sort((a, b) => a.dayIndex - b.dayIndex)
    .at(-1);
  if (!latest) return null;
  const invitation = /\b(?:call me|call you|going to call|video call|if you have (?:a little )?time later, call)\b/i;
  return invitation.test(latest.prompt) ? latest : null;
}
