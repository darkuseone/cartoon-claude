/* Общее для обложек длинных роликов: крупные буквы с обводкой, лучи, линии скорости, взрыв. */
frame = frame25; const CUE = {}, SHAKES = [], EP = { noSub: () => true }, GRADE = { sat: 1.28, con: 1.08, bri: 1.04 };
Object.assign(ST, { NIKX: 640, NIKS: 1, NY: 400, TOMP: { x: 0, y: 0, s: 1 }, TOP: 0 });
const SHOTS = [[0, 'cover']];
/* надпись: чёрная обводка + белая кромка, наклон */
const BIG = (s, x, y, size, col, maxW, rot = 0, ow = 46) => { push(x, y, 1, rot); ctx.save(); ctx.font = `900 ${size}px Inter, "Arial Black", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const k = Math.min(1, maxW / ctx.measureText(s).width); ctx.scale(k, 1); ctx.lineJoin = 'round'; ctx.miterLimit = 2; ctx.fillStyle = ctx.strokeStyle = '#12080c'; ctx.lineWidth = ow; ctx.strokeText(s, 0, 0); ctx.strokeText(s, 9, 15); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); pop(); };
/* лучи из точки и линии скорости вверх */
const hot = (x, y, a, b) => { rectP(-100, -100, 2120, 1280, a, { seed: 8100, line: false }); for (let i = 0; i < 20; i++) { const q = i * 0.31416; piece([[x, y], [x + 2300 * Math.cos(q), y + 2300 * Math.sin(q)], [x + 2300 * Math.cos(q + 0.157), y + 2300 * Math.sin(q + 0.157)]], b, { raw: true, line: false, tex: false }); } };
const speed = (n, col, sd = 1) => { for (let i = 0; i < n; i++) { const r = rng(sd * 100 + i), x = 1920 * r(), y = 1080 * r(), h = 200 + 340 * r(), w = 8 + 13 * r(); piece([[x - w, y + h], [x, y], [x + w, y + h]], col, { raw: true, line: false, tex: false }); } };
const boom = (x, y, r, c1, c2) => { const st = (R, c, lw) => { const P = []; for (let i = 0; i < 28; i++) { const a = i * 0.2244, q = i % 2 ? 0.56 : 0.85 + 0.3 * rng(77 + i)(); P.push([x + R * q * Math.cos(a), y + R * q * Math.sin(a)]); } piece(P, c, { raw: true, lw }); }; st(r, c1, 10); st(r * 0.62, c2, 0.1); };
