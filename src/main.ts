import './style.css';

import { chapterOneStory } from './story/chapter-1';
import { characterPresentations } from './story/presentation';
import { sceneInteractions } from './story/interactions';
import type { Beat, CharacterKey, ChoiceEffect, RelationshipStats, SceneInteraction } from './story/types';

const story: Record<string, Beat> = chapterOneStory;

type RelationshipBook = Record<CharacterKey, RelationshipStats>;
type MemoryBook = Record<CharacterKey, string[]>;
type SaveData = {
  version: 4;
  beatId: string;
  history: string[];
  relationships: RelationshipBook;
  memories: MemoryBook;
  flags: string[];
};

const SAVE_KEY = 'neighbours-remaster-save-v4';
const LEGACY_SAVE_KEY = 'neighbours-remaster-save-v3';
const OLDER_SAVE_KEY = 'neighbours-remaster-save-v2';
const characters: { key: CharacterKey; name: string; role: string }[] = [
  { key: 'ananya', name: 'Ananya Rao', role: 'Neighbour · Interior designer' },
  { key: 'meera', name: 'Meera Iyer', role: 'Neighbour · Photographer' },
  { key: 'devika', name: 'Devika Menon', role: 'Neighbour · Legal consultant' }
];
const emptyStats = (): RelationshipStats => ({ familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 });
const emptyRelationships = (): RelationshipBook => ({ ananya: emptyStats(), meera: emptyStats(), devika: emptyStats() });
const emptyMemories = (): MemoryBook => ({ ananya: [], meera: [], devika: [] });
const freshState = (): SaveData => ({
  version: 4, beatId: 'arrival', history: [],
  relationships: emptyRelationships(), memories: emptyMemories(), flags: []
});

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root was not found.');

