/* Эп. 34 «Монетка с небоскрёба убьёт?» — сцены по эталону ep29. Ночная крыша 40-этажки.
   Мини-сюжет: Никита у сетки подбрасывает монетку — Том на коробе следит за ней как за мухой → «Положи» → монетка кувыркается, ~40 км/ч →
   «как велосипед!» → «щелбан с неба» → а ручка и телефон калечат → «кидаю сразу пачку монет!» (достаёт столбик) → «…Ёб твою мать. Пачка — это кирпич» →
   финал: Никита подкидывает монетку — Том ловит её лапой на лету («в фонтан»). Петля — снова монетка в руке. */
frame = frame25;
const CUE = {
  floor40: Wd('n01', 0), coin: Wd('n01', 4), kills: Wd('n01', 10), check: Wd('n01', 11), put: Wd('t01', 0), put2: Wd('t01', 7), physics: Wd('n02', 1), faster: Wd('n02', 6),
  light: Wd('t02', 3), tumble: Wd('t02', 6), air: Wd('t02', 7), kmh: Wd('t02', 11), any: Wd('t02', 20), forty: Wd('n03', 0), bike: Wd('n03', 4),
  hurt: Wd('t03', 3), kill: Wd('t03', 5), flick: Wd('t03', 7), afraid: Wd('n04', 3), pen: Wd('t04', 8), phone: Wd('t04', 12), maim: Wd('t04', 15),
  idea: Wd('n05', 0), pack: Wd('n05', 6), mat: Wd('t05', 0), brick: Wd('t05', 3), sub: Wd('t06', 0), fountain: Wd('t06', 5), wish: Wd('t06', 9), loop: LN.t06.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.check, 0.25, 6], [CUE.put, 0.3, 8], [CUE.kmh, 0.25, 6], [CUE.bike, 0.25, 6], [CUE.kill, 0.3, 8], [CUE.maim, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.brick, 0.25, 6]];
