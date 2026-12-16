/* Эп. 38 «Бык бесится от красного?» — декорация: деревенский выгон у дедовой дачи, летний полдень.
   Жердяной забор через весь кадр; за ним — бык Борька (кольцо в носу, пар из ноздрей, роет копытом), дальше луг со стогами, дуб,
   коровы вдали, красный амбар, водонапорная башня, лес, деревня. Том сидит на столбе забора, вокруг порхает бабочка.
   Никита по эту сторону забора — только что перелез, в руке красная кепка. Лор: дедова канистра «ЯДОВИТ» (эп. 16) в траве у забора.
   2.5D: небо и даль 2.4, луг 1.4, бык 1.12, забор/герои 1.0, трава переднего плана 0.6. */

const FLOOR = 1700, POST = 1230, AMB = '#d8c8c0';
/* ---------- реквизит */
function capP(x, y, s, rot = 0) { push(x, y, s, rot); piece(spline([[-70, 10], [-66, -40], [0, -70], [66, -40], [70, 10]], true, 6), '#e8242c', { raw: true, lw: 2.4, seed: 38001 }); piece([[40, 0], [130, 8], [128, 24], [40, 20]], '#c81c24', { raw: true, lw: 2.2, seed: 38002 }); dot(0, -66, 7, '#c81c24'); pop(); }
function cloakP(x, y, s, k, t) { if (k <= 0) return; push(x, y, s * (0.6 + 0.4 * k)); piece(spline([[-150, 60], [-120, 10], [120, 10], [150, 60], [170, 420 + Math.sin(t * 3) * 6], [0, 440], [-170, 420]], true, 8), '#e8242c', { raw: true, lw: 2.6, seed: 38005, a: k,
  shade: () => { for (let i = -140; i < 160; i += 70) stroke([[i, 40], [i * 1.1, 420]], '#c81c24', 6); for (let i = 0; i < 6; i++) dot(-120 + i * 48, 400, 8, '#fbfaf2'); } }); pop(); }   // красная скатерть-плащ
function butterflyP(x, y, t, s = 1) { push(x, y, s); const f = Math.abs(Math.sin(t * 14)); [-1, 1].forEach(sd => { piece([[0, 0], [sd * 34 * f + sd * 4, -30], [sd * 40 * f + sd * 4, 4], [sd * 20 * f + sd * 2, 22]], '#ffd23a', { raw: true, lw: 1.4, seed: 38010 + sd }); }); stroke([[0, -10], [0, 14]], '#1c1512', 4); pop(); }
function canisterP(x, y, s) { push(x, y, s, -0.08); rectP(-60, -150, 120, 150, '#c8243c', { seed: 38015, lw: 2.4, shade: () => { piece([[-40, -120], [40, -40], [40, -120], [-40, -40]], '#a81c30', { raw: true, line: false }); } }); rectP(-20, -180, 40, 30, '#3a3a3a', { seed: 38016, lw: 2 });
  push(0, -70, 1, 0.02); rectP(-52, -18, 104, 36, '#fbfaf2', { seed: 38017, lw: 1.4 }); txt('ЯДОВИТ', 0, 8, 18, { font: 'Inter Black', col: '#1c1512' }); pop(); pop(); }
