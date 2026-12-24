/* Эп. 48 «Зачем кот ложится на ноутбук?» — кофейня-коворкинг, снегопад.
   Мини-сюжет: Том лежит на ноутбуке, начальнику ушло 47 «Ъ» → «ты просто греешься» → батарея теплее, а он тут: «ты три часа смотришь в экран, а не на меня» → коту дали выбор: еда, игрушка, запах, человек → половина выбрала человека, 65 % времени → игра с удочкой, старый ноутбук-обманка →
   начальник: «коротко и ясно, премия!» → Никита сам прыгает на ноутбук → хрусть → «…П*здец ноутбуку» → Том снова ложится на то, что осталось (петля). */
frame = frame25;
const CUE = { lap: Wd('n01', 3), sent: Wd('n01', 5), fortyi: Wd('n01', 7), signs: Wd('n01', 10), report: Wd('t01', 2), shorter: Wd('t01', 3), heat: Wd('n02', 3), warm: Wd('n02', 6), batt: Wd('t02', 2), lying: Wd('t02', 5), three: Wd('t02', 11), screen: Wd('t02', 15), notme: Wd('t02', 16), only: Wd('n03', 7), eat: Wd('n03', 8), food: Wd('t03', 4), toy: Wd('t03', 5), smell: Wd('t03', 6), man: Wd('t03', 8), half: Wd('t03', 9), toman: Wd('t03', 12),
  past: Wd('n04', 2), shock: Wd('t04', 2), pct: Wd('t04', 3), work: Wd('n05', 5), play: Wd('t05', 0), open: Wd('t05', 6), oldl: Wd('t05', 8), zoo: Wd('t05', 11), boss: Wd('n06', 1), prem: Wd('n06', 3), got: Wd('n06', 4), now: Wd('n06', 5), me: Wd('n06', 9), mat: Wd('t06', 0), nb: Wd('t06', 1), sub: Wd('t07', 0), bonus: Wd('t07', 3), fish: Wd('t07', 5), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const CRASH = LN.n06.end + 0.15; CUE.crash = CRASH;
const SHAKES = [[CUE.signs, 0.25, 6], [CUE.warm, 0.25, 6], [CUE.past, 0.3, 8], [CUE.pct, 0.25, 6], [CUE.prem, 0.3, 8], [CRASH, 0.6, 26], [CUE.mat, 0.5, 16]];
const EP = { title: ['КОТ', 'НА НОУТБУКЕ?'], cens: { '…Пиздец': '…П*здец' }, hot: /^(ноутбук|сорок|семь|твёрдых|знаков|отчёт|греешься|тёплый|теплее|три|часа|экран|меня|еда|игрушка|запах|человек|половина|человеку|шоке|шестьдесят|пять|процентов|поиграй|старый|обманул|премия|лягу|премию|рыбой)/i, hideMat: [['t06', '…Пиздец', CUE.mat]] };
const GRADE = { sat: 1.24, con: 1.07, bri: 1.04 };
Object.assign(ST, { TOMP: { x: 846, y: TUM - 272, s: 0.62, flip: true, turn: 0.3 }, TOP: TUM - 30, NIKX: 290, NY: 1217, sky: street48, wall: wall48, fg: fg48, light: light48, mid: t => mid48(t),
  between: t => { const b = t > CRASH ? 1 : 0; table48(t, { n: t < CUE.signs ? 20 : 47, bust: b }); },
  pose(t) {
    if (t < LN.t02.start - 0.05) return { side: 1, x: 850, flip: true, lie: 1, tailUp: 0 };
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start - 0.05) { const x = lerp(1000, 850, pr(t, LN.n04.start - 0.1, LN.t04.start - 0.3)); return { side: 1, x, flip: true, walk: 1, ph: (1000 - x) / tomTravel(), ...ET.sneaky, lk: [0.9, 0] }; }
    if (t >= LN.t05.start - 0.05 && t < CUE.open) { const a = Math.sin(t * 9); return { side: 1, x: 880, flip: true, swipe: 0.8 + 0.2 * a, swX: 262 + 28 * a, swY: -236 + 44 * a, ...ET.hunt, lk: [0.9, -0.5] }; }
    if (t >= CUE.now - 0.3 && t < CUE.sub - 0.05) return { side: 1, x: STOOL.x - 14, y: STOOL.y - 4, lie: 0, tailUp: 1 };
    if (t >= CUE.sub - 0.05) { const k = pr(t, CUE.bonus, CUE.fish + 0.1), x = 850; return { side: 1, x, flip: true, lie: sm(k), tailUp: 1 - k, tilt: 0.02 }; }
    return {}; },
  life(t) {
    if (t >= CUE.batt - 0.4 && t < CUE.lying) return { paw: 1, pawX: 190, pawY: 230 };                        // лапой на батарею
    if (t >= LN.t04.start - 0.05 && t < LN.t04.end) return { paw: 1, pawX: 60 + 10 * Math.sin(t * 7), pawY: 60 + 22 * Math.sin(t * 7), tilt: 0.05 };
    return {}; } });
