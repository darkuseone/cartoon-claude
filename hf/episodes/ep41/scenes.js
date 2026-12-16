/* Эп. 41 «Кофе обезвоживает?» — сцены по эталону ep29. Ночная заправка на трассе, 3:10, по дороге на дачу.
   Мини-сюжет: Никита выходит из туалета с кофе и бутылкой воды — «пятая остановка за час, каждый кофе запиваю водой, он же обезвоживает» —
   Том когтем ставит пятую палочку на чеке → «ты не обезвожен, ты перепил воды» → «кофе мочегонный!» → «бегаешь ты от литра воды» (Никита смотрит на бутылку) →
   опыт: 50 мужчин, 3 дня, 4 чашки кофе vs вода — анализы одинаковые → «значит, кофе — это вода?!» (Том смахивает крышку стакана с прилавка) →
   привыкшим почти вода; гонит только большая доза разом и у непривыкших → «сколько можно» (Том умывается) → до 400 мг ≈ 4 чашки, дальше трясучка →
   «буду пить только кофе, 8 кружек!» → «…Ёбаный ты кофеман. До Нового года не уснёшь» (у Никиты дёргается глаз) → «и да, ты опять в туалет» — Никита бежит к WC. Петля. */
frame = frame25;
const CUE = {
  fifth: Wd('n01', 0), hour: Wd('n01', 3), bottle: Wd('n01', 8), dehyd: Wd('n01', 11), notdeh: Wd('t01', 2), overdrank: Wd('t01', 4), stops: Wd('t01', 8),
  diu0: Wd('n02', 3), run: Wd('n02', 6), liter: Wd('t02', 3), sci: Wd('t02', 5), men: Wd('t02', 8), days: Wd('t02', 10), cups: Wd('t02', 13), water: Wd('t02', 20), none: Wd('t02', 23),
  voda: Wd('n03', 3), habit: Wd('t03', 1), diu: Wd('t03', 3), dose: Wd('t03', 7), rarely: Wd('t03', 15), how: Wd('n04', 1),
  mg: Wd('t04', 2), cups4: Wd('t04', 9), shake: Wd('t04', 15), only: Wd('n05', 8), eight: Wd('n05', 9),
  mat: Wd('t05', 0), newyear: Wd('t05', 5), sleep: Wd('t05', 8), sub: Wd('t06', 0), again: Wd('t06', 5), wc: Wd('t06', 7), loop: LN.t06.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.hour, 0.3, 8], [CUE.overdrank, 0.25, 6], [CUE.none, 0.3, 8], [CUE.eight, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.sleep, 0.3, 8]];
