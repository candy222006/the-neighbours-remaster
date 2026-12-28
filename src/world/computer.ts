export type ComputerTask = {
  id: string;
  title: string;
  description: string;
  completionFlag: string;
  requiresFlag?: string;
};

export type ComputerArticle = {
  id: string;
  title: string;
  category: string;
  teaser: string;
  body: string;
  requiresFlag?: string;
};

export type ComputerFile = {
  id: string;
  name: string;
  kind: string;
  description: string;
  content: string;
  requiresFlag?: string;
};

export const COMPUTER_TASKS: ComputerTask[] = [
  {
    id: 'sort-project-files',
    title: 'Tidy the project folder',
    description: 'Give the files and notes from your personal project a sensible structure.',
    completionFlag: 'computer-task-files-sorted'
  },
  {
    id: 'neighbourhood-map-notes',
    title: 'Make a small neighbourhood reference',
    description: 'Write down the places you have visited and a few details worth remembering.',
    completionFlag: 'computer-task-neighbourhood-notes'
  },
  {
    id: 'photography-reference',
    title: 'Collect a few photography references',
    description: 'Save notes about light, framing and the photographs Meera has been talking about.',
    completionFlag: 'computer-task-photography-notes',
    requiresFlag: 'met-meera'
  }
];

export const COMPUTER_ARTICLES: ComputerArticle[] = [
  {
    id: 'monsoon-earth',
    title: 'Why the first rain smells different',
    category: 'SCIENCE · 4 MIN READ',
    teaser: 'A short explanation of petrichor, soil chemistry and the scent carried by the first monsoon showers.',
    body: 'The familiar smell after a dry spell is often called petrichor. It comes from a mixture of plant oils, compounds released by soil-dwelling microbes and the way raindrops disperse tiny particles into the air. The scent can feel especially strong after a long warm period, when those compounds have had time to accumulate. It is one of those ordinary things that becomes more interesting the longer you look at it.'
  },
  {
    id: 'camera-exposure',
    title: 'A practical note on camera exposure',
    category: 'PHOTOGRAPHY · 6 MIN READ',
    teaser: 'How shutter speed, aperture and ISO work together to shape a photograph.',
    body: 'Exposure is the amount of light recorded by the camera sensor. Aperture controls how wide the lens opening is, shutter speed controls how long light reaches the sensor, and ISO controls the sensor’s sensitivity. Changing one setting affects the others if you want to keep the same overall brightness. The useful part is not memorising numbers; it is learning what each choice does to motion, depth and noise.'
  },
  {
    id: 'western-ghats-birds',
    title: 'Birdlife along the Western Ghats',
    category: 'NATURE · 5 MIN READ',
    teaser: 'A beginner-friendly overview of the habitats and bird calls found in the region.',
    body: 'The Western Ghats contain a wide range of habitats, from wet evergreen forest to plantations, scrub and village edges. The birds you notice depend as much on the habitat and season as on the time of day. A useful first habit is to observe quietly, note the shape and call, and avoid approaching nests or feeding wild birds. A notebook and patience are often more useful than expensive equipment.'
  }
];

export const COMPUTER_FILES: ComputerFile[] = [
  {
    id: 'week-one-notes',
    name: 'week-one-notes.txt',
    kind: 'TEXT DOCUMENT',
    description: 'A few notes from the first week in town.',
    content: 'The house is quieter in the afternoon than I expected.\nRavi Stores is the easiest place to stop without planning anything.\nThe green path is worth walking slowly.\nRemember to ask Ajja about the old lake road.'
  },
  {
    id: 'project-outline',
    name: 'personal-project-outline.md',
    kind: 'PROJECT FILE',
    description: 'A small outline for the project you have been meaning to return to.',
    content: 'Goal: make one small, finished thing rather than ten unfinished ones.\nNext steps: organise the reference folder, write down the core idea, then build one working section.'
  },
  {
    id: 'photo-walk',
    name: 'photo-walk-notes.txt',
    kind: 'FIELD NOTES',
    description: 'A short note about light and framing from a walk with Meera.',
    content: 'Look for the light before choosing the subject.\nTry a wider frame before moving closer.\nThe reflections near the water channel changed quickly when the clouds moved.',
    requiresFlag: 'met-meera'
  }
];


export type ComputerNote = {
  id: string;
  title: string;
  body: string;
  updatedAt: number;
};

export const MAX_COMPUTER_NOTES = 8;
export const MAX_COMPUTER_NOTE_TITLE_LENGTH = 60;
export const MAX_COMPUTER_NOTE_BODY_LENGTH = 1000;
const COMPUTER_NOTES_FLAG = 'computer-notes:v1:';
const LEGACY_COMPUTER_NOTE_FLAG = 'computer-note:';

function normalizeComputerNotes(value: unknown): ComputerNote[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const notes: ComputerNote[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const note = item as Record<string, unknown>;
    if (typeof note.id !== 'string' || !note.id.trim()) continue;
    const id = note.id.trim().slice(0, 80);
    if (!id || seen.has(id)) continue;
    if (typeof note.title !== 'string' || typeof note.body !== 'string') continue;
    const title = note.title.trim().slice(0, MAX_COMPUTER_NOTE_TITLE_LENGTH);
    const body = note.body.slice(0, MAX_COMPUTER_NOTE_BODY_LENGTH);
    if (!title || !body.trim()) continue;
    seen.add(id);
    notes.push({
      id,
      title,
      body,
      updatedAt: typeof note.updatedAt === 'number' && Number.isFinite(note.updatedAt) ? note.updatedAt : 0
    });
    if (notes.length >= MAX_COMPUTER_NOTES) break;
  }
  return notes;
}

