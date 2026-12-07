/* Эп. 36 «Кот видит в темноте?» — декорация: ночная кухня во время блэкаута. Холодильник выключен, в окне тёмные дома (свет только свечками),
   луна. Никита с фонариком телефона (луч), Том на табуретке, хвост свисает до пола — на него Никита и наступает в хуке.
   Свеча в банке на столе, кастрюли на крючках, остановившиеся часы. Глаза Тома отсвечивают, когда на него попадает луч.
   Лор: на холодильнике магнит «ВЕТКЛИНИКА» (эп. 22, 24). 2.5D: ночь 2.4, стена с окном 1.35, кухня и герои 1.0, край стола 0.6. */

const FLOOR = 1700, STOOL = 1300, DARK = '#5a5478';
/* ---------- реквизит */
function candleJar(x, y, s, t) { push(x, y, s); piece([[-40, -90], [40, -90], [36, 0], [-36, 0]], 'rgba(200,230,240,0.45)', { raw: true, lw: 2.2, tex: false }); rectP(-16, -70, 32, 64, '#fbf2d8', { seed: 36001, lw: 1.6 });
  const f = step(t, 12), h = 34 + Math.sin(f * 11) * 6; piece(spline([[-8, -70], [0, -70 - h], [8, -70]], true, 5), '#ffd23a', { raw: true, lw: 1.4 }); piece(spline([[-4, -72], [0, -72 - h * 0.6], [4, -72]], true, 4), '#fffbe8', { raw: true, line: false });
  glowAdd(0, -90, 220, 'rgba(255,200,110,1)', 0.75 + 0.1 * Math.sin(f * 9)); pop(); }
function stoolP(x, y, s) { push(x, y, s); ellP(0, 0, 120, 24, '#c8925a', { seed: 36010, lw: 2.4 }); [-80, -30, 30, 80].forEach((a, i) => stroke([[a, 10], [a * 1.2, FLOOR - y]], '#8a5a3a', 12)); stroke([[-90, 260], [90, 260]], '#8a5a3a', 8); pop(); }
function tailOnFloor(x0, y0, x1, t, stepped) { const sw = stepped ? 0 : Math.sin(t * 2) * 20; stroke(spline([[x0, y0], [x0 - 20, y0 + 200], [x0 - 120 + sw, FLOOR - 20], [x1, FLOOR - 10]], false, 10), '#6d6357', 26); stroke(spline([[x0, y0], [x0 - 20, y0 + 200], [x0 - 120 + sw, FLOOR - 20], [x1, FLOOR - 10]], false, 10), TC.fur, 18);
  for (let i = 0; i < 4; i++) { const u = 0.3 + i * 0.18; stroke([[lerp(x0 - 120, x1, u) - 6, FLOOR - 26], [lerp(x0 - 120, x1, u) + 6, FLOOR - 2]], '#3e352e', 6); } }
