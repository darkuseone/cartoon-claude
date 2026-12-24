/* Эп. 54 «Полнолуние сводит с ума?» — обсерватория.
   Мини-сюжет: Никита разбил телефон, наорал на начальника, съел торт → «торт был мой, а луна ни при чём» → океан огромный, а ты нет → 8 из 10 верят, но 771 пациент в Монреале: связь ноль → влияет только на сон (за несколько дней до полнолуния ложатся позже) → шторы, раньше, не звони →
   «Луна мешает спать! Сейчас я её выключу!» → рычаг «КУПОЛ», створка бьёт по телескопу, хрясь → «…Еб*ть ты астроном» → «И торт верни»: створка снова открывается, луна на месте (петля). */
frame = frame25;
const CUE = { moon: Wd('n01', 0), phone: Wd('n01', 3), boss: Wd('n01', 6), cake: Wd('n01', 10), mine: Wd('t01', 2), luna: Wd('t01', 4), notguilty: Wd('n02', 3), oceans: Wd('n02', 5), sixty: Wd('n02', 10), water: Wd('n02', 12), ocean: Wd('t02', 0), younot: Wd('t02', 2), tide: Wd('t02', 7), notin: Wd('t02', 15), nurses: Wd('n03', 1), crazy: Wd('n03', 6), believe: Wd('t03', 0), eight: Wd('t03', 1), montreal: Wd('t03', 6), seven: Wd('t03', 8), zero: Wd('t03', 15), nothing: Wd('n04', 6), sleepw: Wd('t04', 1), few: Wd('t04', 3), later: Wd('t04', 9), half: Wd('t04', 15), todo: Wd('n05', 2), curt: Wd('t05', 2), earlier: Wd('t05', 4), nocall: Wd('t05', 6), night: Wd('t05', 12), got: Wd('n06', 0), prevents: Wd('n06', 2), now: Wd('n06', 4), off: Wd('n06', 7), mat: Wd('t06', 0), astro: Wd('t06', 2), sub: Wd('t07', 0), cake2: Wd('t07', 3), giveb: Wd('t07', 4), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const PULL = LN.n06.end - 0.1; CUE.pull = PULL; CRASH = LN.n06.end + 0.42; CUE.crsh = CRASH + 0.36; GLOBT = LN.n04.start + 0.9; CUE.glob = GLOBT; const GL = GLOBT + 0.53; CUE.globl = GL;
LEVER = t => sm(pr(t, PULL - 0.25, PULL)); SHUT = t => sm(pr(t, PULL, CRASH + 0.15)) * (1 - 0.92 * sm(pr(t, CUE.cake2 - 0.5, CUE.loop)));
const SHAKES = [[CUE.moon, 0.3, 7], [CUE.water, 0.25, 6], [CUE.crazy, 0.25, 6], [CUE.seven, 0.25, 6], [CUE.zero, 0.3, 8], [GL, 0.3, 8], [CUE.crsh, 0.5, 18], [CUE.mat, 0.5, 14]];
const EP = { title: ['ПОЛНОЛУНИЕ', 'СВОДИТ С УМА?'], cens: { '…Ебать': '…Еб*ть' }, hot: /^(полнолуние|полнолунием|полнолуния|телефон|начальника|начальнику|торт|луна|океаны|океан|огромный|шестьдесят|вода|прилив|ванне|медсёстры|ума|восемь|десяти|семьсот|семьдесят|одного|ноль|сон|позже|полчаса|шторы|пораньше|три|ночи|выключу|астроном)/i, hideMat: [['t06', '…Ебать', LN.t06.start], ['t06', 'ты', LN.t06.start]] };
const GRADE = { sat: 1.2, con: 1.07, bri: 1.05 };
Object.assign(ST, { TOMP: { x: 870, y: TUM - 258, s: 0.62, flip: true, turn: 0.3 }, TOP: TUM - 14, NIKX: 288, NY: 1217, sky: sky54, wall: wall54, fg: fg54, light: light54, mid: mid54, between: desk54,
  front: t => { if (t > LN.n02.start - 0.1 && t < LN.t02.start) { const [x, y] = SPOT(t); glowAdd(x, y, 70, 'rgba(255,245,190,1)', 0.8); ellP(x, y, 26, 18, '#fff6c8', { seed: 54600, line: false }); } },
  pose(t) {
    if (t >= LN.n02.start - 0.1 && t < LN.t02.start) { const a = Math.sin(t * 6); return { side: 1, x: 900 + 14 * a, flip: true, swipe: 0.75 + 0.25 * Math.sin(t * 9), swX: 250 + 20 * a, swY: -16 + 50 * Math.max(0, Math.sin(t * 9)) * -1, headY: -210, tilt: 0.16, ...ET.hunt, lk: [0.8, 0.8] }; }
    if (t >= LN.n03.start - 0.1 && t < LN.t03.start) { const k = pr(t, LN.n03.start - 0.1, LN.t03.start), x = lerp(780, 960, k); return { side: 1, x, walk: 1, ph: (x - 780) / tomTravel(), ...ET.stare, lk: [0.7, 0] }; }
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start) { const k = sm(pr(t, GLOBT - 0.35, GLOBT + 0.12)) * (1 - sm(pr(t, GLOBT + 0.35, GLOBT + 0.6))); return { side: 1, x: 828, flip: true, swipe: k, swX: 262, swY: -84, ...(t > GLOBT ? ET.smug : ET.stare), lk: [0.8, 0.3] }; }
    if (t >= LN.n05.start - 0.1 && t < LN.t05.start) return { side: 1, x: 880, flip: true, lie: 1, tailUp: 0, ...ET.bliss };
    if (t >= CUE.now - 0.1 && t < LN.t06.start - 0.25) return { side: 1, x: 900, flip: true, ...(t > PULL ? ET.alarm : ET.stare), lk: [0.8, 0] };
    return {}; },
  life(t) { if (t >= LN.t01.start - 0.05 && t < LN.n02.start) return { paw: 1, pawX: 178, pawY: 96 }; if (t >= LN.t04.start - 0.05 && t < CUE.few) return { paw: 1, pawX: 178, pawY: 70 }; if (t >= LN.t07.start - 0.1) { const a = Math.sin(t * 8); return t < CUE.cake2 ? { paw: 1, pawX: 92 + 14 * a, pawY: 44 + 32 * a, tilt: 0.08 } : { paw: 1, pawX: 178, pawY: 96 }; } return {}; } });
