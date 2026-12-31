export type SocialFeedPeriod = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';

export type SocialFeedRelationshipState = object;

export type SocialFeedComment = {
  id: string;
  authorId: string;
  authorName: string;
  body: string;
  requiresFlags: readonly string[];
  requiresRelationship?: { characterId: string; familiarityGreaterThan: number };
  replyToId?: string;
};

export type SocialFeedPost = {
  id: string;
  authorId: string;
  authorName: string;
  role: string;
  body: string;
  requiresFlags: readonly string[];
  requiresRelationship?: { characterId: string; familiarityGreaterThan: number };
  comments: readonly SocialFeedComment[];
};

export type SocialFeedPublicationStamp = {
  dayIndex: number;
  period: SocialFeedPeriod;
};

const POST_MEERA = ['met-meera', 'c2-47-complete', 'c2-47-consent-respected'] as const;
const POST_ANANYA = ['met-ananya'] as const;
const POST_DEVIKA = ['returned-devika-folder'] as const;
const POST_KAVITHA = ['c2-45-complete'] as const;
const POST_SANDEEP = ['c2-81-complete'] as const;
const POST_TARA = ['met-tara', 'c2-48-complete'] as const;
const POST_ROHAN = ['met-rohan', 'c2-26-complete'] as const;
const POST_ISHA = ['met-isha', 'c2-60-complete'] as const;

const KAVITHA_KNOWN = { characterId: 'kavitha-nayak', familiarityGreaterThan: 0 } as const;

