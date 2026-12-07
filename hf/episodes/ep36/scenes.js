/* Эп. 36 «Кот видит в темноте?» — сцены по эталону ep29. Блэкаут, ночная кухня, свеча, фонарик телефона.
   Мини-сюжет: «Том проведёт» — Никита идёт с фонариком и наступает Тому на хвост (хвост свисает с табуретки до пола) →
   «в полной темноте я вижу столько же, сколько ты» → в 6 раз меньше света, но 0 ÷ 6 = 0 → Никита светит Тому в морду — глаза вспыхивают зелёным →
   зеркальный слой → усы и нос → «надо отрастить усы!» (палец под нос) → «…Сука. Свечку возьми» → финал: Никита со свечкой обходит хвост. Петля — блэкаут, «Том проведёт». */
frame = frame25;
const CUE = {
  off: Wd('n01', 1), lead: Wd('n01', 10), ay: Wd('n01', 11), stepped: Wd('n01', 13), tail: Wd('t01', 1), full: Wd('t01', 3), nothing: Wd('t01', 12),
  night: Wd('n02', 5), dusk: Wd('t02', 0), six: Wd('t02', 5), zero: Wd('t02', 12), glow: Wd('n03', 6),
  reflect: Wd('t03', 3), layer: Wd('t03', 6), twice: Wd('t03', 10), flash: Wd('t03', 13), how: Wd('n04', 4),
  whiskers: Wd('t04', 0), nose: Wd('t04', 2), air: Wd('t04', 5), floor: Wd('t04', 12), idea: Wd('n05', 0), mustache: Wd('n05', 7),
  mat: Wd('t05', 0), candle: Wd('t05', 1), sub: Wd('t06', 0), tail2: Wd('t06', 3), loop: LN.t06.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.ay, 0.5, 14], [CUE.nothing, 0.25, 6], [CUE.zero, 0.3, 8], [CUE.glow - 0.3, 0.25, 6], [CUE.twice, 0.25, 6], [CUE.mat, 0.5, 16], [CUE.candle, 0.25, 6]];
const EP = { title: ['КОТ ВИДИТ', 'В ТЕМНОТЕ?'], cens: { '…Сука.': '…С*КА.' },
  hot: /^(свет|вырубили|темноте|проведёт|ай|наступил|кота|хвост|полной|ничего|ночное|сумеречное|шесть|ноль|глаза|светятся|отражают|зеркальный|дважды|фонариком|усами|носом|усы|воздуха|полу|отрастить|свечку|обходи)/i,
  hideMat: [['t05', '…Сука', CUE.mat]] };
