# 101-point feature checklist

Status reflects the live `master` branch only; draft PRs are not counted. `Done` means the full point is implemented and tested. `Partial` means a foundation exists but the point remains open until every sub-requirement is complete. `Pending` means implementation has not started on `master`.

| # | Feature | Status | Notes |
|---:|---|---|---|
| 1 | Beautiful Pinterest-style funny poster | Done | Public responsive masonry inspiration feed with 22 original templates, category filters and editor links |
| 2 | One-click AI auto poster, PNG/JPG, Facebook size | Partial | PNG/JPG export and an exact 1200×630 Facebook post preset exist; AI generation remains pending |
| 3 | Template gallery with categories | Done | 22 original templates and categorized filters |
| 4 | Canva-style editor with background removal | Partial | Editor exists; background removal is pending |
| 5 | Bangla caption and hashtag generator | Done | Three local captions per tone, independent Bangla/English output, Unicode hashtags, platform options and copy tests |
| 6 | Daily auto poster and one-click Facebook posting | Pending | No scheduler or Facebook integration |
| 7 | Meme maker | Done | Dedicated bilingual top/bottom text, emoji and color workflow with dirty-preview protection, PNG/JPG tests, a local short silent WebM export and custom-size single-page Print / Save PDF |
| 8 | Profile and cover maker | Done | Exact Facebook post/profile/cover and YouTube profile/cover presets with custom content, responsive previews, PNG/JPG tests and local silent animated WebM export |
| 9 | Login and saved designs | Done | Credential sessions and owner-scoped project APIs |
| 10 | Admin panel, offers, and coupons | Pending | No admin UI, offers, or coupons |
| 11 | Mobile-friendly Bangla and English | Done | Responsive UI and persisted language toggle |
| 12 | Facebook, WhatsApp, and Telegram sharing | Done | Canonical template URL sharing with encoded bilingual text, safe external links and query/private-ID stripping tests |
| 13 | Abhi design style | Pending | Original implementation only; no third-party code copying |
| 14 | Creative funny poster | Partial | Twenty-two original templates including bilingual Friday Feeling, Saturday Chill, Sunday Reset and Monday Recovery; collection and workflows can expand |
| 15 | Reproduce a shown design exactly | Pending | Requires a supplied reference and asset/license review |
| 16 | Red gradient, large yellow/white text, laughing cut-out style | Partial | Gradient/text/emoji foundation exists; real cut-outs are pending |
| 17 | Creative design collection | Done | Twenty-two original templates included |
| 18 | GitHub open-source library | Partial | Public source exists; explicit project license is still needed |
| 19 | Admin-managed offers section | Pending | No offers module |
| 20 | Free and premium tiers, watermark, and HD | Partial | Labels and export exist; entitlement, watermark, and HD rules are pending |
| 21 | Referral system | Pending | No referral module |
| 22 | Trending, search, likes, and comments | Partial | Popular templates and search exist; likes/comments are pending |
| 23 | PWA | Partial | Chromium-valid manifest with ten same-origin Tools, Meme maker, QR maker, Tutorials, Slide maker, Caption generator, Games, Achievements, Inspiration and Templates shortcuts, original icons and local 1280×720 wide plus 390×844 narrow install screenshots, public-only worker with network-first HTML, cache-first versioned static assets and a precached offline fallback, mocked install UX and controller-guarded update-ready refresh banner; real-device installation/update verification and further advanced caching strategies remain pending |
| 24 | Push notifications | Pending | No push infrastructure |
| 25 | AI chat assistant | Pending | No chat assistant on master |
| 26 | Video and animated posters | Partial | Meme maker, YouTube thumbnail maker, invitation card maker, book cover maker, T-shirt designer, Eid card maker, Ramadan card maker, infographic maker, certificate maker and CV maker export local 1.6-second silent 1080×1080, 1280×720, 1080×1350, 1600×2560, 1200×1600, 1080×1350, 1080×1350, 1080×1920, 1754×1240 and 1240×1754 WebMs respectively; profile and cover maker exports 1080×1080, 1200×630, 1640×624 and 2560×1440 WebMs; slide maker exports the selected slide only as a 1920×1080 WebM. All use a looping emoji bounce and have verified download/playback; timelines, whole-deck video, additional poster animations and additional video formats remain pending |
| 27 | QR maker | Done | Local MIT-licensed QR generation with text, size, margin, error correction, PNG download and one-page A4 portrait Print / Save PDF tests |
| 28 | SEO | Done | Public-only sitemap, robots rules, safe WebApplication and per-template CreativeWork JSON-LD with clean canonical URLs and no private project IDs, shared APP_URL/Vercel production-origin fallback, tested self-referencing canonical links, and functional `?lang=bn`/`?lang=en` toggles with `bn`/`en`/`x-default` alternates for all 8 registered static pages, all 33 public tool pages and all 22 template editors—63 public pages total |
| 29 | Analytics | Pending | No analytics module |
| 30 | Multi-admin roles | Partial | Role enum exists; no role management or admin UI |
| 31 | BrowseryTools-style tools without copying AGPL code | Pending | Original tools only; no AGPL code copied |
| 32 | Vanity-style tools | Pending | No Vanity-style module |
| 33 | ViNano AI (MIT) | Pending | Verify license and attribution before any reuse |
| 34 | Gemini free API with server-side key | Pending | Provider exists only in draft PR #1, not on master |
| 35 | Defensive security tools, not hacking | Done | Defensive password tool added; no hacking functionality |
| 36 | Add free tools | Partial | The tools index includes 33 public tool pages, adding an original local percentage calculator with validated inputs, zero/decimal handling, bilingual UI and browser tests; more tools remain planned |
| 37 | Upscaler: upscale, colorize, and text behind people | Pending | Verify Apache license and attribution before reuse |
| 38 | Fizzdoc-style video/photo/sticker/collage tools | Pending | Verify Apache license and attribution before reuse |
| 39 | Xenkio-style tools | Pending | No Xenkio-style module |
| 40 | Bangla fonts, TTS, and stickers | Partial | Bangla system-font pairings, original PNG stickers and browser-native Bangla/English TTS with rate/voice/stop controls and mocked speech tests exist; device voice packs and audio-file export remain pending |
| 41 | Jokes and quotes | Done | Twelve original bilingual entries with navigation, wrapping, translation and copy tests; no external feed |
| 42 | Prayer times and Islamic posters | Partial | Islamic templates exist; prayer times are pending |
| 43 | Weather | Pending | No weather integration |
| 44 | Currency converter | Done | 13 currencies, validated server-side conversion, 24h provider cache, required attribution and no raw-rate redistribution |
| 45 | Bangla translation | Pending | No translation tool |
| 46 | Quiz game | Done | Five original bilingual questions with answer locking, feedback, scoring and restart tests |
| 47 | News | Pending | No news integration; sources and licenses must be reviewed |
| 48 | Crypto prices | Pending | No market-data integration |
| 49 | Holiday calendar and poster suggestions | Partial | The inspiration page includes eight fixed annual observances with bilingual dates, original poster suggestions and existing-editor links; regional/movable holidays, a fuller calendar and reminders remain pending |
| 50 | Brand kit | Done | Validated local brand name/tagline, five-color palette and font pairing with persistent preview, dirty-export protection and verified CSS/JSON export |
| 51 | Team workspace | Pending | No team workspace |
| 52 | Points and leaderboard | Partial | Local points use existing sanitized achievement counters: 10 per quiz, 20 per perfect-score bonus and 5 per tic-tac-toe win or meme export, with a bilingual total and formula note; a shared/online leaderboard remains pending |
| 53 | Design competitions | Pending | No competition module |
| 54 | bKash and Nagad payments | Pending | No payment integration |
| 55 | Advertising revenue | Pending | No advertising module |
| 56 | Affiliate system | Pending | No affiliate module |
| 57 | Developer API | Partial | Separate hashed developer keys, one-time plaintext reveal, revocation, management UI/routes and key-only project GET/POST are implemented and tested; migration and live key verification await the owner's DATABASE_URL/configuration and authorized login; no plaintext key generated |
| 58 | Version history and backup | Partial | Slide maker and meme maker each have five manual browser-local snapshots with validated persistence and confirmed complete restore; slide maker has versioned deck JSON backup, meme maker has versioned backup JSON export plus confirmed local import with normalized input, schema validation and a 64 KiB limit, and invoice maker has versioned editable-input JSON backup export plus confirmed local import with schema validation, three-row normalization and a 64 KiB limit. Automatic history, slide backup import, cloud backup/sync and other editors remain pending |
| 59 | Dark mode and fast loading | Partial | Persistent light/dark theme, system fallback and pre-hydration restore tested; production build enforces home, tools-index, QR-maker, meme-maker, FAQ, invoice-maker, brand-kit, sticker-pack, event-reminders, quiz-game, caption-generator, image-compressor, currency-converter, font-pairing, jokes-quotes, text-to-speech, age-bmi-calculator, percentage-calculator, color-palette, password-generator, emi-calculator, zikir-counter, tic-tac-toe, achievements, inspiration, templates, games, offline, not-found, login, register, developers and editor first-load JS budgets plus total CSS; additional route budgets and real-device Web Vitals remain pending |
| 60 | Support chat, FAQ, privacy, and terms | Partial | Eighteen original bilingual current-product FAQ entries, including strict paste-only infographic CSV, eight chart types, local game-score storage, local image-compression limits, external currency-rate data flow, browser-native speech privacy/export limits, page-open reminder notification limits, animated WebM/GIF export formats, local password-generation privacy, local QR generation, local caption generation without AI, system-font/no-download behavior and original jokes/quotes and quiz questions without external feeds, with accessible disclosures, canonical/sitemap coverage and browser tests; support chat and legally reviewed privacy/terms pages remain pending |
| 61 | AI video maker | Pending | No AI video module |
| 62 | AI voice | Pending | No AI voice module |
| 63 | Free music library | Pending | No music library; licenses must be verified |
| 64 | Game section | Done | Public game index with bilingual quiz and local two-player tic-tac-toe, including win/draw/score/reset tests |
| 65 | CV, invoice, and certificate maker | Done | Dedicated A4 document makers: landscape certificate with PNG/JPG, local silent animated WebM and Print / Save PDF; portrait CV with editable profile, summary, validated skills, experience and education plus PNG/JPG, local silent animated WebM and single-page Print / Save PDF; portrait invoice with editable parties and details, three validated line items, integer-cent BDT totals, PNG/JPG export, versioned backup JSON export/import and single-page Print / Save PDF |
| 66 | Courses and tutorials | Partial | Thirty original bilingual mini-tutorials (four-step editor, three-step Facebook profile, local meme maker, QR maker, infographic CSV/chart, slide snapshot/backup, local brand-kit, local invoice-maker, four-step local CV-maker, local certificate-maker, local stream-overlay, local book-cover, local YouTube-thumbnail, local T-shirt-designer, local invitation-maker, local color-palette, local font-pairing, local age/BMI-calculator, local password-generator, local quiz-game, local tic-tac-toe, local EMI-calculator, local image-compressor, animated meme WebM, local sticker-pack, local caption-generator, local jokes/quotes, local text-to-speech, local event-reminders and currency-converter lessons) with per-lesson action links, canonical, sitemap and browser coverage; additional lessons and a full course module remain pending |
| 67 | Freelance job board | Pending | No job board |
| 68 | Digital shop | Pending | No shop module |
| 69 | Live chat community | Pending | No community chat |
| 70 | Event reminders | Done | Fifty validated local reminders with persistent sorted upcoming/due lists, deletion and explicit opt-in notifications while the page is open; no external or background push service |
| 71 | AI logo maker | Pending | No AI logo module |
| 72 | YouTube thumbnail maker | Done | Dedicated 1280×720 workflow with themed defaults, verified PNG dimensions/export, local silent animated WebM download/playback and custom-size single-page Print / Save PDF |
| 73 | Slide maker | Done | Dedicated 1920×1080 multi-slide designer with verified PNG/JPG, duplication, safe deletion, boundary-aware reordering, tab selection with independent form state, versioned multi-slide deck JSON export, selected-slide silent WebM download/playback, custom-size single-page Print / Save PDF for the selected slide and whole-deck Print / Save PDF with one page per slide in deck order |
| 74 | Infographic maker | Partial | Dedicated 1080×1920 workflow with verified PNG, local silent animated WebM download/playback and custom-size single-page Print / Save PDF, eight editable validated three-point chart types—vertical-bar, horizontal-bar, line, lollipop, dot-plot, step, combo and centered funnel—sharing strict three-row paste-only CSV import; additional visualization types and file/external data imports remain pending |
| 75 | Book cover maker | Done | Dedicated portrait 1600×2560 book-cover workflow with title/author defaults, verified PNG export, local silent animated WebM download/playback and custom-size single-page Print / Save PDF |
| 76 | T-shirt designer | Done | Dedicated custom text/emoji/color workflow with a locked preset, verified 1200×1600 PNG export, local silent animated WebM download/playback and custom-size single-page Print / Save PDF; mobile and bilingual tests included |
| 77 | Wedding and invitation cards | Done | Dedicated 1080×1350 invitation workflow with editable names/event details, verified PNG export, local silent animated WebM download/playback and custom-size single-page Print / Save PDF |
| 78 | Eid and Ramadan pack | Done | Dedicated 1080×1350 Eid and Ramadan workflows with themed defaults, verified PNG exports, local silent animated WebM download/playback and custom-size single-page Print / Save PDF |
| 79 | Ayat and Hadith cards | Pending | Skipped for now: awaiting verified Ayat/Hadith source and Bangla translation usage/attribution terms; no unverified content will be invented or copied |
| 80 | Dua and Zikr counter | Done | Local target, increment/reset, progress and persistent storage with tests |
| 81 | Age and BMI calculator | Done | UTC calendar-aware age and BMI categories with unit and browser tests |
| 82 | Loan and EMI calculator | Done | Reducing-balance EMI, zero-interest handling, totals and validation tests |
| 83 | Password generator | Done | Local cryptographic generator with options, copy, unit and browser tests |
| 84 | Link shortener with QR tracking | Pending | No shortener or tracking |
| 85 | Image compression and format conversion | Done | Local Canvas PNG/JPEG/WebP conversion, resizing and download tests |
| 86 | PDF editor | Partial | All 22 template editors plus QR, meme, certificate, CV, invoice, infographic, book-cover, YouTube-thumbnail, invitation-card, T-shirt design, Eid-card and Ramadan-card tools offer native single-page Print / Save PDF; slide maker offers selected-slide and verified multi-page whole-deck Print / Save PDF with one custom-size page per slide in deck order. General PDF editing, additional document tools and any future library license review remain pending |
| 87 | Screenshot and mockup tools | Pending | No screenshot/mockup tool |
| 88 | Color palette tool | Done | HEX/HSL conversion, four harmonies, contrast and copy with tests |
| 89 | Font pairing and Bangla fonts | Done | Four bilingual system-font pairings include heading, body and Bangla stacks, editable previews and copyable CSS; no unverified font files are bundled |
| 90 | Stock photos and icons | Pending | No stock library; asset licenses must be verified |
| 91 | GIF and sticker packs | Done | Twelve original Unicode-emoji stickers with bilingual labels, reduced-motion-aware LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR and LIKE bounce previews, verified transparent 512×512 PNG downloads and looping four-frame 256×256 transparent LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR and LIKE GIFs |
| 92 | Audio editor | Pending | No audio editor |
| 93 | Video compression and Bangla subtitles | Pending | No video/subtitle tool |
| 94 | Live-stream overlays | Partial | Dedicated 1920×1080 workflow with checkerboard preview, verified transparent RGBA PNG, preview-only safe-zone guides and an optional reduced-motion-aware brightness-pulse preview proven byte-identical in PNG export; animated export remains pending |
| 95 | Social-media scheduler | Pending | No scheduler |
| 96 | Trending hashtags | Pending | No hashtag trends integration |
| 97 | Profile analytics | Pending | No profile analytics |
| 98 | Badges and achievements | Done | Five local badges track quiz completion/perfect scores, tic-tac-toe wins and meme exports, with persistent progress, bilingual UI and browser tests |
| 99 | Bangla, English, Hindi, and Arabic | Partial | Bangla and English exist; Hindi and Arabic are pending |
| 100 | Offline mode | Partial | Public-only service worker with network-first HTML, cache-first versioned static assets, a precached bilingual offline fallback and verified dashboard/API cache exclusion; production browser tests verify that the percentage calculator reopens and calculates offline, the caption generator reopens and generates captions offline, the QR maker reopens, generates a QR and downloads its PNG offline, the color palette reopens and generates palettes offline, and the invoice and meme makers reopen, create content and export backup JSON offline after an online revisit; general offline editing, persistent offline data and background sync remain pending |
| 101 | Windows exe desktop app, installer, auto-update, and sync | Pending | Tauri app, signed installer, updater, and sync are pending |
