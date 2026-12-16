/* Эп. 41 «Кофе обезвоживает?» — декорация: магазин ночной заправки на трассе, 3:10 ночи, по дороге на дачу.
   За витриной — навес с лампами, колонки, дедов вишнёвый седан (эп. 16) у колонки, дорога с фарами фуры, звёзды, щит «МОТЕЛЬ».
   В магазине: неон «КОФЕ 24/7», полки со снеками, холодильник с водой, дверь «WC» с лампой «ЗАНЯТО», часы 3:10.
   Прилавок: кофемашина с паром, стопка стаканов, касса, гриль с сосисками, переноска «ВЕТКЛИНИКА» (эп. 22); Том сидит на прилавке и ведёт счёт остановкам когтем на чеке.
   2.5D: улица 2.4, стена 1.35, магазин и герои 1.0, стойка с чипсами на переднем плане 0.6. */

const FLOOR = 1700, CTR = 1330, AMB = '#4a4a6a';
/* ---------- реквизит */
function kofeCarrier(x, y, s) { push(x, y, s); rectP(-130, 0, 260, 250, '#3a6ac8', { seed: 41001, lw: 2.6, shade: () => {
  rectP(-100, 40, 120, 150, '#1c2a3a', { seed: 41002, lw: 2 }); for (let i = 0; i < 5; i++) stroke([[-92 + i * 24, 46], [-92 + i * 24, 184]], '#c8ccd4', 4);
  rectP(40, 60, 76, 40, '#fbfaf2', { seed: 41003, lw: 1.4 }); txt('ВЕТКЛИНИКА', 78, 86, 10, { font: 'Inter Black', col: '#c8243c' }); } });
  stroke([[-60, 0], [-40, -40], [40, -40], [60, 0]], '#2a4a8a', 10); pop(); }
function paperCup(x, y, s, rot = 0, o = {}) { push(x, y, s, rot); piece([[-34, -80], [34, -80], [26, 40], [-26, 40]], '#fbfaf2', { raw: true, lw: 2, seed: 41010, shade: () => rectP(-30, -40, 60, 34, '#8a4a2a', { seed: 41011, line: false }) });
  if (o.lid !== false) rectP(-38, -96, 76, 18, '#3a2a20', { seed: 41012, lw: 1.6 }); if (o.steam) for (let k = 0; k < 2; k++) stroke(spline([[k * 14 - 7, -100], [k * 14 - 17 + Math.sin(o.steam * 3 + k) * 8, -140], [k * 14 - 3, -180]], false, 6), '#ffffff', 4, { a: 0.5 }); pop(); }
function waterBottle(x, y, s, rot = 0, lvl = 0.3) { push(x, y, s, rot); piece([[-26, -100], [26, -100], [30, 120], [-30, 120]], 'rgba(170,220,255,0.55)', { raw: true, lw: 2, seed: 41020 });
  rectP(-28, 120 - 220 * lvl, 56, 220 * lvl, 'rgba(90,170,255,0.6)', { seed: 41021, line: false }); rectP(-14, -130, 28, 30, '#2a6ae8', { seed: 41022, lw: 1.4 }); rectP(-30, -10, 60, 50, '#fbfaf2', { seed: 41023, lw: 1.2 }); txt('ВОДА', 0, 22, 14, { font: 'Inter Black', col: '#2a6ae8' }); pop(); }
function receiptTally(x, y, n, k) {                                       // чек на прилавке: Том когтем считает остановки
  push(x, y, 1, -0.06); rectP(-70, -14, 140, 26, '#fbfaf2', { seed: 41030, lw: 1.4 }); for (let i = 0; i < n; i++) { const kk = i === n - 1 ? k : 1; if (kk <= 0) continue; if (i < 4) stroke([[-50 + i * 16, -8], [-50 + i * 16, -8 + 18 * kk]], '#c8243c', 3); else stroke([[-58, 4], [-58 + 72 * kk, -6]], '#c8243c', 3); } pop(); }
