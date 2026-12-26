# Himel Fun World

Bilingual funny poster studio built with Next.js, React, Prisma and PostgreSQL. Phase 1 includes credential authentication, 22 original poster templates with 19 gallery filters, a Pinterest-style inspiration feed and bilingual annual poster calendar with eight fixed observances at `/inspiration`, a multi-game section at `/games`, local badges and formula-based points at `/achievements`, a drag-and-drop editor, PNG/JPG and native Print / Save PDF export, saved projects, assets, favorites, download history, Facebook/WhatsApp/Telegram template sharing, persistent dark mode, and Bangla/English UI.

Free tools currently include a dedicated meme maker with five browser-local snapshots, versioned backup JSON export/import and PNG/JPG, short silent WebM and native Print / Save PDF exports at `/tools/meme-maker`, an original emoji sticker pack with transparent PNG downloads and looping LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR and LIKE GIFs at `/tools/sticker-pack`, exact-size Facebook post/profile/cover and YouTube profile/cover design with PNG/JPG and silent animated WebM export at `/tools/profile-cover-maker`, a 1280×720 YouTube thumbnail maker with PNG/JPG, silent animated WebM and native Print / Save PDF export at `/tools/youtube-thumbnail`, a 1200×1600 T-shirt designer with PNG/JPG, silent animated WebM and native Print / Save PDF export at `/tools/t-shirt-design`, a 1920×1080 multi-slide maker with duplication, deletion, reordering, independent slide forms, versioned deck JSON export, selected-slide silent WebM and Print / Save PDF, plus whole-deck Print / Save PDF with one custom-size page per slide at `/tools/slide-maker`, a 1080×1920 infographic maker with eight validated three-point chart types including funnel charts, paste-only CSV import, PNG/JPG, silent animated WebM and native Print / Save PDF export at `/tools/infographic`, a 1920×1080 live-stream overlay with verified transparent PNG export and preview-only safe-zone guides at `/tools/stream-overlay`, an A4-landscape certificate maker with PNG/JPG, silent animated WebM and native Print / Save PDF export at `/tools/certificate-maker`, an A4-portrait CV maker with editable name, role, contact, professional summary, validated skills and experience plus PNG/JPG, silent animated WebM and native Print / Save PDF export at `/tools/cv-maker`, an A4-portrait invoice maker with editable parties and details, three validated line items, integer-cent BDT totals, versioned backup JSON export/import, PNG/JPG export and single-page Print / Save PDF at `/tools/invoice-maker`, a portrait book-cover maker with PNG/JPG, silent animated WebM and native Print / Save PDF export at `/tools/book-cover`, an invitation card maker with PNG/JPG, silent animated WebM and native Print / Save PDF export at `/tools/invitation-maker`, an Eid card maker with PNG/JPG, silent animated WebM and native Print / Save PDF export at `/tools/eid-card`, a Ramadan card maker with PNG/JPG, silent animated WebM and native Print / Save PDF export at `/tools/ramadan-card`, a local cryptographic password generator at `/tools/password-generator`, age/BMI calculators at `/tools/age-bmi-calculator`, a loan/EMI calculator at `/tools/emi-calculator`, a local percentage calculator at `/tools/percentage-calculator`, a persistent Dua/Zikr counter at `/tools/zikir-counter`, a color palette generator at `/tools/color-palette`, a persistent local brand-kit builder with CSS/JSON export at `/tools/brand-kit`, a system-font and Bangla font-pairing previewer at `/tools/font-pairing`, browser-native Bangla/English text-to-speech at `/tools/text-to-speech`, private local event reminders with optional on-page notifications at `/tools/event-reminders`, an image compressor/converter at `/tools/image-compressor`, a bilingual general-knowledge quiz at `/tools/quiz-game`, a local QR code maker with PNG download and A4 portrait Print / Save PDF at `/tools/qr-maker`, original bilingual jokes/quotes at `/tools/jokes-quotes`, 30 original bilingual mini-tutorials, including those for the editor, Facebook profile maker, local meme maker and its WebM export, QR maker, infographic maker, EMI calculator, image compressor, sticker pack, caption/hashtag generator, jokes/quotes, text-to-speech, event reminders and currency converter, at `/tools/tutorials`, a current-product bilingual FAQ at `/tools/faq`, a 13-currency converter at `/tools/currency-converter`, and a local bilingual caption/hashtag generator at `/tools/caption-generator`. The complete 101-point implementation status is tracked in [docs/FEATURE_CHECKLIST.md](docs/FEATURE_CHECKLIST.md); partial and pending points remain open until all their sub-requirements are complete.

## PWA foundation

