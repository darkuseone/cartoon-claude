/* Эп. 33 «У рыбки память 3 секунды?» — декорация: вечерняя комната, закат в окне, на комоде новый аквариум с золотой рыбкой и замком.
   Том на комоде рядом с аквариумом — уже час гипнотизирует рыбку, лапой у стекла; рыбка прячется в замок, когда Том подходит (она его помнит).
   Никита в кресле с банкой корма. Лор: на комоде рамка «РАБОТНИК МЕСЯЦА» и переноска «ВЕТКЛИНИКА» под креслом (эп. 22–24).
   2.5D: закатный город 2.4, стена с окном 1.35, комод, аквариум и герои 1.0, торшер у края 0.6. */

const DRESS = 1150, SEAT = 1395, TANKX = 680;
/* ---------- реквизит */
function goldfish(x, y, s, t, o = {}) { const sw = Math.sin(t * 9) * 0.25; push(x, y, s, 0, o.flip ? -1 : 1);
  piece(spline([[-60, 0], [-80, -26 + sw * 30], [-96, -10], [-96, 10], [-80, 26 + sw * 30]], true, 5), '#ff9a2a', { raw: true, lw: 1.8 });      // хвост
  blobP([[-50, 0], [-20, -26], [30, -22], [52, 0], [30, 22], [-20, 24]], '#ff7a1a', { seed: 33001, lw: 2.2, shade: () => { stroke([[-10, -20], [-4, 18]], '#ffb25a', 3); stroke([[6, -20], [12, 18]], '#ffb25a', 3); } });
  piece([[-10, -24], [10, -44], [20, -22]], '#ff9a2a', { raw: true, lw: 1.4 }); dot(30, -6, 7, '#fbfaf2'); dot(32 + (o.lk ?? 0) * 2, -6, 4, '#1c1512'); pop(); }
function tankP(x, y, s, t, o = {}) {                                  // аквариум: вода, песок, замок, водоросли, пузыри, рыбка
  push(x, y, s);
  rectP(-200, -300, 400, 300, 'rgba(120,200,240,0.55)', { seed: 33010, raw: true, lw: 3, tex: false, shade: () => {
    rectP(-196, -40, 392, 40, '#e8d28a', { seed: 33011, line: false }); const r = rng(33012); for (let i = 0; i < 18; i++) dot(-190 + r() * 380, -30 + r() * 26, 4, ['#c84a3a', '#3a8ac8', '#fbfaf2'][i % 3]);
    push(110, -40); rectP(-50, -110, 100, 110, '#a8a2b8', { seed: 33013, lw: 2 }); [-40, -10, 20].forEach(xx => rectP(xx, -130, 20, 24, '#a8a2b8', { seed: 33014, lw: 1.4 })); ellP(0, -30, 20, 30, '#2a2a3a', { seed: 33015, line: false }); pop();   // замок
    for (let i = 0; i < 3; i++) { const sw = Math.sin(t * 1.5 + i) * 14; stroke(spline([[-150 + i * 40, -40], [-150 + i * 40 + sw, -140], [-150 + i * 40, -220]], false, 6), '#3aa85a', 10); }
    for (let i = 0; i < 6; i++) { const ph = (t * 0.5 + i / 6) % 1; ellP(-60 + Math.sin(i * 2) * 30, -50 - ph * 230, 6 + i % 3 * 2, 6 + i % 3 * 2, 'rgba(255,255,255,0.7)', { seed: 33020 + i, raw: true, lw: 1.2, tex: false }); }
    const f = o.fish ?? { x: Math.sin(t * 0.8) * 90, y: -150 + Math.sin(t * 1.3) * 30, flip: Math.cos(t * 0.8) < 0 }; goldfish(f.x, f.y, 0.75, t, { flip: f.flip, lk: f.lk });
  } });
  rectP(-206, -306, 412, 14, '#2a2a30', { seed: 33016, lw: 1.8 }); rectP(-206, -4, 412, 14, '#2a2a30', { seed: 33017, lw: 1.8 });
  stroke([[-180, -280], [-120, -200]], '#ffffff', 8, { a: 0.4 }); glowAdd(0, -150, 300, 'rgba(120,220,255,1)', 0.35);
  if (o.knock) for (let i = 0; i < 3; i++) stroke(spline([[-230 - i * 20, -200], [-246 - i * 20, -160], [-230 - i * 20, -120]], false, 5), '#1c1512', 4, { a: 1 - i * 0.3 });
  pop(); }
