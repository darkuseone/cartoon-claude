/* Эп. 52 «Акула чует кровь за километр?» — океанариум.
   Мини-сюжет: Никита порезал палец билетом, «на меня плывёт акула» → «она плывёт, потому что она рыба» → предел: капля на миллиард — это бассейн во дворе → чутьё как у обычной рыбы, просто у неё нет кино → нюхает в стерео → 65 укусов на весь мир → заклей и не купайся →
   «в океан нельзя, а в бассейн — можно!» → Никита ныряет к акуле, акула в ужасе → «…Ну и х*й с ним. Рыбу жалко» → мокрый Никита снова с пальцем (петля). Том всё это время ловит рыбок в контактном бассейне. */
frame = frame25;
const CUE = { cutw: Wd('n01', 1), tick: Wd('n01', 3), aqua: Wd('n01', 5), sharkw: Wd('n01', 10), swims: Wd('t01', 1), isfish: Wd('t01', 5), exhale: Wd('t01', 6), dropn: Wd('n02', 2), km: Wd('n02', 6), sci: Wd('t02', 0), five: Wd('t02', 2), dropw: Wd('t02', 6), bill: Wd('t02', 8), ocean: Wd('t02', 11), pool: Wd('t02', 13), poolq: Wd('n03', 0), allq: Wd('n03', 2), sense: Wd('t03', 2), asfish: Wd('t03', 6), just: Wd('t03', 8), nocin: Wd('t03', 12), how: Wd('n04', 1), find: Wd('n04', 5), sniffw: Wd('t04', 0), stereo: Wd('t04', 2), first: Wd('t04', 6), turnw: Wd('t04', 9), halfs: Wd('t04', 12),
  me: Wd('n05', 2), findme: Wd('n05', 6), notyou: Wd('t05', 0), world: Wd('t05', 12), sixty: Wd('t05', 13), unprov: Wd('t05', 15), cut: Wd('t05', 17), glue: Wd('t05', 18), until: Wd('t05', 20), noswim: Wd('t05', 23), got: Wd('n06', 0), nosea: Wd('n06', 3), inpool: Wd('n06', 6), can: Wd('n06', 7), mat: Wd('t06', 2), fishy: Wd('t06', 5), pity: Wd('t06', 6), sub: Wd('t07', 0), plaster: Wd('t07', 3), buy: Wd('t07', 4), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const DIVE = LN.n06.end + 0.1, OUT = LN.t07.start - 0.1, WET = CUE.plaster + 0.1; CUE.dive = DIVE;
const SHAKES = [[CUE.sharkw, 0.3, 8], [CUE.km, 0.25, 6], [CUE.bill, 0.3, 8], [CUE.poolq, 0.25, 6], [CUE.nocin, 0.25, 6], [CUE.turnw, 0.25, 6], [CUE.sixty, 0.3, 8], [DIVE + 0.22, 0.45, 16], [CUE.mat, 0.5, 16]];
const EP = { title: ['АКУЛА ЧУЕТ', 'КРОВЬ?'], cens: { 'хуй': 'х*й' }, hot: /^(порезал|палец|билетом|акула|рыба|рыбы|каплю|капля|крови|километр|пять|миллиард|океан|бассейн|дворе|чутьё|кино|добычу|стерео|ноздря|первой|поворот|полсекунды|меня|шестьдесят|укусов|заклей|купайся|можно|жалко|пластырь)/i, hideMat: [['t06', '…Ну', LN.t06.start], ['t06', 'хуй', LN.t06.start], ['t06', 'ним', LN.t06.start]] };
const GRADE = { sat: 1.22, con: 1.07, bri: 1.05 };
const inTank = t => t > DIVE && t < OUT;
/* акула за стеклом: ходит туда-сюда; к «плывёт акула» подходит; от ныряльщика удирает */
TANK = t => {
  if (inTank(t)) { const u = t - DIVE, y = lerp(330, 640, eo(pr(u, 0, 0.45))) + 14 * Math.sin(t * 3), fx = lerp(640, 800, eo(pr(u, 0.3, 0.9))), hide = t > CUE.fishy - 0.2;
    sharkP(hide ? 770 + 5 * Math.sin(t * 44) : fx + 8 * Math.sin(t * 30), hide ? 850 : 800, 0.62, t, { fear: 1, flip: !hide ? false : true, lx: 0.8 });
    layer(() => { const P = { x: 390 + 14 * Math.sin(t * 1.7), y, s: 0.6 }, a = Math.sin(t * 9); nikita({ ...P, t, legs: 'stand', ...EN.eureka, grin: 1, lk: [0.8, 0.2], tilt: 0.1 * Math.sin(t * 3), m: { open: 0, round: 0 }, arms: { l: [-170, 60 + 50 * a, 'open'], r: [170, 60 - 50 * a, 'open'] }, hat: snorkP }); ringP(P, t); }, STSH);
    for (let i = 0; i < 12; i++) { const k = (t * 0.9 + i / 12) % 1; ellP(330 + (i * 53) % 150 + 12 * Math.sin(t * 4 + i), 780 - 380 * k, 9 + (i % 4) * 5, 9 + (i % 4) * 5, 'rgba(255,255,255,0.75)', { seed: 52600 + i, lw: 2.4, tex: false }); } return; }
  const near = t < LN.t01.start ? sm(pr(t, CUE.aqua, LN.n01.end)) : 0, ph = t * 0.42 + 4.0, x = 540 + 300 * Math.sin(ph), fl = Math.cos(ph) < 0; sharkP(lerp(x, 560, near), 780 + 24 * Math.sin(t * 0.9), 0.78 + 0.2 * near, t, { flip: near > 0.1 ? true : fl, lx: 0.4 }); };
Object.assign(ST, { TOMP: { x: 850, y: TUM - 258, s: 0.62, flip: true, turn: 0.3 }, TOP: TUM - 14, NIKX: 288, NY: 1217, sky: water52, wall: wall52, fg: fg52, light: light52, mid: mid52, between: touch52,
  pose(t) {
    const fishing = (x = 900) => { const a = Math.sin(t * 7); return { side: 1, x, flip: true, swipe: 0.75 + 0.25 * a, swX: 236 + 20 * a, swY: 6 + 70 * a, headY: -214, tilt: 0.2, ...ET.hunt, lk: [0.7, 0.9] }; };
    if (t < LN.t01.start - 0.05) return fishing(); if (t >= LN.n02.start - 0.1 && t < LN.t02.start) return fishing(890);
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start) { const x = lerp(1010, 850, pr(t, LN.n04.start - 0.1, LN.t04.start - 0.1)); return { side: 1, x, flip: true, walk: 1, ph: (1010 - x) / tomTravel(), ...ET.sneaky, lk: [0.9, 0.3] }; }
    if (t >= LN.n05.start - 0.1 && t < LN.t05.start) return { side: 1, x: 860, flip: true, lie: 1, tailUp: 0, ...ET.bliss };
    if (t >= DIVE - 0.1 && t < CUE.mat - 0.5) return { side: 1, x: 860, flip: true, ...ET.alarm, lk: [0.5, -0.8] };
    if (t >= CUE.fishy - 0.1 && t < OUT) return { side: 1, x: 880, flip: true, ...ET.grave, lk: [0.6, -0.7] };
    if (t >= WET) return fishing(); return {}; },
  life(t) {
    if (t >= LN.t03.start - 0.1 && t < CUE.just) return { paw: 1, pawX: 188, pawY: 96, extra: tt => { const [x, y] = stPaw(188, 96); goldP(x - 4, y + 34, tt); } };
    if (t >= LN.t01.start - 0.05 && t < LN.t01.end) { const a = Math.sin(t * 7); return t < CUE.exhale - 0.1 ? {} : { paw: 1, pawX: 178, pawY: 110 + 16 * a }; }
    if (t >= LN.t04.start - 0.05 && t < CUE.stereo) return { paw: 1, pawX: 60, pawY: 74 };
    if (t >= OUT && t < WET) { const a = Math.sin(t * 8); return { paw: 1, pawX: 92 + 14 * a, pawY: 44 + 32 * a, tilt: 0.09 + 0.05 * a }; }
    return {}; } });
