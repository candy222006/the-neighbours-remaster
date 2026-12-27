export type BattleInput = { moveX: number; moveY: number; aimX: number; aimY: number; fire: boolean };
export type BattleUnit = { id: number; x: number; y: number; hp: number; alive: boolean; angle: number; cooldown: number; bot: boolean; kills: number };
export type BattleBullet = { x: number; y: number; vx: number; vy: number; owner: number; life: number; damage: number };
export type BattleLoot = { id: number; x: number; y: number; kind: 'ammo' | 'medkit' | 'rifle' | 'armour'; amount: number };
export type BattleState = {
  player: BattleUnit; bots: BattleUnit[]; bullets: BattleBullet[]; loot: BattleLoot[];
  elapsed: number; zoneRadius: number; zoneX: number; zoneY: number;
  ammo: number; reserve: number; weapon: 'pistol' | 'rifle'; armour: number;
  kills: number; seed: number; ended: boolean; result: 'playing' | 'victory' | 'eliminated';
  fireCooldown: number; reloadTimer: number; message: string; messageTimer: number;
};
const WORLD_W = 1800, WORLD_H = 1200;
function random(seed: number): number { let x = seed | 0; x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; }
function distance(a: {x:number;y:number}, b: {x:number;y:number}): number { return Math.hypot(a.x-b.x,a.y-b.y); }
function clamp(v:number,min:number,max:number):number{return Math.max(min,Math.min(max,v));}
export function createBattleState(seed = 42): BattleState {
  const player: BattleUnit = { id: 0, x: 900, y: 600, hp: 100, alive: true, angle: 0, cooldown: 0, bot: false, kills: 0 };
  const bots: BattleUnit[] = [];
  for(let i=0;i<11;i++){
    const a = i*Math.PI*2/11, radius=330+(i%3)*85;
    bots.push({id:i+1,x:clamp(900+Math.cos(a)*radius,80,WORLD_W-80),y:clamp(600+Math.sin(a)*radius,80,WORLD_H-80),hp:100,alive:true,angle:a+Math.PI,cooldown:0.4+(i%4)*0.2,bot:true,kills:0});
  }
  const loot: BattleLoot[]=[];
  let id=0;
  for(let i=0;i<23;i++){
    const r=random(seed+i*97), x=90+random(seed+i*131)*1620, y=80+random(seed+i*173)*1040;
    const kind:BattleLoot['kind']=r<.36?'ammo':r<.61?'medkit':r<.84?'rifle':'armour';
    loot.push({id:id++,x,y,kind,amount:kind==='ammo'?24:kind==='medkit'?35:kind==='armour'?35:1});
  }
  return {player,bots,bullets:[],loot,elapsed:0,zoneRadius:790,zoneX:900,zoneY:600,ammo:12,reserve:48,weapon:'pistol',armour:0,kills:0,seed,ended:false,result:'playing',fireCooldown:0,reloadTimer:0,message:'DROP IN. STAY INSIDE THE SAFE ZONE.',messageTimer:3};
}
export function battleAliveCount(state:BattleState):number{return (state.player.alive?1:0)+state.bots.filter(bot=>bot.alive).length;}
export type BattleRadarContact = { kind:'player'|'opponent'|'loot'; x:number; y:number; lootKind?:BattleLoot['kind'] };
export type BattleRadar = { contacts:BattleRadarContact[]; zone:{x:number;y:number;radiusX:number;radiusY:number} };
/** Compact full-arena tactical data; coordinates are normalized to the arena bounds. */
export function getBattleRadar(state:BattleState):BattleRadar{
  const point=(x:number,y:number)=>({x:clamp(x/WORLD_W,0,1),y:clamp(y/WORLD_H,0,1)});
  const contacts:BattleRadarContact[]=[];
  if(state.player.alive){const p=point(state.player.x,state.player.y);contacts.push({kind:'player',...p});}
  for(const bot of state.bots){if(!bot.alive)continue;const p=point(bot.x,bot.y);contacts.push({kind:'opponent',...p});}
  for(const item of state.loot){const p=point(item.x,item.y);contacts.push({kind:'loot',...p,lootKind:item.kind});}
  const zone=point(state.zoneX,state.zoneY);
  return {contacts,zone:{...zone,radiusX:state.zoneRadius/WORLD_W,radiusY:state.zoneRadius/WORLD_H}};
}

