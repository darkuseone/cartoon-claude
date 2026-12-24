# API движка engine2 и декораций (сгенерировано tools/gen_refs.py — не править руками)

Сигнатуры и комментарии. Перед вызовом незнакомой функции — `grep -n "function имя" <файл>` и прочитать 5–10 строк.

## hf/engine2/engine.js
- `rng(seed)`
- `hsh(...v)`
- `clamp(x, a = 0, b = 1)`
- `lerp(a, b, k)`
- `sm(k)`
- `eo(k)`
- `eio(k)`
- `pr(t, a, b)`
- `popK(t, t0, d = 0.3)`
- `hexA(hex, a)`
- `mix(h1, h2, k)`
- `step(t, fps = 12)` — стоп-моушен: движение ступеньками
- `push(x, y, s = 1, r = 0, fx = 1, sy = 1)`
- `pop()`
- `cam(cx, cy, z, rot = 0, shake = 0)`
- `jig(key, amt = 1)`
- `spline(cp, closed = true, n = 8)`
- `pathOf(pts, close = true)`
- `bbOf(pts)`
- `ellPts(cx, cy, rx, ry, rot = 0, n = 40)`
- `resampleN(pts, N)`
- `morphPts(A, B, k)`
- `cut(pts, seed, stepPx = 16, amt = 1.1)`
- `tube(cl, w0, w1)` — трубка по осевой (рукава, хвост, лапы)
- `piece(pts, col, o = {})`
- `blobP(cp, col, o = {})`
- `ellP(cx, cy, rx, ry, col, o = {})`
- `rectP(x, y, w, h, col, o = {})`
- `stroke(pts, col, w, o = {})` — маркер/фломастер: линия с концами-закруглениями
- `dot(x, y, r, col, a = 1)`
- `layer(fn, o = {})`
- `scrBox(x0, y0, x1, y1)`
- `fitCheck(tol = 6)` — → [{s, over}] — текст, центр которого в плашке, а край выходит за неё
- `txt(s, x, y, size, o = {})`
- `ransom(s, x, y, size, seed, o = {})`
- `tape(x, y, w, rot, seed)`
- `pin(x, y, col = '#d8342c')`

## hf/engine2/props.js
- `lightmap(amb, fn)`
- `radial(x, y, r, col, a = 1)`
- `cone(x0, y0, x1, y1, w, col, a = 1)` — луч фонарика
- `glowAdd(x, y, r, col, a = 1)`
- `clockP(x, y, r, h, m, sec)`
- `clicheFrame(x, y, s, t)` — «котик с блюдечком» в рамке на стене (клише)
- `hallway(t, o = {})`
- `litterFront(o = {})`
- `cork()` — пробковая доска
- `card(x, y, w, h, rot, seed, col = '#f6f1e4')`
- `kittenCut(x, y, s, t)` — котёнок-вырезка (большая голова, маленькое тело)
- `scissors(x, y, s, t, o = {})` — лактаза: ножницы с глазами
- `cube(x, y, s, seed, col = '#fbfaf5')`
- `sugarPair(x, y, s, split, seed)` — лактоза: два кубика на скотче; split — разрезаны
- `bacterium(x, y, s, t, seed, chew = true)`
- `drop(x, y, s, seed)`
- `bubble(x, y, r, seed)`
- `gutBoard(t, o = {})` — разрез живота: розовая бумажная кишка петлями
- `roofInsert(t, k)` — «все коты орут в три ночи»
- `sepiaPhoto(x, y, s, rot, t, o = {})` — «деревня»: старое фото-коллаж
- `villageCat(lick)` — кот сбоку тянется к ведру (сепия)
- `tv(x, y, s, t, seed, o = {})` — телевизор с клише-котиком
- `personIcon(x, y, s, col, seed)`
- `stampX(x, y, s, k)`
- `check(x, y, s, k)`
- `glassP(x, y, s, fill, o = {})`
- `cartonP(x, y, s, rot = 0)`
- `polaroid(x, y, s, rot, t, label)` — «вчера»: голова Тома в стакане
- `diploma(x, y, s, rot, tear)` — «диетолог» — рвётся пополам
- `phoneCut(x, y, s, rot, o = {})` — телефон-вырезка покрупнее; o.dead, o.rice, o.drip, o.screen(fn)
- `moneyStack(x, y, s, t, t0)`

## hf/engine2/common.js
- `Wd(k, i)`
- `ex(t, list, d = 0.08)`
- `ck(t, K)`
- `talk(who, t)`
- `shakeAt(t)`
- `slideIn(u, fn)` — вставка «въезжает» карточкой
- `bg(col, seed = 2999)`
- `label(x, y, s, w, col = '#f4e6a8', rot = 0.03, size = 46)` — ширина — по реальному тексту
- `slam(word, t, t0, seed, y = 330, size = 150, rot = -0.04)`
- `shotAt(t)`
- `frame(t)`
- `hudFrame(t)`
- `post(t, o)` — сочность: серия объявляет const GRADE

## hf/engine2/chars.js
- `mouthAt(who, t)`
- `blinkAt(t, seed)`
- `mouth(x, y, w, m, o = {})`
- `tom(o)`
- `tomBody(o)`
- `tomPaw(o)` — поднятая правая лапа подушечками к зрителю («щас объясню»)
- `tomHead(o)`
- `nikita(o)`
- `nikLegs(o)`
- `nikBody(o)`
- `glassAt(cx, cy, rg, f, o = {})`
- `nikArms(o)`
- `hand(pose, sd, o)`
- `nikHead(o)`
- `nikMouth(shape, op, talk, jw)`
- `foilHat(lift, t)` — мятая фольга конусом; lift — приподнята над головой
- `gasMask(k, m)`
- `nikHand(P, a)`
- `hypnoSpiral(cx, cy, r, a, k, col)`

## hf/engine2/side.js
- `ik2(a, b, l1, l2, dir)`
- `limb2(a, j, b, w0, w1, w2, col, seed, shade)`
- `keyed(K, u)`
- `runTravel(s = 1, walk = false)`
- `footAt(ph, walk)`
- `nikitaSide(o)`
- `tomSide(o)`

## hf/engine2/stage.js
- `stTom(t, tomO = {})`
- `stPaw(px, py, side = 1)`
- `stNik(t, n = {})`
- `stScene(t, tomO, nikO, o = {})`
- `stShare(t, t0, t1, line2, seed, size = 66)`
- `vignette(col = 'rgba(30,14,0,0.5)`
- `popCard(t, t0, x, y, w, h, rot, seed, col, fn)`
- `dizzy(x, y, t, a = 1)`
- `lumpP(x, y, s = 1)`

# Декорации и вставки серий (копировать и менять, а не писать с нуля)

## hf/episodes/ep02/set.js — Эп. 2 «Телефоны нас слушают?» — декорация (гостиная ночью) и вставки-коллажи.
- `livingRoom(t, o = {})`
- `sofaBack()`
- `sofaFront()`
- `bigPhone(x, y, s, rot, fn)` — крупный телефон-вырезка, fn рисует экран (0..520 × 0..980)
- `catFoodBag(x, y, s)`
- `adScreen(t, k)`
- `searchCard(x, y, s, t, t0)` — история поиска «три раза»
- `appGrid(t, t0, mic)` — «17 000+ приложений» и микрофон с нулём
- `recScreen(t)` — телефон пишет экран: REC и «позорная» лента
- `threadBoard(t, cues)` — «доска заговора» наоборот: красные нитки к Никите
- `brainInsert(t, c1, c2)`
- `newspaper(x, y, s, rot, t, stampT)`
- `moneyStack(x, y, s, t, t0)`

## hf/episodes/ep03/set.js — Эп. 3 «Телефон в рис?» — декорация (кухня днём) и вставки-коллажи.
- `grains(x, y, n, spread, seed, col = '#f6f1e2', sz = 1)` — рисинки-вырезки
- `jarP(x, y, s, label, fill, seed, o = {})` — банка с крупой и бумажной этикеткой
- `kitchen(t, o = {})`
- `counter(t, o = {})` — столешница, кастрюля риса, чайник
- `phoneCut(x, y, s, rot, o = {})` — телефон-вырезка покрупнее; o.dead, o.rice, o.drip, o.screen(fn)
- `appleSheet(t, c)` — «инструкция Apple»: цитата маркером
- `portMacro(t, t0)` — разъём под лупой: рисинки и крахмальная пыль
- `corrosion(t, c)` — плата: ржавчина растёт, рисинка ничего не может
- `rankTable(t, c)` — «турнир сушилок»: рис последний из семи
- `litterBag(x, y, s, rot)`
- `riceBag(x, y, s, rot)`
- `scaleInsert(t, t0)` — весы «кто сушит лучше»: наполнитель перевешивает рис
- `tapInsert(t, t0)` — шаг 1: постучать разъёмом вниз о ладонь
- `chargeInsert(t, c)` — шаг 3: не заряжать полчаса; сохнуть до суток
- `noNo(t, c)` — без фена и ваток; не помогло — в сервис

