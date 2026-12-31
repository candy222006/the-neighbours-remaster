export type PhoneCallJournalEntry = {
  id: string;
  date: string;
  period: string;
  category: string;
  title: string;
  body: string;
};

export type PhoneCallCharacter = 'lakshmi' | 'raghav' | 'nandini' | 'arjun';
export type PhoneCallMode = 'voice' | 'video';
export type PhoneCallPeriod = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';

export type PhoneCallSession = {
  version: 1;
  character: PhoneCallCharacter;
  mode: PhoneCallMode;
  startedDayIndex: number;
  startedPeriod: PhoneCallPeriod;
  selectedChoiceFlag?: string;
  selectedChoiceIndex?: number;
};

const PHONE_CALL_SESSION_PREFIX = 'phone-call-session:v1:';
const PHONE_CALL_PERIODS: readonly PhoneCallPeriod[] = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];
const PHONE_CALL_CHOICE_FLAGS: Record<PhoneCallCharacter, string> = {
  lakshmi: 'personal-call-lakshmi',
  raghav: 'personal-call-raghav',
  nandini: 'personal-call-nandini',
  arjun: 'personal-call-arjun'
};

const isPhoneCallCharacter = (value: unknown): value is PhoneCallCharacter =>
  value === 'lakshmi' || value === 'raghav' || value === 'nandini' || value === 'arjun';

function encodePhoneCallSession(session: PhoneCallSession): string {
  return PHONE_CALL_SESSION_PREFIX + JSON.stringify(session);
}

function decodePhoneCallSession(flag: string): PhoneCallSession | null {
  if (!flag.startsWith(PHONE_CALL_SESSION_PREFIX)) return null;
  try {
    const value = JSON.parse(flag.slice(PHONE_CALL_SESSION_PREFIX.length)) as Partial<PhoneCallSession>;
    if (
      value.version !== 1 ||
      !isPhoneCallCharacter(value.character) ||
      (value.mode !== 'voice' && value.mode !== 'video') ||
      !Number.isSafeInteger(value.startedDayIndex) ||
      (value.startedDayIndex as number) < 0 ||
      !PHONE_CALL_PERIODS.includes(value.startedPeriod as PhoneCallPeriod)
    ) return null;
    const session: PhoneCallSession = {
      version: 1,
      character: value.character,
      mode: value.mode,
      startedDayIndex: value.startedDayIndex as number,
      startedPeriod: value.startedPeriod as PhoneCallPeriod
    };
    if (value.selectedChoiceFlag !== undefined || value.selectedChoiceIndex !== undefined) {
      if (
        value.selectedChoiceFlag !== PHONE_CALL_CHOICE_FLAGS[session.character] ||
        !Number.isSafeInteger(value.selectedChoiceIndex) ||
        (value.selectedChoiceIndex as number) < 0 ||
        (value.selectedChoiceIndex as number) > 20
      ) return null;
      session.selectedChoiceFlag = value.selectedChoiceFlag;
      session.selectedChoiceIndex = value.selectedChoiceIndex as number;
    }
    return session;
  } catch {
    return null;
  }
}

/** Return the single valid, save-backed outgoing family call, if one is active. */
export function getPhoneCallSession(flags: string[]): PhoneCallSession | null {
  for (const flag of flags) {
    const session = decodePhoneCallSession(flag);
    if (session) return session;
  }
  return null;
}

/** Begin one outgoing family call without overwriting another active call. */
export function startPhoneCall(
  flags: string[],
  character: PhoneCallCharacter,
  mode: PhoneCallMode,
  startedDayIndex: number,
  startedPeriod: PhoneCallPeriod
): string[] | null {
  if (getPhoneCallSession(flags)) return null;
  if (!isPhoneCallCharacter(character) || (mode !== 'voice' && mode !== 'video')) return null;
  if (!Number.isSafeInteger(startedDayIndex) || startedDayIndex < 0 || !PHONE_CALL_PERIODS.includes(startedPeriod)) return null;
  const session: PhoneCallSession = { version: 1, character, mode, startedDayIndex, startedPeriod };
  return [...flags.filter(flag => !flag.startsWith(PHONE_CALL_SESSION_PREFIX)), encodePhoneCallSession(session)];
}

/** Persist the exact authored response position so an interrupted call resumes deterministically. */
export function selectPhoneCallResponse(flags: string[], choiceFlag: string, choiceIndex: number): string[] | null {
  const session = getPhoneCallSession(flags);
  if (!session || choiceFlag !== PHONE_CALL_CHOICE_FLAGS[session.character]) return null;
  if (!Number.isSafeInteger(choiceIndex) || choiceIndex < 0 || choiceIndex > 20) return null;
  const next: PhoneCallSession = {
    ...session,
    selectedChoiceFlag: choiceFlag,
    selectedChoiceIndex: choiceIndex
  };
  return [...endPhoneCall(flags), encodePhoneCallSession(next)];
}

/** End or hang up an active call. Incomplete calls do not create Recent Calls entries. */
export function endPhoneCall(flags: string[]): string[] {
  return flags.filter(flag => !flag.startsWith(PHONE_CALL_SESSION_PREFIX));
}

/** Preserve one valid active call even when the generic save-flag retention window is exceeded. */
export function retainPhoneCallFlags(flags: string[], retainedFlags: string[]): string[] {
  const session = getPhoneCallSession(flags);
  const retained = retainedFlags.filter(flag => !flag.startsWith(PHONE_CALL_SESSION_PREFIX));
  return [...new Set(session ? [...retained, encodePhoneCallSession(session)] : retained)];
}

const FAMILY_CALL_JOURNAL_TITLES: Record<string, string> = {
  'personal-call-lakshmi': 'A call with Amma',
  'personal-call-raghav': 'A call with Appa',
  'personal-call-nandini': 'A call with Akka',
  'personal-call-arjun': 'A call with Arjun'
};

/** Return the canonical Recent Calls title for a completed family-call activity choice. */
export function getFamilyCallJournalTitle(choiceFlag: string, mode: PhoneCallMode = 'voice'): string | null {
  const title = FAMILY_CALL_JOURNAL_TITLES[choiceFlag];
  if (!title) return null;
  return mode === 'video' ? title.replace(/^A call with /, 'A video call with ') : title;
}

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