export function reloadBattleWeapon(state:BattleState):BattleState{
  if(state.ended||state.reloadTimer>0||state.reserve<=0)return state;
  const capacity=state.weapon==='rifle'?30:12, needed=capacity-state.ammo;
  if(needed<=0)return state;
  state.reloadTimer=state.weapon==='rifle'?1.25:.95;
  state.message='RELOADING';state.messageTimer=1;
  return state;
}
export function fireBattleWeapon(state:BattleState, aimX:number, aimY:number):BattleState{
  if(state.ended||!state.player.alive||state.reloadTimer>0||state.fireCooldown>0||state.ammo<=0)return state;
  const p=state.player, angle=Math.atan2(aimY,aimX);
  p.angle=angle;
  const spread=state.weapon==='rifle'?.035:.012;
  const a=angle+(random(state.seed+Math.floor(state.elapsed*1000))-.5)*spread;
  const speed=state.weapon==='rifle'?780:650;
  state.bullets.push({x:p.x+Math.cos(a)*22,y:p.y+Math.sin(a)*22,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,owner:0,life:1.35,damage:state.weapon==='rifle'?23:34});
  state.ammo--;state.fireCooldown=state.weapon==='rifle'?.13:.32;
  return state;
}
function damageUnit(state:BattleState, target:BattleUnit, amount:number, owner:number):void{
  if(!target.alive)return;
  let damage=amount;
  if(target.id===0&&state.armour>0){const absorbed=Math.min(state.armour,damage*.55);state.armour-=absorbed;damage-=absorbed;}
  target.hp=Math.max(0,target.hp-damage);
  if(target.hp<=0){target.alive=false;if(owner===0){state.kills++;state.player.kills++;state.message='OPPONENT ELIMINATED';state.messageTimer=1.7;}else if(target.id===0){state.result='eliminated';state.ended=true;state.message='YOU WERE ELIMINATED';state.messageTimer=4;}}
}
export function stepBattle(state:BattleState,input:BattleInput,deltaSeconds:number):BattleState{
  if(state.ended)return state;
  const dt=clamp(deltaSeconds,0,.05);state.elapsed+=dt;state.fireCooldown=Math.max(0,state.fireCooldown-dt);state.messageTimer=Math.max(0,state.messageTimer-dt);
  if(state.reloadTimer>0){state.reloadTimer=Math.max(0,state.reloadTimer-dt);if(state.reloadTimer===0){const cap=state.weapon==='rifle'?30:12,load=Math.min(cap-state.ammo,state.reserve);state.ammo+=load;state.reserve-=load;state.message='READY';state.messageTimer=.8;}}
  const p=state.player;
  if(!p.alive){state.ended=true;state.result='eliminated';return state;}
  const moveLength=Math.hypot(input.moveX,input.moveY)||1;
  p.x=clamp(p.x+(input.moveX/moveLength)*235*dt,28,WORLD_W-28);
  p.y=clamp(p.y+(input.moveY/moveLength)*235*dt,28,WORLD_H-28);
  if(Math.hypot(input.aimX,input.aimY)>.05)p.angle=Math.atan2(input.aimY,input.aimX);
  if(input.fire)fireBattleWeapon(state,input.aimX||Math.cos(p.angle),input.aimY||Math.sin(p.angle));
  for(const bot of state.bots){
    if(!bot.alive)continue;
    const d=distance(bot,p);
    const nearest=state.bots.filter(other=>other.alive&&other.id!==bot.id).reduce((best,other)=>distance(bot,other)<distance(bot,best)?other:best,p);
    const target=distance(bot,nearest)<d*.8?nearest:p, td=distance(bot,target);
    let dx=target.x-bot.x,dy=target.y-bot.y,mag=Math.hypot(dx,dy)||1;
    const toward=td>210?1:td<125?-.65:0;
    bot.x=clamp(bot.x+(dx/mag)*toward*118*dt+(random(state.seed+bot.id*91+Math.floor(state.elapsed*3))-.5)*24*dt,24,WORLD_W-24);
    bot.y=clamp(bot.y+(dy/mag)*toward*118*dt+(random(state.seed+bot.id*73+Math.floor(state.elapsed*3))-.5)*24*dt,24,WORLD_H-24);
    bot.angle=Math.atan2(dy,dx);bot.cooldown-=dt;
    if(td<520&&bot.cooldown<=0){
      const aim=bot.angle+(random(state.seed+bot.id*313+Math.floor(state.elapsed*13))-.5)*.22;
      state.bullets.push({x:bot.x+Math.cos(aim)*18,y:bot.y+Math.sin(aim)*18,vx:Math.cos(aim)*430,vy:Math.sin(aim)*430,owner:bot.id,life:1.5,damage:8});
      bot.cooldown=1.0+random(state.seed+bot.id*19)*.65;
    }
  }
  const nextBullets:BattleBullet[]=[];
  for(const bullet of state.bullets){
    bullet.x+=bullet.vx*dt;bullet.y+=bullet.vy*dt;bullet.life-=dt;
    if(bullet.life<=0||bullet.x<0||bullet.y<0||bullet.x>WORLD_W||bullet.y>WORLD_H)continue;
    let hit:BattleUnit|undefined;
    const candidates:BattleUnit[]=[p,...state.bots];
    for(const unit of candidates){if(!unit.alive||unit.id===bullet.owner)continue;if(Math.hypot(unit.x-bullet.x,unit.y-bullet.y)<17){hit=unit;break;}}
    if(hit){damageUnit(state,hit,bullet.damage,bullet.owner);if(hit.id!==0&& !hit.alive){const killer=bullet.owner===0?p:state.bots.find(b=>b.id===bullet.owner);if(killer)killer.kills++;}continue;}
    nextBullets.push(bullet);
  }
  state.bullets=nextBullets;
  for(let i=state.loot.length-1;i>=0;i--){
    const item=state.loot[i];if(distance(p,item)>34)continue;
    if(item.kind==='ammo')state.reserve+=item.amount;
    if(item.kind==='medkit')p.hp=Math.min(100,p.hp+item.amount);
    if(item.kind==='rifle'){state.weapon='rifle';state.ammo=Math.max(state.ammo,30);state.reserve+=30;}
    if(item.kind==='armour')state.armour=Math.min(100,state.armour+item.amount);
    state.message=item.kind==='rifle'?'ASSAULT RIFLE EQUIPPED':item.kind==='medkit'?'MEDKIT COLLECTED':item.kind==='armour'?'ARMOUR COLLECTED':'AMMO COLLECTED';state.messageTimer=1.5;
    state.loot.splice(i,1);
  }
  const shrinkStart=18, shrinkDuration=105;
  const progress=clamp((state.elapsed-shrinkStart)/shrinkDuration,0,1);
  state.zoneRadius=790-progress*570;
  const outside=distance(p,{x:state.zoneX,y:state.zoneY})>state.zoneRadius;
  if(outside){damageUnit(state,p,7*dt,-1);if(state.messageTimer<=0){state.message='RETURN TO THE SAFE ZONE';state.messageTimer=.7;}}
  for(const bot of state.bots){if(bot.alive&&distance(bot,{x:state.zoneX,y:state.zoneY})>state.zoneRadius)damageUnit(state,bot,5*dt,-1);}
  const alive=battleAliveCount(state);
  if(state.player.alive&&alive===1){state.ended=true;state.result='victory';state.message='WINNER WINNER';state.messageTimer=5;}
  if(state.elapsed>=150&&!state.ended){state.ended=true;state.result='eliminated';state.message='MATCH TIME EXPIRED';}
  return state;
}
