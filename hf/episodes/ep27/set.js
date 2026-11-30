/* Эп. 27 «Бургер как в рекламе — обман?» — декорация: ночная кухня-студия съёмной квартиры, 23:40.
   Никита на высоком табурете у барной стойки открыл доставку — внутри лепёшка; на стене телевизор крутит рекламу идеального бургера.
   Том на стойке у коробки, весь ролик подкрадывается к котлете (посадили — в финале забирает). Лор: на холодильнике магнит «ВЕТКЛИНИКА» (эп. 22, 24).
   2.5D: ночной город 2.4, стена с ТВ 1.35, стойка и герои 1.0, передний план 0.6. */

const COUNTER = 1150, BOXX = 590, NEON = '#ff3d8a', TEAL = '#1f6f78';
/* ---------- реквизит (имена уникальные: не перезаписывать движок) */
function bunTop(w, h, col, seed, o = {}) { piece(spline([[-w, 0], [-w * 0.8, -h * 0.7], [0, -h], [w * 0.8, -h * 0.7], [w, 0]], true, 6), col, { seed, lw: 2.4, shade: () => {
  if (o.seeds !== false) { const r = rng(seed + 1); for (let i = 0; i < 9; i++) ellP(-w * 0.7 + r() * w * 1.4, -h * 0.25 - r() * h * 0.55, 5, 3, '#fbf1d0', { seed: seed + 2 + i, line: false, tex: false }); }
  ellP(-w * 0.35, -h * 0.65, w * 0.3, h * 0.12, '#f8d39a', { seed: seed + 20, line: false, a: 0.6, tex: false }); } }); }
function adBurger(x, y, s, t, o = {}) {                               // идеальный рекламный бургер: высокий, всё «смотрит» в камеру
  push(x, y, s, Math.sin(t * 1.3) * 0.04);
  rectP(-120, -20, 240, 26, '#d9963a', { seed: 27001, lw: 2.4 });                                                       // низ булки
  piece(spline([[-130, -26], [-60, -40], [0, -30], [60, -44], [130, -26], [120, -12], [-120, -12]], true, 5), '#5ec23a', { seed: 27002, lw: 2 });   // салат волной
  rectP(-118, -78, 236, 52, '#6a3a22', { seed: 27003, lw: 2.4, shade: () => { for (let i = -100; i < 100; i += 26) stroke([[i, -70], [i + 14, -34]], '#4a2414', 4); } });   // котлета-«шайба»
  piece([[-126, -82], [126, -82], [110, -60], [40, -66], [0, -46], [-40, -64], [-110, -60]], '#ffc21a', { seed: 27004, lw: 2 });   // сыр стекает
  for (let i = 0; i < 4; i++) ellP(-84 + i * 56, -92, 24, 9, '#ff4a32', { seed: 27005 + i, lw: 1.8 });                // помидоры
  for (let i = 0; i < 5; i++) ellP(-90 + i * 45, -104, 18, 7, '#7ab83a', { seed: 27010 + i, lw: 1.6, shade: () => dot(0, 0, 3, '#c8e08a') });   // огурчики «к камере»
  push(0, -110); bunTop(128, 120, '#e8a44a', 27020); pop();
  if (o.shine) { const k = 0.5 + 0.5 * Math.sin(t * 6); [[-70, -190], [80, -150], [110, -40]].forEach(([a, b], i) => { push(a, b, 0.6 + 0.4 * ((k + i * 0.3) % 1)); piece([[0, -22], [6, -6], [22, 0], [6, 6], [0, 22], [-6, 6], [-22, 0], [-6, -6]], '#ffffff', { raw: true, lw: 1.4, tex: false }); pop(); }); }
  pop();
}
function flatBurger(x, y, s, o = {}) {                                 // как приехало: сплющенная булка, котлета съехала, огурчик где-то
  push(x, y, s, o.rot || 0);
  rectP(-110, -14, 220, 20, '#c88a3a', { seed: 27030, lw: 2.2 });
  if (o.patty !== false) blobP([[-96, -18], [0, -30], [100, -16], [92, -4], [-90, -6]], '#5a3220', { seed: 27031, lw: 2.2 });
  piece([[-80, -26], [60, -30], [40, -16], [-60, -18]], '#e8b83a', { seed: 27032, lw: 1.6, a: 0.85 });
  piece(spline([[-114, -22], [-60, -46], [20, -50], [96, -40], [116, -20], [0, -18]], true, 6), '#d89a48', { seed: 27033, lw: 2.4, shade: () => ellP(20, -34, 40, 6, '#c08038', { seed: 27034, line: false, a: 0.6 }) });   // смятый верх
  pop();
}
function pattyP(x, y, s, rot = 0, bite = 0) { push(x, y, s, rot); blobP([[-60, -10], [0, -22], [62, -8], [56, 12], [-56, 12]], '#5a3220', { seed: 27040, lw: 2.4, shade: () => { for (let i = -40; i < 50; i += 20) stroke([[i, -8], [i + 8, 8]], '#3e2012', 3); } });
  if (bite) ellP(56, -4, 22 * bite, 18 * bite, '#3a2a30', { seed: 27041, line: false, a: 0 }); pop(); }
