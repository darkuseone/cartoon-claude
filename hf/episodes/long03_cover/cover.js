/* Обложка №3 «Туалет в самолёте»: Никиту засасывает в унитаз, Том жмёт «СМЫВ». */
SHADES = t => 0; CLOG = t => 0;
const okno = (x, y, s) => { push(x, y, s); blobP([[-92, -120], [92, -120], [120, -80], [120, 80], [92, 120], [-92, 120], [-120, 80], [-120, -80]], '#ffffff', { seed: 8310, lw: 8 }); blobP([[-66, -92], [66, -92], [86, -60], [86, 60], [66, 92], [-66, 92], [-86, 60], [-86, -60]], '#2ab4ff', { seed: 8311, lw: 7, shade: () => { cloudP(10, 40, 0.42, '#ffffff'); } }); pop(); };
const SH = { cover(t) { cam25(CX, CY, 1, { hand: 0, dof: 0 }); plane(1, 1.0, () => {
  hot(1240, 700, '#e0141c', '#ff4a1a'); push(960, 760, 1, -0.05);
  rectP(-1100, -430, 2200, 1000, '#19b8b0', { seed: 8302, lw: 12 }); rectP(-1100, -500, 2200, 84, '#ffffff', { seed: 8303, lw: 12 }); rectP(-1100, -474, 2200, 26, '#ff3a2a', { line: false }); for (let i = 0; i < 20; i++) ellP(-1050 + i * 110, -392, 10, 10, '#0e8a86', { lw: 4 });
  okno(-330, -200, 1.2); okno(790, -190, 1.35); pop();
  layer(() => unitaz(1250, 1190, 2.75, t, { f: 1, noRag: 1 }), STSH);
  ctx.save(); ctx.beginPath(); ctx.rect(600, -100, 1400, 878); ctx.clip(); layer(() => nikita({ x: 1288, y: 520, s: 1.6, t, legs: 'none', ...EN.horror, lk: [-0.7, 0.2], arms: { l: [-162, 0, 'open'], r: [162, -10, 'open'] }, m: { open: 1, round: 0.35 } }), STSH); ctx.restore();
  layer(() => { ellP(668, 838, 128, 122, '#ffc22a', { seed: 8320, lw: 11 }); ellP(668, 838, 96, 92, '#ff2a1a', { seed: 8321, lw: 9 }); stroke([[700, 772], [735, 800]], '#ffb0a0', 14); }, STSH);
  layer(() => tom({ x: 420, y: 760, s: 1.3, t, ...ET.smug, lk: [0.9, 0], paw: 1, pawX: 168, pawY: 60 }), STSH);
  });
  BIG('ЗАСОСАЛО!', 800, 160, 290, '#ffffff', 1500, -0.045, 54); } };
