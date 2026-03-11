# Шаблон проекта

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![EN](https://img.shields.io/badge/lang-EN-lightgrey.svg)](./README.md)
[![RU](https://img.shields.io/badge/lang-RU-blue.svg)](./README.ru.md)

Набор переиспользуемых модулей для Next.js: UI админки, утилиты, провайдеры, виджеты, конфиги и API-роуты.

English version: [README.md](./README.md)

## AI-инструменты

При разработке и оформлении этого шаблона использовались AI-инструменты:

- ChatGPT
- Gemini
- Claude
- Cursor

## Что внутри

- `shared/admin` (`index.ts`) — компоненты и типы админки:
  - UI: `AdminButton`, `AdminCard`, `AdminBackButton`, `AdminInlineButton`, `AdminPageTitle`, `AdminLoading`
  - формы: `AdminFormCard`, `AdminFormGroup`, `AdminFormError`, `AdminInput`, `AdminTextarea`, `AdminSelect`, `AdminCheckbox`, `AdminFileUpload`, `AdminMultiFileUpload`, `AdminColorPicker`, `AdminToggleGroup`, `AdminRowSelect`
  - таблицы: `AdminTable`, `AdminTableRow`, `AdminPagination`
- `shared/utils` (`index.ts`) — общие утилиты и API-клиенты:
  - `cn`, `clamp`, `truncate`, `slugify`
  - `$api`, `$apiAdmin`
  - `formatPrice`, `formatDate`, `formatDateTime`
  - `searchParams`, `storage`, `sleep`, `noop`, `debounce`, `throttle`, `pick`, `omit`
  - `highlightSearch`, `uploadImage`, `deleteImage`, `imageUrlToPath`, `getBaseUrl`, `getErrorMessage`
- `shared/config` — централизованные константы:
  - `UPLOAD_DIR`, `MAX_FILE_SIZE`, `ALLOWED_TYPES` (настройки upload API)
  - `COOKIE_NAME`, `MAX_AGE` (настройки auth cookie)
  - `onest` (шрифт `next/font/google`)
- `shared/providers` — `QueryProvider` и `GoogleRecaptchaProvider`
- `shared/lib/confirm-dialog.tsx` — `ConfirmProvider` и `useConfirm`
- `shared/styles/admin.css` — стили админки
- `widgets/admin-left-panel` — боковая панель админки
- `widgets/admin-form-template` — шаблонный каркас формы (заголовок, ошибки, кнопки действий)
- `app/api` — готовые route handlers:
  - `check-captcha` (валидация reCAPTCHA v3)
  - `auth/set-cookie` (установка `accessToken` в httpOnly cookie)
  - `upload/[...path]` (upload/delete изображений в `public/uploads`)
- `layout-admin.tsx` — пример layout для группы роутов `(admin)`
- `layout-auth-admin.tsx` — вариант layout для страниц авторизации админки
- `orval.config.ts` — конфиг генерации API-клиента и React Query хуков из OpenAPI
- конфиги форматирования/хуков: `.prettierrc`, `.prettierignore`, `.husky/*`, `.lintstagedrc.json`, `commitlint.config.js`, `.depcheckrc.json`
- **Генератор слайсов (CLI)**: `plopfile.mjs` и `npm run g` — генерация FSD-слайсов и обновление родительских index (см. [Генератор слайсов](#генератор-слайсов-cli)).

## Генератор слайсов (CLI)

В шаблоне есть CLI на **Plop** для генерации FSD-слайсов (компонент + опционально types, api-хуки, config, styles) и автоматического обновления родительских `index.ts` до корня слоя.

### Установка

Из папки шаблона (или после копирования шаблона в проект):

```bash
npm install
```

### Запуск

```bash
npm run g
```

Или напрямую:

```bash
npx plop slice
```

В интерактивном режиме задаётся:

- **Слой**: `features`, `entities`, `widgets` или `shared/ui`
- **Путь**: необязательный подпуть внутри слоя (например `admin` или `admin/panel`). Вложенность через `/`.
- **Название**: имя слайса/компонента (например `user-card`)
- **Сегменты**: `ui` (по умолчанию), `types`, `api`, `config`, `styles` (по умолчанию выключено, удобно при Tailwind)

Пример структуры (слой `widgets`, путь `admin`, имя `user-card`):

- `widgets/admin/user-card/index.ts` — публичный API (реэкспорт только UI-компонента)
- `widgets/admin/user-card/ui/user-card.tsx` — основной React-компонент (`"use client"`)
- По желанию: `types/user-card.props.ts` и `types/index.ts`, `api/use-user-card.ts`, `config/index.ts`, `styles/user-card.module.css`

Во всех файлах используется отступ **4 пробела**. Родительские папки получают обновлённые `index.ts` (например `widgets/index.ts` → `export * from './admin';`, `widgets/admin/index.ts` → `export * from './user-card';`).

Если в Next.js-проекте используется папка `src/`, в начале `plopfile.mjs` задайте `BASE_DIR = 'src'`.

---

## Как подключить в проект

Шаблон предполагает, что у вас уже есть базовый Next.js-проект.

1. Скопируйте `shared`, `widgets`, `layout-admin.tsx`, `layout-auth-admin.tsx` в ваш Next.js-проект (обычно в `src/`).
2. Если используете API-роуты шаблона, скопируйте также папку `app/api`.
3. В `src/app/(admin)/layout.tsx` используйте структуру из `layout-admin.tsx`:
   - импорт `@/shared/styles/admin.css`
   - обёртки `QueryProvider` и `ConfirmProvider`
   - `AdminLeftPanel` в `aside`
4. Для страниц входа/авторизации админки можно использовать структуру из `layout-auth-admin.tsx` (без боковой панели).
5. Подключите шрифт `Onest`:
   - импортируйте `onest` из `@/shared/config/fonts`
   - используйте `${onest.variable}` в `className` у `body`
6. Используйте импорты из публичных точек входа:
   - `@/shared/admin`
   - `@/shared/utils`
   - `@/shared/providers`
   - `@/widgets/admin-left-panel`

## Быстрая проверка после копирования

- Убедитесь, что в `layout-admin.tsx` и `layout-auth-admin.tsx` есть импорт `onest` из `@/shared/config/fonts`.
- Проверьте `shared/config/index.ts`: если вы импортируете `COOKIE_NAME`/`MAX_AGE` через `@/shared/config`, добавьте реэкспорт `auth-api-settings` в `index.ts`.
- Если используете единый import `@/shared/config`, добавьте туда же реэкспорт `fonts` для `onest`.
- Для `upload` API проверьте, что директория `public/uploads` доступна для записи на сервере.

## Переменные окружения

- `NEXT_PUBLIC_API_HOST` — базовый URL backend API (для `$api` и `$apiAdmin`)
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` — публичный ключ reCAPTCHA v3
- `RECAPTCHA_SECRET_KEY` — секретный ключ для `app/api/check-captcha`
- `NEXT_PUBLIC_SITE_API_ORIGIN` — origin Next.js-приложения для server-side вызовов `uploadImage`/`deleteImage`
- `NEXT_PUBLIC_APP_URL` — явный базовый URL приложения для `getBaseUrl`
- `NEXT_PUBLIC_VERCEL_URL` — fallback URL для `getBaseUrl`
- `VERCEL_URL` — URL деплоя на Vercel для `getBaseUrl`

`NODE_ENV` используется в `app/api/auth/set-cookie` для флага `secure` cookie и обычно устанавливается Next.js автоматически.

## Зависимости

Минимальные runtime-зависимости для модулей шаблона:

```bash
bun add clsx tailwind-merge framer-motion lucide-react axios @tanstack/react-query react-colorful react-google-recaptcha-v3
```

## Orval (генерация API-кода)

В проекте есть `orval.config.ts` для генерации клиента из OpenAPI:

- источник схемы: `http://localhost:4000/api/docs-json`
- generated hooks: `./shared/queries` (`client: "react-query"`, `mode: "tags-split"`)
- generated типы: `./shared/types/server`
- mutator: `customInstance` из `./shared/api/client.ts`

Пример запуска:

```bash
bunx orval --config ./orval.config.ts
```

Если `orval` не установлен:

```bash
bun add -d orval
```

## Форматирование и хуки (опционально)

Если хотите использовать конфиги качества кода из шаблона:

1. Добавьте скрипты в `package.json`:
   - `prepare: "husky"`
   - `format: "prettier --write ."`
   - `format:check: "prettier --check ."`
   - `depcheck: "depcheck"`
2. Установите dev-зависимости:
   - `prettier`, `husky`, `lint-staged`, `depcheck`, `@commitlint/cli`, `@commitlint/config-conventional`
3. Выполните `bun run prepare` (или `npm run prepare`)

## Настройка виджетов

### `widgets/admin-left-panel`

- Заполните `NAV_DATA` в `widgets/admin-left-panel/config/nav-data.ts`.
- Каждый пункт меню: `icon`, `name`, `href`, опционально `roles` и `additionalHrefs`.
- Панель использует `useAdminProfile` и `logout` из `widgets/admin-left-panel/api` — при интеграции проверьте, что backend-эндпоинты профиля/выхода существуют.

### `widgets/admin-form-template`

- Готовый каркас для CRUD-форм: заголовок, отображение ошибки, кнопки `Сохранить`/`Отмена`.
- Основной компонент: `widgets/admin-form-template/ui/admin-form-template.tsx`.
- Тип пропсов: `widgets/admin-form-template/types/admin-form-template.props.ts`.

## Upload API (`app/api/upload/[...path]`)

- Загружает файлы в `public/uploads/...`.
- Ограничения задаются в `shared/config/image-api-uploader-settings.ts`:
  - `MAX_FILE_SIZE = 5MB`
  - `ALLOWED_TYPES = image/jpeg, image/png, image/webp, image/gif`
- `POST /api/upload/[...path]` принимает `multipart/form-data` с полем `file`.
- `DELETE /api/upload/[...path]` удаляет файл по переданному пути (есть защита от path traversal).
