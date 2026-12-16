/* Эп. 40 «Кот ест ёлку — заболел?» — декорация: гостиная 31 декабря, поздний вечер.
   За окном — снег, панельки с гирляндами в окнах, снеговик во дворе, луна. На стене — ковёр с узором, часы 23:20, гирлянда под потолком, торшер.
   Ёлка до потолка: шары, мишура, мигающая гирлянда, красная звезда; под ёлкой подарки — один «ОТ ТОМА» с бантиком (эп. 25).
   Том сидит на бархатном пуфе у ёлки и жуёт нижнюю ветку; у двери — переноска «ВЕТКЛИНИКА» (эп. 22). Журнальный столик: мандарины, оливье, свечи.
   2.5D: двор 2.4, стена 1.35, комната и герои 1.0, миска мандаринов на переднем плане 0.6. */

const FLOOR = 1700, POUF = 1330, TREEX = 700, AMB = '#4a4068';
/* ---------- реквизит */
function vetCarrier(x, y, s) { push(x, y, s); rectP(-130, 0, 260, 250, '#3a6ac8', { seed: 40001, lw: 2.6, shade: () => {
  rectP(-100, 40, 120, 150, '#1c2a3a', { seed: 40002, lw: 2 }); for (let i = 0; i < 5; i++) stroke([[-92 + i * 24, 46], [-92 + i * 24, 184]], '#c8ccd4', 4);
  rectP(40, 60, 76, 40, '#fbfaf2', { seed: 40003, lw: 1.4 }); txt('ВЕТКЛИНИКА', 78, 86, 10, { font: 'Inter Black', col: '#c8243c' }); } });
  stroke([[-60, 0], [-40, -40], [40, -40], [60, 0]], '#2a4a8a', 10); pop(); }
function tangerine(x, y, r, seed) { ellP(x, y, r, r * 0.9, '#ff8a1a', { seed, lw: 1.8, shade: () => dot(x - r * 0.3, y - r * 0.3, r * 0.2, '#ffc06a') }); piece([[x - 3, y - r * 0.9], [x + 14, y - r * 1.2], [x + 6, y - r * 0.8]], '#3a8a3a', { raw: true, lw: 1.2 }); }
function ballOrn(x, y, r, col, seed, k = 1) { stroke([[x, y - r - 30], [x, y - r]], '#c8a04a', 2); rectP(x - 7, y - r - 8, 14, 10, '#c8a04a', { seed: seed + 1, lw: 1.2 });
  ellP(x, y, r, r, col, { seed, lw: 1.8, shade: () => { dot(x - r * 0.35, y - r * 0.35, r * 0.22, '#ffffff', 0.8); stroke([[x - r * 0.9, y], [x + r * 0.9, y]], '#ffe08a', 3, { a: 0.7 }); } }); }
function lilyP(x, y, s, rot = 0) { push(x, y, s, rot); stroke([[0, 0], [0, 200]], '#3a8a3a', 8);
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.5; push(0, 0, 1, a + Math.PI / 2); piece(spline([[0, 0], [-24, -50], [0, -110], [24, -50]], true, 6), '#fbf6ff', { raw: true, lw: 1.8, seed: 40010 + i, shade: () => stroke([[0, -10], [0, -80]], '#f0a8c8', 4) }); pop(); }
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.35; stroke([[0, 0], [Math.cos(a) * 60, Math.sin(a) * 60]], '#a8c84a', 3); dot(Math.cos(a) * 62, Math.sin(a) * 62, 7, '#c8642a'); }
  pop(); }
function oatPot(x, y, s) { push(x, y, s); piece([[-70, 0], [70, 0], [54, 110], [-54, 110]], '#c8643a', { raw: true, lw: 2, seed: 40030 }); rectP(-76, -14, 152, 20, '#a8542a', { seed: 40031, lw: 1.6 });
  for (let i = 0; i < 16; i++) { const x0 = -60 + i * 8, h = 90 + (i * 37 % 50); stroke([[x0, -10], [x0 + Math.sin(i) * 14, -10 - h]], i % 2 ? '#5ac84a' : '#3aa83a', 5); } pop(); }