function fishFood(x, y, s, rot = 0) { push(x, y, s, rot); rectP(-36, -90, 72, 90, '#ffd23a', { seed: 33030, lw: 2.2, shade: () => { txt('КОРМ', 0, -50, 18, { font: 'Inter Black', col: '#c8243c' }); goldfish(0, -20, 0.25, 0); } }); rectP(-30, -104, 60, 16, '#c8343c', { seed: 33031, lw: 1.6 }); pop(); }
/* ---------- закатный город (d 2.4) */
function sunsetCity(t) {
  rectP(-400, -300, 1800, 1700, '#ff9a6a', { seed: 33100, line: false, shade: () => {
    rectP(-400, -300, 1800, 500, '#8a5ab8', { seed: 33101, line: false, a: 0.7 }); rectP(-400, 100, 1800, 300, '#e86a8a', { seed: 33102, line: false, a: 0.6 });
    ellP(300, 640, 110, 110, '#ffe27a', { seed: 33103, lw: 1.6 }); glowAdd(300, 640, 400, 'rgba(255,220,120,1)', 0.6);
    for (let i = 0; i < 3; i++) { const x = ((i * 600 + t * 20) % 2100) - 400; blobP([[x - 120, 300 + i * 80], [x - 50, 260 + i * 80], [x + 40, 270 + i * 80], [x + 120, 305 + i * 80]], '#ffc8b8', { seed: 33110 + i, lw: 1.4, a: 0.9 }); }
    for (let i = 0; i < 4; i++) { const x = ((i * 380 + t * 60) % 1900) - 300, y = 380 + Math.sin(t * 2 + i) * 20; stroke([[x - 12, y - 5], [x, y], [x + 12, y - 5]], '#3a2040', 3); }
    for (let i = 0; i < 8; i++) { const bx = -380 + i * 220, bh = 260 + (i * 131 % 240); rectP(bx, 1000 - bh, 190, bh + 200, ['#5a2a5a', '#6a3060', '#4a2450'][i % 3], { seed: 33120 + i, lw: 1.4, shade: () => { const q = rng(33140 + i); for (let yy = 1000 - bh + 24; yy < 1060; yy += 44) for (let xx = bx + 14; xx < bx + 180; xx += 34) if (q() < 0.35) rectP(xx, yy, 16, 22, '#ffd27a', { seed: 33200 + xx + yy, line: false, tex: false }); } }); }
  } });
}
/* ---------- стена (d 1.35): обои в полоску, окно, полки, постер, часы */
function fishWall(t) {
  rectP(-400, -300, 1800, 2100, '#3a9a8a', { seed: 33300, line: false, step: 70, shade: () => { for (let x = -400; x < 1400; x += 80) rectP(x, -300, 34, 2100, '#46aa98', { seed: 33301, line: false, tex: false }); } });
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(-160, 300, 520, 560); ctx.restore();
  [[-170, 290, 540, 20], [-170, 850, 560, 26], [-170, 290, 20, 580], [350, 290, 20, 580], [90, 300, 10, 550]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#fbfaf2', { seed: 33310 + i, lw: 1.8 }));
  piece([[-200, 280], [-80, 280], [-110, 700], [-180, 880], [-230, 880]], '#e8584a', { seed: 33320, lw: 2 }); piece([[400, 280], [300, 280], [330, 700], [390, 880], [440, 880]], '#e8584a', { seed: 33321, lw: 2 });   // шторы
  rectP(560, 420, 420, 20, '#8a5a3a', { seed: 33330, lw: 1.8 }); [[580, '#c8343c', 110], [614, '#3a6ac8', 130], [648, '#ffd23a', 100], [680, '#fbfaf2', 120]].forEach(([x, c, h], i) => rectP(x, 420 - h, 30, h, c, { seed: 33331 + i, lw: 1.4 }));
  push(880, 380); piece([[-26, 40], [26, 40], [20, 0], [-20, 0]], '#c86a3a', { seed: 33336, lw: 1.6 }); for (let i = 0; i < 4; i++) stroke(spline([[0, 0], [-40 + i * 26, -50], [-60 + i * 40, -10 + i * 6]], false, 5), '#3a9a4a', 6); pop();
  push(1160, 560, 1, 0.04); rectP(-110, -150, 220, 300, '#fbfaf2', { seed: 33340, lw: 2, shade: () => { goldfish(0, -20, 0.9, t); txt('ЛОВИ МОМЕНТ', 0, 100, 22, { font: 'Inter Black', col: '#1c1512', maxW: 200 }); } }); pop();
  clockP(780, 260, 46, 19, 40, t);
}
/* ---------- комод, аквариум, кресло (d 1.0) */
function fishMid(t, o = {}) {
  rectP(-400, 1540, 1800, 700, '#b07a4a', { seed: 33400, step: 60, shade: () => { for (let y = 1560; y < 2240; y += 46) stroke([[-400, y], [1400, y]], '#9a6a3a', 3); } });
  ellP(500, 1680, 460, 70, '#3a6ac8', { seed: 33401, lw: 2, shade: () => ellP(0, 0, 360, 50, '#4a7ad8', { seed: 33402, line: false }) });
  rectP(480, DRESS, 760, 400, '#c8925a', { seed: 33410, lw: 2.6, shade: () => { for (let i = 0; i < 3; i++) { rectP(500, DRESS + 20 + i * 126, 720, 110, '#d8a26a', { seed: 33411 + i, lw: 1.6 }); ellP(860, DRESS + 75 + i * 126, 14, 8, '#8a5a3a', { seed: 33415 + i, lw: 1.2 }); } } });
  rectP(470, DRESS - 8, 780, 16, '#a8723a', { seed: 33420, lw: 2 });
  tankP(TANKX, DRESS - 8, 0.8, t, { fish: o.fish, knock: o.knock });
  fishFood(1150, DRESS - 8, 0.9, 0.1);
  push(1060, DRESS - 8, 1, -0.04); rectP(-60, -110, 120, 110, '#d8b84a', { seed: 33430, lw: 2.2, shade: () => { rectP(-46, -96, 92, 82, '#fbfaf2', { seed: 33431, line: false }); txt('РАБОТНИК', 0, -64, 12, { font: 'Inter Black', col: '#1c1512' }); txt('МЕСЯЦА', 0, -48, 12, { font: 'Inter Black', col: '#1c1512' }); } }); pop();
  push(320, SEAT); rectP(-180, -20, 360, 160, '#c84a7a', { seed: 33440, lw: 2.6 }); rectP(-190, -380, 380, 380, '#d85a8a', { seed: 33441, lw: 2.6 }); rectP(-220, -200, 60, 340, '#c84a7a', { seed: 33442, lw: 2.4 }); rectP(160, -200, 60, 340, '#c84a7a', { seed: 33443, lw: 2.4 }); pop();   // кресло
  push(60, 1700, 0.5); rectP(-130, -250, 260, 250, '#3a6ac8', { seed: 33450, lw: 2.6 }); rectP(30, -200, 76, 40, '#fbfaf2', { seed: 33451, lw: 1.4 }); txt('ВЕТКЛИНИКА', 68, -174, 10, { font: 'Inter Black', col: '#c8243c' }); pop();
}
function fishFg(t) { push(1340, 2000, 1, 0.05); for (let i = 0; i < 4; i++) { push(i * 30, 0, 1, -0.5 + i * 0.3); blobP([[-30, 0], [0, -360 - i * 40], [30, 0]], i % 2 ? '#2a6a3a' : '#357a44', { seed: 33500 + i, lw: 2.4 }); pop(); } pop(); }   // фикус у края
function fishLight(t, fn) { lightmap('#b8a8b0', () => { radial(260, 640, 700, 'rgba(255,190,130,1)', 0.8); radial(TANKX, DRESS - 120, 420, 'rgba(120,220,255,1)', 0.55); radial(1200, 600, 600, 'rgba(255,220,150,1)', 0.6); if (fn) fn(); }); }

// ------------------------------------------------------------------ вставки: под водой
function waterBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#2a7ab8', { seed, line: false, step: 80, shade: () => { rectP(-100, 1300, 1280, 900, '#1a5a98', { seed: seed + 1, line: false });
    for (let i = 0; i < 7; i++) { const x = -100 + i * 200, sw = Math.sin(t + i) * 20; piece([[x, 2100], [x + 40 + sw, 1500], [x + 80, 2100]], '#2a9a6a', { raw: true, line: false, a: 0.7 }); }
    for (let i = 0; i < 24; i++) { const r = rng(seed + 10 + i), ph = (t * 0.2 + r()) % 1; ellP(r() * 1080, 2000 - ph * 2100, 6 + r() * 12, 6 + r() * 12, 'rgba(255,255,255,0.35)', { seed: seed + 50 + i, raw: true, lw: 1, tex: false }); } } });
  ctx.save(); const g = ctx.createRadialGradient(540, 700, 80, 540, 900, 1100); g.addColorStop(0, 'rgba(200,240,255,0.15)'); g.addColorStop(1, 'rgba(0,10,30,0.55)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function leverIns(t, c) {                                            // Плимут: рычаг работал час в день
  if (!c.fg) waterBg(33710, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 820, 0, 33711, '#fbfaf2'); txt('РЫБКИ И РЫЧАГ', 0, -350, 50, { font: 'Inter Black', col: '#1c1512' });
  push(-180, -30); rectP(-200, -180, 400, 280, 'rgba(120,200,240,0.5)', { seed: 33712, raw: true, lw: 3, tex: false }); stroke([[150, -180], [150, -60]], '#c8343c', 10); ellP(150, -60, 22, 22, '#c8343c', { seed: 33713, lw: 2 });
  const press = t > c.lever && Math.sin(t * 8) > 0; goldfish(press ? 80 : 0, -40 + Math.sin(t * 2) * 20, 0.9, t); if (press) for (let i = 0; i < 4; i++) dot(100 + i * 10, -150 + i * 40, 6, '#a8603a'); pop();
  if (t > c.lever - 0.2) txt('жмёшь — еда', -180, 160, 40, { font: 'Inter Black', col: '#2a5a8a' });
  if (t > c.hour - 0.3) { push(240, -60, popK(t, c.hour - 0.3, 0.3)); clockP(0, 0, 120, (t * 2) % 12, (t * 60) % 60, t); pop(); txt('1 час в день', 240, 130, 44, { font: 'Inter Black', col: '#c8243c' }); }
  if (t > c.came - 0.2) txt('приплывали в этот час', 0, 300, 44, { font: 'Inter Black', col: '#2a6a3a', maxW: 840 });
  pop(); label(540, 1300, 'Плимутский университет', 0, '#f4e6a8', 0.02, 30);
}
function seaIns(t, c) {                                              // Израиль: звук кормёжки помнили 4–5 месяцев
  if (!c.fg) waterBg(33720, t); if (c.bg) return;
  push(540, 760, 1, 0.01); card(0, 0, 900, 820, 0, 33721, '#fbfaf2'); txt('ЗВУК = ЕДА', 0, -350, 52, { font: 'Inter Black', col: '#1c1512' });
  push(-250, -120); rectP(-70, -90, 140, 180, '#2a2a30', { seed: 33722, lw: 2.4 }); ellP(0, 0, 50, 50, '#4a4a5a', { seed: 33723, lw: 2 }); for (let i = 0; i < 3; i++) stroke(spline([[90 + i * 30, -60], [110 + i * 30, 0], [90 + i * 30, 60]], false, 5), '#2a5a8a', 6, { a: 0.5 + 0.5 * Math.sin(t * 6 - i) }); pop();
  if (t > c.sea - 0.2) { const k = sm(pr(t, c.months - 0.4, c.months + 0.8)); for (let i = 0; i < 5; i++) goldfish(300 - k * (300 - i * 40), -160 + i * 40, 0.55, t + i, { flip: true }); txt('отпустили в море', 200, 60, 36, { font: 'Inter Black', col: '#2a5a8a', maxW: 400 }); }
  if (t > c.months - 0.2) { push(0, 220, popK(t, c.months - 0.2, 0.3)); rectP(-330, -60, 660, 120, '#ffd23a', { seed: 33724, lw: 2 }); txt('помнили 4–5 месяцев', 0, 14, 48, { font: 'Inter Black', col: '#1c1512', maxW: 620 }); pop(); }
  pop(); label(540, 1300, 'Технион, Израиль · 2009', 0, '#f4e6a8', -0.02, 30);
}
function careIns(t, c) {                                             // что делать
  if (!c.fg) waterBg(33730, t); if (c.bg) return;
  push(540, 740, 1, -0.01); card(0, 0, 900, 700, 0, 33731, '#fbfaf2'); txt('РЫБКА ЗАПОМИНАЕТ', 0, -290, 50, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  if (t > c.glass - 0.2) { stampX(-360, -150, 0.6, pr(t, c.glass - 0.2, c.glass + 0.2)); txt('не стучать по стеклу', -300, -136, 44, { font: 'Inter Black', col: '#c8243c', align: 'left', maxW: 680 }); }
  if (t > c.time - 0.2) { check(-360, 0, 0.8, pr(t, c.time - 0.2, c.time + 0.2)); txt('кормить в одно время', -300, 14, 44, { font: 'Inter Black', col: '#2a6a3a', align: 'left', maxW: 680 }); }
  if (t > c.you2 - 0.2) { push(0, 180, popK(t, c.you2 - 0.2, 0.3)); txt('помнит тебя. И кота.', 0, 0, 48, { font: 'Inter Black', col: '#2a5a8a', maxW: 840 }); pop(); }
  pop();
}
