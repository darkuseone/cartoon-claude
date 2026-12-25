/* Персонажи v4 — бумажная вырезка (по мотивам ранних «Южного парка», но взрослые и свои).
   ТОМ: толстый серо-бурый табби-«груша», большая голова-овал, НОРМАЛЬНЫЕ уши (кончики чуть загнуты — намёк на вислоухость),
        огромные кислотно-зелёные глаза с вертикальным зрачком, вечный прищур, белая морда, «М» на лбу, сидит «лапка на лапке».
   НИКИТА: худой бледный парень ~25 лет, тёмно-каштановая лохматая шевелюра, веснушки, лёгкая щетина, мешки под глазами,
        горчичное худи на размер больше, джинсы, белые кеды. В руках — телефон с фонариком и стакан молока. */

const VIS = { A: [0, 0], B: [0.28, 0], C: [0.55, 0.1], D: [0.95, 0], E: [0.6, 0.55], F: [0.32, 0.9], G: [0.2, 0], H: [0.45, 0], X: [0, 0] };
function mouthAt(who, t) {
  const ln = LINES.find(l => l.speaker === who && t >= l.start - 0.02 && t <= l.end + 0.05);
  if (!ln) return { open: 0, round: 0, talking: false };
  const tq = step(t, 12), cues = ln.visemes; let i = cues.length - 1; while (i > 0 && cues[i].s > tq) i--;   // рты меняются на двойках, как вырезанные замены
  const v = VIS[cues[i]?.v ?? 'X'];
  if (ln.env) {                                                     // открытие рта — по громкости звука (точно в синхрон для любого языка), форма — по визему
    const k = Math.round((tq - ln.start) * 24), e = Math.max(ln.env[k] ?? 0, ln.env[k + 1] ?? 0), op = e < 0.12 ? 0 : 0.18 + 0.82 * e;
    return { open: Math.round(op * 4) / 4, round: op > 0 ? v[1] : 0, talking: true };
  }
  return { open: v[0], round: v[1], talking: true };
}
function blinkAt(t, seed) { const per = 3.3 + (seed % 5) * 0.47, ph = (step(t) + seed * 1.37) % per; return ph < 0.17 ? 1 : 0; }

const TC = { fur: '#8f8475', furD: '#6d6357', stripe: '#3e352e', light: '#efe8dc', pink: '#e98fa0', eye: '#b6e64a', eyeD: '#5f9a1e', line: '#1c1512' };
const NC = { skin: '#f0dcc8', skinD: '#d9bba3', hair: '#4b2d20', hairL: '#6e4330', hood: '#d9a12b', hoodD: '#b47f17', jeans: '#3d5c8f', shoe: '#f1efe9', line: '#1c1512' };

/* рот-замена: линия / открытый тёмный рот с зубами и языком */
function mouth(x, y, w, m, o = {}) {
  const open = m.open ?? 0, round = m.round ?? 0, smile = o.smile ?? 0;
  if (o.clench) {                                                   // стиснутые зубы (тужится/больно)
    const hw = w * 0.62, hh = 16; piece([[x - hw, y - hh], [x + hw, y - hh + 2], [x + hw * 0.9, y + hh], [x - hw * 0.9, y + hh]], '#fbf7ef', { step: 10, lw: 2.4 });
    for (let i = -2; i <= 2; i++) stroke([[x + i * hw / 3, y - hh + 2], [x + i * hw / 3, y + hh - 2]], '#1c1512', 2); stroke([[x - hw, y], [x + hw, y]], '#1c1512', 2); return;
  }
  if (open < 0.06) { stroke([[x - w / 2, y - smile * 8], [x, y + 4 + smile * 6], [x + w / 2, y - smile * 8 - (o.smirk ?? 0) * 10]], '#1c1512', 4); return; }
  const hw = w / 2 * (1 - round * 0.45), d = 10 + open * 40;
  const P = spline([[x - hw, y - smile * 6], [x, y - 3], [x + hw, y - smile * 6 - (o.smirk ?? 0) * 8], [x + hw * 0.6, y + d * 0.75], [x, y + d], [x - hw * 0.6, y + d * 0.75]], true, 6);
  const path = piece(P, '#3a1414', { raw: true, lw: 3 });
  ctx.save(); ctx.clip(path); if (open > 0.25 && !o.noTeeth) { ctx.fillStyle = '#fbf7ef'; ctx.fillRect(x - hw, y - 12, hw * 2, 13); }
  ctx.fillStyle = '#d4606f'; ctx.beginPath(); ctx.ellipse(x, y + d, hw * 0.6, d * 0.35, 0, 0, 6.3); ctx.fill(); ctx.restore();
}

// =========================================================================================== ТОМ
/* o: x y s t flip | lid 0..1 (0.45 — прищур) | pup 0..1 (0 щель, 1 круг) | lk [x,y] | brow -1..1 | m {open,round} | smirk 0..1
      mood: ''|'strain'|'shock'|'bliss'|'pain'|'smug' | ears 0..1 (1 — прижаты) | sweat 0..1 | fur 0..1 (дыбом) | paw 0..1 (поднять правую) | body | tail */
