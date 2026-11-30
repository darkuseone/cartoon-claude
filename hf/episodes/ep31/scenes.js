/* Эп. 31 «Инкогнито тебя прячет?» — сцены по эталону ep12 v3 / ep26. Ночной домашний «офис», рабочий ноутбук.
   Мини-сюжет: Никита в инкогнито гуглит «как попросить повышение» — шеф пишет «Созвонимся?» → «это шторка на твоём же окне» → что пишет сам Chrome →
   Том сталкивает статуэтку с полки → иск 2020 и соглашение 2024 → «от кого прячет: от того, кто сядет после тебя — то есть от меня. И то плохо — я сижу сзади»
   (Никита медленно оборачивается — Том на полке прямо за ним) → «…Ты всё видел?» — «И „как понять, что кот тебя ненавидит“ — тоже» →
   «инкогнито внутри инкогнито» → «…Блять. Двойная шторка» → звонит шеф. Петля — снова печатает. */
frame = frame25;
const CUE = {
  incog: Wd('n01', 2), raise: Wd('n01', 6), work: Wd('n01', 8), boss: Wd('n01', 13), call: Wd('n01', 15), how: Wd('n01', 16),
  cap: Wd('t01', 5), curtain: Wd('t01', 7), window: Wd('t01', 11), hat: Wd('n02', 3), spy: Wd('n02', 6),
  read: Wd('t02', 0), google: Wd('t02', 4), see: Wd('t02', 7), sites: Wd('t02', 11), bossW: Wd('t02', 12), isp: Wd('t02', 17), small: Wd('n03', 0), youdont: Wd('t03', 1),
  notlook: Wd('n04', 4), y20: Wd('t04', 1), y24: Wd('t04', 12), billions: Wd('t04', 17), guilt: Wd('t04', 19), bil2: Wd('n05', 0), me: Wd('n05', 2),
  one: Wd('t05', 3), after: Wd('t05', 12), fromme: Wd('t05', 14), behind: Wd('t05', 22), saw: Wd('n06', 0), all: Wd('t06', 0), hates: Wd('t06', 2),
  gifts: Wd('t07', 2), personal: Wd('t07', 7), wifi: Wd('t07', 13), idea: Wd('n07', 0), inside: Wd('n07', 4),
  mat: Wd('t08', 0), double: Wd('t08', 1), delight: Wd('t08', 3), sub: Wd('t09', 0), chief: Wd('t09', 2), rings: Wd('t09', 4), loop: LN.t09.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.call, 0.35, 10], [CUE.curtain, 0.25, 6], [CUE.isp, 0.25, 6], [CUE.notlook + 0.5, 0.3, 8], [CUE.billions, 0.3, 8], [CUE.behind, 0.3, 8], [CUE.hates, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.chief, 0.4, 10]];
const EP = { title: ['ИНКОГНИТО', 'ТЕБЯ ПРЯЧЕТ?'], cens: { '…Блять.': '…БЛ*ТЬ.' },
  hot: /^(инкогнито|повышение|рабочего|шеф|созвонимся|узнал|шапка-невидимка|шторка|шляпа|шпион|гугл|сайты|работодатель|провайдер|мелким|читаешь|иск|миллиарды|записей|вину|нагуглил|после|меня|сзади|видел|ненавидит|подарков|чужих|личного|вай-фай|внутри|двойная|звонит)/i,
  hideMat: [['t08', '…Блять', CUE.mat]] };
