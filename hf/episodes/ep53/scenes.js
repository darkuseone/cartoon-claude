/* Эп. 53 «Кот не слышит своё имя?» — осенний двор.
   Мини-сюжет: Никита два часа орёт «Том!» в рупор, из окон вылезли все соседи, Том лежит на гараже у него над головой → коты знают имя (Япония, 78 котов) → подошли меньше 10 % → «я повёл ухом» → медленно моргни (Сассекс) → Никита моргает, а идёт Зоя Петровна с букетом → «…Ну всё, бл*дь. Женись» → Никита снова орёт «Том!» (петля). */
frame = frame25;
const CUE = { yell: Wd('n01', 2), tomw: Wd('n01', 3), allw: Wd('n01', 7), folk: Wd('n01', 9), nocat: Wd('n01', 11), roof: Wd('t01', 2), above: Wd('t01', 3), each: Wd('t01', 6), heard: Wd('n02', 2), dont: Wd('n02', 5), know: Wd('t02', 0), japan: Wd('t02', 2), seventy: Wd('t02', 4), cats: Wd('t02', 6), own: Wd('t02', 7), stranger: Wd('t02', 14), allran: Wd('n03', 3), came: Wd('t03', 0), ten: Wd('t03', 2), rest: Wd('t03', 4), thought: Wd('t03', 6), nottoday: Wd('t03', 9), ignore: Wd('n04', 5), ear: Wd('t04', 1), ours: Wd('t04', 3), longt: Wd('t04', 5), howcall: Wd('n05', 3), dontyell: Wd('t05', 0), look: Wd('t05', 2), blinkw: Wd('t05', 7), brits: Wd('t05', 8), come: Wd('t05', 15), got: Wd('n06', 0), slow: Wd('n06', 1), oy: Wd('n06', 3), zoya: Wd('n06', 7), mat: Wd('t06', 2), marry: Wd('t06', 3), sub: Wd('t07', 0), yell2: Wd('t07', 3), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
POPT = CUE.allw - 0.1; CANT = CUE.ignore + 0.15; CUE.canf = CANT; const CANL = CANT + 0.52; CUE.canl = CANL;
const SHAKES = [[CUE.tomw, 0.35, 8], [CUE.nocat, 0.25, 6], [CUE.seventy, 0.25, 6], [CUE.ten - 0.4, 0.25, 6], [CUE.nottoday, 0.25, 6], [CANL, 0.3, 9], [CUE.zoya, 0.3, 8], [CUE.mat, 0.5, 14], [CUE.marry, 0.4, 12]];
const EP = { title: ['КОТ НЕ СЛЫШИТ', 'СВОЁ ИМЯ?'], cens: { 'блядь.': 'бл*дь.' }, hot: /^(«том!»|соседи|кот|гараже|каждый|имени|имя|семьдесят|восемь|чужой|прибежали|меньше|десяти|процентов|сегодня|игноришь|ухом|длинный|ори|медленно|моргни|моргает|моргаю|охотнее|зоя|петровна|женись|потише)/i, hideMat: [['t06', '…Ну', LN.t06.start], ['t06', 'блядь', LN.t06.start]] };
const GRADE = { sat: 1.24, con: 1.06, bri: 1.0 };
const FLICK = t => { const near = [CUE.tomw, CUE.each, CUE.ear, CUE.ear + 0.5].reduce((m, a) => Math.max(m, t > a && t < a + 0.35 ? Math.abs(Math.sin((t - a) * 18)) : 0), 0); return 0.9 * near; };
const ZX = t => t < LN.t06.start ? lerp(1180, 640, sm(pr(t, CUE.oy - 0.15, LN.n06.end + 0.7))) : 540;
Object.assign(ST, { TOMP: { x: 860, y: TUM - 258, s: 0.62, flip: true, turn: 0.3 }, TOP: TUM - 14, NIKX: 285, NY: 1217, sky: sky53, wall: wall53, fg: fg53, light: light53, mid: mid53, between: garage53,
  front: t => { if (t > CUE.oy - 0.15 && t < LN.t06.start - 0.05 || t > LN.t07.start - 0.1) { const w = t < LN.n06.end + 0.7, b = 0.5 - 0.5 * Math.cos(t * 4); layer(() => zoyaP(t > LN.t07.start - 0.1 ? 655 : ZX(t), 1245, 0.92, t, { walk: w, blink: clamp(b * 1.3 - 0.2) }), STSH); } const u = t % 2.6; if (t > LN.n02.start - 0.1 && t < LN.t02.start) leafP(690 + 40 * Math.sin(t * 5), 1120 + 60 * Math.sin(t * 3.1), 40, t * 3, LEAF[1]); },
  pose(t) {
    if (t < LN.t01.start - 0.03) return { side: 1, x: 870, flip: true, lie: 1, tailUp: 0, ...(t < CUE.tomw + 0.5 ? ET.deadpan : ET.bliss), ears: FLICK(t) };
    if (t >= LN.n02.start - 0.1 && t < LN.t02.start) return { side: 1, x: 880, flip: true, swipe: 0.7 + 0.3 * Math.sin(t * 8), swX: 240, swY: -260 + 70 * Math.sin(t * 6), headY: -240, ...ET.hunt, lk: [0.7, -0.5] };
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start) { const k = sm(pr(t, CANT - 0.35, CANT + 0.12)) * (1 - sm(pr(t, CANT + 0.35, CANT + 0.6))); return { side: 1, x: 812, flip: true, swipe: k, swX: 262, swY: -70, ...(t > CANT ? ET.smug : ET.stare), lk: [0.8, 0.3] }; }
    if (t >= CUE.got - 0.1 && t < LN.t06.start) return { side: 1, x: 870, flip: true, ...(t > CUE.oy ? ET.alarm : ET.stare), lk: [0.8, 0.4] };
    if (t >= LN.t07.start - 0.1) { const k = pr(t, LN.t07.start, CUE.loop), x = lerp(840, 960, k); return { side: 1, x, walk: 1, ph: (x - 840) / tomTravel(), ...ET.smug, lk: [0.6, 0] }; } return {}; },
  life(t) { if (t >= LN.t01.start - 0.05 && t < LN.t01.end + 0.1) { const a = Math.sin(t * 8); return { paw: 1, pawX: 92 + 14 * a, pawY: 44 + 32 * a, tilt: 0.08, ears: FLICK(t) }; }
    if (t >= LN.t04.start - 0.05 && t < LN.t04.end) return { paw: 1, pawX: 92, pawY: -6, ears: FLICK(t), tilt: 0.04 }; if (t >= LN.t05.start - 0.05 && t < CUE.look) return { paw: 1, pawX: 178, pawY: 70 }; return {}; } });
