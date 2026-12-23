/* Эп. 45 «Телефон на зарядке всю ночь?» — хостел, 3:12.
   Мини-сюжет: третий будильник, Никита выдёргивает зарядку — «взорвётся!»; Том в ночном колпаке спит на тумбе рядом: «он сам остановился» → 100 %, ток отключён → батарея стареет, айфон ждёт на 80 % →
   «а у тебя их три. Он в панике» — у телефона паника → «я его под подушку!» → жара 35°, пожарные → на столе, без чехла → «подержу за окном!» → телефон летит с 12-го этажа →
   «…Пиздец. Зато не перегреется» → «твой будильник — я»: Том орёт в ухо. Петля: снова подъём в 3:12. */
frame = frame25;
const CUE = { third: Wd('n01', 0), pull: Wd('n01', 4), boom: Wd('n01', 9), self: Wd('t01', 5), stopd: Wd('t01', 6), two: Wd('t01', 7), swell: Wd('n02', 6), took: Wd('t02', 4), pct: Wd('t02', 6), offc: Wd('t02', 9), smart: Wd('t02', 12), all: Wd('n03', 1), may: Wd('n03', 3),
  oldb: Wd('t03', 2), hours: Wd('t03', 4), iphone: Wd('t03', 9), eighty: Wd('t03', 13), waits: Wd('t03', 15), rise: Wd('t03', 17), yours: Wd('t03', 18), threeb: Wd('t03', 22), panic: Wd('t03', 25), pillow: Wd('n04', 5), steal: Wd('n04', 9), danger: Wd('t04', 2), most: Wd('t04', 3), heat: Wd('t04', 7), apple: Wd('t04', 8), deg: Wd('t04', 15), fire: Wd('t04', 18), nocharge: Wd('t04', 19),
  table: Wd('t05', 1), bed: Wd('t05', 4), cover: Wd('t05', 5), off: Wd('t05', 7), cold: Wd('n06', 2), hold: Wd('n06', 3), outw: Wd('n06', 6), mat: Wd('t06', 0), nohot: Wd('t06', 1), sub: Wd('t07', 0), clock: Wd('t07', 4), me: Wd('t07', 5), loop: LN.t07.end + 0.3 };