function coffeeMachine(t, o = {}) { push(650, CTR); rectP(-90, -330, 180, 330, '#2a2a34', { seed: 41040, lw: 2.6, shade: () => {
  rectP(-70, -310, 140, 70, '#c8a04a', { seed: 41041, lw: 1.4 }); txt('КОФЕ', 0, -266, 28, { font: 'Inter Black', col: '#1c1512' });
  [[-40, -200, '#e8423a'], [0, -200, '#3aa85a'], [40, -200, '#3a8ae8']].forEach(([x, y, c], i) => ellP(x, y, 14, 14, c, { seed: 41042 + i, lw: 1.2 })); rectP(-50, -150, 100, 130, '#14141a', { seed: 41046, line: false }); rectP(-12, -150, 24, 20, '#6a6a7a', { seed: 41047, line: false }); } });
  paperCup(0, -30, 0.8, 0, { lid: false, steam: t }); pop();
  push(1010, CTR); for (let i = 0; i < 6; i++) piece([[-26, -i * 12 - 12], [26, -i * 12 - 12], [22, -i * 12 + 40 - 12], [-22, -i * 12 + 40 - 12]], '#fbfaf2', { raw: true, lw: 1.4, seed: 41050 + i }); pop(); }
function hotDogs(t) { push(1010, CTR); rectP(-80, -60, 160, 60, '#c8ccd4', { seed: 41060, lw: 2 }); for (let i = 0; i < 4; i++) { const r = t * 3 + i; ellP(-54 + i * 36, -34, 14, 34, '#c8642a', { seed: 41061 + i, lw: 1.4 }); stroke([[-54 + i * 36 + Math.sin(r) * 6, -60], [-54 + i * 36 + Math.sin(r) * 6, -8]], '#8a3a1a', 3); } pop(); }
function register(t) { push(1150, CTR); rectP(-70, -90, 140, 90, '#3a3a48', { seed: 41070, lw: 2.2 }); rectP(-50, -150, 100, 60, '#1c1c24', { seed: 41071, lw: 1.8, shade: () => txt('$3.50', 0, -112, 20, { font: "'Courier 10 Pitch'", col: '#5aff7a' }) }); pop(); }
function cupRow(t, t0, n) { for (let i = 0; i < n; i++) { const k = popK(t, t0 + i * 0.12, 0.2); if (k <= 0) continue; paperCup(590 + i * 44, CTR - 30 * k, 0.55 * k, (i % 2 - 0.5) * 0.08, { steam: t + i }); } }
function cupLid(t, t0) { const k = pr(t, t0, t0 + 0.5), x = 770 - 90 * k, y = CTR - 8 + 380 * k * k; push(x, y, 1, k * 4); rectP(-30, -6, 60, 12, '#3a2a20', { seed: 41080, lw: 1.4 }); pop(); }
/* ---------- трасса за витриной (d 2.4) */
function highway(t) {
  rectP(-400, -300, 1800, 1500, '#0e1430', { seed: 41100, line: false, shade: () => {
    const g = ctx.createLinearGradient(0, -300, 0, 1000); g.addColorStop(0, '#080c24'); g.addColorStop(1, '#2a2a5a'); ctx.fillStyle = g; ctx.fillRect(-400, -300, 1800, 1400);
    const r = rng(41101); for (let i = 0; i < 70; i++) dot(-400 + r() * 1800, -300 + r() * 800, 1.5 + r() * 2, '#ffffff', 0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i)));
    push(900, 520); stroke([[0, 0], [0, 320]], '#2a2a3a', 14); rectP(-160, -120, 320, 120, '#1c1c2a', { seed: 41102, lw: 2 }); txt('МОТЕЛЬ', 0, -46, 48, { font: 'Inter Black', col: Math.sin(step(t) * 3) > -0.6 ? '#ff5ac8' : '#5a2a4a' }); glowAdd(0, -60, 220, 'rgba(255,90,200,1)', 0.35); pop();
    rectP(-400, 840, 1800, 360, '#2a2a34', { seed: 41110, line: false }); for (let x = -400; x < 1400; x += 160) rectP(x + ((t * 300) % 160), 900, 80, 10, '#e8e0a0', { seed: 41111, line: false, tex: false });
    const tx = 1500 - ((t * 420) % 2600); push(tx, 880); rectP(0, -120, 420, 110, '#c8ccd4', { seed: 41120, lw: 2 }); rectP(-100, -100, 100, 90, '#e84a3a', { seed: 41121, lw: 2 }); dot(-100, -30, 12, '#fff2a8'); glowAdd(-110, -30, 180, 'rgba(255,240,170,1)', 0.6); pop();   // фура
    rectP(-400, 760, 1800, 90, '#3a3a48', { seed: 41130, line: false }); rectP(-300, 240, 1200, 50, '#e8e8f0', { seed: 41131, lw: 2, shade: () => { for (let x = -260; x < 880; x += 120) { ellP(x, 300, 30, 10, '#fff8d8', { seed: 41132, line: false }); glowAdd(x, 320, 120, 'rgba(255,250,220,1)', 0.35); } } });   // навес
    [-120, 480].forEach((x, i) => { stroke([[x, 290], [x, 760]], '#c8ccd4', 16); rectP(x + 60, 560, 80, 200, '#e8423a', { seed: 41140 + i, lw: 2, shade: () => rectP(x + 72, 580, 56, 40, '#14141a', { seed: 41142, line: false }) }); });   // колонки
    push(200, 760); piece(spline([[-200, 0], [-190, -70], [-110, -90], [-60, -150], [90, -150], [140, -90], [210, -70], [210, 0]], true, 6), '#8a1c2a', { raw: true, lw: 2.4, seed: 41150 });   // дедов седан
      rectP(-40, -140, 100, 50, '#9ac8e8', { seed: 41151, lw: 1.6 }); ellP(-120, 0, 38, 38, '#1c1c24', { seed: 41152, lw: 2 }); ellP(140, 0, 38, 38, '#1c1c24', { seed: 41153, lw: 2 }); pop();
  } });
}
/* ---------- стена магазина (d 1.35) */
function shopWall(t, o = {}) {
  rectP(-400, -300, 1800, 2100, '#e8eef2', { seed: 41300, line: false, step: 70, shade: () => { rectP(-400, 1050, 1800, 900, '#2a8a7a', { seed: 41301, line: false }); stroke([[-400, 1050], [1400, 1050]], '#1c6a5a', 10); rectP(-400, -300, 1800, 120, '#e8423a', { seed: 41302, line: false }); } });
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(-160, 300, 720, 720); ctx.restore();
  [[-170, 290, 740, 20], [-170, 1010, 750, 26], [550, 290, 20, 740], [190, 300, 14, 710]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#9aa0aa', { seed: 41310 + i, lw: 1.8 }));
  push(360, 400); txt('КОФЕ 24/7', 0, 0, 58, { font: 'Inter Black', col: Math.sin(step(t) * 7) > -0.85 ? '#5affd8' : '#2a6a5a' }); glowAdd(0, -16, 260, 'rgba(90,255,216,1)', 0.4); pop();   // неон изнутри на стекле
  for (let r = 0; r < 3; r++) { const y = 470 + r * 170; rectP(640, y, 440, 14, '#8a8e96', { seed: 41320 + r, lw: 1.4 });
    for (let i = 0; i < 7; i++) rectP(652 + i * 62, y - 90 + (i % 2) * 10, 52, 90 - (i % 2) * 10, ['#e8c04a', '#e8423a', '#3a8ae8', '#5ac84a', '#c84ae8', '#ff8a1a', '#fbfaf2'][(i + r * 3) % 7], { seed: 41330 + r * 10 + i, lw: 1.4 }); }
  push(1240, 720); rectP(-110, -330, 220, 640, '#5a6a7a', { seed: 41350, lw: 2.4 }); rectP(-70, -290, 140, 60, '#fbfaf2', { seed: 41351, lw: 1.4 }); txt('WC', 0, -248, 40, { font: 'Inter Black', col: '#1c1512' });
    const busy = !!o.busy; ellP(70, -180, 16, 16, busy ? '#e8423a' : '#3aa85a', { seed: 41352, lw: 1.4 }); glowAdd(70, -180, 60, busy ? 'rgba(255,60,60,1)' : 'rgba(60,255,90,1)', 0.6); ellP(80, 20, 12, 12, '#c8ccd4', { seed: 41353, lw: 1.4 }); pop();
  clockP(1240, 260, 42, 3, 10, (t * 6) % 60);
}
/* ---------- зал (d 1.0) */
function shopFloor(t) { rectP(-400, FLOOR - 30, 1800, 700, '#d8dce4', { seed: 41500, step: 60, shade: () => { for (let y = FLOOR - 30; y < 2300; y += 80) for (let x = -400 + (Math.round(y / 80) % 2) * 80; x < 1400; x += 160) rectP(x, y, 80, 80, '#b8bcc8', { seed: 41501, line: false, tex: false }); } }); }
function waterFridge(t) { push(40, FLOOR); rectP(-170, -720, 300, 720, '#c8ccd4', { seed: 41510, lw: 2.6, shade: () => { rectP(-150, -700, 260, 660, 'rgba(160,210,240,0.8)', { seed: 41511, line: false });
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) waterBottle(-120 + i * 62, -600 + r * 165, 0.45, 0, 0.8); } }); pop(); }
function counterShop(t, o = {}) {
  rectP(560, CTR, 680, 30, '#3a3a48', { seed: 41530, lw: 2.6 }); rectP(575, CTR + 30, 650, FLOOR - CTR - 30, '#e8423a', { seed: 41531, lw: 2.4, shade: () => { rectP(575, CTR + 110, 650, 40, '#fbfaf2', { seed: 41532, line: false }); txt('ТРАССА М-24', 900, CTR + 140, 30, { font: 'Inter Black', col: '#e8423a' }); } });
  coffeeMachine(t); register(t); if (o.tally) receiptTally(770, CTR - 6, 5, o.tally);
  if (o.lid !== undefined) cupLid(t, o.lid);
}
function counterFront(t) { kofeCarrier(1040, FLOOR - 150, 0.6);
  ellP(470, FLOOR + 10, 120, 18, 'rgba(150,200,255,0.5)', { seed: 41540, lw: 1.2 });                                 // лужа и табличка «мокрый пол»
  push(470, FLOOR); piece([[-70, 0], [-30, -250], [30, -250], [70, 0]], '#ffd23a', { raw: true, lw: 2.4, seed: 41541, shade: () => {
    piece([[-26, -190], [0, -230], [26, -190]], '#1c1512', { raw: true, line: false }); txt('!', 0, -196, 30, { font: 'Inter Black', col: '#ffd23a' });
    txt('ОСТОРОЖНО', 0, -130, 17, { font: 'Inter Black', col: '#1c1512', maxW: 86 }); txt('МОКРЫЙ', 0, -100, 17, { font: 'Inter Black', col: '#1c1512', maxW: 90 }); txt('ПОЛ', 0, -70, 17, { font: 'Inter Black', col: '#1c1512' }); } }); pop(); }
