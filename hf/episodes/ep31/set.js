/* Эп. 31 «Инкогнито тебя прячет?» — декорация: ночной домашний «офис» в углу комнаты: стол, рабочий ноутбук с наклейкой «ПРОПУСК», лампа, кружка «РАБОТНИК МЕСЯЦА» (лор),
   фиолетовая LED-лента, окно с ночным городом и мигающей вышкой связи. Том сидит на книжной полке ЗА спиной Никиты («я сижу сзади») и сталкивает статуэтку.
   Финал: на столе вибрирует телефон «ШЕФ». 2.5D: город 2.4, стена с полкой 1.35, стол и герои 1.0, край кресла 0.6. */

const DESK = 1150, SHELF = 820, LAPX = 760, INK = '#2a2236';
/* ---------- реквизит */
function hatGlasses(x, y, s, col = '#e8e2f2') { push(x, y, s); piece([[-70, -10], [70, -10], [50, -24], [30, -70], [-30, -70], [-50, -24]], col, { raw: true, lw: 2 }); rectP(-90, -14, 180, 14, col, { seed: 31001, raw: true, lw: 2 });
  ellP(-36, 30, 26, 20, 'rgba(0,0,0,0)', { seed: 31002, lw: 6, raw: true }); ellP(36, 30, 26, 20, 'rgba(0,0,0,0)', { seed: 31003, lw: 6, raw: true }); stroke([[-10, 28], [10, 28]], '#1c1512', 5);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 8 / S; ctx.beginPath(); ctx.ellipse(-36, 30, 26, 20, 0, 0, 6.3); ctx.moveTo(62, 30); ctx.ellipse(36, 30, 26, 20, 0, 0, 6.3); ctx.stroke(); ctx.restore(); pop(); }
function laptopP(x, y, s, t, o = {}) {
  push(x, y, s); piece([[-200, 0], [200, 0], [230, 24], [-230, 24]], '#9aa0aa', { seed: 31010, lw: 2.4 });                     // клавиатура
  rectP(-190, -270, 380, 270, '#2a2a30', { seed: 31011, lw: 2.6 }); rectP(-172, -252, 344, 234, o.double ? '#1a1424' : '#20202a', { seed: 31012, line: false, tex: false, shade: () => {
    rectP(-172, -252, 344, 30, '#3a3448', { seed: 31013, line: false, tex: false }); for (let i = 0; i < (o.double ? 2 : 1); i++) rectP(-160 + i * 90, -246, 80, 20, '#5a5070', { seed: 31014 + i, line: false, tex: false });
    hatGlasses(0, -150, o.double ? 0.55 : 0.75); if (o.double) hatGlasses(0, -150, 0.3, '#c8b8ff');
    txt(o.double ? 'Инкогнито × 2' : 'Режим инкогнито', 0, -66, 22, { font: 'Inter Black', col: '#e8e2f2', maxW: 320 }); rectP(-120, -50, 240, 22, '#3a3448', { seed: 31016, line: false, tex: false });
    txt('как попросить повышение', 0, -38, 14, { font: 'Inter', weight: 800, col: '#c8c2d8', maxW: 230 }); } });
  push(120, -40, 1, 0.1); rectP(-50, -16, 100, 32, '#ffd23a', { seed: 31017, lw: 1.4 }); txt('ПРОПУСК', 0, 4, 14, { font: 'Inter Black', col: '#1c1512' }); pop();
  glowAdd(0, -140, 260, 'rgba(170,150,255,1)', 0.45); pop(); }
function chiefPhone(x, y, s, t, ring) { const sh = ring ? Math.sin(t * 60) * 4 : 0; push(x + sh, y, s, -0.1); rectP(-50, -90, 100, 180, '#1c1c22', { seed: 31020, lw: 2.2 });
  rectP(-42, -80, 84, 160, ring ? '#2a7a4a' : '#101016', { seed: 31021, line: false, tex: false, shade: () => { if (ring) { txt('ШЕФ', 0, -30, 26, { font: 'Inter Black', col: '#fbfaf2' }); ellP(0, 40, 22, 22, '#5aff8a', { seed: 31022, lw: 1.4 }); } } });
  if (ring) { glowAdd(0, 0, 120, 'rgba(90,255,140,1)', 0.5); for (let i = 0; i < 2; i++) stroke(spline([[60 + i * 16, -40], [74 + i * 16, 0], [60 + i * 16, 40]], false, 5), '#5aff8a', 4); } pop(); }
