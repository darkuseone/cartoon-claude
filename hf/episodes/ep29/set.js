/* Эп. 29 «Кот всегда падает на лапы?» — декорация: комната на 9-м этаже панельки, апрельский день, окно нараспашку, занавеска дышит на ветру.
   Том на подоконнике охотится на голубя на внешнем отливе; Никита стоит с лейкой и поливает цветы. У стены — москитная сетка, порванная когтями (Том уже пробовал).
   Лор: на шкафу переноска «ВЕТКЛИНИКА» (эп. 22, 24), счёт трофеев когтем на обоях (эп. 24). 2.5D: город 2.4, стена и окно 1.35, подоконник и герои 1.0, край занавески 0.6. */

const SILL = 1180, FLOOR = 1700, WX0 = 540, WX1 = 1090, WY0 = 420, SKY = '#7ec8f2';
/* ---------- реквизит */
function wateringCan(x, y, s, rot = 0, pour = 0) { push(x, y, s, rot); piece([[-50, -60], [50, -60], [44, 30], [-44, 30]], '#3ab08a', { seed: 29001, lw: 2.4, shade: () => stroke([[-40, -20], [40, -20]], '#2a9070', 4) });
  stroke([[44, -10], [110, -60]], '#3ab08a', 12); ellP(114, -64, 12, 8, '#2a9070', { seed: 29002, lw: 1.6 }); stroke(spline([[-50, -50], [-90, -30], [-50, 10]], false, 5), '#2a9070', 8);
  if (pour > 0) for (let i = 0; i < 6; i++) { const ph = (FRAME * 0.13 + i / 6) % 1; dot(118 + ph * 30, -60 + ph * 120, 4, '#7ec8f2', pour * (1 - ph)); } pop(); }
function pigeonP(x, y, s, t, o = {}) { const bob = Math.sin(t * 6) * 6 * (o.bob ?? 1), fl = o.flap ? Math.sin(t * 30) : 0; push(x, y + bob * 0.3, s, o.flip ? 0 : 0, o.flip ? -1 : 1);
  blobP([[-60, 0], [-50, -50], [0, -70], [60, -40], [70, 0], [20, 20], [-40, 20]], '#8a92a8', { seed: 29010, lw: 2.2, shade: () => { piece([[-40, -40], [40, -50], [30, -10], [-30, -6]], '#6a7288', { seed: 29011, line: false }); stroke([[-30, -20], [20, -24]], '#4a5268', 3); } });
  if (fl) piece([[-10, -50], [-60 - 30 * fl, -120 - 40 * fl], [30, -60]], '#9aa2b8', { seed: 29012, lw: 2 });
  push(60, -70 + bob); ellP(0, 0, 30, 28, '#7a8298', { seed: 29013, lw: 2, shade: () => ellP(-4, 20, 22, 10, '#6aa88a', { seed: 29014, line: false, a: 0.8 }) }); dot(10, -6, 6, '#ff8a2a'); dot(10, -6, 3, '#1c1512'); piece([[26, 0], [46, 6], [26, 10]], '#d8c8b8', { raw: true, lw: 1.4 }); pop();
  piece([[-60, -10], [-110, -20], [-100, 10]], '#5a6278', { seed: 29015, lw: 2 }); stroke([[0, 20], [-4, 40]], '#e87a6a', 4); stroke([[24, 20], [26, 40]], '#e87a6a', 4); pop(); }
function netTorn(x, y, s) { push(x, y, s, 0.06); rectP(-120, -320, 240, 640, 'rgba(0,0,0,0)', { seed: 29020, lw: 6, line: true });
  ctx.save(); ctx.strokeStyle = 'rgba(40,40,40,0.55)'; ctx.lineWidth = 1.5 / S; for (let i = -110; i < 120; i += 14) { ctx.beginPath(); ctx.moveTo(i, -316); ctx.lineTo(i, 316); ctx.stroke(); } for (let j = -310; j < 320; j += 14) { ctx.beginPath(); ctx.moveTo(-116, j); ctx.lineTo(116, j); ctx.stroke(); } ctx.restore();
  piece(spline([[-40, 40], [20, 0], [60, 60], [30, 160], [-30, 140]], true, 6), '#f2e6b0', { raw: true, lw: 2 }); for (let i = 0; i < 4; i++) stroke([[-30 + i * 22, 30], [-10 + i * 22, 150]], '#c8b880', 3);   // дыра от когтей
  rectP(-130, -330, 260, 20, '#e8e8e8', { seed: 29021, lw: 2 }); rectP(-130, 310, 260, 20, '#e8e8e8', { seed: 29022, lw: 2 }); pop(); }
