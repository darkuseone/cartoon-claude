/* Обложка длинного ролика №4: клешня держит Никиту за голову среди игрушек, Том-хозяин на разменном ящике. */
frame = frame25; const CUE = {}, SHAKES = [], EP = { noSub: () => true }, GRADE = { sat: 1.3, con: 1.08, bri: 1.04 };
Object.assign(ST, { NIKX: 640, NIKS: 1, NY: 400, TOMP: { x: 0, y: 0, s: 1 }, TOP: 0 });
const SHOTS = [[0, 'cover']];
const SH = { cover(t) { cam25(CX, CY, 1, { hand: 0, dof: 0 });
  plane(1, 1.0, () => { rectP(-100, -100, 2120, 1280, '#ff4ab0', { seed: 8400, line: false }); for (let i = 0; i < 18; i++) { const a = i * 0.349; piece([[1230, 520], [1230 + 1900 * Math.cos(a), 520 + 1900 * Math.sin(a)], [1230 + 1900 * Math.cos(a + 0.17), 520 + 1900 * Math.sin(a + 0.17)]], '#ff7ac8', { raw: true, line: false, tex: false }); } glowAdd(1230, 480, 900, 'rgba(255,250,200,0.6)', 0.8);
    layer(() => nikita({ x: 1240, y: 600, s: 1.5, t, legs: 'none', ...EN.horror, lk: [-0.7, 0.2], arms: { l: [-150, -40, 'open'], r: [160, -50, 'open'] }, m: { open: 1, round: 0.4 } }), STSH);
    layer(() => { push(1240, 190, 3.0); clawP(0, 0, 1.0, 0.55); pop(); }, STSH);
    layer(() => { bearP(840, 1010, 1.7); octP(1090, 1040, 1.5, '#8a4af0'); shaP(1400, 1020, 1.7); bunP(1660, 1000, 1.8); duckP(1840, 1040, 1.4); }, STSH);
    layer(() => tom({ x: 400, y: 800, s: 1.12, t, ...ET.smug, lk: [0.9, -0.2] }), STSH); });
  push(520, 150, 1, -0.04); rectP(-480, -112, 960, 224, '#ffe21a', { seed: 8401, lw: 9 }); TX('НЕ ВЫИГРАТЬ!', 0, 8, 158, '#d8141c', 890); pop(); } };
