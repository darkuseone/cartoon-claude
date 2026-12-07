/* Эп. 34 «Монетка с небоскрёба убьёт?» — декорация: ночная крыша 40-этажки, защитная сетка у края, антенна с красным огнём, бак с водой.
   Никита у сетки с монеткой в руке; Том на вентиляционном коробе следит за монеткой как за мухой — в финале ловит её лапой на лету.
   Внизу — огни города, река с мостом, вертолёт. Лор: на коробе наклейка «ВЕТКЛИНИКА» (эп. 22, 24).
   2.5D: город и небо 2.4, сетка и антенна 1.35, крыша и герои 1.0, край короба у края кадра 0.6. */

const ROOF = 1700, BOX = 1250, NET = '#8a92a8';
/* ---------- реквизит */
function coinP(x, y, s, rot = 0, flip = 1) { push(x, y, s, rot); ctx.scale(Math.max(0.15, Math.abs(flip)), 1); ellP(0, 0, 22, 22, '#e8c04a', { seed: 34001, lw: 2.2, shade: () => { ellP(0, 0, 15, 15, '#f2d46a', { seed: 34002, line: false }); txt('1', 0, 6, 18, { font: 'Inter Black', col: '#a8803a' }); } }); pop(); }
function coinRoll(x, y, s, rot) { push(x, y, s, rot); rectP(-60, -22, 120, 44, '#e8c04a', { seed: 34005, lw: 2.2, shade: () => { for (let i = -50; i < 60; i += 12) stroke([[i, -20], [i, 20]], '#b8902a', 2); } }); ellP(-60, 0, 10, 22, '#f2d46a', { seed: 34006, lw: 1.6 }); ellP(60, 0, 10, 22, '#f2d46a', { seed: 34007, lw: 1.6 }); pop(); }
/* ---------- ночной город сверху (d 2.4) */
function cityBelow(t) {
  rectP(-400, -300, 1800, 1700, '#101438', { seed: 34100, line: false, shade: () => {
    rectP(-400, 300, 1800, 600, '#1c1e4a', { seed: 34101, line: false, a: 0.8 }); const r = rng(34102); for (let i = 0; i < 60; i++) dot(-380 + r() * 1760, -280 + r() * 520, 1.6, '#e8eaff', 0.3 + 0.6 * r());
    ellP(1000, 80, 50, 50, '#f6f0d8', { seed: 34103, lw: 1.4 }); glowAdd(1000, 80, 200, 'rgba(240,230,210,1)', 0.35);
    for (let i = 0; i < 3; i++) { const x = ((i * 640 + t * 18) % 2000) - 400; blobP([[x - 120, 200 + i * 60], [x - 50, 170 + i * 60], [x + 50, 175 + i * 60], [x + 130, 205 + i * 60]], '#2a2c5a', { seed: 34110 + i, line: false, a: 0.8 }); }
    const hx = ((t * 90) % 2200) - 500; push(hx, 260); blobP([[-40, 0], [-20, -20], [30, -18], [50, 0], [0, 10]], '#2a2a3a', { seed: 34115, lw: 1.2 }); stroke([[-60, -26], [60, -26]], '#3a3a4a', 3); dot(0, 12, 4, (t * 3 % 1) < 0.5 ? '#ff4a4a' : '#ffffff'); pop();   // вертолёт
    rectP(-400, 820, 1800, 120, '#1a2a5a', { seed: 34120, line: false, shade: () => { for (let i = 0; i < 20; i++) stroke([[-380 + i * 90, 850 + (i % 3) * 20], [-340 + i * 90, 850 + (i % 3) * 20]], '#ffd27a', 3, { a: 0.4 }); } });   // река
    stroke([[-200, 820], [1300, 800]], '#3a3a5a', 10); for (let i = 0; i < 8; i++) stroke([[-200 + i * 190, 820 - i * 3], [-120 + i * 190, 760 - i * 3], [-40 + i * 190, 818 - i * 3]], '#3a3a5a', 4); for (let i = 0; i < 30; i++) dot(-200 + i * 50, 812 - i * 0.7, 4, '#ffe27a');   // мост с огнями
    for (let i = 0; i < 14; i++) { const bx = -380 + i * 130, bh = 120 + (i * 77 % 160); rectP(bx, 1000 - bh, 110, bh + 400, ['#1c1c3a', '#242046', '#181832'][i % 3], { seed: 34130 + i, lw: 1.2, shade: () => { const q = rng(34150 + i); for (let yy = 1000 - bh + 14; yy < 1300; yy += 26) for (let xx = bx + 10; xx < bx + 100; xx += 22) if (q() < 0.45) rectP(xx, yy, 10, 14, q() < 0.7 ? '#ffd27a' : '#9a8aff', { seed: 34200, line: false, tex: false }); } }); }
    for (let i = 0; i < 6; i++) { const x = ((i * 300 + t * 140) % 1900) - 300; dot(x, 1240, 5, '#fff6c8'); dot(1600 - x, 1260, 5, '#ff4a3a'); }   // машины внизу
  } });
}
/* ---------- сетка, антенна, бак (d 1.35) */
function roofMid(t) {
  push(1050, 1350); stroke([[0, 0], [0, -1150]], '#5a5a66', 16); for (let i = 1; i < 8; i++) stroke([[-30 + i * 2, -i * 140], [30 - i * 2, -i * 140]], '#5a5a66', 6); const on = (t * 0.8 % 1) < 0.4; dot(0, -1160, 14, on ? '#ff3a2a' : '#5a1a1a'); if (on) glowAdd(0, -1160, 120, 'rgba(255,60,40,1)', 0.7); pop();   // антенна
  push(150, 1350); rectP(-150, -460, 300, 360, '#7a8a9a', { seed: 34310, lw: 2.6, shade: () => { for (let y = -440; y < -100; y += 40) stroke([[-150, y], [150, y]], '#6a7a8a', 3); } }); [-120, 120].forEach(x => stroke([[x, -100], [x, 0]], '#4a4a56', 12)); pop();   // бак с водой
  rectP(-400, 1300, 1800, 70, '#5a5a66', { seed: 34320, lw: 2.4 });                                                                     // парапет
  ctx.save(); ctx.strokeStyle = NET; ctx.lineWidth = 2 / S; for (let x = -400; x < 1400; x += 30) { ctx.beginPath(); ctx.moveTo(x, 900); ctx.lineTo(x + 40, 1300); ctx.moveTo(x + 40, 900); ctx.lineTo(x, 1300); ctx.stroke(); } ctx.restore();   // защитная сетка
  for (let x = -400; x < 1400; x += 260) stroke([[x, 880], [x, 1300]], '#4a4a56', 10); stroke([[-400, 890], [1400, 890]], '#4a4a56', 8);
  push(600, 960, 1, 0.02); rectP(-150, -40, 300, 80, '#ffd23a', { seed: 34330, lw: 2 }); txt('НЕ БРОСАТЬ ПРЕДМЕТЫ', 0, 6, 22, { font: 'Inter Black', col: '#1c1512', maxW: 280 }); pop();
}
/* ---------- крыша, короб, мелочи (d 1.0) */
function roofTop(t, o = {}) {
  rectP(-400, ROOF - 340, 1800, 1000, '#4a4a5a', { seed: 34400, step: 60, shade: () => { const r = rng(34401); for (let i = 0; i < 220; i++) dot(-380 + r() * 1760, ROOF - 320 + r() * 900, 3, r() < 0.5 ? '#5a5a6a' : '#3a3a48'); } });   // гравий
  push(900, ROOF); rectP(-160, -(ROOF - BOX), 320, ROOF - BOX, '#8a96a8', { seed: 34410, lw: 2.6, shade: () => { for (let y = -(ROOF - BOX) + 40; y < 0; y += 50) stroke([[-140, y], [140, y]], '#6a7688', 6);
    push(80, -120, 1, 0.08); rectP(-60, -22, 120, 44, '#fbfaf2', { seed: 34411, lw: 1.4 }); txt('ВЕТКЛИНИКА', 0, 4, 14, { font: 'Inter Black', col: '#c8243c' }); pop(); } }); pop();   // вентиляционный короб
  push(120, ROOF - 10); rectP(-70, -70, 140, 70, '#c8343c', { seed: 34420, lw: 2 }); txt('ТЕРМОС', 0, -30, 16, { font: 'Inter Black', col: '#fbfaf2' }); pop();
  push(1180, ROOF - 10); rectP(-60, -40, 120, 40, '#3a6ac8', { seed: 34425, lw: 2 }); pop();
  for (let i = 0; i < 3; i++) { const x = 1150 + i * 50; stroke([[x, ROOF - 50], [x + 6, ROOF - 120]], '#3a8a4a', 4); }
}
function roofFg(t) { push(1280, 1960); rectP(-200, -400, 400, 460, '#6a7688', { seed: 34500, lw: 3 }); pop(); }
function roofLight(t, fn) { lightmap('#7a7ca8', () => { radial(560, 1300, 800, 'rgba(255,220,170,1)', 0.55); radial(1050, 190, 300, 'rgba(255,60,40,1)', 0.35 * ((t * 0.8 % 1) < 0.4 ? 1 : 0.3)); radial(540, 900, 900, 'rgba(150,150,255,1)', 0.3); if (fn) fn(); });
  push(-160, 1600); stroke([[0, 0], [0, -700]], '#2a2a30', 10); piece([[-20, -700], [60, -700], [50, -670], [-10, -670]], '#ffe8a8', { seed: 34510, lw: 1.6 }); glowAdd(20, -680, 300, 'rgba(255,230,170,1)', 0.5); pop(); }

