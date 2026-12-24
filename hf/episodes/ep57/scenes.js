/* Эп. 57 «Кактус спасает от монитора?» — офис.
   Мини-сюжет: Никита купил 12 кактусов и сразу сел на один → «кактусы работают, просто не от излучения» → Турция: кактусы перед и за монитором, поле то же → огромные тоже → рентгена экран не даёт, поле слабеет с шагом → глаза болят, потому что не моргаешь: рука, 20 минут, окно →
   «Двигаю монитор! Ещё подальше!» → провод сдёргивает полку с кактусами → «…Ох*еть. Ёжик» → пинцет, 12 штук (петля: кактус снова на попе). */
frame = frame25;
const CUE = { buy: Wd('n01', 0), twelve: Wd('n01', 1), cact: Wd('n01', 2), rad: Wd('n01', 4), mon: Wd('n01', 5), one: Wd('n01', 8), sat: Wd('n01', 10), work: Wd('t01', 1), just: Wd('t01', 3), absorb: Wd('n02', 3), office: Wd('n02', 4), put: Wd('t02', 2), front: Wd('t02', 4), behind: Wd('t02', 8), meas: Wd('t02', 9), cactw: Wd('t02', 12), nothing: Wd('t02', 15), small: Wd('n03', 4), huge: Wd('t03', 2), field3: Wd('t03', 3), xr: Wd('n04', 5), what: Wd('t04', 0), screen: Wd('t04', 2), xray: Wd('t04', 3), usual: Wd('t04', 7), weak: Wd('t04', 9), hurt: Wd('n05', 6), forget: Wd('t05', 0), blinkw: Wd('t05', 2), less: Wd('t05', 5), third: Wd('t05', 7), twice: Wd('t05', 12), move: Wd('t05', 13), arm: Wd('t05', 16), each20: Wd('t05', 20), wind: Wd('t05', 24), got: Wd('n06', 0), push1: Wd('n06', 1), far: Wd('n06', 3), more: Wd('n06', 4), mat: Wd('t06', 0), hedge: Wd('t06', 1), sub: Wd('t07', 0), tweez: Wd('t07', 3), tw12: Wd('t07', 5), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
CUE.fall = LN.n06.end - 0.1; FALL = CUE.fall; CUE.hit = FALL + 0.5; MUGT = LN.n04.start + 0.9; CUE.mug = MUGT; CUE.mugl = MUGT + 0.5;
MONX = t => t < CUE.push1 - 0.1 ? 640 : lerp(640, 700, sm(pr(t, CUE.push1, CUE.push1 + 0.6))) + 45 * sm(pr(t, CUE.far, CUE.far + 0.5)) + 45 * sm(pr(t, CUE.more, FALL));
const SHAKES = [[CUE.sat, 0.4, 10], [CUE.nothing, 0.25, 6], [CUE.huge, 0.25, 7], [CUE.mugl, 0.3, 8], [CUE.xray, 0.25, 6], [CUE.twice, 0.25, 6], [CUE.hit - 0.1, 0.8, 18], [CUE.mat, 0.5, 14], [CUE.hedge, 0.4, 10]];
const EP = { title: ['КАКТУС', 'ОТ МОНИТОРА?'], cens: { '…Охуеть.': '…Ох*еть.' }, hot: /^(двенадцать|кактусов|кактусы|кактус|излучения|монитора|монитор|сел|впитывает|офис|турецкие|ничего|маленькие|огромные|поле|рентгеном|рентгена|слабеет|шагом|глаза|моргать|моргают|треть|вдвое|вытянутую|руку|двадцать|минут|окно|подальше|ёжик|пинцет)/i, hideMat: [['t06', '…Охуеть', LN.t06.start]] };
const GRADE = { sat: 1.23, con: 1.05, bri: 1.0 };
const tie = tt => { const T = ST.TOMP, x = T.x - 2, y = T.y + 128 * T.s; push(x, y, 0.62); piece([[-20, -14], [20, -14], [13, 16], [-13, 16]], '#e8343c', { raw: true, lw: 5 }); piece([[-13, 16], [13, 16], [28, 128], [0, 158], [-28, 128]], '#e8343c', { raw: true, lw: 5 }); [40, 76, 112].forEach(q => stroke([[-18, q + 8], [18, q - 8]], '#ffd23a', 9)); pop(); };
Object.assign(ST, { TOMP: { x: 900, y: TUM - 258, s: 0.62, flip: true, turn: 0.3 }, TOP: TUM - 14, NIKX: 288, NY: 1217, sky: sky57, wall: wall57, fg: fg57, light: light57, mid: mid57, between: desk57,
  front: t => { if (t > CUE.push1 - 0.1 && t < LN.t06.start - 0.25) monP(MONX(t), t); cactFall(t); if (t < CUE.sat - 0.55 || (t > CUE.sat - 0.05 && t < LN.t01.start - 0.03) || t > LN.t07.start - 0.08) cactusP(BUTT(t), 1512, 0.7, 3, -1.45); },
  pose(t) {
    if (t >= LN.n02.start - 0.1 && t < LN.t02.start) { const a = Math.sin(t * 6); return { side: 1, x: 960 + 12 * a, flip: true, swipe: 0.6 + 0.35 * Math.sin(t * 9), swX: 244, swY: -40, headY: -210, tilt: 0.14, ...ET.hunt, lk: [0.8, 0.7] }; }
    if (t >= LN.n03.start - 0.1 && t < LN.t03.start) { const k = pr(t, LN.n03.start - 0.1, LN.t03.start), x = lerp(850, 990, k); return { side: 1, x, walk: 1, ph: (x - 850) / tomTravel(), ...ET.stare, lk: [0.7, 0] }; }
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start) { const k = sm(pr(t, MUGT - 0.35, MUGT + 0.12)) * (1 - sm(pr(t, MUGT + 0.35, MUGT + 0.6))); return { side: 1, x: 790, flip: true, swipe: k, swX: 262, swY: -76, ...(t > MUGT ? ET.smug : ET.stare), lk: [0.8, 0.3] }; }
    if (t >= LN.n05.start - 0.1 && t < LN.t05.start) return { side: 1, x: 920, flip: true, lie: 1, tailUp: 0, ...ET.bliss };
    if (t >= CUE.push1 - 0.1 && t < LN.t06.start - 0.25) return { side: 1, x: 965 + 45 * pr(t, CUE.push1, FALL), flip: true, ...(t > FALL ? ET.alarm : ET.stare), lk: [0.8, t > FALL ? -0.3 : 0] }; return {}; },
  life(t) { if (t >= LN.t01.start - 0.05 && t < LN.t01.end + 0.1) return { paw: 1, pawX: 178, pawY: 80, extra: tie }; if (t >= LN.t05.start - 0.05 && t < CUE.less - 0.2) return { paw: 1, pawX: 178, pawY: 60, extra: tie };
    if (t >= LN.t07.start - 0.1) return { paw: 1, pawX: 178, pawY: 60, extra: tt => { tie(tt); const [x, y] = stPaw(178, 60), o = 7 + 6 * Math.abs(Math.sin(tt * 7)); push(x - 6, y - 8, 1, -0.4); [-1, 1].forEach(d => { stroke([[0, 20], [d * o, -40], [d * 2, -96]], '#1c1512', 13); stroke([[0, 20], [d * o, -40], [d * 2, -96]], '#c8d4e8', 7); }); pop(); } }; return { extra: tie }; } });