function chewBranch(x1, y1, x2, y2, t) {                                    // нижняя ветка ёлки тянется ко рту Тома
  const pts = [[x1, y1], [lerp(x1, x2, 0.5), lerp(y1, y2, 0.5) - 6 + Math.sin(t * 14) * 3], [x2, y2]]; stroke(spline(pts, false, 6), '#5a3a1a', 5);
  for (let i = 1; i < 10; i++) { const u = i / 10, x = lerp(x1, x2, u), y = lerp(y1, y2, u) + Math.sin(t * 14) * 3 * u; stroke([[x, y], [x + 10, y - 18]], '#1f7a3a', 4); stroke([[x, y], [x + 12, y + 14]], '#2a8a44', 4); } }
/* ---------- ёлка: o.rot — падает (поворот вокруг основания), o.ball — качание шара, который трогает Том */
function yolkaP(x, t, o = {}) {
  push(x, FLOOR - 40, 1, o.rot ?? 0);
  piece([[-80, 0], [80, 0], [64, -90], [-64, -90]], '#c8242c', { raw: true, lw: 2.4, seed: 40100 }); rectP(-90, -100, 180, 24, '#fbfaf2', { seed: 40101, lw: 1.6 });   // ведро в ткани
  rectP(-16, -170, 32, 80, '#6a3a1a', { seed: 40102, lw: 1.8 });
  const tiers = [[-160, 250, 230], [-360, 240, 220], [-560, 200, 210], [-750, 160, 200], [-930, 110, 190], [-1080, 70, 160]];
  tiers.forEach(([y0, hw, h], i) => { const pts = [[0, y0 - h]]; for (let k = 0; k <= 8; k++) { const u = k / 8, sx = lerp(hw, -hw, u); pts.push([sx, y0 + (k % 2 ? -14 : 8)]); } pts.splice(1, 0, [hw, y0 + 8]);
    const P = [[0, y0 - h], [hw * 0.5, y0 - h * 0.5 + 6], [hw, y0 + 8]]; for (let k = 1; k < 8; k++) P.push([lerp(hw, -hw, k / 8), y0 + (k % 2 ? -16 : 10)]); P.push([-hw, y0 + 8], [-hw * 0.5, y0 - h * 0.5 + 6]);
    piece(P, ['#1a6a3a', '#1f7a40', '#1a6a3a', '#22823f', '#1a6a3a', '#1f7a40'][i], { raw: true, lw: 2.4, seed: 40110 + i, shade: () => { for (let k = 0; k < 7; k++) stroke([[lerp(-hw, hw, k / 6) * 0.8, y0 - 6], [lerp(-hw, hw, k / 6) * 0.5, y0 - h * 0.6]], '#2a9a52', 4, { a: 0.6 }); } }); });
  for (let i = 0; i < 5; i++) { const y0 = -220 - i * 190, hw = 230 - i * 36; stroke(spline([[-hw, y0], [0, y0 + 40], [hw, y0 - 10]], false, 8), '#e8c8ff', 5, { a: 0.85 }); }   // мишура
  const lights = []; for (let i = 0; i < 6; i++) { const y0 = -260 - i * 170, hw = 220 - i * 32; for (let k = 0; k < 7; k++) lights.push([lerp(-hw, hw, k / 6), y0 + Math.sin(k * 1.3) * 14, (i * 7 + k) % 4]); }
  lights.forEach(([lx, ly, c], i) => { const on = Math.sin(step(t) * 5 + i * 1.7) > -0.2; dot(lx, ly, 8, ['#ff4a4a', '#ffd23a', '#4ab8ff', '#7aff6a'][c], on ? 1 : 0.35); if (on) glowAdd(lx, ly, 34, ['rgba(255,80,80,1)', 'rgba(255,210,60,1)', 'rgba(80,180,255,1)', 'rgba(120,255,110,1)'][c], 0.5); });
  [[-150, -300, 26, '#e8242c'], [130, -420, 24, '#ffd23a'], [-90, -640, 22, '#3a8ae8'], [90, -820, 20, '#e8242c'], [-40, -980, 18, '#ffd23a'], [160, -620, 22, '#c84ae8'], [-180, -480, 22, '#ffd23a']].forEach(([bx, by, r, c], i) => ballOrn(bx, by, r, c, 40130 + i * 3));
  if (o.ball !== undefined) { push(170, -560, 1, o.ball); ballOrn(0, 60, 28, '#e8242c', 40160); pop(); }   // нижний шар у пуфа — Том трогает лапой
  push(0, -1260); const st = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 26 : 62; st.push([Math.cos(a) * r, Math.sin(a) * r]); }
  piece(st, '#e8242c', { raw: true, lw: 2.4, seed: 40170 }); glowAdd(0, 0, 120, 'rgba(255,90,80,1)', 0.6); pop();
  pop();
}
function giftsP(t) {
  [[540, 120, 110, '#3a8ae8', '#ffd23a', 40180], [720, 150, 130, '#e8242c', '#fbfaf2', 40183], [860, 100, 90, '#ffd23a', '#e8242c', 40186]].forEach(([x, w, h, c, r, sd]) => {
    rectP(x - w / 2, FLOOR - h, w, h, c, { seed: sd, lw: 2.2, shade: () => { rectP(x - 8, FLOOR - h, 16, h, r, { seed: sd + 1, line: false }); rectP(x - w / 2, FLOOR - h * 0.55, w, 14, r, { seed: sd + 2, line: false }); } });
    ellP(x - 22, FLOOR - h - 12, 22, 14, r, { seed: sd + 1, lw: 1.6 }); ellP(x + 22, FLOOR - h - 12, 22, 14, r, { seed: sd + 2, lw: 1.6 }); });
  push(720, FLOOR - 70, 1, -0.06); rectP(-46, -16, 92, 32, '#fbfaf2', { seed: 40190, lw: 1.4 }); txt('ОТ ТОМА', 0, 9, 18, { font: 'Inter Black', col: '#c8243c', maxW: 84 }); pop();
}
/* ---------- двор за окном (d 2.4) */
function winterYard(t) {
  rectP(-400, -300, 1800, 1500, '#16204a', { seed: 40200, line: false, shade: () => {
    const g = ctx.createLinearGradient(0, -300, 0, 1100); g.addColorStop(0, '#0e1638'); g.addColorStop(1, '#34407a'); ctx.fillStyle = g; ctx.fillRect(-400, -300, 1800, 1400);
    ellP(560, 140, 60, 60, '#fff6d8', { seed: 40201, lw: 1.4 }); glowAdd(560, 140, 220, 'rgba(255,240,200,1)', 0.35);
    for (let i = 0; i < 5; i++) { const bx = -360 + i * 360, bh = 520 + (i * 97 % 220); rectP(bx, 1000 - bh, 320, bh + 200, ['#2a2e5a', '#30345e', '#262a52'][i % 3], { seed: 40210 + i, lw: 1.4, shade: () => {
      const q = rng(40220 + i); for (let yy = 1000 - bh + 40; yy < 980; yy += 64) for (let xx = bx + 24; xx < bx + 300; xx += 58) { const on = q() < 0.5; rectP(xx, yy, 32, 38, on ? '#ffcf7a' : '#1a1a3a', { seed: 40230 + xx + yy, line: false, tex: false });
        if (on && q() < 0.3) for (let k = 0; k < 4; k++) dot(xx + k * 10, yy + 2, 3, ['#ff5a5a', '#5aff7a', '#ffd23a', '#5ab8ff'][k], Math.sin(t * 5 + k + xx) > 0 ? 1 : 0.3); } } }); }
    rectP(-400, 1000, 1800, 200, '#eef2fa', { seed: 40250, line: false });
    push(160, 990); ellP(0, 0, 70, 56, '#fbfdff', { seed: 40251, lw: 1.6 }); ellP(0, -90, 50, 44, '#fbfdff', { seed: 40252, lw: 1.6 }); ellP(0, -160, 34, 30, '#fbfdff', { seed: 40253, lw: 1.6 });
      piece([[0, -160], [36, -152], [0, -148]], '#ff8a1a', { raw: true, lw: 1.2 }); rectP(-30, -210, 60, 26, '#e8242c', { seed: 40254, lw: 1.4 }); pop();
    const r = rng(40290); for (let i = 0; i < 90; i++) { const x = (r() * 1800 + t * 12) % 1800 - 400, y = (r() * 1300 + t * (40 + r() * 40)) % 1300 - 300; dot(x, y, 2 + r() * 3, '#ffffff', 0.85); }
  } });
}
/* ---------- стена гостиной (d 1.35) */
function livingWall(t) {
  rectP(-400, -300, 1800, 2100, '#f0d8a8', { seed: 40300, line: false, step: 70, shade: () => {
    for (let y = -280; y < 1100; y += 90) for (let x = -380 + (Math.round(y / 90) % 2) * 45; x < 1400; x += 90) { piece([[x, y - 14], [x + 10, y], [x, y + 14], [x - 10, y]], '#e0c088', { raw: true, line: false, tex: false }); dot(x + 45, y + 45, 4, '#d8a868'); }
    rectP(-400, 1100, 1800, 900, '#c88a5a', { seed: 40301, line: false }); stroke([[-400, 1100], [1400, 1100]], '#8a5a3a', 10); } });
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(100, 360, 420, 540); ctx.restore();
  [[88, 348, 444, 22], [88, 890, 460, 30], [88, 348, 22, 560], [510, 348, 22, 560], [300, 360, 12, 530]].forEach(([a, b, c, d], i) => rectP(a, b, c, d, '#fbfaf2', { seed: 40310 + i, lw: 1.8 }));
  piece(spline([[70, 330], [140, 600], [90, 940], [40, 940], [40, 330]], true, 6), '#c8242c', { raw: true, lw: 2, seed: 40315 }); piece(spline([[550, 330], [480, 600], [530, 940], [580, 940], [580, 330]], true, 6), '#c8242c', { raw: true, lw: 2, seed: 40316 });   // шторы
  push(990, 640, 0.88); rectP(-170, -250, 340, 500, '#a8242c', { seed: 40320, lw: 2.4, shade: () => {   // ковёр на стене
    rectP(-150, -230, 300, 460, '#c83a3a', { seed: 40321, line: false }); for (let k = 0; k < 4; k++) piece([[0, -200 + k * 30], [120 - k * 30, 0], [0, 200 - k * 30], [-120 + k * 30, 0]], ['#1c2a6a', '#e8c04a', '#2a6a5a', '#fbfaf2'][k], { raw: true, line: false });
    for (let y = -220; y <= 220; y += 40) { dot(-138, y, 6, '#e8c04a'); dot(138, y, 6, '#e8c04a'); } } }); for (let i = -160; i <= 160; i += 20) stroke([[i, 250], [i, 272]], '#e8c04a', 4); pop();
  clockP(990, 330, 44, 23, 20, (t * 6) % 60);
  for (let i = 0; i < 16; i++) { const x = -100 + i * 100, y = 250 + Math.sin(i * 1.7) * 14; stroke([[x, y], [x + 100, 250 + Math.sin((i + 1) * 1.7) * 14]], '#2a4a2a', 3); const on = Math.sin(step(t) * 4 + i * 2.1) > 0;
    dot(x + 50, y + 16, 9, ['#ff4a4a', '#ffd23a', '#4ab8ff', '#7aff6a'][i % 4], on ? 1 : 0.35); if (on) glowAdd(x + 50, y + 16, 40, 'rgba(255,220,140,1)', 0.4); }
  push(1260, 1100); stroke([[0, 0], [0, -600]], '#3a2a20', 10); piece([[-90, -600], [90, -600], [60, -720], [-60, -720]], '#f4d48a', { raw: true, lw: 2, seed: 40340 }); glowAdd(0, -620, 300, 'rgba(255,220,150,1)', 0.5); pop();   // торшер
}
/* ---------- комната (d 1.0) */
function livingFloor(t) {
  rectP(-400, FLOOR - 30, 1800, 700, '#a8683a', { seed: 40500, step: 60, shade: () => { for (let y = FLOOR - 30; y < 2300; y += 46) for (let x = -400 + (Math.round(y / 46) % 2) * 60; x < 1400; x += 120) { stroke([[x, y], [x + 60, y + 23]], '#8a5028', 3); stroke([[x + 60, y + 23], [x + 120, y]], '#c88048', 3); } } });
  ellP(560, FLOOR + 60, 420, 60, '#3a6a8a', { seed: 40501, lw: 2, shade: () => { ellP(560, FLOOR + 60, 340, 44, '#e8c04a', { seed: 40502, line: false, a: 0.6 }); ellP(560, FLOOR + 60, 260, 32, '#2a4a6a', { seed: 40503, line: false }); } });
}
function poufP() { push(980, POUF); ellP(0, 0, 110, 26, '#8a2a6a', { seed: 40510, lw: 2.2 }); rectP(-110, 0, 220, FLOOR - POUF - 20, '#7a1a5a', { seed: 40511, lw: 2.4, shade: () => { for (let i = -80; i <= 80; i += 40) dot(i, 120, 7, '#5a0a3a'); } }); ellP(0, FLOOR - POUF - 20, 110, 20, '#6a104a', { seed: 40512, lw: 2 }); pop(); }
function coffeeTable(t) { push(380, 1480); rectP(-130, 0, 260, 24, '#6a3a1a', { seed: 40520, lw: 2.2 }); [-100, 100].forEach((x, i) => rectP(x - 10, 24, 20, FLOOR - 1480 - 24, '#5a3018', { seed: 40521 + i, lw: 1.8 }));
  ellP(-60, -10, 70, 18, '#fbfaf2', { seed: 40525, lw: 1.8 }); ellP(-60, -20, 54, 24, '#f0e0a0', { seed: 40526, lw: 1.4, shade: () => { [[-80, -26], [-50, -30], [-64, -16], [-40, -20]].forEach(([x, y], i) => dot(x, y, 6, ['#e8642a', '#3a8a3a', '#fbfaf2', '#e8a03a'][i])); } });   // оливье
  [[40, -20], [70, -18], [56, -40], [90, -30]].forEach(([x, y], i) => tangerine(x, y, 16, 40530 + i));
  rectP(-8, -70, 16, 60, '#fbfaf2', { seed: 40535, lw: 1.4 }); const f = 0.85 + 0.15 * Math.sin(t * 13); piece([[0, -70], [8 * f, -84], [0, -104 * f], [-8 * f, -84]], '#ffd23a', { raw: true, lw: 1 }); glowAdd(0, -86, 90, 'rgba(255,200,120,1)', 0.6); pop(); }
