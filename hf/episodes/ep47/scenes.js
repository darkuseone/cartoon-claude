/* Эп. 47 «Сушилка для рук чище полотенец?» — туалет торгового центра.
   Мини-сюжет: Никита пять минут греет руки под «ТУРБО 3000», Том умывается → «Он их раздаёт»: из сушилки летят бактерии → Том в прищепке: воздух туалета → чашка Петри, до 60 колоний → «полотенца чище?!» → ×27, «но угадай, кто заплатил» (Том размотал рулон) →
   рулон в цилиндре с пачками $ → медики: годится и то и другое, мыть и вытирать насухо → «ты как раз пушистый!» — вытирает руки об Тома → «…Бл*дь. Я же только умылся» → Том снова умывается, Никита снова под сушилкой (петля). */
frame = frame25;
const CUE = { five: Wd('n01', 0), dryw: Wd('n01', 2), hot: Wd('n01', 5), kill: Wd('n01', 7), germs: Wd('n01', 9), nokill: Wd('t01', 3), gives: Wd('t01', 6), touch: Wd('n02', 6), hyg: Wd('n02', 8), blow: Wd('t02', 1), wc: Wd('t02', 3), sci: Wd('t02', 4), clean: Wd('t02', 8), half: Wd('t02', 10), sixty: Wd('t02', 15), col: Wd('t02', 16), bact: Wd('t02', 17), fu: Wd('n03', 0), towel: Wd('n03', 2), cleaner: Wd('n03', 3),
  jet: Wd('t03', 4), twenty: Wd('t03', 10), but: Wd('t03', 17), guess: Wd('t03', 18), paid: Wd('t03', 22), paperw: Wd('t04', 1), trust: Wd('n05', 3), ok: Wd('t05', 3), other: Wd('t05', 7), main: Wd('t05', 8), soap: Wd('t05', 11), wipe: Wd('t05', 13), wetc: Wd('t05', 15), easy: Wd('t05', 20), dryg: Wd('n06', 2), you: Wd('n06', 4), fluffy: Wd('n06', 7), mat: Wd('t06', 0), just: Wd('t06', 1), washed: Wd('t06', 4), sub: Wd('t07', 0), hands: Wd('t07', 3), washv: Wd('t07', 4), cat: Wd('t07', 6), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const WIPE = CUE.fluffy + 0.35, BACK = CUE.hands - 0.1;                 // вытирает руки об Тома; возвращается к сушилке
const SHAKES = [[CUE.gives, 0.3, 7], [CUE.wc, 0.25, 6], [CUE.sixty, 0.25, 6], [CUE.fu, 0.3, 8], [CUE.twenty, 0.3, 8], [CUE.paperw, 0.25, 6], [WIPE, 0.4, 9], [CUE.mat, 0.5, 16]];
const EP = { title: ['СУШИЛКА', 'И МИКРОБЫ?'], cens: { '…Блядь.': '…Бл*дь.' }, hot: /^(пять|минут|микробы|убивает|раздаёт|гигиенично|туалета|чистые|чашки|полминуты|шестидесяти|колоний|бактерий|полотенца|полотенец|двадцать|семь|угадай|заплатил|производители|верить|годится|мылом|насухо|мокрых|пушистый|умылся|руки|кота)/i, hideMat: [['t06', '…Блядь.', CUE.mat]] };
const GRADE = { sat: 1.26, con: 1.07, bri: 1.03 };
const dryOn = t => t < LN.n03.start || t > CUE.washv;
const UNR = t => sm(pr(t, CUE.but - 0.1, CUE.paid + 0.3));             // Том разматывает рулон
Object.assign(ST, { TOMP: { x: 838, y: TUM - 254, s: 0.62, flip: true, turn: 0.3, tailFlip: 1 }, TOP: TUM - 12, NIKX: 285, NY: 1140, sky: mall, wall: wcWall, fg: wcFg, light: wcLight,
  mid: (t, o) => wcMid(t, { dry: dryOn(t) ? 1 : 0, ...o }),
  between(t) { counterP(t, { water: t < LN.t01.start || t > CUE.washv }); const u = UNR(t); if (t > LN.n03.start - 0.1) { paperTrail(664, TUM - 30, 590, TUM + 300, u); rollP(664, TUM - 78, 0.72, { rot: u > 0 && u < 1 ? 0.12 * Math.sin(t * 26) : 0 }); } },
  pose(t) {
    if (t >= LN.n02.start - 0.1 && t < LN.t02.start - 0.05) { const x = lerp(960, 820, pr(t, LN.n02.start - 0.1, LN.t02.start)); return { side: 1, x, flip: true, walk: 1, ph: (960 - x) / tomTravel(), ...ET.sneaky, lk: [0.8, -0.2] }; }
    if (t >= CUE.but - 0.1 && t < LN.t04.start) { const go = t < CUE.paid + 0.35, a = Math.sin(t * 11); return { side: 1, x: 868, flip: true, swipe: go ? 0.75 + 0.25 * a : 1 - sm(pr(t, CUE.paid + 0.35, CUE.paid + 0.6)), swX: 240 + 34 * a, swY: -120 + 26 * a, ...(go ? ET.hunt : ET.smug), lk: [0.8, 0.5] }; }
    if (t >= LN.n05.start - 0.1 && t < LN.t05.start) return { side: 1, x: 860, flip: true, lie: 1, tailUp: 0, ...ET.bliss, lk: [0.6, 0.2] };
    return {}; },
  life(t) { const lick = (a, b) => t > a && t < b;                      // умывается: лапа ходит по морде
    if (lick(-1, LN.t01.start - 0.15) || lick(CUE.washv + 0.1, 99)) { const a = Math.sin(t * 8); return { paw: 1, pawX: 92 + 14 * a, pawY: 44 + 32 * a, tilt: 0.09 + 0.05 * a, ...(t > 40 ? { hat: wetTufts } : {}) }; }
    if (t >= LN.t02.start - 0.1 && t < CUE.sci) return { hat: pegHat };
    if (t >= LN.n06.start - 0.1 && t < WIPE) return {};
    if (t >= WIPE && t < 99) return { hat: wetTufts, ...(t < CUE.mat - 0.2 ? { tilt: 0.09 * Math.sin(t * 17), q: 1 + 0.04 * Math.sin(t * 17) } : {}) };
    return {}; } });
const scene = (t, a, b, o = {}) => stScene(t, a, b, o);
const HOT = (t, k = 1) => ({ side: 1, dx: 22, gait: 'stand', hold: [lerp(40, 152, k), lerp(262, 116 + 7 * Math.sin(t * 19), k)], holdF: [lerp(10, 166, k), lerp(270, 84 + 7 * Math.sin(t * 19 + 1.6), k)] });       // боком, обе кисти под соплом
const TOM = (z, o = {}) => cam25(ST.TOMP.x - 5, ST.TOMP.y + 90, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + 45, ST.NY + 110, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 560, o.cy ?? 1190, o.z ?? 1.16, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(556, 1160, 1.05, { dof: 5, ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'noT', 'whip'], [CUE.gives - 0.35, 'givesW', 'whip'], [LN.n02.start - 0.05, 'hygW', 'whip'], [LN.t02.start - 0.05, 'pegT', 'whip'], [CUE.sci - 0.12, 'dishI', 'iris'], [LN.n03.start - 0.05, 'fuN', 'whip'], [LN.t03.start - 0.05, 'jetI', 'flash'], [CUE.but - 0.1, 'rollT', 'whip'], [LN.n04.start - 0.05, 'whoN', 'whip'], [LN.t04.start - 0.1, 'payI', 'flash'],
  [LN.n05.start - 0.05, 'trustW', 'whip'], [LN.t05.start - 0.05, 'cdcI', 'iris'], [LN.n06.start - 0.05, 'ideaN', 'whip'], [CUE.you - 0.15, 'wipeW', 'whip'], [CUE.mat - 0.15, 'mat', 'whip'], [CUE.just - 0.05, 'washedW', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.05 * sm(pr(t, 0.4, LN.n01.end)), shake: 1.5 }); scene(t, { ...ET.bliss }, { ...ex(t, [[0, EMO(EN.awe, { lk: [0.6, 0.4] })], [CUE.hot - 0.2, EMO(EN.proud, { lk: [0.6, 0] })], [CUE.germs - 0.2, EMO(EN.outrage, { lk: [0.6, 0.3] })]]), ...HOT(t) }, { nikFront: true }); },
  noT(t) { TOM(2.0, { Z: 0.05 * pr(t, LN.t01.start, CUE.gives) }); scene(t, { ...ET.deadpan, lk: [0.6, 0.1] }, null, { fg: false }); },
  givesW(t) { cam25(430, 1130, 1.6, { dof: 5, Z: 0.05 * pr(t, CUE.gives - 0.3, LN.t01.end), shake: shakeAt(t) }); scene(t, null, { ...ex(t, [[0, EMO(EN.awe, { lk: [0.5, 0.5] })], [CUE.gives - 0.05, EMO(EN.shock, { lk: [0.6, 0.4] })]]), ...HOT(t) }, { nikFront: true, germs: t > CUE.gives - 0.1 ? 9 : 0, fg: false }); },
  hygW(t) { TWO({ Z: 0.05 * pr(t, LN.n02.start, LN.n02.end) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.confused, { lk: [0.7, 0] })], [CUE.touch - 0.4, EMO(EN.outrage, { lk: [0.7, 0] })]]), arms: { l: [-150, 60, 'open'], r: [150, 60, 'open'] } }, { germs: 5 }); },
  pegT(t) { TOM(2.15, { shake: shakeAt(t) }); scene(t, { ...ET.disgust, lk: [0.6, -0.3] }, null, { fg: false }); },
  dishI: stIns(dishIns),
  fuN(t) { NIK(1.65, { Z: 0.05 * pr(t, LN.n03.start, LN.n03.end), shake: shakeAt(t) }); scene(t, null, { ...ex(t, [[0, EMO(EN.eww, { lk: [0.6, 0.2] })], [CUE.towel - 0.2, EMO(EN.shock, { lk: [0.7, 0.2] })]]), arms: { l: [-160, 90 + 14 * Math.sin(t * 22), 'open'], r: [160, 90 - 14 * Math.sin(t * 22), 'open'] } }, { fg: false }); },
  jetI: stIns(jetIns),
  rollT(t) { cam25(760, TUM - 120, 1.75, { dof: 6 }); scene(t, {}, null, { fg: false }); },
  whoN(t) { NIK(1.95, { cy: 1100 }); scene(t, null, { ...EMO(EN.confused, { lk: [0.7, 0] }), arms: { l: REST.l, r: [140, 90, 'open'] } }, { fg: false }); },
  payI: stIns(payIns),
  trustW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, {}, { ...EMO(EN.outrage, { lk: [0.7, 0] }), arms: { l: [-128, 6, 'open'], r: [128, 6, 'open'] } }); },
  cdcI: stIns(cdcIns),
  ideaN(t) { NIK(1.7, { Z: 0.05 * pr(t, LN.n06.start, CUE.you) }); scene(t, null, { ...EN.eureka, arms: { l: REST.l, r: [150, -26, 'point'] } }, { fg: false }); },
  wipeW(t) { cam25(690, 1190, 1.5, { dof: 5, Z: 0.05 * pr(t, CUE.you, LN.n06.end), shake: shakeAt(t) }); const go = sm(pr(t, CUE.you - 0.1, CUE.fluffy)), w = t > WIPE ? Math.sin(t * 17) : 0, X = lerp(120, 292, go); scene(t, t > WIPE ? { ...ET.furious, lk: [0.6, 0] } : { ...ET.stare, lk: [0.8, 0.1] }, { side: 1, dx: X, gait: go < 1 ? 'walk' : 'stand', ph: X / runTravel(ST.NIKS, true), ...EMO(EN.proud, { lk: [0.7, 0.1] }), hold: [lerp(110, 158, go), lerp(120, 92, go) + 40 * w], holdF: [lerp(90, 150, go), lerp(150, 130, go) - 40 * w] }, { nikFront: true, fg: false }); },
  mat(t) { TOM(2.4, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.stare, q: take(t, CUE.mat, 0.08), turn: 0.1 }, null, { fg: false }); slam('БЛ*ДЬ', t, CUE.mat, 47965, 335, 170, -0.04); },
  washedW(t) { TWO({ cx: 600, z: 1.2 }); scene(t, { ...ET.facepalm }, { ...EMO(EN.smug, { lk: [0.7, 0] }), arms: { l: [-104, 110, 'open'], r: [104, 110, 'open'] } }); },
  final(t) { WIDE({ shake: t > CUE.washv ? 1.5 : 0 }); const k = sm(pr(t, BACK, CUE.washv + 0.1)); scene(t, t > CUE.washv + 0.1 ? { ...ET.bliss } : { ...ET.grave, lk: [0.7, 0] }, { ...ex(t, [[0, EMO(EN.sad, { lk: [0.6, 0.2] })], [CUE.cat - 0.1, EMO(EN.awe, { lk: [0.6, 0.4] })]]), ...HOT(t, k) }, { nikFront: true });
    stShare(t, CUE.sub, CUE.loop + 0.2, 'КТО ВЫТИРАЕТ РУКИ О ШТАНЫ', 47970, 58); }
};