function tom(o) {
  const t = o.t ?? 0, s = o.s ?? 1, mood = o.mood || '';
  const shake = mood === 'strain' || mood === 'pain' ? (rng(hsh(FRAME, 3))() - 0.5) * 6 * (o.shakeK ?? 1) : 0;
  const q = o.squash ?? 1; push(o.x + shake, o.y + 385 * s * (1 - q), s, o.rot || 0, (o.flip ? -1 : 1) / Math.sqrt(q), q);
  if (o.body !== false) { const j = jig(11); push(j[0], j[1], 1, j[2]); tomBody(o); pop(); }
  const j = jig(12), bob = o.bob ?? 0; push(j[0], j[1] + bob, 1, j[2] + (o.tilt || 0)); tomHead(o); pop();
  if (o.body !== false && (o.paw ?? 0) > 0.02) tomPaw(o);
  if (o.body !== false && (o.paw2 ?? 0) > 0.02) { push(0, 0, 1, 0, -1); tomPaw({ paw: o.paw2, pawX: o.paw2X ?? 175, pawY: o.paw2Y ?? 150 }); pop(); }   // вторая лапа (жонглирует, держит двумя)
  pop();
}
function tomBody(o) {
  const t = o.t ?? 0, sw = Math.sin(step(t) * 1.6) * 10 + Math.max(-1.5, Math.min(1.5, o.tailK ?? 0)) * 30;   // хвост не тянется (анатомия, 12.2026)
  // хвост позади-сбоку, полосатый
  push(0, 0, 1, 0, o.tailFlip ? -1 : 1);                             // tailFlip — хвост с другой стороны (чтобы не закрывал предмет, к которому тянется лапа)
  const tl = tube([[150, 330], [235, 300], [262, 200], [240 + sw * 0.4, 120], [205 + sw, 92]], 52, 38);
  piece(tl.pts, TC.fur, { raw: true, seed: 41, shade: () => { for (let i = 1; i < 5; i++) { const a = tl.axis[Math.floor(tl.axis.length * i / 5)]; stroke([[a[0] - 30, a[1] - 6], [a[0] + 30, a[1] + 6]], TC.stripe, 10); } const e = tl.axis[tl.axis.length - 1]; ellP(e[0], e[1], 26, 22, TC.light, { seed: 48, line: false }); } }); pop();
  // туловище-груша
  const body = [[0, 40], [125, 72], [192, 170], [200, 285], [150, 365], [0, 385], [-150, 365], [-200, 285], [-192, 170], [-125, 72]];
  blobP(body, TC.fur, { seed: 42, shade: () => {
    piece([[60, 40], [200, 160], [210, 300], [150, 380], [40, 390]], mix(TC.fur, TC.stripe, 0.22), { seed: 49, line: false, a: 0.55 });
    ellP(0, 255, 110, 125, TC.light, { seed: 43, line: false });
    piece([[-60, 140], [-34, 118], [-18, 150], [0, 112], [16, 150], [36, 118], [60, 140], [40, 170], [-40, 170]], TC.light, { seed: 50, line: false });
    [[-185, 190, -130, 200], [-195, 250, -135, 258], [-185, 310, -130, 312], [185, 190, 130, 200], [195, 250, 135, 258], [185, 310, 130, 312]].forEach(v => stroke([[v[0], v[1]], [v[2], v[3]]], TC.stripe, 11));
  } });
  // лапы: левая прямо, правая сверху крест-накрест
  if ((o.paw2 ?? 0) < 0.02) { ellP(-48, 372, 50, 27, TC.light, { seed: 44 }); [-1, 0, 1].forEach(k => stroke([[-48 + k * 16, 362], [-48 + k * 16, 384]], TC.line, 2.4)); }
  if ((o.paw ?? 0) < 0.02) { ellP(30, 362, 52, 26, TC.light, { seed: 45, rot: -0.35 }); [-1, 0, 1].forEach(k => stroke([[30 + k * 16 + 3, 350 + k * 5], [30 + k * 16 - 2, 372 + k * 5]], TC.line, 2.4)); }
}
function tomPaw(o) {                                                // поднятая правая лапа подушечками к зрителю («щас объясню»)
  let tx = o.pawX ?? 175, ty = o.pawY ?? 150;
  { const dx = tx - 120, dy = ty - 200, L = Math.hypot(dx, dy), MAX = o.pawBack ? 250 : 170; if (L > MAX) { tx = 120 + dx * MAX / L; ty = 200 + dy * MAX / L; } }   // анатомия: лапа не длиннее кошачьей (12.2026)
  const k = sm(o.paw), hx = lerp(30, tx, k), hy = lerp(362, ty, k);
  const pm = [lerp(100, 160, k), lerp(300, 260, k)], pe = [hx, hy + 30];
  limb2([120, 200], pm, pe, 66, 61, 56, TC.fur, 46, () => { [[[120, 200], pm, 0.7], [pm, pe, 0.45]].forEach(([a, b, u]) => { const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u); stroke([[x - 24, y], [x + 24, y + 4]], TC.stripe, 8); }); });   // два сегмента — без «узла» на сгибе
  if (o.pawBack) {                                                  // тыльной стороной (фейспалм): шерсть с полосками, без подушечек
    push(hx, hy, o.pawS ?? 1, -0.25); ellP(0, 0, 50, 54, TC.fur, { seed: 47, lw: 2.6, shade: () => { [-18, 0, 18].forEach(dx => stroke([[dx, -40], [dx + 4, 30]], TC.stripe, 7)); } });
    [-24, -8, 8, 24].forEach(dx => stroke([[dx, 44], [dx, 54]], TC.line, 2.4)); pop(); return; }
  push(hx, hy, o.pawS ?? 1, -0.15); ellP(0, 0, 44, 46, TC.light, { seed: 47, lw: 2.6 });
  blobP([[-20, 8], [20, 8], [24, 30], [0, 38], [-24, 30]], TC.pink, { seed: 51, lw: 2 });
  [[-28, -14], [-10, -28], [10, -28], [28, -14]].forEach(([x, y], q) => ellP(x, y, 9, 11, TC.pink, { seed: 52 + q, lw: 1.8 }));
  pop();
}
function tomHead(o) {
  const t = o.t ?? 0, mood = o.mood || '', ears = o.ears ?? (mood === 'pain' || mood === 'strain' ? 0.6 : 0), fur = o.fur ?? (mood === 'shock' ? 1 : 0);
  const tn = (o.turn ?? 0) * 30;                                    // поворот морды в три четверти: черты смещаются, силуэт тот же
  // уши: треугольники, кончики загнуты вперёд (тёмный загиб), внутри розовое
  [-1, 1].forEach(sd => {
    push(sd * 108, -95, 1, sd * (0.15 + ears * 0.9)); const j = jig(20 + sd, 0.8); push(j[0], j[1], 1, j[2]);
    piece([[-sd * 52, 40], [sd * 6, -95], [sd * 56, 30]].map(([x, y]) => [x * sd * sd, y]), TC.fur, { seed: 21 + sd });
    piece([[-sd * 30, 26], [sd * 4, -62], [sd * 34, 20]], TC.pink, { seed: 23 + sd, lw: 1.8 });
    piece([[sd * 6, -95], [sd * 30, -58], [-sd * 14, -62]], TC.furD, { seed: 25 + sd, lw: 2.2 });            // загнутый кончик
    for (let q = 0; q < 3; q++) stroke([[-sd * 14 + q * sd * 12, 22], [-sd * 6 + q * sd * 10, -12 - q * 6]], '#fbf1ee', 2.4);
    pop(); pop();
  });
  // голова-овал с бакенбардами
  const R = [[0, -135], [95, -122], [158, -70], [178, 0], [190, 38], [168, 50], [182, 72], [150, 100], [90, 128], [0, 138], [-90, 128], [-150, 100], [-182, 72], [-168, 50], [-190, 38], [-178, 0], [-158, -70], [-95, -122]];
  const furK = 1 + fur * 0.12, head = R.map(([x, y], i) => [x * furK + (fur && i % 2 ? Math.sign(x) * 14 * fur : 0), y * furK]);
  blobP(head, TC.fur, { seed: 30, n: fur ? 2 : 8, shade: () => {
    // «М» на лбу
    const br = o.brow ?? 0; push(tn, 0);
    [[-34, -70, -30, -122], [-11, -78, -8, -132], [11, -78, 8, -132], [34, -70, 30, -122]].forEach((v, i) => stroke([[v[0], v[1] + (i < 2 ? br * 10 : br * 10) * (i % 3 === 0 ? 1 : 0.5)], [v[2], v[3]]], TC.stripe, 11)); pop();
    [-1, 1].forEach(sd => { stroke([[sd * 178, 10], [sd * 130, 22]], TC.stripe, 10); stroke([[sd * 182, 52], [sd * 135, 58]], TC.stripe, 10); });
  } });
  [-1, 1].forEach(sd => { piece([[sd * 186, 30], [sd * 222, 46], [sd * 190, 56], [sd * 214, 74], [sd * 176, 74]], TC.fur, { seed: 27 + sd, step: 8 }); });
  push(tn, tn ? Math.abs(tn) * 0.1 : 0);
  // глаза: огромные зелёные овалы, вертикальный зрачок, тяжёлое веко
  const lk = o.lk || [0, 0], bl = Math.max(blinkAt(t, 5), o.blink ?? 0);
  let lid = mood === 'bliss' || bl ? 1 : (o.lid ?? 0.45); if (mood === 'shock') lid = 0; if (mood === 'strain') lid = Math.max(lid, 0.62);
  [-1, 1].forEach(sd => {
    const ex = sd * 55, ey = -22, rx = 52 * (o.eyeS ?? 1), ry = 58 * (o.eyeS ?? 1);
    if (lid > 0.95) { stroke(mood === 'bliss' ? [[ex - 38, ey + 12], [ex, ey - 12], [ex + 38, ey + 12]] : [[ex - 40, ey + 6], [ex, ey + 14], [ex + 40, ey + 6]], TC.line, 6); return; }
    const ep = ellPts(ex, ey, rx, ry, 0, 36), path = piece(ep, TC.eye, { seed: 32 + sd, lw: 3.2, shade: () => {
      ellP(ex, ey + 14, rx * 0.9, ry * 0.72, mix(TC.eye, TC.eyeD, 0.35), { line: false, seed: 34 + sd, tex: false });
      const pw = lerp(7, 34, o.pup ?? 0.12) * (mood === 'shock' ? 0.45 : 1), ph = mood === 'shock' ? 26 : 44;
      if (o.hypno) hypnoSpiral(ex, ey + 4, rx * 0.85, (o.t ?? 0) * 7 * sd, o.hypno, '#0a0806');   // гипноз: спираль крутится в глазах
      else { ctx.fillStyle = '#0a0806'; ctx.beginPath(); ctx.ellipse(ex + lk[0] * 18, ey + 4 + lk[1] * 10, pw, ph, 0, 0, 6.3); ctx.fill(); }
      dot(ex - 16 + lk[0] * 6, ey - 22, 9, '#ffffff', 0.95); dot(ex + 18, ey + 18, 4, '#ffffff', 0.8);
      if (lid > 0.02) {                                             // веко цветом шерсти, срез наклонён бровью
        const br = o.brow ?? 0, tilt = (mood === 'angry' ? 0.35 : 0) - br * 0.32, ly = ey - ry + lid * ry * 2, dIn = sd * tilt * rx;
        const lp = [[ex - rx - 4, ey - ry - 6], [ex + rx + 4, ey - ry - 6], [ex + rx + 4, ly - dIn], [ex - rx - 4, ly + dIn]];
        piece(lp, TC.fur, { raw: true, line: false }); stroke([[ex - rx, ly + dIn], [ex + rx, ly - dIn]], TC.line, 5);
      }
    } });
  });
  // морда: белая «буква W», нос, рот
  [-1, 1].forEach(sd => ellP(sd * 33, 62, 46, 34, TC.light, { seed: 36 + sd, lw: 2.4 }));
  ellP(0, 92, 30, 18, TC.light, { seed: 38, line: false });
  let m = o.m || { open: 0, round: 0 }; const jawT = (o.jaw ?? 0) * (m.talking ? 0.25 : 1); if (jawT > m.open) m = { open: jawT, round: o.jawR ?? 0.3, talking: m.talking };
  if (o.vein) { push(110, -100, o.vein); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => stroke([[a * 16, b * 16], [a * 5, b * 5]], '#c8241c', 6)); pop(); }
  if (o.blush) [-1, 1].forEach(sd => ellP(sd * 120, 40, 26, 14, '#f08a9a', { line: false, a: 0.5 * o.blush, tex: false }));
  if (mood === 'strain' || mood === 'pain') mouth(0, 92, 64, m, { clench: m.open < 0.15, smile: -0.3 });
  else mouth(0, 88, 54, m, { smile: mood === 'bliss' ? 0.8 : 0.1, smirk: o.smirk ?? 0.4 });
  if (o.tongue) { const k = o.tongue; piece(spline([[-14, 92], [14, 92], [16, 92 + 30 * k], [0, 100 + 36 * k], [-16, 92 + 30 * k]], true, 5), '#e8788a', { raw: true, lw: 2.2 }); stroke([[0, 96], [0, 92 + 26 * k]], '#c85a6c', 2); }
  piece([[-18, 30], [18, 30], [0, 50]], TC.pink, { seed: 39, step: 8, lw: 2.4 });
  stroke([[0, 50], [0, m.open > 0.06 ? 84 : 86]], TC.line, 3);
  [-1, 1].forEach(sd => { for (let k = 0; k < 3; k++) { const yy = 58 + k * 13, wv = Math.sin(step(t) * 2 + k) * 3; stroke([[sd * 70, yy], [sd * 150, yy - 18 + k * 18 + wv], [sd * 215, yy - 34 + k * 34 + wv]], TC.line, 2.2, { a: 0.85 }); }
    for (let k = 0; k < 3; k++) dot(sd * (22 + k * 12), 66 + (k % 2) * 8, 3, TC.line, 0.8); });
  // пот и вена — когда тужится
  if ((o.sweat ?? (mood === 'strain' || mood === 'pain' ? 1 : 0)) > 0) { const ph = (step(t) * 0.9) % 1;
    [[150, -60], [-140, -30]].forEach(([x, y], i) => { const yy = y + ((ph + i * 0.5) % 1) * 60; piece(spline([[x, yy - 18], [x + 11, yy + 4], [x, yy + 16], [x - 11, yy + 4]], true, 5), '#9fd8ff', { raw: true, lw: 2 }); });
    stroke([[78, -110], [92, -96], [80, -88], [94, -76]], '#7a2b2b', 4, { smooth: false }); }
  if ((o.mask ?? 0) > 0) gasMask(o.mask, o.m);
  if ((o.glasses ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= sm(o.glasses);                // круглые профессорские очки
    [-1, 1].forEach(sd => { ellP(sd * 55, -22, 58, 58, 'rgba(200,225,240,0.22)', { raw: true, lc: '#1c1512', lw: 7, tex: false }); stroke([[sd * 30, -50], [sd * 50, -64]], '#ffffff', 5, { a: 0.6 }); });
    stroke([[-8, -30], [0, -38], [8, -30]], '#1c1512', 7); [-1, 1].forEach(sd => stroke([[sd * 112, -28], [sd * 170, -40]], '#1c1512', 6)); ctx.restore(); }
  if ((o.loupe ?? 0) > 0) { push(-55, -22, 1); const k = sm(o.loupe);                     // ювелирная лупа в глазу (вставлена в глазницу)
    ellP(0, 0, 60, 60, '#1c1a18', { seed: 66, lw: 3, a: k }); ellP(0, 0, 48, 48, TC.eye, { raw: true, lw: 2, tex: false }); ctx.fillStyle = '#0a0806'; ctx.beginPath(); ctx.ellipse(4, 2, 9, 40, 0, 0, 6.3); ctx.fill(); ellP(0, 0, 48, 48, 'rgba(190,220,235,0.3)', { raw: true, line: false, tex: false });   // увеличенный глаз в лупе
    piece([[-44, -30], [-30, -98], [30, -98], [44, -30]], '#2a2622', { seed: 67, lw: 2.6 }); ellP(0, -98, 30, 10, '#3a3632', { seed: 68, lw: 2 });
    stroke([[-24, -18], [-8, -34]], '#ffffff', 6, { a: 0.8 }); pop(); }
  if (o.hat) o.hat(t);                                               // головной убор серии (координаты головы, до 12.2026 рисовали поверх и он съезжал)
  pop();
}