function burgerBox(x, y, s, o = {}) {                                  // картонная коробка-«раскладушка»; open 0..1 (крышка встаёт сзади), pickleLid — огурчик прилип к крышке изнутри
  push(x, y, s); const op = o.open ?? 1;
  push(0, -60); ctx.scale(1, lerp(0.45, 1.9, op));                                                                     // крышка: закрыта — низкий купол, открыта — стоит сзади
  piece([[-134, 0], [134, 0], [150, -80], [-150, -80]], op > 0.5 ? '#e8c89a' : '#d8b080', { seed: 27051, lw: 2.6, shade: () => { if (op > 0.5 && o.pickleLid) { ellP(30, -44, 26, 10, '#7ab83a', { seed: 27052, lw: 1.6, shade: () => { dot(-8, 0, 3, '#c8e08a'); dot(8, 0, 3, '#c8e08a'); } }); ellP(-60, -26, 18, 6, '#e84a32', { seed: 27053, lw: 1.2, a: 0.6 }); stroke([[-100, -60], [-40, -66]], '#b89060', 3); } } });
  pop();
  piece([[-150, 0], [150, 0], [134, -60], [-134, -60]], '#c8a072', { seed: 27050, lw: 2.6, shade: () => { stroke([[-120, -30], [120, -30]], '#b08860', 3); txt('BURGER', 0, -16, 30, { font: 'Inter Black', col: '#a8243c' }); } });
  if (o.burger !== false && op > 0.2) flatBurger(0, -54, 1, { patty: o.patty });
  pop();
}
function marblesP(x, y, n, seed, r0 = 14) { const r = rng(seed); for (let i = 0; i < n; i++) { const a = r() * 6.28, d = r() * r0 * 2.2; push(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.5);
  ellP(0, 0, r0, r0, `hsla(${190 + r() * 60},70%,75%,0.75)`, { seed: seed + i, lw: 1.6, tex: false, shade: () => { stroke([[-r0 * 0.4, -r0 * 0.2], [r0 * 0.4, r0 * 0.3]], `hsl(${r() * 360},80%,55%)`, 3); dot(-r0 * 0.4, -r0 * 0.45, r0 * 0.22, '#ffffff', 0.9); } }); pop(); } }