## hf/episodes/ep04/set.js — Эп. 4 «Подписки — развод?» — декорация (комната Никиты вечером, стол с лампой) и вставки-коллажи.
- `room4(t, o = {})`
- `chairBack()`
- `chairFront()`
- `desk(t, o = {})` — стол, лампа, ноутбук, кружка
- `lamp4(fn)`
- `notif(x, y, s, rot, sum, seed, k = 1)` — пуш банка «Списание»
- `trialCard(t, t0, t1)` — «0 ₽» крупно, а мелкий шрифт — под лупой
- `gymInsert(t, c)` — абонемент vs разовый
- `barsInsert(t, c)` — думали $86 / на деле $219
- `cancelMaze(t, c)` — «Илиада»: окна «Вы уверены?» без конца
- `iliad(t, c)` — амфора с воином: «ИЛИАДА — 10 лет»
- `fineInsert(t, c)`
- `tipsInsert(t, c)` — три правила
- `appScreen(t, t0)` — «приложение, которое следит за подписками» — тоже подписка

## hf/episodes/ep05/set.js — Эп. 5 «Табачный заговор?» — декорация (балкон на закате) и вставки-коллажи.
- `balcony(t)`
- `pack(x, y, s, rot)` — закрытая пачка в руке (без сигарет на виду)
- `vapeBox(x, y, s, rot)` — коробка от вейпа (не само устройство)
- `cig(x, y, s, rot, t, lit = true)` — сигарета + дымок
- `smoke(x, y, t, n, seed = 5110)`
- `vape(x, y, s, rot)`
- `cough(x, y, t, t0)`
- `frankAd(t, c)` — «Откровенное заявление курильщикам», 1954
- `memo(t, c)` — «Сомнение — наш продукт», 1969
- `ceos(t, c)` — семь глав компаний под присягой, 1994
- `court(t, c)` — «США против Philip Morris», 2006: закон против мафии
- `juul(t, c)` — хозяин «Мальборо» → Juul: $12,8 млрд за 35 %

## hf/episodes/ep06/set.js — Эп. 6 «Кот тобой манипулирует?» — декорация (спальня в 5 утра) и вставки-коллажи.
- `bedroom(t, o = {})`
- `foodBag(x, y, s, rot)` — пакет корма в руке
- `dawnLight(fn)`
- `spectro(t, c)` — «спектрограмма»: в мурчании пик ~380 Гц
- `babyCut(x, y, s)`
- `cryInsert(t, c)` — мурчание ≈ плач младенца; 50 слушателей: «срочно»
- `meowChart(t, c)` — кому коты мяукают
- `loopInsert(t, c)` — круг дрессировки: мурчу → встаёшь → корм → снова мурчу

## hf/episodes/ep07/set.js — Эп. 7 «Курицу моют?» — декорация (кухня вечером, раковина) и вставки-коллажи.
- `kitchen7(t, o = {})`
- `microbes(t, k, pts, seed = 7100)` — «УФ-микробы»: светящиеся зелёные пятна
- `chicken(x, y, s, rot)` — сырая курица-вырезка
- `nightLight(fn)`
- `usdaInsert(t, c)` — 60 % — бактерии в раковине
- `saladInsert(t, c)` — 26 % — в салате; брызги летят далеко
- `seventhInsert(t, c)` — каждая седьмая раковина — с бактериями даже после мытья
- `tips7(t, c)`
- `handsInsert(t, c)` — 31 % — даже без мытья курицы, руками

## hf/episodes/ep08/set.js — Эп. 8 «Лампочный заговор?» — декорация (подъезд, лампа под потолком) и вставки-коллажи.
- `stairwell(t, o = {})`
- `bulbP(x, y, s, lit, seed = 8070)` — лампа накаливания-вырезка; lit 0..1
- `stairLight(lit, fn)`
- `phoebusCard(t, c)` — картель «Фебус», Женева, 1924
- `labInsert(t, c)` — лаборатория в Швейцарии: кто дольше 1000 ч — штраф
- `centennial(t, c)` — Ливермор: лампа горит с 1901 года
- `appleInsert(t, c)` — иск о замедлении старых айфонов, 2020

## hf/episodes/ep09/set.js — Эп. 9 «Почему мы терпим?» — декорация (ванная вечером, протечка с потолка в ведро, Том на стиральной машине) и вставки-коллажи.
- `bathroom(t, o = {})`
- `bucketP(x, y, s, fill, t, o = {})` — пластиковое ведро (низ в x,y); fill 0..1; ряби от капли, если в нём капает
- `drip(t)` — капля: формируется, падает (стоп-моушен на двойках), брызги
- `bathLight(fn)`
- `frogCut(x, y, s, rot, o = {})` — лягушка-вырезка; o.leap — прыжок (лапы вытянуты)
- `potP(x, y, s, heat, t)` — кастрюля на конфорке; heat 0..1 — пламя и пар
- `thermo(x, y, k)` — градусник 20…40°
- `mythCard(t, c)` — «лягушка варится и не замечает» — штамп МИФ
- `frogPot(t, c, o = {})` — опыт: воду греют — лягушка выбирается наружу
- `scaleIns(t, c)` — потеря весит примерно вдвое больше выгоды
- `formIns(t, c)` — пенсионный план: тебя уже записали, выйти — одна бумажка
- `barsIns(t, c)` — 37 % сами записывались → 86 % записали по умолчанию
- `dogCard(x, y, s, rot, yr, l1, l2, col, seed)` — карточка теории с собакой-вырезкой
- `helpIns(t, c, o = {})` — «беспомощности учатся» (1967) → 2016: пассивность — по умолчанию
- `brainP(x, y, s, k)` — мозг-вырезка; k — «загорелся»
- `stepIns(t, c)` — один шаг сегодня: звонок сантехнику → мозг: «от меня зависит»

## hf/episodes/ep10/set.js — Эп. 10 «Цена 99 — развод?» — декорация (касса супермаркета днём, полки с ценниками …99) и вставки-коллажи.
- `priceTag(x, y, s, rot, main, cents, o = {})` — жёлтый ценник: «$2» крупно + «.99» мелко
- `supermarket(t, o = {})`
- `storeLight(fn)`
- `receiptP(hx, hy, t)` — метровый чек: свисает из кулака до пола и стелется зигзагом
- `walletP(x, y, s, t)` — раскрытый пустой кошелёк
- `mothP(x, y, s, t)` — моль из пустого кошелька
- `carCut(x, y, s, col, seed)` — седан-вырезка сбоку
- `leftIns(t, c)` — мозг читает слева: $2.99 — «два», $3.00 — «три»
- `dressCut(x, y, s, col, seed)`
- `dressIns(t, c)` — платье: $34 → $39 — берут на треть чаще; $44 — как $34
- `whisperIns(t, c)` — девятка шепчет «скидка» — скидки нет
- `lotIns(t, c)` — 22 млн продаж подержанных машин
- `odoIns(t, c)` — пробег 79 9xx → 80 0xx: минус ~$200
- `tipsIns(t, c)` — что делать: округлять вверх, сравнивать цену за кг

## hf/episodes/ep11/set.js — Эп. 11 «Корм „с лососем“ — развод?» — декорация (комната-студия ранним утром: широкий подоконник, батарея, миска) и вставки-коллажи.
- `fishCut(x, y, s, rot, col, seed)` — лосось-вырезка сбоку
- `kibble(x, y, n, w, seed)`
- `bowlP(x, y, s, full)` — миска на полу (полная — Том не ест)
- `foodPack(x, y, s, rot, o = {})` — пакет корма: «С ЛОСОСЕМ» крупно, «со вкусом» мелко
- `windowRoom(t, o = {})`
- `morningLight(t, fn)`
- `tableBg(seed)` — фон вставок: деревянный стол, рассыпанный корм, обрывки бумаги
- `bar(x, y, w, h, k, col, seed)`
- `threeIns(t, c)` — «с лососем» = минимум 3 %
- `dinnerIns(t, c)` — «ужин», «блюдо», «формула» = 25 %
- `flavorIns(t, c)` — «со вкусом» — без минимума; лосось проплыл мимо завода
- `ladderIns(t, c)` — лестница: 95 / 25 / 3 / 0
- `backIns(t, c)` — перевернуть пачку: первое в составе — его больше всего

