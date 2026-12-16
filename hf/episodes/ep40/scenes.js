/* Эп. 40 «Кот ест ёлку — заболел?» — сцены по эталону ep29. Гостиная 31 декабря, поздний вечер.
   Мини-сюжет: Том на пуфе жуёт нижнюю ветку ёлки → Никита в панике хватает переноску «ВЕТКЛИНИКА» → «я не болею, я пасусь» →
   «кошки едят траву, когда плохо, все знают» → опрос ~2000 кошек: больными почти никто → «но тебя же тошнит» (Том лапой гоняет шар на ёлке) →
   1 из 4, молодые жуют чаще и тошнит реже — инстинкт → «зачем жевать» (Том охотится на гирлянду) → паразиты, посади овёс, хвоя раздражает →
   «куплю букет лилий!» (приложение доставки цветов) → «…Сука, только попробуй» → лилии смертельны, даже пыльца →
   «ёлку я больше не жую. Я её сейчас уроню» — Том толкает ёлку лапой, ёлка падает. Петля — снова жуёт ёлку. */
frame = frame25;
const CUE = {
  chew: Wd('n01', 1), vet: Wd('n01', 8), nobol: Wd('t01', 2), pasus: Wd('t01', 4), grass: Wd('n02', 3), know: Wd('n02', 9),
  survey: Wd('t02', 5), n2000: Wd('t02', 7), before: Wd('t02', 10), never: Wd('t02', 17), nausea: Wd('n03', 4),
  fourth: Wd('t03', 3), young: Wd('t03', 5), more: Wd('t03', 9), less: Wd('t03', 14), inst: Wd('t03', 16), why: Wd('n04', 3),
  para: Wd('t04', 7), oat: Wd('t04', 12), pine: Wd('t04', 13), green: Wd('n05', 4), buy: Wd('n05', 5), lily0: Wd('n05', 8),
  mat: Wd('t05', 0), lily: Wd('t05', 3), pollen: Wd('t05', 8), sub: Wd('t06', 0), notchew: Wd('t06', 7), drop: Wd('t06', 11), loop: LN.t06.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[0.1, 0.4, 10], [CUE.vet, 0.3, 8], [CUE.pasus, 0.25, 6], [CUE.inst, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.drop + 0.68, 0.6, 18]];