function figurine(x, y, s, rot) { push(x, y, s, rot); piece([[-20, 0], [20, 0], [14, -40], [-14, -40]], '#d8a83a', { seed: 31030, lw: 1.8 }); ellP(0, -56, 18, 18, '#d8a83a', { seed: 31031, lw: 1.8 }); txt('★', 0, -18, 18, { font: 'Inter Black', col: '#8a5a1a' }); pop(); }
function mugBoss(x, y, s, t) { push(x, y, s); rectP(-44, -90, 88, 90, '#fbfaf2', { seed: 31035, lw: 2.2, shade: () => { txt('РАБОТНИК', 0, -56, 15, { font: 'Inter Black', col: '#c8243c' }); txt('МЕСЯЦА', 0, -36, 15, { font: 'Inter Black', col: '#c8243c' }); } }); stroke([[44, -70], [66, -62], [66, -30], [44, -22]], '#fbfaf2', 9);
  const ph = (t * 0.7) % 1; stroke(spline([[0, -100 - ph * 60], [14, -120 - ph * 60], [0, -140 - ph * 60]], false, 5), '#ffffff', 5, { a: 0.5 * (1 - ph) }); pop(); }
/* ---------- город (d 2.4) */
function nightTown(t) {
  rectP(-400, -300, 1800, 1700, '#121a3a', { seed: 31100, line: false, shade: () => {
    rectP(-400, 500, 1800, 900, '#22285a', { seed: 31101, line: false, a: 0.7 }); const r = rng(31102); for (let i = 0; i < 60; i++) dot(-380 + r() * 1760, -280 + r() * 700, 1.6, '#e8eaff', 0.4 + 0.5 * r());
    ellP(300, 150, 44, 44, '#f6f0d8', { seed: 31103, lw: 1.4 }); glowAdd(300, 150, 170, 'rgba(240,230,210,1)', 0.3);
    push(980, 1000); stroke([[-60, 0], [0, -620], [60, 0]], '#3a3a5a', 8); for (let k = 1; k < 6; k++) stroke([[-60 + k * 10, -k * 110], [60 - k * 10, -k * 110]], '#3a3a5a', 5); const on = (t * 1.5 % 1) < 0.5; dot(0, -630, 10, on ? '#ff3a3a' : '#5a1a1a'); if (on) glowAdd(0, -630, 60, 'rgba(255,60,60,1)', 0.6); pop();   // вышка связи
    for (let i = 0; i < 8; i++) { const bx = -360 + i * 210, bh = 300 + (i * 131 % 260); rectP(bx, 1050 - bh, 190, bh + 200, ['#1e1e3a', '#262446', '#1a1a34'][i % 3], { seed: 31120 + i, lw: 1.4, shade: () => { const q = rng(31140 + i); for (let yy = 1050 - bh + 24; yy < 1100; yy += 40) for (let xx = bx + 14; xx < bx + 180; xx += 34) if (q() < 0.4) rectP(xx, yy, 16, 22, q() < 0.6 ? '#ffd27a' : '#9a8aff', { seed: 31200 + xx + yy, line: false, tex: false }); } }); }
  } });
}
/* ---------- стена (d 1.35): окно, LED, постеры, полка с Томом */
function officeWall(t) {
  rectP(-400, -300, 1800, 2100, INK, { seed: 31300, line: false, step: 70, shade: () => { for (let x = -400; x < 1400; x += 90) stroke([[x, -300], [x, 1800]], '#30283e', 3); } });   // вагонка
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(640, 260, 520, 560); ctx.restore();
  [[630, 250, 540, 20], [630, 250, 20, 590], [1150, 250, 20, 590], [620, 820, 560, 26], [895, 260, 10, 560]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#4a4058', { seed: 31310 + i, lw: 1.8 }));
  for (let i = 0; i < 30; i++) { const hue = (t * 40 + i * 12) % 360; rectP(-400 + i * 60, 200, 60, 10, `hsl(${hue},90%,62%)`, { seed: 31320, line: false, tex: false }); } glowAdd(500, 205, 900, 'rgba(180,120,255,1)', 0.18);   // LED-лента
  push(200, 460, 1, -0.04); rectP(-130, -170, 260, 340, '#e8584a', { seed: 31330, lw: 2.2, shade: () => { txt('DEADLINE', 0, -110, 34, { font: 'Inter Black', col: '#fbfaf2' }); ellP(0, 20, 70, 70, '#fbfaf2', { seed: 31331, lw: 2 }); stroke([[0, 20], [0, -30]], '#1c1512', 6); stroke([[0, 20], [40, 30]], '#1c1512', 6); } }); pop();   // постер
  push(-150, 420, 1, 0.05); rectP(-100, -120, 200, 240, '#3ab0c8', { seed: 31335, lw: 2.2, shade: () => { ellP(0, -10, 60, 60, '#ffd23a', { seed: 31336, lw: 1.6 }); txt('CHILL', 0, 90, 30, { font: 'Inter Black', col: '#1c1512' }); } }); pop();
  [[1000, 560, '#ffd23a', 'созвон 9:00'], [1060, 650, '#8aff8a', 'отчёт!!!']].forEach(([x, y, c, s], i) => { push(x - 330, y + 200, 1, (i ? 0.08 : -0.06)); rectP(-60, -50, 120, 100, c, { seed: 31340 + i, lw: 1.4 }); txt(s, 0, 4, 18, { font: 'Inter Black', col: '#1c1512', maxW: 110 }); pop(); });   // стикеры на стене
}
/* ---------- стол, полка, кресло (d 1.0) */
function officeMid(t, o = {}) {
  rectP(-400, 1540, 1800, 700, '#3a3040', { seed: 31400, step: 60, shade: () => { for (let y = 1560; y < 2240; y += 50) stroke([[-400, y], [1400, y]], '#30283a', 3); } });
  ellP(500, 1700, 420, 60, '#5a3a7a', { seed: 31401, lw: 2, shade: () => ellP(0, 0, 330, 44, '#6a4a8a', { seed: 31402, line: false }) });   // коврик
  // полка за Никитой (на ней Том)
  rectP(380, SHELF, 400, 26, '#8a5a3a', { seed: 31410, lw: 2.2 }); stroke([[400, SHELF + 26], [400, SHELF + 90]], '#6a4a2a', 8); stroke([[760, SHELF + 26], [760, SHELF + 90]], '#6a4a2a', 8);
  [[400, '#c8343c', 120], [434, '#3a6ac8', 140], [466, '#e8c83a', 110], [496, '#3ab08a', 130]].forEach(([x, c, h], i) => rectP(x, SHELF - h, 30, h, c, { seed: 31411 + i, lw: 1.4 }));
  if (!o.figFall) figurine(720, SHELF, 1, 0); else { const k = clamp(o.figFall); figurine(720 + 60 * k, SHELF + 700 * k * k, 1, 4 * k); }
  push(1240, SHELF); piece([[-30, 0], [30, 0], [24, -50], [-24, -50]], '#c86a3a', { seed: 31415, lw: 1.6 }); blobP([[-50, -50], [-10, -150], [20, -60], [60, -120], [40, -50]], '#3a9a4a', { seed: 31416, lw: 1.6 }); pop();
  // стол
  rectP(420, DESK, 760, 30, '#c8a06a', { seed: 31420, lw: 2.4 }); [460, 1140].forEach((x, i) => rectP(x - 14, DESK + 30, 28, 510, '#2a2a30', { seed: 31421 + i, lw: 2 }));
  push(1080, DESK); stroke([[0, 0], [-40, -200], [20, -280]], '#2a2a30', 10); piece([[0, -300], [80, -260], [50, -230], [-10, -270]], '#ffd23a', { seed: 31425, lw: 2 }); glowAdd(40, -250, 220, 'rgba(255,220,150,1)', 0.55); pop();   // лампа
  laptopP(LAPX, DESK, 0.95, t, { double: o.double }); mugBoss(1000, DESK, 0.9, t); chiefPhone(560, DESK - 14, 0.6, t, o.ring);
  push(950, DESK - 6); ellP(0, 0, 70, 10, '#1c1c22', { seed: 31430, lw: 1.6 }); stroke(spline([[-60, -4], [-50, -60], [50, -60], [60, -4]], false, 6), '#1c1c22', 8); pop();   // наушники
  push(250, 1540); rectP(-160, -480, 320, 80, '#c8243c', { seed: 31440, lw: 2.4 }); rectP(-170, -160, 340, 60, '#c8243c', { seed: 31441, lw: 2.4 }); stroke([[0, -100], [0, 0]], '#2a2a30', 16); stroke([[-120, 0], [120, 0]], '#2a2a30', 10); pop();   // кресло
}
function officeFg(t) { push(-170, 1500, 1, 0.08); rectP(-120, -700, 200, 900, '#a81c2c', { seed: 31500, lw: 3 }); pop(); }       // край второго кресла
function officeLight(t, o = {}) { lightmap('#a89cc4', () => { radial(LAPX, DESK - 140, 520, 'rgba(180,160,255,1)', 0.85); radial(1110, DESK - 250, 560, 'rgba(255,220,150,1)', 0.8); radial(500, 220, 700, 'rgba(200,120,255,1)', 0.35);
  if (o.ring) radial(560, DESK - 20, 300, 'rgba(90,255,140,1)', 0.5); }); }

// ------------------------------------------------------------------ вставки: тёмный рабочий стол с окнами
function deskBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#1a1430', { seed, line: false, step: 80, shade: () => { const r = rng(seed + 1); for (let i = 0; i < 14; i++) { const x = r() * 1100 - 100, y = r() * 2000 - 100; rectP(x, y, 220, 150, '#262044', { seed: seed + 10 + i, lw: 1.6, a: 0.8, shade: () => rectP(x, y, 220, 22, '#3a3060', { seed: seed + 40 + i, line: false }) }); }
    for (let i = 0; i < 26; i++) txt(r() < 0.5 ? '0101' : '1100', r() * 1080, r() * 1900, 24, { font: "'Courier 10 Pitch'", col: 'rgba(140,120,255,0.35)' }); } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, 'rgba(160,140,255,0.12)'); g.addColorStop(1, 'rgba(0,0,10,0.55)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function incogIns(t, c) {                                             // что пишет сам Chrome
  if (!c.fg) deskBg(31710, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 820, 0, 31711, '#2a2236'); hatGlasses(0, -250, 1.2);
  txt('Режим инкогнито', 0, -120, 50, { font: 'Inter Black', col: '#f2eefa', maxW: 840 });
  if (t > c.see - 0.2) txt('ваши действия могут видеть:', 0, -40, 40, { font: 'Inter Black', col: '#c8c2d8', maxW: 840 });
  [[c.sites, 'сайты'], [c.boss, 'работодатель или учёба'], [c.isp, 'провайдер']].forEach(([tt, s], i) => { if (t < tt - 0.2) return; push(0, 50 + i * 80, popK(t, tt - 0.2, 0.25)); dot(-300, 0, 10, '#ff5a6a'); txt(s, -270, 4, 46, { font: 'Inter Black', col: '#ffd23a', align: 'left', maxW: 600 }); pop(); });
  pop(); label(540, 1260, 'support.google.com · Chrome', 0, '#f4e6a8', 0.02, 30);
}
function suitIns(t, c) {                                              // иск 2020 → соглашение 2024
  if (!c.fg) deskBg(31720, t); if (c.bg) return;
  push(540, 760, 1, 0.01); card(0, 0, 900, 820, 0, 31721, '#fbfaf2'); txt('ИСК ПРОТИВ ГУГЛА', 0, -350, 50, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  if (t > c.y20 - 0.2) { push(-220, -200); rectP(-170, -50, 340, 100, '#e8e2d2', { seed: 31722, lw: 2 }); txt('2020 · иск', 0, 12, 44, { font: 'Inter Black', col: '#1c1512' }); pop(); txt('сбор данных в инкогнито', 0, -90, 38, { font: 'Inter Black', col: '#4a4038', maxW: 840 }); }
  if (t > c.y24 - 0.2) { push(220, 10, popK(t, c.y24 - 0.2, 0.3)); rectP(-200, -50, 400, 100, '#ffd23a', { seed: 31723, lw: 2 }); txt('2024 · договорились', 0, 12, 40, { font: 'Inter Black', col: '#1c1512', maxW: 380 }); pop(); }
  if (t > c.billions - 0.2) { push(0, 150, popK(t, c.billions - 0.2, 0.3)); txt('удалить миллиарды записей', 0, 0, 48, { font: 'Inter Black', col: '#c8243c', maxW: 840 }); pop(); }
  if (t > c.guilt - 0.2) { stampX(-330, 280, 0.6, pr(t, c.guilt - 0.2, c.guilt + 0.2)); txt('вину не признал', -260, 294, 44, { font: 'Inter Black', col: '#1c1512', align: 'left', maxW: 600 }); }
  pop(); label(540, 1260, 'Brown v. Google · AP, 04.2024', 0, '#f4e6a8', -0.02, 30);
}
function hidesIns(t, c) {                                             // от кого на самом деле прячет
  if (!c.fg) deskBg(31730, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 820, 0, 31731, '#fbfaf2'); txt('ИНКОГНИТО ПРЯЧЕТ…', 0, -350, 50, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  if (t > c.one - 0.2) { check(-360, -210, 0.8, pr(t, c.one - 0.2, c.one + 0.2)); txt('от того, кто сядет', -300, -214, 44, { font: 'Inter Black', col: '#2a6a3a', align: 'left', maxW: 660 }); txt('за этот комп после тебя', -300, -160, 36, { font: 'Inter', weight: 800, col: '#4a4038', align: 'left', maxW: 660 }); }
  if (t > c.after - 0.2) txt('история и куки — стираются, когда закрыл окно', 0, -60, 32, { font: 'Inter', weight: 800, col: '#2a5a8a', maxW: 840 });
  [['работодатель', 40], ['провайдер', 120], ['сайты', 200]].forEach(([s, y], i) => { if (t < c.one + 0.6 + i * 0.3) return; stampX(-360, y, 0.5, 1); txt(s, -300, y + 12, 44, { font: 'Inter Black', col: '#c8243c', align: 'left' }); });
  if (t > c.behind - 0.2) { push(300, 210, popK(t, c.behind - 0.2, 0.3), 0.1); rectP(-130, -50, 260, 100, '#ffd23a', { seed: 31732, lw: 2 }); txt('+ кот сзади', 0, 12, 36, { font: 'Inter Black', col: '#1c1512', maxW: 240 }); pop(); }
  pop();
}
function workIns(t, c) {                                              // что делать
  if (!c.fg) deskBg(31740, t); if (c.bg) return;
  push(540, 760, 1, 0.01); card(0, 0, 900, 760, 0, 31741, '#fbfaf2'); txt('КОРОЧЕ', 0, -320, 52, { font: 'Inter Black', col: '#1c1512' });
  [[c.gifts, 'инкогнито — подарки, чужие компы'], [c.personal, 'личное — с личного телефона'], [c.wifi, 'не через рабочий вай-фай']].forEach(([tt, s], i) => { if (t < tt - 0.3) return;
    check(-360, -170 + i * 150, 0.8, pr(t, tt - 0.3, tt + 0.1)); txt(s, -300, -156 + i * 150, 42, { font: 'Inter Black', col: '#1c1512', align: 'left', maxW: 660 }); });
  pop();
}
