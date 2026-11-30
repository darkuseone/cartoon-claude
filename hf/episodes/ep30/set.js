/* Эп. 30 «Кнопка на светофоре — пустышка?» — декорация: зимний перекрёсток в сумерках, снег, гирлянды над улицей, пекарня с тёплой витриной.
   Никита у столба жмёт жёлтую кнопку «ЖМИТЕ», изо рта пар; Том на заснеженном электрошкафу ловит снежинки. Мимо проезжают машины и трамвай.
   Лор: на шкафу наклейка «ВЕТКЛИНИКА» (эп. 22, 24). Выстрел: зелёный загорается, когда Никита перестаёт жать. 2.5D: небо и город 2.4, улица 1.35, тротуар и герои 1.0, сугроб и ветка 0.6. */

const WALK = 1700, BTNX = 575, BTNY = 1190, CAB = 1260, POLEX = 640;
/* ---------- реквизит */
function btnBox(x, y, s, t, o = {}) { push(x, y, s); rectP(-60, -90, 120, 180, '#f2c81a', { seed: 30001, lw: 2.6, shade: () => { txt('ЖМИТЕ', 0, -56, 24, { font: 'Inter Black', col: '#1c1512' }); txt('КНОПКУ', 0, -30, 20, { font: 'Inter Black', col: '#1c1512' }); } });
  ellP(0, 20, 34, 34, '#c8c8c8', { seed: 30002, lw: 2.4 }); ellP(0, 20 + (o.pressed ? 3 : 0), 24, 24, o.pressed ? '#a8a8a8' : '#e8e8e8', { seed: 30003, lw: 2 });
  if (o.lit) { ellP(0, 70, 20, 8, '#ff4a3a', { seed: 30004, lw: 1.4 }); glowAdd(0, 70, 40, 'rgba(255,80,60,1)', 0.6); txt('ЖДИТЕ', 0, 70, 14, { font: 'Inter Black', col: '#fbfaf2' }); }
  piece([[-62, -92], [62, -92], [50, -110], [-50, -110]], '#fbfcff', { seed: 30005, lw: 1.6 }); pop(); }          // снег на крышке
function pedSignal(x, y, s, green, t) { push(x, y, s); rectP(-60, -150, 120, 300, '#2a2a30', { seed: 30010, lw: 2.6 });
  ellP(0, -75, 46, 46, green ? '#2a1a1a' : '#ff3a2a', { seed: 30011, lw: 2, shade: () => { if (!green) { ellP(0, -20, 10, 10, '#2a1010', { seed: 30012, line: false }); rectP(-10, -10, 20, 36, '#2a1010', { seed: 30013, line: false }); } } });
  ellP(0, 75, 46, 46, green ? '#5aff6a' : '#1a2a1a', { seed: 30014, lw: 2, shade: () => { if (green) { ellP(0, -20, 10, 10, '#1a4a1a', { seed: 30015, line: false }); stroke([[0, -10], [-12, 30]], '#1a4a1a', 10); stroke([[0, 0], [14, 30]], '#1a4a1a', 10); } } });
  if (!green) glowAdd(0, -75, 160, 'rgba(255,60,40,1)', 0.6); else glowAdd(0, 75, 160, 'rgba(90,255,110,1)', 0.6);
  piece([[-62, -152], [62, -152], [52, -172], [-52, -172]], '#fbfcff', { seed: 30016, lw: 1.6 }); pop(); }
function carP(x, y, s, col, seed, dir = 1) { push(x, y, s, 0, dir); blobP([[-160, 0], [-150, -60], [-80, -70], [-50, -120], [60, -120], [100, -70], [160, -60], [170, 0]], col, { seed, lw: 2.6, shade: () => { piece([[-40, -110], [50, -110], [80, -72], [-60, -72]], '#9ac8e8', { seed: seed + 1, lw: 1.6 }); } });
  [-100, 100].forEach((a, i) => ellP(a, 0, 30, 30, '#1c1c1c', { seed: seed + 2 + i, lw: 2, shade: () => ellP(0, 0, 12, 12, '#8a8a8a', { seed: seed + 4, line: false }) }));
  ellP(160, -40, 12, 8, '#fff6c8', { seed: seed + 5, lw: 1.4 }); glowAdd(200, -40, 120, 'rgba(255,240,190,1)', 0.6); ellP(-160, -40, 8, 8, '#ff3a2a', { seed: seed + 6, lw: 1.2 }); pop(); }
