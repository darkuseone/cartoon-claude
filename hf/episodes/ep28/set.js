/* Эп. 28 «Закрывать приложения — экономит батарею?» — декорация: ночной лес, поход. Никита сидит на бревне у оранжевой палатки,
   костёр, чайник на огне, кружка с паром. Том на пне справа, над ним на ветке — фонарь, вокруг которого вьётся мотылёк (Том охотится).
   Лор: на рюкзаке — бирка «ВЕТКЛИНИКА» (эп. 22, 24), дохлый пауэрбанк «0 %». 2.5D: небо и горы 2.4, сосны и палатка 1.35, поляна и герои 1.0, ветки у края 0.6. */

const LOG = 1395, STUMP = 1250, FIREX = 610, FIREY = 1520, FIRE = '#ff8a2a';
function flick(t, k = 1) { return 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 7.3 + 1) * k; }
/* ---------- реквизит */
function campFire(x, y, s, t) {
  push(x, y, s);
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; ellP(Math.cos(a) * 110, Math.sin(a) * 26, 26, 18, '#7a7470', { seed: 28001 + i, lw: 2 }); }   // камни
  [[-90, -10, 0.3], [90, -10, -0.3], [0, -20, 0]].forEach(([a, b, r], i) => { push(a * 0.5, b, 1, r); rectP(-90, -14, 180, 28, '#5a3a22', { seed: 28010 + i, lw: 2 }); pop(); });   // поленья
  const f = step(t, 12); for (let i = 0; i < 3; i++) { const h = [210, 150, 120][i] * (0.85 + 0.2 * Math.sin(f * 9 + i * 2)), w = [70, 50, 40][i], dx = [0, -40, 46][i];
    piece(spline([[dx - w, 0], [dx - w * 0.7, -h * 0.4], [dx + Math.sin(f * 7 + i) * 14, -h], [dx + w * 0.7, -h * 0.45], [dx + w, 0]], true, 6), ['#ff7a1a', '#ffb52a', '#ffe27a'][i], { raw: true, lw: 2.2 }); }
  piece(spline([[-30, 0], [0, -70 * (0.9 + 0.2 * Math.sin(f * 11))], [30, 0]], true, 5), '#fff6c8', { raw: true, line: false });
  for (let i = 0; i < 6; i++) { const ph = (t * 0.6 + i / 6) % 1; dot(Math.sin(i * 3 + t) * 60 * ph, -120 - ph * 360, 4 * (1 - ph), '#ffc23a', 1 - ph); }   // искры
  glowAdd(0, -80, 340, 'rgba(255,150,60,1)', 0.55 * flick(t));
  pop();
}
function kettleP(x, y, s, t) { push(x, y, s); stroke([[-120, -230], [0, -260], [120, -230]], '#3a3a3a', 6); stroke([[-120, -230], [-130, 40]], '#3a3a3a', 8); stroke([[120, -230], [130, 40]], '#3a3a3a', 8);   // тренога
  stroke([[0, -260], [0, -190]], '#3a3a3a', 3); piece(spline([[-50, -190], [-56, -130], [-40, -110], [40, -110], [56, -130], [50, -190]], true, 6), '#4a6a8a', { seed: 28020, lw: 2.4 }); stroke([[50, -160], [86, -184]], '#4a6a8a', 10);
  for (let i = 0; i < 2; i++) { const ph = (t * 0.8 + i / 2) % 1; stroke(spline([[90 + ph * 20, -190 - ph * 90], [110, -210 - ph * 90], [96 - ph * 10, -240 - ph * 90]], false, 5), '#ffffff', 5, { a: 0.5 * (1 - ph) }); } pop(); }
function mugP(x, y, s, t) { push(x, y, s); rectP(-30, -60, 60, 60, '#c8343c', { seed: 28030, lw: 2.2, shade: () => { dot(-10, -30, 5, '#fbfaf2'); dot(10, -30, 5, '#fbfaf2'); } }); stroke([[30, -46], [48, -40], [48, -18], [30, -14]], '#c8343c', 7);
  const ph = (t * 0.7) % 1; stroke(spline([[0, -70 - ph * 60], [14, -90 - ph * 60], [0, -110 - ph * 60]], false, 5), '#ffffff', 5, { a: 0.5 * (1 - ph) }); pop(); }
