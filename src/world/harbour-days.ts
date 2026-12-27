export type HarbourUpgrade = 'seating' | 'espresso' | 'ambience';
export type HarbourReport = { day:number; visitors:number; served:number; revenue:number; expenses:number; profit:number; reputationChange:number; note:string };
export type HarbourForecast = { day:number; visitors:number; stockNeeded:number; stockGap:number; price:number; promotion:boolean };
export type HarbourState = {
  day:number; cash:number; stock:number; price:number; reputation:number;
  upgrades:HarbourUpgrade[]; lastReport:HarbourReport|null; reports:HarbourReport[]; marketing:boolean;
};
export const HARBOUR_UPGRADES: {id:HarbourUpgrade;name:string;cost:number;description:string}[] = [
  {id:'seating',name:'Extra outdoor seating',cost:350,description:'Adds room for more guests each day.'},
  {id:'espresso',name:'Espresso machine',cost:500,description:'Raises the quality of every cup and attracts coffee fans.'},
  {id:'ambience',name:'Coastal ambience',cost:250,description:'A little shade, plants and warm lighting improve guest satisfaction.'}
];
export function createHarbourState():HarbourState{return {day:1,cash:650,stock:18,price:55,reputation:50,upgrades:[],lastReport:null,reports:[],marketing:false};}
function normaliseReport(value:unknown):HarbourReport|null {
  if(!value||typeof value!=='object')return null;
  const row=value as Record<string,unknown>;
  const integer=(v:unknown)=>typeof v==='number'&&Number.isSafeInteger(v);
  if(!integer(row.day)||!integer(row.visitors)||!integer(row.served)||!integer(row.revenue)||!integer(row.expenses)||!integer(row.profit)||!integer(row.reputationChange)||typeof row.note!=='string')return null;
  return {day:Math.max(1,Math.min(9999,row.day as number)),visitors:Math.max(0,Math.min(999,row.visitors as number)),served:Math.max(0,Math.min(999,row.served as number)),revenue:Math.max(-999999,Math.min(999999,row.revenue as number)),expenses:Math.max(0,Math.min(999999,row.expenses as number)),profit:Math.max(-999999,Math.min(999999,row.profit as number)),reputationChange:Math.max(-100,Math.min(100,row.reputationChange as number)),note:row.note.slice(0,180)};
}
export function normaliseHarbourState(value:unknown):HarbourState{
  if(!value||typeof value!=='object')return createHarbourState();
  const raw=value as Partial<HarbourState>;
  const number=(v:unknown,fallback:number,min:number,max:number)=>typeof v==='number'&&Number.isFinite(v)?Math.max(min,Math.min(max,Math.round(v))):fallback;
  const validUpgrades:HarbourUpgrade[]=['seating','espresso','ambience'];
  const upgrades=Array.isArray(raw.upgrades)?raw.upgrades.filter((v):v is HarbourUpgrade=>validUpgrades.includes(v as HarbourUpgrade)):[];
  const reports=Array.isArray(raw.reports)?raw.reports.map(normaliseReport).filter((r):r is HarbourReport=>r!==null).slice(-7):[];
  const lastReport=normaliseReport(raw.lastReport)??reports.at(-1)??null;
  const history=reports.length?reports:(lastReport?[lastReport]:[]);
  return {day:number(raw.day,1,1,9999),cash:number(raw.cash,650,-99999,999999),stock:number(raw.stock,18,0,200),price:number(raw.price,55,35,100),reputation:number(raw.reputation,50,0,100),upgrades:[...new Set(upgrades)],lastReport,reports:history,marketing:raw.marketing===true};
}
export function restockHarbour(state:HarbourState,quantity:10|20):HarbourState{
  const cost=quantity===10?80:150;
  if(state.cash<cost||state.stock+quantity>200)return state;
  return {...state,cash:state.cash-cost,stock:state.stock+quantity};
}
export function buyHarbourUpgrade(state:HarbourState,id:HarbourUpgrade):HarbourState{
  const item=HARBOUR_UPGRADES.find(upgrade=>upgrade.id===id);
  if(!item||state.upgrades.includes(id)||state.cash<item.cost)return state;
  return {...state,cash:state.cash-item.cost,upgrades:[...state.upgrades,id],reputation:Math.min(100,state.reputation+(id==='ambience'?7:id==='espresso'?4:2))};
}
export function setHarbourPrice(state:HarbourState,price:number):HarbourState{
  if(!Number.isFinite(price))return state;
  return {...state,price:Math.max(35,Math.min(100,Math.round(price/5)*5))};
}
export function getHarbourForecast(state:HarbourState):HarbourForecast{
  const seed=(state.day*9301+49297+state.reputation*17+state.cash%997)>>>0;
  const random=(()=>{let x=seed||1;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};})();
  const base=7+Math.floor(random()*6);
  const seating=state.upgrades.includes('seating')?4:0;
  const machine=state.upgrades.includes('espresso')?2:0;
  const promotion=state.marketing;
  const marketing=promotion?3:0;
  const pricePenalty=Math.max(0,Math.floor((state.price-55)/12));
  const visitors=Math.max(2,base+Math.floor(state.reputation/25)+seating+machine+marketing-pricePenalty);
  return {day:state.day,visitors,stockNeeded:visitors,stockGap:Math.max(0,visitors-state.stock),price:state.price,promotion};
}
export function openHarbourDay(state:HarbourState):HarbourState{
  const forecast=getHarbourForecast(state);
  const visitors=forecast.visitors;
  const served=Math.min(visitors,state.stock);
  const revenue=served*state.price;
  const ingredientCost=served*(state.upgrades.includes('espresso')?19:15);
  const fixedCost=65+(state.upgrades.includes('seating')?12:0);
  const marketingCost=state.marketing?90:0;
  const expenses=ingredientCost+fixedCost+marketingCost;
  const profit=revenue-expenses;
  const serviceRate=visitors?served/visitors:1;
  const qualityBonus=state.upgrades.includes('espresso')?0.08:0;
  const ambienceBonus=state.upgrades.includes('ambience')?0.08:0;
  const pricePenaltyRate=Math.max(0,(state.price-65)/100);
  const reputationChange=Math.round((serviceRate-.78)*10+qualityBonus*10+ambienceBonus*10-pricePenaltyRate*4);
  const reputation=Math.max(0,Math.min(100,state.reputation+reputationChange));
  const note=served<visitors?'A few guests left when the counter ran out of stock.':profit>=250?'A lively, profitable day by the sea.':profit>=0?'A steady day. Small improvements could bring more guests.':'A quiet day with costs higher than sales.';
  const report:HarbourReport={day:state.day,visitors,served,revenue,expenses,profit,reputationChange,note};
  return {...state,day:state.day+1,cash:state.cash+profit,stock:state.stock-served,reputation,lastReport:report,reports:[...state.reports,report].slice(-7),marketing:false};
}
