/* Эп. 29 «Кот всегда падает на лапы?» — сцены по эталону ep12 v3 / ep26. Комната на 9-м этаже, апрель, окно нараспашку.
   Мини-сюжет: Никита поливает цветы, Том на подоконнике тянет лапу к голубю на отливе и «кекекает» → «На лапы — да. Целыми — не всегда» →
   рефлекс переворота → 132 кота, 90 % после лечения → «Сколько?!» → с высоты травм меньше, «белка-летяга» → «чем выше — тем лучше?!» →
   ошибка выжившего → Никита идёт снимать Тома → москитка (порванная, у стены) держит комаров → «жить на двадцатом» → «…Сука. Безопаснее закрыть окно» —
   Никита закрывает окно, Том прижимается носом к стеклу: «голубь всё равно мой. Через стекло». Петля — окно снова нараспашку. */
frame = frame25;
const CUE = {
  open: Wd('n01', 1), pigeon: Wd('n01', 5), always: Wd('n01', 12), paws: Wd('n01', 15), whole: Wd('t01', 3), notalways: Wd('t01', 5),
  flips: Wd('n02', 4), video: Wd('n02', 6), reflex: Wd('t02', 2), weeks: Wd('t02', 7), head: Wd('t02', 9), down: Wd('t02', 15), notscary: Wd('n03', 4),
  y87: Wd('t03', 1), n132: Wd('t03', 11), p90: Wd('t03', 16), after: Wd('t03', 19), fract: Wd('t03', 21), howmany: Wd('n04', 0),
  strange: Wd('t04', 2), less: Wd('t04', 11), cat: Wd('t04', 12), kmh: Wd('t04', 14), relax: Wd('t04', 19), squirrel: Wd('t04', 23), higher: Wd('n05', 2), better: Wd('n05', 4),
  died: Wd('t05', 1), notbrought: Wd('t05', 5), lucky: Wd('t05', 12), off: Wd('n06', 2),
  close: Wd('t06', 1), mesh: Wd('t06', 3), mosq: Wd('t06', 5), notme: Wd('t06', 10), idea: Wd('n07', 0), floor20: Wd('n07', 5),
  mat: Wd('t07', 0), close2: Wd('t07', 2), sub: Wd('t08', 0), glass: Wd('t08', 8), loop: LN.t08.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.whole, 0.25, 6], [CUE.p90, 0.25, 6], [CUE.howmany, 0.35, 10], [CUE.squirrel, 0.25, 6], [CUE.better, 0.3, 8], [CUE.lucky, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.close2 + 0.3, 0.3, 8]];