app.innerHTML = `
<main class="vn-shell">
  <header class="topbar"><div class="wordmark">THE <span>NEIGHBOURS</span></div><nav><button id="history-button">LOG</button><button id="people-button">PEOPLE</button><button id="menu-button">MENU</button></nav></header>
  <section class="stage">
    <div class="scene-art scene-arrival" id="scene-art"><div class="sky"></div><div class="hills"></div><div class="house"></div><div class="mango-tree"></div><div class="ground"></div><div class="atmosphere" aria-hidden="true"></div><div class="foreground" aria-hidden="true"></div><div class="scene-hotspots" id="scene-hotspots" hidden aria-label="Things to inspect in this scene"></div></div>
    <div class="chapter-tag" id="chapter-tag">CHAPTER 01 · A PLACE TO STAY</div>
    <button class="explore-toggle" id="explore-toggle" type="button" hidden aria-expanded="false" aria-controls="scene-hotspots">LOOK AROUND</button>
    <div class="title-screen" id="title-screen"><div class="eyebrow">A STORY OF PEOPLE, PLACES & EVERYDAY LIFE</div><h1>THE<br><em>NEIGHBOURS</em></h1><p>A quiet town. A familiar house. A life that is about to feel a little less familiar.</p><div class="title-actions"><button class="primary-button" id="start-button">NEW GAME <span>→</span></button><button class="continue-button" id="continue-button" hidden>CONTINUE SAVED STORY</button><button class="title-link" id="title-settings-button">SETTINGS</button><button class="title-link" id="credits-button">CREDITS</button></div></div>
    <div class="character" id="character" hidden><div class="portrait-placeholder"><span id="portrait-initial">S</span></div><div id="character-name"></div></div>
    <div class="dialogue-wrap" id="dialogue-wrap" hidden><div class="dialogue-panel"><div class="speaker-row"><strong id="speaker"></strong><span id="scene-period">LATE AFTERNOON</span></div><p id="dialogue"></p><div id="choices"></div><button id="next-button">CONTINUE　⌄</button><div class="chapter-complete" id="chapter-complete" hidden><strong>CHAPTER ONE COMPLETE</strong><span>A PLACE TO STAY · THE FIRST WEEK</span></div></div></div>
    <div class="modal inspection-modal" id="interaction-modal" hidden><article class="inspection-card" role="dialog" aria-modal="true" aria-labelledby="inspection-title"><div class="inspection-kicker">A CLOSER LOOK</div><header><h2 id="inspection-title"></h2><button type="button" data-close="interaction-modal" aria-label="Close inspection">×</button></header><p id="inspection-detail"></p><div class="inspection-footer"><span>THE NEIGHBOURS · FIELD NOTES</span><button type="button" class="inspection-done" data-close="interaction-modal">BACK TO SCENE</button></div></article></div>
    <div class="modal" id="history-modal" hidden><div class="modal-card"><header><h2>Dialogue history</h2><button data-close="history-modal">×</button></header><div id="history-content"></div></div></div>
    <div class="modal" id="people-modal" hidden><div class="modal-card"><header><h2>People I've met</h2><button data-close="people-modal">×</button></header><p class="small-note">A few faces are becoming familiar. The rest takes time.</p><div id="people-content"></div></div></div>
    <div class="modal" id="settings-modal" hidden><div class="modal-card"><header><h2>Settings</h2><button data-close="settings-modal">×</button></header><label>Dialogue text size <select id="text-size"><option value="1">Normal</option><option value="1.12">Large</option><option value="1.24">Extra large</option></select></label><button id="save-button" class="secondary-button">SAVE PROGRESS</button><p class="small-note">Progress is stored on this device. The opening story is designed to work offline.</p></div></div>
    <div class="modal menu-modal" id="menu-modal" hidden><div class="modal-card menu-card" role="dialog" aria-modal="true" aria-labelledby="menu-title"><header><h2 id="menu-title">The Neighbours</h2><button data-close="menu-modal" aria-label="Close menu">×</button></header><p class="small-note">Take a moment. Your story is saved on this device.</p><div class="menu-actions"><button id="resume-button" class="menu-action primary-menu-action">RESUME STORY <span>→</span></button><button id="menu-save-button" class="menu-action">SAVE PROGRESS</button><button id="menu-settings-button" class="menu-action">SETTINGS</button><button id="return-title-button" class="menu-action">RETURN TO TITLE</button></div></div></div>
    <div class="modal" id="credits-modal" hidden><div class="modal-card credits-card"><header><h2>Credits</h2><button data-close="credits-modal" aria-label="Close credits">×</button></header><p><strong>THE NEIGHBOURS</strong><br>A quiet, character-driven story about familiar places and the people who make them feel like home.</p><p class="small-note">An independent original project. Story, interface and implementation are being developed for this game.</p></div></div>
    <div class="toast" id="toast" role="status"></div>
  </section>
  <footer class="bottom-bar"><span>CHAPTER 01</span><span>A PLACE TO STAY</span><span id="progress">NEW STORY</span></footer>
</main>`;

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
let state: SaveData = freshState();
let textScale = 1;
let toastTimer = 0;
let exploring = false;
let lastInspectionTrigger: HTMLButtonElement | null = null;

