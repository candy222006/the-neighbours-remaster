import './style.css';

type Choice = { label: string; next: string };
type Beat = {
  speaker: string;
  text: string;
  background: 'arrival' | 'veranda' | 'living-room';
  next?: string;
  choices?: Choice[];
};

const story: Record<string, Beat> = {
  arrival: { speaker: 'Narration', background: 'arrival', next: 'gate', text: 'The last stretch of road is narrower than you remember. Rain trees lean over the quiet lane, their leaves still dripping from an afternoon shower. Somewhere nearby, a pressure cooker whistles. A scooter passes, then the neighbourhood settles again.' },
  gate: { speaker: 'Narration', background: 'arrival', next: 'grandmother', text: 'Your grandparents’ house appears behind its low compound wall: familiar red roof tiles, a shaded veranda, and the same old mango tree. You have visited before, of course. But usually only for a few days. This time, you are staying.' },
  grandmother: { speaker: 'Saraswathi', background: 'veranda', text: 'There you are! I was beginning to think the driver had taken the scenic route. Come inside, kanna. You must be hungry.', choices: [{ label: 'Smile and take her hand.', next: 'warm-reply' }, { label: '“I just got here, Paati. Give me a minute!”', next: 'tease-reply' }] },
  'warm-reply': { speaker: 'Saraswathi', background: 'veranda', next: 'inside', text: 'She gives your hand a fond squeeze, then looks you over as if checking that you have arrived in one piece. “Good. Your room is ready. I changed the bedsheets this morning.”' },
  'tease-reply': { speaker: 'Saraswathi', background: 'veranda', next: 'inside', text: '“A minute, he says!” She laughs and steps aside. “You can have your minute after coffee. Come, come.”' },
  inside: { speaker: 'Narration', background: 'living-room', next: 'grandfather', text: 'The house smells of filter coffee, sandalwood soap and the faint dampness that follows the monsoon. The furniture is familiar, but the little details have changed. A new calendar hangs beside the kitchen. Your grandfather’s walking stick rests near the door.' },
  grandfather: { speaker: 'Srinivasa', background: 'living-room', text: '“Ah, the city fellow has arrived.” Your grandfather lowers his newspaper, peering over his glasses. “Come sit. Tell me how things are.”', choices: [{ label: 'Sit beside him and catch up.', next: 'sit' }, { label: 'Ask where you can put your bags first.', next: 'bags' }] },
  sit: { speaker: 'Srinivasa', background: 'living-room', next: 'settle', text: 'He folds the newspaper and makes room beside him. The conversation begins with the usual questions, but soon wanders into stories about the town and people you barely remember.' },
  bags: { speaker: 'Saraswathi', background: 'living-room', next: 'settle', text: '“Your room, of course. Upstairs, at the end of the corridor. Leave the bags there and come back down before the coffee gets cold.”' },
  settle: { speaker: 'Narration', background: 'living-room', text: 'For the first time in a long while, there is no rush to leave again in two or three days. Outside, the evening light slips through the mango leaves. You have a whole new routine to discover — and a neighbourhood that has carried on without you.' }
};

type SaveData = { beatId: string; history: string[] };
const SAVE_KEY = 'neighbours-remaster-save-v1';
const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root was not found.');