const GRADE = { sat: 1.25, con: 1.1, bri: 1.05 };
const TOMP = { x: 820, y: STOOL - 239, s: 0.62 }, NIKX = 400, NIKS = 0.95, NY = FLOOR - 483;
const EYES = () => [TOMP.x - 18, TOMP.y - 42];
const PHONE = { l: [-80, 200, 'open'], r: [170, 120, 'fist'] }, AIM = { l: [-80, 200, 'open'], r: [220, -60, 'fist'] }, OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] };
const STACHE = { l: [-80, 200, 'open'], r: [30, 50, 'point'] }, CANDLE = { l: [-80, 200, 'open'], r: [150, 60, 'fist'] }, HEAD = { l: [-120, -60, 'open'], r: [120, -60, 'open'] };
const tailOut = t => t < LN.t01.start + 0.3 || t > LN.t06.start || t > CUE.loop - 0.6;
function tomLife(t) {
  const L = {};
  if (t < CUE.ay) Object.assign(L, { lid: 0.6, lk: [-0.5, 0.4], smirk: 0.2 });
  if (t >= CUE.ay && t < LN.t01.start) Object.assign(L, { mood: 'pain', fur: 1, ears: 0.9 });                                                    // наступили на хвост
  if (t >= LN.n02.start && t < LN.t02.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });   // зализывает хвост
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, ET.hunt, { lk: [0.6, 0.9] });                                                       // что-то услышал в темноте
  if (t >= LN.n05.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.3] });
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t), P = { x: NIKX + (nikO?.dx ?? 0), y: NY, s: NIKS };
  let beam = null; if (nikO && nikO.item === 'phone') { const [hx, hy] = nikHand(P, nikO.arms.r); beam = [hx + 30, hy - 30, ...(o.beamTo ?? [hx + 300, FLOOR - 60])]; }
  plane(0, 2.4, () => blackoutNight(t));
  plane(1, 1.35, () => nightKitchenWall(t));
  plane(2, 1.0, () => {
    nightKitchen(t);
    if (tailOut(t) && tomO !== null) tailOnFloor(TOMP.x - 60, TOMP.y + 200, NIKX + 70, t, t > CUE.stepped - 0.6 && t < LN.t01.start + 0.3);
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.6) * 0.5, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(5,5,20,0.5)' }); }
    if (nikO) { const n = { arms: PHONE, legs: 'stand', ...nikO }, br = breathe(t, 2, 0.8);
      layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n });
        const [hx, hy] = nikHand(P, n.arms.r); if (n.item === 'phone') { push(hx, hy - 30, 1, -0.3); rectP(-22, -40, 44, 80, '#20242c', { seed: 36600, lw: 2 }); dot(0, -30, 6, '#fffbe8'); pop(); } if (n.item === 'candle') candleJar(hx, hy + 30, 0.8, t); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(5,5,20,0.5)' }); }
    if (tomO && o.shine) { const [ex, ey] = EYES(); eyeShine(ex, ey, TOMP.s, o.shine); }
  });
  onPlane(1.0, () => blackoutLight(t, { beam }));
  if (o.fg !== false) plane(3, 0.6, () => tableFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 130, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 630, 1180, o.z ?? 1.38, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(630, 1210, 1.32, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikNight', 'whip'], [LN.t02.start - 0.05, 'lightI', 'iris'],
  [LN.n03.start - 0.05, 'eyesW', 'whip'], [LN.t03.start - 0.05, 'mirrorI', 'flash'], [LN.n04.start - 0.05, 'nikHow', 'whip'], [LN.t04.start - 0.05, 'whiskerI', 'iris'],
  [LN.n05.start - 0.05, 'ideaW', 'whip'], [LN.n05.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.candle - 0.2, 'candleC', 'whip'], [LN.t06.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.1 * sm(pr(t, 0.3, CUE.ay)), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.proud, { lk: [0.6, 0.2] })], [CUE.ay - 0.05, EMO(EN.panic, { lk: [0.6, 0.9] })]]), item: 'phone', arms: PHONE }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ex(t, [[0, ET.furious], [CUE.full, ET.deadpan]]) }, null); slam('НИЧЕГО', t, CUE.nothing, 36950, 420, 150, 0.03); },
  nikNight(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...EN.awe, item: 'phone', arms: PHONE }); },
  lightI: ins(lightIns, { hand: 0.5 }),
  eyesW(t) { const k = sm(pr(t, LN.n03.start, LN.n03.start + 0.5)); TWO({ Z: 0.06 * pr(t, LN.n03.start, LN.n03.end), shake: shakeAt(t) }); const [ex, ey] = EYES();   // светит Тому в морду — глаза вспыхивают
    scene(t, { ...ET.deadpan, lk: [-0.9, 0] }, { ...EN.doubt, item: 'phone', arms: AIM }, { beamTo: [ex, ey], shine: k }); },
  mirrorI: ins(mirrorIns, { hand: 0.5 }),
  nikHow(t) { NIK(2.0); scene(t, null, { ...EN.confused, item: 'phone', arms: PHONE }); },
  whiskerI: ins(whiskerIns, { hand: 0.5 }),
  ideaW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); const st = t > CUE.mustache - 0.6; scene(t, {}, { ...EN.eureka, arms: st ? STACHE : PHONE, item: st ? null : 'phone' }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n05.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n05.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('С*КА', t, CUE.mat, 36965, 380, 170, -0.04); },
  candleC(t) { cam25(700, 1060, 2.5, { dof: 7, Z: 0.06 }); scene(t, { ...ET.deadpan }, null); slam('СВЕЧКУ ВОЗЬМИ', t, CUE.candle, 36968, 420, 100, 0.03); },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6;
    scene(t, back ? {} : { ...ET.smug }, back ? { ...EMO(EN.proud, { lk: [0.6, 0.2] }), item: 'phone', arms: PHONE } : { ...ex(t, [[0, EN.sad], [CUE.tail2, EMO(EN.worried, { lk: [0.6, 0.9] })]]), item: 'candle', arms: CANDLE, dx: -40 });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 36970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО НАСТУПАЛ НА КОТА', 0, 0, 72, 36971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
