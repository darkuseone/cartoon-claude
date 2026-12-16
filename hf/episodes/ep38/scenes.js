/* Эп. 38 «Бык бесится от красного?» — сцены по эталону ep29. Выгон у дедовой дачи, летний полдень.
   Мини-сюжет: Никита только что перемахнул через забор, бык Борька роет копытом → «я же снял красную кепку!» → «потому что ты бежишь» →
   «коррида, красная тряпка» → 2 типа колбочек против 3, красный для быка буро-серый, тряпка для зрителей → Никита назло машет кепкой — бык вскидывает голову →
   «Разрушители легенд»: бык гнался за движущимся синим флагом, красный не тронул → бык смотрит на Никиту в упор → что делать (крафт-записка) →
   «надену всё красное и буду невидимкой» (кепка + красная скатерть-плащ) → «…Блядь. Тебя он видит» → «и не беги — он опять смотрит». Петля — снова бежит. */
frame = frame25;
const CUE = {
  cap: Wd('n01', 3), chase: Wd('n01', 11), run: Wd('t01', 3), color: Wd('t01', 4), nosee: Wd('t01', 12), corrida: Wd('n02', 5), rag: Wd('n02', 9),
  two: Wd('t02', 5), three: Wd('t02', 11), brown: Wd('t02', 15), viewers: Wd('t02', 19), nobel: Wd('n03', 1), besit: Wd('n03', 4),
  myth: Wd('t03', 0), blue: Wd('t03', 6), red: Wd('t03', 11), motion: Wd('t03', 17), look: Wd('n04', 5),
  wave: Wd('t04', 1), lug: Wd('t04', 9), terr: Wd('t04', 13), colors: Wd('t04', 17), idea: Wd('n05', 0), red2: Wd('n05', 6), invis: Wd('n05', 11),
  mat: Wd('t05', 0), sees: Wd('t05', 1), red3: Wd('t05', 9), sub: Wd('t06', 0), dontrun: Wd('t06', 4), looks: Wd('t06', 7), loop: LN.t06.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[0.1, 0.5, 12], [CUE.run, 0.25, 6], [CUE.besit, 0.4, 12], [CUE.motion, 0.25, 6], [CUE.mat, 0.5, 16], [CUE.sees, 0.25, 6], [CUE.loop - 0.3, 0.4, 10]];
const EP = { title: ['БЫК БЕСИТСЯ', 'ОТ КРАСНОГО?'], cens: { '…Блядь.': '…БЛ*ДЬ.' },
  hot: /^(красную|кепку|бык|гонится|бежишь|цвет|видит|коррида|тряпка|два|колбочек|три|буро|зрителей|бесит|разрушители|синим|двигался|красный|тронул|движение|смотрит|маши|луг|территорию|цвета|красное|невидимкой|беги)/i,
  hideMat: [['t05', '…Блядь.', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.07, bri: 1.03 };
const TOMP = { x: 860, y: POST - 239, s: 0.62 }, NIKX = 250, NIKS = 0.95, NY = FLOOR - 483, BULL = { x: 740, y: 1262, s: 0.9 };
const PANIC = { l: [-150, -60, 'open'], r: [170, 140, 'fist'] }, CAPH = { l: [-80, 200, 'open'], r: [170, 140, 'fist'] }, OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] };
const WAVE = t => ({ l: [-80, 200, 'open'], r: [150 + 40 * Math.sin(t * 10), -150, 'fist'] }), CLOAK = { l: [-90, 120, 'fist'], r: [90, 120, 'fist'] }, FREEZE = { l: [-60, 210, 'open'], r: [60, 210, 'open'] };
function tomLife(t) {
  const L = {};
  if (t < LN.t01.start) Object.assign(L, { lid: 0.6, lk: [-0.9, 0.3], smirk: 0.2 });
  if (t >= LN.n02.start && t < LN.t02.start) Object.assign(L, ET.hunt, { lk: [0.3, -0.9], paw: sm(pr(t, CUE.corrida - 0.3, CUE.corrida)) * (t < CUE.rag + 0.4 ? 1 : 0), pawX: 160, pawY: 20 });   // ловит бабочку
  if (t >= LN.n03.start && t < LN.t03.start) Object.assign(L, ET.eyeroll);
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });
  if (t >= LN.n05.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.2] });
  return L;
}
function bullO(t) {                                                                        // бык: пыль и пар в хуке, вскидывает голову на «бесит», смотрит на Никиту
  const o = { snort: 0.4, head: 0.15, lookX: -6, chew: false };
  if (t < 1.6) Object.assign(o, { dust: 1 - pr(t, 0, 1.6), snort: 1, stamp: t < 1.2 ? 1 : 0, head: 0.3 });
  if (t > LN.t01.start && t < LN.n03.start) Object.assign(o, { chew: true, head: 0.35, snort: 0, brow: 0.2, lookX: -2 });                  // жуёт траву, Никита ему неинтересен
  if (t > CUE.besit - 0.5 && t < LN.t03.start) Object.assign(o, { head: -0.05, snort: 1, stamp: 1, brow: 1.4 });                          // машут — вскинулся
  if (t > LN.n04.start - 0.1) Object.assign(o, { head: 0.05, snort: 0.6, brow: 1.2, lookX: -8 });
  if (t > CUE.loop - 0.5) Object.assign(o, { head: 0.3, snort: 1, stamp: 1, dust: pr(t, CUE.loop - 0.5, CUE.loop) });
  return o;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t);
  plane(0, 2.4, () => farmSky(t));
  plane(1, 1.4, () => pasture(t));
  plane(2, 1.12, () => { fenceBack(); if (o.bull !== false) bullP(BULL.x, BULL.y, BULL.s, t, bullO(t)); });
  plane(3, 1.0, () => {
    fenceFront(t); ourSide(t);
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.4) * 0.5, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(40,60,20,0.35)' });
      if (t < LN.t03.start || t > LN.t06.start) butterflyP(TOMP.x + 120 + Math.sin(t * 1.7) * 90, TOMP.y - 150 + Math.sin(t * 2.3) * 50, t, 0.8); }
    const n = nikO ? { arms: CAPH, legs: 'stand', ...nikO } : null, P = { x: NIKX + (n?.dx ?? 0), y: NY + (n?.dy ?? 0), s: NIKS };
    if (n) { const br = breathe(t, 2, n.pant ? 3 : 0.8); layer(() => { const tk = talk('nikita', t);
      if (n.cloak) cloakP(P.x, P.y + 140 * NIKS, NIKS, n.cloak, t);
      nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n });
      if (n.capOn) capP(P.x - 6, P.y - 96 * NIKS, NIKS * 1.05, -0.08); else if (n.cap !== false) { const [hx, hy] = nikHand(P, n.arms.r); capP(hx + 10, hy - 30, 0.8, 0.5 + (n.capR ?? 0)); }
      if (n.cloak) { push(P.x, P.y + 150 * NIKS, NIKS); piece(spline([[-150, 10], [-60, -10], [60, -10], [150, 10], [130, 70], [-130, 70]], true, 6), '#e8242c', { raw: true, lw: 2.2, seed: 38006, a: n.cloak }); pop(); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(40,60,20,0.35)' }); }
  });
  onPlane(1.0, () => farmLight(t));
  if (o.fg !== false) plane(4, 0.6, () => grassFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 130, z, { dof: 6, ...o });
