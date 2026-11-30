/* Эп. 28 «Закрывать приложения — экономит батарею?» — сцены по эталону ep12 v3 / ep26. Ночной лес, костёр.
   Мини-сюжет: 3 % → Никита смахивает всё → 2 % → Том (охотится на мотылька у фонаря): «ты их убивал» → поддержка Эпл и «Нет» →
   спит/с нуля («проснуться — дёшево, родиться ещё раз — дорого») → что жрёт: экран, фон, поиск вышки (Никита поднимает телефон к небу) →
   авиарежим, яркость, «Аккумулятор» → «буду смотреть с закрытыми глазами» → «…Блять. Наконец-то в лесу ты посмотришь на лес» (камера — на звёзды) →
   «пока два процента» — экран гаснет. Петля — снова 3 % и смахивание. */
frame = frame25;
const CUE = {
  three: Wd('n01', 0), swipe: Wd('n01', 3), two0: Wd('n01', 7), sleep: Wd('t01', 4), killed: Wd('t01', 13), everyone: Wd('n02', 1), swiped: Wd('n02', 4),
  apple: Wd('t02', 0), only: Wd('t02', 5), hung: Wd('t02', 8), question: Wd('t02', 15), no: Wd('t02', 22), worse: Wd('n03', 3),
  wake: Wd('t03', 3), zero: Wd('t03', 6), me: Wd('t03', 10), born: Wd('t03', 15), eats: Wd('n04', 3),
  one: Wd('t04', 0), two: Wd('t04', 2), three3: Wd('t04', 12), tower: Wd('t04', 19), poor: Wd('n05', 0), needed: Wd('n05', 5),
  plane: Wd('t05', 3), bright: Wd('t05', 4), saver: Wd('t05', 6), settings: Wd('t05', 12), eat: Wd('t05', 15),
  idea: Wd('n06', 0), closed: Wd('n06', 11), mat: Wd('t06', 0), forest: Wd('t06', 7), sub: Wd('t07', 0), pct: Wd('t07', 3), loop: LN.t07.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.two0, 0.35, 10], [CUE.killed, 0.25, 6], [CUE.no, 0.3, 8], [CUE.born, 0.25, 6], [CUE.eats, 0.3, 8], [CUE.tower, 0.25, 6], [CUE.mat, 0.5, 16], [CUE.pct, 0.3, 8]];
