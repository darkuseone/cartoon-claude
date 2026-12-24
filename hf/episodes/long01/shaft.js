/* Дом в разрезе: шахта, машинное отделение, соседи. Мир: ось кабины x 879, противовеса x 1135, блок (1007, −190) r 128; этаж = 420, перекрытие k — y k·420. */
const FH = 420, PUL = [1007, -190, 128];
const RCOL = ['#ffd58a', '#ff9ab0', '#a8e0b0', '#c4b0f0', '#ffb87a', '#9ad8f0', '#ffe07a', '#f0a8d8'];
function neighbor(k, side, t) {                                        // сосед в комнате: x от стены шахты, y — пол комнаты
  const x0 = side < 0 ? 330 : 1590, y = k * FH + 388, q = ((k * 2 + (side > 0 ? 1 : 0)) % 7 + 7) % 7;
  push(x0, y);
  if (q === 0) { rectP(-190, -150, 150, 110, '#5a4a7a', { lw: 3 }); rectP(-178, -138, 126, 86, (t * 4 | 0) % 2 ? '#8af0ff' : '#c0ffb0', { lw: 2 }); rectP(-180, -40, 130, 40, '#a86a3a', { lw: 3 }); blobP([[40, 0], [30, -110], [80, -150], [170, -140], [190, 0]], '#e85a6a', { lw: 3 }); ellP(104, -150, 34, 36, '#f0dcc8', { lw: 3 }); piece(spline([[66, -160], [80, -204], [130, -200], [144, -156], [104, -176]], true, 5), '#e8e4f0', { raw: true, lw: 3 }); }
  else if (q === 1) { const b = Math.abs(Math.sin(t * 6)) * 24; rectP(-190, -20, 380, 20, '#7a5a9a', { lw: 3 }); push(20, -40 - b); limb2([0, -60], [-20, -20], [-16, 30 + b], 26, 24, 20, '#3d5c8f', 1); limb2([0, -60], [24, -20], [22, 30 + b], 26, 24, 20, '#3d5c8f', 2); blobP([[-40, -50], [-34, -130], [34, -130], [40, -50]], '#3ac8a0', { lw: 3 }); stroke([[-34, -120], [-80, -160 - b]], '#f0dcc8', 18); stroke([[34, -120], [80, -160 - b]], '#f0dcc8', 18); ellP(0, -162, 32, 34, '#f0dcc8', { lw: 3 }); pop(); rectP(-180, -90, 60, 70, '#3a3a4a', { lw: 3 }); ellP(-150, -56, 20, 20, '#ff6a4a', { lw: 3 }); }
  else if (q === 2) { rectP(-200, -90, 260, 90, '#4a8ae0', { lw: 3 }); rectP(-200, -140, 50, 140, '#3a70c0', { lw: 3 }); push(-60, -120, 0.26); tomHead({ t, ...ET.bliss }); pop(); rectP(110, -230, 90, 230, '#a8683a', { lw: 3 }); for (let i = 0; i < 3; i++) rectP(118, -220 + i * 74, 74, 60, ['#ff7a5a', '#5ac8a0', '#ffd23a'][i], { lw: 2 }); }
  else if (q === 3) { rectP(-190, -120, 380, 20, '#c88a4a', { lw: 3 }); [-160, 150].forEach(x => rectP(x, -100, 18, 100, '#a86a30', { lw: 3 })); ellP(-60, -140, 60, 16, '#ffffff', { lw: 3 }); piece(spline([[-100, -146], [-60, -190], [-20, -146]], true, 5), '#ffb04a', { raw: true, lw: 3 }); ellP(100, -176, 32, 34, '#f0dcc8', { lw: 3 }); blobP([[60, -100], [66, -146], [136, -146], [142, -100]], '#6a5ac8', { lw: 3 }); }
  else if (q === 4) { rectP(-80, -170, 160, 170, '#e8f0f8', { lw: 3 }); ellP(0, -84, 54, 54, '#4a5a70', { lw: 3 }); push(0, -84, 1, t * 7); ellP(14, 10, 30, 20, '#ff7a9a', { line: false }); ellP(-16, -10, 24, 16, '#ffd23a', { line: false }); pop(); dot(-50, -150, 7, '#ff4a3a'); }
  else if (q === 5) { rectP(-200, -60, 330, 60, '#8a5ac0', { lw: 3 }); rectP(-200, -80, 330, 34, '#ffffff', { lw: 3 }); ellP(-150, -96, 32, 28, '#f0dcc8', { lw: 3 }); TX('Z', -100, -150 - 20 * (t % 1), 40, '#ffffff', 60, { stroke: 8 }); TX('z', -64, -190 - 20 * (t % 1), 30, '#ffffff', 60, { stroke: 8 }); }
  else { rectP(-170, -200, 130, 200, '#7a4a2a', { lw: 3 }); for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) rectP(-162 + i * 23, -190 + j * 64, 19, 50, RCOL[(i * 3 + j) % 8], { lw: 1.6 }); ellP(90, -40, 70, 40, '#4a9a3a', { lw: 3 }); blobP([[30, -60], [60, -190], [90, -80], [130, -200], [150, -60]], '#5ac84a', { lw: 3 }); rectP(50, -40, 80, 40, '#d8743a', { lw: 3 }); }
  pop();
}
function houseSec(t, k0 = -1, k1 = 6) {
  for (let k = k0; k < k1; k++) { const y = k * FH;
    if (k >= 0) [-1, 1].forEach(s => { const x = s < 0 ? -340 : 1280, c = RCOL[((k * 3 + (s > 0 ? 1 : 0)) % 8 + 8) % 8]; rectP(x, y, 980, FH, c, { seed: 6300 + k * 2 + s, lw: 3, step: 60, shade: () => { for (let i = 0; i < 17; i++) stroke([[x + i * 60, y], [x + i * 60, y + FH]], mix(c, '#ffffff', 0.35), i % 2 ? 5 : 12, { a: 0.6 }); } }); rectP(s < 0 ? 40 : 1760, y + 70, 130, 170, '#8ac8f0', { seed: 6330 + k, lw: 3 }); stroke([[s < 0 ? 105 : 1825, y + 70], [s < 0 ? 105 : 1825, y + 240]], '#ffffff', 8); neighbor(k, s, t);
      rectP(x, y + 388, 980, 32, '#8a8078', { seed: 6340 + k, lw: 3 }); }); }
}
function shaftTube(t, y0 = -30, y1 = 2560) {
  rectP(700, y0, 520, y1 - y0, '#2c3262', { seed: 6350, line: false, step: 80, shade: () => { for (let y = Math.ceil(y0 / 105) * 105; y < y1; y += 105) stroke([[700, y], [1220, y]], '#3a4280', 4); } });
  brick(640, y0, 60, y1 - y0, '#c8684e', 6351); brick(1220, y0, 60, y1 - y0, '#c8684e', 6352);
  [712, 1036, 1076, 1194].forEach((x, i) => { rectP(x - 7, y0, 14, y1 - y0, '#aab8c8', { seed: 6353 + i, lw: 2.4, step: 80 }); for (let y = Math.ceil(y0 / 210) * 210; y < y1; y += 210) rectP(x - 14, y, 28, 14, '#7a8898', { lw: 2 }); });
}
function machineRoom(t, spin, o = {}) {
  rectP(640, -430, 640, 400, '#7a6ab8', { seed: 6360, lw: 4, shade: () => { for (let i = 0; i < 12; i++) stroke([[640 + i * 60, -430], [640 + i * 60, -30]], '#8a7ac8', 8, { a: 0.7 }); } }); piece([[600, -430], [1320, -430], [1230, -520], [690, -520]], '#c84a3a', { lw: 4 }); rectP(600, -34, 720, 34, '#8a8078', { seed: 6361, lw: 3.4 });
  rectP(690, -270, 170, 150, '#ff9a3a', { seed: 6362, lw: 4, shade: () => { for (let i = 0; i < 6; i++) stroke([[704 + i * 28, -262], [704 + i * 28, -128]], '#c8641a', 7); } }); TX('МОТОР', 775, -290, 30, '#ffffff', 170, { stroke: 7 }); rectP(690, -120, 170, 86, '#5a5080', { lw: 3 }); rectP(858, -206, 60, 30, '#c8d0dc', { lw: 3 });
  const [x, y, r] = PUL; rectP(x - 40, y, 80, 156, '#5a5080', { seed: 6363, lw: 3.4 });
  push(x, y, 1, spin); ellP(0, 0, r, r, '#dfe6ee', { seed: 6364, lw: 4 }); ellP(0, 0, r * 0.8, r * 0.8, '#aab8c8', { seed: 6365, lw: 3 }); for (let i = 0; i < 5; i++) { push(0, 0, 1, i * 1.2566); ellP(0, -r * 0.48, 22, 22, '#6a7890', { lw: 3 }); pop(); } ellP(0, 0, 26, 26, '#ff5a4a', { lw: 3 }); pop();
}
function ropesS(yc, yw, spin, n = 3) { const [x, y, r] = PUL; for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * 9; [['#1c1512', 9], ['#d8c8a0', 5]].forEach(([c, w]) => { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x - r + d, yc); ctx.lineTo(x - r + d, y); ctx.arc(x, y, r - d, Math.PI, 0); ctx.lineTo(x + r - d, yw); ctx.stroke(); ctx.restore(); }); } }
/* кабина в разрезе: (x — ось, y — потолок), ширина 300, высота 330. o.nik / o.tom — параметры куклам, null — без них */
function miniCab(x, y, t, o = {}) {
  push(x, y, o.s ?? 1, o.rot ?? 0);
  rectP(-150, 0, 300, 330, '#3fb5aa', { seed: 6370, lw: 4, shade: () => { rectP(-150, 190, 300, 150, '#e58f4c', { line: false }); for (let i = 0; i < 6; i++) stroke([[-130 + i * 52, 0], [-130 + i * 52, 330]], '#2b8f86', 3, { a: 0.6 }); rectP(-110, 60, 90, 260, '#c4d0dc', { lw: 2.6 }); rectP(-16, 60, 60, 260, '#b4c2d0', { lw: 2.6 }); glowAdd(0, 10, 260, 'rgba(255,244,190,0.6)', 0.6); } });
  if (o.nik !== null) { const N = { x: -48 + (o.nx ?? 0), y: 172 + (o.ny ?? 0), s: 0.3 }; if (!o.noGear) gearBack(N); nikita({ ...N, t, legs: 'stand', ...(o.noGear ? {} : { hat: helmet }), ...EN.worried, arms: REST, ...o.nik }); if (!o.noGear) gearTop(N); }
  if (o.tom !== null) { rectP(52, 262, 76, 62, '#ff7a9a', { lw: 3 }); tom({ x: 92, y: 180, s: 0.215, t, flip: true, ...ET.deadpan, ...o.tom }); }
  if (o.inner) o.inner();
  rectP(-162, -22, 324, 28, '#ffd23a', { seed: 6371, lw: 3.6 }); rectP(-162, 324, 324, 30, '#ffd23a', { seed: 6372, lw: 3.6 }); [-150, 150].forEach(q => rectP(q - 9, 0, 18, 330, '#e0a82a', { lw: 3 })); rectP(-34, -50, 68, 30, '#6a7890', { lw: 3 });
  [[-167, -10], [167, -10], [-167, 330], [167, 330]].forEach(([a, b]) => ellP(a, b, 13, 13, '#6a7890', { lw: 2.6 })); pop(); }