function snowfall(t, n, seed, sz, sp) { const r = rng(seed); for (let i = 0; i < n; i++) { const x0 = -300 + r() * 1700, ph = (t * sp * (0.6 + r() * 0.6) + r()) % 1; dot(x0 + Math.sin(t * 1.3 + i) * 30, -200 + ph * 2300, sz * (0.6 + r() * 0.8), '#ffffff', 0.85); } }
function breathP(x, y, t, k = 1) { for (let i = 0; i < 3; i++) { const ph = (t * 0.9 + i / 3) % 1; ellP(x + ph * 60, y - ph * 50, 14 + ph * 30, 10 + ph * 20, '#ffffff', { seed: 30020 + i, line: false, a: 0.45 * (1 - ph) * k, tex: false }); } }
/* ---------- небо и город (d 2.4) */
function duskCity(t) {
  rectP(-400, -300, 1800, 1700, '#3a2a6a', { seed: 30100, line: false, shade: () => {
    rectP(-400, 200, 1800, 500, '#7a3a7a', { seed: 30101, line: false, a: 0.8 }); rectP(-400, 550, 1800, 500, '#e8784a', { seed: 30102, line: false, a: 0.55 });
    ellP(200, 160, 40, 40, '#f6f0d8', { seed: 30103, lw: 1.4 }); glowAdd(200, 160, 160, 'rgba(240,230,210,1)', 0.3);
    push(950, 1000); rectP(-14, -700, 28, 700, '#2a2040', { seed: 30104, line: false }); ellP(0, -560, 50, 30, '#2a2040', { seed: 30105, line: false }); dot(0, -700, 8, (t * 2 % 1) < 0.5 ? '#ff4a4a' : '#5a1a1a'); pop();   // телебашня
    for (let i = 0; i < 9; i++) { const bx = -380 + i * 200, bh = 300 + (i * 151 % 280); rectP(bx, 1000 - bh, 180, bh + 200, ['#2a2050', '#322660', '#261c48'][i % 3], { seed: 30120 + i, lw: 1.4, shade: () => { const q = rng(30140 + i); for (let yy = 1000 - bh + 24; yy < 1060; yy += 40) for (let xx = bx + 14; xx < bx + 170; xx += 34) if (q() < 0.5) rectP(xx, yy, 16, 22, '#ffd27a', { seed: 30200 + xx + yy, line: false, tex: false }); } }); }
    snowfall(t, 60, 30150, 2.4, 0.08);
  } });
}
/* ---------- улица (d 1.35): фасады, пекарня, гирлянды, фонарь, машины и трамвай */
function streetMid(t, o = {}) {
  rectP(-400, 300, 900, 1100, '#c86a4a', { seed: 30300, lw: 2.4, shade: () => { for (let y = 320; y < 1400; y += 40) stroke([[-400, y], [500, y]], '#b05a3c', 2); } });       // кирпичный дом слева
  push(80, 1000); rectP(-220, -260, 440, 300, '#3a2a20', { seed: 30310, lw: 2.6 }); rectP(-200, -240, 400, 260, '#ffcf7a', { seed: 30311, line: false, tex: false, shade: () => {
    for (let i = 0; i < 4; i++) ellP(-140 + i * 90, -40, 36, 22, '#c8803a', { seed: 30312 + i, lw: 1.6 }); for (let i = 0; i < 3; i++) blobP([[-120 + i * 110, -140], [-90 + i * 110, -180], [-60 + i * 110, -140]], '#d89a4a', { seed: 30316 + i, lw: 1.6 }); } });
  rectP(-230, -340, 460, 70, '#2a5a3a', { seed: 30320, lw: 2.2 }); txt('ПЕКАРНЯ', 0, -302, 40, { font: 'Inter Black', col: '#fbe8a8' }); glowAdd(0, -110, 300, 'rgba(255,200,120,1)', 0.5); pop();
  rectP(800, 250, 700, 1150, '#4a6a8a', { seed: 30330, lw: 2.4, shade: () => { for (let yy = 300; yy < 1000; yy += 140) for (let xx = 840; xx < 1400; xx += 140) rectP(xx, yy, 80, 100, (xx + yy) % 3 ? '#ffd27a' : '#2a3a4a', { seed: 30331 + xx + yy, lw: 1.6 }); } });   // дом справа
  for (let i = 0; i < 16; i++) { const x = -360 + i * 110, y = 230 + Math.sin(i * 0.8) * 26; stroke([[x, y], [x + 110, 230 + Math.sin((i + 1) * 0.8) * 26]], '#1c1c1c', 2);   // гирлянда над улицей
    const c = ['#ffd23a', '#ff5a5a', '#5ad8ff'][i % 3], on = Math.sin(t * 3 + i * 1.3) > -0.4; dot(x + 55, y + 14, 10, on ? c : '#4a4a4a'); if (on) glowAdd(x + 55, y + 14, 44, c, 0.55); }
  const tx = ((t * 260) % 4200) - 1400; push(tx, 1330); rectP(-420, -260, 840, 230, '#c8343c', { seed: 30340, lw: 2.6, shade: () => { for (let i = 0; i < 6; i++) rectP(-380 + i * 130, -220, 100, 110, '#ffe8a8', { seed: 30341 + i, lw: 1.6 }); txt('ТРАМВАЙ 7', 0, -70, 34, { font: 'Inter Black', col: '#fbfaf2' }); } });   // трамвай
  stroke([[0, -260], [-60, -360]], '#2a2a2a', 4); [-300, 300].forEach((a, i) => ellP(a, -26, 34, 34, '#1c1c1c', { seed: 30348 + i, lw: 2 })); pop();
  rectP(-400, 1330, 1800, 80, '#5a5a66', { seed: 30350, line: false });
  const c1 = ((t * 520) % 2600) - 600, c2 = 1600 - ((t * 430 + 900) % 2600); carP(c1, 1400, 0.85, '#3a7ac8', 30360, 1); carP(c2, 1420, 0.9, '#e8a81a', 30370, -1);   // машины
}
/* ---------- тротуар (d 1.0): зебра, столб, кнопка, светофор, шкаф, сугробы, урна, фонарь */
function walkMid(t, o = {}) {
  rectP(-400, 1440, 1800, 900, '#6a6a76', { seed: 30400, line: false, shade: () => { for (let i = 0; i < 8; i++) rectP(-300 + i * 170, 1460, 110, 160, '#e8eef4', { seed: 30401 + i, line: false, a: 0.85 }); } });   // зебра
  rectP(-400, 1640, 1800, 700, '#c8ccd8', { seed: 30410, step: 60, shade: () => { const r = rng(30411); for (let i = 0; i < 40; i++) ellP(-380 + r() * 1760, 1680 + r() * 500, 30 + r() * 40, 10, '#fbfcff', { seed: 30412 + i, line: false, a: 0.8 }); } });   // заснеженный тротуар
  rectP(-400, 1630, 1800, 24, '#8a8a96', { seed: 30420, lw: 2 });                                                     // бордюр
  stroke([[POLEX, 1660], [POLEX, 380]], '#3a3a44', 22); pedSignal(POLEX + 80, 720, 0.9, o.green, t); stroke([[POLEX, 720], [POLEX + 20, 720]], '#3a3a44', 12);
  btnBox(BTNX, BTNY, 1, t, { pressed: o.pressed, lit: o.lit !== false });
  push(880, WALK); rectP(-150, -(WALK - CAB), 300, WALK - CAB, '#7a8a7a', { seed: 30430, lw: 2.6, shade: () => { stroke([[-150, -300], [150, -300]], '#6a7a6a', 3); piece([[0, -380], [-20, -330], [6, -330], [-10, -290]], '#ffd23a', { raw: true, lw: 1.4 });
    push(60, -180, 1, 0.08); rectP(-60, -22, 120, 44, '#fbfaf2', { seed: 30431, lw: 1.4 }); txt('ВЕТКЛИНИКА', 0, 4, 14, { font: 'Inter Black', col: '#c8243c' }); pop(); } });
  piece(spline([[-160, -(WALK - CAB)], [-120, -(WALK - CAB) - 30], [0, -(WALK - CAB) - 40], [120, -(WALK - CAB) - 30], [160, -(WALK - CAB)]], true, 6), '#fbfcff', { seed: 30432, lw: 2 }); pop();   // шкаф со снежной шапкой
  push(1150, WALK); rectP(-50, -140, 100, 140, '#2a5a3a', { seed: 30440, lw: 2.2 }); ellP(0, -140, 56, 14, '#fbfcff', { seed: 30441, lw: 1.6 }); pop();   // урна
  push(-120, WALK); stroke([[0, 0], [0, -1200]], '#2a2a30', 16); stroke([[0, -1200], [120, -1240]], '#2a2a30', 12); piece([[100, -1250], [170, -1250], [160, -1210], [110, -1210]], '#ffe8a8', { seed: 30450, lw: 2 }); pop();   // фонарь
  blobP([[-400, 1720], [-300, 1640], [-160, 1660], [-60, 1720]], '#fbfcff', { seed: 30460, lw: 2 }); blobP([[1000, 1720], [1100, 1650], [1260, 1640], [1400, 1720]], '#fbfcff', { seed: 30461, lw: 2 });   // сугробы
}
function walkFg(t) { snowfall(t, 24, 30510, 6, 0.14); }
function streetLight(t, o = {}) { lightmap('#8a84b0', () => { radial(80, 900, 520, 'rgba(255,200,120,1)', 0.8); cone(-30, 470, 0, 1800, 520, 'rgba(255,230,170,1)', 0.45); radial(POLEX + 80, 720, 420, o.green ? 'rgba(90,255,110,1)' : 'rgba(255,70,50,1)', 0.45);
  radial(900, 700, 700, 'rgba(160,150,255,1)', 0.3); radial(540, 1500, 700, 'rgba(255,230,200,1)', 0.35); }); }

