/* Эп. 43 «Морковь — и видишь в темноте?» — ночной музей авиации.
   Мини-сюжет: Никита съел три кило моркови, идёт в темноте боком, руки вперёд — и лбом в винт истребителя. Том — ночной охранник, гуляет по капоту: «тебя обманули лётчики» →
   газета 1940-го, «Кошачий Глаз» → секретный радар прикрыли морковкой → Том лапой смахивает морковь с капота → +100 000 тонн → витамин A → Никита рыжеет на глазах →
   «есть надо кошачий корм!» → «…Ебать ты кролик. Фонарик включи» — луч → Том уходит, батарейка садится, Никита снова лбом в винт. Петля. */
frame = frame25;
const CUE = { eat: Wd('n01', 2), forehead: Wd('n01', 7), lied: Wd('t01', 5), papers: Wd('t02', 3), y40: Wd('t02', 4), pilot: Wd('t02', 7), shot: Wd('t02', 9), dark: Wd('t02', 12), eye: Wd('t02', 14), inplane: Wd('t03', 4), radar: Wd('t03', 8), silent: Wd('t03', 12), praise: Wd('t03', 13),
  noproof: Wd('t04', 0), own: Wd('t04', 4), grow1: Wd('t04', 5), tons: Wd('t04', 9), need: Wd('t04', 13), vita: Wd('t05', 5), lack: Wd('t05', 1), enough: Wd('t05', 8), orange: Wd('t05', 10), red: Wd('t05', 13), cat: Wd('n06', 1), food: Wd('n06', 6),
  mat: Wd('t06', 0), krolik: Wd('t06', 2), lamp: Wd('t06', 3) + 0.25, sub: Wd('t07', 0), korm: Wd('t07', 3), night: Wd('t07', 7), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const BONK2 = CUE.forehead + 0.12, DIE = LN.t07.end - 0.25, BONK3 = DUR - 0.32, SWIPE = LN.n04.start + 0.75;
const SHAKES = [[BONK2, 0.4, 16], [CUE.lied, 0.25, 6], [CUE.radar, 0.3, 8], [CUE.tons, 0.35, 10], [CUE.red, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.lamp, 0.25, 6], [BONK3, 0.3, 14]];
const EP = { title: ['МОРКОВЬ ДЛЯ', 'ЗРЕНИЯ?'], cens: { '…Ебать': '…Е*АТЬ' }, hot: /^(моркови|лбом|самолёт|обманули|лётчики|темноте|кошачий|глаз|секретный|радар|сто|тысяч|тонн|витамина|рыжим|корм|фонарик|кролик)/i, hideMat: [['t06', '…Ебать', CUE.mat]] };
const GRADE = { sat: 1.28, con: 1.08, bri: 1.1 };
const WALKT = runTravel(0.95, true);
const SIT1 = 2.0;
Object.assign(ST, { TOMP: { x: 805, y: COWL - 246, s: 0.62, flip: true, turn: 0.3, tailFlip: 1 }, TOP: COWL - 4, NIKX: 235, NY: FLOOR - 483,
  sky: airSky, wall: hangarWall, fg: ropeFg, light: hangarLight,
  mid(t) { hangModels(t); hangarFloor(t); planeBody(t); if (t < SWIPE + 0.05) carrotP(640, COWL - 26, 0.8, 1.5); if (t > LN.t07.start - 0.08) flashP(706, COWL - 36, 0.85, -0.2, lampK(t) > 0.5); },
  between(t) { const h = Math.max(0, 1 - Math.abs(t - BONK2 - 0.2) / 0.4, 1 - Math.abs(t - BONK3 - 0.2) / 0.4); propeller(t, h); signP(480); const u = t - SWIPE; if (u >= 0.05 && u < 1) carrotP(640 - u * 330, COWL - 26 - 260 * u + 1500 * u * u, 0.8, 1.5 - u * 9); },
  pose(t) {
    if (t < SIT1) { const x = lerp(1060, 850, pr(t, 0, SIT1)); return { side: 1, x, flip: true, walk: 1, ph: (1060 - x) / tomTravel(), ...ET.smug, lk: [0.6, 0.6] }; }
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start - 0.05) { const k = sm(pr(t, SWIPE - 0.5, SWIPE - 0.1)), b = 1 - sm(pr(t, SWIPE + 0.25, SWIPE + 0.55)); return { side: 1, x: 850, flip: true, swipe: k * b, swX: lerp(150, 285, sm(pr(t, SWIPE - 0.12, SWIPE + 0.1))), swY: -46, headY: -262 + 18 * k * b, ...(t > SWIPE + 0.45 ? ET.smug : ET.hunt), lk: [0.7, 0.8] }; }
    if (t >= LN.t04.start - 0.05 && t < LN.n05.start) return { side: 1, x: 850, flip: true, lie: 1, tailUp: 0, ...ET.deadpan };
    if (t >= LN.t07.start - 0.08) { const x = 830 + (t - LN.t07.start + 0.08) * 92; return { side: 1, x, walk: 1, ph: (x - 830) / tomTravel(), tailUp: 1, turn: -0.55, ...ET.smug, lk: [-0.8, 0.2] }; }
    return {}; },
  life(t) {
    if (t >= LN.t02.start - 0.1 && t < CUE.y40) return { paw: 1, paw2: 1, pawX: 128, pawY: 236, paw2X: 128, paw2Y: 236, lk: [0, 0.8], extra: () => paperP(805, COWL - 96, 0.8, -0.03) };                    // читает газету, держит двумя лапами
    if (t >= CUE.eye - 0.4 && t < LN.t03.start) return { hat: goggles, paw: sm(pr(t, CUE.eye - 0.2, CUE.eye + 0.15)) * (1 - sm(pr(t, CUE.eye + 0.75, CUE.eye + 1.05))), pawX: 120, pawY: 34 };                    // козыряет в лётном шлеме
    if (t >= CUE.lamp - 0.6 && t < LN.t07.start) { const k = sm(pr(t, CUE.lamp - 0.55, CUE.lamp - 0.2)), p = stPaw(222, 190); return { paw: k, pawX: 222, pawY: 190, lk: [0.6, 0.6], extra: k > 0.5 ? () => flashP(p[0] - 22, p[1] - 6, 0.85, -0.55, t > CUE.lamp) : undefined }; }
    return {}; } });
