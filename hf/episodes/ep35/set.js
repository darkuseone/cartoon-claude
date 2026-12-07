/* Эп. 35 «Мы используем 10 % мозга?» — декорация: пустой ночной кинозал после последнего сеанса, на экране ползут титры и гигантский мозг «100 %».
   Никита в кресле с ведром попкорна (в восторге от фильма), Том на спинке соседнего кресла таскает попкорн и сбрасывает стакан с газировкой.
   Луч проектора с пылинками, зелёное «ВЫХОД», подсветка ступенек. Лор: на кресле забытая переноска «ВЕТКЛИНИКА» (эп. 22, 24).
   2.5D: экран 2.4, стены и ряды впереди 1.35, ряд героев 1.0, спинки кресел внизу 0.6. */

const BACK = 1150, SEAT = 1395, VEL = '#b8243c';
/* ---------- реквизит */
function popcornBucket(x, y, s, t, o = {}) { push(x, y, s, o.rot || 0); piece([[-60, -150], [60, -150], [46, 0], [-46, 0]], '#fbfaf2', { seed: 35001, lw: 2.4, shade: () => { for (let i = -48; i <= 48; i += 24) rectP(i - 6, -150, 12, 150, '#e8343c', { seed: 35002, line: false }); } });
  const r = rng(35003); for (let i = 0; i < 12; i++) blobP([[-14, 0], [-8, -12], [8, -12], [14, 0], [0, 10]].map(([a, b]) => [a + (r() - 0.5) * 100, b - 160 - r() * 40]), '#fff2c8', { seed: 35004 + i, lw: 1.2 }); pop(); }
function brainP(x, y, s, col = '#f2a8b8', o = {}) { push(x, y, s); blobP([[-150, 30], [-160, -40], [-110, -110], [-20, -130], [70, -120], [140, -70], [160, 10], [120, 70], [20, 80], [-80, 80]], col, { seed: 35010, lw: 3, shade: () => {
    [[-120, -40, -60, -80], [-40, -100, 10, -40], [40, -90, 100, -30], [-100, 20, -30, 0], [10, 10, 90, 40], [-60, -10, 0, 40]].forEach(([a, b, c, d]) => stroke(spline([[a, b], [(a + c) / 2 + 14, (b + d) / 2 - 16], [c, d]], false, 5), '#d8788a', 5));
    if (o.lit) o.lit.forEach(([lx, ly], i) => { ellP(lx, ly, 36, 26, '#ffd23a', { seed: 35020 + i, raw: true, line: false, a: 0.75, tex: false }); }); } });
  piece([[40, 70], [80, 70], [70, 150], [50, 150]], col, { seed: 35011, lw: 2.4 }); pop(); }
