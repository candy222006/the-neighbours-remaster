import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModuleGraph(path, cache = new Map()) {
  async function compile(moduleUrl) {
    if (cache.has(moduleUrl.href)) return cache.get(moduleUrl.href);
    const pending = (async () => {
      const source = await readFile(moduleUrl, 'utf8');
      let javascript = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
      }).outputText;
      const imports = [...javascript.matchAll(/from\s+(['"])(\.[^'"]+)\1/g)];
      for (const match of imports) {
        const childUrl = new URL(match[2].endsWith('.ts') ? match[2] : match[2] + '.ts', moduleUrl);
        const childDataUrl = await compile(childUrl);
        javascript = javascript.replace(match[0], 'from ' + JSON.stringify(childDataUrl));
      }
      return 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
    })();
    cache.set(moduleUrl.href, pending);
    return pending;
  }
  return import(await compile(new URL('../' + path, import.meta.url)));
}

test('the grandparents household has exactly one authored dog and one authored cat', async () => {
  const registry = await loadModuleGraph('src/world/pets/registry.ts');
  assert.deepEqual(registry.HOUSEHOLD_PETS.map(pet => [pet.id, pet.name, pet.species]), [
    ['bhoora', 'Bhoora', 'dog'],
    ['malli', 'Malli', 'cat']
  ]);
  assert.ok(registry.HOUSEHOLD_PETS.every(pet => pet.homeId === 'grandparents-home'));
  assert.equal(registry.getHouseholdPet('unknown-pet'), null);
  assert.ok(registry.HOUSEHOLD_PETS.every(pet => pet.appearance.length > 40 && pet.temperament.length > 40));
});

test('pet routines place the dog and cat in believable rooms across all four periods', async () => {
  const pets = await loadModuleGraph('src/world/pets/behavior.ts');
  const ids = (day, period, room) => pets.resolvePetsInRoom(day, period, room).map(item => item.pet.id);
  assert.deepEqual(ids('MONDAY', 'MORNING', 'living-room'), ['bhoora']);
  assert.deepEqual(ids('MONDAY', 'MORNING', 'kitchen'), ['malli']);
  assert.deepEqual(ids('MONDAY', 'AFTERNOON', 'veranda'), ['bhoora']);
  assert.deepEqual(ids('MONDAY', 'AFTERNOON', 'living-room'), ['malli']);
  assert.deepEqual(ids('MONDAY', 'EVENING', 'veranda'), ['bhoora', 'malli']);
  assert.deepEqual(ids('MONDAY', 'NIGHT', 'living-room'), ['bhoora', 'malli']);
  assert.deepEqual(ids('MONDAY', 'MORNING', 'bedroom'), []);
  assert.deepEqual(ids('MONDAY', 'MORNING', 'entrance'), []);
  assert.deepEqual(ids('MONDAY', 'MORNING', 'dining-room'), []);
  assert.deepEqual(ids('MONDAY', 'MORNING', 'garden'), []);
});

test('pet presence is deterministic and available throughout the week', async () => {
  const pets = await loadModuleGraph('src/world/pets/behavior.ts');
  for (const day of ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']) {
    for (const period of ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT']) {
      const first = pets.resolvePetsInRoom(day, period, 'living-room');
      const second = pets.resolvePetsInRoom(day, period, 'living-room');
      assert.deepEqual(second, first, day + ' ' + period + ' must not reroll');
      const all = ['living-room', 'kitchen', 'veranda', 'bedroom', 'entrance', 'dining-room', 'garden']
        .flatMap(room => pets.resolvePetsInRoom(day, period, room));
      assert.ok(all.length > 0, day + ' ' + period + ' should have at least one pet at home');
      assert.equal(new Set(all.map(item => item.pet.id)).size, all.length, 'a pet cannot appear in two rooms at once');
    }
  }
});

test('pet interactions are optional authored responses and do not depend on player progression', async () => {
  const pets = await loadModuleGraph('src/world/pets/behavior.ts');
  assert.match(pets.resolvePetInteraction('bhoora', 'greet').response, /tail/i);
  assert.match(pets.resolvePetInteraction('malli', 'offer-hand').response, /sniff|investigate/i);
  assert.equal(pets.resolvePetInteraction('bhoora', 'offer-hand'), null);
  assert.equal(pets.resolvePetInteraction('malli', 'gentle-pat'), null);
});

test('grandparents home explorer renders pet markers and keeps pet interactions out of save/relationship systems', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="home-room-pets"/);
  assert.match(main, /resolvePetsInRoom\(day, period, room\.id\)/);
  assert.match(main, /resolvePetInteraction\(selectedPet\.pet\.id, interaction\.id\)/);
  assert.doesNotMatch(main, /pet-relationship|pet-affection|pet-care-meter/);
});