function sodaCup(x, y, s) { push(x, y, s); piece([[-40, -150], [40, -150], [32, 0], [-32, 0]], '#e8343c', { seed: 27060, lw: 2.4, shade: () => { rectP(-36, -110, 72, 40, '#fbfaf2', { seed: 27061, line: false }); } }); rectP(-44, -164, 88, 16, '#fbfaf2', { seed: 27062, lw: 2 }); stroke([[10, -164], [30, -240]], '#3ab8e8', 8); pop(); }
function ketchupP(x, y, s) { push(x, y, s); piece(spline([[-30, 0], [-34, -110], [-14, -150], [14, -150], [34, -110], [30, 0]], true, 5), '#d8242c', { seed: 27065, lw: 2.4, shade: () => rectP(-24, -90, 48, 40, '#fbfaf2', { seed: 27066, line: false }) }); rectP(-12, -176, 24, 28, '#f2ead8', { seed: 27067, lw: 1.8 }); pop(); }
/* ---------- ночной город (d 2.4): небо, луна, высотки с окнами, неон бургерной, самолёт */
function nightCity(t) {
  rectP(-400, -200, 1700, 1500, '#1a1440', { seed: 27100, line: false, shade: () => {
    rectP(-400, 300, 1700, 500, '#2a1a52', { seed: 27101, line: false, a: 0.8 }); rectP(-400, 600, 1700, 400, '#4a2060', { seed: 27102, line: false, a: 0.5 });
    const r = rng(27103); for (let i = 0; i < 50; i++) dot(-380 + r() * 1660, -150 + r() * 500, 1.6, '#f0eaff', 0.4 + 0.5 * r());
    ellP(120, 120, 46, 46, '#f6f0d8', { seed: 27104, lw: 1.4 }); glowAdd(120, 120, 180, 'rgba(240,230,210,1)', 0.35);
    for (let i = 0; i < 3; i++) { const x = ((i * 640 + t * 14) % 1900) - 400; blobP([[x - 90, 260], [x - 40, 220], [x + 30, 230], [x + 90, 262], [x, 278]], '#3a2c66', { seed: 27110 + i, line: false, a: 0.8 }); }
    const px = ((t * 60) % 1800) - 300; dot(px, 180 - t * 2 % 60, 3, t * 3 % 1 < 0.5 ? '#ff5a5a' : '#ffffff');                     // самолёт мигает
    for (let i = 0; i < 9; i++) { const bx = -360 + i * 190, bh = 380 + (i * 137 % 260), c = ['#241a3e', '#2c2048', '#1e1636'][i % 3];
      rectP(bx, 1000 - bh, 160, bh + 200, c, { seed: 27120 + i, lw: 1.4, shade: () => { const q = rng(27140 + i); for (let yy = 1000 - bh + 30; yy < 1060; yy += 44) for (let xx = bx + 18; xx < bx + 150; xx += 36) if (q() < 0.45) rectP(xx, yy, 18, 24, q() < 0.7 ? '#ffd27a' : '#9ad8ff', { seed: 27200 + xx + yy, line: false, tex: false }); } }); }
    push(820, 560, 1, -0.03); rectP(-180, -70, 360, 140, '#2a1030', { seed: 27150, lw: 2 }); const on = (Math.floor(t * 1.5) % 5) !== 0;   // неон бургерной мигает
    txt('BURGER 24/7', 0, 14, 52, { font: 'Inter Black', col: on ? NEON : '#6a2a4a' }); if (on) glowAdd(0, 0, 260, 'rgba(255,60,140,1)', 0.5); pop();
  } });
}
/* ---------- стена студии (d 1.35): окно, телевизор с рекламой, полки, часы, гирлянда, холодильник */
function studioWall(t, o = {}) {
  rectP(-400, -300, 1800, 2000, TEAL, { seed: 27300, line: false, step: 70, shade: () => {
    for (let y = -280; y < 980; y += 120) for (let x = -400 + ((y / 120) % 2) * 60; x < 1400; x += 120) piece([[x, y], [x + 18, y + 18], [x, y + 36], [x - 18, y + 18]], '#2a828a', { raw: true, line: false, tex: false, a: 0.6 });   // ромбики обоев
    rectP(-400, 980, 1800, 200, '#e8e2d2', { seed: 27301, line: false, shade: () => { for (let x = -400; x < 1400; x += 60) stroke([[x, 980], [x, 1180]], '#c8c0ae', 2); for (let y = 1010; y < 1180; y += 30) stroke([[-400, y], [1400, y]], '#c8c0ae', 2); } });   // плитка-«кабанчик» у стойки
  } });
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(-60, 300, 480, 620); ctx.restore();   // окно слева (за Никитой)
  [[-70, 290, 500, 20], [-70, 290, 20, 640], [410, 290, 20, 640], [-80, 910, 520, 26], [170, 300, 10, 610]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#f2ead8', { seed: 27310 + i, lw: 1.8 }));
  push(-30, 905); for (let i = 0; i < 3; i++) { const ph = Math.sin(t * 1.5 + i) * 0.06; push(40 + i * 90, 0, 1, ph); piece([[-26, 0], [26, 0], [20, -50], [-20, -50]], ['#c86a3a', '#3a8ac8', '#e8c83a'][i], { seed: 27320 + i, lw: 1.8 });
    blobP([[-30, -50], [0, -110 - i * 10], [30, -50]], '#3a9a4a', { seed: 27325 + i, lw: 1.6 }); pop(); } pop();   // три горшка на подоконнике
  // телевизор с рекламой бургера
  push(800, 560); rectP(-230, -170, 460, 300, '#1c1c22', { seed: 27330, lw: 3 }); rectP(-210, -152, 420, 262, '#ffcf4a', { seed: 27331, line: false, tex: false, shade: () => {
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28 + t * 0.6; piece([[0, -20], [Math.cos(a) * 320, -20 + Math.sin(a) * 320], [Math.cos(a + 0.26) * 320, -20 + Math.sin(a + 0.26) * 320]], '#ffb21a', { raw: true, line: false, tex: false }); }
    adBurger(-30, 60, 0.82, t, { shine: true }); txt('СОЧНЫЙ!', 130, -90, 40, { font: 'Inter Black', col: '#c8243c' }); txt('$4.99', 140, 70, 40, { font: 'Inter Black', col: '#1c1512' }); } });
  stroke([[-60, 130], [-80, 190]], '#1c1c22', 8); stroke([[60, 130], [80, 190]], '#1c1c22', 8); pop();
  glowAdd(800, 540, 360, 'rgba(255,210,90,1)', 0.25 + 0.06 * Math.sin(t * 7));
  clockP(1120, 330, 60, 23, 40, t);                                                                                     // 23:40
  rectP(1010, 860, 300, 18, '#8a5a3a', { seed: 27340, lw: 1.6 });                                                       // полка: банки, кактус, магниты
  [[1040, '#e85a3a'], [1100, '#3ab0c8'], [1160, '#f2ead8']].forEach(([x, c], i) => rectP(x, 790, 46, 70, c, { seed: 27341 + i, lw: 1.6 }));
  push(1240, 860); rectP(-26, -40, 52, 40, '#c86a3a', { seed: 27345, lw: 1.6 }); ellP(0, -76, 18, 40, '#4a9a4a', { seed: 27346, lw: 1.6 }); pop();
  for (let i = 0; i < 14; i++) { const x = -360 + i * 120, y = 250 + Math.sin(i * 0.9) * 20; stroke([[x, y], [x + 120, 250 + Math.sin((i + 1) * 0.9) * 20]], '#2a2a2a', 2);   // гирлянда
    const c = ['#ff5a5a', '#ffd23a', '#5ad8ff', '#8aff7a'][i % 4], on = Math.sin(t * 4 + i) > -0.3; dot(x + 60, y + 14, 9, on ? c : '#4a4a4a'); if (on) glowAdd(x + 60, y + 14, 40, c, 0.5); }
}
/* ---------- барная стойка (d 1.0): дерево, коробка, газировка, кетчуп, пакет доставки; табурет Никиты */
function barCounter(t, o = {}) {
  rectP(-400, 1540, 1800, 700, '#3a2a3a', { seed: 27400, step: 60, shade: () => { for (let y = 1560; y < 2240; y += 50) stroke([[-400, y], [1400, y]], '#2e2030', 3); } });   // пол
  push(1250, 1200); rectP(-170, -760, 340, 1100, '#e8eef2', { seed: 27410, lw: 2.6, shade: () => { stroke([[-170, -400], [170, -400]], '#b8c2c8', 4); rectP(-150, -300, 14, 120, '#a8b0b8', { seed: 27411, line: false });
    push(40, -560, 1, 0.08); rectP(-60, -26, 120, 52, '#fbfaf2', { seed: 27412, lw: 1.4 }); txt('ВЕТКЛИНИКА', 0, 6, 15, { font: 'Inter Black', col: '#c8243c' }); pop();
    ellP(-60, -620, 22, 22, '#ff5a8a', { seed: 27413, lw: 1.4 }); ellP(80, -470, 20, 20, '#ffd23a', { seed: 27414, lw: 1.4 }); } }); pop();   // холодильник с магнитами
  rectP(480, COUNTER, 700, 390, '#5a3a5a', { seed: 27420, lw: 2.4, shade: () => { for (let x = 500; x < 1180; x += 70) stroke([[x, COUNTER + 40], [x, COUNTER + 390]], '#4a2e4a', 4); } });   // фасад стойки
  rectP(450, COUNTER - 6, 760, 40, '#c8925a', { seed: 27421, lw: 2.6, shade: () => stroke([[460, COUNTER + 6], [1200, COUNTER + 6]], '#e0aa70', 3) });   // столешница
  push(170, COUNTER + 120); rectP(-110, -14, 220, 28, '#c8243c', { seed: 27430, lw: 2.2 }); [-80, 80].forEach((x, i) => stroke([[x, 14], [x * 1.3, 420]], '#c8c8d0', 10)); stroke([[-100, 260], [100, 260]], '#c8c8d0', 8); pop();   // табурет
  // пакет доставки, газировка, кетчуп, салфетки
  push(1000, COUNTER); piece([[-90, 0], [90, 0], [80, -230], [-80, -230]], '#d8b88a', { seed: 27440, lw: 2.4, shade: () => { txt('ДОСТАВКА', 0, -120, 30, { font: 'Inter Black', col: '#a8243c' }); stroke([[-80, -230], [-60, -250], [60, -250], [80, -230]], '#b89868', 3); } }); pop();
  sodaCup(870, COUNTER, 0.9); ketchupP(1120, COUNTER, 0.8);
  rectP(500, COUNTER - 14, 90, 14, '#fbfaf2', { seed: 27445, lw: 1.4 });
  if (o.box !== false) burgerBox(BOXX, COUNTER, 1.1, { open: o.open ?? 1, pickleLid: o.pickleLid, patty: o.patty });
  if (o.marbles) marblesP(BOXX - 10, COUNTER - 60, 7, 27450, 11);
  if (o.steam) for (let i = 0; i < 3; i++) { const ph = (t * 0.7 + i / 3) % 1; stroke(spline([[BOXX - 40 + i * 40, COUNTER - 80 - ph * 140], [BOXX - 20 + i * 40, COUNTER - 120 - ph * 140], [BOXX - 40 + i * 40, COUNTER - 160 - ph * 140]], false, 6), '#ffffff', 6, { a: 0.5 * Math.sin(Math.PI * ph) }); }
}
function studioFg(t) { push(-40, 1960, 1, -0.05); for (let i = 0; i < 4; i++) { push(i * 30, 0, 1, -0.5 + i * 0.3); blobP([[-30, 0], [0, -420 - i * 40], [30, 0]], i % 2 ? '#2a6a3a' : '#357a44', { seed: 27500 + i, lw: 2.4 }); pop(); } pop(); }   // монстера у края
function studioLight(t, fn) { lightmap('#8a80a8', () => { radial(700, 760, 520, 'rgba(255,230,170,1)', 0.95); radial(800, 600, 600, 'rgba(255,210,100,1)', 0.35 + 0.08 * Math.sin(t * 7));
  radial(160, 600, 520, 'rgba(255,80,160,1)', 0.35 * ((Math.floor(t * 1.5) % 5) !== 0 ? 1 : 0.3)); radial(400, 1200, 600, 'rgba(150,140,255,1)', 0.25); if (fn) fn(); });
  push(700, 150); stroke([[0, 0], [0, 260]], '#1c1c22', 4); piece([[-70, 260], [70, 260], [40, 200], [-40, 200]], '#ffc23a', { seed: 27510, lw: 2 }); glowAdd(0, 270, 200, 'rgba(255,220,150,1)', 0.7); pop(); }   // подвесная лампа

