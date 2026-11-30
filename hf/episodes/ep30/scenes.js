/* Эп. 30 «Кнопка на светофоре — пустышка?» — сцены по эталону ep12 v3 / ep26. Зимний перекрёсток, сумерки, снег.
   Мини-сюжет: Никита в двадцатый раз жмёт кнопку, изо рта пар; Том на электрошкафу ловит снежинки → «есть кнопки, чтобы ты жал» → Нью-Йорк Таймс 2004 →
   «снять одну — сотни долларов» → лифт и закон 1990 → термостаты-пустышки (51 из 70) → «Охренеть. Меня всю жизнь успокаивали кнопками» →
   иллюзия контроля, жди зелёного → «надо жать сильнее!» (лупит кнопку) → «…Ёбать» → «вот эта кнопка точно работает» — и тут загорается зелёный, когда Никита перестал жать.
   Петля — снова красный и кнопка. */
frame = frame25;
const CUE = {
  press: Wd('n01', 0), twenty: Wd('n01', 4), red: Wd('n01', 7), guy: Wd('n01', 9), notcon: Wd('n01', 14), lies: Wd('n01', 15), exist: Wd('t01', 4), press2: Wd('t01', 10),
  sense: Wd('n02', 1), nyt: Wd('t02', 0), y04: Wd('t02', 3), k3000: Wd('t02', 8), k2500: Wd('t02', 16), comp: Wd('t02', 22), why: Wd('n03', 1),
  remove: Wd('t03', 0), hundreds: Wd('t03', 2), toy: Wd('t03', 7), lift: Wd('n04', 3), y90: Wd('t04', 1), law: Wd('t04', 4), chair: Wd('t04', 11), slow: Wd('t04', 18),
  thermo: Wd('n05', 1), twist: Wd('n05', 8), mag: Wd('t05', 0), n70: Wd('t05', 5), n51: Wd('t05', 6), dummies: Wd('t05', 11), calm: Wd('t05', 16),
  wow: Wd('n06', 0), buttons: Wd('n06', 5), illusion: Wd('t06', 2), some: Wd('t06', 5), night: Wd('t06', 8), wait: Wd('t06', 11), green: Wd('t06', 14),
  idea: Wd('n07', 0), harder: Wd('n07', 4), mat: Wd('t07', 0), sub: Wd('t08', 0), works: Wd('t08', 5), loop: LN.t08.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.lies, 0.25, 6], [CUE.press2, 0.25, 6], [CUE.k2500, 0.3, 8], [CUE.hundreds, 0.25, 6], [CUE.slow, 0.25, 6], [CUE.n51, 0.3, 8], [CUE.wow, 0.35, 10], [CUE.harder, 0.6, 12], [CUE.mat, 0.5, 16], [CUE.works, 0.3, 8]];