export const AUTHORED_SOCIAL_FEED_POSTS: readonly SocialFeedPost[] = [
  {
    id: 'meera-rain-line-01',
    authorId: 'meera',
    authorName: 'Meera Iyer',
    role: 'Neighbour · Photographer',
    body: 'I nearly took a photograph of the rain line on the railing this morning. Then I decided I liked it better as something I had noticed, not something I had to keep.',
    requiresFlags: POST_MEERA,
    comments: [
      {
        id: 'meera-rain-line-ananya-comment',
        authorId: 'ananya',
        authorName: 'Ananya Rao',
        body: 'Some things are nicer when they stay with the person who noticed them.',
        requiresFlags: POST_ANANYA
      },
      {
        id: 'meera-rain-line-meera-reply',
        authorId: 'meera',
        authorName: 'Meera Iyer',
        body: 'Exactly. I think I needed the reminder.',
        requiresFlags: POST_MEERA,
        replyToId: 'meera-rain-line-ananya-comment'
      }
    ]
  },
  {
    id: 'ananya-room-principle-01',
    authorId: 'ananya',
    authorName: 'Ananya Rao',
    role: 'Neighbour · Interior designer',
    body: 'A room does not always need another piece of furniture. Sometimes the useful change is moving one thing out of the way and leaving the rest alone.',
    requiresFlags: POST_ANANYA,
    comments: [
      {
        id: 'ananya-room-devika-comment',
        authorId: 'devika',
        authorName: 'Devika Menon',
        body: 'A useful principle for documents, too.',
        requiresFlags: POST_DEVIKA
      },
      {
        id: 'ananya-room-ananya-reply',
        authorId: 'ananya',
        authorName: 'Ananya Rao',
        body: 'Only if I am allowed to move the headings around.',
        requiresFlags: POST_ANANYA,
        replyToId: 'ananya-room-devika-comment'
      },
      {
        id: 'ananya-room-devika-followup',
        authorId: 'devika',
        authorName: 'Devika Menon',
        body: "Please don't.",
        requiresFlags: POST_DEVIKA,
        replyToId: 'ananya-room-ananya-reply'
      }
    ]
  },
  {
    id: 'devika-plain-language-01',
    authorId: 'devika',
    authorName: 'Devika Menon',
    role: 'Neighbour · Legal consultant',
    body: 'Plain language is not careless language. It just means the important part is easier to find.',
    requiresFlags: POST_DEVIKA,
    comments: [
      {
        id: 'devika-isha-comment',
        authorId: 'isha-shetty',
        authorName: 'Isha Shetty',
        body: 'That is true of layouts as well.',
        requiresFlags: POST_ISHA
      },
      {
        id: 'devika-plain-devika-reply',
        authorId: 'devika',
        authorName: 'Devika Menon',
        body: 'Then we agree on one thing.',
        requiresFlags: POST_DEVIKA,
        replyToId: 'devika-isha-comment'
      }
    ]
  },
  {
    id: 'kavitha-field-note-01',
    authorId: 'kavitha-nayak',
    authorName: 'Kavitha Nayak',
    role: 'Neighbour · Biology teacher',
    body: 'A student noticed that two plants growing beside the same wall were behaving differently after the rain. We spent ten minutes following that question instead of the lesson plan. Worth it.',
    requiresFlags: POST_KAVITHA,
    requiresRelationship: KAVITHA_KNOWN,
    comments: [
      {
        id: 'kavitha-sandeep-comment',
        authorId: 'sandeep-nayak',
        authorName: 'Sandeep Nayak',
        body: 'I saw the same leaves along the road. Thought the rain had done it.',
        requiresFlags: POST_SANDEEP
      },
      {
        id: 'kavitha-field-kavitha-reply',
        authorId: 'kavitha-nayak',
        authorName: 'Kavitha Nayak',
        body: 'The rain changes the conditions. The plant does the rest.',
        requiresFlags: POST_KAVITHA,
        requiresRelationship: KAVITHA_KNOWN,
        replyToId: 'kavitha-sandeep-comment'
      }
    ]
  },
  {
    id: 'sandeep-rain-route-01',
    authorId: 'sandeep-nayak',
    authorName: 'Sandeep Nayak',
    role: 'Neighbour · Logistics manager',
    body: 'Rain changed the route, not the delivery. Leaving earlier helped. Remembering the spare cover helped more.',
    requiresFlags: POST_SANDEEP,
    comments: [
      {
        id: 'sandeep-kavitha-comment',
        authorId: 'kavitha-nayak',
        authorName: 'Kavitha Nayak',
        body: 'You remembered it this time.',
        requiresFlags: POST_KAVITHA,
        requiresRelationship: KAVITHA_KNOWN
      },
      {
        id: 'sandeep-rain-sandeep-reply',
        authorId: 'sandeep-nayak',
        authorName: 'Sandeep Nayak',
        body: 'I am choosing to hear that as encouragement.',
        requiresFlags: POST_SANDEEP,
        replyToId: 'sandeep-kavitha-comment'
      }
    ]
  },
  {
    id: 'tara-rehearsal-note-01',
    authorId: 'tara-nayak',
    authorName: 'Tara Nayak',
    role: 'Neighbour · College student',
    body: 'Rehearsal note to self: if everyone is arguing about where the pause belongs, the pause is probably doing its job.',
    requiresFlags: POST_TARA,
    comments: [
      {
        id: 'tara-rohan-comment',
        authorId: 'rohan-nayak',
        authorName: 'Rohan Nayak',
        body: 'This is why I leave the counting to someone else.',
        requiresFlags: POST_ROHAN
      },
      {
        id: 'tara-rehearsal-tara-reply',
        authorId: 'tara-nayak',
        authorName: 'Tara Nayak',
        body: 'You volunteered. We remember.',
        requiresFlags: POST_TARA,
        replyToId: 'tara-rohan-comment'
      }
    ]
  },
  {
    id: 'rohan-game-night-01',
    authorId: 'rohan-nayak',
    authorName: 'Rohan Nayak',
    role: 'Neighbour · College student',
    body: 'Planning a game night is mostly deciding what not to overcomplicate. I have written down the rules. I may even explain them in the right order this time.',
    requiresFlags: POST_ROHAN,
    comments: [
      {
        id: 'rohan-tara-comment',
        authorId: 'tara-nayak',
        authorName: 'Tara Nayak',
        body: 'I will believe that when I see it.',
        requiresFlags: POST_TARA
      },
      {
        id: 'rohan-game-rohan-reply',
        authorId: 'rohan-nayak',
        authorName: 'Rohan Nayak',
        body: 'Fair.',
        requiresFlags: POST_ROHAN,
        replyToId: 'rohan-tara-comment'
      }
    ]
  },
  {
    id: 'isha-layout-note-01',
    authorId: 'isha-shetty',
    authorName: 'Isha Shetty',
    role: 'Neighbour · Visual communication student',
    body: 'A layout gets easier once I stop asking every corner to do everything.',
    requiresFlags: POST_ISHA,
    comments: [
      {
        id: 'isha-devika-comment',
        authorId: 'devika',
        authorName: 'Devika Menon',
        body: 'A good constraint can make the decision clearer.',
        // Devika's acquaintance gate applies independently; the parent post already enforces Isha's context.
        requiresFlags: POST_DEVIKA
      },
      {
        id: 'isha-layout-isha-reply',
        authorId: 'isha-shetty',
        authorName: 'Isha Shetty',
        body: 'I am learning that.',
        requiresFlags: POST_ISHA,
        replyToId: 'isha-devika-comment'
      }
    ]
  }
];

function relationshipIsKnown(
  relationship: SocialFeedPost['requiresRelationship'] | SocialFeedComment['requiresRelationship'],
  relationships: SocialFeedRelationshipState
): boolean {
  if (!relationship) return true;
  const records = relationships as Record<string, { familiarity?: number } | undefined>;
  return (records[relationship.characterId]?.familiarity ?? 0) > relationship.familiarityGreaterThan;
}