// =========================================================================================== НИКИТА
/* o: x y s t flip | lk | lid | brow | browA | mood: ''|'shock'|'dumb'|'angry'|'sleepy'|'dread'|'sick'|'eww' | m | smile
      arms {l:[hx,hy,'phone'|'glass'|'open'|'fist'|'point'|'belly'], r:[...]} (от центра головы) | glass 0..1 (молоко в стакане) | drink 0..1
      legs 'stand'|'run' | lean | belly 0..1 (бурлит) */
function nikita(o) {
  const t = o.t ?? 0, s = o.s ?? 1;
  push(o.x, o.y, s, o.rot || 0, o.flip ? -1 : 1);
  push(0, 0, 1, o.lean || 0);
  const jb = jig(51); push(jb[0], jb[1], 1, jb[2]); nikLegs(o); nikBody(o); pop();
  const dt = -0.14 * sm(((o.drink ?? 0) - 0.28) / 0.45); const jh = jig(52), q = o.squash ?? 1; push(jh[0], jh[1] + (o.bob ?? 0) + 110 * (1 - q), 1, jh[2] + (o.tilt || 0) + dt, 1 / Math.sqrt(q), q); nikHead({ ...o, lid: (o.drink ?? 0) > 0.3 ? 1 : o.lid }); pop();
  nikArms(o);
  pop(); pop();
}
function nikLegs(o) {
  if (o.legs === 'kneel') {                                          // на одном колене (как при предложении): правое колено вперёд, левая голень лежит на полу; пол — y 455
    const J = NC.jeans, Jd = mix(NC.jeans, '#000000', 0.2);
    piece([[-58, 318], [-8, 318], [-22, 440], [-66, 436]], J, { seed: 170, step: 16 });                                  // левое бедро вниз к колену на полу
    piece([[-64, 418], [-24, 422], [-150, 452], [-160, 430]], Jd, { seed: 171, step: 14 });                             // левая голень лежит назад
    blobP([[-178, 404], [-150, 410], [-146, 456], [-184, 456]], NC.shoe, { seed: 172 }); stroke([[-182, 452], [-146, 452]], '#c9c4b8', 4);   // носок упёрт в пол
    piece([[6, 316], [62, 312], [150, 330], [146, 372], [40, 362]], J, { seed: 173, step: 14, shade: () => { stroke([[60, 340], [140, 350]], Jd, 4); } });   // правое бедро вперёд
    piece([[108, 340], [152, 344], [146, 438], [108, 438]], J, { seed: 174, step: 12 });                                // правая голень вниз
    blobP([[100, 430], [160, 428], [186, 452], [96, 458]], NC.shoe, { seed: 175 }); stroke([[96, 452], [184, 450]], '#c9c4b8', 4);
    return;
  }
  if (o.legs === 'sit') {                                            // сидит анфас: бёдра в ракурсе, колени, голени вниз
    [-1, 1].forEach(sd => {
      piece([[sd * 6, 300], [sd * 104, 300], [sd * 110, 372], [sd * 4, 372]], NC.jeans, { seed: 160 + sd, step: 18, shade: () => { piece([[sd * 6, 350], [sd * 110, 350], [sd * 110, 372], [sd * 4, 372]], mix(NC.jeans, '#000000', 0.15), { seed: 162 + sd, line: false }); } });
      piece([[sd * 20, 366], [sd * 92, 366], [sd * 86, 520], [sd * 26, 520]], NC.jeans, { seed: 164 + sd, step: 18 });
      piece([[sd * 22, 500], [sd * 90, 500], [sd * 90, 520], [sd * 22, 520]], mix(NC.jeans, '#000000', 0.18), { seed: 166 + sd, step: 10, lw: 2 });
      blobP([[sd * 18, 512], [sd * 96, 510], [sd * 106, 540], [sd * 14, 546]], NC.shoe, { seed: 168 + sd }); stroke([[sd * 14, 538], [sd * 104, 536]], '#c9c4b8', 4); });
    return;
  }
  const run = o.legs === 'run', ph = Math.sin(step(o.t ?? 0) * 18);
  [-1, 1].forEach(sd => { const sw = run ? ph * sd * 40 : 0;
    piece([[sd * 10, 318], [sd * 62, 318], [sd * 58 + sw, 486], [sd * 16 + sw, 486]], NC.jeans, { seed: 60 + sd, step: 20, shade: () => {
      stroke([[sd * 36, 330], [sd * 37 + sw * 0.6, 470]], mix(NC.jeans, '#ffffff', 0.25), 2.4, { a: 0.7 }); } });
    piece([[sd * 14 + sw, 466], [sd * 60 + sw, 466], [sd * 60 + sw, 486], [sd * 14 + sw, 486]], mix(NC.jeans, '#000000', 0.18), { seed: 64 + sd, step: 10, lw: 2 });
    blobP([[sd * 10 + sw, 478], [sd * 72 + sw, 476], [sd * 86 + sw, 502], [sd * 8 + sw, 508]], NC.shoe, { seed: 62 + sd });
    stroke([[sd * 10 + sw, 500], [sd * 84 + sw, 498]], '#c9c4b8', 4);
    for (let q = 0; q < 3; q++) stroke([[sd * (26 + q * 12) + sw, 482], [sd * (32 + q * 12) + sw, 488]], '#9a958a', 2.4); });
}
function nikBody(o) {
  // худи: трапеция на размер больше, капюшон за шеей, шнурки, карман
  rectP(-22, 84, 44, 30, NC.skinD, { seed: 69, lw: 2 });
  piece(spline([[-70, 92], [0, 80], [70, 92], [62, 120], [-62, 120]], true, 6), NC.hoodD, { seed: 70 });
  const body = [[-80, 104], [-52, 92], [52, 92], [80, 104], [100, 200], [104, 330], [-104, 330], [-100, 200]];
  piece(body, NC.hood, { seed: 71, step: 18, shade: () => {
    piece([[40, 92], [104, 200], [104, 330], [60, 330]], NC.hoodD, { seed: 75, line: false, a: 0.45 });
    piece([[-60, 248], [60, 248], [74, 322], [-74, 322]], mix(NC.hood, NC.hoodD, 0.35), { seed: 72, lw: 2.2 });
    stroke([[-104, 318], [104, 318]], NC.hoodD, 5);
    ellP(-48, 170, 22, 22, '#f6efe0', { seed: 76, lw: 1.8 }); [[-56, 164], [-48, 160], [-40, 164]].forEach(([x, y]) => dot(x, y, 3.2, NC.hoodD)); dot(-48, 176, 6, NC.hoodD);
    stroke([[0, 96], [0, 324]], NC.hoodD, 3, { a: 0.6 });
  } });
  const sw = Math.sin(step(o.t ?? 0) * 1.4) * 3;
  [-1, 1].forEach(sd => { stroke([[sd * 16, 104], [sd * 18 + sw, 160], [sd * 17 + sw, 196]], '#f4f1ea', 4); rectP(sd * 17 + sw - 5, 194, 10, 18, '#f4f1ea', { lw: 1.6, seed: 73 + sd }); });
  if ((o.belly ?? 0) > 0) { const g = ctx.createRadialGradient(0, 260, 5, 0, 260, 120); g.addColorStop(0, hexA('#9cff6a', 0.55 * o.belly)); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-130, 140, 260, 240);
    const ph = step(o.t ?? 0) * 3; for (let i = 0; i < 3; i++) { const a = ph + i * 2.1; stroke([[Math.cos(a) * 40 - 14, 250 + Math.sin(a) * 30], [Math.cos(a) * 40, 240 + Math.sin(a) * 30], [Math.cos(a) * 40 + 14, 250 + Math.sin(a) * 30]], '#2d6b16', 4, { a: o.belly }); } }
}
/* стакан: c — центр, rg — наклон; молоко держит горизонт, убывает по f */
function glassAt(cx, cy, rg, f, o = {}) {
  const gw = 34, gh = 100, G = [[-gw, -gh / 2], [gw, -gh / 2], [gw - 7, gh / 2], [-gw + 7, gh / 2]];
  push(cx, cy, 1, rg);
  const path = piece(G, 'rgba(225,238,248,0.6)', { raw: true, tex: false, lw: 2.8 });
  if (f > 0.02) { ctx.save(); ctx.clip(path); ctx.rotate(-rg);
    const low = Math.max(...G.map(([x, y]) => x * Math.sin(-rg) * -1 + y * Math.cos(rg))), lvl = low - f * gh * Math.max(0.35, Math.abs(Math.cos(rg)));
    ctx.fillStyle = '#fbfcf6'; ctx.fillRect(-160, lvl, 320, 260); ctx.strokeStyle = '#c9d6e0'; ctx.lineWidth = 2 / S; ctx.beginPath(); ctx.moveTo(-160, lvl); ctx.lineTo(160, lvl); ctx.stroke(); ctx.restore(); }
  if (o.licked) for (let i = 0; i < 4; i++) stroke([[-20, -30 + i * 18], [0, -22 + i * 18], [20, -30 + i * 18]], '#b7c7d3', 2.4);
  stroke([[-gw + 9, -gh / 2 + 10], [-gw + 14, gh / 2 - 12]], '#ffffff', 5, { a: 0.65 });
  pop();
}
function nikArms(o) {
  const A = o.arms || {}, dr = o.drink ?? 0;
  [['l', -1], ['r', 1]].forEach(([k, sd]) => {
    let a = A[k] || [sd * 112, 300, 'open']; let [hx, hy, pose] = a; const sh = [sd * 80, 112];
    { const dx = hx - sh[0], dy = hy - sh[1], L = Math.hypot(dx, dy), MAX = 205; if (L > MAX) { hx = sh[0] + dx * MAX / L; hy = sh[1] + dy * MAX / L; } }   // рука не длиннее естественной
    let gl = null;
    if (pose === 'glass') {
      if (k === 'r' && dr > 0) {                                     // питьё: стакан к губам, наклон, голова запрокинута
        const lift = sm(dr / 0.35), tk = sm((dr - 0.28) / 0.45), ht = -0.14 * tk, rg = -1.75 * tk;
        const mx = 0 - Math.sin(ht) * 62, my = 62 * Math.cos(ht);
        const rim = [mx + 6 + 12 * (1 - tk), my + 8], cTarget = [rim[0] - Math.sin(rg) * 50, rim[1] + Math.cos(rg) * 50];
        const cRest = [hx + sd * 6, hy - 46];
        const c = [lerp(cRest[0], cTarget[0], lift), lerp(cRest[1], cTarget[1], lift)], rgl = rg * lift;
        gl = [c[0], c[1], rgl]; const grip = [c[0] + Math.cos(rgl) * 40 - Math.sin(rgl) * 18, c[1] + Math.sin(rgl) * 40 + Math.cos(rgl) * 18];
        hx = grip[0]; hy = grip[1] + 22;
      } else gl = [hx + sd * 6, hy - 46, 0];
    }
    const bend = 205 - Math.hypot(hx - sh[0], hy - sh[1]); const el = [lerp(sh[0], hx, 0.5) + sd * (14 + bend * 0.45), lerp(sh[1], hy, 0.5) + 10 + bend * 0.2];
    const dH = Math.hypot(hx - sh[0], hy - sh[1]), near = !gl && dH < 150 && typeof ik2 === 'function'; let tb;   // кисть близко к плечу: сгиб двумя «костями» постоянной длины, локоть вниз-наружу (12.2026: раньше выходил острый треугольник-«крыло»)
    if (near) { const C = [1, -1].map(q => ik2(sh, [hx, hy], 104, 102, q).j).sort((p, q) => (q[1] + q[0] * sd * 0.7) - (p[1] + p[0] * sd * 0.7))[0], w = sm((dH - 60) / 80), E = [lerp(sh[0] + sd * 46, C[0], w), lerp(sh[1] + 92, C[1], w)];
      limb2(sh, E, [hx, hy], 50, 48, 42, NC.hood, 80 + sd); tb = { axis: [E, E, [hx, hy], [hx, hy]] }; tb.axis[tb.axis.length - 3] = E;
    } else { tb = tube([sh, el, [hx, hy]], 50, 42); piece(tb.pts, NC.hood, { raw: true, seed: 80 + sd, lw: 2.6 }); }
    ellP(sh[0] - sd * 4, sh[1] + 4, 30, 30, NC.hood, { seed: 88 + sd, line: false });                       // плечо: рукав врастает в худи без шва
    if (gl) glassAt(gl[0], gl[1], gl[2], o.glass ?? 0.7, { licked: o.licked });
    const c0 = tb.axis[tb.axis.length - 3], ang = Math.atan2(hy - c0[1], hx - c0[0]);
    push(hx, hy, 1, ang - Math.PI / 2);
    piece([[-26, -16], [26, -16], [26, 2], [-26, 2]], NC.hoodD, { seed: 86 + sd, step: 10, lw: 2.2 });         // манжета
    hand(pose, sd, o); pop();
  });
}
function hand(pose, sd, o) {
  if (pose === 'phone') { rectP(-24, 4, 48, 82, '#20242c', { seed: 90, lw: 2.4 }); rectP(-18, 10, 36, 66, o.phoneLit === false ? '#2c3440' : '#bfe3ff', { seed: 91, lw: 1.4, tex: false }); }
  const fist = pose === 'fist' || pose === 'glass' || pose === 'phone' || pose === 'belly';
  blobP(fist ? [[-26, -6], [26, -6], [30, 22], [0, 34], [-30, 22]] : [[-24, -6], [24, -6], [28, 34], [0, 46], [-28, 34]], NC.skin, { seed: 92 + sd, lw: 2.6 });
  if (fist) for (let q = 0; q < 3; q++) stroke([[-14 + q * 14, 20], [-14 + q * 14, 30]], NC.skinD, 2.6);
  else for (let q = 0; q < 3; q++) stroke([[-14 + q * 14, 22], [-14 + q * 14, 42]], NC.skinD, 2.6);
  blobP([[sd * 18, 2], [sd * 40, 12], [sd * 36, 28], [sd * 20, 22]], NC.skin, { seed: 94 + sd, lw: 2.4 });
  if (pose === 'point') { const fx = sd * 13; piece([[fx - 7, 28], [fx + 7, 28], [fx + 6, 80], [fx - 6, 80]], NC.skin, { seed: 96, lw: 2.4 }); stroke([[fx - 3, 72], [fx + 3, 72]], NC.skinD, 2); }   // указательный — со стороны большого пальца, не по центру (по центру читался как средний)
}
function nikHead(o) {
  const t = o.t ?? 0, mood = o.mood || '', lk = o.lk || [0, 0];
  const tn = o.turn ?? 0, fx = tn * 27;                              // поворот головы в три четверти (лицо «Южного парка» на теле боком): черты смещаются к направлению взгляда
  // уши
  if (Math.abs(tn) > 0.3) piece(spline([[-60 * tn, -90], [-112 * tn, -40], [-108 * tn, 30], [-84 * tn, 52], [-50 * tn, 10]], true, 6), NC.hair, { seed: 126, step: 10 });   // волосы на затылке
  else [-1, 1].forEach(sd => { ellP(sd * 96, 6, 16, 24, NC.skin, { seed: 100 + sd }); stroke([[sd * 96, -6], [sd * 102, 6], [sd * 96, 16]], NC.skinD, 3); });
  // голова: широкий овал с подбородком (взрослые пропорции)
  const jw = (o.jaw ?? 0) * ((o.m && o.m.talking) ? 0.4 : 1) * 26;                                    // отвисшая челюсть вытягивает подбородок (шок, ужас) — эмоция читается силуэтом
  const head = [[0, -102], [72, -94], [98, -42], [98, 22], [82, 76 + jw * 0.4], [44, 110 + jw * 0.85], [0, 120 + jw], [-44, 110 + jw * 0.85], [-82, 76 + jw * 0.4], [-98, 22], [-98, -42], [-72, -94]];
  blobP(head, NC.skin, { seed: 101, shade: () => {
    const r = rng(102); ctx.fillStyle = '#8a6a58'; for (let i = 0; i < 90; i++) { const a = 0.2 + r() * 2.7, rr = 0.6 + r() * 0.4, x = Math.cos(a) * 84 * rr, y = 44 + Math.sin(a) * 72 * rr; if (y < 60) continue; ctx.globalAlpha = 0.55; ctx.fillRect(x, y, 2.4, 2.4); }   // щетина
    ctx.globalAlpha = 1; [[-54, 28], [-44, 36], [-62, 40], [52, 30], [42, 38], [62, 42], [-50, 46], [50, 48]].forEach(([x, y]) => dot(x, y, 3, '#d58a5e', 0.85));     // веснушки
    const bl0 = 0.12 + 0.55 * (o.blush ?? 0); ellP(-60, 40, 20, 11, '#f08a7a', { line: false, a: bl0, tex: false }); ellP(60, 40, 20, 11, '#f08a7a', { line: false, a: bl0, tex: false });
    if (o.pale) ellP(0, 0, 100, 112, '#9ccf9a', { line: false, a: 0.35 * o.pale, tex: false });
  } });
  if (Math.abs(tn) > 0.3) { ellP(-66 * tn, 14, 17, 25, NC.skin, { seed: 103, lw: 2.4 }); stroke([[-70 * tn, 2], [-60 * tn, 12], [-68 * tn, 24]], NC.skinD, 3); }   // ближнее ухо — на щеке
  push(fx, 0);
  // глаза-овалы (как в «ЮП»), мешки, веки
  const bl = Math.max(blinkAt(t, 3), o.blink ?? 0); let lid = bl ? 1 : (o.lid ?? 0.12);
  if (mood === 'sleepy') lid = Math.max(lid, 0.5); if (mood === 'shock' || mood === 'dread') lid = bl ? 1 : 0; if (mood === 'eww' || mood === 'sick') lid = Math.max(lid, 0.45);
  const big = Math.min(1.03, o.eyeS ?? 1);                          // 12.2026 (владелец): глаза при удивлении не раздуваем — «кринж»; удивление несут брови, рот и зрачки
  [-1, 1].forEach(sd => {
    const ex = sd * 28 * (1 - 0.06 * Math.abs(tn)), ey = -10, rx = 28 * big * (sd * tn > 0.3 ? 0.88 : 1), ry = 34 * big;
    if (lid > 0.95) { stroke([[ex - 24, ey + 4], [ex, ey + 10], [ex + 24, ey + 4]], NC.line, 5); return; }
    piece(ellPts(ex, ey, rx, ry, 0, 32), '#fbfaf6', { seed: 110 + sd, lw: 2.8, tex: false, shade: () => {
      const pr2 = (mood === 'shock' || mood === 'dread' ? 5 : 7.5) * (o.pupS ?? 1), lidY = ey - ry + lid * ry * 2;
      const tr = o.pupT ? (rng(hsh(FRAME >> 1, 40 + sd))() - 0.5) * 5 * o.pupT : 0;                                         // дрожь зрачков (ужас, паника)
      dot(ex + lk[0] * 13 - sd * 3 + tr, Math.max(ey + 4 + lk[1] * 12, lid > 0.02 ? lidY + pr2 + 3 : -1e9), pr2, '#140f0c');   // зрачок всегда виден под веком (без «белых глаз»)
      if (o.sparkle) { const sx = ex + lk[0] * 13 - sd * 3 + 9, sy = ey + 4 + lk[1] * 12 - 9, r = 8 * o.sparkle; dot(sx - 9, sy + 9, 11, '#140f0c'); piece([[sx, sy - r], [sx + r * 0.3, sy - r * 0.3], [sx + r, sy], [sx + r * 0.3, sy + r * 0.3], [sx, sy + r], [sx - r * 0.3, sy + r * 0.3], [sx - r, sy], [sx - r * 0.3, sy - r * 0.3]], '#ffffff', { raw: true, lw: 1.6, tex: false }); }
      const lt = (o.lidT ?? 0) * 16;                                  // наклон века: + злой прищур (внутренний край ниже), − грусть (внешний ниже)
      if (lid > 0.02 || lt) { const ly = ey - ry + lid * ry * 2, li = ly + Math.max(lt, 0) - Math.min(lt, 0) * 0.2, lo = ly - Math.max(lt, 0) * 0.2 - Math.min(lt, 0);
        const xi = ex - sd * (rx + 3), xo = ex + sd * (rx + 3);
        piece([[xi, ey - ry - 4], [xo, ey - ry - 4], [xo, lo], [xi, li]], NC.skin, { raw: true, line: false }); stroke([[xi, li], [xo, lo]], NC.line, 4); }
    } });
    stroke([[ex - 18, ey + ry + 8], [ex, ey + ry + 13], [ex + 18, ey + ry + 7]], '#b98974', 2.6, { a: 0.9 });              // мешки
  });
  // нос — короткий штрих
  stroke([[4, 14], [12, 32], [0, 36]], '#b98974', 3.4);
  // рот
  let m = o.m || { open: 0, round: 0 }; const jawE = (o.jaw ?? 0) * (m.talking ? 0.25 : 1); if (jawE > m.open) m = { open: jawE, round: o.jawR ?? 0.3, talking: m.talking };   // говорит — рот по звуку (липсинк), молчит — держит эмоцию
  const MSM = { o: 0, grim: -0.6, snarl: -0.4, frown: -0.8, grin: 0.9 };
  if (m.talking) mouth(0, 62 + jw * 0.4, 58, m, { smile: o.smile ?? MSM[o.mshape] ?? (mood === 'dumb' ? 0.8 : 0), smirk: o.smirkN ?? 0 });   // говорит — классический липсинк (как в старых сериях), эмоция только в уголках рта
  else if (o.mshape) nikMouth(o.mshape, m.open, 0, jw);                                                                                  // молчит — форма рта по эмоции
  else if (o.grin && m.open < 0.06) mouth(0, 60, 74, { open: 0.42 * o.grin, round: 0 }, { smile: 1 });
  else if (mood === 'eww' && m.open < 0.06) { mouth(0, 64, 54, { open: 0.35, round: 0 }, { noTeeth: true }); piece(spline([[-8, 76], [10, 76], [8, 100], [-6, 100]], true, 5), '#e07a8a', { raw: true, lw: 2.2 }); }
  else if (mood === 'dread' && m.open < 0.06) mouth(0, 64, 46, { open: 0.0 }, { smile: -0.9 });
  else mouth(0, 62, 58, m, { smile: o.smile ?? (mood === 'dumb' ? 0.8 : 0), smirk: o.smirkN ?? 0 });
  if (o.milkMoustache) piece(spline([[-36, 52], [0, 44], [36, 52], [30, 62], [0, 56], [-30, 62]], true, 5), '#fbfcf8', { raw: true, lw: 2 });
  pop();
  // шевелюра: лохматая бумажная «шапка» с чёлкой
  const hair = [[-120, -10], [-126, -64], [-104, -110], [-62, -138], [-14, -150], [34, -146], [82, -128], [116, -92], [128, -44], [120, -6], [104, -38], [88, -60], [70, -52], [54, -72], [30, -60], [10, -78], [-12, -62], [-34, -80], [-54, -60], [-74, -74], [-92, -50], [-104, -58]].map(([x, y]) => [x * 0.87, y]);
  [[[90, -96], [122, -100], [104, -74]], [[-88, -92], [-118, -94], [-100, -68]], [[-20, -146], [-6, -160], [10, -146]]].forEach((tp, q) => piece(tp, NC.hair, { seed: 124 + q, step: 8 }));
  piece(hair, NC.hair, { seed: 120, step: 12, edge: 1.2, shade: () => { piece([[-70, -120], [-10, -140], [40, -134], [10, -112], [-40, -104]], NC.hairL, { seed: 122, line: false, a: 0.8 }); [[-80, -110, -40, -80], [-20, -130, 10, -96], [40, -128, 60, -90], [90, -100, 100, -70]].forEach(v => stroke([[v[0], v[1]], [v[2], v[3]]], NC.hairL, 5)); } });
  push(fx, 0);
  // брови — поверх чёлки (под ней их не было видно, и лицо «не играло»); главный носитель эмоции у взрослого лица
  const br = o.brow ?? 0, ba = o.browA ?? 0, lid0 = Math.min(lid, 0.6);
  // 12.2026 (владелец): чёрные толстые брови «не идут» → цвет волос, тонкие, ход умеренный — «как раньше, но чуть эмоциональнее»
  [-1, 1].forEach(sd => { const lift = br * 11 + sd * ba * 11 - lid0 * 6, inner = 0.75 * (o.browIn ?? (mood === 'angry' || mood === 'eww' ? 12 : (mood === 'shock' || mood === 'dread' || mood === 'dumb' ? -9 : 0)));
    const y0 = -54 - lift, arch = 4 - Math.max(inner, 0) * 0.3;
    piece(spline([[sd * 14, y0 + inner], [sd * 36, y0 - arch - 2], [sd * 58, y0 + 2], [sd * 57, y0 + 7], [sd * 36, y0 - arch + 4], [sd * 14, y0 + 6 + inner]], true, 4), NC.hair, { raw: true, lw: 1.6 }); });
  if (o.wrinkle ?? (br > 0.75 ? (br - 0.75) * 4 : 0)) { const wk = Math.min(1, o.wrinkle ?? (br - 0.75) * 4); [-1, 1].forEach(sd => stroke([[sd * 30, -88 - br * 6], [sd * 44, -91 - br * 6], [sd * 56, -87 - br * 6]], '#b98974', 2.4, { a: 0.8 * wk })); }
  pop();
  if ((o.foil ?? 0) > 0) foilHat(o.foilLift ?? 0, t);
  if (o.tears) [-1, 1].forEach(sd => { const ph = (step(t) * 1.2) % 1; stroke([[sd * 34, 24], [sd * 38, 24 + 70 * o.tears]], '#7cc8f2', 7, { a: 0.85 }); piece(spline([[sd * 38, 30 + ph * 60], [sd * 46, 44 + ph * 60], [sd * 38, 54 + ph * 60], [sd * 30, 44 + ph * 60]], true, 5), '#9fd8ff', { raw: true, lw: 1.6 }); });
  if (o.vein) { push(62, -84, o.vein); stroke([[-14, -14], [-4, -4]], '#c8241c', 5); stroke([[14, -14], [4, -4]], '#c8241c', 5); stroke([[-14, 14], [-4, 4]], '#c8241c', 5); stroke([[14, 14], [4, 4]], '#c8241c', 5); pop(); }
  if (o.sweat) { const ph = (step(t) * 0.8) % 1; piece(spline([[118, -40 + ph * 50], [128, -20 + ph * 50], [118, -8 + ph * 50], [108, -20 + ph * 50]], true, 5), '#9fd8ff', { raw: true, lw: 2 }); }
  if (o.hat) o.hat(t);
}

