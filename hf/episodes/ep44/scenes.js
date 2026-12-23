/* Эп. 44 «Почему кот лезет в коробку?» — день переезда.
   Мини-сюжет: дом за $90 собран, Том сидит в коробке от него → «это убежище», одни глаза над бортом → приют, 19 кошек → «тебе тесно» — «зато тепло», Том дрожит в снегу у «полярника» →
   Никита клеит на полу квадрат из скотча, Том сам не свой: выходит, прыгает, садится. «Проклятье» → иллюзия → советы → Никита сдаёт дом обратно «в этой же коробке» →
   пауза, заклеенная коробка, глаза в прорези: «…Сука. Я ещё внутри» → «выпусти… хотя нет, тут хорошо». Петля: Том в открытой коробке. */
frame = frame25;
const CUE = { ninety: Wd('n01', 0), house: Wd('n01', 4), sat0: Wd('n01', 7), back0: Wd('t01', 5), trash: Wd('n02', 6), refuge: Wd('t02', 1), shelter: Wd('t02', 2), nineteen: Wd('t02', 4), boxes: Wd('t02', 11), others: Wd('t02', 12), with3: Wd('t02', 14), three: Wd('t02', 18), without: Wd('t02', 20), two: Wd('t02', 23),
  warm: Wd('t03', 1), thirty: Wd('t03', 5), home: Wd('t03', 9), polar: Wd('t03', 14), polar2: Wd('t03', 17), square: Wd('n04', 5), tape: Wd('n04', 7), damn: Wd('t04', 0), exp: Wd('t04', 1), sat: Wd('t04', 5), nosq: Wd('t04', 9), illus: Wd('t04', 12),
  tapeOff: Wd('t05', 0), off: Wd('t05', 3), corner: Wd('t05', 4), newcat: Wd('t05', 8), noneed: Wd('n06', 1), ret: Wd('n06', 4), same: Wd('n06', 8), mat: Wd('t06', 0), inside: Wd('t06', 3), sub: Wd('t07', 0), out: Wd('t07', 3), no: Wd('t07', 5), good: Wd('t07', 7), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const LEAVE = LN.n04.end - 1.0, JUMP = LEAVE + 0.62, LAND = JUMP + 0.42, CLOSE = CUE.same - 0.1, OPEN = CUE.no - 0.1;
const SHAKES = [[CUE.sat0, 0.2, 5], [CUE.refuge, 0.25, 6], [CUE.three, 0.25, 7], [CUE.two, 0.25, 7], [LAND, 0.25, 8], [CUE.nosq, 0.25, 6], [CUE.mat, 0.5, 14], [CUE.inside, 0.25, 6]];
const EP = { title: ['КОТ И', 'КОРОБКА'], cens: { '…Сука.': '…С*КА.' }, hot: /^(девяносто|долларов|коробку|дом|мусор|убежище|девятнадцать|три|две|недели|тепло|тридцати|двадцать|полярника|квадрат|скотча|скотч|обман|зрения|тихий|угол|первый|возврат|внутри|хорошо)/i, hideMat: [['t06', '…Сука.', CUE.mat]] };
const GRADE = { sat: 1.24, con: 1.07, bri: 1.02 };
const openK = t => t < CLOSE ? 1 : t < CLOSE + 0.25 ? 1 - pr(t, CLOSE, CLOSE + 0.25) : t < OPEN ? 0 : popK(t, OPEN, 0.3);
const inBox = t => !(t > LEAVE && t < LN.n05.start);
/* глубина, на которую Том провалился в коробку: 0 — голова снаружи, 78 — одни глаза, 210 — спрятался */
const DUCK = [[0, 0], [0.7, 0], [1.0, 200], [CUE.sat0 - 0.1, 200], [CUE.sat0 + 0.12, -14], [CUE.sat0 + 0.35, 0], [LN.t02.start + 0.1, 0], [CUE.refuge + 0.05, 66], [LN.n03.start - 0.1, 66], [LN.n03.start + 0.2, 0], [OPEN - 0.01, 0], [OPEN, 200], [OPEN + 0.3, -12], [OPEN + 0.5, 0], [99, 0]];
const duck = t => { for (let i = 1; i < DUCK.length; i++) if (t < DUCK[i][0]) return lerp(DUCK[i - 1][1], DUCK[i][1], sm((t - DUCK[i - 1][0]) / (DUCK[i][0] - DUCK[i - 1][0]))); return 0; };
Object.assign(ST, { TOMP: { x: BX, y: PILE - 254, s: 0.62, flip: true, turn: 0.25, tailFlip: 1 }, TOP: PILE - 6, NIKX: 232, NY: FLOOR - 483, sky: snowRoofs, wall: moveWall, fg: moveFg, light: moveLight,
  mid(t) { moveFloor(t); ladderP(); catHouse(508, t); tapeSquare(t < LN.n04.start ? 0 : pr(t, LN.n04.start + 0.7, CUE.tape + 0.25)); },
  between(t) { boxTop(openK(t), t); if (!inBox(t)) { pileP(); boxFront(1, t); } },
  front(t, o) { if (!inBox(t)) return; pileP(); const c = openK(t) < 0.05, w = t > LN.n06.end + 0.5 && t < CUE.mat ? 0.5 : t > CUE.mat && t < CUE.mat + 0.6 ? 1.4 : t > CUE.out && t < CUE.out + 0.35 ? 1 : 0; boxFront(openK(t), t, { hole: t > CLOSE && t < OPEN, eyes: c && t > CUE.mat - 0.55, awake: t < CUE.inside + 1, wob: w, ret: c && t > CLOSE + 0.5, look: t > CUE.sub ? -0.9 : 0, squint: t > CUE.inside ? 34 : 24 }); },
  pose(t) { if (t > LEAVE && t < LAND) { if (t < JUMP) { const x = lerp(850, 738, pr(t, LEAVE, JUMP)); return { side: 1, x, flip: true, walk: 1, ph: (850 - x) / tomTravel(), ...ET.hunt, lk: [0.5, 1] }; } const k = pr(t, JUMP, LAND); return { side: 1, x: lerp(738, SQ[0], k), y: lerp(PILE - 6, SQ[1] + 16, k * k) - 130 * Math.sin(k * 3.14) * (1 - k * 0.6), flip: true, rot: -0.5 * Math.sin(k * 3.14), ...ET.hunt }; } return {}; },
  life(t) {
    if (t >= LAND && t < LN.n05.start) return { x: SQ[0], y: SQ[1] + 14 - 239, q: take(t, LAND, 0.22) };
    const L = { y: PILE - 254 + duck(t) };
    if (t > LN.t01.start && t < LN.n02.start) { const k = sm(pr(t, CUE.back0 - 0.7, CUE.back0 - 0.35)); return { ...L, paw: k, pawX: 236, pawY: 128 + 8 * Math.sin(t * 9), lk: [0.7, 0.1] }; }
    if (t > CUE.polar - 0.2 && t < LN.n04.start) return { ...L, x: BX + Math.sin(t * 60) * 3, hat: woolHat };
    if (t > OPEN) return { ...L, paw: 0 };
    return L; } });
function woolHat() { piece(spline([[-150, -66], [-140, -150], [-70, -206], [0, -216], [70, -206], [140, -150], [150, -66]], true, 8), '#c8243c', { raw: true, lw: 3, seed: 44700, shade: () => { for (let i = -3; i <= 3; i++) stroke([[i * 44, -220], [i * 48, -60]], '#a81a2c', 9); } }); rectP(-160, -100, 320, 46, '#fbfaf2', { seed: 44701, lw: 2.8 }); ellP(0, -222, 34, 32, '#fbfaf2', { seed: 44702, lw: 2.6 }); }
const scene = (t, a, b, o) => stScene(t, openK(t) < 0.05 ? null : a, b, o);
const bookL = (r = -0.08) => (x, y) => manualP(x - 6, y + 6, 0.92, r);
const TOM = (z, o = {}) => cam25(BX - 5, ST.TOMP.y + 90, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + 45, ST.NY + 130, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 545, o.cy ?? 1250, o.z ?? 1.14, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(552, 1230, 1.05, { dof: 5, ...o });
const SHOW = { l: [-120, 170, 'fist'], r: [175, 60, 'open'] };

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikB', 'whip'], [LN.t02.start - 0.05, 'eyesT', 'whip'], [CUE.shelter - 0.08, 'shelterI', 'iris'], [CUE.with3 - 0.15, 'calmI', 'whip'],
  [LN.n03.start - 0.05, 'leanW', 'whip'], [LN.t03.start - 0.05, 'warmI', 'flash'], [CUE.polar - 0.1, 'polarT', 'whip'], [LN.n04.start - 0.05, 'kneelN', 'whip'], [LEAVE - 0.12, 'jumpW'], [LN.t04.start - 0.12, 'damnT'], [CUE.exp - 0.1, 'kanI', 'iris'],
  [LN.n05.start - 0.05, 'nikD', 'whip'], [LN.t05.start - 0.05, 'tipsI', 'flash'], [LN.n06.start - 0.05, 'ideaN', 'whip'], [CLOSE - 0.35, 'packW'], [LN.n06.end + 0.12, 'stare'], [CUE.inside - 0.45, 'inW', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.05 * sm(pr(t, 0.4, LN.n01.end)), shake: shakeAt(t) }); scene(t, { ...ex(t, [[0, EMO(ET.bliss)], [0.6, EMO(ET.smug, { lk: [0.7, 0.1] })]]) }, { ...ex(t, [[0, EMO(EN.proud, { lk: [0.7, 0] })], [CUE.house + 0.3, EMO(EN.outrage, { lk: [0.8, -0.1] })]]), arms: SHOW, l: bookL() }); },
  tomA(t) { TOM(lerp(2.0, 2.15, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan, lk: [0.6, 0.1] }, null, { fg: false }); },
  nikB(t) { NIK(1.85, { Z: 0.05 * pr(t, LN.n02.start, LN.n02.end) }); scene(t, null, { ...ex(t, [[0, EMO(EN.outrage, { lk: [0.7, -0.1] })], [CUE.trash - 0.2, EMO(EN.eww, { lk: [0.8, 0] })]]), arms: { l: [-120, 170, 'fist'], r: t > CUE.trash - 0.8 ? [178, 74, 'point'] : [165, 150, 'open'] }, l: bookL(0.1 * Math.sin(t * 9)) }, { fg: false }); },
  eyesT(t) { TOM(2.35, { shake: shakeAt(t) }); scene(t, { ...ET.hunt, lk: [0.2, 0] }, null, { fg: false }); slam('УБЕЖИЩЕ', t, CUE.refuge - 0.05, 44950, 400, 140, -0.03); },
  shelterI: stIns(shelterIns), calmI: stIns(calmIns),
  leanW(t) { TWO({ Z: 0.05 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, { ...ET.eyeroll }, { ...EMO(EN.doubt, { lk: [0.8, 0] }), arms: SHOW, l: bookL(), tilt: 0.1, dx: 24 }); },
  warmI: stIns(warmIns),
  polarT(t) { TOM(2.15, { Z: 0.05 * pr(t, CUE.polar, LN.t03.end) }); scene(t, { ...ET.deadpan, lk: [0.3, 0] }, null, { fg: false }); onPlane(0.9, () => { for (let i = 0; i < 40; i++) { const x = 480 + (i * 83) % 760, y = 640 + ((i * 151 + t * (150 + (i % 5) * 40)) % 900); dot(x + Math.sin(t * 2 + i) * 14, y, 4 + (i % 3) * 2, '#ffffff', 0.95); } }); slam('+22°', t, CUE.polar - 0.05, 44952, 380, 150, 0.03); },
  kneelN(t) { cam25(420, 1430, 1.45, { dof: 6, Z: 0.04 * pr(t, LN.n04.start, LEAVE) }); const k = pr(t, LN.n04.start + 0.7, CUE.tape + 0.25); scene(t, { ...ET.sneaky, lk: [0.6, 0.8] }, { legs: 'kneel', dx: 20, dy: 100, ...ex(t, [[0, EMO(EN.smug, { lk: [0.5, 0.4] })], [CUE.tape + 0.2, EMO(EN.smug, { lk: [0.8, -0.3] })]]), arms: { l: [-120, 190, 'fist'], r: [178 + 14 * Math.sin(k * 25), 250, 'fist'] }, r: (x, y) => tapeRoll(x + 14, y + 20, 0.85, k * 12) }, { fg: false }); },
  jumpW(t) { TWO({ cy: 1370, z: 1.12, shake: shakeAt(t) }); scene(t, { ...(t > LAND ? EMO(ET.stare, { lk: [0, 0.2] }) : ET.hunt) }, { legs: 'kneel', dx: -40, dy: 51, ...ex(t, [[0, EMO(EN.doubt, { lk: [0.9, -0.2] })], [LAND, EMO(EN.shock, { lk: [0.8, 0.5] })]]), arms: { l: [-120, 190, 'fist'], r: [150, 210, 'fist'] }, r: (x, y) => tapeRoll(x + 8, y + 10, 0.8, 0) }, { fg: false }); },
  damnT(t) { cam25(SQ[0], SQ[1] - 190, 2.1, { dof: 6, Z: 0.06 * pr(t, LN.t04.start, CUE.exp) }); scene(t, { ...ET.shame }, null, { fg: false }); },
  kanI: stIns(kanizsaIns),
  nikD(t) { NIK(1.8, { Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, null, { ...EMO(EN.sad, { lk: [0.7, 0.1] }), arms: { l: [-150, 60, 'open'], r: [165, 110, 'open'] } }, { fg: false }); },
  tipsI: stIns(boxTipsIns),
  ideaN(t) { NIK(1.85, { Z: 0.05 * pr(t, LN.n06.start, CLOSE) }); scene(t, null, { ...ex(t, [[0, EN.eureka], [CUE.ret - 0.1, EMO(EN.smug, { lk: [0.7, 0.1] })]]), arms: { l: [-120, 170, 'fist'], r: [150, 20 + 8 * Math.sin(t * 8), t < CUE.ret - 0.1 ? 'point' : 'fist'] }, r: t < CUE.ret - 0.1 ? undefined : (x, y) => tapeRoll(x + 6, y - 20, 0.95, 0.2) }, { fg: false }); },
  packW(t) { TWO({ cx: 640, z: 1.2, cy: 1200 }); const hit = Math.sin(pr(t, CLOSE - 0.15, CLOSE + 0.2) * 3.14); scene(t, { ...ET.alarm, lk: [0.6, -0.4] }, { side: 1, dx: 345, lean: 0.1 + 0.1 * hit, ...EMO(EN.proud, { lk: [0.6, 0.1] }), hold: [150, lerp(60, 8, hit)], holdF: [140, lerp(80, 30, hit)], inHandF: (x, y) => tapeRoll(x, y - 10, 0.8, 0) }, { nikFront: 1, fg: false }); },
  stare(t) { TOM(lerp(1.95, 2.35, pr(t, LN.n06.end, CUE.inside)), { shake: shakeAt(t) }); scene(t, null, null, { fg: false }); slam('С*КА', t, CUE.mat, 44965, 380, 190, -0.04); },
  inW(t) { TWO({ shake: shakeAt(t) }); scene(t, null, { ...EMO(EN.dread, { lk: [0.8, 0] }), arms: { l: [-120, 170, 'fist'], r: [130, 190, 'fist'] }, r: (x, y) => tapeRoll(x + 6, y - 6, 0.85, 0.2) }); },
  final(t) { WIDE({ shake: shakeAt(t) }); scene(t, { ...(t > CUE.good - 0.1 ? ET.bliss : EMO(ET.smug, { lk: [0.4, 0] })) }, { ...ex(t, [[0, EMO(EN.worried, { lk: [0.8, 0] })], [OPEN + 0.2, EMO(EN.confused, { lk: [0.8, 0] })], [CUE.good + 0.4, EMO(EN.proud, { lk: [0.7, 0] })]]), arms: t < OPEN ? { l: [-120, 170, 'fist'], r: [180, 90, 'open'] } : SHOW, l: t > OPEN ? bookL() : undefined });
    if (t < OPEN) onPlane(1, () => { const k = sm(pr(t, CUE.out - 0.5, CUE.out - 0.2)); if (k > 0) { push(BX - 30, BT + 70, 0.62); limb2([0, 0], [-60 * k, 10], [-130 * k, -40 + 24 * Math.sin(t * 12)], 60, 54, 50, TC.fur, 44720); ellP(-138 * k, -46 + 24 * Math.sin(t * 12), 40, 40, TC.light, { seed: 44721, lw: 2.6 }); pop(); } });
    stShare(t, CUE.sub, CUE.loop, 'У КОГО КОТ ЖИВЁТ В КОРОБКЕ', 44970, 58); }
};