function backpackP(x, y, s) { push(x, y, s); blobP([[-80, 0], [-90, -160], [-60, -230], [60, -230], [90, -160], [80, 0]], '#2a6a4a', { seed: 28040, lw: 2.6, shade: () => { rectP(-60, -110, 120, 80, '#235a3e', { seed: 28041, lw: 2 }); stroke([[-40, -230], [-40, -260], [40, -260], [40, -230]], '#1c3a2a', 6); } });
  push(70, -150, 1, 0.2); rectP(-50, -20, 100, 40, '#fbfaf2', { seed: 28042, lw: 1.4 }); txt('ВЕТКЛИНИКА', 0, 4, 13, { font: 'Inter Black', col: '#c8243c' }); pop(); pop(); }
function powerbankP(x, y, s) { push(x, y, s, -0.1); rectP(-60, -30, 120, 60, '#2a2a30', { seed: 28045, lw: 2 }); txt('0%', 0, 12, 28, { font: 'Inter Black', col: '#ff4a3a' }); pop(); }
function lanternP(x, y, s, t) { push(x, y, s, Math.sin(t * 1.2) * 0.05); stroke([[0, -80], [0, -40]], '#2a2a2a', 3); piece([[-30, -40], [30, -40], [36, 40], [-36, 40]], 'rgba(255,230,150,0.9)', { raw: true, lw: 2.4, tex: false });
  rectP(-40, -50, 80, 14, '#2a2a2a', { seed: 28050, lw: 1.6 }); rectP(-40, 36, 80, 14, '#2a2a2a', { seed: 28051, lw: 1.6 }); glowAdd(0, 0, 160, 'rgba(255,220,140,1)', 0.7); pop(); }
function mothP(t) { const a = t * 3.1, x = 900 + Math.cos(a) * 80 + Math.sin(a * 2.3) * 20, y = 640 + Math.sin(a * 1.7) * 50; push(x, y, 1, Math.sin(t * 20) * 0.3);
  const w = 0.5 + 0.5 * Math.abs(Math.sin(t * 28)); piece([[0, 0], [-26 * w, -18], [-22 * w, 10]], '#e8dcc0', { raw: true, lw: 1.4 }); piece([[0, 0], [26 * w, -18], [22 * w, 10]], '#e8dcc0', { raw: true, lw: 1.4 }); dot(0, 0, 4, '#6a5a4a'); pop(); }
