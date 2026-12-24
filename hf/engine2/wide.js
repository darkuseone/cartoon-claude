/* Горизонтальный кадр 1920×1080 (длинные ролики для YouTube). Включается, когда W > H; вертикальные серии не затрагивает.
   Субтитры — одной строкой внизу (y 1005), до 34 знаков; заголовок первого плана не рисуется; slamW / ransW — вырезки по центру кадра. */
const WIDE_ON = W > H;
const WGROUPS = (() => { const out = []; for (const ln of LINES) { const ws = ln.words.map((w, i, a) => a[i + 1]?.w === '—' ? { ...w, w: w.w + ' —' } : w).filter(w => w.w !== '—'), gs = []; let cur = []; const flush = () => { if (cur.length) gs.push({ sp: ln.speaker, key: ln.key, words: cur }); cur = []; };
  for (const w of ws) { const len = cur.reduce((n, x) => n + x.w.length + 1, 0) + w.w.length; if (cur.length >= 6 || len > 34) flush(); cur.push(w); if (/[.!?…:]$/.test(w.w) && cur.reduce((n, x) => n + x.w.length + 1, 0) > 11) flush(); } flush();
  gs.forEach((g, i) => { g.s = g.words[0].s - 0.05; g.e = i + 1 < gs.length ? gs[i + 1].words[0].s - 0.05 : ln.end + 0.25; }); out.push(...gs); } return out; })();
function hudWide(t) {
  if (typeof hudExtra === 'function') hudExtra(t); if (EP.noSub && EP.noSub(t)) return;
  const g = WGROUPS.find(x => t >= x.s && t < x.e); if (!g) return;
  for (const [key, start, t0] of (EP.hideMat || [])) if (g.key === key && t > t0 - 0.05 && g.words.some(w => w.w.startsWith(start))) return;
  const size = 58, y = 1006, cens = EP.cens || {}; ctx.save(); ctx.font = `900 ${size}px Inter`; const words = g.words.map(w => (cens[w.w] || w.w).toUpperCase()), sp = ctx.measureText(' ').width * 1.1, wd = words.map(w => ctx.measureText(w).width), tw = wd.reduce((a, b) => a + b, 0) + sp * (words.length - 1); ctx.restore();
  const k = Math.min(1, 1560 / tw) * (0.94 + 0.06 * popK(t, g.s, 0.15)); let x = -tw / 2; push(CX, y, 1);
  words.forEach((w, i) => { const on = t >= g.words[i].s - 0.03, bare = g.words[i].w.replace(/[,!?.…:«»]/g, ''), mat = !!cens[g.words[i].w], col = mat ? '#ff4a3a' : EP.hot && EP.hot.test(bare) ? '#ffd23a' : g.sp === 'tom' ? '#ffffff' : g.sp === 'nikita' ? '#bfe6ff' : '#ffd0e4';
    txt(w, (x + wd[i] / 2) * k, 0, size * k, { font: 'Inter', weight: 900, col: on ? col : 'rgba(255,255,255,0.55)', stroke: 13, sc: '#120d0b' }); x += wd[i] + sp; }); pop();
}
if (WIDE_ON) hudFrame = hudWide;
const ransW = (s, x, y, size, seed, o = {}) => ransom(s, x, y, size, seed, { maxW: 1700, ...o });
function slamW(word, t, t0, seed, x = CX, y = 200, size = 170, rot = -0.04, maxW = 1700) { if (t > t0) { push(x, y, 1, rot); ransom(word, 0, 0, size, seed, { reveal: pr(t, t0, t0 + 0.2), pop: true, maxW }); pop(); } }
function vigW(col = 'rgba(20,14,40,0.5)') { ctx.save(); const g = ctx.createRadialGradient(CX, CY, 380, CX, CY, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, col); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); }
/* вставка: фон (дальше) + карточки/механизм */
const insW = (bgFn, fn, o = {}) => (t, u) => { cam25(CX, CY, (typeof o.z === 'function' ? o.z(t, u) : o.z ?? 1) + 0.012 * Math.sin(t * 0.8), { hand: 0.5, shake: shakeAt(t), dof: 3, ...o.cam }); plane(0, 1.2, () => bgFn(t, u)); plane(1, 1.0, () => fn(t, u)); };
/* подпись-ярлык с выскакиванием: tagW(t, t0, x, y, текст, цвет, rot, size) */
function tagW(t, t0, x, y, s, col = '#ffe04a', rot = 0, size = 40) { if (t < t0) return; push(x, y, popK(t, t0, 0.3), rot); ctx.save(); ctx.font = `900 ${size / S}px Inter Black`; const w = ctx.measureText(s).width; ctx.restore(); card(0, 0, w + size * 1.3, size * 1.8, 0, hsh(s.length, x | 0), col); IB(s, 0, 2, size); pop(); }
/* толстая стрелка */
function arrW(x0, y0, x1, y1, col = '#e8344a', w = 16) { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); push(x0, y0, 1, a); piece([[0, -w / 2], [L - w * 1.8, -w / 2], [L - w * 1.8, -w * 1.4], [L, 0], [L - w * 1.8, w * 1.4], [L - w * 1.8, w / 2], [0, w / 2]], col, { raw: true, lw: 3 }); pop(); }
/* текст в мировых координатах: растёт вместе с камерой (txt/IB — всегда экранные px) */
function TX(s, x, y, size, col = '#1c1512', maxW, o = {}) {
  ctx.save(); const f = z => `${o.weight ?? 900} ${z}px ${o.font || 'Inter Black'}`; ctx.font = f(size); ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; let w = ctx.measureText(s).width;
  if (maxW && w > maxW) { size *= maxW / w; ctx.font = f(size); w = maxW; } ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  { const x0 = o.align === 'left' ? 0 : o.align === 'right' ? -w : -w / 2; FIT.txts.push({ s, i: FIT.n++, b: scrBox(x0, -size * 0.38, x0 + w, size * 0.38) }); }
  ctx.globalAlpha *= o.a ?? 1; if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke; ctx.strokeStyle = o.sc || '#120d0b'; ctx.strokeText(s, 0, 0); } ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); return w; }
/* ярлык в мировых координатах */
function tagP(t, t0, x, y, s, col = '#ffe04a', rot = 0, size = 40, ink = '#1c1512') { if (t < t0) return; push(x, y, popK(t, t0, 0.3) || 0.001, rot); ctx.save(); ctx.font = `900 ${size}px Inter Black`; const w = ctx.measureText(s).width; ctx.restore(); card(0, 0, w + size * 1.2, size * 1.75, 0, hsh(s.length, x | 0), col); TX(s, 0, size * 0.05, size, ink); pop(); }