/* рот Никиты для эмоций: shape 'o' | 'grim' | 'snarl' | 'frown' | 'grin'; op — раскрытие (челюсть или речь), talk — открытие от липсинка */
function nikMouth(shape, op, talk, jw) {
  const y = 60 + jw * 0.5, L = NC.line;
  if (shape === 'o') {                                              // удивление: вертикальный овал, губы округлены
    const w = 18 + op * 10, h = 12 + op * 44 + talk * 8;
    const P = ellPts(0, y + h * 0.45, w, h * 0.55 + 4, 0, 24); const path = piece(P, '#3a1414', { raw: true, lw: 3.2 });
    ctx.save(); ctx.clip(path); ctx.fillStyle = '#fbf7ef'; ctx.fillRect(-w, y - 14, w * 2, 12); ctx.fillStyle = '#d4606f'; ctx.beginPath(); ctx.ellipse(0, y + h + 2, w * 0.75, h * 0.28, 0, 0, 6.3); ctx.fill(); ctx.restore(); return;
  }
  if (shape === 'grim' || shape === 'snarl') {                      // оскал: широкий, уголки вниз, видны оба ряда зубов
    const hw = shape === 'grim' ? 40 : 34, g = 4 + op * 36, cd = shape === 'grim' ? 12 : 6, up = shape === 'snarl' ? 7 : 0;
    const P = spline([[-hw, y + cd], [-hw * 0.5, y - 4 - up * 0.3], [0, y - 6], [hw * 0.5, y - 4 - up], [hw, y + cd - up * 0.6], [hw * 0.7, y + g + cd * 0.6], [0, y + g + 6], [-hw * 0.7, y + g + cd * 0.6]], true, 5);
    const path = piece(P, '#3a1414', { raw: true, lw: 3.2 });
    ctx.save(); ctx.clip(path); ctx.fillStyle = '#fbf7ef'; ctx.fillRect(-hw, y - 12, hw * 2, 13 + Math.min(g, 8) * 0.4); ctx.fillRect(-hw, y + g - 1, hw * 2, 16);
    ctx.strokeStyle = 'rgba(28,21,18,0.55)'; ctx.lineWidth = 2 / S; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * hw / 4, y - 10); ctx.lineTo(i * hw / 4, y + 3); ctx.moveTo(i * hw / 4, y + g + 1); ctx.lineTo(i * hw / 4, y + g + 14); ctx.stroke(); }
    ctx.restore(); return;
  }
  if (shape === 'frown') { mouth(0, y + 4, 54, { open: op, round: 0.2 }, { smile: -0.9 }); return; }
  mouth(0, y, 74, { open: Math.max(0.3, op), round: 0 }, { smile: 1 });                // grin
}