const BUL = (z, o = {}) => cam25(BULL.x - 190, BULL.y + 10, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 560, 1180, o.z ?? 1.3, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(600, 1170, 1.18, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikCap', 'whip'], [LN.t02.start - 0.05, 'coneI', 'iris'],
  [LN.n03.start - 0.05, 'waveW', 'whip'], [LN.t03.start - 0.05, 'mythI', 'flash'], [LN.n04.start - 0.05, 'bullC', 'whip'], [LN.t04.start - 0.05, 'doI', 'iris'],
  [LN.n05.start - 0.05, 'ideaW', 'whip'], [LN.n05.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.sees - 0.2, 'seeW', 'whip'], [LN.t06.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.08 * sm(pr(t, 0.4, LN.n01.end)), shake: shakeAt(t) }); scene(t, {}, { ...EMO(EN.panic, { lk: [0.8, 0.1] }), arms: t < CUE.cap + 0.3 ? PANIC : CAPH, pant: 1, dy: -40 * (1 - sm(pr(t, 0, 0.35))) }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan }, null); slam('ТЫ БЕЖИШЬ', t, CUE.run, 38950, 420, 130, 0.03); },
  nikCap(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...ex(t, [[0, EN.doubt], [CUE.corrida - 0.2, EN.awe]]), arms: t > CUE.rag - 0.3 ? { l: [-80, 200, 'open'], r: [160, 20, 'fist'] } : CAPH }, { fg: false }); },
  coneI: ins(coneIns, { hand: 0.5 }),
  waveW(t) { TWO({ Z: 0.05 * pr(t, LN.n03.start, LN.n03.end), shake: shakeAt(t) }); const fr = t > CUE.besit + 0.2;
    scene(t, {}, { ...(fr ? EMO(EN.horror, { lk: [0.9, 0.2] }) : EN.outrage), arms: fr ? FREEZE : WAVE(t), capR: fr ? 0 : Math.sin(t * 10) * 0.4 }); },
  mythI: ins(mythIns, { hand: 0.5 }),
  bullC(t) { BUL(2.2, { Z: 0.06 * pr(t, LN.n04.start, LN.n04.end) }); scene(t, {}, null, { fg: false }); },
  doI: ins(doIns, { hand: 0.5 }),
  ideaW(t) { TWO({ Z: 0.06 * pr(t, LN.n05.start, LN.n05.end) }); const k = sm(pr(t, CUE.red2 - 0.4, CUE.red2 + 0.3));
    scene(t, {}, { ...EN.eureka, arms: k > 0.5 ? CLOAK : OPEN, cloak: k, capOn: k > 0.3, cap: k > 0.3 });
    if (t > CUE.invis) { push(540, 420, popK(t, CUE.invis, 0.3), 0.03); ransom('НЕВИДИМКА', 0, 0, 120, 38960, { reveal: 1 }); pop(); } },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n05.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n05.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('БЛ*ДЬ', t, CUE.mat, 38965, 380, 170, -0.04); },
  seeW(t) { TWO({ cx: 470, z: 1.5, Z: 0.05 * pr(t, CUE.sees, LN.t05.end), shake: shakeAt(t) }); scene(t, {}, { ...EMO(EN.dread, { lk: [0.9, 0.1] }), arms: CLOAK, cloak: 1, capOn: true });
    slam('ТЕБЯ ОН ВИДИТ', t, CUE.sees, 38968, 400, 110, 0.03); },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6;
    scene(t, back ? {} : { ...ET.smug, lk: [-0.9, 0.2] }, back ? { ...EMO(EN.panic, { lk: [0.8, 0.1] }), arms: PANIC, pant: 1 } : { ...ex(t, [[0, EN.worried], [CUE.dontrun, EMO(EN.dread, { lk: [0.9, 0.1] })]]), arms: CLOAK, cloak: 1, capOn: true, dx: -30 * pr(t, LN.t06.start, CUE.loop - 0.6) });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 38970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО МАШЕТ БЫКУ ТРЯПКОЙ', 0, 0, 66, 38971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