/* бык сбоку, морда влево: o.head (наклон), o.snort 0..1 (пар), o.stamp (копыто), o.lookY, o.chew */
function bullP(x, y, s, t, o = {}) {
  push(x, y, s); const BR = '#5a3424', BL = '#7a4a34', tw = Math.sin(t * 2.2) * 0.25;
  const tl = tube([[220, -40], [262, 20 + tw * 20], [258 + tw * 30, 140]], 16, 10); piece(tl.pts, BR, { raw: true, lw: 2, seed: 38020 }); ellP(258 + tw * 30, 156, 16, 26, '#2a1a14', { seed: 38021, lw: 1.6 });
  const st = (o.stamp ?? 0) * Math.max(0, Math.sin(t * 10)) * 40;
  [[-150, 0, -st], [-95, 1, 0], [135, 2, 0], [185, 3, 0]].forEach(([lx, i, dy]) => { const c = i % 2 ? BL : BR; const lg = tube([[lx, 60], [lx - 4, 170], [lx, 250 + dy]], 46, 34); piece(lg.pts, c, { raw: true, lw: 2.2, seed: 38030 + i }); rectP(lx - 22, 240 + dy, 44, 22, '#1c1512', { seed: 38035 + i, lw: 1.6 }); });
  blobP([[-230, -60], [-120, -140], [60, -110], [210, -100], [250, -10], [220, 90], [40, 110], [-150, 110], [-240, 40]], BR, { seed: 38040, shade: () => { ellP(-30, 70, 150, 40, BL, { seed: 38041, line: false, a: 0.8 }); ellP(-150, -100, 90, 40, '#6a3e2c', { seed: 38042, line: false }); } });
  push(-235, -30, 1, (o.head ?? 0.15) + Math.sin(t * 1.3) * 0.03);
  [-1, 1].forEach(sd => { const hx = -20 + sd * 40; piece(spline([[hx - 10, -80], [hx + sd * 50, -150], [hx + sd * 40, -190], [hx + sd * 30, -150], [hx + 10, -78]], true, 6), '#f4ead2', { raw: true, lw: 2, seed: 38050 + sd }); });   // рога
  [-1, 1].forEach(sd => ellP(-20 + sd * 80, -60, 34, 16, BL, { seed: 38055 + sd, lw: 2, rot: sd * 0.5 }));
  blobP([[-80, -90], [40, -90], [60, 20], [30, 110], [-70, 120], [-100, 20]], BR, { seed: 38060 });
  ellP(-30, 100, 66, 44, '#d8a08a', { seed: 38061, lw: 2 }); [-1, 1].forEach(sd => ellP(-30 + sd * 24, 104, 9, 12, '#5a2a24', { seed: 38062 + sd, line: false }));
  ctx.save(); ctx.strokeStyle = '#e8c04a'; ctx.lineWidth = 7 / S; ctx.beginPath(); ctx.arc(-30, 126, 18, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.restore();   // кольцо
  const ly = o.lookY ?? 0; [-1, 1].forEach(sd => { ellP(-30 + sd * 40, -20, 16, 13, '#fbfaf2', { seed: 38065 + sd, lw: 1.6 }); dot(-30 + sd * 40 + (o.lookX ?? -4), -18 + ly * 5, 7, '#1c1512'); stroke([[-30 + sd * 22, -40 - (o.brow ?? 1) * 6], [-30 + sd * 58, -34 + (o.brow ?? 1) * 4]], '#2a1a14', 6); });
  const sn = o.snort ?? 0; if (sn > 0) for (let i = 0; i < 3; i++) { const ph = (t * 1.6 + i / 3) % 1; [-1, 1].forEach(sd => ellP(-30 + sd * (30 + ph * 50), 130 + ph * 40, 12 + ph * 24, 10 + ph * 16, '#ffffff', { seed: 38070 + i, line: false, a: sn * 0.7 * (1 - ph) })); }
  if (o.chew) { const c = Math.sin(t * 8) * 4; stroke([[-60, 128 + c], [-40, 140 + c], [-10, 136 + c]], '#5ac83a', 5); }
  pop();
  if (o.dust) { const r = rng(38080); for (let i = 0; i < 8; i++) ellP(-200 + r() * 450, 240 + r() * 30 - o.dust * 40, 40 + r() * 40, 24 + r() * 20, '#e8d8b8', { seed: 38081 + i, line: false, a: 0.7 * o.dust }); }
  pop();
}
/* ---------- небо и даль (d 2.4) */
function farmSky(t) {
  rectP(-400, -300, 1800, 1500, '#5ab8f4', { seed: 38100, line: false, shade: () => {
    const g = ctx.createLinearGradient(0, -300, 0, 1000); g.addColorStop(0, '#2a8ae8'); g.addColorStop(1, '#bfe8ff'); ctx.fillStyle = g; ctx.fillRect(-400, -300, 1800, 1300);
    ellP(1050, 80, 80, 80, '#fff6c8', { seed: 38101, lw: 1.4 }); glowAdd(1050, 80, 320, 'rgba(255,250,210,1)', 0.7);
    for (let i = 0; i < 5; i++) { const cx = ((i * 380 + t * 14) % 2000) - 450, cy = 160 + (i % 3) * 110; [[0, 0, 110, 60], [-80, 20, 80, 46], [80, 14, 90, 50], [10, -40, 80, 50]].forEach(([dx, dy, rx, ry], k) => ellP(cx + dx, cy + dy, rx, ry, '#ffffff', { seed: 38102 + i * 4 + k, line: false })); }
    for (let i = 0; i < 4; i++) { const bx = ((i * 470 + t * 90) % 1900) - 400, by = 420 + i * 40 + Math.sin(t * 3 + i) * 20, w = Math.sin(t * 12 + i) * 12; stroke([[bx - 22, by - w], [bx, by], [bx + 22, by - w]], '#1c2a3a', 4); }   // ласточки
    piece(spline([[-400, 900], [-100, 820], [300, 860], [700, 800], [1100, 850], [1400, 820], [1400, 1100], [-400, 1100]], true, 8), '#3a7a4a', { raw: true, line: false });   // лес
    const r = rng(38120); for (let i = 0; i < 30; i++) { const x = -380 + i * 62, h = 60 + r() * 60; piece([[x, 900 - h + 60], [x - 34, 920], [x + 34, 920]], '#2a6a3a', { raw: true, line: false }); }
    push(980, 860); rectP(-14, -260, 28, 260, '#8a8a96', { seed: 38125, lw: 1.6 }); rectP(-60, -330, 120, 80, '#c8c8d4', { seed: 38126, lw: 1.8 }); piece([[-70, -330], [0, -380], [70, -330]], '#c8243c', { raw: true, lw: 1.6 }); pop();   // водонапорная башня
    [[60, '#f4e2c2', '#c8243c'], [220, '#c8d8f4', '#3a6ac8'], [380, '#f4d8a8', '#5a3a2a']].forEach(([x, w, r2], i) => { push(x, 900); rectP(-60, -70, 120, 70, w, { seed: 38130 + i, lw: 1.6 }); piece([[-74, -70], [0, -120], [74, -70]], r2, { raw: true, lw: 1.6 }); rectP(-16, -50, 32, 30, '#ffd27a', { seed: 38140 + i, line: false }); pop(); });   // деревня
  } });
}
/* ---------- луг за забором (d 1.4) */
function pasture(t) {
  piece(spline([[-400, 960], [0, 930], [500, 950], [900, 920], [1400, 950], [1400, 2000], [-400, 2000]], true, 8), '#6ac84a', { raw: true, line: false, shade: () => {
    const r = rng(38200); for (let i = 0; i < 120; i++) { const x = -380 + r() * 1760, y = 960 + r() * 700; stroke([[x, y], [x + 4, y - 18]], '#4aa83a', 4); }
    push(1180, 1020); rectP(-150, -150, 300, 150, '#c8342c', { seed: 38210, lw: 2.4, shade: () => { rectP(-50, -100, 100, 100, '#8a2420', { seed: 38211, lw: 2 }); stroke([[-50, -100], [50, 0]], '#fbfaf2', 6); stroke([[50, -100], [-50, 0]], '#fbfaf2', 6); } }); piece([[-170, -150], [0, -250], [170, -150]], '#8a2420', { raw: true, lw: 2.2 }); pop();   // амбар
    [[-180, 1010], [180, 1000]].forEach(([x, y], i) => { piece(spline([[x - 100, y], [x - 80, y - 110], [x, y - 160], [x + 80, y - 110], [x + 100, y]], true, 6), '#e8c45a', { raw: true, lw: 2, seed: 38220 + i, shade: () => { for (let k = 0; k < 10; k++) stroke([[x - 80 + k * 18, y - 10], [x - 70 + k * 16, y - 120]], '#c8a03a', 3); } }); });   // стога
    push(620, 1010); rectP(-24, -220, 48, 220, '#6a4a2a', { seed: 38230, lw: 2 }); [[-90, -260, 140], [80, -250, 130], [0, -340, 150]].forEach(([dx, dy, r3], k) => ellP(dx, dy, r3, r3 * 0.8, ['#3a9a3a', '#4aa84a', '#3a8a3a'][k], { seed: 38231 + k, lw: 1.8 })); pop();   // дуб
    [[300, 0.42, 1], [520, 0.36, -1]].forEach(([cx0, sc, d], i) => { const cx = cx0 + Math.sin(t * 0.3 + i) * 10; push(cx, 1010, sc, 0, d); [-50, -20, 40, 66].forEach((lx, k) => rectP(lx - 7, 20, 14, 70, '#fbfaf2', { seed: 38250 + i * 4 + k, lw: 2 }));
      rectP(-80, -50, 170, 80, '#fbfaf2', { seed: 38240 + i, lw: 2.4, shade: () => { ellP(-20, -20, 30, 22, '#1c1512', { seed: 38245 + i, line: false }); ellP(50, 0, 22, 18, '#1c1512', { seed: 38247 + i, line: false }); } });
      push(-100, -40 + Math.sin(t * 2 + i) * 6); ellP(0, 0, 34, 28, '#fbfaf2', { seed: 38248 + i, lw: 2 }); ellP(-14, 14, 18, 12, '#f0b8a8', { seed: 38249 + i, lw: 1.4 }); [-1, 1].forEach(sd => ellP(sd * 30 + 6, -22, 14, 7, '#1c1512', { seed: 38252 + sd, line: false, rot: sd * 0.4 })); pop(); pop(); })   // коровы вдали
  } });
}
/* ---------- забор и наша сторона (d 1.0) */
function fenceBack() {                                              // земля по ту сторону (вытоптанная у забора)
  rectP(-400, 1480, 1800, 300, '#9ac85a', { seed: 38300, line: false, shade: () => { const r = rng(38301); for (let i = 0; i < 30; i++) ellP(-380 + r() * 1760, 1520 + r() * 140, 40 + r() * 60, 10, '#b8a06a', { seed: 38302 + i, line: false, a: 0.6 }); } });
}
function fenceFront(t) {
  [[60, 1250, 0], [330, 1260, 1], [860, POST, 2], [1230, 1250, 3]].forEach(([x, top, i]) => { rectP(x - 28, top, 56, 1660 - top, '#8a5a32', { seed: 38310 + i, lw: 2.4, shade: () => { stroke([[x - 10, top + 30], [x - 6, 1640]], '#6a4426', 5); } }); ellP(x, top, 28, 8, '#b8844a', { seed: 38315 + i, lw: 1.6 }); });
  [[1395, 1375, 0], [1530, 1522, 1]].forEach(([y0, y1, i]) => { piece([[-300, y0 - 18], [1400, y1 - 22], [1400, y1 + 14], [-300, y0 + 18]], '#a8743e', { raw: true, lw: 2.4, seed: 38320 + i, shade: () => stroke([[-300, y0 - 4], [1400, y1 - 6]], '#8a5a32', 5) }); });
}
function ourSide(t) {
  rectP(-400, 1640, 1800, 700, '#58b83a', { seed: 38400, step: 60, shade: () => { const r = rng(38401); for (let i = 0; i < 160; i++) { const x = -380 + r() * 1760, y = 1650 + r() * 600; stroke([[x, y], [x + 5, y - 24]], '#3a9a2a', 5); }
    for (let i = 0; i < 14; i++) { const x = -300 + r() * 1600, y = 1700 + r() * 400; [0, 1, 2, 3, 4].forEach(k => ellP(x + Math.cos(k * 1.26) * 12, y + Math.sin(k * 1.26) * 12, 9, 6, '#fbfaf2', { seed: 38410 + i * 5 + k, line: false, rot: k * 1.26 })); dot(x, y, 7, '#ffd23a'); } } });   // ромашки
  canisterP(1120, 1760, 0.8);
}
function grassFg(t) { [[-40, 2000, 1], [1120, 2000, -1]].forEach(([x, y, sd], j) => { for (let i = 0; i < 9; i++) { const sw = Math.sin(t * 1.5 + i) * 10; stroke(spline([[x + sd * i * 22, y], [x + sd * i * 22 + sw, y - 160 - (i % 3) * 60], [x + sd * (i * 22 + 20) + sw * 1.5, y - 260 - (i % 3) * 70]], false, 6), ['#3a9a2a', '#4ab83a'][i % 2], 12); } }); }
function farmLight(t) { lightmap(AMB, () => { radial(900, 300, 1500, 'rgba(255,250,225,1)', 1); radial(500, 1500, 1000, 'rgba(255,245,220,1)', 0.8); }); }

// ------------------------------------------------------------------ вставки: доски амбара с соломой
function barnBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#a8543a', { seed, line: false, step: 80, shade: () => { for (let x = -100; x < 1180; x += 120) { rectP(x, -100, 116, 2200, ['#b8603e', '#a8543a', '#c06a44'][(x / 120 + 3) % 3 | 0], { seed: seed + 3 + x, line: false }); stroke([[x, -100], [x, 2100]], '#6a2a1a', 4); dot(x + 20, 200, 5, '#3a2a2a'); dot(x + 20, 1500, 5, '#3a2a2a'); }
    const r = rng(seed + 1); for (let i = 0; i < 40; i++) { const x = r() * 1080, y = r() * 1900, a = r() * 3; stroke([[x, y], [x + Math.cos(a) * 60, y + Math.sin(a) * 60]], '#f4d27a', 4); } } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 200, 540, 900, 1100); g.addColorStop(0, 'rgba(255,220,160,0)'); g.addColorStop(1, 'rgba(40,10,0,0.45)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function eyeIco(x, y, s, cols) { push(x, y, s); ellP(0, 0, 90, 54, '#fbfaf2', { seed: 38600, lw: 2.4 }); ellP(0, 0, 40, 40, '#5a8ac8', { seed: 38601, lw: 1.6 }); dot(0, 0, 16, '#1c1512'); pop();
  cols.forEach((c, i) => ellP(x - (cols.length - 1) * 38 + i * 76, y + 110, 30, 30, c, { seed: 38602 + i, lw: 2 })); }
