import type { BattleState, BattleUnit, BattleLoot } from './last-stand';

type Point = { x: number; y: number };

const WORLD_W = 1800;
const WORLD_H = 1200;
const clamp = (value: number, min: number, max: number): number => Math.max(min, Math.min(max, value));

function seeded(index: number): number {
  let value = (index * 1664525 + 1013904223) >>> 0;
  value ^= value >>> 16;
  value = Math.imul(value, 2246822519) >>> 0;
  value ^= value >>> 13;
  return value / 4294967295;
}

function visible(point: Point, camera: Point, width: number, height: number, margin = 100): boolean {
  return point.x >= camera.x - margin && point.x <= camera.x + width + margin
    && point.y >= camera.y - margin && point.y <= camera.y + height + margin;
}

function drawGround(ctx: CanvasRenderingContext2D, camera: Point, width: number, height: number): void {
  ctx.fillStyle = '#536c4d';
  ctx.fillRect(camera.x, camera.y, width, height);
  const tile = 110;
  const startX = Math.floor(camera.x / tile) * tile;
  const startY = Math.floor(camera.y / tile) * tile;
  for (let x = startX; x < camera.x + width + tile; x += tile) {
    for (let y = startY; y < camera.y + height + tile; y += tile) {
      const variation = seeded(Math.floor(x / tile) * 71 + Math.floor(y / tile) * 137);
      ctx.fillStyle = variation > .5 ? 'rgba(129,151,91,.08)' : 'rgba(22,49,34,.07)';
      ctx.fillRect(x, y, tile - 1, tile - 1);
    }
  }
  for (let i = 0; i < 180; i++) {
    const point = { x: 35 + seeded(i * 11 + 1) * 1730, y: 25 + seeded(i * 17 + 5) * 1150 };
    if (!visible(point, camera, width, height, 24)) continue;
    const radius = 7 + seeded(i * 19 + 3) * 20;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(31,57,37,.12)' : 'rgba(190,178,116,.075)';
    ctx.beginPath();
    ctx.ellipse(point.x, point.y, radius * 1.6, radius * .7, seeded(i * 23) * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  // Worn dirt tracks give the arena a readable sense of place and scale.
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#8d805b';
  ctx.lineWidth = 52;
  ctx.beginPath();
  ctx.moveTo(40, 910); ctx.bezierCurveTo(420, 780, 520, 980, 900, 810);
  ctx.bezierCurveTo(1180, 680, 1330, 790, 1760, 610);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(205,190,143,.28)';
  ctx.lineWidth = 3;
  ctx.setLineDash([18, 24]);
  ctx.stroke();
  ctx.restore();
  // A shallow pond and wet ground break up the otherwise uniform grass field.
  ctx.fillStyle = '#496c70';
  ctx.beginPath(); ctx.ellipse(1470, 250, 150, 82, -.22, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(186,207,185,.3)'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = 'rgba(24,54,51,.18)';
  ctx.beginPath(); ctx.ellipse(1470, 250, 122, 58, -.22, 0, Math.PI * 2); ctx.fill();
}

function drawBuilding(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, tone: number): void {
  ctx.save();
  ctx.fillStyle = 'rgba(12,24,17,.28)';
  ctx.fillRect(x - 8, y + 12, width + 16, height + 15);
  ctx.fillStyle = tone % 2 ? '#b4aa8d' : '#9d9a82';
  ctx.fillRect(x, y, width, height);
  ctx.fillStyle = '#555e50';
  ctx.fillRect(x - 5, y - 7, width + 10, height + 12);
  ctx.fillStyle = tone % 2 ? '#746d59' : '#666b5b';
  ctx.fillRect(x + 5, y - 2, width - 10, height - 10);
  ctx.strokeStyle = 'rgba(225,215,182,.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 7, y, width - 14, height - 13);
  for (let wx = x + 18; wx < x + width - 12; wx += 42) {
    ctx.fillStyle = '#344a48';
    ctx.fillRect(wx, y + 8, 15, 9);
    ctx.fillStyle = 'rgba(190,207,184,.35)';
    ctx.fillRect(wx + 2, y + 10, 11, 2);
  }
  ctx.fillStyle = '#4b4b3e';
  ctx.fillRect(x + width * .42, y + height - 18, 22, 18);
  ctx.fillStyle = '#c6b996';
  ctx.fillRect(x + width * .42 + 3, y + height - 16, 16, 3);
  ctx.restore();
}

function drawTree(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, variant: number): void {
  ctx.save();
  ctx.fillStyle = 'rgba(14,28,18,.28)';
  ctx.beginPath(); ctx.ellipse(x + size * .25, y + size * .45, size * .92, size * .58, -.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#574d37';
  ctx.fillRect(x - size * .12, y - size * .12, size * .24, size * .7);
  const colours = variant % 3 === 0 ? ['#34553a', '#456d43', '#6c8050'] : variant % 3 === 1 ? ['#294d38', '#3d6545', '#66804d'] : ['#3c5738', '#587348', '#7b8954'];
  for (let i = 0; i < 5; i++) {
    const angle = i * Math.PI * .4;
    const ox = Math.cos(angle) * size * .32;
    const oy = Math.sin(angle) * size * .25;
    ctx.fillStyle = colours[i % colours.length];
    ctx.beginPath(); ctx.ellipse(x + ox, y + oy, size * .43, size * .32, angle * .2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(205,205,142,.18)';
  ctx.beginPath(); ctx.ellipse(x - size * .12, y - size * .16, size * .3, size * .17, -.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawWorldDetails(ctx: CanvasRenderingContext2D, camera: Point, width: number, height: number): void {
  const buildings = [
    [240, 180, 210, 135], [720, 155, 170, 120], [1190, 760, 230, 145],
    [260, 820, 180, 125], [980, 420, 145, 110], [1510, 900, 175, 120]
  ];
  buildings.forEach((building, index) => {
    const [x, y, w, h] = building;
    if (visible({ x, y }, camera, width, height, 260)) drawBuilding(ctx, x, y, w, h, index);
  });
  for (let i = 0; i < 58; i++) {
    const x = 55 + seeded(i * 29 + 7) * 1690;
    const y = 45 + seeded(i * 31 + 9) * 1100;
    const size = 15 + seeded(i * 37 + 2) * 25;
    if (visible({ x, y }, camera, width, height, size + 20)) drawTree(ctx, x, y, size, i);
  }
  // Concrete barriers, sandbag stacks and supply crates make the arena read as a tactical site.
  for (let i = 0; i < 22; i++) {
    const x = 110 + seeded(i * 41 + 13) * 1580;
    const y = 80 + seeded(i * 43 + 17) * 1010;
    if (!visible({ x, y }, camera, width, height, 50)) continue;
    ctx.fillStyle = 'rgba(12,22,16,.28)';
    ctx.fillRect(x - 21, y + 10, 48, 22);
    ctx.fillStyle = i % 2 ? '#827d68' : '#a18f6d';
    ctx.fillRect(x - 23, y - 7, 46, 22);
    ctx.fillStyle = 'rgba(231,218,179,.28)';
    ctx.fillRect(x - 19, y - 4, 38, 3);
    ctx.strokeStyle = 'rgba(42,48,37,.6)'; ctx.lineWidth = 2; ctx.strokeRect(x - 23, y - 7, 46, 22);
  }
}

function drawLoot(ctx: CanvasRenderingContext2D, item: BattleLoot): void {
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.fillStyle = 'rgba(8,18,12,.3)';
  ctx.beginPath(); ctx.ellipse(3, 12, 20, 10, 0, 0, Math.PI * 2); ctx.fill();
  const colour = item.kind === 'medkit' ? '#e6e2d2' : item.kind === 'rifle' ? '#a88a57' : item.kind === 'armour' ? '#637d79' : '#b18c4e';
  ctx.fillStyle = '#4c4c3d'; ctx.fillRect(-15, -12, 30, 25);
  ctx.fillStyle = colour; ctx.fillRect(-13, -15, 26, 23);
  ctx.strokeStyle = 'rgba(24,34,26,.8)'; ctx.lineWidth = 2; ctx.strokeRect(-13, -15, 26, 23);
  ctx.fillStyle = 'rgba(255,245,211,.4)'; ctx.fillRect(-10, -12, 20, 3);
  if (item.kind === 'medkit') {
    ctx.fillStyle = '#9d5548'; ctx.fillRect(-3, -10, 6, 15); ctx.fillRect(-8, -5, 16, 6);
  } else if (item.kind === 'rifle') {
    ctx.fillStyle = '#282e28'; ctx.fillRect(-10, -4, 20, 4); ctx.fillRect(5, -7, 5, 10);
  } else if (item.kind === 'armour') {
    ctx.fillStyle = '#d4d2b9'; ctx.beginPath(); ctx.moveTo(-8, -9); ctx.lineTo(0, -13); ctx.lineTo(8, -9); ctx.lineTo(6, 7); ctx.lineTo(0, 11); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = '#393b31'; ctx.fillRect(-9, -6, 18, 10);
    ctx.fillStyle = '#d8c28a'; ctx.fillRect(-6, -4, 4, 6); ctx.fillRect(2, -4, 4, 6);
  }
  ctx.restore();
}

function drawSoldier(ctx: CanvasRenderingContext2D, unit: BattleUnit, player: boolean, elapsed: number): void {
  const role = unit.id % 3;
  const base = player ? '#667e61' : role === 0 ? '#756b54' : role === 1 ? '#596c69' : '#76675e';
  const dark = player ? '#344b3a' : role === 0 ? '#453f32' : role === 1 ? '#304442' : '#4a3b35';
  const light = player ? '#a7b08a' : role === 0 ? '#b2a27d' : role === 1 ? '#91aaa0' : '#b39b88';
  ctx.save();
  ctx.translate(unit.x, unit.y);
  ctx.rotate(unit.angle);
  ctx.fillStyle = 'rgba(8,17,12,.42)';
  ctx.beginPath(); ctx.ellipse(-1, 7, 22, 14, 0, 0, Math.PI * 2); ctx.fill();
  // Boots and legs remain visible around the torso to avoid the old circular-dot silhouette.
  ctx.fillStyle = '#282d27';
  ctx.beginPath(); ctx.roundRect(-15, -10, 14, 8, 3); ctx.roundRect(-15, 2, 14, 8, 3); ctx.fill();
  ctx.fillStyle = dark;
  ctx.beginPath(); ctx.roundRect(-16, -11, 13, 8, 3); ctx.roundRect(-16, 3, 13, 8, 3); ctx.fill();
  // Backpack and webbing.
  ctx.fillStyle = '#303b30'; ctx.beginPath(); ctx.roundRect(-19, -9, 13, 18, 4); ctx.fill();
  ctx.fillStyle = light; ctx.fillRect(-16, -6, 7, 3); ctx.fillRect(-16, 3, 7, 3);
  // Weapon silhouette, stock, receiver, magazine and barrel.
  ctx.fillStyle = '#252b27'; ctx.fillRect(-2, -3, 29, 6);
  ctx.fillStyle = '#41483e'; ctx.fillRect(7, -4, 18, 8);
  ctx.fillStyle = '#1e2420'; ctx.fillRect(22, -2, 13, 4);
  ctx.fillStyle = '#343a32'; ctx.fillRect(3, 3, 6, 8);
  ctx.fillStyle = '#c1b58f'; ctx.fillRect(13, -5, 7, 2);
  // Arms and gloves.
  ctx.fillStyle = base;
  ctx.beginPath(); ctx.roundRect(-2, -11, 18, 7, 3); ctx.roundRect(-2, 4, 18, 7, 3); ctx.fill();
  ctx.fillStyle = '#262d28';
  ctx.beginPath(); ctx.arc(15, -7, 3.2, 0, Math.PI * 2); ctx.arc(15, 7, 3.2, 0, Math.PI * 2); ctx.fill();
  // Plate carrier with subtle seams and chest rig.
  const bodyGradient = ctx.createLinearGradient(-7, -10, 10, 10);
  bodyGradient.addColorStop(0, light); bodyGradient.addColorStop(.48, base); bodyGradient.addColorStop(1, dark);
  ctx.fillStyle = bodyGradient;
  ctx.beginPath(); ctx.roundRect(-10, -10, 23, 20, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(13,23,17,.85)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = dark; ctx.fillRect(-4, -7, 10, 14);
  ctx.fillStyle = 'rgba(220,215,179,.4)'; ctx.fillRect(-2, -6, 2, 12); ctx.fillRect(3, -6, 2, 12);
  // Helmet, ear protection and face/visor.
  ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(9, 0, 8, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = light; ctx.beginPath(); ctx.ellipse(10, -2, 6, 5, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#263b3c'; ctx.fillRect(12, -3, 5, 6);
  ctx.fillStyle = '#a6b8a4'; ctx.fillRect(13, -2, 3, 4);
  ctx.fillStyle = '#d4c59c'; ctx.fillRect(4, -9, 3, 3);
  // Unit-specific shoulder marker.
  ctx.fillStyle = player ? '#e4d4a1' : role === 0 ? '#ba8d62' : role === 1 ? '#7d9c9b' : '#b27e70';
  ctx.fillRect(0, -9, 5, 3);
  if (unit.lastShotAt !== undefined && elapsed - unit.lastShotAt < .09) {
    const flicker = .65 + seeded(Math.floor(elapsed * 1000) + unit.id) * .35;
    ctx.globalAlpha = flicker;
    ctx.fillStyle = '#ffd58a';
    ctx.beginPath(); ctx.moveTo(35, 0); ctx.lineTo(48, -5); ctx.lineTo(44, 0); ctx.lineTo(48, 5); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  if (!player) {
    const barWidth = 34;
    ctx.fillStyle = 'rgba(9,17,13,.8)'; ctx.fillRect(unit.x - barWidth / 2, unit.y - 31, barWidth, 5);
    ctx.fillStyle = unit.hp < 35 ? '#d47763' : '#a6bd86';
    ctx.fillRect(unit.x - barWidth / 2 + 1, unit.y - 30, (barWidth - 2) * clamp(unit.hp / 100, 0, 1), 3);
    if ((unit.armour ?? 0) > 0) {
      ctx.fillStyle = '#6caaa6'; ctx.fillRect(unit.x - barWidth / 2, unit.y - 35, barWidth * clamp((unit.armour ?? 0) / 100, 0, 1), 2);
    }
  } else {
    ctx.strokeStyle = 'rgba(242,222,172,.85)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(unit.x, unit.y, 27 + Math.sin(elapsed * 4) * 1.5, 0, Math.PI * 2); ctx.stroke();
  }
}

function drawBullets(ctx: CanvasRenderingContext2D, state: BattleState): void {
  for (const bullet of state.bullets) {
    const length = bullet.owner === 0 ? 23 : 17;
    ctx.strokeStyle = bullet.owner === 0 ? 'rgba(255,224,153,.88)' : 'rgba(246,139,105,.78)';
    ctx.lineWidth = bullet.owner === 0 ? 3 : 2;
    ctx.beginPath();
    ctx.moveTo(bullet.x, bullet.y);
    ctx.lineTo(bullet.x - bullet.vx / 480 * length, bullet.y - bullet.vy / 480 * length);
    ctx.stroke();
    ctx.fillStyle = bullet.owner === 0 ? '#fff0c1' : '#ffb08d';
    ctx.beginPath(); ctx.arc(bullet.x, bullet.y, 2.4, 0, Math.PI * 2); ctx.fill();
  }
}

function drawSafeZone(ctx: CanvasRenderingContext2D, state: BattleState, camera: Point, width: number, height: number): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(camera.x, camera.y, width, height);
  ctx.arc(state.zoneX, state.zoneY, state.zoneRadius, 0, Math.PI * 2, true);
  ctx.fillStyle = 'rgba(13,25,28,.42)';
  ctx.fill('evenodd');
  ctx.strokeStyle = 'rgba(176,215,173,.18)';
  ctx.lineWidth = 14;
  ctx.beginPath(); ctx.arc(state.zoneX, state.zoneY, state.zoneRadius, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#c4d9a0';
  ctx.lineWidth = 3;
  ctx.setLineDash([18, 12]);
  ctx.beginPath(); ctx.arc(state.zoneX, state.zoneY, state.zoneRadius, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

function drawRadar(ctx: CanvasRenderingContext2D, state: BattleState, width: number): void {
  const rw = 166, rh = 120, rx = width - rw - 14, ry = 14, pad = 10;
  ctx.save();
  ctx.fillStyle = 'rgba(13,22,20,.9)'; ctx.strokeStyle = 'rgba(218,207,171,.7)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 9); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#d9cba5'; ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'left'; ctx.fillText('TACTICAL RADAR', rx + pad, ry + 14);
  const mx = rx + pad, my = ry + 23, mw = rw - pad * 2, mh = rh - 33;
  ctx.fillStyle = '#52694d'; ctx.fillRect(mx, my, mw, mh);
  ctx.strokeStyle = 'rgba(222,222,190,.35)'; ctx.strokeRect(mx, my, mw, mh);
  ctx.strokeStyle = '#c8d7a8'; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.ellipse(mx + state.zoneX / WORLD_W * mw, my + state.zoneY / WORLD_H * mh, state.zoneRadius / WORLD_W * mw, state.zoneRadius / WORLD_H * mh, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  if (state.player.alive) {
    ctx.fillStyle = '#fff0b2'; ctx.beginPath(); ctx.arc(mx + state.player.x / WORLD_W * mw, my + state.player.y / WORLD_H * mh, 3.8, 0, Math.PI * 2); ctx.fill();
  }
  for (const bot of state.bots) {
    if (!bot.alive) continue;
    ctx.fillStyle = '#e28b76'; ctx.beginPath(); ctx.arc(mx + bot.x / WORLD_W * mw, my + bot.y / WORLD_H * mh, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  for (const item of state.loot) {
    ctx.fillStyle = item.kind === 'medkit' ? '#e7e1cf' : item.kind === 'rifle' ? '#d6b477' : item.kind === 'armour' ? '#7fb4aa' : '#d8c58e';
    ctx.fillRect(mx + item.x / WORLD_W * mw - 1, my + item.y / WORLD_H * mh - 1, 2.5, 2.5);
  }
  ctx.restore();
}

/** Draws the complete top-down tactical scene, with layered terrain, readable soldiers and combat feedback. */
export function drawLastStandArena(ctx: CanvasRenderingContext2D, state: BattleState, width: number, height: number): void {
  const camera = { x: clamp(state.player.x - width / 2, 0, WORLD_W - width), y: clamp(state.player.y - height / 2, 0, WORLD_H - height) };
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(-camera.x, -camera.y);
  drawGround(ctx, camera, width, height);
  drawWorldDetails(ctx, camera, width, height);
  for (const item of state.loot) if (visible(item, camera, width, height, 25)) drawLoot(ctx, item);
  drawBullets(ctx, state);
  for (const bot of state.bots) if (bot.alive && visible(bot, camera, width, height, 50)) drawSoldier(ctx, bot, false, state.elapsed);
  if (state.player.alive) drawSoldier(ctx, state.player, true, state.elapsed);
  drawSafeZone(ctx, state, camera, width, height);
  ctx.restore();
  drawRadar(ctx, state, width);
}
