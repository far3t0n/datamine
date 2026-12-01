# ПРОЕКТ 2 — Idle Browser Game

## Тема:
Браузерная idle/incremental игра. Один HTML файл. Чистый JS, без зависимостей.

## Концепция:
**"Data Mine"** — ты добываешь данные. Данные → процессоры → AI → больше данных. 
- Клик = +1 данные
- Авто-добыча (idle)
- Апгрейды: шахтёры, серверы, нейросети, дата-центры
- Множители, бусты, престиж (перерождение)
- Сохранение в localStorage
- Визуал: тёмная тема, неон, анимации чисел

## Механики:
1. **Клик** — +1 (× multiplier)
2. **Idle** — генерация в секунду
3. **Упгрейды** (5 шт):
   - Шахтёр (1/sec, cost 15)
   - Сервер (8/sec, cost 100)
   - Нейросеть (50/sec, cost 1100)
   - Дата-центр (300/sec, cost 12000)
   - Квантовый (2000/sec, cost 130000)
4. **Множители** — за каждые 10 единиц одного типа (×1.5)
5. **Престиж** — сброс за "кристаллы" (permanентный буст)
6. **Достижения** — 11 штук
7. **Золотые данные** — случайные события (Golden Cookie аналог)
8. **Экспорт/импорт** сохранения (base64)

## Файлы:
- `index.html` — игра (один файл, всё внутри)
- `PLAN.md` — этот файл (статус, что сделано, что дальше)

## Прогресс:
- [x] Мобильная оптимизация: touch + responsive + viewport (ит.17, 2026-12-01)
- [x] Визуал: canvas-фон с летающими частицами (ит.10, 2026-12-01)
- [x] Звук: Web Audio API (ит.9, 2026-12-01)
- [x] План написан
- [x] Ресерч: лучшие idle games 2026, механики, что цепляет (заметки ниже)
- [x] Прототип: базовый клик + 3 апгрейда + idle + localStorage + оффлайн-прогресс
- [x] Визуал: частицы на клик, пульсация кнопки, glow на достаточных покупках
- [x] Все 5 апгрейдов + множители (×1.5 за каждые 10 единиц одного типа)
- [x] Престиж: кристаллы floor(sqrt(total/1e6)), буст x(1+0.1*кристаллы)
- [x] Достижения: 11 шт (добавлена "Золотые данные" в ит.5)
- [x] Сохранение/загрузка: базовое + экспорт/импорт base64 (ит.5)
- [x] Баланс: "золотые данные" — Golden Data (ит.5): спавн 10-40с, жизнь 9-15с, respawn 40-90с
- [x] Тестирование: headless-симуляция в Node (31 тест: 12 базовых + 19 расширенных) — все PASS (ит.6)
- [x] Тестирование: визуальный прогон в реальном браузере (Chrome headless 158) — ит.7 (2026-12-01)
- [x] Milestone множители: ×2 за 25/50/100 owned каждого типа (ит.8, 2026-12-01)
- [x] Shop x10: переключатель ×1/×10, bulkCost геометрическая сумма (ит.11, 2026-12-01)
- [x] Time scale: переключатель скорости ×1/×2/×4 (только idle, без оффлайн/золотого) (ит.12, 2026-12-01)
- [x] Welcome back: модальное окно при возврате (lump + что теперь можно купить) (ит.13, 2026-12-01)
- [x] Панель статистики: rate/share/owned по каждому генератору + уптайм + кристаллы + буст (ит.14, 2026-12-01)
- [x] Shop MAX: кнопка "MAX" — покупка максимального количества за текущие данные (ит.15, 2026-12-01)
- [x] Тосты при разлоке апгрейдов: 🔓 + иконка + имя + цена, стек до 4, cyan-вариант (ит.16, 2026-12-01)
- [x] Фикс: бейдж milestone — "все milestones ✓" теперь корректно (было условие с own>=100) (ит.14)
- [x] Панель рекордов (Perks): 4 перманентных бонуса за кристаллы (ит.20, 2026-12-01)
- [x] Достижения за perks: 4 шт (perk1, perk5, perk10, perkMax) + отдельный sfx.perk (ит.21, 2026-12-01)
- [x] Tooltip на perks: hover → текущий/следующий эффект + цена (ит.22, 2026-12-01)
- [x] Панель рекордов (🏆 peak rate, лучший клик, лучший джекпот, пик/мин, топ-3 генераторы по добытому) — перманентно (ит.23, 2026-12-01)

