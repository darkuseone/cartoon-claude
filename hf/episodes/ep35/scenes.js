/* Эп. 35 «Мы используем 10 % мозга?» — сцены по эталону ep29. Пустой ночной кинозал после сеанса.
   Мини-сюжет: Никита в восторге от фильма про «100 % мозга», жуёт попкорн; Том на спинке соседнего кресла таскает попкорн →
   «ты уже пользуешься всеми — просто результат такой» → 2 % веса и 20 % энергии → томограф: работает почти всё, даже во сне →
   Том сталкивает стакан с газировкой (кот!) → «автора не нашли — это называется миф» → «учиться больше не надо!» → «…Блять. Сто процентов от нуля — это ноль» →
   финал: Том доедает попкорн из ведра Никиты. Петля — снова восторг. */
frame = frame25;
const CUE = {
  film: Wd('n01', 1), p100: Wd('n01', 4), genius: Wd('n01', 9), ten: Wd('n01', 14), never: Wd('t01', 0), all0: Wd('t01', 4), result: Wd('t01', 6),
  say: Wd('n02', 3), tenP: Wd('n02', 4), w2: Wd('t02', 3), e20: Wd('t02', 8), ballast: Wd('t02', 12), sleepQ: Wd('n03', 4),
  tomo: Wd('t03', 3), all: Wd('t03', 6), sleep: Wd('t03', 10), where: Wd('n04', 1), wrong: Wd('t04', 2), author: Wd('t04', 8), myth: Wd('t04', 15),
  idea: Wd('n05', 0), noStudy: Wd('n05', 7), mat: Wd('t05', 0), zero: Wd('t05', 1), sub: Wd('t06', 0), percent: Wd('t06', 5), loop: LN.t06.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.genius, 0.25, 6], [CUE.result, 0.3, 8], [CUE.tenP, 0.25, 6], [CUE.e20, 0.3, 8], [CUE.where + 0.6, 0.3, 8], [CUE.myth, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.zero + 1.6, 0.3, 8]];
const EP = { title: ['МЫ ИСПОЛЬЗУЕМ', '10 % МОЗГА?'], cens: { '…Блять.': '…БЛ*ТЬ.' },
  hot: /^(фильм|сто|процентов|мозга|гением|десятью|всеми|результат|десять|мозг|двух|пятую|энергии|балласта|спят|томографе|сутки|области|сне|повторили|автора|миф|учиться|нуля|ноль|проценты)/i,
  hideMat: [['t05', '…Блять', CUE.mat]] };