function eyeShine(x, y, s, k) { if (k <= 0) return; [-1, 1].forEach(sd => { glowAdd(x + sd * 40 * s, y, 70 * s, 'rgba(190,255,120,1)', 0.9 * k); dot(x + sd * 40 * s, y, 18 * s, '#e8ffb8', k); }); }
/* ---------- ночь в блэкаут (d 2.4) */
function blackoutNight(t) {
  rectP(-400, -300, 1800, 1700, '#0c1030', { seed: 36100, line: false, shade: () => {
    const r = rng(36101); for (let i = 0; i < 160; i++) { const tw = 0.5 + 0.5 * Math.sin(t * (1 + r() * 3) + i); dot(-380 + r() * 1760, -280 + r() * 900, 1 + r() * 2, '#f2f0ff', 0.3 + 0.6 * tw); }   // без засветки — звёзд больше
    ellP(860, 160, 64, 64, '#f6f0d8', { seed: 36102, lw: 1.4 }); glowAdd(860, 160, 260, 'rgba(230,235,255,1)', 0.45);
    for (let i = 0; i < 7; i++) { const bx = -380 + i * 260, bh = 380 + (i * 151 % 280); rectP(bx, 1000 - bh, 220, bh + 200, '#141834', { seed: 36110 + i, lw: 1.4, shade: () => { const q = rng(36130 + i); for (let yy = 1000 - bh + 30; yy < 1060; yy += 50) for (let xx = bx + 16; xx < bx + 210; xx += 40) if (q() < 0.08) { const fl = 0.7 + 0.3 * Math.sin(t * 9 + xx); rectP(xx, yy, 20, 26, `rgba(255,190,100,${fl})`, { seed: 36200, line: false, tex: false }); } } }); }   // в окнах только свечки
  } });
}
/* ---------- стена кухни (d 1.35) */
function nightKitchenWall(t) {
  rectP(-400, -300, 1800, 2100, '#2e5a6a', { seed: 36300, line: false, step: 70, shade: () => { for (let y = 900; y < 1800; y += 50) for (let x = -400 + (y / 50 % 2) * 50; x < 1400; x += 100) rectP(x, y, 48, 48, '#3a6a7a', { seed: 36301, line: false, a: 0.7, tex: false }); } });   // плитка-фартук
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(560, 300, 520, 520); ctx.restore();
  [[550, 290, 540, 20], [550, 810, 560, 26], [550, 290, 20, 540], [1070, 290, 20, 540], [815, 300, 10, 510]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#e8e2d2', { seed: 36310 + i, lw: 1.8 }));
  rectP(-200, 300, 600, 260, '#c86a4a', { seed: 36320, lw: 2.4, shade: () => { for (let i = 0; i < 3; i++) { rectP(-180 + i * 196, 320, 180, 220, '#d87a5a', { seed: 36321 + i, lw: 1.6 }); dot(-100 + i * 196, 520, 6, '#8a5a3a'); } } });   // шкафчики
  stroke([[-200, 640], [460, 640]], '#5a5a66', 6); [[-120, 70], [20, 90], [180, 60], [320, 80]].forEach(([x, r], i) => { stroke([[x, 640], [x, 670]], '#5a5a66', 4); ellP(x, 670 + r, r, r, ['#8a8a96', '#c8783a', '#6a6a76', '#a8a8b4'][i], { seed: 36330 + i, lw: 2 }); });   // сковородки на крючках
  clockP(1260, 380, 56, 9, 41, 0);                                                                                                    // часы встали
}
/* ---------- кухня (d 1.0) */
function nightKitchen(t, o = {}) {
  rectP(-400, FLOOR - 40, 1800, 700, '#4a3a5a', { seed: 36400, step: 60, shade: () => { for (let y = FLOOR; y < 2300; y += 80) for (let x = -400 + (y / 80 % 2) * 80; x < 1400; x += 160) rectP(x, y, 80, 80, '#3a2e4a', { seed: 36401, line: false, tex: false }); } });   // шахматный пол
  push(1240, FLOOR); rectP(-150, -900, 300, 900, '#d8dce4', { seed: 36410, lw: 2.6, shade: () => { stroke([[-150, -560], [150, -560]], '#a8b0b8', 4); rectP(-130, -500, 14, 120, '#a8b0b8', { seed: 36411, line: false });
    push(30, -720, 1, 0.08); rectP(-60, -24, 120, 48, '#fbfaf2', { seed: 36412, lw: 1.4 }); txt('ВЕТКЛИНИКА', 0, 6, 15, { font: 'Inter Black', col: '#c8243c' }); pop(); } }); pop();   // холодильник (выключен)
  rectP(560, 1160, 520, 40, '#c8925a', { seed: 36420, lw: 2.4 }); [600, 1040].forEach((x, i) => stroke([[x, 1200], [x, FLOOR]], '#8a5a3a', 14));   // стол
  candleJar(700, 1160, 1, t); push(880, 1160); rectP(-40, -80, 80, 80, '#3a6ac8', { seed: 36430, lw: 2 }); stroke([[40, -60], [60, -54], [60, -24], [40, -18]], '#3a6ac8', 7); pop();   // свеча и кружка
  push(980, 1160); ellP(0, -20, 60, 20, '#e8e2d2', { seed: 36435, lw: 2 }); for (let i = 0; i < 4; i++) ellP(-30 + i * 20, -30, 12, 8, '#d8a04a', { seed: 36436 + i, lw: 1 }); pop();   // тарелка с печеньем
  stoolP(o.stoolX ?? 820, STOOL, 1);
}
function tableFg(t) { push(-120, 1900, 1, 0.06); rectP(-300, -120, 600, 160, '#8a5a3a', { seed: 36500, lw: 3 }); pop(); }
function blackoutLight(t, o = {}) { lightmap(DARK, () => { radial(700, 1060, 520, 'rgba(255,190,110,1)', 0.95 * (0.9 + 0.1 * Math.sin(step(t) * 9))); radial(820, 560, 600, 'rgba(170,190,255,1)', 0.45);
  if (o.beam) { const [x0, y0, x1, y1] = o.beam; cone(x0, y0, x1, y1, 360, 'rgba(255,255,235,1)', 0.75); radial(x1, y1, 260, 'rgba(255,255,235,1)', 0.6); } }); }

// ------------------------------------------------------------------ вставки: ночные «кошачьи глаза» на тёмном
function eyesBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#140c28', { seed, line: false, step: 80, shade: () => { const r = rng(seed + 1); for (let i = 0; i < 14; i++) { const x = r() * 1080, y = r() * 1900, k = 0.3 + 0.7 * Math.max(0, Math.sin(t * 0.7 + i * 1.7));
    [-1, 1].forEach(sd => { ellP(x + sd * 26, y, 14, 9, `rgba(190,255,120,${0.35 * k})`, { seed: seed + 10 + i, raw: true, line: false, tex: false }); }); } } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, 'rgba(120,100,255,0.1)'); g.addColorStop(1, 'rgba(0,0,10,0.6)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function lightIns(t, c) {                                            // в 6 раз меньше света, но 0 / 6 = 0
  if (!c.fg) eyesBg(36710, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 820, 0, 36711, '#fbfaf2'); txt('СКОЛЬКО НУЖНО СВЕТА', 0, -350, 48, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  push(-200, -100); personIcon(0, 0, 1.2, '#c8ccd4', 36712); rectP(-50, 130, 100, 60, '#ffd23a', { seed: 36713, lw: 2 }); rectP(-50, 70, 100, 60, '#ffd23a', { seed: 36714, lw: 2 }); rectP(-50, 10, 100, 60, '#ffd23a', { seed: 36715, lw: 2 }); pop();
  txt('человеку', -200, 160, 38, { font: 'Inter Black', col: '#4a4038' });
  if (t > c.six - 0.3) { push(200, -100, popK(t, c.six - 0.3, 0.3)); push(0, -10, 1.4); ellP(0, 0, 60, 50, TC.fur, { seed: 36716, lw: 2 }); piece([[-50, -30], [-40, -80], [-14, -44]], TC.fur, { raw: true, lw: 2 }); piece([[50, -30], [40, -80], [14, -44]], TC.fur, { raw: true, lw: 2 }); dot(-20, 0, 8, TC.eye); dot(20, 0, 8, TC.eye); pop(); rectP(-50, 150, 100, 20, '#ffd23a', { seed: 36717, lw: 2 }); pop();
    txt('коту — в 6 раз меньше', 200, 160, 36, { font: 'Inter Black', col: '#2a6a3a', maxW: 400 }); }
  if (t > c.zero - 0.2) { push(0, 300, popK(t, c.zero - 0.2, 0.3)); rectP(-300, -50, 600, 100, '#1c1512', { seed: 36718, lw: 2 }); txt('0 ÷ 6 = 0', 0, 14, 56, { font: 'Inter Black', col: '#ffd23a' }); pop(); }
  pop(); label(540, 1320, 'ветеринарные справочники', 0, '#f4e6a8', 0.02, 30);
}
function mirrorIns(t, c) {                                           // зеркальный слой за сетчаткой
  if (!c.fg) eyesBg(36720, t); if (c.bg) return;
  push(540, 760, 1, 0.01); card(0, 0, 900, 820, 0, 36721, '#fbfaf2'); txt('ГЛАЗ КОТА', 0, -350, 52, { font: 'Inter Black', col: '#1c1512' });
  ellP(-60, -20, 230, 230, '#e8f2d8', { seed: 36722, lw: 3 }); ellP(-60, -20, 200, 200, '#b8e64a', { seed: 36723, lw: 2, a: 0.5 }); ctx.save(); ctx.strokeStyle = '#c8b8ff'; ctx.lineWidth = 14 / S; ctx.beginPath(); ctx.arc(-60, -20, 210, -0.9, 0.9); ctx.stroke(); ctx.restore();
  ellP(-280, -20, 30, 70, '#1c1512', { seed: 36724, line: false });
  const k = (t * 0.8) % 1, inX = lerp(-460, 140, Math.min(1, k * 2)), outX = lerp(140, -460, Math.max(0, k * 2 - 1));
  stroke([[-460, -40], [inX, -40]], '#ffd23a', 8); if (k > 0.5) stroke([[140, 0], [outX, 0]], '#ffd23a', 8, { a: 0.8 });
  if (t > c.layer - 0.2) txt('зеркальный слой', 260, -150, 36, { font: 'Inter Black', col: '#6a4ac8', maxW: 300 });
  if (t > c.twice - 0.2) txt('свет проходит дважды', 0, 280, 44, { font: 'Inter Black', col: '#2a5a8a', maxW: 840 });
  pop(); if (t > c.reflect) { push(540, 1250, popK(t, c.reflect, 0.3), -0.03); ransom('ОТРАЖАЕТ, А НЕ СВЕТИТСЯ', 0, 0, 64, 36725, { reveal: 1, pop: true }); pop(); }
}
function whiskerIns(t, c) {                                          // усы и нос
  if (!c.fg) eyesBg(36730, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 760, 0, 36731, '#fbfaf2'); txt('КАК КОТ ХОДИТ ВПОТЬМАХ', 0, -320, 46, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  push(-160, -20, 1.6); ellP(0, 0, 80, 66, TC.fur, { seed: 36732, lw: 2.4 }); ellP(0, 24, 40, 26, TC.light, { seed: 36733, lw: 1.6 }); dot(0, 10, 7, TC.pink);
  [-1, 1].forEach(sd => [0, 1, 2].forEach(i => stroke([[sd * 30, 20 + i * 8], [sd * (120 + i * 10), 4 + i * 20 + Math.sin(t * 6 + i) * 4]], '#fbfaf2', 3))); pop();
  if (t > c.air - 0.2) for (let i = 0; i < 4; i++) { const ph = (t * 0.7 + i / 4) % 1; stroke(spline([[150 + ph * 60, -150 + i * 70], [210 + ph * 60, -170 + i * 70], [270 + ph * 60, -150 + i * 70]], false, 5), '#5ab8ff', 6, { a: 1 - ph }); }
  if (t > c.air - 0.2) { rectP(300, -180, 80, 260, '#8a5a3a', { seed: 36734, lw: 2 }); txt('движение воздуха', 140, 180, 38, { font: 'Inter Black', col: '#2a5a8a', maxW: 600 }); }
  if (t > c.nose - 0.2) txt('+ нос', -160, 200, 44, { font: 'Inter Black', col: '#c8243c' });
  pop();
}