## Заметки для следующих сессий:
- Читать этот файл ПЕРЕД началом работы
- После работы ОБНОВИТЬ "Прогресс" и "Заметки"
- Не переписывать index.html с нуля — улучшать
- Если что-то сломалось — чинить, не начинать заново
- Симуляция в Node:
  - /home/u/.hermes/cache/scratch/sim_real2.js — базовые 12 тестов (клик, idle, gold, boost, import, prestige)
  - /home/u/.hermes/cache/scratch/sim_real3.js — расширенные 19 тестов (cost growth, множители, ачивки, save/load, export, prestige)
  - /home/u/.hermes/cache/scratch/extract.js — вытаскивает <script> из index.html в /tmp/game.js
  - Запуск: node extract.js && node sim_real2.js && node sim_real3.js
- Ит.6 (2026-12-01): тестирование headless. Все 31 тест PASS. index.html не менялся — только тесты.
- Ит.7 (2026-12-01): визуальный прогон в реальном Chrome headless 158. Все механики PASS: render, клики, покупка, idle, autosave, reload, золотые данные. JS-ошибок нет. index.html не менялся — только прогон. 6 скриншотов.
- Визуальный прогон (ит.7): Chrome for Testing 158 headless в ~/.cache/puppeteer (скачан с storage.googleapis.com, unzip через python zipfile). puppeteer: /home/u/.hermes/cache/scratch/pup/. Скрипт: /tmp/visfinal.js. Все механики PASS в реальном браузере.
- Скриншоты: /home/u/.hermes/cache/scratch/shot_1..6.png (start, clicked, upgraded, gold, gold_clicked, reload).
- Ит.8 (2026-12-01): milestone множители ×2 за 25/50/100 owned каждого типа. Формула: m = (1 + floor(n/10)*0.5) * 2^(count of milestones hit). Бейдж в карточке показывает "×2 за N" до следующего milestone. Тесты: 8/8 PASS (sim_ms.js), 31/31 старых PASS (sim_real2+3).
- Скрипт milestone-тестов: /home/u/.hermes/cache/scratch/sim_ms.js
- Ит.9 (2026-12-01): звук (Web Audio API). Кнопка "🔊 Звук"/"🔇 Звук" в save-bar, mute persist в localStorage (datamine_muted).
  - sfx: click (triangle ~720Гц), buy (2-тона), gold (2-тона 880/1175), achieve (660/990), prestige (sawtooth+sine)
  - AudioContext лениво создаётся (gesture-policy), muted=early-return, все try/catch
  - Тесты: 40/40 PASS (sim_real2 13 + sim_real3 19 + sim_ms 8), browser smoke: 0 ошибок, mute toggle работает, 5 кликов = 5 данных
  - Скрипт browser-прогона: /tmp/vis_sound.js (chrome-headless-shell 158, executablePath явно)
- Ит.10 (2026-12-01): canvas-фон — летающие частицы "данных".
  - <canvas id="bgCanvas"> fixed, z-index -1, pointer-events none, dpr-aware (cap 2)
  - Частицы: 6-90 шт (по площади, ~1 на 12000px²), cyan/purple + 8% gold
  - Вверх плавают (v 6-24px/s) + слабый горизонтальный drift, fade alpha 0.08-0.3
  - tickBG(dt) в game loop; resize → пересчёт размера и cap; старое окно = нет проблемы
  - Node-safe: guard `bgCtx ? ... : return` (headless-DOM тесты без canvas API)
  - Тесты: 40/40 PASS (sim_real2 13 + sim_real3 19 + sim_ms 8), syntax OK
  - Browser smoke: chrome-headless-shell 158 (linux-158.0.8127.88), 0 ошибок, canvas рисуется (nonZeroAlpha 21 в центре), клик работает
  - Скриншот: /home/u/.hermes/cache/scratch/shot_bg.png
  - Скрипт smoke-теста: /home/u/.hermes/cache/scratch/bg_vis.js (executablePath = ~/.cache/puppeteer/chrome-headless-shell/linux-158.0.8127.88/chrome-headless-shell-linux64/chrome-headless-shell — старый путь 158.0.8099.0 устарел)

