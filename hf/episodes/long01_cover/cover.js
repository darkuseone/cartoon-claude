/* Обложка длинного ролика №1 (1280×720 из кадра 1920×1080): тросы лопнули, Никита орёт, Том спокоен. */
frame = frame25; const CUE = {}, SHAKES = [], EP = { noSub: () => true }, GRADE = { sat: 1.3, con: 1.08, bri: 1.04 };
Object.assign(ST, { NIKX: 640, NIKS: 1, NY: 400, TOMP: { x: 0, y: 0, s: 1 }, TOP: 0 });
const SHOTS = [[0, 'cover']];
const lerpP = (P, u) => { const n = P.length - 1, i = Math.min(n - 1, Math.floor(u * n)), k = u * n - i; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; };
const SH = { cover(t) { cam25(CX, CY, 1, { hand: 0, dof: 0 });
  plane(1, 1.0, () => { rectP(-100, -100, 2120, 1280, '#1f2a78', { seed: 8000, line: false }); glowAdd(1180, 560, 1100, 'rgba(110,150,255,0.55)', 0.8); for (let i = 0; i < 9; i++) stroke([[-100, 60 + i * 130], [2020, 60 + i * 130]], '#16205f', 9); [60, 1840].forEach(x => { stroke([[x, -50], [x, 1130]], '#0e1440', 60); stroke([[x, -50], [x, 1130]], '#9ab0d8', 42); });
    for (let i = 0; i < 16; i++) { const r = rng(300 + i), x = 120 + 1700 * r(), y = 900 * r(); stroke([[x, y], [x, y + 170 + 160 * r()]], '#8fb0ff', 9, { a: 0.75 }); }
    // оборванные тросы
    const cut = (P, d) => { const [x, y] = P[P.length - 1]; [-30, -10, 12, 32].forEach((j, q) => stroke([[x, y], [x + j, y + d * (34 + (q % 2) * 16)]], '#1c1512', 15)); [-30, -10, 12, 32].forEach((j, q) => stroke([[x, y], [x + j, y + d * (34 + (q % 2) * 16)]], '#ffe09a', 8)); stroke(P, '#1c1512', 44); stroke(P, '#e8c878', 30); for (let k = 0; k < 4; k++) { const [a, b] = lerpP(P, 0.12 + k * 0.24); stroke([[a - 12, b + 8], [a + 12, b - 8]], '#a8843a', 6); } };
    [[1010, 78], [1190, 60], [1370, 84]].forEach(([x, y]) => cut([[x, -60], [x + 6, y - 40], [x, y]], 1));
    push(1236, 690, 0.9, -0.08); // кабина в разрезе
    [-190, 0, 190].forEach(x => cut([[x, -390], [x + (x || 60) * 0.12, -440], [x + (x || 60) * 0.3, -475]], -1));
    rectP(-560, -370, 1120, 790, '#3fb5aa', { seed: 8010, lw: 10, shade: () => { for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { push(-520 + i * 100 + (j % 2) * 50, -330 + j * 74); piece([[0, -16], [11, 0], [0, 16], [-11, 0]], '#5ad0c4', { raw: true, line: false, tex: false }); pop(); } rectP(-560, 110, 1120, 320, '#f0984e', { line: false }); rectP(-560, 96, 1120, 20, '#ffe4a8', { lw: 4 }); glowAdd(0, -330, 620, 'rgba(255,250,200,0.8)', 0.7); } });
    rectP(-610, -410, 1220, 62, '#ffc22a', { seed: 8011, lw: 9 }); rectP(-610, 410, 1220, 66, '#ffc22a', { seed: 8012, lw: 9 }); [[-590, -380], [590, -380], [-590, 442], [590, 442]].forEach(([x, y]) => bolt(x, y, 24));
    const N = { x: -230, y: -175, s: 1.16 }; layer(() => { gearBack(N); nikita({ ...N, t, legs: 'stand', ...EN.horror, lk: [0.4, 0.1], arms: { l: [-190, -60, 'open'], r: [190, -60, 'open'] }, hat: helmet, m: { open: 1, round: 0.4 } }); gearTop(N); }, STSH);
    push(300, 190, 1.02); rectP(-190, 0, 380, 222, '#ff5f94', { seed: 8020, lw: 6 }); rectP(-206, -12, 412, 30, '#ffffff', { seed: 8021, lw: 5 }); for (let i = 0; i < 5; i++) rectP(-160 + i * 32, 48, 22, 130, '#2a2240', { lw: 3 }); push(98, 112, 1, 0.05); card(0, 0, 150, 100, 0, 8022, '#ffffff'); TX('ВЕТ', 0, 0, 58, '#e8242c'); pop(); pop();
    layer(() => tom({ x: 300, y: 182 - 385 * 0.98, s: 0.98, t, flip: true, tailFlip: true, ...ET.smug, turn: 0.2, lk: [0.6, 0] }), STSH);
    pop(); });
  ransW ? 0 : 0; slamW('ТРОС', 9, 0, 8101, 350, 290, 270, -0.06, 580); slamW('ВСЁ!', 9, 0, 8107, 350, 620, 270, 0.05, 580); } };