const scene = (t, a, b, o = {}) => stScene(t, a, b, o);
function hornP(x, y, t, on) { push(x, y, 1, -0.35); piece([[-26, -20], [30, -26], [120, -76], [130, 76], [30, 26], [-26, 20]], '#ff5a4a', { raw: true, lw: 4 }); ellP(126, 0, 24, 78, '#ffd23a', { seed: 53700, lw: 4 }); ellP(128, 0, 13, 52, '#8a2a1a', { seed: 53701, lw: 2.6 }); if (on) for (let i = 0; i < 3; i++) { const k = (t * 2.4 + i * 0.33) % 1; ctx.save(); ctx.globalAlpha *= 1 - k; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(110, 0, 70 + k * 130, -0.6, 0.6); ctx.stroke(); ctx.restore(); } pop(); }
/* Никита с рупором у рта (правая рука) */
const HORN = (t, e, on = true, o = {}) => ({ ...e, arms: { l: [-120, 215, 'fist'], r: [118, 118, 'fist'] }, r: (x, y) => hornP(x + 6, y - 26, t, on), ...o });
const DOWN = (t, e, l, o = {}) => ({ ...e, arms: { l: l || [-118, 190, 'fist'], r: [128, 200, 'fist'] }, r: (x, y) => { push(x, y, 0.8, 0.9); hornP(0, 0, t, false); pop(); }, ...o });
const TOM = (z, o = {}) => cam25((o.x ?? ST.TOMP.x) - 8, ST.TOMP.y + (o.dy ?? 90), z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + (o.dx ?? 40), ST.NY + (o.dy ?? 90), z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 570, o.cy ?? 1190, o.z ?? 1.15, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(556, 1165, 1.05, { dof: 5, ...o });

const SHOTS = [[0, 'cold'], [CUE.allw - 0.15, 'folkW', 'whip'], [CUE.nocat - 0.6, 'catW', 'whip'], [LN.t01.start - 0.03, 'roofT', 'whip'], [LN.n02.start - 0.05, 'heardW', 'whip'], [LN.t02.start - 0.05, 'knowT', 'whip'], [CUE.japan - 0.2, 'japanI', 'iris'], [LN.n03.start - 0.05, 'ranN', 'whip'], [LN.t03.start - 0.05, 'tenI', 'flash'], [LN.n04.start - 0.05, 'ignoreW', 'whip'], [LN.t04.start - 0.05, 'earT', 'whip'], [LN.n05.start - 0.05, 'callN', 'whip'], [LN.t05.start - 0.05, 'dontT', 'whip'], [CUE.blinkw - 0.7, 'blinkI', 'iris'], [LN.n06.start - 0.05, 'blinkN', 'whip'], [CUE.oy - 0.1, 'zoyaW', 'whip'], [LN.t06.start - 0.25, 'mat', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.06 * sm(pr(t, 0.3, 2.6)), shake: shakeAt(t) }); scene(t, {}, HORN(t, EMO(EN.outrage, { lk: [-0.4, -0.2] }))); },
  folkW(t) { cam25(540, 830, 1.12, { dof: 3, Z: 0.05 * pr(t, CUE.allw, CUE.nocat) }); scene(t, {}, DOWN(t, EMO(EN.awe, { lk: [0, -1] })), { fg: false }); },
  catW(t) { TWO({ z: 1.2, shake: shakeAt(t) }); scene(t, {}, DOWN(t, EMO(EN.sad, { lk: [-0.6, 0] }), [-150, 60, 'open']), { fg: false }); },
  roofT(t) { TOM(1.95, { Z: 0.05 * pr(t, LN.t01.start, LN.t01.end) }); scene(t, { ...ET.deadpan, lk: [0.7, 0.5] }, null, { fg: false }); },
  heardW(t) { TWO({}); scene(t, {}, DOWN(t, EMO(EN.shock, { lk: [0.7, -0.4] }), [-150, 60, 'open'])); },
  knowT(t) { TOM(2.2); scene(t, { ...ET.smug, lk: [0.7, 0] }, null, { fg: false }); },
  japanI: stIns(japanIns),
  ranN(t) { NIK(1.75); scene(t, null, DOWN(t, EMO(EN.eureka, { lk: [0.7, -0.3] }), [-140, -10, 'open']), { fg: false }); },
  tenI: stIns(tenIns),
  ignoreW(t) { TWO({ z: 1.2, cx: 600, shake: shakeAt(t) }); scene(t, {}, DOWN(t, EMO(t > CANL ? EN.shock : EN.outrage, { lk: [0.7, t > CANL ? 0.8 : -0.4] })), { fg: false }); },
  earT(t) { TOM(2.25, { dy: 40 }); scene(t, { ...ET.deadpan, lk: [0.7, 0] }, null, { fg: false }); },
  callN(t) { NIK(1.7); scene(t, null, DOWN(t, EMO(EN.confused, { lk: [0.7, -0.4] }), [-150, 40, 'open']), { fg: false }); },
  dontT(t) { TOM(2.0); scene(t, { ...ET.stare, lk: [0.7, 0.2] }, null, { fg: false }); },
  blinkI: stIns(blinkIns),
  blinkN(t) { NIK(1.9, { dy: 40, Z: 0.05 * pr(t, CUE.slow, CUE.oy) }); const b = t > CUE.slow - 0.1 ? 0.5 - 0.5 * Math.cos((t - CUE.slow + 0.1) * 5.6) : 0; scene(t, null, DOWN(t, EMO(EN.smug, { lid: 0.12 + 0.88 * clamp(b * 1.2), lk: [0.7, -0.3] })), { fg: false }); },
  zoyaW(t) { TWO({ cx: 575, z: 1.16, shake: shakeAt(t) }); scene(t, {}, DOWN(t, EMO(EN.dread, { lk: [0.9, 0] }), [-104, 20, 'open']), { fg: false }); },
  mat(t) { TOM(2.25, { shake: shakeAt(t), Z: 0.07 }); scene(t, { ...ET.stare, lk: [0.7, 0.4], q: take(t, CUE.mat, 0.08) }, null, { fg: false }); if (t < CUE.marry - 0.06) slam('НУ ВСЁ, БЛ*ДЬ', t, CUE.mat - 0.05, 53720, 335, 118, -0.04); else slam('ЖЕНИСЬ', t, CUE.marry - 0.05, 53722, 335, 165, 0.03); },
  final(t) { WIDE({}); scene(t, {}, t > CUE.yell2 ? HORN(t, EMO(EN.panic, { lk: [-0.5, -0.2] })) : DOWN(t, EMO(EN.dread, { lk: [0.8, 0] }))); stShare(t, CUE.sub, CUE.loop + 0.2, 'КТО ЗОВЁТ КОТА', 53730, 84); }
};
