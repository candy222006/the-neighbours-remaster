import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/outdoor-weather.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const outdoor = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('rain changes outdoor descriptions and applies the existing rain scene effect', () => {
  for (const location of ['lane', 'green-path', 'square', 'lake', 'market', 'boathouse']) {
    assert.equal(outdoor.getOutdoorWeatherEffect(location, 'rain'), 'effect-rain');
    assert.ok(outdoor.getOutdoorWeatherDetail(location, 'rain'));
    assert.ok(outdoor.getOutdoorWeatherDetail(location, 'showers'));
    assert.ok(outdoor.getOutdoorWeatherDetail(location, 'drizzle'));
  }
});

test('clear skies use the existing breeze effect while indoor places remain weather-protected', () => {
  assert.equal(outdoor.getOutdoorWeatherEffect('green-path', 'clear'), 'effect-breeze');
  assert.equal(outdoor.getOutdoorWeatherEffect('lake', 'partly-cloudy'), 'effect-breeze');
  assert.equal(outdoor.getOutdoorWeatherEffect('home', 'rain'), 'effect-none');
  assert.equal(outdoor.getOutdoorWeatherEffect('cafe', 'clear'), 'effect-none');
  assert.equal(outdoor.getOutdoorWeatherDetail('home', 'rain'), null);
  assert.equal(outdoor.getOutdoorWeatherDetail('cafe', 'showers'), null);
});

test('lane art follows the day period and lakeside destinations use the outdoor fallback', () => {
  assert.equal(outdoor.getOutdoorPlaceBackground('lane', ['morning-lane', 'afternoon-lane'], 'MORNING'), 'morning-lane');
  assert.equal(outdoor.getOutdoorPlaceBackground('lane', ['morning-lane', 'afternoon-lane'], 'EVENING'), 'afternoon-lane');
  assert.equal(outdoor.getOutdoorPlaceBackground('lake', [], 'AFTERNOON'), 'green-path');
  assert.equal(outdoor.getOutdoorPlaceBackground('boathouse', [], 'MORNING'), 'green-path');
  assert.equal(outdoor.getOutdoorPlaceBackground('cafe', ['cafe'], 'NIGHT'), 'cafe');
});

test('daily life composes weather detail and scene effects from the same current weather profile', () => {
  assert.match(main, /const weather = getWeatherForDate\(currentDate\)/);
  assert.match(main, /getOutdoorWeatherDetail\(place\.id, weather\.condition\)/);
  assert.match(main, /getOutdoorWeatherEffect\(place\.id, weather\.condition\)/);
  assert.match(main, /getOutdoorPlaceBackground\(place\.id, place\.backgrounds, period\)/);
});
