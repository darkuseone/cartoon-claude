/* Обложка №4 «Автомат с игрушками»: Никита внутри автомата в клешне, Том снаружи с выручкой. */
const SH = { cover(t) { cam25(CX, CY, 1, { hand: 0, dof: 0 }); plane(1, 1.0, () => {
  hot(1250, 600, '#e0141c', '#ff4a1a'); push(1260, 640, 1, 0.025);
  rectP(-600, -560, 1200, 1100, '#ff4ab0', { seed: 8402, lw: 12, shade: () => { for (let i = 0; i < 18; i++) { const a = i * 0.349; piece([[0, -40], [1600 * Math.cos(a), 1600 * Math.sin(a)], [1600 * Math.cos(a + 0.17), 1600 * Math.sin(a + 0.17)]], '#ff86cc', { raw: true, line: false, tex: false }); } } }); pop();
  layer(() => nikita({ x: 1240, y: 690, s: 1.62, t, legs: 'none', ...EN.horror, lk: [-0.7, 0.2], arms: { l: [-158, -30, 'open'], r: [158, -40, 'open'] }, m: { open: 1, round: 0.35 } }), STSH);
  layer(() => { push(1240, 262, 3.5); clawP(0, 0, 1.0, 0.55); pop(); }, STSH);
  layer(() => { bearP(880, 1000, 2.1); bunP(1660, 990, 2.1); }, STSH);
  push(1260, 640, 1, 0.025); stroke([[330, -260], [520, -470]], '#ffffff', 26, { a: 0.7 }); stroke([[400, -230], [530, -370]], '#ffffff', 13, { a: 0.7 });
  [-1, 1].forEach(q => rectP(q > 0 ? 560 : -630, -600, 70, 1200, '#ffc22a', { seed: 8404 + q, lw: 12 })); rectP(-650, -650, 1300, 110, '#ffc22a', { seed: 8406, lw: 12 }); rectP(-650, 400, 1300, 200, '#8a3af0', { seed: 8407, lw: 12 }); pop();
  layer(() => tom({ x: 370, y: 740, s: 1.34, t, ...ET.smug, lk: [0.9, 0], paw: 1, pawX: 168, pawY: 70 }), STSH); [-0.5, -0.1, 0.3].forEach((r, i) => bill(610 + i * 14, 760 - i * 6, 1.25, -1.2 + r)); layer(() => ellP(596, 846, 50, 44, TC.light || '#fff4e4', { lw: 7, seed: 8410 }), STSH); });
  BIG('ОБМАН!', 490, 165, 300, '#ffffff', 900, -0.05, 54); } };
