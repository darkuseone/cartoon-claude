/* Эп. 27 «Бургер как в рекламе — обман?» — сцены по эталону ep12 v3 / ep26. Ночная кухня-студия, 23:40.
   Мини-сюжет: Никита открывает доставку — лепёшка, тычет в рекламу по ТВ → Том: «собирали часами» → огурчик прилип к крышке (крупно) →
   пар сминает булку → суп с шариками → клей и мороженое из жира → «…Пиздец. Я всю жизнь хотел клей» → фото из отзывов →
   Никита сыплет в коробку стеклянные шарики → «…Блять. Свои шарики ты давно потерял» → Том уносит котлету («она хотя бы настоящая»). Петля — снова открытая коробка.
   Посадили — выстрелили: Том с первого кадра облизывается на рекламу и весь ролик подкрадывается к котлете. */
frame = frame25;
const CUE = {
  arrived: Wd('n01', 8), flat: Wd('n01', 9), scam: Wd('n01', 10), noone: Wd('t01', 6), hours: Wd('t01', 11), illegal: Wd('n02', 4),
  mcd: Wd('t02', 4), minute: Wd('t02', 8), camera: Wd('t02', 13), photoshop: Wd('t02', 17), pickle: Wd('n03', 2), stuck: Wd('n03', 3),
  steam: Wd('t03', 6), squash: Wd('t03', 9), physics: Wd('t03', 11), soup: Wd('n04', 2), y70: Wd('t04', 2), bottom: Wd('t04', 6), top: Wd('t04', 12), ban: Wd('t04', 18),
  marbles: Wd('n05', 0), glue: Wd('t05', 10), ice: Wd('t05', 14), fat: Wd('t05', 17), wtf: Wd('n06', 0), wantglue: Wd('n06', 5),
  photos: Wd('t06', 5), real: Wd('t06', 11), idea: Wd('n07', 0), pour: Wd('n07', 11), balls: Wd('n07', 12),
  mat: Wd('t07', 0), lost: Wd('t07', 5), sub: Wd('t08', 0), patty: Wd('t08', 3), loop: LN.t08.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.scam, 0.35, 10], [CUE.hours, 0.25, 6], [CUE.stuck, 0.2, 5], [CUE.ban, 0.3, 8], [CUE.marbles, 0.35, 10], [CUE.wtf, 0.4, 12], [CUE.balls + 0.2, 0.3, 8], [CUE.mat, 0.5, 16]];