// ------------------------------------------------------------------ вставки: школьная доска с формулами
function boardBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#1e4a3a', { seed, line: false, step: 80, shade: () => { const r = rng(seed + 1);
    ['v = √(2mg / ρSC)', 'F = mg − kv²', 'a → 0', 'h = 40 этажей', 'v ≈ const'].forEach((s, i) => txt(s, 160 + r() * 760, 140 + i * 380, 44, { font: "'Courier 10 Pitch'", col: 'rgba(240,240,230,0.25)' }));
    for (let i = 0; i < 6; i++) stroke([[r() * 1080, r() * 1900], [r() * 1080, r() * 1900]], 'rgba(240,240,230,0.08)', 30); } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, 'rgba(255,255,255,0.04)'); g.addColorStop(1, 'rgba(0,10,5,0.55)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function speedIns(t, c) {                                            // монетка кувыркается и не разгоняется
  if (!c.fg) boardBg(34710, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 840, 0, 34711, '#fbfaf2'); txt('МОНЕТКА В ПОЛЁТЕ', 0, -360, 50, { font: 'Inter Black', col: '#1c1512' });
  const y = -220 + ((t * 0.6) % 1) * 380; coinP(-200, y, 3.2, t * 6, Math.cos(t * 9));
  if (t > c.tumble - 0.2) txt('кувыркается', -200, 230, 40, { font: 'Inter Black', col: '#2a5a8a' });
  if (t > c.air - 0.2) for (let i = 0; i < 4; i++) { const x = -290 + i * 60; stroke([[x, 120], [x, 40]], '#5ab8ff', 8); piece([[x - 14, 40], [x + 14, 40], [x, 14]], '#5ab8ff', { raw: true, line: false }); }
  if (t > c.kmh - 0.3) { push(230, -60, popK(t, c.kmh - 0.3, 0.3)); ellP(0, 0, 130, 130, '#f2ead8', { seed: 34712, lw: 3 }); for (let i = 0; i <= 8; i++) { const a = Math.PI * (0.75 + i * 0.1875); stroke([[Math.cos(a) * 100, Math.sin(a) * 100], [Math.cos(a) * 120, Math.sin(a) * 120]], '#1c1512', 3); }
    const a = Math.PI * (0.75 + 0.6 * sm(pr(t, c.kmh - 0.3, c.kmh + 0.6))) ; stroke([[0, 0], [Math.cos(a) * 95, Math.sin(a) * 95]], '#c8243c', 8); dot(0, 0, 10, '#1c1512'); txt('≈ 40 км/ч', 0, 180, 46, { font: 'Inter Black', col: '#c8243c' }); pop(); }
  if (t > c.any - 0.2) txt('с любой высоты', 230, 230, 36, { font: 'Inter Black', col: '#4a4038', maxW: 380 });
  pop(); label(540, 1320, 'физики о «монетке с небоскрёба»', 0, '#f4e6a8', 0.02, 30);
}
function flickIns(t, c) {                                            // больно — да, убить — нет
  if (!c.fg) boardBg(34720, t); if (c.bg) return;
  push(540, 740, 1, 0.01); card(0, 0, 900, 640, 0, 34721, '#fbfaf2'); txt('ПОПАЛО В ГОЛОВУ', 0, -260, 50, { font: 'Inter Black', col: '#1c1512' });
  if (t > c.hurt - 0.2) { check(-330, -120, 0.8, pr(t, c.hurt - 0.2, c.hurt + 0.2)); txt('больно', -260, -106, 56, { font: 'Inter Black', col: '#1c1512', align: 'left' }); }
  if (t > c.kill - 0.2) { stampX(-330, 40, 0.7, pr(t, c.kill - 0.2, c.kill + 0.2)); txt('убить', -260, 54, 56, { font: 'Inter Black', col: '#c8243c', align: 'left' }); }
  pop(); if (t > c.flick) { push(540, 1200, popK(t, c.flick, 0.3), -0.03); ransom('ЩЕЛБАН С НЕБА', 0, 0, 90, 34725, { reveal: 1, pop: true }); pop(); }
}
function dangerIns(t, c) {                                           // ручка и телефон — калечат
  if (!c.fg) boardBg(34730, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 780, 0, 34731, '#fbfaf2'); txt('А ВОТ ЭТО — ОПАСНО', 0, -330, 50, { font: 'Inter Black', col: '#c8243c', maxW: 840 });
  if (t > c.pen - 0.3) { push(-200, -60, popK(t, c.pen - 0.3, 0.3), 0.3); rectP(-12, -150, 24, 260, '#2a5ac8', { seed: 34732, lw: 2 }); piece([[-12, 110], [12, 110], [0, 150]], '#c8ccd4', { raw: true, lw: 1.6 }); pop(); txt('ручка — дротик', -200, 170, 40, { font: 'Inter Black', col: '#1c1512', maxW: 400 }); }
  if (t > c.phone - 0.3) { push(220, -60, popK(t, c.phone - 0.3, 0.3), -0.2); rectP(-70, -130, 140, 260, '#20242c', { seed: 34733, lw: 2.4 }); rectP(-58, -116, 116, 220, '#3a4a6a', { seed: 34734, line: false }); pop(); txt('телефон — кирпич', 220, 170, 40, { font: 'Inter Black', col: '#1c1512', maxW: 400 }); }
  if (t > c.maim - 0.2) { push(0, 280, popK(t, c.maim - 0.2, 0.3)); rectP(-260, -46, 520, 92, '#ffd23a', { seed: 34735, lw: 2 }); txt('могут покалечить', 0, 12, 44, { font: 'Inter Black', col: '#1c1512', maxW: 480 }); pop(); }
  pop();
}
