/* Эп. 37 «Бутерброд всегда маслом вниз?» — декорация: комната в студенческой общаге, зимнее утро, рассвет.
   За окном заснеженные корпуса общаги, дым из трубы, вороны. На стене — плакат «F = ma», календарь «ДЕКАБРЬ», гирлянда, полка с учебниками;
   слева двухъярусная кровать — сверху торчит нога соседа в полосатом носке. Никита сидит за столом (тосты, маслёнка, тостер, кружка с паром),
   Том сидит на столе справа. На полу — уже два бутерброда маслом вниз. Батарея с сохнущим носком под окном.
   2.5D: небо и корпуса 2.4, стена 1.35, кровать 1.15, комната и герои 1.0, рюкзак на переднем плане 0.6. */

const FLOOR = 1700, DESK = 1250, DESKR = 1000, AMB = '#6a5a7a';
/* ---------- реквизит */
function toastSide(x, y, s, rot, o = {}) {                         // бутерброд сбоку: хлеб + слой масла сверху (rot = π — маслом вниз)
  push(x, y, s, rot); rectP(-78, -12, 156, 26, '#e8b064', { seed: 37001, lw: 2.4, shade: () => { stroke([[-74, 12], [74, 12]], '#a8642a', 6); } });
  piece(spline([[-70, -12], [-68, -24], [0, -27], [68, -24], [70, -12]], true, 6), '#ffe04a', { raw: true, lw: 1.8, seed: 37002 });
  if (o.splat) { piece(spline([[-96, -14], [-80, -30], [-40, -22], [0, -32], [44, -22], [84, -30], [100, -14]], true, 6), '#ffe04a', { raw: true, lw: 1.6, seed: 37003, a: o.splat }); }
  pop();
}
function toastFlat(x, y, s) { push(x, y, s); rectP(-60, -60, 120, 120, '#e8b064', { seed: 37005, lw: 2.4 }); rectP(-48, -48, 96, 96, '#f4cf8a', { seed: 37006, line: false }); ellP(0, 0, 38, 34, '#ffe04a', { seed: 37007, lw: 1.4 }); pop(); }   // бутерброд в руке
function tapeRoll(x, y, s) { push(x, y, s); ellP(0, 0, 46, 46, '#c8b88a', { seed: 37010, lw: 2.2 }); ellP(0, 0, 24, 24, '#fbf2d8', { seed: 37011, lw: 1.6 }); piece([[30, 30], [80, 70], [70, 82], [22, 40]], 'rgba(220,210,170,0.85)', { raw: true, lw: 1.2 }); pop(); }
function coinP(x, y, s, t) { push(x, y, s); const w = Math.abs(Math.cos(t * 9)) * 30 + 4; ellP(0, 0, w, 30, '#e8c04a', { seed: 37015, lw: 2 }); pop(); }
function butterDish(x, y) { push(x, y); ellP(0, -6, 84, 18, '#e8f2f4', { seed: 37020, lw: 2.2 }); rectP(-50, -46, 100, 40, '#ffe04a', { seed: 37021, lw: 2 }); stroke([[20, -40], [110, -76]], '#b8c0c8', 8); stroke([[90, -68], [140, -88]], '#5a3a2a', 12); pop(); }
function plateT(x, y) { push(x, y); ellP(0, -6, 110, 20, '#fbfaf2', { seed: 37025, lw: 2.2 }); ellP(0, -10, 80, 10, '#e8e2d2', { seed: 37026, line: false }); pop(); }
function toasterP(x, y, t) { push(x, y); rectP(-70, -110, 140, 110, '#c8243c', { seed: 37030, lw: 2.6, shade: () => { stroke([[-60, -30], [60, -30]], '#a81c30', 4); rectP(50, -70, 26, 14, '#1c1512', { seed: 37031, line: false }); } });
  [-28, 28].forEach((dx, i) => rectP(dx - 20, -118, 40, 10, '#1c1512', { seed: 37032 + i, line: false })); push(-28, -130); rectP(-26, -40, 52, 46, '#e8b064', { seed: 37034, lw: 2 }); pop(); pop(); }
