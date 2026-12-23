/* Эп. 46 «Без шапки простудишься?» — предбанник.
   Мини-сюжет: Никита после бани в трёх шапках пьёт из чужой кружки → «А кружка у тебя чья?» → простуда = вирус, Том с сосульками на макушке → Кардифф: 13 против 5 → анализов не брали, догадка про нос →
   мыло и «не пить из кружки дяди Коли» — в окошке парной дядя Коля чихает → «шапки на ноги!» и снова пьёт из кружки → «…Ёб твою мать. Кружку поставь!» → Том забирает свою шапку (дырки под уши видны с первого кадра) и сносит кружку. */
frame = frame25;
const CUE = { three: Wd('n01', 5), wet: Wd('n01', 8), cold0: Wd('n01', 11), hats: Wd('t01', 1), mugq: Wd('t01', 3), whose: Wd('t01', 6), mug2: Wd('n02', 3), gran: Wd('n02', 4), head: Wd('n02', 9), virus: Wd('t02', 2), novir: Wd('t02', 3), icicle: Wd('t02', 7), top: Wd('t02', 11), atall: Wd('n03', 4),
  inter: Wd('t03', 3), cardiff: Wd('t03', 5), ninety: Wd('t03', 6), feet: Wd('t03', 8), cold: Wd('t03', 11), days: Wd('t03', 13), compl: Wd('t03', 18), thirteen: Wd('t03', 19), dry: Wd('t03', 23), five: Wd('t03', 24), aha: Wd('n04', 0), right: Wd('n04', 2), half: Wd('t04', 0), test: Wd('t04', 1), nottaken: Wd('t04', 6), guess: Wd('t04', 8), sat: Wd('t04', 11), cold2: Wd('t04', 16),
  wash: Wd('t05', 0), soap: Wd('t05', 3), fifth: Wd('t05', 8), mugk: Wd('t05', 14), kol: Wd('t05', 15), sneeze: Wd('t05', 20), blame: Wd('n06', 3), legs: Wd('n06', 4), hatsn: Wd('n06', 5), onlegs: Wd('n06', 9), mat: Wd('t06', 0), put: Wd('t06', 3), putv: Wd('t06', 4), sub: Wd('t07', 0), give: Wd('t07', 3), hat: Wd('t07', 4), mine: Wd('t07', 6), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const TAKE = CUE.give + 0.1, SW = CUE.mine + 0.55;                      // Том снимает шапку; смахивает кружку
const SHAKES = [[CUE.cold0, 0.3, 7], [CUE.virus, 0.25, 6], [CUE.novir, 0.25, 6], [CUE.thirteen, 0.25, 6], [CUE.nottaken, 0.3, 8], [CUE.sneeze, 0.55, 16], [CUE.mat, 0.5, 16], [CUE.putv, 0.3, 8], [SW + 0.1, 0.3, 8]];
const EP = { title: ['ПРОСТУДА', 'БЕЗ ШАПКИ?'], cens: { '…Ёб': '…Ё*', 'твою': 'твою', 'мать.': 'м*ть.' }, hot: /^(бани|трёх|шапках|мокрая|простужусь|кружка|чья|застуди|голову|вирус|сосулькой|холод|девяносто|холодную|воду|тринадцать|пять|права|наполовину|анализов|догадка|носу|помог|мыть|мылом|пятую|коли|чихает|ноги|шапки|поставь|верни|шапку|моя)/i, hideMat: [['t06', '…Ёб', CUE.mat], ['t06', 'твою', CUE.mat], ['t06', 'мать.', CUE.mat]] };
const GRADE = { sat: 1.26, con: 1.06, bri: 1.03 };
const sneezeK = t => { const a = sm(pr(t, CUE.sneeze - 0.35, CUE.sneeze)) * (1 - sm(pr(t, CUE.sneeze + 0.35, CUE.sneeze + 0.7))); return a; };
const mugOn = t => t > CUE.putv - 0.05;                                // кружка стоит на столе
Object.assign(ST, { TOMP: { x: 830, y: TUM - 254, s: 0.62, flip: true, turn: 0.3, tailFlip: 1 }, TOP: TUM - 12, NIKX: 262, NY: 1130, sky: village, wall: (t, o) => banyaWall(t, { sneeze: sneezeK(t), ...o }), mid: banyaMid, fg: banyaFg, light: banyaLight,
  between(t) { teaTable(t); if (mugOn(t)) { const k = pr(t, SW + 0.08, SW + 0.5); if (k < 1) mugP(588 - 90 * k, TUM - 62 + 420 * k * k, 0.66, -2.4 * k, { t }); } else soapP(570, TUM - 24, 0.7); },
  pose(t) {
    if (t < LN.t01.start - 0.05) return { side: 1, x: 800, flip: true, lie: 1, tailUp: 0, ...ET.deadpan, lk: [0.8, -0.2] };
    if (t >= LN.n03.start - 0.1 && t < LN.t03.start - 0.05) { const x = lerp(960, 830, pr(t, LN.n03.start - 0.1, LN.t03.start)); return { side: 1, x, flip: true, walk: 1, ph: (960 - x) / tomTravel(), ...ET.sneaky, hat: icicleHat, lk: [0.8, 0] }; }
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start - 0.05) return { side: 1, x: 820, flip: true, lie: 1, tailUp: 0, ...ET.sarcasm, lk: [0.8, 0] };
    if (t >= LN.t07.start - 0.08) { const S = CUE.give - 0.5, k = pr(t, LN.t07.start, S), x = lerp(930, 730, k), sw = sm(pr(t, SW - 0.3, SW)) * (1 - sm(pr(t, SW + 0.3, SW + 0.6))); return { side: 1, x, flip: true, walk: k < 1 ? 1 : 0, ph: (930 - x) / tomTravel(), swipe: sw, swX: lerp(190, 300, sm(pr(t, SW - 0.08, SW + 0.12))), swY: -70, ...(t > TAKE + 0.35 ? { ...ET.smug, hat: tomHat } : ET.grave), lk: [0.7, t > SW - 0.3 ? 0.6 : 0.2] }; }
    return {}; },
  life(t) {
    if (t >= LN.t01.start - 0.05 && t < LN.n02.start) { const k = sm(pr(t, CUE.mugq - 0.25, CUE.mugq + 0.05)); return { paw: k, pawX: 270, pawY: 150, lk: [0.8, 0.1] }; }
    if (t >= CUE.icicle - 0.1 && t < LN.n03.start) return { hat: icicleHat, q: take(t, CUE.icicle, 0.1) };
    if (t >= LN.t03.start - 0.1 && t < CUE.cardiff) { const k = sm(pr(t, CUE.inter - 0.3, CUE.inter)); return { paw: k, pawX: 236, pawY: 76 }; }
    if (t >= CUE.put - 0.1 && t < LN.t07.start) { const k = sm(pr(t, CUE.put, CUE.put + 0.25)); return { paw: k, pawX: 270, pawY: 160 + 24 * Math.max(0, Math.sin(t * 12)), lk: [0.8, 0.3] }; }
    return {}; } });
