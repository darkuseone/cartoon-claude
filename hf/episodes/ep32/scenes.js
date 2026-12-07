/* Эп. 32 «Хрустеть пальцами — будет артрит?» — сцены по эталону ep29 (одобрен владельцем). Ночная прачечная, 2:15.
   Мини-сюжет: Никита хрустит пальцами — Тома на тёплой стиралке каждый хруст будит (ухо дёргается) → «60 лет хрустел только левой» →
   Никита в ужасе смотрит на свою левую → опыт доктора Ангера → МРТ: пузырь в суставе → можно, если не болит → «буду хрустеть левой, правую сберегу»
   (прячет правую в карман) → «…Блять. Он науку делал» (фейспалм) → «хрусти тише — я сплю». Петля — снова хруст. */
frame = frame25;
const CUE = {
  crack: Wd('n01', 0), arth: Wd('n01', 6), bent: Wd('n01', 8), doctor: Wd('t01', 1), self: Wd('t01', 5), y60: Wd('t01', 6), left0: Wd('t01', 12),
  only: Wd('n02', 0), why: Wd('n02', 3), left: Wd('t02', 1), compare: Wd('t02', 4), noarth: Wd('t02', 8), ig: Wd('t02', 17), bones: Wd('n03', 3),
  fluid: Wd('t03', 3), pull: Wd('t03', 4), apart: Wd('t03', 8), bubble: Wd('t03', 13), mri: Wd('t03', 21), can: Wd('n04', 3),
  one: Wd('t04', 0), nopain: Wd('t04', 6), doc2: Wd('t04', 12), idea: Wd('n05', 0), right: Wd('n05', 6), old: Wd('n05', 9),
  mat: Wd('t05', 0), science: Wd('t05', 6), sub: Wd('t06', 0), quiet: Wd('t06', 4), sleep: Wd('t06', 6), loop: LN.t06.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const POPS = [0.35, 0.75, 1.15, CUE.bones - 0.4, CUE.bones - 0.1, CUE.idea - 0.3, CUE.sleep + 0.3];             // моменты хруста (звук + ухо Тома)
const SHAKES = [[CUE.y60, 0.25, 6], [CUE.why, 0.3, 8], [CUE.noarth, 0.25, 6], [CUE.bubble, 0.25, 8], [CUE.mat, 0.5, 16], [CUE.science, 0.25, 6]];
const EP = { title: ['ХРУСТЕТЬ', 'ПАЛЬЦАМИ?'], cens: { '…Блять.': '…БЛ*ТЬ.' },
  hot: /^(хрущу|артрит|скрючит|врач|шестьдесят|левой|правая|сравнения|артрита|шнобелевскую|кости|жидкость|пузырь|томограф|хрустеть|одном|болит|врачу|правую|старость|науку|хрусти|тише)/i,
  hideMat: [['t05', '…Блять', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.07, bri: 1.03 };
const TOMP = { x: 870, y: WASH - 239, s: 0.62 }, NIKX = 320, NIKS = 0.95, NY = 1041;
const CRACK = t => ({ l: [20, 150 + 6 * Math.sin(t * 14), 'fist'], r: [80, 140 - 6 * Math.sin(t * 14), 'open'] });
const LEFTUP = { l: [-150, -110, 'open'], r: [110, 190, 'fist'] }, OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, HEAD = { l: [-120, -60, 'open'], r: [120, -60, 'open'] };
const SAVE = { l: [-120, -100, 'fist'], r: [40, 230, 'fist'] }, REST = { l: [-60, 200, 'open'], r: [110, 190, 'fist'] };
const lastPop = t => { let p = -1e9; for (const x of POPS) if (t >= x) p = x; return p; };
function tomLife(t) {
  const L = {}, tw = t - lastPop(t) < 0.35;                                                                                // хруст — ухо дёргается, глаз приоткрывается
  if (t < LN.t01.start || t > CUE.sleep - 0.2) Object.assign(L, { lid: tw ? 0.55 : 1, ears: tw ? 0.7 : 0.2, smirk: 0, brow: tw ? -0.5 : 0, bob: Math.sin(t * 40) * 1.5 });   // спит на вибрирующей стиралке
  if (t >= LN.n03.start && t < LN.t03.start) Object.assign(L, ET.disgust, { ears: tw ? 0.9 : 0.5 });
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });
  if (t >= LN.n05.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.3] });
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t);
  plane(0, 2.4, () => wetStreet(t));
  plane(1, 1.35, () => laundryWall(t));
  plane(2, 1.0, () => {
    laundryMid(t);
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.2) * 0.4, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob + (life.bob ?? 0), tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,20,40,0.4)' }); }
    const n = nikO ? { arms: REST, legs: 'sit', ...nikO } : null;
    if (n) { const br = breathe(t, 2, 0.8), P = { x: NIKX + (n.dx ?? 0), y: NY, s: NIKS };
      layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n });
        if (t - lastPop(t) < 0.2 && n.crackFx !== false) { const [hx, hy] = nikHand(P, n.arms.r); for (let i = 0; i < 3; i++) stroke([[hx + 30 + i * 6, hy - 30 - i * 14], [hx + 50 + i * 10, hy - 44 - i * 20]], '#ffd23a', 5); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,20,40,0.4)' }); }
  });
  onPlane(1.0, () => laundryLight(t));
  if (o.fg !== false) plane(3, 0.6, () => laundryFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 100, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 600, 1060, o.z ?? 1.3, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(600, 1080, 1.25, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikLeft', 'whip'], [LN.t02.start - 0.05, 'ungerI', 'iris'],
  [LN.n03.start - 0.05, 'crackW', 'whip'], [LN.t03.start - 0.05, 'mriI', 'iris'], [LN.n04.start - 0.05, 'nikCan', 'whip'], [LN.t04.start - 0.05, 'okI', 'flash'],
  [LN.n05.start - 0.05, 'ideaW', 'whip'], [LN.n05.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.science - 0.2, 'sciT', 'whip'], [LN.t06.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.1 * sm(pr(t, 0.3, CUE.bent)), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.dismiss, { lk: [0.4, 0.6] })], [CUE.arth, EMO(EN.doubt, { lk: [0.9, -0.2] })], [CUE.bent - 0.1, EN.worried]]), arms: CRACK(t) }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ex(t, [[0, { lid: 0.7, smirk: 0 }], [CUE.self, ET.deadpan]]) }, null); slam('60 ЛЕТ', t, CUE.y60, 32950, 420, 150, 0.03); },
  nikLeft(t) { NIK(lerp(2.0, 2.3, pr(t, LN.n02.start, LN.n02.end)), { shake: shakeAt(t) }); scene(t, null, { ...EN.shock, arms: LEFTUP, lk: [-0.9, -0.6] }); },
  ungerI: ins(ungerIns, { hand: 0.5 }),
  crackW(t) { TWO(); scene(t, { ...ET.disgust }, { ...EN.confused, arms: CRACK(t) }); },
  mriI: ins(mriIns, { hand: 0.5 }),
  nikCan(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...EN.naive, arms: OPEN, crackFx: false }); },
  okI: ins(okIns, { hand: 0.5 }),
  ideaW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, {}, { ...ex(t, [[0, EN.eureka], [CUE.right, EMO(EN.smug, { lk: [0.3, 0.8] })]]), arms: t < CUE.right - 0.2 ? CRACK(t) : SAVE }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n05.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n05.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('БЛ*ТЬ', t, CUE.mat, 32965, 380, 170, -0.04); },
  sciT(t) { TOM(2.4); scene(t, { ...ET.facepalm }, null); if (t > CUE.science) { push(540, 420, popK(t, CUE.science, 0.3), 0.03); ransom('НАУКУ ДЕЛАЛ', 0, 0, 110, 32968, { reveal: 1, pop: true }); pop(); } },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6;
    scene(t, back ? {} : { ...ET.deadpan }, back ? { ...EMO(EN.dismiss, { lk: [0.4, 0.6] }), arms: CRACK(t) } : { ...ex(t, [[0, EN.sad], [CUE.sleep, EMO(EN.smug, { lk: [0.6, -0.2] })]]), arms: t > CUE.sleep ? CRACK(t) : SAVE });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 32970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО ХРУСТИТ ПАЛЬЦАМИ', 0, 0, 72, 32971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