function tinyPhone(x, y, s, pct, t, o = {}) {                         // телефон в руке крупнее: заряд и, если надо, плитки приложений
  push(x, y, s, o.rot || 0); rectP(-46, -86, 92, 172, '#20242c', { seed: 28060, lw: 2.4 }); const lit = o.lit !== false;
  rectP(-38, -76, 76, 150, lit ? '#1e2a44' : '#0e1016', { seed: 28061, line: false, tex: false, shade: () => { if (!lit) return;
    txt(`${pct}%`, 0, -40, 30, { font: 'Inter Black', col: pct <= 3 ? '#ff4a3a' : '#7aff8a' }); rectP(-24, -20, 44, 20, 'rgba(0,0,0,0)', { seed: 28062, lw: 2 }); rectP(-22, -18, 40 * pct / 100 + 2, 16, pct <= 3 ? '#ff4a3a' : '#7aff8a', { seed: 28063, line: false });
    if (o.apps) for (let i = 0; i < 6; i++) rectP(-30 + (i % 3) * 22, 10 + Math.floor(i / 3) * 24, 16, 16, ['#ff5a5a', '#5ab8ff', '#ffd23a', '#8aff7a', '#c87aff', '#ff9a3a'][i], { seed: 28064 + i, line: false, tex: false }); } });
  pop(); if (lit) glowAdd(x, y, 120 * s, 'rgba(150,200,255,1)', 0.35);
}
/* ---------- небо и горы (d 2.4) */
function nightSky(t) {
  rectP(-400, -300, 1700, 1700, '#0c1230', { seed: 28100, line: false, shade: () => {
    rectP(-400, 400, 1700, 700, '#16204a', { seed: 28101, line: false, a: 0.8 });
    piece(spline([[-400, 300], [200, 60], [800, -40], [1300, -120], [1300, 60], [800, 160], [200, 260], [-400, 460]], true, 6), '#2a3a72', { raw: true, line: false, a: 0.45, tex: false });   // Млечный путь
    const r = rng(28102); for (let i = 0; i < 120; i++) { const tw = 0.5 + 0.5 * Math.sin(t * (1 + r() * 3) + i); dot(-380 + r() * 1660, -280 + r() * 900, 1 + r() * 2.2, '#f2f0ff', 0.3 + 0.6 * tw); }
    ellP(980, 80, 54, 54, '#f6f0d8', { seed: 28103, lw: 1.4, shade: () => { dot(-14, -10, 9, '#e0d8c0'); dot(16, 14, 6, '#e0d8c0'); } }); glowAdd(980, 80, 220, 'rgba(240,235,210,1)', 0.35);
    const sh = (t % 9) / 9; if (sh < 0.08) { const k = sh / 0.08; stroke([[-200 + k * 900, -100 + k * 300], [-260 + k * 900, -120 + k * 300]], '#ffffff', 4, { a: 1 - k }); }   // падающая звезда
    piece([[-400, 900], [-100, 620], [150, 760], [420, 560], [720, 780], [1000, 600], [1300, 800], [1300, 1400], [-400, 1400]], '#1c2a4a', { seed: 28110, lw: 1.4 });   // горы
  } });
}
function pine(x, y, h, col, seed) { push(x, y); rectP(-12, -40, 24, 60, '#3a2a1a', { seed, lw: 1.6 }); for (let i = 0; i < 4; i++) { const w = h * (0.42 - i * 0.08), yy = -40 - i * h * 0.22; piece([[-w, yy], [0, yy - h * 0.34], [w, yy]], col, { seed: seed + 1 + i, lw: 1.8 }); } pop(); }
/* ---------- сосны и палатка (d 1.35) */
function forestMid(t) {
  [[-300, 1250, 700], [-80, 1200, 820], [1180, 1230, 760], [1380, 1260, 640], [720, 1100, 480], [520, 1080, 420]].forEach(([x, y, h], i) => pine(x, y, h, ['#163a2c', '#1a4434', '#14362a'][i % 3], 28200 + i * 10));
  for (let i = 0; i < 8; i++) { const ph = t * 0.8 + i * 1.7; dot(100 + (i * 157) % 1000 + Math.sin(ph) * 30, 700 + (i * 89) % 400 + Math.cos(ph * 1.3) * 20, 4, '#d8ff7a', 0.5 + 0.5 * Math.sin(ph * 3)); glowAdd(100 + (i * 157) % 1000 + Math.sin(ph) * 30, 700 + (i * 89) % 400 + Math.cos(ph * 1.3) * 20, 20, 'rgba(210,255,120,1)', 0.4); }   // светлячки
}
function campMid(t, o = {}) {
  rectP(-400, 1400, 1800, 900, '#1e3a24', { seed: 28300, step: 60, shade: () => { const r = rng(28301); for (let i = 0; i < 80; i++) { const x = -380 + r() * 1760, y = 1420 + r() * 600; stroke([[x, y], [x + 4, y - 20]], '#2a5030', 3); } } });   // поляна
  push(60, 1400); piece([[-300, 0], [0, -520], [300, 0]], '#e8742a', { seed: 28310, lw: 3, shade: () => { piece([[0, -520], [-80, 0], [80, 0]], '#c85a1a', { seed: 28311, line: false }); stroke([[0, -520], [0, 0]], '#8a3a10', 3); } });   // палатка за Никитой
  stroke([[0, -520], [-20, -580]], '#5a5a5a', 6); pop();
  push(1050, 1460); piece([[-120, 0], [120, 0], [100, -70], [-100, -70]], '#3a5aa8', { seed: 28320, lw: 2.4 }); pop();   // спальник
  rectP(-60, LOG, 640, 90, '#6a4426', { seed: 28330, lw: 2.6, shade: () => { for (let x = -40; x < 560; x += 70) stroke([[x, LOG + 20], [x + 30, LOG + 70]], '#5a3618', 3); ellP(570, LOG + 45, 28, 44, '#a87a4a', { seed: 28331, lw: 2 }); } });   // бревно
  rectP(780, STUMP, 220, 260, '#6a4426', { seed: 28340, lw: 2.6, shade: () => { for (let x = 800; x < 990; x += 40) stroke([[x, STUMP + 30], [x + 6, STUMP + 250]], '#5a3618', 3); } }); ellP(890, STUMP, 112, 26, '#b88a58', { seed: 28341, lw: 2.4, shade: () => { ellP(0, 0, 70, 14, '#a87a48', { seed: 28342, line: false }); ellP(0, 0, 30, 6, '#987040', { seed: 28343, line: false }); } });   // пень
  backpackP(1100, 1520, 0.9); powerbankP(470, 1560, 0.8); mugP(420, LOG + 4, 0.8, t);
  push(900, 480); stroke([[-600, -40], [300, 60]], '#3a2a1a', 16); pop(); lanternP(900, 560, 1, t); if (o.moth !== false) mothP(t);   // ветка и фонарь
  campFire(FIREX, FIREY, 0.9, t); kettleP(FIREX, FIREY, 0.8, t);
}
function campFg(t) { push(1210, 300, 1, 0.3); for (let i = 0; i < 6; i++) piece([[0, i * 70], [-160, i * 70 + 80], [0, i * 70 + 50]], '#0e2a1c', { seed: 28500 + i, lw: 1.6 }); pop(); }   // еловая лапа у края
function campLight(t, fn) { lightmap('#5a6088', () => { radial(FIREX, FIREY - 120, 760, 'rgba(255,150,70,1)', 0.95 * flick(t)); radial(900, 560, 380, 'rgba(255,220,150,1)', 0.6); radial(980, 100, 900, 'rgba(160,180,255,1)', 0.25); if (fn) fn(); }); }