function encodeComputerNotes<T>(notes: T[]): string {
  const bytes = new TextEncoder().encode(JSON.stringify(notes));
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function decodeComputerNotes(encoded: string): unknown {
  const binary = atob(encoded);
  const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes)) as unknown;
}

/** Read the current notes collection, migrating the former single-note flag in memory. */
export function getComputerNotes(flags: string[]): ComputerNote[] {
  const saved = flags.find(flag => flag.startsWith(COMPUTER_NOTES_FLAG));
  if (saved) {
    try {
      return normalizeComputerNotes(decodeComputerNotes(saved.slice(COMPUTER_NOTES_FLAG.length)));
    } catch {
      // A malformed new-format value should not hide a recoverable legacy note.
    }
  }
  const legacy = flags.find(flag => flag.startsWith(LEGACY_COMPUTER_NOTE_FLAG));
  if (!legacy) return [];
  try {
    const body = decodeURIComponent(legacy.slice(LEGACY_COMPUTER_NOTE_FLAG.length)).slice(0, MAX_COMPUTER_NOTE_BODY_LENGTH);
    return body.trim() ? [{ id: 'legacy-note', title: 'Personal note', body, updatedAt: 0 }] : [];
  } catch {
    return [];
  }
}

/** Replace the save-backed notes payload while leaving unrelated world flags untouched. */
export function replaceComputerNotes(flags: string[], notes: ComputerNote[]): string[] {
  const next = flags.filter(flag => !flag.startsWith(COMPUTER_NOTES_FLAG) && !flag.startsWith(LEGACY_COMPUTER_NOTE_FLAG));
  const normalized = normalizeComputerNotes(notes);
  if (normalized.length) next.push(COMPUTER_NOTES_FLAG + encodeComputerNotes(normalized));
  return next;
}

export function hasLegacyComputerNote(flags: string[]): boolean {
  return flags.some(flag => flag.startsWith(LEGACY_COMPUTER_NOTE_FLAG));
}


export type ComputerUserFile = {
  id: string;
  name: string;
  content: string;
  folder?: string;
  updatedAt: number;
};

export const MAX_COMPUTER_USER_FILES = 8;
export const MAX_COMPUTER_USER_FILE_NAME_LENGTH = 80;
export const MAX_COMPUTER_USER_FILE_CONTENT_LENGTH = 1200;
export const MAX_COMPUTER_USER_FOLDER_LENGTH = 32;
export const MAX_COMPUTER_USER_FOLDERS = 12;
export const DEFAULT_COMPUTER_USER_FOLDER = 'Unfiled';
const COMPUTER_USER_FILES_FLAG = 'computer-files:v1:';

function normalizeComputerUserFiles(value: unknown): ComputerUserFile[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const files: ComputerUserFile[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const file = item as Record<string, unknown>;
    if (typeof file.id !== 'string' || !file.id.trim()) continue;
    const id = file.id.trim().slice(0, 80);
    if (!id || seen.has(id)) continue;
    if (typeof file.name !== 'string' || typeof file.content !== 'string') continue;
    const name = file.name.trim().slice(0, MAX_COMPUTER_USER_FILE_NAME_LENGTH);
    const content = file.content.slice(0, MAX_COMPUTER_USER_FILE_CONTENT_LENGTH);
    const folder = typeof file.folder === 'string' && file.folder.trim() ? file.folder.trim().slice(0, MAX_COMPUTER_USER_FOLDER_LENGTH) : DEFAULT_COMPUTER_USER_FOLDER;
    if (!name || !content.trim()) continue;
    seen.add(id);
    files.push({
      id,
      name,
      content,
      folder,
      updatedAt: typeof file.updatedAt === 'number' && Number.isFinite(file.updatedAt) ? file.updatedAt : 0
    });
    if (files.length >= MAX_COMPUTER_USER_FILES) break;
  }
  return files;
}

/** Read player-created documents from the existing save-backed flags collection. */
export function getComputerUserFiles(flags: string[]): ComputerUserFile[] {
  const saved = flags.find(flag => flag.startsWith(COMPUTER_USER_FILES_FLAG));
  if (!saved) return [];
  try {
    return normalizeComputerUserFiles(decodeComputerNotes(saved.slice(COMPUTER_USER_FILES_FLAG.length)));
  } catch {
    return [];
  }
}

/** Replace the player-created document collection without touching authored files or other flags. */
export function replaceComputerUserFiles(flags: string[], files: ComputerUserFile[]): string[] {
  const next = flags.filter(flag => !flag.startsWith(COMPUTER_USER_FILES_FLAG));
  const normalized = normalizeComputerUserFiles(files);
  const folders = new Set(normalized.map(file => file.folder ?? DEFAULT_COMPUTER_USER_FOLDER));
  if (folders.size > MAX_COMPUTER_USER_FOLDERS) return flags;
  if (normalized.length) next.push(COMPUTER_USER_FILES_FLAG + encodeComputerNotes(normalized));
  return next;
}


/** Preserve known project completion flags even when older save flags exceed the general cap. */
export function retainComputerTaskFlags(flags: readonly string[], retainedFlags: readonly string[]): string[] {
  const known = new Set(COMPUTER_TASKS.map(task => task.completionFlag));
  return [...new Set([...retainedFlags, ...flags.filter(flag => known.has(flag))])];
}
