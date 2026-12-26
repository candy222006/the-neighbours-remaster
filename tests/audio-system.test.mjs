import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const settingsSource = await readFile(new URL('../src/audio/audio-settings.ts', import.meta.url), 'utf8');
const managerSource = await readFile(new URL('../src/audio/audio-manager.ts', import.meta.url), 'utf8');
const mainSource = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const sceneSource = await readFile(new URL('../src/audio/audio-scene.ts', import.meta.url), 'utf8');
const proceduralSource = await readFile(new URL('../src/audio/procedural-ambience.ts', import.meta.url), 'utf8');
const settingsJs = ts.transpileModule(settingsSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const settingsUrl = 'data:text/javascript;base64,' + Buffer.from(settingsJs).toString('base64');
const sceneJs = ts.transpileModule(sceneSource, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const sceneUrl = 'data:text/javascript;base64,' + Buffer.from(sceneJs).toString('base64');
const proceduralJs = ts.transpileModule(proceduralSource, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const proceduralUrl = 'data:text/javascript;base64,' + Buffer.from(proceduralJs).toString('base64');
const managerJs = ts.transpileModule(managerSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText.replace(/from\s+(['"])\.\/audio-settings\1/, 'from "' + settingsUrl + '"');
const [{ normalizeAudioSettings, getEffectiveVolume }, { AudioManager }, { resolveAudioScene, resolveAudioSceneAssets }, { resolveHomeAmbienceScene, resolveLocationAmbienceScene }] = await Promise.all([
  import(settingsUrl),
  import('data:text/javascript;base64,' + Buffer.from(managerJs).toString('base64')),
  import(sceneUrl),
  import(proceduralUrl)
]);

function makeBackend() {
  const handles = [];
  return {
    handles,
    create(asset) {
      const handle = {
        asset,
        volume: 0,
        plays: 0,
        pauses: 0,
        disposed: false,
        ended: null,
        play: async () => { handle.plays += 1; },
        pause: () => { handle.pauses += 1; },
        setVolume: value => { handle.volume = value; },
        onEnded: callback => { handle.ended = callback; },
        dispose: () => { handle.disposed = true; }
      };
      handles.push(handle);
      return handle;
    }
  };
}

const assets = [
  { id: 'home-room', src: '/audio/ambience/home-room.ogg', category: 'ambience', loop: true },
  { id: 'rain-veranda', src: '/audio/ambience/rain-veranda.ogg', category: 'ambience', loop: true },
  { id: 'town-theme', src: '/audio/music/town-theme.ogg', category: 'music', loop: true },
  { id: 'phone-ping', src: '/audio/sfx/phone-ping.ogg', category: 'effects' }
];

test('legacy settings receive defaults and invalid levels are clamped safely', () => {
  assert.deepEqual(normalizeAudioSettings({}), {
    master: 0.8, music: 0.55, ambience: 0.65, effects: 0.75, muted: false, uiSoundsEnabled: true
  });
  assert.deepEqual(normalizeAudioSettings({ master: 2, music: -1, ambience: 'bad', effects: 0.25, muted: true, uiSoundsEnabled: true }), {
    master: 1, music: 0, ambience: 0.65, effects: 0.25, muted: true, uiSoundsEnabled: true
  });
  assert.equal(normalizeAudioSettings({ uiSoundsEnabled: false }).uiSoundsEnabled, false);
  assert.equal(getEffectiveVolume({ master: 0.5, music: 0.4, ambience: 0.6, effects: 0.8, muted: false }, 'music', 0.5), 0.1);
});

test('scene audio is queued until a user gesture and duplicate ambience is not stacked', () => {
  const backend = makeBackend();
  const manager = new AudioManager({ assets, backend, fadeDurationMs: 0 });
  manager.setAmbience(['home-room', 'home-room']);
  assert.equal(backend.handles.length, 0);
  manager.unlockFromUserGesture();
  assert.equal(backend.handles.length, 1);
  assert.equal(backend.handles[0].plays, 1);
  manager.setAmbience(['home-room']);
  assert.equal(backend.handles.length, 1);
});

test('changing scene disposes the previous ambience and starts the new one', () => {
  const backend = makeBackend();
  const manager = new AudioManager({ assets, backend, fadeDurationMs: 0 });
  manager.unlockFromUserGesture();
  manager.setAmbience(['home-room']);
  const previous = backend.handles[0];
  manager.setAmbience(['rain-veranda']);
  assert.equal(previous.disposed, true);
  assert.equal(backend.handles.length, 2);
  assert.equal(backend.handles[1].asset.id, 'rain-veranda');
  assert.equal(backend.handles[1].plays, 1);
});

test('settings changes update active volumes and mute silences categories', () => {
  const backend = makeBackend();
  const manager = new AudioManager({ assets, backend, fadeDurationMs: 0 });
  manager.unlockFromUserGesture();
  manager.setMusic('town-theme');
  const music = backend.handles[0];
  assert.equal(music.volume, 0.8 * 0.55);
  manager.setSettings({ master: 0.5, music: 0.4 });
  assert.equal(music.volume, 0.2);
  manager.setSettings({ muted: true });
  assert.equal(music.volume, 0);
});

test('effects are gesture-gated, cooldown-limited and released when playback ends', () => {
  let time = 1000;
  const backend = makeBackend();
  const manager = new AudioManager({ assets, backend, now: () => time, fadeDurationMs: 0 });
  manager.playEffect('phone-ping');
  assert.equal(backend.handles.length, 0);
  manager.unlockFromUserGesture();
  manager.playEffect('phone-ping', { cooldownMs: 200 });
  manager.playEffect('phone-ping', { cooldownMs: 200 });
  assert.equal(backend.handles.length, 1);
  backend.handles[0].ended();
  assert.equal(backend.handles[0].disposed, true);
  time += 201;
  manager.playEffect('phone-ping', { cooldownMs: 200 });
  assert.equal(backend.handles.length, 2);
});

test('suspension pauses playback and a resume gesture restarts it', () => {
  const backend = makeBackend();
  const manager = new AudioManager({ assets, backend, fadeDurationMs: 0 });
  manager.unlockFromUserGesture();
  manager.setAmbience(['home-room']);
  const ambience = backend.handles[0];
  manager.suspend();
  assert.equal(ambience.pauses, 1);
  manager.resumeFromUserGesture();
  assert.equal(ambience.plays, 2);
});

test('unknown and incorrectly categorized asset IDs are rejected', () => {
  const manager = new AudioManager({ assets, backend: makeBackend(), fadeDurationMs: 0 });
  assert.throws(() => manager.setMusic('missing'), /Unknown audio asset/);
  assert.throws(() => manager.setMusic('home-room'), /not in category music/);
});

test('desired ambience returns when a muted category is unmuted', () => {
  const backend = makeBackend();
  const manager = new AudioManager({ assets, backend, fadeDurationMs: 0 });
  manager.unlockFromUserGesture();
  manager.setAmbience(['home-room']);
  manager.setSettings({ muted: true });
  manager.setSettings({ muted: false });
  assert.ok(backend.handles.length >= 2);
  assert.equal(backend.handles.at(-1).asset.id, 'home-room');
  assert.equal(backend.handles.at(-1).plays, 1);
});

test('effect playback is bounded and one-shots are not replayed after interruption', () => {
  const backend = makeBackend();
  const manager = new AudioManager({ assets, backend, fadeDurationMs: 0 });
  manager.unlockFromUserGesture();
  for (let index = 0; index < 12; index += 1) {
    manager.playEffect('phone-ping', { cooldownMs: 0 });
  }
  assert.equal(backend.handles.length, 8);
  const firstEffect = backend.handles[0];
  manager.suspend();
  assert.equal(firstEffect.disposed, true);
  manager.resumeFromUserGesture();
  assert.equal(firstEffect.plays, 1);
});

test('Settings exposes persistent audio controls without changing legacy text settings', () => {
  for (const id of ['audio-master', 'audio-music', 'audio-ambience', 'audio-effects', 'audio-muted', 'audio-ui-sounds']) {
    assert.match(mainSource, new RegExp('id="' + id + '"'));
  }
  assert.match(mainSource, /audio:\s*audioSettings/);
  assert.match(mainSource, /normalizeAudioSettings\(candidate\.audio\)/);
  assert.match(mainSource, /uiSoundsEnabled: \(event\.currentTarget as HTMLInputElement\)\.checked/);
  assert.match(mainSource, /playInterfaceSound\('toggle'\)/);
  assert.match(mainSource, /playInterfaceSound\(opensPanel \? 'panel' : 'click'\)/);
  assert.match(mainSource, /textScale, textSpeed, skipReadText, audio:/);
  assert.match(mainSource, /id="text-size"/);
  assert.match(mainSource, /id="text-speed"/);
  assert.match(mainSource, /id="skip-read-text"/);
});

test('audio scene resolver varies by authored location, room, period and rain surface', () => {
  assert.deepEqual(resolveAudioScene({
    locationId: 'home', zone: 'interior', roomId: 'living-room',
    period: 'MORNING', weather: 'rain'
  }), {
    ambienceLayers: ['home.living-room', 'weather.rain.filtered-interior'],
    musicCue: null
  });
  assert.deepEqual(resolveAudioScene({
    locationId: 'home', zone: 'veranda', roomId: 'veranda',
    period: 'MORNING', weather: 'drizzle'
  }), {
    ambienceLayers: ['home.veranda', 'weather.rain.veranda', 'time.morning.sparse-birds'],
    musicCue: null
  });
  assert.deepEqual(resolveAudioScene({
    locationId: 'market', zone: 'public', period: 'AFTERNOON', weather: 'showers'
  }), {
    ambienceLayers: ['location.market.public', 'weather.rain.market-awning'],
    musicCue: null
  });
  assert.deepEqual(resolveAudioScene({
    locationId: 'lake', zone: 'public', period: 'NIGHT', weather: 'clear'
  }), {
    ambienceLayers: ['location.lake.public', 'time.night.sparse-insects'],
    musicCue: null
  });
  assert.equal(resolveAudioScene({
    locationId: 'lane', zone: 'exterior', period: 'EVENING', weather: 'humid'
  }).ambienceLayers.some(layer => layer.includes('surf') || layer.includes('ocean')), false);
  const eventPlan = resolveAudioScene({
    locationId: 'square', zone: 'public', period: 'EVENING', weather: 'clear',
    musicCue: 'event.karnataka-rajyotsava'
  });
  assert.equal(eventPlan.musicCue, 'event.karnataka-rajyotsava');
  assert.equal(resolveAudioSceneAssets(eventPlan, {
    'event.karnataka-rajyotsava': 'rajyotsava-theme'
  }).musicAssetId, 'rajyotsava-theme');
  const plan = resolveAudioScene({
    locationId: 'home', zone: 'interior', roomId: 'living-room',
    period: 'MORNING', weather: 'rain'
  });
  assert.deepEqual(resolveAudioSceneAssets(plan, {
    'home.living-room': 'home-living-room',
    'event.karnataka-rajyotsava': 'rajyotsava-theme'
  }), {
    ambienceAssetIds: ['home-living-room'],
    musicAssetId: null
  });
  assert.deepEqual(resolveAudioSceneAssets(plan, {}), {
    ambienceAssetIds: [],
    musicAssetId: null
  });
});


test('procedural ambience routes the grandparents home and gives outdoor scenes a nature-only palette', () => {
  assert.equal(resolveHomeAmbienceScene('living-room'), 'home-interior');
  assert.equal(resolveHomeAmbienceScene('kitchen'), 'home-interior');
  assert.equal(resolveHomeAmbienceScene('bedroom'), 'home-interior');
  assert.equal(resolveHomeAmbienceScene('veranda'), 'home-veranda');
  assert.equal(resolveLocationAmbienceScene('lane'), 'residential-lane');
  assert.equal(resolveLocationAmbienceScene('green-path'), 'green-path');
  assert.equal(resolveLocationAmbienceScene('lake'), 'lakeside');
  assert.equal(resolveLocationAmbienceScene('market'), null);
  assert.match(proceduralSource, /These are intentionally synthetic placeholders/);
  assert.doesNotMatch(proceduralSource, /road|traffic|vehicle|horn/i);
  assert.match(proceduralSource, /addNoise\('leaves'\)/);
  assert.ok(proceduralSource.includes("if (scene === 'green-path' || scene === 'lakeside') addNoise('water')"));
  assert.match(proceduralSource, /scheduleBirdChirp\(graph/);
  assert.ok(proceduralSource.includes('private scheduleBirdChirp(graph: SceneGraph): void'));
  assert.ok(proceduralSource.includes("private period: 'morning' | 'afternoon' | 'evening' | 'night'"));
  assert.ok(proceduralSource.includes("this.period === 'morning' ? 9000"));
  assert.ok(proceduralSource.includes("this.period === 'afternoon' ? 42000"));
  assert.ok(proceduralSource.includes('peafowlAccent'));
  assert.ok(proceduralSource.includes('setPeriod(period: string)'));
  assert.ok(mainSource.includes('ambiencePlayer.setPeriod(period)'));
  assert.ok(mainSource.includes('ambiencePlayer.setPeriod(currentWorldPeriod(state.world))'));
  assert.match(mainSource, /ambiencePlayer\\.setPeriod\\(period\\)/);
  assert.match(mainSource, /ambiencePlayer\\.setPeriod\\(currentWorldPeriod\\(state\\.world\\)\\)/);
  assert.match(proceduralSource, /graph\.timer = null/);
  assert.match(mainSource, /ambiencePlayer\.unlockFromUserGesture\(\)/);
  assert.match(mainSource, /ambiencePlayer\.suspend\(\)/);
  assert.match(mainSource, /resolveHomeAmbienceScene\(roomId\)/);
  assert.match(mainSource, /resolveLocationAmbienceScene\(state\.world\.locationId\)/);
});