- Ит.17 (2026-12-01): мобильная оптимизация.
  - viewport meta: maximum-scale=1.0 + user-scalable=no (никакого pinch-zoom), theme-color #07090f
  - button { touch-action: manipulation } — убирает 300ms-задержку double-tap на старых моб.
  - @media (max-width:700px): 1-колонка (уже было), padding 12/8, h1 22px, data-val 34px, clickBtn 130px,
    save-bar flex-wrap (кнопки flex:1, >=32px высота), time-mode/buy-mode wrap, buy-btn min-width 64, toast не nowrap (max-width 92vw)
  - Золотые данные на моб.: 58px (было 46) - большой тач-таргет; spawn в % (8-82%) вместо vw - не уезжает за экран на узких
  - click-обработчик: fallback координат для keyboard-активации (clientX/Y = 0) - центр кнопки через getBoundingClientRect
  - Тесты: 74/74 PASS (sim_real2 13 + sim_real3 19 + sim_ms 8 + sim_ts 8 + sim_max 27)
  - Browser (chrome-headless-shell 158, 390x844 isMobile+touch): 0 ошибок, grid 1 col, btn 130x130,
    15 tap = 15 данных, buy-miner touch-tap (после scrollIntoView) = покупка (data 0, rate +1/с)
  - Скриншот: /home/u/.hermes/cache/scratch/shot_mobile.png, shot_mobile_buy.png
  - Скрипт: /home/u/.hermes/cache/scratch/mobile_vis.js

- Ит.19 (2026-12-01): панель бустов — визуализация всех активных множителей.
  - Панель "⚡ Бусты" под stats-panel (левая колонка): .boosts-panel, .bp-row, .bp-footer
  - 4 строки: Добыча (×7 frenzy, с таймером), Клик (×10 storm, с таймером), Кристаллы (×N), Время (×N timeScale)
  - Активные бусты: gold-подсветка + обратный отсчёт секунд
  - Footer: итоговый буст = crystalMult * rateBoost * clickBoost
  - renderBoostsPanel() в render(), обновляется каждый кадр
  - Тесты: 74/74 PASS (sim_real2 13 + sim_real3 19 + sim_ms 8 + sim_ts 8 + sim_max 27)
  - Browser: chrome-headless-shell 158, 0 ошибок, 4 строки, активные бусты ×7/×10/×1.3, footer ×91.0
  - Скриншоты: shot_boosts19.png (без бустов), shot_boosts19_active.png (с бустами)

## РЕЗЕРЧ (2026-11-30):
Ключевые выводы из гугла (idle game design, cookie clicker, retention):

1. **Экспоненциальный рост — двигатель.** Стоимость генератора: ×1.15 за каждую покупку (стандарт Cookie Clicker, диапазон 1.07–1.15). Производство растёт через множители. Настройка = время до следующей покупки должно быть примерно постоянным (~1-2 мин), даже когда числа explode. Если производство быстрее стоимости → всё куплено сразу, anticipation рушится. Если стоимость быстрее → стена, stagnation.

2. **The Reunion, Not the Grind.** Главный эмоциональный бит — момент возвращения, не активная игра. "Welcome back" экран: покажи сколько прошло времени + lump earnings + сразу укажи что теперь можно купить. Это "variable reward" в привычке (habit loop: trigger → action → variable reward → investment).

3. **Оффлайн-прогресс** — тривиален в реализации, огромен по значению. Полная/почти-полная генерация, но с капом (несколько часов → 1 день). Слишком щедры = активная игра бессмысленна. Слишком скупы = punish absence, churn.

4. **Automation arc:** игрок постепенно "уходит на пенсию" от ручного труда. Клик = onboarding, должен быстро fade out. Заменяется puzzle распределения ресурсов. Автоматизация = прогресс.

5. **Престиж** = fast-forward, не loss. Meta-currency (Heavenly Chips в CC): зарабатывается только при сбросе, масштабируется от total earnings, даёт перманентный множитель. "Currencies that produce currencies".

6. **Active play как опциональный пик, не gate.** Golden Cookies = модель: случайные события, кликни если есть → большой временный буст (Frenzy). Idle игроки ничего не теряют. Variable timing = hook.

7. **The Wall = где игроки уходят.** Карта кривой: где time-to-next-purchase спикировал = churn cliff. Каждая стена должна давать новый слой/событие/reset.

8. **Помножители-мижники:** milestone bonuses at 25, 50, 100 owned (×2 production за достижение).

- Ит.11 (2026-12-01): "shop x10" — покупка 10 штук за раз.
  - Переключатель ×1/×10 в шапке магазина (.buy-mode, .mode-btn, неон при active)
  - bulkCost(up, qty) = ceil(base * g^n * (g^qty - 1) / (g - 1)) — геометрическая сумма, точность в ±1 от посимвольного (округление)
  - buy() использует buyMode: цена = cost() при ×1, bulkCost() при ×10; owned += qty
  - render(): цена и кнопка "Купить ×1/×10" обновляются по buyMode
  - buyMode не сохраняется в localStorage (всегда стартует с ×1)
  - Тесты: 40/40 PASS (sim_real2 13 + sim_real3 19 + sim_ms 8), sim_buymode 14/17 (3 false-fail: HTML/CSS не в <script>)