/* ---------- город с 9-го этажа (d 2.4) */
function springCity(t) {
  rectP(-400, -300, 1800, 1700, SKY, { seed: 29100, line: false, shade: () => {
    rectP(-400, 500, 1800, 900, '#a8dcf6', { seed: 29101, line: false, a: 0.8 });
    ellP(1050, 120, 70, 70, '#fff2a8', { seed: 29102, lw: 1.6 }); glowAdd(1050, 120, 300, 'rgba(255,240,180,1)', 0.5);
    for (let i = 0; i < 4; i++) { const x = ((i * 520 + t * 22) % 2200) - 500, y = 120 + i * 90; blobP([[x - 120, y], [x - 70, y - 50], [x, y - 70], [x + 80, y - 46], [x + 130, y], [x, y + 20]], '#fbfcff', { seed: 29110 + i, lw: 1.6 }); }
    for (let i = 0; i < 5; i++) { const x = ((i * 300 + t * 70) % 1900) - 300, y = 300 + Math.sin(t * 2 + i) * 20 + i * 30; stroke([[x - 14, y - 6], [x, y], [x + 14, y - 6]], '#2a3040', 3); }   // птицы
    for (let i = 0; i < 7; i++) { const bx = -380 + i * 260, bh = 520 + (i * 173 % 300), c = ['#e8d8c0', '#d8c8b8', '#f2e2c8', '#c8d0d8'][i % 4];   // панельки напротив
      rectP(bx, 1300 - bh, 220, bh + 200, c, { seed: 29120 + i, lw: 1.6, shade: () => { for (let yy = 1300 - bh + 30; yy < 1400; yy += 56) for (let xx = bx + 16; xx < bx + 210; xx += 48) { rectP(xx, yy, 30, 36, '#5a8ab8', { seed: 29200 + xx + yy, lw: 1, tex: false }); if ((xx + yy) % 5 === 0) rectP(xx - 4, yy + 36, 38, 10, '#f2f2f2', { seed: 29300 + xx + yy, line: false }); } } }); }
    for (let i = 0; i < 10; i++) blobP([[-380 + i * 180, 1300], [-330 + i * 180, 1200 - (i % 3) * 30], [-270 + i * 180, 1300]], '#5ab85a', { seed: 29150 + i, lw: 1.4 });   // зелёные кроны далеко внизу
  } });
}
/* ---------- стена с окном (d 1.35) */
function roomWall(t, o = {}) {
  rectP(-400, -300, 1800, 2100, '#f6e6a8', { seed: 29400, line: false, step: 70, shade: () => {
    for (let y = -260; y < 1700; y += 160) for (let x = -360 + ((y / 160) % 2) * 80; x < 1400; x += 160) { ellP(x, y, 14, 14, '#e88a7a', { seed: 29401 + x + y, line: false, a: 0.6, tex: false }); for (let k = 0; k < 4; k++) ellP(x + Math.cos(k * 1.57) * 18, y + Math.sin(k * 1.57) * 18, 10, 6, '#f2a898', { seed: 29500 + k, line: false, a: 0.5, tex: false }); }   // цветочки
  } });
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(WX0, WY0, WX1 - WX0, SILL - WY0); ctx.restore();
  [[WX0 - 20, WY0 - 20, WX1 - WX0 + 40, 24], [WX0 - 20, WY0 - 20, 24, SILL - WY0 + 20], [WX1 - 4, WY0 - 20, 24, SILL - WY0 + 20], [810, WY0, 14, SILL - WY0]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#fbfaf6', { seed: 29410 + i, lw: 2 }));
  if (o.closed) { rectP(WX0, WY0, WX1 - WX0, SILL - WY0, 'rgba(200,230,250,0.25)', { seed: 29420, raw: true, lw: 2.4, tex: false }); stroke([[WX0 + 60, WY0 + 60], [WX0 + 200, WY0 + 200]], '#ffffff', 10, { a: 0.6 }); stroke([[WX0 + 320, WY0 + 80], [WX0 + 420, WY0 + 180]], '#ffffff', 8, { a: 0.5 }); }
  else { push(WX1 + 10, WY0); piece([[0, 0], [170, 60], [170, SILL - WY0 + 40], [0, SILL - WY0]], 'rgba(200,230,250,0.35)', { seed: 29421, raw: true, lw: 2.4, tex: false }); rectP(0, 0, 14, SILL - WY0, '#fbfaf6', { seed: 29422, lw: 1.6 }); pop(); }   // створка распахнута наружу
  rectP(WX0 - 40, SILL - 40, WX1 - WX0 + 80, 30, '#c8c8c8', { seed: 29425, lw: 1.6 });                                                       // внешний отлив
  if (o.pigeon !== false) pigeonP(o.pigeonX ?? 990, SILL - 82, 1.05, t, { flip: true, flap: o.flap });
  push(170, 300); rectP(-110, -150, 220, 300, '#fbfaf2', { seed: 29430, lw: 2, shade: () => { txt('АПРЕЛЬ', 0, -100, 34, { font: 'Inter Black', col: '#c8243c' }); for (let i = 0; i < 20; i++) rectP(-90 + (i % 5) * 38, -60 + Math.floor(i / 5) * 46, 30, 36, i === 13 ? '#ffd23a' : '#f2ead8', { seed: 29431 + i, lw: 1 }); } }); pop();   // календарь
  push(250, 760); for (let i = 0; i < 4; i++) { stroke([[i * 18, 0], [i * 18 + 6, 70]], '#8a3a2a', 4); } stroke([[-10, 40], [80, 30]], '#8a3a2a', 4); stroke([[100, 0], [106, 70]], '#8a3a2a', 4); pop();   // счёт трофеев когтем
  rectP(-200, 500, 260, 22, '#8a5a3a', { seed: 29440, lw: 1.8 }); [[-180, '#c8343c'], [-130, '#3a6ac8'], [-90, '#e8c83a'], [-50, '#3ab08a']].forEach(([x, c], i) => rectP(x, 380, 34, 120, c, { seed: 29441 + i, lw: 1.4 }));   // полка с книгами
  clockP(320, 540, 54, 13, 20, t);
  push(-60, 1680); rectP(-200, -820, 420, 820, '#c89a6a', { seed: 29450, lw: 2.4, shade: () => stroke([[0, -820], [0, 0]], '#a87a4a', 4) }); push(40, -900, 0.55); rectP(-130, -250, 260, 250, '#3a6ac8', { seed: 29451, lw: 2.6 }); rectP(30, -200, 76, 40, '#fbfaf2', { seed: 29452, lw: 1.4 }); txt('ВЕТКЛИНИКА', 68, -174, 10, { font: 'Inter Black', col: '#c8243c' }); pop(); pop();   // шкаф с переноской
}
/* ---------- подоконник, пол, мелочи (d 1.0) */
function roomMid(t, o = {}) {
  rectP(-400, FLOOR - 40, 1800, 700, '#b8804a', { seed: 29600, step: 60, shade: () => { for (let y = FLOOR - 20; y < 2300; y += 40) for (let x = -400 + (y % 80); x < 1400; x += 160) stroke([[x, y], [x + 80, y + 40]], '#9a6a3a', 2); } });   // паркет ёлочкой
  ellP(380, FLOOR + 80, 380, 70, '#c84a5a', { seed: 29601, lw: 2.4, shade: () => ellP(0, 0, 300, 50, '#e86a7a', { seed: 29602, line: false }) });   // коврик
  rectP(WX0 - 60, SILL, WX1 - WX0 + 120, 34, '#fbfaf6', { seed: 29610, lw: 2.4 }); rectP(WX0 - 20, SILL + 34, WX1 - WX0 + 40, 140, '#e8e2d2', { seed: 29611, lw: 2, shade: () => { for (let y = SILL + 50; y < SILL + 170; y += 22) stroke([[WX0, y], [WX1, y]], '#b8b0a0', 3); } });   // подоконник и батарея
  [[600, '#c86a3a', '#e85a8a'], [700, '#3a8ac8', '#ffd23a']].forEach(([x, c, fl], i) => { push(x, SILL); piece([[-32, 0], [32, 0], [26, -60], [-26, -60]], c, { seed: 29620 + i, lw: 2 }); stroke([[0, -60], [0, -150]], '#3a9a4a', 5); for (let k = 0; k < 5; k++) ellP(Math.cos(k * 1.26) * 18, -160 + Math.sin(k * 1.26) * 18, 12, 12, fl, { seed: 29625 + k, lw: 1.2 }); dot(0, -160, 8, '#ffd23a'); pop(); });
  netTorn(1250, FLOOR - 340, 0.9);
  push(120, FLOOR + 40, 0.8); blobP([[-30, 0], [-20, -24], [20, -24], [36, -4], [20, 6]], '#8a8a9a', { seed: 29640, lw: 1.8 }); stroke(spline([[-30, -4], [-60, -10], [-80, 10]], false, 5), '#8a8a9a', 3); pop();   // игрушечная мышь
  push(1150, FLOOR); rectP(-40, -380, 80, 380, '#d8b88a', { seed: 29650, lw: 2 }); ellP(0, -380, 110, 24, '#c8a870', { seed: 29651, lw: 2 }); for (let y = -360; y < 0; y += 30) stroke([[-40, y], [40, y + 10]], '#b89868', 2); pop();   // когтеточка
}
function curtainFg(t) { const w = Math.sin(t * 1.3) * 30 + Math.sin(t * 3.1) * 10; piece(spline([[1080, -100], [1240, -100], [1250 + w, 600], [1230 + w * 1.4, 1300], [1060 + w * 1.6, 1300], [1080 + w * 0.6, 600]], true, 8), '#f2a8b8', { seed: 29700, lw: 2.4, shade: () => { for (let i = 0; i < 4; i++) stroke([[1100 + i * 36, -80], [1100 + i * 36 + w * (0.6 + i * 0.2), 1280]], '#e888a0', 4); } }); }
function roomLight(t, fn) { lightmap('#c8bca8', () => { radial(820, 760, 760, 'rgba(255,250,220,1)', 0.95); cone(1000, 300, 600, 1500, 520, 'rgba(255,245,200,1)', 0.35); radial(300, 1200, 600, 'rgba(255,220,180,1)', 0.35); if (fn) fn(); });
  for (let i = 0; i < 10; i++) { const ph = (t * 0.05 + i * 0.13) % 1; dot(700 + Math.sin(i * 7 + t) * 200, 500 + ph * 900, 2.4, '#fffbe8', 0.6 * Math.sin(Math.PI * ph)); } }   // пылинки в луче

// ------------------------------------------------------------------ вставки: негатоскоп ветклиники (рентген)
function xrayBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#0e2a3e', { seed, line: false, step: 80, shade: () => { for (let x = -100; x < 1200; x += 90) stroke([[x, -100], [x, 2100]], '#163a54', 2); for (let y = -100; y < 2100; y += 90) stroke([[-100, y], [1200, y]], '#163a54', 2);
    push(860, 1560, 1.3, 0.3); ctx.globalAlpha = 0.25; for (let i = 0; i < 6; i++) ellP(0, -i * 70, 60 - i * 6, 26, '#cfe8ff', { seed: seed + i, line: false }); stroke([[0, 0], [0, -420]], '#cfe8ff', 12); ctx.globalAlpha = 1; pop(); } });   // «позвоночник» на снимке
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, 'rgba(170,220,255,0.18)'); g.addColorStop(1, 'rgba(0,10,20,0.55)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function catSil(x, y, s, rot, col = '#1c1512', legs = 'down') { push(x, y, s, rot); blobP([[-70, 0], [-60, -40], [0, -50], [60, -40], [70, 0], [0, 30]], col, { seed: 29800, line: false });
  ellP(80, -30, 34, 30, col, { seed: 29801, line: false }); piece([[60, -50], [70, -80], [86, -54]], col, { raw: true, line: false }); piece([[90, -54], [104, -80], [110, -46]], col, { raw: true, line: false });
  const L = legs === 'spread' ? [[-60, 10, -110, 50], [-30, 20, -50, 80], [40, 20, 60, 80], [60, 10, 110, 50]] : [[-50, 20, -54, 70], [-20, 20, -22, 70], [30, 20, 32, 70], [55, 20, 58, 70]];
  L.forEach(([a, b, c, d]) => stroke([[a, b], [c, d]], col, 14)); stroke(spline([[-70, -10], [-120, -40], [-140, 0]], false, 5), col, 12); pop(); }