const EP = { title: ['БУРГЕР КАК', 'В РЕКЛАМЕ?'], cens: { '…Пиздец.': '…П*ЗДЕЦ.', '…Блять.': '…БЛ*ТЬ.' },
  hot: /^(бургер|рекламе|лепёшка|обман|часами|незаконно|макдоналдс|огурчик|камере|булку|компьютере|крышке|пар|сминает|физика|суп|кемпбелл|шарики|стеклянные|запретила|клей|молока|мороженое|жира|красителем|тает|фотки|отзывах|есть|потерял|котлету|настоящая)/i,
  hideMat: [['n06', '…Пиздец', CUE.wtf], ['t07', '…Блять', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.08, bri: 1.02 };
const TOMP = { x: 910, y: COUNTER - 239, s: 0.62 }, NIKX = 330, NIKS = 0.95, NY = 1041;
const REST = { l: [-60, 210, 'open'], r: [150, 120, 'fist'] }, BOXH = { l: [-60, 210, 'open'], r: [250, 100, 'open'] }, POINTTV = { l: [-60, 210, 'open'], r: [210, -110, 'point'] };
const LIDP = { l: [-60, 210, 'open'], r: [240, 60, 'point'] }, OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, HEAD = { l: [-120, -60, 'open'], r: [120, -60, 'open'] };
const MARB = { l: [-60, 210, 'open'], r: [250, 20, 'fist'] }, MARBO = { l: [-60, 210, 'open'], r: [250, 40, 'open'] };
const lerpArm = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), b[2]];
const armsK = (A, B, k) => ({ l: lerpArm(A.l, B.l, k), r: lerpArm(A.r, B.r, k) });
const PATTY = () => [TOMP.x - 20, TOMP.y - 25];
function tomLife(t) {
  const L = {};
  if (t < LN.t01.start) Object.assign(L, ET.hunt, { lk: [0.2, -1], tongue: Math.sin(t * 7) > 0.2 ? 1 : 0 });                                    // облизывается на рекламу
  if (t >= LN.n02.start && t < LN.t02.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });   // умывается
  if (t >= LN.n03.start && t < LN.t03.start) Object.assign(L, ET.hunt, { flip: true, paw: 1, pawX: 330 + 15 * Math.sin(t * 10), pawY: 200, lk: [0.9, 0.5] });   // трогает коробку
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, ET.eyeroll);
  if (t >= LN.n05.start && t < LN.t05.start) Object.assign(L, ET.hunt, { lk: [-0.8, 0.6] });
  if (t >= LN.n06.start && t < LN.n07.start) Object.assign(L, ET.sneaky, { flip: true, paw: 1, pawX: 230 + 120 * sm(pr(t, LN.n06.start, LN.t06.end)), pawY: 200, lk: [0.9, 0.6] });   // крадёт котлету, пока Никита в шоке
  if (t >= LN.n07.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.3] });
  return L;
}
const pattyGone = t => t >= CUE.patty - 0.2 && t < CUE.loop - 0.6;
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t);
  plane(0, 2.4, () => nightCity(t));
  plane(1, 1.35, () => studioWall(t));
  plane(2, 1.0, () => {
    barCounter(t, { open: o.open ?? 1, pickleLid: true, patty: !pattyGone(t), steam: o.steam, marbles: t > CUE.balls + 0.15 && t < CUE.loop - 0.6 });
    const n = nikO ? { arms: REST, legs: 'sit', ...nikO } : null;
    if (n) { const br = breathe(t, 2, 0.8), P = { x: NIKX + (n.dx ?? 0), y: NY, s: NIKS };
      layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n });
        if (n.marbles) { const [hx, hy] = nikHand(P, n.arms.r); marblesP(hx, hy - 10, n.marbles, 27460, 10); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(10,8,30,0.5)' }); }
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.6) * 0.5, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 });
        if (pattyGone(t)) { const [px, py] = PATTY(); pattyP(px, py, 0.62, -0.2 + 0.05 * Math.sin(t * 8)); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(10,8,30,0.5)' }); }
  });
  onPlane(1.0, () => studioLight(t));
  if (o.fg !== false) plane(3, 0.6, () => studioFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 30, NY + 100, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 610, 1090, o.z ?? 1.3, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(610, 1110, 1.15, { dof: 5, ...o });
const BOXC = (o = {}) => cam25(BOXX, COUNTER - 80, o.z ?? 2.5, { dof: 7, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  if (o.zoom) { const [zx, zy, zz] = o.zoom; push(540, 960, zz); push(-zx, -zy); } push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); if (o.zoom) { pop(); pop(); } }, { shake: shakeAt(t), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikQ', 'whip'], [LN.t02.start - 0.05, 'lectW', 'whip'], [CUE.mcd - 0.35, 'hoursI', 'iris'],
  [LN.n03.start - 0.05, 'lidC', 'whip'], [LN.t03.start - 0.05, 'steamW', 'whip'], [CUE.physics - 0.15, 'tomPhys'], [LN.n04.start - 0.05, 'nikHope', 'whip'], [LN.t04.start + 0.2, 'soupI', 'iris'],
  [LN.n05.start - 0.05, 'nikMarb', 'whip'], [LN.t05.start - 0.05, 'propsI', 'flash'], [LN.n06.start - 0.05, 'nikWtf', 'whip'], [CUE.wantglue - 0.25, 'stealW'], [CUE.photos - 0.3, 'reviewI', 'iris'],
  [LN.n07.start - 0.05, 'ideaW', 'whip'], [CUE.pour - 0.25, 'pourC'], [LN.n07.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.lost - 0.2, 'lostT', 'whip'], [LN.t08.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.12 * sm(pr(t, 0.3, CUE.scam + 0.4)), shake: shakeAt(t) }); const k = sm(pr(t, CUE.arrived - 0.4, CUE.arrived + 0.1));   // открывает коробку — лепёшка
    scene(t, {}, { ...ex(t, [[0, EMO(EN.naive, { lk: [0.8, 0.2] })], [CUE.flat - 0.1, EN.shock], [CUE.scam, EN.outrage]]), arms: t < CUE.scam - 0.3 ? BOXH : armsK(BOXH, POINTTV, sm(pr(t, CUE.scam - 0.3, CUE.scam))) }, { open: k }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan }, null); slam('ЧАСАМИ', t, CUE.hours, 27950, 420, 130, 0.03); },
  nikQ(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...EN.outrage, arms: OPEN }); },
  lectW(t) { TWO(); scene(t, { ...ET.lecture }, { ...EN.doubt, arms: REST }); },
  hoursI: ins(hoursIns, { hand: 0.5 }),
  lidC(t) { BOXC({ Z: 0.1 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, { ...ET.hunt }, { ...EN.sad, arms: LIDP }); },
  steamW(t) { TWO({ Z: 0.05 }); scene(t, { ...ET.lecture }, { ...EN.sad, arms: REST }, { steam: true }); },
  tomPhys(t) { TOM(2.3); scene(t, { ...ET.smug }, null, { steam: true }); },
  nikHope(t) { NIK(2.0); scene(t, null, { ...EN.naive, arms: OPEN }); },
  soupI: ins(soupIns, { hand: 0.5 }),
  nikMarb(t) { NIK(lerp(2.0, 2.3, pr(t, LN.n05.start, LN.n05.end)), { shake: shakeAt(t) }); scene(t, null, { ...EN.shock, arms: HEAD }); slam('ШАРИКИ?!', t, CUE.marbles, 27955, 420, 140, -0.03); },
  propsI: ins(propsIns, { hand: 0.5 }),
  nikWtf(t) { NIK(lerp(2.1, 2.5, pr(t, LN.n06.start, CUE.wantglue)), { shake: shakeAt(t) }); scene(t, null, { ...EN.dread, arms: REST }); slam('П*ЗДЕЦ', t, CUE.wtf, 27960, 400, 150, -0.04); },
  stealW(t) { TWO({ Z: 0.06 }); scene(t, { ...ET.sneaky }, { ...EN.sad, arms: REST, lk: [-0.3, 0.6] }); },
  reviewI: ins(reviewIns, { hand: 0.5 }),
  ideaW(t) { TWO({ Z: 0.05 * pr(t, LN.n07.start, LN.n07.end) }); scene(t, {}, { ...EN.eureka, arms: MARB, marbles: 6 }); },
  pourC(t) { BOXC({ z: 2.2 }); const op = t > CUE.balls; scene(t, {}, { ...EMO(EN.proud, { grin: 0.5 }), arms: op ? MARBO : MARB, marbles: op ? 0 : 6 }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n07.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n07.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('БЛ*ТЬ', t, CUE.mat, 27965, 380, 170, -0.04); },
  lostT(t) { TOM(2.4); scene(t, { ...ET.facepalm }, null); if (t > CUE.lost) { push(540, 420, popK(t, CUE.lost, 0.3), 0.03); ransom('ШАРИКИ ПОТЕРЯЛ', 0, 0, 96, 27968, { reveal: 1, pop: true }); pop(); } },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6;                                                 // Том уносит котлету; петля — снова открытая коробка
    scene(t, back ? { ...ET.hunt, lk: [0.2, -1] } : { ...ET.smug }, back ? { ...EN.naive, arms: BOXH } : { ...ex(t, [[0, EN.sad], [CUE.patty, EMO(EN.shock, { lk: [0.9, 0.3] })]]), arms: t > CUE.patty ? POINTTV : REST });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 27970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО ВЕРИТ РЕКЛАМЕ', 0, 0, 80, 27971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