const EP = { title: ['МОНЕТКА', 'С НЕБОСКРЁБА?'], cens: { '…Ёб': '…Ё*' },
  hot: /^(сороковой|монетка|монетку|убивает|проверим|положи|физика|быстрее|лёгкая|плоская|кувыркается|воздух|сорока|сорок|велосипед|больно|убить|щелбан|ручка|дротик|телефон|кирпич|калечат|пачку|пачка|фонтан|желание)/i,
  hideMat: [['t05', '…Ёб', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.08, bri: 1.03 };
const TOMP = { x: 900, y: BOX - 239, s: 0.62 }, NIKX = 420, NIKS = 0.95, NY = ROOF - 483;
const COIN = t => ({ l: [-80, 200, 'open'], r: [180, -40 + 12 * Math.sin(t * 5), 'fist'] }), OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, HEAD = { l: [-120, -60, 'open'], r: [120, -60, 'open'] };
const PACK = { l: [-80, 200, 'open'], r: [200, -120, 'fist'] }, UP = { l: [-80, 200, 'open'], r: [150, -210, 'open'] }, TOSS = { l: [-80, 200, 'open'], r: [200, -170, 'open'] };
const flipT = t => Math.max(0, Math.sin(t * 3.1));                                                    // подбрасывает монетку в ладони
function coinFly(t) { const t0 = CUE.fountain - 0.4, d = 0.7; if (t < t0 || t > CUE.loop - 0.6) return null; if (t > t0 + d) return 'caught';
  const k = (t - t0) / d, [hx, hy] = nikHand({ x: NIKX, y: NY, s: NIKS }, TOSS.r); return [lerp(hx, TOMP.x - 90, k), lerp(hy, TOMP.y + 20, k) - 260 * Math.sin(Math.PI * k), k * 20]; }
function tomLife(t) {
  const L = {}, F = coinFly(t);
  if (t < LN.t01.start || t > CUE.loop - 0.6) Object.assign(L, ET.hunt, { lk: [-0.9, -0.5 - 0.4 * flipT(t)], jaw: 0.1 + 0.1 * Math.abs(Math.sin(t * 24)) });   // следит за монеткой
  if (t >= LN.n02.start && t < LN.t02.start) Object.assign(L, ET.eyeroll);
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });
  if (t >= LN.n05.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.3] });
  if (F) Object.assign(L, ET.hunt, { flip: true, paw: 1, pawX: 150, pawY: -60, lk: [0.9, -0.6] });                                  // ловит лапой на лету
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t), F = coinFly(t);
  plane(0, 2.4, () => cityBelow(t));
  plane(1, 1.35, () => roofMid(t));
  plane(2, 1.0, () => {
    roofTop(t);
    const n = nikO ? { arms: COIN(t), legs: 'stand', ...nikO } : null;
    if (n) { const br = breathe(t, 2, 0.8), P = { x: NIKX + (n.dx ?? 0), y: NY, s: NIKS };
      layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n });
        const [hx, hy] = nikHand(P, n.arms.r); if (n.item === 'coin') coinP(hx, hy - 40 - 90 * flipT(t), 1, t * 8, Math.cos(t * 12)); if (n.item === 'pack') coinRoll(hx, hy - 30, 1, -0.3); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(10,10,30,0.45)' }); }
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * (life.jaw ? 4 : 1.6)) * 0.6, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 });
        if (F === 'caught') coinP(TOMP.x - 90, TOMP.y + 10, 1, 0.2, 1); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(10,10,30,0.45)' }); }
    if (Array.isArray(F)) coinP(F[0], F[1], 1, F[2], Math.cos(t * 20));
  });
  onPlane(1.0, () => roofLight(t));
  if (o.fg !== false) plane(3, 0.6, () => roofFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 130, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 660, 1160, o.z ?? 1.35, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(660, 1190, 1.3, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikPhys', 'whip'], [LN.t02.start - 0.05, 'speedI', 'iris'],
  [LN.n03.start - 0.05, 'nikBike', 'whip'], [LN.t03.start - 0.05, 'flickI', 'flash'], [LN.n04.start - 0.05, 'whyW', 'whip'], [LN.t04.start - 0.05, 'dangerI', 'iris'],
  [LN.n05.start - 0.05, 'ideaW', 'whip'], [LN.n05.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.brick - 0.2, 'brickT', 'whip'], [LN.t06.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.1 * sm(pr(t, 0.3, CUE.check)), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.proud, { lk: [0.5, -0.8] })], [CUE.kills, EMO(EN.smug, { lk: [0.8, 0.3] })]]), item: 'coin' }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan }, null); slam('ПОЛОЖИ', t, CUE.put, 34950, 420, 150, 0.03); },
  nikPhys(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...EN.proud, arms: UP }); },
  speedI: ins(speedIns, { hand: 0.5 }),
  nikBike(t) { NIK(lerp(2.0, 2.3, pr(t, LN.n03.start, LN.n03.end)), { shake: shakeAt(t) }); scene(t, null, { ...EN.awe, arms: OPEN }); slam('40?!', t, CUE.forty, 34955, 420, 160, -0.03); },
  flickI: ins(flickIns, { hand: 0.5 }),
  whyW(t) { TWO(); scene(t, { ...ET.lecture }, { ...EN.confused, item: 'coin' }); },
  dangerI: ins(dangerIns, { hand: 0.5 }),
  ideaW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); const pk = t > CUE.pack - 0.5; scene(t, {}, { ...EN.eureka, arms: pk ? PACK : COIN(t), item: pk ? 'pack' : 'coin' }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n05.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n05.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('Ё* ТВОЮ МАТЬ', t, CUE.mat, 34965, 380, 110, -0.04); },
  brickT(t) { TOM(2.4); scene(t, { ...ET.facepalm }, null); if (t > CUE.brick) { push(540, 420, popK(t, CUE.brick, 0.3), 0.03); ransom('ПАЧКА = КИРПИЧ', 0, 0, 100, 34968, { reveal: 1, pop: true }); pop(); } },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6, tossed = t > CUE.fountain - 0.4;
    scene(t, back ? {} : { ...ET.smug }, back ? { ...EMO(EN.proud, { lk: [0.5, -0.8] }), item: 'coin' } : { ...ex(t, [[0, EN.sad], [CUE.fountain - 0.4, EMO(EN.naive, { lk: [0.9, -0.6] })], [CUE.wish - 0.2, EN.shock]]), arms: tossed ? TOSS : COIN(t), item: tossed ? null : 'coin' });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 34970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО ХОТЕЛ КИНУТЬ', 0, 0, 82, 34971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
