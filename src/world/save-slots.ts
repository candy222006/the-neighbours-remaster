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
