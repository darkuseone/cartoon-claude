/* Эп. 39 «Бритьё — борода гуще?» — сцены по эталону ep29. Барбершоп после закрытия, ночь перед Новым годом.
   Мини-сюжет: Никита в кресле с пеной на лице бреется третий раз за день — «к Новому году буду как викинг» (плакат «БОРОДЫ: ВИКИНГ» посажен на стене) →
   «не будешь, проверяли сто лет назад» → «но жёстче, я пальцем чувствую» → волос как кисточка, бритва режет в толстом месте → «а почему темнее» (зеркальце) →
   не выгорела + дерматологи 1970: разницы ноль → «от чего густая» (Том лапой гоняет машинку по стойке) → гены и гормоны, жди →
   «у тебя гены во — сделаю бороду из твоей шерсти!» — Никита встаёт с жужжащей машинкой → Том вздыбился → «…Охуел? С машинкой ко мне не подходи» (лапа «стоп») →
   «пену с лица сотри — ты как Дед Мороз» (выстрел: пена-борода = та самая «борода к Новому году»). Петля — снова бреется. */
frame = frame25;
const CUE = {
  third: Wd('n01', 1), guster: Wd('n01', 8), viking: Wd('n01', 14), nobud: Wd('t01', 0), sto: Wd('t01', 13),
  harder: Wd('n02', 5), finger: Wd('n02', 7), razor: Wd('t02', 4), thick: Wd('t02', 18), prick: Wd('t02', 22), darker: Wd('n03', 4),
  derm: Wd('t03', 7), thick2: Wd('t03', 9), speed: Wd('t03', 11), zero: Wd('t03', 15), dense: Wd('n04', 4),
  horm: Wd('t04', 3), wait: Wd('t04', 6), skin: Wd('t04', 8), genes: Wd('n05', 4), vo: Wd('n05', 9), make: Wd('n05', 10), fur: Wd('n05', 15),
  mat: Wd('t05', 0), mach: Wd('t05', 2), sub: Wd('t06', 0), foam: Wd('t06', 3), ded: Wd('t06', 9), loop: LN.t06.end + 0.3
};
for (const k in LN) CUE['L' + k] = LN[k].start;
const SHAKES = [[CUE.viking, 0.3, 8], [CUE.nobud, 0.25, 6], [CUE.prick, 0.3, 8], [CUE.zero, 0.3, 8], [CUE.make, 0.3, 8], [CUE.mat, 0.5, 16], [CUE.mach, 0.25, 6]];
const EP = { title: ['БРИТЬЁ —', 'БОРОДА ГУЩЕ?'], cens: { '…Охуел?': '…ОХ*ЕЛ?' },
  hot: /^(третий|гуще|викинг|сто|жёстче|пальцем|обрезал|кисточка|толстом|колется|щетина|темнее|выгорела|дерматологи|ноль|густая|генов|гормонов|жди|раздражать|генах|бороду|шерсти|машинкой|пену|мороз)/i,
  hideMat: [['t05', '…Охуел?', CUE.mat]] };