## hf/episodes/ep12/set.js — Эп. 12 «Радиевые часы — заговор?» — декорация (ночная комната с находками с барахолки: окно с луной, комод с лампой, коробка старья) и вставки-коллажи.
- `watchP(x, y, s, rot, o = {})` — старые часы на ремешке, цифры светятся
- `mothPos(t)` — мотылёк кружит у лампы и у головы Тома
- `moth(t)`
- `mugP(k, t)` — кружка на краю комода: k 0..0.5 — Том толкает к краю, 0.5..1 — падает и бьётся
- `plateP(x, y)` — тарелка с рыбкой перед Томом (ест)
- `nightSky(t)` — за окном: шире самого окна — при параллаксе видно разное
- `nightWall(t)` — стена с проёмом окна (60..540 × 220..900)
- `nightMid(t, o = {})` — комната: комод с лампой и радио, пол, коврик, коробка с барахолки, миска
- `nightFg(t)` — передний план у самого объектива (размыт): угол стопки книг снизу слева, спинка кресла у правого края
- `nightLight(t, fn)`
- `benchBg(seed)` — фон вставок: старый верстак с циферблатами и кисточками
- `girlIcon(x, y, s, col, seed)` — работница: силуэт с каре
- `paintIns(t, c)` — 1917, Нью-Джерси: лизнуть, макнуть, покрасить
- `chemIns(t, c)` — химики — щипцы и свинец; девушкам — «безвредно»
- `adsIns(t, c)` — 1920-е: радий в пасте, креме, воде
- `mollyIns(t, c)` — Молли Маджиа, 24 года; «сифилис»
- `reportIns(t, c)` — Гарвард: виноват радий vs отчёт для штата: «все здоровы»
- `courtIns(t, c)` — 5 работниц, суд, по $10 000
- `halfIns(t, c)` — 100 лет — ерунда, полураспад 1600 лет
- `safetyIns(t, c)` — что делать с такими часами: 3 пункта (сохраняют)
- `timeline12(k, t)`
- `pillowP(x, y, s, rot)` — подушка (финал: «положу под подушку»)

## hf/episodes/ep13/set.js — Эп. 13 «Тефлоновый заговор?» — декорация (кухня на закате: плита, сковородка, в окне река, коровы и завод с трубой) и вставки-коллажи.
- `panP(x, y, s, rot, o = {})` — сковородка с котлетой; ручка влево-вниз к кулаку
- `cowP(x, y, s, seed, dead)` — корова-вырезка сбоку
- `factoryP(x, y, s, t)` — завод с трубой и дымом
- `kitSky(t, o = {})`
- `kitWall(t, o = {})` — стена с проёмом окна 500..1140 × 240..1000
- `kitMid(t, o = {})` — кухня: пол, коврик, плита, столешница с клеткой попугая, мусорка
- `sunsetLight(t, fn)`
- `tilesBg(seed)` — фон вставок: кухонная клеёнка в клетку
- `barrelP(x, y, s, seed)`
- `c8Ins(t, c)` — завод → река и свалка
- `cowIns(t, c)` — 153 коровы; «это фтор»
- `secretIns(t, c)` — 1981: беременные работницы — властям не сообщили
- `fineIns(t, c)` — $16,5 млн = штраф за парковку
- `panelIns(t, c)` — 69 000 человек → 6 болезней → $671 млн
- `bloodIns(t, c)` — сковородки без C8, но C8 в крови почти у всех
- `parrotP(x, y, t, o = {})` — клетка с попугаем: качает головой, кашляет в дыму, перья дыбом
- `binP(x, y)` — мусорное ведро
- `jarP(x, y, s)` — банка «речной» воды: мутная зелёная, плавает рыбий скелет
- `smokeP(x, y, t, k)` — дым от перегретой сковородки
- `kitFg(t)` — передний план у объектива (размыт): угол разделочных досок снизу слева, бок холодильника справа
- `timeline13(k, t)`
- `windowLook(t, wx, wy, z, o = {})`

## hf/episodes/ep14/set.js — Эп. 14 «Бриллиант — это навсегда?» — декорация: ночная квартира в дождь, ужин-репетиция при свечах (Никита делает предложение «на Томе»),
- `ringBox(x, y, s, rot, o = {})`
- `receiptP(x, y, s, rot)`
- `nightCity(t, o = {})`
- `aptWall(t, o = {})`
- `candle(x, y, t, h = 120)`
- `aptMid(t, o = {})`
- `aptFg(t)` — передний план у объектива (размыт): угол стула снизу слева
- `aptLight(t, fn)`
- `windowLook(t, wx, wy, z, o = {})`
- `velvetBg(seed, t)`
- `gem(x, y, s, col = '#eaf6ff')`
- `cartelIns(t, c)` — ~80 % продаж алмазов у De Beers почти весь XX век + «кран» по чуть-чуть
- `sloganIns(t, c)` — 1947: копирайтер пишет «Бриллиант — это навсегда»
- `japanIns(t, c)` — Япония: <5 % (1967) → ≈60 % (1981)
- `salaryIns(t, c)` — реклама 1980-х: «две зарплаты длились вечно»
- `resaleIns(t, c)` — магазин 100 % → ломбард «хорошо если треть»
- `labIns(t, c)` — добытый = выращенный (тот же углерод) · FTC 2018 · De Beers Lightbox $800/карат
- `timeline14(k, t)`

## hf/episodes/ep15/set.js — Эп. 15 «Сахарный заговор?» — декорация: ночная кухня, 3 часа ночи, открытый холодильник светит на Никиту (он стоит на весах с «обезжиренным»).
- `yogurtP(x, y, s, rot, o = {})`
- `sugarBowl(x, y, s, rot, o = {})`
- `spoonHeap(x, y, s, rot)`
- `butterDish(x, y, s, o = {})`
- `stashJar(x, y, s, rot)`
- `scaleP(x, y, s, o = {})` — напольные весы: на табло «84,0» — ни грамма
- `nightTown(t, o = {})`
- `kWall(t, o = {})`
- `fridge(t, o = {})`
- `kMid(t, o = {})`
- `kFg(t)` — передний план у объектива (размыт): угол стола и стул справа снизу
- `kLight(t, fn)`
- `windowLook(t, wx, wy, z, o = {})`
- `sugarBg(seed, t)`
- `cube(x, y, s, rot = 0)`
- `tsp(x, y, s)`
- `dessertIns(t, c)` — жир убрали → вкус вернули сахаром → «десерт»
- `harvardIns(t, c)` — Фонд сахарных исследований → 3 учёных Гарварда, $6 500 ≈ $50 000 сегодня
- `nejmIns(t, c)` — обзор в NEJM, 1967: виноват жир, сахар — мелочь; о финансировании — ни слова
- `usdaIns(t, c)` — один из авторов, Д. Марк Хегстед → глава питания USDA, 1977 → проект госрекомендаций
- `ratIco(x, y, s, k = 0)`
- `ratsIns(t, c)` — Project 259: крысы, сахар против крахмала → тревожные сигналы → финансирование прекращено, не опубликовано
- `whoIns(t, c)` — этикетка «сахар на 100 г» → ВОЗ: < 50 г, лучше 25 г = 6 чайных ложек
- `timeline15(k, t, f = k)`

## hf/episodes/ep16/set.js — Эп. 16 «Свинцовый бензин — заговор?» — декорация: дедов гараж на закате. Старая вишнёвая «Волга»-седан боком, Том греется на капоте,
- `jerrycan(x, y, s, rot, o = {})`
- `car(t, o = {})` — вишнёвый седан 60-х боком, нос влево
- `duskSky(t, o = {})`
- `gWall(t, o = {})`
- `bulb(t)`
- `gMid(t, o = {})`
- `gFg(t)` — тележка с инструментом
- `gLight(t, fn)`
- `windowLook(t, wx, wy, z, o = {})`
- `pegBg(seed, t)`
- `newsCard(x, y, w, h, rot, seed, head)`
- `bayIns(t, c)` — 1924, Бэйуэй (Нью-Джерси): 5 погибших, остальных увозили с галлюцинациями, «бешеный газ»
- `midgleyIns(t, c)` — завод закрыли; Миджли облил руки и минуту нюхал — «безопасно»; а за год до этого сам лечился от свинца
- `banIns(t, c)` — США — запрет только в 1996, последним сдался Алжир — 2021
- `iqIns(t, c)` — PNAS 2022: 170 млн американцев в детстве под высоким свинцом → −824 млн баллов IQ
- `wasteIns(t, c)` — что делать с канистрой
- `timeline16(k, t, f = k)`

## hf/episodes/ep17/set.js — Эп. 17 «Завтрак — заговор?» — декорация: автобусная остановка на рассвете. Автобус «17» только что уехал,
- `cerealBowl(x, y, s, rot, o = {})`
- `baconSand(x, y, s, rot, o = {})` — бутерброд: хлеб, яичница, бекон (o.bacon 0..1 — бекона ещё нет/уже утащили)
- `baconStrip(x, y, s, rot)`
- `pigeon(x, y, s, t, o = {})`
- `dawnCity(t)`
- `road(t, o = {})`
- `stopMid(t, o = {})`
- `stopFg(t)` — знак «стоянка запрещена» у края
- `stopLight(t, fn)`
- `windowLook(t, wx, wy, z, o = {})`
- `clothBg(seed, t)`
- `plateBE(x, y, s)`
- `bernaysIns(t, c)` — 1920-е: бекон продаётся плохо → Beech-Nut → Эдвард Бернейс, «отец пиара»
- `surveyIns(t, c)` — письмо 5000 врачей → 4500 «да» → газеты → бекон с яйцами
- `baconIns(t, c)` — «А что сытнее всего? Бекон с яйцами»
- `cerealIns(t, c)` — 1894: Келлоги, санаторий, пресная диета → 1944: General Foods, радио
- `bmjIns(t, c)` — BMJ 2019: 13 испытаний, +260 ккал/день, худее не стали
- `adviceIns(t, c)` — что делать: голоден — ешь; считай за день; «самый важный» — слоган
- `timeline17(k, t, f = k)`