const scene = (t, a, b, o = {}) => stScene(t, a, b, o);
const ON = { legs: 'sit', hat: hatStack }, BARE = { legs: 'sit', hat: wetHair };
const mugR = (rot = 0) => (x, y) => mugP(x - 10, y - 30, 0.62, rot, { t: TT25 }), SIPA = { l: [-120, 215, 'fist'], r: [84, 78, 'fist'] }, HOLDA = { l: [-120, 215, 'fist'], r: [152, 130, 'fist'] };
const FEET = n => P => { [[-1, 0], [1, 1]].slice(0, n).forEach(([d, i]) => ushanka(P.x + d * 52 * P.s, P.y + 522 * P.s, 0.62, d * 0.06, HATS[i * 2 === 2 ? 1 : 0][0], { ...HATS[i ? 1 : 0][1], down: 0 })); };
const TOM = (z, o = {}) => cam25(ST.TOMP.x - 5, ST.TOMP.y + 90, z, { dof: 6, ...o });
const TLIE = (z, o = {}) => cam25(760, TUM - 150, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + 45, ST.NY + 90, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 550, o.cy ?? 1190, o.z ?? 1.16, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(552, 1160, 1.05, { dof: 5, ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'mugT', 'whip'], [LN.n02.start - 0.05, 'granN', 'whip'], [LN.t02.start - 0.05, 'virusI', 'iris'], [CUE.icicle - 0.12, 'iceT', 'whip'], [LN.n03.start - 0.05, 'atallW', 'whip'], [LN.t03.start - 0.05, 'interT', 'whip'], [CUE.cardiff - 0.1, 'cardI', 'flash'], [CUE.days - 0.35, 'resI', 'whip'],
  [LN.n04.start - 0.05, 'ahaW', 'whip'], [LN.t04.start - 0.05, 'halfT', 'whip'], [CUE.test - 0.08, 'testI', 'flash'], [CUE.guess - 0.12, 'noseI', 'whip'], [LN.n05.start - 0.05, 'askN', 'whip'], [LN.t05.start - 0.05, 'washI', 'iris'], [CUE.mugk - 0.55, 'mugN', 'whip'], [CUE.kol + 0.62, 'kolyaW', 'whip'], [LN.n06.start - 0.05, 'ideaN', 'whip'], [CUE.hatsn - 0.08, 'feetW', 'whip'], [CUE.mat - 0.15, 'mat', 'whip'], [CUE.put - 0.08, 'putW', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.05 * sm(pr(t, 0.4, LN.n01.end)), shake: shakeAt(t) }); scene(t, {}, { ...ON, ...ex(t, [[0, EMO(EN.worried, { lk: [0.6, -0.2] })], [CUE.wet - 0.1, EMO(EN.panic, { lk: [0.6, 0] })], [CUE.cold0 - 0.1, EMO(EN.horror, { lk: [0.6, 0] })]]), arms: { l: [-112 + 5 * Math.sin(t * 26), 110, 'open'], r: [152 + 4 * Math.sin(t * 24), 130, 'fist'] }, r: mugR() }); },
  mugT(t) { TWO({ Z: 0.05 * pr(t, LN.t01.start, LN.t01.end) }); const k = sm(pr(t, LN.t01.start - 0.1, LN.t01.start + 0.3)); scene(t, { ...ET.stare }, { ...ON, ...EMO(EN.smug, { lk: [0.2, 0.7] }), arms: { l: SIPA.l, r: [lerp(152, 84, k), lerp(130, 78, k), 'fist'] }, r: mugR(-0.5 * k) }); },
  granN(t) { NIK(1.55, { cy: 1100, Z: 0.05 * pr(t, LN.n02.start, LN.n02.end) }); const k = sm(pr(t, CUE.head - 0.3, CUE.head)); scene(t, null, { ...ON, ...ex(t, [[0, EMO(EN.confused, { lk: [0.6, 0.5] })], [CUE.gran - 0.1, EMO(EN.proud, { lk: [0.6, 0] })]]), arms: { l: [lerp(-120, -126, k), lerp(215, -40, k), 'open'], r: HOLDA.r }, r: mugR() }, { fg: false }); },
  virusI: stIns(virusIns),
  iceT(t) { cam25(ST.TOMP.x - 5, ST.TOMP.y + 10, 1.9, { dof: 6 }); scene(t, { ...ET.deadpan }, null, { fg: false }); },
  atallW(t) { TWO({ Z: 0.05 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, {}, { ...ON, ...EMO(EN.awe, { lk: [0.7, 0] }), arms: { l: [-150, 90, 'open'], r: HOLDA.r }, r: mugR() }); },
  interT(t) { TOM(1.95); scene(t, { ...ET.sneaky }, null, { fg: false }); },
  cardI: stIns(cardiffIns), resI: stIns(resultIns),
  ahaW(t) { TWO({ Z: 0.05 * pr(t, LN.n04.start, LN.n04.end) }); scene(t, {}, { ...ON, ...EMO(EN.triumph ?? EN.proud, { lk: [0.7, 0] }), arms: { l: [-150, -20 + 10 * Math.sin(t * 10), 'fist'], r: HOLDA.r }, r: mugR() }); },
  halfT(t) { TOM(2.1); scene(t, { ...ET.sarcasm }, null, { fg: false }); },
  testI: stIns(testIns), noseI: stIns(noseIns),
  askN(t) { NIK(1.6, { Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, null, { ...ON, ...EMO(EN.worried, { lk: [0.7, 0] }), arms: { l: [-104, 110, 'open'], r: HOLDA.r }, r: mugR() }, { fg: false }); },
  washI: stIns(washIns),
  mugN(t) { cam25(ST.NIKX + 110, ST.NY + 80, 2.2, { dof: 6 }); const k = sm(pr(t, CUE.mugk - 0.4, CUE.mugk)) * (1 - 0.6 * sm(pr(t, CUE.kol, CUE.kol + 0.4))); scene(t, null, { ...ON, ...ex(t, [[0, EMO(EN.smug, { lk: [0.3, 0.8] })], [CUE.mugk + 0.3, EMO(EN.dread, { lk: [0.5, 0.8] })]]), arms: { l: SIPA.l, r: [lerp(152, 84, k), lerp(130, 78, k), 'fist'] }, r: mugR(-0.4 * k) }, { fg: false }); },
  kolyaW(t) { cam25(1300, 690, 1.9, { dof: 0, shake: shakeAt(t) }); scene(t, null, null, { fg: false }); const k = pr(t, CUE.sneeze, CUE.sneeze + 0.5); if (k > 0) { onPlane(1.35, () => { const q = rng(46900); for (let i = 0; i < 40; i++) { const a = q() * 6.28, r = (60 + q() * 420) * sm(k); dot(1118 + Math.cos(a) * r, 620 + Math.sin(a) * r, 5 + q() * 11, i % 3 ? '#d8f4ff' : '#a8e06a', 1 - k * 0.6); } }); } slam('АПЧХИ!', t, CUE.sneeze - 0.02, 46901, 330, 150, -0.05); },
  ideaN(t) { NIK(1.55, { Z: 0.05 * pr(t, LN.n06.start, CUE.hatsn) }); const k = sm(pr(t, CUE.legs, CUE.legs + 0.4)); scene(t, null, { ...ON, ...EN.eureka, arms: { l: [lerp(-150, -126, k), lerp(-30, -46, k), k > 0.3 ? 'fist' : 'point'], r: HOLDA.r }, r: mugR() }, { fg: false }); },
  feetW(t) { cam25(500, 1330, 1.12, { dof: 5, Z: 0.05 * pr(t, CUE.hatsn, LN.n06.end) }); const n = t > CUE.onlegs - 0.25 ? 2 : t > CUE.hatsn + 0.25 ? 1 : 0; scene(t, { ...ET.grave, lk: [0.8, 0.6] }, { ...BARE, ...EMO(EN.proud, { lk: [0.2, 0.8] }), arms: { l: [-112, 212, 'fist'], r: t > LN.n06.end ? SIPA.r : HOLDA.r }, r: mugR(t > LN.n06.end ? -0.5 : 0), top: FEET(n), l: n < 1 ? (x, y) => ushanka(x - 6, y + 30, 0.6, 0.2, HATS[0][0], {}) : undefined }); },
  mat(t) { TOM(2.45, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.stare, q: take(t, CUE.mat, 0.08), turn: 0.1 }, null, { fg: false }); slam('Ё* ТВОЮ М*ТЬ', t, CUE.mat, 46965, 370, 108, -0.04); },
  putW(t) { TWO({ cy: 1230, shake: shakeAt(t) }); const s = t < CUE.putv - 0.05; scene(t, { ...ET.stare }, { ...BARE, ...ex(t, [[0, EMO(EN.awkward ?? EN.guilty ?? EN.dread, { lk: [0.7, 0] })]]), arms: s ? SIPA : { l: REST.l, r: [168, 190, 'open'] }, r: s ? mugR(-0.5) : undefined, top: FEET(2) }); },
  final(t) { WIDE({ shake: shakeAt(t) }); scene(t, {}, { ...BARE, hat: t < TAKE + 0.35 ? () => { wetHair(); ushanka(0, -52, 1, 0.02, HATS[2][0], HATS[2][1]); } : wetHair, ...ex(t, [[0, EMO(EN.sad, { lk: [0.5, 0.4] })], [TAKE, EMO(EN.confused, { lk: [0.7, 0] })]]), arms: { l: [-112, 215, 'fist'], r: [112, 215, 'fist'] }, top: FEET(2) });
    if (t > TAKE && t < TAKE + 0.35) onPlane(1, () => { const k = sm(pr(t, TAKE, TAKE + 0.35)); ushanka(lerp(262, 620, k), lerp(1080, 1010, k) - 170 * Math.sin(k * 3.14), lerp(0.95, 0.74, k), k * 6.28, HATS[2][0], HATS[2][1]); });
    stShare(t, CUE.sub, CUE.loop + 0.2, 'КТО ВЕЗДЕ ХОДИТ В ШАПКЕ', 46970, 60); }
};
