export type HomePhoto = { id: string; background: string; title: string; caption: string };
export type HomeKeepsake = HomePhoto & { hotspotId: 'family-photograph' };

const HOME_KEEPSAKE_HOTSPOTS = new Set(['family-photograph']);
const BACKGROUND_PATTERN = /^[a-z0-9-]{1,80}$/;
const PHOTO_ID_PATTERN = /^[a-z0-9-]{1,120}$/;

function decodePart(value: string, maxLength: number): string | null {
  try {
    const decoded = decodeURIComponent(value);
    return decoded.length > 0 && decoded.length <= maxLength ? decoded : null;
  } catch {
    return null;
  }
}

function parsePhotoFlag(flag: string): HomePhoto | null {
  if (!flag.startsWith('phone-photo:')) return null;
  const parts = flag.split(':');
  if (parts.length !== 5 || !PHOTO_ID_PATTERN.test(parts[1]) || !BACKGROUND_PATTERN.test(parts[2])) return null;
  const title = decodePart(parts[3], 120);
  const caption = decodePart(parts[4], 400);
  return title && caption !== null ? { id: parts[1], background: parts[2], title, caption } : null;
}

function parseKeepsakeFlag(flag: string): HomeKeepsake | null {
  if (!flag.startsWith('home-keepsake:v1:')) return null;
  const parts = flag.split(':');
  if (parts.length !== 7 || !HOME_KEEPSAKE_HOTSPOTS.has(parts[2]) || !PHOTO_ID_PATTERN.test(parts[3]) || !BACKGROUND_PATTERN.test(parts[4])) return null;
  const title = decodePart(parts[5], 120);
  const caption = decodePart(parts[6], 400);
  return title && caption !== null
    ? { hotspotId: 'family-photograph', id: parts[3], background: parts[4], title, caption }
    : null;
}

/** Read the newest valid phone photo without trusting malformed save flags. */
export function getLatestPhonePhoto(flags: readonly string[]): HomePhoto | null {
  for (let index = flags.length - 1; index >= 0; index -= 1) {
    const photo = parsePhotoFlag(flags[index]);
    if (photo) return photo;
  }
  return null;
}

export function getHomeKeepsakeFlag(hotspotId: string, photo: HomePhoto): string {
  if (!HOME_KEEPSAKE_HOTSPOTS.has(hotspotId) || !PHOTO_ID_PATTERN.test(photo.id) || !BACKGROUND_PATTERN.test(photo.background) ||
    !photo.title || photo.title.length > 120 || !photo.caption || photo.caption.length > 400) {
    throw new Error('Invalid home keepsake.');
  }
  return 'home-keepsake:v1:' + hotspotId + ':' + photo.id + ':' + photo.background + ':' +
    encodeURIComponent(photo.title) + ':' + encodeURIComponent(photo.caption);
}

export function getHomeKeepsake(flags: readonly string[], hotspotId: string): HomeKeepsake | null {
  if (!HOME_KEEPSAKE_HOTSPOTS.has(hotspotId)) return null;
  const prefix = 'home-keepsake:v1:' + hotspotId + ':';
  for (let index = flags.length - 1; index >= 0; index -= 1) {
    if (!flags[index].startsWith(prefix)) continue;
    const keepsake = parseKeepsakeFlag(flags[index]);
    if (keepsake) return keepsake;
  }
  return null;
}

export function isSameHomeKeepsakePhoto(keepsake: HomePhoto, photo: HomePhoto): boolean {
  return keepsake.id === photo.id && keepsake.background === photo.background &&
    keepsake.title === photo.title && keepsake.caption === photo.caption;
}

/** Replace the displayed photo for one frame while leaving every other save flag intact. */
export function replaceHomeKeepsake(flags: readonly string[], hotspotId: string, photo: HomePhoto): string[] {
  const prefix = 'home-keepsake:v1:' + hotspotId + ':';
  const nextFlag = getHomeKeepsakeFlag(hotspotId, photo);
  return [...flags.filter(flag => !flag.startsWith(prefix)), nextFlag];
}

/** Keep validated keepsakes outside the general 500-flag window; each frame retains only its latest photo. */
export function retainHomeKeepsakeFlags(flags: readonly string[], retainedFlags: readonly string[]): string[] {
  const latestByHotspot = new Map<HomeKeepsake['hotspotId'], string>();
  const displayedPhotoFlags = new Set<string>();
  let latestPhonePhotoFlag: string | null = null;
  for (const flag of flags) {
    const photo = parsePhotoFlag(flag);
    if (photo) latestPhonePhotoFlag = flag;
    const keepsake = parseKeepsakeFlag(flag);
    if (!keepsake) continue;
    latestByHotspot.set(keepsake.hotspotId, flag);
    // Rebuild the backing gallery entry from the keepsake itself, even if an older save truncated the original photo flag.
    displayedPhotoFlags.add('phone-photo:' + keepsake.id + ':' + keepsake.background + ':' +
      encodeURIComponent(keepsake.title) + ':' + encodeURIComponent(keepsake.caption));
  }
  const nonKeepsakeFlags = retainedFlags.filter(flag => !flag.startsWith('home-keepsake:v1:'));
  const preservedPhotos = [...displayedPhotoFlags].filter(flag => flag !== latestPhonePhotoFlag);
  if (latestPhonePhotoFlag) preservedPhotos.push(latestPhonePhotoFlag);
  return [...new Set([...nonKeepsakeFlags, ...preservedPhotos, ...latestByHotspot.values()])];
}