// ------------------------------------------------------------------ вставки: красно-белая скатерть закусочной
function dinerBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#fbf4e6', { seed, line: false, step: 80, shade: () => { for (let y = -100; y < 2100; y += 120) for (let x = -100 + ((y / 120) % 2) * 120; x < 1180; x += 240) rectP(x, y, 120, 120, '#d8343c', { seed: seed + x + y, line: false, a: 0.85, tex: false });
    const r = rng(seed + 1); for (let i = 0; i < 6; i++) ellP(r() * 1080, r() * 1900, 40 + r() * 30, 30, '#8a5a2a', { seed: seed + 50 + i, line: false, a: 0.15 }); } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, 'rgba(255,240,200,0.05)'); g.addColorStop(1, 'rgba(30,10,0,0.55)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function hoursIns(t, c) {                                             // Макдоналдс: минута в ресторане против часов на съёмке
  if (!c.fg) dinerBg(27710, t); if (c.bg) return;
  push(540, 760, 1, -0.01); card(0, 0, 900, 820, 0, 27711, '#fbfaf2'); txt('ОДИН И ТОТ ЖЕ БУРГЕР', 0, -350, 46, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  push(-210, -60); txt('В РЕСТОРАНЕ', 0, -230, 34, { font: 'Inter Black', col: '#4a4038' }); flatBurger(0, 20, 1.5); if (t > c.minute - 0.3) { txt('≈ 1 минута', 0, 110, 40, { font: 'Inter Black', col: '#1c1512' }); } pop();
  push(210, -60); txt('НА СЪЁМКЕ', 0, -230, 34, { font: 'Inter Black', col: '#4a4038' }); adBurger(0, 50, 1.2, t, { shine: t > c.camera }); if (t > c.hours - 0.3) txt('несколько часов', 0, 110, 40, { font: 'Inter Black', col: '#c8243c', maxW: 380 }); pop();
  if (t > c.camera - 0.3) { push(210, 200, popK(t, c.camera - 0.3, 0.3)); rectP(-200, -40, 400, 80, '#f4e6a8', { seed: 27712, lw: 2 }); txt('огурцы — к камере', 0, 12, 34, { font: 'Inter Black', col: '#1c1512', maxW: 360 }); pop(); }
  if (t > c.photoshop - 0.3) { push(210, 300, popK(t, c.photoshop - 0.3, 0.3), 0.03); rectP(-200, -40, 400, 80, '#bfe3ff', { seed: 27713, lw: 2 }); txt('булку — ретушь', 0, 12, 34, { font: 'Inter Black', col: '#1c1512', maxW: 360 }); pop(); }
  pop(); label(540, 1260, 'McDonald’s Canada, видео 2012', 0, '#f4e6a8', 0.02, 30);
}
function soupIns(t, c) {                                              // Кэмпбелл 1970: стеклянные шарики на дне тарелки
  if (!c.fg) dinerBg(27720, t); if (c.bg) return;
  push(540, 760, 1, 0.01); card(0, 0, 900, 820, 0, 27721, '#fbfaf2'); txt('СУП В РЕКЛАМЕ, 1970', 0, -350, 46, { font: 'Inter Black', col: '#1c1512', maxW: 840 });
  push(0, 40); ellP(0, 0, 330, 150, '#f2f2f2', { seed: 27722, lw: 3 }); ellP(0, -10, 280, 110, '#e8883a', { seed: 27723, lw: 2 });   // тарелка и бульон (сверху)
  const k = sm(pr(t, c.bottom - 0.3, c.bottom + 0.6)); ctx.save(); ctx.beginPath(); ctx.ellipse(0, -10, 280 / S * S, 110, 0, 0, 6.3); ctx.clip();
  if (k > 0) { ctx.globalAlpha = 0.55 + 0.45 * k; marblesP(0, 20, 14, 27724, 20); ctx.globalAlpha = 1; }
  const r = rng(27725); for (let i = 0; i < 16; i++) { const x = -220 + r() * 440, y = -60 + r() * 100 - 40 * k; rectP(x, y, 26, 18, ['#e86a2a', '#5ab83a', '#f2d24a', '#f2ead8'][i % 4], { seed: 27730 + i, lw: 1.4 }); }
  ctx.restore(); pop();
  if (t > c.bottom) txt('на дне — стеклянные шарики', 0, 230, 40, { font: 'Inter Black', col: '#2a5a8a', maxW: 840 });
  if (t > c.top - 0.2) txt('→ овощи торчат сверху', 0, 290, 36, { font: 'Inter', weight: 800, col: '#4a4038', maxW: 840 });
  pop();
  if (t > c.ban) { push(540, 1270, popK(t, c.ban, 0.3), -0.03); ransom('ЗАПРЕТИЛИ', 0, 0, 96, 27735, { reveal: 1, pop: true }); pop(); label(540, 1410, 'FTC, дело Campbell Soup, 1970', 0, '#f4e6a8', -0.02, 28); }
}
function propsIns(t, c) {                                             // клей вместо молока, мороженое из жира
  if (!c.fg) dinerBg(27740, t); if (c.bg) return;
  push(300, 720, 1, -0.03); card(0, 0, 500, 640, 0, 27741, '#fbfaf2'); txt('ХЛОПЬЯ', 0, -260, 46, { font: 'Inter Black', col: '#1c1512' });
  piece(spline([[-180, -40], [180, -40], [140, 120], [-140, 120]], true, 5), '#3a8ac8', { seed: 27742, lw: 2.6 }); ellP(0, -40, 180, 40, '#fbfaf8', { seed: 27743, lw: 2.4 });
  const r = rng(27744); for (let i = 0; i < 14; i++) ellP(-140 + r() * 280, -50 + r() * 20, 18, 9, '#e8b83a', { seed: 27745 + i, lw: 1.4 });
  if (t > c.glue - 0.2) { push(150, -150, popK(t, c.glue - 0.2, 0.3), 0.3); rectP(-40, -90, 80, 150, '#fbfaf2', { seed: 27760, lw: 2.2, shade: () => txt('КЛЕЙ', 0, 0, 26, { font: 'Inter Black', col: '#c8243c' }) }); piece([[-16, -90], [16, -90], [6, -130], [-6, -130]], '#f28a1a', { seed: 27761, lw: 1.6 }); pop();
    txt('вместо молока', 0, 200, 38, { font: 'Inter Black', col: '#c8243c', maxW: 440 }); txt('не размокает', 0, 250, 30, { font: 'Inter', weight: 800, col: '#4a4038', maxW: 440 }); } pop();
  if (t > c.ice - 0.3) { push(790, 800, popK(t, c.ice - 0.3, 0.3), 0.04); card(0, 0, 460, 640, 0, 27770, '#fbfaf2'); txt('МОРОЖЕНОЕ', 0, -260, 42, { font: 'Inter Black', col: '#1c1512', maxW: 420 });
    piece([[-80, 0], [80, 0], [0, 220]], '#d8a058', { seed: 27771, lw: 2.4, shade: () => { for (let i = -60; i < 80; i += 30) stroke([[i, 0], [i * 0.3, 200]], '#b8803a', 3); } });
    [[-50, -50, '#f8c8d8'], [50, -60, '#fbf2dc'], [0, -140, '#8a5a3a']].forEach(([a, b, col], i) => blobP([[a - 70, b + 30], [a - 60, b - 40], [a, b - 70], [a + 60, b - 40], [a + 70, b + 30]], col, { seed: 27772 + i, lw: 2.2 }));
    if (t > c.fat - 0.2) { txt('жир + краситель', 0, 270, 38, { font: 'Inter Black', col: '#c8243c', maxW: 420 }); } pop(); }
  label(540, 1270, 'рассказы фуд-стилистов · NPR, 2016', 0, '#f4e6a8', -0.02, 28);
}
function reviewIns(t, c) {                                            // что делать: фото из отзывов
  if (!c.fg) dinerBg(27780, t); if (c.bg) return;
  push(540, 760, 1, -0.01); rectP(-260, -440, 520, 900, '#20242c', { seed: 27781, lw: 3 }); rectP(-236, -400, 472, 820, '#fbfaf8', { seed: 27782, line: false, tex: false });
  txt('Отзывы ★★★☆☆', 0, -350, 38, { font: 'Inter Black', col: '#1c1512', maxW: 440 });
  [[-200, -140, 'Илья', 'ну такое'], [-200, 170, 'Аня', 'как обычно']].forEach(([x, y, n, s], i) => { if (t < c.photos - 0.3 + i * 0.4) return;
    rectP(x, y - 120, 400, 240, '#e8e2d2', { seed: 27783 + i, lw: 1.6 }); flatBurger(x + 140, y + 40, 0.9, { rot: i ? 0.05 : -0.04 }); txt(n, x + 320, y - 70, 30, { font: 'Inter Black', col: '#2a5a8a' }); txt(s, x + 320, y - 30, 26, { font: 'Inter', weight: 800, col: '#4a4038', maxW: 140 }); });
  pop();
  if (t > c.real) { push(540, 1300, popK(t, c.real, 0.3), 0.03); ransom('КАК ЕСТЬ', 0, 0, 100, 27790, { reveal: 1, pop: true }); pop(); }
}
