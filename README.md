# Himel Fun World

Bilingual funny poster studio built with Next.js, React, Prisma and PostgreSQL. Phase 1 includes credential authentication, 18 original poster templates with 19 gallery filters, a drag-and-drop editor, PNG/JPG export, saved projects, assets, favorites, download history, and Bangla/English UI.

Phase 2 foundation adds a monthly AI quota model and an authenticated `GET /api/ai/quota` status endpoint with 10 credits per UTC month. The server-only Gemini provider uses `GEMINI_API_KEY` and optional `GEMINI_MODEL`; credit consumption, AI routes, and UI are separate later steps.

## Run locally

Requirements: Node.js 22+ and PostgreSQL 15+.

```bash
cp .env.example .env
npm install
npx prisma db push
npm run dev
```

Set `DATABASE_URL` in `.env` before using authentication or saving data. Set `GEMINI_API_KEY` only when using the server-side Gemini provider; never expose it through a `NEXT_PUBLIC_` variable. The development server listens on `127.0.0.1:3000`.

## Checks

```bash
npm run typecheck
npm run test
npx playwright install chromium
npm run test:e2e
npm run build
```

Browser tests mock API responses and do not require PostgreSQL. Unit tests cover validation, design operations, template integrity, translations, password hashing and API authorization/validation behavior.

## Deployment

The app is compatible with Vercel. Provision a PostgreSQL database, set `DATABASE_URL` and `APP_URL`, then run `npx prisma db push` against that database during release setup. Build command: `npm run build`.

## Source and licensing

Phase 1 and the AI monthly quota foundation are original implementations for this repository. No AGPL-licensed or unlicensed third-party source code is copied. Add third-party MIT/Apache code only with its license and attribution preserved.