function sodaCup2(x, y, s, rot = 0) { push(x, y, s, rot); piece([[-36, -130], [36, -130], [28, 0], [-28, 0]], '#3a6ac8', { seed: 35030, lw: 2.2 }); rectP(-40, -144, 80, 16, '#fbfaf2', { seed: 35031, lw: 1.6 }); stroke([[8, -144], [24, -210]], '#ff5a8a', 7); pop(); }
/* ---------- экран (d 2.4) */
function cinemaScreen(t) {
  rectP(-400, -300, 1800, 1700, '#140c18', { seed: 35100, line: false, shade: () => {
    piece([[-320, -260], [1400, -260], [1400, 720], [-320, 720]], '#1c1424', { raw: true, line: false });
    push(0, 260); rectP(-260, -200, 1600, 860, '#d8e2ff', { seed: 35101, lw: 3, tex: false, shade: () => {
      rectP(-260, -200, 1600, 860, '#0c0c18', { seed: 35102, line: false, tex: false });
      brainP(540, 120, 1.6, '#f2a8b8', { lit: [[-100, -60], [-20, -80], [60, -60], [120, 0], [-120, 10], [0, 30], [80, 50]] }); glowAdd(540, 120, 500, 'rgba(255,200,120,1)', 0.35);
      txt('100 %', 540, 470, 120, { font: 'Inter Black', col: '#ffd23a' });
      const roll = (t * 40) % 900; ['РЕЖИССЁР', 'ОПЕРАТОР', 'МОЗГ', 'КОТ НЕ ПОСТРАДАЛ'].forEach((s, i) => { const yy = 640 - roll + i * 220; if (yy > -180 && yy < 640) txt(s, 1100, yy, 40, { font: 'Inter Black', col: '#e8e8f2', maxW: 400 }); });
    } }); pop();
    piece([[-400, -300], [-240, -300], [-200, 760], [-400, 760]], VEL, { raw: true, lw: 2 }); piece([[1400, -300], [1240, -300], [1280, 760], [1400, 760]], VEL, { raw: true, lw: 2 });   // занавес
  } });
}
/* ---------- стены, ряды впереди, луч проектора (d 1.35) */
function cinemaHall(t) {
  for (let r = 0; r < 3; r++) { const y = 1100 + r * 110; for (let i = 0; i < 9; i++) { const x = -360 + i * 200 + (r % 2) * 100; rectP(x, y, 170, 140, ['#8a1c2c', '#a0202e', '#7a1828'][r], { seed: 35200 + r * 10 + i, lw: 2 }); } }   // ряды кресел впереди
  push(1250, 600); rectP(-110, -40, 220, 80, '#1c2a1c', { seed: 35210, lw: 2 }); txt('ВЫХОД', 0, 12, 40, { font: 'Inter Black', col: '#5aff8a' }); glowAdd(0, 0, 180, 'rgba(90,255,140,1)', 0.5); pop();
  for (let i = 0; i < 6; i++) { dot(-300 + i * 30, 1460 + i * 40, 6, '#ffd27a'); glowAdd(-300 + i * 30, 1460 + i * 40, 30, 'rgba(255,210,120,1)', 0.5); }   // подсветка ступенек
}
/* ---------- ряд героев (d 1.0) */
function heroRow(t, o = {}) {
  rectP(-400, 1560, 1800, 700, '#3a1424', { seed: 35400, step: 60, shade: () => { const r = rng(35401); for (let i = 0; i < 30; i++) blobP([[-10, 0], [0, -8], [10, 0], [0, 6]].map(([a, b]) => [a + r() * 1700 - 380, b + 1600 + r() * 300]), '#fff2c8', { seed: 35402 + i, lw: 1 }); } });   // пол с рассыпанным попкорном
  [-80, 300, 820, 1180].forEach((x, i) => { push(x, SEAT); rectP(-160, -10, 320, 150, VEL, { seed: 35410 + i, lw: 2.6 }); rectP(-170, -(SEAT - BACK), 340, SEAT - BACK - 10, '#c82a40', { seed: 35420 + i, lw: 2.6, shade: () => stroke([[-150, -(SEAT - BACK) + 30], [150, -(SEAT - BACK) + 30]], '#a81c30', 4) });
    rectP(-190, -60, 30, 200, '#4a2a2a', { seed: 35430 + i, lw: 2 }); pop(); });   // кресла
  if (o.cup !== false) sodaCup2(620, SEAT - 70, 0.8, o.cupRot ?? 0); else { sodaCup2(660, 1640, 0.8, 1.5); ellP(560, 1680, 120, 20, 'rgba(90,140,220,0.6)', { seed: 35440, raw: true, line: false }); }
  push(1180, SEAT - 10, 0.5); rectP(-130, -250, 260, 250, '#3a6ac8', { seed: 35450, lw: 2.6 }); rectP(30, -200, 76, 40, '#fbfaf2', { seed: 35451, lw: 1.4 }); txt('ВЕТКЛИНИКА', 68, -174, 10, { font: 'Inter Black', col: '#c8243c' }); pop();
}
function rowFg(t) { for (let i = 0; i < 4; i++) { push(-200 + i * 480, 2000); rectP(-200, -260, 400, 300, '#6a1020', { seed: 35500 + i, lw: 3 }); pop(); } }
function cinemaLight(t, fn) { lightmap('#a090b4', () => { radial(540, 500, 900, 'rgba(200,210,255,1)', 0.55 + 0.05 * Math.sin(t * 13)); radial(1250, 600, 300, 'rgba(90,255,140,1)', 0.3); radial(500, 1300, 600, 'rgba(255,180,120,1)', 0.3); if (fn) fn(); });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(540, -300, 540, 700); g.addColorStop(0, 'rgba(200,210,255,0.22)'); g.addColorStop(1, 'rgba(200,210,255,0)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(500, -300); ctx.lineTo(580, -300); ctx.lineTo(1200, 700); ctx.lineTo(-120, 700); ctx.closePath(); ctx.fill(); ctx.restore();   // луч проектора
  for (let i = 0; i < 14; i++) { const r = rng(35600 + i), ph = (t * 0.06 + r()) % 1; dot(500 + (r() - 0.5) * 600 * ph + 40, -300 + ph * 1000, 2.4, '#ffffff', 0.5 * Math.sin(Math.PI * ph)); } }

// ------------------------------------------------------------------ вставки: тёмный экран томографа
function scanBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#0c1830', { seed, line: false, step: 80, shade: () => { for (let i = 0; i < 6; i++) { push(160 + (i % 3) * 380, 300 + Math.floor(i / 3) * 1300, 0.7); ctx.globalAlpha = 0.18; brainP(0, 0, 1, '#9ab8e8'); ctx.globalAlpha = 1; pop(); }
    for (let y = -100; y < 2100; y += 8) stroke([[-100, y], [1200, y]], 'rgba(120,160,255,0.06)', 2); } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, 'rgba(120,160,255,0.1)'); g.addColorStop(1, 'rgba(0,0,10,0.55)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function energyIns(t, c) {                                           // 2 % веса — 20 % энергии
  if (!c.fg) scanBg(35710, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 820, 0, 35711, '#fbfaf2'); txt('МОЗГ — ДОРОГОЙ', 0, -350, 50, { font: 'Inter Black', col: '#1c1512' });
  push(-220, -40); personIcon(0, 40, 1.6, '#c8ccd4', 35712); brainP(0, -70, 0.25, '#f2a8b8'); pop();
  if (t > c.w2 - 0.2) txt('≈ 2 % веса', -220, 230, 44, { font: 'Inter Black', col: '#2a5a8a' });
  if (t > c.e20 - 0.3) { push(220, -40, popK(t, c.e20 - 0.3, 0.3)); ellP(0, 0, 140, 140, '#e8e2d2', { seed: 35713, lw: 3 }); ctx.save(); ctx.fillStyle = '#ff5a6a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 140, -Math.PI / 2, -Math.PI / 2 + Math.PI * 0.4); ctx.closePath(); ctx.fill(); ctx.restore(); pop();
    txt('≈ 20 % энергии', 220, 230, 44, { font: 'Inter Black', col: '#c8243c', maxW: 400 }); }
  if (t > c.ballast - 0.2) txt('90 % балласта никто бы не кормил', 0, 320, 36, { font: 'Inter Black', col: '#4a4038', maxW: 840 });
  pop(); label(540, 1320, 'Scientific American · MIT McGovern', 0, '#f4e6a8', 0.02, 28);
}
function scanIns(t, c) {                                             // томограф: за сутки работают почти все области
  if (!c.fg) scanBg(35720, t); if (c.bg) return;
  push(540, 760, 1, 0.01); card(0, 0, 900, 820, 0, 35721, '#101a2e'); txt('ТОМОГРАФ, 24 ЧАСА', 0, -350, 50, { font: 'Inter Black', col: '#e8f2ff', maxW: 840 });
  const k = sm(pr(t, c.all - 0.8, c.all + 0.6)), spots = [[-100, -60], [-20, -80], [60, -60], [120, 0], [-120, 10], [0, 30], [80, 50], [-50, -20], [30, -20]];
  brainP(-40, -20, 1.5, '#e898a8', { lit: spots.slice(0, Math.round(spots.length * k)) });
  push(300, -200); clockP(0, 0, 70, (t * 3) % 12, (t * 180) % 60, t); pop();
  if (t > c.all - 0.2) txt('работают почти все области', 0, 260, 42, { font: 'Inter Black', col: '#ffd23a', maxW: 840 });
  if (t > c.sleep - 0.2) txt('даже во сне', 0, 320, 40, { font: 'Inter Black', col: '#9ad8ff' });
  pop();
}
function mythIns(t, c) {                                             // испорченный телефон: автора не нашли
  if (!c.fg) scanBg(35730, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 760, 0, 35731, '#fbfaf2'); txt('ОТКУДА «10 %»', 0, -320, 50, { font: 'Inter Black', col: '#1c1512' });
  for (let i = 0; i < 5; i++) { const x = -320 + i * 160; if (t < c.wrong - 0.6 + i * 0.25) continue; personIcon(x, -60, 0.9, ['#c8ccd4', '#a8c8e8', '#e8c8a8', '#c8e8b8', '#e8b8c8'][i], 35732 + i);
    push(x + 40, -210, 1, 0.1); rectP(-46, -26, 92, 52, '#fbfaf2', { seed: 35740 + i, lw: 1.6 }); txt(['10 %', '10 %?', '1 %', '10 %', '10 %!'][i], 0, 4, 26, { font: 'Inter Black', col: '#1c1512' }); pop(); }
  if (t > c.author - 0.2) txt('автора так и не нашли', 0, 140, 44, { font: 'Inter Black', col: '#4a4038', maxW: 840 });
  pop(); if (t > c.myth) { push(540, 1180, popK(t, c.myth, 0.3), -0.04); ransom('МИФ', 0, 0, 150, 35745, { reveal: 1, pop: true }); pop(); }
}
