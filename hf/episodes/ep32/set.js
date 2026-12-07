/* Эп. 32 «Хрустеть пальцами — будет артрит?» — декорация: ночная прачечная самообслуживания, 2:15. Ряд стиральных машин крутит бельё,
   Том спит на тёплой машине (она вибрирует — Тома потряхивает), Никита на пластиковом стуле ждёт стирку и хрустит пальцами.
   За витриной — мокрая ночная улица и неон. Лор: на доске объявлений «ПОТЕРЯН НОСОК» и визитка «ВЕТКЛИНИКА» (эп. 22, 24).
   2.5D: улица 2.4, стена с витриной 1.35, машины и герои 1.0, корзина с бельём у края 0.6. */

const WASH = 1150, SEAT = 1395, WC = '#e8eef2';
/* ---------- реквизит */
function washer(x, y, s, t, seed, o = {}) {                          // стиральная машина: барабан крутится, бельё кувыркается
  push(x, y, s); rectP(-120, 0, 240, 390, WC, { seed, lw: 2.6, shade: () => { rectP(-110, 10, 220, 44, '#cfd8de', { seed: seed + 1, line: false }); dot(70, 32, 8, o.on ? '#5aff8a' : '#8a8a8a'); if (o.on) glowAdd(70, 32, 30, 'rgba(90,255,140,1)', 0.6);
    rectP(-90, 20, 100, 22, '#1c2a30', { seed: seed + 2, line: false }); txt(o.timer || '0:42', -40, 32, 16, { font: "'Courier 10 Pitch'", col: '#7aff8a' }); } });
  ellP(0, 210, 92, 92, '#b8c4cc', { seed: seed + 3, lw: 2.6 }); ellP(0, 210, 72, 72, '#2a3a4a', { seed: seed + 4, lw: 2.2, shade: () => {
    if (o.on) { const a = t * 5 + seed; for (let i = 0; i < 4; i++) { const b = a + i * 1.6; ellP(Math.cos(b) * 34, 210 + Math.sin(b) * 34, 26, 16, o.cols?.[i % 3] ?? ['#e85a5a', '#5ab8ff', '#ffd23a'][i % 3], { seed: seed + 10 + i, lw: 1.4, tex: false }); } }
    ellP(0, 210, 64, 64, 'rgba(200,230,255,0.25)', { seed: seed + 5, raw: true, line: false, tex: false }); stroke([[-40, 170], [-14, 150]], '#ffffff', 6, { a: 0.6 }); } });
  pop(); }
function handIcon(x, y, s, sd, col, o = {}) { push(x, y, s, 0, sd); blobP([[-50, 0], [-54, -70], [54, -70], [50, 0], [30, 40], [-30, 40]], col, { seed: 32001, lw: 2.6 });
  [[-40, -70], [-14, -70], [12, -70], [38, -70]].forEach(([fx, fy], i) => { push(fx, fy); rectP(-11, -[70, 92, 88, 66][i], 22, [70, 92, 88, 66][i] + 6, col, { seed: 32002 + i, lw: 2.2 }); if (o.crack) [-30, -60].forEach(k => stroke([[-8, k], [8, k]], '#c8243c', 3)); pop(); });
  push(56, -20, 1, -0.7); rectP(-12, -60, 24, 64, col, { seed: 32008, lw: 2.2 }); pop(); pop(); }
function laundryBasket(x, y, s) { push(x, y, s); piece([[-110, 0], [110, 0], [96, -150], [-96, -150]], '#3a8ac8', { seed: 32010, lw: 2.4, shade: () => { for (let i = -80; i <= 80; i += 32) stroke([[i, -20], [i * 0.9, -130]], '#2a6aa8', 5); } });
  [[-60, '#f2a8b8'], [0, '#ffd23a'], [60, '#a8e8b8']].forEach(([a, c], i) => blobP([[a - 50, -150], [a - 20, -200], [a + 30, -190], [a + 50, -150]], c, { seed: 32011 + i, lw: 1.8 })); pop(); }