## hf/episodes/ep18/set.js — Эп. 18 «Срок годности — развод?» — декорация: ночная контейнерная площадка во дворе панельки.
- `trashBag(x, y, s, rot, o = {})` — мешок с «просрочкой»: торчат сыр, батон, молоко, яйца
- `sausage(x, y, s, rot, o = {})`
- `drumstick(x, y, s, rot)`
- `cookies(x, y, s, rot)`
- `bulgeCan(x, y, s, rot)`
- `container(x0, x1, t, o = {})`
- `nightBlock(t)`
- `yard(t)`
- `pad(t, o = {})`
- `padFg(t)` — край бака для пластика
- `padLight(t, fn)`
- `windowLook(t, wx, wy, z, o = {})`
- `boxBg(seed, t)`
- `labelsIns(t, c)` — «употребить до» = безопасность / «лучше употребить до» = качество
- `usIns(t, c)` — США: обязательная дата — только на детской смеси
- `euIns(t, c)` — ЕС: до 10 % из 88 млн т пищевых отходов — из-за путаницы с датами
- `fruit(x, y, s, col, seed)`
- `ukIns(t, c)` — Британия: сети убрали «лучше до» с сотен фруктов и овощей
- `ruleIns(t, c)` — как понять: правило на холодильник

## hf/episodes/ep19/set.js — Эп. 19 «Шринкфляция — развод?» — декорация: офисный коридор поздно вечером, снековый автомат. Никита только что купил чипсы,
- `chipsBag(x, y, s, rot, o = {})` — пухлая пачка; o.pop — проколота (сдулась), o.col
- `puff(x, y, k)`
- `vending(t, o = {})`
- `nightOffice(t)`
- `corridor(t)`
- `hallMid(t, o = {})`
- `hallFg(t)`
- `hallLight(t, fn)`
- `windowLook(t, z)`
- `shelfBg(seed, t)`
- `n2Ins(t, c)` — в пачке не воздух, а азот
- `shrinkIns(t, c)` — та же пачка, та же цена, внутри меньше
- `bar(x, y, n, s, gap)`
- `onsIns(t, c)` — ONS: 2012–2017 — 2 529 случаев уменьшения упаковки
- `carrefourIns(t, c)` — Carrefour, 09.2023: чай 1,5 л → 1,25 л, литр +40 %
- `kgIns(t, c)` — смотри цену за килограмм

## hf/episodes/ep20/set.js — Эп. 20 «Паста во всю щётку — развод?» — декорация: ночная ванная гостиничного номера: зеркало с лампочками, тёмный мрамор,
- `brush(x, y, s, rot, o = {})` — щётка: o.paste 'full' | 'pea' | null
- `pasteTube(x, y, s, rot, o = {})`
- `hotelCity(t)`
- `bathWall(t)`
- `counter(t, o = {})`
- `bathFg(t)` — полотенце на вешалке у края
- `bathLight(t, fn)`
- `tileBg(seed, t)`
- `peaIns(t, c)` — реклама: во всю щётку → нужно: горошина
- `kidsIns(t, c)` — <3 лет — с рисовое зерно, 3–6 — горошина; CDC 2019: ~38 % детей 3–6 больше нормы
- `toothP(x, y, s, spots)`
- `fluorIns(t, c)` — ребёнок глотает пасту → лишний фтор годами → флюороз
- `spitIns(t, c)` — NHS: сплюнь, не полощи
- `ruleIns(t, c)` — правило: горошина · 1350+ ppm · 2 мин × 2 · перед сном · сплюнул, не полощешь

## hf/episodes/ep21/set.js — Эп. 21 «Жвачка — 7 лет в желудке?» — декорация: летнее озеро в полдень, деревянные мостки, пустая вышка спасателя на берегу.
- `gumPack(x, y, s, rot)`
- `sandwich(x, y, s, rot, o = {})`
- `fish(x, y, s, rot, o = {})`
- `ringFloat(x, y, s)`
- `summerSky(t)`
- `lake(t)`
- `pier(t, o = {})`
- `pierFg(t)` — столбик мостков с канатом
- `pierLight(t, fn)`
- `windowLook(t, wx, wy, z)`
- `towelBg(seed, t)`
- `gutIns(t, c)` — жвачка не переваривается, но выходит за пару дней
- `mythIns(t, c)` — «7 лет» — миф; опасно только постоянно и помногу
- `coin(x, y, s)`
- `pedIns(t, c)` — Pediatrics, 1998: трое детей, жвачка горстями, у девочки — с монетками
- `redIns(t, c)` — Американский Красный Крест, 2011: 50 лет исследований → еда не причина утоплений
- `safeIns(t, c)` — что реально опасно

## hf/episodes/ep22/set.js — Эп. 22 «Что будет, если долго не пердеть?» — декорация: застрявший лифт панельки вечером. Никита (с обеда терпит) держится за живот,
- `carrier(x, y, s)`
- `gasCloud(x, y, k, t)`
- `mirrorRefl(t, o = {})`
- `cabin(t, o = {})`
- `cabFloor(t, o = {})`
- `cabFg(t)` — створка двери у края
- `cabLight(t, o, fn)`
- `steelBg(seed, t)`
- `routeIns(t, c)` — газ: кишечник → кровь → лёгкие → выдох «мне в лицо»
- `mythIns(t, c)` — «кишки порвёт» — страшилка; на деле: вздутие и спазм
- `countIns(t, c)` — 5–15 раз в день, 0,5–2 л газа в день
- `compIns(t, c)` — 99 % без запаха, вонь — < 1 % (сероводород)
- `adviceIns(t, c)` — что делать

## hf/episodes/ep23/set.js — Эп. 23 «Кот пьёт неправильно?» — декорация: дачная веранда на закате. Уличный кран капает в тазик на лавке — Том пьёт оттуда,
- `basin(x, y, s, t, o = {})`
- `bowlP(x, y, s, o = {})`
- `mop(x, y, s, rot)`
- `puddle(x, y, s, seed)`
- `garden(t)`
- `veranda(t)`
- `deck(t, o = {})`
- `deckFg(t)` — столб веранды с вьюном
- `deckLight(t, fn)`
- `planksBg(seed, t)`
- `physicsIns(t, c)` — скоростная камера: кончик языка касается воды → столбик → пасть закрывается
- `rateIns(t, c)` — 4 раза в секунду, 0,1 мл за раз
- `desertIns(t, c)` — предки — пустынные коты, вода из добычи, жажда слабая
- `bowlIns(t, c)` — миска вплотную к еде ✗ → подальше ✓, проточную любят
- `adviceIns(t, c)` — как надо

## hf/episodes/ep24/set.js — Эп. 24 «Кот приносит мышей — подарок?» — декорация: прихожая квартиры Никиты, 7:40 утра, он опаздывает на работу.
- `sneaker(x, y, s, rot, o = {})`
- `mouseDead(x, y, s, rot, o = {})`
- `wand(x0, y0, x1, y1, t)`
- `jacket(x, y, s, o = {})`
- `stairwell(t)`
- `hallWall(t, o = {})`
- `hallMid(t, o = {})`
- `bowl2(x, y)`
- `hallFg(t)` — косяк двери в комнату у края
- `hallLight(t, fn)`
- `corkBg(seed, t)`
- `catIco(x, y, s, col = '#8a7a6a')`
- `ratIco(x, y, s)`
- `adamecIns(t, c)` — 1976: сытые коты бросают миску, ловят крысу, возвращаются доедать
- `bird(x, y, s, col)`
- `usIns(t, c)` — США: ~2,4 млрд птиц и ~12 млрд зверьков в год, в основном бездомные кошки
- `stashIns(t, c)` — добычу несут в безопасное место «на потом»; «учит хозяина» — не доказано
- `exeterIns(t, c)` — Exeter 2021: 355 кошек — мясной корм −36 %, игра −25 %, кормушка-головоломка +33 %

## hf/episodes/ep25/set.js — Эп. 25 «Пятисекундное правило?» — продолжение эп. 24. Ночь после дня рождения Никиты: гостиная, гирлянда «С ДНЁМ РОЖДЕНИЯ», шары,
- `cakeWhole(x, y, s, t)`
- `slice(x, y, s, rot, o = {})`
- `giftBox(x, y, s, t, o = {})`
- `partyHat(x, y, s, rot, col = '#e84a6a')`
- `balloon(x, y, s, col, t, ph = 0)`
- `nightFest(t)`
- `livingWall(t)`
- `livingMid(t, o = {})`
- `mouseBow(x, y, s, t)`
- `livingFg(t)` — подлокотник дивана
- `livingLight(t, fn)`
- `confettiBg(seed, t)`
- `timerP(x, y, s, sec, col = '#c8243c')`
- `clarkeIns(t, c)` — 2003: школьница Джиллиан Кларк — бактерии с плитки на мармелад и печенье < 5 с; Шнобелевка 2004
- `rutgersIns(t, c)` — Ратгерс 2016: 2 560 замеров, < 1 с, дольше — больше, главное — влажность
- `foodsIns(t, c)` — арбуз собирает больше всех, мармелад — меньше всех
- `surfaceIns(t, c)` — ковёр отдаёт меньше, чем плитка и металл
- `ruleIns(t, c)` — как понять

