/* Эп. 49 «Молния: спасут ли шины?» — пшеничное поле в грозу.
   Мини-сюжет: Никита снял с дедовой машины колёса и надел на себя: «я в резине!» → молния пробила километры воздуха → в машине безопасно из-за железа: ток бежит по кузову и часто рвёт шины → «на мне четыре хлопушки?!» → в 5 раз горячее Солнца, «с Новым годом» →
   крыша, окна, железо, полчаса → «спасает железо! Надеваю ведро!» → молния бьёт в берёзу рядом, Никита в саже → «…Заеб*сь. Громоотвод.» → «колёса прикрути обратно» (петля). */
frame = frame25;
const CUE = { field: Wd('n01', 2), wheels: Wd('n01', 9), onme: Wd('n01', 13), genius: Wd('t01', 0), nogo: Wd('t01', 5), alsoy: Wd('t01', 8), rubb: Wd('n02', 3), noc: Wd('n02', 7), airt: Wd('t02', 0), pierce: Wd('t02', 6), several: Wd('t02', 9), rub: Wd('t02', 12), notice: Wd('t02', 16), why: Wd('n03', 1), safe: Wd('n03', 5), iron: Wd('t03', 1), bolt: Wd('t03', 2), runs: Wd('t03', 3), ground: Wd('t03', 10), thru: Wd('t03', 11), shred: Wd('t03', 16),
  fourw: Wd('n04', 5), popper: Wd('n04', 6), airr: Wd('t04', 0), fivex: Wd('t04', 4), sunsurf: Wd('t04', 7), sothat: Wd('t04', 9), ny: Wd('t04', 13), whatdo: Wd('n05', 1), getin: Wd('t05', 0), roof: Wd('t05', 4), glass: Wd('t05', 6), shut: Wd('t05', 7), iron2: Wd('t05', 8), notouch: Wd('t05', 10), wait: Wd('t05', 13), last: Wd('t05', 16), got: Wd('n06', 0), saves: Wd('n06', 1), puton: Wd('n06', 3), buck: Wd('n06', 4), mat: Wd('t06', 0), rod: Wd('t06', 1), sub: Wd('t07', 0), kozh: Wd('t07', 1), whl: Wd('t07', 3), screw: Wd('t07', 4), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const HIT = LN.n06.end + 0.45, RESET = CUE.whl - 0.05; CUE.hit = HIT; FLASHT.push(HIT); FLASHT.sort((a, b) => a - b);
const SHAKES = [[0.06, 0.3, 7], [CUE.onme, 0.25, 6], [CUE.pierce, 0.35, 10], [CUE.runs, 0.35, 9], [CUE.shred - 0.1, 0.4, 14], [CUE.popper, 0.3, 8], [CUE.fivex, 0.3, 8], [CUE.ny, 0.3, 8], [HIT, 0.7, 26], [CUE.mat, 0.5, 16]];
const EP = { title: ['МОЛНИЯ:', 'ШИНЫ СПАСУТ?'], cens: { '…Заебись.': '…Заеб*сь.' }, hot: /^(гроза|колёса|надел|никуда|резине|резина|пробила|километров|безопасно|железа|снаружи|землю|клочья|четыре|хлопушки|пять|горячее|солнца|годом|железной|крышей|окна|закрой|полчаса|грома|железо|ведро|громоотвод|прикрути)/i, hideMat: [['t06', '…Заебись.', CUE.mat]] };
const GRADE = { sat: 1.22, con: 1.08, bri: 1.05 };
const BUCK = t => t > CUE.puton - 0.05 && t < RESET, SOOT = t => t > HIT && t < RESET;
const GLASS = t => t < CUE.glass - 0.1 ? 0 : t < CUE.sub ? sm(pr(t, CUE.glass - 0.1, CUE.shut + 0.35)) : 1 - sm(pr(t, CUE.sub, CUE.kozh));
const nyHat = () => { push(0, 0, 1, 0, -1); piece(spline([[-122, -96], [-86, -176], [-10, -216], [80, -206], [150, -140], [128, -92], [60, -120]], true, 6), '#e8283a', { raw: true, lw: 3.2 }); rectP(-128, -116, 250, 44, '#ffffff', { seed: 49701, lw: 3 }); ellP(152, -128, 28, 28, '#ffffff', { seed: 49702, lw: 3 }); pop(); };
Object.assign(ST, { TOMP: { x: 858, y: 1092, s: 0.62, flip: true, turn: 0.3 }, TOP: DOOR + 58, NIKX: 288, NY: 1217, sky: sky49, wall: field49, fg: fg49, light: light49,
  mid: t => mid49(t, { split: SOOT(t) ? sm(pr(t, HIT, HIT + 0.3)) : 0, noBucket: BUCK(t) }), between: t => carBack(t), front: t => { carFront(t, GLASS(t)); rainP(t, 9, 60, 620, 700, 1700, 49710, 70, 0.4, 4); },
  pose(t) {
    if (t >= LN.n03.start - 0.1 && t < LN.t03.start) return { side: 1, x: 850, flip: true, lie: 1, tailUp: 0, ...ET.bliss };
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start - 0.1) { const x = lerp(1030, 850, pr(t, LN.n04.start - 0.1, LN.t04.start - 0.2)); return { side: 1, x, flip: true, walk: 1, ph: (1030 - x) / tomTravel(), ...ET.sneaky, lk: [0.9, 0] }; }
    return {}; },
  life(t) {
    const tea = (sip) => { const px = lerp(150, 92, sip), py = lerp(200, 96, sip); return { paw: 1, pawX: px, pawY: py, tilt: 0.06 * sip, extra: tt => { const [x, y] = stPaw(px, py); teaP(x - 6, y - 14, tt); } }; };
    if (t >= LN.t01.start && t < LN.t01.end) return { paw: 1, pawX: 205, pawY: 176 + 26 * Math.sin(t * 5), tilt: 0.05 * Math.sin(t * 5) };                              // крутит руль машины без колёс
    if (t >= LN.t03.start - 0.05 && t < CUE.bolt) return { paw: 1, pawX: 150, pawY: 214 - 60 * Math.abs(Math.sin(t * 7)) };                                                  // стучит по двери
    if (t < LN.t01.start) return tea(0.5 + 0.5 * Math.sin(t * 2.2)); if (t > RESET) return tea(sm(pr(t, CUE.screw + 0.2, CUE.screw + 0.6)));
    if (t >= LN.n02.start - 0.1 && t < LN.t02.start) return { paw: 1, pawX: 150, pawY: 60 + 20 * Math.sin(t * 9), tilt: 0.06 * Math.sin(t * 9) };                              // протирает лапой стекло
    if (t >= CUE.sothat - 0.1 && t < LN.n05.start) return { hat: nyHat, paw: 1, pawX: 178, pawY: 70, extra: tt => { const [x, y] = stPaw(178, 70); push(x - 10, y - 26, 1, -0.5); piece([[-18, 30], [18, 30], [30, -44], [-30, -44]], '#ffd23a', { raw: true, lw: 3 }); pop(); if (tt > CUE.ny - 0.1) { const u = tt - CUE.ny + 0.1, r = rng(49720); for (let i = 0; i < 22; i++) { const a = -2.6 + r() * 1.5, v = 300 + r() * 420; push(x - 24 + Math.cos(a) * v * u, y - 66 + Math.sin(a) * v * u + 520 * u * u, 1, i + u * 8); rectP(-9, -6, 18, 12, ['#ff5a8a', '#5ac8ff', '#ffd23a', '#7adc6a'][i % 4], { seed: 49721, lw: 1.6 }); pop(); } } } };
    if (t >= CUE.glass - 0.1 && t < CUE.iron2) { const a = t * 9; return { paw: 1, pawX: 150 + 24 * Math.cos(a), pawY: 176 + 24 * Math.sin(a) }; }                             // крутит ручку стеклоподъёмника
    return {}; } });
