/* Эп. 42 «Сок без сахара?» — декорация: круглосуточный спортзал поздним вечером перед Новым годом.
   За панорамным окном — снегопад, дома с огнями, билборд «СОК — ЭТО ЖИЗНЬ». На стене неон «КАЧАЛКА 24/7», зеркало, гирлянда, плакат «ВИЗИТ $17 / МЕСЯЦ $10» (эп. 4), часы 23:10.
   Никита бежит на дорожке с пакетом сока; Том сидит на плиометрическом ящике у пульта и хвостом прибавляет скорость каждый раз, когда Никита говорит глупость.
   Боксёрская груша качается, кулер булькает, стойка с гантелями, фитболы. 2.5D: улица 2.4, стена 1.35, зал и герои 1.0, гиря и полотенце на переднем плане 0.6. */

const FLOOR = 1700, BOXY = 1330, BELT = 1640, AMB = '#6a6490', CONX = 655, CONY = 1162;
/* ---------- реквизит */
function sokPack(x, y, s, rot = 0) { push(x, y, s, rot);                 // пакет сока
  piece([[-44, -70], [44, -70], [44, 80], [-44, 80]], '#ff9a1a', { raw: true, lw: 2.4, seed: 42001, shade: () => { rectP(24, -70, 22, 150, '#e87a0a', { seed: 42002, line: false }); } });
  piece([[-44, -70], [-26, -104], [26, -104], [44, -70]], '#fbfaf2', { raw: true, lw: 2.2, seed: 42003 }); rectP(-12, -122, 24, 20, '#3aa85a', { seed: 42004, lw: 1.4 });
  txt('СОК', 0, -34, 32, { font: 'Inter Black', col: '#ffffff', maxW: 80 }); ellP(0, 2, 24, 24, '#ffb84a', { seed: 42005, lw: 1.6 }); for (let i = 0; i < 6; i++) stroke([[0, 2], [Math.cos(i * 1.047) * 20, 2 + Math.sin(i * 1.047) * 20]], '#fff2c8', 2);
  rectP(-40, 36, 80, 36, '#fbfaf2', { seed: 42006, lw: 1 }); txt('100%', 0, 52, 17, { font: 'Inter Black', col: '#c8243c', maxW: 74 }); txt('БЕЗ САХАРА*', 0, 67, 11, { font: 'Inter Black', col: '#1c1512', maxW: 74 }); pop(); }
function orangeP(x, y, s = 1, rot = 0) { push(x, y, s, rot); ellP(0, 0, 38, 37, '#ff8a1a', { seed: 42010, lw: 2.2 }); dot(-12, -12, 8, '#ffb45a', 0.9); dot(0, -32, 4, '#5a3a1a'); piece(spline([[2, -34], [22, -52], [40, -44], [20, -32]], true, 5), '#3aa85a', { raw: true, lw: 1.6, seed: 42011 }); pop(); }
function halfOrange(x, y, s = 1, rot = 0) { push(x, y, s, rot); ellP(0, 0, 40, 40, '#ff8a1a', { seed: 42015, lw: 2.2 }); ellP(0, 0, 33, 33, '#fff2c8', { seed: 42016, line: false }); for (let i = 0; i < 8; i++) { const a = i * 0.785; piece([[Math.cos(a + 0.08) * 6, Math.sin(a + 0.08) * 6], [Math.cos(a + 0.1) * 29, Math.sin(a + 0.1) * 29], [Math.cos(a + 0.68) * 29, Math.sin(a + 0.68) * 29]], '#ffa63a', { raw: true, line: false }); } pop(); }
function drinkGlass(x, y, s, col, o = {}) { push(x, y, s); const f = o.f ?? 0.8, top = 100 - 200 * f;
  piece([[-60 + 14 * (1 - f), top], [60 - 14 * (1 - f), top], [48, 100], [-48, 100]], col, { raw: true, seed: 42020, line: false }); if (o.fizz) for (let i = 0; i < 9; i++) dot(-34 + (i * 23) % 70, 86 - ((o.fizz * 70 + i * 37) % (170 * f)), 4, '#ffffff', 0.6);
  piece([[-64, -100], [64, -100], [48, 104], [-48, 104]], 'rgba(225,240,250,0.25)', { raw: true, tex: false, lw: 3, seed: 42021 }); stroke([[-48, -80], [-38, 80]], '#ffffff', 6, { a: 0.6 }); pop(); }
