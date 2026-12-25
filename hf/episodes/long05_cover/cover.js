/* Обложка длинного ролика №5: Никита торчит из унитаза в маске, рыбка в миске у Тома. */
frame = frame25; const CUE = {}, SHAKES = [], EP = { noSub: () => true }, GRADE = { sat: 1.3, con: 1.08, bri: 1.04 };
Object.assign(ST, { NIKX: 640, NIKS: 1, NY: 400, TOMP: { x: 0, y: 0, s: 1 }, TOP: 0 });
const SHOTS = [[0, 'cover']];
const SH = { cover(t) { cam25(CX, CY, 1, { hand: 0, dof: 0 });
  plane(1, 1.0, () => { rectP(-100, -100, 2120, 1280, '#12a8b8', { seed: 8500, line: false }); for (let i = 0; i < 18; i++) { const a = i * 0.349; piece([[1230, 560], [1230 + 1900 * Math.cos(a), 560 + 1900 * Math.sin(a)], [1230 + 1900 * Math.cos(a + 0.17), 560 + 1900 * Math.sin(a + 0.17)]], '#2cc0ce', { raw: true, line: false, tex: false }); } glowAdd(1230, 480, 900, 'rgba(230,255,255,0.6)', 0.8);
    layer(() => { rectP(1010, 250, 480, 420, '#f4f8ff', { seed: 8502, lw: 9 }); rectP(980, 220, 540, 60, '#d8e2f0', { seed: 8503, lw: 8 }); ellP(1250, 690, 400, 96, '#dce8f4', { seed: 8504, lw: 9 }); ellP(1250, 690, 330, 70, '#38aef0', { lw: 7 }); }, STSH);
    layer(() => { ctx.save(); ctx.beginPath(); ctx.rect(0, -100, 1920, 800); ctx.clip(); nikita({ x: 1250, y: 520, s: 1.42, t, legs: 'none', ...EN.panic, lk: [-0.6, 0.3], arms: { l: [-190, 70, 'open'], r: [190, 60, 'open'] }, m: { open: 1, round: 0.4 }, hat: mask }); ctx.restore(); }, STSH);
    layer(() => { piece(spline([[850, 690], [920, 740], [1100, 772], [1250, 780], [1400, 772], [1580, 740], [1650, 690], [1610, 850], [1500, 980], [1470, 1140], [1030, 1140], [1000, 980], [890, 850]], true, 6), '#ffffff', { raw: true, lw: 9, seed: 8505 }); for (let i = 0; i < 9; i++) ellP(900 + i * 88, 700 + 60 * Math.sin(i * 0.4) - (i % 3) * 40, 15, 20, '#8ae0ff', { lw: 4 }); }, STSH);
    layer(() => tom({ x: 350, y: 790, s: 1.12, t, ...ET.smug, lk: [0.9, -0.1] }), STSH); layer(() => bowlT(640, 1040, 1.7, 0.6, 1), STSH); });
  push(1700, 300, 1, 0.07); card(0, 0, 330, 340, 0, 8510, '#fffdf4'); fishP(12, -40, 1.7, 0.4); TX('ГЕННАДИЙ', 0, 116, 56, '#d8141c', 300); pop();
  push(560, 150, 1, -0.04); rectP(-520, -112, 1040, 224, '#ffe21a', { seed: 8501, lw: 9 }); TX('КУДА СМЫЛО?', 0, 8, 158, '#d8141c', 960); pop(); } };
