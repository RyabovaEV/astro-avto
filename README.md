# Киришские пассажирские автоперевозки (КПАП)

Статический сайт предприятия: расписания маршрутов, автошкола, сведения об организации, документы, вакансии.

## Стек

Astro 7 (статическая генерация, `ClientRouter`), TypeScript, Tailwind CSS v4, zod 4, Vitest, ESLint + Prettier. Node.js ≥ 22.12.

## Быстрый старт

```sh
npm ci
npm run dev        # http://localhost:4321
```

| Команда           | Назначение                                      |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | dev-сервер                                      |
| `npm run build`   | сборка в `dist/`                                |
| `npm run preview` | просмотр собранного сайта                       |
| `npm run check`   | проверка типов (`astro check`)                  |
| `npm run lint`    | ESLint (`lint:fix` — с автоисправлением)        |
| `npm test`        | юнит-тесты (`test:watch` — в режиме наблюдения) |
| `npm run format`  | Prettier                                        |

CI (`.github/workflows/ci.yml`) на каждый push/PR выполняет: `npm ci` → `check` → `lint` → `test` → `build`.

## Структура

```text
src/
├── components/   layout, sections (по страницам), ui, backgrounds
├── config/       навигация
├── content/      Markdown-контент (история, сведения об образовательной организации)
├── data/         JSON из CRM + zod-схемы и геттеры (*.ts)
├── layouts/      Layout (head, SEO, skip-link), PageLayout
├── pages/        маршруты
├── schemas/      zod-схемы маршрутов и программ
├── scripts/      чистые функции (форматирование, проверки актуальности) + тесты
└── styles/       global.css — дизайн-токены (CSS-переменные) и @theme
public/           robots.txt, изображения, favicons
```

## Данные из CRM

JSON-файлы в `src/data/` выгружаются из CRM и **не правятся вручную**. При сборке каждый файл валидируется zod-схемой — при некорректных данных сборка падает с указанием поля.

| Данные                     | Файлы                                                     |
| -------------------------- | --------------------------------------------------------- |
| Расписания                 | `src/data/routes/*.json`, `schedule-meta.json`            |
| Телефоны                   | `src/data/phones.json`                                    |
| Новости                    | `src/data/news.json`                                      |
| Сведения о предприятии     | `src/data/organization/organization.json`                 |
| Страховка                  | `src/data/insurance/insurance.json`                       |
| Цены и программы автошколы | `src/data/driving-school/pricing.json`, `programs/*.json` |
| Документы                  | `src/data/docs.json`                                      |
| Вакансии                   | `src/data/vacancies/vacancies.json`                       |

Тексты страниц «Сведения об образовательной организации» лежат в `src/content/` (Markdown) и правятся вручную. Цена обучения указана и в `pricing.json`, и в `src/content/education-info/education.md` — при изменении обновлять оба места.

Папка `public/documents/` (PDF-документы) в `.gitignore` и в репозиторий не попадает: перед сборкой её нужно положить локально.

## Расписания

Период действия задаётся в `src/data/routes/schedule-meta.json`:

- `current` — действующий период (`id`, `validFrom`, `validTo`);
- `upcoming` — следующий период или `null`.

Правила проверяются схемой: даты в формате `YYYY-MM-DD`, `validTo ≥ validFrom`, `upcoming.validFrom > current.validTo`.

Переключение «действующее / будущее» расписание делает inline-скрипт в `<head>` по дате Москвы до первой отрисовки. Без JavaScript оба расписания выводятся друг под другом с подписями периодов.

**Проверка при сборке.** Если `today > current.validTo`, production-сборка падает: расписание устарело. Обновите `schedule-meta.json` и выгрузку из CRM. Осознанный обход:

```sh
ALLOW_EXPIRED_SCHEDULE=1 npm run build            # bash
$env:ALLOW_EXPIRED_SCHEDULE="1"; npm run build    # PowerShell
```

**Проверка в dev.** Подмена даты: `/schedule/suburban/?mockToday=2027-01-02` (формат `YYYY-MM-DD`, работает только в `npm run dev`).

## Страховка

Если до окончания полиса (`insurance.json`) осталось ≤ 30 дней или он истёк, при сборке выводится предупреждение в консоль. Сборка не падает.

## Деплой (Рег.ру, статика)

Сборка на хостинге не выполняется:

1. `npm run build`
2. Загрузить содержимое `dist/` в корень сайта на хостинге (по FTP/файловому менеджеру), заменив прежние файлы.
3. Проверить главную, `/schedule/suburban/`, `/schedule/city/` и `/404.html`.

Адрес сайта для canonical/sitemap задан в `astro.config.mjs` (`site`).

## Доступность

Целевой уровень — WCAG 2.2 AA: skip-link, `<main id="main">`, видимый фокус, закрытие мобильного меню по Esc, подписи таблиц, работа без JS. Цвета берутся только из переменных `src/styles/global.css`.
