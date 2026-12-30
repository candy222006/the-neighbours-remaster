import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('Harbour Days calculates its forecast from the current simulation state', () => {
  const start = main.indexOf('function renderComputerHarbour');
  const end = main.indexOf('\nfunction ', start + 10);
  const renderer = main.slice(start, end);
  assert.match(renderer, /const updateForecast = \(\): void => \{\s*const forecast = getHarbourForecast\(sim\);/);
  assert.match(renderer, /updateForecast\(\);\s*forecastPanel\.append\(forecastTitle, forecastText, forecastHint\)/);
  assert.match(renderer, /forecastText\.textContent = forecast\.visitors[\s\S]*?forecast\.stockGap/);
  assert.match(renderer, /forecastHint\.textContent = forecast\.promotion/);
});

test('Harbour Days refreshes forecast during slider input without rebuilding the game UI', () => {
  const start = main.indexOf('function renderComputerHarbour');
  const end = main.indexOf('\nfunction ', start + 10);
  const renderer = main.slice(start, end);
  const sliderStart = renderer.indexOf("slider.addEventListener('input'");
  const sliderEnd = renderer.indexOf('priceRow.append', sliderStart);
  const sliderHandler = renderer.slice(sliderStart, sliderEnd);
  assert.ok(sliderStart >= 0 && sliderEnd > sliderStart);
  assert.match(sliderHandler, /sim = setHarbourPrice\(sim, Number\(slider\.value\)\)/);
  assert.match(sliderHandler, /updateForecast\(\)/);
  assert.match(sliderHandler, /persist\(\)/);
  assert.doesNotMatch(sliderHandler, /render\(\)/);
});

test('Harbour Days keeps the computer renderer as its default surface', () => {
  assert.match(main, /function renderComputerHarbour\(container: HTMLElement, surface: 'computer' \| 'phone' = 'computer'\)/);
  assert.match(main, /else if \(activeComputerApp === 'harbour'\) renderComputerHarbour\(content\)/);
});