function cweight(x, y) { push(x, y); rectP(-50, 0, 100, 250, '#6a7890', { seed: 6380, lw: 4 }); for (let i = 0; i < 6; i++) rectP(-42, 10 + i * 39, 84, 34, i % 2 ? '#e8584a' : '#ff7a5a', { seed: 6381 + i, lw: 2.8 }); rectP(-16, -26, 32, 28, '#6a7890', { lw: 3 }); pop(); }
function skyW(t, col = '#7ac8f0') { rectP(-900, -1400, 3800, 5200, col, { seed: 6390, line: false, step: 200 }); for (let i = 0; i < 9; i++) { const x = ((i * 460 + t * 14) % 4200) - 1100, y = -900 + (i * 337) % 1500; blobP([[x - 130, y + 30], [x - 90, y - 30], [x - 20, y - 56], [x + 60, y - 40], [x + 140, y], [x + 120, y + 36]], '#ffffff', { lw: 3, line: false, a: 0.9 }); } }
/* весь разрез. p: {cab, cw, spin, cabO, k0, k1, over} */
function houseShot(t, p) {
  plane(0, 2.2, () => skyW(t)); plane(1, 1.0, () => { houseSec(t, p.k0 ?? 0, p.k1 ?? 6); shaftTube(t, -30, (p.k1 ?? 6) * FH); if ((p.k0 ?? 0) < 1) machineRoom(t, p.spin ?? 0); ropesS(p.cab - 40, p.cw - 20, p.spin ?? 0); cweight(1135, p.cw); miniCab(879, p.cab, t, p.cabO || {}); if (p.over) p.over(); });
}
/* ---- сцена на крыше кабины: тросы-арфа */
const ROPX = [700, 804, 908, 1012, 1116, 1220]; let SNAP = 1e9, PLUCK = [];
function roofWall(t) { rectP(-300, -300, 2520, 1500, '#3a4080', { seed: 6400, line: false, step: 90, shade: () => { for (let i = 0; i < 12; i++) stroke([[-300, -260 + i * 120], [2220, -260 + i * 120]], '#4a529a', 5); for (let i = 0; i < 22; i++) stroke([[-300 + i * 120 + (i % 2) * 60, -300], [-300 + i * 120 + (i % 2) * 60, 1200]], '#343a74', 3, { a: 0.6 }); } });
  [120, 1780].forEach((x, i) => { rectP(x, -300, 46, 1500, '#aab8c8', { seed: 6401 + i, lw: 3.4 }); for (let y = -200; y < 1100; y += 240) rectP(x - 16, y, 78, 26, '#7a8898', { lw: 3 }); });
  rectP(1380, 40, 270, 190, '#ffe07a', { seed: 6404, lw: 4 }); rectP(1400, 60, 230, 160, '#ff9a5a', { seed: 6405, lw: 3 }); TX('13', 1515, 140, 90, '#ffffff', 200, { stroke: 12, sc: '#a83a1a' }); rectP(1350, 228, 330, 24, '#c9c4b8', { lw: 3 });
  rectP(240, 330, 120, 30, '#f2c230', { lw: 3 }); push(300, 300, 1, 0.1 * Math.sin(t * 1.4)); stroke([[0, -340], [0, 0]], '#1c1512', 7); ellP(0, 30, 34, 42, '#fff6b0', { lw: 3 }); rectP(-22, -14, 44, 26, '#5a6470', { lw: 3 }); glowAdd(0, 30, 380, 'rgba(255,230,140,0.7)', 0.8); pop(); }
