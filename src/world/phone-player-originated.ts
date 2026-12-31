export type WorldPeriod = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';
const WORLD_PERIODS: readonly WorldPeriod[] = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];
export type MeeraScheduleResolver = (flags: readonly string[], dayIndex: number, periodIndex: number) => boolean;

export const MEERA_PLAYER_ORIGINATED_CONVERSATION = {
  id: 'meera-c2-47-player-followup-01',
  recipientId: 'meera',
  recipientName: 'Meera Iyer',
  requiredFlags: ['met-meera', 'c2-47-complete', 'c2-47-consent-respected'] as const,
  requiredExactlyOneFlags: [
    'c2-47-private-folder',
    'c2-47-crop-review',
    'c2-47-ask-if-natural',
    'c2-47-hold-unpublished'
  ] as const,
  requiredExactlyOneReplyFlags: [
    'phone-conversation:v1:meera-c2-47:reply:reassure',
    'phone-conversation:v1:meera-c2-47:reply:support-time'
  ] as const,
  openings: [
    {
      id: 'ask-selection',
      label: 'Ask about the rest of the selection',
      message: 'Did the rest of the selection feel easier after you stepped away from it?',
      firstReply: 'A little. I stopped asking which frame would make the strongest impression and looked at what I actually wanted to keep. That helped.',
      responses: [
        {
          id: 'better-way',
          label: 'That sounds like a better way to look at it.',
          finalReply: 'It is, at least for now. I am leaving the print where it is until I know what I want from it.'
        },
        {
          id: 'not-public',
          label: 'You don\'t have to make every photograph public to know it mattered.',
          finalReply: 'Exactly. Some photographs can stay with the person who took them. I think I am getting more comfortable with that.'
        }
      ]
    },
    {
      id: 'leave-print-open',
      label: 'Leave the uncertain print open',
      message: 'Do you think you\'ll come back to that print later?',
      firstReply: 'Probably. Not because it has to be published. I may simply want to understand why I kept it aside.',
      responses: [
        {
          id: 'take-time',
          label: 'You can take your time with that.',
          finalReply: 'I will. It feels easier when I don\'t treat every unfinished decision as a problem to solve.'
        },
        {
          id: 'question',
          label: 'Maybe it can stay a question for a while.',
          finalReply: 'I like that. It does not need an answer today.'
        }
      ]
    }
  ]
} as const;

export type MeeraOpeningChoiceId = typeof MEERA_PLAYER_ORIGINATED_CONVERSATION.openings[number]['id'];
export type MeeraSecondChoiceId = typeof MEERA_PLAYER_ORIGINATED_CONVERSATION.openings[number]['responses'][number]['id'];
export type MeeraMessageNode = 'opening' | 'first-reply' | 'second-turn' | 'final-reply';
export type MeeraMessage = {
  id: string;
  node: MeeraMessageNode;
  sender: 'player' | 'meera';
  body: string;
  dayIndex: number;
  period: WorldPeriod;
  delivery: 'sent' | 'delivered';
  read: boolean;
};
export type MeeraDueWindow = { dayIndex: number; periodIndex: number };
export type MeeraPlayerConversationState = {
  conversationId: typeof MEERA_PLAYER_ORIGINATED_CONVERSATION.id;
  openingChoiceId: MeeraOpeningChoiceId;
  secondChoiceId?: MeeraSecondChoiceId;
  stage: 'waiting-first-reply' | 'awaiting-second-choice' | 'waiting-final-reply' | 'complete';
  firstReplyDue?: MeeraDueWindow;
  finalReplyDue?: MeeraDueWindow;
  messages: MeeraMessage[];
};

const PREFIX = 'phone-player-originated:v1:';
const PERIOD_INDEX = new Map<string, number>(WORLD_PERIODS.map((period, index) => [period, index]));
const VALID_NODES: readonly MeeraMessageNode[] = ['opening', 'first-reply', 'second-turn', 'final-reply'];