## hf/episodes/ep26/set.js — Эп. 26 «Зачем дырка в колпачке?» — декорация: ночное купе поезда, 3 часа ночи. Никита и Том едут на дачу (эп. 23):
- `penP(x, y, s, rot, o = {})`
- `capP(x, y, s, rot)`
- `teaGlass(x, y, s, t, o = {})`
- `coins(x, y, n, seed)`
- `nightRail(t)`
- `compartment(t)`
- `compMid(t, o = {})`
- `compFg(t)` — дверь купе у края
- `compLight(t, fn)`
- `newsBg(seed, t)`
- `arrows(x0, y0, x1, y1, k, col)`
- `capIns(t, c)` — дырка в колпачке: воздух проходит, BIC с 1991
- `barrelIns(t, c)` — дырочка в корпусе: давление внутри = снаружи
- `pocketIns(t, c)` — часовой карман: Levi's, конец 1870-х
- `adviceIns(t, c)` — что делать

## hf/episodes/ep27/set.js — Эп. 27 «Бургер как в рекламе — обман?» — декорация: ночная кухня-студия съёмной квартиры, 23:40.
- `bunTop(w, h, col, seed, o = {})`
- `adBurger(x, y, s, t, o = {})` — идеальный рекламный бургер: высокий, всё «смотрит» в камеру
- `flatBurger(x, y, s, o = {})` — как приехало: сплющенная булка, котлета съехала, огурчик где-то
- `pattyP(x, y, s, rot = 0, bite = 0)`
- `burgerBox(x, y, s, o = {})` — картонная коробка-«раскладушка»; open 0..1 (крышка встаёт сзади), pickleLid — огурчик прилип к крышке изнутри
- `marblesP(x, y, n, seed, r0 = 14)`
- `sodaCup(x, y, s)`
- `ketchupP(x, y, s)`
- `nightCity(t)`
- `studioWall(t, o = {})`
- `barCounter(t, o = {})`
- `studioFg(t)` — монстера у края
- `studioLight(t, fn)`
- `dinerBg(seed, t)`
- `hoursIns(t, c)` — Макдоналдс: минута в ресторане против часов на съёмке
- `soupIns(t, c)` — Кэмпбелл 1970: стеклянные шарики на дне тарелки
- `propsIns(t, c)` — клей вместо молока, мороженое из жира
- `reviewIns(t, c)` — что делать: фото из отзывов

## hf/episodes/ep28/set.js — Эп. 28 «Закрывать приложения — экономит батарею?» — декорация: ночной лес, поход. Никита сидит на бревне у оранжевой палатки,
- `flick(t, k = 1)`
- `campFire(x, y, s, t)`
- `kettleP(x, y, s, t)` — тренога
- `mugP(x, y, s, t)`
- `backpackP(x, y, s)`
- `powerbankP(x, y, s)`
- `lanternP(x, y, s, t)`
- `mothP(t)`
- `tinyPhone(x, y, s, pct, t, o = {})` — телефон в руке крупнее: заряд и, если надо, плитки приложений
- `nightSky(t)`
- `pine(x, y, h, col, seed)`
- `forestMid(t)`
- `campMid(t, o = {})`
- `campFg(t)` — еловая лапа у края
- `campLight(t, fn)`
- `mapBg(seed, t)`
- `appleIns(t, c)` — поддержка Эпл + ответ «Нет»
- `sleepIns(t, c)` — спит — дёшево, с нуля — дорого
- `drainIns(t, c)` — что жрёт: 1 экран, 2 фон, 3 поиск сети
- `tipsIns(t, c)` — что делать в походе

## hf/episodes/ep29/set.js — Эп. 29 «Кот всегда падает на лапы?» — декорация: комната на 9-м этаже панельки, апрельский день, окно нараспашку, занавеска дышит на ветру.
- `wateringCan(x, y, s, rot = 0, pour = 0)`
- `pigeonP(x, y, s, t, o = {})`
- `netTorn(x, y, s)`
- `springCity(t)`
- `roomWall(t, o = {})`
- `roomMid(t, o = {})`
- `curtainFg(t)`
- `roomLight(t, fn)`
- `xrayBg(seed, t)`
- `catSil(x, y, s, rot, col = '#1c1512', legs = 'down')`
- `reflexIns(t, c)` — рефлекс переворота: 3–4 недели
- `clinicIns(t, c)` — 1987, Нью-Йорк: 132 кота за 5 месяцев
- `speedIns(t, c)` — разгоняется и растопыривается
- `biasIns(t, c)` — ошибка выжившего
- `netIns(t, c)` — что делать

## hf/episodes/ep30/set.js — Эп. 30 «Кнопка на светофоре — пустышка?» — декорация: зимний перекрёсток в сумерках, снег, гирлянды над улицей, пекарня с тёплой витриной.
- `btnBox(x, y, s, t, o = {})`
- `pedSignal(x, y, s, green, t)`
- `carP(x, y, s, col, seed, dir = 1)`
- `snowfall(t, n, seed, sz, sp)`
- `breathP(x, y, t, k = 1)`
- `duskCity(t)`
- `streetMid(t, o = {})`
- `walkMid(t, o = {})`
- `walkFg(t)`
- `streetLight(t, o = {})`
- `asphaltBg(seed, t)`
- `miniBtn(x, y, s, dead)`
- `nytIns(t, c)` — Нью-Йорк Таймс, 2004
- `liftIns(t, c)` — закон 1990 и кнопка «закрыть»
- `thermoIns(t, c)` — термостаты-пустышки
- `controlIns(t, c)` — иллюзия контроля и что делать

## hf/episodes/ep31/set.js — Эп. 31 «Инкогнито тебя прячет?» — декорация: ночной домашний «офис» в углу комнаты: стол, рабочий ноутбук с наклейкой «ПРОПУСК», лампа, кружка «РАБОТНИК МЕСЯЦА» (лор),
- `hatGlasses(x, y, s, col = '#e8e2f2')`
- `laptopP(x, y, s, t, o = {})`
- `chiefPhone(x, y, s, t, ring)`
- `figurine(x, y, s, rot)`
- `mugBoss(x, y, s, t)`
- `nightTown(t)`
- `officeWall(t)`
- `officeMid(t, o = {})`
- `officeFg(t)` — край второго кресла
- `officeLight(t, o = {})`
- `deskBg(seed, t)`
- `incogIns(t, c)` — что пишет сам Chrome
- `suitIns(t, c)` — иск 2020 → соглашение 2024
- `hidesIns(t, c)` — от кого на самом деле прячет
- `workIns(t, c)` — что делать

## hf/episodes/ep32/set.js — Эп. 32 «Хрустеть пальцами — будет артрит?» — декорация: ночная прачечная самообслуживания, 2:15. Ряд стиральных машин крутит бельё,
- `washer(x, y, s, t, seed, o = {})` — стиральная машина: барабан крутится, бельё кувыркается
- `handIcon(x, y, s, sd, col, o = {})`
- `laundryBasket(x, y, s)`
- `wetStreet(t)`
- `laundryWall(t)`
- `laundryMid(t, o = {})`
- `laundryFg(t)`
- `tubeLight(t)` — мигающая лампа дневного света
- `laundryLight(t, fn)`
- `gridBg(seed, t)`
- `ungerIns(t, c)` — доктор Ангер: 60 лет, только левая рука
- `mriIns(t, c)` — МРТ 2015: в суставе возникает пузырь
- `okIns(t, c)` — что делать

## hf/episodes/ep33/set.js — Эп. 33 «У рыбки память 3 секунды?» — декорация: вечерняя комната, закат в окне, на комоде новый аквариум с золотой рыбкой и замком.
- `goldfish(x, y, s, t, o = {})`
- `tankP(x, y, s, t, o = {})` — аквариум: вода, песок, замок, водоросли, пузыри, рыбка
- `fishFood(x, y, s, rot = 0)`
- `sunsetCity(t)`
- `fishWall(t)`
- `fishMid(t, o = {})`
- `fishFg(t)` — фикус у края
- `fishLight(t, fn)`
- `waterBg(seed, t)`
- `leverIns(t, c)` — Плимут: рычаг работал час в день
- `seaIns(t, c)` — Израиль: звук кормёжки помнили 4–5 месяцев
- `careIns(t, c)` — что делать

## hf/episodes/ep34/set.js — Эп. 34 «Монетка с небоскрёба убьёт?» — декорация: ночная крыша 40-этажки, защитная сетка у края, антенна с красным огнём, бак с водой.
- `coinP(x, y, s, rot = 0, flip = 1)`
- `coinRoll(x, y, s, rot)`
- `cityBelow(t)`
- `roofMid(t)`
- `roofTop(t, o = {})`
- `roofFg(t)`
- `roofLight(t, fn)`
- `boardBg(seed, t)`
- `speedIns(t, c)` — монетка кувыркается и не разгоняется
- `flickIns(t, c)` — больно — да, убить — нет
- `dangerIns(t, c)` — ручка и телефон — калечат