function coneIns(t, c) {                                             // 3 колбочки vs 2, красный → буро-серый
  if (!c.fg) barnBg(38700, t); if (c.bg) return;
  push(540, 740, 1, -0.01); card(0, 0, 900, 860, 0, 38701, '#fbfaf2'); txt('КАК ВИДИТ БЫК', 0, -370, 52, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  eyeIco(-210, -220, 0.9, ['#e8343c', '#3ac84a', '#3a6ae8']); txt('ты: 3 типа', -210, -20, 34, { font: 'Inter Black', col: '#4a4038', maxW: 380 });
  if (t > c.two - 0.2) { push(0, 0, 1); eyeIco(210, -220, 0.9, ['#e8c43a', '#3a6ae8']); pop(); push(210, -20, popK(t, c.two - 0.2, 0.3)); txt('бык: 2 типа', 0, 0, 34, { font: 'Inter Black', col: '#c8243c', maxW: 380 }); pop(); }
  if (t > c.brown - 0.4) { const k = pr(t, c.brown - 0.4, c.brown + 0.2); rectP(-330, 80, 220, 160, '#e8242c', { seed: 38702, lw: 2.4 }); stroke([[-80, 160], [60, 160]], '#1c1512', 8); piece([[60, 140], [100, 160], [60, 180]], '#1c1512', { raw: true });
    rectP(120, 80, 220, 160, mix('#e8242c', '#7a6a5a', k), { seed: 38703, lw: 2.4 }); txt('буро-серый', 230, 290, 32, { font: 'Inter Black', col: '#5a4a3a', maxW: 260 }); }
  pop();
  if (t > c.viewers - 0.2) { push(540, 1250, popK(t, c.viewers - 0.2, 0.3), -0.03); ransom('ТРЯПКА — ДЛЯ ЗРИТЕЛЕЙ', 0, 0, 64, 38705, { reveal: 1, pop: true }); pop(); }
  else label(540, 1250, 'Visual Neuroscience, 1998', 0, '#f4e6a8', 0.02, 28);
}
function flagP(x, y, col, s = 1, t = 0) { push(x, y, s); stroke([[0, 0], [0, 120]], '#5a3a2a', 6); piece([[0, 0], [90, 14 + Math.sin(t * 8) * 6], [80, 40], [0, 52]], col, { raw: true, lw: 2 }); pop(); }
function bullIco(x, y, s) { push(x, y, s); ellP(0, 0, 50, 44, '#5a3424', { seed: 38710, lw: 2 }); [-1, 1].forEach(sd => piece(spline([[sd * 24, -30], [sd * 60, -60], [sd * 50, -76], [sd * 30, -40]], true, 5), '#f4ead2', { raw: true, lw: 1.6 })); ellP(0, 24, 30, 18, '#d8a08a', { seed: 38711, lw: 1.4 }); [-1, 1].forEach(sd => dot(sd * 16, -6, 6, '#fbfaf2')); pop(); }
function mythIns(t, c) {                                             // «Разрушители легенд»: двигался синий — бык за ним, красный не тронул
  if (!c.fg) barnBg(38720, t); if (c.bg) return;
  push(540, 740, 1, 0.01); card(0, 0, 900, 820, 0, 38721, '#fbfaf2'); txt('«РАЗРУШИТЕЛИ ЛЕГЕНД», 2007', 0, -350, 40, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  stroke([[-420, -170], [420, -170]], '#4a4038', 4); const bx = Math.sin(t * 1.3) * 300; flagP(bx, -170, '#3a6ae8', 0.9, t);
  if (t > c.blue - 0.2) { bullIco(bx - 20 - Math.sin(t * 1.3 + 0.5) * 40, 60, 1.5); stroke([[bx - 90, 80], [bx - 160, 70]], '#c8a07a', 6); }
  flagP(-330, 150, '#e8242c', 0.9, 0); if (t > c.red) { check(-260, 330, 0.6, pr(t, c.red, c.red + 0.3)); txt('не тронул', -110, 340, 32, { font: 'Inter Black', col: '#2a6a3a', maxW: 260 }); }
  pop();
  if (t > c.motion - 0.2) { push(540, 1250, popK(t, c.motion - 0.2, 0.3), 0.03); ransom('ЗЛИТ ДВИЖЕНИЕ', 0, 0, 80, 38725, { reveal: 1, pop: true }); pop(); }
}
function doIns(t, c) {                                               // что делать рядом с быком — крафт-записка
  if (!c.fg) barnBg(38730, t); if (c.bg) return;
  push(540, 760, 1, -0.02); card(0, 0, 880, 820, 0, 38731, '#e8d4a8'); txt('ЕСЛИ РЯДОМ БЫК', 0, -340, 52, { font: 'Inter Black', col: '#1c1512', maxW: 820 });
  [['не маши руками', c.wave], ['не лезь на его луг', c.lug], ['он охраняет', c.terr], ['территорию, а не цвет', c.terr]].forEach(([s, t0], i) => { if (t < t0 - 0.2) return;
    push(-360, -180 + i * 130, popK(t, t0 - 0.2, 0.3)); if (i < 2) stampX(0, 0, 0.45, 1); else if (i === 2) check(0, 0, 0.5, 1); txt(s, 360, 14, 46, { font: 'Inter Black', col: i < 2 ? '#c8243c' : '#1c1512', maxW: 600 }); pop(); });
  pop(); tape(540, 350, 140, 0.04, 38732);
}
