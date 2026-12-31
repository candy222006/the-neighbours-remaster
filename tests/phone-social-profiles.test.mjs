import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const result = ts.transpileModule(source, {
    fileName: path,
    reportDiagnostics: true,
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      verbatimModuleSyntax: false,
      isolatedModules: true
    }
  });
  const errors = (result.diagnostics ?? []).filter(item => item.category === ts.DiagnosticCategory.Error);
  assert.deepEqual(errors.map(item => ts.flattenDiagnosticMessageText(item.messageText, '\n')), []);
  return import('data:text/javascript;base64,' + Buffer.from(result.outputText).toString('base64'));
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