for (const k in LN) CUE['L' + k] = LN[k].start;
const DROP = LN.n06.end + 0.12, UNPLUG = CUE.pull + 0.25;
const SHAKES = [[CUE.boom, 0.35, 8], [CUE.offc, 0.25, 6], [CUE.oldb, 0.25, 6], [CUE.panic, 0.4, 8], [CUE.danger, 0.3, 8], [CUE.apple, 0.25, 6], [CUE.nocharge, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.me, 0.6, 14]];
const EP = { title: ['ТЕЛЕФОН', 'НА НОЧЬ?'], cens: { '…Пиздец.': '…П***ЕЦ.' }, hot: /^(третий|будильник|будильника|взорвётся|умнее|остановился|вздуется|сто|процентов|отключила|стареет|восьмидесяти|панике|подушку|опасно|жары|тридцати|пяти|пожарные|столе|чехол|холод|окном|перегреется)/i, hideMat: [['t06', '…Пиздец.', CUE.mat]] };
const GRADE = { sat: 1.28, con: 1.08, bri: 1.1 };
const phKind = t => t < UNPLUG ? 'alarm' : t < LN.t02.start ? 'full' : t > CUE.yours && t < LN.n04.start ? 'panic' : t > LN.t07.start ? 'alarm' : 'full';
const phOn = t => t < CUE.pillow - 0.9;                                 // телефон стоит на тумбе, пока Никита не забрал его
Object.assign(ST, { TOMP: { x: 842, y: TUM - 254, s: 0.62, flip: true, turn: 0.3, tailFlip: 1 }, TOP: TUM - 12, NIKX: 268, NY: 1152, sky: hostelCity, wall: hostelWall, fg: hostelFg, light: hostelLight,
  mid(t, o) { hostelFloor(t); bunkBack(t); },
  between(t, o) { nightStand(t, { plug: t > UNPLUG ? 0 : 1, cable: phOn(t) }); if (phOn(t)) { const r = t < UNPLUG ? 0.09 * Math.sin(t * 50) : phKind(t) === 'panic' ? 0.05 * Math.sin(t * 40) : 0; phoneAt(PHX, PHY, 0.36, r - 0.06, phKind(t), t); rectP(PHX - 34, TUM - 16, 68, 12, '#5a6070', { seed: 45700, lw: 2 }); } },
  pose(t) {
    if (t < LN.t02.start - 0.05) return { side: 1, x: 850, flip: true, lie: 1, tailUp: 0, hat: nightcap, lk: [0.7, 0.2], ...(t < LN.t01.start - 0.1 ? { ...ET.yawn, jaw: 0, lid: 1 } : ET.deadpan) };
    if (t >= LN.n03.start - 0.1 && t < LN.t03.start) return { side: 1, x: 850, flip: true, lie: 1, tailUp: 0, hat: nightcap, ...ET.yawn };
    if (t >= LN.n04.start - 0.1 && t < LN.t04.start - 0.05) { const x = lerp(980, 800, pr(t, LN.n04.start - 0.1, LN.t04.start - 0.2)); return { side: 1, x, flip: true, walk: 1, ph: (980 - x) / tomTravel(), hat: nightcap, ...ET.stare, lk: [0.7, 0.3] }; }
    if (t >= LN.t07.start - 0.08) { const S = CUE.clock + 0.1, k = pr(t, LN.t07.start, S), x = lerp(900, 655, k); return { side: 1, x, flip: true, walk: k < 1 ? 1 : 0, ph: (900 - x) / tomTravel(), hat: nightcap, headX: 178 + 34 * sm(pr(t, CUE.me - 0.3, CUE.me)), ...(t > CUE.me - 0.12 ? { ...ET.yawn, lid: 0.35, ears: 0.7, jaw: 1 } : ET.sneaky), lk: [0.6, 0] }; }
    return {}; },
  life(t) { const L = { hat: nightcap };
    if (t >= LN.t02.start - 0.1 && t < CUE.took) { const k = sm(pr(t, LN.t02.start, LN.t02.start + 0.35)); return { ...L, paw: k, pawX: 262, pawY: 236 + 10 * Math.max(0, Math.sin(t * 14)), lk: [0.7, 0.6] }; }           // тычет лапой в экран
    if (t >= CUE.yours - 0.1 && t < LN.n04.start) { const k = sm(pr(t, CUE.yours, CUE.yours + 0.3)); return { ...L, paw: k, pawX: 262, pawY: 170, lk: [0.6, 0.4] }; }
    return L; } });
