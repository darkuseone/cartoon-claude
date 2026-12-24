/* Эп. 50 «8 пауков в год — во сне?» — чердак дачи ночью.
   Мини-сюжет: Никита заклеил рот скотчем от пауков, Том охотится на моль → «паука зовут Аркадий, и он от тебя в ужасе» → срывает скотч: «все знают: восемь в год!» → ни одного случая в науке → храп и сердце для паука — землетрясение → цифра: сайт сослался на Лизу Холст, а это анаграмма «большой тролль» →
   «ищи, откуда цифра» → «рот можно не закрывать! А-а-а…» → туда влетает моль Тома → «…С*ка. Это была моя моль» → скотч на место, Аркадий съезжает с чемоданчиком (петля). */
frame = frame25;
const CUE = { tapew: Wd('n01', 3), eight: Wd('n01', 8), off: Wd('t01', 0), spider: Wd('t01', 1), ark: Wd('t01', 3), horror: Wd('t01', 9), all: Wd('n02', 2), eightb: Wd('n02', 7), sleep: Wd('n02', 10), nobody: Wd('t02', 3), curator: Wd('t02', 6), sci: Wd('t02', 12), onecase: Wd('t02', 17), zero: Wd('t02', 20), crawl: Wd('n03', 2), isleep: Wd('n03', 5), breath: Wd('t03', 1), snore: Wd('t03', 2), heart: Wd('t03', 3), forsp: Wd('t03', 5), quake: Wd('t03', 8), wont: Wd('t03', 11),
  who: Wd('n04', 1), num: Wd('n04', 4), site: Wd('t04', 0), jour: Wd('t04', 5), notex: Wd('t04', 10), letters: Wd('t04', 13), sum: Wd('t04', 16), bigt: Wd('t04', 17), debunk: Wd('n05', 2), lie: Wd('n05', 4), trap: Wd('t05', 0), see: Wd('t05', 6), nice: Wd('t05', 7), seek: Wd('t05', 9), got: Wd('n06', 0), mouthw: Wd('n06', 2), noclose: Wd('n06', 5), aaa: Wd('n06', 6), mat: Wd('t06', 0), itwas: Wd('t06', 1), mothw: Wd('t06', 4), sub: Wd('t07', 0), tapeb: Wd('t07', 3), place: Wd('t07', 6), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const RIP = LN.n02.start - 0.02, BACK = CUE.tapeb + 0.15, EAT = LN.n06.end - 0.25; CUE.rip = RIP; CUE.eat = EAT;
const SHAKES = [[CUE.eight, 0.25, 6], [RIP, 0.3, 10], [CUE.zero, 0.3, 8], [CUE.quake - 0.1, 0.9, 11], [CUE.notex, 0.25, 6], [CUE.bigt, 0.3, 8], [EAT, 0.35, 10], [CUE.mat, 0.5, 16]];
const EP = { title: ['8 ПАУКОВ', 'ЗА ГОД ВО СНЕ?'], cens: { '…Сука.': '…С*ка.' }, hot: /^(скотчем|скотч|восемь|пауков|паука|аркадий|ужасе|глотаем|сне|куратор|ни|ноль|храпишь|дышишь|сердце|землетрясение|цифру|лиза|холст|существует|большой|тролль|враньё|ловушка|откуда|рот|моль)/i, hideMat: [['t06', '…Сука.', CUE.mat]] };
const GRADE = { sat: 1.2, con: 1.08, bri: 1.06 };
/* моль: кружит у лампы, в финале летит Никите в рот */
const MOUTH = [288 + 8, 1217 + 66];
const moth = t => { const b = [650 + 74 * Math.sin(t * 2.3) + 26 * Math.sin(t * 5.1), 1000 + 66 * Math.cos(t * 3.1) + 18 * Math.sin(t * 7)]; if (t < CUE.aaa - 0.1) return b; if (t < EAT) { const k = pr(t, CUE.aaa - 0.1, EAT), a = moth(CUE.aaa - 0.11); return [lerp(a[0], MOUTH[0], sm(k)) + 40 * Math.sin(k * 14) * (1 - k), lerp(a[1], MOUTH[1], sm(k)) - 90 * Math.sin(k * 3.14) + 22 * Math.sin(k * 19) * (1 - k)]; } if (t > CUE.place) return b; return null; };
const look = t => { const m = moth(t); return m ? [clamp((ST.TOMP.x - m[0]) / 220, -1, 1), clamp((m[1] - 1090) / 160, -0.9, 0.9)] : [0.9, 0.2]; };
const ARK = t => t > CUE.sub && t < CUE.place + 0.1 ? { y: WEB.y + 330 * sm(pr(t, CUE.sub, CUE.tapeb)), bag: 1, thread: 40 + 330 * sm(pr(t, CUE.sub, CUE.tapeb)), fear: 0.2 } : { y: WEB.y, fear: t > CUE.snore && t < CUE.wont ? 1 : t < LN.t01.start + 9 ? 0.75 : 0.4 };
Object.assign(ST, { TOMP: { x: 858, y: TUM - 262, s: 0.62, flip: true, turn: 0.3 }, TOP: TUM - 18, NIKX: 288, NY: 1217, sky: night50, wall: attic50, fg: fg50, light: light50, mid: mid50,
  between: t => { webP(WEB.x - 190, WEB.y - 150, 250, 0.02, 1.5, 50700); const A = ARK(t); arkP(WEB.x - 70, A.y - 10, 0.5, t, { ...A, thread: A.thread ? A.thread * 2 : 110, lx: -1, ly: 0.6 }); trunk50(t); },
  front: t => { lamp50(t); const m = moth(t); if (m && !ST.hideMoth) mothP(m[0], m[1], 0.92, t); },
  pose(t) {
    const hunt = (x = 880) => { const m = moth(t) || [640, 1000], a = Math.sin(t * 9), wx = clamp((x - m[0]) / 0.62 + 24 * a, 190, 300), wy = clamp((m[1] - ST.TOP) / 0.62 + 40 * a, -300, -120); return { side: 1, x, flip: true, swipe: 0.75 + 0.25 * a, swX: wx, swY: wy, ...ET.hunt, lk: look(t) }; };
    if (t < LN.t01.start - 0.05) return hunt(); if (t >= LN.n02.start - 0.1 && t < CUE.curator - 0.1 && t < LN.t02.start) return hunt(868);
    if (t >= LN.n03.start - 0.1 && t < LN.t03.start) { const x = lerp(1000, 850, pr(t, LN.n03.start - 0.1, LN.t03.start - 0.1)); return { side: 1, x, flip: true, walk: 1, ph: (1000 - x) / tomTravel(), ...ET.sneaky, lk: look(t) }; }
    if (t >= LN.n05.start - 0.1 && t < LN.t05.start) return { side: 1, x: 850, flip: true, lie: 1, tailUp: 0, ...ET.smug, lk: look(t) };
    if (t >= CUE.mouthw - 0.1 && t < EAT + 0.1) return hunt(876); if (t >= CUE.place && t > 40) return hunt();
    return {}; },
  life(t) {
    if (t >= LN.t02.start && t < CUE.curator) { const a = Math.sin(t * 7); return { paw: 1, pawX: 92 + 14 * a, pawY: 44 + 32 * a, tilt: 0.09 + 0.05 * a }; }
    if (t >= LN.t05.start - 0.05 && t < CUE.see) return { glasses: 1, paw: 1, pawX: 178, pawY: 90 };
    if (t >= CUE.itwas - 0.1 && t < LN.t07.start) return { paw: 1, pawX: 178, pawY: 120 + 16 * Math.sin(t * 10) };
    return {}; } });
const scene = (t, a, b, o = {}) => stScene(t, a, b, o);
/* голова Никиты: колпак, скотч (отклеен между RIP и BACK), след от скотча, крыло моли во рту */
const head = t => () => { capP(t); const tk = talk('nikita', t).m, on = t < RIP || t > BACK; if (on) tapeP(0, 66 + 5 * tk.open, tk.open * 1.4, 0.03 * Math.sin(t * 9)); else if (t < RIP + 2.4) { rectP(-56, 44, 112, 46, '#ff8a7a', { seed: 50710, line: false, a: 0.3 }); } if (t > CUE.aaa - 0.05 && t < EAT + 0.04) { const k = Math.min(sm(pr(t, CUE.aaa - 0.05, CUE.aaa + 0.25)), 1 - pr(t, EAT - 0.04, EAT + 0.04)); if (k > 0.1) { ellP(0, 72, 46, 34, NC.skin, { seed: 50711, line: false }); mouth(0, 50, 92, { open: 1.45 * k, round: 0.35 }, { smile: 0 }); } } if (t > EAT && t < CUE.sub) { push(26, 74, 0.62, 0.4 + 0.2 * Math.sin(t * 16)); piece(spline([[-6, -6], [44, -40], [62, -14], [40, 12], [0, 8]], true, 5), '#e8c890', { raw: true, lw: 3.4 }); dot(40, -14, 7, '#8a5a2a'); pop(); } };
const NK = (t, e, l, r, o = {}) => ({ ...e, arms: { l: l || [-118, 214, 'fist'], r: r || REST.r }, hat: head(t), l: l ? undefined : (x, y) => pillowP(x + 4, y + 34, 0.82, -0.2 + 0.04 * Math.sin(t * 2)), ...o });
const TOM = (z, o = {}) => cam25((o.x ?? ST.TOMP.x) - 10, ST.TOMP.y + (o.dy ?? 90), z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + (o.dx ?? 35), ST.NY + (o.dy ?? 90), z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 570, o.cy ?? 1190, o.z ?? 1.15, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(556, 1170, 1.05, { dof: 5, ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'offT', 'whip'], [CUE.spider - 0.15, 'arkC', 'fly'], [LN.n02.start - 0.12, 'ripN', 'whip'], [CUE.eightb - 0.3, 'huntW', 'whip'], [LN.t02.start - 0.05, 'nobT', 'whip'], [CUE.curator - 0.05, 'zeroI', 'iris'], [LN.n03.start - 0.05, 'crawlW', 'whip'], [LN.t03.start - 0.05, 'quakeI', 'flash'], [LN.n04.start - 0.05, 'whoN', 'whip'], [LN.t04.start - 0.05, 'trollI', 'iris'], [LN.n05.start - 0.05, 'lieW', 'whip'], [LN.t05.start - 0.05, 'trapT', 'whip'], [CUE.see - 0.1, 'checkI', 'iris'],
  [LN.n06.start - 0.05, 'gotN', 'whip'], [CUE.noclose - 0.2, 'yawnW', 'whip'], [CUE.mat - 0.15, 'mat', 'whip'], [CUE.itwas - 0.05, 'mothT', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.05 * sm(pr(t, 0.3, 3)), shake: shakeAt(t) }); scene(t, {}, NK(t, ex(t, [[0, EMO(EN.dread, { lk: [0.4, -0.5] })], [CUE.eight - 0.3, EMO(EN.horror, { lk: [0.5, -0.6] })]]), null, [150, 40 + 8 * Math.sin(t * 8), 'point'])); },
  offT(t) { TOM(2.05); scene(t, { ...ET.deadpan, lk: [0.7, 0] }, null, { fg: false }); },
  arkC(t) { cam25(WEB.x - 60, WEB.y + 6, 3.1, { dof: 5, Z: 0.08 * pr(t, CUE.spider, LN.t01.end) }); scene(t, null, null, { fg: false }); if (t > CUE.ark - 0.1) { push(540, 330, popK(t, CUE.ark - 0.1, 0.3), -0.03); ransom('АРКАДИЙ', 0, 0, 130, 50715); pop(); } },
  ripN(t) { NIK(1.85, { shake: shakeAt(t), Z: 0.05 * pr(t, RIP, CUE.eightb) }); const k = eo(pr(t, RIP - 0.05, RIP + 0.3)); scene(t, null, NK(t, ex(t, [[0, EMO(EN.panic, {})], [RIP + 0.45, EMO(EN.outrage, { lk: [0.7, 0] })]]), null, [lerp(66, 176, k), lerp(66, 30, k), 'fist'], { r: (x, y) => { if (t > RIP - 0.02) tapeP(x + 34, y - 8, 0, 0.7 + 0.2 * Math.sin(t * 9)); } }), { fg: false }); },
  huntW(t) { TWO({ cx: 600, z: 1.18 }); scene(t, {}, NK(t, EMO(EN.outrage, { lk: [0.7, 0] }), null, [168, 90 + 16 * Math.sin(t * 10), 'open']), { fg: false }); },
  nobT(t) { TOM(1.9); scene(t, { ...ET.eyeroll }, null, { fg: false }); },
  zeroI: stIns(zeroIns),
  crawlW(t) { TWO({ Z: 0.06 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, {}, NK(t, EMO(EN.worried, { lk: [0.2, -0.8] }), [-60, 150, 'fist'], [60, 150, 'fist'], { back: undefined }), { fg: false }); onPlane(1.0, () => {}); },
  quakeI: stIns(quakeIns),
  whoN(t) { NIK(1.8, { Z: 0.05 * pr(t, LN.n04.start, LN.n04.end) }); scene(t, null, NK(t, EMO(EN.confused, { lk: [0.7, -0.1] }), null, [170, 70, 'open']), { fg: false }); },
  trollI: stIns(trollIns),
  lieW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, {}, NK(t, EMO(EN.shock, { lk: [0.7, 0] }), [-104, 0, 'open'], [104, 0, 'open']), { fg: false }); },
  trapT(t) { TOM(1.95); scene(t, { ...ET.smug, lk: [0.7, 0] }, null, { fg: false }); },
  checkI: stIns(checkIns),
  gotN(t) { NIK(1.75); scene(t, null, NK(t, EN.eureka, null, [150, -26, 'point']), { fg: false }); },
  yawnW(t) { const k = sm(pr(t, CUE.aaa, EAT)); cam25(lerp(570, 420, k), lerp(1180, 1240, k), lerp(1.15, 1.6, k), { dof: 5, shake: shakeAt(t) }); const eat = t > EAT, y = t > CUE.aaa - 0.05; scene(t, eat ? { ...ET.alarm, lk: [0.9, 0.2] } : {}, NK(t, eat ? EMO(EN.shock, { jaw: 0, mshape: undefined, smile: -0.4, lk: [0, 0.6] }) : y ? EMO(EN.proud, { lid: 0.75, brow: 0.9, jaw: 0.95, mshape: 'o', m: 0 }) : EMO(EN.smug, { lk: [0.6, -0.1] }), y ? [-150, 10, 'open'] : null, y ? [150, 10, 'open'] : [168, 110, 'open'], { q: take(t, EAT, 0.1) }), { fg: false }); if (eat) slam('АМ!', t, EAT, 50720, 335, 170, 0.04); },
  mat(t) { TOM(2.35, { shake: shakeAt(t), Z: 0.07 }); scene(t, { ...ET.stare, lk: [0.8, 0.1], q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('С*КА', t, CUE.mat, 50725, 335, 180, -0.04); },
  mothT(t) { TWO({ cx: 580, z: 1.2 }); scene(t, { ...ET.furious, lk: [0.8, 0] }, NK(t, EMO(EN.worried, { lk: [0.8, 0.1], mshape: undefined, smile: -0.4 }), [-60, 190, 'fist'], [60, 190, 'fist']), { fg: false }); },
  final(t) { WIDE({}); const on = t > BACK, k = sm(pr(t, CUE.tapeb - 0.25, BACK)) * (1 - sm(pr(t, BACK + 0.2, BACK + 0.5))); scene(t, { ...ET.smug, lk: [0.7, 0] }, NK(t, on ? EMO(EN.dread, { lk: [0.4, -0.5] }) : EMO(EN.sad, { lk: [0.7, 0.2] }), null, [lerp(125, 62, k), lerp(200, 74, k), 'fist'], { r: (x, y) => { if (!on && t > CUE.sub) tapeP(x - 6, y - 6, 0, 0.3 * (1 - k)); } }));
    stShare(t, CUE.sub, CUE.loop + 0.2, 'КТО ХРАПИТ', 50730, 96); }
};
