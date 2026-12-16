/* Эп. 39 «Бритьё — борода гуще?» — декорация: барбершоп после закрытия, ночь перед Новым годом.
   За витриной — снег, фонарь, неон «БАРБЕР», окна с гирляндами, проезжает трамвай. На стене зеркало с лампочками по периметру,
   вращающийся «барбер-столб», плакат «БОРОДЫ: ВИКИНГ / ШКИПЕР / ЭСПАНЬОЛКА», часы 23:40, полка с флаконами, мишура.
   Никита в барберском кресле с пеной на лице и полотенцем на шее бреется опасным станком; Том сидит на стойке среди инструментов
   (машинка со шнуром, ножницы, гребни в банке с синим дезинфектором, пульверизатор, стопка полотенец). Пол — чёрно-белая плитка, состриженные волосы, веник.
   2.5D: улица 2.4, стена 1.35, комната и герои 1.0, фен на переднем плане 0.6. */

const FLOOR = 1700, CTR = 1360, AMB = '#5a4a6a';
/* ---------- реквизит */
function razorP(x, y, s, rot) { push(x, y, s, rot); rectP(-8, 0, 16, 110, '#2a2a34', { seed: 39001, lw: 2 }); rectP(-40, -24, 80, 26, '#c8ccd4', { seed: 39002, lw: 2 }); stroke([[-38, -24], [38, -24]], '#fbfaf2', 3); pop(); }
function clipperP(x, y, s, rot, on, t) { push(x, y, s, rot + (on ? Math.sin(t * 60) * 0.03 : 0)); rectP(-30, -20, 60, 150, '#1c1c24', { seed: 39005, lw: 2.2, shade: () => stroke([[-14, 30], [-14, 110]], '#3a3a48', 5) }); rectP(-34, -40, 68, 24, '#c8ccd4', { seed: 39006, lw: 2 });
  for (let i = -28; i <= 28; i += 8) stroke([[i, -40], [i, -48]], '#8a8e96', 3); if (on) for (let k = 0; k < 3; k++) stroke([[-50 - k * 10, -10 + k * 20], [-60 - k * 10, -14 + k * 20]], '#ffd23a', 4); pop(); }
function mirrorH(x, y, s) { push(x, y, s, -0.2); rectP(-10, 40, 20, 90, '#a8642a', { seed: 39010, lw: 2 }); ellP(0, 0, 54, 54, '#c8a04a', { seed: 39011, lw: 2 }); ellP(0, 0, 44, 44, '#bfe0f0', { seed: 39012, line: false }); stroke([[-20, -18], [8, -30]], '#ffffff', 5); pop(); }
function towelNeck() { push(0, 0, 1); piece(spline([[-100, 124], [-40, 140], [40, 140], [100, 124], [104, 158], [40, 172], [-40, 172], [-104, 158]], true, 6), '#fbfaf2', { raw: true, lw: 2.2, seed: 39015, shade: () => { stroke([[-92, 138], [92, 138]], '#3a8ac8', 5); stroke([[-92, 160], [92, 160]], '#3a8ac8', 5); } }); pop(); }
function foamFace(k = 1, shaved = 0) { if (k <= 0) return;             // пена в координатах головы Никиты: пузырчатые облачка на щеках и подбородке, рот свободен (липсинк)
  const cloud = (cx, cy, rx, ry, i) => { const pts = []; for (let a = 0; a < 6.283; a += 0.35) { const w = 1 + 0.14 * Math.sin(a * 7 + i); pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]); }
    piece(spline(pts, true, 4), '#f2f6ff', { raw: true, lw: 1.6, seed: 39020 + i, shade: () => { dot(cx - rx * 0.3, cy - ry * 0.3, rx * 0.16, '#ffffff'); dot(cx + rx * 0.25, cy + ry * 0.2, rx * 0.1, '#dfe6f2'); } }); };
  [[-70, 60, 30, 34, 0], [70, 60, 30, 34, 1], [-44, 104, 30, 20, 2], [44, 104, 30, 20, 3], [0, 118, 34, 16, 4], [-92, 26, 13, 20, 5], [92, 26, 13, 20, 6]].forEach(([fx, fy, rx, ry, i]) => {
    if (shaved > 0.5 && (i === 1 || i === 6)) return; cloud(fx, fy, rx * k, ry * k, i); });
  if (shaved > 0 && shaved <= 0.5) stroke([[92, 30], [70, 30 + 100 * shaved]], '#f0dccb', 18); }