## hf/episodes/ep35/set.js — Эп. 35 «Мы используем 10 % мозга?» — декорация: пустой ночной кинозал после последнего сеанса, на экране ползут титры и гигантский мозг «100 %».
- `popcornBucket(x, y, s, t, o = {})`
- `brainP(x, y, s, col = '#f2a8b8', o = {})`
- `sodaCup2(x, y, s, rot = 0)`
- `cinemaScreen(t)`
- `cinemaHall(t)`
- `heroRow(t, o = {})`
- `rowFg(t)`
- `cinemaLight(t, fn)`
- `scanBg(seed, t)`
- `energyIns(t, c)` — 2 % веса — 20 % энергии
- `scanIns(t, c)` — томограф: за сутки работают почти все области
- `mythIns(t, c)` — испорченный телефон: автора не нашли

## hf/episodes/ep36/set.js — Эп. 36 «Кот видит в темноте?» — декорация: ночная кухня во время блэкаута. Холодильник выключен, в окне тёмные дома (свет только свечками),
- `candleJar(x, y, s, t)`
- `stoolP(x, y, s)`
- `tailOnFloor(x0, y0, x1, t, stepped)`
- `eyeShine(x, y, s, k)`
- `blackoutNight(t)`
- `nightKitchenWall(t)`
- `nightKitchen(t, o = {})`
- `tableFg(t)`
- `blackoutLight(t, o = {})`
- `eyesBg(seed, t)`
- `lightIns(t, c)` — в 6 раз меньше света, но 0 / 6 = 0
- `mirrorIns(t, c)` — зеркальный слой за сетчаткой
- `whiskerIns(t, c)` — усы и нос

## hf/episodes/ep37/set.js — Эп. 37 «Бутерброд всегда маслом вниз?» — декорация: комната в студенческой общаге, зимнее утро, рассвет.
- `toastSide(x, y, s, rot, o = {})` — бутерброд сбоку: хлеб + слой масла сверху (rot = π — маслом вниз)
- `toastFlat(x, y, s)` — бутерброд в руке
- `tapeRoll(x, y, s)`
- `coinP(x, y, s, t)`
- `butterDish(x, y)`
- `plateT(x, y)`
- `toasterP(x, y, t)`
- `mugSteam(x, y, t, col = '#3a8ac8')`
- `bookStack(x, y)`
- `fallToast(t, t0, x0, y0, dir = 1, dur = 0.5, dx = 70)`
- `drawFall(f)`
- `dormSky(t)`
- `dormWall(t)`
- `bunkBed(t)`
- `dormRoom(t)`
- `chairBack(x)`
- `chairSeat(x)`
- `deskFront()` — стол на ножках — под ним виден пол, мини-холодильник соседа
- `deskItems(t, o = {})`
- `floorToasts(n)`
- `deskFg(t)`
- `dormLight(t)`
- `clothBg(seed, t)`
- `halfIns(t, c)` — полоборота до пола
- `matthewsIns(t, c)` — Мэтьюз, Шнобелевка, 62 %
- `tallIns(t, c)` — стол 3 метра — полный оборот

## hf/episodes/ep38/set.js — Эп. 38 «Бык бесится от красного?» — декорация: деревенский выгон у дедовой дачи, летний полдень.
- `capP(x, y, s, rot = 0)`
- `cloakP(x, y, s, k, t)`
- `butterflyP(x, y, t, s = 1)`
- `canisterP(x, y, s)`
- `bullP(x, y, s, t, o = {})`
- `farmSky(t)`
- `pasture(t)`
- `fenceBack()` — земля по ту сторону (вытоптанная у забора)
- `fenceFront(t)`
- `ourSide(t)`
- `grassFg(t)`
- `farmLight(t)`
- `barnBg(seed, t)`
- `eyeIco(x, y, s, cols)`
- `coneIns(t, c)` — 3 колбочки vs 2, красный → буро-серый
- `flagP(x, y, col, s = 1, t = 0)`
- `bullIco(x, y, s)`
- `mythIns(t, c)` — «Разрушители легенд»: двигался синий — бык за ним, красный не тронул
- `doIns(t, c)` — что делать рядом с быком — крафт-записка

## hf/episodes/ep39/set.js — Эп. 39 «Бритьё — борода гуще?» — декорация: барбершоп после закрытия, ночь перед Новым годом.
- `razorP(x, y, s, rot)`
- `clipperP(x, y, s, rot, on, t)`
- `mirrorH(x, y, s)`
- `towelNeck()`
- `foamFace(k = 1, shaved = 0)` — пена в координатах головы Никиты: пузырчатые облачка на щеках и подбородке, рот свободен (липсинк)
- `poleP(x, y, t)`
- `nightStreet(t)`
- `barberWall(t)`
- `barberFloor(t)`
- `barberChair(x)`
- `chairFront(x)`
- `counter(t, o = {})`
- `dryerFg(t)`
- `barberLight(t)`
- `trayBg(seed, t)`
- `hairStrand(x, y, h, w, tip, col = '#5a3a1a')`
- `taperIns(t, c)` — свой волос сужается к концу, бритва режет в самом толстом месте
- `studyIns(t, c)` — не выгорела + дерматологи: разницы ноль
- `geneIns(t, c)` — от чего густая: гены и гормоны; бриться чаще — раздражение

## hf/episodes/ep40/set.js — Эп. 40 «Кот ест ёлку — заболел?» — декорация: гостиная 31 декабря, поздний вечер.
- `vetCarrier(x, y, s)`
- `tangerine(x, y, r, seed)`
- `ballOrn(x, y, r, col, seed, k = 1)`
- `lilyP(x, y, s, rot = 0)`
- `oatPot(x, y, s)`
- `chewBranch(x1, y1, x2, y2, t)` — нижняя ветка ёлки тянется ко рту Тома
- `yolkaP(x, t, o = {})`
- `giftsP(t)`
- `winterYard(t)`
- `livingWall(t)`
- `livingFloor(t)`
- `poufP()`
- `coffeeTable(t)`
- `livingRoom(t, o = {})`
- `bowlFg(t)`
- `livingLight(t)`
- `wrapBg(seed, t)`
- `catHead(x, y, s, col = '#8a7a6a', sick = 0)`
- `surveyIns(t, c)` — опрос хозяев ~2000 кошек: перед травой больными почти никто
- `vomitIns(t, c)` — тошнит часто только каждого 4-го; молодые жуют чаще, тошнит реже → инстинкт
- `doIns(t, c)` — зачем: древняя привычка от паразитов; посади овёс; хвоя раздражает
- `lilyIns(t, c)` — лилии смертельны для кошек, даже пыльца

## hf/episodes/ep41/set.js — Эп. 41 «Кофе обезвоживает?» — декорация: магазин ночной заправки на трассе, 3:10 ночи, по дороге на дачу.
- `kofeCarrier(x, y, s)`
- `paperCup(x, y, s, rot = 0, o = {})`
- `waterBottle(x, y, s, rot = 0, lvl = 0.3)`
- `receiptTally(x, y, n, k)` — чек на прилавке: Том когтем считает остановки
- `coffeeMachine(t, o = {})`
- `hotDogs(t)`
- `register(t)`
- `cupRow(t, t0, n)`
- `cupLid(t, t0)`
- `highway(t)`
- `shopWall(t, o = {})`
- `shopFloor(t)`
- `waterFridge(t)`
- `counterShop(t, o = {})`
- `counterFront(t)`
- `chipsFg(t)`
- `shopLight(t)`
- `beanBg(seed, t)`
- `studyIns(t, c)` — 50 мужчин, 3 дня: 4 чашки кофе vs столько же воды → анализы одинаковые
- `diurIns(t, c)` — мочегонный эффект — только при большой дозе разом и у непривыкших
- `limitIns(t, c)` — норма до 400 мг кофеина ≈ 4 чашки; дальше трясучка и бессонница

## hf/episodes/ep42/set.js — Эп. 42 «Сок без сахара?» — декорация: круглосуточный спортзал поздним вечером перед Новым годом.
- `sokPack(x, y, s, rot = 0)` — пакет сока
- `orangeP(x, y, s = 1, rot = 0)`
- `halfOrange(x, y, s = 1, rot = 0)`
- `drinkGlass(x, y, s, col, o = {})`
- `sugarSpoon(x, y, s, rot = 0)`
- `bucketP(x, y, s, fill, rot = 0)`
- `juiceTank(x, y, s, t)`
- `dumbbellP(x, y, s, col)`
- `speedAt(t)`
- `strideF(v)` — циклов бега в секунду при скорости v
- `runPh(t)`
- `beltOff(t)` — лента едет ровно со скоростью опорной стопы — ноги не скользят
- `treadBack(t)`
- `treadConsole(t, press = 0)`
- `plyoBox()`
- `winterCity(t)`
- `gymWall(t)`
- `gymFloor(t)`
- `orangesOnBox(t)`
- `gymFg(t)`
- `gymLight(t)`
- `plankBg(seed, t)`
- `spoonsIns(t, c)` — стакан 250 мл: кола — 6 ложек, апельсиновый сок — 5
- `whoIns(t, c)` — ВОЗ: сахар в соке — «свободный», как в газировке
- `tankIns(t, c)` — бак без воздуха до года → вкус пропадает → возвращают ароматом
- `drinkIns(t, c)` — что делать: вода, апельсин целиком, сок — 150 мл