function mugSteam(x, y, t, col = '#3a8ac8') { push(x, y); rectP(-38, -78, 76, 78, col, { seed: 37040, lw: 2.2 }); stroke([[38, -60], [58, -54], [58, -24], [38, -18]], col, 7); txt('ФИЗФАК', 0, -36, 15, { font: 'Inter Black', col: '#fbfaf2' });
  for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; stroke(spline([[-12 + i * 12, -84 - ph * 90], [-2 + i * 12 + Math.sin(t * 2 + i) * 10, -110 - ph * 90], [-12 + i * 12, -140 - ph * 90]], false, 5), '#ffffff', 5, { a: 0.6 * (1 - ph) }); } pop(); }
function bookStack(x, y) { push(x, y); [['#2a6ac8', 'ФИЗИКА'], ['#e8a03a', 'МАТАН'], ['#3aa86a', '']].forEach(([c, s], i) => { rectP(-90 + i * 6, -28 - i * 28, 180, 28, c, { seed: 37050 + i, lw: 2 }); if (s) txt(s, i * 6, -10 - i * 28, 16, { font: 'Inter Black', col: '#fbfaf2' }); }); pop(); }
/* полёт бутерброда со стола: соскальзывает с края x0 на высоте y0, крутится, через dur падает на пол маслом вниз */
function fallToast(t, t0, x0, y0, dir = 1, dur = 0.5, dx = 70) {
  const u = (t - t0) / dur; if (u < 0) return null;
  if (u >= 1) return { x: x0 + dir * dx, y: FLOOR - 16, r: Math.PI * dir, land: true, k: Math.min(1, (u - 1) * dur * 6) };
  return { x: x0 + dir * dx * u, y: lerp(y0, FLOOR - 16, u * u), r: Math.PI * dir * sm(u * 0.95 + 0.05 * u), land: false };
}
function drawFall(f) { if (!f) return; toastSide(f.x, f.y, 1, f.r, f.land ? { splat: f.k } : {}); }
/* ---------- утро за окном (d 2.4) */
function dormSky(t) {
  rectP(-400, -300, 1800, 1500, '#f4a8a0', { seed: 37100, line: false, shade: () => {
    const g = ctx.createLinearGradient(0, -300, 0, 1000); g.addColorStop(0, '#7a6ac8'); g.addColorStop(0.45, '#f49aa8'); g.addColorStop(0.8, '#ffc87a'); g.addColorStop(1, '#ffe6a8'); ctx.fillStyle = g; ctx.fillRect(-400, -300, 1800, 1300);
    ellP(1000, 720, 90, 90, '#fff2c8', { seed: 37101, lw: 1.4 }); glowAdd(1000, 720, 380, 'rgba(255,220,150,1)', 0.7);
    for (let i = 0; i < 4; i++) { const cx = ((i * 330 + t * 10) % 1900) - 400; ellP(cx, 200 + i * 60, 160, 34, 'rgba(255,230,240,0.85)', { seed: 37102 + i, line: false }); }
    for (let i = 0; i < 6; i++) { const bx = -400 + i * 300, bh = 300 + (i * 97 % 160); rectP(bx, 1000 - bh, 250, bh + 300, ['#8a6a9a', '#9a7aa8', '#7a6a98'][i % 3], { seed: 37110 + i, lw: 1.6, shade: () => {
      const q = rng(37130 + i); for (let yy = 1000 - bh + 40; yy < 1040; yy += 56) for (let xx = bx + 20; xx < bx + 240; xx += 46) rectP(xx, yy, 24, 30, q() < 0.35 ? '#ffd27a' : '#5a4a78', { seed: 37150 + xx + yy, line: false, tex: false });
      piece([[bx - 10, 1000 - bh], [bx + 260, 1000 - bh], [bx + 250, 1000 - bh - 22], [bx, 1000 - bh - 22]], '#fbfaff', { raw: true, lw: 1.4 }); } });   // снег на крышах
      if (i % 2) { rectP(bx + 180, 1000 - bh - 90, 30, 80, '#6a5a78', { seed: 37170 + i, lw: 1.4 }); for (let k = 0; k < 4; k++) { const ph = (t * 0.25 + k / 4) % 1; ellP(bx + 195 + ph * 80, 1000 - bh - 110 - ph * 220, 20 + ph * 40, 16 + ph * 30, '#f4eef8', { seed: 37175 + k, line: false, a: 0.7 * (1 - ph) }); } } }
    for (let i = 0; i < 3; i++) { const bx = ((i * 520 + t * 60) % 1900) - 400, by = 360 + i * 70 + Math.sin(t * 2 + i) * 14, w = Math.sin(t * 9 + i) * 14; stroke([[bx - 26, by - w], [bx, by], [bx + 26, by - w]], '#2a2234', 5); }   // вороны
    const r = rng(37190); for (let i = 0; i < 60; i++) { const x = (r() * 1800 + t * 20) % 1800 - 400, y = (r() * 1300 + t * (40 + r() * 30)) % 1300 - 300; dot(x, y, 2 + r() * 3, '#ffffff', 0.7); }   // снежинки
  } });
}
/* ---------- стена общаги (d 1.35) */
function dormWall(t) {
  rectP(-400, -300, 1800, 2100, '#f4e2c2', { seed: 37300, line: false, step: 70, shade: () => {
    for (let y = -280; y < 1000; y += 80) for (let x = -380 + (y / 80 % 2) * 40; x < 1400; x += 80) piece([[x, y - 8], [x + 8, y], [x, y + 8], [x - 8, y]], '#e8cfa8', { raw: true, line: false, tex: false });
    rectP(-400, 1000, 1800, 900, '#5ab89a', { seed: 37301, line: false }); stroke([[-400, 1000], [1400, 1000]], '#3a8a72', 10); } });   // мятная панель снизу — общага
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(590, 330, 420, 480); ctx.restore();
  [[578, 318, 444, 22], [578, 800, 460, 28], [578, 318, 22, 500], [1000, 318, 22, 500], [790, 330, 12, 470]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#fbfaf2', { seed: 37310 + i, lw: 1.8 }));
  [[600, 340], [990, 340], [600, 790], [990, 790]].forEach(([x, y], i) => { for (let k = 0; k < 5; k++) stroke([[x, y], [x + (x < 800 ? 1 : -1) * (30 + k * 12), y + (y < 500 ? 1 : -1) * (60 - k * 10)]], '#ffffff', 3, { a: 0.7 }); });   // иней в углах
  push(330, 520, 1, -0.04); rectP(-130, -170, 260, 340, '#1c2a5a', { seed: 37320, lw: 2.4 }); txt('F = ma', 0, -40, 64, { font: 'Inter Black', col: '#ffd23a' }); txt('НЬЮТОН ЗНАЛ', 0, 40, 24, { font: 'Inter Black', col: '#fbfaf2' }); ellP(0, 110, 30, 30, '#c8243c', { seed: 37321, lw: 2 }); stroke([[0, 80], [10, 66]], '#3a8a3a', 6); pop(); tape(330, 352, 70, 0.1, 37322);
  push(110, 640, 1, 0.03); rectP(-80, -100, 160, 200, '#fbfaf2', { seed: 37325, lw: 2 }); rectP(-80, -100, 160, 44, '#c8243c', { seed: 37326, line: false }); txt('ДЕКАБРЬ', 0, -72, 22, { font: 'Inter Black', col: '#fbfaf2' });
    for (let i = 0; i < 20; i++) { const cx = -60 + (i % 5) * 30, cy = -30 + Math.floor(i / 5) * 30; if (i === 16) ellP(cx, cy, 16, 14, 'rgba(0,0,0,0)', { seed: 37327, lw: 2.4 }); txt(String(i + 1), cx, cy + 6, 14, { font: 'Inter Black', col: '#4a4038' }); } pop();
  stroke([[-80, 200], [1300, 230]], '#3a6a3a', 3); for (let i = 0; i < 16; i++) { const x = -60 + i * 85, y = 204 + i * 1.7 + Math.sin(i) * 12, on = Math.sin(t * 3 + i * 1.3) > -0.3; ellP(x, y + 14, 9, 14, ['#ff5a5a', '#ffd23a', '#5ad8ff', '#7aff7a'][i % 4], { seed: 37340 + i, lw: 1.2, a: on ? 1 : 0.45 }); if (on) glowAdd(x, y + 14, 40, 'rgba(255,230,180,1)', 0.35); }   // гирлянда
  rectP(1080, 560, 260, 18, '#a8642a', { seed: 37360, lw: 2 }); [['#c8243c', 40], ['#2a6ac8', 30], ['#e8a03a', 36], ['#3aa86a', 28], ['#7a3ac8', 34]].forEach(([c, w], i) => rectP(1090 + i * 44, 560 - 90 - (i % 2) * 14, w, 90 + (i % 2) * 14, c, { seed: 37361 + i, lw: 1.6 }));
  push(800, 900); rectP(-190, -50, 380, 110, '#e8e2d2', { seed: 37370, lw: 2.2, shade: () => { for (let i = -170; i < 190; i += 34) stroke([[i, -40], [i, 50]], '#c8c0b0', 6); } }); pop();   // батарея
  push(640, 880, 1, 0.1); piece([[-26, 0], [26, 0], [30, 110], [60, 140], [56, 160], [-4, 150], [-26, 120]], '#e8484a', { raw: true, lw: 2, seed: 37375 }); for (let k = 0; k < 4; k++) stroke([[-24, 20 + k * 26], [28, 20 + k * 26]], '#fbfaf2', 8); pop();   // носок сохнет
  push(800, 815); rectP(-230, -14, 460, 28, '#fbfaf2', { seed: 37378, lw: 2 }); pop();   // подоконник
  push(930, 790); rectP(-30, -50, 60, 50, '#c86a3a', { seed: 37379, lw: 2 }); [-1, 0, 1].forEach(k => ellP(k * 16, -70 - Math.abs(k) * -10, 14, 30, '#3aa86a', { seed: 37380 + k, lw: 1.4, rot: k * 0.4 })); pop();   // кактус
}
/* ---------- двухъярусная кровать (d 1.15) */
function bunkBed(t) {
  push(-60, 0); const col = '#3a6ac8';
  [[-160, 500], [180, 500]].forEach(([x, y], i) => rectP(x - 12, y, 24, FLOOR - y, col, { seed: 37400 + i, lw: 2 }));
  [[700, '#e85a5a'], [1240, '#f4c84a']].forEach(([y, c], i) => { rectP(-180, y, 380, 40, col, { seed: 37402 + i, lw: 2 }); rectP(-170, y - 50, 360, 54, '#fbfaf2', { seed: 37404 + i, lw: 2 });
    piece(spline([[-170, y - 40], [-60, y - 80], [100, y - 70], [190, y - 40], [190, y + 10], [-170, y + 10]], true, 6), c, { raw: true, lw: 2, seed: 37406 + i, shade: () => { for (let k = -150; k < 190; k += 50) stroke([[k, y - 70], [k + 10, y + 8]], mix(c, '#ffffff', 0.4), 10); } }); });
  push(190, 640, 1, -0.2 + 0.05 * Math.sin(t * 0.8)); rectP(-20, -16, 120, 40, '#e8c4a8', { seed: 37410, lw: 2 }); rectP(40, -20, 70, 48, '#7a3ac8', { seed: 37411, lw: 2, shade: () => { stroke([[60, -18], [60, 26]], '#ffd23a', 8); stroke([[86, -18], [86, 26]], '#ffd23a', 8); } }); pop();   // нога соседа
  const zz = (t * 0.6) % 1; txt('z', 60 + zz * 60, 560 - zz * 120, 30 + zz * 20, { font: 'Inter Black', col: '#4a4038', a: 1 - zz });
  rectP(-150, 1520, 300, 180, '#5a3a2a', { seed: 37415, lw: 2.4 }); rectP(-150, 1520, 300, 30, '#7a5a3a', { seed: 37416, line: false });   // чемодан под кроватью
  pop();
}
/* ---------- комната (d 1.0) */
function dormRoom(t) {
  rectP(-400, FLOOR - 30, 1800, 700, '#c8763a', { seed: 37500, step: 60, shade: () => { for (let y = FLOOR; y < 2300; y += 70) for (let x = -400 + (y / 70 % 2) * 70; x < 1400; x += 140) piece([[x, y], [x + 35, y + 35], [x, y + 70], [x - 35, y + 35]], '#b8682e', { raw: true, line: false, tex: false }); } });   // линолеум «паркет»
  push(470, FLOOR + 90, 1, 0); ellP(0, 0, 330, 60, '#3a8a9a', { seed: 37505, lw: 2.4 }); ellP(0, 0, 250, 42, '#5ab8c8', { seed: 37506, line: false }); pop();   // коврик
}
function chairBack(x) { push(x, 1395); rectP(-130, -260, 260, 40, '#8a5a3a', { seed: 37510, lw: 2.4 }); [-110, 110].forEach((dx, i) => rectP(dx - 12, -260, 24, 260, '#8a5a3a', { seed: 37511 + i, lw: 2 })); pop(); }
function chairSeat(x) { push(x, 1395); rectP(-140, 0, 280, 34, '#a86a3a', { seed: 37513, lw: 2.4 }); [-120, 120].forEach((dx, i) => stroke([[dx, 34], [dx * 1.05, FLOOR - 1395]], '#8a5a3a', 14)); pop(); }
function deskFront() {                                               // стол на ножках — под ним виден пол, мини-холодильник соседа
  push(830, FLOOR); rectP(-120, -330, 240, 330, '#e8eef2', { seed: 37530, lw: 2.4, shade: () => { stroke([[-120, -230], [120, -230]], '#b8c0c8', 4); rectP(80, -200, 14, 80, '#b8c0c8', { seed: 37531, line: false });
    push(-10, -120, 1, -0.06); rectP(-80, -40, 160, 80, '#fbfaf2', { seed: 37526, lw: 1.6 }); txt('НЕ ТРОГАТЬ', 0, -6, 18, { font: 'Inter Black', col: '#c8243c' }); txt('МОЙ СЫР', 0, 20, 18, { font: 'Inter Black', col: '#1c1512' }); pop(); } }); pop();
  rectP(100, DESK, DESKR - 100, 40, '#d8955a', { seed: 37520, lw: 2.6, shade: () => stroke([[100, DESK + 34], [DESKR, DESK + 34]], '#a8642a', 5) });
  [[130, 0], [DESKR - 30, 1]].forEach(([x, i]) => rectP(x - 14, DESK + 40, 28, FLOOR - DESK - 40, '#a8642a', { seed: 37532 + i, lw: 2 }));
  stroke([[130, FLOOR - 120], [DESKR - 30, FLOOR - 120]], '#a8642a', 8);
}
function deskItems(t, o = {}) {
  toasterP(150, DESK, t); bookStack(270, DESK); mugSteam(280, DESK - 84, t); plateT(520, DESK); if (o.plateToast !== false) toastSide(520, DESK - 34, 0.8, 0); butterDish(640, DESK);
  if (o.edgeToast) toastSide(o.edgeToast[0], DESK - 14, 0.75, o.edgeToast[1] ?? 0);
}
function floorToasts(n) { [[640, -0.06], [880, 0.08], [460, 0.03]].slice(0, n).forEach(([x, r], i) => { push(x, FLOOR - 14, 0.9, r); toastSide(0, 0, 1, Math.PI, { splat: 1 }); pop(); }); }
function deskFg(t) { push(1060, 2000, 1, -0.08); rectP(-160, -260, 320, 320, '#2a5a8a', { seed: 37600, lw: 3, shade: () => { rectP(-120, -140, 240, 120, '#3a6a9a', { seed: 37601, lw: 2 }); stroke([[-100, -260], [-60, -330], [60, -330], [100, -260]], '#1c3a5a', 16); } }); pop(); }
function dormLight(t) { lightmap(AMB, () => { radial(800, 560, 900, 'rgba(255,214,170,1)', 1); cone(800, 400, 560, DESK, 260, 'rgba(255,220,160,1)', 0.55); radial(420, 1150, 700, 'rgba(255,236,210,1)', 0.75); radial(600, 1700, 900, 'rgba(255,200,170,1)', 0.45); }); }

// ------------------------------------------------------------------ вставки: клетчатая скатерть с крошками
function clothBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#fbf2e8', { seed, line: false, step: 80, shade: () => { for (let y = -100; y < 2100; y += 90) for (let x = -100 + (Math.floor(y / 90) % 2) * 90; x < 1180; x += 180) rectP(x, y, 90, 90, 'rgba(216,52,60,0.55)', { seed: seed + 1, line: false, tex: false });
    const r = rng(seed + 2); for (let i = 0; i < 40; i++) dot(r() * 1080, r() * 1900, 3 + r() * 5, '#c8843a', 0.8); } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 200, 540, 900, 1100); g.addColorStop(0, 'rgba(255,240,200,0)'); g.addColorStop(1, 'rgba(60,30,20,0.4)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function halfIns(t, c) {                                             // полоборота до пола
  if (!c.fg) clothBg(37700, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 820, 0, 37701, '#fbfaf2'); txt('ПОЧЕМУ МАСЛОМ ВНИЗ', 0, -350, 48, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  rectP(-400, -230, 300, 26, '#a8642a', { seed: 37702, lw: 2 }); stroke([[-380, -204], [-380, 300]], '#a8642a', 12); stroke([[-420, 300], [420, 300]], '#4a4038', 6);
  stroke([[-410, -230], [-410, 300]], '#2a6ac8', 4); txt('75 см', -300, 250, 30, { font: 'Inter Black', col: '#2a6ac8' });
  const k = Math.min(1, ((t - (c.Lt02 ?? 0)) * 0.45) % 1.4); for (let i = 0; i <= 4; i++) { const u = i / 4; if (u > k + 0.01) break; push(lerp(-120, 220, u), lerp(-250, 250, u * u), 0.9, Math.PI * u); ctx.globalAlpha = i === Math.floor(k * 4) ? 1 : 0.35; toastSide(0, 0, 1, 0); ctx.globalAlpha = 1; pop(); }
  ctx.save(); ctx.strokeStyle = '#c8243c'; ctx.lineWidth = 6 / S; ctx.setLineDash([14 / S, 12 / S]); ctx.beginPath(); ctx.arc(60, 0, 200, -1.2, 1.1); ctx.stroke(); ctx.restore();
  if (t > c.half - 0.2) { push(250, -170, popK(t, c.half - 0.2, 0.3), 0.05); rectP(-150, -50, 300, 100, '#ffd23a', { seed: 37703, lw: 2 }); txt('½ оборота', 0, 14, 44, { font: 'Inter Black', col: '#1c1512', maxW: 260 }); pop(); }
  pop(); label(540, 1290, 'физика вращения', 0, '#f4e6a8', 0.02, 30);
}
function matthewsIns(t, c) {                                         // Мэтьюз, Шнобелевка, 62 %
  if (!c.fg) clothBg(37710, t); if (c.bg) return;
  push(330, 540, 1, -0.04); card(0, 0, 520, 480, 0, 37711, '#fbfaf2'); txt('ФИЗИК Р. МЭТЬЮЗ', 0, -190, 36, { font: 'Inter Black', col: '#1c1512', maxW: 460 });
  personIcon(0, -20, 1.1, '#c8ccd4', 37712); push(0, 70); rectP(-50, 0, 100, 16, '#e8c04a', { seed: 37713, lw: 1.6 }); pop();
  txt('1995: высота стола', 0, 110, 30, { font: 'Inter Black', col: '#2a5a8a', maxW: 460 }); if (t > c.ig - 0.2) { push(0, 175, popK(t, c.ig - 0.2, 0.3)); rectP(-200, -30, 400, 60, '#c8243c', { seed: 37714, lw: 2 }); txt('ШНОБЕЛЕВКА 1996', 0, 12, 30, { font: 'Inter Black', col: '#fbfaf2', maxW: 370 }); pop(); }
  pop(); tape(330, 310, 110, 0.06, 37715);
  if (t > c.kids - 0.3) { push(730, 1040, popK(t, c.kids - 0.3, 0.3), 0.04); card(0, 0, 600, 520, 0, 37716, '#fbfaf2'); txt('1000+ ШКОЛЬНИКОВ', 0, -210, 36, { font: 'Inter Black', col: '#1c1512', maxW: 540 });
    const p = Math.min(1, (t - c.kids) * 0.8); ellP(-120, 20, 140, 140, '#c8b8a0', { seed: 37717, lw: 2.4 });
    ctx.save(); ctx.fillStyle = '#ffd23a'; ctx.beginPath(); ctx.moveTo(-120, 20); ctx.arc(-120, 20, 136, -Math.PI / 2, -Math.PI / 2 + 6.283 * 0.62 * p); ctx.closePath(); ctx.fill(); ctx.restore();
    if (t > c.p62 - 0.2) { txt('62 %', 150, 0, 84, { font: 'Inter Black', col: '#c8243c' }); txt('маслом вниз', 150, 60, 30, { font: 'Inter Black', col: '#4a4038', maxW: 260 }); }
    pop(); tape(730, 790, 100, -0.05, 37718); }
  label(230, 960, 'Eur. J. Physics, 1995', 0, '#f4e6a8', -0.05, 26);
}
function tallIns(t, c) {                                             // стол 3 метра — полный оборот
  if (!c.fg) clothBg(37720, t); if (c.bg) return;
  push(540, 760, 1, 0.01); card(0, 0, 900, 820, 0, 37721, '#fbfaf2'); txt('МАСЛОМ ВВЕРХ', 0, -350, 52, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  rectP(-360, -260, 240, 22, '#a8642a', { seed: 37722, lw: 2 }); [-340, -140].forEach((x, i) => stroke([[x, -238], [x, 300]], '#a8642a', 12)); stroke([[-420, 300], [420, 300]], '#4a4038', 6);
  for (let i = 0; i < 7; i++) stroke([[-300, -200 + i * 70], [-180, -200 + i * 70]], '#8a5a3a', 6);   // перекладины стремянки
  stroke([[-410, -260], [-410, 300]], '#2a6ac8', 4); if (t > c.three - 0.2) { push(-80, 40, popK(t, c.three - 0.2, 0.3)); txt('3 м', 0, 0, 44, { font: 'Inter Black', col: '#2a6ac8' }); pop(); }
  for (let i = 0; i <= 8; i++) { const u = i / 8; push(lerp(-60, 240, u), lerp(-260, 260, u * u), 0.7, 2 * Math.PI * u); ctx.globalAlpha = i % 4 === 0 ? 1 : 0.3; toastSide(0, 0, 1, 0); ctx.globalAlpha = 1; pop(); }
  if (t > c.three) check(300, 200, 0.8, pr(t, c.three, c.three + 0.3));
  if (t > c.plate - 0.2) { push(0, 330, popK(t, c.plate - 0.2, 0.3), -0.02); rectP(-380, -50, 760, 100, '#1c1512', { seed: 37723, lw: 2 }); txt('ИЛИ ТАРЕЛКУ — ОТ КРАЯ', 0, 14, 44, { font: 'Inter Black', col: '#ffd23a', maxW: 720 }); pop(); }
  pop();
}