function encodeState(state: MeeraPlayerConversationState): string {
  return PREFIX + encodeURIComponent(JSON.stringify(state));
}

function isValidDueWindow(value: unknown): value is MeeraDueWindow {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<MeeraDueWindow>;
  return Number.isSafeInteger(candidate.dayIndex) && (candidate.dayIndex ?? -1) >= 0 &&
    Number.isInteger(candidate.periodIndex) && (candidate.periodIndex ?? -1) >= 0 &&
    (candidate.periodIndex ?? 4) < WORLD_PERIODS.length;
}

function expectedMessageBody(node: MeeraMessageNode, openingId: MeeraOpeningChoiceId, secondId?: MeeraSecondChoiceId): string | null {
  const opening = MEERA_PLAYER_ORIGINATED_CONVERSATION.openings.find(item => item.id === openingId);
  if (!opening) return null;
  if (node === 'opening') return opening.message;
  if (node === 'first-reply') return opening.firstReply;
  if (node === 'second-turn') return opening.responses.find(item => item.id === secondId)?.label ?? null;
  return opening.responses.find(item => item.id === secondId)?.finalReply ?? null;
}

function decodeStateFlag(flag: string): MeeraPlayerConversationState | null {
  if (!flag.startsWith(PREFIX)) return null;
  try {
    const candidate = JSON.parse(decodeURIComponent(flag.slice(PREFIX.length))) as Partial<MeeraPlayerConversationState>;
    if (candidate.conversationId !== MEERA_PLAYER_ORIGINATED_CONVERSATION.id ||
        !MEERA_PLAYER_ORIGINATED_CONVERSATION.openings.some(item => item.id === candidate.openingChoiceId) ||
        !['waiting-first-reply', 'awaiting-second-choice', 'waiting-final-reply', 'complete'].includes(String(candidate.stage)) ||
        !Array.isArray(candidate.messages) || candidate.messages.length < 1 || candidate.messages.length > 4) return null;

    const openingId = candidate.openingChoiceId as MeeraOpeningChoiceId;
    const secondId = candidate.secondChoiceId as MeeraSecondChoiceId | undefined;
    if (candidate.secondChoiceId !== undefined &&
        !MEERA_PLAYER_ORIGINATED_CONVERSATION.openings.find(item => item.id === openingId)?.responses.some(item => item.id === candidate.secondChoiceId)) return null;

    const messages: MeeraMessage[] = [];
    const seen = new Set<string>();
    for (const raw of candidate.messages) {
      if (!raw || typeof raw !== 'object') return null;
      const message = raw as Partial<MeeraMessage>;
      if (!VALID_NODES.includes(message.node as MeeraMessageNode) ||
          !['player', 'meera'].includes(String(message.sender)) ||
          !Number.isSafeInteger(message.dayIndex) || (message.dayIndex ?? -1) < 0 ||
          !PERIOD_INDEX.has(String(message.period)) ||
          !['sent', 'delivered'].includes(String(message.delivery)) ||
          typeof message.read !== 'boolean') return null;
      const node = message.node as MeeraMessageNode;
      const expectedSender = node === 'opening' || node === 'second-turn' ? 'player' : 'meera';
      const expectedDelivery = expectedSender === 'player' ? 'sent' : 'delivered';
      const expectedBody = expectedMessageBody(node, openingId, secondId);
      const expectedId = MEERA_PLAYER_ORIGINATED_CONVERSATION.id + ':' + node;
      if (message.id !== expectedId || message.sender !== expectedSender || message.delivery !== expectedDelivery ||
          message.body !== expectedBody || seen.has(expectedId)) return null;
      seen.add(expectedId);
      messages.push({
        id: expectedId,
        node,
        sender: expectedSender,
        body: expectedBody,
        dayIndex: message.dayIndex as number,
        period: message.period as WorldPeriod,
        delivery: expectedDelivery,
        read: message.read
      });
    }
    const expectedNodes: MeeraMessageNode[] = candidate.stage === 'waiting-first-reply'
      ? ['opening']
      : candidate.stage === 'awaiting-second-choice'
        ? ['opening', 'first-reply']
        : candidate.stage === 'waiting-final-reply'
          ? ['opening', 'first-reply', 'second-turn']
          : ['opening', 'first-reply', 'second-turn', 'final-reply'];
    if (messages.length !== expectedNodes.length || messages.some((message, index) => message.node !== expectedNodes[index])) return null;
    if (candidate.stage === 'waiting-first-reply' && !isValidDueWindow(candidate.firstReplyDue)) return null;
    if (candidate.stage === 'waiting-final-reply' && (!secondId || !isValidDueWindow(candidate.finalReplyDue))) return null;
    if ((candidate.stage === 'awaiting-second-choice' || candidate.stage === 'complete') && !secondId && candidate.stage === 'complete') return null;

    return {
      conversationId: MEERA_PLAYER_ORIGINATED_CONVERSATION.id,
      openingChoiceId: openingId,
      ...(secondId ? { secondChoiceId: secondId } : {}),
      stage: candidate.stage as MeeraPlayerConversationState['stage'],
      ...(isValidDueWindow(candidate.firstReplyDue) ? { firstReplyDue: candidate.firstReplyDue } : {}),
      ...(isValidDueWindow(candidate.finalReplyDue) ? { finalReplyDue: candidate.finalReplyDue } : {}),
      messages
    };
  } catch {
    return null;
  }
}

