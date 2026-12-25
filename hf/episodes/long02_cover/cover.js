/* Обложка длинного ролика №2 (1280×720 из кадра 1920×1080): Том лезет из щели для денег, Никита в ужасе. */
frame = frame25; const CUE = {}, SHAKES = [], EP = { noSub: () => true }, GRADE = { sat: 1.3, con: 1.08, bri: 1.04 };
Object.assign(ST, { NIKX: 640, NIKS: 1, NY: 400, TOMP: { x: 0, y: 0, s: 1 }, TOP: 0 });
const SHOTS = [[0, 'cover']];
SCR = t => ['ПОМОГИТЕ', 'Я ВНУТРИ']; FLATO = t => ({ ...ET.stare, lk: [-0.7, -0.1] });
const SH = { cover(t) { cam25(CX, CY, 1, { hand: 0, dof: 0 });
  plane(1, 1.0, () => { rectP(-100, -100, 2120, 1280, '#5a2aa0', { seed: 8100, line: false }); for (let i = 0; i < 18; i++) { const a = i * 0.349; piece([[1290, 560], [1290 + 1900 * Math.cos(a), 560 + 1900 * Math.sin(a)], [1290 + 1900 * Math.cos(a + 0.17), 560 + 1900 * Math.sin(a + 0.17)]], '#7a3ac8', { raw: true, line: false, tex: false }); } glowAdd(1290, 560, 900, 'rgba(255,210,120,0.6)', 0.8);
    push(1290 - 960 * 1.36, 560 - 560 * 1.36, 1.36); atmFront(t); flatTom(t, 1); [[575, 800, -0.5], [1320, 470, 0.5], [1310, 850, 0.8]].forEach(([x, y, r]) => bill(x, y, 1.1, r)); pop();
    layer(() => nikita({ x: 400, y: 560, s: 1.5, t, legs: 'none', ...EN.horror, lk: [0.8, 0.2], arms: { l: [-150, 30, 'open'], r: [170, 40, 'open'] }, m: { open: 1, round: 0.4 } }), STSH); });
  push(405, 142, 1, -0.045); rectP(-385, -112, 770, 224, '#ffe21a', { seed: 8201, lw: 9 }); TX('ОН ЖИВОЙ!', 0, 8, 176, '#d8141c', 710); pop(); } };