// ------------------------------------------------------------------ вставки: асфальт с зеброй
function asphaltBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#4a4a52', { seed, line: false, step: 80, shade: () => { for (let i = 0; i < 9; i++) rectP(-100 + i * 160, -100, 90, 2200, '#e8eef4', { seed: seed + i, line: false, a: 0.75 }); const r = rng(seed + 20); for (let i = 0; i < 300; i++) dot(r() * 1180 - 100, r() * 2100 - 100, 2, '#2a2a30', 0.6); } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, 'rgba(255,220,180,0.08)'); g.addColorStop(1, 'rgba(10,0,20,0.6)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore(); snowfall(t, 30, seed + 40, 4, 0.08);
}
function miniBtn(x, y, s, dead) { push(x, y, s); rectP(-26, -34, 52, 68, dead ? '#c8c2a8' : '#f2c81a', { seed: 30600 + Math.round(x + y), lw: 1.4, tex: false }); ellP(0, 6, 12, 12, '#e8e8e8', { seed: 30601, lw: 1.2, tex: false }); pop(); }
function nytIns(t, c) {                                               // Нью-Йорк Таймс, 2004
  if (!c.fg) asphaltBg(30710, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 820, 0, 30711, '#f4efe2'); txt('The New York Times · 2004', 0, -350, 40, { font: 'DejaVu Serif', weight: 700, col: '#1c1512', maxW: 840 });
  stroke([[-420, -310], [420, -310]], '#1c1512', 3);
  const k = sm(pr(t, c.k3000 - 0.6, c.k3000 + 0.4)), dk = sm(pr(t, c.k2500 - 0.6, c.k2500 + 0.6));
  for (let i = 0; i < Math.round(40 * k); i++) { const x = -360 + (i % 10) * 80, y = -230 + Math.floor(i / 10) * 92; miniBtn(x, y, 1, i < Math.round(31 * dk)); if (i < Math.round(31 * dk)) stampX(x, y, 0.35, 1); }
  if (t > c.k3000 - 0.2) txt('3 250 кнопок на переходах', 0, 170, 44, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  if (t > c.k2500 - 0.2) { push(0, 260, popK(t, c.k2500 - 0.2, 0.3)); txt('2 500+ не работали', 0, 0, 58, { font: 'Inter Black', col: '#c8243c', maxW: 840 }); pop(); }
  if (t > c.comp - 0.2) txt('светофоры — на компьютере', 0, 340, 36, { font: 'Inter', weight: 800, col: '#4a4038', maxW: 840 });
  pop();
}
function liftIns(t, c) {                                              // закон 1990 и кнопка «закрыть»
  if (!c.fg) asphaltBg(30720, t); if (c.bg) return;
  push(540, 760, 1, 0.01); card(0, 0, 900, 820, 0, 30721, '#fbfaf2'); txt('КНОПКА «ЗАКРЫТЬ»', 0, -350, 48, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  push(-230, -20); rectP(-140, -240, 280, 440, '#c8ccd4', { seed: 30722, lw: 2.6 }); [[-50, -150, '1'], [50, -150, '2'], [-50, -50, '3'], [50, -50, '4']].forEach(([x, y, s], i) => { ellP(x, y, 34, 34, '#e8e8f0', { seed: 30723 + i, lw: 1.6 }); txt(s, x, y + 4, 30, { font: 'Inter Black', col: '#1c1512' }); });
  ellP(-50, 70, 34, 34, '#e8e8f0', { seed: 30728, lw: 1.6 }); txt('<|>', -50, 74, 24, { font: 'Inter Black', col: '#1c1512' }); ellP(50, 70, 34, 34, '#e8e8f0', { seed: 30729, lw: 1.6 }); txt('>|<', 50, 74, 24, { font: 'Inter Black', col: '#1c1512' });
  if (t > c.slow - 0.2) stampX(50, 70, 0.6, pr(t, c.slow - 0.2, c.slow + 0.2)); pop();
  if (t > c.y90 - 0.2) { push(200, -150, popK(t, c.y90 - 0.2, 0.3)); rectP(-200, -50, 400, 100, '#ffd23a', { seed: 30730, lw: 2 }); txt('США, закон 1990', 0, 14, 38, { font: 'Inter Black', col: '#1c1512', maxW: 370 }); pop(); }
  if (t > c.chair - 0.2) { txt('дверь держится', 200, 0, 40, { font: 'Inter Black', col: '#2a5a8a', maxW: 400 }); txt('пока заходит', 200, 50, 36, { font: 'Inter', weight: 800, col: '#4a4038', maxW: 400 }); txt('человек на коляске', 200, 96, 36, { font: 'Inter', weight: 800, col: '#4a4038', maxW: 400 }); }
  if (t > c.slow - 0.2) txt('часто ничего не ускоряет', 0, 310, 40, { font: 'Inter Black', col: '#c8243c', maxW: 840 });
  pop(); label(540, 1260, 'NYT, 2016 · ADA', 0, '#f4e6a8', 0.02, 30);
}
function thermoIns(t, c) {                                            // термостаты-пустышки
  if (!c.fg) asphaltBg(30740, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 820, 0, 30741, '#fbfaf2'); txt('ТЕРМОСТАТ В ОФИСЕ', 0, -350, 48, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  push(-230, -60); ellP(0, 0, 150, 150, '#e8e2d2', { seed: 30742, lw: 3 }); ellP(0, 0, 110, 110, '#fbfaf2', { seed: 30743, lw: 2 }); const a = t * 2.5; stroke([[0, 0], [Math.cos(a) * 90, Math.sin(a) * 90]], '#c8243c', 8); txt('22°', 0, 60, 34, { font: 'Inter Black', col: '#1c1512' }); pop();
  if (t > c.n70 - 0.2) { push(220, -100); for (let i = 0; i < 70; i++) { const x = -150 + (i % 10) * 34, y = -110 + Math.floor(i / 10) * 34; personIcon(x, y, 0.16, i < Math.round(51 * sm(pr(t, c.n51 - 0.4, c.n51 + 0.6))) ? '#c8243c' : '#8a8a96', 30750 + (i % 5)); } pop(); }
  if (t > c.n51 - 0.2) { push(0, 200, popK(t, c.n51 - 0.2, 0.3)); txt('51 из 70 монтажников', 0, 0, 52, { font: 'Inter Black', col: '#c8243c', maxW: 840 }); txt('ставили пустышки', 0, 60, 44, { font: 'Inter Black', col: '#1c1512', maxW: 840 }); pop(); }
  pop(); label(540, 1260, 'опрос ACHR News, 2003', 0, '#f4e6a8', 0.02, 30);
}
function controlIns(t, c) {                                           // иллюзия контроля и что делать
  if (!c.fg) asphaltBg(30760, t); if (c.bg) return;
  push(540, 700, 1, 0.01); card(0, 0, 900, 700, 0, 30761, '#fbfaf2'); txt('ИЛЛЮЗИЯ КОНТРОЛЯ', 0, -290, 52, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  txt('жмёшь → ждать спокойнее', 0, -190, 40, { font: 'Inter Black', col: '#2a5a8a', maxW: 840 });
  if (t > c.some - 0.2) { check(-360, -60, 0.8, pr(t, c.some - 0.2, c.some + 0.2)); txt('некоторые работают', -300, -46, 44, { font: 'Inter Black', col: '#1c1512', align: 'left', maxW: 660 }); txt('особенно ночью', -300, 6, 36, { font: 'Inter', weight: 800, col: '#4a4038', align: 'left', maxW: 660 }); }
  if (t > c.wait - 0.2) { pedSignal(-330, 190, 0.5, true, t); txt('жми — и жди зелёного', -240, 200, 44, { font: 'Inter Black', col: '#2a6a3a', align: 'left', maxW: 600 }); }
  pop();
}
