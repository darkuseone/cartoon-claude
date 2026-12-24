/* Эп. 55 «Почему пальцы сморщились в воде?» — аквапарк.
   Мини-сюжет: Никита третий час стоит в детском лягушатнике, «пальцы столетнего деда» → это не вода, а нервы: сосуды сжались, подушечка похудела → «как протектор»: один опыт — быстрее с мокрыми шариками → «Я супергерой! Человек-изюм!» → повтор на 40 людях: разницы ноль →
   вытрись, само пройдёт; узор каждый раз тот же → «Изюм не скользит! Бегу по мокрому полу!» мимо таблички «НЕ БЕГАТЬ» → шлёп, табличка сверху → «…Ёб*ный изюм» → снова в лягушатнике (петля). */
frame = frame25;
const CUE = { three: Wd('n01', 0), aqua: Wd('n01', 3), fing: Wd('n01', 7), ded: Wd('n01', 9), old: Wd('n01', 11), notold: Wd('t01', 2), notwet: Wd('t01', 5), how: Wd('n02', 2), skinw: Wd('n02', 3), soak: Wd('n02', 4), wrink: Wd('n02', 7), nerves: Wd('t02', 2), squeeze: Wd('t02', 4), vess: Wd('t02', 5), pad: Wd('t02', 6), skin: Wd('t02', 9), folds: Wd('t02', 11), hurt: Wd('t02', 12), smooth: Wd('t02', 16), special: Wd('n03', 4), tread: Wd('t03', 2), exp: Wd('t03', 5), marb: Wd('t03', 9), faster: Wd('t03', 13), hero: Wd('n04', 1), izum: Wd('n04', 2), other: Wd('t04', 2), forty: Wd('t04', 6), diff: Wd('t04', 8), zero: Wd('t04', 9), argue: Wd('t04', 12), iron: Wd('n05', 5), dry: Wd('t05', 1), patt: Wd('t05', 5), each: Wd('t05', 7), same: Wd('t05', 10), print: Wd('t05', 15), got: Wd('n06', 0), noslip: Wd('n06', 3), run: Wd('n06', 4), mat: Wd('t06', 0), mat2: Wd('t06', 1), sub: Wd('t07', 0), out: Wd('t07', 3), three2: Wd('t07', 4), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
CUE.slip = LN.n06.end - 0.02; const SLIP = CUE.slip; CUE.boom = SLIP + 0.45; const BOOM = CUE.boom; SIGNT = BOOM + 0.12; CUE.sign = SIGNT + 0.33; DUCKT = CUE.izum + 0.25; CUE.duck = DUCKT; CUE.duckl = DUCKT + 0.6;
const SHAKES = [[CUE.old, 0.25, 6], [CUE.wrink, 0.25, 6], [CUE.faster - 0.3, 0.25, 6], [CUE.izum, 0.25, 7], [CUE.zero, 0.3, 8], [BOOM, 0.5, 20], [CUE.sign, 0.3, 9], [CUE.mat, 0.5, 14]];
const EP = { title: ['ПАЛЬЦЫ В ВОДЕ', 'СМОРЩИЛИСЬ?!'], cens: { '…Ёбаный': '…Ёб*ный' }, hot: /^(три|аквапарке|пальцы|пальцев|столетнего|деда|старею|размок|впитала|сморщилась|нервы|сосуды|подушечка|складками|нерв|гладким|специально|протектор|мокрые|шарики|быстрее|супергерой|человек-изюм|сорока|ноль|спорят|утюгом|вытрись|узор|отпечаток|изюм|скользит|бегу|мокрому|вылезай|часа)/i, hideMat: [['t06', '…Ёбаный', LN.t06.start]] };
const GRADE = { sat: 1.22, con: 1.05, bri: 1.0 };
const inPool = t => !(t > CUE.run - 0.12 && t < LN.t07.start - 0.08);
Object.assign(ST, { TOMP: { x: 880, y: TUM - 258, s: 0.62, flip: true, turn: 0.3 }, TOP: TUM - 14, NIKX: 288, NY: 1217, sky: sky55, wall: wall55, fg: fg55, light: light55, mid: mid55, between: t => { post55(t); if (!inPool(t)) rimP(t); if (t < SIGNT || t > LN.t07.start - 0.1) signP(t > LN.t07.start - 0.1 ? 0 : t); },
  front: t => { if (inPool(t)) rimP(t); if (t > SIGNT && t < LN.t07.start - 0.1) signP(t); },
  pose(t) {
    if (t >= LN.n02.start - 0.1 && t < LN.t02.start) { const a = Math.sin(t * 6); return { side: 1, x: 920 + 12 * a, flip: true, swipe: 0.6 + 0.3 * Math.sin(t * 9), swX: 240, swY: -50, headY: -215, tilt: 0.12, ...ET.hunt, lk: [0.8, 0.7] }; }
    if (t >= LN.n03.start - 0.1 && t < LN.t03.start) { const k = pr(t, LN.n03.start - 0.1, LN.t03.start), x = lerp(960, 800, k); return { side: 1, x, flip: true, walk: 1, ph: (960 - x) / tomTravel(), ...ET.stare, lk: [0.8, 0] }; }
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start) { const k = sm(pr(t, DUCKT - 0.35, DUCKT + 0.12)) * (1 - sm(pr(t, DUCKT + 0.35, DUCKT + 0.6))); return { side: 1, x: 870, flip: true, swipe: k, swX: 262, swY: -70, ...(t > DUCKT ? ET.smug : ET.stare), lk: [0.8, 0.3] }; }
    if (t >= LN.n05.start - 0.1 && t < LN.t05.start) return { side: 1, x: 890, flip: true, lie: 1, tailUp: 0, ...ET.deadpan };
    if (t >= CUE.run - 0.12 && t < LN.t06.start - 0.25) return { side: 1, x: 900, flip: true, ...(t > SLIP ? ET.alarm : ET.stare), lk: [0.8, 0.5] }; return {}; },
  life(t) { if (t >= LN.t01.start - 0.05 && t < LN.t01.end + 0.1) { const a = Math.sin(t * 8); return { paw: 1, pawX: 92 + 14 * a, pawY: 44 + 32 * a, tilt: 0.08 }; } if (t >= LN.t04.start - 0.05 && t < CUE.other) return { paw: 1, pawX: 178, pawY: 70 }; if (t >= LN.t05.start - 0.05 && t < CUE.patt) { const a = Math.sin(t * 14); return { paw: 1, pawX: 170, pawY: 90 + 24 * a }; } if (t >= LN.t07.start - 0.1) return { paw: 1, pawX: 178, pawY: 80 }; return {}; } });
