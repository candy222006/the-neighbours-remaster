import test from 'node:test';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
async function loadModule(path) {
  const source = await readFile(resolve(here, path), 'utf8');
  const temp = resolve(here, '.tmp-social-profile-module.ts');
  const { writeFile, unlink } = await import('node:fs/promises');
  await writeFile(temp, source);
  try {
    const { default: tsx } = await import('tsx/esm/api');
    const loaded = await tsx.import(pathToFileURL(temp).href);
    return loaded;
  } finally {
    await unlink(temp).catch(() => {});
  }
}

test('social profile IDs match the eight existing authored feed identities', async () => {
  const profiles = await loadModule('../src/world/phone-social-profiles.ts');
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  assert.deepEqual(
    profiles.PHONE_SOCIAL_PROFILES.map(profile => profile.id).sort(),
    [...new Set(feed.AUTHORED_SOCIAL_FEED_POSTS.map(post => post.authorId))].sort()
  );
  assert.equal(profiles.PHONE_SOCIAL_PROFILES.length, 8);
});

test('profile lookup supports authored names and legacy feed author labels', async () => {
  const profiles = await loadModule('../src/world/phone-social-profiles.ts');
  assert.equal(profiles.getPhoneSocialProfileIdByName('Ananya'), 'ananya');
  assert.equal(profiles.getPhoneSocialProfileIdByName('Ananya Rao'), 'ananya');
  assert.equal(profiles.getPhoneSocialProfileIdByName('Meera'), 'meera');
  assert.equal(profiles.getPhoneSocialProfileIdByName('Devika Menon'), 'devika');
  assert.equal(profiles.getPhoneSocialProfileIdByName('Unknown Resident'), null);
  assert.equal(profiles.getPhoneSocialProfile('isha-shetty')?.name, 'Isha Shetty');
  assert.equal(profiles.getPhoneSocialProfile('tara-nayak')?.name, 'Tara Nayak');
  assert.equal(profiles.getPhoneSocialProfile('rohan-nayak')?.name, 'Rohan Nayak');
});

test('profiles expose only the approved text bio and role fields, with no follow graph', async () => {
  const profiles = await loadModule('../src/world/phone-social-profiles.ts');
  for (const profile of profiles.PHONE_SOCIAL_PROFILES) {
    assert.deepEqual(Object.keys(profile).sort(), ['bio', 'id', 'name', 'role']);
    assert.ok(profile.bio.length > 0);
    assert.equal('followers' in profile, false);
    assert.equal('following' in profile, false);
    assert.equal('relationshipStatus' in profile, false);
  }
  assert.equal(profiles.getPhoneSocialProfile('player')?.name, 'You');
});