app.innerHTML = `
<main class="vn-shell">
  <header class="topbar"><div class="wordmark">THE <span>NEIGHBOURS</span></div><nav><button id="history-button">LOG</button><button id="settings-button">SETTINGS</button></nav></header>
  <section class="stage">
    <div class="scene-art scene-arrival" id="scene-art"><div class="sky"></div><div class="hills"></div><div class="house"></div><div class="mango-tree"></div><div class="ground"></div></div>
    <div class="chapter-tag">CHAPTER 01 · A PLACE TO STAY</div>
    <div class="title-screen" id="title-screen"><div class="eyebrow">A STORY OF PEOPLE, PLACES & EVERYDAY LIFE</div><h1>THE<br><em>NEIGHBOURS</em></h1><p>A quiet town. A familiar house. A life that is about to feel a little less familiar.</p><button class="primary-button" id="start-button">BEGIN STORY <span>→</span></button><button class="continue-button" id="continue-button" hidden>CONTINUE SAVED STORY</button></div>
    <div class="character" id="character" hidden><div class="portrait-placeholder"><span id="portrait-initial">S</span></div><div id="character-name"></div></div>
    <div class="dialogue-wrap" id="dialogue-wrap" hidden><div class="dialogue-panel"><div class="speaker-row"><strong id="speaker"></strong><span>LATE AFTERNOON</span></div><p id="dialogue"></p><div id="choices"></div><button id="next-button">CONTINUE　⌄</button></div></div>
    <div class="modal" id="history-modal" hidden><div class="modal-card"><header><h2>Dialogue history</h2><button data-close="history-modal">×</button></header><div id="history-content"></div></div></div>
    <div class="modal" id="settings-modal" hidden><div class="modal-card"><header><h2>Settings</h2><button data-close="settings-modal">×</button></header><label>Dialogue text size <select id="text-size"><option value="1">Normal</option><option value="1.12">Large</option><option value="1.24">Extra large</option></select></label><button id="save-button" class="secondary-button">SAVE PROGRESS</button><p class="small-note">Progress is stored on this device. The opening story is designed to work offline.</p></div></div>
    <div class="toast" id="toast" role="status"></div>
  </section>
  <footer class="bottom-bar"><span>CHAPTER 01</span><span>A PLACE TO STAY</span><span id="progress">NEW STORY</span></footer>
</main>`;

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
let state: SaveData = { beatId: 'arrival', history: [] };
let textScale = 1;
let toastTimer = 0;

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
function load(): boolean {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as SaveData;
    if (!parsed || !story[parsed.beatId] || !Array.isArray(parsed.history)) return false;
    state = parsed;
    return true;
  } catch { return false; }
}
function render(): void {
  const beat = story[state.beatId];
  $('#scene-art').className = 'scene-art scene-' + beat.background;
  $('#speaker').textContent = beat.speaker;
  const dialogue = $('#dialogue');
  dialogue.textContent = beat.text;
  dialogue.style.fontSize = 'calc(1rem * ' + textScale + ')';
  const character = $('#character');
  character.hidden = beat.speaker === 'Narration';
  if (!character.hidden) {
    $('#character-name').textContent = beat.speaker;
    $('#portrait-initial').textContent = beat.speaker.charAt(0);
  }
  const choices = $('#choices');
  choices.innerHTML = '';
  $('#next-button').hidden = !!beat.choices || !beat.next;
  for (const choice of beat.choices || []) {
    const button = document.createElement('button');
    button.className = 'choice-button';
    button.textContent = choice.label;
    button.addEventListener('click', () => {
      state.history.push(beat.speaker + ': ' + beat.text);
      state.beatId = choice.next;
      save(true);
      render();
    });
    choices.append(button);
  }
  $('#progress').textContent = 'SCENE ' + (state.history.length + 1);
}
function begin(resume: boolean): void {
  if (!resume) state = { beatId: 'arrival', history: [] };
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
$('#continue-button').addEventListener('click', () => begin(true));
$('#next-button').addEventListener('click', advance);
$('#history-button').addEventListener('click', () => {
  const content = $('#history-content');
  content.innerHTML = '';
  state.history.forEach((line) => { const p = document.createElement('p'); p.textContent = line; content.append(p); });
  $('#history-modal').hidden = false;
});
$('#settings-button').addEventListener('click', () => { $('#settings-modal').hidden = false; });
$('#text-size').addEventListener('change', (event) => { textScale = Number((event.target as HTMLSelectElement).value); if (!$('#dialogue-wrap').hidden) render(); });
$('#save-button').addEventListener('click', () => save());
document.querySelectorAll<HTMLButtonElement>('[data-close]').forEach((button) => button.addEventListener('click', () => { $('#' + button.dataset.close).hidden = true; }));
if (load()) $('#continue-button').hidden = false;
