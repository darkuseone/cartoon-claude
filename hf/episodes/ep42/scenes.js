/* Эп. 42 «Сок без сахара?» — сцены по эталону ep41. Круглосуточный спортзал перед Новым годом, 23:10.
   Мини-сюжет: Никита бежит на дорожке с соком — «колу заменил соком, а живот только растёт» → Том у пульта: «ты сменил цвет» — и кончиком хвоста прибавляет скорость.
   Каждая глупость Никиты — ещё одно нажатие (6 → 9 → 12 → 15 → 18 км/ч) → ложки сахара: кола 6, сок 5 → «природный!» → три апельсина за 10 секунд, ВОЗ →
   «зато свежий!» — Том смахивает апельсин на ленту, он проезжает у Никиты под ногами → баки до года и аромат → вода / апельсин целиком / маленький стакан →
   «выжму себе ведро!» → «…Сука. Это и есть сок» → «и беги, у тебя ещё пять ложек» — пульт на 30. Петля: Никита бежит. */
frame = frame25;
const CUE = {
  run0: Wd('n01', 1), kola: Wd('n01', 2), sokom: Wd('n01', 4), belly: Wd('n01', 6), grow: Wd('n01', 8), color: Wd('t01', 4), sto: Wd('n02', 4), nosugar: Wd('n02', 7),
  own: Wd('t02', 3), glass: Wd('t02', 5), cola: Wd('t02', 7), six: Wd('t02', 8), oj: Wd('t02', 14), five: Wd('t02', 15), nature: Wd('n03', 3),
  three: Wd('t03', 1), chew: Wd('t03', 6), drank: Wd('t03', 8), ten: Wd('t03', 12), voz: Wd('t03', 14), insok: Wd('t03', 15), same: Wd('t03', 19), free: Wd('t03', 21), soda: Wd('t03', 24),
  fresh: Wd('n04', 2), usa: Wd('t04', 1), year: Wd('t04', 6), noair: Wd('t04', 10), lost: Wd('t04', 12), back: Wd('t04', 15), aroma: Wd('t04', 16), label: Wd('t04', 18),
  voda: Wd('t05', 0), whole: Wd('t05', 1), small: Wd('t05', 5), squeeze: Wd('n06', 4), bucket: Wd('n06', 6),
  mat: Wd('t06', 0), issok: Wd('t06', 1), sub: Wd('t07', 0), run: Wd('t07', 3), spoons5: Wd('t07', 7), loop: LN.t07.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const PRESS = [LN.t01.end - 0.25, LN.t02.start + 0.9, LN.n03.end - 0.15, LN.n04.end - 0.1, CUE.run + 0.1];         // Том жмёт «+»
[9, 12, 15, 18, 30].forEach((v, i) => SPEED.push([PRESS[i], v]));
const ROLL = LN.n04.start + 0.75;                                       // апельсин со стола → на ленту
const pressK = t => Math.max(0, ...PRESS.map(p => 1 - Math.abs(t - p - 0.08) / 0.16));
const reachK = t => Math.max(0, ...PRESS.map(p => Math.min(sm(pr(t, p - 0.4, p - 0.05)), 1 - sm(pr(t, p + 0.35, p + 0.7)))));
const SHAKES = [[CUE.grow, 0.3, 8], [CUE.color, 0.25, 6], [CUE.six, 0.25, 6], [CUE.five, 0.3, 8], [CUE.ten, 0.3, 8], [CUE.bucket, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.issok, 0.3, 8], [PRESS[4], 0.4, 12]];
const EP = { title: ['СОК БЕЗ', 'САХАРА?'], cens: { '…Сука.': '…С*КА.' },
  hot: /^(колу|соком|живот|растёт|цвет|сто|процентов|сахара|сахар|шесть|пять|ложек|природный|трёх|три|десять|секунд|воз|свободным|газировке|свежий|года|воздуха|ароматом|воду|целиком|маленький|ведро|сок\b|беги)/i,
  hideMat: [['t06', '…Сука.', CUE.mat]] };
const GRADE = { sat: 1.25, con: 1.07, bri: 1.04 };
const TOMP = { x: 850, y: BOXY - 239, s: 0.62, flip: true }, NIKX = 285, NIKS = 0.95, NY = BELT - 480;
const RUNA = t => { const w = Math.sin(step(t) * 9 * Math.min(1.6, 0.8 + speedAt(t) / 30)); return { l: [-140, 165 + 45 * w, 'fist'], r: [140, 165 - 45 * w, 'fist'] }; };
const SHOW = { l: [-140, 170, 'fist'], r: [165, 40, 'fist'] }, SIP = { l: [-140, 170, 'fist'], r: [58, 118, 'fist'] };
function tummy(P, t, k) {                                               // живот под худи: выпирает ниже подола, подпрыгивает на бегу
  const b = Math.abs(Math.sin(step(t) * 9)) * 7, w = 84 + 12 * k, h = 62 + 10 * k, y = 282 + b; push(P.x, P.y, P.s);
  ellP(0, y + 8, w * 0.8, h, NC.skin, { seed: 42702, lw: 2.8 }); ellP(0, y - 8, w, h, NC.hood, { seed: 42700, line: false, shade: () => { ellP(34, y + 14, w * 0.7, h * 0.7, NC.hoodD, { seed: 42701, line: false, a: 0.45 }); ellP(-30, y - 34, 26, 14, mix(NC.hood, '#ffffff', 0.3), { seed: 42703, line: false }); } });
  const arc = []; for (let a = -0.15; a <= Math.PI + 0.16; a += 0.17) arc.push([Math.cos(a) * w, y - 8 + Math.sin(a) * h]); stroke(arc, '#1c1512', 3); pop(); }
function tomLife(t) {
  const L = {}, rk = reachK(t);
  if (t < LN.t01.start) Object.assign(L, ET.sneaky, { lk: [0.8, 0.2] });
  if (t >= LN.n04.start && t < LN.n04.end - 0.5) { const k = sm(pr(t, LN.n04.start + 0.3, LN.n04.start + 0.65)) * (1 - sm(pr(t, ROLL + 0.35, ROLL + 0.7))); Object.assign(L, ET.sneaky, { lk: [0.6, 0.8], paw: k, pawX: lerp(80, 170, sm(pr(t, ROLL - 0.15, ROLL + 0.1))), pawY: 310 }); }   // смахивает апельсин
  if (t >= CUE.three && t < CUE.voz) Object.assign(L, { lid: 0.55 });
  if (t >= LN.n05.start && t < LN.t05.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });   // умывается, пока Никита выдыхается
  L.tailK = lerp(-1.1 + Math.sin(t * 1.4) * 0.25, 1.5, rk);                                                     // «+» жмёт кончиком хвоста, не глядя
  return L;
}
function rollingOrange(t) { const u = t - ROLL; if (u < 0 || u > 2.2) return; const k = pr(u, 0, 0.38), x = u < 0.38 ? 768 - 218 * k : 550 - (u - 0.38) * 560, y = u < 0.38 ? BOXY - 32 - 90 * Math.sin(k * 3.14) * 0.5 + (BELT - 36 - BOXY + 32) * k * k : BELT - 36 - Math.abs(Math.sin((u - 0.38) * 9)) * 26 * Math.exp(-(u - 0.38) * 3); orangeP(x, y, 0.95, -u * 9); }
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t);
  plane(0, 2.4, () => winterCity(t));
  plane(1, 1.35, () => gymWall(t));
  plane(2, 1.0, () => {
    gymFloor(t); treadBack(t); plyoBox(); orangesOnBox(t); treadConsole(t, pressK(t));
    const n = nikO ? { arms: RUNA(t), legs: 'run', ...nikO } : null, hop = Math.abs(Math.sin(step(t) * 9)) * 9, jmp = t > ROLL + 0.55 && t < ROLL + 1.25 ? 60 * Math.sin(pr(t, ROLL + 0.55, ROLL + 1.25) * Math.PI) : 0, P = { x: NIKX + (n?.dx ?? 0), y: NY - hop - jmp, s: NIKS };
    if (n) { const br = breathe(t, 2, 0.8); layer(() => { const tk = talk('nikita', t);
      nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n }); tummy(P, t, n.tum ?? 0.5);
      if (n.pack !== false) { const [hx, hy] = nikHand(P, n.arms.r); sokPack(hx + 4, hy - 22, 0.72, n.packR ?? 0.08); }
      if (n.bucket) { const [hx, hy] = nikHand(P, n.arms.l); bucketP(hx - 6, hy + 118, 0.78 * n.bucket, 1, 0.04 * Math.sin(t * 9)); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,20,40,0.35)' }); }
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,20,40,0.35)' }); }
    if (t < ROLL) orangeP(768, BOXY - 32, 0.95, 0.4); rollingOrange(t);
  });
  if (o.fg !== false) plane(3, 0.6, () => gymFg(t));
  onPlane(1.0, () => gymLight(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 120, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 570, o.cy ?? 1150, o.z ?? 1.05, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(570, 1130, 0.92, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikB', 'whip'], [LN.t02.start - 0.05, 'pressW', 'whip'], [CUE.glass - 0.1, 'spoonsI', 'iris'],
  [LN.n03.start - 0.05, 'nikC', 'whip'], [LN.t03.start - 0.05, 'threeW', 'whip'], [CUE.voz - 0.1, 'whoI', 'flash'], [LN.n04.start - 0.05, 'freshW', 'whip'], [LN.t04.start - 0.05, 'tankI', 'iris'],
  [CUE.label - 0.12, 'labelN', 'whip'], [LN.n05.start - 0.05, 'tiredW', 'whip'], [LN.t05.start - 0.05, 'drinkI', 'flash'],
  [LN.n06.start - 0.05, 'ideaN', 'whip'], [LN.n06.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.issok - 0.1, 'sokN', 'whip'], [LN.t07.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.06 * sm(pr(t, 0.4, LN.n01.end)), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.worried, { lk: [0.3, 0.2] })], [CUE.belly - 0.15, EMO(EN.outrage, { lk: [0, 0.7] })]]), arms: t > CUE.sokom - 0.25 && t < CUE.belly - 0.1 ? SHOW : RUNA(t), tum: pr(t, CUE.belly, CUE.grow + 0.3) }); },
  tomA(t) { TOM(lerp(1.95, 2.15, pr(t, LN.t01.start, LN.t01.end)), { shake: shakeAt(t) }); scene(t, { ...ET.deadpan }, null, { fg: false }); slam('СМЕНИЛ ЦВЕТ', t, CUE.color - 0.1, 42950, 420, 120, 0.03); },
  nikB(t) { NIK(1.9, { Z: 0.05 }); scene(t, null, { ...ex(t, [[0, EN.confused], [CUE.sto - 0.2, EMO(EN.smug, { lk: [0.8, 0.1] })]]), arms: t > CUE.sto - 0.5 ? SHOW : RUNA(t), packR: 0.05 }, { fg: false }); },
  pressW(t) { TOM(1.8, { Z: 0.05 * pr(t, LN.t02.start, CUE.glass) }); scene(t, { ...ET.smug }, null, { fg: false }); },
  spoonsI: ins(spoonsIns, { hand: 0.5 }),
  nikC(t) { NIK(2.0, { Z: 0.05 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, null, { ...ex(t, [[0, EN.shock], [CUE.nature - 0.1, EN.outrage]]), arms: SHOW, tilt: 0.04 * Math.sin(t * 12) }, { fg: false }); },
  threeW(t) { TWO({ Z: 0.05 * pr(t, LN.t03.start, CUE.voz), shake: shakeAt(t) }); scene(t, { ...ET.lecture, paw: 0 }, { ...ex(t, [[0, EN.doubt], [CUE.drank - 0.15, EMO(EN.awe, { lk: [0.2, 0.3] })], [CUE.ten - 0.1, EN.dread]]), arms: t > CUE.drank - 0.15 && t < CUE.ten + 0.1 ? SIP : RUNA(t), packR: t > CUE.drank - 0.15 && t < CUE.ten + 0.1 ? -0.5 : 0.08 });
    if (t < CUE.drank) [0, 1, 2].forEach(i => { const k = popK(t, CUE.three - 0.1 + i * 0.12, 0.25); if (k > 0) { const bite = t > CUE.chew ? 0.06 * Math.sin(t * 22 + i) : 0; halfOrange(330 + i * 210, 420, 2.3 * k * (1 + bite), i + bite); } });
    slam('10 СЕКУНД', t, CUE.ten - 0.1, 42955, 420, 130, -0.03); },
  whoI: ins(whoIns, { hand: 0.5 }),
  freshW(t) { TWO({ cy: 1330, Z: 0.05 * pr(t, LN.n04.start, LN.n04.end) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.proud, { lk: [0.6, -0.1] })], [ROLL + 0.45, EMO(EN.shock, { lk: [0.2, 0.9] })]]), arms: t < ROLL + 0.4 ? SHOW : { l: [-175, 60, 'open'], r: [165, 40, 'fist'] } }); },
  tankI: ins(tankIns, { hand: 0.5 }),
  labelN(t) { NIK(2.0, { Z: 0.06 * pr(t, CUE.label, LN.t04.end) }); scene(t, null, { ...EMO(EN.horror, { lk: [0.7, 0.4] }), arms: { l: [-140, 170, 'fist'], r: [150, 60, 'fist'] }, packR: -0.12 }, { fg: false }); slam('НИ СЛОВА', t, CUE.label + 0.85, 42957, 420, 130, 0.03); },
  tiredW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, {}, { ...EMO(EN.panic, { lk: [0.7, 0.1] }), tilt: 0.06 * Math.sin(t * 8) }); },
  drinkI: ins(drinkIns, { hand: 0.5 }),
  ideaN(t) { const k = popK(t, CUE.bucket - 0.1, 0.35); NIK(1.45, { Z: 0.06 * pr(t, LN.n06.start, LN.n06.end), shake: shakeAt(t) }); scene(t, null, { ...ex(t, [[0, EN.eureka], [CUE.bucket - 0.1, EMO(EN.smug, { lk: [0.7, 0.2] })]]), arms: { l: [-120, 110, 'fist'], r: t < CUE.squeeze ? [150, -40, 'fist'] : [150, 90, 'fist'] }, bucket: k }, { fg: false }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n06.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n06.end, CUE.mat) }); scene(t, { ...ET.stare, lk: [0.6, 0] }, null, { fg: false }); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('С*КА', t, CUE.mat, 42965, 380, 190, -0.04); },
  sokN(t) { NIK(1.5, { shake: shakeAt(t), Z: 0.05 * pr(t, CUE.issok, LN.t06.end) }); scene(t, null, { ...EMO(EN.dread, { lk: [-0.6, 0.8] }), arms: { l: [-120, 110, 'fist'], r: [150, 120, 'fist'] }, bucket: 1 }, { fg: false }); slam('ЭТО И ЕСТЬ СОК', t, CUE.issok, 42968, 420, 104, 0.03); },
  final(t) { WIDE({ shake: shakeAt(t) }); const fast = t > PRESS[4];
    scene(t, { ...ET.smug, lk: [0.7, 0.1] }, { ...(fast ? EMO(EN.panic, { lk: [0.6, 0.2] }) : EMO(EN.worried, { lk: [0.8, 0.1] })), tilt: fast ? 0.07 * Math.sin(t * 20) : 0, dx: fast ? -36 * sm(pr(t, PRESS[4], CUE.loop - 0.4)) * (1 - sm(pr(t, CUE.loop - 0.35, CUE.loop))) : 0 });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 42970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО ХУДЕЕТ НА СОКЕ', 0, 0, 68, 42971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