const GRADE = { sat: 1.25, con: 1.1, bri: 1.03 };
const TOMP = { x: 820, y: BACK - 239, s: 0.62 }, NIKX = 300, NIKS = 0.95, NY = 1041;
const EAT = t => ({ l: [-30, 180, 'fist'], r: [50, lerp(170, 75, Math.max(0, Math.sin(t * 2.6))), 'fist'] });
const OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, HEAD = { l: [-120, -60, 'open'], r: [120, -60, 'open'] }, HOLD = { l: [-30, 180, 'fist'], r: [110, 170, 'fist'] };
const cupDown = t => t > CUE.where + 0.6 && t < CUE.loop - 0.6;
function tomLife(t) {
  const L = {};
  if (t < LN.t01.start || t > CUE.loop - 0.6) Object.assign(L, ET.sneaky, { flip: true, paw: Math.sin(t * 1.8) > 0.2 ? 1 : 0, pawX: 240, pawY: 160, lk: [0.9, 0.5] });   // тянется к попкорну
  if (t >= LN.n02.start && t < LN.t02.start) Object.assign(L, { lid: 0.5, jaw: Math.abs(Math.sin(t * 12)) * 0.3, smirk: 0.2 });                                 // жуёт трофейный попкорн
  if (t >= LN.n03.start && t < LN.t03.start) Object.assign(L, ET.eyeroll);
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, ET.sneaky, { flip: true, paw: 1, pawX: 200 + 60 * sm(pr(t, LN.n04.start, CUE.where + 0.6)), pawY: 150, lk: [0.9, 0.6] });   // сталкивает стакан
  if (t >= LN.n05.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.3] });
  if (t >= LN.t06.start + 0.4 && t < CUE.loop - 0.6) Object.assign(L, { lid: 0.4, smirk: 0.8, jaw: Math.abs(Math.sin(t * 12)) * 0.3, flip: true, paw: 1, pawX: 260, pawY: 170, lk: [0.9, 0.6] });   // доедает попкорн
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t);
  plane(0, 2.4, () => cinemaScreen(t));
  plane(1, 1.35, () => cinemaHall(t));
  plane(2, 1.0, () => {
    heroRow(t, { cup: !cupDown(t) });
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.6) * 0.5, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,5,20,0.5)' }); }
    const n = nikO ? { arms: HOLD, legs: 'sit', ...nikO } : null;
    if (n) { const br = breathe(t, 2, 0.8), P = { x: NIKX + (n.dx ?? 0), y: NY, s: NIKS };
      layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n });
        if (n.bucket !== false) { const [lx, ly] = nikHand(P, n.arms.l); popcornBucket(lx + 50, ly + 190, 0.8, t); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,5,20,0.5)' }); }
  });
  onPlane(1.0, () => cinemaLight(t));
  if (o.fg !== false) plane(3, 0.6, () => rowFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 100, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 580, 1040, o.z ?? 1.35, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(580, 1020, 1.25, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikNo', 'whip'], [LN.t02.start - 0.05, 'energyI', 'iris'],
  [LN.n03.start - 0.05, 'nikSleep', 'whip'], [LN.t03.start - 0.05, 'scanI', 'iris'], [LN.n04.start - 0.05, 'cupW', 'whip'], [LN.t04.start - 0.05, 'mythI', 'flash'],
  [LN.n05.start - 0.05, 'ideaW', 'whip'], [LN.n05.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.zero - 0.2, 'zeroT', 'whip'], [LN.t06.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.1 * sm(pr(t, 0.3, CUE.ten)), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.awe, { lk: [0.2, -0.8] })], [CUE.ten, EMO(EN.eureka, { lk: [0.7, -0.2] })]]), arms: EAT(t) }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan }, null); slam('РЕЗУЛЬТАТ ТАКОЙ', t, CUE.result, 34950 + 1000, 420, 96, 0.03); },
  nikNo(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...EN.outrage, arms: HOLD }); },
  energyI: ins(energyIns, { hand: 0.5 }),
  nikSleep(t) { NIK(2.0); scene(t, null, { ...EN.naive, arms: EAT(t) }); },
  scanI: ins(scanIns, { hand: 0.5 }),
  cupW(t) { TWO({ Z: 0.05 * pr(t, LN.n04.start, LN.n04.end), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EN.confused], [CUE.where + 0.7, EMO(EN.shock, { lk: [0.9, 0.6] })]]), arms: HOLD }); },
  mythI: ins(mythIns, { hand: 0.5 }),
  ideaW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, {}, { ...EN.eureka, arms: OPEN, bucket: false }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n05.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n05.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('БЛ*ТЬ', t, CUE.mat, 35965, 380, 170, -0.04); },
  zeroT(t) { TOM(2.4); scene(t, { ...ET.facepalm }, null); if (t > CUE.zero + 1.6) { push(540, 420, popK(t, CUE.zero + 1.6, 0.3), 0.03); ransom('100 % ОТ 0 = 0', 0, 0, 110, 35968, { reveal: 1, pop: true }); pop(); } },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6;
    scene(t, {}, back ? { ...EMO(EN.awe, { lk: [0.2, -0.8] }), arms: EAT(t) } : { ...ex(t, [[0, EN.sad], [LN.t06.start + 0.8, EMO(EN.outrage, { lk: [0.9, 0.2] })]]), arms: HOLD });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 35970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО ВЕРИТ В 10 %', 0, 0, 84, 35971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
