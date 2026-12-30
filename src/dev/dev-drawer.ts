import type { CharacterKey, RelationshipStats } from '../story/types';

export type DevDrawerSnapshot = {
  mode: 'story' | 'free-roam';
  sceneId: string;
  sceneIds: string[];
  dayIndex: number;
  week: number;
  periodIndex: number;
  day: string;
  period: string;
  flags: string[];
  relationships: Record<string, Record<string, number>>;
};

export type DevDrawerApi = {
  enterSandbox: () => boolean;
  leaveSandbox: () => void;
  getSnapshot: () => DevDrawerSnapshot;
  jumpToScene: (sceneId: string) => boolean;
  setWorldTime: (dayIndex: number, periodIndex: number) => void;
  setRelationship: (character: string, stat: string, value: number) => void;
  setFlag: (flag: string, enabled: boolean) => void;
};

export function clampDevScore(value: number): number {
  return Math.max(0, Math.min(10, Number.isFinite(value) ? value : 0));
}

export function setDevFlag(flags: string[], flag: string, enabled: boolean): string[] {
  const clean = flag.trim();
  if (!clean) return [...flags];
  return enabled ? [...new Set([...flags, clean])] : flags.filter(item => item !== clean);
}

export function installDevDrawer(api: DevDrawerApi): void {
  if (!import.meta.env.DEV || typeof document === 'undefined') return;

  const style = document.createElement('style');
  style.dataset.devDrawer = 'true';
  style.textContent = `
    #neighbours-dev-drawer{position:fixed;z-index:10000;right:12px;top:12px;width:min(390px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;padding:16px;border:1px solid #caa77b;border-radius:12px;background:#17211df2;color:#f4ecdf;box-shadow:0 18px 60px #0009;font:13px/1.45 system-ui,sans-serif}
    #neighbours-dev-drawer[hidden]{display:none}#neighbours-dev-drawer h2{margin:0;font-size:14px;letter-spacing:.14em}#neighbours-dev-drawer h3{margin:16px 0 7px;color:#e3c49a;font-size:10px;letter-spacing:.16em}
    #neighbours-dev-drawer p{margin:5px 0;color:#c6c9bd;font-size:11px}#neighbours-dev-drawer label{display:block;margin:8px 0 4px;color:#d8cbb9;font-size:11px}
    #neighbours-dev-drawer select,#neighbours-dev-drawer input{width:100%;min-width:0;padding:8px;border:1px solid #ffffff30;border-radius:6px;background:#26332d;color:#fff;font:inherit}
    #neighbours-dev-drawer button{padding:8px 10px;border:1px solid #caa77b88;border-radius:6px;background:#34443a;color:#fff;font:inherit;cursor:pointer}
    #neighbours-dev-drawer button:hover{background:#465b4d}#neighbours-dev-drawer .dev-row{display:grid;grid-template-columns:1fr auto;gap:7px;align-items:end}
    #neighbours-dev-drawer .dev-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}#neighbours-dev-drawer .dev-head{display:flex;justify-content:space-between;align-items:center;gap:8px}
    #neighbours-dev-drawer .dev-flags{display:flex;flex-wrap:wrap;gap:5px;max-height:120px;overflow:auto;margin-top:8px}
    #neighbours-dev-drawer .dev-flags button{padding:4px 6px;font-size:10px;overflow-wrap:anywhere}#neighbours-dev-drawer .dev-danger{background:#624238;border-color:#d89b83}
    #neighbours-dev-drawer .dev-status{color:#e6c99f;font-size:10px;letter-spacing:.1em}
  `;
  document.head.append(style);

  const panel = document.createElement('aside');
  panel.id = 'neighbours-dev-drawer';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Developer sandbox drawer');
  panel.innerHTML = `
    <div class="dev-head"><h2>DEVELOPER SANDBOX</h2><button id="dev-close" class="dev-danger" type="button">RESTORE & CLOSE</button></div>
    <p class="dev-status" id="dev-status">TEMPORARY · NOT SAVED</p>
    <h3>SCENE JUMP</h3>
    <label for="dev-scene">Runtime scene</label><div class="dev-row"><select id="dev-scene"></select><button id="dev-jump" type="button">JUMP</button></div>
    <h3>WORLD CLOCK</h3>
    <div class="dev-grid"><div><label for="dev-day">Day index</label><input id="dev-day" type="number" min="0" max="365" step="1"></div><div><label for="dev-period">Period</label><select id="dev-period"><option value="0">Morning</option><option value="1">Afternoon</option><option value="2">Evening</option><option value="3">Night</option></select></div></div>
    <p id="dev-clock-readout"></p><button id="dev-set-clock" type="button">SET WORLD TIME</button>
    <h3>RELATIONSHIPS</h3>
    <div class="dev-grid"><div><label for="dev-character">Character</label><select id="dev-character"></select></div><div><label for="dev-stat">Dimension</label><select id="dev-stat"><option value="familiarity">Familiarity</option><option value="trust">Trust</option><option value="chemistry">Chemistry</option><option value="affection">Affection</option><option value="respect">Respect</option></select></div></div>
    <label for="dev-score">Score · 0–10</label><input id="dev-score" type="range" min="0" max="10" step="0.5"><p id="dev-score-readout"></p><button id="dev-set-score" type="button">APPLY SCORE</button>
    <h3>STORY FLAGS</h3>
    <label for="dev-flag">Flag name</label><input id="dev-flag" type="text" placeholder="existing-or-test-flag">
    <div class="dev-row"><button id="dev-add-flag" type="button">ENABLE FLAG</button><button id="dev-remove-flag" type="button">DISABLE FLAG</button></div>
    <div class="dev-flags" id="dev-flags"></div>
  `;
  document.body.append(panel);

  const byId = (id: string) => panel.querySelector<HTMLElement>('#' + id)!;
  const sceneSelect = byId('dev-scene') as HTMLSelectElement;
  const characterSelect = byId('dev-character') as HTMLSelectElement;
  const statSelect = byId('dev-stat') as HTMLSelectElement;
  const scoreInput = byId('dev-score') as HTMLInputElement;
  const flagInput = byId('dev-flag') as HTMLInputElement;
  let active = false;
  let sceneOptionsSignature = '';

  const refresh = (): void => {
    const snapshot = api.getSnapshot();
    const signature = snapshot.sceneIds.join('|');
    if (signature !== sceneOptionsSignature) {
      sceneSelect.replaceChildren();
      for (const id of snapshot.sceneIds) {
        const option = document.createElement('option');
        option.value = id;
        option.textContent = id;
        sceneSelect.append(option);
      }
      sceneOptionsSignature = signature;
    }
    sceneSelect.value = snapshot.sceneId;
    (byId('dev-day') as HTMLInputElement).value = String(snapshot.dayIndex);
    (byId('dev-period') as HTMLSelectElement).value = String(snapshot.periodIndex);
    byId('dev-clock-readout').textContent = snapshot.day + ' · ' + snapshot.period + ' · Week ' + snapshot.week;
    byId('dev-status').textContent = 'SANDBOX ACTIVE · ' + snapshot.mode.toUpperCase() + ' · NOT SAVED';
    const character = characterSelect.value || 'ananya';
    const stat = statSelect.value || 'familiarity';
    const score = snapshot.relationships[character]?.[stat] ?? 0;
    scoreInput.value = String(score);
    byId('dev-score-readout').textContent = character + ' · ' + stat + ' = ' + score;
    const flags = byId('dev-flags');
    flags.replaceChildren();
    const shown = snapshot.flags.slice(0, 100);
    for (const flag of shown) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.textContent = '− ' + flag;
      chip.title = 'Disable ' + flag;
      chip.addEventListener('click', () => { api.setFlag(flag, false); refresh(); });
      flags.append(chip);
    }
    if (snapshot.flags.length > shown.length) {
      const note = document.createElement('p');
      note.textContent = (snapshot.flags.length - shown.length) + ' more flags not shown.';
      flags.append(note);
    }
  };

  for (const key of ['ananya','meera','devika','isha-shetty','kabir-shetty','kiran-shetty','deepa-shetty','rohan-nayak','tara-nayak','sandeep-nayak','kavitha-nayak','lakshmi','raghav','nandini','arjun','ajja','ajji']) {
    const option = document.createElement('option');
    option.value = key;
    option.textContent = key;
    characterSelect.append(option);
  }
  byId('dev-close').addEventListener('click', () => {
    if (!active) return;
    api.leaveSandbox();
    active = false;
    panel.hidden = true;
  });
  byId('dev-jump').addEventListener('click', () => {
    if (api.jumpToScene(sceneSelect.value)) refresh();
  });
  byId('dev-set-clock').addEventListener('click', () => {
    api.setWorldTime(Number((byId('dev-day') as HTMLInputElement).value), Number((byId('dev-period') as HTMLSelectElement).value));
    refresh();
  });
  characterSelect.addEventListener('change', refresh);
  statSelect.addEventListener('change', refresh);
  scoreInput.addEventListener('input', () => { byId('dev-score-readout').textContent = characterSelect.value + ' · ' + statSelect.value + ' = ' + scoreInput.value; });
  byId('dev-set-score').addEventListener('click', () => {
    api.setRelationship(characterSelect.value as CharacterKey, statSelect.value as keyof RelationshipStats, clampDevScore(Number(scoreInput.value)));
    refresh();
  });
  byId('dev-add-flag').addEventListener('click', () => {
    api.setFlag(flagInput.value, true);
    refresh();
  });
  byId('dev-remove-flag').addEventListener('click', () => {
    api.setFlag(flagInput.value, false);
    refresh();
  });
  window.addEventListener('keydown', event => {
    if (event.key !== 'F2' || event.repeat || active) return;
    event.preventDefault();
    if (!api.enterSandbox()) return;
    active = true;
    panel.hidden = false;
    refresh();
  });
}