const scene = (t, a, b, o = {}) => stScene(t, a ? { hat: shades, ...a } : a, b, o);
const shades = () => { stroke([[-112, -92], [112, -92]], '#1c1512', 9); [-1, 1].forEach(d => { piece(spline([[d * 12, -112], [d * 92, -114], [d * 84, -70], [d * 50, -58], [d * 18, -72]], true, 5), '#2a2a44', { raw: true, lw: 4 }); stroke([[d * 30, -100], [d * 50, -100]], '#8ac8ff', 7); }); };
const goggles = () => { stroke(spline([[-104, -48], [0, -74], [104, -48]], false, 6), '#1c1512', 17); stroke(spline([[-104, -48], [0, -74], [104, -48]], false, 6), '#ff5a7a', 10); [-34, 34].forEach(x => { ellP(x, -72, 31, 23, '#5ae0f8', { seed: 55500, lw: 5 }); stroke([[x - 14, -78], [x, -82]], '#ffffff', 6); }); };
/* кисть-изюм поверх кулака */
const raisin = sd => (x, y) => { push(x, y - 12, 1, sd * 0.12, sd); [[-27, -34, -0.3], [-9, -46, -0.1], [10, -46, 0.08], [27, -36, 0.26]].forEach(([a, b, r], i) => { push(a, b, 1, r); rectP(-9.5, -24, 19, 50, '#f4b8a0', { seed: 55510 + i, lw: 3 }); [-14, -5, 4, 13].forEach(q => stroke([[-7, q], [0, q + 3], [7, q - 1]], '#b0604e', 3)); pop(); }); ellP(0, 0, 33, 28, '#f4b8a0', { seed: 55515, lw: 3.2 }); push(-34, 2, 1, -0.9); rectP(-9, -26, 18, 36, '#f4b8a0', { seed: 55516, lw: 3 }); [-16, -7].forEach(q => stroke([[-6, q], [6, q + 2]], '#b0604e', 3)); pop(); [[-14, -4], [-4, 8], [8, -2]].forEach(([a, b]) => stroke([[a, b], [a + 14, b + 3]], '#b0604e', 3)); pop(); };
const ringP = P => { push(P.x, P.y + 296 * P.s, P.s); piece(spline([[-152, -16], [-60, 8], [60, 8], [152, -16], [150, 26], [70, 58], [-70, 58], [-150, 26]], true, 7), '#ff7ac0', { raw: true, lw: 4.6 }); [-90, 0, 90].forEach(x => stroke([[x - 14, 6], [x - 10, 52]], '#ffffff', 15)); stroke(spline([[136, 10], [178, -40], [150, -92], [176, -128]], false, 7), '#1c1512', 36); stroke(spline([[136, 10], [178, -40], [150, -92], [176, -128]], false, 7), '#ff7ac0', 27); ellP(180, -130, 28, 23, '#ff7ac0', { seed: 55520, lw: 3.6 }); piece([[202, -138], [236, -122], [204, -114]], '#ffd23a', { raw: true, lw: 3 }); dot(186, -136, 5, '#1c1512'); pop(); };
const WET = (t, e, l = [-134, 60, 'fist'], r = [134, 60, 'fist'], o = {}) => ({ hat: goggles, ...e, arms: { l, r }, l: raisin(-1), r: raisin(1), top: ringP, ...o });
const TOM = (z, o = {}) => cam25((o.x ?? ST.TOMP.x) - 8, ST.TOMP.y + (o.dy ?? 90), z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + (o.dx ?? 40), ST.NY + (o.dy ?? 90), z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 570, o.cy ?? 1190, o.z ?? 1.15, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(556, 1165, 1.05, { dof: 5, ...o });

const SHOTS = [[0, 'cold'], [CUE.fing - 0.4, 'handN', 'whip'], [LN.t01.start - 0.03, 'lickT', 'whip'], [LN.n02.start - 0.05, 'soakW', 'whip'], [LN.t02.start - 0.05, 'nerveI', 'iris'], [LN.n03.start - 0.05, 'specW', 'whip'], [LN.t03.start - 0.05, 'tireI', 'flash'], [LN.n04.start - 0.05, 'heroN', 'whip'], [CUE.izum - 0.1, 'heroW', 'whip'], [LN.t04.start - 0.05, 'calmT', 'whip'], [CUE.other - 0.1, 'repI', 'iris'], [LN.n05.start - 0.05, 'ironN', 'whip'], [LN.t05.start - 0.05, 'dryT', 'whip'], [CUE.patt - 0.35, 'patI', 'flash'], [LN.n06.start - 0.05, 'gotN', 'whip'], [CUE.run - 0.12, 'runW', 'whip'], [LN.t06.start - 0.25, 'mat', 'whip'], [LN.t07.start - 0.08, 'final', 'glow']];
const SH = {
  cold(t) { WIDE({ Z: 0.06 * sm(pr(t, 0.3, 1.6)) }); scene(t, { ...ET.stare, lk: [0.7, 0] }, WET(t, EMO(EN.horror, { lk: [0, 0.5] }))); },
  handN(t) { NIK(1.75, { Z: 0.06 * pr(t, CUE.fing, LN.n01.end), shake: shakeAt(t) }); const a = 5 * Math.sin(t * 9); scene(t, null, WET(t, EMO(t > CUE.old - 0.1 ? EN.panic : EN.eww, { lk: [Math.sin(t * 2.4) > 0 ? 0.7 : -0.7, 0.4] }), [-140, 14 + a, 'fist'], [140, 14 - a, 'fist']), { fg: false }); },
  lickT(t) { TOM(1.95, { Z: 0.05 * pr(t, LN.t01.start, LN.t01.end) }); scene(t, { ...ET.deadpan, lk: [0.7, 0.2] }, null, { fg: false }); },
  soakW(t) { TWO({ shake: shakeAt(t) }); scene(t, {}, WET(t, EMO(EN.outrage, { lk: [0.7, 0] }), [-150, 20, 'fist'], [150, 20, 'fist'])); },
  nerveI: stIns(nerveIns),
  specW(t) { TWO({ z: 1.18 }); scene(t, {}, WET(t, EMO(EN.awe, { lk: [0, 0.6] }), [-90, 40, 'fist'], [90, 40, 'fist']), { fg: false }); },
  tireI: stIns(tireIns),
  heroN(t) { NIK(1.7, { dy: 60 }); scene(t, null, WET(t, EMO(EN.eureka, { lk: [0.3, -0.5] }), [-150, -20, 'fist'], [150, -20, 'fist']), { fg: false }); },
  heroW(t) { TWO({ shake: shakeAt(t) }); scene(t, {}, WET(t, EMO(EN.proud, { lk: [0.6, -0.2] }), [-160, 90, 'fist'], [150, -40, 'fist'])); },
  calmT(t) { TOM(2.2); scene(t, { ...ET.lecture, lk: [0.7, 0] }, null, { fg: false }); },
  repI: stIns(repIns),
  ironN(t) { NIK(1.7); scene(t, null, WET(t, EMO(EN.worried, { lk: [0.6, 0] }), [-130, 40, 'fist'], [134, 60 + 8 * Math.sin(t * 5), 'fist'], { r: (x, y) => { push(x, y - 26, 0.8, -0.2); piece(spline([[-70, 30], [70, 30], [62, -6], [10, -22], [-50, -18]], true, 6), '#5a8ae8', { raw: true, lw: 4 }); rectP(-76, 28, 152, 15, '#d8dce8', { seed: 55530, lw: 3.4 }); stroke(spline([[-46, -18], [-30, -56], [30, -54], [44, -16]], false, 6), '#2a3a6a', 17); pop(); raisin(1)(x, y + 8); } }), { fg: false }); },
  dryT(t) { TOM(2.0); scene(t, { ...ET.deadpan, lk: [0.7, 0.2] }, null, { fg: false }); },
  patI: stIns(patIns),
  gotN(t) { NIK(1.75); scene(t, null, WET(t, EMO(EN.eureka, { lk: [0.7, 0] }), REST.l, [150, -26, 'fist']), { fg: false }); },
  runW(t) {
    const u = t - CUE.run + 0.12, d = Math.min(u, SLIP - CUE.run + 0.12) * 205, x = -330 + d, k = clamp((t - SLIP) / (BOOM - SLIP)), dn = t > BOOM ? 1 : k; cam25(lerp(500, 570, sm(pr(t, CUE.run, SLIP))), 1190, 1.15, { dof: 5, shake: shakeAt(t) });
    const e = t > SLIP - 0.02 ? EN.shock : EN.proud; scene(t, {}, { side: 1, hat: goggles, dx: x + 330 - 330 + 60 * k, dy: 54 + 384 * dn * dn - 190 * Math.sin(k * 3.14) * (t < BOOM ? 1 : 0), rot: -1.52 * dn, gait: 'run', ph: t < SLIP ? d / runTravel(0.95) : 0.2 + (t < BOOM ? 3 * k : 3), turn: 0.6, hold: t > SLIP ? [90, 60] : undefined, holdF: t > SLIP ? [100, 90] : undefined, ...e }, { fg: false, nikFront: true });
    if (t < SLIP) for (let i = 0; i < 4; i++) { const q = (t * 3 + i * 0.25) % 1; onPlane(1.0, () => drop(288 + x - 40 - 40 * q - i * 10, 1735 - 60 * Math.sin(q * 3.14), 0.5, 1)); }
    if (t > BOOM) onPlane(1.0, () => { const q = clamp((t - BOOM) / 0.5); for (let i = 0; i < 10; i++) { const a = -2.8 + i * 0.27; if (q < 1) drop(430 + Math.cos(a) * 260 * q, 1660 + Math.sin(a) * 260 * q + 200 * q * q, 0.8 * (1 - 0.5 * q), 1); } dizzy(300, 1540, t, popK(t, BOOM + 0.2, 0.2)); });
    if (t > BOOM) slam('ШЛЁП!', t, BOOM, 55540, 335, 180, 0.04); },
  mat(t) { TOM(2.25, { shake: shakeAt(t), Z: 0.07 }); scene(t, { ...ET.facepalm, q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('ЁБ*НЫЙ ИЗЮМ', t, CUE.mat - 0.05, 55545, 335, 112, -0.04); },
  final(t) { WIDE({}); scene(t, { ...ET.stare, lk: [0.7, 0] }, WET(t, EMO(EN.dread, { lk: [t > CUE.out ? 0.6 : 0, 0.4] }))); stShare(t, CUE.sub, CUE.loop + 0.2, 'КТО В ВОДЕ 3 ЧАСА', 55550, 76); }
};