function toast(message: string): void {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('visible'), 1800);
}
function save(quiet = false): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    $('#progress').textContent = 'SAVED';
    if (!quiet) toast('Progress saved.');
  } catch { if (!quiet) toast('Saving is unavailable in this browser.'); }
}
function applyEffects(effects: ChoiceEffect[] = []): void {
  for (const effect of effects) {
    const stats = state.relationships[effect.character];
    if (effect.changes) {
      for (const [key, amount] of Object.entries(effect.changes) as [keyof RelationshipStats, number][]) {
        stats[key] = Math.max(0, Math.min(10, stats[key] + amount));
      }
    }
    if (effect.memory && !state.memories[effect.character].includes(effect.memory)) {
      state.memories[effect.character].push(effect.memory);
    }
    if (effect.flag && !state.flags.includes(effect.flag)) state.flags.push(effect.flag);
  }
}
function load(): boolean {
  try {
    const current = localStorage.getItem(SAVE_KEY);
    const legacy = current ? null : localStorage.getItem(LEGACY_SAVE_KEY);
    const older = current || legacy ? null : localStorage.getItem(OLDER_SAVE_KEY);
    const raw = current || legacy || older;
    if (!raw) return false;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return false;
    const candidate = parsed as Record<string, unknown>;
    if (typeof candidate.beatId !== 'string' || !story[candidate.beatId] || !Array.isArray(candidate.history)) return false;

    const validNumber = (value: unknown): number =>
      typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.min(10, value)) : 0;
    const relationshipFor = (key: CharacterKey): RelationshipStats => {
      const rawStats = candidate.relationships && typeof candidate.relationships === 'object'
        ? (candidate.relationships as Record<string, unknown>)[key] : undefined;
      const stats = rawStats && typeof rawStats === 'object' ? rawStats as Record<string, unknown> : {};
      return {
        familiarity: validNumber(stats.familiarity),
        trust: validNumber(stats.trust),
        chemistry: validNumber(stats.chemistry),
        affection: validNumber(stats.affection),
        respect: validNumber(stats.respect)
      };
    };
    const memoriesFor = (key: CharacterKey): string[] => {
      const rawMemories = candidate.memories && typeof candidate.memories === 'object'
        ? (candidate.memories as Record<string, unknown>)[key] : undefined;
      return Array.isArray(rawMemories)
        ? [...new Set(rawMemories.filter((item): item is string => typeof item === 'string').map(item => item.slice(0, 240)))].slice(0, 80)
        : [];
    };

    state = {
      version: 4,
      beatId: candidate.beatId,
      history: candidate.history.filter((line): line is string => typeof line === 'string').slice(-500).map(line => line.slice(0, 2000)),
      relationships: {
        ananya: relationshipFor('ananya'),
        meera: relationshipFor('meera'),
        devika: relationshipFor('devika')
      },
      memories: {
        ananya: memoriesFor('ananya'),
        meera: memoriesFor('meera'),
        devika: memoriesFor('devika')
      },
      flags: Array.isArray(candidate.flags)
        ? [...new Set(candidate.flags.filter((flag): flag is string => typeof flag === 'string').map(flag => flag.slice(0, 100)))].slice(0, 200)
        : []
    };
    save(true);
    return true;
  } catch { return false; }
}
function relationshipLabel(key: CharacterKey): string {
  const stats = state.relationships[key];
  if (stats.familiarity >= 5) return 'Growing familiar';
  if (stats.familiarity >= 2) return 'Recognise each other';
  if (stats.familiarity >= 1) return 'First introductions';
  return 'Not met yet';
}
function renderPeople(): void {
  const content = $('#people-content');
  content.innerHTML = '';
  for (const person of characters) {
    const card = document.createElement('section');
    card.className = 'person-entry';
    const heading = document.createElement('div');
    heading.className = 'person-heading';
    const name = document.createElement('strong');
    name.textContent = person.name;
    const status = document.createElement('span');
    status.textContent = relationshipLabel(person.key);
    heading.append(name, status);
    const role = document.createElement('p');
    role.className = 'small-note';
    role.textContent = person.role;
    card.append(heading, role);
    const memories = state.memories[person.key];
    if (memories.length) {
      const list = document.createElement('ul');
      list.className = 'memory-list';
      for (const memory of memories) {
        const item = document.createElement('li');
        item.textContent = memory;
        list.append(item);
      }
      card.append(list);
    } else {
      const empty = document.createElement('p');
      empty.className = 'memory-empty';
      empty.textContent = 'No shared moments recorded yet.';
      card.append(empty);
    }
    content.append(card);
  }
}