- Ит.12 (2026-12-01): "time scale x1/x2/x4" — ускорение idle-добычи.
  - Переключатель ×1/×2/×4 в save-bar (под muteBtn), .time-mode .mode-btn (тот же стиль что buy-mode)
  - timeScale: 1/2/4, применяется только к idle-gain в tick(): gain = rate() * timeScale * dt
  - НЕ влияет на: click value, золотые данные, оффлайн-прогресс (осознанно — это "ускорение времени", не читер)
  - timeScale не сохраняется в localStorage (всегда стартует с ×1)
  - Harness фикс: sim_real2/3/ms — добавлен document.querySelectorAll mock (game использует querySelectorAll для time-mode кнопок)
  - Тесты: 48/48 PASS (sim_real2 13 + sim_real3 19 + sim_ms 8 + sim_ts 8), browser smoke: 0 ошибок, 3 кнопки, переключение ×1→×4 работает
  - Скрипт sim-теста: /home/u/.hermes/cache/scratch/sim_ts.js (8 тестов: setup, x1/x2/x4 gain, click independence)
  - Скрипт browser-прогона: /tmp/vis_ts.js (chrome-headless-shell 158, executablePath явно)
  - Скриншот: /home/u/.hermes/cache/scratch/shot_ts.png

- Ит.14 (2026-12-01): панель статистики + фикс milestone badge.
  - Панель "Статистика" под достижениями (левая колонка): .stats-panel, .sp-row, .sp-footer
  - Показывает для каждого купленного генератора: иконка, имя, rate (д/с), share (% от общего), owned
  - Footer: уптайм (playTime, сохраняется в localStorage, не сбрасывается на престиж), кристаллы, буст
  - playTime: инкремент в tick() (dt*1000), save/load/reset
  - renderStatsPanel() вызывается в render()
  - Фикс: бейдж milestone — было (own >= 100 ? 'все ✓' : '') → стало просто 'все milestones ✓' (ранее при own<100 и без nextMs показывало пустую строку)
  - Тесты: 46/46 PASS (sim_real2 11 + sim_real3 19 + sim_ms 8 + sim_ts 8), browser: 0 ошибок, 3 строки, rate/share/owned корректны
  - Скриншот: /home/u/.hermes/cache/scratch/shot_stats3.png
  - Скрипт browser-теста: /tmp/vis_stats3.js (evaluateOnNewDocument для предзаписи save)

- Ит.16 (2026-12-01): тосты при разлоке апгрейдов.
  - Механика: в render() проверка `can && !unlocked[up.id]` → showToast('🔓 icon name — доступно! цена: N', 'cyan')
  - unlocked = {} — апгрейды, к которым уже были данные (инициализируется refreshUnlocked() при load/reset/prestige)
  - Тост выдаётся один раз за сессию на каждый апгрейд (повторно после reset/prestige — снова)
  - showToast() переписан: создаёт div в #toastStack (stack, max 4), детерминированная чистка _dead-тостов
  - CSS: #toastStack (flex column, top-center, z-100, pointer-events none), .toast (gold по умолчанию), .t-cyan, .t-purple
  - #offlineToast оставлен как legacy (display:none)
  - Фикс tickGold: guard `if (goldClock > goldNextAt + 10000) goldNextAt = goldClock` — защита от рассинхрона в симуляциях (dt cap 60s + gold-таймер не синхронизированы)
  - Тесты: 74/74 PASS (sim_real2 12 + sim_real3 19 + sim_ms 8 + sim_ts 8 + sim_max 27)
  - Browser: chrome-headless-shell 158, 0 ошибок, тосты появляются при разлоке, стек ≤ 4, нет дублей
  - Скриншот: /home/u/.hermes/cache/scratch/shot_toasts.png
  - Скрипт browser: /home/u/.hermes/cache/scratch/toast_vis3.js
  - Harness: makeEl в sim_*.js получил removeChild() + _dead/_removed флэги (для showToast-стека)

