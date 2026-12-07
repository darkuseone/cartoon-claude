/* Эп. 33 «У рыбки память 3 секунды?» — сцены по эталону ep29. Вечерняя комната, аквариум на комоде.
   Мини-сюжет: Том час гипнотизирует рыбку, лапа на стекле — рыбка прячется в замок → «три секунды — это у тебя, а рыбка меня запомнила» →
   рычаг в Плимуте, звук в Израиле → «а я пароль от вай-фая не помню» → не стучать, кормить в одно время → «научу её приносить пульт» (Никита с пультом) →
   «…Сука. Она в аквариуме, гений» (крупно — рыбка смотрит в камеру) → финал: рыбка подплывает к стеклу и смотрит Тому в глаза. Петля — снова прячется. */
frame = frame25;
const CUE = {
  fish: Wd('n01', 1), hour0: Wd('n01', 7), mem: Wd('n01', 15), sec3: Wd('n01', 16), you: Wd('t01', 4), remembered: Wd('t01', 8), first: Wd('t01', 10),
  justfish: Wd('n02', 4), plym: Wd('t02', 1), lever: Wd('t02', 5), hour: Wd('t02', 15), came: Wd('t02', 20), clock: Wd('n03', 3),
  israel: Wd('t03', 2), sound: Wd('t03', 5), sea: Wd('t03', 8), months: Wd('t03', 13), five: Wd('n04', 0), wifi: Wd('n04', 6),
  glass: Wd('t04', 2), time: Wd('t04', 6), remembers: Wd('t04', 11), you2: Wd('t04', 12), idea: Wd('n05', 0), remote: Wd('n05', 6),
  mat: Wd('t05', 0), tank: Wd('t05', 3), genius: Wd('t05', 4), sub: Wd('t06', 0), remembers2: Wd('t06', 4), loop: LN.t06.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.sec3, 0.25, 6], [CUE.you, 0.25, 6], [CUE.clock, 0.3, 8], [CUE.months, 0.3, 8], [CUE.wifi, 0.25, 6], [CUE.mat, 0.5, 16], [CUE.genius, 0.25, 6]];
