/* Герои БОКОМ (12.2026, просьба владельца: «тело в бок, лицо можно в камеру — как в „Южном парке“; пусть действительно бежит; Том пусть ходит»).
   nikitaSide — Никита в профиль, лицо в три четверти, настоящий цикл бега/шага (опорная стопа едет вместе с лентой/полом, колено сгибается); fat — живот.
   tomSide — Том на четырёх лапах: идёт, стоит, лежит, трогает лапой. Оба смотрят вправо, flip — влево. Масштабы те же, что у nikita/tom. */

/* две кости: таз→колено→стопа (или плечо→локоть→кисть). dir +1 — сустав вперёд, −1 — назад. Не растягивается. */
function ik2(a, b, l1, l2, dir) { let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; const m = l1 + l2 - 1; if (d > m) { dx *= m / d; dy *= m / d; d = m; } d = Math.max(d, Math.abs(l1 - l2) + 6);
  const c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), an = Math.atan2(dy, dx) - dir * Math.acos(c); return { j: [a[0] + Math.cos(an) * l1, a[1] + Math.sin(an) * l1], e: [a[0] + dx, a[1] + dy] }; }
/* конечность из двух сегментов: общий контур без «узла» на сгибе (сначала контуры, потом заливка поверх) */
function limb2(a, j, b, w0, w1, w2, col, seed, shade) {
  const seg = (p, q, u, v) => { const an = Math.atan2(q[1] - p[1], q[0] - p[0]) + 1.5708, c = Math.cos(an) / 2, d = Math.sin(an) / 2; return [[p[0] + c * u, p[1] + d * u], [q[0] + c * v, q[1] + d * v], [q[0] - c * v, q[1] - d * v], [p[0] - c * u, p[1] - d * u]]; };
  const A = seg(a, j, w0, w1), B = seg(j, b, w1, w2), J = ellPts(j[0], j[1], w1 / 2, w1 / 2, 0, 18);
  [A, B, J].forEach((P, i) => piece(P, col, { raw: true, lw: 5.2, tex: false })); [A, B, J].forEach((P, i) => piece(P, col, { raw: true, line: false })); if (shade) shade(); }
function keyed(K, u) { let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++; const A = K[i], B = K[i + 1], k = sm((u - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, q) => lerp(v, B[q + 1], k)); }
const RUN_STANCE = 0.4, RUN_HALF = 88;                                 // доля цикла на опоре, полшага
const RUN_SWING = [[0, -88, 0, 0.55], [0.2, -112, -62, 1.15], [0.42, -62, -108, 1.0], [0.64, 34, -86, 0.35], [0.84, 104, -44, -0.25], [1, 88, 0, -0.22]];   // мах: [доля, x, y, наклон стопы]
const WALK_SWING = [[0, -88, 0, 0.45], [0.3, -60, -34, 0.5], [0.65, 40, -30, 0], [1, 88, 0, -0.2]];
/* путь ленты/пола за один цикл — чтобы опорная стопа не скользила: лента = phase * runTravel(s) */
const runTravel = (s = 1, walk = false) => 2 * RUN_HALF * s * (walk ? 0.62 : 1) / (walk ? 0.6 : RUN_STANCE);
function footAt(ph, walk) { const u = ((ph % 1) + 1) % 1, st = walk ? 0.6 : RUN_STANCE, k = walk ? 0.62 : 1;
  if (u < st) { const q = u / st; return [lerp(88, -88, q) * k, 0, q > 0.7 ? 0.5 * (q - 0.7) / 0.3 : 0]; } const [x, y, a] = keyed(walk ? WALK_SWING : RUN_SWING, (u - st) / (1 - st)); return [x * k, y, a]; }

/* o: x y s t flip | gait 'run'|'walk'|'stand' | ph — фаза цикла (1 = два шага) | fat 0..1 | lean | turn (0.9) | hold [x,y] — ближняя кисть, holdF — дальняя (от центра головы), иначе машет в такт
      inHand(x,y) / inHandF(x,y) — нарисовать предмет в кисти | blur 0..1 — «колесо» ног на большой скорости | лицо — как у nikita (EN.*) */