function withState(flags: readonly string[], state: MeeraPlayerConversationState): string[] {
  return [...flags.filter(flag => !flag.startsWith(PREFIX)), encodeState(state)];
}

function linearWindow(dayIndex: number, periodIndex: number): number {
  return dayIndex * WORLD_PERIODS.length + periodIndex;
}

export function isMeeraPlayerConversationAvailable(flags: readonly string[]): boolean {
  const exactOutcomeCount = MEERA_PLAYER_ORIGINATED_CONVERSATION.requiredExactlyOneFlags.filter(flag => flags.includes(flag)).length;
  const exactReplyCount = MEERA_PLAYER_ORIGINATED_CONVERSATION.requiredExactlyOneReplyFlags.filter(flag => flags.includes(flag)).length;
  return MEERA_PLAYER_ORIGINATED_CONVERSATION.requiredFlags.every(flag => flags.includes(flag)) &&
    exactOutcomeCount === 1 && exactReplyCount === 1 && getMeeraPlayerConversationState(flags) === null;
}

export function getMeeraPlayerConversationState(flags: readonly string[]): MeeraPlayerConversationState | null {
  const matches = flags.filter(flag => flag.startsWith(PREFIX)).map(decodeStateFlag).filter((item): item is MeeraPlayerConversationState => item !== null);
  return matches.length === 1 ? matches[0] : null;
}

/** Resolve the next existing Meera 'around' window strictly after the supplied in-game period. */
export function findNextMeeraAroundWindow(
  flags: readonly string[],
  fromDayIndex: number,
  fromPeriodIndex: number,
  isMeeraAroundAt: MeeraScheduleResolver
): MeeraDueWindow | null {
  if (!Number.isSafeInteger(fromDayIndex) || fromDayIndex < 0 ||
      !Number.isInteger(fromPeriodIndex) || fromPeriodIndex < 0 || fromPeriodIndex >= WORLD_PERIODS.length) return null;
  const current = linearWindow(fromDayIndex, fromPeriodIndex);
  for (let offset = 1; offset <= 28; offset += 1) {
    const absolute = current + offset;
    const dayIndex = Math.floor(absolute / WORLD_PERIODS.length);
    const periodIndex = absolute % WORLD_PERIODS.length;
    if (isMeeraAroundAt(flags, dayIndex, periodIndex)) return { dayIndex, periodIndex };
  }
  return null;
}