const EP = { title: ['КОТ ВСЕГДА', 'НА ЛАПЫ?'], cens: { '…Сука.': '…С*КА.' },
  hot: /^(окно|голубем|карниз|лапы|целыми|переворачивается|рефлекс|три-четыре|недели|сто|тридцать|два|девяносто|процентов|лечения|переломы|морды|груди|сколько|меньше|ста|расслабляется|растопыривается|белка-летяга|выше|лучше|разбившихся|везли|статистику|счастливчики|сетку|москитка|комаров|двадцатом|закрыть|стекло)/i,
  hideMat: [['t07', '…Сука', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.06, bri: 1.03 };
const TOMP = { x: 730, y: SILL - 239, s: 0.62 }, NIKX = 330, NIKS = 0.95, NY = FLOOR - 483;
const WATER = { l: [-80, 200, 'open'], r: [200, 30, 'fist'] }, OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, HEAD = { l: [-120, -60, 'open'], r: [120, -60, 'open'] };
const GRAB = { l: [190, -60, 'open'], r: [260, -120, 'open'] }, UPP = { l: [-80, 200, 'open'], r: [150, -230, 'point'] }, CLOSEW = { l: [-80, 200, 'open'], r: [260, -160, 'open'] };
const winClosed = t => t > CUE.close2 && t < CUE.loop - 0.6;
function tomLife(t) {
  const L = {}, chatter = { jaw: 0.15 + 0.15 * Math.abs(Math.sin(t * 26)), jawR: 0.2 };
  if (t < LN.t01.start || (t >= LN.n02.start && t < LN.t02.start) || t > CUE.loop - 0.6) Object.assign(L, ET.hunt, chatter, { lk: [1, 0.4], paw: Math.sin(t * 1.9) > 0.3 ? 1 : 0, pawX: 210, pawY: 150 });   // охота на голубя
  if (t >= LN.n03.start && t < LN.t03.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, ET.eyeroll);
  if (t >= LN.n05.start && t < LN.t05.start) Object.assign(L, ET.eyeroll);
  if (t >= LN.n06.start && t < LN.t06.start) Object.assign(L, ET.disgust, { ears: 0.8 });                                   // уши назад: его снимают
  if (t >= LN.n07.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.3] });
  if (t >= CUE.glass - 0.6 && t < CUE.loop - 0.6) Object.assign(L, ET.hunt, chatter, { lk: [1, 0.3], squash: 0.95 });               // нос к стеклу
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t), closed = winClosed(t);
  plane(0, 2.4, () => springCity(t));
  plane(1, 1.35, () => roomWall(t, { closed, flap: t > CUE.paws - 0.2 && t < CUE.paws + 0.5, pigeonX: 990 }));
  plane(2, 1.0, () => {
    roomMid(t);
    const n = nikO ? { arms: WATER, legs: 'stand', ...nikO } : null;
    if (n) { const br = breathe(t, 2, 0.8), P = { x: NIKX + (n.dx ?? 0), y: NY, s: NIKS };
      layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n });
        if (n.can !== false) { const [hx, hy] = nikHand(P, n.arms.r); wateringCan(hx + 20, hy - 10, 0.8, n.canR ?? 0, n.pour ?? 0); } }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(40,30,10,0.35)' }); }
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * (life.jaw ? 4 : 1.6)) * 0.6, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: life.squash ?? tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(40,30,10,0.35)' }); }
  });
  onPlane(1.0, () => roomLight(t));
  if (o.fg !== false) plane(3, 0.6, () => curtainFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 30 + (o.dx ?? 0), NY + 130, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 600, 1130, o.z ?? 1.25, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(600, 1200, 1.32, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikVid', 'whip'], [LN.t02.start - 0.05, 'tomFlip', 'whip'], [CUE.reflex - 0.3, 'reflexI', 'iris'],
  [LN.n03.start - 0.05, 'nikOk', 'whip'], [LN.t03.start - 0.05, 'clinicI', 'flash'], [LN.n04.start - 0.05, 'nikHow', 'whip'], [LN.t04.start - 0.05, 'tomStrange', 'whip'], [CUE.cat - 0.3, 'speedI', 'iris'],
  [LN.n05.start - 0.05, 'nikHigh', 'whip'], [LN.t05.start - 0.05, 'tomGrave', 'whip'], [CUE.notbrought - 0.9, 'biasI', 'iris'], [LN.n06.start - 0.05, 'grabW', 'whip'], [LN.t06.start - 0.05, 'netI', 'iris'],
  [LN.n07.start - 0.05, 'ideaW', 'whip'], [LN.n07.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.mat + 0.75, 'closeW', 'whip'], [LN.t08.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.1 * sm(pr(t, 0.3, CUE.paws)), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.naive, { lk: [0.8, -0.2] })], [CUE.always, EN.dismiss]]), arms: WATER, pour: t < CUE.pigeon ? 1 : 0, canR: t < CUE.pigeon ? 0.4 : 0 }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan }, null); slam('ЦЕЛЫМИ — НЕ ВСЕГДА', t, CUE.whole, 29950, 420, 84, 0.03); },
  nikVid(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...ex(t, [[0, EN.proud], [CUE.video, EMO(EN.smug, { lk: [0.6, -0.3] })]]), arms: WATER }); },
  tomFlip(t) { TOM(2.3); scene(t, { ...ET.smug }, null); },
  reflexI: ins(reflexIns, { hand: 0.5 }),
  nikOk(t) { NIK(2.0); scene(t, null, { ...EN.naive, arms: OPEN, can: false }); },
  clinicI: ins(clinicIns, { hand: 0.5 }),
  nikHow(t) { NIK(lerp(2.1, 2.4, pr(t, LN.n04.start, LN.n04.end)), { shake: shakeAt(t) }); scene(t, null, { ...EN.shock, arms: HEAD, can: false }); slam('СКОЛЬКО?!', t, CUE.howmany, 29955, 420, 140, -0.03); },
  tomStrange(t) { TOM(lerp(2.2, 2.45, pr(t, LN.t04.start, CUE.cat))); scene(t, { ...ET.sneaky }, null); },
  speedI: ins(speedIns, { hand: 0.5 }),
  nikHigh(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...EN.eureka, arms: UPP, can: false }); },
  tomGrave(t) { TOM(2.35); scene(t, { ...ET.grave }, null); },
  biasI: ins(biasIns, { hand: 0.5 }),
  grabW(t) { const k = sm(pr(t, LN.n06.start, LN.n06.end)); TWO({ cx: 640, Z: 0.05 }); scene(t, {}, { ...EN.worried, dx: 220 * k, arms: GRAB, can: false }); },
  netI: ins(netIns, { hand: 0.5 }),
  ideaW(t) { TWO({ cx: 600, Z: 0.05 * pr(t, LN.n07.start, LN.n07.end) }); scene(t, {}, { ...EN.eureka, dx: 120, arms: UPP, can: false }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n07.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n07.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('С*КА', t, CUE.mat, 29965, 380, 170, -0.04); },
  closeW(t) { TWO({ cx: 680, z: 1.3, shake: shakeAt(t) }); scene(t, { ...ET.deadpan }, { ...EN.sad, dx: 220, arms: CLOSEW, can: false });
    if (t > CUE.close2) { push(540, 400, popK(t, CUE.close2, 0.3), 0.03); ransom('ЗАКРЫТЬ ОКНО', 0, 0, 100, 29968, { reveal: 1, pop: true }); pop(); } },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6;
    scene(t, back ? {} : { ...ET.smug }, back ? { ...EN.naive, arms: WATER, pour: 1, canR: 0.4 } : { ...EN.worried, dx: 160, arms: OPEN, can: false });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 29970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('ЧЕЙ КОТ НА ОКНЕ', 0, 0, 84, 29971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