function nikitaSide(o) {
  const s = o.s ?? 1, f = o.fat ?? 0, ph = o.ph ?? 0, g = o.gait || 'run', run = g === 'run', still = g === 'stand';
  const sink = still ? 0 : run ? 26 - 16 * Math.abs(Math.sin(ph * 6.283 * 1 - 0.5)) : 8 - 5 * Math.abs(Math.sin(ph * 6.283)), GY = 486;
  push(o.x, o.y, s, o.rot || 0, o.flip ? -1 : 1);
  const hip = [-6, 318 + sink], leg = (p, near, a = 1) => { const F = still ? [near ? 14 : -16, 0, 0] : footAt(p, !run), ank = [hip[0] + F[0], GY + F[1]], K = ik2([hip[0] + (near ? 2 : -2), hip[1]], ank, 88, 86, 1), J = near ? NC.jeans : mix(NC.jeans, '#000000', 0.28);
    ctx.save(); ctx.globalAlpha *= a;
    push(K.e[0], K.e[1], 1, F[2]); blobP([[-24, -10], [14, -12], [52, 4], [58, 20], [-26, 22], [-32, 6]], near ? NC.shoe : mix(NC.shoe, '#000000', 0.18), { seed: 1162 + near, lw: 2.6 }); stroke([[-28, 17], [56, 16]], '#c9c4b8', 4); if (near) for (let q = 0; q < 3; q++) stroke([[12 + q * 10, -6 + q * 4], [22 + q * 10, -10 + q * 5]], '#9a958a', 2.4); pop();
    limb2([hip[0], hip[1] - 6], K.j, K.e, 80 + 10 * f, 58, 44, J, 1160 + near, () => { if (near) stroke([[hip[0] + 8, hip[1] + 24], [K.j[0] + 8, K.j[1]], [lerp(K.j[0], K.e[0], 0.8) + 4, lerp(K.j[1], K.e[1], 0.8)]], mix(NC.jeans, '#ffffff', 0.25), 2.4, { a: 0.7 }); }); ctx.restore(); };
  const SW = still ? 0 : (run ? 0.95 : 0.4) * Math.cos((ph + 0.02) * 6.283), lean = (o.lean ?? (run ? 0.13 : 0.02));
  const shd = [-10, 132], arm = (near) => { const h = near ? o.hold : o.holdF, a = (near ? -SW : SW), bendF = run ? 1.55 : 0.35; let el, hd;
    if (h) { const K = ik2(shd, h, 88, 86, -1); el = K.j; hd = K.e; } else { el = [shd[0] + Math.sin(a) * 82, shd[1] + Math.cos(a) * 82]; hd = [el[0] + Math.sin(a + bendF) * 74, el[1] + Math.cos(a + bendF) * 74]; }
    const C = near ? NC.hood : NC.hoodD, an = Math.atan2(hd[1] - el[1], hd[0] - el[0]);
    const thing = near ? o.inHand : o.inHandF; if (thing) thing(hd[0], hd[1], an);
    limb2(shd, el, hd, 58, 50, 42, C, 1180 + near); if (near) ellP(shd[0], shd[1] + 2, 27, 27, C, { seed: 1188, line: false });
    push(hd[0], hd[1], 1, an - Math.PI / 2); piece([[-25, -16], [25, -16], [25, 2], [-25, 2]], near ? NC.hoodD : mix(NC.hoodD, '#000000', 0.15), { seed: 1186 + near, step: 10, lw: 2.2 }); hand('fist', 1, o); pop(); };
  const jb = jig(1151); push(jb[0], jb[1], 1, jb[2]);
  if (o.blur) [0.12, 0.24].forEach((d, i) => { leg(ph + 0.5 - d, 0, 0.3 * o.blur * (1 - i * 0.25)); leg(ph - d, 0, 0.3 * o.blur * (1 - i * 0.25)); });
  leg(ph + 0.5, 0); leg(ph, 1);
  push(hip[0], hip[1], 1, lean); push(-hip[0], -318);                 // корпус наклоняется от таза
  arm(false);
  const bb = still ? 0 : Math.sin(ph * 12.566 - 1.2) * 7 * f, B = f;
  rectP(-24, 78, 46, 34, NC.skinD, { seed: 1169, lw: 2 });
  piece(spline([[-26, 92], [-74, 96], [-88, 128], [-62, 146], [-30, 128]], true, 6), NC.hoodD, { seed: 1170 });                                     // капюшон за спиной
  if (f > 0.1) blobP([[-40, 300], [30 + 80 * B, 292 + bb], [56 + 78 * B, 318 + bb * 1.3], [20 + 60 * B, 350 + bb * 1.2], [-40, 344]], NC.skin, { seed: 1171, shade: () => dot(48 + 66 * B, 330 + bb * 1.2, 4, NC.skinD) });   // голый живот из-под худи
  const body = [[-8, 90], [32, 96], [52, 140], [58 + 58 * B, 196 + bb * 0.4], [64 + 84 * B, 254 + bb], [48 + 74 * B, 306 + bb * 1.1], [10 + 30 * B, 330 + bb * 0.4], [-58, 334], [-74 - 6 * B, 250], [-70, 160], [-46, 104]];
  blobP(body, NC.hood, { seed: 1172, step: 18, shade: () => {
    piece([[-90, 90], [-52, 100], [-46, 220], [-30, 340], [-100, 340]], NC.hoodD, { seed: 1175, line: false, a: 0.5 });
    stroke(spline([[-64, 322], [8 + 30 * B, 318 + bb * 0.4], [52 + 74 * B, 292 + bb]], false, 6), NC.hoodD, 5);
    stroke([[18 + 30 * B, 250 + bb], [40 + 40 * B, 288 + bb]], NC.hoodD, 6); stroke([[24 + 30 * B, 248 + bb], [46 + 40 * B, 285 + bb]], mix(NC.hood, '#ffffff', 0.25), 2.4);   // прорезной карман
    ellP(30 + 62 * B, 212 + bb * 0.7, 26, 12, mix(NC.hood, '#ffffff', 0.28), { seed: 1173, line: false, rot: 0.5, a: 0.7 });
    push(30 + 14 * B, 176 + bb * 0.3, 1, 0, 0.72); ellP(0, 0, 22, 22, '#f6efe0', { seed: 1176, lw: 1.8 }); [[-8, -6], [0, -10], [8, -6]].forEach(([x, y]) => dot(x, y, 3.2, NC.hoodD)); dot(0, 6, 6, NC.hoodD); pop(); } });
  const fl = still ? 0 : Math.sin(ph * 12.566) * 9; stroke([[36, 106], [50 + fl * 0.4, 126], [48 + fl, 146]], '#f4f1ea', 4); rectP(43 + fl, 142, 10, 16, '#f4f1ea', { lw: 1.6, seed: 1174 });
  const jh = jig(1152), q = o.squash ?? 1; push(12 + jh[0], jh[1] + (o.bob ?? 0) + 110 * (1 - q), 1, jh[2] + (o.tilt || 0) - lean * 0.75, 1 / Math.sqrt(q), q); nikHead({ ...o, turn: o.turn ?? 0.9 }); pop();
  arm(true);
  if (o.sweatFly) for (let i = 0; i < 4; i++) { const k = ((o.t ?? 0) * 1.6 + i * 0.27) % 1; push(-110 - k * 120, -30 + i * 26 - Math.sin(k * 3.1) * 40, 1 - k * 0.5, -1.2); piece(spline([[0, -16], [10, 4], [0, 14], [-10, 4]], true, 5), '#9fd8ff', { raw: true, lw: 1.8 }); pop(); }
  pop(); pop(); pop(); pop();
}