function foilHat(lift, t) {                                          // мятая фольга конусом; lift — приподнята над головой
  push(lift * 30, -lift * 120, 1, -lift * 0.25);
  const P = [[-118, -78], [-96, -132], [-52, -180], [-8, -248], [18, -236], [56, -176], [100, -128], [120, -80], [60, -64], [0, -60], [-60, -66]];
  piece(P, '#c9d1d8', { seed: 700, step: 10, edge: 1.6, lw: 3, texA: 0.25, shade: () => {
    const r = rng(701); for (let i = 0; i < 16; i++) { const x = -100 + r() * 200, y = -230 + r() * 160, w = 18 + r() * 30; piece([[x, y], [x + w, y + 6 + r() * 10], [x + w * 0.4, y + 18 + r() * 14]], r() < 0.5 ? '#eef3f6' : '#9ea9b2', { raw: true, line: false, tex: false, a: 0.9 }); }
    for (let i = 0; i < 7; i++) { const x = -90 + r() * 180, y = -200 + r() * 120; stroke([[x, y], [x + 14 + r() * 20, y + 10], [x + 6, y + 24]], '#7d8891', 2, { a: 0.7 }); }
  } });
  piece([[-122, -86], [122, -86], [124, -64], [-124, -64]], '#b7c0c8', { seed: 702, step: 10, lw: 2.6 });
  dot(30, -200, 6, '#ffffff', 0.9); dot(-50, -150, 4, '#ffffff', 0.8);
  pop();
}