## hf/episodes/ep43/set.js — Эп. 43 «Морковь — и видишь в темноте?» — декорация: ангар музея авиации, «Ночь в музее», свет погашен.
- `carrotP(x, y, s = 1, rot = 0, bite = 0)`
- `carrotBag(x, y, s, t)`
- `catFoodCan(x, y, s, rot = 0)`
- `goggles()`
- `flashP(x, y, s, rot, on)`
- `paperP(x, y, s, rot, head = 'КОШАЧИЙ ГЛАЗ')`
- `bomberP(x, y, s, rot = 0, col = '#1c2030')`
- `nightFighter(x, y, s, rot = 0)`
- `radarDish(x, y, s, t)`
- `airSky(t)`
- `hangarWall(t)`
- `hangModels(t)`
- `hangarFloor(t)`
- `planeBody(t)`
- `propeller(t, hit = 0)`
- `signP(x)`
- `dust(t)`
- `ropeFg(t)`
- `hangarLight(t, o = {})`
- `mapBg(seed, t)`
- `catsEyeIns(t, c)` — 1940: ночь, прожекторы, пилот сбивает бомбардировщики
- `radarIns(t, c)` — газета: «ест морковь!» → на самом деле бортовой радар
- `hillIns(t, c)` — излишек: 100 000 тонн
- `vitIns(t, c)` — витамин A: помогает только при нехватке

## hf/episodes/ep44/set.js — Эп. 44 «Почему кот лезет в коробку?» — декорация: день переезда, полупустая квартира, морозное солнце.
- `boxTop(k, t)` — задняя стенка и клапаны (позади Тома)
- `boxFront(k, t, o = {})` — передняя стенка: закрывает тело Тома; k 1 — открыта, 0 — закрыта и заклеена
- `catHouse(x, t)`
- `tapeRoll(x, y, s, rot = 0)`
- `manualP(x, y, s, rot)`
- `tapeSquare(k)`
- `catIco(x, y, s, col, calm, seed, t = 0)`
- `miniBox(x, y, s, seed)`
- `snowRoofs(t)`
- `moveWall(t)`
- `moveFloor(t)`
- `ladderP()`
- `pileP()`
- `moveFg(t)`
- `moveLight(t)`
- `cardboardBg(seed, t)`
- `shelterIns(t, c)` — приют: 19 кошек, одним — коробки, другим — нет
- `calmIns(t, c)` — успокоились: 3 дня против 2 недель
- `warmIns(t, c)` — коту уютно от +30, а дома +22
- `kanizsaIns(t, c)` — квадрат, которого нет: зрительная иллюзия — и кот всё равно садится
- `boxTipsIns(t, c)` — что делать с коробкой

## hf/episodes/ep45/set.js — Эп. 45 «Телефон на зарядке всю ночь?» — декорация: общая комната хостела, 3:12 ночи, 12-й этаж.
- `phoneFace(kind, t, o = {})` — экран: 'alarm' | 'full' | 'panic' | 'chill' (координаты phoneCut: ±96 × ±190)
- `phoneAt(x, y, s, rot, kind, t, o = {})`
- `nightcap()`
- `sleepMask()`
- `pillowP(x, y, s, rot)`
- `plugP(x, y, s, rot)`
- `hostelCity(t)`
- `hostelWall(t, o = {})`
- `hostelFloor(t)`
- `bunkBack(t)`
- `ladderB()`
- `nightStand(t, o = {})`
- `hostelFg(t)`
- `hostelLight(t, o = {})`
- `quiltBg(seed, t)`
- `fullIns(t, c)` — 100 % → электроника отключает ток
- `oldBattery(x, y, s, age, t)`
- `agingIns(t, c)` — часами 100 % → батарея стареет
- `planIns(t, c)` — «умная» зарядка: 80 % ночью → 100 % к подъёму
- `heatIns(t, c)` — под подушкой жарко; выше 35° не заряжать
- `fireIns(t, c)` — пожарные службы: не заряжать во сне
- `deskIns(t, c)` — на столе, не в постели; чехол греется — снять
- `facade(t, t0)`

## hf/episodes/ep46/set.js — Эп. 46 «Без шапки простудишься?» — декорация: предбанник деревенской бани, ясный морозный день.
- `ushanka(x, y, s, rot, col, o = {})` — шапка-ушанка; o.down — уши опущены, o.ears — прорези с ушами Тома
- `hatStack()`
- `wetHair()`
- `tomHat()`
- `icicleHat()`
- `mugP(x, y, s, rot, o = {})`
- `virusP(x, y, s, t, col = '#8ad04a', o = {})`
- `steam(x, y, t, n, a, w = 60)`
- `kolya(t, sn)` — голова дяди Коли в окошке парной; sn 0..1 — чих
- `village(t)`
- `banyaWall(t, o = {})`
- `banyaMid(t, o = {})`
- `samovar(x, y, s, t)`
- `soapP(x, y, s)`
- `teaTable(t, o = {})`
- `stitch(x0, y0, w, s = 1)`
- `banyaFg(t)`
- `banyaLight(t, o = {})`
- `linenBg(seed, t)`
- `virusIns(t, c)` — простуду вызывает вирус
- `legPair(x, y, s, wet)`
- `cardiffIns(t, c)` — Кардифф, 2005: 90 человек, ноги в холодной воде
- `crowd(n, t, t0, t1, col)`
- `resultIns(t, c)` — 13 из 90 против 5 из 90
- `testIns(t, c)` — анализов на вирус не брали
- `noseIns(t, c)` — догадка: вирус уже сидел в носу, холод помог
- `washIns(t, c)` — мыть руки с мылом: простуд примерно на 1/5 меньше

## hf/episodes/ep47/set.js — Эп. 47 «Сушилка для рук чище полотенец?» — декорация: туалет торгового центра перед Новым годом.
- `dryerP(x, y, s, t, on, o = {})`
- `rollP(x, y, s, o = {})`
- `paperTrail(x0, y0, x1, y1, k)`
- `pegHat()`
- `wetTufts()`
- `sinkP(x, y, s, t, on)`
- `soapBottle(x, y, s)`
- `mall(t)`
- `wcWall(t, o = {})`
- `wcMid(t, o = {})`
- `counterP(t, o = {})`
- `wcFg(t)`
- `wcLight(t, o = {})`
- `duckBg(seed, t)`
- `dishP(x, y, s, n, t, k = 1)`
- `dishIns(t, c)` — чистая чашка под сушилкой, 30 секунд → до 60 колоний
- `jetIns(t, c)` — в 27 раз больше бактерий в воздухе, чем у полотенец
- `payIns(t, c)` — заплатили производители бумажных полотенец
- `cdcIns(t, c)` — годится и то и другое; мыть с мылом, вытирать насухо

## hf/episodes/ep48/set.js — Эп. 48 «Зачем кот ложится на ноутбук?» — декорация: кофейня-коворкинг вечером в снегопад.
- `lapP(x, y, s, o = {})` — ноутбук: экран к зрителю, клавиатура-основание; o.scr — рисует экран (−190..190 × −120..120), o.bust — раздавлен
- `chatP(n, t, big = 1)`
- `wandP(x, y, tx, ty, t)`
- `radiatorP(x, y, t)`
- `stoolP(x, y)`
- `cupP(x, y, s, t)`
- `street48(t)`
- `wall48(t)`
- `mid48(t)`
- `table48(t, o = {})`
- `fg48(t)`
- `light48(t)`
- `clothBg(seed, t, c1 = '#2a8a88', c2 = '#38a09c')`
- `chatIns(t, c)` — 47 твёрдых знаков начальнику
- `stareIns(t, c)` — три часа в экран, а не на кота
- `catTop(x, y, s, a, t)`
- `pickIns(t, c)` — еда, игрушка, запах или человек → половина выбрала человека
- `pctIns(t, c)` — 65 % времени — с человеком
- `decoyIns(t, c)` — обманка: старый ноутбук рядом
- `bossIns(t, c)` — ответ начальника

## hf/episodes/ep49/set.js — Эп. 49 «Молния: спасут ли шины?» — декорация: пшеничное поле в грозу.
- `boltP(x0, y0, x1, y1, seed, w = 14, a = 1)`
- `cloudP(x, y, s, col, seed)`
- `tyreFront(y, seed, k = 1)`
- `tyresBack(P)`
- `tyresOn(P, t, jit = 0)`
- `wheelP(x, y, r, seed, flat = 0)`
- `bucketP(x, y, s, rot = 0, o = {})`
- `teaP(x, y, t)`
- `rainP(t, n, x0, x1, y0, y1, seed, L = 60, a = 0.45, w = 3.5)`
- `flashK(t)`
- `sky49(t)`
- `field49(t)`
- `birchP(t, b)`
- `mid49(t, o = {})`
- `carBack(t)`
- `carFront(t, g = 0)`
- `fg49(t)`
- `light49(t)`
- `stormBg(seed, t, c1 = '#3a3a9e', c2 = '#4646b0')`
- `gapIns(t, c)` — километры воздуха против сантиметра резины
- `miniCar(x, y, s, o = {})`
- `cageIns(t, c)` — ток бежит по кузову и рвёт колёса
- `sunIns(t, c)` — ×5 горячее поверхности Солнца
- `ruleIns(t, c)` — железо внутри не трогать, ждать полчаса, кабриолет не считается

