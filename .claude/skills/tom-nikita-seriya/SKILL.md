---
name: tom-nikita-seriya
description: Новая серия «Тома и Никиты» под ключ — маршрут от темы до готового видео, текста для выкладки и пуша в master, с командами и критериями готовности. Использовать, когда просят сделать ролик, серию или мультик про что-то, найти темы и сделать ролики, или говорят «давай следующую тему».
---

# Новая серия под ключ

Правила качества — `CLAUDE.md` §4. Здесь порядок работы: шаги 3–4 и 6–8 зависят друг от друга, менять их местами нельзя. Длинный горизонтальный ролик для YouTube — `dlinnyj.md` рядом.

**1. Тема и факты** (`tom-nikita-temy`). Тема от пользователя; если сказано «следующую» — первая строка `trends.md` §6 без пометки «сделана». Факты — WebSearch «standard», запросы одним сообщением, 2 источника на цифру.

**2. Сценарий** (`tom-nikita-scenarij`). Голос героев — 2–3 последние серии из `tom-nikita-kanal/scripts.md` (`grep -n "EP41" -A14`). Записать `episodes/epNN_<слово>/script.json`, голоса и темп — из `episodes/ep41_kofe/script.json`.

**3. Озвучка**
```bash
python3 pipeline/tts.py episodes/epNN_x && .venv/bin/python -I pipeline/transcribe.py episodes/epNN_x/vo/*.mp3 2>&1 | grep '|'
```
Теги «[…]» не прочитаны вслух, слова на месте (опечатки расшифровки — не страшно). Плохая реплика — `tts.py episodes/epNN_x t03`.

**4. Таймлайн**
```bash
.venv/bin/python pipeline/voice_v2.py episodes/epNN_x | tail -2 && python3 pipeline/words.py episodes/epNN_x
```
Длиннее 60 с — сократить реплику и переозвучить её или уменьшить `after`; `tempo` не поднимать. Проверить расшифровкой, что концы реплик в `out/voice.wav` целы.

**5. Декорация и сцены** (`tom-nikita-kod`). Донор — `hf/episodes/ep41/` (или ближайшая по позе из `episodes/INDEX.md`): структура оттуда, декорация, вставки и гэги — новые. `episode.json`: `{"engine":"engine2","timeline":"../episodes/epNN_x/out/timeline.json","scripts":["set.js","scenes.js"]}`. `hf/episodes/_template` — плоская камера без 2.5D, не брать.

**6. Кадры** — каждая склейка и ключевые слова, 20–25 моментов:
```bash
cd hf && python3 tools/mkpage.py epNN >/dev/null && node tools/dbg.cjs build/epNN/film | tail -2 && tools/make.sh epNN snap 0.5,2.5,…
```
Read `build/epNN/snaps/sheet.jpg`, пройти `CLAUDE.md` §5, исправить, переснять изменённое (`rm -rf build/epNN/snaps` перед снимком).

**7. Звук** — `sound.json` по донору (метки = имена `CUE`), `tools/make.sh epNN sound | tail -3`; `levels` крутить до целей LU (обычно `music` 0.22, `fx` 0.55).

**8. Рендер** — в фоне:
```bash
cd hf && tools/make.sh epNN all epNN_x > build/epNN/make.log 2>&1; echo "exit $?" >> build/epNN/make.log; grep -E "exit|длительность" build/epNN/make.log
```
Пока идёт — `publish/epNN_x.txt` (`tom-nikita-vykladka`) и учёт из `CLAUDE.md` §6. Несколько серий подряд: сначала сценарии и озвучка всех, потом сцены и рендеры по очереди.

**9. Приёмка** — Read `out/epNN_x_sheet.jpg` → коммит → пуш ветки → `git checkout master && git merge --ff-only <ветка> && git push origin master && git checkout <ветка>` → видео и текст выкладки пользователю (SendUserFile). Итог — коротко: тема, факты с источниками, что проверить на слух.

## Готово, когда
- Видео ≤ 60 с и < 28 МиБ, `exit 0`, контакт-лист прошёл `CLAUDE.md` §5.
- Факты проверены, есть `publish/epNN_x.txt`, учёт обновлён, всё в `master`.

## Экономия лимитов
Большие файлы (`chars.js`, `props.js`, `engine.js`, `api.md`, `scripts.md`) — через `grep -n` и нужные строки. Один контакт-лист вместо отдельных кадров. Проверку длинной операции — по уведомлению, не опросом.