const GRADE = { sat: 1.3, con: 1.08, bri: 1.03 };
const TOMP = { x: 860, y: CTR - 239, s: 0.62 }, NIKX = 340, NIKS = 0.95, NY = 1041, NYS = FLOOR - 483;
const SHAVE = t => ({ l: [-60, 200, 'open'], r: [74, 40 + 34 * Math.sin(t * 5), 'fist'] }), REST = { l: [-60, 200, 'open'], r: [110, 190, 'fist'] }, UP = { l: [-60, 200, 'open'], r: [150, -40, 'fist'] };
const CHIN = { l: [-60, 200, 'open'], r: [40, 104, 'point'] }, MIRR = { l: [-60, 200, 'open'], r: [120, 60, 'fist'] }, OPEN = { l: [-170, 100, 'open'], r: [170, 100, 'open'] };
const CLIP = t => ({ l: [-80, 190, 'open'], r: [190, 60 + 6 * Math.sin(t * 40), 'fist'] }), FREEZE = { l: [-90, 200, 'open'], r: [150, 140, 'fist'] };
function tomLife(t) {
  const L = {};
  if (t < LN.t01.start) Object.assign(L, { paw: 1, pawX: 70, pawY: 70, tongue: Math.sin(t * 9) > 0 ? 1 : 0.4, tilt: -0.08, lid: 0.6 });                      // умывается
  if (t >= LN.n03.start && t < LN.t03.start) Object.assign(L, ET.hunt, { lk: [-0.9 + 0.15 * Math.sin(t * 3), -0.8] });                                          // залип на крутящийся барбер-столб
  if (t >= LN.n04.start && t < LN.t04.start) Object.assign(L, ET.hunt, { lk: [0.6, 0.9], paw: 0.4 + 0.6 * Math.abs(Math.sin(t * 4)), pawX: 200, pawY: 330 });      // гоняет машинку лапой
  if (t >= LN.n05.start && t < CUE.make) Object.assign(L, ET.deadpan, { lk: [-0.9, 0.1] });
  if (t >= CUE.make && t < CUE.mat - 0.3) Object.assign(L, ET.alarm, { lk: [-0.9, 0.2], ears: 0.7, fur: sm(pr(t, CUE.make, CUE.fur)) * 0.7 });                    // машинка жужжит — уши прижаты, шерсть дыбом
  return L;
}
const tomTouch = t => t < CUE.make || t > LN.t06.start;                    // машинка лежит на стойке, пока Никита её не схватил
function nikProp(P, n, t) {                                                 // предмет в правой руке
  const [hx, hy] = nikHand(P, n.arms.r);
  if (n.item === 'razor') { push(hx, hy, NIKS * 0.8, -0.5); razorP(0, -50, 1, 0); pop(); }
  if (n.item === 'mirror') mirrorH(hx + 6, hy - 90, NIKS * 0.9);
  if (n.item === 'clip') { push(hx, hy, NIKS * 0.85, 1.2); clipperP(0, -60, 1, 0, n.buzz, t); pop(); }
}
function nikFace(P, n, bob, tilt) {                                         // пена и полотенце — в тех же координатах, что голова и тело Никиты
  push(P.x, P.y, P.s, 0); push(0, 0, 1, n.lean || 0);
  if (n.towel) towelNeck();
  const jh = jig(52); push(jh[0], jh[1] + bob, 1, jh[2] + tilt); foamFace(n.foam ?? 1, n.shaved ?? 0); pop(); pop(); pop();
}
function scene(t, tomO, nikO, o = {}) {
  const LF = tomLife(t), n = nikO ? { arms: REST, legs: 'sit', ...nikO } : null, sit = !n || n.legs === 'sit';
  plane(0, 2.4, () => nightStreet(t));
  plane(1, 1.35, () => barberWall(t));
  plane(2, 1.0, () => {
    barberFloor(t); barberChair(NIKX); if (!sit) chairFront(NIKX);
    counter(t, { clipper: tomTouch(t) });
    if (tomO) { const br = breathe(t, 1, 0.8), life = { ...LF };
      layer(() => { const tk = talk('tom', t); tom({ ...TOMP, t, tailK: Math.sin(t * 1.4) * 0.5, ...tomO, ...life, m: tk.m, bob: tk.bob + br.bob, tilt: br.tilt + (life.tilt ?? 0) + (tomO.tilt ?? 0), squash: tomO.q ?? 1 }); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,10,30,0.4)' }); }
    if (n) { const P = { x: NIKX + (n.dx ?? 0), y: sit ? NY : NYS, s: NIKS }, br = breathe(t, 2, 0.8);
      layer(() => { const tk = talk('nikita', t), bob = tk.bob + br.bob, tilt = (n.tilt ?? 0) + br.tilt;
        nikita({ ...P, t, m: tk.m, ...n, bob, tilt }); nikFace(P, n, bob, tilt); nikProp(P, n, t); }, { sx: 8, sy: 10, sb: 16, sc: 'rgba(20,10,30,0.4)' }); }
    if (sit) chairFront(NIKX);
  });
  onPlane(1.0, () => barberLight(t));
  if (o.fg !== false) plane(3, 0.6, () => dryerFg(t));
}
const TOM = (z, o = {}) => cam25(TOMP.x - 10, TOMP.y + 110, z, { dof: 6, ...o });
const NIK = (z, o = {}) => cam25(NIKX + 40, NY + 120, z, { dof: 6, ...o });
const TWO = (o = {}) => cam25(o.cx ?? 600, 1150, o.z ?? 1.35, { dof: 5, ...o });
const WIDE = (o = {}) => cam25(600, 1170, 1.18, { dof: 5, ...o });
const ins = (fn, o = {}) => (t, u) => insert25(t, () => fn(t, { ...CUE, bg: 1 }), () => {
  push(540, 1000, 0.88); push(-540, -1000); fn(t, { ...CUE, fg: 1 }); pop(); pop(); }, { shake: shakeAt(t), z: 1.17 + 0.02 * Math.sin(t * 0.8), ...o });

const SHOTS = [[0, 'cold'], [LN.t01.start - 0.03, 'tomA', 'whip'], [LN.n02.start - 0.05, 'nikChin', 'whip'], [LN.t02.start - 0.05, 'taperI', 'iris'],
  [LN.n03.start - 0.05, 'mirrorW', 'whip'], [LN.t03.start - 0.05, 'studyI', 'flash'], [LN.n04.start - 0.05, 'twoQ', 'whip'], [LN.t04.start - 0.05, 'geneI', 'iris'],
  [LN.n05.start - 0.05, 'ideaN'], [CUE.make - 0.1, 'approach', 'whip'], [LN.n05.end + 0.06, 'stare'], [CUE.mat - 0.15, 'mat'], [CUE.mach - 0.2, 'stopW', 'whip'], [LN.t06.start - 0.08, 'final', 'whip']];

const SH = {
  cold(t) { WIDE({ Z: 0.08 * sm(pr(t, 0.4, LN.n01.end)) }); const up = t > CUE.viking - 0.2;
    scene(t, {}, { ...(up ? EN.proud : EMO(EN.naive, { lk: [0.6, 0.1] })), arms: up ? UP : SHAVE(t), item: 'razor', shaved: sm(pr(t, 0.3, CUE.guster)) * 0.5 });
    if (t > CUE.viking) { push(600, 640, popK(t, CUE.viking, 0.3), -0.03); ransom('ВИКИНГ', 0, 0, 130, 39900, { reveal: 1 }); pop(); } },
  tomA(t) { TOM(lerp(2.1, 2.3, pr(t, LN.t01.start, LN.t01.end))); scene(t, { ...ET.deadpan }, null, { fg: false }); slam('НЕ БУДЕШЬ', t, CUE.nobud, 39950, 420, 130, 0.03);
    if (t > CUE.sto - 0.1) { push(760, 1330, popK(t, CUE.sto - 0.1, 0.3), 0.04); label(0, 0, 'ПРОВЕРЯЛИ ЕЩЁ В 1928', 0, '#f4e6a8', 0, 38); pop(); } },
  nikChin(t) { NIK(2.0, { Z: 0.05 }); scene(t, null, { ...ex(t, [[0, EN.doubt], [CUE.harder - 0.2, EN.outrage]]), arms: t > CUE.harder - 0.3 ? CHIN : REST, shaved: 0.5 }, { fg: false }); },
  taperI: ins(taperIns, { hand: 0.5 }),
  mirrorW(t) { TWO({ Z: 0.05 * pr(t, LN.n03.start, LN.n03.end) }); scene(t, {}, { ...EMO(EN.confused, { lk: [0.7, -0.2] }), arms: MIRR, item: 'mirror', shaved: 0.5 }); },
  studyI: ins(studyIns, { hand: 0.5 }),
  twoQ(t) { TWO({ cx: 640, Z: 0.05 * pr(t, LN.n04.start, LN.n04.end) }); scene(t, {}, { ...EMO(EN.doubt, { lk: [0.8, 0] }), arms: OPEN, shaved: 0.5 }); },
  geneI: ins(geneIns, { hand: 0.5 }),
  ideaN(t) { NIK(2.0, { Z: 0.06 * pr(t, LN.n05.start, CUE.make) }); scene(t, null, { ...ex(t, [[0, EN.eureka], [CUE.vo - 0.1, EMO(EN.smug, { lk: [0.9, 0] })]]), arms: OPEN, shaved: 0.5 }, { fg: false }); },
  approach(t) { TWO({ cx: 680, z: 1.4, Z: 0.06 * pr(t, CUE.make, LN.n05.end), shake: shakeAt(t) }); const k = sm(pr(t, CUE.make, LN.n05.end));
    scene(t, {}, { ...EMO(EN.smug, { lk: [0.9, 0.1] }), legs: 'stand', towel: false, arms: CLIP(t), item: 'clip', buzz: true, dx: 230 * k, shaved: 0.5 }); },
  stare(t) { TOM(lerp(2.3, 2.6, pr(t, LN.n05.end, CUE.mat)), { Z: 0.1 * pr(t, LN.n05.end, CUE.mat) }); scene(t, { ...ET.stare, ears: 0.8, fur: 0.7 }, null, { fg: false }); },
  mat(t) { TOM(2.55, { shake: shakeAt(t), Z: 0.08 }); scene(t, { ...ET.furious, ears: 0.9, fur: 0.8, q: take(t, CUE.mat, 0.08) }, null, { fg: false }); slam('ОХ*ЕЛ?', t, CUE.mat, 39965, 380, 170, -0.04); },
  stopW(t) { TWO({ cx: 700, z: 1.45, shake: shakeAt(t) });
    scene(t, { ...ET.furious, flip: true, ears: 0.9, fur: 0.6, paw: sm(pr(t, CUE.mach - 0.2, CUE.mach + 0.1)), pawX: 230, pawY: 120 }, { ...EMO(EN.dread, { lk: [0.9, 0.1] }), legs: 'stand', towel: false, arms: FREEZE, item: 'clip', buzz: false, dx: 230, shaved: 0.5 });
    slam('НЕ ПОДХОДИ', t, CUE.mach, 39968, 400, 110, 0.03); },
  final(t) { WIDE(); const back = t > CUE.loop - 0.6;
    scene(t, back ? {} : { ...ET.smug, lk: [-0.9, 0.2] }, back ? { ...EMO(EN.naive, { lk: [0.6, 0.1] }), arms: SHAVE(t), item: 'razor', shaved: 0 } :
      { ...ex(t, [[0, EMO(EN.confused, { lk: [0.7, -0.2] })], [CUE.ded - 0.1, EMO(EN.sad, { lk: [0.7, -0.2] })]]), arms: MIRR, item: 'mirror', shaved: 0.5 });
    if (t > CUE.ded && t < CUE.loop) { push(440, 760, popK(t, CUE.ded, 0.3), -0.05); ransom('ДЕД МОРОЗ', 0, 0, 72, 39969, { reveal: 1 }); pop(); }
    if (t > CUE.sub && t < CUE.loop) { push(540, 330, 1, -0.03); ransom('ПЕРЕШЛИ ТОМУ,', 0, 0, 92, 39970, { reveal: pr(t, CUE.sub, CUE.sub + 0.3) }); pop();
      push(540, 450, 1, 0.02); ransom('КТО БРЕЕТСЯ РАДИ БОРОДЫ', 0, 0, 62, 39971, { reveal: pr(t, CUE.sub + 0.3, CUE.sub + 0.7) }); pop(); } }
};
