import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
async function transpile(source){return ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;}
const toUrl=source=>'data:text/javascript;base64,'+Buffer.from(source).toString('base64');
const load=async path=>{
 let javascript=await transpile(await readFile(new URL(path,import.meta.url),'utf8'));
 if(path.endsWith('daily-loop.ts')){
  const placesSource=await readFile(new URL('../src/world/places.ts',import.meta.url),'utf8');
  const placesUrl=toUrl(await transpile(placesSource));
  javascript=javascript.replaceAll("'./places'",JSON.stringify(placesUrl));
  javascript=javascript.replaceAll('"./places"',JSON.stringify(placesUrl));
 }
 return import(toUrl(javascript));
};

test('Greenway Mall offers distinct activities on their intended dayparts',async()=>{
 const daily=await load('../src/world/daily-loop.ts'), flags=['visited-mall'];
 const ids=period=>daily.activitiesAt('mall',period,flags).map(item=>item.id);
 assert.deepEqual(ids('MORNING'),['mall-matinee','mall-atrium-browse','mall-bookshop-browse','mall-photo-booth','mall-craft-workshop']);
 assert.deepEqual(ids('AFTERNOON'),['mall-matinee','mall-arcade-session','mall-atrium-browse','mall-bookshop-browse','mall-rooftop-garden','mall-photo-booth','mall-craft-workshop','mall-mini-bowling']);
 assert.deepEqual(ids('EVENING'),['mall-arcade-session','mall-atrium-browse','mall-rooftop-garden','mall-photo-booth','mall-mini-bowling']);
 assert.deepEqual(ids('NIGHT'),[]);
 assert.equal(daily.isPublicPlaceOpen('mall','MORNING'),true);
 assert.equal(daily.isPublicPlaceOpen('mall','EVENING'),true);
 assert.equal(daily.isPublicPlaceOpen('mall','NIGHT'),false);
});

test('first discovery consumes one period and the location survives save normalization',async()=>{
 const daily=await load('../src/world/daily-loop.ts');
 const result=daily.performDailyActivity({dayIndex:7,week:2,periodIndex:0,locationId:'home',started:true},'visit-mall',[]);
 assert.ok(result); assert.equal(result.state.periodIndex,1);
 assert.equal(result.activity.locationId,'home');
 assert.equal(daily.normalizeWorldState({...result.state,locationId:'mall'}).locationId,'mall');
});

test('paid experiences charge atomically through the shared economy ledger',async()=>{
 const econText=await readFile(new URL('../src/story/economy.ts',import.meta.url),'utf8');
 const interaction=await readFile(new URL('../src/world/interactions.ts',import.meta.url),'utf8');
 const market=await readFile(new URL('../src/world/market.ts',import.meta.url),'utf8');
 const pharmacy=await readFile(new URL('../src/world/pharmacy.ts',import.meta.url),'utf8');
 const linked=econText.replace("from '../world/interactions'","from '"+toUrl(await transpile(interaction))+"'").replace("from '../world/market'","from '"+toUrl(await transpile(market))+"'").replace("from '../world/pharmacy'","from '"+toUrl(await transpile(pharmacy))+"'");
 const economy=await import(toUrl(await transpile(linked)));
 const mallText=await readFile(new URL('../src/world/mall.ts',import.meta.url),'utf8');
 const mall=await import(toUrl(await transpile(mallText.replace("from '../story/economy'","from '"+toUrl(await transpile(linked))+"'"))));
 const start=economy.createEconomyState(500), purchase=mall.purchaseMallExperience(start,'matinee');
 assert.equal(purchase.ok,true); assert.equal(purchase.economy.wallet,350);
 assert.equal(purchase.economy.transactions[0].amount,-150);
 assert.deepEqual(economy.normalizeEconomyState(JSON.parse(JSON.stringify(purchase.economy))).transactions,purchase.economy.transactions);
 const denied=mall.purchaseMallExperience(economy.createEconomyState(20),'mini-bowling');
 assert.equal(denied.ok,false); assert.equal(denied.reason,'insufficient-funds');
});

test('map and daily-life integration preserve discovery, visit tracking and panel routing',async()=>{
 const main=await readFile(new URL('../src/main.ts',import.meta.url),'utf8');
 assert.match(main,/result\.activity\.id === 'visit-mall'.*visited-mall/);
 assert.match(main,/recordPublicPlaceMapEntry\('mall'\)/);
 assert.match(main,/isPublicPlaceOpen\('mall', currentWorldPeriod\(state\.world\)\)/);
 assert.match(main,/purchaseMallExperience\(state\.economy, mallExperience\.id\)/);
 assert.match(main,/recordPublicPlaceActivityVisit\(result\.activity\.id\)/);
 assert.match(main,/mall-modal/);
 const visits=await load('../src/world/public-place-visits.ts');
 const first=visits.recordPublicPlaceVisit('mall',4,0,[]);
 const again=visits.recordPublicPlaceVisit('mall',4,0,first.flags);
 assert.equal(first.visitCount,1); assert.equal(again.visitCount,1);
});