function sugarSpoon(x, y, s, rot = 0) { push(x, y, s, rot); stroke([[18, 0], [96, 0]], '#8a8e9a', 11); stroke([[18, -1], [94, -1]], '#d8dce4', 6); ellP(0, 0, 30, 19, '#c8ccd8', { seed: 42030, lw: 2 }); piece(spline([[-24, -2], [-14, -20], [0, -27], [14, -20], [24, -2], [0, 6]], true, 6), '#ffffff', { raw: true, lw: 1.8, seed: 42031 }); pop(); }
function bucketP(x, y, s, fill, rot = 0) { push(x, y, s, rot); stroke(spline([[-86, -70], [-60, -150], [60, -150], [86, -70]], false, 8), '#8a8e9a', 7);
  for (let i = 0; i < Math.floor(fill * 7); i++) orangeP(-60 + (i % 4) * 40, -78 - Math.floor(i / 4) * 34, 0.75, i); piece([[-92, -74], [92, -74], [70, 100], [-70, 100]], '#4a9ae8', { raw: true, lw: 2.8, seed: 42040, shade: () => { piece([[40, -74], [92, -74], [70, 100], [34, 100]], '#3a7ac8', { raw: true, line: false }); } });
  rectP(-54, -20, 108, 56, '#fbfaf2', { seed: 42041, lw: 1.4 }); txt('10 Л', 0, 20, 34, { font: 'Inter Black', col: '#1c1512', maxW: 96 }); pop(); }
function juiceTank(x, y, s, t) { push(x, y, s); [-110, 110].forEach((dx, i) => stroke([[dx, 180], [dx, 270]], '#6a7080', 22)); rectP(-170, -210, 340, 400, '#c8d0dc', { seed: 42050, lw: 3.4, shade: () => { rectP(90, -210, 80, 400, '#a8b0c0', { seed: 42051, line: false }); for (let k = 0; k < 4; k++) stroke([[-170, -130 + k * 90], [170, -130 + k * 90]], '#8a94a4', 4); } });
  piece(spline([[-170, -206], [-120, -270], [0, -292], [120, -270], [170, -206]], false, 8), '#dce2ea', { raw: true, lw: 3, seed: 42052 }); rectP(-70, -110, 60, 230, '#ff9a1a', { seed: 42053, lw: 2.4, shade: () => { for (let i = 0; i < 4; i++) dot(-40 + Math.sin(i * 2) * 14, 110 - ((t * 40 + i * 60) % 220), 5, '#ffd08a', 0.8); } });
  ellP(60, -20, 46, 46, '#fbfaf2', { seed: 42054, lw: 2.6 }); stroke([[60, -20], [60 + Math.cos(-2.2 + Math.sin(t * 2) * 0.1) * 34, -20 + Math.sin(-2.2) * 34]], '#c8243c', 5); pop(); }
