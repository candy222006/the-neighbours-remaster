export type PhoneFeedComment = {
  postId: string;
  day: string;
  period: string;
  body: string;
};

const HISTORY_PREFIX = 'Phone feed comment|';
export const PHONE_FEED_COMMENT_MAX_LENGTH = 280;

export function createPhoneFeedCommentHistoryEntry(
  postId: string,
  day: string,
  period: string,
  body: string
): string | undefined {
  const comment = body.trim();
  if (!postId.trim() || !day.trim() || !period.trim() || !comment || comment.length > PHONE_FEED_COMMENT_MAX_LENGTH) {
    return undefined;
  }
  return HISTORY_PREFIX + [postId, day, period, encodeURIComponent(comment)].join('|');
}

export function getPhoneFeedComments(history: string[], postId: string): PhoneFeedComment[] {
  const comments: PhoneFeedComment[] = [];
  for (const entry of history) {
    if (!entry.startsWith(HISTORY_PREFIX)) continue;
    const parts = entry.slice(HISTORY_PREFIX.length).split('|');
    if (parts.length !== 4 || parts[0] !== postId) continue;
    try {
      const body = decodeURIComponent(parts[3]);
      if (!body || body.length > PHONE_FEED_COMMENT_MAX_LENGTH) continue;
      comments.push({ postId: parts[0], day: parts[1], period: parts[2], body });
    } catch {
      // Ignore malformed history rows rather than breaking the feed.
    }
  }
  return comments;
}
