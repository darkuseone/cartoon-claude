/* Эп. 42 «Сок без сахара?» — сцены по эталону ep41. Круглосуточный спортзал перед Новым годом, 23:10.
   Мини-сюжет: Никита бежит на дорожке с соком — «колу заменил соком, а живот только растёт» → Том у пульта: «ты сменил цвет» — и лапой прибавляет скорость.
   Каждая глупость Никиты — ещё одно нажатие (6 → 9 → 12 → 15 → 18 км/ч) → ложки сахара: кола 6, сок 5 → «природный!» → три апельсина за 10 секунд, ВОЗ →
   «зато свежий!» — Том смахивает апельсин на ленту, он проезжает у Никиты под ногами → баки до года и аромат → вода / апельсин целиком / маленький стакан →
   «выжму себе ведро!» → «…Сука. Это и есть сок» → «и беги, у тебя ещё пять ложек» — пульт на 30. Петля: Никита бежит. */
/* v2 (22.12.2026, правки владельца): Никита бежит БОКОМ (nikitaSide, живот в профиль), Том ходит, качается, жонглирует, лежит, уходит. */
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
const SHAKES = [[CUE.grow, 0.3, 8], [CUE.color, 0.25, 6], [CUE.six, 0.25, 6], [CUE.five, 0.3, 8], [CUE.ten, 0.3, 8], [CUE.bucket, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.issok, 0.3, 8], [PRESS[4], 0.4, 12]];
const EP = { title: ['СОК БЕЗ', 'САХАРА?'], cens: { '…Сука.': '…С*КА.' },
  hot: /^(колу|соком|живот|растёт|цвет|сто|процентов|сахара|сахар|шесть|пять|ложек|природный|трёх|три|десять|секунд|воз|свободным|газировке|свежий|года|воздуха|ароматом|воду|целиком|маленький|ведро|сок\b|беги)/i,
  hideMat: [['t06', '…Сука.', CUE.mat]] };
