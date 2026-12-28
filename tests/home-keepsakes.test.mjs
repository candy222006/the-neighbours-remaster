import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/home-keepsakes.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const keepsakes = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

const photo = {
  id: '2-12-3-lake',
  background: 'lake',
  title: 'The lakeside',
  caption: 'A small moment at The lakeside.'
};
const phonePhotoFlag = 'phone-photo:' + photo.id + ':' + photo.background + ':' +
  encodeURIComponent(photo.title) + ':' + encodeURIComponent(photo.caption);

test('latest saved phone photo can be placed in the grandparents family frame', () => {
  assert.deepEqual(keepsakes.getLatestPhonePhoto(['older-flag', phonePhotoFlag]), photo);
  const flags = keepsakes.replaceHomeKeepsake(['unrelated-flag'], 'family-photograph', photo);
  assert.deepEqual(keepsakes.getHomeKeepsake(flags, 'family-photograph'), { ...photo, hotspotId: 'family-photograph' });
  assert.equal(keepsakes.isSameHomeKeepsakePhoto(keepsakes.getHomeKeepsake(flags, 'family-photograph'), photo), true);
});

test('replacing a keepsake changes only that frame and preserves other flags', () => {
  const first = keepsakes.replaceHomeKeepsake(['phone-photo:old', 'unrelated'], 'family-photograph', photo);
  const replacement = { ...photo, id: '2-13-0-green-path', background: 'green-path', title: 'The green path' };
  const next = keepsakes.replaceHomeKeepsake(first, 'family-photograph', replacement);
  assert.equal(next.filter(flag => flag.startsWith('home-keepsake:v1:family-photograph:')).length, 1);
  assert.deepEqual(keepsakes.getHomeKeepsake(next, 'family-photograph'), { ...replacement, hotspotId: 'family-photograph' });
  assert.ok(next.includes('unrelated'));
});

test('malformed photos and keepsakes are ignored safely', () => {
  assert.equal(keepsakes.getLatestPhonePhoto(['phone-photo:broken:lake:%E0%A4%A:caption']), null);
  assert.equal(keepsakes.getHomeKeepsake(['home-keepsake:v1:family-photograph:bad:lake:%E0%A4%A:caption'], 'family-photograph'), null);
  assert.equal(keepsakes.getHomeKeepsake([keepsakes.getHomeKeepsakeFlag('family-photograph', photo)], 'unknown-frame'), null);
});

test('validated displayed keepsakes survive the general save-flag cap and invalid records do not', () => {
  const valid = keepsakes.getHomeKeepsakeFlag('family-photograph', photo);
  const newerPhoto = { ...photo, id: '2-13-0-green-path', background: 'green-path', title: 'The green path' };
  const newerPhotoFlag = 'phone-photo:' + newerPhoto.id + ':' + newerPhoto.background + ':' +
    encodeURIComponent(newerPhoto.title) + ':' + encodeURIComponent(newerPhoto.caption);
  const retained = keepsakes.retainHomeKeepsakeFlags(
    [...Array.from({ length: 600 }, (_, index) => 'old:' + index), valid, phonePhotoFlag, newerPhotoFlag, 'home-keepsake:v1:family-photograph:bad:lake:%E0%A4%A:caption'],
    ['old:0', 'home-keepsake:v1:family-photograph:bad:lake:%E0%A4%A:caption'],
  );
  assert.ok(retained.includes(valid));
  assert.ok(retained.includes(phonePhotoFlag));
  assert.ok(retained.includes(newerPhotoFlag));
  assert.deepEqual(keepsakes.getLatestPhonePhoto(retained), newerPhoto);
  assert.ok(!retained.includes('home-keepsake:v1:family-photograph:bad:lake:%E0%A4%A:caption'));
  assert.ok(retained.includes('old:0'));
});

test('home exploration renders, saves and restores the selected keepsake', () => {
  assert.match(main, /getLatestPhonePhoto\(state\.flags\)/);
  assert.match(main, /replaceHomeKeepsake\(state\.flags, hotspot\.id, photo\)/);
  assert.match(main, /getHomeKeepsake\(state\.flags, selected\.id\)/);
  assert.match(main, /retainHomeKeepsakeFlags\(rawFlags,/);
  assert.match(main, /flag\.startsWith\('home-keepsake:v1:'\) \|\| flag\.startsWith\('phone-photo:'\) \? 2000/);
  assert.match(main, /home-keepsake-card/);
});