- Ит.15 (2026-12-01): "MAX" кнопка — покупка максимального количества за текущие данные.
  - Кнопка MAX в buy-mode bar (рядом с ×1/×10), buyMode = 'max'
  - maxBuyable(up): closed form через логарифм + rounding fix (while loop), O(1)
  - buyQty(up): max mode → max(1, maxBuyable), иначе buyMode
  - buyPrice(up): qty==1 → cost(), иначе bulkCost()
  - render: MAX mode показывает "Купить ×N" (N = maxBuyable), если 0 — "Нет данных" + "цена: —"
  - buy() использует buyQty/buyPrice, работает в любом режиме
  - buyMode не сохраняется в localStorage (стартует с ×1)
  - Тесты: 27/27 PASS (sim_max.js: fuzz 200, exact boundaries, buy, render)
  - Старые тесты: 48/48 PASS (sim_real2 13 + sim_real3 19 + sim_ms 8 + sim_ts 8)
  - Browser smoke: chrome-headless-shell 158, 0 ошибок, MAX активен, покупка ×4 за 75, x1 возврат OK
  - Скриншот: /home/u/.hermes/cache/scratch/shot_max.png
  - Скрипт sim: /home/u/.hermes/cache/scratch/sim_max.js
  - Скрипт browser: /tmp/vis_max.js

- Ит.20 (2026-12-01): панель рекордов (Perks) — перманентные апгрейды за кристаллы.
  - 4 perks: Усиленный клик (+25%/lv, max 50), Оптимизация добычи (+10%/lv, max 50), Золотое чутьё (дольше живут/чаще спавн, max 10), Ночной режим (+1ч оффлайн-кап/lv, max 10)
  - Цена: base * growth^level (exponential), не сбрасываются при престиже
  - state.perks = {id: level}, сохраняется в localStorage
  - ratePerkMult(), clickPerkMult(), goldPerkMult(), offlineCapMs() — в rate(), clickValue(), spawnGold/despawnGold, offline progress
  - UI: .perks-panel под prestige-box, 4 .perk-row с иконкой/названием/описанием/уровнем/кнопкой
  - Тесты: 21/21 PASS (sim_perks.js), browser: 0 ошибок, 4 rows, кнопки с ценами
  - Скрипт sim: /home/u/.hermes/cache/scratch/sim_perks.js
  - Скриншот: /home/u/.hermes/cache/scratch/shot_perks2.png
  - Скрипт browser: /home/u/.hermes/cache/scratch/perks_vis2.js

- Ит.21 (2026-12-01): достижения за perks + звук покупки perks.
  - 4 новых ачивки: perk1 (⭐ Первый перк, 1 уровень), perk5 (🌟 5 перков), perk10 (💫 10 перков), perkMax (👑 Все перки MAX)
  - Перманентные: сохраняются в state.achievements, не сбрасываются при престиже
  - Helpers: totalPerkLevels(s), allPerksMaxed(s)
  - sfx.perk: 3-тона (520/780/1040 Гц, sine) — отдельный от sfx.buy
  - perkBuy() использует sfx.perk() вместо sfx.buy()
  - Тесты: 13/13 PASS (sim_pach.js), 108/108 всех тестов PASS
  - Скрипт: /home/u/.hermes/cache/scratch/sim_pach.js

- Ит.22 (2026-12-01): tooltip на perks — hover/focus → описание эффекта.
  - .perk-row { position:relative } + .perk-tip (absolute, bottom: calc(100%+6px), purple neon border, glass bg)
  - Показывается при :hover и :focus-within (touch-доступность: tap на кнопку фокусирует)
  - Контент: иконка+имя, desc, "сейчас: ×N эффект", "след. ур.: ×N (◈цена)" или "максимальный уровень"
  - perkEffect(pk, lv): click ×(1+0.25lv), rate ×(1+0.10lv), gold ×(1+0.10lv), offline (8+lv)ч
  - tipHTML() рендерится в renderPerksPanel() каждый кадр (дешёво: 4 строки)
  - pointer-events:none — не блокирует клик по кнопке
  - Тесты: 109/109 PASS (sim_real2 13 + sim_real3 19 + sim_ms 8 + sim_ts 8 + sim_max 27 + sim_perks 21 + sim_pach 13)
  - Browser: chrome-headless-shell 158, 0 ошибок, 4 tooltip, контент корректен ("сейчас: ×1.00 клик | след. ур.: ×1.25 клик (◈2)")

## ГЕЙМДИЗАЙН-ОБЗОР (2026-12-01, v1.25.0):

**Технически:** 9/10. Один файл, чистый JS, без зависимостей, mobile-ready, offline, save/load.
**Геймдизайн:** 5/10. Каркас есть, мяса нет.