function poleP(x, y, t) { push(x, y); rectP(-34, -20, 68, 30, '#c8ccd4', { seed: 39030, lw: 2 }); rectP(-34, 320, 68, 30, '#c8ccd4', { seed: 39031, lw: 2 }); rectP(-26, 10, 52, 310, '#fbfaf2', { seed: 39032, lw: 2 });
  ctx.save(); ctx.beginPath(); ctx.rect(-26, 10, 52, 310); ctx.clip(); const off = (t * 60) % 80; for (let k = -6; k < 8; k++) { const y0 = 10 + k * 80 + off; piece([[-30, y0], [30, y0 - 40], [30, y0 - 16], [-30, y0 + 24]], k % 2 ? '#2a5ac8' : '#e8242c', { raw: true, line: false }); } ctx.restore(); pop(); }
/* ---------- ночная улица за витриной (d 2.4) */
function nightStreet(t) {
  rectP(-400, -300, 1800, 1500, '#1c2450', { seed: 39100, line: false, shade: () => {
    const g = ctx.createLinearGradient(0, -300, 0, 1100); g.addColorStop(0, '#141a3a'); g.addColorStop(1, '#3a3a6a'); ctx.fillStyle = g; ctx.fillRect(-400, -300, 1800, 1400);
    for (let i = 0; i < 6; i++) { const bx = -400 + i * 300, bh = 500 + (i * 131 % 300); rectP(bx, 1000 - bh, 270, bh + 200, ['#2a2a54', '#34305e', '#262a4e'][i % 3], { seed: 39110 + i, lw: 1.4, shade: () => {
      const q = rng(39120 + i); for (let yy = 1000 - bh + 40; yy < 1000; yy += 70) for (let xx = bx + 24; xx < bx + 250; xx += 60) { const on = q() < 0.45; rectP(xx, yy, 32, 40, on ? '#ffcf7a' : '#1a1a3a', { seed: 39130 + xx + yy, line: false, tex: false }); }
      for (let k = 0; k < 8; k++) { const on = Math.sin(t * 4 + k + i) > 0; dot(bx + 20 + k * 32, 1000 - bh + 20 + Math.sin(k) * 6, 6, ['#ff5a5a', '#5aff7a', '#ffd23a', '#5ab8ff'][k % 4], on ? 1 : 0.3); } } }); }
    rectP(-400, 1000, 1800, 200, '#e8eef8', { seed: 39150, line: false });   // снег на тротуаре
    push(300, 1000); stroke([[0, 0], [0, -420]], '#3a3a4a', 14); stroke([[0, -420], [60, -440]], '#3a3a4a', 10); ellP(70, -430, 30, 16, '#ffe8a8', { seed: 39151, lw: 1.4 }); glowAdd(70, -420, 200, 'rgba(255,220,150,1)', 0.6); pop();
    const tx = ((t * 160) % 2600) - 1200; push(tx, 960); rectP(0, -170, 520, 160, '#e84a3a', { seed: 39160, lw: 2, shade: () => { for (let k = 0; k < 5; k++) rectP(20 + k * 100, -150, 80, 70, '#ffe0a0', { seed: 39161 + k, line: false }); } }); stroke([[260, -170], [240, -260]], '#2a2a3a', 4); pop();   // трамвай
    const r = rng(39190); for (let i = 0; i < 80; i++) { const x = (r() * 1800 + t * 15) % 1800 - 400, y = (r() * 1300 + t * (50 + r() * 40)) % 1300 - 300; dot(x, y, 2 + r() * 3, '#ffffff', 0.8); }
  } });
}
/* ---------- стена барбершопа (d 1.35) */
function barberWall(t) {
  rectP(-400, -300, 1800, 2100, '#1f4a40', { seed: 39300, line: false, step: 70, shade: () => { for (let x = -400; x < 1400; x += 60) stroke([[x, -300], [x, 1000]], '#1a3e36', 6);
    rectP(-400, 1000, 1800, 900, '#3a2418', { seed: 39301, line: false }); stroke([[-400, 1000], [1400, 1000]], '#c8a04a', 8); } });
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(-120, 300, 440, 580); ctx.restore();
  [[-130, 290, 460, 20], [-130, 870, 470, 26], [-130, 290, 20, 600], [310, 290, 20, 600]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#1c1c24', { seed: 39310 + i, lw: 1.8 }));
  push(100, 380); ctx.save(); ctx.scale(-1, 1); txt('БАРБЕР', 0, 0, 56, { font: 'Inter Black', col: '#ff5ac8' }); ctx.restore(); glowAdd(0, -10, 220, 'rgba(255,90,200,1)', 0.45 + 0.1 * Math.sin(step(t) * 5)); pop();   // неон наоборот (изнутри)
  poleP(370, 380, t);
  push(900, 700); rectP(-240, -300, 480, 560, '#c8a04a', { seed: 39320, lw: 2.6 }); rectP(-210, -270, 420, 500, '#8aa8c0', { seed: 39321, line: false, shade: () => {
    const g = ctx.createLinearGradient(-210, -270, 210, 230); g.addColorStop(0, '#b8d0e0'); g.addColorStop(0.5, '#6a88a8'); g.addColorStop(1, '#a8c0d8'); ctx.fillStyle = g; ctx.fillRect(-210, -270, 420, 500); stroke([[-150, -200], [-60, -260]], '#ffffff', 8, { a: 0.6 }); stroke([[100, 100], [180, 40]], '#ffffff', 6, { a: 0.5 }); } });
  for (let i = 0; i < 18; i++) { const a = i / 18, px = a < 0.5 ? lerp(-240, 240, a * 2) : (a < 0.75 ? 240 : -240), py = a < 0.5 ? -300 : lerp(-240, 220, (a < 0.75 ? a - 0.5 : a - 0.75) * 4); ellP(px, py, 14, 14, '#fff2c8', { seed: 39330 + i, lw: 1.2 }); glowAdd(px, py, 46, 'rgba(255,230,170,1)', 0.5); } pop();   // зеркало с лампочками
  push(525, 540, 0.85, 0.03); rectP(-110, -170, 220, 340, '#e8dcc0', { seed: 39340, lw: 2 }); txt('БОРОДЫ', 0, -130, 28, { font: 'Inter Black', col: '#1c1512' });
    [['ВИКИНГ', -60], ['ШКИПЕР', 30], ['ЭСПАНЬОЛКА', 120]].forEach(([s, y], i) => { ellP(-60, y - 10, 26, 30, '#f0dccb', { seed: 39341 + i, lw: 1.4 }); piece(spline([[-86, y], [-60, y + (i === 0 ? 60 : i === 1 ? 34 : 18)], [-34, y]], true, 5), '#6a3a1a', { raw: true, lw: 1.2 }); txt(s, 30, y, 16, { font: 'Inter Black', col: '#4a4038', maxW: 120 }); }); pop(); tape(525, 400, 70, -0.05, 39345);
  clockP(1240, 840, 54, 23, 40, (t * 6) % 60);
  rectP(640, 330, 560, 14, '#6a4a2a', { seed: 39350, lw: 1.6 }); [['#3a8a5a', 50], ['#c8a04a', 40], ['#5ab8d8', 46], ['#e85a5a', 36], ['#8a5ac8', 44], ['#e8c04a', 38], ['#3a6ac8', 42]].forEach(([c, w], i) => { rectP(670 + i * 72, 330 - 80 - (i % 2) * 20, w, 80 + (i % 2) * 20, c, { seed: 39351 + i, lw: 1.6 }); rectP(670 + i * 72 + w / 2 - 8, 330 - 96 - (i % 2) * 20, 16, 16, '#1c1c24', { seed: 39360 + i, line: false }); });
  for (let i = 0; i < 14; i++) { const x = -100 + i * 110, y = 236 + Math.sin(i * 1.3) * 18; ellP(x, y, 30, 12, ['#e8c04a', '#c8c8d8', '#e85a5a'][i % 3], { seed: 39370 + i, line: false, a: 0.85 }); }   // мишура
}
/* ---------- зал (d 1.0) */
function barberFloor(t) {
  rectP(-400, FLOOR - 30, 1800, 700, '#fbfaf2', { seed: 39500, step: 60, shade: () => { for (let y = FLOOR - 30; y < 2300; y += 90) for (let x = -400 + (Math.floor((y - FLOOR) / 90) % 2) * 90; x < 1400; x += 180) rectP(x, y, 90, 90, '#1c1c24', { seed: 39501, line: false, tex: false });
    const r = rng(39502); for (let i = 0; i < 26; i++) { const x = 140 + r() * 500, y = FLOOR - 10 + r() * 90; stroke([[x, y], [x + 14 + r() * 10, y - 6 + r() * 12]], '#5a3a2a', 3); } } });
  push(40, FLOOR); stroke([[0, 0], [60, -520]], '#c8844a', 10); piece([[-50, 0], [50, 0], [40, -120], [-30, -120]], '#e8c04a', { raw: true, lw: 2, seed: 39505 }); pop();   // веник
}
function barberChair(x) { push(x, 1395); rectP(-30, 120, 60, FLOOR - 1395 - 140, '#c8ccd4', { seed: 39510, lw: 2.4 }); ellP(0, FLOOR - 1395 - 20, 150, 26, '#a8acb4', { seed: 39511, lw: 2.4 });
  rectP(-170, -360, 340, 380, '#8a1c24', { seed: 39512, lw: 2.6, shade: () => { for (let i = -130; i <= 130; i += 65) dot(i, -280, 6, '#5a1018'); } }); rectP(-90, -440, 180, 70, '#8a1c24', { seed: 39513, lw: 2.4 }); pop(); }
function chairFront(x) { push(x, 1395); rectP(-190, 0, 380, 60, '#a8242c', { seed: 39514, lw: 2.6 }); [-1, 1].forEach(sd => { rectP(sd * 200 - 26, -150, 52, 170, '#a8242c', { seed: 39515 + sd, lw: 2.2 }); rectP(sd * 200 - 36, -160, 72, 22, '#c8ccd4', { seed: 39518 + sd, lw: 1.8 }); }); rectP(-120, 240, 240, 20, '#c8ccd4', { seed: 39520, lw: 2 }); pop(); }
function counter(t, o = {}) {
  rectP(600, CTR, 620, 36, '#3a2a20', { seed: 39530, lw: 2.6 }); rectP(620, CTR + 36, 580, FLOOR - CTR - 36, '#5a3a28', { seed: 39531, lw: 2.4, shade: () => { [[640, 260], [920, 260]].forEach(([x, w], i) => { rectP(x, CTR + 60, w - 20, FLOOR - CTR - 110, '#6a4a30', { seed: 39532 + i, lw: 2 }); stroke([[x + w / 2 - 50, CTR + 120], [x + w / 2 + 30, CTR + 120]], '#c8a04a', 6); }); } });
  push(660, CTR); rectP(-36, -110, 72, 110, 'rgba(80,170,255,0.75)', { seed: 39540, lw: 2 }); [-16, 0, 16].forEach((dx, i) => { rectP(dx - 5, -170 + i * 8, 10, 90, ['#1c1c24', '#e8c04a', '#e85a5a'][i], { seed: 39541 + i, line: false }); }); pop();   // гребни в дезинфекторе
  push(1060, CTR); rectP(-26, -120, 52, 120, '#e8eef2', { seed: 39545, lw: 2 }); rectP(-14, -160, 28, 40, '#3a3a4a', { seed: 39546, lw: 1.6 }); stroke([[14, -150], [40, -140]], '#3a3a4a', 6); pop();   // пульверизатор
  push(1150, CTR); [0, 1, 2].forEach(i => rectP(-60, -34 - i * 30, 120, 30, ['#fbfaf2', '#e8e2d2', '#fbfaf2'][i], { seed: 39550 + i, lw: 1.8 })); pop();   // полотенца
  if (o.clipper !== false) { clipperP(980, CTR - 20, 0.7, 1.5, false, t); stroke(spline([[1020, CTR - 24], [1080, CTR + 60], [1040, CTR + 200], [1100, FLOOR - 20]], false, 8), '#1c1c24', 5); }
  push(760, CTR - 6, 1, 0.1); stroke([[-40, 0], [40, -10]], '#c8ccd4', 6); ellP(-50, 2, 12, 8, 'rgba(0,0,0,0)', { seed: 39560, lw: 3 }); pop();   // ножницы
}
function dryerFg(t) { push(-60, 1820, 1, 0.3); rectP(-80, -100, 300, 140, '#2a2a34', { seed: 39600, lw: 3 }); ellP(240, -30, 60, 70, '#3a3a48', { seed: 39601, lw: 3 }); pop(); }
function barberLight(t) { lightmap(AMB, () => { radial(860, 700, 800, 'rgba(255,230,190,1)', 1); radial(340, 1000, 700, 'rgba(255,220,190,1)', 0.85); radial(100, 500, 500, 'rgba(255,120,220,1)', 0.35); radial(600, 1700, 900, 'rgba(255,230,200,1)', 0.5); }); }

// ------------------------------------------------------------------ вставки: стальной поднос с инструментами
function trayBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#b8c0cc', { seed, line: false, step: 80, shade: () => { const g = ctx.createLinearGradient(-100, -100, 1180, 2100); g.addColorStop(0, '#d8dee8'); g.addColorStop(0.5, '#a8b0bc'); g.addColorStop(1, '#c8d0dc'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200);
    for (let y = -60; y < 2100; y += 26) stroke([[-100, y], [1180, y + 40]], '#ffffff', 2, { a: 0.18 });
    const r = rng(seed + 1); for (let i = 0; i < 50; i++) { const x = r() * 1080, y = r() * 1900; stroke([[x, y], [x + 10 + r() * 14, y - 4 + r() * 8]], '#3a2a1a', 3); } } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 200, 540, 900, 1100); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(20,20,40,0.45)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function hairStrand(x, y, h, w, tip, col = '#5a3a1a') { if (tip === 'brush') piece([[x - w / 2, y], [x + w / 2, y], [x + w * 0.2, y - h * 0.8], [x, y - h], [x - w * 0.2, y - h * 0.8]], col, { raw: true, lw: 1.6 });
  else piece([[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h]], col, { raw: true, lw: 1.6 }); }