`/manifest.webmanifest` provides standalone app metadata, an app scope, original 192×192, 512×512, maskable and 180×180 Apple PNG icons, local 1280×720 wide and 390×844 narrow install screenshots, and same-origin Tools, Meme maker, QR maker, Tutorials, Slide maker, Caption generator, Games, Achievements, Inspiration and Templates shortcuts using `?source=pwa`. `/sw.js` registers a public-only worker with network-first public pages, cache-first versioned `/_next/static/` assets, network-first other static assets with cached fallback, and a precached bilingual `/offline` fallback. Dashboard, authentication, key-management and API responses are not cached. A bilingual `beforeinstallprompt`/`appinstalled` banner handles accepted, dismissed, failed and installed states with mocked browser tests. Service-worker registration also detects updates only when an earlier controller exists and offers a bilingual refresh banner; first installs do not trigger a false update notice. Production browser regression tests verify that the percentage calculator reopens and calculates offline, the caption generator reopens and generates captions offline, the QR maker reopens, generates a QR and downloads its PNG offline, the color palette reopens and generates palettes offline, and the invoice and meme makers reopen, create content and export backup JSON offline after an online revisit. Real-device installation/update verification, general offline editing/sync, background push and further advanced caching strategies remain pending, so points 23 and 100 are Partial.

## Performance budget

Every production build checks the home, tools-index, QR-maker, meme-maker, FAQ, invoice-maker, brand-kit, sticker-pack, event-reminders, quiz-game, caption-generator, image-compressor, currency-converter, font-pairing, jokes-quotes, text-to-speech, age-bmi-calculator, percentage-calculator, color-palette, password-generator, emi-calculator, zikir-counter, tic-tac-toe, achievements, inspiration, templates, games, offline, not-found, login, register, developers and editor routes' first-load JavaScript against 600,000 uncompressed bytes per route and all generated CSS against 65,536 uncompressed bytes. The check uses Next.js route bundle statistics and fails with actual versus allowed bytes. See [docs/PERFORMANCE.md](docs/PERFORMANCE.md); additional route budgets and real-device Web Vitals remain pending.

## Developer API

Bilingual endpoint documentation is available at `/developers`.

Public template endpoints need no authentication:

- `GET /api/v1/templates` — metadata and dimensions for the full catalog; optional `?category=eid` filtering.
- `GET /api/v1/templates/:templateId` — one template's metadata and original design JSON.

Developer-key endpoints:

- `/developers/keys` — session-protected management UI for creating, copying once and revoking keys. Plaintext is held only in transient page state and is never written to localStorage.
- `GET/POST /api/developer-keys` — session-protected key metadata list and creation. Plaintext is returned only by creation; only a SHA-256 hash and prefix are persisted.
- `DELETE /api/developer-keys/:id` — session-protected, ownership-checked revocation.
- `GET/POST /api/v1/projects` — project list/creation authenticated only by `Authorization: Bearer hfw_sk_…`; account sessions are not accepted for these API routes.

The Prisma migration is in `prisma/migrations/0001_add_developer_keys/migration.sql`. Tests use mocks and do not apply it; migration and live key verification are pending the owner's `DATABASE_URL`/configuration and authorized login.

## Run locally

Requirements: Node.js 22+ and PostgreSQL 15+.

```bash
cp .env.example .env
npm install
npx prisma db push
npm run dev
```

Set `DATABASE_URL` in `.env` before using authentication or saving data. The development server listens on `127.0.0.1:3000`.

## Checks

```bash
npm run typecheck
npm run test
npx playwright install chromium
npm run test:e2e
npm run build
```

Browser tests mock API responses and do not require PostgreSQL. Unit tests cover validation, design operations, template integrity, translations, password hashing, performance-budget enforcement and API authorization/validation behavior. `npm run build` also runs the production performance-budget check. Currency rates are attributed to [ExchangeRate-API](https://www.exchangerate-api.com); only requested end-user conversion results are returned, not a public raw-rates feed.

## Deployment

The app is compatible with Vercel. Provision a PostgreSQL database, set `DATABASE_URL`, then run `npx prisma db push` against that database during release setup. `APP_URL` can override the public origin; when it is absent, Vercel's automatic `VERCEL_PROJECT_PRODUCTION_URL` is used, with `http://127.0.0.1:3000` as the local fallback. Build command: `npm run build`. Public canonical links, WebApplication and per-template CreativeWork JSON-LD, sitemap and robots routes share that origin; private dashboard, authentication and API paths are excluded from the sitemap, and template structured data excludes private project IDs. All registered public static pages, tool pages and template editors emit tested self-referencing canonical links. Functional `?lang=bn`/`?lang=en` toggles and `bn`/`en`/`x-default` alternates cover all 63 registered public pages: 8 static pages, 33 tool pages and 22 template editors.

## Source and licensing

Phase 1 is an original implementation for this repository. No AGPL-licensed or unlicensed third-party source code is copied. Add third-party MIT/Apache code only with its license and attribution preserved. Direct dependency notices are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