## hf/episodes/ep50/set.js — Эп. 50 «8 пауков в год — во сне?» — декорация: чердак дачи ночью.
- `mothP(x, y, s, t, o = {})`
- `arkP(x, y, s, t, o = {})` — паук Аркадий: o.fear 0..1 — дрожит, o.bag — чемоданчик, o.thread — нить вверх
- `webP(x, y, R, a0, a1, seed)`
- `pillowP(x, y, s, rot = 0)`
- `capP(t)`
- `tapeP(x, y, k = 0, rot = 0)`
- `night50(t)`
- `attic50(t)`
- `mid50(t)`
- `trunk50(t, o = {})`
- `lamp50(t)`
- `fg50(t)`
- `light50(t)`
- `quilt(seed, t, C = ['#4a5ad0', '#5a6ae0', '#3a4ab8', '#6a7af0'])`
- `zeroIns(t, c)` — куратор ждёт доказательств: ноль
- `quakeIns(t, c)` — дыхание, храп, сердце — для паука землетрясение
- `trollIns(t, c)` — анаграмма: буквы имени переезжают
- `checkIns(t, c)` — красивая цифра → откуда она

## hf/episodes/ep51/set.js — Эп. 51 «Язык примёрз к железу?» — декорация: зимняя детская площадка, мороз −10°, розовое утро.
- `kettleP(x, y, s, rot = 0, t = 0, o = {})`
- `cupT(x, y, t)`
- `scarfP(y0, C, tail = 1, t = 0)`
- `knitHat(t)`
- `tongueP(ax, ay, bx, by, jit = 0)`
- `flakeP(x, y, r, a = 1)`
- `sky51(t)`
- `yard51(t)`
- `snowP(t, n, seed, r0, r1, v, a = 0.95)`
- `mid51(t)`
- `poleP(x, y0, y1, seed)`
- `swing51(t, sx)`
- `pileP()`
- `fg51(t)`
- `light51(t)`
- `knit(seed, t, c1 = '#c8344a', c2 = '#d84a5e')`
- `pigTongue(x, y, s, bite, t)`
- `labIns(t, c)` — 84 свиных языка, больше половины опытов — кусок на железе
- `frostIns(t, c)` — термометр: опаснее всего −5…−15
- `heatIns(t, c)` — железо забирает тепло мгновенно, слюна замерзает
- `helpIns(t, c)` — дыши, тёплая вода, не дёргай

## hf/episodes/ep52/set.js — Эп. 52 «Акула чует кровь за километр?» — декорация: океанариум.
- `sharkP(x, y, s, t, o = {})` — акула смотрит вправо; flip — влево; o.fear — испуг; o.bored
- `fishP(x, y, s, col, t, seed, flip)`
- `turtleP(x, y, s, t)`
- `jellyP(x, y, s, col, t, i)`
- `ticketP(x, y, rot)`
- `dropB(x, y, s)`
- `goldP(x, y, t)`
- `snorkP()`
- `ringP(P, t)`
- `water52(t)`
- `wall52(t)`
- `mid52(t)`
- `touch52(t, o = {})` — контактный бассейн с рыбками: бортик — опора Тома
- `fg52(t)`
- `light52(t)`
- `seaBg(seed, t, C = ['#1a7ac0', '#2a92d8', '#1466a8', '#3aa8e8'])`
- `limitIns(t, c)` — 5 видов → 1 капля на миллиард → бассейн во дворе
- `movieIns(t, c)` — у обычной рыбы нет своего кино
- `stereoIns(t, c)` — запах доходит до одной ноздри раньше → туда поворот
- `biteIns(t, c)` — 65 неспровоцированных укусов за 2025 на весь мир
- `plastIns(t, c)` — заклей порез, не купайся

## hf/episodes/ep53/set.js — Эп. 53 «Кот не слышит своё имя?» — декорация: осенний двор, золотой вечер.
- `leafP(x, y, r, rot, col)`
- `rainLeaves(t, n, seed, r0, r1, v)`
- `sky53(t)`
- `wall53(t)`
- `mid53(t)`
- `canP(x, y, rot)`
- `garage53(t)`
- `fg53(t)`
- `light53(t)`
- `zoyaP(x, y, s, t, o = {})`
- `herb(seed, t, c = '#ffb84a', c2 = '#ffa52e')`
- `catF(x, y, s, col, o = {})`
- `japanIns(t, c)` — 78 котов, своё имя среди других слов — ухо повернулось
- `tenIns(t, c)` — меньше 10 % подошли
- `blinkIns(t, c)` — Сассекс 2020: медленно моргни

## hf/episodes/ep54/set.js — Эп. 54 «Полнолуние сводит с ума?» — декорация: обсерватория на холме, полнолуние.
- `starS(x, y, r, col = '#ffffff', a = 1)`
- `moonP(x, y, r, o = {})`
- `sky54(t)`
- `wall54(t)`
- `teleP(rot)`
- `mid54(t)`
- `globP(x, y, rot)`
- `desk54(t)`
- `fg54(t)`
- `light54(t)`
- `mixAmb(S)`
- `felt(seed, t, c = '#3a3ab0', c2 = '#4a4cc8')`
- `waveL(x0, x1, y, a, n, t)`
- `tideIns(t, c)` — океан большой — ты нет; прилива в ванне нет
- `nurseP(x, y, s, yes)`
- `montIns(t, c)` — верят 8 из 10; 771 пациент; связь 0
- `sleepIns(t, c)` — за 3–5 дней до полнолуния ложатся позже
- `tipsIns(t, c)` — шторы, раньше, не звони

## hf/episodes/ep55/set.js — Эп. 55 «Почему пальцы сморщились в воде?» — декорация: крытый аквапарк, солнечный день.
- `duckP(x, y, s, rot = 0)`
- `palmP(x, y, s, t, seed)`
- `sky55(t)`
- `wall55(t)`
- `mid55(t)`
- `rimP(t)`
- `signP(t)`
- `post55(t)`
- `fg55(t)`
- `light55(t)`
- `fingerP(x, y, s, w, o = {})`
- `tile(seed, t, c = '#38c0c8', c2 = '#2aa8b2')`
- `nerveIns(t, c)` — нерв → сосуды сжались → подушечка худеет → складки; повреждён нерв — гладкий
- `tireIns(t, c)` — протектор; мокрые шарики быстрее
- `repIns(t, c)` — повторили на 40 людях: разницы ноль
- `patIns(t, c)` — узор повторяется

## hf/episodes/ep56/set.js — Эп. 56 «Ожог — мазать маслом?» — декорация: ночная новогодняя ярмарка, снег.
- `snow56(t, n, seed, r0, r1, v)`
- `garl(P, t, n, seed)`
- `sky56(t)`
- `stallP(x, y, c, s, t, seed)`
- `wall56(t)`
- `mid56(t)`
- `bucketP(x, y, s, rot = 0, full = 1)`
- `tapW(t)`
- `flameP(x, y, s, t)`
- `lidP(x, y, rot = 0)`
- `counter56(t)`
- `fg56(t)`
- `light56(t)`
- `palmHand(x, y, s, col, o = {})`
- `cloth(seed, t, c = '#ff6a5a', c2 = '#ffffff')`
- `nhsIns(t, c)` — NHS: ни масла, ни крема, ни льда
- `tapIns(t, c)` — кран, прохладная вода, 20 минут
- `ausIns(t, c)` — Австралия: ~2500 детей, 20 минут под водой — пересадка кожи реже
- `filmIns(t, c)` — плёнка; больше ладони или лицо — к врачу

## hf/episodes/ep57/set.js — Эп. 57 «Кактус спасает от монитора?» — декорация: офис на высоком этаже, солнечный день.
- `cactusP(x, y, s, k, rot = 0)`
- `sky57(t)`
- `wall57(t)`
- `shelfP(t)`
- `cordP(t)`
- `cactFall(t)`
- `mid57(t)`
- `monP(x, t)`
- `mugP(x, y, rot = 0)`
- `desk57(t)`
- `fg57(t)`
- `light57(t)`
- `cork(seed, t, c = '#e0a868', c2 = '#cc9250')`
- `monF(x, y, s, t, fn)`
- `wavesF(x, y, t, n, r0, dr, a0, a1, col, al = 1)`
- `turkIns(t, c)` — Турция 2019: кактусы перед и за монитором — поле то же
- `bigIns(t, c)` — были и огромные
- `fieldIns(t, c)` — рентгена нет; поле слабеет с шагом
- `eyeF(x, y, s, b, red)`
- `eyeIns(t, c)` — моргаем реже → вытянутая рука → каждые 20 минут в окно
- `monP57(x, y)`