function chipsFg(t) { push(1120, 1900); rectP(-140, -260, 280, 400, '#8a8e96', { seed: 41600, lw: 3 }); for (let i = 0; i < 3; i++) piece([[-110 + i * 80, -240], [-50 + i * 80, -240], [-46 + i * 80, -120], [-114 + i * 80, -120]], ['#e8c04a', '#e8423a', '#3a8ae8'][i], { raw: true, lw: 2, seed: 41601 + i }); pop(); }
function shopLight(t) { lightmap(AMB, () => { radial(600, 400, 900, 'rgba(230,250,255,1)', 0.9); radial(650, 1100, 600, 'rgba(255,230,190,1)', 0.7); radial(300, 1200, 700, 'rgba(220,240,255,1)', 0.8); radial(360, 420, 400, 'rgba(90,255,216,1)', 0.3); }); }

// ------------------------------------------------------------------ вставки: мешковина с кофейными зёрнами
function beanBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#b8925a', { seed, line: false, step: 80, shade: () => { for (let y = -100; y < 2100; y += 14) stroke([[-100, y], [1180, y + 4]], '#a8824a', 2, { a: 0.5 }); for (let x = -100; x < 1180; x += 14) stroke([[x, -100], [x + 4, 2100]], '#c8a26a', 2, { a: 0.4 });
    const r = rng(seed + 1); for (let i = 0; i < 70; i++) { const x = r() * 1080, y = r() * 1900, a = r() * 3; push(x, y, 1, a); ellP(0, 0, 16, 11, '#4a2a14', { seed: seed + 10 + i, lw: 1.2 }); stroke([[-12, 0], [12, 0]], '#2a1408', 2); pop(); } } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 200, 540, 900, 1100); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(30,15,0,0.5)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function studyIns(t, c) {                                            // 50 мужчин, 3 дня: 4 чашки кофе vs столько же воды → анализы одинаковые
  if (!c.fg) beanBg(41700, t); if (c.bg) return;
  push(540, 560, 1, -0.02); card(0, 0, 880, 480, 0, 41701, '#fbfaf2'); txt('УЧЁНЫЕ ПРОВЕРИЛИ', 0, -190, 48, { font: 'Inter Black', col: '#1c1512', maxW: 820 });
  const n = Math.floor(50 * pr(t, c.men - 0.3, c.men + 0.4)); for (let i = 0; i < n; i++) personIcon(-360 + (i % 17) * 45, -100 + Math.floor(i / 17) * 70, 0.32, '#3a6ac8', 41760 + i);
  if (t > c.days - 0.2) { push(0, 170, popK(t, c.days - 0.2, 0.3)); txt('50 мужчин · 3 дня', 0, 14, 44, { font: 'Inter Black', col: '#c8243c', maxW: 760 }); pop(); }
  pop(); tape(540, 330, 140, 0.04, 41702);
  if (t > c.cups - 0.3) { push(330, 1080, popK(t, c.cups - 0.3, 0.3), -0.04); card(0, 0, 440, 320, 0, 41703, '#fff3c8'); txt('4 чашки кофе', 0, -120, 34, { font: 'Inter Black', col: '#6a3a1a', maxW: 400 });
    for (let i = 0; i < 4; i++) paperCup(-120 + i * 80, 60, 0.7, 0, { lid: false }); pop(); }
  if (t > c.water - 0.3) { push(760, 1090, popK(t, c.water - 0.3, 0.3), 0.04); card(0, 0, 440, 320, 0, 41704, '#e0f0ff'); txt('столько же воды', 0, -120, 34, { font: 'Inter Black', col: '#2a5a8a', maxW: 400 });
    for (let i = 0; i < 4; i++) waterBottle(-120 + i * 80, 50, 0.6, 0, 0.7); pop(); }
  if (t > c.none - 0.2) { push(540, 1320, popK(t, c.none - 0.2, 0.3), -0.03); ransom('АНАЛИЗЫ ОДИНАКОВЫЕ', 0, 0, 58, 41705, { reveal: 1, pop: true }); pop(); }
  label(250, 845, 'PLOS ONE, 2014', 0, '#f4e6a8', -0.05, 26);
}
function diurIns(t, c) {                                             // мочегонный эффект — только при большой дозе разом и у непривыкших
  if (!c.fg) beanBg(41710, t); if (c.bg) return;
  push(540, 760, 1, -0.02); card(0, 0, 880, 860, 0, 41711, '#fbfaf2'); txt('КОФЕ ПОЧТИ КАК ВОДА', 0, -350, 46, { font: 'Inter Black', col: '#1c1512', maxW: 820 }); txt('если ты привык', 0, -290, 32, { font: 'Inter Black', col: '#2a6a3a', maxW: 600 });
  if (t > c.diu - 0.2) { push(0, -170, popK(t, c.diu - 0.2, 0.3)); txt('ГОНИТ ТОЛЬКО, ЕСЛИ:', 0, 14, 40, { font: 'Inter Black', col: '#c8243c', maxW: 800 }); pop(); }
  if (t > c.dose - 0.3) { push(0, 20, popK(t, c.dose - 0.3, 0.3)); paperCup(-280, 40, 1.4, 0, { lid: false, steam: t }); txt('большая доза разом', 90, 14, 38, { font: 'Inter Black', col: '#1c1512', maxW: 500 }); pop(); }
  if (t > c.rarely - 0.3) { push(0, 250, popK(t, c.rarely - 0.3, 0.3)); personIcon(-280, 30, 0.9, '#8a8e96', 41713); txt('кофе обычно не пьёшь', 90, 14, 38, { font: 'Inter Black', col: '#1c1512', maxW: 500 }); pop(); }
  pop(); tape(540, 340, 140, 0.04, 41712);
}
function limitIns(t, c) {                                            // норма до 400 мг кофеина ≈ 4 чашки; дальше трясучка и бессонница
  if (!c.fg) beanBg(41720, t); if (c.bg) return;
  push(540, 700, 1, -0.02); card(0, 0, 880, 740, 0, 41721, '#fff3c8'); txt('ВЗРОСЛОМУ В ДЕНЬ', 0, -300, 46, { font: 'Inter Black', col: '#1c1512', maxW: 820 });
  if (t > c.mg - 0.2) { push(0, -170, popK(t, c.mg - 0.2, 0.3)); txt('до 400 мг', 0, 30, 110, { font: 'Inter Black', col: '#c8243c', maxW: 800 }); txt('кофеина', 0, 90, 34, { font: 'Inter Black', col: '#6a3a1a' }); pop(); }
  if (t > c.cups4 - 0.3) { push(0, 120, popK(t, c.cups4 - 0.3, 0.3)); txt('≈', -330, 30, 80, { font: 'Inter Black', col: '#1c1512' }); for (let i = 0; i < 4; i++) paperCup(-200 + i * 120, 40, 1.0, 0, { lid: false, steam: t + i }); txt('4 чашки', 0, 170, 40, { font: 'Inter Black', col: '#1c1512' }); pop(); }
  pop(); tape(540, 340, 140, 0.04, 41722);
  if (t > c.shake - 0.2) { push(540, 1200, popK(t, c.shake - 0.2, 0.3), 0.03); const j = Math.sin(t * 50) * 4; push(j, 0); ransom('ДАЛЬШЕ — ТРЯСУЧКА', 0, 0, 58, 41723, { reveal: 1, pop: true }); pop(); pop(); }
  label(250, 1000, 'EFSA, 2015', 0, '#f4e6a8', -0.05, 26);
}