function livingRoom(t, o = {}) { livingFloor(t); if (o.carrierFloor) vetCarrier(95, FLOOR - 150, 0.6); coffeeTable(t); }
function bowlFg(t) { push(-40, 1880); ellP(0, 0, 220, 70, '#3a8ae8', { seed: 40600, lw: 3 }); [[-120, -50], [-40, -70], [50, -60], [130, -40], [0, -100], [-80, -100]].forEach(([x, y], i) => tangerine(x, y, 40, 40610 + i)); pop(); }
function livingLight(t) { lightmap(AMB, () => { radial(1260, 500, 800, 'rgba(255,220,160,1)', 0.95); radial(TREEX, 1000, 700, 'rgba(255,200,150,1)', 0.8); radial(380, 1400, 500, 'rgba(255,200,120,1)', 0.5); radial(300, 700, 500, 'rgba(160,180,255,1)', 0.4); radial(400, 1300, 700, 'rgba(255,220,190,1)', 0.6); }); }

// ------------------------------------------------------------------ вставки: подарочная бумага со снежинками
function wrapBg(seed, t) {
  rectP(-100, -100, 1280, 2200, '#a8182a', { seed, line: false, step: 80, shade: () => {
    for (let y = -60; y < 2100; y += 160) for (let x = -60 + (Math.round(y / 160) % 2) * 80; x < 1180; x += 160) { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; stroke([[x - Math.cos(a) * 26, y - Math.sin(a) * 26], [x + Math.cos(a) * 26, y + Math.sin(a) * 26]], '#fbe8e8', 4, { a: 0.5 }); } }
    for (let x = -100; x < 1200; x += 260) stroke([[x, -100], [x + 400, 2100]], '#e8c04a', 10, { a: 0.35 }); } });
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 200, 540, 900, 1100); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(30,0,10,0.5)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore();
}
function catHead(x, y, s, col = '#8a7a6a', sick = 0) { push(x, y, s); piece([[-30, -6], [-26, -34], [-12, -18], [12, -18], [26, -34], [30, -6], [24, 20], [-24, 20]], sick ? '#9ccf7a' : col, { raw: true, lw: 1.6 });
  dot(-11, 0, 4, '#1c1512'); dot(11, 0, 4, '#1c1512'); if (sick) stroke([[-10, 12], [0, 8], [10, 12]], '#1c1512', 2.4); pop(); }