const scene = (t, a, b, o = {}) => stScene(t, a, b, o);
const TOM = (z, o = {}) => cam25((o.x ?? ST.TOMP.x) - 10, ST.TOMP.y + (o.dy ?? 90), z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + 40, ST.NY + 100, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 570, o.cy ?? 1200, o.z ?? 1.16, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(556, 1170, 1.05, { dof: 5, ...o });
const LEAP = t => { const k = pr(t, CUE.now + 0.55, CRASH), e = sm(k); return k <= 0 ? { side: 1, dx: lerp(-20, 60, sm(pr(t, CUE.now - 0.1, CUE.now + 0.5))), gait: 'walk', ph: 1.2 * pr(t, CUE.now - 0.1, CUE.now + 0.5), ...EMO(EN.proud, { lk: [0.8, 0.2] }) }
  : { side: 1, dx: lerp(60, 640, e), dy: lerp(0, TUM - 112 - ST.NY, e) - 330 * Math.sin(k * 3.14), rot: 1.5708 * e, tilt: -1.25 * e, gait: k < 1 ? 'run' : 'stand', ph: k * 1.5, ...(k < 1 ? EN.eureka : EMO(EN.smug, { lk: [0.2, 0.3] })), hold: [lerp(120, 60, e), lerp(60, 260, e)], holdF: [lerp(110, 90, e), lerp(40, 40, e)], squash: take(t, CRASH, 0.2) }; };

const SHOTS = [[0, 'cold'], [CUE.fortyi - 0.12, 'chatI', 'flash'], [LN.t01.start - 0.03, 'repT', 'whip'], [LN.n02.start - 0.05, 'heatW', 'whip'], [LN.t02.start - 0.05, 'battT', 'whip'], [CUE.lying - 0.05, 'stareI', 'iris'], [LN.n03.start - 0.05, 'pffN', 'whip'], [CUE.food - 0.75, 'pickI', 'iris'], [LN.n04.start - 0.05, 'wowW', 'whip'], [LN.t04.start - 0.05, 'shameT', 'whip'], [CUE.pct - 0.12, 'pctI', 'flash'],
  [LN.n05.start - 0.05, 'workN', 'whip'], [LN.t05.start - 0.05, 'playW', 'whip'], [CUE.open - 0.1, 'decoyI', 'iris'], [LN.n06.start - 0.05, 'bossI', 'flash'], [CUE.got - 0.05, 'ideaN', 'whip'], [CUE.now - 0.05, 'leapW', 'whip'], [CUE.mat - 0.15, 'mat', 'whip'], [CUE.nb - 0.02, 'bustW', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.05 * sm(pr(t, 0.3, 2.5)) }); scene(t, { ...ET.bliss }, { ...EMO(EN.panic, { lk: [0.8, 0.1] }), arms: { l: [-104, 20 + 8 * Math.sin(t * 20), 'open'], r: [104, 20 - 8 * Math.sin(t * 20), 'open'] } });
    onPlane(1.0, () => { for (let i = 0; i < 6; i++) { const k = (t * 0.7 + i / 6) % 1; push(700 + i * 52 + 26 * Math.sin(t * 3 + i), 1010 - k * 260, 0.7 + 0.5 * k, 0.4 * Math.sin(i * 2 + t * 2)); ctx.globalAlpha *= Math.min(1, 3 * (1 - k)); IB('Ъ', 0, 0, 62, '#ffffff', 90, { stroke: 12, sc: '#1c1512' }); pop(); } }); },
  chatI: stIns(chatIns),
  repT(t) { TOM(1.75, { dy: 150, x: 780, Z: 0.05 * pr(t, LN.t01.start, LN.t01.end) }); scene(t, { ...ET.deadpan, lk: [0.7, 0] }, null, { fg: false }); },
  heatW(t) { TWO({ Z: 0.05 * pr(t, LN.n02.start, LN.n02.end), shake: shakeAt(t) }); scene(t, { ...ET.eyeroll }, { ...EMO(EN.outrage, { lk: [0.8, 0] }), arms: { l: REST.l, r: [186, 90, 'point'] } }); },
  battT(t) { TOM(1.55, { x: 760, dy: 150 }); scene(t, { ...ET.lecture, lk: [0.8, 0.5] }, null, { fg: false }); },
  stareI: stIns(stareIns),
  pffN(t) { NIK(1.75, { Z: 0.05 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, null, { ...EMO(EN.dismiss, { lk: [0.7, -0.2] }), arms: { l: REST.l, r: [170, 60 + 20 * Math.sin(t * 9), 'open'] } }, { fg: false }); },
  pickI: stIns(pickIns),
  wowW(t) { TWO({ shake: shakeAt(t) }); scene(t, {}, { ...EMO(EN.shock, { lk: [0.8, 0] }), arms: { l: [-90, -20, 'open'], r: [90, -20, 'open'] } }); },
  shameT(t) { TOM(2.2); scene(t, { ...ET.shame }, null, { fg: false }); },
  pctI: stIns(pctIns),
  workN(t) { NIK(1.7); scene(t, null, { ...EMO(EN.sad, { lk: [0.8, 0] }), arms: { l: [-60, 210, 'fist'], r: [60, 210, 'fist'] } }, { fg: false }); },
  playW(t) { TWO({ cx: 600, z: 1.2 }); const a = Math.sin(t * 9); scene(t, {}, { ...EMO(EN.naive, { lk: [0.8, 0.2] }), arms: { l: REST.l, r: [170, 60 + 14 * a, 'fist'] }, r: (x, y) => wandP(x, y, 662 + 24 * a, 1070 + 36 * a, t) }, { fg: false, nikFront: true }); },
  decoyI: stIns(decoyIns), bossI: stIns(bossIns),
  ideaN(t) { NIK(1.8); scene(t, null, { ...EN.eureka, arms: { l: REST.l, r: [150, -26, 'point'] } }, { fg: false }); },
  leapW(t) { WIDE({ shake: shakeAt(t), Z: 0.06 * pr(t, CUE.now, CRASH) }); scene(t, t > CRASH ? { ...ET.alarm, lk: [0.9, -0.2] } : { ...ET.stare, lk: [0.9, 0] }, LEAP(t), { nikFront: true, fg: false }); if (t > CRASH) { const u = t - CRASH; onPlane(1.0, () => { for (let i = 0; i < 9; i++) { const a = -2.7 + i * 0.29, x = 800 + Math.cos(a) * 620 * u, y = TUM - 60 + Math.sin(a) * 720 * u + 900 * u * u; push(x, y, 1.3, i + u * 9); rectP(-22, -20, 44, 40, '#2a3040', { seed: 48980 + i, lw: 2.4 }); IB('Ъ', 0, 2, 28, '#ffffff'); pop(); } }); } if (t > CRASH) slam('ХРУСЬ!', t, CRASH, 48960, 335, 150, 0.03); },
  mat(t) { cam25(STOOL.x + 90, STOOL.y - 180, 2.15, { dof: 6, shake: shakeAt(t), Z: 0.06 }); scene(t, { ...ET.stare, lk: [0.6, 0], q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('П*ЗДЕЦ', t, CUE.mat, 48965, 335, 165, -0.04); },
  bustW(t) { WIDE({}); scene(t, { ...ET.facepalm, lid: 0.9, lk: [0.8, 0] }, LEAP(99), { nikFront: true, fg: false }); },
  final(t) { WIDE({}); scene(t, t > CUE.fish ? { ...ET.bliss } : { ...ET.smug, lk: [0.6, 0] }, { ...ex(t, [[0, EMO(EN.sad, { lk: [0.7, 0.4] })], [CUE.fish, EMO(EN.panic, { lk: [0.8, 0.1] })]]), arms: t > CUE.fish ? { l: [-104, 20, 'open'], r: [104, 20, 'open'] } : { l: [-104, 110, 'open'], r: [104, 110, 'open'] } });
    stShare(t, CUE.sub, CUE.loop + 0.2, 'У КОГО КОТ НА НОУТБУКЕ', 48970, 62); }
};
