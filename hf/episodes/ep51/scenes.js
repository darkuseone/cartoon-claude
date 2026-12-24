/* Эп. 51 «Язык примёрз к железу?» — зимняя детская площадка.
   Мини-сюжет: Никита языком примёрз к качелям, Том приходит с чайником → «не дёргай» → «резко, как пластырь!» → норвежцы: 84 свиных языка, больше чем в половине опытов кусок остался на железе → опаснее всего −5…−15, сегодня −10 → Том лижет деревянное сиденье: дерево не держит → железо крадёт тепло →
   дышать, тёплая вода → отпустило! → «лизнуть быстрее, чем замёрзнет!» → чпок → «…Да ё* твою мать. Опять?!» → Том уходит за чайником (петля: в начале он с ним приходит). */
frame = frame25;
const CUE = { tng: Wd('n01', 2), swg: Wd('n01', 4), stuck: Wd('n01', 5), adult: Wd('t01', 0), nopull: Wd('t01', 2), whyw: Wd('n02', 0), sharp: Wd('n02', 3), plaster: Wd('n02', 5), norw: Wd('t02', 0), stick: Wd('t02', 2), eighty: Wd('t02', 5), yank: Wd('t02', 10), more: Wd('t02', 11), piece: Wd('t02', 16), pie: Wd('n03', 0), lang: Wd('n03', 1), danger: Wd('t03', 1), m5: Wd('t03', 8), m15: Wd('t03', 11), today: Wd('t03', 13), why2: Wd('n04', 1), wood: Wd('n04', 3), noton: Wd('n04', 4),
  ironw: Wd('t04', 0), takes: Wd('t04', 1), saliva: Wd('t04', 4), freeze: Wd('t04', 5), regret: Wd('t04', 10), what: Wd('n05', 1), calm: Wd('t05', 0), breathe: Wd('t05', 2), pour: Wd('t05', 6), boil: Wd('t05', 9), self: Wd('t05', 11), free: Wd('n06', 0), got: Wd('n06', 1), lickw: Wd('n06', 3), faster: Wd('n06', 4), mat: Wd('t06', 1), again: Wd('t06', 4), sub: Wd('t07', 0), iam: Wd('t07', 3), kettle: Wd('t07', 5), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const FREE = LN.n06.start + 0.05, STUCK = LN.n06.end + 0.22; CUE.fre = FREE; CUE.stk = STUCK;
const SHAKES = [[CUE.stuck, 0.25, 6], [CUE.sharp, 0.4, 8], [CUE.yank, 0.35, 10], [CUE.piece - 0.1, 0.3, 8], [CUE.lang, 0.25, 6], [CUE.today, 0.25, 6], [FREE, 0.3, 9], [STUCK, 0.4, 14], [CUE.mat, 0.5, 16]];
const EP = { title: ['ЯЗЫК ПРИМЁРЗ', 'К ЖЕЛЕЗУ?'], cens: { 'ёб': 'ё*' }, hot: /^(языком|языка|язык|качелям|примёрз|дёргай|резко|пластырь|восемьдесят|четыре|больше|половине|кусок|железе|железу|железо|минус|пяти|пятнадцати|десять|дереву|мгновенно|замерзает|замёрзнет|дыши|тёплую|кипяток|лизнуть|отпустило|опять|чайником)/i, hideMat: [['t06', 'ёб', LN.t06.start], ['t06', '…Да', LN.t06.start], ['t06', 'твою', LN.t06.start]] };
const GRADE = { sat: 1.24, con: 1.06, bri: 1.0 };
const POUR = t => sm(pr(t, CUE.self - 0.45, CUE.self)) * (1 - sm(pr(t, LN.n06.start + 0.5, LN.n06.start + 1.1)));
const SX = t => 852 + 24 * Math.sin(t * 1.7) - 172 * POUR(t);
const isStuck = t => t < FREE || t > STUCK;
/* рот Никиты в мире по наклону корпуса (боком) → язык до стойки */
const NDX = 62, mouthW = (dx, lean) => { const rx = 42, ry = -256; return [ST.NIKX + dx + (-6 + rx * Math.cos(lean) - ry * Math.sin(lean)) * ST.NIKS, ST.NY + (318 + rx * Math.sin(lean) + ry * Math.cos(lean)) * ST.NIKS]; };
let NKL = null;
const tomScarf = t => () => scarfP(118, ['#ffcf3a', '#e8384a'], 1, t);
Object.assign(ST, { TOMP: { x: 852, y: SEAT - 244, s: 0.62, flip: true, turn: 0.3 }, TOP: SEAT - 6, NIKX: 288, NY: 1217, sky: sky51, wall: t => { yard51(t); snowP(t, 26, 51600, 4, 8, 130); }, fg: fg51, light: light51, mid: mid51, between: t => { swing51(t, SX(t)); },
  front: t => { pileP(); if (NKL) { const [x, y] = mouthW(NKL.dx, NKL.lean); if (isStuck(t)) tongueP(x - 8, y + 4, POLE - 14, 1290, NKL.jit); } if (POUR(t) > 0.9 && t < FREE + 0.3) for (let i = 0; i < 6; i++) { const k = (t * 2.2 + i / 6) % 1; push(POLE + 14, 1190 + 170 * k); drop(0, 0, 0.55, 51610); pop(); } },
  pose(t) {
    const sc = { hat: tomScarf(t) }, mouthKettle = (x, flip) => tt => kettleP(x + (flip ? -1 : 1) * 132, 1716 - 74, 0.56, 0.05 * Math.sin(tt * 8), tt);
    if (t < LN.t01.start - 0.03) { const k = pr(t, 0.0, LN.n01.end - 0.4), x = lerp(1040, 800, k); return { side: 1, ...sc, x, y: 1716, flip: true, walk: k < 1 ? 1 : 0, ph: (1040 - x) / tomTravel(), ...ET.deadpan, lk: [0.9, 0], extra: mouthKettle(x, 1) }; }
    if (t >= LN.t07.start - 0.1) { const k = pr(t, CUE.iam - 0.2, CUE.loop + 0.5), x = lerp(790, 1010, k), go = k > 0; return { side: 1, ...sc, x, y: 1716, flip: !go, walk: go ? 1 : 0, ph: (x - 790) / tomTravel(), ...(go ? ET.smug : ET.deadpan), lk: [0.7, 0] }; }
    if (t >= LN.n02.start - 0.1 && t < LN.t02.start) { const x = SX(t) + 6; return { side: 1, ...sc, x, flip: true, swipe: 0.7 + 0.3 * Math.sin(t * 8), swX: 250, swY: -150 + 60 * Math.sin(t * 8), ...ET.sneaky, lk: [0.8, 0.1] }; }
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start) { const a = Math.sin(t * 9); return { side: 1, ...sc, x: SX(t) + 14, flip: true, lie: 1, tailUp: 0, ...ET.bliss, tongue: 1.1 + 0.5 * a, tilt: 0.24 + 0.08 * a }; }
    if (t >= CUE.self - 0.6 && t < CUE.got + 0.2) { const p = POUR(t); return { side: 1, ...sc, x: SX(t) + 22, flip: true, swipe: 1, swX: 262, swY: -190, ...ET.smug, lk: [0.8, 0.4], extra: tt => kettleP(SX(tt) + 22 - 152, SEAT - 6 - 128, 0.72, -0.5 * p, tt, { cold: 1 }) }; }
    return {}; },
  life(t) { const sc = { hat: tomScarf(t) }, tea = s => { const px = lerp(150, 92, s), py = lerp(200, 96, s); return { ...sc, paw: 1, pawX: px, pawY: py, tilt: 0.06 * s, extra: tt => { const [x, y] = stPaw(px, py); cupT(x - 6, y - 14, tt); } }; };
    if (t >= LN.t01.start - 0.05 && t < CUE.nopull) return tea(0.2); if (t >= CUE.nopull && t < LN.n02.start) return { ...sc, paw: 1, pawX: 178, pawY: 60 };
    if (t >= LN.n05.start - 0.1 && t < LN.t05.start) return tea(0.5 + 0.5 * Math.sin(t * 5)); if (t >= LN.t05.start - 0.1 && t < CUE.breathe) return tea(0.1);
    if (t >= CUE.lickw - 0.2 && t < LN.t06.start) return { ...sc, paw: 1, pawX: 178, pawY: 90 };
    return sc; } });