const EP = { title: ['КНОПКА НА', 'СВЕТОФОРЕ?'], cens: { '…Ёбать.': '…ЁБ*ТЬ.' },
  hot: /^(кнопку|двадцатый|красный|подключена|врёт|жал|нью-йорк|таймс|тысяч|кнопок|работали|компьютере|сняли|сотни|долларов|игрушку|лифте-то|закрыть|закон|дверь|коляске|ускоряет|термостат|кручу|семидесяти|пятьдесят|один|пустышки|успокаивался|охренеть|кнопками|иллюзия|контроля|ночью|зелёного|сильнее|кнопка|работает)/i,
  hideMat: [['t07', '…Ёбать', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.08, bri: 1.03 };
const TOMP = { x: 880, y: CAB - 239, s: 0.62 }, NIKX = 320, NIKS = 0.95, NY = WALK - 483;
const PRESS = (t, f = 6) => ({ l: [-90, 190, 'fist'], r: [lerp(205, 255, 0.5 + 0.5 * Math.sin(t * f)), -20, 'point'] }), REST = { l: [-90, 190, 'fist'], r: [110, 190, 'fist'] };
const OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] }, HEAD = { l: [-120, -60, 'open'], r: [120, -60, 'open'] }, WARM = { l: [-20, 20, 'fist'], r: [30, 20, 'fist'] };
const isGreen = t => t > CUE.works - 0.2 && t < CUE.loop - 0.6;
const pressedAt = (t, f) => Math.sin(t * f) > 0.6;
function tomLife(t) {
  const L = {};
  if (t < LN.t01.start || t > CUE.loop - 0.6) Object.assign(L, ET.hunt, { lk: [0.2, -1], paw: Math.sin(t * 2.1) > 0.2 ? 1 : 0, pawX: 120, pawY: -140 });          // ловит снежинки
  if (t >= LN.n02.start && t < LN.t02.start) Object.assign(L, { lid: 0.7, fur: 0.6, tilt: Math.sin(t * 30) * 0.08, ears: 0.5 });                                // отряхивает снег
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });
  if (t >= LN.n05.start && t < LN.t05.start) Object.assign(L, ET.eyeroll);
  if (t >= LN.n06.start && t < LN.t06.start) Object.assign(L, ET.yawn);
  if (t >= LN.n07.start && t < CUE.mat - 0.3) Object.assign(L, ET.stare, { lk: [-0.9, 0.3] });
  return L;
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t), green = isGreen(t);
  plane(0, 2.4, () => duskCity(t));
  plane(1, 1.35, () => streetMid(t));
  plane(2, 1.0, () => {
    walkMid(t, { green, pressed: o.pressed, lit: !green });
    const n = nikO ? { arms: REST, legs: 'stand', ...nikO } : null;
    if (n) { const br = breathe(t, 2, 0.8), P = { x: NIKX + (n.dx ?? 0), y: NY, s: NIKS };
      layer(() => { const tk = talk('nikita', t); nikita({ ...P, t, m: tk.m, bob: tk.bob + br.bob, tilt: (n.tilt ?? 0) + br.tilt, ...n }); breathP(P.x + 50, P.y - 40, t, tk.m.open > 0 ? 1 : 0.5); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(10,8,30,0.45)' }); }
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.6) * 0.5, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 });
        if (tk.m.open > 0) breathP(TOMP.x - 40, TOMP.y + 40, t, 0.6); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(10,8,30,0.45)' }); }
  });
  onPlane(1.0, () => streetLight(t, { green }));
  if (o.fg !== false) plane(3, 0.6, () => walkFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 60, NY + 130, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 600, 1170, o.z ?? 1.28, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(600, 1200, 1.22, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikSense', 'whip'], [LN.t02.start - 0.05, 'nytI', 'iris'], [LN.n03.start - 0.05, 'nikWhy', 'whip'],
  [LN.t03.start - 0.05, 'tomToy', 'whip'], [LN.n04.start - 0.05, 'liftW', 'whip'], [LN.t04.start - 0.05, 'liftI', 'iris'], [LN.n05.start - 0.05, 'nikThermo', 'whip'], [LN.t05.start - 0.05, 'thermoI', 'flash'],
  [LN.n06.start - 0.05, 'nikWow', 'whip'], [LN.t06.start - 0.05, 'controlI', 'iris'], [LN.n07.start - 0.05, 'mashW', 'whip'], [LN.n07.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [LN.t08.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.1 * sm(pr(t, 0.3, CUE.lies)), shake: shakeAt(t) }); scene(t, {}, { ...ex(t, [[0, EMO(EN.doubt, { lk: [0.9, -0.2] })], [CUE.red, EN.outrage], [CUE.guy, EMO(EN.confused, { lk: [-0.9, 0] })]]), arms: t < CUE.guy ? PRESS(t, 7) : REST }, { pressed: t < CUE.guy && pressedAt(t, 7) }); },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan }, null); slam('ЧТОБЫ ТЫ ЖАЛ', t, CUE.press2 - 0.35, 30950, 420, 110, 0.03); },
  nikSense(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...EN.outrage, arms: OPEN }); },
  nytI: ins(nytIns, { hand: 0.5 }),
  nikWhy(t) { NIK(2.1); scene(t, null, { ...EN.outrage, arms: HEAD }); },
  tomToy(t) { TOM(2.3); scene(t, { ...ex(t, [[0, ET.smug], [CUE.toy, ET.sneaky]]) }, null); slam('СОТНИ $', t, CUE.hundreds, 30955, 420, 130, -0.03); },
  liftW(t) { TWO(); scene(t, { ...ET.eyeroll }, { ...EN.proud, arms: WARM }); },
  liftI: ins(liftIns, { hand: 0.5 }),
  nikThermo(t) { NIK(lerp(2.0, 2.3, pr(t, LN.n05.start, LN.n05.end)), { shake: shakeAt(t) }); scene(t, null, { ...ex(t, [[0, EN.horror], [CUE.twist, EN.panic]]), arms: t < CUE.twist ? HEAD : { l: [-90, 190, 'fist'], r: [160, 40 + 30 * Math.sin(t * 12), 'fist'] } }); },
  thermoI: ins(thermoIns, { hand: 0.5 }),
  nikWow(t) { NIK(lerp(2.1, 2.5, pr(t, LN.n06.start, LN.n06.end)), { shake: shakeAt(t) }); scene(t, null, { ...EN.dread, arms: REST }); slam('ОХРЕНЕТЬ', t, CUE.wow, 30960, 410, 130, -0.04); },
  controlI: ins(controlIns, { hand: 0.5 }),
  mashW(t) { const f = t > CUE.harder - 0.2 ? 22 : 7; TWO({ cx: 560, Z: 0.05 * pr(t, LN.n07.start, LN.n07.end), shake: shakeAt(t) });
    scene(t, {}, { ...ex(t, [[0, EN.eureka], [CUE.harder - 0.2, EMO(EN.outrage, { brow: -0.2, mshape: 'grin', grin: 0.5 })]]), arms: PRESS(t, f) }, { pressed: pressedAt(t, f) }); if (t > CUE.harder) slam('СИЛЬНЕЕ!', t, CUE.harder, 30962, 420, 120, 0.03); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n07.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n07.end, CUE.mat) }); scene(t, { ...ET.stare }, null); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, q: take(t, CUE.mat, 0.08) }, null); slam('ЁБ*ТЬ', t, CUE.mat, 30965, 380, 170, -0.04); },
  final(t) { WIDE({ shake: shakeAt(t) }); const back = t > CUE.loop - 0.6;
    scene(t, back ? {} : { ...ET.smug }, back ? { ...EN.doubt, arms: PRESS(t, 7) } : { ...ex(t, [[0, EN.sad], [CUE.works - 0.1, EMO(EN.shock, { lk: [0.9, -0.6] })]]), arms: REST }, { pressed: back && pressedAt(t, 7) });
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 30970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО ЖМЁТ КНОПКИ', 0, 0, 84, 30971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