function surveyIns(t, c) {                                           // опрос хозяев ~2000 кошек: перед травой больными почти никто
  if (!c.fg) wrapBg(40700, t); if (c.bg) return;
  push(540, 600, 1, -0.02); card(0, 0, 880, 600, 0, 40701, '#fbfaf2'); txt('УЧЁНЫЕ СПРОСИЛИ ХОЗЯЕВ', 0, -240, 46, { font: 'Inter Black', col: '#1c1512', maxW: 820 });
  const n = Math.floor(40 * pr(t, c.survey - 0.2, c.n2000 + 0.4)); for (let i = 0; i < n; i++) catHead(-340 + (i % 10) * 76, -140 + Math.floor(i / 10) * 70, 0.9, ['#8a7a6a', '#c8a07a', '#3a3a3a', '#e8e0d8'][i % 4]);
  if (t > c.n2000 - 0.2) { push(0, 210, popK(t, c.n2000 - 0.2, 0.3)); txt('≈ 2000 КОШЕК', 0, 16, 56, { font: 'Inter Black', col: '#c8243c', maxW: 700 }); pop(); }
  pop(); tape(540, 310, 140, 0.04, 40702);
  if (t > c.before - 0.3) { push(560, 1140, popK(t, c.before - 0.3, 0.3), 0.03); card(0, 0, 760, 360, 0, 40703, '#fff3c8'); txt('ПЕРЕД ТЕМ КАК ЖЕВАТЬ ТРАВУ', 0, -130, 36, { font: 'Inter Black', col: '#1c1512', maxW: 700 });
    txt('здоровы', -230, -32, 30, { font: 'Inter Black', col: '#2a8a4a', maxW: 200 }); rectP(-110, -60, 440 * pr(t, c.before, c.before + 0.8), 44, '#3aa85a', { seed: 40704, lw: 1.6 });
    txt('больны', -230, 58, 30, { font: 'Inter Black', col: '#c8243c', maxW: 200 }); rectP(-110, 30, 40 * pr(t, c.before + 0.4, c.before + 1), 44, '#e8423a', { seed: 40705, lw: 1.6 }); txt('почти никто', 140, 64, 30, { font: 'Inter Black', col: '#c8243c', maxW: 300 }); pop(); }
  label(250, 960, 'Animals, 2021 · UC Davis', 0, '#f4e6a8', -0.05, 24);
}
function vomitIns(t, c) {                                            // тошнит часто только каждого 4-го; молодые жуют чаще, тошнит реже → инстинкт
  if (!c.fg) wrapBg(40710, t); if (c.bg) return;
  push(330, 560, 1, -0.04); card(0, 0, 540, 420, 0, 40711, '#fbfaf2'); txt('ЧАСТО ТОШНИТ', 0, -150, 40, { font: 'Inter Black', col: '#1c1512', maxW: 480 });
  for (let i = 0; i < 4; i++) catHead(-180 + i * 120, -10, 1.7, '#8a7a6a', i === 3 && t > c.fourth - 0.1 ? 1 : 0);
  if (t > c.fourth - 0.1) { push(0, 130, popK(t, c.fourth - 0.1, 0.3)); txt('1 из 4', 0, 18, 64, { font: 'Inter Black', col: '#c8243c' }); pop(); } pop(); tape(330, 350, 110, 0.06, 40712);
  if (t > c.young - 0.3) { push(740, 900, popK(t, c.young - 0.3, 0.3), 0.04); card(0, 0, 560, 460, 0, 40713, '#e8f4d8'); txt('МОЛОДЫЕ КОШКИ', 0, -170, 40, { font: 'Inter Black', col: '#1c1512', maxW: 500 });
    if (t > c.more - 0.2) { txt('жуют', -100, -40, 40, { font: 'Inter Black', col: '#2a6a3a' }); piece([[100, -30], [140, -30], [140, -80], [170, -80], [120, -130], [70, -80], [100, -80]], '#3aa85a', { raw: true, lw: 2 }); }
    if (t > c.less - 0.2) { txt('тошнит', -100, 100, 40, { font: 'Inter Black', col: '#a8242c' }); piece([[100, 40], [140, 40], [140, 90], [170, 90], [120, 140], [70, 90], [100, 90]], '#e8423a', { raw: true, lw: 2 }); }
    tape(0, -230, 100, -0.05, 40714); pop(); }
  if (t > c.inst - 0.2) { push(540, 1260, popK(t, c.inst - 0.2, 0.3), -0.03); ransom('ИНСТИНКТ, НЕ БОЛЕЗНЬ', 0, 0, 54, 40715, { reveal: 1, pop: true }); pop(); }
}
function doIns(t, c) {                                               // зачем: древняя привычка от паразитов; посади овёс; хвоя раздражает
  if (!c.fg) wrapBg(40720, t); if (c.bg) return;
  push(540, 760, 1, -0.02); card(0, 0, 880, 860, 0, 40721, '#fff3c8'); txt('ЗАЧЕМ КОШКИ ЖУЮТ ТРАВУ', 0, -360, 46, { font: 'Inter Black', col: '#1c1512', maxW: 820 });
  txt('версия учёных:', 0, -280, 30, { font: 'Inter Black', col: '#6a5a4a' });
  piece(spline([[-300, -170], [-250, -210], [-200, -170], [-150, -210], [-100, -170]], false, 6).concat(spline([[-100, -150], [-150, -190], [-200, -150], [-250, -190], [-300, -150]], false, 6)), '#e8a0a8', { raw: true, lw: 2 });
  txt('чистить кишечник', 130, -200, 36, { font: 'Inter Black', col: '#1c1512', maxW: 440 }); txt('от паразитов', 130, -150, 36, { font: 'Inter Black', col: '#a8242c', maxW: 440 });
  if (t > c.oat - 0.3) { push(0, 80, popK(t, c.oat - 0.3, 0.3)); check(-340, 0, 0.5, 1); oatPot(-180, 10, 0.8); txt('посади овёс', 140, 14, 44, { font: 'Inter Black', col: '#2a6a3a', maxW: 420 }); pop(); }
  if (t > c.pine - 0.2) { push(0, 270, popK(t, c.pine - 0.2, 0.3)); stampX(-340, 0, 0.4, 1); for (let i = 0; i < 6; i++) stroke([[-220 + i * 14, -30], [-200 + i * 14, 30]], '#1f7a3a', 6); txt('хвоя раздражает желудок', 130, 12, 34, { font: 'Inter Black', col: '#c8243c', maxW: 440 }); pop(); }
  pop(); tape(540, 340, 140, 0.04, 40722);
}
function lilyIns(t, c) {                                             // лилии смертельны для кошек, даже пыльца
  if (!c.fg) wrapBg(40730, t); if (c.bg) return;
  push(540, 780, 1, -0.02); card(0, 0, 860, 900, 0, 40731, '#fbfaf2'); txt('ЛИЛИИ', 0, -360, 80, { font: 'Inter Black', col: '#c8243c' }); txt('смертельны для кошек', 0, -290, 40, { font: 'Inter Black', col: '#1c1512', maxW: 780 });
  lilyP(-80, -40, 1.3, -0.15); lilyP(120, 0, 1.1, 0.2); if (t > c.lily + 0.4) stampX(20, 40, 1.1, pr(t, c.lily + 0.4, c.lily + 0.7));
  if (t > c.pollen - 0.2) { push(0, 330, popK(t, c.pollen - 0.2, 0.3)); txt('даже пыльца на шерсти', 0, 14, 44, { font: 'Inter Black', col: '#a8242c', maxW: 780 }); pop(); }
  pop(); tape(540, 340, 140, 0.04, 40732); label(260, 1300, 'FDA', 0, '#f4e6a8', -0.05, 30);
}
