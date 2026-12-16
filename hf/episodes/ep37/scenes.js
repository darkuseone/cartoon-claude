/* Эп. 37 «Бутерброд всегда маслом вниз?» — сцены по эталону ep29. Общага, зимнее утро.
   Мини-сюжет: третий бутерброд за утро падает маслом вниз → «закон физики» (Том слизывает масло с лапы) → «как монетка, 50/50» (Никита крутит монетку) →
   Том демонстративно сталкивает бутерброд со стола лапой — полоборота, маслом вниз → «масло перевешивает» → Мэтьюз, Шнобелевка, 62 % →
   «стол 3 м или тарелку от края» → «привяжу бутерброд тебе на спину — вечный двигатель» (скотч и бутерброд к Тому) → «…Пиздец, изобретатель» →
   фейспалм «на лапы падаю не всегда» → «мажь потоньше — мне с пола неудобно». Петля — снова бутерброд маслом вниз. */
frame = frame25;
const CUE = {
  third: Wd('n01', 0), drop: Wd('n01', 5), nu: Wd('n01', 8), podl: Wd('n01', 12), phys: Wd('t01', 2), tasty: Wd('t01', 6),
  coin: Wd('n02', 5), fifty: Wd('n02', 6), slide: Wd('t02', 4), spin: Wd('t02', 9), floor: Wd('t02', 10), half: Wd('t02', 15),
  heavy: Wd('n03', 6), height: Wd('t03', 6), phys2: Wd('t03', 8), ig: Wd('t03', 13), kids: Wd('t03', 16), p62: Wd('t03', 19),
  up: Wd('n04', 3), three: Wd('t04', 4), plate: Wd('t04', 7), idea: Wd('n05', 0), tie: Wd('n05', 8), spinT: Wd('n05', 17), engine: Wd('n05', 18),
  mat: Wd('t05', 0), paws: Wd('t05', 2), nocheck: Wd('t05', 9), sub: Wd('t06', 0), thin: Wd('t06', 3), floor2: Wd('t06', 7), loop: LN.t06.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[0.35, 0.3, 10], [CUE.podl, 0.25, 6], [CUE.phys, 0.25, 6], [CUE.slide + 0.55, 0.3, 8], [CUE.half, 0.25, 6], [CUE.p62, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.nocheck, 0.25, 6]];