const lampK = t => t > CUE.lamp && t < DIE ? 1 : t >= DIE && t < DIE + 0.35 ? (Math.sin(t * 70) > 0 ? 0.8 : 0.1) : 0;
const SKIN0 = NC.skin, SKIND0 = NC.skinD;
const scene = (t, a, b, o = {}) => { const k = 0.62 * sm(pr(t, CUE.orange, CUE.red + 0.25)) * (1 - sm(pr(t, DIE, DIE + 0.4))); NC.skin = mix(SKIN0, '#ff8420', k); NC.skinD = mix(SKIND0, '#d8600a', k); stScene(t, a, b, { lamp: lampK(t), ...o }); if (lampK(t) > 0 && a) onPlane(1, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; cone(t > LN.t07.start - 0.08 ? 652 : 640, t > LN.t07.start - 0.08 ? COWL - 36 : 978, 250, 1235, 190, 'rgba(255,240,170,0.95)', 0.85 * lampK(t)); radial(240, 1240, 210, 'rgba(255,240,180,1)', 0.35 * lampK(t)); ctx.restore(); }); };
const bagL = t => (x, y) => carrotBag(x, y + 10, 0.72, t), carR = (rot = 0.3, b = 0) => (x, y) => carrotP(x + 8, y - 34, 0.95, rot, b);
/* Никита идёт на ощупь: от винта назад и снова вперёд; NHIT — x, при котором лоб касается втулки */
const NHIT = 318, walkN = t => { const K = [[0, NHIT], [0.35, NHIT], [1.15, 165], [BONK2, NHIT], [BONK2 + 0.12, NHIT], [BONK2 + 0.5, 262], [99, 262]]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return 262; };
const TOM = (z, o = {}) => cam25(ST.TOMP.x - 5, ST.TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + 45, ST.NY + 130, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 540, o.cy ?? 1110, o.z ?? 1.16, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(545, 1120, 1.06, { dof: 5, ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikB', 'whip'], [LN.t02.start - 0.05, 'paperW', 'whip'], [CUE.y40 - 0.1, 'eyeI', 'iris'], [CUE.eye - 0.35, 'eyeT', 'flash'],
  [LN.n03.start - 0.05, 'nikC', 'whip'], [LN.t03.start - 0.05, 'radarI', 'flash'], [LN.n04.start - 0.05, 'whisperW', 'whip'], [LN.t04.start - 0.05, 'lieT', 'whip'], [CUE.grow1 - 0.12, 'hillI', 'iris'],
  [LN.n05.start - 0.05, 'nikD', 'whip'], [LN.t05.start - 0.05, 'vitI', 'flash'], [CUE.orange - 0.12, 'orangeN', 'whip'], [LN.n06.start - 0.05, 'ideaN'], [LN.n06.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.lamp - 0.6, 'lampW', 'whip'], [LN.t07.start - 0.08, 'final']];
const FEEL = { side: 1, hold: [150, 92], holdF: [146, 60], lean: 0.08 };
const SH = {
  cold(t) { WIDE({ Z: 0.05 * sm(pr(t, 0.4, LN.n01.end)), shake: shakeAt(t) }); const x = walkN(t), b = t < 0.4 || (t > BONK2 && t < BONK2 + 0.9);
    scene(t, { ...ET.smug }, { ...FEEL, dx: x - ST.NIKX, gait: 'walk', ph: (x - 165) / WALKT, ...ex(t, [[0, EMO(EN.outrage, { lk: [0.6, 0] })], [BONK2, EMO(EN.shock, { lk: [0.2, -0.4] })]]), squash: take(t, BONK2, 0.2), hold: b ? [92, 30] : [150, 78], holdF: [60, 215], inHandF: bagL(t), hat: () => lumpP(52, -66, 1) });
    onPlane(1, () => { if (t < 0.9 || t > BONK2) dizzy(x + 14, ST.NY - 118, t, t < 0.9 ? 1 : popK(t, BONK2, 0.2)); }); },
  tomA(t) { TOM(lerp(2.0, 2.2, pr(t, LN.t01.start, LN.t01.end)), { shake: shakeAt(t) }); scene(t, { ...ET.deadpan, lk: [0.6, 0.3] }, null, { fg: false }); slam('ТЕБЯ ОБМАНУЛИ', t, CUE.lied - 0.1, 43950, 360, 104, 0.03); },
  nikB(t) { NIK(1.85, { Z: 0.05 * pr(t, LN.n02.start, LN.n02.end) }); scene(t, null, { ...ex(t, [[0, EMO(EN.confused, { lk: [0.7, -0.4] })], [LN.n02.start + 0.6, EMO(EN.outrage, { lk: [0.6, -0.2] })], [LN.n02.start + 2.4, EMO(EN.proud, { lk: [0.3, -0.3] })]]), arms: { l: [-120, 215, 'fist'], r: [150, 60 + 10 * Math.sin(t * 8), 'fist'] }, r: carR(0.4), l: bagL(t), hat: () => lumpP(26, -84) }, { fg: false }); },
  paperW(t) { TOM(1.75, { Z: 0.05 * pr(t, LN.t02.start, CUE.y40) }); scene(t, { ...ET.deadpan }, null, { fg: false }); },
  eyeI: stIns(catsEyeIns),
  eyeT(t) { TOM(2.1, { Z: 0.05 * pr(t, CUE.eye, LN.t02.end) }); scene(t, { ...ET.hunt, lk: [0.3, 0] }, null, { fg: false }); slam('КОШАЧИЙ ГЛАЗ', t, CUE.eye - 0.05, 43955, 400, 116, -0.03); },
  nikC(t) { NIK(1.9, { Z: 0.06 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, null, { ...EMO(EN.awe, { lk: [0.7, -0.4] }), arms: { l: [-120, 215, 'fist'], r: [118, 96, 'fist'] }, r: carR(0.1, 0.35), l: bagL(t), hat: () => lumpP(26, -84) }, { fg: false }); },
  radarI: stIns(radarIns),
  whisperW(t) { TWO({ Z: 0.05 * pr(t, LN.n04.start, LN.n04.end) }); scene(t, {}, { side: 1, dx: 25, lean: 0.12, hold: [106, 70], ...ex(t, [[0, EMO(EN.awe, { lk: [0.8, -0.5] })], [SWIPE + 0.25, EMO(EN.shock, { lk: [0.8, 0.4] })]]), holdF: [60, 215], inHandF: bagL(t), hat: () => lumpP(52, -66) }); },
  lieT(t) { cam25(800, 960, lerp(1.7, 1.8, pr(t, LN.t04.start, CUE.grow1)), { dof: 6 }); scene(t, {}, null, { fg: false }); slam('СВОИ!', t, CUE.own - 0.05, 43957, 400, 150, 0.03); },
  hillI: stIns(hillIns),
  nikD(t) { NIK(1.95, { Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, null, { ...EMO(EN.panic, { lk: [0.7, -0.3] }), arms: { l: [-120, 200, 'fist'], r: [128, 130, 'fist'] }, r: carR(0.2, 0.6), l: bagL(t), hat: () => lumpP(26, -84) }, { fg: false }); },
  vitI: stIns(vitIns),
  orangeN(t) { NIK(1.95, { Z: 0.07 * pr(t, CUE.orange, LN.t05.end), shake: shakeAt(t) }); scene(t, null, { ...ex(t, [[0, EMO(EN.doubt, { lk: [0, 0.8] })], [CUE.red, EMO(EN.horror, { lk: [0, 0.8], pale: 0 })]]), arms: { l: [-104, 128, 'open'], r: [104, 128, 'open'] }, hat: () => lumpP(26, -84) }, { fg: false }); slam('РЫЖИЙ', t, CUE.red - 0.05, 43959, 380, 160, -0.03); },
  ideaN(t) { NIK(1.85, { Z: 0.05 * pr(t, LN.n06.start, LN.n06.end) }); const k = popK(t, CUE.food - 0.15, 0.3); scene(t, null, { ...ex(t, [[0, EN.eureka], [CUE.food - 0.1, EMO(EN.smug, { lk: [0.7, -0.2] })]]), arms: { l: [-120, 215, 'fist'], r: t > CUE.food - 0.15 ? [150, 60, 'fist'] : [150, -20, 'point'] }, r: k > 0 ? (x, y) => catFoodCan(x + 6, y - 40, 0.95 * k, 0.08) : undefined, hat: () => lumpP(26, -84) }, { fg: false }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n06.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n06.end, CUE.mat) }); scene(t, { ...ET.stare, lk: [0.6, 0.3] }, null, { fg: false }); },
  mat(t) { TOM(2.5, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ex(t, [[0, ET.furious], [CUE.krolik + 0.25, ET.facepalm]]), q: take(t, CUE.mat, 0.08), turn: 0 }, null, { fg: false }); slam('Е*АТЬ', t, CUE.mat, 43965, 360, 180, -0.04); slam('ТЫ КРОЛИК', t, CUE.krolik - 0.2, 43966, 520, 110, 0.03); },
  lampW(t) { TWO({ shake: shakeAt(t) }); scene(t, { ...ET.deadpan, lk: [0.6, 0.5], turn: 0.3 }, { side: 1, dx: 20, ...ex(t, [[0, EMO(EN.smug, { lk: [0.7, 0] })], [CUE.lamp, { ...EMO(EN.shock, { lk: [0.4, 0] }), lid: 0.35 }]]), hold: t > CUE.lamp ? [118, 20] : [120, 100], inHand: t > CUE.lamp ? undefined : (x, y) => catFoodCan(x + 6, y - 38, 0.85, 0), holdF: [60, 215], inHandF: t > CUE.lamp ? (x, y) => catFoodCan(x, y + 30, 0.85, 0) : undefined, hat: () => lumpP(52, -66) }); },
  final(t) { WIDE({ shake: shakeAt(t) }); const g = pr(t, DIE - 0.9, BONK3), x = t < DIE - 0.9 ? 215 : lerp(215, NHIT, g), eat = t > CUE.korm - 0.2 && t < DIE - 0.6;
    scene(t, {}, { ...FEEL, dx: x - ST.NIKX, gait: g > 0 && g < 1 ? 'walk' : 'stand', ph: (x - 215) / WALKT, ...ex(t, [[0, EMO(EN.proud, { lk: [0.7, -0.4] })], [DIE, EMO(EN.worried, { lk: [0.6, 0] })], [BONK3, EMO(EN.shock, { lk: [0.2, -0.3] })]]), hold: eat ? [104, 66] : [140, 90], holdF: [60, 215], inHand: (px, py) => catFoodCan(px + 8, py - 34, 0.85, eat ? -0.35 : 0), inHandF: t > DIE ? bagL(t) : undefined, squash: take(t, BONK3, 0.2), hat: () => lumpP(52, -66) });
    onPlane(1, () => { if (t > BONK3) dizzy(x + 14, ST.NY - 118, t, 1); }); stShare(t, CUE.sub, CUE.loop, 'КТО ЕСТ МОРКОВЬ ДЛЯ ЗРЕНИЯ', 43970, 58); }
};