const scene = (t, a, b, o = {}) => stScene(t, a, b, o);
/* Никита в покрышках; ведро на голове; после удара — сажа и дым */
const bucketHat = t => { const k = eo(pr(t, CUE.puton - 0.05, CUE.buck + 0.12)), hit = SOOT(t); push(0, lerp(-420, -128, k), 1.42, 3.1416 + (hit ? 0.2 : 0.05 * Math.sin(t * 5))); bucketP(0, 0, 1, 0, { burnt: hit, over: 1 }); pop(); if (hit) { ctx.save(); [[-52, 40, 26, 13], [58, 52, 22, 12], [-10, 88, 32, 10], [30, 20, 14, 8]].forEach(([x, y, a, b], i) => ellP(x, y, a, b, '#2a2630', { seed: 49730 + i, line: false, a: 0.55 })); ctx.restore(); for (let i = 0; i < 4; i++) { const u = ((t - HIT) * 0.6 + i * 0.25) % 1; ellP(-40 + i * 28 + 20 * Math.sin(t * 2 + i), -230 - u * 190, 18 + 34 * u, 16 + 28 * u, '#b8b4c8', { seed: 49735 + i, lw: 2.4, a: 0.7 * (1 - u) }); } } };
const TY = (t, e, l, r, o = {}) => ({ ...e, arms: { l, r }, back: tyresBack, top: P => tyresOn(P, t, o.jit ?? 0), ...(BUCK(t) ? { hat: () => bucketHat(t) } : {}), ...o });
const UP = (t, a = 8) => [[-168, 60 + a * Math.sin(t * 9), 'open'], [168, 60 - a * Math.sin(t * 9), 'open']];
const TOM = (z, o = {}) => cam25((o.x ?? ST.TOMP.x) - 5, ST.TOMP.y + (o.dy ?? 60), z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + 40, ST.NY + 100, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 560, o.cy ?? 1200, o.z ?? 1.14, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(552, 1170, 1.04, { dof: 5, ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'genT', 'whip'], [CUE.alsoy - 0.35, 'alsoW', 'whip'], [LN.n02.start - 0.05, 'rubN', 'whip'], [LN.t02.start - 0.05, 'airT', 'whip'], [CUE.pierce - 0.5, 'gapI', 'flash'], [LN.n03.start - 0.05, 'whyW', 'whip'], [LN.t03.start - 0.05, 'ironT', 'whip'], [CUE.bolt - 0.05, 'cageI', 'flash'], [LN.n04.start - 0.05, 'popN', 'whip'], [LN.t04.start - 0.05, 'sunI', 'flash'], [CUE.sothat - 0.08, 'nyT', 'whip'],
  [LN.n05.start - 0.05, 'whatN', 'whip'], [LN.t05.start - 0.05, 'glassT', 'whip'], [CUE.iron2 - 0.1, 'ruleI', 'iris'], [LN.n06.start - 0.05, 'gotN', 'whip'], [CUE.puton - 0.05, 'buckW', 'whip'], [CUE.mat - 0.15, 'mat', 'whip'], [CUE.rod - 0.05, 'rodW', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.05 * sm(pr(t, 0.3, 3)), shake: shakeAt(t) }); const [l, r] = UP(t); scene(t, { ...ET.bliss, lk: [0.6, 0] }, TY(t, ex(t, [[0, EMO(EN.panic, { lk: [0.2, -0.6] })], [CUE.wheels - 0.2, EMO(EN.proud, { lk: [0.6, 0] })]]), l, r)); },
  genT(t) { TOM(1.85, { Z: 0.05 * pr(t, LN.t01.start, CUE.alsoy) }); scene(t, { ...ET.deadpan, lk: [0.7, 0] }, null, { fg: false }); },
  alsoW(t) { TWO({}); const [l, r] = UP(t, 0); scene(t, { ...ET.smug, lk: [0.7, 0] }, TY(t, EMO(EN.confused, { lk: [0.7, 0] }), l, r)); },
  rubN(t) { NIK(1.55, { Z: 0.05 * pr(t, LN.n02.start, LN.n02.end) }); scene(t, null, TY(t, EMO(EN.smug, { lk: [0.7, 0] }), [-168, 90, 'open'], [150, 70 + 26 * Math.abs(Math.sin(t * 7)), 'fist'], { jit: 0.4 * Math.abs(Math.sin(t * 7)) }), { fg: false }); },
  airT(t) { TOM(1.95); scene(t, { ...ET.lecture, lk: [0.7, 0] }, null, { fg: false }); },
  gapI: stIns(gapIns),
  whyW(t) { TWO({ Z: 0.05 * pr(t, LN.n03.start, LN.n03.end) }); const [l, r] = UP(t, 14); scene(t, {}, TY(t, EMO(EN.outrage, { lk: [0.8, 0] }), l, r)); },
  ironT(t) { TOM(2.1); scene(t, { ...ET.smug, lk: [0.7, 0] }, null, { fg: false }); },
  cageI: stIns(cageIns),
  popN(t) { NIK(1.5, { Z: 0.07 * pr(t, LN.n04.start, LN.n04.end), shake: shakeAt(t) }); const [l, r] = UP(t, 16); scene(t, null, TY(t, ex(t, [[0, EMO(EN.dread, { lk: [0.1, 0.9] })], [CUE.fourw - 0.1, EMO(EN.horror, { lk: [0.1, 0.8] })]]), l, r, { jit: 0.4 + pr(t, CUE.fourw, LN.n04.end) }), { fg: false }); },
  sunI: stIns(sunIns),
  nyT(t) { TOM(1.65, { x: 790, dy: 20, shake: shakeAt(t) }); scene(t, { ...ET.smug, lk: [0.8, -0.1] }, null, { fg: false }); },
  whatN(t) { NIK(1.75); const [l, r] = UP(t, 20); scene(t, null, TY(t, EMO(EN.panic, { lk: [0.8, 0] }), l, r, { jit: 0.5 }), { fg: false }); },
  glassT(t) { TOM(1.55, { x: 800, dy: 70, Z: 0.05 * pr(t, LN.t05.start, CUE.iron2) }); scene(t, { ...(t < CUE.glass - 0.1 ? ET.lecture : ET.deadpan), lk: [0.7, 0] }, null, { fg: false }); },
  ruleI: stIns(ruleIns),
  gotN(t) { NIK(1.7); scene(t, null, TY(t, EN.eureka, [-168, 80, 'open'], [150, -26, 'point']), { fg: false }); },
  buckW(t) { WIDE({ shake: shakeAt(t), Z: 0.05 * pr(t, CUE.puton, HIT) }); const h = t > HIT, k = h ? 0 : 1, a = pr(t, CUE.puton - 0.05, CUE.buck + 0.12); scene(t, h ? { ...ET.alarm, lk: [0.8, -0.3] } : { ...ET.stare, lk: [0.8, -0.2] }, TY(t, h ? EMO(EN.shock, { lk: [0, 0], blink: Math.floor((t - HIT) * 3) % 3 === 2 ? 1 : 0 }) : EMO(EN.proud, { lk: [0.5, -0.3] }), a < 1 || !h ? [-112, lerp(-60, 40, sm(pr(t, CUE.buck + 0.1, CUE.buck + 0.4))), 'fist'] : [-168, 100, 'open'], a < 1 || !h ? [112, lerp(-60, 40, sm(pr(t, CUE.buck + 0.1, CUE.buck + 0.4))), 'fist'] : [168, 100, 'open']), { fg: !h });
    if (h && t < HIT + 0.32) { onPlane(1.0, () => boltP(TREE + 90, 420, TREE + 6, 1040, 49740 + Math.floor(t * 12) % 3, 26)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.75 * (1 - pr(t, HIT, HIT + 0.22)); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height); ctx.restore(); } if (h) slam('БА-БАХ!', t, HIT + 0.08, 49742, 335, 140, 0.03); },
  mat(t) { TOM(2.25, { shake: shakeAt(t), Z: 0.06 }); scene(t, { ...ET.stare, lk: [0.7, 0], q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('ЗАЕБ*СЬ', t, CUE.mat, 49745, 335, 142, -0.04); },
  rodW(t) { TWO({ z: 1.08 }); scene(t, { ...ET.facepalm }, TY(t, EMO(EN.dread, { lk: [0.3, 0] }), [-168, 100, 'open'], [168, 100, 'open']), { fg: false }); },
  final(t) { WIDE({}); const [l, r] = UP(t, t > RESET ? 8 : 0); scene(t, t > CUE.screw + 0.2 ? { ...ET.bliss } : { ...ET.smug, lk: [0.7, 0] }, TY(t, ex(t, [[0, EMO(EN.sad, { lk: [0.6, 0.3] })], [CUE.screw + 0.2, EMO(EN.panic, { lk: [0.2, -0.6] })]]), l, r));
    stShare(t, CUE.sub, CUE.loop + 0.2, 'КТО БОИТСЯ ГРОЗЫ', 49750, 72); }
};