const BUTT = t => (t > LN.t07.start - 0.08 ? 288 : 288 + SITX(t)) - 66, SITX = t => 0;
const headset = () => { stroke(spline([[-104, -20], [-84, -96], [0, -122], [84, -96], [104, -20]], false, 7), '#1c1512', 19); stroke(spline([[-104, -20], [-84, -96], [0, -122], [84, -96], [104, -20]], false, 7), '#5a6ae0', 11); [-1, 1].forEach(d => ellP(d * 106, -2, 19, 30, '#5a6ae0', { seed: 57500, lw: 4 })); stroke(spline([[-106, 22], [-92, 62], [-46, 70]], false, 6), '#1c1512', 8); ellP(-42, 70, 12, 10, '#1c1512', { seed: 57501, line: false }); };
const scene = (t, a, b, o = {}) => stScene(t, a ? { hat: headset, ...a } : a, b, o);
const CAC = (k, s = 0.72) => (x, y) => cactusP(x, y + 20, s, k);
const redEye = () => { [-1, 1].forEach(d => [[14, -26, 26, -14], [44, -24, 34, -12], [16, 14, 26, 4], [44, 12, 34, 2]].forEach(([a, b, c, e]) => stroke([[d * a, b], [d * c, e]], '#ff4a4a', 3.4))); [-34, 34].forEach(x => stroke(spline([[x - 24, 34], [x, 42], [x + 24, 34]], false, 4), '#c89ab0', 6)); };
/* Никита-ёжик: иголки по силуэту + кактус на макушке */
const spk = (X, Y, a, L = 30) => { stroke([[X, Y], [X + Math.cos(a) * L, Y + Math.sin(a) * L]], '#1c1512', 7); stroke([[X, Y], [X + Math.cos(a) * L * 0.8, Y + Math.sin(a) * L * 0.8]], '#ffe9a8', 3); };
const spikesH = () => { for (let i = 0; i < 15; i++) { const a = -3.0 + i * 0.205; spk(Math.cos(a) * 88, -10 + Math.sin(a) * 88, a, 32 + (i % 3) * 7); } [[-62, 40, 2.6], [62, 44, 0.5], [-8, 74, 1.5]].forEach(([x, y, a]) => spk(x, y, a, 22)); push(8, -94, 0.72, 0.16); cactusP(0, 10, 1, 1); pop(); };
const spikesB = P => { push(P.x, P.y, P.s); for (let i = 0; i < 26; i++) { const x = -78 + (i % 6) * 31 + (Math.floor(i / 6) % 2) * 12, y = 142 + Math.floor(i / 6) * 38; spk(x, y, (x < 0 ? 2.7 : 0.4) + (i % 3) * 0.2, 26); } [[-104, 160, 3.1], [-122, 200, 2.9], [104, 160, 0], [124, 196, 0.3]].forEach(q => spk(...q)); pop(); cactusP(P.x + 96, P.y + 260, 0.55, 2, 1.1); cactusP(P.x - 100, P.y + 272, 0.55, 0, -1.2); };
const HEDGE = (t, e, o = {}) => ({ hat: spikesH, top: spikesB, ...e, arms: { l: [-158, 90, 'open'], r: [158, 90, 'open'] }, ...o });
const TOM = (z, o = {}) => cam25((o.x ?? ST.TOMP.x) - 8, ST.TOMP.y + (o.dy ?? 90), z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + (o.dx ?? 40), ST.NY + (o.dy ?? 90), z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 570, o.cy ?? 1190, o.z ?? 1.15, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(556, 1165, 1.05, { dof: 5, ...o });

const SHOTS = [[0, 'cold'], [CUE.twelve + 0.55, 'shelfW', 'whip'], [CUE.one - 0.2, 'sitW', 'whip'], [LN.t01.start - 0.03, 'workT', 'whip'], [LN.n02.start - 0.05, 'absW', 'whip'], [LN.t02.start - 0.05, 'turkI', 'iris'], [LN.n03.start - 0.05, 'smallN', 'whip'], [LN.t03.start - 0.05, 'bigI', 'flash'], [LN.n04.start - 0.05, 'xrayW', 'whip'], [LN.t04.start - 0.05, 'whatT', 'whip'], [CUE.screen - 0.45, 'fieldI', 'iris'], [LN.n05.start - 0.05, 'eyesN', 'whip'], [LN.t05.start - 0.05, 'blinkT', 'whip'], [CUE.less - 0.25, 'eyeI', 'flash'], [LN.n06.start - 0.05, 'gotN', 'whip'], [CUE.push1 - 0.1, 'pushW', 'whip'], [LN.t06.start - 0.25, 'mat', 'whip'], [CUE.hedge - 0.08, 'hedgeN', 'whip'], [LN.t07.start - 0.08, 'final', 'whip']];
const SH = {
  cold(t) { WIDE({ Z: 0.05 * sm(pr(t, 0.3, 1.5)) }); scene(t, { ...ET.stare, lk: [0.7, 0] }, { side: 1, turn: 0.7, hold: [112, 168], inHand: CAC(1, 0.7), ...EMO(EN.horror, { lk: [0.2, 0] }) }); },
  shelfW(t) { cam25(500, 1090, 1.2, { dof: 4, Z: 0.05 * pr(t, CUE.cact, CUE.one) }); scene(t, {}, { ...EMO(EN.proud, { lk: [0.2, -0.8] }), arms: { l: [-120, -20, 'point'], r: [134, 90, 'fist'] }, r: CAC(1) }, { fg: false }); },
  sitW(t) { cam25(400, 1330, 1.55, { dof: 5, shake: shakeAt(t) }); const k = t < CUE.sat - 0.05 ? 0 : 1, j = k * Math.max(0, Math.sin(clamp((t - CUE.sat + 0.05) / 0.5) * 3.14)); scene(t, {}, { side: 1, turn: 0.7, dy: -70 * j, ...EMO(k ? EN.horror : EN.proud, { lk: [0.2, 0] }), hold: k ? [60, 40] : [112, 168], inHand: k ? undefined : CAC(1, 0.7) }, { fg: false }); },
  workT(t) { TOM(1.9, { Z: 0.05 * pr(t, LN.t01.start, LN.t01.end) }); scene(t, { ...ET.smug, lk: [0.7, 0.2] }, null, { fg: false }); },
  absW(t) { TWO({}); scene(t, {}, { ...EMO(EN.outrage, { lk: [0.7, 0] }), arms: { l: [-134, 90, 'fist'], r: [134, 90 + 6 * Math.sin(t * 8), 'fist'] }, l: CAC(4), r: CAC(1) }); },
  turkI: stIns(turkIns),
  smallN(t) { NIK(1.75); scene(t, null, { ...EMO(EN.doubt, { lk: [0.6, 0.4] }), arms: { l: REST.l, r: [120, 70, 'fist'] }, r: CAC(0, 0.45) }, { fg: false }); },
  bigI: stIns(bigIns),
  xrayW(t) { TWO({ cx: 580, z: 1.18, shake: shakeAt(t) }); scene(t, {}, { ...EMO(t > CUE.mugl ? EN.shock : EN.panic, { lk: [0.8, t > CUE.mugl ? 0.7 : 0] }), dx: 30, arms: { l: [-60, 170, 'fist'], r: [140, 140, 'fist'] }, l: CAC(4), r: CAC(1) }, { fg: false }); },
  whatT(t) { TOM(2.2); scene(t, { ...ET.eyeroll }, null, { fg: false }); },
  fieldI: stIns(fieldIns),
  eyesN(t) { NIK(1.95, { dy: 50 }); scene(t, null, { hat: redEye, ...EMO(EN.sad, { lk: [0.5 * Math.sin(t * 3), 0] }), arms: { l: [-104, 20, 'fist'], r: REST.r } }, { fg: false }); },
  blinkT(t) { TOM(2.05); scene(t, { ...ET.lecture, lk: [0.7, 0] }, null, { fg: false }); },
  eyeI: stIns(eyeIns),
  gotN(t) { NIK(1.75); scene(t, null, { ...EMO(EN.eureka, { lk: [0.7, 0] }), arms: { l: REST.l, r: [150, -26, 'point'] } }, { fg: false }); },
  pushW(t) { TWO({ cx: 540, z: 1.12, shake: shakeAt(t) }); const mx = MONX(t), dn = t > CUE.hit - 0.05, dx = dn ? 40 : Math.min(mx - 640 + 168, 296) * (1 - 0.8 * sm(pr(t, FALL + 0.05, CUE.hit))); scene(t, {}, dn ? HEDGE(t, EN.shock, { dx: 20 }) : { side: 1, dx, turn: 0.7, lean: 0.12, gait: 'walk', ph: (mx - 640) / runTravel(0.95, true), hold: [150, 60], holdF: [146, 84], ...EMO(t > FALL ? EN.shock : EN.proud, { lk: [t > FALL ? 0 : 0.6, t > FALL ? -1 : 0] }) }, { fg: false }); if (t > CUE.hit) slam('ХРУСЬ!', t, CUE.hit, 57520, 335, 165, 0.04); },
  mat(t) { TOM(2.25, { shake: shakeAt(t), Z: 0.07 }); scene(t, { ...ET.stare, lk: [0.7, 0.3], q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('ОХ*ЕТЬ', t, CUE.mat - 0.05, 57525, 335, 165, -0.04); },
  hedgeN(t) { NIK(1.7, { dx: 0, dy: 110, shake: shakeAt(t) }); scene(t, null, HEDGE(t, EMO(EN.sad, { lk: [0.6, 0] })), { fg: false }); slam('ЁЖИК', t, CUE.hedge - 0.05, 57527, 335, 190, 0.03); },
  final(t) { WIDE({}); scene(t, { ...ET.smug, lk: [0.7, 0.2] }, { side: 1, turn: 0.7, hat: spikesH, ...EMO(t > CUE.tw12 ? EN.horror : EN.dread, { lk: [0.7, 0] }), hold: [112, 168], inHand: CAC(1, 0.7) }); stShare(t, CUE.sub, CUE.loop + 0.2, 'У КОГО КАКТУС', 57530, 88); }
};
