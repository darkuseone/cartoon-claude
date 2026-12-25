/* Обложка длинного ролика №3: Никиту засасывает в самолётный унитаз, Том-следователь смотрит. */
frame = frame25; const CUE = {}, SHAKES = [], EP = { noSub: () => true }, GRADE = { sat: 1.3, con: 1.08, bri: 1.04 };
Object.assign(ST, { NIKX: 640, NIKS: 1, NY: 400, TOMP: { x: 0, y: 0, s: 1 }, TOP: 0 }); SHADES = t => 0; CLOG = t => 0;
const SHOTS = [[0, 'cover']];
const SH = { cover(t) { cam25(CX, CY, 1, { hand: 0, dof: 0 });
  plane(1, 1.0, () => { rectP(-100, -100, 2120, 1280, '#1aa8f0', { seed: 8300, line: false }); for (let i = 0; i < 18; i++) { const a = i * 0.349; piece([[1230, 640], [1230 + 1900 * Math.cos(a), 640 + 1900 * Math.sin(a)], [1230 + 1900 * Math.cos(a + 0.17), 640 + 1900 * Math.sin(a + 0.17)]], '#4ac4fc', { raw: true, line: false, tex: false }); } glowAdd(1230, 560, 900, 'rgba(255,240,170,0.6)', 0.8);
    cloudP(250, 560, 1.5, '#ffffff'); cloudP(1720, 200, 1.3, '#ffffff'); cloudP(120, 900, 1.6, '#e4f4ff');
    layer(() => unitaz(1250, 1130, 2.5, t, { f: 1, noRag: 1 }), STSH);
    ctx.save(); ctx.beginPath(); ctx.rect(700, -100, 1100, 855); ctx.clip(); layer(() => nikita({ x: 1285, y: 420, s: 1.42, t, legs: 'none', ...EN.horror, lk: [-0.7, 0.3], arms: { l: [-165, 20, 'open'], r: [170, 10, 'open'] }, m: { open: 1, round: 0.4 } }), STSH); ctx.restore();
    layer(() => tom({ x: 430, y: 800, s: 1.12, t, ...ET.smug, lk: [0.9, -0.2] }), STSH); });
  push(560, 150, 1, -0.04); rectP(-520, -112, 1040, 224, '#ffe21a', { seed: 8301, lw: 9 }); TX('КУДА ЭТО ЛЕТИТ?', 0, 8, 150, '#d8141c', 960); pop(); } };