// ------------------------------------------------------------------ вставки: туристическая карта
function mapBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#efe6c8', { seed, line: false, step: 80, shade: () => {
    for (let k = 0; k < 12; k++) { const cx = 300 + (k % 3) * 300, cy = 300 + Math.floor(k / 3) * 450; for (let r = 40; r < 260; r += 40) stroke(spline([[cx - r, cy], [cx, cy - r * 0.7], [cx + r, cy], [cx, cy + r * 0.8]], true, 8), '#c8a870', 2, { a: 0.6 }); }
    stroke(spline([[-100, 1500], [300, 1300], [600, 1500], [1180, 1200]], false, 8), '#6aa8d8', 14, { a: 0.6 });
    for (let i = 0; i < 20; i++) stroke([[-80 + i * 70, 1780], [-60 + i * 70, 1820]], '#c83a2a', 4, { a: 0.6 });
  } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, 'rgba(255,200,140,0.08)'); g.addColorStop(1, 'rgba(20,10,0,0.6)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function appleIns(t, c) {                                             // поддержка Эпл + ответ «Нет»
  if (!c.fg) mapBg(28710, t); if (c.bg) return;
  push(540, 640, 1, -0.02); card(0, 0, 900, 520, 0, 28711, '#fbfaf2'); txt('ПОДДЕРЖКА APPLE', 0, -200, 40, { font: 'Inter Black', col: '#4a4038' });
  txt('Закрывать принудительно —', 0, -110, 46, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  if (t > c.only - 0.2) { txt('только если', 0, -30, 56, { font: 'Inter Black', col: '#c8243c', maxW: 840 }); txt('приложение зависло', 0, 50, 56, { font: 'Inter Black', col: '#c8243c', maxW: 840 }); stroke([[-280, 90], [280, 90]], '#c8243c', 6); }
  label(0, 190, 'support.apple.com', 0, '#f4e6a8', 0.02, 30); pop();
  if (t > c.question - 0.2) { push(540, 1140, popK(t, c.question - 0.2, 0.3), 0.03); card(0, 0, 820, 300, 0, 28712, '#e8f2ff'); txt('— Вы сами закрываете приложения?', 0, -70, 36, { font: 'Inter', weight: 800, col: '#2a3a5a', maxW: 760 });
    if (t > c.no - 0.1) { ransom('НЕТ.', 0, 40, 110, 28713, { reveal: 1, pop: true }); }
    txt('глава софта Apple, 2016', 0, 120, 28, { font: 'Inter', weight: 800, col: '#4a5a7a', maxW: 760 }); pop(); }
}
function sleepIns(t, c) {                                             // спит — дёшево, с нуля — дорого
  if (!c.fg) mapBg(28720, t); if (c.bg) return;
  push(300, 760, 1, -0.03); card(0, 0, 480, 640, 0, 28721, '#fbfaf2'); txt('СВЁРНУТО', 0, -250, 44, { font: 'Inter Black', col: '#1c1512' });
  rectP(-90, -150, 180, 180, '#5ab8ff', { seed: 28722, lw: 2.4, shade: () => { stroke([[-50, -70], [-20, -60]], '#1c1512', 6); stroke([[20, -60], [50, -70]], '#1c1512', 6); } });
  for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; txt('z', 100 + ph * 60, -140 - ph * 120, 36 + i * 8, { font: 'Inter Black', col: '#2a5a8a' }); }
  if (t > c.wake - 0.2) { txt('проснулось', 0, 110, 40, { font: 'Inter Black', col: '#2a6a3a' }); txt('быстро', 0, 160, 40, { font: 'Inter Black', col: '#2a6a3a' }); } pop();
  if (t > c.zero - 0.3) { push(790, 800, popK(t, c.zero - 0.3, 0.3), 0.04); card(0, 0, 480, 640, 0, 28730, '#fbfaf2'); txt('С НУЛЯ', 0, -250, 44, { font: 'Inter Black', col: '#1c1512' });
    rectP(-90, -150, 180, 180, '#ff8a5a', { seed: 28731, lw: 2.4, shade: () => { piece(spline([[0, -80], [30, -30], [0, 0], [-30, -30]], true, 5), '#9fd8ff', { raw: true, lw: 1.6 }); } });
    for (let i = 0; i < 4; i++) stroke([[-60 + i * 40, 50], [-60 + i * 40, 90 + Math.sin(t * 20 + i) * 8]], '#ff6a2a', 8);
    txt('грузится заново', 0, 140, 38, { font: 'Inter Black', col: '#c8243c', maxW: 440 }); txt('ест батарею', 0, 200, 34, { font: 'Inter', weight: 800, col: '#4a4038' }); pop(); }
}
function drainIns(t, c) {                                             // что жрёт: 1 экран, 2 фон, 3 поиск сети
  if (!c.fg) mapBg(28740, t); if (c.bg) return;
  push(540, 760, 1, 0.01); card(0, 0, 900, 820, 0, 28741, '#fbfaf2'); txt('ЧТО ЖРЁТ БАТАРЕЮ', 0, -350, 50, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  [[c.one, '1', 'экран и яркость', '#ffd23a'], [c.two, '2', 'навигация, музыка в фоне', '#5ab8ff'], [c.three, '3', 'поиск сети без связи', '#ff5a5a']].forEach(([tt, n, s, col], i) => { if (t < tt - 0.3) return;
    push(0, -180 + i * 190, popK(t, tt - 0.3, 0.3)); ellP(-340, 0, 56, 56, col, { seed: 28742 + i, lw: 2.4 }); txt(n, -340, 18, 60, { font: 'Inter Black', col: '#1c1512' }); txt(s, 60, 14, 44, { font: 'Inter Black', col: '#1c1512', maxW: 640 }); pop(); });
  if (t > c.tower - 0.2) { push(300, 320); for (let i = 0; i < 4; i++) rectP(-60 + i * 34, -20 - i * 22, 24, 30 + i * 22, i < 1 ? '#ff5a5a' : '#d8d2c4', { seed: 28750 + i, lw: 1.4 }); txt('?', 110, 0, 70, { font: 'Inter Black', col: '#c8243c' }); pop();
    txt('ищет вышку всю ночь', -150, 330, 36, { font: 'Inter Black', col: '#c8243c', maxW: 420 }); }
  pop(); label(540, 1260, 'apple.com/batteries', 0, '#f4e6a8', 0.02, 30);
}
function tipsIns(t, c) {                                              // что делать в походе
  if (!c.fg) mapBg(28760, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 820, 0, 28761, '#fbfaf2'); txt('НЕТ СВЯЗИ — ЭКОНОМЬ', 0, -350, 48, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  [[c.plane, 'авиарежим'], [c.bright, 'яркость вниз'], [c.saver, 'энергосбережение'], [c.settings, 'Настройки → Аккумулятор']].forEach(([tt, s], i) => { if (t < tt - 0.3) return;
    check(-360, -200 + i * 150, 0.8, pr(t, tt - 0.3, tt + 0.1)); txt(s, -300, -186 + i * 150, 46, { font: 'Inter Black', col: i === 3 ? '#2a5a8a' : '#1c1512', align: 'left', maxW: 660 }); });
  pop(); if (t > c.eat - 0.2) { push(540, 1280, popK(t, c.eat - 0.2, 0.3), 0.03); ransom('КТО СКОЛЬКО СЪЕЛ', 0, 0, 84, 28770, { reveal: 1, pop: true }); pop(); }
}