const GRADE = { sat: 1.25, con: 1.1, bri: 1.02 };
const TOMP = { x: 610, y: SHELF - 239, s: 0.62 }, NIKX = 290, NIKS = 0.95, NY = 1041;
const TYPE = t => ({ l: [lerp(140, 180, 0.5 + 0.5 * Math.sin(t * 17)), 140, 'open'], r: [lerp(230, 260, 0.5 + 0.5 * Math.sin(t * 19 + 1)), 130, 'open'] });
const POINT = { l: [-60, 210, 'open'], r: [240, 40, 'point'] }, OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, HEAD = { l: [-120, -60, 'open'], r: [120, -60, 'open'] };
const COVER = { l: [190, 60, 'open'], r: [250, 60, 'open'] };
const ringing = t => t > CUE.chief - 0.3 && t < CUE.loop - 0.6;
const dbl = t => t > CUE.inside && t < CUE.loop - 0.6;
function tomLife(t) {
  const L = {};
  if (t < LN.t01.start || t > CUE.loop - 0.6) Object.assign(L, ET.sneaky, { lk: [0.6, 0.9] });                                                  // подглядывает в экран
  if (t >= LN.n02.start && t < LN.t02.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, ET.hunt, { lk: [1, 0.2], paw: 1, pawX: 170 + 50 * sm(pr(t, LN.n04.start, CUE.notlook + 0.4)), pawY: 170 });   // сталкивает статуэтку
  if (t >= LN.n05.start && t < LN.t05.start) Object.assign(L, ET.eyeroll);
  if (t >= LN.n07.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.6, 0.7] });
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t), fig = t > CUE.notlook - 0.1 ? pr(t, CUE.notlook - 0.1, CUE.notlook + 0.5) : 0;
  plane(0, 2.4, () => nightTown(t));
  plane(1, 1.35, () => officeWall(t));
  plane(2, 1.0, () => {
    officeMid(t, { double: dbl(t), ring: ringing(t), figFall: fig > 0 ? fig : 0 });
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };                                                                         // Том сзади — рисуется до Никиты
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.6) * 0.5, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(10,5,30,0.5)' }); }
    const n = nikO ? { arms: TYPE(t), legs: 'sit', ...nikO } : null;
    if (n) { const br = breathe(t, 2, 0.8), P = { x: NIKX + (n.dx ?? 0), y: NY, s: NIKS };
      layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(10,5,30,0.5)' }); }
    if (o.msg && t > CUE.boss) { push(600, DESK - 260, popK(t, CUE.boss, 0.3), -0.04); card(0, 0, 340, 120, 0, 31900, '#e8fff0'); txt('Шеф: Созвонимся?', 0, 6, 32, { font: 'Inter Black', col: '#1c5a3a', maxW: 290 }); pop(); }
  });
  onPlane(1.0, () => officeLight(t, { ring: ringing(t) }));
  if (o.fg !== false) plane(3, 0.6, () => officeFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 100, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 560, o.cy ?? 1020, o.z ?? 1.3, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(560, 1020, 1.3, { dof: 5, ...o });
const LAP = (o = {}) => cam25(LAPX, DESK - 140, o.z ?? 2.6, { dof: 7, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [CUE.boss - 0.3, 'msgC'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikSpy', 'whip'], [LN.t02.start - 0.05, 'incogI', 'iris'],
  [LN.n03.start - 0.05, 'nikSmall', 'whip'], [LN.t03.start - 0.05, 'tomRead', 'whip'], [LN.n04.start - 0.05, 'figW', 'whip'], [LN.t04.start - 0.05, 'suitI', 'flash'], [LN.n05.start - 0.05, 'nikBil', 'whip'],
  [LN.t05.start - 0.05, 'hidesI', 'iris'], [CUE.fromme - 0.2, 'behindW', 'whip'], [LN.n06.start - 0.05, 'nikSaw', 'whip'], [LN.t06.start - 0.05, 'tomAll', 'whip'], [LN.t07.start - 0.05, 'workI', 'iris'],
  [LN.n07.start - 0.05, 'ideaW', 'whip'], [CUE.inside - 0.1, 'lapC'], [LN.n07.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.double - 0.2, 'doubleC', 'whip'], [LN.t09.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.1 * sm(pr(t, 0.3, CUE.boss)), shake: shakeAt(t) }); scene(t, {}, { ...EMO(EN.smug, { lk: [0.9, 0.3] }), arms: TYPE(t) }); },
  msgC(t) { TWO({ cx: 480, cy: 1000, z: 1.6, Z: 0.08 * pr(t, CUE.boss, LN.n01.end), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EN.awe], [CUE.how - 0.1, EN.horror]]), arms: t > CUE.how - 0.2 ? HEAD : TYPE(t) }, { msg: true }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.smug }, null); slam('ШТОРКА', t, CUE.curtain, 31950, 300, 140, 0.03); },
  nikSpy(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...ex(t, [[0, EN.proud], [CUE.spy, EMO(EN.eureka, { lk: [0.9, 0.2] })]]), arms: POINT }); },
  incogI: ins(incogIns, { hand: 0.5 }),
  nikSmall(t) { NIK(lerp(2.0, 2.3, pr(t, LN.n03.start, LN.n03.end))); scene(t, null, { ...EN.outrage, arms: OPEN }); },
  tomRead(t) { TOM(2.3); scene(t, { ...ET.eyeroll }, null); },
  figW(t) { TWO({ cx: 600, cy: 960, z: 1.45 }); scene(t, {}, { ...EN.naive, arms: OPEN, lk: [-0.6, -0.2] }); },
  suitI: ins(suitIns, { hand: 0.5 }),
  nikBil(t) { NIK(lerp(2.0, 2.3, pr(t, LN.n05.start, LN.n05.end)), { shake: shakeAt(t) }); scene(t, null, { ...ex(t, [[0, EN.shock], [CUE.me, EMO(EN.sad, { blush: 0.4 })]]), arms: t < CUE.me ? HEAD : COVER }); },
  hidesI: ins(hidesIns, { hand: 0.5 }),
  behindW(t) { const k = sm(pr(t, CUE.behind - 0.6, CUE.behind + 0.3)); TWO({ cx: 450, cy: 960, z: lerp(1.6, 1.85, k) });       // медленно оборачивается — Том прямо за ним
    scene(t, { ...ET.smug, lk: [-0.7, 0.6] }, { ...ex(t, [[0, EN.worried], [CUE.behind, EN.dread]]), lk: [lerp(0.6, 0.9, k), lerp(0.3, -0.9, k)], tilt: -0.08 * k, arms: COVER }); },
  nikSaw(t) { NIK(2.2, { Z: 0.05 }); scene(t, null, { ...EN.dread, lk: [0.9, -0.9], tilt: -0.08, arms: COVER }); },
  tomAll(t) { TOM(2.3); scene(t, { ...ex(t, [[0, ET.deadpan], [CUE.hates, ET.smug]]) }, null);
    if (t > CUE.hates - 0.2) { push(540, 400, popK(t, CUE.hates - 0.2, 0.3), -0.02); card(0, 0, 900, 120, 0, 31955, '#fbfaf2'); txt('как понять, что кот тебя ненавидит', 20, 6, 36, { font: 'Inter Black', col: '#1c1512', maxW: 780 }); pop(); } },
  workI: ins(workIns, { hand: 0.5 }),
  ideaW(t) { TWO({ Z: 0.05 * pr(t, LN.n07.start, LN.n07.end) }); scene(t, {}, { ...EN.eureka, arms: TYPE(t) }); },
  lapC(t) { LAP({ Z: 0.06 }); scene(t, {}, { ...EN.eureka, arms: TYPE(t) }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n07.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n07.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('БЛ*ТЬ', t, CUE.mat, 31965, 300, 170, -0.04); },
  doubleC(t) { LAP({ z: 2.3 }); scene(t, {}, { ...EN.proud, arms: TYPE(t) }); slam('ДВОЙНАЯ ШТОРКА', t, CUE.double, 31968, 420, 96, 0.03); },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6;
    scene(t, back ? {} : { ...ET.smug }, back ? { ...EMO(EN.smug, { lk: [0.9, 0.3] }), arms: TYPE(t) } : { ...ex(t, [[0, EN.proud], [CUE.chief - 0.2, EN.panic]]), arms: t > CUE.chief - 0.2 ? HEAD : TYPE(t) });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 31970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО ГУГЛИТ С РАБОТЫ', 0, 0, 76, 31971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
