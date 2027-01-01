export type GameIconName =
  | 'map' | 'phone' | 'menu' | 'continue' | 'save' | 'slots'
  | 'sunrise' | 'house' | 'calendar' | 'journal' | 'bag'
  | 'history' | 'people' | 'settings' | 'return';

const artwork: Record<GameIconName, string> = {
  map: '<path d="M3.5 8.1 10 5.2l6 2.6 6.5-2.9v15l-6.5 2.8-6-2.6-6.5 2.8z"/><path d="M10 5.2v14.9m6-12.3v14.9"/><path class="accent" d="M6.2 15.7c2.1-2.7 4.2-1.1 5.9-3.7 1.4-2.1 3.4-2.5 5.6-4.5"/><path class="accent" d="M17.7 5.7c1.8 0 3.1 1.3 3.1 3.1 0 2.3-3.1 5.1-3.1 5.1s-3.1-2.8-3.1-5.1c0-1.8 1.3-3.1 3.1-3.1z"/><circle cx="17.7" cy="8.8" r=".8" class="accent-fill"/>',
  phone: '<rect x="7.2" y="2.8" width="12.8" height="26.4" rx="2.8"/><path d="M11.2 6h4.8M11.2 25.8h4.8"/><path class="accent" d="M9.8 10.1h7.6v11.2H9.8z"/><path class="accent" d="M12.2 12.7h2.8m-2.8 2.8h4.1m-4.1 2.8h3.2"/>',
  menu: '<path d="M8 8.1h15M8 16h15M8 23.9h15"/><path class="accent" d="M3.2 8.1c1.8-2.4 3.6-2.4 5.4 0-1.8 2.4-3.6 2.4-5.4 0zm0 7.9c1.8-2.4 3.6-2.4 5.4 0-1.8 2.4-3.6 2.4-5.4 0zm0 7.9c1.8-2.4 3.6-2.4 5.4 0-1.8 2.4-3.6 2.4-5.4 0z"/>',
  continue: '<path d="M7 27V8.5L16 3l9 5.5V27z"/><path d="M12 27V12h8v15"/><path class="accent" d="M3 18h8m-3-3 3 3-3 3"/>',
  save: '<path d="M5 4.5h16l4 4V27H5z"/><path d="M9 4.5v7h10v-7M9 27v-9h12v9"/><path class="accent" d="M16 18v6m-2.5-2.5L16 24l2.5-2.5"/>',
  slots: '<rect x="5" y="7" width="17" height="20" rx="1.5"/><path d="M9 4h14l3 3v17"/><path class="accent" d="M9 12h9m-9 4h9m-9 4h5"/>',
  sunrise: '<path d="M3 24.5h26M6 24.5a10 10 0 0 1 20 0"/><path d="M16 3v4m-9 1.5 2.8 2.8m12.4-2.8-2.8 2.8M3 16h4m18 0h4"/><path class="accent" d="M8 21.5c2.3-1.2 3.5-1.2 5.7 0 2.2 1.2 3.8 1.2 6 0 1.6-.9 2.8-1 4.3-.4"/>',
  house: '<path d="m3 14 13-10 13 10M6.5 12v15h19V12M13 27v-9h6v9"/><path class="accent" d="M9 14h2m10 0h2M4.5 27h23"/>',
  calendar: '<rect x="4" y="6.5" width="24" height="21" rx="2"/><path d="M9 3.5v6m14-6v6M4 12h24"/><path class="accent" d="M10 17h3m6 0h3m-12 5h3m6 0h3"/><path class="accent" d="M23 4.2c1.9-.8 3.2-.1 3.4 1.5-1.7.7-3 .1-3.4-1.5z"/>',
  journal: '<path d="M4 6.5c4-1.5 8-.8 12 2.1 4-2.9 8-3.6 12-2.1v19c-4-1.5-8-.8-12 2.1-4-2.9-8-3.6-12-2.1z"/><path d="M16 8.6v19"/><path class="accent" d="M7.5 12.2c2-.5 4-.1 5.8 1.1m-5.8 3c2-.5 4-.1 5.8 1.1m7.2-4.1c1.8-1.2 3.8-1.6 5.8-1.1m-5.8 4.1c1.8-1.2 3.8-1.6 5.8-1.1"/>',
  bag: '<path d="M6 11h20l-1.6 16H7.6z"/><path d="M11 11V8a5 5 0 0 1 10 0v3"/><path class="accent" d="M16 16c-2.8 0-4.1 2.7-2.1 4.1 1.2.9 2.1 1.9 2.1 1.9s.9-1 2.1-1.9c2-1.4.7-4.1-2.1-4.1z"/>',
  history: '<path d="M5.5 12A11 11 0 1 1 5 19"/><path d="M3.5 5.5v7h7"/><path d="M16 9v7l4 2"/><path class="accent" d="M8.5 4.5c2-1.6 4.4-2.5 7-2.5"/>',
  people: '<circle cx="12" cy="10" r="4"/><path d="M4 27v-2.2a8 8 0 0 1 16 0V27z"/><circle class="accent" cx="23" cy="11" r="3"/><path class="accent" d="M22 18a6 6 0 0 1 6 6v3h-5"/>',
  settings: '<path d="M4 8h24M4 16h24M4 24h24"/><path class="accent-fill" d="M10 4.5 13.5 8 10 11.5 6.5 8z"/><path class="accent-fill" d="M22 12.5 25.5 16 22 19.5 18.5 16z"/><path class="accent-fill" d="M14 20.5 17.5 24 14 27.5 10.5 24z"/>',
  return: '<path d="M5 28V9l11-6 11 6v19H5z"/><path d="M15 28V12h8v16"/><path class="accent" d="M3 18h10m-4-4 4 4-4 4"/>'
};

export function gameIcon(name: GameIconName): string {
  return '<svg class="game-icon" data-game-icon="' + name + '" viewBox="0 0 32 32" role="presentation" aria-hidden="true" focusable="false">' + artwork[name] + '</svg>';
}