/* Том на четырёх лапах. x, y — точка на опоре под серединой тела. o: s t flip | ph — фаза шага, walk 0..1 | lie 0..1 — лежит буханкой | swipe 0..1 + swX, swY — ближняя передняя лапа вперёд (от точки опоры)
   | tailUp 0..1 | headX, headY, tilt, turn | лицо — как у tom (ET.*). Путь за цикл — tomTravel(s). */
const TOM_HALF = 46, tomTravel = (s = 0.62) => 2 * TOM_HALF * s / 0.62;
function tomSide(o) {
  const t = o.t ?? 0, s = o.s ?? 0.62, w = o.walk ?? 0, L = sm(o.lie ?? 0), ph = o.ph ?? 0, by = -178 + 74 * L + w * Math.abs(Math.sin(ph * 6.283)) * -7, D = mix(TC.fur, '#000000', 0.16);
  push(o.x, o.y, s, o.rot || 0, o.flip ? -1 : 1);
  const foot = (p) => { const u = ((p % 1) + 1) % 1; if (u < 0.62) return [lerp(TOM_HALF, -TOM_HALF, u / 0.62) * w, 0]; const k = (u - 0.62) / 0.38; return [lerp(-TOM_HALF, TOM_HALF, sm(k)) * w, -40 * Math.sin(k * 3.14) * w]; };
  const leg = (x, p, near, front) => { if (L > 0.6) { if (near) ellP(x + (front ? 44 : 10), -20, 56, 24, TC.light, { seed: 1240 + front, lw: 2.6 }); return; }
    const F = foot(p), sw = front && near ? sm(o.swipe ?? 0) : 0, top = [x, by + 40], e = [lerp(x + F[0] + 6, o.swX ?? 300, sw), lerp(-20 + F[1], o.swY ?? -150, sw)];
    const dx = e[0] - top[0], dy = e[1] - top[1], d = Math.hypot(dx, dy), m = 190; if (d > m) { e[0] = top[0] + dx * m / d; e[1] = top[1] + dy * m / d; }
    const tb = tube([top, [lerp(top[0], e[0], 0.5) + (front ? 6 : -14) * (1 - sw), lerp(top[1], e[1], 0.5)], [e[0] - 4, e[1]]], front ? 74 : 92, 52);
    piece(tb.pts, near ? TC.fur : D, { raw: true, seed: 1230 + near + front * 2, lw: 2.6, shade: () => { for (let i = 1; i < 3; i++) { const a = tb.axis[Math.floor(tb.axis.length * (0.35 + i * 0.18))]; stroke([[a[0] - 34, a[1]], [a[0] + 34, a[1] + 3]], TC.stripe, 8, { a: near ? 1 : 0.6 }); } } });
    if (near && sw < 0.5) { ellP(x - 2, by + 34, front ? 46 : 62, front ? 34 : 46, TC.fur, { seed: 1244 + front, line: false }); if (!front) stroke(spline([[x - 58, by + 66], [x - 62, by + 26], [x - 30, by - 8], [x + 20, by - 6], [x + 52, by + 28]], false, 6), TC.line, 2.6, { a: 0.75 }); }
    ellP(e[0] + 8, e[1] + 4, 38, 22, near ? TC.light : mix(TC.light, '#000000', 0.14), { seed: 1236 + near + front * 2, lw: 2.6 }); if (near) [-1, 0, 1].forEach(k => stroke([[e[0] + 18 + k * 12, e[1] - 4], [e[0] + 20 + k * 12, e[1] + 14]], TC.line, 2.2)); };
  const tu = sm(o.tailUp ?? 1), sw = Math.sin(step(t) * 2.4) * 16, tl = tube(tu > 0.5 ? [[-176, by - 6], [-232, by - 60], [-236 + sw * 0.3, by - 150], [-214 + sw, by - 226]] : [[-170, by + 30], [-236, by + 70], [-292, by + 84 + sw * 0.4], [-336, by + 52 + sw]], 50, 36);
  leg(-112, ph + 0.5, 0, 0); leg(112, ph + 0.25, 0, 1);
  piece(tl.pts, TC.fur, { raw: true, seed: 1241, lw: 2.6, shade: () => { for (let i = 1; i < 5; i++) { const n = tl.axis.length, k = Math.floor(n * i / 5), a = tl.axis[k], b = tl.axis[Math.min(n - 1, k + 1)], an = Math.atan2(b[1] - a[1], b[0] - a[0]) + 1.57; stroke([[a[0] - Math.cos(an) * 30, a[1] - Math.sin(an) * 30], [a[0] + Math.cos(an) * 30, a[1] + Math.sin(an) * 30]], TC.stripe, 10); } const e = tl.axis[tl.axis.length - 1]; ellP(e[0], e[1], 24, 24, TC.light, { seed: 1248, line: false }); } });
  const jb = jig(1211); push(jb[0], by + jb[1], 1, jb[2]);
  blobP([[-196, 6], [-168, -74], [-80, -104], [30, -92], [128, -96], [186, -40], [184, 40], [120, 92], [10, 112], [-110, 104], [-184, 72]], TC.fur, { seed: 1242, shade: () => {
    piece([[-210, 30], [200, 40], [190, 130], [-200, 130]], mix(TC.fur, TC.stripe, 0.18), { seed: 1249, line: false, a: 0.5 });
    blobP([[-120, 100], [0, 78], [130, 62], [190, 20], [210, 120], [0, 140]], TC.light, { seed: 1243, line: false });
    [[-128, -100, -140, -34], [-84, -110, -92, -30], [-40, -108, -44, -26], [4, -104, 4, -32], [48, -104, 52, -36]].forEach(v => stroke([[v[0], v[1]], [v[2], v[3]]], TC.stripe, 13)); stroke([[-150, 40], [-104, 20]], TC.stripe, 11); stroke([[-140, 72], [-92, 54]], TC.stripe, 11); } }); pop();
  leg(-104, ph, 1, 0); leg(118, ph + 0.75, 1, 1);
  const jh = jig(1212); push((o.headX ?? 178) + jh[0], (o.headY ?? by - 112 + 26 * L) + (o.bob ?? 0) + w * Math.sin(ph * 12.566) * 4 + jh[1], 0.95, jh[2] + (o.tilt || 0)); tomHead({ ...o, turn: o.turn ?? 0.7 }); pop();
  pop();
}