const EP = { title: ['ПАМЯТЬ РЫБКИ', '3 СЕКУНДЫ?'], cens: { '…Сука.': '…С*КА.' },
  hot: /^(рыбку|том|память|три|секунды|тебя|запомнила|плимуте|рычаг|час|часы|израиле|звук|кормёжка|море|четыре-пять|месяцев|пароль|вай-фая|стеклу|стучи|корми|время|запоминает|пульт|аквариуме|гений|помнит)/i,
  hideMat: [['t05', '…Сука', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.07, bri: 1.03 };
const TOMP = { x: 960, y: DRESS - 239, s: 0.62 }, NIKX = 330, NIKS = 0.95, NY = 1041;
const FOOD = { l: [-60, 200, 'open'], r: [150, 70, 'fist'] }, OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, HEAD = { l: [-120, -60, 'open'], r: [120, -60, 'open'] };
const REMOTE = { l: [-60, 200, 'open'], r: [220, -20, 'fist'] }, REST = { l: [-60, 200, 'open'], r: [110, 190, 'fist'] };
const HIDE = { x: 110, y: -80, flip: false, lk: 1 };
function fishAt(t) {                                                    // где рыбка: прячется в замок от лапы Тома, в финале — к стеклу, смотрит на Тома
  if (t > CUE.loop - 0.6 || t < LN.t01.start || (t >= LN.n02.start && t < LN.t02.start)) return HIDE;
  if (t >= CUE.tank - 0.3 && t < LN.t06.start) return { x: 0, y: -150, flip: true, lk: -1 };
  if (t >= LN.t06.start) { const k = sm(pr(t, LN.t06.start, LN.t06.start + 1)); return { x: lerp(0, 150, k), y: -160, flip: false, lk: 1 }; }
  return null;
}
function tomLife(t) {
  const L = {};
  if (t < LN.t01.start || (t >= LN.n02.start && t < LN.t02.start) || t > CUE.loop - 0.6) Object.assign(L, ET.hunt, { flip: true, paw: 1, pawX: 230 + 10 * Math.sin(t * 6), pawY: 120, lk: [0.9, 0.4], jaw: 0.12 + 0.12 * Math.abs(Math.sin(t * 26)) });
  if (t >= LN.n03.start && t < LN.t03.start) Object.assign(L, ET.eyeroll);
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });
  if (t >= LN.n05.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.3] });
  if (t >= LN.t06.start + 0.6 && t < CUE.loop - 0.6) Object.assign(L, ET.alarm, { flip: true, lk: [0.9, 0.3] });                              // рыбка смотрит на него — ему не по себе
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t);
  plane(0, 2.4, () => sunsetCity(t));
  plane(1, 1.35, () => fishWall(t));
  plane(2, 1.0, () => {
    fishMid(t, { fish: fishAt(t) });
    const n = nikO ? { arms: FOOD, legs: 'sit', ...nikO } : null;
    if (n) { const br = breathe(t, 2, 0.8), P = { x: NIKX + (n.dx ?? 0), y: NY, s: NIKS };
      layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n });
        const [hx, hy] = nikHand(P, n.arms.r); if (n.item === 'food') fishFood(hx + 10, hy + 30, 0.7, 0.2); if (n.item === 'remote') { push(hx, hy - 20, 1, -0.4); rectP(-16, -60, 32, 120, '#2a2a30', { seed: 33600, lw: 2 }); [-30, 0, 30].forEach(y => dot(0, y, 6, '#c8343c')); pop(); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(40,20,30,0.4)' }); }
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * (life.jaw ? 4 : 1.6)) * 0.6, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(40,20,30,0.4)' }); }
  });
  onPlane(1.0, () => fishLight(t));
  if (o.fg !== false) plane(3, 0.6, () => fishFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 100, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 650, 1060, o.z ?? 1.25, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(650, 1080, 1.15, { dof: 5, ...o });
const TANKC = (o = {}) => cam25(TANKX, DRESS - 140, o.z ?? 2.6, { dof: 7, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [CUE.mem - 0.3, 'tankHide'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikNo', 'whip'], [LN.t02.start - 0.05, 'leverI', 'iris'],
  [LN.n03.start - 0.05, 'nikClock', 'whip'], [LN.t03.start - 0.05, 'seaI', 'iris'], [LN.n04.start - 0.05, 'nikWifi', 'whip'], [LN.t04.start - 0.05, 'careI', 'flash'],
  [LN.n05.start - 0.05, 'ideaW', 'whip'], [LN.n05.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.tank - 0.3, 'tankC', 'whip'], [LN.t06.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.1 * sm(pr(t, 0.3, CUE.mem)), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.proud, { lk: [0.9, -0.1] })], [CUE.fish + 0.4, EMO(EN.dismiss, { lk: [0.9, -0.1] })]]), arms: FOOD, item: 'food' }); },
  tankHide(t) { TANKC({ z: 2.3, Z: 0.08 * pr(t, CUE.mem - 0.3, LN.n01.end) }); scene(t, { ...ET.hunt }, null); slam('3 СЕКУНДЫ', t, CUE.sec3, 33948, 400, 120, -0.03); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.smug }, null); slam('ЭТО У ТЕБЯ', t, CUE.you - 0.2, 33950, 420, 120, 0.03); },
  nikNo(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...EN.dismiss, arms: FOOD, item: 'food' }); },
  leverI: ins(leverIns, { hand: 0.5 }),
  nikClock(t) { NIK(lerp(2.0, 2.3, pr(t, LN.n03.start, LN.n03.end)), { shake: shakeAt(t) }); scene(t, null, { ...EN.shock, arms: HEAD }); slam('ЧАСЫ?!', t, CUE.clock, 33955, 420, 150, -0.03); },
  seaI: ins(seaIns, { hand: 0.5 }),
  nikWifi(t) { NIK(lerp(2.1, 2.4, pr(t, LN.n04.start, LN.n04.end))); scene(t, null, { ...EN.sad, arms: REST }); },
  careI: ins(careIns, { hand: 0.5 }),
  ideaW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, {}, { ...EN.eureka, arms: t > CUE.remote - 0.6 ? REMOTE : FOOD, item: t > CUE.remote - 0.6 ? 'remote' : 'food' }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n05.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n05.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('С*КА', t, CUE.mat, 33965, 380, 170, -0.04); },
  tankC(t) { TANKC({ Z: 0.1 * pr(t, CUE.tank - 0.3, LN.t05.end) }); scene(t, { ...ET.deadpan }, null); slam('ОНА В АКВАРИУМЕ', t, CUE.tank, 33968, 420, 90, 0.03); },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6;
    scene(t, {}, back ? { ...EMO(EN.proud, { lk: [0.9, -0.1] }), arms: FOOD, item: 'food' } : { ...EN.confused, arms: REMOTE, item: 'remote' });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 33970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('У КОГО ЕСТЬ РЫБКА', 0, 0, 80, 33971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