function dumbbellP(x, y, s, col) { push(x, y, s); stroke([[-30, 0], [30, 0]], '#8a8e9a', 10); [-1, 1].forEach(d => { rectP(d * 40 - 14, -24, 28, 48, col, { seed: 42060 + d, lw: 2 }); }); pop(); }
/* ---------- тренажёр: дорожка сбоку, пульт — лицом к Тому */
const SPEED = [];                                                       // [[t, км/ч]…] заполняет scenes.js
function speedAt(t) { let v = 6; for (const [a, b] of SPEED) if (t >= a) v = b; return v; }
const strideF = v => 1.45 + (v - 6) / 24 * 1.75;                        // циклов бега в секунду при скорости v
function runPh(t) { let s = 0, p = 0, v = 6; for (const [a, b] of SPEED) { if (t < a) break; s += (a - p) * strideF(v); p = a; v = b; } return s + (t - p) * strideF(v); }
function beltOff(t) { return runPh(t) * runTravel(0.95); }              // лента едет ровно со скоростью опорной стопы — ноги не скользят
function treadBack(t) {
  rectP(20, BELT, 560, 26, '#1c1c26', { seed: 42100, lw: 2.4 }); ctx.save(); ctx.beginPath(); ctx.rect(24, BELT + 2, 552, 22); ctx.clip(); const o = beltOff(t) % 70; for (let x = 20 - o; x < 600; x += 70) stroke([[x + 14, BELT], [x, BELT + 26]], '#5a5a70', 7); ctx.restore();
  rectP(0, BELT + 24, 620, 38, '#e8423a', { seed: 42101, lw: 2.6, shade: () => txt('ТУРБО-ЖИРОСЖИГ', 290, BELT + 52, 25, { font: 'Inter Black', col: '#ffffff', maxW: 420 }) }); [40, 560].forEach((x, i) => ellP(x, FLOOR - 4, 20, 12, '#1c1c26', { seed: 42102 + i, lw: 1.6 }));
  stroke([[600, BELT + 30], [CONX - 6, CONY + 50]], '#14141c', 34); stroke([[600, BELT + 30], [CONX - 6, CONY + 50]], '#4a4a5c', 24);
}
function treadConsole(t, press = 0) {
  stroke(spline([[CONX - 40, CONY + 44], [CONX - 110, CONY + 40], [CONX - 140, CONY + 70]], false, 6), '#1c1c26', 20);        // поручень
  push(CONX, CONY, 1, -0.05); rectP(-84, -66, 168, 128, '#2a2a38', { seed: 42110, lw: 2.8 }); rectP(-70, -52, 98, 62, '#0c1c14', { seed: 42111, lw: 1.6 }); const v = speedAt(t);
  txt(v.toFixed(0), -21, -4, 50, { font: "'Courier 10 Pitch'", col: v > 20 ? '#ff5a4a' : '#5aff8a' }); txt('КМ/Ч', -21, 36, 20, { font: 'Inter Black', col: '#a8b0c8' });
  ellP(56, -22 + 5 * press, 25, 24 - 3 * press, press > 0.5 ? '#ff7a5a' : '#e8242c', { seed: 42112, lw: 2.4 }); txt('+', 56, -9 + 5 * press, 38, { font: 'Inter Black', col: '#ffffff' }); ellP(56, 34, 15, 14, '#3a8ae8', { seed: 42113, lw: 1.8 }); stroke([[49, 34], [63, 34]], '#ffffff', 4); pop();
}
function plyoBox() { rectP(735, BOXY, 760, FLOOR - BOXY + 6, '#e8b05a', { seed: 42120, lw: 2.8, shade: () => { for (let y = BOXY + 60; y < FLOOR; y += 74) stroke([[740, y], [1490, y + 4]], '#d89a44', 4); [1055, 1375].forEach(x => { stroke([[x, BOXY], [x, FLOOR]], '#a86a2a', 7); }); [[756, BOXY + 20], [1032, BOXY + 20], [756, FLOOR - 16], [1032, FLOOR - 16], [1078, BOXY + 20], [1078, FLOOR - 16]].forEach(([x, y]) => dot(x, y, 6, '#6a4a1a'));
  txt('НЕ КОРМИТЬ', 895, BOXY + 180, 36, { font: 'Inter Black', col: '#5a3a14', maxW: 230 }); txt('ТРЕНЕРА', 895, BOXY + 224, 36, { font: 'Inter Black', col: '#5a3a14', maxW: 230 }); } });
  rectP(722, BOXY - 10, 780, 26, '#ffd23a', { seed: 42121, lw: 2.6 }); }                                                    // помост: Том по нему ходит