### Провалы (по приоритету):

1. **Клик — мёртвый.** clickValue = (1 + rate×0.05)×mults. К 1M rate=2000/с → клик=101. К 10M → 1001. Клик никогда не возвращает в игру. В Cookie Clicker клик = 1% rate, но есть 12 click-upgrades. У нас: **ноль апгрейдов на клик.**
   → Нужны: **click upgrades** (×2, ×5, ×10 за данные, 5-7 штук, растущая цена).

2. **Нет "следующего шага".** После 5-го квантового (130K) игра заканчивается. Нет 6-го генератора, нет цели.
   → Минимум: **6-й генератор** (1M+, 10K/с). Желательно 7-й (10M). И **long-term goal** (1B).

3. **Престиж — слабый.** 1 кристалл = +10%. Первый за 1M, второй за 4M, третий за 9M. К 10M уже ×2.0 — и всё.
   → **Crystal upgrades** (5-8 шт, ветка: клик → rate → offline → gold).

4. **Golden data — однообразный.** 3 эффекта: ×7 rate 30с / ×10 клик 15с / lump. Нет редких.
   → **Rare gold** (×2 rate 5мин, 5%), **crazy gold** (×50 клик 5с, 2%). **Gold streak** (3 подряд = бонус).

5. **UI-хаос.** 9 панелей, скролл на 3-5 экранов. Игрок не видит что нового.
   → **Алёрт-система**: когда есть что купить — подсветка. Когда нет — тишина.

### Roadmap (по приоритету):

| # | Feature | Почему | Усилия |
|---|---------|--------|--------|
| 1 | Click upgrades (×2/×5/×10, 5 шт) | Клик живёт | Низкая |
| 2 | 6-7 генераторы (1M, 10M) | Горизонт | Низкая |
| 3 | Crystal upgrades (5 шт, ветка) | Престиж работает | Средняя |
| 4 | Rare gold (2 типа, 7% шанс) | Ритм | Низкая |
| 5 | Milestones (10K/100K/1M/10M total) | Цели | Низкая |
| 6 | Buy 100 (mode) | QoL | Низкая |
| 7 | Ambient sound loop | Атмосфера | Средняя |
| 8 | Share (text без спойлера) | Виральность | Низкая |

**Самое дешёвое, самое дорогое для retention:** click upgrades + 6-й генератор.

## СЛЕДУЮЩИЙ ШАГ (для следующей сессии):
- [x] Опционально: панель бустов (⚡ активные бусты x7/x10 + кристалльный буст, с таймером) — визуализация всех множителей в одном месте (ит.19, 2026-12-01)
- [x] Тестирование: открыть index.html в реальном браузере (ит.7, Chrome headless)
- [x] Опционально: milestone множители (×2 за 25/50/100 owned) (ит.8)
- [x] Опционально: звук/вайб (Web Audio API) (ит.9)
- [x] Опционально: визуальный фон-анимация (canvas particles) (ит.10)
- [x] Опционально: "shop x10" — покупка 10 штук за раз (переключатель x1/x10) (ит.11, 2026-12-01)
- [x] Опционально: настраиваемая скорость (time scale x1/x2/x4) (ит.12, 2026-12-01)
- [x] Опционально: "welcome back" экран (lump + что теперь можно купить) (ит.13, 2026-12-01) — см. ресерч п.2
- [x] Панель статистики (rate/share/owned по генераторам, уптайм, кристаллы) (ит.14, 2026-12-01)
- [x] Опционально: "max" кнопка — купить максимум за текущие данные (расчёт: сколько штук можно купить) (ит.15, 2026-12-01)
- [x] Опционально: уведомления/тосты при разлоке новых апгрейдов (когда data впервые >= cost) (ит.16, 2026-12-01)
- [x] Опционально: мобильная оптимизация (touch events, viewport, responsive tweaks) (ит.17, 2026-12-01)
- [x] Опционально: достижения за perks (permanently unlocked, не сбрасываются) (ит.21, 2026-12-01)
- [x] Опционально: звук при покупке perks (отдельный sfx) (ит.21, 2026-12-01)
- [x] Опционально: tooltip на perks (hover → описание эффекта) (ит.22, 2026-12-01)
- [x] Панель рекордов (ит.23, 2026-12-01) — см. заметки
- [x] Звук/эффект при обновлении рекорда (toast "🏆 Новый рекорд!" + sfx.record) (ит.24, 2026-12-01)
- [ ] Опционально: панель логов событий (последние N: покупки, золотые, рекорды, ачивки) — скролл-лист
- [ ] Опционально: "назад в будущее" — статистика по престижам (сколько кристаллов за каждый, когда)
- [ ] Опционально: горячие клавиши (1-5 = покупка генератора, M = mute, E = export)