/* ---------- мокрая ночная улица (d 2.4) */
function wetStreet(t) {
  rectP(-400, -300, 1800, 1700, '#141a3a', { seed: 32100, line: false, shade: () => {
    for (let i = 0; i < 6; i++) { const bx = -360 + i * 300, bh = 500 + (i * 97 % 200); rectP(bx, 1000 - bh, 260, bh + 200, ['#22264a', '#2a2050', '#1c2440'][i % 3], { seed: 32110 + i, lw: 1.4, shade: () => { const q = rng(32130 + i); for (let yy = 1000 - bh + 30; yy < 1060; yy += 48) for (let xx = bx + 20; xx < bx + 240; xx += 40) if (q() < 0.4) rectP(xx, yy, 20, 26, '#ffd27a', { seed: 32200 + xx + yy, line: false, tex: false }); } }); }
    rectP(-400, 1000, 1800, 400, '#20243a', { seed: 32101, line: false, shade: () => { for (let i = 0; i < 12; i++) stroke([[-400 + i * 160, 1060 + (i % 3) * 40], [-340 + i * 160, 1060 + (i % 3) * 40]], '#ffd27a', 4, { a: 0.4 }); } });   // мокрый асфальт с бликами
    push(980, 1000); stroke([[0, 0], [0, -560]], '#2a2a30', 14); piece([[-30, -560], [60, -560], [40, -520], [-10, -520]], '#ffe8a8', { seed: 32140, lw: 1.6 }); glowAdd(20, -530, 220, 'rgba(255,220,150,1)', 0.5); pop();   // фонарь
    const cx = ((t * 380) % 2600) - 600; push(cx, 1040); rectP(-150, -70, 300, 70, '#c8343c', { seed: 32150, lw: 2 }); glowAdd(160, -30, 160, 'rgba(255,240,190,1)', 0.6); pop();   // машина
    for (let i = 0; i < 40; i++) { const r = rng(32160 + i), x = r() * 1600 - 300, ph = (t * 1.6 + r()) % 1; stroke([[x, -200 + ph * 1400], [x - 6, -170 + ph * 1400]], '#9ab8e8', 2, { a: 0.5 }); }   // дождь
  } });
}
/* ---------- стена с витриной (d 1.35) */
function laundryWall(t) {
  rectP(-400, -300, 1800, 2100, '#f2c84a', { seed: 32300, line: false, step: 70, shade: () => { for (let y = 900; y < 1800; y += 60) for (let x = -400 + (y / 60 % 2) * 60; x < 1400; x += 120) rectP(x, y, 60, 60, '#e8b83a', { seed: 32301, line: false, a: 0.5, tex: false }); } });   // жёлтая стена, плитка шашкой внизу
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(-200, 260, 760, 600); ctx.restore();
  [[-210, 250, 780, 20], [-210, 850, 780, 26], [170, 260, 12, 590], [550, 250, 20, 626]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#3a4a5a', { seed: 32310 + i, lw: 1.8 }));
  const on = (Math.floor(t * 2) % 7) !== 3; push(180, 330); txt('ЯАНЧЕЧАРП 24', 0, 0, 44, { font: 'Inter Black', col: on ? '#ff4a8a' : '#6a2a4a' }); if (on) glowAdd(0, 0, 300, 'rgba(255,60,140,1)', 0.35); pop();   // неон изнутри — задом наперёд
  push(830, 520, 1, 0.02); rectP(-200, -170, 400, 340, '#b8885a', { seed: 32320, lw: 2.4, shade: () => {                                // доска объявлений
    [[-120, -90, '#fbfaf2', 'ПОТЕРЯН НОСОК'], [70, -100, '#ffd23a', 'СУШКА 2$'], [-110, 50, '#bfe3ff', 'НЕ ПЕРЕГРУЖАТЬ!'], [90, 60, '#fbfaf2', 'ВЕТКЛИНИКА']].forEach(([x, y, c, s], i) => {
      push(x, y, 1, (i % 2 ? 0.06 : -0.05)); rectP(-80, -44, 160, 88, c, { seed: 32321 + i, lw: 1.4 }); txt(s, 0, 4, 18, { font: 'Inter Black', col: i === 3 ? '#c8243c' : '#1c1512', maxW: 140 }); pin(0, -38); pop(); }); } }); pop();
  clockP(1180, 330, 56, 2, 15, t);
  push(1200, 900); rectP(-90, -320, 180, 320, '#c8343c', { seed: 32330, lw: 2.4, shade: () => { txt('ПОРОШОК', 0, -280, 22, { font: 'Inter Black', col: '#fbfaf2' }); for (let i = 0; i < 6; i++) rectP(-70 + (i % 3) * 50, -240 + Math.floor(i / 3) * 80, 40, 60, ['#5ab8ff', '#ffd23a', '#8aff8a'][i % 3], { seed: 32331 + i, lw: 1.2 }); } }); pop();   // автомат с порошком
}
/* ---------- машины, стулья, пол (d 1.0) */
function laundryMid(t, o = {}) {
  rectP(-400, 1540, 1800, 700, '#d8dce4', { seed: 32400, step: 60, shade: () => { for (let y = 1540; y < 2240; y += 80) for (let x = -400 + (y / 80 % 2) * 80; x < 1400; x += 160) rectP(x, y, 80, 80, '#c0c6d0', { seed: 32401, line: false, tex: false }); } });
  [[600, '0:42'], [860, '0:17'], [1120, '1:05']].forEach(([x, tm], i) => washer(x, WASH, 1, t + i * 0.7, 32410 + i * 20, { on: true, timer: tm }));
  rectP(470, WASH - 8, 780, 12, '#c8d2d8', { seed: 32470, lw: 1.6 });
  push(310, SEAT); rectP(-140, -10, 280, 30, '#3ab08a', { seed: 32480, lw: 2.2 }); rectP(-140, -330, 280, 40, '#3ab08a', { seed: 32481, lw: 2.2 }); [-110, 110].forEach(x => stroke([[x, 20], [x * 1.1, 150]], '#8a8a96', 8)); pop();   // пластиковый стул
  push(20, SEAT); rectP(-120, -10, 240, 30, '#3ab08a', { seed: 32482, lw: 2.2 }); pop();
  if (o.sock !== false) { push(380, 1600, 1, 0.3); piece([[-20, -40], [10, -40], [10, 10], [40, 20], [36, 40], [-20, 30]], '#e85a8a', { seed: 32490, lw: 1.8 }); pop(); }   // одинокий носок
  push(20, SEAT - 10); rectP(-30, -60, 60, 60, '#fbfaf2', { seed: 32491, lw: 1.8 }); txt('ЧАЙ', 0, -30, 14, { font: 'Inter Black', col: '#c8243c' }); pop();   // стаканчик на стуле
}
function laundryFg(t) { laundryBasket(-60, 1990, 1.2); }
function tubeLight(t) { return (Math.floor(t * 9) % 23) === 0 ? 0.55 : 1; }                        // мигающая лампа дневного света
function laundryLight(t, fn) { const k = tubeLight(t); lightmap('#b8b4c8', () => { radial(700, 400, 900, 'rgba(240,250,255,1)', 0.9 * k); radial(180, 380, 500, 'rgba(255,60,140,1)', 0.3); radial(800, 1400, 700, 'rgba(255,240,220,1)', 0.35); if (fn) fn(); });
  push(700, 160); rectP(-260, -10, 520, 20, k > 0.9 ? '#f6fbff' : '#a8b0b8', { seed: 32510, lw: 1.6 }); if (k > 0.9) glowAdd(0, 0, 400, 'rgba(230,245,255,1)', 0.5); pop(); }

// ------------------------------------------------------------------ вставки: миллиметровка (медкарта)
function gridBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#eaf4f8', { seed, line: false, step: 80, shade: () => { for (let x = -100; x < 1200; x += 30) stroke([[x, -100], [x, 2100]], '#b8dce8', x % 150 ? 1 : 2.4); for (let y = -100; y < 2100; y += 30) stroke([[-100, y], [1200, y]], '#b8dce8', y % 150 ? 1 : 2.4); } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(10,30,50,0.45)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function ungerIns(t, c) {                                            // доктор Ангер: 60 лет, только левая рука
  if (!c.fg) gridBg(32710, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 840, 0, 32711, '#fbfaf2'); txt('ОПЫТ ДЛИНОЙ 60 ЛЕТ', 0, -360, 50, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  handIcon(-200, -40, 1.1, -1, '#f0dcc8', { crack: t > c.left }); txt('ЛЕВАЯ', -200, 110, 40, { font: 'Inter Black', col: '#c8243c' }); if (t > c.left - 0.2) txt('хрустел', -200, 160, 34, { font: 'Inter', weight: 800, col: '#4a4038' });
  handIcon(200, -40, 1.1, 1, '#f0dcc8'); txt('ПРАВАЯ', 200, 110, 40, { font: 'Inter Black', col: '#2a5a8a' }); if (t > c.compare - 0.2) txt('для сравнения', 200, 160, 34, { font: 'Inter', weight: 800, col: '#4a4038', maxW: 360 });
  if (t > c.noarth - 0.2) { push(0, 280, popK(t, c.noarth - 0.2, 0.3)); rectP(-330, -50, 660, 100, '#d8f2d8', { seed: 32712, lw: 2 }); check(-270, 0, 0.6, 1); txt('артрита нет — ни на одной', 40, 10, 40, { font: 'Inter Black', col: '#2a6a3a', maxW: 560 }); pop(); }
  pop(); if (t > c.ig - 0.1) label(540, 1300, 'D. Unger, 1998 · Шнобелевская премия 2009', 0, '#f4e6a8', 0.02, 28);
}
function mriIns(t, c) {                                              // МРТ 2015: в суставе возникает пузырь
  if (!c.fg) gridBg(32720, t); if (c.bg) return;
  push(540, 760, 1, 0.01); card(0, 0, 900, 820, 0, 32721, '#1c2430'); txt('ЧТО ХРУСТИТ', 0, -350, 50, { font: 'Inter Black', col: '#e8f2ff' });
  const k = sm(pr(t, c.apart - 0.3, c.apart + 0.4)), gap = 18 + 40 * k;
  push(0, -20); piece(spline([[-90, -260], [90, -260], [70, -gap], [30, -gap - 20], [-30, -gap - 20], [-70, -gap]], true, 6), '#e8e2d2', { seed: 32722, lw: 2.4 });   // кости
  piece(spline([[-70, gap], [-30, gap + 20], [30, gap + 20], [70, gap], [90, 260], [-90, 260]], true, 6), '#e8e2d2', { seed: 32723, lw: 2.4 });
  ellP(0, 0, 110, gap + 28, 'rgba(120,200,255,0.35)', { seed: 32724, raw: true, lw: 2, tex: false });                                                     // суставная жидкость
  if (t > c.bubble - 0.1) { const b = popK(t, c.bubble - 0.1, 0.25); ellP(0, 0, 46 * b, 26 * b, '#fbfaf2', { seed: 32725, lw: 2 }); glowAdd(0, 0, 120, 'rgba(255,255,255,1)', 0.5 * b); }
  [[-1, -330], [1, 330]].forEach(([sd, y]) => { piece([[-18, y - sd * 40], [18, y - sd * 40], [0, y]], '#ffd23a', { raw: true, lw: 1.4 }); stroke([[0, y - sd * 120], [0, y - sd * 40]], '#ffd23a', 10); });
  pop();
  if (t > c.bubble - 0.1) txt('пузырь газа в жидкости', 0, 330, 42, { font: 'Inter Black', col: '#ffd23a', maxW: 840 });
  pop(); if (t > c.mri - 0.1) label(540, 1300, 'МРТ, PLOS ONE · 2015', 0, '#f4e6a8', -0.02, 30);
}
function okIns(t, c) {                                               // что делать
  if (!c.fg) gridBg(32730, t); if (c.bg) return;
  push(540, 740, 1, -0.01); card(0, 0, 900, 720, 0, 32731, '#fbfaf2'); txt('ХРУСТЕТЬ МОЖНО?', 0, -300, 50, { font: 'Inter Black', col: '#1c1512' });
  if (t > c.one - 0.2) txt('опыт — на 1 человеке', 0, -200, 40, { font: 'Inter Black', col: '#4a4038', maxW: 840 });
  if (t > c.nopain - 0.2) { check(-360, -70, 0.8, pr(t, c.nopain - 0.2, c.nopain + 0.2)); txt('не болит, не опухает — хрусти', -300, -56, 42, { font: 'Inter Black', col: '#2a6a3a', align: 'left', maxW: 680 }); }
  if (t > c.doctor - 0.2) { stampX(-360, 90, 0.6, pr(t, c.doctor - 0.2, c.doctor + 0.2)); txt('болит — к врачу', -300, 104, 46, { font: 'Inter Black', col: '#c8243c', align: 'left', maxW: 680 }); }
  pop();
}