function requirementsMet(
  requiresFlags: readonly string[],
  requiresRelationship: SocialFeedPost['requiresRelationship'] | SocialFeedComment['requiresRelationship'],
  flags: readonly string[],
  relationships: SocialFeedRelationshipState
): boolean {
  return requiresFlags.every(flag => flags.includes(flag)) && relationshipIsKnown(requiresRelationship, relationships);
}

export function getEligibleSocialFeedPosts(
  flags: readonly string[],
  relationships: SocialFeedRelationshipState
): readonly SocialFeedPost[] {
  return AUTHORED_SOCIAL_FEED_POSTS.filter(post =>
    requirementsMet(post.requiresFlags, post.requiresRelationship, flags, relationships)
  );
}

/** Publish no more than one newly eligible Pack 01 post on a given game day. */
export function getNextSocialFeedPostToPublish(
  flags: readonly string[],
  relationships: SocialFeedRelationshipState,
  dayIndex: number
): SocialFeedPost | null {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0) return null;
  if (AUTHORED_SOCIAL_FEED_POSTS.some(post => getSocialFeedPublicationStamp(flags, post.id)?.dayIndex === dayIndex)) return null;
  return getEligibleSocialFeedPosts(flags, relationships)
    .find(post => !getSocialFeedPublicationStamp(flags, post.id)) ?? null;
}

/** Published posts remain visible after their first eligible publication is recorded. */
export function getPublishedSocialFeedPosts(flags: readonly string[]): readonly SocialFeedPost[] {
  return AUTHORED_SOCIAL_FEED_POSTS.filter(post => !!getSocialFeedPublicationStamp(flags, post.id));
}

/** Return only comments whose own knowledge gate and every parent-comment gate are satisfied. */
export function getVisibleSocialFeedComments(
  post: SocialFeedPost,
  flags: readonly string[],
  relationships: SocialFeedRelationshipState
): readonly SocialFeedComment[] {
  if (!requirementsMet(post.requiresFlags, post.requiresRelationship, flags, relationships)) return [];
  const visibleIds = new Set<string>();
  const visible: SocialFeedComment[] = [];
  for (const comment of post.comments) {
    if (comment.replyToId && !visibleIds.has(comment.replyToId)) continue;
    if (!requirementsMet(comment.requiresFlags, comment.requiresRelationship, flags, relationships)) continue;
    visibleIds.add(comment.id);
    visible.push(comment);
  }
  return visible;
}

export type PlayerSocialFeedPost = {
  id: string;
  body: string;
  dayIndex: number;
  period: SocialFeedPeriod;
  sequence: number;
};

const PLAYER_POST_PREFIX = 'phone-player-feed-post:v1:';
const PLAYER_POST_LIMIT = 20;
const PLAYER_POST_MAX_LENGTH = 240;
const PLAYER_POST_PERIODS: readonly SocialFeedPeriod[] = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];

function decodePlayerSocialFeedPost(flag: string): PlayerSocialFeedPost | null {
  if (!flag.startsWith(PLAYER_POST_PREFIX)) return null;
  try {
    const value = JSON.parse(flag.slice(PLAYER_POST_PREFIX.length)) as Partial<PlayerSocialFeedPost> & { version?: number };
    if (
      value.version !== 1 ||
      !Number.isSafeInteger(value.sequence) || (value.sequence as number) < 1 ||
      value.id !== 'player-post-' + value.sequence ||
      typeof value.body !== 'string' || value.body.length < 1 || value.body.length > PLAYER_POST_MAX_LENGTH ||
      value.body.trim() !== value.body ||
      !Number.isSafeInteger(value.dayIndex) || (value.dayIndex as number) < 0 ||
      !PLAYER_POST_PERIODS.includes(value.period as SocialFeedPeriod)
    ) return null;
    return {
      id: value.id,
      body: value.body,
      dayIndex: value.dayIndex as number,
      period: value.period as SocialFeedPeriod,
      sequence: value.sequence as number
    };
  } catch {
    return null;
  }
}

/** Player-authored updates are local to this save and never create NPC replies. */
export function getPlayerSocialFeedPosts(flags: readonly string[]): readonly PlayerSocialFeedPost[] {
  const posts = flags
    .map(decodePlayerSocialFeedPost)
    .filter((post): post is PlayerSocialFeedPost => post !== null);
  return posts.sort((a, b) =>
    b.dayIndex - a.dayIndex ||
    PLAYER_POST_PERIODS.indexOf(b.period) - PLAYER_POST_PERIODS.indexOf(a.period) ||
    b.sequence - a.sequence
  );
}