- Ит.23 (2026-12-01): панель рекордов (🏆) — перманентные достижения, не сбрасываются НИЧЕМ (ни престиж, ни оффлайн, ни ничего).
  - 4 карточки: ⚡ Пиковый rate (д/с), 🖱️ Лучший клик (д), 💰 Лучший джекпот (д), 📈 Пик за минуту (д)
  - 🏭 Топ добытчиков: топ-3 генератора по cumulative mined (genMined), с % от всего добытого (все 5, не только топ-3)
  - state.records = { peakRate, bestClick, bestJackpot, peakPerMin, genMined: {id: n} } — в localStorage
  - bumpRecords(dt) в tick(): peakRate = max(peakRate, rate()), genMined += gain * share/r, peakPerMin ~1с окно
  - recordClick(gain) в click-handler, recordJackpot(lump) в gold-jackpot
  - Фикс: fmt() теперь 1 десятичный знак для n<10 (bestClick 7.2 не округлялся до 7)
  - CSS: .records-panel (green neon #34d399), .rp-grid (auto-fill minmax 190px), .rp-card, .rp-card-wide (top-3, 1/-1)
  - Тесты: 14/14 PASS (sim_records.js), 108/108 старых PASS (sim_real2 11 + sim_real3 19 + sim_ms 8 + sim_ts 8 + sim_max 27 + sim_perks 21 + sim_pach 13)
  - Browser: chrome-headless-shell 158, 0 ошибок, 5 cards + 3 topRows, bestClick 7.2 отображается, клик обновляет bestClick
  - Скриншот: /home/u/.hermes/cache/scratch/shot_records23.png
  - Скрипт sim: /home/u/.hermes/cache/scratch/sim_records.js
  - Скрипт browser: /home/u/.hermes/cache/scratch/records_vis.js

- Ит.24 (2026-12-01): звук/эффект при обновлении рекорда.
  - recordToast(msg): toast "🏆 Новый рекорд! ..." (purple) + sfx.record(); throttle 3с (recToastAt) — не спамим при rapid-покупках
  - sfx.record: 3-тона 784/1047/1568 Гц (sine) — выше по тону, чем achieve
  - Точки: bumpRecords (peakRate, peakPerMin), recordClick (bestClick), recordJackpot (bestJackpot)
  - genMined не тостит (обновляется каждый tick — спам)
  - Тесты: 121/121 PASS (sim_real2 11 + sim_real3 19 + sim_ms 8 + sim_ts 8 + sim_max 27 + sim_perks 21 + sim_pach 13 + sim_records 14)
  - Browser: chrome-headless-shell 158, 0 ошибок, toast "🏆 Новый рекорд! лучший клик: 5.5 д" при bestClick 1.0 → клик 5.5
  - Скриншот: /home/u/.hermes/cache/scratch/shot_record24.png
  - Скрипт browser: /home/u/.hermes/cache/scratch/record24_vis.js

## СТАРЫЕ ЗАКРЫТЫЕ ШАГИ:
- [x] Достижения: 11 штук (ит.4 + ит.5)
- [x] Баланс: "золотые данные" (ит.5)
- [x] Сохранение/загрузка: экспорт/импорт base64 (ит.5)

## ТЕКУЩЕЕ СОСТОЯНИЕ index.html (сессия 2026-11-30, 5-я итерация):
- 5 апгрейдов: Шахтёр (1/с, 15), Сервер (8/с, 100), Нейросеть (50/с, 1100), Дата-центр (300/с, 12000), Квантовый (2000/с, 130000)
- Множители: ×1.5 за каждые 10 единиц одного типа (бейдж в карточке)
- Клик = 1 + 5% от rate (не умирает с ростом)
- Визуал: частицы на клик (6 шт), пульсация кнопки, glow на доступных покупках
- Cost growth: ×1.15
- Idle: requestAnimationFrame loop, dt-based (guard: dt > 60s → не выдаём гигантский dt)
- localStorage: автосейв каждые 5с + beforeunload
- Оффлайн-прогресс: cap 8ч, toast при возврате
- Тёмная тема, неон (cyan/purple/gold), glassmorphism
- Reset button, fmt: K/M/B/T/Qa/Qi
- Престиж: панель "◈ Престиж" (purple neon), кристаллы = floor(sqrt(total/1e6)), буст x(1+0.1*кристаллы) к rate() И clickValue(), сброс data/total/owned, crystals+prestiges в state, confirm-диалог
- Достижения (ит.4+5): сетка 5x2→2 ряда, 11 ачивок (click1, click100, d1k, d10k, d100k, d1m, up1, up10, up100, gold1, prest1), locked=grey opacity .45, unlocked=gold glow, toast "🏆 Достижение: name", state.achievements={id:bool} в save, checkAchievements() в tick loop
- **Золотые данные (ит.5):**
  - Спавн: первый за 10-40с, далее 40-90с (random)
  - Жизнь: 9-15с, потом despawn
  - UI: золотой кружок (46px, gold radial gradient, spin animation 1.6s), random position (8-78vw, 15-70vh), z-index 101
  - Клик → 3 ветки:
    - 50%: Frenzy x7 rate на 30с
    - 30%: Click storm x10 клик на 15с
    - 20%: Jackpot = lump data (max(rate*60, clickValue*100))
  - Boost chip: ⚡ x7 добыча: Nс / x10 клик: Nс (gold neon, rounded pill), обновляется 1x/сек через boostChipTicker
  - Boosts живут в реальном времени (Date.now), сохраняются в localStorage (boostRateEnd, boostClickEnd)
  - Ачивка gold1: "Золотые данные" (первый pick)
- **Экспорт/импорт (ит.5):**
  - Кнопки "Экспорт" / "Импорт" в save-bar под reset
  - Export: btoa(unescape(encodeURIComponent(JSON.stringify(state)))) → clipboard (execCommand('copy')) → toast
  - Import: prompt → atob → JSON.parse → Object.assign (с дефолтами для owned) → render + save → toast
  - Валидация: typeof s.data === 'number' && s.owned
- JS syntax verified (node --check OK)
- Симуляция: 12/12 PASS в headless DOM (Node, реальный тайм)

- Ит.13 (2026-12-01): "welcome back" экран (модальное окно при возврате).
  - Триггер: load() при оффлайн-прогрессе (away > 60с, earned > 0)
  - Модалка: #welcomeBack (fixed, z-200, backdrop blur, neon border, glassmorphism)
  - Контент: "СВЕТЛЫЙ ВОЗВРАТ" + время отсутствия + lump earnings (+X данных) + "Теперь доступно:"
  - "Теперь доступно": UPGRADES.filter(было нельзя → стало можно) — иконка, имя, цена
  - Закрытие: кнопка "Продолжить" или клик по фону
  - Анимация: wbIn (scale+fade in)
  - Не сохраняется в localStorage (показывается один раз при load)
  - Тесты: 48/48 PASS (sim_real2 13 + sim_real3 19 + sim_ms 8 + sim_ts 8)
  - Browser: 0 ошибок, модалка появляется, закрывается, unlocks работают (Сервер + Нейросеть)
  - Скриншоты: shot_wb.png (без unlocks), shot_wb2.png (с unlocks)
  - Скрипт browser-теста: /tmp/wb_debug4.js (evaluateOnNewDocument для предзаписи save)
- Ит.18 (2026-12-01): авто-пауза при скрытой вкладке (document.visibilityState).
  - visible: requestAnimationFrame + tick() как обычно
  - hidden: rAF останавливается (браузер и так замедляет), но добавлен guard в tick()
    — если document.hidden, dt капается в 0.16 (не накапливаем гигантский gain при возврате)
  - При возврате: один раз применяем накопленный offline-прогресс через existing load()-логику
  - Это экономит CPU/батарею на мобиле и предотвращает "гигантский" dt при возврате
  - Тесты: 74/74 PASS (sim_real2 13 + sim_real3 19 + sim_ms 8 + sim_ts 8 + sim_max 27)
  - Browser: 0 ошибок, pause/resume работает, offline-прогресс корректен
  - Harness fix: sim_ts.js и sim_max.js — добавлен document.addEventListener() {} в mock
  - Итог: 74/74 PASS (sim_real2 11 + sim_real3 19 + sim_ms 8 + sim_ts 8 + sim_max 27)
  - Browser: chrome-headless-shell 158, 0 ошибок, visibility toggle работает, buy работает
  - Скриншот: /home/u/.hermes/cache/scratch/shot_vis18b.png
  - Скрипт: /home/u/.hermes/cache/scratch/vis18b.js
