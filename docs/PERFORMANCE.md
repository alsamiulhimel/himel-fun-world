# Performance budget

`npm run build` now runs `npm run test:performance` after the Next.js production build. The check uses Next.js 16.5.3's `.next/diagnostics/route-bundle-stats.json` and the generated files in `.next/static`; it needs no additional package or network access.

| Measure | Uncompressed limit | Current basis |
| --- | ---: | --- |
| Home route first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/` |
| Tools index first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools` |
| QR maker first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/qr-maker` |
| Meme maker first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/meme-maker` |
| FAQ first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/faq` |
| Invoice maker first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/invoice-maker` |
| Brand kit first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/brand-kit` |
| Sticker pack first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/sticker-pack` |
| Event reminders first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/event-reminders` |
| Quiz game first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/quiz-game` |
| Caption generator first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/caption-generator` |
| Image compressor first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/image-compressor` |
| Currency converter first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/currency-converter` |
| Font pairing first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/font-pairing` |
| Jokes and quotes first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/jokes-quotes` |
| Text to speech first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/text-to-speech` |
| Age and BMI calculator first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/age-bmi-calculator` |
| Percentage calculator first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/percentage-calculator` |
| Color palette first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/color-palette` |
| Password generator first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/password-generator` |
| EMI calculator first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/emi-calculator` |
| Zikir counter first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/tools/zikir-counter` |
| Tic-tac-toe first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/games/tic-tac-toe` |
| Achievements first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/achievements` |
| Inspiration feed first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/inspiration` |
| Template gallery first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/templates` |
| Games index first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/games` |
| Offline fallback first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/offline` |
| Not-found page first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/_not-found` |
| Login page first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/login` |
| Registration page first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/register` |
| Developer API page first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/developers` |
| Template editor first-load JavaScript | 600,000 bytes | Next.js route bundle statistics for `/editor/[templateId]` |
| All generated CSS files | 65,536 bytes | Recursive total of `.css` files under `.next/static` |

These limits are regression guards, not Lighthouse scores, compressed transfer sizes, or real-device Core Web Vitals measurements. A failure prints the actual and allowed bytes and stops the build. Changes to a limit must be deliberate and reviewed with the feature that requires the additional bytes.

Additional route-by-route budgets for other public pages, compressed transfer measurements, and real-device Web Vitals verification remain future work.