const MASK = { hat: sleepMask }, SIT = { legs: 'sit', ...MASK }, scene = (t, a, b, o = {}) => stScene(t, a, b, { alarm: phKind(t) === 'alarm' && phOn(t) && t < UNPLUG, ...o });
const WINX = 425, STAND = { side: 1, dx: WINX - 268, dy: 65, hat: sleepMask };
const TOM = (z, o = {}) => cam25(ST.TOMP.x - 5, ST.TOMP.y + 110, z, { dof: 6, ...o });
const TLIE = (z, o = {}) => cam25(800, TUM - 150, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(ST.NIKX + 45, ST.NY + 130, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 560, o.cy ?? 1215, o.z ?? 1.16, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(552, 1190, 1.05, { dof: 5, ...o });
const PH = { l: [-110, 210, 'fist'], r: [150, 40, 'fist'] }, inR = (kind, s = 0.4, rot = 0.08) => (x, y) => phoneAt(x + 8, y - 52, s, rot, kind, TT25);

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikB', 'whip'], [LN.t02.start - 0.05, 'pokeT', 'whip'], [CUE.took - 0.1, 'fullI', 'iris'], [LN.n03.start - 0.05, 'mayW', 'whip'], [LN.t03.start - 0.05, 'ageI', 'flash'], [CUE.iphone - 0.45, 'planI', 'whip'], [CUE.yours - 0.05, 'panicT', 'whip'],
  [LN.n04.start - 0.05, 'pillowN', 'whip'], [LN.t04.start - 0.05, 'dangerT', 'whip'], [CUE.most - 0.05, 'heatI', 'flash'], [CUE.fire - 0.15, 'fireI', 'whip'], [LN.n05.start - 0.05, 'askN', 'whip'], [LN.t05.start - 0.05, 'deskI', 'iris'], [LN.n06.start - 0.05, 'ideaN', 'whip'], [CUE.hold - 0.08, 'windowW', 'whip'], [DROP, 'fallI'], [CUE.mat - 0.15, 'mat', 'whip'], [CUE.nohot - 0.05, 'deadW', 'whip'], [LN.t07.start - 0.08, 'final']];
const SH = {
  cold(t) { WIDE({ Z: 0.05 * sm(pr(t, 0.4, LN.n01.end)), shake: shakeAt(t) }); const reach = sm(pr(t, CUE.pull - 0.5, CUE.pull - 0.05)), y = lerp(180, 135, reach), back = sm(pr(t, UNPLUG, UNPLUG + 0.3)); const r = [lerp(lerp(130, 268, reach), 178, back), lerp(y, 40, back), 'fist'];
    scene(t, {}, { ...SIT, ...ex(t, [[0, EMO(EN.panic, { lk: [0.6, 0.3] })], [CUE.pull, EMO(EN.outrage, { lk: [0.7, 0.3] })], [CUE.boom - 0.2, EMO(EN.horror, { lk: [0.7, 0.2] })]]), arms: { l: [-120, 215, 'fist'], r }, r: t > UNPLUG ? (x, yy) => { stroke(spline([[x, yy + 10], [x + 60, yy + 100], [x + 100, yy + 170]], false, 6), '#ffffff', 7); plugP(x + 2, yy - 24, 0.8, 0.1); } : undefined }); },
  tomA(t) { TLIE(lerp(1.75, 1.88, pr(t, LN.t01.start, LN.t01.end))); scene(t, {}, null, { fg: false }); slam('СТОП', t, CUE.stopd - 0.05, 45950, 400, 160, 0.03); },
  nikB(t) { NIK(1.75, { Z: 0.05 * pr(t, LN.n02.start, LN.n02.end) }); scene(t, null, { ...SIT, ...ex(t, [[0, EMO(EN.confused, { lk: [0.7, 0] })], [CUE.swell - 0.5, EMO(EN.horror, { lk: [0.7, 0.2] })]]), arms: { l: [-150, 90, 'open'], r: [160 + 20 * popK(t, CUE.swell, 0.3), 100, 'open'] } }, { fg: false }); },
  pokeT(t) { cam25(700, TUM - 160, 1.8, { dof: 6 }); scene(t, { ...ET.smug }, null, { fg: false }); },
  fullI: stIns(fullIns),
  mayW(t) { TWO({ Z: 0.05 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, {}, { ...SIT, ...EMO(EN.awe, { lk: [0.7, 0] }), arms: { l: [-104, 110, 'open'], r: [104, 110, 'open'] } }); },
  ageI: stIns(agingIns), planI: stIns(planIns),
  panicT(t) { cam25(690, TUM - 150, lerp(1.8, 2.1, pr(t, CUE.yours, LN.t03.end)), { dof: 6, shake: shakeAt(t) }); scene(t, { ...ET.deadpan }, null, { fg: false }); slam('ТРИ БУДИЛЬНИКА', t, CUE.threeb - 0.25, 45955, 380, 100, -0.03); },
  pillowN(t) { NIK(1.55, { Z: 0.05 * pr(t, LN.n04.start, LN.n04.end) }); const k = sm(pr(t, CUE.pillow - 0.1, CUE.pillow + 0.5)); scene(t, null, { ...SIT, ...ex(t, [[0, EMO(EN.proud, { lk: [0.6, 0.1] })], [CUE.steal - 0.2, EMO(EN.smug, { lk: [-0.6, -0.8] })]]), arms: { l: [-112, lerp(180, 190, k), 'fist'], r: [lerp(140, 44, k), lerp(60, 200, k), 'fist'] }, r: (x, y) => phoneAt(x + 4, y - 40 * (1 - k), 0.36, 0.1, 'chill', t), l: (x, y) => pillowP(x + 60 + 62 * k, y + 30 * (1 - k) + 6, 0.92, lerp(-0.35, -0.06, k)) }, { fg: false }); },
  dangerT(t) { TOM(2.0, { shake: shakeAt(t) }); scene(t, { ...ET.grave, lk: [0.5, 0.2] }, null, { fg: false }); slam('ОПАСНО', t, CUE.danger - 0.05, 45957, 380, 150, 0.03); },
  heatI: stIns(heatIns), fireI: stIns(fireIns),
  askN(t) { NIK(1.8, { Z: 0.04 * pr(t, LN.n05.start, LN.n05.end) }); scene(t, null, { ...SIT, ...EMO(EN.worried, { lk: [0.7, 0] }), arms: PH, r: inR('panic') }, { fg: false }); },
  deskI: stIns(deskIns),
  ideaN(t) { NIK(1.75, { Z: 0.05 * pr(t, LN.n06.start, CUE.hold) }); scene(t, null, { ...SIT, ...EN.eureka, arms: { l: [-120, 215, 'fist'], r: [150, 10, 'fist'] }, r: inR('chill') }, { fg: false }); },
  windowW(t) { TWO({ cx: 470, cy: 1170, z: 1.4, Z: 0.05 * pr(t, CUE.hold, LN.n06.end) }); const k = sm(pr(t, CUE.hold - 0.05, CUE.outw - 0.1)); scene(t, null, { ...STAND, ...EMO(EN.proud, { lk: [0.7, -0.2] }), hold: [lerp(100, 166, k), lerp(110, -10, k)], holdF: [70, 200], inHand: (x, y) => phoneAt(x + 14, y - 40, 0.36, 0.1 * Math.sin(t * 6), 'chill', t) }, { fg: false, open: 1 }); },
  fallI(t) { cam25(540, 960, 1, { hand: 0.4, dof: 0 }); facade(t, DROP + 0.15); },
  mat(t) { TOM(2.45, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.stare, q: take(t, CUE.mat, 0.08), turn: 0.1 }, null, { fg: false, open: 1 }); slam('П***ЕЦ', t, CUE.mat, 45965, 370, 170, -0.04); },
  deadW(t) { TWO({ cy: 1190 }); scene(t, { ...ET.facepalm }, { ...STAND, ...EMO(EN.dread, { lk: [0.7, 0.6] }), hold: [150, 40], holdF: [70, 200] }, { open: 1 }); },
  final(t) { WIDE({ shake: shakeAt(t) }); const yell = t > CUE.me - 0.05; scene(t, {}, { ...SIT, ...ex(t, [[0, EMO(EN.sad, { lk: [0.4, 0.6] })], [CUE.me - 0.02, EMO(EN.panic, { lk: [0.7, 0] })]]), squash: take(t, CUE.me, 0.18), arms: yell ? { l: [-96, 10, 'open'], r: [96, 10, 'open'] } : { l: [-104, 230, 'fist'], r: [104, 230, 'fist'] } });
    if (yell) onPlane(1, () => { for (let i = 0; i < 4; i++) { const k = ((t - CUE.me) * 2 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.lineWidth = 9 / S; ctx.strokeStyle = '#ffd23a'; ctx.beginPath(); ctx.arc(530, 1150, 40 + k * 190, 2.3, 4.0); ctx.stroke(); ctx.restore(); } }); if (yell && t > CUE.loop - 0.05) { push(540, 640, 1, -0.05); ransom('МЯААУ!', 0, 0, 130, 45971, { reveal: pr(t, CUE.loop - 0.05, CUE.loop + 0.15) }); pop(); }
    stShare(t, CUE.sub, CUE.loop - 0.05, 'КТО СПИТ С ТЕЛЕФОНОМ', 45970, 66); }
};
