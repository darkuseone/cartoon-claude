/* Банкомат: (1) фасад с улицы — frontS; (2) разрез сбоку — cutMid: слева улица и Никита, справа железный корпус с Томом внутри, снизу сейф с кассетами.
   Пол — y 935. Стенки корпуса видны в каждом кадре разреза: место читается сразу. */
const FL = 935, AX0 = 700, AX1 = 1846, AY0 = 62, SAFE = 640, FRX = { cash: [890, 484], card: [1172, 262], rec: [1172, 372], key: [880, 640] };
let SCR = t => ['ВСТАВЬТЕ', 'КАРТУ'], REC = t => 0, RECT = 'ПОМОГИТЕ.', CASH = t => 0, CASHN = 5, FLAT = t => 0, CARDO = t => 0, SKIM = t => 0, INK = 1e9, BAB = t => ({}), RUN = t => 0;
const SKN = { skin: NC.skin, skinD: NC.skinD };
function inkNik(t) { const on = t > INK; NC.skin = on ? '#5a86f0' : SKN.skin; NC.skinD = on ? '#2f55b8' : SKN.skinD; }
const splat = P => { if (NC.skin === SKN.skin) return; push(P.x, P.y, P.s); [[-50, 150, 34], [40, 210, 44], [-20, 270, 26], [66, 130, 20], [-74, 230, 16], [10, 140, 14]].forEach(([x, y, r], i) => blobP([0, 1, 2, 3, 4, 5, 6].map(k => { const a = k * 0.9, q = r * (0.7 + 0.5 * rng(i * 9 + k)()); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), '#3a62e0', { line: false })); pop(); };
/* ---- улица вечером */
function city(t) {
  rectP(-600, -500, 3200, 1100, '#6a4ab8', { seed: 1, line: false, step: 200 }); rectP(-600, 120, 3200, 330, '#c85a9a', { seed: 2, line: false, step: 200, a: 0.9 }); rectP(-600, 380, 3200, 600, '#ff9a5a', { seed: 3, line: false, step: 200 });
  ellP(330, 150, 74, 74, '#fff0c0', { seed: 4, lw: 3 }); dot(306, 132, 13, '#f0d890'); dot(350, 176, 17, '#f0d890'); glowAdd(330, 150, 260, 'rgba(255,240,190,0.5)', 0.7);
  for (let i = 0; i < 26; i++) { const r = rng(40 + i), x = -400 + r() * 2700, y = -300 + r() * 420; dot(x, y, 3 + 2 * Math.sin(t * 2 + i), '#ffffff', 0.7); }
  [[-420, 300, 330, '#4a3a8a'], [-60, 210, 250, '#5a3a8a'], [220, 330, 300, '#43387e'], [540, 240, 260, '#5a3f92'], [820, 180, 380, '#4a3a8a'], [1230, 280, 300, '#5a3a8a'], [1560, 200, 360, '#43387e'], [1950, 300, 300, '#5a3f92']].forEach(([x, y, w, c], i) => { rectP(x, y, w, 900, c, { seed: 10 + i, lw: 3 }); for (let a = 0; a < Math.floor(w / 62); a++) for (let b = 0; b < 8; b++) { const on = rng(i * 90 + a * 9 + b)() < 0.55; rectP(x + 20 + a * 60, y + 28 + b * 74, 34, 44, on ? '#ffd86a' : '#33296a', { lw: 2, seed: 30 + a + b }); } });
}
function curb(t) {
  rectP(-600, 850, 3200, 90, '#8a78b0', { seed: 50, lw: 3 }); rectP(-600, FL, 3200, 500, '#5c5478', { seed: 51, lw: 4, step: 90, shade: () => { for (let i = 0; i < 26; i++) stroke([[-560 + i * 130, FL], [-640 + i * 138, 1300]], '#46405e', 5); [1010, 1100].forEach(y => stroke([[-600, y], [2600, y]], '#46405e', 5)); } });
}
function lampost(x, t) { rectP(x - 9, 210, 18, 725, '#2f2a4a', { seed: 60, lw: 3 }); piece([[x - 40, 210], [x + 40, 210], [x + 24, 130], [x - 24, 130]], '#ffe89a', { lw: 3.4 }); rectP(x - 46, 206, 92, 14, '#2f2a4a', { lw: 3 }); glowAdd(x, 190, 330, 'rgba(255,225,130,0.55)', 0.75 + 0.05 * Math.sin(t * 13)); }
function atmSign(x, y, s, t) { push(x, y, s); rectP(-210, -52, 420, 104, '#1c2a6a', { seed: 70, lw: 5 }); rectP(-198, -40, 396, 80, '#ffd23a', { seed: 71, lw: 3 }); TX('БАНКОМАТ 24', 0, 4, 54, '#c8242c', 372); pop(); glowAdd(x, y, 320 * s, 'rgba(255,220,90,0.35)', 0.7 + 0.1 * Math.sin(t * 9)); }
function binP(x) { piece([[x - 44, 800], [x + 44, 800], [x + 34, FL], [x - 34, FL]], '#3a8a6a', { seed: 75, lw: 3.4 }); rectP(x - 50, 790, 100, 18, '#2f6f55', { lw: 3 }); }
/* ---- клавиатура: metal|plastic, heat 0..1 */
function keypad(x, y, s, o = {}) { push(x, y, s); rectP(-140, -118, 280, 236, o.metal === false ? '#3a4052' : '#aeb8c8', { seed: 80, lw: 4 }); const K = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']; K.forEach((k, i) => { const kx = -92 + (i % 4 === 3 ? 0 : 0) + (i % 3) * 92, ky = -84 + Math.floor(i / 3) * 56, d = o.press === k; rectP(kx - 36, ky - 21 + (d ? 4 : 0), 72, 43, d ? '#ffe04a' : o.metal === false ? '#f4f0e4' : '#e8eef6', { seed: 81 + i, lw: 3 }); if (o.heat && o.heat[k]) { radial(kx, ky, 46, `rgba(255,${200 - 170 * o.heat[k]},20,0.95)`, 0.9); } TX(k, kx, ky + 2 + (d ? 4 : 0), 32, '#1c1512'); }); pop(); }
/* ---- фасад */
function facade(t) { rectP(-400, -300, 2720, 1160, '#2fa39a', { seed: 90, line: false, step: 120, shade: () => { for (let j = 0; j < 19; j++) for (let i = 0; i < 20; i++) rectP(-390 + i * 140 + (j % 2) * 70, -290 + j * 62, 132, 55, (i * 7 + j * 3) % 5 ? '#38b0a6' : '#4cc2b6', { line: false, seed: 91 + i + j }); } }); rectP(-400, 820, 2720, 120, '#236f78', { seed: 92, lw: 4 });
  rectP(60, 150, 330, 470, '#ffe9b0', { seed: 93, lw: 5 }); rectP(84, 174, 282, 422, '#ff8a5a', { seed: 94, lw: 3 }); stroke([[225, 174], [225, 596]], '#ffe9b0', 12); stroke([[84, 390], [366, 390]], '#ffe9b0', 12); blobP([[120, 596], [130, 540], [170, 520], [206, 548], [210, 596]], '#4aa84a', { lw: 3 }); rectP(120, 560, 90, 40, '#c8643a', { lw: 3 }); push(290, 330, 0.0001); pop();
  push(1560, 300, 1, 0.03); card(0, 0, 290, 220, 0, 95, '#fff6dc'); TX('КРЕДИТ', 0, -56, 56, '#c8242c'); TX('за 5 минут', 0, -6, 34); TX('на 40 лет', 0, 46, 40, '#1c1512'); pop(); tape(1560, 192, 100, 0.05, 96);
  push(1570, 560, 1, -0.05); card(0, 0, 230, 150, 0, 97, '#d8ecff'); TX('ПРОПАЛ КОТ', 0, -36, 31, '#1c1512', 210); TX('толстый', 0, 4, 28, '#3a4668'); TX('не искать', 0, 42, 28, '#c8242c'); pop();
}
function atmFront(t) { const X = 640, w = 640; rectP(X - 26, 96, w + 52, 846, '#1c2a6a', { seed: 100, lw: 5 }); rectP(X, 130, w, 806, '#3f7af0', { seed: 101, lw: 5, shade: () => { piece([[X, 760], [X + w, 700], [X + w, 940], [X, 940]], '#ffd23a', { line: false }); stroke([[X + 20, 700], [X + 300, 140]], '#6a9aff', 60, { a: 0.35 }); } });
  rectP(716, 176, 352, 254, '#141c3a', { seed: 102, lw: 5 }); rectP(732, 192, 320, 222, '#7af0d0', { seed: 103, lw: 3 }); const L = SCR(t); L.forEach((s, i) => TX(s, 892, 303 + (i - (L.length - 1) / 2) * 62, s.length < 3 ? 170 : 52, '#0e3a4a', 296)); glowAdd(892, 303, 300, 'rgba(120,255,220,0.35)', 0.6);
  // карта, чек
  const c = CARDO(t); rectP(1104, 232, 136, 62, '#1c2a6a', { seed: 104, lw: 4 }); stroke([[1122, 263], [1222, 263]], '#0a0e20', 13); dot(1172, 218, 9, (t * 2 % 1) < 0.5 ? '#4aff6a' : '#1a6a2a'); if (c > 0.01) { ctx.save(); ctx.beginPath(); ctx.rect(1080, 263, 200, 200); ctx.clip(); rectP(1130, 263 - 100 + 90 * c, 84, 110, '#e8344a', { seed: 105, lw: 3.4 }); rectP(1130, 263 - 70 + 90 * c, 84, 16, '#1c1512', { line: false }); ctx.restore(); }
  if (SKIM(t) > 0) { const k = SKIM(t); push(1172, 262 + (1 - k) * 240, 1, (1 - k) * 0.7); rectP(-80, -44, 160, 88, '#6a7690', { seed: 106, lw: 5 }); stroke([[-52, 0], [52, 0]], '#0a0e20', 13); pop(); }
  rectP(1104, 344, 136, 56, '#1c2a6a', { seed: 107, lw: 4 }); stroke([[1120, 372], [1224, 372]], '#0a0e20', 12); const r = REC(t); if (r > 0.01) recP(1172, 372, r);
  // деньги
  rectP(724, 456, 336, 56, '#1c2a6a', { seed: 108, lw: 4 }); stroke([[744, 484], [1040, 484]], '#0a0e20', 20); const m = CASH(t); if (m > 0.01) { ctx.save(); ctx.beginPath(); ctx.rect(700, 482, 400, 300); ctx.clip(); for (let i = 0; i < CASHN; i++) bill(892 + (i - 2) * 9, 482 - 60 + 104 * m + i * 3, 1.15, (i - 2) * 0.02); ctx.restore(); }
  piece([[700, 540], [1080, 540], [1110, 740], [670, 740]], '#8ea4d8', { seed: 109, lw: 5 }); keypad(880, 640, 0.76, { press: PRESS(t) });
  rectP(1150, 640, 96, 96, '#fffbe8', { seed: 110, lw: 3 }); push(1198, 690, 0.27); tomHead({ t: 0, ...ET.stare }); pop(); TX('БАНК «НАДЁЖНЫЙ»', 960, 850, 50, '#1c2a6a', 560);
  if (FLAT(t) > 0.01) flatTom(t, FLAT(t));
}
let PRESS = t => null;
/* чек: длина по мере печати */
function recP(x, y, k, s = 1) { const h = 210 * k; ctx.save(); ctx.beginPath(); ctx.rect(x - 200 * s, y, 400 * s, 900); ctx.clip(); push(x, y, s); const y0 = h - 210; const P = [[-52, y0], [52, y0]]; for (let i = 0; i <= 8; i++) P.push([52 - i * 13, y0 + 210 - (i % 2) * 9]); piece(P, '#fffdf4', { raw: true, lw: 3 }); TX('ПОМОГИТЕ.', 0, y0 + 146, 18, '#1c1512', 96); TX('Я ВНУТРИ', 0, y0 + 178, 18, '#c8242c', 96); for (let i = 0; i < 4; i++) stroke([[-36, y0 + 24 + i * 24], [36 - (i % 2) * 20, y0 + 24 + i * 24]], '#a8a498', 4); pop(); ctx.restore(); }
/* Том вылезает из щели для денег: плоский, как блин */
function flatTom(t, k) { const w = Math.sin(t * 5) * 4; ctx.save(); ctx.beginPath(); ctx.rect(560, 486, 700, 600); ctx.clip(); push(892, 486 - 270 + 270 * k); const tk = talk('tom', t);
  piece(spline([[-128, -60], [128, -60], [140 + w, 90], [168, 150], [150, 190], [-150, 190], [-168, 150], [-140 - w, 90]], true, 6), TC.fur, { raw: true, lw: 4.5, shade: () => { for (let i = 0; i < 4; i++) { stroke([[-150, -30 + i * 44], [-84, -26 + i * 44]], TC.stripe, 11); stroke([[150, -30 + i * 44], [84, -26 + i * 44]], TC.stripe, 11); } } });
  push(0, 172, 0.98, 0, 1, 0.62); tomHead({ t, turn: 0, ...(k > 0.9 ? ET.stare : ET.furious), ...FLATO(t), m: tk.m }); pop(); [-1, 1].forEach(q => { ellP(q * 176, 110 + w * q, 48, 24, TC.light, { lw: 4 }); [-14, 0, 14].forEach(d => stroke([[q * 176 + d, 114 + w * q], [q * 176 + d, 128 + w * q]], TC.line, 3)); }); pop(); ctx.restore(); }
let FLATO = t => ({});
/* фасад целиком: o.nik (эмоция+руки), o.nx, o.over; бабка — BAB(t) */
const nikF = (t, o) => { const P = { x: o.nx ?? 470, y: 454 + (o.ny ?? 0), s: 0.95 }, tk = talk('nikita', t), br = breathe(t, 2, 0.8); layer(() => { if (o.nik.side) nikitaSide({ ...P, t, gait: 'stand', ...o.nik, m: tk.m, bob: tk.bob }); else { nikita({ ...P, t, legs: 'stand', arms: REST, ...o.nik, m: tk.m, bob: tk.bob + br.bob, tilt: (o.nik.tilt ?? 0) + br.tilt }); splat(P); const A = o.nik.arms || REST; if (o.nik.l) o.nik.l(...nikHand(P, A.l)); if (o.nik.r) o.nik.r(...nikHand(P, A.r)); } }, STSH); };
function frontS(t, o = {}) { plane(1, 1.0, () => { facade(t); curb(t); atmFront(t); atmSign(960, 66, 1.25, t); lampost(1830, t); if (o.babka !== false) { const b = BAB(t); layer(() => babka(b.x ?? 1530, FL + 20, b.s ?? 1.05, t, b), STSH); } if (o.nik) nikF(t, o); if (o.over) o.over(t); }); }
/* ---- разрез */
const steel = (x, y, w, h, sd) => rectP(x, y, w, h, '#8a98b4', { seed: sd, lw: 4, step: 60, shade: () => { for (let i = -2; i < (w + h) / 30; i++) stroke([[x + i * 30 - 40, y + h + 10], [x + i * 30 + h, y - 10]], '#6a7894', 6, { a: 0.8 }); } });
const CASSX = [1080, 1262, 1444, 1626], CASSC = ['#ff8a5a', '#ffd23a', '#5ac8f0', '#8ed08a'], CASSN = [10, 20, 50, 100];
function cutMid(t) {
  curb(t); lampost(60, t); binP(205);
  rectP(1880, -300, 800, 1240, '#d8704a', { seed: 120, lw: 4, shade: () => { for (let j = 0; j < 22; j++) for (let i = 0; i < 5; i++) rectP(1884 + i * 90 - (j % 2) * 45, -296 + j * 56, 84, 50, '#e8845a', { line: false }); } }); rectP(AX0 - 10, -300, AX1 - AX0 + 60, 340, '#2fa39a', { seed: 121, lw: 4, shade: () => { for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) rectP(AX0 + i * 140 - (j % 2) * 70, -290 + j * 58, 132, 52, '#38b0a6', { line: false }); } });
  // нутро
  rectP(AX0, AY0, AX1 - AX0, FL - AY0, '#2f4a8a', { seed: 122, lw: 5, step: 90, shade: () => { for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) dot(AX0 + 90 + i * 130 + (j % 2) * 65, 130 + j * 116, 6, '#4666b0'); } });
  // провода и платы
  [['#ff6a5a', 0], ['#ffd23a', 14], ['#5ae0c0', 28]].forEach(([c, d], i) => { stroke(spline([[900, 150 + d], [1080, 120 + d], [1200, 180 + d], [1420, 130 + d], [1700, 150 + d], [1790, 330 + d], [1800, 590]], false, 8), '#141c3a', 12); stroke(spline([[900, 150 + d], [1080, 120 + d], [1200, 180 + d], [1420, 130 + d], [1700, 150 + d], [1790, 330 + d], [1800, 590]], false, 8), c, 7); });
  rectP(1676, 220, 120, 190, '#2a9a5a', { seed: 124, lw: 4 }); for (let i = 0; i < 5; i++) { rectP(1692, 238 + i * 34, 34 + (i % 3) * 14, 18, '#1c2a3a', { lw: 2 }); dot(1776, 246 + i * 34, 6, (t * (1 + i * 0.4) % 1) < 0.5 ? '#ff5a4a' : '#7a2a2a'); }
  // гирлянда и уют Тома
  const G = spline([[1010, 100], [1150, 178], [1310, 118], [1470, 184], [1640, 104]], false, 8); stroke(G, '#141c3a', 5); for (let i = 0; i < 9; i++) { const [x, y] = G[Math.min(G.length - 1, 2 + i * 4)], c = ['#ffd23a', '#ff6a8a', '#6af0ff'][i % 3], on = Math.floor(t * 2 + i) % 3; ellP(x, y + 13, 10, 14, c, { lw: 2.6 }); if (on) glowAdd(x, y + 13, 60, hexA(c, 0.8), 0.7); }
  push(1150, 300, 1, -0.04); card(0, 0, 190, 200, 0, 126, '#fff6dc'); TX('ПРАВИЛА', 0, -72, 28, '#c8242c'); ['1. Я главный', '2. Не будить', '3. Рыба'].forEach((s, i) => TX(s, 0, -26 + i * 40, 25, '#1c1512', 172)); pop(); tape(1150, 200, 80, 0.06, 127);
  push(1590, 268, 1, 0.05); rectP(-62, -78, 124, 156, '#c8843a', { seed: 128, lw: 4 }); rectP(-48, -64, 96, 128, '#bfe6ff', { lw: 3 }); push(0, 6, 0.24); tomHead({ t: 0, ...ET.smug }); pop(); TX('Я', 0, 52, 22); pop();
  // узлы слева: экран, картоприёмник, принтер, выдача
  rectP(AX0 + 34, 130, 150, 230, '#c8d2e4', { seed: 130, lw: 4 }); TX('ЭКРАН', AX0 + 109, 245, 34, '#1c2a6a', 130, { rot: -1.5708 });
  rectP(AX0 + 34, 386, 170, 62, '#e8344a', { seed: 131, lw: 4 }); TX('КАРТА', AX0 + 118, 418, 34, '#ffffff', 140);
  rectP(AX0 + 34, 466, 170, 80, '#c8d2e4', { seed: 132, lw: 4 }); ellP(AX0 + 160, 506, 34, 34, '#fffdf4', { lw: 3.4 }); dot(AX0 + 160, 506, 8, '#1c1512'); TX('ЧЕК', AX0 + 82, 508, 32, '#1c2a6a');
  rectP(AX0 + 34, 566, 330, 54, '#ffb03a', { seed: 133, lw: 4 }); for (let i = 0; i < 5; i++) { push(AX0 + 66 + i * 66, 593, 1, t * 2 + (RUN(t) ? t * 7 : 0)); ellP(0, 0, 19, 19, '#3a4a6a', { lw: 3 }); stroke([[-14, 0], [14, 0]], '#c8d2e4', 5); pop(); }
  // сейф
  rectP(AX0 + 30, SAFE, AX1 - AX0 - 60, FL - SAFE, '#4a5470', { seed: 135, lw: 5, shade: () => { for (let i = 0; i < 20; i++) dot(AX0 + 60 + i * 58, FL - 14, 6, '#2f3850'); } }); rectP(AX0 + 30, SAFE, AX1 - AX0 - 60, 30, '#8a98b4', { seed: 136, lw: 4 });
  rectP(780, 706, 220, 206, '#a83a4a', { seed: 137, lw: 4 }); TX('БРАК', 890, 752, 50, '#ffffff'); for (let i = 0; i < 4; i++) bill(852 + i * 26, 858 - (i % 2) * 20, 0.62, -0.5 + i * 0.4);
  CASSX.forEach((x, i) => { rectP(x - 80, 700, 160, 212, CASSC[i], { seed: 140 + i, lw: 4 }); rectP(x - 62, 760, 124, 130, '#fffdf4', { lw: 3 }); for (let k = 0; k < 7; k++) rectP(x - 54, 772 + k * 16, 108, 13, k % 2 ? '#8ed08a' : '#a8e0a0', { lw: 2 }); push(x, 730); TX(`$${CASSN[i]}`, 0, 2, 46, '#1c1512'); pop(); });
  // коврик и миска; из-под миски торчит уголок красной карты
  rectP(1290, SAFE - 14, 330, 18, '#ff6a8a', { seed: 145, lw: 3.4 }); for (let i = 0; i < 12; i++) stroke([[1296 + i * 28, SAFE + 2], [1294 + i * 28, SAFE + 15]], '#ff6a8a', 5);
  if (CLUE(t)) { push(1180, SAFE - 26, 0.42, 0.24); rectP(-110, -72, 220, 144, '#e8344a', { seed: 146, lw: 7 }); rectP(-110, -46, 220, 28, '#1c1512', { line: false }); rectP(38, 0, 44, 34, '#ffd23a', { lw: 5 }); pop(); } blobP([[1080, SAFE - 34], [1186, SAFE - 34], [1172, SAFE], [1094, SAFE]], '#5ac8f0', { seed: 147, lw: 3.4 }); ellP(1133, SAFE - 36, 54, 12, '#c8743a', { lw: 3 }); TX('КОТ', 1133, SAFE - 15, 21, '#ffffff');
  // стенки корпуса (разрез) — границы места
  steel(AX0, AY0 - 34, AX1 - AX0, 38, 150); steel(AX0, AY0 - 20, 36, FL - AY0 + 20, 151); steel(AX1 - 36, AY0 - 20, 36, FL - AY0 + 20, 152); steel(AX0, FL - 18, AX1 - AX0, 24, 153);
  ellP(AX1 - 18, 596, 24, 30, '#141c3a', { lw: 4 }); stroke(spline([[1800, 590], [1846, 600], [1890, 640], [1930, 930]], false, 6), '#141c3a', 16);
  // снаружи слева: щели и полка с кнопками
  piece([[AX0 + 4, 556], [AX0 - 78, 576], [AX0 - 78, 604], [AX0 + 4, 640]], '#8ea4d8', { seed: 155, lw: 4 }); for (let i = 0; i < 4; i++) rectP(AX0 - 72 + i * 18, 566 - i * 3, 13, 10, '#ffffff', { lw: 2 });
  [[417, '#ff5a6a'], [506, '#ffffff']].forEach(([y, c]) => { rectP(AX0 - 12, y - 16, 24, 32, '#1c2a6a', { lw: 3 }); stroke([[AX0 - 8, y], [AX0 + 8, y]], c, 6); }); rectP(AX0 - 12, 160, 16, 170, '#7af0d0', { seed: 156, lw: 3.4 }); glowAdd(AX0 - 20, 245, 200, 'rgba(120,255,220,0.5)', 0.6);
  atmSign(556, 130, 0.62, t); stroke([[690, 130], [AX0 + 6, 130]], '#1c1512', 12);
}
let CLUE = t => true;
