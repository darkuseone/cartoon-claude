/* Лист боковых поз (design/side/): t=0.5 — бег Никиты по фазам, t=1.5 — Том на четырёх лапах. Пересобрать: tools/make.sh side_sheet snap 0.5,1.5 */
const CUE = {}, SHAKES = [], EP = { title: ['', ''], cens: {}, hot: /^$/, hideMat: Object.keys(LN).map(k => [k, '', -9]) };
const SHOTS = [[0, 'nik'], [1, 'tom']];
function cellS(i, cols, w, h, name, fn) { push(20 + w / 2 + (i % cols) * w, 40 + h / 2 + Math.floor(i / cols) * h); rectP(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, '#f2ead8', { seed: 1300 + i }); fn(); txt(name, 0, h / 2 - 34, 28, { font: 'Inter Black', col: '#1c1512', maxW: w - 40 }); pop(); }
const SH = {
  nik(t) { bg('#2a3a3e', 1); const F = [EN.proud, EN.panic, EN.eureka, EN.dread, EN.outrage, EN.smug];
    for (let i = 0; i < 6; i++) cellS(i, 3, 346, 600, 'бег ' + (i / 6).toFixed(2), () => { stroke([[-160, 215], [160, 215]], '#6a5a4a', 5); nikitaSide({ x: -10, y: -150, s: 0.72, t: 0.4 + i, ph: i / 6, fat: 0.9, ...F[i] }); });
    cellS(6, 3, 346, 600, 'худой, шаг', () => nikitaSide({ x: 0, y: -150, s: 0.72, t: 0.4, ph: 0.1, gait: 'walk', fat: 0, ...EN.naive })); cellS(7, 3, 346, 600, 'стоит', () => nikitaSide({ x: -10, y: -150, s: 0.72, t: 0.4, gait: 'stand', fat: 1, hold: [90, 200], ...EN.sad })); cellS(8, 3, 346, 600, 'скорость 30', () => nikitaSide({ x: 0, y: -150, s: 0.72, t: 0.4, ph: 0.7, fat: 1, blur: 1, sweatFly: 1, ...EN.panic })); },
  tom(t) { bg('#2a3a3e', 1); const G = [['идёт 0.0', { walk: 1, ph: 0 }], ['идёт 0.25', { walk: 1, ph: 0.25, ...ET.smug }], ['идёт 0.5', { walk: 1, ph: 0.5 }], ['идёт влево', { walk: 1, ph: 0.75, flip: true, ...ET.sneaky }], ['трогает лапой', { swipe: 1, swX: 300, swY: -110, tailUp: 0, ...ET.hunt }], ['лежит', { lie: 1, tailUp: 0, ...ET.yawn }]];
    G.forEach(([n, o], i) => cellS(i, 2, 520, 460, n, () => { stroke([[-240, 150], [240, 150]], '#6a5a4a', 5); tomSide({ x: -20, y: 150, s: 0.8, t: 0.4, lid: 0.45, ...o }); }));
    cellS(6, 2, 520, 460, 'две лапы', () => tom({ x: 0, y: -90, s: 0.6, t: 0.4, ...ET.deadpan, paw: 1, paw2: 1, pawX: 215, pawY: 120, paw2X: 190, paw2Y: 170 })); cellS(7, 2, 520, 460, 'хвост в другую сторону', () => tom({ x: 0, y: -90, s: 0.6, t: 0.4, ...ET.smug, tailFlip: 1, paw: 1 })); }
};