/** Save one short local update; no NPC delivery, response, relationship or notification is created. */
export function createPlayerSocialFeedPost(
  flags: readonly string[],
  body: string,
  dayIndex: number,
  period: SocialFeedPeriod
): string[] | null {
  const normalizedBody = typeof body === 'string' ? body.replace(/\\s+/g, ' ').trim() : '';
  if (
    !normalizedBody ||
    normalizedBody.length > PLAYER_POST_MAX_LENGTH ||
    !Number.isSafeInteger(dayIndex) || dayIndex < 0 ||
    !PLAYER_POST_PERIODS.includes(period)
  ) return null;
  const posts = getPlayerSocialFeedPosts(flags);
  if (posts.length >= PLAYER_POST_LIMIT) return null;
  const sequence = Math.max(0, ...posts.map(post => post.sequence)) + 1;
  const post = {
    version: 1,
    id: 'player-post-' + sequence,
    body: normalizedBody,
    dayIndex,
    period,
    sequence
  };
  return [...flags.filter(flag => !flag.startsWith(PLAYER_POST_PREFIX)), PLAYER_POST_PREFIX + JSON.stringify(post)];
}

/** Remove one of the player's own local updates without affecting authored resident posts. */
export function removePlayerSocialFeedPost(flags: readonly string[], postId: string): string[] {
  return flags.filter(flag => {
    const post = decodePlayerSocialFeedPost(flag);
    return !post || post.id !== postId;
  });
}

const PUBLICATION_PREFIX = 'phone-feed-published:v1:';
const AUTHORED_POST_IDS = new Set(AUTHORED_SOCIAL_FEED_POSTS.map(post => post.id));
const ALL_FEED_POST_IDS = new Set([...AUTHORED_POST_IDS, 'ananya-plants', 'meera-light', 'devika-notice']);
const PUBLICATION_PATTERN = /^phone-feed-published:v1:([a-z0-9-]+):(\d+):(MORNING|AFTERNOON|EVENING|NIGHT)$/;

/** The first game-clock moment at which an eligible post is surfaced is retained per save slot. */
export function getSocialFeedPublicationStamp(
  flags: readonly string[],
  postId: string
): SocialFeedPublicationStamp | null {
  if (!AUTHORED_POST_IDS.has(postId)) return null;
  const matches = flags
    .map(flag => {
      const match = PUBLICATION_PATTERN.exec(flag);
      if (!match || match[1] !== postId) return null;
      const dayIndex = Number(match[2]);
      if (!Number.isSafeInteger(dayIndex) || dayIndex < 0) return null;
      return { dayIndex, period: match[3] as SocialFeedPeriod };
    })
    .filter((stamp): stamp is SocialFeedPublicationStamp => stamp !== null)
    .sort((a, b) => a.dayIndex - b.dayIndex || ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'].indexOf(a.period) - ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'].indexOf(b.period));
  return matches[0] ?? null;
}

export function recordSocialFeedPublication(
  flags: readonly string[],
  postId: string,
  dayIndex: number,
  period: SocialFeedPeriod
): string[] {
  if (!AUTHORED_POST_IDS.has(postId) || !Number.isSafeInteger(dayIndex) || dayIndex < 0 ||
      !['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'].includes(period)) return [...flags];
  if (getSocialFeedPublicationStamp(flags, postId)) return [...flags];
  return [...flags, PUBLICATION_PREFIX + postId + ':' + dayIndex + ':' + period];
}

export function retainSocialFeedFlags(flags: readonly string[], retainedFlags: readonly string[]): string[] {
  const isValidFeedFlag = (flag: string): boolean => {
    if (flag.startsWith(PLAYER_POST_PREFIX)) return decodePlayerSocialFeedPost(flag) !== null;
    for (const prefix of ['phone-feed-seen:', 'phone-liked:']) {
      if (flag.startsWith(prefix)) return ALL_FEED_POST_IDS.has(flag.slice(prefix.length));
    }
    if (!flag.startsWith(PUBLICATION_PREFIX)) return false;
    const match = PUBLICATION_PATTERN.exec(flag);
    if (!match || !AUTHORED_POST_IDS.has(match[1])) return false;
    const dayIndex = Number(match[2]);
    return Number.isSafeInteger(dayIndex) && dayIndex >= 0;
  };
  const feedPrefixes = ['phone-feed-seen:', 'phone-liked:', PUBLICATION_PREFIX, PLAYER_POST_PREFIX];
  const otherRetainedFlags = retainedFlags.filter(flag => !feedPrefixes.some(prefix => flag.startsWith(prefix)));
  const retainedFeedFlags = [...flags, ...retainedFlags].filter(isValidFeedFlag);
  return [...new Set([...otherRetainedFlags, ...retainedFeedFlags])];
}