/* ---------- улица (d 2.4) */
function winterCity(t) {
  rectP(-500, -400, 2000, 1900, '#1c2050', { seed: 42200, line: false, shade: () => { const g = ctx.createLinearGradient(0, -200, 0, 1000); g.addColorStop(0, '#141848'); g.addColorStop(0.7, '#4a3a8a'); g.addColorStop(1, '#8a5a9a'); ctx.fillStyle = g; ctx.fillRect(-500, -400, 2000, 1900); } });
  const r = rng(42201); for (let i = 0; i < 9; i++) { const x = -420 + i * 190, h = 260 + r() * 330, w = 170; rectP(x, 1000 - h, w, h + 200, ['#2a2a5a', '#3a2f66', '#26305e'][i % 3], { seed: 42202 + i, lw: 2 }); for (let a = 0; a < 4; a++) for (let b = 0; b < Math.floor(h / 62); b++) if (r() > 0.42) rectP(x + 16 + a * 38, 1020 - h + b * 58, 22, 30, ['#ffd87a', '#ffb45a', '#a8d8ff'][(a + b) % 3], { seed: 42215, line: false, tex: false }); rectP(x - 4, 992 - h, w + 8, 14, '#eef2ff', { seed: 42216, line: false }); }
  push(330, 640); stroke([[-90, 80], [-90, 420]], '#1c1c2a', 12); stroke([[90, 80], [90, 420]], '#1c1c2a', 12); rectP(-190, -120, 380, 210, '#ffb03a', { seed: 42230, lw: 3 }); orangeP(-120, 0, 1.4); txt('СОК — ЭТО', 58, -30, 42, { font: 'Inter Black', col: '#ffffff', maxW: 220 }); txt('ЖИЗНЬ!', 58, 34, 52, { font: 'Inter Black', col: '#c8243c', maxW: 220 }); glowAdd(0, 0, 320, 'rgba(255,190,90,1)', 0.35); pop();
  const q = rng(42240); for (let i = 0; i < 90; i++) { const x0 = q() * 1900 - 450, v = 60 + q() * 90, y = ((q() * 1500 + t * v) % 1500) - 250; dot(x0 + Math.sin(t * 0.8 + i) * 22, y, 3 + q() * 5, '#ffffff', 0.85); }
}
/* ---------- стена (d 1.35) */
function gymWall(t) {
  rectP(-400, -300, 1800, 2100, '#2a9a9a', { seed: 42300, line: false, step: 70, shade: () => { for (let y = -300, k = 0; y < 1100; y += 54, k++) { stroke([[-400, y], [1400, y]], '#238484', 4); for (let x = -400 + (k % 2) * 60; x < 1400; x += 120) stroke([[x, y], [x, y + 54]], '#238484', 4); } rectP(-400, 1120, 1800, 700, '#3a2f66', { seed: 42301, line: false }); stroke([[-400, 1120], [1400, 1120]], '#ffd23a', 14); } });
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(-170, 330, 840, 700); ctx.restore();
  [[-184, 316, 868, 22], [-184, 1024, 872, 30], [664, 316, 22, 730], [236, 330, 16, 700]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#e8e2f0', { seed: 42310 + i, lw: 2 }));
  for (let i = 0; i < 17; i++) { const x = -170 + i * 53, y = 344 + 34 * Math.sin((i % 6) / 5 * Math.PI), on = (Math.floor(t * 2.5) + i) % 3 !== 0, c = ['#ff5a5a', '#ffd23a', '#5aff9a', '#5ab8ff'][i % 4]; if (i) stroke([[x - 53, 344 + 34 * Math.sin(((i - 1) % 6) / 5 * Math.PI)], [x, y]], '#1c5a3a', 4); dot(x, y + 10, 10, on ? c : '#5a5a6a'); if (on) glowAdd(x, y + 10, 40, c, 0.3); }
  push(845, 440); const fl = Math.sin(step(t) * 9) > -0.93; txt('КАЧАЛКА', 0, 0, 74, { font: 'Inter Black', col: fl ? '#ff6ad0' : '#8a4a7a', maxW: 300 }); txt('24/7', 0, 74, 66, { font: 'Inter Black', col: fl ? '#6af0ff' : '#4a7a8a' }); glowAdd(0, 10, 300, 'rgba(255,110,210,1)', fl ? 0.4 : 0.1); pop();
  push(815, 700, 1, -0.03); rectP(-110, -100, 220, 250, '#fbfaf2', { seed: 42330, lw: 2.2 }); tape(0, -98, 80, 0.05, 42331); txt('РАЗОВЫЙ $10', 0, -30, 27, { font: 'Inter Black', col: '#1c1512', maxW: 200 }); txt('АБОНЕМЕНТ', 0, 24, 27, { font: 'Inter Black', col: '#1c1512', maxW: 200 }); txt('= $17', 0, 78, 50, { font: 'Inter Black', col: '#c8243c', maxW: 200 }); txt('за визит', 0, 118, 24, { font: 'Inter Black', col: '#6a6a7a' }); pop();
  clockP(1070, 480, 50, 11, 10, (t * 6) % 60);
}
/* ---------- зал (d 1.0) */
function gymFloor(t) {
  rectP(-400, FLOOR - 40, 1800, 800, '#5a4a8a', { seed: 42400, step: 60, shade: () => { for (let x = -400; x < 1400; x += 200) stroke([[x, FLOOR - 40], [x - 160, 2400]], '#4a3c76', 6); stroke([[-400, FLOOR + 130], [1400, FLOOR + 130]], '#4a3c76', 6); const r = rng(42401); for (let i = 0; i < 90; i++) dot(-400 + r() * 1800, FLOOR - 30 + r() * 600, 3, '#8a7ac8', 0.7); } });
  const a = Math.sin(t * 1.5) * 0.07; push(1030, 640, 1, a); stroke([[0, -900], [0, 0]], '#8a8e9a', 6); piece(spline([[-58, 0], [58, 0], [66, 200], [52, 320], [-52, 320], [-66, 200]], true, 8), '#c8243c', { raw: true, lw: 2.8, seed: 42410, shade: () => rectP(-70, 96, 140, 46, '#fbfaf2', { seed: 42411, line: false }) }); txt('БОЛЬ', 0, 132, 34, { font: 'Inter Black', col: '#1c1512', maxW: 110 }); pop();                      // груша
  [[-40, 90, '#ff6ab0'], [-120, 70, '#6ad0ff']].forEach(([x, r, c], i) => { ellP(x, FLOOR - r + 6, r, r, c, { seed: 42420 + i, lw: 2.6 }); dot(x - r * 0.35, FLOOR - r * 1.35, r * 0.16, '#ffffff', 0.7); });
  push(1130, FLOOR); rectP(-70, -330, 160, 330, '#e8ecf4', { seed: 42430, lw: 2.6 }); rectP(-44, -240, 96, 70, '#5a6a8a', { seed: 42431, lw: 1.6 }); piece(spline([[-54, -330], [-60, -500], [-20, -540], [40, -540], [76, -500], [70, -330]], true, 6), 'rgba(110,190,255,0.75)', { raw: true, lw: 2.4, seed: 42432 }); for (let i = 0; i < 5; i++) dot(-30 + (i * 29) % 80, -345 - ((t * 60 + i * 44) % 160), 7, '#ffffff', 0.7); pop();      // кулер
}
function orangesOnBox(t) { [[1085, 0], [1130, 1]].forEach(([x, i]) => orangeP(x, BOXY - 32, 0.95, i)); }
function gymFg(t) { push(-10, 2150); ellP(0, 0, 150, 140, '#2a2a38', { seed: 42500, lw: 3.4 }); stroke(spline([[-80, -100], [-70, -220], [70, -220], [80, -100]], false, 8), '#2a2a38', 34); txt('16', 0, 26, 90, { font: 'Inter Black', col: '#ffd23a' }); pop();
  push(1090, 2190, 1, 0.12); rectP(-150, -150, 260, 300, '#ff8ab0', { seed: 42510, lw: 3 }); [-60, 20, 60].forEach((x, i) => stroke([[x, -150], [x, 150]], '#ffffff', 12)); pop(); }
function gymLight(t) { lightmap(AMB, () => { radial(300, 1200, 800, 'rgba(255,240,225,1)', 0.95); radial(860, 1150, 720, 'rgba(255,235,220,1)', 0.95); radial(930, 440, 480, 'rgba(255,170,230,1)', 0.6); radial(300, 640, 640, 'rgba(210,205,255,1)', 0.7); radial(540, 1720, 900, 'rgba(220,210,255,1)', 0.5); }); }

// ------------------------------------------------------------------ вставки: деревянная доска с дольками
function plankBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#c98a4a', { seed, line: false, step: 80, shade: () => { for (let y = -100, k = 0; y < 2100; y += 190, k++) { rectP(-100, y, 1280, 184, ['#d0924e', '#c4843f', '#cb8c49'][k % 3], { seed: seed + 1 + k, line: false }); stroke([[-100, y + 186], [1180, y + 186]], '#7a4a1e', 7); const r = rng(seed + 20 + k); for (let i = 0; i < 6; i++) { const yy = y + 20 + r() * 140; stroke(spline([[-100, yy], [300, yy + r() * 16 - 8], [760, yy + r() * 16 - 8], [1180, yy]], false, 10), '#a86a30', 2.6, { a: 0.6 }); } } } });
  [[90, 330, 1.7, 0.3], [1010, 420, 1.5, 1], [60, 1560, 1.8, 2], [1020, 1620, 1.6, 0.7]].forEach(([x, y, s, r], i) => i % 2 ? orangeP(x, y, s, r - 1) : halfOrange(x, y, s, r));
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 260, 540, 900, 1150); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(50,20,0,0.5)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function spoonsIns(t, c) {                                           // стакан 250 мл: кола — 6 ложек, апельсиновый сок — 5
  if (!c.fg) plankBg(42600, t); if (c.bg) return;
  push(540, 400, 1, -0.02); card(0, 0, 760, 110, 0, 42601, '#fbfaf2'); txt('САХАР В СТАКАНЕ, 250 МЛ', 0, 16, 44, { font: 'Inter Black', col: '#1c1512', maxW: 700 }); pop();
  [[300, c.cola, 6, '#4a1c14', 'КОЛА', 1, c.six], [780, c.oj, 5, '#ffa52a', 'СОК', 0, c.five]].forEach(([x, t0, n, col, name, fz, tn], j) => { if (t < t0 - 0.3) return;
    push(x, 850, popK(t, t0 - 0.3, 0.3), j ? 0.025 : -0.025); card(0, 0, 450, 730, 0, 42602 + j, j ? '#fff3c8' : '#ffe0dc'); txt(name, 0, -290, 56, { font: 'Inter Black', col: j ? '#c86a0a' : '#c8243c' }); drinkGlass(0, -140, 1.05, col, { fizz: fz ? t : 0 });
    for (let i = 0; i < n; i++) { const k = popK(t, tn - 0.15 + i * 0.09, 0.18); if (k > 0) sugarSpoon(-140 + (i % 2) * 180, 60 + Math.floor(i / 2) * 82, 1.02 * k); }
    if (t > tn) { push(0, 320, popK(t, tn, 0.25)); txt(n + ' ложек', 0, 16, 52, { font: 'Inter Black', col: '#1c1512', maxW: 400 }); pop(); } pop(); });
  label(540, 1286, 'USDA FoodData Central', 0, '#f4e6a8', -0.02, 30);
}
function whoIns(t, c) {                                              // ВОЗ: сахар в соке — «свободный», как в газировке
  if (!c.fg) plankBg(42620, t); if (c.bg) return;
  push(540, 800, 1, -0.02); card(0, 0, 880, 860, 0, 42621, '#fbfaf2'); txt('ВСЕМИРНАЯ ОРГАНИЗАЦИЯ', 0, -350, 42, { font: 'Inter Black', col: '#2a6ac8', maxW: 800 }); txt('ЗДРАВООХРАНЕНИЯ', 0, -298, 42, { font: 'Inter Black', col: '#2a6ac8', maxW: 800 }); stroke([[-380, -262], [380, -262]], '#2a6ac8', 5);
  txt('свободные сахара:', 0, -205, 40, { font: 'Inter Black', col: '#1c1512', maxW: 800 });
  if (t > c.insok - 0.3) { push(-210, 20, popK(t, c.insok - 0.3, 0.3)); drinkGlass(0, 0, 1.3, '#ffa52a'); txt('сок', 0, 200, 46, { font: 'Inter Black', col: '#c86a0a' }); pop(); }
  if (t > c.same - 0.1) { push(0, 20, popK(t, c.same - 0.1, 0.3)); txt('=', 0, 40, 130, { font: 'Inter Black', col: '#c8243c' }); pop(); }
  if (t > c.soda - 0.4) { push(210, 20, popK(t, c.soda - 0.4, 0.3)); drinkGlass(0, 0, 1.3, '#4a1c14', { fizz: t }); txt('газировка', 0, 200, 46, { font: 'Inter Black', col: '#6a2a1a', maxW: 330 }); pop(); }
  if (t > c.free - 0.1) { push(0, 330, popK(t, c.free - 0.1, 0.3), -0.03); rectP(-330, -46, 660, 92, 'rgba(0,0,0,0)', { raw: true, lc: '#c8241c', lw: 8, tex: false, seed: 42625 }); txt('ОДНА КАТЕГОРИЯ', 0, 18, 52, { font: 'Inter Black', col: '#c8241c', maxW: 600 }); pop(); }
  pop(); tape(540, 372, 150, 0.04, 42622); label(300, 1290, 'ВОЗ, 2015', 0, '#f4e6a8', -0.04, 32);
}
function tankIns(t, c) {                                             // бак без воздуха до года → вкус пропадает → возвращают ароматом
  if (!c.fg) plankBg(42640, t); if (c.bg) return;
  push(330, 790, 1, -0.02); card(0, 0, 540, 860, 0, 42641, '#e4ecf6'); txt('США', 0, -360, 50, { font: 'Inter Black', col: '#2a5a8a' }); juiceTank(0, 20, 1.15, t);
  if (t > c.noair - 0.1) { push(0, 372, popK(t, c.noair - 0.1, 0.3)); txt('БЕЗ ВОЗДУХА', 0, 14, 44, { font: 'Inter Black', col: '#1c1512', maxW: 480 }); pop(); }
  if (t > c.lost - 0.2) for (let i = 0; i < 4; i++) { const k = (t * 0.6 + i * 0.25) % 1; stroke(spline([[-90 + i * 60, -330 - k * 120], [-75 + i * 60, -365 - k * 120], [-95 + i * 60, -400 - k * 120]], false, 6), '#ff9a1a', 7, { a: (1 - k) * 0.9 }); } pop();
  if (t > c.year - 0.35) { push(810, 520, popK(t, c.year - 0.35, 0.3), 0.04); card(0, 0, 400, 330, 0, 42643, '#fbfaf2'); rectP(-200, -165, 400, 70, '#c8243c', { seed: 42644, line: false }); txt('ДО', 0, -40, 44, { font: 'Inter Black', col: '#1c1512' }); txt('1 ГОДА', 0, 70, 92, { font: 'Inter Black', col: '#c8243c', maxW: 350 }); pop(); }
  if (t > c.back - 0.1) { push(810, 960, popK(t, c.back - 0.1, 0.3), -0.03); card(0, 0, 400, 430, 0, 42646, '#fff3c8'); rectP(-46, -120, 92, 150, '#ff9a1a', { seed: 42647, lw: 2.6 }); rectP(-24, -160, 48, 44, '#5a3a1a', { seed: 42648, lw: 2 }); halfOrange(0, -44, 0.9); if (t > c.aroma) { const k = ((t - c.aroma) * 1.6) % 1; dot(-100, -100 + k * 130, 9, '#ff9a1a', 1 - k * 0.5); dot(100, -60 + k * 110, 7, '#ff9a1a', 1 - k * 0.5); }
    txt('апельсиновый', 0, 92, 40, { font: 'Inter Black', col: '#1c1512', maxW: 350 }); txt('АРОМАТ', 0, 160, 60, { font: 'Inter Black', col: '#c86a0a', maxW: 350 }); pop(); }
  label(330, 1290, 'ABC News, 2011', 0, '#f4e6a8', -0.03, 30);
}
function drinkIns(t, c) {                                            // что делать: вода, апельсин целиком, сок — 150 мл
  if (!c.fg) plankBg(42660, t); if (c.bg) return;
  [[430, c.voda, 'ВОДА', 'сколько хочется', '#dff0ff'], [765, c.whole, 'АПЕЛЬСИН', 'ешь целиком', '#ffe8c4'], [1100, c.small, 'СОК', '150 мл в день', '#fff3c8']].forEach(([y, t0, a, b, col], i) => { if (t < t0 - 0.25) return;
    push(540, y, popK(t, t0 - 0.25, 0.3), (i % 2 - 0.5) * 0.04); card(0, 0, 860, 290, 0, 42661 + i, col); if (i === 0) drinkGlass(-290, 0, 1.0, '#8ad0ff', { f: 0.85 }); if (i === 1) { orangeP(-330, 10, 1.7); halfOrange(-235, 40, 1.4); } if (i === 2) drinkGlass(-290, 24, 0.7, '#ffa52a', { f: 0.8 });
    txt(a, 120, -10, 76, { font: 'Inter Black', col: ['#2a6ac8', '#c86a0a', '#c8243c'][i], maxW: 500 }); txt(b, 120, 70, 46, { font: 'Inter Black', col: '#1c1512', maxW: 500 }); pop(); });
  label(820, 1296, 'NHS, Великобритания', 0, '#f4e6a8', 0.03, 28);
}