function interactionFlag(id: string): string {
  return 'inspected:' + state.beatId + ':' + id;
}
function openInspection(interaction: SceneInteraction, trigger: HTMLButtonElement): void {
  lastInspectionTrigger = trigger;
  const flag = interactionFlag(interaction.id);
  if (!state.flags.includes(flag)) {
    state.flags.push(flag);
    state.history.push('Looked closer — ' + interaction.title + ': ' + interaction.detail);
    save(true);
    trigger.classList.add('is-seen');
    trigger.textContent = '✓';
    const label = document.createElement('span');
    label.className = 'hotspot-label';
    label.textContent = interaction.label;
    trigger.append(label);
  }
  $('#inspection-title').textContent = interaction.title;
  $('#inspection-detail').textContent = interaction.detail;
  $('#interaction-modal').hidden = false;
  window.requestAnimationFrame(() => $('#interaction-modal button[data-close]').focus());
}
function renderSceneInteractions(): void {
  const interactions = sceneInteractions[state.beatId] ?? [];
  const toggle = $('#explore-toggle');
  const layer = $('#scene-hotspots');
  exploring = false;
  toggle.hidden = interactions.length === 0;
  toggle.textContent = 'LOOK AROUND' + (interactions.length ? ' · ' + interactions.length : '');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.classList.remove('is-active');
  layer.hidden = true;
  layer.innerHTML = '';
  for (const interaction of interactions) {
    const flag = interactionFlag(interaction.id);
    const seen = state.flags.includes(flag);
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = 'scene-hotspot' + (seen ? ' is-seen' : '');
    marker.style.left = interaction.x + '%';
    marker.style.top = interaction.y + '%';
    marker.setAttribute('aria-label', 'Inspect ' + interaction.title);
    marker.textContent = seen ? '✓' : '+';
    const label = document.createElement('span');
    label.className = 'hotspot-label';
    label.textContent = interaction.label;
    marker.append(label);
    marker.addEventListener('click', () => openInspection(interaction, marker));
    layer.append(marker);
  }
}

