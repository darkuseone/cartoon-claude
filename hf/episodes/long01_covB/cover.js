/* Обложка №1, вариант Б: Никита держит оборванный трос, Том смотрит на него как на идиота. */
const SH = { cover(t) { cam25(CX, CY, 1, { hand: 0, dof: 0 }); plane(1, 1.0, () => {
  hot(960, 640, '#e0141c', '#ff4a1a'); push(960, 760, 1, 0.05); cab(900, 460, { dx: 60, D: 300, floor: false, fl: '13' }); pop();
  layer(() => tom({ x: 1530, y: 790, s: 1.22, t, flip: true, tailFlip: true, ...ET.stare, lk: [0.9, 0.1] }), STSH);
  layer(() => { nikita({ x: 560, y: 690, s: 1.9, t, legs: 'none', ...EN.horror, lk: [0.9, 0.1], arms: { l: [-150, -50, 'open'], r: [150, 70, 'fist'] }, hat: helmet, m: { open: 1, round: 0.35 }, noArms: false }); }, STSH);
  wire(spline([[900, 1180], [880, 1010], [850, 860], [866, 760], [900, 690]], false, 12), 78); fray(904, 676, -1, 78, 0.2); layer(() => { ellP(846, 826, 74, 62, NC.skin, { lw: 8, seed: 8150 }); [-30, 0, 30].forEach(d => stroke([[812, 830 + d * 0.8], [872, 826 + d * 0.8]], '#c89a7a', 6)); }, STSH); });
  BIG('ТРОС', 396, 172, 270, '#ffffff', 650, -0.02, 54); BIG('ЛОПНУЛ!', 1306, 154, 270, '#ffe21a', 1090, -0.02, 54); } };
