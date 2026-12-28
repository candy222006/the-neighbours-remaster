import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function transpile(source){return ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;}
const toUrl=source=>'data:text/javascript;base64,'+Buffer.from(source).toString('base64');

test('cooking choices appear only when the required pantry ingredients are owned',async()=>{
 const source=await readFile(new URL('../src/world/kitchen-cooking.ts',import.meta.url),'utf8');
 const interactions=await readFile(new URL('../src/world/interactions.ts',import.meta.url),'utf8');
 const module=await import(toUrl((await transpile(source)).replace("from './interactions'","from '"+toUrl(await transpile(interactions))+"'")));
 assert.deepEqual(module.getAvailableCookingChoiceFlags({}),[]);
 assert.deepEqual(module.getAvailableCookingChoiceFlags({eggs:1,bread:1}),['personal-cooking-omelette']);
 assert.deepEqual(module.getAvailableCookingChoiceFlags({rava:1,'market-curry-leaves':1,'market-green-chillies':1}),['personal-cooking-upma']);
 assert.deepEqual(module.getAvailableCookingChoiceFlags({'market-spinach':1,'market-tomatoes':1}),['personal-cooking-improvised']);
 assert.deepEqual(module.getAvailableCookingChoiceFlags({eggs:1,bread:1,rava:1,'market-curry-leaves':1,'market-green-chillies':1,'market-spinach':1,'market-tomatoes':1}),[
  'personal-cooking-omelette','personal-cooking-upma','personal-cooking-improvised'
 ]);
});

test('meal confirmation atomically consumes ingredients without charging the wallet again',async()=>{
 const source=await readFile(new URL('../src/world/kitchen-cooking.ts',import.meta.url),'utf8');
 const interactions=await readFile(new URL('../src/world/interactions.ts',import.meta.url),'utf8');
 const module=await import(toUrl((await transpile(source)).replace("from './interactions'","from '"+toUrl(await transpile(interactions))+"'")));
 const economy={wallet:350,inventory:{eggs:1,bread:2,soap:1},transactions:[{id:'purchase-1',kind:'purchase',amount:-45,description:'Eggs',itemId:'eggs',quantity:1,balanceAfter:350}]};
 const result=module.prepareCookingChoice(economy,'personal-cooking-omelette');
 assert.equal(result.ok,true);
 assert.deepEqual(result.economy.inventory,{bread:1,soap:1});
 assert.equal(result.economy.wallet,350);
 assert.deepEqual(result.economy.transactions,economy.transactions);
 assert.deepEqual(economy.inventory,{eggs:1,bread:2,soap:1});
});

test('missing ingredients and unknown choices leave economy untouched',async()=>{
 const source=await readFile(new URL('../src/world/kitchen-cooking.ts',import.meta.url),'utf8');
 const interactions=await readFile(new URL('../src/world/interactions.ts',import.meta.url),'utf8');
 const module=await import(toUrl((await transpile(source)).replace("from './interactions'","from '"+toUrl(await transpile(interactions))+"'")));
 const economy={wallet:500,inventory:{eggs:1},transactions:[]};
 const missing=module.prepareCookingChoice(economy,'personal-cooking-omelette');
 assert.equal(missing.ok,false);
 assert.equal(missing.reason,'insufficient-ingredients');
 assert.deepEqual(missing.economy,economy);
 const unknown=module.prepareCookingChoice(economy,'not-a-meal');
 assert.equal(unknown.ok,false);
 assert.equal(unknown.reason,'unknown-choice');
 assert.deepEqual(unknown.economy,economy);
});

test('Ravi Stores pantry items are registered for purchase, stock and save normalization',async()=>{
 const economySource=await readFile(new URL('../src/story/economy.ts',import.meta.url),'utf8');
 const economyJs=await transpile(economySource);
 const economy=await import(toUrl(economyJs.replace("from '../world/interactions'","from '"+toUrl(await transpile(await readFile(new URL('../src/world/interactions.ts',import.meta.url),'utf8')))+"'").replace("from '../world/market'","from '"+toUrl(await transpile(await readFile(new URL('../src/world/market.ts',import.meta.url),'utf8')))+"'").replace("from '../world/pharmacy'","from '"+toUrl(await transpile(await readFile(new URL('../src/world/pharmacy.ts',import.meta.url),'utf8')))+"'")));
 for(const id of ['eggs','bread','rava']) assert.ok(economy.raviStoreItems.some(item=>item.id===id&&item.category==='grocery'));
 const bought=economy.purchaseStoreItem(economy.createEconomyState(200),'eggs');
 assert.equal(bought.ok,true);
 assert.equal(bought.state.inventory.eggs,1);
 assert.equal(economy.normalizeEconomyState(JSON.parse(JSON.stringify(bought.state))).inventory.eggs,1);
 const stockSource=await readFile(new URL('../src/world/ravi-store-stock.ts',import.meta.url),'utf8');
 const stock=await import(toUrl(await transpile(stockSource)));
 for(const id of ['eggs','bread','rava']) assert.ok(stock.RAVI_STORE_STOCK_ITEM_IDS.includes(id));
});

test('the cooking activity filters unavailable meals, closes cleanly with an empty pantry and commits ingredients only on continue',async()=>{
 const main=await readFile(new URL('../src/main.ts',import.meta.url),'utf8');
 assert.match(main,/event\.choices\.filter\(choice => getAvailableCookingChoiceFlags\(state\.economy\.inventory\)\.includes\(choice\.flag\)\)/);
 assert.match(main,/event\.id === 'cook-something' && availableChoices\.length === 0/);
 assert.match(main,/prepareCookingChoice\(state\.economy, choice\.flag\)/);
 assert.match(main,/state\.economy = cooked\.economy/);
 assert.match(main,/advanceWorldTimeWithinNeighbourHomeVisit\(\)/);
 const personal=await readFile(new URL('../src/world/personal-activities.ts',import.meta.url),'utf8');
 assert.match(personal,/personal-cooking-omelette/);
 assert.match(personal,/personal-cooking-upma/);
 assert.match(personal,/personal-cooking-improvised/);
 assert.match(main,/data-store-action="eggs"/);
 assert.match(main,/data-store-action="bread"/);
 assert.match(main,/data-store-action="rava"/);
 const emptyStart=main.indexOf("if (event.id === 'cook-something' && availableChoices.length === 0)");
 const emptyEnd=main.indexOf("$('#personal-activity-modal').hidden = false;",emptyStart);
 const emptyState=main.slice(emptyStart,emptyEnd);
 assert.match(emptyState,/BACK TO THE DAY/);
 assert.doesNotMatch(emptyState,/advanceWorldTimeWithinNeighbourHomeVisit/);
 const continueStart=main.indexOf("continueButton.addEventListener('click'",main.indexOf("function openPersonalActivity"));
 const continueEnd=main.indexOf("choices.append(continueButton)",continueStart);
 assert.ok(main.indexOf("prepareCookingChoice(state.economy, choice.flag)",continueStart)>continueStart);
 assert.ok(main.indexOf("prepareCookingChoice(state.economy, choice.flag)",continueStart)<continueEnd);
});