function harpRopes(t) { ROPX.forEach((x, i) => { let A = 0; for (const [t0, k] of PLUCK) if (k === i && t > t0) A += 26 * Math.exp(-4 * (t - t0)) * Math.sin((t - t0) * 60); const sn = i === 3 && t > SNAP;
    const P = []; const y0 = sn ? 770 - 60 : -320, y1 = 800; if (sn) { const u = t - SNAP, w = Math.exp(-1.5 * u) * 60; const Q = [[x, 800], [x + 14 + w * Math.sin(u * 14), 740], [x - 30 + w * Math.sin(u * 16 + 1), 700], [x + 50 + w * Math.cos(u * 12), 690]]; rope(Q); const v = eo(u / 0.5); rope([[x, -320], [x + 20 * Math.sin(u * 9) * (1 - v * 0.6), -60 - 60 * v], [x + 70 * Math.sin(u * 7) * Math.exp(-u), 120 - 170 * v]]); }
    else { for (let k = 0; k <= 12; k++) { const y = lerp(y0, y1, k / 12); P.push([x + A * Math.sin(k / 12 * Math.PI), y]); } rope(P); } ellP(x, 802, 22, 16, '#6a7890', { lw: 3 }); rectP(x - 13, 744, 26, 58, sn ? '#5a6470' : '#8a98ac', { lw: 3 }); }); }
function rope(P) { const Q = P.length > 2 ? spline(P, false, 6) : P; stroke(Q, '#1c1512', 21); stroke(Q, '#e0cc96', 14); for (let i = 1; i < Q.length; i += 1) { const a = Q[i - 1], b = Q[i]; stroke([[lerp(a[0], b[0], 0.3) - 5, lerp(a[1], b[1], 0.3) - 4], [lerp(a[0], b[0], 0.3) + 5, lerp(a[1], b[1], 0.3) + 4]], '#a8905a', 3); } }
function roofFloor(t) { rectP(-300, 800, 2520, 60, '#ffd23a', { seed: 6410, lw: 4 }); rectP(-300, 856, 2520, 400, '#e0a82a', { seed: 6411, lw: 3 }); for (let i = 0; i < 16; i++) bolt(-200 + i * 150, 830, 13, '#fff0b0'); rectP(600, 776, 730, 28, '#7a8898', { seed: 6412, lw: 3.6 }); rectP(1500, 716, 190, 86, '#4a9ad8', { lw: 3.6 }); TX('ФАЗА', 1595, 744, 28, '#ffffff', 170); TX('НЕ ЛИЗАТЬ', 1595, 776, 23, '#ffe04a', 176); }