const EP = { title: ['ЗАКРЫВАТЬ', 'ПРИЛОЖЕНИЯ?'], cens: { '…Блять.': '…БЛ*ТЬ.' },
  hot: /^(три|процента|закрыл|два|спят|ничего|убивал|смахнул|эпл|зависло|нет|спячки|нуля|заново|дёшево|дорого|жрёт|экран|навигация|фоне|связи|вышку|авиарежим|яркость|энергосбережение|аккумулятор|съел|закрытыми|глазами|лес)/i,
  hideMat: [['t06', '…Блять', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.08, bri: 1.03 };
const TOMP = { x: 890, y: STUMP - 239, s: 0.62 }, NIKX = 300, NIKS = 0.95, NY = 1041;
const PH = { l: [-60, 210, 'open'], r: [150, 50, 'fist'] }, UP = { l: [-60, 210, 'open'], r: [150, -220, 'fist'] }, FACE = { l: [-60, 210, 'open'], r: [60, -60, 'fist'] };
const OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] };
const swipe = t => ({ l: [70 + 80 * (0.5 + 0.5 * Math.sin(t * 9)), 60, 'point'], r: [150, 50, 'fist'], lk: [0.6, 0.8] });
function pctAt(t) { if (t > CUE.loop - 0.6) return 3; if (t > CUE.two0) return 2; return 3; }
function tomLife(t) {
  const L = {}, a = t * 3.1, mx = 900 + Math.cos(a) * 80, my = 640 + Math.sin(a * 1.7) * 50, lk = [clamp((mx - TOMP.x) / 120, -1, 1), -1];
  if (t < LN.t01.start || (t >= LN.n02.start && t < LN.t02.start) || t > CUE.loop - 0.6) Object.assign(L, ET.hunt, { lk, paw: Math.sin(t * 2.3) > 0.6 ? 1 : 0, pawX: 120, pawY: -120 });   // охота на мотылька
  if (t >= LN.n03.start && t < LN.t03.start) Object.assign(L, ET.bliss);                                                                  // греется у костра
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });
  if (t >= LN.n05.start && t < LN.t05.start) Object.assign(L, { lid: 0.35, lk: [0.1, -1], smirk: 0.2 });                                // смотрит на звёзды
  if (t >= LN.n06.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.3] });
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t);
  plane(0, 2.4, () => nightSky(t));
  plane(1, 1.35, () => forestMid(t));
  plane(2, 1.0, () => {
    campMid(t);
    const n = nikO ? { arms: PH, legs: 'sit', ...nikO } : null;
    if (n) { const br = breathe(t, 2, 0.8), P = { x: NIKX + (n.dx ?? 0), y: NY, s: NIKS };
      layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, phoneLit: n.lit !== false, ...n });
        if (n.screen !== false) { const [hx, hy] = nikHand(P, n.arms.r); tinyPhone(hx, hy - 34 * NIKS, 0.55, n.pct ?? pctAt(t), t, { lit: n.lit, apps: n.apps }); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(5,8,20,0.5)' }); }
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.6) * 0.5, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(5,8,20,0.5)' }); }
  });
  onPlane(1.0, () => campLight(t));
  if (o.fg !== false) plane(3, 0.6, () => campFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 30, NY + 100, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 600, 1110, o.z ?? 1.3, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(600, 1150, 1.28, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  if (o.zoom) { const [zx, zy, zz] = o.zoom; push(540, 960, zz); push(-zx, -zy); } push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); if (o.zoom) { pop(); pop(); } }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [CUE.two0 - 0.25, 'phoneC'], [LN.t01.start + 0.4, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikDef', 'whip'], [LN.t02.start - 0.05, 'appleI', 'iris'],
  [LN.n03.start - 0.05, 'confW', 'whip'], [LN.t03.start - 0.05, 'sleepI', 'iris'], [CUE.me - 0.15, 'tomBorn', 'whip'], [LN.n04.start - 0.05, 'nikPanic', 'whip'], [LN.t04.start - 0.05, 'drainI', 'flash'],
  [LN.n05.start - 0.05, 'nikUp', 'whip'], [LN.t05.start - 0.05, 'tipsI', 'iris'], [LN.n06.start - 0.05, 'ideaW', 'whip'], [CUE.closed - 0.2, 'nikClosed'], [LN.n06.end + 0.06, 'stare'],
  [CUE.mat - 0.15, 'mat'], [CUE.forest - 0.9, 'sky', 'whip'], [LN.t07.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.1 * sm(pr(t, 0.3, CUE.two0)), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EN.worried], [CUE.swipe, EMO(EN.panic, { pupT: 0.5 })]]), arms: swipe(t), screen: true, apps: true }); },
  phoneC(t) { NIK(2.6, { Z: 0.06, shake: shakeAt(t) }); scene(t, null, { ...EN.horror, arms: PH, screen: true, apps: true }); slam('2%', t, CUE.two0, 28940, 400, 170, 0.04); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan }, null); slam('ТЫ ИХ УБИВАЛ', t, CUE.killed, 28950, 420, 100, 0.03); },
  nikDef(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...EN.dismiss, arms: swipe(t), screen: true, apps: true }); },
  appleI: ins(appleIns, { hand: 0.5 }),
  confW(t) { TWO(); scene(t, { ...ET.bliss }, { ...EN.confused, arms: PH, screen: true }); },
  sleepI: ins(sleepIns, { hand: 0.5 }),
  tomBorn(t) { TOM(2.3); scene(t, { ...ex(t, [[0, ET.yawn], [CUE.born - 0.3, ET.smug]]) }, null); },
  nikPanic(t) { NIK(lerp(2.0, 2.3, pr(t, LN.n04.start, LN.n04.end)), { shake: shakeAt(t) }); scene(t, null, { ...EN.panic, arms: OPEN }); },
  drainI: ins(drainIns, { hand: 0.5 }),
  nikUp(t) { TWO({ z: 1.45, cx: 520, Z: 0.05 }); scene(t, {}, { ...EN.sad, arms: UP, lk: [0.3, -1], screen: true, pct: 2 }); },
  tipsI: ins(tipsIns, { hand: 0.5 }),
  ideaW(t) { TWO({ Z: 0.05 * pr(t, LN.n06.start, LN.n06.end) }); scene(t, {}, { ...EN.eureka, arms: PH, screen: true, pct: 2 }); },
  nikClosed(t) { NIK(2.2); scene(t, null, { ...EMO(EN.proud, { lid: 1, smirkN: 0.9 }), blink: 1, arms: FACE, screen: true, pct: 2 }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n06.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n06.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('БЛ*ТЬ', t, CUE.mat, 28965, 380, 170, -0.04); },
  sky(t) { cam25(620, lerp(1050, 560, sm(pr(t, CUE.forest - 0.9, CUE.forest + 0.6))), 1.1, { dof: 4 }); scene(t, { ...ET.grave, lk: [0.1, -1] }, { ...EMO(EN.awe, { lk: [0.3, -1] }), arms: PH, screen: true, pct: 2 });
    if (t > CUE.forest) { push(540, 1200, popK(t, CUE.forest, 0.3), -0.03); ransom('НА ЛЕС', 0, 0, 120, 28968, { reveal: 1, pop: true }); pop(); } },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6, dead = t > CUE.pct + 0.3 && !back;
    scene(t, back ? {} : { ...ET.smug }, back ? { ...EN.worried, arms: swipe(t), screen: true, apps: true } : { ...ex(t, [[0, EN.awe], [CUE.pct + 0.3, EN.shock]]), arms: PH, screen: true, pct: 2, lit: !dead });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 28970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО СМАХИВАЕТ ВСЁ', 0, 0, 80, 28971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