const scene = (t, a, b, o = {}) => stScene(t, a, b, o);
/* Никита: билет в левой, порезанный палец вверх */
const HURT = (t, e, l, o = {}) => ({ ...e, arms: { l: l || [-118, 190, 'fist'], r: [138, 0 + 5 * Math.sin(t * 15), 'point'] }, l: l ? undefined : (x, y) => ticketP(x - 4, y + 22, -0.2), r: (x, y) => { const k = (t * 0.8) % 1; dropB(x + 26, y - 70, 0.62); if (k < 0.7) dropB(x + 30, y - 50 + 120 * k * k, 0.42); }, ...o });
const wetHat = t => () => { snorkP(); for (let i = 0; i < 4; i++) { const k = (t * 1.4 + i * 0.25) % 1; push([-128, 132, -112, 118][i], -40 + 150 * k); drop(0, 0, 0.5, 52610 + i); pop(); } };
const TOM = (z, o = {}) => cam25((o.x ?? ST.TOMP.x) - 8, ST.TOMP.y + (o.dy ?? 90), z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + (o.dx ?? 40), ST.NY + (o.dy ?? 90), z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 570, o.cy ?? 1190, o.z ?? 1.15, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(556, 1165, 1.05, { dof: 5, ...o });
const GLASS = (o = {}) => cam25(o.cx ?? 540, o.cy ?? 860, o.z ?? 1.2, { dof: 3, ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'fishT', 'whip'], [LN.n02.start - 0.05, 'kmW', 'whip'], [LN.t02.start - 0.05, 'limitI', 'iris'], [LN.n03.start - 0.05, 'poolN', 'whip'], [LN.t03.start - 0.05, 'goldT', 'whip'], [CUE.asfish - 0.6, 'movieI', 'flash'], [LN.n04.start - 0.05, 'howW', 'whip'], [LN.t04.start - 0.05, 'noseT', 'whip'], [CUE.stereo - 0.05, 'stereoI', 'iris'], [LN.n05.start - 0.05, 'meW', 'whip'], [LN.t05.start - 0.05, 'nahT', 'whip'], [CUE.notyou + 0.72, 'biteI', 'flash'], [CUE.cut - 0.12, 'plastI', 'iris'],
  [LN.n06.start - 0.05, 'gotN', 'whip'], [CUE.inpool - 0.25, 'gearW', 'whip'], [CUE.dive, 'diveG', 'whip'], [CUE.mat - 0.5, 'mat', 'whip'], [CUE.fishy - 0.08, 'pityG', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.06 * sm(pr(t, 0.3, 3.5)), shake: shakeAt(t) }); scene(t, {}, HURT(t, ex(t, [[0, EMO(EN.sad, { lk: [0.7, -0.4] })], [CUE.sharkw - 0.4, EMO(EN.panic, { lk: [0.6, -0.8] })]]))); },
  fishT(t) { TOM(1.95, { Z: 0.05 * pr(t, LN.t01.start, LN.t01.end) }); scene(t, { ...ET.deadpan, lk: [0.7, 0] }, null, { fg: false }); },
  kmW(t) { TWO({ Z: 0.05 * pr(t, LN.n02.start, LN.n02.end), shake: shakeAt(t) }); scene(t, {}, HURT(t, EMO(EN.outrage, { lk: [0.7, 0] }), [-150, 40, 'open'])); },
  limitI: stIns(limitIns),
  poolN(t) { NIK(1.8, { shake: shakeAt(t) }); scene(t, null, HURT(t, EMO(EN.shock, { lk: [0.7, 0] })), { fg: false }); },
  goldT(t) { TOM(1.8, { x: 810 }); scene(t, { ...ET.smug, lk: [0.9, 0.2] }, null, { fg: false }); },
  movieI: stIns(movieIns),
  howW(t) { TWO({}); scene(t, {}, HURT(t, EMO(EN.confused, { lk: [0.7, 0] })), { fg: false }); },
  noseT(t) { TOM(2.25); scene(t, { ...ET.sneaky, lk: [0.7, 0] }, null, { fg: false }); },
  stereoI: stIns(stereoIns),
  meW(t) { TWO({ Z: 0.06 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, {}, HURT(t, EMO(EN.horror, { lk: [0.6, -0.5] }), [-104, 20, 'open'])); },
  nahT(t) { TOM(2.1); scene(t, { ...ET.eyeroll }, null, { fg: false }); },
  biteI: stIns(biteIns), plastI: stIns(plastIns),
  gotN(t) { NIK(1.75); scene(t, null, { ...EN.eureka, arms: { l: [-118, 190, 'fist'], r: [150, -26, 'point'] }, l: (x, y) => ticketP(x - 4, y + 22, -0.2) }, { fg: false }); },
  gearW(t) { TWO({ Z: 0.05 * pr(t, CUE.inpool, DIVE) }); scene(t, { ...ET.stare, lk: [0.8, 0] }, { ...EMO(EN.proud, { lk: [0.7, 0] }), arms: { l: [-158, 60, 'open'], r: [158, 60, 'open'] }, hat: snorkP, top: P => ringP(P, t), q: take(t, CUE.inpool - 0.2, 0.12) }, { fg: false }); },
  diveG(t) { GLASS({ shake: shakeAt(t), Z: 0.05 * pr(t, DIVE, CUE.mat) }); scene(t, {}, null, { fg: false }); if (t > DIVE + 0.18) slam('ПЛЮХ!', t, DIVE + 0.18, 52720, 335, 165, 0.04); },
  mat(t) { TOM(2.25, { shake: shakeAt(t), Z: 0.07 }); scene(t, { ...ET.stare, lk: [0.7, -0.2], q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('Х*Й С НИМ', t, CUE.mat - 0.03, 52725, 335, 135, -0.04); },
  pityG(t) { GLASS({ cx: 600, z: 1.4, Z: 0.05 * pr(t, CUE.fishy, OUT) }); scene(t, {}, null, { fg: false }); },
  final(t) { WIDE({}); const w = t < WET; scene(t, { ...ET.smug, lk: [0.7, 0] }, w ? { ...EMO(EN.dread, { lk: [0.6, 0] }), arms: { l: [-128, 160, 'open'], r: [128, 160, 'open'] }, hat: wetHat(t), top: P => ringP(P, t) } : HURT(t, EMO(EN.sad, { lk: [0.7, -0.4] }))); stShare(t, CUE.sub, CUE.loop + 0.2, 'КТО БОИТСЯ АКУЛ', 52730, 76); }
};