/* противогаз на Томе: k 0..1 — надевается сверху вниз; говорит «в маску» (клапан дёргается со звуком) */
function gasMask(k, m) {
  push(0, -(1 - sm(k)) * 260); const op = (m && m.open) || 0;
  [-1, 1].forEach(sd => stroke([[sd * 150, -20], [sd * 175, -110], [sd * 120, -150]], '#2a2a26', 16));             // ремни
  piece(spline([[-150, -80], [0, -112], [150, -80], [170, 20], [120, 110], [0, 138], [-120, 110], [-170, 20]], true, 6), '#5e6b52', { raw: true, lw: 3.2, shade: () => {
    piece(spline([[-120, -60], [0, -86], [120, -60], [110, -30], [-110, -30]], true, 5), '#6f7d61', { raw: true, line: false }); } });
  [-1, 1].forEach(sd => { ellP(sd * 58, -22, 50, 50, '#2a2a26', { seed: 60 + sd, lw: 3 }); ellP(sd * 58, -22, 40, 40, 'rgba(170,220,200,0.55)', { raw: true, lw: 2, tex: false });
    dot(sd * 58, -18, 14, '#0a0806', 0.85); dot(sd * 58 - 16, -40, 8, '#ffffff', 0.9); });
  push(0, 92 + op * 6); rectP(-38, -20, 76, 44, '#3a3f36', { seed: 62, lw: 2.6 }); ellP(0, 60, 52, 52, '#4a5244', { seed: 63, lw: 3, shade: () => { for (let i = -2; i <= 2; i++) stroke([[i * 16, 30], [i * 16, 90]], '#2e332a', 4); } });
  ellP(0, 2, 20, 12 + op * 8, '#1c1512', { seed: 64, lw: 2 }); pop();
  pop();
}
/* кисть Никиты в мировых координатах с учётом ограничения длины руки (для предмета в руке) */
function nikHand(P, a) { let [hx, hy] = a; const sd = hx >= 0 ? 1 : -1, sh = [sd * 80, 112], dx = hx - sh[0], dy = hy - sh[1], L = Math.hypot(dx, dy);
  if (L > 205) { hx = sh[0] + dx * 205 / L; hy = sh[1] + dy * 205 / L; } return [P.x + hx * P.s, P.y + hy * P.s]; }

/* спираль гипноза (глаза Тома и попугая): r — радиус, a — поворот, k 0..1 — насыщенность */
function hypnoSpiral(cx, cy, r, a, k, col) {
  ctx.save(); ctx.globalAlpha *= clamp(k); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, r * 0.13) / S; ctx.beginPath();
  for (let i = 0; i <= 90; i++) { const u = i / 90, ang = a + u * Math.PI * 6, rr = r * u; const x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
}
