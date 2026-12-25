/* Обложка №1, вариант А: кабина падает, трос лопнул, Никита орёт, Том пьёт чай. */
const SH = { cover(t) { cam25(CX, CY, 1, { hand: 0, dof: 0 }); plane(1, 1.0, () => {
  hot(1440, 190, '#e0141c', '#ff4a1a'); glowAdd(1440, 190, 900, 'rgba(255,220,80,0.8)', 0.9); speed(30, '#ffc23a', 3);
  boom(1480, 186, 350, '#ffe21a', '#ffffff'); wire(spline([[1462, -80], [1476, -20], [1470, 24]], false, 10), 88); fray(1470, 34, 1, 88, -0.06);
  wire(spline([[1500, 440], [1504, 390], [1496, 338]], false, 10), 88); fray(1496, 330, -1, 88, 0.06);
  push(930, 900, 1, -0.12); cab(850, 420, { dx: 80, D: 250, floor: false }); push(620, -478); rectP(-86, -24, 172, 54, '#8a98b8', { seed: 8145, lw: 10 }); pop(); pop();
  layer(() => { nikita({ x: 480, y: 670, s: 1.7, t, legs: 'none', ...EN.horror, lk: [0.6, -0.6], arms: { l: [-158, -64, 'open'], r: [158, -64, 'open'] }, hat: helmet, m: { open: 1, round: 0.35 } }); }, STSH);
  layer(() => tom({ x: 1430, y: 740, s: 1.32, t, flip: true, tailFlip: true, ...ET.smug, lk: [0.8, 0], paw: 1, pawX: 168, pawY: 100 }), STSH); cup(1206, 850); });
  BIG('ПАДАЕМ!', 575, 170, 300, '#ffffff', 1030, -0.07, 54); } };