function taperIns(t, c) {                                            // свой волос сужается к концу, бритва режет в самом толстом месте
  if (!c.fg) trayBg(39700, t); if (c.bg) return;
  push(540, 740, 1, -0.01); card(0, 0, 900, 860, 0, 39701, '#fbfaf2'); txt('ПОЧЕМУ КОЛЕТСЯ', 0, -370, 52, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  rectP(-420, 250, 840, 60, '#f0dccb', { seed: 39702, lw: 2 }); txt('кожа', -340, 292, 26, { font: 'Inter Black', col: '#a8642a' });
  hairStrand(-200, 250, 440, 46, 'brush'); txt('свой — как кисточка', -200, -250, 30, { font: 'Inter Black', col: '#2a5a8a', maxW: 380 });
  if (t > c.razor - 0.3) { const k = pr(t, c.razor - 0.3, c.thick); hairStrand(200, 250, lerp(440, 140, k), 46, k > 0.5 ? 'cut' : 'brush'); push(lerp(420, 260, k), lerp(-180, 100, k), 1.4, -0.3); razorP(0, 0, 1, 0); pop();
    if (k > 0.9) { txt('срез в толстом месте', 200, -60, 30, { font: 'Inter Black', col: '#c8243c', maxW: 380 }); } }
  pop();
  if (t > c.prick - 0.2) { push(540, 1250, popK(t, c.prick - 0.2, 0.3), -0.03); ransom('ТУПОЙ СРЕЗ — КОЛЕТСЯ', 0, 0, 66, 39705, { reveal: 1, pop: true }); pop(); }
}
function studyIns(t, c) {                                            // не выгорела + дерматологи: разницы ноль
  if (!c.fg) trayBg(39710, t); if (c.bg) return;
  push(330, 560, 1, -0.04); card(0, 0, 520, 460, 0, 39711, '#fbfaf2'); txt('ПОЧЕМУ ТЕМНЕЕ', 0, -180, 36, { font: 'Inter Black', col: '#1c1512', maxW: 460 });
  ellP(-150, -60, 44, 44, '#ffd23a', { seed: 39712, lw: 2 }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; stroke([[-150 + Math.cos(a) * 54, -60 + Math.sin(a) * 54], [-150 + Math.cos(a) * 72, -60 + Math.sin(a) * 72]], '#e8a03a', 5); }
  hairStrand(-10, 160, 250, 30, 'brush', '#c89a6a'); hairStrand(170, 160, 120, 30, 'cut', '#3a2410'); txt('выгорел', -10, 200, 24, { font: 'Inter Black', col: '#a8642a', maxW: 150 }); txt('новый', 170, 200, 24, { font: 'Inter Black', col: '#3a2410', maxW: 150 });
  pop(); tape(330, 330, 110, 0.06, 39713);
  if (t > c.derm - 0.3) { push(730, 1040, popK(t, c.derm - 0.3, 0.3), 0.04); card(0, 0, 600, 520, 0, 39714, '#fbfaf2'); txt('ДЕРМАТОЛОГИ ИЗМЕРИЛИ', 0, -210, 32, { font: 'Inter Black', col: '#1c1512', maxW: 540 });
    [['толщина', -60, c.thick2], ['скорость роста', 60, c.speed]].forEach(([s, y, t0], i) => { txt(s, -150, y - 20, 26, { font: 'Inter Black', col: '#4a4038', maxW: 220 }); if (t > t0 - 0.2) { rectP(20, y - 50, 200, 26, '#3a8ac8', { seed: 39715 + i, lw: 1.6 }); rectP(20, y - 18, 200, 26, '#e8a03a', { seed: 39717 + i, lw: 1.6 }); } });
    txt('до бритья / после', 120, 150, 22, { font: 'Inter Black', col: '#4a4038', maxW: 300 }); pop(); tape(730, 790, 100, -0.05, 39719);
    if (t > c.zero - 0.2) { push(560, 1330, popK(t, c.zero - 0.2, 0.3), -0.03); ransom('РАЗНИЦЫ НОЛЬ', 0, 0, 80, 39720, { reveal: 1, pop: true }); pop(); } }
  label(230, 960, 'J. Invest. Dermatol., 1970', 0, '#f4e6a8', -0.05, 24);
}
function geneIns(t, c) {                                             // от чего густая: гены и гормоны; бриться чаще — раздражение
  if (!c.fg) trayBg(39730, t); if (c.bg) return;
  push(540, 760, 1, -0.02); card(0, 0, 880, 820, 0, 39731, '#e8d4a8'); txt('ОТ ЧЕГО ГУСТАЯ БОРОДА', 0, -340, 46, { font: 'Inter Black', col: '#1c1512', maxW: 820 });
  for (let i = 0; i < 12; i++) { const y = -240 + i * 22, a = Math.sin(i * 0.8 + t * 2) * 70; stroke([[-260 - a, y], [-260 + a, y]], i % 2 ? '#3a8ac8' : '#e85a5a', 6); }   // ДНК
  txt('гены', -260, 60, 40, { font: 'Inter Black', col: '#2a5a8a' });
  if (t > c.horm - 0.2) { push(150, -120, popK(t, c.horm - 0.2, 0.3)); ellP(0, 0, 90, 90, '#e8a03a', { seed: 39732, lw: 2 }); txt('T', 0, 26, 90, { font: 'Inter Black', col: '#fbfaf2' }); txt('гормоны', 0, 180, 40, { font: 'Inter Black', col: '#a8642a' }); pop(); }
  if (t > c.wait - 0.2) { push(0, 200, popK(t, c.wait - 0.2, 0.3)); check(-330, 0, 0.5, 1); txt('хочешь гуще — жди', 50, 14, 40, { font: 'Inter Black', col: '#1c1512', maxW: 640 }); pop(); }
  if (t > c.skin - 0.2) { push(0, 300, popK(t, c.skin - 0.2, 0.3)); stampX(-330, 0, 0.4, 1); txt('чаще бриться = раздражение', 50, 14, 34, { font: 'Inter Black', col: '#c8243c', maxW: 640 }); pop(); }
  pop(); tape(540, 360, 140, 0.04, 39733);
}