function reflexIns(t, c) {                                            // рефлекс переворота: 3–4 недели
  if (!c.fg) xrayBg(29810, t); if (c.bg) return;
  push(540, 740, 1, -0.01); card(0, 0, 900, 760, 0, 29811, '#fbfaf2'); txt('РЕФЛЕКС ПЕРЕВОРОТА', 0, -320, 48, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  [[-300, Math.PI, 'спиной вниз'], [-100, Math.PI * 0.6, 'голова'], [100, Math.PI * 0.25, 'спина'], [300, 0, 'лапы вниз']].forEach(([x, r, s], i) => { if (t < c.head - 0.6 + i * 0.35) return;
    catSil(x - 10, -60, 0.8, r, i === 3 ? '#2a8a3a' : '#1c1512'); txt(s, x, 80, 30, { font: 'Inter Black', col: '#4a4038', maxW: 190 }); if (i < 3) piece([[x + 70, -60], [x + 100, -60], [x + 85, -40]], '#c8243c', { raw: true, line: false }); });
  if (t > c.weeks - 0.2) { push(0, 220, popK(t, c.weeks - 0.2, 0.3)); rectP(-260, -50, 520, 100, '#ffd23a', { seed: 29812, lw: 2 }); txt('у котят с 3–4 недель', 0, 14, 40, { font: 'Inter Black', col: '#1c1512', maxW: 480 }); pop(); }
  pop(); label(540, 1240, 'Cat righting reflex · Wikipedia', 0, '#f4e6a8', 0.02, 30);
}
function clinicIns(t, c) {                                            // 1987, Нью-Йорк: 132 кота за 5 месяцев
  if (!c.fg) xrayBg(29820, t); if (c.bg) return;
  push(540, 740, 1, 0.01); card(0, 0, 900, 820, 0, 29821, '#fbfaf2'); txt('НЬЮ-ЙОРК, 1987', 0, -350, 50, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  const n = Math.round(132 * sm(pr(t, c.n132 - 0.8, c.n132 + 0.4))); for (let i = 0; i < n; i++) { const x = -390 + (i % 22) * 37, y = -270 + Math.floor(i / 22) * 40; ellP(x, y, 14, 13, i < Math.round(n * 0.9) ? '#8f8475' : '#c8c2b8', { seed: 29830 + (i % 7), lw: 1, tex: false }); piece([[x - 12, y - 6], [x - 8, y - 20], [x - 2, y - 10]], '#8f8475', { raw: true, line: false }); }
  if (t > c.n132 - 0.2) txt('132 кота за 5 месяцев', 0, 30, 44, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  if (t > c.p90 - 0.2) { push(0, 130, popK(t, c.p90 - 0.2, 0.3)); txt('выжили 90 %', 0, 0, 60, { font: 'Inter Black', col: '#2a6a3a' }); txt('— после лечения', 0, 56, 36, { font: 'Inter Black', col: '#c8243c' }); pop(); }
  if (t > c.fract - 0.2) txt('переломы · морды · грудь', 0, 290, 40, { font: 'Inter Black', col: '#4a4038', maxW: 840 });
  pop(); label(540, 1290, 'Whitney & Mehlhaff, JAVMA 1987', 0, '#f4e6a8', -0.02, 30);
}
function speedIns(t, c) {                                             // разгоняется и растопыривается
  if (!c.fg) xrayBg(29840, t); if (c.bg) return;
  push(540, 740, 1, -0.01); card(0, 0, 900, 760, 0, 29841, '#fbfaf2'); txt('С БОЛЬШОЙ ВЫСОТЫ', 0, -320, 48, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  const k = sm(pr(t, c.relax - 0.3, c.relax + 0.5)); catSil(-160, -40 + Math.sin(t * 8) * 6, 1.3, 0, '#8f8475', k > 0.5 ? 'spread' : 'down');
  for (let i = 0; i < 5; i++) stroke([[-320 + i * 70, -230], [-320 + i * 70, -150]], '#5ab8ff', 6, { a: 0.6 });
  if (t > c.kmh - 0.3) { push(240, -60, popK(t, c.kmh - 0.3, 0.3)); ellP(0, 0, 120, 120, '#f2ead8', { seed: 29842, lw: 3 }); const a = -2.4 + 2.2 * sm(pr(t, c.kmh - 0.3, c.kmh + 0.6)); stroke([[0, 0], [Math.cos(a) * 90, Math.sin(a) * 90]], '#c8243c', 8); txt('~100 км/ч', 0, 170, 44, { font: 'Inter Black', col: '#c8243c' }); pop(); }
  if (k > 0.5) txt('расслабился, растопырился', 0, 260, 40, { font: 'Inter Black', col: '#2a5a8a', maxW: 840 });
  pop(); if (t > c.squirrel) { push(540, 1260, popK(t, c.squirrel, 0.3), 0.03); ransom('БЕЛКА-ЛЕТЯГА', 0, 0, 90, 29843, { reveal: 1, pop: true }); pop(); }
}
function biasIns(t, c) {                                              // ошибка выжившего
  if (!c.fg) xrayBg(29850, t); if (c.bg) return;
  push(540, 740, 1, 0.01); card(0, 0, 900, 820, 0, 29851, '#fbfaf2'); txt('КОГО ПОСЧИТАЛИ', 0, -350, 50, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  rectP(180, -220, 220, 300, '#e8f2ff', { seed: 29852, lw: 2.4, shade: () => { txt('КЛИНИКА', 290, -180, 30, { font: 'Inter Black', col: '#2a5a8a' }); piece([[270, -150], [310, -150], [310, -110], [270, -110]], '#c8243c', { raw: true, line: false }); } });
  for (let i = 0; i < 6; i++) { const alive = i % 3 !== 2, k = alive ? sm(pr(t, c.notbrought - 1 + i * 0.15, c.notbrought + i * 0.15)) : 0; catSil(-350 + i * 40 + k * (420 - i * 20), -60 + (i % 2) * 70, 0.45, 0, alive ? '#8f8475' : '#c8c2b8'); }
  if (t > c.notbrought - 0.2) { stampX(-160, 60, 0.7, pr(t, c.notbrought - 0.2, c.notbrought + 0.2)); txt('погибших не везли', -150, 160, 38, { font: 'Inter Black', col: '#c8243c', maxW: 420 }); }
  if (t > c.lucky - 0.2) { txt('в статистике — только', 0, 260, 38, { font: 'Inter Black', col: '#1c1512', maxW: 840 }); txt('счастливчики', 0, 320, 52, { font: 'Inter Black', col: '#2a6a3a' }); }
  pop();
}
function netIns(t, c) {                                               // что делать
  if (!c.fg) xrayBg(29860, t); if (c.bg) return;
  push(540, 740, 1, -0.01); card(0, 0, 900, 760, 0, 29861, '#fbfaf2'); txt('КОТ И ОКНО', 0, -320, 50, { font: 'Inter Black', col: '#1c1512' });
  if (t > c.close - 0.2) { check(-360, -170, 0.8, pr(t, c.close - 0.2, c.close + 0.2)); txt('окно закрыто', -300, -156, 46, { font: 'Inter Black', col: '#1c1512', align: 'left', maxW: 660 }); }
  if (t > c.mesh - 0.2) { check(-360, -20, 0.8, pr(t, c.mesh - 0.2, c.mesh + 0.2)); txt('или прочная сетка', -300, -6, 46, { font: 'Inter Black', col: '#1c1512', align: 'left', maxW: 660 }); }
  if (t > c.mosq - 0.2) { stampX(-360, 130, 0.6, pr(t, c.mosq - 0.2, c.mosq + 0.2)); txt('москитка — для комаров', -300, 144, 46, { font: 'Inter Black', col: '#c8243c', align: 'left', maxW: 660 }); }
  pop(); label(540, 1240, 'ASPCA: «синдром высотных зданий»', 0, '#f4e6a8', 0.02, 30);
}