const scene = (t, a, b, o = {}) => { ST.TOMP.x = SX(t); NKL = b && b.side && b.lean != null ? { dx: b.dx, lean: b.lean, jit: b.jit ?? 0 } : null; stScene(t, a, b, o); };
const nHat = t => () => { scarfP(112, ['#3ab8a0', '#ffffff'], 0, t); knitHat(t); };
/* Никита у стойки боком: pull 0..1 — тянет назад */
const AT = (t, e, pull = 0, o = {}) => ({ side: 1, dx: NDX, gait: 'stand', lean: lerp(0.12, -0.06, pull) + 0.012 * Math.sin(t * 9), jit: 0.3 + pull, tilt: 0.03 * Math.sin(t * 8), hat: nHat(t), hold: [lerp(90, 118, pull), lerp(214, 176, pull) + 5 * Math.sin(t * 13)], holdF: [lerp(96, 124, pull), lerp(168, 130, pull)], ...e, sweat: 0, ...o });
const TOM = (z, o = {}) => cam25((o.x ?? 846), ST.TOMP.y + (o.dy ?? 80), z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + (o.dx ?? 100), ST.NY + (o.dy ?? 90), z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 575, o.cy ?? 1190, o.z ?? 1.14, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(558, 1180, 1.04, { dof: 5, ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'adultT', 'whip'], [LN.n02.start - 0.05, 'whyW', 'whip'], [LN.t02.start - 0.05, 'labI', 'flash'], [LN.n03.start - 0.05, 'pieN', 'whip'], [LN.t03.start - 0.05, 'frostI', 'iris'], [LN.n04.start - 0.05, 'woodW', 'whip'], [LN.t04.start - 0.05, 'heatI', 'flash'], [LN.n05.start - 0.05, 'whatW', 'whip'], [LN.t05.start - 0.05, 'calmT', 'whip'], [CUE.breathe - 0.15, 'helpI', 'iris'], [CUE.self - 0.45, 'pourW', 'whip'], [CUE.got - 0.08, 'ideaN', 'whip'], [CUE.faster + 0.1, 'lickW', 'whip'], [CUE.mat - 0.2, 'mat', 'whip'], [CUE.again - 0.05, 'againW', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.05 * sm(pr(t, 0.3, 3)), shake: shakeAt(t) }); scene(t, {}, AT(t, EMO(EN.panic, { lk: [0.7, 0.2] }), 0.35 + 0.35 * Math.sin(t * 6)), { nikFront: true }); },
  adultT(t) { TOM(1.95, { Z: 0.05 * pr(t, LN.t01.start, LN.t01.end) }); scene(t, { ...(t < CUE.nopull ? ET.deadpan : ET.grave), lk: [0.7, 0] }, null, { fg: false }); },
  whyW(t) { TWO({ z: 1.22, cx: 540, shake: shakeAt(t) }); const p = t > CUE.sharp - 0.2 ? 0.7 + 0.3 * Math.sin(t * 22) : 0.1; scene(t, {}, AT(t, EMO(t > CUE.sharp - 0.2 ? EN.outrage : EN.confused, { lk: [0.7, 0] }), p, { gait: 'stand' }), { fg: false, nikFront: true }); },
  labI: stIns(labIns),
  pieN(t) { NIK(1.8, { Z: 0.06 * pr(t, LN.n03.start, LN.n03.end), shake: shakeAt(t) }); scene(t, null, AT(t, EMO(EN.horror, { lk: [0.6, 0.6] }), 0), { fg: false }); },
  frostI: stIns(frostIns),
  woodW(t) { TWO({ cx: 600, z: 1.2 }); scene(t, {}, AT(t, EMO(EN.confused, { lk: [0.9, 0.1] }), 0.2), { fg: false, nikFront: true }); },
  heatI: stIns(heatIns),
  whatW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, { ...ET.smug, lk: [0.7, 0] }, AT(t, EMO(EN.sad, { lk: [0.8, 0] }), 0.1), { fg: false, nikFront: true }); },
  calmT(t) { TOM(2.0); scene(t, { ...ET.stare, lk: [0.7, 0] }, null, { fg: false }); },
  helpI: stIns(helpIns),
  pourW(t) { TWO({ cx: 520, z: 1.28, shake: shakeAt(t) }); scene(t, {}, t < FREE ? AT(t, EMO(EN.worried, { lk: [0.7, 0] }), 0.1) : { hat: nHat(t), dx: 20, ...EMO(EN.awe, { lk: [0.6, 0] }), arms: { l: [-104, 20, 'open'], r: [104, 20, 'open'] }, q: take(t, FREE, 0.12) }, { fg: false, nikFront: true }); },
  ideaN(t) { NIK(1.7, { dx: 40 }); scene(t, null, { hat: nHat(t), ...EN.eureka, arms: { l: REST.l, r: [150, -26, 'point'] } }, { fg: false }); },
  lickW(t) { const k = eo(pr(t, STUCK - 0.16, STUCK)); TWO({ cx: 540, z: 1.24, shake: shakeAt(t), Z: 0.05 * pr(t, CUE.faster, STUCK) }); scene(t, t > STUCK ? { ...ET.eyeroll } : { ...ET.stare, lk: [0.8, 0] }, AT(t, t > STUCK ? EMO(EN.shock, { lk: [0.7, 0.3] }) : EMO(EN.smug, { lk: [0.7, 0] }), 0, { dx: lerp(-20, NDX, k), lean: lerp(-0.1, 0.12, k), ...(t < STUCK ? { hold: [96, 200], holdF: [90, 170] } : {}) }), { fg: false, nikFront: true }); if (t > STUCK) slam('ЧПОК!', t, STUCK, 51720, 335, 165, 0.04); },
  mat(t) { TOM(2.3, { shake: shakeAt(t), Z: 0.07 }); scene(t, { ...ET.stare, lk: [0.7, 0], q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('Ё* ТВОЮ МАТЬ', t, CUE.mat - 0.05, 51725, 335, 112, -0.04); },
  againW(t) { TWO({ z: 1.2 }); scene(t, { ...ET.facepalm, hat: undefined }, AT(t, EMO(EN.dread, { lk: [0.7, 0.2] }), 0.1), { fg: false, nikFront: true }); },
  final(t) { WIDE({}); scene(t, {}, AT(t, ex(t, [[0, EMO(EN.sad, { lk: [0.8, 0.2] })], [CUE.kettle, EMO(EN.panic, { lk: [0.7, 0.2] })]]), t > CUE.kettle ? 0.35 + 0.35 * Math.sin(t * 6) : 0.1), { nikFront: true }); stShare(t, CUE.sub, CUE.loop + 0.2, 'КТО ТАК ДЕЛАЛ', 51730, 88); }
};
