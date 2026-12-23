/* Сцена серии: герои с предметами в руках, планы 2.5D и финальный призыв — общее для ep43 и дальше (12.2026).
   Серия заполняет ST (Object.assign(ST, {...})) и рисует кадр через stScene(t, эмоция Тома|null, Никита|null, o).
   Позы Тома — ST.pose(t): {side:1, x, flip, walk, ph, lie, swipe…} → tomSide на поверхности ST.TOP; {} → сидит (ST.TOMP) и берёт жесты из ST.life(t) (paw, paw2, extra). */
const ST = { TOMP: { x: 855, y: 1084, s: 0.62, flip: true }, TOP: 1322, NIKX: 285, NIKS: 0.95, NY: 1217, pose: () => ({}), life: () => ({}), sky: null, wall: null, mid: null, between: null, front: null, fg: null, light: null, dSky: 2.4, dWall: 1.35 };
const STSH = { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,20,40,0.35)' };
const REST = { l: [-120, 215, 'fist'], r: [125, 200, 'fist'] };
function stTom(t, tomO = {}) {
  const br = breathe(t, 1, 0.8), P = ST.pose(t) || {}, tk = talk('tom', t), L = P.side ? {} : (ST.life(t) || {});
  layer(() => {
    if (P.side) tomSide({ y: ST.TOP, s: ST.TOMP.s, t, ...tomO, paw: 0, ...P, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (P.tilt ?? 0) });
    else tom({ ...ST.TOMP, t, tailK: Math.sin(t * 1.4) * 0.6, ...tomO, ...L, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (L.tilt ?? tomO.tilt ?? 0), squash: (tomO.q ?? 1) * (L.q ?? 1) });
    if (L.extra) L.extra(t); if (P.extra) P.extra(t); }, STSH);
}
/* лапа сидящего Тома (координаты как у paw/paw2) → мир, с учётом длины лапы и отражения; side −1 — вторая лапа */
function stPaw(px, py, side = 1) { const T = ST.TOMP, dx = px - 120, dy = py - 200, L = Math.hypot(dx, dy); if (L > 170) { px = 120 + dx * 170 / L; py = 200 + dy * 170 / L; } return [T.x + (T.flip ? -1 : 1) * side * px * T.s, T.y + py * T.s]; }
/* Никита: n.side — боком (nikitaSide, gait/ph/hold/inHand), иначе анфас; n.r / n.l — рисуют предмет в кулаке: (x, y) кисти в мире */
function stNik(t, n = {}) {
  const P = { x: ST.NIKX + (n.dx ?? 0), y: ST.NY + (n.dy ?? 0), s: ST.NIKS }, tk = talk('nikita', t), br = breathe(t, 2, 0.8);
  layer(() => {
    if (n.side) { nikitaSide({ ...P, t, gait: 'stand', ph: 0, ...n, m: tk.m, bob: tk.bob + (n.bob ?? 0) }); return; }
    const A = n.arms || REST; if (n.back) n.back(P); nikita({ ...P, t, legs: 'stand', ...n, arms: A, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt });
    if (n.l) n.l(...nikHand(P, A.l)); if (n.r) n.r(...nikHand(P, A.r)); if (n.top) n.top(P); }, STSH);
}
function stScene(t, tomO, nikO, o = {}) {
  if (ST.sky) plane(0, ST.dSky, () => ST.sky(t, o)); if (ST.wall) plane(1, ST.dWall, () => ST.wall(t, o));
  plane(2, 1.0, () => { ST.mid(t, o); if (nikO && !o.nikFront) stNik(t, nikO); if (ST.between) ST.between(t, o); if (tomO) stTom(t, tomO); if (nikO && o.nikFront) stNik(t, nikO); if (ST.front) ST.front(t, o); });
  if (ST.fg && o.fg !== false) plane(3, 0.6, () => ST.fg(t, o));
  if (ST.light) onPlane(1.0, () => ST.light(t, o));
}
const stIns = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => { push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), hand: 0.5, ...o });
/* призыв в финале: «ПЕРЕШЛИ ТОМУ,» + вторая строка */
function stShare(t, t0, t1, line2, seed, size = 66) { if (t < t0 || t > t1) return; push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, seed, { reveal: pr(t, t0, t0 + 0.3) }); pop(); push(540, 450, 1, 0.02); ransom(line2, 0, 0, size, seed + 1, { reveal: pr(t, t0 + 0.3, t0 + 0.7) }); pop(); }
/* общий фон-подложка вставок: лёгкое затемнение к краям */
function vignette(col = 'rgba(30,14,0,0.5)', y = 900) { ctx.save(); const g = ctx.createRadialGradient(540, y, 260, 540, y, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, col); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1280, 2200); ctx.restore(); }
const IB = (s, x, y, size, col = '#1c1512', maxW, o = {}) => txt(s, x, y, size, { font: 'Inter Black', col, maxW, ...o });
/* карточка вставки, выскакивает в t0 */
function popCard(t, t0, x, y, w, h, rot, seed, col, fn) { if (t < t0) return; push(x, y, popK(t, t0, 0.3), rot); card(0, 0, w, h, 0, seed, col); fn(); pop(); }
/* звёздочки после удара по голове */
function dizzy(x, y, t, a = 1) { for (let i = 0; i < 5; i++) { const an = t * 5 + i * 1.257, px = x + Math.cos(an) * 105, py = y + Math.sin(an) * 26; push(px, py, a * (0.8 + 0.25 * Math.sin(an)), t * 3 + i); piece([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => { const r = k % 2 ? 9 : 22, b = k * 0.628; return [Math.cos(b) * r, Math.sin(b) * r]; }), '#ffd23a', { raw: true, lw: 2 }); pop(); } }
function lumpP(x, y, s = 1) { push(x, y, s); ellP(0, 0, 24, 20, '#e8707a', { seed: 990, lw: 2.4 }); dot(-7, -7, 5, '#ffd0d0', 0.9); pop(); }
