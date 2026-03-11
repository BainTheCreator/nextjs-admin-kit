# Project Template

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![EN](https://img.shields.io/badge/lang-EN-blue.svg)](./README.md)
[![RU](https://img.shields.io/badge/lang-RU-lightgrey.svg)](./README.ru.md)

Reusable Next.js modules: admin UI, utilities, providers, widgets, configs, and API routes.

Russian version: [README.ru.md](./README.ru.md)

## AI Tools

The following AI tools were used during development and documentation:

- ChatGPT
- Gemini
- Claude
- Cursor

## Contents

- `shared/admin` (`index.ts`) — admin components and types:
  - UI: `AdminButton`, `AdminCard`, `AdminBackButton`, `AdminInlineButton`, `AdminPageTitle`, `AdminLoading`
  - forms: `AdminFormCard`, `AdminFormGroup`, `AdminFormError`, `AdminInput`, `AdminTextarea`, `AdminSelect`, `AdminCheckbox`, `AdminFileUpload`, `AdminMultiFileUpload`, `AdminColorPicker`, `AdminToggleGroup`, `AdminRowSelect`
  - tables: `AdminTable`, `AdminTableRow`, `AdminPagination`
- `shared/utils` (`index.ts`) — utility helpers and API clients:
  - `cn`, `clamp`, `truncate`, `slugify`
  - `$api`, `$apiAdmin`
  - `formatPrice`, `formatDate`, `formatDateTime`
  - `searchParams`, `storage`, `sleep`, `noop`, `debounce`, `throttle`, `pick`, `omit`
  - `highlightSearch`, `uploadImage`, `deleteImage`, `imageUrlToPath`, `getBaseUrl`, `getErrorMessage`
- `shared/config` — centralized constants:
  - `UPLOAD_DIR`, `MAX_FILE_SIZE`, `ALLOWED_TYPES` (upload API settings)
  - `COOKIE_NAME`, `MAX_AGE` (auth cookie settings)
  - `onest` (`next/font/google` font config)
- `shared/providers` — `QueryProvider` and `GoogleRecaptchaProvider`
- `shared/lib/confirm-dialog.tsx` — `ConfirmProvider` and `useConfirm`
- `shared/styles/admin.css` — admin styles
- `widgets/admin-left-panel` — admin sidebar widget
- `widgets/admin-form-template` — reusable form frame (title, errors, action buttons)
- `app/api` — route handlers:
  - `check-captcha` (reCAPTCHA v3 validation)
  - `auth/set-cookie` (sets `accessToken` as an httpOnly cookie)
  - `upload/[...path]` (upload/delete files in `public/uploads`)
- `layout-admin.tsx` — sample layout for `(admin)` route group
- `layout-auth-admin.tsx` — sample layout for admin auth pages
- `orval.config.ts` — OpenAPI client + React Query hooks generator config
- formatting/hook configs: `.prettierrc`, `.prettierignore`, `.husky/*`, `.lintstagedrc.json`, `commitlint.config.js`, `.depcheckrc.json`
- **Slice generator (CLI)**: `plopfile.mjs` + `npm run g` — generate FSD slices and update parent index files (see [Slice generator](#slice-generator-cli)).

## Slice generator (CLI)

The template includes a **Plop**-based CLI to generate FSD-style slices (components with optional types, api hooks, config, and styles) and to update parent `index.ts` files up to the layer root.

### Setup

From the template directory (or after copying the template into your project):

```bash
npm install
```

### Usage

```bash
npm run g
```

Or directly:

```bash
npx plop slice
```

You will be prompted for:

- **Layer**: `features`, `entities`, `widgets`, or `shared/ui`
- **Path**: Optional subpath inside the layer (e.g. `admin` or `admin/panel`). Use `/` for nested folders.
- **Name**: Slice/component name (e.g. `user-card`)
- **Segments**: `ui` (default), `types`, `api`, `config`, `styles` (optional, off by default for Tailwind-first setups)

Generated structure (example for layer `widgets`, path `admin`, name `user-card`):

- `widgets/admin/user-card/index.ts` — public API (re-exports only the UI component)
- `widgets/admin/user-card/ui/user-card.tsx` — main React component (`"use client"`)
- Optional: `types/user-card.props.ts` + `types/index.ts`, `api/use-user-card.ts`, `config/index.ts`, `styles/user-card.module.css`

All new files use **4 spaces** for indentation. Parent folders get their `index.ts` updated so the new slice is exported from the layer root (e.g. `widgets/index.ts` → `export * from './admin';`, `widgets/admin/index.ts` → `export * from './user-card';`).

If your Next.js app uses a `src/` directory, set `BASE_DIR = 'src'` at the top of `plopfile.mjs`.

---

## Integration

This template assumes you already have a base Next.js project.

1. Copy `shared`, `widgets`, `layout-admin.tsx`, `layout-auth-admin.tsx` into your app (usually under `src/`).
2. If you need template API routes, also copy `app/api`.
3. In `src/app/(admin)/layout.tsx`, follow the structure from `layout-admin.tsx`:
   - import `@/shared/styles/admin.css`
   - wrap with `QueryProvider` and `ConfirmProvider`
   - render `AdminLeftPanel` in `aside`
4. For login/auth pages, use the `layout-auth-admin.tsx` structure (without sidebar).
5. Configure `Onest` font:
   - import `onest` from `@/shared/config/fonts`
   - use `${onest.variable}` on the `body` class
6. Use public entry-point imports:
   - `@/shared/admin`
   - `@/shared/utils`
   - `@/shared/providers`
   - `@/widgets/admin-left-panel`

## Quick Checklist After Copy

- Ensure `layout-admin.tsx` and `layout-auth-admin.tsx` import `onest` from `@/shared/config/fonts`.
- Check `shared/config/index.ts`: if you import `COOKIE_NAME`/`MAX_AGE` from `@/shared/config`, re-export `auth-api-settings`.
- If you use a single `@/shared/config` entry-point, also re-export `fonts` for `onest`.
- For upload API, make sure `public/uploads` is writable in your deployment environment.

## Environment Variables

- `NEXT_PUBLIC_API_HOST` — base backend API URL (for `$api` and `$apiAdmin`)
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` — public reCAPTCHA v3 key
- `RECAPTCHA_SECRET_KEY` — secret key for `app/api/check-captcha`
- `NEXT_PUBLIC_SITE_API_ORIGIN` — app origin for server-side `uploadImage`/`deleteImage`
- `NEXT_PUBLIC_APP_URL` — explicit app base URL for `getBaseUrl`
- `NEXT_PUBLIC_VERCEL_URL` — fallback URL for `getBaseUrl`
- `VERCEL_URL` — Vercel deployment URL for `getBaseUrl`

`NODE_ENV` is used in `app/api/auth/set-cookie` to set the secure cookie flag and is normally provided by Next.js.

## Dependencies

Minimum runtime dependencies for this template:

```bash
bun add clsx tailwind-merge framer-motion lucide-react axios @tanstack/react-query react-colorful react-google-recaptcha-v3
```

## Orval (API Code Generation)

The project includes `orval.config.ts`:

- schema source: `http://localhost:4000/api/docs-json`
- generated hooks: `./shared/queries` (`client: "react-query"`, `mode: "tags-split"`)
- generated types: `./shared/types/server`
- mutator: `customInstance` from `./shared/api/client.ts`

Run:

```bash
bunx orval --config ./orval.config.ts
```

If `orval` is not installed:

```bash
bun add -d orval
```

## Formatting and Git Hooks (Optional)

If you want to use code-quality configs from this template:

1. Add scripts to `package.json`:
   - `prepare: "husky"`
   - `format: "prettier --write ."`
   - `format:check: "prettier --check ."`
   - `depcheck: "depcheck"`
2. Install dev dependencies:
   - `prettier`, `husky`, `lint-staged`, `depcheck`, `@commitlint/cli`, `@commitlint/config-conventional`
3. Run `bun run prepare` (or `npm run prepare`)

## Widget Setup

### `widgets/admin-left-panel`

- Fill `NAV_DATA` in `widgets/admin-left-panel/config/nav-data.ts`.
- Menu item fields: `icon`, `name`, `href`, optional `roles` and `additionalHrefs`.
- The panel uses `useAdminProfile` and `logout` from `widgets/admin-left-panel/api`; ensure matching backend endpoints exist.

### `widgets/admin-form-template`

- Reusable CRUD form frame with title, error display, and `Save`/`Cancel` actions.
- Main component: `widgets/admin-form-template/ui/admin-form-template.tsx`.
- Prop types: `widgets/admin-form-template/types/admin-form-template.props.ts`.

## Upload API (`app/api/upload/[...path]`)

- Stores files in `public/uploads/...`.
- Limits are defined in `shared/config/image-api-uploader-settings.ts`:
  - `MAX_FILE_SIZE = 5MB`
  - `ALLOWED_TYPES = image/jpeg, image/png, image/webp, image/gif`
- `POST /api/upload/[...path]` expects `multipart/form-data` with `file`.
- `DELETE /api/upload/[...path]` removes a file by path (path traversal protection included).
