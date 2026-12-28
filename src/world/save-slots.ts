export type SaveSlotStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

/**
 * Copy older slot keys into the current save namespace without ever replacing
 * an existing current-version slot. Prefix order defines migration priority.
 */
export function copyForwardSaveSlots(
  storage: SaveSlotStorage,
  slotIds: readonly string[],
  currentPrefix: string,
  previousPrefixes: readonly string[]
): void {
  for (const previousPrefix of previousPrefixes) {
    for (const id of slotIds) {
      const previous = storage.getItem(previousPrefix + id);
      if (previous && !storage.getItem(currentPrefix + id)) {
        storage.setItem(currentPrefix + id, previous);
      }
    }
  }
}

/**
 * Persist a save before changing the active-slot marker. A failed save write
 * must never be reported as successful. If only the active-slot marker fails,
 * the save remains in its slot but may need to be selected manually next launch.
 */
export function writeSaveSlot(
  storage: SaveSlotStorage,
  slotKey: string,
  activeKey: string,
  activeSlotId: string,
  serialized: string
): boolean {
  try {
    storage.setItem(slotKey, serialized);
  } catch {
    return false;
  }
  try {
    storage.setItem(activeKey, activeSlotId);
  } catch {
    // The save itself is safe; startup can still discover it from its slot key.
  }
  return true;
}