const EP = { title: ['КОФЕ', 'ОБЕЗВОЖИВАЕТ?'], cens: { '…Ёбаный': '…Ё*АНЫЙ' },
  hot: /^(пятая|остановка|кофе|воды|обезвоживает|обезвожен|перепил|мочегонный|бегаешь|литра|пятьдесят|мужчин|четыре|чашки|разницы|вода|привыкших|большой|дозы|не\b|пьёт|четырёхсот|миллиграммов|трясучка|бессонница|восемь|кружек|кофеман|уснешь|туалет)/i,
  hideMat: [['t05', '…Ёбаный', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.08, bri: 1.03 };
const TOMP = { x: 880, y: CTR - 239, s: 0.62, flip: true }, NIKX = 280, NIKS = 0.95, NY = FLOOR - 483;
const HOLD = { l: [-120, 170, 'fist'], r: [130, 170, 'fist'] }, LOOKB = { l: [-60, 80, 'fist'], r: [130, 170, 'fist'] }, POINTC = { l: [-120, 170, 'fist'], r: [190, 50, 'fist'] };
const OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, RUN = t => ({ l: [-150 + 40 * Math.sin(t * 16), 150, 'fist'], r: [150 - 40 * Math.sin(t * 16), 150, 'fist'] });
function tomLife(t) {
  const L = {};
  if (t < LN.t01.start) Object.assign(L, { lk: [0.6, 0.9], paw: sm(pr(t, 0.3, 0.7)) * (t < 2.4 ? 1 : 0), pawX: 177, pawY: 330, lid: 0.5, tally: pr(t, 0.6, 1.3) });   // когтем — пятая палочка
  if (t >= LN.n03.start && t < LN.t03.start) Object.assign(L, ET.sneaky, { lk: [0.6, 0.8], paw: sm(pr(t, LN.n03.start + 0.2, LN.n03.start + 0.55)) * (t < LN.n03.start + 1.2 ? 1 : 0), pawX: 177, pawY: 330 });   // смахивает крышку
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });                       // умывается
  if (t >= LN.n05.start && t < CUE.mat - 0.3) Object.assign(L, ET.eyeroll);
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t);
  plane(0, 2.4, () => highway(t));
  plane(1, 1.35, () => shopWall(t, { busy: o.busy }));
  plane(2, 1.0, () => {
    shopFloor(t); waterFridge(t);
    counterShop(t, { tally: t < LN.t01.start ? (LF.tally ?? 0) : 1, lid: t > LN.n03.start - 0.1 ? LN.n03.start + 0.45 : undefined });
    if (!(t > LN.n03.start + 0.95)) { if (t < LN.n03.start + 0.45) { push(770, CTR - 8); rectP(-30, -6, 60, 12, '#3a2a20', { seed: 41080, lw: 1.4 }); pop(); } }
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.4) * 0.5, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,20,40,0.35)' }); }
    counterFront(t);
    const n = nikO ? { arms: HOLD, legs: 'stand', ...nikO } : null, P = { x: NIKX + (n?.dx ?? 0), y: NY, s: NIKS };
    if (n) { const br = breathe(t, 2, 0.8); layer(() => { const tk = talk('nikita', t);
      nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n });
      if (n.cup !== false) { const [hx, hy] = nikHand(P, n.arms.r); paperCup(hx + 4, hy - 26, 0.62, (n.cupR ?? 0), { steam: t }); }
      if (n.bottle !== false) { const [lx, ly] = nikHand(P, n.arms.l); waterBottle(lx, ly - 30, 0.55, n.bottleR ?? 0, 0.3); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,20,40,0.35)' }); }
  });
  onPlane(1.0, () => shopLight(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x + 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 130, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 580, 1130, o.z ?? 1.05, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(620, 1100, 0.88, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });
function cupPyramid(t, t0) { const P = [[-150, 0], [-50, 0], [50, 0], [150, 0], [-100, -110], [0, -110], [100, -110], [0, -220]];
  P.forEach(([x, y], i) => { const k = popK(t, t0 + i * 0.08, 0.2); if (k > 0) paperCup(780 + x * 0.9, 1220 + y, 0.95 * k, (i % 2 - 0.5) * 0.06, { steam: t + i }); }); }

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikB', 'whip'], [LN.t02.start - 0.05, 'bottleW', 'whip'], [CUE.sci - 0.1, 'studyI', 'iris'],
  [LN.n03.start - 0.05, 'lidW', 'whip'], [LN.t03.start - 0.05, 'diurI', 'flash'], [LN.n04.start - 0.05, 'twoQ', 'whip'], [LN.t04.start - 0.05, 'limitI', 'iris'],
  [LN.n05.start - 0.05, 'ideaN', 'whip'], [LN.n05.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.newyear - 0.25, 'sleepN', 'whip'], [LN.t06.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.06 * sm(pr(t, 0.4, LN.n01.end)) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.proud, { lk: [0.6, 0.1] })], [CUE.bottle - 0.2, EN.naive]]), arms: t > CUE.bottle - 0.3 && t < CUE.dehyd ? LOOKB : HOLD });
    if (t > CUE.hour) { push(560, 640, popK(t, CUE.hour, 0.3), -0.03); ransom('5 ОСТАНОВОК ЗА ЧАС', 0, 0, 66, 41900, { reveal: 1 }); pop(); } },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan }, null, { fg: false }); slam('ТЫ ПЕРЕПИЛ', t, CUE.overdrank, 41950, 420, 130, 0.03); },
  nikB(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...ex(t, [[0, EN.outrage], [CUE.run - 0.2, EMO(EN.smug, { lk: [0.8, 0.1] })]]), arms: POINTC, cupR: 0.2 }, { fg: false }); },
  bottleW(t) { TWO({ Z: 0.05 * pr(t, LN.t02.start, CUE.sci) }); scene(t, { ...ET.smug, lk: [0.9, 0.1] }, { ...EMO(EN.confused, { lk: [-0.8, 0.5] }), arms: LOOKB, bottleR: -0.2 });
    slam('ЛИТР ВОДЫ', t, CUE.liter, 41955, 420, 110, -0.03); },
  studyI: ins(studyIns, { hand: 0.5 }),
  lidW(t) { TWO({ Z: 0.05 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, {}, { ...EMO(EN.awe, { lk: [0.2, -0.3] }), arms: HOLD }); },
  diurI: ins(diurIns, { hand: 0.5 }),
  twoQ(t) { TWO({ Z: 0.05 * pr(t, LN.n04.start, LN.n04.end) }); scene(t, {}, { ...EMO(EN.doubt, { lk: [0.8, 0] }), arms: HOLD }); },
  limitI: ins(limitIns, { hand: 0.5 }),
  ideaN(t) { NIK(1.9, { Z: 0.06 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, null, { ...ex(t, [[0, EN.eureka], [CUE.eight - 0.2, EMO(EN.smug, { lk: [0.7, 0.3] })]]), arms: t > CUE.only - 0.3 ? { l: [-120, 170, 'fist'], r: [150, -30, 'fist'] } : HOLD }, { fg: false });
    if (t > CUE.eight - 0.1) { cupPyramid(t, CUE.eight - 0.1); push(560, 420, popK(t, CUE.eight, 0.3), 0.03); ransom('8 КРУЖЕК В ДЕНЬ', 0, 0, 80, 41960, { reveal: 1 }); pop(); } },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n05.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n05.end, CUE.mat) }); scene(t, { ...ET.stare }, null, { fg: false }); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, ears: 0.6, q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('Ё*АНЫЙ', t, CUE.mat, 41965, 380, 160, -0.04); },
  sleepN(t) { NIK(2.1, { shake: shakeAt(t) }); const j = Math.sin(t * 45) * 0.025;
    scene(t, null, { ...EMO(EN.dread, { lk: [0.1, 0] }), lid: 0.0, arms: HOLD, tilt: j, cupR: Math.sin(t * 40) * 0.12, dx: Math.sin(t * 50) * 3 }, { fg: false });
    slam('НЕ УСНЁШЬ', t, CUE.sleep, 41968, 400, 120, 0.03); },
  final(t) { WIDE(); const go = t > CUE.again - 0.1, k = sm(pr(t, CUE.again - 0.1, CUE.loop));
    scene(t, { ...ET.smug, lk: [0.9 - 1.6 * k, 0.1] }, go ? { ...EMO(EN.panic, { lk: [-0.9, 0] }), legs: 'run', arms: RUN(t), dx: 900 * k } : { ...EMO(EN.worried, { lk: [0.9, 0.1] }), arms: HOLD }, { busy: t > CUE.loop - 0.15 });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 41970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО ЗАПИВАЕТ КОФЕ ВОДОЙ', 0, 0, 62, 41971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