export function startMeeraPlayerConversation(
  flags: readonly string[],
  openingChoiceId: string,
  dayIndex: number,
  periodIndex: number,
  isMeeraAroundAt: MeeraScheduleResolver
): string[] | null {
  if (!isMeeraPlayerConversationAvailable(flags)) return null;
  const opening = MEERA_PLAYER_ORIGINATED_CONVERSATION.openings.find(item => item.id === openingChoiceId);
  const due = findNextMeeraAroundWindow(flags, dayIndex, periodIndex, isMeeraAroundAt);
  if (!opening || !due) return null;
  const state: MeeraPlayerConversationState = {
    conversationId: MEERA_PLAYER_ORIGINATED_CONVERSATION.id,
    openingChoiceId: opening.id,
    stage: 'waiting-first-reply',
    firstReplyDue: due,
    messages: [{
      id: MEERA_PLAYER_ORIGINATED_CONVERSATION.id + ':opening',
      node: 'opening',
      sender: 'player',
      body: opening.message,
      dayIndex,
      period: WORLD_PERIODS[periodIndex],
      delivery: 'sent',
      read: true
    }]
  };
  return withState(flags, state);
}

export function chooseMeeraSecondResponse(
  flags: readonly string[],
  responseId: string,
  dayIndex: number,
  periodIndex: number,
  isMeeraAroundAt: MeeraScheduleResolver
): string[] | null {
  const state = getMeeraPlayerConversationState(flags);
  if (!state || state.stage !== 'awaiting-second-choice' ||
      !Number.isSafeInteger(dayIndex) || dayIndex < 0 ||
      !Number.isInteger(periodIndex) || periodIndex < 0 || periodIndex >= WORLD_PERIODS.length) return null;
  const opening = MEERA_PLAYER_ORIGINATED_CONVERSATION.openings.find(item => item.id === state.openingChoiceId);
  const response = opening?.responses.find(item => item.id === responseId);
  const due = findNextMeeraAroundWindow(flags, dayIndex, periodIndex, isMeeraAroundAt);
  if (!opening || !response || !due) return null;
  const next: MeeraPlayerConversationState = {
    conversationId: state.conversationId,
    openingChoiceId: state.openingChoiceId,
    secondChoiceId: response.id,
    stage: 'waiting-final-reply',
    finalReplyDue: due,
    messages: [
      ...state.messages,
      {
        id: state.conversationId + ':second-turn',
        node: 'second-turn',
        sender: 'player',
        body: response.label,
        dayIndex,
        period: WORLD_PERIODS[periodIndex],
        delivery: 'sent',
        read: true
      }
    ]
  };
  return withState(flags, next);
}

export function deliverDueMeeraPlayerReply(
  flags: readonly string[],
  dayIndex: number,
  periodIndex: number
): { flags: string[]; changed: boolean } {
  const state = getMeeraPlayerConversationState(flags);
  if (!state || !Number.isSafeInteger(dayIndex) || dayIndex < 0 ||
      !Number.isInteger(periodIndex) || periodIndex < 0 || periodIndex >= WORLD_PERIODS.length) {
    return { flags: [...flags], changed: false };
  }
  const current = linearWindow(dayIndex, periodIndex);
  if (state.stage === 'waiting-first-reply' && state.firstReplyDue &&
      current >= linearWindow(state.firstReplyDue.dayIndex, state.firstReplyDue.periodIndex)) {
    const opening = MEERA_PLAYER_ORIGINATED_CONVERSATION.openings.find(item => item.id === state.openingChoiceId)!;
    const next: MeeraPlayerConversationState = {
      conversationId: state.conversationId,
      openingChoiceId: state.openingChoiceId,
      stage: 'awaiting-second-choice',
      messages: [
        ...state.messages,
        {
          id: state.conversationId + ':first-reply',
          node: 'first-reply',
          sender: 'meera',
          body: opening.firstReply,
          dayIndex: state.firstReplyDue.dayIndex,
          period: WORLD_PERIODS[state.firstReplyDue.periodIndex],
          delivery: 'delivered',
          read: false
        }
      ]
    };
    return { flags: withState(flags, next), changed: true };
  }
  if (state.stage === 'waiting-final-reply' && state.finalReplyDue &&
      current >= linearWindow(state.finalReplyDue.dayIndex, state.finalReplyDue.periodIndex) && state.secondChoiceId) {
    const opening = MEERA_PLAYER_ORIGINATED_CONVERSATION.openings.find(item => item.id === state.openingChoiceId)!;
    const response = opening.responses.find(item => item.id === state.secondChoiceId)!;
    const next: MeeraPlayerConversationState = {
      conversationId: state.conversationId,
      openingChoiceId: state.openingChoiceId,
      secondChoiceId: state.secondChoiceId,
      stage: 'complete',
      messages: [
        ...state.messages,
        {
          id: state.conversationId + ':final-reply',
          node: 'final-reply',
          sender: 'meera',
          body: response.finalReply,
          dayIndex: state.finalReplyDue.dayIndex,
          period: WORLD_PERIODS[state.finalReplyDue.periodIndex],
          delivery: 'delivered',
          read: false
        }
      ]
    };
    return { flags: withState(flags, next), changed: true };
  }
  return { flags: [...flags], changed: false };
}