const EP = { title: ['БУТЕРБРОД', 'МАСЛОМ ВНИЗ?'], cens: { '…Пиздец, изобретатель.': '…П*ЗДЕЦ, ИЗОБРЕТАТЕЛЬ.' },
  hot: /^(третий|бутерброд|маслом|вниз|подлости|физики|вкусное|монетка|пятьдесят|соскальзывает|края|вращаться|половину|оборота|масло|перевешивает|высота|стола|мэтьюз|шнобелевскую|тысяча|шестьдесят|процента|вверх|метра|три|тарелку|спину|вечный|двигатель|изобретатель|лапы|потоньше|пола)/i,
  hideMat: [['t05', '…Пиздец,', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.07, bri: 1.03 };
const TOMP = { x: 800, y: DESK - 239, s: 0.62 }, NIKX = 360, NIKS = 0.95, NY = 1041;
const REST = { l: [-60, 200, 'open'], r: [110, 190, 'fist'] }, OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, HEAD = { l: [-120, -60, 'open'], r: [120, -60, 'open'] };
const COIN = { l: [-60, 200, 'open'], r: [140, 30, 'fist'] }, POINTB = { l: [-60, 200, 'open'], r: [195, 90, 'point'] };
const TIE = { l: [120, 150, 'fist'], r: [200, 40, 'fist'] }, EAT = { l: [-60, 200, 'open'], r: [150, 150, 'fist'] };
const FALL0 = t => fallToast(t, -0.15, 560, DESK - 14, 1, 0.5);                       // хук: третий бутерброд за утро
const FALL1 = t => fallToast(t, CUE.slide + 0.1, 1010, DESK - 14, 1, 0.5, 30);           // Том сталкивает лапой
const FALL2 = t => fallToast(t, CUE.loop - 0.15, 560, DESK - 14, 1, 0.5);             // петля
function tomLife(t) {
  const L = {};
  if (t < LN.t01.start) Object.assign(L, { lid: 0.5, lk: [-0.5, 0.9], smirk: 0.3 });                                                // смотрит на бутерброд на полу
  if (t >= LN.n02.start && t < LN.t02.start) Object.assign(L, ET.hunt, { lk: [-1, -0.2] });                                          // глаз на монетку
  if (t >= LN.n03.start && t < LN.t03.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });   // слизывает масло с лапы
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, ET.yawn);
  if (t >= LN.n05.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.2] });
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t);
  plane(0, 2.4, () => dormSky(t));
  plane(1, 1.35, () => dormWall(t));
  plane(2, 1.15, () => bunkBed(t));
  plane(3, 1.0, () => {
    dormRoom(t); chairBack(NIKX);
    const n = nikO ? { arms: REST, legs: 'sit', ...nikO } : null, P = { x: NIKX + (n?.dx ?? 0), y: NY, s: NIKS };
    if (n) { const br = breathe(t, 2, 0.8); layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(60,30,40,0.35)' }); }
    chairSeat(NIKX); deskFront(); deskItems(t, { edgeToast: o.edgeToast });
    [[880, 0.08], [440, 0.03]].forEach(([x, r]) => { push(x, FLOOR - 14, 0.9, r); toastSide(0, 0, 1, Math.PI, { splat: 1 }); pop(); });   // два прошлых
    if (t < CUE.loop - 0.2) drawFall(FALL0(t)); drawFall(FALL1(t)); drawFall(FALL2(t));
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.4) * 0.5, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(60,30,40,0.35)' }); }
    if (n) { const [hx, hy] = nikHand(P, n.arms.r); if (n.item === 'toast') toastFlat(hx, hy - 30, 0.7); if (n.item === 'coin') coinP(hx, hy - 70 - Math.abs(Math.sin(t * 4)) * 60, 1, t);
      if (n.tape) { const [lx, ly] = nikHand(P, n.arms.l); tapeRoll(lx, ly - 10, 0.8); } }
  });
  onPlane(1.0, () => dormLight(t));
  if (o.fg !== false) plane(4, 0.6, () => deskFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 120, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 620, 1120, o.z ?? 1.36, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(600, 1100, 1.25, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikCoin', 'whip'], [LN.t02.start - 0.05, 'pushW', 'whip'], [CUE.floor - 0.05, 'halfI', 'iris'],
  [LN.n03.start - 0.05, 'nikButter', 'whip'], [LN.t03.start - 0.05, 'tomLect', 'whip'], [CUE.phys2 - 0.05, 'matI', 'flash'], [LN.n04.start - 0.05, 'nikUp', 'whip'], [LN.t04.start - 0.05, 'tallI', 'iris'],
  [LN.n05.start - 0.05, 'ideaW', 'whip'], [LN.n05.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.paws - 0.2, 'palm', 'whip'], [LN.t06.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.08 * sm(pr(t, 0.4, LN.n01.end)), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.shock, { lk: [0.6, 0.9] })], [0.9, EMO(EN.sad, { lk: [0.6, 0.8] })], [CUE.nu - 0.1, EN.outrage]]), arms: t > CUE.nu - 0.1 ? OPEN : REST }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ex(t, [[0, ET.deadpan], [CUE.tasty - 0.5, EMO(ET.bliss, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4 })]]) }, null); slam('ЗАКОН ФИЗИКИ', t, CUE.phys, 37950, 420, 120, 0.03); },
  nikCoin(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...ex(t, [[0, EN.outrage], [CUE.coin - 0.2, EMO(EN.proud, { lk: [0.5, -0.8] })]]), arms: t > CUE.coin - 0.3 ? COIN : OPEN, item: t > CUE.coin - 0.3 ? 'coin' : null });
    if (t > CUE.fifty) { push(540, 420, popK(t, CUE.fifty, 0.3), -0.03); ransom('50 / 50', 0, 0, 130, 37951, { reveal: 1 }); pop(); } },
  pushW(t) { const dn = sm(pr(t, CUE.slide + 0.05, CUE.slide + 0.6)); cam25(lerp(860, 900, dn), lerp(1130, 1420, dn), lerp(1.7, 1.45, dn), { dof: 6, shake: shakeAt(t) });   // камера провожает бутерброд вниз
    const k = sm(pr(t, CUE.slide - 0.9, CUE.slide - 0.3)), push2 = sm(pr(t, CUE.slide - 0.3, CUE.slide + 0.1)), onDesk = t < CUE.slide + 0.1;      // лапа тянется и сталкивает
    scene(t, { ...ET.sneaky, lk: [0.9, 0.6], paw: Math.max(k, 0.01) * (onDesk ? 1 : sm(1 - pr(t, CUE.slide + 0.2, CUE.slide + 0.7))), pawX: lerp(190, 250, push2), pawY: 330 },
      { ...EMO(EN.dread, { lk: [1, 0.6] }), arms: REST }, { edgeToast: onDesk ? [lerp(950, 1010, push2), 0] : null, fg: false }); },
  halfI: ins(halfIns, { hand: 0.5 }),
  nikButter(t) { NIK(2.0); scene(t, null, { ...EN.doubt, arms: POINTB }); },
  tomLect(t) { TOM(2.2, { Z: 0.04 }); scene(t, { ...ET.lecture }, null); slam('ВЫСОТА СТОЛА', t, CUE.height, 37955, 420, 110, -0.03); },
  matI: ins(matthewsIns, { hand: 0.5 }),
  nikUp(t) { NIK(2.05); scene(t, null, { ...EN.awe, arms: OPEN }); },
  tallI: ins(tallIns, { hand: 0.5 }),
  ideaW(t) { TWO({ Z: 0.06 * pr(t, LN.n05.start, LN.n05.end) }); const go = sm(pr(t, CUE.tie - 0.5, CUE.tie + 0.4));
    scene(t, {}, { ...EN.eureka, arms: go > 0.5 ? TIE : EAT, item: 'toast', tape: go > 0.5, dx: 90 * go, lean: 0.12 * go });
    if (t > CUE.engine) { push(540, 420, popK(t, CUE.engine, 0.3), 0.03); ransom('ВЕЧНЫЙ ДВИГАТЕЛЬ', 0, 0, 96, 37960, { reveal: 1 }); pop(); } },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n05.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n05.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('П*ЗДЕЦ', t, CUE.mat, 37965, 380, 170, -0.04); },
  palm(t) { cam25(TOMP.x - 30, TOMP.y + 140, 2.3, { dof: 7, Z: 0.06 }); scene(t, { ...ET.facepalm }, null); slam('ПРОВЕРЯТЬ НЕ ДАМ', t, CUE.nocheck, 37968, 420, 100, 0.03); },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6;
    scene(t, back ? {} : { ...ET.smug, lk: [-0.4, 0.9] }, back ? { ...EMO(EN.shock, { lk: [0.6, 0.9] }), arms: REST } : { ...ex(t, [[0, EN.sad], [CUE.thin, EMO(EN.confused, { lk: [0.8, 0.2] })]]), arms: EAT, item: t < CUE.loop - 0.35 ? 'toast' : null });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 37970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('У КОГО ВСЁ МАСЛОМ ВНИЗ', 0, 0, 68, 37971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