const EP = { title: ['КОТ ЕСТ ЁЛКУ', 'ЗАБОЛЕЛ?'], cens: { '…Сука,': '…С*КА,' },
  hot: /^(жуёт|ёлку|заболел|ветклинику|пасусь|траву|плохо|учёные|двух|тысяч|больными|никто|тошнит|четвёртого|молодые|чаще|реже|инстинкт|паразитов|овёс|хвоя|желудок|зелень|лилий|лилии|смертельны|пыльца|уроню)/i,
  hideMat: [['t05', '…Сука,', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.07, bri: 1.03 };
const TOMP = { x: 980, y: POUF - 239, s: 0.62, flip: true }, NIKX = 200, NIKS = 0.95, NY = FLOOR - 483;
const PANIC = { l: [-150, -60, 'open'], r: [170, 140, 'fist'] }, CARRY = { l: [-90, 190, 'open'], r: [150, 220, 'fist'] }, POINT = { l: [-90, 190, 'open'], r: [190, 60, 'point'] };
const OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, PHONE = { l: [-90, 190, 'open'], r: [110, 40, 'phone'] }, SHOW = { l: [-90, 190, 'open'], r: [180, 120, 'open'] }, HEADS = { l: [-120, -60, 'open'], r: [120, -60, 'open'] };
function tomLife(t) {
  const L = {};
  if (t < LN.n02.start) Object.assign(L, { chew: 1, lid: 0.5, lk: [0.7, 0.2], tilt: 0.08 });                                                                  // жуёт ветку
  if (t >= LN.n03.start && t < LN.t03.start) { const k = Math.abs(Math.sin((t - LN.n03.start) * 4)); Object.assign(L, ET.hunt, { lk: [0.9, 0.4], paw: k, pawX: 177, pawY: 111, ball: 0.5 * Math.sin((t - LN.n03.start) * 4) }); }   // гоняет шар
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, ET.hunt, { lk: [0.6 + 0.3 * Math.sin(t * 5), -0.9] });                                             // охота на мигающую гирлянду
  if (t >= LN.n05.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [0.9, 0.2] });
  if (t >= CUE.notchew - 0.2 && t < CUE.loop) Object.assign(L, { lk: [0.9, -0.3], paw: sm(pr(t, CUE.drop - 0.2, CUE.drop + 0.15)), pawX: 240, pawY: 150, tilt: 0.1 * sm(pr(t, CUE.drop - 0.2, CUE.drop + 0.15)) });   // толкает ёлку
  return L;
}
const treeRot = t => { const k = pr(t, CUE.drop + 0.1, CUE.drop + 0.7), a = t - CUE.drop - 0.7; return -0.75 * k * k + (a > 0 ? 0.06 * Math.sin(a * 20) * Math.exp(-a * 6) : 0); };   // падает влево — на стол и Никиту, отскок
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t), rot = treeRot(t);
  plane(0, 2.4, () => winterYard(t));
  plane(1, 1.35, () => livingWall(t));
  plane(2, 1.0, () => {
    livingRoom(t, { carrierFloor: t < CUE.vet - 0.2 }); poufP();
    const tree = () => yolkaP(TREEX, t, { rot, ball: LF.ball ?? 0.05 * Math.sin(t * 2) }); if (rot > -0.3) tree(); giftsP(t);
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); let m = tk.m; if (life.chew && !(m && m.talking)) m = { open: 0.12 + 0.12 * Math.sin(t * 14), round: 0.1 };
        tom({ ...TOMP, t, tailK: Math.sin(t * 1.4) * 0.5, ...tomO, ...life, m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 });
        if (life.chew && rot === 0) chewBranch(850, 1176, TOMP.x - 14, TOMP.y + 92, t); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(30,10,30,0.4)' }); }
    const n = nikO ? { arms: CARRY, legs: 'stand', ...nikO } : null, P = { x: NIKX + (n?.dx ?? 0), y: NY, s: NIKS };
    if (n) { const br = breathe(t, 2, n.pant ? 3 : 0.8); layer(() => { const tk = talk('nikita', t);
      nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n });
      if (n.carrier) { const [hx, hy] = nikHand(P, n.arms.r); vetCarrier(hx, hy + 24, 0.55); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(30,10,30,0.4)' }); }
    if (rot <= -0.3) layer(tree, { sx: 10, sy: 14, sb: 20, sc: 'rgba(30,10,30,0.45)' });                       // упавшая ёлка — поверх Никиты
  });
  onPlane(1.0, () => livingLight(t));
  if (o.fg !== false) plane(3, 0.6, () => bowlFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 130, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 640, 1170, o.z ?? 1.12, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(610, 1100, 0.93, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });
function flowerApp(t) {                                              // экран приложения доставки цветов
  rectP(-96, -190, 192, 380, '#fff4f8', { seed: 40800, line: false, tex: false }); rectP(-96, -190, 192, 46, '#e8428a', { seed: 40801, line: false, tex: false });
  txt('ЦВЕТЫ 24/7', 0, -158, 22, { font: 'Inter Black', col: '#ffffff', maxW: 170 }); lilyP(0, -40, 0.5, 0); txt('БУКЕТ ЛИЛИЙ', 0, 70, 20, { font: 'Inter Black', col: '#1c1512', maxW: 170 });
  txt('$39', 0, 106, 30, { font: 'Inter Black', col: '#e8428a' }); const pu = 1 + 0.06 * Math.sin(t * 10); push(0, 150, pu); rectP(-70, -20, 140, 40, '#3aa85a', { seed: 40802, lw: 1.4 }); txt('КУПИТЬ', 0, 8, 20, { font: 'Inter Black', col: '#ffffff' }); pop(); }

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikB', 'whip'], [LN.t02.start - 0.05, 'surveyI', 'iris'],
  [LN.n03.start - 0.05, 'ballW', 'whip'], [LN.t03.start - 0.05, 'vomitI', 'flash'], [LN.n04.start - 0.05, 'twoQ', 'whip'], [LN.t04.start - 0.05, 'doI', 'iris'],
  [LN.n05.start - 0.05, 'ideaN', 'whip'], [LN.n05.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.lily - 0.15, 'lilyI', 'flash'], [LN.t06.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.08 * sm(pr(t, 0.4, LN.n01.end)), shake: shakeAt(t) }); const grab = t > CUE.vet - 0.2;
    scene(t, {}, { ...EMO(EN.panic, { lk: [0.8, 0.1] }), arms: grab ? CARRY : PANIC, carrier: grab, pant: 1, dx: -60 * (1 - sm(pr(t, 0, 0.4))) }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan }, null, { fg: false }); slam('Я ПАСУСЬ', t, CUE.pasus, 40950, 420, 130, 0.03); },
  nikB(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...ex(t, [[0, EN.proud], [CUE.know - 0.2, EMO(EN.smug, { lk: [0.8, 0.1] })]]), arms: CARRY, carrier: true }, { fg: false }); },
  surveyI: ins(surveyIns, { hand: 0.5 }),
  ballW(t) { TWO({ Z: 0.05 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, {}, { ...ex(t, [[0, EN.outrage], [CUE.nausea - 0.2, EMO(EN.eww, { lk: [0.9, 0.1] })]]), arms: POINT }); },
  vomitI: ins(vomitIns, { hand: 0.5 }),
  twoQ(t) { TWO({ Z: 0.05 * pr(t, LN.n04.start, LN.n04.end) }); scene(t, {}, { ...EMO(EN.confused, { lk: [0.9, 0] }), arms: OPEN }); },
  doI: ins(doIns, { hand: 0.5 }),
  ideaN(t) { NIK(2.0, { Z: 0.06 * pr(t, LN.n05.start, LN.n05.end) }); const ph = t > CUE.buy - 0.3;
    scene(t, null, { ...ex(t, [[0, EN.eureka], [CUE.buy - 0.2, EMO(EN.smug, { lk: [0.7, 0.5] })]]), arms: ph ? SHOW : OPEN }, { fg: false });
    if (ph) phoneCut(740, 1020, 1.25 * popK(t, CUE.buy - 0.3, 0.3), 0.08, { screen: () => flowerApp(t) }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n05.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n05.end, CUE.mat) }); scene(t, { ...ET.stare }, null, { fg: false }); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, ears: 0.7, q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('С*КА', t, CUE.mat, 40965, 380, 170, -0.04); },
  lilyI: ins(lilyIns, { hand: 0.5 }),
  final(t) { WIDE({ shake: shakeAt(t) }); const fall = t > CUE.drop + 0.2;
    scene(t, { ...ex(t, [[0, ET.smug], [CUE.notchew, ET.sneaky]]) }, { ...ex(t, [[0, EMO(EN.worried, { lk: [0.9, 0.1] })], [CUE.drop + 0.2, EMO(EN.horror, { lk: [0.9, -0.2] })]]), arms: fall ? HEADS : PHONE, phoneLit: !fall });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 40970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('ЧЕЙ КОТ ЖУЁТ ЁЛКУ', 0, 0, 70, 40971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