export function markMeeraPlayerMessagesRead(flags: readonly string[], messageId?: string): string[] {
  const state = getMeeraPlayerConversationState(flags);
  if (!state) return [...flags];
  let changed = false;
  const messages = state.messages.map(message => {
    if (message.sender !== 'meera' || message.read || (messageId && message.id !== messageId)) return message;
    changed = true;
    return { ...message, read: true };
  });
  return changed ? withState(flags, { ...state, messages }) : [...flags];
}

export function getUnreadMeeraPlayerMessages(flags: readonly string[]): MeeraMessage[] {
  return (getMeeraPlayerConversationState(flags)?.messages ?? [])
    .filter(message => message.sender === 'meera' && !message.read);
}

export function getMeeraPendingReplyDue(flags: readonly string[]): MeeraDueWindow | null {
  const state = getMeeraPlayerConversationState(flags);
  return state?.stage === 'waiting-first-reply' ? state.firstReplyDue ?? null
    : state?.stage === 'waiting-final-reply' ? state.finalReplyDue ?? null
      : null;
}

export function retainMeeraPlayerConversationFlags(rawFlags: readonly string[], retainedFlags: readonly string[]): string[] {
  const encoded = rawFlags.filter(flag => flag.startsWith(PREFIX));
  const state = encoded.length === 1 ? decodeStateFlag(encoded[0]) : null;
  const baseFlags = retainedFlags.filter(flag => !flag.startsWith(PREFIX));
  if (!state || !isMeeraPlayerConversationContextValid(rawFlags)) return baseFlags;
  const contextFlags = [
    ...MEERA_PLAYER_ORIGINATED_CONVERSATION.requiredFlags,
    ...MEERA_PLAYER_ORIGINATED_CONVERSATION.requiredExactlyOneFlags.filter(flag => rawFlags.includes(flag)),
    ...MEERA_PLAYER_ORIGINATED_CONVERSATION.requiredExactlyOneReplyFlags.filter(flag => rawFlags.includes(flag))
  ];
  return [...new Set([...baseFlags, ...contextFlags, encodeState(state)])];
}

function isMeeraPlayerConversationContextValid(flags: readonly string[]): boolean {
  const exactOutcomeCount = MEERA_PLAYER_ORIGINATED_CONVERSATION.requiredExactlyOneFlags.filter(flag => flags.includes(flag)).length;
  const exactReplyCount = MEERA_PLAYER_ORIGINATED_CONVERSATION.requiredExactlyOneReplyFlags.filter(flag => flags.includes(flag)).length;
  return MEERA_PLAYER_ORIGINATED_CONVERSATION.requiredFlags.every(flag => flags.includes(flag)) &&
    exactOutcomeCount === 1 && exactReplyCount === 1;
}