const SPOT = t => [655 + 60 * Math.sin(t * 5), TUM - 24 - 30 * Math.abs(Math.sin(t * 3.3))];
const scene = (t, a, b, o = {}) => stScene(t, a, b, o);
const cream = () => { ellP(48, 52, 17, 11, '#ffffff', { seed: 54610, lw: 2.2, rot: 0.4 }); ellP(-54, 44, 13, 9, '#ff9ac0', { seed: 54611, lw: 2.2 }); ellP(6, 18, 9, 8, '#ffffff', { seed: 54612, lw: 2 }); };
const phoneB = (x, y) => { push(x, y - 40, 0.36, 0.2); phoneCut(0, 0, 1, 0, { dead: 1 }); [[-90, -120, 60, 40], [80, -160, -30, 60], [-60, 150, 60, -20]].forEach(([a, b, c, d]) => stroke([[a, b], [(a + c) / 2 + 16, (b + d) / 2], [c, d]], '#ffffff', 9)); pop(); };
const sliceP = (x, y) => { push(x, y - 30, 0.9, -0.1); piece([[-60, 24], [60, 24], [60, -20], [-60, -34]], '#ffd8a0', { raw: true, lw: 3.4 }); piece([[-60, -4], [60, 2], [60, -8], [-60, -16]], '#ff7aa8', { raw: true, line: false }); piece(spline([[-64, -34], [-20, -56], [30, -46], [64, -20], [20, -22], [-20, -26]], true, 6), '#ffffff', { raw: true, lw: 3 }); dot(-20, -58, 13, '#e8283a'); pop(); };
const HELD = (t, e, o = {}) => ({ hat: cream, ...e, arms: { l: [-134, 120, 'fist'], r: [134, 130, 'fist'] }, l: sliceP, r: phoneB, ...o });
const TOM = (z, o = {}) => cam25((o.x ?? ST.TOMP.x) - 8, ST.TOMP.y + (o.dy ?? 90), z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + (o.dx ?? 40), ST.NY + (o.dy ?? 90), z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 570, o.cy ?? 1190, o.z ?? 1.15, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(556, 1165, 1.05, { dof: 5, ...o });

const SHOTS = [[0, 'cold'], [CUE.boss - 0.45, 'bossN', 'whip'], [LN.t01.start - 0.03, 'cakeT', 'whip'], [LN.n02.start - 0.05, 'oceanW', 'whip'], [LN.t02.start - 0.05, 'tideI', 'iris'], [LN.n03.start - 0.05, 'nurseW', 'whip'], [LN.t03.start - 0.05, 'montI', 'flash'], [LN.n04.start - 0.05, 'globeW', 'whip'], [LN.t04.start - 0.05, 'sleepT', 'whip'], [CUE.few - 0.15, 'sleepI', 'iris'], [LN.n05.start - 0.05, 'todoW', 'whip'], [LN.t05.start - 0.05, 'tipsI', 'flash'], [LN.n06.start - 0.05, 'gotN', 'whip'], [CUE.now - 0.1, 'leverW', 'whip'], [LN.t06.start - 0.25, 'mat', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.06 * sm(pr(t, 0.3, 2)), shake: shakeAt(t) }); scene(t, { ...ET.stare, lk: [0.7, 0] }, HELD(t, EMO(EN.panic, { lk: [0, -0.6] }))); },
  bossN(t) { NIK(1.7, { Z: 0.05 * pr(t, CUE.boss, LN.n01.end) }); scene(t, null, HELD(t, EMO(t > CUE.cake - 0.4 ? EN.sad : EN.horror, { lk: [0.3, t > CUE.cake - 0.4 ? 0.6 : 0] })), { fg: false }); },
  cakeT(t) { TOM(1.95, { Z: 0.05 * pr(t, LN.t01.start, LN.t01.end) }); scene(t, { ...ET.furious, lk: [0.7, 0.2] }, null, { fg: false }); },
  oceanW(t) { TWO({ shake: shakeAt(t) }); scene(t, {}, { hat: cream, ...EMO(EN.proud, { lk: [0.6, -0.3] }), arms: t > CUE.sixty - 0.6 ? { l: [-60, 150, 'open'], r: [60, 150, 'open'] } : { l: [-160, 10, 'open'], r: [160, 10, 'open'] } }); },
  tideI: stIns(tideIns),
  nurseW(t) { TWO({ z: 1.2, shake: shakeAt(t) }); scene(t, {}, { hat: cream, ...EMO(EN.outrage, { lk: [0.7, 0] }), arms: { l: REST.l, r: [150, 0 + 8 * Math.sin(t * 8), 'point'] } }, { fg: false }); },
  montI: stIns(montIns),
  globeW(t) { TWO({ cx: 600, z: 1.18, shake: shakeAt(t) }); scene(t, {}, { hat: cream, ...EMO(t > GL ? EN.shock : EN.confused, { lk: [0.7, t > GL ? 0.8 : 0] }), arms: { l: [-150, 60, 'open'], r: [150, 60, 'open'] } }, { fg: false }); },
  sleepT(t) { TOM(2.2); scene(t, { ...ET.grave, lk: [0.7, 0] }, null, { fg: false }); },
  sleepI: stIns(sleepIns),
  todoW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, {}, { hat: cream, ...EMO(EN.sad, { lk: [0.7, 0.2] }) }); },
  tipsI: stIns(tipsIns),
  gotN(t) { NIK(1.75); scene(t, null, { hat: cream, ...EN.eureka, arms: { l: REST.l, r: [150, -26, 'point'] } }, { fg: false }); },
  leverW(t) { const back = sm(pr(t, CRASH - 0.1, CRASH + 0.3)), L = LEVER(t); TWO({ cx: 575, z: 1.12, shake: shakeAt(t) }); scene(t, {}, { hat: cream, dx: lerp(236, 0, back), ...EMO(t > PULL + 0.25 ? EN.shock : EN.proud, { lk: [t > PULL ? 0.4 : 0.8, t > PULL ? -0.6 : 0.3] }), arms: back > 0.3 ? { l: [-104, 20, 'open'], r: [104, 20, 'open'] } : { l: REST.l, r: [152, lerp(222, 262, L), 'fist'] } }, { fg: false, nikFront: t < CRASH }); if (t > CUE.crsh) slam('ХРЯСЬ!', t, CUE.crsh, 54720, 335, 165, 0.04); },
  mat(t) { TOM(2.25, { shake: shakeAt(t), Z: 0.07 }); scene(t, { ...ET.stare, lk: [0.7, 0.2], q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam(t < CUE.astro - 0.06 ? 'ЕБ*ТЬ ТЫ' : 'АСТРОНОМ', t, t < CUE.astro - 0.06 ? CUE.mat - 0.03 : CUE.astro - 0.05, 54725, 335, 150, -0.04); },
  final(t) { WIDE({}); scene(t, { ...ET.stare, lk: [0.7, 0] }, { hat: cream, ...EMO(t > CUE.giveb ? EN.panic : EN.dread, { lk: [0.2, t > CUE.giveb ? -0.8 : 0.3] }), arms: { l: [-134, 120, 'fist'], r: [134, 130, 'fist'] }, l: sliceP, r: phoneB }); stShare(t, CUE.sub, CUE.loop + 0.2, 'КТО ВИНИТ ЛУНУ', 54730, 84); }
};