const GRADE = { sat: 1.25, con: 1.07, bri: 1.04 };
const TOMP = { x: 855, y: BOXY - 246, s: 0.62, flip: true, tailFlip: 1, turn: 0.35 }, TOP = BOXY - 8, NIKX = 285, NIKS = 0.95, NY = BELT - 480;
const SHOW = [128, 48], SIP = [112, 122], READ = [142, 96];                                                               // ближняя кисть (от центра головы)
/* Том: где и что делает. kind 'side' — на четырёх лапах, иначе сидит. */
const SIT1 = 1.95, OFF = CUE.run + 0.75;                                 // дошёл и сел; нажал «30» и ушёл
function tomPose(t) {
  if (t < SIT1) { const k = pr(t, 0, SIT1), x = lerp(1075, 940, k); return { side: 1, x, flip: true, walk: 1, ph: (1075 - x) / tomTravel(), ...ET.smug, lk: [0.6, 0.1] }; }
  if (t >= LN.n04.start - 0.1 && t < LN.t04.start) { const k = sm(pr(t, LN.n04.start + 0.25, ROLL - 0.1)), b = 1 - sm(pr(t, ROLL + 0.3, ROLL + 0.6)); return { side: 1, x: 905, flip: true, tailUp: 1, swipe: k * b, swX: lerp(150, 262, sm(pr(t, ROLL - 0.14, ROLL + 0.08))), swY: -48, headY: -262 + 16 * k * b, ...(t > ROLL + 0.5 ? ET.smug : ET.hunt), lk: [0.6, t > ROLL ? 0.5 : 0.9] }; }   // лапой — апельсин на ленту
  if (t >= LN.n05.start - 0.1 && t < LN.t05.start) return { side: 1, x: 925, flip: true, lie: 1, tailUp: 0, ...(t < LN.n05.start + 1.0 ? ET.yawn : ET.deadpan) };   // разлёгся и зевает
  if (t >= OFF) { const x = 935 + (t - OFF) * 78; return { side: 1, x, walk: 1, ph: (x - 935) / tomTravel(), tailUp: 1, turn: -0.55, ...ET.smug, lk: [-0.8, 0.1] }; }   // уходит, глядя через плечо
  return {};
}
const PRESSER = [PRESS[0], PRESS[1], PRESS[4]];                          // нажатия, которые видны в кадре — лапой
const reachP = t => Math.max(0, ...PRESSER.map(p => Math.min(sm(pr(t, p - 0.35, p - 0.02)), 1 - sm(pr(t, p + 0.3, p + 0.6)))));
const JUG = [LN.t03.start - 0.1, CUE.drank - 0.05], juggles = t => t >= JUG[0] && t < JUG[1], LIFT = [LN.t02.start - 0.1, CUE.glass];
function tomLife(t) {
  const L = {}, rk = reachP(t);
  if (rk > 0.02) Object.assign(L, { paw: rk, pawX: 262, pawY: 118 + 10 * pressK(t), lk: [0.7, 0.3] });
  if (t >= LIFT[0] && t < LIFT[1]) { const k = 0.5 + 0.5 * Math.sin((t - LIFT[0]) * 7); Object.assign(L, { paw2: 1, paw2X: 225, paw2Y: lerp(255, 95, k), db: 1 }); }                  // качает бицепс
  if (juggles(t)) { const a = Math.sin(t * 11); Object.assign(L, { paw: 1, paw2: 1, pawX: 205, pawY: 175 + 22 * a, paw2X: 205, paw2Y: 175 - 22 * a, lk: [0.25 * a, -0.6], lid: 0.42 }); }   // жонглирует
  return L;
}
function drawTom(t, tomO) {
  const br = breathe(t, 1, 0.8), P = tomPose(t), tk = talk('tom', t), sh = { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,20,40,0.35)' };
  if (P.side) { layer(() => tomSide({ y: TOP, t, ...P, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt }), sh); return; }
  const life = tomLife(t), sitQ = take(t, SIT1, 0.12);
  layer(() => { tom({ ...TOMP, t, tailK: Math.sin(t * 1.4) * 0.6, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: (tomO.q ?? 1) * sitQ });
    if (life.db) { const w = pawW(life.paw2X, life.paw2Y, -1); dumbbellP(w[0], w[1] - 4, 1.05, '#ff5ab0'); }
    if (juggles(t)) for (let i = 0; i < 3; i++) { const u = (t * 1.15 + i / 3) % 1, back = u >= 0.5, k = (u % 0.5) * 2, x = lerp(-205, 205, back ? 1 - k : k), y = 150 - 1900 * k * (1 - k); orangeP(TOMP.x + x * 0.62, TOMP.y + y * 0.62, 0.95, t * 5 + i); } }, sh);
}
function pawW(px, py, side = 1) { const dx = px - 120, dy = py - 200, L = Math.hypot(dx, dy); if (L > 170) { px = 120 + dx * 170 / L; py = 200 + dy * 170 / L; } return [TOMP.x - side * px * TOMP.s, TOMP.y + py * TOMP.s]; }   // лапа → мир (Том отражён)
function rollingOrange(t) { const u = t - ROLL; if (u < 0 || u > 2.2) return; const k = pr(u, 0, 0.34), v = runTravel(NIKS) * strideF(speedAt(t)) * 0.9, x = u < 0.34 ? 768 - 218 * k : 550 - (u - 0.34) * v, y = u < 0.34 ? BOXY - 42 - 45 * Math.sin(k * 3.14) + (BELT - 36 - BOXY + 42) * k * k : BELT - 36 - Math.abs(Math.sin((u - 0.34) * 9)) * 26 * Math.exp(-(u - 0.34) * 3); orangeP(x, y, 0.95, -u * 9); }
function scene(t, tomO, nikO, o = {}) {
  plane(0, 2.4, () => winterCity(t));
  plane(1, 1.35, () => gymWall(t));
  plane(2, 1.0, () => {
    gymFloor(t); treadBack(t); plyoBox(); if (!juggles(t)) orangesOnBox(t); treadConsole(t, pressK(t));
    if (nikO) { const n = nikO, v = speedAt(t), jT = ROLL + 0.55, jmp = t > jT - 0.12 && t < jT + 0.42 ? 78 * Math.sin(pr(t, jT - 0.12, jT + 0.42) * Math.PI) : 0, P = { x: NIKX + (n.dx ?? 0), y: NY - jmp, s: NIKS }, ph = runPh(t), tk = talk('nikita', t);
      if (v >= 12) for (let i = 0; i < 5; i++) { const k = (t * (1.4 + v / 14) + i * 0.37) % 1, y = NY - 40 + i * 104; stroke([[P.x - 120 - k * 150, y], [P.x - 190 - k * 150 - v * 2.4, y]], '#ffffff', 5, { a: 0.5 * Math.sin(k * 3.14) }); }   // встречный ветер
      const packAt = (x, y, a) => sokPack(x + 6, y - 24, 0.76, n.packR ?? 0.12), buck = (x, y) => bucketP(x + 4, y + 122 * n.bucket, 0.82 * n.bucket, 1, 0.05 * Math.sin(ph * 12.566));
      layer(() => nikitaSide({ ...P, t, ph, fat: 0.95, blur: v >= 25 ? 1 : 0, sweatFly: v >= 15, lean: 0.1 + v * 0.004, m: tk.m, bob: tk.bob + Math.sin(ph * 12.566) * 5, ...n, inHand: n.bucket ? buck : packAt, inHandF: n.bucket ? packAt : undefined }), { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,20,40,0.35)' }); }
    if (tomO) drawTom(t, tomO);
    if (t < ROLL && !juggles(t)) orangeP(768, BOXY - 42, 0.95, 0.4); rollingOrange(t);
  });
  if (o.fg !== false) plane(3, 0.6, () => gymFg(t));
  onPlane(1.0, () => gymLight(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 45, NY + 212, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 570, o.cy ?? 1300, o.z ?? 1.05, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(570, 1310, 0.92, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikB', 'whip'], [LN.t02.start - 0.05, 'pressW', 'whip'], [CUE.glass - 0.1, 'spoonsI', 'iris'],
  [LN.n03.start - 0.05, 'nikC', 'whip'], [LN.t03.start - 0.05, 'threeW', 'whip'], [CUE.voz - 0.1, 'whoI', 'flash'], [LN.n04.start - 0.05, 'freshW', 'whip'], [LN.t04.start - 0.05, 'tankI', 'iris'],
  [CUE.label - 0.12, 'labelN', 'whip'], [LN.n05.start - 0.05, 'tiredW', 'whip'], [LN.t05.start - 0.05, 'drinkI', 'flash'],
  [LN.n06.start - 0.05, 'ideaN', 'whip'], [LN.n06.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.issok - 0.1, 'sokN', 'whip'], [LN.t07.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.06 * sm(pr(t, 0.4, LN.n01.end)), shake: shakeAt(t) }); scene(t, { ...ET.smug, lk: [0.6, 0.3] }, { ...ex(t, [[0, EMO(EN.worried, { lk: [0.5, 0.1] })], [CUE.belly - 0.15, EMO(EN.outrage, { lk: [0.3, 0.9] })]]), hold: t > CUE.sokom - 0.25 && t < CUE.belly - 0.1 ? SHOW : undefined, fat: 0.78 + 0.22 * popK(t, CUE.grow, 0.4) }); },
  tomA(t) { TOM(lerp(1.8, 1.95, pr(t, LN.t01.start, LN.t01.end)), { shake: shakeAt(t) }); scene(t, { ...ET.deadpan, lk: [0.5, 0.1] }, null, { fg: false }); slam('СМЕНИЛ ЦВЕТ', t, CUE.color - 0.1, 42950, 420, 120, 0.03); },
  nikB(t) { NIK(1.5, { Z: 0.05 }); scene(t, null, { ...ex(t, [[0, EN.confused], [CUE.sto - 0.2, EMO(EN.smug, { lk: [0.8, 0.1] })]]), hold: t > CUE.sto - 0.5 ? READ : undefined, packR: 0.05 }, { fg: false }); },
  pressW(t) { TOM(1.6, { Z: 0.05 * pr(t, LN.t02.start, CUE.glass) }); scene(t, { ...ET.smug, lk: [0.2, 0.1], turn: 0 }, null, { fg: false }); },
  spoonsI: ins(spoonsIns, { hand: 0.5 }),
  nikC(t) { NIK(1.55, { Z: 0.04 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, null, { ...ex(t, [[0, EMO(EN.shock, { lk: [0.6, 0] })], [CUE.nature - 0.1, EMO(EN.outrage, { lk: [0.7, 0] })]]), hold: SHOW }, { fg: false }); },
  threeW(t) { TWO({ Z: 0.05 * pr(t, LN.t03.start, CUE.voz), shake: shakeAt(t) }); const sip = t > CUE.drank - 0.15 && t < CUE.ten + 0.1; scene(t, { ...ET.deadpan, lk: [0.6, 0.1] }, { ...ex(t, [[0, EN.doubt], [CUE.drank - 0.15, EMO(EN.awe, { lk: [0.6, 0.3] })], [CUE.ten - 0.1, EMO(EN.dread, { lk: [0.7, 0] })]]), hold: sip ? SIP : undefined, packR: sip ? -0.9 : 0.12 });
    slam('10 СЕКУНД', t, CUE.ten - 0.1, 42955, 420, 130, -0.03); },
  whoI: ins(whoIns, { hand: 0.5 }),
  freshW(t) { TWO({ cy: 1330, Z: 0.05 * pr(t, LN.n04.start, LN.n04.end) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.proud, { lk: [0.6, -0.1] })], [ROLL + 0.4, EMO(EN.shock, { lk: [0.6, 0.9] })]]), hold: SHOW }); },
  tankI: ins(tankIns, { hand: 0.5 }),
  labelN(t) { NIK(1.5, { Z: 0.03 * pr(t, CUE.label, LN.t04.end) }); scene(t, null, { ...EMO(EN.horror, { lk: [0.9, 0.4] }), hold: READ, packR: -0.12 }, { fg: false }); slam('НИ СЛОВА', t, CUE.label + 0.85, 42957, 320, 120, 0.03); },
  tiredW(t) { TWO({ Z: 0.05 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, {}, { ...EMO(EN.panic, { lk: [0.7, 0.1] }), tilt: 0.06 * Math.sin(t * 8), dx: -30 }); },
  drinkI: ins(drinkIns, { hand: 0.5 }),
  ideaN(t) { const k = popK(t, CUE.bucket - 0.1, 0.35), b = t > CUE.bucket - 0.1; NIK(1.4, { Z: 0.04 * pr(t, LN.n06.start, LN.n06.end), shake: shakeAt(t) }); scene(t, null, { ...ex(t, [[0, EN.eureka], [CUE.bucket - 0.1, EMO(EN.smug, { lk: [0.7, 0.2] })]]), hold: b ? [66, 226] : SHOW, holdF: b ? [138, 70] : undefined, bucket: b ? Math.max(0.05, k) : 0 }, { fg: false }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n06.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n06.end, CUE.mat) }); scene(t, { ...ET.stare, lk: [0.6, 0] }, null, { fg: false }); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08), turn: 0 }, null, { fg: false }); slam('С*КА', t, CUE.mat, 42965, 380, 190, -0.04); },
  sokN(t) { NIK(1.4, { shake: shakeAt(t), Z: 0.05 * pr(t, CUE.issok, LN.t06.end) }); scene(t, null, { ...EMO(EN.dread, { lk: [0.1, 0.95] }), hold: [66, 226], holdF: [138, 110], bucket: 1 }, { fg: false }); slam('ЭТО И ЕСТЬ СОК', t, CUE.issok, 42968, 340, 104, 0.03); },
  final(t) { WIDE({ shake: shakeAt(t) }); const fast = t > PRESS[4];
    scene(t, { ...ET.smug, lk: [0.7, 0.1] }, { ...(fast ? EMO(EN.panic, { lk: [0.8, 0.1] }) : EMO(EN.worried, { lk: [0.8, 0.1] })), tilt: fast ? 0.05 * Math.sin(t * 20) : 0, dx: fast ? -95 * sm(pr(t, PRESS[4], PRESS[4] + 1.1)) * (1 - sm(pr(t, CUE.loop - 0.7, CUE.loop))) : 0 });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 42970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО ХУДЕЕТ НА СОКЕ', 0, 0, 68, 42971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