function render(): void {
  const beat = story[state.beatId];
  $('#scene-art').className = 'scene-art scene-' + beat.background + ' time-' + (beat.period || 'morning').toLowerCase().replace(/\\s+/g, '-') + ' effect-' + (beat.effect || 'none') + ' scene-enter';
  renderSceneInteractions();
  $('#chapter-tag').textContent = 'CHAPTER 01' + (beat.day ? ' · ' + beat.day : '') + (beat.period ? ' · ' + beat.period : '');
  $('#speaker').textContent = beat.speaker;
  $('#scene-period').textContent = beat.day ? beat.day + ' · ' + (beat.period || '') : (beat.period || '');
  const dialogue = $('#dialogue');
  dialogue.textContent = beat.text;
  dialogue.style.fontSize = 'calc(1rem * ' + textScale + ')';
  const character = $('#character');
  // Candy is always represented through first-person narration, never as an on-screen avatar.
  character.hidden = beat.speaker === 'Narration' || beat.speaker === 'Candy';
  if (!character.hidden) {
    const presentation = characterPresentations[state.beatId] ?? {};
    character.dataset.expression = presentation.expression ?? 'neutral';
    character.dataset.pose = presentation.pose ?? 'standing';
    character.dataset.speaker = beat.speaker.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    $('#character-name').textContent = beat.speaker;
    $('#portrait-initial').textContent = beat.speaker.charAt(0);
    character.classList.remove('character-enter');
    void character.offsetWidth;
    character.classList.add('character-enter');
  }
  const panel = document.querySelector<HTMLElement>('.dialogue-panel');
  if (panel) { panel.classList.remove('dialogue-enter'); void panel.offsetWidth; panel.classList.add('dialogue-enter'); }
  const choices = $('#choices');
  choices.innerHTML = '';
  const availableChoices = (beat.choices || []).filter(choice => !choice.requiresFlag || state.flags.includes(choice.requiresFlag));
  $('#next-button').hidden = availableChoices.length > 0 || !beat.next;
  $('#chapter-complete').hidden = availableChoices.length > 0 || !!beat.next;
  for (const choice of availableChoices) {
    const button = document.createElement('button');
    button.className = 'choice-button';
    button.textContent = choice.label;
    button.addEventListener('click', () => {
      state.history.push(beat.speaker + ': ' + beat.text);
      state.history.push('You chose: ' + choice.label);
      applyEffects(choice.effects);
      state.beatId = choice.next;
      save(true);
      render();
    });
    choices.append(button);
  }
  $('#progress').textContent = 'SCENE ' + (state.history.length + 1);
}
function begin(resume: boolean): void {
  if (!resume) state = freshState();
  $('#title-screen').hidden = true;
  $('#dialogue-wrap').hidden = false;
  render();
}
function advance(): void {
  const beat = story[state.beatId];
  if (!beat.next) { toast('You have reached the end of this opening scene.'); return; }
  state.history.push(beat.speaker + ': ' + beat.text);
  state.beatId = beat.next;
  save(true);
  render();
}
$('#start-button').addEventListener('click', () => begin(false));
$('#title-settings-button').addEventListener('click', () => { $('#settings-modal').hidden = false; });
$('#credits-button').addEventListener('click', () => { $('#credits-modal').hidden = false; });
$('#menu-button').addEventListener('click', () => { if (!$('#dialogue-wrap').hidden) $('#menu-modal').hidden = false; });
$('#resume-button').addEventListener('click', () => { $('#menu-modal').hidden = true; });
$('#menu-save-button').addEventListener('click', () => save());
$('#menu-settings-button').addEventListener('click', () => { $('#menu-modal').hidden = true; $('#settings-modal').hidden = false; });
$('#return-title-button').addEventListener('click', () => {
  save(true);
  $('#menu-modal').hidden = true;
  $('#dialogue-wrap').hidden = true;
  $('#title-screen').hidden = false;
  $('#continue-button').hidden = false;
  $('#progress').textContent = 'SAVED';
});
$('#continue-button').addEventListener('click', () => begin(true));
$('#next-button').addEventListener('click', advance);
$('#explore-toggle').addEventListener('click', () => {
  exploring = !exploring;
  $('#scene-hotspots').hidden = !exploring;
  $('#explore-toggle').setAttribute('aria-expanded', String(exploring));
  $('#explore-toggle').classList.toggle('is-active', exploring);
});
$('#history-button').addEventListener('click', () => {
  const content = $('#history-content');
  content.innerHTML = '';
  state.history.forEach((line) => { const p = document.createElement('p'); p.textContent = line; content.append(p); });
  $('#history-modal').hidden = false;
});
$('#people-button').addEventListener('click', () => { renderPeople(); $('#people-modal').hidden = false; });
$('#settings-button').addEventListener('click', () => { $('#settings-modal').hidden = false; });
$('#text-size').addEventListener('change', (event) => { textScale = Number((event.target as HTMLSelectElement).value); if (!$('#dialogue-wrap').hidden) render(); });
$('#save-button').addEventListener('click', () => save());
document.querySelectorAll<HTMLButtonElement>('[data-close]').forEach((button) => button.addEventListener('click', () => {
  $('#' + button.dataset.close).hidden = true;
  if (button.dataset.close === 'interaction-modal') lastInspectionTrigger?.focus();
}));
document.querySelectorAll<HTMLElement>('.modal').forEach((modal) => modal.addEventListener('click', (event) => {
  if (event.target === modal) { modal.hidden = true; if (modal.id === 'interaction-modal') lastInspectionTrigger?.focus(); }
}));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const openModal = document.querySelector<HTMLElement>('.modal:not([hidden])');
    if (openModal) { openModal.hidden = true; if (openModal.id === 'interaction-modal') lastInspectionTrigger?.focus(); }
    else if (!$('#dialogue-wrap').hidden) $('#menu-modal').hidden = false;
  }
});
if (load()) $('#continue-button').hidden = false;
